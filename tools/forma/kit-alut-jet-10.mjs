// Kit alutsista: jet tempur, serang, dan latih buatan Amerika Serikat (tambahan). Mesin keluarganya di kit-alut-jet.mjs (baca kepalanya untuk arti data).
// Pakai: node tools/forma/kit-alut-jet-10.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci>
import { jet as buat, tulis, Kulit, kotak, silinder, pipa, bola, bubutY, prismaZ, HITAM, BENING, KROM, LAMPU, CAT, DUA, M, hex, f, pts2 } from './kit-alut-jet.mjs';
import { SPEK } from './kit-alut-jet-2.mjs';
export const DATA = {};
const ASET = {}, jet = (k, i, S, c) => buat(k, i, S, c, DATA, ASET);
export const G1 = 'Jet perintis 1942–1955', G2 = 'Jet supersonik 1955–1965', G3 = 'Jet Perang Dingin 1960–1970', G4 = 'Jet tempur 1970–1990', GS = 'Jet serang', GL = 'Jet latih bersenjata', G45 = 'Jet tempur modern', G5 = 'Jet siluman';
export const PERAK = { atas: '#aeb3b6', kilap: [.42, .5], garis: '#73797d' };
export const KACA_GELAP = M('glass', hex('#3a3428'), .15, .3), KACA_CARI = M('glass', hex('#26323a'), .1, .3);
/** gelondong kecil di mana saja: st = [[s, setengah lebar, atas, bawah, z], …] */
export const lonjong = (K, nama, xc, st, bahan, o = {}) => K.add(nama, new Kulit(st, { seg: 14, n: 3, xc, ...o }).loft(), bahan);
/** lempeng tegak (tiang mesin, sirip kecil) dari titik [s, z] */
export const lempengX = (K, nama, x, t, P, bahan) => K.add(nama, `extrude2d(${pts2(P)}, z0=${f(-t / 2)}, z1=${f(t / 2)}) | rot(90,0,90) | move(${f(x)},0,0)`, bahan);
export const moncong = (K, nama, titik, bahan = HITAM, R = .03) => DUA.forEach(([s, n]) => K.ulang(nama + n, bola(R, .16, R, 0, 0, 0, 6), titik.map(([x, q, z]) => [s * x, q, z]), bahan));
export const kait = (K, J, s0, s1, z0, z1) => { K.add('kait_ekor', pipa([[0, s0, z0], [0, s1, z1 + .12], [0, s1 + .25, z1]], .045), J.B.kaki); K.add('kait_ujung', kotak(.14, .14, .08, 0, s1 + .28, z1 - .02, .02), HITAM); };
/** batang katapel di roda depan */
export const tarikKatapel = (K, J, s, R) => K.add('r_kakid_tarik', `${pipa([[0, s - .05, R * 1.5], [0, s - R * 1.9, R * .75]], .035)} | add(${kotak(.22, .09, .06, 0, s - R * 1.95, R * .72, .02)})`, HITAM);
/* --- alat jet siluman (salinan kecil dari kit-alut-jet-3) --- */
export const segi = (s, [zp, a, za, b, zb, c, zc, d, zd, e, ze]) => [s, [[0, zp], [a, za], [b, zb], [c, zc], [d, zd], [e, ze], [0, ze]]];
export const lancip = (s, z) => segi(s, [z + .012, .004, z + .011, .008, z + .008, .012, z, .008, z - .008, .004, z - .011]);
export const bd = (s, w, z, ha, hb, { a = .3, b = .66, kb = .52, d = .72, kd = .74, e = .36 } = {}) => segi(s, [z + ha, a * w, z + ha * .94, b * w, z + ha * kb, w, z, d * w, z - hb * kd, e * w, z - hb]);
export const mp = (s, xd, xl, za, zs, zb) => { const w = xl - xd; return [s, [[xl, zs], [xl - .24 * w, za - .06], [xl - .6 * w, za], [xd, zs], [xd + .04, zb + .3 * (zs - zb)], [xl - .6 * w, zb], [xl - .22 * w, zb + .1]]]; };
export const mulutS = (st, o = {}) => ({ penuh: true, sudut: 3, st, miring: [-14, 22], geser: .3, tebal: .03, dalam: 1.0, n: 1, dua: 1, ...o });
const SIL = { atas: '#727b80', bawah: '#7d868b', sirip: '#727b80', radom: '#666f74', tepi: '#8b9398', kilap: [.5, .22], bingkai: '#646c71' };
export const resepSiluman = S => ({ era: 'lebar', tongkat: 'kanan', halus: 26, sudut: 3, n: 3, belah: 0, meriam: [], ...S, cat: { ...SIL, ...(S.warnai || {}) } });
const siluman = (k, i, S, c) => jet(k, i, resepSiluman(S), c);
const benjol = (K, J, x, s, z, a, b, c) => DUA.forEach(([k, n]) => K.add('benjol' + n, bola(a, b, c, k * x, s, z), J.B.atas));

/* ================= jet siluman ================= */
/* Ciri: badan gemuk F-35 dengan sayap JAUH lebih lebar bergaris lipat, ekor besar, roda depan ganda berbatang katapel, kait pendarat. P 15,7 × L 13,11 × T 4,48 */
siluman('jet-siluman-kapal-induk-19', ['Jet siluman kapal induk satu mesin', G5, 'F-35C', 2019, [13.11, 15.7, 4.48]], {
  warnai: { atas: '#71797e', bawah: '#7c8489', sirip: '#71797e', radom: '#646c71' }, panjang: 15.6,
  badan: [lancip(0, 1.95), segi(.3, [2.09, .08, 2.08, .16, 2.03, .22, 1.94, .15, 1.84, .08, 1.8]), segi(1.2, [2.24, .16, 2.23, .33, 2.13, .44, 1.96, .32, 1.71, .16, 1.64]), segi(2.4, [2.34, .22, 2.32, .46, 2.2, .59, 1.99, .45, 1.65, .22, 1.55]), segi(3.8, [2.46, .3, 2.44, .6, 2.28, .76, 2.03, .6, 1.54, .3, 1.38]), segi(5.2, [2.62, .38, 2.58, .72, 2.36, .9, 2.08, .74, 1.45, .42, 1.2]), segi(7.2, [2.88, .4, 2.82, 1.02, 2.5, 1.42, 2.14, 1.22, 1.42, .72, 1.06]), segi(10, [2.92, .42, 2.86, 1.05, 2.5, 1.5, 2.12, 1.26, 1.42, .72, 1.06]), segi(12.5, [2.74, .4, 2.68, .92, 2.42, 1.3, 2.08, 1.0, 1.52, .55, 1.26]), segi(14.2, [2.52, .3, 2.48, .52, 2.32, .64, 2.0, .52, 1.62, .3, 1.46])],
  radom: 1.35, panel: [2.6, 5.9, 8.2, 10.4, 12.4],
  kanopi: { st: [[2.35, .06, 2.36], [2.9, .34, 2.72], [3.7, .44, 2.98], [4.6, .43, 3.04], [5.5, .33, 2.86], [6.0, .24, 2.8]], depan: 2.35, buka: 'depan', maks: .75, kaca: '#b9ab86', kursi: [[4.35]], bingkai: [3.45] },
  mulut: [{ penuh: true, sudut: 3, st: [[4.75, [[1.36, 2.16], [1.18, 2.42], [.86, 2.5], [.62, 2.2], [.66, 1.5], [.9, 1.3], [1.16, 1.42]]], [6.2, [[1.42, 2.15], [1.18, 2.5], [.86, 2.62], [.55, 2.2], [.6, 1.4], [.86, 1.18], [1.2, 1.38]]], [7.6, [[1.5, 2.13], [1.12, 2.5], [.8, 2.6], [.5, 2.2], [.5, 1.35], [.8, 1.12], [1.24, 1.4]]]], miring: [-14, 22], geser: .28, tebal: .03, dalam: 1.0, n: 1, dua: 1 }],
  sayap: { st: [[1.2, 6.6, 6.35, 2.12, .32], [1.5, 7.05, 5.8, 2.12, .3], [4.6, 9.4, 3.05, 2.04, .14], [6.32, 10.72, 1.9, 2.0, .07], [6.555, 11.05, 1.3, 1.99, .04]], tepi: .16, gerakan: [1.75, 4.5, .75, 'flaperon'], garis: [[4.72, .76, 6.2, .74]], rusuk: [4.56, 4.64, 3.0] },
  ekor: { st: [[1.22, 12.2, 3.15, 1.98, .15], [3.85, 14.0, 1.6, 1.93, .06], [4.02, 14.25, 1.05, 1.93, .03]], tepi: .13, sPoros: 14.0 },
  sirip: [{ x: 1.12, st: [[2.3, 11.0, 3.15, 0, .18], [4.38, 13.0, 1.4, .88, .06], [4.48, 13.25, .9, .92, .03]], kemudi: [2.62, 4.15, .6] }],
  lain: [{ id: 'balok', x: 1.05, seg: 14, st: [[11.4, .2, .2, .2, 2.0, 2.6], [13.2, .24, .16, .2, 2.0, 2.8], [14.6, .1, .07, .08, 1.98, 2.4]], warna: 'atas' }],
  nosel: { s: 13.95, z: 2.0, R: .6, L: 1.1, R2: .5, kelopak: 15, gerigi: .22 },
  roda: { depan: [4.4, .28, .15, 2, 1.5], utama: [1.45, 9.2, .46, .32, 1, 1.75] },
}, (K, J) => { benjol(K, J, .72, 5.0, 1.95, .24, .75, .42); K.add('bidik_perut', bola(.17, .3, .13, 0, 2.55, 1.56, 12), KACA_GELAP); tarikKatapel(K, J, 4.4, .28); lonjong(K, 'rumah_kait', 0, [[11.6, .04, .04, .04, 1.36], [12.2, .14, .1, .16, 1.38], [13.6, .12, .1, .14, 1.5], [14.1, .04, .04, .04, 1.56]], J.B.bawah); });

