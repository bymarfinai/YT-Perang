// Kit alutsista gelombang 2: jet buatan Soviet/Rusia dan Inggris yang belum ada di -11. Mesin keluarganya di kit-alut-jet.mjs (baca kepalanya untuk arti data).
// Pakai: node tools/forma/kit-alut-jet-21.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci>
import { tulis, Kulit, kakiRoda, kotak, silinder, pipa, bola, bubutY, HITAM, KROM, CAT, DUA, M, hex } from './kit-alut-jet.mjs';
import { flanker } from './kit-alut-jet-2.mjs';
import { G1, G2, G4, GS, GL, G45, PERAK, KACA_GELAP, KACA_CARI, lempengX, moncong } from './kit-alut-jet-10.mjs';
import { pabrik, salin } from './kit-alut-jet-20.mjs';
export const DATA = {};
const ASET = {}, jet = pabrik(DATA, ASET);

/* ================= Soviet / Rusia ================= */
/* Ciri: jet Soviet PERTAMA: hidung bolong bersekat dengan MERIAM RAKSASA menjulur dari tengah mulut dan dua meriam di bawahnya, semburan keluar di bawah badan TENGAH, ekor seperti tongkat di atasnya, sayap lurus. P 9,83 × L 10 × T 3,22 */
jet('jet-meriam-hidung-46', ['Jet Soviet pertama bermeriam di hidung', G1, 'MiG-9', 1946, [10, 9.83, 3.22]], {
  cat: { atas: '#8f9b92', bawah: '#a9b8bf', sirip: '#8f9b92', kilap: [.6, .12], garis: '#5b665f' }, panjang: 9.7, belah: -1,
  badan: [[0, .5, .4, .4, 1.32, 2.3], [.3, .58, .5, .5, 1.32, 2.3], [1.4, .66, .64, .62, 1.33, 2.3], [3.2, .68, .74, .66, 1.36, 2.3], [5, .62, .7, .62, 1.42, 2.2], [5.9, .48, .6, .34, 1.52], [7.4, .28, .42, .2, 1.72], [9, .12, .22, .12, 1.88], [9.65, .03, .06, .05, 1.94]],
  hidung: { tebal: .035, sekat: .16, dalam: .7 }, panel: [.32, 1.3, 2.1, 5.4, 6.6, 7.8],
  kanopi: { st: [[2.3, .06, 2.06], [2.7, .28, 2.36], [3.25, .36, 2.56], [3.9, .34, 2.54], [4.9, .17, 2.26]], depan: 2.95, buka: 'geser', kursi: [[3.6]], jeruji: [1.0], bingkai: [4.2] },
  sayap: { st: [[.5, 2.95, 2.55, 1.26, .3], [4.6, 3.75, 1.25, 1.44, .13], [4.98, 4.05, .7, 1.45, .05]], gerakan: [2.9, 4.6, .3, 'aileron'], garis: [[1.0, .78, 2.7, .77], [1.0, .12, 4.6, .13]] },
  sirip: [{ st: [[1.95, 7.2, 2.2, 0, .18], [2.4, 7.9, 1.6, 0, .14], [3.05, 8.45, 1.05, 0, .08], [3.22, 8.7, .65, 0, .04]], kemudi: [2.1, 3.0, .4] }],
  ekor: { st: [[.05, 8.0, 1.15, 2.42, .11], [1.75, 8.35, .7, 2.42, .06], [1.95, 8.5, .4, 2.42, .03]], gerakan: [.16, 1.8, .3, 'elev'] },
  nosel: { x: .27, s: 5.6, z: 1.06, R: .25, L: .5, R2: .22, kelopak: 0, warna: 'logam' },
  roda: { depan: [1.15, .25, .14, 1, 1.0], utama: [1.55, 4.55, .36, .18, 1] },
  muatan: [['tangki', 4.0, { R: .22, L: 2.4, ts: .06, w: '#a9b8bf' }]], antena: [[5.9, .3]],
}, (K, J) => {
  K.add('meriam_besar', `${silinder(.036, 1.1, 0, -.05, 1.36, 'y', 12)} | add(${silinder(.055, .16, 0, -.5, 1.36, 'y', 12)})`, HITAM);
  DUA.forEach(([s, n]) => K.add('meriam_kecil' + n, silinder(.026, .9, s * .28, .2, .87, 'y', 10), HITAM));
  K.add('pelat_panas', new Kulit([[5.7, .42, .02, .1, 1.24, 3], [7.2, .28, .02, .06, 1.52, 3], [8.6, .14, .02, .03, 1.76, 3]], { seg: 14, n: 2 }).loft(), J.B.logam);
});

