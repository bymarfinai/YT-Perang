// Kit alutsista gelombang 2: pemburu satu mesin Perang Dunia II buatan Inggris, Amerika Serikat, dan Jepang (termasuk yang dipakai KNIL dan AURI). Resep `pesawat()` dan arti datanya di kit-alut-baling-10.mjs.
// Pakai: node tools/forma/kit-alut-baling-20.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci> → ringkas-glb.mjs → node tools/forma/kit-alut-baling.mjs --padat <kunci…>
import { resep, KP, KS, KL } from './kit-alut-baling-10.mjs';
import { tiangLicin, tempel, LOGAM, GELAP, KNALPOT, badan, kotak, silinder, pipa, bola, deret, DUA, CAT, HITAM, M, hex, tulis } from './kit-alut-baling.mjs';
export const DATA = {};
const ASET = {}, pesawat = resep(ASET, DATA);
export const J2 = L => L[0] + L.slice(1).map(q => ` | add(${q})`).join('');
export const corong = (K, J, nm, [s0, s1], [w, h], z, turun = 0, bahan = J.A, xc = 0) => { K.add(nm, badan([[J.Y(s0), w * .92, h * .5, h * .9, z, 3], [J.Y(s0 + (s1 - s0) * .4), w, h * .5, h, z + turun * .4, 3], [J.Y(s1), w * .35, h * .2, h * .2, z + turun, 3]], { seg: 16, xc }), bahan); K.add(nm + '_mulut', badan([[J.Y(s0) - .008, w * .8, h * .38, h * .74, z, 3], [J.Y(s0) + .012, w * .8, h * .38, h * .74, z, 3]], { n: 1, seg: 16, xc }), HITAM); };
export const tiang = (K, J, nm, p, q, c = .12, t = .045, bahan = J.A) => DUA.forEach(([s, n]) => K.add(nm + n, tiangLicin([s * p[0], J.Y(p[1]), p[2]], [s * q[0], J.Y(q[1]), q[2]], c, t), bahan));
/** pita warna di badan belakang (zona) */
export const pita = (s, w, warna) => [s, s + w, warna];

/** kerangka angka pemburu satu mesin; tiap tipe tetap menulis sendiri hidung, sayap, sirip, kokpit, dan warnanya.
 *  P panjang · z sumbu mesin · a setengah lebar · h, b tinggi punggung & perut dari z · k letak kursi · puncak = tinggi kanopi dari z
 *  mesin {…} = radial, tanpa mesin = sebaris (moncong = panjang spinner, rm = jari-jarinya) · kan: 'jeruji' | 'punggung' | 'gelembung' | 'terbuka'
 *  sy [sAkar, cAkar, sUjung, cUjung, zAkar, zUjung, r] · ek [setengah bentang, sAkar, cAkar, sUjung, cUjung, z] · sr { t: 'bulat' | 'lancip' | 'persegi' | 'lebar', h } · rd [x, s, R] */
