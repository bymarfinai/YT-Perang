// Kit alutsista gelombang 2: pesawat latih, pengamat, dan penghubung berbaling-baling sesudah 1945 (termasuk yang dipakai AURI/TNI AU). Resep `pesawat()` di -10, sirip siap pakai di -24.
// Pakai: node tools/forma/kit-alut-baling-26.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci> → ringkas-glb.mjs → node tools/forma/kit-alut-baling.mjs --padat <kunci…>
import { resep, KL, KR } from './kit-alut-baling-10.mjs';
import { tiangLicin, tempel, silinderRadial, rodaPesawat, prismaY, LOGAM, GELAP, KNALPOT, badan, kotak, silinder, bubutY, pipa, bola, deret, lingkar, cermin, DUA, CAT, HITAM, BENING, BESI, tulis } from './kit-alut-baling.mjs';
import { corong, tiang, pita, J2 } from './kit-alut-baling-20.mjs';
import { sirip } from './kit-alut-baling-24.mjs';
export const DATA = {};
const ASET = {}, pesawat = resep(ASET, DATA);
/** pipa gas buang turboprop sepasang: s, sudut badan, r */
const gasTurbin = (K, J, s, d = -6, r = .075, L = .45) => DUA.forEach(([sd, n]) => { const p = J.titik(s, d); K.add('gas_' + n, pipa([[sd * (p[0] - .06), J.Y(s - .05), p[2]], [sd * (p[0] + .08), J.Y(s + .07), p[2]], [sd * (p[0] + .12), J.Y(s + L), p[2] - .03]], r), KNALPOT); });
const dagu = (K, J, s, z, w = .15, bahan = J.P) => { K.add('corong_dagu', badan([[J.Y(s), w, .05, .1, z, 3], [J.Y(s + .6), w, .05, .1, z - .12, 3], [J.Y(s + 1.05), .05, .03, .03, z - .16, 3]], { seg: 14 }), bahan); K.add('corong_mulut', kotak(w * 1.5, .02, .09, 0, J.Y(s - .005), z - .03, .02), HITAM); };
/** garis warna menyusuri lengkung badan: s0, s1, sudut, lebar */
const lis = (K, J, nm, s0, s1, d, w, warna) => K.add(nm, J2(DUA.map(([sd]) => pipa(deret(s0, s1, 9).map(s => { const p = J.titik(s, d), n = Math.hypot(p[0], .001); return [sd * (n - w * .38), J.Y(s), p[2]]; }), w / 2))), CAT(warna, .7));
/** kanopi tandem buka ke samping, seperti stok turboprop latih */
const buka = (K, J, x, z, s) => { K.poros.kanopi = [x, z, -J.Y(s)]; K.gerak.kanopi = ['z', 0, -1.1]; };

/* ================= Swiss ================= */
/* Ciri: turboprop latih pertama yang laris: hidung pendek runcing, KANOPI PANJANG BERPETAK di badan ramping, sayap rendah persegi berujung tumpul, sirip kecil bersudut, jingga-putih. P 9,78 × L 10,40 × T 3,21 */
pesawat('latih-turbin-swiss-78', ['Pesawat latih turbin kanopi panjang', KL, 'Pilatus PC-7', 1978, [10.4, 9.78, 3.21]], {
  cat: { atas: '#c9603a', bawah: '#e3e0d6', spinner: '#33362f', sayap: '#e3e0d6' }, k: .0, o: 3.6,
  badan: [[.5, .2, .2, .22, 1.52], [1.0, .3, .28, .4, 1.5, 2.2], [2.2, .4, .38, .52, 1.48, 2.4], [3.4, .45, .46, .56, 1.48, 2.5], [5.2, .43, .5, .54, 1.5, 2.5], [6.8, .28, .4, .36, 1.58, 2.3], [8.4, .12, .2, .16, 1.7], [9.5, .04, .08, .07, 1.76]],
  kipas: { z: 1.52, R: 1.18, n: 3, lebar: .25, spinner: [.205, .56] }, kursi: [{ s: 3.55 }, { s: 5.0, peran: 'pengajar' }],
  kanopi: [{ st: [[2.55, .24, 1.92, 2.5], [2.95, .38, 2.44, 2.7], [3.55, .41, 2.68, 2.6], [4.3, .42, 2.72, 2.6], [5.1, .4, 2.68, 2.5], [5.8, .32, 2.42, 2.4], [6.5, .16, 2.02]], bingkai: [2.95, 3.6, 4.25, 4.9, 5.6], rel: [90], ruas: [[2.95], [4.25, 'kanopi'], [5.6, 'kanopib'], [6.5]], geser: ['pz', 0, -.5], gerak: { kanopib: ['pz', 0, .4] } }],
  sayap: { st: [[.4, 3.2, 1.9, 1.08, .16], [1.5, 3.35, 1.75, 1.12, .15], [5.2, 3.6, 1.15, 1.6, .12]], r: .12, ail: [3.0, 5.0, .77], flap: [.7, 2.9, .77] }, ekor: { st: [[.05, 7.6, 1.15, 1.84, .1], [1.7, 7.85, .75, 1.84, .08]], r: .15, elev: [.2, 1.6, 8.35] },
  sirip: [{ st: [[1.7, 9.15, .75], [1.95, 7.3, 2.45], [2.2, 8.0, 1.7], [2.9, 8.5, 1.1], [3.2, 8.75, .8]], kemudi: [1.72, 3.18, 9.12, 9.25] }],
  roda: { utama: { x: 1.27, s: 4.45, R: .27, W: .17, sa: 4.4, sumur: [.75, 4.45, .3] }, hidung: { s: 1.8, R: .21, W: .13, sa: 1.85 } }, panel: [1.05, 2.3, 6.5], garis: [[5, 1.2, 8.6]], pitot: [-4.7, 3.6],
}, (K, J) => { gasTurbin(K, J, 1.15); dagu(K, J, .66, 1.2, .13); lis(K, J, 'lis_putih', 1.4, 8.2, -10, .1, '#e3e0d6'); });

