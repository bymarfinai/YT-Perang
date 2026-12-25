// Kit alutsista gelombang 2: jet Italia, Jepang, India, Yugoslavia, Mesir, Turki, Iran, dan perintis Jerman/Jepang 1945. Mesin keluarganya di kit-alut-jet.mjs (baca kepalanya untuk arti data).
// Pakai: node tools/forma/kit-alut-jet-23.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci>
import { tulis, kotak, silinder, pipa, HITAM, KROM, CAT, DUA } from './kit-alut-jet.mjs';
import { G1, G2, G3, G4, GS, GL, G45, G5, PERAK, moncong, resepSiluman, bd, lancip, mp, mulutS } from './kit-alut-jet-10.mjs';
import { pabrik, salin } from './kit-alut-jet-20.mjs';
export const DATA = {};
const ASET = {}, jet = pabrik(DATA, ASET);

/* ================= Italia ================= */
/* Ciri: jet latih klasik: hidung TUMPUL BULAT, mulut udara di pangkal sayap, sayap lurus tengah dengan tangki BESAR di ujung, dua kursi hampir rata di bawah satu kanopi panjang, oranye-putih. P 10,67 × L 10,85 × T 3,72 */
jet('jet-latih-hidung-bulat-62', ['Jet latih hidung bulat', GL, 'Aermacchi MB-326', 1962, [10.85, 10.67, 3.72]], {
  cat: { atas: '#d07a3c', bawah: '#d07a3c', sirip: '#d07a3c', radom: '#3a3d40', garis: '#8a4c22', kilap: [.42, .1] }, panjang: 10.6,
  badan: [[0, .1, .1, .1, 1.5], [.18, .27, .27, .27, 1.5], [.8, .43, .44, .43, 1.52], [2.0, .53, .58, .54, 1.56], [4.0, .57, .7, .58, 1.6], [5.8, .56, .62, .54, 1.64], [7.6, .44, .48, .42, 1.72], [9.4, .31, .32, .3, 1.82], [10.2, .27, .28, .27, 1.86]],
  panel: [.7, 1.4, 5.4, 6.6, 7.8, 9.0],
  kanopi: { st: [[1.2, .07, 2.02], [1.6, .32, 2.38], [2.2, .39, 2.6], [3.6, .39, 2.68], [4.5, .33, 2.58], [5.4, .16, 2.32]], depan: 1.9, buka: 'samping', maks: .8, kursi: [[2.55], [3.85, .04]], bingkai: [3.15], jeruji: [1.0] },
  mulut: [{ x: .62, st: [[3.5, .22, .26, .24, 1.48, 2.6], [4.3, .3, .3, .28, 1.48, 2.6], [5.8, .22, .26, .26, 1.52], [7.2, .05, .1, .1, 1.58]], miring: [0, 18], geser: .08, tebal: .02, dalam: .5 }],
  sayap: { st: [[.5, 3.75, 2.55, 1.4, .32], [5.05, 4.55, 1.25, 1.62, .14]], gerakan: [3.0, 4.95, .3, 'aileron'], garis: [[1.1, .77, 2.85, .76], [1.1, .12, 4.95, .13]], pagar: [[3.0, .0, .9, .1]], lampu: 0 },
  sirip: [{ st: [[2.1, 7.7, 2.6, 0, .2], [2.5, 8.5, 1.8, 0, .16], [3.55, 9.35, 1.1, 0, .08], [3.72, 9.6, .7, 0, .04]], kemudi: [2.3, 3.45, .42] }],
  ekor: { st: [[.2, 8.9, 1.3, 2.3, .12], [1.95, 9.4, .8, 2.3, .06], [2.1, 9.55, .5, 2.3, .03]], gerakan: [.3, 1.95, .34, 'elev'] },
  nosel: { s: 10.05, z: 1.86, R: .27, L: .4, R2: .24, kelopak: 0, warna: 'logam' },
  roda: { depan: [1.4, .22, .13, 1, 1.15], utama: [1.35, 4.9, .31, .17, 1] },
  muatan: [['tangki', 5.2, { pusat: 1, ujung: 1, R: .27, L: 3.0, s: 3.6, w: '#dcdcd6', sirip: 0 }]], antena: [[6.4, .24]],
});

