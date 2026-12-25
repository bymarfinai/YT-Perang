// Kit alutsista: jet tempur, serang, dan latih buatan Soviet/Rusia dan Inggris (tambahan). Mesin keluarganya di kit-alut-jet.mjs (baca kepalanya untuk arti data).
// Pakai: node tools/forma/kit-alut-jet-11.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci>
import { jet as buat, tulis, Kulit, kakiRoda, kotak, silinder, pipa, bola, bubutY, HITAM, BENING, KROM, LAMPU, CAT, DUA, M, hex, f, pts2 } from './kit-alut-jet.mjs';
import { SPEK, flanker, fulkrum } from './kit-alut-jet-2.mjs';
import { G1, G2, G3, G4, GS, GL, G45, G5, PERAK, KACA_GELAP, KACA_CARI, lonjong, lempengX, moncong, kait } from './kit-alut-jet-10.mjs';
export const DATA = {};
const ASET = {}, jet = (k, i, S, c) => buat(k, i, S, c, DATA, ASET);
/** jet() yang menyetel resep keluarga sebelum dibangun */
const ubah = g => (k, i, S, c) => { g(S); return jet(k, i, S, c); };

/* ================= Soviet / Rusia ================= */
/* Ciri: jet hidung bolong bersekat yang sama dengan kakaknya, tetapi DUA kursi di bawah kanopi panjang berbingkai: depan membuka ke samping, belakang digeser. Dipakai AURI 1958–1970. P 10,11 × L 10,08 × T 3,7 */
jet('jet-latih-hidung-bolong-50', ['Jet latih hidung bolong dua kursi', GL, 'MiG-15UTI (dipakai AURI)', 1950, [10.08, 10.11, 3.7]], {
  cat: { ...PERAK }, panjang: 10.1,
  badan: [[0, .37, .4, .4, 1.55], [.35, .47, .5, .5, 1.56], [1.2, .6, .62, .62, 1.58], [2.6, .7, .72, .7, 1.6], [4.6, .73, .74, .73, 1.6], [6.4, .68, .7, .66, 1.62], [8.2, .55, .57, .52, 1.68], [9.6, .4, .41, .38, 1.76]],
  hidung: { tebal: .035, sekat: .1 }, panel: [.32, 1.3, 5.6, 6.4, 7.6, 8.9],
  kanopi: [{ st: [[1.5, .06, 2.24], [1.85, .27, 2.54], [2.35, .34, 2.74], [3.0, .34, 2.76]], depan: 2.1, buka: 'samping', kursi: [[2.65]], jeruji: [1.0] }, { st: [[3.06, .34, 2.77], [3.7, .34, 2.8], [4.4, .29, 2.68], [5.3, .11, 2.38]], depan: 3.06, buka: 'geser', maks: .7, kursi: [[4.0, .04]], bingkai: [3.75, 4.4], hud: 0 }],
  sayap: { st: [[.55, 2.75, 2.75, 1.5, .27], [5.04, 6.1, 1.55, 1.36, .15]], pagar: [[2.05, .05, 1, .12], [3.45, .05, 1, .11]] },
  sirip: [{ st: [[2.1, 6.0, 3.3, 0, .26], [2.95, 7.75, 1.95, 0, .18], [3.7, 9.0, 1.05, 0, .1]], kemudi: [2.98, 3.6, .42] }],
  ekor: { st: [[.05, 8.2, 1.45, 2.95, .13], [1.98, 9.5, .7, 2.95, .06]], gerakan: [.12, 1.9, .34, 'elev'] },
  nosel: { s: 9.55, z: 1.765, R: .395, L: .28, R2: .36, kelopak: 0, warna: 'logam' },
  roda: { depan: [1.15, .24, .15, 1, 1.15], utama: [1.9, 4.35, .33, .17], sisi: -1 },
  muatan: [['tangki', 2.75, { R: .24, L: 2.7, w: '#aeb3b6', ts: .1 }]], meriam: [[.3, 1.03, 1.0, .7, .02]], antena: [[5.6, .3]],
});

/* Ciri: jet dua sirip versi laut: sayap lebih lebar bergaris lipat, punggung gemuk, kanopi panjang seperti versi dua kursi, kait pendarat, abu-abu. P 17,3 × L 11,99 × T 4,4 */
fulkrum(ubah(S => { S.pitot = null; S.sirip[0].st = S.sirip[0].st.map(([z, ...r]) => [z > 4 ? z - .33 : z, ...r]); S.sirip[0].kemudi = [2.7, 3.8, .5]; S.sirip[0].tudung = 4.2; S.panjang = 16.9; S.badan.splice(-1, 1, [16.2, .5, .06, .06, 2.24, 3]); S.nosel.s = 14.6; S.nosel.L = 1.5; S.roda.depan = [4.7, .31, .15, 2, 1.6]; }),
  'jet-dua-sirip-laut-09', ['Jet dua sirip kapal induk', G45, 'MiG-29K', 2009, [11.99, 17.3, 4.4]], {
    cat: { atas: '#7d888e', bawah: '#98a2a7', sirip: '#7d888e', radom: '#a9b1b4' }, kamo: null, era: 'lebar',
    kanopi: { st: [[2.7, .06, 2.72], [3.15, .3, 3.04], [3.85, .39, 3.3], [5.2, .4, 3.42], [6.2, .33, 3.3], [7.2, .18, 3.06]], depan: 3.55, kursi: [[4.4]], bingkai: [5.35], maks: .5 },
    sayap: { st: [[.45, 4.2, 10.4, 2.34, .3], [.75, 5.0, 9.5, 2.34, .32], [1.1, 6.3, 8.0, 2.33, .34], [1.55, 7.7, 5.4, 2.32, .3], [1.75, 8.1, 4.95, 2.32, .28], [5.7, 11.6, 1.7, 2.17, .07], [5.995, 12.0, 1.05, 2.16, .04]], garis: [[1.95, .77, 3.3, .75], [3.5, .75, 5.6, .73], [1.95, .12, 5.7, .14]], rusuk: [3.38, 3.46] },
    lain: [{ id: 'punuk', st: [[7.0, .24, .2, .3, 2.98, 2.4], [8.6, .34, .24, .3, 2.88, 2.4], [11, .28, .18, .3, 2.76, 2.4], [13.4, .08, .08, .2, 2.62]], seg: 14 }],
    muatan: [['kh35', 2.5, { ts: .24 }], ['r77', 3.95, { ts: .2 }], ['r73', 4.9, { ts: .18 }], ['tangki', 0, { R: .33, L: 5, s: 6.6, ts: .12, w: '#98a2a7' }]],
  }, (K, J) => kait(K, J, 13.6, 16.4, 1.98, 1.45));

