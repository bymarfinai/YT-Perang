// Kit alutsista: pesawat baling-baling tambahan: Perang Dunia I (+ perintis) dan sesudah 1945 (termasuk milik TNI AU / ALRI). Resep `pesawat()` dan arti datanya di kit-alut-baling-10.mjs.
// Pakai: node tools/forma/kit-alut-baling-12.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci> → ringkas-glb.mjs → node tools/forma/kit-alut-baling.mjs --padat <kunci…>
import { resep, KS, KL, KR, KW, KAYU_T } from './kit-alut-baling-10.mjs';
import { kipas, tiangLicin, kawat, tempel, senapanTetap, mesinPutar, silinderRadial, rodaPesawat, stabilo, siripTegak, larasMG, cermin, LOGAM, GELAP, KNALPOT, badan, kotak, silinder, bubutY, bola, pipa, prismaY, lingkar, deret, DUA, CAT, HITAM, BENING, BESI, KROM, LAMPU, KANVAS, M, hex, tulis } from './kit-alut-baling.mjs';
export const DATA = {};
const ASET = {}, pesawat = resep(ASET, DATA), J2 = L => L[0] + L.slice(1).map(q => ` | add(${q})`).join('');
const tiang = (K, J, nm, p, q, c = .1, t = .04, bahan = KAYU_T) => DUA.forEach(([s, n]) => K.add(nm + n, tiangLicin([s * p[0], J.Y(p[1]), p[2]], [s * q[0], J.Y(q[1]), q[2]], c, t), bahan));
const tali = (K, J, nm, L) => K.add(nm, kawat(...L.flatMap(([p, q]) => DUA.map(([s]) => [[s * p[0], J.Y(p[1]), p[2]], [s * q[0], J.Y(q[1]), q[2]]]))), BESI);
/** rangka badan terbuka: empat batang membujur + tiang tegak + kawat silang. T = [[s, a, zAtas, zBawah]…] */
const rangka = (K, J, nm, T, r = .022, bahan = KAYU_T) => {
  K.add(nm, J2(DUA.flatMap(([s]) => [2, 3].map(k => pipa(T.map(q => [s * q[1], J.Y(q[0]), q[k]]), r)))), bahan);
  K.add(nm + '_tegak', J2(T.flatMap(q => [...DUA.map(([s]) => pipa([[s * q[1], J.Y(q[0]), q[3]], [s * q[1], J.Y(q[0]), q[2]]], r * .8)), ...(q[1] > .03 ? [2, 3].map(k => pipa([[-q[1], J.Y(q[0]), q[k]], [q[1], J.Y(q[0]), q[k]]], r * .7)) : [])])), bahan);
  K.add(nm + '_kawat', kawat(...T.slice(1).flatMap((q, i) => DUA.flatMap(([s]) => [[[s * T[i][1], J.Y(T[i][0]), T[i][2]], [s * q[1], J.Y(q[0]), q[3]]], [[s * T[i][1], J.Y(T[i][0]), T[i][3]], [s * q[1], J.Y(q[0]), q[2]]]]))), BESI);
};

/* ================= perintis dan Perang Dunia I ================= */
/* Ciri: pesawat perintis: badan belakang cuma RANGKA KAYU berkawat, mesin tiga silinder telanjang, sayap bahu, roda jari-jari di rangka tiang. Penyeberang Selat Inggris 1909, dipakai mengintai 1911–1914. P 7,62 × L 7,79 × T 2,59 */
pesawat('perintis-rangka-kayu-09', ['Pesawat perintis rangka kayu', KW, 'Blériot XI', 1909, [7.79, 7.62, 2.59]], {
  cat: { atas: '#c9b98f', bawah: '#c9b98f', sayap: '#d3c59d', bingkai: '#8a6a45' }, satuWarna: 1, dalam: 'kayu', o: 2.3, seg: 20,
  badan: [[.72, .3, .3, .42, 1.42, 6], [1.6, .33, .34, .46, 1.42, 7], [2.5, .32, .34, .44, 1.42, 7], [3.35, .28, .28, .38, 1.42, 7]],
  kipas: { s: .2, z: 1.42, R: 1.04, n: 2, kayu: 1, lebar: .22, spinner: [.09, .16] },
  kursi: [{ s: 2.45, angin: [1.5, 0, 0], depan: .7, belakang: .4 }],
  sayap: { st: [[.33, .75, 1.95, 1.62, .07, .045], [3.1, .78, 1.95, 1.78, .07, .045], [3.895, .95, 1.55, 1.82, .05, .03]], r: .3, rusuk: deret(.6, 3.6, 9) }, roda: { utama: { jenis: 'sendiri', s: 1.05, R: .3 } }, ekor: { st: [[.1, 5.55, .95, 1.06, .07], [1.25, 5.6, .9, 1.06, .06]], r: .3, elev: [.55, 1.2, 5.65, 5.65] },
  sirip: [{ st: [[1.02, 6.95, .6], [1.3, 6.86, .76], [1.75, 6.88, .72], [1.95, 7.0, .5]], kemudi: [1.03, 1.94, 6.98, 7.0] }], lampu: 0,
}, (K, J) => {
  rangka(K, J, 'rangka', [[3.3, .27, 1.68, 1.08], [4.1, .23, 1.66, 1.13], [4.9, .18, 1.64, 1.19], [5.7, .13, 1.62, 1.26], [6.4, .08, 1.6, 1.32], [7.0, .03, 1.58, 1.38]]);
  silinderRadial(K, 'mesin', 0, J.Y(.5), 1.42, .46, { n: 3, bahan: CAT('#5e6163', .5, .4) }); K.add('mesin_dudukan', silinder(.16, .34, 0, J.Y(.58), 1.42, 'y', 14), GELAP);
  DUA.forEach(([s, n]) => { rodaPesawat(K, 'f' + n, s * .75, J.Y(1.05), .3, .08, s, { jari: 14 }); K.add('kaki_' + n, `${pipa([[s * .68, J.Y(1.05), .3], [s * .66, J.Y(.95), 1.06], [s * .3, J.Y(.95), 1.1]], .022)} | add(${pipa([[s * .68, J.Y(1.05), .3], [s * .62, J.Y(1.7), 1.04]], .018)}) | add(${pipa([[s * .66, J.Y(.72), .7], [s * .66, J.Y(.95), 1.06]], .02)})`, BESI); });
  K.add('palang_depan', J2([kotak(1.4, .09, .035, 0, J.Y(.95), 1.06), kotak(1.4, .09, .035, 0, J.Y(.95), 1.72), kotak(.05, .07, .7, -.5, J.Y(.95), 1.39), kotak(.05, .07, .7, .5, J.Y(.95), 1.39), kotak(1.4, .07, .035, 0, J.Y(1.05), .3)]), KAYU_T);
  K.add('menara', J2(DUA.flatMap(([s]) => [pipa([[s * .3, J.Y(1.2), 1.7], [0, J.Y(1.45), 2.58]], .018), pipa([[s * .3, J.Y(1.9), 1.7], [0, J.Y(1.65), 2.58]], .018)])) + ` | add(${pipa([[0, J.Y(1.45), 2.575], [0, J.Y(1.65), 2.575]], .018)})`, KAYU_T);
  tali(K, J, 'kawat_sayap', [[[.02, 1.45, 2.56], [1.9, 1.15, 1.79]], [[.02, 1.45, 2.56], [3.3, 1.2, 1.86]], [[.02, 1.65, 2.56], [1.9, 2.2, 1.77]], [[.02, 1.65, 2.56], [3.3, 2.2, 1.84]], [[.5, 1.0, 1.08], [1.9, 1.15, 1.7]], [[.5, 1.0, 1.08], [3.3, 1.2, 1.78]]]);
  rodaPesawat(K, 'rc', 0, J.Y(5.05), .2, .06, 1, { jari: 10, zR: .82 }); K.add('kaki_ekor', J2(DUA.flatMap(([s]) => [pipa([[s * .06, J.Y(5.05), .82], [s * .15, J.Y(5.1), 1.22]], .016), pipa([[s * .06, J.Y(5.05), .82], [s * .12, J.Y(5.7), 1.27]], .014)])), KAYU_T);
  K.add('tiang_ekor', J2(DUA.map(([s]) => pipa([[s * .12, J.Y(5.75), 1.07], [s * .12, J.Y(5.75), 1.28]], .02))), KAYU_T); K.add('tangki', silinder(.13, .5, 0, J.Y(1.35), 1.86, 'y', 14), M('brass', hex('#b8934c'), .4, .7));
});

