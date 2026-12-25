// Kit alutsista: helikopter, bagian 4 (helikopter ringan: pengintai, latih, serang ringan).
import { tulis } from './alat-perang.mjs';
import {
  Lambung, isiKabin, gantungan, JX, JY, JZ, segi, ukur, pendaftar, gab, tumpul, ALU, LENSA, KUNING,
  sayap, sirip, badan, prismaX, prismaY, prismaZ, kotak, silinder, bola, pipa, bubut, bubutY, bubutX, deret, lingkar, lengkung, DUA, CAT, M, hex, P,
  HITAM, BENING, KANVAS, KROM, BESI, SENJATA,
} from './kit-alut-heli-alat.mjs';
const ASET = {};
export const DATA = {};
const aset = pendaftar(ASET, DATA);
const INTAI = 'Helikopter pengintai dan latih';

/* ---------- Alouette III ---------- badan 10,03, rotor Ø 11,02 (3 bilah), tinggi 3,0. Ciri: kabin kaca bulat lebar, mesin turbin TERBUKA di punggung, ekor pipa ramping, dua sirip kecil di ujung stabilo, roda tiga tetap, bumper ekor. */
aset('heli-intai-mesin-terbuka-60', { nama: 'Helikopter pengintai mesin terbuka 1960', kelompok: INTAI, acuan: 'Alouette III (SA 316)', tahun: 1960, ukuran: ukur({ D: 11.02, n: 3, a0: -75, badan: [-3.0, 7.35], T: 3.0 }) }, { cat: '#7b805a', cat2: '#646947', kabin: '#4c4e42' }, K => {
  const lam = new Lambung([[-2.9, .6, .62, 1.45, 2.1], [-2.3, .84, .46, 1.88, 2.3], [-1.6, .98, .42, 2.1, 2.6], [-.6, 1.02, .42, 2.12, 2.8], [.3, .98, .42, 2.06, 2.8], [.75, .8, .55, 1.86, 2.6], [1.15, .42, .95, 1.62, 2.2], [1.6, .2, 1.14, 1.5, 2], [6.7, .1, 1.32, 1.52, 2]], { hidung: [.7, 1.0, 2.1] });
  const pt = [[-.42, .62], [.42, .62], [.42, 1.88], [-.42, 1.88]];
  K.kulitUtama(lam, { t: .035, ruang: [-2.75, .6], dasar: .48, langit: 2.0, bingkaiBahan: K.A, bingkai: .035,
    kaca: [JY([[.03, .72], [.66, .8], [.7, 1.75], [.5, 1.98], [.03, 2.02]], [-3.2, -1.98], { dua: true, r: .1 }), JX([[-1.9, .7], [-1.42, .62], [-1.42, 1.92], [-1.9, 1.9]], [.5, 5]), JX(segi(-1.34, .98, -.52, 1.92), [.5, 5]), JZ(segi(.06, -1.85, .5, -1.2), [1.9, 4], { dua: true })],
    bukaan: [JX(pt, [.5, 5])], garis: { cincin: [2.4, 3.8, 5.2], pintu: [JX([[-1.96, .58], [-.46, .54], [-.46, 1.97], [-1.96, 1.96]], [.4, 5])] } });
  K.pintuGeser(pt, .9, { jendela: [segi(-.32, 1.05, .32, 1.8)] });
  isiKabin(K, { y: [-2.6, .58], z: .52, langit: 2.0, t: .035, kok: { x: .5, y: -1.45, z: .9, panel: [-2.15, .72, 1.12, .8], gaya: 'jarum', kursi: 'polos', konsol: false }, h: .3, bangku: [[-.58, .22, 0], [0, .22, 0], [.58, .22, 0]] });
  // mesin terbuka di punggung: tabung bertingkat, pipa buang, rangka penyangga
  K.add('dek_mesin', kotak(1.2, 1.9, .05, 0, .3, 2.12, .02), K.B);
  K.add('gigi_rumah', bubut([[0, 2.05], [.36, 2.05], [.32, 2.25], [.2, 2.42], [0, 2.45]], 22), CAT('#6e716d', .5, .4));
  K.add('mesin', bubutY([[0, .35], [.16, .35], [.2, .45], [.2, .8], [.25, .84], [.25, 1.2], [.21, 1.26], [.21, 1.55], [.16, 1.62], [0, 1.62]], 0, 0, 2.42, 22), CAT('#8b8b85', .45, .5));
  K.add('mesin_gelang', gab([.55, .7, .95, 1.1, 1.4].map(y => silinder(.262, .03, 0, y, 2.42, 'y', 20))), BESI);
  K.add('knalpot', `${bubutY([[.15, 0], [.18, 0], [.2, .75], [.175, .75], [.15, 0]], 0, 1.6, 2.42, 20)}`, CAT('#5a4a40', .6, .4));
  K.add('mesin_rangka', gab(DUA.flatMap(([s]) => [pipa([[s * .5, .5, 2.13], [s * .2, .55, 2.42]], .018), pipa([[s * .5, 1.15, 2.13], [s * .2, 1.0, 2.42]], .018), pipa([[s * .32, .2, 2.13], [s * .3, .9, 2.24], [s * .22, 1.3, 2.42]], .012)])), K.G);
  DUA.forEach(([s, n]) => {
    K.add(`tangki_${n}`, bubutY([[0, -.02], [.12, 0], [.15, .1], [.15, .5], [.12, .6], [0, .62]], s * .5, -.35, 2.2, 16), K.B);
    K.add(`stabil_${n}`, sayap(s, [[.08, 5.0, .45, 1.44, .1, 0], [1.28, 5.05, .4, 1.44, .1, 0]]), K.A);
    K.add(`sirip_${n}`, sirip([[1.1, 5.12, .4, s * 1.29, .08], [1.9, 5.28, .34, s * 1.29, .08]]), K.B);
    K.roda(`roda_${n}`, s * 1.25, .55, .24, .15, { s, batang: [[[s * .8, .1, .6]], [[s * .78, .6, .66]]], r: .042, peredam: [[s * 1.22, .55, .3], [s * .98, .35, 1.1]] });
  });
  K.rodaTegak('roda_hidung', 0, -2.15, .62, .19, .12, { roda: 1, s: 0, r: .035 });
  K.add('ekor_kotak', silinder(.09, .24, -.08, 6.5, 1.46, 'x', 14), K.G);
  K.add('bumper', pipa(lengkung([[0, 5.9, 1.32], [0, 6.6, .55], [0, 7.2, .65], [0, 7.3, 1.2], [0, 6.75, 1.5]], 4), .018), KUNING);
  K.rotorEkor([-.24, 6.5, 1.46], .955, 3, { s: -1, lebar: .16, a0: 80 });
  K.rotor('rotor', [0, 0, 2.86], 5.51, 3, { a0: -75, arah: -1, lebar: .35, tiang: 2.4, kulai: .038 });
  K.add('derek', `${pipa([[1.0, -.75, 1.95], [1.12, -.75, 2.2], [1.5, -.75, 2.2]], .028)} | add(${silinder(.05, .2, 1.3, -.75, 2.12, 'y', 12)})`, K.G);
  K.pitot(.45, -2.1, .3); K.suar(0, -.6, 2.12, .045); K.lampuNav(1.0, .2, .9); K.sorot(0, -2.6, .45, .08); K.jenjang([[-1.6, .55]], { p: .34 });
});

