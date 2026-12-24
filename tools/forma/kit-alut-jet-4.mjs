// Kit alutsista: jet tempur, serang, dan latih buatan China. Mesin keluarganya di kit-alut-jet.mjs (baca kepalanya untuk arti data).
// Pakai: node tools/forma/kit-alut-jet-4.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci>
import { jet as buat, tulis, Kulit, kotak, silinder, pipa, bola, HITAM, LAMPU_MERAH, CAT, DUA, M, hex, f, pts2 } from './kit-alut-jet.mjs';
import { flanker } from './kit-alut-jet-2.mjs';
export const DATA = {};
const ASET = {}, jet = (k, i, S, c) => buat(k, i, S, c, DATA, ASET);
const G3 = 'Jet Perang Dingin 1960–1970', G4 = 'Jet tempur 1970–1990', GS = 'Jet serang', GL = 'Jet latih bersenjata', G45 = 'Jet tempur modern', G5 = 'Jet siluman';
const KACA_GELAP = M('glass', hex('#3a3428'), .15, .3);
/** gelondong kecil ditempel di mana saja (rumah antena, gandaran) */
const lonjong = (K, nama, xc, st, bahan, o = {}) => K.add(nama, new Kulit(st, { seg: 14, n: 3, xc, ...o }).loft(), bahan);
/** pelat antena tipis menempel di sisi: [x, s, z] tengah, [panjang, tinggi], miring derajat */
const pelatAntena = (K, nama, [x, s, z], [p, t], mir, bahan) => DUA.forEach(([a, n]) => K.add(nama + n, kotak(.05, p, t, a * x, s, z, .02, [0, a * mir, 0]), bahan));

/* ================= keluarga segitiga 1960–2003 ================= */
/* Ciri: badan pipa berhidung bolong berkerucut, sayap segitiga PATAH (pangkal menyapu 57°, ujung 42° dan lebih lebar), pipa pitot di atas kanan hidung, punuk punggung tipis, kaca depan satu lembar, satu sirip perut. P 14,89 (dengan pitot) × L 8,32 × T 4,11 */
jet('jet-segitiga-patah-03', ['Jet segitiga sayap patah', G45, 'J-7G (sayap sama dengan J-7E)', 2003, [8.32, 14.89, 4.11]], {
  cat: { atas: '#8d989d', bawah: '#a7b2b7', sirip: '#8d989d', radom: '#3f4a50' }, panjang: 12.6, geser: .45,
  badan: [[0, .42, .42, .42, 1.62], [.5, .48, .48, .48, 1.62], [1.6, .56, .57, .57, 1.62], [3.2, .61, .62, .62, 1.63], [6, .63, .64, .63, 1.64], [9, .6, .61, .6, 1.65], [11, .53, .54, .52, 1.67], [12.1, .47, .47, .47, 1.68]],
  hidung: { dalam: 1, tebal: .025, kerucut: [-.5, .27, 1.0, '#3f4a50'] }, panel: [.45, 1.7, 5.9, 7.4, 9, 10.9],
  lain: [{ id: 'punuk', st: [[4.5, .25, .3, .3, 2.0, 2.2], [5.4, .22, .28, .3, 1.98, 2.2], [7.5, .18, .24, .3, 1.97, 2.2], [9.6, .13, .2, .3, 1.96], [11.2, .05, .12, .2, 1.98]] }],
  kanopi: { st: [[2.25, .05, 2.26], [2.6, .25, 2.5], [3.2, .34, 2.7], [3.9, .34, 2.7], [4.7, .24, 2.44]], depan: 2.95, buka: 'belakang', maks: .7, kursi: [[3.65]], era: 'layar' },
  sayap: { st: [[.55, 5.05, 5.1, 1.6, .24], [2.35, 7.82, 2.33, 1.56, .12], [4.0, 9.31, .84, 1.52, .05], [4.16, 9.5, .6, 1.52, .03]], gerakan: [2.45, 3.95, .36, 'aileron'], garis: [[.75, .82, 2.25, .66], [2.45, .1, 3.95, .16]], rusuk: [2.38], lampu: 0 },
  sirip: [{ st: [[2.15, 8.0, 4.1, 0, .22], [2.6, 9.2, 3.05, 0, .17], [4.11, 11.45, 1.4, 0, .07]], kemudi: [2.45, 3.8, .55], tudung: 3.92, warnaTudung: '#3f4a50' }, { id: 'perut', st: [[.72, 9.9, 1.3, 0, .05], [1.2, 9.2, 2.3, 0, .06]] }],
  ekor: { st: [[.5, 11.0, 1.55, 1.68, .1], [1.87, 12.85, .62, 1.68, .04]], sPoros: 12.1 },
  nosel: { s: 12.05, z: 1.68, R: .465, L: .3, R2: .43 },
  roda: { depan: [2.35, .25, .11, 1, 1.15], utama: [1.38, 6.9, .4, .2], sisi: -1 },
  pitot: [.2, 2.0, .4, 1.8],
  muatan: [['pl8', 3.1, { ts: .18 }], ['pl5', 2.05, { ts: .2 }], ['tangki', 0, { R: .3, L: 4.0, s: 5.3, ts: .12, sirip: 2, w: '#a7b2b7' }]],
  antena: [[6.4, .28]], antenab: [[4.6, .2]],
}, (K, J) => { DUA.forEach(([s, n]) => { K.add('meriam_perut' + n, silinder(.03, .7, s * .42, 4.4, 1.12, 'y', 10), HITAM); lonjong(K, 'rumah_meriam' + n, s * .4, [[4.7, .07, .07, .07, 1.14], [5.4, .11, .1, .1, 1.16], [6.4, .02, .02, .02, 1.2]], J.B.atas); }); lonjong(K, 'ruam_sirip', 0, [[11.8, .07, .08, .08, 2.55], [12.5, .11, .12, .12, 2.55], [13.0, .06, .07, .07, 2.55]], J.B.atas); });

