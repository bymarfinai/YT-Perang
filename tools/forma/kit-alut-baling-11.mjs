// Kit alutsista: pesawat baling-baling tambahan: pemburu negara lain, sayap ganda tahun 1930-an, serang, dan torpedo. Resep `pesawat()` dan arti datanya di kit-alut-baling-10.mjs.
// Pakai: node tools/forma/kit-alut-baling-11.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci> → ringkas-glb.mjs → node tools/forma/kit-alut-baling.mjs --padat <kunci…>
import { resep, KP, KS, KL, KAYU_T } from './kit-alut-baling-10.mjs';
import { tiangLicin, kawat, tempel, larasMG, cermin, bomMulus, LOGAM, GELAP, KNALPOT, badan, kotak, silinder, bubutY, bola, pipa, lingkar, deret, DUA, CAT, HITAM, BENING, BESI, KROM, LAMPU, M, hex, tulis } from './kit-alut-baling.mjs';
export const DATA = {};
const ASET = {}, pesawat = resep(ASET, DATA);
const corong = (K, J, nm, [s0, s1], [w, h], z, turun = 0, bahan = J.A) => { K.add(nm, badan([[J.Y(s0), w * .92, h * .5, h * .9, z, 3], [J.Y(s0 + (s1 - s0) * .4), w, h * .5, h, z + turun * .4, 3], [J.Y(s1), w * .35, h * .2, h * .2, z + turun, 3]], { seg: 16 }), bahan); K.add(nm + '_mulut', badan([[J.Y(s0) - .008, w * .8, h * .38, h * .74, z, 3], [J.Y(s0) + .012, w * .8, h * .38, h * .74, z, 3]], { n: 1, seg: 16 }), HITAM); };
const tiang = (K, J, nm, p, q, c = .12, t = .045, bahan = J.A) => DUA.forEach(([s, n]) => K.add(nm + n, tiangLicin([s * p[0], J.Y(p[1]), p[2]], [s * q[0], J.Y(q[1]), q[2]], c, t), bahan));

/* ================= pemburu ================= */
/* Ciri: hidung radial pendek, badan panjang, kokpit gelembung mundur sekali di tengah badan, sayap rendah lonjong. Buatan Rumania. P 8,97 × L 10,52 × T 3,6 */
pesawat('pemburu-rumania-41', ['Pemburu buatan Rumania', KP, 'IAR 80A', 1941, [10.52, 8.97, 3.6]], {
  cat: { atas: '#4f5a3c', bawah: '#9fb2bb', hidung: '#b89a34', spinner: '#4f5a3c' }, kamo: { warna: ['#6b4f3a'], n: 6, r: 1.4, benih: 80 }, bidik: 1,
  badan: [[1.25, .57, .57, .6, 1.8, 2.05], [2, .55, .56, .64, 1.8, 2.1], [3.3, .47, .54, .62, 1.82, 2.1], [4.6, .4, .56, .54, 1.86], [6, .27, .46, .4, 1.92], [7.6, .11, .26, .18, 2.02], [8.8, .03, .08, .06, 2.08]],
  mesin: { s: .6, z: 1.8, R: .61, L: .85, mulut: .42, n: 7, baris: 2 }, kipas: { s: .4, z: 1.8, R: 1.5, spinner: [.2, .52] },
  kursi: [{ s: 4.2 }], kanopi: [{ st: [[3.3, .22, 2.38, 2.3], [3.65, .33, 2.82, 2.3], [4.2, .36, 2.98, 2.2], [4.85, .32, 2.88, 2.1], [5.7, .12, 2.46]], bingkai: [3.65], rel: [[52, 3.3, 3.65]], ruas: [[3.68], [5.7, 'kanopi']], geser: ['pz', 0, -.7] }],
  sayap: { st: [[.4, 2.3, 2.35, 1.38, .15], [5.26, 2.85, 1.2, 1.86, .09]], r: .8, ail: [2.9, 4.8, .78], flap: [.7, 2.8, .8] }, ekor: { st: [[.05, 7.05, 1.2, 2.2, .1], [1.8, 7.35, .75, 2.2, .07]], r: .4, elev: [.2, 1.6, 7.75] },
  sirip: [{ st: [[1.95, 8.35, .5], [2.2, 7.8, 1.1], [2.5, 7.1, 1.75], [3.0, 7.6, 1.2], [3.4, 7.95, .75], [3.55, 8.15, .4]], kemudi: [1.97, 3.5, 8.3, 8.25] }],
  roda: { utama: { x: 1.65, s: 2.25, R: .37, W: .19, sa: 2.6, sumur: [.75, 2.75, .4] }, ekor: { s: 7.7, R: .14 } }, laras: [[[[2.1, 2.4, 1.56], [2.35, 2.43, 1.58]], .4]], panel: [1.4, 2.6, 5.2, 6.5, 7.6], garis: [[8, 1.5, 7.6]], pitot: [-4.4, 2.8], antena: [5.9, 2.42, 8.1, 3.5, .35],
}, (K, J) => { corong(K, J, 'pendingin', [2.3, 3.9], [.24, .22], 1.18, .08, J.P); corong(K, J, 'karburator', [.72, 2.0], [.13, .13], 1.2); });

/* Ciri: pemburu Belanda sederhana: roda tetap berkaki ramping dan bersepatu, hidung radial, sayap lebar meruncing, kanopi kotak-kotak berpunggung. Rancangannya dulu dipesan untuk Hindia Belanda. P 8,2 × L 11 × T 2,95 */
pesawat('pemburu-roda-tetap-39', ['Pemburu roda tetap Belanda', KP, 'Fokker D.XXI (dirancang untuk KNIL)', 1939, [11.0, 8.2, 2.95]], {
  cat: { atas: '#5a5e42', bawah: '#6b5a45' }, kamo: { warna: ['#b3a27c', '#6b5040'], n: [5, 4], r: [1.2, 1.1], benih: 21 }, k: .3, bidik: 1,
  badan: [[1.15, .52, .52, .54, 1.62], [1.9, .5, .52, .58, 1.62, 2.1], [3.0, .43, .56, .54, 1.64, 2.1], [4.3, .36, .6, .48, 1.68, 2], [5.6, .23, .46, .34, 1.74], [7.0, .09, .24, .15, 1.84], [8.05, .03, .08, .06, 1.9]],
  mesin: { s: .55, z: 1.62, R: .57, L: .75, mulut: .42, n: 9 }, kipas: { s: .34, z: 1.62, R: 1.4, spinner: [.17, .45] },
  kursi: [{ s: 3.4 }], kanopi: [{ st: [[2.45, .24, 2.22, 2.6], [2.8, .33, 2.66, 2.9], [3.4, .34, 2.78, 2.7], [4.05, .3, 2.64, 2.4], [4.6, .22, 2.34]], bingkai: [2.8, 3.2, 3.65, 4.05], rel: [90, 50, 25], ruas: [[2.8], [3.9, 'kanopi']], geser: ['x', 0, -1.0] }],
  sayap: { st: [[.4, 2.15, 2.3, 1.2, .16], [5.5, 2.85, 1.1, 1.66, .09]], r: .7, ail: [3.1, 5.1, .78], flap: [.6, 3.0, .82] }, ekor: { st: [[.05, 6.55, 1.15, 2.0, .1], [1.65, 6.85, .75, 2.0, .07]], r: .4, elev: [.2, 1.5, 7.2] },
  sirip: [{ st: [[1.78, 7.55, .55], [2.05, 7.0, 1.15], [2.35, 6.7, 1.4], [2.75, 7.05, 1.0], [3.0, 7.35, .65], [3.08, 7.5, .4]], kemudi: [1.8, 3.05, 7.55, 7.5] }],
  roda: { utama: { jenis: 'sepatu', x: 1.35, s: 1.9, R: .32, W: .17, za: 1.24, sa: 2.35, tiang: [.42, .14], ekor: 2.0 }, ekor: { s: 7.2, R: .12 } }, laras: [[[[.17, 1.2, 2.1]], .35], [[[2.3, 2.25, 1.4]], .35]], panel: [1.3, 2.3, 4.7, 5.8], garis: [[25, 4.6, 7.6], [-10, 1.3, 7.6]], pitot: [-4.8, 2.7],
}, (K, J) => { K.poros.kanopi = [0, 2.6, -J.Y(3.9)]; K.gerak.kanopi = ['x', 0, -.9]; });