/* ---------- Gazelle ---------- badan 9,53, rotor Ø 10,5 (3 bilah), tinggi 3,19. Ciri: gelembung kaca depan sangat besar, kipas ekor berselubung bersirip tinggi, kaki ski, bola bidik di atap, tabung rudal antitank di kedua sisi, mesin di punggung berlubang buang serong. */
aset('heli-intai-kipas-ekor-73', { nama: 'Helikopter intai kipas ekor 1973', kelompok: INTAI, acuan: 'SA 342 Gazelle', tahun: 1973, ukuran: ukur({ D: 10.5, n: 3, a0: -75, badan: [-2.85, 6.75], T: 3.19 }) }, { cat: '#727a58', cat2: '#5b4e3c', garis: '#4a4f39', kabin: '#46483e' }, K => {
  const lam = new Lambung([[-2.8, .5, .66, 1.3, 2.1], [-2.2, .78, .5, 1.72, 2.2], [-1.4, .95, .44, 1.98, 2.3], [-.5, 1.0, .42, 2.02, 2.4], [.3, .95, .44, 1.98, 2.5], [1.0, .7, .62, 1.88, 2.4], [1.7, .38, .98, 1.72, 2.2], [2.4, .22, 1.18, 1.6, 2], [5.6, .14, 1.32, 1.6, 2]], { hidung: [.9, .98, 2.1] });
  K.kulitUtama(lam, { t: .03, ruang: [-2.68, .5], dasar: .5, langit: 1.92, bingkaiBahan: K.A, bingkai: .035, loreng: [[CAT('#5b4e3c', .65), K.gumpal(5, [.2, 6], [.6, 1.9], 4, .6)]],
    kaca: [JY([[.025, .68], [.62, .76], [.66, 1.6], [.42, 1.86], [.025, 1.93]], [-3.2, -1.62], { dua: true, r: .12 }), JX([[-1.55, .66], [-.72, .62], [-.72, 1.82], [-1.55, 1.82]], [.5, 5], { r: .1 }), JX(segi(-.6, 1.0, .3, 1.82), [.5, 5], { r: .1 }), JZ(segi(.05, -1.55, .5, -.8), [1.75, 4], { dua: true })],
    garis: { cincin: [1.7, 2.8, 4.2], pintu: [JX([[-1.62, .56], [-.66, .52], [-.66, 1.9], [-1.62, 1.9]], [.4, 5]), JX(segi(1.0, .9, 1.5, 1.4), [.2, 5], { r: .04 })] } });
  isiKabin(K, { y: [-2.55, .48], z: .54, langit: 1.92, t: .03, kok: { x: .42, y: -1.15, z: .81, panel: [-1.9, .72, 1.1, .8], gaya: 'jarum', kursi: 'polos', konsol: false } });
  K.add('bangku_belakang', `${kotak(1.4, .42, .14, 0, .1, .8, .03)} | add(${kotak(1.4, .08, .55, 0, .36, 1.12, .03, [-8, 0, 0])})`, KANVAS);
  K.duduk(.4, .1, .87, 0, 'pasukan kiri', .33); K.duduk(-.4, .1, .87, 0, 'pasukan kanan', .33);
  K.tutup('punggung', new Lambung([[-.55, .26, 1.8, 2.12, 2.6], [0, .4, 1.8, 2.34, 2.8], [.8, .36, 1.8, 2.3, 2.6], [1.5, .2, 1.6, 1.98, 2.4]], { hidung: [.3, 2.0], seg: 22 }).loft());
  K.nasel('mesin', new Lambung([[.35, .22, 1.95, 2.42, 2.2], [.7, .27, 1.88, 2.5, 2.2], [1.5, .27, 1.86, 2.46, 2.2], [1.9, .2, 1.9, 2.32, 2]], { seg: 22 }), { isap: .15, buang: .3, t: .03 });
  K.knalpot('knalpot', 0, 1.8, 2.2, .17, .45, { naik: 40 });
  K.mata('mata', .42, -.7, 2.2, .19, { gantung: -1, bahan: K.A });
  K.ski({ x: 1.0, y0: -2.35, y1: .85, kaki: [-1.35, .3], zBadan: .5, xBadan: .5, r: .035, naik: .22 });
  gantungan(K, .8, 1.42, .15, 1.1, 'tabung2');
  DUA.forEach(([s, n]) => {
    K.add(`stabil_${n}`, sayap(s, [[.1, 4.55, .42, 1.46, .1, 0], [1.05, 4.6, .36, 1.46, .1, 0]]), K.A);
    K.add(`sirip_ujung_${n}`, sirip([[1.2, 4.6, .4, s * 1.06, .08], [1.85, 4.75, .32, s * 1.06, .08]]), K.B);
  });
  K.kipasEkor([0, 5.95, 1.45], .35, { tebal: .28, n: 13, bibir: .14, bahan: K.B, arah: -1, sirip: [sirip([[1.45, 5.35, 1.1, 0, .15], [2.0, 5.75, .85, 0, .15], [3.02, 6.2, .5, 0, .13], [3.12, 6.28, .36, 0, .1]]), sirip([[.85, 5.9, .36, 0, .14], [1.25, 5.6, .8, 0, .2]])] });
  K.rotor('rotor', [0, 0, 2.7], 5.25, 3, { a0: -75, arah: -1, lebar: .3, tiang: 2.25, hub: 'tegar', kulai: .035 });
  K.pitot(.0001, -2.72, .1, { satu: 1, t: .1 }); K.suar(0, .15, 2.33, .04); K.lampuNav(1.0, -.2, .9); K.pisau('antena', [[0, 2.6, 1.58], [0, 3.6, 1.24, -1]], .28, .12);
});