/* Ciri: jet mungil dengan UNDAKAN: mesin di hidung menyembur di bawah perut, ekor ramping di atasnya; sayap lurus pendek bertangki di ujung, ekor datar di tengah sirip, perak. P 8,12 × L 8,73 × T 3,31 */
jet('jet-undakan-mungil-49', ['Jet mungil berundak sayap lurus', G1, 'Yak-23', 1949, [8.73, 8.12, 3.31]], {
  cat: { ...PERAK }, panjang: 8.0, seg: 24,
  badan: [[0, .34, .34, .34, 1.28], [.3, .43, .43, .43, 1.28], [1.3, .54, .58, .56, 1.3], [2.8, .56, .68, .6, 1.34], [3.9, .5, .66, .46, 1.42], [4.6, .4, .56, .26, 1.54], [6, .23, .38, .18, 1.72], [7.3, .1, .2, .12, 1.86], [7.9, .03, .06, .05, 1.92]],
  hidung: { tebal: .035, sekat: .08 }, panel: [.32, 1.3, 3.9, 5, 6.2],
  kanopi: { st: [[1.6, .06, 2.02], [2.0, .27, 2.34], [2.55, .34, 2.52], [3.2, .31, 2.5], [4.0, .16, 2.22]], depan: 2.3, buka: 'geser', kursi: [[2.95]], jeruji: [1.0] },
  sayap: { st: [[.42, 2.75, 2.0, 1.52, .24], [4.0, 3.3, 1.1, 1.6, .11]], gerakan: [2.4, 3.9, .27, 'aileron'], garis: [[.9, .78, 2.2, .77], [.9, .12, 3.9, .13]], lampu: 0 },
  sirip: [{ st: [[1.95, 5.4, 2.4, 0, .16], [2.4, 6.3, 1.55, 0, .13], [3.15, 6.95, .95, 0, .07], [3.31, 7.15, .6, 0, .04]], kemudi: [2.1, 3.1, .36] }],
  ekor: { st: [[.05, 6.55, 1.0, 2.55, .1], [1.5, 6.95, .6, 2.55, .05], [1.64, 7.08, .38, 2.55, .03]], gerakan: [.14, 1.5, .26, 'elev'] },
  nosel: { s: 3.95, z: 1.0, R: .33, L: .55, R2: .28, kelopak: 0, warna: 'logam' },
  roda: { depan: [1.0, .23, .14, 1, 1.0], utama: [1.0, 3.9, .32, .17, 1, 1.35], miring: .3 },
  muatan: [['tangki', 4.17, { pusat: 1, ujung: 1, R: .19, L: 2.5, s: 2.5, w: '#aeb3b6', sirip: 0 }]], antena: [[4.9, .22]],
}, (K, J) => { moncong(K, 'moncong', [[.2, .62, .94]]); K.add('pelat_panas', new Kulit([[4.2, .34, .02, .1, 1.3, 3], [5.6, .2, .02, .05, 1.54, 3], [6.8, .1, .02, .03, 1.7, 3]], { seg: 14, n: 2 }).loft(), J.B.logam); });

/* Ciri: jet hidung bolong bersayap BAHU menyapu berpagar TIGA, ekor datar hampir di puncak sirip pendek, badan gendut di tengah, kaki roda keluar dari badan sehingga jaraknya sempit. P 9,56 × L 8,83 × T 3,8 */
jet('jet-sayap-bahu-sapu-48', ['Jet hidung bolong sayap bahu', G1, 'Lavochkin La-15', 1948, [8.83, 9.56, 3.8]], {
  cat: { atas: '#97a3a8', bawah: '#a9b8bf', sirip: '#97a3a8', garis: '#626d72', kilap: [.5, .25] }, panjang: 9.4, geser: .05,
  badan: [[0, .33, .34, .34, 1.52], [.35, .43, .44, .44, 1.52], [1.4, .56, .6, .6, 1.55], [2.8, .64, .72, .7, 1.58], [4.4, .65, .72, .7, 1.6], [6, .56, .6, .58, 1.66], [7.4, .42, .46, .4, 1.76], [8.3, .32, .36, .32, 1.84], [8.6, .3, .31, .3, 1.86]],
  hidung: { tebal: .035, sekat: .08 }, panel: [.32, 1.2, 4.9, 6, 7.2],
  kanopi: { st: [[1.6, .06, 2.24], [2.0, .27, 2.56], [2.55, .34, 2.74], [3.2, .31, 2.7], [3.9, .17, 2.44]], depan: 2.3, buka: 'geser', kursi: [[2.95]], jeruji: [1.05], maks: .6 },
  sayap: { st: [[.45, 3.0, 2.35, 2.06, .24], [4.05, 5.55, 1.55, 1.7, .13], [4.41, 5.95, .95, 1.66, .05]], gerakan: [2.6, 4.0, .34, 'aileron'], garis: [[.9, .78, 2.4, .77]], pagar: [[1.3, .05, 1, .1], [2.35, .05, 1, .1], [3.4, .05, 1, .1]], rusuk: [] },
  sirip: [{ st: [[2.05, 5.9, 3.1, 0, .2], [2.6, 7.0, 2.3, 0, .17], [3.62, 8.15, 1.35, 0, .09], [3.8, 8.4, .95, 0, .05]], kemudi: [2.55, 3.35, .42] }],
  ekor: { st: [[.05, 7.75, 1.15, 3.42, .11], [1.45, 8.65, .65, 3.42, .05], [1.58, 8.78, .42, 3.42, .03]], gerakan: [.14, 1.45, .28, 'elev'] },
  nosel: { s: 8.5, z: 1.86, R: .3, L: .3, R2: .27, kelopak: 0, warna: 'logam' },
  roda: { depan: [1.1, .24, .14, 1, 1.15], utama: [.85, 4.7, .34, .17, 1, 1.35], miring: .35, pintu: .9 },
  antena: [[5.2, .26]],
}, K => moncong(K, 'moncong', [[.24, .7, 1.12]]));