/* Ciri: pemburu darurat Australia: badan pendek gempal dari pesawat latih, mesin radial besar, sayap depan menyapu tepi, meriam panjang, daun hijau. Bertugas di Papua. P 7,77 × L 10,97 × T 2,92 */
pesawat('pemburu-bumerang-43', ['Pemburu darurat Australia', KP, 'CAC CA-13 Boomerang (Papua 1943)', 1943, [10.97, 7.77, 2.92]], {
  cat: { atas: '#4f5a3c', bawah: '#a3b1b3', ekor: '#d9d6cb' }, bidik: 1,
  badan: [[1.4, .59, .59, .62, 1.62, 2.05], [2.1, .55, .58, .64, 1.62, 2.1], [3.1, .46, .58, .6, 1.64, 2.1], [4.2, .37, .54, .5, 1.68], [5.4, .24, .4, .34, 1.74], [6.7, .1, .22, .15, 1.84], [7.6, .03, .07, .06, 1.9]],
  mesin: { s: .7, z: 1.62, R: .63, L: .95, mulut: .44, n: 7, baris: 2 }, kipas: { s: .46, z: 1.62, R: 1.5, spinner: [.18, .5] },
  kursi: [{ s: 3.35 }], kanopi: [{ st: [[2.4, .24, 2.24, 2.4], [2.75, .35, 2.68, 2.6], [3.35, .37, 2.8, 2.5], [4.0, .33, 2.7, 2.3], [4.8, .16, 2.24]], bingkai: [2.75, 3.3, 3.95], ruas: [[2.75], [4.0, 'kanopi']], geser: ['pz', 0, -.65] }],
  sayap: { st: [[.42, 1.95, 2.35, 1.2, .15], [1.5, 1.98, 2.3, 1.2, .15], [5.485, 3.0, 1.15, 1.6, .09]], r: .5, ail: [3.1, 5.0, .8], flap: [.6, 3.0, .82] }, ekor: { st: [[.05, 6.0, 1.2, 1.98, .1], [1.7, 6.35, .75, 1.98, .07]], r: .4, elev: [.2, 1.55, 6.75] },
  sirip: [{ st: [[1.78, 7.05, .5], [2.05, 6.45, 1.15], [2.35, 6.0, 1.5], [2.8, 6.45, 1.05], [3.05, 6.75, .65], [3.15, 6.95, .4]], kemudi: [1.8, 3.1, 7.05, 7.0] }],
  roda: { utama: { x: 1.3, s: 2.15, R: .36, W: .2, sa: 2.35, sumur: [.6, 2.45, .35] }, ekor: { s: 6.6, R: .13 } }, laras: [[[[2.2, 2.4, 1.36]], .95, .028], [[[2.55, 2.45, 1.38]], .35]], muatan: [['tangki', 0, 1.9, .74, .24, 2.0]], panel: [1.6, 2.35, 4.3, 5.4], garis: [[-12, 1.6, 6.6]], pitot: [-4.6, 2.8], antena: [4.85, 2.2, 7.0, 3.1, .35],
}, (K, J) => { corong(K, J, 'karburator', [.95, 2.3], [.15, .1], 2.24, -.1); K.add('gas', pipa([[.5, J.Y(1.7), 1.2], [.6, J.Y(1.9), 1.14], [.62, J.Y(2.5), 1.12]], .06), KNALPOT); });

/* Ciri: hidung sangat panjang runcing seperti tombak, kokpit jauh di belakang, sayap kecil dengan ujung menekuk naik, radiator di perut. Untuk ketinggian. P 8,25 × L 10,2 × T 3,3 */
pesawat('pemburu-tombak-tinggi-41', ['Pemburu hidung tombak Soviet', KP, 'Mikoyan-Gurevich MiG-3', 1941, [10.2, 8.25, 3.3]], {
  cat: { atas: '#4c5b3c', bawah: '#8fabba', spinner: '#9c3a2e' }, kamo: { warna: ['#2f352c'], n: 6, r: 1.3, benih: 3 }, k: .35, bidik: 1,
  badan: [[.66, .3, .3, .32, 1.62], [1.4, .37, .38, .44, 1.62, 2.2], [2.6, .41, .46, .52, 1.62, 2.2], [3.7, .41, .52, .54, 1.62, 2.2], [4.9, .35, .54, .46, 1.66], [6.2, .21, .36, .3, 1.74], [7.4, .09, .18, .13, 1.82], [8.1, .03, .07, .06, 1.88]],
  kipas: { z: 1.62, R: 1.5, spinner: [.305, .88] }, gas: [1.35, 2.35, 3, 1.78, .055],
  kursi: [{ s: 4.4 }], kanopi: [{ st: [[3.45, .2, 2.18, 2.3], [3.8, .31, 2.6, 2.4], [4.4, .34, 2.74, 2.3], [5.0, .3, 2.62, 2.2], [5.8, .14, 2.18]], bingkai: [3.8, 5.0], ruas: [[3.8], [5.0, 'kanopi']], geser: ['pz', 0, -.65] }],
  sayap: { st: [[.4, 2.85, 2.2, 1.2, .14], [1.6, 2.9, 2.1, 1.2, .14], [5.1, 3.55, 1.0, 1.6, .08]], r: .8, ail: [2.9, 4.7, .78], flap: [.6, 2.8, .82] }, ekor: { st: [[.05, 6.55, 1.05, 1.98, .1], [1.55, 6.8, .7, 1.98, .07]], r: .4, elev: [.2, 1.4, 7.1] },
  sirip: [{ st: [[1.76, 7.55, .5], [2.0, 7.1, 1.0], [2.35, 6.5, 1.5], [2.8, 6.95, 1.05], [3.1, 7.25, .7], [3.2, 7.45, .35]], kemudi: [1.78, 3.15, 7.55, 7.5] }],
  roda: { utama: { x: 1.4, s: 2.75, R: .33, W: .2, sa: 3.0, sumur: [.7, 3.15, .3] }, ekor: { s: 7.0, R: .13 } }, laras: [[[[.12, 1.5, 2.0], [0, 1.4, 2.03]], .35]], radiator: [[0, 4.4, 1.12, .5, 1.3, .3]], panel: [1.25, 2.5, 5.2, 6.3], garis: [[10, 1.2, 7]], pitot: [-4.4, 3.4], antena: [5.9, 2.14, 7.4, 3.15, .4],
}, (K, J) => K.ulang('corong_akar', kotak(.2, .3, .1, 0, 0, 0, .02), [[-.52, J.Y(2.9), 1.22], [.52, J.Y(2.9), 1.22]], HITAM));