export const tempur = (L, P, { z = 1.65, a = .43, h = .55, b = .53, k = 3.6, puncak = 1.12, mesin, moncong = .66, rm = .3, dagu = 0, kan = 'jeruji', sy, ek, sr = {}, rd, ekor = .3, st, kip = {}, punggung = .42, ...S }) => {
  const e = mesin ? mesin.s + mesin.L * .82 : moncong, R = mesin ? mesin.R : rm, l = P - .12, top = z + puncak;
  const badan0 = mesin ? [[e, R * .93, R * .93, R * .96, z, 2.05], [e + .7, Math.max(a * 1.06, R * .84), Math.max(h * .98, R * .86), Math.max(b, R * .92), z, 2.1]] : [[e, R, R, R * 1.05 + dagu, z, 2, dagu ? 2.3 : 2], [e + .75, a * .88, h * .74, b * .86 + dagu, z, 2.2], [k - 1.15, a * .98, h * .88, b * 1.02 + dagu * .4, z, 2.2]];
  const kn = { jeruji: { st: [[k - .95, .2, top - .56, 2.3], [k - .6, .32, top - .13, 2.5], [k, .35, top, 2.4], [k + .62, .31, top - .11, 2.3], [k + 1.3, .14, top - .54]], bingkai: [k - .6, k, k + .6], ruas: [[k - .58], [k + .62, 'kanopi']] },
    punggung: { st: [[k - .95, .2, top - .56, 2.3], [k - .6, .32, top - .13, 2.5], [k, .345, top, 2.4], [k + .5, .32, top - .06, 2.3], [k + .62, .24, top - .3, 2.2]], bingkai: [k - .6, k - .1, k + .42], ruas: [[k - .58], [k + .42, 'kanopi']] },
    gelembung: { st: [[k - .95, .2, top - .58, 2.3], [k - .55, .33, top - .14, 2.3], [k, .365, top, 2.2], [k + .65, .33, top - .09, 2.1], [k + 1.8, .11, top - .62]], bingkai: [k - .55], rel: [[52, k - .95, k - .55]], ruas: [[k - .53], [k + 1.8, 'kanopi']] } }[kan];
  const H = sr.h ?? 1.6, m = sr.m ?? 1, T = { bulat: [[.14, .72, .5], [.38, 1.25, 1.1], [.7, 1.8, 1.5], [H * .72, 1.35, 1.08], [H * .93, 1.05, .72], [H, .85, .4]], lancip: [[.14, .68, .5], [.38, 1.3, 1.15], [.7, 1.75, 1.5], [H * .78, 1.12, .92], [H * .95, .86, .6], [H, .74, .35]], persegi: [[.14, .72, .6], [.38, 1.35, 1.25], [.68, 1.75, 1.6], [H * .8, 1.22, 1.1], [H * .97, 1.0, .85], [H, .95, .7]], lebar: [[.14, .78, .7], [.4, 1.45, 1.42], [.7, 1.75, 1.68], [H * .7, 1.42, 1.35], [H * .92, 1.02, .88], [H, .8, .45]] }[sr.t || 'bulat'];
  const s0 = P - (sr.s ?? 0), [sA, cA, sU, cU, zA, zU, r] = sy || [];
  return { bidik: 1, k: .3,
    badan: st || [...badan0, [k + .25, a, h, b * .97, z + .01, 2.1], [k + 1.25, a * .84, h * .93, b * .84, z + .05], [P * .74, a * .52, h * .62, b * .56, z + .14], [P * .89, a * .22, h * .32, b * .26, z + .25], [l, .03, .08, .06, z + ekor + .02]],
    kursi: [{ s: k, ...(kan === 'terbuka' ? { angin: true } : {}) }], ...(kn ? { kanopi: [{ ...kn, geser: ['pz', 0, -.65] }] } : {}), ...(kan === 'punggung' ? { sandaran: [[k + .5, P * .26, punggung]] } : kan === 'terbuka' ? { sandaran: [[k + .36, P * .2, .3]] } : {}),
    ...(mesin ? { mesin: { z, mulut: R * .7, ...mesin } } : {}), kipas: { z, R: 1.5, ...(mesin ? { s: mesin.s - .22, spinner: [.17, .44] } : { spinner: [rm + .005, moncong * 1.36] }), ...kip },
    ...(sy ? { sayap: { st: [[.4, sA, cA, zA, .15], [L / 2, sU, cU, zU, .09]], r: r ?? .7, ail: [L * .29, L * .46, .78], flap: [.62, L * .28, .81] } } : {}),
    ekor: { st: [[.05, ek[1], ek[2], z + (ek[5] ?? ekor + .06), .1], [ek[0], ek[3], ek[4], z + (ek[5] ?? ekor + .06), .07]], r: ek[6] ?? .42, elev: [.2, ek[0] - .15, ek[1] + ek[2] * .6] },
    sirip: [{ st: T.map(([dz, ds, c]) => [z + dz + (sr.z || 0), s0 - ds * m, c * m]), kemudi: [z + .16 + (sr.z || 0), z + H * .97 + (sr.z || 0), s0 - .72 * m + .02, s0 - .72 * m] }],
    roda: { utama: { x: rd[0], s: rd[1], R: rd[2] ?? .35, W: .19, sa: rd[1] + .27, sumur: [Math.max(.6, rd[0] - .75), rd[1] + .42, .35] }, ekor: { s: P - 1.15, R: .14 } }, panel: [e + .55, k - 1.0, k + 1.45, P * .72, P * .85], garis: [[8, e + .3, P * .88], [172, e + .3, P * .88]], pitot: [-L * .42, 3], ...S };
};