/* Ciri: hidung radar runcing panjang, dua mulut udara kotak di sisi, dua mesin rapat, sayap segitiga PATAH kecil, badan jarum perak, dua rudal besar putih di sayap. Penembak pesawat penumpang 1983. P 22,07 (dengan pitot) × L 9,34 × T 4,84 */
jet('jet-pencegat-jarum-71', ['Jet pencegat jarum Perang Dingin', G3, 'Su-15TM', 1971, [9.34, 22.07, 4.84]], {
  cat: { atas: '#a5abad', bawah: '#a5abad', sirip: '#a5abad', radom: '#e0e0da', kilap: [.42, .45] }, panjang: 20.9, geser: .3, seg: 26,
  badan: [[0, .012, .012, .012, 1.95], [.3, .19, .19, .19, 1.95], [1.2, .45, .45, .45, 1.96], [2.5, .62, .64, .62, 1.98], [4.6, .7, .78, .68, 2.04], [7, .76, .78, .7, 2.08, 2.2], [10, .88, .72, .7, 2.08, 2.5], [14, 1.0, .68, .68, 2.06, 2.7], [18, .98, .6, .6, 2.06, 2.9], [20.0, .92, .5, .5, 2.06, 3.2]],
  radom: 2.2, panel: [3.2, 8.4, 10.4, 12.4, 14.4, 16.4, 18.4], pitot: [0, 1.95, .04, 1.1],
  kanopi: { st: [[3.4, .06, 2.62], [3.85, .32, 2.92], [4.5, .4, 3.12], [5.3, .38, 3.1], [6.6, .22, 2.84]], depan: 4.2, buka: 'geser', kursi: [[5.0]], jeruji: [1.0] },
  lain: [{ id: 'punuk', st: [[6.0, .2, .26, .3, 2.66, 2.4], [7.6, .24, .26, .3, 2.66, 2.4], [12, .2, .2, .3, 2.62, 2.4], [16.4, .06, .1, .2, 2.58]], seg: 14 }],
  mulut: [{ x: .98, st: [[6.6, .27, .56, .58, 2.04, 6], [8.2, .33, .6, .62, 2.02, 6], [11, .32, .58, .6, 2.02, 4], [13.8, .12, .4, .44, 2.04, 3]], miring: [0, 10], geser: .08, tebal: .024, dalam: .9, sekat: [.74, 5.95, .9, 2.06, 1.15, .12] }],
  sayap: { st: [[.9, 9.0, 7.6, 1.86, .3], [3.1, 12.9, 3.75, 1.8, .16], [4.4, 14.35, 1.6, 1.76, .07], [4.67, 14.75, .95, 1.75, .03]], gerakan: [3.2, 4.4, .42, 'aileron'], garis: [[1.2, .86, 3.0, .76], [1.2, .1, 3.0, .12]], rusuk: [3.12], lampu: 0 },
  sirip: [{ st: [[2.55, 14.2, 5.2, 0, .28], [3.05, 15.5, 3.9, 0, .22], [4.62, 17.6, 1.75, 0, .1], [4.84, 17.95, 1.1, 0, .05]], kemudi: [2.98, 4.3, .6], tudung: 4.66 }],
  ekor: { st: [[.95, 16.9, 2.5, 1.86, .16], [2.9, 19.3, 1.15, 1.78, .05], [3.1, 19.65, .65, 1.77, .03]], sPoros: 18.6 },
  nosel: { x: .47, s: 19.8, z: 2.06, R: .46, L: 1.0, R2: .39 },
  roda: { depan: [5.0, .33, .17, 1, 1.6], utama: [2.3, 11.9, .44, .24, 1], pintu: 1.0 },
  muatan: [['r98', 3.05, { ts: .26 }], ['r60', 2.25, { ts: .22 }], ['tangki', .42, { badan: 1, R: .3, L: 4.6, s: 9.2, ts: .16, w: '#a5abad', sirip: 1 }]],
  antena: [[8.6, .26]], antenab: [[5.4, .2]],
});

/* Ciri: badan bangau HITAM dengan SAYAP MENYAPU KE DEPAN, sirip depan, ekor datar mungil, dua sirip tegak, hidung putih. Tiga pasang bidang: kecil-besar-kecil. P 22,6 × L 16,7 × T 6,4 */
flanker(ubah(S => {
  S.ekor = { st: [[2.0, 17.0, 3.0, 2.62, .18], [3.3, 19.0, 1.35, 2.62, .07], [3.5, 19.35, .8, 2.62, .04]], sPoros: 18.6 };
  S.sirip = [{ x: 1.95, st: [[2.8, 14.4, 4.2, 0, .24], [3.3, 15.4, 3.3, .04, .2], [6.1, 17.9, 1.75, .26, .08], [6.4, 18.35, 1.0, .29, .04]], kemudi: [3.4, 5.5, .7], tudung: 5.95, warnaTudung: '#d3d6d2' }];
  S.kanard.st = [[.95, 6.6, 2.5, 2.82, .12], [3.2, 8.6, 1.1, 2.75, .05], [3.5, 8.95, .6, 2.74, .02]]; S.lampuekor = [22.1, 2.64];
}), 'jet-sayap-maju-97', ['Jet uji hitam sayap maju', G45, 'Su-47 Berkut', 1997, [16.7, 22.6, 6.4]], {
  cat: { atas: '#3d444a', bawah: '#3d444a', sirip: '#3d444a', radom: '#d9dad4', garis: '#23272b', tepi: '#a9adab' }, kamo: null, era: 'layar', kanard: 1, panjang: 22.1, sengat: [[18, .42, .3, .3, 2.66], [21.2, .27, .25, .25, 2.64]],
  sayap: { st: [[.5, 5.2, 12.4, 2.78, .3], [.85, 6.4, 11.1, 2.78, .36], [1.4, 8.6, 8.9, 2.78, .4], [2.1, 10.7, 6.7, 2.78, .36], [7.9, 8.75, 2.35, 2.74, .1], [8.35, 8.65, 1.75, 2.74, .05]], gerakan: [2.4, 6.8, .8, 'flaperon'], tepi: .16, tepiDari: 2.2, garis: [], rusuk: [5.2] },
  muatan: [], perut: 0,
});