/* Ciri: "MERPATI": sayap dan ekor berbentuk burung, ujung sayap melengkung ke belakang, menara kawat di atas badan, radiator persegi. Pesawat pengebom pertama atas Paris 1914. P 9,9 × L 14,3 × T 3,2 */
pesawat('pengintai-sayap-merpati-12', ['Pengintai bersayap merpati', KW, 'Etrich/Rumpler Taube', 1912, [14.3, 9.9, 3.2]], {
  cat: { atas: '#cbbd97', bawah: '#c2b48e', sayap: '#d6c9a4', hidung: '#a7aba6' }, satuWarna: 1, dalam: 'kayu', o: 3.0, seg: 22,
  badan: [[.45, .28, .26, .3, 1.62, 5], [1.2, .36, .32, .42, 1.62, 5], [2.4, .43, .4, .5, 1.62, 6], [4.2, .4, .38, .46, 1.62, 6], [6.2, .26, .26, .3, 1.66, 5], [8.2, .1, .1, .12, 1.72, 4], [9.0, .04, .05, .05, 1.76]],
  kipas: { s: .2, z: 1.62, R: 1.35, n: 2, kayu: 1, lebar: .25, spinner: [.1, .2] },
  kursi: [{ s: 2.55, angin: [1.9, .5, .24], peran: 'pengamat', depan: .6 }, { s: 3.75, angin: [3.15, .5, .22], depan: .65 }],
  sayap: { st: [[.36, 1.35, 2.35, 1.66, .06, .04], [3.2, 1.35, 2.35, 1.86, .06, .04], [4.6, 1.5, 2.6, 1.96, .055, .04], [5.8, 2.15, 2.55, 2.06, .05, .035], [6.7, 3.15, 1.85, 2.14, .045, .03], [7.15, 4.05, .85, 2.18, .045, .02]], r: 0, rusuk: deret(.9, 6.3, 12) },
  ekor: { st: [[.03, 6.75, 2.75, 1.86, .035], [.7, 7.25, 2.5, 1.86, .035], [1.45, 8.1, 1.75, 1.88, .035], [1.9, 8.8, .8, 1.9, .04]], r: 0, elev: [.1, 1.4, 9.0, 9.05] },
  sirip: [{ st: [[1.86, 7.7, 1.75], [2.3, 8.3, 1.3], [2.6, 8.75, .75]], kemudi: [1.88, 2.58, 9.0, 9.05] }], lampu: 0,
  roda: { utama: { jenis: 'V', x: .78, s: 1.75, R: .38, W: .1, w: .34, s0: 1.3, s1: 2.7, zb: 1.2, jari: 16 }, ekor: { s: 7.6, tongkat: 1, zR: 1.28 } }, garis: [[45, .6, 8.4], [-45, .6, 8.4]], panel: [1.15],
}, (K, J) => {
  K.add('radiator', kotak(.56, .1, .56, 0, J.Y(.42), 1.62, .03), LOGAM); K.ulang('radiator_kisi', kotak(.5, .02, .014), deret(-.22, .22, 8).map(d => [0, J.Y(.365), 1.62 + d]), HITAM);
  K.ulang('silinder', silinder(.085, .26, 0, 0, 0, 'z', 12), deret(.7, 1.6, 6).map(q => [0, J.Y(q), 2.0]), GELAP); K.add('gas_buang', pipa([[.1, J.Y(.7), 2.08], [.2, J.Y(.85), 2.08], [.2, J.Y(1.65), 2.08], [.42, J.Y(1.9), 1.95], [.5, J.Y(2.9), 1.7]], .045), KNALPOT);
  K.add('menara', J2(DUA.flatMap(([s]) => [pipa([[s * .32, J.Y(1.9), 1.95], [0, J.Y(2.2), 3.15]], .022), pipa([[s * .32, J.Y(3.05), 1.96], [0, J.Y(2.2), 3.15]], .022)])), KAYU_T);
  tiang(K, J, 'tiang_bawah', [3.3, 2.5, .92], [3.3, 2.5, 1.86], .09, .035); K.add('batang_bawah', J2(DUA.map(([s]) => pipa([[s * .5, J.Y(2.5), 1.0], [s * 3.3, J.Y(2.5), .94], [s * 4.9, J.Y(2.7), 1.95]], .02))), KAYU_T);
  tali(K, J, 'kawat_sayap', [[[.02, 2.2, 3.13], [2.0, 1.7, 1.84]], [[.02, 2.2, 3.13], [4.2, 1.8, 2.0]], [[.02, 2.2, 3.13], [6.0, 2.9, 2.14]], [[.02, 2.2, 3.13], [2.0, 3.2, 1.82]], [[.02, 2.2, 3.13], [4.4, 3.4, 1.98]], [[.4, 2.2, 1.22], [3.3, 1.7, 1.84]], [[3.3, 2.5, .94], [2.0, 1.7, 1.76]]]);
});

/* Ciri: sayap bawah sangat SEMPIT dan tiang V tunggal, kedok mesin bundar rapat, senapan di atas sayap; pemburu ringan perak. P 5,8 × L 8,16 × T 2,4 */
pesawat('pemburu-tiang-v-16', ['Pemburu tiang V Prancis', KW, 'Nieuport 17', 1916, [8.16, 5.8, 2.4]], {
  cat: { atas: '#b5b9b4', bawah: '#cfc9b4', sayap: '#b5b9b4', hidung: '#a7aba6' }, dalam: 'kayu', o: 1.9, seg: 24,
  badan: [[.75, .47, .47, .47, 1.24], [1.3, .43, .46, .46, 1.24, 2.4], [2.1, .36, .44, .4, 1.24, 3], [3.2, .26, .32, .28, 1.28, 3], [4.6, .11, .16, .14, 1.36, 3], [5.35, .03, .05, .05, 1.42]],
  kipas: { s: .14, z: 1.24, R: 1.2, n: 2, kayu: 1, spinner: [.14, .3], catSpinner: '#9aa0a2' }, kursi: [{ s: 2.52, angin: [1.92, .44, .24], depan: .56 }], sandaran: [[2.84, .8, .18]],
  sayapatas: { st: [[.01, 1.0, 1.23, 2.12, .07, .035], [4.08, 1.42, 1.23, 2.12, .06, .03]], r: .2, g: .3, ail: [2.4, 4.0, .72], rusuk: deret(.5, 3.7, 9) }, sayap: { st: [[.36, 1.5, .73, .92, .07, .03], [3.9, 1.88, .7, 1.12, .06, .03]], r: .25, rusuk: deret(.7, 3.6, 7) },
  rangka: { petak: [[2.55, 2.55]], bentuk: 'V', xDalam: [.4, .4], c: .09 }, kabane: [[1.3, .28, 1.25, .28], [1.95, .3, 1.9, .28]], ekor: { st: [[.03, 4.35, 1.1, 1.42, .05], [.9, 4.75, .85, 1.42, .05], [1.45, 5.1, .5, 1.42, .05]], r: .15, elev: [.05, 1.4, 5.02, 5.05] },
  sirip: [{ st: [[1.36, 5.18, .5], [1.75, 5.05, .72], [2.1, 5.1, .7], [2.28, 5.25, .42]], kemudi: [1.37, 2.27, 5.24, 5.26] }], lampu: 0,
  roda: { utama: { jenis: 'V', x: .78, s: 1.3, R: .33, W: .1, w: .32, s0: 1.05, s1: 1.95, zb: .88, kain: '#b5b9b4', sayap: .3 }, ekor: { s: 4.75, tongkat: 1, zR: .92 } }, garis: [[35, 2.8, 5.2], [-35, 2.4, 5.2]],
}, (K, J) => { mesinPutar(K, J.Y(.42), 1.24, .5, .5, J.HD, { n: 9, buka: .55 }); senapanTetap(K, [[0, J.Y(1.75), 2.32]]); K.add('dudukan_senapan', kotak(.05, .4, .16, 0, J.Y(1.45), 2.21), GELAP); });