/* Ciri: badan jarum sangat panjang, hidung radar runcing hitam, dua mulut udara kotak bersekat di sisi, sayap segitiga kecil di tengah belakang, dua pipa berdampingan, satu sirip tinggi, sirip perut melipat. P 21,59 (dengan pitot) × L 9,34 × T 5,41 */
jet('jet-pencegat-jarum-88', ['Pencegat jarum dua mesin', G4, 'J-8II (J-8F)', 1988, [9.34, 21.59, 5.41]], {
  cat: { atas: '#8c979c', bawah: '#a8b3b8', sirip: '#8c979c', radom: '#2f3438' }, panjang: 20.4, geser: .3, seg: 26, era: 'layar',
  badan: [[0, .012, .012, .012, 2.0], [.4, .14, .14, .14, 2.0], [1.6, .42, .42, .42, 2.02], [3.2, .6, .62, .62, 2.06], [5, .68, .74, .7, 2.12], [7.2, .74, .78, .72, 2.16, 2.2], [10, .86, .74, .72, 2.16, 2.5], [14, .98, .68, .68, 2.14, 2.7], [17.5, .98, .6, .6, 2.12, 2.9], [19.4, .92, .5, .5, 2.12, 3.2]],
  radom: 2.4, panel: [3.4, 8.6, 10.6, 12.6, 14.6, 16.6, 18.4], pitot: [0, 2.0, .04, 1.05],
  kanopi: { st: [[3.7, .06, 2.72], [4.2, .32, 3.02], [4.9, .41, 3.22], [5.7, .39, 3.2], [7.0, .2, 2.98]], depan: 4.6, kursi: [[5.4]], jeruji: [1.0], maks: .6 },
  lain: [{ id: 'punuk', st: [[6.4, .22, .24, .3, 2.76, 2.4], [8, .3, .22, .3, 2.76, 2.4], [12, .26, .2, .3, 2.7, 2.4], [16, .08, .12, .2, 2.66]], seg: 14 }],
  mulut: [{ x: .98, st: [[6.7, .3, .6, .62, 2.1, 5], [8.2, .36, .62, .64, 2.08, 5], [11, .34, .6, .62, 2.08, 3.6], [13.6, .14, .42, .46, 2.1, 3]], miring: [0, 10], geser: .08, tebal: .024, dalam: .9, sekat: [.72, 6.05, .9, 2.12, 1.25, .12] }],
  sayap: { st: [[.9, 9.3, 7.5, 1.98, .3], [4.45, 15.3, 1.45, 1.86, .06], [4.67, 15.75, .85, 1.85, .03]], gerakan: [2.6, 4.2, .42, 'aileron'], garis: [[1.15, .86, 2.5, .8], [2.9, .12, 4.3, .2]], rusuk: [2.55], pagar: [[3.55, .1, .55, .1]], lampu: 0 },
  sirip: [{ st: [[2.55, 13.6, 5.4, 0, .26], [3.05, 14.9, 4.1, 0, .2], [5.2, 17.9, 1.8, 0, .08], [5.41, 18.35, 1.15, 0, .04]], kemudi: [3.1, 4.8, .6], tudung: 5.12 }, { id: 'perut', st: [[1.05, 16.4, 1.5, 0, .05], [1.6, 15.6, 2.8, 0, .07]] }],
  ekor: { st: [[.95, 17.4, 2.4, 1.98, .15], [2.75, 19.35, 1.0, 1.94, .05], [2.95, 19.7, .55, 1.94, .03]], sPoros: 18.8 },
  nosel: { x: .47, s: 19.2, z: 2.12, R: .46, L: 1.05, R2: .38 },
  roda: { depan: [5.4, .29, .15, 1, 1.65], utama: [1.75, 11.9, .46, .24, 1], sisi: -1 },
  muatan: [['pl12', 1.95, { ts: .22 }], ['pl8', 3.15, { ts: .2 }], ['tangki', 0, { R: .34, L: 5.4, s: 8.2, ts: .14, w: '#a8b3b8', sirip: 1 }]],
  antena: [[8.8, .28]], antenab: [[5.6, .2]],
}, (K, J) => { K.add('meriam_perut', `${silinder(.03, .9, -.05, 6.5, 1.38, 'y', 10)} | add(${silinder(.03, .9, .05, 6.5, 1.38, 'y', 10)})`, HITAM); lonjong(K, 'rumah_meriam', 0, [[6.8, .14, .1, .12, 1.42], [7.8, .2, .12, .14, 1.44], [9.6, .03, .05, .05, 1.48]], J.B.bawah); });

/* ================= keluarga bangau China ================= */
const KANOPI_TANDEM = { st: [[3.4, .08, 3.26], [3.9, .35, 3.64], [4.7, .44, 3.92], [6.0, .45, 4.02], [7.2, .4, 3.92], [8.4, .22, 3.6]], depan: 4.35, kursi: [[5.1], [6.7, .08]], bingkai: [5.9], maks: .45 };
/** jet() yang menyetel resep bangau sebelum dibangun */
const ubah = (g) => (k, i, S, c) => { g(S); return jet(k, i, S, c); };
/** sikap dek kapal: roda depan ganda kekar, batang tarik katapel, kait pendarat */
const alatDek = (K, J, s0 = 6.3) => {
  K.add('kait_ekor', pipa([[0, 17.2, 2.32], [0, 20.2, 2.3], [0, 20.45, 2.16]], .05), J.B.kaki); K.add('kait_ujung', kotak(.18, .18, .1, 0, 20.5, 2.13, .02), HITAM);
  K.add('r_kakid_tarik', `${pipa([[0, s0 - .06, .52], [0, s0 - .62, .2]], .045)} | add(${kotak(.26, .1, .07, 0, s0 - .64, .18, .02)})`, HITAM); K.add('r_kakid_peredam', silinder(.085, .8, 0, s0, 1.35, 'z', 12), J.B.kaki);
};
const LAUT_SAYAP = { rusuk: [3.9], garis: [[2.3, .77, 3.8, .76], [4.1, .76, 6.4, .74], [3.98, .03, 4.0, .97]] }, SENGAT_LAUT = [[17.8, .42, .32, .32, 2.68], [20, .3, .28, .28, 2.7]];
const tanpaMeriam = S => { S.lubang_meriam = []; };