/* Ciri: badan TABUNG panjang polos dengan hidung bolong berkerucut kecil, sayap SEGITIGA besar, ekor datar menyapu, empat rudal bersirip besar di sayap, tanpa punuk punggung. P 17,37 (dengan pitot) × L 8,54 × T 4,82 */
jet('jet-delta-tabung-59', ['Pencegat delta badan tabung', G2, 'Su-9', 1959, [8.54, 17.37, 4.82]], {
  cat: { ...PERAK }, panjang: 16.1, geser: .55, seg: 26,
  badan: [[0, .47, .47, .47, 1.88], [.5, .57, .57, .57, 1.88], [2, .7, .72, .71, 1.89], [4.6, .77, .8, .78, 1.9], [8, .79, .8, .79, 1.9], [12, .76, .76, .76, 1.92], [14.4, .66, .66, .66, 1.94], [15.6, .56, .56, .56, 1.95]],
  hidung: { dalam: 1.0, tebal: .025, kerucut: [-.42, .26, .95, '#3f6b57'] }, panel: [.45, 1.7, 2.9, 7, 8.6, 10.2, 11.8, 13.4, 14.8],
  kanopi: { st: [[3.1, .06, 2.72], [3.55, .28, 3.0], [4.15, .36, 3.2], [4.9, .35, 3.2], [6.2, .19, 2.9]], depan: 3.85, buka: 'geser', kursi: [[4.6]], jeruji: [1.05], maks: .7 },
  lain: [{ id: 'saluran', x: .3, seg: 10, st: [[6.0, .03, .03, .03, 2.62], [6.4, .08, .08, .1, 2.62], [12.6, .08, .08, .1, 2.6], [13.2, .03, .03, .04, 2.58]] }],
  sayap: { st: [[.7, 6.2, 6.5, 1.78, .3], [3.95, 11.55, 1.05, 1.74, .06], [4.27, 12.1, .45, 1.74, .02]], gerakan: [2.4, 3.9, .5, 'aileron'], garis: [[1.0, .88, 2.3, .8], [1.0, .09, 3.9, .14]], rusuk: [2.35], lampu: 0 },
  sirip: [{ st: [[2.6, 11.4, 4.2, 0, .28], [3.1, 12.6, 3.1, 0, .22], [4.62, 14.6, 1.45, 0, .09], [4.82, 14.9, .9, 0, .04]], kemudi: [3.05, 4.35, .55] }],
  ekor: { st: [[.6, 13.7, 1.9, 1.84, .13], [2.1, 15.25, .95, 1.84, .05], [2.26, 15.5, .6, 1.84, .03]], sPoros: 14.95 },
  nosel: { s: 15.5, z: 1.95, R: .55, L: .55, R2: .48 },
  roda: { depan: [3.2, .28, .15, 1, 1.35], utama: [2.1, 9.2, .42, .22, 1] },
  pitot: [0, 2.52, .3, 1.55],
  muatan: [['rs2', 2.35, { ts: .22 }], ['rs2', 3.35, { ts: .2 }], ['tangki', .36, { badan: 1, R: .27, L: 4.2, s: 7.0, ts: .1, w: '#aeb3b6' }]],
  antena: [[8.4, .26]], antenab: [[4.6, .2]],
});

/* Ciri: keluarga bangau DUA KURSI tanpa sirip depan: kanopi panjang menaik, sirip lebih tinggi, loreng biru, rudal antikapal di sayap dan bom di perut. Dipakai TNI AU sejak 2003. P 21,94 × L 14,7 × T 6,36 */
flanker(jet, 'jet-bangau-tandem-biru-08', ['Jet tempur berat dua awak loreng biru', G45, 'Su-30MK2 / Su-27UB (dipakai TNI AU)', 2008, [14.7, 21.94, 6.36]], {
  cat: { atas: '#7fa0b8', bawah: '#b3c4cc', sirip: '#7fa0b8', radom: '#e0e2dc' }, kamo: { warna: ['#466c8c'], n: [6], r: [2.1], lebar: 6.6, benih: 30 }, era: 'layar', zs: 6.36, pencari: 1,
  kanopi: { st: [[3.4, .08, 3.26], [3.9, .35, 3.64], [4.7, .44, 3.92], [6.0, .45, 4.06], [7.2, .4, 3.98], [8.6, .22, 3.64]], depan: 4.35, kursi: [[5.1], [6.7, .1]], bingkai: [5.9], maks: .45 }, roda: { depan: [6.3, .31, .15, 2, 2.1] },
  muatan: [['kh31', 3.4, { ts: .28 }], ['fab500', 0, { badan: 1, s: 9.0, z: 2.0, ts: .4 }], ['r73', 6.98, { ujung: 1 }]],
});

