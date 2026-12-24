// Kit alutsista: jet tempur generasi 4,5 sampai terbaru. Mesin keluarganya di kit-alut-jet.mjs (baca kepalanya untuk arti data).
// Pakai: node tools/forma/kit-alut-jet-3.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci>
import { jet as buat, tulis, Kulit, kotak, silinder, pipa, bola, bubutY, prismaZ, loftY, HITAM, BENING, KROM, LAMPU, CAT, DUA, M, hex, f, pts2 } from './kit-alut-jet.mjs';
import { SPEK, flanker, fulkrum } from './kit-alut-jet-2.mjs';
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

/** resep jet lama yang dipinjam varian barunya: dari(kunciLama, S => …ubah…) → [S, ciri] */
const dari = (lama, ubah) => { const [S, c] = SPEK[lama], T = structuredClone(S); ubah(T); return [T, c]; };
/** penampang siluman dari ukuran ringkas: separuh lebar w, tinggi pinggang z, tinggi ke atas/bawah */
const bd = (s, w, z, ha, hb, { a = .3, b = .66, kb = .52, d = .72, kd = .74, e = .36 } = {}) => segi(s, [z + ha, a * w, z + ha * .94, b * w, z + ha * kb, w, z, d * w, z - hb * kd, e * w, z - hb]);
/** cincin mulut udara siluman sisi kanan: x dalam, x luar, z atas, z pinggang, z bawah */
const mp = (s, xd, xl, za, zs, zb) => { const w = xl - xd; return [s, [[xl, zs], [xl - .24 * w, za - .06], [xl - .6 * w, za], [xd, zs], [xd + .04, zb + .3 * (zs - zb)], [xl - .6 * w, zb], [xl - .22 * w, zb + .1]]]; };
const pencari = (K, x, s, z, r = .13) => K.add('pencari_panas', bola(r, r * 1.15, r * 1.05, x, s, z, 12), M('glass', hex('#26323a'), .1, .3));
const benjol = (K, J, x, s, z, a, b, c) => DUA.forEach(([k, n]) => K.add('benjol' + n, bola(a, b, c, k * x, s, z), J.B.atas));

/* ================= varian terbaru jet barat ================= */
/* Ciri: badan elang bertandem dua, tangki menempel (konformal) di pangkal sayap, sarat rudal di empat titik. P 19,45 × L 13,05 × T 5,64 */
{
  const Z = 2.3, [S, c] = dari('jet-unggul-udara-79', S => {
    Object.assign(S.cat, { atas: '#6f7a81', bawah: '#6f7a81', sirip: '#6f7a81', radom: '#5a646a' }); S.era = 'lebar';
    S.kanopi = { st: [[2.7, .06, Z + .52], [3.25, .3, Z + .83], [3.95, .44, Z + 1.1], [5.2, .46, Z + 1.2], [6.3, .42, Z + 1.1], [7.5, .16, Z + .72]], depan: 3.7, kursi: [[4.6], [6.0, .08]], bingkai: [5.3] };
    S.lain.push({ id: 'konformal', x: 2.02, seg: 16, warna: 'bawah', dua: 0, st: [[7.6, .05, .05, .05, Z - .1, 2.6], [8.4, .22, .24, .3, Z - .14, 2.8], [11, .3, .28, .36, Z - .14, 2.8], [14, .26, .24, .3, Z - .1, 2.8], [15.8, .05, .05, .06, Z - .06, 2.4]] });
    S.muatan = [['aim120', 2.12, { badan: 1, s: 8.2, z: 1.62, tiang: 0 }], ['aim120', 2.12, { badan: 1, s: 12.0, z: 1.64, tiang: 0 }], ['aim120', 2.95, { ts: .26, s: 9.4 }], ['aim9x', 3.5, { ts: .22, s: 9.9 }], ['aim120', 4.9, { ts: .24 }], ['litening', 0, { badan: 1, s: 6.2, ts: .1 }], ['jdam', 0, { badan: 1, s: 9.0, ts: .16 }]];
  });
  jet('jet-unggul-udara-tandem-21', ['Jet tempur berat dua awak', G45, 'F-15EX', 2021, [13.05, 19.45, 5.64]], S, c);
}

/* Ciri: bilah pangkal sayap besar membulat, mulut udara jajar genjang miring, dua kursi, dua sirip miring, roda depan ganda. P 18,31 × L 13,62 × T 4,88 */
const hornetBesar = (kunci, info, o = {}, ciri) => jet(kunci, info, {
  cat: { atas: '#89949a', bawah: '#a6aeb2', sirip: '#89949a', radom: '#737c82' }, era: 'lebar', panjang: 18.0, seg: 24,
  badan: [[0, .012, .012, .012, 2.0], [.3, .12, .12, .12, 2.0], [1.5, .39, .39, .39, 2.04], [3, .54, .58, .56, 2.12], [5, .6, .72, .62, 2.2], [7.2, .64, .74, .58, 2.24], [10, .9, .6, .54, 2.24, 2.7], [13, 1.05, .48, .5, 2.22, 3.2], [15.6, .95, .42, .44, 2.2, 3.2], [16.7, .75, .36, .38, 2.2, 3]],
  radom: 1.5, panel: [2.3, 8.2, 9.9, 11.6, 13.3, 15],
  kanopi: { st: [[2.6, .06, 2.72], [3.1, .32, 3.04], [3.8, .42, 3.28], [4.9, .43, 3.38], [6.0, .38, 3.28], [7.0, .2, 3.02]], depan: 3.5, kursi: [[4.35], [5.75, .1]], bingkai: [5.0], maks: .5 },
  mulut: [{ x: .98, st: [[7.4, .36, .44, .48, 1.92, 7], [9, .46, .46, .52, 1.9, 7], [12, .52, .46, .5, 1.92, 4], [15.8, .5, .46, .48, 2.06, 2.2, 2.2, -.34]], miring: [16, 14], geser: .24, tebal: .028, dalam: .9, warna: 'bawah', seg: 24 }],
  sayap: { st: [[.5, 4.6, 10.2, 2.48, .16], [.95, 5.4, 9.4, 2.48, .19], [1.3, 6.7, 8.0, 2.48, .22], [1.4, 8.2, 6.4, 2.47, .24], [1.6, 8.9, 5.6, 2.47, .24], [4.25, 10.4, 3.5, 2.42, .14], [4.27, 10.2, 3.7, 2.42, .14], [6.36, 11.35, 2.1, 2.38, .06]], garis: [[1.75, .76, 4.15, .74], [4.35, .74, 6.2, .72], [1.75, .13, 6.2, .14], [4.25, .03, 4.27, .97]], rusuk: [], lampu: 0 },
  sirip: [{ x: 1.12, st: [[2.54, 11.8, 3.2, 0, .18], [2.95, 12.4, 2.8, .13, .16], [4.88, 14.35, 1.4, .85, .05]], kemudi: [2.95, 4.2, .65] }],
  ekor: { st: [[1.05, 14.9, 2.7, 2.08, .15], [3.3, 16.6, 1.5, 2.02, .05], [3.55, 16.9, .9, 2.01, .03]], sPoros: 16.4 },
  nosel: { x: .52, s: 16.5, z: 2.14, R: .5, L: 1.3, R2: .4 },
  roda: { depan: [4.5, .28, .16, 2, 1.75], utama: [1.62, 10.7, .4, .3, 1, 1.85], miring: .8 },
  muatan: [['aim9x', 6.42, { ujung: 1 }], ['aim120', 5.0, { ts: .24 }], ['gbu31', 3.95, { ts: .24 }], ['tangki', 2.85, { R: .38, L: 5.2, ts: .26, s: 8.4, w: '#a6aeb2' }], ['aim120', 1.36, { badan: 1, s: 10.2, z: 1.42, tiang: 0 }], ['tangki', 0, { R: .38, L: 5.2, badan: 1, ts: .16, s: 7.2, w: '#a6aeb2' }]],
  antena: [[8.8, .24]], lubang_meriam: [[.09, 2.42, 1.6, .45, .06]], ...o,
}, (K, J) => { K.add('kait_ekor', pipa([[0, 13.9, 1.74], [0, 16.4, 1.68], [0, 16.6, 1.56]], .04), J.B.kaki); ciri?.(K, J); });
hornetBesar('jet-kapal-induk-tandem-05', ['Jet kapal induk dua awak', G45, 'F/A-18F Super Hornet', 2005, [13.62, 18.31, 4.88]]);
/* Ciri: badan sama, tetapi membawa tiga wadah pengacau berkincir kecil dan tabung penerima di ujung sayap */
hornetBesar('jet-pengacau-radar-09', ['Jet pengacau radar', G45, 'EA-18G Growler', 2009, [13.62, 18.31, 4.88]], {
  cat: { atas: '#838d92', bawah: '#a6aeb2', sirip: '#838d92', radom: '#737c82' }, lubang_meriam: [],
  muatan: [['khibiny', 6.42, { ujung: 1 }], ['harm', 5.0, { ts: .24 }], ['ecm', 3.95, { ts: .26, R: .26, L: 4.4 }], ['tangki', 2.85, { R: .38, L: 5.2, ts: .26, s: 8.4, w: '#a6aeb2' }], ['aim120', 1.36, { badan: 1, s: 10.2, z: 1.42, tiang: 0 }], ['ecm', 0, { badan: 1, ts: .16, s: 8.0, R: .28, L: 4.6 }]],
}, (K, J) => { K.ulang('antena_sapu', kotak(.02, .34, .18, 0, 0, 0, .008), [[0, 7.7, 3.05], [0, 9.0, 2.94], [0, 10.6, 2.86]], J.B.garis); });