/* Ciri: satu kursi dengan sirip depan, sengat ekor pendek, sayap lipat, roda depan ganda berbatang tarik untuk katapel, abu terang polos, hidung tanpa pipa pitot. P 21,2 (tanpa pitot) × L 14,7 × T 5,92 */
flanker(jet, 'jet-bangau-laut-katapel-21', ['Jet tempur kapal induk berkatapel', G45, 'J-15T (panjang tanpa pipa pitot)', 2021, [14.7, 20.6, 5.92]], {
  cat: { atas: '#a3adb1', bawah: '#b7bfc1', sirip: '#a3adb1', radom: '#7f898e' }, kamo: null, era: 'lebar', kanard: 1, perut: 0, pitot: null, xp: .24, panjang: 20.5, sengat: SENGAT_LAUT, zs: 5.92, sayap: LAUT_SAYAP, roda: { depan: [6.3, .34, .17, 2, 2.1], utama: [2.15, 12.0, .55, .36, 1, 2.2] },
  muatan: [['pl15', 0, { badan: 1, s: 8.4, z: 2.0, ts: .4 }], ['yj83', 3.3, { ts: .28 }], ['pl15', 4.6, { ts: .24 }], ['pl10', 5.6, { ts: .22 }], ['pl10', 6.98, { ujung: 1 }]],
}, (K, J) => alatDek(K, J));

/* Ciri: dua kursi, sirip depan, tabung pengacau gemuk di kedua ujung sayap, tanpa pencari panas dan tanpa meriam, bisul antena di sisi hidung dan punggung, pod pengacau besar di bawah sayap. */
flanker(ubah(tanpaMeriam), 'jet-bangau-laut-pengacau-24', ['Jet pengacau radar kapal induk', G45, 'J-15D (J-15DT, panjang tanpa pipa pitot)', 2024, [15.2, 20.6, 6.0]], {
  cat: { atas: '#99a4a9', bawah: '#b3bbbe', sirip: '#99a4a9', radom: '#6f797f' }, kamo: null, era: 'lebar', kanopi: KANOPI_TANDEM, kanard: 1, perut: 0, pitot: null, pencari: 0, panjang: 20.5, sengat: SENGAT_LAUT, zs: 6.0, sayap: LAUT_SAYAP, roda: { depan: [6.3, .34, .17, 2, 2.1], utama: [2.15, 12.0, .55, .36, 1, 2.2] },
  muatan: [['khibiny', 6.98, { ujung: 1, R: .21, L: 4.6, w: '#8b969b', hw: '#6f797f' }], ['ecm', 3.3, { ts: .3, R: .27, L: 4.6, w: '#a9b3b6', hw: '#6f797f' }], ['kh31', 4.7, { ts: .24 }], ['ecm', 0, { badan: 1, s: 8.2, z: 1.86, ts: .36, R: .27, L: 5.0, w: '#a9b3b6', hw: '#6f797f' }]],
}, (K, J) => { alatDek(K, J); antenaPengacau(K, J); });

/** rumah antena pengacau: pipi hidung, bisul punggung, papan di sisi mulut udara, ujung sirip */
function antenaPengacau(K, J) {
  const g = CAT('#6f797f', .6); pelatAntena(K, 'antena_pipi', [.585, 3.0, 2.56], [1.1, .34], 0, g); pelatAntena(K, 'antena_mulut', [1.765, 10.6, 2.0], [1.7, .62], 0, g);
  lonjong(K, 'bisul_punggung', 0, [[9.2, .06, .05, .1, 3.4], [9.9, .3, .2, .2, 3.38, 2.6], [11.2, .3, .2, .2, 3.32, 2.6], [12.2, .06, .05, .1, 3.2]], g);
  DUA.forEach(([a, n]) => lonjong(K, 'ujung_sirip' + n, a * 1.95, [[17.7, .02, .02, .02, 5.7], [18.1, .09, .1, .1, 5.7], [19.4, .09, .1, .1, 5.7], [19.9, .02, .02, .02, 5.7]], J.B.radom));
}
/* Ciri: badan bangau dua kursi versi darat tanpa sirip depan, hidung radar pendek gelap, tabung pengacau di ujung sayap, empat pod pengacau (dua sayap, dua terowongan), tanpa pencari panas dan meriam, roda darat. */
flanker(ubah(tanpaMeriam), 'jet-bangau-pengacau-21', ['Jet pengacau radar bertabung ujung sayap', G45, 'J-16D', 2021, [15.2, 21.94, 6.36]], {
  cat: { atas: '#6d777d', bawah: '#8b969b', sirip: '#6d777d', radom: '#4a5358' }, kamo: null, era: 'lebar', kanopi: KANOPI_TANDEM, zs: 6.36, pencari: 0, pitot: null, radom: 1.7, roda: { depan: [6.3, .31, .15, 2, 2.1] },
  muatan: [['khibiny', 6.98, { ujung: 1, R: .22, L: 4.8, w: '#7d888d', hw: '#4a5358' }], ['ecm', 3.4, { ts: .3, R: .28, L: 5.0, w: '#929da2', hw: '#4a5358' }], ['ecm', 1.16, { badan: 1, s: 9.6, ts: .14, R: .24, L: 4.2, w: '#929da2', hw: '#4a5358' }], ['pl15', 0, { badan: 1, s: 8.8, z: 2.0, ts: .4 }], ['kh31', 4.9, { ts: .24 }]],
}, antenaPengacau);