/* Ciri: jet tegak SUPERSONIK: satu pipa buang besar di antara DUA BATANG EKOR kotak yang menjulur jauh, dua sirip, mulut udara kotak miring di sisi, pintu mesin angkat terbuka di punggung. P 18,36 × L 10,1 × T 5 */
jet('jet-tegak-supersonik-87', ['Jet lepas landas tegak supersonik', G4, 'Yak-141', 1987, [10.1, 18.36, 5]], {
  cat: { atas: '#6f7b83', bawah: '#8d989e', sirip: '#6f7b83', radom: '#d3d6d2' }, era: 'layar', panjang: 18.0, seg: 26, geser: .05,
  badan: [[0, .012, .012, .012, 2.05], [.35, .15, .15, .15, 2.05], [1.6, .43, .43, .43, 2.08], [3.2, .58, .66, .58, 2.16], [5.2, .72, .8, .62, 2.24, 2.3], [7.6, .98, .78, .62, 2.26, 2.7], [10, 1.12, .66, .62, 2.26, 3], [12.2, 1.1, .54, .6, 2.26, 3], [13.4, 1.0, .46, .5, 2.28, 3]],
  radom: 1.8, panel: [2.6, 8.8, 10, 11.4, 12.6], pitot: [0, 2.05, .035, .3],
  kanopi: { st: [[2.5, .06, 2.74], [2.95, .31, 3.06], [3.6, .4, 3.28], [4.4, .38, 3.28], [5.3, .24, 3.06]], depan: 3.3, kursi: [[4.1]], jeruji: [1.0], buka: 'samping' },
  mulut: [{ x: .96, st: [[5.0, .36, .56, .6, 2.1, 7], [6.6, .42, .58, .62, 2.08, 7], [9.2, .4, .54, .6, 2.1, 5], [12.4, .2, .4, .46, 2.18, 3]], miring: [28, 4], geser: .34, tebal: .026, dalam: 1.0 }],
  lain: [{ id: 'balok', x: 1.22, seg: 14, st: [[10.6, .2, .3, .3, 2.36, 4], [12.6, .24, .34, .34, 2.36, 4.5], [15.4, .2, .28, .3, 2.38, 4.5], [17.9, .1, .14, .14, 2.42, 4]], panel: [13.8, 15.4] }],
  sayap: { st: [[.85, 6.9, 5.4, 2.62, .28], [1.3, 7.7, 4.5, 2.62, .28], [4.65, 10.75, 1.75, 2.44, .09], [5.04, 11.2, 1.05, 2.42, .04]], gerakan: [1.6, 3.0, .5, 'flap'], garis: [[3.2, .76, 4.6, .74], [1.6, .1, 4.7, .13], [3.08, .03, 3.1, .97]], rusuk: [3.12], lampu: 0 },
  sirip: [{ x: 1.26, st: [[2.66, 13.0, 3.7, 0, .2], [3.1, 13.9, 2.9, .03, .17], [4.8, 16.2, 1.35, .14, .07], [5.0, 16.55, .8, .15, .03]], kemudi: [3.05, 4.4, .5] }],
  ekor: { st: [[1.36, 15.6, 2.3, 2.4, .14], [2.85, 17.1, 1.1, 2.4, .05], [3.02, 17.4, .65, 2.4, .03]], sPoros: 16.9 },
  nosel: { s: 13.2, z: 2.16, R: .58, L: 1.5, R2: .46, kelopak: 16 },
  roda: { depan: [3.9, .3, .16, 1, 1.75], utama: [1.35, 10.2, .4, .26, 1, 1.75], miring: .45 },
  muatan: [['r77', 2.3, { ts: .22 }], ['r73', 3.9, { ts: .2 }]], antena: [[9.6, .22]],
}, (K, J) => {   // pintu mesin angkat di belakang kokpit
  const z = 3.02; K.add('lubang_angkat', kotak(.9, 1.7, .06, 0, 6.3, z - .05, .03), HITAM); K.ulang('kisi_angkat', kotak(.86, .05, .05), [5.6, 5.9, 6.2, 6.5, 6.8, 7.05].map(s => [0, s, z - .01]), J.B.logam);
  K.add('r_pintuangkat_kulit', new Kulit([[5.45, .3, .08, .02, z, 2.4], [5.8, .48, .12, .02, z, 2.6], [7.0, .48, .1, .02, z, 2.6], [7.2, .4, .06, .02, z, 2.6]], { seg: 16, n: 2 }).loft() + ' | move(0,-7.2,-3.02) | rot(-38,0,0) | move(0,7.2,3.02)', J.B.atas); J.poros.pintuangkat = [0, 7.2, z]; J.gerak.pintuangkat = ['x', -.4, .66];
  K.add('pencari_panas', bola(.11, .15, .11, 0, 2.4, 2.72, 12), KACA_CARI);
});

