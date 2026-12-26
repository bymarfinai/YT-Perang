// Kit alutsista: tank Perang Dunia I, antarperang, dan Perang Dunia II. Alat bentuknya di kit-alut-tank-alat.mjs.
// Pakai: node tools/forma/kit-alut-tank.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci>
// Ukuran acuan tanpa antena & senapan atap; panjang termasuk laras. Tanpa lambang, angka, tulisan.
import * as A from './kit-alut-tank-alat.mjs';
const { Tank, pendaftar, kaki, lambung, spatbor, rok, kisi, bak, garis, baut, menaraCor, menaraLas, cincin, larasTank, mantel, palkaTank, kubah, periskopLuar, asap, senapanAtap, rakMenara, lampu, lampuBelakang,
  kaitTank, kabel, perkakas, drum, balok, bata, sangkar, knalpot, pegangan2, satukan, lingkar, deret, DUA, kotak, silinder, bola, pipa, prismaX, prismaY, prismaZ, pita, loftZ, loftTelur, bubut, bubutY, cr, rrect, f, P,
  CAT, KARET, BESI, BAJA_TUA, HITAM, SENJATA, KROM, KACA, LAMPU, GAGANG, KANVAS, KANVAS_TUA, KULIT, KAYU, M, hex, senapanMesin, gulungan, antena, potong, jeriken, tigaSisi, cermin, tulis } = A;
import { berongga, ISI_TITIK } from './kit-alut-tank-6.mjs';
export const ASET = {};
export const DATA = {};
const T = pendaftar(ASET, DATA);
const PD1 = 'Tank Perang Dunia I', AWAL = 'Tank antarperang', PD2 = 'Tank Perang Dunia II', SERBU = 'Penghancur tank dan meriam serbu';

/* ---------- TANK KECIL BERMENARA 1917 ---------- acuan Renault FT. P 5,0 (dengan ekor) × L 1,74 × T 2,14.
   Ciri: roda depan besar di hidung, rangka roda samping penuh, menara putar kecil segi delapan berkubah jamur, ekor parit di belakang. */
T('tank-ringan-menara-17', { nama: 'Tank kecil bermenara 1917', kelompok: PD1, acuan: 'Renault FT-17', tahun: 1917, ukuran: [1.74, 5.0, 2.14] }, ['#6f7048', '#5b5b3b', '#8a7444', '#4b5138'], K => {
  K.luas = [-2, 1.8, .7, 1.9];
  const zt = 1.42;
  lambung(K, { sisi: [[-1.42, .62], [-1.2, .42], [1.5, .42], [2.0, .8], [2.02, 1.12], [1.2, 1.28], [.62, zt], [-.62, zt], [-.78, 1.2], [-1.72, .86]], tampang: [[.4, 0], [.4, .95], [.5, 1.1], [.5, 3]] });
  // rangka samping memanjang tempat roda jalan
  DUA.forEach(([s]) => {
    K.add('rangka', `${prismaX([[-1.55, .55], [-1.25, .38], [1.35, .38], [1.7, .55], [1.35, .78], [-1.2, .78]], s * .69 - .11, s * .69 + .11)} | bevel(sharp,0.012)`, K.W.b);
    K.add('lengan_roda', prismaX([[-1.78, .5], [-1.62, .42], [1.72, .42], [1.72, .56], [-1.5, .62], [-1.72, .72]], s * .86 - .012, s * .86 + .012), K.W.a);
    baut(K, 'keling_rangka', deret(-1.4, 1.6, 12).map(y => [s * .874, y, .5]), .016, 'x');
    K.add('per', `${silinder(.05, .5, s * .7, -.75, .98, 'y', 12)} | add(${silinder(.03, .8, s * .7, -.7, .98, 'y', 8)})`, BESI);
    K.add('tiang_rol', `${kotak(.04, .06, .5, s * .62, -.45, 1.0)} | add(${kotak(.04, .06, .5, s * .62, .75, 1.0)})`, K.W.c);
  });
  kaki(K, { x: .69, w: .32, R: .1, lebar: .2, ban: 0, roda: deret(-1.15, 1.3, 8), gigi: [1.78, .68, .28], pemalas: [-1.72, .62, .5], idler: { isi: .65, gaya: 'jari', n: 8, ban: .08, cat: KAYU, dobel: false }, rol: deret(-1.0, 1.1, 5).map(y => [y, 1.1]), rr: .05, pola: 'pelat', pitch: .22, t: .045, lengan: '', bb: .42, dobel: false, kendur: .01 });
  baut(K, 'keling_sisi', DUA.flatMap(([s]) => deret(-.5, 1.6, 9).map(y => [s * .505, y, 1.14 - Math.max(0, y - 1.1) * .1])), .017, 'x');
  // pintu sopir dua daun depan + celah intip
  K.add('pintu_sopir', `${kotak(.36, .04, .42, -.19, -.7, 1.2, .01, [-14, 0, 0])} | add(${kotak(.36, .04, .42, .19, -.7, 1.2, .01, [-14, 0, 0])})`, K.W.b);
  K.add('engsel_sopir', `${silinder(.018, .3, -.38, -.72, 1.2, 'z', 8)} | add(${silinder(.018, .3, .38, -.72, 1.2, 'z', 8)})`, BESI);
  K.add('celah_sopir', `${kotak(.14, .06, .025, -.19, -.725, 1.3)} | add(${kotak(.14, .06, .025, .19, -.725, 1.3)})`, HITAM);
  kisi(K, 'kisi', { y: 1.35, z: 1.245, w: .6, d: .5, n: 6, rx: -12 });
  K.add('knalpot', `${silinder(.075, .8, .56, .75, 1.02, 'y', 14)} | add(${pipa([[.56, 1.15, 1.02], [.56, 1.35, 1.02], [.54, 1.5, 1.1]], .03)})`, BAJA_TUA);
  // ekor parit
  K.add('ekor', `${prismaX([[1.95, .74], [2.2, .7], [2.72, .52], [2.92, .6], [2.75, .66], [2.2, .9], [1.95, .92]], -.3, .3)} | cut(${kotak(.36, .6, 1, 0, 2.35, .7)})`, K.W.b);
  K.add('ekor_batang', `${pipa([[-.28, 1.7, 1.2], [-.28, 2.7, .6]], .022)} | add(${pipa([[.28, 1.7, 1.2], [.28, 2.7, .6]], .022)})`, BESI);
  kaitTank(K, 'kait', [[-.25, -1.6, .78], [.25, -1.6, .78]]);
  // menara segi delapan berkeling
  const yc = 0, zr = zt + .03, seg8 = (r, dy = 0) => lingkar(8, r, (a, b) => [a, b + yc + dy], Math.PI / 8);
  K.part('menara', [0, yc, zr], ['y', -3.14, 3.14], () => {
    cincin(K, yc, zr, .47, .06);
    K.kulitC('cangkang', `${loftZ([[zr + .03, seg8(.53)], [zr + .5, seg8(.44)]])} | bevel(sharp,0.01)`);
    baut(K, 'keling', lingkar(24, .505, (a, b) => [a, b + yc, zr + .07]), .014, 'z');
    K.add('kubah_jamur', `${bubut([[0, -.1], [.24, -.1], [.24, .06], [.3, .07], [.27, .13], [.12, .19], [0, .2]], 22)} | move${P(0, yc + .03, zr + .56)}`, K.W.b);
    K.add('celah', satukan([kotak(.16, .03, .022, -.24, -.415 + yc, zr + .36, 0, [0, 0, -28]), kotak(.03, .16, .022, .47, yc, zr + .36), kotak(.03, .16, .022, -.47, yc, zr + .36)]), HITAM);
    palkaTank(K, 'pintumenara', { x: 0, y: yc + .455, z: zr + .28, a: .2, b: .17, rx: -76, engsel: 'r', bantal: false });
    K.part('laras', [0, yc - .42, zr + .27], ['x', -.4, .25], () => {
      K.add('dudukan', `${bola(.17, .1, .17, 0, yc - .44, zr + .27)} | add(${kotak(.34, .06, .34, 0, yc - .42, zr + .27, .01)})`, K.W.b);
      larasTank(K, { y: yc - .5, z: zr + .27, L: .52, r0: .055, r1: .036, bahan: SENJATA });
    });
  });
  K.lubangi('cangkang', silinder(.33, .45, 0, yc + .06, zr + .255, 'z', 24)); K.titik.duduk = [[0, .84, -(yc + .13), 0, 'penembak', { lantai: .42, maju: 0 }]];
  A.dudukDalam(K, 0, -.36, 1.42, .42, ['lambung']);
});

/* =====================================================================================================
   KELUARGA JERMAN PD II
   ===================================================================================================== */
/** lambung Jerman bersisi tegak (Pz III/IV, StuG): bak bawah sempit + kotak atas selebar rantai, hidung bertingkat */
/* ---------- TANK SEDANG 1941 ---------- acuan Panzer III Ausf. J/L. P 6,28 × L 2,95 × T 2,50. Ciri: 6 roda kecil rapat + 3 rol atas, roda gigi depan, hidung bertingkat, menara segi berkotak perkakas di belakang, kubah komandan silinder. */
T('tank-sedang-ramping-41', { nama: 'Tank sedang gurun 1941', kelompok: PD2, acuan: 'Panzer III Ausf. L', tahun: 1941, ukuran: [2.95, 6.28, 2.5] }, ['#b39b69', '#9c875a'], K => {
  const zt = 1.66;
  lambung(K, { nama: 'bak', sisi: [[-2.62, .62], [-2.35, .4], [2.3, .4], [2.72, .78], [2.72, 1.12], [-2.2, 1.12], [-2.76, .92]], tampang: [[.93, 0], [.93, 3]], belang: false, bahan: K.W.b });
  lambung(K, { sisi: [[-2.25, 1.0], [-1.6, 1.22], [-1.5, zt], [.95, zt], [1.05, 1.62], [2.55, 1.48], [2.72, 1.05], [2.7, .98], [-2.2, .98]], tampang: [[.93, 0], [.93, 1.08], [1.0, 1.09], [1.0, 3]], denah: null });
  lambung(K, { nama: 'kotak_atas', sisi: [[-1.52, 1.12], [-1.46, zt], [.98, zt - .002], [1.02, 1.12]], tampang: [[1.32, 0], [1.32, 1.3], [1.26, 3]] });
  spatbor(K, { x0: .94, x1: 1.46, y0: -2.45, y1: 2.55, z: 1.13, depan: [.3, .22], belakang: [.2, .2] });
  kaki(K, { x: 1.25, w: .4, R: .25, lebar: .24, roda: deret(-1.72, 1.42, 6), gigi: [-2.3, .72, .32], pemalas: [2.22, .66, .33], idler: { gaya: 'jari', n: 8 }, rol: [[-1.35, .93], [-.1, .95], [1.15, .93]], pola: 'gerigi', pitch: .12, gaya: 'cekung', bb: .93 });
  // pelat depan: celah sopir, senapan bola, palka rem, sepatu rantai cadangan, lampu
  K.add('celah_sopir', `${kotak(.36, .08, .16, -.5, -1.58, 1.45, .02, [-13, 0, 0])}`, K.W.b); K.add('celah_sopir_kaca', kotak(.2, .02, .035, -.5, -1.63, 1.44), HITAM);
  K.add('bola_mg', `${bola(.11, .11, .11, .55, -1.56, 1.44)} | add(${silinder(.16, .05, .55, -1.55, 1.44, 'y', 20)})`, K.W.b); K.add('bola_mg_laras', silinder(.022, .3, .55, -1.76, 1.44, 'y', 10), SENJATA);
  palkaTank(K, 'palkaremr', { x: .5, y: -1.92, z: 1.13, a: .27, b: .2, rx: 18.5, engsel: 'r', bantal: false }); palkaTank(K, 'palkareml', { x: -.5, y: -1.92, z: 1.13, a: .27, b: .2, rx: 18.5, engsel: 'l', bantal: false });
  K.ulang('sepatu_cadangan', kotak(.38, .1, .04, 0, 0, 0, .01), deret(-.22, .22, 3).flatMap(u => [-.42, 0, .42].map(x => [x, -2.7 + u * .3, .8 + u * .55])), BESI, Array(9).fill([28, 0, 0]));
  lampu(K, 'lampu', [[-1.2, -2.35, 1.27], [1.2, -2.35, 1.27]], .085, { jaga: false });
  kaitTank(K, 'kait', [[-.6, -2.66, .66], [.6, -2.66, .66]]); kaitTank(K, 'kait_belakang', [[-.6, 2.74, .7], [.6, 2.74, .7]], 1);
  // geladak mesin: 4 palka berventilasi, saluran udara samping, knalpot, peti asap
  DUA.forEach(([s]) => { kisi(K, 'kisi', { x: s * .45, y: 1.45, z: 1.595, w: .62, d: .42, n: 6, rx: -5 }); kisi(K, 'kisi_b', { x: s * .45, y: 2.05, z: 1.54, w: .62, d: .42, n: 6, rx: -5 });
    K.add('saluran', `${prismaX([[1.12, 1.13], [2.3, 1.13], [2.3, 1.4], [1.12, 1.52]], s * 1.13 - .12, s * 1.13 + .12)} | bevel(sharp,0.015)`, K.W.a); });
  K.add('knalpot', `${silinder(.11, 1.1, 0, 2.86, 1.0, 'x', 18)} | add(${pipa([[-.4, 2.72, .85], [-.4, 2.86, .85], [-.4, 2.9, 1.0]], .04)}) | add(${pipa([[.4, 2.72, .85], [.4, 2.86, .85], [.4, 2.9, 1.0]], .04)})`, BAJA_TUA);
  bak(K, 'bak', [[1.2, .1, 1.13, .3, .6, .2], [-1.2, 1.0, 1.13, .3, .3, .18]]); perkakas(K, 'alat', -1.2, -.6, 1.15); jeriken(K, 'jeriken', 1.2, -.55, 1.37, K.W.b); jeriken(K, 'jeriken_b', 1.2, -1.0, 1.37, K.W.c);
  kabel(K, 'kabel', [[1.2, .5, 1.17], [1.24, 1.0, 1.17], [1.38, 1.6, 1.17], [1.38, 2.3, 1.17]]); antena(K, 'antena', 1.36, .75, 1.3, 1.9);
  lampuBelakang(K, [[-1.2, 2.6, 1.27]]);
  // menara
  const yc = -.32, zr = zt + .02;
  K.part('menara', [0, yc, zr], ['y', -3.14, 3.14], () => {
    cincin(K, yc, zr, .8, .06);
    menaraLas(K, [[zr + .03, [[.62, yc - .98], [.84, yc - .5], [.9, yc + .25], [.62, yc + .78], [.0, yc + .82]]], [zr + .5, [[.55, yc - .82], [.7, yc - .5], [.74, yc + .2], [.52, yc + .68], [.0, yc + .7]]]]);
    K.add('bak_belakang', `${prismaZ([[-.66, yc + .74], [-.5, yc + 1.22], [.5, yc + 1.22], [.66, yc + .74]], zr + .08, zr + .4)} | bevel(sharp,0.02)`, K.W.a); K.add('bak_belakang_tutup', prismaZ([[-.69, yc + .74], [-.52, yc + 1.25], [.52, yc + 1.25], [.69, yc + .74]], zr + .37, zr + .43), K.W.b);
    DUA.forEach(([s, n]) => { A.pintuTegak(K, 'pintu' + n, { x: s * .815, y: yc + .0, z: zr + .27, w: .42, t: .36, sisi: n, engsel: 1, miring: -18, celah: true }); });
    kubah(K, 'palkak', { x: 0, y: yc + .5, z: zr + .48, r: .3, t: .24, kaca: 5 });
    periskopLuar(K, 'periskop', [[.4, yc - .3, zr + .5]]); K.add('kipas', `${bubut([[0, 0], [.14, 0], [.14, .05], [.07, .09], [0, .09]], 18)} | move${P(-.35, yc - .3, zr + .49)}`, K.W.b);
    asap(K, 'asap', .88, yc - .55, zr + .3, 1, { n: 3, arah: 20 }); asap(K, 'asap_b', -.88, yc - .55, zr + .3, -1, { n: 3, arah: 20 });
    gulungan(K, 'terpal', 0, yc + 1.0, zr + .52, 1.0, .09);
    K.part('laras', [0, yc - .92, zr + .27], ['x', -.35, .12], () => {
      K.add('mantel', `${kotak(.98, .34, .36, 0, yc - 1.0, zr + .27, .05)}`, K.W.a); K.add('mantel_tabung', `${silinder(.14, .2, 0, yc - 1.24, zr + .27, 'y', 20)} | add(${kotak(.3, .12, .28, 0, yc - 1.2, zr + .27, .03)})`, K.W.b);
      larasTank(K, { y: yc - 1.3, z: zr + .27, L: 1.86, r0: .075, r1: .048 }); K.add('mg', silinder(.02, .34, .33, yc - 1.3, zr + .27, 'y', 10), SENJATA);
    });
  });
  A.dudukDalam(K, -.5, -1.2, 1.66, .4, ['lambung', 'kotak_atas']);
});

/* ---------- TANK SEDANG MIRING 1943 ---------- acuan Panther Ausf. A/G. P 8,66 × L 3,27 × T 2,99.
   Ciri: pelat depan miring panjang tanpa undakan, sisi lambung miring ke dalam di bawah, 8 roda besar bertumpuk selang-seling, laras sangat panjang berujung rem ganda, mantel setengah tabung, ekor lambung miring terbalik dengan dua knalpot tegak. */
export function lambungPanther(K, { kasemat = false } = {}) {
  const zt = 1.9;
  lambung(K, { nama: 'bak', sisi: [[-2.95, .72], [-2.6, .55], [2.95, .55], [3.25, 1.12], [-3.2, 1.12]], tampang: [[.98, 0], [.98, 3]], belang: false, bahan: K.W.b });
  lambung(K, { sisi: [[-3.28, 1.06], [-2.98, .78], [-2.6, .7], [3.02, .7], [3.4, 1.5], [3.42, 1.72], [3.2, zt], [-1.93, zt]], tampang: [[.98, 0], [.98, 1.08], [1.6, 1.12], [1.62, 1.2], [1.22, zt + .02], [1.2, 3]] });
  spatbor(K, { x0: 1.0, x1: 1.6, y0: -2.95, y1: 3.0, z: 1.13, depan: [.34, .26], belakang: [.2, .2] });
  kaki(K, { x: 1.31, w: .66, R: .43, lebar: .2, roda: deret(-2.05, 2.05, 8), seling: .15, gigi: [-2.78, .82, .4], gigiN: 17, pemalas: [2.88, .64, .3], idler: { gaya: 'jari', n: 7, dobel: false }, gaya: 'cekung', baut: 12, ban: .12, dobel: false, pola: 'kembar', pitch: .15, bb: .98, kendur: .05 });
  // celah: palka sopir & radio di atap, senapan bola, lampu, kait
  if (!kasemat) { palkaTank(K, 'palkas', { x: -.62, y: -1.55, z: zt, a: .29, b: .23, engsel: 'l', di: 'lambung', orang: 'sopir' }); palkaTank(K, 'palkar', { x: .62, y: -1.55, z: zt, a: .29, b: .23, engsel: 'r', di: 'lambung', orang: 'penembak depan' }); }
  periskopLuar(K, 'periskop', [[-.62, -1.85, zt], [.62, -1.85, zt]]);
  K.add('bola_mg', `${bola(.17, .17, .17, .62, -2.36, 1.6)} | add(${bubutY([[0, 0], [.24, 0], [.2, .08], [0, .08]], 0, 0, 0, 20)} | rot(-55,0,0) | move(0.62,-2.33,1.62))`, K.W.b); K.add('bola_mg_laras', silinder(.022, .36, .62, -2.62, 1.6, 'y', 10), SENJATA);
  lampu(K, 'lampu', [[-1.28, -2.9, 1.32]], .09, { jaga: false }); kaitTank(K, 'kait', [[-.78, -3.2, .92], [.78, -3.2, .92]]); kaitTank(K, 'kait_belakang', [[-.8, 3.2, .85], [.8, 3.2, .85]], 1);
  // geladak mesin: dua kipas bundar, empat kisi, tutup tengah
  K.ulang('kipas_cincin', `${bubut([[.24, 0], [.33, 0], [.33, .05], [.24, .05], [.24, 0]], 26)}`, [[-.72, 2.15, zt], [.72, 2.15, zt]], K.W.b); K.ulang('kipas_dasar', silinder(.25, .015, 0, 0, .008, 'z', 22), [[-.72, 2.15, zt], [.72, 2.15, zt]], HITAM);
  K.ulang('kipas_bilah', kotak(.46, .03, .02), [-.72, .72].flatMap(x => [0, 60, 120].map(() => [x, 2.15, zt + .035])), K.W.a, [0, 1].flatMap(() => [0, 60, 120].map(a => [0, 0, a])));
  DUA.forEach(([s]) => { kisi(K, 'kisi_a', { x: s * .74, y: 1.55, z: zt + .004, w: .66, d: .42, n: 6 }); kisi(K, 'kisi_b', { x: s * .74, y: 2.72, z: zt + .004, w: .66, d: .42, n: 6 }); });
  K.add('tutup_mesin', `${kotak(.62, 1.1, .035, 0, 1.95, zt + .012, .01)} | add(${silinder(.09, .07, 0, 2.6, zt + .03, 'z', 16)})`, K.W.b);
  // ekor: knalpot tegak, dua bak, pintu bundar
  K.ulang('knalpot', `${pipa([[0, -.1, -.35], [0, .1, -.3], [0, .13, 0], [0, .12, .42]], .06)} | add(${silinder(.085, .3, 0, .13, -.02, 'z', 14)})`, [[-.24, 3.35, 1.45], [.24, 3.35, 1.45]], BAJA_TUA);
  K.ulang('bak_ekor', `${kotak(.48, .3, .46, 0, 0, 0, .02)} | add(${kotak(.5, .32, .04, 0, 0, .13, .01)})`, [[-.86, 3.45, 1.42], [.86, 3.45, 1.42]], K.W.a, [[24, 0, 0], [24, 0, 0]]);
  K.add('pintu_ekor', `cyl(0.2,0.05,segs=24,axis=y) | rot(24,0,0) | move(0,3.17,0.98)`, K.W.b); lampuBelakang(K, [[-1.3, 3.2, 1.3]]);
  // sisi: perkakas, tabung pembersih laras, rok tipis
  perkakas(K, 'alat', -1.44, -.9, 1.5, { tegak: true, s: -1 }); K.add('tabung_batang', `${silinder(.085, 1.5, 1.5, .9, 1.42, 'y', 14)} | add(${kotak(.12, .05, .2, 1.48, .4, 1.42)}) | add(${kotak(.12, .05, .2, 1.48, 1.4, 1.42)})`, K.W.b);
  kabel(K, 'kabel', [[1.42, -2.0, 1.55], [1.47, -1.2, 1.5], [1.45, -.3, 1.54], [1.42, .2, 1.6]]);
  rok(K, { belang: false, x: 1.595, sisi: [[-2.75, 1.14], [-2.75, .86], [2.75, .86], [2.75, 1.14]], t: .015, n: 6, engsel: .06 });
  return zt;
}
T('tank-sedang-miring-43', { nama: 'Tank pelat miring laras panjang 1943', kelompok: PD2, acuan: 'Panther Ausf. G', tahun: 1943, ukuran: [3.42, 8.66, 2.99], titik: ISI_TITIK['tank-sedang-miring-43'] }, ['#b19a66', '#99855a', '#75774c', '#8a6446'], K => {
  const zt = lambungPanther(K), yc = -.38, zr = zt + .02;
  K.part('menara', [0, yc, zr], ['y', -3.14, 3.14], () => {
    cincin(K, yc, zr, .9, .06);
    menaraLas(K, [[zr + .03, [[.74, yc - .98], [1.02, yc - .55], [1.1, yc + .55], [.94, yc + 1.32]]], [zr + .74, [[.6, yc - .86], [.76, yc - .5], [.8, yc + .52], [.7, yc + 1.18]]]], { sisi: [[yc - 1.1, zr], [yc - .98, zr + .7], [yc - .5, zr + .73], [yc + 1.2, zr + .66], [yc + 1.5, zr]] });
    kubah(K, 'palkak', { x: -.34, y: yc + .52, z: zr + .68, r: .31, t: .26, kaca: 7 });
    periskopLuar(K, 'periskop', [[.38, yc - .2, zr + .7]]); K.add('kipas', `${bubut([[0, 0], [.16, 0], [.16, .05], [.08, .09], [0, .09]], 18)} | move${P(.05, yc - .45, zr + .71)}`, K.W.b);
    palkaTank(K, 'palkap', { x: 0, y: yc + 1.27, z: zr + .4, r: .25, rx: -80, engsel: 'r' });
    pegangan2(K, 'pegangan', DUA.flatMap(([s]) => [[s * .97, yc - .1, zr + .4]]), .3, 'y', [.0, 0, .08]);
    K.ulang('sepatu_cadangan', kotak(.05, .16, .52, 0, 0, 0, .01), DUA.flatMap(([s]) => [.55, .76, .97].map(d => [s * (.98 - (d - .55) * .16), yc + d, zr + .36])), BESI, DUA.flatMap(([s]) => Array(3).fill([0, -s * 23, 0])));
    K.ulang('gelang', 'torus(0.05,0.016,segs=12,rings=6) | rot(90,0,0)', [[-.6, yc - .55, zr + .74], [.6, yc - .55, zr + .74], [0, yc + 1.0, zr + .71]], BESI);
    K.part('laras', [0, yc - .8, zr + .36], ['x', -.31, .12], () => {
      K.add('mantel', `${bubut([[0, -.72], [.3, -.72], [.32, -.66], [.32, .66], [.3, .72], [0, .72]], 26)} | rot(0,90,0) | move${P(0, yc - .96, zr + .36)}`, K.W.a);
      K.add('kerah', bubutY([[0, 0], [.2, 0], [.17, .2], [.13, .3], [0, .3]], 0, yc - 1.24, zr + .36, 22), K.W.b); K.ulang('lubang_mantel', silinder(.03, .05, 0, 0, 0, 'y', 10), [[-.38, yc - 1.27, zr + .4], [.4, yc - 1.27, zr + .4]], HITAM);
      larasTank(K, { y: yc - 1.45, z: zr + .36, L: 2.98, r0: .095, r1: .062, rem: 'ganda' });
    });
  });
  antena(K, 'antena', -.95, 2.95, zt, 2.0);
  berongga(K, 'tank-sedang-miring-43');
});

