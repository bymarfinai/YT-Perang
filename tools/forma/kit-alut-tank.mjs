// Kit alutsista: tank Perang Dunia I, antarperang, dan Perang Dunia II. Alat bentuknya di kit-alut-tank-alat.mjs.
// Pakai: node tools/forma/kit-alut-tank.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci>
// Ukuran acuan tanpa antena & senapan atap; panjang termasuk laras. Tanpa lambang, angka, tulisan.
import * as A from './kit-alut-tank-alat.mjs';
const { Tank, pendaftar, kaki, lambung, spatbor, rok, kisi, bak, garis, baut, menaraCor, menaraLas, cincin, larasTank, mantel, palkaTank, kubah, periskopLuar, asap, senapanAtap, rakMenara, lampu, lampuBelakang,
  kaitTank, kabel, perkakas, drum, balok, bata, sangkar, knalpot, pegangan2, satukan, lingkar, deret, DUA, kotak, silinder, bola, pipa, prismaX, prismaY, prismaZ, pita, loftZ, loftTelur, bubut, bubutY, cr, rrect, f, P,
  CAT, KARET, BESI, BAJA_TUA, HITAM, SENJATA, KROM, KACA, LAMPU, GAGANG, KANVAS, KANVAS_TUA, KULIT, KAYU, senapanMesin, gulungan, antena, potong, jeriken, tigaSisi, cermin, tulis } = A;
const ASET = {};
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
  kaki(K, { x: .69, w: .32, R: .1, lebar: .2, ban: 0, roda: deret(-1.15, 1.3, 8), gigi: [1.78, .68, .28], pemalas: [-1.72, .62, .5], idler: { gaya: 'jari', n: 8, ban: .08, cat: KAYU, dobel: false }, rol: deret(-1.0, 1.1, 5).map(y => [y, 1.1]), rr: .05, pola: 'pelat', pitch: .22, t: .045, lengan: '', bb: .42, dobel: false, kendur: .01 });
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
  K.orang('berdiri', 0, yc + .1, .5, 'penembak');
  K.orang('duduk', 0, -.45, .72, 'sopir');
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
  K.orang('duduk', -.5, -1.0, .75, 'sopir');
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
  rok(K, { x: 1.595, sisi: [[-2.75, 1.14], [-2.75, .86], [2.75, .86], [2.75, 1.14]], t: .015, n: 6, engsel: .06 });
  return zt;
}
T('tank-sedang-miring-43', { nama: 'Tank pelat miring laras panjang 1943', kelompok: PD2, acuan: 'Panther Ausf. G', tahun: 1943, ukuran: [3.27, 8.66, 2.99] }, ['#b19a66', '#99855a', '#75774c', '#8a6446'], K => {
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

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-tank.mjs', ASET);
