// Kit alutsista gelombang 2: jet buatan Amerika Serikat yang belum ada di -10. Mesin keluarganya di kit-alut-jet.mjs (baca kepalanya untuk arti data).
// Pakai: node tools/forma/kit-alut-jet-20.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci>
import { jet as buat, tulis, kotak, silinder, pipa, bola, HITAM, KROM, CAT, DUA } from './kit-alut-jet.mjs';
import { SPEK } from './kit-alut-jet-2.mjs';
import { G1, G2, GS, GL, G45, PERAK, moncong, kait } from './kit-alut-jet-10.mjs';
export const DATA = {};
/** jet() untuk satu berkas; lampu ekor dimatikan kalau badan berakhir sebelum ujung pesawat (kalau tidak, lampunya melayang) */
export const pabrik = (DATA, ASET) => (k, i, S, c) => buat(k, i, S.lampuekor === undefined && S.badan.at(-1)[0] < (S.panjang || 0) * .985 - .1 ? { ...S, lampuekor: 0 } : S, c, DATA, ASET);
const ASET = {}, jet = pabrik(DATA, ASET);
/** salinan resep jet lama yang bentuk dasarnya sama; dikembalikan [S, ciri] untuk diubah */
export const salin = k => [structuredClone(SPEK[k][0]), SPEK[k][1]];
const BIRU_LAUT = { atas: '#34435a', bawah: '#34435a', sirip: '#34435a', garis: '#222d3d', kilap: [.45, .2] }, ABU_PUTIH = { atas: '#97a0a3', bawah: '#dcdcd6', sirip: '#97a0a3', garis: '#5d656b' };

/* ================= perintis dan Perang Korea ================= */
/* Ciri: hidung bolong lonjong bersekat seperti kakaknya, tetapi sayap dan ekor TERSAPU 40°, kanopi menyatu dengan punggung panjang sampai sirip, dua tangki besar di pangkal sayap, loreng hijau. P 13,23 × L 10,25 × T 4,39 */
jet('jet-serang-sapu-kilat-54', ['Jet serang sayap sapu berpunggung', G1, 'F-84F Thunderstreak', 1954, [10.25, 13.23, 4.39]], {
  cat: { atas: '#7d8061', bawah: '#a9aeac', sirip: '#7d8061', kilap: [.68, .1], garis: '#4d5040' }, kamo: { warna: ['#5b6448', '#7a6448'], n: [5, 4], r: [1.5, 1.2], lebar: 5, benih: 84 }, panjang: 13.1,
  badan: [[0, .42, .34, .36, 1.72], [.35, .53, .45, .45, 1.72], [1.5, .64, .6, .58, 1.73], [3.2, .7, .74, .68, 1.75], [5.6, .72, .78, .7, 1.77], [8, .68, .72, .64, 1.8], [10.4, .54, .56, .5, 1.86], [12.3, .4, .42, .4, 1.92], [12.8, .37, .38, .38, 1.93]],
  hidung: { tebal: .035, sekat: .08 }, panel: [.4, 1.5, 2.6, 7, 8.4, 9.8, 11.4],
  lain: [{ id: 'punuk', seg: 14, st: [[5.6, .22, .5, .3, 2.3, 2.2], [7, .2, .44, .3, 2.3], [9, .14, .28, .3, 2.26], [11, .06, .1, .2, 2.24]] }],
  kanopi: { st: [[2.9, .07, 2.46], [3.35, .3, 2.78], [4.0, .39, 3.0], [4.9, .37, 3.0], [5.9, .22, 2.8]], depan: 3.65, buka: 'belakang', kursi: [[4.45]], jeruji: [1.0], bingkai: [5.2] },
  sayap: { st: [[.5, 4.5, 3.35, 1.42, .36], [4.75, 7.95, 1.75, 1.2, .14], [5.12, 8.35, 1.1, 1.18, .05]], gerakan: [2.9, 4.6, .42, 'aileron'], garis: [[1.0, .77, 2.7, .76], [.9, .12, 4.8, .13]], pagar: [[3.1, .0, .55, .12]], rusuk: [2.8] },
  sirip: [{ st: [[2.2, 9.3, 3.6, 0, .26], [2.7, 10.2, 2.7, 0, .2], [4.15, 11.65, 1.35, 0, .1], [4.39, 11.95, .85, 0, .05]], kemudi: [2.6, 4.0, .48] }],
  ekor: { st: [[.34, 11.1, 1.45, 2.06, .13], [2.0, 12.3, .75, 2.06, .06], [2.14, 12.45, .5, 2.06, .03]], sPoros: 11.95 },
  nosel: { s: 12.7, z: 1.93, R: .37, L: .45, R2: .33, kelopak: 0, warna: 'logam' },
  roda: { depan: [1.75, .28, .17, 1, 1.35], utama: [2.45, 6.4, .39, .21, 1], sisi: -1 },
  muatan: [['tangki', 1.35, { R: .36, L: 5.2, ts: .1, s: 3.7, w: '#a9aeac', sirip: 1 }], ['mk83', 2.95, { ts: .16 }]],
  antena: [[8.6, .26]],
}, (K, J) => moncong(K, 'moncong', [[.36, 1.1, 2.2], [.46, 1.25, 2.1]]));