/* ================= Inggris ================= */
/* Ciri: leluhurnya si sayap lonjong: BALING-BALING KAYU DUA BILAH, sayap elips tipis tanpa meriam menonjol, satu radiator di bawah sayap kanan, loreng coklat-hijau, perut setengah hitam setengah putih disederhanakan. P 9,12 × L 11,23 × T 3,48 */
pesawat('pemburu-lonjong-kayu-38', ['Pemburu sayap lonjong pertama', KP, 'Supermarine Spitfire Mk I', 1938, [11.23, 9.12, 3.48]], {
  ...tempur(11.23, 9.12, { cat: { atas: '#4a5539', bawah: '#a9b8a8', spinner: '#23262a' }, kamo: { warna: ['#6e5d40'], n: 6, r: 1.5, benih: 38 }, z: 1.72, a: .39, h: .53, b: .58, k: 4.05, rm: .27, moncong: .5, ekor: .24, kip: { n: 2, kayu: 1, R: 1.62, lebar: .3, spinner: [.275, .6] }, sr: { h: 1.45, t: 'bulat' }, ek: [1.6, 7.35, 1.15, 7.65, .7], rd: [.95, 2.35, .32], gas: [1.05, 2.1, 3, 1.92, .055] }),
  sayap: { elips: [.4, 5.615, 2.55, 3.25], z: 1.34, dih: .1, ail: [3.3, 5.0, .78], flap: [.62, 3.2, .82] }, radiator: [[1.75, 3.45, 1.25, .46, .85, .2]], antena: [4.75, 2.32, 8.7, 3.1, .4],
}, (K, J) => K.ulang('tambalan', kotak(.13, .03, .1, 0, 0, 0, .01), [2.35, 2.55, 3.15, 3.7].flatMap(x => [[x, J.tepi(x) + .02, J.zSayap(x)], [-x, J.tepi(x) + .02, J.zSayap(x)]]), CAT('#a5382a', .7)));

/* Ciri: sayap lonjong generasi terakhir: HIDUNG PANJANG bertonjolan, baling-baling LIMA BILAH, dua radiator kotak dalam, meriam panjang, sirip lancip besar, kanopi gelembung, abu-hijau. P 9,95 × L 11,23 × T 3,86 */
pesawat('pemburu-lonjong-lima-bilah-44', ['Pemburu sayap lonjong lima bilah', KP, 'Supermarine Spitfire FR Mk XIV', 1944, [11.23, 9.95, 3.86]], {
  ...tempur(11.23, 9.95, { cat: { atas: '#55604a', bawah: '#a3adb0', spinner: '#a3adb0' }, kamo: { warna: ['#6f757a'], n: 6, r: 1.5, benih: 14 }, zona: [pita(7.7, .4, '#b9c0a6')], z: 1.78, a: .4, h: .52, b: .58, k: 4.9, rm: .31, moncong: .62, ekor: .24, kan: 'gelembung', kip: { n: 5, R: 1.59, lebar: .24, spinner: [.315, .86] }, sr: { h: 1.62, t: 'lebar' }, ek: [1.6, 8.05, 1.2, 8.35, .75], rd: [.98, 2.95, .34], gas: [1.2, 2.5, 6, 2.02, .042] }),
  sayap: { elips: [.4, 5.615, 2.55, 4.05], z: 1.38, dih: .1, ail: [3.3, 5.0, .78], flap: [.62, 3.2, .82] }, radiator: [[1.75, 4.35, 1.28, .56, 1.15, .3]], laras: [[[[2.35, 3.55, 1.5]], .75, .032, .5]],
}, (K, J) => { DUA.forEach(([s, n]) => K.add('benjol_' + n, badan([[J.Y(.95), .04, .04, .05, 2.05], [J.Y(1.4), .12, .1, .1, 2.12], [J.Y(2.4), .11, .1, .1, 2.14], [J.Y(3.1), .03, .03, .04, 2.12]], { xc: s * .2, seg: 14, n: 3 }), J.A)); corong(K, J, 'karburator', [2.2, 3.3], [.13, .11], 1.24, .08, J.P); });