/* ---------- TANK MIRING MENARA BESAR 1944 ---------- acuan T-34/85. P 8,10 × L 3,00 × T 2,72.
   Ciri: lambung serba miring T-34, 5 roda besar tanpa rol atas, menara cor besar menonjol ke depan dengan kubah komandan, laras 85 mm polos, drum bahan bakar di sisi, palka sopir besar di pelat depan. */
export function lambungT34(K, { palka = true } = {}) {
  const zt = 1.6;
  lambung(K, { nama: 'bak', sisi: [[-2.75, .9], [-2.3, .42], [2.35, .42], [2.8, .95]], tampang: [[.98, 0], [.98, 3]], belang: false, bahan: K.W.b });
  lambung(K, { sisi: [[-3.0, .98], [-2.72, .84], [2.6, .84], [2.98, 1.0], [2.4, zt - .06], [2.25, zt], [-1.9, zt]], tampang: [[.98, 0], [.98, .94], [1.46, .95], [1.48, 1.02], [.98, zt], [.95, 3]] });
  spatbor(K, { x0: .98, x1: 1.5, y0: -2.55, y1: 2.6, z: 1.0, depan: [.42, .4], belakang: [.32, .3] });
  kaki(K, { x: 1.24, w: .5, R: .41, lebar: .34, roda: [-1.92, -1.02, -.12, .8, 1.72], gigi: [2.42, .66, .3], gigiN: 12, pemalas: [-2.52, .66, .25], idler: { gaya: 'jari', n: 6 }, gaya: 'lubang', n: 6, ban: .12, pola: 'gerigi', pitch: .17, bb: .98, kendur: .09, lengan: 'ayun' });
  if (palka) {
    palkaTank(K, 'palkas', { x: -.45, y: -2.36, z: 1.38, a: .3, b: .32, rx: 29.5, engsel: 'b', bantal: false, tebal: .07, di: 'lambung', dalam: .2, pegang: false }); K.gerak.palkas = ['x', 0, -1.3];
    K.ulang('r_palkas_periskop', kotak(.13, .1, .1, 0, 0, 0, .02), [[-.6, -2.33, 1.49], [-.3, -2.33, 1.49]], K.W.a);
    K.add('bola_mg', `${bola(.2, .2, .2, .48, -2.4, 1.33)} | add(${bubutY([[0, 0], [.25, 0], [.2, .1], [0, .1]], 0, 0, 0, 20)} | rot(-60,0,0) | move(0.48,-2.42,1.36))`, K.W.b); K.add('bola_mg_laras', silinder(.028, .4, .48, -2.68, 1.36, 'y', 10), SENJATA);
  }
  lampu(K, 'lampu', [[-1.0, -2.55, 1.38]], .09, { jaga: false }); kaitTank(K, 'kait', [[-.6, -2.94, 1.0], [.6, -2.94, 1.0]]); kaitTank(K, 'kait_belakang', [[-.7, 2.9, .95], [.7, 2.9, .95]], 1);
  // geladak mesin
  kisi(K, 'kisi', { y: 2.02, z: zt + .004, w: 1.5, d: .42, n: 7 }); DUA.forEach(([s]) => kisi(K, 'kisi_sisi', { x: s * .72, y: 1.3, z: zt + .004, w: .34, d: .8, n: 6 })); K.add('tutup_mesin', `${kotak(.8, .95, .05, 0, 1.25, zt + .02, .02)} | add(${silinder(.12, .05, 0, 1.0, zt + .05, 'z', 18)})`, K.W.b);
  // ekor miring: pintu bundar, dua knalpot
  const ry = 42; K.add('pintu_ekor', `${silinder(.32, .05, 0, 0, 0, 'z', 26)} | rot(${-ry},0,0) | move(0,2.74,1.3)`, K.W.b); baut(K, 'pintu_ekor_baut', lingkar(10, .27, (a, b) => [a, 2.765 + b * .73, 1.325 - b * .67]));
  K.ulang('knalpot', `${pipa([[0, -.12, .04], [0, .1, .02], [0, .24, -.12]], .065)} | add(${kotak(.26, .1, .24, 0, -.02, .02, .05)})`, [[-.6, 2.76, 1.24], [.6, 2.76, 1.24]], BAJA_TUA);
  // sisi: drum, perkakas, pegangan pasukan
  drum(K, 'drum', [[-1.34, .55, 1.33], [-1.34, 1.55, 1.33], [1.34, 1.55, 1.33]], .16, .8, 'y'); bak(K, 'peti', [[1.34, .45, 1.02, .24, .75, .2]]); K.add('gergaji', `${kotak(.02, 1.1, .12, 1.33, -.75, 1.3)} | add(${pipa([[1.33, -1.3, 1.3], [1.33, -1.36, 1.38]], .02)})`, BESI);
  pegangan2(K, 'pegangan', DUA.flatMap(([s]) => [-1.3, -.4].map(y => [s * 1.15, y, 1.44])), .3, 'y', [0, 0, .08]); perkakas(K, 'alat', -1.3, -.9, 1.18);
  K.ulang('sepatu_cadangan', kotak(.4, .15, .05, 0, 0, 0, .01), [[-.0, -2.78, 1.13], [.45, -2.78, 1.13]], BESI, [[29.5, 0, 0], [29.5, 0, 0]]);
  return zt;
}
T('tank-miring-menara-besar-44', { nama: 'Tank lapis miring menara besar 1944', kelompok: PD2, acuan: 'T-34/85', tahun: 1944, ukuran: [3.0, 8.1, 2.72] }, ['#5d6b45', '#4f5c3b'], K => {
  const zt = lambungT34(K), yc = -.55, zr = zt + .02;
  K.part('menara', [0, yc, zr], ['y', -3.14, 3.14], () => {
    cincin(K, yc, zr, .86, .08);
    menaraCor(K, [[zr + .03, .84, .98, 1.0, 2.6], [zr + .14, .98, 1.12, 1.32, 2.8], [zr + .36, .98, 1.14, 1.4, 2.8], [zr + .62, .85, 1.02, 1.3, 2.7], [zr + .72, .74, .9, 1.18, 2.6], [zr + .75, .6, .7, 1.0, 2.5]], yc);
    K.add('las', `${loftTelur([[zr + .3, .992, 1.15, 1.41, 2.8], [zr + .325, .992, 1.15, 1.41, 2.8]], yc, 1)}`, K.W.b);
    kubah(K, 'palkak', { x: -.38, y: yc + .28, z: zr + .72, r: .32, t: .2, kaca: 5 }); palkaTank(K, 'palkap', { x: .38, y: yc + .28, z: zr + .745, r: .27, di: 'cangkang', orang: 'pengisi' });
    K.ulang('kipas', bubut([[0, 0], [.17, 0], [.17, .06], [.1, .11], [0, .12]], 20), [[-.2, yc + .92, zr + .72], [.2, yc + .92, zr + .72]], K.W.b); periskopLuar(K, 'periskop', [[-.4, yc - .38, zr + .73], [.4, yc - .38, zr + .73]]);
    pegangan2(K, 'pegangan', DUA.flatMap(([s]) => [[s * .95, yc + .1, zr + .42], [s * .93, yc + .75, zr + .42]]), .34, 'y', [0, 0, .08]); gulungan(K, 'terpal', 0, yc + 1.42, zr + .3, 1.1, .12);
    K.ulang('gelang', 'torus(0.05,0.016,segs=12,rings=6) | rot(90,0,0)', [[-.72, yc - .55, zr + .66], [.72, yc - .55, zr + .66]], BESI);
    K.part('laras', [0, yc - .95, zr + .4], ['x', -.38, .08], () => {
      K.add('mantel', `${prismaZ(cr([[-.44, .12], [-.4, -.12], [-.2, -.26], [.2, -.26], [.4, -.12], [.44, .12]], 3), -.27, .26)} | bevel(sharp,0.06,segs=2) | move${P(0, yc - 1.06, zr + .4)}`, K.W.a);
      K.add('kerah', bubutY([[0, 0], [.2, 0], [.17, .18], [.12, .26], [0, .26]], 0, yc - 1.26, zr + .4, 22), K.W.b);
      larasTank(K, { y: yc - 1.45, z: zr + .4, L: 3.1, r0: .092, r1: .068 });
    });
  });
  antena(K, 'antena', 1.0, -1.3, zt - .05, 1.8);
});

/* =====================================================================================================
   PERANG DUNIA I (lanjutan)
   ===================================================================================================== */
/** jajaran paku keling di garis tegak/datar: daftar [[x,y,z], …] sepanjang garis a → b */
const keling = (K, nama, garisnya, r = .016, sumbu = 'x') => baut(K, nama, garisnya.flatMap(([a, b, n]) => deret(0, 1, n).map(u => a.map((v, i) => v + (b[i] - v) * u))), r, sumbu);
/** senapan mesin bola di sisi: titik [x,y,z], arah putarZ (0 = depan, 90 = kanan) */
const mgBola = (K, nama, titik, L = .55, r = .15) => {
  K.ulang(`${nama}_bola`, `${bola(r, r * .8, r)} | add(${silinder(r * 1.25, .05, 0, .03, 0, 'y', 18)})`, titik.map(t => t.slice(0, 3)), K.W.b, titik.map(t => [0, 0, t[3] || 0]));
  K.ulang(`${nama}_laras`, bubutY([[0, r * .5], [.035, r * .5], [.035, L * .75], [.02, L * .78], [.02, L], [0, L]], 0, 0, 0, 12), titik.map(t => t.slice(0, 3)), SENJATA, titik.map(t => [0, 0, t[3] || 0]));
};

/* ---------- TANK KOTAK RAKSASA 1918 ---------- acuan A7V. P 7,34 × L 3,10 × T 3,30.
   Ciri: kotak baja besar bersisi miring menutupi rantai sampai dekat tanah, hidung & ekor lancip, rumah komandan kotak di tengah atap, meriam 57 mm di hidung, senapan mesin di sisi dan belakang. */
T('tank-kotak-18', { nama: 'Tank kotak raksasa 1918', kelompok: PD1, acuan: 'A7V', tahun: 1918, ukuran: [3.1, 7.34, 3.3] }, ['#8b8a6a', '#76755a', '#8a6a48', '#59633f'], K => {
  K.luas = [-3.5, 3.5, 1.5, 2.5];
  const denah = cermin([[.75, -3.55], [1.5, -2.85], [1.5, 2.85], [.75, 3.55]]);
  lambung(K, { sisi: [[-3.6, .72], [-3.1, .52], [3.1, .52], [3.6, .72], [3.42, 1.75], [2.75, 2.42], [-2.75, 2.42], [-3.42, 1.75]], tampang: [[1.5, 0], [1.5, .9], [1.46, 1.78], [1.08, 2.42], [1.07, 4]], denah });
  kaki(K, { x: 1.05, w: .5, R: .15, lebar: .3, ban: 0, dobel: false, roda: deret(-2.0, 2.0, 12), gigi: [2.6, .52, .34], pemalas: [-2.6, .52, .34], idler: { gaya: 'jari', ban: .06, dobel: false }, rol: deret(-1.7, 1.7, 5).map(y => [y, .8]), pola: 'pelat', pitch: .25, lengan: '', bb: .7, kendur: .02 });
  K.add('kolong', kotak(1.4, 5.2, .3, 0, 0, .5, .03), K.W.c);
  // rumah komandan berjendela tutup
  K.kulitC('rumah', `${loftZ([[2.4, rrect(.78, .82, .05, .05, 2)], [3.18, rrect(.68, .72, .05, .05, 2)]])} | bevel(sharp,0.012)`, { belang: false });
  K.ulang('tutup_rumah', `${kotak(.34, .05, .3, 0, 0, 0, .01)} | add(${silinder(.016, .34, 0, -.02, .15, 'x', 8)})`, [[-.35, -.78, 2.82], [.35, -.78, 2.82], [-.35, .78, 2.82], [.35, .78, 2.82], [.74, -.3, 2.82], [.74, .35, 2.82], [-.74, -.3, 2.82], [-.74, .35, 2.82]], K.W.b, [[0, 0, 0], [0, 0, 0], [0, 0, 180], [0, 0, 180], [0, 0, 90], [0, 0, 90], [0, 0, -90], [0, 0, -90]]);
  palkaTank(K, 'palkak', { x: 0, y: .1, z: 3.18, a: .34, b: .34, di: 'rumah', orang: 'komandan' });
  // atap berkisi panjang di depan & belakang rumah, kisi samping
  DUA.forEach(([s]) => { kisi(K, 'kisi_atap', { x: s * .5, y: -1.75, z: 2.424, w: .62, d: 1.3, n: 9 }); kisi(K, 'kisi_atap', { x: s * .5, y: 1.75, z: 2.424, w: .62, d: 1.3, n: 9 }); });
  // meriam hidung + sayap pelindung
  K.part('laras', [0, -3.35, 1.62], ['x', -.25, .15], () => {
    K.add('perisai', `${prismaZ([[-.34, 0], [-.22, -.3], [.22, -.3], [.34, 0]], 1.36, 1.92)} | bevel(sharp,0.02) | move(0,-3.42,0)`, K.W.b);
    larasTank(K, { y: -3.66, z: 1.62, L: .42, r0: .085, r1: .055, bahan: SENJATA });
  });
  K.add('bingkai_meriam', `${prismaY(cermin([[.5, 1.2], [.5, 1.98], [.36, 2.08]]), -3.6, -3.35)} | cut(${kotak(.78, 1, .66, 0, -3.5, 1.63)})`, K.W.b);
  mgBola(K, 'mg', [[1.5, -1.9, 1.45, 90], [1.5, 1.5, 1.45, 90], [-1.5, -1.5, 1.45, -90], [-1.5, 1.9, 1.45, -90], [.65, 3.5, 1.45, 180], [-.65, 3.5, 1.45, 180]]);
  A.pintuTegak(K, 'pintul', { x: -1.485, y: -.3, z: 1.36, w: .62, t: 1.05, sisi: 'l', engsel: -1, celah: true }); A.pintuTegak(K, 'pintur', { x: 1.485, y: .3, z: 1.36, w: .62, t: 1.05, sisi: 'r', engsel: 1, celah: true });
  K.add('pijakan', DUA.map(([s]) => `${pipa([[s * 1.48, -s * -.3 - .25, .7], [s * 1.5, -s * -.3 - .25, .42], [s * 1.5, -s * -.3 + .25, .42], [s * 1.48, -s * -.3 + .25, .7]], .02)}`).join(' | add(') + ')', BESI);
  keling(K, 'keling', DUA.flatMap(([s]) => [[[s * 1.505, -2.75, .68], [s * 1.505, 2.75, .68], 22], [[s * 1.475, -2.7, 1.72], [s * 1.475, 2.7, 1.72], 22], ...[-2.6, -1.0, .95, 2.6].map(y => [[s * 1.5, y, .8], [s * 1.478, y, 1.65], 6])]), .02);
  K.ulang('sambungan', kotak(.014, .07, 1.0), DUA.flatMap(([s]) => [-2.6, -1.0, .95, 2.6].map(y => [s * 1.489, y, 1.23])), K.W.b, DUA.flatMap(([s]) => Array(4).fill([0, -s * 1.4, 0])));
  kaitTank(K, 'kait', [[-.5, -3.5, .8], [.5, -3.5, .8]]); lampu(K, 'lampu', [[0, -3.0, 2.4]], .12, { jaga: false });
});

/* ---------- TANK CEPAT BERKASEMAT 1918 ---------- acuan Medium Mark A Whippet. P 6,10 × L 2,62 × T 2,74.
   Ciri: dua jalur rantai rendah panjang mengelilingi rangka samping berlubang penumpah lumpur, kap mesin panjang di depan, rumah senapan mesin tinggi di belakang. */
T('tank-kasemat-belakang-18', { nama: 'Tank cepat rumah belakang 1918', kelompok: PD1, acuan: 'Medium Mark A Whippet', tahun: 1918, ukuran: [2.62, 6.1, 2.74] }, ['#756c4c', '#625a40'], K => {
  const rangka = [[-2.95, 1.0], [-2.8, .62], [-1.6, .17], [1.7, .17], [2.75, .55], [2.95, .92], [2.6, 1.25], [.6, 1.42], [-2.6, 1.36]];
  DUA.forEach(([s]) => {
    K.add('rangka', `${prismaX(rangka, s * .98 - .27, s * .98 + .27)} | bevel(sharp,0.015)`, K.W.a);
    // penumpah lumpur: lima lubang miring
    [-1.55, -.75, .05, .85, 1.6].forEach(y => { K.add('lubang_lumpur', `${prismaX([[y - .3, 1.1], [y + .3, 1.1], [y + .22, .62], [y - .22, .62]], s * 1.252 - .012, s * 1.252 + .012)}`, HITAM); K.add('talang', `${prismaX([[y - .26, .66], [y + .26, .66], [y + .24, .61], [y - .24, .61]], s * 1.2, s * 1.3)} | rot(0,0,0)`, K.W.b); });
    keling(K, 'keling', [[[s * 1.26, -2.3, 1.24], [s * 1.26, 2.2, 1.24], 24], [[s * 1.26, -1.7, .36], [s * 1.26, 1.8, .36], 20]], .018);
  });
  kaki(K, { x: .98, w: .52, R: .1, lebar: .3, ban: 0, dobel: false, roda: deret(-1.7, 1.75, 14), gigi: [2.62, .84, .34], pemalas: [-2.66, .88, .34], pola: 'pelat', pitch: .2, lengan: '', bb: .7, kendur: -.12, jalanAtas: 1, idler: { gaya: 'datar', ban: 0, dobel: false } });
  // kap mesin + tangki depan + radiator belakang
  lambung(K, { sisi: [[-2.55, .6], [2.4, .6], [2.55, 1.0], [2.3, 1.62], [.7, 1.75], [-1.9, 1.72], [-2.5, 1.5]], tampang: [[.7, 0], [.7, 1.45], [.6, 1.78], [.6, 3]] });
  K.add('tangki', `${prismaX([[-2.86, 1.0], [-2.45, .92], [-2.45, 1.5], [-2.7, 1.5]], -.68, .68)} | bevel(sharp,0.03)`, K.W.b);
  DUA.forEach(([s]) => kisi(K, 'kisi', { x: s * .3, y: -1.35, z: 1.732, w: .5, d: .9, n: 9 })); K.ulang('kisi_sisi', kotak(.02, .05, .3), DUA.flatMap(([s]) => deret(-1.9, -.4, 9).map(y => [s * .685, y, 1.55])), HITAM);
  K.add('knalpot', DUA.map(([s]) => `${silinder(.07, 1.5, s * .8, -.9, 1.5, 'y', 14)} | add(${pipa([[s * .8, -.1, 1.5], [s * .8, .3, 1.46], [s * 1.0, .6, 1.44]], .035)})`).join(' | add(') + ')', BAJA_TUA);
  // rumah senapan mesin
  K.kulitC('rumah', `${loftZ([[1.5, cermin([[.72, .35], [.98, .75], [.98, 1.75], [.7, 2.15]])], [2.2, cermin([[.72, .42], [.95, .78], [.95, 1.72], [.68, 2.08]])], [2.62, cermin([[.6, .7], [.78, .92], [.78, 1.6], [.55, 1.86]])]])} | bevel(sharp,0.012)`);
  mgBola(K, 'mg', [[-.25, .37, 1.95, 0], [.9, .6, 1.95, 60], [-.97, 1.3, 1.95, -90], [.2, 2.12, 1.95, 180]], .6);
  A.pintuTegak(K, 'pintu', { x: -.38, y: 2.12, z: 1.92, w: .5, t: .62, sisi: 'b', engsel: -1, miring: 0 }); palkaTank(K, 'palka', { x: 0, y: 1.25, z: 2.62, r: .3, di: 'rumah', orang: 'komandan' });
  keling(K, 'keling_rumah', [[[-.68, .36, 1.62], [.68, .36, 1.62], 12], ...DUA.map(([s]) => [[s * .985, .8, 1.62], [s * .985, 1.72, 1.62], 9])], .016, 'z');
  K.add('celah', satukan([kotak(.2, .04, .03, .35, .415, 2.1), kotak(.04, .2, .03, .955, 1.5, 2.1), kotak(.04, .2, .03, -.955, .95, 2.1)]), HITAM);
  balok(K, 'balok', 0, -2.0, 1.82, 1.7, .11); kaitTank(K, 'kait', [[-.4, -2.62, .8], [.4, -2.62, .8]]);
});

/* ---------- MERIAM SERBU HIDUNG PANJANG 1917 ---------- acuan Saint-Chamond. P 8,83 (dengan laras) × L 2,67 × T 2,34.
   Ciri: badan kotak panjang menggantung jauh melewati rantai yang pendek, hidung berbentuk haluan kapal dengan meriam 75 mm menonjol, dua kubah komandan & sopir bundar di depan. */