/* Ciri: penerusnya: kursi belakang JAUH LEBIH TINGGI sehingga hidung menukik, badan belakang dalam bersirip perut dua, meriam di perut, tangki silinder di ujung, warna tim aerobatik biru tua. P 11,24 × L 11,22 × T 3,99 */
jet('jet-latih-aerobatik-biru-82', ['Jet latih aerobatik biru', GL, 'Aermacchi MB-339A', 1982, [11.22, 11.24, 3.99]], {
  cat: { atas: '#28406e', bawah: '#dcdcd6', sirip: '#28406e', radom: '#28406e', garis: '#1c2e50', kilap: [.35, .15] }, panjang: 11.0,
  badan: [[0, .03, .03, .03, 1.52], [.25, .17, .17, .19, 1.52], [1.1, .37, .38, .4, 1.56], [2.4, .5, .56, .54, 1.64], [4.2, .56, .84, .6, 1.72], [6.0, .56, .72, .58, 1.76], [8, .45, .52, .46, 1.84], [9.8, .32, .34, .32, 1.94], [10.6, .28, .29, .28, 1.98]],
  panel: [.9, 5.9, 7, 8.2, 9.4],
  kanopi: { st: [[1.55, .07, 2.14], [1.95, .32, 2.5], [2.55, .39, 2.74], [3.7, .4, 2.98], [4.7, .34, 2.94], [5.8, .17, 2.64]], depan: 2.25, buka: 'samping', maks: .8, kursi: [[2.95], [4.3, .24]], bingkai: [3.6], jeruji: [1.0] },
  mulut: [{ x: .62, st: [[4.0, .22, .28, .26, 1.58, 2.6], [4.8, .3, .32, .3, 1.58, 2.6], [6.3, .22, .28, .28, 1.62], [7.8, .05, .1, .1, 1.68]], miring: [0, 18], geser: .08, tebal: .02, dalam: .5 }],
  sayap: { st: [[.5, 4.2, 2.7, 1.46, .32], [5.25, 5.05, 1.3, 1.7, .14]], gerakan: [3.2, 5.15, .3, 'aileron'], garis: [[1.1, .77, 3.05, .76], [1.1, .12, 5.15, .13]], pagar: [[3.2, .0, .9, .1]], lampu: 0 },
  sirip: [{ st: [[2.2, 7.9, 2.7, 0, .2], [2.6, 8.7, 1.9, 0, .16], [3.8, 9.75, 1.1, 0, .08], [3.99, 10.0, .7, 0, .04]], kemudi: [2.5, 3.7, .42] }, { id: 'perut', x: .24, st: [[1.25, 8.6, 1.1, .16, .03], [1.62, 8.3, 1.7, 0, .05]] }],
  ekor: { st: [[.2, 9.3, 1.35, 2.42, .12], [2.0, 9.85, .8, 2.42, .06], [2.16, 10.0, .5, 2.42, .03]], gerakan: [.3, 2.0, .34, 'elev'] },
  nosel: { s: 10.45, z: 1.98, R: .28, L: .4, R2: .25, kelopak: 0, warna: 'logam' },
  roda: { depan: [1.75, .22, .13, 1, 1.15], utama: [1.35, 5.45, .31, .17, 1] },
  muatan: [['tangki', 5.4, { pusat: 1, ujung: 1, R: .21, L: 3.2, s: 4.1, w: '#c79f2e', sirip: 0 }]], antena: [[7.0, .24]],
}, (K, J) => DUA.forEach(([s, n]) => K.add('pita' + n, J.bd.pelat(...(s > 0 ? [.985, .03] : [.47, .515]), .5, 9.5), CAT('#c79f2e', .4, .1))));

/* ================= Jepang ================= */
/* Ciri: penyerang laut Jepang: badan panjang ramping dengan hidung RADAR LANCIP, ruang belakang kokpit TERTUTUP jadi punggung lurus, sayap kecil tinggi menukik, dua rudal antikapal, loreng hijau-biru laut. P 17,85 × L 7,88 × T 4,48 */
{
  const [S] = salin('jet-serang-pahat-73'), p = .9, m = q => q.map(([a, s, ...r]) => [a, s + p, ...r]);
  S.cat = { atas: '#4f7480', bawah: '#4f7480', sirip: '#4f7480', radom: '#33393d', garis: '#33505a' }; S.kamo = { warna: ['#3d6272', '#5f7d6a'], n: [5, 3], r: [1.6, 1.4], lebar: 4, benih: 77 }; S.era = 'layar'; S.radom = 1.9; S.pitot = [0, 1.95, .03, .55]; S.panjang = 17.0;
  S.badan = [[0, .012, .012, .012, 1.95], [.35, .13, .13, .13, 1.95], [1.7, .39, .39, .39, 1.99], [3.2, .48, .54, .5, 2.06], [5.2, .54, .84, .57, 2.12], [7.4, .64, .74, .52, 2.16, 2.4], [10.6, .64, .56, .5, 2.18, 2.7], [13, .52, .46, .26, 2.28, 2.4], [15.2, .28, .3, .13, 2.44], [16.9, .06, .12, .08, 2.54]]; S.panel = [2.5, 7.2, 8.8, 10.4, 12, 13.6, 15.2];
  S.kanopi = { st: [[2.7, .06, 2.56], [3.1, .29, 2.88], [3.75, .36, 3.1], [4.5, .34, 3.1], [5.4, .22, 2.98]], depan: 3.45, kursi: [[4.2]], jeruji: [1.0], buka: 'belakang' };
  S.mulut[0].st = S.mulut[0].st.map(([s, ...r]) => [s + p, ...r]); S.mulut[0].sekat[1] += p; const w = q => m(q).map(([x, s, c, z, t]) => [x * .87, s, c, z, t]); S.sayap.st = w(S.sayap.st); S.sayap.garis = [[.8, .8, 3.35, .76], [.8, .1, 3.55, .12]]; S.sayap.pagar = [[2.27, 0, .4, .12]];
  S.sirip = S.sirip.map((q, i) => ({ ...q, st: m(q.st).map(([z, ...r]) => [i ? z : 2.72 + (z - 2.7) * .805, ...r]), ...(i ? {} : { kemudi: [3.1, 4.1, .45] }) })); S.ekor.st = m(S.ekor.st); S.ekor.sPoros += p; S.nosel.s += p; S.nosel.L = .8; S.roda = { depan: [4.1, .26, .15, 1, 1.75], utama: [1.1, 9.0, .29, .17, 2, 1.8], miring: .5 };
  S.muatan = [['aim9', 3.82, { ujung: 1 }], ['harpun', 2.6, { ts: .22 }], ['tangki', 1.7, { R: .28, L: 4.2, w: '#4f7480', ts: .2, s: 8.2 }]]; S.antena = [[7.4, .24]]; S.lubang_meriam = [[-.3, 1.68, 2.9, .6, .08, 0]];
  jet('jet-serang-laut-jepang-77', ['Jet serang laut Jepang', GS, 'Mitsubishi F-1', 1977, [7.88, 17.85, 4.48]], S);
}