/* Ciri: pemburu PENDORONG: pilot duduk di "bak" paling depan, mesin dan baling-baling di belakangnya, ekor ditopang empat batang terbuka. Pembasmi Fokker 1916. P 7,68 × L 8,61 × T 2,91 */
pesawat('pemburu-pendorong-16', ['Pemburu mesin belakang', KW, 'Airco DH.2', 1916, [8.61, 7.68, 2.91]], {
  cat: { atas: '#7d7650', bawah: '#cdbf99', sayap: '#7d7650', hidung: '#a7aba6' }, dalam: 'kayu', o: 2.0, seg: 24, kipas: { s: 3.42, z: 1.36, R: 1.1, n: 4, kayu: 1, lebar: .2, spinner: [.12, .12], putar: 45 },
  badan: [[0, .1, .1, .1, 1.3, 2.4], [.18, .24, .24, .26, 1.3, 2.6], [.8, .35, .38, .42, 1.3, 3], [1.8, .37, .42, .44, 1.3, 3], [2.75, .34, .38, .36, 1.32, 2.6]],
  kursi: [{ s: 1.35, angin: [.62, .5, .24], depan: .72 }], sandaran: [[1.7, .6, .18]],
  sayapatas: { st: [[.01, 1.25, 1.45, 2.68, .06, .035], [4.305, 1.25, 1.4, 2.82, .06, .03]], r: .35, ail: [2.4, 4.0, .74], rusuk: deret(.5, 3.7, 9) }, sayap: { st: [[.36, 1.3, 1.45, 1.0, .06, .035], [4.305, 1.3, 1.4, 1.2, .06, .03]], r: .35, ail: [2.4, 4.0, .74], rusuk: deret(.8, 3.7, 8) },
  rangka: { petak: [[1.15, 1.15], [3.0, 3.0]], xDalam: [.4, .3], c: .08 }, lampu: 0, ekor: { st: [[.02, 6.35, 1.05, 1.62, .05], [1.3, 6.4, 1.0, 1.62, .05]], r: .35, elev: [.1, 1.2, 6.95, 6.95] },
  sirip: [{ st: [[1.25, 6.75, .7], [1.62, 6.55, 1.1], [2.05, 6.8, .85], [2.3, 7.05, .5]], kemudi: [1.26, 2.28, 7.05, 7.1] }],
  roda: { utama: { jenis: 'V', x: .85, s: 1.45, R: .35, W: .1, w: .3, s0: 1.05, s1: 2.15, zb: .92, kain: '#cdbf99' }, ekor: { s: 6.9, tongkat: 1, zR: .85, za: 1.32 } }, garis: [[-40, .4, 2.6]],
}, (K, J) => {
  silinderRadial(K, 'mesin', 0, J.Y(2.95), 1.32, .5, { n: 9, bahan: CAT('#8d9294', .45, .5) }); K.add('poros_mesin', silinder(.06, .4, 0, J.Y(3.2), 1.32, 'y', 10), BESI);
  const bt = [[[1.15, 2.55, 2.73], [.04, 7.05, 1.66]], [[1.15, 2.6, 1.06], [.04, 7.05, 1.3]]]; bt.forEach(([p, q], i) => K.add('batang_ekor' + i, J2(DUA.map(([s]) => pipa([[s * p[0], J.Y(p[1]), p[2]], [s * q[0], J.Y(q[1]), q[2]]], .024))), KAYU_T));
  const di = (i, u) => bt[i][0].map((v, k) => v + (bt[i][1][k] - v) * u); [.28, .56, .8].forEach(u => tiang(K, J, 'tegak_ekor', di(1, u), di(0, u), .06, .025)); tali(K, J, 'kawat_ekor', [[di(0, 0), di(1, .28)], [di(1, 0), di(0, .28)], [di(0, .28), di(1, .56)], [di(1, .28), di(0, .56)], [di(0, .56), di(1, .8)], [di(1, .56), di(0, .8)]]);
  senapanTetap(K, [[0, J.Y(.86), 1.84]], { sabuk: false, L: .8 }); K.add('dudukan_senapan', pipa([[0, J.Y(.45), 1.6], [0, J.Y(.45), 1.8]], .03), GELAP); K.add('piringan', silinder(.12, .06, 0, J.Y(.69), 1.95, 'z', 18), GELAP); K.add('tangki', silinder(.16, .8, .55, J.Y(1.9), 2.78, 'y', 14), LOGAM);
});

/* Ciri: hidung radiator PERSEGI panjang, dua pipa gas buang panjang sampai belakang kokpit, sayap bertekuk naik, satu petak tiang; kuda kerja jagoan Inggris. P 6,38 × L 8,11 × T 2,89 */
pesawat('pemburu-hidung-persegi-17', ['Pemburu hidung persegi Inggris', KW, 'Royal Aircraft Factory S.E.5a', 1917, [8.11, 6.38, 2.89]], {
  cat: { atas: '#6b6641', bawah: '#cdbf99', sayap: '#6b6641' }, dalam: 'kayu', o: 2.0, seg: 24,
  badan: [[.3, .32, .4, .44, 1.42, 7], [1.2, .36, .42, .46, 1.42, 7], [2.3, .37, .46, .46, 1.42, 6, 7], [3.4, .3, .4, .36, 1.44, 4, 7], [4.8, .16, .24, .2, 1.5, 4, 6], [6.0, .04, .08, .07, 1.56, 3]],
  kipas: { s: .14, z: 1.36, R: 1.2, n: 4, kayu: 1, lebar: .18, spinner: [.1, .22] }, kursi: [{ s: 2.72, angin: [2.12, .48, .26], depan: .56 }], sandaran: [[3.08, 1.1, .24]],
  sayapatas: { st: [[.01, 1.05, 1.52, 2.52, .06, .035], [.45, 1.05, 1.52, 2.52, .06, .035], [4.055, 1.05, 1.48, 2.84, .06, .03]], r: .3, ail: [2.3, 3.85, .74], rusuk: deret(.7, 3.6, 8) }, sayap: { st: [[.36, 1.5, 1.5, .98, .06, .035], [4.055, 1.5, 1.46, 1.32, .06, .03]], r: .3, ail: [2.3, 3.85, .74], rusuk: deret(.7, 3.6, 8) },
  rangka: { petak: [[2.75, 2.75]], xDalam: [.4, .45], c: .09 }, kabane: [[1.45, .32, 1.25, .42], [2.1, .32, 2.15, .42]], lampu: 0, ekor: { st: [[.03, 4.85, 1.2, 1.66, .05], [1.2, 5.0, 1.05, 1.66, .05], [1.75, 5.15, .85, 1.66, .05]], r: .25, elev: [.1, 1.65, 5.5, 5.5] },
  sirip: [{ st: [[1.35, 5.75, .5], [1.6, 5.1, 1.2], [2.0, 5.35, 1.0], [2.35, 5.6, .7], [2.5, 5.75, .45]], kemudi: [1.36, 2.48, 5.78, 5.78] }],
  roda: { utama: { jenis: 'V', x: .78, s: 1.4, R: .35, W: .1, w: .32, s0: 1.05, s1: 2.0, zb: 1.02, kain: '#6b6641' }, ekor: { s: 5.4, tongkat: 1, zR: 1.02 } }, garis: [[25, 3.3, 5.8], [-30, 2.6, 5.8]], panel: [1.15],
}, (K, J) => { K.add('radiator', kotak(.58, .05, .78, 0, J.Y(.28), 1.4, .02), LOGAM); K.ulang('kisi', kotak(.016, .02, .7), deret(-.24, .24, 9).map(x => [x, J.Y(.25), 1.4]), HITAM); K.add('gas_buang', J2(DUA.flatMap(([s]) => [pipa([[s * .3, J.Y(.7), 1.78], [s * .43, J.Y(.85), 1.72], [s * .44, J.Y(1.6), 1.66], [s * .44, J.Y(3.5), 1.6]], .045), ...deret(.8, 1.4, 3).map(q => pipa([[s * .3, J.Y(q), 1.8], [s * .43, J.Y(q + .08), 1.7]], .03))])), KNALPOT);
  senapanTetap(K, [[.16, J.Y(1.95), 1.92]]); K.add('rel_senapan', pipa([[0, J.Y(1.25), 2.62], [0, J.Y(2.0), 2.6], [0, J.Y(2.25), 2.4]], .02), GELAP); senapanTetap(K, [[0, J.Y(1.7), 2.68]]); });

