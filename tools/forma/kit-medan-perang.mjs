// Kit medan perang (Sculta/Forma): senjata, amunisi, parit, dan rintangan untuk stok adegan perang.
// Ukuran 1:1 dalam meter. x = lebar, y = kedalaman (DEPAN di -y), z = atas, tapak z = 0.
// Bentuk generik dari ciri umum benda sejenis (ukuran = perkiraan). TANPA lambang, bendera, angka, tulisan, merek.
//
// Pakai: node tools/forma/kit-medan-perang.mjs [kunci…] → assets/forma/src/<kunci>.forma
//        lalu FORMA=<sculta> node tools/forma-build.mjs <kunci>
//
// PART GERAK. Angka poros sudah dalam koordinat engine [x, z, −y], tinggal disalin ke opsi `poros` formaAktor.
// Roda tidak perlu poros (pusat kotaknya sudah tepat): parts.fl/fr/rl/rr.rotation.x.
//   meriam-kuno-roda       laras [0, 1.03, .06]     rotation.x = −dongak      roda fl fr
//   meriam-benteng-kuno    laras [0, .82, .3]       rotation.x = −dongak      roda fl fr rl rr
//   meriam-antitank        laras [0, .72, .18]      rotation.x = −dongak      roda fl fr
//   howitzer-berat         laras [0, 1.18, .18]     rotation.x = −tambahan    roda fl fr (pose diam sudah dongak 24°)
//   mortir                 laras [0, .12, −.42]     rotation.x = −tambahan (pose diam 62°; bipod tidak ikut, cukup ±4°)
//   senapan-mesin-air      laras [0, .555, −.05]    rotation.y = arah, rotation.x = −dongak (sabuk peluru diam, cukup ±15°)
//   peluncur-roket-ganda   rak   [0, .97, −.42]     rotation.x = −tambahan    roda fl fr (pose diam sudah dongak 28°)
//   peti-senjata           tutup [0, .352, −.262]   rotation.x: +108° = tertutup rapat (pose diam terbuka)
//   peti-granat            tutup [0, .202, −.192]   rotation.x: +108° = tertutup rapat (pose diam terbuka)
//   ranjau-darat           ranjau                   position.y = diangkat
//   (semua meriam, howitzer, mortir, peluncur)  awak = perlengkapan awak di tanah; sembunyikan saat senjata ditarik/dipindah
//   pos-penjagaan-portal   palang [−.55, 1.05, .35] rotation.z: + = naik (maks ±80°); pintu [−2.61, 1.09, .7] rotation.y
//   bunker-beton-kecil     pintu [−.1, .92, −2.36]  rotation.y: −38° = tertutup (pose diam terbuka)
//   menara-jaga-kayu       gerbang [.55, 4.3, −1.34] rotation.y: +78° = tertutup (pose diam terbuka ke dalam)
//   berkas isi             senapan: bunker [0, 1.26, 1.12], menara [.58, 4.935, .98], pos karung [0, .885, .58];
//                          rotation.y = arah, rotation.x = −dongak (di celah tembak cukup ±6°, di menara ±35°)
//
// INTERIOR. Benda beruang punya berkas isi terpisah (peta ISI di bawah), asal sama dengan berkas luar. BUKA = part yang
// disembunyikan untuk tampilan potong (bukaa = atap), TITIK = titik duduk/berdiri/kamera dalam koordinat engine.
//
// MODUL PARIT (semua berpenampang sama: tapak jalan 1,25 m, pijakan tembak z 0,45, bibir ±2,03 m, kaki lereng y −2,85 … 2,65):
//   parit-lurus, parit-gua   ujung di x = ±2 (panjang 4 m), depan/musuh = −y
//   parit-belok              ujung di x = −3 (y = 0) dan y = +3 (x = 0); lurus berikutnya diputar +90°, sisi depan = luar siku
//   parit-belok-dalam        ujung di x = −3 (y = 0) dan y = −3 (x = 0); lurus berikutnya diputar −90°, sisi depan = dalam siku
//
// Di engine pakai opsi `halus: 45` untuk karung, parit, kawah, bunker; ±30 untuk senjata.
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const OUT = 'assets/forma/src';

/* ============================================================ alat bantu */