T('tank-hidung-panjang-17', { nama: 'Tank hidung panjang 1917', kelompok: PD1, acuan: 'Saint-Chamond', tahun: 1917, ukuran: [2.67, 8.83, 2.34] }, ['#6d7452', '#5a6145', '#93814f', '#6b4a34'], K => {
  K.luas = [-3.9, 3.8, 1.3, 2.1];
  lambung(K, { sisi: [[-3.95, 1.3], [-2.35, .82], [-1.75, .78], [2.0, .78], [2.6, .95], [3.75, 1.35], [3.8, 1.75], [3.55, 2.0], [-2.3, 2.02], [-3.95, 1.62]], tampang: [[1.28, 0], [1.28, 1.62], [.95, 2.02], [.94, 3]], denah: cermin([[.32, -3.98], [1.28, -2.55], [1.28, 3.3], [1.0, 3.8]]) });
  kaki(K, { x: 1.0, w: .5, R: .13, lebar: .28, ban: 0, dobel: false, roda: deret(-1.05, 1.15, 8), gigi: [1.72, .5, .34], pemalas: [-1.62, .48, .32], idler: { gaya: 'jari', ban: .06, dobel: false }, rol: deret(-.9, .9, 4).map(y => [y, .72]), pola: 'pelat', pitch: .23, lengan: '', bb: .65, kendur: .015 });
  K.add('rangka', `${kotak(1.3, 3.2, .4, 0, .05, .62, .03)} | add(${kotak(.12, 2.6, .22, -1.0, .05, .38, .02)}) | add(${kotak(.12, 2.6, .22, 1.0, .05, .38, .02)})`, K.W.c);
  K.add('rok', DUA.map(([s]) => `${prismaX([[-1.7, .84], [1.9, .84], [1.7, .62], [-1.5, .62]], s * 1.27 - .012, s * 1.27 + .012)}`).join(' | add(') + ')', K.W.b);
  // kubah depan kiri (komandan) & kanan (sopir): silinder beratap mangkuk
  DUA.forEach(([s, n]) => { K.add('kubah', `${bubut([[0, 0], [.27, 0], [.27, .22], [.2, .28], [0, .29]], 22)} | move${P(s * .52, -1.95, 2.0)}`, K.W.a); K.ulang('kubah_celah', kotak(.12, .03, .03), [-40, 0, 40].map(a => [s * .52 + .268 * Math.sin((a * Math.PI) / 180), -1.95 - .268 * Math.cos((a * Math.PI) / 180), 2.14]), HITAM, [-40, 0, 40].map(a => [0, 0, a])); });
  palkaTank(K, 'palka', { x: 0, y: .3, z: 2.02, a: .4, b: .32, di: 'lambung', orang: 'pengisi' });
  DUA.forEach(([s]) => kisi(K, 'kisi', { x: s * .45, y: 1.6, z: 2.012, w: .6, d: 1.0, n: 8 }));
  K.part('laras', [0, -3.3, 1.42], ['x', -.2, .1], () => { K.add('kotak_meriam', `${kotak(.36, .7, .4, 0, -3.72, 1.42, .04)}`, K.W.b); larasTank(K, { y: -4.0, z: 1.42, L: 1.0, r0: .1, r1: .07, bahan: K.W.c }); K.add('hentak', silinder(.045, .6, 0, -4.15, 1.28, 'y', 12), BESI); });
  mgBola(K, 'mg', [[.72, -3.22, 1.5, 42], [1.28, .8, 1.45, 90], [-1.28, .5, 1.45, -90], [0, 3.72, 1.6, 180]]);
  A.pintuTegak(K, 'pintul', { x: -1.27, y: -.6, z: 1.22, w: .6, t: .78, sisi: 'l', engsel: 1, celah: true }); A.pintuTegak(K, 'pintur', { x: 1.27, y: -.35, z: 1.22, w: .6, t: .78, sisi: 'r', engsel: 1, celah: true });
  keling(K, 'keling', DUA.flatMap(([s]) => [[[s * 1.285, -2.3, .92], [s * 1.285, 3.1, 1.3], 24], [[s * 1.285, -2.4, 1.56], [s * 1.285, 3.2, 1.56], 26], ...[-1.7, 1.6, 2.7].map(y => [[s * 1.285, y, 1.0 + Math.max(0, y - 2) * .25], [s * 1.285, y, 1.5], 4])]), .018);
  K.add('rol_hidung', silinder(.16, 1.0, 0, -3.35, 1.02, 'x', 18), K.W.c); K.add('rol_hidung_lengan', `${kotak(.06, .4, .3, -.42, -3.2, 1.12)} | add(${kotak(.06, .4, .3, .42, -3.2, 1.12)})`, K.W.c); kaitTank(K, 'kait', [[-.4, 3.68, 1.42], [.4, 3.68, 1.42]], 1);
});

/* ---------- MERIAM SERBU PERTAMA 1916 ---------- acuan Schneider CA1. P 6,32 × L 2,05 × T 2,30.
   Ciri: badan kotak berhaluan lancip dengan bilah pemotong kawat, meriam pendek di kanan depan, atap pelana bertingkat dengan ventilasi panjang, senapan mesin bola besar di dua sisi, ekor parit. */
T('tank-pemotong-kawat-16', { nama: 'Tank pemotong kawat 1916', kelompok: PD1, acuan: 'Schneider CA1', tahun: 1916, ukuran: [2.05, 6.32, 2.3] }, ['#68705a', '#565d4b', '#8d7c50', '#4a5238'], K => {
  K.luas = [-3, 2.6, 1, 2]; const zt = 1.95;
  lambung(K, { sisi: [[-2.9, 1.0], [-2.3, .62], [2.3, .62], [2.6, .9], [2.6, 1.7], [2.35, zt], [-1.5, zt], [-2.2, 1.68], [-2.9, 1.35]], tampang: [[1.0, 0], [1.0, 1.7], [.8, zt], [.79, 3]], denah: cermin([[.05, -3.0], [1.0, -1.95], [1.0, 2.6]]) });
  kaki(K, { x: .78, w: .36, R: .14, lebar: .22, ban: 0, dobel: false, roda: deret(-1.35, 1.35, 7), gigi: [1.95, .55, .3], pemalas: [-1.9, .55, .34], idler: { gaya: 'jari', ban: .06, dobel: false }, rol: deret(-1.0, 1.0, 3).map(y => [y, .78]), pola: 'pelat', pitch: .2, lengan: '', bb: .5, kendur: .015 });
  K.add('rangka', `${kotak(1.0, 3.6, .36, 0, 0, .56, .03)} | add(${kotak(.1, 3.0, .2, -.78, 0, .42, .02)}) | add(${kotak(.1, 3.0, .2, .78, 0, .42, .02)})`, K.W.c);
  K.add('bilah_kawat', `${prismaX([[-3.4, 1.35], [-2.75, .85], [-2.7, 1.05], [-2.95, 1.35], [-2.95, 1.75], [-3.1, 1.75]], -.03, .03)}`, BAJA_TUA);
  // ventilasi atap panjang + gulungan kawat/kayu
  K.add('atap_ventilasi', `${prismaX([[-1.3, zt - .02], [-1.15, zt + .33], [1.9, zt + .33], [2.05, zt - .02]], -.34, .34)} | bevel(sharp,0.015)`, K.W.b); K.ulang('ventilasi_celah', kotak(.02, .16, .06), DUA.flatMap(([s]) => deret(-.95, 1.7, 9).map(y => [s * .345, y, zt + .12])), HITAM);
  DUA.forEach(([s]) => balok(K, 'balok' + (s > 0 ? 'r' : 'l'), s * .62, .3, zt + .1, 2.4, .1, 'y'));
  // barbet meriam kanan depan
  K.add('barbet', `${bubut([[0, 1.05], [.42, 1.05], [.42, 1.72], [.3, 1.8], [0, 1.8]], 26)} | move(0.62,-1.95,0)`, K.W.a);
  K.part('laras', [.62, -2.0, 1.42], ['y', -.3, .5], () => { K.add('mantel', bola(.24, .24, .24, .62, -2.28, 1.42), K.W.b); larasTank(K, { x: .62, y: -2.42, z: 1.42, L: .62, r0: .1, r1: .078, bahan: K.W.c }); });
  DUA.forEach(([s, n]) => { K.add('perisai_mg', `${bola(.34, .38, .34, s * .94, .35, 1.42)}`, K.W.b); }); mgBola(K, 'mg', DUA.map(([s]) => [s * 1.24, .35, 1.42, s * 90]), .5, .11);
  K.add('celah', satukan([kotak(.26, .04, .05, -.42, -2.53, 1.5, 0, [0, 0, -44]), kotak(.04, .2, .035, 1.0, -.9, 1.62), kotak(.04, .2, .035, -1.0, -.9, 1.62)]), HITAM); K.add('tutup_sopir', kotak(.42, .04, .26, -.44, -2.52, 1.52, .01, [0, 0, -44]), K.W.b);
  A.pintuTegak(K, 'pintu', { x: 0, y: 2.6, z: 1.3, w: .82, t: .72, sisi: 'b', engsel: 1, celah: true });
  keling(K, 'keling', DUA.flatMap(([s]) => [[[s * 1.005, -1.7, .75], [s * 1.005, 2.4, .75], 20], [[s * 1.005, -1.7, 1.64], [s * 1.005, 2.4, 1.64], 20], ...[-1.2, 1.4].map(y => [[s * 1.005, y, .85], [s * 1.005, y, 1.55], 5])]), .017);
  K.add('ekor', `${prismaX([[2.55, .85], [2.9, .62], [2.95, .7], [2.6, 1.05]], -.55, -.35)} | add(${prismaX([[2.55, .85], [2.9, .62], [2.95, .7], [2.6, 1.05]], .35, .55)}) | add(${kotak(1.1, .1, .08, 0, 2.9, .66, .01)})`, K.W.c); kaitTank(K, 'kait', [[0, 2.62, .8]], 1);
});

/* =====================================================================================================
   ANTARPERANG
   ===================================================================================================== */
/* ---------- TANK RINGAN MENARA SILINDER 1933 ---------- acuan Vickers 6-ton / T-26. P 4,65 × L 2,44 × T 2,24.
   Ciri: badan pendek bertingkat, dua bogi per daun isi 4 roda kecil tiap sisi + 4 rol atas, menara silinder berekor dengan meriam 45 mm, digeser ke kiri. */
T('tank-ringan-silinder-33', { nama: 'Tank ringan 1933', kelompok: AWAL, acuan: 'T-26 / Vickers 6-ton', tahun: 1933, ukuran: [2.44, 4.65, 2.24] }, ['#5f6b45', '#505b3a'], K => {
  const zt = 1.42;
  lambung(K, { nama: 'bak', sisi: [[-2.25, .72], [-1.9, .38], [2.0, .38], [2.3, .75], [2.3, 1.0], [-1.3, 1.0], [-2.1, .92]], tampang: [[.72, 0], [.72, 3]], belang: false, bahan: K.W.b });
  lambung(K, { nama: 'lambung', sisi: [[-1.12, .9], [-1.02, zt], [.95, zt], [1.1, 1.2], [2.22, 1.02], [2.25, .9]], tampang: [[.72, 0], [.72, 2]] }); lambung(K, { nama: 'kotak_atas', sisi: [[-.95, .96], [-.88, zt - .002], [.9, zt - .002], [.95, .96]], tampang: [[1.04, 0], [1.04, 2]] });
  spatbor(K, { x0: .73, x1: 1.2, y0: -2.0, y1: 1.9, z: .96, depan: [.32, .24], belakang: [.3, .24] });
  kaki(K, { x: 1.05, w: .27, R: .15, lebar: .2, roda: [-1.5, -1.14, -.74, -.38, .32, .68, 1.08, 1.44], gigi: [-1.92, .6, .26], gigiN: 16, pemalas: [1.98, .58, .22], idler: { gaya: 'jari', n: 6 }, rol: [[-1.35, .84], [-.5, .85], [.35, .85], [1.2, .84]], rr: .08, pola: 'gerigi', pitch: .1, t: .04, lengan: 'daun', bb: .72, dobel: false, kendur: .02 });
  A.pintuTegak(K, 'palkas', { x: .3, y: -1.04, z: 1.2, w: .52, t: .36, sisi: 'd', engsel: 1, celah: true, miring: -8 }); lampu(K, 'lampu', [[-.42, -1.3, 1.08], [.72, -1.3, 1.1]], .08, { jaga: false });
  kisi(K, 'kisi', { x: -.25, y: 1.65, z: 1.125, w: .8, d: .75, n: 7, rx: -9 }); K.add('kotak_udara', `${prismaX([[1.05, 1.2], [1.1, 1.38], [1.5, 1.34], [1.9, 1.18], [1.9, 1.05], [1.05, 1.15]], .2, .68)} | bevel(sharp,0.015)`, K.W.a);
  K.add('knalpot', `${silinder(.1, .8, 0, 2.38, .92, 'x', 16)} | add(${pipa([[-.3, 2.38, .92], [-.55, 2.38, .92], [-.6, 2.3, 1.05]], .035)})`, BAJA_TUA); kaitTank(K, 'kait', [[-.4, -2.16, .72], [.4, -2.16, .72]]); kaitTank(K, 'kait_belakang', [[-.4, 2.3, .62], [.4, 2.3, .62]], 1);
  perkakas(K, 'alat', 1.0, .7, .98); bak(K, 'peti', [[-.98, 1.3, .96, .3, .6, .2]]); kabel(K, 'kabel', [[-1.1, -1.2, 1.0], [-1.12, -.4, .99], [-1.1, .8, .99]]);
  const yc = -.12, xc = -.22, zr = zt + .02;
  K.part('menara', [xc, yc, zr], ['y', -3.14, 3.14], () => {
    K.add('cincin', silinder(.62, .08, xc, yc, zr, 'z', 30), K.W.c);
    K.kulitC('cangkang', `${loftTelur([[zr + .03, .62, .62, .62, 2], [zr + .64, .58, .58, .58, 2]], yc, 1, 32)} | add(${prismaZ(rrect(.4, .42, .08, .12, 3), zr + .14, zr + .64)} | move(0,${f(yc + .62)},0)) | bevel(sharp,0.012) | move(${xc},0,0)`);
    palkaTank(K, 'palkal', { x: xc - .25, y: yc + .1, z: zr + .64, a: .2, b: .24, engsel: 'l', di: 'cangkang', orang: 'komandan' }); palkaTank(K, 'palkar', { x: xc + .25, y: yc + .1, z: zr + .64, a: .2, b: .24, engsel: 'r', di: 'cangkang' });
    K.ulang('periskop', bubut([[0, 0], [.055, 0], [.055, .12], [.03, .14], [0, .14]], 14), [[xc - .25, yc - .3, zr + .63], [xc + .25, yc - .3, zr + .63]], K.W.b); K.add('celah', satukan(DUA.map(([s]) => `${kotak(.03, .18, .03, xc + s * .6, yc, zr + .34)}`)), HITAM); keling(K, 'keling', [[[xc - .3, yc + .99, zr + .42], [xc + .3, yc + .99, zr + .42], 6]], .014, 'y');
    K.part('laras', [xc, yc - .5, zr + .28], ['x', -.4, .1], () => { K.add('mantel', `${bubut([[0, -.3], [.2, -.3], [.22, -.25], [.22, .25], [.2, .3], [0, .3]], 22)} | rot(0,90,0) | move${P(xc, yc - .56, zr + .28)}`, K.W.a); K.add('kerah', silinder(.09, .16, xc, yc - .8, zr + .28, 'y', 18), K.W.b); larasTank(K, { x: xc, y: yc - .8, z: zr + .28, L: 1.22, r0: .05, r1: .036 }); K.add('mg', silinder(.02, .24, xc + .17, yc - .84, zr + .28, 'y', 10), SENJATA); });
  });
  A.dudukDalam(K, .3, -.7, 1.42, .38, ['bak', 'lambung', 'kotak_atas']);
});

/* ---------- TANK CEPAT RODA BESAR 1937 ---------- acuan BT-7. P 5,66 × L 2,29 × T 2,42.
   Ciri: empat roda Christie besar tanpa rol atas, hidung sempit lancip, badan bersisi tegak dengan spatbor panjang, menara kerucut kecil, dua knalpot belakang & tutup saringan udara. */
T('tank-cepat-37', { nama: 'Tank cepat 1937', kelompok: AWAL, acuan: 'BT-7', tahun: 1937, ukuran: [2.29, 5.66, 2.42] }, ['#5f6b45', '#505b3a'], K => {
  const zt = 1.55;
  lambung(K, { sisi: [[-2.7, .72], [-2.4, .42], [2.25, .42], [2.65, .8], [2.55, 1.4], [2.2, 1.5], [.9, zt], [-1.05, zt], [-1.55, 1.25], [-2.65, .95]], tampang: [[.72, 0], [.72, 3]], denah: cermin([[.2, -2.72], [.36, -2.3], [.72, -1.1], [.72, 2.7]]) });
  lambung(K, { nama: 'sisi', sisi: [[-1.15, .98], [-1.0, 1.32], [2.0, 1.32], [2.3, 1.0]], tampang: [[.86, 0], [.86, 2]] });
  spatbor(K, { x0: .74, x1: 1.12, y0: -2.35, y1: 2.35, z: 1.06, depan: [.36, .3], belakang: [.3, .26] });
  kaki(K, { x: .97, w: .27, R: .4, lebar: .22, roda: [-1.62, -.62, .38, 1.38], gigi: [2.28, .68, .3], gigiN: 6, pemalas: [-2.3, .72, .24], gaya: 'jari', n: 6, ban: .16, dobel: false, pola: 'gerigi', pitch: .17, t: .045, bb: .72, kendur: .07, lengan: 'ayun' });
  palkaTank(K, 'palkas', { x: 0, y: -1.32, z: 1.41, a: .28, b: .22, rx: 32, engsel: 'b', bantal: false }); lampu(K, 'lampu', [[-.9, -2.2, 1.2], [.9, -2.2, 1.2]], .09, { jaga: false }); K.add('celah_sopir', kotak(.22, .04, .05, 0, -1.6, 1.29), HITAM);
  K.ulang('saringan', bubut([[0, 0], [.24, 0], [.24, .1], [.16, .15], [0, .16]], 22), [[0, 1.2, 1.53]], K.W.b); kisi(K, 'kisi', { y: 1.95, z: 1.5, w: 1.1, d: .5, n: 7, rx: -8 }); K.ulang('knalpot', `${bubutY([[.05, 0], [.075, 0], [.075, .5], [.05, .5], [.05, 0]], 0, .25, 0, 14)}`, [[-.32, 2.7, 1.25], [.32, 2.7, 1.25]], BAJA_TUA);
  bak(K, 'tangki', [[-.95, 1.35, 1.07, .32, 1.3, .24], [.95, 1.35, 1.07, .32, 1.3, .24]]); perkakas(K, 'alat', .94, -.3, 1.08); kaitTank(K, 'kait', [[0, -2.7, .78]]); kaitTank(K, 'kait_belakang', [[-.35, 2.64, .7], [.35, 2.64, .7]], 1); baut(K, 'mur_sisi', DUA.flatMap(([s]) => deret(-.9, 1.9, 10).map(y => [s * .865, y, 1.25])), .016, 'x');
  const yc = -.25, zr = zt + .02;
  K.part('menara', [0, yc, zr], ['y', -3.14, 3.14], () => {
    cincin(K, yc, zr, .64, .06); K.kulitC('cangkang', `${loftTelur([[zr + .03, .66, .68, .9, 2.3], [zr + .66, .5, .5, .72, 2.4]], yc, 1, 32)} | bevel(sharp,0.012)`);
    palkaTank(K, 'palkal', { x: -.22, y: yc + .05, z: zr + .66, a: .19, b: .22, engsel: 'd', di: 'cangkang', orang: 'komandan' }); palkaTank(K, 'palkar', { x: .22, y: yc + .05, z: zr + .66, a: .19, b: .22, engsel: 'd', di: 'cangkang' });
    K.ulang('periskop', bubut([[0, 0], [.05, 0], [.05, .11], [0, .12]], 14), [[-.25, yc - .33, zr + .64]], K.W.b); K.add('rel_antena', `${pipa(lingkar(20, .8, (a, b) => [a, yc + .08 + b * 1.05, zr + .66]).concat([[.8, yc + .08, zr + .66]]), .018)}`, K.W.b); K.ulang('rel_kaki', kotak(.02, .02, .3), lingkar(6, .77, (a, b) => [a, yc + .08 + b * 1.05, zr + .53], .5), K.W.b);
    K.part('laras', [0, yc - .5, zr + .27], ['x', -.4, .1], () => { K.add('mantel', `${kotak(.5, .2, .32, 0, yc - .62, zr + .27, .07)}`, K.W.a); K.add('kerah', silinder(.095, .16, 0, yc - .78, zr + .27, 'y', 18), K.W.b); larasTank(K, { y: yc - .8, z: zr + .27, L: 1.28, r0: .052, r1: .036 }); });
  });
  A.dudukDalam(K, 0, -.79, 1.55, .42, ['lambung', 'sisi']);
});

/** menara silinder berekor bermeriam pendek untuk tank bermenara banyak; o = [x, y, z, r, tinggi, id] */
function menaraSilinder(K, id, { x = 0, y, z, r, t, L, lr = .05, ekor = true, kubahnya = false, mg = false, arah = 0, batas = 3.14 }) {
  K.part(id, [x, y, z], ['y', -batas, batas], () => {
    K.add('cincin', silinder(r * 1.02, .07, x, y, z, 'z', 28), K.W.c);
    K.kulitC('cangkang' + id, `${loftTelur([[z + .03, r, r, ekor ? r * 1.35 : r, ekor ? 2.3 : 2], [z + t, r * .92, r * .9, ekor ? r * 1.28 : r * .92, ekor ? 2.3 : 2]], y, 1, 28)} | bevel(sharp,0.012) | move(${f(x)},0,0)`);
    palkaTank(K, 'palka' + id, { x: x - (ekor ? r * .4 : 0), y: y + r * .15, z: z + t, r: Math.min(.25, r * .46), di: 'cangkang' + id, orang: 'awak ' + id });
    if (ekor) { palkaTank(K, 'palkb' + id, { x: x + r * .4, y: y + r * .15, z: z + t, r: Math.min(.25, r * .46) }); K.ulang('periskop', bubut([[0, 0], [.05, 0], [.05, .12], [0, .13]], 12), [[x - r * .35, y - r * .5, z + t - .01], [x + r * .35, y - r * .5, z + t - .01]], K.W.b); }
    K.add('celah', satukan(DUA.map(([s]) => kotak(.03, .16, .03, x + s * r * .965, y, z + t * .68))), HITAM);
    const idl = mg ? 'mg' + id : 'laras' + (id === 'menara' ? '' : id);
    K.part(idl, [x, y - r * .82, z + t * .52], ['x', -.35, .08], () => {
      if (mg) { K.add('bola', bola(.11, .1, .11, x, y - r * .95, z + t * .52), K.W.b); K.add('mg', bubutY([[0, 0], [.035, 0], [.035, .3], [.018, .32], [.018, .5], [0, .5]], x, y - r * 1.02, z + t * .52, 12), SENJATA); }
      else { K.add('mantel', kotak(r * .85, .2, t * .6, x, y - r * .97, z + t * .52, .05), K.W.a); K.add('kerah', silinder(lr * 1.7, .16, x, y - r * 1.05 - .1, z + t * .52, 'y', 18), K.W.b); larasTank(K, { x, y: y - r * 1.05 - .12, z: z + t * .52, L, r0: lr, r1: lr * .78 }); }
    });
  });
}
/* ---------- TANK BERAT LIMA MENARA 1935 ---------- acuan T-35. P 9,72 × L 3,20 × T 3,43.
   Ciri: badan sangat panjang, satu menara besar di tengah atas, dua menara 45 mm (kanan depan & kiri belakang), dua menara senapan mesin, rok samping penuh. */