/* Ciri: pemburu dua awak yang benar-benar bertarung: penembak duduk PUNGGUNG-MEMUNGGUNGI pilot, badan digantung di antara dua sayap (ada celah di bawah perut). P 7,87 × L 11,96 × T 2,97 */
pesawat('pemburu-dua-awak-17', ['Pemburu dua awak Inggris', KW, 'Bristol F.2B Fighter', 1917, [11.96, 7.87, 2.97]], {
  cat: { atas: '#6b6641', bawah: '#cdbf99', sayap: '#6b6641' }, dalam: 'kayu', o: 2.4, seg: 24,
  badan: [[.35, .3, .36, .42, 1.55, 4], [.9, .38, .42, .48, 1.55, 5], [2.2, .4, .44, .5, 1.55, 6], [3.6, .37, .44, .44, 1.57, 6], [5.4, .22, .28, .26, 1.62, 6], [7.4, .04, .07, .07, 1.7, 3]],
  kipas: { s: .2, z: 1.52, R: 1.32, n: 2, kayu: 1, spinner: [.18, .36], catSpinner: '#6b6641' }, kursi: [{ s: 2.75, angin: [2.12, .5, .26], depan: .6 }, { s: 3.6, hadap: 180, angin: [3.2, .1, 0], depan: .5, belakang: .42 }], tembak: [{ jenis: 'cincin', id: 'mgbelakang', s: 3.68, R: .4, piringan: 1, laras: 1, L: .85, maju: .42 }],
  sayapatas: { st: [[.01, 1.15, 1.68, 2.62, .06, .035], [.45, 1.15, 1.68, 2.62, .06, .035], [5.98, 1.15, 1.62, 2.86, .06, .03]], r: .4, ail: [3.9, 5.7, .74], rusuk: deret(.7, 5.5, 12) }, sayap: { st: [[.01, 1.6, 1.68, .82, .06, .035], [5.98, 1.6, 1.62, 1.08, .06, .03]], r: .4, ail: [3.9, 5.7, .74], rusuk: deret(.7, 5.5, 12) },
  rangka: { petak: [[2.2, 2.2], [4.6, 4.6]], xDalam: [.35, .45], c: .09 }, kabane: [[1.5, .36, 1.35, .42], [2.3, .36, 2.4, .42]], lampu: 0, ekor: { st: [[.03, 5.95, 1.6, 1.8, .05], [1.35, 6.25, 1.3, 1.8, .05], [1.95, 6.55, .95, 1.8, .05]], r: .25, elev: [.1, 1.8, 6.85, 6.85] },
  sirip: [{ st: [[1.5, 7.15, .55], [1.75, 6.3, 1.5], [2.15, 6.65, 1.2], [2.45, 7.0, .8], [2.6, 7.2, .45]], kemudi: [1.51, 2.58, 7.18, 7.2] }],
  roda: { utama: { jenis: 'V', x: .85, s: 1.75, R: .37, W: .11, w: .36, s0: 1.4, s1: 2.4, zb: 1.12, kain: '#6b6641' }, ekor: { s: 6.6, tongkat: 1, zR: 1.1 } }, garis: [[25, 4.1, 7.1], [-30, 3, 7.1]], panel: [.95, 2.0],
}, (K, J) => { tiang(K, J, 'gantung_depan', [.28, 1.85, .84], [.3, 1.85, 1.12], .08, .035); tiang(K, J, 'gantung_belakang', [.28, 2.8, .84], [.3, 2.8, 1.14], .08, .035); K.add('gas_buang', J2(DUA.flatMap(([s]) => [pipa([[s * .3, J.Y(.8), 1.85], [s * .45, J.Y(1.0), 1.82], [s * .46, J.Y(3.0), 1.74]], .045)])), KNALPOT); K.add('radiator', badan([[J.Y(.33), .24, .26, .3, 1.55, 3], [J.Y(.37), .24, .26, .3, 1.55, 3]], { n: 1, seg: 20 }), HITAM); larasMG(K, 'mgdepan', [[0, J.Y(.95), 1.99]], .5, .03); });

/* Ciri: PENGEBOM EMPAT MESIN PERTAMA DI DUNIA: sayap ganda raksasa, kabin kaca di hidung pendek tumpul, badan kayu kotak panjang dengan pagar tempat awak berjalan di punggungnya. P 17,5 × L 29,8 × T 4,0 */
pesawat('pengebom-empat-mesin-14', ['Pengebom empat mesin pertama', KW, 'Sikorsky Ilya Muromets seri V', 1914, [29.8, 17.5, 4.72]], {
  cat: { atas: '#c6b78e', bawah: '#bfb088', sayap: '#d0c29b', hidung: '#a7aba6', bingkai: '#7d5534' }, satuWarna: 1, dalam: 'kayu', o: 5.0, seg: 24,
  badan: [[.35, .5, .62, .6, 1.95, 5], [.7, .74, .8, .78, 1.95, 5], [3.5, .78, .84, .8, 1.95, 5], [6.5, .7, .74, .7, 1.95, 8], [11, .45, .46, .46, 2.02, 8], [16.4, .14, .16, .16, 2.12, 6]],
  hidungKaca: { sampai: 2.55, dalam: 3.3, bingkai: [.7, 1.3, 1.95], rel: [60, 120, 32, 148, 5, 175].map(d => [d, .72, 2.55]), r: .018, isi: false, lantai: -.6, bahan: undefined },
  kursi: [{ s: 1.75, w: .5, z: 1.62, lantai: .34, depan: .7, setir: 1, lubang: false, dampingan: .34 }],
  sayapatas: { st: [[.01, 2.6, 2.5, 4.35, .05, .03], [10.4, 2.6, 2.4, 4.35, .05, .03], [14.9, 2.75, 2.0, 4.35, .05, .03]], r: .4, ail: [10.6, 14.4, .74], rusuk: deret(1.5, 14, 14) }, sayap: { st: [[.72, 2.9, 2.2, 1.55, .05, .03], [10.4, 2.95, 2.0, 1.55, .05, .03]], r: .4, rusuk: deret(1.5, 9.8, 10) },
  rangka: { petak: [[1.4, 1.4], [3.9, 3.9], [6.6, 6.6], [9.6, 9.6]], xDalam: [.8, .8], c: .11, t: .045 }, lampu: 0, ekor: { st: [[.05, 13.4, 2.6, 2.42, .05], [3.9, 13.5, 2.5, 2.42, .05]], r: .5, elev: [.3, 3.7, 15.1, 15.1] },
  sirip: [{ st: [[2.15, 16.2, 1.0], [2.6, 15.6, 1.8], [3.3, 15.7, 1.7], [3.5, 15.95, 1.2]], kemudi: [2.17, 3.48, 16.3, 16.3] }, { x: 1.9, st: [[2.4, 15.1, 1.2], [3.2, 15.1, 1.25], [3.35, 15.3, .9]], kemudi: [2.42, 3.33, 15.45, 15.5] }],
  jendela: [[[3.2, 4.3, 5.4], 18, .7, .6]], panel: [6.4], garis: [[45, 6.6, 16], [-45, 6.6, 16], [0, 6.6, 16]],
  roda: { utama: { jenis: 'V', x: 1.6, s: 3.7, R: .5, W: .16, w: 1.25, s0: 3.1, s1: 4.7, zb: 1.42, kain: '#d0c29b' }, ekor: { s: 13.6, tongkat: 1, zR: 1.2 } }, nasel: [2.45, 5.2].map(x => ({ x, st: [[2.3, .2, .2, .24, 2.18, 4], [2.6, .27, .26, .32, 2.18, 5], [4.0, .25, .22, .28, 2.18, 5], [4.6, .1, .1, .12, 2.18, 4]], kipas: { s: 2.05, z: 2.18, R: 1.3, n: 2, kayu: 1, lebar: .22, spinner: [.1, .22] }, gas: [2.8, 3.8, 5, 2.4] })),
}, (K, J) => {
  K.add('pagar', J2(DUA.flatMap(([s]) => [pipa([[s * .5, J.Y(6.0), 3.25], [s * .42, J.Y(9.2), 3.1], [s * .3, J.Y(12.4), 3.0]], .018), ...deret(6.0, 12.4, 6).map(q => pipa([[s * (.52 - (q - 6) * .034), J.Y(q), 2.5], [s * (.5 - (q - 6) * .031), J.Y(q), 3.25 - (q - 6) * .04]], .016))])), KAYU_T);
  [2.45, 5.2].forEach((x, i) => { K.ulang('dudukan_mesin' + i, tiangLicin([0, 0, 1.6], [0, 0, 1.98], .1, .05), cermin([x - .2, J.Y(3.2), 0], [x + .2, J.Y(3.2), 0], [x - .2, J.Y(4.3), 0], [x + .2, J.Y(4.3), 0]), KAYU_T); K.ulang('radiator' + i, kotak(.1, .7, .55, 0, 0, 0, .02), cermin([x + .34, J.Y(3.4), 2.28], [x - .34, J.Y(3.4), 2.28]), LOGAM); });
  DUA.forEach(([s, n]) => { rodaPesawat(K, 'f' + n + '2', s * 1.95, J.Y(3.7), .5, .16, s, { kain: CAT('#d0c29b', .8) }); K.add('ski_' + n, pipa([[s * 1.42, J.Y(2.1), .62], [s * 1.42, J.Y(2.4), .34], [s * 1.42, J.Y(4.9), .3]], .045), KAYU_T); K.add('poros_ski_' + n, silinder(.03, .7, s * 1.72, J.Y(3.7), .5, 'x', 10), BESI); });
  tiang(K, J, 'tiang_sirip', [1.9, 15.0, 2.42], [1.9, 15.0, 3.2], .07, .03); tali(K, J, 'kawat_ekor', [[[.14, 14.0, 2.0], [3.0, 14.2, 2.42]], [[.02, 15.8, 3.3], [3.0, 14.2, 2.44]]]);
});