/* Ciri: paling kecil dan ringan: badan ramping licin, kanopi gelembung rendah, sayap pendek, radiator tipis di perut, spinner merah-putih. P 8,5 × L 9,2 × T 2,42 */
pesawat('pemburu-kecil-lincah-44', ['Pemburu kecil lincah Soviet', KP, 'Yakovlev Yak-3', 1944, [9.2, 8.5, 2.9]], {
  cat: { atas: '#7a8489', bawah: '#9db4c0', spinner: '#a5382a' }, kamo: { warna: ['#5b656b'], n: 6, r: 1.2, benih: 33 }, k: .35, bidik: 1,
  badan: [[.62, .3, .3, .32, 1.55], [1.3, .36, .36, .46, 1.55, 2.2], [2.5, .4, .42, .54, 1.55, 2.2], [3.7, .4, .5, .52, 1.56, 2.2], [4.9, .33, .44, .44, 1.6], [6.3, .2, .3, .28, 1.68], [7.6, .08, .16, .12, 1.78], [8.35, .03, .06, .05, 1.83]],
  kipas: { z: 1.55, R: 1.5, spinner: [.305, .82] }, gas: [1.3, 2.35, 6, 1.72],
  kursi: [{ s: 3.95 }], kanopi: [{ st: [[3.0, .2, 2.08, 2.3], [3.35, .32, 2.52, 2.3], [3.95, .35, 2.68, 2.2], [4.6, .31, 2.58, 2.1], [5.5, .12, 2.08]], bingkai: [3.35, 4.6], rel: [[52, 3.0, 3.35]], ruas: [[3.38], [4.6, 'kanopi']], geser: ['pz', 0, -.65] }],
  sayap: { st: [[.4, 2.55, 2.4, 1.14, .14], [4.6, 3.2, 1.05, 1.5, .09]], r: .5, ail: [2.6, 4.3, .8], flap: [.6, 2.5, .82] }, ekor: { st: [[.05, 6.75, 1.05, 1.94, .1], [1.55, 7.05, .7, 1.94, .07]], r: .35, elev: [.2, 1.4, 7.35] },
  sirip: [{ st: [[1.7, 7.8, .5], [1.95, 7.3, 1.05], [2.3, 6.75, 1.5], [2.75, 7.2, 1.05], [3.05, 7.5, .7], [3.15, 7.7, .4]], kemudi: [1.72, 3.1, 7.8, 7.75] }],
  roda: { utama: { x: 1.25, s: 2.55, R: .33, W: .18, sa: 2.8, sumur: [.6, 2.95, .3] }, ekor: { s: 7.1, R: .13 } }, laras: [[[[.13, 1.55, 1.92]], .35]], radiator: [[0, 4.35, 1.08, .54, 1.4, .26]], panel: [1.2, 2.5, 5.2, 6.5], garis: [[8, 1.2, 7]], pitot: [-4.0, 3.1], antena: [5.6, 2.0, 7.7, 3.1, 0],
}, (K, J) => K.add('meriam_poros', silinder(.035, .16, 0, J.Y(-.04), 1.55, 'y', 12), HITAM));

/* Ciri: pemburu Prancis terbaik 1940: hidung panjang, kokpit jauh di belakang, ekor kecil, radiator menggantung di perut, garis merah tidak dipasang. P 8,6 × L 10,2 × T 2,57 */
pesawat('pemburu-prancis-40', ['Pemburu Prancis 1940', KP, 'Dewoitine D.520', 1940, [10.2, 8.6, 2.97]], {
  cat: { atas: '#5b6b72', bawah: '#a3b5bd', spinner: '#3f484c' }, kamo: { warna: ['#6b5040', '#4f5f42'], n: [5, 4], r: [1.2, 1.1], benih: 52 }, k: .3, bidik: 1,
  badan: [[.62, .29, .29, .31, 1.62], [1.4, .36, .37, .44, 1.62, 2.2], [2.6, .41, .45, .52, 1.62, 2.2], [3.9, .41, .54, .52, 1.62, 2.1], [5.0, .35, .56, .46, 1.66], [6.4, .2, .36, .3, 1.74], [7.6, .09, .18, .13, 1.82], [8.4, .03, .07, .06, 1.88]],
  kipas: { z: 1.62, R: 1.5, spinner: [.295, .82] }, gas: [1.3, 2.35, 6, 1.82],
  kursi: [{ s: 4.55 }], kanopi: [{ st: [[3.6, .2, 2.2, 2.4], [3.95, .31, 2.62, 2.5], [4.55, .34, 2.76, 2.4], [5.15, .3, 2.64, 2.3], [5.8, .15, 2.22]], bingkai: [3.95, 4.55, 5.1], ruas: [[3.95], [5.15, 'kanopi']], geser: ['pz', 0, -.65] }],
  sayap: { st: [[.4, 2.75, 2.35, 1.22, .15], [5.1, 3.3, 1.1, 1.62, .09]], r: .75, ail: [3.0, 4.7, .78], flap: [.6, 2.9, .82] }, ekor: { st: [[.05, 6.9, 1.05, 1.98, .1], [1.55, 7.15, .7, 1.98, .07]], r: .4, elev: [.2, 1.4, 7.5] },
  sirip: [{ st: [[1.76, 7.85, .5], [2.0, 7.4, 1.0], [2.3, 7.0, 1.35], [2.75, 7.35, 1.0], [3.1, 7.65, .65], [3.2, 7.85, .35]], kemudi: [1.78, 3.15, 7.9, 7.85] }],
  roda: { utama: { x: 1.42, s: 2.65, R: .34, W: .19, sa: 2.9, sumur: [.7, 3.05, .3] }, ekor: { s: 7.2, R: .13 } }, laras: [[[[2.4, 2.85, 1.42], [2.65, 2.88, 1.44]], .35]], radiator: [[0, 3.7, 1.12, .6, 1.2, .34]], panel: [1.2, 2.5, 5.3, 6.5], garis: [[8, 1.2, 7.3]], pitot: [-4.4, 3.2], antena: [5.9, 2.18, 7.85, 3.1, .3],
}, (K, J) => K.add('meriam_poros', silinder(.035, .16, 0, J.Y(-.04), 1.62, 'y', 12), HITAM));

/* Ciri: "kelabang" Italia: hidung runcing rapi, punggung tajam, sayap lebar bermeriam panjang, spinner putih-hijau. P 9,37 × L 11,85 × T 3,13 */
pesawat('pemburu-kelabang-43', ['Pemburu Italia 1943', KP, 'Fiat G.55 Centauro', 1943, [11.85, 9.37, 3.5]], {
  cat: { atas: '#a08a5c', bawah: '#a9b0ae', spinner: '#d9d6cb' }, kamo: { warna: ['#5a6340'], n: 9, r: .9, benih: 55 }, k: .3, bidik: 1,
  badan: [[.68, .32, .32, .33, 1.74], [1.5, .39, .4, .46, 1.74, 2.2], [2.8, .43, .48, .56, 1.74, 2.2], [4.0, .43, .56, .58, 1.76, 2.1], [5.2, .36, .56, .5, 1.8], [6.8, .22, .38, .33, 1.88], [8.2, .1, .2, .15, 1.96], [9.2, .03, .07, .06, 2.02]],
  kipas: { z: 1.74, R: 1.55, spinner: [.325, .9] }, gas: [1.45, 2.55, 6, 1.9],
  kursi: [{ s: 4.15 }], kanopi: [{ st: [[3.2, .22, 2.34, 2.4], [3.55, .33, 2.76, 2.5], [4.15, .355, 2.9, 2.4], [4.75, .31, 2.8, 2.3], [5.6, .14, 2.38]], bingkai: [3.55, 4.75], ruas: [[3.55], [4.7, 'kanopi']], geser: ['x', 0, -1] }],
  sayap: { st: [[.42, 2.85, 2.6, 1.3, .15], [5.925, 3.5, 1.2, 1.84, .09]], r: .7, ail: [3.5, 5.5, .8], flap: [.6, 3.4, .82] }, ekor: { st: [[.05, 7.4, 1.2, 2.14, .1], [1.9, 7.7, .8, 2.14, .07]], r: .4, elev: [.2, 1.75, 8.1] },
  sirip: [{ st: [[1.9, 8.6, .55], [2.15, 8.1, 1.1], [2.5, 7.5, 1.6], [3.0, 7.95, 1.15], [3.45, 8.35, .75], [3.6, 8.6, .4]], kemudi: [1.92, 3.54, 8.6, 8.55] }],
  roda: { utama: { x: 1.65, s: 2.75, R: .36, W: .2, sa: 3.0, sumur: [.8, 3.15, .35] }, ekor: { s: 7.9, R: .15 } }, laras: [[[[2.35, 3.0, 1.52]], .85, .026]], radiator: [[0, 4.5, 1.2, .74, 1.4, .34]], panel: [1.35, 2.7, 5.4, 6.8], garis: [[8, 1.4, 7.8]], pitot: [-5.1, 3.5],
}, (K, J) => { K.poros.kanopi = [0, 2.3, -J.Y(4.7)]; K.gerak.kanopi = ['x', 0, -.9]; corong(K, J, 'corong_kiri', [2.4, 3.2], [.09, .1], 1.36); });