T('tank-lima-menara-35', { nama: 'Tank berat lima menara 1935', kelompok: AWAL, acuan: 'T-35', tahun: 1935, ukuran: [3.2, 9.72, 3.43] }, ['#5d6a45', '#4e5a3a'], K => {
  lambung(K, { sisi: [[-4.75, .85], [-4.3, .5], [4.1, .5], [4.8, 1.1], [4.75, 1.55], [2.6, 1.72], [-3.3, 1.72], [-3.6, 1.45], [-4.7, 1.12]], tampang: [[.98, 0], [.98, 3]] });
  lambung(K, { nama: 'kotak_atas', sisi: [[-3.2, 1.3], [-3.2, 1.71], [2.55, 1.71], [2.8, 1.3]], tampang: [[1.3, 0], [1.3, 3]] }); K.add('panggung', `${loftZ([[1.7, lingkar(6, 1.35, (a, b) => [a, b * 1.15 - .55], Math.PI / 6)], [2.38, lingkar(6, 1.2, (a, b) => [a, b * 1.12 - .55], Math.PI / 6)]])} | bevel(sharp,0.015)`, K.W.a);
  spatbor(K, { x0: .98, x1: 1.56, y0: -4.3, y1: 4.2, z: 1.3, depan: [.4, .36], belakang: [.35, .3] });
  kaki(K, { x: 1.28, w: .5, R: .24, lebar: .32, roda: deret(-2.9, 2.75, 8), gigi: [4.1, .86, .36], pemalas: [-4.05, .8, .32], rol: deret(-3.0, 3.0, 6).map(y => [y, 1.06]), pola: 'gerigi', pitch: .17, bb: .98, lengan: 'bogi', kendur: .02 });
  rok(K, { x: 1.55, sisi: [[-3.5, .55], [-3.35, 1.28], [3.35, 1.28], [3.5, .55], [3.1, .48], [-3.1, .48]], n: 6, t: .025, engsel: .1 });
  menaraSilinder(K, 'menara', { y: -.55, z: 2.4, r: .82, t: .86, L: .55, lr: .1 });
  menaraSilinder(K, 'depan', { x: .72, y: -2.45, z: 1.74, r: .56, t: .5, L: 1.2, lr: .045, batas: 1.5 }); menaraSilinder(K, 'belakang', { x: -.72, y: 1.5, z: 1.74, r: .56, t: .5, L: 1.2, lr: .045 }); menaraSilinder(K, 'mgdepan', { x: -.75, y: -2.4, z: 1.74, r: .42, t: .42, ekor: false, mg: true }); menaraSilinder(K, 'mgbelakang', { x: .75, y: 1.45, z: 1.74, r: .42, t: .42, ekor: false, mg: true });
  K.add('celah_sopir', `${kotak(.5, .06, .3, -.4, -3.6, 1.55, .02, [-40, 0, 0])}`, K.W.b); lampu(K, 'lampu', [[-.55, -4.45, 1.3], [.55, -4.45, 1.3]], .12, { jaga: false }); kaitTank(K, 'kait', [[-.6, -4.65, .85], [.6, -4.65, .85]]); kaitTank(K, 'kait_belakang', [[-.6, 4.6, .9], [.6, 4.6, .9]], 1);
  K.ulang('kipas', `${bubut([[0, 0], [.5, 0], [.5, .1], [.42, .13], [0, .13]], 28)}`, [[0, 3.35, 1.62]], K.W.b); kisi(K, 'kisi', { y: 4.25, z: 1.59, w: 1.5, d: .5, n: 6, rx: -5 }); K.add('knalpot', `${silinder(.14, 1.5, 0, 2.65, 1.86, 'x', 16)}`, BAJA_TUA);
  bak(K, 'peti', [[1.27, 3.1, 1.31, .4, .9, .26], [-1.27, 3.1, 1.31, .4, .9, .26], [1.4, -.6, 1.72, .2, .9, .2], [-1.4, -.6, 1.72, .2, .9, .2]]); perkakas(K, 'alat', -1.27, -3.4, 1.32); kabel(K, 'kabel', [[1.45, -3.9, 1.33], [1.42, -3.0, 1.33], [1.45, -1.6, 1.33]]);
});
/* ---------- TANK SEDANG TIGA MENARA 1933 ---------- acuan T-28. P 7,44 × L 2,87 × T 2,82. Ciri: menara besar 76 mm pendek di tengah, dua menara senapan mesin kecil di depannya, rok samping, 12 roda kecil per sisi. */
T('tank-tiga-menara-33', { nama: 'Tank tiga menara 1933', kelompok: AWAL, acuan: 'T-28', tahun: 1933, ukuran: [2.87, 7.44, 2.82] }, ['#64704c', '#55603f', '#8a7c55'], K => {
  lambung(K, { sisi: [[-3.6, .85], [-3.2, .5], [3.1, .5], [3.65, 1.0], [3.6, 1.45], [1.5, 1.56], [-1.9, 1.56], [-2.2, 1.2], [-3.55, 1.05]], tampang: [[.86, 0], [.86, 3]] }); lambung(K, { nama: 'kotak_atas', sisi: [[-1.75, 1.16], [-1.75, 1.55], [1.5, 1.55], [1.75, 1.16]], tampang: [[1.18, 0], [1.18, 3]] });
  spatbor(K, { x0: .86, x1: 1.4, y0: -3.2, y1: 3.2, z: 1.18, depan: [.36, .3], belakang: [.35, .3] });
  kaki(K, { x: 1.15, w: .38, R: .17, lebar: .26, roda: deret(-2.45, 2.4, 12), gigi: [3.1, .74, .32], pemalas: [-3.1, .72, .3], rol: deret(-2.2, 2.2, 4).map(y => [y, .98]), rr: .09, pola: 'gerigi', pitch: .14, bb: .86, lengan: 'bogi', kendur: .02, dobel: false });
  rok(K, { x: 1.39, sisi: [[-2.7, .5], [-2.55, 1.16], [2.55, 1.16], [2.7, .5]], n: 5, t: .022, engsel: .08 });
  K.add('panggung', `${loftZ([[1.5, rrect(1.0, .98, .4, .4, 3)], [1.8, rrect(.92, .92, .4, .4, 3)]])} | bevel(sharp,0.012) | move(0,-0.35,0)`, K.W.a); menaraSilinder(K, 'menara', { y: -.35, z: 1.82, r: .8, t: .82, L: .62, lr: .1 }); menaraSilinder(K, 'mgkiri', { x: -.66, y: -1.75, z: 1.44, r: .38, t: .42, ekor: false, mg: true, batas: 1.4 }); menaraSilinder(K, 'mgkanan', { x: .66, y: -1.75, z: 1.44, r: .38, t: .42, ekor: false, mg: true, batas: 1.4 });
  K.add('rumah_sopir', `${prismaX([[-2.45, 1.05], [-2.3, 1.75], [-1.5, 1.75], [-1.5, 1.05]], -.26, .26)} | bevel(sharp,0.015)`, K.W.a); K.add('celah_sopir', kotak(.3, .05, .05, 0, -2.36, 1.58), HITAM); K.add('alas_mg', `${silinder(.42, .4, -.66, -1.75, 1.24, 'z', 24)} | add(${silinder(.42, .4, .66, -1.75, 1.24, 'z', 24)})`, K.W.a);
  lampu(K, 'lampu', [[-.6, -3.3, 1.2], [.6, -3.3, 1.2]], .1, { jaga: false }); kaitTank(K, 'kait', [[-.5, -3.52, .85], [.5, -3.52, .85]]); K.ulang('kipas', bubut([[0, 0], [.42, 0], [.42, .1], [.34, .13], [0, .13]], 26), [[0, 2.35, 1.5]], K.W.b); kisi(K, 'kisi', { y: 3.1, z: 1.49, w: 1.3, d: .45, n: 6, rx: -3 });
  K.add('knalpot', silinder(.12, 1.2, 0, 1.75, 1.68, 'x', 16), BAJA_TUA); bak(K, 'peti', [[1.13, 2.3, 1.19, .36, .8, .24], [-1.13, 2.3, 1.19, .36, .8, .24]]); perkakas(K, 'alat', 1.13, -2.5, 1.2); kabel(K, 'kabel', [[-1.25, -2.9, 1.21], [-1.22, -2.0, 1.21], [-1.25, -1.2, 1.21]]); lampuBelakang(K, [[-.7, 3.62, 1.3], [.7, 3.62, 1.3]]);
});

/* ---------- TANK MINI SENAPAN MESIN 1934 ---------- acuan Panzer I Ausf. A. P 4,02 × L 2,06 × T 1,72.
   Ciri: sangat kecil, roda pemalas besar menyentuh tanah, balok penguat luar menutup roda, menara kecil digeser ke kanan dengan dua senapan mesin. */
T('tank-mini-34', { nama: 'Tank mini 1934', kelompok: AWAL, acuan: 'Panzer I Ausf. A', tahun: 1934, ukuran: [2.06, 4.02, 1.72] }, ['#5c6160', '#4c5150'], K => {
  const zt = 1.12;
  lambung(K, { sisi: [[-1.88, .62], [-1.6, .34], [1.6, .34], [1.92, .66], [1.9, .86], [1.0, .98], [.55, zt], [-.62, zt], [-.85, .88], [-1.75, .76]], tampang: [[.62, 0], [.62, 2]] }); K.kulitC('kotak_atas', `${loftZ([[.78, cermin([[.5, -.88], [.86, -.45], [.86, .5], [.6, .85]])], [zt - .001, cermin([[.42, -.72], [.72, -.38], [.72, .45], [.5, .72]])]])} | bevel(sharp,0.01)`);
  spatbor(K, { x0: .63, x1: 1.0, y0: -1.62, y1: 1.6, z: .82, depan: [.24, .18], belakang: [.2, .18] });
  kaki(K, { x: .86, w: .26, R: .24, lebar: .14, roda: [-1.02, -.45, .1, .62], gigi: [-1.55, .58, .25], gigiN: 15, pemalas: [1.28, .36, .3], idler: { gaya: 'jari', n: 6, dobel: false }, rol: [[-.9, .72], [-.1, .74], [.7, .72]], rr: .065, pola: 'gerigi', pitch: .1, t: .038, bb: .62, lengan: 'ayun', dobel: false, kendur: .015 });
  K.add('balok_luar', DUA.map(([s]) => `${kotak(.03, 1.75, .1, s * 1.0, .28, .36, .008)}`).join(' | add(') + ')', K.W.b); baut(K, 'balok_mur', DUA.flatMap(([s]) => [-.45, .1, .62, 1.05].map(y => [s * 1.02, y, .36])), .03, 'x');
  K.add('celah_sopir', `${kotak(.3, .04, .13, -.24, -.8, 1.0, .01, [-24, 0, 0])}`, K.W.b); K.add('celah', satukan([kotak(.16, .03, .025, -.24, -.835, 1.01), kotak(.03, .14, .025, .8, -.1, 1.0), kotak(.03, .14, .025, -.8, -.1, 1.0)]), HITAM); lampu(K, 'lampu', [[-.8, -1.5, .95], [.8, -1.5, .95]], .07, { jaga: false });
  kisi(K, 'kisi', { x: .25, y: 1.45, z: .945, w: .6, d: .5, n: 6, rx: -8 }); K.ulang('knalpot', silinder(.06, .55, 0, 0, 0, 'y', 12), [[.8, 1.05, .93], [-.8, 1.05, .93]], BAJA_TUA); perkakas(K, 'alat', -.82, -.7, .84); kaitTank(K, 'kait', [[-.35, -1.82, .6], [.35, -1.82, .6]]); lampuBelakang(K, [[-.8, 1.66, .9]]); A.pintuTegak(K, 'pintul', { x: -.8, y: .15, z: .95, w: .42, t: .24, sisi: 'l', engsel: 1, miring: 22 });
  const xc = .17, yc = -.02, zr = zt + .02;
  K.part('menara', [xc, yc, zr], ['y', -3.14, 3.14], () => {
    K.add('cincin', silinder(.46, .05, xc, yc, zr, 'z', 28), K.W.c); K.kulitC('cangkang', `${loftTelur([[zr + .02, .46, .46, .5, 2.5], [zr + .4, .37, .34, .42, 2.5]], yc, 1, 24)} | bevel(sharp,0.01) | move(${xc},0,0)`);
    palkaTank(K, 'palkak', { x: xc, y: yc + .06, z: zr + .4, a: .27, b: .24, engsel: 'b', di: 'cangkang', orang: 'komandan' }); K.add('celah', satukan(DUA.map(([s]) => kotak(.03, .13, .03, xc + s * .43, yc + .05, zr + .26))), HITAM);
    K.part('laras', [xc, yc - .34, zr + .2], ['x', -.35, .2], () => { K.add('mantel', `${bubut([[0, -.24], [.14, -.24], [.16, -.2], [.16, .2], [.14, .24], [0, .24]], 20)} | rot(0,90,0) | move${P(xc, yc - .4, zr + .2)}`, K.W.b); K.ulang('mg', bubutY([[0, 0], [.03, 0], [.03, .34], [.018, .36], [.018, .46], [0, .46]], 0, 0, 0, 12), [[xc - .1, yc - .5, zr + .2], [xc + .1, yc - .5, zr + .2]], SENJATA); });
  });
  K.orang('duduk', -.33, -.45, .5, 'sopir');
});

/* ---------- TANK RINGAN MERIAM KECIL 1940 ---------- acuan Panzer II Ausf. F. P 4,81 × L 2,28 × T 2,15.
   Ciri: 5 roda sedang berper daun + 4 rol atas, hidung segi, menara kecil digeser ke kiri dengan meriam 20 mm ramping. */
T('tank-ringan-meriam-kecil-40', { nama: 'Tank ringan meriam kecil 1940', kelompok: PD2, acuan: 'Panzer II Ausf. F', tahun: 1940, ukuran: [2.28, 4.81, 2.15] }, ['#5c6160', '#4c5150'], K => {
  const zt = 1.38;
  lambung(K, { nama: 'bak', sisi: [[-2.32, .72], [-2.0, .36], [1.9, .36], [2.35, .78], [2.32, 1.0], [-1.3, 1.0], [-2.25, .9]], tampang: [[.74, 0], [.74, 3]] }); lambung(K, { nama: 'lambung', sisi: [[-1.32, .95], [-1.22, zt], [.85, zt], [1.0, 1.3], [2.25, 1.14], [2.3, .95]], tampang: [[.74, 0], [.74, .97], [1.06, .98], [1.0, zt], [1, 3]] });
  spatbor(K, { x0: .75, x1: 1.12, y0: -2.0, y1: 1.95, z: .97, depan: [.28, .22], belakang: [.24, .2] });
  kaki(K, { x: .95, w: .3, R: .27, lebar: .17, roda: deret(-1.38, 1.22, 5), gigi: [-1.94, .66, .3], gigiN: 15, pemalas: [1.98, .6, .28], idler: { gaya: 'jari', n: 7, dobel: false }, rol: deret(-1.25, 1.2, 4).map(y => [y, .86]), rr: .07, pola: 'gerigi', pitch: .1, t: .04, lengan: 'ayun', bb: .74, dobel: false, kendur: .015 });
  K.ulang('per_daun', satukan([0, 1, 2].map(j => prismaX(pita([[-.28 + j * .06, .1], [0, .04], [.28 - j * .06, .1]].map(([a, b]) => [a, b - j * .026]), .022), -.03, .03))), DUA.flatMap(([s]) => deret(-1.38, 1.22, 5).map(y => [s * 1.05, y, .5])), BESI);
  K.add('celah_sopir', `${kotak(.34, .06, .14, -.35, -1.3, 1.22, .015, [-13, 0, 0])}`, K.W.b); K.add('celah', satukan([kotak(.18, .03, .03, -.35, -1.345, 1.22), kotak(.12, .03, .03, .45, -1.3, 1.24), kotak(.03, .15, .03, 1.035, -.8, 1.2), kotak(.03, .15, .03, -1.035, -.8, 1.2)]), HITAM); palkaTank(K, 'palkas', { x: -.35, y: -1.72, z: .985, a: .26, b: .18, rx: 6, engsel: 'l', bantal: false }); lampu(K, 'lampu', [[-.95, -1.95, 1.1], [.95, -1.95, 1.1]], .075, { jaga: false });
  kisi(K, 'kisi', { x: .42, y: 1.6, z: 1.245, w: .75, d: .7, n: 7, rx: -7 }); kisi(K, 'kisi', { x: -.42, y: 1.6, z: 1.245, w: .5, d: .7, n: 7, rx: -7 }); K.add('knalpot', silinder(.09, .8, .3, 2.42, .95, 'x', 16), BAJA_TUA); bak(K, 'peti', [[.95, .9, .98, .28, .8, .18]]); perkakas(K, 'alat', -.95, .9, .99); jeriken(K, 'jeriken', .95, -.6, 1.2, K.W.b); kaitTank(K, 'kait', [[-.42, -2.25, .72], [.42, -2.25, .72]]); lampuBelakang(K, [[-.92, 2.05, 1.05]]); K.ulang('sepatu_cadangan', kotak(.28, .09, .035), [-.42, 0, .42].map(x => [x, -2.18, .58]), BESI, Array(3).fill([48, 0, 0]));
  const xc = -.2, yc = -.25, zr = zt + .02;
  K.part('menara', [xc, yc, zr], ['y', -3.14, 3.14], () => {
    K.add('cincin', silinder(.62, .06, xc, yc, zr, 'z', 30), K.W.c); K.kulitC('cangkang', `${loftZ([[zr + .02, cermin([[.42, yc - .68], [.62, yc - .3], [.62, yc + .4], [.4, yc + .72]])], [zr + .46, cermin([[.36, yc - .52], [.46, yc - .26], [.46, yc + .36], [.32, yc + .58]])]])} | bevel(sharp,0.012) | move(${xc},0,0)`);
    kubah(K, 'palkak', { x: xc, y: yc + .2, z: zr + .46, r: .25, t: .14, kaca: 6 }); K.add('celah', satukan(DUA.map(([s]) => `${kotak(.05, .2, .1, xc + s * .55, yc + .05, zr + .26, .01, [0, -s * 19, 0])}`)), K.W.b);
    K.part('laras', [xc, yc - .58, zr + .24], ['x', -.35, .12], () => { K.add('mantel', `${bubut([[0, -.33], [.17, -.33], [.19, -.28], [.19, .28], [.17, .33], [0, .33]], 22)} | rot(0,90,0) | move${P(xc, yc - .62, zr + .24)}`, K.W.a); larasTank(K, { x: xc + .12, y: yc - .76, z: zr + .24, L: 1.05, r0: .034, r1: .022, profil: [[.045, 0], [.045, .3], [.028, .34], [.022, .98], [.032, .99], [.032, 1.05]], bahan: SENJATA }); K.add('mg', silinder(.02, .3, xc - .16, yc - .9, zr + .24, 'y', 10), SENJATA); });
  });
  A.dudukDalam(K, -.35, -.93, 1.38, .36, ['bak', 'lambung']);
});

/* =====================================================================================================
   JERMAN PD II (lanjutan)
   ===================================================================================================== */
/** sasis Panzer IV: 8 roda kecil per sisi berpasangan, 4 rol atas */
const kakiPz4 = K => kaki(K, { x: 1.22, w: .4, R: .235, lebar: .24, roda: deret(-1.83, 1.62, 8), gigi: [-2.44, .7, .33], gigiN: 16, pemalas: [2.3, .62, .3], idler: { gaya: 'jari', n: 7 }, rol: deret(-1.65, 1.5, 4).map(y => [y, .93]), pola: 'gerigi', pitch: .12, bb: .88, lengan: 'daun', kendur: .02 });
/* ---------- TANK SEDANG BERPERISAI 1943 ---------- acuan Panzer IV Ausf. H. P 7,02 × L 3,33 (dengan perisai samping) × T 2,68.
   Ciri: 8 roda kecil berpasangan, laras 75 mm panjang ber-rem ganda, pelat pelindung tipis mengelilingi menara dan menggantung di sisi lambung. */
T('tank-berperisai-43', { nama: 'Tank sedang berperisai 1943', kelompok: PD2, acuan: 'Panzer IV Ausf. H', tahun: 1943, ukuran: [3.33, 7.02, 2.68] }, ['#ad9a68', '#96855a', '#6f7550', '#87634a'], K => {
  const zt = 1.72;
  lambung(K, { nama: 'bak', sisi: [[-2.72, .66], [-2.4, .4], [2.4, .4], [2.8, .85], [2.8, 1.15], [-2.0, 1.15], [-2.85, 1.0]], tampang: [[.88, 0], [.88, 3]], belang: false, bahan: K.W.b });
  lambung(K, { sisi: [[-1.72, 1.1], [-1.6, zt], [1.0, zt], [1.15, 1.66], [2.62, 1.52], [2.78, 1.1]], tampang: [[.88, 0], [.88, 1.12], [1.3, 1.13], [1.3, 3]] });
  spatbor(K, { x0: .9, x1: 1.43, y0: -2.5, y1: 2.6, z: 1.13, depan: [.3, .24], belakang: [.22, .2] }); kakiPz4(K);
  K.add('celah_sopir', `${kotak(.38, .09, .17, -.6, -1.7, 1.48, .02, [-11, 0, 0])}`, K.W.b); K.add('celah_sopir_kaca', kotak(.22, .02, .035, -.6, -1.755, 1.47), HITAM); K.add('bola_mg', `${bola(.12, .12, .12, .55, -1.66, 1.46)} | add(${silinder(.17, .06, .55, -1.66, 1.46, 'y', 20)})`, K.W.b); K.add('bola_mg_laras', silinder(.022, .32, .55, -1.88, 1.46, 'y', 10), SENJATA);
  palkaTank(K, 'palkas', { x: -.6, y: -1.32, z: zt, a: .24, b: .2, engsel: 'd', di: 'lambung', orang: 'sopir' }); palkaTank(K, 'palkar', { x: .55, y: -1.32, z: zt, a: .24, b: .2, engsel: 'd', di: 'lambung', orang: 'penembak depan' });
  K.ulang('sepatu_cadangan', kotak(.38, .11, .045, 0, 0, 0, .01), deret(-.44, .44, 3).flatMap(x => [0, 1].map(i => [x, -2.76 + i * .1, .72 + i * .12])), BESI, Array(6).fill([50, 0, 0])); lampu(K, 'lampu', [[-1.18, -2.3, 1.27]], .085, { jaga: false }); kaitTank(K, 'kait', [[-.62, -2.78, .8], [.62, -2.78, .8]]); kaitTank(K, 'kait_belakang', [[-.6, 2.8, .7], [.6, 2.8, .7]], 1);
  DUA.forEach(([s]) => { kisi(K, 'kisi', { x: s * .5, y: 1.62, z: 1.63, w: .7, d: .55, n: 7, rx: -5 }); K.add('saluran', kotak(.2, 1.1, .32, s * 1.32, 1.65, 1.38, .02), K.W.a); K.ulang('saluran_celah', kotak(.02, .16, .2), deret(1.22, 2.08, 5).map(y => [s * 1.425, y, 1.4]), HITAM); });
  K.add('knalpot', silinder(.13, 1.15, -.1, 2.95, 1.0, 'x', 18), BAJA_TUA); K.add('knalpot_pipa', pipa([[.35, 2.8, .8], [.45, 2.95, .85], [.45, 2.95, 1.0]], .045), BAJA_TUA); perkakas(K, 'alat', -1.18, -.7, 1.15); bak(K, 'peti', [[1.2, -.4, 1.14, .3, .7, .2]]); K.ulang('roda_cadangan', `${bubut([[0, -.1], [.235, -.1], [.235, .1], [.14, .1], [.12, .03], [0, .06]], 22)}`, [[.5, 2.15, 1.7]], K.W.b); lampuBelakang(K, [[-1.2, 2.65, 1.25]]);
  // rok pelat tipis bergantung di rel
  rok(K, { x: 1.62, sisi: [[-2.3, .95], [-2.05, 1.72], [2.15, 1.72], [2.5, 1.5], [2.5, .75], [-2.1, .72]], t: .014, n: 5, engsel: .05 }); K.add('rel_rok', DUA.map(([s]) => `${pipa([[s * 1.6, -2.0, 1.7], [s * 1.6, 2.15, 1.7]], .02)} | add(${satukan([-1.5, .2, 1.8].map(y => kotak(.32, .04, .03, s * 1.46, y, 1.69)))})`).join(' | add(') + ')', K.W.c);
  const yc = -.32, zr = zt + .02;
  K.part('menara', [0, yc, zr], ['y', -3.14, 3.14], () => {
    cincin(K, yc, zr, .84, .06); menaraLas(K, [[zr + .03, [[.6, yc - .96], [.9, yc - .5], [.92, yc + .4], [.68, yc + .86]]], [zr + .54, [[.54, yc - .84], [.76, yc - .48], [.78, yc + .36], [.6, yc + .78]]]], { belang: false });
    K.add('bak_belakang', `${prismaZ([[-.6, yc + .8], [-.55, yc + 1.2], [.55, yc + 1.2], [.6, yc + .8]], zr + .1, zr + .44)} | bevel(sharp,0.02)`, K.W.a);
    kubah(K, 'palkak', { x: 0, y: yc + .5, z: zr + .51, r: .3, t: .28, kaca: 5 }); palkaTank(K, 'palkap', { x: .4, y: yc - .15, z: zr + .54, a: .2, b: .18, engsel: 'r' }); K.add('kipas', `${bubut([[0, 0], [.14, 0], [.14, .05], [0, .08]], 18)} | move${P(-.35, yc - .35, zr + .53)}`, K.W.b);
    // perisai menara: pelat lengkung mengelilingi dari pipi ke belakang, terbuka di pintu
    const lk = k => cr([[1.12, yc - .62], [1.24, yc], [1.2, yc + .75], [.86, yc + 1.3], [0, yc + 1.42]], 3).map(([x, y]) => [x * k, yc + (y - yc) * k]);
    K.kulitC('perisai', `${prismaZ(cermin(lk(1)).concat(cermin(lk(.985)).reverse()), zr + .03, zr + .56)}`); K.ulang('perisai_braket', kotak(.3, .03, .03), DUA.flatMap(([s]) => [[s * .97, yc - .3, zr + .46], [s * .97, yc + .6, zr + .46]]), K.W.c);
    K.part('laras', [0, yc - .9, zr + .28], ['x', -.33, .14], () => { K.add('mantel', `${kotak(.86, .3, .4, 0, yc - 1.0, zr + .28, .05)}`, K.W.a); K.add('kerah', `${bubutY([[0, 0], [.17, 0], [.16, .24], [.12, .3], [0, .3]], 0, yc - 1.13, zr + .28, 20)}`, K.W.b); larasTank(K, { y: yc - 1.35, z: zr + .28, L: 2.2, r0: .078, r1: .055, rem: 'ganda' }); K.add('mg', silinder(.02, .3, .3, yc - 1.25, zr + .28, 'y', 10), SENJATA); });
  });
  antena(K, 'antena', -1.3, 2.3, 1.55, 1.8);
});