const f = n => +(+n).toFixed(4);
const P = (...a) => `(${a.map(f).join(',')})`;
const titik = a => `[${a.map(p => P(...p)).join(',')}]`;
const rad = d => d * Math.PI / 180;
const der = r => r * 180 / Math.PI;
const deret = (a, b, n) => Array.from({ length: n }, (_, i) => n > 1 ? a + (b - a) * i / (n - 1) : (a + b) / 2);
const busur = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n));
const lingkar = (n, fn, a0 = 0) => Array.from({ length: n }, (_, i) => fn(a0 + i * 2 * Math.PI / n, i));
const satu = a => a.reduce((x, y) => `${x} | add(${y})`);
const jepit = (v, a, b) => Math.max(a, Math.min(b, v));
const mulus = (a, b, v) => {
  const t = jepit((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

// acak berbenih: hasil generator selalu sama
function acak(benih) {
  let a = benih >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const goyang = (r, besar) => (r() - .5) * 2 * besar;

// derau halus 2D (value noise), hasil ±1. Untuk permukaan jaring pakai oktaf = 1: oktaf halus
// lebih rapat dari jarak titik jaring dan keluarnya jadi duri, bukan tanah.
function derau(benih, oktaf = 3) {
  const titikAcak = (i, j) => {
    let h = Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(benih, 1274126177);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967295 * 2 - 1;
  };
  const satuan = (x, y) => {
    const i = Math.floor(x), j = Math.floor(y);
    const u = mulus(0, 1, x - i), v = mulus(0, 1, y - j);
    const a = titikAcak(i, j) * (1 - u) + titikAcak(i + 1, j) * u;
    const b = titikAcak(i, j + 1) * (1 - u) + titikAcak(i + 1, j + 1) * u;
    return a * (1 - v) + b * v;
  };
  if (oktaf === 1) return satuan;
  return (x, y) => (satuan(x, y) + satuan(x * 2.1 + 9, y * 2.1) * .5 + satuan(x * 4.3, y * 4.3 + 5) * .25) / 1.6;
}

/* ---------- warna (sRGB; Sculta melinearkan sendiri). Nama bahan = kontrak motion/kit/forma.js ---------- */
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const M = (nama, warna, kasar = .8, logam = 0) => `mat("${nama}", color=${P(...hex(warna))}, roughness=${kasar}, metallic=${logam})`;

const HIJAU = M('olive', '#6d7350', .7, .1);
const HIJAU_TUA = M('olive', '#4c5239', .7, .1);
const GELAP = M('black', '#33352f', .6, .15);
const HITAM = M('black', '#1b1c1b', .7);
const BAJA = M('iron', '#73777a', .45, .35);
const BESI = M('iron', '#4d5052', .55, .3);
const BESI_COR = M('iron', '#43474a', .6, .25);
const KARAT = M('rust', '#8a5638', .9, .1);
const KARAT_TUA = M('rust', '#5f3d2c', .9, .1);
const KUNINGAN = M('brass', '#c79a45', .35, .5);
const PERUNGGU = M('brass', '#b07a38', .4, .5);
const TEMBAGA = M('brass', '#b5653a', .4, .5);
const KARET = M('rubber', '#26262a', .9);
const KAYU = M('oak', '#8b633c', .85);
const KAYU_TUA = M('oak', '#63492f', .85);
const KAYU_MUDA = M('wood', '#a98457', .85);
const KAYU_LAPUK = M('wood', '#85745c', .9);
const KAYU_BASAH = M('wood', '#5b4a38', .9);
const TALI = M('rope', '#b89d6c', .95);
const KULIT = M('leather', '#6f4629', .75);
const KANVAS = M('canvas', '#8a8259', .95);
const JERAMI = M('rope', '#cdb06a', .95);
// tanah sengaja memakai nama tanpa tekstur: proyeksi kotak engine bikin sambungan patah di lereng ±45°
const TANAH = M('soil', '#7b6349', .98);
const TANAH_BASAH = M('soil', '#5d4a38', .98);
const TANAH_TUA = M('soil', '#665140', .98);
const TANAH_HANGUS = M('soil', '#3f352d', .98);
const RUMPUT = M('grass', '#75804a', .95);
const BETON = M('concrete', '#a5a196', .95);
const BETON_TUA = M('concrete', '#85827a', .95);
const MERAH = M('paint', '#b23a30', .55);
const PUTIH = M('paint', '#e6e0d0', .6);
const KACA = M('glass', '#33444c', .15);
const KARUNG = [M('sack', '#b7a077', .97), M('sack', '#a8916a', .97), M('sack', '#c2ac84', .97)];

/* ---------- bentuk dasar ---------- */
const pindah = (e, x, y, z) => `${e} | move${P(x, y, z)}`;
const putar = (e, x, y, z) => `${e} | rot${P(x, y, z)}`;
const kotak = (w, d, t, x = 0, y = 0, z = 0, b = 0, rot = null) =>
  `box${P(w, d, t)}${b ? ` | bevel(sharp,${f(b)})` : ''}${rot ? ` | rot${P(...rot)}` : ''} | move${P(x, y, z)}`;
const tabung = (r, t, x = 0, y = 0, z = 0, sumbu = 'z', seg = 20) => `cyl(${f(r)},${f(t)},segs=${seg},axis=${sumbu}) | move${P(x, y, z)}`;
const cincin = (R, r, x = 0, y = 0, z = 0, rot = null, seg = 28, sisi = 10) =>
  `torus(${f(R)},${f(r)},segs=${seg},rings=${sisi})${rot ? ` | rot${P(...rot)}` : ''} | move${P(x, y, z)}`;
const bulat = (a, b, c, x = 0, y = 0, z = 0, seg = 16) => `sphere(1,segs=${seg}) | scale${P(a, b, c)} | move${P(x, y, z)}`;
const bubut = (profil, seg = 28) => `revolve(${titik(profil)}, segs=${seg})`;             // profil [[r, z], …]
const bubutLaras = (profil, seg = 28) => `${bubut(profil, seg)} | rot(90,0,0)`;            // z profil → arah moncong (-y)
const pipa = (a, r, sisi = 8) => `sweep(${titik(lingkar(sisi, t => [r * Math.cos(t), r * Math.sin(t)]))}, ${titik(a)})`;
const pelatYZ = (p, tebal, x = 0) => `extrude2d(${titik(p)}, z0=${f(-tebal / 2)}, z1=${f(tebal / 2)}) | rot(90,0,90) | move${P(x, 0, 0)}`;   // siluet samping (y, z)
const pelatXZ = (p, tebal, y = 0) => `extrude2d(${titik(p)}, z0=${f(-tebal / 2)}, z1=${f(tebal / 2)}) | rot(90,0,0) | move${P(0, y, 0)}`;     // siluet muka (x, z)

// lengkung halus lewat titik kendali (Catmull-Rom), 2D atau 3D
function halus(cp, n = 5, tutup = false) {
  const o = [], N = cp.length;
  const g = i => tutup ? cp[(i + N) % N] : cp[jepit(i, 0, N - 1)];
  for (let i = 0; i < (tutup ? N : N - 1); i++) {
    for (let k = 0; k < n; k++) {
      const t = k / n, a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2);
      o.push(b.map((_, j) => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3)));
    }
  }
  if (!tutup) o.push(cp[N - 1]);
  return o;
}

// sudut putar (derajat, urutan x lalu y lalu z) dari tiga sumbu satuan
const sudutDari = (X, Y, Z) => [der(Math.atan2(Y[2], Z[2])), der(Math.asin(jepit(-X[2], -1, 1))), der(Math.atan2(X[1], X[0]))];
const silang = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const panjang = a => Math.hypot(...a);
const satuan = a => a.map(v => v / (panjang(a) || 1));
const kurang = (a, b) => a.map((v, i) => v - b[i]);

// sudut supaya sumbu z benda mengarah ke `arah`
function sudutKe(arah) {
  const Z = satuan(arah);
  const X = satuan(silang(Math.abs(Z[2]) > .95 ? [0, 1, 0] : [0, 0, 1], Z));
  return sudutDari(X, silang(Z, X), Z);
}
// batang lurus dari titik a ke b: `bentuk(panjang)` dibuat sepanjang z, berpusat di 0
function batang(a, b, bentuk) {
  const d = kurang(b, a);
  const m = a.map((v, i) => (v + b[i]) / 2);
  return `${bentuk(panjang(d))} | rot${P(...sudutKe(d))} | move${P(...m)}`;
}
const batangBulat = (a, b, r, seg = 12) => batang(a, b, l => `cyl(${f(r)},${f(l)},segs=${seg})`);
const batangKotak = (a, b, w, d, tumpul = 0) => batang(a, b, l => `box${P(w, d, l)}${tumpul ? ` | bevel(sharp,${f(tumpul)})` : ''}`);

// jaring segitiga/segi-n eksplisit; arah muka dibetulkan sendiri supaya menghadap keluar
function jaring(titik3, muka) {
  let isi = 0;
  for (const m of muka) {
    for (let k = 1; k < m.length - 1; k++) {
      const [a, b, c] = [titik3[m[0]], titik3[m[k]], titik3[m[k + 1]]];
      const n = silang(b, c);
      isi += a[0] * n[0] + a[1] * n[1] + a[2] * n[2];
    }
  }
  const arah = isi < 0 ? muka.map(m => [...m].reverse()) : muka;
  return `facets([${titik3.map(p => P(...p)).join(',')}],[${arah.map(m => `(${m.join(',')})`).join(',')}])`;
}

/* ---------- lembar kerja satu aset ---------- */
// tambah = bagian tunggal; salin = satu bentuk dipasang berkali-kali (jaringnya dipakai bersama, berkas tetap kecil)
// letak salinan: [x, y, z, rx, ry, rz, sx, sy, sz] (putar & skala boleh kosong)
function lembar() {
  const L = [];
  const isi = {
    L,
    tambah(nama, bentuk, bahan) {
      L.push(`${nama} = ${bentuk} | ${bahan}`);
    },
    salin(nama, bentuk, bahan, letak) {
      if (!letak.length) return;
      const di = letak.map(p => P(p[0], p[1], p[2])).join(',');
      const rot = letak.map(p => P(p[3] || 0, p[4] || 0, p[5] || 0)).join(',');
      const skala = letak.map(p => P(p[6] ?? 1, p[7] ?? 1, p[8] ?? 1)).join(',');
      const adaSkala = letak.some(p => p[6] !== undefined);
      L.push(`_${nama} = ${bentuk} | ${bahan}`);
      L.push(`inst(_${nama}, at=[${di}], rot=[${rot}]${adaSkala ? `, scale=[${skala}]` : ''}, name="${nama}")`);
    }
  };
  return isi;
}

/* ============================================================ potongan bersama */

/* ---------- karung pasir: bantal dari 9 irisan, ujung terjahit pipih, melendut di atas karung bawahnya ---------- */
// panjang ±0,56 (x) × 0,32 (y) × 0,15 (z), berpusat di 0
function bentukKarung(benih) {
  const r = acak(benih * 97 + 5);
  const fase = r() * 6.28, fase2 = r() * 6.28, lendut = .012 + r() * .016;
  const irisan = [-1, -.95, -.86, -.62, -.25, .15, .55, .84, .95, 1].map(t => {
    const a = Math.abs(t);
    const isi = Math.pow(Math.max(0, 1 - a ** 4.2), .5);
    const lebar = .115 + .055 * isi + .008 * Math.sin(t * 5 + fase);
    const tebal = .011 + .067 * isi + .005 * Math.sin(t * 7 + fase2);
    const turun = -lendut * t * t * 2.2 + .006 * Math.sin(t * 4 + fase2);
    const geser = .012 * Math.sin(t * 2.6 + fase);
    const tepi = lingkar(16, s => {
      const c = Math.cos(s), k = Math.sin(s);
      const kerut = 1 + .035 * Math.sin(s * 3 + t * 6 + fase);
      const y = Math.sign(c) * Math.pow(Math.abs(c), .72) * lebar * kerut + geser;
      const z = Math.sign(k) * Math.pow(Math.abs(k), .8) * tebal * kerut + turun;
      return [y, z];
    });
    return `(${f(t * .285)},${titik(tepi)})`;
  });
  return `loft([${irisan.join(',')}],segs=16) | rot(90,0,90) | smooth(60)`;
}

// semua karung satu aset: 5 bentuk × 3 warna dibagi acak supaya tidak kembar cetakan
function pasangKarung(isi, daftar, benih = 1, nama = 'karung') {
  const r = acak(benih * 31 + 7), V = 5;
  const bagi = Array.from({ length: V }, () => []);
  daftar.forEach(p => {
    const [x, y, z, rz = 0, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0] = p;
    const balik = r() < .5 ? 180 : 0;
    bagi[Math.floor(r() * V)].push([
      x + goyang(r, .008), y + goyang(r, .012), z,
      (balik ? -rx : rx) + goyang(r, 3), (balik ? -ry : ry) + goyang(r, 2), rz + balik + goyang(r, 3.5),
      sx * (1 + goyang(r, .03)), sy * (1 + goyang(r, .06)), sz * (1 + goyang(r, .06))
    ]);
  });
  bagi.forEach((l, i) => isi.salin(`${nama}${i}`, bentukKarung(benih * 10 + i), KARUNG[i % 3], l));
}
const T_KARUNG = .128;      // tinggi satu lapis karung setelah tertekan

/* ---------- bongkah tanah/batu: bola dua puluh sisi yang dipenyok ---------- */
function bentukBongkah(benih, gepeng = .75) {
  const g = (1 + Math.sqrt(5)) / 2;
  const V = [[-1, g, 0], [1, g, 0], [-1, -g, 0], [1, -g, 0], [0, -1, g], [0, 1, g], [0, -1, -g], [0, 1, -g], [g, 0, -1], [g, 0, 1], [-g, 0, -1], [-g, 0, 1]].map(satuan);
  let F = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
  const tengah = new Map();
  const ambil = (a, b) => {
    const k = a < b ? `${a}_${b}` : `${b}_${a}`;
    if (!tengah.has(k)) {
      tengah.set(k, V.length);
      V.push(satuan(V[a].map((v, i) => v + V[b][i])));
    }
    return tengah.get(k);
  };
  F = F.flatMap(([a, b, c]) => {
    const x = ambil(a, b), y = ambil(b, c), z = ambil(c, a);
    return [[a, x, z], [b, y, x], [c, z, y], [x, y, z]];
  });
  const r = acak(benih * 53 + 11);
  const T = V.map(v => {
    const k = .78 + r() * .4;
    return [v[0] * k, v[1] * k * .85, v[2] * k * gepeng];
  });
  return jaring(T, F);
}
// tebar bongkah: daftar [x, y, z, besar]
function tebarBongkah(isi, nama, daftar, bahan, benih = 1) {
  const r = acak(benih * 17 + 3), V = 4;
  const bagi = Array.from({ length: V }, () => []);
  daftar.forEach(([x, y, z, s]) => bagi[Math.floor(r() * V)].push([x, y, z, r() * 360, goyang(r, 25), r() * 360, s, s, s]));
  bagi.forEach((l, i) => isi.salin(`${nama}${i}`, bentukBongkah(benih * 7 + i), bahan, l));
}

/* ---------- rumpun rumput kering: 7 bilah runcing melengkung ---------- */
function bentukRumput(benih) {
  const r = acak(benih * 71 + 2);
  return satu(lingkar(7, a => {
    const t = .12 + r() * .13, miring = .05 + r() * .09;
    const c = Math.cos(a + r()), s = Math.sin(a + r());
    const d = [[0, 0, 0], [c * miring * .35, s * miring * .35, t * .55], [c * miring, s * miring, t]].map(p => [p[0] + c * .02, p[1] + s * .02, p[2]]);
    return `sweep([(0.007,0),(0,0.0025),(-0.007,0),(0,-0.0025)], ${titik(d)}, scale_end=0.15)`;
  }));
}
function tebarRumput(isi, daftar, benih = 1, nama = 'rumput') {
  const r = acak(benih * 13 + 1);
  const bagi = [[], [], []];
  daftar.forEach(([x, y, z, s = 1]) => bagi[Math.floor(r() * 3)].push([x, y, z, goyang(r, 8), goyang(r, 8), r() * 360, s, s, s * (.8 + r() * .5)]));
  bagi.forEach((l, i) => isi.salin(`${nama}${i}`, bentukRumput(benih * 5 + i), RUMPUT, l));
}

/* ---------- papan kasar: ujung tidak persis siku, dipakai sebagai salinan ---------- */
const bentukPapan = (l, w, t) => `box${P(l, w, t)} | bevel(sharp,${f(Math.min(t, w) * .16)})`;

/* ---------- roda ---------- */
// roda kayu berjari-jari + ban besi; semua bagian ikut part r_<id>
function rodaJari(isi, id, x, y, R, jari = 14) {
  const tebal = .07, dalam = R - .1, s = Math.sign(x) || 1;
  const di = (e) => pindah(e, x, y, R);
  isi.tambah(`r_${id}_pelek`, di(`${bubut([[dalam, -tebal / 2], [R - .016, -tebal / 2], [R - .016, tebal / 2], [dalam, tebal / 2], [dalam, -tebal / 2]], 56)} | rot(0,90,0)`), KAYU);
  isi.tambah(`r_${id}_ban`, di(`${bubut([[R - .017, -tebal / 2 - .004], [R, -tebal / 2 - .004], [R, tebal / 2 + .004], [R - .017, tebal / 2 + .004], [R - .017, -tebal / 2 - .004]], 56)} | rot(0,90,0)`), BESI);
  // jari-jari membentuk mangkuk: ujung luar condong keluar
  isi.salin(`r_${id}_jari`, `cone(0.03,0.021,${f(dalam - .07)},segs=10) | scale(0.8,1,1) | move(0,0,${f((dalam + .09) / 2)})`, KAYU_TUA,
    lingkar(jari, (_, i) => [x - s * .012, y, R, i * 360 / jari, 0, 0]));
  isi.tambah(`r_${id}_naf`, di(`${bubut([[0, -.15], [.055, -.15], [.066, -.12], [.075, -.05], [.1, -.04], [.1, .04], [.075, .05], [.062, .12], [.052, .17], [0, .17]], 24)} | rot(0,${90 * s},0)`), KAYU);
  isi.tambah(`r_${id}_naf_besi`, di(satu([[-.13, .064], [-.055, .08], [.058, .08], [.14, .06]].map(([a, r]) => `torus(${f(r)},0.009,segs=18,rings=5) | rot(0,90,0) | move(${f(a * s)},0,0)`))), BESI);
  isi.salin(`r_${id}_sambung`, kotak(.018, .13, .055, 0, 0, 0, .004), BESI,
    lingkar(7, (a) => [x + s * .037, y + (R - .055) * Math.cos(a), R + (R - .055) * Math.sin(a), der(a) - 90, 0, 0], .22));
}

// roda ban karet: telapak berkembang, pelek baja berlubang, naf + mur
function rodaKaret(isi, id, x, y, R, W, bahan = HIJAU, o = {}) {
  const rim = o.rim ?? R * .62, s = Math.sign(x) || 1;
  const di = (e) => pindah(e, x, y, R);
  const ban = [[rim * .97, -W * .42], [R * .8, -W * .52], [R * .94, -W * .5], [R * .985, -W * .38], [R * .985, W * .38], [R * .94, W * .5], [R * .8, W * .52], [rim * .97, W * .42], [rim * .97, -W * .42]];
  isi.tambah(`r_${id}_ban`, di(`${bubut(ban, 36)} | rot(0,90,0)`), KARET);
  const n = o.kembang ?? 22;
  isi.salin(`r_${id}_kembang`, kotak(W * .42, R * .13, R * .045, 0, 0, 0, .004), KARET,
    lingkar(n * 2, (a, i) => [x + (i % 2 ? 1 : -1) * W * .24, y + R * .975 * Math.cos(a), R + R * .975 * Math.sin(a), der(a) - 90, 0, 0]));
  const piring = [[0, -.02], [rim * .5, -.02], [rim * .62, W * .12], [rim * .9, W * .16], [rim * .92, W * .43], [rim * 1.03, W * .45], [rim * 1.03, W * .4], [rim * .98, W * .3], [rim * .98, -W * .42], [rim * .9, -W * .42], [rim * .86, W * .06], [rim * .5, -.06], [0, -.06]];
  const lubang = `${lingkar(8, a => `cyl(${f(rim * .1)},0.4,segs=8,axis=x) | move(0,${f(rim * .72 * Math.cos(a))},${f(rim * .72 * Math.sin(a))})`).join(') | cut(')}`;
  isi.tambah(`r_${id}_pelek`, di(`${bubut(piring, 30)} | rot(0,${90 * s},0) | cut(${lubang})`), bahan);
  isi.tambah(`r_${id}_naf`, di(`${bubut([[0, -W * .5], [rim * .3, -W * .5], [rim * .3, .02], [rim * .24, W * .3], [rim * .16, W * .42], [0, W * .44]], 24)} | rot(0,${90 * s},0)`), bahan);
  isi.salin(`r_${id}_mur`, `cyl(${f(rim * .055)},0.03,segs=6,axis=x)`, BAJA,
    lingkar(8, a => [x + s * .0, y + rim * .42 * Math.cos(a), R + rim * .42 * Math.sin(a)]).map(p => [p[0] - s * .012, p[1], p[2]]));
}

// roda tangan kecil (poros x): lingkaran + 4 jari + tuas putar
function rodaTangan(r, sisi = 1) {
  const jari = [0, 45, 90, 135].map(a => `box(0.012,${f(r * 2)},0.014) | rot(${a},0,0)`);
  return satu([`torus(${f(r)},0.011,segs=20,rings=6) | rot(0,90,0)`, ...jari, 'cyl(0.026,0.05,segs=12,axis=x)', `cyl(0.012,0.09,segs=10,axis=x) | move(${f(sisi * .045)},0,${f(r * .85)})`]);
}

/* ---------- peluru artileri tegak: badan, selongsong, pita penggerak, sumbu; alas di z = 0 ---------- */
const badanPeluru = (r, t) => bubut([[0, 0], [r * .82, 0], [r * .96, t * .05], [r, t * .1], [r, t * .52], ...halus([[r, t * .52], [r * .93, t * .68], [r * .72, t * .82], [r * .42, t * .92]], 4).slice(1), [0, t * .92]], 24);
const sumbuPeluru = (r, t) => bubut([[0, t * .905], [r * .45, t * .905], [r * .43, t * .935], [r * .3, t * .95], [r * .24, t * .985], [r * .12, t], [0, t]], 18);
const pitaPeluru = (r, t) => bubut([[r * .95, t * .13], [r * 1.045, t * .135], [r * 1.045, t * .165], [r * .95, t * .17], [r * .95, t * .13]], 28);
const selongsong = (r, t, buka = true) => bubut(buka
  ? [[0, 0], [r * 1.1, 0], [r * 1.1, .012], [r * 1.0, .016], [r * 1.0, .03], [r * 1.02, .04], [r * .97, t * .8], [r * .9, t * .87], [r * .9, t], [r * .84, t], [r * .84, t * .87], [r * .9, t * .78], [r * .9, .05], [0, .05]]
  : [[0, 0], [r * 1.1, 0], [r * 1.1, .012], [r * 1.0, .016], [r * 1.0, .03], [r * 1.02, .04], [r * .97, t], [0, t]], 26);

/* ============================================================ PERABOT & PERLENGKAPAN (isi ruang)
   Tiap fungsi mengembalikan [[nama, bentuk, bahan], …] di koordinat lokal: berdiri di z = 0, muka menghadap −y,
   sisi yang menempel dinding di +y. Dipasang dengan pasang(isi, nama, bagian, [[x, y, z, putarZ, putarX, putarY, skala], …]). */
const KERTAS = M('paper', '#d8ceb2', .92);
const GARIS = M('paper', '#8a6f55', .9);
const SELIMUT = M('canvas', '#6c6756', .96);
const SELIMUT_HIJAU = M('canvas', '#59603f', .96);
const KASUR = M('sack', '#a99d82', .97);
const JAKET = M('canvas', '#6d6b4a', .95);
const JAS_HUJAN = M('canvas', '#4d5340', .7);
const ENAMEL = M('paint', '#d6d4c6', .4);
const BAKELIT = M('black', '#24211e', .35);
const SENG = M('zinc', '#8f9492', .5, .3);
const GENANGAN = M('water', '#3f4640', .12);
const BARA = M('skyglass', '#ff7b32', .5);
const NYALA = M('skyglass', '#ffc873', .3);
const KACA_BENING = M('clearglass', '#cfe0e4', .08);

function pasang(isi, nama, bagian, letak) {
  const baris = letak.map(([x, y, z, rz = 0, rx = 0, ry = 0, s = 1]) => s === 1 ? [x, y, z, rx, ry, rz] : [x, y, z, rx, ry, rz, s, s, s]);
  bagian.forEach(([n, bentuk, bahan]) => isi.salin(`${nama}_${n}`, bentuk, bahan, baris));
}

/* ---------- tempat duduk, tidur, meja, rak ---------- */
// kursi kayu bersandaran, dudukan z = 0,45; orang duduk menghadap −y
const kursiKayu = () => [
  ['rangka', satu([
    ...[-1, 1].map(s => batangKotak([s * .2, -.19, 0], [s * .18, -.17, .43], .036, .036, .004)),
    ...[-1, 1].map(s => batangKotak([s * .2, .21, 0], [s * .18, .17, .44], .036, .036, .004)),
    ...[-1, 1].map(s => batangKotak([s * .18, .17, .43], [s * .17, .235, .92], .036, .032, .004)),
    ...[-1, 1].map(s => kotak(.022, .36, .03, s * .19, 0, .2)),
    kotak(.38, .022, .03, 0, -.18, .27)
  ]), KAYU_TUA],
  ['dudukan', satu([-.15, -.05, .05, .15].map(y => kotak(.42, .09, .022, 0, y, .443))), KAYU],
  ['sandaran', satu([[.62, .194], [.75, .212], [.88, .23]].map(([z, y]) => kotak(.36, .018, .075, 0, y, z, 0, [-7, 0, 0]))), KAYU]
];
// bangku bundar tiga kaki
const bangkuBundar = (t = .45) => [
  ['kayu', `${tabung(.165, .035, 0, 0, t - .018, 'z', 24)} | add(${satu([30, 150, 270].map(a => batangBulat([.09 * Math.cos(rad(a)), .09 * Math.sin(rad(a)), t - .02], [.17 * Math.cos(rad(a)), .17 * Math.sin(rad(a)), 0], .018, 8)))})`, KAYU]
];
// peti kayu tertutup; tinggi 0,42 enak dijadikan kursi
function petiTutup(w = .52, d = .36, t = .42) {
  const n = Math.max(2, Math.round(t / .13)), h = (t - .02) / n;
  const papan = deret(h / 2, t - .02 - h / 2, n).flatMap(z => [kotak(w, .018, h - .006, 0, -d / 2 + .009, z), kotak(w, .018, h - .006, 0, d / 2 - .009, z), kotak(.018, d - .036, h - .006, -w / 2 + .009, 0, z), kotak(.018, d - .036, h - .006, w / 2 - .009, 0, z)]);
  return [
    ['papan', satu(papan), KAYU_MUDA],
    ['tutup', satu(deret(-d / 2 + d / 6, d / 2 - d / 6, 3).map(y => kotak(w + .02, d / 3 - .005, .02, 0, y, t - .01))), KAYU],
    ['lis', satu([-1, 1].flatMap(s => [-1, 1].map(u => kotak(.055, .016, t - .03, s * (w / 2 - .03), u * (d / 2 + .007), t / 2 - .01)))), KAYU],
    ['tali', satu([-1, 1].map(s => pipa(halus([[s * w / 2, -.07, t * .66], [s * (w / 2 + .03), -.05, t * .62], [s * (w / 2 + .035), .05, t * .62], [s * w / 2, .07, t * .66]], 3), .009, 6))), TALI]
  ];
}
// ranjang susun memanjang x, kepala di −x; dua kasur + selimut + bantal
// empuk = tebal alas selimut di bawah badan (tokoh rebah: kepala di bantal tipis, badan bertumpu di alas ini)
function ranjangSusun(l = 1.85, w = .64, tingkat = [.4, 1.18], empuk = 0) {
  const atas = tingkat[tingkat.length - 1] + .32;
  const bilah = tingkat.flatMap(z => deret(-l / 2 + .12, l / 2 - .12, 7).map(x => kotak(.09, w - .05, .018, x, 0, z - .035)));
  return [
    ['tiang', satu([-1, 1].flatMap(a => [-1, 1].map(b => kotak(.06, .06, atas, a * (l / 2 - .03), b * (w / 2 - .03), atas / 2, .006)))), KAYU_TUA],
    ['rangka', satu(tingkat.flatMap(z => [kotak(l - .1, .032, .1, 0, -w / 2 + .03, z - .03), kotak(l - .1, .032, .1, 0, w / 2 - .03, z - .03), kotak(.032, w - .1, .1, -l / 2 + .03, 0, z - .03), kotak(.032, w - .1, .1, l / 2 - .03, 0, z - .03), kotak(.03, w - .1, .08, -l / 2 + .03, 0, z + .2)])), KAYU],
    ['bilah', satu(bilah), KAYU_LAPUK],
    ['anak_tangga', satu([.62, .88].map(z => batangBulat([l / 2 - .03, -w / 2 + .04, z], [l / 2 - .03, w / 2 - .04, z], .015, 8))), KAYU],
    ['kasur', satu(tingkat.map(z => `${kotak(l - .13, w - .09, .085, 0, 0, z + .018, .03)}`)), KASUR],
    ['selimut', satu(tingkat.map((z, i) => lembarKain(l * (.62 - i * .08), w - .04, l * .16 + i * .05, z + .068 + empuk, .1 + i * .04 + empuk, 3 + i, empuk ? 6 : 9))), SELIMUT],
    ...(empuk ? [['alas', satu(tingkat.map((z, i) => kotak(l * (.62 - i * .08) - .06, w - .1, empuk, l * .16 + i * .05, 0, z + .058 + empuk / 2, .02))), SELIMUT]] : []),
    ['lipatan', satu(tingkat.map((z, i) => kotak(.1, w - .06, .022, l * .16 + i * .05 - l * (.62 - i * .08) / 2 + .05, 0, z + .083 + empuk, .009))), KASUR],
    ['bantal', satu(tingkat.map((z, i) => `${bentukKarung(70 + i)} | scale(0.8,0.95,${empuk ? .32 : .75}) | rot(0,0,${90 + i * 6}) | move(${f(-l / 2 + .22 + (empuk ? .04 : 0))},0,${f(z + (empuk ? .066 : .11))})`)), M('sack', '#c4b99c', .97)]
  ];
}
// kain berombak menutup kotak l × w berpusat di x, jatuh `turun` di kedua sisi panjang
function lembarKain(l, w, x, z, turun, benih, ruas = 9) {
  const n = derau(benih * 7 + 3, 1);
  const lintang = [[-w / 2 - .012, -turun], [-w / 2 - .014, -.03], [-w / 2 + .03, .004], [-w / 4, .01], [0, .008], [w / 4, .012], [w / 2 - .03, .004], [w / 2 + .014, -.03], [w / 2 + .012, -turun]];
  const baris = deret(-l / 2, l / 2, ruas).map(u => `[${lintang.map(([y, dz]) => P(x + u, y, z + dz + .009 * n(u * 5, y * 7) * (dz < -.02 ? 2 : 1))).join(',')}]`);
  return `sheet([${baris.join(',')}], t=0.009) | smooth(60)`;
}
// meja papan; laci di sisi −y kalau diminta
function mejaKayu(w, d, t = .76, laci = 1) {
  const n = Math.max(2, Math.round(d / .14)), b = d / n;
  const L = [
    ['daun', satu(deret(-d / 2 + b / 2, d / 2 - b / 2, n).map((y, i) => kotak(w, b - .004, .028, 0, y, t - .014 - (i % 2) * .001))), KAYU],
    ['kaki', satu([...[-1, 1].flatMap(a => [-1, 1].map(c => kotak(.055, .055, t - .03, a * (w / 2 - .05), c * (d / 2 - .045), (t - .03) / 2))), kotak(w - .1, .02, .1, 0, -d / 2 + .04, t - .08), kotak(w - .1, .02, .1, 0, d / 2 - .04, t - .08), ...[-1, 1].map(a => kotak(.02, d - .1, .1, a * (w / 2 - .05), 0, t - .08)), kotak(w - .12, .03, .04, 0, d / 2 - .05, .16)]), KAYU_TUA]
  ];
  if (laci) L.push(['laci', satu(deret(-(laci - 1) * .17, (laci - 1) * .17, laci).map(x => `${kotak(.3, .022, .085, x, -d / 2 + .026, t - .08)} | add(${bulat(.014, .012, .014, x, -d / 2 + .005, t - .08, 10)})`)), KAYU_MUDA]);
  return L;
}
// rak papan bersusun: papan di tiap tinggi z, tiang sisi + palang belakang
const rakPapan = (w, d, tingkat, t) => [
  ['papan', satu(tingkat.map(z => kotak(w, d, .024, 0, 0, z))), KAYU],
  ['tiang', satu([...[-1, 1].flatMap(a => [-1, 1].map(b => kotak(.04, .035, t, a * (w / 2 - .02), b * (d / 2 - .018), t / 2))), ...tingkat.map(z => kotak(w, .014, .05, 0, d / 2 - .008, z + .035))]), KAYU_TUA]
];
// papan dinding dengan dua siku; z = 0 di muka atas papan
const papanDinding = (w, d = .2) => [
  ['papan', kotak(w, d, .024, 0, -d / 2, -.012), KAYU],
  ['siku', satu([-1, 1].map(s => pelatYZ([[0, -.024], [-d * .85, -.024], [-d * .85, -.045], [-.03, -.17], [0, -.17]], .026, s * (w / 2 - .09)))), KAYU_TUA]
];

/* ---------- alat komunikasi & tulis ---------- */
// peta polos: kertas agak melengkung, garis kontur + sungai + kisi, tanpa tulisan. Telentang di z = 0
function petaPolos(w = .62, d = .44) {
  const lengkung = (x, y) => .003 + .012 * Math.pow(Math.abs(x) / (w / 2), 4) + .008 * Math.pow(Math.abs(y) / (d / 2), 6);
  const garis = (titik2, r) => pipa(titik2.map(([x, y]) => [x, y, lengkung(x, y) + .0035]), r, 3);
  const cincinGaris = (t, r) => garis(t, r).replace(/\)$/, ', closed=true)');
  const kontur = (cx, cy, r, k) => cincinGaris(lingkar(12, a => [cx * w + r * w * Math.cos(a) * (1 + .18 * Math.sin(a * 3 + k)), cy * d + r * w * .8 * Math.sin(a) * (1 + .15 * Math.cos(a * 2 + k))]), .0016);
  const baris = deret(-d / 2, d / 2, 5).map(y => `[${deret(-w / 2, w / 2, 9).map(x => P(x, y, lengkung(x, y))).join(',')}]`);
  return [
    ['kertas', `sheet([${baris.join(',')}], t=0.002) | smooth(60)`, KERTAS],
    ['kontur', satu([...[.17, .115, .06].map(r => kontur(-.2, .08, r, 1)), ...[.13, .075].map(r => kontur(.24, -.12, r, 2.4))]), GARIS],
    ['sungai', garis(halus([[-.46 * w, -.36 * d], [-.2 * w, -.3 * d], [.02 * w, -.02 * d], [.1 * w, .24 * d], [.4 * w, .38 * d]], 4), .0028), M('paper', '#5f7f92', .9)],
    ['jalur', garis([[-.4 * w, .4 * d], [.02 * w, .3 * d], [.2 * w, .06 * d], [.44 * w, .02 * d]], .0024), M('paper', '#a2402f', .9)]
  ];
}
// alat tulis di atas meja: penggaris, dua pensil, jangka
const alatTulis = () => [
  ['penggaris', kotak(.24, .028, .004, 0, .05, .003, 0, [0, 0, 24]), KAYU_MUDA],
  ['pensil', satu([[-.07, -.05, 50], [.08, -.06, -20]].map(([x, y, a]) => `cyl(0.0045,0.13,segs=6,axis=x) | add(cone(0.0045,0.0008,0.018,segs=6) | rot(0,90,0) | move(0.074,0,0)) | rot(0,0,${a}) | move(${x},${y},0.005)`)), M('paint', '#a83c2c', .6)]
];
// buku jaga terbuka, halaman bergaris polos; pembaca di −y
const bukuTerbuka = () => [
  ['sampul', kotak(.36, .25, .008, 0, 0, .004), KULIT],
  ['halaman', satu([-1, 1].map(s => `extrude2d(${titik([[0, .008], [.165, .008], [.165, .016], [.1, .026], [.03, .028], [0, .016]])}, z0=-0.115, z1=0.115) | rot(90,0,0) | scale(${s},1,1)`)), KERTAS],
  ['garis', satu([-1, 1].flatMap(s => deret(-.075, .085, 6).map(y => `box(0.115,0.0025,0.002) | rot(0,${s * 7},0) | move(${s * .092},${f(y)},0.0245)`))), GARIS]
];
// radio lapangan: panel tombol, dua jarum ukur, kisi suara, antena, kuping dengar tergantung
const radioMeja = (antena = .55) => [
  ['badan', `${kotak(.42, .22, .28, 0, 0, .155, .014)} | add(${satu([-1, 1].map(s => kotak(.05, .2, .02, s * .15, 0, .01)))})`, HIJAU],
  ['panel', kotak(.385, .014, .24, 0, -.112, .155, .006), BAKELIT],
  ['meter', satu([-.12, .0].map(x => `cyl(0.045,0.014,segs=22,axis=y) | move(${x},-0.122,0.215)`)), ENAMEL],
  ['meter_gelang', satu([-.12, .0].map(x => cincin(.046, .005, x, -.13, .215, [90, 0, 0], 18, 4))), KUNINGAN],
  ['jarum', satu([[-.12, 25], [0, -40]].map(([x, a]) => `box(0.003,0.003,0.036) | move(0,0,0.014) | rot(0,${a},0) | move(${x},-0.131,0.205)`)), MERAH],
  ['tombol', satu([[-.15, .1, .02], [-.085, .1, .016], [-.03, .1, .016], [.03, .1, .022]].map(([x, z, r]) => `cyl(${r},0.026,segs=14,axis=y) | move(${x},-0.13,${z}) | add(box(0.004,0.006,${f(r * 1.6)}) | move(${x},-0.144,${z}))`)), GELAP],
  ['kisi', satu(deret(.14, .26, 6).map(z => kotak(.1, .008, .009, .13, -.121, z))), SENG],
  ['gagang', `${pipa(halus([[-.1, 0, .295], [-.09, 0, .33], [.09, 0, .33], [.1, 0, .295]], 3), .009, 8)} | add(${tabung(.012, .03, .17, .06, .305, 'z', 10)}) | add(${batangBulat([.17, .06, .3], [.19, .07, .3 + antena], .0035, 6)}) | add(${bulat(.008, .008, .008, .19, .07, .3 + antena, 8)})`, GELAP],
  ['dengar', `${pipa(halus([[.24, -.03, .1], [.25, -.03, .2], [.25, .03, .26], [.25, .09, .2], [.24, .09, .1]], 2), .007, 5)} | add(${satu([-.03, .09].map(y => `cyl(0.036,0.03,segs=18,axis=x) | move(0.235,${y},0.09)`))})`, BAKELIT],
  ['kabel', pipa(halus([[.23, -.03, .055], [.27, -.09, .012], [.2, -.17, .008], [.1, -.15, .02], [.08, -.125, .06]], 3), .0045, 4), KARET]
];
// telepon lapangan berengkol: kotak bertali, gagang telepon di atas, kabel melingkar
const teleponLapangan = () => [
  ['kotak', `${kotak(.25, .14, .16, 0, 0, .08, .012)} | add(${kotak(.256, .146, .012, 0, 0, .125)})`, HIJAU_TUA],
  ['dudukan', satu([-1, 1].map(s => `${kotak(.03, .07, .035, s * .075, 0, .175)} | cut(cyl(0.022,0.2,segs=12,axis=x) | move(0,0,0.198))`)), GELAP],
  ['gagang', `${pipa(halus([[-.105, 0, .195], [-.05, 0, .215], [.05, 0, .215], [.105, 0, .195]], 3), .013, 8)} | add(${satu([-1, 1].map(s => `cone(0.034,0.02,0.04,segs=18) | move(${s * .11},0,0.182)`))})`, BAKELIT],
  ['engkol', `${tabung(.01, .04, .14, 0, .085, 'x', 10)} | add(${batangKotak([.158, 0, .085], [.158, -.055, .06], .012, .014)}) | add(${tabung(.01, .045, .18, -.055, .06, 'x', 10)})`, BAJA],
  ['kabel', pipa(Array.from({ length: 31 }, (_, i) => { const t = i / 30, a = i * 1.25; return [-.13 - .06 * Math.sin(Math.PI * t) + .012 * Math.cos(a), -.02 + .012 * Math.sin(a), .18 - .13 * t]; }), .0035, 3), KARET]
];
const gulunganKabel = () => [
  ['gelondong', satu([-1, 1].map(s => `cyl(0.15,0.018,segs=26,axis=x) | cut(${satu([0, 90, 180, 270].map(a => `cyl(0.032,0.2,segs=12,axis=x) | move(0,${f(.09 * Math.cos(rad(a)))},${f(.09 * Math.sin(rad(a)))})`))}) | move(${s * .09},0,0.15)`)), HIJAU_TUA],
  ['kabel', `${bubut(deret(-.078, .078, 25).flatMap((z, i) => [[.112 + (i % 2) * .008, z]]).concat([[.03, .078], [.03, -.078], [.112, -.078]]), 26)} | rot(0,90,0) | move(0,0,0.15)`, KARET],
  ['engkol', `${tabung(.012, .28, 0, 0, .15, 'x', 10)} | add(${batangKotak([.135, 0, .15], [.135, -.06, .23], .014, .016)}) | add(${tabung(.011, .07, .17, -.06, .23, 'x', 10)})`, BAJA]
];

/* ---------- penerangan & pemanas ---------- */
// lentera minyak, tinggi 0,3 termasuk gagang; berdiri di z = 0
const lenteraMinyak = () => [
  ['rangka', `${bubut([[0, 0], [.062, 0], [.066, .012], [.06, .045], [.035, .058], [0, .058]], 16)} | add(${bubut([[.05, .17], [.054, .18], [.035, .205], [.03, .23], [0, .235], [0, .17]], 14)}) | add(${satu([-1, 1].map(s => pipa(halus([[s * .055, 0, .03], [s * .074, 0, .06], [s * .072, 0, .16], [s * .045, 0, .2]], 2), .006, 5)))}) | add(${pipa(halus([[-.07, 0, .15], [-.075, 0, .24], [-.03, 0, .3], [.03, 0, .3], [.075, 0, .24], [.07, 0, .15]], 3), .004, 4)})`, BESI],
  ['kaca', bubut([[.03, .058], [.046, .09], [.046, .13], [.034, .17], [.031, .17], [.042, .13], [.042, .09], [.027, .058], [.03, .058]], 14), KACA_BENING],
  ['api', bubut([[0, .06], [.012, .062], [.018, .085], [.01, .115], [0, .14]], 10), NYALA]
];
// siku besi untuk menggantung lentera: dinding di y = 0, kait di (0, −0,26, 0)
const kaitLentera = () => [
  ['besi', `${pipa(halus([[0, 0, .02], [0, -.14, .06], [0, -.25, .05], [0, -.275, .02], [0, -.26, -.005], [0, -.24, .01]], 4), .009, 6)} | add(${pipa([[0, 0, -.12], [0, -.17, .055]], .007, 6)}) | add(${kotak(.05, .012, .2, 0, -.006, -.05)})`, BESI]
];
const lampuMeja = () => [
  ['kaki', `${bubut([[0, 0], [.075, 0], [.075, .012], [.03, .026], [0, .03]], 22)} | add(${pipa(halus([[0, .02, .02], [0, .05, .16], [0, .03, .3], [0, -.06, .35], [0, -.09, .33]], 5), .008, 8)})`, KUNINGAN],
  ['tudung', `${bubut([[.02, .06], [.035, .05], [.095, -.02], [.088, -.02], [.03, .043], [.02, .05], [.02, .06]], 22)} | rot(-12,0,0) | move(0,-0.095,0.29)`, HIJAU_TUA],
  ['bohlam', bulat(.026, .026, .032, 0, -.098, .285, 12), NYALA]
];
const lilinKaleng = () => [
  ['kaleng', bubut([[0, 0], [.036, 0], [.036, .05], [.033, .05], [.033, .008], [0, .008]], 16), SENG],
  ['lilin', bubut([[0, .008], [.014, .008], [.015, .085], [.008, .09], [0, .088]], 12), ENAMEL],
  ['api', bubut([[0, .088], [.007, .096], [.004, .115], [0, .122]], 8), NYALA]
];
// kompor besi kecil berperut; pipa naik ke z = tinggi, lalu (opsional) membelok ke +y sejauh `belok`
function komporBesi(tinggi = 1.7, belok = 0) {
  const jalur = belok ? [[0, .06, .66], [0, .06, tinggi - .12], [0, .075, tinggi - .05], [0, .11, tinggi - .012], [0, .18, tinggi], [0, .06 + belok, tinggi]] : [[0, .06, .66], [0, .06, tinggi]];
  return [
    ['badan', `${bubut([[0, .13], [.13, .13], [.15, .16], [.165, .3], [.17, .4], [.15, .52], [.165, .56], [.185, .575], [.185, .6], [0, .605]], 28)} | add(${satu([45, 135, 225, 315].map(a => batangBulat([.12 * Math.cos(rad(a)), .12 * Math.sin(rad(a)), .16], [.18 * Math.cos(rad(a)), .18 * Math.sin(rad(a)), 0], .016, 8)))})`, BESI_COR],
    ['gelang', satu([[.17, .2], [.176, .4], [.158, .52]].map(([r, z]) => cincin(r - .005, .008, 0, 0, z, null, 22, 4))), GELAP],
    ['pintu', `${kotak(.14, .03, .13, 0, -.16, .32, .012)} | add(${satu([.28, .32, .36].map(z => kotak(.09, .01, .012, 0, -.178, z)))}) | add(${tabung(.007, .05, .055, -.19, .32, 'z', 8)}) | add(${kotak(.13, .05, .02, 0, -.18, .2)})`, BESI],
    ['bara', kotak(.1, .008, .07, 0, -.171, .32), BARA],
    ['pipa', `${pipa(jalur, .05, 12)} | add(${satu([.7, 1.4].filter(z => z < tinggi - .15).map(z => cincin(.052, .007, 0, .06, z, null, 14, 4)))})`, GELAP]
  ];
}
const ketel = () => [
  ['badan', `${bubut([[0, 0], [.08, 0], [.092, .02], [.09, .07], [.06, .115], [.045, .12], [.02, .135], [.018, .15], [0, .155]], 22)} | add(${batang([.07, 0, .05], [.145, 0, .115], l => `cone(0.02,0.011,${f(l)},segs=10)`)})`, SENG],
  ['gagang', pipa(halus([[-.07, 0, .09], [-.08, 0, .17], [0, 0, .215], [.075, 0, .17], [.065, 0, .095]], 4), .007, 6), GELAP]
];
// anglo dari ember berlubang, bara menyala
const angloBara = () => [
  ['ember', `${bubut([[0, .1], [.12, .1], [.155, .36], [.145, .36], [.112, .115], [0, .115]], 22)} | cut(${satu(lingkar(8, a => `cyl(0.018,0.12,segs=8,axis=x) | move(0.13,0,0.17) | rot(0,0,${f(der(a))})`))}) | cut(${satu(lingkar(8, a => `cyl(0.02,0.12,segs=8,axis=x) | move(0.14,0,0.26) | rot(0,0,${f(der(a) + 22)})`))})`, KARAT_TUA],
  ['kaki', satu([90, 210, 330].map(a => batangBulat([.1 * Math.cos(rad(a)), .1 * Math.sin(rad(a)), .12], [.15 * Math.cos(rad(a)), .15 * Math.sin(rad(a)), 0], .011, 6))), BESI],
  ['arang', satu(lingkar(6, (a, i) => `${bentukBongkah(80 + i)} | scale(0.045,0.045,0.04) | move(${f(.07 * Math.cos(a))},${f(.07 * Math.sin(a))},0.31)`)), HITAM],
  ['bara', `${bulat(.125, .125, .03, 0, 0, .29, 16)}`, BARA],
  ['kawat', satu([-.05, 0, .05].map(y => `cyl(0.005,0.31,segs=6,axis=x) | move(0,${y},0.362)`)), BESI]
];

/* ---------- barang pribadi ---------- */
const cangkir = () => [
  ['kaleng', `${bubut([[0, 0], [.034, 0], [.038, .075], [.034, .075], [.031, .008], [0, .008]], 16)} | add(${pipa(halus([[.036, 0, .062], [.06, 0, .055], [.058, 0, .025], [.035, 0, .018]], 3), .0045, 6)})`, ENAMEL]
];
const kalengRansum = () => [
  ['badan', bubut([[0, 0], [.042, 0], [.045, .005], [.042, .01], [.042, .095], [.045, .1], [.042, .105], [0, .102]], 18), SENG],
  ['kertas', bubut([[.0425, .02], [.0435, .02], [.0435, .085], [.0425, .085], [.0425, .02]], 18), M('paper', '#9a8a5c', .9)]
];
const kalengTerbuka = () => [
  ['badan', `${bubut([[0, 0], [.042, 0], [.045, .005], [.042, .01], [.042, .1], [.039, .1], [.039, .06], [0, .055]], 18)} | add(cyl(0.041,0.003,segs=18) | rot(70,0,0) | move(0,0.05,0.135))`, SENG]
];
const rantang = () => [
  ['badan', `loft([${[[0, .085, .05], [.01, .092, .056], [.08, .096, .06], [.085, .1, .063], [.1, .098, .062], [.115, .08, .048]].map(([z, a, b]) => `(${z},${titik(lingkar(20, t => [a * Math.cos(t), b * Math.sin(t) + (Math.sin(t) < 0 ? .02 : 0)]))})`).join(',')}],segs=20)`, HIJAU_TUA],
  ['kawat', pipa(halus([[-.098, 0, .07], [-.11, -.05, .1], [0, -.08, .13], [.11, -.05, .1], [.098, 0, .07]], 4), .004, 6), BAJA]
];
const botolMinum = () => [
  ['badan', `loft([${[[0, .05, .03], [.015, .07, .042], [.08, .082, .05], [.15, .074, .044], [.18, .035, .028], [.19, .02, .02]].map(([z, a, b]) => `(${z},${titik(lingkar(20, t => [a * Math.cos(t), b * Math.sin(t)]))})`).join(',')}],segs=20) | smooth(50)`, M('canvas', '#7a7550', .95)],
  ['tutup', `${tabung(.017, .025, 0, 0, .202, 'z', 12)} | add(${cincin(.02, .003, 0, 0, .19, null, 12, 5)})`, GELAP],
  ['tali', `sweep([(-0.009,-0.0015),(0.009,-0.0015),(0.009,0.0015),(-0.009,0.0015)], ${titik(halus([[-.078, 0, .12], [-.1, .0, .19], [-.02, .03, .26], [.09, .0, .2], [.078, 0, .12]], 4))}, up=(0,1,0))`, KULIT]
];
const termos = () => [
  ['badan', bubut([[0, 0], [.05, 0], [.052, .01], [.052, .22], [.035, .25], [0, .25]], 20), HIJAU],
  ['cawan', `${bubut([[0, .245], [.036, .245], [.04, .31], [0, .315]], 18)} | add(${satu([.03, .2].map(z => cincin(.052, .004, 0, 0, z, null, 16, 4)))}) | add(${pipa(halus([[.05, 0, .19], [.082, 0, .17], [.082, 0, .08], [.05, 0, .06]], 2), .006, 5)})`, SENG]
];
// ransel berdiri + selimut gulung di atasnya, tinggi ±0,45
function ranselTentara() {
  const badan = [[0, .13, .08], [.03, .15, .095], [.16, .165, .11], [.28, .155, .1], [.34, .13, .08], [.36, .09, .05]];
  return [
    ['badan', `loft([${badan.map(([z, a, b]) => `(${z},${titik(lingkar(20, t => [Math.sign(Math.cos(t)) * Math.pow(Math.abs(Math.cos(t)), .55) * a, Math.sign(Math.sin(t)) * Math.pow(Math.abs(Math.sin(t)), .6) * b]))})`).join(',')}],segs=20) | smooth(50)`, KANVAS],
    ['tutup', `${kotak(.27, .03, .17, 0, -.1, .255, .012, [-6, 0, 0])} | add(${kotak(.15, .04, .12, 0, -.108, .1, .014)})`, M('canvas', '#77704b', .95)],
    ['sabuk', satu([-1, 1].flatMap(s => [kotak(.022, .012, .28, s * .075, -.128, .2), kotak(.034, .014, .026, s * .075, -.133, .15), cincin(.054, .006, s * .1, 0, .4, [0, 90, 0], 16, 6)])), KULIT],
    ['selimut', `${bubut([[0, -.19], [.045, -.19], [.052, -.175], [.052, .175], [.045, .19], [0, .19]], 18)} | rot(0,90,0) | move(0,0,0.4)`, SELIMUT]
  ];
}
// jaket/mantel tergantung: kait di z = 0, dinding di y = 0, panjang p
function jaketGantung(p = .9, bahan = JAKET) {
  const irisan = [[-.03, .055, .03], [-.075, .12, .045], [-.12, .2, .055], [-.2, .215, .062], [-.45 * p - .05, .2, .055], [-.75 * p, .225, .06], [-p, .25, .07]];
  const badan = irisan.map(([z, a, b], k) => `(${f(z)},${titik(lingkar(24, (t, i) => {
    const lipat = 1 + (k > 2 ? .09 * (k - 2) / 4 * (i % 4 < 2 ? 1 : -1) : 0);
    return [a * Math.cos(t), -b - .012 + b * Math.sin(t) * lipat];
  }))})`).reverse();
  const lengan = s => `loft([${[[0, .055], [.16, .058], [.34, .05], [.5, .055]].map(([z, r]) => `(${z},${titik(lingkar(12, t => [r * Math.cos(t), r * .75 * Math.sin(t)]))})`).join(',')}],segs=12) | rot(180,${s * -9},0) | move(${f(s * .2)},-0.075,-0.13)`;
  return [
    ['kain', `loft([${badan.join(',')}],segs=24) | smooth(50)`, bahan],
    ['lengan', `${satu([-1, 1].map(lengan))} | smooth(50)`, bahan],
    ['kerah', `${satu([-1, 1].map(s => `extrude2d([(0,0),(0.075,-0.02),(0.09,-0.1),(0.02,-0.14)], z0=-0.006, z1=0.006) | rot(90,0,0) | scale(${s},1,1) | move(${s * .004},-0.112,-0.07)`))} | add(${kotak(.006, .008, p * .72, 0, -.128, -p * .55)})`, M('canvas', '#5a583c', .95)],
    ['kancing', satu(deret(-.24, -p * .75, 4).map(z => `cyl(0.012,0.008,segs=10,axis=y) | move(0.022,-0.132,${f(z)})`)), KUNINGAN],
    ['kait', `${pipa(halus([[0, 0, .01], [0, -.05, 0], [0, -.075, .02], [0, -.07, .045]], 4), .006, 6)} | add(${kotak(.03, .01, .07, 0, -.005, .01)})`, BESI]
  ];
}
const selimutGulung = () => [
  ['kain', `${bubut([[0, -.27], [.03, -.27], [.034, -.262], [.055, -.262], [.06, -.268], [.075, -.265], [.08, -.24], [.078, 0], [.081, .24], [.075, .265], [.03, .27], [0, .262]], 20)} | rot(0,90,0) | move(0,0,0.08)`, SELIMUT],
  ['tali', satu([-.14, .14].map(x => cincin(.081, .006, x, 0, .08, [0, 90, 0], 20, 6))), TALI]
];
// tikar anyam: bilah selang-seling
const tikarAnyam = (l = 1.7, w = .65) => [
  ['anyam', satu(deret(-l / 2 + .05, l / 2 - .05, Math.round(l / .1)).map((x, i) => kotak(.094, w - (i % 2) * .015, .008, x, 0, .005 + (i % 2) * .001))), JERAMI],
  ['tepi', satu([-1, 1].map(s => kotak(l, .03, .011, 0, s * (w / 2 - .015), .006))), KANVAS]
];

/* ---------- alat kerja ---------- */
const emberSeng = (air = false) => [
  ['badan', `${bubut([[0, .01], [.095, 0], [.1, .0], [.135, .25], [.141, .255], [.135, .262], [.127, .25], [.094, .02], [0, .02]], 22)} | add(${cincin(.115, .005, 0, 0, .12, null, 20, 4)})`, SENG],
  ['gagang', `${pipa(halus([[-.135, 0, .235], [-.13, -.07, .2], [0, -.13, .17], [.13, -.07, .2], [.135, 0, .235]], 3), .005, 4)} | add(${satu([-1, 1].map(s => kotak(.012, .035, .04, s * .135, 0, .235)))})`, BESI],
  ...(air ? [['air', tabung(.115, .006, 0, 0, .17, 'z', 20), GENANGAN]] : [])
];
// sekop tegak, daun di bawah (ujung z = 0), gagang T di z = 1,05
const sekopTegak = () => [
  ['gagang', `${tabung(.016, .74, 0, 0, .66, 'z', 10)} | add(${tabung(.015, .14, 0, 0, 1.035, 'x', 10)})`, KAYU_MUDA],
  ['daun', `extrude2d(${titik(halus([[-.09, .28], [.09, .28], [.1, .16], [.07, .06], [0, 0], [-.07, .06], [-.1, .16]], 3, true))}, z0=-0.005, z1=0.005) | rot(90,0,0) | add(${tabung(.022, .16, 0, -.004, .33, 'z', 12)})`, BESI]
];
const beliung = () => [
  ['gagang', bubut([[0, 0], [.018, 0], [.016, .4], [.022, .84], [0, .84]], 10), KAYU],
  ['besi', `${pelatXZ(halus([[-.3, .74], [-.16, .8], [0, .82], [.16, .8], [.29, .75], [.3, .765], [.16, .835], [0, .86], [-.16, .835], [-.31, .755]], 3, true), .03)} | add(${kotak(.07, .055, .075, 0, 0, .82, .008)})`, BESI]
];
// tangga serbu tegak setinggi t
const tanggaSerbu = (t = 2.3) => [
  ['ibu', satu([-1, 1].map(s => kotak(.045, .08, t, s * .21, 0, t / 2, .006))), KAYU],
  ['anak', satu(deret(.25, t - .2, Math.round(t / .29)).map((z, i) => kotak(.48 + (i % 2) * .02, .03, .06, 0, -.045, z, 0, [0, i % 2 ? 1.2 : -.8, 0]))), KAYU_MUDA]
];
// periskop parit: tabung kotak tegak; lensa atas menghadap −y, lubang intip bawah menghadap +y
const periskopParit = (t = 1.05) => [
  ['tabung', `${kotak(.085, .07, t, 0, 0, t / 2, .006)} | cut(box(0.06,0.06,0.075) | move(0,-0.025,${f(t - .065)})) | cut(box(0.05,0.06,0.05) | move(0,0.025,0.075))`, HIJAU_TUA],
  ['cermin', `${`box(0.058,0.004,0.085) | rot(45,0,0) | move(0,0.002,${f(t - .065)})`} | add(box(0.05,0.004,0.06) | rot(45,0,0) | move(0,0,0.075))`, BAJA],
  ['tudung', `${kotak(.1, .1, .014, 0, -.012, t + .004)} | add(${satu([.2, t * .55].map(z => kotak(.095, .08, .022, 0, 0, z)))})`, GELAP],
  ['pegangan', `${tabung(.014, .2, 0, 0, .02, 'x', 10)} | add(${tabung(.012, .05, 0, .055, .075, 'y', 12)})`, KAYU_TUA]
];
// teropong lapangan rebah, lensa besar ke −y
const teropongKecil = () => [
  ['badan', satu([-1, 1].map(s => `${`cone(0.03,0.022,0.09,segs=18) | rot(-90,0,0) | move(${s * .036},-0.055,0.03)`} | add(${tabung(.02, .06, s * .032, .015, .034, 'y', 16)}) | add(${tabung(.017, .025, s * .03, .055, .034, 'y', 14)})`)), BAKELIT],
  ['engsel', `${tabung(.008, .09, 0, 0, .036, 'y', 10)} | add(${satu([-.03, .02].map(y => kotak(.05, .012, .01, 0, y, .037)))}) | add(${satu([-1, 1].map(s => cincin(.031, .003, s * .036, -.1, .03, [90, 0, 0], 16, 4)))})`, KUNINGAN],
  ['kaca', satu([-1, 1].map(s => tabung(.027, .003, s * .036, -.098, .03, 'y', 16))), KACA]
];
// teropong besar berkaki tiga (pengamat), tinggi sumbu t
const teropongKaki = (t = 1.3) => [
  ['kaki', satu([90, 210, 330].map(a => `${batangBulat([.03 * Math.cos(rad(a)), .03 * Math.sin(rad(a)), t - .16], [.3 * Math.cos(rad(a)), .3 * Math.sin(rad(a)), 0], .014, 8)}`)), KAYU],
  ['kepala', `${tabung(.035, .1, 0, 0, t - .13, 'z', 14)} | add(${kotak(.12, .06, .02, 0, 0, t - .07)}) | add(${tabung(.022, .05, .06, 0, t - .12, 'x', 12)})`, BAJA],
  ['badan', satu([-1, 1].map(s => `cone(0.042,0.03,0.17,segs=18) | rot(-90,0,0) | move(${s * .05},-0.12,${t}) | add(${tabung(.028, .16, s * .047, .03, t, 'y', 16)}) | add(${tabung(.022, .05, s * .04, .13, t, 'y', 14)})`)), HIJAU_TUA],
  ['kaca', satu([-1, 1].map(s => tabung(.037, .004, s * .05, -.204, t, 'y', 16))), KACA]
];
const kotakAlat = () => [
  ['kotak', `${kotak(.4, .2, .16, 0, 0, .08, .01)} | cut(box(0.38,0.18,0.14) | move(0,0,0.1))`, HIJAU],
  ['gagang', `${tabung(.012, .38, 0, 0, .23, 'x', 10)} | add(${satu([-1, 1].map(s => kotak(.012, .04, .15, s * .185, 0, .165)))})`, GELAP],
  ['alat', `${batangBulat([-.15, -.05, .12], [.13, -.03, .15], .011, 8)} | add(${kotak(.05, .03, .02, .14, -.03, .155)}) | add(${batangBulat([-.12, .05, .13], [.12, .02, .145], .009, 8)}) | add(${cincin(.022, .008, .14, .018, .147, null, 14, 6)}) | add(${kotak(.09, .04, .035, -.12, .02, .16, .006)})`, BAJA]
];
// pompa genangan bertuas: badan silinder di papan, selang ke lantai dan keluar
const pompaTuas = () => [
  ['alas', satu([-.1, 0, .1].map(y => kotak(.5, .09, .03, 0, y, .015))), KAYU_TUA],
  ['badan', `${bubut([[0, .03], [.085, .03], [.09, .05], [.075, .06], [.075, .42], [.09, .43], [.09, .46], [.04, .48], [0, .48]], 22)} | add(${tabung(.035, .1, .1, 0, .12, 'x', 14)}) | add(${tabung(.035, .1, -.1, 0, .36, 'x', 14)}) | add(${kotak(.03, .05, .3, .11, 0, .56, .006)})`, HIJAU_TUA],
  ['gelang', satu([[.077, .14], [.077, .34]].map(([r, z]) => cincin(r, .008, 0, 0, z, null, 22, 6))), KUNINGAN],
  ['tuas', `${tabung(.013, .3, 0, 0, .57, 'z', 10)} | add(${batangKotak([.14, 0, .69], [-.52, 0, .8], .028, .035, .005)}) | add(${tabung(.016, .12, -.5, 0, .795, 'y', 10)}) | add(${tabung(.012, .07, .11, 0, .69, 'y', 8)})`, BAJA]
];
const selangKaret = (jalur, r = .024) => [['selang', pipa(halus(jalur, 6), r, 10), KARET]];

/* ---------- senjata & amunisi ---------- */
// senapan mesin ringan generik, 1,1 m. Titik 0 = poros dudukan, laras ke −y, popor ke +y, sisi atas +z
const senapanMesinRingan = () => [
  ['laras', `${tabung(.013, .3, 0, -.62, .02, 'y', 12)} | add(${bubutLaras([[0, .74], [.013, .74], [.024, .79], [.026, .84], [.01, .84], [.01, .76], [0, .76]], 16)} | move(0,0,0.02)) | add(${kotak(.006, .012, .04, 0, -.7, .055)})`, BESI],
  ['selubung', `${tabung(.03, .42, 0, -.33, .02, 'y', 18)} | cut(${satu(deret(-.48, -.18, 4).flatMap(y => [0, 90].map(a => `cyl(0.0105,0.12,segs=6,axis=x) | rot(0,${a},0) | move(0,${f(y)},0.02)`)))})`, GELAP],
  ['badan', `${kotak(.055, .36, .085, 0, .05, .01, .008)} | add(${kotak(.05, .2, .02, 0, .04, .062)}) | add(${kotak(.01, .03, .04, 0, .18, .085)}) | add(${tabung(.009, .05, .05, .1, .02, 'x', 8)}) | add(${bulat(.013, .013, .013, .08, .1, .02, 10)})`, BESI_COR],
  ['tromol', `${tabung(.085, .07, 0, -.02, -.085, 'y', 24)} | add(${satu([-.058, .018].map(y => cincin(.08, .006, 0, y, -.085, [90, 0, 0], 18, 4)))}) | add(${kotak(.05, .06, .05, 0, -.02, -.03)})`, HIJAU_TUA],
  ['popor', `${pelatYZ(halus([[.22, .04], [.36, .035], [.52, .03], [.53, -.1], [.5, -.115], [.38, -.045], [.24, -.035]], 3, true), .042)} | bevel(sharp,0.008) | add(${pelatYZ(halus([[.13, -.03], [.175, -.03], [.2, -.13], [.16, -.14]], 3, true), .032)} | bevel(sharp,0.006))`, KAYU],
  ['pelatuk', pipa(halus([[0, .06, -.03], [0, .07, -.07], [0, .11, -.075], [0, .14, -.045]], 3), .004, 6), BESI]
];
// dudukan garpu untuk senapan mesin: tiang pendek setinggi t (poros di z = t)
const dudukanGarpu = t => [
  ['besi', `${bubut([[0, 0], [.1, 0], [.1, .014], [.035, .03], [.026, .05], [.026, t - .09], [0, t - .09]], 18)} | add(${kotak(.1, .05, .02, 0, 0, t - .085)}) | add(${satu([-1, 1].map(s => kotak(.014, .04, .1, s * .041, 0, t - .035)))}) | add(${tabung(.008, .11, 0, 0, t - .005, 'x', 8)})`, BAJA]
];
// tripod rendah untuk senapan mesin, poros di z = t
const tripodRendah = (t = .5) => [
  ['kaki', satu([[-.36, -.34], [.36, -.34], [0, .46]].map(([x, y]) => `${batangBulat([x * .08, y * .08, t - .13], [x, y, .03], .017, 10)} | add(${tabung(.04, .014, x, y, .01, 'z', 14)}) | add(${tabung(.018, .04, x, y, .028, 'z', 10)})`)), HIJAU],
  ['kepala', `${tabung(.045, .08, 0, 0, t - .13, 'z', 18)} | add(${kotak(.11, .06, .022, 0, 0, t - .082)}) | add(${satu([-1, 1].map(s => kotak(.015, .045, .1, s * .045, 0, t - .035)))}) | add(${tabung(.009, .12, 0, 0, t - .005, 'x', 8)})`, BAJA]
];
const kotakPeluru = () => [
  ['kotak', `${kotak(.15, .3, .19, 0, 0, .095, .008)} | add(${kotak(.16, .31, .024, 0, 0, .186)}) | add(${satu([-1, 1].map(s => kotak(.008, .26, .1, s * .076, 0, .09)))})`, HIJAU],
  ['kait', `${kotak(.035, .01, .07, 0, -.156, .165)} | add(${pipa(halus([[0, -.07, .198], [0, -.06, .228], [0, .06, .228], [0, .07, .198]], 3), .006, 6)})`, BESI]
];
// kotak peluru terbuka: tutup terlipat ke samping, sabuk peluru menjulur
const kotakPeluruBuka = () => [
  ['kotak', `${kotak(.15, .3, .19, 0, 0, .095, .008)} | cut(box(0.134,0.284,0.19) | move(0,0,0.11)) | add(box(0.012,0.31,0.15) | rot(0,24,0) | move(0.11,0,0.13))`, HIJAU],
  ['sabuk', `${satu(deret(-.115, .115, 10).map((y, i) => `cyl(0.008,0.085,segs=6,axis=x) | add(cone(0.007,0.001,0.026,segs=6) | rot(0,-90,0) | move(-0.055,0,0)) | rot(0,${i % 2 ? 5 : -5},${i % 3 * 2 - 2}) | move(0.008,${f(y)},${f(.162 + (i % 3) * .005)})`))}`, KUNINGAN]
];
const SELONGSONG_KECIL = 'cyl(0.0075,0.06,segs=8,axis=x)';
// peluru meriam siap tembak di peti rendah terbuka: n butir rebah, jari-jari r, panjang t
function petiPeluruMeriam(n, r, t) {
  const w = n * r * 2.5 + .05, d = t + .08, h = r * 1.5 + .05;
  return [
    ['peti', satu([kotak(w, d, .02, 0, 0, .03), ...[-1, 1].flatMap(s => [kotak(w, .02, h, 0, s * d / 2, .02 + h / 2), kotak(.02, d, h, s * w / 2, 0, .02 + h / 2), kotak(.05, d + .04, .02, s * w * .32, 0, .01)])]), KAYU_MUDA],
    ['takik', satu([-.28, .3].map(k => `${kotak(w - .03, .03, r + .03, 0, k * t, .04 + (r + .03) / 2)} | cut(${satu(deret(-(n - 1) * r * 1.25, (n - 1) * r * 1.25, n).map(x => tabung(r * 1.03, .1, x, k * t, .05 + r, 'y', 14)))})`)), KAYU_TUA],
    ['badan', satu(deret(-(n - 1) * r * 1.25, (n - 1) * r * 1.25, n).map(x => `${badanPeluru(r, t)} | rot(90,0,0) | move(${f(x)},${f(t / 2)},${f(.05 + r)})`)), HIJAU_TUA],
    ['kuning', satu(deret(-(n - 1) * r * 1.25, (n - 1) * r * 1.25, n).flatMap(x => [`${sumbuPeluru(r, t)} | rot(90,0,0) | move(${f(x)},${f(t / 2)},${f(.05 + r)})`, `${pitaPeluru(r, t)} | rot(90,0,0) | move(${f(x)},${f(t / 2)},${f(.05 + r)})`])), KUNINGAN]
  ];
}
// rebah sepanjang y: tongkat pembersih/pelantak panjang l, bulu di ujung −y
const pelantakPanjang = (l = 1.9, r = .05) => [
  ['kayu', `${tabung(.017, l - .2, 0, .05, 0, 'y', 10)} | add(${tabung(r * .95, .1, 0, l / 2 - .02, 0, 'y', 16)})`, KAYU_MUDA],
  ['bulu', bubutLaras([[0, l / 2 - .17], [r * .7, l / 2 - .17], [r, l / 2 - .13], [r * 1.05, l / 2 - .04], [r * .8, l / 2], [0, l / 2]], 16), KASUR]
];
// gulungan tali rebah di z = 0
const taliGulung = (R = .16) => [
  ['lilit', satu([0, 1, 2, 3].map(k => cincin(R - (k % 2) * .022, .0155, .008 * k - .012, 0, .016 + k * .024, null, 26, 7))), TALI],
  ['ujung', pipa(halus([[R - .02, .05, .095], [R + .05, .06, .04], [R + .13, .03, .016], [R + .2, .09, .016]], 4), .0145, 7), TALI]
];
// tumpukan bola meriam 3 × 3 (14 butir) di tatakan kayu
function tumpukanBola(isi, x, y, r) {
  const butir = [3, 2, 1].flatMap((n, k) => deret(-(n - 1) * r, (n - 1) * r, n).flatMap(a => deret(-(n - 1) * r, (n - 1) * r, n).map(b => [x + a, y + b, .03 + r + k * r * 1.414])));
  isi.salin('r_awak_bola', `sphere(${f(r * .995)},segs=18,rings=12)`, BESI_COR, butir);
  isi.tambah('r_awak_tatakan', satu([-1, 1].flatMap(s => [kotak(r * 6.6, .035, .045, x, y + s * r * 3.1, .0225), kotak(.035, r * 6, .045, x + s * r * 3.1, y, .0225)])) + ` | add(${kotak(r * 6, r * 6, .03, x, y, .015)})`, KAYU_TUA);
}
const jamDinding = () => [
  ['rumah', `${bubut([[0, 0], [.12, 0], [.128, .012], [.124, .04], [.11, .045], [.11, .03], [0, .03]], 30)} | rot(90,0,0)`, KAYU_TUA],
  ['muka', `cyl(0.108,0.006,segs=28,axis=y) | move(0,-0.032,0)`, ENAMEL],
  ['jarum', `${satu(lingkar(12, (a, i) => `box(${i % 3 ? .005 : .008},0.004,${i % 3 ? .014 : .024}) | move(0,0,0.088) | rot(0,${f(der(a))},0) | move(0,-0.036,0)`))} | add(box(0.009,0.004,0.055) | move(0,0,0.024) | rot(0,-55,0) | move(0,-0.039,0)) | add(box(0.006,0.004,0.085) | move(0,0,0.036) | rot(0,60,0) | move(0,-0.042,0)) | add(cyl(0.008,0.014,segs=10,axis=y) | move(0,-0.04,0))`, HITAM]
];

/* ============================================================ SENJATA KUNO */

/* ---------- meriam-kuno-roda: meriam lapangan perunggu ±1800-an ----------
   Perkiraan: laras 1,75 m, roda Ø 1,44 m, jejak 1,5 m, panjang total ±3,5 m. */
function meriamKunoRoda() {
  const isi = lembar();
  const R = .72, TZ = 1.03, TY = -.06;
  const laras = (e) => pindah(e, 0, TY, TZ);

  // --- laras perunggu: cincin pangkal, badan bertingkat, moncong mengembang, lubang benar-benar bolong ---
  const profil = [
    [0, -.88], [.03, -.875], [.052, -.85], [.055, -.825], [.045, -.795], [.032, -.775], [.036, -.755], [.09, -.74], [.15, -.715],
    [.182, -.7], [.184, -.665], [.17, -.65], [.166, -.4], [.162, -.18], [.172, -.17], [.172, -.14], [.156, -.13], [.148, .12],
    [.156, .13], [.156, .155], [.138, .165], [.118, .72], [.126, .73], [.126, .75], [.118, .762], [.124, .82], [.142, .885], [.146, .905],
    [.138, .925], [.12, .935], [.062, .935], [.058, .92], [.058, .2], [0, .2]
  ];
  isi.tambah('r_laras_tabung', laras(bubutLaras(profil, 32)), PERUNGGU);
  isi.tambah('r_laras_trunnion', laras(`${tabung(.05, .52, 0, 0, 0, 'x', 20)} | add(${tabung(.072, .37, 0, 0, 0, 'x', 20)})`), PERUNGGU);
  // dua gagang angkat melengkung di atas titik berat
  isi.tambah('r_laras_gagang', laras(satu([-1, 1].map(s => pipa(halus([[s * .06, .1, .13], [s * .075, .08, .185], [s * .08, 0, .205], [s * .075, -.08, .185], [s * .06, -.1, .13]], 4), .014)))), PERUNGGU);
  isi.tambah('r_laras_sumbu', laras(`${tabung(.008, .05, 0, .6, .185, 'z', 8)} | add(${kotak(.05, .07, .012, 0, .6, .17, .003)})`), BESI);
  isi.tambah('r_laras_bidik', laras(kotak(.012, .03, .03, 0, -.905, .15, .003)), PERUNGGU);

  // --- kereta: dua pipi berprofil + balok ekor ---
  const pipi = halus([[-.42, .74], [-.44, .92], [-.32, 1.0], [-.13, 1.02], [.06, 1.02], [.3, .98], [.62, .86], [.98, .66], [1.06, .54], [.9, .52], [.5, .62], [.1, .68], [-.2, .68]], 4, true);
  [-1, 1].forEach((s, i) => {
    isi.tambah(`pipi${i}`, `${pelatYZ(pipi, .075, s * .215)} | bevel(sharp,0.008)`, KAYU);
    isi.tambah(`tutup_trunnion${i}`, pindah(`cyl(0.075,0.09,segs=24,axis=x) | cut(box(0.2,0.3,0.1) | move(0,0,-0.055))`, s * .215, TY, TZ + .008), BESI);
    isi.tambah(`lis_pipi${i}`, satu([[-.3, .85, .3], [.36, .81, .3], [.78, .65, .2]].map(([y, z, t]) => kotak(.088, .035, t, s * .215, y, z, .004))), BESI);
    isi.salin(`baut_pipi${i}`, 'cyl(0.017,0.02,segs=8,axis=x)', BESI, [[-.3, .92], [-.3, .78], [.36, .88], [.36, .74], [.78, .68], [.05, .86], [-.16, .8]].map(([y, z]) => [s * .264, y, z]));
  });
  isi.tambah('ekor', `${batangKotak([0, .0, .74], [0, 2.32, .16], .2, .17, .018)}`, KAYU);
  isi.tambah('ekor_lis', satu([[1.2, .4365], [1.72, .3065], [2.18, .1915]].map(([y, z]) => `box(0.215,0.045,0.186) | rot(-14,0,0) | move(0,${y},${z})`)), BESI);
  isi.tambah('sepatu_ekor', `${pelatYZ([[2.1, .05], [2.3, 0], [2.46, .01], [2.47, .2], [2.34, .26], [2.12, .3]], .23)} | bevel(sharp,0.01)`, BESI);
  isi.tambah('mata_ekor', cincin(.075, .019, 0, 2.55, .11, [0, 90, 0], 24, 10), BESI);
  isi.tambah('tuas_ekor', `${batangBulat([0, 2.2, .24], [0, 2.82, .5], .024)} | add(${cincin(.04, .01, 0, 2.3, .29, [60, 0, 0], 18, 8)})`, KAYU_TUA);

  // --- poros, sekrup dongak ---
  isi.tambah('poros', `${kotak(1.3, .15, .15, 0, 0, R, .015)} | add(${tabung(.034, 1.86, 0, 0, R, 'x', 16)})`, KAYU_TUA);
  isi.tambah('poros_pasak', satu([-1, 1].map(s => `${tabung(.05, .03, s * .925, 0, R, 'x', 16)} | add(${tabung(.008, .13, s * .925, 0, R, 'z', 8)})`)), BESI);
  isi.tambah('sekrup_dongak', `${bubut([[0, .62], ...Array.from({ length: 12 }, (_, i) => [[.021, .622 + i * .02], [.029, .632 + i * .02]]).flat(), [0, .862]], 12)} | move(0,0.6,0) | add(${tabung(.02, .34, 0, .6, .7, 'z', 12)}) | add(${tabung(.045, .04, 0, .6, .625, 'z', 16)}) | add(${satu([0, 90].map(a => `cyl(0.01,0.2,segs=8,axis=x) | rot(0,0,${a}) | move(0,0.6,0.63)`))})`, BESI);
  rodaJari(isi, 'fl', -.76, 0, R);
  rodaJari(isi, 'fr', .76, 0, R);

  // --- alat: sekop & pelantak di sisi ekor, ember menggantung di poros ---
  const naik = [0, -2.32, .58];                              // arah balok ekor dari ujung belakang ke depan
  const diEkor = (k, x) => [x, 2.32 + naik[1] * k, .16 + naik[2] * k];
  isi.tambah('sekop_gagang', `${batangBulat(diEkor(.3, .16), diEkor(.72, .16), .017)} | add(${tabung(.014, .13, .16, 2.32 - 2.32 * .725, .16 + .58 * .725, 'x', 10)})`, KAYU_MUDA);
  isi.tambah('sekop_daun', `extrude2d(${titik(halus([[-.09, .15], [.09, .15], [.1, 0], [.07, -.1], [0, -.17], [-.07, -.1], [-.1, 0]], 3, true))}, z0=-0.006, z1=0.006) | rot(0,90,0) | rot(-14,0,0) | rot(0,0,180) | move${P(.16, 1.78, .29)}`, BESI);
  isi.tambah('pelantak', `${batangBulat(diEkor(.05, -.15), diEkor(.82, -.15), .018)} | add(${batangBulat(diEkor(.0, -.15), diEkor(.07, -.15), .05, 18)})`, KAYU_MUDA);
  isi.tambah('pelantak_bulu', batangBulat(diEkor(.82, -.15), diEkor(.93, -.15), .052, 18), KANVAS);
  isi.tambah('ikat_alat', satu([.4, .6].map(k => `box(0.37,0.03,0.04) | rot(-14,0,0) | move${P(...diEkor(k, 0))}`)), KULIT);
  isi.tambah('ember', pindah(`${bubut([[0, 0], [.1, 0], [.13, .24], [.118, .24], [.09, .02], [0, .02]], 20)}`, .4, .13, .22), KAYU_TUA);
  isi.tambah('ember_simpai', satu([[.107, .05], [.126, .2]].map(([r, z]) => cincin(r, .008, .4, .13, .22 + z, null, 20, 5))), BESI);
  isi.tambah('ember_gagang', pipa(halus([[.275, .13, .44], [.3, .13, .56], [.4, .13, .63], [.5, .13, .56], [.525, .13, .44]], 5), .009), BESI);
  isi.tambah('ember_kait', pipa(halus([[.4, .085, .7], [.4, .14, .69], [.4, .15, .65], [.4, .13, .62], [.4, .1, .635]], 4), .01), BESI);

  // --- perlengkapan awak di tanah: tumpukan bola, peti mesiu, tali tarik, tongkat sumbu ---
  tumpukanBola(isi, -1.25, .75, .057);
  pasang(isi, 'r_awak_peti_mesiu', petiTutup(.42, .32, .3), [[1.22, 1.1, 0, -14]]);
  pasang(isi, 'r_awak_tali_tarik', taliGulung(.17), [[-1.2, 1.5, 0, 30]]);
  isi.tambah('r_awak_sumbu', `${batangBulat([1.62, .5, .014], [1.78, 1.68, .014], .013, 10)} | add(${pipa(halus([[1.62, .5, .014], [1.58, .4, .03], [1.64, .34, .03], [1.67, .42, .022], [1.62, .55, .03]], 4), .009, 6)})`, KAYU_TUA);
  return isi.L;
}

/* ---------- meriam-benteng-kuno: meriam besi cor di kereta kapal/benteng ----------
   Perkiraan: laras 2,6 m, kereta 1,85 m, 4 roda kayu pejal. */
function meriamBentengKuno() {
  const isi = lembar();
  const TZ = .84, TY = -.3, X = .3;
  const laras = (e) => pindah(e, 0, TY, TZ);
  const profil = [
    [0, -1.2], [.04, -1.195], [.075, -1.16], [.078, -1.12], [.055, -1.08], [.04, -1.05], [.06, -1.03], [.15, -1.01], [.215, -.985],
    [.246, -.96], [.248, -.91], [.225, -.895], [.222, -.62], [.23, -.61], [.23, -.57], [.212, -.56], [.206, -.2], [.216, -.19], [.216, -.14],
    [.196, -.13], [.185, .2], [.196, .21], [.196, .25], [.174, .26], [.148, 1.05], [.158, 1.06], [.158, 1.09], [.148, 1.1], [.156, 1.2],
    [.184, 1.3], [.19, 1.33], [.18, 1.36], [.155, 1.375], [.078, 1.375], [.072, 1.355], [.072, .4], [0, .4]
  ];
  isi.tambah('r_laras_tabung', laras(bubutLaras(profil, 32)), BESI_COR);
  isi.tambah('r_laras_trunnion', laras(tabung(.068, .8, 0, 0, -.02, 'x', 22)), BESI_COR);
  isi.tambah('r_laras_sumbu', laras(`${kotak(.07, .12, .03, 0, .84, .235, .006)} | add(${tabung(.007, .06, 0, .84, .27, 'z', 8)})`), BESI);

  // --- pipi bertangga + bantalan roda ---
  const pipi = [[-.72, .3], [-.72, .74], [-.62, .84], [-.42, .86], [-.18, .86], [-.06, .84], [.1, .84], [.1, .72], [.36, .72], [.36, .6], [.62, .6], [.62, .48], [.88, .48], [.88, .36], [1.12, .36], [1.12, .26], [.98, .22], [.6, .26], [.24, .32], [-.1, .32], [-.4, .26]];
  [-1, 1].forEach((s, i) => {
    isi.tambah(`pipi${i}`, `${pelatYZ(pipi, .13, s * X)} | bevel(sharp,0.01)`, KAYU);
    isi.tambah(`sambung_pipi${i}`, satu([[-.06, .59], [.36, .45]].map(([y, z]) => kotak(.134, .012, .3, s * X, y, z))), KAYU_TUA);
    isi.tambah(`tutup_trunnion${i}`, pindah('cyl(0.095,0.12,segs=24,axis=x) | cut(box(0.3,0.4,0.12) | move(0,0,-0.07))', s * X, TY, TZ), BESI);
    isi.salin(`baut_pipi${i}`, 'cyl(0.022,0.025,segs=8,axis=x)', BESI, [[-.62, .66], [-.62, .42], [-.3, .5], [.0, .62], [.24, .52], [.5, .46], [.98, .3], [.74, .38]].map(([y, z]) => [s * (X + .073), y, z]));
    // cincin tali + mata baut
    isi.tambah(`cincin_tali${i}`, satu([[.18, .6], [.78, .32], [-.5, .56]].map(([y, z]) => cincin(.05, .012, s * (X + .1), y, z - .04, [0, 90, 0], 20, 8) + ` | add(${cincin(.02, .009, s * (X + .085), y, z, [90, 0, 0], 14, 8)})`)), BESI);
  });
  isi.tambah('palang', `${kotak(.5, .14, .3, 0, -.6, .52, .012)} | add(${kotak(.5, .5, .09, 0, .55, .42, .01)}) | add(${kotak(.5, .1, .14, 0, .12, .42, .01)})`, KAYU_TUA);

  // --- poros + 4 roda pejal ---
  [[-.46, .215, 'f'], [.8, .185, 'r']].forEach(([y, r, d]) => {
    isi.tambah(`poros_${d}`, `${kotak(.98, .17, .15, 0, y, r + .02, .012)} | add(${tabung(.055, 1.2, 0, y, r, 'x', 16)})`, KAYU_TUA);
    isi.tambah(`pasak_${d}`, satu([-1, 1].map(s => tabung(.012, .16, s * .585, y, r, 'z', 8))), BESI);
    [[-1, 'l'], [1, 'r']].forEach(([s, k]) => {
      const x = s * .49;
      isi.tambah(`r_${d}${k}_roda`, pindah(`${bubut([[.058, -.06], [r - .012, -.06], [r, -.048], [r, .048], [r - .012, .06], [.058, .06], [.058, -.06]], 36)} | rot(0,90,0)`, x, y, r), KAYU);
      isi.tambah(`r_${d}${k}_lis`, pindah(satu([`torus(${f(r - .03)},0.008,segs=32,rings=8) | rot(0,90,0) | move(${f(s * .06)},0,0)`, `torus(0.075,0.01,segs=20,rings=8) | rot(0,90,0) | move(${f(s * .06)},0,0)`, `box(0.012,${f(r * 1.7)},0.05) | move(${f(s * .06)},0,${f(r * .42)})`, `box(0.012,${f(r * 1.7)},0.05) | move(${f(s * .06)},0,${f(-r * .42)})`]), x, y, r), BESI);
    });
  });

  // --- baji dongak di bawah pangkal ---
  isi.tambah('baji', `${pelatYZ([[.28, .47], [.82, .47], [.82, .53], [.28, .635]], .22)} | bevel(sharp,0.01) | add(${tabung(.018, .16, 0, .89, .5, 'y', 12)}) | add(${bulat(.032, .032, .032, 0, .97, .5, 12)})`, KAYU_MUDA);
  // --- tali penahan melingkar leher pangkal, terjuntai ke cincin kiri-kanan ---
  isi.tambah('tali_penahan', pipa(halus([[-.43, .18, .54], [-.47, .5, .34], [-.4, .86, .42], [-.2, .84, .72], [-.09, .775, .82], [0, .77, .765], [.09, .775, .82], [.2, .84, .72], [.4, .86, .42], [.47, .5, .34], [.43, .18, .54]], 6), .021, 8), TALI);
  isi.tambah('gulungan_tali', satu([0, 1, 2].map(k => cincin(.15 - k * .012, .018, .02 * k - .02, 1.38, .02 + k * .033, null, 30, 8))) + ` | add(${pipa(halus([[.13, 1.38, .1], [.24, 1.3, .03], [.36, 1.42, .018], [.45, 1.34, .018]], 5), .016)})`, TALI);

  // --- perlengkapan awak: pelantak + spons rebah, bola, ember air, peti mesiu ---
  pasang(isi, 'r_awak_pelantak', pelantakPanjang(2.1, .062), [[-.98, .35, .065, 3]]);
  tumpukanBola(isi, .98, -.35, .07);
  pasang(isi, 'r_awak_ember_air', emberSeng(true), [[.95, .32, 0, 40]]);
  pasang(isi, 'r_awak_peti_mesiu', petiTutup(.46, .34, .32), [[1.02, 1.02, 0, 12]]);
  return isi.L;
}

/* ============================================================ ARTILERI MODERN */

/* ---------- meriam-antitank: meriam rendah PD2 ----------
   Perkiraan: tinggi 1,15 m, laras 3,1 m + rem moncong, jejak 1,5 m, dua ekor terbuka 25°. */
function meriamAntitank() {
  const isi = lembar();
  const R = .37, TZ = .82, TY = -.18;
  const laras = (e) => pindah(e, 0, TY, TZ);
  const EKOR = 24;

  // --- laras ---
  isi.tambah('r_laras_tabung', laras(bubutLaras([[0, -.55], [.085, -.55], [.085, .1], [.075, .14], [.066, .5], [.06, .55], [.05, 1.1], [.043, 2.62], [.032, 2.63], [.03, 2.6], [.03, 1.5], [0, 1.5]], 30)), HIJAU);
  isi.tambah('r_laras_rem', laras(`${bubutLaras([[.03, 2.55], [.055, 2.56], [.068, 2.6], [.068, 2.68], [.046, 2.7], [.046, 2.74], [.068, 2.76], [.068, 2.84], [.046, 2.86], [.046, 2.88], [.06, 2.9], [.056, 2.93], [.03, 2.93], [.03, 2.55]], 28)}`), GELAP);
  isi.tambah('r_laras_buaian', laras(`${kotak(.2, 1.35, .13, 0, -.35, -.12, .03)} | add(${kotak(.15, .5, .08, 0, -1.05, -.115, .02)})`), HIJAU);
  isi.tambah('r_laras_klem', laras(satu([-.12, -.72, -1.22].map(y => `${kotak(.17, .05, .2, 0, y, -.06, .02)}`))), HIJAU_TUA);
  isi.tambah('r_laras_sungsang', laras(`${kotak(.24, .3, .25, 0, .62, 0, .025)} | add(${tabung(.018, .22, .2, .66, .06, 'x', 12)}) | add(${bulat(.032, .032, .032, .32, .66, .06, 12)})`), BAJA);
  isi.tambah('r_laras_lubang', laras(tabung(.045, .02, 0, .775, 0, 'y', 20)), HITAM);
  isi.tambah('r_laras_pelindung', laras(pipa(halus([[-.15, .7, -.08], [-.17, 1.0, -.09], [-.12, 1.12, -.1], [.12, 1.12, -.1], [.17, 1.0, -.09], [.15, .7, -.08]], 5), .014)), GELAP);
  isi.tambah('r_laras_trunnion', laras(tabung(.05, .42, 0, 0, -.1, 'x', 18)), BAJA);

  // --- perisai ganda, sisi miring ke belakang, tepi atas bergelombang ---
  const muka = halus([[-.46, .36], [-.46, 1.02], [-.4, 1.09], [-.2, 1.07], [0, 1.12], [.2, 1.07], [.4, 1.09], [.46, 1.02], [.46, .36]], 3);
  const celah = `box(0.27,0.3,0.42) | move(0,0,0.78)`;
  [[-.62, HIJAU], [-.545, HIJAU_TUA]].forEach(([y, bahan], i) => {
    isi.tambah(`perisai${i}`, `${pelatXZ(muka, .014)} | cut(${celah}) | cut(box(0.1,0.3,0.05) | move(-0.28,0,0.93)) | rot(-14,0,0) | move(0,${f(y + .2)},0.02)`, bahan);
  });
  [-1, 1].forEach((s, i) => {
    isi.tambah(`sayap${i}`, `extrude2d(${titik([[0, .3], [.36, .34], [.38, .8], [.3, .94], [0, 1.02]])}, z0=-0.007, z1=0.007) | rot(90,0,0) | scale(${s},1,1) | rot(0,0,${s * 32}) | rot(-14,0,0) | move(${f(s * .455)},-0.42,0.02)`, HIJAU);
    isi.tambah(`bawah${i}`, `box(0.4,0.012,0.24) | rot(18,0,0) | move(${f(s * .235)},-0.3,0.25) | add(${tabung(.012, .36, s * .235, -.336, .366, 'x', 10)})`, HIJAU_TUA);
    isi.salin(`baut_perisai${i}`, 'cyl(0.013,0.02,segs=8,axis=y)', BAJA, [[.42, .45], [.42, .7], [.42, .94], [.24, 1.0], [.2, .45], [.2, .66]].map(([x, z]) => [s * x, -.434 + (z - .02) * .2493, .02 + (z) * .97, -14, 0, 0]));
  });

  // --- dudukan, poros, roda ---
  isi.tambah('dudukan', `${bubut([[0, .34], [.2, .34], [.2, .4], [.13, .44], [.13, .54], [0, .54]], 28)} | move(0,-0.12,0) | add(${kotak(.4, .34, .08, 0, -.1, .56, .02)})`, HIJAU);
  [-1, 1].forEach((s, i) => isi.tambah(`pipi${i}`, `${pelatYZ([[-.36, .54], [.2, .54], [.04, .8], [-.18, .84], [-.32, .76]], .035, s * .165)}`, HIJAU));
  isi.tambah('poros', `${tabung(.05, 1.16, 0, .0, R, 'x', 18)} | add(${kotak(.7, .16, .1, 0, 0, R, .02)})`, HIJAU_TUA);
  isi.tambah('per', satu([-1, 1].map(s => kotak(.09, .42, .05, s * .5, .1, R + .1, .012))), GELAP);
  rodaKaret(isi, 'fl', -.7, 0, R, .16);
  rodaKaret(isi, 'fr', .7, 0, R, .16);

  // --- dua ekor pipa kotak + taji + pegangan ---
  [-1, 1].forEach((s, i) => {
    const ekor = (e) => `${e} | rot(0,0,${s * -EKOR}) | move(${f(s * .2)},0.08,0)`;
    isi.tambah(`ekor${i}`, ekor(`extrude2d(${titik([[.0, .33], [.0, .45], [2.35, .2], [2.42, .16], [2.42, .08], [2.3, .08]])}, z0=-0.055, z1=0.055) | rot(90,0,90) | bevel(sharp,0.012)`), HIJAU);
    isi.tambah(`taji${i}`, ekor(`box(0.34,0.025,0.3) | rot(24,0,0) | move(0,2.44,0.13) | add(box(0.12,0.22,0.08) | move(0,2.32,0.13))`), HIJAU_TUA);
    isi.tambah(`pegangan${i}`, ekor(satu([[1.5, .27], [2.0, .22]].map(([y, z]) => pipa(halus([[s * .05, y - .1, z], [s * .11, y - .09, z], [s * .12, y, z], [s * .11, y + .09, z], [s * .05, y + .1, z]], 3), .011)))), GELAP);
    isi.tambah(`engsel${i}`, tabung(.05, .16, s * .2, .08, .39, 'z', 16), BAJA);
  });

  // --- roda tangan + teleskop bidik (kiri) ---
  isi.tambah('roda_dongak', pindah(rodaTangan(.09, -1), -.3, .12, .68), BAJA);
  isi.tambah('roda_arah', pindah(rodaTangan(.09, -1), -.3, .26, .56), BAJA);
  isi.tambah('batang_roda', `${tabung(.014, .16, -.23, .12, .68, 'x', 10)} | add(${tabung(.014, .16, -.23, .26, .56, 'x', 10)}) | add(${kotak(.05, .3, .05, -.18, .18, .6, .01)})`, BAJA);
  isi.tambah('teleskop', `${tabung(.026, .4, -.27, -.18, .9, 'y', 16)} | add(${tabung(.034, .07, -.27, .03, .9, 'y', 16)}) | add(${kotak(.05, .06, .2, -.24, -.1, .81, .01)})`, GELAP);

  // --- perlengkapan awak: peluru siap di peti, kotak alat, sekop, tali tarik ---
  pasang(isi, 'r_awak_siap', petiPeluruMeriam(3, .042, .5), [[1.2, .95, 0, -12]]);
  pasang(isi, 'r_awak_kotak_alat', kotakAlat(), [[-1.2, .55, 0, 80]]);
  pasang(isi, 'r_awak_sekop', sekopTegak(), [[-1.32, 1.95, .02, 8, 90]]);
  pasang(isi, 'r_awak_tali_tarik', taliGulung(.16), [[1.28, .32, 0, -30]]);
  return isi.L;
}

/* ---------- howitzer-berat: howitzer besar kaliber ±15 cm ----------
   Perkiraan: laras 3,7 m, roda ganda Ø 1,1 m, jejak 1,9 m, dua ekor terbuka. Pose diam: laras dongak 24°. */
function howitzerBerat() {
  const isi = lembar();
  const R = .55, TZ = 1.36, TY = -.1, DIAM = 24;
  const laras = (e) => `${e} | rot(${-DIAM},0,0) | move${P(0, TY, TZ)}`;

  // --- laras tebal bertingkat, bercincin ---
  isi.tambah('r_laras_tabung', laras(bubutLaras([[0, -.7], [.18, -.7], [.18, .35], [.165, .4], [.165, .95], [.15, 1.0], [.135, 1.9], [.122, 2.86], [.14, 2.88], [.148, 2.92], [.148, 3.02], [.135, 3.06], [.08, 3.06], [.076, 3.03], [.076, 1.2], [0, 1.2]], 40)), HIJAU);
  isi.tambah('r_laras_cincin', laras(satu([[.186, -.35], [.186, .1], [.17, .7], [.146, 1.35]].map(([r, z]) => cincin(r, .012, 0, -z, 0, [90, 0, 0], 28, 5)))), GELAP);
  isi.tambah('r_laras_buaian', laras(`${kotak(.36, 2.1, .2, 0, -.55, -.22, .035)} | add(${kotak(.26, .5, .14, 0, -1.8, -.2, .03)})`), HIJAU);
  // dua silinder rem/pemulih di atas + satu besar di bawah
  isi.tambah('r_laras_pemulih', laras(satu([[-.11, .25, .07, 1.9, -.5], [.11, .25, .07, 1.9, -.5], [0, -.39, .1, 1.7, -.6]].map(([x, z, r, l, y]) => `${tabung(r, l, x, y, z, 'y', 18)} | add(${tabung(r * 1.12, .06, x, y - l / 2 + .05, z, 'y', 18)}) | add(${tabung(r * 1.12, .06, x, y + l / 2 - .05, z, 'y', 18)}) | add(${tabung(r * .5, .1, x, y - l / 2 - .04, z, 'y', 14)})`))), HIJAU_TUA);
  isi.tambah('r_laras_klem', laras(satu([.25, -.55, -1.3].map(y => kotak(.4, .07, .26, 0, y, .14, .03)))), HIJAU);
  isi.tambah('r_laras_sungsang', laras(`${kotak(.48, .42, .46, 0, .78, 0, .05)} | cut(cyl(0.13,0.3,segs=28,axis=y) | move(0,1,0))`), BAJA);
  // pintu sungsang berulir, terbuka ke kanan
  isi.tambah('r_laras_pintu', laras(`cyl(0.125,0.16,segs=28,axis=y) | add(cyl(0.16,0.07,segs=28,axis=y) | move(0,0.1,0)) | add(cyl(0.022,0.26,segs=10,axis=z) | move(0,0.16,0.02)) | rot(0,0,-75) | move(0.42,1.05,0) | add(${kotak(.2, .08, .1, .32, .98, 0, .015)})`), BAJA);
  isi.tambah('r_laras_ulir', laras(satu([.91, .945, .98].map(y => cincin(.124, .008, 0, y, 0, [90, 0, 0], 22, 5)))), GELAP);
  isi.tambah('r_laras_trunnion', laras(`${tabung(.1, .86, 0, 0, -.2, 'x', 24)}`), BAJA);
  isi.tambah('r_laras_busur', laras(satu([-1, 1].map(s => pelatYZ([...deret(-150, -60, 9).map(a => [.62 * Math.sin(rad(a + 105)) , -.2 + .62 * -Math.cos(rad(a + 105))]), [.0, -.3]], .05, s * .24)))), BAJA);

  // --- kereta atas: dua pipi besar berlubang ---
  const pipi = halus([[-.62, .66], [-.6, .9], [-.42, 1.2], [-.24, 1.38], [-.02, 1.4], [.16, 1.26], [.42, .96], [.66, .74], [.66, .66]], 3);
  [-1, 1].forEach((s, i) => {
    isi.tambah(`pipi${i}`, `${pelatYZ(pipi, .07, s * .36)} | cut(cyl(0.1,2,segs=20,axis=x) | move(0,-0.28,0.9)) | cut(cyl(0.075,2,segs=20,axis=x) | move(0,0.18,0.86)) | bevel(sharp,0.008)`, HIJAU);
    isi.tambah(`bantalan${i}`, pindah('cyl(0.15,0.12,segs=26,axis=x)', s * .4, TY + .2 * Math.sin(rad(DIAM)) * -1, TZ - .2 * Math.cos(rad(DIAM))), BAJA);
    isi.salin(`baut_pipi${i}`, 'cyl(0.02,0.025,segs=8,axis=x)', BAJA, [[-.52, .74], [-.3, .72], [0, .72], [.3, .72], [.56, .72], [-.46, 1.02], [.3, 1.0]].map(([y, z]) => [s * .403, y, z]));
    // silinder penyeimbang tegak miring
    isi.tambah(`imbang${i}`, `${batangBulat([s * .52, -.55, .72], [s * .52, -.36, 1.5], .07, 20)} | add(${batangBulat([s * .52, -.36, 1.5], [s * .52, -.3, 1.74], .035, 14)}) | add(${kotak(.16, .16, .1, s * .5, -.55, .7, .015)})`, HIJAU_TUA);
  });
  isi.tambah('kereta_bawah', `${kotak(1.0, 1.35, .2, 0, 0, .6, .04)} | add(${bubut([[0, .4], [.42, .4], [.42, .5], [.36, .52], [0, .52]], 36)})`, HIJAU);
  isi.tambah('poros', `${tabung(.075, 1.7, 0, 0, R, 'x', 20)} | add(${kotak(1.24, .26, .2, 0, 0, R - .06, .03)})`, HIJAU_TUA);

  // --- roda ganda kiri-kanan ---
  [[-1, 'l'], [1, 'r']].forEach(([s, k]) => {
    rodaKaret(isi, `f${k}`, s * .97, 0, R, .27, HIJAU, { rim: .33, kembang: 20 });
    isi.tambah(`spatbor_${k}`, `${pelatYZ([...deret(155, 25, 9).map(a => [.66 * Math.cos(rad(a)), R + .66 * Math.sin(rad(a))]), ...deret(25, 155, 9).map(a => [.645 * Math.cos(rad(a)), R + .645 * Math.sin(rad(a))])], .34, s * .97)}`, HIJAU);
    isi.tambah(`siku_spatbor_${k}`, satu([-1, 1].map(t => batangBulat([s * .55, t * .2, .68], [s * .86, t * .38, R + .53], .018, 10))), GELAP);
  });

  // --- dua ekor balok berusuk + taji besar ---
  [-1, 1].forEach((s, i) => {
    const ekor = (e) => `${e} | rot(0,0,${s * -20}) | move(${f(s * .36)},0.5,0)`;
    isi.tambah(`ekor${i}`, ekor(`extrude2d(${titik([[-.1, .42], [-.1, .7], [.3, .72], [3.1, .4], [3.25, .3], [3.25, .1], [2.9, .1]])}, z0=-0.1, z1=0.1) | rot(90,0,90) | bevel(sharp,0.02)`), HIJAU);
    isi.tambah(`ekor_rusuk${i}`, ekor(satu([.5, 1.1, 1.7, 2.3].map(y => `box(0.225,0.05,${f(.31 - y * .012)}) | move(0,${y},${f(.555 - y * .107)})`))), HIJAU_TUA);
    isi.tambah(`taji${i}`, ekor(`box(0.62,0.04,0.42) | rot(22,0,0) | move(0,3.3,0.2) | add(box(0.05,0.4,0.24) | move(0.2,3.1,0.24)) | add(box(0.05,0.4,0.24) | move(-0.2,3.1,0.24))`), HIJAU_TUA);
    isi.tambah(`ekor_kotak${i}`, ekor(`${kotak(.24, .55, .2, 0, 1.4, .66, .02)} | add(${kotak(.255, .57, .03, 0, 1.4, .765, .008)})`), HIJAU);
    isi.tambah(`ekor_gagang${i}`, ekor(satu([2.0, 2.7].map(y => pipa(halus([[s * .1, y - .16, .42 - (y - 2) * .1], [s * .18, y - .14, .42 - (y - 2) * .1], [s * .19, y, .41 - (y - 2) * .1], [s * .18, y + .14, .4 - (y - 2) * .1], [s * .1, y + .16, .4 - (y - 2) * .1]], 3), .016)))), GELAP);
  });
  isi.tambah('mata_tarik', `${cincin(.09, .025, 0, -1.02, .5, null, 26, 10)} | add(${pelatYZ([[-.6, .54], [-.6, .66], [-.94, .53], [-.94, .47]], .14)})`, BAJA);

  // --- roda tangan, teleskop, dudukan penembak ---
  isi.tambah('roda_dongak', pindah(rodaTangan(.15, -1), -.6, .12, 1.02), BAJA);
  isi.tambah('roda_arah', pindah(rodaTangan(.13, -1), -.6, .45, .84), BAJA);
  isi.tambah('batang_roda', `${tabung(.02, .24, -.48, .12, 1.02, 'x', 10)} | add(${tabung(.02, .24, -.48, .45, .84, 'x', 10)})`, BAJA);
  isi.tambah('teleskop', `${tabung(.035, .1, -.46, -.05, 1.68, 'y', 16)} | add(${tabung(.03, .3, -.46, 0, 1.56, 'z', 14)}) | add(${kotak(.1, .12, .12, -.44, 0, 1.4, .015)}) | add(${tabung(.026, .1, -.46, .05, 1.48, 'y', 14)})`, GELAP);

  // --- perlengkapan awak: peluru siap di peti, pelantak panjang, sekop, kotak alat, tali tarik ---
  pasang(isi, 'r_awak_siap', petiPeluruMeriam(3, .075, .62), [[1.75, 1.45, 0, -10]]);
  pasang(isi, 'r_awak_pelantak', pelantakPanjang(2.3, .072), [[-1.62, 2.0, .073, 6]]);
  pasang(isi, 'r_awak_sekop', sekopTegak(), [[-1.95, 2.0, .02, -6, 90]]);
  pasang(isi, 'r_awak_kotak_alat', kotakAlat(), [[1.72, 2.35, 0, 70, 0, 0, 1.15]]);
  pasang(isi, 'r_awak_tali_tarik', taliGulung(.2), [[-1.75, .72, 0, 120]]);
  return isi.L;
}

/* ---------- mortir: tabung 81 mm-an + bipod + pelat dasar + 3 peluru ----------
   Perkiraan: tabung 1,25 m, dongak 62°. */
function mortir() {
  const isi = lembar();
  const DONGAK = 62, PY = .42, PZ = .12;
  // arah tabung: ke depan (-y) dan ke atas
  const arah = [0, -Math.cos(rad(DONGAK)), Math.sin(rad(DONGAK))];
  const tabungKe = (e) => `${e} | rot(${90 - DONGAK},0,0) | move${P(0, PY, PZ)}`;     // z lokal → arah tabung

  isi.tambah('r_laras_tabung', tabungKe(bubut([[0, -.05], [.03, -.045], [.036, -.02], [.03, .01], [.05, .03], [.056, .06], [.056, .22], [.05, .23], [.05, 1.2], [.054, 1.205], [.054, 1.25], [.041, 1.25], [.041, .2], [0, .2]], 30)), HIJAU);
  isi.tambah('r_laras_sirip', tabungKe(satu([.09, .12, .15, .18].map(z => cincin(.057, .006, 0, 0, z, null, 28, 8)))), GELAP);
  isi.tambah('r_laras_klem', tabungKe(`${bubut([[.05, .8], [.068, .8], [.068, .9], [.05, .9], [.05, .8]], 28)} | add(box(0.17,0.05,0.07) | move(0,-0.05,0.85))`), BAJA);
  isi.tambah('r_laras_bidik', tabungKe(`${kotak(.1, .05, .05, -.085, 0, .92, .008)} | add(${tabung(.02, .13, -.13, .02, .99, 'z', 12)}) | add(${kotak(.05, .05, .06, -.13, .02, 1.05, .01)})`), GELAP);

  // --- pelat dasar: persegi membulat, rusuk bintang, cekungan bola, dua gagang ---
  const denah = halus([[-.27, -.2], [-.2, -.25], [.2, -.25], [.27, -.2], [.27, .17], [.18, .26], [-.18, .26], [-.27, .17]], 3, true);
  isi.tambah('pelat', `extrude2d(${titik(denah)}, z0=0, z1=0.022) | rot(9,0,0) | move(0,${f(PY + .03)},0.04)`, HIJAU_TUA);
  isi.tambah('pelat_rusuk', `${satu(lingkar(4, a => `box(0.44,0.018,0.035) | rot(0,0,${f(der(a) / 2)})`))} | rot(9,0,0) | move(0,${f(PY + .03)},0.07)`, HIJAU);
  isi.tambah('pelat_cawan', `cyl(0.07,0.06,segs=24) | cut(sphere(0.045,segs=16) | move(0,0,0.04)) | rot(9,0,0) | move(0,${PY},0.085)`, BAJA);
  isi.tambah('pelat_gagang', `${satu([-1, 1].map(s => pipa(halus([[s * .26, -.09, .02], [s * .33, -.08, .05], [s * .34, 0, .06], [s * .33, .08, .05], [s * .26, .09, .02]], 4), .011)))} | rot(9,0,0) | move(0,${f(PY + .03)},0.03)`, GELAP);

  // --- bipod: poros lintang, sekrup dongak, dua kaki bertapak, rantai pembatas ---
  const klem = [0, PY + arah[1] * .85 - .06, PZ + arah[2] * .85 - .05];
  const simpang = [0, klem[1] - .1, klem[2] - .36];
  isi.tambah('sekrup', `${batangBulat(simpang, klem, .022, 16)} | add(${batangBulat([0, simpang[1], simpang[2] - .14], [simpang[0], simpang[1] + .03, simpang[2] + .1], .036, 18)}) | add(${tabung(.016, .3, 0, klem[1], klem[2], 'x', 12)})`, BAJA);
  isi.tambah('engkol', `${pindah(rodaTangan(.05, 1), .17, klem[1], klem[2])} | add(${tabung(.012, .16, .08, simpang[1], simpang[2] + .02, 'x', 8)}) | add(${pindah(rodaTangan(.045, 1), .16, simpang[1], simpang[2] + .02)})`, BAJA);
  [-1, 1].forEach((s, i) => {
    const kaki = [s * .33, simpang[1] - .1, .035];
    isi.tambah(`kaki${i}`, `${batangBulat([s * .02, simpang[1], simpang[2] - .06], kaki, .02, 16)} | add(${batangBulat([s * .15, simpang[1] - .042, simpang[2] - .062 - (simpang[2] - .1) * .42], [s * .2, simpang[1] - .058, simpang[2] - .062 - (simpang[2] - .1) * .58], .027, 16)})`, HIJAU);
    isi.tambah(`tapak${i}`, `${tabung(.055, .014, kaki[0], kaki[1], .008, 'z', 20)} | add(cone(0.026,0.012,0.05,segs=14) | move${P(kaki[0], kaki[1], .035)})`, BAJA);
  });
  // rantai menggantung dari kaki ke kaki
  const tr = (simpang[2] - .06 - .22) / (simpang[2] - .06 - .035), xr = .02 + .31 * tr;
  const mataRantai = deret(-xr, xr, 11).map((x, i) => [x, simpang[1] - .1 * tr - .008, .22 - .08 * (1 - (x / xr) ** 2), i % 2 ? 90 : 0, 0, 0]);
  isi.salin('rantai', 'torus(0.017,0.0045,segs=12,rings=6) | scale(1.5,1,1)', GELAP, mataRantai);

  // --- tiga peluru mortir bersirip berdiri di samping ---
  const kepala = bubut([[0, .1], [.014, .1], [.018, .14], [.03, .19], [.0395, .24], [.0395, .28], [.03, .34], [.018, .375], [0, .375]], 22);
  const ujung = bubut([[0, .37], [.018, .37], [.017, .395], [.008, .41], [0, .412]], 16);
  const sirip = `${satu([0, 60, 120].map(a => `box(0.078,0.004,0.07) | rot(0,0,${a})`))} | move(0,0,0.035) | add(${tabung(.011, .12, 0, 0, .06, 'z', 12)})`;
  const letak = [[.5, .2, 0, 0, 0, 10], [.61, .29, 0, 0, 0, 40], [.52, .36, 0, 0, 0, 70]];
  isi.salin('peluru_badan', kepala, KUNINGAN, letak);
  isi.salin('peluru_ujung', ujung, MERAH, letak);
  isi.salin('peluru_sirip', sirip, BAJA, letak);

  // --- perlengkapan awak: peti peluru siap, kotak alat, sekop ---
  pasang(isi, 'r_awak_siap', petiPeluruMeriam(4, .04, .4), [[-.72, .25, 0, 10]]);
  pasang(isi, 'r_awak_kotak_alat', kotakAlat(), [[-.74, -.42, 0, -12, 0, 0, .9]]);
  pasang(isi, 'r_awak_sekop', sekopTegak(), [[.86, .55, .02, -10, 90]]);
  return isi.L;
}

/* ---------- senapan-mesin-air: senapan mesin berat berpendingin air, tripod, sabuk peluru, kaleng air ----------
   Perkiraan: senapan 1,1 m, sumbu laras z = 0,62. */
function senapanMesinAir() {
  const isi = lembar();
  const TZ = .62;
  const senapan = (e) => pindah(e, 0, 0, TZ);

  // --- selubung air beralur memanjang + laras + corong moncong ---
  const alur = lingkar(48, (a, i) => [(i % 2 ? .0585 : .064) * Math.cos(a), (i % 2 ? .0585 : .064) * Math.sin(a)]);
  isi.tambah('r_laras_selubung', senapan(`extrude2d(${titik(alur)}, z0=0, z1=0.56) | rot(90,0,0) | move(0,-0.13,0)`), HIJAU);
  isi.tambah('r_laras_tutup', senapan(satu([[-.13, .07], [-.68, .07]].map(([y, r]) => `cyl(${r},0.035,segs=30,axis=y) | move(0,${y},0)`))), HIJAU_TUA);
  isi.tambah('r_laras_moncong', senapan(bubutLaras([[0, .68], [.022, .68], [.022, .75], [.035, .76], [.046, .84], [.04, .84], [.014, .78], [.014, .7], [0, .7]], 24)), BAJA);
  isi.tambah('r_laras_lubang_air', senapan(`${tabung(.016, .04, 0, -.22, .075, 'z', 14)} | add(${tabung(.022, .014, 0, -.22, .098, 'z', 14)}) | add(${tabung(.014, .05, .03, -.62, -.065, 'z', 12)})`), KUNINGAN);
  isi.tambah('r_laras_pejera', senapan(`${kotak(.008, .02, .05, 0, -.64, .085, .002)} | add(${kotak(.03, .05, .012, 0, -.64, .068, .003)})`), GELAP);

  // --- kotak mekanik + tutup berengsel + bidikan ---
  isi.tambah('r_laras_badan', senapan(`${kotak(.1, .42, .16, 0, .09, -.02, .01)} | add(${kotak(.108, .13, .05, 0, -.03, .055, .008)})`), HIJAU);
  isi.tambah('r_laras_tutup_atas', senapan(`${kotak(.092, .28, .022, 0, .15, .072, .006)} | add(${tabung(.012, .1, 0, .01, .078, 'x', 12)})`), HIJAU_TUA);
  isi.tambah('r_laras_paku', senapan(satu([-1, 1].flatMap(s => [[-.08, -.07], [.04, -.07], [.16, -.07], [.27, -.07], [.27, .03], [.16, .03]].map(([y, z]) => tabung(.007, .008, s * .053, y, z, 'x', 8))))), BAJA);
  isi.tambah('r_laras_pisir', senapan(`${kotak(.04, .012, .075, 0, .2, .118, .003)} | cut(box(0.018,0.1,0.045) | move(0,0.2,0.12)) | add(${kotak(.05, .04, .012, 0, .2, .086, .003)})`), GELAP);
  isi.tambah('r_laras_tuas', senapan(`${tabung(.02, .03, .065, .12, .02, 'x', 14)} | add(${batangBulat([.075, .12, .02], [.085, .24, .055], .009, 10)}) | add(${bulat(.017, .017, .017, .087, .25, .058, 12)})`), BAJA);
  // dua gagang sekop di belakang + pelatuk ibu jari
  isi.tambah('r_laras_gagang_rangka', senapan(satu([-.055, .045].map(z => kotak(.13, .1, .012, 0, .345, z, .003)))), GELAP);
  isi.tambah('r_laras_gagang', senapan(satu([-1, 1].map(s => `${bubut([[0, -.055], [.013, -.055], [.019, -.02], [.019, .02], [.013, .055], [0, .055]], 16)} | move(${s * .055},0.37,-0.005)`))), KAYU_TUA);
  isi.tambah('r_laras_pelatuk', senapan(kotak(.05, .012, .035, 0, .312, .0, .003)), BAJA);

  // --- sabuk peluru kain masuk dari kanan, terlipat ke kotak kayu ---
  const jalur = halus([[.055, -.03, TZ + .035], [.12, -.03, TZ + .04], [.2, -.03, TZ - .01], [.27, -.03, TZ - .13], [.31, -.03, TZ - .3], [.33, -.03, .2], [.35, -.03, .13]], 6);
  const ruas = [];
  let sisa = 0;
  for (let i = 0; i < jalur.length - 1; i++) {
    const d = kurang(jalur[i + 1], jalur[i]), l = panjang(d);
    for (let t = sisa; t < l; t += .021) ruas.push([jalur[i].map((v, j) => v + d[j] * t / l), Math.atan2(d[2], d[0])]);
    sisa = (sisa + Math.ceil((l - sisa) / .021) * .021) - l;
  }
  isi.tambah('sabuk_kain', `sweep([(-0.02,-0.0018),(0.02,-0.0018),(0.02,0.0018),(-0.02,0.0018)], ${titik(jalur)}, up=(0,1,0)) | rot(0,0,0)`, KANVAS);
  isi.salin('sabuk_peluru', `${bubut([[0, 0], [.0068, 0], [.0068, .056], [.0045, .062], [.0042, .075], [.0015, .092], [0, .093]], 10)} | rot(90,0,0) | move(0,0.045,0.006)`, KUNINGAN,
    ruas.map(([p, a]) => [p[0], p[1], p[2], 0, -der(a), 0]));
  isi.tambah('kotak_peluru', `${kotak(.13, .3, .2, .38, -.03, .1, .006)} | cut(box(0.106,0.276,0.2) | move(0.38,-0.03,0.12))`, KAYU);
  isi.tambah('kotak_lis', `${satu([.03, .17].map(z => `box(0.138,0.308,0.018) | cut(box(0.128,0.298,0.03)) | move(0.38,-0.03,${z})`))} | add(${pipa(halus([[.447, -.09, .12], [.465, -.08, .09], [.465, .02, .09], [.447, .03, .12]], 4), .006)})`, BESI);
  isi.tambah('kotak_isi', satu(deret(-.13, .07, 11).map((y, i) => `cyl(0.007,0.07,segs=8,axis=x) | rot(0,0,${i % 2 ? 8 : -7}) | move(0.38,${f(y)},${f(.175 + (i % 3) * .006)})`)), KUNINGAN);

  // --- tripod: kepala putar, dua kaki depan, satu kaki belakang berjok kecil, busur dongak ---
  isi.tambah('kepala', `${tabung(.06, .1, 0, .05, .44, 'z', 24)} | add(${tabung(.075, .03, 0, .05, .4, 'z', 24)}) | add(${kotak(.15, .09, .03, 0, .05, .495, .008)}) | add(${kotak(.022, .08, .1, -.064, .05, .54, .005)}) | add(${kotak(.022, .08, .1, .064, .05, .54, .005)}) | add(${tabung(.016, .18, 0, .05, .555, 'x', 14)})`, HIJAU_TUA);
  const kaki = [[-.46, -.5], [.46, -.5], [0, 1.02]];
  kaki.forEach(([x, y], i) => {
    const pangkal = [x * .03, .05 + (y - .05) * .03, .445];
    isi.tambah(`kaki${i}`, `${batangBulat(pangkal, [x, y, .04], .024, 16)} | add(${batangBulat([x * .5, .05 + (y - .05) * .5, .249], [x * .58, .05 + (y - .05) * .58, .216], .032, 16)})`, HIJAU);
    isi.tambah(`tapak${i}`, `${tabung(.055, .016, x, y, .008, 'z', 20)} | add(cone(0.035,0.02,0.05,segs=14) | move(${x},${y},0.035))`, BAJA);
  });
  isi.tambah('dongak', `${batangBulat([0, .27, .345], [0, .27, .53], .016, 14)} | add(${tabung(.045, .016, 0, .27, .42, 'z', 20)}) | add(${kotak(.07, .05, .05, 0, .27, .345, .01)})`, BAJA);

  // --- selang uap ke kaleng air ---
  isi.tambah('selang', pipa(halus([[.03, -.62, .53], [.04, -.64, .4], [-.06, -.72, .2], [-.22, -.74, .07], [-.33, -.66, .12], [-.36, -.6, .27], [-.36, -.56, .28]], 6), .011, 8), KARET);
  isi.tambah('kaleng', `${kotak(.15, .22, .24, -.36, -.52, .12, .018)} | add(${tabung(.02, .03, -.36, -.56, .252, 'z', 14)}) | add(${pipa(halus([[-.36, -.52, .235], [-.36, -.51, .275], [-.36, -.45, .275], [-.36, -.44, .235]], 4), .007)})`, HIJAU_TUA);
  isi.tambah('kaleng_rusuk', satu([.07, .17].map(z => `box(0.158,0.228,0.012) | bevel(vertical,0.018) | cut(box(0.14,0.21,0.03)) | move(-0.36,-0.52,${z})`)), HIJAU);
  return isi.L;
}

/* ---------- peluncur-roket-ganda: 16 tabung (4 × 4) di gandengan dua roda ----------
   Perkiraan: tabung 1,9 m Ø 0,17, panjang total 3,6 m, tinggi 1,9 m. Pose diam: rak dongak 28°. */
function peluncurRoketGanda() {
  const isi = lembar();
  const R = .4, PY = .45, PZ = 1.02, DIAM = 28;
  const rak = (e) => `${e} | rot(${-DIAM},0,0) | move${P(0, PY, PZ)}`;
  const kisi = deret(-.33, .33, 4).flatMap(x => deret(.16, .82, 4).map(z => [x, z]));
  const s = Math.sin(rad(DIAM)), c = Math.cos(rad(DIAM));
  const diRak = (x, y, z) => [x, PY + y * c + z * s, PZ - y * s + z * c, -DIAM, 0, 0];     // titik lokal rak → dunia

  // --- tabung + roket di dalamnya (hidung kelihatan di moncong, nosel di belakang) ---
  isi.salin('r_rak_tabung', `${bubut([[.078, -.85], [.094, -.85], [.094, -.82], [.086, -.81], [.086, 1.0], [.094, 1.01], [.094, 1.04], [.078, 1.04], [.078, -.85]], 24)} | rot(90,0,0)`, HIJAU, kisi.map(([x, z]) => diRak(x, 0, z)));
  isi.salin('r_rak_roket', `${bubut([[0, .8], [.066, .8], ...halus([[.066, .9], [.062, 1.0], [.045, 1.1], [.022, 1.16]], 3), [0, 1.17]], 20)} | rot(90,0,0)`, KARAT, kisi.map(([x, z]) => diRak(x, 0, z)));
  isi.salin('r_rak_nosel', `${bubut([[0, -.8], [.03, -.8], [.05, -.87], [.062, -.87], [.066, -.78], [.066, -.7], [0, -.7]], 18)} | rot(90,0,0)`, GELAP, kisi.map(([x, z]) => diRak(x, 0, z)));

  // --- rangka rak: tiga bingkai berlubang bulat, rel sisi, pelat bawah ---
  const pelat = `extrude2d(${titik(halus([[-.44, .04], [-.44, .94], [.44, .94], [.44, .04]], 1, true))}, z0=-0.02, z1=0.02, holes=[${kisi.map(([x, z]) => titik(lingkar(20, a => [x + .087 * Math.cos(a), z + .087 * Math.sin(a)]))).join(',')}]) | rot(90,0,0)`;
  isi.salin('r_rak_bingkai', pelat, HIJAU_TUA, [-.8, .0, .68].map(y => diRak(0, y, 0)));
  isi.tambah('r_rak_rel', rak(satu([-1, 1].flatMap(t => [.05, .93].map(z => kotak(.05, 1.52, .05, t * .43, -.06, z, .008))))), HIJAU_TUA);
  isi.tambah('r_rak_silang', rak(satu([-1, 1].flatMap(t => [batangKotak([t * .44, -.78, .08], [t * .44, -.02, .9], .02, .035), batangKotak([t * .44, .02, .9], [t * .44, .66, .08], .02, .035)]))), HIJAU);
  isi.tambah('r_rak_alas', rak(`${kotak(.7, 1.3, .06, 0, -.02, .02, .01)} | add(${kotak(.5, .16, .12, 0, 0, -.03, .015)}) | add(${tabung(.045, .84, 0, 0, -.06, 'x', 18)})`), HIJAU);
  isi.tambah('r_rak_kabel', rak(`${pipa(halus([[-.3, .74, .1], [-.42, .84, .3], [-.36, .8, .6], [-.44, .76, .85], [-.3, .82, .9], [0, .8, .92], [.3, .82, .88]], 5), .012)} | add(${kotak(.16, .1, .2, -.52, .55, .5, .015)})`), KARET);

  // --- kereta: dudukan putar, rangka segitiga, ulir dongak ---
  [-1, 1].forEach((t, i) => {
    isi.tambah(`pipi${i}`, `${pelatYZ([[-.05, .52], [.82, .52], [.56, 1.0], [.45, 1.04], [.34, 1.0]], .04, t * .38)} | cut(cyl(0.09,2,segs=20,axis=x) | move(0,0.4,0.72))`, HIJAU);
    isi.tambah(`bantalan${i}`, tabung(.08, .06, t * .41, PY + -.06 * s, PZ - .06 * c, 'x', 22), BAJA);
  });
  isi.tambah('meja', `${tabung(.44, .06, 0, .35, .5, 'z', 36)} | add(${tabung(.32, .08, 0, .35, .44, 'z', 32)})`, HIJAU_TUA);
  isi.tambah('ulir_dongak', `${batangBulat([0, -.12, .56], [0, -.18, 1.24], .026, 14)} | add(${batangBulat([0, -.12, .5], [0, -.15, .92], .042, 18)}) | add(${pindah(rodaTangan(.12, -1), -.26, -.13, .72)}) | add(${tabung(.016, .26, -.13, -.13, .72, 'x', 10)})`, BAJA);
  isi.tambah('rangka', `${kotak(.9, 1.25, .12, 0, .3, .36, .02)} | add(${batangKotak([-.36, -.3, .37], [-.05, -1.42, .37], .08, .1, .01)}) | add(${batangKotak([.36, -.3, .37], [.05, -1.42, .37], .08, .1, .01)}) | add(${kotak(.4, .07, .09, 0, -.8, .37, .01)})`, HIJAU);
  isi.tambah('kait', `${cincin(.07, .02, 0, -1.55, .37, null, 24, 10)} | add(${kotak(.14, .14, .07, 0, -1.44, .37, .012)})`, BAJA);
  isi.tambah('poros', `${tabung(.045, 1.36, 0, .3, R, 'x', 16)}`, BAJA);
  isi.tambah('per', satu([-1, 1].map(t => `${kotak(.07, .74, .025, t * .5, .3, .5, .005)} | add(${kotak(.07, .54, .022, t * .5, .3, .478, .005)}) | add(${kotak(.07, .34, .022, t * .5, .3, .457, .005)})`)), GELAP);
  rodaKaret(isi, 'fl', -.72, .3, R, .19);
  rodaKaret(isi, 'fr', .72, .3, R, .19);
  isi.tambah('spatbor', satu([-1, 1].map(t => pelatYZ([...deret(160, 20, 9).map(a => [.3 + .49 * Math.cos(rad(a)), R + .49 * Math.sin(rad(a))]), ...deret(20, 160, 9).map(a => [.3 + .475 * Math.cos(rad(a)), R + .475 * Math.sin(rad(a))])], .24, t * .72))), HIJAU);
  // kaki dongkrak depan + dua belakang
  isi.tambah('dongkrak', satu([[0, -1.18], [-.38, .98], [.38, .98]].map(([x, y]) => `${tabung(.032, .36, x, y, .22, 'z', 14)} | add(${tabung(.045, .16, x, y, .36, 'z', 16)}) | add(${tabung(.1, .02, x, y, .01, 'z', 22)}) | add(cone(0.06,0.032,0.05,segs=16) | move(${x},${y},0.045)) | add(${tabung(.01, .2, x, y, .45, 'x', 8)})`)), BAJA);
  isi.tambah('lengan_dongkrak', satu([-1, 1].map(t => kotak(.09, .14, .1, t * .38, .94, .36, .012))), HIJAU);

  // --- teropong bidik di pipi kiri (diam, tidak ikut rak) ---
  isi.tambah('teropong_siku', `${batangKotak([-.38, .2, .6], [-.545, .2, .6], .05, .05, .006)} | add(${tabung(.018, .48, -.53, .2, .83, 'z', 12)})`, GELAP);
  isi.tambah('teropong_bidik', `${tabung(.025, .3, -.53, .2, 1.09, 'y', 16)} | add(${tabung(.032, .06, -.53, .04, 1.09, 'y', 16)}) | add(${tabung(.032, .04, -.53, .36, 1.09, 'y', 16)}) | add(${kotak(.045, .07, .06, -.53, .2, 1.05, .008)})`, HIJAU_TUA);
  // --- perlengkapan awak: roket cadangan di peti, kotak alat, sekop, tali tarik ---
  pasang(isi, 'r_awak_siap', petiPeluruMeriam(2, .062, 1.0), [[1.32, .55, 0, -6]]);
  pasang(isi, 'r_awak_kotak_alat', kotakAlat(), [[-1.2, .95, 0, 75]]);
  pasang(isi, 'r_awak_sekop', sekopTegak(), [[-1.18, .4, .02, -5, 90]]);
  pasang(isi, 'r_awak_tali_tarik', taliGulung(.18), [[.62, -1.0, 0, 200]]);
  return isi.L;
}

/* ============================================================ AMUNISI */

/* ---------- peluru-meriam-tumpuk: tumpukan peluru artileri 10,5 cm + selongsong kosong berserakan ---------- */
function peluruMeriamTumpuk() {
  const isi = lembar();
  const R = .0575, T = .5, ALAS = .09;
  // peluru rebah: hidung ke depan, tumpuk 6-5-4-3
  const rebah = [];
  [6, 5, 4, 3].forEach((n, lapis) => {
    deret(-(n - 1) * R * 1.09, (n - 1) * R * 1.09, n).forEach((x, i) => {
      rebah.push([x - .25, .25 + ((i * 7 + lapis * 3) % 5 - 2) * .008, ALAS + R + lapis * R * 1.8]);
    });
  });
  const letakRebah = rebah.map(([x, y, z]) => [x, y, z, 90, 0, 0]);
  // peluru tegak: sebelas butir, dua belum bersumbu
  const tegak = [];
  [[0, 4], [1, 4], [2, 3]].forEach(([b, n]) => deret(0, (n - 1) * .135, n).forEach((x, i) => tegak.push([.28 + x + (b % 2) * .074 + ((i * 5 + b * 3) % 4 - 1.5) * .006, -.14 + b * .13 + ((i * 3 + b) % 3 - 1) * .008, 0, 0, 0, (i * 47 + b * 80) % 360])));
  const semua = [...letakRebah, ...tegak];
  isi.salin('peluru_badan', badanPeluru(R, T), HIJAU, semua);
  isi.salin('peluru_pita', pitaPeluru(R, T), TEMBAGA, semua);
  isi.salin('peluru_sumbu', sumbuPeluru(R, T), KUNINGAN, semua.filter((_, i) => i % 9 !== 4));
  isi.salin('peluru_gelang', `torus(${f(R * .99)},0.004,segs=26,rings=8) | move(0,0,${f(T * .53)})`, M('paint', '#c9a23c', .6), semua);

  // --- alas: tiga bantalan kayu + dua ganjal ujung ---
  isi.salin('bantalan', `${bentukPapan(.96, .09, ALAS)}`, KAYU_TUA, [[-.25, .16, ALAS / 2, 0, 0, 1], [-.25, -.06, ALAS / 2, 0, 0, -1.5]]);
  isi.tambah('ganjal', satu([-1, 1].flatMap(s => [.16, -.06].map(y => `${pelatXZ([[0, 0], [s * .1, 0], [s * .1, .03], [s * .012, .1], [0, .1]], .08)} | move(${f(-.25 + s * .385)},${y},${ALAS})`))), KAYU);

  // --- selongsong kuningan: dua berdiri, enam rebah berserakan ---
  const jatuh = [[-.75, -.36, 60], [-.24, -.46, -20], [-.15, -.33, 75], [.05, -.62, 100], [-.1, -.74, 60], [.72, -.52, -60]];
  isi.salin('selongsong', selongsong(.055, .36), KUNINGAN, [
    ...jatuh.map(([x, y, a]) => [x, y, .0615, 90, 0, a]),
    [.66, -.3, 0, 0, 0, 0], [.78, -.24, 0, 0, 0, 30]
  ]);
  isi.salin('selongsong_dalam', 'cyl(0.045,0.004,segs=20)', HITAM, [[.66, -.3, .3], [.78, -.24, .3]]);
  return isi.L;
}

/* ---------- bola-meriam-tumpuk: piramida bola besi 5×5 di bingkai kayu + dua tong mesiu + sendok takar ---------- */
function bolaMeriamTumpuk() {
  const isi = lembar();
  const R = .075, D = R * 2.02, ALAS = .05;
  const bola = [];
  for (let lapis = 0; lapis < 5; lapis++) {
    const n = 5 - lapis;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      bola.push([(i - (n - 1) / 2) * D - .22, (j - (n - 1) / 2) * D, ALAS + R + lapis * D * Math.SQRT1_2, (i * 40 + j * 77) % 360, (j * 31) % 360, 0]);
    }
  }
  bola.push([.3, -.42, R], [.02, -.52, R, 40, 10, 0]);
  isi.salin('bola', `sphere(${R},segs=20,rings=14)`, BESI_COR, bola);
  isi.tambah('bola_kampuh', satu([[-.22 - D * 1, -D * 2], [-.22 + D, -D * 2], [.3, -.42]].map(([x, y], i) => cincin(R + .0005, .002, x, y, i < 2 ? ALAS + R : R, [90 + i * 25, 0, i * 30], 28, 6))), BESI);

  // --- bingkai kayu dua susun sudut + alas papan ---
  const L = D * 5 + .1;
  isi.tambah('alas', satu(deret(-L / 2 + .09, L / 2 - .09, 5).map((x, i) => kotak(L / 5 - .012, L - .04, .035, x - .22, 0, .03 + (i % 2) * .002, .005))), KAYU_TUA);
  isi.tambah('bingkai', satu([-1, 1].flatMap(s => [kotak(L + .1, .06, .1, -.22, s * L / 2, .05, .01), kotak(.06, L - .06, .1, -.22 + s * L / 2, 0, .05, .01)])), KAYU);
  isi.tambah('bingkai_siku', satu([-1, 1].flatMap(s => [-1, 1].map(t => kotak(.09, .07, .03, -.22 + s * (L / 2 - .02), t * L / 2, .09, .004)))), BESI);

  // --- tong mesiu: bilah kayu menggembung, simpai rotan & tembaga; satu terbuka ---
  const h = .5, rt = (z) => .15 + .045 * Math.sin(Math.PI * z / h);
  const bilah = `loft([${deret(0, h, 7).map(z => `(${f(z)},${titik([[rt(z) - .016, -rt(z) * .2], [rt(z), -rt(z) * .203], [rt(z) + .003, 0], [rt(z), rt(z) * .203], [rt(z) - .016, rt(z) * .2]])})`).join(',')}])`;
  [[.52, .12, 0], [.66, -.3, 1]].forEach(([x, y, buka], k) => {
    isi.salin(`tong${k}_bilah`, bilah, k ? KAYU_MUDA : KAYU, lingkar(15, a => [x, y, 0, 0, 0, der(a) + k * 9]));
    isi.tambah(`tong${k}_simpai`, satu([.035, .1, .15, .35, .4, .465].map((z, i) => cincin(rt(z) + .005, .009, x, y, z, null, 32, 8))), k ? BESI : TEMBAGA);
    isi.tambah(`tong${k}_tutup`, tabung(.142, .02, x, y, buka ? .33 : h - .03, 'z', 28), buka ? HITAM : KAYU_TUA);
  });
  isi.tambah('tong_sumbat', tabung(.02, .03, .52, .1, .49, 'z', 14), KAYU);
  isi.tambah('mesiu', `${bulat(.135, .135, .05, .66, -.3, .34, 24)}`, HITAM);
  isi.tambah('tutup_lepas', `${tabung(.142, .02, 0, 0, 0, 'z', 28)} | add(box(0.05,0.27,0.016) | move(0.02,0,0.016)) | rot(0,-68,20) | move(0.44,-0.33,0.135)`, KAYU);
  isi.tambah('sendok', `${batangBulat([.66, -.28, .36], [.8, -.12, .68], .011, 10)} | add(${batangBulat([.655, -.286, .35], [.61, -.337, .25], .035, 16)})`, TEMBAGA);
  return isi.L;
}