/* Ciri: turboprop latih kekar berKANOPI GELEMBUNG KACA MULUS, kursi belakang lebih tinggi, SIRIP DORSAL panjang dan ekor mendatar di belakang sirip, baling empat bilah, biru tua-putih. P 10,16 × L 10,18 × T 3,25 */
pesawat('latih-turbin-kanopi-mulus-00', ['Pesawat latih turbin kanopi mulus', KL, 'Beechcraft T-6A Texan II (turunan Pilatus PC-9)', 2000, [10.18, 10.16, 3.25]], {
  cat: { atas: '#33465f', bawah: '#e0ded6', spinner: '#e0ded6', sayap: '#e0ded6' }, k: .1, o: 3.7,
  badan: [[.62, .26, .26, .28, 1.5], [1.1, .36, .34, .46, 1.48, 2.3], [2.3, .44, .42, .56, 1.46, 2.5], [3.4, .47, .5, .58, 1.46, 2.5], [5.0, .47, .62, .56, 1.48, 2.4], [6.6, .34, .56, .4, 1.56, 2.3], [8.2, .17, .32, .2, 1.68], [9.9, .05, .1, .08, 1.78]],
  kipas: { z: 1.5, R: 1.22, n: 4, lebar: .27, spinner: [.265, .66] }, kursi: [{ s: 3.7 }, { s: 5.1, peran: 'pengajar' }],
  kanopi: [{ st: [[2.55, .2, 1.94, 2.3], [3.0, .4, 2.46, 2.5], [3.6, .45, 2.72, 2.4], [4.4, .46, 2.84, 2.4], [5.2, .44, 2.84, 2.3], [5.9, .34, 2.6, 2.2], [6.6, .16, 2.22]], bingkai: [3.05], rel: [], ruas: [[3.07], [6.6, 'kanopi']] }],
  sayap: { st: [[.42, 3.5, 2.0, 1.04, .16], [5.09, 3.9, 1.05, 1.56, .12]], r: .14, ail: [3.0, 4.85, .77], flap: [.65, 2.9, .77] }, ekor: { st: [[.05, 8.1, 1.15, 1.88, .1], [1.83, 8.4, .7, 1.88, .08]], r: .12, elev: [.2, 1.7, 8.8] },
  sirip: [{ st: [[1.72, 9.4, .7], [2.0, 6.5, 3.55], [2.2, 7.7, 2.3], [2.4, 8.35, 1.6], [3.0, 8.75, 1.1], [3.24, 8.95, .85]], kemudi: [1.74, 3.22, 9.45, 9.55] }],
  roda: { utama: { x: 1.28, s: 4.7, R: .28, W: .17, sa: 4.65, sumur: [.75, 4.7, .3] }, hidung: { s: 1.9, R: .22, W: .14, sa: 1.95 } }, panel: [1.15, 2.4, 6.9], garis: [[5, 1.3, 8.8]], pitot: [-4.6, 3.8],
}, (K, J) => { buka(K, J, .46, 2.06, 4.8); gasTurbin(K, J, 1.35, -4, .09, .5); dagu(K, J, .8, 1.14); });