/* ================= sesudah 1945 ================= */
/* Ciri: badan gemuk dalam, sayap camar terbalik LIPAT, baling-baling GANDA berlawanan, tiga kanopi terpisah berderet, sirip kecil di ekor mendatar. Pemburu kapal selam ALRI (Penerbangan AL) sejak 1960. P 13,1 × L 16,56 × T 4,19 */
pesawat('pemburu-selam-gannet-58', ['Pemburu kapal selam baling ganda', KS, 'Fairey Gannet AS.4 (dipakai Penerbangan ALRI)', 1958, [16.56, 13.1, 4.19]], {
  cat: { atas: '#5a6569', bawah: '#aab6b0', spinner: '#5a6569' }, k: .2, o: 5.0,
  badan: [[.95, .4, .4, .42, 2.3], [1.4, .52, .5, .68, 2.3, 2.2], [2.6, .7, .7, 1.05, 2.3, 2.3], [5, .78, .84, 1.12, 2.3, 2.4], [7.2, .74, .8, 1.02, 2.32, 2.4], [9.4, .5, .6, .62, 2.42, 2.3], [11.6, .24, .36, .3, 2.54, 2.2], [12.9, .08, .14, .1, 2.64]],
  kipas: [{ s: .42, z: 2.3, R: 1.83, n: 4, lebar: .3, spinner: [.33, .5] }, { s: .82, z: 2.3, R: 1.83, n: 4, lebar: .3, spinner: [.39, .3], putar: 30 }],
  kursi: [{ s: 2.95, w: .4 }, { s: 4.75, w: .4, peran: 'pengamat', panel: false }, { s: 7.35, w: .4, peran: 'operator radar', hadap: 180 }],
  kanopi: [{ st: [[1.95, .32, 2.96, 2.4], [2.35, .43, 3.4, 2.5], [2.95, .46, 3.56, 2.4], [3.6, .4, 3.42, 2.3], [4.0, .3, 3.1]], bingkai: [2.35, 3.55], ruas: [[2.38], [4.0, 'kanopi']], geser: ['pz', 0, -.6] }, { st: [[4.0, .3, 3.12, 2.4], [4.3, .4, 3.44, 2.4], [4.8, .42, 3.54, 2.3], [5.35, .38, 3.42, 2.2], [5.7, .22, 3.14]], bingkai: [4.3, 5.3] }, { st: [[6.75, .28, 3.1, 2.4], [7.05, .4, 3.4, 2.4], [7.5, .41, 3.48, 2.3], [8.0, .36, 3.36, 2.2], [8.45, .2, 3.02]], bingkai: [7.05, 7.95] }],
  sayap: { st: [[.6, 4.0, 3.5, 1.95, .14], [2.2, 4.1, 3.1, 1.72, .14], [5.0, 4.6, 2.25, 1.98, .12], [8.28, 5.15, 1.3, 2.28, .1]], r: .3, g: .3, ail: [5.4, 8.0, .78], flap: [[.8, 2.1, .78], [2.4, 5.2, .78]] }, ekor: { st: [[.05, 10.6, 1.75, 2.86, .1], [2.9, 11.1, 1.05, 2.86, .08]], r: .25, g: .3, elev: [.3, 2.7, 11.75, 11.75] },
  sirip: [{ st: [[2.7, 12.2, .9], [3.1, 11.0, 1.95], [3.7, 11.45, 1.45], [4.05, 11.75, 1.05], [4.18, 11.95, .7]], kemudi: [2.72, 4.16, 12.45, 12.4] }, { x: 2.0, tebal: .07, st: [[2.35, 11.2, .7], [2.86, 10.95, 1.05], [3.35, 11.15, .75]] }],
  roda: { utama: { x: 2.1, s: 6.15, R: .45, W: .24, sa: 6.0, sumur: [1.2, 6.1, .4] }, hidung: { s: 1.95, R: .32, W: .16, ganda: .26, za: 1.5 } }, muatan: [['bom', 4.0, 4.4, 1.28, .13, 1.4]], panel: [1.45, 2.4, 6.1, 9.1, 10.4], garis: [[-15, 1.6, 11], [30, 5.8, 6.7]], jendela: [[[5.2], 22, .4, .3]], pitot: [-7.6, 5], antena: [6.2, 3.12, 11.8, 4.1, .4],
}, (K, J) => { DUA.forEach(([s, n]) => { const p = J.titik(5.6, -24); K.add('gas_' + n, bubutY([[.13, -.35], [.16, -.3], [.17, .3], [.14, .32], [.13, -.35]], s * (p[0] + .02), J.Y(5.65), p[2], 16), KNALPOT); K.add('gas_dalam_' + n, silinder(.135, .3, s * (p[0] + .02), J.Y(5.65), p[2], 'y', 14), HITAM); const x = 2.2; K.add('lipatan_' + n, kotak(.02, 2.6, .012, s * x, J.Y(5.6), 1.945), CAT('#3e4749', .7)); });
  K.add('r_radar', badan([[J.Y(8.6), .1, .1, .1, 1.62], [J.Y(8.85), .4, .1, .42, 1.62], [J.Y(9.5), .44, .1, .46, 1.62], [J.Y(10.0), .1, .08, .1, 1.7]], { seg: 20 }), CAT('#c9c5b4', .7)); K.poros.radar = [0, 1.62, -J.Y(9.3)]; K.gerak.radar = ['py', 0, .45]; K.add('pintu_torpedo', tempel(J.B, J.Y(4.9), -90, [3.6, .9, .02], { tanam: .6 }), CAT('#8d9994', .7)); K.add('kait', pipa([[0, J.Y(10.6), 2.1], [0, J.Y(12.4), 2.36], [0, J.Y(12.5), 2.26]], .035), GELAP); });