/* ---------- peti kayu lapangan terbuka: dipakai peti-senjata & peti-granat ----------
   Berpusat di x,y; dinding dari bilah papan bercelah, lis sudut, tutup tersandar di belakang. */
function petiTerbuka(isi, w, d, h, o = {}) {
  const t = .02, n = o.bilah ?? 3, sela = .006;
  const tb = (h - .02 - sela * (n - 1)) / n;
  const r = acak(o.benih ?? 3);
  const dinding = [];
  for (let i = 0; i < n; i++) {
    const z = .02 + tb / 2 + i * (tb + sela);
    dinding.push([0, -d / 2 + t / 2, z, 0, 0, 0, w, 1, tb], [0, d / 2 - t / 2, z, 0, 0, 180, w, 1, tb]);
    dinding.push([-w / 2 + t / 2, 0, z, 0, 0, 90, d - 2 * t, 1, tb], [w / 2 - t / 2, 0, z, 0, 0, -90, d - 2 * t, 1, tb]);
  }
  const satuBilah = `box(1,${t},1) | bevel(sharp,0.003)`;
  isi.salin('dinding_a', satuBilah, KAYU_MUDA, dinding.filter((_, i) => i % 3 !== 1).map(p => [p[0], p[1], p[2], goyang(r, .5), 0, p[5], ...p.slice(6)]));
  isi.salin('dinding_b', satuBilah, KAYU, dinding.filter((_, i) => i % 3 === 1));
  isi.tambah('dasar', kotak(w - .01, d - .01, .02, 0, 0, .03), KAYU_TUA);
  isi.tambah('kaki_peti', satu([-1, 1].map(s => kotak(.07, d + .02, .03, s * w * .36, 0, .015, .004))), KAYU_TUA);
  // lis tegak di muka/belakang + samping, paku
  const lis = [-1, 1].flatMap(s => [-1, 1].map(u => [s * (w / 2 - .035), u * (d / 2 + .009), h / 2 + .01]));
  isi.salin('lis', kotak(.07, .018, h - .01, 0, 0, 0, .004), KAYU, lis);
  isi.salin('paku', 'cyl(0.0055,0.008,segs=8,axis=y)', BESI, lis.flatMap(([x, y, z]) => deret(.05, h - .035, n).flatMap(q => [-.016, .016].map(e => [x + e, y + Math.sign(y) * .01, q + .01]))));
  // gagang tali di kedua ujung
  const zg = h * .62;
  isi.tambah('gagang_tali', satu([-1, 1].map(s => pipa(halus([[s * (w / 2 - .01), -d * .2, zg], [s * (w / 2 + .03), -d * .17, zg - .015], [s * (w / 2 + .05), 0, zg - .07], [s * (w / 2 + .03), d * .17, zg - .015], [s * (w / 2 - .01), d * .2, zg]], 5), .011))), TALI);
  isi.tambah('balok_gagang', satu([-1, 1].map(s => kotak(.02, d * .7, .05, s * (w / 2 + .009), 0, zg, .004))), KAYU);
  // engsel + kait muka
  isi.tambah('engsel', satu([-1, 1].map(s => `${tabung(.011, .07, s * w * .3, d / 2 + .012, h + .012, 'x', 12)} | add(${kotak(.05, .006, .07, s * w * .3, d / 2 + .02, h - .03)})`)), BESI);
  isi.tambah('kait', satu([-1, 1].map(s => `${kotak(.04, .008, .06, s * w * .22, -d / 2 - .004, h - .045, .002)} | add(${cincin(.013, .004, s * w * .22, -d / 2 - .014, h - .035, [90, 0, 0], 14, 6)})`)), BESI);
  // tutup terbuka, bersandar 108° ke belakang (part r_tutup, poros di engsel)
  const papanTutup = 3, lt = (d - .01) / papanTutup;
  const tutup = (e) => `${e} | rot(72,0,0) | move(0,${f(d / 2 + .012)},${f(h + .012)})`;
  isi.tambah('r_tutup_papan', tutup(satu(deret(lt / 2, d - lt / 2, papanTutup).map(y => kotak(w + .02, lt - .005, .02, 0, y, .0, .003)))), KAYU_MUDA);
  isi.tambah('r_tutup_lis', tutup(satu([-1, 0, 1].map(s => kotak(.065, d - .04, .018, s * w * .36, d / 2, -.018, .003)))), KAYU);
  isi.tambah('r_tutup_lidah', tutup(satu([-1, 1].map(s => kotak(.03, .05, .006, s * w * .22, d + .005, .0)))), BESI);
}
// jerami pengisi: bilah tipis acak di kotak w × d pada tinggi z
function jerami(isi, w, d, z, n, benih = 1) {
  const r = acak(benih * 7 + 1);
  isi.salin('jerami', `sweep([(0.0035,0),(0,0.0025),(-0.0035,0),(0,-0.0025)], ${titik(halus([[-.08, 0, 0], [-.03, .012, .012], [.03, -.006, .01], [.08, .01, 0]], 3))})`, JERAMI,
    Array.from({ length: n }, () => [goyang(r, w / 2), goyang(r, d / 2), z + goyang(r, .01), goyang(r, 14), goyang(r, 14), r() * 360]));
}