/* Ciri: tangki menempel di bahu badan, lensa bidik di samping mulut udara, tulang punggung tebal. P 15,03 × L 10 × T 5,09 */
{
  const Z = 1.94, [S, c] = dari('jet-tempur-ringan-78', S => {
    const z = S.badan[0][4]; Object.assign(S.cat, { atas: '#6c767c', bawah: '#7f898e', sirip: '#6c767c', bingkai: '#5c666c' }); S.era = 'lebar';
    S.lain.push({ id: 'konformal', x: .5, seg: 16, st: [[5.6, .06, .06, .1, z + .4], [6.5, .32, .24, .3, z + .46, 2.4], [8.6, .36, .26, .32, z + .44, 2.4], [10.4, .22, .16, .24, z + .42, 2.4], [11.3, .04, .04, .08, z + .4]] });
    S.muatan = [['aim120', 4.62, { ujung: 1 }], ['aim9x', 3.75, { ts: .16 }], ['tangki', 1.9, { R: .3, L: 5, ts: .24, s: 5.9 }], ['jdam', 2.85, { ts: .22 }], ['litening', .5, { badan: 1, s: 4.9, z: .72, ts: .1, sisi: 1 }]];
  });
  jet('jet-tempur-ringan-20', ['Jet tempur ringan versi terbaru', G45, 'F-16V Block 70', 2020, [10, 15.03, 5.09]], S, c);
}
/* Ciri: sayap 25% lebih luas, hidung lebih panjang, kanopi tiga bagian, kamuflase biru laut, rudal antikapal. P 15,52 × L 11,13 × T 4,96 */
{
  const [S, c] = dari('jet-tempur-ringan-78', S => {
    const z = S.badan[0][4]; S.cat = { atas: '#4f6f92', bawah: '#8fa3b0', sirip: '#4f6f92', radom: '#4a5058', bingkai: '#3f5a78' }; S.kamo = { warna: ['#2f4763'], n: [6], r: [1.5], lebar: 5, benih: 13 }; S.panjang = 15.2;
    const g = 3.4, k = s => s < g ? s : s + .45 * Math.min(1, (s - g) / 4);
    S.badan = S.badan.map(q => [k(q[0]), ...q.slice(1)]); S.radom = 1.75; S.panel = S.panel.map(k); S.kanopi.bingkai = [3.35]; S.kanopi.jeruji = [1.05];
    S.sayap = { st: [[.3, 4.1, 7.6, z, .2], [.6, 4.9, 6.9, z, .2], [.95, 5.9, 6.0, z, .2], [1.2, 6.7, 5.3, z, .19], [5.12, 9.4, 1.55, z, .055]], gerakan: [1.3, 3.8, .8, 'flaperon'], garis: [[1.4, .1, 4.9, .12]], rusuk: [3.9] };
    S.ekor.st = S.ekor.st.map(q => [q[0] * 1.06, q[1] + .45, ...q.slice(2)]);
    S.sirip = S.sirip.map(q => ({ ...q, st: q.st.map(v => [v[0] > 4.5 ? v[0] - .14 : v[0], v[1] + .45, ...v.slice(2)]) }));
    S.lain = S.lain.map(q => ({ ...q, st: q.st.map(v => [v[0] + .45, ...v.slice(1)]) })); S.nosel.s += .45;
    S.muatan = [['aim9', 5.2, { ujung: 1 }], ['aim120', 4.3, { ts: .16 }], ['rbs15', 3.1, { ts: .24 }], ['tangki', 1.95, { R: .3, L: 4.8, ts: .24, s: 6.2 }]];
  });
  jet('jet-laut-biru-00', ['Jet tempur penjaga laut', G45, 'F-2A', 2000, [11.13, 15.52, 4.96]], S, c);
}

/* ================= delta bersirip depan (Eropa, Asia) ================= */
/* Ciri: mulut udara "tersenyum" persegi di bawah dagu, sirip depan jauh di bawah kokpit, sayap delta, tabung di ujung sayap, dua mesin rapat. P 15,96 × L 10,95 × T 5,28 */
jet('jet-delta-dagu-03', ['Jet delta mulut dagu', G45, 'Eurofighter Typhoon', 2003, [10.95, 15.96, 5.28]], {
  cat: { atas: '#8c979c', bawah: '#8c979c', sirip: '#8c979c', radom: '#727c82' }, era: 'lebar', panjang: 15.3,
  badan: [[0, .012, .012, .012, 2.15], [.25, .1, .1, .1, 2.15], [1.2, .35, .35, .34, 2.18], [2.6, .51, .52, .5, 2.22], [4.2, .58, .66, .56, 2.26], [6, .75, .72, .6, 2.28, 2.3], [8.5, .95, .7, .62, 2.28, 2.6], [11.5, .98, .6, .62, 2.26, 2.8], [13.9, .88, .5, .52, 2.22, 2.8]],
  radom: 1.45, panel: [2.0, 6.8, 8.4, 10, 11.6, 12.9], pitot: [0, 2.15, .03, .35],
  kanopi: { st: [[2.05, .08, 2.7], [2.5, .34, 3.04], [3.2, .44, 3.32], [4.0, .43, 3.34], [5.3, .24, 3.06]], depan: 2.85, kursi: [[3.75]], bingkai: [4.6] },
  mulut: [{ st: [[4.4, .74, .22, .48, 1.38, 5], [5.6, .8, .34, .48, 1.42, 5], [8, .82, .42, .44, 1.56, 4], [10.4, .6, .2, .22, 1.72, 3]], miring: [-14, 0], geser: .16, tebal: .028, dalam: .9, warna: 'bawah', seg: 26 }],
  kanard: { st: [[.42, 3.35, 1.95, 2.2, .1], [2.0, 4.95, .85, 1.98, .04], [2.2, 5.2, .45, 1.95, .02]], sPoros: 4.6 },
  sayap: { st: [[.6, 5.9, 7.9, 1.86, .34], [1.0, 6.5, 7.25, 1.86, .3], [5.28, 12.25, 1.6, 1.8, .06]], gerakan: [1.1, 5.0, .65, 'elev'], garis: [[1.2, .06, 5.1, .13]], rusuk: [2.9], lampu: 0 },
  lain: [{ id: 'kapsul', x: 5.34, seg: 12, st: [[11.4, .03, .03, .03, 1.8], [11.7, .11, .11, .11, 1.8], [13.7, .125, .125, .125, 1.8], [14.3, .06, .06, .06, 1.8]] }],
  sirip: [{ st: [[2.75, 9.4, 5.1, 0, .32], [3.2, 10.4, 4.2, 0, .27], [4.95, 13.2, 2.0, 0, .1], [5.28, 13.75, 1.3, 0, .05]], kemudi: [2.95, 4.8, .62] }],
  nosel: { x: .47, s: 13.75, z: 2.2, R: .46, L: 1.25, R2: .36 },
  roda: { depan: [5.4, .26, .2, 1, 1.0], utama: [1.95, 9.4, .37, .28, 1, 1.75] },
  muatan: [['meteor', .72, { badan: 1, s: 8.6, z: 1.14, tiang: 0 }], ['irist', 4.75, { ts: .16 }], ['asraam', 4.1, { ts: .18 }], ['stormshadow', 3.2, { ts: .22 }], ['tangki', 2.2, { R: .33, L: 4.7, ts: .22, s: 6.6, w: '#8c979c' }], ['litening', 0, { badan: 1, s: 7.6, ts: .1 }]],
  antena: [[7.4, .22]],
}, (K, J) => { K.add('sekat_tengah', kotak(.05, 1.2, .74, 0, 5.05, 1.32), J.B.bawah); pencari(K, -.22, 1.95, 2.68); });

/* Ciri: sirip depan rapat di depan sayap, mulut udara setengah bulat di ketiak badan, batang isi bahan bakar tetap di kanan hidung, sayap menyatu halus. P 15,27 × L 10,9 × T 5,34 */
jet('jet-delta-serbabisa-01', ['Jet delta serbabisa', G45, 'Rafale C', 2001, [10.9, 15.27, 5.34]], {
  cat: { atas: '#7a848a', bawah: '#7a848a', sirip: '#7a848a', radom: '#6b757b' }, era: 'lebar', tongkat: 'kanan', panjang: 14.8,
  badan: [[0, .012, .012, .012, 2.1], [.2, .08, .08, .08, 2.1], [1.1, .33, .33, .32, 2.14], [2.5, .48, .52, .5, 2.2], [4.2, .58, .68, .6, 2.26], [6, .72, .76, .62, 2.3, 2.2], [9, .95, .62, .64, 2.28, 2.5], [12, .92, .52, .58, 2.24, 2.7], [13.7, .8, .46, .5, 2.22, 2.7]],
  radom: 1.35, panel: [1.95, 7, 8.6, 10.2, 11.6, 12.8], pitot: [0, 2.1, .03, .45],
  kanopi: { st: [[2.0, .07, 2.68], [2.45, .32, 3.02], [3.1, .42, 3.26], [3.9, .4, 3.28], [5.1, .22, 3.06]], depan: 2.75, buka: 'samping', kursi: [[3.6]] },
  mulut: [{ x: .72, st: [[4.7, .38, .42, .48, 1.72, 2.5], [6, .48, .5, .52, 1.72, 2.6], [8.5, .5, .5, .52, 1.78, 2.4], [11.6, .26, .32, .36, 1.95]], miring: [0, 16], geser: .1, tebal: .028, dalam: .8, dua: 0 }],
  kanard: { st: [[.72, 5.0, 2.2, 2.74, .12], [2.2, 6.6, .85, 2.78, .04], [2.4, 6.85, .45, 2.79, .02]], sPoros: 6.5 },
  sayap: { st: [[.75, 6.5, 7.0, 2.12, .34], [1.6, 7.95, 5.55, 2.11, .28], [5.17, 12.0, 1.4, 2.06, .06]], gerakan: [1.7, 4.9, .62, 'elev'], garis: [[1.7, .08, 5.0, .14]], rusuk: [3.3], lampu: 0 },
  sirip: [{ st: [[2.7, 9.0, 4.9, 0, .3], [3.15, 10.1, 3.85, 0, .24], [5.0, 12.9, 1.6, 0, .1], [5.34, 13.4, 1.0, 0, .05]], kemudi: [3.0, 4.8, .55] }],
  nosel: { x: .42, s: 13.55, z: 2.2, R: .41, L: 1.1, R2: .32 },
  roda: { depan: [4.4, .27, .16, 2, 1.7], utama: [1.35, 9.0, .39, .24, 1, 1.75], miring: .8 },
  muatan: [['mica', 5.25, { ujung: 1 }], ['mica', 4.1, { ts: .18 }], ['stormshadow', 3.1, { ts: .22 }], ['tangki', 2.05, { R: .34, L: 5, ts: .24, s: 6.6, w: '#7a848a' }], ['exocet', 0, { badan: 1, s: 7.0, ts: .16 }]],
  antena: [[7.2, .2]],
}, (K, J) => { K.add('batang_isi', pipa([[.26, 2.7, 2.62], [.28, 2.2, 2.86], [.28, 1.7, 2.94], [.28, .95, 2.94]], .035), J.B.atas); K.add('batang_isi_ujung', silinder(.045, .16, .28, .9, 2.94, 'y', 10), KROM); pencari(K, 0, 1.85, 2.56, .1); });