/* Ciri: penerus si dagu menganga: dagu radiator TETAP BESAR tetapi sayap TIPIS LONJONG BERUJUNG RATA, sirip punggung panjang, empat bilah, kanopi gelembung, garis-garis invasi di perut belakang. P 10,26 × L 12,49 × T 4,9 */
pesawat('pemburu-prahara-dagu-44', ['Pemburu dagu besar tercepat', KP, 'Hawker Tempest Mk V', 1944, [12.49, 10.26, 4.9]], {
  cat: { atas: '#55604a', bawah: '#a3adb0', spinner: '#a3adb0' }, kamo: { warna: ['#6f757a'], n: 6, r: 1.6, benih: 45 }, k: .15, bidik: 1, zona: [[6.2, 6.5, '#d9d9d2'], [6.5, 6.8, '#26282b'], [6.8, 7.1, '#d9d9d2']],
  badan: [[.74, .33, .33, .64, 2.2, 2, 2.3], [1.05, .39, .37, .88, 2.2, 2, 2.5], [2.0, .44, .46, .9, 2.22, 2.2, 2.5], [3.0, .46, .53, .7, 2.22, 2.2], [4.3, .45, .58, .6, 2.22, 2.1], [5.5, .37, .5, .5, 2.24], [7.1, .24, .37, .32, 2.3], [8.8, .1, .24, .16, 2.38], [10.0, .03, .1, .08, 2.44]],
  kipas: { z: 2.2, R: 2.13, n: 4, lebar: .3, spinner: [.34, .98] }, gas: [1.3, 2.4, 6, 2.44, .045],
  kursi: [{ s: 4.2 }], kanopi: [{ st: [[3.2, .24, 2.82, 2.3], [3.62, .34, 3.3, 2.3], [4.2, .37, 3.48, 2.2], [4.95, .34, 3.4, 2.1], [6.2, .1, 2.78]], bingkai: [3.62], rel: [[52, 3.2, 3.62]], ruas: [[3.64], [6.2, 'kanopi']], geser: ['pz', 0, -.8] }],
  sayap: { st: [[.42, 3.0, 2.95, 1.78, .14], [2.2, 3.05, 2.85, 1.74, .13], [4.0, 3.3, 2.45, 1.93, .11], [5.4, 3.7, 1.85, 2.08, .1], [6.0, 4.0, 1.4, 2.14, .09], [6.245, 4.25, 1.0, 2.17, .07]], r: 0, ail: [3.9, 5.7, .8], flap: [.6, 3.8, .82] }, ekor: { st: [[.05, 8.25, 1.5, 2.58, .11], [2.05, 8.6, .95, 2.58, .08]], r: .45, elev: [.2, 1.9, 9.2] },
  sirip: [{ st: [[2.2, 9.5, .6], [2.45, 8.7, 1.45], [2.7, 7.0, 3.1], [2.95, 8.0, 2.1], [3.5, 8.6, 1.45], [4.05, 9.0, .98], [4.25, 9.2, .5]], kemudi: [2.22, 4.18, 9.5, 9.45] }],
  roda: { utama: { x: 2.1, s: 2.95, R: .4, W: .22, xa: 2.25, sa: 3.45, sumur: [1.05, 3.6, .6] }, ekor: { s: 8.7, R: .17 } }, laras: [[[[2.6, 3.05, 1.8], [2.9, 3.1, 1.82]], .3, .03, .5]], muatan: [['tangki', 3.5, 3.0, 1.45, .2, 2.1]], panel: [2.05, 3.0, 5.5, 8.4], garis: [[20, 1, 3], [-8, 3, 8.6]], pitot: [-5.4, 3.7],
}, (K, J) => { K.add('mulut_radiator', silinder(.32, .03, 0, J.Y(.735), 1.84, 'y', 26), HITAM); K.add('mulut_inti', silinder(.11, .05, 0, J.Y(.72), 1.8, 'y', 16), LOGAM); });