/* Ciri: PALING PANJANG HIDUNGNYA: hidung jarum, sayap PENDEK agak menyapu ke belakang, baling LIMA BILAH melengkung, SIRIP BESAR MENYAPU seperti jet, merah-putih. P 11,23 × L 9,11 × T 3,74 */
pesawat('latih-turbin-hidung-jarum-08', ['Pesawat latih turbin hidung jarum', KL, 'Pilatus PC-21', 2008, [9.11, 11.23, 3.74]], {
  cat: { atas: '#a5453a', bawah: '#e6e4dc', spinner: '#2c2f31', ekor: '#e6e4dc' }, k: .25, o: 4.4,
  badan: [[.75, .23, .23, .25, 1.55], [1.4, .31, .3, .4, 1.55, 2.2], [2.8, .38, .37, .52, 1.55, 2.4], [4.2, .44, .48, .58, 1.55, 2.4], [5.8, .46, .62, .56, 1.57, 2.4], [7.4, .34, .56, .4, 1.64, 2.3], [9.2, .17, .34, .2, 1.78], [10.6, .05, .12, .08, 1.9]],
  kipas: { z: 1.55, R: 1.19, n: 5, lebar: .26, spinner: [.235, .78] }, kursi: [{ s: 4.6 }, { s: 6.05, peran: 'pengajar' }],
  kanopi: [{ st: [[3.35, .16, 1.98, 2.2], [3.85, .36, 2.46, 2.4], [4.5, .43, 2.78, 2.4], [5.3, .45, 2.92, 2.4], [6.1, .43, 2.94, 2.3], [6.9, .33, 2.68, 2.2], [7.6, .15, 2.28]], bingkai: [3.9], rel: [], ruas: [[3.92], [7.6, 'kanopi']] }],
  sayap: { st: [[.42, 4.45, 2.1, 1.1, .15], [4.555, 5.3, .95, 1.42, .1]], r: .22, ail: [2.8, 4.35, .77], flap: [.65, 2.7, .77] }, ekor: { st: [[.05, 8.95, 1.35, 1.98, .1], [1.8, 9.55, .75, 1.98, .08]], r: .15, elev: [.2, 1.7, 9.95] },
  sirip: [{ st: [[1.85, 9.9, 1.0], [2.15, 7.9, 3.0], [2.35, 8.85, 2.1], [2.9, 9.35, 1.7], [3.5, 9.85, 1.28], [3.73, 10.1, 1.0]], kemudi: [1.87, 3.7, 10.35, 10.8] }],
  roda: { utama: { x: 1.3, s: 5.75, R: .3, W: .18, sa: 5.7, sumur: [.78, 5.75, .32] }, hidung: { s: 2.4, R: .22, W: .14, sa: 2.45 } }, panel: [1.5, 3.1, 7.8], garis: [[5, 1.6, 9.6]], pitot: [-4.0, 4.9],
}, (K, J) => { buka(K, J, .45, 2.12, 5.8); gasTurbin(K, J, 1.7, -2, .085, .55); dagu(K, J, 1.0, 1.2, .14); lis(K, J, 'lis_putih', 1.8, 9.4, -14, .12, '#e6e4dc'); });

/* ================= Brasil ================= */
/* Ciri: latih turboprop PENDEK BERPUNUK: hidung gemuk pendek, kanopi gelembung sepotong dengan KURSI BELAKANG TINGGI, sirip dorsal, loreng hijau-cokelat, polong senapan di bawah sayap. P 9,86 × L 11,14 × T 3,40 */
pesawat('latih-turbin-kursi-lontar-83', ['Pesawat latih turbin kursi lontar', KL, 'Embraer EMB-312 (T-27) Tucano', 1983, [11.14, 9.86, 3.4]], {
  cat: { atas: '#5a6a43', bawah: '#a4a9a2', spinner: '#33362f' }, kamo: { warna: ['#8a7350'], n: 7, r: 1.0, benih: 312 }, k: .3, o: 3.5,
  badan: [[.55, .24, .24, .26, 1.6], [.95, .37, .36, .5, 1.58, 2.4], [1.9, .45, .44, .6, 1.56, 2.6], [3.1, .48, .52, .62, 1.56, 2.6], [4.7, .47, .68, .58, 1.58, 2.4], [6.2, .32, .58, .4, 1.66, 2.3], [7.8, .16, .32, .2, 1.76], [9.5, .05, .1, .08, 1.86]],
  kipas: { z: 1.6, R: 1.18, n: 3, lebar: .27, spinner: [.245, .6] }, kursi: [{ s: 3.35, z: 1.66 }, { s: 4.75, z: 1.9, peran: 'pengajar' }],
  kanopi: [{ st: [[2.2, .22, 2.04, 2.3], [2.65, .4, 2.58, 2.5], [3.3, .46, 2.9, 2.4], [4.0, .47, 3.08, 2.4], [4.8, .45, 3.12, 2.3], [5.5, .35, 2.84, 2.2], [6.15, .16, 2.36]], bingkai: [2.7], rel: [], ruas: [[2.72], [6.15, 'kanopi']] }],
  sayap: { st: [[.42, 3.05, 2.2, 1.12, .16], [5.57, 3.65, 1.05, 1.66, .12]], r: .16, ail: [3.3, 5.3, .77], flap: [.65, 3.2, .77] }, ekor: { st: [[.05, 7.75, 1.2, 1.94, .1], [2.3, 8.1, .75, 1.94, .08]], r: .15, elev: [.2, 2.2, 8.5] },
  sirip: [{ st: [[1.8, 9.2, .65], [2.1, 6.4, 3.35], [2.3, 7.5, 2.25], [2.5, 8.05, 1.65], [3.1, 8.45, 1.15], [3.39, 8.65, .9]], kemudi: [1.82, 3.36, 9.15, 9.25] }],
  roda: { utama: { x: 1.88, s: 4.35, R: .29, W: .18, sa: 4.3, sumur: [1.2, 4.35, .3] }, hidung: { s: 1.55, R: .22, W: .14, sa: 1.6 } }, panel: [1.0, 2.0, 6.4], garis: [[5, 1.1, 8.4]], pitot: [-5.0, 3.6],
}, (K, J) => { buka(K, J, .47, 2.2, 4.4); gasTurbin(K, J, 1.1, 2, .085, .45); dagu(K, J, .72, 1.22, .16);
  K.ulang('polong_senapan', bubutY([[0, 0], [.1, -.06], [.14, -.3], [.14, -1.3], [.05, -1.7], [0, -1.7]], 0, 0, 0, 16), cermin([2.6, J.Y(3.2), 1.0]), CAT('#6d7566', .6)); K.ulang('polong_tiang', kotak(.05, .5, .22), cermin([2.6, J.Y(4.0), 1.2]), J.P); K.ulang('polong_laras', silinder(.022, .3, 0, 0, 0, 'y', 8), cermin([2.6, J.Y(3.12), 1.0]), GELAP); });