/* Ciri: jet lepas landas tegak kapal induk Soviet: sayap mungil, PINTU mesin angkat terbuka di punggung belakang kokpit, dua pipa putar di belakang (r_semburl/r 0..−1,6), badan pipa biru tua. P 16,37 × L 7,32 × T 4,25 */
jet('jet-tegak-laut-76', ['Jet lepas landas tegak Soviet', GS, 'Yak-38M', 1976, [7.32, 16.37, 4.25]], {
  cat: { atas: '#56707f', bawah: '#6d7f63', sirip: '#56707f', radom: '#cfd0c8', garis: '#38474f' }, panjang: 15.9, geser: .1,
  badan: [[0, .03, .03, .03, 1.85], [.25, .16, .16, .16, 1.85], [1.1, .36, .36, .36, 1.86], [2.6, .54, .6, .56, 1.9], [4.6, .66, .76, .62, 1.94], [7, .74, .74, .62, 1.96, 2.2], [10, .76, .7, .6, 1.98, 2.3], [12.4, .6, .58, .5, 2.06], [14.4, .3, .4, .34, 2.24], [15.7, .1, .16, .14, 2.36]],
  radom: .75, panel: [1.5, 7.4, 8.8, 10.2, 11.8, 13.4], pitot: [0, 1.85, .03, .45],
  kanopi: { st: [[1.7, .06, 2.36], [2.1, .3, 2.68], [2.75, .38, 2.9], [3.5, .37, 2.9], [4.2, .26, 2.74]], depan: 2.45, buka: 'samping', kursi: [[3.2]], jeruji: [1.0] },
  mulut: [{ x: .8, st: [[4.3, .26, .5, .5, 1.9, 3], [5.4, .34, .54, .54, 1.9, 3], [8, .34, .5, .52, 1.88, 2.4], [10.6, .16, .34, .38, 1.86]], miring: [0, 14], geser: .08, tebal: .024, dalam: .8, sekat: [.68, 4.05, .45, 1.9, .9] }],
  sayap: { st: [[.7, 7.2, 3.9, 2.02, .24], [3.4, 9.85, 1.55, 1.84, .09], [3.66, 10.2, 1.0, 1.82, .04]], gerakan: [2.5, 3.35, .32, 'aileron'], garis: [[1.0, .78, 2.4, .76]], rusuk: [2.44], lampu: 0 },
  sirip: [{ st: [[2.45, 11.4, 3.5, 0, .22], [2.85, 12.4, 2.6, 0, .18], [4.05, 13.95, 1.35, 0, .08], [4.25, 14.25, .9, 0, .04]], kemudi: [2.8, 3.9, .45] }],
  ekor: { st: [[.25, 12.8, 1.9, 2.3, .13], [1.95, 14.35, .85, 2.14, .05], [2.1, 14.55, .55, 2.12, .03]], sPoros: 14.2 },
  roda: { depan: [3.0, .26, .16, 1, 1.45], utama: [1.35, 9.4, .36, .22, 1, 1.5], miring: .5 },
  muatan: [['r60', 2.4, { ts: .18 }], ['ub32', 1.75, { ts: .16, R: .2, L: 1.8 }]], antena: [[11.0, .2]],
}, (K, J) => {
  const z = 2.72;   // pintu mesin angkat berengsel belakang + kisi di bawahnya
  K.add('lubang_angkat', kotak(.8, 1.9, .06, 0, 5.4, z - .06, .03), HITAM); K.ulang('kisi_angkat', kotak(.76, .05, .05, 0, 0, z - .02), [4.6, 4.9, 5.2, 5.5, 5.8, 6.1].map(s => [0, s, 0]), J.B.logam);
  K.add('r_pintuangkat_kulit', new Kulit([[4.4, .3, .1, .02, z - .02, 2.4], [4.8, .42, .16, .02, z - .02, 2.6], [6.2, .42, .14, .02, z - .02, 2.6], [6.4, .38, .1, .02, z - .02, 2.6]], { seg: 16, n: 2 }).loft(), J.B.atas); J.poros.pintuangkat = [0, 6.4, z]; J.gerak.pintuangkat = ['x', 0, -1.0];
  DUA.forEach(([s, n]) => { const id = 'sembur' + n, x = s * .62; K.add(`r_${id}_badan`, `${silinder(.3, .3, x, 10.9, 1.72, 'x', 18)} | add(${bubutY([[.08, .05], [.29, .05], [.25, -.55], [.21, -.55], [.19, -.1], [.08, -.1]], x + s * .1, 10.9, 1.72, 18)})`, J.B.logam); K.add(`r_${id}_lubang`, silinder(.2, .02, x + s * .1, 11.32, 1.72, 'y', 16), HITAM); J.poros[id] = [x, 10.9, 1.72]; J.gerak[id] = ['x', -1.6, 0]; });
});

/* Ciri: jet latih-serang mungil: hidung bulat menunduk, mulut udara di bawah bilah pangkal sayap yang bersudut tajam, sayap bergigi, dua kursi berundak, ekor datar bergigi, satu sirip. P 11,49 × L 9,84 × T 4,76 */
jet('jet-latih-gigi-anjing-10', ['Jet latih serang bilah pangkal', GL, 'Yak-130', 2010, [9.84, 11.49, 4.76]], {
  cat: { atas: '#7f95a3', bawah: '#a9bac3', sirip: '#7f95a3', radom: '#c9cec9' }, kamo: { warna: ['#5f7483'], n: [6], r: [1.4], lebar: 4.6, benih: 130 }, era: 'lebar', panjang: 11.45,
  badan: [[0, .03, .03, .03, 1.62], [.15, .16, .16, .16, 1.62], [.8, .35, .35, .36, 1.66], [2, .46, .52, .5, 1.76], [3.6, .54, .72, .56, 1.88], [5.4, .74, .7, .56, 1.94, 2.3], [7.6, .84, .56, .54, 1.96, 2.6], [9.4, .8, .46, .48, 1.94, 2.9], [10.4, .72, .4, .42, 1.94, 3.1]],
  radom: .7, panel: [1.3, 6.0, 7.2, 8.4, 9.6],
  kanopi: { st: [[1.45, .07, 2.16], [1.85, .32, 2.52], [2.5, .41, 2.8], [3.55, .42, 3.02], [4.5, .36, 3.0], [5.5, .18, 2.7]], depan: 2.1, buka: 'samping', kursi: [[2.8], [4.05, .2]], bingkai: [3.4], jeruji: [1.0] },
  mulut: [{ x: .82, st: [[4.1, .34, .32, .4, 1.6, 2.6], [5.2, .38, .38, .44, 1.6, 2.6], [7.4, .36, .36, .42, 1.7, 2.4], [9.2, .22, .24, .3, 1.84, 2.4]], miring: [16, 12], geser: .14, tebal: .022, dalam: .7, dua: 1, belah: -1 }],
  sayap: { st: [[.45, 3.3, 6.0, 2.14, .12], [.9, 4.0, 5.2, 2.14, .16], [1.15, 5.3, 3.6, 2.12, .22], [2.9, 6.55, 2.35, 2.04, .13], [2.92, 6.38, 2.52, 2.04, .13], [4.6, 7.6, 1.25, 1.97, .06], [4.86, 7.85, .85, 1.96, .03]], gerakan: [3.2, 4.55, .34, 'aileron'], garis: [[1.4, .74, 3.1, .74]], rusuk: [3.16], lampu: 0 },
  ekor: { st: [[.75, 8.9, 2.0, 1.92, .13], [1.6, 9.5, 1.5, 1.88, .09], [1.62, 9.32, 1.68, 1.88, .09], [2.75, 10.3, .8, 1.84, .04]], sPoros: 10.1 },
  sirip: [{ st: [[2.36, 6.9, 3.5, 0, .22], [2.8, 7.9, 2.5, 0, .18], [4.55, 9.55, 1.15, 0, .08], [4.76, 9.85, .7, 0, .04]], kemudi: [2.8, 4.4, .42] }],
  nosel: { x: .4, s: 10.2, z: 1.94, R: .33, L: .85, R2: .27 },
  roda: { depan: [2.4, .25, .14, 1, 1.35], utama: [1.3, 6.4, .35, .19, 1, 1.45], miring: .55 },
  muatan: [['r73', 4.2, { ts: .16 }], ['fab250', 3.1, { ts: .2 }], ['tangki', 2.1, { R: .25, L: 3.2, ts: .2, w: '#a9bac3' }]], antena: [[6.4, .22]],
});