/* ---------- TANK BERAT MENARA PANJANG 1944 ---------- acuan Tiger II (menara Henschel). P 10,29 × L 3,76 × T 3,09.
   Ciri: lambung miring raksasa, menara panjang bersisi melengkung dengan muka sempit tegak, 9 roda baja besar selang-seling, laras 88 mm sangat panjang dengan mantel lonceng, sepatu rantai cadangan di sisi menara. */
export function lambungTiger2(K, { perpanjang = 0 } = {}) {
  const zt = 1.92, e = 3.6 + perpanjang;
  lambung(K, { nama: 'bak', sisi: [[-3.2, .8], [-2.8, .5], [e - .4, .5], [e - .1, 1.14], [-3.4, 1.14]], tampang: [[.98, 0], [.98, 3]], belang: false, bahan: K.W.b });
  lambung(K, { sisi: [[-3.66, 1.1], [-3.3, .78], [-2.8, .66], [e - .35, .66], [e, 1.55], [e, 1.76], [e - .2, zt], [-2.4, zt]], tampang: [[.98, 0], [.98, 1.1], [1.72, 1.13], [1.74, 1.22], [1.36, zt + .02], [1.35, 3]] });
  spatbor(K, { x0: 1.0, x1: 1.78, y0: -3.2, y1: e - .4, z: 1.13, depan: [.36, .28], belakang: [.25, .22] });
  kaki(K, { x: 1.37, w: .76, R: .4, lebar: .22, roda: deret(-2.35, 2.35 + perpanjang, 9), seling: .15, gigi: [-3.02, .86, .42], gigiN: 18, pemalas: [3.0 + perpanjang, .64, .3], idler: { gaya: 'datar', dobel: false }, gaya: 'cekung', baut: 0, ban: .07, karet: BESI, dobel: false, pola: 'kembar', pitch: .16, bb: .98, kendur: .05 });
  DUA.forEach(([s]) => { K.ulang('kisi_kipas', `${bubut([[.26, 0], [.35, 0], [.35, .05], [.26, .05], [.26, 0]], 24)}`, [[s * .78, 2.35 + perpanjang, zt]], K.W.b); K.ulang('kisi_kipas_dasar', silinder(.27, .015, 0, 0, .008, 'z', 20), [[s * .78, 2.35 + perpanjang, zt]], HITAM); K.ulang('kisi_kipas_bilah', kotak(.5, .03, .02), [0, 60, 120].map(() => [s * .78, 2.35 + perpanjang, zt + .035]), K.W.a, [0, 60, 120].map(a => [0, 0, a])); [1.78, 2.9].forEach(y => kisi(K, 'kisi', { x: s * .78, y: y + perpanjang, z: zt + .004, w: .68, d: .42, n: 6 })); });
  K.add('tutup_mesin', kotak(.7, 1.4, .035, 0, 2.3 + perpanjang, zt + .012, .01), K.W.b); K.ulang('knalpot', `${pipa([[0, -.1, -.4], [0, .12, -.35], [0, .15, 0], [0, .12, .4]], .07)} | add(${kotak(.24, .14, .34, 0, .1, -.2, .04)})`, [[-.4, e - .12, 1.5], [.4, e - .12, 1.5]], BAJA_TUA); K.add('pintu_ekor', `${silinder(.22, .05, 0, e - .22, 1.0, 'y', 24)}`, K.W.b);
  lampu(K, 'lampu', [[0, -3.05, 1.52]], .1, { jaga: false }); kaitTank(K, 'kait', [[-.8, -3.52, .95], [.8, -3.52, .95]]); kaitTank(K, 'kait_belakang', [[-.85, e - .2, .9], [.85, e - .2, .9]], 1); lampuBelakang(K, [[-1.3, e - .02, 1.4]]);
  { DUA.forEach(([s, n]) => palkaTank(K, 'palka' + (s < 0 ? 's' : 'd'), { x: s * .72, y: -2.08, z: zt, a: .29, b: .23, engsel: n, di: 'lambung', orang: s < 0 ? 'sopir' : 'penembak depan' })); periskopLuar(K, 'periskop', [[-.72, -2.33, zt - .02], [.72, -2.33, zt - .02]]); }
  K.add('bola_mg', `${bola(.17, .17, .17, .72, -2.78, 1.6)} | add(${bubutY([[0, 0], [.25, 0], [.2, .08], [0, .08]], 0, 0, 0, 20)} | rot(-50,0,0) | move(0.72,-2.76,1.63))`, K.W.b); K.add('bola_mg_laras', silinder(.022, .36, .72, -3.04, 1.6, 'y', 10), SENJATA);
  kabel(K, 'kabel', [[-1.6, -2.4, 1.5], [-1.6, -1.2, 1.5], [-1.6, .4, 1.52], [-1.6, 1.6, 1.5]]); perkakas(K, 'alat', 1.56, -1.6, 1.52, { tegak: true, s: 1 }); K.ulang('sekat_rok', kotak(.02, .02, .3), [], K.W.b);
  rok(K, { belang: false, x: 1.78, sisi: [[-3.05, .84], [-3.05, 1.14], [e - .5, 1.14], [e - .5, .84]], t: .015, n: 7, engsel: .06 });
  return { zt, e };
}
T('tank-berat-menara-panjang-44', { nama: 'Tank berat raksasa 1944', kelompok: PD2, acuan: 'Tiger II', tahun: 1944, ukuran: [3.76, 10.29, 3.09] }, ['#ab9866', '#948358', '#6d7450', '#85614a'], K => {
  const { zt } = lambungTiger2(K), yc = -.35, zr = zt + .02;
  K.part('menara', [0, yc, zr], ['y', -3.14, 3.14], () => {
    cincin(K, yc, zr, .98, .06);
    menaraLas(K, [[zr + .03, [[.52, yc - 1.28], [.86, yc - .7], [1.08, yc + .05], [1.08, yc + .8], [.92, yc + 1.75]]], [zr + .84, [[.4, yc - 1.24], [.62, yc - .66], [.76, yc + .05], [.76, yc + .78], [.66, yc + 1.62]]]], { sisi: [[yc - 1.4, zr], [yc - 1.24, zr + .72], [yc - .35, zr + .82], [yc + .9, zr + .8], [yc + 1.66, zr + .68], [yc + 1.85, zr]] });
    kubah(K, 'palkak', { x: -.35, y: yc + .25, z: zr + .77, r: .33, t: .24, kaca: 7 }); palkaTank(K, 'palkap', { x: .36, y: yc - .02, z: zr + .81, a: .27, b: .21, engsel: 'r', di: 'cangkang', orang: 'pengisi' }); palkaTank(K, 'palkab', { x: 0, y: yc + 1.72, z: zr + .4, a: .3, b: .22, rx: -80, engsel: 'd', bantal: false }); K.gerak.palkab = ['x', 0, 1.4];
    K.ulang('kipas', bubut([[0, 0], [.17, 0], [.17, .05], [.09, .09], [0, .09]], 20), [[.05, yc + .85, zr + .79]], K.W.b); periskopLuar(K, 'periskop', [[.4, yc - .42, zr + .8]]); K.ulang('gelang', 'torus(0.055,0.017,segs=12,rings=6) | rot(90,0,0)', [[-.5, yc - .75, zr + .78], [.5, yc - .75, zr + .78], [0, yc + 1.4, zr + .74]], BESI);
    K.ulang('sepatu_cadangan', kotak(.05, .15, .6, 0, 0, 0, .01), DUA.flatMap(([s]) => [.35, .55, .75, .95].map(d => [s * (.98 - (d > .8 ? .03 : 0)), yc + d, zr + .4])), BESI, DUA.flatMap(([s]) => Array(4).fill([0, -s * 21.5, 0])));
    K.part('laras', [0, yc - 1.05, zr + .42], ['x', -.26, .14], () => { K.add('mantel', bubutY([[0, -.1], [.34, -.1], [.36, .05], [.3, .22], [.2, .4], [.155, .7], [.15, .85], [0, .85]], 0, yc - 1.2, zr + .42, 28), K.W.a); larasTank(K, { y: yc - 2.0, z: zr + .42, L: 3.95, r0: .118, r1: .078, rem: 'ganda' }); });
  });
  antena(K, 'antena', -1.1, 3.0, zt, 2.0);
});

/* ---------- TANK SUPER BERAT 1944 ---------- acuan Maus. P 10,20 × L 3,71 × T 3,63.
   Ciri: ukuran terbesar, lambung menutup rantai lebar hampir seluruhnya, menara besar bermuka bulat dengan laras 128 mm dan laras 75 mm di sampingnya. */
T('tank-super-berat-44', { nama: 'Tank super berat 1944', kelompok: PD2, acuan: 'Panzer VIII Maus', tahun: 1944, ukuran: [3.71, 10.2, 3.63] }, ['#ad9a6a', '#96855b', '#6f7550', '#87634a'], K => {
  K.luas = [-4.3, 4.6, 1.8, 2.2]; const zt = 2.08;
  lambung(K, { sisi: [[-4.45, 1.15], [-4.0, .52], [3.9, .52], [4.55, 1.2], [4.5, 1.75], [4.2, 2.0], [-3.2, zt], [-4.4, 1.35]], tampang: [[.72, 0], [.72, 1.02], [1.84, 1.03], [1.84, 1.76], [1.72, zt + .02], [1.72, 4]] });
  DUA.forEach(([s]) => K.kulitC('rok', `${prismaX([[-3.6, .62], [-4.05, 1.1], [4.1, 1.1], [3.6, .62], [3.3, .52], [-3.3, .52]], s * 1.80 - .05, s * 1.80 + .05)} | bevel(sharp,0.012)`));
  kaki(K, { x: 1.2, w: 1.05, R: .27, lebar: .6, roda: deret(-2.9, 2.8, 12), gigi: [3.7, .82, .4], pemalas: [-3.72, .82, .38], idler: { gaya: 'datar' }, ban: .06, karet: BESI, rol: [], pola: 'gerigi', pitch: .22, t: .06, bb: .7, kendur: .02, jalanAtas: 1, gaya: 'datar' });
  palkaTank(K, 'palkas', { x: -.45, y: -2.85, z: zt - .01, r: .3, di: 'lambung', orang: 'sopir' }); periskopLuar(K, 'periskop', [[-.45, -3.24, zt - .02], [.1, -3.2, zt - .02]]); lampu(K, 'lampu', [[0, -3.95, 1.62]], .1, { jaga: false }); kaitTank(K, 'kait', [[-.9, -4.4, 1.0], [.9, -4.4, 1.0]]); kaitTank(K, 'kait_belakang', [[-.9, 4.5, 1.15], [.9, 4.5, 1.15]], 1);
  DUA.forEach(([s]) => { kisi(K, 'kisi', { x: s * 1.15, y: -1.9, z: zt + .004, w: .9, d: .9, n: 8 }); kisi(K, 'kisi_b', { x: s * 1.15, y: 3.55, z: 2.028, w: .8, d: .8, n: 7, rx: -.6 }); }); K.add('tangki_luar', `${silinder(.36, 2.1, 0, 4.72, 1.75, 'x', 26)} | add(${kotak(.08, .5, .1, -.7, 4.5, 1.72)}) | add(${kotak(.08, .5, .1, .7, 4.5, 1.72)})`, K.W.b); K.ulang('tangki_pita', silinder(.375, .06, 0, 0, 0, 'x', 26), [[-.7, 4.72, 1.75], [.7, 4.72, 1.75]], K.W.c);
  kabel(K, 'kabel', [[1.87, -2.6, 1.45], [1.88, -1, 1.4], [1.88, .8, 1.42], [1.87, 2.2, 1.45]], .026); garis(K, 'las', DUA.flatMap(([s]) => [[.014, .03, .5, s * 1.843, -1.6, 1.34], [.014, .03, .5, s * 1.843, 1.4, 1.34]]));
  const yc = 1.35, zr = zt + .03; K.luasMenara = [-1.5, 1.9, 1.5, .6, .7];
  K.part('menara', [0, yc, zr], ['y', -3.14, 3.14], () => {
    cincin(K, yc, zr, 1.25, .08);
    menaraLas(K, [[zr + .04, [[.95, yc - 1.75], [1.5, yc - 1.15], [1.56, yc + 1.2], [1.3, yc + 1.95]]], [zr + 1.38, [[.85, yc - 1.55], [1.2, yc - 1.05], [1.22, yc + 1.05], [1.05, yc + 1.5]]]], { sisi: cr([[yc - 1.6, zr], [yc - 1.86, zr + .35], [yc - 1.82, zr + .72], [yc - 1.55, zr + 1.18], [yc - 1.05, zr + 1.38]], 4).concat([[yc + 1.6, zr + 1.38], [yc + 2.0, zr]]) });
    palkaTank(K, 'palkak', { x: -.6, y: yc + .35, z: zr + 1.38, r: .3, di: 'cangkang', orang: 'komandan' }); palkaTank(K, 'palkap', { x: .6, y: yc + .35, z: zr + 1.38, r: .3, di: 'cangkang', orang: 'pengisi' }); periskopLuar(K, 'periskop', [[-.85, yc - .35, zr + 1.37], [.85, yc - .35, zr + 1.37], [-.2, yc + .75, zr + 1.37, 180]], 1.2); K.ulang('kipas', bubut([[0, 0], [.2, 0], [.2, .06], [.1, .1], [0, .1]], 20), [[0, yc - .3, zr + 1.37], [0, yc + 1.1, zr + 1.37]], K.W.b); palkaTank(K, 'pintub', { x: 0, y: yc + 1.72, z: zr + .62, r: .28, rx: -70, engsel: 'r' });
    pegangan2(K, 'pegangan', DUA.flatMap(([s]) => [[s * 1.43, yc - .4, zr + .5], [s * 1.43, yc + .7, zr + .5]]), .34, 'y', [0, 0, .09]); K.ulang('gelang', 'torus(0.07,0.022,segs=12,rings=6) | rot(90,0,0)', DUA.flatMap(([s]) => [[s * .95, yc - .9, zr + 1.41], [s * .95, yc + 1.2, zr + 1.41]]), BESI);
    K.part('laras', [0, yc - 1.6, zr + .62], ['x', -.4, .1], () => { K.add('mantel', bubutY([[0, -.1], [.36, -.1], [.36, .2], [.28, .32], [.23, .7], [0, .7]], -.12, yc - 1.75, zr + .62, 28), K.W.a); larasTank(K, { x: -.12, y: yc - 2.4, z: zr + .62, L: 3.95, r0: .15, r1: .105 }); K.add('laras_b_mantel', bubutY([[0, 0], [.15, 0], [.12, .3], [0, .3]], .42, yc - 1.75, zr + .62, 20), K.W.b); larasTank(K, { nama: 'laras_b', x: .42, y: yc - 2.0, z: zr + .62, L: 1.5, r0: .075, r1: .055 }); });
  });
});

/** rumah meriam serbu: aras loft pelat [[z, separuh]] + atap; dipakai penghancur tank tanpa menara. laras ikut part 'laras' (naik-turun) */
/* ---------- MERIAM SERBU RENDAH 1943 ---------- acuan StuG III Ausf. G. P 6,77 × L 2,95 × T 2,16.
   Ciri: tanpa menara, badan sangat rendah, mantel "kepala babi" di depan, kubah komandan, dua kotak samping miring. */
T('meriam-serbu-rendah-43', { nama: 'Meriam serbu rendah 1943', kelompok: SERBU, acuan: 'StuG III Ausf. G', tahun: 1943, ukuran: [2.95, 6.77, 2.16] }, ['#ad9a68', '#96855a', '#6f7550', '#87634a'], K => {
  const zt = 1.86;
  lambung(K, { nama: 'bak', sisi: [[-2.62, .62], [-2.35, .4], [2.3, .4], [2.72, .78], [2.72, 1.12], [-2.2, 1.12], [-2.76, .92]], tampang: [[.93, 0], [.93, 3]], belang: false, bahan: K.W.b }); lambung(K, { sisi: [[-2.3, 1.0], [-1.6, 1.2], [.8, 1.4], [1.05, 1.5], [2.55, 1.42], [2.72, 1.0]], tampang: [[.93, 0], [.93, 1.08], [1.2, 1.09], [1.2, 3]] });
  spatbor(K, { x0: .94, x1: 1.46, y0: -2.45, y1: 2.55, z: 1.13, depan: [.3, .22], belakang: [.2, .2] }); kaki(K, { x: 1.25, w: .4, R: .25, lebar: .24, roda: deret(-1.72, 1.42, 6), gigi: [-2.3, .72, .32], pemalas: [2.22, .66, .33], idler: { gaya: 'jari', n: 8 }, rol: [[-1.35, .93], [-.1, .95], [1.15, .93]], pola: 'gerigi', pitch: .12, bb: .93 });
  K.kulitC('kasemat', `${loftZ([[1.1, cermin([[.95, -1.62], [1.36, -1.3], [1.36, .75], [1.05, .92]])], [1.5, cermin([[.95, -1.52], [1.3, -1.2], [1.3, .7], [1.0, .86]])], [zt, cermin([[.78, -1.05], [1.0, -.82], [1.0, .62], [.9, .78]])]])} | bevel(sharp,0.015)`);
  kubah(K, 'palkak', { x: -.52, y: .28, z: zt - .02, r: .31, t: .2, kaca: 7, di: 'kasemat' }); palkaTank(K, 'palkap', { x: .5, y: .2, z: zt, a: .27, b: .32, engsel: 'r', di: 'kasemat', orang: 'pengisi' }); K.add('kipas', `${bubut([[0, 0], [.16, 0], [.16, .05], [0, .09]], 18)} | move(0,0.55,${zt - .01})`, K.W.b); K.add('bidik', `${kotak(.2, .2, .16, -.5, -.6, zt + .06, .02)}`, K.W.b); K.add('bidik_kaca', kotak(.14, .02, .07, -.5, -.705, zt + .09), KACA);
  senapanAtap(K, .5, -.42, zt - .02, { tiang: .16, k: .85 }); K.add('perisai_mg', `${kotak(.62, .02, .36, .5, -.52, zt + .26, 0, [-14, 0, 0])} | cut(${kotak(.12, .4, .2, .5, -.52, zt + .2)})`, K.W.a);
  K.add('celah_sopir', `${kotak(.36, .09, .16, -.52, -1.56, 1.36, .02, [-15, 0, 0])}`, K.W.b); K.add('celah_sopir_kaca', kotak(.22, .02, .035, -.52, -1.615, 1.36), HITAM); K.ulang('sepatu_cadangan', kotak(.38, .11, .045, 0, 0, 0, .01), [-.42, 0, .42].flatMap(x => [0, 1].map(i => [x, -2.66 - i * .06, .72 + i * .11])), BESI, Array(6).fill([64, 0, 0])); lampu(K, 'lampu', [[0, -2.42, 1.08]], .085, { jaga: false }); kaitTank(K, 'kait', [[-.6, -2.72, .7], [.6, -2.72, .7]]); kaitTank(K, 'kait_belakang', [[-.6, 2.74, .7], [.6, 2.74, .7]], 1);
  DUA.forEach(([s]) => { kisi(K, 'kisi', { x: s * .42, y: 1.45, z: 1.49, w: .6, d: .44, n: 6, rx: -3 }); kisi(K, 'kisi_b', { x: s * .42, y: 2.05, z: 1.455, w: .6, d: .44, n: 6, rx: -3 }); }); gulungan(K, 'terpal', 0, 2.42, 1.55, 1.5, .11, KANVAS); jeriken(K, 'jeriken', 1.05, 1.35, 1.72, K.W.c); jeriken(K, 'jeriken_b', -1.05, 1.35, 1.72, K.W.b); K.ulang('roda_cadangan', bubut([[0, -.1], [.25, -.1], [.25, .1], [.15, .1], [.13, .03], [0, .06]], 22), [[.72, 1.95, 1.58], [-.72, 1.95, 1.58]], K.W.b); K.add('knalpot', silinder(.11, 1.1, 0, 2.84, .95, 'x', 18), BAJA_TUA);
  rok(K, { x: 1.44, sisi: [[-2.0, 1.0], [-1.85, 1.5], [1.95, 1.5], [2.2, 1.0], [2.1, .72], [-1.9, .72]], t: .014, n: 5, engsel: .05 });
  K.part('laras', [.12, -1.0, 1.52], ['x', -.35, .1], () => { K.add('mantel', bubutY([[0, -.45], [.24, -.45], [.29, -.2], [.27, .06], [.2, .3], [.13, .52], [.12, .6], [0, .6]], .12, -1.42, 1.52, 28), K.W.a); larasTank(K, { x: .12, y: -1.95, z: 1.52, L: 1.75, r0: .078, r1: .055, rem: 'ganda' }); });
  antena(K, 'antena', -1.0, .95, 1.5, 1.7); antena(K, 'antena_b', 1.0, .95, 1.5, 1.7);
});

