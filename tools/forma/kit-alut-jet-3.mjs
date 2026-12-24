// Kit alutsista: jet tempur generasi 4,5 sampai terbaru. Mesin keluarganya di kit-alut-jet.mjs (baca kepalanya untuk arti data).
// Pakai: node tools/forma/kit-alut-jet-3.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci>
import { jet as buat, tulis, Kulit, kotak, silinder, pipa, bola, bubutY, prismaZ, loftY, HITAM, BENING, KROM, LAMPU, CAT, DUA, M, hex, f, pts2 } from './kit-alut-jet.mjs';
export const DATA = {};
const ASET = {}, jet = (k, i, S, c) => buat(k, i, S, c, DATA, ASET);
const G45 = 'Jet tempur modern', G5 = 'Jet siluman';

/** separuh penampang siluman 7 titik: puncak, bahu, sisi atas, SUDUT, sisi bawah, bahu bawah, perut. h = [zPuncak, xBahu, zBahu, xAtas, zAtas, xSudut, zSudut, xBawah, zBawah, xPerut, zPerut] */
const segi = (s, [zp, a, za, b, zb, c, zc, d, zd, e, ze]) => [s, [[0, zp], [a, za], [b, zb], [c, zc], [d, zd], [e, ze], [0, ze]]];
const lancip = (s, z) => segi(s, [z + .012, .004, z + .011, .008, z + .008, .012, z, .008, z - .008, .004, z - .011]);

/* Ciri: badan gemuk bersegi, mulut udara miring tanpa sekat dengan benjol, sirip kembar pendek miring, ekor datar menonjol melewati pipa buang tunggal bergerigi, kanopi besar membuka ke depan. P 15,67 × L 10,67 × T 4,38 */
const siluman35 = (kunci, info, o = {}, ciri) => jet(kunci, info, {
  cat: { atas: '#71797e', bawah: '#7c8489', sirip: '#71797e', radom: '#646c71', tepi: '#8b9398', kilap: [.5, .22], bingkai: '#646c71' }, era: 'lebar', tongkat: 'kanan', halus: 26, sudut: 3, n: 3, panjang: 15.6,
  badan: [lancip(0, 1.95), segi(.3, [2.09, .08, 2.08, .16, 2.03, .22, 1.94, .15, 1.84, .08, 1.8]), segi(1.2, [2.24, .16, 2.23, .33, 2.13, .44, 1.96, .32, 1.71, .16, 1.64]), segi(2.4, [2.34, .22, 2.32, .46, 2.2, .59, 1.99, .45, 1.65, .22, 1.55]), segi(3.8, [2.46, .3, 2.44, .6, 2.28, .76, 2.03, .6, 1.54, .3, 1.38]), segi(5.2, [2.62, .38, 2.58, .72, 2.36, .9, 2.08, .74, 1.45, .42, 1.2]), segi(7.2, [2.88, .4, 2.82, 1.02, 2.5, 1.42, 2.14, 1.22, 1.42, .72, 1.06]), segi(10, [2.92, .42, 2.86, 1.05, 2.5, 1.5, 2.12, 1.26, 1.42, .72, 1.06]), segi(12.5, [2.74, .4, 2.68, .92, 2.42, 1.3, 2.08, 1.0, 1.52, .55, 1.26]), segi(14.2, [2.52, .3, 2.48, .52, 2.32, .64, 2.0, .52, 1.62, .3, 1.46])],
  radom: 1.35, panel: [2.6, 5.9, 8.2, 10.4, 12.4], belah: 0,
  kanopi: { st: [[2.35, .06, 2.36], [2.9, .34, 2.72], [3.7, .44, 2.98], [4.6, .43, 3.04], [5.5, .33, 2.86], [6.0, .24, 2.8]], depan: 2.35, buka: 'depan', maks: .75, kaca: '#b9ab86', kursi: [[4.35]], bingkai: [3.45] },
  mulut: [{ penuh: true, sudut: 3, st: [[4.75, [[1.36, 2.16], [1.18, 2.42], [.86, 2.5], [.62, 2.2], [.66, 1.5], [.9, 1.3], [1.16, 1.42]]], [6.2, [[1.42, 2.15], [1.18, 2.5], [.86, 2.62], [.55, 2.2], [.6, 1.4], [.86, 1.18], [1.2, 1.38]]], [7.6, [[1.5, 2.13], [1.12, 2.5], [.8, 2.6], [.5, 2.2], [.5, 1.35], [.8, 1.12], [1.24, 1.4]]]], miring: [-14, 22], geser: .28, tebal: .03, dalam: 1.0, n: 1, dua: 1 }],
  sayap: { st: [[1.2, 6.9, 5.7, 2.12, .3], [1.5, 7.35, 5.15, 2.12, .28], [5.12, 10.12, 1.9, 2.02, .08], [5.335, 10.5, 1.25, 2.01, .04]], tepi: .16, gerakan: [1.75, 4.5, .62, 'flaperon'], garis: [] , rusuk: [3.2] },
  ekor: { st: [[1.22, 12.55, 2.75, 1.98, .14], [3.3, 14.1, 1.42, 1.94, .05], [3.43, 14.32, .95, 1.94, .03]], tepi: .13, sPoros: 14.1 },
  sirip: [{ x: 1.12, st: [[2.3, 11.2, 2.9, 0, .17], [4.28, 13.0, 1.25, .84, .06], [4.38, 13.2, .85, .88, .03]], kemudi: [2.62, 4.05, .55] }],
  lain: [{ id: 'balok', x: 1.05, seg: 14, st: [[11.4, .2, .2, .2, 2.0, 2.6], [13.2, .24, .16, .2, 2.0, 2.8], [14.6, .1, .07, .08, 1.98, 2.4]], warna: 'atas' }],
  nosel: { s: 13.95, z: 2.0, R: .6, L: 1.1, R2: .5, kelopak: 15, gerigi: .22 },
  roda: { depan: [4.4, .28, .2, 1, 1.5], utama: [1.35, 9.2, .42, .28, 1, 1.75] },
  meriam: [], ...o,
}, (K, J) => {
  // benjol pengalih udara di mulut, bola bidik di bawah hidung, garis gergaji di perut
  DUA.forEach(([s, n]) => K.add('benjol' + n, bola(.24, .75, .42, s * .72, 5.0, 1.95), J.B.atas));
  K.add('bidik_perut', bola(.17, .3, .13, 0, 2.55, 1.56, 12), M('glass', hex('#3a3428'), .15, .3));
  ciri?.(K, J);
});
siluman35('jet-siluman-tunggal-15', ['Jet siluman mesin tunggal', G5, 'F-35A', 2015, [10.67, 15.67, 4.38]]);

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-jet-3.mjs', ASET);