/* Ciri: jet latih yang dijadikan pencegat: hidung kerucut hitam DIKELILINGI pintu roket, POD ROKET di tengah sayap lurus, tangki di tengah ujung sayap, ekor datar tersapu, perak. P 13,56 × L 12,93 (dengan tangki) × T 4,55 */
jet('jet-pencegat-roket-hidung-51', ['Jet pencegat dua awak roket di hidung', G1, 'F-94C Starfire', 1951, [12.93, 13.56, 4.55]], {
  cat: { ...PERAK, radom: '#2f3336' }, panjang: 13.5, seg: 26,
  badan: [[0, .03, .03, .03, 1.7], [.2, .17, .17, .17, 1.7], [.75, .36, .36, .36, 1.7], [1.35, .52, .53, .52, 1.71], [2.6, .61, .65, .6, 1.74], [5.4, .68, .72, .66, 1.76], [8, .7, .7, .66, 1.78], [10.4, .56, .58, .54, 1.82], [12.2, .44, .46, .44, 1.88], [12.7, .42, .43, .42, 1.9]],
  ruas: [[.72, 'radom'], [1.32, '#c9ccc6'], [12.7, 'atas']], panel: [2.1, 7.6, 8.8, 10, 11.4],
  kanopi: { st: [[2.45, .06, 2.42], [2.85, .29, 2.74], [3.5, .38, 2.96], [4.8, .39, 3.04], [5.8, .34, 2.94], [7.0, .16, 2.58]], depan: 3.15, buka: 'belakang', kursi: [[3.85], [5.2, .05]], bingkai: [4.5], maks: .45, jeruji: [1.0] },
  mulut: [{ x: .68, st: [[4.5, .2, .36, .38, 1.68, 2.6], [5.4, .28, .4, .42, 1.68, 2.6], [7.4, .2, .3, .32, 1.72], [9, .05, .12, .12, 1.74]], miring: [0, 12], geser: .08, tebal: .02, dalam: .5 }],
  sayap: { st: [[.45, 5.3, 3.1, 1.46, .3], [5.6, 6.3, 1.35, 1.72, .12]], gerakan: [3.6, 5.5, .3, 'aileron'], garis: [[1.0, .78, 3.4, .77], [1.0, .12, 5.5, .13]], lampu: 0 },
  lain: [{ id: 'pod_roket', x: 3.1, seg: 18, st: [[4.15, .03, .03, .03, 1.6], [4.6, .22, .22, .22, 1.6], [5.2, .27, .27, .27, 1.6], [7.2, .25, .25, .25, 1.62], [8.7, .04, .04, .04, 1.68]], panel: [4.95, 6.4] }],
  sirip: [{ st: [[2.2, 10.1, 2.7, 0, .24], [2.7, 10.9, 2.0, 0, .18], [4.3, 11.95, 1.3, 0, .09], [4.55, 12.2, .8, 0, .04]], kemudi: [2.5, 4.2, .46] }],
  ekor: { st: [[.2, 11.0, 1.6, 2.5, .13], [2.25, 12.3, .8, 2.5, .06], [2.42, 12.48, .5, 2.5, .03]], gerakan: [.35, 2.25, .34, 'elev'] },
  nosel: { s: 12.6, z: 1.9, R: .43, L: .85, R2: .37, kelopak: 12 },
  roda: { depan: [2.3, .27, .16, 1, 1.35], utama: [1.5, 7.2, .38, .2, 1] },
  muatan: [['tangki', 5.95, { pusat: 1, ujung: 1, R: .42, L: 4.6, s: 4.6, w: '#aeb3b6', sirip: 0 }]],
  antena: [[7.8, .28]],
}, (K, J) => {   // 24 lubang roket melingkari kubah radar
  K.ulang('lubang_roket', silinder(.036, .06, 0, 0, 0, 'y', 8), Array.from({ length: 24 }, (_, i) => { const a = (i * Math.PI) / 12; return [.435 * Math.cos(a), 1.02, 1.705 + .44 * Math.sin(a)]; }), HITAM);
  DUA.forEach(([s, n]) => K.ulang('lubang_pod' + n, silinder(.034, .05, 0, 0, 0, 'y', 8), Array.from({ length: 6 }, (_, i) => [s * 3.1 + .15 * Math.cos(i * 1.047), 4.44, 1.6 + .15 * Math.sin(i * 1.047)]), HITAM));
});