/* ================= Amerika Serikat ================= */
/* Ciri: si gemuk versi PUNGGUNG PISAU: hidung lonjong raksasa, kanopi berbingkai yang menyatu ke punggung tajam sampai sirip, hidung putih, empat bilah. P 11 × L 12,42 × T 4,47 */
pesawat('pemburu-gemuk-punggung-pisau-43', ['Pemburu gemuk punggung pisau', KP, 'Republic P-47C/D Thunderbolt "Razorback"', 1943, [12.42, 11.0, 4.47]], {
  cat: { atas: '#59643f', bawah: '#8f979a', hidung: '#d9d9d2', ekor: '#59643f' }, k: .25, bidik: 1, o: 3.9,
  badan: [[1.5, .62, .7, .86, 2.05, 2.1, 2.2], [2.3, .6, .7, .92, 2.05, 2.2, 2.3], [3.9, .54, .74, .92, 2.05, 2.2], [5.2, .46, .8, .78, 2.08, 2, 2.2], [6.9, .33, .68, .54, 2.14, 1.8], [8.8, .17, .42, .28, 2.24, 1.8], [10.8, .03, .12, .08, 2.36]],
  mesin: { s: .62, z: 1.98, R: .72, L: 1.1, mulut: .52, n: 9, baris: 2, pipih: 1.12 }, kipas: { s: .36, z: 2.02, R: 1.86, n: 4, lebar: .3, spinner: [.17, .4] },
  kursi: [{ s: 4.5 }], kanopi: [{ st: [[3.5, .22, 2.84, 2.2], [3.95, .35, 3.22, 2.1], [4.55, .38, 3.36, 2], [5.15, .35, 3.3, 1.9], [5.4, .3, 3.1, 1.9]], bingkai: [3.95, 4.4, 5.1], ruas: [[3.97], [5.1, 'kanopi']], geser: ['pz', 0, -.7] }], sandaran: [[5.15, 4.4, .5]],
  sayap: { elips: [.5, 6.21, 2.95, 3.75], z: 1.62, dih: .1, t0: .13, pangkat: .4, ail: [3.7, 5.6, .8], flap: [.7, 3.6, .82] }, ekor: { st: [[.05, 8.7, 1.6, 2.5, .1], [2.45, 9.1, .9, 2.5, .07]], r: .6, elev: [.2, 2.2, 9.6] },
  sirip: [{ st: [[2.3, 10.2, .6], [2.6, 9.3, 1.5], [2.95, 8.5, 2.2], [3.5, 9.1, 1.5], [4.05, 9.6, .95], [4.3, 9.9, .45]], kemudi: [2.32, 4.24, 10.2, 10.15] }],
  roda: { utama: { x: 2.2, s: 3.2, R: .43, W: .24, sa: 3.5, sumur: [1.35, 3.8, .4] }, ekor: { s: 9.3, R: .17 } }, laras: [[deret(2.6, 3.2, 4).map((x, i) => [x, 3.0 + i * .02, 1.78 + i * .015]), .5, .02]], muatan: [['tangki', 0, 2.9, .82, .27, 2.6]], panel: [2.2, 3.3, 6.0, 7.6, 9.2], garis: [[-5, 1.7, 9.6], [185, 1.7, 9.6]], pitot: [-5.4, 3.4], antena: [5.9, 2.95, 10.0, 4.3, .4],
}, (K, J) => { corong(K, J, 'dagu', [.72, 2.4], [.3, .26], 1.3, .06, J.HD); K.ulang('buang_samping', kotak(.05, .5, .3, 0, 0, 0, .02), DUA.map(([s]) => [s * .42, J.Y(6.7), 1.98]), GELAP); });

/* Ciri: si pengawal versi awal: kanopi SEMPIT BERBINGKAI yang rata dengan punggung tinggi, radiator perut besar, empat bilah, hidung ramping merah, hijau zaitun. P 9,83 × L 11,28 × T 4,16 */
pesawat('pemburu-pengawal-punggung-43', ['Pemburu pengawal punggung tinggi', KP, 'North American P-51B/C Mustang', 1943, [11.28, 9.83, 4.16]], {
  ...tempur(11.28, 9.83, { cat: { atas: '#59643f', bawah: '#8f979a', spinner: '#a5382a', hidung: '#a5382a' }, z: 1.9, a: .43, h: .62, b: .58, k: 4.0, rm: .33, moncong: .64, kan: 'punggung', punggung: .52, ekor: .26, puncak: 1.17, kip: { n: 4, R: 1.7, lebar: .28, spinner: [.335, .92] }, sr: { h: 1.72, t: 'persegi' }, ek: [2.0, 7.75, 1.35, 8.05, .8], rd: [1.8, 2.85, .37], gas: [1.2, 2.35, 6, 2.12, .042], sy: [2.75, 2.75, 3.25, 1.3, 1.42, 1.85, .25] }),
  zona: [[.64, 1.25, '#a5382a']], radiator: [[0, 5.2, 1.4, .72, 2.1, .46]], laras: [[[[2.3, 2.95, 1.6], [2.6, 3.0, 1.62]], .28]], muatan: [['tangki', 2.75, 2.85, 1.18, .22, 2.3]], antena: [5.3, 2.5, 9.0, 3.6, .3],
}, (K, J) => { corong(K, J, 'karburator', [.72, 2.2], [.13, .1], 1.52, 0, J.A); });