/* ---------- senapan bolt-action generik: 1,12 m; titik 0 = pangkal popor, sepanjang +z (moncong atas), sisi atas senapan = +y ---------- */
function bagianSenapan() {
  const P1 = .012;
  return [
    ['popor', `${pelatYZ(halus([[-.075, 0], [.035, .0], [.04, .1], [.022, .22], [.026, .3], [.03, .34], [.03, .6], [.026, .9], [.012, .93], [-.006, .9], [-.012, .6], [-.02, .46], [-.024, .36], [-.006, .3], [-.018, .22], [-.055, .1]], 3, true), .042)} | bevel(sharp,0.009)`, KAYU],
    ['laras', `${tabung(.0105, .66, 0, .034, .76, 'z', 14)} | add(${tabung(.0155, .2, 0, .034, .42, 'z', 16)}) | add(${kotak(.008, .012, .026, 0, .052, 1.065, .002)})`, BESI],
    ['baut', `${tabung(.013, .13, 0, .038, .3, 'z', 14)} | add(${batangBulat([0, .038, .285], [.055, .022, .275], .006, 10)}) | add(${bulat(.012, .012, .012, .06, .02, .274, 10)}) | add(${kotak(.03, .012, .1, 0, -.018, .4, .003)}) | add(${kotak(.022, .012, .03, 0, .054, .46, .002)})`, BAJA],
    ['gelang', `${satu([.58, .8, .915].map(z => kotak(.05, .056, .02, 0, .014, z, .004)))} | add(${kotak(.046, .118, .01, 0, -.02, -.003, .002)})`, BESI],
    ['pelatuk', `${pipa(halus([[0, -.018, .24], [0, -.05, .25], [0, -.056, .285], [0, -.045, .325], [0, -.02, .335]], 4), .0042)} | add(${pipa([[0, -.008, .29], [0, -.026, .285], [0, -.036, .295]], .0036)})`, BESI],
    ['tali', `sweep([(-0.013,-0.0018),(0.013,-0.0018),(0.013,0.0018),(-0.013,0.0018)], ${titik(halus([[0, -.05, .1], [0, -.075, .2], [0, -.085, .36], [0, -.07, .52], [0, -.024, .78]], 5))}, up=(1,0,0))`, KULIT]
  ];
}