/* ================= Turki ================= */
/* Ciri: latih-serang turboprop BERBADAN TINGGI: kanopi tandem undak sangat jangkung, SIRIP TINGGI TEGAK, baling lima bilah, kelabu dua nada, membawa empat bom kecil dan bola pengintai di perut. P 11,17 × L 9,96 × T 3,70 */
pesawat('serang-turbin-turki-17', ['Pesawat serang ringan turbin Turki', KR, 'TAI Hürkuş-C', 2017, [9.96, 11.17, 3.7]], {
  cat: { atas: '#7f888c', bawah: '#a9b0b2', spinner: '#33362f' }, k: .1, o: 4.1,
  badan: [[.65, .25, .25, .27, 1.58], [1.2, .36, .34, .46, 1.56, 2.4], [2.6, .45, .44, .6, 1.54, 2.7], [3.8, .48, .52, .62, 1.54, 2.7], [5.6, .48, .66, .6, 1.56, 2.6], [7.2, .36, .6, .46, 1.62, 2.4], [9.0, .2, .36, .24, 1.74], [10.9, .06, .12, .1, 1.86]],
  kipas: { z: 1.58, R: 1.2, n: 5, lebar: .24, spinner: [.255, .64] }, kursi: [{ s: 4.1 }, { s: 5.55, z: 1.78, peran: 'pengajar' }],
  kanopi: [{ st: [[2.95, .24, 2.02, 2.5], [3.4, .42, 2.56, 2.8], [4.05, .46, 2.86, 2.7], [4.8, .47, 2.98, 2.7], [5.6, .45, 3.02, 2.6], [6.4, .36, 2.78, 2.4], [7.1, .18, 2.3]], bingkai: [3.45, 4.85], rel: [], ruas: [[3.47], [7.1, 'kanopi']] }],
  sayap: { st: [[.44, 3.9, 2.15, 1.08, .16], [4.98, 4.35, 1.15, 1.52, .12]], r: .1, ail: [2.95, 4.75, .77], flap: [.65, 2.85, .77] }, ekor: { st: [[.05, 8.9, 1.25, 1.92, .1], [1.95, 9.2, .8, 1.92, .08]], r: .1, elev: [.2, 1.85, 9.7] },
  sirip: [{ st: [[1.82, 10.0, .95], [2.1, 7.6, 3.3], [2.3, 8.9, 2.0], [3.0, 9.45, 1.4], [3.69, 9.85, .95]], kemudi: [1.84, 3.66, 10.45, 10.6] }],
  roda: { utama: { x: 1.4, s: 5.15, R: .3, W: .19, sa: 5.1, sumur: [.85, 5.15, .32] }, hidung: { s: 2.0, R: .23, W: .15, sa: 2.05 } }, panel: [1.25, 2.8, 7.6], garis: [[5, 1.4, 9.6]], pitot: [-4.5, 4.4], muatan: [['bom', 2.2, 4.0, .84, .12, 1.7, '#5f6a52'], ['bom', 3.3, 4.2, .98, .12, 1.7, '#5f6a52']],
}, (K, J) => { buka(K, J, .47, 2.16, 5.3); gasTurbin(K, J, 1.4, 0, .09, .5); dagu(K, J, .85, 1.18, .15); K.add('bola_pengintai', bola(.19, .19, .19, 0, J.Y(6.6), .98, 16), GELAP); K.add('leher_pengintai', silinder(.12, .2, 0, J.Y(6.6), 1.16, 'z', 14), J.P); K.add('mata_pengintai', kotak(.16, .02, .12, 0, J.Y(6.42), .98, .02), HITAM); });