/* Ciri: pemburu perak 1937: sayap SETENGAH ELIPS bertepi depan lurus, roda melipat ke belakang dalam rumah menonjol, kanopi panjang dengan jendela bagasi, mesin bundar gemuk. Dipakai Filipina 1941. P 7,67 × L 10,97 × T 2,97 */
pesawat('pemburu-perak-setengah-lonjong-37', ['Pemburu perak setengah lonjong', KP, 'Seversky P-35A (dipakai Filipina 1941)', 1937, [10.97, 7.67, 2.97]], {
  ...tempur(10.97, 7.67, { cat: { atas: '#b4b9ba', bawah: '#b4b9ba', ekor: '#b4b9ba', perak: 1, spinner: '#8d9294', bingkai: '#8d9294' }, satuWarna: 1, z: 1.62, a: .5, h: .6, b: .62, k: 3.4, puncak: 1.17, mesin: { s: .5, R: .64, L: .85, n: 7, baris: 2 }, kip: { R: 1.45 }, sr: { h: 1.45, t: 'bulat', m: .95 }, ek: [1.85, 6.0, 1.2, 6.3, .7], rd: [1.45, 2.15, .36] }),
  kanopi: [{ st: [[2.45, .24, 2.24, 2.4], [2.8, .36, 2.66, 2.5], [3.4, .39, 2.79, 2.4], [4.1, .36, 2.72, 2.3], [5.3, .2, 2.32]], bingkai: [2.8, 3.4, 4.0, 4.6], ruas: [[2.82], [4.0, 'kanopi']], geser: ['pz', 0, -.6] }],
  sayap: { st: [[.45, 2.1, 2.5, 1.24, .16], [2.0, 2.12, 2.4, 1.34, .15], [3.6, 2.2, 1.98, 1.44, .12], [4.6, 2.35, 1.5, 1.51, .1], [5.2, 2.6, .98, 1.55, .08], [5.485, 2.95, .4, 1.57, .05]], r: 0, ail: [3.1, 4.9, .8], flap: [.7, 3.0, .82] }, garis: [[-10, 1.3, 6.8], [190, 1.3, 6.8]], antena: [4.7, 2.3, 7.0, 3.0, .35],
}, (K, J) => K.ulang('rumah_kaki', badan([[J.Y(1.95), .1, .12, .1, 1.24], [J.Y(2.5), .21, .1, .22, 1.24], [J.Y(4.2), .18, .06, .16, 1.28], [J.Y(4.8), .03, .03, .04, 1.32]], { n: 2, seg: 14 }), [[-1.45, 0, 0], [1.45, 0, 0]], J.P));

/* Ciri: pencegat ringan Hindia Belanda: badan LANGSING di belakang mesin bundar, sayap menyapu balik di tepi belakang bersudut, kaki roda melipat ke dalam gondola bawah sayap, kanopi rendah. KNIL di Jawa 1942. P 8,28 × L 10,67 × T 2,72 */
pesawat('pemburu-iblis-jawa-41', ['Pencegat ringan pembela Jawa', KP, 'Curtiss-Wright CW-21B Demon (dipakai KNIL 1942)', 1941, [10.67, 8.28, 2.72]], {
  ...tempur(10.67, 8.28, { cat: { atas: '#57604a', bawah: '#9aa3a3', bingkai: '#3f4636' }, kamo: { warna: ['#6d5b43'], n: 5, r: 1.4, benih: 21 }, z: 1.5, a: .43, h: .5, b: .52, k: 3.55, puncak: 1.12, mesin: { s: .55, R: .6, L: .7, n: 9 }, kip: { R: 1.35 }, sr: { h: 1.22, t: 'bulat', m: .9 }, ek: [1.65, 6.75, 1.0, 7.1, .62], rd: [1.38, 2.15, .32], ekor: .22 }),
  sayap: { st: [[.4, 1.9, 2.9, 1.16, .14], [1.6, 2.3, 2.2, 1.22, .13], [5.335, 3.55, .85, 1.52, .08]], r: .45, ail: [3.0, 4.9, .77], flap: [.65, 2.9, .82] }, laras: [[[[.17, 1.35, 1.96]], .35]], antena: [4.9, 2.1, 7.6, 2.7, .3],
}, (K, J) => K.ulang('gondola_kaki', badan([[J.Y(1.95), .06, .06, .06, 1.12], [J.Y(2.4), .17, .08, .2, 1.13], [J.Y(3.7), .14, .06, .16, 1.17], [J.Y(4.4), .03, .03, .04, 1.21]], { n: 2, seg: 14 }), [[-1.38, 0, 0], [1.38, 0, 0]], J.P));