/* ---------- peti-senjata: peti kayu panjang terbuka berisi senapan di dudukan bertakik + jerami ---------- */
function petiSenjata() {
  const isi = lembar();
  const W = 1.34, D = .5, H = .34;
  petiTerbuka(isi, W, D, H, { bilah: 3, benih: 9 });
  // enam senapan rebah selang-seling arah, sisi atas senapan ke atas (+z)
  const letak = deret(-.185, .185, 6).map((y, i) => i % 2
    ? [.56, y, .262, 0, 0, 0]
    : [-.56, y, .262, 0, 0, 180]);
  bagianSenapan().filter(([n]) => n !== 'tali').forEach(([n, bentuk, bahan]) => {
    isi.salin(`senapan_${n}`, `${bentuk} | rot(90,0,0) | rot(0,0,-90)`, bahan, letak);
  });
  // dua dudukan bertakik + lapisan jerami
  isi.tambah('dudukan', satu([-.36, .36].map(x => `box(0.045,0.44,0.2) | cut(${satu(deret(-.185, .185, 6).map(y => `box(0.2,0.05,0.09) | move(0,${f(y)},0.08)`))}) | move(${x},0,0.13)`)), KAYU_TUA);
  isi.tambah('alas_jerami', kotak(W - .06, D - .06, .1, 0, 0, .1, .01), JERAMI);
  jerami(isi, W - .2, D - .1, .165, 110, 4);
  return isi.L;
}

/* ---------- granat nanas generik: tinggi 11 cm, berdiri di z = 0 ---------- */
function bagianGranat() {
  // badan telur beralur kotak: profil bergelombang + 8 lekuk tegak
  const baris = [];
  for (let i = 0; i <= 20; i++) {
    const u = i / 20;
    const r = .029 * Math.pow(Math.sin(Math.PI * (.12 + u * .8)), .55);
    const alur = Math.abs(((u * 5) % 1) - .5) > .36 ? .9 : 1;
    baris.push(`(${f(.002 + u * .07)},${titik(lingkar(32, (a, k) => {
      const q = (k % 4 === 0 ? .88 : 1) * alur;
      return [r * q * Math.cos(a), r * q * Math.sin(a)];
    }))})`);
  }
  return [
    ['badan', `loft([${baris.join(',')}],segs=32)`, HIJAU_TUA],
    ['kepala', `${tabung(.013, .02, 0, 0, .08, 'z', 16)} | add(${kotak(.018, .026, .014, 0, 0, .095, .003)})`, BESI],
    ['tuas', `sweep([(-0.007,-0.0013),(0.007,-0.0013),(0.007,0.0013),(-0.007,0.0013)], ${titik(halus([[0, .008, .104], [0, -.012, .105], [0, -.027, .093], [0, -.035, .06], [0, -.034, .03]], 4))}, up=(1,0,0))`, BAJA],
    ['cincin', `${cincin(.013, .002, .022, .004, .09, [90, 0, 25], 20, 6)} | add(${tabung(.002, .03, .002, .004, .097, 'x', 6)})`, KUNINGAN]
  ];
}

/* ---------- peti-granat: peti kecil terbuka, 15 granat berdiri di sekat + dua granat di luar ---------- */
function petiGranat() {
  const isi = lembar();
  const W = .56, D = .36, H = .19;
  petiTerbuka(isi, W, D, H, { bilah: 2, benih: 5 });
  const SX = .1, SY = .098, ZG = .085;
  const letak = [];
  deret(-2 * SX, 2 * SX, 5).forEach((x, i) => deret(-SY, SY, 3).forEach((y, j) => {
    if (!(i === 3 && j === 0)) letak.push([x, y, ZG, 0, 0, (i * 67 + j * 41) % 60 - 30]);
  }));
  letak.push([.36, -.2, .0305, 90, 0, 60], [.18, -.33, .0305, 90, 0, -35]);
  bagianGranat().forEach(([n, bentuk, bahan]) => isi.salin(`granat_${n}`, bentuk, bahan, letak));
  isi.tambah('sekat', satu([...deret(-1.5 * SX, 1.5 * SX, 4).map(x => kotak(.008, D - .045, .085, x, 0, .1)), ...[-.5, .5].map(k => kotak(W - .045, .008, .085, 0, k * SY, .1))]), KAYU_TUA);
  isi.tambah('alas_jerami', kotak(W - .045, D - .045, .04, 0, 0, .062), JERAMI);
  jerami(isi, W - .16, D - .12, .1, 60, 8);
  return isi.L;
}

/* ---------- ranjau-darat: ranjau antitank Ø 0,33 m setengah tertanam + ranjau kecil bertanduk ----------
   r_ranjau = ranjau utuh (bisa diangkat/dihilangkan), tanah tetap. */
function ranjauDarat() {
  const isi = lembar();
  const Z = .045;
  isi.tambah('r_ranjau_badan', pindah(bubut([[0, 0], [.15, 0], [.162, .01], [.165, .03], [.165, .058], [.158, .07], [.146, .076], [.146, .07], [.12, .07], [.12, .08], [0, .08]], 48), 0, 0, Z), HIJAU);
  isi.salin('r_ranjau_rusuk', kotak(.034, .012, .01, .131, 0, 0, .003), HIJAU_TUA, lingkar(20, a => [0, 0, Z + .072, 0, 0, der(a)]));
  isi.tambah('r_ranjau_tekan', pindah(`${bubut([[0, .07], [.105, .07], [.105, .092], [.098, .1], [.06, .102], [.054, .096], [.03, .096], [0, .096]], 40)}`, 0, 0, Z), HIJAU_TUA);
  isi.tambah('r_ranjau_sumbu', pindah(`${tabung(.026, .018, 0, 0, .104, 'z', 6)} | add(${tabung(.034, .008, 0, 0, .098, 'z', 24)}) | add(${kotak(.05, .008, .008, 0, 0, .115, .002)})`, 0, 0, Z), KUNINGAN);
  isi.tambah('r_ranjau_gagang', pindah(pipa(halus([[-.06, -.158, .045], [-.055, -.19, .05], [0, -.205, .052], [.055, -.19, .05], [.06, -.158, .045]], 5), .006), 0, 0, Z), BAJA);
  isi.tambah('r_ranjau_klem', pindah(satu(lingkar(6, a => `box(0.014,0.03,0.03) | move(0.163,0,0.064) | rot(0,0,${f(der(a) + 15)})`)), 0, 0, Z), BAJA);

  // --- ranjau kecil antipersonel di kanan: kaleng + tiga tanduk ---
  isi.tambah('kecil_badan', pindah(bubut([[0, 0], [.045, 0], [.05, .008], [.05, .1], [.042, .112], [.02, .114], [.02, .13], [0, .13]], 30), .36, .12, 0), HIJAU_TUA);
  isi.tambah('kecil_tanduk', pindah(`${satu(lingkar(3, a => batangBulat([0, 0, .125], [.022 * Math.cos(a), .022 * Math.sin(a), .175], .0035, 8)))} | add(${tabung(.012, .02, 0, 0, .135, 'z', 12)})`, .36, .12, 0), BAJA);

  // --- tanah galian: gundukan rendah dengan cekungan pas di bawah ranjau ---
  const n = derau(21);
  const tepiTanah = a => .55 + .12 * n(Math.cos(a) * 1.6 + 3, Math.sin(a) * 1.6);
  const tinggi = (x, y) => {
    const d = Math.hypot(x, y), tepi = tepiTanah(Math.atan2(y, x));
    const naik = .06 * mulus(.1, .22, d) * (1 - mulus(.2, tepi, d)) + .035 * (1 - mulus(.18, tepi, d));
    return Math.max(.004, naik + .012 * n(x * 9, y * 9) * (1 - mulus(.4, tepi, d)) * mulus(.12, .2, d));
  };
  isi.tambah('tanah', gundukan(tepiTanah, 40, 13, tinggi), TANAH);
  const r = acak(8);
  tebarBongkah(isi, 'bongkah', Array.from({ length: 34 }, () => {
    const a = r() * 6.28, d = .2 + r() * .4;
    const x = Math.cos(a) * d, y = Math.sin(a) * d;
    return [x, y, tinggi(x, y) + .004, .008 + r() * .018];
  }), TANAH_TUA, 3);
  tebarRumput(isi, [[-.42, .2, .0, .7], [-.36, -.34, 0, .6], [.3, -.36, 0, .75], [.46, .2, 0, .6], [.05, .5, 0, .7]], 2);
  return isi.L;
}

/* ---------- rak-senapan: lima senapan saling bersandar membentuk kerucut + ransel & tas peluru ---------- */
function rakSenapan() {
  const isi = lembar();
  const N = 5, RB = .4, MIRING = 21.5;
  // popor di tanah melingkar, moncong bertemu di atas; sisi atas senapan menghadap ke dalam
  const letak = lingkar(N, (a, i) => [RB * Math.cos(a), RB * Math.sin(a), .012 + (i % 2) * .002, -MIRING, 0, der(a) + 90, 1, 1, 1], .3);
  bagianSenapan().forEach(([n, bentuk, bahan]) => isi.salin(`senapan_${n}`, bentuk, bahan, letak));
  // tali pengikat di titik silang
  const zi = 1.02 * Math.cos(rad(MIRING)) - .02;
  isi.tambah('ikat', satu([0, .018, -.018].map((d, i) => cincin(.062 + (i % 2) * .004, .009, 0, 0, zi - .1 + d, [i * 4, 4, 0], 26, 8))), KULIT);

  // --- ransel kanvas bersandar + selimut gulung ---
  const ransel = (e) => `${e} | rot(-10,0,24) | move(0.62,-0.42,0.0)`;
  const badan = [[0, .13, .08], [.03, .15, .095], [.16, .165, .11], [.28, .155, .1], [.34, .13, .08], [.36, .09, .05]];
  isi.tambah('ransel', ransel(`loft([${badan.map(([z, a, b]) => `(${z},${titik(lingkar(24, t => [Math.sign(Math.cos(t)) * Math.pow(Math.abs(Math.cos(t)), .55) * a, Math.sign(Math.sin(t)) * Math.pow(Math.abs(Math.sin(t)), .6) * b]))})`).join(',')}],segs=24) | smooth(50)`), KANVAS);
  isi.tambah('ransel_tutup', ransel(`${kotak(.27, .03, .17, 0, -.1, .255, .012, [-6, 0, 0])} | add(${kotak(.15, .04, .12, 0, -.108, .1, .014)})`), M('canvas', '#77704b', .95));
  isi.tambah('ransel_sabuk', ransel(satu([-1, 1].map(s => `${kotak(.022, .012, .28, s * .075, -.128, .2, .003)} | add(${kotak(.034, .014, .026, s * .075, -.133, .15, .003)})`))), KULIT);
  isi.tambah('selimut', ransel(`${bubut([[0, -.19], [.045, -.19], [.052, -.175], [.052, .175], [.045, .19], [0, .19]], 22)} | rot(0,90,0) | move(0,0.0,0.4)`), M('canvas', '#6f6a5c', .95));
  isi.tambah('selimut_ikat', ransel(satu([-.1, .1].map(x => cincin(.054, .006, x, 0, .4, [0, 90, 0], 22, 8)))), KULIT);
  return isi.L;
}

/* ============================================================ TANAH */

// gundukan/kawah polar: jari(a) = garis luar, tinggi(x, y) = permukaan; alas rata di z = 0
function gundukan(jari, sektor, lapis, tinggi, padat = 1) {
  const T = [[0, 0, tinggi(0, 0)]], F = [];
  const no = (k, i) => 1 + (k - 1) * sektor + (i % sektor);
  for (let k = 1; k <= lapis; k++) {
    for (let i = 0; i < sektor; i++) {
      const a = i * 2 * Math.PI / sektor + (k % 2) * Math.PI / sektor;
      const d = jari(a) * Math.pow(k / lapis, padat);
      const x = d * Math.cos(a), y = d * Math.sin(a);
      T.push([x, y, k === lapis ? .004 : Math.max(.004, tinggi(x, y))]);
    }
  }
  for (let i = 0; i < sektor; i++) {
    F.push([0, no(1, i), no(1, i + 1)]);
    for (let k = 1; k < lapis; k++) {
      // baris ganjil/genap bergeser setengah sektor → segitiga seragam, tidak bergaris radial
      const [a, b, c, d] = [no(k, i), no(k, i + 1), no(k + 1, i), no(k + 1, i + 1)];
      if (k % 2) F.push([a, c, b], [c, d, b]);
      else F.push([a, c, d], [a, d, b]);
    }
  }
  const dasar = T.length;
  for (let i = 0; i < sektor; i++) {
    const p = T[no(lapis, i)];
    T.push([p[0], p[1], 0]);
  }
  for (let i = 0; i < sektor; i++) F.push([no(lapis, i), dasar + i, dasar + (i + 1) % sektor, no(lapis, i + 1)]);
  F.push(Array.from({ length: sektor }, (_, i) => dasar + sektor - 1 - i));
  return `${jaring(T, F)} | smooth(48)`;
}

/* ============================================================ PARIT
   Satu penampang dipakai semua modul supaya ujungnya pas. d = jarak dari garis tengah (−d = sisi depan/musuh).
     dasar jalan  d −0,53 … 0,84   (lebar jalan 1,25 m di antara pijakan tembak dan tiang belakang)
     pijakan      d −0,99 … −0,55, z 0,45
     bibir depan  d −1,06 … −1,60, z ±1,76 + 2 lapis karung → ±2,03
     bibir belakang d 0,92 … 1,40, z ±1,78 + 1 lapis karung
     kaki lereng  d −2,85 (depan) dan 2,65 (belakang), z 0                                             */
const PENAMPANG = [
  // [d, z, derau z, derau d]
  [-2.85, .012, 0, .16], [-2.74, .09, .05, .14], [-2.62, .2, .1, .12], [-2.49, .35, .14, .1], [-2.36, .53, .17, .08], [-2.23, .73, .18, .06], [-2.1, .93, .18, .05],
  [-1.99, 1.12, .18, .04], [-1.88, 1.31, .16, .03], [-1.79, 1.45, .13, .03], [-1.7, 1.58, .1, .02],
  [-1.5, 1.73, .04, 0], [-1.28, 1.76, .02, 0], [-1.06, 1.74, .01, 0], [-1.0, 1.7, 0, 0], [-.995, 1.1, 0, 0], [-.99, .43, 0, 0],
  [-.56, .43, 0, 0], [-.55, .06, 0, 0], [-.35, .035, .015, 0], [0, .04, .02, 0], [.4, .035, .015, 0], [.72, .05, .015, 0], [.845, .07, 0, 0],
  [.855, 1.0, 0, 0], [.865, 1.7, 0, 0], [.93, 1.76, .01, 0], [1.14, 1.79, .025, 0], [1.38, 1.72, .05, 0],
  [1.49, 1.61, .09, .01], [1.6, 1.47, .13, .02], [1.71, 1.3, .16, .03], [1.82, 1.12, .18, .04], [1.94, .92, .18, .05], [2.06, .73, .17, .06], [2.19, .52, .15, .08],
  [2.32, .34, .11, .1], [2.48, .16, .06, .12], [2.65, .012, 0, .14]
];
const D_DEPAN = -.955, D_BELAKANG = .82;     // muka papan dinding

// kulit tanah sepanjang jalur(u, d) → [x, y]; ujung u = 0 dan 1 persis penampang dasar
function tanahParit(jalur, NU, ubah = null, benih = 1) {
  const n = derau(benih), T = [], F = [], K = PENAMPANG.length;
  const jendela = u => mulus(0, .14, u) * mulus(1, .86, u);
  for (let i = 0; i <= NU; i++) {
    const u = i / NU, w = jendela(u);
    PENAMPANG.forEach(([d0, z0, gz, gd]) => {
      const [xa, ya] = jalur(u, d0);
      let d = d0 + w * gd * n(xa * 1.3 + 7, ya * 1.3), z = z0;
      if (ubah) [d, z] = ubah(xa, d, z);
      const [x, y] = jalur(u, d);
      T.push([x, y, Math.max(.012, z + w * gz * n(x * 1.6, y * 1.6) + w * gz * .55 * n(x * 4.3, y * 4.3))]);
    });
  }
  const atas = (i, j) => i * K + j;
  const bawah = {};
  [0, NU].forEach(i => {
    for (let j = 0; j < K; j++) {
      bawah[`${i}_${j}`] = T.length;
      const [x, y] = T[atas(i, j)];
      T.push([x, y, 0]);
    }
  });
  const b = (i, j) => bawah[`${i}_${j}`];
  for (let i = 0; i < NU; i++) {
    for (let j = 0; j < K - 1; j++) {
      const [p, q, r, s] = [atas(i, j), atas(i + 1, j), atas(i + 1, j + 1), atas(i, j + 1)];
      if ((i + j) % 2) F.push([p, q, r], [p, r, s]);
      else F.push([p, q, s], [q, r, s]);
    }
  }
  for (let j = 0; j < K - 1; j++) {
    F.push([atas(0, j), atas(0, j + 1), b(0, j + 1), b(0, j)]);
    F.push([atas(NU, j), b(NU, j), b(NU, j + 1), atas(NU, j + 1)]);
  }
  // alas + dua sisi kaki lereng: pinggir bawah mengikuti titik kaki
  const sisi = (j, balik) => {
    const alas = [b(0, j)];
    for (let i = 1; i < NU; i++) {
      alas.push(T.length);
      const [x, y] = T[atas(i, j)];
      T.push([x, y, 0]);
    }
    alas.push(b(NU, j));
    for (let i = 0; i < NU; i++) {
      const m = [atas(i, j), alas[i], alas[i + 1], atas(i + 1, j)];
      F.push(balik ? m.reverse() : m);
    }
    return alas;
  };
  const kiri = sisi(0, false), kanan = sisi(K - 1, true);
  const dalam = i => Array.from({ length: K - 2 }, (_, j) => b(i, j + 1));
  // alas: kipas antar dua pinggir, baris ujung memakai titik penampang
  for (let i = 1; i < NU - 1; i++) F.push([kiri[i], kanan[i], kanan[i + 1], kiri[i + 1]]);
  F.push(...kipasAlas([kiri[0], ...dalam(0), kanan[0]], kiri[1], kanan[1], false));
  F.push(...kipasAlas([kiri[NU], ...dalam(NU), kanan[NU]], kiri[NU - 1], kanan[NU - 1], true));
  return { bentuk: `${jaring(T, F)} | smooth(42)`, T, K, NU, atas };
}
// segitiga alas di antara deret titik penampang ujung dan dua titik baris berikutnya
function kipasAlas(ujung, a, b, balik) {
  const F = [], t = Math.floor(ujung.length / 2);
  for (let j = 0; j < t; j++) F.push([ujung[j], ujung[j + 1], a]);
  F.push([ujung[t], b, a]);
  for (let j = t; j < ujung.length - 1; j++) F.push([ujung[j], ujung[j + 1], b]);
  return balik ? F.map(m => [...m].reverse()) : F;
}

// papan sepanjang satu garis, sambungan di tiang, bisa diputus `jeda` [[a, b], …]
function ruasPapan(a, b, langkah, geser, jeda = []) {
  const potong = [a];
  for (let t = Math.ceil((a + .05 - geser) / langkah) * langkah + geser; t < b - .05; t += langkah) potong.push(t);
  potong.push(b);
  let ruas = potong.slice(1).map((v, i) => [potong[i], v]);
  jeda.forEach(([p, q]) => {
    ruas = ruas.flatMap(([m, n]) => n <= p || m >= q ? [[m, n]] : [[m, p], [q, n]].filter(([c, d]) => d - c > .06));
  });
  return ruas;
}

/* isi kayu + karung parit. `lengan` = daftar jalur lurus: { t0(d), t1, dua, taruh(t, d) → [x, y], arah }
   dua = kedua ujung lengan adalah sambungan modul (parit lurus) */
function isiParit(isi, lengan, o = {}) {
  const r = acak(o.benih ?? 4);
  const papanA = [], papanB = [], tiang = [], titian = [], rel = [], pijak = [], karung = [], pasak = [];
  const jedaDepan = o.jedaDepan ?? [], jedaBelakang = o.jedaBelakang ?? [];
  lengan.forEach((g, nomor) => {
    const letak = (t, d, z, rz = 0) => [...g.taruh(t, d), z, 0, 0, g.arah + rz];
    // dinding papan mendatar: 6 baris depan (di atas pijakan), 8 baris belakang
    const dinding = (d, zs, jeda) => zs.forEach((z, k) => {
      ruasPapan(g.t0(d), g.t1, 2, g.t1 - (k % 2 ? .5 : 1.5), jeda).forEach(([a, b]) => {
        const p = letak((a + b) / 2, d + goyang(r, .006), z);
        p[3] = goyang(r, 2.2);
        (r() < .45 ? papanB : papanA).push([...p, b - a - .006, 1, 1 + goyang(r, .05)]);
      });
    });
    dinding(D_DEPAN, deret(.565, 1.64, 6), jedaDepan);
    dinding(D_BELAKANG, deret(.16, 1.63, 8), jedaBelakang);
    // tiang bulat tiap 1 m
    for (let t = g.t1 - .5; t > g.t0(D_DEPAN) + .15; t -= 1) if (!jedaDepan.some(([a, b]) => t > a - .05 && t < b + .05)) tiang.push([...letak(t, D_DEPAN + .062, 1.2), 1, 1, 1.5]);
    for (let t = g.t1 - .5; t > g.t0(D_BELAKANG) + .1; t -= 1) if (!jedaBelakang.some(([a, b]) => t > a - .05 && t < b + .05)) tiang.push([...letak(t, D_BELAKANG - .062, .96), 1, 1, 1.86]);
    // titian kayu: dua rel + bilah melintang
    const awalTitian = o.siku ? (o.dalam ? [-.64, .46] : [-.4, .72])[nomor] : g.t0(0);
    [-.24, .5].forEach(d => rel.push([...letak((awalTitian + g.t1) / 2, d, .075), g.t1 - awalTitian, 1, 1]));
    for (let t = g.t1 - .0625; t > awalTitian; t -= .125) {
      titian.push([...letak(t + goyang(r, .006), .13 + goyang(r, .02), .118 + goyang(r, .003), 90 + goyang(r, 1.6)), 1 + goyang(r, .03), 1, 1]);
    }
    // pijakan tembak: dua papan injak + papan muka + pasak
    const awalPijak = o.siku ? (o.dalam ? [.55, .97] : [-.96, -.54])[nomor] : g.t0(-.8);
    [-.845, -.655].forEach((d, k) => ruasPapan(awalPijak, g.t1, 2, g.t1 - (k ? 1 : 2), jedaDepan).forEach(([a, b]) => pijak.push([...letak((a + b) / 2, d, .452 + goyang(r, .003), goyang(r, .3)), b - a - .006, 1, 1])));
    [.15, .345].forEach((z, k) => ruasPapan(g.t0(-.54), g.t1, 2, g.t1 - (k ? 2 : 1), jedaDepan).forEach(([a, b]) => papanB.push([...letak((a + b) / 2, -.538, z), b - a - .006, 1, 1])));
    for (let t = g.t1 - 1; t > awalPijak + .3; t -= 1) if (!jedaDepan.some(([a, b]) => t > a - .05 && t < b + .05)) pasak.push(letak(t, -.505, .25));
    // karung bibir: dua baris di depan, lapis kedua menindih sambungan; satu baris di belakang
    const baris = (d, z, geser, jeda, sx = 1) => {
      const a = g.t0(d) + (o.siku && nomor ? .3 : 0);
      for (let t = g.t1 - .25 - geser; t > a - .02; t -= .5) {
        if (t - .24 < a && g.dua) continue;
        if (jeda.some(([p, q]) => t > p - .2 && t < q + .2)) continue;
        const p = letak(t, d, z);
        karung.push([p[0], p[1], p[2], p[5], sx * .96, 1, 1]);
      }
      // karung pendek menutup ujung sambungan supaya modul rata
      if (geser) [g.t1 - .125, ...(g.dua ? [g.t0(d) + .125] : [])].forEach(t => {
        const p = letak(t, d, z);
        karung.push([p[0], p[1], p[2], p[5], .46, 1, .95]);
      });
    };
    baris(-1.19, 1.815, 0, o.jedaKarung ?? []);
    baris(-1.53, 1.79, 0, o.jedaKarung ?? []);
    baris(-1.3, 1.94, .25, o.jedaKarung ?? []);
    baris(1.12, 1.845, 0, o.jedaKarungBelakang ?? jedaBelakang);
  });
  // tiang pojok
  (o.pojok ?? []).forEach(([x, y, z, t]) => tiang.push([x, y, z, 0, 0, 0, 1.15, 1.15, t]));
  isi.salin('papan_tua', bentukPapan(1, .028, .205), KAYU_LAPUK, papanA);
  isi.salin('papan_basah', bentukPapan(1, .028, .205), KAYU_BASAH, papanB);
  isi.salin('tiang', `${bubut([[0, -.5], [.047, -.5], [.05, 0], [.044, .485], [.034, .5], [0, .5]], 12)}`, KAYU_TUA, tiang);
  isi.salin('rel_titian', 'box(1,0.07,0.07)', KAYU_BASAH, rel);
  isi.salin('titian', bentukPapan(1.02, .098, .026), KAYU_LAPUK, titian);
  isi.salin('pijakan', bentukPapan(1, .182, .034), KAYU_LAPUK, pijak);
  isi.salin('pasak', kotak(.055, .045, .5, 0, 0, 0, .006), KAYU_TUA, pasak);
  pasangKarung(isi, karung, o.benih ?? 4);
}
// bongkah + rumput di lereng luar, diambil dari titik kulit tanah
function hiasLereng(isi, kulit, banyak, benih, boleh = () => true) {
  const r = acak(benih * 19 + 5), bongkah = [], rumput = [];
  const lereng = PENAMPANG.map((p, j) => j).filter(j => PENAMPANG[j][0] < -1.75 && j || PENAMPANG[j][0] > 1.55 && j < PENAMPANG.length - 1);
  for (let k = 0; k < banyak * 4 && bongkah.length < banyak; k++) {
    const i = 1 + Math.floor(r() * (kulit.NU - 1)), j = lereng[Math.floor(r() * lereng.length)];
    const p = kulit.T[kulit.atas(i, j)];
    if (!boleh(p[0], p[1])) continue;
    if (k % 3) bongkah.push([p[0] + goyang(r, .05), p[1] + goyang(r, .05), p[2] - .005, .03 + r() * r() * .085]);
    else rumput.push([p[0], p[1], p[2] - .01, .8 + r() * .7]);
  }
  tebarBongkah(isi, 'bongkah', bongkah, TANAH_TUA, benih);
  tebarRumput(isi, rumput, benih);
}

/* ---------- parit-lurus: modul 4 m, sambungan di x = ±2 ---------- */
function paritLurus() {
  const isi = lembar();
  const kulit = tanahParit((u, d) => [-2 + 4 * u, d], 34, null, 3);
  isi.tambah('tanah', kulit.bentuk, TANAH);
  isiParit(isi, [{ t0: () => -2, t1: 2, dua: true, taruh: (t, d) => [t, d], arah: 0 }], { benih: 4 });
  hiasLereng(isi, kulit, 34, 6);
  return isi.L;
}

/* ---------- parit-belok / parit-belok-dalam: siku 90° ----------
   Masuk di x = −3 (penampang sama dengan parit-lurus), keluar di y = +3 (belok) atau y = −3 (belok-dalam).
   belok       = sisi depan di luar siku → sambungan berikutnya parit-lurus diputar +90° (z Sculta).
   belok-dalam = sisi depan di dalam siku → sambungan berikutnya parit-lurus diputar −90°.
   Bergantian keduanya membentuk parit zigzag. */
function paritSiku(dalam) {
  const isi = lembar();
  const L = 3, c = dalam ? -1 : 1;           // c = −1: seluruh siku dicerminkan di sumbu y, penampang dibalik
  // pojok garis sejajar pada jarak e (e > 0 = sisi dalam siku) dibulatkan: tajam di dinding, membesar di lereng luar
  const jejari = e => e < -1 ? .03 + (-1 - e) * .95 : .03 + Math.max(0, e - .9) * .05;
  const jalurDasar = (u, e) => {
    const r = jejari(e), pusat = e + r, sisa = L - pusat;
    const busur = .2;                          // bagian u untuk busur pojok
    const k = (1 - busur) / 2;
    if (u <= k) return [-L + sisa * u / k, e];
    if (u >= 1 - k) return [-e, L - sisa * (1 - u) / k];
    const a = (u - k) / busur * Math.PI / 2;
    return [-pusat + r * Math.sin(a), pusat - r * Math.cos(a)];
  };
  const jalur = (u, d) => {
    const [x, y] = jalurDasar(u, d * c);
    return [x, y * c];
  };
  // kaki lereng di sisi dalam siku tidak boleh melewati ujung modul
  const batasKaki = (x, d, z) => [dalam ? Math.max(-2.85, d) : Math.min(2.65, d), z];
  const kulit = tanahParit(jalur, 44, batasKaki, dalam ? 12 : 9);
  isi.tambah('tanah', kulit.bentuk, TANAH);
  // lengan 0 = datang dari x = −3; lengan 1 = keluar. t = jarak dari pojok
  const lengan = [
    { t0: d => d * c, t1: L, taruh: (t, d) => [-t, d], arah: 0 },
    { t0: d => d * c, t1: L, taruh: (t, d) => [-d * c, t * c], arah: 90 }
  ];
  const pojok = (d, z, t) => [-d * c, d, z, t];
  isiParit(isi, lengan, {
    benih: dalam ? 14 : 11, siku: true, dalam,
    pojok: [pojok(D_DEPAN + .06, 1.2, 1.5), pojok(D_BELAKANG - .06, .96, 1.86)]
  });
  hiasLereng(isi, kulit, 48, dalam ? 15 : 10);
  return isi.L;
}

/* ---------- parit-gua: modul lurus 4 m + ruang lindung di dalam gundukan depan + tangga naik di dinding belakang ----------
   Pintu gua di x −1,15 … −0,15; ambang z 0,3, tinggi bersih 1,9 m; dua anak tangga turun ke ruang.
   Ruang x −1,95 … 1,25, y −4,6 … −2,15 (3,2 × 2,45 m), lantai z 0,05, tinggi bersih ±1,95 m.
   Semua tanah & atap di atas z = 2,16 jadi part r_bukaa. Tangga x 0,75 … 1,55 (keluar parit ke belakang). */