/* Ciri: jet tempur TERBESAR yang pernah dipakai: hidung hitam, dua awak, mulut udara tinggi berkerucut di sisi, sayap menyapu dengan RUMAH RODA panjang menjulur ke belakang, empat rudal raksasa. P 30,06 × L 17,53 × T 7,15 */
jet('jet-pencegat-terbesar-65', ['Jet pencegat terbesar dunia', G3, 'Tu-128', 1965, [17.53, 30.06, 7.15]], {
  cat: { atas: '#adb2b4', bawah: '#adb2b4', sirip: '#adb2b4', radom: '#2f3336', kilap: [.42, .45] }, panjang: 29.0, geser: .3, seg: 26,
  badan: [[0, .012, .012, .012, 2.7], [.4, .18, .18, .18, 2.7], [1.8, .52, .52, .52, 2.72], [3.8, .76, .78, .76, 2.78], [7, .9, 1.04, .9, 2.86], [10, .98, 1.02, .92, 2.9, 2.2], [14, 1.05, .9, .86, 2.92, 2.4], [18, 1.1, .84, .82, 2.92, 2.6], [23, 1.12, .8, .8, 2.94, 2.7], [27, 1.05, .68, .68, 2.96, 2.9]],
  radom: 2.8, panel: [4.2, 11.6, 14, 16.6, 19.2, 21.8, 24.4], pitot: [0, 2.7, .045, 1.05],
  kanopi: [{ st: [[4.8, .07, 3.62], [5.3, .32, 3.96], [6.1, .42, 4.22], [7.0, .42, 4.28]], depan: 5.8, kursi: [[6.55]], jeruji: [Math.PI / 2 - .001], maks: .6 }, { st: [[7.08, .42, 4.28], [7.9, .42, 4.3], [8.8, .38, 4.22], [10.2, .2, 3.94]], depan: 7.08, kursi: [[8.3, .02]], bingkai: [7.9], hud: 0, maks: .6 }],
  mulut: [{ x: 1.02, st: [[9.6, .36, .66, .66, 3.1, 2.2], [11.4, .46, .7, .7, 3.06, 2.2], [15, .4, .6, .64, 3.02, 2.2], [19, .1, .3, .3, 3.0]], miring: [0, 12], geser: .12, tebal: .03, dalam: 1.1, kerucut: [1.02, 9.1, .26, 1.1, 3.1] }],
  sayap: { st: [[.95, 12.6, 8.4, 2.5, .5], [3.3, 15.9, 5.3, 2.42, .32], [8.4, 22.0, 2.4, 2.2, .1], [8.765, 22.6, 1.5, 2.18, .05]], gerakan: [5.6, 8.3, .6, 'aileron'], garis: [[1.4, .82, 3.0, .74], [3.7, .74, 5.4, .74], [1.4, .1, 8.4, .13]], pagar: [[4.7, .02, 1, .16]], rusuk: [5.5], lampu: 0 },
  lain: [{ id: 'rumah_roda', x: 3.2, seg: 18, st: [[17.2, .1, .14, .2, 2.3], [18.6, .32, .24, .46, 2.3, 2.6], [22, .32, .24, .44, 2.32, 2.6], [24.0, .04, .05, .06, 2.4]], panel: [19.4, 21] }],
  sirip: [{ st: [[3.65, 20.6, 6.8, 0, .4], [4.4, 22.4, 5.2, 0, .32], [6.85, 25.8, 2.4, 0, .14], [7.15, 26.3, 1.5, 0, .06]], kemudi: [4.2, 6.5, .8], tudung: 6.9, warnaTudung: '#8d9396' }, { id: 'perut', st: [[1.6, 22.8, 2.4, 0, .05], [2.3, 21.6, 4.2, 0, .08]] }],
  ekor: { st: [[1.05, 23.2, 3.9, 2.9, .24], [4.0, 26.6, 1.7, 2.9, .07], [4.25, 27.0, 1.0, 2.9, .04]], sPoros: 25.9 },
  nosel: { x: .54, s: 26.8, z: 2.96, R: .54, L: 1.4, R2: .46 },
  roda: { depan: [6.6, .37, .18, 2, 2.1], utama: [3.2, 19.6, .42, .24, 2, 2.1, 1.0], pintu: 1.5 },
  muatan: [['r40', 4.7, { ts: .3, R: .17, L: 5.4, s: 15.4 }], ['r40', 5.9, { ts: .28, R: .17, L: 5.4, s: 17.0 }]],
  antena: [[12.6, .34]], antenab: [[8.2, .26]],
});

/* Ciri: purwarupa delta besar berkanard: DUA mulut udara kotak berdampingan di BAWAH hidung, dua sirip miring di tengah sayap plus sirip perut, dua pipa besar rapat. P 19 × L 15 × T 4,5 (sumber berbeda-beda) */
jet('jet-delta-kanard-00', ['Purwarupa jet delta berkanard', G45, 'MiG 1.44 (ukuran antar sumber berbeda)', 2000, [15, 19, 4.5]], {
  cat: { atas: '#8d9ba3', bawah: '#a9bac3', sirip: '#8d9ba3', radom: '#e0e0da' }, era: 'layar', panjang: 18.6, seg: 26,
  badan: [[0, .012, .012, .012, 2.3], [.4, .16, .16, .16, 2.3], [1.8, .46, .46, .44, 2.34], [3.6, .64, .66, .54, 2.42], [5.6, .78, .84, .5, 2.46, 2.3], [8, 1.2, .84, .5, 2.44, 2.6], [12, 1.5, .66, .56, 2.34, 3], [16, 1.4, .54, .54, 2.26, 3.2], [17.2, 1.3, .48, .5, 2.24, 3.4]],
  radom: 1.9, panel: [2.8, 9, 11, 13, 15], pitot: [0, 2.3, .035, .4],
  kanopi: { st: [[3.0, .07, 2.92], [3.5, .34, 3.26], [4.2, .43, 3.5], [5.1, .41, 3.52], [6.5, .24, 3.32]], depan: 3.85, kursi: [[4.75]], maks: .65 },
  mulut: [{ x: .56, st: [[5.6, .54, .52, .56, 1.5, 7], [7.4, .58, .54, .56, 1.5, 7], [11, .66, .56, .56, 1.62, 5], [15.4, .62, .54, .54, 1.96, 3]], miring: [30, 0], geser: .36, tebal: .03, dalam: 1.1, dua: 1, belah: -1, seg: 24 }],
  kanard: { st: [[.95, 6.0, 3.0, 2.78, .15], [2.4, 7.4, 1.9, 2.84, .08], [2.42, 7.2, 2.1, 2.84, .08], [4.2, 8.9, .8, 2.9, .03]], sPoros: 7.9 },
  sayap: { st: [[1.2, 8.4, 8.6, 2.2, .4], [2.4, 10.0, 6.6, 2.18, .34], [7.1, 15.1, 1.7, 2.06, .07], [7.5, 15.7, .9, 2.05, .03]], gerakan: [3.6, 6.9, .7, 'elev'], garis: [[1.5, .9, 3.4, .86], [2.4, .08, 7.0, .14]], rusuk: [3.55], lampu: 0 },
  sirip: [{ x: 2.6, st: [[2.26, 12.9, 3.5, 0, .2], [2.7, 13.8, 2.7, .1, .16], [4.3, 15.75, 1.3, .54, .06], [4.5, 16.05, .8, .6, .03]], kemudi: [2.65, 4.0, .55] }, { id: 'perut', x: 2.6, warna: 'bawah', st: [[1.35, 15.4, 1.1, .16, .04], [2.1, 14.6, 2.4, 0, .06]] }],
  nosel: { x: .64, s: 17.0, z: 2.22, R: .6, L: 1.9, R2: .5 },
  roda: { depan: [6.4, .3, .15, 2, 1.1], utama: [1.7, 11.6, .5, .3, 1, 1.7], pintud: .8 },
}, (K, J) => K.add('pencari_panas', bola(.13, .17, .13, 0, 2.95, 2.94, 14), KACA_CARI));