/* Ciri: jet kapal induk biru laut: dua mesin tertanam di PANGKAL SAYAP LURUS (mulut lonjong lebar di tepi depan), badan ramping, tangki di ujung sayap, ekor datar menukik ke atas di kaki sirip. P 12,24 × L 13,67 × T 4,42 */
jet('jet-kapal-induk-biru-dua-mesin-49', ['Jet kapal induk biru dua mesin', G1, 'F2H-2 Banshee', 1949, [13.67, 12.24, 4.42]], {
  cat: { ...BIRU_LAUT }, panjang: 12.1,
  badan: [[0, .05, .05, .05, 1.62], [.2, .24, .24, .24, 1.62], [.9, .42, .43, .42, 1.63], [2.4, .52, .6, .55, 1.66], [4.6, .56, .7, .58, 1.7], [7, .5, .62, .52, 1.76], [9.2, .34, .42, .34, 1.9], [11.2, .15, .2, .16, 2.08], [12.0, .04, .06, .05, 2.14]],
  panel: [.6, 1.5, 6, 7.2, 8.4, 9.8],
  kanopi: { st: [[1.75, .06, 2.32], [2.15, .29, 2.64], [2.75, .38, 2.86], [3.5, .37, 2.88], [4.6, .19, 2.56]], depan: 2.45, buka: 'geser', kursi: [[3.15]], jeruji: [1.0] },
  mulut: [{ x: .98, st: [[3.55, .46, .3, .32, 1.5, 2.3], [4.4, .54, .42, .44, 1.48, 2.2], [6.6, .5, .42, .42, 1.48, 2.1], [8.3, .34, .32, .32, 1.52]], miring: [0, 8], geser: .06, tebal: .03, dalam: .6, seg: 22, panel: [5.4, 7.2] }],
  sayap: { st: [[.5, 4.1, 3.5, 1.5, .42], [1.6, 4.35, 2.95, 1.5, .34], [3.4, 4.75, 2.25, 1.62, .24], [6.2, 5.3, 1.35, 1.8, .12]], gerakan: [3.9, 6.1, .34, 'aileron'], garis: [[1.7, .78, 3.7, .77], [1.7, .12, 6.1, .13]], rusuk: [3.4], lampu: 0 },
  sirip: [{ st: [[2.1, 9.0, 2.6, 0, .22], [2.6, 9.9, 1.8, 0, .17], [4.15, 10.7, 1.15, 0, .09], [4.42, 11.0, .7, 0, .04]], kemudi: [2.3, 4.1, .44] }],
  ekor: { st: [[.12, 10.0, 1.45, 2.7, .12], [2.5, 10.75, .8, 3.12, .06], [2.75, 10.95, .45, 3.16, .03]], gerakan: [.3, 2.55, .32, 'elev'] },
  nosel: { x: .98, s: 8.2, z: 1.52, R: .3, L: .35, R2: .27, kelopak: 0, warna: 'logam' },
  roda: { depan: [1.55, .25, .14, 1, 1.35], utama: [2.05, 5.7, .36, .19, 1] },
  muatan: [['tangki', 6.42, { pusat: 1, ujung: 1, R: .36, L: 4.0, s: 4.0, w: '#34435a', sirip: 0 }], ['hvar', 3.3, { ts: .1 }], ['hvar', 3.75, { ts: .1 }], ['mk82', 2.75, { ts: .12, s: 4.4 }]],
  antena: [[6.4, .26]],
}, (K, J) => { moncong(K, 'moncong', [[.16, .62, 1.36], [.27, .72, 1.42]]); kait(K, J, 8.6, 10.6, 1.62, 1.2); });

/* Ciri: "paus" pemburu malam: badan GEMUK bulat, dua awak duduk BERDAMPINGAN di kaca datar bersudut, dua mesin menempel rendah di perut, hidung radar hitam besar, sayap lurus lebar. P 13,86 × L 15,24 × T 4,9 */
jet('jet-pemburu-malam-gemuk-51', ['Jet pemburu malam gemuk dua awak', G1, 'F3D-2 Skyknight', 1951, [15.24, 13.86, 4.9]], {
  cat: { ...BIRU_LAUT, radom: '#23272b' }, panjang: 13.8, seg: 28,
  badan: [[0, .04, .04, .04, 1.95], [.2, .34, .34, .34, 1.95], [.8, .6, .6, .6, 1.96], [2.2, .82, .84, .8, 2.0], [4.4, .92, .98, .88, 2.04], [7, .86, .96, .84, 2.08], [9.4, .62, .72, .6, 2.2], [11.8, .32, .42, .32, 2.4], [13.7, .08, .14, .1, 2.6]],
  radom: .95, panel: [1.7, 5.4, 6.8, 8.4, 10, 11.8],
  kanopi: { e: 3.2, st: [[1.9, .42, 2.72], [2.5, .64, 3.12], [3.1, .72, 3.3], [4.0, .68, 3.3], [5.2, .4, 3.06]], depan: 2.7, buka: 'belakang', maks: .35, kursi: [[3.4, 0, -.36], [3.4, 0, .36]], jeruji: [.95, Math.PI / 2 - .01], bingkai: [3.95] },
  mulut: [{ x: .78, st: [[3.5, .36, .38, .38, 1.24], [4.3, .43, .46, .46, 1.22], [7.4, .43, .46, .46, 1.24], [9.4, .32, .34, .34, 1.32]], miring: [0, 10], geser: .06, tebal: .028, dalam: .6, seg: 22, panel: [5.4, 7.4] }],
  sayap: { st: [[.75, 5.0, 3.6, 2.02, .46], [3.6, 5.25, 2.85, 2.1, .34], [7.3, 5.75, 1.85, 2.2, .17], [7.62, 6.0, 1.2, 2.21, .06]], gerakan: [4.4, 7.1, .42, 'aileron'], garis: [[1.4, .77, 4.2, .77], [3.55, .03, 3.57, .97], [1.4, .12, 7.2, .13]], rusuk: [3.62] },
  sirip: [{ st: [[2.75, 9.9, 3.2, 0, .3], [3.3, 11.0, 2.1, 0, .22], [4.65, 11.7, 1.4, 0, .11], [4.9, 12.0, .85, 0, .05]], kemudi: [2.95, 4.55, .5] }],
  ekor: { st: [[.12, 11.1, 1.7, 3.35, .15], [2.75, 11.7, 1.05, 3.35, .07], [3.0, 11.9, .6, 3.35, .03]], gerakan: [.3, 2.8, .4, 'elev'] },
  nosel: { x: .78, s: 9.3, z: 1.32, R: .32, L: .35, R2: .28, kelopak: 0, warna: 'logam' },
  roda: { depan: [1.75, .26, .14, 2, 1.45], utama: [2.25, 6.6, .42, .24, 1] },
  muatan: [['tangki', 3.05, { R: .33, L: 4.4, ts: .16, s: 4.2, w: '#34435a' }]],
  antena: [[6.4, .3]], antenab: [[10.4, .2]],
}, (K, J) => { moncong(K, 'moncong', [[.3, 1.05, 1.42], [.46, 1.2, 1.5]], HITAM, .04); kait(K, J, 9.8, 12.2, 1.74, 1.25); });