/* ================= Inggris ================= */
/* Ciri: "Vampire" versi galak: badan polong pendek, dua batang ekor, tetapi sayap TIPIS bertepi depan menyapu dengan TANGKI DI UJUNG dan pagar, mesin lebih gemuk, loreng hijau-abu. P 9,7 × L 12,7 × T 2,6 (ekor dinaikkan supaya sebanding kanopi) */
jet('jet-batang-ekor-tangki-54', ['Jet berbatang ekor ganda bertangki', G1, 'de Havilland Venom FB.4', 1954, [12.7, 9.7, 2.6]], {
  cat: { atas: '#6b7278', bawah: '#a3b1b6', sirip: '#6b7278', kilap: [.6, .1], garis: '#41474b' }, kamo: { warna: ['#55604a'], n: [6], r: [1.5], lebar: 5.8, benih: 24 }, panjang: 9.6, lampuekor: 0,
  badan: [[0, .05, .05, .05, 1.26], [.2, .24, .25, .24, 1.26], [.9, .47, .5, .46, 1.27], [2, .64, .67, .6, 1.29], [3.4, .72, .76, .64, 1.31], [4.8, .7, .7, .6, 1.32], [6.0, .52, .52, .48, 1.34], [6.5, .44, .44, .43, 1.35]],
  panel: [.55, 3.7, 4.7, 5.7], pelat: [[.05, .22, .7, 1.2], [.1, .3, 4.0, 4.5]],
  kanopi: { st: [[1.05, .08, 1.82], [1.45, .33, 2.16], [2.0, .4, 2.36], [2.7, .36, 2.33], [3.4, .18, 2.12]], depan: 1.6, buka: 'geser', maks: .7, kursi: [[2.35]], jeruji: [1.0] },
  mulut: [{ x: .9, st: [[2.35, .34, .18, .21, 1.26, 2.2], [3.2, .44, .21, .23, 1.26, 2.4], [4.4, .3, .15, .15, 1.26]], miring: [0, 24], geser: .1, tebal: .025, dalam: .55 }],
  sayap: { st: [[.4, 2.5, 3.0, 1.25, .28], [1.75, 2.95, 2.55, 1.29, .24], [6.0, 4.55, 1.1, 1.42, .1]], gerakan: [3.6, 5.9, .3, 'aileron'], garis: [[1.9, .8, 3.4, .78], [1.9, .12, 5.9, .14]], pagar: [[4.6, .0, .7, .1]], rusuk: [3.55], lampu: 0 },
  lain: [{ id: 'batang', x: 1.75, seg: 14, st: [[4.5, .1, .12, .12, 1.32], [5.4, .14, .17, .16, 1.36], [7.6, .11, .13, .13, 1.52], [9.3, .05, .07, .07, 1.66]], panel: [6.3] }],
  ekor: { st: [[0, 8.0, 1.15, 2.0, .1], [1.77, 8.0, 1.15, 2.0, .1], [2.3, 8.15, .85, 2.0, .05]], gerakan: [.02, 1.65, .34, 'elev'] },
  sirip: [{ x: 1.75, st: [[1.22, 8.45, .7, 0, .05], [1.5, 8.0, 1.35, 0, .1], [2.15, 8.05, 1.4, 0, .1], [2.45, 8.4, 1.0, 0, .07], [2.6, 8.8, .5, 0, .04]], kemudi: [1.5, 2.4, .42] }],
  nosel: { s: 6.4, z: 1.35, R: .43, L: .5, R2: .37, kelopak: 0, warna: 'logam' },
  roda: { depan: [.95, .24, .14, 1, 1.0], utama: [2.15, 3.7, .34, .17, 1] },
  muatan: [['tangki', 6.17, { pusat: 1, ujung: 1, R: .21, L: 3.2, s: 3.5, w: '#a3b1b6', sirip: 0 }], ['hvar', 2.75, { ts: .1 }], ['hvar', 3.15, { ts: .1 }], ['mk82', 3.9, { ts: .12 }]],
}, K => DUA.forEach(([s, n]) => K.ulang('moncong' + n, bola(.045, .2, .045, 0, 0, 0, 6), [[s * .22, .55, .98], [s * .32, .62, 1.06]], HITAM)));

