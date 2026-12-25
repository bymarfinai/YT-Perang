// Kit alutsista: pesawat besar negara lain, gelombang 2 berkas 2: pesawat angkut 1957–2019.
// Pakai: node tools/forma/kit-alut-besar-21.mjs [kunci…]   · resep: kit-alut-besar-10.mjs · kaca kokpit bergambar: kit-alut-besar-20-alat.mjs
import { resep20, q, b, bs, benjol, bolaKamera, topang, gondolaSelang, AG, KH, PI } from './kit-alut-besar-20-alat.mjs';
import { satukan, pilon, GELAP, LOGAM, PUTIH, GARIS } from './kit-alut-besar.mjs';
import { badan, kotak, silinder, bola, pipa, sirip, DUA, CAT, HITAM, KACA, tulis } from './alat-perang.mjs';
const ASET = {};
export const DATA = {};
const pes = resep20(ASET, DATA);
const PERAK = CAT('#bcc1c1', .4, .45), PERAK2 = CAT('#a6acad', .45, .4), HIDUNG = CAT('#4a4f52', .7), ATAP = CAT('#e2e4df', .5), BIRU = CAT('#3f6d99', .5);

/* ---------- ANGKUT RUDAL ANTARBENUA 1957 ---------- Douglas C-133B Cargomaster. P 48,0 × L 54,76 × T 14,7. Ciri: badan CERUTU panjang bundar, hidung meruncing dengan tombol radar kecil hitam, empat turboprop bilah lebar di sayap tinggi, tonjolan roda pipih, sirip tegak besar bersudut. */
pes('angkut-cerutu-turboprop-57', ['Pesawat angkut badan cerutu 1957', AG, 'Douglas C-133B Cargomaster', 1957, [54.76, 48, 14.7]], {
  A: PERAK, B: PERAK2, atap: [4.6, ATAP], n: 4, seg: 26,
  st: [[0, .12, .12, .12, 2.7], [.35, .55, .5, .5, 2.72], [1.6, 1.25, 1.15, 1.1, 2.85], [3.2, 1.85, 1.95, 1.65, 3.05], [5.2, 2.25, 2.35, 2.12, 3.2], [7.5, 2.4, 2.4, 2.35, 3.25], [30, 2.4, 2.4, 2.35, 3.25], [38, 1.6, 2.0, 1.2, 3.75], [45, .55, .9, .45, 4.8], [47.3, .15, .3, .15, 5.2]],
  kk: { s: 4.2, zl: 3.2, s0: 2.6, s1: 5.8, lebar: .62, tebal: .1, pita: { x: [0, .6, 1.12], z: [4.12, 4.78], w: [.75, .8, .7], k: .86, akhir: .6 } },
  radom: .55, radomBahan: HITAM, garis: [2.4, 6.6, 12, 18, 24, 30, 36, 41], jalur: [[8, 40, 2.9]], pintu: [[-1, 7.2, 2.2, .95, 1.8], [-1, 27.6, 2.0, 2.6, 2.6], [1, 33.6, 2.7, .85, 1.7]], jendela: [[[9.4, 12.6, 26, 32], 0, 0, 3.9, { w: .22, h: .24 }]], antena: [9, 13, 30], lampu: 14,
  sayap: { st: b([[.4, 14.8, 7.2, 5.45, .16, .018], [8, 15.6, 6.0, 5.65, .15, .018], [26.3, 18.6, 2.4, 6.2, .11, .012]], 1.08), flap: [[3, 15.4, .74], [15.8, 26, .74]], rusuk: [10, 18], tepi: GELAP }, punggung: [13.6, 23, 1.9, 5.4, .36],
  turbo: { at: [[6.6, 11.4, 5.3], [13.4, 12.5, 5.55]], R: .7, L: 7.2, Rp: 2.74, bilah: 3, lebar: .78, spinner: [.46, 1.3], naik: .1, dagu: 1.2, garis: [.13, .3] },
  sirip: [{ st: [[5.0, 32.0, 14.0, .02], [6.4, 37.6, 8.0, .1], [14.0, 42.6, 4.6, .1], [14.7, 43.3, 3.3, .07]], kemudi: [6.8, 13.8, .68], rusuk: [9, 11.4] }], stab: { st: b([[.4, 40.6, 5.4, 5.0, .11, 0], [8.6, 43.4, 2.8, 5.3, .1, 0]], .8), elev: [1.2, 8.4, .64] },
  gondola: [2.35, [[15.6, .05, .1, .1, 1.6], [18, .62, .9, .72, 1.6, 2.8], [25, .62, .9, .72, 1.6, 2.8], [28.4, .05, .15, .15, 1.8]]], utama: { at: [[2.5, 21.4]], z: 1.5, R: .72, W: .46, kolom: [-.34, .34], baris: [-.85, .85], tiang: .18, garis: 1 }, hidung: { s: 5.6, z: 1.6, R: .52, W: .32 },
});
/* ---------- ANGKUT PENUMPANG DUA TURBOPROP 1959 ---------- Antonov An-24V. P 23,53 × L 29,2 × T 8,32. Ciri: sayap tinggi, dua nasel panjang sampai lewat tepi belakang sayap, deret jendela OVAL penumpang, ekor meruncing TANPA pintu ramp (beda dari An-26), sirip bersirip punggung dan sirip perut kecil. */
pes('angkut-penumpang-dua-turboprop-59', ['Pesawat penumpang militer dua turboprop 1959', AG, 'Antonov An-24V', 1959, [29.2, 23.53, 8.32]], {
  A: CAT('#c8cccb', .45, .25), B: CAT('#a9b0b2', .5, .2), atap: [2.42, CAT('#eceee9', .45)], n: 4, seg: 24, zs: 0,
  st: [[0, .1, .1, .1, 1.95], [.25, .4, .4, .38, 1.96], [1.1, .82, .85, .75, 2.05], [2.2, 1.18, 1.3, 1.08, 2.18], [3.6, 1.42, 1.38, 1.28, 2.25], [14.4, 1.42, 1.38, 1.28, 2.25], [18.4, .98, 1.1, .78, 2.5], [22.4, .3, .5, .22, 3.0], [23.3, .1, .2, .1, 3.1]],
  kk: { s: 2.85, zl: 1.85, s0: 1.5, s1: 4.0, lebar: .44, pita: { x: [0, .3, .72], z: [2.5, 3.0], w: [.5, .55], k: .85, akhir: .7 }, atas: [q(.12, 2.35, .5, 2.4, .5, 2.8, .12, 2.8)] },
  radom: .85, radomBahan: CAT('#d9dcd7', .5), garis: [1.9, 4.6, 8, 11.4, 14.6, 17.4], jalur: [[2.6, 20, 1.98, BIRU, .07]], jendela: [[5.4, 14.6, 9, 2.55, { w: .15, h: .2 }]], pintu: [[-1, 16.0, 1.6, .75, 1.4], [1, 4.4, 1.7, .9, 1.1]], antena: [5, 9.6], lampu: 7,
  sayap: { st: b([[.3, 7.6, 3.5, 3.72, .17, .018], [4.8, 7.8, 3.3, 3.76, .16, .018], [14.0, 9.3, 1.25, 3.62, .12, .012]], .6), flap: [[1.6, 3.4, .72], [5.2, 9.6, .72], [9.9, 13.8, .74]], rusuk: [6.4, 10.4], tepi: GELAP }, punggung: [7, 12, 1.0, 3.6, .22],
  turbo: { at: [[3.95, 4.9, 3.3]], R: .56, L: 7.6, Rp: 1.95, bilah: 4, lebar: .34, spinner: [.33, .85], naik: .1, dagu: 1, garis: [.13, .32] },
  sirip: [{ st: bs([[2.9, 14.6, 7.0, .02], [3.8, 18.0, 4.2, .1], [7.35, 20.6, 2.2, .1]], .97), kemudi: [3.7, 7.6, .64], rusuk: [5.2] }], stab: { st: b([[.2, 19.2, 2.7, 2.95, .11, 0], [4.05, 20.6, 1.4, 3.6, .1, 0]], .6), elev: [.5, 3.9, .64] },
  utama: { at: [[3.95, 8.9]], z: 3.0, R: .47, W: .28, tiang: .11, penopang: [-1.2, 3.0], pintu: [.55, 1.6, .7, 2.6] }, hidung: { s: 2.0, z: 1.4, R: .35, W: .2 },
  ekstra: J => J.K.add('sirip_perut', sirip([[1.95, J.Y(20.2), 1.5, 0, .08], [2.6, J.Y(18.6), 3.2, 0, .1]], 6), J.A),
});
/* ---------- ANGKUT KIPAS BALING LAWAN ARAH 1994 ---------- Antonov An-70. P 40,73 × L 44,06 × T 16,38. Ciri: badan gemuk 4,8 m, EMPAT KIPAS-BALING bilah sabit dua baris berlawanan (8 + 6), sayap sedikit bersapu, ekor biasa (bukan T) dengan sirip raksasa. */
pes('angkut-kipas-baling-94', ['Pesawat angkut kipas baling berlawanan 1994', AG, 'Antonov An-70', 1994, [44.06, 40.73, 16.38]], {
  A: CAT('#c3c9ca', .5), B: CAT('#aab2b5', .55), atap: [4.7, CAT('#e9ebe6', .45)], n: 4, seg: 26,
  st: [[0, .15, .15, .15, 2.55], [.4, .85, .8, .75, 2.6], [1.9, 1.75, 1.75, 1.5, 2.95], [3.8, 2.4, 2.7, 2.05, 3.3], [6.2, 2.75, 2.75, 2.5, 3.45], [23, 2.75, 2.75, 2.5, 3.45], [30, 2.0, 2.3, 1.5, 4.2], [36.4, .95, 1.4, .7, 5.2], [40.2, .2, .4, .2, 5.9]],
  kk: { s: 4.7, zl: 3.6, s0: 2.8, s1: 6.2, lebar: .72, tebal: .1, pita: { x: [0, .8, 1.5], z: [4.55, 5.3], w: [.85, .9], k: .88, turun: .08, akhir: .5 }, atas: [q(.3, 4.0, .9, 4.1, .9, 4.6, .3, 4.6)] },
  muat: { s0: 6.8, sA: 21.6, sB: 25.8, sC: 31.2, zl: 1.35, langit: 5.2, w: 1.95, tebal: .13, rusuk: 2.2 }, radom: 1.7, radomBahan: CAT('#dfe2dd', .5), garis: [6, 11, 16, 21.4, 32.4], jalur: [[4.6, 31, 3.2, BIRU, .08]], jendela: [[[8.4, 11, 19], 0, 0, 4.4, { w: .24, h: .26 }]], pintu: [[-1, 7.4, 2.5, .95, 1.9], [-1, 20.0, 2.4, 1.0, 1.9], [1, 20.0, 2.4, 1.0, 1.9]], antena: [8, 26],
  sayap: { st: b([[.4, 12.6, 6.6, 6.2, .15, .018], [6, 13.8, 5.4, 6.25, .14, .018], [21.0, 17.6, 2.4, 5.85, .11, .012]], 1.03, .3), flap: [[3, 14.6, .72], [15, 20.8, .74]], rusuk: [8.6, 14.6], tepi: GELAP }, punggung: [11, 20.4, 2.0, 6.1, .42],
  turbo: { at: [[5.5, 9.4, 5.6], [11.6, 10.9, 5.55]], R: .74, L: 5.8, Rp: 2.25, bilah: 8, lebar: .42, pedang: .3, kontra: .85, spinner: [.52, .95], naik: .2, dagu: 1.2, garis: [.14, .32] },
  sirip: [{ st: [[6.0, 24.6, 15, .02], [7.4, 31.4, 7.6, .1], [15.4, 37.2, 3.9, .1], [16.38, 38.2, 2.5, .07]], kemudi: [7.8, 15.2, .66], rusuk: [10, 12.6] }], stab: { st: b([[.4, 33.6, 5.2, 5.75, .11, 0], [7.4, 37.2, 2.4, 5.95, .1, 0]], .9), elev: [1.2, 7.2, .64] },
  gondola: [2.6, [[13.6, .05, .1, .1, 1.5], [15.6, .75, .95, .74, 1.5, 2.8], [21.2, .75, .95, .74, 1.5, 2.8], [23.8, .05, .15, .15, 1.8]]], utama: { at: [[2.6, 18.4]], z: 1.5, R: .6, W: .42, kolom: [-.3, .3], baris: [-1.4, 0, 1.4], tiang: .17 }, hidung: { s: 5.6, z: 1.5, R: .52, W: .32 },
});
/* ---------- ANGKUT RINGAN TURBOPROP EKOR T 2019 ---------- Ilyushin Il-112V. P 24,15 × L 27,6 × T 8,89 (nyaris tanpa produksi). Ciri: badan pendek gemuk, dua turboprop enam bilah di sayap tinggi, EKOR T, ramp belakang, nasel roda di perut. */
pes('angkut-ringan-ekor-t-19', ['Pesawat angkut ringan turboprop ekor T 2019', AG, 'Ilyushin Il-112V', 2019, [27.6, 24.15, 8.89]], {
  A: CAT('#8f9da4', .6), B: CAT('#a9b6bb', .6), perut: 1.75, n: 4, seg: 24,
  st: [[0, .12, .12, .12, 1.72], [.3, .55, .52, .48, 1.74], [1.2, 1.0, 1.02, .88, 1.9], [2.4, 1.38, 1.55, 1.15, 2.08], [4.0, 1.58, 1.6, 1.4, 2.2], [13.0, 1.58, 1.6, 1.4, 2.2], [17.4, 1.15, 1.35, .85, 2.62], [21.2, .5, .75, .35, 3.2], [22.6, .15, .25, .12, 3.5]],
  kk: { s: 3.1, zl: 1.98, s0: 1.7, s1: 4.3, lebar: .46, pita: { x: [0, .55, 1.0], z: [2.62, 3.22], w: [.62, .6], k: .88, akhir: .55 } },
  muat: { s0: 4.6, sA: 12.4, sB: 14.8, sC: 18.4, zl: .98, langit: 3.4, w: 1.15, tebal: .09, rusuk: 1.4 }, radom: 1.0, radomBahan: CAT('#c5cbca', .55), garis: [2.2, 4.6, 8, 11.6, 19], jendela: [[5.6, 11.6, 5, 2.6, { w: .17, h: .2 }]], pintu: [[-1, 5.0, 1.55, .75, 1.6], [1, 12.0, 1.6, .75, 1.6]], antena: [5.4, 15], loreng: undefined,
  sayap: { st: b([[.3, 7.4, 3.5, 3.92, .16, .018], [4.6, 7.6, 3.2, 3.95, .15, .018], [13.2, 9.0, 1.3, 3.85, .11, .012]], .6), flap: [[1.8, 9.2, .72], [9.5, 13, .74]], rusuk: [6.4, 10], tepi: GELAP }, punggung: [6.6, 11.8, 1.2, 3.72, .3],
  turbo: { at: [[4.1, 5.0, 3.6]], R: .5, L: 5.2, Rp: 1.95, bilah: 6, lebar: .3, pedang: .1, spinner: [.33, .8], naik: .05, dagu: 1.2, garis: [.13, .32] },
  sirip: [{ st: [[3.4, 14.4, 7.4, .02], [4.2, 17.6, 4.2, .1], [8.3, 20.2, 2.7, .11], [8.74, 20.3, 2.5, .11]], kemudi: [4.2, 8.1, .66], rusuk: [6] }], stab: { st: b([[.05, 20.6, 2.4, 8.74, .1, 0], [4.3, 21.9, 1.3, 8.72, .1, 0]], .45), elev: [.4, 4.2, .62] },
  gondola: [1.52, [[7.6, .05, .1, .1, .98], [9, .5, .7, .5, .98, 2.8], [12, .5, .7, .5, .98, 2.8], [13.6, .05, .12, .12, 1.15]]], utama: { at: [[1.62, 10.4]], z: 1.0, R: .46, W: .3, kolom: [0], baris: [-.55, .55], tiang: .12 }, hidung: { s: 2.9, z: 1.1, R: .36, W: .2 },
});
/* ---------- ANGKUT JET DUA MESIN GEMUK 2016 ---------- Kawasaki C-2. P 43,9 × L 44,4 × T 14,2. Ciri: hanya DUA mesin turbofan sangat besar di bawah sayap tinggi bersapu, badan gemuk, ekor T, biru abu-abu; jendela kokpit besar dengan kaca bawah. */
pes('angkut-jet-dua-mesin-16', ['Pesawat angkut jet dua mesin besar 2016', AG, 'Kawasaki C-2', 2016, [44.4, 43.9, 14.2]], {
  A: CAT('#8fa3b0', .6), B: CAT('#a3b3bb', .6), n: 4, seg: 26,
  st: [[0, .15, .15, .15, 2.55], [.4, .8, .8, .72, 2.6], [1.8, 1.65, 1.75, 1.4, 2.95], [3.6, 2.25, 2.75, 1.92, 3.2], [6.0, 2.5, 2.7, 2.35, 3.4], [25, 2.5, 2.7, 2.35, 3.4], [32, 1.8, 2.2, 1.35, 4.15], [39, .7, 1.1, .5, 5.2], [42.4, .15, .3, .15, 5.7]],
  kk: { s: 4.6, zl: 3.5, s0: 2.8, s1: 6.0, lebar: .7, tebal: .1, pita: { x: [0, .82, 1.5], z: [4.55, 5.35], w: [.9, .75], k: .86, turun: .1, naik: .05, akhir: .5 }, samping: [q(3.0, 3.75, 3.7, 3.72, 3.8, 4.25, 3.15, 4.28)] },
  muat: { s0: 6.6, sA: 23.4, sB: 27.4, sC: 33.0, zl: 1.4, langit: 5.3, w: 1.85, tebal: .13, rusuk: 2.4 }, radom: 1.4, radomBahan: CAT('#c4ccce', .55), garis: [5.8, 11, 17, 23, 34.4], jendela: [[[8.8, 20.6], 0, 0, 4.3, { w: .24, h: .28 }]], pintu: [[-1, 7.4, 2.5, .95, 1.9], [-1, 21.8, 2.4, 1.0, 1.9], [1, 21.8, 2.4, 1.0, 1.9]], antena: [8.6, 13, 27],
  sayap: { st: b([[.4, 12.4, 8.6, 6.05, .14, .015], [7, 16.0, 6.0, 5.9, .13, .015], [20.6, 23.4, 2.3, 5.3, .1, .01], [21.6, 24.2, 1.6, 5.35, .1, .01]], .55, .3), flap: [[2.6, 14.6, .74], [15, 20.4, .74]], rusuk: [7, 14], tepi: LOGAM }, punggung: [11.6, 23, 2.1, 5.95, .5],
  jet: { at: [[6.7, 12.4, 3.9]], R: 1.42, L: 5.6, gaya: 'kipas', bilah: 22 }, relFlap: [[4.6, 9.4, 12.6], .2, 2.8],
  sirip: [{ st: [[5.8, 27.0, 11.6, .02], [7.0, 31.6, 7.0, .1], [13.2, 36.8, 4.7, .11], [13.95, 37.4, 4.2, .11]], kemudi: [7.2, 12.9, .68], rusuk: [9.4, 11.4] }], stab: { st: b([[.05, 37.6, 4.6, 13.95, .1, 0], [7.6, 41.4, 2.0, 13.9, .1, 0]], .8, .3), elev: [.7, 7.4, .64] },
  gondola: [2.35, [[14.8, .05, .1, .1, 1.5], [17, .82, 1.0, .74, 1.5, 2.8], [22.6, .82, 1.0, .74, 1.5, 2.8], [25.4, .05, .15, .15, 1.8]]], utama: { at: [[2.5, 19.7]], z: 1.5, R: .62, W: .42, kolom: [-.3, .3], baris: [-1.4, 0, 1.4], tiang: .17 }, hidung: { s: 5.2, z: 1.5, R: .52, W: .32 },
});
/* ---------- ANGKUT RINGAN HIDUNG LANCIP 1981 ---------- Dornier Do 228-212. P 16,56 × L 16,97 × T 4,86. Ciri: hidung PANJANG LANCIP, badan kotak ramping, sayap tinggi TANPA penopang dengan ujung serong lancip, dua turboprop, roda di tonjolan perut. */
pes('angkut-ringan-hidung-lancip-81', ['Pesawat angkut ringan hidung lancip 1981', AG, 'Dornier Do 228-212', 1981, [16.97, 16.56, 4.86]], {
  A: CAT('#a2aa9a', .6), B: CAT('#c4c9bd', .6), perut: 1.3, seg: 24, n: 4, loreng: { C: CAT('#6f7a5c', .7), badan: [[4.4, 2.0, 1.2, .5], [8.2, 1.7, 1.4, .55], [12.6, 2.1, 1.1, .4]], sayap: [[3.4, .5, 1.3, .9, 1], [6.4, .5, 1.1, .8, 2]] },
  st: [[0, .06, .06, .06, 1.12], [.25, .2, .2, .2, 1.13], [1.4, .48, .46, .42, 1.2], [2.6, .66, .72, .6, 1.28, 2.8, 3], [3.5, .75, 1.08, .7, 1.36, 3.2, 4], [4.6, .78, 1.08, .72, 1.4, 4, 5], [10.4, .78, 1.08, .72, 1.4, 4, 5], [13.4, .5, .8, .35, 1.68, 3], [16.0, .16, .3, .12, 2.15]],
  kk: { s: 3.75, zl: .86, s0: 2.6, s1: 4.5, lebar: .36, tebal: .05, tinggi: .4, tb: .035, pita: { x: [0, .5], z: [1.78, 2.22], w: [.42, .62], k: .9, g: .06, akhir: .9 } },
  garis: [2.2, 4.8, 7.6, 10.4, 12.6], jendela: [[5.4, 10.2, 7, 1.82, { w: .17, h: .17 }]], pintu: [[-1, 4.2, .85, .62, 1.3], [-1, 10.2, .85, 1.1, 1.3]], antena: [5, 11.4], lampu: 6,
  sayap: { st: [[.2, 5.7, 1.95, 2.52, .15, .018], [5.7, 5.7, 1.95, 2.6, .14, .018], [7.6, 6.35, 1.2, 2.64, .12, .012], [8.45, 7.2, .3, 2.66, .1, .01]], flap: [[1.0, 1.9, .72], [2.9, 5.4, .72], [5.6, 7.4, .74]], rusuk: [4.2], tepi: GELAP },
  turbo: { at: [[2.35, 4.2, 2.35]], R: .32, L: 3.1, Rp: 1.35, bilah: 4, lebar: .22, spinner: [.2, .5], naik: .1, dagu: 1.1, garis: [.13, .32] },
  sirip: [{ st: [[2.1, 11.6, 4.4, .02], [2.6, 13.4, 2.6, .09], [4.5, 14.8, 1.45, .09], [4.86, 15.2, .8, .07]], kemudi: [2.6, 4.5, .62], rusuk: [] }], stab: { st: b([[.1, 13.8, 1.7, 2.05, .1, 0], [2.95, 14.5, 1.0, 2.08, .09, 0]], .28), elev: [.3, 2.85, .62] },
  gondola: [.9, [[6.0, .05, .08, .08, .78], [6.9, .4, .32, .26, .78, 2.8], [8.4, .4, .32, .26, .78, 2.8], [9.4, .05, .08, .08, .86]]], utama: { at: [[1.55, 7.6]], z: .85, R: .36, W: .24, kolom: [0], tiang: .08 }, hidung: { s: 2.0, z: .85, R: .26, W: .16, kolom: [0] },
  ekstra: J => DUA.forEach(([s]) => topang(J, 'lengan_roda' + s, [s * .9, 7.6, .82], [s * 1.5, 7.6, .4], .07)),
});
/* ---------- PESAWAT KEPALA NEGARA GELADAK ATAS 1990 ---------- Boeing VC-25A (747-200B). P 70,66 × L 59,64 × T 19,33. Ciri: PUNUK geladak atas di depan dengan kokpit di puncaknya, empat mesin kipas besar, sayap bersapu tajam, biru muda-putih; tanpa lambang dan tulisan. */
pes('pesawat-kepala-negara-90', ['Pesawat kepala negara bergeladak atas 1990', KH, 'Boeing VC-25A', 1990, [59.64, 70.66, 19.33]], {
  A: CAT('#e9ebe8', .4), B: CAT('#c7ced0', .45, .2), perut: 3.75, atap: [40, PUTIH], n: 4, seg: 26,
  st: [[0, .2, .2, .2, 4.1], [.5, .95, 1.0, .9, 4.12], [2, 1.9, 2.1, 1.75, 4.3], [4, 2.55, 3.5, 2.3, 4.55, 2, 2], [6.4, 3.0, 5.05, 2.7, 4.75, 1.75, 2], [9, 3.25, 5.4, 2.95, 4.9, 1.7, 2], [18, 3.25, 5.3, 2.95, 4.9, 1.7, 2], [25, 3.25, 3.35, 2.95, 4.9, 2, 2], [48, 3.25, 3.25, 2.95, 4.9], [58, 2.2, 2.9, 1.6, 5.4], [66, .85, 1.5, .6, 6.7], [69.8, .2, .45, .25, 7.5]],
  kk: { s: 7.2, zl: 7.4, s0: 5.4, s1: 8.8, lebar: .6, tebal: .12, pita: { x: [0, .62, 1.15], z: [8.35, 8.95], w: [.7, .7], k: .9, akhir: .75 } },
  garis: [2.6, 11, 20, 30, 40, 50, 60], pita: [[1.0, 58, 5.35, 6.35, CAT('#6fa6c4', .45)], [1.2, 58, 5.12, 5.3, CAT('#c79c43', .4, .4)]], jendela: [[9.8, 20.4, 12, 8.45, { w: .26, h: .36 }], [9, 56, 34, 5.75, { w: .26, h: .36 }]], pintu: [[-1, 8.0, 5.0, 1.1, 1.9], [-1, 21, 5.0, 1.1, 1.9], [-1, 47, 5.0, 1.1, 1.9], [1, 21, 5.0, 1.1, 1.9]], antena: [23, 32, 40], lampu: 30,
  sayap: { st: b([[2.0, 20.2, 15.2, 3.3, .13, .012, 2], [11.6, 28.6, 9.0, 4.2, .11, .012, 1], [29.0, 43.6, 3.6, 5.9, .1, .01]], .82, .3), flap: [[4, 11, .78], [12.6, 21, .76], [21.6, 28.6, .74]], rusuk: [11.6, 20], tepi: LOGAM },
  jet: { at: [[11.7, 24.3, 2.45], [21.2, 33.2, 3.35]], R: 1.24, L: 5.6, gaya: 'kipas', bilah: 22 }, relFlap: [[6.6, 14.8, 18.2], .24, 3.2],
  sirip: [{ st: [[7.6, 49.6, 14.6, .02], [9.2, 53.8, 10.8, .1], [18.7, 63.6, 4.4, .1], [19.33, 64.3, 3.5, .07]], kemudi: [9.6, 18.2, .72], rusuk: [12, 15] }], stab: { st: b([[.6, 57.6, 8.4, 6.6, .1, 0], [10.6, 65.4, 2.8, 7.8, .1, 0]], .5, .3), elev: [1.8, 10.2, .7] },
  utama: [{ at: [[5.5, 33.6]], z: 2.7, R: .62, W: .44, kolom: [-.56, .56], baris: [-.74, .74], tiang: .2, pintu: [1.0, 2.6, 1.0, 2.6] }, { at: [[1.9, 36.6]], z: 2.7, R: .62, W: .44, kolom: [-.56, .56], baris: [-.74, .74], tiang: .2, pintu: 0 }], hidung: { s: 8.0, z: 2.4, R: .6, W: .4, kolom: [-.42, .42], tiang: .16, pintu: 0 },
});
/* ---------- PENGINTAI KOMUNIKASI RINGAN 1984 ---------- RC-12N Guardrail (badan King Air). P 13,4 × L 17,7 × T 4,4. Ciri: dua turboprop di sayap rendah, EKOR T, hutan ANTENA pedang di atas-bawah sayap dan perut, gondola antena di ujung sayap. */
pes('pengintai-hutan-antena-84', ['Pesawat pengintai radio penuh antena 1984', PI, 'Beechcraft RC-12N Guardrail (tinggi sirip)', 1984, [17.7, 13.4, 4.4]], {
  A: CAT('#a7aeb0', .6), B: CAT('#b9bfc0', .6), seg: 22, n: 4,
  st: [[0, .06, .06, .06, 1.42], [.2, .22, .22, .22, 1.42], [1.2, .48, .44, .46, 1.46], [2.2, .62, .62, .6, 1.54, 2.4, 2.6], [3.1, .7, .98, .66, 1.6, 2.4, 2.8], [4.2, .72, 1.0, .68, 1.62, 2.4, 2.8], [8.2, .72, .98, .68, 1.62, 2.4, 2.8], [10.6, .46, .7, .4, 1.85], [12.6, .14, .3, .12, 2.2]],
  kk: { s: 3.35, zl: 1.02, s0: 2.3, s1: 4.1, lebar: .3, tebal: .05, tinggi: .36, tb: .032, pita: { x: [0, .46], z: [1.98, 2.36], w: [.36, .46], k: .88, g: .06, akhir: .75 } },
  garis: [1.9, 4.4, 7.0, 9.4], jendela: [[4.9, 7.6, 4, 2.0, { bulat: 1, w: .15, h: .16 }]], pintu: [[1, 8.2, 1.15, .62, 1.2]], antena: [4.8, 6.2, 7.4, 8.8], antenaBawah: [3.6, 4.6, 7.8, 8.8], lampu: 5,
  sayap: { st: [[.6, 4.5, 2.2, 1.12, .16, .018, 2], [2.6, 4.7, 1.95, 1.3, .15, .018, 2], [8.5, 5.4, .95, 2.0, .12, .01]], flap: [[1.0, 1.9, .74], [3.3, 5.3, .74], [5.5, 8.3, .74]], rusuk: [4.4], tepi: GELAP },
  turbo: { at: [[2.6, 2.95, 1.5]], R: .32, L: 3.6, Rp: 1.22, bilah: 4, lebar: .2, spinner: [.18, .46], naik: .05, dagu: 1.1, garis: [.13, .32] },
  sirip: [{ st: [[2.2, 8.6, 4.0, .02], [2.7, 10.2, 2.5, .09], [4.1, 11.4, 1.7, .1], [4.3, 11.5, 1.6, .1]], kemudi: [2.7, 4.0, .64], rusuk: [] }], stab: { st: b([[.05, 11.6, 1.45, 4.32, .1, 0], [2.6, 12.2, .85, 4.32, .09, 0]], .25), elev: [.3, 2.5, .62] },
  utama: { at: [[2.6, 5.9]], z: 1.2, R: .27, W: .16, tiang: .07, pintu: [.3, .9, .45, .95] }, hidung: { s: 1.8, z: 1.1, R: .24, W: .15, kolom: [0], tiang: .06 },
  ekstra: J => { const { K, Y, W, A } = J; DUA.forEach(([s, n]) => {
    K.add('ujung_sayap_' + n, badan([[Y(4.7), .05, .05, .05, 2.02], [Y(5.0), .17, .17, .17, 2.02], [Y(6.6), .17, .17, .17, 2.02], [Y(7.1), .05, .05, .05, 2.02]], { seg: 14, n: 2, xc: s * 8.62 }), CAT('#d8dad5', .5));
    const L = [[3.6, 1], [4.6, -1], [5.6, 1], [6.5, -1], [7.4, 1], [7.9, -1]]; K.add('antena_sayap_' + n, satukan(L.map(([x, k]) => { const d = W.di(x), z = d[3] + (k > 0 ? .02 : -.02); return sirip([[z, d[1] + d[2] * .35, .34, s * x, .05], [z + k * .62, d[1] + d[2] * .35 + .12, .2, s * x, .04]].sort((a, c) => a[0] - c[0]), 6); })), GELAP); });
    benjol(J, 'kubah_perut', [[5.2, .05, .03, .05, .98], [5.6, .34, .1, .3, .98], [6.6, .34, .1, .3, .98], [7.1, .05, .03, .05, .98]], CAT('#d8dad5', .5), 18); void A; },
});
/* ---------- PENGINTAI SATU TURBOPROP 2006 ---------- Pilatus U-28A Draco (PC-12). P 14,4 × L 16,28 × T 4,26. Ciri: SATU turboprop di hidung dengan knalpot samping, badan gemuk penumpang, sayap rendah berujung sirip kecil, ekor T, bola kamera dan antena di perut. */
pes('pengintai-satu-turboprop-06', ['Pesawat pengintai satu turboprop 2006', PI, 'Pilatus U-28A Draco', 2006, [16.28, 14.4, 4.26]], {
  A: CAT('#a3a9aa', .55), B: CAT('#8d9496', .6), perut: 1.25, seg: 22, n: 4,
  st: [[.55, .3, .3, .34, 1.62], [.9, .4, .38, .46, 1.62], [2.0, .5, .46, .6, 1.66, 2.4, 2.6], [3.0, .66, .62, .7, 1.7, 2.4, 2.8], [3.9, .78, 1.02, .78, 1.74, 2.4, 2.8], [5.0, .82, 1.06, .8, 1.76, 2.4, 2.8], [8.8, .82, 1.02, .78, 1.78, 2.4, 2.8], [11.6, .46, .7, .4, 2.02], [13.9, .12, .26, .1, 2.35]],
  kk: { s: 4.45, zl: 1.12, s0: 3.2, s1: 5.2, lebar: .36, tebal: .05, tinggi: .38, tb: .035, pita: { x: [0, .52], z: [2.16, 2.56], w: [.46, .56], k: .86, g: .06, akhir: .7 } },
  garis: [2.7, 5.6, 8.2, 10.4], jendela: [[5.8, 8.9, 4, 2.16, { w: .15, h: .18 }]], pintu: [[1, 5.4, 1.35, .65, 1.35], [1, 9.0, 1.35, 1.25, 1.3]], antena: [5.6, 7.4, 9.2], antenaBawah: [5.4, 9.6], lampu: 6.6,
  sayap: { st: [[.6, 5.2, 2.2, 1.1, .16, .018, 2], [3, 5.5, 1.85, 1.35, .15, .018, 2], [7.75, 6.1, 1.05, 1.92, .12, .01], [7.95, 6.4, .8, 2.05, .1, 0], [8.1, 6.9, .45, 2.5, .09, 0]], flap: [[1.0, 5.2, .7], [5.4, 7.6, .74]], rusuk: [4], tepi: GELAP },
  sirip: [{ st: [[2.4, 9.8, 4.2, .02], [2.8, 11.2, 2.8, .09], [4.0, 12.3, 1.75, .1], [4.16, 12.4, 1.65, .1]], kemudi: [2.8, 3.9, .64], rusuk: [] }], stab: { st: b([[.05, 12.6, 1.4, 4.18, .1, 0], [2.4, 13.05, .9, 4.18, .09, 0]], .25), elev: [.3, 2.3, .62] },
  utama: { at: [[2.25, 6.5]], z: 1.2, R: .3, W: .2, kolom: [0], tiang: .07, pintu: [.24, .8, .4, .85] }, hidung: { s: 2.2, z: 1.2, R: .24, W: .16, kolom: [0], tiang: .06 },
  ekstra: J => { const { K, Y, A } = J; K.baling('baling', [0, Y(.3), 1.62], 1.33, 5, { lebar: .22, spinner: [.24, .55] }); K.gerak.baling = ['z', 0, 24]; bolaKamera(J, 7.4, 0, .26);
    DUA.forEach(([s, n]) => K.add('knalpot_' + n, `${pipa([[s * .3, Y(1.5), 1.5], [s * .62, Y(1.75), 1.42], [s * .7, Y(2.3), 1.38]], .1)}`, CAT('#6d6259', .5, .5))); K.add('mulut_udara', kotak(.42, .1, .16, 0, Y(.66), 1.4, .05), HITAM); void A; },
});
void [pilon, gondolaSelang, PERAK2, GARIS, BIRU, HIDUNG, silinder, bola, KACA];
if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-besar-21.mjs', ASET);