/* Ciri: kecil, satu mesin, mulut udara kotak di sisi dengan sirip depan di atasnya, sayap delta berpangkal ganda. P 15,2 × L 8,6 × T 4,5 */
jet('jet-delta-ringan-19', ['Jet delta ringan', G45, 'Gripen E', 2019, [8.6, 15.2, 4.5]], {
  cat: { atas: '#8b969b', bawah: '#a2abaf', sirip: '#8b969b', radom: '#6f797f' }, era: 'lebar', panjang: 14.8, geser: .1,
  badan: [[0, .012, .012, .012, 1.9], [.25, .1, .1, .1, 1.9], [1.2, .33, .33, .32, 1.93], [2.6, .47, .5, .5, 1.98], [4.3, .56, .64, .58, 2.02], [6.2, .7, .66, .6, 2.04, 2.3], [9, .76, .6, .6, 2.04, 2.3], [12, .62, .56, .56, 2.04], [13.6, .52, .52, .52, 2.04]],
  radom: 1.45, panel: [2.0, 6.8, 8.3, 9.8, 11.3, 12.6], pitot: [0, 1.9, .03, .6],
  kanopi: { st: [[2.15, .07, 2.44], [2.6, .32, 2.78], [3.3, .41, 3.0], [4.1, .38, 2.98], [5.2, .2, 2.74]], depan: 2.9, buka: 'samping', kursi: [[3.75]] },
  mulut: [{ x: .78, st: [[4.8, .32, .46, .46, 1.98, 6], [6, .38, .48, .5, 1.96, 5], [8.6, .32, .44, .46, 1.98, 3.4], [11, .1, .24, .28, 2.0, 2.4]], miring: [0, 12], geser: .08, tebal: .024, dalam: .8, sekat: [.56, 4.6, .4, 1.98, .8] }],
  kanard: { st: [[.95, 5.1, 2.1, 2.36, .11], [2.4, 6.7, .8, 2.46, .04], [2.58, 6.95, .4, 2.47, .02]], sPoros: 6.5 },
  sayap: { st: [[.7, 6.7, 5.9, 1.95, .28], [1.6, 7.95, 4.55, 1.93, .23], [4.05, 11.1, 1.4, 1.88, .06]], gerakan: [1.7, 3.9, .55, 'elev'], garis: [[1.7, .08, 3.9, .14]], rusuk: [2.75], lampu: 0 },
  sirip: [{ st: [[2.5, 9.4, 4.2, 0, .26], [2.95, 10.5, 3.2, 0, .2], [4.25, 12.75, 1.5, 0, .09], [4.5, 13.15, .9, 0, .04]], kemudi: [2.85, 4.1, .5] }],
  nosel: { s: 13.4, z: 2.04, R: .53, L: 1.15, R2: .42 },
  roda: { depan: [3.6, .22, .13, 2, 1.45], utama: [1.3, 8.8, .33, .2, 1, 1.55], miring: .75 },
  muatan: [['irist', 4.13, { ujung: 1 }], ['meteor', 3.3, { ts: .2 }], ['rbs15', 2.35, { ts: .24 }], ['tangki', 0, { badan: 1, R: .32, L: 4.6, s: 6.8, ts: .14, w: '#a2abaf' }]],
  antena: [[7.0, .2]], lubang_meriam: [[-.4, 1.6, 3.2, .5, .08, 0]],
}, K => pencari(K, 0, 2.0, 2.5, .11));

/* Ciri: mulut udara dagu berbenjol tanpa sekat, sirip depan besar, delta bertekuk, sirip perut miring. P 16,9 × L 9,75 × T 5,43 */
jet('jet-delta-naga-18', ['Jet delta satu mesin', G45, 'J-10C', 2018, [9.75, 16.9, 5.43]], {
  cat: { atas: '#7f8b91', bawah: '#a0aaae', sirip: '#7f8b91', radom: '#6b747a' }, era: 'lebar', panjang: 16.2,
  badan: [[0, .012, .012, .012, 2.2], [.3, .12, .12, .12, 2.2], [1.5, .41, .41, .41, 2.24], [3, .55, .58, .56, 2.3], [5, .64, .74, .62, 2.36], [7.5, .78, .7, .66, 2.36, 2.3], [10.5, .76, .62, .64, 2.34, 2.3], [13.2, .64, .58, .6, 2.32], [15, .56, .56, .56, 2.3]],
  radom: 1.65, panel: [2.35, 7.8, 9.4, 11, 12.6, 14], pitot: [0, 2.2, .03, .55],
  kanopi: { st: [[2.5, .07, 2.82], [3.0, .34, 3.2], [3.75, .44, 3.46], [4.65, .42, 3.46], [5.9, .22, 3.18]], depan: 3.35, kursi: [[4.35]] },
  mulut: [{ st: [[4.1, .56, .2, .5, 1.44, 2.8, 3.4], [5.4, .63, .34, .5, 1.46, 3.2], [7.6, .65, .42, .46, 1.62, 2.8], [10.2, .4, .2, .2, 1.78]], miring: [-14, 0], geser: .14, tebal: .028, dalam: .9, warna: 'bawah', seg: 24 }],
  kanard: { st: [[.62, 4.75, 2.5, 2.66, .12], [2.45, 6.95, .95, 2.62, .04], [2.68, 7.25, .5, 2.61, .02]], sPoros: 6.5 },
  sayap: { st: [[.7, 7.6, 6.7, 2.14, .32], [1.8, 9.1, 5.2, 2.12, .26], [4.6, 12.75, 1.6, 2.02, .07], [4.875, 13.3, .85, 2.01, .03]], gerakan: [1.9, 4.5, .6, 'elev'], garis: [[1.9, .08, 4.6, .13]], rusuk: [3.1] },
  sirip: [{ st: [[2.85, 9.9, 5.2, 0, .3], [3.3, 11.1, 4.1, 0, .24], [5.1, 13.95, 1.7, 0, .1], [5.43, 14.5, 1.0, 0, .05]], kemudi: [3.2, 4.9, .6] }, { id: 'perut', x: .62, warna: 'bawah', st: [[1.2, 13.0, 1.1, .32, .04], [1.9, 12.2, 2.3, 0, .06]] }],
  nosel: { s: 14.8, z: 2.3, R: .57, L: 1.4, R2: .44 },
  roda: { depan: [5.2, .27, .15, 2, 1.1], utama: [1.35, 9.8, .4, .24, 1, 1.75], miring: .8 },
  muatan: [['pl10', 4.1, { ts: .18 }], ['pl15', 3.2, { ts: .22, n: 2 }], ['tangki', 2.15, { R: .33, L: 5, ts: .24, s: 8.0, w: '#a0aaae' }], ['litening', .62, { badan: 1, s: 6.4, z: .82, ts: .1, sisi: 1 }]],
  antena: [[7.6, .24]],
}, (K, J) => { K.add('benjol', bola(.36, .95, .22, 0, 4.35, 1.68), J.B.bawah); pencari(K, .24, 2.35, 2.86); });