/* Ciri: jet latih Jepang mungil membulat: dua mulut D besar di sisi kursi belakang, sayap bahu menukik bergigi, kanopi tinggi bening, putih dengan pita biru tim aerobatik. P 13 × L 9,94 × T 4,6 */
jet('jet-latih-lumba-putih-88', ['Jet latih putih biru Jepang', GL, 'Kawasaki T-4', 1988, [9.94, 13, 4.6]], {
  cat: { atas: '#dcdcd6', bawah: '#3a62a0', sirip: '#dcdcd6', radom: '#dcdcd6', garis: '#8b8f8a', kilap: [.35, .12] }, panjang: 12.8,
  badan: [[0, .03, .03, .03, 1.72], [.25, .16, .16, .16, 1.72], [1.1, .37, .37, .37, 1.75], [2.4, .5, .54, .54, 1.82], [4.4, .56, .8, .62, 1.9], [6.4, .62, .74, .6, 1.94, 2.2], [8.6, .56, .6, .5, 2.0], [10.8, .34, .42, .3, 2.14], [12.7, .08, .14, .1, 2.28]],
  panel: [.95, 6.4, 7.6, 8.9, 10.2, 11.4], pitot: [0, 1.72, .05, .3],
  kanopi: { st: [[1.7, .07, 2.32], [2.1, .32, 2.68], [2.7, .41, 2.92], [4.0, .42, 3.1], [5.0, .36, 3.04], [6.2, .18, 2.76]], depan: 2.4, buka: 'samping', maks: .8, kursi: [[3.1], [4.5, .2]], bingkai: [3.8], jeruji: [1.0] },
  mulut: [{ x: .78, st: [[4.3, .28, .42, .44, 1.78, 3], [5.3, .36, .46, .48, 1.76, 2.8], [7.4, .36, .42, .44, 1.76, 2.4], [9.3, .28, .3, .3, 1.8]], miring: [0, 14], geser: .1, tebal: .024, dalam: .7, sekat: [.6, 4.1, .35, 1.78, .8] }],
  sayap: { st: [[.45, 5.3, 3.4, 2.36, .3], [3.1, 7.05, 2.2, 2.05, .17], [3.12, 6.88, 2.37, 2.05, .17], [4.6, 7.9, 1.45, 1.87, .09], [4.97, 8.2, .9, 1.83, .04]], gerakan: [3.15, 4.5, .36, 'aileron'], garis: [[.9, .77, 3.0, .75], [.9, .1, 4.6, .13]], rusuk: [] },
  sirip: [{ st: [[2.45, 8.8, 3.2, 0, .22], [2.9, 9.8, 2.3, 0, .17], [4.4, 11.4, 1.15, 0, .08], [4.6, 11.65, .75, 0, .04]], kemudi: [2.8, 4.25, .42], tudung: 4.1, warnaTudung: '#3a62a0' }],
  ekor: { st: [[.25, 10.9, 1.7, 2.16, .12], [2.1, 12.15, .85, 1.98, .05], [2.25, 12.3, .55, 1.96, .03]], sPoros: 12.0 },
  nosel: { x: .74, s: 9.2, z: 1.8, R: .28, L: .4, R2: .25, kelopak: 0, warna: 'logam' },
  roda: { depan: [2.2, .22, .13, 1, 1.35], utama: [1.2, 7.0, .33, .19, 1, 1.45], miring: .5 }, antena: [[7.2, .24]],
}, (K, J) => DUA.forEach(([s, n]) => K.add('pita' + n, J.bd.pelat(...(s > 0 ? [.02, .1] : [.9, .98]), .6, 3.9), CAT('#3a62a0', .4, .1))));

/* Ciri: siluman percobaan MUNGIL putih-merah: bentuk berlian seperti siluman besar tetapi seukuran jet latih, dua sirip miring, dan TIGA DAUN pembelok semburan terbuka di tiap mesin (tanpa pipa buang tertutup). P 14,17 × L 9,1 × T 4,51 */
jet('jet-siluman-percobaan-16', ['Siluman percobaan putih merah', G5, 'Mitsubishi X-2 Shinshin', 2016, [9.1, 14.17, 4.51]], resepSiluman({
  warnai: { atas: '#dcdcd6', bawah: '#c9ccc8', sirip: '#dcdcd6', radom: '#b8433a', tepi: '#b8433a', garis: '#8b8f8a', kilap: [.35, .12] }, panjang: 13.3, geser: .25,
  badan: [lancip(0, 1.85), bd(.35, .23, 1.85, .14, .15), bd(1.4, .46, 1.88, .3, .33), bd(2.8, .62, 1.93, .43, .5), bd(4.2, .78, 1.96, .56, .6), bd(5.8, 1.28, 1.98, .62, .72, { a: .24, b: .72 }), bd(8.2, 1.4, 1.96, .6, .7, { a: .22, b: .72 }), bd(10.6, 1.22, 1.94, .46, .55, { a: .26, b: .74 }), bd(11.9, 1.0, 1.94, .38, .42)],
  radom: 1.35, panel: [2.0, 6.6, 8.0, 9.4, 10.8], pitot: [0, 1.85, .025, .6],
  kanopi: { st: [[2.0, .07, 2.3], [2.5, .33, 2.66], [3.2, .42, 2.94], [4.0, .41, 2.98], [5.2, .24, 2.72], [5.9, .14, 2.58]], depan: 2.75, kursi: [[3.65]], maks: .7 },
  mulut: [mulutS([mp(4.3, .72, 1.42, 2.24, 1.96, 1.28), mp(5.6, .66, 1.44, 2.28, 1.96, 1.22), mp(7.0, .56, 1.44, 2.22, 1.95, 1.22)], { miring: [-14, 24], geser: .3 })],
  sayap: { st: [[1.1, 5.6, 5.2, 1.98, .26], [4.2, 8.55, 1.6, 1.92, .07], [4.55, 9.1, .7, 1.91, .03]], tepi: .16, gerakan: [1.6, 3.7, .52, 'flaperon'], garis: [], rusuk: [2.7] },
  ekor: { st: [[1.12, 10.5, 2.5, 1.9, .14], [2.75, 12.0, 1.2, 1.87, .05], [2.95, 12.35, .65, 1.86, .03]], tepi: .12, sPoros: 11.9 },
  sirip: [{ x: 1.12, st: [[2.2, 8.9, 3.2, 0, .18], [4.2, 10.85, 1.5, .78, .07], [4.51, 11.3, .8, .9, .03]], kemudi: [2.6, 3.95, .5] }],
  nosel: { x: .47, s: 11.7, z: 1.94, R: .37, L: .45, R2: .35, kelopak: 0, warna: 'logam' },
  roda: { depan: [3.3, .24, .16, 1, 1.5], utama: [1.25, 7.9, .36, .22, 1, 1.6] },
}), (K, J) => {   // tiga daun pembelok semburan per mesin
  const daun = a => `${kotak(.34, .75, .035, 0, 12.55, 2.36, .01, [-9, 0, 0])} | move(0,0,-1.94) | rot(0,${a},0) | move(0,0,1.94)`;
  DUA.forEach(([s, n]) => K.add('daun_semburan' + n, `(${daun(0)}) | add(${daun(120)}) | add(${daun(-120)}) | move(${s * .47},0,0)`, J.B.logam));
});