const GUA = { X: -.65, L: .5, AMBANG: .3, T: 2.2, x0: -1.95, x1: 1.25, y0: -4.6, y1: -2.15, POTONG: 2.16 };
function paritGua() {
  const isi = lembar();
  const { X: XG, L: LG, AMBANG, T: TG, x0, x1, y0, y1, POTONG } = GUA;
  const XT = 1.15, LT = .4;                      // tangga
  // bibir parit di sekitar pintu ditinggikan, menyambung ke gundukan besar di belakangnya
  const punuk = (x, d, z) => {
    const k = mulus(-1.98, -1.25, x) * mulus(.85, -.1, x);
    return d > -1.02 ? [d, z] : [d, z + (.82 + .95 * mulus(-1.45, -2.2, d)) * k * mulus(-1.03, -1.38, d) * mulus(-2.85, -2.5, d)];
  };
  const kulit = tanahParit((u, d) => [-2 + 4 * u, d], 40, punuk, 7);

  // --- gundukan besar: puncak rata di atas ruang, melandai ke tiga sisi, curam di sisi parit ---
  const n = derau(39, 1), CX = -.35, CY = -3.4;
  const jauh = (x, y) => {
    const landai = t => t > 0 ? t * t / (t + .25) : 0;              // mulai turun perlahan, tanpa punggung tajam
    const s = mulus(1.65, 3.0, Math.abs(x - CX));                   // sudut depan lebih landai daripada muka di atas pintu
    const dx = landai(Math.max(-2.1 - x, x - 1.4) / 1.9);
    const dy = landai(Math.max((-4.75 - y) / 1.9, (y + 2.45 + .95 * s) / (.92 + .95 * s)));
    return Math.hypot(dx, dy) * (1 + .09 * mulus(-2, -3.2, y) * n(x * .6 + 5, y * .6));
  };
  const tepi = a => {
    let a0 = 0, a1 = 9;
    for (let i = 0; i < 30; i++) {
      const m = (a0 + a1) / 2;
      if (jauh(CX + m * Math.cos(a), CY + m * Math.sin(a)) < 1) a0 = m; else a1 = m;
    }
    return a0;
  };
  const tinggi = (x, y) => {
    const q = jepit(jauh(CX + x, CY + y), 0, 1);
    const badan = 2.62 * (.72 * (1 - Math.pow(q, 1.9)) + .28 * (1 - mulus(0, 1, q)));      // bahu membulat, kaki melandai
    const kubah = .34 * Math.pow(Math.max(0, 1 - Math.pow(Math.hypot(x / 3.0, y / 2.1), 2)), 1.5);
    return badan + kubah + (.12 * n((CX + x) * .9, (CY + y) * .9 + 4) + .04 * n(x * 2.1, y * 2.1)) * (1 - q * q);
  };
  const gunung = `${gundukan(tepi, 104, 26, tinggi, .75)} | move(${CX},${CY},0)`;

  // --- rongga: ruang, lorong bertangga, celah tangga belakang ---
  const kotakDari = (a, b, c, d, e, g) => kotak(b - a, d - c, g - e, (a + b) / 2, (c + d) / 2, (e + g) / 2);
  const ruang = kotakDari(x0 - .04, x1 + .04, y0 - .04, y1 + .04, .03, POTONG + .02);
  const lorong = [
    kotakDari(XG - LG - .06, XG + LG + .06, -1.32, -.5, AMBANG - .04, TG + .06),
    kotakDari(XG - LG - .06, XG + LG + .06, -1.72, -1.3, .13, TG + .06),
    kotakDari(XG - LG - .06, XG + LG + .06, -2.2, -1.7, .03, TG + .06)
  ];
  const celah = pelatYZ([[.7, .06], [1.0, .06], [1.76, 1.22], [2.9, 1.2], [2.9, 2.6], [.7, 2.6]], LT * 2 + .06, XT);
  const lubang = [ruang, ...lorong].map(b => `cut(${b})`).join(' | ');
  const DI_ATAS = `box(14,14,4) | move(0,-3,${f(POTONG + 2)})`;
  isi.tambah('tanah', `${kulit.bentuk} | ${lorong.map(b => `cut(${b})`).join(' | ')} | cut(${ruang}) | cut(${celah}) | cut(${DI_ATAS}) | smooth(42)`, TANAH);
  isi.tambah('gundukan', `${gunung} | ${lubang} | cut(${DI_ATAS}) | smooth(42)`, TANAH);
  isi.tambah('r_bukaa_bibir', `${kulit.bentuk} | ${lorong.map(b => `cut(${b})`).join(' | ')} | intersect(${DI_ATAS}) | smooth(42)`, TANAH);
  isi.tambah('r_bukaa_gundukan', `${gunung} | ${lubang} | intersect(${DI_ATAS}) | smooth(42)`, TANAH);

  isiParit(isi, [{ t0: () => -2, t1: 2, dua: true, taruh: (t, d) => [t, d], arah: 0 }], {
    benih: 21,
    jedaDepan: [[XG - LG - .1, XG + LG + .1]], jedaBelakang: [[XT - LT - .06, XT + LT + .06]],
    jedaKarung: [[XG - LG - .45, XG + LG + .45]], jedaKarungBelakang: [[XT - LT - .12, XT + LT + .12]]
  });

  // --- portal kayu persegi: pintu, tengah lorong, mulut ruang ---
  [[-.93, AMBANG, .5], [-1.5, .14, .14], [-2.12, .04, .14]].forEach(([y, z0, lebih], i) => {
    isi.tambah(`portal${i}`, satu([
      ...[-1, 1].map(s => kotak(.13, .13, TG - z0, XG + s * LG, y, (TG + z0) / 2, .012)),
      kotak(LG * 2 + lebih, .15, .16, XG, y, TG + .08, .014)
    ]), i ? KAYU_BASAH : KAYU);
  });
  // papan dinding lorong + atap lorong
  isi.salin('papan_lorong', bentukPapan(1.24, .026, .2), KAYU_BASAH, [-1, 1].flatMap(s => deret(.24, 2.1, 10).map((z, k) => [XG + s * (LG + .035), -1.54, z, 0, 0, 90 + (k % 2 ? .4 : -.4)])));
  isi.salin('r_bukaa_atap_lorong', bentukPapan(1.08, .15, .03), KAYU_TUA, deret(-1.04, -2.18, 8).map(y => [XG, y, TG + .035]));
  // ambang pintu, pijakan depan, dua anak tangga turun
  isi.tambah('ambang', satu([kotak(LG * 2 - .04, .79, .035, XG, -.92, AMBANG - .018, .006), kotak(LG * 2 + .1, .035, AMBANG - .08, XG, -.525, .08 + (AMBANG - .08) / 2, .005), kotak(LG * 2, .06, .05, XG, -.53, AMBANG - .02, .008)]), KAYU);
  isi.tambah('anak_turun', satu([kotak(LG * 2, .4, .035, XG, -1.52, .155, .006), kotak(LG * 2, .03, .13, XG, -1.315, .215, .004), kotak(LG * 2, .03, .1, XG, -1.715, .09, .004)]), KAYU_LAPUK);

  // --- lapisan kayu ruang: lantai, dinding, tiang, balok keliling ---
  const W = x1 - x0, D = y1 - y0, MX = (x0 + x1) / 2, MY = (y0 + y1) / 2;
  isi.salin('lantai_ruang', bentukPapan(1, .195, .03), KAYU_LAPUK, deret(y0 + .1, y1 - .1, 12).flatMap((y, k) => {
    const s = x0 + W * (k % 2 ? .38 : .62);
    return [[(x0 + s) / 2, y, .035, 0, 0, 0, s - x0 - .008, 1, 1], [(s + x1) / 2, y, .035, 0, 0, 0, x1 - s - .008, 1, 1]];
  }));
  const dinding = [], tinggiPapan = deret(.15, 2.05, 10);
  tinggiPapan.forEach((z, k) => {
    const g = k % 2 ? .1 : -.1;
    dinding.push([MX, y0 - .015, z, 0, 0, 0, W + .06, 1, 1]);
    dinding.push([x0 - .015, MY + g * 0, z, 0, 0, 90, D + .06, 1, 1], [x1 + .015, MY, z, 0, 0, 90, D + .06, 1, 1]);
    [[x0, XG - LG - .05], [XG + LG + .05, x1]].forEach(([a, b]) => dinding.push([(a + b) / 2, y1 + .015, z, 0, 0, 0, b - a, 1, 1]));
  });
  isi.salin('dinding_ruang_a', bentukPapan(1, .028, .203), KAYU_LAPUK, dinding.filter((_, i) => i % 3));
  isi.salin('dinding_ruang_b', bentukPapan(1, .028, .203), KAYU_BASAH, dinding.filter((_, i) => i % 3 === 0));
  const tiang = [[x0 + .06, y0 + .06], [MX, y0 + .06], [x1 - .06, y0 + .06], [x0 + .06, y1 - .06], [x1 - .06, y1 - .06], [x0 + .06, MY], [x1 - .06, MY]];
  isi.salin('tiang_ruang', `${bubut([[0, 0], [.058, 0], [.055, 1], [.05, 1.93], [0, 1.93]], 12)}`, KAYU_TUA, tiang.map(([x, y], i) => [x, y, .05, 0, 0, i * 50]));
  isi.tambah('balok_keliling', satu([kotak(W, .1, .1, MX, y0 + .06, 2.03, .01), kotak(W, .1, .1, MX, y1 - .06, 2.03, .01), kotak(.1, D - .2, .1, x0 + .06, MY, 2.03, .01), kotak(.1, D - .2, .1, x1 - .06, MY, 2.03, .01)]), KAYU_TUA);
  // langit-langit: gelondong melintang + papan (ikut terbuka bersama atap)
  isi.salin('r_bukaa_gelondong', `cyl(0.062,${f(D - .02)},segs=12,axis=y)`, KAYU, deret(x0 + .3, x1 - .3, 6).map((x, i) => [x, MY, 2.135, 0, i * 40, i % 2 ? .6 : -.6]));
  isi.salin('r_bukaa_langit', bentukPapan(W + .04, .2, .026), KAYU_LAPUK, deret(y0 + .08, y1 - .08, 12).map(y => [MX, y, 2.172]));

  // --- tirai kanvas tersibak ke kanan pintu ---
  isi.tambah('tirai', `sheet([${deret(0, 1, 7).map(v => `[${deret(.2, .43, 12).map((x, i) => P(XG + x + .05 * v * v * (1 - (x - .2) / .23), -.845 + .026 * Math.sin(i * 1.9) * (.6 + v * .5) - .02 * v, 2.12 - v * 1.7)).join(',')}]`).join(',')}], t=0.008) | smooth(60)`, KANVAS);
  isi.tambah('tirai_batang', `${tabung(.014, LG * 2 - .1, XG, -.84, 2.14, 'x', 10)} | add(${satu(deret(.22, .41, 4).map(x => cincin(.02, .004, XG + x, -.84, 2.135, [0, 90, 0], 12, 5)))}) | add(${cincin(.075, .01, XG + .33, -.86, 1.15, [8, 0, 0], 18, 6)})`, BESI);

  // --- karung penahan di atas pintu & undak-undakan di kiri-kanannya ---
  const karung = [];
  deret(-1.42, .12, 4).forEach((x, i) => karung.push([x, -1.06, 2.43, 0, 1, 1.05, 1], [x + (i < 3 ? .26 : -1.28), -1.24, 2.555 + (i % 2) * .008, 3, 1, 1.05, 1]));
  pasangKarung(isi, karung, 33, 'r_bukaa_karung');
  pasangKarung(isi, [[-1.55, -1.14, 1.98, 6], [-1.42, -1.1, 2.1, -4], [.22, -1.14, 1.98, -6], [.12, -1.1, 2.1, 4], [-1.52, -1.17, 1.85, 0], [.2, -1.17, 1.85, 0]], 34, 'karung_sisi');
  // cerobong kompor menembus gundukan
  const SX = GUA.x0 + .37, SY = GUA.y1 - .36;
  isi.tambah('r_bukaa_cerobong', `${tabung(.055, 1.15, SX, SY + .06, 2.7, 'z', 16)} | add(cone(0.13,0.02,0.1,segs=16) | move(${f(SX)},${f(SY + .06)},3.33)) | add(${satu(lingkar(3, a => tabung(.007, .12, SX + .05 * Math.cos(a), SY + .06 + .05 * Math.sin(a), 3.27, 'z', 6)))}) | add(${cincin(.058, .01, SX, SY + .06, 3.05, null, 16, 6)})`, GELAP);

  // --- tangga belakang: 6 anak tangga papan dengan tanah di baliknya, papan sisi + pasak ---
  const naik = 6, dy = .15, dz = .2;
  const injak = Array.from({ length: naik }, (_, k) => [XT, .93 + k * dy, .06 + (k + 1) * dz]);
  isi.salin('tangga_injak', bentukPapan(LT * 2, .19, .035), KAYU_LAPUK, injak.map(p => [p[0], p[1], p[2]]));
  isi.salin('tangga_muka', bentukPapan(LT * 2, .024, dz - .03), KAYU_BASAH, injak.map(p => [p[0], p[1] - .08, p[2] - dz / 2 - .002]));
  isi.tambah('tangga_isi', pelatYZ([[.87, .05], ...injak.flatMap(([, y, z]) => [[y - .065, z - .02], [y + .1, z - .02]]).slice(0, -1), [1.8, injak[naik - 1][2] - .02], [1.8, .05]], LT * 2 - .01, XT), TANAH_TUA);
  [-1, 1].forEach((s, i) => {
    const x = XT + s * (LT + .02);
    isi.tambah(`tangga_sisi${i}`, `${pelatYZ([[.83, .05], [.83, 1.72], [1.0, 1.8], [1.34, 1.78], [1.58, 1.52], [1.79, 1.2], [1.0, .05]], .035, x)}`, KAYU_LAPUK);
    isi.tambah(`tangga_lis${i}`, satu([.4, .75, 1.1, 1.45].map(z => {
      const ujung = Math.min(.98 + (z - .05) * .62, 1.76 - Math.max(0, z - 1.15) * .7);
      return pelatYZ([[.84, z], [ujung, z], [ujung, z + .012], [.84, z + .012]], .042, x);
    })), KAYU_TUA);
    isi.tambah(`tangga_tiang${i}`, satu([[.86, 2.05], [1.42, 2.2]].map(([y, z]) => batangKotak([x - s * .045, y, y > 1 ? .9 : .05], [x - s * .045, y, z], .07, .07, .008))), KAYU_TUA);
    isi.tambah(`tangga_pegangan${i}`, batangBulat([x - s * .045, .8, 1.98], [x - s * .045, 1.52, 2.22], .022, 12), KAYU);
  });
  hiasLereng(isi, kulit, 20, 22, (x, y) => y > .7 && Math.abs(x - XT) > .62);
  // batu + rumput di lereng gundukan: yang di atas bidang potong ikut r_bukaa
  const acakBukit = acak(77), atas = [], bawah = [], rumputAtas = [], rumputBawah = [];
  for (let i = 0; i < 46; i++) {
    const a = acakBukit() * 6.283, k = .15 + .8 * Math.sqrt(acakBukit()), d = tepi(a) * k;
    const x = d * Math.cos(a), y = d * Math.sin(a), z = tinggi(x, y);
    if (CY + y > -2.0 || Math.abs(z - POTONG) < .16) continue;
    const tinggiSekali = z > POTONG;
    if (i % 3) (tinggiSekali ? atas : bawah).push([CX + x, CY + y, z, .035 + acakBukit() ** 2 * .1]);
    else (tinggiSekali ? rumputAtas : rumputBawah).push([CX + x, CY + y, z - .015, .9 + acakBukit() * .7]);
  }
  tebarBongkah(isi, 'r_bukaa_batu', atas, TANAH_TUA, 23);
  tebarBongkah(isi, 'batu', bawah, TANAH_TUA, 24);
  tebarRumput(isi, rumputAtas, 25, 'r_bukaa_rumput');
  tebarRumput(isi, rumputBawah, 26, 'rumput_bukit');
  return isi.L;
}

/* ============================================================ KAWAT BERDURI */

// duri: lilitan pendek + dua kawat runcing bersilang; sumbu kawat = z
const DURI = `${tabung(.0125, .03, 0, 0, 0, 'z', 7)} | add(cone(0.0055,0.0012,0.05,segs=5) | rot(78,0,0) | move(0,-0.032,0.006)) | add(cone(0.0055,0.0012,0.05,segs=5) | rot(-102,0,0) | move(0,0.032,0.006)) | add(cone(0.0055,0.0012,0.05,segs=5) | rot(0,82,0) | move(0.032,0,-0.006)) | add(cone(0.0055,0.0012,0.05,segs=5) | rot(0,-98,0) | move(-0.032,0,-0.006))`;
const KAWAT = M('iron', '#7d7a74', .5, .3);
const KAWAT_KARAT = M('rust', '#80604c', .8, .15);

// kumpulan kawat: tiap jalur jadi satu pipa, duri dibagi rata tiap `jarak` meter
function kawatBerduri(isi, nama, jalur, bahan, jarak = .16, tebal = .0072) {
  const duri = [];
  jalur.forEach((a, k) => {
    isi.tambah(`${nama}${k}`, pipa(a, tebal, 6), bahan);
    let sisa = jarak * (.3 + .13 * (k % 5));
    for (let i = 0; i < a.length - 1; i++) {
      const d = kurang(a[i + 1], a[i]), l = panjang(d);
      while (sisa < l) {
        const [rx, ry, rz] = sudutKe(d);
        duri.push([...a[i].map((v, j) => v + d[j] * sisa / l), rx, ry, rz]);
        sisa += jarak;
      }
      sisa -= l;
    }
  });
  for (let i = 0; i < duri.length; i += 480) isi.salin(`${nama}_duri${i / 480}`, DURI, bahan, duri.slice(i, i + 480));
}

/* ---------- kawat-berduri-gulung: gulungan concertina 3 m, Ø ±0,9 m ----------
   Dua ulir berlawanan arah (pola belah ketupat), tiga patok besi siku, dua kawat tarik. */
function kawatBerduriGulung() {
  const isi = lembar();
  const n = derau(5);
  const ulir = (arah, fase) => Array.from({ length: 10 * 22 + 1 }, (_, i) => {
    const t = i / 220, a = arah * t * 10 * 2 * Math.PI + fase;
    const R = .43 * (1 + .06 * n(t * 9 + fase, arah));
    const x = -1.47 + 2.94 * t + .035 * Math.sin(a * .5 + fase);
    // sedikit gepeng karena berat, bagian bawah menyentuh tanah
    return [x, R * 1.06 * Math.sin(a), Math.max(.05, .47 - R * .95 * Math.cos(a))];
  });
  kawatBerduri(isi, 'ulir', [ulir(1, 0), ulir(-1, 1.2)], KAWAT, .15);
  const tarik = z => deret(-1.55, 1.55, 17).map(x => [x, .015 * Math.sin(x * 5), z - .02 * Math.cos(x * Math.PI / 1.4 * 2) + .02]);
  kawatBerduri(isi, 'tarik', [tarik(.83), tarik(.43)], KAWAT_KARAT, .19);
  // patok besi siku, sedikit miring, ujung atas berlubang takik
  [[-1.42, 4], [0, -3], [1.42, 3]].forEach(([x, m], i) => {
    isi.tambah(`patok${i}`, `extrude2d([(0,0),(0.045,0),(0.045,0.008),(0.008,0.008),(0.008,0.045),(0,0.045)], z0=0, z1=1.12) | cut(${satu([.4, .8, 1.04].map(z => `box(0.03,0.03,0.02) | move(0.045,0,${z})`))}) | rot(${m},${m * .6},45) | move(${x},-0.03,0)`, KARAT);
  });
  return isi.L;
}

/* ---------- kawat-berduri-tiang: pagar kawat 4 m (sambungan x = ±2), tiang tengah 1,33 m sekali ----------
   Lima kawat mendatar + silang antar tiang + kawat rok ke patok pendek di depan & belakang. */
function kawatBerduriTiang() {
  const isi = lembar();
  const TX = [-1.333, 0, 1.333], T = 1.28;
  const goyangan = derau(8);
  const miring = [[.03, .02], [-.025, .03], [.02, -.03]];
  const di = (i, z) => [TX[i] + miring[i][0] * z / T, miring[i][1] * z / T, z];
  // --- tiang: dua kayu bulat runcing, satu patok ulir besi ---
  const TINGGI = [.16, .4, .66, .92, 1.17];
  [0, 2].forEach(i => {
    isi.tambah(`tiang${i}`, `${bubut([[0, 0], [.052, 0], [.05, .5], [.054, .8], [.046, T + .02], [.03, T + .08], [.012, T + .13], [0, T + .135]], 14)} | rot(${f(-der(Math.atan(miring[i][1] / T)))},${f(der(Math.atan(miring[i][0] / T)))},0) | move(${TX[i]},0,0)`, i ? KAYU_TUA : KAYU_LAPUK);
    isi.salin(`staples${i}`, 'torus(0.056,0.0045,segs=16,rings=6)', BESI, TINGGI.map(z => di(i, z)));
  });
  const ulirPatok = [[0, 0, 0]];
  let zz = .1;
  TINGGI.concat([T + .04]).forEach(z => {
    ulirPatok.push([0, 0, z - .06], ...lingkar(8, a => [.032 - .032 * Math.cos(a), .032 * Math.sin(a), 0]).map((p, k) => [p[0], p[1], z - .035 + k * .008]), [0, 0, z + .035]);
    zz = z;
  });
  isi.tambah('tiang1', `${pipa(ulirPatok, .0125, 8)} | rot(${f(-der(Math.atan(miring[1][1] / T)))},${f(der(Math.atan(miring[1][0] / T)))},0)`, KARAT);
  // --- kawat ---
  const kendur = (a, b, turun, nTitik = 9) => Array.from({ length: nTitik }, (_, k) => {
    const t = k / (nTitik - 1);
    return a.map((v, j) => v + (b[j] - v) * t + (j === 2 ? -turun * 4 * t * (1 - t) : 0) + (j === 1 ? .012 * goyangan(a[0] * 3 + t * 6, a[2] * 9) * 4 * t * (1 - t) : 0));
  });
  const mendatar = TINGGI.map((z, k) => {
    const s = .02 + .012 * (k % 3);
    const luar = z - s * .9;                       // tinggi kawat di x = ±2 sama kiri-kanan → modul nyambung
    const muka = p => [p[0], p[1] - .055, p[2]];
    return [[-2, -.055, luar], ...kendur(muka(di(0, z)), muka(di(1, z)), s), ...kendur(muka(di(1, z)), muka(di(2, z)), s).slice(1), [2, -.055, luar]];
  });
  const silangan = [0, 1].flatMap(i => [
    kendur(di(i, 1.17).map((v, j) => v + (j === 1 ? .05 : 0)), di(i + 1, .16).map((v, j) => v + (j === 1 ? .05 : 0)), .015),
    kendur(di(i, .16).map((v, j) => v + (j === 1 ? .055 : 0)), di(i + 1, 1.17).map((v, j) => v + (j === 1 ? .055 : 0)), .015)
  ]);
  // rok: dari puncak tiang ke patok pendek berselang, depan & belakang
  const patok = [-1, 1].flatMap(s => [-2, -.667, .667, 2].map((x, k) => [x, s * (.95 + .05 * (k % 2)), 0]));
  const rok = [-1, 1].flatMap(s => {
    const p = [0, 1, 2, 3].map(k => patok[(s < 0 ? 0 : 4) + k]).map(q => [q[0], q[1], .2]);
    return [0, 1, 2].flatMap(i => [kendur(di(i, 1.15), p[i], .03, 7), kendur(di(i, 1.15), p[i + 1], .03, 7)]);
  });
  const bawah = [-1, 1].map(s => [-2, -.667, .667, 2].flatMap((x, k) => {
    const y = s * (.95 + .05 * (k % 2));
    return k < 3 ? [[x, y, .2], [x + .667, s * .975, .165]] : [[x, y, .2]];
  }));
  kawatBerduri(isi, 'mendatar', mendatar, KAWAT, .17);
  kawatBerduri(isi, 'silang', silangan, KAWAT_KARAT, .19);
  kawatBerduri(isi, 'rok', [...rok, ...bawah], KAWAT, .2);
  // patok di ujung modul dipasang di sisi kiri saja (x = −2) supaya tidak ganda saat disambung
  isi.salin('patok', bubut([[0, 0], [.03, 0], [.032, .2], [.028, .25], [.012, .29], [0, .29]], 12), KAYU_TUA, patok.filter(p => p[0] < 1.9).map(p => [...p, p[1] < 0 ? -9 : 9, 0, 0]));
  return isi.L;
}

/* ============================================================ RINTANGAN TANK */

/* ---------- landak-baja: tiga balok baja profil H saling tegak lurus, tinggi ±1,2 m ---------- */
function landakBaja() {
  const isi = lembar();
  const S3 = 1 / Math.sqrt(3), P1 = 1.9, W = .14;
  const poros = [[Math.sqrt(2 / 3), 0, S3], [-1 / Math.sqrt(6), Math.SQRT1_2, S3], [-1 / Math.sqrt(6), -Math.SQRT1_2, S3]];
  const ZC = (P1 / 2 + W - W) * S3;                 // ujung bawah tiap balok tepat di tanah
  const profil = [[-.07, -.07], [.07, -.07], [.07, -.056], [.007, -.05], [.007, .05], [.07, .056], [.07, .07], [-.07, .07], [-.07, .056], [-.007, .05], [-.007, -.05], [-.07, -.056]];
  poros.forEach((Z, i) => {
    const X = poros[(i + 1) % 3], Y = silang(Z, X);
    const [rx, ry, rz] = sudutDari(X, Y, Z);
    const geser = X.map(v => v * W);                 // balok menempel sisi balok berikutnya, tidak saling tembus
    const pasang = e => `${e} | rot${P(rx, ry, rz)} | move${P(geser[0], geser[1], ZC + geser[2])}`;
    // ujung dipotong miring kasar, dua lubang baut di badan
    isi.tambah(`balok${i}`, pasang(`extrude2d(${titik(profil)}, z0=${-P1 / 2}, z1=${P1 / 2}) | cut(box(0.2,0.3,0.1) | rot(0,${[18, -14, 12][i]},0) | move(0.1,0,${P1 / 2 + .02})) | cut(cyl(0.02,0.3,segs=12,axis=x) | move(0,0,0.6)) | cut(cyl(0.02,0.3,segs=12,axis=x) | move(0,0,-0.6))`), [KARAT, M('rust', '#7a5140', .9, .1), M('rust', '#94603f', .9, .1)][i]);
    // pelat buhul + baut + las di persilangan
    isi.tambah(`buhul${i}`, pasang(`box(0.3,0.012,0.3) | bevel(vertical,0.004) | cut(box(0.2,0.1,0.2) | rot(0,45,0) | move(0.2,0,0.2)) | cut(box(0.2,0.1,0.2) | rot(0,45,0) | move(-0.2,0,-0.2)) | move(0,0.077,0)`), KARAT_TUA);
    isi.tambah(`baut${i}`, pasang(satu([[-.045, -.1], [.045, -.1], [-.045, .1], [.045, .1], [-.045, 0], [.045, 0]].map(([x, z]) => `cyl(0.014,0.022,segs=6,axis=y) | move(${x},0.09,${z})`))), KARAT_TUA);
  });
  return isi.L;
}

/* ---------- gigi-naga: tiga baris limas beton tertanam langsung di tanah (kaki 4 cm di bawah z = 0), 6,4 × 4,2 m ---------- */
function gigiNaga() {
  const isi = lembar();
  const r = acak(12), ALAS = -.03;
  // empat bentuk limas: bersudut tumpul, bergaris papan cetakan, pojoknya gompal di tempat berbeda
  const limas = v => {
    const q = acak(v * 9 + 4), H = 1;
    const irisan = [0, .245, .25, .255, .5, .505, .51, .76, .765, .77, .97, 1].map((z, k) => {
      const s = .5 - .27 * z - ([.25, .505, .765].includes(z) ? .008 : 0) - (z === 1 ? .03 : 0);
      const c = s * .2;
      return `(${f(z * H)},${titik([[s, -s + c], [s, s - c], [s - c, s], [-s + c, s], [-s, s - c], [-s, -s + c], [-s + c, -s], [s - c, -s]].map(([x, y]) => [x + goyang(q, .004), y + goyang(q, .004)]))})`;
    });
    const gompal = Array.from({ length: 4 }, (_, k) => {
      const z = [.97, .55, .2, .8][k], a = (k * 90 + 45 + v * 90) % 360, s = (.5 - .27 * z) * 1.36;
      return `${bentukBongkah(v * 5 + k, .9)} | scale${P(.1 + q() * .05, .1 + q() * .04, .09 + q() * .06)} | move${P(s * Math.cos(rad(a)), s * Math.sin(rad(a)), z)}`;
    });
    return `loft([${irisan.join(',')}],exact=true) | ${gompal.map(g => `cut(${g})`).join(' | ')} | smooth(25)`;
  };
  const letak = [[], [], [], []], kait = [];
  [[-1.3, .78, .8, 4], [0, .98, .98, 5], [1.35, 1.1, 1.2, 4]].forEach(([y, s, t, n], b) => {
    deret(-(n - 1) * .66, (n - 1) * .66, n).forEach((x, i) => {
      const p = [x + goyang(r, .03), y + goyang(r, .03), ALAS - .01];
      letak[(i * 3 + b) % 4].push([...p, 0, goyang(r, .8), ((i + b) % 4) * 90 + goyang(r, 3), s, s, t]);
      kait.push([p[0], p[1], ALAS + t - .02, 0, 0, r() * 180]);
    });
  });
  letak.forEach((l, i) => isi.salin(`gigi${i}`, limas(i), i % 2 ? BETON : M('concrete', '#9a968a', .95), l));
  isi.salin('kait_angkat', pipa(halus([[-.05, 0, 0], [-.05, 0, .05], [0, 0, .075], [.05, 0, .05], [.05, 0, 0]], 4), .011), KARAT, kait);
  const serpih = Array.from({ length: 26 }, () => [goyang(r, 3.0), goyang(r, 1.95), 0, .025 + r() * r() * .08]);
  tebarBongkah(isi, 'serpih', serpih, BETON, 5);
  tebarRumput(isi, [[-1.06, .7, 0], [-1.07, -1.2, 0, .9], [1.06, -.2, 0], [1.07, 1.6, 0, 1.1], [1.05, .72, 0, .8], [-1.06, 1.8, 0, 1.1], [-3.24, -.8, 0, 1.1], [3.24, 1.1, 0, 1.1], [.6, -2.15, 0, 1], [-2.4, 2.16, 0, 1.1]], 6);
  return isi.L;
}

/* ============================================================ KARUNG PASIR */

/* ---------- pos-karung-pasir: sarang setengah lingkaran, dinding dobel, celah tembak berpapan, tinggi ±1,2 m ----------
   Jari-jari dalam 1,2 m, terbuka di belakang (+y). Lebar ±3,2 m. */
function posKarungPasir() {
  const isi = lembar();
  const LAPIS = 9, LURUS = .55, daftar = [], r = acak(77);
  // garis tengah dinding: kaki lurus kiri → setengah lingkaran → kaki lurus kanan
  const jalur = (R, s) => {
    const busur = Math.PI * R;
    if (s < LURUS) return [-R, LURUS - s, 90];
    if (s < LURUS + busur) {
      const a = Math.PI + (s - LURUS) / R;
      return [R * Math.cos(a), R * Math.sin(a), der(a) + 90];
    }
    return [R, s - LURUS - busur, 90];
  };
  for (let k = 0; k < LAPIS; k++) {
    const z = .074 + k * T_KARUNG;
    const melintang = k % 3 === 2 && k < LAPIS - 2;       // lapis pengikat: karung melintang menembus dua baris
    if (melintang) {
      const R = 1.37, total = 2 * LURUS + Math.PI * R, n = Math.floor(total / .345);
      for (let i = 0; i < n; i++) {
        const [x, y, a] = jalur(R, (i + .5) * total / n);
        if (k >= 6 && Math.abs(x) < .36 && y < 0) continue;
        daftar.push([x, y, z, a + 90, 1.04, 1.03, 1]);
      }
      continue;
    }
    [1.21 + k * .004, 1.53 - k * .008].forEach((R, b) => {
      const total = 2 * LURUS + Math.PI * R, n = Math.round(total / .515), l = total / n;
      const geser = (k + b) % 2 ? .5 : 0;
      for (let i = 0; i < n + (geser ? 1 : 0); i++) {
        let s = (i + .5 - geser) * l, sx = l / .545;
        if (geser && (i === 0 || i === n)) {                 // ujung: karung separuh
          s = i ? total - l * .25 : l * .25;
          sx *= .52;
        }
        const [x, y, a] = jalur(R, s);
        if ((k === 6 || k === 5) && Math.abs(x) < .34 && y < 0 && k > 5) continue;
        if (k === 7 && Math.abs(x) < .3 && y < 0) continue;
        daftar.push([x, y, z, a, sx, 1, 1]);
      }
    });
  }
  // bibir atas tidak rata: beberapa karung tambahan di kiri-kanan, satu melorot
  daftar.push([-1.3, .1, .074 + 9 * T_KARUNG, 86], [1.32, -.25, .074 + 9 * T_KARUNG, 80], [-1.12, -.72, .074 + 9 * T_KARUNG, 128], [1.1, -.78, .074 + 9 * T_KARUNG, 52]);
  daftar.push([1.95, .35, .07, 25], [2.02, .02, .07, -50], [1.93, .2, .19, 70, 1, 1, 1, 0, 6], [-1.92, .5, .07, 100]);
  pasangKarung(isi, daftar, 8);
  // papan penahan atas & bawah celah tembak
  const ZC = .074 + 5.5 * T_KARUNG;
  isi.tambah('celah_papan', `${kotak(1.05, .4, .035, 0, -1.36, ZC + .018, .006)} | add(${kotak(1.15, .42, .04, 0, -1.36, .074 + 7.5 * T_KARUNG - .012, .006)})`, KAYU_TUA);
  isi.tambah('celah_tiang', satu([-1, 1].flatMap(s => [-1.24, -1.5].map(y => kotak(.06, .06, 1.96 * T_KARUNG, s * .31, y, .074 + 6.47 * T_KARUNG, .005)))), KAYU);
  // lantai papan + kotak peluru + selongsong berserakan
  isi.salin('lantai', bentukPapan(1.5, .165, .03), KAYU_LAPUK, deret(-.72, .5, 8).map((y, i) => [goyang(r, .03), y, .05, 0, 0, goyang(r, 1.2), i === 0 ? .92 : 1, 1, 1]));
  isi.tambah('lantai_rel', satu([-.55, .55].map(x => kotak(.07, 1.3, .035, x, -.1, .018))), KAYU_BASAH);
  isi.tambah('kotak', `${kotak(.17, .32, .2, -.62, -.42, .165, .01, [0, 0, 18])} | add(${kotak(.18, .33, .025, -.62, -.42, .27, .006, [0, 0, 18])})`, HIJAU);
  isi.tambah('kotak_kait', `${kotak(.03, .012, .07, -.62, -.42, .235, .002)} | rot(0,0,0) | move(0.05,-0.163,0) | add(${pipa(halus([[-.64, -.47, .283], [-.64, -.47, .31], [-.6, -.37, .31], [-.6, -.37, .283]], 4), .006)})`, BESI);
  isi.salin('selongsong', 'cyl(0.0075,0.06,segs=10,axis=x)', KUNINGAN, Array.from({ length: 18 }, () => [goyang(r, .5), -.55 + goyang(r, .32), .073, 0, 0, r() * 360]));
  return isi.L;
}

/* ---------- tembok-karung-lurus: modul 3 m, tinggi ±1,2 m, tebal dua karung; sambungan x = ±1,5 ---------- */
function tembokKarungLurus() {
  const isi = lembar();
  const LAPIS = 9, daftar = [];
  for (let k = 0; k < LAPIS; k++) {
    const z = .074 + k * T_KARUNG;
    if (k % 3 === 1) {                                       // lapis pengikat melintang
      deret(-1.5 + .1667, 1.5 - .1667, 9).forEach(x => daftar.push([x, 0, z, 90, 1.07, 1.07, 1.04]));
      continue;
    }
    [-1, 1].forEach(s => {
      const y = s * (.165 - k * .005);                       // dinding sedikit menyempit ke atas
      if ((k + (s > 0 ? 1 : 0)) % 2) {
        deret(-1.0, 1.0, 5).forEach(x => daftar.push([x, y, z, 0, .93, 1, 1]));
        [-1.375, 1.375].forEach(x => daftar.push([x, y, z, 0, .46, 1, .97]));
      } else {
        deret(-1.25, 1.25, 6).forEach(x => daftar.push([x, y, z, 0, .93, 1, 1]));
      }
    });
  }
  // beberapa karung di puncak supaya garis atas tidak lurus
  daftar.push([-.95, 0, .074 + 9 * T_KARUNG, 4], [-.4, .02, .074 + 9 * T_KARUNG, -6], [.85, -.03, .074 + 9 * T_KARUNG, 84]);
  pasangKarung(isi, daftar, 19);
  return isi.L;
}

/* ---------- kawah-ledakan: bibir tanah bergerigi Ø ±4 m, cekungan hangus, bongkah terlontar ----------
   Seluruhnya di z ≥ 0: bibir naik 0,3–0,6 m, dasar cekungan z ±0,03. Landai, bisa diinjak. */
function kawahLedakan() {
  const isi = lembar();
  const rata = derau(37, 1);
  const luar = a => 2.15 + .24 * rata(Math.cos(a) * 1.2 + 4, Math.sin(a) * 1.2) + .07 * rata(Math.cos(a) * 2.4, Math.sin(a) * 2.4 + 8);
  const bibir = a => 1.2 + .13 * rata(Math.cos(a) * 1.1, Math.sin(a) * 1.1 + 2) + .03 * rata(Math.cos(a) * 2.2, Math.sin(a) * 2.2);
  const puncak = a => .44 + .15 * rata(Math.cos(a) * 1.2 + 6, Math.sin(a) * 1.2) + .06 * rata(Math.cos(a) * 2.3 + 1, Math.sin(a) * 2.3);
  const tinggi = (x, y) => {
    const d = Math.hypot(x, y), a = Math.atan2(y, x), rb = bibir(a), rl = luar(a), h = puncak(a);
    const kasar = .06 * rata(x * 1.7, y * 1.7) + .022 * rata(x * 3.4 + 3, y * 3.4);
    if (d < rb) {
      const t = d / rb;
      return .03 + (h - .03) * (.75 * mulus(.08, 1, t) + .25 * t * t * (2 - t)) + kasar * mulus(.15, .6, t);     // puncak bibir membulat
    }
    const t = jepit((d - rb) / (rl - rb), 0, 1);
    return .004 + h * (1 - mulus(0, 1, Math.pow(t, .8))) + kasar * (1 - t);
  };
  isi.tambah('tanah', gundukan(luar, 88, 26, tinggi, .85), TANAH);
  // lapisan hangus menempel di dalam cekungan, tepinya masuk ke bawah tanah
  const tepiHangus = a => bibir(a) * (.84 + .16 * rata(Math.cos(a) * 3.4 + 2, Math.sin(a) * 3.4));
  isi.tambah('hangus', gundukan(tepiHangus, 60, 13, (x, y) => {
    const t = Math.hypot(x, y) / tepiHangus(Math.atan2(y, x));
    return tinggi(x, y) + .012 - .05 * mulus(.86, 1, t);
  }), TANAH_HANGUS);
  // bongkah: besar di bibir, kecil menyebar keluar
  const r = acak(41), besar = [], kecil = [];
  for (let i = 0; i < 46; i++) {
    const a = r() * 6.283, d = bibir(a) + goyang(r, .3) + r() * .2;
    besar.push([d * Math.cos(a), d * Math.sin(a), tinggi(d * Math.cos(a), d * Math.sin(a)) + .01, .05 + r() * r() * .13]);
  }
  for (let i = 0; i < 80; i++) {
    const a = r() * 6.283, d = .3 + r() * 2.1, x = d * Math.cos(a), y = d * Math.sin(a);
    kecil.push([x, y, Math.max(.006, tinggi(x, y)) + .004, .018 + r() * .035]);
  }
  tebarBongkah(isi, 'bongkah', besar, TANAH_TUA, 9);
  tebarBongkah(isi, 'butir', kecil, TANAH, 11);
  // akar/kayu patah mencuat + pecahan baja
  isi.tambah('kayu_patah', satu([[[-.95, .7, .3], [-1.3, .95, .72], .035], [[1.0, .55, .32], [1.2, .85, .62], .028], [[.55, -1.05, .3], [.8, -1.15, .58], .024]].map(([a, b, t]) => batang(a, b, l => `cone(${t},${f(t * .45)},${f(l)},segs=7)`))), KAYU_BASAH);
  isi.tambah('serpihan', satu([[-.3, -.5, 20], [.5, .3, 75], [.1, .75, 140], [-.8, -.2, 200]].map(([x, y, a], i) => `extrude2d([(0,0),(0.12,0.02),(0.15,0.08),(0.06,0.1),(0.02,0.06)], z0=0, z1=0.012) | rot(${15 + i * 9},${-12 + i * 5},${a}) | move${P(x, y, tinggi(x, y) + .025)}`)), KARAT_TUA);
  return isi.L;
}