/* Ciri: sayap CAMAR di atas badan bertopang tiang, kokpit terbuka, mesin radial bercincin dengan silinder terlihat, roda tetap bersilang. Lawan pertama Luftwaffe 1 September 1939. P 7,55 × L 10,72 × T 2,85 */
pesawat('pemburu-camar-polandia-34', ['Pemburu sayap camar Polandia', KP, 'PZL P.11c', 1934, [10.72, 7.55, 2.85]], {
  cat: { atas: '#5a5e40', bawah: '#8fa5b0' }, k: .2, bidik: 1, o: 2.4,
  badan: [[1.05, .45, .45, .47, 1.5], [1.8, .44, .47, .5, 1.5, 2.1], [2.8, .39, .52, .48, 1.52, 2.1], [3.9, .31, .46, .4, 1.56], [5.3, .19, .3, .25, 1.64], [6.6, .08, .15, .11, 1.72], [7.4, .02, .05, .05, 1.78]],
  mesin: { s: .5, z: 1.5, R: .6, L: .5, mulut: .5, n: 9, sirip: 0, ekor: .59 }, kipas: { s: .3, z: 1.5, R: 1.36, n: 2, kayu: 1, spinner: [.1, .22] },
  kursi: [{ s: 3.15, angin: [2.52, .5, .28], depan: .72 }], sandaran: [[3.52, 1.9, .34]],
  sayap: { st: [[.12, 1.55, 1.35, 1.99, .12], [.45, 1.5, 1.45, 2.14, .13], [1.3, 1.45, 1.75, 2.36, .13], [3.2, 1.6, 1.85, 2.3, .12], [5.36, 1.95, 1.4, 2.2, .1]], r: .3, g: .4, ail: [2.6, 5.0, .78] }, ekor: { st: [[.05, 6.1, 1.1, 1.92, .09], [1.65, 6.35, .75, 1.92, .07]], r: .4, elev: [.15, 1.5, 6.7] },
  sirip: [{ st: [[1.7, 6.95, .6], [2.0, 6.4, 1.1], [2.35, 6.45, 1.05], [2.65, 6.65, .75], [2.75, 6.8, .45]], kemudi: [1.72, 2.72, 7.0, 6.95] }],
  roda: { utama: { x: .92, s: 1.65, R: .34, W: .17, xa: .34, sa: 1.95, za: 1.18, pintu: 0, r: .04 }, ekor: { s: 6.5, tongkat: 1 } }, laras: [[[[.44, 1.5, 1.62]], .6, .02]], panel: [1.3, 2.2, 4.2, 5.4], garis: [[20, 1.2, 6.4]], lampu: 0, pitot: [4.4, 1.9],
}, (K, J) => { tiang(K, J, 'topang_depan', [.36, 1.85, 1.22], [2.75, 1.98, 2.24]); tiang(K, J, 'topang_belakang', [.36, 2.75, 1.22], [2.75, 2.75, 2.24]); K.add('silang_kaki', `${pipa([[-.8, J.Y(1.7), .5], [.34, J.Y(1.95), 1.14]], .025)} | add(${pipa([[.8, J.Y(1.7), .5], [-.34, J.Y(1.95), 1.14]], .025)})`, LOGAM); K.ulang('gas', pipa([[0, 0, 0], [0, .16, 0]], .03), lingkar(9, .5, (c, s) => [c, J.Y(.98), 1.5 + s]), KNALPOT); });

/* Ciri: pemburu baling-baling tercepat: badan ramping di belakang mesin radial besar, LIMA bilah, spinner besar, sayap lonjong rapi, kait di bawah ekor. Terbang di Korea; dipakai Belanda. P 10,57 × L 11,7 × T 4,9 */
pesawat('pemburu-amuk-laut-47', ['Pemburu kapal induk terakhir', KP, 'Hawker Sea Fury FB.11 (dipakai AL Belanda)', 1947, [11.7, 10.57, 4.9]], {
  cat: { atas: '#5e686c', bawah: '#a9b8b4', spinner: '#5e686c' }, k: .1, bidik: 1,
  badan: [[1.75, .62, .62, .66, 2.3, 2.05], [2.5, .59, .62, .74, 2.3, 2.1], [3.7, .52, .68, .74, 2.3, 2.1], [4.8, .44, .68, .62, 2.32], [6.4, .3, .48, .42, 2.38], [8.4, .14, .26, .2, 2.46], [10.1, .03, .1, .08, 2.54]],
  mesin: { s: .95, z: 2.3, R: .67, L: 1.0, mulut: .42, n: 9, baris: 2, sirip: 0 }, kipas: { s: .62, z: 2.3, R: 1.95, n: 5, lebar: .3, spinner: [.36, .8] },
  kursi: [{ s: 4.35 }], kanopi: [{ st: [[3.4, .24, 2.98, 2.3], [3.75, .35, 3.46, 2.3], [4.35, .38, 3.64, 2.2], [5.05, .34, 3.54, 2.1], [6.1, .12, 2.92]], bingkai: [3.75], rel: [[52, 3.4, 3.75]], ruas: [[3.78], [6.1, 'kanopi']], geser: ['pz', 0, -.75] }],
  sayap: { st: [[.42, 2.75, 3.0, 1.76, .15], [2.2, 2.85, 2.65, 1.78, .14], [5.85, 3.55, 1.3, 2.18, .09]], r: .75, ail: [3.6, 5.4, .8], flap: [.6, 3.5, .8] }, ekor: { st: [[.05, 8.4, 1.4, 2.68, .1], [2.15, 8.75, .85, 2.68, .07]], r: .45, elev: [.2, 2.0, 9.25] },
  sirip: [{ st: [[2.35, 9.85, .55], [2.65, 9.2, 1.25], [3.0, 8.4, 1.95], [3.6, 8.9, 1.45], [4.2, 9.3, 1.0], [4.42, 9.6, .5]], kemudi: [2.37, 4.36, 9.85, 9.75] }],
  roda: { utama: { x: 2.1, s: 2.9, R: .43, W: .22, xa: 2.2, sa: 3.2, sumur: [1.0, 3.35, .6] }, ekor: { s: 8.9, R: .16 } }, laras: [[[[2.75, 3.1, 1.86], [3.05, 3.15, 1.89]], .55, .026]], muatan: [['tangki', 1.6, 3.0, 1.18, .28, 2.5], ['roket', 3.6, 3.0, 1.72, 2, .5, .04]], panel: [2.0, 2.9, 5.2, 6.6, 8], garis: [[8, 2, 8.4]], pitot: [-5.2, 3.3], antena: [6.3, 2.9, 9.4, 4.35, .3],
}, (K, J) => { K.add('kait', pipa([[0, J.Y(8.9), 2.22], [0, J.Y(10.25), 2.36], [0, J.Y(10.4), 2.26]], .025), GELAP); DUA.forEach(([s, n]) => K.ulang('gas_' + n, pipa([[0, 0, 0], [s * .05, .16, 0]], .035), deret(-32, 28, 7).map(d => { const p = J.titik(2.02, s > 0 ? d : 180 - d); return p; }), KNALPOT)); });