/* Ciri: hidung radial besar dengan roda hidung tinggi, kanopi besar dua awak berderet, corong udara persegi di atas hidung, sayap bergantungan roket. Serang ringan AURI (penumpasan pemberontak 1960-an). P 10,06 × L 12,22 × T 3,86 */
pesawat('serang-latih-troya-61', ['Pesawat latih-serang mesin bundar', KR, 'North American T-28D Trojan (dipakai AURI)', 1961, [12.22, 10.06, 3.86]], {
  cat: { atas: '#59643f', bawah: '#9aa19c' }, kamo: { warna: ['#7d6847'], n: 6, r: 1.6, benih: 28 }, k: .3, o: 3.6,
  badan: [[1.35, .66, .66, .7, 1.92, 2.05], [2.1, .62, .68, .82, 1.92, 2.2], [3.4, .54, .66, .86, 1.94, 2.3], [5.2, .5, .64, .76, 1.98, 2.3], [6.6, .38, .54, .54, 2.06, 2.2], [8.2, .2, .34, .28, 2.16], [9.6, .06, .12, .1, 2.26]],
  mesin: { s: .65, z: 1.92, R: .69, L: .95, mulut: .5, n: 9, sirip: 10 }, kipas: { s: .4, z: 1.92, R: 1.52, lebar: .32, spinner: [.16, .4] },
  kursi: [{ s: 3.7 }, { s: 5.05, peran: 'pengajar', bidik: 0 }], kanopi: [{ st: [[2.65, .28, 2.62, 2.4], [3.05, .4, 3.08, 2.5], [3.7, .43, 3.22, 2.4], [4.5, .43, 3.28, 2.4], [5.2, .41, 3.24, 2.3], [5.8, .3, 2.94, 2.2], [6.15, .18, 2.68]], bingkai: [3.05, 4.4, 5.75], rel: [90], ruas: [[3.08], [4.4, 'kanopi'], [5.75, 'kanopib'], [6.15]], geser: ['pz', 0, -.55], gerak: { kanopib: ['pz', 0, -.4] } }],
  sayap: { st: [[.45, 2.9, 2.5, 1.38, .15], [1.4, 3.05, 2.3, 1.42, .15], [6.11, 3.35, 1.25, 1.98, .11]], r: .2, g: .3, ail: [3.7, 5.8, .78], flap: [.7, 3.6, .78] }, ekor: { st: [[.05, 7.9, 1.35, 2.44, .1], [2.35, 8.25, .8, 2.44, .08]], r: .2, elev: [.2, 2.2, 8.7] },
  sirip: [{ st: [[2.2, 9.0, .75], [2.55, 8.1, 1.65], [3.1, 8.45, 1.25], [3.7, 8.75, .85], [3.84, 8.85, .65]], kemudi: [2.22, 3.82, 9.15, 9.15] }],
  roda: { utama: { x: 1.92, s: 4.35, R: .38, W: .22, sa: 4.25, sumur: [1.0, 4.3, .4] }, hidung: { s: 1.55, R: .3, W: .17, sa: 1.7, za: 1.2 } }, muatan: [['bom', 2.6, 3.0, .92, .15, 1.6], ['tangki', 3.3, 2.9, 1.0, .19, 1.7, '#59643f']], laras: [[[[2.05, 2.95, 1.24]], .35]], panel: [1.7, 2.6, 6.4, 7.8], garis: [[-12, 1.6, 8.4]], pitot: [-5.4, 3.3], antena: [6.3, 2.6, 8.9, 3.8, .3],
}, (K, J) => { K.add('corong_atas', badan([[J.Y(.98), .16, .1, .06, 2.62, 4], [J.Y(1.6), .18, .1, .1, 2.6, 4], [J.Y(2.4), .06, .04, .05, 2.54, 4]], { seg: 16 }), J.A); K.add('corong_mulut', kotak(.26, .02, .1, 0, J.Y(.975), 2.64, .02), HITAM); K.ulang('gas', pipa([[0, 0, 0], [0, .3, -.05]], .06), cermin([.62, J.Y(1.7), 1.62], [.6, J.Y(1.7), 1.45]), KNALPOT);
  K.ulang('polong_roket', bubutY([[0, 0], [.1, -.02], [.12, -.1], [.12, -1.05], [.09, -1.1], [0, -1.1]], 0, 0, 0, 16), cermin([4.0, J.Y(3.2), 1.36]), CAT('#8a9088', .6)); K.ulang('polong_tiang', kotak(.05, .4, .2), cermin([4.0, J.Y(3.9), 1.54]), J.P); K.ulang('polong_mulut', silinder(.022, .02, 0, 0, 0, 'y', 8), cermin(...lingkar(6, .065, (c, s) => [4.0 + c, J.Y(3.19) - .012, 1.36 + s])), HITAM); });

/* Ciri: turboprop latih ramping: hidung panjang runcing dengan dua pipa gas, kanopi tandem gelembung, sayap rendah persegi, roda hidung. Dipakai Skadron Pendidikan 102 dan tim aerobatik TNI AU. P 10,26 × L 10,59 × T 3,68 */
pesawat('latih-turbin-korea-03', ['Pesawat latih turboprop', KL, 'KAI KT-1B Woongbi (dipakai TNI AU)', 2003, [10.59, 10.26, 3.68]], {
  cat: { atas: '#c5493a', bawah: '#e3e0d6', spinner: '#e3e0d6' }, k: .05, o: 3.6,
  badan: [[.55, .24, .24, .26, 1.6], [1.0, .33, .32, .44, 1.6, 2.2], [2.2, .42, .42, .56, 1.6, 2.3], [3.4, .46, .5, .62, 1.62, 2.4], [5.2, .46, .6, .62, 1.64, 2.4], [6.6, .34, .5, .44, 1.7, 2.3], [8.2, .18, .3, .24, 1.8], [9.7, .05, .1, .08, 1.9]],
  kipas: { z: 1.6, R: 1.22, n: 4, lebar: .26, spinner: [.245, .62] },
  kursi: [{ s: 3.85 }, { s: 5.2, peran: 'pengajar' }], kanopi: [{ st: [[2.75, .22, 2.12, 2.3], [3.2, .38, 2.6, 2.4], [3.85, .43, 2.86, 2.4], [4.6, .44, 2.94, 2.4], [5.3, .42, 2.9, 2.3], [5.95, .32, 2.64, 2.2], [6.45, .16, 2.26]], bingkai: [3.2, 4.55], rel: [], ruas: [[3.22], [6.45, 'kanopi']] }],
  sayap: { st: [[.4, 3.55, 1.95, 1.18, .15], [5.295, 3.85, 1.0, 1.62, .12]], r: .2, g: .3, ail: [3.1, 5.0, .76], flap: [.6, 3.0, .76] }, ekor: { st: [[.05, 8.0, 1.2, 1.98, .1], [2.05, 8.35, .7, 1.98, .08]], r: .2, elev: [.2, 1.9, 8.75] },
  sirip: [{ st: [[1.85, 9.2, .75], [2.15, 8.0, 1.95], [2.6, 8.55, 1.45], [3.4, 9.1, 1.0], [3.66, 9.3, .7]], kemudi: [1.87, 3.62, 9.55, 9.7] }],
  roda: { utama: { x: 1.77, s: 4.75, R: .3, W: .18, sa: 4.7, sumur: [.9, 4.7, .3] }, hidung: { s: 1.75, R: .23, W: .14, sa: 1.8 } }, panel: [1.05, 2.4, 6.7, 7.9], garis: [[5, 1.2, 8.6]], pitot: [-4.8, 3.8], zona: undefined,
}, (K, J) => { K.poros.kanopi = [.42, 2.2, -J.Y(4.8)]; K.gerak.kanopi = ['z', 0, -1.1]; DUA.forEach(([s, n]) => { const p = J.titik(1.35, -8); K.add('gas_' + n, pipa([[s * (p[0] - .06), J.Y(1.3), p[2]], [s * (p[0] + .08), J.Y(1.42), p[2]], [s * (p[0] + .12), J.Y(1.75), p[2] - .03]], .075), KNALPOT); }); K.add('corong_dagu', badan([[J.Y(.72), .16, .05, .1, 1.24, 3], [J.Y(1.3), .16, .05, .1, 1.1, 3], [J.Y(1.7), .05, .03, .03, 1.02, 3]], { seg: 14 }), J.P); K.add('corong_mulut', kotak(.24, .02, .09, 0, J.Y(.715), 1.21, .02), HITAM); K.add('sirip_perut', prismaY([[-.02, 1.35], [.02, 1.35], [.02, 1.7], [-.02, 1.7]], J.Y(8.0), J.Y(9.0)), J.P); });