/* ================= jet siluman ================= */
const SIL = { atas: '#727b80', bawah: '#7d868b', sirip: '#727b80', radom: '#666f74', tepi: '#8b9398', kilap: [.5, .22], bingkai: '#646c71' };
const siluman = (kunci, info, S, ciri) => jet(kunci, info, { era: 'lebar', tongkat: 'kanan', halus: 26, sudut: 3, n: 3, belah: 0, meriam: [], cat: { ...SIL, ...(S.warnai || {}) }, ...S }, ciri);
const segi = (s, [zp, a, za, b, zb, c, zc, d, zd, e, ze]) => [s, [[0, zp], [a, za], [b, zb], [c, zc], [d, zd], [e, ze], [0, ze]]];
const lancip = (s, z) => segi(s, [z + .012, .004, z + .011, .008, z + .008, .012, z, .008, z - .008, .004, z - .011]);
const bd = (s, w, z, ha, hb, { a = .3, b = .66, kb = .52, d = .72, kd = .74, e = .36 } = {}) => segi(s, [z + ha, a * w, z + ha * .94, b * w, z + ha * kb, w, z, d * w, z - hb * kd, e * w, z - hb]);
const mp = (s, xd, xl, za, zs, zb) => { const w = xl - xd; return [s, [[xl, zs], [xl - .24 * w, za - .06], [xl - .6 * w, za], [xd, zs], [xd + .04, zb + .3 * (zs - zb)], [xl - .6 * w, zb], [xl - .22 * w, zb + .1]]]; };
const benjol = (K, J, x, s, z, a, b, c) => DUA.forEach(([k, n]) => K.add('benjol' + n, bola(a, b, c, k * x, s, z), J.B.atas));
const mulutS = (st, o = {}) => ({ penuh: true, sudut: 3, st, miring: [-14, 22], geser: .3, tebal: .03, dalam: 1.0, n: 1, dua: 1, ...o });

/* Ciri: badan panah berkanard seperti kakaknya, tetapi dua kursi di bawah satu kanopi emas panjang dan punggung lebih gemuk di belakangnya. Jet siluman dua awak pertama di dunia. P 21,2 × L 13,01 × T 4,69 */
siluman('jet-siluman-naga-tandem-21', ['Jet siluman berkanard dua awak', G5, 'J-20S', 2021, [13.01, 21.2, 4.69]], {
  warnai: { atas: '#5f696e', bawah: '#747e85', sirip: '#5f696e', radom: '#555e63' }, panjang: 20.9,
  badan: [lancip(0, 2.1), bd(.4, .27, 2.1, .16, .17), bd(2, .56, 2.14, .37, .4), bd(4, .79, 2.18, .55, .58), bd(6.2, 1.02, 2.2, .8, .66), bd(8.6, 1.58, 2.2, .98, .84, { a: .22, b: .64 }), bd(12.4, 1.66, 2.18, .74, .84, { a: .24, b: .68 }), bd(16.4, 1.46, 2.15, .5, .7, { a: .26, b: .74 }), bd(19.4, 1.12, 2.12, .3, .4)],
  radom: 2.1, panel: [3.0, 9.8, 11.8, 14, 16.4], pitot: [0, 2.1, .03, .3],
  kanopi: { st: [[3.2, .08, 2.6], [3.8, .37, 3.0], [4.6, .48, 3.32], [5.6, .49, 3.46], [6.8, .47, 3.52], [7.8, .38, 3.38], [8.7, .2, 3.18]], depan: 3.2, kaca: '#c9a96a', buka: 'depan', maks: .6, kursi: [[5.1], [6.75, .08]], bingkai: [5.95] },
  mulut: [mulutS([mp(6.2, .82, 1.6, 2.52, 2.2, 1.42), mp(7.8, .74, 1.66, 2.6, 2.2, 1.36), mp(9.6, .6, 1.68, 2.56, 2.19, 1.34)])],
  kanard: { st: [[1.52, 7.1, 2.7, 2.42, .14], [3.35, 9.15, 1.4, 2.62, .05], [3.62, 9.55, .75, 2.65, .02]], sPoros: 8.7, tepi: .14 },
  sayap: { st: [[1.45, 9.7, 8.4, 2.14, .34], [6.05, 15.2, 2.2, 2.06, .08], [6.505, 16.0, .9, 2.05, .03]], tepi: .2, gerakan: [2.0, 5.5, .75, 'elev'], garis: [], rusuk: [3.9] },
  sirip: [{ x: 1.42, utuh: 1, st: [[2.44, 16.0, 3.2, 0, .18], [4.4, 18.1, 1.7, .72, .06], [4.69, 18.5, 1.0, .82, .03]] }, { id: 'perut', x: 1.5, warna: 'bawah', st: [[.98, 17.6, 1.1, .36, .04], [1.75, 16.9, 2.4, 0, .06]] }],
  nosel: { x: .6, s: 19.1, z: 2.12, R: .52, L: 1.6, R2: .41, gerigi: .14 },
  roda: { depan: [5.4, .31, .16, 2, 1.7], utama: [1.7, 12.6, .5, .3, 1, 1.8] },
}, (K, J) => { benjol(K, J, .86, 6.5, 2.05, .2, .85, .42); K.add('bidik_perut', bola(.16, .28, .12, 0, 2.6, 1.72, 12), KACA_GELAP); });

/* Ciri: TANPA sirip tegak dan ekor datar; sayap lambda (tepi belakang patah: dalam menyerong maju, luar sejajar tepi depan); potongan ujung sayap BERPUTAR sebagai kemudi (r_ujungl/r);
   dua pipa pipih, badan ramping satu kursi, dua mulut udara tanpa sekat, roda depan ganda. Ukuran perkiraan dari foto: P ±22 × L ±19 */