/* ================= sayap ganda 1930-an ================= */
/* Ciri: pemburu sayap ganda terakhir Inggris: kanopi TERTUTUP, mesin radial berkerah, dua petak tiang, kaki roda tunggal tanpa sepatu. Iman, Harapan, dan Kasih membela Malta 1940. P 8,36 × L 9,83 × T 3,58 */
pesawat('pemburu-sayap-ganda-tertutup-37', ['Pemburu sayap ganda berkanopi', KP, 'Gloster Gladiator Mk II', 1937, [9.83, 8.36, 3.58]], {
  cat: { atas: '#4a5539', bawah: '#a3a890' }, kamo: { warna: ['#6e5d40'], n: 5, r: 1.3, benih: 37 }, k: .4, bidik: 1, o: 2.5,
  badan: [[1.2, .52, .52, .54, 1.72], [1.9, .46, .5, .54, 1.72, 2.2], [3.0, .4, .54, .52, 1.74, 2.2], [4.0, .37, .6, .48, 1.78], [5.2, .27, .46, .38, 1.84], [6.8, .13, .24, .18, 1.94], [8.1, .03, .08, .07, 2.02]],
  mesin: { s: .5, z: 1.72, R: .63, L: .8, mulut: .47, n: 9, bibir: '#8b6b3e' }, kipas: { s: .28, z: 1.72, R: 1.6, n: 2, kayu: 1, spinner: [.12, .26] },
  kursi: [{ s: 3.75 }], kanopi: [{ st: [[2.85, .24, 2.34, 2.4], [3.2, .33, 2.76, 2.5], [3.75, .35, 2.9, 2.4], [4.35, .3, 2.76, 2.3], [5.0, .16, 2.36]], bingkai: [3.2, 3.75, 4.3], ruas: [[3.2], [4.3, 'kanopi']], geser: ['pz', 0, -.6] }],
  sayapatas: { st: [[.02, 1.5, 1.65, 2.92, .1], [4.915, 1.55, 1.6, 3.08, .1]], r: .55, ail: [2.6, 4.5, .78], rusuk: deret(.8, 4.2, 7) }, sayap: { st: [[.4, 2.15, 1.6, 1.32, .1], [4.915, 2.25, 1.55, 1.5, .1]], r: .55, ail: [2.6, 4.5, .78], rusuk: deret(.8, 4.2, 7) },
  rangka: { petak: [[3.1, 3.1]], warna: '#6b705c', xDalam: [.45, .4] }, kabane: [[1.8, .32, 1.75, .5], [2.75, .32, 2.7, .5]], ekor: { st: [[.05, 6.7, 1.25, 2.1, .09], [1.75, 6.95, .85, 2.1, .07]], r: .45, elev: [.15, 1.6, 7.45] },
  sirip: [{ st: [[1.85, 7.6, .65], [2.15, 7.0, 1.2], [2.6, 7.0, 1.2], [3.05, 7.3, .85], [3.2, 7.5, .5]], kemudi: [1.87, 3.15, 7.75, 7.7] }],
  roda: { utama: { x: .98, s: 1.95, R: .36, W: .2, xa: .42, sa: 2.35, za: 1.3, pintu: 0, r: .06 }, ekor: { s: 7.1, R: .13 } }, laras: [[[[.44, 1.8, 1.82]], .5], [[[2.2, 2.35, 1.3]], .5]], panel: [1.5, 2.4], garis: [[40, 4.6, 7.7], [15, 4.6, 7.7], [-12, 2.6, 7.7]], pitot: [-3.2, 1.55, 2.2], lampuMasuk: .05,
}, K => 0);

/* Ciri: pemburu sayap ganda Italia dengan tiang silang zig-zag tanpa kawat, sayap bawah jauh lebih pendek, roda besar bersepatu, kokpit terbuka. Yang terakhir menang duel di dunia. P 8,25 × L 9,7 × T 3,59 */
pesawat('pemburu-elang-italia-40', ['Pemburu sayap ganda Italia', KP, 'Fiat CR.42 Falco', 1940, [9.7, 8.25, 3.59]], {
  cat: { atas: '#a08a5c', bawah: '#a9b0ae' }, kamo: { warna: ['#5a6340'], n: 9, r: .8, benih: 42 }, k: .35, bidik: 1, o: 2.4,
  badan: [[1.35, .56, .56, .58, 1.72], [2.1, .5, .54, .58, 1.72, 2.1], [3.2, .43, .58, .54, 1.74, 2.1], [4.4, .33, .5, .44, 1.8], [6, .2, .32, .27, 1.88], [7.3, .08, .17, .12, 1.96], [8.1, .03, .06, .05, 2.02]],
  mesin: { s: .55, z: 1.72, R: .6, L: .95, mulut: .4, n: 7, baris: 2, sirip: 14 }, kipas: { s: .36, z: 1.72, R: 1.42, spinner: [.2, .48] },
  kursi: [{ s: 3.6, angin: [2.95, .5, .28], depan: .7 }], sandaran: [[3.98, 2.6, .38]],
  sayapatas: { st: [[.02, 1.75, 1.75, 2.92, .11], [4.85, 1.95, 1.45, 2.92, .1]], r: .6, ail: [2.4, 4.4, .78] }, sayap: { st: [[.42, 2.45, 1.45, 1.3, .11], [3.25, 2.55, 1.25, 1.42, .1]], r: .5 },
  rangka: { petak: [[2.35, 2.75]], bentuk: 'V', kawatnya: false, warna: '#8a8468', c: .1 }, kabane: [[2.0, .34, 2.0, .6], [2.85, .36, 2.95, .6]], ekor: { st: [[.05, 6.55, 1.3, 2.1, .09], [1.7, 6.85, .85, 2.1, .07]], r: .4, elev: [.15, 1.55, 7.3] },
  sirip: [{ st: [[1.86, 7.55, .65], [2.15, 7.0, 1.2], [2.55, 6.75, 1.4], [2.95, 7.1, 1.0], [3.15, 7.4, .6]], kemudi: [1.88, 3.1, 7.65, 7.6] }],
  roda: { utama: { jenis: 'sepatu', x: 1.02, s: 1.85, R: .36, W: .18, xa: .85, za: 1.34, sa: 2.6, tiang: [.42, .14], ekor: 2.1 }, ekor: { s: 7.0, R: .13 } }, laras: [[[[.17, 1.5, 2.24]], .35]], panel: [1.55, 2.5], garis: [[30, 4.6, 7.6], [0, 3.5, 7.6]], pitot: [4.1, 1.85],
}, (K, J) => { const q = J.st; DUA.forEach(([s, n]) => K.add('tiang_dalam_' + n, `${tiangLicin([s * 2.3, J.Y(3.0), 1.4], [s * 1.35, J.Y(2.15), 2.9], .1, .035)} | add(${tiangLicin([s * 2.3, J.Y(3.1), 1.4], [s * 1.35, J.Y(3.05), 2.9], .1, .035)})`, CAT('#8a8468', .6))); K.add('corong_minyak', kotak(.24, .4, .16, 0, J.Y(1.7), 1.14, .04), J.A); });

/* Ciri: "si camar": sayap ganda dengan sayap atas MENEKUK CAMAR ke badan supaya pilot bisa melihat, badan tong pendek, roda BISA dilipat. P 6,17 × L 10 × T 2,8 */
pesawat('pemburu-camar-ganda-39', ['Pemburu sayap ganda camar', KP, 'Polikarpov I-153 Chaika', 1939, [10.0, 6.17, 2.8]], {
  cat: { atas: '#4c5b3c', bawah: '#8fabba' }, k: .3, bidik: 1, o: 2.0,
  badan: [[1.05, .55, .55, .57, 1.5], [1.7, .52, .56, .58, 1.5, 2.1], [2.6, .44, .56, .52, 1.52, 2.1], [3.5, .33, .48, .4, 1.56], [4.6, .19, .3, .25, 1.62], [5.6, .07, .14, .1, 1.7], [6.1, .02, .05, .04, 1.74]],
  mesin: { s: .45, z: 1.5, R: .58, L: .65, mulut: .3, n: 9, sirip: 10 }, kipas: { s: .3, z: 1.5, R: 1.4, n: 2, spinner: [.16, .38] },
  kursi: [{ s: 2.85, angin: [2.3, .46, .26], depan: .62 }], sandaran: [[3.18, 1.7, .3]],
  sayapatas: { st: [[.22, 1.25, 1.35, 1.95, .1], [.55, 1.2, 1.5, 2.22, .11], [1.0, 1.15, 1.65, 2.42, .11], [5.0, 1.35, 1.4, 2.44, .1]], r: .6, ail: [2.2, 4.4, .78], rusuk: deret(1.3, 4.2, 6) }, sayap: { st: [[.4, 1.75, 1.35, 1.1, .11], [3.75, 1.85, 1.2, 1.24, .1]], r: .5, rusuk: deret(.9, 3.0, 5) },
  rangka: { petak: [[2.55, 2.85]], bentuk: 'I', warna: '#4c5b3c', xDalam: [.45, 1.0] }, ekor: { st: [[.05, 4.9, 1.05, 1.86, .09], [1.35, 5.15, .75, 1.86, .07]], r: .4, elev: [.15, 1.2, 5.5] },
  sirip: [{ st: [[1.62, 5.65, .5], [1.9, 5.1, 1.0], [2.25, 5.05, 1.05], [2.6, 5.3, .75], [2.72, 5.5, .4]], kemudi: [1.64, 2.68, 5.7, 5.65] }],
  roda: { utama: { x: .8, s: 1.55, R: .35, W: .17, xa: .62, sa: 1.95, za: 1.12, pintu: [.36, .5, 1.0], r: .04 }, ekor: { s: 5.3, R: .1, W: .07 } }, laras: [[[[.17, 1.2, 1.95], [.38, 1.25, 1.7]], .3]], muatan: [['roket', 1.7, 1.7, .95, 3, .42, .02]], panel: [1.25, 2.1], garis: [[20, 3.0, 5.5], [-10, 2.2, 5.5]], pitot: [-4.6, 1.5, 2.44], lampuMasuk: .05,
}, (K, J) => K.ulang('gas', pipa([[0, 0, 0], [0, .14, 0]], .03), lingkar(9, .52, (c, s) => [c, J.Y(1.12), 1.5 + s]), KNALPOT));