/* Ciri: sayap INTAN (belah ketupat), dua ekor V sangat miring yang bergerak utuh, badan panjang bertepi tajam, dua gundukan mesin kotak di punggung, semburan keluar lewat parit di atas ekor. P 20,6 × L 13,3 × T 4,3 */
siluman('jet-siluman-intan-90', ['Purwarupa jet siluman sayap intan', G5, 'YF-23', 1990, [13.3, 20.6, 4.3]], {
  warnai: { atas: '#596268', bawah: '#6a747a', radom: '#50595e', tepi: '#737d83' }, panjang: 20.4,
  badan: [lancip(0, 2.1), bd(.4, .28, 2.1, .14, .16), bd(1.9, .62, 2.13, .34, .36), bd(3.8, .85, 2.18, .5, .52), bd(6, 1.02, 2.22, .66, .62), bd(8.4, 1.3, 2.24, .7, .66, { a: .24, b: .56 }), bd(11.5, 1.7, 2.24, .56, .62, { a: .3, b: .7 }), bd(15, 1.95, 2.24, .36, .5, { a: .4, b: .76 }), bd(17.6, 2.0, 2.24, .14, .28, { a: .5, b: .8 }), bd(19.0, 1.9, 2.24, .05, .08, { a: .5, b: .8 })],
  radom: 2.4, panel: [3.4, 9.2, 11.2, 13.4, 15.6], pitot: [0, 2.1, .04, .2],
  kanopi: { st: [[3.6, .08, 2.6], [4.2, .4, 3.0], [5.0, .5, 3.3], [5.9, .48, 3.36], [7.3, .24, 3.02]], depan: 4.75, kaca: '#b9ab86', kursi: [[5.55]], maks: .6 },
  mulut: [{ penuh: true, sudut: 3, st: [[8.0, [[2.05, 1.95], [1.9, 2.2], [1.2, 2.24], [.95, 2.0], [1.0, 1.55], [1.2, 1.36], [1.85, 1.42]]], [10, [[2.12, 1.96], [1.9, 2.26], [1.2, 2.3], [.9, 2.0], [.95, 1.5], [1.2, 1.3], [1.9, 1.38]]], [13.5, [[2.1, 2.0], [1.9, 2.26], [1.2, 2.28], [.85, 2.1], [.95, 1.7], [1.2, 1.55], [1.86, 1.64]]], [16.6, [[2.0, 2.12], [1.8, 2.24], [1.2, 2.26], [.9, 2.14], [1.0, 2.02], [1.2, 1.98], [1.8, 2.0]]]], miring: [-10, 14], geser: .22, tebal: .03, dalam: 1.1, n: 1, dua: 1 }],
  lain: [{ id: 'gundukan', x: 1.42, seg: 20, n: 3, st: [[7.6, .1, .06, .3, 2.45, 3], [9.2, .52, .46, .4, 2.42, 3.4], [12, .66, .56, .4, 2.38, 4], [15, .68, .44, .3, 2.34, 4.5], [17.2, .66, .2, .2, 2.28, 5]], panel: [10.4, 12.6, 14.8] }],
  sayap: { st: [[1.2, 7.4, 10.7, 2.26, .3], [2.0, 8.3, 9.2, 2.25, .42], [6.35, 12.05, 1.7, 2.2, .07], [6.65, 12.5, .8, 2.19, .03]], tepi: .2, gerakan: [2.6, 5.7, .8, 'flaperon'], garis: [], rusuk: [4.1] },
  sirip: [{ x: 1.8, utuh: 1, st: [[2.34, 15.0, 4.5, 0, .22], [4.1, 17.85, 1.85, 2.05, .08], [4.3, 18.4, .9, 2.28, .03]] }],
  roda: { depan: [5.6, .32, .16, 2, 1.7], utama: [1.75, 11.6, .5, .32, 1, 1.7] },
}, (K, J) => {
  // parit semburan di punggung ekor + ekor bergerigi dari atas
  DUA.forEach(([s, n]) => { K.add('parit' + n, `extrude2d(${pts2([[s * .92, 17.05], [s * 1.92, 17.05], [s * 1.75, 19.2], [s * 1.42, 19.7], [s * 1.08, 19.2]])}, z0=2.3, z1=2.345)`, HITAM); K.add('parit_dinding' + n, `${kotak(.05, 2.3, .13, s * .94, 18.1, 2.36, .01)} | add(${kotak(.05, 2.1, .13, s * 1.88, 18.0, 2.36, .01, [0, 0, s * 4])})`, J.B.atas); K.add('lubang_buang' + n, kotak(.98, .06, .2, s * 1.42, 17.12, 2.38, .02), HITAM); });
  K.add('ekor_gergaji', `extrude2d(${pts2([[-1.95, 18.4], [1.95, 18.4], [1.5, 20.0], [.95, 19.2], [0, 20.55], [-.95, 19.2], [-1.5, 20.0]])}, z0=2.2, z1=2.27)`, J.B.atas);
});