/* ============================================================ POS & BANGUNAN */

// dinding papan tegak di bidang x (muka menghadap −y), bisa berlubang: lubang = [[x0, z0, x1, z1], …]
function dindingPapan(w, z0, z1, lubang = [], lebar = .15) {
  const n = Math.round(w / lebar), l = w / n, hasil = [];
  for (let i = 0; i < n; i++) {
    const a = -w / 2 + i * l, b = a + l;
    // papan yang kena pinggir lubang dibelah dulu, supaya lubang pas dengan kusen
    const belah = [a, ...lubang.flatMap(q => [q[0], q[2]]).filter(x => x > a + .012 && x < b - .012).sort((p, q) => p - q), b];
    for (let k = 0; k < belah.length - 1; k++) {
      const [c, d] = [belah[k], belah[k + 1]], m = (c + d) / 2;
      let ruas = [[z0, z1]];
      lubang.forEach(([x0, y0, x1, y1]) => {
        if (m > x0 && m < x1) ruas = ruas.flatMap(([p, q]) => [[p, Math.min(q, y0)], [Math.max(p, y1), q]].filter(([e, g]) => g - e > .03));
      });
      ruas.forEach(([p, q]) => hasil.push([m, (p + q) / 2, d - c - .006, q - p]));
    }
  }
  return hasil;                                      // [x tengah, z tengah, lebar, tinggi]
}