/* Ciri: pengintai-pengebom sayap ganda KNIL: hidung mesin sebaris runcing, dua kokpit terbuka, sayap atas jauh lebih besar, tiang N, roda tetap. Dipakai di Hindia Belanda 1937–1942. P 9,2 × L 12 × T 3,3 */
pesawat('pengintai-sayap-ganda-knil-37', ['Pengintai sayap ganda KNIL', KL, 'Fokker C.X (dipakai KNIL 1937–1942)', 1937, [12.0, 9.2, 3.3]], {
  cat: { atas: '#57604a', bawah: '#8d948d', spinner: '#33362f' }, k: .35, o: 2.9,
  badan: [[.35, .22, .22, .24, 1.62, 2.4], [1.0, .33, .36, .46, 1.62, 2.8], [2.2, .4, .46, .56, 1.62, 3], [3.5, .42, .5, .56, 1.64, 3], [5.2, .38, .48, .48, 1.68, 2.8], [7, .22, .32, .3, 1.78, 2.5], [8.4, .08, .15, .12, 1.88], [9.1, .02, .05, .05, 1.94]],
  kipas: { s: .32, z: 1.62, R: 1.55, n: 2, spinner: [.22, .5], kayu: 1 }, gas: [1.05, 1.95, 6, 1.86],
  kursi: [{ s: 3.45, angin: [2.78, .56, .28], depan: .75 }, { s: 4.95, hadap: 180, angin: [4.4, .1, 0], depan: .5, belakang: .5 }], tembak: [{ jenis: 'cincin', id: 'mgbelakang', s: 4.95, R: .37, piringan: 1, L: .85, maju: .4 }],
  sayapatas: { st: [[.02, 1.9, 1.9, 2.86, .11], [6.0, 2.25, 1.35, 2.98, .09]], r: .8, ail: [3.3, 5.5, .78], rusuk: deret(.8, 5.0, 8) }, sayap: { st: [[.42, 2.55, 1.35, 1.2, .11], [4.4, 2.85, 1.0, 1.4, .1]], r: .6, rusuk: deret(.8, 3.6, 6) },
  rangka: { petak: [[3.3, 3.75]], bentuk: 'N', warna: '#57604a', xDalam: [.45, .6] }, kabane: [[2.1, .3, 2.1, .6], [3.0, .3, 3.2, .6]], ekor: { st: [[.05, 7.2, 1.35, 1.98, .09], [1.85, 7.55, .85, 1.98, .07]], r: .45, elev: [.15, 1.7, 8.05] },
  sirip: [{ st: [[1.8, 8.35, .7], [2.1, 7.7, 1.35], [2.5, 7.6, 1.4], [2.95, 7.95, 1.0], [3.12, 8.2, .6]], kemudi: [1.82, 3.08, 8.5, 8.45] }],
  roda: { utama: { x: .98, s: 2.2, R: .4, W: .19, xa: .42, sa: 2.6, za: 1.16, pintu: 0, r: .055 }, ekor: { s: 7.7, tongkat: 1 } }, laras: [[[[.16, 1.3, 2.05]], .35]], radiator: [[0, 2.55, 1.1, .5, .85, .4]], muatan: [['bom', 1.75, 2.5, .9, .1, .9], ['bom', 2.35, 2.55, .92, .1, .9]], panel: [.9, 2.0, 2.85], garis: [[42, 5.6, 8.4], [-42, 3, 8.4], [15, 1, 2.7]], pitot: [-4.6, 2.35, 2.95],
}, (K, J) => K.add('kabel_kemudi', kawat([[-.35, J.Y(6.2), 1.95], [-.12, J.Y(8.3), 2.1]], [[.35, J.Y(6.2), 1.95], [.12, J.Y(8.3), 2.1]]), BESI));

/* ================= serang, torpedo, kerja sama darat ================= */
/* Ciri: "si buas": badan gemuk pendek dengan EKOR RAKSASA, kanopi panjang dua awak, empat bilah, bom di perut, biru laut tiga warna. P 11,18 × L 15,16 × T 4,01 */
pesawat('penukik-ekor-besar-43', ['Pengebom tukik ekor besar', KS, 'Curtiss SB2C-4 Helldiver', 1943, [15.16, 11.18, 4.6]], {
  cat: { atas: '#2f4257', bawah: '#c9cdc8', ekor: '#2f4257' }, k: .25, bidik: 1,
  badan: [[1.65, .69, .69, .74, 2.2, 2.05], [2.6, .67, .72, .86, 2.2, 2.2], [4.0, .6, .76, .88, 2.2, 2.2], [5.6, .52, .74, .78, 2.24, 2.2], [7.2, .4, .56, .56, 2.3], [9, .2, .34, .3, 2.4], [10.9, .04, .1, .09, 2.52]],
  mesin: { s: .75, z: 2.2, R: .74, L: 1.05, mulut: .52, n: 7, baris: 2, sirip: 14 }, kipas: { s: .48, z: 2.2, R: 1.86, n: 4, lebar: .3, spinner: [.18, .46] },
  kursi: [{ s: 3.95 }, { s: 6.3, hadap: 180 }], kanopi: [{ st: [[2.95, .3, 2.98, 2.4], [3.35, .4, 3.4, 2.5], [4.1, .42, 3.52, 2.4], [5.2, .4, 3.46, 2.3], [6.3, .37, 3.38, 2.3], [7.0, .24, 2.98]], bingkai: [3.35, 4.0, 4.75, 5.3, 5.8], ruas: [[3.38], [4.8, 'kanopi'], [5.8], [7.0, 'kanopib']], geser: ['pz', 0, -.7], gerak: { kanopib: ['pz', 0, .5] } }],
  tembak: [{ jenis: 'bola', id: 'mgbelakang', s: 6.95, z: 3.2, L: .8 }],
  sayap: { st: [[.55, 2.95, 3.6, 1.62, .15], [1.9, 3.0, 3.4, 1.6, .15], [7.58, 4.05, 1.5, 2.1, .09]], r: .9, ail: [4.4, 6.9, .8], flap: [.8, 4.3, .78] }, ekor: { st: [[.05, 8.75, 1.7, 2.62, .1], [2.7, 9.25, 1.0, 2.62, .07]], r: .5, elev: [.2, 2.5, 9.8] },
  sirip: [{ st: [[2.3, 10.3, .75], [2.65, 9.6, 1.5], [3.0, 8.0, 3.0], [3.6, 8.6, 2.3], [4.3, 9.1, 1.6], [4.75, 9.5, 1.05], [4.88, 9.75, .6]], kemudi: [2.32, 4.8, 10.3, 10.15] }],
  roda: { utama: { x: 1.95, s: 3.0, R: .42, W: .24, sa: 3.4, sumur: [.95, 3.65, .5] }, ekor: { s: 9.5, R: .16 } }, laras: [[[[2.6, 3.05, 1.68]], .6, .026]], muatan: [['bom', 0, 2.75, 1.05, .24, 1.8], ['bom', 3.3, 3.2, 1.38, .14, 1.2]], panel: [1.9, 2.8, 7.4, 8.8], garis: [[-8, 1.9, 9.6]], pitot: [-6.8, 3.7], antena: [2.75, 2.92, 9.6, 4.75, .5],
}, (K, J) => K.add('kait', pipa([[0, J.Y(9.4), 2.16], [0, J.Y(10.7), 2.38], [0, J.Y(10.85), 2.28]], .025), GELAP));