/* Ciri: hidung kerucut runcing hitam, dua awak tandem, dua mesin berhidung kerucut digantung di sayap TINGGI menyapu, roda SEPEDA di perut dengan roda kecil di ujung sayap. P 21,7 × L 11,78 × T 3,95 */
jet('jet-pencegat-roda-sepeda-60', ['Jet pencegat roda sepeda', G2, 'Yak-28P', 1960, [11.78, 21.7, 3.95]], {
  cat: { atas: '#a5abad', bawah: '#a5abad', sirip: '#a5abad', radom: '#2f3336', kilap: [.42, .45] }, panjang: 20.9, seg: 24,
  badan: [[0, .012, .012, .012, 1.72], [.5, .15, .15, .15, 1.72], [2.4, .44, .44, .44, 1.74], [4, .58, .62, .6, 1.78], [7, .62, .72, .66, 1.82], [11, .62, .68, .66, 1.84], [15, .5, .56, .5, 1.92], [18.6, .26, .34, .28, 2.08], [20.8, .07, .1, .1, 2.2]],
  radom: 2.7, panel: [3.4, 8.8, 10.8, 12.8, 14.8, 16.8], pitot: [0, 1.72, .035, .8],
  kanopi: { st: [[3.7, .06, 2.28], [4.2, .31, 2.6], [4.9, .4, 2.84], [6.4, .41, 2.92], [7.4, .32, 2.78], [8.4, .16, 2.54]], depan: 4.6, buka: 'geser', maks: 1.5, kursi: [[5.4], [6.9, .04]], bingkai: [6.1] },
  mulut: [{ id: 'mesin', x: 2.55, st: [[7.0, .38, .38, .38, 1.55], [7.8, .47, .5, .5, 1.55], [11, .48, .52, .52, 1.56], [13.6, .4, .42, .42, 1.6]], tebal: .03, dalam: .8, seg: 22, panel: [8.6, 10.4, 12.2], kerucut: [2.55, 6.7, .24, .9, 1.55] }],
  sayap: { st: [[.5, 7.7, 5.6, 2.2, .34], [2.0, 9.2, 4.2, 2.12, .3], [3.0, 10.4, 3.4, 2.05, .24], [5.6, 12.8, 1.8, 1.86, .09], [5.89, 13.1, 1.3, 1.84, .05]], gerakan: [3.4, 5.5, .42, 'aileron'], garis: [[.9, .8, 1.9, .78], [3.1, .1, 5.6, .12]], rusuk: [3.3] },
  sirip: [{ st: [[2.3, 15.0, 4.6, 0, .28], [2.75, 16.2, 3.6, 0, .22], [3.75, 18.1, 2.0, 0, .11], [3.95, 18.5, 1.4, 0, .05]], kemudi: [2.65, 3.6, .55] }, { id: 'perut', st: [[1.1, 15.6, 1.8, 0, .05], [1.55, 14.8, 3.2, 0, .07]] }],
  ekor: { st: [[.1, 17.2, 2.4, 3.05, .16], [2.0, 18.9, 1.1, 3.05, .06], [2.2, 19.15, .7, 3.05, .03]], gerakan: [.25, 2.0, .42, 'elev'] },
  nosel: { x: 2.55, s: 13.4, z: 1.6, R: .4, L: .5, R2: .35, kelopak: 14 },
  roda: { depan: [6.0, .4, .2, 2, 1.35], utama: [5.55, 12.9, .16, .1, 1, 1.85], pintu: 0 },
  muatan: [['r98', 3.85, { ts: .3, s: 8.8 }]], antena: [[9.6, .28]],
}, (K, J) => { kakiRoda(K, 'tengah', 0, 14.2, 1.45, .46, .24, { roda: 2, part: 'kakit', bahan: J.B.kaki }); J.gerak.kakit = ['lepas']; DUA.forEach(([s, n]) => { K.add('r_kakit_pintu' + n, kotak(.025, 1.4, .5, s * .42, 14.2, 1.25, .01, [0, s * 8, 0]), J.B.bawah); lonjong(K, 'rumah_roda' + n, s * 5.55, [[12.0, .03, .03, .03, 1.84], [12.7, .12, .1, .14, 1.84], [14.2, .1, .08, .12, 1.85], [14.8, .02, .02, .02, 1.86]], J.B.atas); }); });

/* ================= Inggris ================= */
const LAUT = { atas: '#5e686c', bawah: '#cfd2c9', sirip: '#5e686c', garis: '#3f474b' };
/* Ciri: hidung runcing, mulut udara tipis di pangkal sayap LURUS, pipa buang bercabang di kiri-kanan badan di belakang sayap, ekor datar di tengah sirip. Dipakai Belanda di kapal induk Karel Doorman saat sengketa Irian Barat. P 12,09 × L 11,89 × T 2,64 */
jet('jet-kapal-induk-elang-laut-55', ['Jet kapal induk sayap lurus', G1, 'Hawker Sea Hawk (dipakai AL Belanda di Irian)', 1955, [11.89, 12.09, 2.64]], {
  cat: LAUT, panjang: 12.0, lampuekor: 0,
  badan: [[0, .03, .03, .03, 1.12], [.25, .15, .15, .15, 1.12], [1.1, .36, .4, .38, 1.14], [2.4, .5, .6, .54, 1.18], [4.2, .58, .72, .6, 1.22], [6.0, .6, .68, .58, 1.24], [8, .48, .54, .46, 1.3], [10, .28, .34, .28, 1.4], [11.7, .08, .12, .1, 1.5]],
  radom: .35, panel: [1.2, 5.6, 7.4, 8.6, 9.9],
  kanopi: { st: [[1.75, .06, 1.72], [2.15, .29, 2.06], [2.75, .37, 2.28], [3.5, .35, 2.28], [4.6, .17, 1.98]], depan: 2.4, buka: 'geser', kursi: [[3.15]], jeruji: [1.0] },
  mulut: [{ x: .84, st: [[4.0, .32, .19, .22, 1.18, 2.4], [5.0, .42, .24, .27, 1.18, 2.4], [6.6, .36, .24, .26, 1.18, 2.2], [7.9, .2, .19, .2, 1.18]], miring: [0, 24], geser: .16, tebal: .02, dalam: .5 }],
  nosel: { x: .74, s: 7.75, z: 1.18, R: .2, L: .3, R2: .17, kelopak: 0, warna: 'logam', inti: 0 },
  sayap: { st: [[.45, 4.25, 3.2, 1.12, .34], [1.3, 4.45, 2.85, 1.13, .3], [5.6, 5.35, 1.6, 1.3, .14], [5.945, 5.65, 1.0, 1.31, .05]], gerakan: [3.7, 5.55, .32, 'aileron'], garis: [[1.4, .77, 3.6, .76], [1.4, .13, 5.5, .13]], rusuk: [2.3] },
  sirip: [{ st: [[1.6, 8.7, 2.9, 0, .2], [2.45, 10.1, 1.35, 0, .11], [2.64, 10.45, .85, 0, .05]], kemudi: [1.72, 2.5, .42] }],
  ekor: { st: [[.08, 9.6, 1.4, 1.98, .12], [1.75, 10.15, .85, 1.98, .06], [1.95, 10.35, .55, 1.98, .03]], gerakan: [.18, 1.75, .34, 'elev'] },
  roda: { depan: [1.55, .24, .15, 1, .95], utama: [1.95, 5.4, .33, .18, 1], pintud: .5 },
  muatan: [['hvar', 3.4, { ts: .09 }], ['hvar', 3.9, { ts: .09 }], ['tangki', 2.6, { R: .2, L: 2.7, ts: .1, w: '#cfd2c9' }]], antena: [[7.2, .22]],
}, (K, J) => { moncong(K, 'moncong', [[.24, .75, .84], [.32, .95, .94]]); kait(K, J, 9.2, 11.4, 1.0, .72); });