/* ================= India, Yugoslavia, Mesir, Turki, Iran ================= */
/* Ciri: jet India pertama: hidung RUNCING panjang bermeriam empat, mulut setengah lingkaran berkerucut di sisi, dua mesin rapat, sayap sapu lebar RENDAH, ekor datar rendah, hijau tua-abu. P 15,87 × L 9 × T 3,6 */
jet('jet-roh-angin-india-67', ['Jet serang dua mesin India', GS, 'HAL HF-24 Marut', 1967, [9, 15.87, 3.6]], {
  cat: { atas: '#5b6650', bawah: '#a9b4b9', sirip: '#5b6650', radom: '#5b6650', garis: '#3a4234' }, kamo: { warna: ['#6d7276'], n: [6], r: [1.6], lebar: 4, benih: 24 }, panjang: 15.6, geser: .05,
  badan: [[0, .012, .012, .012, 1.55], [.4, .13, .13, .13, 1.55], [2.0, .36, .37, .38, 1.58], [3.8, .5, .56, .52, 1.62], [5.8, .58, .62, .54, 1.66], [8, .66, .58, .5, 1.68, 2.3], [10.4, .68, .54, .46, 1.7, 2.6], [12.6, .64, .46, .42, 1.72, 2.8], [14.6, .56, .36, .36, 1.74, 2.8]],
  panel: [1.7, 2.6, 7, 8.6, 10.2, 11.8, 13.4], pitot: [0, 1.55, .03, .3],
  kanopi: { st: [[3.1, .06, 2.1], [3.55, .28, 2.44], [4.2, .36, 2.66], [4.95, .34, 2.66], [6.1, .18, 2.38]], depan: 3.9, buka: 'geser', kursi: [[4.6]], jeruji: [1.0] },
  mulut: [{ x: .62, st: [[5.1, .24, .38, .38, 1.62], [6.2, .32, .42, .42, 1.62], [8.4, .26, .36, .36, 1.66], [10.4, .08, .16, .16, 1.7]], miring: [0, 14], geser: .08, tebal: .02, dalam: .8, kerucut: [.62, 4.9, .19, .7, 1.62] }],
  sayap: { st: [[.55, 6.0, 5.0, 1.36, .28], [1.6, 7.3, 3.95, 1.36, .24], [4.15, 10.4, 1.7, 1.32, .08], [4.5, 10.85, 1.05, 1.31, .03]], gerakan: [2.6, 4.05, .42, 'aileron'], garis: [[1.1, .78, 2.4, .77], [1.1, .1, 4.1, .13]], pagar: [[2.9, .0, .4, .1]], rusuk: [] },
  sirip: [{ st: [[2.05, 10.2, 4.2, 0, .24], [2.45, 11.4, 3.0, 0, .18], [3.45, 13.0, 1.5, 0, .08], [3.6, 13.3, .9, 0, .04]], kemudi: [2.4, 3.3, .46] }],
  ekor: { st: [[.55, 13.0, 1.9, 1.5, .13], [2.1, 14.5, .9, 1.5, .05], [2.25, 14.75, .55, 1.5, .03]], sPoros: 14.2 },
  nosel: { x: .3, s: 14.5, z: 1.74, R: .29, L: .85, R2: .26, kelopak: 0, warna: 'logam' },
  roda: { depan: [3.4, .26, .14, 1, 1.3], utama: [1.45, 8.6, .37, .2, 1] },
  muatan: [['mk83', 1.75, { ts: .18 }], ['tangki', 2.6, { R: .25, L: 3.6, ts: .16, w: '#a9b4b9' }]], antena: [[8, .24]],
}, K => moncong(K, 'moncong', [[.3, 2.2, 1.78], [.34, 2.2, 1.4]]));