/* Ciri: sayap delta tanpa ekor yang tepi depannya bertekuk (pangkal landai, ujung curam), mulut udara di bawah pangkal sayap, mungil. P 13,2 × L 8,2 × T 4,4 */
jet('jet-delta-mungil-15', ['Jet delta mungil', G45, 'HAL Tejas Mk1A', 2015, [8.2, 13.2, 4.4]], {
  cat: { atas: '#869198', bawah: '#9ea8ac', sirip: '#869198', radom: '#5f686e' }, era: 'layar', panjang: 12.8,
  badan: [[0, .012, .012, .012, 1.95], [.25, .1, .1, .1, 1.95], [1.1, .33, .33, .33, 1.97], [2.4, .48, .5, .5, 2.0], [4, .56, .66, .56, 2.04], [6, .7, .62, .58, 2.06, 2.2], [8.5, .7, .56, .58, 2.06, 2.2], [10.8, .56, .52, .54, 2.06], [11.9, .5, .5, .5, 2.06]],
  radom: 1.35, panel: [1.9, 6.2, 7.6, 9, 10.4], pitot: [0, 1.95, .03, .55],
  kanopi: { st: [[2.0, .07, 2.46], [2.45, .32, 2.8], [3.1, .41, 3.04], [3.9, .38, 3.02], [5.0, .2, 2.76]], depan: 2.75, buka: 'samping', kursi: [[3.6]] },
  mulut: [{ x: .7, st: [[4.3, .29, .42, .42, 1.84, 2.4], [5.4, .35, .45, .46, 1.84, 2.4], [7.6, .28, .4, .42, 1.88], [9.6, .06, .16, .18, 1.95]], miring: [0, 14], geser: .08, tebal: .022, dalam: .7, sekat: [.52, 4.1, .35, 1.84, .7] }],
  sayap: { st: [[.45, 4.6, 6.9, 2.42, .24], [1.9, 6.3, 5.2, 2.4, .2], [3.9, 10.2, 1.3, 2.35, .06], [4.1, 10.65, .75, 2.34, .03]], gerakan: [.95, 3.8, .55, 'elev'], garis: [[1.0, .07, 3.9, .13]], rusuk: [2.6] },
  sirip: [{ st: [[2.52, 7.2, 4.3, 0, .26], [2.95, 8.3, 3.3, 0, .2], [4.15, 10.4, 1.6, 0, .09], [4.4, 10.8, .95, 0, .04]], kemudi: [2.9, 4.05, .48] }],
  nosel: { s: 11.7, z: 2.06, R: .51, L: 1.05, R2: .42 },
  roda: { depan: [3.3, .23, .14, 2, 1.5], utama: [1.15, 7.4, .33, .2, 1, 1.5], miring: .6 },
  muatan: [['r73', 3.45, { ts: .18 }], ['astra', 2.7, { ts: .2 }], ['tangki', 1.75, { R: .28, L: 3.8, ts: .22, s: 5.2, w: '#9ea8ac' }], ['gbu12', 0, { badan: 1, s: 5.6, ts: .14 }]],
  antena: [[6.0, .22]],
});

/* ================= jet ringan ================= */
/* Ciri: mulut udara sisi berbenjol tanpa sekat, bilah pangkal sayap panjang, sirip perut dua, satu mesin. P 14,93 × L 9,44 × T 4,77 */
jet('jet-ringan-benjol-07', ['Jet ringan serbaguna', G45, 'JF-17 Thunder', 2007, [9.44, 14.93, 4.77]], {
  cat: { atas: '#7d888d', bawah: '#a3adb1', sirip: '#7d888d', radom: '#69737a' }, kamo: { warna: ['#65717a'], n: [5], r: [1.5], lebar: 4.4, benih: 19 }, era: 'lebar', panjang: 14.4,
  badan: [[0, .012, .012, .012, 1.85], [.25, .1, .1, .1, 1.85], [1.3, .37, .37, .37, 1.88], [2.8, .5, .52, .5, 1.94], [4.5, .58, .64, .56, 2.0], [6.5, .66, .62, .6, 2.02, 2.2], [9.5, .66, .58, .6, 2.02, 2.2], [12, .56, .54, .54, 2.02], [13.3, .5, .5, .5, 2.02]],
  radom: 1.5, panel: [2.1, 6.9, 8.4, 9.9, 11.4, 12.5], pitot: [0, 1.85, .03, .5],
  kanopi: { st: [[2.25, .07, 2.42], [2.7, .32, 2.76], [3.4, .41, 2.98], [4.2, .38, 2.96], [5.3, .2, 2.72]], depan: 3.05, kursi: [[3.9]] },
  mulut: [{ x: .74, st: [[5.1, .31, .42, .42, 1.84, 3], [6.3, .37, .45, .46, 1.84, 3], [8.6, .3, .4, .42, 1.88, 2.5], [10.8, .08, .2, .22, 1.95]], miring: [0, 18], geser: .1, tebal: .024, dalam: .7 }],
  sayap: { st: [[.45, 4.3, 7.3, 2.14, .16], [.9, 5.3, 6.3, 2.14, .2], [1.12, 6.7, 4.9, 2.13, .22], [1.35, 7.35, 4.2, 2.13, .22], [4.46, 10.05, 1.45, 2.06, .06]], gerakan: [1.5, 3.1, .6, 'flaperon'], garis: [[1.5, .12, 4.4, .13]], rusuk: [3.15], lampu: 0 },
  ekor: { st: [[.55, 12.1, 2.1, 1.95, .13], [2.45, 13.45, 1.0, 1.95, .05], [2.65, 13.7, .55, 1.95, .03]], sPoros: 13.3 },
  sirip: [{ st: [[2.5, 9.2, 4.1, 0, .26], [2.95, 10.3, 3.1, 0, .2], [4.55, 12.6, 1.4, 0, .09], [4.77, 12.95, .85, 0, .04]], kemudi: [2.9, 4.4, .5] }, { id: 'perut', x: .45, warna: 'bawah', st: [[1.05, 11.3, .8, .2, .04], [1.6, 10.7, 1.6, 0, .05]] }],
  nosel: { s: 13.1, z: 2.02, R: .51, L: 1.25, R2: .4 },
  roda: { depan: [4.0, .25, .14, 2, 1.45], utama: [1.25, 8.2, .36, .22, 1, 1.5], miring: .65 },
  muatan: [['pl5', 4.55, { ujung: 1 }], ['pl12', 3.6, { ts: .2 }], ['tangki', 2.2, { R: .28, L: 4.2, ts: .22, s: 6.8, w: '#a3adb1' }], ['yj83', 2.95, { ts: .22 }]],
  antena: [[7.0, .22]],
}, (K, J) => benjol(K, J, .6, 5.35, 1.86, .16, .75, .36));

/* Ciri: dua kursi berundak, badan mungil mirip jet ringan besar, mulut udara di bawah bilah pangkal, sirip tinggi. P 13,14 × L 9,45 × T 4,94. T-50i dipakai Indonesia. */
jet('jet-latih-supersonik-05', ['Jet latih supersonik', G45, 'T-50i / FA-50', 2005, [9.45, 13.14, 4.94]], {
  cat: { atas: '#8b8463', bawah: '#a4b3bb', sirip: '#8b8463', radom: '#3b3f43', kilap: [.62, .1], garis: '#55523f' }, kamo: { warna: ['#5f6a4d'], n: [6], r: [1.4], lebar: 4.4, benih: 29 }, era: 'layar', tongkat: 'kanan', panjang: 12.8,
  badan: [[0, .012, .012, .012, 1.85], [.2, .1, .1, .1, 1.85], [1, .33, .33, .33, 1.88], [2.2, .46, .5, .48, 1.95], [4.2, .54, .72, .54, 2.02], [6, .64, .72, .56, 2.06, 2.2], [8.5, .68, .58, .56, 2.06, 2.3], [10.8, .55, .5, .5, 2.04], [11.9, .47, .47, .47, 2.04]],
  radom: 1.15, panel: [1.6, 6.4, 7.8, 9.2, 10.6], pitot: [0, 1.85, .03, .4],
  kanopi: { st: [[1.7, .07, 2.34], [2.15, .32, 2.7], [2.85, .4, 2.98], [3.9, .4, 3.12], [4.9, .33, 3.04], [5.9, .18, 2.8]], depan: 2.45, maks: .5, kursi: [[3.05], [4.4, .17]], bingkai: [3.72] },
  mulut: [{ x: .74, st: [[5.0, .31, .34, .4, 1.72, 2.6], [6.2, .37, .38, .42, 1.72, 2.6], [8.4, .3, .36, .4, 1.8, 2.4], [10.2, .08, .18, .2, 1.92]], miring: [8, 14], geser: .12, tebal: .022, dalam: .7, sekat: [.56, 4.8, .4, 1.74, .6] }],
  sayap: { st: [[.45, 4.1, 6.3, 2.12, .16], [.85, 5.0, 5.4, 2.12, .19], [1.1, 5.9, 4.4, 2.12, .2], [1.35, 6.4, 3.9, 2.11, .2], [4.5, 8.75, 1.4, 2.04, .06]], gerakan: [1.5, 3.3, .55, 'flaperon'], garis: [[1.5, .12, 4.4, .13]], rusuk: [3.35], lampu: 0 },
  ekor: { st: [[.55, 10.5, 2.0, 1.94, .12], [2.35, 11.75, .95, 1.94, .05], [2.55, 12.0, .5, 1.94, .03]], sPoros: 11.7 },
  sirip: [{ st: [[2.52, 8.2, 3.8, 0, .24], [2.95, 9.3, 2.8, 0, .19], [4.7, 11.4, 1.35, 0, .09], [4.94, 11.75, .8, 0, .04]], kemudi: [2.9, 4.5, .48] }],
  nosel: { s: 11.7, z: 2.04, R: .48, L: 1.05, R2: .37 },
  roda: { depan: [3.1, .23, .14, 1, 1.45], utama: [1.25, 7.2, .32, .2, 1, 1.5], miring: .65 },
  muatan: [['aim9', 4.58, { ujung: 1 }], ['maverick', 3.3, { ts: .2 }], ['tangki', 2.2, { R: .26, L: 3.6, ts: .22, s: 6.0, w: '#a4b3bb' }], ['mk82', 0, { badan: 1, s: 6.0, ts: .14 }]],
  antena: [[7.2, .24]],
});