/* Ciri: badan gemuk mulus berhidung KAMERA dengan jendela di sisi, dua mulut udara di sisi kokpit, sayap sapu sedang bergigi, sirip kecil bulat, tangki besar menempel di PERUT, loreng hijau-abu. P 12,88 × L 9,85 × T 4,11 */
jet('jet-pengintai-perut-tangki-55', ['Jet pengintai cepat bertangki perut', G1, 'Supermarine Swift FR.5', 1955, [9.85, 12.88, 4.11]], {
  cat: { atas: '#6b7278', bawah: '#a9b4b8', sirip: '#6b7278', garis: '#41474b' }, kamo: { warna: ['#55604a'], n: [6], r: [1.6], lebar: 5, benih: 55 }, panjang: 12.8, seg: 26,
  badan: [[0, .1, .1, .1, 1.72], [.2, .22, .22, .22, 1.72], [1.2, .44, .44, .44, 1.74], [2.8, .62, .68, .64, 1.8], [4.8, .78, .82, .72, 1.84], [7.2, .82, .82, .74, 1.86], [9.4, .66, .68, .62, 1.9], [11.4, .46, .47, .46, 1.96], [12.2, .41, .41, .41, 1.98]],
  panel: [1.3, 2.1, 6.4, 7.8, 9.2, 10.6], pelat: [],
  kanopi: { st: [[2.35, .06, 2.42], [2.75, .29, 2.74], [3.35, .38, 2.96], [4.1, .36, 2.96], [5.2, .2, 2.72]], depan: 3.05, buka: 'geser', kursi: [[3.75]], jeruji: [1.0], maks: .7 },
  mulut: [{ x: .74, st: [[3.5, .24, .44, .46, 1.78, 2.2], [4.4, .34, .5, .52, 1.78, 2.2], [6.6, .24, .4, .42, 1.8], [8.6, .05, .14, .14, 1.84]], miring: [0, 16], geser: .08, tebal: .022, dalam: .7, sekat: [.66, 3.3, .35, 1.78, .8] }],
  sayap: { st: [[.6, 4.9, 3.9, 1.48, .36], [2.9, 6.65, 2.75, 1.56, .22], [2.92, 6.45, 2.95, 1.56, .22], [4.55, 7.95, 1.9, 1.62, .11], [4.92, 8.35, 1.2, 1.63, .04]], gerakan: [3.0, 4.5, .4, 'aileron'], garis: [[1.1, .78, 2.8, .77], [1.1, .1, 4.5, .13]], rusuk: [] },
  sirip: [{ st: [[2.4, 9.0, 3.2, 0, .24], [2.9, 10.0, 2.2, 0, .18], [3.85, 11.0, 1.35, 0, .1], [4.11, 11.4, .75, 0, .05]], kemudi: [2.7, 3.8, .44] }],
  ekor: { st: [[.36, 10.7, 1.5, 2.1, .12], [2.0, 11.75, .8, 2.3, .06], [2.14, 11.9, .5, 2.31, .03]], sPoros: 11.6 },
  nosel: { s: 12.1, z: 1.98, R: .41, L: .7, R2: .35, kelopak: 12 },
  roda: { depan: [1.75, .26, .14, 2, 1.35], utama: [2.3, 6.9, .4, .2, 1], sisi: -1 },
  antena: [[7.4, .24]],
}, (K, J) => {
  K.add('tangki_perut', new Kulit([[4.0, .06, .05, .05, 1.06], [4.8, .4, .2, .3, 1.08, 2.4], [7.4, .44, .2, .32, 1.1, 2.4], [9.4, .06, .05, .06, 1.26]], { seg: 20, n: 3 }).loft(), J.B.bawah);
  K.add('kaca_kamera_depan', silinder(.09, .03, 0, .0, 1.72, 'y', 18), KACA_GELAP); DUA.forEach(([s, n]) => { K.add('kaca_kamera' + n, bola(.03, .19, .13, s * .4, 1.0, 1.76, 10), KACA_GELAP); K.add('meriam' + n, silinder(.03, .3, s * .5, 3.2, 1.28, 'y', 10), HITAM); });
});