/* ---------- Bo 105 ---------- badan 8,56, rotor Ø 9,84 (4 bilah tanpa engsel), tinggi 3,0. Ciri: kabin lonjong pendek, pantat tumpul berpintu cangkang di bawah tiang ekor yang tinggi, dua mesin di punggung, stabilo bersirip ujung, enam tabung rudal antitank, kaki ski. */
aset('heli-antitank-ringan-79', { nama: 'Helikopter antitank ringan 1979', kelompok: INTAI, acuan: 'MBB Bo 105 PAH-1', tahun: 1979, ukuran: ukur({ D: 9.84, n: 4, a0: 18, badan: [-2.55, 6.95], T: 3.0 }) }, { cat: '#66704f', cat2: '#4c4a3a', garis: '#444a35', kabin: '#3f4137' }, K => {
  const lam = new Lambung([[-2.5, .42, .74, 1.2, 2.3], [-2.0, .62, .58, 1.55, 2.5], [-1.3, .76, .5, 1.98, 2.8], [-.6, .79, .48, 2.08, 3], [1.0, .79, .48, 2.08, 3], [1.5, .74, .62, 2.06, 2.8], [1.95, .6, 1.02, 2.02, 2.4], [2.3, .3, 1.5, 1.96, 2.2], [5.4, .15, 1.62, 1.92, 2.2]], { hidung: [.6, .94, 2.1] });
  const pt = [[-.22, .62], [.55, .62], [.55, 1.82], [-.22, 1.82]];
  K.kulitUtama(lam, { t: .035, ruang: [-2.3, 1.3], dasar: .52, langit: 1.98, loreng: [[CAT('#4c4a3a', .65), K.gumpal(8, [-2, 5.2], [.6, 2], 4, .55)]],
    kaca: [JY([[.05, 1.05], [.56, 1.02], [.6, 1.74], [.45, 1.9], [.05, 1.93]], [-2.6, -1.25], { dua: true, r: .05 }), JY([[.14, .72], [.42, .76], [.44, .98], [.14, .98]], [-2.6, -1.9], { dua: true, r: .05 }), JX([[-1.55, .98], [-.42, .94], [-.42, 1.84], [-1.1, 1.84]], [.4, 5]), JX(segi(.72, 1.1, 1.3, 1.8), [.4, 5])],
    bukaan: [JX(pt, [.4, 5])], garis: { cincin: [2.4, 3.4, 4.4], pintu: [JX([[-1.72, .62], [-.32, .58], [-.32, 1.92], [-1.18, 1.92]], [.3, 5]), JX(segi(1.42, .75, 1.85, 1.9), [.2, 5], { r: .04 })] } });
  K.pintuGeser(pt, .82, { jendela: [segi(-.12, 1.08, .45, 1.74)] });
  isiKabin(K, { y: [-2.1, 1.28], z: .56, langit: 1.98, t: .035, kok: { x: .36, y: -.98, z: .86, panel: [-1.6, .82, 1.16, .9], gaya: 'jarum', kursi: 'polos', konsol: false }, h: .31, bangku: [[-.45, .85, 0], [0, .85, 0], [.45, .85, 0]] });
  K.tutup('punggung', new Lambung([[-.9, .3, 1.95, 2.2, 2.6], [-.3, .5, 1.95, 2.42, 2.8], [.9, .5, 1.95, 2.42, 2.8], [2.0, .4, 1.9, 2.32, 2.6], [2.6, .2, 1.8, 2.06, 2.4]], { hidung: [.4, 2.1] }).loft());
  DUA.forEach(([s, n]) => {
    K.knalpot(`knalpot_${n}`, s * .3, 1.55, 2.36, .11, .4, { yaw: 26, naik: 34 });
    K.add(`isap_${n}`, `${kotak(.04, .5, .16, s * .485, .1, 2.22, .02)}`, HITAM);
    K.add(`stabil_${n}`, sayap(s, [[.1, 4.45, .5, 1.78, .1, 0], [1.2, 4.5, .44, 1.78, .1, 0]]), K.A);
    K.add(`sirip_ujung_${n}`, sirip([[1.45, 4.62, .4, s * 1.21, .08], [1.7, 4.5, .55, s * 1.21, .08], [2.15, 4.66, .36, s * 1.21, .08]]), K.B);
  });
  gantungan(K, .7, 1.3, .55, 1.02, 'tabung4');
  K.mata('mata', .35, -.95, 2.2, .17, { gantung: -1, bahan: K.A });
  K.ski({ x: 1.22, y0: -2.05, y1: 1.05, kaki: [-1.05, .55], zBadan: .55, xBadan: .45, r: .038, naik: .22 });
  K.add('sirip', sirip([[1.6, 4.85, .95, 0, .12], [2.1, 5.3, .72, 0, .13], [2.72, 5.85, .42, 0, .12]]), K.A);
  K.add('bumper', pipa(lengkung([[0, 4.9, 1.62], [0, 5.4, 1.12], [0, 5.8, 1.1]], 3), .016), HITAM);
  K.add('ekor_kotak', silinder(.09, .22, .1, 5.98, 2.46, 'x', 14), K.G);
  K.rotorEkor([.24, 5.98, 2.46], .95, 2, { s: 1, lebar: .18, a0: 60 });
  K.rotor('rotor', [0, 0, 2.86], 4.92, 4, { a0: 18, lebar: .27, tiang: 2.38, hub: 'tegar', kulai: .035, k: 1.15 });
  K.pitot(.25, -1.95, .3, { atas: false }); K.suar(0, 1.1, 2.41, .04); K.lampuNav(.8, .1, .9); K.pisau('antena', [[0, 3.0, 1.95], [0, 3.6, 1.56, -1]], .28, .12); K.sorot(0, -1.7, .54, .07);
});