/* Ciri: kokpit JAUH di depan di atas hidung pendek menunduk, dua mulut udara di sisi, badan gemuk bermesin tunggal yang ekornya menjulur seperti PARUH melewati pipa buang, sayap sapu 45° besar, abu-putih. P 17,96 × L 10,77 × T 4,44 */
jet('jet-iblis-kapal-induk-56', ['Jet kapal induk berekor paruh', G2, 'F3H-2 Demon', 1956, [10.77, 17.96, 4.44]], {
  cat: { ...ABU_PUTIH, radom: '#2f3336' }, panjang: 17.9, seg: 26,
  badan: [[0, .012, .012, .012, 1.82], [.3, .17, .17, .17, 1.82], [1.4, .46, .46, .46, 1.88], [2.8, .62, .66, .62, 1.96], [5, .78, .84, .74, 2.02], [7.6, .86, .84, .76, 2.02, 2.1], [10.4, .82, .78, .72, 2.02], [12.6, .62, .68, .3, 2.18, 2.2], [14.8, .34, .48, .22, 2.4], [16.8, .16, .24, .16, 2.58], [17.7, .04, .07, .06, 2.64]],
  radom: 1.25, panel: [2.4, 6.4, 8, 9.6, 11.2, 13.6, 15.2],
  kanopi: { st: [[1.75, .06, 2.38], [2.15, .31, 2.72], [2.8, .41, 2.98], [3.6, .4, 3.02], [5.0, .22, 2.86]], depan: 2.5, buka: 'geser', kursi: [[3.2]], jeruji: [1.0], maks: .7 },
  mulut: [{ x: .82, st: [[3.5, .3, .5, .52, 1.9, 2.2], [4.6, .42, .58, .6, 1.88, 2.2], [7.2, .36, .5, .54, 1.9, 2.2], [9.6, .08, .2, .2, 1.94]], miring: [0, 18], geser: .14, tebal: .026, dalam: .8 }],
  sayap: { st: [[.7, 5.8, 5.0, 1.84, .4], [2.2, 7.35, 3.85, 1.78, .3], [4.95, 10.3, 2.0, 1.66, .12], [5.38, 10.85, 1.2, 1.64, .05]], gerakan: [3.4, 4.9, .45, 'aileron'], garis: [[1.3, .78, 3.2, .77], [1.2, .11, 5.0, .13], [3.28, .03, 3.3, .97]], rusuk: [3.3] },
  sirip: [{ st: [[2.75, 11.8, 5.2, 0, .32], [3.2, 13.2, 3.8, 0, .24], [4.22, 15.1, 2.0, 0, .11], [4.44, 15.5, 1.2, 0, .05]], kemudi: [3.0, 4.15, .6] }],
  ekor: { st: [[.28, 14.4, 2.6, 2.56, .16], [2.3, 16.3, 1.15, 2.42, .06], [2.5, 16.55, .7, 2.4, .03]], sPoros: 15.8 },
  nosel: { s: 12.4, z: 1.78, R: .53, L: 1.2, R2: .45 },
  roda: { depan: [2.35, .29, .15, 1, 1.5], utama: [2.1, 8.4, .43, .23, 1] },
  muatan: [['aim7', 2.75, { ts: .2 }], ['aim9b', 3.75, { ts: .16 }], ['tangki', .5, { badan: 1, R: .3, L: 4.2, s: 5.6, ts: .14, w: '#dcdcd6', sirip: 1 }]],
  antena: [[7.6, .28]],
}, (K, J) => { moncong(K, 'moncong', [[.32, 1.95, 1.44], [.42, 2.1, 1.52]]); kait(K, J, 11.8, 14.8, 1.3, .95); });