/* ================= keluarga bangau terbaru ================= */
const KANOPI_TANDEM = { st: [[3.4, .08, 3.26], [3.9, .35, 3.64], [4.7, .44, 3.92], [6.0, .45, 4.02], [7.2, .4, 3.92], [8.4, .22, 3.6]], depan: 4.35, kursi: [[5.1], [6.7, .08]], bingkai: [5.9], maks: .45 };
/* Ciri: dua kursi, sirip depan, pipa buang bisa menekuk, rudal jelajah supersonik di perut. P 21,94 × L 14,7 × T 6,36. Saudara dekatnya dipakai Indonesia (Su-30MK2). */
flanker(jet, 'jet-bangau-tandem-02', ['Jet tempur berat dua awak bersirip depan', G45, 'Su-30MKI', 2002, [14.7, 21.94, 6.36]], {
  cat: { atas: '#7f8c94', bawah: '#a3afb6', sirip: '#7f8c94', radom: '#6b747b' }, kamo: null, era: 'layar', kanopi: KANOPI_TANDEM, kanard: 1, zs: 6.36, xp: .24, roda: { depan: [6.3, .31, .15, 2, 2.1] },
  muatan: [['brahmos', 0, { badan: 1, s: 7.6, z: 1.72, ts: .3 }], ['r77', 3.4, { ts: .26 }], ['r77', 4.4, { ts: .24 }], ['r73', 5.5, { ts: .22 }], ['r73', 6.98, { ujung: 1 }]],
});
/* Ciri: sirip depan, sengat ekor pendek, sayap lipat, kait pendarat, roda depan ganda untuk dek kapal. P 21,19 × L 14,7 × T 5,93 */
flanker(jet, 'jet-bangau-laut-98', ['Jet tempur berat kapal induk', G45, 'Su-33', 1998, [14.7, 21.19, 5.93]], {
  cat: { atas: '#7f9db0', bawah: '#a9bac3' }, kamo: { warna: ['#54758c', '#8f9f9a'], n: [6, 4], r: [2, 1.8], lebar: 6.6, benih: 83 }, kanard: 1, perut: 0, panjang: 20.5, sengat: [[17.8, .42, .32, .32, 2.68], [20, .3, .28, .28, 2.7]], roda: { depan: [6.3, .32, .16, 2, 2.1] },
  sayap: { rusuk: [3.9], garis: [[2.3, .77, 3.8, .76], [4.1, .76, 6.4, .74], [3.98, .03, 4.0, .97]] },
}, (K, J) => K.add('kait_ekor', pipa([[0, 17.2, 2.32], [0, 20.4, 2.3], [0, 20.65, 2.16]], .05), J.B.kaki));
/* Ciri: hidung pipih seperti paruh bebek, kokpit lebar dua awak berdampingan, sirip depan, sengat tebal, roda utama berderet dua. P 23,34 × L 14,7 × T 6,09 */
flanker(jet, 'jet-bebek-14', ['Pengebom tempur hidung bebek', G45, 'Su-34', 2014, [14.7, 23.34, 6.09]], {
  cat: { atas: '#5f7f8c', bawah: '#a3b6be', sirip: '#5f7f8c', radom: '#d3d6d2' }, kamo: { warna: ['#41606e', '#6f8c7c'], n: [6, 4], r: [2.1, 1.9], lebar: 6.6, benih: 87 }, era: 'layar', kanard: 1, pencari: 0, perut: 0, zs: 6.09, panjang: 22.7,
  hidung: [[0, .3, .035, .035, 2.42], [.35, .6, .15, .14, 2.44], [1.6, .88, .42, .4, 2.52], [3.4, 1.02, .72, .68, 2.64]], tengah: [[5.4, 1.06, .96, .78, 2.74], [7.4, 1.02, .98, .56, 2.84, 2.2]], sengat: [[18, .46, .36, .34, 2.7], [21, .36, .33, .32, 2.74]], pitot: [0, 2.42, .05, .45],
  kanopi: { st: [[3.1, .4, 3.26], [3.8, .7, 3.62], [4.7, .82, 3.88], [5.7, .76, 3.92], [6.8, .5, 3.78]], depan: 4.5, buka: 'belakang', maks: .4, kursi: [[5.35, 0, -.4], [5.35, 0, .4]], jeruji: [Math.PI / 2 - .01, 1.0], bingkai: [5.9] },
  roda: { depan: [5.6, .34, .2, 2, 2.0], utama: [2.15, 12.0, .48, .32, 1, 2.2, 1.1], pintud: 1.4 },
  muatan: [['kh31', 0, { badan: 1, s: 8.8, z: 1.9, ts: .3 }], ['kab500', 1.16, { badan: 1, s: 12.4, ts: .14 }], ['kh29', 3.4, { ts: .28 }], ['fab500', 4.4, { ts: .26 }], ['r77', 5.5, { ts: .22 }], ['khibiny', 6.98, { ujung: 1 }]],
});
/* Ciri: satu kursi tanpa sirip depan, sirip tegak lebih rendah berujung potong, tabung pengacau di ujung sayap, warna gelap. P 21,9 × L 15,3 (dengan tabung) × T 5,9 */
flanker(jet, 'jet-bangau-14', ['Jet tempur berat versi terbaru', G45, 'Su-35S', 2014, [14.75, 21.9, 5.9]], {
  cat: { atas: '#59656f', bawah: '#93a3ad', sirip: '#59656f', radom: '#cfd2ce' }, kamo: { warna: ['#434d57'], n: [6], r: [2.1], lebar: 6.6, benih: 89 }, era: 'lebar', zs: 5.9, xp: .24, perut: 0, roda: { depan: [6.3, .31, .15, 2, 2.1] },
  muatan: [['r37', 0, { badan: 1, s: 8.4, z: 2.0, ts: .36 }], ['kh31', 1.16, { badan: 1, s: 12.2, ts: .16 }], ['r77', 3.4, { ts: .26 }], ['r77', 4.4, { ts: .24 }], ['r73', 5.5, { ts: .22 }], ['khibiny', 6.98, { ujung: 1 }]],
});
/* Ciri: badan bangau dua kursi abu-abu polos, pencari panas digeser ke kanan, hidung radar abu, rudal jarak sangat jauh dan antikapal. P 21,94 × L 14,7 × T 6,36 */
flanker(jet, 'jet-bangau-serang-15', ['Jet tempur serang berat dua awak', G45, 'J-16 (J-11B satu badan)', 2015, [14.7, 21.94, 6.36]], {
  cat: { atas: '#7d878c', bawah: '#97a1a6', sirip: '#7d878c', radom: '#666f75' }, kamo: null, era: 'lebar', kanopi: KANOPI_TANDEM, zs: 6.36, xp: .24, pitot: null, roda: { depan: [6.3, .31, .15, 2, 2.1] },
  muatan: [['pl15', 0, { badan: 1, s: 8.4, z: 2.0, ts: .4 }], ['pl15', 0, { badan: 1, s: 13.0, z: 2.0, ts: .4 }], ['yj83', 3.4, { ts: .28 }], ['pl15', 4.5, { ts: .24 }], ['pl10', 5.5, { ts: .22 }], ['pl10', 6.98, { ujung: 1 }]],
});
/* Ciri: turunan jet dua sirip dengan dua kursi, punggung lebih gemuk, sayap lebih lebar, delapan gantungan. P 17,32 × L 11,99 × T 4,73 */
fulkrum(jet, 'jet-dua-sirip-19', ['Jet tempur garis depan terbaru', G45, 'MiG-35', 2019, [11.99, 17.32, 4.73]], {
  cat: { atas: '#7c888f', bawah: '#a5b0b5', sirip: '#7c888f', radom: '#677077' }, kamo: { warna: ['#5e6a72'], n: [6], r: [1.7], lebar: 5.4, benih: 73 }, era: 'lebar',
  kanopi: { st: [[2.6, .06, 2.64], [3.1, .32, 3.02], [3.8, .4, 3.28], [4.8, .4, 3.36], [5.8, .34, 3.26], [6.8, .2, 3.02]], depan: 3.45, kursi: [[4.15], [5.3, .1]], bingkai: [4.72], maks: .5 },
  sayap: { st: [[.45, 4.2, 10.4, 2.34, .3], [.75, 5.0, 9.5, 2.34, .32], [1.1, 6.3, 8.0, 2.33, .34], [1.55, 7.7, 5.4, 2.32, .3], [1.75, 8.1, 4.95, 2.32, .28], [5.7, 11.6, 1.7, 2.18, .07], [5.995, 12.0, 1.0, 2.17, .04]] },
  lain: [{ id: 'punuk', st: [[6.2, .2, .2, .2, 2.72], [7.6, .34, .26, .2, 2.68, 2.4], [10, .3, .2, .2, 2.6, 2.4], [12.5, .1, .1, .2, 2.46]], seg: 14 }],
  muatan: [['r77', 2.45, { ts: .24 }], ['kh31', 3.25, { ts: .22 }], ['r77', 4.1, { ts: .2 }], ['r73', 4.95, { ts: .18 }], ['tangki', 0, { R: .33, L: 5, s: 6.6, ts: .12, w: '#a5b0b5' }]],
});

/* ================= jet siluman ================= */
const SIL = { atas: '#727b80', bawah: '#7d868b', sirip: '#727b80', radom: '#666f74', tepi: '#8b9398', kilap: [.5, .22], bingkai: '#646c71' };
const siluman = (kunci, info, S, ciri) => jet(kunci, info, { era: 'lebar', tongkat: 'kanan', halus: 26, sudut: 3, n: 3, belah: 0, meriam: [], cat: { ...SIL, ...(S.warnai || {}) }, ...S }, ciri);
/** mulut udara siluman lengkap; st = daftar mp(…) */
const mulutS = (st, o = {}) => ({ penuh: true, sudut: 3, st, miring: [-14, 22], geser: .3, tebal: .03, dalam: 1.0, n: 1, dua: 1, ...o });