/* Ciri: penyerang Yugoslavia mirip pahat tetapi LEBIH PENDEK dan gempal: hidung tumpul bundar berpitot, bilah kecil di samping mulut udara, sayap bahu menyapu bergigi, sirip perut dua, abu-hijau. P 14,9 × L 9,3 × T 4,52 */
jet('jet-serang-elang-balkan-85', ['Jet serang rendah Balkan', GS, 'SOKO J-22 Orao', 1985, [9.3, 14.9, 4.52]], {
  cat: { atas: '#6b7278', bawah: '#a3aeb2', sirip: '#6b7278', radom: '#6b7278', garis: '#454b50' }, kamo: { warna: ['#56614c'], n: [6], r: [1.6], lebar: 5, benih: 22 }, panjang: 13.9, geser: .35,
  badan: [[0, .05, .05, .05, 1.85], [.25, .2, .2, .2, 1.85], [1.2, .4, .4, .4, 1.88], [2.6, .52, .58, .54, 1.94], [4.6, .58, .7, .6, 2.0], [7, .72, .66, .56, 2.02, 2.5], [9.6, .72, .58, .52, 2.04, 2.6], [11.6, .58, .46, .4, 2.08, 2.5], [13.8, .36, .32, .26, 2.16]],
  panel: [1.1, 6.6, 8, 9.4, 10.8, 12.2], pitot: [0, 1.85, .05, .9],
  kanopi: { st: [[1.9, .06, 2.46], [2.3, .3, 2.8], [2.9, .38, 3.02], [3.7, .36, 3.02], [4.8, .19, 2.72]], depan: 2.6, buka: 'belakang', kursi: [[3.4]], jeruji: [1.0] },
  mulut: [{ x: .78, st: [[4.4, .26, .4, .42, 1.98, 5], [5.4, .33, .44, .46, 1.96, 4], [8, .3, .4, .42, 1.96, 3], [10.6, .3, .32, .32, 1.94, 2.2]], miring: [0, 8], geser: .05, tebal: .022, dalam: .7, sekat: [.6, 4.15, .4, 1.98, .7] }],
  sayap: { st: [[.6, 5.7, 4.3, 2.46, .28], [2.7, 7.6, 2.9, 2.34, .18], [2.72, 7.42, 3.08, 2.34, .18], [4.3, 9.1, 1.7, 2.25, .08], [4.65, 9.5, 1.1, 2.23, .04]], gerakan: [2.9, 4.2, .4, 'aileron'], garis: [[1.1, .78, 2.6, .76], [1.1, .1, 4.3, .13]], pagar: [[2.7, .0, .4, .11]], rusuk: [] },
  sayap2: { st: [[.95, 4.55, 1.1, 2.4, .05], [1.3, 5.2, .35, 2.44, .02]] },
  sirip: [{ st: [[2.45, 9.4, 3.8, 0, .24], [2.95, 10.6, 2.7, 0, .18], [4.33, 12.3, 1.3, 0, .08], [4.52, 12.6, .8, 0, .04]], kemudi: [2.9, 4.15, .45] }, { id: 'perut', x: .42, st: [[1.25, 11.0, .9, .22, .04], [1.7, 10.4, 1.7, 0, .06]] }],
  ekor: { st: [[.36, 11.7, 1.9, 2.1, .13], [2.15, 13.1, .9, 2.1, .05], [2.3, 13.3, .55, 2.1, .03]], sPoros: 12.9 },
  nosel: { x: .5, s: 10.5, z: 1.94, R: .32, L: .5, R2: .28, kelopak: 0, warna: 'logam' },
  roda: { depan: [2.5, .26, .15, 1, 1.55], utama: [1.25, 7.2, .3, .18, 2, 1.6], miring: .4 },
  muatan: [['maverick', 2.0, { ts: .22 }], ['klaster', 3.1, { ts: .2, w: '#56614c' }]], antena: [[6.6, .24]],
});

/* Ciri: jet latih serang Yugoslavia: badan bulat gemuk bermesin satu, mulut udara di sisi bawah kursi belakang, sayap rendah menyapu sedang, pipa buang menyembul di bawah ekor lancip, putih-MERAH-biru muda. P 12,25 × L 9,88 × T 4,3 */
jet('jet-latih-camar-balkan-85', ['Jet latih serang Balkan', GL, 'SOKO G-4 Super Galeb', 1985, [9.88, 12.25, 4.3]], {
  cat: { atas: '#b8433a', bawah: '#dcdcd6', sirip: '#b8433a', radom: '#dcdcd6', garis: '#7a3029', kilap: [.4, .1] }, panjang: 11.7, geser: .15,
  badan: [[0, .03, .03, .03, 1.68], [.25, .16, .16, .16, 1.68], [1.1, .36, .37, .38, 1.7], [2.4, .5, .56, .56, 1.76], [4.4, .56, .8, .62, 1.84], [6.4, .58, .72, .6, 1.88], [8.4, .48, .54, .46, 1.96], [10.2, .3, .36, .26, 2.12], [11.6, .07, .12, .09, 2.26]],
  panel: [1.0, 6.4, 7.6, 8.8, 10], pitot: [0, 1.68, .04, .4],
  kanopi: [{ st: [[1.7, .07, 2.26], [2.1, .32, 2.62], [2.65, .39, 2.84], [3.35, .4, 2.92]], depan: 2.35, buka: 'samping', kursi: [[3.0]], jeruji: [1.0], maks: .8 }, { st: [[3.42, .4, 2.93], [4.1, .4, 3.06], [4.9, .34, 2.98], [5.9, .17, 2.66]], depan: 3.42, buka: 'samping', kursi: [[4.35, .18]], hud: 0, maks: .8 }],
  mulut: [{ x: .64, st: [[4.0, .22, .34, .34, 1.62, 2.4], [4.9, .3, .38, .38, 1.62, 2.4], [6.8, .22, .32, .34, 1.68], [8.2, .05, .12, .12, 1.76]], miring: [0, 14], geser: .08, tebal: .02, dalam: .6 }],
  sayap: { st: [[.5, 4.85, 3.1, 1.42, .32], [4.55, 6.75, 1.35, 1.6, .11], [4.94, 7.05, .85, 1.62, .04]], gerakan: [2.9, 4.4, .34, 'aileron'], garis: [[1.1, .77, 2.7, .76], [1.1, .1, 4.5, .13]], pagar: [[3.0, .0, .4, .1]] },
  sirip: [{ st: [[2.35, 8.0, 3.0, 0, .2], [2.8, 9.0, 2.1, 0, .16], [4.12, 10.3, 1.15, 0, .08], [4.3, 10.55, .7, 0, .04]], kemudi: [2.7, 3.95, .42] }],
  ekor: { st: [[.25, 9.9, 1.5, 2.1, .11], [2.05, 11.0, .75, 1.86, .05], [2.2, 11.15, .5, 1.84, .03]], sPoros: 10.8, warna: '#dcdcd6' },
  nosel: { s: 9.5, z: 1.78, R: .3, L: .5, R2: .27, kelopak: 0, warna: 'logam' },
  roda: { depan: [1.9, .22, .13, 1, 1.3], utama: [1.7, 6.2, .32, .18, 1], sisi: -1 },
  muatan: [['ub32', 2.4, { ts: .16, R: .19, L: 1.6 }], ['tangki', 1.7, { R: .2, L: 2.8, ts: .16, w: '#dcdcd6' }]], antena: [[7.0, .24]],
});

