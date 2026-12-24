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
//   pos-penjagaan-portal   palang [−.55, 1.05, .35] rotation.z: + = naik (maks ±80°); pintu [−2.61, 1.09, .7] rotation.y
//   bunker-beton-kecil     pintu [−.1, .92, −1.86]  rotation.y: −38° = tertutup (pose diam terbuka)
//
// MODUL PARIT (semua berpenampang sama: tapak jalan 1,25 m, pijakan tembak z 0,45, bibir ±2,03 m, kaki lereng y −2,85 … 2,65):
//   parit-lurus, parit-gua   ujung di x = ±2 (panjang 4 m), depan/musuh = −y
//   parit-belok              ujung di x = −3 (y = 0) dan y = +3 (x = 0); lurus berikutnya diputar +90°, sisi depan = luar siku
//   parit-belok-dalam        ujung di x = −3 (y = 0) dan y = −3 (x = 0); lurus berikutnya diputar −90°, sisi depan = dalam siku
//
// Di engine pakai opsi `halus: 45` untuk karung, parit, kawah, bunker; ±30 untuk senjata.
import fs from 'node:fs';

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
function tebarRumput(isi, daftar, benih = 1) {
  const r = acak(benih * 13 + 1);
  const bagi = [[], [], []];
  daftar.forEach(([x, y, z, s = 1]) => bagi[Math.floor(r() * 3)].push([x, y, z, goyang(r, 8), goyang(r, 8), r() * 360, s, s, s * (.8 + r() * .5)]));
  bagi.forEach((l, i) => isi.salin(`rumput${i}`, bentukRumput(benih * 5 + i), RUMPUT, l));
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

/* ---------- parit-gua: modul lurus 4 m + pintu gua perlindungan di dinding depan + tangga naik di dinding belakang ----------
   Pintu gua x −1,15 … −0,15, tinggi 1,55 m, lorong 1,45 m masuk ke gundukan. Tangga x 0,75 … 1,55 (keluar parit ke belakang). */
function paritGua() {
  const isi = lembar();
  const XG = -.65, LG = .5, TG = 1.6;            // tengah, setengah lebar, tinggi pintu gua
  const XT = 1.15, LT = .4;                      // tangga
  // gundukan atap gua: bibir depan ditinggikan & didorong ke depan di sekitar pintu
  const punuk = (x, d, z) => {
    const k = mulus(-1.98, -1.1, x) * mulus(.95, -.15, x);
    if (d > -1.02) return [d, z];
    const jauh = mulus(-1.2, -2.0, d);
    return [d - .95 * k * jauh, z + .42 * k * mulus(-1.02, -1.35, d) * mulus(.1, 1.2, z)];
  };
  const kulit = tanahParit((u, d) => [-2 + 4 * u, d], 40, punuk, 7);
  // lubang gua + celah tangga dipotong dari tanah
  const lorong = `box(${f(LG * 2 + .1)},1.6,${f(TG + .06)}) | move(${XG},-1.72,${f((TG + .06) / 2 + .05)})`;
  const celah = pelatYZ([[.7, .06], [1.0, .06], [1.76, 1.22], [2.9, 1.2], [2.9, 2.6], [.7, 2.6]], LT * 2 + .06, XT);
  isi.tambah('tanah', `${kulit.bentuk} | cut(${lorong}) | cut(${celah}) | smooth(42)`, TANAH);

  isiParit(isi, [{ t0: () => -2, t1: 2, dua: true, taruh: (t, d) => [t, d], arah: 0 }], {
    benih: 21,
    jedaDepan: [[XG - LG - .1, XG + LG + .1]], jedaBelakang: [[XT - LT - .06, XT + LT + .06]],
    jedaKarung: [[XG - LG - .3, XG + LG + .3]], jedaKarungBelakang: [[XT - LT - .12, XT + LT + .12]]
  });

  // --- kusen kayu gelondong persegi: 3 portal makin ke dalam ---
  [[-.93, 1], [-1.62, .97], [-2.3, .97]].forEach(([y, k], i) => {
    const w = LG * k, t = TG;
    isi.tambah(`portal${i}`, satu([
      kotak(.14, .14, t - .1, XG - w - .0, y, .05 + (t - .1) / 2, .012), kotak(.14, .14, t - .1, XG + w + .0, y, .05 + (t - .1) / 2, .012),
      kotak(LG * 2 + (i ? .14 : .5), .16, .16, XG, y, t + .02, .014)
    ]), i ? KAYU_BASAH : KAYU);
  });
  // dinding & atap lorong dari papan, dinding ujung gelap
  isi.salin('papan_lorong', bentukPapan(1.44, .026, .17), KAYU_BASAH, [-1, 1].flatMap(s => deret(.16, 1.5, 8).map((z, k) => [XG + s * (LG + .035), -1.65, z, 0, 0, 90 + (k % 2 ? .4 : -.4)])));
  isi.salin('atap_lorong', bentukPapan(1.02, .17, .03), KAYU_TUA, deret(-1.02, -2.3, 8).map(y => [XG, y, TG + .035]));
  isi.tambah('ujung_lorong', kotak(LG * 2 + .06, .04, TG, XG, -2.42, .05 + TG / 2), HITAM);
  isi.salin('lantai_lorong', bentukPapan(.94, .15, .03), KAYU_LAPUK, deret(-1.02, -2.32, 9).map((y, k) => [XG, y, .075, 0, 0, k % 2 ? 1 : -1]));
  // ambang pintu + tirai kanvas tergulung separuh
  isi.tambah('ambang', kotak(.98, .2, .09, XG, -.86, .1, .012), KAYU);
  const tirai = lipat => `sheet([${deret(0, 1, 6).map(v => `[${deret(-.46, -.02, 14).map((x, i) => P(XG + x, -.835 + lipat * .022 * Math.sin(i * 1.5) * (.3 + v) - .03 * v, 1.52 - v * 1.12)).join(',')}]`).join(',')}], t=0.008) | smooth(60)`;
  isi.tambah('tirai', tirai(1), KANVAS);
  isi.tambah('tirai_gulung', `${bubut([[0, -.27], [.04, -.27], [.05, -.25], [.045, 0], [.052, .24], [.04, .27], [0, .27]], 16)} | rot(0,90,0) | move(${f(XG + .24)},-0.835,1.5) | add(${cincin(.05, .006, XG + .1, -.835, 1.5, [0, 90, 0], 16, 6)}) | add(${cincin(.05, .006, XG + .38, -.835, 1.5, [0, 90, 0], 16, 6)})`, KANVAS);
  // karung menahan atap pintu: dua baris di atas balok
  const karung = [];
  deret(-1.35, .05, 4).forEach((x, i) => karung.push([x, -1.12, 1.83, 0, 1, 1, 1], [x + .1, -1.42, 2.02 + (i % 2) * .01, 4, 1, 1, 1]));
  deret(-1.12, -.18, 3).forEach(x => karung.push([x, -1.2, 1.96, 0, 1, 1, 1]));
  pasangKarung(isi, karung, 33, 'karung_atap');
  // lentera kecil di tiang pintu
  isi.tambah('lentera', `${tabung(.045, .03, XG + LG + .02, -.78, 1.17, 'z', 18)} | add(${tabung(.05, .02, XG + LG + .02, -.78, 1.3, 'z', 18)}) | add(cone(0.045,0.018,0.04,segs=18) | move(${f(XG + LG + .02)},-0.78,1.33)) | add(${pipa(halus([[XG + LG + .02, -.735, 1.29], [XG + LG + .02, -.74, 1.4], [XG + LG + .02, -.8, 1.42], [XG + LG + .02, -.825, 1.29]], 4), .005)})`, BESI);
  isi.tambah('lentera_kaca', tabung(.034, .11, XG + LG + .02, -.78, 1.235, 'z', 18), M('skyglass', '#ffc266', .3));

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
  hiasLereng(isi, kulit, 34, 22, (x, y) => !(y > .7 && Math.abs(x - XT) < .62));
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
  const luar = a => 2.15 + .24 * rata(Math.cos(a) * 1.5 + 4, Math.sin(a) * 1.5) + .1 * rata(Math.cos(a) * 3.6, Math.sin(a) * 3.6 + 8);
  const bibir = a => 1.2 + .13 * rata(Math.cos(a) * 1.3, Math.sin(a) * 1.3 + 2) + .05 * rata(Math.cos(a) * 3.2, Math.sin(a) * 3.2);
  const puncak = a => .44 + .15 * rata(Math.cos(a) * 1.4 + 6, Math.sin(a) * 1.4) + .09 * rata(Math.cos(a) * 3.4 + 1, Math.sin(a) * 3.4);
  const tinggi = (x, y) => {
    const d = Math.hypot(x, y), a = Math.atan2(y, x), rb = bibir(a), rl = luar(a), h = puncak(a);
    const kasar = .07 * rata(x * 2.4, y * 2.4) + .035 * rata(x * 4.6 + 3, y * 4.6);
    if (d < rb) {
      const t = d / rb;
      return .03 + (h - .03) * Math.pow(t, 2.3) + kasar * mulus(.15, .6, t) * .8;
    }
    const t = jepit((d - rb) / (rl - rb), 0, 1);
    return .004 + h * Math.pow(1 - t, 1.75) + kasar * (1 - t) * mulus(0, .2, t + .1);
  };
  isi.tambah('tanah', gundukan(luar, 76, 22, tinggi, .85), TANAH);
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
    const pasang = e => `${e} | move(0,${-W / 2},0) | rot(0,0,${s * 90}) | move(${X},0,0)`;
    isi.tambah(`kusen${s}`, pasang(satu([kotak(w + .12, .07, .06, 0, -.01, z + h / 2 + .02, .006), kotak(w + .18, .12, .05, 0, -.03, z - h / 2 - .02, .006), kotak(.06, .07, h, -w / 2 - .02, -.01, z, .005), kotak(.06, .07, h, w / 2 + .02, -.01, z, .005), kotak(.028, .035, h, 0, .01, z), kotak(w, .035, .028, 0, .01, z)])), KAYU_MUDA);
    isi.tambah(`kaca${s}`, pasang(kotak(w, .008, h, 0, .02, z)), KACA);
  });
  // pintu terbuka ke luar, engsel kiri; meja & bangku di dalam
  isi.tambah('kusen_pintu', satu([kotak(.06, .08, 2.02, X - .32, -W / 2 - .01, D0 + 1.0, .005), kotak(.06, .08, 2.02, X + .48, -W / 2 - .01, D0 + 1.0, .005), kotak(.9, .08, .07, X + .08, -W / 2 - .01, D0 + 1.94, .006)]), KAYU_MUDA);
  const daun = e => `${e} | rot(0,0,-112) | move(${X - .31},${-W / 2 - .05},0)`;
  isi.tambah('r_pintu_daun', daun(satu(deret(.075, .665, 5).map(x => kotak(.142, .026, 1.86, x, 0, D0 + .97, .003)))), HIJAU_KAYU);
  isi.tambah('r_pintu_palang', daun(satu([kotak(.72, .02, .1, .37, .022, D0 + .3, .004), kotak(.72, .02, .1, .37, .022, D0 + 1.6, .004), batangKotak([.08, .022, D0 + .36], [.66, .022, D0 + 1.54], .018, .09)])), KAYU_MUDA);
  isi.tambah('r_pintu_gagang', daun(`${tabung(.02, .05, .66, -.035, D0 + .98, 'y', 14)} | add(${bulat(.028, .02, .028, .66, -.068, D0 + .98, 14)})`), KUNINGAN);
  isi.tambah('meja', `${kotak(.42, 1.1, .035, X + .4, 0, D0 + .88, .005)} | add(${kotak(.03, .3, .3, X + .56, -.3, D0 + .72)}) | add(${kotak(.03, .3, .3, X + .56, .3, D0 + .72)})`, KAYU);
  isi.tambah('bangku', `${tabung(.16, .035, X - .22, .28, D0 + .48, 'z', 22)} | add(${satu([45, 135, 225, 315].map(a => batangBulat([X - .22 + .1 * Math.cos(rad(a)), .28 + .1 * Math.sin(rad(a)), D0 + .47], [X - .22 + .16 * Math.cos(rad(a)), .28 + .16 * Math.sin(rad(a)), D0], .016, 8)))})`, KAYU);
  // atap limas menjorok + cerobong kompor + lampu di atas pintu
  isi.tambah('ring_atap', satu([-1, 1].flatMap(s => [kotak(W + .12, .08, .1, X, s * (W / 2), D0 + T + .02, .006), kotak(.08, W + .12, .1, X + s * (W / 2), 0, D0 + T + .02, .006)])), KAYU_TUA);
  const atap = lembar();
  atapLimas(atap, 'atap', .92, .52, 0, 9);
  isi.L.push(...atap.L.map(b => geserBaris(b, X, 0, D0 + T + .0)));
  isi.tambah('cerobong', `${tabung(.055, .75, X + .38, .3, D0 + T + .5, 'z', 18)} | add(cone(0.12,0.02,0.09,segs=18) | move(${X + .38},0.3,${f(D0 + T + .905)})) | add(${tabung(.075, .03, X + .38, .3, D0 + T + .62, 'z', 18)})`, GELAP);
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
  isi.tambah('r_palang_tali', pipa(halus([[UJUNG - .12, PY, PZ - .04], [UJUNG - .11, PY - .02, PZ - .3], [UJUNG - .14, PY + .01, PZ - .55]], 5), .009), TALI);
  // tiang sangga berbentuk garpu di ujung jauh
  isi.tambah('sangga', `${kotak(.1, .1, .92, UJUNG - .22, PY, .46, .01)} | add(${kotak(.4, .4, .08, UJUNG - .22, PY, .04, .012)}) | add(${satu([-1, 1].map(s => batangKotak([UJUNG - .22, PY + s * .02, .88], [UJUNG - .22, PY + s * .11, 1.16], .06, .035)))})`, KAYU_TUA);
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

  // --- lantai: balok bawah + papan, lubang naik di belakang kanan ---
  const S = 1.4;
  isi.tambah('balok_lantai', satu([...[-1.0, -.33, .33, 1.0].map(x => kotak(.09, 2 * S, .13, x, 0, ZL - .02, .008)), ...[-1, 1].map(s => kotak(2 * S, .1, .14, 0, s * A, ZL - .15, .008))]), KAYU_TUA);
  isi.salin('papan_lantai', bentukPapan(1, .165, .035), KAYU_LAPUK, deret(-S + .083, S - .083, 16).flatMap((y, i) => y > .62
    ? [[-.45, y, ZL + .062, 0, 0, .3, 1.9, 1, 1], [1.28, y, ZL + .062, 0, 0, 0, .24, 1, 1]]
    : [[0, y, ZL + .062, 0, 0, i % 2 ? .3 : -.3, 2 * S, 1, 1]]));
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

  // --- atap limas papan + ring balok ---
  isi.tambah('ring_atap', satu([-1, 1].flatMap(s => [kotak(2 * S + .1, .1, .12, 0, s * (S - .1), TA + .03, .008), kotak(.1, 2 * S + .1, .12, s * (S - .1), 0, TA + .03, .008)])), KAYU_TUA);
  atapLimas(isi, 'atap', S + .32, .78, TA + .02, 13);

  // --- tangga kayu bersandar di belakang ---
  const naik = [[.83, 2.15, .02], [.83, S + .1, Z0 + .95]];
  const diTangga = (k, x) => [naik[0][0] + x, naik[0][1] + (naik[1][1] - naik[0][1]) * k, naik[0][2] + (naik[1][2] - naik[0][2]) * k];
  isi.tambah('tangga_ibu', satu([-.25, .25].map(x => batangKotak(diTangga(0, x), diTangga(1, x), .05, .09, .008))), KAYU);
  isi.salin('tangga_anak', 'cyl(0.022,0.52,segs=10,axis=x)', KAYU_MUDA, deret(.055, .93, 15).map(k => diTangga(k, 0)));

  // --- perlengkapan lantai: lampu sorot kecil di pagar depan, lonceng, karung di sudut ---
  const lampu = e => `${e} | rot(14,0,-18) | move(-0.62,${-S + .02},${f(Z0 + 1.16)})`;
  isi.tambah('sorot_badan', lampu(`${bubut([[0, .17], [.07, .16], [.13, .1], [.155, .02], [.16, -.06], [.17, -.065], [.17, -.09], [.15, -.09], [.145, .0], [0, .05]], 28)} | rot(-90,0,0)`), HIJAU_TUA);
  isi.tambah('sorot_kaca', lampu('cyl(0.15,0.012,segs=28,axis=y) | move(0,-0.075,0)'), M('skyglass', '#e9e4cc', .25));
  isi.tambah('sorot_kaki', `${tabung(.02, .16, -.62, -S + .04, Z0 + .98, 'z', 12)} | add(${pipa(halus([[-.8, -S + .06, Z0 + 1.16], [-.79, -S + .05, Z0 + 1.05], [-.62, -S + .04, Z0 + 1.0], [-.45, -S - .0, Z0 + 1.05], [-.44, -S - .02, Z0 + 1.16]], 4), .012)})`, BESI);
  isi.tambah('lonceng', `${bubut([[0, .0], [.075, 0], [.062, .03], [.05, .09], [.035, .115], [0, .125]], 22)} | move(1.0,-0.85,5.22)`, KUNINGAN);
  isi.tambah('lonceng_gantung', `${tabung(.007, .24, 1.0, -.85, 5.45, 'z', 8)} | add(${bulat(.016, .016, .02, 1.0, -.85, 5.21, 10)}) | add(${kotak(.07, 2.5, .07, 1.0, 0, TA - .0, .006)})`, BESI);
  pasangKarung(isi, [[-1.0, -1.06, Z0 + .07, 4], [-.46, -1.08, Z0 + .07, -3], [.1, -1.07, Z0 + .07, 2], [-.74, -1.07, Z0 + .2, 0], [-.2, -1.06, Z0 + .2, 5]], 44);
  return isi.L;
}