/* Ciri: segitiga TEBAL RAKSASA dengan ekor segitiga di puncak sirip (ekor T), badan gemuk dengan dua mulut udara bulat besar di sisi, dua kursi, hijau-abu. Skuadronnya berjaga di Singapura saat Konfrontasi. P 17,15 × L 15,85 × T 4,88 */
jet('jet-pencegat-delta-gemuk-58', ['Jet pencegat delta gemuk', G2, 'Gloster Javelin FAW.9 (berjaga di Singapura 1963–1967)', 1958, [15.85, 17.15, 4.88]], {
  cat: { atas: '#56604a', bawah: '#a9b1b4', sirip: '#56604a', radom: '#2f3336', kilap: [.7, .08], garis: '#3a4234' }, kamo: { warna: ['#5c6468'], n: [6], r: [2], lebar: 7.4, benih: 64 }, panjang: 17.0, seg: 26,
  badan: [[0, .04, .04, .04, 1.95], [.25, .24, .24, .24, 1.95], [1.2, .5, .52, .52, 1.96], [2.6, .64, .74, .66, 1.98], [5, .82, .92, .76, 2.02], [8, 1.06, .92, .78, 2.02, 2.3], [11.6, 1.06, .8, .72, 2.04, 2.4], [14.4, .92, .6, .56, 2.08, 2.8], [15.6, .85, .48, .46, 2.1, 3]],
  radom: 1.1, panel: [2.0, 6.8, 8.6, 10.4, 12.2, 14],
  kanopi: { st: [[2.3, .08, 2.66], [2.75, .36, 3.02], [3.5, .45, 3.26], [5.0, .46, 3.34], [5.9, .38, 3.2], [6.8, .2, 2.96]], depan: 3.1, buka: 'geser', maks: 1.2, kursi: [[3.9], [5.35, .04]], bingkai: [4.65] },
  mulut: [{ x: 1.05, st: [[4.0, .52, .58, .58, 1.95, 2.1], [5.4, .6, .66, .66, 1.94, 2.1], [8, .6, .66, .66, 1.94, 2.1], [11.4, .3, .4, .42, 2.0]], miring: [0, 8], geser: .06, tebal: .035, dalam: .8, seg: 24 }],
  sayap: { st: [[.95, 5.6, 8.0, 1.72, .72], [2.3, 6.9, 6.7, 1.72, .56], [4.6, 9.5, 4.6, 1.72, .34], [7.5, 12.1, 2.6, 1.72, .13], [7.925, 12.7, 1.5, 1.72, .05]], gerakan: [4.9, 7.4, .65, 'aileron'], garis: [[2.4, .1, 7.4, .13], [2.0, .8, 4.6, .78]], rusuk: [4.75] },
  sirip: [{ st: [[2.6, 10.9, 5.4, 0, .5], [4.6, 13.7, 3.1, 0, .3], [4.78, 13.9, 2.9, 0, .28]], kemudi: [3.0, 4.5, .6] }],
  ekor: { st: [[.04, 13.6, 3.5, 4.8, .16], [1.0, 14.5, 2.5, 4.8, .12], [3.0, 16.3, .75, 4.8, .04]], gerakan: [.18, 2.85, .45, 'elev'] },
  nosel: { x: .46, s: 15.3, z: 2.1, R: .44, L: .65, R2: .4 },
  roda: { depan: [3.2, .3, .2, 1, 1.4], utama: [2.55, 8.6, .52, .26, 1], pintu: 1.2 },
  muatan: [['firestreak', 3.6, { ts: .3, s: 7.4 }], ['firestreak', 5.2, { ts: .28, s: 8.6 }], ['tangki', .55, { badan: 1, R: .34, L: 4.8, s: 6.0, ts: .02, w: '#a9b1b4' }]], antena: [[7.6, .28]],
}, (K, J) => K.add('peluru_ekor', bubutY([[0, 0], [.1, -.25], [.16, -.7], [.13, -2.4], [0, -3.6]], 0, 13.35, 4.8, 14), J.B.atas));

/* Ciri: DUA BATANG EKOR berujung bidang datar tinggi, kursi pilot GESER ke kiri dengan kanopi sendiri dan pengamat terkurung di sebelah kanan ("lubang batu bara"), hidung kerucut, sayap menyapu. P 16,94 × L 15,54 × T 3,28 */
jet('jet-batang-kembar-laut-64', ['Jet kapal induk batang ekor kembar', G2, 'de Havilland Sea Vixen FAW.2', 1964, [15.54, 16.94, 3.28]], {
  cat: LAUT, panjang: 16.7, lampuekor: 0, seg: 26,
  badan: [[0, .03, .03, .03, 1.5], [.3, .24, .24, .24, 1.5], [1.3, .56, .56, .56, 1.5], [2.8, .78, .74, .7, 1.52], [4.8, .92, .82, .74, 1.54, 2.2], [7.4, 1.04, .78, .7, 1.56, 2.4], [10, .98, .62, .58, 1.58, 2.6], [11.6, .84, .5, .48, 1.6, 2.9]],
  ruas: [[1.35, 'gelap'], [11.6, 'atas']], panel: [2.3, 6.6, 8.2, 9.8],
  kanopi: { st: [[2.6, .3, 2.12], [3.1, .55, 2.5], [3.8, .66, 2.72], [4.7, .6, 2.66], [6.0, .3, 2.4]], depan: 3.35, buka: 'geser', maks: 1.0, kursi: [[4.2, 0, .32], [4.4, -.1, -.34]], bingkai: [4.3] },
  mulut: [{ x: 1.2, st: [[4.5, .42, .3, .32, 1.52, 2.3], [5.8, .56, .38, .4, 1.52, 2.4], [8, .5, .4, .4, 1.54, 2.3], [10, .3, .3, .3, 1.56]], miring: [0, 28], geser: .22, tebal: .024, dalam: .6 }],
  sayap: { st: [[.8, 4.9, 5.6, 1.5, .5], [2.35, 6.4, 4.2, 1.5, .36], [7.4, 10.9, 2.2, 1.62, .13], [7.77, 11.4, 1.3, 1.63, .05]], gerakan: [4.6, 7.2, .5, 'aileron'], garis: [[2.7, .76, 4.4, .75], [2.5, .12, 7.3, .13], [4.4, .03, 4.42, .97]], rusuk: [], pagar: [[5.4, .0, .35, .12]] },
  lain: [{ id: 'batang', x: 2.35, seg: 16, st: [[4.9, .06, .06, .06, 1.62], [6.2, .22, .22, .22, 1.66], [9.6, .22, .22, .22, 1.7], [13, .17, .18, .18, 1.78], [16.4, .06, .08, .08, 1.84]], panel: [7.4, 10.8, 13] }],
  sirip: [{ x: 2.35, st: [[1.8, 13.4, 2.9, 0, .2], [3.0, 14.8, 1.8, 0, .12], [3.12, 14.95, 1.6, 0, .11]], kemudi: [2.0, 2.9, .45] }],
  ekor: { st: [[0, 14.95, 1.85, 3.2, .15], [2.35, 14.95, 1.85, 3.2, .15], [2.62, 15.25, 1.3, 3.2, .06]], gerakan: [.03, 2.25, .5, 'elev'] },
  nosel: { x: .42, s: 11.4, z: 1.6, R: .4, L: .5, R2: .36, kelopak: 0, warna: 'logam' },
  roda: { depan: [2.4, .28, .2, 1, 1.2], utama: [2.35, 8.0, .44, .24, 1, 1.55], pintu: 1.1 },
  muatan: [['firestreak', 3.6, { ts: .24, s: 7.4 }], ['firestreak', 5.0, { ts: .22, s: 8.8 }], ['tangki', 6.1, { R: .25, L: 3.8, ts: .16, w: '#cfd2c9' }]], antena: [[8.4, .2]],
}, (K, J) => { K.add('palka_pengamat', kotak(.5, .8, .03, -.36, 4.55, 2.6, .05, [-4, -12, 0]), J.B.pelat); kait(K, J, 10, 12.4, 1.0, .72); });