/* Ciri: delta Mesir PALING MUNGIL: sayap segitiga berujung terpotong dengan ekor datar, dua mulut setengah lingkaran, hidung jarum, kanopi rendah, perak. P 12,4 × L 5,84 × T 3,15 */
jet('jet-delta-mungil-mesir-64', ['Purwarupa delta mungil Mesir', G2, 'Helwan HA-300', 1964, [5.84, 12.4, 3.15]], {
  cat: { ...PERAK }, panjang: 11.7, geser: .35,
  badan: [[0, .012, .012, .012, 1.32], [.3, .11, .11, .11, 1.32], [1.4, .31, .31, .31, 1.34], [2.8, .43, .47, .45, 1.38], [4.6, .48, .55, .5, 1.42], [6.6, .52, .52, .5, 1.44], [8.8, .5, .5, .49, 1.46], [10.6, .43, .43, .43, 1.48], [11.2, .41, .41, .41, 1.48]],
  panel: [1.6, 5.8, 7.2, 8.6, 9.8], pitot: [0, 1.32, .03, .7],
  kanopi: { st: [[2.3, .06, 1.84], [2.7, .27, 2.18], [3.3, .35, 2.42], [4.0, .32, 2.4], [5.0, .16, 2.12]], depan: 3.05, buka: 'samping', kursi: [[3.7]], jeruji: [1.0] },
  mulut: [{ x: .5, st: [[4.1, .23, .34, .34, 1.4], [5.1, .3, .38, .38, 1.4], [7.0, .2, .3, .3, 1.44], [8.6, .05, .12, .12, 1.46]], miring: [0, 14], geser: .06, tebal: .018, dalam: .6, kerucut: [.52, 3.95, .16, .55, 1.4] }],
  sayap: { st: [[.42, 5.2, 4.3, 1.42, .2], [2.6, 8.65, 1.0, 1.42, .05], [2.92, 9.1, .5, 1.42, .02]], gerakan: [1.4, 2.5, .36, 'aileron'], garis: [[.8, .87, 1.3, .84]], rusuk: [] },
  sirip: [{ st: [[1.85, 7.9, 3.0, 0, .2], [2.2, 8.8, 2.2, 0, .15], [3.02, 10.2, 1.05, 0, .06], [3.15, 10.4, .65, 0, .03]], kemudi: [2.15, 2.9, .38] }],
  ekor: { st: [[.42, 9.9, 1.4, 1.3, .1], [1.5, 10.95, .65, 1.3, .04], [1.62, 11.1, .4, 1.3, .02]], sPoros: 10.8 },
  nosel: { s: 11.1, z: 1.48, R: .4, L: .6, R2: .35 },
  roda: { depan: [2.9, .2, .11, 1, 1.15], utama: [.95, 6.6, .27, .15, 1, 1.25], miring: .45 }, antena: [[6.4, .2]], antenab: [[3.4, .14]],
});

/* Ciri: jet latih supersonik Turki: hidung agak pipih, dua kursi berundak, mulut udara di ketiak bilah panjang, SATU sirip besar, sirip perut dua, hitam-abu bertepi merah. P 13,6 × L 9,5 × T 4,1 */
jet('jet-latih-supersonik-turki-23', ['Jet latih supersonik Turki', G45, 'TUSAŞ Hürjet', 2023, [9.5, 13.6, 4.1]], {
  cat: { atas: '#3b4146', bawah: '#8f979a', sirip: '#3b4146', radom: '#23272b', tepi: '#b8433a', garis: '#23272b', kilap: [.45, .15] }, era: 'lebar', tongkat: 'kanan', panjang: 13.0, geser: .2,
  badan: [[0, .012, .012, .012, 1.62], [.25, .13, .1, .11, 1.62], [1.2, .38, .32, .33, 1.65], [2.6, .5, .5, .48, 1.72], [4.4, .56, .74, .55, 1.8], [6.4, .66, .72, .56, 1.84, 2.2], [8.8, .7, .58, .55, 1.84, 2.4], [11, .57, .5, .5, 1.84], [12.2, .47, .47, .47, 1.84]],
  radom: 1.3, panel: [1.8, 6.8, 8.1, 9.4, 10.8], pitot: [0, 1.62, .03, .5],
  kanopi: { st: [[1.95, .07, 2.16], [2.4, .33, 2.54], [3.1, .41, 2.8], [4.3, .41, 3.0], [5.2, .35, 2.94], [6.4, .18, 2.64]], depan: 2.7, buka: 'samping', maks: .7, kursi: [[3.4], [4.8, .18]], bingkai: [4.1] },
  mulut: [{ x: .78, st: [[5.2, .3, .34, .42, 1.56, 5], [6.4, .36, .38, .44, 1.56, 4], [8.8, .28, .34, .4, 1.62, 3], [10.8, .08, .18, .2, 1.72]], miring: [14, 12], geser: .14, tebal: .022, dalam: .7, dua: 1, belah: -1 }],
  sayap: { st: [[.48, 3.6, 6.9, 1.92, .12], [.85, 4.6, 5.9, 1.92, .18], [1.25, 6.4, 4.1, 1.91, .22], [4.2, 8.9, 1.55, 1.84, .07], [4.52, 9.25, .95, 1.83, .03]], gerakan: [1.5, 3.3, .5, 'flaperon'], garis: [[1.5, .12, 4.3, .13]], rusuk: [3.4], tepi: .09, tepiDari: 1.3, lampu: 0 },
  sirip: [{ st: [[2.3, 8.3, 4.0, 0, .24], [2.7, 9.4, 2.9, 0, .19], [3.92, 11.3, 1.5, 0, .09], [4.1, 11.6, .95, 0, .04]], kemudi: [2.65, 3.75, .5] }, { id: 'perut', x: .4, st: [[1.0, 10.4, .8, .22, .04], [1.44, 9.8, 1.5, 0, .05]] }],
  ekor: { st: [[.52, 10.9, 1.9, 1.76, .12], [2.3, 12.15, .95, 1.76, .05], [2.48, 12.4, .5, 1.76, .03]], sPoros: 12.0 },
  nosel: { s: 12.0, z: 1.84, R: .47, L: 1.05, R2: .37 },
  roda: { depan: [2.9, .23, .14, 1, 1.35], utama: [1.25, 7.5, .33, .2, 1, 1.45], miring: .6 },
  muatan: [['aim9x', 4.55, { ujung: 1 }], ['mk82', 2.6, { ts: .2 }]], antena: [[7.6, .22]],
});