/* ================= Jepang ================= */
/* Ciri: pemburu ringan 1937: RODA TETAP bersepatu ramping, sayap lurus lebar, kanopi kaca bening bulat, badan sangat ringkas, abu terang. P 7,53 × L 11,31 × T 3,25 */
const nate = (o = {}) => ({ ...tempur(11.31, 7.53, { cat: { atas: '#a9ada3', bawah: '#a9ada3', hidung: '#a9ada3' }, satuWarna: 1, z: 1.62, a: .4, h: .5, b: .5, k: 3.3, kan: 'gelembung', mesin: { s: .55, R: .58, L: .75, n: 9 }, kip: { n: 2, R: 1.45, lebar: .27, spinner: [.17, .42] }, sr: { h: 1.45, t: 'bulat', m: .92 }, ek: [1.75, 6.0, 1.1, 6.3, .62], rd: [1.35, 1.95, .34], ekor: .22, sy: [2.0, 2.05, 2.35, 1.0, 1.24, 1.72, .7] }),
  roda: { utama: { jenis: 'sepatu', x: 1.35, s: 1.95, R: .33, W: .17, za: 1.24, sa: 2.35, tiang: [.4, .13], ekor: 1.9 }, ekor: { s: 6.6, tongkat: 1 } }, laras: [[[[.14, 1.35, 2.06]], .35]], ...o });
pesawat('pemburu-roda-sepatu-jepang-37', ['Pemburu ringan roda tetap Jepang', KP, 'Nakajima Ki-27 Otsu', 1937, [11.31, 7.53, 3.25]], nate({ zona: [[5.7, 5.95, '#a5382a']], antena: [4.4, 2.1, 6.8, 3.0, .35] }));

/* Ciri: pesawat latih lanjut "Nishikoren": bentuk pemburu ringan roda tetap itu, tetapi DUA KOKPIT TERBUKA berderet, mesin lebih kecil, oranye latih. Diterbangkan AURI 1945–1947. P 7,85 × L 11,5 × T 3 */
pesawat('latih-nishikoren-45', ['Pesawat latih Nishikoren', KL, 'Mansyu Ki-79b (Nishikoren, dipakai AURI 1945–1947)', 1945, [11.5, 7.85, 3.0]], nate({
  cat: { atas: '#c9803a', bawah: '#c9803a', hidung: '#33362f' }, badan: [[1.15, .5, .5, .52, 1.6, 2.05], [1.9, .43, .48, .52, 1.6, 2.1], [2.9, .4, .5, .5, 1.61, 2.1], [4.4, .36, .5, .46, 1.65, 2.1], [5.7, .23, .36, .3, 1.75], [6.9, .1, .2, .14, 1.85], [7.75, .03, .07, .06, 1.92]],
  kanopi: undefined, kursi: [{ s: 3.1, angin: true, z: 1.5 }, { s: 4.35, angin: true, z: 1.56 }], sandaran: [[4.72, 1.7, .24]], mesin: { s: .55, z: 1.6, R: .53, L: .7, mulut: .4, n: 9 }, kipas: { s: .33, z: 1.6, R: 1.4, n: 2, kayu: 1, spinner: [.12, .3] },
  sayap: { st: [[.4, 2.0, 2.05, 1.22, .15], [5.75, 2.35, 1.0, 1.7, .09]], r: .7, ail: [3.3, 5.3, .78], flap: [.62, 3.2, .81] }, sirip: [{ st: [[1.74, 7.2, .46], [1.98, 6.7, 1.0], [2.3, 6.2, 1.35], [2.65, 6.6, .97], [2.95, 6.88, .65], [3.05, 7.07, .36]], kemudi: [1.76, 3.0, 7.2, 7.18] }], ekor: { st: [[.05, 6.25, 1.1, 1.88, .1], [1.75, 6.55, .62, 1.88, .07]], r: .42, elev: [.2, 1.6, 6.9] },
  roda: { utama: { jenis: 'sepatu', x: 1.35, s: 1.95, R: .33, W: .17, za: 1.22, sa: 2.35, tiang: [.36, .12], ekor: 1.8 }, ekor: { s: 6.9, tongkat: 1 } }, laras: [], panel: [1.7, 5.2], garis: [[10, 1.3, 7], [170, 1.3, 7]],
}));