/* ================= Amerika Serikat ================= */
/* Ciri: pesawat latih mula empat kursi SAYAP TINGGI bertopang satu, awak BERDAMPINGAN, jendela belakang, RODA HIDUNG berkaki pegas, sirip menyapu. AURI/TNI AU menerima puluhan. P 8,20 × L 10,92 × T 2,69 */
pesawat('latih-sayap-atas-68', ['Pesawat latih sayap atas empat kursi', KL, 'Cessna T-41D Mescalero (dipakai TNI AU)', 1968, [10.92, 8.2, 2.69]], {
  cat: { atas: '#d8d6cd', bawah: '#d8d6cd', spinner: '#33362f', ekor: '#c9603a' }, satuWarna: 1, o: 2.3,
  badan: [[.42, .34, .24, .3, 1.24, 2.8], [.75, .44, .32, .42, 1.22, 3], [1.6, .52, .4, .5, 1.22, 3.2], [2.8, .55, .42, .52, 1.22, 3.4], [3.9, .48, .42, .44, 1.26, 3.2], [5.0, .3, .36, .3, 1.36, 2.8], [6.6, .14, .22, .16, 1.5, 2.4], [7.9, .04, .1, .08, 1.6]],
  kipas: { s: .24, z: 1.24, R: .98, n: 2, lebar: .18, spinner: [.17, .34] }, kursi: [{ s: 2.35, w: .52, dampingan: .26, depan: .72, setir: 1 }],
  kanopi: [{ st: [[1.35, .42, 1.62, 3], [1.75, .5, 2.12, 4], [2.35, .52, 2.3, 4.5], [3.3, .5, 2.28, 4.5], [4.0, .42, 2.1, 3.5], [4.9, .26, 1.76, 2.6]], bingkai: [1.75, 2.75, 3.7], rel: [90, 35] }],
  sayap: { st: [[.03, 1.85, 1.63, 2.3, .12, .02], [2.6, 1.85, 1.63, 2.36, .12, .02], [5.46, 2.1, 1.12, 2.46, .1, .02]], r: .22, ail: [2.8, 5.15, .76], flap: [.55, 2.7, .76] }, ekor: { st: [[.05, 6.7, 1.2, 1.62, .1], [1.72, 6.95, .8, 1.62, .08]], r: .2, elev: [.2, 1.65, 7.45] },
  sirip: [{ st: [[1.55, 7.35, .7], [1.7, 5.4, 2.6], [1.85, 6.4, 1.65], [2.4, 6.95, 1.2], [2.68, 7.25, .9]], kemudi: [1.57, 2.66, 7.65, 7.95] }],
  roda: { utama: { x: 1.25, s: 2.95, R: .24, W: .16, xa: .45, sa: 2.75, za: .82, pintu: 0 }, hidung: { s: .95, R: .2, W: .13, sa: 1.0 } }, panel: [.8, 1.4, 5.2], pitot: [-4.2, 1.9], antena: undefined,
}, (K, J) => { tiang(K, J, 'topang_', [.52, 2.2, .82], [2.6, 2.45, 2.27], .13, .045, J.A); lis(K, J, 'lis_biru', .8, 7.2, -4, .1, '#3d5f80'); K.ulang('daun_pintu', kotak(.012, .9, .02), cermin([.55, J.Y(2.4), 1.0]), GELAP); K.add('corong_mulut', J2(DUA.map(([s]) => kotak(.16, .02, .12, s * .17, J.Y(.415), 1.28, .03))), HITAM); K.add('gas', silinder(.035, .3, .16, J.Y(1.0), .74, 'z', 10), KNALPOT); });

/* Ciri: pengintai medan bermata menonjol: KOKPIT GELEMBUNG BERDAMPINGAN yang lebih lebar dari badan, dua turboprop di ATAS sayap, TIGA SIRIP, dan POLONG RADAR panjang di sisi kanan bawah badan. P 12,50 × L 14,63 × T 3,86 */
pesawat('pengintai-tiga-sirip-61', ['Pengintai medan tiga sirip', KL, 'Grumman OV-1D Mohawk', 1961, [14.63, 12.5, 3.86]], {
  cat: { atas: '#6f7a72', bawah: '#8f9890', spinner: '#33362f' }, satuWarna: 1, o: 4.9,
  badan: [[0, .1, .1, .12, 1.62], [.4, .44, .36, .5, 1.62, 2.3], [1.2, .68, .56, .74, 1.64, 2.5], [2.4, .74, .68, .82, 1.66, 2.6], [4.2, .68, .72, .8, 1.7, 2.6], [6.4, .56, .6, .66, 1.76, 2.5], [8.8, .34, .42, .42, 1.86, 2.3], [11.0, .16, .24, .2, 1.98], [11.9, .05, .1, .08, 2.02]],
  kursi: [{ s: 2.35, w: .62, dampingan: .33, z: 1.72, lubang: true }], kanopi: [{ st: [[.95, .42, 2.08, 2.4], [1.45, .74, 2.6, 2.6], [2.2, .86, 2.92, 2.6], [2.9, .82, 2.9, 2.5], [3.6, .58, 2.64, 2.3], [4.2, .32, 2.42]], bingkai: [1.5, 2.95], rel: [90, 40] }],
  sayap: { st: [[.5, 4.1, 2.6, 2.05, .15], [2.3, 4.2, 2.45, 2.08, .15], [7.315, 4.75, 1.3, 2.28, .11]], r: .2, ail: [4.8, 7.0, .77], flap: [.8, 4.6, .77] }, ekor: { st: [[.05, 10.6, 1.35, 2.2, .1], [2.35, 10.75, 1.15, 2.5, .09]], r: .05, elev: [.2, 2.2, 11.5] },
  sirip: [{ st: [[2.05, 11.2, .6], [2.35, 9.7, 2.1], [2.55, 10.35, 1.6], [3.3, 10.8, 1.3], [3.85, 11.15, .95]], kemudi: [2.07, 3.8, 11.65, 11.8] }, { x: 2.35, st: [[1.95, 11.1, .7], [2.3, 10.75, 1.15], [2.9, 10.8, 1.1], [3.45, 11.05, .75]], kemudi: [1.97, 3.42, 11.5, 11.55] }],
  nasel: [{ x: 2.3, st: [[3.1, .3, .3, .32, 2.5], [3.5, .38, .38, .42, 2.5, 2.2], [5.0, .4, .4, .46, 2.5, 2.3], [6.4, .34, .3, .4, 2.46, 2.2], [7.5, .14, .14, .18, 2.42]], kipas: { s: 3.02, z: 2.5, R: 1.52, n: 3, lebar: .32, spinner: [.28, .62] }, panel: [4.2] }],
  roda: { utama: { x: 2.05, s: 5.6, R: .37, W: .24, sa: 5.5, za: 1.98, sumur: [1.4, 5.6, .4] }, hidung: { s: 1.6, R: .26, W: .18, sa: 1.7 } }, muatan: [['tangki', 3.9, 3.7, 1.5, .27, 3.4, '#7d877f']], panel: [1.1, 4.6, 7.6], garis: [[0, 4.4, 11]], pitot: [-6.4, 4.7],
}, (K, J) => { K.add('polong_radar', badan([[J.Y(.5), .05, .05, .05, .72], [J.Y(.9), .13, .15, .15, .72, 3], [J.Y(5.6), .13, .15, .15, .72, 3], [J.Y(6.0), .05, .05, .05, .72]], { xc: .5, seg: 16 }), CAT('#4e5650', .6)); K.add('polong_radar_tiang', J2([1.9, 4.6].map(q => tiangLicin([.5, J.Y(q), .84], [.4, J.Y(q), 1.1], .3, .06))), J.P); DUA.forEach(([s, n]) => { K.add('gas_' + n, silinder(.13, .4, s * 2.3, J.Y(7.35), 2.42, 'y', 16), KNALPOT); K.add('mulut_nasel_' + n, badan([[J.Y(3.09), .36, .02, .1, 2.2, 3], [J.Y(3.6), .2, .02, .06, 2.12, 3]], { xc: s * 2.3, seg: 14, n: 1 }), HITAM); }); });