/* ---------- H145M ---------- badan 11,7, rotor Ø 10,8 (5 bilah tanpa bantalan), tinggi 3,98. Ciri: hidung kaca besar menerus, badan lebih besar, kipas ekor berselubung bersirip tinggi, stabilo bersirip ujung, bola optik di hidung, tabung roket + kanon di palang samping, kaki ski. */
aset('heli-serbaguna-ringan-19', { nama: 'Helikopter serbaguna ringan 2019', kelompok: INTAI, acuan: 'Airbus H145M (D3)', tahun: 2019, ukuran: ukur({ D: 10.8, n: 5, a0: -82, badan: [-3.6, 8.1], T: 3.98 }) }, { cat: '#5e6659', cat2: '#4c5349', garis: '#393e37', kabin: '#33362f' }, K => {
  const lam = new Lambung([[-3.5, .4, .84, 1.26, 2.2], [-2.9, .64, .62, 1.62, 2.4], [-2.1, .82, .52, 2.1, 2.7], [-1.3, .88, .5, 2.28, 3], [1.3, .88, .5, 2.28, 3], [2.0, .8, .68, 2.24, 2.8], [2.6, .6, 1.2, 2.18, 2.4], [3.0, .34, 1.62, 2.12, 2.2], [6.6, .2, 1.72, 2.1, 2.2]], { hidung: [.8, 1.02, 2.1] });
  const pt = [[-.72, .64], [.62, .64], [.62, 2.02], [-.72, 2.02]];
  K.kulitUtama(lam, { ruang: [-3.2, 1.7], dasar: .54, langit: 2.18,
    kaca: [JY([[.04, 1.06], [.66, 1.02], [.7, 1.9], [.55, 2.08], [.04, 2.12]], [-3.7, -1.95], { dua: true, r: .06 }), JY([[.16, .74], [.5, .78], [.52, 1.0], [.16, 1.0]], [-3.6, -2.75], { dua: true, r: .05 }), JX([[-2.42, 1.02], [-.92, .98], [-.92, 2.02], [-1.75, 2.04]], [.45, 5]), JX(segi(.85, 1.12, 1.65, 1.98), [.45, 5], { r: .1 })],
    bukaan: [JX(pt, [.4, 5])], garis: { cincin: [3.1, 4.2, 5.4], pintu: [JX([[-2.6, .66], [-.8, .6], [-.8, 2.12], [-1.82, 2.12]], [.3, 5]), JX(segi(1.85, .85, 2.4, 2.08), [.2, 5], { r: .04 })] } });
  K.pintuGeser(pt, 1.4, { jendela: [segi(-.58, 1.12, .48, 1.94)] });
  isiKabin(K, { y: [-2.9, 1.68], z: .58, langit: 2.18, kok: { x: .42, y: -1.65, z: .98, panel: [-2.35, .9, 1.28, 1.15], atas: [-1.55, 2.06], konsol: true }, bangku: [[-.55, 1.2, 0], [0, 1.2, 0], [.55, 1.2, 0], [-.55, -.3, 180], [0, -.3, 180], [.55, -.3, 180]] });
  K.tutup('punggung', new Lambung([[-1.35, .36, 2.12, 2.44, 2.6], [-.5, .6, 2.12, 2.82, 2.8], [1.2, .62, 2.12, 2.84, 2.8], [2.6, .46, 2.05, 2.66, 2.6], [3.4, .2, 1.95, 2.24, 2.4]], { hidung: [.5, 2.35] }).loft());
  DUA.forEach(([s, n]) => {
    K.knalpot(`knalpot_${n}`, s * .36, 2.1, 2.66, .14, .5, { yaw: 18, naik: 20 });
    K.kisi(`kisi_${n}`, [[s * .61, .25, 2.5]], .012, .26, { n: 7 });
    K.add(`stabil_${n}`, sayap(s, [[.14, 5.45, .55, 1.92, .1, 0], [1.35, 5.52, .46, 1.92, .1, 0]]), K.A);
    K.add(`sirip_ujung_${n}`, sirip([[1.5, 5.7, .4, s * 1.36, .08], [1.85, 5.5, .62, s * 1.36, .08], [2.6, 5.85, .36, s * 1.36, .08]]), K.B);
  });
  K.add('palang_senjata', gab([.05, .6].map(y => pipa([[-1.55, y, .92], [1.55, y, .92]], .035))), K.G);
  K.muat('muat_l', 1.5, .35, .9, 'roket7', { h: .06 }); K.muat('muat_r', -1.5, .35, .9, 'kanon', { h: .06 });
  K.mata('mata', 0, -3.05, .56, .19, { gantung: 1 });
  K.ski({ x: 1.2, y0: -2.75, y1: 1.45, kaki: [-1.5, .85], zBadan: .56, xBadan: .5, r: .042, naik: .24 });
  K.kipasEkor([0, 7.15, 1.95], .5, { tebal: .36, n: 10, bibir: .18, bahan: K.B, sirip: [sirip([[2.0, 6.3, 1.5, 0, .18], [2.55, 6.85, 1.1, 0, .18], [3.8, 7.45, .62, 0, .15], [3.92, 7.55, .45, 0, .1]]), sirip([[1.12, 7.0, .5, 0, .16], [1.65, 6.6, 1.0, 0, .22]])] });
  K.rotor('rotor', [0, 0, 3.35], 5.4, 5, { a0: -82, lebar: .3, tiang: 2.78, hub: 'karet', ujung: 'lancip', kulai: .032 });
  K.pitot(.3, -2.7, .35, { atas: false }); K.suar(0, 1.6, 2.82, .045); K.lampuNav(.89, .1, .95); K.pisau('antena', [[0, 3.8, 2.14], [0, 4.6, 1.64, -1]]); K.wiper(lam, -2.85, -2.35, .2);
  K.gagang('gagang', DUA.flatMap(([s]) => [[s * .9, -1.0, 1.0]]));
});