/* Ciri: jet kapal induk RAMPING berpinggang (aturan luas), mulut udara kecil tepat di belakang kokpit, hidung lancip panjang, ekor datar rendah, buntut pendek terpotong, pesawat aerobatik biru-kuning. P 14,31 × L 9,64 × T 4,03 */
jet('jet-harimau-aerobatik-57', ['Jet aerobatik biru kapal induk', G2, 'F11F-1 (F-11A) Tiger, warna tim aerobatik', 1957, [9.64, 14.31, 4.03]], {
  cat: { atas: '#2f4f8c', bawah: '#2f4f8c', sirip: '#2f4f8c', radom: '#2f4f8c', tepi: '#c79f2e', garis: '#22386a', kilap: [.35, .15] }, panjang: 14.2, seg: 24,
  badan: [[0, .012, .012, .012, 1.55], [.35, .11, .11, .11, 1.55], [1.6, .33, .33, .33, 1.58], [3.2, .47, .5, .48, 1.62], [5, .62, .62, .56, 1.66, 2.2], [7, .6, .6, .54, 1.68], [9, .52, .56, .52, 1.7], [11, .52, .54, .52, 1.74], [12.9, .42, .43, .42, 1.8]],
  radom: .3, panel: [1.4, 2.4, 6.6, 8, 9.4, 10.8, 12], pitot: [0, 1.55, .025, .2],
  kanopi: { st: [[2.6, .06, 2.1], [3.0, .29, 2.42], [3.6, .36, 2.64], [4.3, .34, 2.64], [5.5, .19, 2.42]], depan: 3.3, buka: 'geser', kursi: [[4.0]], jeruji: [1.0], maks: .7 },
  mulut: [{ x: .62, st: [[4.55, .2, .42, .42, 1.6, 2.6], [5.4, .26, .44, .46, 1.6, 2.6], [7.2, .18, .34, .36, 1.62], [8.8, .04, .12, .12, 1.64]], miring: [0, 12], geser: .08, tebal: .02, dalam: .7, sekat: [.5, 4.35, .35, 1.62, .75] }],
  sayap: { st: [[.5, 6.3, 3.6, 1.62, .24], [4.45, 9.35, 1.7, 1.58, .09], [4.81, 9.75, 1.1, 1.58, .04]], garis: [[1.0, .78, 3.0, .76], [3.2, .76, 4.5, .74], [3.3, .03, 3.32, .97]], rusuk: [2.4], tepi: .14 },
  sirip: [{ st: [[2.15, 9.6, 3.8, 0, .22], [2.6, 10.6, 2.8, 0, .18], [3.85, 12.2, 1.5, 0, .08], [4.03, 12.5, .9, 0, .04]], kemudi: [2.55, 3.75, .46], tudung: 3.8, warnaTudung: '#c79f2e' }],
  ekor: { st: [[.42, 11.9, 1.75, 1.52, .11], [2.05, 13.2, .9, 1.5, .05], [2.2, 13.4, .55, 1.5, .03]], sPoros: 13.0 },
  nosel: { s: 12.8, z: 1.8, R: .41, L: .85, R2: .35 },
  roda: { depan: [3.4, .24, .14, 2, 1.35], utama: [1.0, 7.6, .35, .19, 1, 1.4], miring: .45 },
  antena: [[8.2, .2]],
}, (K, J) => { DUA.forEach(([s, n]) => K.add('pita' + n, J.bd.pelat(...(s > 0 ? [.02, .1] : [.9, .98]), 1.0, 5.0), CAT('#c79f2e', .4, .1))); kait(K, J, 10.6, 12.6, 1.2, .9); });

/* Ciri: "Sabre" kapal induk terakhir: badan DALAM dengan punggung gemuk dari kokpit sampai sirip, hidung bolong, sayap sapu TIPIS lebar bersudut patah, rem udara di ekor, abu-putih. P 11,07 × L 11,91 × T 4,24 */
jet('jet-hidung-bolong-laut-57', ['Jet serang hidung bolong kapal induk', GS, 'FJ-4B Fury', 1957, [11.91, 11.07, 4.24]], {
  cat: { ...ABU_PUTIH }, panjang: 11.0,
  badan: [[0, .37, .37, .38, 1.52], [.3, .46, .47, .5, 1.54], [1.3, .57, .62, .66, 1.6], [2.8, .66, .78, .74, 1.66], [4.6, .72, .84, .78, 1.7], [6.4, .7, .8, .74, 1.74], [8.2, .58, .66, .58, 1.82], [9.8, .44, .48, .42, 1.92], [10.4, .4, .41, .4, 1.94]],
  hidung: { tebal: .035, dalam: .7 }, panel: [.35, 1.4, 5.8, 7, 8.2, 9.4],
  lain: [{ id: 'punuk', seg: 16, st: [[4.3, .26, .4, .3, 2.44, 2.3], [5.6, .26, .36, .3, 2.44, 2.3], [7.6, .18, .26, .3, 2.4], [9.2, .06, .1, .2, 2.34]] }],
  kanopi: { st: [[1.95, .07, 2.44], [2.4, .32, 2.8], [3.05, .41, 3.0], [3.8, .38, 3.0], [4.8, .24, 2.86]], depan: 2.75, buka: 'geser', kursi: [[3.4]], jeruji: [1.05], maks: .6 },
  sayap: { st: [[.5, 3.5, 4.0, 1.44, .28], [2.4, 5.1, 2.7, 1.52, .18], [5.55, 7.65, 1.55, 1.64, .09], [5.95, 8.0, 1.0, 1.66, .04]], gerakan: [3.4, 5.4, .36, 'aileron'], garis: [[1.0, .78, 3.2, .77], [1.0, .12, 5.5, .13], [3.86, .03, 3.88, .97]], pagar: [[3.0, .0, .4, .1]], rusuk: [3.9] },
  sirip: [{ st: [[2.3, 7.7, 2.8, 0, .22], [2.75, 8.4, 2.2, 0, .18], [4.05, 9.45, 1.3, 0, .08], [4.24, 9.7, .85, 0, .04]], kemudi: [2.75, 3.95, .42] }],
  ekor: { st: [[.36, 8.9, 1.45, 2.04, .12], [2.05, 10.15, .75, 2.2, .05], [2.18, 10.27, .55, 2.21, .03]], sPoros: 9.75 },
  nosel: { s: 10.32, z: 1.94, R: .4, L: .45, R2: .36, kelopak: 0, warna: 'logam' },
  roda: { depan: [1.7, .27, .14, 2, 1.35], utama: [1.7, 5.3, .37, .2, 1] },
  muatan: [['tangki', 2.95, { R: .27, L: 3.7, w: '#dcdcd6', ts: .2, sirip: 2 }], ['maverick', 1.9, { ts: .2, w: '#dcdcd6', L: 3.2, R: .15 }], ['mk82', 4.05, { ts: .18 }]],
  antena: [[7.4, .24]],
}, (K, J) => { DUA.forEach(([s, n]) => K.ulang('moncong' + n, bola(.035, .16, .035, 0, 0, 0, 6), [[s * .555, 1.1, 1.66], [s * .56, 1.1, 1.5]], HITAM)); kait(K, J, 8.0, 9.9, 1.4, 1.0); K.add('batang_isi', pipa([[-1.9, 4.9, 1.5], [-1.9, 3.6, 1.5], [-1.9, 2.9, 1.5]], .035), J.B.atas); });

