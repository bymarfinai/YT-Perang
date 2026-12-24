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
//   meja-peta-lapangan : r_lampu  nyala (kaca lentera)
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
//   menara-bambu : r_kentongan  ayun sumbu x di (-0,62, -0,9, 5,3)
//   gardu-ronda : r_kentongan  ayun sumbu x di (0,62, -1,12, 2,35)
//   gerobak-perbekalan : r_fl, r_fr  gelinding sumbu x di (∓0,8, -1,05, 0,45); r_rl, r_rr di (∓0,8, 1,05, 0,58);
//                    r_rem  tuas, sumbu x di (0,8, 0,3, 0,72)
//   panji-polos : r_panji  ayun sumbu x di (0, -0,62, 4,2), ±15°
//
// BENDA BERUANG = DUA BERKAS dengan titik asal sama: `<kunci>` (luar, berongga) dan `<kunci>-dalam` (isi).
//   Part pembuka di berkas luar, disembunyikan saat kamera melihat ke dalam (daftar per benda: BUKA):
//     r_bukaa  penutup atas (atap, terpal, jaring): semua tenda, gardu, menara, gerbang, jaring, gerobak, kedua rumah
//     r_bukab  dinding: rumah-hancur-eropa dan rumah-kampung-terbakar (depan), benteng-batu-kolonial (belakang)
//   Part nyala / gerak di berkas -dalam:
//     r_lampu  nyala: semua -dalam kecuali tembok-roboh-bata dan gerobak (di gerobak bernama r_lampudalam)
//     r_api    nyala: tenda-komando (tungku), gerbang-benteng-kayu (obor), benteng-batu-kolonial (keranjang api)
//     r_bara   nyala: rumah-kampung-terbakar (tungku tanah)
//     r_lonceng  gerbang-benteng-kayu, ayun sumbu x di (-0,72, -0,2, 4,93)
//     r_meriam   benteng-batu-kolonial, angguk sumbu x di (0, -0,19, 1,26), aman ±3°
//   TITIK[kunci]: tempat duduk/berdiri tokoh dan kamera dalam, sudah dalam koordinat ENGINE. `rebah` = posisi tidur (tenda).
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
  kacaBening: M('clearglass', '#cfe0e4', 0.1),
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
  // hemat: bentuk yang persis sama (kursi, kaki meja, cangkir) digabung jadi satu cetakan bersalinan
  constructor(benih, hemat = false) {
    this.hemat = hemat;
    this.tunda = new Map();
    this.baris = [];
    this.nomor = 0;
    this.acak = acakBenih(benih);
    this.akhiran = '';
    this.awalan = ''; // 'r_<id>_' selagi mengisi satu part
    this.kerangka = []; // kerangka lokal aktif, dari dalam ke luar
    this.antreanBambu = [];
  }
  antara(a, b) {
    return a + (b - a) * this.acak();
  }
  pilih(a) {
    return a[Math.floor(this.acak() * a.length) % a.length];
  }
  // semua yang dibuat di dalam isi() masuk satu part: node r_<id>_*
  bagian(id, isi) {
    const lama = this.awalan;
    this.awalan = `r_${id}_`;
    isi();
    this.awalan = lama;
  }
  tambah(nama, bentuk, bahan) {
    this.nomor += 1;
    const baris = `${this.awalan}${nama}_${this.nomor} = ${bentuk}${this.akhiran} | ${bahan}`;
    if (!this.hemat) {
      this.baris.push(baris);
      return;
    }
    // pisahkan ekor rot/move dari bentuk dasarnya, lalu kumpulkan per bentuk dasar
    let dasar = bentuk + this.akhiran;
    let m = matriksPutar(0, 0, 0);
    let g = [0, 0, 0];
    for (let e; (e = dasar.match(/ \| (rot|move)\(([^()]*)\)$/)); dasar = dasar.slice(0, e.index)) {
      const v = e[2].split(',').map(Number);
      if (e[1] === 'move') g = kaliTitik(m, v).map((q, i) => q + g[i]);
      else m = kaliMatriks(m, matriksPutar(...v));
    }
    // balok dan silinder polos: satu cetakan satuan yang diskalakan
    let skala = [1, 1, 1];
    const b = dasar.match(/^box\(([^()]*)\)$/);
    const c = dasar.match(/^cyl\(([\d.]+),([\d.]+),segs=(\d+),axis=([xyz])\)$/);
    if (b) {
      skala = b[1].split(',').map(Number);
      dasar = 'box(1,1,1)';
    } else if (c) {
      const [r, L] = [+c[1], +c[2]];
      skala = ['x', 'y', 'z'].map((s) => (s === c[4] ? L : r));
      dasar = `cyl(1,1,segs=${Math.max(8, Math.round(c[3] / 4) * 4)},axis=${c[4]})`;
    }
    const [awalan] = (this.awalan + nama).match(/^r_[a-z0-9]+_/) || [''];
    const kunci = `${awalan}|${dasar}|${bahan}`;
    if (!this.tunda.has(kunci)) this.tunda.set(kunci, { awalan, nama: (this.awalan + nama).slice(awalan.length), dasar, bahan, baris: [], letak: [] });
    const t = this.tunda.get(kunci);
    t.baris.push(baris);
    t.letak.push([...g, ...sudutMatriks(m), ...skala]);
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
    const e = nama.match(/^(r_[a-z0-9]+_)(.+)$/);
    if (e) {
      const lama = this.awalan;
      this.awalan = e[1];
      this.salin(e[2], bentuk, bahan, letak);
      this.awalan = lama;
      return;
    }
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
      // nama node salinan di GLB mengikuti nama cetakannya, jadi awalan part ditaruh di sini juga
      this.baris.push(`_${this.awalan}m${n} = ${bentuk} | ${bahan}`);
      const at = daftar(potong.map((l) => l.slice(0, 3)));
      const rot = daftar(potong.map((l) => [l[3] ?? 0, l[4] ?? 0, l[5] ?? 0]));
      const skala = daftar(potong.map((l) => [l[6] ?? 1, l[7] ?? 1, l[8] ?? 1]));
      this.baris.push(`${this.awalan}${nama}_${n} = inst(_${this.awalan}m${n}, at=${at}, rot=${rot}, scale=${skala})`);
    }
  }
  // batang bambu beruas dari a ke b; dikumpulkan lalu ditulis sebagai salinan di selesai()
  bambu(a, b, r = 0.04, bahan = B.bambu, runcing = false) {
    if (this.akhiran) throw new Error('bambu() tidak bisa di dalam dalam()');
    this.antreanBambu.push({ a, b, r, bahan, runcing, awalan: this.awalan });
  }
  ikatan(p, r = 0.055, sumbu = 'z', bahan = B.taliTua) {
    const rot = sumbu === 'x' ? [0, 90, 0] : sumbu === 'y' ? [90, 0, 0] : [0, 0, 0];
    this.antreanIkat ??= [];
    this.antreanIkat.push([`${this.awalan}|${bahan}`, [...p, ...rot, r / 0.055, r / 0.055, 1]]);
  }
  selesai() {
    const kelas = [0.8, 1.6, 2.6, 4, 6];
    const kelompok = new Map();
    for (const { a, b, r, bahan, runcing, awalan } of this.antreanBambu) {
      const L = jarak(a, b);
      const K = kelas.reduce((x, y) => (Math.abs(Math.log(y / L)) < Math.abs(Math.log(x / L)) ? y : x));
      const kunci = `${awalan}|${K}|${runcing ? 1 : 0}|${bahan}`;
      if (!kelompok.has(kunci)) kelompok.set(kunci, []);
      kelompok.get(kunci).push([...a, ...arahZ(a, b), r / 0.05, r / 0.05, L / K]);
    }
    this.antreanBambu = [];
    for (const [kunci, letak] of kelompok) {
      const [awalan, K, runcing, bahan] = kunci.split('|');
      this.awalan = awalan;
      this.salin('bambu', bentukBambu(+K, +runcing), bahan, letak);
    }
    const perBahan = new Map();
    for (const [bahan, l] of this.antreanIkat || []) {
      if (!perBahan.has(bahan)) perBahan.set(bahan, []);
      perBahan.get(bahan).push(l);
    }
    const lilit = `${cincin(0.055, 0.013, 10, 4)} | add(${geser(cincin(0.057, 0.013, 10, 4), 0, 0, 0.022)}) | add(${geser(cincin(0.055, 0.013, 10, 4), 0, 0, -0.022)})`;
    for (const [kunci, letak] of perBahan) {
      const [awalan, bahan] = kunci.split('|');
      this.awalan = awalan;
      this.salin('ikatan', lilit, bahan, letak);
    }
    for (const t of this.tunda.values()) {
      this.awalan = t.awalan;
      if (t.baris.length > 1) this.salin(t.nama, t.dasar, t.bahan, t.letak);
      else this.baris.push(...t.baris);
    }
    this.awalan = '';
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
  // pejal, kedua ujung menguncup tertutup
  const cincinBantal = [0, 0.012, 0.045, 0.12, 0.25, 0.4, 0.6, 0.75, 0.88, 0.955, 0.988, 1].map((k) => {
    const q = Math.abs(2 * k - 1);
    const s = Math.pow(1 - q ** 6, 0.5);
    const lebar = 0.86 + 0.14 * q ** 3;
    return `(${f((k - 0.5) * L)},${daftar(barisan(0, 360, 17).slice(0, 16).map((a) => {
        const c = Math.cos(a * RAD);
        const n = Math.sin(a * RAD);
        return [-(t / 2) * Math.max(0.1, s) * n * (1 - 0.35 * Math.abs(c) ** 3), (w / 2) * lebar * Math.max(0.5, s ** 0.6) * Math.sign(c) * Math.pow(Math.abs(c), 0.7)];
      }))})`;
  });
  A.dalam([x, y, z], rot, () => A.tambah('bantal', `loft([${cincinBantal.join(',')}],segs=16) | rot(0,90,0)`, bahan));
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
  A.tambah('r_bukaa_atap', kain((u, v) => {
    const y = campur(-D / 2 - 0.12, D / 2 + 0.12, u);
    const x = campur(-W / 2 - 0.22, W / 2 + 0.22, v);
    return [x, y, atap(x, y) + 0.02];
  }, 25, 19, 0.02), B.kanvas);
  // rumbai tepi atap berombak
  for (const s of [-1, 1])
    A.tambah('r_bukaa_rumbai', kain((u, v) => {
      const y = campur(-D / 2 - 0.12, D / 2 + 0.12, u);
      const x = s * (W / 2 + 0.22);
      const lekuk = 0.16 + 0.05 * Math.abs(Math.sin(u * Math.PI * 9));
      return [x + s * (0.02 * v + 0.018 * Math.sin(u * 40) * v), y, atap(x, y) + 0.02 - v * lekuk];
    }, 46, 3, 0.014), B.kanvasTua);
  // tali penguat jahitan di atas atap
  for (const y of [-D / 2, -D / 4, 0, D / 4, D / 2])
    A.tambah('r_bukaa_jahitan', pipa(barisan(-W / 2 - 0.2, W / 2 + 0.2, 15).map((x) => [x, y, atap(x, y) + 0.034]), 0.014, 5), B.kanvasTua);
  A.tambah('r_bukaa_bubungan', pipa(barisan(-D / 2 - 0.12, D / 2 + 0.12, 17).map((y) => [0, y, atap(0, y) + 0.03]), 0.03, 6), B.kanvasTua);
  // dinding samping berlipat, dengan jendela kain tergulung
  const lipat = (t, v) => (1 - v) * (0.045 * Math.sin(t * 17) + 0.03 * Math.sin(t * 7 + 1)) + 0.02 * Math.sin(t * 17) * v;
  for (const s of [-1, 1]) {
    A.tambah('dinding_samping', kain((u, v) => {
      const y = campur(-D / 2, D / 2, u);
      return [s * (W / 2 + 0.05 * (1 - v)) + lipat(y * 1.7, v), y, v * (atap(W / 2, y) + 0.0)];
    }, 53, 4, 0.016) + [-1.35, 1.35].map((y) => ` | cut(${geser(kotak(0.5, 0.8, 0.5), (s * W) / 2, y, 1.12)})`).join(''), B.kanvas);
    for (const y of [-1.35, 1.35]) {
      const xx = s * (W / 2 + 0.085);
      A.tambah('jendela_kasa', geser(kotak(0.008, 0.82, 0.52), xx, y, 1.12), B.kacaBening);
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
    A.tambah('r_bukaa_pucuk_tiang', geser(bubut([[0, 0], [0.07, 0], [0.07, 0.03], [0.03, 0.05], [0.055, 0.1], [0.03, 0.15], [0, 0.18]], 12), 0, y, Hb + 0.18), B.kayuTua);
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
  A.tambah('r_bukaa_cincin_cerobong', geser(putar(bubut([[0, 0], [0.24, 0], [0.24, 0.02], [0.12, 0.05], [0, 0.05]], 18), 0, 27, 0), 1.15, 1.55, zc + 0.02), B.seng);
  A.tambah('r_bukaa_cerobong', geser(silinder(0.075, 1.12, 14), 1.15, 1.58, 2.7), B.besiTua);
  A.tambah('r_bukaa_topi_cerobong', geser(bubut([[0, 0.02], [0.14, 0], [0.14, 0.02], [0, 0.12]], 14), 1.15, 1.55, 3.29), B.besiTua);
  for (const a of [0, 120, 240]) A.tambah('r_bukaa_kaki_topi', geser(kotak(0.012, 0.012, 0.1), 1.15 + 0.07 * Math.cos(a * RAD), 1.55 + 0.07 * Math.sin(a * RAD), 3.26), B.besi);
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
    A.tambah('r_bukaa_kain_atap', kain((u, v) => {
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
      A.tambah('r_bukaa_jahitan', pipa(barisan(0.03, 0.97, 11).map((v) => [s * (v * (W / 2) + 0.012), y, tinggi(v, y) + 0.022]), 0.009, 4), B.kanvasTua);
    // daun pintu dilipat ke luar
    A.tambah('r_bukaa_daun_pintu', kain((u, v) => {
      const zAtas = H - 0.22;
      const z = campur(0.02, zAtas, v);
      const tepi = (W / 2) * (1 - z / H);
      const lebar = tepi * 0.92;
      return [s * (tepi + 0.02 - u * lebar * 0.28 - 0.0), -D / 2 - 0.02 - Math.sin(u * Math.PI * 0.62) * lebar * 0.75, z];
    }, 11, 9, 0.007), B.kanvasTua);
    A.tambah('r_bukaa_ikat_daun', pipa([[s * 0.42, -D / 2 - 0.02, 0.62], [s * 0.36, -D / 2 - 0.2, 0.55], [s * 0.4, -D / 2 - 0.27, 0.44]], 0.01, 5), B.tali);
  }
  // sambungan dua lembar di bubungan: pita + kancing
  A.tambah('r_bukaa_pita_bubungan', pipa(barisan(-D / 2 - 0.02, D / 2 + 0.02, 15).map((y) => [0, y, tinggi(0, y) + 0.012]), 0.022, 6), B.kanvasTua);
  for (const y of barisan(-D / 2 + 0.15, D / 2 - 0.15, 9))
    for (const s of [-1, 1]) A.tambah('r_bukaa_kancing', geser(putar(silinder(0.017, 0.014, 8), 0, s * 53, 0), s * 0.075, y, tinggi(0.086, y) + 0.018), B.kayuTua);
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
  // dinding tegak rendah + kerucut atap terpisah (kerucut = bagian yang bisa dibuka)
  const lembar = (nama, t2) => A.tambah(nama, kain((u, v) => {
    const z = t2[Math.round(u * (t2.length - 1))];
    const g = celah(z);
    return titik(z, campur(-90 + g, 270 - g, v));
  }, t2.length, 91, 0.01), B.kanvasPutih);
  lembar('dinding', tingkat.slice(0, 3));
  lembar('r_bukaa_kain', tingkat.slice(2));
  // jahitan panel
  for (let i = 0; i < N; i++) {
    const a = -90 + (i + 0.5) * (360 / N) - 180 / N;
    if (i === 0) continue;
    A.tambah('jahitan', pipa(tingkat.slice(0, 3).map((z) => titik(z, a, 0.012)), 0.009, 4), B.kanvasPutih2);
    A.tambah('r_bukaa_jahitan', pipa(tingkat.slice(2).map((z) => titik(z, a, 0.012)), 0.009, 4), B.kanvasPutih2);
  }
  A.tambah('r_bukaa_jahitan', pipa(tingkat.filter((z) => z > 2).map((z) => titik(z, -90, 0.0)), 0.045, 6), B.kanvasPutih2);
  // pita sambungan dinding-atap bergelombang
  A.tambah('rumbai', kain((u, v) => {
    const a = campur(-90 + 17, 270 - 17, u);
    const p = titik(Hd + 0.05, a, 0.05 + 0.03 * v);
    p[2] = Hd + 0.07 - v * (0.12 + 0.06 * Math.abs(Math.sin((a * N * RAD) / 2)));
    return p;
  }, 91, 3, 0.012), B.kanvasPutih2);
  // daun pintu disingkap ke luar
  for (const s of [-1, 1])
    A.tambah('r_bukaa_daun_pintu', kain((u, v) => {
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
  A.tambah('r_bukaa_tudung', geser(bubut([[0.05, 0.36], [0.075, 0.34], [0.13, 0.2], [0.27, 0], [0.24, -0.02], [0.05, 0.28]], 18), 0, 0, H - 0.27), B.kulit);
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
  for (const x of barisan(-W / 2, W / 2, 18)) A.tambah('r_bukaa_tali_jaring', pipa(barisan(-D / 2, D / 2, 17).map((y) => p(x + 0.05 * Math.sin(y * 3), y)), 0.012, 3), B.taliTua);
  for (const y of barisan(-D / 2, D / 2, 16)) A.tambah('r_bukaa_tali_jaring', pipa(barisan(-W / 2, W / 2, 19).map((x) => p(x, y + 0.05 * Math.sin(x * 3))), 0.012, 3), B.taliTua);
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
    A.salin('r_bukaa_daun', daun(40 + k), b, letak);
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
  // tinggi permukaan mengikuti tepi yang berombak, untuk menaruh puing di atasnya
  return (px, py) => {
    const [u, v] = [(px - x) / rx, (py - y) / ry];
    const i = ((Math.atan2(v, u) / RAD + 360) % 360) / (360 / seg);
    const e = campur(tepi[Math.floor(i) % seg], tepi[(Math.floor(i) + 1) % seg], i % 1) - 1;
    const r = Math.hypot(u, v);
    const k = Math.abs(e) < 1e-4 ? r : (Math.sqrt(Math.max(0, 1 + 4 * e * r)) - 1) / (2 * e);
    return k >= 1 ? 0 : t * Math.pow(1 - k * k, 1.25);
  };
}
const BATA = [0.225, 0.107, 0.066];
// bata utuh, bata patah, dan bongkahan yang berserak; tinggi(x, y) = permukaan alas
// geser titik keluar dari tempat orang berdiri (pusat = [[x, y], …]) supaya kaki tidak menembus puing
const jauhi = (titik, pusat, r = 0.42) => titik.map(([x, y, ...sisa]) => { for (const [a, b] of pusat) { const dx = x - a, dy = y - b, d = Math.hypot(dx, dy) || 1e-6; if (d < r) { x = a + (dx / d) * r; y = b + (dy / d) * r; } } return [x, y, ...sisa]; });
const PIJAK_RUMAH = [[-2.4, -1.2], [-0.85, -2.0], [-2.75, -0.45], [-0.78, 0.68]];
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
  // dinding depan (part yang bisa dibuka)
  A.awalan = 'r_bukab_';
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
  A.awalan = '';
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
  A.tambah('r_bukab_pita', papanPatah([-W / 2 - 0.06, -D / 2 - 0.03, L2 + 0.02], [0.7, -D / 2 - 0.03, L2 + 0.02], 0.16, 0.2, A.acak), B.batu3);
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
    if (x > -1.6 && x < 0.2) A.tambah('gelagar', geser(kotak(0.13, 4.62, 0.2), x, -0.62, L2 - 0.18), B.kayuTua); // berhenti di lubang tangga
    else if (penuh) A.tambah('gelagar', geser(kotak(0.13, D - 0.55, 0.2), x, 0, L2 - 0.18), B.kayuTua);
    else A.tambah('gelagar', papanPatah([x, ya, L2 - 0.18], [x + A.antara(-0.1, 0.15), ya - A.antara(1.6, 3.4), L2 - 0.18 - A.antara(0.1, 0.9)], 0.13, 0.2, A.acak), B.kayuTua);
  }
  for (let i = 0; i < 20; i++) {
    const y = -D / 2 + 0.55 + i * 0.28;
    const tangga = y > 1.72; // lubang tangga di sepanjang dinding belakang
    const ujung = tangga ? -1.45 + A.antara(-0.02, 0.02) : 0.55 + 0.7 * Math.sin(i * 0.7 + 1) + A.antara(-0.5, 0.35) + (i > 13 ? 0.8 : 0);
    A.tambah('papan_lantai', papanPatah([-W / 2 + t, y, L2 - 0.055], [ujung, y, L2 - 0.055 - (i % 4 === 1 ? 0.05 : 0)], 0.265, 0.045, A.acak), i % 3 ? B.papan2 : B.kayuAbu2);
  }
  A.tambah('balok_lubang', geser(kotak(1.9, 0.12, 0.2), -0.52, 1.74, L2 - 0.17), B.kayuTua);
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
  A.tambah('r_bukaa_bubungan', papanPatah([-W / 2 - 0.15, 0, Hb - 0.12], [xKanan + 0.35, 0, Hb - 0.12], 0.14, 0.2, A.acak), B.kayuTua);
  for (const s of [-1, 1]) {
    A.tambah(s < 0 ? 'r_bukab_balok_tepi' : 'balok_tepi', papanPatah([-W / 2 + 0.05, s * (D / 2 - 0.2), E + 0.05], [s < 0 ? -1.3 : 0.2, s * (D / 2 - 0.2), E + 0.05], 0.16, 0.14, A.acak), B.kayuTua);
    for (let i = 0; i < 7; i++) {
      const x = -W / 2 + 0.02 + i * 0.7;
      const kaki = [x, s * (D / 2 + 0.35), E - 0.02 - 0.3];
      const pucuk = [x, s * 0.04, Hb - 0.16];
      const patah = i > 5 || (i === 5 && s < 0);
      if (patah) A.tambah('r_bukaa_kasau', papanPatah(pucuk, campur3(pucuk, kaki, 0.45 + 0.2 * (i % 2)), 0.09, 0.13, A.acak), B.kayuTua);
      else A.tambah('r_bukaa_kasau', balok(kaki, pucuk, 0.09, 0.13), B.kayuTua);
    }
    // kerangka lereng: titik lokal (x, jarak dari bubungan)
    const diLereng = (x, d, naik) => [x, s * (d * Math.cos(mir * RAD)), Hb - 0.08 - d * Math.sin(mir * RAD) + naik];
    for (let i = 1; i < 12; i++) {
      const d = i * 0.36;
      const xu = xKanan - 0.2 + 0.5 * Math.sin(i * 1.9 + s) - (d > 3.2 && s < 0 ? 1.0 : 0);
      A.tambah('r_bukaa_reng', `${pelat(poligonPatah(xu + W / 2 + 0.2, 0.05, A.acak), -0.018, 0.018)} | rot${P(-s * mir, 0, 0)} | move${P(...diLereng(-W / 2 - 0.2, d, 0.075))}`, B.kayuAbu2);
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
    [B.genteng, B.genteng2, B.genteng3].forEach((b, k) => A.salin('r_bukaa_genteng', bentukGenteng(0.26, 0.37), b, letak[k]));
  }
  for (let i = 0; i < 13; i++) {
    const x = -W / 2 - 0.05 + i * 0.32;
    if (x > 0) break;
    A.tambah('r_bukaa_kerpus', geser(`${silinder(0.13, 0.35, 12, 'x')} | intersect(${geser(kotak(0.5, 0.4, 0.2), 0, 0, 0.1)})`, x, 0, Hb + 0.0), i % 2 ? B.genteng : B.genteng2);
  }
  // daun jendela luar: satu lepas engsel
  const daunJendela = (x, y, z, miring, rz) => A.dalam([x, y, z], [0, miring, rz], () => {
    A.tambah('daun_jendela', kotak(0.52, 0.045, 1.4, 0.005), M('paint', '#4d5f55', 0.7));
    for (let i = 0; i < 8; i++) A.tambah('daun_kisi', geser(putar(kotak(0.42, 0.03, 0.09), 24, 0, 0), 0, -0.025, -0.52 + i * 0.15), M('paint', '#5d7064', 0.7));
  });
  A.awalan = 'r_bukab_';
  daunJendela(-3.58, -D / 2 - 0.04, 4.6, 0, 0);
  daunJendela(-1.92, -D / 2 - 0.05, 4.42, 13, 0);
  daunJendela(-3.6, -D / 2 - 0.04, 1.68, 0, 0);
  A.awalan = '';
  // puing: gundukan besar di kanan, meluber ke depan
  const g1 = gundukan(A, 2.2, -0.9, 2.5, 2.9, 1.15, B.puing, 30, 8);
  const g2 = gundukan(A, 3.6, -3.2, 1.5, 1.2, 0.55, B.puing);
  const g3 = gundukan(A, 3.9, 2.4, 1.1, 1.3, 0.5, B.puing);
  const z = (x, y) => Math.max(g1(x, y), g2(x, y), g3(x, y));
  serakBata(A, [...titikAcak(A, 175, 2.2, -1.2, 2.5, 2.9), ...titikAcak(A, 60, 3.4, -3.4, 1.6, 1.0), ...titikAcak(A, 40, 3.9, 2.4, 1.1, 1.3), ...jauhi(titikAcak(A, 26, -1.5, -0.4, 1.8, 2.0), PIJAK_RUMAH)], (x, y) => Math.max(z(x, y), Math.abs(x) < W / 2 - t && Math.abs(y) < D / 2 - t ? 0.12 : 0));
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
  for (const [b, l] of kumpul) A.salin('r_bukab_bilah', kotak(1, 1, 1), b, l); // dinding depan bisa dibuka
  kumpul.clear();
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
  A.bagian('bukab', () => {
    kusen(-1.75, -2.12, 1.35, 0.95, 0.85, 0);
    kusen(0, -2.12, zl, 1.0, 2.4 - zl, 0);
  });
  kusen(-1.2, 2.12, 1.35, 0.95, 0.8, 180);
  kusen(-2.72, 0, 1.35, 1.0, 0.8, -90);
  A.dalam([-0.48, -2.16, zl + 0.03], [0, 0, -68], () => {
    for (let k = 0; k < 5; k++) A.tambah('r_bukab_daun_pintu', geser(kotak(0.175, 0.035, 1.82), 0.1 + k * 0.185, 0, 0.93), k > 3 ? B.arangAbu : k % 2 ? B.papan : B.papan2);
    for (const zz of [0.3, 1.5]) A.tambah('r_bukab_daun_pintu_palang', geser(kotak(0.9, 0.03, 0.1), 0.46, -0.03, zz), B.kayuTua);
  });
  // tangga depan
  for (let i = 0; i < 2; i++) A.tambah('anak_tangga', geser(kotak(1.15, 0.28, 0.05, 0.006), 0, -2.75 + i * 0.26, 0.17 + i * 0.17), B.papan2);
  for (const s of [-1, 1]) A.tambah('ibu_tangga', balok([s * 0.55, -2.95, 0.02], [s * 0.55, -2.2, zl], 0.05, 0.16), B.kayuTua);
  // rangka atap
  const mir = Math.atan2(Hz - Ez, 2.2) / RAD;
  const dLereng = (x, d, s, naik = 0) => [x, s * d * Math.cos(mir * RAD), Hz - d * Math.sin(mir * RAD) + naik];
  A.bagian('bukaa', () => A.bambu([-3.3, 0, Hz - 0.05], [0.9, 0, Hz - 0.05], 0.055, B.bambuTua));
  A.tambah('r_bukaa_bubungan_hangus', dahan([[0.8, 0, Hz - 0.05], [1.5, 0, Hz - 0.09], [2.1, 0.02, Hz - 0.2], [2.5, 0, Hz - 0.36]], 0.06, [1, 0.9, 0.7, 0.3], A.acak, 8, 0.2), B.arang);
  for (const s of [-1, 1]) {
    A.bambu([-3.25, s * 2.1, Ez], [batas + 0.4, s * 2.1, Ez], 0.055, B.bambuTua);
    A.tambah('blandar_hangus', dahan([[batas + 0.3, s * 2.1, Ez], [1.4, s * 2.1, Ez - 0.03], [s > 0 ? 2.8 : 2.0, s * 2.12, Ez - (s > 0 ? 0.25 : 0.4)]], 0.06, [1, 0.85, 0.4], A.acak, 8, 0.2), B.arang);
    for (let i = 0; i < 10; i++) {
      const x = -3.1 + i * 0.62;
      if (x < batas) A.bagian('bukaa', () => A.bambu(dLereng(x, 2.95, s, -0.04), dLereng(x, 0.02, s, -0.04), 0.036, B.bambuTua));
      else {
        const p = dLereng(x, 0.05, s, -0.04);
        const q = dLereng(x + A.antara(-0.1, 0.1), A.antara(1.5, 2.9), s, -0.06 - A.antara(0, 0.15));
        if (i !== 8 || s > 0) A.tambah('r_bukaa_kasau_hangus', dahan([p, campur3(p, q, 0.5), q], 0.045, [1, 0.8, 0.35], A.acak, 7, 0.2), B.arang);
      }
    }
    // rumbia berlapis: tiap lapis lembar bertepi bawah compang
    for (let r = 0; r < 7; r++) {
      const d0 = 2.42 - r * 0.4;
      const akhir = batas + 0.35 * Math.sin(r * 1.7 + s) + 0.1;
      const lembar = (x0, x1, bahan, n) => {
        const compang = barisan(0, 1, n).map(() => A.antara(0, 0.14));
        const gelombang = A.antara(0, 6);
        A.tambah('r_bukaa_rumbia', kain((u, v) => {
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
  A.tambah('r_bukaa_rumbia_bubungan', kain((u, v) => { const a = (v - 0.5) * 2; const x = campur(-3.46, batas + 0.15, u); return [x, a * 0.42, Hz + 0.2 - Math.abs(a) ** 1.5 * 0.3 + 0.015 * Math.sin(u * 40)]; }, 34, 9, 0.05), B.rumbia3);
  for (const x of [-3.0, -2.1, -1.2, -0.3]) A.bagian('bukaa', () => A.bambu([x - 0.1, -0.5, Hz - 0.05], [x + 0.12, 0.28, Hz + 0.42], 0.025, B.bambuTua));
  for (const x of [-3.0, -2.1, -1.2, -0.3]) A.bagian('bukaa', () => A.bambu([x + 0.1, 0.5, Hz - 0.05], [x - 0.12, -0.28, Hz + 0.42], 0.025, B.bambuTua));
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
  pelatBeton(A, [1.25, 0.95, 0.52], [-26, 20, 40], 0.7, 0.55, 0.15);
  pelatBeton(A, [0.55, -1.15, 0.5], [34, 8, 12], 0.62, 0.5, 0.14, B.beton2);
  // potongan dinding bata yang masih menyatu di lereng kanan belakang
  A.dalam([1.72, 0.5, 0.42], [-24, 30, 62], () => {
    for (let i = 0; i < 6; i++) for (let k = 0; k < 4 - (i > 3 ? 2 : 0); k++) A.tambah('bata_dinding', geser(kotak(...BATA, 0.006), (k - 1.5) * 0.235 + (i % 2) * 0.117, 0, (i - 2.5) * 0.076), [B.bata, B.bata2, B.bata3][(i * 2 + k) % 3]);
    A.tambah('adukan', geser(kotak(0.8, 0.094, 0.42), -0.02, 0, 0.0), B.plester2);
  });
  // kolom beton patah menonjol dengan empat tulangan
  A.dalam([-0.1, 0.25, 1.2], [18, 34, 25], () => {
    A.tambah('kolom', `${kotak(0.32, 0.32, 1.25, 0.015)} | cut(${geser(putar(kotak(0.6, 0.6, 0.4), 22, -18, 0), 0, 0, 0.78)})`, B.beton);
    for (const [x, y] of [[-0.1, -0.1], [0.1, -0.1], [-0.1, 0.1], [0.1, 0.1]]) A.tambah('tulangan', pipa(lengkung([[x, y, 0.3], [x, y, 0.65], [x * 1.6 + 0.04, y * 1.4, 0.85], [x * 3 + 0.08, y * 2.4, 0.98 + x]], 3), 0.015, 6), B.karat);
    for (const z of [0.6, 0.68]) A.tambah('sengkang', geser(`${gelang(0.13, 0.15, 0.014, 4)} | rot(0,0,45)`, 0, 0, z), B.karat);
  });
  // balok kayu dan papan
  for (const [a, b, w] of [[[-1.9, -1.2, 0.08], [0.3, 0.3, 1.55], 0.15], [[2.0, 0.9, 0.12], [0.0, -0.3, 1.45], 0.13], [[-1.2, 1.5, 0.1], [-0.2, -0.4, 1.35], 0.12], [[1.0, -1.65, 0.08], [0.55, 0.35, 1.3], 0.12], [[1.5, 1.55, 0.08], [0.35, 0.25, 1.25], 0.12]])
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
  serakBata(A, titikAcak(A, 230, 0, 0, 2.2, 1.8), g);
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
  A.awalan = 'r_bukaa_';
  atapRumbia(A, { x: 2.15, tengahY: 0.87, setengah: 1.45, zTeritis: 4.95, zPuncak: 6.0, lapis: 5 });
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) A.tambah('kasau', batang([-1.9 + i * 0.76, 0.87 + s * 1.38, 4.92], [-1.9 + i * 0.76, 0.87, 5.93], 0.035, 0.033, 7), B.kulitKayu2);
  A.tambah('nok', batang([-2.05, 0.87, 5.9], [2.05, 0.87, 5.9], 0.06, 0.06, 9), B.kulitKayu);
  for (const s of [-1, 1]) A.tambah('tiang_nok', batang([s * 1.7, 0.87, 5.0], [s * 1.7, 0.87, 5.9], 0.055, 0.05, 8), B.kulitKayu);
  A.awalan = '';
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
  for (const s of [-1, 1]) {
    A.bambu([-1.35, s * 0.95, za], [1.35, s * 0.95, za], 0.05, B.bambuTua);
    A.bambu([s * 0.95, -1.02, za - 0.1], [s * 0.95, 1.02, za - 0.1], 0.045, B.bambuTua);
  }
  // rangka atap + rumbia: part yang bisa dibuka
  A.awalan = 'r_bukaa_';
  for (const s of [-1, 1]) {
    A.bambu([s * 0.95, 0, za - 0.1], [s * 0.95, 0, 6.12], 0.045, B.bambuTua);
    for (const x of [-1.3, -0.65, 0, 0.65, 1.3]) A.bambu([x, s * 1.38, 5.13], [x, 0, 6.16], 0.032, B.bambuTua);
  }
  A.bambu([-1.45, 0, 6.12], [1.45, 0, 6.12], 0.05, B.bambuTua);
  atapRumbia(A, { x: 1.55, setengah: 1.5, zTeritis: 5.05, zPuncak: 6.18, lapis: 5, n: 20 });
  A.awalan = '';
  // tangga di sisi belakang, menembus lubang panggung
  const p = [0.62, 2.0, 0.02];
  const q = [0.62, 0.72, zp + 0.85];
  for (const s of [-1, 1]) A.bambu([p[0] + s * 0.23, p[1], p[2]], [q[0] + s * 0.23, q[1], q[2]], 0.04, B.bambu);
  for (let i = 1; i < 14; i++) {
    const m = campur3(p, q, i / 15);
    A.bambu([m[0] - 0.33, m[1], m[2]], [m[0] + 0.33, m[1], m[2]], 0.026, B.bambuTua);
    if (i % 2) for (const s of [-1, 1]) A.ikatan([m[0] + s * 0.23, m[1], m[2]], 0.05, 'z');
  }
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
  A.tambah('r_bukaa_nok', geser(kotak(2.75, 0.09, 0.12), 0, 0, Hz - 0.1), B.kayuTua);
  for (const s of [-1, 1]) A.tambah('r_bukaa_tiang_nok', geser(kotak(0.09, 0.09, Hz - Ez - 0.15), s * R, 0, (Hz + Ez) / 2 - 0.02), B.kayuTua);
  const genteng = [[], [], []];
  for (const s of [-1, 1]) {
    for (let i = 0; i < 6; i++) A.tambah('r_bukaa_kasau', balok(lereng(-1.32 + i * 0.528, 0.04, s, -0.07), lereng(-1.32 + i * 0.528, 1.64, s, -0.07), 0.05, 0.065), B.kayu);
    for (let r = 0; r < 6; r++) {
      A.tambah('r_bukaa_reng', geser(putar(kotak(2.8, 0.045, 0.025), s < 0 ? mir : -mir, 0, 0), ...lereng(0, 0.1 + r * 0.275, s, -0.02)), B.kayuMuda);
      for (let c = 0; c < 12; c++) genteng[Math.floor(A.acak() * 3)].push([...lereng(-1.32 + c * 0.24, 0.02 + r * 0.275, s, 0.02 + (c % 2) * 0.007), mir + 3, 0, s < 0 ? 0 : 180]);
    }
    A.tambah('r_bukaa_papan_teritis', geser(kotak(2.85, 0.03, 0.12), ...lereng(0, 1.66, s, -0.06)), B.kayuTua);
    for (const e of [-1, 1]) A.tambah('r_bukaa_lisplang', balok(lereng(e * 1.43, 0, s, -0.02), lereng(e * 1.43, 1.68, s, -0.02), 0.03, 0.13), B.kayuTua);
  }
  genteng.forEach((l, i) => A.salin('r_bukaa_genteng', bentukGenteng(0.255, 0.33), [B.genteng, B.genteng2, B.genteng3][i], l));
  for (let i = 0; i < 9; i++) A.tambah('r_bukaa_bubungan', kain((u, v) => { const a = campur(200, -20, v) * RAD; const k = 0.105 + u * 0.014; return [-1.44 + i * 0.32 + u * 0.35, k * Math.cos(a), Hz + 0.0 + k * Math.sin(a)]; }, 2, 9, 0.016), i % 2 ? B.genteng2 : B.genteng);
  for (const e of [-1, 1]) {
    // gewel papan
    A.tambah('r_bukaa_gewel', `${pelat([[-1.02, 0], [1.02, 0], [0, 0.7]], -0.015, 0.015)} | rot(90,0,90) | move${P(e * 1.0, 0, Ez + 0.1)}`, B.papan2);
    for (const y of [-0.6, -0.3, 0, 0.3, 0.6]) A.tambah('r_bukaa_gewel_lis', geser(kotak(0.05, 0.035, 0.7 * (1 - Math.abs(y) / 1.02)), e * 1.0, y, Ez + 0.1 + 0.35 * (1 - Math.abs(y) / 1.02)), B.kayuTua);
  }
  // kentongan bambu digantung di teritis depan
  const kx = 0.62;
  const ky = -1.12;
  A.tambah('gantungan', balok([kx, -0.9, Ez + 0.02], [kx, -1.25, Ez + 0.02], 0.05, 0.06), B.kayuTua);
  A.tambah('r_kentongan_tali', pipa([[kx, ky, Ez + 0.0], [kx - 0.01, ky, 2.24], [kx, ky, 2.1]], 0.01, 6) + ` | add(${geser(putar(cincin(0.035, 0.01, 12, 4), 90, 0, 0), kx, ky, Ez + 0.02)})`, B.tali);
  A.tambah('r_kentongan_badan', `${bubut([[0, 0], [0.075, 0], [0.085, 0.02], [0.082, 0.32], [0.094, 0.34], [0.094, 0.36], [0.082, 0.38], [0.085, 0.68], [0.07, 0.72], [0, 0.73]], 18)} | cut(${geser(kotak(0.032, 0.14, 0.46, 0), 0, -0.07, 0.36)}) | move${P(kx, ky, 1.38)}`, B.bambuTua);
  A.tambah('r_kentongan_lubang', geser(kotak(0.03, 0.02, 0.455), kx, ky - 0.012, 1.74), B.hitam);
  A.tambah('pemukul', batang([R - 0.03, -R - 0.075, 1.35], [R - 0.02, -R - 0.075, 1.72], 0.018, 0.018, 8) + ` | add(${geser(bola(0.032, 0.032, 0.04, 10), R - 0.02, -R - 0.085, 1.74)})`, B.kayuMuda);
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
  // kasemat 4,7 x 1,5 m setinggi 2,41 m; dinding belakang berlengkung = part yang bisa dibuka
  const xr = 2.35;
  const zp = 2.41;
  const lengkungRuang = [[-0.85, -0.1], [0.85, -0.1], [0.85, 1.25], ...barisan(12, 168, 9).map((a) => [0.85 * Math.cos(a * RAD), 1.25 + 0.85 * Math.sin(a * RAD)]), [-0.85, 1.25]];
  const ruang = `extrude2d(${daftar(lengkungRuang)}, z0=-1.4, z1=-0.6) | rot(90,0,0)`;
  A.tambah('inti', `${profil} | cut(${geser(kotak(2 * xr, 2, zp + 0.1), 0, 0.28, (zp - 0.1) / 2)}) | cut(${geser(kotak(0.62, 2, 0.62), 0, -1.1, 1.26)})`, B.batu3);
  A.tambah('r_bukab_inti', `${geser(kotak(2 * xr - 0.004, 0.298, zp - 0.004), 0, 0.949, zp / 2)} | cut(${ruang})`, B.batu3);
  A.tambah('lantai_dasar', geser(kotak(2 * xr, 1.82, 0.02), 0, 0.19, 0.01), B.tanah);
  for (let i = 0; i < 9; i++) for (let k = 0; k < 4; k++) A.tambah('lantai_ruang', geser(putar(kotak(0.5, 0.435, 0.03, 0.006), 0, 0, A.antara(-0.8, 0.8)), -2.09 + i * 0.5225, -0.49 + k * 0.452, 0.022 + A.antara(0, 0.006)), [B.batu, B.batu2, B.batu3][(i * 2 + k * 3 + (i % 3)) % 3]);
  for (let i = 0; i < 8; i++) A.tambah('balok_langit', geser(kotak(0.13, 1.5, 0.13, 0.008), -2.06 + i * 0.589, 0.03, zp - 0.065), B.kayuTua);
  // balok batu: tiga warna, baris berselang
  let kumpul = [[], [], []];
  let kumpulBuka = [[], [], []]; // balok dinding belakang kasemat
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
    const belakang = (a, b, l) => barisBatu(a, b, z, t, (x, w) => [x, 1.1, z, 0, 0, 0, w, tebal(), t - 0.022], l);
    if (r > 5) belakang(-3, 3, []);
    else {
      belakang(-3, -xr, []);
      belakang(xr, 3, []);
      [kumpul, kumpulBuka] = [kumpulBuka, kumpul];
      belakang(-xr, xr, [[-1.08, 1.08, 0, 1.4], [-0.95, 0.95, 1.4, 2.05], [-0.55, 0.55, 2.05, 2.4]]);
      [kumpul, kumpulBuka] = [kumpulBuka, kumpul];
    }
    for (const e of [-1, 1]) barisBatu(muka(z) + 0.03, 1.07, z, t, (y, w) => [e * 3, y, z, 0, 0, 90, w, 0.03, t - 0.022], []);
  }
  // batu pelengkung ruang meriam di sisi dalam + bingkai lubang luar
  for (let i = 0; i < 11; i++) {
    const a = 8 + i * 16.4;
    kumpulBuka[i % 2 ? 1 : 0].push([0.98 * Math.cos(a * RAD), 1.1, 1.25 + 0.98 * Math.sin(a * RAD), 0, 90 - a, 0, 0.25, 0.17, 0.25]);
  }
  for (const s of [-1, 1]) {
    for (let r = 0; r < 3; r++) kumpulBuka[r % 2].push([s * 0.98, 1.1, 0.21 + r * 0.42, 0, 0, 0, 0.25 + (r % 2) * 0.08, 0.17, 0.4]);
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
  // batu menonjol di dinding dalam kasemat
  for (let i = 0; i < 30; i++) {
    const z = 0.21 + Math.floor(A.antara(0, 5.5)) * 0.4;
    const w = A.antara(0.35, 0.7);
    if (i % 3) {
      const x = A.antara(-1.95, 1.95);
      if (Math.abs(x) > 0.75) kumpul[i % 3].push([x, -0.72, z, 0, 0, 0, w, 0.05, 0.37]);
    } else kumpul[i % 2].push([(i % 2 ? -1 : 1) * xr, A.antara(-0.4, 0.5), z, 0, 0, 90, w, 0.05, 0.37]);
  }
  // balok aus: sudut tumpul tak beraturan, letak dan tebal sedikit berbeda-beda
  const balokAus = [1, 2, 3].map((n) => {
    const q = acakBenih(500 + n);
    const sudut = [[-0.5, -0.38], [-0.4, -0.5], [0.42, -0.5], [0.5, -0.36], [0.5, 0.37], [0.4, 0.5], [-0.41, 0.5], [-0.5, 0.36]].map(([x, y]) => [x * (0.95 + q() * 0.05), y * (0.94 + q() * 0.06)]);
    const lapis = (z, k) => `(${z},${daftar(sudut.map(([x, y]) => [x * k * (1 - q() * 0.03), y * k * (1 - q() * 0.04)]))})`;
    return `loft([${lapis(-0.5, 0.88)},${lapis(-0.2, 1)},${lapis(0.2, 1)},${lapis(0.5, 0.88)}]) | rot(90,0,0)`;
  });
  [[kumpul, 'balok_batu'], [kumpulBuka, 'r_bukab_balok']].forEach(([kelompok, nama]) => kelompok.forEach((l, i) => balokAus.forEach((bentuk, k) => {
    const letak = l.filter((_, n) => n % 3 === k).map(([x, y, z, rx, ry, rz, w, tb, h]) => [x, y, z, rx + A.antara(-0.9, 0.9), ry + A.antara(-0.7, 0.7), rz + A.antara(-1.2, 1.2), w * 1.015, tb < 0.07 ? tb : tb * A.antara(0.75, 1.75), h * 1.015]);
    if (letak.length) A.salin(nama, bentuk, [B.batu, B.batu2, batuMuda][i], letak);
  })));
  // lumut di kaki, rumput, batu lepas
  tanggul(A, -3, 3, -1.95, -1.38, 0.17);
  rumput(A, [[-2.6, -1.8], [-1.7, -1.9], [-0.5, -1.78], [0.8, -1.92], [1.9, -1.8], [2.7, -1.86], [-2.2, 1.24], [1.5, 1.22]], 0.3);
  for (const [x, z, s] of [[-2.1, 2.86, 0.7], [1.25, 3.3, 0.6], [2.45, 1.64, 0.55]]) rumput(A, [[x, muka(z) - 0.05, z]], 0.16 * s + 0.06, 5);
  [[-2.3, 0.2], [1.3, 0.24], [1.62, 0.14]].forEach(([x, r], i) => A.tambah('batu_lepas', geser(batuan(r, r * 0.8, r * 0.7, 300 + i, 2, 0.2), x, -1.98, r * 0.35), B.batu));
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
  A.tambah('r_bukaa_terpal', kain((u, v) => {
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
  A.tambah('r_bukaa_kerudung', kain((u, v) => {
    const a = campur(0, 180, u);
    const [x, z] = lengkungBusur(a, 0.02);
    const k = v * 0.52;
    const kerut = 1 + 0.05 * Math.sin(u * 60) * v;
    return [x * (1 - k) * kerut, 1.71 + 0.17 * Math.sin((v * Math.PI) / 2), campur(z, zb + 1.02, k) + 0.015 * Math.sin(u * 60) * v];
  }, 45, 6, 0.012), B.terpalCoklat);
  A.tambah('r_bukaa_gulungan_depan', pipa(barisan(8, 172, 17).map((a) => { const [x, z] = lengkungBusur(a, 0.03); return [x, -1.74, z]; }), 0.045, 8), B.terpalCoklat);
  for (const s of [-1, 1]) for (let i = 0; i < 8; i++) {
    const y = -1.55 + i * 0.443;
    A.tambah('r_bukaa_tali_terpal', pipa([[s * 0.795, y, zb + 0.46], [s * 0.755, y + 0.02, zb + 0.28], [s * 0.7, y + 0.04, zb + 0.14]], 0.009, 5), B.tali);
  }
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
  // bangku kusir di atas penyangga besi, sandaran, papan pijak
  for (const x of [-0.42, 0.42]) {
    A.tambah('penyangga_kusir', pipa(lengkung([[x, -1.64, zb + 0.1], [x, -1.86, zb + 0.2], [x, -2.02, zb + 0.4], [x, -2.12, zb + 0.5]], 3), 0.02, 7), B.besiTua);
    A.tambah('penyangga_pijak', balok([x, -1.64, zb - 0.02], [x, -2.52, zb + 0.06], 0.05, 0.05), B.kayuTua);
    A.tambah('sandaran_tiang', balok([x, -1.95, zb + 0.5], [x, -1.88, zb + 0.86], 0.04, 0.04), B.kayuTua);
  }
  A.tambah('bangku_kusir', geser(kotak(1.12, 0.36, 0.045, 0.01), 0, -2.12, zb + 0.527), B.kayu);
  A.tambah('jok_kusir', kain((u, v) => [campur(-0.5, 0.5, u), campur(-2.27, -1.97, v), zb + 0.55 + 0.03 * Math.sin(Math.PI * u) ** 0.4 * Math.sin(Math.PI * v) ** 0.6], 13, 7, 0.02), B.kulit);
  for (const z of [0.68, 0.82]) A.tambah('sandaran_kusir', geser(putar(kotak(1.08, 0.025, 0.09, 0.006), 11, 0, 0), 0, -1.93 + (z - 0.6) * 0.19, zb + z), B.kayu);
  A.tambah('papan_pijak', geser(putar(kotak(1.14, 0.42, 0.035, 0.006), -14, 0, 0), 0, -2.5, zb + 0.13), B.papan2);
  // tuas rem + sepatu rem di roda belakang kanan: diputar di sumbu x
  A.bagian('rem', () => {
    A.tambah('tuas', balok([0.86, 0.3, 0.72], [0.88, 0.2, 1.5], 0.03, 0.045), B.kayu);
    A.tambah('genggam', geser(silinder(0.022, 0.14, 10), 0.881, 0.195, 1.55), B.kulit);
    A.tambah('poros', geser(silinder(0.028, 0.2, 12, 'x'), 0.8, 0.3, 0.72), B.besiTua);
    A.tambah('sepatu', geser(kotak(0.1, 0.07, 0.2, 0.012), 0.8, 0.43, 0.66), B.kayuTua);
    A.tambah('batang', batang([0.8, 0.3, 0.7], [0.8, 0.41, 0.66], 0.018, 0.018, 8), B.besi);
  });
  A.tambah('dudukan_rem', geser(kotak(0.16, 0.12, 0.14, 0.01), 0.68, 0.3, 0.76), B.besiTua);
  // kotak alat di sisi kanan depan, lentera di tiang bangku kiri
  A.tambah('kotak_alat', geser(kotak(0.2, 0.46, 0.22, 0.01), 0.86, -0.3, 0.68), B.kayu);
  A.tambah('kotak_alat_tutup', geser(kotak(0.23, 0.49, 0.03, 0.008), 0.86, -0.3, 0.805), B.kayuTua);
  for (const y of [-0.42, -0.18]) A.tambah('kotak_alat_besi', geser(kotak(0.215, 0.03, 0.235), 0.86, y, 0.68), B.besiTua);
  A.tambah('kotak_alat_gantung', geser(kotak(0.3, 0.3, 0.04), 0.68, -0.3, 0.8), B.kayuTua);
  A.tambah('kait_lentera', pipa([[-0.62, -1.66, zb + 0.5], [-0.72, -1.84, zb + 0.72], [-0.74, -1.93, zb + 0.7], [-0.74, -1.95, zb + 0.62]], 0.012, 6), B.besiTua);
  lentera(A, -0.74, -1.95, zb + 0.21, 'r_lampu_kaca', 0.92);
  return A.selesai();
}

// 32. tiang panji kain polos ± 4,8 m; kain r_panji mengayun di palang (0, -0,07, 4,2)
function panjiPolos() {
  const A = new Aset(132);
  const zp = 4.2;
  const yp = -0.62; // kain tergantung di ujung lengan, cukup jauh dari tiang untuk ayunan 15 derajat
  const kainPanji = M('kain_panji', '#4a6470', 0.95, 0);
  const tepiPanji = M('tepi_panji', '#b48a3c', 0.9, 0);
  A.tambah('tiang', dahan([[0, 0, 0], [0.01, 0, 1.6], [-0.005, 0, 3.2], [0, 0, 4.55]], 0.05, [1.1, 1, 0.9, 0.75], A.acak, 12, 0.03), B.kayu);
  A.tambah('mata_tiang', geser(bubut([[0, 0], [0.045, 0], [0.05, 0.03], [0.03, 0.06], [0.03, 0.085], [0.055, 0.12], [0.05, 0.17], [0.02, 0.27], [0, 0.33]], 14), 0, 0, 4.53), B.kuningan);
  for (const z of [1.15, 1.45]) lilitan(A, 0, 0, z, 0.055, 5, B.kulit);
  // palang + tali gantung + ikat silang
  A.tambah('palang', batang([-0.68, yp, zp], [0.68, yp, zp], 0.026, 0.026, 10), B.kayuTua);
  for (const s of [-1, 1]) {
    A.tambah('ujung_palang', geser(bola(0.042, 0.036, 0.036, 12), s * 0.7, yp, zp), B.kuningan);
    A.tambah('tali_palang', tali([s * 0.6, yp, zp + 0.02], [0, -0.05, 4.47], 0.0, 0.009, 4), B.tali);
  }
  A.tambah('lengan', balok([0, 0.1, zp + 0.05], [0, yp - 0.05, zp + 0.05], 0.06, 0.07, 0, 0.008), B.kayuTua);
  A.tambah('sokong_lengan', balok([0, -0.03, zp - 0.5], [0, yp + 0.18, zp + 0.02], 0.045, 0.05), B.kayuTua);
  lilitan(A, 0, 0, zp + 0.02, 0.06, 4);
  A.tambah('ikat', `${cincin(0.062, 0.012, 14, 4)} | rot(0,90,0) | move${P(0.0, yp, zp + 0.025)}`, B.tali);
  // kain: gelombang makin besar ke bawah, ujung ekor burung
  const L = 2.3;
  const W = 1.12;
  const bentuk = (x01, v) => {
    const x = (x01 - 0.5) * W * (1 - 0.05 * v);
    const panjang = L - 0.42 * (1 - Math.abs(x01 - 0.5) * 2) * mulus(0.55, 1, v);
    const z = zp - 0.075 - v * panjang;
    const y = yp - 0.005 - 0.13 * v * v + (0.02 + 0.085 * v) * Math.sin(x01 * 8.2 + v * 3.1) + 0.035 * v * Math.sin(v * 7 + 0.8);
    return [x, y, z];
  };
  A.tambah('r_panji_kain', kain((u, v) => bentuk(campur(0.045, 0.955, u), v * 0.965), 19, 17, 0.012), kainPanji);
  for (const [a, b] of [[0.0, 0.06], [0.94, 1.0]]) A.tambah('r_panji_tepi', kain((u, v) => bentuk(campur(a, b, u), v), 3, 17, 0.028), tepiPanji);
  A.tambah('r_panji_tepi', kain((u, v) => bentuk(campur(0.05, 0.95, u), campur(0.945, 1, v)), 19, 3, 0.028), tepiPanji);
  A.tambah('r_panji_tepi', kain((u, v) => bentuk(campur(0.05, 0.95, u), campur(0, 0.03, v)), 19, 3, 0.028), tepiPanji);
  // selongsong kain memeluk palang
  for (let i = 0; i < 6; i++) A.tambah('r_panji_gantungan', geser(putar(`${gelang(0.03, 0.044, 0.09, 14)}`, 0, 90, 0), -0.46 + i * 0.184, yp, zp) + ` | add(${geser(kotak(0.09, 0.014, 0.09), -0.46 + i * 0.184, yp - 0.005, zp - 0.07)})`, tepiPanji);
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

/* ================================================================== ISI RUANG
   Perabot dan perlengkapan untuk berkas <kunci>-dalam. Tiap fungsi menggambar di titik asalnya sendiri, menghadap -y,
   alas z = 0; menaruhnya dengan A.dalam([x, y, z], [0, 0, rz], …). rz 90 = menghadap +x, 180 = +y, -90 = -x. */
const RAGAM = { a: B.kayu, b: B.kayuTua, c: B.papan };
const RAGAM_ABU = { a: B.kayuAbu, b: B.kayuAbu2, c: B.papan2 };
const RAGAM_HANGUS = { a: B.arang2, b: B.arang, c: B.arangAbu };
const besiKilap = M('chrome', '#aab0b0', 0.3, 0.6);
const biruKain = M('canvas', '#566a78', 0.95);
const merahKain = M('canvas', '#8a4a3c', 0.95);
const enamel = M('paint', '#d9d6c8', 0.45);
const taruh = (A, p, rz, isi) => A.dalam(p, Array.isArray(rz) ? rz : [0, 0, rz], isi);
const gabung = (bentuk) => bentuk.map((b, i) => (i ? `add(${b})` : b)).join(' | ');

function kursiKayu(A, R = RAGAM) {
  for (const s of [-1, 1]) {
    A.tambah('kursi_kaki', geser(kotak(0.04, 0.04, 0.42, 0.005), s * 0.19, -0.18, 0.21), R.b);
    A.tambah('kursi_kaki', balok([s * 0.19, 0.18, 0], [s * 0.19, 0.235, 0.88], 0.04, 0.04), R.b);
    A.tambah('kursi_palang', geser(kotak(0.025, 0.36, 0.03), s * 0.19, 0.0, 0.16), R.b);
  }
  A.tambah('kursi_palang', geser(kotak(0.36, 0.025, 0.05), 0, -0.18, 0.37), R.b);
  A.tambah('kursi_dudukan', geser(kotak(0.45, 0.44, 0.03, 0.008), 0, -0.01, 0.435), R.a);
  for (const [z, y] of [[0.57, 0.212], [0.69, 0.221], [0.81, 0.23]]) A.tambah('kursi_sandaran', geser(kotak(0.36, 0.02, z > 0.8 ? 0.09 : 0.055, 0.004), 0, y, z), R.a);
}
function bangkuKayu(A, L = 0.9, R = RAGAM, t = 0.43) {
  A.tambah('bangku', geser(kotak(L, 0.28, 0.04, 0.008), 0, 0, t - 0.02), R.a);
  for (const s of [-1, 1]) {
    A.tambah('bangku_kaki', geser(kotak(0.045, 0.24, t - 0.04, 0.004), s * (L / 2 - 0.12), 0, (t - 0.04) / 2), R.b);
    A.tambah('bangku_kaki', balok([s * (L / 2 - 0.12), 0, t * 0.42], [s * (L / 2 - 0.32), 0, t - 0.04], 0.05, 0.025), R.b);
  }
  A.tambah('bangku_palang', geser(kotak(L - 0.28, 0.03, 0.05), 0, 0, t * 0.4), R.b);
}
function mejaKayu(A, w, d, t, { laci = 0, R = RAGAM } = {}) {
  const n = Math.max(3, Math.round(d / 0.17));
  for (let i = 0; i < n; i++) A.tambah('meja_papan', geser(kotak(w, d / n - 0.005, 0.032, 0.005), 0, d * ((i + 0.5) / n - 0.5), t - 0.016), i % 2 ? R.a : R.c);
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) A.tambah('meja_kaki', geser(kotak(0.06, 0.06, t - 0.032, 0.006), sx * (w / 2 - 0.07), sy * (d / 2 - 0.06), (t - 0.032) / 2), R.b);
  for (const sy of [-1, 1]) A.tambah('meja_rusuk', geser(kotak(w - 0.18, 0.025, 0.1), 0, sy * (d / 2 - 0.05), t - 0.085), R.b);
  for (const sx of [-1, 1]) {
    A.tambah('meja_rusuk', geser(kotak(0.025, d - 0.16, 0.1), sx * (w / 2 - 0.06), 0, t - 0.085), R.b);
    A.tambah('meja_palang', geser(kotak(0.03, d - 0.16, 0.035), sx * (w / 2 - 0.07), 0, 0.14), R.b);
  }
  for (let i = 0; i < laci; i++) {
    const x = (w - 0.24) * ((i + 0.5) / laci - 0.5);
    A.tambah('meja_laci', geser(kotak((w - 0.24) / laci - 0.03, 0.02, 0.085, 0.004), x, -d / 2 + 0.032, t - 0.082), R.a);
    A.tambah('meja_kenop', geser(bola(0.015, 0.016, 0.015, 10), x, -d / 2 + 0.012, t - 0.082), B.kuningan);
  }
}
// senapan panjang generik berdiri di popornya (laras ke +z, pisir ke -y); letak = [x, y, z, rx, ry, rz]
function senapan(A, letak, kuno = false) {
  const k = kuno ? 1.22 : 1;
  const q = letak.map((l) => [...l, ...Array(6 - l.length).fill(0)].slice(0, 6));
  const gagang = pelat([[-0.012, 0], [0.112, 0.006], [0.1, 0.05], [0.062, 0.27], [0.075, 0.33], [0.062, 0.37], [0.05, 0.4], [0.046, 0.6], [0.036, 0.98 * k], [0.004, 0.98 * k], [0.0, 0.42], [0.016, 0.31], [0.004, 0.24]], -0.021, 0.021);
  A.salin('senapan_kayu', `${gagang} | bevel(sharp,0.004) | rot(90,0,90)`, kuno ? B.kayu : B.kayuMuda, q);
  const besi = [geser(silinder(0.0115, 0.82 * k, 9), 0, -0.007, 0.4 + 0.41 * k), geser(kotak(0.034, 0.036, 0.2, 0.005), 0, 0.002, 0.46), geser(kotak(0.006, 0.02, 0.022), 0, -0.022, 0.38 + 0.8 * k), geser(kotak(0.018, 0.018, 0.035), 0, -0.022, 0.6)];
  if (kuno) besi.push(balok([0.02, -0.02, 0.36], [0.02, -0.06, 0.4], 0.014, 0.022), geser(kotak(0.02, 0.05, 0.13), 0.02, 0.01, 0.42));
  else besi.push(batang([0.014, 0.0, 0.42], [0.062, 0.02, 0.4], 0.006, 0.006, 6), geser(bola(0.012, 0.012, 0.012, 8), 0.066, 0.022, 0.398));
  A.salin('senapan_besi', gabung(besi), B.besiTua, q);
  A.salin('senapan_pelatuk', pipa([[0, 0.055, 0.31], [0, 0.092, 0.33], [0, 0.092, 0.38], [0, 0.052, 0.41]], 0.005, 5), kuno ? B.kuningan : B.besi, q);
  A.salin('senapan_gelang', gabung([0.66, 0.9].map((z) => geser(kotak(0.05, 0.062, 0.022, 0.004), 0, 0.014, z * k))), kuno ? B.kuningan : B.besi, q);
  A.salin('senapan_tali', pipa([[0, 0.105, 0.12], [0, 0.135, 0.3], [0, 0.125, 0.55], [0, 0.052, 0.66 * k]], 0.008, 5), B.kulit, q);
}
// rak senapan: papan alas bertakik, palang atas; n pucuk bersandar
function rakSenapan(A, n = 4, kuno = false, R = RAGAM) {
  const w = n * 0.17 + 0.08;
  A.tambah('rak_alas', geser(kotak(w, 0.26, 0.06, 0.008), 0, 0.02, 0.03), R.b);
  A.tambah('rak_bibir', geser(kotak(w, 0.03, 0.06, 0.004), 0, -0.1, 0.09), R.a);
  for (const s of [-1, 1]) A.tambah('rak_tiang', geser(kotak(0.05, 0.07, 1.0, 0.006), s * (w / 2 - 0.025), 0.12, 0.5), R.b);
  for (const z of [0.42, 0.92]) A.tambah('rak_palang', geser(kotak(w - 0.06, 0.05, 0.07, 0.005), 0, 0.125, z), R.a);
  const pasakRak = [];
  for (let i = 0; i <= n; i++) pasakRak.push([(i - n / 2) * 0.17, 0.075, 0.94]);
  A.salin('rak_pasak', silinder(0.011, 0.12, 8, 'y'), R.b, pasakRak);
  senapan(A, Array.from({ length: n }, (_, i) => [(i - (n - 1) / 2) * 0.17, -0.045, 0.065, -3.5, 0, 0]), kuno);
}
// tombak kayu bermata daun, pangkal di (x, y, z)
function tombak(A, letak, L = 2.0) {
  const q = letak.map((l) => [...l, ...Array(6 - l.length).fill(0)].slice(0, 6));
  A.salin('tombak', batang([0, 0, 0], [0, 0, L], 0.017, 0.014, 8), B.kayu, q);
  A.salin('tombak_mata', `loft([(${f(L - 0.02)},${daftar([[0.012, 0], [0, 0.012], [-0.012, 0], [0, -0.012]])}),(${f(L + 0.07)},${daftar([[0.036, 0], [0, 0.01], [-0.036, 0], [0, -0.01]])}),(${f(L + 0.27)},${daftar([[0.003, 0], [0, 0.002], [-0.003, 0], [0, -0.002]])})])`, besiKilap, q);
  A.salin('tombak_lilit', geser(silinder(0.021, 0.1, 9), 0, 0, L - 0.06), B.taliTua, q);
}
function ember(A, x, y, z, s = 1, bahan = B.seng) {
  A.tambah('ember', geser(`${bubut([[0, 0], [0.1, 0], [0.135, 0.24], [0.142, 0.25], [0.126, 0.25], [0.092, 0.015], [0, 0.015]], 18)} | scale${P(s, s, s)}`, x, y, z), bahan);
  A.tambah('ember_air', geser(silinder(0.118 * s, 0.008, 18), x, y, z + 0.19 * s), biruKain);
  A.tambah('ember_gagang', pipa(barisan(0, 180, 9).map((a) => [x + 0.138 * s * Math.cos(a * RAD), y - 0.05 * s * Math.sin(a * RAD), z + (0.235 + 0.11 * Math.sin(a * RAD)) * s]), 0.007, 5), B.besi);
}
function tong(A, x, y, z, r = 0.24, t = 0.62, bahan = B.kayu, tutup = true) {
  A.tambah('tong', geser(bubut([[0, 0], [r * 0.82, 0], [r * 0.96, t * 0.25], [r, t * 0.5], [r * 0.96, t * 0.75], [r * 0.82, t], [r * 0.74, t], [r * 0.74, t - 0.03], [0, t - 0.03]], 22), x, y, z), bahan);
  for (const [k, q] of [[0.09, 0.885], [0.3, 0.98], [0.7, 0.98], [0.91, 0.885]]) A.tambah('simpai', geser(gelang(r * q - 0.012, r * q + 0.006, 0.035, 22), x, y, z + t * k), B.besiTua);
  if (tutup) A.tambah('tong_tutup', geser(gabung([-1, 0, 1].map((i) => geser(kotak(r * (i ? 1.1 : 1.42), r * 0.44, 0.014), 0, i * r * 0.46, 0))), x, y, z + t - 0.02), B.papan2);
}
function tempayan(A, x, y, z, s = 1, bahan = B.genteng2, tutup = true) {
  A.tambah('tempayan', geser(`${bubut([[0, 0], [0.16, 0], [0.28, 0.2], [0.3, 0.36], [0.22, 0.52], [0.17, 0.56], [0.21, 0.61], [0.18, 0.61], [0.14, 0.56], [0, 0.5]], 22)} | scale${P(s, s, s)}`, x, y, z), bahan);
  if (tutup) A.tambah('tempayan_tutup', geser(`${bubut([[0, 0], [0.22, 0], [0.21, 0.025], [0.03, 0.05], [0.03, 0.08], [0, 0.09]], 18)} | scale${P(s, s, s)}`, x, y, z + 0.61 * s), B.kayu);
}
function kendi(A, x, y, z, s = 1, bahan = B.genteng) {
  A.tambah('kendi', geser(`${bubut([[0, 0], [0.06, 0], [0.1, 0.06], [0.1, 0.12], [0.045, 0.19], [0.032, 0.24], [0.045, 0.27], [0, 0.27]], 18)} | scale${P(s, s, s)}`, x, y, z), bahan);
  A.tambah('kendi_corong', batang([x, y - 0.08 * s, z + 0.14 * s], [x, y - 0.14 * s, z + 0.21 * s], 0.019 * s, 0.012 * s, 8), bahan);
}
function cangkir(A, letak, bahan = enamel) {
  A.salin('cangkir', gabung([bubut([[0, 0], [0.032, 0], [0.038, 0.07], [0.033, 0.07], [0.027, 0.01], [0, 0.01]], 14), geser(putar(cincin(0.022, 0.005, 10, 4), 90, 0, 0), 0.044, 0, 0.037)]), bahan, letak);
}
function piring(A, letak, bahan = enamel) {
  A.salin('piring', bubut([[0, 0], [0.06, 0], [0.105, 0.018], [0.108, 0.022], [0.06, 0.007], [0, 0.007]], 20), bahan, letak);
}
function termos(A, x, y, z, bahan = B.merahTua) {
  A.tambah('termos', geser(bubut([[0, 0], [0.052, 0], [0.054, 0.02], [0.054, 0.21], [0.034, 0.245], [0, 0.245]], 18), x, y, z), bahan);
  for (const zz of [0.03, 0.2]) A.tambah('termos_gelang', geser(gelang(0.05, 0.057, 0.014, 18), x, y, z + zz), besiKilap);
  A.tambah('termos_tutup', geser(bubut([[0, 0.24], [0.036, 0.24], [0.034, 0.3], [0, 0.305]], 16), x, y, z), besiKilap);
  A.tambah('termos_gagang', pipa([[x + 0.052, y, z + 0.06], [x + 0.088, y, z + 0.08], [x + 0.088, y, z + 0.16], [x + 0.052, y, z + 0.18]], 0.007, 6), B.besi);
}
function lilin(A, x, y, z, t = 0.14) {
  A.tambah('lilin_alas', geser(bubut([[0, 0], [0.06, 0], [0.066, 0.018], [0.056, 0.01], [0.02, 0.012], [0.02, 0.035], [0, 0.035]], 18), x, y, z), B.kuningan);
  A.tambah('lilin', geser(bubut([[0, 0.02], [0.015, 0.02], [0.014, t], [0.008, t + 0.006], [0, t + 0.004]], 12), x, y, z), B.kanvasKrem);
  A.tambah('nyala_lilin', geser(bubut([[0, 0], [0.007, 0.008], [0.009, 0.018], [0.004, 0.036], [0, 0.046]], 10), x, y, z + t + 0.006), B.apiDalam);
}
const WARNA_BUKU = [B.merahTua, B.hijauTua, B.kulit, biruKain, B.selimutGaris];
function buku(A, letak) {
  // letak = [x, y, z, rx, ry, rz, lebar, dalam, tebal]; buku rebah, punggung di -x
  WARNA_BUKU.forEach((b, w) => {
    const l = letak.filter((_, i) => i % WARNA_BUKU.length === w);
    if (!l.length) return;
    A.salin('buku', `${kotak(1, 1, 1)} | cut(${geser(kotak(1, 1.1, 0.74), 0.08, 0, 0)})`, b, l);
    A.salin('buku_kertas', geser(kotak(0.93, 0.95, 0.76), 0.0, 0, 0), B.kertas, l);
  });
}
// rak buku berisi; h = tinggi, ambalan tiap ±0,34 m
function rakBuku(A, w = 0.9, h = 1.5, R = RAGAM, bolong = 0.12) {
  const d = 0.28;
  for (const s of [-1, 1]) A.tambah('rakbuku_sisi', geser(kotak(0.03, d, h, 0.004), s * (w / 2 - 0.015), 0, h / 2), R.b);
  A.tambah('rakbuku_punggung', geser(kotak(w - 0.04, 0.015, h - 0.04), 0, d / 2 - 0.01, h / 2), R.c);
  const n = Math.round(h / 0.36);
  const letak = [];
  for (let i = 0; i <= n; i++) {
    const z = 0.06 + ((h - 0.09) * i) / n;
    A.tambah('rakbuku_papan', geser(kotak(w - 0.05, d - 0.02, 0.025), 0, -0.005, z), R.a);
    if (i === n) break;
    let x = -w / 2 + 0.05;
    while (x < w / 2 - 0.07) {
      const tb = A.antara(0.025, 0.05);
      const tg = A.antara(0.19, 0.26);
      if (A.acak() > bolong) letak.push([x + tb / 2, -0.02 + A.antara(-0.015, 0.02), z + 0.014 + tg / 2, 0, -90 + (A.acak() < 0.15 ? 9 : 0), 0, tg, 0.17, tb]);
      x += tb + 0.004;
    }
  }
  buku(A, letak);
}
function lemari(A, w = 0.9, d = 0.48, h = 1.8, { R = RAGAM, buka = 0, cermin = false } = {}) {
  const t = 0.03;
  A.tambah('lemari_badan', `${geser(kotak(w, d, h - 0.14, 0.006), 0, 0, 0.08 + (h - 0.14) / 2)} | cut(${geser(kotak(w - 2 * t, d, h - 0.14 - 2 * t), 0, -t, 0.08 + (h - 0.14) / 2)})`, R.a);
  A.tambah('lemari_mahkota', geser(kotak(w + 0.08, d + 0.06, 0.05, 0.012), 0, -0.01, h - 0.035), R.b);
  A.tambah('lemari_kaki', geser(kotak(w + 0.03, d + 0.02, 0.08, 0.01), 0, 0, 0.04), R.b);
  for (const k of [0.4, 0.7]) A.tambah('lemari_ambalan', geser(kotak(w - 2 * t, d - 0.08, 0.02), 0, 0.01, h * k), R.c);
  for (const s of [-1, 1]) {
    const lw = w / 2 - 0.006;
    A.dalam([s * (w / 2 - 0.003), -d / 2 - 0.013, 0.1], [0, 0, s * buka * (s > 0 ? 1 : 0.35)], () => {
      A.tambah('lemari_daun', geser(kotak(lw, 0.024, h - 0.19, 0.004), (-s * lw) / 2, 0, (h - 0.19) / 2), R.a);
      for (const [z, p] of [[0.28, 0.4], [0.72, 0.42]]) A.tambah('lemari_panel', geser(kotak(lw - 0.13, 0.03, (h - 0.19) * p, 0.008), (-s * lw) / 2, 0, (h - 0.19) * z), cermin && s > 0 && z > 0.5 ? besiKilap : R.b);
      A.tambah('lemari_kenop', geser(bola(0.016, 0.02, 0.016, 10), -s * (lw - 0.05), -0.024, (h - 0.19) * 0.48), B.kuningan);
    });
  }
}
// lembar peta polos di bidang x-y setempat (z = 0 ke atas): petak darat, sungai, jalan, garis bantu
function lembarPeta(A, w, h, benih = 5) {
  const q = acakBenih(benih);
  A.tambah('peta', geser(kotak(w, h, 0.004), 0, 0, 0.002), B.kertas);
  const warna = [M('paper', '#b7a873', 0.9), M('paper', '#9c8a58', 0.9), M('paper', '#8fa6a3', 0.9)];
  const petak = (x, y, rx, ry, b, z) => {
    const fase = [q() * 6, q() * 6];
    A.tambah('peta_petak', pelat(barisan(0, 336, 15).map((a) => {
      const k = 1 + 0.2 * Math.sin(2 * a * RAD + fase[0]) + 0.12 * Math.sin(3 * a * RAD + fase[1]);
      return [(x + rx * k * Math.cos(a * RAD)) * w, (y + ry * k * Math.sin(a * RAD)) * h];
    }), 0.003, z), b);
  };
  petak(-0.18, 0.12, 0.2, 0.22, warna[0], 0.006);
  petak(-0.2, 0.14, 0.1, 0.11, warna[1], 0.0075);
  petak(0.26, -0.2, 0.14, 0.17, warna[0], 0.006);
  petak(0.27, 0.24, 0.11, 0.12, warna[2], 0.006);
  A.tambah('peta_sungai', pipa(lengkung([[0.22, 0.2], [0.08, 0], [-0.06, -0.14], [-0.2, -0.28], [-0.36, -0.44]].map(([x, y]) => [x * w, y * h, 0.006]), 2), 0.006, 4), warna[2]);
  A.tambah('peta_jalan', pipa(lengkung([[-0.45, 0.36], [-0.12, 0.34], [0.1, 0.1], [0.44, -0.02]].map(([x, y]) => [x * w, y * h, 0.008]), 3), 0.004, 4), B.merahTua);
  A.salin('peta_garis', kotak(0.003, h * 0.96, 0.002), B.kayuAbu, [-0.3, -0.1, 0.1, 0.3].map((x) => [x * w, 0, 0.005]));
  A.salin('peta_garis', kotak(w * 0.96, 0.003, 0.002), B.kayuAbu, [-0.25, 0, 0.25].map((y) => [0, y * h, 0.005]));
}
// pion penanda di atas peta
function pion(A, letak) {
  [B.merahTua, B.hijau].forEach((b, k) => A.salin('pion', bubut([[0, 0], [0.022, 0], [0.022, 0.006], [0.01, 0.012], [0.008, 0.032], [0.014, 0.038], [0.012, 0.052], [0, 0.056]], 8), b, letak.filter((_, i) => i % 2 === k)));
}
// papan peta di atas kuda-kuda tiga kaki; muka ke -y
function papanPeta(A, w = 1.1, h = 0.8) {
  const z = 1.25;
  for (const s of [-1, 1]) A.tambah('kudapeta', balok([s * (w / 2 - 0.02), -0.12, 0], [s * 0.16, 0.1, 1.85], 0.045, 0.03), B.kayu);
  A.tambah('kudapeta', balok([0, 0.55, 0], [0, 0.12, 1.8], 0.045, 0.03), B.kayu);
  A.tambah('kudapeta_palang', geser(kotak(w * 0.9, 0.07, 0.035, 0.005), 0, -0.05, z - h / 2 - 0.03), B.kayuTua);
  A.tambah('kudapeta_pucuk', geser(kotak(0.42, 0.06, 0.06, 0.008), 0, 0.105, 1.84), B.kayuTua);
  A.dalam([0, -0.03, z], [83, 0, 0], () => {
    A.tambah('papan_peta', geser(kotak(w, h, 0.025, 0.004), 0, 0, -0.016), B.papan2);
    for (const s of [-1, 1]) {
      A.tambah('papan_bingkai', geser(kotak(w + 0.05, 0.035, 0.04, 0.004), 0, s * (h / 2), -0.01), B.kayuTua);
      A.tambah('papan_bingkai', geser(kotak(0.035, h + 0.05, 0.04, 0.004), s * (w / 2), 0, -0.01), B.kayuTua);
    }
    lembarPeta(A, w - 0.1, h - 0.1, 21);
    const jarum = [[-0.3, 0.18], [-0.12, 0.02], [0.14, 0.1], [0.3, -0.2], [0.02, -0.24]].map(([x, y]) => [x * w, y * h, 0.012]);
    A.salin('jarum_peta', bola(0.013, 0.013, 0.013, 8), B.merahTua, jarum);
    A.tambah('benang_peta', pipa(jarum.map(([x, y]) => [x, y, 0.016]), 0.0028, 4), B.merahTua);
  });
}
function mesinTik(A) {
  A.tambah('mesintik_badan', `extrude2d(${daftar([[-0.17, 0], [0.15, 0], [0.15, 0.13], [0.02, 0.15], [-0.03, 0.09], [-0.17, 0.045]])}, z0=-0.16, z1=0.16) | bevel(sharp,0.008) | rot(90,0,90)`, B.hitam);
  const tuts = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 10; c++) tuts.push([-0.125 + c * 0.0265 + (r % 2) * 0.008, -0.155 + r * 0.032, 0.062 + r * 0.013]);
  A.salin('mesintik_tuts', gabung([silinder(0.0105, 0.007, 10), geser(silinder(0.004, 0.026, 6), 0, 0, -0.014)]), enamel, tuts);
  A.tambah('mesintik_spasi', geser(kotak(0.16, 0.014, 0.008, 0.003), 0, -0.181, 0.048), B.kayuTua);
  A.tambah('mesintik_rol', geser(silinder(0.022, 0.4, 16, 'x'), 0, 0.075, 0.175), B.hitam);
  for (const s of [-1, 1]) A.tambah('mesintik_putaran', geser(silinder(0.028, 0.024, 14, 'x'), s * 0.21, 0.075, 0.175), besiKilap);
  A.tambah('mesintik_kereta', geser(kotak(0.37, 0.05, 0.02, 0.004), 0, 0.09, 0.148), besiKilap);
  A.tambah('mesintik_tuas', pipa([[-0.2, 0.05, 0.18], [-0.235, -0.01, 0.2], [-0.23, -0.05, 0.215]], 0.006, 6), besiKilap);
  A.tambah('mesintik_kertas', kain((u, v) => [campur(-0.11, 0.11, u), 0.1 - 0.02 * Math.cos(v * 2.2) + 0.03 * v, 0.17 + 0.2 * v], 3, 7, 0.003), B.kertas);
  for (const s of [-1, 1]) A.tambah('mesintik_pita', geser(silinder(0.035, 0.014, 16), s * 0.09, 0.02, 0.156), besiKilap);
}
// radio lapangan ringkas di atas meja: badan, panel, meter, kenop, pengeras suara, ketuk isyarat, headphone
function radioMeja(A, nyala = 'lampu_radio') {
  A.tambah('radio_badan', `${geser(kotak(0.5, 0.28, 0.34, 0.012), 0, 0.02, 0.18)} | cut(${geser(kotak(0.45, 0.06, 0.29), 0, -0.115, 0.18)})`, B.hijau);
  A.tambah('radio_panel', geser(kotak(0.45, 0.012, 0.29), 0, -0.088, 0.18), B.hijauTua);
  A.tambah('radio_pengeras', geser(putar(bubut([[0, 0], [0.07, 0], [0.07, 0.012], [0.06, 0.014], [0.058, 0.006], [0, 0.006]], 22), 90, 0, 0), -0.14, -0.094, 0.24), B.besi);
  A.salin('radio_kisi', kotak(0.11, 0.008, 0.007), B.besiTua, [-0.036, -0.018, 0, 0.018, 0.036].map((z) => [-0.14, -0.105, 0.24 + z, 0, 0, 0, 1 - Math.abs(z) * 9, 1, 1]));
  for (const [x, a] of [[0.0, -25], [0.12, 35]]) {
    A.tambah('radio_meter', geser(putar(gelang(0.034, 0.044, 0.014, 20), 90, 0, 0), x, -0.1, 0.265), B.hitam);
    A.tambah('radio_muka', geser(silinder(0.036, 0.006, 18, 'y'), x, -0.097, 0.265), B.krem);
    A.tambah('radio_jarum', geser(putar(kotak(0.004, 0.003, 0.03), 0, a, 0), x + Math.sign(a) * 0.007, -0.102, 0.268), B.merahTua);
  }
  A.salin('radio_kenop', putar(gabung([kerucut(1, 0.82, 0.9, 12), geser(silinder(1.3, 0.2, 14), 0, 0, -0.45)]), 90, 0, 0), B.hitam, [[0.03, -0.105, 0.17, 0.032], [0.13, -0.105, 0.17, 0.023], [0.19, -0.105, 0.17, 0.017], [-0.18, -0.105, 0.1, 0.02], [-0.1, -0.105, 0.1, 0.02]].map(([x, y, z, r]) => [x, y, z, 0, 0, 0, r, 0.026, r]));
  A.salin('radio_sakelar', gabung([batang([0, 0, 0], [0, -0.024, 0.013], 0.005, 0.006, 7), silinder(0.011, 0.005, 10, 'y')]), besiKilap, [0, 1, 2, 3].map((i) => [i * 0.05, -0.096, 0.095, 0, 0, (i % 2) * 180 * 0]));
  A.tambah(nyala, geser(bola(0.01, 0.01, 0.01, 10), 0.205, -0.098, 0.265), B.bara);
  for (const s of [-1, 1]) A.tambah('radio_gagang', pipa([[s * 0.25, -0.04, 0.24], [s * 0.285, -0.03, 0.235], [s * 0.285, 0.07, 0.235], [s * 0.25, 0.08, 0.24]], 0.009, 6), B.kulit);
  A.tambah('radio_antena', pipa([[-0.2, 0.1, 0.35], [-0.2, 0.1, 0.8], [-0.21, 0.11, 1.15]], 0.006, 6), B.besi);
  A.tambah('radio_antena_alas', geser(bubut([[0, 0], [0.028, 0], [0.018, 0.018], [0.024, 0.03], [0.012, 0.055], [0, 0.055]], 14), -0.2, 0.1, 0.345), B.putih);
  // ketuk isyarat
  A.tambah('ketuk_alas', geser(kotak(0.09, 0.14, 0.018, 0.004), 0.36, -0.16, 0.009), B.kayuTua);
  A.tambah('ketuk_lengan', geser(kotak(0.014, 0.13, 0.012), 0.36, -0.17, 0.045) + ` | add(${geser(kotak(0.04, 0.02, 0.04), 0.36, -0.14, 0.032)})`, B.kuningan);
  A.tambah('ketuk_tombol', geser(bubut([[0, 0], [0.018, 0], [0.02, 0.008], [0.008, 0.012], [0, 0.012]], 14), 0.36, -0.225, 0.05), B.hitam);
  // headphone rebah di depan
  A.tambah('headphone', pipa(barisan(0, 180, 11).map((a) => [-0.12 + 0.085 * Math.cos(a * RAD), -0.24 - 0.07 * Math.sin(a * RAD), 0.024]), 0.007, 6), B.besi);
  for (const s of [-1, 1]) A.tambah('headphone_bantal', geser(putar(bubut([[0, -0.012], [0.034, -0.012], [0.036, 0.004], [0.026, 0.014], [0, 0.014]], 16), 0, 90, 0), -0.12 + s * 0.085, -0.225, 0.037), B.hitam);
  A.tambah('kabel_radio', pipa(lengkung([[-0.2, -0.225, 0.02], [-0.26, -0.17, 0.008], [-0.24, -0.12, 0.012], [-0.2, -0.1, 0.06]], 4), 0.004, 5), B.hitam);
}
// peti arsip terbuka berisi map berkas
function petiArsip(A, w = 0.62, d = 0.4, h = 0.34, bahan = B.hijauTua) {
  A.tambah('arsip_badan', `${geser(kotak(w, d, h, 0.008), 0, 0, h / 2)} | cut(${geser(kotak(w - 0.04, d - 0.04, h), 0, 0, h / 2 + 0.02)})`, bahan);
  for (const s of [-1, 1]) {
    A.tambah('arsip_gagang', geser(putar(cincin(0.045, 0.008, 12, 5), 90, 0, 90), s * (w / 2 + 0.012), 0, h * 0.62), B.besi);
    A.tambah('arsip_sudut', geser(kotak(0.05, d + 0.014, 0.05, 0.004), s * (w / 2 - 0.02), 0, 0.03), B.besi);
  }
  A.tambah('arsip_tutup', geser(putar(geser(kotak(w, 0.03, d - 0.02, 0.006), 0, 0, d / 2), -18, 0, 0), 0, d / 2 + 0.01, h - 0.01), bahan);
  const n = Math.floor((w - 0.08) / 0.034);
  const map = [[], [], []];
  for (let i = 0; i < n; i++) map[i % 3].push([-w / 2 + 0.05 + i * 0.034, A.antara(-0.01, 0.01), h * 0.5 + 0.03 + A.antara(0, 0.05), 0, A.antara(-6, 6), 0]);
  map.forEach((l, i) => A.salin('arsip_map', kotak(0.022, d - 0.08, h * 0.86, 0.003), [B.kertas, B.selimutGaris, B.karung][i], l));
}
function kertasMeja(A, letak) {
  A.salin('kertas', gabung([kotak(0.21, 0.29, 0.003), geser(kotak(0.13, 0.004, 0.001), 0, 0.08, 0.002), geser(kotak(0.15, 0.004, 0.001), 0, 0.04, 0.002), geser(kotak(0.14, 0.004, 0.001), 0, 0, 0.002)]), B.kertas, letak);
}
function tempatTinta(A, x, y, z) {
  A.tambah('tinta', geser(bubut([[0, 0], [0.028, 0], [0.03, 0.03], [0.014, 0.04], [0.016, 0.05], [0, 0.05]], 14), x, y, z), B.hitam);
  A.tambah('pena', batang([x, y, z + 0.03], [x + 0.06, y + 0.04, z + 0.19], 0.003, 0.006, 6), B.kanvasKrem);
}
// jaket gantung: bahu di z = 0, menjuntai ke bawah
function jaket(A, bahan = B.kanvasTua, bahan2 = B.hijauTua, fase = 0, L = 0.78) {
  A.tambah('jaket_badan', selubungBaju([[0.0, 0, 0.08, 0.03], [-0.02, 0, 0.17, 0.045], [-0.07, 0, 0.215, 0.055], [-0.2, 0, 0.2, 0.06], [-0.42, 0, 0.19, 0.062], [-L, 0, 0.23, 0.078]], 0.32, fase, 15), bahan);
  for (const s of [-1, 1]) {
    A.tambah('jaket_lengan', selubungBaju([[-0.03, s * 0.19, 0.045, 0.036], [-0.12, s * 0.235, 0.062, 0.042], [-0.34, s * 0.25, 0.06, 0.04], [-0.58, s * 0.245, 0.055, 0.038]], 0.2, fase + s, 9), bahan);
    A.tambah('jaket_kerah', geser(putar(kotak(0.1, 0.022, 0.08, 0.006), -10, s * 24, s * 10), s * 0.055, -0.045, -0.03), bahan2);
    A.tambah('jaket_saku', geser(kotak(0.12, 0.014, 0.13, 0.004), s * 0.1, -0.078, -0.52), bahan2);
  }
  A.salin('jaket_kancing', silinder(0.011, 0.01, 8, 'y'), B.kuningan, [-0.14, -0.26, -0.38, -0.5].map((z) => [0, -0.078, z]));
  A.tambah('jaket_kait', pipa([[0, 0, -0.01], [0, 0, 0.05], [0, 0.03, 0.075], [0, 0.05, 0.05]], 0.005, 5), B.besi);
}
function helmBaja(A, x, y, z, rot = [0, 0, 0], bahan = B.hijau) {
  A.dalam([x, y, z], rot, () => {
    A.tambah('helm', `${bubut([[0, 0.15], [0.05, 0.146], [0.1, 0.12], [0.128, 0.07], [0.138, 0.02], [0.156, 0.0], [0.15, -0.004], [0.13, 0.018], [0.12, 0.068], [0.094, 0.112], [0.046, 0.137], [0, 0.14]], 18)} | scale(0.95,1.12,1)`, bahan);
    A.tambah('helm_tali', pipa([[-0.125, 0, 0.02], [-0.1, -0.03, -0.012], [0, -0.05, -0.014], [0.1, -0.03, -0.012], [0.125, 0, 0.02]], 0.006, 5), B.kulit);
  });
}
function caping(A, x, y, z, rot = [0, 0, 0]) {
  A.dalam([x, y, z], rot, () => {
    A.tambah('caping', bubut([[0, 0.2], [0.02, 0.196], [0.24, 0.02], [0.245, 0.0], [0.23, 0.01], [0.015, 0.176], [0, 0.178]], 26), B.isiBambu);
    for (const r of [0.08, 0.16, 0.235]) A.tambah('caping_lingkar', geser(cincin(r, 0.005, 24, 4), 0, 0, 0.212 - r * 0.84), B.bambuTua);
  });
}
function sepatuBot(A, x, y, z, rz = 0) {
  for (const s of [-1, 1])
    A.dalam([x + s * 0.075 * Math.cos(rz * RAD), y + s * 0.075 * Math.sin(rz * RAD), z], [0, 0, rz + s * 5], () => {
      A.tambah('sepatu', `${bola(0.05, 0.12, 0.055, 14)} | move(0,-0.04,0.055) | intersect(${geser(kotak(0.3, 0.4, 0.2), 0, 0, 0.115)})`, B.kulit);
      A.tambah('sepatu_leher', geser(bubut([[0, 0.05], [0.045, 0.05], [0.05, 0.13], [0.054, 0.23], [0.044, 0.23], [0.04, 0.12], [0, 0.12]], 14), 0, 0.04, 0), B.kulit);
      A.tambah('sepatu_sol', geser(`${silinder(1, 0.022, 18)} | scale(0.054,0.128,1)`, 0, -0.035, 0.011), B.hitam);
    });
}
// velbed lapangan memanjang x (1,95 × 0,74 × 0,46), kepala di -x
function velbed(A, bahan = B.selimut) {
  const [L, w, z] = [1.95, 0.74, 0.44];
  for (const s of [-1, 1]) {
    A.tambah('velbed_rel', geser(kotak(L, 0.035, 0.045, 0.008), 0, (s * w) / 2, z), B.kayu);
    A.tambah('velbed_kepala', geser(kotak(0.035, w + 0.06, 0.05, 0.008), s * (L / 2 - 0.01), 0, z + 0.015), B.kayuTua);
  }
  for (const x of [-0.8, 0, 0.8]) {
    A.tambah('velbed_kaki', balok([x, -w / 2 - 0.02, 0], [x, w / 2, z - 0.02], 0.035, 0.045), B.kayu);
    A.tambah('velbed_kaki', balok([x + 0.045, w / 2 + 0.02, 0], [x + 0.045, -w / 2, z - 0.02], 0.035, 0.045), B.kayu);
  }
  A.tambah('velbed_kanvas', kain((u, v) => [campur(-L / 2 + 0.02, L / 2 - 0.02, u), campur(-w / 2 - 0.022, w / 2 + 0.022, v), z + 0.03 - 0.045 * Math.pow(Math.sin(Math.PI * v), 0.7)], 9, 9, 0.014), B.kanvas);
  const lembar = (x0, x1, naik, juntai) => (u, v) => {
    const x = campur(x0, x1, u);
    const q = (v - 0.5) * 2;
    const turun = Math.max(0, (Math.abs(q) - 0.78) / 0.22);
    const y = turun ? Math.sign(q) * (w / 2 + 0.055 + naik + 0.016 * Math.sin(x * 17 + q)) : (q / 0.78) * (w / 2 + 0.045 + naik);
    return [x, y, z + 0.062 + naik + 0.012 * Math.sin(x * 11 + q * 4) * (1 - turun) - turun * (juntai + 0.03 * Math.sin(x * 7 + q))];
  };
  A.tambah('velbed_selimut', kain(lembar(-0.35, 0.96, 0, 0.22), 12, 16, 0.018), bahan);
  A.tambah('velbed_lipatan', kain(lembar(-0.43, -0.16, 0.02, 0.18), 3, 16, 0.02), B.selimutGaris);
  bantal(A, -0.72, 0, z + 0.085, 0.34, 0.58, 0.15, [0, 6, 3]);
}
// alas tidur di lantai, memanjang y, kepala di +y; L × w
function alasTidur(A, bahan = B.selimut, L = 1.85, w = 0.62, berantakan = 0) {
  A.tambah('alastidur', geser(kotak(w + 0.06, L, 0.05, 0.02), 0, 0, 0.025), B.karung);
  A.tambah('alastidur_selimut', kain((u, v) => {
    const q = Math.sin(Math.PI * u);
    return [campur(-w / 2 - 0.02, w / 2 + 0.02, u) + berantakan * 0.12 * Math.sin(v * 3) * v, campur(-L / 2 + 0.03, L / 2 - 0.55, v), 0.045 + 0.085 * Math.pow(q, 0.6) * (0.85 + 0.15 * Math.sin(v * 9)) + (0.01 + berantakan * 0.02) * Math.sin(v * 21 + u * 4) * q];
  }, 11, 15, 0.02), bahan);
  A.tambah('alastidur_lipat', kain((u, v) => [campur(-w / 2 - 0.02, w / 2 + 0.02, u) + berantakan * 0.012, campur(L / 2 - 0.66, L / 2 - 0.52, v), 0.07 + 0.085 * Math.pow(Math.sin(Math.PI * u), 0.6)], 11, 3, 0.022), B.selimutGaris);
  bantal(A, 0, L / 2 - 0.25, 0.12, 0.44, 0.3, 0.15);
}
function ransel(A, bahan = B.hijau) {
  A.tambah('ransel', geser(kotak(0.36, 0.2, 0.42, 0.03), 0, 0, 0.21), bahan);
  A.tambah('ransel_saku', geser(kotak(0.24, 0.1, 0.2, 0.02), 0, -0.13, 0.15), B.hijauTua);
  A.tambah('ransel_tutup', geser(putar(kotak(0.38, 0.25, 0.05, 0.02), 12, 0, 0), 0, -0.02, 0.42), B.hijauTua);
  for (const s of [-1, 1]) {
    A.tambah('ransel_sabuk', geser(kotak(0.03, 0.02, 0.2), s * 0.1, -0.145, 0.33), B.kulit);
    A.tambah('ransel_gesper', geser(kotak(0.045, 0.014, 0.035, 0.003), s * 0.1, -0.158, 0.27), B.kuningan);
    A.tambah('ransel_tali', pipa([[s * 0.1, 0.1, 0.4], [s * 0.12, 0.18, 0.3], [s * 0.13, 0.17, 0.14], [s * 0.12, 0.1, 0.05]], 0.013, 5), B.kulit);
  }
  gulungan(A, 0, 0, 0.44, 0, 0.46, 0.075, B.selimutCoklat);
}
function tasSelempang(A, bahan = B.kulit) {
  A.tambah('tas', geser(kotak(0.28, 0.08, 0.22, 0.012), 0, 0, -0.11), bahan);
  A.tambah('tas_tutup', geser(kotak(0.29, 0.094, 0.12, 0.008), 0, -0.003, -0.055), B.kulit);
  A.tambah('tas_gesper', geser(kotak(0.03, 0.012, 0.04, 0.003), 0, -0.052, -0.12), B.kuningan);
  A.tambah('tas_tali', pipa([[-0.14, 0, -0.03], [-0.08, 0.0, 0.2], [0, 0.02, 0.3], [0.08, 0.0, 0.2], [0.14, 0, -0.03]], 0.009, 5), B.kulit);
}
function gulungTali(A, x, y, z, r = 0.16, rot = [0, 0, 0], bahan = B.tali) {
  A.dalam([x, y, z], rot, () => A.tambah('gulung_tali', gabung([0, 1, 2, 3].map((i) => geser(cincin(r - (i % 2) * 0.018, 0.013, 18, 4), 0.006 * Math.sin(i * 2), 0.006 * Math.cos(i * 3), 0.014 + i * 0.02))), bahan));
}
function teropong(A, x, y, z, rz = 0) {
  A.dalam([x, y, z], [0, 0, rz], () => {
    for (const s of [-1, 1]) A.tambah('teropong', geser(putar(bubut([[0, 0], [0.032, 0], [0.032, 0.02], [0.027, 0.03], [0.024, 0.075], [0.017, 0.095], [0.015, 0.125], [0.02, 0.13], [0.02, 0.142], [0, 0.142]], 16), 90, 0, 0), s * 0.036, 0.07, 0.033), B.hitam);
    A.tambah('teropong_poros', geser(silinder(0.009, 0.08, 10, 'y'), 0, 0, 0.036) + ` | add(${geser(kotak(0.055, 0.014, 0.012), 0, -0.03, 0.036)})`, B.besi);
  });
}
function senter(A, x, y, z, rz = 0) {
  A.dalam([x, y, z + 0.034], [0, 0, rz], () => {
    A.tambah('senter', `${bubut([[0, 0], [0.019, 0], [0.021, 0.01], [0.021, 0.13], [0.033, 0.16], [0.034, 0.19], [0.028, 0.19], [0.026, 0.182], [0, 0.182]], 16)} | rot(0,90,0)`, besiKilap);
    A.tambah('senter_kaca', geser(silinder(0.027, 0.006, 16, 'x'), 0.185, 0, 0), B.lampu);
    A.tambah('senter_tombol', geser(kotak(0.03, 0.012, 0.01, 0.003), 0.08, 0, 0.022), B.merahTua);
  });
}
// kentongan bambu tergantung; titik gantung di (0, 0, 0)
function kentongan(A, id = 'kentongan', L = 0.7) {
  A.bagian(id, () => {
    A.tambah('tali', pipa([[0, 0, 0], [0.008, 0, -0.1], [0, 0, -0.2]], 0.01, 6), B.tali);
    A.tambah('badan', `${bubut([[0, 0], [0.075, 0], [0.085, 0.02], [0.082, L * 0.45], [0.094, L * 0.47], [0.094, L * 0.49], [0.082, L * 0.51], [0.085, L - 0.04], [0.07, L], [0, L]], 18)} | cut(${geser(kotak(0.032, 0.14, L * 0.62), 0, -0.07, L * 0.5)}) | move${P(0, 0, -0.19 - L)}`, B.bambuTua);
    A.tambah('lubang', geser(kotak(0.03, 0.02, L * 0.61), 0, -0.012, -0.19 - L * 0.5), B.hitam);
  });
}
function selimutLipat(A, x, y, z, n = 3, rz = 0) {
  for (let i = 0; i < n; i++) A.tambah('selimut_lipat', geser(putar(kotak(0.48, 0.34, 0.055, 0.02), 0, 0, rz + A.antara(-4, 4)), x, y, z + 0.028 + i * 0.056), [B.selimut, B.selimutCoklat, B.selimutGaris, biruKain][i % 4]);
}
// tirai menggantung di kawat dari a ke b (x-y), tinggi z; turun ke z0
function tirai(A, a, b, z, z0, bahan = B.kanvasKrem, lipat = 9, n = 37) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const [dx, dy] = [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
  A.tambah('tirai', kain((u, v) => {
    const s = u * L;
    const o = 0.045 * Math.sin(u * lipat * Math.PI * 2) * (0.55 + 0.45 * v) + 0.015 * Math.sin(u * 5 + v * 2);
    return [a[0] + dx * s - dy * o, a[1] + dy * s + dx * o, campur(z - 0.03, z0 + 0.015 * Math.sin(u * 13), v)];
  }, n, 6, 0.012), bahan);
  A.salin('tirai_cincin', putar(cincin(0.026, 0.005, 10, 4), 0, 90, 0), B.kuningan, barisan(0.02, 0.98, lipat + 1).map((u) => [a[0] + dx * L * u, a[1] + dy * L * u, z, 0, 0, Math.atan2(dy, dx) / RAD]));
}
// bingkai gambar polos di dinding; muka ke -y
function bingkaiGambar(A, w, h, bahan = B.kuningan, isi = B.kertas, siluet = true) {
  A.tambah('bingkai', `${kotak(w, 0.03, h, 0.004)} | cut(${geser(kotak(w - 0.07, 0.04, h - 0.07), 0, -0.012, 0)})`, bahan);
  A.tambah('gambar', geser(kotak(w - 0.06, 0.008, h - 0.06), 0, 0.004, 0), isi);
  if (siluet) {
    const bukit = pelat([[-w / 2 + 0.036, -h / 2 + 0.036], [w / 2 - 0.036, -h / 2 + 0.036], [w / 2 - 0.036, -h * 0.05], [w * 0.2, h * 0.12], [0, -h * 0.02], [-w * 0.22, h * 0.17], [-w / 2 + 0.036, -h * 0.02]], 0, 0.004);
    A.tambah('gambar_bukit', `${bukit} | rot(90,0,0)`, B.selimutGaris);
  }
}

/* ================================================================== RUANG: isi tiap benda + titik orang
   TITIK dan BUKA dibaca adegan: koordinat ENGINE (x kanan, y atas, z depan; ry 0 = menghadap +z).
   duduk: y = permukaan dudukan; berdiri: y = lantai; rebah: y = permukaan alas, ry = arah kaki; kamera: dari → ke. */
export const TITIK = {};
export const BUKA = {};
const orang = (x, y, z, rz, peran) => [f(x), f(z), f(-y), f(rz * RAD), peran]; // dari koordinat Sculta; rz 0 = menghadap -y
const kamera = (dari, ke) => [dari[0], dari[2], -dari[1], ke[0], ke[2], -ke[1]].map(f);

function tendaKomandoDalam() {
  const A = new Aset(201, true);
  // lantai papan di atas balok + tikar di bawah meja peta
  for (const x of [-1.7, 0, 1.7]) A.tambah('gelagar', geser(kotak(0.07, 5.1, 0.02), x, 0, 0.01), B.kayuTua);
  const papanLantai = [[], [], []];
  for (let i = 0; i < 27; i++) papanLantai[(i * 5) % 3].push([0, -2.5 + i * 0.1925, 0.03, 0, 0, 0, 1 + (i % 2) * 0.006, 1, 1]);
  papanLantai.forEach((l, i) => A.salin('lantai', kotak(4.16, 0.184, 0.02, 0.004), [B.papan, B.papan2, B.kayuAbu][i], l));
  const z = 0.04;
  A.tambah('tikar', kain((u, v) => [campur(-1.15, 1.15, u), campur(-1.5, 0.45, v), z + 0.008 + 0.004 * Math.sin(u * 20) * Math.sin(v * 9)], 13, 5, 0.01), B.rumbia);
  for (const y of [-1.42, -1.34, 0.29, 0.37]) A.tambah('tikar_garis', geser(kotak(2.28, 0.03, 0.006), 0, y, z + 0.016), B.genteng2);

  // meja peta besar di tengah
  taruh(A, [0, -0.62, z + 0.012], 0, () => {
    mejaKayu(A, 1.5, 0.92, 0.78);
    A.dalam([0, 0.0, 0.781], [0, 0, 2], () => {
      lembarPeta(A, 1.26, 0.74, 5);
      pion(A, [[-0.36, 0.16, 0.008], [-0.24, 0.05, 0.008], [-0.08, 0.12, 0.008], [0.1, -0.06, 0.008], [0.22, 0.12, 0.008], [0.36, -0.12, 0.008], [0.02, 0.24, 0.008]]);
    });
    A.tambah('penggaris', geser(putar(kotak(0.4, 0.035, 0.006), 0, 0, 24), 0.36, -0.3, 0.794), B.kayuMuda);
    A.tambah('pensil', geser(putar(silinder(0.005, 0.16, 6, 'x'), 0, 0, -30), -0.4, -0.31, 0.796), B.merahTua);
    kompas(A, 0.62, 0.33, 0.785, 20);
    teropong(A, -0.6, 0.33, 0.783, 30);
    cangkir(A, [[-0.68, -0.4, 0.782, 0, 0, 40], [0.68, -0.39, 0.782, 0, 0, 160]]);
    A.tambah('peta_gulung', geser(putar(silinder(0.026, 0.72, 12, 'x'), 0, 0, 88), 0.69, 0.04, 0.81), B.kertas);
  });

  // pos radio di kiri depan; operator duduk menghadap -x
  taruh(A, [-1.78, -1.25, z], 90, () => {
    mejaKayu(A, 1.15, 0.55, 0.74);
    A.dalam([-0.1, 0.06, 0.74], [0, 0, 0], () => radioMeja(A));
    kertasMeja(A, [[0.1, -0.17, 0.743, 0, 0, 6]]);
    A.tambah('aki', geser(kotak(0.3, 0.2, 0.22, 0.01), 0.24, 0.05, 0.27), B.hitam);
    for (const s of [-1, 1]) A.tambah('aki_kutub', geser(silinder(0.018, 0.03, 10), 0.24 + s * 0.09, 0.05, 0.395), B.kuningan);
    A.tambah('rak_aki', geser(kotak(1.0, 0.36, 0.02), 0, 0.03, 0.15), B.papan2);
    for (const s of [-1, 1]) A.tambah('kabel_aki', pipa(lengkung([[0.24 + s * 0.09, 0.05, 0.41], [0.2 + s * 0.09, 0.2, 0.47], [0.1 + s * 0.06, 0.3, 0.7], [0.05 + s * 0.05, 0.24, 0.82]], 3), 0.006, 4), s < 0 ? B.hitam : B.merahTua);
    A.tambah('ember_kertas', geser(bubut([[0, 0], [0.1, 0], [0.13, 0.26], [0.12, 0.26], [0.09, 0.01], [0, 0.01]], 16), -0.34, 0.02, 0.16), B.seng);
  });
  taruh(A, [-1.12, -1.25, z], -90, () => kursiLipat(A));

  // juru tik di kanan depan, menghadap +x
  taruh(A, [1.8, -1.25, z], -90, () => {
    mejaKayu(A, 1.05, 0.52, 0.72, { laci: 2 });
    A.dalam([0, 0.02, 0.72], [0, 0, 0], () => mesinTik(A));
    A.tambah('tumpuk_kertas', geser(kotak(0.21, 0.29, 0.05), 0.38, 0.02, 0.746), B.kertas);
    kertasMeja(A, [[0.385, 0.01, 0.7735, 0, 0, 9], [-0.38, -0.04, 0.723, 0, 0, -8]]);
    tempatTinta(A, -0.42, 0.17, 0.722);
    cangkir(A, [[-0.29, 0.18, 0.722, 0, 0, 20]]);
  });
  taruh(A, [1.12, -1.25, z], 90, () => kursiLipat(A));

  // papan peta, peti arsip, tas dan helm di kiri tengah
  taruh(A, [-1.3, 0.62, z], 38, () => papanPeta(A, 1.05, 0.78));
  taruh(A, [1.8, -0.18, z], -88, () => petiArsip(A));
  taruh(A, [1.8, 0.52, z], -92, () => petiArsip(A, 0.62, 0.4, 0.34, B.papan2));

  // tiang gantungan jaket
  taruh(A, [0.62, 2.3, z], 0, () => {
    A.tambah('gantungan_tiang', batang([0, 0, 0.03], [0, 0, 1.78], 0.026, 0.02, 10), B.kayuTua);
    for (const a of [0, 90]) A.tambah('gantungan_kaki', geser(putar(kotak(0.5, 0.05, 0.04, 0.008), 0, 0, a + 45), 0, 0, 0.02 + (a ? 0.012 : 0)), B.kayuTua);
    for (const a of [20, 110, 200, 290]) A.tambah('gantungan_kait', pipa([[0, 0, 1.62], [0.09 * Math.cos(a * RAD), 0.09 * Math.sin(a * RAD), 1.6], [0.14 * Math.cos(a * RAD), 0.14 * Math.sin(a * RAD), 1.66]], 0.009, 6), B.kayu);
    A.dalam([0.03, -0.13, 1.58], [0, 0, 12], () => jaket(A, B.kanvasTua, B.hijauTua, 1));
    A.dalam([-0.03, 0.14, 1.58], [0, 0, 190], () => jaket(A, B.kanvasTua, B.hijauTua, 1));
    helmBaja(A, 0, 0, 1.76);
  });

  // tungku pemanas bersambung ke cerobong tenda, teko, kayu bakar, ember pasir
  taruh(A, [1.15, 1.55, 0], 0, () => {
    A.tambah('alas_tungku', geser(kotak(0.78, 0.78, 0.02, 0.006), 0, 0, 0.05), B.seng);
    A.tambah('kompor', `${bubut([[0, 0.16], [0.2, 0.16], [0.24, 0.23], [0.24, 0.52], [0.2, 0.62], [0.215, 0.64], [0.2, 0.67], [0, 0.67]], 22)} | cut(${geser(kotak(0.17, 0.12, 0.13), 0, -0.22, 0.34)})`, B.besiTua);
    A.tambah('r_api_bara', geser(kotak(0.16, 0.02, 0.12), 0, -0.165, 0.34), B.bara);
    A.tambah('pintu_kompor', geser(putar(kotak(0.18, 0.015, 0.15, 0.005), 0, 0, -62), 0.13, -0.3, 0.34), B.besi);
    for (const zz of [0.25, 0.5]) A.tambah('simpai_kompor', geser(gelang(0.235, 0.25, 0.02, 22), 0, 0, zz), B.besi);
    for (const a of [45, 135, 225, 315]) A.tambah('kaki_kompor', batang([0.24 * Math.cos(a * RAD), 0.24 * Math.sin(a * RAD), 0.06], [0.16 * Math.cos(a * RAD), 0.16 * Math.sin(a * RAD), 0.2], 0.018, 0.024, 7), B.besiTua);
    A.tambah('pipa_asap', geser(silinder(0.075, 1.52, 16), 0, 0.03, 1.42), B.besiTua);
    for (const zz of [0.7, 1.15, 1.75]) A.tambah('pipa_sambung', geser(gelang(0.074, 0.085, 0.035, 16), 0, 0.03, zz), B.besi);
    A.tambah('pipa_katup', pipa([[-0.075, 0.03, 0.95], [-0.14, 0.03, 0.95], [-0.16, 0.03, 0.98]], 0.007, 6), B.kuningan);
    A.tambah('teko', geser(bubut([[0, 0], [0.09, 0], [0.095, 0.03], [0.075, 0.12], [0.04, 0.15], [0.02, 0.155], [0.018, 0.175], [0, 0.18]], 18), -0.08, -0.09, 0.67), B.kaleng);
    A.tambah('teko_corong', batang([-0.14, -0.14, 0.73], [-0.2, -0.19, 0.81], 0.02, 0.011, 8), B.kaleng);
    A.tambah('teko_gagang', pipa(barisan(15, 165, 8).map((a) => [-0.08 + 0.075 * Math.cos(a * RAD), -0.09 + 0.02 * Math.cos(a * RAD), 0.77 + 0.13 * Math.sin(a * RAD)]), 0.007, 6), B.kayuTua);
  });
  const kayuBakar = [];
  for (let r = 0; r < 4; r++) for (let i = 0; i < 5 - r; i++) kayuBakar.push([1.78, 1.45 + i * 0.105 + r * 0.052, z + 0.05 + r * 0.088, 0, 0, A.antara(-5, 5)]);
  A.salin('kayu_bakar', silinder(0.05, 0.42, 9, 'x'), B.kulitKayu, kayuBakar);
  A.salin('kayu_bakar_muka', silinder(0.043, 0.426, 9, 'x'), B.isiKayu, kayuBakar);
  ember(A, 1.75, 2.25, z, 1, B.merahTua);

  // sudut tidur di belakang tirai
  taruh(A, [-1.08, 2.13, z], 0, () => velbed(A));
  A.tambah('tiang_tirai', batang([0.02, 1.62, z], [0.02, 1.62, 1.84], 0.022, 0.02, 9), B.kayu);
  A.tambah('kawat_tirai', pipa([[-2.14, 1.62, 1.72], [-1.05, 1.62, 1.7], [0.02, 1.62, 1.72]], 0.006, 5), B.besi);
  tirai(A, [-2.08, 1.62], [-1.28, 1.62], 1.7, z + 0.08, B.kanvasTua, 4, 21);
  peti(A, 0.18, 2.24, z, 0.42, 0.42, 0.4, 0);
  lilin(A, 0.1, 2.2, z + 0.44, 0.1);
  buku(A, [[0.25, 2.3, z + 0.455, 0, 0, 20, 0.15, 0.2, 0.03]]);
  sepatuBot(A, -0.4, 1.72, z, 10);
  // peti perwira + gulungan di belakang kiri, tas di tiang tengah
  A.dalam([0.055, 0.0, 1.35], [0, 0, 90], () => tasSelempang(A));
  A.tambah('kait_tiang', pipa([[0, 0, 1.66], [0.06, 0, 1.64], [0.08, 0, 1.68]], 0.007, 6), B.besi);
  // lentera gantung di atas meja peta
  lentera(A, 0, -0.62, 1.86, 'r_lampu_kaca', 1.2);
  A.tambah('tali_lentera', pipa([[0, -0.62, 2.3], [0, -0.62, 2.68]], 0.007, 5), B.tali);
  A.tambah('palang_lentera', batang([0, -2.62, 2.66], [0, -0.03, 2.66], 0.018, 0.018, 8), B.kayu);
  // kursi tambahan di depan papan peta
  taruh(A, [0.45, 0.62, z], 25, () => kursiLipat(A));
  return A.selesai();
}
TITIK['tenda-komando'] = {
  duduk: [orang(-1.12, -1.25, 0.49, -90, 'operator radio'), orang(1.12, -1.25, 0.49, 90, 'juru tik'), orang(0.45, 0.62, 0.49, 25, 'perwira')],
  berdiri: [orang(-0.42, 0.2, 0.05, 8, 'komandan'), orang(0.05, -1.5, 0.05, 180, 'pelapor')],
  kamera: [kamera([0.42, -2.62, 1.75], [-0.25, 1.1, 0.75]), kamera([1.5, 0.95, 1.7], [-1.3, -1.1, 0.75])],
};
BUKA['tenda-komando'] = ['bukaa'];

function tendaPrajuritDalam() {
  const A = new Aset(202, true);
  A.tambah('alas', kain((u, v) => [campur(-0.72, 0.72, u), campur(-1.07, 1.03, v), 0.016 + 0.01 * Math.sin(u * 11) * Math.sin(v * 13)], 13, 13, 0.02), B.rumbia);
  taruh(A, [-0.38, 0.0, 0.03], 0, () => alasTidur(A, B.selimut, 1.9, 0.52));
  taruh(A, [0.38, 0.0, 0.03], 0, () => alasTidur(A, B.selimutCoklat, 1.9, 0.52, 1));
  // lorong tengah: lentera di peti kecil, surat, foto, cangkir
  peti(A, 0, 0.78, 0.03, 0.17, 0.26, 0.17, 0);
  lentera(A, 0, 0.8, 0.22, 'r_lampu_kaca', 0.62);
  A.salin('surat', gabung([kotak(0.11, 0.15, 0.002), ...[0.045, 0.02, -0.005].map((y) => geser(kotak(0.075, 0.003, 0.001), 0, y, 0.0015))]), B.kertas, [[0.33, -0.42, 0.172, 4, 6, 24], [0.4, -0.36, 0.178, -3, 8, -12]]);
  A.dalam([-0.02, 0.655, 0.095], [-12, 0, 0], () => bingkaiGambar(A, 0.1, 0.12, B.kayuTua, B.kanvasKrem));
  cangkir(A, [[0.02, 0.45, 0.035, 0, 0, 30]], B.kaleng);
  // dua senapan rebah di sisi luar alas, satu ransel di kepala, sepatu di mulut tenda
  senapan(A, [[-0.03, -0.92, 0.06, -90, 0, 4], [0.075, -0.92, 0.06, -90, 0, 1]]);
  sepatuBot(A, -0.4, -1.0, 0.03, 180);
  sepatuBot(A, 0.42, -1.02, 0.03, 172);
  helmBaja(A, -0.42, -0.62, 0.17, [6, -5, 12]);
  // tali jemur kecil di bawah bubungan + kaus kaki dan handuk
  A.tambah('tali_dalam', pipa([[0, -1.1, 1.0], [0, 0, 0.955], [0, 1.1, 1.0]], 0.006, 5), B.tali);
  A.tambah('handuk', kain((u, v) => { const a = (v - 0.5) * 2; return [a * 0.03 + 0.008 * Math.sin(u * 12), campur(0.12, 0.42, u), 0.968 - Math.abs(a) * 0.26]; }, 9, 9, 0.009), B.selimutGaris);
  for (const y of [-0.42, -0.28]) A.tambah('kaus_kaki', geser(selubungBaju([[0, 0, 0.034, 0.012], [-0.1, 0, 0.036, 0.016], [-0.17, 0.01, 0.045, 0.018], [-0.2, 0.03, 0.05, 0.014]], 0.1, y, 12), 0, y, 0.955), B.kanvasKrem);
  return A.selesai();
}
TITIK['tenda-prajurit'] = {
  duduk: [], berdiri: [],
  rebah: [orang(-0.38, 0, 0.17, 0, 'prajurit tidur'), orang(0.38, 0, 0.17, 0, 'prajurit membaca surat')],
  kamera: [kamera([0.13, -1.3, 0.72], [-0.1, 0.55, 0.12])],
};
BUKA['tenda-prajurit'] = ['bukaa'];

function tendaBundarDalam() {
  const A = new Aset(203, true);
  A.tambah('jerami', geser(bubut([[0, 0], [1.88, 0], [1.84, 0.02], [1.2, 0.03], [0, 0.034]], 30), 0, 0, 0), B.rumbia);
  A.tambah('karpet', geser(bubut([[0, 0.03], [1.02, 0.03], [1.0, 0.044], [0, 0.046]], 30), 0, 0, 0), merahKain);
  for (const r of [0.55, 0.9]) A.tambah('karpet_garis', geser(gelang(r, r + 0.035, 0.008, 30), 0, 0, 0.046), B.kanvasKrem);
  // tiga alas tidur melingkar menyusuri dinding
  [[20, B.selimut], [90, B.selimutCoklat], [160, merahKain]].forEach(([a, b], i) =>
    A.dalam([1.44 * Math.cos(a * RAD), 1.44 * Math.sin(a * RAD), 0.025], [0, 0, a + (i === 1 ? 180 : 0)], () => alasTidur(A, b, 1.62, 0.5, i === 0 ? 1 : 0)));
  // rak senapan melingkari tiang: dua cakram kayu bertakik
  for (const [z, r] of [[0.07, 0.25], [0.98, 0.17]]) {
    A.tambah('rak_cakram', geser(gelang(0.05, r, 0.045, 24), 0, 0, z), B.kayuTua);
    A.tambah('rak_bibir', geser(gelang(r - 0.012, r + 0.008, 0.07, 24), 0, 0, z + 0.01), B.kuningan);
  }
  senapan(A, [30, 90, 150, 210, 330].map((a) => [0.2 * Math.cos(a * RAD), 0.2 * Math.sin(a * RAD), 0.09, 6.5 * -1, 0, a + 90]), true);
  // peti perbekalan + lentera (kiri depan)
  taruh(A, [-1.12, -0.98, 0.03], 0, () => peti(A, 0, 0, 0, 0.72, 0.42, 0.4, -48));
  lentera(A, -1.2, -0.94, 0.45, 'r_lampu_kaca');
  A.dalam([-0.95, -1.02, 0.45], [0, 0, 30], () => { piring(A, [[0, 0, 0]], B.seng); A.tambah('roti', geser(bola(0.07, 0.05, 0.035, 14), 0, 0, 0.035), B.kayuMuda); });
  // meja lipat kecil + bangku (kanan depan)
  taruh(A, [1.0, -1.02, 0.03], 45, () => {
    mejaLipat(A, 0.72, 0.46, 0.6);
    lilin(A, -0.24, 0.1, 0.6, 0.15);
    lilin(A, -0.12, 0.14, 0.6, 0.09);
    A.dalam([0.08, 0.02, 0.6], [0, 0, 184], () => lembarPeta(A, 0.36, 0.28, 8));
    tempatTinta(A, 0.29, 0.13, 0.6);
    cangkir(A, [[0.3, -0.12, 0.6, 0, 0, 60]], B.kuningan);
  });
  taruh(A, [0.56, -0.58, 0.045], 45, () => bangkuKayu(A, 0.42, RAGAM, 0.42));
  // kain dan mantel di tali dari tiang ke dinding belakang
  A.tambah('tali_dalam', pipa([[0, 0.05, 2.1], [0, 0.55, 1.84], [0, 1.02, 1.62]], 0.009, 5), B.tali);
  A.tambah('kain_gantung', kain((u, v) => { const y = campur(0.4, 0.86, u); const a = (v - 0.5) * 2; return [a * 0.035 + 0.014 * Math.sin(u * 14) * Math.abs(a), y, 1.925 - (y - 0.4) * 0.5 - Math.abs(a) * 0.5]; }, 11, 11, 0.01), biruKain);
  A.tambah('kait_tiang', pipa([[-0.04, 0, 1.78], [-0.1, 0, 1.76], [-0.12, 0, 1.8]], 0.008, 6), B.besi);
  A.dalam([-0.13, 0, 1.73], [0, 0, -90], () => tasSelempang(A));
  tong(A, -0.55, -1.52, 0.03, 0.15, 0.4);
  sepatuBot(A, 0.98, 0.0, 0.05, 110);
  kendi(A, -0.72, -0.72, 0.045, 1);
  return A.selesai();
}
TITIK['tenda-bundar-kuno'] = {
  duduk: [orang(0.56, -0.58, 0.465, 45, 'juru tulis')],
  berdiri: [orang(0, -0.55, 0.05, 0, 'penjaga')],
  rebah: [orang(1.44 * Math.cos(20 * RAD), 1.44 * Math.sin(20 * RAD), 0.17, 20, 'prajurit'), orang(0, 1.44, 0.17, 270, 'prajurit'), orang(1.44 * Math.cos(160 * RAD), 1.44 * Math.sin(160 * RAD), 0.17, 160, 'prajurit')],
  kamera: [kamera([0.3, -2.3, 1.5], [-0.15, 0.7, 0.55]), kamera([0.75, 0.75, 1.35], [0.55, -1.2, 0.45])],
};
BUKA['tenda-bundar-kuno'] = ['bukaa'];

function garduRondaDalam() {
  const A = new Aset(204, true);
  const z = 0.518;
  A.tambah('tikar', kain((u, v) => [campur(-0.9, 0.42, u), campur(-0.86, 0.42, v), z + 0.006 + (u < 0.05 ? 0.012 : 0)], 9, 5, 0.008), B.rumbia);
  for (const y of [-0.8, -0.6, -0.4, -0.2, 0, 0.2, 0.36]) A.tambah('tikar_garis', geser(kotak(1.28, 0.022, 0.005), -0.23, y, z + 0.012), B.genteng2);
  // bangku panjang di dinding belakang
  taruh(A, [0.18, 0.66, z], 0, () => bangkuKayu(A, 1.3, RAGAM, 0.42));
  bantal(A, 0.66, 0.71, z + 0.48, 0.3, 0.26, 0.12, [0, 0, 8], B.selimut);
  bantal(A, -0.68, 0.2, z + 0.07, 0.42, 0.28, 0.12, [0, 0, 70], merahKain);
  // papan catur polos + bidak
  A.dalam([-0.3, -0.36, z + 0.014], [0, 0, 14], () => {
    A.tambah('catur_papan', geser(kotak(0.4, 0.4, 0.03, 0.006), 0, 0, 0.015), B.kayuTua);
    A.tambah('catur_muda', geser(kotak(0.352, 0.352, 0.004), 0, 0, 0.031), B.kayuMuda);
    const gelap = [];
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) gelap.push([-0.154 + i * 0.044, -0.154 + j * 0.044, 0.0335]);
    A.salin('catur_gelap', kotak(0.044, 0.044, 0.003), B.kayu, gelap);
    const bidak = bubut([[0, 0], [0.015, 0], [0.015, 0.006], [0.007, 0.012], [0.006, 0.028], [0.011, 0.034], [0.009, 0.045], [0, 0.049]], 10);
    const kisi = (l) => l.map(([i, j]) => [-0.154 + i * 0.044, -0.154 + j * 0.044, 0.035]);
    A.salin('bidak', bidak, B.kanvasKrem, kisi([[0, 0], [2, 0], [4, 0], [7, 0], [1, 1], [3, 2], [4, 3], [6, 1], [5, 1]]));
    A.salin('bidak', bidak, B.hitam, kisi([[0, 7], [3, 7], [5, 7], [7, 7], [1, 6], [2, 5], [4, 5], [6, 6], [7, 5]]));
    for (const [x, y, b] of [[0.26, 0.08, B.hitam], [0.27, 0.02, B.kanvasKrem], [-0.26, -0.1, B.kanvasKrem]]) A.salin('bidak', bidak, b, [[x, y, 0.004]]);
  });
  // kartu polos
  A.salin('kartu', kotak(0.055, 0.085, 0.003, 0.001), B.kertas, [[0.12, -0.52, 0, 0, 0, 20], [0.17, -0.5, 1, 0, 0, 5], [0.21, -0.55, 2, 0, 0, -14], [0.1, -0.64, 1, 0, 0, 70]].map(([x, y, k, , , r]) => [x, y, z + 0.017 + k * 0.003, 0, 0, r]));
  // termos, gelas, piring pisang goreng, senter
  termos(A, 0.62, 0.18, z);
  A.dalam([0.66, -0.08, z], [0, 0, 0], () => { piring(A, [[0, 0, 0]]); A.salin('gorengan', bola(0.045, 0.02, 0.016, 10), B.kayuMuda, [[-0.02, 0.02, 0.022, 0, 0, 20], [0.03, -0.01, 0.024, 0, 0, 80], [-0.01, -0.03, 0.022, 0, 0, -30], [0.0, 0.0, 0.045, 0, 0, 50]]); });
  cangkir(A, [[0.45, 0.12, z, 0, 0, 30], [0.42, -0.1, z, 0, 0, 200], [0.79, 0.12, z, 0, 0, 90]]);
  senter(A, -0.36, 0.72, z + 0.42, -20);
  kendi(A, -0.72, 0.72, z, 1.1);
  // pentungan dan tombak di sudut
  A.salin('pentungan', batang([0, 0, 0], [0, 0, 0.85], 0.017, 0.028, 9), B.kayu, [[0.86, 0.34, z, 0, 5, 0], [0.86, 0.46, z, 0, 5, 0]]);
  A.salin('pentungan_tali', pipa([[0.02, 0, 0.06], [0.05, 0, 0.0 + 0.02], [0.02, 0.02, 0.03]], 0.004, 4), B.tali, [[0.86, 0.34, z, 0, 5, 0]]);
  tombak(A, [[0.87, 0.88, z, 0, 0, 0]], 1.35);
  // sarung dan caping di dinding kiri
  A.tambah('sarung', kain((u, v) => { const a = (v - 0.35) / 0.65; const d = v < 0.35 ? ((0.35 - v) / 0.35) * 0.32 : a * 0.62; const x = 0.062 * Math.max(-1, Math.min(1, (v - 0.35) * 9)); return [-0.985 + x + 0.012 * Math.sin(u * 17), campur(-0.55, -0.1, u), 1.5 - 0.02 * Math.min(1, Math.abs(v - 0.35) * 9) - d]; }, 15, 21, 0.007), biruKain);
  for (const u of [0.18, 0.5, 0.82]) A.tambah('sarung_garis', kain((p, v) => { const y = campur(-0.55, -0.1, u) + (p - 0.5) * 0.05; return [-0.985 + 0.066 + 0.012 * Math.sin((u + (p - 0.5) * 0.11) * 17), y, 1.42 - v * 0.55]; }, 3, 5, 0.006), B.kanvasKrem);
  caping(A, 0.93, -0.32, 1.13, [0, -84, 0]);
  A.tambah('pasak_caping', silinder(0.008, 0.1, 8, 'x') + ` | move${P(0.92, -0.32, 1.33)}`, B.kayuTua);
  // lentera pada palang
  A.tambah('palang_lentera', geser(kotak(0.06, 2.0, 0.07, 0.006), -0.55, 0, 2.36), B.kayuTua);
  A.tambah('kait_lentera', pipa([[-0.55, 0.15, 2.34], [-0.55, 0.15, 2.22]], 0.007, 5), B.besi);
  lentera(A, -0.55, 0.15, 1.86, 'r_lampu_kaca');
  return A.selesai();
}
TITIK['gardu-ronda'] = {
  duduk: [orang(0.02, 0.6, 0.94, 0, 'peronda'), orang(-0.5, -1.02, 0.52, 0, 'peronda di tepi lantai')],
  berdiri: [orang(0.42, -0.62, 0.52, 0, 'penjaga')],
  kamera: [kamera([0.35, -2.7, 1.75], [-0.1, 0.3, 0.95]), kamera([-0.82, 0.85, 2.1], [0.25, -0.35, 0.6])],
};
BUKA['gardu-ronda'] = ['bukaa'];

// kisi papan pijak (duckboard) memanjang x
function kisiPijak(A, x, y, z, L, w, rz = 0) {
  A.dalam([x, y, z], [0, 0, rz], () => {
    for (const s of [-1, 1]) A.tambah('kisi_balok', geser(kotak(L, 0.05, 0.04), 0, s * (w / 2 - 0.08), 0.02), B.kayuTua);
    const n = Math.round(L / 0.13);
    A.salin('kisi_papan', kotak(0.1, w, 0.022, 0.004), B.kayuAbu, Array.from({ length: n }, (_, i) => [L * ((i + 0.5) / n - 0.5), 0, 0.051, 0, 0, A.antara(-1.5, 1.5)]));
  });
}
function jaringKamuflaseDalam() {
  const A = new Aset(205, true);
  // alas terpal dan kisi pijak
  A.tambah('alas', kain((u, v) => [campur(-1.55, 1.55, u), campur(-1.35, 1.85, v), 0.016 + 0.007 * Math.sin(u * 19) * Math.sin(v * 15)], 15, 13, 0.014), B.terpalCoklat);
  kisiPijak(A, 0, -1.65, 0, 2.0, 0.55);
  kisiPijak(A, 0.35, 0.62, 0.02, 1.5, 0.6, 0);
  // meja peta lipat di tengah
  taruh(A, [-0.1, -0.3, 0.025], 4, () => {
    mejaLipat(A, 1.35, 0.8, 0.77);
    A.dalam([0, 0, 0.771], [0, 0, -2], () => { lembarPeta(A, 1.1, 0.64, 12); pion(A, [[-0.3, 0.12, 0.008], [-0.12, 0.05, 0.008], [0.08, 0.14, 0.008], [0.2, -0.1, 0.008], [0.34, 0.02, 0.008]]); });
    kompas(A, 0.58, 0.28, 0.775, 10);
    teropong(A, -0.58, -0.28, 0.772, 40);
    cangkir(A, [[0.6, -0.25, 0.772, 0, 0, 70], [-0.6, 0.27, 0.772, 0, 0, 200]], B.kaleng);
  });
  // pos radio di kiri, operator menghadap -x
  taruh(A, [-1.42, 0.98, 0.025], 90, () => {
    mejaLipat(A, 1.0, 0.52, 0.72);
    A.dalam([-0.08, 0.05, 0.72], [0, 0, 0], () => radioMeja(A));
    A.tambah('aki', geser(kotak(0.3, 0.2, 0.22, 0.01), 0.05, 0.05, 0.11), B.hitam);
    for (const s of [-1, 1]) A.tambah('aki_kutub', geser(silinder(0.018, 0.03, 10), 0.05 + s * 0.09, 0.05, 0.235), B.kuningan);
  });
  taruh(A, [-0.72, 0.98, 0.09], -90, () => kursiLipat(A));
  // papan peta di belakang kanan
  taruh(A, [0.72, 1.5, 0.03], -12, () => papanPeta(A, 1.05, 0.75));
  // peti, drum air, jeriken, karung pasir di kanan
  peti(A, 1.35, 0.72, 0.03, 0.62, 0.42, 0.36, 92);
  peti(A, 1.35, 0.72, 0.4, 0.55, 0.38, 0.28, 86, B.kayuAbu, B.kayuAbu2);
  lentera(A, 1.32, 0.86, 0.7, 'r_lampu_kaca');
  helmBaja(A, 1.36, 0.56, 0.7, [0, 0, 60]);
  petiArsipTaruh(A, 1.42, -0.62, 0.03, -90);
  tong(A, 1.45, -1.25, 0.02, 0.21, 0.58);
  ember(A, 1.08, -1.15, 0.02, 0.9);
  senapan(A, [[-1.62, -0.5, 0.05, -9, 0, 90], [-1.62, -0.66, 0.05, -9, 0, 90], [-1.62, -0.82, 0.05, -9, 0, 90]]);
  A.tambah('sandar_senapan', geser(kotak(0.05, 0.62, 0.05, 0.006), -1.78, -0.66, 0.98), B.kayu);
  for (const y of [-0.93, -0.39]) A.tambah('sandar_senapan', batang([-1.78, y, 0], [-1.78, y, 1.02], 0.022, 0.02, 8), B.kayuTua);
  // tanggul karung pasir rendah di dua sisi depan
  for (const s of [-1, 1])
    for (let r = 0; r < 3; r++)
      for (let i = 0; i < 2 - (r === 2 ? 1 : 0); i++) karung(A, s * (1.55 + i * 0.62 + r * 0.27), -2.42 + r * 0.02, 0.0 + r * 0.17, A.antara(-5, 5), 0.64, 0.38, 0.2, (i + r) % 2 ? B.karung : B.karungTua);
  taruh(A, [1.08, -0.05, 0.03], -98, () => kursiLipat(A));
  taruh(A, [-1.3, 1.72, 0.03], 20, () => ransel(A));
  // kabel telepon dari radio menuju keluar
  A.tambah('kabel_lapangan', pipa(lengkung([[-1.62, 0.8, 0.75], [-1.72, 0.6, 0.3], [-1.6, 0.1, 0.03], [-1.45, -1.0, 0.03], [-0.95, -1.95, 0.02], [-0.8, -2.7, 0.015]], 3), 0.008, 5), B.hitam);
  return A.selesai();
}
function petiArsipTaruh(A, x, y, z, rz) {
  A.dalam([x, y, z], [0, 0, rz], () => petiArsip(A, 0.56, 0.36, 0.32));
}
TITIK['jaring-kamuflase'] = {
  duduk: [orang(-0.72, 0.98, 0.54, -90, 'operator radio'), orang(1.08, -0.05, 0.48, -98, 'perwira')],
  berdiri: [orang(-0.15, 0.4, 0.04, 0, 'komandan'), orang(0.35, -1.65, 0.07, 0, 'penjaga')],
  kamera: [kamera([0.7, -2.35, 1.6], [-0.35, 0.7, 0.75]), kamera([-1.5, -1.65, 1.75], [0.8, 0.8, 0.6])],
};
BUKA['jaring-kamuflase'] = ['bukaa'];

function menaraBambuDalam() {
  const A = new Aset(206, true);
  const z = 3.55;
  A.tambah('tikar', kain((u, v) => [campur(-0.88, 0.18, u), campur(-0.28, 0.9, v), z + 0.008 + 0.004 * Math.sin(u * 9)], 7, 5, 0.01), B.rumbia);
  for (const y of [-0.2, -0.1, 0.72, 0.82]) A.tambah('tikar_garis', geser(kotak(1.03, 0.025, 0.006), -0.35, y, z + 0.018), B.genteng2);
  bantal(A, -0.68, 0.7, z + 0.08, 0.36, 0.26, 0.12, [0, 0, 80], merahKain);
  // bangku jaga
  taruh(A, [-0.42, 0.3, z + 0.012], 0, () => bangkuKayu(A, 0.5, RAGAM, 0.42));
  // kentongan di blandar depan kiri + pemukul
  A.dalam([-0.62, -0.9, 5.3], [0, 0, 0], () => kentongan(A));
  A.tambah('pemukul', batang([-0.36, -0.93, 4.5], [-0.36, -0.93, 4.16], 0.016, 0.022, 8), B.kayuMuda);
  A.tambah('pemukul_tali', pipa([[-0.36, -0.93, 4.49], [-0.35, -0.97, 4.55], [-0.36, -1.02, 4.53]], 0.005, 4), B.tali);
  // tombak dan busur di sudut kanan depan
  tombak(A, [[0.8, -0.72, z, 6, 5, 20], [0.86, -0.6, z, 5, 5, 80], [0.7, -0.82, z, 7, 3, -10]], 1.45);
  // teropong di atas peti kecil, kendi, bekal, tali
  peti(A, 0.72, 0.02, z, 0.42, 0.34, 0.3, 90);
  teropong(A, 0.72, 0.08, z + 0.32, 100);
  cangkir(A, [[0.68, -0.1, z + 0.32, 0, 0, 40]], B.genteng);
  kendi(A, -0.76, 0.02, z + 0.015, 1.15);
  gulungTali(A, -0.7, -0.6, z + 0.005, 0.17);
  gulungTali(A, -0.7, -0.6, z + 0.09, 0.15);
  caping(A, -0.93, 0.42, 4.2, [0, 82, 0]);
  A.dalam([-0.3, 0.75, z + 0.015], [0, 0, 20], () => {
    A.tambah('bakul', bubut([[0, 0], [0.11, 0], [0.15, 0.14], [0.14, 0.14], [0.1, 0.012], [0, 0.012]], 18), B.isiBambu);
    for (const h of [0.05, 0.1, 0.14]) A.tambah('bakul_lilit', geser(cincin(0.117 + h * 0.24, 0.007, 18, 4), 0, 0, h), B.bambuTua);
    A.salin('ubi', bola(0.05, 0.03, 0.028, 10), B.kayu, [[-0.04, 0.02, 0.1, 0, 0, 20], [0.04, -0.02, 0.11, 0, 0, 90], [0.0, 0.05, 0.12, 0, 0, -30]]);
  });
  // lentera di palang tengah
  A.tambah('palang_lentera', batang([-0.98, 0.0, 5.27], [0.98, 0.0, 5.27], 0.032, 0.03, 9), B.bambuTua);
  A.tambah('kait_lentera', pipa([[0.42, 0, 5.24], [0.42, 0, 5.17]], 0.007, 5), B.besi);
  lentera(A, 0.42, 0, 4.82, 'r_lampu_kaca', 0.95);
  return A.selesai();
}
TITIK['menara-bambu'] = {
  duduk: [orang(-0.42, 0.24, 3.98, 0, 'peronda')],
  berdiri: [orang(0.2, -0.5, 3.55, 0, 'pengintai')],
  kamera: [kamera([0.2, -0.75, 5.0], [-0.3, 0.6, 4.0]), kamera([-0.7, 0.85, 5.2], [0.45, -0.5, 3.95])],
};
BUKA['menara-bambu'] = ['bukaa'];

function gerbangKayuDalam() {
  const A = new Aset(207, true);
  const z = 3.377;
  taruh(A, [-1.38, 0.82, z], 90, () => rakSenapan(A, 4, true, { a: B.kayu, b: B.kulitKayu, c: B.papan }));
  // rak tombak di kanan depan: dua palang bertakik
  for (const h of [0.35, 1.05]) A.tambah('rak_tombak', geser(kotak(0.07, 0.72, 0.06, 0.008), 1.5, 0.42, z + h), B.kayuTua);
  for (const y of [0.09, 0.75]) A.tambah('rak_tombak_tiang', geser(kotak(0.06, 0.05, 1.12, 0.006), 1.53, y, z + 0.56), B.kayuTua);
  tombak(A, [0.18, 0.34, 0.5, 0.66].map((y) => [1.42, y, z, 0, 2, 90]), 1.3);
  // tong air + gayung
  tong(A, -1.35, 1.66, z, 0.23, 0.6, B.kayu, false);
  A.tambah('tong_air', geser(silinder(0.165, 0.01, 20), -1.35, 1.66, z + 0.585), biruKain);
  A.tambah('gayung', batang([-1.3, 1.6, z + 0.6], [-1.05, 1.38, z + 0.78], 0.011, 0.011, 7), B.kayuMuda);
  A.tambah('gayung_mangkuk', geser(bola(0.055, 0.055, 0.04, 12), -1.33, 1.63, z + 0.6), B.kayu);
  // peti + lentera + batu lempar
  peti(A, -0.3, 1.62, z, 0.75, 0.42, 0.4, 0, B.papan2, B.kayuTua);
  lentera(A, -0.5, 1.62, z + 0.43, 'r_lampu_kaca');
  helmKerucut(A, -0.12, 1.62, z + 0.43);
  const batu = [[-0.62, 0.05, 0.1], [-0.4, 0.02, 0.09], [-0.52, 0.22, 0.095], [-0.51, 0.1, 0.24], [-0.75, 0.2, 0.08]];
  batu.forEach(([x, y, h], i) => A.tambah('batu_lempar', geser(batuan(0.115, 0.1, 0.09, 400 + i, 2, 0.18), x, y, z + h - 0.01), [B.batu, B.batu2][i % 2]));
  // bangku jaga
  taruh(A, [0.45, 1.05, z], 0, () => bangkuKayu(A, 0.8, RAGAM, 0.42));
  // lonceng pada palang
  A.tambah('palang_lonceng', batang([-1.72, -0.2, 4.93], [1.72, -0.2, 4.93], 0.045, 0.04, 9), B.kulitKayu2);
  A.bagian('lonceng', () => A.dalam([-0.72, -0.2, 4.93], [0, 0, 0], () => {
    A.tambah('gantung', geser(putar(cincin(0.06, 0.012, 16, 5), 0, 90, 0), 0, 0, 0), B.besiTua);
    A.tambah('badan', bubut([[0, -0.05], [0.035, -0.055], [0.07, -0.09], [0.088, -0.17], [0.1, -0.24], [0.135, -0.3], [0.125, -0.305], [0.09, -0.25], [0.076, -0.17], [0.06, -0.1], [0, -0.09]], 24), B.kuningan);
    A.tambah('lidah', batang([0, 0, -0.09], [0, 0, -0.3], 0.008, 0.012, 7) + ` | add(${geser(bola(0.026, 0.026, 0.026, 10), 0, 0, -0.31)})`, B.besiTua);
    A.tambah('tali', pipa([[0, 0, -0.33], [0.01, 0, -0.45], [0, 0, -0.56]], 0.007, 5) + ` | add(${geser(bola(0.018, 0.018, 0.026, 8), 0, 0, -0.57)})`, B.tali);
  }));
  // obor di dua tiang depan
  for (const s of [-1, 1]) {
    A.tambah('kait_obor', geser(gelang(0.03, 0.045, 0.04, 12), s * 1.42, -0.16, 4.42) + ` | add(${geser(kotak(0.16, 0.03, 0.03), s * 1.52, -0.13, 4.42)})`, B.besiTua);
    A.tambah('obor', batang([s * 1.42, -0.16, 4.08], [s * 1.42, -0.16, 4.62], 0.017, 0.026, 9), B.kayu);
    A.tambah('obor_lilit', geser(silinder(0.04, 0.12, 12), s * 1.42, -0.16, 4.64), B.karungTua);
    lidahApi(A, 'r_api', s * 1.42, -0.16, 4.67, 0.33, 5);
  }
  // busur dan tabung panah di pagar kanan belakang
  gulungTali(A, 1.62, 1.15, z + 1.03, 0.16, [0, 90, 0]);
  A.dalam([0.55, 1.75, z], [0, 0, 0], () => { karung(A, -0.03, 0.0, 0, 6, 0.62, 0.38, 0.22); });
  return A.selesai();
}
// topi jerami kerucut kecil
function helmKerucut(A, x, y, z) {
  caping(A, x, y, z, [0, 0, 20]);
}
TITIK['gerbang-benteng-kayu'] = {
  duduk: [orang(0.45, 1.02, 3.8, 0, 'penjaga istirahat')],
  berdiri: [orang(0.1, 0.26, 3.38, 0, 'penjaga gerbang'), orang(0.98, 0.42, 3.38, 10, 'penjaga gerbang')],
  kamera: [kamera([1.15, 2.6, 5.0], [-0.55, 0.2, 3.9]), kamera([1.45, 1.9, 5.0], [-1.2, 0.85, 3.8])],
};
BUKA['gerbang-benteng-kayu'] = ['bukaa'];

function gerobakDalam() {
  const A = new Aset(208, true);
  const z = 0.895;
  // depan: karung beras; tengah: peti, tong, panci; belakang: selimut, gulungan, tempat duduk penumpang
  karung(A, -0.28, -1.17, z, 88, 0.72, 0.44, 0.26);
  karung(A, 0.28, -1.15, z, 93, 0.72, 0.44, 0.26, B.karungTua);
  karung(A, 0.02, -1.15, z + 0.23, 90, 0.7, 0.45, 0.24);
  peti(A, -0.28, -0.38, z, 0.52, 0.66, 0.4, 0, B.papan, B.papan2);
  peti(A, -0.29, -0.42, z + 0.41, 0.46, 0.5, 0.26, 3, B.kayuAbu, B.kayuAbu2);
  tong(A, 0.32, -0.5, z, 0.22, 0.58);
  tong(A, 0.33, -0.02, z, 0.19, 0.46, B.kayuAbu);
  panci(A, 0.33, -0.02, z + 0.45, 0.15, 0.16, B.besiTua, true);
  A.dalam([-0.29, -0.42, z + 0.69], [0, 0, 0], () => { panci(A, -0.05, 0.08, 0, 0.12, 0.12, B.kaleng); piring(A, [[0.1, -0.12, 0, 0, 0, 0], [0.1, -0.12, 0.012, 0, 0, 0], [0.1, -0.12, 0.024, 0, 0, 0]], B.kaleng); });
  peti(A, -0.3, 0.42, z, 0.5, 0.72, 0.36, 0, B.papan2, B.kayuTua);
  selimutLipat(A, -0.3, 0.42, z + 0.39, 1, 90);
  karung(A, 0.3, 0.62, z, 90, 0.66, 0.42, 0.24, B.karungTua);
  selimutLipat(A, 0.3, 1.2, z, 4, 0);
  gulungan(A, -0.28, 1.12, z, 90, 0.62, 0.12, B.selimut);
  gulungan(A, -0.28, 1.1, z + 0.22, 86, 0.6, 0.11, B.selimutCoklat);
  gulungTali(A, 0.3, 0.6, z + 0.25, 0.15);
  A.salin('jagung', bola(0.028, 0.085, 0.026, 10), B.kuningan, [[0.1, 0.2, z + 0.03, 0, 0, 30], [0.14, 0.24, z + 0.03, 0, 0, 80], [0.08, 0.28, z + 0.03, 0, 0, -20]]);
  // sekop dan beliung diikat di dinding dalam
  A.tambah('beliung', batang([0.58, 0.35, z + 0.45], [0.58, 1.35, z + 0.45], 0.016, 0.018, 8), B.kayuMuda);
  A.tambah('beliung_besi', pipa(lengkung([[0.575, 1.3, z + 0.24], [0.575, 1.34, z + 0.36], [0.575, 1.35, z + 0.45], [0.575, 1.34, z + 0.54], [0.575, 1.3, z + 0.64]], 2), 0.018, 6), B.besi);
  for (const y of [0.55, 1.1]) A.tambah('kait_beliung', geser(kotak(0.06, 0.03, 0.06), 0.605, y, z + 0.45), B.kulit);
  // lentera dalam gantung di busur tengah
  A.tambah('tali_lentera', pipa([[0, 0.72, 2.52], [0, 0.72, 2.42]], 0.006, 5), B.tali);
  lentera(A, 0, 0.72, 2.08, 'r_lampudalam_kaca', 0.9);
  return A.selesai();
}
TITIK['gerobak-perbekalan'] = {
  duduk: [orang(-0.24, -2.12, 1.42, 0, 'kusir'), orang(0.26, -2.12, 1.42, 0, 'pengawal'), orang(-0.13, 0.4, 1.35, 90, 'penumpang')],
  berdiri: [],
  kamera: [kamera([0.0, 2.55, 2.35], [0, -0.4, 1.15]), kamera([0.42, -1.66, 2.25], [-0.1, 0.8, 0.95])],
};
BUKA['gerobak-perbekalan'] = ['bukaa'];

/* ------------------------------------------------------------------ isi rumah */
function kursiTamu(A, bahan = merahKain, R = RAGAM_ABU) {
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) A.tambah('tamu_kaki', geser(kerucut(0.02, 0.03, 0.14, 8), sx * 0.34, sy * 0.25, 0.07), R.b);
  A.tambah('tamu_rangka', geser(kotak(0.82, 0.6, 0.14, 0.03), 0, 0, 0.2), bahan);
  A.tambah('tamu_jok', geser(kotak(0.66, 0.54, 0.16, 0.05), 0, -0.04, 0.36), bahan);
  A.tambah('tamu_sandar', geser(putar(kotak(0.78, 0.15, 0.62, 0.05), -9, 0, 0), 0, 0.29, 0.66), bahan);
  for (const s of [-1, 1]) {
    A.tambah('tamu_lengan', geser(kotak(0.12, 0.6, 0.28, 0.03), s * 0.39, -0.01, 0.38), bahan);
    A.tambah('tamu_gulung', geser(silinder(0.075, 0.6, 12, 'y'), s * 0.4, -0.01, 0.53), bahan);
    A.tambah('tamu_kayu', geser(silinder(0.05, 0.015, 12, 'y'), s * 0.4, -0.315, 0.53), R.a);
  }
}
function karpet(A, w, d, bahan = merahKain, kerut = 0.012) {
  A.tambah('karpet', kain((u, v) => [campur(-w / 2, w / 2, u), campur(-d / 2, d / 2, v), 0.012 + kerut * (1 + Math.sin(u * 13 + v * 5)) * 0.5], 12, 5, 0.012), bahan);
  for (const k of [0.41]) for (const s of [-1, 1]) {
    A.tambah('karpet_lis', kain((u, v) => [campur(-w * k, w * k, u), s * d * k + (v - 0.5) * 0.03, 0.021 + kerut * (1 + Math.sin((0.5 + (u - 0.5) * 2 * k) * 13 + (0.5 + s * k) ** 5)) * 0.5], 10, 2, 0.008), B.kanvasKrem);
  }
  A.salin('karpet_rumbai', kotak(0.05, 0.008, 0.006), B.kanvasKrem, [-1, 1].flatMap((s) => barisan(-d / 2 + 0.03, d / 2 - 0.03, Math.round(d / 0.07)).map((y) => [s * (w / 2 + 0.02), y, 0.012])));
}
function jamDinding(A, r = 0.15) {
  A.tambah('jam', putar(bubut([[0, 0], [r, 0], [r + 0.02, 0.02], [r + 0.01, 0.05], [r - 0.01, 0.05], [r - 0.015, 0.032], [0, 0.032]], 26), 90, 0, 0), B.kayuTua);
  A.tambah('jam_muka', geser(silinder(r - 0.015, 0.006, 24, 'y'), 0, -0.035, 0), B.kertas);
  A.salin('jam_garis', geser(kotak(0.008, 0.004, 0.022), 0, 0, r - 0.034), B.hitam, barisan(0, 330, 12).map((a) => [0, -0.039, 0, 0, a, 0]));
  A.tambah('jam_jarum', gabung([putar(geser(kotak(0.008, 0.004, r * 0.72), 0, 0, r * 0.32), 0, 52, 0), putar(geser(kotak(0.012, 0.004, r * 0.5), 0, 0, r * 0.2), 0, -65, 0)]) + ' | move(0,-0.043,0)', B.hitam);
}
function koper(A, bahan = B.kulit) {
  A.tambah('koper', geser(kotak(0.55, 0.36, 0.17, 0.02), 0, 0, 0.085), bahan);
  A.tambah('koper_lis', geser(kotak(0.558, 0.368, 0.012), 0, 0, 0.11), B.kayuTua);
  for (const s of [-1, 1]) {
    A.tambah('koper_sabuk', geser(kotak(0.035, 0.374, 0.178), s * 0.16, 0, 0.085), B.kayuTua);
    A.tambah('koper_kunci', geser(kotak(0.035, 0.012, 0.045, 0.003), s * 0.16, -0.19, 0.1), B.kuningan);
  }
  A.tambah('koper_gagang', pipa([[-0.07, -0.185, 0.09], [-0.05, -0.235, 0.09], [0.05, -0.235, 0.09], [0.07, -0.185, 0.09]], 0.01, 6), B.kulit);
}
function pecahPiring(A, x, y, z, n = 8, r = 0.35) {
  const keping = pelat([[0, 0], [0.09, 0.01], [0.075, 0.05], [0.03, 0.075]], -0.004, 0.004);
  A.salin('pecahan_piring', keping, enamel, Array.from({ length: n }, () => { const a = A.antara(0, 6.28); const q = r * Math.sqrt(A.acak()); return [x + q * Math.cos(a), y + q * Math.sin(a), z + 0.012, A.antara(-14, 14), A.antara(-14, 14), A.antara(0, 360), A.antara(0.6, 1.2), A.antara(0.6, 1.2), 1]; }));
}
// reruntuhan kecil di lantai: bata, serpih plester, kerikil
function debuLantai(A, x, y, z, rx, ry, n, pijak = []) {
  serakBata(A, jauhi(titikAcak(A, n, x, y, rx, ry), pijak), () => z);
  A.salin('serpih_plester', pelat([[-0.08, -0.04], [0.03, -0.07], [0.09, 0.0], [0.04, 0.06], [-0.05, 0.05]], -0.01, 0.01), B.plester, jauhi(titikAcak(A, n * 2, x, y, rx, ry), pijak).map(([a, b]) => [a, b, z + 0.014, A.antara(-8, 8), A.antara(-8, 8), A.antara(0, 360), A.antara(0.5, 1.5), A.antara(0.5, 1.5), 1]));
}

function tembokRobohDalam() {
  const A = new Aset(216, true);
  const z = 0.122;
  A.dalam([-0.75, -0.35, z], [0, 0, 5], () => karpet(A, 1.5, 0.85, merahKain, 0.02));
  // meja patah: dua kaki depan tertekuk, papan miring; barang meluncur ke lantai
  A.dalam([-1.3, -0.86, z], [0, 0, 4], () => {
    A.dalam([0, 0, 0.44], [-20, 4, 0], () => {
      for (let i = 0; i < 4; i++) A.tambah('meja_patah', papanPatah([-0.38, -0.21 + i * 0.14, 0.02], [0.38 - (i === 2 ? 0.18 : 0), -0.21 + i * 0.14, 0.02], 0.13, 0.03, A.acak), i % 2 ? B.kayuAbu : B.papan2);
      A.tambah('meja_rusuk', geser(kotak(0.68, 0.03, 0.09), 0, 0.2, -0.04), B.kayuTua);
    });
    for (const s of [-1, 1]) A.tambah('meja_kaki', balok([s * 0.31, 0.23, 0], [s * 0.31, 0.2, 0.5], 0.055, 0.055), B.kayuTua);
    A.tambah('meja_kaki', papanPatah([0.3, -0.34, 0.03], [-0.1, -0.42, 0.03], 0.055, 0.055, A.acak), B.kayuTua);
  });
  A.dalam([-1.45, -0.28, z + 0.05], [0, 82, 30], () => A.tambah('teko', bubut([[0, -0.08], [0.08, -0.08], [0.085, -0.05], [0.065, 0.05], [0.03, 0.08], [0.015, 0.1], [0, 0.1]], 16), B.kaleng));
  pecahPiring(A, -1.25, -0.35, z, 9, 0.28);
  // rak dinding miring di sebelah jendela + pot dan buku tersisa
  A.dalam([-1.42, -1.13, 1.55], [0, 7, 180], () => {
    A.tambah('rak_dinding', geser(kotak(0.5, 0.18, 0.025, 0.004), 0, 0, 0), B.kayu);
    for (const s of [-1, 1]) A.tambah('rak_siku', `${pelat([[0, 0], [0.14, 0], [0, -0.14]], -0.012, 0.012)} | rot(90,0,-90) | move${P(s * 0.17, 0.09, -0.012)}`, B.besiTua);
    buku(A, [[-0.14, 0.0, 0.1, 0, -90, 0, 0.17, 0.13, 0.03], [-0.1, 0.0, 0.11, 0, -90, 0, 0.19, 0.13, 0.035], [-0.05, 0, 0.095, 0, -74, 0, 0.17, 0.13, 0.03]]);
    A.tambah('pot', geser(bubut([[0, 0], [0.04, 0], [0.055, 0.09], [0.045, 0.09], [0.032, 0.01], [0, 0.01]], 14), 0.13, 0, 0.012), B.genteng);
  });
  A.dalam([-1.42, -1.19, 2.15], [0, -11, 180], () => bingkaiGambar(A, 0.42, 0.34));
  A.dalam([0.38, -1.19, 1.62], [0, 0, 180], () => jamDinding(A, 0.14));
  // rak buku rendah menempel dinding samping, sebagian buku jatuh
  A.dalam([-1.53, 0.86, z - 0.01], [0, 0, 90], () => rakBuku(A, 0.7, 1.15, RAGAM_ABU, 0.35));
  buku(A, [[-1.2, 0.62, 0.14, 0, 0, 30, 0.2, 0.15, 0.035], [-1.05, 0.95, 0.14, 0, 6, 100, 0.19, 0.14, 0.04], [-0.95, 0.75, 0.14, 4, 0, 160, 0.21, 0.15, 0.03], [-1.12, 0.86, 0.165, 9, 0, 70, 0.2, 0.15, 0.03], [-0.98, 0.5, 0.14, 0, 0, 10, 0.2, 0.15, 0.03]]);
  // kursi terguling dan kursi yang masih berdiri di dekat jendela
  A.dalam([0.55, 0.78, 0.24], [0, 90, 35], () => kursiKayu(A, RAGAM_ABU));
  A.dalam([-0.4, 0.92, z], [0, 0, 160], () => kursiKayu(A, RAGAM_ABU));
  A.dalam([-1.25, 1.42, 0.3], [6, -9, 20], () => koper(A));
  A.dalam([-0.05, -1.0, z], [0, 0, 0], () => A.tambah('pecah_kaca_lantai', gabung([[0, 0, 0], [-0.4, 0.12, 60], [-0.65, -0.03, 140], [0.18, 0.1, 200]].map(([x, y, r]) => geser(putar(pelat([[0, 0], [0.12, 0.02], [0.05, 0.09]], 0.002, 0.007), 0, 0, r), x, y, 0))), B.kacaBening));
  // tirai sobek masih tergantung di atas jendela (sisi dalam)
  A.tambah('batang_tirai', batang([-1.12, -1.17, 2.2], [0.04, -1.17, 2.16], 0.012, 0.012, 8), B.kayuTua);
  A.tambah('tirai_sobek', kain((u, v) => [-1.08 + u * 0.3 + 0.02 * Math.sin(v * 7), -1.14 + 0.02 * Math.sin(u * 13), 2.18 - v * (0.95 + 0.2 * Math.sin(u * 7 + 1))], 13, 9, 0.006), B.selimutGaris);
  helmBaja(A, -0.2, 0.55, 0.12, [0, 14, 40]);
  return A.selesai();
}
TITIK['tembok-roboh-bata'] = {
  duduk: [orang(-0.4, 0.93, 0.572, 160, 'pengungsi')],
  berdiri: [orang(-0.5, -0.9, 0.12, 0, 'prajurit di jendela')],
  kamera: [kamera([1.3, 1.7, 1.65], [-1.0, -0.7, 0.7]), kamera([-0.35, -2.7, 1.75], [-1.0, 0.8, 0.6])],
};
BUKA['tembok-roboh-bata'] = [];

function rumahHancurDalam() {
  const A = new Aset(217, true);
  const z = 0.12;
  const L2 = 3.02;
  /* --- DAPUR + MEJA MAKAN (kamar kiri) --- */
  // tungku besi menempel dinding kiri, muka ke +x, pipa ke dinding
  taruh(A, [-3.24, -1.2, z], 90, () => {
    A.tambah('kompor_badan', geser(kotak(0.95, 0.6, 0.62, 0.012), 0, 0, 0.47), B.besiTua);
    A.tambah('kompor_atas', geser(kotak(1.02, 0.68, 0.05, 0.012), 0, 0, 0.805), B.besi);
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) A.tambah('kompor_kaki', geser(kerucut(0.025, 0.045, 0.16, 8), sx * 0.4, sy * 0.24, 0.08), B.besiTua);
    for (const [x, w] of [[-0.26, 0.36], [0.2, 0.44]]) {
      A.tambah('kompor_pintu', geser(kotak(w, 0.03, 0.34, 0.01), x, -0.31, 0.5), B.besi);
      A.tambah('kompor_gagang', geser(silinder(0.012, w * 0.5, 8, 'x'), x, -0.35, 0.62), B.kuningan);
    }
    for (const [x, y] of [[-0.25, -0.12], [0.22, -0.12], [-0.25, 0.17], [0.22, 0.17]]) A.tambah('kompor_mata', geser(gelang(0.05, 0.1, 0.014, 18), x, y, 0.832), B.besiTua);
    panci(A, 0.22, -0.12, 0.83, 0.13, 0.15, B.kaleng, true);
    A.tambah('wajan', geser(bubut([[0, 0], [0.1, 0], [0.14, 0.045], [0.13, 0.045], [0.095, 0.01], [0, 0.01]], 18), -0.25, -0.1, 0.835) + ` | add(${batang([-0.36, -0.18, 0.87], [-0.56, -0.32, 0.92], 0.01, 0.012, 6)})`, B.besiTua);
    A.tambah('pipa_asap', pipa([[0.34, 0.2, 0.82], [0.34, 0.2, 1.7], [0.34, 0.27, 1.86], [0.34, 0.42, 1.9]], 0.06, 12), B.besiTua);
    // palang gantungan panci di dinding
    A.tambah('palang_panci', geser(silinder(0.012, 0.8, 8, 'x'), -0.2, 0.3, 1.62), B.besi);
    const panciGantung = gabung([putar(bubut([[0, 0], [0.1, 0], [0.108, 0.06], [0.096, 0.06], [0.09, 0.01], [0, 0.01]], 16), 90, 0, 0), batang([0, -0.02, 0.09], [0, 0, 0.23], 0.008, 0.008, 6)]);
    A.salin('panci_gantung', panciGantung, B.kaleng, [[-0.48, 0.29, 1.4], [-0.22, 0.29, 1.36, 0, 0, 0, 1.18, 1, 1.18], [0.05, 0.29, 1.44, 0, 0, 0, 0.8, 1, 0.8]]);
  });
  // meja dapur + bak cuci di bawah jendela belakang
  taruh(A, [-2.75, 2.45, z], 0, () => {
    A.tambah('dapur_lemari', geser(kotak(1.45, 0.5, 0.78, 0.008), 0, 0, 0.39), B.kayuAbu);
    A.tambah('dapur_papan', geser(kotak(1.52, 0.56, 0.045, 0.008), 0, -0.01, 0.8), B.papan2);
    for (const x of [-0.48, 0, 0.48]) { A.tambah('dapur_pintu', geser(kotak(0.42, 0.025, 0.6, 0.008), x, -0.255, 0.4), B.kayu); A.tambah('dapur_kenop', geser(bola(0.016, 0.018, 0.016, 8), x + 0.16, -0.28, 0.5), B.kuningan); }
    A.tambah('bak_cuci', geser(`${kotak(0.52, 0.4, 0.2, 0.02)} | cut(${geser(kotak(0.44, 0.32, 0.2), 0, 0, 0.04)})`, 0.35, 0, 0.88), enamel);
    A.tambah('keran', pipa(lengkung([[0.35, 0.22, 0.98], [0.35, 0.22, 1.2], [0.35, 0.14, 1.28], [0.35, 0.05, 1.2]], 3), 0.014, 7), B.kuningan);
    piring(A, [[-0.3, 0.02, 0.825], [-0.3, 0.02, 0.838], [-0.29, 0.03, 0.851, 0, 0, 0]]);
    cangkir(A, [[-0.55, 0.05, 0.825, 0, 0, 40], [-0.5, -0.1, 0.862, 90, 0, 60]]);
    botol(A, -0.62, 0.16, 0.825, 0.035, 0.2, B.kaca);
  });
  // lemari piring berambalan terbuka, muka ke -x
  taruh(A, [-2.03, 1.55, z], -90, () => {
    lemari(A, 1.0, 0.32, 0.92, { R: RAGAM_ABU });
    for (const s of [-1, 1]) A.tambah('rakpiring_sisi', geser(kotak(0.03, 0.24, 0.95), s * 0.48, 0.03, 1.38), B.kayuAbu2);
    for (const h of [1.2, 1.52, 1.84]) A.tambah('rakpiring_papan', geser(kotak(0.98, 0.25, 0.025), 0, 0.03, h), B.kayuAbu);
    A.salin('piring_berdiri', putar(bubut([[0, 0], [0.06, 0], [0.105, 0.018], [0.108, 0.022], [0.06, 0.007], [0, 0.007]], 18), 78, 0, 0), enamel, [[-0.34, 0.11, 1.32], [-0.1, 0.11, 1.32], [0.33, 0.11, 1.32], [-0.22, 0.11, 1.64], [0.05, 0.11, 1.64]]);
    cangkir(A, [[0.14, 0, 1.213, 0, 0, 200], [0.28, 0.0, 1.533, 0, 0, 220], [0.38, 0.02, 1.533, 0, 0, 260]]);
  });
  pecahPiring(A, -2.55, 1.35, z, 14, 0.4);
  // meja makan dengan taplak setengah terseret; satu kursi terguling
  taruh(A, [-2.75, 0.62, z], 90, () => {
    mejaKayu(A, 1.05, 0.72, 0.75, { R: RAGAM_ABU });
    A.tambah('taplak', kain((u, v) => { const x = campur(-0.46, 0.2, u); const y = campur(-0.62, 0.2, v); const lewat = Math.max(0, -0.375 - y); return [x + 0.015 * Math.sin(v * 9), Math.max(y, -0.385 - 0.02 * Math.sin(u * 17) * Math.min(1, lewat * 9)), 0.762 - lewat * 1.7 + 0.004 * Math.sin(u * 15)]; }, 9, 12, 0.008), B.kanvasKrem);
    piring(A, [[-0.2, -0.12, 0.768], [0.35, 0.12, 0.752]]);
    A.tambah('tempat_lilin', geser(bubut([[0, 0], [0.05, 0], [0.02, 0.02], [0.015, 0.11], [0.03, 0.13], [0, 0.13]], 14), 0.02, 0.1, 0.766), B.kuningan);
    A.tambah('lilin', geser(silinder(0.012, 0.09, 10), 0.02, 0.1, 0.935), B.kanvasKrem);
    A.tambah('roti', geser(bola(0.12, 0.06, 0.05, 14), -0.28, 0.13, 0.81), B.kayuMuda);
  });
  taruh(A, [-2.75, -0.08, z], 180, () => kursiKayu(A, RAGAM_ABU));
  A.dalam([-2.65, 1.62, z + 0.21], [90, 0, 25], () => A.dalam([0, 0, -0.3], [0, 0, 0], () => kursiKayu(A, RAGAM_ABU)));
  ember(A, -3.4, -1.98, z, 1);
  tempayan(A, -3.3, -2.45, z, 0.95, B.batu3);
  peti(A, -2.55, -2.45, z, 0.6, 0.42, 0.36, 6, B.kayuAbu, B.kayuAbu2);

  /* --- RUANG TAMU (tengah) --- */
  taruh(A, [-0.75, 0.55, z], 4, () => karpet(A, 1.5, 1.35, merahKain, 0.015));
  taruh(A, [-1.52, 1.1, z], 90, () => rakBuku(A, 0.95, 1.75, RAGAM_ABU, 0.35));
  taruh(A, [-0.72, 1.22, z + 0.02], 8, () => kursiTamu(A, B.selimut));
  taruh(A, [0.27, 0.66, z + 0.02], -62, () => kursiTamu(A, B.selimut));
  taruh(A, [-0.68, 0.42, z + 0.02], 12, () => {
    A.tambah('meja_teh', geser(silinder(0.32, 0.03, 26), 0, 0, 0.47), B.kayu);
    A.tambah('meja_teh_tiang', geser(bubut([[0, 0.05], [0.045, 0.05], [0.03, 0.2], [0.04, 0.34], [0.09, 0.455], [0, 0.455]], 14), 0, 0, 0), B.kayuTua);
    for (const a of [90, 210, 330]) A.tambah('meja_teh_kaki', balok([0, 0, 0.12], [0.27 * Math.cos(a * RAD), 0.27 * Math.sin(a * RAD), 0.02], 0.035, 0.04), B.kayuTua);
    cangkir(A, [[0.1, 0.05, 0.485, 0, 0, 20], [-0.12, 0.1, 0.485, 0, 0, 170]]);
    buku(A, [[0.03, -0.14, 0.502, 0, 0, 20, 0.2, 0.15, 0.03]]);
  });
  A.dalam([-1.66, 0.33, 1.72], [0, 6, 90], () => bingkaiGambar(A, 0.36, 0.46));
  A.dalam([-1.66, 1.1, 2.3], [0, 0, 90], () => jamDinding(A, 0.15));
  buku(A, [[-1.12, 1.55, z + 0.02, 0, 0, 40, 0.21, 0.15, 0.035], [-1.18, 0.62, z + 0.03, 0, 4, 120, 0.2, 0.15, 0.03], [-1.05, 0.72, z + 0.03, 0, 0, 10, 0.2, 0.15, 0.04]]);
  // mantel dan payung di gantungan dekat pintu
  A.dalam([-1.66, -1.27, 1.72], [0, 0, 90], () => {
    A.tambah('papan_kait', geser(kotak(0.7, 0.025, 0.09, 0.004), 0, 0, 0.05), B.kayuTua);
    for (const x of [-0.25, 0, 0.25]) A.tambah('kait_mantel', pipa([[x, -0.01, 0.05], [x, -0.07, 0.03], [x, -0.09, 0.07]], 0.008, 6), B.kuningan);
    A.dalam([-0.25, -0.1, -0.01], [0, 0, 0], () => jaket(A, B.selimutCoklat, B.hijauTua, 2, 0.88));
  });
  // atas perapian (cerobong di kanan): jam meja, kandil, bingkai miring; kayu bakar di tungkunya
  A.dalam([2.44, 1.25, 1.166], [0, 0, -90], () => {
    A.tambah('jam_meja', geser(kotak(0.2, 0.1, 0.24, 0.02), 0.05, 0, 0.12), B.kayuTua);
    A.tambah('jam_meja_muka', geser(silinder(0.062, 0.012, 18, 'y'), 0.05, -0.052, 0.14), B.kertas);
    A.tambah('jam_meja_jarum', geser(gabung([putar(geser(kotak(0.006, 0.004, 0.045), 0, 0, 0.02), 0, 50, 0), putar(geser(kotak(0.008, 0.004, 0.03), 0, 0, 0.012), 0, -70, 0)]), 0.05, -0.06, 0.14), B.hitam);
    for (const x of [-0.42, 0.5]) { A.tambah('kandil', geser(bubut([[0, 0], [0.045, 0], [0.018, 0.02], [0.014, 0.13], [0.028, 0.15], [0, 0.15]], 14), x, 0, 0), B.kuningan); A.tambah('lilin', geser(silinder(0.012, 0.09, 10), x, 0, 0.19), B.kanvasKrem); }
    A.dalam([-0.2, 0.05, 0.17], [-12, 0, 0], () => bingkaiGambar(A, 0.24, 0.3, B.kayuTua));
  });
  A.salin('kayu_perapian', silinder(0.05, 0.5, 9, 'y'), B.arang2, [[2.62, 1.1, 0.3], [2.62, 1.28, 0.3], [2.6, 1.19, 0.39]]);
  debuLantai(A, -0.8, -1.4, z, 0.75, 1.1, 12, PIJAK_RUMAH);
  debuLantai(A, -2.7, -1.9, z, 0.7, 0.6, 6, PIJAK_RUMAH);

  /* --- KAMAR ATAS --- */
  A.dalam([-0.75, -0.2, L2], [0, 5, 4], () => {
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) A.tambah('ranjang', geser(silinder(0.025, sx < 0 ? 1.05 : 0.75, 8), sx * 0.95, sy * 0.42, sx < 0 ? 0.52 : 0.37), B.besi);
      A.tambah('ranjang', pipa(barisan(0, 180, 9).map((a) => [sx * 0.95, 0.42 * Math.cos(a * RAD), (sx < 0 ? 1.03 : 0.73) + 0.14 * Math.sin(a * RAD)]), 0.022, 6), B.besi);
      for (const y of [-0.2, 0, 0.2]) A.tambah('ranjang', geser(silinder(0.013, sx < 0 ? 0.75 : 0.45, 6), sx * 0.95, y, sx < 0 ? 0.76 : 0.6), B.besi);
      A.tambah('ranjang', geser(silinder(0.018, 0.84, 7, 'y'), sx * 0.95, 0, 0.38), B.besi);
    }
    for (const s of [-1, 1]) A.tambah('ranjang_rel', geser(kotak(1.9, 0.03, 0.05), 0, s * 0.42, 0.37), B.besiTua);
    A.tambah('kasur', kain((u, v) => [campur(-0.92, 0.95, u), campur(-0.42, 0.42, v), 0.45 + 0.03 * Math.sin(u * 7) * Math.sin(Math.PI * v) - 0.05 * Math.sin(Math.PI * u)], 11, 7, 0.13), B.kanvasKrem);
    A.tambah('selimut', kain((u, v) => { const q = (v - 0.5) * 2; const d = Math.min(1, Math.abs(q) / 0.6); return [campur(0.1, 0.9, u), Math.sign(q) * 0.46 * d, 0.55 - Math.max(0, Math.abs(q) - 0.6) * 1.0 + 0.02 * Math.sin(u * 11 + v * 5)]; }, 9, 14, 0.02), B.merahTua);
    bantal(A, -0.68, 0, 0.58, 0.32, 0.56, 0.14, [0, 5, 3]);
  });
  // lemari baju, daun terbuka, baju di dalam
  taruh(A, [-3.28, 2.0, L2], 90, () => {
    lemari(A, 1.1, 0.52, 1.9, { R: RAGAM_ABU, buka: 100, cermin: true });
    A.tambah('batang_baju', geser(silinder(0.013, 1.0, 8, 'x'), 0, 0, 1.68), B.besi);
    A.dalam([0.24, -0.02, 1.6], [0, 0, 80], () => jaket(A, B.selimutCoklat, B.hijauTua, 2, 0.88));
    selimutLipat(A, -0.26, 0.0, 0.785, 2, 0);
  });
  // kertas dinding bergaris mengelupas di antara dua jendela kiri
  const kertas = M('paper', '#a9a183', 0.95);
  const kertasGaris = M('paper', '#8c7a5c', 0.95);
  A.dalam([-3.555, 0.02, L2 + 0.1], [0, 0, 90], () => {
    const atas = barisan(-0.72, 0.72, 11).map((x) => [x, 2.2 + 0.18 * Math.sin(x * 9) + A.antara(-0.08, 0.08)]);
    A.tambah('kertas_dinding', `${pelat([[-0.72, 0], [0.72, 0], ...atas.reverse()], -0.006, 0.006)} | rot(90,0,0)`, kertas);
    for (let i = 0; i < 8; i++) { const x = -0.63 + i * 0.18; const h = 1.96 + 0.14 * Math.sin(x * 9); A.tambah('kertas_garis', geser(kotak(0.05, 0.006, h), x, -0.008, h / 2), kertasGaris); }
    A.tambah('kertas_kelupas', kain((u, v) => [campur(0.3, 0.68, u), -0.02 - 0.24 * Math.sin(v * 2.6) * v, 2.15 - 0.62 * v + 0.1 * v * v], 7, 11, 0.006), kertas);
    A.dalam([-0.2, -0.03, 1.5], [0, 9, 0], () => bingkaiGambar(A, 0.5, 0.4));
  });
  // meja rias + bangku di bawah gambar, muka ke +x
  taruh(A, [-3.3, 0.02, L2], 90, () => {
    mejaKayu(A, 0.95, 0.44, 0.74, { laci: 2, R: RAGAM_ABU });
    A.tambah('cermin_rias', geser(putar(`${silinder(1, 0.02, 24, 'y')} | scale(0.17,1,0.23)`, 0, 0, 0), 0, 0.14, 1.03), besiKilap);
    A.tambah('cermin_bingkai', geser(`${putar(cincin(1, 0.09, 20, 4), 90, 0, 0)} | scale(0.18,0.2,0.24)`, 0, 0.14, 1.03), B.kayuTua);
    for (const s of [-1, 1]) A.tambah('cermin_tiang', geser(kotak(0.025, 0.03, 0.34), s * 0.21, 0.14, 0.9), B.kayuTua);
    botol(A, 0.33, 0.03, 0.742, 0.025, 0.09, B.kaca, B.kuningan);
    A.tambah('sikat', geser(bola(0.07, 0.03, 0.016, 12), -0.3, -0.05, 0.758), B.kayu);
  });
  taruh(A, [-2.82, 0.02, L2], 90, () => bangkuKayu(A, 0.45, RAGAM_ABU, 0.44));
  // nakas + lampu minyak di kepala ranjang; karpet kecil; koper di bawah jendela; kursi
  taruh(A, [-1.7, 0.62, L2], 0, () => {
    A.tambah('nakas', geser(kotak(0.4, 0.34, 0.5, 0.01), 0, 0, 0.33), B.kayuAbu);
    A.tambah('nakas_atas', geser(kotak(0.45, 0.39, 0.03, 0.006), 0, 0, 0.595), B.kayuAbu2);
    A.tambah('nakas_laci', geser(kotak(0.33, 0.02, 0.15, 0.005), 0, -0.175, 0.46), B.kayu);
    A.tambah('nakas_kenop', geser(bola(0.014, 0.016, 0.014, 8), 0, -0.195, 0.46), B.kuningan);
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) A.tambah('nakas_kaki', geser(kotak(0.035, 0.035, 0.09), sx * 0.17, sy * 0.14, 0.045), B.kayuTua);
    lentera(A, -0.06, 0.03, 0.61, 'r_lampu_kaca', 0.8);
    buku(A, [[0.12, -0.05, 0.628, 0, 0, 15, 0.18, 0.13, 0.03]]);
  });
  taruh(A, [-2.0, -1.35, L2], 10, () => karpet(A, 1.0, 0.7, biruKain, 0.012));
  taruh(A, [-3.2, -1.35, L2], 80, () => koper(A));
  A.dalam([-3.18, -1.35, L2 + 0.172], [0, 0, 86], () => koper(A, B.kayuAbu2));
  taruh(A, [-1.75, -2.3, L2], 200, () => kursiKayu(A, RAGAM_ABU));
  debuLantai(A, -2.1, -0.6, L2, 0.8, 1.3, 9, [[-2.65, -2.42], [-2.86, 0.4]]);
  // mainan: kuda goyang kecil dan bola, tanda rumah ini dulu berpenghuni
  taruh(A, [-1.62, 1.35, L2], -30, () => {
    for (const s of [-1, 1]) A.tambah('kuda_goyang', pipa(barisan(-1, 1, 7).map((k) => [s * 0.11, k * 0.3, 0.015 + 0.07 * k * k]), 0.014, 6), B.kayu);
    A.tambah('kuda_badan', geser(bola(0.075, 0.19, 0.08, 14), 0, 0, 0.32), B.kayuMuda);
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) A.tambah('kuda_kaki', batang([sx * 0.045, sy * 0.12, 0.3], [sx * 0.11, sy * 0.2, 0.05], 0.018, 0.014, 7), B.kayuMuda);
    A.tambah('kuda_leher', batang([0, -0.13, 0.35], [0, -0.23, 0.52], 0.05, 0.035, 10) + ` | add(${geser(putar(bola(0.036, 0.085, 0.04, 12), 28, 0, 0), 0, -0.28, 0.53)})`, B.kayuMuda);
    A.tambah('kuda_surai', pipa([[0, -0.1, 0.42], [0, -0.17, 0.53], [0, -0.23, 0.58]], 0.022, 6), B.kayuTua);
  });
  return A.selesai();
}
TITIK['rumah-hancur-eropa'] = {
  duduk: [orang(-2.75, -0.07, 0.57, 180, 'penghuni di meja makan'), orang(-0.73, 1.1, 0.58, 8, 'penghuni di kursi tamu'), orang(-2.86, 0.02, 3.46, -90, 'penghuni di meja rias')],
  berdiri: [orang(-0.85, -2.0, 0.12, 0, 'penjaga pintu'), orang(-2.65, -2.42, 3.02, 0, 'pengintai jendela atas'), orang(-2.4, -1.2, 0.12, -90, 'juru masak')],
  kamera: [kamera([0.35, -2.3, 1.75], [-1.2, 1.5, 0.85]), kamera([-1.95, -2.6, 1.75], [-3.0, 1.5, 0.8]), kamera([0.35, 1.5, 4.9], [-3.0, -0.6, 3.6])],
};
BUKA['rumah-hancur-eropa'] = ['bukaa', 'bukab'];

function rumahKampungDalam() {
  const A = new Aset(218, true);
  const z = 0.523;
  // sekat gedek antara ruang depan dan kamar, dengan ambang pintu bertirai
  const bilah = [[], [], []];
  for (let i = 0; i < 16; i++) bilah[i % 3].push([-2.58 + i * 0.112, 0.2, z + 0.97, 0, 0, 0, 0.106, 0.024 + (i % 2) * 0.012, 1.94]);
  bilah.forEach((l, i) => A.salin('sekat', kotak(1, 1, 1), [B.bambu, B.isiBambu, B.bambuTua][i], l));
  for (const h of [0.12, 1.0, 1.9]) A.tambah('sekat_palang', geser(kotak(1.82, 0.075, 0.05), -1.74, 0.2, z + h), B.bambuTua);
  for (const x of [-0.8, -0.02]) A.tambah('sekat_tiang', geser(kotak(0.07, 0.09, 2.1), x, 0.2, z + 1.05), B.kayuTua);
  A.tambah('sekat_ambang', geser(kotak(0.95, 0.1, 0.08), -0.41, 0.2, z + 2.08), B.kayuTua);
  tirai(A, [-0.76, 0.2], [-0.42, 0.2], z + 1.96, z + 0.1, merahKain, 3, 19);

  /* ruang depan: balai-balai bertikar, meja, kursi, cermin, lampu teplok */
  taruh(A, [-2.22, -1.12, z], 90, () => {
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) A.tambah('balai_kaki', geser(silinder(0.035, 0.38, 10), sx * 0.75, sy * 0.3, 0.19), B.bambuTua);
    for (const s of [-1, 1]) A.tambah('balai_rusuk', geser(silinder(0.032, 1.7, 10, 'x'), 0, s * 0.33, 0.36), B.bambuTua);
    A.salin('balai_bilah', kotak(0.075, 0.78, 0.022, 0.005), B.bambu, Array.from({ length: 20 }, (_, i) => [-0.8 + i * 0.0842, 0, 0.4 + (i % 2) * 0.003]));
    A.tambah('tikar', kain((u, v) => [campur(-0.78, 0.78, u), campur(-0.36, 0.36, v), 0.421 + 0.004 * Math.sin(u * 12)], 9, 4, 0.008), B.rumbia);
    for (const x of [-0.7, -0.62, 0.62, 0.7]) A.tambah('tikar_garis', geser(kotak(0.03, 0.71, 0.005), x, 0, 0.43), B.genteng2);
    bantal(A, -0.58, 0.06, 0.49, 0.26, 0.42, 0.12, [0, 0, 4], merahKain);
    selimutLipat(A, 0.58, 0.1, 0.426, 2, 90);
  });
  taruh(A, [-1.12, -0.42, z], 0, () => {
    mejaKayu(A, 0.8, 0.52, 0.72);
    lentera(A, -0.24, 0.08, 0.722, 'r_lampu_kaca', 0.78);
    kendi(A, 0.22, 0.1, 0.722, 0.9);
    cangkir(A, [[0.05, -0.08, 0.722, 0, 0, 30], [0.27, -0.12, 0.722, 0, 0, 200]]);
    piring(A, [[-0.12, -0.13, 0.722]]);
    A.salin('singkong', bola(0.05, 0.02, 0.018, 10), B.kanvasKrem, [[-0.13, -0.12, 0.745, 0, 0, 30], [-0.1, -0.15, 0.747, 0, 0, 100]]);
  });
  taruh(A, [-1.12, -1.0, z], 180, () => kursiKayu(A));
  taruh(A, [-0.42, -0.42, z], -90, () => kursiKayu(A));
  A.dalam([-1.95, 0.155, z + 1.4], [0, 0, 0], () => {
    A.tambah('cermin', geser(kotak(0.3, 0.012, 0.42), 0, -0.012, 0), besiKilap);
    A.tambah('cermin_bingkai', `${kotak(0.38, 0.03, 0.5, 0.004)} | cut(${geser(kotak(0.29, 0.05, 0.41), 0, 0, 0)})`, B.kayuTua);
    A.tambah('cermin_tali', pipa([[-0.12, 0, 0.25], [0, 0.015, 0.36], [0.12, 0, 0.25]], 0.004, 4), B.tali);
  });
  // teplok: lampu minyak dinding dengan cermin kaleng
  A.dalam([-1.28, 0.15, z + 1.35], [0, 0, 0], () => {
    A.tambah('teplok_pantul', geser(`${silinder(1, 0.01, 20, 'y')} | scale(0.08,1,0.11)`, 0, 0, 0.08), B.kaleng);
    A.tambah('teplok_wadah', geser(bubut([[0, 0], [0.05, 0], [0.055, 0.03], [0.03, 0.05], [0, 0.05]], 16), 0, -0.07, -0.03), B.kuningan);
    A.tambah('r_lampu_teplok', geser(bubut([[0, 0.02], [0.02, 0.02], [0.032, 0.05], [0.017, 0.12], [0.015, 0.16], [0, 0.16]], 14), 0, -0.07, 0), B.lampu);
    A.tambah('teplok_kait', pipa([[0, 0.02, 0.18], [0, -0.03, 0.2], [0, -0.03, 0.17]], 0.005, 5), B.besi);
  });
  caping(A, -2.62, -2.0 + 0.55, z + 1.0, [0, 80, 0]);
  sepatuSandal(A, -0.2, -1.8, z);
  A.dalam([-0.7, -1.75, z], [0, 0, 0], () => {
    A.tambah('bakul', bubut([[0, 0], [0.13, 0], [0.18, 0.2], [0.17, 0.2], [0.12, 0.012], [0, 0.012]], 18), B.isiBambu);
    for (const h of [0.06, 0.13, 0.2]) A.tambah('bakul_lilit', geser(cincin(0.137 + h * 0.21, 0.008, 18, 4), 0, 0, h), B.bambuTua);
    A.tambah('beras', geser(bola(0.155, 0.155, 0.05, 18), 0, 0, 0.16), B.kanvasKrem);
  });

  /* kamar: dipan berkelambu, lemari, peti */
  taruh(A, [-1.72, 1.52, z], 0, () => {
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) A.tambah('dipan_tiang', geser(kotak(0.055, 0.055, 1.75, 0.005), sx * 0.85, sy * 0.42, 0.875), B.kayuTua);
    for (const s of [-1, 1]) {
      A.tambah('dipan_rusuk', geser(kotak(1.7, 0.04, 0.12, 0.005), 0, s * 0.42, 0.33), B.kayu);
      A.tambah('dipan_kepala', geser(kotak(0.035, 0.8, s < 0 ? 0.42 : 0.2, 0.006), s * 0.85, 0, s < 0 ? 0.55 : 0.44), B.kayu);
      A.tambah('dipan_atas', geser(kotak(1.74, 0.03, 0.03), 0, s * 0.42, 1.735), B.kayuTua);
      A.tambah('dipan_atas', geser(kotak(0.03, 0.84, 0.03), s * 0.85, 0, 1.735), B.kayuTua);
    }
    A.tambah('kasur', geser(kotak(1.64, 0.8, 0.12, 0.04), 0, 0, 0.42), B.kanvasKrem);
    A.tambah('selimut', kain((u, v) => { const q = (v - 0.5) * 2; const t = Math.max(0, (Math.abs(q) - 0.8) / 0.2); return [campur(-0.25, 0.78, u), Math.sign(q) * Math.min(0.405, Math.abs(q) * 0.5), 0.5 - t * 0.14 + 0.01 * Math.sin(u * 13 + v * 6)]; }, 9, 11, 0.014), B.selimutCoklat);
    bantal(A, -0.6, 0.0, 0.55, 0.28, 0.5, 0.13);
    // kelambu: atap kain tipis, sisi belakang rapat, sisi depan diikat di dua tiang
    const tipis = M('canvas', '#cfc9b4', 0.95);
    A.tambah('kelambu_atas', kain((u, v) => [campur(-0.86, 0.86, u), campur(-0.43, 0.43, v), 1.76 - 0.07 * Math.sin(Math.PI * u) * Math.sin(Math.PI * v)], 9, 7, 0.006), tipis);
    A.tambah('kelambu_belakang', kain((u, v) => [campur(-0.86, 0.86, u), 0.445 + 0.018 * Math.sin(u * 34) * (0.3 + v), campur(1.75, 0.4, v)], 37, 4, 0.006), tipis);
    for (const s of [-1, 1]) A.tambah('kelambu_depan', kain((u, v) => {
      const zz = campur(1.75, 0.42, v);
      const ikat = Math.exp(-(((zz - 0.95) / 0.3) ** 2));
      const lebar = (zz > 0.95 ? campur(0.62, 0.1, ikat) : campur(0.26, 0.1, ikat));
      return [s * (0.86 - u * lebar), -0.45 - 0.022 * Math.sin(u * 24) * (1 - ikat * 0.5), zz];
    }, 15, 11, 0.006), tipis);
    for (const s of [-1, 1]) A.tambah('kelambu_ikat', geser(`${cincin(0.055, 0.009, 14, 4)} | scale(1,0.7,1)`, s * 0.81, -0.45, 0.95), merahKain);
  });
  taruh(A, [-0.42, 1.84, z], 0, () => lemari(A, 0.72, 0.4, 1.6, { buka: 0 }));
  A.dalam([-0.42, 1.84, z + 1.6], [0, 0, 6], () => koperAnyam(A));

  /* dapur: sudah terbakar */
  A.tambah('alas_dapur', geser(`loft([(0,[(-0.95,-0.6),(0.95,-0.6),(0.95,0.6),(-0.95,0.6)]),(0.5,[(-0.86,-0.5),(0.86,-0.52),(0.84,0.5),(-0.87,0.5)])])`, 1.42, 1.42, 0.02), B.tanah);
  taruh(A, [1.32, 1.6, 0.52], 0, () => {
    // tungku tanah dua lubang
    A.tambah('tungku', `${geser(kotak(1.0, 0.44, 0.3, 0.05), 0, 0, 0.15)} | cut(${geser(silinder(0.14, 0.3, 18), -0.24, 0, 0.25)}) | cut(${geser(silinder(0.14, 0.3, 18), 0.25, 0, 0.25)}) | cut(${geser(kotak(0.18, 0.4, 0.17), -0.24, -0.15, 0.1)}) | cut(${geser(kotak(0.18, 0.4, 0.17), 0.25, -0.15, 0.1)})`, B.puing);
    A.tambah('periuk', geser(bubut([[0, 0], [0.1, 0.01], [0.17, 0.09], [0.165, 0.17], [0.12, 0.22], [0.145, 0.25], [0.12, 0.25], [0.1, 0.215], [0, 0.2]], 20), -0.24, 0, 0.22), B.arang);
    A.tambah('periuk_tutup', geser(bubut([[0, 0], [0.13, 0], [0.12, 0.02], [0.02, 0.045], [0.025, 0.07], [0, 0.075]], 16), -0.22, 0.01, 0.468), B.arang2);
    A.tambah('wajan', geser(putar(bubut([[0, 0], [0.1, 0.015], [0.19, 0.075], [0.18, 0.08], [0.09, 0.028], [0, 0.014]], 20), 9, 0, 0), 0.25, 0, 0.27), B.besiTua);
    A.tambah('r_bara_tungku', gabung([[-0.24, 0.05], [0.25, 0.04]].map(([x, y]) => geser(kotak(0.13, 0.13, 0.04), x, y, 0.05))), B.bara);
    A.salin('kayu_tungku', batang([0, 0, 0], [0, -0.42, -0.0], 0.024, 0.02, 7), B.arang, [[-0.27, 0.0, 0.05], [-0.21, 0.02, 0.06, 0, 0, 10], [0.24, 0, 0.05, 0, 0, -8]]);
  });
  // rak bambu hangus dengan piring, botol; tampah hangus bersandar
  taruh(A, [2.05, 1.62, 0.5], -90, () => {
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) A.tambah('rakbambu_tiang', batang([sx * 0.36, sy * 0.14, 0], [sx * 0.36 + (sx > 0 ? 0.05 : 0), sy * 0.14, sx > 0 ? 0.95 : 1.3], 0.024, 0.014, 8), sx > 0 ? B.arang : B.arangAbu);
    for (const h of [0.25, 0.6, 0.92]) for (let i = 0; i < 5; i++) A.tambah('rakbambu_bilah', geser(kotak(0.78 - (h > 0.9 ? 0.2 : 0), 0.05, 0.016), h > 0.9 ? -0.1 : 0, -0.13 + i * 0.065, h), i % 2 ? B.arang2 : B.arangAbu);
    piring(A, [[-0.2, 0, 0.61], [-0.2, 0.0, 0.622], [0.1, 0, 0.26]], B.arangAbu);
    botol(A, -0.25, 0.02, 0.93, 0.03, 0.17, B.kaca, B.arang);
    panci(A, 0.2, 0, 0.61, 0.09, 0.09, B.besiTua);
  });
  A.dalam([0.72, 2.0, 0.78], [72, 0, 6], () => {
    A.tambah('tampah', bubut([[0, 0], [0.25, 0], [0.28, 0.04], [0.265, 0.04], [0.245, 0.01], [0, 0.01]], 24), B.arangAbu);
    A.tambah('tampah_lingkar', geser(cincin(0.275, 0.01, 24, 4), 0, 0, 0.04), B.arang);
  });
  tempayan(A, 0.62, 1.12, 0.52, 0.72, B.puing, true);
  A.dalam([0.98, 1.08, 0.53], [0, 0, 0], () => { A.tambah('cobek', bubut([[0, 0], [0.08, 0], [0.12, 0.05], [0.105, 0.05], [0.07, 0.018], [0, 0.014]], 18), B.batu2); A.tambah('ulekan', batang([0.0, 0.0, 0.03], [0.1, 0.06, 0.1], 0.02, 0.013, 8), B.batu); });
  // kursi dan bangku hangus roboh di sisi depan kanan
  A.dalam([1.5, -1.35, 0.42], [78, 10, 30], () => A.dalam([0, 0, -0.3], [0, 0, 0], () => kursiKayu(A, RAGAM_HANGUS)));
  A.dalam([2.25, -0.55, 0.3], [6, -10, 65], () => bangkuKayu(A, 0.9, RAGAM_HANGUS));
  return A.selesai();
}
function sepatuSandal(A, x, y, z) {
  for (const s of [-1, 1]) A.dalam([x + s * 0.07, y, z], [0, 0, s * 7], () => {
    A.tambah('sandal', geser(`${silinder(1, 0.02, 16)} | scale(0.045,0.12,1)`, 0, 0, 0.01), B.kulit);
    A.tambah('sandal_tali', pipa([[-0.04, -0.01, 0.02], [0, -0.06, 0.05], [0.04, -0.01, 0.02]], 0.006, 5), B.kayuTua);
  });
}
function koperAnyam(A) {
  A.tambah('besek', geser(kotak(0.42, 0.3, 0.16, 0.012), 0, 0, 0.08), B.isiBambu);
  A.tambah('besek_tutup', geser(kotak(0.44, 0.32, 0.07, 0.012), 0, 0, 0.15), B.bambuTua);
}
TITIK['rumah-kampung-terbakar'] = {
  duduk: [orang(-2.02, -1.12, 0.95, 90, 'penghuni di balai-balai'), orang(-1.12, -1.01, 0.973, 180, 'tamu'), orang(-0.43, -0.42, 0.973, -90, 'tuan rumah')],
  berdiri: [orang(0.0, -1.45, 0.52, 20, 'pejuang di pintu'), orang(0.02, 1.0, 0.52, 120, 'penghuni di dapur')],
  kamera: [kamera([0.25, -1.95, 2.05], [-1.8, 0.0, 1.0]), kamera([-0.25, 0.55, 2.2], [-1.9, 1.7, 0.95]), kamera([-0.1, 0.4, 2.0], [1.7, 1.6, 0.75])],
};
BUKA['rumah-kampung-terbakar'] = ['bukaa', 'bukab'];

function bentengBatuDalam() {
  const A = new Aset(230, true);
  // meriam benteng di kereta kayu, moncong masuk ke lubang tembak
  for (const s of [-1, 1]) A.tambah('panggung_meriam', geser(kotak(0.3, 1.3, 0.3, 0.012), s * 0.26, 0.08, 0.19), B.kayuTua);
  for (let i = 0; i < 6; i++) A.tambah('panggung_papan', geser(kotak(0.92, 0.205, 0.05, 0.005), 0, -0.46 + i * 0.213, 0.365), i % 2 ? B.papan : B.papan2);
  for (const s of [-1, 1]) {
    A.tambah('kereta_pipi', `${pelat([[-0.42, 0.52], [0.5, 0.52], [0.5, 0.68], [0.36, 0.68], [0.36, 0.8], [0.18, 0.8], [0.18, 0.96], [-0.06, 0.96], [-0.06, 1.16], [-0.32, 1.16], [-0.42, 1.0]], -0.05, 0.05)} | rot(90,0,90) | move${P(s * 0.21, 0, 0)}`, B.kayu);
    for (const y of [-0.28, 0.36]) {
      A.tambah('roda_kereta', geser(silinder(0.12, 0.09, 18, 'x'), s * 0.33, y, 0.51), B.kayuTua);
      A.tambah('roda_paku', geser(silinder(0.03, 0.05, 10, 'x'), s * 0.385, y, 0.51), B.besi);
    }
    A.tambah('bantalan_poros', geser(kotak(0.11, 0.18, 0.02), s * 0.21, -0.19, 1.225), B.besiTua);
    A.tambah('gelang_kereta', `${cincin(0.045, 0.01, 14, 5)} | rot(0,90,0) | move${P(s * 0.27, 0.28, 0.72)}`, B.besi);
    A.tambah('tali_rem', tali([s * 0.27, 0.28, 0.72], [s * 0.82, -0.66, 0.95], 0.22, 0.016, 9), B.tali);
    A.tambah('mata_dinding', `${cincin(0.05, 0.012, 14, 5)} | rot(90,0,0) | move${P(s * 0.82, -0.68, 0.95)}`, B.besiTua);
  }
  for (const y of [-0.28, 0.36]) A.tambah('poros_kereta', geser(kotak(0.56, 0.1, 0.1, 0.008), 0, y, 0.51), B.kayuTua);
  A.tambah('baji', geser(kotak(0.16, 0.26, 0.12, 0.01), 0, 0.38, 0.87) + ` | add(${geser(kotak(0.34, 0.08, 0.18), 0, 0.44, 0.74)})`, B.papan2);
  A.bagian('meriam', () => {
    A.tambah('laras', `${bubut([[0, -0.56], [0.03, -0.55], [0.045, -0.5], [0.03, -0.46], [0.13, -0.44], [0.17, -0.4], [0.165, -0.1], [0.15, 0.0], [0.142, 0.3], [0.112, 0.78], [0.14, 0.84], [0.135, 0.92], [0.07, 0.92], [0.065, 0.6], [0, 0.6]], 26)} | rot(90,0,0) | move(0,-0.19,1.26)`, B.besiTua);
    for (const [y, r] of [[0.2, 0.18], [-0.14, 0.166], [-0.5, 0.147], [-0.92, 0.126]]) A.tambah('gelang', geser(`${gelang(r - 0.03, r, 0.035, 26)} | rot(90,0,0)`, 0, y, 1.26), B.besi);
    A.tambah('poros', geser(silinder(0.045, 0.56, 14, 'x'), 0, -0.19, 1.26), B.besiTua);
    A.tambah('sumbu', geser(silinder(0.012, 0.03, 8), 0, 0.12, 1.43), B.kuningan);
  });
  // bola meriam bertumpuk di bingkai kayu
  const tumpuk = (x, y, z, n) => {
    const l = [];
    for (let r = 0; r < n; r++) for (let i = 0; i < n - r; i++) for (let j = 0; j < n - r; j++) l.push([x + (i - (n - r - 1) / 2) * 0.13, y + (j - (n - r - 1) / 2) * 0.13, z + 0.085 + r * 0.092]);
    A.salin('bola_meriam', bola(0.064, 0.064, 0.064, 14), B.besiTua, l);
    for (const s of [-1, 1]) {
      A.tambah('bingkai_bola', geser(kotak(n * 0.13 + 0.09, 0.035, 0.06), x, y + s * (n * 0.065 + 0.02), z + 0.03), B.kayuTua);
      A.tambah('bingkai_bola', geser(kotak(0.035, n * 0.13 + 0.09, 0.06), x + s * (n * 0.065 + 0.02), y, z + 0.03), B.kayuTua);
    }
    A.tambah('alas_bola', geser(kotak(n * 0.13 + 0.05, n * 0.13 + 0.05, 0.02), x, y, z + 0.011), B.papan2);
  };
  tumpuk(1.12, -0.45, 0.04, 3);
  // tong mesiu: satu terbuka dengan sekop kecil
  tong(A, -1.02, -0.46, 0.04, 0.2, 0.52);
  tong(A, -1.45, -0.44, 0.04, 0.2, 0.52);
  tong(A, -1.56, 0.0, 0.04, 0.18, 0.46, B.kayuAbu, false);
  A.tambah('mesiu', geser(silinder(0.125, 0.03, 16), -1.56, 0.0, 0.45), B.hitam);
  A.tambah('sekop_mesiu', batang([-1.56, 0.0, 0.47], [-1.44, 0.1, 0.66], 0.012, 0.01, 7), B.kayuMuda);
  // rak senapan di ujung kiri, muka ke +x
  taruh(A, [-2.08, 0.06, 0.04], 90, () => rakSenapan(A, 5, true));
  // alat meriam di kait dinding depan: penggosok, pendorong, sendok mesiu, tali
  for (const x of [-2.0, -1.15]) A.tambah('kait_dinding', pipa([[x, -0.73, 1.52], [x, -0.63, 1.5], [x, -0.6, 1.56]], 0.012, 6), B.besiTua);
  for (const [i, h] of [[0, 1.56], [1, 1.66], [2, 1.76]]) A.tambah('kait_dinding', geser(kotak(0.03, 0.1, 0.03), -1.6, -0.68, h - 0.03), B.besiTua);
  A.tambah('alat_meriam', batang([-2.2, -0.64, 1.56], [-0.85, -0.64, 1.56], 0.017, 0.017, 8), B.kayuMuda);
  A.tambah('alat_meriam', batang([-2.15, -0.64, 1.66], [-0.95, -0.64, 1.66], 0.017, 0.017, 8), B.kayuMuda);
  A.tambah('penggosok', geser(silinder(0.05, 0.2, 14, 'x'), -0.86, -0.64, 1.56), B.karungTua);
  A.tambah('pendorong', geser(silinder(0.052, 0.09, 14, 'x'), -0.94, -0.64, 1.66), B.kayuTua);
  gulungTali(A, 1.72, -0.7, 1.5, 0.17, [90, 0, 0]);
  A.tambah('kait_dinding', pipa([[1.72, -0.74, 1.66], [1.72, -0.62, 1.65], [1.72, -0.61, 1.7]], 0.012, 6), B.besiTua);
  ember(A, 0.72, 0.42, 0.04, 1);
  // meja jaga di ujung kanan + bangku, lilin, kendi, daftar jaga
  taruh(A, [2.0, 0.1, 0.04], -90, () => {
    mejaKayu(A, 0.95, 0.5, 0.74, { laci: 1 });
    lilin(A, -0.32, 0.1, 0.74, 0.14);
    kertasMeja(A, [[0.02, -0.06, 0.743, 0, 0, 7], [0.05, -0.03, 0.7465, 0, 0, -12]]);
    tempatTinta(A, 0.26, 0.08, 0.74);
    kendi(A, -0.12, 0.13, 0.74, 0.75);
    cangkir(A, [[0.38, -0.12, 0.74, 0, 0, 40]], B.kaleng);
    A.tambah('kunci', geser(cincin(0.045, 0.005, 16, 4), -0.34, -0.12, 0.746) + ` | add(${geser(kotak(0.012, 0.08, 0.006), -0.34, -0.19, 0.744)})`, B.besi);
  });
  taruh(A, [1.42, 0.1, 0.04], 90, () => bangkuKayu(A, 0.6, RAGAM, 0.43));
  // topi dan mantel di dinding ujung kanan
  A.dalam([2.24, 0.12, 1.95], [0, 0, -90], () => {
    A.tambah('papan_kait', geser(kotak(0.7, 0.03, 0.09, 0.005), 0, 0, 0), B.kayuTua);
    for (const x of [-0.24, 0.24]) A.tambah('kait_mantel', geser(batang([0, 0, 0], [0, -0.09, 0.03], 0.012, 0.014, 7), x, 0, 0), B.kayu);
    A.dalam([-0.24, -0.1, -0.03], [0, 0, 0], () => jaket(A, biruKain, B.kanvasKrem, 1, 0.8));
  });
  // lentera di rantai langit-langit
  A.tambah('rantai_lentera', pipa([[0.78, 0.12, 2.41], [0.78, 0.12, 2.2]], 0.008, 5), B.besi);
  lentera(A, 0.78, 0.12, 1.78, 'r_lampu_kaca', 1.15);

  /* jalan ronda: tangga kayu, bola meriam, keranjang api, senapan bersandar */
  tanggaKayu(A, [2.1, 2.05, 0.02], [2.1, 1.22, 4.15], 0.5, B.kayu);
  tumpuk(-0.35, 0.0, 3.455, 3);
  tong(A, 0.45, -0.02, 3.455, 0.19, 0.5);
  A.dalam([-2.6, 0.05, 3.455], [0, 0, 0], () => {
    for (const a of [90, 210, 330]) A.tambah('obor_kaki', batang([0.24 * Math.cos(a * RAD), 0.24 * Math.sin(a * RAD), 0], [0.03 * Math.cos(a * RAD), 0.03 * Math.sin(a * RAD), 0.72], 0.014, 0.016, 7), B.besiTua);
    for (const [h, r] of [[0.74, 0.1], [0.87, 0.14], [1.0, 0.17]]) A.tambah('keranjang_api', geser(cincin(r, 0.011, 18, 5), 0, 0, h), B.besiTua);
    for (const a of barisan(0, 315, 8)) A.tambah('keranjang_api', batang([0.08 * Math.cos(a * RAD), 0.08 * Math.sin(a * RAD), 0.72], [0.175 * Math.cos(a * RAD), 0.175 * Math.sin(a * RAD), 1.03], 0.009, 0.009, 5), B.besiTua);
    A.salin('kayu_api', silinder(0.035, 0.26, 8, 'x'), B.arang2, [[0, 0, 0.8, 0, 14, 20], [0, 0.02, 0.85, 0, -12, 80], [0.02, -0.02, 0.9, 0, 10, 140]]);
    lidahApi(A, 'r_api', 0, 0, 0.88, 0.62, 7);
  });
  return A.selesai();
}
TITIK['benteng-batu-kolonial'] = {
  duduk: [orang(1.42, 0.1, 0.47, 90, 'penulis jaga')],
  berdiri: [orang(-1.0, 0.4, 0.04, 40, 'juru meriam'), orang(-1.5, 0.1, 3.455, 0, 'penjaga jalan ronda'), orang(1.5, 0.1, 3.455, 0, 'penjaga jalan ronda')],
  kamera: [kamera([0.55, 2.6, 1.75], [-0.25, -0.4, 1.0]), kamera([0.35, 0.62, 1.75], [2.1, -0.25, 0.8]), kamera([0.1, 0.62, 1.8], [-1.9, -0.3, 0.8])],
};
BUKA['benteng-batu-kolonial'] = ['bukab'];

/* ================================================================== daftar aset */
export const KAMP_PERANG = {
  'tenda-komando': tendaKomando,
  'tenda-komando-dalam': tendaKomandoDalam,
  'tenda-prajurit': tendaPrajurit,
  'tenda-prajurit-dalam': tendaPrajuritDalam,
  'tenda-bundar-kuno': tendaBundarKuno,
  'tenda-bundar-kuno-dalam': tendaBundarDalam,
  'jaring-kamuflase': jaringKamuflase,
  'jaring-kamuflase-dalam': jaringKamuflaseDalam,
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
  'tembok-roboh-bata-dalam': tembokRobohDalam,
  'rumah-hancur-eropa': rumahHancurEropa,
  'rumah-hancur-eropa-dalam': rumahHancurDalam,
  'rumah-kampung-terbakar': rumahKampungTerbakar,
  'rumah-kampung-terbakar-dalam': rumahKampungDalam,
  'puing-tumpuk': puingTumpuk,
  'pohon-hangus': pohonHangus,
  'tunggul-pecah': tunggulPecah,
  'pagar-kayu-rusak': pagarKayuRusak,
  'jembatan-kayu-darurat': jembatanKayuDarurat,
  'jembatan-hancur': jembatanHancur,
  'benteng-pagar-kayu': bentengPagarKayu,
  'gerbang-benteng-kayu': gerbangBentengKayu,
  'gerbang-benteng-kayu-dalam': gerbangKayuDalam,
  'menara-bambu': menaraBambu,
  'menara-bambu-dalam': menaraBambuDalam,
  'gardu-ronda': garduRonda,
  'gardu-ronda-dalam': garduRondaDalam,
  'rintangan-bambu-runcing': rintanganBambuRuncing,
  'benteng-batu-kolonial': bentengBatuKolonial,
  'benteng-batu-kolonial-dalam': bentengBatuDalam,
  'gerobak-perbekalan': gerobakPerbekalan,
  'gerobak-perbekalan-dalam': gerobakDalam,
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