/* Ciri: pencegat berhidung BESAR dan sayap PENDEK: badan belakang mengecil tajam seperti berudu, spinner lancip, sirip jauh di belakang, perak-hijau berbercak. P 8,84 × L 9,45 × T 3,12 */
pesawat('pemburu-berudu-jepang-42', ['Pencegat sayap pendek Jepang', KP, 'Nakajima Ki-44-II Shoki', 1942, [9.45, 8.84, 3.12]], {
  ...tempur(9.45, 8.84, { cat: { atas: '#a5aaa5', bawah: '#a5aaa5', perak: 1, bingkai: '#4b5540', spinner: '#7a4a35' }, satuWarna: 1, kamo: { warna: ['#4f5f42'], n: 34, r: .42, benih: 44 }, z: 1.62, a: .42, h: .56, b: .56, k: 3.5, mesin: { s: .75, R: .66, L: 1.0, n: 7, baris: 2 }, kip: { R: 1.46, spinner: [.24, .62], s: .46 }, sr: { h: 1.5, t: 'lancip', s: -.0 }, ek: [2.1, 6.55, 1.05, 6.9, .6], rd: [1.45, 2.1, .33], sy: [2.15, 2.2, 2.7, .98, 1.22, 1.58, .5] }),
  sirip: [{ st: [[1.8, 8.1, .55], [2.05, 7.65, 1.0], [2.35, 7.25, 1.35], [2.8, 7.6, .98], [3.1, 7.9, .65], [3.2, 8.1, .35]], kemudi: [1.82, 3.15, 8.15, 8.12] }], laras: [[[[.16, 1.6, 2.1]], .35], [[[2.0, 2.4, 1.36]], .35]], muatan: [['tangki', 1.95, 2.35, .92, .19, 1.7]], zona: [[7.0, 7.3, '#d9d9d2']], antena: [4.9, 2.2, 8.0, 3.1, .3],
}, (K, J) => corong(K, J, 'pendingin', [1.75, 2.7], [.2, .16], 1.1, .06, J.P));

/* Ciri: si hidung runcing yang DIGANTI MESIN BUNDAR darurat: cowling lebar menempel di badan sempit, sirip dan sayap panjang ramping tetap, kanopi gelembung rendah, hijau tua. P 8,82 × L 12 × T 3,75 */
pesawat('pemburu-ganti-mesin-45', ['Pemburu ganti mesin bundar', KP, 'Kawasaki Ki-100-I Otsu', 1945, [12, 8.82, 3.75]], {
  ...tempur(12, 8.82, { cat: { atas: '#46533b', bawah: '#a9ada6', spinner: '#6b4433' }, z: 1.72, a: .41, h: .5, b: .54, k: 3.95, kan: 'gelembung', mesin: { s: .7, R: .62, L: 1.05, n: 7, baris: 2 }, kip: { R: 1.5, spinner: [.23, .6], s: .42 }, sr: { h: 1.65, t: 'lancip' }, ek: [1.85, 7.1, 1.15, 7.45, .65], rd: [1.95, 2.35, .35], sy: [2.5, 2.35, 2.95, .95, 1.28, 1.86, .85] }),
  laras: [[[[.15, 1.75, 2.12]], .35], [[[2.35, 2.65, 1.5]], .4]], muatan: [['tangki', 2.75, 2.55, 1.02, .2, 1.9]], zona: [[6.1, 6.4, '#d9d9d2']], antena: [5.7, 2.2, 8.1, 3.3, .3],
}, (K, J) => { K.ulang('gas_samping', pipa([[0, 0, 0], [0, .22, 0]], .035), DUA.flatMap(([s]) => [1.98, 1.86, 1.74, 1.62, 1.5].map(z => [s * .53, J.Y(1.72), z])), KNALPOT); corong(K, J, 'pendingin', [1.55, 2.7], [.2, .15], 1.08, .1, J.P); });

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-baling-20.mjs', ASET);