siluman('jet-lambda-tanpa-ekor-24', ['Purwarupa jet tanpa ekor ujung sayap berputar', G5, 'J-50 / J-XDS (ukuran perkiraan foto)', 2024, [19, 22, 3.6]], {
  warnai: { atas: '#667075', bawah: '#7a8489', radom: '#5a6368', tepi: '#828b90' }, panjang: 21.8,
  badan: [lancip(0, 2.2), bd(.4, .28, 2.2, .15, .16), bd(2, .62, 2.24, .36, .38), bd(4.2, .92, 2.28, .56, .55), bd(6.4, 1.3, 2.3, .78, .66, { a: .26, b: .6 }), bd(9, 1.8, 2.3, .82, .8, { a: .26, b: .62 }), bd(13, 1.9, 2.28, .72, .82, { a: .28, b: .66 }), bd(16.6, 1.7, 2.26, .52, .66, { a: .34, b: .74 }), bd(19.6, 1.4, 2.24, .3, .36, { a: .5, b: .82 })],
  radom: 2.2, panel: [3.2, 9.8, 12, 14.4, 16.8], pitot: [0, 2.2, .035, .5],
  kanopi: { st: [[3.4, .08, 2.74], [4.0, .38, 3.14], [4.9, .49, 3.45], [5.9, .47, 3.5], [7.4, .26, 3.18]], depan: 3.4, buka: 'depan', maks: .65, kaca: '#b9ab86', kursi: [[5.5]] },
  mulut: [mulutS([mp(6.6, .98, 1.82, 2.5, 2.2, 1.44), mp(8.4, .9, 1.92, 2.56, 2.22, 1.38), mp(10.6, .75, 1.96, 2.5, 2.24, 1.42)], { miring: [-16, 22] })],
  sayap: { st: [[1.4, 7.0, 13.6, 2.3, .3], [2.6, 9.0, 10.4, 2.29, .46], [5.6, 13.6, 3.7, 2.25, .22], [7.9, 16.5, 2.65, 2.22, .13], [7.96, 16.58, 2.62, 2.22, .12]], tepi: .22, tepiDari: 1.7, gerakan: [2.8, 5.5, .8, 'elev'], garis: [[5.7, .74, 7.8, .74], [1.8, .24, 3.4, .22]], rusuk: [5.6, 4.0], lampu: 0 },
  sayap2: { utuh: 1, part: 'ujung', maks: .6, st: [[8.02, 16.65, 2.6, 2.22, .12], [9.1, 18.0, 1.5, 2.2, .06], [9.5, 18.6, .6, 2.19, .03]], sPoros: 17.95, tepi: .16, garis: [] },
  nosel: [{ x: .72, s: 19.3, z: 2.22, kotak: [.56, .27, .2], L: 1.5 }],
  roda: { depan: [5.2, .33, .18, 2, 1.8], utama: [2.0, 12.2, .55, .34, 1, 1.9], pintud: 1.4 },
}, (K, J) => {
  benjol(K, J, 1.0, 7.0, 2.06, .2, .9, .4); K.add('bidik_perut', bola(.16, .28, .12, 0, 2.7, 1.86, 12), KACA_GELAP);
  DUA.forEach(([s, n]) => { K.add('r_ujung' + n + '_lampu', bola(.035, .09, .03, s * 9.48, 18.75, 2.19, 6), s > 0 ? LAMPU_MERAH : M('skyglass', hex('#2c9a57'), .3)); K.add('poros_ujung' + n, bola(.05, .55, .13, s * 8.0, 17.95, 2.22, 12), J.B.logam); });
  K.add('ekor_berang', `extrude2d(${pts2([[-1.4, 19.3], [1.4, 19.3], [1.3, 20.6], [.72, 20.75], [0, 21.75], [-.72, 20.75], [-1.3, 20.6]])}, z0=1.9, z1=1.96)`, J.B.bawah);
});

/* ================= jet serang ================= */
/* Ciri: dua awak tandem, SAYAP TINGGI menyapu bergigi di tepi depan, dua mesin, mulut udara di sisi di bawah sayap, satu sirip besar, dua sirip perut, empat rudal antikapal putih. P 22,32 (dengan pitot) × L 12,7 × T 6,22 */
jet('jet-pengebom-tempur-04', ['Pengebom tempur sayap tinggi dua awak', GS, 'JH-7A', 2004, [12.7, 22.32, 6.22]], {
  cat: { atas: '#7d8b91', bawah: '#a5b1b6', sirip: '#7d8b91', radom: '#33393d' }, panjang: 21.0, geser: .4, seg: 26, era: 'layar',
  badan: [[0, .012, .012, .012, 2.1], [.35, .15, .15, .15, 2.1], [1.6, .46, .46, .46, 2.13], [3.2, .63, .66, .68, 2.2], [5.4, .7, .84, .78, 2.28], [8, .8, .9, .78, 2.34, 2.4], [11, .98, .86, .74, 2.38, 2.8], [15, 1.04, .74, .7, 2.36, 2.8], [18.6, 1.0, .58, .6, 2.32, 3], [19.8, .94, .5, .52, 2.32, 3.2]],
  radom: 2.0, panel: [3.1, 9.6, 11.6, 13.6, 15.6, 17.6], pitot: [0, 2.1, .04, 1.25],
  kanopi: [{ st: [[3.5, .07, 2.86], [4.0, .34, 3.2], [4.7, .43, 3.46], [5.5, .43, 3.54]], depan: 4.35, kursi: [[5.05]], maks: .6 }, { st: [[5.56, .43, 3.55], [6.2, .43, 3.62], [7.0, .4, 3.56], [8.2, .2, 3.28]], depan: 5.56, kursi: [[6.7, .06]], maks: .6, hud: 0 }],
  mulut: [{ x: 1.12, st: [[7.4, .36, .62, .6, 2.14, 4], [9, .4, .64, .62, 2.12, 4], [12, .4, .6, .62, 2.12, 3.2], [15.2, .2, .4, .5, 2.16, 2.6]], miring: [0, 12], geser: .1, tebal: .026, dalam: .9, sekat: [.82, 6.95, .7, 2.14, 1.2, .1] }],
  sayap: { st: [[.6, 8.6, 6.1, 3.0, .32], [3.75, 11.7, 4.1, 2.88, .2], [3.77, 11.36, 4.44, 2.88, .2], [6.0, 14.15, 2.45, 2.76, .08], [6.3, 14.7, 1.7, 2.75, .04]], gerakan: [3.9, 5.8, .5, 'aileron'], garis: [[1.4, .8, 3.7, .78], [1.4, .1, 3.7, .1], [3.9, .1, 6.0, .12]], rusuk: [3.72], lampu: 0 },
  sirip: [{ st: [[2.95, 13.4, 6.3, 0, .3], [3.6, 15.0, 4.7, 0, .24], [5.95, 18.05, 2.1, 0, .1], [6.22, 18.5, 1.35, 0, .04]], kemudi: [3.6, 5.5, .7], tudung: 5.85 }, { id: 'perut', x: .72, warna: 'bawah', st: [[1.15, 16.8, 1.2, .34, .04], [1.85, 16.0, 2.6, 0, .06]] }],
  ekor: { st: [[.98, 17.2, 2.9, 2.2, .18], [3.4, 19.4, 1.35, 2.08, .06], [3.65, 19.8, .75, 2.07, .03]], sPoros: 18.9 },
  nosel: { x: .5, s: 19.6, z: 2.32, R: .48, L: 1.1, R2: .4 },
  roda: { depan: [5.6, .31, .15, 2, 1.7], utama: [1.62, 11.4, .46, .24, 2, 1.95], miring: .75, pintu: 1.1 },
  muatan: [['yj83', 3.15, { ts: .34 }], ['yj83', 4.75, { ts: .3 }], ['pl5', 6.28, { ujung: 1 }], ['tangki', 0, { R: .38, L: 5.4, s: 8.6, ts: .16, w: '#a5b1b6', sirip: 1 }]],
  antena: [[8.9, .3]], antenab: [[6.4, .2]],
});