/* Ciri: pesawat latih mungil turboprop: hidung ramping berpipa gas ganda, kanopi rumah kaca berpetak dua awak berderet, dua sirip kecil di bawah ekor, putih-oranye. Dipakai AURI/TNI AU sejak 1978. P 8,75 × L 10,16 × T 2,92 */
pesawat('latih-turbin-charlie-78', ['Pesawat latih kanopi berpetak', KL, 'Beechcraft T-34C Turbo-Mentor (dipakai TNI AU)', 1978, [10.16, 8.75, 3.05]], {
  cat: { atas: '#e3e0d6', bawah: '#d3d0c6', ekor: '#d0683a', spinner: '#33362f' }, k: .1, o: 3.0,
  badan: [[.5, .2, .2, .22, 1.42], [1.0, .3, .28, .38, 1.42, 2.3], [2.0, .4, .38, .5, 1.42, 2.4], [3.2, .44, .46, .54, 1.42, 2.4], [4.8, .42, .5, .5, 1.44, 2.4], [6.2, .28, .38, .34, 1.5, 2.3], [7.6, .12, .2, .15, 1.6], [8.4, .04, .08, .07, 1.66]],
  kipas: { z: 1.42, R: 1.14, lebar: .24, spinner: [.205, .55] },
  kursi: [{ s: 3.25 }, { s: 4.55, peran: 'pengajar' }], kanopi: [{ st: [[2.35, .24, 1.86, 2.5], [2.75, .38, 2.38, 2.7], [3.3, .4, 2.58, 2.6], [4.0, .4, 2.62, 2.6], [4.7, .39, 2.58, 2.5], [5.3, .3, 2.3, 2.4], [5.6, .2, 2.02]], bingkai: [2.75, 3.3, 3.85, 4.4, 4.95], rel: [90, 50], ruas: [[2.75], [3.85, 'kanopi'], [4.95, 'kanopib'], [5.6]], geser: ['pz', 0, -.5], gerak: { kanopib: ['pz', 0, .4] } }],
  sayap: { st: [[.4, 2.75, 2.1, 1.02, .16], [1.3, 3.0, 1.85, 1.08, .16], [5.08, 3.2, 1.05, 1.54, .12]], r: .25, ail: [3.0, 4.8, .78], flap: [.7, 2.9, .78] }, ekor: { st: [[.05, 6.75, 1.1, 1.76, .1], [1.86, 7.05, .7, 1.76, .08]], r: .2, elev: [.2, 1.7, 7.45] },
  sirip: [{ st: [[1.6, 7.9, .7], [1.9, 7.0, 1.6], [2.3, 7.45, 1.2], [2.9, 7.75, .85], [3.03, 7.85, .65]], kemudi: [1.62, 3.01, 8.05, 8.15] }],
  roda: { utama: { x: 1.47, s: 3.95, R: .27, W: .17, sa: 3.9, sumur: [.8, 3.95, .3] }, hidung: { s: 1.55, R: .21, W: .13, sa: 1.62 } }, panel: [1.0, 2.2, 5.7, 6.7], garis: [[5, 1.2, 7.6]], pitot: [-4.6, 3.1],
}, (K, J) => { DUA.forEach(([s, n]) => { const p = J.titik(1.15, -4); K.add('gas_' + n, pipa([[s * (p[0] - .06), J.Y(1.1), p[2]], [s * (p[0] + .1), J.Y(1.22), p[2]], [s * (p[0] + .13), J.Y(1.5), p[2] - .04]], .08), KNALPOT); K.add('sirip_perut_' + n, badan([[J.Y(6.9), .012, .06, .22, 1.42], [J.Y(7.35), .015, .06, .26, 1.44], [J.Y(7.6), .012, .06, .14, 1.46]], { xc: s * .1, seg: 10, n: 1 }), CAT('#d0683a', .7)); }); K.add('corong_dagu', kotak(.24, .4, .12, 0, J.Y(.86), 1.1, .03), J.P); K.add('corong_mulut', kotak(.2, .02, .08, 0, J.Y(.655), 1.1), HITAM); K.add('garis_oranye', J2(DUA.map(([s]) => tempel(J.B, J.Y(4.4), s > 0 ? 0 : 180, [4.4, .1, .012], { tanam: .3 }))), CAT('#d0683a', .7)); });

/* Ciri: badan komposit licin gemuk, dua awak BERDAMPINGAN di bawah kanopi gelembung lebar, hidung turboprop runcing lima bilah, ekor mendatar rendah di belakang sirip. Latih mula TNI AU sejak 2013. P 8,42 × L 10,31 × T 2,64 */
pesawat('latih-komposit-13', ['Pesawat latih komposit berdampingan', KL, 'Grob G 120TP-A (dipakai TNI AU)', 2013, [10.31, 8.42, 2.95]], {
  cat: { atas: '#e6e4dc', bawah: '#d9d6cc', spinner: '#33362f' }, k: .1, o: 3.0,
  badan: [[.45, .18, .18, .2, 1.32], [.9, .3, .28, .36, 1.32, 2.2], [1.9, .5, .4, .5, 1.32, 2.3], [3.0, .63, .48, .56, 1.32, 2.4], [4.2, .62, .5, .5, 1.34, 2.3], [5.4, .4, .42, .36, 1.42, 2.2], [6.8, .17, .24, .18, 1.52], [8.05, .05, .09, .07, 1.6]],
  kipas: { z: 1.32, R: 1.05, n: 5, lebar: .2, spinner: [.185, .5] },
  kursi: [{ s: 3.1, w: .58, dampingan: .29, setir: 0, tongkat: 'batang', depan: .8, z: 1.33 }], kanopi: [{ st: [[1.95, .34, 1.74, 2.3], [2.4, .58, 2.28, 2.8], [3.1, .63, 2.56, 3], [3.8, .6, 2.52, 2.7], [4.5, .42, 2.16, 2.2], [5.0, .2, 1.88]], bingkai: [2.45], rel: [[90, 2.45, 5.0]], ruas: [[2.48], [5.0, 'kanopi']], geser: ['pz', 0, -.8] }],
  sayap: { st: [[.5, 2.7, 1.65, 1.02, .16], [5.155, 3.0, .85, 1.5, .12]], r: .3, ail: [3.1, 4.8, .76], flap: [.75, 3.0, .76] }, ekor: { st: [[.05, 7.1, .95, 1.66, .1], [1.75, 7.3, .6, 1.66, .08]], r: .2, elev: [.2, 1.6, 7.7] },
  sirip: [{ st: [[1.5, 7.65, .7], [1.8, 6.6, 1.65], [2.2, 7.15, 1.2], [2.8, 7.55, .82], [2.93, 7.65, .6]], kemudi: [1.52, 2.91, 7.85, 7.98] }],
  roda: { utama: { x: 1.3, s: 3.75, R: .26, W: .16, sa: 3.7, sumur: [.75, 3.72, .25] }, hidung: { s: 1.45, R: .2, W: .12, sa: 1.5 } }, panel: [.9, 1.8, 5.2], pitot: [-4.6, 2.9],
}, (K, J) => { DUA.forEach(([s, n]) => { const p = J.titik(1.05, -10); K.add('gas_' + n, pipa([[s * (p[0] - .06), J.Y(1.0), p[2]], [s * (p[0] + .08), J.Y(1.1), p[2]], [s * (p[0] + .13), J.Y(1.4), p[2] - .03]], .065), KNALPOT); K.add('garis_' + n, tempel(J.B, J.Y(4.6), s > 0 ? -12 : 192, [3.4, .09, .012], { tanam: .3 }), CAT('#a5382a', .7)); }); K.add('corong_dagu', kotak(.22, .36, .1, 0, J.Y(.8), 1.02, .03), J.P); K.add('corong_mulut', kotak(.18, .02, .07, 0, J.Y(.615), 1.02), HITAM); });