/* ================= latih ================= */
/* Ciri: jet latih PUTIH jarum: dua kursi berundak di badan paling ramping, sayap trapesium mungil TANPA rudal ujung, mulut udara kecil lonjong, dua pipa kecil. P 14,14 × L 7,7 × T 3,92 */
{
  const [S] = salin('jet-ringan-dua-mesin-72'); delete S.kamo;
  S.cat = { atas: '#dcdcd6', bawah: '#dcdcd6', sirip: '#dcdcd6', radom: '#2f3336', garis: '#8b8f8a', kilap: [.4, .1] }; S.muatan = []; S.lubang_meriam = []; S.panjang = 13.75; S.geser = .15;
  S.badan = [[0, .012, .012, .012, 1.4], [.25, .07, .07, .07, 1.4], [1.2, .25, .24, .24, 1.43], [2.6, .37, .4, .38, 1.5], [4.4, .42, .52, .48, 1.56], [6.4, .46, .54, .5, 1.58], [9, .52, .48, .46, 1.6], [11.3, .55, .42, .4, 1.62, 2.4], [12.8, .5, .33, .33, 1.62, 2.8]]; S.radom = .2;
  S.kanopi = [{ st: [[2.6, .05, 1.94], [3.0, .25, 2.28], [3.6, .33, 2.52], [4.35, .33, 2.6]], depan: 3.2, kursi: [[3.95]], jeruji: [1.05], maks: .5 }, { st: [[4.42, .33, 2.61], [5.0, .33, 2.7], [5.7, .29, 2.66], [6.9, .13, 2.24]], depan: 4.42, kursi: [[5.4, .06]], bingkai: [5.0], hud: 0, maks: .5 }];
  S.mulut[0].st = [[5.9, .17, .28, .28, 1.52, 2.2], [7.1, .22, .32, .32, 1.52, 2.2], [9.4, .2, .28, .3, 1.56, 2.2], [11.4, .12, .2, .2, 1.6]];
  S.sayap = { st: [[.4, 6.4, 4.0, 1.36, .15], [.75, 7.2, 3.05, 1.35, .14], [3.55, 8.75, 1.05, 1.34, .05], [3.84, 9.0, .65, 1.34, .02]], gerakan: [2.0, 3.45, .28, 'aileron'], garis: [[1.0, .78, 1.9, .77], [1.0, .12, 3.6, .14]], rusuk: [], lampu: 0 };
  S.sirip = [{ st: [[1.95, 9.2, 3.2, 0, .2], [2.35, 10.4, 2.0, 0, .14], [3.75, 11.95, 1.0, 0, .06], [3.92, 12.15, .7, 0, .03]], kemudi: [2.25, 3.2, .4] }];
  S.ekor = { st: [[.5, 11.5, 1.7, 1.5, .1], [2.1, 12.75, .65, 1.42, .035]], sPoros: 12.5 };
  S.nosel = [{ x: .26, s: 12.7, z: 1.62, R: .26, L: .55, R2: .23, kelopak: 12 }]; S.roda = { depan: [3.2, .23, .13, 1, 1.25], utama: [1.62, 8.1, .3, .15, 1] }; S.antena = [[8.0, .2]];
  jet('jet-latih-putih-jarum-61', ['Jet latih supersonik putih', GL, 'T-38A Talon', 1961, [7.7, 14.14, 3.92]], S);
}