/* Ciri: "si lompat" pertama: hidung LANCIP TERPOTONG berkaca laser, kanopi rendah rata punggung, sayap kecil menukik, empat pipa putar, antena persegi di sirip, loreng hijau-abu. P 14,27 × L 7,7 × T 3,63 */
{
  const [S, c] = salin('jet-tegak-85');
  S.cat = { atas: '#6b7278', bawah: '#6b7278', sirip: '#6b7278', radom: '#3a3d40', garis: '#41474b', bingkai: '#55604a' }; S.kamo = { warna: ['#55604a'], n: [6], r: [1.7], lebar: 4, benih: 33 }; S.panjang = 14.15; S.radom = .12; S.pitot = null;
  S.badan = [[0, .1, .1, .1, 1.5], [.3, .16, .16, .16, 1.51], [1.2, .32, .32, .32, 1.54], [2.5, .5, .56, .54, 1.57], [3.9, .6, .72, .64, 1.6], [6.1, .74, .76, .62, 1.62, 2.4], [8.5, .7, .7, .54, 1.66, 2.4], [10.5, .42, .5, .42, 1.76], [12.5, .22, .3, .26, 1.9], [14.05, .07, .1, .1, 2.02]];
  S.kanopi = { st: [[1.95, .08, 2.08], [2.35, .32, 2.42], [2.95, .41, 2.66], [3.7, .4, 2.68], [4.6, .3, 2.5]], depan: 2.65, buka: 'geser', kursi: [[3.4]], jeruji: [Math.PI / 2 - .01] };
  S.mulut[0].st = [[4.0, .46, .64, .66, 1.6, 2.2], [4.75, .5, .64, .64, 1.6, 2.2], [6.4, .42, .56, .58, 1.6, 2.2], [8.0, .16, .3, .35, 1.62]];
  S.sayap = { st: [[.4, 5.3, 3.7, 2.3, .34], [1.75, 6.55, 2.75, 2.1, .24], [1.77, 6.38, 2.92, 2.1, .24], [3.55, 8.15, 1.5, 1.86, .1], [3.85, 8.55, .9, 1.82, .04]], gerakan: [1.0, 2.0, .45, 'flap'], garis: [[2.2, .74, 3.5, .74], [.9, .1, 3.6, .12]], rusuk: [] }; delete S.sayap2;
  S.sirip = [{ st: [[2.1, 10.1, 2.6, 0, .18], [2.5, 10.9, 1.9, 0, .15], [3.35, 11.85, 1.15, 0, .07], [3.47, 12.0, .9, 0, .04]], kemudi: [2.5, 3.25, .32] }, { id: 'perut', st: [[1.05, 11.7, .7, 0, .04], [1.6, 11.2, 1.3, 0, .05]] }];
  S.ekor = { st: [[.18, 11.35, 1.5, 1.88, .11], [2.0, 12.65, .75, 1.55, .05], [2.12, 12.85, .4, 1.53, .03]], sPoros: 12.3 };
  S.roda = { ...S.roda, depan: [3.1, .33, .18, 1, 1.35], utama: [3.42, 8.8, .15, .1, 1, 1.85] };
  S.muatan = [['ub32', 3.1, { ts: .16, R: .2, L: 1.9 }], ['klaster', 1.95, { ts: .22, w: '#55604a' }], ['meriam', .3, { badan: 1, R: .15, L: 3, s: 5.4, ts: .06, w: '#6b7278' }]];
  jet('jet-tegak-loreng-70', ['Jet tegak loreng berhidung laser', GS, 'Harrier GR.3', 1970, [7.7, 14.27, 3.63]], S, (K, J) => {
    c(K, J); K.isi = K.isi.filter(q => q.nama !== 'hidung_bidik' && q.nama !== 'pipa_isi');
    K.add('kaca_laser', `extrude2d([(-.08,-.02),(.08,-.02),(.02,-.12),(-.02,-.12)], z0=1.43, z1=1.57)`, M('glass', hex('#4a3328'), .1, .3)); K.add('antena_sirip', kotak(.12, .5, .16, 0, 12.35, 3.55, .03), J.B.hitam); K.add('pitot_hidung', silinder(.012, .5, .1, .15, 1.74, 'y', 8), KROM);
  });
}

/* Ciri: jet latih kursi BERDAMPINGAN: kabin bulat besar di hidung pendek, mulut udara kecil di sisi, sayap lurus bertangki di ujung, roda pendek, MERAH-PUTIH. Saudaranya (Strikemaster) jadi jet serang. P 10,36 × L 11,25 × T 3,1 */
jet('jet-latih-berdampingan-55', ['Jet latih dua kursi berdampingan', GL, 'BAC Jet Provost T.5 / Strikemaster', 1955, [11.25, 10.36, 3.1]], {
  cat: { atas: '#c2462f', bawah: '#dcdcd6', sirip: '#dcdcd6', radom: '#23272b', garis: '#7a5a50', kilap: [.42, .1] }, panjang: 10.3, belah: 0,
  badan: [[0, .06, .06, .06, 1.18], [.25, .26, .28, .26, 1.18], [1.0, .5, .5, .44, 1.2], [2.2, .64, .64, .52, 1.24, 2.2], [4, .66, .66, .54, 1.28, 2.2], [6, .56, .56, .46, 1.34], [8, .4, .4, .32, 1.46], [9.7, .27, .28, .26, 1.56], [10.1, .25, .25, .25, 1.57]],
  radom: .1, panel: [.9, 4.9, 6, 7.2, 8.6],
  kanopi: { e: 3.0, st: [[1.3, .3, 1.8], [1.8, .57, 2.14], [2.5, .66, 2.4], [3.3, .62, 2.38], [4.4, .3, 2.02]], depan: 1.85, buka: 'geser', maks: .9, kursi: [[2.65, 0, -.31], [2.65, 0, .31]], jeruji: [Math.PI / 2 - .01], bingkai: [3.2] },
  mulut: [{ x: .64, st: [[3.3, .18, .26, .28, 1.24, 2.4], [4.1, .26, .3, .32, 1.24, 2.4], [5.6, .18, .24, .26, 1.28], [6.8, .04, .1, .1, 1.32]], miring: [0, 16], geser: .06, tebal: .02, dalam: .5 }],
  sayap: { st: [[.55, 3.75, 2.3, 1.02, .3], [5.1, 4.3, 1.25, 1.42, .14]], gerakan: [3.0, 5.0, .3, 'aileron'], garis: [[1.1, .76, 2.9, .76], [1.1, .12, 5.0, .12]], lampu: 0 },
  sirip: [{ st: [[1.75, 7.8, 2.2, 0, .18], [2.1, 8.4, 1.6, 0, .15], [2.92, 8.95, 1.05, 0, .08], [3.1, 9.15, .65, 0, .04]], kemudi: [1.85, 2.9, .4] }],
  ekor: { st: [[.1, 8.3, 1.25, 1.86, .12], [1.9, 8.65, .8, 1.86, .06], [2.05, 8.8, .5, 1.86, .03]], gerakan: [.3, 1.9, .32, 'elev'] },
  nosel: { s: 9.95, z: 1.57, R: .25, L: .3, R2: .22, kelopak: 0, warna: 'logam' },
  roda: { depan: [1.05, .22, .13, 1, 1.0], utama: [1.65, 4.75, .31, .17, 1] },
  muatan: [['tangki', 5.37, { pusat: 1, ujung: 1, R: .23, L: 2.7, s: 3.7, w: '#c2462f', sirip: 0 }]], antena: [[5.8, .22]],
});