/* Ciri: penerus Kate: badan ramping, baling empat bilah, sirip tegak MENDONGAK KE DEPAN khas, torpedo digantung agak ke kanan, tiga awak di kanopi panjang. P 10,87 × L 14,89 × T 3,8 */
pesawat('torpedo-gunung-surga-43', ['Pesawat torpedo kapal induk Jepang 1943', KS, 'Nakajima B6N2 Tenzan', 1943, [14.89, 10.87, 3.8]], {
  cat: { atas: '#3f4d3a', bawah: '#a9ada6', hidung: '#2b2d30', spinner: '#6a5648' }, k: .25, bidik: 1,
  badan: [[1.5, .64, .64, .68, 2.05, 2.05], [2.4, .62, .64, .74, 2.05, 2.1], [3.8, .56, .68, .72, 2.06, 2.1], [5.6, .46, .64, .62, 2.1], [7.4, .32, .46, .44, 2.16], [9.2, .15, .27, .22, 2.24], [10.6, .03, .1, .08, 2.32]],
  mesin: { s: .75, z: 2.05, R: .67, L: 1.0, mulut: .46, n: 7, baris: 2 }, kipas: { s: .5, z: 2.05, R: 1.7, n: 4, lebar: .28, spinner: [.24, .58] },
  kursi: [{ s: 3.7 }, { s: 4.95, peran: 'navigator', panel: false, depan: .55 }, { s: 6.2, hadap: 180 }], kanopi: [{ st: [[2.75, .28, 2.74, 2.4], [3.15, .37, 3.16, 2.5], [3.9, .385, 3.26, 2.4], [5.0, .37, 3.22, 2.4], [6.2, .34, 3.14, 2.3], [6.9, .2, 2.76]], bingkai: [3.15, 3.75, 4.35, 5.0, 5.6, 6.2], ruas: [[3.15], [4.35, 'kanopi'], [6.2], [6.9, 'kanopib']], geser: ['pz', 0, -.6], gerak: { kanopib: ['pz', 0, .4] } }],
  tembak: [{ jenis: 'bola', id: 'mgbelakang', s: 6.85, z: 2.98, L: .8 }],
  sayap: { st: [[.5, 2.8, 2.95, 1.55, .15], [2.2, 2.85, 2.75, 1.55, .15], [7.445, 3.65, 1.3, 2.2, .09]], r: .9, ail: [4.4, 6.8, .8], flap: [.8, 4.3, .78] }, ekor: { st: [[.05, 8.7, 1.5, 2.42, .1], [2.6, 9.15, .85, 2.42, .07]], r: .5, elev: [.2, 2.4, 9.6] },
  sirip: [{ st: [[2.12, 9.9, .6], [2.4, 9.25, 1.35], [2.7, 8.75, 1.85], [3.3, 8.75, 1.75], [3.9, 8.85, 1.4], [4.15, 9.05, .9]], kemudi: [2.14, 4.08, 10.0, 9.8] }],
  roda: { utama: { x: 2.35, s: 2.85, R: .42, W: .22, sa: 3.2, sumur: [1.2, 3.4, .5] }, ekor: { s: 9.2, R: .15 }, sudut: .13 }, muatan: [['torpedo', 0, 2.1, 1.17, .225, 5.3]], panel: [1.75, 2.6, 7.1, 8.5], garis: [[8, 1.7, 9.4]], pitot: [-6.7, 3.3], antena: [2.7, 2.68, 9.3, 4.0, .5],
}, (K, J) => { DUA.forEach(([s, n]) => K.add('gas_' + n, pipa([[s * .56, J.Y(1.95), 1.8], [s * .68, J.Y(2.15), 1.78], [s * .68, J.Y(2.7), 1.74]], .075), KNALPOT)); });

/* Ciri: "Guntei": pesawat serang ringan Jepang, roda tetap BERSEPATU, dua awak di kanopi panjang, badan sederhana. Dipakai AURI: ikut serangan udara pertama 29 Juli 1947. P 9,21 × L 12,1 × T 2,73 */
pesawat('serang-guntei-40', ['Pesawat serang Guntei', KS, 'Mitsubishi Ki-51 (Guntei, dipakai AURI 29 Juli 1947)', 1940, [12.1, 9.21, 3.1]], {
  cat: { atas: '#5c6a48', bawah: '#a9ada6' }, k: .25, bidik: 1,
  badan: [[1.3, .56, .56, .6, 1.72, 2.05], [2.1, .54, .56, .64, 1.72, 2.1], [3.4, .48, .62, .62, 1.74, 2.1], [4.9, .4, .56, .52, 1.78], [6.4, .26, .38, .36, 1.84], [7.9, .11, .22, .16, 1.92], [9.0, .03, .08, .06, 1.98]],
  mesin: { s: .6, z: 1.72, R: .59, L: .85, mulut: .42, n: 7, baris: 2 }, kipas: { s: .36, z: 1.72, R: 1.42, spinner: [.17, .44] },
  kursi: [{ s: 3.3 }, { s: 5.0, hadap: 180 }], kanopi: [{ st: [[2.4, .26, 2.32, 2.4], [2.75, .36, 2.76, 2.5], [3.4, .375, 2.86, 2.4], [4.3, .36, 2.84, 2.4], [5.1, .33, 2.8, 2.3], [5.75, .22, 2.4]], bingkai: [2.75, 3.3, 3.85, 4.35, 4.9], ruas: [[2.75], [3.85, 'kanopi'], [4.7], [5.75, 'kanopib']], geser: ['pz', 0, -.6], gerak: { kanopib: ['pz', 0, .4] } }],
  tembak: [{ jenis: 'bola', id: 'mgbelakang', s: 5.7, z: 2.62, L: .75 }],
  sayap: { st: [[.45, 2.3, 2.7, 1.26, .15], [1.7, 2.32, 2.6, 1.24, .15], [6.05, 3.1, 1.15, 1.78, .09]], r: .8, ail: [3.6, 5.5, .8], flap: [.7, 3.5, .8] }, ekor: { st: [[.05, 7.25, 1.3, 2.1, .1], [2.1, 7.6, .8, 2.1, .07]], r: .45, elev: [.2, 1.95, 8.0] },
  sirip: [{ st: [[1.85, 8.35, .55], [2.1, 7.75, 1.2], [2.45, 7.3, 1.55], [2.95, 7.7, 1.1], [3.3, 8.0, .7], [3.42, 8.2, .4]], kemudi: [1.87, 3.36, 8.35, 8.3] }],
  roda: { utama: { jenis: 'sepatu', x: 1.65, s: 2.15, R: .36, W: .18, za: 1.28, sa: 2.7, tiang: [.62, .18], ekor: 2.1 }, ekor: { s: 7.7, R: .13 } }, laras: [[[[2.35, 2.4, 1.42]], .35]], muatan: [['bom', 2.7, 2.6, 1.06, .11, 1.0], ['bom', 3.3, 2.7, 1.12, .11, 1.0]], panel: [1.5, 2.4, 5.9, 7], garis: [[8, 1.5, 7.8]], pitot: [-5.4, 2.85], antena: [2.3, 2.26, 7.9, 3.35, .5],
});