/* ---------- Fennec ---------- badan 10,93, rotor Ø 10,69 (3 bilah), tinggi 3,34. Ciri: hidung membulat menurun, satu mesin berselubung persegi di punggung dengan pipa buang di belakang, tiang ekor lancip menerus, stabilo lurus sederhana, sirip atas-bawah sapuan, kaki ski, kanon + roket. */
aset('heli-serang-ringan-90', { nama: 'Helikopter serang ringan 1990', kelompok: INTAI, acuan: 'AS550 Fennec', tahun: 1990, ukuran: ukur({ D: 10.69, n: 3, a0: -75, badan: [-3.35, 7.6], T: 3.34 }) }, { cat: '#6f7a66', cat2: '#59624f', garis: '#434a3d', kabin: '#3a3d36' }, K => {
  const lam = new Lambung([[-3.3, .4, .86, 1.24, 2.1], [-2.8, .64, .64, 1.5, 2.3], [-2.1, .84, .52, 1.88, 2.5], [-1.3, .93, .48, 2.1, 2.8], [.2, .93, .48, 2.12, 2.9], [.9, .82, .58, 2.06, 2.7], [1.7, .52, .92, 1.94, 2.4], [2.6, .32, 1.18, 1.82, 2.2], [6.4, .13, 1.52, 1.8, 2]], { hidung: [.75, 1.02, 2.1] });
  const pt = [[-.55, .6], [.42, .6], [.42, 1.88], [-.55, 1.88]];
  K.kulitUtama(lam, { t: .035, ruang: [-3.0, .72], dasar: .52, langit: 2.02,
    kaca: [JY([[.04, 1.0], [.64, .98], [.66, 1.74], [.48, 1.93], [.04, 1.96]], [-3.4, -1.78], { dua: true, r: .06 }), JX([[-2.28, .98], [-.75, .92], [-.75, 1.88], [-1.62, 1.9]], [.45, 5])],
    bukaan: [JX(pt, [.4, 5])], garis: { cincin: [1.8, 2.8, 4, 5.2], pintu: [JX([[-2.42, .62], [-.64, .56], [-.64, 1.98], [-1.7, 1.98]], [.3, 5]), JX(segi(.95, .85, 1.5, 1.5), [.2, 5], { r: .04 })] } });
  K.pintuGeser(pt, 1.02, { jendela: [segi(-.42, 1.02, .3, 1.8)] });
  isiKabin(K, { y: [-2.75, .7], z: .56, langit: 2.02, t: .035, kok: { x: .42, y: -1.5, z: .88, panel: [-2.25, .78, 1.12, .8], gaya: 'jarum', kursi: 'polos', konsol: false }, h: .3, bangku: [[-.58, .3, 0], [-.05, .3, 0], [.5, .3, 0]] });
  K.tutup('punggung', new Lambung([[-.85, .26, 2.0, 2.24, 2.8], [-.2, .42, 2.0, 2.52, 3.2], [1.0, .42, 2.0, 2.54, 3.4], [2.0, .3, 1.85, 2.38, 3], [2.3, .24, 1.85, 2.3, 2.8]], { hidung: [.35, 2.15] }).loft());
  K.knalpot('knalpot', 0, 2.2, 2.15, .15, .4, { naik: 12 });
  DUA.forEach(([s, n]) => { K.add(`isap_${n}`, kotak(.03, .5, .2, s * .42, .4, 2.3, .02), HITAM); K.kisi(`kisi_${n}`, [[s * .425, 1.15, 2.28]], .012, .22, { n: 5 }); });
  K.add('stabil', gab(DUA.map(([s]) => sayap(s, [[.08, 5.0, .5, 1.7, .1, 0], [1.28, 5.02, .44, 1.7, .1, 0]]))), K.A);
  K.add('sirip', sirip([[1.6, 5.8, .8, 0, .11], [2.0, 6.15, .62, 0, .12], [3.0, 6.9, .36, 0, .11]]), K.B);
  K.add('sirip_bawah', sirip([[.95, 6.65, .3, 0, .1], [1.65, 5.95, .6, 0, .12]]), K.B);
  K.add('ekor_kotak', silinder(.085, .22, -.08, 6.65, 1.95, 'x', 14), K.G);
  K.rotorEkor([-.22, 6.65, 1.95], .93, 2, { s: -1, lebar: .18, a0: 55 });
  K.add('palang_senjata', gab([-.2, .35].map(y => pipa([[-1.5, y, .82], [1.5, y, .82]], .032))), K.G);
  K.muat('muat_l', 1.42, .1, .82, 'roket7', { h: .06 }); K.muat('muat_r', -1.42, .1, .82, 'kanon', { h: .06 });
  K.ski({ x: 1.08, y0: -2.55, y1: 1.05, kaki: [-1.35, .55], zBadan: .54, xBadan: .5, r: .04, naik: .24 });
  K.rotor('rotor', [0, 0, 2.95], 5.345, 3, { a0: -75, arah: -1, lebar: .35, tiang: 2.45, hub: 'karet', kulai: .036 });
  K.pitot(.3, -2.6, .3, { atas: false }); K.suar(0, 3.2, 1.78, .04); K.lampuNav(1.3, 5.2, 1.7); K.pisau('antena', [[0, 3.8, 1.78], [0, 3.6, 1.3, -1]], .28, .12); K.sorot(0, -2.3, .5, .07);
});