/* Ciri (dari gambar resmi yang sangat terbatas): sirip depan (kanard), hidung lebar pipih, kanopi gelembung, sayap segitiga menekuk naik, TANPA sirip tegak. Ukuran dan bagian belakang seluruhnya perkiraan. */
siluman('jet-generasi-enam-28', ['Jet tempur generasi keenam (perkiraan)', G5, 'F-47 (bentuk dan ukuran perkiraan, baru ada gambar resmi)', 2028, [13.6, 20, 3.55]], {
  warnai: { atas: '#8b949a', bawah: '#98a1a6', radom: '#7e878d', tepi: '#a2aaae' }, panjang: 19.6,
  badan: [lancip(0, 2.12), bd(.35, .46, 2.12, .13, .14), bd(1.6, .95, 2.15, .33, .36), bd(3.4, 1.18, 2.2, .52, .54), bd(5.6, 1.32, 2.24, .72, .66, { a: .26, b: .58 }), bd(8, 1.6, 2.26, .82, .74, { a: .26, b: .6 }), bd(12, 1.85, 2.26, .7, .74, { a: .28, b: .66 }), bd(15.6, 1.8, 2.26, .46, .52, { a: .34, b: .74 }), bd(18.2, 1.5, 2.26, .2, .22, { a: .5, b: .82 })],
  radom: 1.9, panel: [2.9, 9, 11.2, 13.4, 15.6], pitot: [0, 2.12, .035, .3],
  kanopi: { st: [[2.75, .09, 2.64], [3.35, .44, 3.06], [4.2, .54, 3.38], [5.1, .5, 3.42], [6.5, .26, 3.08]], depan: 2.75, buka: 'depan', maks: .65, kaca: '#c9b98a', kursi: [[4.75]] },
  mulut: [mulutS([mp(6.4, .92, 1.78, 2.34, 2.02, 1.36), mp(8.2, .84, 1.86, 2.4, 2.04, 1.3), mp(11, .74, 1.86, 2.34, 2.06, 1.4)], { miring: [-14, 20], geser: .28 })],
  kanard: { st: [[1.22, 5.0, 2.2, 2.36, .13], [2.9, 6.7, 1.15, 2.5, .05], [3.12, 7.0, .65, 2.52, .02]], sPoros: 6.4, tepi: .12 },
  sayap: { st: [[1.5, 7.9, 9.6, 2.26, .36], [2.6, 9.4, 7.7, 2.34, .34], [6.4, 14.6, 2.0, 3.05, .08], [6.8, 15.3, .8, 3.12, .03]], tepi: .2, gerakan: [2.7, 5.8, .8, 'elev'], garis: [], rusuk: [4.4] },
  nosel: [{ x: .66, s: 17.4, z: 2.22, kotak: [.56, .3, .2], L: 1.4 }],
  roda: { depan: [4.7, .33, .17, 2, 1.75], utama: [1.85, 11.6, .54, .34, 1, 1.9], pintud: 1.3 },
}, (K, J) => { benjol(K, J, 1.0, 6.75, 1.9, .2, .8, .4); K.add('bidik_perut', bola(.17, .3, .13, 0, 2.5, 1.74, 12), KACA_GELAP); K.add('ekor_gergaji', `extrude2d(${pts2([[-1.6, 17.8], [1.6, 17.8], [1.5, 18.7], [.7, 19.3], [0, 18.6], [-.7, 19.3], [-1.5, 18.7]])}, z0=1.9, z1=1.97)`, J.B.bawah); });

/* ================= Perang Korea dan awal supersonik ================= */
/* Ciri: hidung bolong lonjong bersekat, sayap LURUS tebal rendah bertangki di ujung, kanopi berbingkai banyak, badan cerutu, perak. P 11,6 × L 11,1 × T 3,84 */
jet('jet-tangki-ujung-51', ['Jet serang sayap lurus Perang Korea', G1, 'F-84G Thunderjet', 1951, [11.1, 11.6, 3.84]], {
  cat: { ...PERAK }, panjang: 11.5,
  badan: [[0, .36, .33, .33, 1.62], [.3, .46, .43, .42, 1.62], [1.3, .58, .55, .54, 1.63], [3, .66, .68, .62, 1.65], [5, .68, .72, .64, 1.66], [7, .64, .66, .6, 1.68], [9, .5, .52, .48, 1.74], [10.8, .36, .38, .36, 1.8], [11.3, .33, .34, .34, 1.81]],
  hidung: { tebal: .035, sekat: .07 }, panel: [.32, 1.3, 2.3, 6.2, 7.3, 8.5, 9.8],
  kanopi: { st: [[2.75, .07, 2.33], [3.15, .3, 2.62], [3.75, .38, 2.83], [4.7, .37, 2.84], [5.7, .19, 2.5]], depan: 3.4, buka: 'geser', maks: 1.0, kursi: [[4.25]], jeruji: [1.0], bingkai: [3.95, 4.5, 5.05] },
  sayap: { st: [[.45, 4.3, 3.1, 1.32, .4], [5.0, 4.95, 1.75, 1.62, .2], [5.2, 5.05, 1.5, 1.63, .14]], gerakan: [2.9, 4.95, .36, 'aileron'], garis: [[.9, .78, 2.8, .77], [.9, .12, 4.9, .12]] },
  sirip: [{ st: [[2.1, 8.6, 2.6, 0, .22], [3.6, 9.75, 1.35, 0, .12], [3.84, 10.05, .85, 0, .05]], kemudi: [2.4, 3.65, .46] }],
  ekor: { st: [[.08, 9.35, 1.45, 2.45, .14], [2.3, 9.85, .85, 2.45, .07], [2.5, 10.0, .55, 2.45, .03]], gerakan: [.18, 2.3, .36, 'elev'] },
  nosel: { s: 11.2, z: 1.81, R: .33, L: .3, R2: .3, kelopak: 0, warna: 'logam' },
  roda: { depan: [1.45, .25, .16, 1, 1.35], utama: [1.95, 5.9, .37, .2, 1] },
  muatan: [['tangki', 5.24, { pusat: 1, ujung: 1, R: .27, L: 3.6, s: 3.9, w: '#aeb3b6', sirip: 0 }], ['mk83', 1.35, { ts: .16, s: 4.4 }], ['hvar', 2.7, { ts: .1 }], ['hvar', 3.2, { ts: .1 }]],
  antena: [[6.6, .28]],
}, (K, J) => { moncong(K, 'moncong', [[.22, .75, 2.1], [.33, .82, 2.02]]); DUA.forEach(([s, n]) => K.add('moncong_sayap' + n, silinder(.03, .4, s * .82, 4.32, 1.36, 'y', 10), HITAM)); });

/* Ciri: hidung KUBAH RADAR hitam membulat di atas mulut udara berbibir seperti dagu, badan lebih gemuk dari kakaknya, sayap sapu 35°, nampan roket keluar dari perut. P 12,27 × L 11,3 × T 4,57 */
jet('jet-kubah-dagu-53', ['Jet pencegat hidung kubah', G1, 'F-86D Sabre Dog', 1953, [11.3, 12.27, 4.57]], {
  cat: { ...PERAK, radom: '#2f3336' }, panjang: 12.2,
  badan: [[0, .03, .03, .03, 2.02], [.12, .16, .16, .15, 2.02], [.5, .33, .33, .3, 2.0], [1.1, .47, .48, .52, 1.94], [2.0, .6, .66, .76, 1.86], [3.6, .7, .76, .78, 1.82], [5.4, .74, .78, .76, 1.8], [7.2, .7, .74, .7, 1.82], [9.0, .58, .62, .56, 1.9], [10.6, .46, .48, .44, 2.0], [11.3, .42, .43, .42, 2.02]],
  radom: .72, panel: [2.2, 6.2, 7.4, 8.6, 9.8, 10.8],
  kanopi: { st: [[2.35, .07, 2.6], [2.8, .33, 2.94], [3.5, .42, 3.14], [4.3, .4, 3.12], [5.5, .22, 2.8]], depan: 3.1, buka: 'belakang', kursi: [[3.9]], jeruji: [1.0], maks: .6 },
  mulut: [{ st: [[.55, .4, .2, .3, 1.44, 2.4], [1.3, .5, .3, .36, 1.42, 2.4], [2.6, .56, .3, .34, 1.4, 2.4], [4.0, .3, .2, .2, 1.3]], miring: [-6, 0], geser: .06, tebal: .03, dalam: .7, seg: 24 }],
  sayap: { st: [[.5, 4.1, 3.45, 1.46, .36], [5.3, 7.8, 1.6, 1.72, .13], [5.65, 8.1, 1.1, 1.74, .06]], garis: [[1.0, .77, 2.9, .76], [3.05, .76, 5.1, .75], [.9, .13, 5.3, .13]], rusuk: [2.98] },
  sirip: [{ st: [[2.35, 8.3, 3.2, 0, .26], [2.8, 9.15, 2.6, 0, .22], [4.35, 10.55, 1.45, 0, .1], [4.57, 10.85, 1.0, 0, .05]], kemudi: [2.85, 4.2, .52] }],
  ekor: { st: [[.38, 9.75, 1.5, 2.12, .13], [2.0, 11.0, .78, 2.12, .06], [2.12, 11.1, .55, 2.12, .03]], sPoros: 10.6 },
  nosel: { s: 11.2, z: 2.02, R: .43, L: 1.0, R2: .36, kelopak: 12 },
  roda: { depan: [2.3, .28, .17, 1, 1.3], utama: [1.3, 5.9, .38, .2, 1] },
  muatan: [['tangki', 2.55, { R: .27, L: 3.7, w: '#aeb3b6', ts: .2, sirip: 2 }]],
  antena: [[7.6, .26]],
}, (K, J) => {   // nampan roket perut: r_nampan turun 0,28 m
  K.add('r_nampan_kotak', kotak(.78, 2.3, .16, 0, 5.4, 1.04, .03), J.B.pelat); K.ulang('r_nampan_roket', bubutY([[0, 0], [.03, -.1], [.035, -.2], [.035, -1.1], [0, -1.1]], 0, 0, 0, 8), [-.3, -.2, -.1, 0, .1, .2, .3].map(x => [x, 4.2, .98]), CAT('#8b9082')); J.poros.nampan = [0, 5.4, 1.04]; J.gerak.nampan = ['py', 0, -.28];
});