/* ================= Uni Soviet ================= */
/* Ciri: latih aerobatik berMESIN BUNDAR dengan TUTUP BERBILAH di mulut kedok, kanopi tandem berpetak, roda yang TETAP MENONJOL walau dilipat, putih-merah pudar. P 7,75 × L 9,30 × T 2,70 */
pesawat('latih-aerobatik-soviet-76', ['Pesawat latih aerobatik mesin bundar', KL, 'Yakovlev Yak-52', 1976, [9.3, 7.75, 2.7]], {
  cat: { atas: '#d9d5c8', bawah: '#a5453a', hidung: '#a5453a', spinner: '#a5453a' }, k: -.05, o: 2.9,
  badan: [[1.25, .46, .46, .48, 1.42], [1.9, .46, .46, .52, 1.42, 2.2], [3.2, .44, .46, .52, 1.42, 2.3], [4.6, .4, .46, .46, 1.44, 2.3], [6.0, .24, .32, .28, 1.54, 2.2], [7.55, .04, .1, .08, 1.68]],
  mesin: { s: .4, z: 1.42, R: .5, L: .9, mulut: .4, n: 9, sirip: 0, seg: 24 }, kipas: { s: .2, z: 1.42, R: 1.2, n: 2, lebar: .24, spinner: [.19, .4], kayu: 0 }, kursi: [{ s: 3.05 }, { s: 4.35, peran: 'pengajar' }],
  kanopi: [{ st: [[2.1, .26, 1.86, 2.5], [2.5, .38, 2.36, 2.7], [3.1, .41, 2.58, 2.6], [3.8, .41, 2.62, 2.6], [4.5, .39, 2.58, 2.5], [5.1, .3, 2.32, 2.4], [5.7, .15, 1.94]], bingkai: [2.5, 3.15, 3.75, 4.4, 5.0], rel: [90], ruas: [[2.5], [3.75, 'kanopi'], [5.0, 'kanopib'], [5.7]], geser: ['pz', 0, -.5], gerak: { kanopib: ['pz', 0, .4] } }],
  sayap: { st: [[.4, 2.45, 2.0, 1.06, .15], [4.65, 2.65, 1.1, 1.3, .11]], r: .28, ail: [2.3, 4.35, .77], flap: [.6, 2.1, .77] }, ekor: { st: [[.05, 6.2, 1.05, 1.68, .1], [1.58, 6.45, .75, 1.68, .08]], r: .25, elev: [.2, 1.5, 6.85] }, sirip: [sirip(1.62, 7.7, 1.07, 1.35, { t: 'bulat', dorsal: .7 })],
  roda: { utama: { x: 1.36, s: 3.35, R: .28, W: .18, sa: 3.3, pintu: 0 }, hidung: { s: 1.35, R: .22, W: .14, sa: 1.5, pintu: 0 } }, panel: [1.95, 5.4], pitot: [-4.1, 2.6],
}, (K, J) => { K.add('tutup_mesin', J2(deret(0, 337.5, 16).map(a => `${kotak(.13, .02, .035, .27, 0, 0)} | rot(0,${a},0) | move(0,${J.Y(.42)},1.42)`)), LOGAM); K.add('gas', J2(DUA.map(([s]) => pipa([[s * .26, J.Y(1.3), .98], [s * .3, J.Y(1.6), .88]], .05))), KNALPOT); });