/* ---------- OH-58D ---------- badan 10,48, rotor Ø 10,67 (4 bilah), tinggi 3,93 (sampai bola). Ciri: BOLA BIDIK di atas rotor, hidung lancip berkaca datar kecil, badan ramping sempit, tiang ekor lancip bersirip tengah, rudal + roket di samping, kaki ski. */
aset('heli-pengintai-bola-tiang-85', { nama: 'Helikopter pengintai bola tiang 1985', kelompok: INTAI, acuan: 'OH-58D Kiowa Warrior', tahun: 1985, ukuran: ukur({ D: 10.67, n: 4, a0: 18, badan: [-3.3, 7.5], T: 3.93 }) }, { cat: '#5b6350', cat2: '#4a5141', garis: '#373d30', kabin: '#33362f' }, K => {
  const lam = new Lambung([[-3.2, .32, .82, 1.14, 2.2], [-2.7, .54, .62, 1.36, 2.4], [-2.05, .7, .54, 1.72, 2.6], [-1.45, .76, .5, 2.04, 3], [.2, .76, .5, 2.08, 3], [.9, .66, .6, 2.02, 2.8], [1.7, .42, .92, 1.88, 2.4], [2.5, .27, 1.16, 1.76, 2.2], [6.6, .11, 1.5, 1.72, 2]], { hidung: [.6, .96, 2.1] });
  const pd = [[-1.72, .6], [-.72, .57], [-.72, 1.9], [-1.32, 1.9]], bl = [[-.6, .57], [.22, .58], [.22, 1.88], [-.6, 1.9]];
  K.kulitUtama(lam, { t: .035, ruang: [-2.9, .7], dasar: .52, langit: 1.96,
    kaca: [JY([[.05, 1.32], [.5, 1.28], [.53, 1.78], [.42, 1.88], [.05, 1.9]], [-3.0, -1.4], { dua: true, r: .04 }), JY([[.12, .66], [.4, .7], [.42, .9], [.12, .9]], [-3.2, -2.3], { dua: true, r: .05 })],
    bukaan: [JX(pd, [.4, 5]), JX(bl, [.4, 5])], garis: { cincin: [.95, 1.8, 2.9, 4.1, 5.3], pintu: [JX(segi(1.05, .9, 1.55, 1.5), [.2, 5], { r: .04 })] } });
  isiKabin(K, { y: [-2.7, .68], z: .56, langit: 1.96, t: .035, kok: { x: .36, y: -1.2, z: .9, panel: [-1.85, .8, 1.26, 1.0], kursi: 'polos', konsol: false } });
  // rak elektronik di ruang belakang (pengganti kursi)
  K.add('rak', `${kotak(1.05, .55, .85, 0, .2, 1.0, .03)}`, K.D); K.ulang('rak_kotak', kotak(.3, .03, .3, 0, 0, 0, .02), [-.34, 0, .34].flatMap(x => [.82, 1.2].map(z => [x, -.085, z])), HITAM);
  K.tutup('punggung', new Lambung([[-.95, .26, 1.95, 2.2, 2.4], [-.2, .42, 1.95, 2.5, 2.6], [.9, .42, 1.95, 2.52, 2.8], [1.9, .3, 1.8, 2.24, 2.4], [2.5, .16, 1.7, 1.92, 2.2]], { hidung: [.4, 2.1] }).loft());
  DUA.forEach(([s, n]) => { K.add(`isap_${n}`, kotak(.03, .36, .24, s * .4, .1, 2.24, .02), HITAM); K.kisi(`kisi_${n}`, [[s * .425, .85, 2.24]], .012, .24, { n: 6 }); });
  K.knalpot('knalpot', 0, 1.35, 2.42, .15, .45, { naik: 38 });
  K.add('stabil', gab(DUA.map(([s]) => sayap(s, [[.08, 4.3, .5, 1.62, .1, 0], [.98, 4.35, .42, 1.62, .1, 0]]))), K.A);
  K.add('sirip', sirip([[1.6, 5.9, .75, 0, .11], [2.6, 6.75, .42, 0, .11]]), K.A);
  K.add('sirip_bawah', sirip([[.8, 6.5, .38, 0, .1], [1.6, 6.05, .7, 0, .11]]), K.A);
  K.add('bumper', pipa([[0, 6.6, .85], [0, 6.75, .6], [0, 6.95, .58]], .016), HITAM);
  K.add('ekor_kotak', silinder(.085, .22, .1, 6.68, 1.64, 'x', 14), K.G);
  K.rotorEkor([.24, 6.68, 1.64], .825, 2, { s: 1, lebar: .16, a0: 65 });
  DUA.forEach(([s, n]) => K.add(`palang_${n}`, gab([.0, .42].map(y => pipa([[s * .7, y, .82], [s * 1.12, y, 1.02], [s * 1.35, y, 1.02]], .03))), K.G));
  K.muat('muat_l', 1.32, .2, 1.02, 'rudal2', { h: .1 }); K.muat('muat_r', -1.32, .2, 1.02, 'roket7', { h: .1 });
  K.ski({ x: 1.0, y0: -2.35, y1: .95, kaki: [-1.3, .45], zBadan: .54, xBadan: .44, r: .038, naik: .24 });
  K.rotor('rotor', [0, 0, 2.98], 5.335, 4, { a0: 18, lebar: .24, tiang: 2.45, hub: 'tegar', kulai: .034 });
  // bola bidik di atas tiang rotor (tidak ikut berputar)
  K.add('bola_tiang', silinder(.05, .4, 0, 0, 3.25, 'z', 14), K.G);
  K.add('bola_kulit', `${bola(.33, .33, .31, 0, 0, 3.61, 30)} | cut(${gab([kotak(.2, .3, .2, .12, -.34, 3.62, .03), kotak(.16, .3, .15, -.13, -.34, 3.62, .03)])})`, K.B);
  K.add('bola_kaca', `${gab([kotak(.2, .02, .2, .12, -.235, 3.62, .008), kotak(.16, .02, .15, -.13, -.235, 3.62, .008)])}`, LENSA);
  K.add('bola_garis', silinder(.335, .02, 0, 0, 3.48, 'z', 30), K.G);
  K.pitot(.25, -2.5, .3, { atas: false }); K.suar(0, 3.0, 1.7, .04); K.lampuNav(.77, .05, .8); K.pisau('antena', [[0, 3.6, 1.7], [0, 3.4, 1.26, -1]], .28, .12);
  K.add('pemotong_kawat', prismaX([[-1.75, 1.88], [-1.45, 2.04], [-1.5, 2.36]], -.015, .015), HITAM);
});