/* Ciri: jet latih kapal induk putih-merah: badan Hawk dua kursi berundak, roda depan GANDA berbatang katapel, kait pendarat, sirip perut, mulut udara kecil di atas pangkal sayap. Bentuk badannya sama dengan Hawk Mk 53 TNI AU. P 11,99 × L 9,39 × T 4,08 */
{
  const [S] = salin('jet-serang-ringan-94'); delete S.kamo;
  S.cat = { atas: '#dcdcd6', bawah: '#dcdcd6', sirip: '#dcdcd6', radom: '#dcdcd6', garis: '#8b8f8a', kilap: [.4, .1], tepi: '#c2462f' }; S.radom = .1; S.panjang = 11.9;
  S.badan = [[0, .03, .03, .03, 1.62], [.2, .13, .14, .14, 1.62], [1.0, .33, .34, .34, 1.65], [2.3, .46, .54, .5, 1.71], [4.2, .5, .7, .54, 1.76], [6.2, .54, .64, .54, 1.8], [8.0, .5, .54, .48, 1.84], [9.9, .37, .4, .36, 1.92], [11.1, .28, .3, .28, 1.97]];
  S.kanopi = { st: [[1.55, .06, 2.24], [1.95, .29, 2.58], [2.55, .37, 2.8], [3.7, .38, 2.96], [4.6, .33, 2.9], [5.6, .17, 2.6]], depan: 2.25, buka: 'samping', kursi: [[2.95], [4.25, .16]], bingkai: [3.55], jeruji: [1.0] };
  const g = p => q => q.map(([a, s, ...r]) => [a, s + p, ...r]);
  S.mulut[0].st = S.mulut[0].st.map(([s, ...r]) => [s + .7, ...r]); S.sayap = { st: [[.4, 4.85, 3.0, 1.38, .3], [4.3, 7.0, 1.2, 1.5, .1], [4.68, 7.35, .7, 1.51, .05]], gerakan: [2.7, 4.2, .28, 'aileron'], garis: [[.8, .78, 2.6, .76], [.8, .1, 4.3, .12]], pagar: [[3.0, .0, .3, .09]], tepi: .1, tepiDari: 1.0 };
  S.sirip = S.sirip.map((q, i) => ({ ...q, st: g(.7)(q.st), ...(i ? {} : { tudung: 3.9, warnaTudung: '#c2462f' }) })); S.sirip[0].st = [[2.15, 7.7, 3.0, 0, .2], [2.6, 8.9, 2.0, 0, .15], [3.9, 10.1, 1.0, 0, .07], [4.08, 10.35, .65, 0, .04]]; S.sirip[0].kemudi = [2.6, 3.7, .36];
  S.ekor = { st: [[.25, 9.85, 1.45, 1.9, .11], [2.05, 10.95, .7, 1.62, .05], [2.2, 11.1, .45, 1.6, .03]], sPoros: 10.7, warna: '#c2462f' }; S.nosel.s = 11.0;
  S.roda = { depan: [2.05, .21, .11, 2, 1.35], utama: [1.72, 6.25, .32, .18, 1], sisi: -1 }; S.muatan = [['tangki', 1.95, { R: .2, L: 2.7, ts: .18, w: '#dcdcd6' }]]; S.antena = [[6.4, .24]];
  jet('jet-latih-kapal-induk-91', ['Jet latih kapal induk putih merah', GL, 'T-45C Goshawk (badan sama dengan Hawk Mk 53 TNI AU)', 1991, [9.39, 11.99, 4.08]], S, (K, J) => { kait(K, J, 9.2, 11.0, 1.46, 1.05); K.add('r_kakid_tarik', `${pipa([[0, 2.0, .34], [0, 1.62, .2]], .03)} | add(${kotak(.18, .08, .05, 0, 1.6, .18, .015)})`, HITAM); DUA.forEach(([s, n]) => K.add('pita' + n, J.bd.pelat(...(s > 0 ? [.02, .1] : [.9, .98]), .6, 1.5), CAT('#c2462f', .4, .1))); });
}

/* Ciri: jet latih paling baru: DUA SIRIP miring keluar, satu mesin, bilah pangkal sayap lebar bersudut, dua kursi sangat berundak, abu dengan ekor MERAH. P 14,3 × L 9,32 × T 4,11 */
jet('jet-latih-ekor-merah-23', ['Jet latih dua sirip ekor merah', GL, 'T-7A Red Hawk', 2023, [9.32, 14.3, 4.11]], {
  cat: { atas: '#8b959a', bawah: '#a3acb0', sirip: '#b0392c', radom: '#6b757b', garis: '#5a6469' }, era: 'lebar', tongkat: 'kanan', panjang: 14.0, geser: .1, seg: 26,
  badan: [[0, .012, .012, .012, 1.68], [.25, .11, .11, .11, 1.68], [1.2, .34, .34, .34, 1.72], [2.6, .48, .54, .52, 1.8], [4.4, .54, .76, .58, 1.88], [6.4, .74, .7, .58, 1.92, 2.3], [9, .8, .6, .56, 1.94, 2.6], [11.4, .7, .54, .54, 1.96, 2.5], [12.9, .52, .5, .5, 1.98]],
  radom: 1.1, panel: [1.8, 7, 8.4, 9.8, 11.2, 12.2], pitot: [0, 1.68, .025, .2],
  kanopi: { st: [[1.95, .07, 2.3], [2.4, .32, 2.66], [3.05, .41, 2.94], [4.4, .43, 3.2], [5.3, .38, 3.18], [6.6, .19, 2.84]], depan: 2.75, buka: 'samping', kursi: [[3.5], [4.95, .2]], bingkai: [4.2], jeruji: [1.0] },
  mulut: [{ x: .84, st: [[5.0, .3, .4, .46, 1.72, 4], [6.2, .36, .44, .5, 1.7, 4], [8.8, .32, .4, .46, 1.78, 3], [11, .14, .26, .3, 1.9, 2.4]], miring: [18, 10], geser: .18, tebal: .024, dalam: .8, dua: 1, belah: -1 }],
  sayap: { st: [[.5, 4.0, 7.6, 2.12, .12], [.95, 4.75, 6.6, 2.12, .18], [1.25, 6.6, 4.5, 2.1, .24], [4.35, 9.0, 1.75, 2.04, .08], [4.655, 9.35, 1.1, 2.03, .03]], gerakan: [2.9, 4.3, .4, 'aileron'], garis: [[1.4, .78, 2.8, .76], [1.5, .1, 4.4, .13]], rusuk: [2.85], lampu: 0 },
  sirip: [{ x: .82, st: [[2.3, 9.6, 3.1, 0, .18], [2.75, 10.4, 2.4, .1, .15], [3.95, 11.8, 1.3, .42, .06], [4.11, 12.05, .85, .46, .03]], kemudi: [2.7, 3.8, .42] }],
  ekor: { st: [[.7, 11.7, 2.0, 1.9, .13], [2.35, 13.0, .95, 1.86, .05], [2.5, 13.2, .6, 1.86, .03]], sPoros: 12.8, warna: '#b0392c' },
  nosel: { s: 12.75, z: 1.98, R: .49, L: 1.2, R2: .38 },
  roda: { depan: [2.95, .25, .13, 2, 1.45], utama: [1.35, 8.1, .36, .2, 1, 1.6], miring: .5 },
  antena: [[7.6, .22]], antenab: [[4.4, .18]],
});