/* Ciri: dua mesin rapat berdampingan, badan berpinggang gemuk di punggung, ekor datar MENUKIK KE BAWAH, dua mulut udara D, sirip tinggi berpunggung, satu kursi. P 16,84 × L 11,33 × T 5,28 */
jet('jet-pedang-laut-58', ['Jet serang kapal induk dua mesin', G2, 'Supermarine Scimitar F.1', 1958, [11.33, 16.84, 5.28]], {
  cat: LAUT, panjang: 16.6, seg: 26,
  badan: [[0, .012, .012, .012, 1.95], [.35, .15, .15, .15, 1.95], [1.4, .4, .42, .42, 1.98], [3, .6, .7, .66, 2.04], [5, .78, .88, .78, 2.1], [7.4, .98, .92, .8, 2.12, 2.4], [10.4, .94, .84, .74, 2.14, 2.4], [13, .84, .72, .6, 2.2, 2.6], [15, .56, .56, .4, 2.34, 2.4], [16.5, .14, .22, .18, 2.5]],
  radom: .8, panel: [1.9, 7.6, 9.4, 11.2, 13], pitot: [0, 1.95, .03, .3],
  kanopi: { st: [[2.2, .06, 2.56], [2.65, .3, 2.92], [3.3, .39, 3.18], [4.1, .37, 3.2], [5.3, .2, 2.98]], depan: 3.0, buka: 'geser', kursi: [[3.8]], jeruji: [1.0] },
  mulut: [{ x: .98, st: [[4.8, .36, .62, .6, 2.02, 2.6], [6.2, .46, .68, .66, 2.0, 2.6], [9, .44, .62, .62, 2.0, 2.4], [12.6, .3, .42, .44, 2.0]], miring: [0, 12], geser: .1, tebal: .026, dalam: .8, sekat: [.78, 4.5, .4, 2.04, 1.0] }],
  lain: [{ id: 'punuk', st: [[4.6, .2, .3, .2, 2.88], [7, .3, .36, .2, 2.9], [11, .26, .32, .2, 2.84], [14, .1, .16, .2, 2.76]], seg: 14 }],
  sayap: { st: [[.85, 6.0, 5.4, 1.86, .4], [2.4, 7.5, 3.9, 1.85, .3], [5.3, 10.1, 2.0, 1.82, .12], [5.665, 10.55, 1.2, 1.82, .05]], gerakan: [3.5, 5.2, .45, 'aileron'], garis: [[1.4, .8, 3.3, .76], [1.4, .12, 5.2, .13], [3.4, .03, 3.42, .97]], rusuk: [], pagar: [[4.1, .0, .3, .1]] },
  sirip: [{ st: [[2.9, 11.4, 4.6, 0, .32], [3.5, 12.6, 3.5, 0, .26], [5.05, 14.6, 1.8, 0, .12], [5.28, 14.95, 1.2, 0, .05]], kemudi: [3.3, 4.8, .55] }],
  ekor: { st: [[.2, 13.7, 2.3, 2.56, .17], [2.0, 15.2, 1.2, 2.14, .07], [2.2, 15.45, .75, 2.1, .03]], sPoros: 14.9 },
  nosel: { x: .62, s: 12.9, z: 1.9, R: .42, L: .7, R2: .37 },
  roda: { depan: [2.7, .28, .17, 2, 1.45], utama: [2.1, 8.4, .48, .26, 1], pintu: 1.0 },
  muatan: [['tangki', 2.6, { R: .32, L: 4.4, ts: .24, s: 6.2, w: '#cfd2c9' }], ['mk83', 3.7, { ts: .24 }]], antena: [[8.4, .26]],
}, (K, J) => { moncong(K, 'moncong', [[.5, 4.4, 1.55]], HITAM, .035); kait(K, J, 11.4, 14.2, 1.45, 1.0); });

/* Ciri: badan "botol soda" menggembung di belakang, mesin menempel di pangkal sayap dengan mulut bulat, ekor T, REM UDARA menjulur di ujung ekor yang bisa membelah (r_reml/r), dua awak, roda perut. P 19,33 × L 13,41 × T 4,97 */
jet('jet-serang-rendah-laut-65', ['Jet serang rendah kapal induk', GS, 'Blackburn Buccaneer S.2', 1965, [13.41, 19.33, 4.97]], {
  cat: { atas: '#5e686c', bawah: '#5e686c', sirip: '#5e686c', garis: '#3f474b', radom: '#4f585c' }, kamo: { warna: ['#4f5d49'], n: [6], r: [1.9], lebar: 6.2, benih: 65 }, panjang: 17.4, geser: .9, seg: 26, lampuekor: 0,
  badan: [[0, .012, .012, .012, 1.9], [.4, .2, .2, .2, 1.9], [1.5, .5, .5, .52, 1.94], [3.2, .68, .8, .74, 2.02], [5.4, .74, .92, .8, 2.08], [8, .74, .86, .78, 2.1], [10.6, .88, .88, .8, 2.12, 2.2], [13, .92, .84, .74, 2.18, 2.2], [15.4, .62, .64, .5, 2.34], [17.3, .34, .42, .38, 2.46]],
  radom: 1.5, panel: [2.4, 7.4, 9.2, 11, 12.8, 14.6],
  kanopi: { st: [[2.3, .08, 2.6], [2.8, .34, 2.98], [3.6, .44, 3.24], [5.2, .45, 3.32], [6.2, .37, 3.18], [7.3, .2, 2.9]], depan: 3.3, buka: 'geser', maks: 1.4, kursi: [[4.1], [5.6, .04]], bingkai: [4.85], jeruji: [1.0] },
  mulut: [{ id: 'mesin', x: 1.18, st: [[5.6, .46, .48, .48, 1.92], [6.6, .55, .58, .58, 1.9], [9.6, .55, .58, .58, 1.86], [12.0, .38, .4, .4, 1.84]], miring: [0, 8], geser: .06, tebal: .05, dalam: .7, seg: 24, panel: [7.6, 9.8] }],
  sayap: { st: [[1.0, 6.2, 5.0, 1.96, .42], [2.9, 7.7, 3.8, 1.96, .3], [6.3, 10.0, 2.4, 1.96, .14], [6.705, 10.4, 1.5, 1.96, .05]], gerakan: [3.9, 6.2, .5, 'aileron'], garis: [[1.8, .78, 3.8, .76], [1.8, .12, 6.2, .13], [3.5, .03, 3.52, .97]], rusuk: [] },
  sirip: [{ st: [[2.8, 12.6, 4.7, 0, .36], [4.55, 14.9, 2.6, 0, .24], [4.75, 15.1, 2.4, 0, .22]], kemudi: [3.1, 4.4, .55] }],
  ekor: { st: [[.05, 14.8, 2.5, 4.86, .18], [2.0, 15.9, 1.35, 4.86, .08], [2.2, 16.15, .85, 4.86, .04]], sPoros: 16.0, maks: .2 },
  nosel: { x: 1.18, s: 11.9, z: 1.84, R: .38, L: .45, R2: .33, kelopak: 0, warna: 'logam' },
  roda: { depan: [3.9, .3, .2, 1, 1.45], utama: [1.85, 9.6, .46, .28, 1], pintu: 1.0 },
  muatan: [['mk83', 3.0, { ts: .26 }], ['kormoran', 4.4, { ts: .26, w: '#c9ccc6' }], ['tangki', 2.2, { R: .3, L: 4.2, ts: .16, s: 5.2, w: '#5e686c' }]], antena: [[8.6, .26]],
}, (K, J) => { kait(K, J, 13.8, 16.6, 1.6, 1.15); DUA.forEach(([s, n]) => { K.add(`r_rem${n}_kulit`, `${new Kulit([[17.2, .36, .44, .4, 2.46], [18.0, .27, .33, .3, 2.5], [18.4, .06, .1, .1, 2.52]], { seg: 20, n: 3 }).loft()} | intersect(${kotak(1, 4, 3, s * .505, 18, 2.5)})`, J.B.atas); J.poros['rem' + n] = [s * .1, 17.25, 2.46]; J.gerak['rem' + n] = ['y', 0, s * 1.0]; }); K.add('tiang_isi', pipa([[0, 2.35, 2.55], [.0, 1.9, 2.95], [0, .9, 3.05]], .045), J.B.atas); K.add('tiang_isi_ujung', silinder(.06, .2, 0, .82, 3.05, 'y', 10), KROM); });