/* Ciri: belum sepenuhnya siluman: badan bersegi, dua mesin, rudal setengah tertanam di perut, gantungan luar. P 16,9 × L 11,2 × T 4,7. Indonesia ikut dalam programnya. */
siluman('jet-elang-muda-26', ['Jet tempur semi-siluman', G45, 'KF-21 Boramae', 2026, [11.2, 16.9, 4.7]], {
  panjang: 16.4,
  badan: [lancip(0, 1.95), bd(.3, .2, 1.95, .13, .14), bd(1.3, .46, 1.98, .3, .34), bd(2.7, .62, 2.03, .4, .48), bd(4.2, .78, 2.08, .52, .64), bd(6, 1.02, 2.12, .68, .8), bd(8.5, 1.5, 2.12, .72, .86), bd(11.5, 1.46, 2.1, .6, .8), bd(14, 1.12, 2.08, .42, .56), bd(15.2, .85, 2.06, .28, .32)],
  radom: 1.45, panel: [2.1, 7.4, 9, 10.8, 12.6], pitot: [0, 1.95, .03, .35],
  kanopi: { st: [[2.55, .07, 2.4], [3.05, .35, 2.8], [3.85, .45, 3.06], [4.8, .43, 3.1], [6.1, .26, 2.86]], depan: 3.45, kursi: [[4.5]] },
  mulut: [mulutS([mp(5.3, .68, 1.38, 2.42, 2.1, 1.36), mp(6.8, .6, 1.46, 2.5, 2.1, 1.28), mp(8.4, .5, 1.52, 2.48, 2.1, 1.24)])],
  sayap: { st: [[1.25, 7.1, 6.0, 2.13, .28], [5.3, 10.85, 1.9, 2.06, .07], [5.6, 11.4, 1.0, 2.05, .03]], gerakan: [1.8, 4.7, .62, 'flaperon'], garis: [], rusuk: [3.4] },
  ekor: { st: [[1.3, 13.0, 2.7, 2.0, .15], [3.2, 14.85, 1.45, 1.96, .05], [3.42, 15.15, .85, 1.95, .03]], sPoros: 14.6 },
  sirip: [{ x: 1.15, st: [[2.28, 11.5, 3.3, 0, .17], [4.5, 13.5, 1.5, .78, .06], [4.7, 13.8, .95, .85, .03]], kemudi: [2.62, 4.2, .58] }],
  nosel: { x: .5, s: 14.9, z: 2.03, R: .47, L: 1.35, R2: .37 },
  roda: { depan: [4.6, .26, .16, 1, 1.55], utama: [1.35, 9.4, .4, .26, 1, 1.75] },
  muatan: [['meteor', .62, { badan: 1, s: 7.6, z: 1.12, tiang: 0 }], ['irist', 4.7, { ts: .2 }], ['tangki', 3.2, { R: .33, L: 4.6, ts: .24, s: 7.6, w: '#7d868b' }]],
}, (K, J) => { pencari(K, 0, 2.35, 2.42, .11); benjol(K, J, .74, 5.6, 2.0, .16, .7, .4); });

/* Ciri: badan intan lebar, mulut udara jajar genjang di sisi, pipa buang kotak pipih, dua sirip besar miring, kanopi emas utuh. P 18,92 × L 13,56 × T 5,08 */
siluman('jet-siluman-elang-05', ['Jet siluman unggul udara', G5, 'F-22A Raptor', 2005, [13.56, 18.92, 5.08]], {
  panjang: 18.6,
  badan: [lancip(0, 2.1), bd(.4, .27, 2.1, .16, .17), bd(1.8, .56, 2.14, .36, .4), bd(3.6, .77, 2.2, .5, .6), bd(5.4, .98, 2.24, .66, .74), bd(7.6, 1.75, 2.26, .76, .88, { a: .24, b: .72 }), bd(11, 1.9, 2.24, .72, .86, { a: .22, b: .72 }), bd(14.5, 1.6, 2.2, .52, .65, { a: .26, b: .74 }), bd(16.6, 1.2, 2.2, .3, .32)],
  radom: 1.9, panel: [2.7, 8.6, 10.6, 12.6, 14.6],
  kanopi: { st: [[3.0, .08, 2.62], [3.6, .37, 3.02], [4.4, .48, 3.34], [5.4, .47, 3.44], [6.6, .32, 3.2], [7.4, .2, 3.02]], depan: 3.0, kaca: '#c9a96a', kursi: [[5.05]], maks: .7 },
  mulut: [mulutS([mp(5.7, .94, 1.78, 2.6, 2.26, 1.46), mp(7.4, .85, 1.88, 2.66, 2.26, 1.38), mp(9.2, .7, 1.92, 2.6, 2.25, 1.36)], { miring: [-16, 26], geser: .36 })],
  sayap: { st: [[1.5, 7.5, 7.5, 2.27, .34], [6.3, 11.85, 2.1, 2.2, .09], [6.78, 12.65, .8, 2.19, .03]], tepi: .2, gerakan: [2.2, 5.6, .7, 'flaperon'], garis: [], rusuk: [4.0] },
  ekor: { st: [[1.55, 14.1, 3.6, 2.16, .18], [4.05, 16.3, 1.9, 2.12, .06], [4.35, 16.8, 1.05, 2.11, .03]], tepi: .15, sPoros: 16.2 },
  sirip: [{ x: 1.62, st: [[2.46, 12.0, 4.4, 0, .22], [4.7, 14.25, 2.2, 1.08, .08], [5.08, 14.9, 1.2, 1.24, .04]], kemudi: [2.85, 4.4, .75] }],
  nosel: { x: .6, s: 16.3, z: 2.18, R: .5, L: 1.7, kotak: [1.02, .66, .3] },
  roda: { depan: [5.0, .3, .22, 1, 1.75], utama: [1.65, 10.9, .47, .3, 1, 1.85] },
});

/* Ciri tambahan F-35B: pintu kipas angkat terbuka di belakang kokpit, kipas berbilah, pipa buang menekuk ke bawah. P 15,6 × L 10,67 × T 4,38 */
siluman35('jet-siluman-tegak-15', ['Jet siluman lepas landas tegak', G5, 'F-35B', 2015, [10.67, 15.61, 4.38]], { nosel: [] }, (K, J) => {
  // rumah kipas angkat; r_kipas berputar, r_pintukipas menutup
  K.add('kipas_rumah', `cyl(r=.6,h=.5,seg=30) | move(0,6.75,2.68) | cut(cyl(r=.53,h=.4,seg=30) | move(0,6.75,2.85))`, J.B.atas);
  K.add('kipas_dasar', silinder(.53, .02, 0, 6.75, 2.67, 'z', 28), HITAM);
  const bil = Array.from({ length: 14 }, (_, i) => `box(.46,.09,.015) | rot(25,0,0) | move(.29,0,0) | rot(0,0,${f(i * 360 / 14)})`);
  K.add('r_kipas_bilah', `${bil[0]}${bil.slice(1).map(b => ` | add(${b})`).join('')} | add(cyl(r=.12,h=.1,seg=16)) | move(0,6.75,2.79)`, CAT('#8d9294', .4, .5));
  J.poros.kipas = [0, 6.75, 2.79]; J.gerak.kipas = ['y', 'putar'];
  K.add('r_pintukipas_daun', `box(1.16,1.3,.05,bevel=.02) | move(0,-.65,0) | rot(-68,0,0) | move(0,7.4,2.95)`, J.B.atas);
  K.add('r_pintukipas_rangka', `box(.9,.06,.05) | move(0,-.4,-.05) | add(box(.9,.06,.05) | move(0,-.95,-.05)) | add(box(.06,1.1,.05) | move(0,-.65,-.05)) | rot(-68,0,0) | move(0,7.4,2.95)`, J.B.garis);
  J.poros.pintukipas = [0, 7.4, 2.95]; J.gerak.pintukipas = ['x', 0, 1.15];
  // pintu isap tambahan di punggung, terbuka ke samping
  K.add('isap_lubang', kotak(.62, .95, .03, 0, 8.15, 2.93), HITAM);
  DUA.forEach(([s, n]) => K.add('isap_pintu' + n, kotak(.03, .95, .36, s * .38, 8.15, 3.08, .01, [0, s * 18, 0]), J.B.atas));
  // pipa buang tiga ruas yang menekuk 80° ke bawah: r_tekuk 0 (ke bawah) .. 1,4 rad (lurus ke belakang)
  K.add('leher_nosel', bubutY([[.45, .2], [.62, .2], [.6, -.25], [.45, -.25]], 0, 14.05, 2.02, 28), J.B.logam);
  K.add('r_tekuk_sendi', bola(.57, .57, .57, 0, 14.3, 2.02, 22), J.B.logam);
  K.add('r_tekuk_pipa', `${bubutY([[.44, .1], [.57, .1], [.54, -.55], [.47, -.95], [.42, -.95], [.42, -.2]], 0, 0, 0, 26)} | rot(-80,0,0) | move(0,14.3,2.02)`, CAT('#4d4a46', .45, .55));
  K.add('r_tekuk_lubang', `cyl(r=.43,h=.03,seg=24) | rot(90,0,0) | move(0,.7,0) | rot(-80,0,0) | move(0,14.3,2.02)`, HITAM);
  J.poros.tekuk = [0, 14.3, 2.02]; J.gerak.tekuk = ['x', 0, 1.4];
});