/* Ciri: penyerang sayap ayun yang DIPANJANGKAN jadi pencegat: hidung radar hitam panjang lancip, empat rudal putih terbenam di perut, sayap dibentang, abu-abu polos. P 18,68 × L 13,91 × T 5,95 */
{
  const [S] = salin('jet-penyerang-sirip-raksasa-79'); delete S.kamo; const p = s => s > 6.5 ? s + 1.55 : s > 2 ? s + .95 : s * 1.45, g = q => q.map(([a, s, ...r]) => [a, p(s), ...r]);
  S.cat = { atas: '#8f9ba1', bawah: '#a5afb3', sirip: '#8f9ba1', radom: '#3b4044', garis: '#5e686d' }; S.badan = S.badan.map(([s, ...r]) => [p(s), ...r]); S.badan[1] = [.45, .12, .12, .12, 2.02]; S.badan[2] = [2.0, .4, .4, .4, 2.08]; S.radom = 2.2; S.panjang = 17.85; S.geser = .25; S.pitot = [0, 2.02, .035, .75]; S.panel = [3.2, 9.6, 11, 12.4, 13.8, 15.2]; S.era = 'layar';
  S.kanopi = { ...S.kanopi, st: S.kanopi.st.map(([s, ...r]) => [s + .95, ...r]), depan: 4.4, kursi: [[5.25], [6.65, .04]], bingkai: [5.95] };
  S.mulut[0].st = S.mulut[0].st.map(([s, ...r]) => [s + (s < 6 ? .95 : 1.4), ...r]); S.sayap.st = g(S.sayap.st); S.sayap.ayun = [1.75, 10.15, .74]; S.sayap2.st = S.sayap2.st.map(([a, s, c, ...r], i) => i ? [a, s + 1.55, c, ...r] : [a, s + .95, c + .6, ...r]);
  S.sirip[0].st = g(S.sirip[0].st); S.ekor.st = g(S.ekor.st); S.ekor.sPoros += 1.55; S.nosel.s += 1.5; S.nosel.L = .95; S.roda = { depan: [4.5, .24, .14, 2, 1.7], utama: [1.55, 10.4, .4, .26, 1, 1.75] };
  S.muatan = [['aim7', .42, { badan: 1, s: 7.4, z: 1.5, tiang: 0 }], ['aim7', .42, { badan: 1, s: 11.6, z: 1.52, tiang: 0 }], ['tangki', 2.05, { st: [[1.4, 8.9, 3.6, 2.74, .4], [2.05, 9.75, 2.1, 2.72, .34]], R: .4, L: 5.8, s: 7.6, ts: .34, w: '#a5afb3' }], ['aim9', 2.72, { st: [[1.4, 8.9, 3.6, 2.74, .4], [2.8, 9.75, 2.1, 2.4, .1]], ts: .1, s: 8.9, tiang: 0 }]]; S.muatan.pop();
  S.antena = [[9.8, .28]]; S.lubang_meriam = [[.4, 1.72, 3.5, .5, .08, 1]];
  jet('jet-pencegat-sayap-ayun-86', ['Jet pencegat sayap ayun hidung panjang', G4, 'Tornado ADV F.3', 1986, [13.91, 18.68, 5.95]], S);
}

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-jet-21.mjs', ASET);