/* Ciri: jet tempur MUNGIL: orang berdiri setinggi kokpitnya, sayap tinggi menyapu menukik, mulut udara setengah bulat di sisi, kanopi menyatu besar, roda gemuk menggantung dari badan. Pembunuh Sabre di perang India-Pakistan. P 8,74 × L 6,73 × T 2,46 */
jet('jet-mungil-lebah-59', ['Jet tempur mungil', G2, 'Folland Gnat F.1 / HAL Ajeet', 1959, [6.73, 8.74, 2.46]], {
  cat: { ...PERAK }, panjang: 8.6, seg: 24,
  badan: [[0, .03, .03, .03, 1.05], [.2, .13, .14, .14, 1.05], [.9, .32, .34, .34, 1.06], [2, .44, .5, .48, 1.1], [3.4, .5, .6, .52, 1.14], [5, .52, .56, .5, 1.16, 2.2], [6.6, .4, .44, .4, 1.2], [8.0, .29, .31, .3, 1.24]],
  radom: .3, panel: [.75, 4.3, 5.2, 6.1, 7.1], pitot: [0, 1.05, .025, .12],
  kanopi: { st: [[1.1, .07, 1.44], [1.5, .3, 1.82], [2.1, .39, 2.06], [2.9, .37, 2.08], [3.9, .2, 1.78]], depan: 1.12, buka: 'belakang', kursi: [[2.6]], bingkai: [1.75], jeruji: [], maks: .7 },
  mulut: [{ x: .5, st: [[2.75, .18, .32, .34, 1.1, 2.4], [3.6, .27, .37, .39, 1.1, 2.4], [5.0, .24, .32, .34, 1.12, 2.3], [6.4, .05, .14, .14, 1.16]], miring: [0, 14], geser: .06, tebal: .018, dalam: .5 }],
  sayap: { st: [[.4, 3.35, 2.75, 1.48, .24], [3.1, 5.35, 1.35, 1.32, .1], [3.365, 5.65, .85, 1.3, .04]], gerakan: [1.0, 3.0, .32, 'aileron'], garis: [[.8, .12, 3.1, .13]], rusuk: [2.0] },
  sirip: [{ st: [[1.45, 5.7, 2.5, 0, .18], [1.75, 6.4, 1.9, 0, .15], [2.32, 7.2, 1.1, 0, .08], [2.46, 7.4, .75, 0, .04]], kemudi: [1.72, 2.25, .3] }],
  ekor: { st: [[.22, 6.9, 1.15, 1.2, .1], [1.3, 7.75, .62, 1.12, .05], [1.42, 7.88, .4, 1.11, .03]], sPoros: 7.55 },
  nosel: { s: 7.9, z: 1.24, R: .29, L: .35, R2: .25, kelopak: 0, warna: 'logam' },
  roda: { depan: [1.9, .2, .13, 2, .8], utama: [.78, 4.6, .27, .17, 1, .95], miring: .3, pintud: .4 },
  muatan: [['tangki', 1.85, { R: .2, L: 2.4, ts: .14, w: '#aeb3b6', sirip: 1 }], ['lau', 2.55, { ts: .12, R: .14, L: 1.4 }]], antena: [[5.4, .18]],
}, K => moncong(K, 'moncong', [[.66, 2.85, 1.3]], HITAM, .03));

/* Ciri: jet tegak kapal induk Inggris: kanopi gelembung TINGGI, hidung radar runcing, empat pipa putar, sayap kecil menukik bergigi. Pemenang Perang Falkland 1982. P 14,5 × L 7,7 × T 3,71 */
{
  const [S0, c] = SPEK['jet-tegak-85'], S = structuredClone(S0);
  S.cat = { atas: '#4d565c', bawah: '#5f686d', sirip: '#4d565c', radom: '#5f686d', garis: '#363d42' }; delete S.kamo; S.panjang = 14.35; S.era = 'jarum'; S.radom = 1.25; S.pitot = [0, 1.55, .025, .15];
  S.badan = [[0, .012, .012, .012, 1.55], [.25, .13, .13, .13, 1.55], [1.2, .38, .38, .38, 1.56], [2.6, .52, .6, .56, 1.58], [4.0, .6, .74, .64, 1.6], [6.2, .74, .76, .62, 1.62, 2.4], [8.6, .7, .7, .54, 1.66, 2.4], [10.6, .42, .5, .42, 1.76], [12.6, .22, .3, .26, 1.9], [14.2, .07, .1, .1, 2.02]];
  S.kanopi = { st: [[1.75, .08, 2.08], [2.15, .32, 2.48], [2.8, .42, 2.84], [3.5, .41, 2.88], [4.4, .26, 2.58]], depan: 2.4, buka: 'geser', kursi: [[3.2]], jeruji: [Math.PI / 2 - .01] };
  S.mulut[0].st = [[4.0, .46, .64, .66, 1.6, 2.2], [4.75, .5, .64, .64, 1.6, 2.2], [6.4, .42, .56, .58, 1.6, 2.2], [8.0, .16, .3, .35, 1.62]];
  S.sayap = { st: [[.4, 5.3, 3.7, 2.3, .34], [1.75, 6.55, 2.75, 2.1, .24], [1.77, 6.38, 2.92, 2.1, .24], [3.55, 8.15, 1.5, 1.86, .1], [3.85, 8.55, .9, 1.82, .04]], gerakan: [1.0, 2.0, .45, 'flap'], garis: [[2.2, .74, 3.5, .74], [.9, .1, 3.6, .12]], rusuk: [] }; delete S.sayap2;
  S.sirip = [{ st: [[2.1, 10.2, 2.7, 0, .18], [2.5, 11.0, 2.0, 0, .15], [3.6, 12.1, 1.1, 0, .07], [3.71, 12.25, .85, 0, .04]], kemudi: [2.5, 3.5, .32] }, { id: 'perut', st: [[1.05, 11.8, .7, 0, .04], [1.6, 11.3, 1.3, 0, .05]] }];
  S.ekor = { st: [[.18, 11.45, 1.5, 1.88, .11], [2.0, 12.75, .75, 1.55, .05], [2.12, 12.95, .4, 1.53, .03]], sPoros: 12.4 };
  S.roda = { ...S.roda, depan: [3.1, .33, .18, 1, 1.35], utama: [3.42, 8.9, .15, .1, 1, 1.85] };
  S.muatan = [['aim9', 3.1, { ts: .16, n: 2 }], ['tangki', 1.9, { R: .29, L: 3.6, ts: .24, w: '#5f686d', s: 5.4 }], ['meriam', .3, { badan: 1, R: .15, L: 3, s: 5.4, ts: .06, w: '#5f686d' }]];
  jet('jet-tegak-laut-80', ['Jet tegak kapal induk Falkland', GS, 'Sea Harrier FRS.1', 1980, [7.7, 14.5, 3.71]], S, (K, J) => { c(K, J); K.isi = K.isi.filter(q => q.nama !== 'hidung_bidik' && q.nama !== 'pipa_isi'); });
}

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-jet-11.mjs', ASET);