/* Ciri: jet serang mungil dengan DUA KURSI: hidung lebih panjang, kanopi panjang bening menaik, punuk pendek, kaki jangkung, loreng hijau. Dipakai TNI AU (Operasi Alpha, 1980). P 12,98 × L 8,38 × T 4,66 */
{
  const [S, c] = salin('jet-serang-mungil-56'), p = .75;
  S.cat = { atas: '#7f8260', bawah: '#b9bcb4', sirip: '#7f8260', radom: '#7f8260', garis: '#4d5040', kilap: [.68, .08] }; S.kamo = { warna: ['#59643f', '#8d7752'], n: [5, 4], r: [1.4, 1.1], lebar: 4, benih: 82 }; S.panjang = 12.75;
  S.badan = [[0, .04, .04, .04, 1.98], [.2, .17, .17, .17, 1.98], [1, .38, .38, .38, 2.0], [2.4, .52, .56, .54, 2.04], [4.4, .6, .68, .62, 2.08], [7.15, .62, .64, .62, 2.1], [9.35, .52, .54, .5, 2.14], [10.95, .4, .42, .38, 2.18]]; S.panel = [.9, 6.8, 8.1, 9.5];
  S.kanopi = { st: [[1.5, .06, 2.5], [1.9, .28, 2.86], [2.5, .37, 3.1], [3.7, .38, 3.24], [4.6, .33, 3.18], [5.4, .22, 3.0]], depan: 2.15, buka: 'belakang', kursi: [[2.85], [4.15, .1]], bingkai: [3.5], jeruji: [1.0], maks: .45 };
  S.mulut[0].st = S.mulut[0].st.map(([s, ...r]) => [s + p, ...r]); S.lain = [{ id: 'punuk', st: [[5.2, .2, .2, .2, 2.72], [5.9, .28, .28, .2, 2.68, 2.4], [7.4, .24, .24, .2, 2.66, 2.4], [8.8, .08, .08, .2, 2.62]], seg: 16 }];
  const g = q => q.map(([a, s, ...r]) => [a, s + p, ...r]); S.sayap.st = g(S.sayap.st); S.ekor.st = g(S.ekor.st); S.ekor.sPoros += p; S.sirip[0].st = g(S.sirip[0].st).map(q => [q[0] > 4 ? q[0] + .09 : q[0], ...q.slice(1)]); S.nosel.s += p;
  S.roda = { depan: [2.2, .23, .13, 1, 1.75], utama: [1.19, 6.25, .31, .16, 1, 1.75] }; S.muatan = [['tangki', 1.85, { R: .29, L: 4.2, ts: .24, w: '#b9bcb4', s: 4.1 }], ['mk82', 0, { s: 5.1, ts: .14, n: 3 }], ['lau', 2.75, { ts: .2 }]]; S.antena = [[8.8, .26]];
  jet('jet-serang-mungil-tandem-80', ['Jet serang mungil dua kursi', GS, 'TA-4H/J Skyhawk (dipakai TNI AU)', 1980, [8.38, 12.98, 4.66]], S, (K, J) => { K.add('pipa_isi', pipa([[.46, 4.1, 1.62], [.5, 2.2, 1.62], [.56, .8, 1.72], [.56, -.1, 1.78]], .035), J.B.atas); K.add('pipa_isi_corong', silinder(.05, .16, .56, -.15, 1.78, 'y', 10), KROM); DUA.forEach(([s, n]) => K.add('meriam_sayap' + n, silinder(.028, .7, s * .72, 4.5, 1.56, 'y', 10), HITAM)); });
}

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-jet-20.mjs', ASET);