/* Ciri: badan ikan dengan EKOR MELENGKUNG NAIK, dua mesin menempel di perut, sayap lurus lebar, POD ROKET gemuk di kedua ujung sayap, dua awak di kanopi panjang, hidung kubah hitam. P 16,4 × L 18,19 × T 5,33 */
jet('jet-pencegat-pod-roket-54', ['Jet pencegat berpod roket', G1, 'F-89D Scorpion', 1954, [18.19, 16.4, 5.33]], {
  cat: { atas: '#9ea6a9', bawah: '#9ea6a9', sirip: '#9ea6a9', radom: '#2f3336', kilap: [.45, .4] }, panjang: 16.3,
  badan: [[0, .03, .03, .03, 2.0], [.15, .2, .2, .2, 2.0], [.8, .42, .42, .42, 2.02], [2, .56, .6, .6, 2.06], [4, .62, .8, .7, 2.12], [7, .62, .82, .66, 2.16], [9.5, .56, .74, .5, 2.26], [12, .42, .54, .34, 2.5], [14.5, .24, .32, .22, 2.82], [16.1, .08, .12, .1, 3.02]],
  radom: 1.0, panel: [1.9, 7.6, 9.2, 10.8, 12.6, 14.2],
  kanopi: { st: [[2.5, .07, 2.74], [3.0, .32, 3.08], [3.7, .4, 3.3], [5.2, .41, 3.36], [6.3, .34, 3.24], [7.2, .17, 2.96]], depan: 3.3, buka: 'geser', maks: 1.4, kursi: [[4.15], [5.65, .06]], bingkai: [4.85, 6.3], jeruji: [1.0] },
  mulut: [{ x: .72, st: [[4.6, .36, .4, .42, 1.34, 2.6], [5.6, .44, .46, .46, 1.32, 2.6], [8.2, .44, .46, .46, 1.32, 2.3], [10.2, .34, .36, .36, 1.36]], miring: [0, 10], geser: .05, tebal: .028, dalam: .6, panel: [6.6, 8.6] }],
  sayap: { st: [[.5, 6.3, 4.1, 1.86, .42], [8.3, 7.15, 2.35, 1.96, .2]], gerakan: [4.6, 8.0, .55, 'aileron'], garis: [[1.3, .76, 4.4, .76], [1.2, .12, 8.1, .12]], rusuk: [4.5], lampu: 0 },
  sirip: [{ st: [[2.9, 12.0, 3.9, 0, .28], [3.4, 13.0, 2.9, 0, .22], [5.1, 14.1, 1.7, 0, .1], [5.33, 14.4, 1.1, 0, .05]], kemudi: [3.25, 5.0, .6] }],
  ekor: { st: [[.1, 13.2, 2.1, 3.3, .16], [3.0, 13.75, 1.35, 3.3, .08], [3.2, 13.95, .95, 3.3, .04]], gerakan: [.25, 3.0, .5, 'elev'] },
  nosel: { x: .72, s: 10.1, z: 1.36, R: .34, L: .7, R2: .29, kelopak: 12 },
  roda: { depan: [2.4, .32, .16, 2, 1.55], utama: [2.35, 8.3, .6, .16, 1], pintu: 1.1 },
  antena: [[8.6, .28]],
}, (K, J) => DUA.forEach(([s, n]) => {
  // pod ujung sayap: moncong penuh lubang roket, ekor meruncing (tangki bahan bakar)
  lonjong(K, 'pod' + n, s * 8.6, [[5.4, .4, .4, .4, 1.96], [5.7, .47, .47, .47, 1.96], [8.2, .47, .47, .47, 1.96], [10.6, .24, .24, .24, 1.98], [11.6, .03, .03, .03, 2.0]], J.B.atas, { seg: 22 });
  K.add('pod_muka' + n, silinder(.385, .05, s * 8.6, 5.41, 1.96, 'y', 22), CAT('#6b7276'));
  const T = [[0, 0], ...Array.from({ length: 6 }, (_, i) => [.14 * Math.cos(i * 1.047), .14 * Math.sin(i * 1.047)]), ...Array.from({ length: 12 }, (_, i) => [.29 * Math.cos(i * .5236), .29 * Math.sin(i * .5236)])];
  K.ulang('pod_lubang' + n, silinder(.045, .05, 0, 0, 0, 'y', 8), T.map(([a, b]) => [s * 8.6 + a, 5.38, 1.96 + b]), HITAM);
  K.add('pod_sirip' + n, `extrude2d(${pts2([[s * 8.9, 9.6], [s * 9.09, 10.6], [s * 9.09, 11.4], [s * 8.72, 11.0]])}, z0=1.97, z1=2.0)`, J.B.atas);
}));

/* Ciri: badan panjang dua awak, mulut udara segitiga di pangkal sayap, dua pipa buang DI BAWAH ekor yang menjulur, bidang datar tinggi hampir di puncak sirip (ekor T). P 20,55 × L 12,09 × T 5,49 */
jet('jet-pencegat-ekor-tinggi-59', ['Jet pencegat dua awak ekor tinggi', G2, 'F-101B Voodoo', 1959, [12.09, 20.55, 5.49]], {
  cat: { atas: '#8f989c', bawah: '#8f989c', sirip: '#8f989c', radom: '#2f3336' }, panjang: 20.4, seg: 26,
  badan: [[0, .012, .012, .012, 2.12], [.35, .13, .13, .13, 2.12], [1.7, .42, .42, .42, 2.14], [3.4, .6, .64, .62, 2.2], [6, .68, .84, .72, 2.26], [9, .92, .86, .72, 2.26, 2.3], [12.5, 1.0, .74, .62, 2.26, 2.5], [15, .62, .66, .3, 2.44, 2.4], [17.5, .34, .5, .3, 2.66], [19.6, .16, .3, .24, 2.84], [20.3, .05, .1, .1, 2.9]],
  radom: 2.0, panel: [3.1, 9.4, 11.4, 13.4, 16.2, 18], pitot: [0, 2.12, .035, .35],
  kanopi: { st: [[3.6, .06, 2.86], [4.1, .32, 3.2], [4.8, .41, 3.44], [6.4, .42, 3.54], [7.4, .34, 3.4], [8.5, .18, 3.16]], depan: 4.5, kursi: [[5.35], [6.85, .05]], bingkai: [6.1], jeruji: [Math.PI / 2 - .001], maks: .45 },
  mulut: [{ x: 1.05, st: [[7.75, .46, .32, .42, 2.0, 2.0, 2.6], [9.2, .56, .42, .5, 1.98, 2.2, 2.6], [12, .6, .5, .54, 1.92, 2.4], [15.3, .46, .46, .46, 1.78]], miring: [0, 30], geser: .3, tebal: .03, dalam: .8, sekat: [.74, 7.2, .8, 2.05, .7, .1] }],
  sayap: { st: [[.8, 8.2, 5.6, 1.88, .3], [2.5, 9.45, 3.75, 1.86, .22], [5.75, 11.8, 1.75, 1.8, .08], [6.045, 12.15, 1.15, 1.8, .04]], gerakan: [3.4, 5.6, .45, 'aileron'], garis: [[1.4, .8, 2.45, .78], [2.6, .76, 3.3, .76], [1.4, .1, 5.7, .12]], rusuk: [2.5], pagar: [[4.3, .0, .5, .12]], lampu: 0 },
  sirip: [{ st: [[2.95, 14.2, 5.4, 0, .32], [3.5, 15.5, 4.2, 0, .26], [5.25, 18.1, 2.1, 0, .12], [5.49, 18.5, 1.4, 0, .06]], kemudi: [3.35, 4.75, .6] }],
  ekor: { st: [[.06, 17.9, 2.2, 4.98, .16], [2.25, 19.55, 1.0, 5.12, .06], [2.45, 19.8, .6, 5.13, .03]], sPoros: 19.4, maks: .2 },
  nosel: { x: .52, s: 15.2, z: 1.8, R: .47, L: 1.25, R2: .41 },
  roda: { depan: [5.3, .28, .14, 2, 1.65], utama: [2.95, 11.3, .43, .24, 1], pintu: 1.1 },
  muatan: [['tangki', .62, { badan: 1, R: .33, L: 6.2, s: 7.4, ts: .1, sirip: 1, w: '#8f989c' }]],
  antena: [[9.6, .28]], antenab: [[4.6, .2]],
}, (K, J) => { K.add('pelat_panas', kotak(1.5, 2.6, .05, 0, 17.4, 2.42, .02, [6, 0, 0]), J.B.logam); K.add('pencari_panas', bola(.13, .18, .13, 0, 3.35, 2.84, 14), KACA_CARI); });