/* ---------- bunker-beton-kecil: pillbox segi delapan 4,4 × 4,0 m, tinggi ±2,5 m ----------
   Tiga celah tembak bertangga (depan, serong kiri, serong kanan), pintu baja di belakang, atap tebal membulat. */
function bunkerBetonKecil() {
  const isi = lembar();
  const luar = [[-1.05, -1.95], [1.05, -1.95], [2.15, -.85], [2.15, 1.1], [1.45, 1.8], [-1.45, 1.8], [-2.15, 1.1], [-2.15, -.85]];
  const kecil = (p, k) => p.map(([x, y]) => {
    const l = Math.hypot(x, y);
    return [x * (1 - k / l), y * (1 - k / l)];
  });
  const T = 1.95;
  const n = derau(17);

  // --- dinding: lima lapis cor dengan garis cetakan halus, rongga dalam, celah, pintu ---
  const lapis = deret(0, T, 6).slice(0, 5).map((z, i) => `extrude2d(${titik(kecil(luar, [.0, .012, .003, .014, .005][i]))}, z0=${f(z)}, z1=${f(z + T / 5 + .001)})`);
  const rongga = `extrude2d(${titik(kecil(luar, .55))}, z0=0.06, z1=${T + 1})`;
  // celah tembak bertangga: makin ke luar makin lebar
  const celah = (sudut, jarak) => satu([[.5, .16, .9], [.78, .26, .42], [1.06, .38, .2]].map(([w, h, d], i) => `box(${w},${d},${h}) | move(0,${f(-[.0, .02, .0][i] - jarak + [.3, .19, .08][i])},1.28)`)) + ` | rot(0,0,${sudut})`;
  const muka = [[0, 1.95], [45, 2.13], [-45, 2.13]];
  const pintu = `box(0.92,1.4,1.72) | move(0.35,1.8,0.93)`;
  const gompal = [[1.62, -1.42, 1.72, .28, 1], [-2.17, -.3, .5, .2, 2], [2.17, .4, 1.5, .17, 3], [-1.1, -1.97, .75, .2, 4], [.55, -1.98, .5, .13, 5], [-1.75, 1.5, 1.2, .2, 6], [2.16, -.5, .35, .16, 2]];
  const peluru = [[-.85, -1.94, 1.6], [-.7, -1.94, 1.05], [.72, -1.94, 1.55], [.9, -1.94, 1.0], [.2, -1.94, .82], [-.35, -1.94, .55], [-.2, -1.94, 1.72]];
  isi.tambah('dinding', `${satu(lapis)} | cut(${rongga}) | ${muka.map(([a, d]) => `cut(${celah(a, d)})`).join(' | ')} | cut(${pintu}) | ${gompal.map(([x, y, z, s, v]) => `cut(${bentukBongkah(v + 30, .9)} | scale(${s},${s},${s}) | move${P(x, y, z)})`).join(' | ')} | ${peluru.map(([x, y, z], i) => `cut(sphere(${.035 + (i % 3) * .012},segs=10) | move${P(x, y, z)})`).join(' | ')} | smooth(28)`, BETON);
  isi.tambah('lantai', `extrude2d(${titik(kecil(luar, .5))}, z0=0, z1=0.07)`, BETON_TUA);
  isi.tambah('gelap_dalam', `box(2.6,0.04,1.8) | move(0,0.55,0.97)`, HITAM);
  // tulangan besi mencuat di gompalan besar
  isi.tambah('tulangan', satu([pipa(halus([[1.5, -1.2, 1.62], [1.62, -1.42, 1.66], [1.78, -1.5, 1.8]], 4), .012), pipa(halus([[1.42, -1.32, 1.8], [1.56, -1.5, 1.78], [1.6, -1.68, 1.7]], 4), .012), pipa(halus([[1.72, -1.15, 1.75], [1.78, -1.32, 1.74], [1.95, -1.36, 1.68]], 4), .012), pipa(halus([[-2.0, -.32, .52], [-2.16, -.28, .5], [-2.24, -.2, .56]], 4), .011)]), KARAT);

  // --- atap: pelat tebal menjorok, tepi dibulatkan bertahap, kubah landai ---
  const tepi = (k, z) => `(${f(z)},${titik(kecil(luar, k))})`;
  isi.tambah('atap', `loft([${[tepi(-.16, 1.94), tepi(-.2, 1.98), tepi(-.2, 2.2), tepi(-.17, 2.28), tepi(-.08, 2.35), tepi(.12, 2.4), tepi(.6, 2.45), tepi(1.2, 2.47)].join(',')}],exact=true) | cut(${bentukBongkah(41, .8)} | scale(0.3,0.26,0.2) | move(-1.35,-1.95,2.34)) | cut(${bentukBongkah(42, .8)} | scale(0.22,0.3,0.2) | move(2.3,0.5,2.3)) | cut(${bentukBongkah(43, .8)} | scale(0.2,0.2,0.16) | move(0.7,-2.12,2.02)) | smooth(24)`, BETON);
  isi.tambah('atap_alur', `loft([${[tepi(-.206, 2.05), tepi(-.206, 2.085)].join(',')}],exact=true)`, BETON_TUA);

  // --- bingkai baja celah + tutup celah terangkat ---
  muka.forEach(([a, d], i) => {
    const pasang = e => `${e} | rot(0,0,${a})`;
    isi.tambah(`celah_bingkai${i}`, pasang(`box(0.58,0.04,0.24) | cut(box(0.48,0.2,0.14)) | move(0,${f(-d + .33)},1.28)`), KARAT_TUA);
    isi.tambah(`celah_tutup${i}`, pasang(`box(0.98,0.025,0.3) | rot(-62,0,0) | move(0,${f(-d - .1)},1.6) | add(${satu([-.35, .35].map(x => tabung(.02, .12, x, -d + .02, 1.53, 'x', 12)))})`), BESI);
  });

  // --- pintu baja belakang: kusen, daun terbuka sedikit, roda pengunci, tangga masuk ---
  isi.tambah('kusen_pintu', satu([kotak(.08, .3, 1.76, -.14, 1.72, .93, .01), kotak(.08, .3, 1.76, .84, 1.72, .93, .01), kotak(1.06, .3, .09, .35, 1.72, 1.83, .01)]), BESI);
  const daun = e => `${e} | rot(0,0,38) | move(-0.1,1.86,0)`;
  isi.tambah('r_pintu_daun', daun(`${kotak(.88, .05, 1.66, .45, 0, .92, .012)} | add(${kotak(.8, .07, .07, .45, 0, .45, .01)}) | add(${kotak(.8, .07, .07, .45, 0, 1.4, .01)})`), M('paint', '#66705c', .65, .1));
  isi.tambah('r_pintu_kunci', daun(`${cincin(.11, .013, .5, .08, .95, [90, 0, 0], 24, 8)} | add(${satu([0, 60, 120].map(a => `box(0.21,0.014,0.016) | rot(0,${a},0) | move(0.5,0.08,0.95)`))}) | add(${tabung(.02, .1, .5, .04, .95, 'y', 12)})`), BAJA);
  isi.tambah('r_pintu_paku', daun(satu(deret(.12, 1.7, 7).flatMap(z => [.05, .85].map(x => tabung(.014, .014, x, .03, z, 'y', 8))))), BAJA);
  isi.tambah('engsel', satu([.4, .95, 1.5].map(z => tabung(.028, .14, -.1, 1.87, z, 'z', 12))), BESI);
  isi.tambah('undakan', kotak(1.3, .45, .12, .35, 2.02, .06, .015), BETON_TUA);

  // --- atap belakang: pipa napas, periskop, tangga besi dinding samping ---
  isi.tambah('pipa_napas', satu([[-.9, .6], [-.5, .85]].map(([x, y], i) => pipa([[x, y, 2.4], ...busur(8, k => [x, y + .12 - .12 * Math.cos(Math.PI * k), 2.78 + i * .1 + .12 * Math.sin(Math.PI * k)]), [x, y + .24, 2.72 + i * .1]], .055, 14))), BESI);
  isi.tambah('periskop', `${tabung(.12, .1, .7, -.1, 2.5, 'z', 22)} | add(${tabung(.045, .42, .7, -.1, 2.68, 'z', 16)}) | add(${kotak(.1, .13, .13, .7, -.12, 2.92, .015)})`, HIJAU_TUA);
  isi.tambah('periskop_kaca', kotak(.07, .01, .07, .7, -.187, 2.93), KACA);
  isi.tambah('tangga_besi', satu(deret(.35, 1.8, 6).map(z => pipa([[2.12, .3, z], [2.27, .3, z], [2.27, .72, z], [2.12, .72, z]], .016))), KARAT);

  // --- urukan tanah di kiri-kanan + rumput + karung di dekat pintu ---
  [[-1, 51], [1, 57]].forEach(([s, b], i) => {
    const d = derau(b, 1);
    const jari = a => .95 * (1 + .25 * d(Math.cos(a) * 1.4, Math.sin(a) * 1.4 + 3)) * (1 + .75 * Math.abs(Math.sin(a)));
    const t = (x, y) => .72 * Math.pow(1 - jepit(Math.hypot(x, y) / jari(Math.atan2(y, x)), 0, 1), 1.15) * (1 + .22 * d(x * 2, y * 2)) + .035 * d(x * 3.6, y * 3.6);
    isi.tambah(`urukan${i}`, `${gundukan(jari, 40, 11, t)} | move(${s * 2.25},${s > 0 ? -.55 : .1},0)`, TANAH);
  });
  const r = acak(66);
  tebarBongkah(isi, 'puing', Array.from({ length: 30 }, (_, i) => {
    const a = r() * 6.28, k = 2.35 + r() * .7;
    return [Math.cos(a) * k * 1.05, Math.sin(a) * k - .05, .01, .03 + r() * r() * .1];
  }).filter(([x, y]) => !(y > 1.6 && Math.abs(x - .35) < .8)), BETON, 13);
  tebarRumput(isi, [[-2.7, -.6, .02, 1.3], [-3.0, .5, .02, 1.2], [2.9, -1.3, .02, 1.3], [3.0, .1, .02, 1.1], [-1.5, -2.0, 0, 1.2], [1.35, -2.2, 0, 1.1], [-1.9, 1.75, 0, 1.3], [2.0, 1.75, 0, 1.2], [-2.6, 1.1, .02, 1], [2.75, .8, .02, 1.2]], 9);
  pasangKarung(isi, [[-.72, 2.0, .07, 4], [-.75, 2.02, .2, -8], [-1.25, 2.05, .07, 6], [-.98, 2.02, .33, 3], [-1.22, 2.05, .2, 0], [1.42, 2.06, .07, 10], [1.45, 2.05, .2, -4]], 63);
  return isi.L;
}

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
  'bunker-beton-kecil': bunkerBetonKecil
};

const pilih = process.argv.slice(2);
const daftar = Object.keys(MEDAN).filter(k => !pilih.length || pilih.includes(k));
fs.mkdirSync(OUT, { recursive: true });
for (const k of daftar) {
  const kepala = `# ${k}: dibuat oleh tools/forma/kit-medan-perang.mjs; edit generatornya, bukan file ini.\n# Meter; x lebar, y dalam (depan = -y), z atas, tapak z = 0.`;
  fs.writeFileSync(`${OUT}/${k}.forma`, `${kepala}\n${MEDAN[k]().join('\n')}\n`);
}
console.log(`${daftar.length} aset medan perang ditulis`);