/* Ciri: turunan jet hidung bolong yang diberi hidung runcing, mulut udara pindah ke sisi kokpit, badan menyempit di pinggang, sayap tersapu tajam 52° berpagar tinggi, bom di perut dan sayap, dua pipa rapat. P 15,65 (dengan pitot) × L 9,68 × T 4,33 */
jet('jet-serang-hidung-runcing-69', ['Jet serang hidung runcing', GS, 'Q-5 (Q-5D)', 1969, [9.68, 15.65, 4.33]], {
  cat: { atas: '#6c7863', bawah: '#aeb8b8', sirip: '#6c7863', radom: '#6c7863', garis: '#454d40', kilap: [.7, .08] }, kamo: { warna: ['#8b8767', '#4f5d4c'], n: [5, 4], r: [1.5, 1.2], lebar: 4.8, benih: 52 }, panjang: 14.7, geser: .3,
  badan: [[0, .012, .012, .012, 1.66], [.3, .12, .12, .12, 1.66], [1.3, .34, .35, .35, 1.68], [2.6, .5, .54, .54, 1.72], [4.2, .56, .66, .6, 1.78], [6.2, .62, .68, .6, 1.8, 2.2], [8.4, .7, .62, .58, 1.8, 2.4], [11, .86, .56, .54, 1.78, 2.7], [13.4, .82, .46, .46, 1.8, 2.9]],
  ruas: [[.5, 'gelap'], [13.4, 'atas']], panel: [1.0, 1.9, 7, 8.4, 10, 11.8], pitot: [0, 1.66, .04, .95],
  kanopi: { st: [[2.7, .06, 2.32], [3.1, .3, 2.62], [3.65, .38, 2.82], [4.35, .36, 2.82], [5.5, .22, 2.56]], depan: 3.4, kursi: [[4.1]], jeruji: [1.0], maks: .6 },
  lain: [{ id: 'punuk', st: [[4.9, .22, .28, .3, 2.24, 2.3], [6.4, .26, .3, .3, 2.24, 2.3], [9, .2, .24, .3, 2.18, 2.3], [11.4, .05, .1, .2, 2.16]], seg: 14 }],
  mulut: [{ x: .76, st: [[4.5, .27, .42, .42, 1.72, 2.3], [5.6, .33, .46, .46, 1.72, 2.3], [7.6, .28, .42, .44, 1.74, 2.3], [9.6, .1, .26, .3, 1.76]], miring: [0, 14], geser: .08, tebal: .022, dalam: .7 }],
  sayap: { st: [[.62, 5.9, 4.6, 1.72, .3], [4.55, 10.95, 2.0, 1.56, .1], [4.84, 11.45, 1.2, 1.55, .04]], gerakan: [2.9, 4.5, .45, 'aileron'], pagar: [[2.75, .04, 1, .24]], garis: [[1.1, .8, 2.65, .78], [.95, .1, 4.4, .12]], rusuk: [], lampu: 0 },
  sirip: [{ st: [[2.25, 8.9, 4.4, 0, .25], [2.7, 10.1, 3.35, 0, .2], [4.12, 12.3, 1.65, 0, .09], [4.33, 12.75, 1.0, 0, .04]], kemudi: [2.68, 3.95, .5] }, { id: 'perut', st: [[1.0, 11.6, 1.2, 0, .04], [1.34, 11.0, 2.0, 0, .05]] }],
  ekor: { st: [[.78, 11.75, 1.9, 1.86, .13], [2.6, 13.85, .85, 1.86, .05], [2.78, 14.1, .45, 1.86, .03]], sPoros: 13.2 },
  nosel: [{ x: .41, s: 13.2, z: 1.8, R: .4, L: .6, R2: .35, kelopak: 12 }],
  roda: { depan: [2.75, .27, .14, 1, 1.35], utama: [2.15, 7.9, .4, .2], sisi: -1 },
  muatan: [['fab250', 0.5, { badan: 1, s: 6.0, ts: .1 }], ['fab250', 0.5, { badan: 1, s: 8.3, ts: .1 }], ['fab250', 2.0, { ts: .18 }], ['tangki', 3.05, { R: .27, L: 3.7, w: '#aeb8b8', ts: .18, sirip: 1 }], ['pl5', 4.0, { ts: .14 }]],
  antena: [[6.8, .26]],
}, (K, J) => DUA.forEach(([s, n]) => { K.add('meriam_pangkal' + n, silinder(.03, 1.3, s * 1.18, 6.1, 1.7, 'y', 10), HITAM); lonjong(K, 'selongsong' + n, s * 1.16, [[6.3, .05, .05, .05, 1.7], [7.0, .08, .1, .1, 1.7], [8.0, .02, .02, .02, 1.7]], J.B.atas); }));