// atap limas dari papan: 4 sisi, tiap sisi bilah dari cucuran ke jurai + lis jurai + tutup puncak
function atapLimas(isi, nama, W, naik, z0, bilah = 11) {
  const l = Math.hypot(W, naik), miring = der(Math.atan2(naik, W));
  const lebar = 2 * W / bilah;
  for (const genap of [0, 1]) {
    const papan = [];
    for (let i = genap; i < bilah; i += 2) {
      const a = -W + i * lebar + .003, b = a + lebar - .006;
      const t = x => Math.max(.02, l * (1 - Math.abs(x) / W));
      const p = a < 0 && b > 0 ? [[a, -.0], [b, 0], [b, t(b)], [0, l], [a, t(a)]] : [[a, 0], [b, 0], [b, t(b)], [a, t(a)]];
      papan.push(`extrude2d(${titik(p)}, z0=${genap * .012}, z1=${.022 + genap * .012})`);
    }
    isi.salin(`${nama}_papan${genap}`, `${satu(papan)} | rot(${f(miring)},0,0) | move(0,${-W},0)`, genap ? M('wood', '#74644d', .9) : KAYU_LAPUK, [0, 90, 180, 270].map(a => [0, 0, z0, 0, 0, a]));
  }
  isi.tambah(`${nama}_jurai`, satu([[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([a, b]) => batangKotak([a * W * 1.01, b * W * 1.01, z0 + .035], [0, 0, z0 + naik + .045], .07, .04))), KAYU_TUA);
  isi.tambah(`${nama}_puncak`, `cone(0.13,0.02,0.16,segs=12) | move(0,0,${f(z0 + naik + .08)}) | add(${bulat(.035, .035, .04, 0, 0, z0 + naik + .19, 14)})`, GELAP);
}

/* ---------- pos-penjagaan-portal: gardu kayu + palang jalan ----------
   Gardu 1,3 × 1,3 m tinggi ±2,9 m di x = −2,3; palang 4,9 m menutup jalan x −0,3 … 3,3 pada z = 1,05. */
function posPenjagaanPortal() {
  const isi = lembar();
  const X = -2.3, W = 1.3, T = 2.15, D0 = .12;
  const diGardu = (sisi, [x, z, l, t]) => {            // sisi 0 depan, 1 kanan, 2 belakang, 3 kiri
    const a = sisi * 90, c = Math.round(Math.cos(rad(a))), s = Math.round(Math.sin(rad(a)));
    const y = -W / 2;
    return [X + x * c - y * s, x * s + y * c, z, 0, 0, a, l, 1, t];
  };
  // --- lantai panggung + tiang sudut + dinding papan ---
  isi.tambah('alas', `${kotak(1.5, 1.5, .08, X, 0, .08, .01)} | add(${kotak(.1, 1.44, .06, X - .6, 0, .03)}) | add(${kotak(.1, 1.44, .06, X + .6, 0, .03)}) | add(${kotak(.7, .28, .06, X + .2, -.88, .03, .008)})`, KAYU_TUA);
  isi.tambah('tiang_sudut', satu([-1, 1].flatMap(a => [-1, 1].map(b => kotak(.085, .085, T, X + a * (W / 2 - .02), b * (W / 2 - .02), D0 + T / 2, .008)))), KAYU_TUA);
  const jendela = [-.36, 1.15, .36, 1.85], pintu = [-.3, 0, .46, 2.02];
  const papan = [[0, [pintu]], [1, [jendela]], [2, [[-.3, 1.25, .3, 1.8]]], [3, [jendela]]].flatMap(([s, lubang]) => dindingPapan(W - .08, D0, D0 + T, lubang).map((p, i) => [diGardu(s, p), i, s]));
  const bentukTegak = 'box(1,0.026,1) | bevel(sharp,0.003)';
  isi.salin('dinding_a', bentukTegak, HIJAU_KAYU, papan.filter(([, i, s]) => (i + s) % 3).map(([p]) => p));
  isi.salin('dinding_b', bentukTegak, M('wood', '#6a7257', .9), papan.filter(([, i, s]) => (i + s) % 3 === 0).map(([p]) => p));
  // kusen jendela, munting, kaca
  [[1, .72, .7, 1.5], [3, .72, .7, 1.5], [2, .6, .55, 1.525]].forEach(([s, w, h, z]) => {
    const dorong = e => `${e} | move(0,${-W / 2},0) | rot(0,0,${s * 90}) | move(${X},0,0)`;
    isi.tambah(`kusen${s}`, dorong(satu([kotak(w + .12, .07, .06, 0, -.01, z + h / 2 + .02, .006), kotak(w + .18, .12, .05, 0, -.03, z - h / 2 - .02, .006), kotak(.06, .07, h, -w / 2 - .02, -.01, z, .005), kotak(.06, .07, h, w / 2 + .02, -.01, z, .005), kotak(.028, .035, h, 0, .01, z), kotak(w, .035, .028, 0, .01, z)])), KAYU_MUDA);
    isi.tambah(`kaca${s}`, dorong(kotak(w, .008, h, 0, .02, z)), KACA_BENING);
  });
  // pintu terbuka ke luar, engsel kiri; perabotnya di berkas pos-penjagaan-portal-dalam
  isi.tambah('kusen_pintu', satu([kotak(.06, .08, 2.02, X - .32, -W / 2 - .01, D0 + 1.0, .005), kotak(.06, .08, 2.02, X + .48, -W / 2 - .01, D0 + 1.0, .005), kotak(.9, .08, .07, X + .08, -W / 2 - .01, D0 + 1.94, .006)]), KAYU_MUDA);
  const daun = e => `${e} | rot(0,0,-112) | move(${X - .31},${-W / 2 - .05},0)`;
  isi.tambah('r_pintu_daun', daun(satu(deret(.075, .665, 5).map(x => kotak(.142, .026, 1.86, x, 0, D0 + .97, .003)))), HIJAU_KAYU);
  isi.tambah('r_pintu_palang', daun(satu([kotak(.72, .02, .1, .37, .022, D0 + .3, .004), kotak(.72, .02, .1, .37, .022, D0 + 1.6, .004), batangKotak([.08, .022, D0 + .36], [.66, .022, D0 + 1.54], .018, .09)])), KAYU_MUDA);
  isi.tambah('r_pintu_gagang', daun(`${tabung(.02, .05, .66, -.035, D0 + .98, 'y', 14)} | add(${bulat(.028, .02, .028, .66, -.068, D0 + .98, 14)})`), KUNINGAN);
  // atap limas menjorok + cerobong kompor + lampu di atas pintu
  isi.tambah('ring_atap', satu([-1, 1].flatMap(s => [kotak(W + .12, .08, .1, X, s * (W / 2), D0 + T + .02, .006), kotak(.08, W + .12, .1, X + s * (W / 2), 0, D0 + T + .02, .006)])), KAYU_TUA);
  const atap = lembar();
  atapLimas(atap, 'r_bukaa_atap', .92, .52, 0, 9);
  isi.L.push(...atap.L.map(b => geserBaris(b, X, 0, D0 + T + .0)));
  isi.tambah('r_bukaa_cerobong', `${tabung(.055, .78, X - .4, .4, D0 + T + .46, 'z', 18)} | add(cone(0.12,0.02,0.09,segs=18) | move(${X - .4},0.4,${f(D0 + T + .88)})) | add(${tabung(.075, .03, X - .4, .4, D0 + T + .6, 'z', 18)})`, GELAP);
  isi.tambah('lampu_tudung', `${pipa(halus([[X + .08, -.66, 2.3], [X + .08, -.8, 2.36], [X + .08, -.9, 2.33], [X + .08, -.92, 2.27]], 4), .012)} | add(cone(0.12,0.03,0.08,segs=20) | move(${X + .08},-0.92,2.24))`, GELAP);
  isi.tambah('lampu', bulat(.045, .045, .05, X + .08, -.92, 2.19, 16), M('skyglass', '#ffd79a', .3));

  // --- palang: r_palang berputar di sumbu y pada (−0,55; −0,35; 1,05), putaran diam = mendatar ---
  const PX = -.55, PY = -.35, PZ = 1.05, UJUNG = 3.6;
  isi.tambah('tiang_palang', `${kotak(.07, .22, 1.2, PX, PY - .12, .6, .008)} | add(${kotak(.07, .22, 1.2, PX, PY + .12, .6, .008)}) | add(${kotak(.42, .46, .1, PX, PY, .05, .012)}) | add(${kotak(.05, .18, .1, PX + .06, PY, .12, .006)})`, GELAP);
  isi.tambah('baut_palang', satu([-1, 1].flatMap(s => [-1, 1].map(t => tabung(.018, .03, PX + s * .16, PY + t * .18, .11, 'z', 6)))), BAJA);
  isi.tambah('r_palang_poros', `${tabung(.032, .54, PX, PY, PZ, 'y', 18)} | add(${tabung(.05, .02, PX, PY - .26, PZ, 'y', 18)}) | add(${tabung(.05, .02, PX, PY + .26, PZ, 'y', 18)})`, BAJA);
  const n = 11, l = (UJUNG - (PX - .75)) / n;
  const ruasPalang = i => `cyl(${f(.055 - i * .0014)},${f(l + .0)},segs=20,axis=x) | move(${f(PX - .75 + l * (i + .5))},${PY},${PZ})`;
  isi.tambah('r_palang_putih', satu(Array.from({ length: n }, (_, i) => i).filter(i => i % 2 === 0).map(ruasPalang)), PUTIH);
  isi.tambah('r_palang_merah', satu(Array.from({ length: n }, (_, i) => i).filter(i => i % 2).map(ruasPalang)), MERAH);
  isi.tambah('r_palang_pemberat', `${kotak(.3, .24, .34, PX - .68, PY, PZ - .1, .02)} | add(${kotak(.05, .27, .4, PX - .68, PY, PZ - .09, .006)})`, BESI_COR);
  isi.tambah('r_palang_cincin', cincin(.03, .007, UJUNG - .06, PY, PZ - .06, [90, 0, 0], 16, 6), BESI);
  // tiang sangga berbentuk garpu di ujung jauh
  isi.tambah('sangga', `${kotak(.1, .1, .92, UJUNG - .22, PY, .46, .01)} | add(${kotak(.4, .4, .08, UJUNG - .22, PY, .04, .012)}) | add(${satu([-1, 1].map(s => batangKotak([UJUNG - .22, PY + s * .02, .88], [UJUNG - .22, PY + s * .11, 1.16], .06, .035)))})`, KAYU_TUA);
  // tali pengunci palang: dililit di tiang sangga (diam), ujungnya terjuntai lurus ke bawah
  isi.tambah('tali_palang', `${satu([.6, .632, .664].map((z, i) => `box(0.13,0.13,0.03) | bevel(vertical,0.02) | rot(0,${i - 1},0) | move(${f(UJUNG - .22)},${PY},${z})`))} | add(${pipa(halus([[UJUNG - .16, PY - .06, .65], [UJUNG - .14, PY - .085, .6], [UJUNG - .14, PY - .085, .4], [UJUNG - .135, PY - .09, .26]], 4), .011, 7)}) | add(${bulat(.022, .022, .028, UJUNG - .135, PY - .09, .25, 10)})`, TALI);
  // beberapa karung menahan tiang palang
  pasangKarung(isi, [[PX - .02, PY - .42, .07, 5], [PX + .34, PY - .12, .07, 82], [PX + .02, PY + .42, .07, -4], [PX + .06, PY - .4, .2, -8], [UJUNG - .22, PY - .33, .07, 3], [UJUNG - .2, PY + .33, .07, -5]], 25);
  return isi.L;
}
const HIJAU_KAYU = M('wood', '#5c654b', .9);
// geser satu baris Sculta hasil lembar lain (tambah atau salin) sejauh x, y, z
function geserBaris(baris, x, y, z) {
  if (/^_/.test(baris)) return baris;
  const m = baris.match(/^inst\((\w+), at=\[(.*?)\], rot=/);
  if (m) {
    const at = [...m[2].matchAll(/\(([^)]*)\)/g)].map(q => q[1].split(',').map(Number)).map(p => P(p[0] + x, p[1] + y, p[2] + z)).join(',');
    return baris.replace(m[2], at);
  }
  return baris.replace(/ \| mat\((?!.* \| mat\()/, ` | move${P(x, y, z)} | mat(`);
}

/* ---------- menara-jaga-kayu: tinggi ±6,3 m, lantai jaga z = 3,8 m, tangga di belakang ---------- */
function menaraJagaKayu() {
  const isi = lembar();
  const ZL = 3.8, B = 1.32, A = 1.02;                 // setengah jarak kaki di tanah dan di lantai
  const sudut = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  const kaki = ([a, b], z) => {
    const s = B + (A - B) * z / ZL;
    return [a * s, b * s, z];
  };
  // --- empat kaki kayu gelondong + umpak ---
  sudut.forEach((s, i) => isi.tambah(`kaki${i}`, batang(kaki(s, .02), kaki(s, ZL + .1), l => `cone(0.105,0.085,${f(l)},segs=14)`), i % 2 ? KAYU : KAYU_TUA));
  isi.tambah('umpak', satu(sudut.map(s => `cone(0.24,0.18,0.14,segs=14) | move${P(kaki(s, 0)[0], kaki(s, 0)[1], .07)}`)), BETON);
  // --- gelang datar + silang tiap sisi, dua tingkat ---
  const datar = [], silang2 = [], baut = [];
  sudut.forEach((s, i) => {
    const t = sudut[(i + 1) % 4], n = [(s[0] + t[0]) / 2, (s[1] + t[1]) / 2];
    const luar = (p, k) => [p[0] + n[0] * k, p[1] + n[1] * k, p[2]];
    [.55, 2.1, 3.55].forEach(z => {
      datar.push(batangBulat(luar(kaki(s, z), .07), luar(kaki(t, z), .07), .055, 12));
      baut.push(luar(kaki(s, z), .135), luar(kaki(t, z), .135));
    });
    [[.62, 2.03], [2.17, 3.48]].forEach(([z0, z1]) => {
      silang2.push(batangKotak(luar(kaki(s, z0), .11), luar(kaki(t, z1), .11), .035, .1));
      silang2.push(batangKotak(luar(kaki(t, z0), .148), luar(kaki(s, z1), .148), .035, .1));
    });
  });
  isi.tambah('datar', satu(datar), KAYU);
  isi.tambah('silang', satu(silang2), KAYU_LAPUK);
  isi.salin('baut', 'sphere(0.022,segs=8,rings=6)', BESI, baut);

  // --- lantai: balok bawah + papan penuh; naiknya lewat gerbang di pagar belakang kanan ---
  const S = 1.4;
  isi.tambah('balok_lantai', satu([...[-1.0, -.33, .33, 1.0].map(x => kotak(.09, 2 * S, .13, x, 0, ZL - .02, .008)), ...[-1, 1].map(s => kotak(2 * S, .1, .14, 0, s * A, ZL - .15, .008))]), KAYU_TUA);
  isi.salin('papan_lantai', bentukPapan(1, .165, .035), KAYU_LAPUK, deret(-S + .083, S - .083, 16).map((y, i) => [0, y, ZL + .062, 0, 0, i % 2 ? .3 : -.3, 2 * S, 1, 1]));
  const Z0 = ZL + .08;

  // --- pagar: tiang, dinding papan setinggi dada bercelah, rel atas; belakang ada bukaan tangga ---
  const TA = 5.55;
  isi.tambah('tiang_atap', satu(sudut.map(([a, b]) => kotak(.11, .11, TA - Z0 + .05, a * (S - .1), b * (S - .1), (TA + Z0) / 2, .01))), KAYU_TUA);
  isi.tambah('siku_atap', satu(sudut.flatMap(([a, b]) => [batangKotak([a * (S - .1), b * (S - .1), TA - .45], [a * (S - .5), b * (S - .1), TA - .04], .06, .05), batangKotak([a * (S - .1), b * (S - .1), TA - .45], [a * (S - .1), b * (S - .5), TA - .04], .06, .05)])), KAYU);
  const papan = [];
  [0, 90, 180, 270].forEach((sisi) => {
    const c = Math.cos(rad(sisi)), s = Math.sin(rad(sisi));
    [.17, .37, .57, .77].forEach((z, k) => {
      let ruas = [[-S + .02, S - .02]];
      if (sisi === 180) ruas = [[-S + .02, -1.16], [-.5, S - .02]];      // bukaan tangga
      ruas.forEach(([p, q]) => {
        const x = (p + q) / 2, y = -(S - .03);
        papan.push([x * c - y * s, x * s + y * c, Z0 + z, 0, 0, sisi + (k % 2 ? .4 : -.4), q - p, 1, 1]);
      });
    });
  });
  isi.salin('pagar_a', bentukPapan(1, .028, .165), KAYU_LAPUK, papan.filter((_, i) => i % 3));
  isi.salin('pagar_b', bentukPapan(1, .028, .165), KAYU, papan.filter((_, i) => i % 3 === 0));
  isi.tambah('pagar_atas', satu([kotak(2 * S + .06, .13, .045, 0, -S + .04, Z0 + .9, .008), kotak(.13, 2 * S + .06, .045, -S + .04, 0, Z0 + .9, .008), kotak(.13, 2 * S + .06, .045, S - .04, 0, Z0 + .9, .008), kotak(1.88, .13, .045, -.44, S - .04, Z0 + .9, .008)]), KAYU_TUA);
  isi.tambah('tiang_bukaan', satu([.5, 1.16].map(x => kotak(.08, .08, .92, x, S - .05, Z0 + .45, .006))), KAYU_TUA);

  // gerbang kecil di mulut tangga: r_gerbang, engsel kiri (x 0,54; y 1,35), diam = terbuka ke dalam
  const gerbang = e => `${e} | rot(0,0,-78) | move(0.55,${S - .06},${f(Z0)})`;
  isi.tambah('r_gerbang_papan', gerbang(satu([.2, .45, .72].map(z => kotak(.56, .024, .12, .3, 0, z, .004)))), KAYU_LAPUK);
  isi.tambah('r_gerbang_rangka', gerbang(`${satu([.07, .53].map(x => kotak(.05, .03, .74, x, -.024, .46, .004)))} | add(${batangKotak([.09, -.024, .16], [.51, -.024, .76], .022, .045)})`), KAYU_TUA);
  isi.tambah('r_gerbang_kait', gerbang(`${satu([.2, .72].map(z => tabung(.014, .09, 0, 0, z, 'z', 10)))} | add(${pipa(halus([[.55, .015, .5], [.6, .02, .5], [.61, .02, .46]], 3), .006, 6)})`), BESI);
  isi.salin('ambang_tangga', kotak(.66, .1, .045, 0, 0, 0, .006), KAYU, [[.83, S + .02, Z0 - .005]]);

  // --- atap limas papan + ring balok ---
  isi.tambah('ring_atap', satu([-1, 1].flatMap(s => [kotak(2 * S + .1, .1, .12, 0, s * (S - .1), TA + .03, .008), kotak(.1, 2 * S + .1, .12, s * (S - .1), 0, TA + .03, .008)])), KAYU_TUA);
  atapLimas(isi, 'r_bukaa_atap', S + .32, .78, TA + .02, 13);

  // --- tangga kayu bersandar di belakang ---
  const naik = [[.83, 2.15, .02], [.83, S + .1, Z0 + .95]];
  const diTangga = (k, x) => [naik[0][0] + x, naik[0][1] + (naik[1][1] - naik[0][1]) * k, naik[0][2] + (naik[1][2] - naik[0][2]) * k];
  isi.tambah('tangga_ibu', satu([-.25, .25].map(x => batangKotak(diTangga(0, x), diTangga(1.05, x), .05, .09, .008))), KAYU);
  isi.salin('tangga_anak', 'cyl(0.022,0.52,segs=10,axis=x)', KAYU_MUDA, deret(.055, .93, 15).map(k => diTangga(k, 0)));

  // --- perlengkapan lantai: lampu sorot kecil di pagar depan, lonceng, karung di sudut ---
  const lampu = e => `${e} | rot(14,0,-18) | move(-0.62,${-S + .02},${f(Z0 + 1.16)})`;
  isi.tambah('sorot_badan', lampu(`${bubut([[0, .17], [.07, .16], [.13, .1], [.155, .02], [.16, -.06], [.17, -.065], [.17, -.09], [.15, -.09], [.145, .0], [0, .05]], 28)} | rot(-90,0,0)`), HIJAU_TUA);
  isi.tambah('sorot_kaca', lampu('cyl(0.15,0.012,segs=28,axis=y) | move(0,-0.075,0)'), M('skyglass', '#e9e4cc', .25));
  isi.tambah('sorot_kaki', `${tabung(.02, .16, -.62, -S + .04, Z0 + .98, 'z', 12)} | add(${pipa(halus([[-.8, -S + .06, Z0 + 1.16], [-.79, -S + .05, Z0 + 1.05], [-.62, -S + .04, Z0 + 1.0], [-.45, -S - .0, Z0 + 1.05], [-.44, -S - .02, Z0 + 1.16]], 4), .012)})`, BESI);
  isi.tambah('lonceng', `${bubut([[0, .0], [.075, 0], [.062, .03], [.05, .09], [.035, .115], [0, .125]], 22)} | move(1.0,-0.85,5.22)`, KUNINGAN);
  isi.tambah('lonceng_gantung', `${tabung(.007, .24, 1.0, -.85, 5.45, 'z', 8)} | add(${bulat(.016, .016, .02, 1.0, -.85, 5.21, 10)}) | add(${kotak(.05, .62, .05, 1.0, -1.05, TA, .006)})`, BESI);
  pasangKarung(isi, [[-1.0, -1.06, Z0 + .07, 4], [-.46, -1.08, Z0 + .07, -3], [.1, -1.07, Z0 + .07, 2], [-.74, -1.07, Z0 + .2, 0], [-.2, -1.06, Z0 + .2, 5]], 44);
  return isi.L;
}

/* ---------- bunker-beton-kecil: pillbox segi delapan 4,8 × 4,4 m, tinggi ±2,6 m ----------
   Tiga celah tembak bertangga (depan, serong kiri, serong kanan), pintu baja di belakang, atap tebal membulat.
   Dinding setebal 0,46 m, ruang dalam 3,8 × 3,3 m (empat orang + ranjang 1,95 m), lantai z 0,07, langit-langit z 2,09. Atap + isinya = r_bukaa. */
const BUNKER = {
  luar: [[-1.25, -1.95], [1.25, -1.95], [2.35, -.85], [2.35, 1.6], [1.65, 2.3], [-1.65, 2.3], [-2.35, 1.6], [-2.35, -.85]],
  // denah digeser ke dalam sejauh d dengan tebal rata (berlawanan jarum jam)
  dalam: d => {
    const p = BUNKER.luar, sisi = p.map(([x, y], i) => {
      const [u, v] = p[(i + 1) % p.length], l = Math.hypot(u - x, v - y), n = [(v - y) / l, -(u - x) / l];
      return [...n, n[0] * x + n[1] * y - d];
    });
    return p.map((_, i) => {
      const [a, b, c] = sisi[(i + p.length - 1) % p.length], [e, g, h] = sisi[i], det = a * g - b * e;
      return [(c * g - b * h) / det, (a * h - c * e) / det];
    });
  }
};
function bunkerBetonKecil() {
  const isi = lembar();
  const { luar, dalam } = BUNKER;
  const kecil = (p, k) => p.map(([x, y]) => {
    const l = Math.hypot(x, y);
    return [x * (1 - k / l), y * (1 - k / l)];
  });
  const T = 2.1, NAIK = T - 1.95;             // NAIK: atap ikut naik setinggi tambahan dinding

  // --- dinding: lima lapis cor dengan garis cetakan halus, rongga dalam, celah, pintu ---
  const lapis = deret(0, T, 6).slice(0, 5).map((z, i) => `extrude2d(${titik(kecil(luar, [.0, .012, .003, .014, .005][i]))}, z0=${f(z)}, z1=${f(z + T / 5 + .001)})`);
  const rongga = `extrude2d(${titik(dalam(.46))}, z0=0.06, z1=${T + 1})`;
  // celah tembak bertangga: makin ke luar makin lebar
  const celah = (sudut, jarak) => satu([[.5, .16, .9], [.78, .26, .42], [1.06, .38, .2]].map(([w, h, d], i) => `box(${w},${d},${h}) | move(0,${f(-[.0, .02, .0][i] - jarak + [.3, .19, .08][i])},1.28)`)) + ` | rot(0,0,${sudut})`;
  const muka = [[0, 1.95], [45, 2.263], [-45, 2.263]];
  const pintu = `box(0.92,1.4,1.87) | move(0.35,2.2,1.005)`;
  const gompal = [[1.82, -1.42, 1.72, .28, 1], [-2.37, -.3, .5, .2, 2], [2.37, .55, 1.5, .17, 3], [-1.2, -1.97, .75, .2, 4], [.55, -1.98, .5, .13, 5], [-1.95, 2.0, 1.2, .2, 6], [2.36, -.5, .35, .16, 2]];
  const peluru = [[-.85, -1.94, 1.6], [-.7, -1.94, 1.05], [.72, -1.94, 1.55], [.9, -1.94, 1.0], [.2, -1.94, .82], [-.35, -1.94, .55], [-.2, -1.94, 1.72]];
  isi.tambah('dinding', `${satu(lapis)} | cut(${rongga}) | ${muka.map(([a, d]) => `cut(${celah(a, d)})`).join(' | ')} | cut(${pintu}) | ${gompal.map(([x, y, z, s, v]) => `cut(${bentukBongkah(v + 30, .9)} | scale(${s},${s},${s}) | move${P(x, y, z)})`).join(' | ')} | ${peluru.map(([x, y, z], i) => `cut(sphere(${.035 + (i % 3) * .012},segs=10) | move${P(x, y, z)})`).join(' | ')} | smooth(28)`, BETON);
  isi.tambah('lantai', `extrude2d(${titik(dalam(.4))}, z0=0, z1=0.07)`, BETON_TUA);
  // tulangan besi mencuat di gompalan besar
  isi.tambah('tulangan', satu([pipa(halus([[1.7, -1.2, 1.62], [1.82, -1.42, 1.66], [1.98, -1.5, 1.8]], 4), .012), pipa(halus([[1.62, -1.32, 1.8], [1.76, -1.5, 1.78], [1.8, -1.68, 1.7]], 4), .012), pipa(halus([[1.92, -1.15, 1.75], [1.98, -1.32, 1.74], [2.15, -1.36, 1.68]], 4), .012), pipa(halus([[-2.2, -.32, .52], [-2.36, -.28, .5], [-2.44, -.2, .56]], 4), .011)]), KARAT);

  // --- atap: pelat tebal menjorok, tepi dibulatkan bertahap, kubah landai ---
  const tepi = (k, z) => `(${f(z)},${titik(kecil(luar, k))})`;
  isi.tambah('r_bukaa_pelat', `loft([${[tepi(-.16, 1.94), tepi(-.2, 1.98), tepi(-.2, 2.2), tepi(-.17, 2.28), tepi(-.08, 2.35), tepi(.12, 2.4), tepi(.6, 2.45), tepi(1.2, 2.47)].join(',')}],exact=true) | cut(${bentukBongkah(41, .8)} | scale(0.3,0.26,0.2) | move(-1.5,-1.95,2.34)) | cut(${bentukBongkah(42, .8)} | scale(0.22,0.3,0.2) | move(2.5,0.6,2.3)) | cut(${bentukBongkah(43, .8)} | scale(0.2,0.2,0.16) | move(0.7,-2.12,2.02)) | smooth(24) | move(0,0,${f(NAIK)})`, BETON);
  isi.tambah('r_bukaa_alur', `loft([${[tepi(-.206, 2.05), tepi(-.206, 2.085)].join(',')}],exact=true) | move(0,0,${f(NAIK)})`, BETON_TUA);

  // --- bingkai baja celah + tutup celah terangkat ---
  muka.forEach(([a, d], i) => {
    const pasang = e => `${e} | rot(0,0,${a})`;
    isi.tambah(`celah_bingkai${i}`, pasang(`box(0.58,0.04,0.24) | cut(box(0.48,0.2,0.14)) | move(0,${f(-d + .33)},1.28)`), KARAT_TUA);
    isi.tambah(`celah_tutup${i}`, pasang(`box(0.98,0.025,0.3) | rot(-62,0,0) | move(0,${f(-d - .1)},1.6) | add(${satu([-.35, .35].map(x => tabung(.02, .12, x, -d + .02, 1.53, 'x', 12)))})`), BESI);
  });

  // --- pintu baja belakang: kusen, daun terbuka sedikit, roda pengunci, tangga masuk ---
  isi.tambah('kusen_pintu', satu([kotak(.08, .3, 1.88, -.14, 2.22, .99, .01), kotak(.08, .3, 1.88, .84, 2.22, .99, .01), kotak(1.06, .3, .09, .35, 2.22, 1.965, .01)]), BESI);
  const daun = e => `${e} | rot(0,0,38) | move(-0.1,2.36,0)`;
  isi.tambah('r_pintu_daun', daun(`${kotak(.88, .05, 1.78, .45, 0, .98, .012)} | add(${kotak(.8, .07, .07, .45, 0, .45, .01)}) | add(${kotak(.8, .07, .07, .45, 0, 1.52, .01)})`), M('paint', '#66705c', .65, .1));
  isi.tambah('r_pintu_kunci', daun(`${cincin(.11, .013, .5, .08, .95, [90, 0, 0], 24, 8)} | add(${satu([0, 60, 120].map(a => `box(0.21,0.014,0.016) | rot(0,${a},0) | move(0.5,0.08,0.95)`))}) | add(${tabung(.02, .1, .5, .04, .95, 'y', 12)})`), BAJA);
  isi.tambah('r_pintu_paku', daun(satu(deret(.12, 1.84, 7).flatMap(z => [.05, .85].map(x => tabung(.014, .014, x, .03, z, 'y', 8))))), BAJA);
  isi.tambah('engsel', satu([.4, 1.0, 1.65].map(z => tabung(.028, .14, -.1, 2.37, z, 'z', 12))), BESI);
  isi.tambah('undakan', kotak(1.3, .45, .12, .35, 2.52, .06, .015), BETON_TUA);

  // --- atap belakang: pipa napas, periskop, tangga besi dinding samping ---
  isi.tambah('r_bukaa_napas', satu([[-.9, .6], [-.5, .85]].map(([x, y], i) => pipa([[x, y, 2.4 + NAIK], ...busur(8, k => [x, y + .12 - .12 * Math.cos(Math.PI * k), 2.78 + NAIK + i * .1 + .12 * Math.sin(Math.PI * k)]), [x, y + .24, 2.72 + NAIK + i * .1]], .055, 14))), BESI);
  isi.tambah('r_bukaa_periskop', `${tabung(.12, .1, .7, -.1, 2.5 + NAIK, 'z', 22)} | add(${tabung(.045, .42, .7, -.1, 2.68 + NAIK, 'z', 16)}) | add(${kotak(.1, .13, .13, .7, -.12, 2.92 + NAIK, .015)})`, HIJAU_TUA);
  isi.tambah('r_bukaa_periskop_kaca', kotak(.07, .01, .07, .7, -.187, 2.93 + NAIK), KACA);
  isi.tambah('tangga_besi', satu(deret(.35, 1.95, 6).map(z => pipa([[2.32, .3, z], [2.47, .3, z], [2.47, .72, z], [2.32, .72, z]], .016))), KARAT);

  // --- urukan tanah di kiri-kanan + rumput + karung di dekat pintu ---
  [[-1, 51], [1, 57]].forEach(([s, b], i) => {
    const d = derau(b, 1);
    const jari = a => .95 * (1 + .25 * d(Math.cos(a) * 1.4, Math.sin(a) * 1.4 + 3)) * (1 + .75 * Math.abs(Math.sin(a)));
    const t = (x, y) => .72 * Math.pow(1 - jepit(Math.hypot(x, y) / jari(Math.atan2(y, x)), 0, 1), 1.15) * (1 + .22 * d(x * 2, y * 2)) + .035 * d(x * 3.6, y * 3.6);
    isi.tambah(`urukan${i}`, `${gundukan(jari, 40, 11, t)} | move(${s * 2.45},${s > 0 ? -.55 : .1},0) | cut(extrude2d(${titik(kecil(luar, .3))}, z0=-1, z1=2))`, TANAH);
  });
  const r = acak(66);
  tebarBongkah(isi, 'puing', Array.from({ length: 30 }, (_, i) => {
    const a = r() * 6.28, k = 2.5 + r() * .7;
    return [Math.cos(a) * k * 1.1, Math.sin(a) * k * 1.06 + .2, .01, .03 + r() * r() * .1];
  }).filter(([x, y]) => !(y > 1.6 && Math.abs(x - .35) < .8)), BETON, 13);
  tebarRumput(isi, [[-2.9, -.6, .02, 1.3], [-3.2, .5, .02, 1.2], [3.1, -1.3, .02, 1.3], [3.2, .1, .02, 1.1], [-1.65, -2.0, 0, 1.2], [1.4, -2.2, 0, 1.1], [-2.1, 2.25, 0, 1.3], [2.2, 2.25, 0, 1.2], [-2.8, 1.3, .02, 1], [2.95, .95, .02, 1.2]], 9);
  pasangKarung(isi, [[-.72, 2.5, .07, 4], [-.75, 2.52, .2, -8], [-1.25, 2.55, .07, 6], [-.98, 2.52, .33, 3], [-1.22, 2.55, .2, 0], [1.42, 2.56, .07, 10], [1.45, 2.55, .2, -4]], 63);
  return isi.L;
}

/* ============================================================ ISI RUANG (berkas <kunci>-dalam)
   Asal & koordinat sama dengan berkas luarnya, tinggal ditumpuk. Part yang menumpang benda bergerak bernama sama.
   TITIK dan BUKA dibaca adegan: koordinat ENGINE (x kanan, y atas, z depan; ry radian, 0 = menghadap +z). */
export const TITIK = {};
export const BUKA = {};
// kunci berkas isi; parit-belok memakai akhiran -isi karena parit-belok-dalam sudah jadi nama modul
export const ISI = {
  'bunker-beton-kecil': 'bunker-beton-kecil-dalam',
  'parit-gua': 'parit-gua-dalam',
  'parit-lurus': 'parit-lurus-dalam',
  'parit-belok': 'parit-belok-isi',
  'parit-belok-dalam': 'parit-belok-dalam-isi',
  'pos-penjagaan-portal': 'pos-penjagaan-portal-dalam',
  'menara-jaga-kayu': 'menara-jaga-kayu-dalam',
  'pos-karung-pasir': 'pos-karung-pasir-dalam'
};
// titik orang & kamera ditulis di koordinat Sculta; arah = derajat putar z (0 = menghadap −y / depan)
const orang = (x, y, z, arah, peran) => [x, z, -y, +rad(arah).toFixed(3), peran].map(v => typeof v === 'number' ? +v.toFixed(3) : v);
const kamera = (dari, ke) => [dari[0], dari[2], -dari[1], ke[0], ke[2], -ke[1]];
// senapan bersandar: popor di (x, y, z), moncong rebah ke arah `rebah` (derajat putar z, 0 = ke +y)
const senapanSandar = (isi, letak) => pasang(isi, 'senapan', bagianSenapan(), letak.map(([x, y, z, rebah, miring = 8]) => [x, y, z + .012, rebah, -miring]));

/* ---------- isi bunker: pos tembak depan, pengamat kiri depan, radio di kanan, ranjang di kiri, kompor di belakang kanan ---------- */
function bunkerDalam() {
  const isi = lembar(), L = .1;                                   // L = muka lantai papan
  // lantai papan mengikuti denah segi delapan
  const denah = BUNKER.dalam(.46).slice(1, 5).map(([x, y]) => [y, x]);
  const setengah = y => {
    const i = denah.findIndex(([v], k) => k && y <= v + .001), [a, b] = [denah[i - 1], denah[i]];
    return a[1] + (b[1] - a[1]) * (y - a[0]) / (b[0] - a[0]);
  };
  isi.salin('papan_lantai', bentukPapan(1, .196, .03), KAYU_LAPUK, deret(-1.38, 1.73, 17).map((y, i) => [0, y, .085, 0, 0, i % 2 ? .3 : -.3, 2 * Math.min(setengah(y - .1), setengah(y + .1)) - .03, 1, 1]));

  // --- meja celah tembak + senapan mesin (r_senapan, poros di dudukan garpu) ---
  pasang(isi, 'meja_tembak', mejaKayu(1.28, .48, .88, 0), [[0, -1.2, L]]);
  pasang(isi, 'dudukan', dudukanGarpu(.28), [[0, -1.12, L + .88]]);
  pasang(isi, 'r_senapan', senapanMesinRingan(), [[0, -1.12, L + 1.16]]);
  pasang(isi, 'peluru_buka', kotakPeluruBuka(), [[.3, -1.15, L + .88, 8]]);
  pasang(isi, 'cangkir', cangkir(), [[-.42, -1.08, L + .88, 40], [1.56, .37, L + .76, -120]]);
  isi.salin('selongsong', SELONGSONG_KECIL, KUNINGAN, [[.12, -.8], [.2, -.62], [.3, -.72], [.36, -.55], [.05, -.55], [.22, -.42], [.44, -.68], [-.06, -.7], [.1, -.32]].map(([x, y], i) => [x, y, L + .009, 0, 0, i * 53]));
  // --- teropong berkaki di celah serong kiri, rak peluru di bawah celah serong kanan ---
  pasang(isi, 'teropong', teropongKaki(1.27), [[-1.09, -.97, L, -45]]);
  pasang(isi, 'rak_peluru', rakPapan(.8, .27, [.08, .42, .76], .9), [[1.247, -1.092, L, -135]]);
  const diRak = (u, z) => [1.247 - .7071 * u, -1.092 - .7071 * u, L + z, -135];
  pasang(isi, 'kotak_peluru', kotakPeluru(), [-.26, 0, .26].flatMap((u, i) => [diRak(u, .092), ...(i < 1 ? [diRak(u, .432)] : [])]).map(p => [...p, 0, 0, .86]));
  pasang(isi, 'ransum', kalengRansum(), [diRak(-.28, .772), diRak(-.18, .772), diRak(-.23, .878), diRak(.22, .432), diRak(.32, .432), [1.81, .91, L + 1.38, 20], [1.81, 1.01, L + 1.38, 70]]);
  pasang(isi, 'teropong_kecil', teropongKecil(), [diRak(.05, .772)]);

  // --- meja radio di dinding kanan: radio, telepon, peta di dinding, buku ---
  pasang(isi, 'meja_radio', mejaKayu(.96, .48, .76, 2), [[1.615, .05, L, -90]]);
  pasang(isi, 'radio', radioMeja(.42), [[1.69, -.18, L + .76, -90]]);
  pasang(isi, 'telepon', teleponLapangan(), [[1.68, .25, L + .76, -90]]);
  pasang(isi, 'buku', bukuTerbuka(), [[1.49, .12, L + .76, -86, 0, 0, .75]]);
  pasang(isi, 'peta', petaPolos(.7, .46), [[1.876, .03, L + 1.5, -90, 90]]);
  isi.salin('paku_peta', 'cyl(0.011,0.012,segs=8,axis=x)', KUNINGAN, [[-.32, .2], [.32, .2], [-.32, -.2], [.32, -.2]].map(([y, z]) => [1.862, .03 + y, L + 1.5 + z]));
  pasang(isi, 'kursi', kursiKayu(), [[.96, .05, L, 90]]);
  // --- ranjang susun di dinding kiri ---
  pasang(isi, 'ranjang', ranjangSusun(1.95, .64, [.31, 1.17], .07), [[-1.56, .37, L, 90]]);
  // --- kompor + ketel di pojok kanan belakang, pipanya masuk dinding ---
  pasang(isi, 'kompor', komporBesi(1.72, .26), [[1.44, 1.455, L, -45]]);
  pasang(isi, 'ketel', ketel(), [[1.43, 1.415, L + .605, 200]]);
  // --- dinding belakang: lentera di siku, jaket + ember; rak kecil di dinding kanan ---
  pasang(isi, 'kait_lentera', kaitLentera(), [[-.3, 1.84, L + 1.72]]);
  pasang(isi, 'lentera', lenteraMinyak(), [[-.3, 1.58, L + 1.43]]);
  pasang(isi, 'jaket', jaketGantung(.85), [[-.76, 1.84, L + 1.62]]);
  pasang(isi, 'ember', emberSeng(true), [[-.45, 1.6, L, 30]]);
  pasang(isi, 'rak_dinding', papanDinding(.42, .17), [[1.89, .85, L + 1.38, -90]]);
  pasang(isi, 'termos', termos(), [[1.81, .76, L + 1.38, -90]]);
  // --- udara: kotak saringan + pipa di dinding belakang kiri, naik ke langit-langit ---
  isi.tambah('saringan', `${`${kotak(.34, .2, .26, 0, 0, 0, .02)} | add(${satu(deret(-.09, .09, 5).map(z => kotak(.26, .012, .014, 0, -.104, z)))}) | add(${tabung(.05, .05, .0, 0, .14, 'z', 14)}) | rot(0,0,45)`} | move(-1.48,1.648,1.75)`, HIJAU_TUA);
  isi.tambah('pipa_udara', `${tabung(.042, .22, -1.48, 1.648, 1.98, 'z', 16)} | add(${tabung(.075, .02, -1.48, 1.648, 2.078, 'z', 18)}) | add(${tabung(.052, .025, -1.48, 1.648, 1.92, 'z', 16)})`, SENG);
  return isi.L;
}
TITIK['bunker-beton-kecil'] = {
  duduk: [orang(.93, .05, .555, 90, 'operator radio')],
  berdiri: [orang(0, -.3, .1, 0, 'penembak'), orang(-.62, -.5, .1, -45, 'pengamat'), orang(.1, .95, .1, 0, 'komandan')],
  rebah: [orang(-1.56, .41, .48, 180, 'prajurit tidur bawah (kepala ke depan)'), orang(-1.56, .41, 1.34, 180, 'prajurit tidur atas (kepala ke depan)')],
  kamera: [kamera([.45, 1.65, 1.85], [-.1, -1.2, .85]), kamera([-.6, -.8, 1.85], [1.3, .9, .75])]
};
BUKA['bunker-beton-kecil'] = ['bukaa'];

/* ---------- isi parit-gua: ranjang di dinding ujung, meja peta di kanan, kompor + rak di kiri pintu ---------- */
function guaDalam() {
  const isi = lembar(), L = .05, { x0, x1, y0, y1 } = GUA;
  pasang(isi, 'ranjang', ranjangSusun(1.85, .62), [[x0 + 1.05, y0 + .46, L]]);
  // --- meja peta + telepon + lentera, dua peti untuk duduk ---
  pasang(isi, 'meja', mejaKayu(1.1, .52, .76, 1), [[.85, -3.62, L, -90]]);
  pasang(isi, 'peta', petaPolos(.6, .42), [[.8, -3.52, L + .761, -90]]);
  pasang(isi, 'alat_tulis', alatTulis(), [[.74, -3.42, L + .772, -75, 0, 0, .8]]);
  pasang(isi, 'telepon', teleponLapangan(), [[.95, -4.0, L + .76, -80]]);
  pasang(isi, 'lentera', lenteraMinyak(), [[1.0, -3.2, L + .76], [x1 - .26, -2.72, 1.45]]);
  pasang(isi, 'kait_lentera', kaitLentera(), [[x1, -2.72, 1.75, -90]]);
  pasang(isi, 'cangkir', cangkir(), [[.68, -3.88, L + .76, 160], [.66, -3.16, L + .76, 30]]);
  pasang(isi, 'peti', petiTutup(.5, .36, .43), [[.3, -3.62, L, 88], [.86, -2.76, L, 4]]);
  pasang(isi, 'kotak_peluru', kotakPeluru(), [[.72, -4.38, L, 5], [.95, -4.36, L, -4], [.84, -4.38, L + .2, 2]]);
  // --- kompor kiri depan (pipanya menembus atap), rak di dinding kiri, ember ---
  pasang(isi, 'kompor', komporBesi(2.09), [[x0 + .37, y1 - .36, L]]);
  pasang(isi, 'ketel', ketel(), [[x0 + .37, y1 - .43, L + .605, 210]]);
  pasang(isi, 'rak_dinding', papanDinding(.66, .22), [[x0, -3.02, 1.34, 90]]);
  pasang(isi, 'ransum', kalengRansum(), [[x0 + .1, -3.27, 1.34], [x0 + .1, -3.17, 1.34, 50], [x0 + .1, -3.22, 1.446, 20]]);
  pasang(isi, 'rantang', rantang(), [[x0 + .1, -3.0, 1.34, 90]]);
  pasang(isi, 'termos', termos(), [[x0 + .1, -2.8, 1.34, 60]]);
  pasang(isi, 'ember', emberSeng(true), [[x0 + .26, -3.0, L, 60]]);
  // --- kanan pintu: jaket di kait, dua senapan & sekop bersandar; ransel di kaki ranjang ---
  pasang(isi, 'jaket', jaketGantung(.95), [[.26, y1, 1.8]]);
  senapanSandar(isi, [[.62, y1 - .17, L, 0, 6], [.78, y1 - .17, L, 3, 6]]);
  pasang(isi, 'sekop', sekopTegak(), [[1.02, y1 - .17, L, 0, -7]]);
  pasang(isi, 'ransel', ranselTentara(), [[.2, -4.3, L, -8]]);
  pasang(isi, 'botol', botolMinum(), [[-.4, -3.62, L, 20]]);
  // tikar di lantai tengah
  pasang(isi, 'tikar', tikarAnyam(1.1, .62), [[-.75, -3.05, L, 2]]);
  return isi.L;
}
TITIK['parit-gua'] = {
  duduk: [orang(.3, -3.62, .48, 90, 'perwira peta'), orang(.86, -2.76, .48, 0, 'juru telepon')],
  berdiri: [orang(-.7, -3.3, .06, 150, 'prajurit masuk'), orang(-.9, .15, .13, 0, 'penjaga parit')],
  kamera: [kamera([-.62, -2.3, 1.75], [.1, -4.3, .6]), kamera([-1.55, -3.75, 1.75], [.9, -3.0, .65])]
};
BUKA['parit-gua'] = ['bukaa'];

/* ---------- perlengkapan parit: tiap modul beda, dipasang di atas berkas paritnya ----------
   Lantai titian z 0,13; pijakan tembak z 0,47; muka papan depan y −0,94, belakang y 0,80. */
const TITIAN = .131, PIJAK = .47;
// papan pijak (titian) cadangan rebah: panjang l × 0,5
const papanPijak = (l = 1.3) => [
  ['rel', satu([-.17, .17].map(y => kotak(l, .06, .05, 0, y, .025, .004))), KAYU_BASAH],
  ['bilah', satu(deret(-l / 2 + .05, l / 2 - .05, Math.round(l / .125)).map((x, i) => kotak(.095, .5 + (i % 3) * .012, .024, x, 0, .062, .004))), KAYU_LAPUK]
];
// kabel lapangan dipaku di dinding: titik paku, kabel melendut di antaranya
function kabelDinding(isi, nama, paku, r = .007) {
  const jalur = paku.flatMap(([x, y, z], i) => i ? [[(x + paku[i - 1][0]) / 2, (y + paku[i - 1][1]) / 2, (z + paku[i - 1][2]) / 2 - .06], [x, y, z]] : [[x, y, z]]);
  isi.tambah(`kabel_${nama}`, pipa(halus(jalur, 4), r, 6), KARET);
}
// lurus: pos penembak — rak senapan, tangga serbu, periskop, telepon, peluru di pijakan
function paritLurusDalam() {
  const isi = lembar();
  isi.tambah('rak_senapan', satu([.36, 1.0].map(z => `${kotak(.86, .1, .05, -1.0, .745, z, .006)} | cut(${satu([-1.27, -1.0, -.73].map(x => kotak(.06, .1, .2, x, .695, z)))})`)), KAYU_TUA);
  senapanSandar(isi, [[-1.27, .6, TITIAN, 0, 4.5], [-1.0, .6, TITIAN, 0, 4.5], [-.73, .6, TITIAN, 0, 4.5]]);
  pasang(isi, 'tangga', tanggaSerbu(2.45), [[.0, -.44, TITIAN, 0, 15.5]]);
  pasang(isi, 'periskop', periskopParit(1.0), [[-1.0, -.885, 1.45]]);
  isi.tambah('periskop_klem', satu([1.55, 1.68].map(z => `${kotak(.17, .02, .03, -1.0, -.838, z, .003)} | add(${satu([-1, 1].map(s => kotak(.02, .11, .03, -1.0 + s * .066, -.89, z, .003)))})`)), BESI);
  pasang(isi, 'papan_telepon', papanDinding(.42, .19), [[.1, .8, 1.22]]);
  pasang(isi, 'telepon', teleponLapangan(), [[.1, .7, 1.22]]);
  kabelDinding(isi, 'telepon', [[-.02, .72, 1.36], [-.12, .78, 1.5], [.45, .695, 1.56], [1.45, .695, 1.56], [1.98, .78, 1.54]]);
  pasang(isi, 'kait_lentera', kaitLentera(), [[1.0, .8, 1.66]]);
  pasang(isi, 'lentera', lenteraMinyak(), [[1.0, .54, 1.37]]);
  pasang(isi, 'peti', petiTutup(.5, .32, .3), [[1.2, -.75, PIJAK]]);
  pasang(isi, 'peluru_buka', kotakPeluruBuka(), [[.72, -.74, PIJAK, 90]]);
  pasang(isi, 'ransum', kalengRansum(), [[1.1, -.78, PIJAK + .3], [1.21, -.72, PIJAK + .3, 40]]);
  pasang(isi, 'kaleng_buka', kalengTerbuka(), [[-1.5, -.7, PIJAK, 200]]);
  pasang(isi, 'cangkir', cangkir(), [[-1.38, -.66, PIJAK, 20], [1.33, -.76, PIJAK + .3, 100]]);
  pasang(isi, 'botol', botolMinum(), [[-1.64, -.78, PIJAK, 10]]);
  pasang(isi, 'sekop', sekopTegak(), [[1.72, .63, TITIAN, 0, -7]]);
  isi.salin('selongsong', SELONGSONG_KECIL, KUNINGAN, [[.45, -.66], [.52, -.8], [.38, -.74], [-.62, -.7], [-.7, -.62], [-.55, -.8]].map(([x, y], i) => [x, y, PIJAK + .008, 0, 0, i * 61]));
  return isi.L;
}
TITIK['parit-lurus'] = {
  duduk: [orang(-.45, -.74, .47, 180, 'prajurit istirahat')],
  berdiri: [orang(.75, -.18, .13, 0, 'penembak'), orang(-1.0, -.3, .13, 0, 'pengintai periskop')],
  kamera: [kamera([1.9, .15, 1.75], [-1.2, -.1, .9]), kamera([-1.85, -.1, 1.7], [1.2, .2, .9])]
};
BUKA['parit-lurus'] = [];

// belok: pojok banjir — pompa + selang + genangan, papan pijak cadangan, alat gali, gulungan kabel
function paritBelokIsi() {
  const isi = lembar();
  // genangan di bawah titian pojok, terlihat di sela bilah
  const g = derau(91, 1);
  isi.tambah('genangan', `extrude2d(${titik(lingkar(30, a => { const r = 1 + .22 * g(Math.cos(a) * 1.6, Math.sin(a) * 1.6); return [.06 + .42 * r * Math.cos(a), .04 + .42 * r * Math.sin(a)]; }))}, z0=0.02, z1=0.078)`, GENANGAN);
  pasang(isi, 'pompa', pompaTuas(), [[.28, -.27, TITIAN, 135]]);
  pasang(isi, 'selang_hisap', selangKaret([[.18, -.17, .25], [.08, -.07, .24], [-.02, .02, .19], [-.05, .06, .07]]), [[0, 0, 0]]);
  pasang(isi, 'selang_buang', selangKaret([[.38, -.37, .49], [.45, -.44, .5], [.42, -.6, .5], [.2, -.72, .52], [-.05, -.82, .56], [-.18, -.9, .85], [-.2, -.91, 1.6], [-.2, -.95, 2.0], [-.2, -1.1, 2.1], [-.2, -1.5, 2.06], [-.2, -1.78, 1.68], [-.2, -1.98, 1.36]]), [[0, 0, 0]]);
  isi.tambah('klem_selang', satu([1.0, 1.45].map(z => `${cincin(.03, .006, -.195, -.908, z, null, 14, 6)} | add(${kotak(.05, .04, .02, -.195, -.945, z, .003)})`)), BESI);
  // papan pijak cadangan berdiri miring di dinding belakang
  pasang(isi, 'papan_cadangan', papanPijak(.86), [[-2.0, .62, TITIAN + .25, 0, 80], [-1.98, .53, TITIAN + .25, 0, 78]]);
  pasang(isi, 'sekop', sekopTegak(), [[-1.2, .63, TITIAN, 0, -7], [-1.02, .63, TITIAN, 0, -7]]);
  pasang(isi, 'beliung', beliung(), [[-.78, .6, TITIAN, 0, -8]]);
  pasang(isi, 'ember', emberSeng(true), [[-1.3, -.38, TITIAN, 30], [-.95, -.74, PIJAK, 100]]);
  pasang(isi, 'gulungan', gulunganKabel(), [[.74, 1.75, PIJAK, 0]]);
  kabelDinding(isi, 'dinding', [[.74, 1.86, PIJAK + .22], [.9, 2.05, 1.2], [.86, 2.5, 1.42], [.92, 2.97, 1.45]]);
  pasang(isi, 'kait_lentera', kaitLentera(), [[-.8, 1.0, 1.66, 90]]);
  pasang(isi, 'lentera', lenteraMinyak(), [[-.54, 1.0, 1.37]]);
  pasang(isi, 'kotak_alat', kotakAlat(), [[-1.9, -.75, PIJAK, 4]]);
  pasang(isi, 'rantang', rantang(), [[.74, 2.45, PIJAK, 90]]);
  pasang(isi, 'botol', botolMinum(), [[.76, 2.68, PIJAK, 70]]);
  senapanSandar(isi, [[-.6, 2.2, TITIAN, 90, 7]]);
  return isi.L;
}
TITIK['parit-belok'] = {
  duduk: [orang(.74, 1.3, .47, -90, 'prajurit istirahat')],
  berdiri: [orang(-.28, .28, .13, 135, 'pemompa'), orang(-2.3, -.05, .13, 0, 'penembak')],
  kamera: [kamera([-2.6, .1, 1.75], [.3, -.2, .5]), kamera([0, 2.7, 1.75], [-.1, -.4, .6])]
};
BUKA['parit-belok'] = [];

// belok-dalam: pojok istirahat — ceruk duduk beratap terpal, selimut, anglo + ketel, jaket, ransel, senapan
function paritBelokDalamIsi() {
  const isi = lembar();
  // --- terpal melendut dari bibir belakang ke depan, ditahan dua sokong miring dari dinding ---
  const lebar = deret(-.42, .72, 9), dalam = deret(0, 1, 6);
  const tirai = (x, v) => [x, .8 - .72 * v, 1.74 + .36 * v - .07 * Math.sin(Math.PI * v) * (1 - Math.pow((x - .15) / .6, 2)) + .012 * Math.sin(x * 17 + v * 3)];
  isi.tambah('terpal', `sheet([${dalam.map(v => `[${lebar.map(x => P(...tirai(x, v))).join(',')}]`).join(',')},[${lebar.map((x, i) => P(x, .065, 2.0 + .012 * Math.sin(i * 1.7))).join(',')}]], t=0.009) | smooth(60)`, KANVAS);
  isi.tambah('terpal_rangka', satu([...[-.36, .66].map(x => batangBulat([x, .79, 1.3], [x, .09, 2.075], .02, 10)), batangBulat([-.46, .085, 2.085], [.76, .085, 2.085], .018, 10)]), KAYU);
  isi.tambah('terpal_tali', satu([-.36, .66].map(x => `${cincin(.026, .007, x, .1, 2.07, [90, 0, 0], 12, 6)} | add(${cincin(.026, .007, x, .1, 2.052, [80, 0, 20], 12, 6)})`)), TALI);
  // --- bangku peti berselimut di ceruk ---
  pasang(isi, 'peti', petiTutup(.54, .34, .32), [[-.12, .59, TITIAN, 1], [.44, .59, TITIAN, -2]]);
  const kain = (x, v) => [x, [.752, .7, .55, .43, .405, .4][v], [.0, .0, .0, -.004, -.05, -.18][v] + TITIAN + .336 + .007 * Math.sin(x * 21 + v * 2.2)];
  isi.tambah('alas_selimut', `sheet([${[0, 1, 2, 3, 4, 5].map(v => `[${deret(-.36, .66, 11).map(x => P(...kain(x, v))).join(',')}]`).join(',')}], t=0.012) | smooth(60)`, SELIMUT);
  pasang(isi, 'gulungan_selimut', selimutGulung(), [[.4, .62, TITIAN + .352, 4, 0, 0, .8]]);
  // --- anglo + ketel di pojok, tempat makan ---
  pasang(isi, 'anglo', angloBara(), [[.56, -.12, TITIAN]]);
  pasang(isi, 'ketel', ketel(), [[.56, -.12, TITIAN + .368, 150]]);
  pasang(isi, 'cangkir', cangkir(), [[-.32, .5, TITIAN + .352, 30], [.33, .02, TITIAN, 200]]);
  pasang(isi, 'rantang', rantang(), [[-.95, -.74, PIJAK, 8]]);
  pasang(isi, 'ransum', kalengRansum(), [[-1.18, -.78, PIJAK], [-1.28, -.7, PIJAK, 30]]);
  pasang(isi, 'kaleng_buka', kalengTerbuka(), [[-1.42, -.76, PIJAK, 160]]);
  // --- dinding belakang kedua lengan: lentera, jaket, senapan, ransel ---
  pasang(isi, 'kait_lentera', kaitLentera(), [[-.95, .8, 1.66]]);
  pasang(isi, 'lentera', lenteraMinyak(), [[-.95, .54, 1.37]]);
  pasang(isi, 'jaket', jaketGantung(.88), [[.8, -1.0, 1.62, -90]]);
  pasang(isi, 'jas_hujan', jaketGantung(1.0, JAS_HUJAN), [[-2.0, .8, 1.66]]);
  senapanSandar(isi, [[.62, -1.75, TITIAN, -90, 7], [.62, -1.9, TITIAN, -90, 7], [.62, -2.05, TITIAN, -90, 7]]);
  pasang(isi, 'ransel', ranselTentara(), [[.6, -2.55, TITIAN, -80]]);
  pasang(isi, 'ember', emberSeng(true), [[-1.35, .58, TITIAN, 70]]);
  pasang(isi, 'granat_peti', petiTutup(.42, .3, .24), [[-2.35, -.75, PIJAK, 3]]);
  pasang(isi, 'kotak_peluru', kotakPeluru(), [[-2.72, -.75, PIJAK, 88]]);
  return isi.L;
}
TITIK['parit-belok-dalam'] = {
  duduk: [orang(-.12, .57, .485, 0, 'prajurit minum'), orang(.42, .5, .485, 0, 'prajurit istirahat')],
  berdiri: [orang(-1.7, -.05, .13, 0, 'penembak'), orang(.1, -1.7, .13, -90, 'penjaga')],
  kamera: [kamera([-1.9, .2, 1.7], [.4, .3, .8]), kamera([.1, -2.6, 1.75], [.2, .5, .75])]
};
BUKA['parit-belok-dalam'] = [];

/* ---------- isi gardu portal: meja tulis menghadap jendela kanan, tungku kiri belakang, jam & jaket di dinding belakang ---------- */
function posPortalDalam() {
  const isi = lembar(), X = -2.3, L = .12, DX = .637;            // DX = muka dalam papan dinding
  pasang(isi, 'meja', mejaKayu(.84, .34, .74, 1), [[X + .43, -.02, L, -90]]);
  pasang(isi, 'buku', bukuTerbuka(), [[X + .36, -.04, L + .74, -90, 0, 0, .8]]);
  pasang(isi, 'pena', alatTulis(), [[X + .5, .13, L + .74, 20, 0, 0, .7]]);
  pasang(isi, 'telepon', teleponLapangan(), [[X + .46, .29, L + .74, -78, 0, 0, .85]]);
  pasang(isi, 'lampu_meja', lampuMeja(), [[X + .5, -.31, L + .74, -60]]);
  pasang(isi, 'cangkir', cangkir(), [[X + .33, .2, L + .74, 150]]);
  pasang(isi, 'kursi', bangkuBundar(.45), [[X + .02, -.02, L, 15]]);
  // tungku kecil + ketel; pipanya lurus menembus atap di (X − 0,4; 0,4)
  pasang(isi, 'tungku', komporBesi(2.62), [[X - .4, .349, L, 0, 0, 0, .85]]);
  pasang(isi, 'ketel', ketel(), [[X - .42, .3, L + .515, 200, 0, 0, .8]]);
  pasang(isi, 'ember', emberSeng(), [[X - .43, -.05, L, 60, 0, 0, .85]]);
  isi.salin('kayu_bakar', 'cyl(0.026,0.3,segs=7,axis=x)', KAYU_LAPUK, [[-.47, -.04, .24, 0, 72, 10], [-.4, -.02, .25, 0, 80, 100], [-.43, -.09, .23, 0, 76, 200]].map(([x, y, z, ...r]) => [X + x, y, L + z, ...r]));
  // dinding belakang: jam di atas jendela, jaket di kait kanan, termos di papan kecil
  pasang(isi, 'jam', jamDinding(), [[X, DX, 2.06]]);
  pasang(isi, 'jaket', jaketGantung(.74), [[X + .4, DX, L + 1.7, 0, 0, 0, .92]]);
  pasang(isi, 'papan_termos', papanDinding(.3, .15), [[X - DX, -.44, L + 1.02, 90]]);
  pasang(isi, 'termos', termos(), [[X - DX + .08, -.46, L + 1.02, 70]]);
  senapanSandar(isi, [[X - .44, -.5, L, 90, 7]]);
  return isi.L;
}
TITIK['pos-penjagaan-portal'] = {
  duduk: [orang(-2.28, -.02, .57, 90, 'juru jaga')],
  berdiri: [orang(-2.2, -1.25, 0, 0, 'penjaga depan pintu'), orang(-1.05, -.4, 0, 0, 'pembuka palang')],
  kamera: [kamera([-2.75, -.52, 1.95], [-2.0, .25, .85]), kamera([-2.15, -1.6, 1.75], [-2.3, .4, 1.05])]
};
BUKA['pos-penjagaan-portal'] = ['bukaa'];

/* ---------- isi lantai atas menara: senapan mesin di tiang, telepon di papan pagar, kursi, tikar, jas hujan ---------- */
function menaraDalam() {
  const isi = lembar(), L = 3.88;
  pasang(isi, 'tiang_senapan', [
    ['besi', `${bubut([[0, 0], [.17, 0], [.17, .018], [.06, .04], [.042, .08], [.036, .74], [.05, .76], [.05, .8], [0, .8]], 22)} | add(${satu([0, 90, 180, 270].map(a => `box(0.012,0.1,0.13) | move(0,0.08,0.075) | rot(0,0,${a})`))})`, HIJAU_TUA]
  ], [[.58, -.98, L]]);
  pasang(isi, 'garpu', dudukanGarpu(.26), [[.58, -.98, L + .8, 0, 0, 0, .98]]);
  pasang(isi, 'r_senapan', senapanMesinRingan(), [[.58, -.98, L + 1.055]]);
  pasang(isi, 'peluru_buka', kotakPeluruBuka(), [[.88, -.72, L, 20]]);
  pasang(isi, 'kotak_peluru', kotakPeluru(), [[1.18, -.62, L, 2], [1.18, -.28, L, -4], [1.18, -.45, L + .2, 1]]);
  isi.salin('selongsong', SELONGSONG_KECIL, KUNINGAN, [[.72, -.6], [.6, -.52], [.8, -.42], [.5, -.68], [.66, -.36], [.42, -.5], [.9, -.3]].map(([x, y], i) => [x, y, L + .009, 0, 0, i * 47]));
  // peti + kursi pengamat, teropong di pagar depan
  pasang(isi, 'kursi', kursiKayu(), [[-.35, -.42, L, 0]]);
  pasang(isi, 'peti', petiTutup(.52, .36, .42), [[-1.08, -.3, L, 90]]);
  pasang(isi, 'teropong', teropongKecil(), [[-.12, -1.36, L + .923]]);
  pasang(isi, 'lentera', lenteraMinyak(), [[-1.08, -.42, L + .42, 20]]);
  pasang(isi, 'cangkir', cangkir(), [[-1.02, -.18, L + .42, 60]]);
  // telepon di papan pagar kiri + kabel turun ke lantai
  pasang(isi, 'papan_telepon', papanDinding(.44, .2), [[-1.345, .5, L + .9, 90]]);
  pasang(isi, 'telepon', teleponLapangan(), [[-1.23, .5, L + .9, 90]]);
  isi.tambah('kabel_telepon', pipa(halus([[-1.24, .4, L + .98], [-1.27, .3, L + .93], [-1.335, .27, L + .75], [-1.335, .3, L + .3], [-1.335, .36, L + .02]], 4), .006, 6), KARET);
  // sudut belakang: tikar + selimut gulung + ransel, jas hujan di tiang, ember
  pasang(isi, 'tikar', tikarAnyam(1.4, .6), [[-.42, .98, L, 1]]);
  pasang(isi, 'selimut', selimutGulung(), [[-.95, .98, L + .01, 90, 0, 0, .95]]);
  pasang(isi, 'ransel', ranselTentara(), [[.12, 1.18, L, 6]]);
  pasang(isi, 'jas_hujan', jaketGantung(.9, JAS_HUJAN), [[-1.24, 1.24, L + 1.5, 45, 0, 0, .8]]);
  pasang(isi, 'botol', botolMinum(), [[-.2, 1.22, L, 10]]);
  pasang(isi, 'ember', emberSeng(true), [[1.17, .2, L, 80]]);
  return isi.L;
}
TITIK['menara-jaga-kayu'] = {
  duduk: [orang(-.35, -.42, 4.34, 0, 'pengamat')],
  berdiri: [orang(.58, -.22, 3.88, 0, 'penembak'), orang(-.55, .35, 3.88, -90, 'penelepon')],
  kamera: [kamera([.85, 1.1, 5.5], [-.3, -.9, 4.5]), kamera([-1.15, 1.05, 5.45], [.7, -.9, 4.6])]
};
BUKA['menara-jaga-kayu'] = ['bukaa'];

/* ---------- isi pos-karung-pasir: senapan mesin di tripod menembak lewat celah ---------- */
function posKarungDalam() {
  const isi = lembar(), L = .065;
  pasang(isi, 'tripod', tripodRendah(.82), [[0, -.58, L]]);
  pasang(isi, 'r_senapan', senapanMesinRingan(), [[0, -.58, L + .82]]);
  pasang(isi, 'peluru_buka', kotakPeluruBuka(), [[.42, -.42, L, 6]]);
  pasang(isi, 'kotak_peluru', kotakPeluru(), [[.72, -.5, L, 24]]);
  pasang(isi, 'peti', petiTutup(.46, .34, .4), [[0, .3, L, 0]]);
  pasang(isi, 'radio', radioMeja(.5), [[.74, .12, L, -62, 0, 0, .8]]);
  pasang(isi, 'ransel', ranselTentara(), [[-.76, .22, L, 70]]);
  pasang(isi, 'botol', botolMinum(), [[-.5, .42, L, 30]]);
  pasang(isi, 'teropong', teropongKecil(), [[-.5, -1.13, 1.155, 4]]);
  pasang(isi, 'cangkir', cangkir(), [[.36, .42, L, 140]]);
  isi.salin('selongsong', SELONGSONG_KECIL, KUNINGAN, Array.from({ length: 16 }, (_, i) => [.12 + .28 * Math.abs(Math.sin(i * 2.3)), -.4 + .55 * ((i * .37) % 1), L + .009, 0, 0, i * 71]));
  return isi.L;
}
TITIK['pos-karung-pasir'] = {
  duduk: [orang(0, .3, .47, 0, 'penembak')],
  berdiri: [orang(-.45, .85, 0, 0, 'pembawa peluru')],
  kamera: [kamera([.55, 1.25, 1.75], [-.05, -.9, .8]), kamera([-1.0, .75, 1.6], [.3, -.5, .6])]
};
BUKA['pos-karung-pasir'] = [];

/* ============================================================ tulis berkas */

export const MEDAN = {
  'meriam-kuno-roda': meriamKunoRoda,
  'meriam-benteng-kuno': meriamBentengKuno,
  'meriam-antitank': meriamAntitank,
  'howitzer-berat': howitzerBerat,
  'mortir': mortir,
  'senapan-mesin-air': senapanMesinAir,
  'peluncur-roket-ganda': peluncurRoketGanda,
  'peluru-meriam-tumpuk': peluruMeriamTumpuk,
  'bola-meriam-tumpuk': bolaMeriamTumpuk,
  'peti-senjata': petiSenjata,
  'peti-granat': petiGranat,
  'ranjau-darat': ranjauDarat,
  'rak-senapan': rakSenapan,
  'parit-lurus': paritLurus,
  'parit-belok': () => paritSiku(false),
  'parit-belok-dalam': () => paritSiku(true),
  'parit-gua': paritGua,
  'kawat-berduri-gulung': kawatBerduriGulung,
  'kawat-berduri-tiang': kawatBerduriTiang,
  'landak-baja': landakBaja,
  'gigi-naga': gigiNaga,
  'pos-karung-pasir': posKarungPasir,
  'tembok-karung-lurus': tembokKarungLurus,
  'kawah-ledakan': kawahLedakan,
  'pos-penjagaan-portal': posPenjagaanPortal,
  'menara-jaga-kayu': menaraJagaKayu,
  'bunker-beton-kecil': bunkerBetonKecil,
  // berkas isi: ditumpuk di atas berkas luarnya (asal sama)
  'bunker-beton-kecil-dalam': bunkerDalam,
  'parit-gua-dalam': guaDalam,
  'parit-lurus-dalam': paritLurusDalam,
  'parit-belok-isi': paritBelokIsi,
  'parit-belok-dalam-isi': paritBelokDalamIsi,
  'pos-penjagaan-portal-dalam': posPortalDalam,
  'menara-jaga-kayu-dalam': menaraDalam,
  'pos-karung-pasir-dalam': posKarungDalam
};

// tulis berkas hanya kalau file ini dijalankan langsung (kit lain boleh mengimpor TITIK/BUKA/ISI)
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const pilih = process.argv.slice(2);
  const daftar = Object.keys(MEDAN).filter(k => !pilih.length || pilih.includes(k));
  fs.mkdirSync(OUT, { recursive: true });
  for (const k of daftar) {
    const kepala = `# ${k}: dibuat oleh tools/forma/kit-medan-perang.mjs; edit generatornya, bukan file ini.\n# Meter; x lebar, y dalam (depan = -y), z atas, tapak z = 0.`;
    fs.writeFileSync(`${OUT}/${k}.forma`, `${kepala}\n${MEDAN[k]().join('\n')}\n`);
  }
  console.log(`${daftar.length} aset medan perang ditulis`);
}