/* Ciri: delta dengan badan berpinggang (aturan luas), kaca depan RUNCING seperti atap, mulut udara di samping kokpit, dua gundukan di kiri-kanan pipa buang, sirip segitiga. P 20,83 × L 11,61 × T 6,45 */
jet('jet-delta-pinggang-56', ['Jet pencegat delta berpinggang', G2, 'F-102A Delta Dagger', 1956, [11.61, 20.83, 6.45]], {
  cat: { atas: '#98a1a4', bawah: '#98a1a4', sirip: '#98a1a4', radom: '#2f3336' }, panjang: 19.9,
  badan: [[0, .012, .012, .012, 2.3], [.35, .11, .11, .11, 2.3], [1.6, .36, .36, .36, 2.32], [3.4, .6, .64, .62, 2.38], [5.4, .74, .84, .78, 2.44], [7.8, .84, .86, .84, 2.46], [11, .74, .82, .8, 2.48], [14.4, .84, .8, .8, 2.5], [17.4, .74, .72, .7, 2.55], [18.8, .6, .6, .6, 2.58]],
  radom: 1.7, panel: [2.8, 8.2, 10, 12, 14, 16, 17.8], pitot: [0, 2.3, .04, .95],
  kanopi: { e: 1.7, st: [[3.3, .06, 2.98], [3.9, .32, 3.32], [4.8, .42, 3.6], [5.8, .4, 3.58], [7.2, .22, 3.34]], depan: 4.55, kursi: [[5.4]], jeruji: [Math.PI / 2 - .001], bingkai: [6.2] },
  mulut: [{ x: .86, st: [[5.3, .3, .54, .54, 2.46, 2.6], [6.8, .38, .58, .58, 2.44, 2.6], [9, .34, .5, .54, 2.44, 2.4], [11.6, .06, .2, .2, 2.46]], miring: [0, 12], geser: .1, tebal: .025, dalam: .9, sekat: [.68, 5.0, .5, 2.46, .9] }],
  lain: [{ id: 'punuk', st: [[6.6, .2, .3, .2, 3.1], [9, .22, .3, .2, 3.1], [13, .18, .24, .2, 3.12], [18.0, .08, .12, .2, 3.06]], seg: 14 }, { id: 'gundukan', x: .62, seg: 14, st: [[14.6, .08, .1, .1, 2.8], [16.8, .3, .32, .3, 2.72], [18.9, .24, .26, .24, 2.72], [20.0, .04, .04, .04, 2.72]] }],
  sayap: { st: [[.6, 7.5, 10.2, 1.96, .42], [5.4, 15.35, 1.9, 1.96, .08], [5.8, 16.1, .9, 1.94, .03]], gerakan: [1.1, 5.2, .75, 'elev'], garis: [[1.3, .1, 5.2, .13], [2.95, .87, 2.97, .99]], pagar: [[2.3, .02, .3, .12], [3.75, .0, .4, .12]], rusuk: [2.95] },
  sirip: [{ st: [[3.05, 12.0, 6.6, 0, .36], [6.1, 17.4, 1.5, 0, .1], [6.45, 18.05, .7, 0, .04]], kemudi: [3.5, 5.4, .7] }],
  nosel: { s: 18.65, z: 2.58, R: .58, L: 1.0, R2: .5, warna: '#77706a' },
  roda: { depan: [4.9, .27, .16, 1, 1.85], utama: [2.3, 12.1, .45, .24, 1] },
  muatan: [['tangki', 1.95, { R: .31, L: 5.2, s: 9.8, ts: .16, sirip: 1, w: '#98a1a4' }], ['aim4', .24, { badan: 1, s: 8.0, z: 1.38, ts: .2 }]],
  antena: [[8.8, .3]], antenab: [[5.6, .2]],
}, (K, J) => DUA.forEach(([s, n]) => K.add('pintu_rudal' + n, kotak(.02, 3.4, .36, s * .5, 9.6, 1.54, .01, [0, s * 14, 0]), J.B.atas)));

/* Ciri: sayap PARI: segitiga lebar berujung bulat yang menyatu tebal dengan badan, tanpa ekor datar, hidung pendek, roda depan tinggi jadi hidung mendongak, abu di atas putih di bawah. P 13,8 × L 10,21 × T 3,96 */
jet('jet-sayap-pari-56', ['Jet kapal induk sayap pari', G2, 'F4D-1 Skyray', 1956, [10.21, 13.8, 3.96]], {
  cat: { atas: '#8b969c', bawah: '#d3d5d0', sirip: '#8b969c', radom: '#2f3336' }, panjang: 13.6,
  badan: [[0, .012, .012, .012, 1.72], [.3, .15, .15, .15, 1.72], [1.2, .4, .4, .4, 1.74], [2.6, .58, .62, .6, 1.78], [4.4, .78, .74, .62, 1.8, 2.2], [6.6, .84, .74, .6, 1.8, 2.3], [9, .72, .66, .56, 1.8, 2.2], [11.4, .54, .52, .5, 1.8], [12.6, .47, .47, .47, 1.8]],
  radom: 1.15, panel: [1.8, 6.8, 8.2, 9.8, 11.2],
  kanopi: { st: [[1.75, .06, 2.3], [2.15, .3, 2.62], [2.8, .39, 2.84], [3.5, .37, 2.82], [4.5, .2, 2.54]], depan: 2.5, kursi: [[3.2]], jeruji: [1.0], maks: .65 },
  mulut: [{ x: .82, st: [[3.25, .2, .36, .3, 1.84, 2.0], [4.2, .34, .44, .36, 1.82, 2.2], [5.8, .4, .4, .36, 1.82, 2.2], [7.6, .12, .2, .2, 1.82]], miring: [0, 24], geser: .12, tebal: .022, dalam: .7 }],
  sayap: { st: [[.55, 3.7, 8.5, 1.78, .66], [1.3, 4.6, 7.0, 1.78, .52], [3.9, 7.95, 3.6, 1.76, .2], [4.7, 9.0, 2.35, 1.75, .1], [5.0, 9.65, 1.45, 1.75, .05], [5.105, 10.1, .7, 1.75, .02]], gerakan: [2.4, 4.6, .55, 'elev'], garis: [[1.4, .1, 4.6, .14], [3.4, .1, 3.42, .9]], rusuk: [], lampu: 0 },
  sirip: [{ st: [[2.25, 8.2, 4.4, 0, .28], [2.7, 9.5, 3.2, 0, .22], [3.8, 11.55, 1.6, 0, .1], [3.96, 11.9, 1.05, 0, .05]], kemudi: [2.6, 3.65, .5] }],
  nosel: { s: 12.5, z: 1.8, R: .48, L: 1.1, R2: .41 },
  roda: { depan: [2.7, .24, .13, 1, 1.35], utama: [1.7, 7.6, .4, .2, 1] },
  muatan: [['aim9b', 2.35, { ts: .16 }], ['tangki', 1.5, { R: .28, L: 4.0, ts: .18, s: 4.6, w: '#d3d5d0', sirip: 1 }], ['mk4', 3.1, { ts: .14 }]],
  antena: [[6.0, .24]],
}, (K, J) => { kait(K, J, 10.4, 12.4, 1.36, .95); K.add('roda_ekor', silinder(.11, .08, 0, 11.9, .8, 'x', 16), HITAM); K.add('roda_ekor_garpu', pipa([[0, 11.5, 1.32], [.07, 11.9, .8]], .03), J.B.kaki); });