/* Ciri: badan sangat pipih lebar, dua mesin terpisah jauh, bilah depan sayap bisa bergerak, dua sirip kecil utuh, sengat ekor, kamuflase bertepi. P 20,1 × L 14,1 × T 4,6 */
siluman('jet-siluman-pipih-20', ['Jet siluman badan pipih', G5, 'Su-57', 2020, [14.1, 20.1, 4.6]], {
  warnai: { atas: '#5f6c77', bawah: '#93a5b0', sirip: '#5f6c77', radom: '#59656f', tepi: '#77848e' }, kamo: { jenis: 'pecah', warna: ['#46515b'], n: [7], r: [1.7], lebar: 6.6, benih: 57 }, panjang: 19.8,
  badan: [lancip(0, 2.2), bd(.4, .27, 2.2, .16, .17), bd(1.9, .56, 2.24, .36, .38), bd(3.8, .77, 2.3, .52, .56), bd(5.8, 1.05, 2.36, .66, .58), bd(8, 1.9, 2.36, .7, .4, { a: .2, b: .5, d: .7 }), bd(12, 2.1, 2.34, .58, .36, { a: .2, b: .56 }), bd(15.5, 1.8, 2.32, .4, .28, { a: .2, b: .6 }), bd(18, .7, 2.32, .2, .18), bd(19.6, .22, 2.32, .08, .07)],
  radom: 2.0, panel: [2.9, 9, 11, 13, 15.6], pitot: [0, 2.2, .035, .45],
  kanopi: { st: [[3.4, .07, 2.74], [3.95, .35, 3.14], [4.75, .45, 3.42], [5.7, .42, 3.42], [7.0, .24, 3.12]], depan: 4.4, buka: 'geser', kaca: '#b9ab86', kursi: [[5.35]] },
  mulut: [mulutS([mp(7.0, .72, 1.78, 2.3, 1.98, 1.4), mp(9, .7, 1.84, 2.32, 1.98, 1.36), mp(12.4, .68, 1.84, 2.3, 2.0, 1.4), mp(16, .66, 1.78, 2.42, 2.05, 1.5)], { miring: [-16, 16], geser: .3 })],
  sayap: { st: [[.95, 5.5, 9.8, 2.36, .2], [1.9, 7.5, 7.9, 2.34, .34], [6.6, 13.9, 2.0, 2.26, .08], [7.05, 14.65, .9, 2.25, .03]], tepi: .2, gerakan: [2.3, 5.9, .75, 'flaperon'], garis: [[1.0, .16, 1.9, .2]], rusuk: [4.2] },
  ekor: { st: [[1.8, 14.7, 3.5, 2.3, .18], [4.85, 17.5, 1.6, 2.26, .06], [5.2, 18.0, .8, 2.25, .03]], tepi: .15, sPoros: 16.6 },
  sirip: [{ x: 1.75, utuh: 1, st: [[2.55, 14.0, 3.0, 0, .18], [4.3, 15.85, 1.6, .8, .06], [4.6, 16.25, .95, .94, .03]] }],
  nosel: { x: 1.22, s: 15.8, z: 1.96, R: .56, L: 1.7, R2: .44, gerigi: .15 },
  roda: { depan: [5.2, .32, .16, 2, 1.8], utama: [1.95, 10.8, .52, .32, 1, 1.9] },
}, K => { pencari(K, .2, 3.2, 2.84); });

/* Ciri: satu mesin, mulut udara lebar bersudut melingkari dagu, dua sirip V besar tanpa ekor datar. P 17,5 × L 11,9 × T 4,95. Baru purwarupa pameran. */
siluman('jet-siluman-dagu-21', ['Purwarupa jet siluman ringan', G5, 'Su-75 Checkmate', 2021, [11.9, 17.5, 4.95]], {
  warnai: { atas: '#59656e', bawah: '#75838d', sirip: '#59656e', radom: '#525d66' }, panjang: 17.2,
  badan: [lancip(0, 2.25), bd(.4, .27, 2.25, .16, .17), bd(1.8, .55, 2.28, .35, .38), bd(3.6, .76, 2.32, .5, .5), bd(5.6, .98, 2.34, .68, .6), bd(8.2, 1.35, 2.32, .72, .8), bd(11.4, 1.3, 2.3, .62, .8), bd(14, .98, 2.28, .46, .64), bd(15.8, .7, 2.26, .42, .5)],
  radom: 1.8, panel: [2.6, 7.4, 9.2, 11, 12.8], pitot: [0, 2.25, .03, .35],
  kanopi: { st: [[3.1, .07, 2.7], [3.6, .35, 3.08], [4.4, .45, 3.36], [5.3, .42, 3.38], [6.6, .24, 3.1]], depan: 4.0, kursi: [[5.0]], kaca: '#b9ab86' },
  mulut: [{ st: [[4.4, .95, .2, .5, 1.78, 2.2, 3.4], [6, 1.0, .3, .56, 1.78, 2.4, 3.4], [8.4, .9, .3, .4, 1.84, 2.6]], miring: [-20, 0], geser: .3, tebal: .03, dalam: 1.0, warna: 'bawah', seg: 26 }],
  sayap: { st: [[1.1, 6.6, 7.9, 2.28, .28], [5.55, 12.4, 1.9, 2.2, .07], [5.95, 13.05, .9, 2.19, .03]], gerakan: [1.7, 4.9, .7, 'flaperon'], garis: [], rusuk: [3.5] },
  sirip: [{ x: 1.0, utuh: 1, st: [[2.45, 12.6, 3.7, 0, .22], [4.6, 15.1, 1.9, 1.7, .07], [4.95, 15.55, 1.1, 1.95, .03]] }],
  nosel: { s: 15.55, z: 2.26, R: .62, L: 1.45, R2: .5, gerigi: .18 },
  roda: { depan: [5.4, .29, .2, 1, 1.2], utama: [1.35, 10.0, .44, .28, 1, 1.75] },
}, (K, J) => { K.add('sekat_dagu', bola(.4, 1.1, .28, 0, 4.7, 1.86), J.B.bawah); pencari(K, 0, 2.9, 2.8, .11); });

/* Ciri: panjang seperti anak panah, sirip depan besar menekuk naik, sayap delta jauh di belakang, dua sirip utuh dan dua sirip perut, kanopi emas utuh. P 21,2 × L 13,01 × T 4,69 */
siluman('jet-siluman-naga-17', ['Jet siluman berkanard', G5, 'J-20', 2017, [13.01, 21.2, 4.69]], {
  warnai: { atas: '#656f74', bawah: '#79838a', sirip: '#656f74', radom: '#5b6469' }, panjang: 20.9,
  badan: [lancip(0, 2.1), bd(.4, .27, 2.1, .16, .17), bd(2, .56, 2.14, .37, .4), bd(4, .79, 2.18, .53, .58), bd(6.2, 1.02, 2.2, .7, .66), bd(8.6, 1.58, 2.2, .72, .84, { a: .24, b: .7 }), bd(12.4, 1.66, 2.18, .62, .84, { a: .24, b: .7 }), bd(16.4, 1.46, 2.15, .48, .7, { a: .26, b: .74 }), bd(19.4, 1.12, 2.12, .3, .4)],
  radom: 2.1, panel: [3.0, 9.6, 11.8, 14, 16.4], pitot: [0, 2.1, .03, .3],
  kanopi: { st: [[3.5, .08, 2.62], [4.1, .37, 3.02], [4.95, .48, 3.32], [5.9, .46, 3.38], [7.3, .26, 3.06]], depan: 3.5, kaca: '#c9a96a', buka: 'depan', maks: .7, kursi: [[5.5]] },
  mulut: [mulutS([mp(6.2, .82, 1.6, 2.52, 2.2, 1.42), mp(7.8, .74, 1.66, 2.6, 2.2, 1.36), mp(9.6, .6, 1.68, 2.56, 2.19, 1.34)])],
  kanard: { st: [[1.52, 7.1, 2.7, 2.42, .14], [3.35, 9.15, 1.4, 2.62, .05], [3.62, 9.55, .75, 2.65, .02]], sPoros: 8.7, tepi: .14 },
  sayap: { st: [[1.45, 9.7, 8.4, 2.14, .34], [6.05, 15.2, 2.2, 2.06, .08], [6.505, 16.0, .9, 2.05, .03]], tepi: .2, gerakan: [2.0, 5.5, .75, 'elev'], garis: [], rusuk: [3.9] },
  sirip: [{ x: 1.42, utuh: 1, st: [[2.44, 16.0, 3.2, 0, .18], [4.4, 18.1, 1.7, .72, .06], [4.69, 18.5, 1.0, .82, .03]] }, { id: 'perut', x: 1.5, warna: 'bawah', st: [[.98, 17.6, 1.1, .36, .04], [1.75, 16.9, 2.4, 0, .06]] }],
  nosel: { x: .6, s: 19.1, z: 2.12, R: .52, L: 1.6, R2: .41, gerigi: .14 },
  roda: { depan: [5.4, .31, .16, 2, 1.7], utama: [1.7, 12.6, .5, .3, 1, 1.8] },
}, (K, J) => { benjol(K, J, .86, 6.5, 2.05, .2, .85, .42); K.add('bidik_perut', bola(.16, .28, .12, 0, 2.6, 1.72, 12), M('glass', hex('#3a3428'), .15, .3)); });

