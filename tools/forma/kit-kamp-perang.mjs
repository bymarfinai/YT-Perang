// Kit kamp & medan perang generik (Sculta/Forma) untuk stok adegan seri Opa Jenderal: kamp, reruntuhan, alam, benteng kuno.
// Pakai: node tools/forma/kit-kamp-perang.mjs [kunci …] → assets/forma/src/<kunci>.forma, lalu FORMA=… node tools/forma-build.mjs <kunci>
//
// Kontrak: meter ukuran asli, x = lebar, y = kedalaman (DEPAN = -y), z = atas, tapak z = 0.
// Bentuk generik dari ciri umum benda sejenis (perkiraan artistik, bukan tiruan satu benda tertentu).
// Tanpa logo, bendera, palang merah, angka, tulisan, atau lambang apa pun.
// Kain dan benda organik memakai banyak segmen: di engine pakai `halus: 38` di formaAktor supaya lekuknya mulus.
//
// PART GERAK / NYALA (node r_<id>_*). Koordinat di bawah koordinat Sculta (x, y, z); di engine = (x, z, -y),
// jadi titik putar diisi lewat `poros: {id: [x, z, -y]}` di formaAktor. Yang tertulis "nyala" cukup diatur cahayanya.
//   tenda-komando, tenda-bundar-kuno, meja-peta-lapangan : r_lampu  nyala (kaca lentera)
//   dapur-lapangan : r_roda0, r_roda1  gelinding sumbu x di (∓0,86, 0,1, 0,5), jari-jari 0,5 m
//                    r_api     nyala; pintu api kiri
//                    r_pintu   sumbu z di (0,065, -0,785), pintu api kanan
//                    r_tutup   sumbu x di (0, 0,075, 1,475); pose diam terbuka, putar +102° = tertutup
//   api-unggun-kamp : r_api    nyala + denyut skala dari tapak (0, 0, 0)
//   radio-lapangan : r_antena  goyang sumbu x/y di (-0,2, 0,09, 0,89)
//                    r_gagang  gagang bicara, diangkat (pusat 0,31, -0,13, 0,49); r_lampu  nyala
//   jemuran-seragam : r_kain0 … r_kain5  ayun sumbu x di tali, y = 0, z = 1,95 - 0,13 × (1 - (x / 2,1)²);
//                    x = -1,6 / -0,86 / -0,12 / 0,56 / 1,0 / 1,62
//   pos-medis-perlengkapan : r_tutup  sumbu x di (-0,36, 0,3, 1,04); pose diam terbuka, putar +104° = tertutup
//   lampu-sorot-lapangan : r_garpu  putar sumbu z di (0, 0); r_kepala  angguk sumbu x di (0, 0, 1,45);
//                    r_lampu  nyala, kaca depan. Pakai `anak: {kepala: 'garpu', lampu: 'kepala'}`
//   rumah-kampung-terbakar : r_bara  nyala
//   gerbang-benteng-kayu : r_daun0, r_daun1  sumbu z di (-1,5, 0) dan (1,5, 0); r_palang  diangkat dulu ke +z
//   gardu-ronda : r_kentongan  ayun sumbu x di (0,62, -1,12, 2,35)
//   gerobak-perbekalan : r_fl, r_fr  gelinding sumbu x di (∓0,8, -1,05, 0,45); r_rl, r_rr di (∓0,8, 1,05, 0,58)
//   panji-polos : r_panji  ayun sumbu x di (0, -0,07, 4,2)
//
// MODUL SAMBUNG sepanjang x: pagar-kayu-rusak 4 m, jembatan-kayu-darurat 6 m, jembatan-hancur 9 m (geladak sama),
//   benteng-pagar-kayu 4 m, gerbang-benteng-kayu 5 m, rintangan-bambu-runcing 4 m, benteng-batu-kolonial 6 m.
// Ukuran dan rincian adalah perkiraan wajar untuk benda sejenis.
import fs from 'node:fs';

const OUT = 'assets/forma/src';

/* ------------------------------------------------------------------ alat bantu angka & teks */
const f = (n) => +(+n).toFixed(3);
const P = (...a) => `(${a.map(f).join(',')})`;
const daftar = (ps) => `[${ps.map((p) => P(...p)).join(',')}]`;
const RAD = Math.PI / 180;
const campur = (a, b, t) => a + (b - a) * t;
const campur3 = (a, b, t) => a.map((v, i) => campur(v, b[i], t));
const jarak = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
const mulus = (a, b, x) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const barisan = (a, b, n) => Array.from({ length: n }, (_, i) => (n < 2 ? (a + b) / 2 : a + ((b - a) * i) / (n - 1)));

// acak berbenih: hasil generator selalu sama
function acakBenih(benih) {
  let s = benih >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// lengkung halus lewat titik kendali (Catmull-Rom)
function lengkung(titik, langkah = 4) {
  const hasil = [];
  const ambil = (i) => titik[Math.max(0, Math.min(titik.length - 1, i))];
  for (let i = 0; i < titik.length - 1; i++) {
    for (let k = 0; k < langkah; k++) {
      const t = k / langkah;
      const [a, b, c, d] = [ambil(i - 1), ambil(i), ambil(i + 1), ambil(i + 2)];
      hasil.push(
        b.map(
          (_, j) =>
            0.5 *
            (2 * b[j] +
              (c[j] - a[j]) * t +
              (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t +
              (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3),
        ),
      );
    }
  }
  hasil.push(titik[titik.length - 1]);
  return hasil;
}

/* ------------------------------------------------------------------ bahan (warna sRGB; nama = kontrak tekstur engine) */
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const M = (nama, warna, kasar = 0.85, logam = 0) =>
  `mat("${nama}", color=${P(...hex(warna))}, roughness=${kasar}, metallic=${logam})`;
const B = {
  kanvas: M('canvas', '#8a8560', 0.95),
  kanvasTua: M('canvas', '#6b6847', 0.95),
  kanvasKrem: M('canvas', '#c2b48c', 0.95),
  kanvasPutih: M('canvas', '#c6bda3', 0.95),
  kanvasPutih2: M('canvas', '#b3a98c', 0.95),
  terpal: M('canvas', '#5f6b4a', 0.95),
  terpalCoklat: M('canvas', '#8b7350', 0.95),
  selimut: M('canvas', '#6e7268', 0.95),
  selimutGaris: M('canvas', '#9a8f74', 0.95),
  selimutCoklat: M('canvas', '#7b5a3f', 0.95),
  karung: M('sack', '#a68c5f', 0.97),
  karungTua: M('sack', '#8a7248', 0.97),
  tali: M('rope', '#b29c6c', 0.95),
  taliTua: M('rope', '#7d6a45', 0.95),
  kayu: M('oak', '#8f6b42'),
  kayuMuda: M('wood', '#b18d5b'),
  kayuTua: M('oak', '#5f4429'),
  kayuAbu: M('planks', '#857560'),
  kayuAbu2: M('planks', '#6f604d'),
  papan: M('planks', '#8f7049'),
  papan2: M('planks', '#7b5e3b'),
  kulitKayu: M('wood', '#6b5239', 0.95),
  kulitKayu2: M('wood', '#7c6246', 0.95),
  isiKayu: M('wood', '#c39d66', 0.9),
  bambu: M('wood', '#bfa35c', 0.65),
  bambuTua: M('wood', '#98803f', 0.7),
  bambuHijau: M('wood', '#8d9650', 0.65),
  isiBambu: M('wood', '#e2d3a0', 0.8),
  rumbia: M('rope', '#9c8353', 0.97),
  rumbia2: M('rope', '#84703f', 0.97),
  rumbia3: M('rope', '#6d5b38', 0.97),
  besi: M('iron', '#55585a', 0.55, 0.15),
  besiTua: M('iron', '#3b3c3d', 0.65, 0.15),
  karat: M('rust', '#7a4527', 0.9, 0.05),
  seng: M('zinc', '#8c9090', 0.5, 0.15),
  kaleng: M('zinc', '#a3a49c', 0.4, 0.15),
  kuningan: M('brass', '#b8923f', 0.35, 0.3),
  hijau: M('olive', '#59603e', 0.6, 0.05),
  hijauTua: M('olive', '#454b31', 0.65, 0.05),
  hitam: M('black', '#232323', 0.6),
  krem: M('paint', '#d8c9a0', 0.7),
  putih: M('paint', '#e4dfd0', 0.6),
  merahTua: M('paint', '#8c3b2c', 0.6),
  kulit: M('leather', '#6e4527', 0.7),
  kertas: M('paper', '#e2d3a8', 0.9),
  kaca: M('glass', '#2b3a40', 0.12),
  lampu: M('skyglass', '#ffce82', 0.3),
  batu: M('stone', '#847d71', 0.95),
  batu2: M('stone', '#736c61', 0.95),
  batu3: M('stone', '#968e7f', 0.95),
  bata: M('brick', '#80452f', 0.95),
  bata2: M('brick', '#6c3828', 0.95),
  bata3: M('brick', '#8f533b', 0.95),
  plester: M('plaster', '#c9bca0', 0.95),
  plester2: M('plaster', '#b4a78c', 0.95),
  beton: M('concrete', '#8f8a7e', 0.95),
  beton2: M('concrete', '#7a756a', 0.95),
  genteng: M('tiles', '#8f4a31', 0.9),
  genteng2: M('tiles', '#7a3d2a', 0.9),
  genteng3: M('tiles', '#a1573a', 0.9),
  tanah: M('soil', '#75603f', 1),
  puing: M('soil', '#80705a', 1),
  arang: M('wood', '#2b2623', 0.98),
  arang2: M('wood', '#3b332d', 0.98),
  arangAbu: M('wood', '#5a524a', 0.98),
  abu: M('soil', '#6b665f', 1),
  bara: M('skyglass', '#ff6a24', 0.4),
  apiLuar: M('skyglass', '#ff8a2a', 0.4),
  apiDalam: M('skyglass', '#ffd76a', 0.4),
  rumput: M('grass', '#6f7a3f', 0.95),
  rumput2: M('grass', '#8a8648', 0.95),
};

/* ------------------------------------------------------------------ bentuk dasar */
const kotak = (w, d, t, bevel = 0) => `box${P(w, d, t)}${bevel ? ` | bevel(sharp,${f(bevel)})` : ''}`;
const silinder = (r, t, seg = 14, sumbu = 'z') => `cyl(${f(r)},${f(t)},segs=${seg},axis=${sumbu})`;
const kerucut = (r0, r1, t, seg = 12) => `cone(${f(r0)},${f(r1)},${f(t)},segs=${seg})`;
const bola = (a, b, c, seg = 16) => `sphere(1,segs=${seg}) | scale${P(a, b, c)}`;
const cincin = (R, r, seg = 20, rusuk = 6) => `torus(${f(R)},${f(r)},segs=${seg},rings=${rusuk})`;
const pipa = (titik, r, seg = 6) => `tube(${daftar(titik)}, r=${f(r)}, segs=${seg})`;
const bubut = (profil, seg = 20) => `revolve(${daftar(profil)}, segs=${seg})`;
const gelang = (r0, r1, t, seg = 24) => `pipe(${f(r1)},${f(r0)},${f(t)},segs=${seg})`; // cincin pejal; pusat di tengah
const pelat = (poligon, z0, z1) => `extrude2d(${daftar(poligon)}, z0=${f(z0)}, z1=${f(z1)})`;
const geser = (bentuk, x, y, z) => `${bentuk} | move${P(x, y, z)}`;
const putar = (bentuk, rx, ry, rz) => `${bentuk} | rot${P(rx, ry, rz)}`;

// rot() Sculta = x dulu, lalu y, lalu z
const arahX = (a, b, guling = 0) => {
  const L = jarak(a, b);
  return [guling, -Math.asin((b[2] - a[2]) / L) / RAD, Math.atan2(b[1] - a[1], b[0] - a[0]) / RAD];
};
const arahZ = (a, b) => {
  const L = jarak(a, b);
  return [0, Math.acos((b[2] - a[2]) / L) / RAD, Math.atan2(b[1] - a[1], b[0] - a[0]) / RAD];
};
// balok/papan dari titik a ke b: w = lebar, t = tebal
const balok = (a, b, w, t, guling = 0, bevel = 0) => {
  const m = campur3(a, b, 0.5);
  return `${kotak(jarak(a, b), w, t, bevel)} | rot${P(...arahX(a, b, guling))} | move${P(...m)}`;
};
// batang bulat meruncing dari a ke b
const batang = (a, b, r0, r1 = r0, seg = 10) => {
  const m = campur3(a, b, 0.5);
  return `${kerucut(r0, r1, jarak(a, b), seg)} | align_z0(${f(-jarak(a, b) / 2)}) | rot${P(...arahZ(a, b))} | move${P(...m)}`;
};
// papan dengan ujung +x patah bergerigi; pangkal di x = 0
const poligonPatah = (L, w, acak, dua = false) => {
  const gerigi = (arah) =>
    barisan(0, 1, 7).map((v, i) => [arah * (i % 2 ? 0.02 : 0.1 + acak() * 0.16) * Math.min(1, L), (v - 0.5) * w]);
  const kanan = gerigi(-1).map(([x, y]) => [L + x, y]);
  const kiri = dua ? gerigi(1).reverse() : [[0, w / 2], [0, -w / 2]];
  return [...kanan, ...kiri];
};
const papanPatah = (a, b, w, t, acak, dua = false, guling = 0) =>
  `${pelat(poligonPatah(jarak(a, b), w, acak, dua), -t / 2, t / 2)} | rot${P(...arahX(a, b, guling))} | move${P(...a)}`;
// tali kendur
const tali = (a, b, kendur, r = 0.012, n = 7) =>
  pipa(
    barisan(0, 1, n).map((t) => {
      const p = campur3(a, b, t);
      p[2] -= kendur * 4 * t * (1 - t);
      return p;
    }),
    r,
    5,
  );
// kain: fungsi (u, v) ∈ [0,1]² → [x, y, z]
const kain = (fungsi, nu, nv, tebal = 0.012) =>
  `sheet([${barisan(0, 1, nu)
    .map((u) => daftar(barisan(0, 1, nv).map((v) => fungsi(u, v))))
    .join(',')}], t=${f(tebal)})`;
// selubung tertutup melingkar: tiap baris = satu cincin titik
const selubung = (cincinTitik, tebal = 0.012) =>
  `sheet([${cincinTitik.map((r) => daftar(r)).join(',')}], t=${f(tebal)}, closed=true)`;
// batang organik: penampang tak rata yang disapu sepanjang jalur
const dahan = (jalur, r, skala, acak, seg = 10, bentol = 0.12) => {
  const penampang = barisan(0, 360, seg + 1)
    .slice(0, seg)
    .map((a) => {
      const R = r * (1 - bentol + acak() * bentol * 2);
      return [R * Math.cos(a * RAD), R * Math.sin(a * RAD)];
    });
  return `sweep(${daftar(penampang)}, ${daftar(jalur)}, scales=[${skala.map(f).join(',')}])`;
};
const batuan = (a, b, c, benih, halus = 1, kasar = 0.16) =>
  `icosphere(1,${halus}) | deform("noise", amount=${kasar}, scale=1.4, octaves=2, seed=${benih}) | scale${P(a, b, c)}`;

// matriks putar 3×3 (x dulu, y, lalu z) dan kebalikannya, untuk menggabung kerangka bertingkat
const matriksPutar = (rx, ry, rz) => {
  const [a, b, c] = [rx * RAD, ry * RAD, rz * RAD];
  const [ca, sa, cb, sb, cc, sc] = [Math.cos(a), Math.sin(a), Math.cos(b), Math.sin(b), Math.cos(c), Math.sin(c)];
  return [
    [cb * cc, sa * sb * cc - ca * sc, ca * sb * cc + sa * sc],
    [cb * sc, sa * sb * sc + ca * cc, ca * sb * sc - sa * cc],
    [-sb, sa * cb, ca * cb],
  ];
};
const kaliMatriks = (a, b) => a.map((baris) => [0, 1, 2].map((j) => baris[0] * b[0][j] + baris[1] * b[1][j] + baris[2] * b[2][j]));
const kaliTitik = (m, p) => m.map((baris) => baris[0] * p[0] + baris[1] * p[1] + baris[2] * p[2]);
const sudutMatriks = (m) => {
  const b = Math.asin(Math.max(-1, Math.min(1, -m[2][0])));
  if (Math.abs(Math.cos(b)) < 1e-5) return [Math.atan2(-m[1][2], m[1][1]) / RAD, b / RAD, 0];
  return [Math.atan2(m[2][1], m[2][2]) / RAD, b / RAD, Math.atan2(m[1][0], m[0][0]) / RAD];
};

/* ------------------------------------------------------------------ penampung satu aset */
class Aset {
  constructor(benih) {
    this.baris = [];
    this.nomor = 0;
    this.acak = acakBenih(benih);
    this.akhiran = '';
    this.kerangka = []; // kerangka lokal aktif, dari dalam ke luar
    this.antreanBambu = [];
  }
  antara(a, b) {
    return a + (b - a) * this.acak();
  }
  pilih(a) {
    return a[Math.floor(this.acak() * a.length) % a.length];
  }
  tambah(nama, bentuk, bahan) {
    this.nomor += 1;
    this.baris.push(`${nama}_${this.nomor} = ${bentuk}${this.akhiran} | ${bahan}`);
  }
  // kerjakan isi() dalam kerangka lokal: diputar lalu digeser
  dalam([x, y, z], [rx, ry, rz], isi) {
    const lama = this.akhiran;
    this.akhiran = ` | rot${P(rx, ry, rz)} | move${P(x, y, z)}${lama}`;
    this.kerangka.unshift({ putar: matriksPutar(rx, ry, rz), geser: [x, y, z] });
    isi();
    this.kerangka.shift();
    this.akhiran = lama;
  }
  // banyak salinan satu bentuk; letak = [x, y, z, rx, ry, rz, sx, sy, sz]
  salin(nama, bentuk, bahan, letak) {
    if (this.kerangka.length) {
      letak = letak.map(([x, y, z, rx = 0, ry = 0, rz = 0, ...skala]) => {
        let titik = [x, y, z];
        let m = matriksPutar(rx, ry, rz);
        for (const k of this.kerangka) {
          titik = kaliTitik(k.putar, titik).map((v, i) => v + k.geser[i]);
          m = kaliMatriks(k.putar, m);
        }
        return [...titik, ...sudutMatriks(m), ...skala];
      });
    }
    for (let i = 0; i < letak.length; i += 400) {
      const potong = letak.slice(i, i + 400);
      this.nomor += 1;
      const n = this.nomor;
      this.baris.push(`_m${n} = ${bentuk} | ${bahan}`);
      const at = daftar(potong.map((l) => l.slice(0, 3)));
      const rot = daftar(potong.map((l) => [l[3] ?? 0, l[4] ?? 0, l[5] ?? 0]));
      const skala = daftar(potong.map((l) => [l[6] ?? 1, l[7] ?? 1, l[8] ?? 1]));
      this.baris.push(`${nama}_${n} = inst(_m${n}, at=${at}, rot=${rot}, scale=${skala})`);
    }
  }
  // batang bambu beruas dari a ke b; dikumpulkan lalu ditulis sebagai salinan di selesai()
  bambu(a, b, r = 0.04, bahan = B.bambu, runcing = false) {
    if (this.akhiran) throw new Error('bambu() tidak bisa di dalam dalam()');
    this.antreanBambu.push({ a, b, r, bahan, runcing });
  }
  ikatan(p, r = 0.055, sumbu = 'z', bahan = B.taliTua) {
    const rot = sumbu === 'x' ? [0, 90, 0] : sumbu === 'y' ? [90, 0, 0] : [0, 0, 0];
    this.antreanIkat ??= [];
    this.antreanIkat.push([bahan, [...p, ...rot, r / 0.055, r / 0.055, 1]]);
  }
  selesai() {
    const kelas = [0.8, 1.6, 2.6, 4, 6];
    const kelompok = new Map();
    for (const { a, b, r, bahan, runcing } of this.antreanBambu) {
      const L = jarak(a, b);
      const K = kelas.reduce((x, y) => (Math.abs(Math.log(y / L)) < Math.abs(Math.log(x / L)) ? y : x));
      const kunci = `${K}|${runcing ? 1 : 0}|${bahan}`;
      if (!kelompok.has(kunci)) kelompok.set(kunci, []);
      kelompok.get(kunci).push([...a, ...arahZ(a, b), r / 0.05, r / 0.05, L / K]);
    }
    this.antreanBambu = [];
    for (const [kunci, letak] of kelompok) {
      const [K, runcing, bahan] = kunci.split('|').map((v, i) => (i < 2 ? +v : v));
      this.salin('bambu', bentukBambu(K, runcing), kunci.slice(kunci.indexOf('|', kunci.indexOf('|') + 1) + 1), letak);
    }
    const perBahan = new Map();
    for (const [bahan, l] of this.antreanIkat || []) {
      if (!perBahan.has(bahan)) perBahan.set(bahan, []);
      perBahan.get(bahan).push(l);
    }
    const lilit = `${cincin(0.055, 0.013, 10, 4)} | add(${geser(cincin(0.057, 0.013, 10, 4), 0, 0, 0.022)}) | add(${geser(cincin(0.055, 0.013, 10, 4), 0, 0, -0.022)})`;
    for (const [bahan, letak] of perBahan) this.salin('ikatan', lilit, bahan, letak);
    this.antreanIkat = [];
    return this.baris;
  }
}
// bambu panjang L (pangkal z = 0), ruas tiap ±0,36 m, ujung berlubang; runcing = ujung dipotong miring
function bentukBambu(L, runcing) {
  const n = Math.max(2, Math.round(L / 0.36));
  const profil = [[0, 0.015], [0.036, 0.015], [0.036, 0], [0.049, 0]];
  for (let i = 1; i < n; i++) {
    const z = (L * i) / n;
    profil.push([0.047, z - 0.02], [0.057, z - 0.004], [0.057, z + 0.006], [0.048, z + 0.022]);
  }
  if (!runcing) return bubut([...profil, [0.047, L], [0.036, L], [0.036, L - 0.02], [0, L - 0.02]], 9);
  return `${bubut([...profil, [0.045, L], [0.03, L], [0.03, L - 0.3], [0, L - 0.3]], 9)} | cut(${kotak(0.8, 0.4, 0.6)} | move(0,0,0.3) | rot(0,68,0) | move(0,0,${f(L - 0.12)}))`;
}

/* ------------------------------------------------------------------ perlengkapan kecil yang dipakai beberapa aset */
// pasak kayu tertancap miring, ujung atas menjauhi tenda (arah = sudut keluar, derajat)
function pasak(A, x, y, arah, bahan = B.kayu) {
  const dx = Math.cos(arah * RAD);
  const dy = Math.sin(arah * RAD);
  A.tambah('pasak', batang([x - dx * 0.03, y - dy * 0.03, 0], [x + dx * 0.07, y + dy * 0.07, 0.24], 0.022, 0.026, 7), bahan);
}
// lentera badai; bagian nyala memakai awalan nama `nyala`
function lentera(A, x, y, z, nyala = 'kaca_lentera', skala = 1) {
  const g = (b) => `${b} | scale${P(skala, skala, skala)} | move${P(x, y, z)}`;
  A.tambah('lentera_tangki', g(bubut([[0, 0], [0.08, 0], [0.085, 0.015], [0.08, 0.05], [0.04, 0.07], [0, 0.07]], 16)), B.hijauTua);
  A.tambah(nyala, g(bubut([[0, 0.075], [0.035, 0.075], [0.058, 0.115], [0.06, 0.16], [0.036, 0.215], [0, 0.215]], 16)), B.lampu);
  A.tambah('lentera_tutup', g(bubut([[0, 0.215], [0.06, 0.215], [0.062, 0.228], [0.034, 0.255], [0.034, 0.285], [0.044, 0.292], [0, 0.3]], 16)), B.hijauTua);
  for (const s of [-1, 1])
    A.tambah('lentera_pipa', g(pipa([[s * 0.075, 0, 0.05], [s * 0.088, 0, 0.12], [s * 0.086, 0, 0.21], [s * 0.05, 0, 0.255]], 0.008, 6)), B.hijauTua);
  A.tambah('lentera_gagang', g(pipa(barisan(0, 180, 9).map((a) => [0.09 * Math.cos(a * RAD), 0, 0.2 + 0.17 * Math.sin(a * RAD)]), 0.005, 5)), B.besi);
}
// peti papan bercelah + bingkai; pusat alas (x, y, z), putar sumbu z
function peti(A, x, y, z, w, d, h, rz = 0, bahan = B.papan, bahan2 = B.papan2) {
  A.dalam([x, y, z], [0, 0, rz], () => {
    A.tambah('peti_isi', geser(kotak(w - 0.05, d - 0.05, h - 0.03), 0, 0, h / 2), B.kayuTua);
    const n = Math.max(2, Math.round(h / 0.14));
    const hp = h / n - 0.012;
    for (let i = 0; i < n; i++) {
      const zz = (h * (i + 0.5)) / n;
      const b = i % 2 ? bahan : bahan2;
      for (const s of [-1, 1]) {
        A.tambah('peti_papan', geser(kotak(w, 0.022, hp), 0, s * (d / 2 - 0.011), zz), b);
        A.tambah('peti_papan', geser(kotak(0.022, d - 0.046, hp), s * (w / 2 - 0.011), 0, zz), b);
      }
    }
    const m = Math.max(2, Math.round(d / 0.14));
    for (let i = 0; i < m; i++)
      A.tambah('peti_tutup', geser(kotak(w, d / m - 0.01, 0.022), 0, d * ((i + 0.5) / m - 0.5), h - 0.011), i % 2 ? bahan2 : bahan);
    for (const sx of [-1, 1])
      for (const sy of [-1, 1])
        A.tambah('peti_sudut', geser(kotak(0.06, 0.02, h), sx * (w / 2 - 0.03), sy * (d / 2 + 0.01), h / 2), bahan2);
    for (const sy of [-1, 1])
      A.tambah('peti_silang', balok([-w / 2 + 0.06, sy * (d / 2 + 0.008), 0.05], [w / 2 - 0.06, sy * (d / 2 + 0.008), h - 0.05], 0.016, 0.055), bahan);
    for (const sx of [-1, 1])
      A.tambah('peti_tali', pipa(barisan(0, 180, 6).map((a) => [sx * (w / 2 + 0.018), 0.09 * Math.cos(a * RAD), h * 0.62 - 0.05 * Math.sin(a * RAD)]), 0.011, 5), B.tali);
  });
}
// karung isi rebah: bantal gembung dengan ujung terikat
function karung(A, x, y, z, rz = 0, L = 0.75, w = 0.44, t = 0.24, bahan = B.karung) {
  const benih = A.antara(0, 6);
  const penampang = (k) => {
    const s = Math.pow(Math.sin(Math.PI * campur(0.025, 0.975, k)), 0.45);
    return barisan(0, 360, 17)
      .slice(0, 16)
      .map((a) => {
        const c = Math.cos(a * RAD);
        const q = Math.sin(a * RAD);
        const g = 1 + 0.05 * Math.sin(3 * a * RAD + benih + k * 5);
        return [
          (k - 0.5) * L,
          (w / 2) * s * g * Math.sign(c) * Math.pow(Math.abs(c), 0.75),
          Math.max(0, t / 2 + (t / 2) * s * g * Math.sign(q) * Math.pow(Math.abs(q), 0.8)),
        ];
      });
  };
  A.dalam([x, y, z], [0, 0, rz], () => {
    A.tambah('karung', selubung(barisan(0, 1, 11).map(penampang), 0.014), bahan);
    for (const s of [-1, 1]) {
      A.tambah('karung_ujung', geser(bola(0.055, w * 0.17, t * 0.17, 10), (s * L) / 2, 0, t / 2), bahan);
      A.tambah('karung_ikat', geser(putar(`${cincin(0.05, 0.012, 12, 4)} | scale${P(t * 3.9, w * 3.9, 1)}`, 0, 90, 0), s * (L / 2 - 0.01), 0, t / 2), B.taliTua);
    }
  });
}
// bantal persegi gembung; pusat (x, y, z) = titik tengah, w = lebar sumbu y
function bantal(A, x, y, z, L, w, t, rot = [0, 0, 0], bahan = B.kanvasKrem) {
  const cincinBantal = barisan(0.01, 0.99, 13).map((k) => {
    const q = Math.abs(2 * k - 1);
    const s = Math.pow(1 - q ** 6, 0.5);
    const lebar = 0.86 + 0.14 * q ** 3;
    return barisan(0, 360, 17)
      .slice(0, 16)
      .map((a) => {
        const c = Math.cos(a * RAD);
        const n = Math.sin(a * RAD);
        return [(k - 0.5) * L, (w / 2) * lebar * Math.max(0.55, s) * Math.sign(c) * Math.pow(Math.abs(c), 0.7), (t / 2) * Math.max(0.12, s) * n * (1 - 0.35 * Math.abs(c) ** 3)];
      });
  });
  A.dalam([x, y, z], rot, () => A.tambah('bantal', selubung(cincinBantal, 0.006), bahan));
}
// gulungan alas tidur: spiral kain + dua sabuk; memanjang sumbu x
function gulungan(A, x, y, z, rz, L = 0.6, r = 0.11, bahan = B.selimut) {
  A.dalam([x, y, z + r], [0, 0, rz], () => {
    A.tambah('gulungan', silinder(r, L, 18, 'x'), bahan);
    for (const s of [-1, 1]) {
      A.tambah('gulungan_spiral', pipa(barisan(0, 1, 26).map((t) => {
        const a = t * 5.2 * Math.PI;
        const R = campur(0.015, r - 0.012, t);
        return [s * (L / 2 + 0.002), R * Math.cos(a), R * Math.sin(a)];
      }), 0.008, 4), B.selimutGaris);
      A.tambah('gulungan_sabuk', geser(putar(cincin(r + 0.004, 0.012, 18, 4), 0, 90, 0), s * L * 0.28, 0, 0), B.kulit);
      A.tambah('gulungan_gesper', geser(kotak(0.05, 0.016, 0.045), s * L * 0.28, -r - 0.012, 0.01), B.kuningan);
    }
  });
}
function kaleng(A, x, y, z, r = 0.045, t = 0.11, bahan = B.kaleng) {
  A.tambah('kaleng', geser(bubut([[0, 0], [r, 0], [r, 0.008], [r * 0.95, 0.014], [r * 0.95, t - 0.014], [r, t - 0.008], [r, t], [r * 0.9, t], [r * 0.9, t - 0.006], [0, t - 0.006]], 14), x, y, z), bahan);
}
// panci bulat berkuping
function panci(A, x, y, z, r, t, bahan = B.besiTua, tutup = false) {
  const profil = [[0, 0], [r * 0.7, 0], [r * 0.95, t * 0.18], [r, t * 0.45], [r * 0.94, t * 0.9], [r * 1.04, t], [r * 0.98, t * 1.01], [r * 0.88, t * 0.88], [r * 0.9, t * 0.42], [0, t * 0.25]];
  A.tambah('panci', geser(bubut(profil, 22), x, y, z), bahan);
  for (const s of [-1, 1])
    A.tambah('panci_kuping', geser(putar(cincin(r * 0.16, r * 0.035, 12, 5), 90, 0, 0), x + s * r * 1.08, y, z + t * 0.82), bahan);
  if (tutup) A.tambah('panci_tutup', geser(bubut([[0, 0], [r * 1.06, 0], [r * 1.06, 0.012], [r * 0.6, r * 0.16], [0.03, r * 0.22], [0.03, r * 0.3], [0, r * 0.32]], 22), x, y, z + t), bahan);
  else A.tambah('panci_isi', geser(silinder(r * 0.89, 0.02, 20), x, y, z + t * 0.72), B.selimutCoklat);
}
// meja lipat kayu, tinggi t; kaki silang di kedua ujung
function mejaLipat(A, w, d, t) {
  const n = 5;
  for (let i = 0; i < n; i++)
    A.tambah('daun_meja', geser(kotak(w, d / n - 0.008, 0.028, 0.005), 0, d * ((i + 0.5) / n - 0.5), t - 0.014), i % 2 ? B.papan : B.kayu);
  for (const s of [-1, 1]) {
    const x = s * (w / 2 - 0.12);
    A.tambah('rusuk_meja', geser(kotak(0.05, d - 0.02, 0.04), x, 0, t - 0.048), B.kayuTua);
    A.tambah('kaki_meja', balok([x, -d / 2 + 0.04, 0], [x, d / 2 - 0.08, t - 0.06], 0.045, 0.045), B.kayuTua);
    A.tambah('kaki_meja', balok([x - s * 0.05, d / 2 - 0.04, 0], [x - s * 0.05, -d / 2 + 0.08, t - 0.06], 0.045, 0.045), B.kayuTua);
    A.tambah('baut_meja', geser(silinder(0.018, 0.13, 8, 'x'), x - s * 0.025, 0, t * 0.47), B.besi);
    for (const y of [-d / 2 + 0.11, d / 2 - 0.11])
      A.tambah('telapak_meja', geser(kotak(0.1, 0.09, 0.02), x - s * 0.025, Math.sign(y) * (d / 2 - 0.04), 0.01), B.besi);
  }
  A.tambah('palang_meja', geser(silinder(0.017, w - 0.3, 8, 'x'), 0, 0, t * 0.47), B.besi);
}
// kursi lipat kanvas, menghadap -y
function kursiLipat(A, w = 0.56, d = 0.5, bahan = B.kanvas) {
  const zd = 0.45;
  for (const s of [-1, 1]) {
    const x = (s * w) / 2;
    A.tambah('kaki_kursi', balok([x, -d / 2, 0], [x, d / 2 - 0.02, zd + 0.02], 0.035, 0.045), B.kayu);
    A.tambah('kaki_kursi', balok([x - s * 0.04, d / 2, 0], [x - s * 0.04, -d / 2 + 0.02, zd + 0.02], 0.035, 0.045), B.kayu);
    A.tambah('tiang_sandaran', balok([x + s * 0.035, d / 2 - 0.12, zd * 0.55], [x + s * 0.035, d / 2 + 0.1, 0.96], 0.035, 0.045), B.kayu);
    A.tambah('tiang_lengan', balok([x + s * 0.035, -d / 2 + 0.07, zd * 0.62], [x + s * 0.035, -d / 2 + 0.05, 0.68], 0.035, 0.04), B.kayu);
    A.tambah('sandaran_lengan', geser(kotak(0.06, d + 0.12, 0.028, 0.008), x + s * 0.035, 0.0, 0.695), B.kayuMuda);
    A.tambah('baut_kursi', geser(silinder(0.016, 0.13, 8, 'x'), x, 0, zd * 0.5), B.kuningan);
  }
  for (const y of [-1, 1]) {
    A.tambah('palang_dudukan', geser(silinder(0.02, w + 0.02, 10, 'x'), 0, y * (d / 2 - 0.02), zd + 0.02), B.kayu);
    A.tambah('palang_bawah', geser(silinder(0.015, w - 0.02, 8, 'x'), 0, y * (d / 2 - 0.05), 0.06), B.kayuTua);
  }
  A.tambah('dudukan', kain((u, v) => [
    campur(-w / 2 + 0.045, w / 2 - 0.045, u),
    campur(-d / 2 - 0.0, d / 2, v),
    zd + 0.045 - 0.075 * Math.pow(Math.sin(Math.PI * v), 0.8) - 0.012 * Math.sin(Math.PI * u),
  ], 9, 13, 0.014), bahan);
  A.tambah('sandaran', kain((u, v) => {
    const z = campur(0.66, 0.93, v);
    return [campur(-w / 2 - 0.055, w / 2 + 0.055, u), d / 2 + campur(-0.005, 0.085, v) + 0.055 * Math.sin(Math.PI * u) + 0.006 * Math.sin(u * 25) * v, z - 0.015 * Math.sin(Math.PI * u)];
  }, 17, 6, 0.014), bahan);
  for (const s of [-1, 1])
    for (const z of [0.7, 0.8, 0.9])
      A.tambah('paku_kursi', geser(bola(0.012, 0.01, 0.012, 8), s * (w / 2 + 0.035), d / 2 + 0.02 + (z - 0.7) * 0.32 - 0.02, z), B.kuningan);
}

/* ================================================================== KAMP */
// 1. tenda komando: dinding tegak, pintu di -y dengan kanopi, isi kelihatan
function tendaKomando() {
  const A = new Aset(101);
  const W = 4.4;
  const D = 5.4;
  const Hd = 1.8;
  const Hb = 2.95;
  const lebarPintu = 0.8;
  // tinggi atap di (x, y); melandai cekung dan kendur di antara tiga tiang bubungan
  const atap = (x, y) => {
    const s = Math.abs(x) / (W / 2);
    const antarTiang = Math.sin((Math.PI * 2 * (y + D / 2)) / D) ** 2;
    return Hb - (Hb - Hd) * s - 0.1 * Math.sin(Math.PI * Math.min(1, s)) - antarTiang * (0.07 + 0.05 * Math.sin(Math.PI * Math.min(1, s)));
  };
  A.tambah('atap', kain((u, v) => {
    const y = campur(-D / 2 - 0.12, D / 2 + 0.12, u);
    const x = campur(-W / 2 - 0.22, W / 2 + 0.22, v);
    return [x, y, atap(x, y) + 0.02];
  }, 25, 19, 0.02), B.kanvas);
  // rumbai tepi atap berombak
  for (const s of [-1, 1])
    A.tambah('rumbai', kain((u, v) => {
      const y = campur(-D / 2 - 0.12, D / 2 + 0.12, u);
      const x = s * (W / 2 + 0.22);
      const lekuk = 0.16 + 0.05 * Math.abs(Math.sin(u * Math.PI * 9));
      return [x + s * (0.02 * v + 0.018 * Math.sin(u * 40) * v), y, atap(x, y) + 0.02 - v * lekuk];
    }, 46, 3, 0.014), B.kanvasTua);
  // tali penguat jahitan di atas atap
  for (const y of [-D / 2, -D / 4, 0, D / 4, D / 2])
    A.tambah('jahitan', pipa(barisan(-W / 2 - 0.2, W / 2 + 0.2, 15).map((x) => [x, y, atap(x, y) + 0.034]), 0.014, 5), B.kanvasTua);
  A.tambah('bubungan', pipa(barisan(-D / 2 - 0.12, D / 2 + 0.12, 17).map((y) => [0, y, atap(0, y) + 0.03]), 0.03, 6), B.kanvasTua);
  // dinding samping berlipat, dengan jendela kain tergulung
  const lipat = (t, v) => (1 - v) * (0.045 * Math.sin(t * 17) + 0.03 * Math.sin(t * 7 + 1)) + 0.02 * Math.sin(t * 17) * v;
  for (const s of [-1, 1]) {
    A.tambah('dinding_samping', kain((u, v) => {
      const y = campur(-D / 2, D / 2, u);
      return [s * (W / 2 + 0.05 * (1 - v)) + lipat(y * 1.7, v), y, v * (atap(W / 2, y) + 0.0)];
    }, 53, 4, 0.016), B.kanvas);
    for (const y of [-1.35, 1.35]) {
      const xx = s * (W / 2 + 0.085);
      A.tambah('jendela_kasa', geser(kotak(0.03, 0.8, 0.5), xx, y, 1.12), B.hitam);
      for (const k of [-0.27, 0, 0.27]) A.tambah('jendela_jeruji', geser(kotak(0.045, 0.035, 0.5), xx + s * 0.008, y + k, 1.12), B.kanvasTua);
      A.tambah('jendela_jeruji', geser(kotak(0.045, 0.8, 0.035), xx + s * 0.008, y, 1.12), B.kanvasTua);
      for (const k of [-1, 1]) {
        A.tambah('jendela_bingkai', geser(kotak(0.05, 0.06, 0.6), xx + s * 0.005, y + k * 0.42, 1.12), B.kanvasTua);
        A.tambah('tali_gulung', geser(putar(cincin(0.065, 0.011, 12, 4), 90, 0, 0), xx + s * 0.05, y + k * 0.27, 1.44), B.tali);
      }
      A.tambah('jendela_bingkai', geser(kotak(0.05, 0.9, 0.06), xx + s * 0.005, y, 0.85), B.kanvasTua);
      A.tambah('kain_gulung', geser(silinder(0.058, 0.92, 12, 'y'), xx + s * 0.05, y, 1.44), B.kanvasTua);
    }
  }
  // dinding ujung: belakang utuh, depan terbelah pintu
  A.tambah('dinding_belakang', kain((u, v) => {
    const x = campur(-W / 2 - 0.07, W / 2 + 0.07, u);
    return [x, D / 2 + lipat(x * 1.9, v) + 0.05 * (1 - v), v * (atap(x, D / 2) - 0.01)];
  }, 45, 5, 0.016), B.kanvas);
  A.tambah('tambalan', geser(putar(kotak(0.5, 0.03, 0.42, 0.008), 0, 6, 0), 0.95, D / 2 + 0.06, 1.35), B.kanvasTua);
  for (const x of [-0.5, 0, 0.5])
    A.tambah('tali_belakang', pipa(barisan(0.1, 2.2, 8).map((z) => [x * (1 - z * 0.12), D / 2 + 0.085 + 0.012 * Math.sin(z * 9), z]), 0.012, 5), B.tali);
  for (const s of [-1, 1]) {
    A.tambah('dinding_depan', kain((u, v) => {
      const x = s * campur(lebarPintu, W / 2 + 0.07, u);
      return [x, -D / 2 + lipat(x * 1.9, v) - 0.05 * (1 - v), v * (atap(x, -D / 2) - 0.01)];
    }, 21, 5, 0.016), B.kanvas);
    // daun pintu kain ditarik ke samping dan diikat
    A.tambah('daun_pintu', kain((u, v) => {
      const z = campur(0.02, 2.0, v);
      const ikat = Math.exp(-(((z - 1.0) / 0.38) ** 2));
      const lebar = campur(0.62, 0.13, ikat) * (z < 1 ? 0.62 : 1);
      const x = s * (lebarPintu + 0.03 - u * lebar);
      return [x, -D / 2 - 0.07 - 0.03 * Math.sin(u * 12) * (1 - ikat * 0.4) - 0.05 * ikat, z];
    }, 19, 13, 0.007), B.kanvasTua);
    A.tambah('ikat_pintu', geser(`${cincin(0.09, 0.014, 14, 4)} | scale(1,0.9,1)`, s * (lebarPintu - 0.03), -D / 2 - 0.12, 1.0), B.tali);
    A.tambah('tiang_pintu', geser(silinder(0.035, 2.05, 10), s * lebarPintu, -D / 2 - 0.02, 1.02), B.kayu);
  }
  // kain di atas pintu
  A.tambah('atas_pintu', kain((u, v) => {
    const x = campur(-lebarPintu, lebarPintu, u);
    return [x, -D / 2 + 0.012 * Math.sin(x * 14), campur(2.0, atap(x, -D / 2) - 0.01, v)];
  }, 13, 5, 0.016), B.kanvas);
  // kanopi depan di atas dua tiang
  const Lk = 1.55;
  A.tambah('kanopi', kain((u, v) => {
    const x = campur(-1.12, 1.12, u);
    const kendur = 0.13 * Math.sin(Math.PI * v) * (0.5 + 0.5 * Math.sin(Math.PI * u)) + 0.05 * Math.sin(Math.PI * u) * v;
    return [x, -D / 2 - 0.03 - Lk * v, 2.1 + 0.02 * v - kendur + 0.0];
  }, 17, 11, 0.016), B.kanvasTua);
  A.tambah('kanopi_rumbai', kain((u, v) => {
    const x = campur(-1.12, 1.12, u);
    return [x, -D / 2 - 0.03 - Lk - 0.02 * v, 2.12 - 0.05 * Math.sin(Math.PI * u) - v * (0.13 + 0.05 * Math.abs(Math.sin(u * Math.PI * 7)))];
  }, 43, 3, 0.014), B.kanvas);
  for (const s of [-1, 1]) {
    const x = s * 1.1;
    const y = -D / 2 - Lk;
    A.tambah('tiang_kanopi', batang([x, y, 0], [x, y, 2.24], 0.034, 0.028, 10), B.kayu);
    A.tambah('pucuk_kanopi', geser(bola(0.045, 0.045, 0.05, 12), x, y, 2.26), B.kuningan);
    A.tambah('tali_kanopi', tali([x, y, 2.14], [x + s * 0.75, y - 0.85, 0.16], 0.03, 0.011), B.tali);
    pasak(A, x + s * 0.75, y - 0.85, s > 0 ? -48 : 228);
  }
  // tiang bubungan menembus atap + tali angin
  for (const y of [-D / 2 + 0.02, 0, D / 2 - 0.02]) {
    A.tambah('tiang_utama', batang([0, y, y < -2 ? 2.0 : 0], [0, y, Hb + 0.2], 0.05, 0.04, 12), B.kayu);
    A.tambah('pucuk_tiang', geser(bubut([[0, 0], [0.07, 0], [0.07, 0.03], [0.03, 0.05], [0.055, 0.1], [0.03, 0.15], [0, 0.18]], 12), 0, y, Hb + 0.18), B.kayuTua);
  }
  for (const s of [-1, 1]) {
    for (const y of [-D / 2, -D / 4, 0, D / 4, D / 2]) {
      const x = s * (W / 2 + 0.2);
      A.tambah('tiang_tepi', batang([x, y, 0], [x, y, atap(x, y) + 0.06], 0.028, 0.024, 8), B.kayu);
      A.tambah('tali_angin', tali([x, y, atap(x, y) + 0.03], [s * (W / 2 + 1.3), y * 1.06, 0.17], 0.04, 0.012), B.tali);
      A.tambah('kencang_tali', geser(putar(kotak(0.03, 0.06, 0.13, 0.008), 0, s * -40, 0), s * (W / 2 + 0.86), y * 1.045, 0.76), B.kayuMuda);
      pasak(A, s * (W / 2 + 1.3), y * 1.06, s > 0 ? 0 : 180);
    }
    A.tambah('tali_ujung', tali([0, D / 2, Hb + 0.1], [s * 0.9, D / 2 + 1.5, 0.17], 0.05, 0.012), B.tali);
    pasak(A, s * 0.9, D / 2 + 1.5, 90);
  }
  // cerobong kompor menembus atap belakang
  const zc = atap(1.15, 1.55);
  A.tambah('cincin_cerobong', geser(putar(bubut([[0, 0], [0.24, 0], [0.24, 0.02], [0.12, 0.05], [0, 0.05]], 18), 0, 27, 0), 1.15, 1.55, zc + 0.02), B.seng);
  A.tambah('cerobong', geser(silinder(0.075, 2.95, 14), 1.15, 1.55, 1.78), B.besiTua);
  A.tambah('topi_cerobong', geser(bubut([[0, 0.02], [0.14, 0], [0.14, 0.02], [0, 0.12]], 14), 1.15, 1.55, 3.29), B.besiTua);
  for (const a of [0, 120, 240]) A.tambah('kaki_topi', geser(kotak(0.012, 0.012, 0.1), 1.15 + 0.07 * Math.cos(a * RAD), 1.55 + 0.07 * Math.sin(a * RAD), 3.26), B.besi);
  A.tambah('kompor', geser(bubut([[0, 0.12], [0.2, 0.12], [0.24, 0.2], [0.24, 0.5], [0.17, 0.62], [0.08, 0.66], [0, 0.66]], 18), 1.15, 1.55, 0), B.besiTua);
  for (const a of [45, 165, 285]) A.tambah('kaki_kompor', batang([1.15 + 0.2 * Math.cos(a * RAD), 1.55 + 0.2 * Math.sin(a * RAD), 0], [1.15 + 0.15 * Math.cos(a * RAD), 1.55 + 0.15 * Math.sin(a * RAD), 0.16], 0.018, 0.022, 6), B.besiTua);
  // isi: alas, meja, kursi, peti, lentera gantung
  A.tambah('alas', geser(kotak(W - 0.35, D - 0.3, 0.025), 0, 0, 0.0125), B.terpalCoklat);
  A.dalam([0, -0.35, 0.02], [0, 0, 0], () => mejaLipat(A, 1.5, 0.8, 0.76));
  A.tambah('peta_meja', geser(kain((u, v) => [campur(-0.55, 0.55, u), campur(-0.33, 0.33, v), 0.02 * Math.max(0, Math.abs(u - 0.5) * 2 - 0.75) * 6], 13, 4, 0.006), 0, -0.35, 0.79), B.kertas);
  A.dalam([0.05, 0.55, 0.02], [0, 0, 172], () => kursiLipat(A));
  A.dalam([-1.25, -0.9, 0.02], [0, 0, 60], () => kursiLipat(A));
  peti(A, -1.55, 1.7, 0.02, 0.8, 0.5, 0.45, 8);
  gulungan(A, -1.5, 1.7, 0.47, 5, 0.65, 0.12);
  lentera(A, 0, -1.3, 2.02, 'r_lampu_kaca', 1.2);
  A.tambah('tali_lentera', pipa([[0, -1.3, 2.46], [0, -1.3, atap(0, -1.3) - 0.01]], 0.007, 5), B.tali);
  return A.selesai();
}

// 2. tenda prajurit segitiga untuk dua orang, bukaan di -y
function tendaPrajurit() {
  const A = new Aset(102);
  const W = 1.75;
  const D = 2.3;
  const H = 1.18;
  const tinggi = (s, y) => {
    const k = Math.sin((Math.PI * (y + D / 2)) / D);
    return H * (1 - s) - 0.07 * Math.sin(Math.PI * s) - 0.05 * k * (1 - s * 0.6) - 0.035 * k * Math.sin(Math.PI * s);
  };
  for (const s of [-1, 1]) {
    A.tambah('kain_atap', kain((u, v) => {
      const y = campur(-D / 2, D / 2, u);
      const kerut = 0.018 * Math.sin(y * 13 + s) * v * v;
      return [s * (v * (W / 2)) + s * kerut, y + 0.02 * Math.sin(v * 9), Math.max(0.012, tinggi(v, y)) + 0.012 * Math.sin(y * 9 + v * 3) * Math.sin(Math.PI * v)];
    }, 25, 13, 0.014), s < 0 ? B.kanvas : B.kanvas);
    // lidah bawah kain rebah di tanah + mata pasak
    A.tambah('lidah', kain((u, v) => [s * (W / 2 + 0.17 * v + 0.012 * Math.sin(u * 30)), campur(-D / 2, D / 2, u), 0.02 + 0.014 * Math.abs(Math.sin(u * 22)) * v], 25, 3, 0.012), B.kanvasTua);
    for (const y of [-D / 2 + 0.05, -D / 6, D / 6, D / 2 - 0.05]) {
      A.tambah('mata_tali', geser(cincin(0.045, 0.01, 10, 4), s * (W / 2 + 0.17), y, 0.05), B.tali);
      pasak(A, s * (W / 2 + 0.22), y, s > 0 ? 0 : 180);
    }
    // garis jahitan
    for (const y of [-D / 4, D / 4])
      A.tambah('jahitan', pipa(barisan(0.03, 0.97, 11).map((v) => [s * (v * (W / 2) + 0.012), y, tinggi(v, y) + 0.022]), 0.009, 4), B.kanvasTua);
    // daun pintu dilipat ke luar
    A.tambah('daun_pintu', kain((u, v) => {
      const zAtas = H - 0.22;
      const z = campur(0.02, zAtas, v);
      const tepi = (W / 2) * (1 - z / H);
      const lebar = tepi * 0.92;
      return [s * (tepi + 0.02 - u * lebar * 0.28 - 0.0), -D / 2 - 0.02 - Math.sin(u * Math.PI * 0.62) * lebar * 0.75, z];
    }, 11, 9, 0.007), B.kanvasTua);
    A.tambah('ikat_daun', pipa([[s * 0.42, -D / 2 - 0.02, 0.62], [s * 0.36, -D / 2 - 0.2, 0.55], [s * 0.4, -D / 2 - 0.27, 0.44]], 0.01, 5), B.tali);
  }
  // sambungan dua lembar di bubungan: pita + kancing
  A.tambah('pita_bubungan', pipa(barisan(-D / 2 - 0.02, D / 2 + 0.02, 15).map((y) => [0, y, tinggi(0, y) + 0.012]), 0.022, 6), B.kanvasTua);
  for (const y of barisan(-D / 2 + 0.15, D / 2 - 0.15, 9))
    for (const s of [-1, 1]) A.tambah('kancing', geser(putar(silinder(0.017, 0.014, 8), 0, s * 53, 0), s * 0.075, y, tinggi(0.086, y) + 0.018), B.kayuTua);
  // dinding belakang tertutup
  A.tambah('belakang', kain((u, v) => {
    const z = campur(0.015, H - 0.06, v);
    const tepi = (W / 2) * (1 - z / H);
    return [campur(-tepi, tepi, u), D / 2 + 0.1 * Math.sin(Math.PI * u) * (1 - v) + 0.012 * Math.sin(u * 21) * (1 - v), z];
  }, 19, 9, 0.013), B.kanvasTua);
  A.tambah('jahitan_belakang', pipa(barisan(0.03, H - 0.08, 7).map((z) => [0, D / 2 + 0.115 * (1 - z / H) + 0.004, z]), 0.01, 4), B.kanvas);
  // tiang + tali
  for (const s of [-1, 1]) {
    const y = s * (D / 2 - 0.0);
    A.tambah('tiang', batang([0, y - s * 0.02, 0], [0, y - s * 0.02, H + 0.12], 0.024, 0.02, 9), B.kayu);
    A.tambah('sambungan_tiang', geser(silinder(0.028, 0.09, 10), 0, y - s * 0.02, 0.58), B.besi);
    A.tambah('tali_tarik', tali([0, y, H + 0.05], [0, s * (D / 2 + 1.0), 0.17], 0.025, 0.01), B.tali);
    A.tambah('kencang', geser(putar(kotak(0.05, 0.025, 0.1, 0.006), s * 48, 0, 0), 0, s * (D / 2 + 0.55), 0.62), B.kayuMuda);
    pasak(A, 0, s * (D / 2 + 1.0), s * 90);
  }
  // isi: alas jerami, dua kasur gulung terbuka, ransel, peralatan makan
  A.tambah('alas', kain((u, v) => [campur(-0.72, 0.72, u), campur(-D / 2 + 0.08, D / 2 - 0.12, v), 0.02 + 0.012 * Math.sin(u * 11) * Math.sin(v * 13)], 13, 13, 0.02), B.rumbia);
  for (const s of [-1, 1]) {
    A.tambah('selimut', kain((u, v) => {
      const q = Math.sin(Math.PI * u);
      return [s * 0.34 + campur(-0.29, 0.29, u), campur(-D / 2 + 0.2, D / 2 - 0.55, v), 0.04 + 0.11 * Math.pow(q, 0.6) * (0.8 + 0.2 * Math.sin(v * 9 + s)) + 0.012 * Math.sin(v * 23 + u * 4) * q];
    }, 13, 19, 0.02), s < 0 ? B.selimut : B.selimutCoklat);
    A.tambah('garis_selimut', kain((u, v) => [s * 0.34 + campur(-0.292, 0.292, u), campur(-D / 2 + 0.32, -D / 2 + 0.4, v), 0.052 + 0.115 * Math.pow(Math.sin(Math.PI * u), 0.6) * (0.8 + 0.2 * Math.sin((v * 0.05 + 0.08) * 9 + s))], 13, 3, 0.02), B.selimutGaris);
    bantal(A, s * 0.34, D / 2 - 0.4, 0.11, 0.46, 0.3, 0.16);
  }
  A.tambah('ransel', geser(kotak(0.36, 0.2, 0.42, 0.03), 0.98, -D / 2 - 0.42, 0.22), B.hijau);
  A.tambah('ransel_saku', geser(kotak(0.24, 0.1, 0.2, 0.02), 0.98, -D / 2 - 0.55, 0.16), B.hijauTua);
  A.tambah('ransel_tutup', geser(putar(kotak(0.38, 0.25, 0.05, 0.02), 12, 0, 0), 0.98, -D / 2 - 0.44, 0.43), B.hijauTua);
  for (const s of [-1, 1]) A.tambah('ransel_sabuk', geser(kotak(0.03, 0.02, 0.2), 0.98 + s * 0.1, -D / 2 - 0.565, 0.34), B.kulit);
  A.dalam([0.98, -D / 2 - 0.42, 0.45], [0, 0, 0], () => gulungan(A, 0, 0, 0, 0, 0.46, 0.075, B.selimutCoklat));
  panci(A, -0.95, -D / 2 - 0.5, 0, 0.1, 0.11, B.kaleng);
  A.tambah('cangkir', geser(bubut([[0, 0], [0.042, 0], [0.046, 0.085], [0.04, 0.085], [0.036, 0.01], [0, 0.01]], 14), -0.72, -D / 2 - 0.42, 0), B.kaleng);
  A.tambah('cangkir_kuping', geser(putar(cincin(0.024, 0.006, 10, 4), 90, 0, 0), -0.67, -D / 2 - 0.42, 0.045), B.kaleng);
  return A.selesai();
}

// 3. tenda kerucut putih abad ke-18/19: satu tiang tengah, panel jahit, tali keliling
function tendaBundarKuno() {
  const A = new Aset(103);
  const R = 2.05;
  const H = 3.15;
  const Hd = 0.42;
  const N = 18;
  const celah = (z) => 1.6 + 16 * (1 - mulus(1.5, 2.15, z));
  // jari-jari kain pada tinggi z dan sudut a (derajat); kain kendur di antara tali
  const jari = (z, a) => {
    const g = Math.abs(Math.sin((a * N * RAD) / 2));
    if (z <= Hd) return R + 0.03 * Math.sin(a * 0.42) * (1 - z / Hd) + 0.045 * g * (1 - z / Hd) + 0.02;
    const t = (z - Hd) / (H - Hd);
    return (R - 0.07) * (1 - t) - 0.16 * Math.sin(Math.PI * Math.min(1, t * 1.05)) * (0.72 + 0.28 * g) + 0.075;
  };
  const titik = (z, a, tambah = 0) => [(jari(z, a) + tambah) * Math.cos(a * RAD), (jari(z, a) + tambah) * Math.sin(a * RAD), z];
  const tingkat = [0.015, 0.2, 0.42, 0.6, 0.85, 1.15, 1.5, 1.8, 2.1, 2.4, 2.7, 2.92];
  A.tambah('kain', kain((u, v) => {
    const i = Math.round(u * (tingkat.length - 1));
    const z = tingkat[i];
    const g = celah(z);
    return titik(z, campur(-90 + g, 270 - g, v));
  }, tingkat.length, 91, 0.01), B.kanvasPutih);
  // jahitan panel
  for (let i = 0; i < N; i++) {
    const a = -90 + (i + 0.5) * (360 / N) - 180 / N;
    if (i === 0) continue;
    A.tambah('jahitan', pipa(tingkat.map((z) => titik(z, a, 0.012)), 0.009, 4), B.kanvasPutih2);
  }
  A.tambah('jahitan', pipa(tingkat.filter((z) => z > 2).map((z) => titik(z, -90, 0.0)), 0.045, 6), B.kanvasPutih2);
  // pita sambungan dinding-atap bergelombang
  A.tambah('rumbai', kain((u, v) => {
    const a = campur(-90 + 17, 270 - 17, u);
    const p = titik(Hd + 0.05, a, 0.05 + 0.03 * v);
    p[2] = Hd + 0.07 - v * (0.12 + 0.06 * Math.abs(Math.sin((a * N * RAD) / 2)));
    return p;
  }, 91, 3, 0.012), B.kanvasPutih2);
  // daun pintu disingkap ke luar
  for (const s of [-1, 1])
    A.tambah('daun_pintu', kain((u, v) => {
      const z = campur(0.02, 1.75, v);
      const a = -90 + s * (celah(z) + 0.5);
      const lebar = 0.5 * (1 - v * 0.78);
      const p = titik(z, a, 0.02);
      const b = u * Math.PI * 0.8;
      const arah = a + s * 90;
      return [
        p[0] + Math.cos(a * RAD) * Math.sin(b) * lebar * 0.42 + Math.cos(arah * RAD) * (1 - Math.cos(b)) * lebar * 0.42,
        p[1] + Math.sin(a * RAD) * Math.sin(b) * lebar * 0.42 + Math.sin(arah * RAD) * (1 - Math.cos(b)) * lebar * 0.42,
        z,
      ];
    }, 11, 10, 0.014), B.kanvasPutih2);
  // tudung puncak + tiang + bola pucuk
  A.tambah('tudung', geser(bubut([[0.05, 0.36], [0.075, 0.34], [0.13, 0.2], [0.27, 0], [0.24, -0.02], [0.05, 0.28]], 18), 0, 0, H - 0.27), B.kulit);
  A.tambah('tiang', batang([0, 0, 0], [0, 0, H + 0.3], 0.05, 0.036, 12), B.kayu);
  A.tambah('pucuk', geser(bubut([[0, 0], [0.05, 0], [0.05, 0.03], [0.025, 0.05], [0.07, 0.11], [0.075, 0.15], [0.05, 0.2], [0, 0.22]], 16), 0, 0, H + 0.28), B.kuningan);
  // tali keliling + pasak, pasak kecil di kaki dinding
  for (let i = 1; i < N - 1; i++) {
    const a = -90 + (i + 0.5) * (360 / N);
    const p = titik(Hd + 0.09, a, 0.03);
    const q = [3.05 * Math.cos(a * RAD), 3.05 * Math.sin(a * RAD), 0.17];
    A.tambah('tali', tali([p[0], p[1], p[2] + 0.02], q, 0.012, 0.011, 5), B.tali);
    pasak(A, q[0], q[1], a);
    if (i % 2) {
      const m = campur3(p, q, 0.45);
      A.tambah('kencang', geser(putar(kotak(0.1, 0.028, 0.05, 0.006), 0, 20, a), m[0], m[1], m[2] + 0.005), B.kayuMuda);
    }
  }
  // isi: tikar jerami, peti, gulungan selimut, lentera
  A.tambah('jerami', geser(bubut([[0, 0], [1.85, 0], [1.8, 0.03], [1.2, 0.045], [0, 0.05]], 28), 0, 0, 0), B.rumbia);
  peti(A, -0.75, 0.75, 0.04, 0.75, 0.45, 0.42, 38);
  gulungan(A, 0.85, 0.55, 0.04, 70, 0.7, 0.13, B.selimutCoklat);
  gulungan(A, 0.95, -0.35, 0.04, 98, 0.7, 0.12, B.selimut);
  lentera(A, -0.72, 0.72, 0.46, 'r_lampu_kaca');
  return A.selesai();
}

// 4. jaring kamuflase 7 × 6 m di atas enam tiang; ruang bebas tengah ±3 × 4,6 × 2,2 m (muat jip)
function jaringKamuflase() {
  const A = new Aset(104);
  const W = 7;
  const D = 6.2;
  const tiang = [[-1.75, -2.0, 2.45], [1.75, -2.05, 2.55], [-1.85, 0.2, 2.75], [1.8, 0.1, 2.65], [-1.7, 2.1, 2.4], [1.75, 2.15, 2.5]];
  // tinggi jaring: puncak di tiang, kendur di antaranya, tepi turun ke tanah
  const tinggi = (x, y) => {
    let atas = 0;
    let bobot = 0;
    for (const [px, py, pz] of tiang) {
      const d2 = (x - px) ** 2 + (y - py) ** 2;
      const w = 1 / (d2 + 0.05) ** 1.5;
      atas += w * (pz - 0.42 * mulus(0.35, 1.5, Math.sqrt(d2)));
      bobot += w;
    }
    const tepi = Math.max(Math.abs(x) / (W / 2), Math.abs(y) / (D / 2));
    const turun = mulus(0.62, 1.02, tepi);
    // sisi depan disingkap supaya kendaraan bisa masuk
    const singkap = y < 0 ? mulus(2.3, 1.2, Math.abs(x)) * mulus(1.6, 2.3, -y) : 0;
    const rendah = campur(0.1, 2.05, singkap);
    return campur(atas / bobot, rendah + 0.1 * Math.sin(x * 2.1 + y * 1.7), turun);
  };
  const p = (x, y, naik = 0) => [x, y, Math.max(0.03, tinggi(x, y) + naik)];
  // anyaman tali
  for (const x of barisan(-W / 2, W / 2, 18)) A.tambah('tali_jaring', pipa(barisan(-D / 2, D / 2, 17).map((y) => p(x + 0.05 * Math.sin(y * 3), y)), 0.012, 3), B.taliTua);
  for (const y of barisan(-D / 2, D / 2, 16)) A.tambah('tali_jaring', pipa(barisan(-W / 2, W / 2, 19).map((x) => p(x, y + 0.05 * Math.sin(x * 3))), 0.012, 3), B.taliTua);
  // daun kain: potongan tak beraturan, rapat di atas dan menipis ke tepi
  const daun = (benih) => {
    const q = acakBenih(benih);
    const pol = barisan(0, 330, 12).map((a, i) => {
      const r = 0.72 + q() * 0.5 - (i % 3 === 1 ? 0.22 : 0);
      return [0.23 * r * Math.cos(a * RAD), 0.15 * r * Math.sin(a * RAD)];
    });
    return pelat(pol, -0.007, 0.007);
  };
  const warna = [B.terpal, B.hijau, B.terpalCoklat, B.kanvasTua];
  warna.forEach((b, k) => {
    const letak = [];
    for (let i = 0; i < 200; i++) {
      const e = 0.15;
      let x;
      let y;
      let mx;
      let my;
      // bidang curam mendapat daun lebih banyak supaya sisi tidak gundul
      do {
        x = A.antara(-W / 2, W / 2);
        y = A.antara(-D / 2, D / 2);
        mx = Math.atan2(tinggi(x + e, y) - tinggi(x - e, y), 2 * e) / RAD;
        my = Math.atan2(tinggi(x, y + e) - tinggi(x, y - e), 2 * e) / RAD;
      } while (A.acak() > 0.28 + 0.72 * mulus(10, 60, Math.max(Math.abs(mx), Math.abs(my))));
      const [px, py, pz] = p(x, y);
      const s = A.antara(0.75, 1.35);
      const goyang = pz < 0.35 ? 8 : 24;
      letak.push([px, py, Math.max(0.06 + 0.2 * Math.abs(Math.sin(mx * RAD)), pz + A.antara(-0.03, 0.03)), my + A.antara(-goyang, goyang), -mx + A.antara(-goyang, goyang), A.antara(0, 360), s, s, 1]);
    }
    A.salin('daun', daun(40 + k), b, letak);
  });
  // tiang + piring penyangga
  for (const [x, y, z] of tiang) {
    A.tambah('tiang', batang([x + 0.05, y, 0], [x, y, z - 0.02], 0.038, 0.03, 9), B.kayu);
    A.tambah('sambungan', geser(silinder(0.045, 0.14, 10), x + 0.025, y, 1.2), B.besi);
    for (const a of [20, 80, 140]) A.tambah('piring', geser(putar(kotak(0.72, 0.05, 0.022, 0.006), 0, 0, a), x, y, z - 0.03), B.kayuTua);
    A.tambah('telapak', geser(kotak(0.2, 0.2, 0.025), x + 0.05, y, 0.0125), B.kayuTua);
  }
  // pasak sepanjang tepi
  for (const x of [-3.5, -2.4, 2.4, 3.5])
    for (const s of [-1, 1]) {
      const q = p(x, (s * D) / 2);
      A.tambah('tali_tepi', tali([q[0], q[1], q[2]], [x * 1.05, s * (D / 2 + 0.55), 0.15], 0.02, 0.011, 5), B.tali);
      pasak(A, x * 1.05, s * (D / 2 + 0.55), s * 90);
    }
  for (const y of [-1.8, 0, 1.8])
    for (const s of [-1, 1]) {
      A.tambah('tali_tepi', tali(p((s * W) / 2, y), [s * (W / 2 + 0.5), y, 0.15], 0.01, 0.011, 5), B.tali);
      pasak(A, s * (W / 2 + 0.5), y, s > 0 ? 0 : 180);
    }
  for (const s of [-1, 1]) {
    const q = p(s * 1.1, -D / 2);
    A.tambah('tiang_depan', batang([s * 1.15, -D / 2 - 0.1, 0], [q[0], q[1], q[2] + 0.06], 0.034, 0.028, 9), B.kayu);
    A.tambah('tali_depan', tali([q[0], q[1], q[2] + 0.02], [s * 1.5, -D / 2 - 1.3, 0.16], 0.03, 0.012), B.tali);
    pasak(A, s * 1.5, -D / 2 - 1.3, -90);
  }
  return A.selesai();
}

// 5. tandu lapangan: memanjang sumbu x, kanvas kendur, kaki sanggurdi
function tanduLapangan() {
  const A = new Aset(105);
  const L = 2.3;
  const w = 0.56;
  const z = 0.17;
  for (const s of [-1, 1]) {
    const y = (s * w) / 2;
    A.tambah('galah', geser(silinder(0.022, L, 12, 'x'), 0, y, z), B.kayuMuda);
    for (const e of [-1, 1]) {
      A.tambah('gagang', geser(bubut([[0, 0], [0.026, 0], [0.03, 0.02], [0.027, 0.15], [0.023, 0.17], [0, 0.17]], 12) + ' | rot(0,90,0)', e > 0 ? L / 2 - 0.16 : -L / 2 - 0.01, y, z), B.kayuTua);
      A.tambah('kaki', pipa([[e * 0.72 - 0.05, y, z], [e * 0.72 - 0.055, y + s * 0.012, 0.03], [e * 0.72 - 0.035, y + s * 0.012, 0.01], [e * 0.72 + 0.035, y + s * 0.012, 0.01], [e * 0.72 + 0.055, y + s * 0.012, 0.03], [e * 0.72 + 0.05, y, z]], 0.01, 6), B.besi);
      A.tambah('klem', geser(putar(cincin(0.026, 0.009, 12, 5), 0, 90, 0), e * 0.72 - 0.05, y, z), B.besi);
      A.tambah('klem', geser(putar(cincin(0.026, 0.009, 12, 5), 0, 90, 0), e * 0.72 + 0.05, y, z), B.besi);
    }
    // lipatan kanvas membungkus galah + jahitan
    A.tambah('selongsong', geser(silinder(0.031, 1.72, 12, 'x'), 0, y, z), B.kanvasTua);
    for (let i = 0; i < 9; i++) A.tambah('jahitan', geser(kotak(0.06, 0.012, 0.012), -0.76 + i * 0.19, y - s * 0.045, z + 0.018), B.tali);
  }
  // palang engsel pembuka di bawah kanvas
  for (const e of [-1, 1]) {
    A.tambah('palang', pipa([[e * 0.72, -w / 2, z - 0.02], [e * 0.76, 0, z - 0.09], [e * 0.72, w / 2, z - 0.02]], 0.011, 6), B.besi);
    A.tambah('engsel', geser(silinder(0.022, 0.03, 10), e * 0.76, 0, z - 0.09), B.kuningan);
  }
  const zk = (u, v) => z + 0.024 - 0.075 * Math.pow(Math.sin(Math.PI * v), 0.75) * (0.75 + 0.25 * Math.sin(Math.PI * u)) + 0.006 * Math.sin(u * 31) * Math.sin(Math.PI * v);
  A.tambah('kanvas', kain((u, v) => [campur(-0.87, 0.87, u), campur(-w / 2, w / 2, v), zk(u, v)], 25, 13, 0.01), B.kanvas);
  // bantal, selimut dilipat, dan sabuk pengikat
  bantal(A, -0.66, 0, z + 0.015, 0.28, 0.42, 0.11);
  A.tambah('selimut', kain((u, v) => {
    const x = campur(0.05, 0.8, u);
    const vk = campur(0.09, 0.91, v);
    const b = Math.sin(Math.PI * v);
    return [x, campur(-w / 2, w / 2, vk), zk((x + 0.87) / 1.74, vk) + 0.026 + 0.028 * b + 0.012 * Math.sin(u * 14 + v * 5) * b];
  }, 17, 13, 0.024), B.selimut);
  A.tambah('selimut_lipat', kain((u, v) => {
    const x = campur(-0.06, 0.12, u);
    const vk = campur(0.08, 0.92, v);
    return [x, campur(-w / 2, w / 2, vk), zk((x + 0.87) / 1.74, vk) + 0.04 + 0.036 * Math.sin(Math.PI * v) + 0.014 * Math.sin(Math.PI * u)];
  }, 6, 11, 0.02), B.selimutGaris);
  for (const x of [0.38]) {
    A.tambah('sabuk', kain((u, v) => [x + campur(-0.025, 0.025, u), campur(-w / 2 - 0.036, w / 2 + 0.036, v), v < 0.04 || v > 0.96 ? z - 0.02 : z + 0.044 - 0.012 * Math.sin(Math.PI * v)], 2, 25, 0.008), B.kulit);
    A.tambah('gesper', geser(kotak(0.075, 0.055, 0.014, 0.004), x, -0.05, z + 0.044), B.kuningan);
  }
  A.tambah('sabuk_samping', kain((u, v) => [-0.3 + campur(-0.025, 0.025, u), -w / 2 - 0.035 - 0.012 * Math.sin(Math.PI * v), campur(z + 0.02, 0.02, v)], 2, 6, 0.008), B.kulit);
  A.tambah('sabuk_samping', kain((u, v) => [-0.3 + campur(-0.025, 0.025, u), w / 2 + 0.035 + 0.012 * Math.sin(Math.PI * v), campur(z + 0.02, 0.02, v)], 2, 6, 0.008), B.kulit);
  return A.selesai();
}

// 6. velbed kayu-kanvas memanjang sumbu x, selimut menjuntai, sepatu dan tas di kolong
function ranjangLapangan() {
  const A = new Aset(106);
  const L = 1.95;
  const w = 0.74;
  const z = 0.44;
  for (const s of [-1, 1]) {
    A.tambah('rel', geser(kotak(L, 0.035, 0.045, 0.008), 0, (s * w) / 2, z), B.kayu);
    A.tambah('kepala', geser(kotak(0.035, w + 0.06, 0.05, 0.008), s * (L / 2 - 0.01), 0, z + 0.015), B.kayuTua);
    A.tambah('sudut', geser(kotak(0.07, 0.05, 0.06, 0.006), s * (L / 2 - 0.04), -w / 2, z), B.besi);
    A.tambah('sudut', geser(kotak(0.07, 0.05, 0.06, 0.006), s * (L / 2 - 0.04), w / 2, z), B.besi);
  }
  for (const x of [-0.8, 0, 0.8]) {
    A.tambah('kaki', balok([x, -w / 2 - 0.02, 0], [x, w / 2, z - 0.02], 0.035, 0.045), B.kayu);
    A.tambah('kaki', balok([x + 0.045, w / 2 + 0.02, 0], [x + 0.045, -w / 2, z - 0.02], 0.035, 0.045), B.kayu);
    A.tambah('baut', geser(silinder(0.016, 0.12, 8, 'x'), x + 0.022, 0, z / 2 - 0.01), B.besi);
  }
  for (const s of [-1, 1]) A.tambah('pengaku', geser(kotak(1.65, 0.025, 0.035), 0.02, s * 0.27, 0.07), B.kayuTua);
  const kendur = (u, v) => 0.05 * Math.pow(Math.sin(Math.PI * v), 0.7) * (0.6 + 0.4 * Math.sin(Math.PI * u));
  A.tambah('kanvas', kain((u, v) => [campur(-L / 2 + 0.02, L / 2 - 0.02, u), campur(-w / 2 - 0.022, w / 2 + 0.022, v), z + 0.03 - kendur(u, v)], 19, 13, 0.014), B.kanvas);
  for (const s of [-1, 1]) {
    A.tambah('kanvas_samping', kain((u, v) => [campur(-L / 2 + 0.08, L / 2 - 0.08, u), s * (w / 2 + 0.028), campur(z + 0.03, z - 0.045 - 0.008 * Math.sin(u * 40), v)], 21, 2, 0.01), B.kanvas);
    for (const x of barisan(-0.85, 0.85, 12)) A.tambah('paku', geser(bola(0.012, 0.007, 0.012, 7), x, s * (w / 2 + 0.036), z - 0.005), B.kuningan);
  }
  // selimut menutup dari dada ke kaki, menjuntai di kedua sisi
  const selimut = (x0, x1, tambah, juntai) => (u, v) => {
    const x = campur(x0, x1, u);
    const q = (v - 0.5) * 2;
    const datar = 0.8;
    const y = Math.abs(q) < datar ? (q / datar) * (w / 2 + 0.05 + tambah) : Math.sign(q) * (w / 2 + 0.055 + tambah + 0.018 * Math.sin(x * 19 + q));
    const turun = Math.abs(q) < datar ? 0 : (Math.abs(q) - datar) / (1 - datar);
    const gembung = Math.abs(q) < datar ? -0.012 * Math.cos((q / datar) * Math.PI * 0.5) + 0.012 * Math.sin(x * 13 + q * 4) * Math.cos((q / datar) * 1.5) : 0;
    return [x, y, z + 0.062 + tambah + gembung - turun * (juntai + 0.03 * Math.sin(x * 7 + (q > 0 ? 2 : 0)))];
  };
  A.tambah('selimut', kain(selimut(-0.35, 0.96, 0, 0.24), 25, 26, 0.018), B.selimut);
  A.tambah('selimut_balik', kain(selimut(-0.43, -0.14, 0.02, 0.2), 7, 26, 0.02), B.selimutGaris);
  for (const x of [0.62, 0.72]) A.tambah('garis_selimut', kain((u, v) => { const p = selimut(x, x + 0.05, 0.008, 0.24)(u, v); return p; }, 2, 26, 0.018), B.selimutGaris);
  bantal(A, -0.72, 0, z + 0.085, 0.34, 0.6, 0.15, [0, 6, 3]);
  // sepatu bot
  for (const s of [-1, 1]) {
    A.dalam([0.42 + s * 0.075, -w / 2 - 0.22, 0], [0, 0, s * 6], () => {
      A.tambah('sepatu', `${bola(0.05, 0.12, 0.055, 14)} | move(0,-0.04,0.055) | intersect(${geser(kotak(0.3, 0.4, 0.2), 0, 0, 0.115)})`, B.kulit);
      A.tambah('sepatu_leher', geser(bubut([[0, 0.05], [0.045, 0.05], [0.05, 0.13], [0.054, 0.23], [0.044, 0.23], [0.04, 0.12], [0, 0.12]], 14), 0, 0.04, 0), B.kulit);
      A.tambah('sepatu_sol', geser(`${silinder(1, 0.022, 18)} | scale(0.054,0.128,1)`, 0, -0.035, 0.011), B.hitam);
      for (const z1 of [0.12, 0.155, 0.19]) A.tambah('sepatu_tali', geser(kotak(0.05, 0.012, 0.01), 0, -0.012 + (0.19 - z1) * -0.2, z1), B.tali);
    });
  }
  // tas gulung di kolong
  A.tambah('tas', geser(bubut([[0, 0], [0.13, 0.0], [0.145, 0.03], [0.15, 0.3], [0.14, 0.55], [0.08, 0.6], [0, 0.6]], 18) + ' | rot(0,90,0)', -0.75, 0.05, 0.15), B.hijau);
  A.tambah('tas_tali', geser(putar(cincin(0.153, 0.012, 18, 4), 0, 90, 0), -0.35, 0.05, 0.15), B.kulit);
  A.tambah('tas_tali', geser(putar(cincin(0.153, 0.012, 18, 4), 0, 90, 0), -0.6, 0.05, 0.15), B.kulit);
  return A.selesai();
}

// roda kayu berjari-jari, poros sumbu x; semua bagian berawalan r_<id>_
function rodaKayu(A, id, x, y, R, jari = 12, lebar = 0.075) {
  const g = (b) => `${b} | rot(0,90,0) | move${P(x, y, R)}`;
  A.tambah(`r_${id}_pelek`, g(`${silinder(R - 0.014, lebar, 32)} | cut(${silinder(R - 0.1, lebar + 0.1, 32)})`), B.kayu);
  A.tambah(`r_${id}_ban`, g(`${silinder(R, lebar + 0.012, 32)} | cut(${silinder(R - 0.018, lebar + 0.1, 32)})`), B.besiTua);
  for (let i = 0; i < jari; i++) {
    const a = ((i + 0.5) * 360) / jari;
    const c = Math.cos(a * RAD);
    const s = Math.sin(a * RAD);
    A.tambah(`r_${id}_jari`, batang([x, y + 0.07 * c, R + 0.07 * s], [x, y + (R - 0.08) * c, R + (R - 0.08) * s], 0.03, 0.021, 8), B.kayuMuda);
  }
  A.tambah(`r_${id}_naf`, g(`${bubut([[0, -0.14], [0.06, -0.14], [0.075, -0.1], [0.1, -0.05], [0.1, 0.05], [0.075, 0.1], [0.06, 0.14], [0, 0.14]], 18)}`), B.kayuTua);
  for (const s of [-1, 1]) A.tambah(`r_${id}_gelang`, `${cincin(0.083, 0.012, 18, 5)} | rot(0,90,0) | move${P(x + s * 0.08, y, R)}`, B.besi);
  A.tambah(`r_${id}_tutup`, g(silinder(0.036, 0.32, 12)), B.besi);
  for (let i = 0; i < 6; i++) A.tambah(`r_${id}_paku`, geser(bola(0.012, 0.012, 0.012, 6), x + Math.sign(x) * (lebar / 2 + 0.002), y + (R - 0.055) * Math.cos((i * 60 + 10) * RAD), R + (R - 0.055) * Math.sin((i * 60 + 10) * RAD)), B.besi);
}

// api: lidah-lidah meruncing meliuk; dasar di (x, y, z)
function lidahApi(A, nama, x, y, z, skala, jumlah = 7) {
  for (let i = 0; i < jumlah; i++) {
    const a = A.antara(0, 6.28);
    const tengah = i < 2;
    const R = tengah ? 0.03 : A.antara(0.09, 0.17);
    const t = (tengah ? A.antara(0.62, 0.72) : A.antara(0.3, 0.5)) * skala;
    const o = [x + R * Math.cos(a) * skala, y + R * Math.sin(a) * skala, z];
    const g = A.antara(-0.06, 0.06) * skala;
    const h = A.antara(-0.06, 0.06) * skala;
    const jalur = lengkung([o, [o[0] + g, o[1] + h, z + t * 0.3], [o[0] - g * 0.6, o[1] - h * 0.8, z + t * 0.65], [o[0] + g * 0.9, o[1] + h, z + t]], 3);
    const tebal = [0.55, 0.85, 1, 0.98, 0.88, 0.74, 0.58, 0.42, 0.25, 0.06];
    const r = (tengah ? 0.13 : 0.085) * skala;
    const cincinApi = jalur.map((p, k) => `(${f(p[2])},${daftar(barisan(0, 320, 9).map((d) => [p[0] + r * tebal[k] * Math.cos((d + k * 9) * RAD), p[1] + r * tebal[k] * Math.sin((d + k * 9) * RAD)]))})`);
    A.tambah(`${nama}_${i % 2 ? 'dalam' : 'luar'}`, `loft([${cincinApi.join(',')}],segs=9)`, i % 2 ? B.apiDalam : B.apiLuar);
  }
}

// 7. dapur lapangan beroda dua: tungku, dua ketel, cerobong, batang tarik ke -y
function dapurLapangan() {
  const A = new Aset(107);
  const R = 0.5;
  rodaKayu(A, 'roda0', -0.86, 0.1, R);
  rodaKayu(A, 'roda1', 0.86, 0.1, R);
  A.tambah('gandar', geser(silinder(0.035, 1.75, 12, 'x'), 0, 0.1, R), B.besi);
  for (const s of [-1, 1]) {
    // rangka + per daun
    A.tambah('rangka', geser(kotak(0.07, 2.15, 0.09, 0.008), s * 0.56, 0.05, 0.64), B.hijauTua);
    A.tambah('per', pipa(lengkung([[s * 0.62, -0.42, 0.6], [s * 0.62, 0.1, 0.52], [s * 0.62, 0.62, 0.6]], 5), 0.018, 6), B.besi);
    A.tambah('per', pipa(lengkung([[s * 0.62, -0.28, 0.565], [s * 0.62, 0.1, 0.5], [s * 0.62, 0.48, 0.565]], 5), 0.018, 6), B.besi);
    A.tambah('batang_tarik', balok([s * 0.52, -0.95, 0.64], [s * 0.05, -2.05, 0.6], 0.06, 0.07), B.hijauTua);
  }
  A.tambah('rangka_silang', geser(kotak(1.18, 0.07, 0.08), 0, -0.98, 0.64) + ` | add(${geser(kotak(1.18, 0.07, 0.08), 0, 1.09, 0.64)})`, B.hijauTua);
  A.tambah('mata_tarik', geser(cincin(0.075, 0.02, 16, 6), 0, -2.14, 0.6), B.besi);
  A.tambah('kaki_depan', batang([0, -1.72, 0.02], [0, -1.7, 0.6], 0.028, 0.024, 8) + ` | add(${geser(silinder(0.09, 0.025, 14), 0, -1.72, 0.0125)})`, B.besi);
  for (const s of [-1, 1]) A.tambah('kaki_belakang', batang([s * 0.45, 1.12, 0], [s * 0.5, 1.06, 0.62], 0.022, 0.022, 8), B.besi);
  // badan tungku dengan pintu api di sisi depan (-y) dan abu di bawah
  A.tambah('tungku', `${geser(kotak(1.02, 1.62, 0.56, 0.05), 0, 0.05, 0.96)} | cut(${geser(kotak(0.34, 0.5, 0.24), -0.24, -0.66, 0.93)}) | cut(${geser(kotak(0.34, 0.5, 0.24), 0.24, -0.66, 0.93)})`, B.hijau);
  A.tambah('pelat_atas', geser(kotak(1.1, 1.7, 0.045, 0.012), 0, 0.05, 1.255), B.besiTua);
  for (const z of [0.72, 1.2]) A.tambah('lis', geser(`${kotak(1.05, 1.65, 0.035)}`, 0, 0.05, z), B.hijauTua);
  for (const s of [-1, 1]) {
    for (const y of [-0.55, -0.15, 0.25, 0.65]) A.tambah('paku_keling', geser(bola(0.012, 0.018, 0.018, 7), s * 0.515, y, 1.15) + ` | add(${geser(bola(0.012, 0.018, 0.018, 7), s * 0.515, y, 0.78)})`, B.besi);
    // laci samping + pegangan
    A.tambah('kotak_samping', geser(kotak(0.18, 0.62, 0.3, 0.015), s * 0.6, 0.55, 0.92), B.hijauTua);
    A.tambah('kotak_tutup', geser(putar(kotak(0.22, 0.66, 0.02), 0, s * 10, 0), s * 0.605, 0.55, 1.08), B.hijau);
    A.tambah('kotak_kait', geser(kotak(0.02, 0.05, 0.08), s * 0.7, 0.55, 1.02), B.besi);
  }
  // pintu api: kiri terbuka, kanan tertutup
  A.tambah('bara_dalam', geser(kotak(0.3, 0.04, 0.09), -0.24, -0.5, 0.87), B.bara);
  A.tambah('jeruji_api', [-0.34, -0.27, -0.2, -0.13].map((x) => geser(kotak(0.02, 0.05, 0.22), x, -0.7, 0.93)).reduce((a, b) => `${a} | add(${b})`), B.besiTua);
  lidahApi(A, 'r_api', -0.24, -0.6, 0.83, 0.3, 5);
  A.tambah('r_pintu_daun', geser(kotak(0.34, 0.03, 0.25, 0.006), 0.24, -0.775, 0.93), B.besiTua);
  A.tambah('r_pintu_gagang', pipa([[0.35, -0.785, 0.88], [0.35, -0.835, 0.9], [0.35, -0.835, 0.96], [0.35, -0.785, 0.98]], 0.01, 6), B.besi);
  A.tambah('r_pintu_ventilasi', [-0.06, 0, 0.06].map((d) => geser(kotak(0.03, 0.014, 0.09), 0.22 + d, -0.793, 0.93)).reduce((a, b) => `${a} | add(${b})`), B.hitam);
  for (const z of [0.85, 1.01]) A.tambah('engsel', geser(silinder(0.014, 0.06, 8), 0.065, -0.785, z), B.besi);
  A.tambah('daun_terbuka', geser(putar(kotak(0.03, 0.34, 0.25, 0.006), 0, 0, 14), -0.46, -0.93, 0.93), B.besiTua);
  // dua ketel tertanam
  for (const [y, r, nama] of [[-0.32, 0.36, 'ketel'], [0.45, 0.3, 'ketel']]) {
    A.tambah(nama, geser(bubut([[r + 0.05, 0], [r + 0.05, 0.03], [r + 0.015, 0.04], [r + 0.01, 0.16], [r + 0.03, 0.17], [r + 0.03, 0.19], [r - 0.02, 0.19], [r - 0.03, 0.05], [0, 0.05], [0, 0]], 28), 0, y, 1.275), B.besi);
    A.tambah(`${nama}_isi`, geser(silinder(r - 0.02, 0.02, 24), 0, y, 1.4), B.selimutCoklat);
  }
  // tutup ketel belakang tertutup, ketel depan terbuka (engsel di sisi +y ketel depan)
  A.tambah('tutup_belakang', geser(bubut([[0, 0], [0.335, 0], [0.335, 0.025], [0.24, 0.075], [0, 0.1]], 28), 0, 0.45, 1.465), B.kaleng);
  A.tambah('tutup_belakang_gagang', geser(putar(cincin(0.05, 0.012, 12, 5), 90, 0, 0), 0, 0.45, 1.58), B.besi);
  A.dalam([0, 0.075, 1.475], [-102, 0, 0], () => {
    A.tambah('r_tutup_piring', geser(bubut([[0, 0], [0.39, 0], [0.39, 0.025], [0.28, 0.08], [0, 0.11]], 28), 0, -0.4, 0), B.kaleng);
    A.tambah('r_tutup_gagang', geser(putar(cincin(0.055, 0.013, 12, 5), 90, 0, 0), 0, -0.4, 0.125), B.besi);
  });
  A.tambah('engsel_tutup', geser(silinder(0.02, 0.24, 10, 'x'), 0, 0.075, 1.475), B.besi);
  // sendok besar di ketel depan
  A.tambah('sendok', batang([0.1, -0.42, 1.4], [0.42, -0.72, 2.02], 0.013, 0.016, 8), B.kayuMuda);
  A.tambah('sendok_mangkuk', geser(bola(0.075, 0.075, 0.05, 14), 0.09, -0.41, 1.41), B.besi);
  // cerobong
  A.tambah('cerobong_dasar', geser(bubut([[0, 0], [0.17, 0], [0.17, 0.03], [0.12, 0.08], [0.095, 0.16], [0, 0.16]], 18), 0, 0.84, 1.27), B.besiTua);
  A.tambah('cerobong', geser(silinder(0.085, 1.35, 18), 0, 0.84, 2.03), B.besiTua);
  for (const z of [1.72, 2.3]) A.tambah('gelang_cerobong', geser(cincin(0.088, 0.012, 18, 5), 0, 0.84, z), B.besi);
  A.tambah('topi', geser(bubut([[0, 0], [0.17, 0], [0.165, 0.02], [0.05, 0.11], [0, 0.13]], 18), 0, 0.84, 2.78), B.besiTua);
  for (const a of [0, 120, 240]) A.tambah('kaki_topi', batang([0.075 * Math.cos(a * RAD), 0.84 + 0.075 * Math.sin(a * RAD), 2.66], [0.11 * Math.cos(a * RAD), 0.84 + 0.11 * Math.sin(a * RAD), 2.8], 0.009, 0.009, 5), B.besi);
  for (const s of [-1, 1]) A.tambah('penahan', batang([s * 0.42, 0.85, 1.27], [s * 0.07, 0.84, 1.95], 0.011, 0.011, 6), B.besi);
  // kayu bakar di rak belakang + ember
  A.tambah('rak', geser(kotak(1.0, 0.34, 0.03), 0, 1.22, 0.66), B.besiTua);
  for (let i = 0; i < 9; i++) {
    const baris = i < 5 ? 0 : 1;
    const x = baris ? -0.28 + (i - 5) * 0.19 : -0.38 + i * 0.19;
    A.tambah('kayu_bakar', geser(putar(silinder(A.antara(0.055, 0.075), A.antara(0.42, 0.55), 8, 'y'), 0, A.antara(0, 40), A.antara(-6, 6)), x, 1.24, 0.75 + baris * 0.125), i % 3 ? B.kulitKayu : B.kulitKayu2);
  }
  A.tambah('ember', geser(bubut([[0, 0], [0.12, 0], [0.16, 0.27], [0.168, 0.28], [0.15, 0.28], [0.112, 0.015], [0, 0.015]], 20), 1.05, -0.85, 0), B.seng);
  A.tambah('ember_gagang', pipa(barisan(0, 180, 9).map((a) => [1.05 + 0.165 * Math.cos(a * RAD), -0.85 - 0.06 * Math.sin(a * RAD), 0.27 + 0.13 * Math.sin(a * RAD)]), 0.007, 5), B.besi);
  return A.selesai();
}

// 8. api unggun: cincin batu, kayu silang, panci gantung di kaki tiga
function apiUnggun() {
  const A = new Aset(108);
  A.tambah('abu', geser(bubut([[0, 0], [0.5, 0], [0.44, 0.03], [0.25, 0.05], [0, 0.055]], 24), 0, 0, 0), B.abu);
  const n = 13;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 360 + A.antara(-6, 6);
    const s = A.antara(0.1, 0.145);
    const R = 0.52 + A.antara(-0.02, 0.04);
    A.tambah('batu', `${batuan(s * 1.25, s, s * 0.8, 10 + i, 2, 0.14)} | rot${P(0, 0, a + A.antara(-30, 30))} | move${P(R * Math.cos(a * RAD), R * Math.sin(a * RAD), s * 0.55)}`, A.pilih([B.batu, B.batu2, B.batu3]));
  }
  // kayu menyala: enam batang bersandar ke tengah, ujung hangus
  for (let i = 0; i < 7; i++) {
    const a = i * 51 + A.antara(-9, 9);
    const c = Math.cos(a * RAD);
    const s = Math.sin(a * RAD);
    const L = [0.44 * c, 0.44 * s, 0.07];
    const m = [0.2 * c, 0.2 * s, 0.18];
    const t = [0.0 - 0.05 * c, -0.05 * s, 0.3 + 0.02 * (i % 3)];
    const r = A.antara(0.036, 0.05);
    A.tambah('kayu', dahan([L, campur3(L, m, 0.5), m], r, [0.95, 1, 0.97], A.acak, 9, 0.14), i % 2 ? B.kulitKayu : B.kulitKayu2);
    A.tambah('kayu_ujung', geser(putar(silinder(r * 0.82, 0.012, 9, 'x'), 0, 20, a), L[0] + 0.003 * c, L[1] + 0.003 * s, L[2]), B.isiKayu);
    A.tambah('kayu_hangus', dahan([m, t], r * 1.02, [1, 0.6], A.acak, 9, 0.16), B.arang);
  }
  for (let i = 0; i < 16; i++) {
    const a = A.antara(0, 6.28);
    const R = A.antara(0.05, 0.34);
    A.tambah(i % 2 ? 'r_api_bara' : 'arang', geser(putar(kotak(A.antara(0.05, 0.09), 0.045, 0.04, 0.008), A.antara(0, 60), 0, A.antara(0, 180)), R * Math.cos(a), R * Math.sin(a), 0.06), i % 2 ? B.bara : B.arang);
  }
  lidahApi(A, 'r_api', 0, 0, 0.08, 0.95, 9);
  // kaki tiga + rantai + panci
  const puncak = [0, 0, 1.52];
  for (const a of [35, 155, 275]) {
    const kaki = [0.92 * Math.cos(a * RAD), 0.92 * Math.sin(a * RAD), 0];
    const arah = [puncak[0] - kaki[0], puncak[1] - kaki[1], 1.52];
    const ujung = kaki.map((v, i) => v + arah[i] * 1.13);
    A.tambah('kaki_tiga', dahan([kaki, campur3(kaki, ujung, 0.35).map((v, i) => v + (i < 2 ? 0.015 : 0)), campur3(kaki, ujung, 0.7), ujung], 0.03, [1.1, 1, 0.92, 0.8], A.acak, 8, 0.1), B.kulitKayu2);
  }
  for (const z of [1.47, 1.5, 1.53, 1.56]) A.tambah('ikat_puncak', geser(cincin(0.066, 0.013, 14, 4), 0, 0, z), B.tali);
  for (let i = 0; i < 9; i++) A.tambah('rantai', geser(putar(`${cincin(0.024, 0.007, 10, 4)} | scale(0.75,1.25,1)`, 90, i % 2 ? 90 : 0, 0) + ` | rot(0,0,${i % 2 ? 90 : 0})`, 0, 0, 1.46 - i * 0.047), B.besi);
  A.tambah('kait', pipa([[0, 0, 1.08], [0.02, 0, 1.05], [0.012, 0, 1.02], [-0.012, 0, 1.025]], 0.008, 6), B.besi);
  A.tambah('gagang_panci', pipa(barisan(0, 180, 13).map((a) => [0.2 * Math.cos(a * RAD), 0, 0.82 + 0.21 * Math.sin(a * RAD)]), 0.009, 6), B.besi);
  panci(A, 0, 0, 0.6, 0.185, 0.25, B.besiTua);
  // batang duduk + kayu cadangan + cangkir
  for (const [a, b, r] of [[[-1.35, -0.75, 0.15], [-1.25, 0.65, 0.16], 0.15], [[1.42, -0.55, 0.14], [1.2, 0.85, 0.15], 0.14]]) {
    const m = campur3(a, b, 0.5);
    A.tambah('batang_duduk', dahan([a, [m[0] + 0.03, m[1], m[2] + 0.005], b], r, [1.02, 0.96, 1], A.acak, 20, 0.035), B.kulitKayu);
    for (const [p, q] of [[a, b], [b, a]]) {
      const luar = p.map((v, i) => v + (p[i] - q[i]) * 0.004);
      A.tambah('muka_potong', batang(p, luar, r * 0.86, r * 0.84, 14), B.isiKayu);
      A.tambah('lingkar_tahun', `${cincin(r * 0.45, 0.008, 14, 4)} | rot${P(...arahZ(p, luar))} | move${P(...luar)}`, B.kulitKayu2);
    }
  }
  for (let i = 0; i < 5; i++) A.tambah('kayu_cadangan', geser(putar(silinder(0.042, 0.55, 8, 'x'), A.antara(0, 40), 0, 28 + A.antara(-7, 7)), 0.2 + (i % 3) * 0.02, 1.15 + (i % 3) * 0.095 - (i > 2 ? 0.05 : 0), 0.042 + (i > 2 ? 0.075 : 0)), i % 2 ? B.kulitKayu : B.kulitKayu2);
  A.tambah('cangkir', geser(bubut([[0, 0], [0.042, 0], [0.046, 0.085], [0.04, 0.085], [0.036, 0.01], [0, 0.01]], 14), 0.72, -0.35, 0), B.kaleng);
  A.tambah('cangkir_kuping', geser(putar(cincin(0.024, 0.006, 10, 4), 90, 0, 0), 0.77, -0.35, 0.045), B.kaleng);
  return A.selesai();
}

// kompas saku terbuka
function kompas(A, x, y, z, rz = 0) {
  A.dalam([x, y, z], [0, 0, rz], () => {
    A.tambah('kompas_badan', bubut([[0, 0], [0.042, 0], [0.047, 0.005], [0.047, 0.018], [0.041, 0.022], [0.039, 0.016], [0, 0.016]], 22), B.kuningan);
    A.tambah('kompas_muka', geser(silinder(0.038, 0.004, 20), 0, 0, 0.0165), B.putih);
    A.tambah('kompas_jarum', geser(pelat([[-0.03, 0], [0, 0.006], [0.03, 0], [0, -0.006]], 0, 0.003), 0, 0, 0.0185), B.merahTua);
    A.tambah('kompas_tutup', geser(putar(bubut([[0, 0], [0.046, 0], [0.046, 0.006], [0, 0.009]], 22), -112, 0, 0), 0, 0.066, 0.055), B.kuningan);
    A.tambah('kompas_engsel', geser(silinder(0.005, 0.03, 8, 'x'), 0, 0.048, 0.014), B.kuningan);
  });
}

// 9. meja peta lapangan
function mejaPeta() {
  const A = new Aset(109);
  const t = 0.78;
  mejaLipat(A, 1.6, 0.95, t);
  // lembar peta: ujung kiri menggulung, bidang warna darat/air tanpa tulisan
  const zp = (x, y) => t + 0.006 + 0.05 * Math.pow(Math.max(0, (-x - 0.44) / 0.18), 2) + 0.028 * Math.pow(Math.max(0, (x - 0.5) / 0.14), 2) * (0.6 + 0.4 * Math.sin(y * 7)) + 0.0008 * Math.sin(x * 9) * Math.sin(y * 11);
  A.tambah('peta', kain((u, v) => {
    const x = campur(-0.62, 0.64, u);
    const y = campur(-0.38, 0.38, v);
    return [x, y, zp(x, y)];
  }, 25, 11, 0.004), B.kertas);
  const bercak = (nama, pusat, r, benih, bahan, naik) => {
    const q = acakBenih(benih);
    const fase = [q() * 6, q() * 6, q() * 6];
    const jari = (a) => 1 + 0.22 * Math.sin(2 * a + fase[0]) + 0.13 * Math.sin(3 * a + fase[1]) + 0.07 * Math.sin(5 * a + fase[2]);
    const tepi = barisan(0, 345, 24).map((d) => [pusat[0] + r[0] * jari(d * RAD) * Math.cos(d * RAD), pusat[1] + r[1] * jari(d * RAD) * Math.sin(d * RAD)]);
    A.tambah(nama, pelat(tepi, t + 0.004 + naik, t + 0.0065 + naik), bahan);
  };
  const daratTua = M('paper', '#b7a873', 0.9);
  const daratTinggi = M('paper', '#9c8a58', 0.9);
  const air = M('paper', '#8fa6a3', 0.9);
  bercak('darat', [-0.1, 0.08], [0.27, 0.19], 5, daratTua, 0.004);
  bercak('bukit', [-0.13, 0.1], [0.14, 0.1], 5, daratTinggi, 0.006);
  bercak('darat', [0.32, -0.16], [0.17, 0.12], 9, daratTua, 0.004);
  bercak('bukit', [0.33, -0.16], [0.08, 0.06], 9, daratTinggi, 0.006);
  bercak('danau', [0.33, 0.2], [0.14, 0.09], 12, air, 0.004);
  A.tambah('sungai', pipa(lengkung([[0.24, 0.17], [0.12, -0.02], [-0.02, -0.12], [-0.12, -0.24], [-0.3, -0.3], [-0.42, -0.37]].map(([x, y]) => [x, y, zp(x, y) + 0.005]), 5), 0.006, 5), air);
  A.tambah('jalan', pipa(lengkung([[-0.45, 0.3], [-0.2, 0.28], [0.05, 0.22], [0.14, 0.06], [0.28, -0.04], [0.5, -0.05]].map(([x, y]) => [x, y, zp(x, y) + 0.006]), 5), 0.004, 5), B.merahTua);
  for (const x of [-0.36, -0.12, 0.12, 0.36]) A.tambah('garis_peta', pipa(barisan(-0.37, 0.37, 7).map((y) => [x, y, zp(x, y) + 0.003]), 0.0018, 4), B.kayuAbu);
  for (const y of [-0.2, 0, 0.2]) A.tambah('garis_peta', pipa(barisan(-0.52, 0.55, 9).map((x) => [x, y, zp(x, y) + 0.003]), 0.0018, 4), B.kayuAbu);
  // pion kayu penanda, batu pemberat, kompas, pensil, jangka
  for (const [x, y, b] of [[-0.2, 0.16, B.merahTua], [-0.08, 0.2, B.merahTua], [0.02, -0.04, B.merahTua], [0.28, -0.1, B.hijau], [0.38, -0.2, B.hijau]])
    A.tambah('pion', geser(bubut([[0, 0], [0.022, 0], [0.022, 0.006], [0.01, 0.012], [0.008, 0.032], [0.014, 0.038], [0.012, 0.052], [0, 0.056]], 14), x, y, t + 0.012), b);
  A.tambah('batu', `${batuan(0.055, 0.042, 0.03, 3, 2, 0.12)} | move${P(-0.5, -0.31, t + 0.045)}`, B.batu);
  A.tambah('batu', `${batuan(0.05, 0.04, 0.028, 8, 2, 0.12)} | move${P(0.56, -0.32, t + 0.04)}`, B.batu2);
  kompas(A, 0.1, -0.29, t + 0.012, 24);
  A.tambah('pensil', geser(putar(silinder(0.0055, 0.17, 6, 'x'), 0, 0, 32), -0.28, -0.22, t + 0.018), B.merahTua);
  A.tambah('pensil', geser(putar(silinder(0.0055, 0.14, 6, 'x'), 0, 0, -14), 0.5, 0.06, t + 0.02), B.hijau);
  A.tambah('penggaris', geser(putar(kotak(0.4, 0.035, 0.005), 0, 0, -18), -0.24, -0.02, t + 0.016), B.kayuMuda);
  lentera(A, 0.62, 0.32, t, 'r_lampu_kaca', 1.15);
  // gulungan peta cadangan + teropong
  for (const [y, r, rz] of [[0.4, 0.028, 4], [0.34, 0.024, -5]]) {
    A.tambah('peta_gulung', geser(putar(`${silinder(r, 0.62, 14, 'x')} | cut(${silinder(r * 0.6, 0.7, 12, 'x')})`, 0, 0, rz), -0.38, y, t + r + 0.004), B.kertas);
    A.tambah('pita_gulung', geser(putar(cincin(r + 0.001, 0.004, 14, 4), 0, 90, rz), -0.3, y + (rz > 0 ? 0.005 : -0.007), t + r + 0.004), B.merahTua);
  }
  for (const s of [-1, 1])
    A.tambah('teropong', geser(putar(bubut([[0, 0], [0.032, 0], [0.032, 0.02], [0.027, 0.03], [0.024, 0.075], [0.017, 0.095], [0.015, 0.125], [0.02, 0.13], [0.02, 0.142], [0, 0.142]], 16), 90, 0, 0), -0.68 + s * 0.034, 0.02, t + 0.033), B.hitam);
  A.tambah('teropong_poros', geser(silinder(0.008, 0.08, 10, 'y'), -0.68, -0.06, t + 0.036) + ` | add(${geser(kotak(0.05, 0.014, 0.012), -0.68, -0.09, t + 0.036)})`, B.besi);
  // map kulit tergantung di sisi meja
  A.tambah('tas_peta', geser(putar(kotak(0.035, 0.3, 0.24, 0.008), 0, 4, 0), 0.835, -0.05, 0.56), B.kulit);
  A.tambah('tas_peta_tutup', geser(putar(kotak(0.012, 0.31, 0.13, 0.004), 0, 4, 0), 0.86, -0.05, 0.62), B.kulit);
  A.tambah('tas_peta_gesper', geser(kotak(0.012, 0.03, 0.035), 0.872, -0.05, 0.56), B.kuningan);
  A.tambah('tas_peta_tali', pipa([[0.83, -0.18, 0.67], [0.81, -0.15, t + 0.012], [0.74, -0.05, t + 0.014], [0.81, 0.05, t + 0.012], [0.83, 0.08, 0.67]], 0.008, 5), B.kulit);
  return A.selesai();
}

// 10. radio lapangan generik di atas peti
function radioLapangan() {
  const A = new Aset(110);
  peti(A, 0, 0.02, 0, 0.8, 0.52, 0.46);
  const z = 0.46;
  // badan radio, panel muka menjorok ke dalam
  A.tambah('badan', `${geser(kotak(0.5, 0.28, 0.36, 0.014), 0, 0.02, z + 0.2)} | cut(${geser(kotak(0.45, 0.06, 0.31), 0, -0.115, z + 0.2)})`, B.hijau);
  A.tambah('panel', geser(kotak(0.45, 0.012, 0.31), 0, -0.088, z + 0.2), B.hijauTua);
  for (const s of [-1, 1]) {
    for (const zz of [0.045, 0.355]) for (const y of [-0.1, 0.14]) A.tambah('sudut', geser(kotak(0.035, 0.05, 0.035, 0.006), s * 0.245, y, z + zz), B.besi);
    A.tambah('gagang_samping', pipa([[s * 0.25, -0.06, z + 0.24], [s * 0.285, -0.05, z + 0.235], [s * 0.285, 0.09, z + 0.235], [s * 0.25, 0.1, z + 0.24]], 0.009, 6), B.kulit);
  }
  for (const x of [-0.18, 0.18]) A.tambah('kaki', geser(kotak(0.05, 0.24, 0.02), x, 0.02, z + 0.01), B.hitam);
  // pengeras suara berkisi, dua meter kaca, kenop, sakelar
  A.tambah('pengeras', geser(putar(bubut([[0, 0], [0.078, 0], [0.078, 0.012], [0.066, 0.014], [0.064, 0.006], [0, 0.006]], 26), 90, 0, 0), -0.13, -0.094, z + 0.255), B.besi);
  for (let i = -3; i <= 3; i++) A.tambah('kisi', geser(kotak(2 * Math.sqrt(0.066 ** 2 - (i * 0.018) ** 2), 0.008, 0.008), -0.13, -0.105, z + 0.255 + i * 0.018), B.besiTua);
  for (const x of [0.03, 0.15]) {
    A.tambah('meter_bingkai', geser(putar(bubut([[0, 0], [0.045, 0], [0.045, 0.014], [0.037, 0.016], [0.035, 0.008], [0, 0.008]], 22), 90, 0, 0), x, -0.094, z + 0.29), B.hitam);
    A.tambah('meter_muka', geser(silinder(0.036, 0.004, 20, 'y'), x, -0.104, z + 0.29), B.krem);
    A.tambah('meter_jarum', geser(putar(kotak(0.004, 0.003, 0.03), 0, x > 0.1 ? 35 : -25, 0), x + (x > 0.1 ? 0.008 : -0.006), -0.108, z + 0.292), B.merahTua);
  }
  for (const [x, zz, r] of [[0.03, 0.18, 0.034], [0.13, 0.18, 0.024], [0.19, 0.18, 0.018], [-0.17, 0.115, 0.022], [-0.1, 0.115, 0.022]]) {
    A.tambah('kenop_alas', geser(silinder(r + 0.008, 0.005, 20, 'y'), x, -0.0965, z + zz), B.besi);
    A.tambah('kenop', geser(putar(`${kerucut(r, r * 0.82, 0.026, 12)}`, 90, 0, 0), x, -0.098, z + zz), B.hitam);
    A.tambah('kenop_garis', geser(kotak(0.005, 0.004, r * 0.8), x, -0.126, z + zz + r * 0.35), B.krem);
  }
  for (let i = 0; i < 4; i++) {
    A.tambah('sakelar', batang([0.0 + i * 0.055, -0.094, z + 0.1], [0.0 + i * 0.055, -0.118, z + 0.1 + (i % 2 ? 0.014 : -0.012)], 0.005, 0.006, 7), B.kaleng);
    A.tambah('sakelar_alas', geser(silinder(0.011, 0.005, 10, 'y'), 0.0 + i * 0.055, -0.0965, z + 0.1), B.besi);
  }
  A.tambah('r_lampu_indikator', geser(bola(0.009, 0.009, 0.009, 10), 0.205, -0.098, z + 0.1), B.bara);
  // tutup dibuka di atas + kait
  A.tambah('tutup', geser(putar(kotak(0.5, 0.05, 0.33, 0.01), -14, 0, 0), 0, 0.215, z + 0.53), B.hijau);
  A.tambah('tutup_rusuk', [-0.14, 0.14].map((x) => geser(putar(kotak(0.03, 0.062, 0.31), -14, 0, 0), x, 0.215, z + 0.53)).reduce((a, b) => `${a} | add(${b})`), B.hijauTua);
  for (const x of [-0.16, 0.16]) A.tambah('engsel', geser(silinder(0.01, 0.06, 8, 'x'), x, 0.165, z + 0.385), B.besi);
  A.tambah('tahan_tutup', batang([0.225, 0.02, z + 0.38], [0.23, 0.19, z + 0.6], 0.005, 0.005, 5), B.besi);
  // antena lentur dengan pangkal porselen
  A.tambah('antena_alas', geser(bubut([[0, 0], [0.03, 0], [0.03, 0.012], [0.02, 0.018], [0.026, 0.03], [0.018, 0.04], [0.022, 0.052], [0.012, 0.062], [0, 0.062]], 16), -0.2, 0.09, z + 0.38), B.putih);
  A.tambah('r_antena_batang', pipa([[-0.2, 0.09, z + 0.43], [-0.2, 0.092, z + 0.9], [-0.21, 0.1, z + 1.4], [-0.235, 0.115, z + 1.85]], 0.007, 6), B.besi);
  for (const h of [0.75, 1.1, 1.45]) A.tambah('r_antena_ruas', geser(silinder(0.011, 0.03, 8), -0.2 - (h > 1 ? (h - 1) * 0.02 : 0), 0.092 + (h > 1 ? (h - 1) * 0.02 : 0), z + h), B.kuningan);
  A.tambah('r_antena_pucuk', geser(bola(0.013, 0.013, 0.013, 10), -0.235, 0.115, z + 1.86), B.kuningan);
  // gagang bicara tergeletak di peti + kabel keriting
  A.dalam([0.31, -0.13, z + 0.03], [0, 0, 62], () => {
    A.tambah('r_gagang_badan', pipa(lengkung([[-0.085, 0, 0.012], [-0.05, 0, 0.034], [0.05, 0, 0.034], [0.085, 0, 0.012]], 4), 0.015, 9), B.hitam);
    for (const s of [-1, 1]) A.tambah('r_gagang_corong', geser(putar(bubut([[0, -0.028], [0.032, -0.028], [0.034, -0.02], [0.03, 0], [0.018, 0.014], [0, 0.016]], 18), 0, s * -18, 0), s * 0.092, 0, 0.004), B.hitam);
    A.tambah('r_gagang_tombol', geser(kotak(0.05, 0.012, 0.014, 0.003), 0, -0.016, 0.034), B.besi);
  });
  A.tambah('kabel', pipa(barisan(0, 1, 73).map((t) => {
    const a = t * 2 * Math.PI * 8;
    return [0.268 - 0.02 * t + 0.012 * Math.cos(a), -0.225 + 0.135 * t, z + 0.02 + 0.03 * t + 0.012 * Math.sin(a)];
  }), 0.0036, 4), B.hitam);
  // headphone di atas badan, baterai, buku catatan polos
  A.tambah('headphone', pipa(barisan(0, 180, 11).map((a) => [0.07 + 0.075 * Math.cos(a * RAD), -0.02 + 0.03 * Math.sin(a * RAD), z + 0.385 + 0.02 * Math.sin(a * RAD)]), 0.007, 6), B.besi);
  for (const s of [-1, 1]) A.tambah('headphone_bantal', geser(putar(bubut([[0, 0], [0.034, 0], [0.038, 0.01], [0.03, 0.024], [0, 0.028]], 16), 0, 0, 0), 0.07 + s * 0.078, -0.035, z + 0.38), B.hitam);
  A.tambah('baterai', geser(kotak(0.3, 0.17, 0.2, 0.01), -0.62, 0.05, 0.1), B.hijauTua);
  A.tambah('baterai_tutup', geser(kotak(0.31, 0.18, 0.025, 0.006), -0.62, 0.05, 0.205), B.besiTua);
  for (const s of [-1, 1]) A.tambah('baterai_kutub', geser(silinder(0.014, 0.03, 10), -0.62 + s * 0.09, 0.05, 0.23), B.kuningan);
  A.tambah('baterai_gagang', pipa([[-0.7, -0.035, 0.15], [-0.7, -0.06, 0.14], [-0.54, -0.06, 0.14], [-0.54, -0.035, 0.15]], 0.007, 5), B.kulit);
  for (const s of [-1, 1]) A.tambah('kabel_baterai', pipa(lengkung([[-0.62 + s * 0.09, 0.05, 0.245], [-0.6 + s * 0.05, 0.1, 0.33], [-0.43, 0.12 + s * 0.02, 0.42], [-0.4, 0.13 + s * 0.02, z + 0.02], [-0.32, 0.12 + s * 0.02, z + 0.05], [-0.25, 0.1 + s * 0.02, z + 0.1]], 3), 0.006, 5), B.hitam);
  A.tambah('buku', geser(putar(kotak(0.13, 0.17, 0.02, 0.003), 0, 0, -12), -0.33, -0.13, z + 0.01), B.kulit);
  A.tambah('buku_kertas', geser(putar(kotak(0.12, 0.16, 0.006), 0, 0, -8), -0.33, -0.13, z + 0.023), B.kertas);
  A.tambah('pensil', geser(putar(silinder(0.005, 0.13, 6, 'x'), 0, 0, 50), -0.32, -0.13, z + 0.031), B.merahTua);
  return A.selesai();
}

// 11. tumpukan ransum: peti, karung, kaleng, terpal menutup sebagian
function tumpukanRansum() {
  const A = new Aset(111);
  // alas palet
  for (const y of [-0.42, 0, 0.42]) A.tambah('palet_bawah', geser(kotak(2.3, 0.1, 0.08), -0.15, y, 0.04), B.kayuTua);
  for (const x of barisan(-1.22, 0.92, 9)) A.tambah('palet_papan', geser(kotak(0.18, 1.02, 0.025), x, 0, 0.0925), B.papan2);
  const z = 0.105;
  peti(A, -0.9, 0.05, z, 0.76, 0.62, 0.46, 1);
  peti(A, -0.1, 0.05, z, 0.76, 0.62, 0.46, -2, B.papan2, B.papan);
  peti(A, 0.64, 0.1, z, 0.62, 0.55, 0.42, 4);
  peti(A, -0.86, 0.08, z + 0.46, 0.74, 0.58, 0.44, -3, B.papan2, B.papan);
  peti(A, -0.12, 0.09, z + 0.46, 0.7, 0.56, 0.42, 5);
  peti(A, -0.5, 0.1, z + 0.9, 0.72, 0.54, 0.38, 2);
  // terpal: menutup sisi kiri-belakang, tepinya menjuntai
  const puncak = (x, y) => {
    let h = 0.0;
    const tutup = (x0, x1, y0, y1, zz) => {
      const kx = mulus(x0 - 0.13, x0 - 0.03, x) * mulus(x1 + 0.13, x1 + 0.03, x);
      const ky = mulus(y0 - 0.13, y0 - 0.03, y) * mulus(y1 + 0.13, y1 + 0.03, y);
      h = Math.max(h, zz * kx * ky);
    };
    tutup(-1.28, 0.24, -0.26, 0.4, z + 0.93);
    tutup(-0.88, -0.12, -0.2, 0.39, z + 1.31);
    return h;
  };
  A.tambah('terpal', kain((u, v) => {
    const x = campur(-1.56, -0.2 + 0.18 * Math.sin(v * 5), u);
    const y = campur(-0.12 - 0.1 * Math.sin(u * 4), 0.74, v);
    const h = Math.max(puncak(x, y), 0.03 + 0.55 * (1 - v) * mulus(-1.5, -1.38, x) * 0);
    return [x + 0.02 * Math.sin(y * 13), y + 0.025 * Math.sin(x * 11) * v, h + 0.045 + 0.014 * Math.sin(x * 9 + y * 6)];
  }, 33, 25, 0.012), B.terpal);
  // tali pengikat terpal
  A.tambah('tali', pipa(barisan(-0.72, 0.62, 14).map((y) => { const h = y < -0.24 ? Math.max(0.2, campur(1.0, 0.25, (-0.24 - y) / 0.2)) : puncak(-0.98, y) + 0.055; return [-0.98 + 0.01 * y, Math.max(-0.32, y), y < -0.24 ? campur(1.05, 0.12, Math.min(1, (-0.24 - y) / 0.45)) : Math.max(h, 0.06)]; }), 0.013, 5), B.tali);
  // karung di depan kanan
  karung(A, 0.62, 0.12, z + 0.42, 8, 0.72, 0.46, 0.25);
  karung(A, 0.6, 0.1, z + 0.655, -14, 0.68, 0.42, 0.22, B.karungTua);
  karung(A, 0.62, -0.62, 0, 14, 0.78, 0.48, 0.26, B.karungTua);
  karung(A, 1.28, -0.35, 0, 78, 0.78, 0.48, 0.26);
  karung(A, 0.98, -0.5, 0.235, 36, 0.74, 0.44, 0.24);
  // kaleng: piramida di atas tanah dan di atas peti depan
  const kal = (x, y, zz) => {
    kaleng(A, x, y, zz, 0.052, 0.12);
    A.tambah('kaleng_pita', geser(silinder(0.0515, 0.062, 14), x, y, zz + 0.06), B.krem);
  };
  for (let i = 0; i < 4; i++) kal(-1.02 + i * 0.112, -0.55, 0);
  for (let i = 0; i < 3; i++) kal(-0.964 + i * 0.112, -0.55, 0.12);
  for (let i = 0; i < 2; i++) kal(-0.908 + i * 0.112, -0.55, 0.24);
  for (let i = 0; i < 3; i++) kal(-1.0 + i * 0.115, -0.68, 0);
  A.tambah('kaleng_guling', geser(putar(silinder(0.05, 0.12, 14, 'x'), 0, 0, 35), -0.42, -0.72, 0.05), B.kaleng);
  // peti kecil terbuka berisi roti kering
  A.dalam([-0.12, -0.62, 0], [0, 0, -8], () => {
    A.tambah('peti_buka', `${geser(kotak(0.46, 0.34, 0.24), 0, 0, 0.12)} | cut(${geser(kotak(0.42, 0.3, 0.24), 0, 0, 0.145)})`, B.papan);
    for (const zz of [0.06, 0.18]) A.tambah('peti_buka_bilah', geser(`${kotak(0.475, 0.355, 0.05)} | cut(${kotak(0.43, 0.31, 0.1)})`, 0, 0, zz), B.papan2);
    for (let i = 0; i < 8; i++) A.tambah('roti', geser(putar(bola(0.085, 0.048, 0.038, 12), A.antara(-12, 12), A.antara(-12, 12), A.antara(-14, 14)), -0.14 + (i % 4) * 0.093, i < 4 ? -0.08 : 0.07, 0.2 + A.antara(0, 0.02)), B.kulitKayu2);
    A.tambah('peti_buka_tutup', geser(putar(kotak(0.47, 0.35, 0.022), 58, 0, 0), 0, 0.27, 0.15), B.papan2);
  });
  return A.selesai();
}

/* pakaian: selubung cincin gepeng yang menggantung; tiap baris [z, x tengah, setengah lebar, setengah tebal] */
function selubungBaju(baris, kerut = 0.25, fase = 0, seg = 18) {
  return selubung(baris.map(([z, x, w, t], i) => barisan(0, 360, seg + 1).slice(0, seg).map((a) => {
    const c = Math.cos(a * RAD);
    const s = Math.sin(a * RAD);
    const k = i / (baris.length - 1);
    const g = kerut * k * Math.sin(c * 9 + fase + k * 1.5);
    return [x + w * Math.sign(c) * Math.pow(Math.abs(c), 0.85), t * s + t * g, z + 0.012 * k * Math.sin(c * 6 + fase)];
  })), 0.007);
}
function kemeja(A, id, x, z, bahan, bahan2, fase) {
  A.dalam([x, 0, z], [0, 0, 0], () => {
    A.tambah(`r_${id}_badan`, selubungBaju([[0.0, 0, 0.1, 0.028], [-0.02, 0, 0.19, 0.036], [-0.06, 0, 0.235, 0.044], [-0.18, 0, 0.225, 0.052], [-0.38, 0, 0.22, 0.055], [-0.56, 0, 0.235, 0.06], [-0.7, 0, 0.245, 0.064]], 0.3, fase), bahan);
    for (const s of [-1, 1]) {
      A.tambah(`r_${id}_lengan`, selubungBaju([[-0.035, s * 0.215, 0.05, 0.034], [-0.1, s * 0.262, 0.07, 0.038], [-0.24, s * 0.3, 0.068, 0.036], [-0.42, s * 0.325, 0.062, 0.034], [-0.56, s * 0.335, 0.056, 0.032]], 0.2, fase + s, 12), bahan);
      A.tambah(`r_${id}_manset`, `${geser(`${cincin(1, 0.1, 14, 4)} | scale(0.057,0.034,0.24)`, s * 0.335, 0, -0.55)}`, bahan2);
      A.tambah(`r_${id}_saku`, geser(kotak(0.11, 0.012, 0.12, 0.004), s * 0.1, -0.06, -0.24), bahan2);
      A.tambah(`r_${id}_tutup_saku`, geser(kotak(0.12, 0.018, 0.035, 0.004), s * 0.1, -0.061, -0.175), bahan2);
      A.tambah(`r_${id}_kerah`, geser(putar(kotak(0.11, 0.016, 0.055, 0.004), -12, 0, s * 8) + ` | rot(0,${s * 24},0)`, s * 0.05, -0.04, -0.012), bahan2);
      A.tambah(`r_${id}_jepit`, geser(kotak(0.018, 0.034, 0.09, 0.004), s * 0.15, 0, 0.02), B.kayuMuda);
    }
    A.tambah(`r_${id}_lis`, kain((u, v) => [campur(-0.017, 0.017, u), -0.05 - 0.018 * v - 0.008 * Math.sin(v * 8 + fase), campur(-0.03, -0.69, v)], 2, 9, 0.008), bahan2);
    for (const zz of [-0.1, -0.22, -0.34, -0.46, -0.58]) A.tambah(`r_${id}_kancing`, geser(silinder(0.009, 0.01, 8, 'y'), 0, -0.063 + zz * 0.02, zz), B.kuningan);
  });
}
function celana(A, id, x, z, bahan, bahan2, fase) {
  A.dalam([x, 0, z], [0, 0, 0], () => {
    A.tambah(`r_${id}_pinggul`, selubungBaju([[0, 0, 0.19, 0.035], [-0.1, 0, 0.2, 0.05], [-0.24, 0, 0.215, 0.056], [-0.3, 0, 0.2, 0.05]], 0.15, fase), bahan);
    A.tambah(`r_${id}_ban`, geser(`${cincin(1, 0.05, 20, 4)} | scale(0.19,0.038,0.42)`, 0, 0, -0.02), bahan2);
    for (const s of [-1, 1]) {
      A.tambah(`r_${id}_kaki`, selubungBaju([[-0.22, s * 0.108, 0.104, 0.052], [-0.42, s * 0.115, 0.098, 0.052], [-0.68, s * 0.12, 0.088, 0.046], [-0.98, s * 0.126, 0.084, 0.046]], 0.25, fase + s * 2, 14), bahan);
      A.tambah(`r_${id}_saku`, geser(kotak(0.1, 0.014, 0.13, 0.004), s * 0.12, -0.056, -0.42), bahan2);
      A.tambah(`r_${id}_jepit`, geser(kotak(0.018, 0.034, 0.09, 0.004), s * 0.13, 0, 0.02), B.kayuMuda);
    }
  });
}

// 12. jemuran seragam: dua tiang palang + tali, pakaian = part r_kain0..5 (ayun di sumbu x)
function jemuranSeragam() {
  const A = new Aset(112);
  const L = 4.2;
  const zt = 1.95;
  const zl = (x) => zt - 0.13 * (1 - (x / (L / 2)) ** 2);
  for (const s of [-1, 1]) {
    const x = (s * L) / 2;
    A.tambah('tiang', dahan([[x + s * 0.06, 0, -0.0], [x + s * 0.03, 0.01, 0.8], [x + s * 0.015, -0.005, 1.5], [x, 0, 2.15]], 0.05, [1.15, 1, 0.92, 0.85], A.acak, 12, 0.08), B.kulitKayu2);
    A.tambah('palang', balok([x, -0.36, 1.98], [x, 0.36, 1.98], 0.06, 0.055, 0, 0.006), B.kayu);
    for (const e of [-1, 1]) A.tambah('siku', balok([x + s * 0.01, 0, 1.68], [x, e * 0.27, 1.955], 0.035, 0.035), B.kayuTua);
    A.tambah('tali_tarik', tali([x, 0, 2.05], [x + s * 0.95, 0, 0.17], 0.03, 0.012), B.tali);
    pasak(A, x + s * 0.95, 0, s > 0 ? 0 : 180);
    for (const k of [-1, 0, 1]) A.tambah('simpul', geser(cincin(0.056, 0.012, 12, 4), x, 0, zt + k * 0.022), B.tali);
    A.tambah('gundukan', geser(bubut([[0, 0], [0.24, 0], [0.18, 0.05], [0.07, 0.1], [0, 0.11]], 16), x + s * 0.055, 0, 0), B.tanah);
  }
  A.tambah('tali_jemur', pipa(barisan(-L / 2, L / 2, 21).map((x) => [x, 0, zl(x)]), 0.012, 6), B.tali);
  A.tambah('tali_jemur', pipa(barisan(-L / 2, L / 2, 15).map((x) => [x, 0.32, zl(x) + 0.02]), 0.01, 5), B.tali);
  A.tambah('tali_jemur', pipa(barisan(-L / 2, L / 2, 15).map((x) => [x, -0.32, zl(x) + 0.02]), 0.01, 5), B.tali);
  kemeja(A, 'kain0', -1.6, zl(-1.6), B.kanvas, B.kanvasTua, 0.4);
  celana(A, 'kain1', -0.86, zl(-0.86), B.terpalCoklat, B.kulitKayu, 1.7);
  kemeja(A, 'kain2', -0.12, zl(-0.12), B.kanvasTua, B.hijauTua, 2.6);
  // kaus dalam + kaus kaki + selimut di tali tengah kanan
  A.dalam([0.56, 0, zl(0.56)], [0, 0, 0], () => {
    A.tambah('r_kain3_kaus', selubungBaju([[0.0, -0.13, 0.03, 0.014], [-0.09, -0.12, 0.04, 0.02]], 0.1, 0, 10), B.kanvasKrem);
    A.tambah('r_kain3_kaus', selubungBaju([[0.0, 0.13, 0.03, 0.014], [-0.09, 0.12, 0.04, 0.02]], 0.1, 0, 10), B.kanvasKrem);
    A.tambah('r_kain3_kaus', selubungBaju([[-0.08, 0, 0.165, 0.026], [-0.2, 0, 0.18, 0.04], [-0.4, 0, 0.175, 0.045], [-0.58, 0, 0.185, 0.048]], 0.35, 1.1), B.kanvasKrem);
    for (const s of [-1, 1]) A.tambah('r_kain3_jepit', geser(kotak(0.018, 0.034, 0.09, 0.004), s * 0.13, 0, 0.02), B.kayuMuda);
  });
  for (const [i, x] of [[0, 0.93], [1, 1.08]])
    A.dalam([x, 0, zl(x)], [0, 0, 0], () => {
      A.tambah('r_kain4_kaus_kaki', selubungBaju([[0, 0, 0.045, 0.014], [-0.14, 0, 0.045, 0.02], [-0.25, 0.005, 0.05, 0.022], [-0.31, 0.03, 0.075, 0.022], [-0.36, 0.055, 0.055, 0.016]], 0.1, i, 12), B.selimut);
      A.tambah('r_kain4_pita', geser(`${cincin(1, 0.1, 14, 4)} | scale(0.045,0.018,0.2)`, 0, 0, -0.035), B.selimutGaris);
      A.tambah('r_kain4_jepit', geser(kotak(0.018, 0.034, 0.09, 0.004), 0, 0, 0.02), B.kayuMuda);
    });
  A.tambah('r_kain5_selimut', kain((u, v) => {
    const x = campur(1.3, 1.95, u);
    const t = (v - 0.5) * 2;
    const turun = Math.max(0, Math.abs(t) - 0.03);
    const b = Math.sign(t) * (0.022 + 0.05 * turun) + 0.03 * Math.sin(u * 13 + turun * 3) * turun;
    return [x + 0.015 * Math.sin(turun * 5) * (u - 0.5), b, zl(x) + 0.026 - turun * (t < 0 ? 0.95 : 0.75) - 0.02 * turun * Math.sin(u * 7)];
  }, 17, 26, 0.012), B.selimutCoklat);
  // ember cuci + sikat di bawah
  A.tambah('bak', geser(bubut([[0, 0], [0.24, 0], [0.31, 0.24], [0.325, 0.25], [0.3, 0.25], [0.23, 0.02], [0, 0.02]], 26), -0.45, -0.7, 0), B.seng);
  A.tambah('bak_air', geser(silinder(0.275, 0.01, 24), -0.45, -0.7, 0.17), B.kaca);
  A.tambah('bak_kain', geser(`${batuan(0.17, 0.12, 0.08, 6, 2, 0.35)}`, -0.4, -0.66, 0.19), B.kanvas);
  for (const s of [-1, 1]) A.tambah('bak_kuping', geser(putar(cincin(0.05, 0.01, 12, 4), 0, 0, 0), -0.45 + s * 0.34, -0.7, 0.22), B.besi);
  A.tambah('keranjang', geser(selubung(barisan(0, 1, 6).map((k) => barisan(0, 345, 24).map((a, i) => [(0.2 + 0.06 * k + (i % 2 ? 0.01 : -0.004)) * Math.cos(a * RAD), (0.16 + 0.05 * k + (i % 2 ? 0.01 : -0.004)) * Math.sin(a * RAD), 0.012 + 0.24 * k])), 0.014), 0.7, -0.72, 0), B.rumbia);
  A.tambah('keranjang_bibir', geser(`${cincin(1, 0.06, 24, 5)} | scale(0.262,0.212,0.3)`, 0.7, -0.72, 0.25), B.rumbia2);
  A.tambah('keranjang_kain', geser(batuan(0.21, 0.165, 0.09, 11, 2, 0.3), 0.7, -0.72, 0.21), B.kanvasKrem);
  return A.selesai();
}

// 13. kursi lipat lapangan (kayu + kanvas)
function kursiLipatLapangan() {
  const A = new Aset(113);
  kursiLipat(A, 0.6, 0.52, B.kanvas);
  // jahitan kanvas sandaran, selimut kecil tersampir di lengan
  for (const s of [-1, 1])
    for (const zz of [0.7, 0.78, 0.86]) A.tambah('jahitan', geser(kotak(0.012, 0.02, 0.05), s * 0.265, 0.268 + (zz - 0.66) * 0.32, zz + 0.02), B.tali);
  A.tambah('kain_sampir', kain((u, v) => {
    const y = campur(-0.13, 0.15, u) + 0.012 * Math.sin(v * 7);
    const t = (v - 0.45) * 2;
    const datar = 0.12;
    const x = 0.335 + Math.max(-datar, Math.min(datar, t)) * 0.36 + Math.sign(t) * (Math.abs(t) > datar ? 0.008 * Math.sin(u * 14) + 0.004 : 0);
    const turun = Math.max(0, Math.abs(t) - datar);
    return [x, y, 0.722 - turun * 0.24 - 0.01 * turun * Math.sin(u * 9)];
  }, 11, 24, 0.012), B.selimutCoklat);
  return A.selesai();
}

function botol(A, x, y, z, r, t, bahan, tutup = B.hitam) {
  A.tambah('botol', geser(bubut([[0, 0], [r, 0], [r, t * 0.62], [r * 0.85, t * 0.72], [r * 0.42, t * 0.8], [r * 0.42, t * 0.93], [r * 0.5, t * 0.94], [0, t * 0.95]], 14), x, y, z), bahan);
  A.tambah('botol_tutup', geser(silinder(r * 0.52, t * 0.1, 10), x, y, z + t * 0.97), tutup);
  A.tambah('botol_pita', geser(silinder(r * 1.02, t * 0.24, 14), x, y, z + t * 0.32), B.krem);
}
// gulungan perban, tegak atau rebah
function perban(A, x, y, z, r = 0.035, t = 0.07, rebah = null) {
  const bentuk = bubut([[0.008, 0], [r, 0], [r, t], [r * 0.8, t], [r * 0.78, t - 0.004], [r * 0.55, t - 0.004], [r * 0.53, t], [0.008, t]], 16);
  A.tambah('perban', geser(rebah === null ? bentuk : `${bentuk} | move(0,0,${f(-t / 2)}) | rot(0,90,${rebah})`, x, y, rebah === null ? z : z + r), B.putih);
}
// 14. meja perlengkapan medis; tanpa lambang apa pun
function posMedis() {
  const A = new Aset(114);
  const t = 0.76;
  mejaLipat(A, 1.7, 0.72, t);
  // taplak putih menjuntai di depan dan samping
  A.tambah('taplak', kain((u, v) => {
    const x = campur(-0.78, 0.78, u);
    const s = v * 1.02;
    if (s < 0.72) return [x, 0.34 - s, t + 0.016 + 0.003 * Math.sin(x * 15 + s * 9)];
    const turun = (s - 0.72) * 1.05;
    return [x, -0.386 - 0.02 * (1 + Math.sin(x * 16)) * (turun / 0.3), t + 0.012 - turun - 0.02 * Math.sin(x * 5)];
  }, 41, 16, 0.01), B.kanvasPutih);
  // peti obat terbuka: badan, sekat, botol, tutup berengsel (r_tutup)
  const z = t + 0.02;
  A.tambah('peti_obat', `${geser(kotak(0.62, 0.34, 0.26, 0.008), -0.36, 0.13, z + 0.13)} | cut(${geser(kotak(0.57, 0.29, 0.26), -0.36, 0.13, z + 0.155)})`, B.kayu);
  for (const zz of [0.03, 0.235]) A.tambah('peti_obat_lis', `${geser(`${kotak(0.635, 0.355, 0.03)} | cut(${kotak(0.6, 0.32, 0.05)})`, -0.36, 0.13, z + zz)}`, B.kayuTua);
  A.tambah('sekat', geser(kotak(0.57, 0.012, 0.18), -0.36, 0.12, z + 0.11) + ` | add(${geser(kotak(0.012, 0.29, 0.18), -0.36, 0.13, z + 0.11)})`, B.kayuTua);
  for (const s of [-1, 1]) A.tambah('sudut_peti', geser(kotak(0.05, 0.02, 0.05, 0.003), -0.36 + s * 0.29, -0.042, z + 0.03) + ` | add(${geser(kotak(0.05, 0.02, 0.05, 0.003), -0.36 + s * 0.29, -0.042, z + 0.235)})`, B.kuningan);
  A.tambah('gesper_peti', geser(kotak(0.05, 0.014, 0.06, 0.003), -0.36, -0.046, z + 0.2), B.kuningan);
  A.dalam([-0.36, 0.3, z + 0.26], [-104, 0, 0], () => {
    A.tambah('r_tutup_papan', `${geser(kotak(0.63, 0.35, 0.09, 0.008), 0, -0.175, 0.045)} | cut(${geser(kotak(0.57, 0.29, 0.09), 0, -0.175, 0.015)})`, B.kayu);
    A.tambah('r_tutup_sabuk', geser(kotak(0.55, 0.02, 0.006), 0, -0.15, 0.052), B.kulit);
    for (let i = 0; i < 6; i++) A.tambah('r_tutup_alat', geser(batang([-0.22 + i * 0.09, -0.27, 0.05], [-0.22 + i * 0.09, -0.06, 0.05], 0.006, i % 2 ? 0.004 : 0.01, 8), 0, 0, 0), i % 2 ? B.kaleng : B.besi);
  });
  const coklat = M('glass_coklat', '#6b3d1c', 0.25);
  const hijau = M('glass_hijau', '#3f5b43', 0.25);
  const bening = M('glass_bening', '#a9bcb6', 0.2);
  for (let i = 0; i < 5; i++) botol(A, -0.59 + i * 0.115, 0.05, z + 0.03, 0.036, A.antara(0.24, 0.29), i % 2 ? hijau : coklat);
  for (let i = 0; i < 5; i++) botol(A, -0.59 + i * 0.115, 0.2, z + 0.03, 0.038, A.antara(0.27, 0.32), i % 3 === 1 ? bening : coklat, B.kayuMuda);
  // baki enamel: gunting, penjepit, kasa
  A.tambah('baki', geser(`${bubut([[0, 0], [1, 0], [1.06, 0.03], [1.1, 0.03], [1.02, -0.004], [0, -0.004]], 26)} | scale(0.2,0.13,1)`, 0.2, -0.16, z + 0.008), B.putih);
  A.tambah('baki_bibir', geser(`${cincin(1, 0.03, 26, 5)} | scale(0.215,0.14,0.2)`, 0.2, -0.16, z + 0.038), B.selimut);
  A.dalam([0.16, -0.15, z + 0.022], [0, 0, 20], () => {
    for (const s of [-1, 1]) {
      A.tambah('gunting', geser(putar(pelat([[0, -0.006], [0.1, 0], [0, 0.007], [-0.05, 0.004], [-0.05, -0.004]], 0, 0.005), 0, 0, s * 9), 0, 0, s * 0.003), B.kaleng);
      A.tambah('gunting_gagang', geser(cincin(0.019, 0.004, 14, 4), -0.066, s * -0.022, 0.004), B.kaleng);
    }
    A.tambah('penjepit', pipa([[-0.03, -0.055, 0.004], [0.06, -0.05, 0.004], [0.075, -0.056, 0.004], [0.06, -0.062, 0.004], [-0.03, -0.057, 0.004]].map(([a, b, c]) => [a, b, c]).slice(0, 3), 0.004, 5), B.kaleng);
  });
  A.tambah('kasa', geser(kotak(0.09, 0.07, 0.03, 0.006), 0.3, -0.17, z + 0.028), B.putih);
  // tumpukan perban, stoples kapas, baskom, teko
  for (const [x, y, zz] of [[0.16, 0.12, 0], [0.24, 0.12, 0], [0.32, 0.12, 0], [0.2, 0.12, 0.062], [0.28, 0.12, 0.062], [0.24, 0.12, 0.124]]) perban(A, x, y, z + zz, 0.037, 0.085, 90);
  perban(A, -0.18, -0.2, z, 0.04, 0.08);
  perban(A, -0.08, -0.23, z, 0.034, 0.07);
  A.tambah('perban_urai', kain((u, v) => [-0.18 + 0.04 + 0.26 * u * 0.4, -0.2 - 0.03 - 0.05 * u + (v - 0.5) * 0.06, z + 0.006 + 0.012 * Math.sin(u * 8)], 9, 2, 0.004), B.putih);
  A.tambah('stoples', geser(bubut([[0, 0], [0.055, 0], [0.06, 0.01], [0.06, 0.12], [0.05, 0.135], [0, 0.135]], 18), 0.5, 0.18, z), bening);
  A.tambah('stoples_tutup', geser(bubut([[0, 0], [0.058, 0], [0.058, 0.02], [0.02, 0.03], [0.02, 0.045], [0, 0.05]], 18), 0.5, 0.18, z + 0.135), B.kaleng);
  A.tambah('baskom', geser(bubut([[0, 0], [0.1, 0], [0.165, 0.075], [0.18, 0.08], [0.16, 0.08], [0.095, 0.012], [0, 0.012]], 26), 0.58, -0.12, z), B.putih);
  A.tambah('baskom_bibir', geser(cincin(0.172, 0.007, 26, 5), 0.58, -0.12, z + 0.08), B.selimut);
  A.tambah('baskom_air', geser(silinder(0.14, 0.006, 24), 0.58, -0.12, z + 0.055), bening);
  botol(A, 0.68, 0.2, z, 0.04, 0.2, hijau, B.kayuMuda);
  botol(A, 0.64, 0.1, z, 0.028, 0.14, coklat);
  // tiang infus kayu di sisi kanan
  const xi = 1.08;
  A.tambah('tiang_infus', batang([xi, 0.1, 0.03], [xi, 0.1, 1.85], 0.02, 0.016, 10), B.kayuMuda);
  for (const a of [90, 210, 330]) A.tambah('kaki_infus', balok([xi, 0.1, 0.1], [xi + 0.24 * Math.cos(a * RAD), 0.1 + 0.24 * Math.sin(a * RAD), 0.015], 0.035, 0.03), B.kayuTua);
  A.tambah('palang_infus', geser(kotak(0.34, 0.025, 0.03, 0.005), xi, 0.1, 1.8), B.kayuTua);
  A.tambah('kait_infus', pipa([[xi - 0.14, 0.1, 1.79], [xi - 0.14, 0.1, 1.74], [xi - 0.15, 0.1, 1.72]], 0.005, 5), B.besi);
  A.tambah('botol_infus', geser(bubut([[0, 0], [0.012, 0], [0.016, 0.03], [0.044, 0.06], [0.044, 0.2], [0.03, 0.22], [0, 0.22]], 16), xi - 0.14, 0.1, 1.5), bening);
  A.tambah('gelang_infus', geser(cincin(0.045, 0.004, 16, 4), xi - 0.14, 0.1, 1.68), B.besi);
  A.tambah('selang', pipa(lengkung([[xi - 0.14, 0.1, 1.5], [xi - 0.15, 0.08, 1.2], [xi - 0.09, 0.02, 0.95], [xi - 0.03, 0.05, 1.05], [xi, 0.076, 1.2]], 4), 0.006, 5), B.kulit);
  // kolong: peti, selimut lipat; tandu tergulung rebah di belakang meja
  peti(A, -0.38, 0.05, 0, 0.62, 0.42, 0.36, 3);
  for (let i = 0; i < 4; i++) A.tambah('selimut_lipat', geser(putar(kotak(0.5, 0.36, 0.055, 0.02), 0, 0, A.antara(-3, 3)), 0.32, 0.06, 0.03 + i * 0.057), [B.selimut, B.selimutCoklat, B.selimutGaris, B.selimut][i]);
  for (const s of [-1, 1]) A.tambah('galah_tandu', geser(silinder(0.022, 2.1, 12, 'x'), -0.1, 0.62 + s * 0.05, 0.09 + s * 0.012), B.kayuMuda);
  A.tambah('kanvas_tandu', dahan([[-0.93, 0.62, 0.09], [-0.1, 0.62, 0.09], [0.73, 0.62, 0.09]], 0.092, [0.95, 1, 0.95], A.acak, 22, 0.04), B.kanvas);
  for (const x of [-0.6, 0.4]) A.tambah('sabuk_tandu', geser(putar(cincin(0.096, 0.012, 20, 4), 0, 90, 0), x, 0.62, 0.092), B.kulit);
  return A.selesai();
}

// 15. lampu sorot lapangan: r_lampu = kaca, r_kepala = rumah lampu (angguk sumbu x), r_garpu = garpu (putar sumbu z)
function lampuSorot() {
  const A = new Aset(115);
  const zp = 1.45;
  const y0 = 0;
  // tripod kayu berkaki besi
  for (const a of [-90, 30, 150]) {
    const c = Math.cos(a * RAD);
    const s = Math.sin(a * RAD);
    for (const g of [-1, 1]) A.tambah('kaki', balok([0.07 * c - g * 0.03 * s, 0.07 * s + g * 0.03 * c, 0.96], [0.4 * c - g * 0.022 * s, 0.4 * s + g * 0.022 * c, 0.4], 0.028, 0.035), B.kayuMuda);
    A.tambah('kaki_bawah', balok([0.33 * c, 0.33 * s, 0.52], [0.62 * c, 0.62 * s, 0.04], 0.03, 0.035), B.kayu);
    A.tambah('klem_kaki', geser(putar(kotak(0.05, 0.1, 0.05, 0.005), 0, 0, a), 0.39 * c, 0.39 * s, 0.42), B.besi);
    A.tambah('taji', batang([0.6 * c, 0.6 * s, 0.075], [0.635 * c, 0.635 * s, 0], 0.022, 0.006, 8), B.besi);
    A.tambah('rantai_kaki', tali([0.36 * c, 0.36 * s, 0.36], [0.02 * c, 0.02 * s, 0.34], 0.05, 0.006, 5), B.besi);
  }
  A.tambah('kepala_tripod', geser(bubut([[0, 0], [0.11, 0], [0.12, 0.02], [0.12, 0.05], [0.07, 0.07], [0.05, 0.1], [0, 0.1]], 20), 0, 0, 0.93), B.hijauTua);
  A.tambah('cincin_rantai', geser(cincin(0.03, 0.007, 12, 4), 0, 0, 0.335), B.besi);
  // garpu
  A.tambah('r_garpu_poros', geser(silinder(0.042, 0.13, 14), 0, 0, 1.065), B.besi);
  A.tambah('r_garpu_lengan', pipa(lengkung([[-0.39, 0, zp], [-0.38, 0, zp - 0.2], [-0.25, 0, zp - 0.345], [0, 0, zp - 0.375], [0.25, 0, zp - 0.345], [0.38, 0, zp - 0.2], [0.39, 0, zp]], 4), 0.024, 8), B.hijau);
  for (const s of [-1, 1]) A.tambah('r_garpu_kenop', geser(silinder(0.05, 0.03, 12, 'x'), s * 0.43, 0, zp) + ` | add(${geser(kotak(0.02, 0.13, 0.024), s * 0.45, 0, zp)})`, B.besi);
  // rumah lampu: drum menghadap -y
  const d = (profil, seg = 32) => `${bubut(profil, seg)} | rot(90,0,0) | move${P(0, y0, zp)}`;
  A.tambah('r_kepala_drum', d([[0, -0.3], [0.1, -0.3], [0.2, -0.26], [0.29, -0.16], [0.315, -0.05], [0.315, 0.2], [0.33, 0.2], [0.33, 0.245], [0.295, 0.245], [0.295, 0.18], [0.27, 0.05], [0.15, -0.1], [0, -0.14]]), B.hijau);
  A.tambah('r_kepala_cermin', d([[0, -0.136], [0.15, -0.096], [0.268, 0.052], [0.268, 0.06], [0.15, -0.084], [0, -0.124]]), M('chrome', '#cfd2cc', 0.25, 0.3));
  for (const y of [-0.02, 0.09]) A.tambah('r_kepala_gelang', `${gelang(0.31, 0.326, 0.024, 32)} | rot(90,0,0) | move${P(0, -y, zp)}`, B.hijauTua);
  A.tambah('r_kepala_bibir', `${gelang(0.27, 0.338, 0.027, 32)} | rot(90,0,0) | move${P(0, -0.248, zp)}`, B.besi);
  for (const s of [-1, 1]) A.tambah('r_kepala_poros', geser(silinder(0.032, 0.09, 12, 'x'), s * 0.355, 0, zp), B.besi);
  for (const x of [-0.18, -0.06, 0.06, 0.18]) A.tambah('r_kepala_kisi', geser(kotak(0.014, 0.014, 2 * Math.sqrt(0.28 ** 2 - x * x)), x, -0.256, zp), B.besi);
  for (const a of barisan(0, 315, 8)) A.tambah('r_kepala_baut', geser(silinder(0.014, 0.02, 7, 'y'), 0.304 * Math.cos((a + 22) * RAD), -0.268, zp + 0.304 * Math.sin((a + 22) * RAD)), B.kuningan);
  A.tambah('r_kepala_cerobong', geser(kotak(0.16, 0.2, 0.09, 0.012), 0, 0.02, zp + 0.33) + ` | add(${geser(kotak(0.22, 0.26, 0.025, 0.006), 0, 0.02, zp + 0.39)})`, B.hijauTua);
  for (const y of [-0.05, 0.02, 0.09]) A.tambah('r_kepala_sirip', geser(kotak(0.17, 0.02, 0.05), 0, y, zp + 0.335), B.hitam);
  for (const s of [-1, 1]) A.tambah('r_kepala_gagang', pipa([[s * 0.17, 0.2, zp + 0.05], [s * 0.18, 0.36, zp + 0.05], [s * 0.18, 0.38, zp - 0.02], [s * 0.17, 0.34, zp - 0.1], [s * 0.15, 0.24, zp - 0.1]], 0.013, 7), B.besi);
  A.tambah('r_kepala_belakang', geser(silinder(0.075, 0.06, 18, 'y'), 0, 0.31, zp) + ` | add(${geser(silinder(0.03, 0.05, 12, 'y'), 0, 0.35, zp)})`, B.besi);
  A.tambah('r_lampu_kaca', geser(silinder(0.272, 0.012, 32, 'y'), 0, -0.222, zp), M('skyglass', '#fff0c8', 0.2));
  // kabel ke kotak aki + gulungan kabel
  A.tambah('kabel', pipa(lengkung([[0, 0.37, zp], [0.03, 0.5, zp - 0.25], [0.1, 0.42, 0.6], [0.3, 0.5, 0.06], [0.55, 0.42, 0.03], [0.72, 0.3, 0.1]], 5), 0.013, 6), B.hitam);
  A.tambah('aki', geser(kotak(0.36, 0.24, 0.24, 0.014), 0.86, 0.2, 0.14), B.hijauTua);
  A.tambah('aki_tutup', geser(kotak(0.38, 0.26, 0.035, 0.008), 0.86, 0.2, 0.265), B.hijau);
  A.tambah('aki_kaki', geser(kotak(0.05, 0.26, 0.03), 0.74, 0.2, 0.015) + ` | add(${geser(kotak(0.05, 0.26, 0.03), 0.98, 0.2, 0.015)})`, B.kayuTua);
  A.tambah('aki_gagang', pipa([[0.76, 0.2, 0.28], [0.77, 0.2, 0.34], [0.95, 0.2, 0.34], [0.96, 0.2, 0.28]], 0.01, 6), B.besi);
  A.tambah('aki_sakelar', geser(silinder(0.02, 0.02, 12, 'y'), 0.8, 0.075, 0.18) + ` | add(${geser(kotak(0.012, 0.03, 0.045), 0.92, 0.075, 0.18)})`, B.kuningan);
  for (let i = 0; i < 4; i++) A.tambah('gulung_kabel', geser(putar(cincin(0.15 - (i % 2) * 0.018, 0.013, 22, 5), A.antara(-4, 4), A.antara(-4, 4), 0), -0.72, 0.28, 0.018 + i * 0.021), B.hitam);
  A.tambah('ekor_kabel', pipa(lengkung([[-0.6, 0.36, 0.03], [-0.45, 0.42, 0.014], [-0.38, 0.32, 0.014], [-0.25, 0.36, 0.014]], 4), 0.012, 5), B.hitam);
  return A.selesai();
}

/* ================================================================== RERUNTUHAN & ALAM */
// gundukan puing/tanah landai; tepi tak beraturan, dasar di z = 0
function gundukan(A, x, y, rx, ry, t, bahan, seg = 26, tingkat = 7) {
  const f1 = A.antara(0, 6);
  const f2 = A.antara(0, 6);
  const tepi = barisan(0, 360 - 360 / seg, seg).map((a) => 1 + 0.13 * Math.sin(2 * a * RAD + f1) + 0.09 * Math.sin(3 * a * RAD + f2) + A.antara(-0.05, 0.05));
  const profil = [[0, 0]];
  for (let i = tingkat; i >= 0; i--) profil.push([i / tingkat, 0]);
  const cincinTanah = barisan(1, 0.04, tingkat).map((k) => barisan(0, 360 - 360 / seg, seg).map((a, i) => {
    const r = k * (1 + (tepi[i] - 1) * k);
    return [x + rx * r * Math.cos(a * RAD), y + ry * r * Math.sin(a * RAD)];
  }));
  const tinggi = barisan(1, 0.04, tingkat).map((k) => t * Math.pow(1 - k * k, 1.25));
  // loft perlu z naik ketat
  let lalu = -1;
  const stasiun = cincinTanah.map((r, i) => {
    const z = Math.max(lalu + 0.004, tinggi[i]);
    lalu = z;
    return `(${f(z)},${daftar(r)})`;
  });
  A.tambah('gundukan', `loft([${stasiun.join(',')}],segs=${seg})`, bahan);
  // tinggi permukaan kasar, untuk menaruh puing di atasnya
  return (px, py) => {
    const k2 = ((px - x) / rx) ** 2 + ((py - y) / ry) ** 2;
    return k2 >= 1 ? 0 : t * Math.pow(1 - k2, 1.25);
  };
}
const BATA = [0.225, 0.107, 0.066];
// bata utuh, bata patah, dan bongkahan yang berserak; tinggi(x, y) = permukaan alas
function serakBata(A, titik, tinggi, warna = [B.bata, B.bata2, B.bata3]) {
  const setengah = pelat([[-0.09, -0.052], [0.02, -0.052], [0.055, -0.02], [0.03, 0.01], [0.062, 0.03], [0.04, 0.052], [-0.09, 0.052]], -0.033, 0.033);
  warna.forEach((b, w) => {
    const utuh = [];
    const patah = [];
    titik.forEach(([x, y], i) => {
      if (i % warna.length !== w) return;
      const z = tinggi(x, y) + 0.03;
      const miring = A.acak() < 0.55 ? 8 : 40;
      (A.acak() < 0.55 ? utuh : patah).push([x, y, z + (miring > 10 ? 0.03 : 0), A.antara(-miring, miring), A.antara(-miring, miring), A.antara(0, 360)]);
    });
    if (utuh.length) A.salin('bata_utuh', kotak(...BATA, 0.006), b, utuh);
    if (patah.length) A.salin('bata_patah', setengah, b, patah);
  });
}
const titikAcak = (A, n, x, y, rx, ry) => Array.from({ length: n }, () => {
  const a = A.antara(0, 2 * Math.PI);
  const r = Math.sqrt(A.acak());
  return [x + rx * r * Math.cos(a), y + ry * r * Math.sin(a)];
});

// dinding bata patah. Kerangka lokal: u = sumbu x, muka luar = -y, tebal t; h(u) = tinggi utuh sebelum patah.
// lubang = [{u, z, w, h, kusen}] (z = ambang bawah). lapis = plester tipis di sisi luar/dalam dengan tepi terkelupas.
function dindingBata(A, o) {
  const { u0, u1, t, h, lubang = [], timbul = 60, warna = B.bata, lapis = [], rusak = 0.1 } = o;
  const langkah = 0.115;
  const n = Math.round((u1 - u0) / langkah);
  const lebar = (u1 - u0) / n;
  const kolom = [];
  let geserAcak = 0;
  for (let i = 0; i < n; i++) {
    const u = u0 + (i + 0.5) * lebar;
    if (i % 2 === 0) geserAcak = A.antara(-rusak, rusak);
    const mentah = h(u);
    kolom.push(Math.max(0.15, Math.round((mentah + (o.rapi?.(u) ? 0 : geserAcak)) / 0.075) * 0.075));
  }
  const tinggi = (u) => kolom[Math.max(0, Math.min(n - 1, Math.floor((u - u0) / lebar)))];
  const garis = (z0) => {
    const pol = [[u0, z0]];
    pol.push([u1, z0]);
    for (let i = n - 1; i >= 0; i--) {
      if (i === n - 1 || kolom[i] !== kolom[i + 1]) pol.push([u0 + (i + 1) * lebar, kolom[i]]);
      if (i === 0 || kolom[i] !== kolom[i - 1]) pol.push([u0 + i * lebar, kolom[i]]);
    }
    return pol;
  };
  let bentuk = `${pelat(garis(0), -t / 2, t / 2)} | rot(90,0,0)`;
  for (const l of lubang) {
    bentuk += ` | cut(${geser(kotak(l.w, t + 0.2, l.h), l.u, 0, l.z + l.h / 2)})`;
    if (l.lengkung) bentuk += ` | cut(${geser(`${silinder(l.w / 2, t + 0.2, 20, 'y')} | scale(1,1,0.4)`, l.u, 0, l.z + l.h)})`;
  }
  A.tambah('dinding', bentuk, warna);
  const bebas = (u, z, m = 0.13) => z < tinggi(u - m) - 0.05 && z < tinggi(u + m) - 0.05 && u - m > u0 && u + m < u1 && !lubang.some((l) => Math.abs(u - l.u) < l.w / 2 + m && z > l.z - 0.08 && z < l.z + l.h + 0.12);
  // bata timbul mengikuti lapis bata supaya dinding tidak polos
  [B.bata, B.bata2, B.bata3].forEach((b) => {
    const letak = [];
    for (let i = 0; i < timbul / 3; i++) {
      const baris = Math.floor(A.antara(2, 1 + Math.max(...kolom) / 0.075));
      const z = (baris + 0.5) * 0.075;
      const u = u0 + 0.13 + Math.floor(A.antara(0, (u1 - u0) / 0.235)) * 0.235 + (baris % 2) * 0.117;
      const sisi = A.acak() < 0.5 ? -1 : 1;
      if (bebas(u, z)) letak.push([u, sisi * (t / 2 - 0.036 + A.antara(0.0, 0.012)), z]);
    }
    if (letak.length) A.salin('bata_timbul', kotak(...BATA, 0.006), b, letak);
  });
  // bata goyah di garis patahan
  const goyah = [];
  for (let i = 1; i < n - 1; i += 2) if (!o.rapi?.(u0 + (i + 0.5) * lebar) && A.acak() < 0.6) goyah.push([u0 + (i + 0.5) * lebar, A.antara(-t / 4, t / 4), kolom[i] + 0.03, A.antara(-8, 8), A.antara(-10, 10), A.antara(-30, 30)]);
  if (goyah.length) A.salin('bata_goyah', kotak(...BATA, 0.006), B.bata3, goyah);
  // lapis plester: bidang tipis bertepi gelombang patah
  for (const { sisi, a, b, z0, z1, bahan, compang = 0.18 } of lapis) {
    const m = Math.max(4, Math.round((b - a) / 0.14));
    const fase = [A.antara(0, 6), A.antara(0, 6), A.antara(0, 6)];
    const kelupas = (u, k) => Math.max(0, 0.45 + 0.32 * Math.sin(u * 3.1 + fase[k]) + 0.18 * Math.sin(u * 8.3 + fase[2 - k]) + A.antara(-0.08, 0.08));
    const atas = [];
    const bawah = [];
    for (let i = 0; i <= m; i++) {
      const u = a + ((b - a) * i) / m;
      const batas = Math.min(tinggi(u - 0.1), tinggi(u + 0.1), tinggi(u)) - 0.06;
      const zt = Math.min(batas, z1 - (o.rapi?.(u) && batas > z1 ? 0 : compang * kelupas(u, 0)));
      const zb = z0 + (z0 > 0.4 ? compang * 0.6 * kelupas(u, 1) : 0);
      if (zt > zb + 0.12) {
        atas.push([u + (i > 0 && i < m ? A.antara(-0.03, 0.03) : 0), zt]);
        bawah.push([u, zb]);
      } else if (atas.length) break;
    }
    if (atas.length < 2) continue;
    let g = `${pelat([...bawah, ...atas.reverse()], -0.014, 0.014)} | rot(90,0,0) | move${P(0, sisi * (t / 2 + 0.01), 0)}`;
    for (const l of lubang) if (l.u + l.w / 2 > a - 0.2 && l.u - l.w / 2 < b + 0.2) g += ` | cut(${geser(kotak(l.w + 0.02, 0.2, l.h + 0.02), l.u, sisi * (t / 2 + 0.01), l.z + l.h / 2)})`;
    A.tambah('plester', g, bahan);
  }
  // ambang, lintel, dan kusen sisa
  for (const l of lubang) {
    if (l.polos) continue;
    if (l.z > 0.3) A.tambah('ambang', geser(kotak(l.w + 0.26, t + 0.14, 0.1, 0.012), l.u, -0.02, l.z - 0.05), B.batu3);
    if (!l.lengkung) A.tambah('lintel', geser(kotak(l.w + 0.4, t + 0.05, 0.17, 0.01), l.u, 0, l.z + l.h + 0.085), l.kayu ? B.kayuTua : B.batu3);
    const kusen = l.kusen ?? 'utuh';
    const bk = l.bahan ?? B.kayuAbu;
    if (kusen !== 'kosong') {
      for (const s of [-1, 1]) A.tambah('kusen', geser(kotak(0.07, 0.12, l.h), l.u + s * (l.w / 2 - 0.035), 0.02, l.z + l.h / 2), bk);
      A.tambah('kusen', geser(kotak(l.w, 0.12, 0.07), l.u, 0.02, l.z + l.h - 0.035), bk);
      if (l.z > 0.3) {
        A.tambah('kusen', geser(kotak(l.w, 0.12, 0.07), l.u, 0.02, l.z + 0.035), bk);
        if (kusen === 'utuh') {
          A.tambah('kisi_jendela', geser(kotak(0.045, 0.06, l.h), l.u, 0.02, l.z + l.h / 2), bk);
          A.tambah('kisi_jendela', geser(kotak(l.w, 0.06, 0.045), l.u, 0.02, l.z + l.h * 0.62), bk);
        } else {
          A.tambah('kisi_jendela', geser(putar(kotak(0.045, 0.05, l.h * 0.55), 0, 14, 0), l.u + 0.04, 0.02, l.z + l.h * 0.3), bk);
          A.tambah('kisi_jendela', geser(kotak(l.w * 0.45, 0.06, 0.045), l.u - l.w * 0.26, 0.02, l.z + l.h * 0.62), bk);
        }
        // pecahan kaca di sudut bingkai
        for (const [sx, sz] of [[-1, -1], [1, 1]]) {
          const px = l.u + sx * (l.w / 2 - 0.07);
          const pz = sz < 0 ? l.z + 0.07 : l.z + l.h - 0.07;
          A.tambah('pecah_kaca', `${pelat([[0, 0], [-sx * 0.26, 0], [-sx * 0.1, -sz * 0.09], [-sx * 0.12, -sz * 0.2], [0, -sz * 0.33]], -0.006, 0.006)} | rot(90,0,0) | move${P(px, 0.03, pz)}`, B.kaca);
        }
      }
    }
  }
  return { tinggi };
}

// 16. sudut rumah bata jebol; dua sayap: 4 m di muka (-y), 3,4 m ke belakang di kiri
function tembokRobohBata() {
  const A = new Aset(116);
  const t = 0.34;
  // sayap depan memanjang x, sudut di (-1.9, -1.4)
  A.dalam([0, -1.4, 0], [0, 0, 0], () => {
    dindingBata(A, {
      u0: -2.07, u1: 2.0, t, timbul: 150, rusak: 0.16,
      h: (u) => (u < -1.2 ? 3.35 - (u + 2.07) * 0.25 : u < 0.55 ? 3.05 - mulus(-1.2, 0.55, u) * 0.75 : 2.3 - mulus(0.55, 1.95, u) * 1.95),
      lubang: [{ u: -0.55, z: 0.95, w: 1.0, h: 1.15, kusen: 'patah' }],
      lapis: [
        { sisi: 1, a: -1.85, b: 1.35, z0: 0.05, z1: 2.7, bahan: B.plester, compang: 0.45 },
        { sisi: -1, a: -2.05, b: -1.3, z0: 0.9, z1: 2.9, bahan: B.plester2, compang: 0.4 },
        { sisi: -1, a: 0.35, b: 1.3, z0: 0.12, z1: 1.35, bahan: B.plester2, compang: 0.5 },
      ],
    });
  });
  // sayap samping ke belakang (muka luar = -x)
  A.dalam([-1.9, 0.38, 0], [0, 0, -90], () => {
    dindingBata(A, {
      u0: -1.75, u1: 1.6, t, timbul: 120, rusak: 0.16,
      h: (u) => 0.5 + mulus(-1.75, 0.2, u) * 2.0 + mulus(0.4, 1.6, u) * 0.9,
      lubang: [{ u: 0.35, z: 0.0, w: 0.95, h: 1.95, kusen: 'kosong', kayu: true }],
      lapis: [
        { sisi: 1, a: 0.95, b: 1.55, z0: 0.05, z1: 2.8, bahan: B.plester, compang: 0.4 },
        { sisi: 1, a: -1.4, b: -0.25, z0: 0.05, z1: 1.5, bahan: B.plester, compang: 0.4 },
        { sisi: -1, a: -1.2, b: -0.25, z0: 0.35, z1: 1.6, bahan: B.plester2, compang: 0.4 },
      ],
    });
  });
  // daun pintu miring bersandar, pondasi, lantai papan sisa
  A.tambah('daun_pintu', `${kotak(0.05, 0.85, 1.85, 0.006)} | rot(0,14,-8) | move${P(-1.38, 0.1, 0.93)}`, B.kayuAbu2);
  for (const zz of [0.4, 1.4]) A.tambah('palang_pintu', `${kotak(0.03, 0.8, 0.12)} | move${P(0.04, 0, zz - 0.93)} | rot(0,14,-8) | move${P(-1.38, 0.1, 0.93)}`, B.kayuAbu);
  A.tambah('pondasi', geser(kotak(4.35, 0.5, 0.14, 0.02), 0.02, -1.4, 0.07), B.batu2);
  A.tambah('pondasi', geser(kotak(0.5, 3.6, 0.14, 0.02), -1.9, 0.35, 0.07), B.batu2);
  for (let i = 0; i < 9; i++) {
    const y = -1.08 + i * 0.27;
    A.tambah('lantai', papanPatah([-1.7, y, 0.1], [A.antara(-0.6, 1.1), y, 0.1], 0.25, 0.04, A.acak), i % 2 ? B.papan2 : B.kayuAbu2);
  }
  // balok kayu tersisa di puncak dan balok roboh
  A.tambah('balok_sisa', papanPatah([-1.9, -1.35, 2.62], [-1.75, 0.35, 2.5], 0.16, 0.18, A.acak), B.kayuTua);
  A.tambah('balok_sisa', papanPatah([-1.1, -1.5, 2.55], [-1.0, -0.55, 2.42], 0.14, 0.16, A.acak), B.kayuTua);
  A.tambah('balok_roboh', papanPatah([-1.5, 0.75, 1.75], [0.95, -0.55, 0.12], 0.15, 0.17, A.acak), B.kayuTua);
  A.tambah('balok_roboh', papanPatah([1.7, 0.55, 0.12], [0.1, -0.75, 0.42], 0.13, 0.14, A.acak, true), B.kayuAbu2);
  // puing
  const z1 = gundukan(A, 1.25, -1.35, 1.25, 0.85, 0.52, B.puing);
  const z2 = gundukan(A, -1.7, 1.75, 0.8, 0.7, 0.36, B.puing);
  const z = (x, y) => Math.max(z1(x, y), z2(x, y));
  serakBata(A, [...titikAcak(A, 95, 1.25, -1.35, 1.25, 0.95), ...titikAcak(A, 34, -1.65, 1.7, 0.9, 0.8), ...titikAcak(A, 22, 0.2, 0.2, 1.7, 1.2), ...titikAcak(A, 14, -0.6, -2.0, 1.4, 0.35)], z);
  // bongkah dinding yang masih menempel (beberapa lapis bata)
  for (const [x, y, rz, rx] of [[0.75, -1.95, 24, 68], [1.85, -0.75, -50, 20]]) {
    A.dalam([x, y, z(x, y) + 0.12], [rx, 8, rz], () => {
      for (let i = 0; i < 4; i++)
        for (let j = 0; j < 3 - (i === 3 ? 1 : 0); j++) A.tambah('bongkah', geser(kotak(...BATA, 0.005), (j - 1) * 0.232 + (i % 2) * 0.115, 0, (i - 1.5) * 0.074), [B.bata, B.bata2, B.bata3][(i + j) % 3]);
      A.tambah('adukan', kotak(0.6, 0.095, 0.28), B.plester2);
    });
  }
  return A.selesai();
}

// lembar genteng satuan (lengkung tipis), panjang searah -y (turun), lebar x
const bentukGenteng = (w = 0.25, l = 0.36) => kain((u, v) => [(v - 0.5) * w, -u * l, 0.03 * Math.sin(Math.PI * v * 1.0) + u * 0.02], 2, 5, 0.014);

// 17. rumah dua lantai setengah runtuh: 8 × 6,4 m, bubungan 8,7 m di sisi kiri
function rumahHancurEropa() {
  const A = new Aset(117);
  const W = 8;
  const D = 6.4;
  const t = 0.4;
  const L2 = 3.05;
  const E = 5.9;
  const Hb = 8.7;
  const krem = M('plaster', '#bda98a', 0.95);
  const kremTua = M('plaster', '#a18c6d', 0.95);
  const biruDalam = M('plaster', '#8a9a98', 0.95);
  const kuningDalam = M('plaster', '#c0a468', 0.95);
  const rapi = (u) => false;
  // dinding depan
  A.dalam([0, -D / 2 + t / 2, 0], [0, 0, 0], () => {
    dindingBata(A, {
      u0: -W / 2, u1: W / 2, t, timbul: 210, rusak: 0.17, rapi: (u) => u < -1.8,
      h: (u) => (u < -1.75 ? E : u < 0.3 ? E - mulus(-1.75, 0.2, u) * 1.7 : 4.15 - mulus(0.3, 2.1, u) * 2.6 - mulus(2.4, 4, u) * 0.6),
      lubang: [
        { u: -2.75, z: 0.95, w: 1.1, h: 1.45, kusen: 'patah' },
        { u: -0.85, z: 0.12, w: 1.15, h: 2.25, kusen: 'rangka' },
        { u: -2.75, z: L2 + 0.85, w: 1.05, h: 1.4, kusen: 'utuh' },
      ],
      lapis: [
        { sisi: -1, a: -4.0, b: -1.7, z0: 0.62, z1: 5.8, bahan: krem, compang: 0.25 },
        { sisi: -1, a: -1.75, b: 0.75, z0: 0.62, z1: 4.6, bahan: krem, compang: 0.7 },
        { sisi: 1, a: -3.6, b: -1.05, z0: 0.15, z1: L2 - 0.15, bahan: kuningDalam, compang: 0.3 },
        { sisi: 1, a: -3.6, b: -0.8, z0: L2 + 0.1, z1: 5.75, bahan: biruDalam, compang: 0.5 },
        { sisi: 1, a: -0.2, b: 1.4, z0: 0.15, z1: 2.4, bahan: kuningDalam, compang: 0.8 },
      ],
    });
  });
  // dinding kiri dengan gewel utuh (muka luar = -x)
  A.dalam([-W / 2 + t / 2, 0, 0], [0, 0, -90], () => {
    dindingBata(A, {
      u0: -D / 2 + t, u1: D / 2 - t, t, timbul: 190, rusak: 0.12,
      h: (u) => E + (Hb - E - 0.12) * (1 - Math.abs(u) / (D / 2)) - (u > 0.9 && u < 1.9 ? 0.55 : 0),
      lubang: [
        { u: -1.3, z: 0.95, w: 0.95, h: 1.35, kusen: 'patah' },
        { u: 1.25, z: L2 + 0.85, w: 0.95, h: 1.3, kusen: 'patah' },
        { u: -1.3, z: L2 + 0.85, w: 0.95, h: 1.3, kusen: 'utuh' },
        { u: 0, z: 6.5, w: 0.65, h: 0.8, kusen: 'utuh' },
      ],
      lapis: [
        { sisi: -1, a: -2.8, b: 0.4, z0: 0.62, z1: 5.85, bahan: krem, compang: 0.35 },
        { sisi: -1, a: 0.75, b: 2.8, z0: 2.3, z1: 5.7, bahan: krem, compang: 0.6 },
        { sisi: -1, a: -1.4, b: 1.4, z0: 6.0, z1: 8.0, bahan: krem, compang: 0.5 },
        { sisi: 1, a: -2.75, b: 2.75, z0: 0.15, z1: L2 - 0.15, bahan: kuningDalam, compang: 0.2 },
        { sisi: 1, a: -2.75, b: 2.75, z0: L2 + 0.1, z1: 5.75, bahan: biruDalam, compang: 0.35 },
      ],
    });
  });
  // dinding belakang
  A.dalam([0, D / 2 - t / 2, 0], [0, 0, 180], () => {
    dindingBata(A, {
      u0: -W / 2, u1: W / 2, t, timbul: 200, rusak: 0.17, rapi: (u) => u > 2.2,
      h: (u) => (u > 0.2 ? E - mulus(2.2, 0.2, u) * 0.9 : 5.0 - mulus(0.2, -1.4, u) * 1.6 - mulus(-1.6, -3.4, u) * 1.6),
      lubang: [
        { u: 2.6, z: 0.95, w: 1.0, h: 1.35, kusen: 'utuh' },
        { u: 0.35, z: 0.12, w: 1.0, h: 2.1, kusen: 'rangka' },
        { u: -2.2, z: 0.95, w: 1.0, h: 1.3, kusen: 'patah' },
        { u: 2.6, z: L2 + 0.85, w: 1.0, h: 1.3, kusen: 'patah' },
      ],
      lapis: [
        { sisi: -1, a: 1.3, b: 4.0, z0: 0.62, z1: 5.8, bahan: krem, compang: 0.3 },
        { sisi: -1, a: -1.4, b: 1.2, z0: 1.6, z1: 4.4, bahan: krem, compang: 0.9 },
        { sisi: 1, a: 0.0, b: 3.6, z0: 0.15, z1: L2 - 0.15, bahan: kuningDalam, compang: 0.25 },
        { sisi: 1, a: 0.3, b: 3.6, z0: L2 + 0.1, z1: 5.6, bahan: biruDalam, compang: 0.6 },
        { sisi: 1, a: -3.2, b: -0.3, z0: 0.15, z1: 2.5, bahan: kuningDalam, compang: 0.7 },
      ],
    });
  });
  // dinding kanan: tinggal potongan rendah
  A.dalam([W / 2 - t / 2, 0, 0], [0, 0, 90], () => {
    dindingBata(A, {
      u0: -D / 2 + t, u1: D / 2 - t, t, timbul: 90, rusak: 0.2,
      h: (u) => 0.75 + 0.35 * Math.sin(u * 2.4) + mulus(1.2, 2.8, u) * 1.3,
      lapis: [{ sisi: 1, a: 1.0, b: 2.75, z0: 0.15, z1: 2.1, bahan: kuningDalam, compang: 0.5 }, { sisi: -1, a: -2.7, b: -1.2, z0: 0.3, z1: 0.9, bahan: krem, compang: 0.3 }],
    });
  });
  // plint, pita lantai, batu sudut
  A.tambah('plint', geser(`${kotak(W + 0.16, D + 0.16, 0.6, 0.03)} | cut(${kotak(W - 2 * t, D - 2 * t, 0.8)}) | cut(${geser(kotak(1.15, 1, 0.6), -0.85, -D / 2, 0.12)}) | cut(${geser(kotak(1.0, 1, 0.6), -0.35, D / 2, 0.12)})`, 0, 0, 0.3), B.batu2);
  A.tambah('pita', papanPatah([-W / 2 - 0.06, -D / 2 - 0.03, L2 + 0.02], [0.7, -D / 2 - 0.03, L2 + 0.02], 0.16, 0.2, A.acak), B.batu3);
  A.tambah('pita', geser(kotak(0.14, D + 0.1, 0.2), -W / 2 - 0.03, 0, L2 + 0.02), B.batu3);
  A.tambah('pita', papanPatah([-W / 2 - 0.06, D / 2 + 0.03, L2 + 0.02], [1.3, D / 2 + 0.03, L2 + 0.02], 0.16, 0.2, A.acak), B.batu3);
  for (const sy of [-1, 1])
    for (let i = 0; i < 12; i++) {
      const p = i % 2 ? 0.42 : 0.28;
      A.tambah('batu_sudut', geser(kotak(p, p, 0.3, 0.02), -W / 2 + p / 2 - 0.045, sy * (D / 2 - p / 2 + 0.045), 0.78 + i * 0.44), B.batu3);
    }
  // tangga depan
  for (let i = 0; i < 2; i++) A.tambah('undak', geser(kotak(1.6, 0.42 + (1 - i) * 0.32, 0.12, 0.015), -0.85, -D / 2 - 0.25 - (1 - i) * 0.16 + 0.02, 0.06 + i * 0.12), B.batu);
  // lantai dasar + lantai dua: gelagar dan papan patah
  A.tambah('lantai_dasar', geser(kotak(W - 2 * t, D - 2 * t, 0.12), 0, 0, 0.06), B.beton2);
  for (let i = 0; i < 9; i++) {
    const x = -3.35 + i * 0.58;
    const penuh = x < 0.2;
    const ya = D / 2 - 0.25;
    if (penuh) A.tambah('gelagar', geser(kotak(0.13, D - 0.55, 0.2), x, 0, L2 - 0.18), B.kayuTua);
    else A.tambah('gelagar', papanPatah([x, ya, L2 - 0.18], [x + A.antara(-0.1, 0.15), ya - A.antara(1.6, 3.4), L2 - 0.18 - A.antara(0.1, 0.9)], 0.13, 0.2, A.acak), B.kayuTua);
  }
  for (let i = 0; i < 20; i++) {
    const y = -D / 2 + 0.55 + i * 0.28;
    const ujung = 0.55 + 0.7 * Math.sin(i * 0.7 + 1) + A.antara(-0.5, 0.35) + (i > 13 ? 0.8 : 0);
    A.tambah('papan_lantai', papanPatah([-W / 2 + t, y, L2 - 0.055], [ujung, y, L2 - 0.055 - (i % 4 === 1 ? 0.05 : 0)], 0.265, 0.045, A.acak), i % 3 ? B.papan2 : B.kayuAbu2);
  }
  // sekat dalam lantai dasar + lantai dua
  A.dalam([-1.75, 0.55, 0.12], [0, 0, 90], () => {
    A.tambah('sekat', `${geser(kotak(D - 1.9, 0.14, L2 - 0.4), 0, 0, (L2 - 0.4) / 2)} | cut(${geser(kotak(0.95, 0.4, 2.05), -0.9, 0, 1.02)})`, kuningDalam);
    for (const s of [-1, 1]) A.tambah('kusen_sekat', geser(kotak(0.08, 0.2, 2.05), -0.9 + s * 0.48, 0, 1.02), B.kayuAbu);
    A.tambah('kusen_sekat', geser(kotak(1.12, 0.2, 0.1), -0.9, 0, 2.08), B.kayuAbu);
  });
  // tangga dalam sepanjang dinding belakang
  for (let i = 0; i < 13; i++) {
    const x = 1.45 - i * 0.23;
    const z = 0.12 + (i + 0.6) * 0.215;
    A.tambah('anak_tangga', geser(kotak(0.27, 0.95, 0.045), x, D / 2 - t - 0.5, z), i % 2 ? B.papan : B.papan2);
  }
  for (const y of [D / 2 - t - 0.96, D / 2 - t - 0.06]) A.tambah('ibu_tangga', balok([1.6, y, 0.16], [-1.45, y, 2.98], 0.05, 0.24), B.kayuTua);
  for (let i = 0; i < 6; i++) A.tambah('jeruji_tangga', geser(kotak(0.035, 0.035, 0.8), 1.3 - i * 0.46, D / 2 - t - 0.96, 0.68 + i * 0.43), B.kayuAbu);
  A.tambah('pegangan_tangga', balok([1.4, D / 2 - t - 0.96, 1.0], [-1.1, D / 2 - t - 0.96, 3.33], 0.055, 0.06), B.kayuAbu);
  // cerobong berdiri sendiri di sisi kanan, perapian di dua lantai
  const cx = 2.95;
  const cy = 1.25;
  A.dalam([cx, cy, 0], [0, 0, 0], () => {
    A.tambah('cerobong', `${geser(kotak(0.85, 1.3, 3.6), 0, 0, 1.8)} | cut(${geser(kotak(0.6, 0.8, 0.85), -0.25, 0, 0.55)})`, B.bata2);
    A.tambah('cerobong', `loft([(3.55,${daftar([[-0.42, -0.65], [0.42, -0.65], [0.42, 0.65], [-0.42, 0.65]])}),(4.3,${daftar([[-0.33, -0.4], [0.33, -0.4], [0.33, 0.4], [-0.33, 0.4]])}),(6.7,${daftar([[-0.32, -0.38], [0.32, -0.38], [0.32, 0.38], [-0.32, 0.38]])})]) | cut(${geser(kotak(0.4, 0.4, 0.5), -0.25, -0.3, 6.6)})`, B.bata2);
    A.tambah('rak_perapian', geser(kotak(0.3, 1.45, 0.09, 0.012), -0.5, 0, 1.12), B.batu3);
    for (const s of [-1, 1]) A.tambah('tiang_perapian', geser(kotak(0.14, 0.2, 1.0, 0.012), -0.46, s * 0.55, 0.6), B.batu3);
    A.tambah('jelaga', geser(kotak(0.05, 0.7, 0.75), 0.0, 0, 0.55), B.arang);
    A.tambah('kepala_cerobong', papanPatah([-0.4, 0.12, 6.42], [0.42, 0.12, 6.42], 0.62, 0.1, A.acak, true), B.batu2);
    const baru = [];
    [B.bata, B.bata3].forEach((b, k) => {
      const l = [];
      for (let i = 0; i < 26; i++) {
        const baris = Math.floor(A.antara(2, 84));
        const z = baris * 0.075 + 0.04;
        const lebar = z < 3.5 ? [0.425, 0.65] : z > 4.35 ? [0.325, 0.385] : null;
        if (!lebar) continue;
        const s = A.acak() < 0.5 ? -1 : 1;
        if (A.acak() < 0.5) l.push([A.antara(-lebar[0] + 0.13, lebar[0] - 0.13), s * (lebar[1] - 0.04), z]);
        else if (z > 1.3 || s > 0) l.push([s * (lebar[0] - 0.04), A.antara(-lebar[1] + 0.13, lebar[1] - 0.13), z, 0, 0, 90]);
      }
      A.salin('bata_cerobong', kotak(...BATA, 0.006), b, l);
      baru.push(l);
    });
    const goyah = [];
    for (let i = 0; i < 9; i++) goyah.push([A.antara(-0.24, 0.24), A.antara(-0.3, 0.3), 6.72 + (i % 2) * 0.03, 0, A.antara(-8, 8), A.antara(0, 180)]);
    A.salin('bata_goyah', kotak(...BATA, 0.006), B.bata, goyah);
  });
  // atap sisi kiri: kuda-kuda, reng, genteng berlubang
  const mir = Math.atan2(Hb - E, D / 2) / RAD;
  const panjangLereng = Math.hypot(D / 2 + 0.35, ((Hb - E) * (D / 2 + 0.35)) / (D / 2));
  const xKanan = 0.35;
  A.tambah('bubungan', papanPatah([-W / 2 - 0.15, 0, Hb - 0.12], [xKanan + 0.35, 0, Hb - 0.12], 0.14, 0.2, A.acak), B.kayuTua);
  for (const s of [-1, 1]) {
    A.tambah('balok_tepi', papanPatah([-W / 2 + 0.05, s * (D / 2 - 0.2), E + 0.05], [s < 0 ? -1.3 : 0.2, s * (D / 2 - 0.2), E + 0.05], 0.16, 0.14, A.acak), B.kayuTua);
    for (let i = 0; i < 7; i++) {
      const x = -W / 2 + 0.02 + i * 0.7;
      const kaki = [x, s * (D / 2 + 0.35), E - 0.02 - 0.3];
      const pucuk = [x, s * 0.04, Hb - 0.16];
      const patah = i > 5 || (i === 5 && s < 0);
      if (patah) A.tambah('kasau', papanPatah(pucuk, campur3(pucuk, kaki, 0.45 + 0.2 * (i % 2)), 0.09, 0.13, A.acak), B.kayuTua);
      else A.tambah('kasau', balok(kaki, pucuk, 0.09, 0.13), B.kayuTua);
    }
    // kerangka lereng: titik lokal (x, jarak dari bubungan)
    const diLereng = (x, d, naik) => [x, s * (d * Math.cos(mir * RAD)), Hb - 0.08 - d * Math.sin(mir * RAD) + naik];
    for (let i = 1; i < 12; i++) {
      const d = i * 0.36;
      const xu = xKanan - 0.2 + 0.5 * Math.sin(i * 1.9 + s) - (d > 3.2 && s < 0 ? 1.0 : 0);
      A.tambah('reng', `${pelat(poligonPatah(xu + W / 2 + 0.2, 0.05, A.acak), -0.018, 0.018)} | rot${P(-s * mir, 0, 0)} | move${P(...diLereng(-W / 2 - 0.2, d, 0.075))}`, B.kayuAbu2);
    }
    const lubangAtap = [[-2.1, 1.7, 0.75], [-0.4, 2.9, 0.8], [-3.3, 3.2, 0.45]];
    const letak = [[], [], []];
    for (let r = 0; r < 12; r++)
      for (let c = 0; c < 18; c++) {
        const x = -W / 2 - 0.1 + c * 0.245 + (r % 2) * 0.0;
        const d = 0.04 + r * 0.325;
        const tepi = xKanan - 0.45 + 0.45 * Math.sin(r * 1.3 + s * 2);
        if (x > tepi || lubangAtap.some(([lx, ld, lr]) => Math.hypot(x - lx - (s > 0 ? 0.5 : 0), (d - ld) * 0.9) < lr + A.antara(-0.12, 0.12))) continue;
        const goyang = A.acak() < 0.12 ? 9 : 1.5;
        const p = diLereng(x, d, 0.115);
        letak[Math.floor(A.acak() * 3)].push([...p, mir, A.antara(-1, 1), (s > 0 ? 180 : 0) + A.antara(-goyang, goyang)]);
      }
    [B.genteng, B.genteng2, B.genteng3].forEach((b, k) => A.salin('genteng', bentukGenteng(0.26, 0.37), b, letak[k]));
  }
  for (let i = 0; i < 13; i++) {
    const x = -W / 2 - 0.05 + i * 0.32;
    if (x > 0) break;
    A.tambah('kerpus', geser(`${silinder(0.13, 0.35, 12, 'x')} | intersect(${geser(kotak(0.5, 0.4, 0.2), 0, 0, 0.1)})`, x, 0, Hb + 0.0), i % 2 ? B.genteng : B.genteng2);
  }
  // perabot tersisa: ranjang besi di tepi lantai dua, lemari, meja patah
  A.dalam([-0.55, -0.2, L2 - 0.03], [0, 6, 4], () => {
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) A.tambah('ranjang', geser(silinder(0.025, sx < 0 ? 1.05 : 0.75, 8), sx * 0.95, sy * 0.42, sx < 0 ? 0.52 : 0.37), B.besi);
      A.tambah('ranjang', pipa(barisan(0, 180, 9).map((a) => [sx * 0.95, 0.42 * Math.cos(a * RAD), (sx < 0 ? 1.03 : 0.73) + 0.14 * Math.sin(a * RAD)]), 0.022, 6), B.besi);
      for (const y of [-0.2, 0, 0.2]) A.tambah('ranjang', geser(silinder(0.013, sx < 0 ? 0.75 : 0.45, 6), sx * 0.95, y, sx < 0 ? 0.76 : 0.6), B.besi);
      A.tambah('ranjang', geser(silinder(0.018, 0.84, 7, 'y'), sx * 0.95, 0, 0.38), B.besi);
    }
    A.tambah('kasur', kain((u, v) => [campur(-0.92, 0.95, u), campur(-0.42, 0.42, v), 0.45 + 0.03 * Math.sin(u * 7) * Math.sin(Math.PI * v) - 0.05 * Math.sin(Math.PI * u)], 13, 7, 0.13), B.kanvasKrem);
    A.tambah('selimut', kain((u, v) => { const q = (v - 0.5) * 2; const d = Math.min(1, Math.abs(q) / 0.6); return [campur(0.1, 0.9, u), Math.sign(q) * 0.46 * d, 0.55 - Math.max(0, Math.abs(q) - 0.6) * 1.0 + 0.02 * Math.sin(u * 11 + v * 5)]; }, 9, 14, 0.02), B.merahTua);
  });
  A.dalam([-3.2, 1.9, L2 - 0.03], [0, 0, 0], () => {
    A.tambah('lemari', geser(kotak(0.55, 1.1, 1.9, 0.015), 0, 0, 0.98), B.kayu);
    A.tambah('lemari', geser(kotak(0.65, 1.2, 0.08, 0.01), 0, 0, 1.96), B.kayuTua);
    for (const s of [-1, 1]) A.tambah('lemari_panel', geser(kotak(0.03, 0.44, 1.5, 0.008), 0.28, s * 0.26, 1.0), B.kayuTua);
  });
  A.tambah('bingkai_dinding', geser(`${kotak(0.04, 0.6, 0.45)} | cut(${geser(kotak(0.05, 0.48, 0.33), 0.02, 0, 0)}) | rot(9,0,0)`, -W / 2 + t + 0.05, 0.0, 4.5), B.kuningan);
  // daun jendela luar: satu lepas engsel
  const daunJendela = (x, y, z, miring, rz) => A.dalam([x, y, z], [0, miring, rz], () => {
    A.tambah('daun_jendela', kotak(0.52, 0.045, 1.4, 0.005), M('paint', '#4d5f55', 0.7));
    for (let i = 0; i < 8; i++) A.tambah('daun_kisi', geser(putar(kotak(0.42, 0.03, 0.09), 24, 0, 0), 0, -0.025, -0.52 + i * 0.15), M('paint', '#5d7064', 0.7));
  });
  daunJendela(-3.58, -D / 2 - 0.04, 4.6, 0, 0);
  daunJendela(-1.92, -D / 2 - 0.05, 4.42, 13, 0);
  daunJendela(-3.6, -D / 2 - 0.04, 1.68, 0, 0);
  // puing: gundukan besar di kanan, meluber ke depan
  const g1 = gundukan(A, 2.2, -0.9, 2.5, 2.9, 1.15, B.puing, 30, 8);
  const g2 = gundukan(A, 3.6, -3.2, 1.5, 1.2, 0.55, B.puing);
  const g3 = gundukan(A, 3.9, 2.4, 1.1, 1.3, 0.5, B.puing);
  const z = (x, y) => Math.max(g1(x, y), g2(x, y), g3(x, y));
  serakBata(A, [...titikAcak(A, 175, 2.2, -1.2, 2.5, 2.9), ...titikAcak(A, 60, 3.4, -3.4, 1.6, 1.0), ...titikAcak(A, 40, 3.9, 2.4, 1.1, 1.3), ...titikAcak(A, 26, -1.5, -0.4, 1.8, 2.0).map(([x, y]) => [x, y])], (x, y) => Math.max(z(x, y), Math.abs(x) < W / 2 - t && Math.abs(y) < D / 2 - t ? 0.12 : 0));
  for (const [a, b] of [[[3.9, -2.4, 0.4], [0.9, 0.3, 2.3]], [[1.2, -3.9, 0.12], [2.6, -0.8, 1.5]], [[0.4, -2.2, 0.35], [3.4, -1.4, 1.35]], [[3.3, 0.2, 0.9], [4.7, -2.0, 0.25]], [[0.5, 1.4, 0.3], [2.3, -0.2, 1.75]]])
    A.tambah('balok_roboh', papanPatah(a, b, 0.14, 0.18, A.acak, true), A.pilih([B.kayuTua, B.arang2, B.kayuTua]));
  for (let i = 0; i < 16; i++) {
    const [x, y] = titikAcak(A, 1, 2.4, -1.2, 2.2, 2.6)[0];
    const a = A.antara(0, 6.28);
    const l = A.antara(0.5, 1.2);
    A.tambah('papan_roboh', papanPatah([x, y, z(x, y) + 0.08], [x + l * Math.cos(a), y + l * Math.sin(a), z(x, y) + A.antara(0.05, 0.4)], 0.22, 0.035, A.acak, true), i % 2 ? B.papan2 : B.kayuAbu2);
  }
  const jatuh = [];
  for (const [x, y] of titikAcak(A, 34, 2.0, -2.2, 2.5, 2.2)) jatuh.push([x, y, z(x, y) + 0.05, A.antara(-20, 20), A.antara(-20, 20), A.antara(0, 360)]);
  A.salin('genteng_jatuh', bentukGenteng(0.26, 0.37), B.genteng, jatuh);
  for (let i = 0; i < 9; i++) {
    const [x, y] = titikAcak(A, 1, 2.3, -1.4, 2.2, 2.6)[0];
    A.tambah('bongkah', `${batuan(A.antara(0.16, 0.3), A.antara(0.14, 0.24), A.antara(0.1, 0.18), 30 + i, 1, 0.22)} | rot${P(0, 0, A.antara(0, 180))} | move${P(x, y, z(x, y) + 0.07)}`, i % 2 ? krem : B.batu2);
  }
  return A.selesai();
}

// 18. rumah panggung kampung: kiri masih utuh, kanan hangus; ± 6,7 × 5,8 m, bubungan 4,6 m
function rumahKampungTerbakar() {
  const A = new Aset(118);
  const X = [-2.7, -0.9, 0.9, 2.7];
  const Y = [-2.1, 2.1];
  const zl = 0.5;
  const Ez = 2.75;
  const Hz = 4.55;
  const batas = 0.35; // batas x mulai terbakar
  // umpak batu, tiang, balok lantai
  for (const x of X)
    for (const y of [-2.1, 0, 2.1]) {
      A.tambah('umpak', geser(bubut([[0, 0], [0.24, 0], [0.22, 0.1], [0.16, 0.2], [0, 0.2]], 10), x, y, 0), B.batu2);
      if (y === 0 && Math.abs(x) < 1) {
        A.tambah('tiang_pendek', batang([x, y, 0.18], [x, y, zl - 0.05], 0.085, 0.085, 9), B.kayuTua);
        continue;
      }
      const hangus = x > batas;
      if (!hangus) A.tambah('tiang', batang([x, y, 0.18], [x, y, y === 0 ? Hz - 0.2 : Ez], 0.09, 0.08, 10), B.kayuTua);
      else {
        const h = x > 2 ? (y === 0 ? 3.1 : y < 0 ? 1.55 : 2.2) : Ez - 0.1;
        A.tambah('tiang_hangus', dahan([[x, y, 0.18], [x + 0.02, y, 0.18 + h * 0.4], [x - 0.02, y + 0.02, h * 0.8], [x + 0.03, y, h]], 0.092, [1, 0.95, 0.75, 0.32], A.acak, 9, 0.2), B.arang);
      }
    }
  for (const y of [-2.1, 0, 2.1]) {
    A.tambah('balok_lantai', balok([-3.0, y, zl - 0.09], [batas + 0.7, y, zl - 0.09], 0.13, 0.16), B.kayuTua);
    A.tambah('balok_lantai_hangus', papanPatah([batas + 0.65, y, zl - 0.09], [y === 0 ? 2.4 : 2.95, y, zl - (y === 0 ? 0.3 : 0.09)], 0.12, 0.15, A.acak), B.arang);
  }
  // papan lantai: memanjang y; kanan patah dan bolong
  for (let i = 0; i < 25; i++) {
    const x = -2.88 + i * 0.24;
    if (x < batas) A.tambah('lantai', geser(kotak(0.225, 4.5, 0.045), x, 0, zl), i % 3 ? B.papan2 : B.kayuAbu2);
    else if (A.acak() < 0.75) {
      const a = A.antara(-0.4, 1.9);
      A.tambah('lantai_hangus', papanPatah([x, 2.25, zl], [x + A.antara(-0.08, 0.08), a, zl - A.antara(0, 0.12)], 0.2, 0.04, A.acak), i % 2 ? B.arang : B.arang2);
      if (A.acak() < 0.6) A.tambah('lantai_hangus', papanPatah([x, -2.25, zl], [x + A.antara(-0.08, 0.08), -2.25 + A.antara(0.4, 1.4), zl - A.antara(0, 0.15)], 0.2, 0.04, A.acak), i % 2 ? B.arang2 : B.arang);
    }
  }
  // dinding gedek: bilah bambu tegak; bagian terbakar memendek, bolong, dan hitam
  const kumpul = new Map();
  const taruh = (b, l) => (kumpul.has(b) ? kumpul.get(b).push(l) : kumpul.set(b, [l]));
  const dinding = (a, b, lubang = []) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const rz = Math.atan2(b[1] - a[1], b[0] - a[0]) / RAD;
    const n = Math.round(L / 0.115);
    for (let i = 0; i < n; i++) {
      const s = ((i + 0.5) / n) * L;
      const x = a[0] + ((b[0] - a[0]) * s) / L;
      const y = a[1] + ((b[1] - a[1]) * s) / L;
      const bakar = mulus(batas - 0.7, batas + 1.6, x + A.antara(-0.25, 0.25));
      let z1 = Ez - 0.02 - bakar * A.antara(0.5, 2.1);
      if (bakar > 0.75 && A.acak() < 0.35) continue;
      const bahan = bakar > 0.45 ? A.pilih([B.arang, B.arang2]) : bakar > 0.12 ? B.arangAbu : [B.bambu, B.bambuTua, B.isiBambu, B.bambuTua][i % 4];
      let potong = [[zl + 0.02, z1]];
      for (const l of lubang) if (Math.abs(s - l.s) < l.w / 2) potong = potong.flatMap(([p, q]) => [[p, Math.min(q, l.z)], [Math.max(p, l.z + l.h), q]]).filter(([p, q]) => q - p > 0.06);
      for (const [p, q] of potong) taruh(bahan, [x, y, (p + q) / 2, 0, 0, rz, 0.108, 0.026 + (i % 2) * 0.012, q - p]);
    }
    for (const z of [zl + 0.18, 1.35, 1.95, Ez - 0.12]) {
      // bilah penjepit mendatar, berhenti di bagian yang habis terbakar
      const akhir = L * (b[0] > a[0] ? Math.min(1, Math.max(0.2, (batas + 0.5 - a[0]) / Math.max(0.01, b[0] - a[0]))) : 1);
      const potongan = [];
      let mulai = 0;
      for (const l of lubang.filter((q) => z > q.z && z < q.z + q.h).sort((p, q) => p.s - q.s)) {
        potongan.push([mulai, l.s - l.w / 2]);
        mulai = l.s + l.w / 2;
      }
      potongan.push([mulai, akhir]);
      for (const [p, q] of potongan) {
        if (q - p < 0.1) continue;
        const m = (p + q) / 2;
        for (const sisi of [-1, 1]) {
          const nx = Math.sin(rz * RAD) * 0.032 * sisi;
          const ny = -Math.cos(rz * RAD) * 0.032 * sisi;
          taruh(a[0] > 2 ? B.arang : B.bambuTua, [a[0] + ((b[0] - a[0]) * m) / L + nx, a[1] + ((b[1] - a[1]) * m) / L + ny, z, 0, 0, rz, q - p, 0.026, 0.05]);
        }
      }
    }
  };
  dinding([-2.7, -2.1], [2.7, -2.1], [{ s: 0.95, w: 0.95, z: 1.35, h: 0.85 }, { s: 2.7, w: 1.0, z: 0, h: 2.4 }]);
  dinding([-2.7, 2.1], [2.7, 2.1], [{ s: 1.5, w: 0.95, z: 1.35, h: 0.8 }]);
  dinding([-2.7, 2.1], [-2.7, -2.1], [{ s: 2.1, w: 1.0, z: 1.35, h: 0.8 }]);
  dinding([2.7, -2.1], [2.7, 2.1]);
  // gewel kiri
  for (let i = 0; i < 36; i++) {
    const y = -2.05 + i * 0.117;
    const h = (Hz - Ez - 0.12) * (1 - Math.abs(y) / 2.2);
    if (h > 0.08) taruh([B.bambu, B.bambuTua, B.isiBambu, B.bambuTua][i % 4], [-2.7, y, Ez + h / 2, 0, 0, 90, 0.108, 0.03, h]);
  }
  for (const [b, l] of kumpul) A.salin('bilah', kotak(1, 1, 1), b, l);
  // kusen + daun jendela disangga galah, daun pintu miring
  const kusen = (x, y, z, w, h, rz) => A.dalam([x, y, z], [0, 0, rz], () => {
    for (const s of [-1, 1]) A.tambah('kusen', geser(kotak(0.07, 0.1, h + 0.1), (s * w) / 2, 0, h / 2), B.kayuTua);
    A.tambah('kusen', geser(kotak(w + 0.2, 0.12, 0.07), 0, 0, h), B.kayuTua);
    if (z > 1) {
      A.tambah('kusen', geser(kotak(w + 0.2, 0.14, 0.07), 0, 0, 0), B.kayuTua);
      A.dalam([0, -0.05, h], [-48, 0, 0], () => {
        for (let k = 0; k < 6; k++) A.tambah('daun_jendela', geser(kotak(w / 6 - 0.01, 0.025, h - 0.05), ((k + 0.5) / 6 - 0.5) * w, 0, -h / 2), k % 2 ? B.papan : B.papan2);
        for (const zz of [-0.12, -h + 0.14]) A.tambah('daun_jendela_lis', geser(kotak(w, 0.05, 0.06), 0, -0.02, zz), B.kayuTua);
      });
      A.tambah('galah_jendela', batang([w / 2 - 0.08, -0.03, 0.05], [w / 2 - 0.1, -0.56, h * 0.42], 0.016, 0.016, 6), B.bambuTua);
    }
  });
  kusen(-1.75, -2.12, 1.35, 0.95, 0.85, 0);
  kusen(-1.2, 2.12, 1.35, 0.95, 0.8, 180);
  kusen(-2.72, 0, 1.35, 1.0, 0.8, -90);
  kusen(0, -2.12, zl, 1.0, 2.4 - zl, 0);
  A.dalam([-0.48, -2.16, zl + 0.03], [0, 0, -68], () => {
    for (let k = 0; k < 5; k++) A.tambah('daun_pintu', geser(kotak(0.175, 0.035, 1.82), 0.1 + k * 0.185, 0, 0.93), k > 3 ? B.arangAbu : k % 2 ? B.papan : B.papan2);
    for (const zz of [0.3, 1.5]) A.tambah('daun_pintu_palang', geser(kotak(0.9, 0.03, 0.1), 0.46, -0.03, zz), B.kayuTua);
  });
  // tangga depan
  for (let i = 0; i < 2; i++) A.tambah('anak_tangga', geser(kotak(1.15, 0.28, 0.05, 0.006), 0, -2.75 + i * 0.26, 0.17 + i * 0.17), B.papan2);
  for (const s of [-1, 1]) A.tambah('ibu_tangga', balok([s * 0.55, -2.95, 0.02], [s * 0.55, -2.2, zl], 0.05, 0.16), B.kayuTua);
  // rangka atap
  const mir = Math.atan2(Hz - Ez, 2.2) / RAD;
  const dLereng = (x, d, s, naik = 0) => [x, s * d * Math.cos(mir * RAD), Hz - d * Math.sin(mir * RAD) + naik];
  A.bambu([-3.3, 0, Hz - 0.05], [0.9, 0, Hz - 0.05], 0.055, B.bambuTua);
  A.tambah('bubungan_hangus', dahan([[0.8, 0, Hz - 0.05], [1.5, 0, Hz - 0.09], [2.1, 0.02, Hz - 0.2], [2.5, 0, Hz - 0.36]], 0.06, [1, 0.9, 0.7, 0.3], A.acak, 8, 0.2), B.arang);
  for (const s of [-1, 1]) {
    A.bambu([-3.25, s * 2.1, Ez], [batas + 0.4, s * 2.1, Ez], 0.055, B.bambuTua);
    A.tambah('blandar_hangus', dahan([[batas + 0.3, s * 2.1, Ez], [1.4, s * 2.1, Ez - 0.03], [s > 0 ? 2.8 : 2.0, s * 2.12, Ez - (s > 0 ? 0.25 : 0.4)]], 0.06, [1, 0.85, 0.4], A.acak, 8, 0.2), B.arang);
    for (let i = 0; i < 10; i++) {
      const x = -3.1 + i * 0.62;
      if (x < batas) A.bambu(dLereng(x, 2.95, s, -0.04), dLereng(x, 0.02, s, -0.04), 0.036, B.bambuTua);
      else {
        const p = dLereng(x, 0.05, s, -0.04);
        const q = dLereng(x + A.antara(-0.1, 0.1), A.antara(1.5, 2.9), s, -0.06 - A.antara(0, 0.15));
        if (i !== 8 || s > 0) A.tambah('kasau_hangus', dahan([p, campur3(p, q, 0.5), q], 0.045, [1, 0.8, 0.35], A.acak, 7, 0.2), B.arang);
      }
    }
    // rumbia berlapis: tiap lapis lembar bertepi bawah compang
    for (let r = 0; r < 7; r++) {
      const d0 = 2.42 - r * 0.4;
      const akhir = batas + 0.35 * Math.sin(r * 1.7 + s) + 0.1;
      const lembar = (x0, x1, bahan, n) => {
        const compang = barisan(0, 1, n).map(() => A.antara(0, 0.14));
        const gelombang = A.antara(0, 6);
        A.tambah('rumbia', kain((u, v) => {
          const i = Math.round(u * (n - 1));
          const d = Math.max(0.0, d0 + v * 0.62 - (v > 0.95 ? compang[i] : 0));
          return dLereng(campur(x0, x1, u), d, s, 0.05 + 0.06 * v + 0.014 * Math.sin(u * 37 + gelombang) + (v > 0.95 ? (i % 2) * 0.016 : 0));
        }, n, 3, 0.045), bahan);
      };
      lembar(-3.42 - 0.03 * (r % 2), akhir, [B.rumbia, B.rumbia2][r % 2], 26);
      lembar(akhir - 0.03, akhir + 0.42 + 0.15 * (r % 2), B.arangAbu, 7);
      lembar(akhir + 0.4, akhir + 0.8 + 0.25 * Math.sin(r * 2.3), B.arang, 7);
    }
  }
  A.tambah('rumbia_bubungan', kain((u, v) => { const a = (v - 0.5) * 2; const x = campur(-3.46, batas + 0.15, u); return [x, a * 0.42, Hz + 0.2 - Math.abs(a) ** 1.5 * 0.3 + 0.015 * Math.sin(u * 40)]; }, 34, 9, 0.05), B.rumbia3);
  for (const x of [-3.0, -2.1, -1.2, -0.3]) A.bambu([x - 0.1, -0.5, Hz - 0.05], [x + 0.12, 0.28, Hz + 0.42], 0.025, B.bambuTua);
  for (const x of [-3.0, -2.1, -1.2, -0.3]) A.bambu([x + 0.1, 0.5, Hz - 0.05], [x - 0.12, -0.28, Hz + 0.42], 0.025, B.bambuTua);
  // abu, bara, kayu roboh di sisi kanan
  const g = gundukan(A, 1.9, -0.3, 1.75, 2.3, 0.3, B.abu);
  for (const [a, b] of [[[0.7, -1.6, 0.6], [3.1, 0.5, 0.15]], [[1.2, 1.7, 0.75], [2.9, -1.7, 0.12]], [[2.9, 1.6, 0.9], [1.0, -0.8, 0.35]], [[3.4, -2.6, 0.07], [1.9, -1.9, 0.6]], [[3.7, 0.9, 0.06], [2.6, -0.4, 0.5]]])
    A.tambah('kayu_hangus', dahan([a, campur3(a, b, 0.5), b], 0.085, [0.45, 1, 0.55], A.acak, 8, 0.2), A.pilih([B.arang, B.arang2]));
  for (let i = 0; i < 26; i++) {
    const [x, y] = titikAcak(A, 1, 1.9, -0.4, 1.7, 2.2)[0];
    A.tambah(i % 3 ? 'arang' : 'r_bara', `${kotak(A.antara(0.08, 0.17), 0.06, 0.045)} | rot${P(A.antara(-20, 20), A.antara(-20, 20), A.antara(0, 180))} | move${P(x, y, g(x, y) + 0.03)}`, i % 3 ? B.arang : B.bara);
  }
  // sisa kehidupan: tempayan di depan, tikar tergulung di beranda
  A.tambah('tempayan', geser(bubut([[0, 0], [0.16, 0], [0.28, 0.2], [0.3, 0.36], [0.22, 0.52], [0.17, 0.56], [0.21, 0.61], [0.18, 0.61], [0.14, 0.56], [0, 0.5]], 22), -1.05, -2.65, 0), B.genteng2);
  A.tambah('tempayan_tutup', geser(bubut([[0, 0], [0.21, 0], [0.2, 0.025], [0.03, 0.05], [0.03, 0.08], [0, 0.09]], 18), -1.05, -2.65, 0.61), B.kayu);
  A.tambah('gayung', batang([-0.82, -2.75, 0.02], [-0.8, -2.45, 0.75], 0.014, 0.014, 6), B.bambuTua);
  return A.selesai();
}

// pelat beton patah + besi tulangan bengkok yang keluar dari tepinya
function pelatBeton(A, pusat, rot, rx, ry, t, bahan = B.beton) {
  A.dalam(pusat, rot, () => {
    const n = 9;
    const tepi = barisan(0, 360 - 360 / n, n).map((a) => {
      const k = A.antara(0.78, 1.12);
      return [rx * k * Math.sign(Math.cos(a * RAD)) * Math.abs(Math.cos(a * RAD)) ** 0.7, ry * k * Math.sign(Math.sin(a * RAD)) * Math.abs(Math.sin(a * RAD)) ** 0.7];
    });
    A.tambah('pelat_beton', pelat(tepi, -t / 2, t / 2), bahan);
    A.tambah('pelat_inti', pelat(tepi.map(([x, y]) => [x * 1.025, y * 1.025]), -t * 0.2, t * 0.22), B.beton2);
    for (let i = 0; i < 5; i++) {
      const y = campur(-ry * 0.6, ry * 0.6, i / 4);
      const L = A.antara(0.22, 0.6);
      const b = A.antara(-0.25, 0.3);
      const x0 = rx * 0.72;
      A.tambah('tulangan', pipa(lengkung([[x0, y, 0], [x0 + 0.25, y, 0], [x0 + 0.25 + L * 0.5, y + b * 0.4, b * 0.35], [x0 + 0.25 + L, y + b, b]], 3), 0.014, 6), B.karat);
    }
  });
}
// 19. tumpukan puing beton, besi, kayu; ± 4,6 × 3,8 × 1,8 m
function puingTumpuk() {
  const A = new Aset(119);
  const g = gundukan(A, 0, 0, 2.1, 1.7, 1.05, B.puing, 30, 8);
  pelatBeton(A, [-0.55, -0.55, 0.95], [28, -14, 20], 0.95, 0.7, 0.17);
  pelatBeton(A, [0.8, 0.2, 1.05], [-16, 24, -35], 0.85, 0.62, 0.16, B.beton2);
  pelatBeton(A, [0.15, 0.95, 0.72], [-38, 6, 80], 0.8, 0.55, 0.15);
  pelatBeton(A, [1.35, -0.85, 0.4], [24, 18, -20], 0.65, 0.5, 0.15);
  pelatBeton(A, [-1.4, 0.55, 0.5], [-12, -32, 165], 0.75, 0.55, 0.16, B.beton2);
  // kolom beton patah menonjol dengan empat tulangan
  A.dalam([-0.1, 0.25, 1.2], [18, 34, 25], () => {
    A.tambah('kolom', `${kotak(0.32, 0.32, 1.25, 0.015)} | cut(${geser(putar(kotak(0.6, 0.6, 0.4), 22, -18, 0), 0, 0, 0.78)})`, B.beton);
    for (const [x, y] of [[-0.1, -0.1], [0.1, -0.1], [-0.1, 0.1], [0.1, 0.1]]) A.tambah('tulangan', pipa(lengkung([[x, y, 0.3], [x, y, 0.65], [x * 1.6 + 0.04, y * 1.4, 0.85], [x * 3 + 0.08, y * 2.4, 0.98 + x]], 3), 0.015, 6), B.karat);
    for (const z of [0.6, 0.68]) A.tambah('sengkang', geser(`${gelang(0.13, 0.15, 0.014, 4)} | rot(0,0,45)`, 0, 0, z), B.karat);
  });
  // balok kayu dan papan
  for (const [a, b, w] of [[[-1.9, -1.2, 0.08], [0.3, 0.3, 1.55], 0.15], [[2.0, 0.9, 0.12], [0.0, -0.3, 1.45], 0.13], [[-1.2, 1.5, 0.1], [-0.2, -0.4, 1.35], 0.12], [[1.0, -1.65, 0.08], [0.55, 0.35, 1.3], 0.12]])
    A.tambah('balok_kayu', papanPatah(a, b, w, w * 1.15, A.acak, true), A.pilih([B.kayuTua, B.kayuAbu2, B.arang2]));
  for (let i = 0; i < 9; i++) {
    const [x, y] = titikAcak(A, 1, 0, 0, 1.8, 1.4)[0];
    const a = A.antara(0, 6.28);
    const l = A.antara(0.5, 0.95);
    A.tambah('papan', papanPatah([x, y, g(x, y) + 0.06], [x + l * Math.cos(a), y + l * Math.sin(a), Math.max(0.05, g(x + l * Math.cos(a), y + l * Math.sin(a)) + 0.12)], 0.17, 0.03, A.acak, true), i % 2 ? B.papan2 : B.kayuAbu);
  }
  // kusen jendela remuk, pipa, seng gelombang
  A.dalam([-1.35, -0.75, 0.55], [52, 6, -22], () => {
    for (const s of [-1, 1]) A.tambah('kusen', geser(kotak(0.07, 0.07, 1.1), s * 0.42, 0, 0), B.kayuAbu);
    A.tambah('kusen', geser(kotak(0.9, 0.07, 0.07), 0, 0, 0.52) + ` | add(${geser(kotak(0.9, 0.07, 0.07), 0, 0, -0.52)})`, B.kayuAbu);
    A.tambah('kusen', geser(putar(kotak(0.04, 0.05, 0.95), 0, 9, 0), 0.03, 0, 0), B.kayuAbu);
  });
  A.tambah('pipa_air', `${pipa(lengkung([[1.75, -0.2, 0.25], [1.3, 0.1, 0.85], [1.05, 0.5, 1.15], [1.15, 0.9, 1.45], [1.45, 1.05, 1.5]], 4), 0.05, 10)}`, B.karat);
  A.tambah('seng', kain((u, v) => [campur(-0.55, 0.55, u), campur(-0.45, 0.45, v) , 0.035 * Math.sin(u * 2 * Math.PI * 7) + 0.18 * u * u * (0.5 + v)], 43, 4, 0.01) + ` | rot(14,-20,30) | move${P(0.55, -1.05, 0.72)}`, B.seng);
  serakBata(A, titikAcak(A, 170, 0, 0, 2.2, 1.8), g);
  // bongkah beton bersudut, tersebar menutup lereng
  for (let i = 0; i < 44; i++) {
    const [x, y] = titikAcak(A, 1, 0, 0, 2.15, 1.75)[0];
    const [w, t] = [A.antara(0.09, 0.24), A.antara(0.08, 0.17)];
    const sudut = barisan(0, 300, 6).map((a) => [w * A.antara(0.7, 1.15) * Math.cos((a + A.antara(-18, 18)) * RAD), w * A.antara(0.5, 0.95) * Math.sin((a + A.antara(-18, 18)) * RAD)]);
    A.tambah('bongkah', `${pelat(sudut, -t / 2, t / 2)} | rot${P(A.antara(-35, 35), A.antara(-35, 35), A.antara(0, 180))} | move${P(x, y, g(x, y) + t * 0.25)}`, [B.beton, B.beton2, B.puing][i % 3]);
  }
  return A.selesai();
}

// serpihan kayu patah: kerucut gepeng mencuat di sekitar p searah d
function serpihan(A, p, d, r, n, L, bahan = B.isiKayu) {
  const m = Math.hypot(...d);
  const arah = d.map((v) => v / m);
  const bantu = Math.abs(arah[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
  const e1 = [arah[1] * bantu[2] - arah[2] * bantu[1], arah[2] * bantu[0] - arah[0] * bantu[2], arah[0] * bantu[1] - arah[1] * bantu[0]];
  const p1 = Math.hypot(...e1);
  e1.forEach((v, i) => (e1[i] = v / p1));
  const e2 = [arah[1] * e1[2] - arah[2] * e1[1], arah[2] * e1[0] - arah[0] * e1[2], arah[0] * e1[1] - arah[1] * e1[0]];
  const duri = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.283 + A.antara(-0.25, 0.25);
    const R = r * (i % 3 === 0 ? 0.35 : 0.8);
    const q = p.map((v, k) => v + R * (Math.cos(a) * e1[k] + Math.sin(a) * e2[k]));
    const l = L * A.antara(0.45, 1.1);
    const u = q.map((v, k) => v + l * (arah[k] + 0.16 * (Math.cos(a) * e1[k] + Math.sin(a) * e2[k])));
    const s = q.map((v, k) => v - 0.12 * arah[k]);
    duri.push(batang(s, u, r * A.antara(0.26, 0.42), 0.004, 5));
  }
  A.tambah('serpih', duri.map((d, i) => (i ? `add(${d})` : d)).join(' | '), bahan);
}

// 20. pohon hangus ± 6,8 m; batang + 4 cabang utama menyatu halus, ranting patah tanpa daun
function pohonHangus() {
  const A = new Aset(120);
  const lin = (a, b, r0, r1) => `sweep(circle2d(${f(r0)},segs=12), ${daftar(lengkung(a, 3))}, scale_end=${f(r1 / r0)})`;
  const tubuh = [
    [[0, 0, 0.0], [0.05, 0.02, 0.8], [-0.06, 0.05, 1.8], [0.08, 0.0, 2.9], [0.02, 0.06, 3.7]],
  ];
  const cabang = [
    { jalur: [[0.02, 0.02, 2.55], [0.55, -0.18, 3.25], [1.15, -0.42, 3.75], [1.75, -0.5, 4.6]], r0: 0.17, r1: 0.075 },
    { jalur: [[0.0, 0.03, 3.1], [-0.55, 0.22, 3.75], [-0.95, 0.35, 4.55], [-1.45, 0.3, 5.3]], r0: 0.165, r1: 0.065 },
    { jalur: [[0.03, 0.04, 3.4], [0.22, 0.4, 4.2], [0.12, 0.72, 5.1], [0.35, 1.0, 5.9]], r0: 0.16, r1: 0.06 },
    { jalur: [[-0.04, 0.03, 1.9], [-0.42, -0.32, 2.4], [-0.72, -0.62, 2.75]], r0: 0.13, r1: 0.1 },
  ];
  const akar = barisan(0, 300, 6).map((a) => {
    const b = (a + A.antara(-14, 14)) * RAD;
    const R = A.antara(0.62, 0.92);
    return { jalur: [[0.1 * Math.cos(b), 0.1 * Math.sin(b), 0.55], [0.3 * Math.cos(b), 0.3 * Math.sin(b), 0.2], [R * Math.cos(b + 0.15), R * Math.sin(b + 0.15), 0.03]], r0: 0.15, r1: 0.05 };
  });
  A.baris.push(`_batang = sweep(circle2d(0.3,segs=16), ${daftar(lengkung(tubuh[0], 3))}, scales=[1.15,0.95,0.88,0.8,0.62])`);
  [...cabang, ...akar].forEach((c, i) => {
    A.baris.push(`_c${i} = ${lin(c.jalur, null, c.r0, c.r1)}`);
    A.baris.push(`_batang = _batang | smooth_add(_c${i}, 0.14, voxel_size=0.07)`);
  });
  A.tambah('batang', '_batang', B.arang);
  // puncak batang patah
  serpihan(A, [0.02, 0.06, 3.66], [0.05, 0.1, 1], 0.17, 9, 0.5);
  // alur kulit hangus kelabu menempel di batang
  for (let i = 0; i < 9; i++) {
    const a = i * 40 + A.antara(-10, 10);
    const pts = barisan(A.antara(0.35, 0.8), A.antara(2.0, 2.9), 7).map((z) => {
      const t = z / 3.7;
      const cx = z < 0.8 ? 0.05 * (z / 0.8) : z < 1.8 ? campur(0.05, -0.06, z - 0.8) : campur(-0.06, 0.08, (z - 1.8) / 1.1);
      const cy = 0.03;
      const R = 0.3 * campur(1.02, 0.7, t) - 0.004;
      return [cx + R * Math.cos((a + z * 9) * RAD), cy + R * Math.sin((a + z * 9) * RAD), z];
    });
    A.tambah('alur', dahan(pts, 0.035, [0.3, 1, 0.8, 1, 0.3], A.acak, 6, 0.25), i % 3 ? B.arangAbu : B.arang2);
  }
  // cabang lanjutan bercabang dua, makin tipis, ujung patah
  const tumbuh = (p, arah, L, r, tingkat) => {
    const goyang = () => [A.antara(-0.32, 0.32), A.antara(-0.32, 0.32), A.antara(-0.1, 0.28)];
    const n = Math.hypot(...arah);
    const d = arah.map((v) => v / n);
    const g1 = goyang();
    const g2 = goyang();
    const m = p.map((v, i) => v + d[i] * L * 0.5 + g1[i] * L * 0.18);
    const q = m.map((v, i) => v + (d[i] + g2[i]) * L * 0.5);
    const belakang = p.map((v, i) => v - d[i] * r * 1.2);
    A.tambah('dahan', dahan(lengkung([belakang, m, q], 3), r, [1, 0.82, 0.55], A.acak, Math.max(5, 9 - tingkat * 2), 0.12), tingkat % 2 ? B.arang : B.arang2);
    if (tingkat >= 3) return;
    const cabangBaru = tingkat === 0 ? 3 : 2;
    for (let k = 0; k < cabangBaru; k++) {
      const s = k === 0 ? 0.98 : campur(0.45, 0.75, A.acak());
      const pangkal = s > 0.5 ? campur3(m, q, (s - 0.5) * 2) : campur3(p, m, s * 2);
      const g = [A.antara(-0.85, 0.85), A.antara(-0.85, 0.85), A.antara(-0.15, 0.55)];
      tumbuh(pangkal, d.map((v, i) => v * 0.75 + g[i]), L * A.antara(0.6, 0.78), r * (k === 0 ? 0.56 : 0.46), tingkat + 1);
    }
  };
  for (const c of cabang.slice(0, 3)) {
    // paruh luar cabang utama: menutup sambungan antara batang menyatu dan dahan lanjutan
    A.tambah('cabang', dahan(lengkung(c.jalur.slice(1), 4), c.r0 * 0.86, [1, 0.8, (c.r1 * 1.12) / (c.r0 * 0.86)], A.acak, 10, 0.08), B.arang);
    const [a, b] = c.jalur.slice(-2);
    tumbuh(c.jalur[c.jalur.length - 1], b.map((v, i) => v - a[i]), 1.0, c.r1 * 1.05, 0);
    tumbuh(c.jalur[1], [A.antara(-0.8, 0.8), A.antara(-0.8, 0.8), 0.45], 0.75, c.r0 * 0.36, 2);
    tumbuh(c.jalur[2], [A.antara(-0.9, 0.9), A.antara(-0.9, 0.9), 0.35], 0.8, c.r0 * 0.36, 1);
  }
  serpihan(A, [-0.7, -0.6, 2.73], [-0.3, -0.3, 0.35], 0.085, 7, 0.32);
  // dahan patah tergeletak + tanah gosong
  gundukan(A, 0, 0, 1.25, 1.1, 0.12, B.abu, 22, 4);
  A.tambah('dahan_jatuh', dahan(lengkung([[0.9, -1.0, 0.09], [1.5, -0.7, 0.16], [2.1, -0.75, 0.1], [2.6, -0.45, 0.07]], 3), 0.095, [1, 0.85, 0.6, 0.3], A.acak, 9, 0.14), B.arang);
  A.tambah('dahan_jatuh', dahan(lengkung([[1.7, -0.72, 0.14], [2.0, -1.05, 0.2], [2.35, -1.3, 0.12]], 3), 0.045, [1, 0.8, 0.4], A.acak, 7, 0.14), B.arang2);
  serpihan(A, [0.93, -0.98, 0.09], [-1, -0.45, 0], 0.075, 7, 0.24);
  return A.selesai();
}

// 21. batang besar pecah kena ledakan: tunggul bergerigi + batang atas rebah masih tersangkut
function tunggulPecah() {
  const A = new Aset(121);
  const seg = 30;
  // kulit luar: cincin organik berakar, bibir atas bergerigi
  const gerigi = barisan(0, 1, seg).map((_, i) => 1.05 + 0.38 * Math.sin(i * 0.42 + 1) + (i % 2 ? 0.2 : 0) * A.antara(0.5, 1.3));
  const jari = (z, a) => {
    const kaki = Math.exp(-z * 3.2);
    return 0.42 + 0.2 * kaki + 0.17 * kaki * Math.sin(a * 5 + 0.6) + 0.022 * Math.sin(a * 11 + z * 2) + 0.018 * Math.sin(a * 17);
  };
  const cincinTubuh = [0, 0.06, 0.14, 0.26, 0.42, 0.62, 0.84, 1].map((k) => barisan(0, 360 - 360 / seg, seg).map((d, i) => {
    const a = d * RAD;
    const z = k * gerigi[i];
    const R = jari(z, a);
    return [R * Math.cos(a), R * Math.sin(a), z];
  }));
  A.tambah('kulit', selubung(cincinTubuh, 0.05), B.kulitKayu);
  A.tambah('isi', `loft([${[[0.02, 0.4], [0.5, 0.38], [0.82, 0.36], [0.95, 0.27]].map(([z, r]) => `(${z},${daftar(barisan(0, 345, 24).map((d) => [r * (1 + 0.05 * Math.sin(d * 0.2)) * Math.cos(d * RAD), r * (1 + 0.05 * Math.sin(d * 0.2)) * Math.sin(d * RAD)]))})`).join(',')}],segs=24)`, B.isiKayu);
  serpihan(A, [0, 0, 0.95], [0.12, 0, 1], 0.33, 16, 0.75);
  serpihan(A, [0.05, 0.02, 0.9], [0.05, 0.1, 1], 0.2, 9, 0.55, B.kayuMuda);
  // akar menjalar
  for (let i = 0; i < 6; i++) {
    const a = (i * 60 + 20 + A.antara(-12, 12)) * RAD;
    const L = A.antara(0.95, 1.35);
    A.tambah('akar', dahan(lengkung([[0.38 * Math.cos(a), 0.38 * Math.sin(a), 0.2], [0.66 * Math.cos(a + 0.08), 0.66 * Math.sin(a + 0.08), 0.1], [L * Math.cos(a + 0.22), L * Math.sin(a + 0.22), 0.0]], 4), 0.15, [1, 0.75, 0.3], A.acak, 10, 0.12), B.kulitKayu);
  }
  // batang atas rebah ke +x
  const jalur = [[0.35, 0.05, 1.12], [1.3, 0.12, 0.92], [2.5, 0.05, 0.56], [3.7, 0.2, 0.3]];
  A.tambah('batang_rebah', dahan(lengkung(jalur, 4), 0.37, [0.95, 1, 0.86, 0.7], A.acak, 22, 0.05), B.kulitKayu);
  A.tambah('ujung_potong', batang([3.69, 0.198, 0.302], [3.73, 0.205, 0.296], 0.235, 0.225, 18), B.isiKayu);
  A.tambah('lingkar_tahun', `${cincin(0.13, 0.012, 18, 4)} | rot${P(...arahZ([3.69, 0.198, 0.302], [3.73, 0.205, 0.296]))} | move${P(3.732, 0.205, 0.296)}`, B.kayu);
  serpihan(A, [0.45, 0.05, 1.12], [-1, 0, 0.25], 0.29, 15, 0.6);
  // alur kulit batang rebah
  for (let i = 0; i < 9; i++) {
    const a = i * 40 * RAD;
    A.tambah('alur', dahan(barisan(0.1, 0.92, 6).map((t) => {
      const k = t * 3;
      const j = Math.min(2, Math.floor(k));
      const p = campur3(jalur[j], jalur[j + 1], k - j);
      const R = 0.37 * campur(0.99, 0.72, t);
      return [p[0], p[1] + R * Math.cos(a + t * 0.5), p[2] + R * Math.sin(a + t * 0.5)];
    }), 0.03, [0.3, 1, 0.7, 1, 0.3], A.acak, 6, 0.25), B.kulitKayu2);
  }
  // dahan sisa pada batang rebah
  for (const [p, q, r] of [[[1.6, 0.3, 1.0], [1.95, 0.95, 1.65], 0.1], [[2.6, -0.15, 0.72], [3.1, -0.75, 1.05], 0.085], [[3.2, 0.3, 0.55], [3.75, 0.75, 1.0], 0.075], [[2.1, 0.0, 0.95], [2.3, -0.1, 1.55], 0.08]]) {
    const m = campur3(p, q, 0.5).map((v, i) => v + (i === 2 ? 0.08 : 0));
    A.tambah('dahan', dahan(lengkung([p, m, q], 3), r, [1.25, 0.9, 0.7], A.acak, 10, 0.12), B.kulitKayu);
    serpihan(A, q, q.map((v, i) => v - m[i]), r * 0.62, 7, 0.24);
  }
  // tanah tersibak + serpih berserakan + jelaga
  gundukan(A, 0, 0, 1.5, 1.35, 0.16, B.tanah, 26, 5);
for (const [a, z0, z1] of [[-2.1, 0.3, 0.95], [-1.75, 0.45, 1.1], [-2.45, 0.4, 0.85], [2.6, 0.35, 0.9]])
    A.tambah('jelaga', dahan(barisan(z0, z1, 5).map((z) => [(jari(z, a) - 0.012) * Math.cos(a), (jari(z, a) - 0.012) * Math.sin(a), z]), 0.05, [0.2, 1, 0.7, 1, 0.2], A.acak, 7, 0.3), B.arang2);
  for (let i = 0; i < 26; i++) {
    const a = A.antara(0, 6.28);
    const R = A.antara(0.75, 2.0);
    const x = R * Math.cos(a);
    const y = R * Math.sin(a) * 0.85;
    const L = A.antara(0.14, 0.42);
    const b = A.antara(0, 6.28);
    A.tambah('serpih_tanah', batang([x, y, 0.05 + 0.1 * Math.max(0, 1 - R / 1.4)], [x + L * Math.cos(b), y + L * Math.sin(b), 0.05], 0.035, 0.006, 5), i % 3 ? B.isiKayu : B.kulitKayu2);
  }
  return A.selesai();
}

// 22. pagar kayu rusak, modul 4 m (sambung di x = ±2)
function pagarKayuRusak() {
  const A = new Aset(122);
  const h = 1.15;
  const tiang = [[-1.9, 0, 1], [-0.05, 5, -3], [1.85, -11, 9]];
  tiang.forEach(([x, my, mx], i) => {
    A.dalam([x, 0, 0], [mx, my, 0], () => {
      A.tambah('tiang', `loft([(0,${daftar([[-0.065, -0.06], [0.065, -0.06], [0.06, 0.065], [-0.065, 0.06]])}),(${f(h + 0.2)},${daftar([[-0.058, -0.055], [0.06, -0.055], [0.055, 0.058], [-0.06, 0.055]])}),(${f(h + 0.29)},${daftar([[-0.02, -0.02], [0.02, -0.02], [0.02, 0.02], [-0.02, 0.02]])})])`, i % 2 ? B.kayuAbu2 : B.kayuTua);
    });
    A.tambah('tanah', geser(bubut([[0, 0], [0.2, 0], [0.14, 0.05], [0, 0.07]], 12), x, 0, 0), B.tanah);
  });
  // rel atas dan bawah; rel atas kanan patah menggantung
  A.tambah('rel', balok([-2.0, -0.075, 0.95], [-0.02, -0.085, 0.96], 0.035, 0.11, 0), B.kayuAbu);
  A.tambah('rel', balok([-2.0, -0.075, 0.36], [0.05, -0.08, 0.35], 0.035, 0.11, 0), B.kayuAbu);
  A.tambah('rel_patah', papanPatah([-0.08, -0.09, 0.95], [0.85, -0.11, 0.7], 0.11, 0.035, A.acak, false, 90), B.kayuAbu);
  A.tambah('rel_patah', papanPatah([1.98, -0.12, 0.86], [1.1, -0.2, 0.1], 0.11, 0.035, A.acak, false, 90), B.kayuAbu);
  A.tambah('rel', balok([-0.05, -0.08, 0.34], [1.95, -0.09, 0.3], 0.035, 0.11, 0), B.kayuAbu2);
  // bilah pagar: hilang, patah, miring
  const bilah = (x, z0, t, my, mx, y = -0.11, bahan = B.papan, patah = false) => {
    const w = 0.115;
    const pucuk = patah
      ? [[w / 2, t - 0.16], [w * 0.28, t - 0.03], [w * 0.1, t - 0.13], [-w * 0.12, t], [-w * 0.3, t - 0.1], [-w / 2, t - 0.05]]
      : [[w / 2, t - 0.09], [0, t], [-w / 2, t - 0.09]];
    A.tambah('bilah', `${pelat([[-w / 2, 0], [w / 2, 0], ...pucuk], -0.012, 0.012)} | rot(90,0,0) | rot${P(mx, my, 0)} | move${P(x, y, z0)}`, bahan);
    if (!patah || t > 0.5) for (const z of [0.34, 0.93]) if (z < t) A.tambah('paku', geser(bola(0.011, 0.008, 0.011, 6), x + z * Math.sin(my * RAD), y - 0.016, z0 + z), B.besiTua);
  };
  const warna = [B.papan, B.kayuAbu, B.papan2, B.kayuAbu2];
  for (let i = 0; i < 25; i++) {
    const x = -1.92 + i * 0.162;
    if ([5, 13, 14, 15, 17, 20].includes(i)) continue;
    const patah = [3, 11, 12, 18, 21].includes(i);
    const kanan = x > 0;
    if (kanan && !patah && i % 2) continue;
    bilah(x, 0.05, patah ? A.antara(0.42, 0.7) : h + A.antara(-0.04, 0.04), A.antara(-2.5, 2.5) + (i === 9 ? 13 : 0) + (kanan ? A.antara(-9, 9) : 0), 0, -0.112, warna[i % 4], patah);
  }
  // bilah rebah di tanah
  for (const [x, y, rz] of [[0.55, -0.55, 24], [0.95, -0.4, -36], [1.35, 0.4, 80], [0.35, 0.5, -12]])
    A.tambah('bilah_rebah', `${pelat(poligonPatah(A.antara(0.6, 1.05), 0.115, A.acak), 0, 0.024)} | rot${P(0, 0, rz)} | move${P(x - 0.3, y, 0.012)}`, A.pilih(warna));
  A.tambah('bilah_sandar', `${pelat([[-0.057, 0], [0.057, 0], [0.057, 1.02], [0, 1.1], [-0.057, 1.02]], -0.012, 0.012)} | rot(90,0,0) | rot(-24,10,0) | move${P(0.92, -0.62, 0.0)}`, B.papan);
  // tali perbaikan darurat + rumput liar di kaki
  for (const z of [0.9, 0.93, 0.96, 0.99]) A.tambah('tali', geser(putar(`${gelang(0.1, 0.118, 0.022, 14)} | scale(0.95,1.1,1)`, A.antara(-5, 5), A.antara(-5, 5), 0), -0.03, -0.03, z), B.tali);
  rumput(A, [[-1.75, 0.08], [-1.2, -0.05], [-0.4, 0.1], [0.12, -0.12], [0.7, 0.06], [1.55, 0.08], [1.7, -0.14], [-1.95, -0.14]]);
  return A.selesai();
}
// rumpun rumput liar: bilah meruncing melengkung
function rumput(A, titik, t = 0.26, n = 7) {
  const rumpun = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * 6.283 + A.antara(-0.3, 0.3);
    const L = t * A.antara(0.6, 1.1);
    const s = A.antara(0.25, 0.6);
    return `sweep([(0.011,0),(0,0.005),(-0.011,0),(0,-0.005)], ${daftar([[0.02 * Math.cos(a), 0.02 * Math.sin(a), 0], [0.02 * Math.cos(a) + L * s * 0.3 * Math.cos(a), 0.02 * Math.sin(a) + L * s * 0.3 * Math.sin(a), L * 0.6], [L * s * Math.cos(a), L * s * Math.sin(a), L]])}, scale_end=0.1)`;
  });
  rumpun.forEach((g, i) => A.salin('rumput', g, i % 2 ? B.rumput : B.rumput2, titik.map(([x, y, z = 0], j) => [x, y, z, 0, 0, j * 77 + i * 10, 1, 1, 0.8 + ((j * 7) % 5) * 0.12])));
}

/* jembatan kayu: geladak di z = 1,5; lebar 3 m; kaki kuda-kuda tiap 3 m */
const JZ = 1.5;
function kakiJembatan(A, x, miring = 0, bahan = B.kulitKayu) {
  for (const y of [-1.25, 0, 1.25]) {
    const s = Math.sign(y);
    A.tambah('kaki', dahan([[x + miring, y + s * 0.22, 0], [x + miring * 0.5, y + s * 0.11, 0.6], [x, y, 1.13]], 0.115, [1.08, 1, 0.94], A.acak, 11, 0.07), bahan);
  }
  A.tambah('palang_kepala', dahan([[x, -1.62, 1.17], [x, 0, 1.18], [x, 1.62, 1.17]], 0.12, [1, 1.02, 0.96], A.acak, 11, 0.07), bahan);
  for (const s of [-1, 1]) {
    A.tambah('silang_kaki', batang([x + s * 0.12 + miring * 0.8, -1.4 * s, 0.22], [x + s * 0.12, 1.2 * s, 1.0], 0.055, 0.05, 8), B.kulitKayu2);
    for (const k of [-0.03, 0.03]) A.tambah('ikat', geser(`${cincin(0.145, 0.017, 14, 4)}`, x, s * 1.25, 1.07 + k), B.tali);
  }
  A.tambah('ikat', geser(cincin(0.14, 0.017, 14, 4), x, 0, 1.07) + ` | add(${geser(cincin(0.14, 0.017, 14, 4), x, 0, 1.02)})`, B.tali);
}
function papanGeladak(A, x, bahan, z = JZ - 0.03, geserY = 0, putaran = 0) {
  const w = A.antara(0.2, 0.225);
  A.tambah('geladak', `${kotak(w, 3.0 + A.antara(-0.08, 0.12), 0.06, 0.007)} | rot${P(0, A.antara(-1.2, 1.2), putaran + A.antara(-0.8, 0.8))} | move${P(x, geserY + A.antara(-0.05, 0.05), z)}`, bahan);
}
// 23. jembatan kayu darurat, modul 6 m (sambung di x = ±3)
function jembatanKayuDarurat() {
  const A = new Aset(123);
  for (const x of [-1.5, 1.5]) kakiJembatan(A, x);
  // batang penopang memanjang (empat log)
  for (const y of [-1.2, -0.42, 0.42, 1.2]) A.tambah('gelagar', dahan([[-3, y, 1.36], [-1, y + A.antara(-0.02, 0.02), 1.355], [1, y + A.antara(-0.02, 0.02), 1.355], [3, y, 1.36]], 0.1, [1, 1.05, 0.98, 1], A.acak, 11, 0.05), B.kulitKayu);
  // silang memanjang di kedua sisi
  for (const y of [-1.42, 1.42]) {
    A.tambah('silang', batang([-1.45, y, 0.3], [1.45, y, 1.12], 0.055, 0.05, 8), B.kulitKayu2);
    A.tambah('silang', batang([1.45, y + Math.sign(y) * 0.1, 0.3], [-1.45, y + Math.sign(y) * 0.1, 1.12], 0.055, 0.05, 8), B.kulitKayu2);
    A.tambah('simpul', geser(putar(cincin(0.08, 0.018, 12, 4), 90, 0, 0), 0, y + Math.sign(y) * 0.05, 0.71), B.tali);
  }
  const warna = [B.papan, B.kayuAbu, B.papan2, B.kayuAbu2, B.papan];
  for (let i = 0; i < 26; i++) papanGeladak(A, -2.885 + i * 0.2308, warna[(i * 3 + (i % 4)) % 5]);
  for (const s of [-1, 1]) {
    // balok tepi + tiang pagar + pegangan log dan tali
    A.tambah('tepi', dahan([[-3, s * 1.36, JZ + 0.06], [0, s * 1.37, JZ + 0.065], [3, s * 1.36, JZ + 0.06]], 0.07, [1, 1.04, 1], A.acak, 10, 0.05), B.kulitKayu);
    for (const x of [-2.25, -0.75, 0.75, 2.25]) {
      A.tambah('tiang_pagar', batang([x, s * 1.5, 1.18], [x + A.antara(-0.03, 0.03), s * 1.54, 2.45], 0.055, 0.045, 9), B.kulitKayu2);
      A.tambah('sokong', batang([x, s * 1.95, 1.2], [x, s * 1.54, 2.0], 0.036, 0.034, 7), B.kulitKayu2);
      A.tambah('ikat_pagar', geser(cincin(0.075, 0.016, 12, 4), x, s * 1.53, 2.33) + ` | add(${geser(cincin(0.075, 0.016, 12, 4), x, s * 1.53, 2.28)})`, B.tali);
      A.tambah('ikat_pagar', geser(cincin(0.078, 0.016, 12, 4), x, s * 1.51, 1.58), B.tali);
      A.tambah('palang_sokong', batang([x, s * 0.9, 1.22], [x, s * 2.05, 1.22], 0.05, 0.045, 8), B.kulitKayu2);
    }
    A.tambah('pegangan', dahan([[-3, s * 1.5, 2.36], [-1, s * 1.5, 2.33], [1, s * 1.5, 2.34], [3, s * 1.5, 2.36]], 0.045, [1, 1, 0.95, 1], A.acak, 9, 0.07), B.kulitKayu);
    for (let i = 0; i < 4; i++) A.tambah('tali_pagar', tali([-3 + i * 1.5 + (i ? -0.75 : 0), s * 1.54, 1.95], [i === 3 ? 2.25 : -2.25 + i * 1.5, s * 1.54, 1.95], i ? 0.09 : 0.02, 0.016, 7), B.tali);
    A.tambah('tali_pagar', tali([2.25, s * 1.54, 1.95], [3, s * 1.54, 1.93], 0.02, 0.016, 5), B.tali);
  }
  for (const [x, y] of [[-2.6, 0.7], [-1.1, -0.9], [0.4, 0.95], [1.9, -0.6], [2.5, 1.0]])
    for (const d of [-0.05, 0.05]) A.tambah('paku', geser(bola(0.018, 0.018, 0.009, 7), x + d, y, JZ + 0.004), B.besiTua);
  return A.selesai();
}

// 24. jembatan hancur 9 m (sambung di x = ±4,5 dengan jembatan-kayu-darurat); bentang tengah runtuh
function jembatanHancur() {
  const A = new Aset(124);
  kakiJembatan(A, -3);
  kakiJembatan(A, 3, 0.18);
  const warna = [B.papan, B.kayuAbu, B.papan2, B.kayuAbu2, B.papan];
  // gelagar patah dari kedua sisi, ujungnya menjuntai dan hangus
  [[-1.2, -0.7, 0.35], [-0.42, -1.5, 0.12], [0.42, -0.2, 0.6], [1.2, -1.2, 0.2]].forEach(([y, xu, turun], i) => {
    A.tambah('gelagar', dahan([[-4.5, y, 1.36], [-3, y, 1.355], [campur(-3, xu, 0.6), y, 1.36 - turun * 0.35], [xu, y + 0.05, 1.36 - turun]], 0.1, [1, 1.04, 0.95, 0.72], A.acak, 11, 0.06), B.kulitKayu);
    serpihan(A, [xu - 0.03, y + 0.05, 1.37 - turun], [1, 0, -turun], 0.065, 7, 0.32, i % 2 ? B.arang2 : B.isiKayu);
  });
  [[-1.2, 1.7, 0.15], [-0.42, 0.95, 0.55], [0.42, 1.9, 0.1], [1.2, 1.1, 0.4]].forEach(([y, xu, turun], i) => {
    A.tambah('gelagar', dahan([[4.5, y, 1.36], [3, y, 1.355], [campur(3, xu, 0.6), y, 1.36 - turun * 0.35], [xu, y - 0.05, 1.36 - turun]], 0.1, [1, 1.04, 0.95, 0.72], A.acak, 11, 0.06), B.kulitKayu);
    serpihan(A, [xu + 0.03, y - 0.05, 1.37 - turun], [-1, 0, -turun], 0.065, 7, 0.32, i % 2 ? B.isiKayu : B.arang2);
  });
  // geladak utuh lalu papan miring/patah di bibir runtuhan
  for (let i = 0; i < 11; i++) papanGeladak(A, -4.385 + i * 0.2308, warna[(i * 2) % 5]);
  for (let i = 0; i < 7; i++) papanGeladak(A, 4.385 - i * 0.2308, warna[(i * 3) % 5]);
  for (const [x, y0, y1, z0, z1, b] of [[-1.82, 1.5, -0.4, 1.46, 1.42, 0], [-1.55, 1.45, 0.1, 1.45, 1.3, 1], [-1.5, -1.5, -0.5, 1.4, 1.36, 2], [-1.2, 1.5, -0.2, 1.38, 1.22, 3], [2.5, -1.5, 0.6, 1.46, 1.42, 1], [2.25, -1.5, -0.1, 1.44, 1.36, 2], [2.3, 1.5, 0.3, 1.44, 1.38, 0], [1.95, 1.45, -0.3, 1.4, 1.26, 4]])
    A.tambah('papan_patah', papanPatah([x, y0, z0], [x + A.antara(-0.12, 0.12), y1, z1], 0.21, 0.055, A.acak), b === 2 ? B.arang2 : warna[b]);
  // kuda-kuda tengah roboh
  A.tambah('kaki_roboh', dahan([[-0.35, -1.5, 0.05], [0.2, -0.9, 0.55], [0.75, -0.35, 1.02]], 0.115, [1.05, 1, 0.8], A.acak, 11, 0.08), B.kulitKayu);
  serpihan(A, [0.73, -0.37, 1.0], [0.55, 0.55, 0.5], 0.08, 8, 0.35);
  A.tambah('kaki_roboh', dahan([[0.45, 1.45, 0.04], [0.1, 0.8, 0.35], [-0.25, 0.1, 0.72]], 0.11, [1.05, 1, 0.8], A.acak, 11, 0.08), B.kulitKayu);
  serpihan(A, [-0.23, 0.13, 0.7], [-0.4, -0.75, 0.4], 0.078, 8, 0.32, B.arang2);
  A.tambah('palang_roboh', dahan([[-1.05, 0.9, 0.12], [0.1, 0.35, 0.3], [1.35, -0.75, 0.13]], 0.115, [1, 1, 0.95], A.acak, 11, 0.07), B.kulitKayu2);
  // papan dan gelagar berserak di dasar
  for (const [a, b, w] of [[[-1.55, -1.1, 0.05], [0.4, -0.55, 0.12], 0.21], [[0.3, 0.95, 0.05], [1.9, 1.35, 0.1], 0.21], [[-0.9, 1.6, 0.04], [0.5, 1.95, 0.04], 0.2], [[0.9, -1.75, 0.04], [2.2, -1.1, 0.06], 0.21], [[-0.2, -0.2, 0.42], [1.2, 0.5, 0.35], 0.21], [[-1.9, 0.35, 0.04], [-0.6, 0.55, 0.22], 0.21], [[1.45, 0.1, 0.05], [2.1, -0.85, 0.4], 0.2]])
    A.tambah('papan_dasar', papanPatah(a, b, w, 0.055, A.acak, true), A.pilih([B.papan, B.kayuAbu, B.papan2, B.arang2]));
  A.tambah('log_dasar', dahan([[-1.7, -1.95, 0.1], [-0.2, -1.85, 0.11], [1.1, -2.1, 0.1]], 0.1, [1, 1, 0.9], A.acak, 11, 0.06), B.kulitKayu);
  // papan menjuntai di tali
  A.dalam([-1.35, -1.32, 0.98], [0, 78, 8], () => A.tambah('papan_gantung', pelat(poligonPatah(1.0, 0.21, A.acak, true), -0.027, 0.027) + ' | move(-0.5,0,0)', B.kayuAbu));
  A.tambah('tali_gantung', pipa(lengkung([[-1.85, -1.5, 1.95], [-1.55, -1.5, 1.6], [-1.45, -1.4, 1.35], [-1.38, -1.33, 1.05]], 3), 0.016, 5), B.tali);
  // pagar tersisa
  for (const s of [-1, 1]) {
    for (const x of [-3.75, -2.25, 2.25, 3.75]) {
      const rebah = Math.abs(x) < 3 && s * x > 0;
      A.tambah('tiang_pagar', batang([x, s * 1.5, 1.18], [x + (rebah ? 0.35 * -Math.sign(x) : 0), s * (rebah ? 1.85 : 1.54), rebah ? 2.2 : 2.45], 0.055, 0.045, 9), B.kulitKayu2);
      A.tambah('palang_sokong', batang([x, s * 0.9, 1.22], [x, s * 2.05, 1.22], 0.05, 0.045, 8), B.kulitKayu2);
      if (!rebah) A.tambah('sokong', batang([x, s * 1.95, 1.2], [x, s * 1.54, 2.0], 0.036, 0.034, 7), B.kulitKayu2);
      if (!rebah) A.tambah('ikat_pagar', geser(cincin(0.078, 0.016, 12, 4), x, s * 1.51, 1.58), B.tali);
    }
    for (const e of [-1, 1]) {
      const habis = s * e > 0 ? 2.95 : 1.6;
      A.tambah('tepi', dahan([[e * 4.5, s * 1.36, JZ + 0.06], [e * (habis + 0.8), s * 1.37, JZ + 0.065], [e * habis, s * 1.38, JZ + 0.02]], 0.07, [1, 1.02, 0.7], A.acak, 10, 0.05), B.kulitKayu);
      A.tambah('pegangan', dahan([[e * 4.5, s * 1.5, 2.36], [e * 3.75, s * 1.5, 2.34], [e * (habis + 0.3), s * 1.52, 2.25], [e * (habis - 0.1), s * 1.55, 2.12]], 0.045, [1, 1, 0.9, 0.5], A.acak, 9, 0.08), B.kulitKayu);
      A.tambah('tali_pagar', tali([e * 4.5, s * 1.54, 1.93], [e * 3.75, s * 1.54, 1.95], 0.02, 0.016, 5), B.tali);
      A.tambah('tali_pagar', pipa(lengkung([[e * 3.75, s * 1.54, 1.95], [e * 3.58, s * 1.63, 1.72], [e * 3.5, s * 1.68, 1.2], [e * 3.53, s * 1.7, 0.45]], 3), 0.016, 5), B.tali);
    }
  }
  return A.selesai();
}

// batang kayu gelondong runcing berdiri; mata = panjang bagian yang diraut
function batangRuncing(A, letak, warna = [B.kulitKayu, B.kulitKayu2, B.kayuTua]) {
  const per = new Map();
  letak.forEach(([x, y, z, r, h, mx = 0, my = 0], i) => {
    const b = warna[(i * 5 + (i % 2)) % warna.length];
    if (!per.has(b)) per.set(b, []);
    per.get(b).push([x, y, z, mx, my, (i * 47) % 360, r, r, h]);
  });
  const segi = barisan(0, 330, 12);
  const irisan = (k, z, geserX = 0) => `(${f(z)},${daftar(segi.map((a, i) => [geserX + k * (1 + 0.05 * Math.sin(i * 2.4)) * Math.cos(a * RAD), k * (1 + 0.05 * Math.sin(i * 2.4)) * Math.sin(a * RAD)]))})`;
  for (const [b, l] of per) {
    A.salin('batang', `loft([${irisan(1.04, 0)},${irisan(1, 0.3)},${irisan(0.96, 0.65, 0.04)},${irisan(0.93, 0.885, 0.02)}],segs=12)`, b, l);
    A.salin('raut', `loft([${irisan(0.95, 0.878, 0.02)},${irisan(0.9, 0.9, 0.02)},${irisan(0.09, 1, 0)}],segs=12)`, B.isiKayu, l);
  }
}
// tanah tanggul memanjang x, menipis ke luar
function tanggul(A, x0, x1, y0, y1, t, bahan = B.tanah) {
  const n = Math.max(8, Math.round((x1 - x0) / 0.3));
  const fase = A.antara(0, 6);
  const muka = (u, v) => {
    const x = campur(x0, x1, u);
    const gelombang = 1 + 0.16 * Math.sin(Math.PI * 2 * u + fase) * Math.sin(Math.PI * u) + 0.1 * Math.sin(Math.PI * 6 * u) * Math.sin(Math.PI * u);
    const tengah = Math.sin(Math.PI * v);
    return [x, campur(y0, y1, v) * (1 + 0.12 * Math.sin(Math.PI * 4 * u) * Math.abs(v - 0.5)), 0.012 + t * gelombang * Math.pow(tengah, 0.8)];
  };
  A.tambah('tanggul', kain(muka, n + 1, 9, 0.02), bahan);
  // tutup ujung supaya tidak kelihatan kopong
  for (const [u, dx] of [[0, 0.004], [1, -0.024]]) {
    const tepi = barisan(0, 1, 9).map((v) => muka(u, v)).map(([, y, z]) => [y, z]);
    const penampang = [...tepi, [tepi[8][0], 0], [tepi[0][0], 0]];
    const urut = y1 > y0 ? penampang.reverse() : penampang;
    A.tambah('tanggul_ujung', `${pelat(urut, 0, 0.02)} | rot(90,0,90) | move${P((u ? x1 : x0) + dx, 0, 0)}`, bahan);
  }
}
// tangga kayu dari p (bawah) ke q (atas), lebar searah x
function tanggaKayu(A, p, q, lebar = 0.45, bahan = B.kulitKayu2) {
  for (const s of [-1, 1]) A.tambah('ibu_tangga', batang([p[0] + (s * lebar) / 2, p[1], p[2]], [q[0] + (s * lebar) / 2, q[1], q[2]], 0.035, 0.03, 8), bahan);
  const n = Math.round(jarak(p, q) / 0.3);
  for (let i = 1; i < n; i++) {
    const m = campur3(p, q, i / n);
    A.tambah('anak_tangga', batang([m[0] - lebar / 2 - 0.06, m[1] - 0.02, m[2]], [m[0] + lebar / 2 + 0.06, m[1] - 0.02, m[2]], 0.02, 0.02, 7), B.kayuMuda);
  }
}
// lilitan tali di batang tegak
function lilitan(A, x, y, z, r, n = 3, bahan = B.tali) {
  const satu = barisan(0, n - 1, n).map((i) => geser(cincin(r, 0.014, 14, 4), x, y, z + (i - (n - 1) / 2) * 0.026));
  A.tambah('lilitan', satu.map((s, i) => (i ? `add(${s})` : s)).join(' | '), bahan);
}

// 25. palisade batang runcing, modul 4 m (sambung di x = ±2); luar = -y, panggung jaga di +y
function bentengPagarKayu() {
  const A = new Aset(125);
  const letak = [];
  for (let i = 0; i < 16; i++) letak.push([-1.875 + i * 0.25, A.antara(-0.025, 0.025), -0.02, A.antara(0.12, 0.134), A.antara(3.15, 3.55), A.antara(-0.8, 0.8), A.antara(-0.5, 0.5)]);
  batangRuncing(A, letak);
  // palang pengikat dalam dan luar + lilitan tali silang
  for (const z of [0.95, 2.45]) {
    A.tambah('palang', dahan([[-2, 0.19, z], [-0.7, 0.2, z + 0.02], [0.7, 0.2, z - 0.02], [2, 0.19, z]], 0.075, [1, 1.05, 0.96, 1], A.acak, 10, 0.07), B.kulitKayu2);
    for (let i = 0; i < 8; i++) {
      const x = -1.75 + i * 0.5;
      const jalur = (s) => barisan(0, 360, 13).slice(0, 12).map((a) => [x + s * 0.045 * Math.sin(a * RAD * 2) + 0.012 * s, 0.075 + 0.215 * Math.cos(a * RAD), z + 0.1 * Math.sin(a * RAD)]);
      for (const s of [-1, 1]) A.tambah('ikat', `tube(${daftar([...jalur(s), jalur(s)[0]])},r=0.014,segs=5)`, B.tali);
    }
  }
  // panggung jaga di belakang
  const zp = 1.95;
  for (const x of [-1.6, 0, 1.6]) {
    A.tambah('tiang_panggung', dahan([[x, 1.32, 0], [x + 0.02, 1.31, 1], [x, 1.3, zp + 0.95]], 0.075, [1.1, 1, 0.85], A.acak, 10, 0.07), B.kulitKayu);
    A.tambah('gelagar', batang([x, 0.1, zp - 0.09], [x, 1.5, zp - 0.09], 0.06, 0.055, 9), B.kulitKayu2);
    A.tambah('sokong', batang([x, 1.28, 1.1], [x, 0.55, zp - 0.13], 0.042, 0.04, 8), B.kulitKayu2);
    lilitan(A, x, 1.3, zp - 0.09, 0.08, 4);
    lilitan(A, x, 1.3, zp + 0.8, 0.075, 3);
  }
  for (let i = 0; i < 6; i++) A.tambah('papan_panggung', geser(kotak(4, 0.185, 0.045, 0.006), 0, 0.33 + i * 0.198, zp), [B.papan, B.kayuAbu, B.papan2][i % 3]);
  A.tambah('pagar_panggung', dahan([[-2, 1.36, zp + 0.8], [0, 1.37, zp + 0.78], [2, 1.36, zp + 0.8]], 0.042, [1, 1, 1], A.acak, 9, 0.07), B.kulitKayu2);
  tanggaKayu(A, [0.85, 2.35, 0.02], [0.85, 1.42, zp + 0.42]);
  // tanah urug di kedua kaki, rumput, batu ganjal
  tanggul(A, -2, 2, -0.72, -0.02, 0.3);
  tanggul(A, -2, 2, 0.02, 0.62, 0.2);
  rumput(A, [[-1.7, -0.62], [-0.9, -0.7], [0.2, -0.6], [1.1, -0.72], [1.75, -0.6], [-1.1, 0.66], [1.5, 0.6]], 0.24);
  [[-1.35, -0.72, 0.13], [0.62, -0.74, 0.16], [1.42, -0.76, 0.11]].forEach(([x, y, r], i) => A.tambah('batu', geser(batuan(r, r * 0.8, r * 0.65, 200 + i, 2, 0.2), x, y, r * 0.3), B.batu));
  return A.selesai();
}

// 26. gerbang benteng kayu, modul 5 m (sambung di x = ±2,5); bukaan 3 m; daun r_daun0 / r_daun1
function gerbangBentengKayu() {
  const A = new Aset(126);
  const letak = [];
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) letak.push([s * (1.98 + i * 0.2), A.antara(-0.02, 0.02), -0.02, 0.118, A.antara(3.2, 3.5), 0, 0]);
  batangRuncing(A, letak);
  const tz = 3.05; // tinggi ambang atas
  for (const s of [-1, 1]) {
    // tiang utama kembar depan-belakang
    A.tambah('tiang_utama', dahan([[s * 1.7, 0, -0.02], [s * 1.7, 0.01, 2], [s * 1.7, 0, 5.05]], 0.19, [1.08, 1, 0.92], A.acak, 14, 0.05), B.kulitKayu);
    A.tambah('tiang_belakang', dahan([[s * 1.7, 1.75, -0.02], [s * 1.7, 1.74, 2], [s * 1.7, 1.75, 5.05]], 0.15, [1.08, 1, 0.92], A.acak, 12, 0.05), B.kulitKayu);
    for (const z of [0.9, 2.45]) {
      A.tambah('palang_sayap', batang([s * 1.68, 0.18, z], [s * 2.5, 0.18, z], 0.07, 0.07, 9), B.kulitKayu2);
      lilitan(A, s * 1.7, 0, z, 0.2, 5);
    }
    A.tambah('sokong', batang([s * 1.7, 1.65, 1.5], [s * 1.7, 0.2, tz + 0.05], 0.065, 0.06, 9), B.kulitKayu2);
    tanggul(A, s > 0 ? 1.62 : -2.5, s > 0 ? 2.5 : -1.62, -0.62, -0.05, 0.26);
    [[0.0, 0.17], [0.3, 0.12]].forEach(([d, r], i) => A.tambah('batu', geser(batuan(r, r * 0.8, r * 0.7, 230 + i + (s > 0 ? 4 : 0), 2, 0.2), s * (1.62 + d), -0.5 - i * 0.12, r * 0.35), B.batu));
  }
  // ambang dan panggung di atas gerbang
  for (const y of [-0.22, 0.22, 1.75]) A.tambah('ambang', dahan([[-2.35, y, tz + 0.13], [0, y, tz + 0.15], [2.35, y, tz + 0.13]], y > 1 ? 0.11 : 0.135, [1, 1.03, 1], A.acak, 12, 0.05), B.kulitKayu);
  for (const s of [-1, 1]) for (const y of [-0.22, 0.22]) lilitan(A, s * 1.7, y * 0.4, tz + 0.13 + y * 0.35, 0.225, 3);
  for (let i = 0; i < 19; i++) A.tambah('papan_panggung', geser(kotak(0.225, 2.35, 0.05, 0.006), -2.16 + i * 0.24, 0.82, tz + 0.3), [B.papan, B.kayuAbu, B.papan2, B.papan][(i * 3) % 4]);
  // dinding dada depan dari batang pendek runcing
  const dada = [];
  for (let i = 0; i < 15; i++) if (Math.abs(-1.4 + i * 0.2) < 1.45) dada.push([-1.4 + i * 0.2, -0.3, tz + 0.2, 0.096, A.antara(1.02, 1.22), 0, 0]);
  batangRuncing(A, dada);
  A.tambah('palang_dada', batang([-1.75, -0.17, tz + 0.85], [1.75, -0.17, tz + 0.85], 0.05, 0.05, 9), B.kulitKayu2);
  for (const s of [-1, 1]) {
    A.tambah('pagar_samping', batang([s * 1.72, -0.1, tz + 1.1], [s * 1.72, 1.8, tz + 1.1], 0.045, 0.045, 8), B.kulitKayu2);
    A.tambah('pagar_samping', batang([s * 1.72, -0.1, tz + 0.72], [s * 1.72, 1.8, tz + 0.72], 0.04, 0.04, 8), B.kulitKayu2);
    A.tambah('blandar', batang([s * 1.7, -0.55, 5.02], [s * 1.7, 2.3, 5.02], 0.075, 0.07, 9), B.kulitKayu2);
  }
  // atap rumbia kecil peneduh penjaga
  atapRumbia(A, { x: 2.15, tengahY: 0.87, setengah: 1.45, zTeritis: 4.95, zPuncak: 6.0, lapis: 5 });
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) A.tambah('kasau', batang([-1.9 + i * 0.76, 0.87 + s * 1.38, 4.92], [-1.9 + i * 0.76, 0.87, 5.93], 0.035, 0.033, 7), B.kulitKayu2);
  A.tambah('nok', batang([-2.05, 0.87, 5.9], [2.05, 0.87, 5.9], 0.06, 0.06, 9), B.kulitKayu);
  for (const s of [-1, 1]) A.tambah('tiang_nok', batang([s * 1.7, 0.87, 5.0], [s * 1.7, 0.87, 5.9], 0.055, 0.05, 8), B.kulitKayu);
  for (const s of [-1, 1]) A.tambah('ikat_balok', batang([s * 1.7, 0, 5.0], [s * 1.7, 1.75, 5.0], 0.07, 0.07, 9), B.kulitKayu);
  tanggaKayu(A, [1.05, 3.05, 0.02], [1.05, 2.03, tz + 1.05], 0.5);
  // dua daun gerbang: engsel di x = ∓1,5, y = 0
  for (const [id, s] of [[0, -1], [1, 1]]) {
    const n = 7;
    for (let i = 0; i < n; i++) {
      const x = s * (1.4 - i * 0.208);
      A.tambah(`r_daun${id}_papan`, geser(kotak(0.2, 0.075, 2.78 + (i % 2) * 0.03, 0.012), x, 0, 1.49), [B.papan2, B.kayuTua, B.papan][(i * 2 + id) % 3]);
    }
    for (const z of [0.42, 1.5, 2.55]) A.tambah(`r_daun${id}_palang`, geser(kotak(1.42, 0.09, 0.17, 0.014), s * 0.775, 0.08, z), B.kayuTua);
    for (const [za, zb] of [[0.48, 1.44], [1.56, 2.5]]) A.tambah(`r_daun${id}_silang`, balok([s * 1.42, 0.08, za], [s * 0.14, 0.08, zb], 0.07, 0.14, 0), B.kayuTua);
    for (const z of [0.42, 2.55]) {
      A.tambah(`r_daun${id}_besi`, geser(kotak(1.25, 0.012, 0.09), s * 0.86, -0.043, z), B.besiTua);
      A.tambah(`r_daun${id}_engsel`, geser(silinder(0.045, 0.2, 12), s * 1.5, 0, z), B.besiTua);
      for (let k = 0; k < 6; k++) A.tambah(`r_daun${id}_paku`, geser(bola(0.024, 0.018, 0.024, 8), s * (0.34 + k * 0.21), -0.052, z), B.besi);
    }
    A.tambah(`r_daun${id}_gelang`, `${cincin(0.085, 0.014, 18, 6)} | rot(80,0,0) | move${P(s * 0.27, -0.066, 1.38)}`, B.besi);
    A.tambah(`r_daun${id}_gelang`, geser(bola(0.03, 0.03, 0.03, 9), s * 0.27, -0.05, 1.46), B.besi);
    for (const z of [0.42, 2.55]) A.tambah('kait_engsel', geser(kotak(0.16, 0.06, 0.05), s * 1.57, 0, z - 0.125), B.besiTua);
    A.tambah('kait_palang', pipa([[s * 1.62, 0.17, 1.74], [s * 1.62, 0.36, 1.72], [s * 1.62, 0.4, 1.86], [s * 1.62, 0.4, 1.95]], 0.022, 7), B.besiTua);
  }
  // palang pengunci di sisi dalam
  A.tambah('r_palang_kayu', geser(kotak(3.5, 0.11, 0.17, 0.018), 0, 0.29, 1.84), B.kayu);
  return A.selesai();
}
// atap pelana rumbia berlapis, bubungan searah x
function atapRumbia(A, { x, tengahY = 0, setengah, zTeritis, zPuncak, lapis = 5, n = 24 }) {
  const mir = Math.atan2(zPuncak - zTeritis, setengah);
  const L = Math.hypot(setengah, zPuncak - zTeritis);
  const langkah = (L - 0.12) / lapis;
  for (const s of [-1, 1])
    for (let r = 0; r < lapis; r++) {
      const d0 = L - (r + 1) * langkah;
      const compang = barisan(0, 1, n).map(() => A.antara(0, 0.12));
      const fase = A.antara(0, 6);
      const lebih = A.antara(-0.03, 0.03);
      A.tambah('rumbia', kain((u, v) => {
        const i = Math.round(u * (n - 1));
        const d = d0 + v * langkah * 1.4 - (v > 0.95 ? compang[i] : 0);
        const naik = 0.05 + 0.05 * v + 0.013 * Math.sin(u * 31 + fase) + (v > 0.95 ? (i % 2) * 0.014 : 0);
        return [campur(-x - lebih, x + lebih, u), tengahY + s * d * Math.cos(mir), zPuncak - d * Math.sin(mir) + naik];
      }, n, 3, 0.045), [B.rumbia, B.rumbia2][(r + (s > 0 ? 1 : 0)) % 2]);
    }
  A.tambah('rumbia_bubungan', kain((u, v) => {
    const a = (v - 0.5) * 2;
    return [campur(-x - 0.04, x + 0.04, u), tengahY + a * 0.34, zPuncak + 0.17 - Math.abs(a) ** 1.5 * (0.34 * Math.tan(mir) * 0.98) + 0.012 * Math.sin(u * 40)];
  }, n, 7, 0.05), B.rumbia3);
  for (const k of [-0.75, -0.25, 0.25, 0.75])
    for (const s of [-1, 1]) {
      const p = [k * x + s * 0.06, tengahY + s * 0.42, zPuncak + 0.15 - 0.42 * Math.tan(mir)];
      const q = [k * x - s * 0.06, tengahY - s * 0.2, zPuncak + 0.36];
      A.tambah('penjepit', batang(p, q, 0.022, 0.02, 7), B.bambuTua);
    }
}

// 27. menara jaga bambu ± 6,4 m; panggung di z = 3,5
function menaraBambu() {
  const A = new Aset(127);
  const zp = 3.5;
  const za = 5.35;
  const kaki = (z) => campur(1.35, 0.95, Math.min(1, z / zp));
  const pojok = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  for (const [sx, sy] of pojok) {
    // kaki kembar diikat tali
    A.bambu([sx * 1.35, sy * 1.35, 0], [sx * 0.95, sy * 0.95, zp + 0.2], 0.062, B.bambu);
    A.bambu([sx * 1.24, sy * 1.42, 0], [sx * 0.86, sy * 1.0, zp - 0.15], 0.05, B.bambuTua);
    A.bambu([sx * 0.95, sy * 0.95, zp - 0.35], [sx * 0.95, sy * 0.95, za + 0.05], 0.055, B.bambu);
    for (const z of [0.55, 1.75, 2.9]) A.ikatan([sx * (kaki(z) - 0.045), sy * (kaki(z) + 0.03), z], 0.115, 'z');
    A.ikatan([sx * 0.95, sy * 0.95, zp + 0.1], 0.08, 'z');
    A.tambah('umpak', geser(batuan(0.24, 0.22, 0.12, 270 + sx * 2 + sy, 2, 0.18), sx * 1.32, sy * 1.38, 0.03), B.batu);
  }
  // gelang mendatar + silang tiap sisi
  const sisi = (z, t) => pojok.map(([sx, sy]) => [sx * (kaki(z) + t), sy * (kaki(z) + t), z]);
  for (const z of [0.55, 1.75, 2.9]) {
    const p = sisi(z, 0.055);
    for (let i = 0; i < 4; i++) {
      const a = p[i];
      const b = p[(i + 1) % 4];
      const lebih = 0.06;
      A.bambu(campur3(a, b, -lebih), campur3(a, b, 1 + lebih), 0.045, i % 2 ? B.bambuTua : B.bambu);
    }
  }
  for (const [z0, z1] of [[0.6, 1.7], [1.8, 2.85]]) {
    const p = sisi(z0, 0.11);
    const q = sisi(z1, 0.11);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      if (i === 2 && z0 < 1) continue; // sisi belakang bawah dibiarkan lega untuk tangga
      A.bambu(p[i], q[j], 0.036, B.bambuTua);
      A.bambu(p[j].map((v, k) => (k < 2 ? v * 1.04 : v)), q[i].map((v, k) => (k < 2 ? v * 1.04 : v)), 0.036, B.bambu);
      const m = campur3(campur3(p[i], q[j], 0.5), campur3(p[j], q[i], 0.5), 0.5);
      A.ikatan(m, 0.08, i % 2 ? 'y' : 'x');
    }
  }
  // panggung: balok lalu bilah bambu rapat
  for (const y of [-0.95, 0, 0.95]) A.bambu([-1.35, y, zp - 0.09], [1.35, y, zp - 0.09], 0.055, B.bambuTua);
  for (let i = 0; i < 26; i++) {
    const x = -1.25 + i * 0.1;
    if (x > 0.3 && x < 0.95) A.bambu([x, -1.3, zp], [x, 0.42, zp], 0.046, i % 3 ? B.bambu : B.bambuTua);
    else A.bambu([x, -1.3, zp], [x, 1.3, zp], 0.046, i % 3 ? B.bambu : B.bambuTua);
  }
  // dinding dada: bilah gedek + pegangan
  const rT = zp + 0.98;
  for (const [a, b, pintu] of [[[-1.05, -1.05], [1.05, -1.05], 0], [[1.05, -1.05], [1.05, 1.05], 0], [[-1.05, 1.05], [-1.05, -1.05], 0], [[1.05, 1.05], [-1.05, 1.05], 1]]) {
    const L = 2.1;
    const rz = Math.atan2(b[1] - a[1], b[0] - a[0]) / RAD;
    const titik = (s, z) => [a[0] + ((b[0] - a[0]) * s) / L, a[1] + ((b[1] - a[1]) * s) / L, z];
    A.bambu(titik(-0.12, rT), titik(L + 0.12, rT), 0.046, B.bambu);
    if (!pintu) A.bambu(titik(-0.05, zp + 0.5), titik(L + 0.05, zp + 0.5), 0.034, B.bambuTua);
    const per = [[], [], []];
    for (let i = 0; i < 19; i++) {
      const s = 0.1 + i * 0.1055;
      if (pintu && s < 1.0) continue;
      per[i % 3].push([...titik(s, zp + 0.5), 0, 0, rz, 0.098, 0.022 + (i % 2) * 0.014, 0.86 + ((i * 7) % 5) * 0.012]);
    }
    per.forEach((l, i) => A.salin('bilah', kotak(1, 1, 1), [B.bambu, B.isiBambu, B.bambuTua][i], l));
  }
  for (const [sx, sy] of pojok) A.ikatan([sx * 0.98, sy * 0.98, rT], 0.09, 'z');
  // rangka atap
  for (const s of [-1, 1]) {
    A.bambu([-1.35, s * 0.95, za], [1.35, s * 0.95, za], 0.05, B.bambuTua);
    A.bambu([s * 0.95, -1.02, za - 0.1], [s * 0.95, 1.02, za - 0.1], 0.045, B.bambuTua);
    A.bambu([s * 0.95, 0, za - 0.1], [s * 0.95, 0, 6.12], 0.045, B.bambuTua);
    for (const x of [-1.3, -0.65, 0, 0.65, 1.3]) A.bambu([x, s * 1.38, 5.13], [x, 0, 6.16], 0.032, B.bambuTua);
  }
  A.bambu([-1.45, 0, 6.12], [1.45, 0, 6.12], 0.05, B.bambuTua);
  atapRumbia(A, { x: 1.55, setengah: 1.5, zTeritis: 5.05, zPuncak: 6.18, lapis: 5, n: 20 });
  // tangga di sisi belakang, menembus lubang panggung
  const p = [0.62, 2.0, 0.02];
  const q = [0.62, 0.72, zp + 0.85];
  for (const s of [-1, 1]) A.bambu([p[0] + s * 0.23, p[1], p[2]], [q[0] + s * 0.23, q[1], q[2]], 0.04, B.bambu);
  for (let i = 1; i < 14; i++) {
    const m = campur3(p, q, i / 15);
    A.bambu([m[0] - 0.33, m[1], m[2]], [m[0] + 0.33, m[1], m[2]], 0.026, B.bambuTua);
    if (i % 2) for (const s of [-1, 1]) A.ikatan([m[0] + s * 0.23, m[1], m[2]], 0.05, 'z');
  }
  lentera(A, -0.72, 0.62, zp + 0.05);
  // gulungan tali tergantung di pegangan
  A.tambah('tali_gulung', [0, 1, 2].map((i) => { const c = `${cincin(0.15 + i * 0.008, 0.014, 16, 4)} | scale(0.8,1.25,1) | rot(${80 + i * 5},0,0) | move${P(-0.45 + i * 0.012, -1.12, rT - 0.16)}`; return i ? `add(${c})` : c; }).join(' | '), B.tali);
  return A.selesai();
}

// 28. pos ronda 2,2 × 2,2 m: tiang kayu, dinding gedek setengah, atap genteng, kentongan
function garduRonda() {
  const A = new Aset(128);
  const zl = 0.5;
  const Ez = 2.35;
  const Hz = 3.25;
  const R = 1.0;
  for (const sx of [-1, 1])
    for (const sy of [-1, 1]) {
      A.tambah('umpak', geser(`loft([(0,[(-0.17,-0.17),(0.17,-0.17),(0.17,0.17),(-0.17,0.17)]),(0.2,[(-0.11,-0.11),(0.11,-0.11),(0.11,0.11),(-0.11,0.11)])])`, sx * R, sy * R, 0), B.batu);
      A.tambah('tiang', geser(kotak(0.115, 0.115, Ez - 0.1, 0.012), sx * R, sy * R, 0.18 + (Ez - 0.1) / 2), B.kayuTua);
      for (const [dx, dy] of [[1, 0], [0, 1]]) A.tambah('skur', balok([sx * R, sy * R, 1.9], [sx * (R - 0.38 * dx), sy * (R - 0.38 * dy), Ez], 0.05, 0.07), B.kayuTua);
    }
  for (const s of [-1, 1]) {
    A.tambah('balok_lantai', geser(kotak(2.3, 0.1, 0.13), 0, s * R, zl - 0.09), B.kayuTua);
    A.tambah('balok_lantai', geser(kotak(0.1, 2.3, 0.13), s * R, 0, zl - 0.12), B.kayuTua);
    A.tambah('blandar', geser(kotak(2.75, 0.11, 0.13), 0, s * R, Ez + 0.06), B.kayuTua);
    A.tambah('blandar', geser(kotak(0.11, 2.2, 0.12), s * R, 0, Ez + 0.05), B.kayuTua);
  }
  for (let i = 0; i < 13; i++) A.tambah('lantai', geser(kotak(0.165, 2.24, 0.035, 0.005), -1.03 + i * 0.172, 0, zl), [B.papan, B.papan2, B.kayuMuda][(i * 2) % 3]);
  // dinding setengah tinggi di tiga sisi: anyaman dua warna di dalam bingkai
  for (const [px, py, rz] of [[0, R, 180], [-R, 0, -90], [R, 0, 90]])
    A.dalam([px, py, zl], [0, 0, rz], () => {
      for (const z of [0.1, 0.92]) A.tambah('bingkai', geser(kotak(1.9, 0.08, 0.075, 0.006), 0, 0, z), B.kayuTua);
      A.tambah('bingkai', geser(kotak(0.06, 0.07, 0.78), 0, 0, 0.51), B.kayuTua);
      A.tambah('anyaman_dasar', geser(kotak(1.88, 0.02, 0.76), 0, 0, 0.51), B.bambuTua);
      const l = [[], []];
      for (let i = 0; i < 18; i++) for (let j = 0; j < 7; j++) if ((i + j) % 2 === 0) l[j % 2].push([-0.89 + i * 0.1047, 0, 0.18 + j * 0.108, 0, 0, 0, 0.1, 0.034, 0.1]);
      A.salin('anyaman', kotak(1, 1, 1), B.isiBambu, l[0]);
      A.salin('anyaman', kotak(1, 1, 1), B.bambu, l[1]);
    });
  // rangka atap + genteng satuan
  const mir = Math.atan2(Hz - Ez, 1.4) / RAD;
  const lereng = (x, d, s, naik = 0) => [x, s * d * Math.cos(mir * RAD), Hz - d * Math.sin(mir * RAD) + naik];
  A.tambah('nok', geser(kotak(2.75, 0.09, 0.12), 0, 0, Hz - 0.1), B.kayuTua);
  for (const s of [-1, 1]) A.tambah('tiang_nok', geser(kotak(0.09, 0.09, Hz - Ez - 0.15), s * R, 0, (Hz + Ez) / 2 - 0.02), B.kayuTua);
  const genteng = [[], [], []];
  for (const s of [-1, 1]) {
    for (let i = 0; i < 6; i++) A.tambah('kasau', balok(lereng(-1.32 + i * 0.528, 0.04, s, -0.07), lereng(-1.32 + i * 0.528, 1.64, s, -0.07), 0.05, 0.065), B.kayu);
    for (let r = 0; r < 6; r++) {
      A.tambah('reng', geser(putar(kotak(2.8, 0.045, 0.025), s < 0 ? mir : -mir, 0, 0), ...lereng(0, 0.1 + r * 0.275, s, -0.02)), B.kayuMuda);
      for (let c = 0; c < 12; c++) genteng[Math.floor(A.acak() * 3)].push([...lereng(-1.32 + c * 0.24, 0.02 + r * 0.275, s, 0.02 + (c % 2) * 0.007), mir + 3, 0, s < 0 ? 0 : 180]);
    }
    A.tambah('papan_teritis', geser(kotak(2.85, 0.03, 0.12), ...lereng(0, 1.66, s, -0.06)), B.kayuTua);
    for (const e of [-1, 1]) A.tambah('lisplang', balok(lereng(e * 1.43, 0, s, -0.02), lereng(e * 1.43, 1.68, s, -0.02), 0.03, 0.13), B.kayuTua);
  }
  genteng.forEach((l, i) => A.salin('genteng', bentukGenteng(0.255, 0.33), [B.genteng, B.genteng2, B.genteng3][i], l));
  for (let i = 0; i < 9; i++) A.tambah('bubungan', kain((u, v) => { const a = campur(200, -20, v) * RAD; const k = 0.105 + u * 0.014; return [-1.44 + i * 0.32 + u * 0.35, k * Math.cos(a), Hz + 0.0 + k * Math.sin(a)]; }, 2, 9, 0.016), i % 2 ? B.genteng2 : B.genteng);
  for (const e of [-1, 1]) {
    // gewel papan
    A.tambah('gewel', `${pelat([[-1.02, 0], [1.02, 0], [0, 0.7]], -0.015, 0.015)} | rot(90,0,90) | move${P(e * 1.0, 0, Ez + 0.1)}`, B.papan2);
    for (const y of [-0.6, -0.3, 0, 0.3, 0.6]) A.tambah('gewel_lis', geser(kotak(0.05, 0.035, 0.7 * (1 - Math.abs(y) / 1.02)), e * 1.0, y, Ez + 0.1 + 0.35 * (1 - Math.abs(y) / 1.02)), B.kayuTua);
  }
  // kentongan bambu digantung di teritis depan
  const kx = 0.62;
  const ky = -1.12;
  A.tambah('gantungan', balok([kx, -0.9, Ez + 0.02], [kx, -1.25, Ez + 0.02], 0.05, 0.06), B.kayuTua);
  A.tambah('r_kentongan_tali', pipa([[kx, ky, Ez + 0.0], [kx - 0.01, ky, 2.24], [kx, ky, 2.1]], 0.01, 6) + ` | add(${geser(putar(cincin(0.035, 0.01, 12, 4), 90, 0, 0), kx, ky, Ez + 0.02)})`, B.tali);
  A.tambah('r_kentongan_badan', `${bubut([[0, 0], [0.075, 0], [0.085, 0.02], [0.082, 0.32], [0.094, 0.34], [0.094, 0.36], [0.082, 0.38], [0.085, 0.68], [0.07, 0.72], [0, 0.73]], 18)} | cut(${geser(kotak(0.032, 0.14, 0.46, 0), 0, -0.07, 0.36)}) | move${P(kx, ky, 1.38)}`, B.bambuTua);
  A.tambah('r_kentongan_lubang', geser(kotak(0.03, 0.02, 0.455), kx, ky - 0.012, 1.74), B.hitam);
  A.tambah('pemukul', batang([R - 0.03, -R - 0.075, 1.35], [R - 0.02, -R - 0.075, 1.72], 0.018, 0.018, 8) + ` | add(${geser(bola(0.032, 0.032, 0.04, 10), R - 0.02, -R - 0.085, 1.74)})`, B.kayuMuda);
  // isi: tikar, bantal, kendi dan cangkir, lentera gantung
  A.tambah('tikar', kain((u, v) => [campur(-0.85, 0.4, u), campur(-0.25, 0.75, v), zl + 0.026 + (u < 0.06 ? 0.02 : 0)], 9, 5, 0.008), B.rumbia);
  for (const y of [-0.2, 0.02, 0.24, 0.46, 0.7]) A.tambah('tikar_garis', geser(kotak(1.22, 0.02, 0.006), -0.22, y, zl + 0.033), B.genteng2);
  bantal(A, -0.62, 0.42, zl + 0.03, 0.42, 0.28, 0.12, [0, 0, 80], B.selimut);
  A.tambah('kendi', geser(bubut([[0, 0], [0.06, 0], [0.1, 0.06], [0.1, 0.12], [0.045, 0.19], [0.032, 0.24], [0.045, 0.27], [0, 0.27]], 18), 0.62, 0.55, zl + 0.018), B.genteng);
  A.tambah('kendi_corong', batang([0.62, 0.47, zl + 0.14], [0.62, 0.41, zl + 0.2], 0.018, 0.012, 8), B.genteng);
  for (const [x, y] of [[0.42, 0.42], [0.76, 0.36]]) A.tambah('cangkir', geser(bubut([[0, 0], [0.024, 0], [0.036, 0.055], [0.03, 0.055], [0.02, 0.01], [0, 0.01]], 12), x, y, zl + 0.018), B.kanvasKrem);
  A.tambah('kait_lentera', pipa([[-0.1, 0, Hz - 0.12], [-0.1, 0, 2.6], [-0.1, 0, 2.32]], 0.007, 5), B.besi);
  lentera(A, -0.1, 0, 1.955);
  // batu pijakan
  A.tambah('pijakan', geser(kotak(0.75, 0.36, 0.2, 0.03), -0.1, -1.38, 0.1), B.batu2);
  rumput(A, [[-1.15, -1.2], [1.2, 1.1], [-1.2, 0.9], [0.7, 1.2]], 0.2);
  return A.selesai();
}

// 29. rintangan bambu runcing, modul 4 m (sambung di x = ±2); mata menghadap -y
function rintanganBambuRuncing() {
  const A = new Aset(129);
  // kuda-kuda silang + rel
  for (const x of [-1.5, 0, 1.5]) {
    A.bambu([x - 0.05, 0.62, 0], [x - 0.05, -0.32, 1.32], 0.05, B.bambuTua);
    A.bambu([x + 0.06, -0.55, 0], [x + 0.06, 0.36, 1.3], 0.05, B.bambuTua);
    for (const k of [-0.03, 0.03]) A.ikatan([x + k, 0.02, 0.86], 0.085, k > 0 ? 'x' : 'z');
  }
  A.bambu([-2, 0.03, 0.98], [2, 0.03, 0.98], 0.055, B.bambu);
  A.bambu([-2, 0.42, 0.46], [2, 0.42, 0.46], 0.045, B.bambuTua);
  // barisan utama: panjang, condong ke depan
  for (let i = 0; i < 15; i++) {
    const x = -1.87 + i * 0.267;
    const g = A.antara(-0.07, 0.07);
    const h = A.antara(-0.12, 0.14);
    A.bambu([x, 0.92, 0.0], [x + g, -0.98 - h * 0.7, 1.95 + h], A.antara(0.04, 0.05), [B.bambuHijau, B.bambu, B.bambuTua][(i * 5 + (i % 2)) % 3], true);
    A.ikatan([x + g * 0.5, 0.03, 0.98], 0.075, 'x');
    if (i % 2) A.ikatan([x + g * 0.25, 0.44, 0.47], 0.065, 'x');
  }
  // baris pendek di depan, tertancap langsung di tanah
  for (let i = 0; i < 12; i++) {
    const x = -1.83 + i * 0.333;
    A.bambu([x, -0.62, 0.0], [x + A.antara(-0.1, 0.1), -1.38 + A.antara(-0.08, 0.08), 0.78 + A.antara(-0.1, 0.1)], A.antara(0.034, 0.042), [B.bambu, B.bambuHijau, B.bambuTua][(i * 2) % 3], true);
  }
  tanggul(A, -2, 2, -0.98, -0.42, 0.16);
  tanggul(A, -2, 2, 0.72, 1.16, 0.13);
  rumput(A, [[-1.75, -1.02], [-0.6, -1.08], [0.45, -1.0], [1.5, -1.06], [-1.2, 1.12], [0.9, 1.15]], 0.22);
  // potongan sisa raut
  for (let i = 0; i < 6; i++) A.tambah('sisa', geser(putar(kotak(A.antara(0.1, 0.2), 0.03, 0.008), 0, 0, A.antara(0, 180)), A.antara(-1.7, 1.7), A.antara(1.2, 1.45), 0.008), B.isiBambu);
  return A.selesai();
}

// 30. dinding benteng batu, modul 6 m (sambung di x = ±3); luar = -y; jalan ronda z = 3,4
function bentengBatuKolonial() {
  const A = new Aset(130);
  const batuMuda = M('batu_muda', '#968b77', 0.95, 0);
  const zr = 3.4;
  const zs = 3.95; // ambang celah meriam
  const zt = 4.75;
  const muka = (z) => -1.42 + 0.115 * z; // muka luar agak miring
  const mir = Math.atan(0.115) / RAD;
  const profil = `extrude2d(${daftar([[muka(0), 0], [1.1, 0], [1.1, zr], [muka(zr), zr]])}, z0=-3, z1=3) | rot(90,0,90)`;
  // ruang meriam: lengkung dari belakang, lubang kotak ke luar
  const lengkungRuang = [[-0.85, -0.1], [0.85, -0.1], [0.85, 1.25], ...barisan(12, 168, 9).map((a) => [0.85 * Math.cos(a * RAD), 1.25 + 0.85 * Math.sin(a * RAD)]), [-0.85, 1.25]];
  const ruang = `extrude2d(${daftar(lengkungRuang)}, z0=-1.4, z1=0.75) | rot(90,0,0)`;
  A.tambah('inti', `${profil} | cut(${ruang}) | cut(${geser(kotak(0.62, 2, 0.62), 0, -1.1, 1.26)})`, B.batu3);
  A.tambah('lantai_ruang', geser(kotak(1.7, 1.86, 0.04), 0, 0.2, 0.02), B.tanah);
  // balok batu: tiga warna, baris berselang
  const kumpul = [[], [], []];
  const barisBatu = (u0, u1, z, t, taruh, lubang) => {
    const potong = [u0];
    while (u1 - potong[potong.length - 1] > 1.05) potong.push(potong[potong.length - 1] + A.antara(0.46, 0.88));
    if (u1 - potong[potong.length - 1] > 0.72) potong.push((u1 + potong[potong.length - 1]) / 2);
    potong.push(u1);
    for (let i = 0; i + 1 < potong.length; i++) {
      let ruas = [[potong[i], potong[i + 1]]];
      for (const [a, b, z0, z1] of lubang) if (z + t / 2 > z0 + 0.03 && z - t / 2 < z1 - 0.03) ruas = ruas.flatMap(([p, q]) => [[p, Math.min(q, a)], [Math.max(p, b), q]]);
      for (const [p, q] of ruas) if (q - p > 0.07) kumpul[Math.floor(A.acak() * 2.6)].push(taruh((p + q) / 2, q - p - 0.022));
    }
  };
  const t = 0.4;
  for (let r = 0; r < 8; r++) {
    const z = 0.21 + r * t;
    const tebal = () => A.antara(0.075, 0.115);
    barisBatu(-3, 3, z, t, (x, w) => [x, muka(z), z, -mir, 0, 0, w, tebal(), t - 0.022], [[-0.42, 0.42, 0.84, 1.68]]);
    barisBatu(-3, 3, z, t, (x, w) => [x, 1.1, z, 0, 0, 0, w, tebal(), t - 0.022], [[-1.08, 1.08, 0, 1.4], [-0.95, 0.95, 1.4, 2.05], [-0.55, 0.55, 2.05, 2.4]]);
    for (const e of [-1, 1]) barisBatu(muka(z) + 0.03, 1.07, z, t, (y, w) => [e * 3, y, z, 0, 0, 90, w, 0.03, t - 0.022], []);
  }
  // batu pelengkung ruang meriam di sisi dalam + bingkai lubang luar
  for (let i = 0; i < 11; i++) {
    const a = 8 + i * 16.4;
    kumpul[i % 2 ? 1 : 0].push([0.98 * Math.cos(a * RAD), 1.1, 1.25 + 0.98 * Math.sin(a * RAD), 0, 90 - a, 0, 0.25, 0.17, 0.25]);
  }
  for (const s of [-1, 1]) {
    for (let r = 0; r < 3; r++) kumpul[r % 2].push([s * 0.98, 1.1, 0.21 + r * 0.42, 0, 0, 0, 0.25 + (r % 2) * 0.08, 0.17, 0.4]);
    A.tambah('bingkai_lubang', geser(putar(kotak(0.16, 0.2, 0.7, 0.012), -mir, 0, 0), s * 0.39, muka(1.26), 1.26), B.batu2);
  }
  for (const [z, w] of [[1.66, 1.05], [0.86, 1.05]]) A.tambah('bingkai_lubang', geser(putar(kotak(w, 0.22, 0.17, 0.014), -mir, 0, 0), 0, muka(z), z), B.batu2);
  // kordon membulat dan lantai jalan ronda
  A.tambah('kordon', `${silinder(0.12, 6, 14, 'x')} | move${P(0, muka(zr) - 0.02, zr + 0.02)}`, B.batu2);
  for (let i = 0; i < 10; i++) for (let j = 0; j < 2; j++) A.tambah('lantai_ronda', geser(kotak(0.585, 0.71, 0.07), -2.7 + i * 0.6, 0.02 + j * 0.735, zr + 0.02), [B.batu, B.batu2, B.batu][(i + j * 2) % 3]);
  // tembok dada: ambang + merlon dengan celah melebar ke luar
  const y0 = muka(zr) + 0.02;
  const y1 = -0.36;
  const yc = (y0 + y1) / 2;
  const dy = y1 - y0;
  A.tambah('dada', geser(kotak(6, dy, zs - zr), 0, yc, (zs + zr) / 2), B.batu3);
  for (let r = 0; r < 1; r++) {
    const z = zr + 0.32;
    barisBatu(-3, 3, z, 0.44, (x, w) => [x, y0, z, 0, 0, 0, w, 0.08, 0.42], []);
    barisBatu(-3, 3, z, 0.44, (x, w) => [x, y1, z, 0, 0, 0, w, 0.08, 0.42], []);
  }
  for (const [x0, x1, kiri, kanan] of [[-3, -1.95, 0, 1], [-1.05, 1.05, 1, 1], [1.95, 3, 1, 0]]) {
    const melebar = 0.24;
    const bidang = [[x0 + (kiri ? melebar : 0), y0], [x1 - (kanan ? melebar : 0), y0], [x1, y1], [x0, y1]];
    A.tambah('merlon', pelat(bidang, zs - 0.01, zt), B.batu3);
    for (let r = 0; r < 2; r++) {
      const z = zs + 0.2 + r * 0.4;
      barisBatu(bidang[0][0], bidang[1][0], z, 0.4, (x, w) => [x, y0, z, 0, 0, 0, w, 0.08, 0.378], []);
      barisBatu(x0, x1, z, 0.4, (x, w) => [x, y1, z, 0, 0, 0, w, 0.08, 0.378], []);
    }
    // pipi celah meriam: dua lapis balok mengikuti bidang yang melebar
    for (const [ada, xa, xb] of [[kiri, x0 + melebar, x0], [kanan, x1 - melebar, x1]])
      if (ada) {
        const rz = Math.atan2(dy, xb - xa) / RAD;
        const Lp = Math.hypot(dy, xb - xa);
        for (let r = 0; r < 2; r++)
          for (const [a, b] of r ? [[0.03, 0.6], [0.6, 0.97]] : [[0.03, 0.42], [0.42, 0.97]]) {
            const k = (a + b) / 2;
            kumpul[(r + (a > 0.3 ? 1 : 0)) % 2].push([campur(xa, xb, k), campur(y0, y1, k), zs + 0.2 + r * 0.4, 0, 0, rz, (b - a) * Lp - 0.02, 0.05, 0.378]);
          }
      }
    // batu penutup miring supaya air jatuh ke luar
    A.tambah('penutup', `extrude2d(${daftar([[y0 - 0.1, 0], [y1 + 0.09, 0], [y1 + 0.09, 0.17], [y0 - 0.1, 0.07]])}, z0=${f(x0 + (kiri ? 0.06 : 0))}, z1=${f(x1 - (kanan ? 0.06 : 0))}) | rot(90,0,90) | move${P(0, 0, zt)}`, B.batu2);
  }
  for (const x of [-1.5, 1.5]) A.tambah('ambang_celah', geser(putar(kotak(1.3, dy + 0.12, 0.06, 0.01), 3, 0, 0), x, yc, zs + 0.01), B.batu2);
  kumpul.forEach((l, i) => A.salin('balok_batu', kotak(1, 1, 1), [B.batu, B.batu2, batuMuda][i], l));
  // lumut di kaki, rumput, batu lepas, tangga kayu ke jalan ronda
  tanggul(A, -3, 3, -1.95, -1.38, 0.17);
  rumput(A, [[-2.6, -1.8], [-1.7, -1.9], [-0.5, -1.78], [0.8, -1.92], [1.9, -1.8], [2.7, -1.86], [-2.2, 1.24], [1.5, 1.22]], 0.3);
  for (const [x, z, s] of [[-2.1, 2.86, 0.7], [1.25, 3.3, 0.6], [2.45, 1.64, 0.55]]) rumput(A, [[x, muka(z) - 0.05, z]], 0.16 * s + 0.06, 5);
  [[-2.3, 0.2], [1.3, 0.24], [1.62, 0.14]].forEach(([x, r], i) => A.tambah('batu_lepas', geser(batuan(r, r * 0.8, r * 0.7, 300 + i, 2, 0.2), x, -1.98, r * 0.35), B.batu));
  tanggaKayu(A, [2.1, 2.05, 0.02], [2.1, 1.2, zr + 0.75], 0.5, B.kayu);
  return A.selesai();
}

// 31. gerobak perbekalan roda jari-jari berterpal; maju ke -y; bak 1,2 × 3,2 m
function gerobakPerbekalan() {
  const A = new Aset(131);
  const yd = -1.05;
  const yb = 1.05;
  rodaKayu(A, 'fl', -0.8, yd, 0.45, 10);
  rodaKayu(A, 'fr', 0.8, yd, 0.45, 10);
  rodaKayu(A, 'rl', -0.8, yb, 0.58, 12);
  rodaKayu(A, 'rr', 0.8, yb, 0.58, 12);
  // as, bantalan, balok penghubung
  for (const [y, R] of [[yd, 0.45], [yb, 0.58]]) {
    A.tambah('as', geser(kotak(1.3, 0.13, 0.12, 0.012), 0, y, R), B.kayuTua);
    A.tambah('bantalan', geser(kotak(1.22, 0.12, 0.84 - R - 0.06, 0.01), 0, y, (R + 0.06 + 0.84) / 2), B.kayuTua);
    A.tambah('pelat_as', geser(kotak(0.07, 0.15, 0.16), -0.52, y, R) + ` | add(${geser(kotak(0.07, 0.15, 0.16), 0.52, y, R)})`, B.besiTua);
  }
  A.tambah('penghubung', balok([0, yd, 0.56], [0, yb, 0.62], 0.09, 0.09), B.kayuTua);
  // batang tarik ke depan + palang tarik
  for (const s of [-1, 1]) A.tambah('garpu_tarik', balok([s * 0.36, yd + 0.05, 0.5], [0, yd - 0.95, 0.42], 0.055, 0.08), B.kayuTua);
  A.tambah('batang_tarik', balok([0, yd - 0.5, 0.46], [0, -3.55, 0.09], 0.075, 0.085), B.kayu);
  A.tambah('palang_tarik', geser(kotak(1.1, 0.07, 0.07, 0.01), 0, -1.98, 0.38), B.kayu);
  for (const s of [-1, 1]) {
    A.tambah('kait_tarik', `${cincin(0.05, 0.011, 14, 5)} | rot(90,0,0) | move${P(s * 0.5, -2.02, 0.33)}`, B.besi);
    A.tambah('rantai', pipa(lengkung([[s * 0.5, -2.03, 0.3], [s * 0.42, -2.35, 0.08], [s * 0.3, -2.7, 0.03]], 3), 0.013, 5), B.besi);
  }
  A.tambah('gelang_tarik', geser(kotak(0.1, 0.12, 0.11), 0, -3.48, 0.1), B.besiTua);
  // bak
  const zb = 0.87;
  for (let i = 0; i < 6; i++) A.tambah('lantai_bak', geser(kotak(0.19, 3.2, 0.045, 0.005), -0.49 + i * 0.196, 0, zb), i % 2 ? B.papan : B.papan2);
  for (const s of [-1, 1]) {
    for (let k = 0; k < 3; k++) A.tambah('dinding_bak', geser(putar(kotak(0.035, 3.24, 0.165, 0.006), 0, s * 9, 0), s * (0.6 + k * 0.027), 0, zb + 0.11 + k * 0.172), [B.hijau, B.hijauTua, B.hijau][k]);
    for (const y of [-1.5, -0.75, 0, 0.75, 1.5]) {
      A.tambah('tulang_bak', balok([s * 0.63, y, zb - 0.06], [s * 0.715, y, zb + 0.56], 0.05, 0.06), B.kayuTua);
      A.tambah('soket', geser(kotak(0.06, 0.085, 0.05), s * 0.7, y, zb + 0.42), B.besiTua);
    }
    A.tambah('bibir_bak', geser(kotak(0.06, 3.3, 0.05, 0.008), s * 0.69, 0, zb + 0.56), B.kayuTua);
  }
  for (const [y, s] of [[-1.62, -1], [1.62, 1]]) {
    for (let k = 0; k < 3; k++) A.tambah('ujung_bak', geser(kotak(1.2 + k * 0.055, 0.035, 0.165, 0.006), 0, y, zb + 0.11 + k * 0.172), [B.hijauTua, B.hijau, B.hijauTua][k]);
    for (const x of [-0.4, 0.4]) A.tambah('ujung_tulang', geser(kotak(0.06, 0.03, 0.56), x, y + s * 0.03, zb + 0.24), B.kayuTua);
  }
  // busur + terpal kendur di antara busur
  const busur = [-1.5, -0.75, 0, 0.75, 1.5];
  const lengkungBusur = (a, k = 0) => {
    const c = Math.cos(a * RAD);
    const s = Math.sin(a * RAD);
    return [(0.72 + k) * Math.sign(c) * Math.abs(c) ** 0.72, zb + 0.56 + (1.12 + k) * Math.abs(s) ** 0.8 * Math.sign(s)];
  };
  for (const y of busur) A.tambah('busur', pipa(barisan(0, 180, 17).map((a) => { const [x, z] = lengkungBusur(a); return [x, y, z]; }), 0.02, 6), B.kayuMuda);
  A.tambah('terpal', kain((u, v) => {
    const y = campur(-1.72, 1.72, u);
    const a = campur(-4, 184, v);
    const dekat = Math.min(...busur.map((b) => Math.abs(b - y)));
    const kendur = 0.05 * Math.sin((Math.PI / 2) * Math.min(1, dekat / 0.375)) ** 1.4;
    const kerut = 0.012 * Math.sin(u * 46) * (1 - Math.sin(Math.max(0, Math.min(180, a)) * RAD));
    const [x, z] = lengkungBusur(Math.max(0, Math.min(180, a)), 0.055 - kendur + kerut);
    const turun = a < 0 ? -a * 0.03 : a > 180 ? (a - 180) * 0.03 : 0;
    return [x * (1 + turun * 0.35), y, z - turun * 1.5];
  }, 41, 25, 0.014), B.terpal);
  // kerudung ujung belakang mengerut ke lubang kecil; ujung depan tergulung
  A.tambah('kerudung', kain((u, v) => {
    const a = campur(0, 180, u);
    const [x, z] = lengkungBusur(a, 0.02);
    const k = v * 0.52;
    const kerut = 1 + 0.05 * Math.sin(u * 60) * v;
    return [x * (1 - k) * kerut, 1.71 + 0.17 * Math.sin((v * Math.PI) / 2), campur(z, zb + 1.02, k) + 0.015 * Math.sin(u * 60) * v];
  }, 45, 6, 0.012), B.terpalCoklat);
  A.tambah('gulungan_depan', pipa(barisan(8, 172, 17).map((a) => { const [x, z] = lengkungBusur(a, 0.03); return [x, -1.74, z]; }), 0.045, 8), B.terpalCoklat);
  for (const s of [-1, 1]) for (let i = 0; i < 8; i++) {
    const y = -1.55 + i * 0.443;
    A.tambah('tali_terpal', pipa([[s * 0.795, y, zb + 0.46], [s * 0.755, y + 0.02, zb + 0.28], [s * 0.7, y + 0.04, zb + 0.14]], 0.009, 5), B.tali);
  }
  // muatan: karung, peti, gulungan
  karung(A, -0.28, -1.15, zb + 0.03, 88, 0.72, 0.46, 0.26);
  karung(A, 0.3, -1.12, zb + 0.03, 93, 0.72, 0.46, 0.26, B.karungTua);
  karung(A, 0.02, -1.12, zb + 0.27, 90, 0.7, 0.45, 0.25);
  peti(A, -0.26, -0.3, zb + 0.03, 0.56, 0.7, 0.45, 0, B.papan, B.papan2);
  peti(A, 0.32, -0.28, zb + 0.03, 0.5, 0.66, 0.6, 0, B.kayuAbu, B.kayuAbu2);
  karung(A, 0.0, 0.75, zb + 0.03, 4, 0.9, 0.5, 0.28);
  gulungan(A, 0, 1.25, zb + 0.18, 0, 0.9, 0.14, B.selimut);
  // tong air di sisi kiri + ember dan sekop gantung
  A.tambah('rak_tong', geser(kotak(0.4, 0.44, 0.04), -0.92, 0.0, zb - 0.06) + ` | add(${geser(kotak(0.5, 0.06, 0.05), -0.8, -0.14, zb - 0.1)}) | add(${geser(kotak(0.5, 0.06, 0.05), -0.8, 0.14, zb - 0.1)})`, B.kayuTua);
  A.tambah('tong', geser(bubut([[0, 0], [0.145, 0], [0.175, 0.13], [0.18, 0.24], [0.175, 0.35], [0.145, 0.48], [0.13, 0.48], [0.13, 0.45], [0, 0.45]], 20), -0.94, 0, zb - 0.04), B.kayu);
  for (const [z, r] of [[0.06, 0.163], [0.16, 0.181], [0.32, 0.181], [0.42, 0.163]]) A.tambah('simpai', geser(gelang(r - 0.012, r + 0.004, 0.028, 20), -0.94, 0, zb - 0.04 + z), B.besiTua);
  A.tambah('ember', geser(bubut([[0, 0], [0.1, 0], [0.135, 0.24], [0.125, 0.24], [0.092, 0.015], [0, 0.015]], 18), 0.3, 1.9, 0.52), B.seng);
  A.tambah('ember_gagang', pipa(barisan(0, 180, 9).map((a) => [0.3 + 0.13 * Math.cos(a * RAD), 1.9, 0.75 + 0.18 * Math.sin(a * RAD)]), 0.008, 5), B.besi);
  A.tambah('kait_ember', pipa([[0.3, 1.63, 0.96], [0.3, 1.8, 0.97], [0.3, 1.9, 0.94], [0.3, 1.92, 0.9]], 0.012, 6), B.besi);
  A.tambah('sekop', batang([0.78, -0.95, zb + 0.18], [0.78, 0.15, zb + 0.18], 0.018, 0.018, 8), B.kayuMuda);
  A.tambah('sekop_daun', `${pelat([[-0.09, 0], [0.09, 0], [0.1, 0.17], [0.05, 0.25], [0, 0.28], [-0.05, 0.25], [-0.1, 0.17]], -0.006, 0.006)} | rot(0,90,0) | move${P(0.785, 0.12, zb + 0.18)}`, B.besi);
  for (const y of [-0.62, 0.0]) A.tambah('kait_sekop', geser(kotak(0.1, 0.03, 0.07), 0.745, y, zb + 0.18), B.kulit);
  return A.selesai();
}

// 32. tiang panji kain polos ± 4,8 m; kain r_panji mengayun di palang (0, -0,07, 4,2)
function panjiPolos() {
  const A = new Aset(132);
  const zp = 4.2;
  const kainPanji = M('kain_panji', '#4a6470', 0.95, 0);
  const tepiPanji = M('tepi_panji', '#b48a3c', 0.9, 0);
  A.tambah('tiang', dahan([[0, 0, 0], [0.01, 0, 1.6], [-0.005, 0, 3.2], [0, 0, 4.55]], 0.05, [1.1, 1, 0.9, 0.75], A.acak, 12, 0.03), B.kayu);
  A.tambah('mata_tiang', geser(bubut([[0, 0], [0.045, 0], [0.05, 0.03], [0.03, 0.06], [0.03, 0.085], [0.055, 0.12], [0.05, 0.17], [0.02, 0.27], [0, 0.33]], 14), 0, 0, 4.53), B.kuningan);
  for (const z of [1.15, 1.45]) lilitan(A, 0, 0, z, 0.055, 5, B.kulit);
  // palang + tali gantung + ikat silang
  A.tambah('palang', batang([-0.68, -0.07, zp], [0.68, -0.07, zp], 0.026, 0.026, 10), B.kayuTua);
  for (const s of [-1, 1]) {
    A.tambah('ujung_palang', geser(bola(0.042, 0.036, 0.036, 12), s * 0.7, -0.07, zp), B.kuningan);
    A.tambah('tali_palang', tali([s * 0.6, -0.065, zp + 0.02], [0, -0.05, 4.47], 0.0, 0.009, 4), B.tali);
    A.tambah('ikat', `${cincin(0.068, 0.012, 14, 4)} | rot(${90 + s * 0},${s * 40},0) | move${P(0, -0.035, zp)}`, B.tali);
  }
  // kain: gelombang makin besar ke bawah, ujung ekor burung
  const L = 2.3;
  const W = 1.12;
  const bentuk = (x01, v) => {
    const x = (x01 - 0.5) * W * (1 - 0.05 * v);
    const panjang = L - 0.42 * (1 - Math.abs(x01 - 0.5) * 2) * mulus(0.55, 1, v);
    const z = zp - 0.075 - v * panjang;
    const y = -0.075 - 0.13 * v * v + (0.02 + 0.085 * v) * Math.sin(x01 * 8.2 + v * 3.1) + 0.035 * v * Math.sin(v * 7 + 0.8);
    return [x, y, z];
  };
  A.tambah('r_panji_kain', kain((u, v) => bentuk(campur(0.045, 0.955, u), v * 0.965), 19, 17, 0.012), kainPanji);
  for (const [a, b] of [[0.0, 0.06], [0.94, 1.0]]) A.tambah('r_panji_tepi', kain((u, v) => bentuk(campur(a, b, u), v), 3, 17, 0.028), tepiPanji);
  A.tambah('r_panji_tepi', kain((u, v) => bentuk(campur(0.05, 0.95, u), campur(0.945, 1, v)), 19, 3, 0.028), tepiPanji);
  A.tambah('r_panji_tepi', kain((u, v) => bentuk(campur(0.05, 0.95, u), campur(0, 0.03, v)), 19, 3, 0.028), tepiPanji);
  // selongsong kain memeluk palang
  for (let i = 0; i < 6; i++) A.tambah('r_panji_gantungan', geser(putar(`${gelang(0.03, 0.044, 0.09, 14)}`, 0, 90, 0), -0.46 + i * 0.184, -0.07, zp) + ` | add(${geser(kotak(0.09, 0.014, 0.09), -0.46 + i * 0.184, -0.075, zp - 0.07)})`, tepiPanji);
  // rumbai di dua ujung ekor
  for (const s of [0, 1]) {
    const [x, y, z] = bentuk(s, 1);
    A.tambah('r_panji_rumbai', geser(bubut([[0, 0.02], [0.02, 0.015], [0.028, -0.02], [0.022, -0.045], [0.035, -0.16], [0, -0.17]], 12), x + (s ? -0.03 : 0.03), y, z + 0.01), tepiPanji);
  }
  // kaki: gundukan tanah, batu ganjal, pasak
  gundukan(A, 0, 0, 0.55, 0.5, 0.17, B.tanah, 20, 4);
  for (let i = 0; i < 7; i++) {
    const a = i * 51 + 10;
    const r = A.antara(0.1, 0.155);
    A.tambah('batu', geser(batuan(r, r * 0.85, r * 0.75, 320 + i, 2, 0.2), 0.24 * Math.cos(a * RAD), 0.22 * Math.sin(a * RAD), 0.13), [B.batu, B.batu2][i % 2]);
  }
  rumput(A, [[0.45, -0.25], [-0.42, 0.2], [0.2, 0.42]], 0.2);
  return A.selesai();
}

/* ================================================================== daftar aset */
export const KAMP_PERANG = {
  'tenda-komando': tendaKomando,
  'tenda-prajurit': tendaPrajurit,
  'tenda-bundar-kuno': tendaBundarKuno,
  'jaring-kamuflase': jaringKamuflase,
  'tandu-lapangan': tanduLapangan,
  'ranjang-lapangan': ranjangLapangan,
  'dapur-lapangan': dapurLapangan,
  'api-unggun-kamp': apiUnggun,
  'meja-peta-lapangan': mejaPeta,
  'radio-lapangan': radioLapangan,
  'tumpukan-ransum': tumpukanRansum,
  'jemuran-seragam': jemuranSeragam,
  'kursi-lipat-lapangan': kursiLipatLapangan,
  'pos-medis-perlengkapan': posMedis,
  'lampu-sorot-lapangan': lampuSorot,
  'tembok-roboh-bata': tembokRobohBata,
  'rumah-hancur-eropa': rumahHancurEropa,
  'rumah-kampung-terbakar': rumahKampungTerbakar,
  'puing-tumpuk': puingTumpuk,
  'pohon-hangus': pohonHangus,
  'tunggul-pecah': tunggulPecah,
  'pagar-kayu-rusak': pagarKayuRusak,
  'jembatan-kayu-darurat': jembatanKayuDarurat,
  'jembatan-hancur': jembatanHancur,
  'benteng-pagar-kayu': bentengPagarKayu,
  'gerbang-benteng-kayu': gerbangBentengKayu,
  'menara-bambu': menaraBambu,
  'gardu-ronda': garduRonda,
  'rintangan-bambu-runcing': rintanganBambuRuncing,
  'benteng-batu-kolonial': bentengBatuKolonial,
  'gerobak-perbekalan': gerobakPerbekalan,
  'panji-polos': panjiPolos,
};

if (import.meta.url === `file://${process.argv[1]}`) {
  fs.mkdirSync(OUT, { recursive: true });
  const mau = process.argv.slice(2);
  let n = 0;
  for (const [kunci, buat] of Object.entries(KAMP_PERANG)) {
    if (mau.length && !mau.includes(kunci)) continue;
    const kepala = `# Kit kamp & medan perang YT-Perang — "${kunci}" (dibuat oleh tools/forma/kit-kamp-perang.mjs; edit generatornya, bukan file ini)\n`;
    fs.writeFileSync(`${OUT}/${kunci}.forma`, kepala + buat().join('\n') + '\n');
    n += 1;
  }
  console.log('✔', n, 'aset →', OUT);
}