/* Ciri: jet ringan dua mesin DUA KURSI: hidung radar hitam, kanopi dua tutup berundak naik tajam, rudal di ujung sayap mungil, loreng gurun biru muda. Bentuk F-5F, yang dibuat ulang Iran. P 15,65 × L 8,13 × T 4,13 */
{
  const [S] = salin('jet-ringan-dua-mesin-72'), p = 1.0, g = q => q.map(([a, s, ...r]) => [a, s + p, ...r]);
  S.cat = { atas: '#b99a68', bawah: '#a9c0cc', sirip: '#b99a68', radom: '#33373a', garis: '#7a6644' }; S.kamo = { warna: ['#8a6a48', '#6d6b45'], n: [5, 4], r: [1.4, 1.2], lebar: 3.6, benih: 18 }; S.panjang = 15.2; S.era = 'layar'; S.radom = .95;
  S.badan = [[0, .012, .012, .012, 1.42], [.25, .1, .08, .08, 1.42], [1.4, .29, .26, .26, 1.45], [2.9, .38, .4, .38, 1.51], [4.8, .44, .6, .48, 1.56], [6.8, .48, .6, .5, 1.58], [10, .56, .5, .46, 1.6], [12.5, .58, .44, .4, 1.62, 2.4], [14, .52, .34, .33, 1.63, 2.8]]; S.panel = [1.9, 7.4, 8.8, 10.4, 12, 13.2]; S.kanopi = [{ st: [[2.7, .05, 1.96], [3.1, .25, 2.28], [3.7, .33, 2.5], [4.45, .33, 2.58]], depan: 3.35, kursi: [[4.05]], jeruji: [1.05], maks: .5 }, { st: [[4.52, .33, 2.6], [5.1, .34, 2.76], [5.9, .3, 2.74], [7.2, .13, 2.3]], depan: 4.52, kursi: [[5.55, .14]], bingkai: [5.1], hud: 0, maks: .5 }];
  S.mulut[0].st = S.mulut[0].st.map(([s, ...r]) => [s + p, ...r]); S.mulut[0].sekat[1] += p; S.sayap.st = g(S.sayap.st).map(([x, ...r]) => [x > 4 ? 3.82 : x, ...r]); S.sirip[0].st = [[1.95, 10.2, 3.4, 0, .2], [2.4, 11.6, 2.0, 0, .14], [4.13, 13.35, .85, 0, .05]]; S.ekor.st = g(S.ekor.st); S.ekor.sPoros += p; S.nosel[0].s += p; S.roda = { depan: [3.7, .24, .14, 1, 1.25], utama: [1.7, 9.2, .31, .16, 1] };
  S.muatan = [['aim9', 3.86, { ujung: 1 }], ['tangki', 0, { badan: 1, R: .28, L: 4.5, s: 7, ts: .14, w: '#a9c0cc' }], ['mk82', 2.2, { ts: .2 }]]; S.antena = [[8.6, .22]]; S.lubang_meriam = [[.2, 1.7, 1.6, .5, .07]];
  jet('jet-ringan-tandem-gurun-18', ['Jet ringan dua mesin dua kursi', G4, 'F-5F Tiger II / HESA Kowsar', 2018, [8.13, 15.65, 4.13]], S);
}