/* Ciri: kakek pesawat latih Soviet: RODA EKOR, mesin lima silinder dengan KEDOK BERBENJOL menutup tiap kepala silinder, badan rangka berlapis kain, kanopi rumah kaca panjang, hijau-biru. P 8,07 × L 10,30 × T 2,5 */
pesawat('latih-kedok-benjol-46', ['Pesawat latih kedok benjol', KL, 'Yakovlev Yak-18 (awal, M-11FR)', 1946, [10.3, 8.07, 2.5]], {
  cat: { atas: '#5d7048', bawah: '#93afbc', spinner: '#5d7048' }, k: .0, o: 2.7,
  badan: [[.55, .3, .3, .32, 1.32], [.95, .42, .42, .46, 1.32, 2.2], [1.9, .42, .44, .5, 1.32, 2.6], [3.2, .4, .44, .48, 1.32, 3], [4.6, .36, .42, .42, 1.36, 3], [6.2, .2, .28, .26, 1.46, 3], [7.8, .04, .1, .08, 1.58]],
  kipas: { s: .3, z: 1.32, R: 1.13, n: 2, lebar: .2, spinner: [.2, .42] }, kursi: [{ s: 2.8 }, { s: 4.15, peran: 'pengajar' }],
  kanopi: [{ st: [[1.9, .26, 1.76, 2.6], [2.25, .37, 2.24, 2.8], [2.85, .39, 2.46, 2.7], [3.6, .39, 2.48, 2.7], [4.3, .37, 2.44, 2.6], [4.9, .28, 2.18, 2.4], [5.5, .14, 1.82]], bingkai: [2.25, 2.95, 3.6, 4.2, 4.8], rel: [90, 45], ruas: [[2.25], [3.6, 'kanopi'], [4.8, 'kanopib'], [5.5]], geser: ['pz', 0, -.5], gerak: { kanopib: ['pz', 0, .4] } }],
  sayap: { st: [[.38, 2.0, 2.0, .98, .15], [2.2, 2.0, 2.0, 1.0, .15], [5.15, 2.35, 1.2, 1.4, .11]], r: .7, ail: [2.9, 4.7, .76], flap: [.6, 2.0, .8], rusuk: deret(.8, 4.7, 11) }, ekor: { st: [[.05, 6.3, 1.2, 1.6, .1], [1.75, 6.6, .75, 1.6, .08]], r: .4, elev: [.2, 1.65, 7.0] }, sirip: [sirip(1.55, 7.95, 1.2, 1.5, { t: 'bulat' })],
  roda: { utama: { x: 1.45, s: 2.0, R: .3, W: .17, sa: 2.25 }, ekor: { s: 7.2, R: .12 } }, panel: [1.0, 1.85], pitot: [-4.5, 2.2],
}, (K, J) => { K.ulang('benjol', badan([[0, .03, .03, .02, 0], [.14, .13, .13, .02, 0, 2.3], [.42, .13, .13, .02, 0, 2.3], [.72, .03, .03, .02, 0]], { seg: 12, n: 3 }), [90, 162, 234, 306, 18].map(d => { const a = d * Math.PI / 180; return [Math.cos(a) * .4, J.Y(.62), 1.32 + Math.sin(a) * .4, 0, 90 - d, 0]; }), J.A); K.add('corong_mulut', J2(lingkar(5, .19, (c, s) => silinder(.055, .03, c, J.Y(.555), 1.32 + s, 'y', 12))), HITAM); K.add('gas', pipa([[.2, J.Y(1.3), .9], [.24, J.Y(1.55), .78]], .045), KNALPOT); });

/* ================= Swiss dan Polandia, dipakai AURI/TNI AU ================= */
/* Ciri: latih mula mungil SAYAP RENDAH berawak BERDAMPINGAN, kanopi besar satu lembar digeser ke belakang, RODA TETAP bertiga, hidung kotak bermesin datar, putih-jingga. TNI AU memakai sekitar 40 buah 1981–2013. P 7,50 × L 9,75 × T 2,81 */
pesawat('latih-mula-swiss-81', ['Pesawat latih mula roda tetap', KL, 'FFA AS 202/18A Bravo (dipakai TNI AU)', 1981, [9.75, 7.5, 2.81]], {
  cat: { atas: '#e3e0d6', bawah: '#e3e0d6', spinner: '#33362f', ekor: '#c9603a' }, satuWarna: 1, o: 2.6,
  badan: [[.38, .36, .22, .3, 1.24, 2.8], [.75, .46, .3, .4, 1.22, 3], [1.6, .55, .36, .48, 1.22, 3.2], [2.7, .58, .42, .5, 1.22, 3.2], [3.7, .54, .44, .44, 1.24, 3], [4.8, .34, .36, .32, 1.34, 2.7], [6.2, .15, .2, .16, 1.46, 2.3], [7.3, .04, .08, .07, 1.54]],
  kipas: { s: .2, z: 1.24, R: .94, n: 2, lebar: .18, spinner: [.17, .34] }, kursi: [{ s: 2.8, w: .54, dampingan: .27, depan: .74, z: 1.2, tongkat: 'batang' }],
  kanopi: [{ st: [[1.6, .36, 1.6, 2.6], [2.05, .53, 2.1, 3], [2.8, .57, 2.42, 3], [3.5, .54, 2.4, 2.8], [4.2, .4, 2.08, 2.5], [4.85, .2, 1.72]], bingkai: [2.08], rel: [[90, 2.08, 4.85]], ruas: [[2.1], [4.85, 'kanopi']], geser: ['pz', 0, -.9] }],
  sayap: { st: [[.5, 2.05, 2.0, .92, .16], [4.875, 2.65, 1.1, 1.36, .13]], r: .25, ail: [2.7, 4.5, .77], flap: [.75, 2.55, .77] }, ekor: { st: [[.05, 6.1, 1.0, 1.6, .1], [1.83, 6.2, .8, 1.6, .09]], r: .15, elev: [.2, 1.75, 6.75] },
  sirip: [{ st: [[1.5, 6.8, .7], [1.7, 4.9, 2.55], [1.85, 5.8, 1.7], [2.4, 6.3, 1.25], [2.8, 6.65, .85]], kemudi: [1.52, 2.78, 7.1, 7.3] }],
  roda: { utama: { x: 1.12, s: 3.05, R: .24, W: .16, sa: 2.95, za: .95, pintu: 0 }, hidung: { s: .95, R: .2, W: .13, sa: 1.0, pintu: 0 } }, panel: [.8, 1.5, 5.2], pitot: [-4.1, 2.4],
}, (K, J) => { lis(K, J, 'lis_jingga', .8, 6.6, 2, .1, '#c9603a'); K.add('corong_mulut', J2(DUA.map(([s]) => kotak(.17, .02, .12, s * .18, J.Y(.375), 1.26, .03))), HITAM); K.add('gas', silinder(.035, .26, .18, J.Y(1.1), .72, 'z', 10), KNALPOT); });