/* ================= jet latih ================= */
/* Ciri: jet latih mungil: hidung bulat pendek, satu kanopi panjang untuk dua kursi berundak, mulut udara kecil di atas pangkal sayap, sayap lurus meruncing rendah, ekor datar di pangkal sirip. P 11,6 × L 9,63 × T 4,21 */
jet('jet-latih-ringan-94', ['Jet latih ringan dua kursi', GL, 'JL-8 / K-8 Karakorum', 1994, [9.63, 11.6, 4.21]], {
  cat: { atas: '#c9ccc6', bawah: '#c9ccc6', sirip: '#c9ccc6', tepi: '#b4452f', radom: '#b4452f', garis: '#8b8f8a', kilap: [.5, .1] }, panjang: 11.3,
  badan: [[0, .03, .03, .03, 1.5], [.2, .17, .17, .17, 1.5], [.9, .35, .36, .36, 1.52], [2.2, .46, .54, .5, 1.58], [4.0, .5, .64, .54, 1.62], [6.0, .54, .6, .52, 1.66, 2.2], [8.0, .45, .5, .44, 1.74], [10, .32, .35, .32, 1.86], [10.7, .28, .3, .28, 1.9]],
  radom: .42, panel: [1.0, 1.7, 6.2, 7.4, 8.6, 9.8], pitot: [0, 1.5, .03, .4],
  kanopi: { st: [[1.55, .07, 2.08], [1.95, .3, 2.44], [2.6, .39, 2.68], [3.7, .4, 2.8], [4.7, .33, 2.72], [5.6, .17, 2.44]], depan: 2.3, buka: 'samping', kursi: [[2.95], [4.2, .16]], bingkai: [3.55], jeruji: [1.0] },
  mulut: [{ x: .56, st: [[4.75, .2, .3, .32, 1.8, 2.3], [5.6, .25, .34, .36, 1.78, 2.3], [7.2, .18, .28, .3, 1.76], [8.4, .04, .1, .1, 1.78]], miring: [0, 14], geser: .06, tebal: .018, dalam: .5 }],
  sayap: { st: [[.35, 4.7, 2.45, 1.24, .3], [4.6, 5.35, 1.25, 1.42, .13], [4.815, 5.55, .85, 1.43, .06]], tepi: .1, gerakan: [2.9, 4.5, .3, 'aileron'], garis: [[.8, .74, 2.75, .74]], lampu: 0 },
  sirip: [{ st: [[2.05, 7.9, 3.0, 0, .2], [2.45, 8.95, 2.1, 0, .16], [3.98, 10.1, 1.2, 0, .08], [4.21, 10.35, .8, 0, .04]], kemudi: [2.45, 3.85, .42], tudung: 3.92, warnaTudung: '#b4452f' }],
  ekor: { st: [[.2, 9.35, 1.35, 2.18, .12], [2.0, 9.85, .8, 2.18, .06], [2.15, 10.0, .55, 2.18, .03]], gerakan: [.32, 1.95, .34, 'elev'] },
  nosel: { s: 10.6, z: 1.9, R: .28, L: .42, R2: .24, kelopak: 0, warna: 'logam' },
  roda: { depan: [1.75, .22, .13, 1, 1.15], utama: [1.3, 5.75, .31, .17, 1], sisi: -1 },
  muatan: [['tangki', 1.95, { R: .2, L: 2.4, ts: .14, w: '#c9ccc6' }], ['lau', 2.95, { ts: .14 }], ['meriam', 0, { badan: 1, R: .16, L: 2.5, s: 3.9, ts: .04, w: '#c9ccc6' }]],
  antena: [[6.4, .24]],
}, (K, J) => DUA.forEach(([s, n]) => K.add('pita' + n, J.bd.pelat(...(s > 0 ? [.03, .09] : [.91, .97]), 1.2, 9.6), CAT('#b4452f', .5, .1))));

