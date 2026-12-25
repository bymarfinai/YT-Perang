// Kit alutsista: pesawat besar negara lain, gelombang 2 berkas 1: pengebom dan angkut 1945–1966.
// Pakai: node tools/forma/kit-alut-besar-20.mjs [kunci…]   · resep: kit-alut-besar-10.mjs · kaca kokpit bergambar (kk) & sikap roda ekor: kit-alut-besar-20-alat.mjs
import { resep20, q, b, bs, tabung, benjol, naselKembar, rodaEkor, gondolaSelang, bolaKamera, topang, kabinKanopi, AG, TK, PL, PB } from './kit-alut-besar-20-alat.mjs';
import { tangki, cermin, satukan, pilon, bom, GELAP, LOGAM, PUTIH, GARIS } from './kit-alut-besar.mjs';
import { badan, kotak, silinder, bola, pipa, sirip, deret, DUA, CAT, HITAM, KACA, tulis } from './alat-perang.mjs';
const ASET = {};
export const DATA = {};
const pes = resep20(ASET, DATA);
const PERAK = CAT('#bcc1c1', .4, .45), PERAK2 = CAT('#a6acad', .45, .4), HIDUNG = CAT('#4a4f52', .7);

/* ---------- PENGEBOM JET EMPAT MESIN 1948 ---------- North American B-45A Tornado. P 22,96 × L 27,13 × T 7,67. Ciri: dua nasel GEPENG berisi dua mesin berdampingan, sayap lurus tebal di bahu, kanopi gelembung dua pilot beriring, hidung kaca pembidik, stabilo mendongak tajam, menara ekor. */
pes('pengebom-jet-nasel-gepeng-48', ['Pengebom jet bernasel gepeng 1948', PB, 'North American B-45A Tornado', 1948, [27.13, 22.96, 7.67]], {
  A: PERAK, B: PERAK2,
  st: [[0, .12, .12, .12, 2.0], [.22, .42, .4, .42, 2.0], [1.1, .8, .78, .8, 2.06], [2.6, .97, 1.0, .97, 2.15], [4.2, 1.02, 1.1, 1.06, 2.2], [12, 1.02, 1.12, 1.05, 2.25], [17, .75, .88, .72, 2.55], [21, .46, .55, .45, 2.8], [22.3, .36, .38, .36, 2.82]],
  hk: { s: 1.25, cincin: [.5], jari: 6, jok: .16 }, sebelum: J => kabinKanopi(J, { st: [[3.0, .08, .08, .1, 3.0], [3.7, .42, .55, .4, 3.02], [4.6, .52, .9, .45, 3.04, 2.3], [6.4, .52, .92, .45, 3.04, 2.3], [7.6, .36, .5, .4, 3.04], [8.6, .06, .1, .1, 3.04]], alas: 3.12, cincin: [3.95, 5.35, 6.9], kursi: [[0, 4.75, 'pilot'], [0, 6.2, 'kopilot']], zj: 2.8, w: .4 }),
  garis: [2.4, 8.6, 11.6, 14.6, 17.6, 20], bom: [8.8, 13.6, .72, 1.2], jalur: [[3, 20, 2.45]], antena: [10.4, 13.2], lampu: 12,
  sayap: { st: b([[.8, 8.0, 5.5, 2.95, .14, .012], [5.0, 8.6, 4.5, 3.08, .13, .012], [12.9, 10.1, 2.2, 3.4, .1, .01]], .66), flap: [[1.2, 2.0, .74], [4.7, 8.4, .74], [8.7, 12.7, .74]], rusuk: [6.4, 10] },
  sirip: [{ st: bs([[3.1, 15.6, 6.8, .03], [3.8, 17.8, 4.5, .1], [6.5, 19.4, 2.9, .1]], 1.17), kemudi: [3.9, 6.9, .64], rusuk: [5.2] }], stab: { st: b([[.2, 18.4, 3.3, 3.3, .11, 0], [5.9, 19.9, 1.8, 4.55, .1, 0]], .5), elev: [.5, 5.7, .64] },
  utama: { at: [[3.4, 10.8]], z: 1.9, R: .62, W: .36, kolom: [0], tiang: .11, pintu: [.42, 1.5, .8, 1.45] }, hidung: { s: 3.1, z: 1.4, R: .36, W: .2 },
  menara: [{ s: 22.05, z: 2.82, R: .38, arah: 'ekor', L: .6 }],
  ekstra: J => { naselKembar(J, 'a', { at: [3.4, 5.4, 2.42], R: .43, d: 1.02, L: 8.6 }); J.K.add('ekor_kaca', `${J.T.kulit(J.Y(20.9), J.Y(21.8), .012, .03)} | intersect(${kotak(4, 3, 2, 0, J.Y(21.3), 3.95)})`, KACA); },
});
/* ---------- TANKER BERBALING DAN BERJET 1957 ---------- Boeing KB-50J (dari B-50). P 32,0 × L 43,05 × T 10,24. Ciri: hidung KACA setengah bola rata tanpa undakan kaca depan, empat mesin bintang gemuk berdagu + DUA JET kecil di bawah sayap luar, gondola selang di ujung sayap, sirip menjulang. */
pes('tanker-baling-jet-57', ['Pesawat tanker baling dan jet 1957', TK, 'Boeing KB-50J Superfortress', 1957, [43.05, 32, 10.24]], {
  A: PERAK, B: PERAK2, n: 4, seg: 26,
  st: [[0, .4, .4, .4, 2.62], [.12, .78, .78, .78, 2.63], [.55, 1.14, 1.14, 1.14, 2.67], [1.3, 1.36, 1.36, 1.36, 2.72], [2.6, 1.45, 1.45, 1.45, 2.75], [18.5, 1.45, 1.45, 1.45, 2.75], [25, 1.02, 1.15, .86, 3.05], [30.2, .46, .58, .42, 3.5], [31.7, .2, .28, .2, 3.6]],
  hk: { s: 1.8, cincin: [.45, 1.05], jari: 12, orang: false }, kk: { s: 2.85, zl: 1.95, s0: 1.7, s1: 4.1, lebar: .62, samping: [q(1.92, 2.62, 2.5, 2.62, 2.5, 3.4, 1.92, 3.34), q(2.62, 2.62, 3.3, 2.62, 3.25, 3.36, 2.62, 3.4)], atas: [q(.12, 1.95, .62, 1.95, .62, 2.6, .12, 2.6)] },
  garis: [4.4, 7.6, 11, 18, 21.4, 24.8, 28], jalur: [[3, 28, 2.4]], jendela: [[[20.6, 26.4], 0, 0, 3.2, { w: .26, h: .26 }]], pintu: [[-1, 6.2, 2.7, .8, 1.4]], antena: [8, 16.4], lampu: 13,
  sayap: { st: b([[.9, 10.5, 5.6, 2.3, .17, .018, 1], [5.1, 11.0, 4.9, 2.62, .16, .018, 1], [20.5, 13.6, 2.1, 3.85, .11, .01]], 1.0), flap: [[1.6, 12, .74], [12.4, 20.2, .76]], rusuk: [7.6, 13.4] },
  radial: [{ at: [[5.1, 8.0, 2.85], [10.0, 9.1, 3.2]], R: .86, L: 1.9, ekor: [4.4, .1], Rp: 2.5, bilah: 4, lebar: .5, spinner: [.24, .6], dagu: 1, turun: .25, gemuk: 1.02 }],
  jet: { at: [[15.4, 12.1, 2.12]], R: .48, L: 4.0, gaya: 'lurus', ekor: .6, tPilon: .1 },
  sirip: [{ st: bs([[3.8, 18.6, 11.4, .02], [4.7, 24.2, 6.4, .1], [9.2, 27.7, 3.4, .1]], 1.04), kemudi: [4.8, 9.4, .68], rusuk: [6.4, 8] }], stab: { st: b([[.3, 26.2, 4.0, 3.5, .11, 0], [6.1, 27.6, 2.3, 3.56, .1, 0]], .6), elev: [.7, 5.9, .64] },
  utama: { at: [[5.1, 14.6]], z: 2.5, R: .7, W: .42, tiang: .15, pintu: [.95, 2.0, .9, 2.0] }, hidung: { s: 4.7, z: 1.9, R: .46, W: .26 },
  ekstra: J => { gondolaSelang(J, 19.8, .72, 3.6, .34, .7); benjol(J, 'selang_ekor', [[28.4, .1, .1, .1, 3.0], [29.2, .34, .3, .34, 2.95], [30.6, .34, .3, .3, 3.05], [31.4, .2, .16, .16, 3.1]], J.B, 18); J.K.add('selang_ekor_corong', silinder(.16, .4, 0, J.Y(31.6), 3.1, 'y', 14), PUTIH); },
});
/* ---------- PENGEBOM BERAT EMPAT BALING 1945 ---------- Avro Lincoln B.2 (penerus Lancaster; Malaya & Mau Mau). P 23,86 × L 36,58. Ciri: badan bersisi rata, hidung kaca bersudut dengan dua senapan di atasnya, rumah kaca pilot menonjol, sayap sangat panjang, dua sirip lonjong, berdiri di roda ekor. Tinggi buku 5,27 m; di sini sampai ujung baling. */
pes('pengebom-berat-sirip-lonjong-45', ['Pengebom berat bersirip lonjong 1945', PB, 'Avro Lincoln B.2 (tinggi sampai ujung baling)', 1945, [36.58, 23.86, 5.55]], {
  A: CAT('#aab2b4', .6, .05), B: CAT('#34383a', .7), perut: 3.0, seg: 26,
  st: [[0, .26, .3, .34, 2.42, 2.6], [.12, .5, .52, .6, 2.42, 2.8], [1.1, .76, .86, .92, 2.55, 3, 3], [2.2, .86, 1.18, 1.06, 2.75, 3, 3.2], [3.2, .9, 1.2, 1.12, 2.85, 3, 3.4], [13.5, .9, 1.14, 1.15, 2.9, 3, 3.4], [19, .7, .95, .72, 3.1, 2.6], [22.2, .42, .6, .5, 3.25], [22.9, .34, .4, .4, 3.25]],
  hk: { s: 1.2, cincin: [.6], jari: 4, jok: .14 }, bom: [5.0, 13.2, .72, 1.1],
  sebelum: J => kabinKanopi(J, { st: [[2.5, .3, .1, .1, 3.86, 3], [3.0, .58, .6, .4, 3.9, 3.2], [3.6, .68, .88, .4, 3.92, 3.4], [5.6, .68, .86, .4, 3.92, 3.4], [6.6, .5, .5, .4, 3.95, 3], [7.2, .1, .1, .1, 3.95]], alas: 3.98, cincin: [3.1, 3.7, 4.4, 5.1, 5.8], balok: true, kursi: [[.3, 4.35, 'pilot'], [-.3, 4.35, 'teknisi']], zj: 3.6, w: .52, dalam: 1.0 }),
  garis: [2.3, 7.4, 9.4, 13.6, 16.8, 20], jalur: [[2, 21, 3.05]], jendela: [[[8.4, 14.6, 16.2], 0, 0, 3.35, { w: .12, h: .13 }]], pintu: [[1, 18.2, 3.0, .8, 1.2]], antena: [8.2],
  sayap: { st: b([[.7, 6.5, 5.5, 2.35, .17, .018, 2], [4.2, 6.6, 5.0, 2.42, .17, .018, 2], [17.2, 8.7, 2.1, 3.6, .11, .012]], 1.08), flap: [[1.3, 9.4, .76], [9.7, 17, .74]], rusuk: [6.4, 12], tepi: GELAP },
  turbo: { at: [[3.9, 3.6, 2.7], [8.3, 4.1, 3.08]], R: .5, L: 5.6, Rp: 1.98, bilah: 3, lebar: .34, spinner: [.3, .8], naik: .05, dagu: 1.15, garis: [.12, .3], bahan: CAT('#34383a', .7) },
  sirip: [{ x: 5.15, st: bs([[2.55, 22.3, 1.2, .07], [2.8, 21.6, 2.1, .1], [3.6, 21.0, 2.8, .1], [5.2, 21.2, 2.5, .1]], .75), kemudi: [2.9, 5.4, .6], rusuk: [4.2] }], stab: { st: [[.2, 20.4, 3.0, 3.75, .11, 0], [5.15, 21.1, 2.0, 3.85, .1, 0]], elev: [.5, 4.7, .62] },
  utama: { at: [[3.9, 7.7]], z: 2.5, R: .82, W: .5, kolom: [0], tiang: .13, penopang: [1.5, 2.4], pintu: [.66, 1.6, .8, 2.0] },
  menara: [{ s: 9.6, R: .56, kaca: true, z: 4.0 }, { s: 23.05, z: 3.25, R: .46, arah: 'ekor', kaca: true, L: .5 }], sikap: { u: [7.7, .82], e: [19.6, 2.06, .28] },
  ekstra: J => { const { K, Y } = J; rodaEkor(J, 19.6, 2.06, .28, .2, 2.75); K.add('menara_hidung', bola(.44, .5, .4, 0, Y(1.75), 3.62, 16), J.A); K.ulang('meriam_hidung', silinder(.04, 1.1, 0, 0, 0, 'y', 8), [[-.2, Y(1.05), 3.68], [.2, Y(1.05), 3.68]], HITAM); benjol(J, 'kubah_radar', [[15.0, .1, .1, .1, 1.95], [15.5, .5, .2, .46, 1.95], [17.0, .5, .2, .46, 2.05], [17.8, .1, .1, .1, 2.35]], HIDUNG, 20); },
});
/* ---------- PATROLI LAUT BERODA EKOR 1952 ---------- Avro Shackleton MR.2. P 26,59 × L 36,58. Ciri: masih beroda EKOR (MR.3 beroda hidung), hidung mancung dengan dua meriam dan jendela pembidik di dagu, kubah radar SILINDER di belakang sayap, ujung ekor bening, baling ganda berlawanan. Tinggi buku 5,1 m; di sini sampai ujung baling. */
pes('patroli-laut-roda-ekor-52', ['Pesawat patroli laut beroda ekor 1952', PL, 'Avro Shackleton MR.2 (tinggi sampai ujung baling)', 1952, [36.58, 26.59, 5.56]], {
  A: CAT('#5e6b72', .6, .05), B: CAT('#5e6b72', .6, .05), atap: [3.95, CAT('#dcded9', .5)], seg: 26,
  st: [[0, .1, .1, .12, 2.75], [.3, .36, .34, .5, 2.72], [1.4, .7, .72, .95, 2.7, 2.4, 2.6], [2.8, .95, 1.05, 1.12, 2.8, 2.8, 3], [4.4, 1.08, 1.4, 1.2, 2.88, 2.8, 3], [15.5, 1.08, 1.38, 1.2, 2.9, 2.8, 3], [21, .8, 1.05, .78, 3.15, 2.4], [24.6, .42, .5, .45, 3.4], [26.4, .1, .12, .1, 3.45]],
  kk: { s: 4.25, zl: 2.85, s0: 2.9, s1: 5.4, lebar: .44, dinding: CAT('#51585a', .8), ds: [2.0, 4.0], depan: [q(.04, 3.7, .46, 3.68, .42, 4.16, .04, 4.2)], samping: [q(3.45, 3.62, 3.95, 3.6, 4.0, 4.08, 3.62, 4.08), q(4.05, 3.6, 4.6, 3.6, 4.6, 4.08, 4.1, 4.1), q(4.72, 3.6, 5.2, 3.6, 5.1, 4.06, 4.72, 4.08)], atas: [q(.08, 3.7, .5, 3.75, .5, 4.4, .08, 4.4)] },
  bom: [7.6, 14.4, .8, 1.3], garis: [2.6, 5.7, 8, 15.4, 18, 21, 23.6], jendela: [[[6.6, 16.4, 18.0], 0, 0, 3.55, { w: .24, h: .2 }]], pintu: [[1, 17.2, 3.0, .85, 1.35]], antena: [7.2, 9.6],
  sayap: { st: b([[.7, 7.4, 5.5, 2.4, .17, .018, 1], [4.2, 7.5, 5.0, 2.5, .17, .018, 1], [17.2, 9.6, 2.1, 3.62, .11, .012]], 1.08), flap: [[1.4, 9.6, .75], [9.9, 17, .74]], rusuk: [6.6, 12.6], tepi: GELAP },
  turbo: { at: [[3.9, 4.6, 2.72], [8.3, 5.1, 3.08]], R: .54, L: 5.6, Rp: 1.98, bilah: 3, lebar: .32, kontra: .38, spinner: [.32, .85], naik: .1, dagu: 1.4, garis: [.12, .3], catSpinner: CAT('#a63a32', .55) },
  sirip: [{ x: 5.0, st: bs([[2.75, 24.9, 1.1, .07], [3.05, 24.1, 2.1, .1], [4.0, 23.6, 2.8, .1], [5.6, 23.9, 2.4, .1]], .85), kemudi: [3.15, 5.7, .6], rusuk: [4.6] }], stab: { st: [[.2, 23.0, 3.0, 3.9, .11, 0], [5.0, 23.7, 2.2, 4.1, .1, 0]], elev: [.5, 4.6, .62] },
  utama: { at: [[3.9, 8.9]], z: 2.6, R: .8, W: .36, kolom: [-.26, .26], tiang: .13, penopang: [1.5, 2.5], pintu: [.7, 1.6, .8, 2.1] }, sikap: { u: [8.9, .8], e: [21.6, 2.12, .28] },
  ekstra: J => { const { K, Y, T } = J; rodaEkor(J, 21.6, 2.12, .28, .16, 2.8, { ganda: .2 }); K.ulang('meriam_hidung', silinder(.045, 1.5, 0, 0, 0, 'y', 8), [[-.16, Y(.35), 3.3], [.16, Y(.35), 3.3]], HITAM); K.add('menara_hidung', badan([[Y(.55), .1, .1, .1, 3.25], [Y(.9), .34, .3, .3, 3.25], [Y(1.7), .4, .36, .4, 3.3], [Y(2.5), .1, .1, .1, 3.4]], { seg: 18, n: 3 }), KACA);
    K.add('jendela_bidik', `${T.kulit(Y(.35), Y(1.3), .008, .03)} | intersect(${kotak(4, 3, .62, 0, Y(.8), 2.45)})`, KACA); K.add('kubah_radar', `${silinder(.56, .7, 0, Y(16.6), 1.86, 'z', 28)} | add(${bola(.56, .56, .2, 0, Y(16.6), 1.52, 24)})`, GELAP); K.add('ekor_bening', T.kulit(Y(25.3), Y(26.3), .008, .03), KACA); },
});
/* ---------- PENGEBOM TORPEDO JET 1952 ---------- Tu-14T. P 21,95 × L 21,69 × T 5,69. Ciri: sayap LURUS dengan dua nasel jet panjang di bawahnya, ekor justru bersapu, kaca pembidik kecil di hidung, kanopi pilot tunggal, menara ekor, biru laut; pembawa torpedo angkatan laut. */
pes('pengebom-torpedo-jet-52', ['Pengebom torpedo jet 1952', PB, 'Tupolev Tu-14T', 1952, [21.69, 21.95, 5.69]], {
  A: CAT('#6d8494', .55, .08), B: CAT('#c3cbcc', .55), perut: 1.75,
  st: [[0, .1, .1, .1, 1.72], [.22, .36, .34, .36, 1.72], [1.3, .7, .68, .7, 1.8], [2.8, .88, .92, .9, 1.9], [4.4, .95, 1.05, .98, 1.98], [12.5, .95, 1.0, .98, 2.0], [17, .68, .78, .62, 2.3], [20.4, .46, .52, .44, 2.6], [21.1, .42, .45, .42, 2.62]],
  hk: { s: 1.5, cincin: [.65], jari: 4, wilayah: null, jok: .1 }, sebelum: J => kabinKanopi(J, { st: [[3.0, .08, .08, .1, 2.65], [3.6, .4, .5, .4, 2.68], [4.3, .5, .84, .45, 2.7, 2.4], [5.1, .48, .8, .45, 2.7, 2.4], [6.4, .28, .42, .4, 2.75], [8.2, .06, .08, .1, 2.8]], alas: 2.8, cincin: [3.85, 5.3], balok: true, kursi: [[0, 4.55, 'pilot']], zj: 2.42, w: .4, dalam: .72 }),
  bom: [7.4, 12.0, .6, 1.0], garis: [2.6, 7.0, 9.6, 12.4, 15.4, 18.4], jalur: [[2, 19, 2.3]], antena: [9.2], lampu: 11, radom: null,
  sayap: { st: b([[.75, 7.6, 4.6, 2.55, .13, .012], [3.3, 7.9, 4.0, 2.6, .13, .012], [10.3, 9.0, 2.0, 2.72, .1, .01]], .54, .4), flap: [[1.2, 2.3, .74], [4.2, 6.8, .74], [7.0, 10.1, .74]], rusuk: [5.2, 8] },
  jet: { at: [[3.3, 5.1, 2.0]], R: .66, L: 7.4, gaya: 'lurus', pilon: false, ekor: .5, bilah: 14 },
  sirip: [{ st: [[2.7, 14.6, 6.0, .02], [3.5, 17.0, 3.9, .1], [5.35, 18.7, 2.6, .1], [5.69, 19.1, 1.7, .07]], kemudi: [3.6, 5.2, .68] }], stab: { st: [[.2, 17.6, 2.8, 3.25, .1, 0], [3.4, 19.6, 1.6, 3.35, .09, 0], [3.7, 19.9, 1.0, 3.36, .07, 0]], elev: [.45, 3.3, .66] },
  utama: { at: [[3.3, 10.2]], z: 1.7, R: .52, W: .3, kolom: [0], tiang: .1, pintu: [.36, 1.3, .6, 1.25] }, hidung: { s: 2.7, z: 1.2, R: .34, W: .18 }, menara: [{ s: 21.05, z: 2.62, R: .42, arah: 'ekor', L: .6 }],
  ekstra: J => { const { K, Y, W } = J; tabung(J, 'nasel_atas', 3.3, [[6.8, .1, .1, .3, 2.55], [8.2, .52, .4, .6, 2.5], [11.6, .5, .36, .6, 2.5], [13.6, .1, .1, .2, 2.5]]); K.add('ekor_kaca', `${J.T.kulit(Y(19.4), Y(20.7), .012, .03)} | intersect(${kotak(4, 3, 2, 0, Y(20.1), 3.82)})`, KACA); void W; },
});
/* ---------- ANGKUT PAUS RODA EKOR 1944 ---------- Curtiss C-46F Commando ("The Hump" Himalaya). P 23,27 × L 32,92 × T 6,62. Ciri: badan GEMUK dua gelembung berlipatan di pinggang, hidung bulat licin TANPA undakan dengan jendela banyak, dua mesin besar, roda ekor. */
pes('angkut-paus-roda-ekor-44', ['Pesawat angkut badan paus beroda ekor 1944', AG, 'Curtiss C-46F Commando', 1944, [32.92, 23.27, 6.62]], {
  A: CAT('#6b7450', .7), B: CAT('#8f9794', .65), perut: 2.1, n: 4, seg: 28,
  st: [[0, .12, .12, .12, 2.35], [.2, .55, .55, .5, 2.36], [.8, .98, 1.05, .9, 2.48], [2.0, 1.32, 1.6, 1.25, 2.68], [3.6, 1.5, 1.92, 1.48, 2.82, 2.1], [5.5, 1.55, 1.95, 1.58, 2.85, 2.1], [12, 1.5, 1.88, 1.52, 2.9, 2.1], [17.5, .95, 1.35, .92, 3.2], [22, .24, .42, .26, 3.6], [23.2, .05, .1, .06, 3.65]],
  kk: { s: 2.85, zl: 2.3, s0: 1.35, s1: 4.1, lebar: .5, ds: [.3, 2.6], r: .08, depan: [q(.04, 3.02, .5, 3.02, .45, 3.72, .04, 3.76), q(.57, 3.02, .96, 3.0, .86, 3.6, .52, 3.71)], samping: [q(1.55, 2.98, 2.15, 2.98, 2.2, 3.6, 1.75, 3.56), q(2.27, 2.98, 2.9, 2.98, 2.9, 3.62, 2.32, 3.62), q(3.02, 2.98, 3.6, 3.0, 3.5, 3.55, 3.02, 3.62), q(1.0, 2.4, 1.5, 2.4, 1.5, 2.8, 1.05, 2.8)] },
  garis: [4.4, 8, 11.4, 15, 18.4], jalur: [[2.4, 20, 2.42, GELAP, .022]], jendela: [[5.4, 12.4, 7, 3.2, { w: .16, h: .16 }]], pintu: [[-1, 14.6, 2.75, 2.3, 1.8], [-1, 4.9, 2.75, .7, 1.4], [1, 14.0, 2.75, .8, 1.6]], antena: [5.2, 7.4],
  sayap: { st: b([[1.0, 6.2, 6.4, 1.75, .17, .018, 1], [4.4, 6.4, 5.7, 1.88, .17, .018, 1], [15.4, 9.4, 2.2, 3.05, .11, .012]], 1.06), flap: [[1.5, 3.6, .74], [5.2, 9.6, .74], [9.9, 15.2, .74]], rusuk: [6.6, 11.6], tepi: GELAP },
  radial: { at: [[4.4, 3.4, 2.4]], R: .76, L: 1.7, ekor: [6.0, -.1], Rp: 2.06, bilah: 4, lebar: .36, dagu: 0, gemuk: 1.06, n: 9 },
  sirip: [{ st: bs([[4.1, 14.4, 7.8, .02], [5.0, 17.6, 5.0, .1], [6.9, 19.2, 3.7, .1]], 1.25), kemudi: [4.6, 7.4, .62], rusuk: [6.2] }], stab: { st: b([[.3, 18.8, 3.3, 3.75, .11, 0], [4.4, 19.7, 2.4, 3.78, .1, 0]], .8), elev: [.6, 4.3, .62] },
  utama: { at: [[4.4, 7.5]], z: 2.0, R: .72, W: .44, kolom: [0], tiang: .12, penopang: [1.4, 2.0], pintu: [.55, 1.5, .8, 1.75] }, sikap: { u: [7.5, .72], e: [20.0, 1.85, .28] }, ekstra: J => rodaEkor(J, 20.0, 1.85, .28, .2, 2.9),
});
/* ---------- ANGKUT GUDANG TERBANG 1955 ---------- Blackburn Beverley C.1. P 30,3 × L 49,38 × T 11,81. Ciri: badan KOTAK raksasa dengan pilot di puncak hidung tumpul, ekor menjulur tinggi berongga penumpang, dua sirip besar, RODA TETAP berpenopang, empat mesin bintang di sayap atas. */
pes('angkut-gudang-terbang-55', ['Pesawat angkut gudang terbang 1955', AG, 'Blackburn Beverley C.1', 1955, [49.38, 30.3, 11.81]], {
  A: CAT('#b4babb', .5, .2), B: CAT('#9aa1a3', .55), atap: [5.55, CAT('#dfe1dc', .5)], seg: 30, n: 3,
  st: [[0, .7, .9, 1.0, 3.3, 2.8, 3], [.2, 1.25, 1.55, 1.55, 3.3, 2.8, 3], [.9, 1.72, 2.4, 2.1, 3.4, 2.8, 3.4], [2.2, 1.95, 3.05, 2.45, 3.55, 2.8, 3.8], [3.4, 1.98, 3.15, 2.5, 3.6, 2.8, 4], [16.6, 1.98, 3.15, 2.5, 3.6, 2.8, 4], [19.2, 1.8, 2.2, 1.7, 4.5, 2.8, 3], [21.6, 1.35, 1.5, 1.25, 5.15, 2.6], [27.4, .75, .85, .75, 5.75], [29.3, .3, .4, .35, 5.85]],
  kk: { s: 2.35, zl: 4.0, s0: .95, s1: 3.6, lebar: .72, pita: { x: [0, .72, 1.42], z: [4.95, 5.68], w: [.7, .75], turun: .05, k: .92, akhir: .85 }, samping: [q(.95, 4.25, 1.5, 4.25, 1.5, 4.68, 1.05, 4.7)], atas: [q(.1, 1.7, .7, 1.75, .7, 2.3, .1, 2.3)] },
  garis: [4.2, 7.6, 11, 14.4, 17.2, 20.4, 24], jendela: [[5.6, 14.8, 5, 4.9, { w: .22, h: .22 }], [19.8, 25.4, 6, 5.9, { w: .18, h: .2 }]], pintu: [[-1, 4.9, 2.3, .85, 1.7], [-1, 15.2, 2.5, 1.2, 2.0], [1, 15.2, 2.5, 1.2, 2.0]], antena: [5.4, 19],
  sayap: { st: b([[.3, 8.2, 7.0, 6.85, .17, .02], [8.5, 9.0, 5.6, 7.0, .16, .02], [23.3, 10.6, 3.0, 7.35, .12, .012]], 1.38), flap: [[2.2, 14.4, .74], [14.8, 23, .74]], rusuk: [7.6, 13.6, 18.6], tepi: GELAP }, punggung: [7.8, 16, 1.7, 6.75, .32],
  radial: { at: [[5.5, 6.1, 6.7], [11.6, 6.7, 6.8]], R: .78, L: 1.7, ekor: [3.6, .1], Rp: 2.35, bilah: 4, lebar: .4, spinner: [.42, 1.0], n: 9 },
  sirip: [{ x: 6.5, st: bs([[5.2, 26.6, 2.4, .07], [5.7, 26.0, 3.6, .1], [10.2, 26.6, 3.2, .1]], 1.6), kemudi: [5.9, 10.6, .6], rusuk: [7.6, 9.2] }], stab: { st: b([[.2, 25.6, 4.4, 6.45, .11, 0], [6.5, 26.0, 3.6, 6.55, .1, 0]], .5), elev: [.7, 6.1, .62] },
  utama: { at: [[3.0, 12.4]], z: 4.6, R: .62, W: .44, kolom: [-.42, .42], baris: [-.8, .8], tiang: .19 }, hidung: { s: 2.9, z: 2.0, R: .56, W: .38, tiang: .15, pintu: 0 }, lampu: 9,
  ekstra: J => { const { K, Y, A } = J; K.add('penopang_roda', satukan(DUA.flatMap(([s]) => [pipa([[s * 1.85, Y(12.4), 4.9], [s * 3.0, Y(12.4), 4.55]], .16), pipa([[s * 1.85, Y(12.4), 1.5], [s * 3.0, Y(12.4), 2.0]], .13), pipa([[s * 1.8, Y(10.4), 2.2], [s * 3.0, Y(12.3), 1.7]], .1), pipa([[s * 1.8, Y(14.4), 2.2], [s * 3.0, Y(12.5), 1.7]], .1)])), LOGAM); topang(J, 'penutup_roda', [3.0, 12.4, 2.2], [3.0, 12.4, 4.6], 1.1); K.add('garis_pintu_belakang', satukan([kotak(.05, 3.0, 3.4, 0, Y(18.4), 2.9)]) + ` | intersect(${J.T.kulit(Y(17), Y(20.2), .01, .04)})`, GARIS); void A; },
});
/* ---------- ANGKUT KAPSUL BATANG KEMBAR 1962 ---------- Armstrong Whitworth Argosy C.1. P 27,18 × L 35,05 × T 8,96. Ciri: badan KAPSUL pendek dengan hidung radar bulat dan kokpit bertengger DI ATAS punggungnya, dua batang ekor dari mesin dalam, empat turboprop, pintu belakang terbelah. */
pes('angkut-kapsul-batang-kembar-62', ['Pesawat angkut kapsul batang kembar 1962', AG, 'Armstrong Whitworth Argosy C.1', 1962, [35.05, 27.18, 8.96]], {
  A: CAT('#b9bfbf', .45, .3), B: CAT('#9da4a6', .5), atap: [3.9, CAT('#e0e2dd', .5)], n: 4, seg: 28,
  st: [[0, .12, .12, .12, 2.25], [.3, .68, .66, .62, 2.26], [1.4, 1.26, 1.3, 1.12, 2.4], [2.3, 1.5, 1.75, 1.38, 2.55, 2.2], [3.5, 1.68, 2.3, 1.6, 2.7, 2.1, 2.4], [4.8, 1.72, 2.25, 1.66, 2.75, 2.3, 2.6], [14.6, 1.72, 2.25, 1.66, 2.75, 2.3, 2.6], [17.4, 1.42, 1.85, 1.3, 2.95], [19.4, .8, 1.0, .7, 3.2], [20.2, .2, .25, .2, 3.3]],
  kk: { s: 4.0, zl: 3.0, s0: 2.7, s1: 5.3, lebar: .52, pita: { x: [0, .46, .92], z: [3.98, 4.6], w: [.55, .6, .5], k: .86, akhir: .6 } },
  radom: 1.2, radomBahan: HIDUNG, garis: [2.4, 5.4, 8.4, 11.4, 14.4, 16.4], jendela: [[6.4, 13.6, 5, 3.3, { w: .24, h: .24 }]], pintu: [[-1, 5.8, 2.5, .8, 1.6], [-1, 13.0, 2.4, .95, 1.8], [1, 13.0, 2.4, .95, 1.8]], antena: [6.6, 9],
  sayap: { st: b([[.3, 7.2, 4.0, 5.0, .16, .018], [5.0, 7.25, 3.8, 5.05, .16, .018], [16.7, 8.6, 1.8, 5.5, .12, .012]], .82), flap: [[1.8, 4.3, .74], [5.7, 10.6, .74], [10.9, 16.5, .74]], rusuk: [7.4, 12.8], tepi: GELAP }, punggung: [6.4, 12, 1.2, 5.0, .26],
  turbo: { at: [[5.0, 5.0, 4.78], [9.7, 5.5, 4.95]], R: .5, L: 4.8, Rp: 1.75, bilah: 4, lebar: .3, spinner: [.29, .85], naik: .1, dagu: 1, garis: [.13, .32] },
  sirip: [{ x: 5.0, st: bs([[4.2, 24.2, 2.6, .07], [4.8, 23.2, 3.7, .1], [7.7, 24.3, 2.6, .1]], 1.26), kemudi: [4.9, 8.0, .6], rusuk: [6.4] }], stab: { st: [[0.02, 23.9, 2.6, 5.55, .11, 0], [5.0, 23.9, 2.6, 5.55, .11, 0]], elev: [.3, 4.5, .62] },
  utama: { at: [[5.0, 10.3]], z: 4.2, R: .52, W: .32, tiang: .13, penopang: [1.4, 4.2], pintu: [.66, 1.7, .9, 3.6] }, hidung: { s: 2.8, z: 1.5, R: .42, W: .26 },
  ekstra: J => { const { K, Y, T } = J; tabung(J, 'batang', 5.0, [[7.4, .42, .4, .44, 4.7], [10.4, .5, .52, .56, 4.7, 2.4], [16, .34, .42, .4, 4.85], [24, .22, .3, .26, 4.95], [27.1, .05, .1, .08, 5.0]], J.A, 20); K.add('garis_pintu_belakang', `${T.kulit(Y(15.2), Y(20.0), .008, .03)} | intersect(${satukan([kotak(.05, 6, 9, 0, Y(17.8), 3), kotak(9, .05, 9, 0, Y(15.4), 3)])})`, GARIS); },
});
/* ---------- ANGKUT DUA GELADAK 1955 ---------- Breguet Br.765 Sahara. P 28,94 × L 42,96 × T 9,91. Ciri: badan DUA GELADAK tinggi dan sempit dengan dua deret jendela, sayap menembus tengah badan, empat mesin bintang, dua sirip besar + sirip kecil di tengah, tangki di ujung sayap. */
pes('angkut-dua-geladak-55', ['Pesawat angkut dua geladak 1955', AG, 'Breguet Br.765 Sahara', 1955, [42.96, 28.94, 9.91]], {
  A: PERAK, B: PERAK2, atap: [4.7, CAT('#e0e2dd', .5)], n: 4, seg: 28,
  st: [[0, .3, .36, .4, 3.2], [.18, .74, .85, .85, 3.2], [.9, 1.18, 1.5, 1.4, 3.26], [2.2, 1.5, 2.15, 1.9, 3.36, 2.2], [3.6, 1.65, 2.5, 2.1, 3.42, 2.3], [15.6, 1.65, 2.5, 2.1, 3.42, 2.3], [21, 1.15, 1.9, 1.15, 3.9, 2.2], [26.4, .45, .8, .4, 4.75], [28.7, .1, .2, .12, 5.0]],
  kk: { s: 3.0, zl: 3.9, s0: 1.7, s1: 4.3, lebar: .52, pita: { x: [0, .38, .78, 1.1], z: [4.62, 5.2], w: [.5, .55, .5], k: .88, turun: .06, akhir: .8 } },
  garis: [4.6, 8, 12, 15.4, 18.6, 22], jendela: [[5.4, 17.4, 10, 4.5, { w: .2, h: .2 }], [[5.2, 6.4, 7.6, 14.6, 15.8, 17.0], 0, 0, 2.55, { w: .2, h: .2 }]], pintu: [[-1, 4.6, 4.6, .5, .1], [-1, 16.8, 2.9, .1, .1]], antena: [6, 9], lampu: 11,
  sayap: { st: b([[1.2, 8.0, 6.8, 3.15, .17, .018, 1], [5.4, 8.5, 5.8, 3.3, .16, .018, 1], [20.4, 11.4, 2.3, 4.25, .11, .012]], .9), flap: [[2.0, 12, .74], [12.4, 20.2, .74]], rusuk: [8, 14.6], tepi: GELAP },
  radial: { at: [[5.4, 5.7, 3.25], [10.2, 6.7, 3.6]], R: .72, L: 1.5, ekor: [4.8, .1], Rp: 2.05, bilah: 4, lebar: .36, dagu: 1, n: 9 },
  sirip: [{ st: bs([[5.0, 21.6, 6.4, .03], [5.8, 24.4, 3.4, .1]], .9), rusuk: [] }, { x: 6.1, st: bs([[4.6, 25.4, 1.6, .07], [5.2, 24.6, 3.0, .1], [8.3, 25.2, 2.8, .1]], 1.6), kemudi: [5.4, 8.7, .6], rusuk: [6.8] }], stab: { st: b([[.2, 24.2, 3.6, 5.3, .11, 0], [6.1, 24.8, 2.8, 5.5, .1, 0]], .8), elev: [.6, 5.7, .62] },
  utama: { at: [[5.4, 13.0]], z: 3.1, R: .56, W: .34, baris: [-.6, .6], kolom: [-.36, .36], tiang: .14, penopang: [1.4, 3.0], pintu: [.75, 2.2, .9, 2.5] }, hidung: { s: 3.4, z: 1.7, R: .46, W: .28 },
  ekstra: J => { tabung(J, 'tangki_ujung', 21.0, [[10.6, .05, .05, .05, 4.28], [11.6, .36, .36, .36, 4.28], [14, .36, .36, .36, 4.28], [15.4, .05, .05, .05, 4.3]]); J.T.pintu('pintu_atas', -1, J.Y(5.0), 4.35, .7, 1.4); J.T.pintu('pintu_bawah', -1, J.Y(16.6), 2.6, 1.6, 1.7); },
});
/* ---------- ANGKUT RAKSASA EMPAT TURBOPROP 1966 ---------- Short Belfast C.1. P 41,58 × L 48,42 × T 14,33. Ciri: badan BUNDAR raksasa berhidung radar tumpul, sayap di atas, empat turboprop, pintu ekor paruh berang-berang, bogi delapan roda di tonjolan perut, sirip tegak besar bersudut. */
pes('angkut-turboprop-raksasa-66', ['Pesawat angkut turboprop raksasa 1966', AG, 'Short Belfast C.1', 1966, [48.42, 41.58, 14.33]], {
  A: CAT('#c0c5c4', .48, .2), B: CAT('#a4abad', .5), atap: [4.95, CAT('#e2e4df', .5)], n: 4, seg: 30,
  st: [[0, .2, .2, .2, 2.85], [.4, 1.0, .95, .95, 2.88], [1.8, 1.9, 1.95, 1.7, 3.15], [3.6, 2.45, 2.85, 2.2, 3.5], [6.0, 2.72, 2.8, 2.7, 3.7], [25, 2.72, 2.8, 2.7, 3.7], [31, 2.1, 2.4, 1.7, 4.45], [37, 1.05, 1.5, .8, 5.4], [41.2, .25, .5, .25, 6.0]],
  kk: { s: 4.55, zl: 3.9, s0: 2.7, s1: 6.2, lebar: .72, tebal: .1, pita: { x: [0, .74, 1.5], z: [4.9, 5.58], w: [.8, .8, .7], k: .9, naik: .06, akhir: .55 }, atas: [q(.3, 3.8, .9, 3.8, .9, 4.4, .3, 4.4)] },
  muat: { s0: 7.0, sA: 24.4, sB: 29.0, sC: 34.4, zl: 1.75, langit: 5.4, w: 1.9, tebal: .14, rusuk: 2.0 }, radom: 1.3, radomBahan: HIDUNG, garis: [6.4, 11, 16, 23.8, 35.4], jendela: [[[8.6, 11.4, 20.4, 22.4], 0, 0, 4.5, { w: .2, h: .22 }]], pintu: [[-1, 7.6, 3.2, .95, 1.9], [-1, 23.0, 3.0, 1.0, 1.9], [1, 23.0, 3.0, 1.0, 1.9]], antena: [8, 11, 27],
  sayap: { st: b([[.4, 13.2, 6.6, 6.55, .16, .018], [8, 13.7, 5.4, 6.6, .15, .018], [23.1, 15.8, 2.5, 6.45, .11, .012]], 1.1), flap: [[2.8, 14.4, .74], [14.8, 22.8, .74]], rusuk: [9.6, 16.4], tepi: GELAP }, punggung: [11.8, 21.6, 1.9, 6.45, .42],
  turbo: { at: [[5.9, 9.7, 6.15], [12.2, 10.3, 6.2]], R: .66, L: 6.6, Rp: 2.44, bilah: 4, lebar: .5, spinner: [.4, 1.15], naik: .15, dagu: 1.1, garis: [.13, .32] },
  sirip: [{ st: [[6.2, 28.0, 12.4, .02], [7.4, 32.8, 7.4, .1], [13.7, 37.0, 4.0, .1], [14.33, 37.6, 2.9, .07]], kemudi: [7.6, 13.5, .66], rusuk: [9.6, 11.6] }], stab: { st: b([[.4, 34.2, 5.0, 6.15, .11, 0], [7.4, 36.6, 2.7, 6.3, .1, 0]], .8), elev: [1.2, 7.2, .64] },
  gondola: [2.5, [[14.4, .05, .1, .1, 1.7], [16.2, .72, .8, .72, 1.65, 2.8], [20.6, .74, .8, .72, 1.65, 2.8], [23, .05, .15, .15, 2.0]]], utama: { at: [[2.35, 18.4]], z: 1.7, R: .55, W: .34, kolom: [-.26, .26], baris: [-1.65, -.55, .55, 1.65], tiang: .16 }, hidung: { s: 6.3, z: 1.5, R: .5, W: .3, kolom: [-.3, .3] },
});
void [tangki, pilon, bom, cermin, PL, sirip, deret, bolaKamera, HITAM];
if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-besar-20.mjs', ASET);