/* Ciri: "BURUNG GELATIK" serbaguna: SAYAP TINGGI TANPA TOPANG yang lurus persegi, kaki belalang panjang bersiku, kabin tinggi berkaca lebar, BATANG EKOR RAMPING RENDAH. Dirakit di Bandung 1964–1975 untuk AURI dan semprot sawah. P 8,10 × L 11,12 × T 2,96 */
pesawat('serbaguna-gelatik-64', ['Pesawat serbaguna kaki belalang', KL, 'PZL-104 Wilga 32 / Lipnur Gelatik (dipakai AURI)', 1964, [11.12, 8.1, 2.96]], {
  cat: { atas: '#e0d9b8', bawah: '#e0d9b8', spinner: '#33362f', ekor: '#5d7a55', hidung: '#5d7a55' }, satuWarna: 1, o: 2.3,
  badan: [[.5, .32, .24, .32, 1.62, 2.8], [.9, .4, .32, .46, 1.6, 3], [1.7, .48, .4, .58, 1.6, 3.2], [2.9, .52, .42, .62, 1.6, 3.2], [3.7, .44, .42, .5, 1.66, 3], [4.5, .24, .26, .28, 1.84, 2.5], [5.6, .13, .15, .15, 1.92, 2.2], [7.9, .05, .08, .08, 1.94]],
  kipas: { s: .3, z: 1.62, R: 1.1, n: 2, lebar: .2, spinner: [.18, .36] }, kursi: [{ s: 2.4, w: .5, dampingan: .25, depan: .7, z: 1.53, setir: 1 }],
  kanopi: [{ st: [[1.5, .4, 2.0, 3], [1.85, .48, 2.5, 4], [2.4, .5, 2.7, 4.5], [3.2, .48, 2.68, 4.5], [3.8, .38, 2.5, 3.5], [4.4, .2, 2.12, 2.6]], bingkai: [1.85, 2.75, 3.55], rel: [90, 32] }],
  sayap: { st: [[.03, 1.9, 1.45, 2.68, .14, .02], [5.56, 1.9, 1.45, 2.78, .13, .02]], r: .1, ail: [2.9, 5.35, .76], flap: [.6, 2.8, .76], rusuk: deret(.8, 5.2, 9) }, ekor: { st: [[.05, 6.85, 1.15, 1.98, .1], [1.85, 7.0, .9, 1.98, .08]], r: .2, elev: [.2, 1.75, 7.45] },
  sirip: [{ st: [[1.9, 7.4, .6], [2.05, 6.3, 1.7], [2.3, 6.8, 1.25], [3.0, 7.05, 1.0], [3.2, 7.15, .85]], kemudi: [1.92, 3.18, 7.6, 7.65] }],
  roda: { utama: { jenis: 'sendiri', x: 1.38, s: 2.15, R: .28 }, ekor: { s: 7.3, R: .14, zR: 1.42 } }, panel: [.95, 1.6], pitot: [-4.4, 1.95],
}, (K, J) => { DUA.forEach(([s, n]) => { rodaPesawat(K, 'f' + n, s * 1.38, J.Y(2.15), .28, .18, s); K.add('kaki_belalang_' + n, J2([tiangLicin([s * .46, J.Y(1.95), 1.12], [s * 1.18, J.Y(1.6), .82], .13, .06), tiangLicin([s * 1.18, J.Y(1.58), .84], [s * 1.2, J.Y(2.17), .28], .12, .06), pipa([[s * .5, J.Y(2.5), 1.1], [s * 1.18, J.Y(1.62), .8]], .025), silinder(.035, .24, s * 1.27, J.Y(2.15), .28, 'x', 10)]), LOGAM); }); lis(K, J, 'lis_hijau', 1.0, 6.8, 0, .1, '#5d7a55'); K.add('corong_mulut', J2(DUA.map(([s]) => kotak(.16, .02, .12, s * .16, J.Y(.495), 1.66, .03))), HITAM); K.add('gas', silinder(.035, .3, .14, J.Y(1.2), 1.0, 'z', 10), KNALPOT); });

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-baling-26.mjs', ASET);