/* ================= perintis perang ================= */
/* Ciri: jet tempur dua mesin yang KALAH: tabung mesin gemuk di bawah sayap berpinggir lonjong, badan ramping, DUA SIRIP di ujung ekor datar, roda depan. P 10,4 × L 12,2 × T 3,06 */
jet('jet-dua-sirip-perintis-41', ['Purwarupa jet dua sirip 1941', G1, 'Heinkel He 280', 1941, [12.2, 10.4, 3.06]], {
  cat: { atas: '#6f7a5e', bawah: '#a3b7c1', sirip: '#6f7a5e', garis: '#474f3c', kilap: [.75, .05] }, kamo: { warna: ['#56614c'], n: [6], r: [1.5], lebar: 6, benih: 28 }, panjang: 10.3, lampuekor: 0,
  badan: [[0, .03, .03, .03, 1.5], [.2, .15, .15, .15, 1.5], [1.0, .33, .33, .34, 1.52], [2.2, .43, .47, .45, 1.56], [3.8, .47, .62, .48, 1.6], [5.6, .43, .56, .42, 1.66], [7.6, .29, .4, .26, 1.78], [9.4, .14, .2, .12, 1.92], [10.2, .04, .06, .05, 1.98]],
  panel: [.8, 1.7, 5.4, 6.8, 8.2],
  kanopi: { st: [[2.0, .06, 2.06], [2.4, .27, 2.4], [2.95, .34, 2.6], [3.6, .32, 2.58], [4.6, .17, 2.3]], depan: 2.65, buka: 'geser', kursi: [[3.3]], jeruji: [1.0], bingkai: [3.9] },
  sayap: { st: [[.35, 3.55, 2.5, 1.38, .32], [2.1, 3.6, 2.4, 1.5, .27], [4.4, 3.85, 1.7, 1.68, .17], [5.7, 4.25, .95, 1.78, .09], [6.1, 4.55, .45, 1.81, .04]], gerakan: [3.4, 5.4, .3, 'aileron'], garis: [[.8, .77, 1.5, .77], [2.75, .77, 3.3, .77]], rusuk: [] },
  lain: [{ id: 'mesin', x: 2.12, dua: 1, seg: 22, st: [[2.35, .3, .3, .3, 1.24], [2.55, .39, .4, .4, 1.24], [3.4, .46, .48, .48, 1.24], [5.0, .4, .42, .42, 1.26], [6.0, .28, .28, .28, 1.28]], panel: [3.0, 4.8] }],
  ekor: { st: [[.05, 9.0, 1.15, 2.2, .1], [1.55, 9.1, .95, 2.2, .07]], gerakan: [.2, 1.42, .36, 'elev'] },
  sirip: [{ x: 1.58, st: [[1.68, 9.15, .7, 0, .05], [1.95, 8.85, 1.25, 0, .09], [2.6, 8.95, 1.2, 0, .09], [2.95, 9.2, .85, 0, .06], [3.06, 9.4, .5, 0, .03]], kemudi: [1.95, 2.9, .4] }],
  nosel: { x: 2.12, s: 5.9, z: 1.28, R: .27, L: .35, R2: .23, kelopak: 0, warna: 'logam' },
  roda: { depan: [1.3, .26, .13, 1, 1.15], utama: [1.05, 4.6, .36, .18, 1, 1.3] }, antena: [[6.2, .3]],
}, (K, J) => { DUA.forEach(([s, n]) => { K.add('mesin_mulut' + n, silinder(.27, .06, s * 2.12, 2.36, 1.24, 'y', 20), HITAM); K.add('mesin_tudung' + n, silinder(.09, .3, s * 2.12, 2.3, 1.24, 'y', 14), J.B.logam); }); moncong(K, 'moncong', [[.12, .42, 1.6], [.2, .7, 1.66]]); });

/* Ciri: jet Jepang PERTAMA: seperti jet Jerman yang diperkecil: badan perut lebar menyegitiga, dua tabung mesin menempel di bawah sayap lurus, satu sirip, bom di perut, hijau tua. P 9,25 × L 10 × T 3,05 */
jet('jet-serang-jepang-pertama-45', ['Jet serang Jepang pertama', G1, 'Nakajima Kikka', 1945, [10, 9.25, 3.05]], {
  cat: { atas: '#3f4d3a', bawah: '#a3aca6', sirip: '#3f4d3a', kilap: [.72, .06], garis: '#27311f' }, panjang: 9.15, belah: 1,
  badan: [[0, .03, .03, .03, 1.38], [.22, .15, .15, .15, 1.38], [.9, .31, .34, .28, 1.36, 2, 2.4], [2, .43, .54, .36, 1.34, 1.8, 3], [3.4, .5, .7, .38, 1.32, 1.7, 3.2], [5, .48, .7, .37, 1.34, 1.7, 3.2], [6.6, .32, .54, .32, 1.44, 1.8, 2.6], [8.2, .15, .32, .22, 1.62, 1.9, 2.2], [9.1, .04, .1, .1, 1.74]],
  panel: [.6, 1.7, 5, 6.2, 7.4],
  kanopi: { st: [[2.45, .06, 1.92], [2.85, .28, 2.26], [3.4, .35, 2.46], [4.1, .33, 2.42], [5.1, .16, 2.12]], depan: 3.1, buka: 'geser', kursi: [[3.75]], jeruji: [1.0], bingkai: [4.35] },
  sayap: { st: [[.35, 3.2, 2.45, 1.12, .28], [1.75, 3.4, 2.05, 1.22, .24], [4.7, 4.35, 1.05, 1.48, .11], [5.0, 4.6, .6, 1.5, .05]], gerakan: [3.1, 4.6, .3, 'aileron'], garis: [[.8, .78, 1.2, .78], [2.3, .78, 3.0, .77]], rusuk: [] },
  lain: [{ id: 'mesin', x: 1.75, dua: 1, seg: 22, st: [[2.45, .24, .25, .25, 1.0], [2.65, .31, .33, .33, 1.0], [3.5, .37, .39, .39, 1.0], [4.7, .36, .38, .38, 1.0], [5.7, .25, .26, .26, 1.02]], panel: [3.1, 4.6] }],
  sirip: [{ st: [[1.8, 6.9, 2.1, 0, .18], [2.75, 7.8, 1.15, 0, .1], [3.05, 8.1, .7, 0, .05]], kemudi: [2.0, 2.85, .42] }],
  ekor: { st: [[.1, 7.6, 1.2, 1.94, .12], [1.7, 8.05, .7, 1.94, .06], [1.9, 8.2, .42, 1.94, .03]], gerakan: [.2, 1.72, .34, 'elev'] },
  nosel: { x: 1.75, s: 5.6, z: 1.02, R: .24, L: .32, R2: .2, kelopak: 0, warna: 'logam' },
  roda: { depan: [1.1, .23, .12, 1, 1.05], utama: [1.0, 4.4, .33, .17, 1, 1.12] },
  muatan: [['fab500', 0, { badan: 1, s: 3.2, ts: .1, L: 2.1, R: .2, w: '#5f6358' }]], antena: [[5.6, .3]],
}, (K, J) => DUA.forEach(([s, n]) => { K.add('mesin_mulut' + n, silinder(.22, .06, s * 1.75, 2.46, 1.0, 'y', 20), HITAM); K.add('mesin_tudung' + n, silinder(.08, .28, s * 1.75, 2.4, 1.0, 'y', 14), J.B.logam); }));

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-jet-23.mjs', ASET);