/* Ciri: mirip jet siluman ramping bermesin dua, roda depan ganda untuk dek kapal, dua sirip pendek miring, ekor datar menonjol. P 17,3 × L 11,5 × T 4,8 */
siluman('jet-siluman-laut-25', ['Jet siluman kapal induk', G5, 'J-35', 2025, [11.5, 17.3, 4.8]], {
  warnai: { atas: '#7b8589', bawah: '#878f94', sirip: '#7b8589', radom: '#6d767b' }, panjang: 17.0,
  badan: [lancip(0, 2.05), bd(.3, .22, 2.05, .13, .15), bd(1.3, .46, 2.07, .3, .34), bd(2.8, .64, 2.1, .4, .5), bd(4.4, .82, 2.12, .54, .64), bd(6.1, 1.06, 2.14, .7, .78), bd(8.6, 1.5, 2.14, .74, .86), bd(11.8, 1.48, 2.12, .6, .8), bd(14.4, 1.14, 2.08, .42, .58), bd(15.7, .88, 2.06, .28, .32)],
  radom: 1.5, panel: [2.2, 7.6, 9.4, 11.2, 13],
  kanopi: { st: [[2.6, .07, 2.44], [3.15, .36, 2.84], [3.95, .46, 3.12], [4.9, .44, 3.16], [6.3, .26, 2.9]], depan: 2.6, kaca: '#b9ab86', buka: 'depan', maks: .7, kursi: [[4.55]] },
  mulut: [mulutS([mp(5.3, .7, 1.4, 2.44, 2.13, 1.4), mp(6.8, .62, 1.48, 2.52, 2.13, 1.3), mp(8.5, .5, 1.54, 2.5, 2.12, 1.26)])],
  sayap: { st: [[1.25, 7.3, 6.2, 2.15, .28], [5.4, 11.0, 2.1, 2.07, .07], [5.75, 11.6, 1.1, 2.06, .03]], gerakan: [1.8, 4.8, .65, 'flaperon'], garis: [], rusuk: [3.7] },
  ekor: { st: [[1.25, 13.6, 2.9, 2.02, .15], [3.4, 15.35, 1.6, 1.98, .05], [3.65, 15.75, .9, 1.97, .03]], tepi: .13, sPoros: 15.2 },
  sirip: [{ x: 1.15, st: [[2.34, 11.9, 3.3, 0, .18], [4.6, 13.9, 1.6, .82, .06], [4.8, 14.25, 1.0, .9, .03]], kemudi: [2.66, 4.3, .6] }],
  nosel: { x: .5, s: 15.4, z: 2.05, R: .47, L: 1.35, R2: .37, gerigi: .14 },
  roda: { depan: [4.4, .27, .15, 2, 1.6], utama: [1.4, 9.8, .42, .28, 1, 1.75] },
}, (K, J) => { benjol(K, J, .74, 5.6, 2.0, .17, .75, .42); K.add('bidik_perut', bola(.15, .26, .12, 0, 2.3, 1.6, 12), M('glass', hex('#3a3428'), .15, .3)); });

/* Ciri: jet siluman terbesar kelasnya: badan lebar, sayap intan, dua sirip besar miring, dua pipa bulat. P 21 × L 14 × T 6. Masih purwarupa terbang. */
siluman('jet-siluman-raja-24', ['Purwarupa jet siluman besar', G5, 'TAI KAAN', 2024, [14, 21, 6]], {
  warnai: { atas: '#6b757b', bawah: '#7d878c', sirip: '#6b757b', radom: '#5b6469' }, panjang: 20.6,
  badan: [lancip(0, 2.4), bd(.4, .28, 2.4, .17, .18), bd(2, .6, 2.45, .4, .43), bd(4, .83, 2.5, .55, .62), bd(6, 1.1, 2.54, .74, .8), bd(8.6, 1.85, 2.56, .8, .95, { a: .24, b: .7 }), bd(12.6, 2.0, 2.54, .74, .95, { a: .22, b: .7 }), bd(16.4, 1.7, 2.5, .52, .74, { a: .26, b: .74 }), bd(18.8, 1.28, 2.46, .3, .4)],
  radom: 2.1, panel: [3.0, 9.8, 12, 14.2, 16.4], pitot: [0, 2.4, .035, .55],
  kanopi: { st: [[3.4, .08, 2.98], [4.0, .37, 3.38], [4.9, .48, 3.7], [5.9, .46, 3.76], [7.3, .28, 3.44]], depan: 4.5, kursi: [[5.5]], kaca: '#b9ab86' },
  mulut: [mulutS([mp(6.3, 1.02, 1.88, 2.94, 2.56, 1.68), mp(8, .92, 1.98, 3.0, 2.56, 1.6), mp(10, .75, 2.02, 2.94, 2.55, 1.58)], { miring: [-16, 24], geser: .36 })],
  sayap: { st: [[1.65, 8.6, 8.2, 2.56, .36], [6.5, 13.3, 2.3, 2.48, .09], [7.0, 14.15, .95, 2.47, .03]], tepi: .2, gerakan: [2.4, 5.8, .75, 'flaperon'], garis: [], rusuk: [4.4] },
  ekor: { st: [[1.65, 15.8, 3.9, 2.44, .19], [4.4, 18.2, 2.0, 2.4, .06], [4.75, 18.75, 1.1, 2.39, .03]], tepi: .15, sPoros: 18.0 },
  sirip: [{ x: 1.7, st: [[2.82, 13.6, 4.7, 0, .23], [5.6, 16.2, 2.3, 1.35, .08], [6.0, 16.85, 1.3, 1.52, .04]], kemudi: [3.25, 5.2, .8] }],
  nosel: { x: .64, s: 18.5, z: 2.45, R: .55, L: 1.6, R2: .43 },
  roda: { depan: [5.8, .32, .17, 2, 2.0], utama: [1.85, 12.0, .5, .32, 1, 2.1] },
}, (K, J) => { pencari(K, 0, 3.2, 2.98, .13); benjol(K, J, 1.06, 6.7, 2.42, .2, .8, .46); });

/* Ciri: tanpa ekor sama sekali, badan dan sayap delta bertekuk menyatu, tiga mesin, mulut udara ketiga di punggung, kokpit lebar berdampingan, roda utama berderet. Ukuran perkiraan dari foto: P ±22,5 × L ±19,2 */
siluman('jet-tanpa-ekor-24', ['Purwarupa jet tanpa ekor tiga mesin', G5, 'J-36 (ukuran perkiraan foto)', 2024, [19.2, 22.4, 4.0]], {
  warnai: { atas: '#5f686d', bawah: '#727b80', radom: '#555e63', tepi: '#7a8388' }, panjang: 21.6, geser: .2,
  badan: [lancip(0, 2.25), bd(.5, .4, 2.25, .18, .17), bd(2.4, .98, 2.3, .46, .42), bd(5, 1.5, 2.35, .84, .6), bd(8, 2.15, 2.36, 1.0, .78, { a: .26, b: .56 }), bd(12, 2.45, 2.36, .95, .84, { a: .26, b: .58 }), bd(16, 2.45, 2.34, .76, .74, { a: .28, b: .62 }), bd(19.6, 2.2, 2.32, .42, .4, { a: .4, b: .74 }), bd(20.9, 2.0, 2.31, .2, .2, { a: .5, b: .8 })],
  radom: 2.3, panel: [3.2, 9.6, 12.4, 15.2, 18], pitot: [0, 2.25, .035, .8],
  kanopi: { st: [[2.7, .34, 2.84], [3.4, .64, 3.18], [4.4, .78, 3.5], [5.6, .72, 3.54], [7.2, .42, 3.36]], depan: 3.9, buka: 'belakang', maks: .4, kursi: [[4.95, 0, -.38], [4.95, 0, .38]], jeruji: [Math.PI / 2 - .01], kaca: '#b9ab86' },
  mulut: [mulutS([mp(6.6, 1.0, 2.05, 2.2, 1.9, 1.42), mp(8.6, .95, 2.15, 2.24, 1.9, 1.38), mp(11, .8, 2.15, 2.2, 1.92, 1.4)], { miring: [-16, 18], geser: .3 }),
    { id: 'mulutpunggung', st: [[8.4, .55, .36, .3, 3.36, 2.3], [9.8, .66, .4, .4, 3.34, 2.4], [13, .6, .26, .4, 3.2, 2.4], [16.6, .25, .08, .3, 2.98]], miring: [12, 0], geser: .2, tebal: .03, dalam: .8, seg: 22 }],
  sayap: { st: [[1.3, 4.4, 16.0, 2.36, .3], [2.3, 6.8, 13.5, 2.35, .5], [4.6, 11.6, 8.4, 2.33, .4], [9.0, 17.5, 2.0, 2.28, .1], [9.6, 18.5, .8, 2.27, .04]], tepi: .24, tepiDari: 1.6, gerakan: [2.8, 8.6, .85, 'elev'], garis: [], rusuk: [4.6, 6.6] },
  nosel: [{ id: 'nosel_tengah', x: 0, s: 20.5, z: 2.36, R: .46, L: 1.1, R2: .4, gerigi: .14 }, { x: 1.14, s: 20.5, z: 2.36, R: .46, L: 1.1, R2: .4, gerigi: .14 }],
  roda: { depan: [5.0, .36, .2, 2, 1.9], utama: [2.1, 13.0, .52, .34, 1, 1.9, 1.2], pintud: 1.5 },
}, (K, J) => { DUA.forEach(([s, n]) => K.add('jendela_sisi' + n, kotak(.03, .5, .16, s * .78, 1.95, 2.42, .01, [0, s * -38, s * 14]), M('glass', hex('#33383a'), .15, .3))); });

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-jet-3.mjs', ASET);