/* Ciri: pemburu dua awak kapal induk: radiator dagu bundar, sayap lonjong lebar bermeriam empat, kaca navigator jauh di belakang, sirip segitiga. Dipakai AL Belanda di Indonesia 1946–1949. P 11,46 × L 13,56 × T 4,14 */
pesawat('serang-kunang-laut-44', ['Pemburu dua awak kapal induk', KS, 'Fairey Firefly FR.1 (dipakai AL Belanda di Indonesia 1946–1949)', 1944, [13.56, 11.46, 4.14]], {
  cat: { atas: '#4c565a', bawah: '#a9b8b4', spinner: '#4c565a' }, kamo: { warna: ['#5a6250'], n: 5, r: 1.8, benih: 44 }, k: .15, bidik: 1,
  badan: [[.78, .36, .36, .62, 2.08, 2, 2.3], [1.2, .41, .4, .76, 2.08, 2, 2.3], [2.4, .48, .5, .72, 2.08, 2.2], [3.8, .5, .6, .66, 2.1, 2.2], [5.4, .46, .58, .6, 2.12, 2.1], [7, .36, .5, .46, 2.16], [9, .18, .3, .24, 2.24], [11.1, .03, .1, .08, 2.34]],
  kipas: { z: 2.08, R: 1.97, lebar: .36, spinner: [.36, 1.02] }, gas: [1.55, 2.75, 6, 2.34, .042],
  kursi: [{ s: 4.0 }, { s: 6.75, peran: 'navigator', panel: false, depan: .5 }], kanopi: [{ st: [[3.05, .25, 2.7, 2.3], [3.45, .36, 3.16, 2.4], [4.05, .38, 3.32, 2.3], [4.7, .34, 3.2, 2.2], [5.4, .18, 2.74]], bingkai: [3.45, 4.7], ruas: [[3.48], [4.7, 'kanopi']], geser: ['pz', 0, -.7] }, { st: [[6.05, .25, 2.72, 2.4], [6.4, .33, 3.12, 2.4], [6.8, .34, 3.18, 2.3], [7.4, .2, 2.72]], bingkai: [6.4, 6.9], rel: [90, 45], poros: { kanopib: [0, 2.7, -4.0] } }],
  sayap: { elips: [.45, 6.78, 3.3, 3.9], z: 1.5, dih: .08, pangkat: .42, t0: .15, akar: [[.02, 2.95, 3.35, 1.5]], ail: [3.9, 6.1, .78], flap: [.7, 3.8, .78] }, ekor: { st: [[.05, 8.95, 1.6, 2.46, .1], [2.35, 9.35, .95, 2.46, .07]], r: .5, elev: [.2, 2.15, 9.95] },
  sirip: [{ st: [[2.15, 10.45, .75], [2.45, 9.8, 1.4], [2.85, 8.9, 2.15], [3.4, 9.3, 1.7], [3.95, 9.7, 1.2], [4.2, 10.0, .7]], kemudi: [2.17, 4.12, 10.45, 10.4] }],
  roda: { utama: { x: 2.0, s: 3.15, R: .42, W: .23, sa: 3.5, sumur: [1.0, 3.75, .5] }, ekor: { s: 9.6, R: .16 } }, laras: [[[[2.85, 3.1, 1.68], [3.2, 3.16, 1.71]], .85, .028]], muatan: [['roket', 3.9, 3.1, 1.58, 4, .38, .03]], panel: [1.4, 2.95, 5.6, 7.7, 9.2], garis: [[12, 1.5, 9.8]], pitot: [-6.2, 3.6], antena: [5.55, 2.68, 9.9, 4.1, .4],
}, (K, J) => { K.add('mulut_radiator', silinder(.27, .03, 0, J.Y(.775), 1.8, 'y', 24), HITAM); K.add('kait', pipa([[0, J.Y(9.6), 1.98], [0, J.Y(10.9), 2.2], [0, J.Y(11.0), 2.1]], .025), GELAP); });

/* Ciri: sayap tinggi berpinggang sempit bertopang V, SEPATU RODA RAKSASA dengan sirip bom kecil, kabin kaca tinggi, bisa mendarat di lapangan pendek untuk menjemput agen rahasia. P 9,29 × L 15,24 × T 4,42 */
pesawat('pengintai-sepatu-besar-38', ['Pengintai penjemput agen', KL, 'Westland Lysander Mk III', 1938, [15.24, 9.29, 4.42]], {
  cat: { atas: '#4a5539', bawah: '#33362f' }, kamo: { warna: ['#6e5d40'], n: 6, r: 1.6, benih: 38 }, k: .2, bidik: 0,
  badan: [[1.35, .6, .6, .64, 2.1, 2.05], [2.1, .56, .6, .72, 2.1, 2.2], [3.3, .46, .62, .76, 2.1, 2.3], [4.8, .4, .6, .66, 2.12, 2.2], [6.4, .28, .42, .44, 2.18], [8, .13, .24, .2, 2.28], [9.15, .03, .08, .07, 2.36]],
  mesin: { s: .6, z: 2.1, R: .66, L: .85, mulut: .5, n: 9, sirip: 12, bibir: '#8b6b3e' }, kipas: { s: .36, z: 2.12, R: 1.75, spinner: [.16, .4] },
  kursi: [{ s: 3.05 }, { s: 5.0, hadap: 180, belakang: .55 }], kanopi: [{ st: [[2.1, .26, 2.72, 2.8], [2.45, .4, 3.28, 3.2], [3.1, .42, 3.52, 3.2], [4.2, .4, 3.5, 3], [5.1, .37, 3.36, 2.8], [5.9, .24, 2.74]], bingkai: [2.45, 3.5, 4.7], rel: [90, 40], ruas: [[2.45], [3.5, 'kanopi'], [4.7], [5.9, 'kanopib']], geser: ['pz', 0, -.6], gerak: { kanopib: ['pz', 0, .4] } }],
  tembak: [{ jenis: 'bola', id: 'mgbelakang', s: 5.8, z: 3.05, L: .75 }],
  sayap: { st: [[.05, 2.45, 1.25, 3.46, .09], [.5, 2.4, 1.35, 3.46, .1], [2.9, 2.0, 2.25, 3.5, .12], [3.4, 2.02, 2.25, 3.51, .12], [7.62, 2.75, 1.2, 3.6, .09]], r: .5, ail: [4.6, 7.0, .8], flap: [1.6, 4.5, .78] }, ekor: { st: [[.05, 7.15, 1.45, 2.5, .1], [1.95, 7.5, .95, 2.5, .07]], r: .45, elev: [.2, 1.8, 8.1] },
  sirip: [{ st: [[2.18, 8.4, .65], [2.5, 7.8, 1.25], [2.9, 7.3, 1.65], [3.5, 7.7, 1.25], [4.0, 8.05, .8], [4.15, 8.3, .45]], kemudi: [2.2, 4.08, 8.4, 8.35] }],
  roda: { utama: { jenis: 'sepatu', x: 1.45, s: 1.95, R: .42, W: .22, xa: .5, za: 1.55, sa: 2.35, tiang: [.5, .17], ekor: 2.2 }, ekor: { s: 7.8, R: .15 }, sudut: .28 }, panel: [1.6, 2.4, 6.1, 7.2], garis: [[10, 1.6, 8]], pitot: [-7.0, 2.4], antena: [5.95, 2.66, 8.3, 4.05, 0], muatan: [['tangki', 0, 2.2, 1.0, .28, 2.6, '#33362f']],
}, (K, J) => { tiang(K, J, 'topang_depan', [1.38, 1.85, .95], [2.75, 2.45, 3.42], .13, .05); tiang(K, J, 'topang_belakang', [1.4, 2.35, .95], [2.75, 3.35, 3.42], .13, .05); K.ulang('lampu_sepatu', bola(.12, .05, .12, 0, 0, 0, 12), [[-1.45, J.Y(1.44), .55], [1.45, J.Y(1.44), .55]], LAMPU); K.add('tangga', `${pipa([[.5, J.Y(4.45), 1.62], [.52, J.Y(4.45), 2.55]], .018)} | add(${pipa([[.5, J.Y(4.8), 1.62], [.5, J.Y(4.8), 2.55]], .018)})${deret(1.75, 2.45, 4).map(z => ` | add(${pipa([[.51, J.Y(4.45), z], [.5, J.Y(4.8), z]], .014)})`).join('')}`, CAT('#b89a4a', .6)); });

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-baling-11.mjs', ASET);