/* ---------- Lynx laut ---------- badan 13,3, rotor Ø 12,8 (4 bilah ujung dayung), tinggi 3,67. Ciri: ujung bilah DAYUNG lebar, radom menonjol di hidung, sirip ekor sapuan tinggi dengan satu stabilo di puncak kanan, rudal antikapal di samping, roda tiga tetap, warna abu laut. */
aset('heli-laut-bilah-dayung-88', { nama: 'Helikopter laut bilah dayung 1988', kelompok: 'Helikopter laut', acuan: 'Westland Lynx HAS.8 / Super Lynx', tahun: 1988, ukuran: ukur({ D: 12.8, n: 4, a0: 18, badan: [-4.5, 8.85], T: 3.7 }) }, { cat: '#87909a', cat2: '#727b85', garis: '#565e67', kabin: '#3f4447' }, K => {
  const lam = new Lambung([[-4.0, .44, .74, 1.24, 2.4], [-3.5, .66, .6, 1.52, 2.6], [-2.7, .85, .52, 2.0, 3], [-2.0, .9, .5, 2.18, 3.4], [1.3, .9, .5, 2.18, 3.4], [2.1, .76, .74, 2.14, 3], [3.0, .46, 1.12, 2.04, 2.6], [6.6, .22, 1.44, 1.9, 2.3], [7.3, .15, 1.52, 1.88, 2.2]], { hidung: [.5, .98, 2.2] });
  const pt = [[-1.15, .64], [.35, .64], [.35, 1.95], [-1.15, 1.95]];
  K.kulitUtama(lam, { ruang: [-3.55, 1.35], dasar: .54, langit: 2.1,
    kaca: [JY([[.05, 1.2], [.66, 1.16], [.7, 1.86], [.56, 1.98], [.05, 2.02]], [-4.0, -2.4], { dua: true, r: .05 }), JX([[-2.95, 1.12], [-1.45, 1.08], [-1.45, 1.94], [-2.3, 1.96]], [.45, 5])],
    bukaan: [JX(pt, [.4, 5])], garis: { cincin: [2.2, 3.2, 4.6, 6], pintu: [JX([[-3.05, .66], [-1.34, .62], [-1.34, 2.03], [-2.36, 2.03]], [.3, 5]), JX(segi(2.3, 1.1, 2.85, 1.6), [.2, 5], { r: .04 })] } });
  K.pintuGeser(pt, 1.55, { jendela: [segi(-1.0, 1.12, -.45, 1.85), segi(-.3, 1.12, .22, 1.85)] });
  isiKabin(K, { y: [-3.4, 1.33], z: .58, langit: 2.1, kok: { x: .42, y: -2.05, z: .96, panel: [-2.75, .88, 1.28, 1.15], gaya: 'jarum', atas: [-1.95, 1.98] }, bangku: [[-.5, .9, 0], [0, .9, 0], [.5, .9, 0]] });
  K.add('radom', `${new Lambung([[-4.55, .22, .66, .96, 2.2], [-4.3, .4, .52, 1.12, 2.4], [-3.95, .47, .5, 1.18, 2.6], [-3.7, .47, .54, 1.18, 2.6]], { hidung: [.15, .82, 2, .4], seg: 22 }).loft()}`, K.B);
  K.tutup('punggung', new Lambung([[-1.6, .4, 2.05, 2.38, 2.8], [-.6, .6, 2.05, 2.72, 3], [1.4, .62, 2.05, 2.74, 3], [2.8, .4, 1.9, 2.5, 2.8], [3.6, .2, 1.8, 2.1, 2.4]], { hidung: [.5, 2.25] }).loft());
  DUA.forEach(([s, n]) => {
    K.add(`isap_${n}`, kotak(.03, .3, .3, s * .6, -.35, 2.42, .03), HITAM); K.kisi(`kisi_${n}`, [[s * .625, .9, 2.42]], .012, .26, { n: 7 });
    K.knalpot(`knalpot_${n}`, s * .42, 2.05, 2.42, .16, .6, { yaw: 32 });
    K.roda(`roda_${n}`, s * 1.32, .95, .27, .17, { s, batang: [[[s * .75, .55, .62]], [[s * .78, 1.35, .66]]], r: .048, peredam: [[s * 1.28, .95, .34], [s * .93, .95, 1.3]] });
    K.add(`palang_${n}`, gab([-.55, -.15].map(y => pipa([[s * .82, y - 1.1 + 1.6, .82], [s * 1.45, y + .5, .98]], .032))), K.G);
    K.rudalan(`rudal_${n}`, [[s * 1.3, -.1, .78], [s * 1.62, -.1, .82]], .125, 2.4, { bahan: CAT('#d4d5cf', .5), hidung: 'kaca', sirip: .16 });
  });
  K.rodaTegak('roda_hidung', 0, -2.75, .66, .19, .12, { roda: 2, r: .04 });
  K.add('sirip', sirip([[1.5, 6.6, 1.5, 0, .13], [2.1, 7.05, 1.15, 0, .13], [3.2, 7.75, .75, 0, .13], [3.3, 7.85, .55, 0, .1]]), K.A);
  K.add('stabil', sayap(-1, [[.03, 7.75, .7, 3.12, .11, 0], [1.75, 7.95, .5, 3.12, .1, 0]]), K.A);
  K.add('ekor_kotak', silinder(.11, .28, 0.13, 7.68, 2.6, 'x', 14), K.G);
  K.rotorEkor([.3, 7.68, 2.6], 1.18, 4, { s: 1, lebar: .18, a0: 25 });
  K.rotor('rotor', [0, 0, 3.32], 6.4, 4, { a0: 18, lebar: .39, tiang: 2.68, hub: 'tegar', ujung: 'dayung', kulai: .034 });
  K.mata('mata', 0, -3.55, 1.62, .15, { gantung: -1 });
  K.pitot(.35, -3.2, .3); K.suar(0, 1.8, 2.71, .045); K.lampuNav(.91, .8, 1.5); K.pisau('antena', [[0, 4.2, 1.98], [0, 5.2, 1.36, -1]]); K.wiper(lam, -3.35, -2.9, .22);
  K.add('derek', `${pipa([[-.9, -.6, 2.08], [-1.02, -.6, 2.32], [-1.42, -.6, 2.32]], .03)} | add(${silinder(.055, .2, -1.2, -.6, 2.24, 'y', 12)})`, K.G);
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-heli-4.mjs', ASET);