/* Ciri: pengebom jet terbesar di kapal induk: sayap tinggi menyapu, dua mesin digantung di bawah sayap, hidung hitam, dua awak berdampingan dan satu menghadap belakang di bawah kanopi rumah kaca, perut rendah. P 23,27 × L 22,1 × T 6,94 */
jet('jet-paus-kapal-induk-56', ['Pengebom jet kapal induk', GS, 'A-3B Skywarrior', 1956, [22.1, 23.27, 6.94]], {
  cat: { atas: '#8f989c', bawah: '#d3d5d0', sirip: '#8f989c', radom: '#2f3336' }, panjang: 23.1, seg: 28,
  badan: [[0, .1, .1, .1, 1.95], [.2, .42, .4, .42, 1.95], [.9, .7, .68, .72, 1.96], [2.4, .88, .92, .94, 2.0], [5, .98, 1.08, 1.06, 2.05, 2.2], [12, .98, 1.08, 1.06, 2.05, 2.2], [16, .8, .96, .84, 2.18, 2.2], [20, .46, .62, .5, 2.5], [22.6, .22, .3, .28, 2.74], [23.0, .16, .22, .2, 2.76]],
  radom: .95, panel: [2.2, 6.6, 9, 11.6, 14.2, 16.8, 19.4],
  kanopi: { st: [[1.9, .3, 2.86], [2.5, .58, 3.2], [3.3, .7, 3.46], [4.4, .7, 3.52], [5.8, .34, 3.18]], depan: 2.75, buka: 'samping', kursi: [[3.55, 0, -.36], [3.55, 0, .36]], jeruji: [.95, Math.PI / 2 - .01], bingkai: [3.7, 4.7] },
  mulut: [{ id: 'mesin', x: 3.25, st: [[6.7, .4, .4, .4, 1.55], [7.3, .52, .54, .54, 1.55], [9.6, .54, .56, .56, 1.55], [11.4, .38, .38, .38, 1.55]], tebal: .035, dalam: .6, seg: 22, panel: [8, 9.8], kerucut: [3.25, 6.85, .16, .4, 1.55] }],
  sayap: { st: [[.75, 7.5, 5.1, 3.0, .56], [3.3, 9.35, 4.1, 2.98, .42], [10.6, 14.7, 1.95, 2.9, .16], [11.05, 15.2, 1.2, 2.9, .06]], gerakan: [7.4, 10.4, .5, 'aileron'], garis: [[1.4, .75, 7.2, .74], [1.4, .12, 10.6, .13]], rusuk: [7.3] },
  sirip: [{ st: [[3.0, 16.6, 5.4, 0, .42], [3.6, 17.9, 4.2, 0, .34], [6.7, 21.1, 1.95, 0, .14], [6.94, 21.45, 1.35, 0, .06]], kemudi: [3.5, 6.4, .75] }],
  ekor: { st: [[.2, 18.7, 2.9, 3.0, .24], [3.6, 21.2, 1.3, 3.42, .08], [3.8, 21.45, .85, 3.44, .04]], gerakan: [.4, 3.6, .55, 'elev'] },
  nosel: { x: 3.25, s: 11.3, z: 1.55, R: .37, L: .45, R2: .33, kelopak: 0, warna: 'logam' },
  roda: { depan: [3.2, .36, .22, 1, 1.4], utama: [1.35, 10.4, .56, .34, 1, 1.6], sisi: 1, pintu: 1.4 },
  antena: [[7.4, .3]], antenab: [[14, .24]],
}, (K, J) => {
  DUA.forEach(([s, n]) => { lempengX(K, 'tiang_mesin' + n, s * 3.25, .16, [[7.9, 1.95], [11.0, 1.95], [11.9, 2.95], [9.0, 2.95]], J.B.atas); K.add('meriam_ekor' + n, silinder(.045, .6, s * .11, 23.0, 2.76, 'y', 10), HITAM); K.add('kaca_samping' + n, bola(.05, .2, .13, s * .86, 3.1, 2.72, 12), KACA_GELAP); });
  K.add('kubah_ekor', bola(.26, .3, .28, 0, 22.75, 2.76, 14), J.B.gelap); K.add('tiang_isi', pipa([[-.86, 4.6, 2.2], [-1.06, 3.8, 2.24], [-1.06, 1.0, 2.24]], .055), J.B.atas); K.add('tiang_isi_ujung', silinder(.07, .22, -1.06, .92, 2.24, 'y', 10), KROM); kait(K, J, 17, 19.6, 1.62, 1.2);
});

/* Ciri: badan sangat panjang berpunuk, mulut udara KOTAK runcing ke depan di sisi, sayap tinggi, satu sirip utuh berputar, "perahu" kamera di perut, dua awak (belakang hampir tanpa kaca), putih-abu. P 23,35 × L 16,17 × T 5,91 */
jet('jet-pengintai-kapal-induk-64', ['Jet pengintai kapal induk', G3, 'RA-5C Vigilante', 1964, [16.17, 23.35, 5.91]], {
  cat: { atas: '#97a0a3', bawah: '#dcdcd6', sirip: '#97a0a3', radom: '#d0cfc6' }, panjang: 22.6, geser: .2, seg: 26,
  badan: [[0, .012, .012, .012, 2.0], [.5, .16, .16, .16, 2.0], [2.2, .46, .46, .46, 2.04], [4.4, .66, .7, .66, 2.12], [7, .78, .98, .74, 2.2], [9.5, .98, 1.1, .72, 2.24, 2.6], [13, 1.2, 1.0, .7, 2.24, 3], [17, 1.2, .72, .66, 2.2, 3.4], [20.6, 1.1, .5, .5, 2.16, 3.6]],
  radom: 2.4, panel: [3.4, 8.2, 10.6, 12.8, 15, 17.2, 19.2], pitot: [0, 2.0, .035, .5],
  kanopi: [{ st: [[4.0, .07, 2.86], [4.5, .32, 3.16], [5.2, .42, 3.42], [6.1, .42, 3.5]], depan: 4.9, kursi: [[5.65]], maks: .6 }, { st: [[6.2, .42, 3.51], [7.0, .42, 3.54], [7.8, .4, 3.5], [8.9, .28, 3.34]], depan: 6.2, kursi: [[7.35, .02]], hud: 0, maks: .6 }],
  mulut: [{ x: 1.28, st: [[8.0, .34, .62, .66, 2.1, 7], [10, .42, .66, .68, 2.1, 7], [13.6, .4, .6, .66, 2.1, 5], [17.6, .24, .4, .5, 2.1, 3]], miring: [34, 6], geser: .42, tebal: .03, dalam: 1.2, sekat: [.93, 7.7, .8, 2.1, 1.1, .4] }],
  lain: [{ id: 'perahu', st: [[6.2, .06, .1, .1, 1.5], [7.2, .34, .2, .34, 1.48, 3], [15.4, .36, .2, .34, 1.48, 3], [17.4, .06, .1, .1, 1.6]], seg: 18, warna: 'bawah', panel: [8.6, 10.6, 12.8, 14.6] }],
  sayap: { st: [[.95, 9.6, 6.6, 3.0, .34], [1.6, 10.4, 5.7, 3.0, .3], [7.8, 15.2, 1.95, 2.88, .09], [8.085, 15.5, 1.4, 2.88, .05]], garis: [[1.8, .76, 5.0, .74], [1.7, .12, 7.8, .13], [5.4, .02, 5.42, .98]], rusuk: [] },
  sirip: [{ utuh: 1, st: [[3.15, 16.2, 4.4, 0, .26], [5.6, 19.2, 1.9, 0, .1], [5.91, 19.7, 1.1, 0, .05]] }],
  ekor: { st: [[1.15, 17.5, 3.9, 2.3, .24], [4.0, 20.7, 1.5, 2.22, .07], [4.2, 21.0, .95, 2.22, .04]], sPoros: 20.0 },
  nosel: { x: .58, s: 20.4, z: 2.16, R: .52, L: 1.6, R2: .45 },
  roda: { depan: [6.0, .34, .17, 2, 1.65], utama: [1.65, 13.2, .5, .28, 1, 1.75], pintu: 1.3 },
  muatan: [['tangki', 3.0, { R: .34, L: 5.4, ts: .3, s: 10.4, w: '#dcdcd6', sirip: 1 }]],
  antena: [[10.4, .3]],
}, (K, J) => { K.ulang('jendela_kamera', bola(.05, .22, .13), [8.0, 9.6, 11.6].flatMap(s => [[-.335, s, 1.42], [.335, s, 1.42]]), KACA_GELAP); K.add('alas_sirip', kotak(.3, 4.0, .14, 0, 18.3, 2.86, .05), J.B.atas); kait(K, J, 17.6, 20.4, 1.52, 1.15); });