/* ---------- PENGHANCUR TANK MUNGIL 1944 ---------- acuan Jagdpanzer 38(t) Hetzer. P 6,27 × L 2,63 × T 2,17.
   Ciri: tubuh kecil berbentuk kura-kura, semua pelat miring tajam, 4 roda besar, meriam digeser ke kanan dengan mantel "kepala babi" besar, senapan mesin kendali dari dalam di atap. */
T('penghancur-tank-mungil-44', { nama: 'Penghancur tank mungil 1944', kelompok: SERBU, acuan: 'Jagdpanzer 38(t) Hetzer', tahun: 1944, ukuran: [2.63, 6.27, 2.17] }, ['#ad9a68', '#96855a', '#6f7550', '#87634a'], K => {
  const zt = 1.78; K.luas = [-2.4, 2.4, 1.2, 2];
  lambung(K, { nama: 'bak', sisi: [[-2.3, .8], [-1.95, .4], [2.1, .4], [2.45, .95]], tampang: [[.8, 0], [.8, 3]], belang: false, bahan: K.W.b }); lambung(K, { sisi: [[-2.44, 1.0], [-2.05, .72], [2.2, .72], [2.45, 1.0], [2.1, 1.62], [.45, zt], [-.95, zt]], tampang: [[.8, 0], [.8, .95], [1.28, 1.0], [1.28, 1.06], [.7, zt + .01], [.7, 3]] });
  spatbor(K, { x0: .82, x1: 1.28, y0: -2.0, y1: 2.1, z: 1.0, depan: [.4, .32], belakang: [.25, .22] }); kaki(K, { x: 1.06, w: .35, R: .4, lebar: .18, roda: [-1.3, -.42, .46, 1.34], gigi: [-2.0, .66, .29], gigiN: 19, pemalas: [2.05, .55, .26], idler: { gaya: 'jari', n: 6 }, rol: [[-.55, .98]], gaya: 'cekung', baut: 14, ban: .1, dobel: false, pola: 'gerigi', pitch: .1, t: .04, bb: .8, kendur: .03 });
  rok(K, { x: 1.29, sisi: [[-1.95, .98], [-1.7, .72], [1.8, .72], [2.0, .98]], t: .014, n: 4, engsel: .05 });
  palkaTank(K, 'palkap', { x: -.3, y: .02, z: zt, a: .24, b: .3, engsel: 'l', di: 'lambung', orang: 'pengisi' }); palkaTank(K, 'palkak', { x: .42, y: 1.0, z: 1.73, a: .24, b: .24, rx: -5.5, engsel: 'b', di: 'lambung', orang: 'komandan' }); K.add('bidik', `${prismaZ(lingkar(14, .26, (a, b) => [a * .6 - .35, b - .55], 0), zt - .01, zt + .03)} | add(${silinder(.05, .2, -.35, -.62, zt + .08, 'z', 12)})`, K.W.b); periskopLuar(K, 'periskop', [[-.52, -1.32, 1.52]], .9);
  senapanAtap(K, .1, -.35, zt, { tiang: .12, k: .8 }); K.add('perisai_mg', DUA.map(([s]) => kotak(.02, .5, .24, .1 + s * .17, -.4, zt + .2, 0, [0, 0, s * 14])).join(' | add(') + ')', K.W.a);
  kisi(K, 'kisi', { x: -.35, y: 1.35, z: 1.7, w: .55, d: .6, n: 6, rx: -5.5 }); K.add('knalpot', silinder(.1, .65, .3, 1.95, 1.78, 'x', 16), BAJA_TUA); lampu(K, 'lampu', [[-.95, -2.05, 1.2]], .08, { jaga: false }); kaitTank(K, 'kait', [[-.6, -2.36, .85], [.6, -2.36, .85]]); kaitTank(K, 'kait_belakang', [[-.55, 2.42, .85], [.55, 2.42, .85]], 1); K.add('celah_sopir', `${kotak(.3, .1, .06, -.45, -1.72, 1.4, .015)}`, K.W.b); perkakas(K, 'alat', -1.06, 1.3, 1.24, { tegak: true, s: -1 }); lampuBelakang(K, [[-.95, 2.3, 1.12]]); K.ulang('sepatu_cadangan', kotak(.3, .09, .04), [.7, .7, .7].map((x, i) => [x, 2.32 - i * .055, 1.24 + i * .1]), BESI, Array(3).fill([-62, 0, 0]));
  K.part('laras', [.38, -1.25, 1.35], ['x', -.21, .1], () => { K.add('mantel', bubutY([[0, -.5], [.28, -.5], [.34, -.2], [.31, .1], [.21, .36], [.14, .6], [.12, .7], [0, .7]], .38, -1.72, 1.35, 28), K.W.a); larasTank(K, { x: .38, y: -2.36, z: 1.35, L: 1.52, r0: .075, r1: .055 }); });
  antena(K, 'antena', -.75, 1.75, 1.62, 1.7);
});

/* ---------- PENGHANCUR TANK PELAT MIRING 1944 ---------- acuan Jagdpanther. P 9,87 × L 3,42 × T 2,71.
   Ciri: lambung Panther yang pelat depannya diteruskan lurus ke atap tanpa menara, laras 88 mm panjang keluar dari kerah kotak bulat di tengah. */
T('penghancur-tank-miring-44', { nama: 'Penghancur tank pelat miring 1944', kelompok: SERBU, acuan: 'Jagdpanther', tahun: 1944, ukuran: [3.42, 9.87, 2.71] }, ['#ad9a68', '#96855a', '#6f7550', '#87634a'], K => {
  const zt = lambungPanther(K, { kasemat: true }), za = 2.6;
  K.kulitC('kasemat', `${loftZ([[zt - .5, cermin([[1.36, -2.4], [1.42, -2.2], [1.42, 1.15], [1.38, 1.24]])], [za, cermin([[.95, -.96], [.99, -.9], [.99, .85], [.95, .92]])]])} | bevel(sharp,0.015)`);
  palkaTank(K, 'palkak', { x: -.5, y: .28, z: za, r: .27, di: 'kasemat', orang: 'komandan' }); palkaTank(K, 'palkap', { x: .5, y: .28, z: za, r: .27, di: 'kasemat', orang: 'pengisi' }); periskopLuar(K, 'periskop_atap', [[-.5, -.35, za], [.5, -.35, za], [0, .55, za, 180]]); K.add('bidik', prismaZ(lingkar(16, .32, (a, b) => [a * .45 - .05, b - .45]), za - .01, za + .035), K.W.b); K.add('kipas', `${bubut([[0, 0], [.17, 0], [.17, .05], [0, .09]], 20)} | move(0,0.2,${za - .01})`, K.W.b); palkaTank(K, 'pintub', { x: 0, y: 1.1, z: 2.22, r: .27, rx: -68, engsel: 'l' }); K.ulang('gelang', 'torus(0.055,0.017,segs=12,rings=6) | rot(90,0,0)', DUA.flatMap(([s]) => [[s * .85, -.8, za + .03], [s * .85, .8, za + .03]]), BESI);
  K.part('laras', [0, -1.35, 1.98], ['x', -.24, .14], () => { K.add('kerah_luar', `${prismaY(rrect(.44, .34, .16, .16, 4).map(([a, b]) => [a, b + 1.98]), -2.35, -1.5)} | bevel(sharp,0.03)`, K.W.b); K.add('mantel', bubutY([[0, -.3], [.3, -.3], [.31, .1], [.22, .34], [.15, .6], [.14, .72], [0, .72]], 0, -2.35, 1.98, 28), K.W.a); larasTank(K, { y: -3.02, z: 1.98, L: 3.05, r0: .115, r1: .078, rem: 'ganda' }); });
  antena(K, 'antena', -1.0, 1.35, zt, 1.9);
});

/* ---------- PENGHANCUR TANK RAKSASA 1944 ---------- acuan Jagdtiger. P 10,65 × L 3,63 × T 2,95. Ciri: lambung Tiger II diperpanjang dengan rumah kotak tinggi di tengah dan meriam 128 mm. */
T('penghancur-tank-raksasa-44', { nama: 'Penghancur tank raksasa 1944', kelompok: SERBU, acuan: 'Jagdtiger', tahun: 1944, ukuran: [3.63, 10.65, 2.95] }, ['#ab9866', '#948358', '#6d7450', '#85614a'], K => {
  const { zt } = lambungTiger2(K, { perpanjang: .22 }), za = 2.84;
  K.kulitC('kasemat', `${loftZ([[zt - .4, cermin([[1.4, -1.32], [1.46, -1.24], [1.46, 1.42], [1.38, 1.5]])], [za, cermin([[1.05, -1.08], [1.1, -1.0], [1.1, 1.28], [1.02, 1.34]])]])} | bevel(sharp,0.015)`);
  palkaTank(K, 'palkak', { x: .58, y: -.55, z: za, r: .28, di: 'kasemat', orang: 'komandan' }); palkaTank(K, 'palkap', { x: -.45, y: .65, z: za, a: .3, b: .24, engsel: 'l', di: 'kasemat', orang: 'pengisi' }); periskopLuar(K, 'periskop_atap', [[.95, -.5, za, 90], [-.95, .1, za, -90], [.5, .8, za, 180]]); K.add('bidik', `${prismaZ(lingkar(16, .34, (a, b) => [a * .5 - .45, b - .5]), za - .01, za + .035)} | add(${silinder(.06, .24, -.45, -.62, za + .1, 'z', 12)})`, K.W.b); K.add('kipas', `${bubut([[0, 0], [.18, 0], [.18, .05], [0, .09]], 20)} | move(0.1,0.35,${za - .01})`, K.W.b);
  DUA.forEach(([s, n]) => A.pintuTegak(K, 'pintub' + n, { x: s * .3, y: 1.47, z: 2.34, w: .58, t: .66, sisi: 'b', engsel: s, miring: 9 })); K.ulang('sepatu_cadangan', kotak(.05, .16, .62, 0, 0, 0, .01), DUA.flatMap(([s]) => [-.5, -.28, -.06, .5, .72].map(y => [s * 1.35, y, 2.28])), BESI, DUA.flatMap(([s]) => Array(5).fill([0, -s * 17.5, 0]))); K.ulang('gelang', 'torus(0.055,0.017,segs=12,rings=6) | rot(90,0,0)', DUA.flatMap(([s]) => [[s * .95, -.9, za + .03], [s * .95, 1.15, za + .03]]), BESI);
  K.part('laras', [0, -1.2, 2.32], ['x', -.24, .12], () => { K.add('mantel', bubutY([[0, -.3], [.42, -.3], [.42, -.02], [.34, .22], [.25, .5], [.19, .85], [.18, .98], [0, .98]], 0, -1.38, 2.32, 30), K.W.a); larasTank(K, { y: -2.32, z: 2.32, L: 4.45, r0: .145, r1: .1 }); });
  antena(K, 'antena', -1.1, 1.9, zt, 1.9);
});

/* ---------- PENGHANCUR TANK TERBUKA 1943 ---------- acuan Marder III Ausf. M. P 4,95 × L 2,15 × T 2,48.
   Ciri: bak penembak terbuka di belakang berperisai tipis tinggi, meriam 75 mm panjang menonjol ke depan di atas mesin tengah, 4 roda besar. */
T('penghancur-tank-terbuka-43', { nama: 'Penghancur tank bak terbuka 1943', kelompok: SERBU, acuan: 'Marder III Ausf. M', tahun: 1943, ukuran: [2.15, 4.95, 2.48] }, ['#ad9a68', '#96855a', '#6f7550'], K => {
  K.luas = [-2, 2.2, 1, 2]; 
  lambung(K, { nama: 'bak', sisi: [[-2.1, .8], [-1.75, .4], [2.1, .4], [2.3, .7], [2.3, 1.0], [-2.1, .95]], tampang: [[.72, 0], [.72, 3]], belang: false, bahan: K.W.b }); lambung(K, { sisi: [[-2.1, .9], [-1.2, 1.28], [-1.1, 1.42], [.4, 1.42], [.5, .9]], tampang: [[.72, 0], [.72, 2]] }); K.add('rumah_sopir', `${prismaX([[-1.62, 1.0], [-1.45, 1.52], [-.75, 1.52], [-.75, 1.0]], .18, .74)} | bevel(sharp,0.02)`, K.W.a); K.add('celah_sopir', kotak(.3, .04, .05, .46, -1.555, 1.36), HITAM);
  spatbor(K, { x0: .73, x1: 1.07, y0: -1.8, y1: 1.95, z: .96, depan: [.32, .26], belakang: [.25, .2] }); kaki(K, { x: .92, w: .29, R: .385, lebar: .16, roda: [-1.22, -.36, .5, 1.36], gigi: [-1.82, .62, .27], gigiN: 19, pemalas: [2.0, .52, .25], idler: { gaya: 'jari', n: 6 }, rol: [[-.5, .93]], gaya: 'cekung', baut: 14, ban: .1, dobel: false, pola: 'gerigi', pitch: .1, t: .04, bb: .72, kendur: .03 });
  kisi(K, 'kisi', { x: -.3, y: -.2, z: 1.43, w: .6, d: .9, n: 8 }); K.add('knalpot', `${silinder(.09, .9, -.85, .35, 1.12, 'y', 14)}`, BAJA_TUA); lampu(K, 'lampu', [[-.88, -1.75, 1.1]], .075, { jaga: false }); kaitTank(K, 'kait', [[-.45, -2.05, .72], [.45, -2.05, .72]]);
  // bak penembak: dinding miring tipis, lantai, rak peluru, kursi
  const zb = 1.02, dinding = (d) => loftZ([[zb + (d ? .03 : 0), cermin([[.86 - d, .25 + d], [1.02 - d, .5], [1.02 - d, 2.1], [.95 - d, 2.28 - d]])], [2.42 + (d ? .02 : 0), cermin([[.62 - d, .5 + d], [.86 - d, .72], [.86 - d, 2.0], [.82 - d, 2.14 - d]])]]);
  K.kulitC('bak_penembak', `${dinding(0)} | cut(${dinding(.022)}) | cut(${kotak(.86, .8, .96, 0, .3, 2.0)})`); K.add('lantai', kotak(1.86, 1.95, .03, 0, 1.27, zb + .045), K.W.c);
  K.ulang('peluru', bubut([[0, 0], [.045, 0], [.042, .46], [.03, .5], [.028, .62], [0, .76]], 10), DUA.flatMap(([s]) => deret(1.35, 1.95, 5).map(y => [s * .74, y, zb + .07])), M('brass', hex('#b8934c'), .35, .8)); K.ulang('rak_pita', kotak(.02, .74, .04), DUA.map(([s]) => [s * .685, 1.65, zb + .4]), K.W.b); K.ulang('kursi', `${silinder(.15, .05, 0, 0, .34, 'z', 16)} | add(${silinder(.025, .34, 0, 0, .17, 'z', 8)})`, [[-.42, 1.15, zb + .05], [.42, 1.3, zb + .05]], KULIT);
  K.orang('duduk', -.42, 1.15, zb + .42, 'penembak'); K.orang('berdiri', .35, 1.75, zb + .06, 'pengisi');
  K.part('laras', [0, .72, 1.95], ['x', -.22, .09], () => {
    K.add('sungsang', `${kotak(.3, .32, .32, 0, 1.28, 1.95, .025)} | add(${kotak(.24, .8, .12, 0, .85, 1.79, .02)}) | add(${silinder(.04, .9, -.09, .75, 2.11, 'y', 12)}) | add(${silinder(.04, .9, .09, .75, 2.11, 'y', 12)})`, K.W.c); K.add('perisai', `${prismaY(cermin([[.42, 1.6], [.5, 2.22], [.36, 2.36]]), .33, .355)} | cut(${silinder(.12, .5, 0, .34, 1.95, 'y', 16)})`, K.W.a);
    larasTank(K, { y: 1.15, z: 1.95, L: 3.35, r0: .085, r1: .052, rem: 'ganda' }); K.add('roda_putar', `torus(0.11,0.012,segs=16,rings=5) | rot(0,90,0) | move(-0.3,0.95,1.85)`, HITAM); K.add('bidik', silinder(.03, .4, -.2, .72, 2.09, 'y', 10), HITAM);
  });
  K.add('penyangga', `${prismaX([[.35, 1.0], [1.1, 1.0], [.85, 1.8], [.6, 1.8]], -.2, .2)} | bevel(sharp,0.02)`, K.W.c); K.add('klem_laras', pipa([[-.35, -1.75, 1.02], [-.08, -1.72, 1.86], [.08, -1.72, 1.86], [.35, -1.75, 1.02]], .025), K.W.c); antena(K, 'antena', -.9, 2.1, 2.0, 1.6);
});

/* =====================================================================================================
   SOVIET PD II
   ===================================================================================================== */