/* Ciri: hidung radar baru dan mulut udara di sisi menempel pada badan belakang jet segitiga lama: sayap segitiga patah, sirip menyapu, ekor datar utuh, dua kursi berundak, punggung gemuk. P 14,56 × L 8,32 × T 4,11 */
jet('jet-latih-segitiga-11', ['Jet latih supersonik sayap segitiga', GL, 'JL-9 / FTC-2000', 2011, [8.32, 14.56, 4.11]], {
  cat: { atas: '#d0d3cd', bawah: '#d0d3cd', sirip: '#d0d3cd', tepi: '#3f6d93', radom: '#3a4045', garis: '#8e938f', kilap: [.5, .1] }, era: 'layar', panjang: 14.1,
  badan: [[0, .012, .012, .012, 1.68], [.25, .11, .11, .11, 1.68], [1.2, .35, .35, .35, 1.7], [2.6, .5, .54, .52, 1.76], [4.4, .56, .74, .58, 1.82], [6.4, .62, .78, .6, 1.84, 2.2], [8.6, .62, .66, .6, 1.82, 2.2], [11, .56, .56, .56, 1.8], [13.3, .47, .47, .47, 1.8]],
  radom: 1.3, panel: [1.9, 7.4, 8.8, 10.2, 11.8], pitot: [0, 1.68, .03, .45],
  kanopi: { st: [[2.0, .07, 2.24], [2.45, .32, 2.6], [3.1, .41, 2.86], [4.3, .42, 3.0], [5.4, .34, 2.92], [6.5, .18, 2.64]], depan: 2.75, buka: 'samping', kursi: [[3.4], [4.75, .16]], bingkai: [4.05] },
  mulut: [{ x: .72, st: [[5.1, .27, .4, .4, 1.78, 2.4], [6.2, .33, .43, .43, 1.77, 2.4], [8.2, .26, .38, .4, 1.77, 2.3], [10.0, .06, .16, .2, 1.8]], miring: [0, 16], geser: .1, tebal: .022, dalam: .7 }],
  sayap: { st: [[.55, 6.2, 5.3, 1.68, .24], [2.35, 9.0, 2.5, 1.63, .13], [4.0, 10.6, .9, 1.59, .05], [4.16, 10.85, .62, 1.58, .03]], tepi: .12, gerakan: [2.45, 3.95, .36, 'aileron'], garis: [[.85, .82, 2.25, .66]], rusuk: [2.38], lampu: 0 },
  sirip: [{ st: [[2.2, 9.4, 4.0, 0, .22], [2.65, 10.6, 2.95, 0, .17], [3.9, 12.45, 1.45, 0, .08], [4.11, 12.9, .85, 0, .04]], kemudi: [2.5, 3.75, .48], tudung: 3.84, warnaTudung: '#3f6d93' }, { id: 'perut', st: [[.88, 11.2, 1.3, 0, .05], [1.35, 10.6, 2.2, 0, .06]] }],
  ekor: { st: [[.5, 12.1, 1.6, 1.8, .1], [1.95, 13.6, .7, 1.8, .04]], sPoros: 13.2, tepi: .1 },
  nosel: { s: 13.2, z: 1.8, R: .46, L: .7, R2: .4 },
  roda: { depan: [3.0, .24, .13, 1, 1.35], utama: [1.45, 8.0, .38, .19], sisi: -1 },
  muatan: [['pl5', 3.05, { ts: .16 }], ['ub32', 2.0, { ts: .16, R: .2, L: 1.7 }], ['tangki', 0, { R: .29, L: 3.8, s: 6.2, ts: .1, w: '#d0d3cd', sirip: 1 }]],
  antena: [[7.6, .26]],
}, (K, J) => { benjol(K, J, .6, 5.3, 1.8, .13, .65, .32); DUA.forEach(([s, n]) => K.add('pita' + n, J.bd.pelat(...(s > 0 ? [.02, .07] : [.93, .98]), 1.45, 5.0), CAT('#3f6d93', .5, .1))); });

/* Ciri: badan mungil dua mesin dengan bilah pangkal sayap lebar, mulut udara di bawah bilah itu, sayap berujung potong, sirip tunggal tinggi, ekor datar jauh di belakang, dua kursi berundak tajam. P 12,27 × L 9,48 × T 4,81 */
jet('jet-latih-bilah-pangkal-13', ['Jet latih lanjut dua mesin', GL, 'JL-10 / L-15 Falcon', 2013, [9.48, 12.27, 4.81]], {
  cat: { atas: '#d2d4ce', bawah: '#b7bfc1', sirip: '#d2d4ce', tepi: '#b4452f', radom: '#8f989c', garis: '#8b8f8a', kilap: [.5, .1] }, era: 'lebar', panjang: 12.0,
  badan: [[0, .012, .012, .012, 1.72], [.2, .11, .11, .11, 1.72], [.9, .33, .33, .33, 1.76], [2.1, .46, .52, .48, 1.84], [3.8, .54, .74, .56, 1.92], [5.6, .74, .72, .56, 1.96, 2.3], [7.8, .86, .58, .54, 1.96, 2.6], [9.8, .84, .48, .48, 1.94, 2.9], [11.0, .78, .42, .42, 1.94, 3.1]],
  radom: 1.0, panel: [1.5, 6.4, 7.6, 8.8, 10], pitot: [0, 1.72, .03, .3],
  kanopi: { st: [[1.6, .07, 2.24], [2.0, .32, 2.6], [2.65, .41, 2.88], [3.7, .42, 3.08], [4.7, .36, 3.04], [5.7, .18, 2.74]], depan: 2.25, buka: 'samping', kursi: [[2.95], [4.2, .18]], bingkai: [3.55], jeruji: [1.0] },
  mulut: [{ x: .86, st: [[4.5, .32, .34, .38, 1.62, 3], [5.6, .37, .38, .42, 1.62, 3], [7.8, .36, .36, .42, 1.72, 2.6], [9.6, .22, .24, .3, 1.84, 2.6]], miring: [14, 10], geser: .12, tebal: .022, dalam: .7, sekat: [.62, 4.25, .42, 1.66, .6] }],
  sayap: { st: [[.45, 3.2, 6.4, 2.12, .12], [.85, 4.1, 5.4, 2.12, .15], [1.25, 5.5, 3.7, 2.11, .22], [1.45, 5.75, 3.4, 2.1, .22], [4.4, 7.55, 1.5, 2.0, .07], [4.74, 7.8, 1.1, 1.99, .04]], tepi: .12, tepiDari: 1.3, gerakan: [1.6, 3.2, .5, 'flaperon'], garis: [[3.3, .76, 4.4, .74]], rusuk: [3.25], lampu: 0 },
  ekor: { st: [[.78, 9.5, 1.9, 1.94, .12], [2.75, 10.95, .95, 1.88, .05], [2.95, 11.15, .6, 1.87, .03]], sPoros: 10.7, tepi: .1 },
  sirip: [{ st: [[2.42, 7.6, 3.7, 0, .24], [2.85, 8.6, 2.75, 0, .19], [4.55, 10.35, 1.4, 0, .09], [4.81, 10.7, .85, 0, .04]], kemudi: [2.85, 4.35, .46], tudung: 4.42, warnaTudung: '#b4452f' }],
  nosel: { x: .4, s: 10.85, z: 1.94, R: .37, L: .85, R2: .3 },
  roda: { depan: [2.7, .24, .13, 2, 1.4], utama: [1.3, 6.7, .33, .19, 1, 1.45], miring: .55 },
  muatan: [['pl5', 4.62, { ujung: 1 }], ['lau', 3.3, { ts: .18 }], ['tangki', 2.25, { R: .25, L: 3.2, ts: .2, w: '#b7bfc1' }]],
  antena: [[6.8, .24]],
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-jet-4.mjs', ASET);