/* Ciri: pesawat pengamat ringan sayap tinggi bertopang satu, kaca di sekeliling kabin, kaki pegas ramping, empat tabung roket asap. "Anjing burung" pengarah tembakan di Korea dan Vietnam. P 7,85 × L 10,97 × T 2,22 */
pesawat('pengamat-anjing-burung-50', ['Pengamat pengarah tembakan', KL, 'Cessna O-1 Bird Dog', 1950, [10.97, 7.85, 2.4]], {
  cat: { atas: '#6d7277', bawah: '#6d7277', spinner: '#33362f' }, satuWarna: 1, o: 2.2,
  badan: [[.45, .3, .24, .3, 1.28, 2.6], [.75, .36, .3, .36, 1.28, 3], [1.6, .4, .36, .42, 1.28, 3], [2.8, .42, .38, .44, 1.28, 3], [4.0, .36, .34, .36, 1.32, 3], [5.6, .18, .22, .18, 1.42, 2.6], [7.2, .05, .09, .08, 1.54]],
  kipas: { s: .28, z: 1.28, R: 1.12, n: 2, lebar: .2, spinner: [.16, .34] },
  kursi: [{ s: 2.35, w: .34, depan: .7 }, { s: 3.45, w: .32, peran: 'pengamat', panel: false, tongkat: null }], kanopi: [{ st: [[1.5, .3, 1.66, 3], [1.85, .38, 2.16, 4], [2.4, .4, 2.3, 4.5], [3.4, .38, 2.28, 4.5], [4.1, .32, 2.1, 3.5], [4.7, .2, 1.74]], bingkai: [1.85, 2.75, 3.75], rel: [35] }],
  sayap: { st: [[.03, 1.75, 1.6, 2.32, .11, .02], [2.9, 1.75, 1.6, 2.36, .11, .02], [5.485, 1.95, 1.1, 2.44, .1, .02]], r: .3, ail: [3.1, 5.1, .76], flap: [.5, 3.0, .76] }, ekor: { st: [[.05, 6.3, 1.1, 1.62, .09], [1.6, 6.6, .75, 1.62, .07]], r: .25, elev: [.2, 1.5, 6.95] },
  sirip: [{ st: [[1.5, 7.05, .55], [1.75, 6.2, 1.4], [2.05, 6.6, 1.1], [2.5, 6.95, .8], [2.68, 7.1, .55]], kemudi: [1.52, 2.66, 7.2, 7.25] }],
  roda: { ekor: { s: 7.0, R: .1 }, utama: { jenis: 'sendiri', s: 1.65, R: .27 } }, panel: [.8, 1.4, 5], garis: [[0, 4.2, 6.9]], muatan: [['roket', 2.5, 1.35, 2.0, 2, .45, 0]],
}, (K, J) => {
  DUA.forEach(([s, n]) => { rodaPesawat(K, 'f' + n, s * 1.14, J.Y(1.65), .27, .15, s); K.add('kaki_' + n, `${pipa([[s * .3, J.Y(1.9), .92], [s * .72, J.Y(1.78), .62], [s * 1.04, J.Y(1.65), .27]], .03)} | scale(1,1,1)`, LOGAM); K.add('as_' + n, silinder(.03, .2, s * 1.1, J.Y(1.65), .27, 'x', 10), BESI); });
  tiang(K, J, 'topang', [.4, 2.35, .98], [2.75, 2.35, 2.28], .14, .05, J.A); const g = J.titik(7.0, -90);
});

/* Ciri: "Bebek": mesin DEPAN DAN BELAKANG badan (tarik-dorong), dua batang ekor kurus, sayap tinggi bertopang, jendela besar. Pengarah serangan udara Vietnam. P 9,07 × L 11,63 × T 2,79 */
pesawat('pengamat-tarik-dorong-67', ['Pengamat mesin tarik-dorong', KL, 'Cessna O-2A Skymaster', 1967, [11.63, 9.07, 2.88]], {
  cat: { atas: '#8b9296', bawah: '#a9afb0', spinner: '#33362f' }, k: .3, o: 3.2,
  badan: [[.5, .34, .26, .3, 1.32, 2.6], [.85, .44, .36, .42, 1.32, 3], [1.8, .56, .44, .54, 1.32, 3], [3.2, .6, .52, .56, 1.32, 3], [4.4, .5, .56, .42, 1.42, 2.8], [5.2, .34, .36, .32, 1.62, 2.5], [5.5, .28, .28, .26, 1.66, 2.4]],
  kipas: [{ s: .32, z: 1.32, R: .97, n: 2, lebar: .2, spinner: [.17, .36] }, { s: 5.72, z: 1.66, R: .97, n: 2, lebar: .2, spinner: [.17, .2] }],
  kursi: [{ s: 2.55, w: .54, dampingan: .28, depan: .72 }], kanopi: [{ st: [[1.6, .46, 1.74, 3], [2.0, .55, 2.22, 4], [2.6, .57, 2.42, 4.5], [3.5, .55, 2.4, 4.5], [4.2, .46, 2.24, 3.5], [4.75, .3, 1.96, 2.6]], bingkai: [2.0, 2.95, 3.85], rel: [90, 32] }],
  sayap: { st: [[.03, 2.2, 1.55, 2.42, .12, .02], [2.05, 2.2, 1.55, 2.44, .12, .02], [5.815, 2.45, 1.1, 2.62, .1, .02]], r: .3, ail: [4.2, 5.5, .76], flap: [.7, 1.85, .76] }, ekor: { st: [[.0, 7.75, .95, 1.86, .09], [1.9, 7.75, .95, 1.86, .09]], r: 0, elev: [.05, 1.8, 8.32, 8.32] },
  sirip: [{ x: 1.95, st: [[1.45, 7.75, .7], [1.75, 7.45, 1.35], [2.1, 7.75, 1.15], [2.7, 8.05, .85], [2.86, 8.15, .65]], kemudi: [1.95, 2.84, 8.55, 8.6] }],
  roda: { utama: { x: 1.22, s: 3.95, R: .27, W: .17, xa: .42, sa: 3.8, za: 1.02, pintu: 0 }, hidung: { s: 1.2, R: .21, W: .14, sa: 1.25 } }, muatan: [['tangki', 2.75, 2.1, 2.0, .16, 1.4, '#c9c9c0']], panel: [.9, 1.55, 4.6], pitot: [-5.2, 2.4],
}, (K, J) => { DUA.forEach(([s, n]) => { K.add('batang_' + n, badan([[J.Y(2.85), .03, .04, .04, 2.4], [J.Y(3.4), .11, .12, .12, 2.36], [J.Y(5.5), .09, .1, .1, 2.16], [J.Y(8.0), .05, .07, .07, 1.86], [J.Y(8.6), .02, .03, .03, 1.82]], { xc: s * 1.95, seg: 16 }), J.A); K.add('topang_' + n, tiangLicin([s * .56, J.Y(2.95), 1.12], [s * 1.9, J.Y(2.95), 2.34], .13, .045), J.A); }); K.add('corong_punggung', badan([[J.Y(4.05), .16, .16, .1, 2.36, 3], [J.Y(4.6), .16, .16, .1, 2.2, 3], [J.Y(5.3), .05, .05, .05, 1.98, 3]], { seg: 14 }), J.A); K.add('corong_mulut', kotak(.24, .02, .16, 0, J.Y(4.04), 2.42, .03), HITAM); });

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-baling-12.mjs', ASET);