/* ================= serang dan latih ================= */
/* Ciri: dua awak duduk BERDAMPINGAN di kabin lebar, badan mungil sangat rendah, mesin di pangkal sayap, tangki di ujung sayap, delapan gantungan, tongkat isi bahan bakar di hidung. P 8,93 × L 10,93 × T 2,7 */
jet('jet-serang-berdampingan-70', ['Jet serang ringan dua kursi berdampingan', GS, 'A-37B Dragonfly', 1970, [10.93, 8.93, 2.7]], {
  cat: { atas: '#8c8464', bawah: '#b9bcb8', sirip: '#8c8464', radom: '#33373a', kilap: [.7, .08], garis: '#4d4b40' }, kamo: { warna: ['#5b6650', '#434e40'], n: [4, 3], r: [1.3, 1.2], lebar: 5, benih: 12 }, panjang: 8.5, geser: .2,
  badan: [[0, .1, .08, .08, 1.0], [.2, .34, .26, .26, 1.0], [.9, .56, .44, .42, 1.02, 2.3], [2, .7, .56, .52, 1.08, 2.3], [3.4, .72, .6, .54, 1.12, 2.4], [5, .54, .52, .46, 1.18], [6.8, .28, .36, .28, 1.34], [8.3, .08, .14, .1, 1.5]],
  radom: .16, panel: [.7, 1.4, 4.8, 5.8, 6.9],
  kanopi: { st: [[1.35, .3, 1.6], [1.85, .56, 1.9], [2.5, .66, 2.12], [3.2, .62, 2.12], [4.1, .34, 1.82]], depan: 1.9, buka: 'belakang', maks: .7, kursi: [[2.6, 0, -.32], [2.6, 0, .32]], jeruji: [Math.PI / 2 - .01], bingkai: [2.6] },
  mulut: [{ x: .86, st: [[2.7, .22, .2, .24, .94, 2.6], [3.3, .28, .26, .28, .94, 2.6], [5.0, .26, .26, .28, .96, 2.4], [5.9, .19, .2, .2, .98]], miring: [0, 10], geser: .05, tebal: .018, dalam: .4 }],
  sayap: { st: [[.6, 2.95, 2.15, .92, .28], [5.0, 3.45, 1.35, 1.12, .15]], gerakan: [3.1, 4.8, .28, 'aileron'], garis: [[1.2, .76, 3.0, .76], [1.2, .12, 4.9, .12]], lampu: 0 },
  sirip: [{ st: [[1.6, 6.5, 1.75, 0, .15], [2.55, 7.3, .95, 0, .08], [2.7, 7.5, .65, 0, .04]], kemudi: [1.7, 2.6, .36] }],
  ekor: { st: [[.06, 6.85, 1.15, 1.92, .1], [2.0, 7.15, .7, 1.92, .05], [2.14, 7.25, .5, 1.92, .03]], gerakan: [.14, 2.0, .28, 'elev'] },
  nosel: { x: .86, s: 5.85, z: .98, R: .19, L: .25, R2: .17, kelopak: 0, warna: 'logam', inti: 0 },
  roda: { depan: [1.05, .2, .13, 1, .85], utama: [1.95, 4.2, .28, .18, 1], pintud: .5 },
  muatan: [['tangki', 5.08, { pusat: 1, ujung: 1, R: .27, L: 2.9, s: 2.75, w: '#8c8464' }], ['mk82', 2.35, { ts: .1, s: 2.9 }], ['tangki', 3.0, { R: .19, L: 2.1, ts: .1, w: '#b9bcb8' }], ['lau', 3.65, { ts: .1, R: .16 }]],
  antena: [[5.0, .2]],
}, (K, J) => { K.add('tongkat_isi', pipa([[0, .5, 1.3], [0, .1, 1.36], [0, -.35, 1.36]], .025), J.B.logam); K.add('moncong_hidung', silinder(.05, .1, -.3, .38, 1.12, 'y', 12), HITAM); });

/* Ciri: jet sayap lurus dipanjangkan untuk dua kursi di bawah satu kanopi panjang, mulut udara kecil di pangkal sayap, tangki besar DI TENGAH ujung sayap, perak. Dipakai AURI sejak 1973. P 11,51 × L 11,85 × T 3,55 */
jet('jet-latih-tandem-48', ['Jet latih dua kursi sayap lurus', GL, 'T-33A (dipakai TNI AU)', 1948, [11.85, 11.51, 3.55]], {
  cat: { ...PERAK, radom: '#5a6350' }, panjang: 11.45,
  badan: [[0, .03, .03, .03, 1.46], [.25, .17, .18, .17, 1.46], [1.1, .4, .42, .4, 1.48], [2.6, .56, .58, .54, 1.52], [5.2, .64, .66, .6, 1.54], [7, .64, .64, .6, 1.54], [8.8, .54, .56, .52, 1.56], [10.3, .39, .42, .4, 1.6], [11.0, .32, .33, .33, 1.62]],
  radom: .3, panel: [1.4, 2.1, 6.4, 7.5, 8.6, 9.9],
  kanopi: { st: [[2.0, .06, 2.1], [2.4, .28, 2.4], [3.0, .37, 2.62], [4.3, .38, 2.7], [5.3, .33, 2.62], [6.4, .15, 2.28]], depan: 2.65, buka: 'belakang', kursi: [[3.35], [4.75, .05]], bingkai: [4.05], maks: .45, jeruji: [1.0] },
  mulut: [{ x: .62, st: [[4.3, .17, .3, .32, 1.46, 2.6], [5.2, .24, .34, .36, 1.46, 2.6], [6.8, .14, .24, .26, 1.49], [7.8, .04, .1, .1, 1.49]], miring: [0, 12], geser: .08, tebal: .018, dalam: .5 }],
  sayap: { st: [[.4, 4.95, 2.75, 1.26, .32], [5.4, 5.85, 1.1, 1.5, .11]], gerakan: [3.3, 5.3, .28, 'aileron'], garis: [[.9, .78, 3.2, .77], [.9, .13, 5.3, .13]], lampu: 0 },
  sirip: [{ st: [[2.0, 8.9, 2.15, 0, .2], [3.2, 9.95, 1.15, 0, .1], [3.55, 10.3, .7, 0, .05]], kemudi: [2.15, 3.35, .42] }],
  ekor: { st: [[.15, 9.45, 1.3, 1.96, .13], [2.1, 9.95, .75, 1.96, .06], [2.27, 10.1, .55, 1.96, .03]], gerakan: [.32, 2.15, .34, 'elev'] },
  nosel: { s: 10.92, z: 1.62, R: .32, L: .38, R2: .28, kelopak: 0, warna: 'logam' },
  roda: { depan: [1.65, .26, .15, 1, 1.28], utama: [1.35, 6.4, .36, .18, 1] },
  muatan: [['tangki', 5.55, { pusat: 1, ujung: 1, R: .33, L: 3.9, s: 4.5, w: '#aeb3b6', sirip: 0 }], ['fab100', 2.5, { ts: .14, R: .15, L: 1.5 }]],
  antena: [[7.0, .28]],
}, K => DUA.forEach(([s, n]) => K.ulang('moncong' + n, silinder(.022, .3, 0, 0, 0, 'y', 8), [[s * .3, .72, 1.34], [s * .24, .66, 1.24]], HITAM)));