/** sasis & lambung KV/IS: 6 roda baja kecil + 3 rol atas, gigi belakang */
function lambungKV(K, { is2 = false, palka = true } = {}) {
  const zt = is2 ? 1.58 : 1.66;
  lambung(K, { nama: 'bak', sisi: [[-3.1, .85], [-2.7, .46], [2.7, .46], [3.2, .95], [3.2, 1.12], [-3.1, 1.12]], tampang: [[.86, 0], [.86, 3]], belang: false, bahan: K.W.b });
  if (is2) lambung(K, { sisi: [[-3.35, .95], [-2.95, .62], [2.7, .62], [3.3, 1.0], [2.95, 1.5], [1.3, zt], [-1.75, zt], [-2.15, 1.42]], tampang: [[.86, 0], [.86, 1.02], [1.22, 1.05], [1.12, zt], [1.1, 3]], denah: cermin([[.6, -3.35], [.95, -1.95], [1.22, -1.75], [1.22, 3.3]]) });
  else lambung(K, { sisi: [[-3.3, 1.02], [-2.95, .62], [2.7, .62], [3.3, 1.05], [2.75, 1.5], [1.7, zt], [-1.95, zt], [-2.15, 1.24]], tampang: [[.86, 0], [.86, 1.02], [1.16, 1.03], [1.14, zt], [1.1, 3]], denah: cermin([[.86, -3.35], [.86, -2.1], [1.16, -1.95], [1.16, 3.3]]) });
  const xr = is2 ? 1.14 : 1.21; spatbor(K, { x0: .88, x1: is2 ? 1.45 : 1.54, y0: -2.95, y1: 2.95, z: 1.1, depan: [.34, .26], belakang: [.28, .24], siku: 5 });
  kaki(K, { x: xr, w: is2 ? .6 : .68, R: .27, lebar: .44, roda: deret(-2.12, 2.1, 6), gigi: [2.78, .68, .34], gigiN: 14, pemalas: [-2.82, .7, .3], idler: { gaya: 'jari', n: 6 }, rol: [[-1.35, .93], [0, .94], [1.35, .93]], rr: .11, gaya: is2 ? 'datar' : 'jari', n: 8, ban: .06, karet: BESI, pola: 'gerigi', pitch: .16, bb: .86, kendur: .03 });
  kisi(K, 'kisi', { y: 2.02, z: is2 ? 1.545 : 1.64, w: 1.7, d: .38, n: 6, rx: is2 ? -3 : -8 }); K.add('tutup_mesin', `${bubut([[0, 0], [.34, 0], [.34, .05], [.2, .1], [0, .1]], 24)} | move(0,1.38,${zt - .01})`, K.W.b); K.ulang('knalpot', `${pipa([[0, -.1, 0], [0, .08, .06], [0, .22, .02]], .07)}`, [[-.55, 2.45, is2 ? 1.56 : 1.6], [.55, 2.45, is2 ? 1.56 : 1.6]], BAJA_TUA);
  kaitTank(K, 'kait', [[-.62, -3.28, .98], [.62, -3.28, .98]]); kaitTank(K, 'kait_belakang', [[-.62, 3.28, .95], [.62, 3.28, .95]], 1); lampu(K, 'lampu', [[-1.05, -2.6, 1.32]], .09, { jaga: false });
  bak(K, 'peti', DUA.map(([s]) => [s * (xr + .1), 1.2, 1.11, .36, 1.0, .26])); bak(K, 'peti_b', [[xr + .1, -1.2, 1.11, .36, .8, .24]]); perkakas(K, 'alat', -xr - .12, -1.0, 1.12); kabel(K, 'kabel', [[xr + .2, -2.6, 1.13], [xr + .04, -1.9, 1.13], [xr + .26, -.6, 1.13], [xr + .2, .5, 1.13]]); if (is2) balok(K, 'balok', 0, 3.42, 1.25, 2.0, .11); else balok(K, 'balok', xr + .15, 2.3, 1.24, 1.0, .1, 'y');
  if (palka) { palkaTank(K, 'palkap', { x: .45, y: -1.62, z: zt, r: .26, di: 'lambung', orang: 'penembak depan' }); }
  return zt;
}
/** menara KV-1: pelat las bersisi miring membulat ke belakang */
/* ---------- TANK BERAT 1941 ---------- acuan KV-1. P 6,75 × L 3,32 × T 2,71. Ciri: lambung tinggi kekar, 6 roda baja kecil + 3 rol, rantai lebar, menara segi panjang bersisi miring dengan senapan mesin di belakangnya, laras 76 mm pendek. */
T('tank-berat-41', { nama: 'Tank berat 1941', kelompok: PD2, acuan: 'KV-1 1941', tahun: 1941, ukuran: [3.32, 6.75, 2.71] }, ['#5a6843', '#4b5838'], K => {
  const zt = lambungKV(K), yc = -.55, zr = zt + .02;
  K.add('celah_sopir', `${kotak(.36, .08, .16, -.1, -2.14, 1.44, .02, [-20, 0, 0])}`, K.W.b); K.add('celah_sopir_kaca', kotak(.22, .02, .04, -.1, -2.19, 1.44), KACA); K.add('bola_mg', `${bola(.16, .16, .16, .62, -2.1, 1.42)} | add(${silinder(.2, .08, .62, -2.1, 1.42, 'y', 20)})`, K.W.b); K.add('bola_mg_laras', silinder(.028, .36, .62, -2.36, 1.42, 'y', 10), SENJATA);
  K.part('menara', [0, yc, zr], ['y', -3.14, 3.14], () => {
    cincin(K, yc, zr, .88, .07); menaraLas(K, [[zr + .03, [[.6, yc - 1.08], [.98, yc - .55], [1.0, yc + .6], [.82, yc + 1.25], [.5, yc + 1.45]]], [zr + .88, [[.5, yc - .9], [.78, yc - .48], [.8, yc + .55], [.66, yc + 1.16], [.42, yc + 1.32]]]]);
    palkaTank(K, 'palkak', { x: .32, y: yc + .42, z: zr + .88, r: .29, di: 'cangkang', orang: 'komandan' }); K.add('kipas', `${bubut([[0, 0], [.17, 0], [.17, .06], [0, .1]], 20)} | move${P(-.35, yc + .85, zr + .87)}`, K.W.b); periskopLuar(K, 'periskop', [[-.45, yc - .35, zr + .87], [.45, yc - .35, zr + .87], [-.6, yc + .3, zr + .87, -90], [.0, yc + 1.05, zr + .87, 180]]); K.add('mg_belakang', `${bola(.13, .13, .13, 0, yc + 1.38, zr + .4)} | add(${silinder(.028, .34, 0, yc + 1.6, zr + .4, 'y', 10)})`, SENJATA);
    K.add('celah', satukan(DUA.map(([s]) => kotak(.04, .18, .035, s * .905, yc + .1, zr + .4))), HITAM); pegangan2(K, 'pegangan', DUA.flatMap(([s]) => [[s * .9, yc - .25, zr + .45], [s * .86, yc + .8, zr + .45]]), .3, 'y', [0, 0, .08]);
    K.part('laras', [0, yc - .88, zr + .46], ['x', -.4, .1], () => { K.add('mantel', `${prismaZ(cr([[-.42, .14], [-.4, -.12], [-.24, -.28], [.24, -.28], [.4, -.12], [.42, .14]], 3), -.28, .28)} | bevel(sharp,0.05,segs=2) | move${P(0, yc - 1.02, zr + .46)}`, K.W.a); K.add('kerah', bubutY([[0, 0], [.17, 0], [.15, .2], [0, .2]], 0, yc - 1.26, zr + .46, 20), K.W.b); larasTank(K, { y: yc - 1.4, z: zr + .46, L: 1.45, r0: .085, r1: .06 }); });
  });
  antena(K, 'antena', .95, -1.75, zt, 1.7);
});
/* ---------- TANK BERAT MENARA KOTAK TINGGI 1940 ---------- acuan KV-2. P 6,95 × L 3,32 × T 3,24. Ciri: menara kotak raksasa setinggi orang dengan meriam howitzer 152 mm pendek gemuk. */
T('tank-berat-menara-kotak-40', { nama: 'Tank berat menara kotak raksasa 1940', kelompok: PD2, acuan: 'KV-2', tahun: 1940, ukuran: [3.32, 6.95, 3.24] }, ['#5a6843', '#4b5838'], K => {
  const zt = lambungKV(K), yc = -.45, zr = zt + .02;
  K.add('celah_sopir', `${kotak(.36, .08, .16, -.1, -2.14, 1.44, .02, [-20, 0, 0])}`, K.W.b); K.add('celah_sopir_kaca', kotak(.22, .02, .04, -.1, -2.19, 1.44), KACA); K.add('bola_mg', `${bola(.16, .16, .16, .62, -2.1, 1.42)} | add(${silinder(.2, .08, .62, -2.1, 1.42, 'y', 20)})`, K.W.b); K.add('bola_mg_laras', silinder(.028, .36, .62, -2.36, 1.42, 'y', 10), SENJATA);
  K.part('menara', [0, yc, zr], ['y', -3.14, 3.14], () => {
    cincin(K, yc, zr, .92, .07); menaraLas(K, [[zr + .03, [[.72, yc - 1.12], [1.06, yc - .72], [1.06, yc + 1.05], [.95, yc + 1.38]]], [zr + 1.36, [[.68, yc - 1.05], [1.0, yc - .68], [1.0, yc + 1.0], [.9, yc + 1.3]]]]);
    palkaTank(K, 'palkak', { x: .5, y: yc + .5, z: zr + 1.36, r: .28, di: 'cangkang', orang: 'komandan' }); periskopLuar(K, 'periskop', [[-.6, yc - .5, zr + 1.35], [.6, yc - .5, zr + 1.35], [-.75, yc + .4, zr + 1.35, -90], [0, yc + 1.0, zr + 1.35, 180]]); K.add('kipas', `${bubut([[0, 0], [.18, 0], [.18, .06], [0, .1]], 20)} | move${P(-.25, yc + .1, zr + 1.35)}`, K.W.b);
    A.pintuTegak(K, 'pintub', { x: -.1, y: yc + 1.35, z: zr + .72, w: .6, t: .75, sisi: 'b', engsel: -1, miring: 3, celah: true }); K.add('mg_belakang', `${bola(.13, .13, .13, .52, yc + 1.34, zr + .75)} | add(${silinder(.028, .34, .52, yc + 1.55, zr + .75, 'y', 10)})`, SENJATA); pegangan2(K, 'tangga', DUA.flatMap(([s]) => [.25, .55, .85, 1.12].map(z => [s * 1.045, yc + .85, zr + z])), .34, 'y', [0, 0, .0]); K.ulang('tangga_anak', pipa([[0, -.17, 0], [.08, -.17, 0], [.08, .17, 0], [0, .17, 0]], .014), [.25, .55, .85, 1.12].flatMap(z => [[1.03, yc + .85, zr + z]]), BESI); K.ulang('tangga_kiri', pipa([[0, -.17, 0], [-.08, -.17, 0], [-.08, .17, 0], [0, .17, 0]], .014), [.25, .55, .85, 1.12].map(z => [-1.03, yc + .85, zr + z]), BESI);
    garis(K, 'las', DUA.flatMap(([s]) => [[.016, .035, 1.25, s * 1.035, yc - .1, zr + .7, 0, -s * 2.6, 0]])); baut(K, 'keling', DUA.flatMap(([s]) => deret(.15, 1.22, 7).flatMap(z => [[s * (1.062 - z * .045), yc - .6, zr + z], [s * (1.062 - z * .045), yc + .4, zr + z]])), .02, 'x'); K.ulang('gelang', 'torus(0.06,0.018,segs=12,rings=6) | rot(90,0,0)', DUA.flatMap(([s]) => [[s * .7, yc - .85, zr + 1.39], [s * .7, yc + 1.05, zr + 1.39]]), BESI);
    K.part('laras', [0, yc - 1.0, zr + .62], ['x', -.21, .08], () => { K.add('mantel', `${kotak(1.0, .3, .8, 0, yc - 1.15, zr + .62, .06)} | add(${bubutY([[0, 0], [.33, 0], [.31, .2], [.24, .3], [0, .3]], 0, yc - 1.28, zr + .62, 26)})`, K.W.a); larasTank(K, { y: yc - 1.55, z: zr + .62, L: 1.52, r0: .185, r1: .14, kal: .085, profil: [[.2, 0], [.19, .8], [.15, .84], [.145, 1.3], [.18, 1.34], [.18, 1.52]] }); K.add('mg', silinder(.024, .3, .36, yc - 1.4, zr + .72, 'y', 10), SENJATA); });
  });
});
/* ---------- TANK BERAT LARAS BESAR 1944 ---------- acuan IS-2. P 9,90 × L 3,09 × T 2,73. Ciri: hidung lambung menyempit miring, menara cor membulat besar dengan kubah di kiri, laras 122 mm sangat panjang ber-rem ganda besar, tangki silinder di sisi belakang. */
T('tank-berat-laras-besar-44', { nama: 'Tank berat laras besar 1944', kelompok: PD2, acuan: 'IS-2', tahun: 1944, ukuran: [3.09, 9.9, 2.73] }, ['#56653f', '#485534'], K => {
  const zt = lambungKV(K, { is2: true, palka: false }), yc = -.72, zr = zt + .02;
  K.add('celah_sopir', `${kotak(.42, .1, .14, 0, -2.2, 1.44, .02, [-18, 0, 0])}`, K.W.b); K.add('celah_sopir_kaca', kotak(.26, .02, .045, 0, -2.255, 1.44), KACA); periskopLuar(K, 'periskop_sopir', [[-.3, -1.6, zt], [.3, -1.6, zt]]);
  drum(K, 'drum', DUA.flatMap(([s]) => [[s * 1.27, 2.05, 1.52]]), .2, .85, 'y'); K.ulang('sepatu_cadangan', kotak(.55, .15, .05, 0, 0, 0, .01), [-.3, .3].flatMap(x => [0, 1].map(i => [x, -3.18 + i * .11, .83 - i * .09])), BESI, Array(4).fill([-40, 0, 0]));
  K.part('menara', [0, yc, zr], ['y', -3.14, 3.14], () => {
    cincin(K, yc, zr, .94, .08); menaraCor(K, [[zr + .03, .92, .95, 1.05, 2.4], [zr + .18, 1.06, 1.05, 1.45, 2.7], [zr + .42, 1.02, 1.06, 1.56, 2.7], [zr + .66, .84, .92, 1.4, 2.6], [zr + .77, .7, .75, 1.22, 2.5], [zr + .8, .5, .5, 1.0, 2.4]], yc);
    kubah(K, 'palkak', { x: -.42, y: yc + .5, z: zr + .73, r: .31, t: .2, kaca: 6 }); palkaTank(K, 'palkap', { x: .42, y: yc + .42, z: zr + .79, r: .26, di: 'cangkang', orang: 'pengisi' }); K.add('kipas', `${bubut([[0, 0], [.18, 0], [.18, .06], [0, .11]], 20)} | move${P(.1, yc - .2, zr + .79)}`, K.W.b); periskopLuar(K, 'periskop', [[-.4, yc - .3, zr + .78], [.45, yc - .28, zr + .78]]); K.add('mg_belakang', `${bola(.12, .12, .12, -.35, yc + 1.48, zr + .42)} | add(${silinder(.026, .3, -.35, yc + 1.68, zr + .42, 'y', 10)})`, SENJATA);
    pegangan2(K, 'pegangan', DUA.flatMap(([s]) => [[s * 1.0, yc, zr + .46], [s * .97, yc + .7, zr + .46]]), .34, 'y', [0, 0, .08]); K.part('mgatap', [-.42, yc + .5, zr + 1.2], ['y', -3.14, 3.14], () => senapanAtap(K, -.42, yc + .18, zr + .93, { tiang: .16, k: 1.05 }));
    K.part('laras', [0, yc - .85, zr + .42], ['x', -.35, .05], () => { K.add('mantel', `${prismaZ(cr([[-.6, .2], [-.56, -.06], [-.3, -.26], [.3, -.26], [.56, -.06], [.6, .2]], 3), -.33, .3)} | bevel(sharp,0.07,segs=2) | move${P(0, yc - 1.0, zr + .42)}`, K.W.a); K.add('kerah', bubutY([[0, 0], [.24, 0], [.22, .26], [.17, .36], [0, .36]], 0, yc - 1.22, zr + .42, 24), K.W.b); larasTank(K, { y: yc - 1.5, z: zr + .42, L: 3.8, r0: .135, r1: .095, rem: 'ganda' }); });
  });
  antena(K, 'antena', 1.0, -1.2, zt - .05, 1.8);
});
/* ---------- TANK KERDIL 1941 ---------- acuan T-60. P 4,10 × L 2,39 × T 1,75. Ciri: sangat rendah, 4 roda + 3 rol, menara segi delapan kerucut digeser ke kiri dengan meriam otomatis 20 mm berujung corong. */
T('tank-kerdil-41', { nama: 'Tank kerdil 1941', kelompok: PD2, acuan: 'T-60', tahun: 1941, ukuran: [2.39, 4.1, 1.75] }, ['#5d6b45', '#4e5b39'], K => {
  const zt = 1.15;
  lambung(K, { sisi: [[-1.98, .7], [-1.7, .36], [1.7, .36], [2.0, .68], [1.95, .95], [1.1, zt], [-.75, zt], [-1.15, .86]], tampang: [[.72, 0], [.72, .84], [.98, .85], [.92, zt], [.9, 3]], denah: cermin([[.7, -2.02], [.72, -1.0], [.98, -.7], [.98, 1.35], [.72, 1.6], [.72, 2.1]]) });
  spatbor(K, { x0: .73, x1: 1.18, y0: -1.65, y1: 1.65, z: .84, depan: [.28, .22], belakang: [.24, .2] }); kaki(K, { x: 1.03, w: .26, R: .26, lebar: .17, roda: [-1.05, -.4, .25, .9], gigi: [-1.62, .58, .26], gigiN: 14, pemalas: [1.6, .4, .24], rol: [[-.85, .75], [0, .76], [.85, .75]], rr: .065, pola: 'gerigi', pitch: .1, t: .038, bb: .72, dobel: false, gaya: 'jari', n: 6 });
  K.add('rumah_sopir', `${prismaX([[-1.12, .9], [-.95, zt + .14], [-.4, zt + .14], [-.4, .9]], -.28, .28)} | bevel(sharp,0.012)`, K.W.a); palkaTank(K, 'palkas', { x: 0, y: -.66, z: zt + .14, a: .22, b: .2, engsel: 'b', orang: 'sopir', turun: .9 }); K.add('celah_sopir', kotak(.24, .04, .05, 0, -1.08, 1.16), HITAM); lampu(K, 'lampu', [[-.55, -1.35, 1.0]], .075, { jaga: false }); kaitTank(K, 'kait', [[-.4, -1.93, .68], [.4, -1.93, .68]]);
  kisi(K, 'kisi', { x: .35, y: .75, z: zt + .003, w: .7, d: .5, n: 6 }); K.add('tutup_mesin', kotak(.55, .5, .035, .35, .1, zt + .012, .01), K.W.b); K.add('knalpot', silinder(.05, .7, .85, 1.1, .98, 'y', 12), BAJA_TUA); bak(K, 'peti', [[-1.0, .9, .85, .26, .6, .16]]); perkakas(K, 'alat', 1.02, -.4, .86); drum(K, 'drum', [[-1.0, 1.55, .98]], .11, .4, 'y'); K.ulang('roda_cadangan', bubut([[0, -.08], [.26, -.08], [.26, .08], [.16, .08], [.14, .03], [0, .05]], 22), [[-.3, 1.45, 1.13]], K.W.b);
  const xc = -.2, yc = .1, zr = zt + .02;
  K.part('menara', [xc, yc, zr], ['y', -3.14, 3.14], () => {
    K.add('cincin', silinder(.56, .06, xc, yc, zr, 'z', 28), K.W.c); K.kulitC('cangkang', `${loftZ([[zr + .02, lingkar(8, .6, (a, b) => [a, b + yc], Math.PI / 8)], [zr + .48, lingkar(8, .4, (a, b) => [a, b + yc], Math.PI / 8)]])} | bevel(sharp,0.012) | move(${xc},0,0)`); palkaTank(K, 'palkak', { x: xc, y: yc + .02, z: zr + .48, r: .25, engsel: 'd', di: 'cangkang', orang: 'komandan' }); periskopLuar(K, 'periskop', [[xc - .22, yc - .3, zr + .46]], .8); K.add('celah', satukan(DUA.map(([s]) => kotak(.03, .14, .03, xc + s * .48, yc, zr + .3))), HITAM);
    K.part('laras', [xc, yc - .42, zr + .24], ['x', -.4, .12], () => { K.add('mantel', `${kotak(.46, .16, .3, xc, yc - .5, zr + .24, .04)}`, K.W.b); larasTank(K, { x: xc, y: yc - .56, z: zr + .24, L: 1.28, r0: .04, r1: .024, profil: [[.055, 0], [.055, .4], [.03, .44], [.024, 1.1], [.05, 1.28]], bahan: SENJATA }); K.add('mg', silinder(.02, .24, xc + .16, yc - .68, zr + .24, 'y', 10), SENJATA); });
  });
});
/* ---------- PENGHANCUR TANK LAPIS MIRING 1943 ---------- acuan SU-85. P 8,15 × L 3,00 × T 2,45. Ciri: lambung T-34 dengan rumah depan rendah sebidang pelat depan, kubah komandan silinder di kanan, laras 85 mm dari kerah bulat di kanan tengah. */
T('penghancur-tank-lapis-miring-43', { nama: 'Penghancur tank lapis miring 1943', kelompok: SERBU, acuan: 'SU-85', tahun: 1943, ukuran: [3.0, 8.15, 2.45] }, ['#5d6b45', '#4f5c3b'], K => {
  const zt = lambungT34(K, { palka: false }), za = 2.1;
  K.kulitC('kasemat', `${loftZ([[zt - .35, cermin([[1.18, -2.45], [1.24, -2.36], [1.24, .62], [1.18, .7]])], [za, cermin([[.9, -1.36], [.94, -1.28], [.94, .4], [.88, .47]])]])} | bevel(sharp,0.015)`); palkaTank(K, 'palkas', { x: -.55, y: -2.18, z: 1.505, a: .3, b: .3, rx: 32, engsel: 'b', bantal: false, tebal: .06 }); K.gerak.palkas = ['x', 0, -1.2];
  K.add('barbet', `${bubut([[0, 0], [.4, 0], [.38, .5], [0, .5]], 26)} | move(0.62,-0.35,${za - .3})`, K.W.a); palkaTank(K, 'palkak', { x: .62, y: -.35, z: za + .2, r: .27, orang: 'komandan' }); K.lubangi('kasemat', silinder(.24, .5, -.3, .05, za, 'z', 22)); palkaTank(K, 'palkap', { x: -.3, y: .05, z: za, r: .27, orang: 'pengisi' }); periskopLuar(K, 'periskop', [[-.45, -.75, za], [.62, -.6, za + .2]]); K.ulang('kipas', bubut([[0, 0], [.17, 0], [.17, .06], [0, .1]], 20), [[.2, .15, za - .01]], K.W.b); pegangan2(K, 'pegangan_atas', DUA.flatMap(([s]) => [[s * 1.05, -.9, 1.92], [s * 1.05, 0, 1.92]]), .34, 'y', [0, 0, .08]);
  K.part('laras', [.2, -1.6, 1.78], ['x', -.4, .08], () => { K.add('mantel', `${bubutY([[0, -.3], [.36, -.3], [.38, -.02], [.31, .2], [.2, .34], [.16, .56], [0, .56]], .2, -1.92, 1.78, 28)}`, K.W.a); larasTank(K, { x: .2, y: -2.42, z: 1.78, L: 2.75, r0: .092, r1: .068 }); });
});
/* ---------- MERIAM SERBU BERAT 1943 ---------- acuan SU-152. P 8,95 × L 3,25 × T 2,45. Ciri: sasis tank berat KV dengan rumah kotak besar di depan dan howitzer 152 mm ber-rem besar. */
T('meriam-serbu-berat-43', { nama: 'Meriam serbu berat 1943', kelompok: SERBU, acuan: 'SU-152', tahun: 1943, ukuran: [3.25, 8.95, 2.45] }, ['#5a6843', '#4b5838'], K => {
  const zt = lambungKV(K, { palka: false }), za = 2.36;
  K.kulitC('kasemat', `${loftZ([[1.12, cermin([[1.22, -2.75], [1.38, -2.55], [1.38, .35], [1.3, .48]])], [za, cermin([[.92, -1.98], [1.08, -1.8], [1.08, .25], [1.02, .36]])]])} | bevel(sharp,0.015)`); palkaTank(K, 'palkak', { x: .55, y: -1.25, z: za, r: .29, di: 'kasemat', orang: 'komandan' }); palkaTank(K, 'palkap', { x: -.55, y: -1.25, z: za, r: .29, di: 'kasemat', orang: 'penembak' }); palkaTank(K, 'palkab', { x: 0, y: -.1, z: za, a: .42, b: .26, engsel: 'b', di: 'kasemat', orang: 'pengisi' }); periskopLuar(K, 'periskop', [[-.55, -1.68, za], [.55, -1.68, za], [.95, -.6, za, 90], [-.95, -.6, za, -90]]);
  K.add('celah_sopir', `${kotak(.36, .1, .16, -.72, -2.5, 1.62, .02, [-31, 0, 0])}`, K.W.b); K.add('celah_sopir_kaca', kotak(.22, .02, .045, -.72, -2.56, 1.63), KACA); drum(K, 'drum', DUA.map(([s]) => [s * 1.32, 2.05, 1.62]), .19, .85, 'y'); pegangan2(K, 'pegangan', DUA.flatMap(([s]) => [[s * 1.22, -1.4, 1.95], [s * 1.22, -.3, 1.95]]), .34, 'y', [0, 0, .09]);
  K.part('laras', [.15, -1.95, 1.85], ['x', -.31, .08], () => { K.add('mantel', bubutY([[0, -.4], [.42, -.4], [.46, -.1], [.42, .16], [.3, .38], [.24, .62], [.22, .78], [0, .78]], .15, -2.32, 1.85, 30), K.W.a); larasTank(K, { x: .15, y: -3.0, z: 1.85, L: 2.2, r0: .165, r1: .12, rem: 'ganda' }); });
  antena(K, 'antena', -.95, .1, za, 1.7);
});

/* =====================================================================================================
   INGGRIS PD II
   ===================================================================================================== */
/* ---------- TANK INFANTERI BERPERISAI TEBAL 1940 ---------- acuan Matilda II. P 5,61 × L 2,59 × T 2,52.
   Ciri: rok samping tebal berlubang lumpur menutup roda, hidung kapal lancip, menara cor bulat kecil dengan kubah silinder, laras kecil. */
T('tank-infanteri-40', { nama: 'Tank infanteri kebal 1940', kelompok: PD2, acuan: 'Matilda II', tahun: 1940, ukuran: [2.59, 5.61, 2.52] }, ['#b9a272', '#a38e62', '#6d7a72', '#5a5148'], K => {
  K.luas = [-2.7, 2.7, 1.2, 1.9]; const zt = 1.55;
  lambung(K, { sisi: [[-2.78, .95], [-2.3, .42], [2.3, .42], [2.75, .85], [2.6, 1.32], [.95, 1.45], [.85, zt], [-1.05, zt], [-1.5, 1.28], [-2.75, 1.12]], tampang: [[.78, 0], [.78, 1.3], [.92, 1.32], [.88, zt], [.8, 3]], denah: cermin([[.3, -2.82], [.62, -2.4], [.92, -1.5], [.92, 2.8]]) });
  kaki(K, { x: 1.02, w: .35, R: .17, lebar: .24, roda: deret(-1.62, 1.62, 10), gigi: [2.3, .72, .3], pemalas: [-2.35, .78, .3], rol: deret(-1.6, 1.6, 5).map(y => [y, .95]), rr: .08, pola: 'gerigi', pitch: .12, t: .045, bb: .78, lengan: 'bogi', dobel: false, kendur: .015 });
  // rok: pelat tebal dengan 5 jendela lumpur berpintu
  const rk = [[-2.3, .55], [-2.15, .42], [2.1, .42], [2.35, .6], [2.5, .92], [2.3, 1.18], [-2.35, 1.18], [-2.55, .95]]; DUA.forEach(([s]) => { K.kulitC('rok', potong(`${prismaX(rk, s * 1.24 - .035, s * 1.24 + .035)} | bevel(sharp,0.012)`, deret(-1.55, 1.55, 5).map(y => prismaX([[y - .21, .98], [y + .21, .98], [y + .16, .8], [y - .16, .8]], s * 1.24 - .2, s * 1.24 + .2)))); K.ulang('talang', `${kotak(.03, .4, .03)}`, deret(-1.55, 1.55, 5).map(y => [s * 1.275, y, .99]), K.W.b); K.add('atap_rok', kotak(.42, 4.5, .03, s * 1.05, .02, 1.17), K.W.a); baut(K, 'baut_rok', deret(-1.95, 1.95, 14).map(y => [s * 1.28, y, .54]), .022, 'x'); });
  K.add('hidung', `${bola(.36, .34, .3, 0, -2.42, .86)}`, K.W.b); DUA.forEach(([s]) => bak(K, 'bak_depan', [[s * .72, -1.95, 1.14, .5, .9, .16]])); K.add('kubah_sopir', `${prismaX([[-1.55, 1.2], [-1.45, 1.62], [-1.05, 1.66], [-1.0, 1.2]], -.26, .26)} | bevel(sharp,0.02)`, K.W.a); K.add('celah_sopir', kotak(.28, .04, .05, 0, -1.52, 1.48), HITAM); lampu(K, 'lampu', [[-.98, -2.35, 1.3], [.98, -2.35, 1.3]], .085, { jaga: false });
  kisi(K, 'kisi', { y: 1.6, z: 1.4, w: 1.2, d: .8, n: 9, rx: -4.5 }); K.ulang('knalpot', silinder(.075, .9, 0, 0, 0, 'y', 14), [[-.75, 2.2, 1.45], [.75, 2.2, 1.45]], BAJA_TUA); drum(K, 'drum', [[0, 2.72, 1.32]], .22, 1.3, 'x', K.W.b); kaitTank(K, 'kait', [[-.35, -2.55, .62], [.35, -2.55, .62]]); jeriken(K, 'jeriken', 1.05, 1.9, 1.42, K.W.c); gulungan(K, 'terpal', -1.05, 1.3, 1.3, .9, .1, KANVAS, 'y');
  const yc = -.12, zr = zt + .02;
  K.part('menara', [0, yc, zr], ['y', -3.14, 3.14], () => {
    cincin(K, yc, zr, .74, .06); menaraCor(K, [[zr + .03, .72, .78, .8, 2.3], [zr + .3, .76, .84, .84, 2.4], [zr + .55, .68, .7, .76, 2.4], [zr + .62, .55, .5, .62, 2.3]], yc); kubah(K, 'palkak', { x: -.28, y: yc + .25, z: zr + .58, r: .28, t: .28, kaca: 4 }); palkaTank(K, 'palkap', { x: .32, y: yc + .15, z: zr + .62, a: .2, b: .24, engsel: 'r', di: 'cangkang', orang: 'pengisi' }); periskopLuar(K, 'periskop', [[.25, yc - .3, zr + .6]]); asap(K, 'asap', .82, yc - .2, zr + .3, 1, { n: 2, arah: 5 }); bak(K, 'bak_menara', [[0, yc + .98, zr + .15, .8, .28, .3]]);
    K.part('laras', [0, yc - .62, zr + .32], ['x', -.35, .26], () => { K.add('mantel', `${bubut([[0, -.3], [.24, -.3], [.26, -.24], [.26, .24], [.24, .3], [0, .3]], 24)} | rot(0,90,0) | move${P(0, yc - .72, zr + .32)}`, K.W.a); K.add('selubung', `${silinder(.075, .34, 0, yc - 1.08, zr + .32, 'y', 16)}`, K.W.b); larasTank(K, { y: yc - 1.2, z: zr + .32, L: .95, r0: .042, r1: .032, bahan: K.W.c }); K.add('mg', silinder(.045, .4, .2, yc - 1.05, zr + .32, 'y', 14), K.W.b); });
  });
});
/* ---------- TANK PENJELAJAH GURUN 1941 ---------- acuan Crusader. P 5,97 × L 2,77 × T 2,24. Ciri: 5 roda besar bertipe Christie, badan rendah panjang, menara segi banyak menjorok ke bawah-luar seperti berlian. */
T('tank-penjelajah-41', { nama: 'Tank penjelajah gurun 1941', kelompok: PD2, acuan: 'Crusader', tahun: 1941, ukuran: [2.77, 5.97, 2.24] }, ['#bba675', '#a59165', '#66705f'], K => {
  K.luas = [-2.8, 2.8, 1.2, 1.8]; const zt = 1.32;
  lambung(K, { sisi: [[-2.85, .92], [-2.4, .42], [2.4, .42], [2.85, .85], [2.8, 1.15], [1.0, 1.27], [.8, zt], [-1.15, zt], [-1.5, 1.05], [-2.8, 1.05]], tampang: [[.88, 0], [.88, 3]] });
  spatbor(K, { x0: .88, x1: 1.36, y0: -2.45, y1: 2.45, z: 1.06, depan: [.36, .3], belakang: [.35, .3] }); kaki(K, { x: 1.14, w: .28, R: .4, lebar: .24, roda: [-1.72, -.84, .02, .88, 1.74], gigi: [2.5, .74, .3], gigiN: 18, pemalas: [-2.5, .74, .28], gaya: 'cekung', baut: 12, ban: .16, dobel: true, pola: 'gerigi', pitch: .11, t: .042, bb: .88, kendur: .05 });
  rok(K, { x: 1.355, sisi: [[-1.9, 1.05], [-1.9, .8], [1.9, .8], [1.9, 1.05]], t: .018, n: 4, engsel: .05 }); K.add('rumah_sopir', `${prismaX([[-1.62, .95], [-1.5, zt + .22], [-.92, zt + .22], [-.92, .95]], .02, .62)} | bevel(sharp,0.015)`, K.W.a); K.add('celah_sopir', kotak(.3, .04, .06, .32, -1.565, 1.35), HITAM); palkaTank(K, 'palkas', { x: .32, y: -1.2, z: zt + .22, a: .24, b: .2, engsel: 'r', orang: 'sopir', turun: .95 }); K.add('menara_mg', `${bubut([[0, 0], [.26, 0], [.24, .22], [0, .24]], 20)} | move(-0.45,-1.35,${zt - .22})`, K.W.a);
  DUA.forEach(([s]) => { K.add('saringan', `${prismaX([[1.6, 1.08], [1.6, 1.38], [2.35, 1.38], [2.45, 1.08]], s * 1.13 - .2, s * 1.13 + .2)} | bevel(sharp,0.03)`, K.W.b); K.add('saringan_pipa', pipa([[s * .95, 1.9, 1.38], [s * .75, 1.9, 1.45], [s * .6, 1.85, 1.27]], .05), K.W.b); }); K.add('kisi_mesin', `${kotak(1.3, 1.5, .1, 0, 1.75, 1.24, .03, [-3.7, 0, 0])}`, K.W.b); K.ulang('kisi_celah', kotak(1.0, .05, .02), deret(1.2, 2.3, 7).map(y => [0, y, 1.33 - (y - 1.2) * .066]), HITAM); drum(K, 'drum', [[0, 2.95, 1.15]], .22, 1.4, 'x', K.W.b); lampu(K, 'lampu', [[-1.1, -2.5, 1.25], [1.1, -2.5, 1.25]], .08, { jaga: false }); bak(K, 'peti', [[-1.12, .3, 1.07, .4, 1.1, .22], [1.12, -.6, 1.07, .4, .9, .22]]); perkakas(K, 'alat', -1.12, -1.2, 1.08); kaitTank(K, 'kait', [[-.5, -2.75, .75], [.5, -2.75, .75]]);
  const yc = -.05, zr = zt + .02;
  K.part('menara', [0, yc, zr], ['y', -3.14, 3.14], () => {
    cincin(K, yc, zr, .76, .06); menaraLas(K, [[zr + .03, [[.55, yc - .72], [.78, yc - .3], [.78, yc + .45], [.55, yc + .8]]], [zr + .3, [[.62, yc - 1.0], [1.02, yc - .3], [1.02, yc + .55], [.62, yc + 1.12]]], [zr + .68, [[.42, yc - .72], [.72, yc - .25], [.72, yc + .5], [.45, yc + .9]]]]);
    palkaTank(K, 'palkak', { x: 0, y: yc + .3, z: zr + .68, a: .4, b: .32, engsel: 'b', di: 'cangkang', orang: 'komandan' }); periskopLuar(K, 'periskop', [[-.35, yc - .28, zr + .67], [.35, yc - .28, zr + .67]]); K.add('kipas', `${bubut([[0, 0], [.12, 0], [.12, .05], [0, .08]], 18)} | move${P(0, yc - .45, zr + .67)}`, K.W.b); garis(K, 'las', [[.03, .5, .014, 0, yc - .4, zr + .682]]);
    K.part('laras', [0, yc - .8, zr + .34], ['x', -.35, .2], () => { K.add('mantel', `${kotak(.62, .24, .46, 0, yc - .94, zr + .34, .08)}`, K.W.a); K.add('kerah', silinder(.1, .16, 0, yc - 1.12, zr + .34, 'y', 18), K.W.b); larasTank(K, { y: yc - 1.18, z: zr + .34, L: 1.45, r0: .052, r1: .038, rem: null }); K.add('mg', silinder(.028, .26, .2, yc - 1.15, zr + .36, 'y', 10), SENJATA); });
  });
  antena(K, 'antena', -.85, 1.0, 1.25, 1.7);
});
/* ---------- TANK INFANTERI PANJANG 1943 ---------- acuan Churchill Mk VII. P 7,44 × L 3,25 × T 2,49.
   Ciri: rantai mengelilingi seluruh tinggi sisi seperti tank PD I, 11 roda kecil tiap sisi, hidung lambung terjepit di antara dua tanduk rantai, pintu bundar di sisi, menara kotak. */
T('tank-panjang-43', { nama: 'Tank infanteri panjang 1943', kelompok: PD2, acuan: 'Churchill Mk VII', tahun: 1943, ukuran: [3.25, 7.44, 2.49] }, ['#5f6040', '#504f34'], K => {
  const zt = 1.62; K.luas = [-3.6, 3.6, 1.4, 2];
  lambung(K, { sisi: [[-2.95, .82], [-2.6, .5], [3.1, .5], [3.5, .85], [3.45, 1.3], [2.9, 1.42], [1.4, 1.42], [1.3, zt], [-1.75, zt], [-1.85, 1.2], [-2.95, 1.05]], tampang: [[.86, 0], [.86, 3]] });
  DUA.forEach(([s]) => { K.kulitC('sisi_rantai', `${prismaX([[-3.05, 1.0], [-2.9, .72], [-2.5, .52], [2.8, .52], [3.2, .82], [3.15, 1.15], [2.6, 1.22], [-2.7, 1.22]], s * 1.2 - .33, s * 1.2 + .33)} | bevel(sharp,0.02)`); K.kulitC('kotak_atas', `${prismaX([[-1.75, 1.15], [-1.75, zt - .002], [1.28, zt - .002], [1.4, 1.15]], s * 1.05 - .2, s * 1.05 + .2)}`); });
  kaki(K, { x: 1.25, w: .56, R: .13, lebar: .3, roda: deret(-2.3, 2.45, 11), gigi: [3.28, .92, .33], gigiN: 23, pemalas: [-3.28, .95, .34], pola: 'gerigi', pitch: .2, t: .055, bb: .9, lengan: '', gaya: 'datar', dobel: false, ban: .08, karet: BESI, kendur: -.1, jalanAtas: 1, idler: { gaya: 'jari', n: 6 } });
  spatbor(K, { x0: .95, x1: 1.56, y0: -2.9, y1: 2.95, z: 1.5, depan: [.7, .28], belakang: [.6, .24], siku: 6 }); DUA.forEach(([s, n]) => { K.add('pintu_sisi_bingkai', `${silinder(.3, .06, s * 1.26, -.95, 1.33, 'x', 26)}`, K.W.b); K.ulang('saluran', `${kotak(.34, .95, .42, 0, 0, 0, .03)}`, [[s * 1.24, 2.0, 1.33]], K.W.a); K.ulang('saluran_kisi', kotak(.02, .06, .28), deret(1.62, 2.38, 8).map(y => [s * 1.42, y, 1.34]), HITAM); });
  K.add('muka', satukan([kotak(.42, .1, .3, .42, -1.82, 1.42, .03)]), K.W.b); K.add('muka_kaca', kotak(.26, .03, .06, .42, -1.88, 1.44), KACA); K.add('bola_mg', `${bola(.13, .13, .13, -.42, -1.82, 1.42)} | add(${silinder(.2, .06, -.42, -1.82, 1.42, 'y', 20)})`, K.W.b); K.add('bola_mg_laras', silinder(.024, .4, -.42, -2.08, 1.42, 'y', 10), SENJATA); DUA.forEach(([s, n]) => palkaTank(K, 'palkas' + n, { x: s * .42, y: -1.35, z: zt, a: .28, b: .2, engsel: n, di: 'lambung', orang: s > 0 ? 'sopir' : 'penembak depan' }));
  K.add('tutup_mesin', `${kotak(1.4, .9, .04, 0, 1.95, 1.43, .015)} | add(${kotak(.05, .9, .05, 0, 1.95, 1.44)})`, K.W.b); kisi(K, 'kisi', { y: 2.7, z: 1.424, w: 1.4, d: .4, n: 6 }); K.ulang('knalpot', `${silinder(.09, .8, 0, 0, 0, 'y', 14)}`, [[-.35, 2.3, 1.56], [.35, 2.3, 1.56]], BAJA_TUA); lampu(K, 'lampu', [[-.6, -2.8, 1.12], [.6, -2.8, 1.12]], .08, { jaga: false }); kaitTank(K, 'kait', [[-.5, -2.88, .75], [.5, -2.88, .75]]); kaitTank(K, 'kait_belakang', [[-.5, 3.5, .8], [.5, 3.5, .8]], 1); kabel(K, 'kabel', [[-1.45, -1.6, 1.55], [-1.35, -.2, 1.55], [-1.45, 1.2, 1.55]]); bak(K, 'peti', [[1.36, .4, 1.52, .3, .9, .18]]);
  const yc = -.2, zr = zt + .02;
  K.part('menara', [0, yc, zr], ['y', -3.14, 3.14], () => {
    cincin(K, yc, zr, .86, .06); menaraLas(K, [[zr + .03, [[.7, yc - .88], [.9, yc - .6], [.96, yc + .5], [.82, yc + 1.12]]], [zr + .58, [[.66, yc - .82], [.86, yc - .56], [.9, yc + .46], [.76, yc + 1.05]]]], { tepi: .035 }); K.add('atap', `${prismaZ(cermin([[.62, yc - .8], [.82, yc - .54], [.86, yc + .44], [.72, yc + 1.0]]), zr + .56, zr + .62)}`, K.W.b);
    kubah(K, 'palkak', { x: -.36, y: yc + .45, z: zr + .6, r: .3, t: .16, kaca: 7 }); palkaTank(K, 'palkap', { x: .42, y: yc + .3, z: zr + .62, a: .24, b: .3, engsel: 'r', di: 'cangkang', orang: 'pengisi' }); periskopLuar(K, 'periskop', [[-.4, yc - .3, zr + .61], [.4, yc - .3, zr + .61]]); bak(K, 'bak_menara', [[0, yc + 1.25, zr + .1, 1.2, .32, .38]]); antena(K, 'antena', .5, yc + .85, zr + .6, 1.7); asap(K, 'asap', -.2, yc - .55, zr + .62, -1, { n: 1, arah: 0, alas: false });
    K.part('laras', [0, yc - .72, zr + .32], ['x', -.35, .2], () => { K.add('mantel', `${kotak(.7, .22, .42, 0, yc - .86, zr + .32, .05)}`, K.W.b); K.add('kerah', silinder(.13, .2, 0, yc - 1.04, zr + .32, 'y', 18), K.W.a); larasTank(K, { y: yc - 1.12, z: zr + .32, L: 1.92, r0: .075, r1: .058, rem: 'satu' }); K.add('mg', silinder(.026, .26, .24, yc - 1.05, zr + .34, 'y', 10), SENJATA); });
  });
});
/** menara kotak berbaut besar gaya Cromwell/Comet */
/* ---------- TANK PENJELAJAH CEPAT 1944 ---------- acuan Cromwell. P 6,35 × L 2,91 × T 2,49. Ciri: 5 roda besar tanpa rol, lambung kotak rendah, menara kotak berbaut kepala besar. */
function lambungCromwell(K, zt) {
  lambung(K, { sisi: [[-3.0, .92], [-2.55, .42], [2.7, .42], [3.1, .85], [3.05, 1.28], [1.25, 1.4], [1.15, zt], [-1.45, zt], [-1.55, 1.12], [-2.95, 1.08]], tampang: [[.92, 0], [.92, 3]] }); spatbor(K, { x0: .92, x1: 1.45, y0: -2.55, y1: 2.6, z: 1.12, depan: [.36, .3], belakang: [.36, .3], siku: 4 }); K.kulitC('kotak_atas', `${prismaX([[-1.1, 1.1], [-1.1, zt - .06], [1.1, zt - .06], [1.2, 1.1]], -1.3, 1.3)} | bevel(sharp,0.012)`);
  K.add('muka_sopir', kotak(.44, .08, .3, .45, -1.56, 1.35, .03), K.W.b); K.add('muka_sopir_kaca', kotak(.26, .03, .06, .45, -1.61, 1.36), KACA); K.add('bola_mg', `${bola(.13, .13, .13, -.45, -1.54, 1.34)} | add(${silinder(.2, .06, -.45, -1.54, 1.34, 'y', 20)})`, K.W.b); K.add('bola_mg_laras', silinder(.024, .36, -.45, -1.8, 1.34, 'y', 10), SENJATA); baut(K, 'baut_muka', deret(-.8, .8, 8).flatMap(x => [[x, -1.53, zt - .08], [x, -1.565, 1.18]]), .022, 'y');
  palkaTank(K, 'palkas', { x: .45, y: -1.12, z: zt, a: .3, b: .22, engsel: 'r', di: 'lambung', orang: 'sopir' }); palkaTank(K, 'palkad', { x: -.45, y: -1.12, z: zt, a: .3, b: .22, engsel: 'l', di: 'lambung', orang: 'penembak depan' }); lampu(K, 'lampu', [[-.75, -2.75, 1.22], [.75, -2.75, 1.22]], .08); kaitTank(K, 'kait', [[-.5, -2.88, .72], [.5, -2.88, .72]]); kaitTank(K, 'kait_belakang', [[-.5, 3.1, .8], [.5, 3.1, .8]], 1);
  DUA.forEach(([s]) => { kisi(K, 'kisi', { x: s * .45, y: 1.75, z: 1.375, w: .75, d: .7, n: 7, rx: -4 }); }); K.add('corong', `${prismaX([[2.3, 1.3], [2.3, 1.62], [2.75, 1.62], [2.98, 1.3]], -.7, .7)} | bevel(sharp,0.03)`, K.W.a); K.ulang('corong_celah', kotak(.18, .03, .12), deret(-.5, .5, 5).map(x => [x, 2.885, 1.44]), HITAM); perkakas(K, 'alat', 1.2, 1.8, 1.14); bak(K, 'peti', [[-1.18, 1.9, 1.13, .44, 1.0, .24]]); lampuBelakang(K, [[-1.1, 2.75, 1.22], [1.1, 2.75, 1.22]]);
}
T('tank-penjelajah-cepat-44', { nama: 'Tank penjelajah cepat 1944', kelompok: PD2, acuan: 'Cromwell Mk IV', tahun: 1944, ukuran: [2.91, 6.35, 2.49] }, ['#5f6040', '#504f34'], K => {
  const zt = 1.6, yc = -.12, zr = zt + .02; lambungCromwell(K, zt); kaki(K, { x: 1.2, w: .4, R: .4, lebar: .3, roda: [-1.85, -.92, .02, .95, 1.88], gigi: [2.62, .74, .3], pemalas: [-2.62, .74, .28], gaya: 'cekung', baut: 12, ban: .16, pola: 'gerigi', pitch: .115, t: .045, bb: .92, kendur: .05 });
  K.part('menara', [0, yc, zr], ['y', -3.14, 3.14], () => {
    cincin(K, yc, zr, .82, .06); menaraLas(K, [[zr + .03, [[.86, yc - .8], [.92, yc - .7], [.92, yc + .9], [.86, yc + 1.0]]], [zr + .62, [[.84, yc - .74], [.9, yc - .64], [.9, yc + .86], [.84, yc + .95]]]]);
    K.ulang('baut_besar', bubut([[0, 0], [.06, 0], [.05, .035], [0, .045]], 12) + ' | rot(0,90,0)', [[yc - .5, .14], [yc - .5, .5], [yc + .2, .5], [yc + .2, .14], [yc + .75, .14], [yc + .75, .5]].map(([y, z]) => [.915, y, zr + z]), K.W.b); K.ulang('baut_besar_kiri', bubut([[0, 0], [.06, 0], [.05, .035], [0, .045]], 12) + ' | rot(0,-90,0)', [[yc - .5, .14], [yc - .5, .5], [yc + .2, .5], [yc + .2, .14], [yc + .75, .14], [yc + .75, .5]].map(([y, z]) => [-.915, y, zr + z]), K.W.b); K.ulang('baut_depan', bubut([[0, 0], [.06, 0], [.05, .035], [0, .045]], 12) + ' | rot(90,0,0)', [[-.68, .14], [.68, .14], [-.68, .5], [.68, .5]].map(([x, z]) => [x, yc - .79, zr + z]), K.W.b);
    kubah(K, 'palkak', { x: -.38, y: yc + .4, z: zr + .6, r: .3, t: .17, kaca: 7 }); palkaTank(K, 'palkap', { x: .42, y: yc + .3, z: zr + .62, a: .26, b: .3, engsel: 'r', di: 'cangkang', orang: 'pengisi' }); periskopLuar(K, 'periskop', [[-.45, yc - .35, zr + .61], [.45, yc - .35, zr + .61]]); K.add('kipas', `${bubut([[0, 0], [.15, 0], [.15, .05], [0, .09]], 18)} | move${P(0, yc - .3, zr + .61)}`, K.W.b); bak(K, 'bak_menara', [[0, yc + 1.18, zr + .1, 1.3, .36, .4]]); antena(K, 'antena', .6, yc + .8, zr + .6, 1.7);
    K.part('laras', [0, yc - .7, zr + .33], ['x', -.35, .2], () => { K.add('mantel', `${prismaZ(cr([[-.42, .1], [-.4, -.05], [-.25, -.12], [.25, -.12], [.4, -.05], [.42, .1]], 2), -.22, .22)} | move${P(0, yc - .82, zr + .33)}`, K.W.b); K.add('kerah', silinder(.12, .2, 0, yc - 1.0, zr + .33, 'y', 18), K.W.a); larasTank(K, { y: yc - 1.08, z: zr + .33, L: 1.95, r0: .072, r1: .056, rem: 'satu' }); K.add('mg', silinder(.026, .26, .24, yc - 1.0, zr + .35, 'y', 10), SENJATA); });
  });
});
/* ---------- TANK PENJELAJAH TERAKHIR 1945 ---------- acuan Comet. P 7,66 × L 3,04 × T 2,67. Ciri: 5 roda besar + 4 rol atas, menara bersisi mulus berekor pengimbang, laras 77 mm panjang. */
T('tank-penjelajah-akhir-45', { nama: 'Tank penjelajah 1945', kelompok: PD2, acuan: 'Comet', tahun: 1945, ukuran: [3.04, 7.66, 2.67] }, ['#5f6040', '#504f34'], K => {
  const zt = 1.66, yc = -.15, zr = zt + .02; lambungCromwell(K, zt); kaki(K, { x: 1.21, w: .46, R: .4, lebar: .32, roda: [-1.85, -.92, .02, .95, 1.88], gigi: [2.62, .76, .3], pemalas: [-2.62, .76, .28], rol: deret(-1.4, 1.42, 4).map(y => [y, 1.0]), rr: .07, gaya: 'cekung', baut: 12, ban: .16, pola: 'gerigi', pitch: .125, t: .045, bb: .92, kendur: .02 });
  K.part('menara', [0, yc, zr], ['y', -3.14, 3.14], () => {
    cincin(K, yc, zr, .86, .06); menaraLas(K, [[zr + .03, [[.62, yc - 1.0], [.95, yc - .62], [.98, yc + .8], [.86, yc + 1.0]]], [zr + .2, [[.62, yc - 1.02], [.96, yc - .62], [.99, yc + .85], [.78, yc + 1.62]]], [zr + .7, [[.55, yc - .9], [.8, yc - .55], [.84, yc + .8], [.7, yc + 1.55]]]]);
    kubah(K, 'palkak', { x: -.36, y: yc + .5, z: zr + .68, r: .3, t: .17, kaca: 7 }); palkaTank(K, 'palkap', { x: .42, y: yc + .4, z: zr + .7, a: .25, b: .3, engsel: 'r', di: 'cangkang', orang: 'pengisi' }); periskopLuar(K, 'periskop', [[-.42, yc - .3, zr + .69], [.42, yc - .3, zr + .69]]); bak(K, 'bak_sisi', DUA.map(([s]) => [s * 1.02, yc + .55, zr + .2, .2, .9, .32])); asap(K, 'asap', .95, yc - .35, zr + .34, 1, { n: 2, arah: 15 }); antena(K, 'antena', .5, yc + 1.3, zr + .66, 1.7); K.ulang('gelang', 'torus(0.055,0.017,segs=12,rings=6) | rot(90,0,0)', [[-.5, yc - .65, zr + .72], [.5, yc - .65, zr + .72], [0, yc + 1.4, zr + .71]], BESI); gulungan(K, 'terpal', 0, yc + 1.74, zr + .4, 1.1, .12);
    K.part('laras', [0, yc - .85, zr + .38], ['x', -.35, .2], () => { K.add('mantel', `${kotak(.72, .26, .48, 0, yc - 1.02, zr + .38, .06)}`, K.W.b); K.add('kerah', bubutY([[0, 0], [.17, 0], [.13, .3], [0, .3]], 0, yc - 1.12, zr + .38, 20), K.W.a); larasTank(K, { y: yc - 1.35, z: zr + .38, L: 2.85, r0: .08, r1: .06, rem: 'satu' }); K.add('mg', silinder(.026, .26, .26, yc - 1.2, zr + .4, 'y', 10), SENJATA); });
  });
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-tank.mjs', ASET);