/* ================= sayap yang tidak biasa ================= */
/* Ciri: SAYAP MENYAPU KE DEPAN, sirip depan besar rapat di mulut udara, bilah belakang memanjang sampai pipa buang, hidung ramping dari jet ringan, putih bergaris biru. P 16,44 (dengan pitot) × L 8,29 × T 4,26 */
jet('jet-sayap-maju-84', ['Jet uji sayap maju', G4, 'X-29A', 1984, [8.29, 16.44, 4.26]], {
  cat: { atas: '#dcdcd6', bawah: '#dcdcd6', sirip: '#dcdcd6', radom: '#2f3336', tepi: '#3f5f86', garis: '#8b8f8a', kilap: [.45, .1] }, era: 'layar', panjang: 14.7, geser: .85,
  badan: [[0, .012, .012, .012, 1.72], [.35, .11, .11, .11, 1.72], [1.4, .33, .33, .33, 1.76], [3, .48, .54, .5, 1.82], [5, .56, .68, .56, 1.88], [7.4, .7, .66, .6, 1.9, 2.4], [10, .72, .6, .6, 1.9, 2.5], [12.4, .62, .56, .56, 1.9], [13.6, .52, .52, .52, 1.9]],
  radom: .95, panel: [2.2, 7.8, 9.4, 11, 12.6], pitot: [0, 1.72, .04, 1.7],
  kanopi: { st: [[2.6, .06, 2.32], [3.05, .29, 2.62], [3.75, .37, 2.86], [4.6, .34, 2.84], [5.7, .18, 2.54]], depan: 3.4, kursi: [[4.25]], jeruji: [1.0], maks: .65 },
  mulut: [{ x: .72, st: [[5.55, .24, .46, .46, 1.88, 2.6], [6.8, .32, .5, .5, 1.88, 2.6], [9, .26, .42, .46, 1.88, 2.4], [11, .06, .2, .2, 1.9]], miring: [0, 10], geser: .08, tebal: .022, dalam: .9, sekat: [.58, 5.3, .4, 1.88, .8] }],
  lain: [{ id: 'punuk', st: [[4.9, .18, .26, .2, 2.4], [7, .2, .26, .2, 2.42], [11.6, .1, .14, .2, 2.36]], seg: 14 }],
  kanard: { st: [[.86, 5.9, 2.35, 2.16, .12], [2.0, 6.95, 1.0, 2.16, .05], [2.1, 7.1, .7, 2.16, .03]], sPoros: 7.2, tepi: .12 },
  sayap: { st: [[.72, 7.7, 4.6, 1.96, .18], [1.1, 8.55, 3.55, 1.96, .17], [4.0, 6.92, 1.35, 1.94, .07], [4.145, 6.86, 1.2, 1.94, .05]], tepi: .12, tepiDari: 1.15, gerakan: [1.25, 3.85, .5, 'flaperon'], garis: [], rusuk: [2.5], lampu: 0 },
  sayap2: { st: [[.6, 11.4, 2.9, 1.92, .1], [1.05, 11.9, 2.35, 1.92, .06]], garis: [] },
  sirip: [{ st: [[2.42, 9.0, 4.0, 0, .22], [2.85, 10.3, 2.8, 0, .18], [4.05, 11.95, 1.45, 0, .08], [4.26, 12.25, .95, 0, .04]], kemudi: [2.8, 3.95, .5] }],
  nosel: { s: 13.45, z: 1.9, R: .52, L: 1.2, R2: .4 },
  roda: { depan: [4.4, .25, .14, 1, 1.4], utama: [1.05, 8.9, .35, .2, 1, 1.45], miring: .4 },
  antena: [[7.8, .22]],
}, (K, J) => DUA.forEach(([s, n]) => K.add('pita' + n, J.bd.pelat(...(s > 0 ? [.02, .08] : [.92, .98]), 1.6, 5.2), CAT('#3f5f86', .5, .1))));

/* Ciri: badan jet ringan yang dipanjangkan dengan SAYAP DELTA PATAH raksasa (dalam 70°, luar 50°) tanpa ekor datar, bom berderet rapat di bawah sayap. P 16,51 × L 10,44 × T 5,36 */
{
  const [S0, c] = SPEK['jet-tempur-ringan-78'], S = structuredClone(S0), Z = 1.95, dz = Z - 1.85, g = s => (s > 6.2 ? s + 1.4 : s);
  S.badan = S.badan.map(([s, a, u, b, z, ...r]) => [g(s), a, u, b, z + dz, ...r]); S.panjang = 16.1; S.panel = [6.4, 8.4, 10.2, 12, 13.6]; S.pitot = [0, Z, .03, .62];
  S.kanopi = { ...S.kanopi, st: S.kanopi.st.map(([s, a, z]) => [s, a, z + dz]) }; S.mulut = S.mulut.map(q => ({ ...q, st: q.st.map(([s, a, u, b, z, ...r]) => [g(s), a, u, b, z + dz, ...r]) }));
  S.sayap = { st: [[.45, 3.9, 10.8, Z, .22], [.8, 5.0, 9.8, Z, .24], [1.3, 6.4, 8.5, Z, .26], [3.55, 12.15, 2.75, Z - .04, .16], [5.0, 13.85, 1.1, Z - .06, .05]], gerakan: [1.0, 3.45, .75, 'elev'], garis: [[1.4, .08, 3.5, .1], [3.7, .74, 4.9, .7]], rusuk: [3.55] };
  delete S.ekor; S.lain = [{ id: 'pangkal', st: [[9.4, .03, .03, .03, Z + .62], [11.3, .13, .22, .2, Z + .6], [15.0, .15, .3, .2, Z + .55], [15.6, .06, .12, .1, Z + .55]], seg: 14, warna: 'sirip' }];
  S.sirip = [{ st: [[Z + .6, 11.6, 3.6, 0, .19], [Z + 1, 12.45, 2.75, 0, .15], [Z + 3.41, 14.55, 1.15, 0, .05]], kemudi: [Z + .95, Z + 2.9, .7] }];
  S.nosel = { s: 14.7, z: Z, R: .55, L: 1.35, R2: .4 }; S.roda = { depan: [5.15, .23, .16, 1, 1.1], utama: [1.25, 9.7, .36, .22, 1, 1.45], miring: .55 };
  S.muatan = [['aim9', 4.98, { ujung: 1 }], ...[[1.75, 9.2], [1.75, 11.6], [2.5, 10.7], [2.5, 13.0]].map(([x, s]) => ['mk82', x, { ts: .14, s }]), ['aim120', .72, { badan: 1, s: 9.6, z: 1.32, tiang: 0 }], ['tangki', 0, { badan: 1, R: .3, L: 4.6, s: 8.0, ts: .1 }]];
  S.antena = [[8.4, .24]]; S.antenab = []; S.lubang_meriam = [[.66, Z + .14, 5.3, .7, .09, -1]];
  jet('jet-delta-patah-82', ['Jet uji delta patah pembawa bom', G4, 'F-16XL', 1982, [10.44, 16.51, 5.36]], S, c);
}

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-jet-10.mjs', ASET);
