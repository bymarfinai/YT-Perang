// Kit alutsista: tank Perang Dingin (1945–1990). Alat bentuknya di kit-alut-tank-alat.mjs.
// Pakai: node tools/forma/kit-alut-tank-3.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci>
// Ukuran acuan tanpa antena & senapan atap; panjang termasuk laras. Tanpa lambang, angka, tulisan.
import * as A from './kit-alut-tank-alat.mjs';
const { Tank, pendaftar, kaki, lambung, spatbor, rok, kisi, bak, garis, baut, menaraCor, menaraLas, cincin, larasTank, mantel, palkaTank, kubah, periskopLuar, asap, senapanAtap, rakMenara, lampu, lampuBelakang,
  kaitTank, kabel, perkakas, drum, balok, bata, sangkar, knalpot, pegangan2, satukan, lingkar, deret, DUA, kotak, silinder, bola, pipa, prismaX, prismaY, prismaZ, pita, loftZ, loftTelur, bubut, bubutY, cr, rrect, f, P,
  CAT, KARET, BESI, BAJA_TUA, HITAM, SENJATA, KROM, KACA, LAMPU, GAGANG, KANVAS, KANVAS_TUA, KULIT, KAYU, M, hex, senapanMesin, gulungan, antena, potong, jeriken, tigaSisi, cermin, tulis, isiAtap, meriamUtama, geladak, stasiunSenjata, panorama, bidik, gelap, bakTerbuka, sungsangTank, rakPeluru, kursiTank, pintuTegak, SETIR_TANK, LAMPU_MERAH, loftY } = A;
const ASET = {};
export const DATA = {};
const T = pendaftar(ASET, DATA);
const DINGIN = 'Tank Perang Dingin';


const HIJAU_TIMUR = ['#5c6848', '#4d583b'], HIJAU_BARAT = ['#61633f', '#525434'], ZAITUN_JERMAN = ['#5e6448', '#50563c'];

/* =====================================================================================================
   GARIS SOVIET: lambung rendah sempit, spatbor lebar berpeti bahan bakar, drum di buntut
   ===================================================================================================== */
/** Lambung keluarga T-54 … T-90. d/b = ujung depan/belakang, zt = atap, nz = tinggi hidung, lereng = derajat pelat depan dari tegak,
    kakiO = opsi kaki(), x1 = tepi spatbor, rokO: '' | 'insang' | 'karet', buang: 'kiri' | 'turbin' | '', sopir = x palka sopir */
export function lambungSoviet(K, { d = -3.15, b = 3.15, zt = 1.5, zb = .47, nz = .98, xi = 1.0, lereng = 60, x1 = 1.62, zs = 1.0, kakiO, rokO = '', buang = 'kiri', sopir = 0, papan = true, drumnya = true, baloknya = true, peti = true, petiKiri = true, belakangZ = .92, ekorTurun = .06 } = {}) {
  const yg = d + Math.tan((lereng * Math.PI) / 180) * (zt - nz);
  lambung(K, { sisi: [[d, nz], [d + .42, zb], [b - .5, zb], [b, belakangZ], [b - .05, zt - ekorTurun - .06], [b - .1, zt - ekorTurun], [b - 1.5, zt], [yg, zt]], tampang: [[xi, 0], [xi, zs + .02], [xi + .1, zs + .03], [xi + .08, zt], [xi, 3]] });
  spatbor(K, { x0: xi, x1, y0: d + .2, y1: b - .22, z: zs, depan: [.42, .34], belakang: [.24, .24], siku: 0 });
  kaki(K, { x: xi + .33, w: .56, lebar: .4, gaya: 'jari', n: 8, pola: 'gerigi', pitch: .14, bb: xi, kendur: .05, lengan: 'ayun', ...kakiO });
  const at = (y) => nz + (y - d) / Math.tan((lereng * Math.PI) / 180), rx = 90 - lereng;
  // papan penahan air V di pelat depan, kait, lampu
  if (papan) { const y = d + (yg - d) * .62; K.add('papan_air', DUA.map(([s]) => `${kotak(.92, .03, .13, 0, 0, .06)} | rot(${f(rx)},0,0) | rot(0,0,${s * 14}) | move${P(s * .45, y - .02, at(y))}`).join(' | add(') + ')', K.W.b); }
  kaitTank(K, 'kait', DUA.map(([s]) => [s * .7, d + .16, at(d + .16) + .02])); kaitTank(K, 'kait_belakang', DUA.map(([s]) => [s * .7, b - .02, .85]), 1);
  lampu(K, 'lampu', [[.82, d + .55, at(d + .55) + .1], [1.0, d + .6, at(d + .6) + .1]], .075); K.ulang('lampu_kecil', bubut([[0, 0], [.03, 0], [.03, .06], [0, .08]], 10), [[-x1 + .18, d + .55, zs + .02], [x1 - .18, d + .55, zs + .02]], LAMPU);
  palkaTank(K, 'palkas', { x: sopir, y: yg + .28, z: zt, a: .3, b: .22, engsel: 'l', di: 'lambung', orang: 'sopir', periskop: 0 }); periskopLuar(K, 'periskop_sopir', [[sopir, yg + .04, zt - .03]], 1.1);
  // geladak mesin
  const yb = b - .1, zz = y => zt - (y > b - 1.5 ? (y - b + 1.5) / 1.4 * ekorTurun : 0);
  kisi(K, 'kisi', { y: b - .45, z: zz(b - .45) + .002, w: 1.7, d: .5, n: 7, rx: -2.4 }); kisi(K, 'kisi_b', { y: b - 1.05, z: zz(b - 1.05) + .002, w: 1.7, d: .28, n: 4, rx: -2 }); K.add('tutup_mesin', kotak(1.8, .7, .03, 0, b - 1.65, zt + .008, .012), K.W.b); K.ulang('engsel_mesin', silinder(.025, .2, 0, 0, 0, 'x', 8), [-.6, 0, .6].map(x => [x, b - 1.32, zt + .02]), K.W.c);
  if (peti) { bak(K, 'tangki', [.16, .34, .54, .74].slice(0, 4).map((u, i) => [xi + .1 + (x1 - xi - .1) / 2 + .01, d + 1.5 + i * 1.02, zs + .015, x1 - xi - .16, .96, zt - zs - .03])); }
  if (petiKiri) bak(K, 'peti', [[-(xi + x1) / 2 - .05, d + 1.35, zs + .015, x1 - xi - .16, .9, zt - zs - .06], [-(xi + x1) / 2 - .05, d + 2.45, zs + .015, x1 - xi - .16, 1.05, zt - zs - .06]]);
  if (buang === 'kiri') { K.add('knalpot', `${kotak(x1 - xi - .06, .62, .26, -(xi + x1) / 2 - .06, b - 1.55, zs + .2, .03)}`, K.W.b); K.ulang('knalpot_sirip', kotak(.03, .05, .18), deret(b - 1.78, b - 1.32, 6).map(y => [-x1 - .035, y, zs + .2]), BAJA_TUA); }
  if (buang === 'turbin') { K.add('knalpot', `${kotak(1.25, .3, .42, 0, b + .06, zt - .3, .04)} | cut(${kotak(1.1, .3, .3, 0, b + .16, zt - .3)})`, K.W.b); K.ulang('knalpot_sirip', kotak(.025, .1, .3), deret(-.45, .45, 7).map(x => [x, b + .12, zt - .3]), BAJA_TUA); }
  if (drumnya) { drum(K, 'drum', [[-.72, b + .3, zt - .08], [.72, b + .3, zt - .08]], .27, 1.05, 'x'); K.ulang('drum_dudukan', pipa([[0, -.32, -.28], [0, .02, -.29], [0, .24, -.18]], .02), [-1.05, -.4, .4, 1.05].map(x => [x, b + .3, zt - .08]), BESI); }
  if (baloknya) balok(K, 'balok', 0, b + .09, .98, 2.3, .1);
  if (rokO === 'insang') { const n = 4; K.ulang('insang', `${kotak(.03, .66, .42, 0, .33, -.2, .008)} | rot(0,0,-28)`, deret(d + .75, d + 3.2, n).map(y => [x1 + .02, y, zs]), K.W.b); K.ulang('insang_kiri', `${kotak(.03, .66, .42, 0, .33, -.2, .008)} | rot(0,0,28)`, deret(d + .75, d + 3.2, n).map(y => [-x1 - .02, y, zs]), K.W.b); }
  if (rokO === 'karet') rok(K, { x: x1 + .02, sisi: [[d + .35, zs + .02], [d + .3, .62], [b - .75, .62], [b - .6, zs + .02]], n: 7, t: .025, engsel: .06 });
  lampuBelakang(K, DUA.map(([s]) => [s * (x1 - .14), b - .1, zs + .14]));
  return { yg, at, rx, zz };
}
/** kubah + senapan mesin berat atap gaya Soviet (12,7 mm di gelang kubah), id part kubahmg */
const mgTimur = (K, x, y, z, k = 1.1) => K.part('kubahmg', [x, y, z], ['y', -3.14, 3.14], () => senapanAtap(K, x, y - .3, z, { tiang: .18, k }));
/* ---------- TANK MENARA HELM 1958 ---------- acuan T-54/T-55. P 9,00 × L 3,27 × T 2,40.
   Ciri: menara mangkuk bundar mulus, 5 roda besar dengan celah lebar antara roda 1 dan 2, tanpa rol atas, pengisap asap di ujung laras 100 mm. */
const rodaT55 = { R: .405, roda: [-2.02, -1.0, -.12, .76, 1.64], gigi: [2.55, .68, .3], gigiN: 13, pemalas: [-2.62, .72, .25], idler: { gaya: 'jari', n: 6 }, gaya: 'jari', n: 5, ban: .13, kendur: .07 };
function menaraHelm(K, { yc = -.42, zr, a = 1.08, t = .82, dp = 1.12, bl = 1.18 }) { cincin(K, yc, zr, .98, .06); menaraCor(K, [[zr + .03, a * .96, dp * .96, bl * .95, 2.05], [zr + .16, a, dp, bl, 2.1], [zr + t * .5, a * .87, dp * .84, bl * .9, 2.1], [zr + t * .8, a * .62, dp * .58, bl * .68, 2.05], [zr + t, a * .38, dp * .34, bl * .44, 2]], yc); }
T('tank-helm-58', { nama: 'Tank menara helm 1958', kelompok: DINGIN, acuan: 'T-54/T-55', tahun: 1958, ukuran: [3.27, 9.0, 2.4] }, HIJAU_TIMUR, K => {
  const zt = 1.52, yc = -.42, zr = zt + .02; lambungSoviet(K, { zt, kakiO: rodaT55, sopir: -.45 });
  K.part('menara', [0, yc, zr], ['y', -3.14, 3.14], () => {
    menaraHelm(K, { yc, zr }); K.add('kubah', `${bubut([[0, 0], [.32, 0], [.3, .12], [0, .12]], 24)} | move${P(-.4, yc + .22, zr + .66)}`, K.W.a); K.add('dudukan_pengisi', `${bubut([[0, 0], [.32, 0], [.3, .1], [0, .1]], 24)} | move${P(.42, yc + .2, zr + .66)}`, K.W.a);
    isiAtap(K, { kom: { x: -.4, y: yc + .22, z: zr + .78, r: .27, di: null }, pen: { x: .42, y: yc + .2, z: zr + .76, r: .27, di: null }, peris: [[-.4, yc - .35, zr + .68], [.35, yc - .4, zr + .66]], antena: [[-.55, yc + .75, zr + .5]], kipas: [.0, yc + .65, zr + .68, .16], pegang: DUA.flatMap(([s]) => [[s * 1.0, yc - .1, zr + .4], [s * .92, yc + .6, zr + .4]]) }); mgTimur(K, .42, yc + .2, zr + .76, 1.05);
    K.part('sorot', [.62, yc - .92, zr + .55], ['x', -.3, .1], () => { K.add('rumah', `${bubutY([[0, -.12], [.1, -.12], [.15, 0], [.15, .1], [0, .1]], .62, yc - .95, zr + .6, 20)}`, K.W.b); K.add('kaca', silinder(.13, .015, .62, yc - 1.05, zr + .6, 'y', 20), KACA); }); gulungan(K, 'terpal', 0, yc + 1.22, zr + .42, 1.3, .12); K.add('snorkel', silinder(.09, 1.2, 0, yc + 1.28, zr + .2, 'x', 16), K.W.b);
    meriamUtama(K, { y: yc - .85, z: zr + .4, naik: .31, turun: .09, mantel: { a: .32, t: .26, d: .24, e: 2.4 }, kerah: [.15, .12, .22], L: 3.95, r0: .095, r1: .073, pembuang: [3.45, .46, .115], mg: [.27, .3] });
  });
});
/* ---------- TANK MENARA MANGKUK 1961 ---------- acuan T-62. P 9,34 × L 3,30 × T 2,40. Ciri: menara lebih bulat licin, celah lebar di antara roda belakang (3-4-5), pengisap asap di tengah laras 115 mm. */
T('tank-mangkuk-61', { nama: 'Tank menara mangkuk 1961', kelompok: DINGIN, acuan: 'T-62', tahun: 1961, ukuran: [3.3, 9.34, 2.4] }, HIJAU_TIMUR, K => {
  const zt = 1.5, yc = -.5, zr = zt + .02; lambungSoviet(K, { d: -3.3, b: 3.32, zt, kakiO: { ...rodaT55, roda: [-2.15, -1.3, -.42, .62, 1.72], gigi: [2.7, .68, .3], pemalas: [-2.78, .72, .25] }, x1: 1.63, sopir: -.45 });
  K.part('menara', [0, yc, zr], ['y', -3.14, 3.14], () => {
    menaraHelm(K, { yc, zr, a: 1.16, t: .86, dp: 1.2, bl: 1.22 }); K.add('kubah', `${bubut([[0, 0], [.33, 0], [.3, .13], [0, .13]], 24)} | move${P(-.44, yc + .2, zr + .67)}`, K.W.a);
    isiAtap(K, { kom: { x: -.44, y: yc + .2, z: zr + .8, r: .27, di: null }, pen: { x: .44, y: yc + .18, z: zr + .74, r: .27 }, peris: [[-.4, yc - .4, zr + .7], [.38, yc - .4, zr + .7]], antena: [[-.6, yc + .8, zr + .5]], kipas: [0, yc + .35, zr + .82, .15], pegang: DUA.flatMap(([s]) => [[s * 1.08, yc - .1, zr + .42], [s * .98, yc + .62, zr + .42]]) }); palkaTank(K, 'palkab', { x: 0, y: yc + .98, z: zr + .46, a: .2, b: .14, rx: -52, engsel: 'd', bantal: false });
    K.add('sorot', `${bubutY([[0, -.12], [.1, -.12], [.16, 0], [.16, .1], [0, .1]], .5, yc - 1.12, zr + .56, 20)}`, K.W.b); K.add('sorot_kaca', silinder(.14, .015, .5, yc - 1.225, zr + .56, 'y', 20), KACA); gulungan(K, 'terpal', 0, yc + 1.32, zr + .3, 1.4, .13); mgTimur(K, .44, yc + .18, zr + .74, 1.05);
    meriamUtama(K, { y: yc - .92, z: zr + .42, naik: .28, turun: .1, mantel: { a: .3, t: .27, d: .24, e: 2.3 }, kerah: [.16, .125, .25], L: 4.15, r0: .1, r1: .078, pembuang: [2.35, .56, .135], mg: [.27, .3] });
  });
});
/* ---------- TANK PENGISI OTOMATIS PERTAMA 1967 ---------- acuan T-64A. P 9,23 × L 3,42 × T 2,17. Ciri: 6 roda sangat kecil + 4 rol, badan rendah, pelat "insang" terbuka di sisi, dua tabung penyelam di belakang menara. */
T('tank-roda-kecil-67', { nama: 'Tank rendah roda kecil 1967', kelompok: DINGIN, acuan: 'T-64A', tahun: 1967, ukuran: [3.42, 9.23, 2.17] }, HIJAU_TIMUR, K => {
  const zt = 1.38, yc = -.42, zr = zt + .02; lambungSoviet(K, { d: -3.25, b: 3.2, zt, nz: .88, lereng: 68, x1: 1.64, zs: .96, kakiO: { R: .28, lebar: .4, roda: deret(-2.2, 1.95, 6), gigi: [2.62, .7, .3], pemalas: [-2.68, .66, .24], idler: { gaya: 'jari', n: 6 }, gaya: 'datar', baut: 8, ban: .06, karet: BESI, rol: deret(-1.9, 1.8, 4).map(y => [y, .86]), rr: .08, pola: 'gerigi', kendur: .015 }, rokO: 'insang', buang: 'turbin' });
  K.part('menara', [0, yc, zr], ['y', -3.14, 3.14], () => { menaraTimur(K, { yc, zr, t: .72 }); K.ulang('tabung_selam', silinder(.13, 1.15, 0, 0, 0, 'x', 18), [[-.1, yc + 1.42, zr + .34]], K.W.b); mgTimur(K, -.42, yc + .3, zr + .8, 1.1); });
});
/** menara T-64/T-72/T-80 dasar: cor lonjong rendah, pipi depan membulat; perlengkapan + meriam 125 mm */
function menaraTimur(K, { yc, zr, t = .72, a = 1.12, dp = 1.3, bl = 1.15, sorotKanan = false, xk = -.42, L = 4.4, asapnya = false, kubahX = .42 }) {
  cincin(K, yc, zr, 1.02, .06); menaraCor(K, [[zr + .03, a * .97, dp * .93, bl * .96, 2.25], [zr + .16, a, dp, bl, 2.35], [zr + t * .55, a * .92, dp * .9, bl * .96, 2.3], [zr + t * .85, a * .72, dp * .62, bl * .8, 2.2], [zr + t, a * .5, dp * .4, bl * .6, 2.1]], yc);
  K.add('kubah', `${bubut([[0, 0], [.32, 0], [.3, .12], [0, .12]], 24)} | move${P(xk, yc + .3, zr + t - .06)}`, K.W.a); isiAtap(K, { kom: { x: xk, y: yc + .3, z: zr + t + .06, r: .27, di: null }, pen: { x: -xk, y: yc + .22, z: zr + t - .02, r: .26, orang: 'penembak' }, peris: [[xk, yc - .1, zr + t + .02], [-xk, yc - .15, zr + t - .04], [-xk + .22, yc - .3, zr + t - .08, 25]], antena: [[-.6, yc + .85, zr + t * .8]], pegang: DUA.flatMap(([s]) => [[s * a * .94, yc + .1, zr + t * .6]]), asap: asapnya ? DUA.map(([s]) => [s * a * .85, yc - .78, zr + t * .5, s, { n: 4, arah: 22, alas: true }]) : null });
  A.bidik(K, 'bidik', -xk * .95, yc - .5, zr + t - .16, { w: .3, d: .34, t: .2, dua: false }); const xs = (sorotKanan ? 1 : -1) * .42; K.add('sorot', `${bubutY([[0, -.12], [.1, -.12], [.15, 0], [.15, .12], [0, .12]], xs, yc - dp - .02, zr + t * .62, 20)} | add(${kotak(.1, .3, .08, xs, yc - dp + .16, zr + t * .5)})`, K.W.b); K.add('sorot_kaca', silinder(.13, .015, xs, yc - dp - .145, zr + t * .62, 'y', 20), KACA);
  bak(K, 'bak_menara', [[.55, yc + bl + .08, zr + .1, .7, .26, .32], [-.35, yc + bl + .08, zr + .1, .8, .26, .3]]);
  meriamUtama(K, { y: yc - dp * .78, z: zr + t * .5, naik: .24, turun: .1, mantel: { a: .3, t: .24, d: .3, e: 2.5, dy: .22 }, kerah: [.17, .14, .28], L, r0: .11, r1: .088, pembuang: [L * .52, .56, .145], selubung: [.1, L * .48, .118, 3], mg: [.24, .42] });
}
/* ---------- TANK MENARA BUNDAR 1973 ---------- acuan T-72 Ural/T-72A. P 9,53 × L 3,59 × T 2,23. Ciri: 6 roda besar berongga + 3 rol, menara bundar, lampu sorot di kanan meriam, knalpot di sisi kiri belakang, 3 drum & balok kayu. */
export const kakiT72 = { R: .375, lebar: .42, roda: deret(-2.32, 1.95, 6), gigi: [2.72, .74, .32], gigiN: 14, pemalas: [-2.84, .7, .25], idler: { gaya: 'jari', n: 7 }, gaya: 'jari', n: 6, ban: .13, rol: [[-1.5, .94], [-.1, .95], [1.3, .94]], rr: .09, kendur: .015 };
T('tank-bundar-73', { nama: 'Tank menara bundar 1973', kelompok: DINGIN, acuan: 'T-72A', tahun: 1973, ukuran: [3.59, 9.53, 2.23] }, HIJAU_TIMUR, K => {
  const zt = 1.44, yc = -.5, zr = zt + .02; lambungSoviet(K, { d: -3.42, b: 3.28, zt, nz: .92, lereng: 68, x1: 1.74, zs: 1.04, xi: 1.05, kakiO: kakiT72, rokO: 'karet' });
  K.part('menara', [0, yc, zr], ['y', -3.14, 3.14], () => { menaraTimur(K, { yc, zr, t: .74, a: 1.16, dp: 1.32, bl: 1.18, sorotKanan: true, xk: .44, L: 4.35, asapnya: true }); mgTimur(K, .44, yc + .3, zr + .82, 1.15); K.add('tabung_selam', silinder(.13, 1.2, 0, yc + 1.45, zr + .5, 'x', 18), K.W.b); });
});
/* ---------- TANK TURBIN 1978 ---------- acuan T-80B. P 9,65 × L 3,58 × T 2,22. Ciri: 6 roda sedang berjarak tak rata + 5 rol, rok karet, corong turbin gas kotak besar di buntut, menara cor berpipi. */
export const kakiT80 = { R: .335, lebar: .42, roda: [-2.42, -1.55, -.68, .12, .92, 1.86], gigi: [2.72, .74, .32], gigiN: 12, pemalas: [-2.92, .7, .27], idler: { gaya: 'jari', n: 8 }, gaya: 'cekung', baut: 10, ban: .13, rol: deret(-2.0, 1.9, 5).map(y => [y, .92]), rr: .08, kendur: .012, pola: 'karet', pitch: .165 };
T('tank-turbin-78', { nama: 'Tank mesin turbin 1978', kelompok: DINGIN, acuan: 'T-80B', tahun: 1978, ukuran: [3.58, 9.65, 2.22] }, HIJAU_TIMUR, K => {
  const zt = 1.42, yc = -.5, zr = zt + .02; lambungSoviet(K, { d: -3.48, b: 3.3, zt, nz: .9, lereng: 68, x1: 1.72, zs: 1.02, xi: 1.04, kakiO: kakiT80, rokO: 'karet', buang: 'turbin', drumnya: false, baloknya: false }); drum(K, 'drum', DUA.map(([s]) => [s * 1.12, 3.5, 1.2]), .24, .8, 'x');
  K.part('menara', [0, yc, zr], ['y', -3.14, 3.14], () => { menaraTimur(K, { yc, zr, t: .74, a: 1.14, dp: 1.34, bl: 1.2, xk: .44, L: 4.3, asapnya: true }); mgTimur(K, .44, yc + .3, zr + .82, 1.15); K.add('tabung_selam', silinder(.12, 1.7, -.95, yc + 1.05, zr + .42, 'y', 18) + ' | rot(0,0,0)', K.W.b); });
});
/* ---------- TANK BERAT HIDUNG TOMBAK 1953 ---------- acuan T-10. P 9,87 × L 3,57 × T 2,43. Ciri: hidung lambung lancip dua bidang seperti tombak, 7 roda kecil + 3 rol, menara mangkuk besar, laras 122 mm ber-rem. */
T('tank-hidung-tombak-53', { nama: 'Tank berat hidung tombak 1953', kelompok: DINGIN, acuan: 'T-10', tahun: 1953, ukuran: [3.57, 9.87, 2.43] }, HIJAU_TIMUR, K => {
  const zt = 1.55, yc = -.55, zr = zt + .02;
  lambung(K, { sisi: [[-3.65, .95], [-3.2, .48], [3.1, .48], [3.6, .95], [3.5, 1.4], [1.6, zt], [-1.9, zt]], tampang: [[1.0, 0], [1.0, .98], [1.36, 1.0], [1.3, 1.2], [1.05, zt], [1.0, 3]], denah: cermin([[.05, -3.72], [1.36, -2.35], [1.36, 3.7]]) }); K.add('rusuk_hidung', `${prismaX(pita([[-3.6, .98], [-1.95, zt + .01]], .05), -.03, .03)}`, K.W.b);
  spatbor(K, { x0: 1.0, x1: 1.72, y0: -3.0, y1: 3.2, z: 1.02, depan: [.44, .34], belakang: [.3, .26], siku: 5 }); kaki(K, { x: 1.37, w: .7, R: .28, lebar: .46, roda: deret(-2.4, 2.25, 7), gigi: [2.95, .72, .34], pemalas: [-3.0, .74, .29], idler: { gaya: 'jari', n: 6 }, gaya: 'datar', ban: .06, karet: BESI, rol: [[-1.7, .92], [0, .93], [1.7, .92]], pola: 'gerigi', pitch: .16, bb: 1.0, kendur: .02 });
  palkaTank(K, 'palkas', { x: 0, y: -2.12, z: zt - .06, a: .32, b: .2, rx: 14, engsel: 'l', orang: 'sopir', bantal: false }); periskopLuar(K, 'periskop_sopir', [[0, -2.42, zt - .14]], 1.1);
  geladak(K, { kisi: [[.5, 2.3, 1.505, .8, .42, 6, -4.5], [.5, 3.0, 1.45, .8, .42, 6, -4.5]], kait: [.7, -3.0, .98, 3.6, .9], lampu: [[-1.2, -2.85, 1.3], [1.2, -2.85, 1.3]], ekor: [[-1.4, 3.25, 1.2], [1.4, 3.25, 1.2]], bak: DUA.flatMap(([s]) => [[s * 1.53, 2.0, 1.04, .3, 1.3, .34], [s * 1.53, .5, 1.04, .3, 1.2, .3], [s * 1.53, -1.0, 1.04, .3, 1.2, .3]]), kabel: [[-1.45, -2.6, 1.05], [-1.3, -1.9, 1.05], [-1.36, -.4, 1.06]], tutup: [[1.5, .7, .04, 0, 1.6, zt - .0, -2]] }); K.ulang('knalpot', pipa([[0, -.1, 0], [0, .1, .06], [0, .25, .02]], .08), [[-.6, 2.62, 1.5], [.6, 2.62, 1.5]], BAJA_TUA);
  K.part('menara', [0, yc, zr], ['y', -3.14, 3.14], () => {
    cincin(K, yc, zr, 1.05, .07); menaraCor(K, [[zr + .03, 1.1, 1.25, 1.2, 2.15], [zr + .2, 1.18, 1.36, 1.45, 2.3], [zr + .45, 1.02, 1.15, 1.42, 2.3], [zr + .7, .74, .74, 1.12, 2.2], [zr + .84, .5, .45, .8, 2.1]], yc); kubah(K, 'palkak', { x: -.42, y: yc + .35, z: zr + .68, r: .31, t: .16, kaca: 7 });
    isiAtap(K, { pen: { x: .44, y: yc + .32, z: zr + .78, r: .27 }, peris: [[-.35, yc - .35, zr + .76], [.4, yc - .3, zr + .76]], kipas: [0, yc + .85, zr + .78, .17], antena: [[.65, yc + 1.0, zr + .5]], pegang: DUA.flatMap(([s]) => [[s * 1.05, yc, zr + .45], [s * .98, yc + .75, zr + .45]]), terpal: [0, yc + 1.55, zr + .4, 1.4, .13] }); mgTimur(K, .44, yc + .32, zr + .78, 1.3);
    meriamUtama(K, { y: yc - .98, z: zr + .42, naik: .3, turun: .06, mantel: { a: .5, t: .3, d: .3, e: 2.6 }, kerah: [.21, .15, .34], L: 4.15, r0: .13, r1: .095, rem: 'ganda', pembuang: [3.35, .4, .15], mg: [.4, .35] });
  });
});
/* ---------- TANK RENANG 1951 ---------- acuan PT-76. P 7,63 × L 3,14 × T 2,20. Ciri: lambung perahu lebar berhidung tajam mengapung, papan pemecah ombak di depan, dua lubang jet air di buntut, 6 roda, menara piring kecil. */
T('tank-renang-51', { nama: 'Tank renang 1951', kelompok: DINGIN, acuan: 'PT-76', tahun: 1951, ukuran: [3.14, 7.63, 2.2] }, HIJAU_TIMUR, K => {
  const zt = 1.52, yc = -.95, zr = zt + .02;
  lambung(K, { sisi: [[-3.45, 1.12], [-2.9, .45], [3.1, .45], [3.42, .7], [3.42, 1.4], [3.35, zt], [-2.45, zt]], tampang: [[1.0, 0], [1.0, .95], [1.36, 1.0], [1.36, 1.38], [1.28, zt], [1.2, 3]] }); spatbor(K, { x0: 1.0, x1: 1.54, y0: -2.95, y1: 3.0, z: 1.0, depan: [.42, .3], belakang: [.3, .24] });
  kaki(K, { x: 1.3, w: .36, R: .335, lebar: .22, roda: deret(-2.15, 2.0, 6), gigi: [2.72, .68, .28], gigiN: 14, pemalas: [-2.75, .7, .27], idler: { gaya: 'jari', n: 6 }, gaya: 'jari', n: 8, dobel: false, pola: 'gerigi', pitch: .13, bb: 1.0, kendur: .05 }); K.add('papan_ombak', `${kotak(2.3, .04, .62, 0, 0, 0, .02)} | rot(-64,0,0) | move(0,-2.82,1.46)`, K.W.b); K.ulang('papan_ombak_engsel', kotak(.08, .1, .1), [[-.8, -3.12, 1.32], [.8, -3.12, 1.32]], K.W.c); K.ulang('lubang_jet', `${bubutY([[.17, 0], [.24, 0], [.24, .1], [.17, .1], [.17, 0]], 0, .1, 0, 24)}`, [[-.68, 3.4, 1.05], [.68, 3.4, 1.05]], K.W.b); K.ulang('lubang_jet_gelap', silinder(.18, .03, 0, 0, 0, 'y', 20), [[-.68, 3.43, 1.05], [.68, 3.43, 1.05]], HITAM); K.ulang('tutup_jet', kotak(.05, .06, .42), [[-.42, 3.44, 1.05], [.42, 3.44, 1.05]], K.W.c);
  palkaTank(K, 'palkas', { x: 0, y: -2.18, z: zt, r: .27, di: 'lambung', orang: 'sopir' }); periskopLuar(K, 'periskop_sopir', [[-.32, -2.4, zt - .02, -25], [0, -2.48, zt - .02], [.32, -2.4, zt - .02, 25]]);
  geladak(K, { kisi: [[.55, 1.0, zt + .002, .8, .6, 7], [.55, 2.75, zt + .002, .8, .5, 6]], tutup: [[2.0, .9, .035, 0, 1.9, zt + .01]], kait: [.7, -3.15, .92, 3.42, .62], lampu: [[-.95, -2.78, 1.52], [.95, -2.78, 1.52]], ekor: [[-1.2, 3.42, 1.3], [1.2, 3.42, 1.3]], alat: [-1.4, -.6, 1.04], kabel: [[1.42, -2.0, 1.2], [1.4, -.8, 1.2], [1.4, .8, 1.2]] }); drum(K, 'drum', [[-.95, 2.35, 1.72], [.95, 2.35, 1.72]], .18, .85, 'y'); K.add('pipa_udara', silinder(.09, 1.3, .2, 2.0, 1.66, 'x', 16), K.W.b); K.add('knalpot', `${kotak(.3, .7, .16, -1.38, 1.1, 1.3, .03)}`, BAJA_TUA);
  K.part('menara', [0, yc, zr], ['y', -3.14, 3.14], () => {
    cincin(K, yc, zr, .95, .06); K.kulitC('cangkang', `${loftTelur([[zr + .03, 1.0, 1.02, 1.05, 2.05], [zr + .56, .62, .64, .72, 2.05]], yc, 1, 34)} | bevel(sharp,0.015)`); isiAtap(K, { kom: { x: -.28, y: yc + .18, z: zr + .56, a: .24, b: .32, engsel: 'd' }, pen: { x: .28, y: yc + .18, z: zr + .56, a: .24, b: .32, engsel: 'd' }, peris: [[-.4, yc - .35, zr + .54], [.4, yc - .35, zr + .54]], antena: [[-.55, yc + .62, zr + .4]], gelang: [[.0, yc + .8, zr + .45]] }); bak(K, 'bak_menara', [[0, yc + 1.05, zr + .06, 1.0, .24, .24]]);
    meriamUtama(K, { y: yc - .7, z: zr + .3, naik: .52, turun: .07, mantel: { a: .3, t: .2, d: .22 }, kerah: [.12, .09, .22], L: 2.75, r0: .068, r1: .05, rem: 'ganda', pembuang: [2.05, .32, .078], mg: [.2, .3] });
  });
});
/* ---------- TANK MENARA HELM TIMUR 1959 ---------- acuan Type 59. P 9,04 × L 3,27 × T 2,59. Ciri: saudara T-54A buatan Asia: menara helm sama, tetapi laras 100 mm berujung pemberat tanpa pengisap besar, lampu sorot kembar, rok karet, bidik laser di atas mantel. */
T('tank-helm-asia-59', { nama: 'Tank menara helm Asia 1959', kelompok: DINGIN, acuan: 'Type 59-II', tahun: 1959, ukuran: [3.27, 9.04, 2.4] }, ['#66693f', '#565934', '#8b7b4c', '#48523a'], K => {
  const zt = 1.52, yc = -.42, zr = zt + .02; lambungSoviet(K, { zt, kakiO: { ...rodaT55, gaya: 'cekung', baut: 5 }, sopir: -.45, rokO: 'karet', x1: 1.6, baloknya: true });
  K.part('menara', [0, yc, zr], ['y', -3.14, 3.14], () => {
    menaraHelm(K, { yc, zr }); K.add('kubah', `${bubut([[0, 0], [.32, 0], [.3, .12], [0, .12]], 24)} | move${P(-.4, yc + .22, zr + .66)}`, K.W.a); K.add('dudukan_pengisi', `${bubut([[0, 0], [.32, 0], [.3, .1], [0, .1]], 24)} | move${P(.42, yc + .2, zr + .66)}`, K.W.a);
    isiAtap(K, { kom: { x: -.4, y: yc + .22, z: zr + .78, r: .27, di: null }, pen: { x: .42, y: yc + .2, z: zr + .76, r: .27, di: null }, peris: [[-.4, yc - .35, zr + .68], [.35, yc - .4, zr + .66]], antena: [[-.55, yc + .75, zr + .5]], kipas: [0, yc + .65, zr + .68, .16], asap: DUA.map(([s]) => [s * .88, yc - .55, zr + .4, s, { n: 4, arah: 30 }]) }); mgTimur(K, .42, yc + .2, zr + .76, 1.15);
    K.ulang('sorot', bubutY([[0, -.1], [.09, -.1], [.13, 0], [.13, .08], [0, .08]], 0, 0, 0, 20), [[.58, yc - .98, zr + .52], [-.58, yc - .98, zr + .52]], K.W.b); K.ulang('sorot_kaca', silinder(.115, .015, 0, 0, 0, 'y', 20), [[.58, yc - 1.065, zr + .52], [-.58, yc - 1.065, zr + .52]], KACA); A.rakMenara(K, [[1.0, yc + .5], [.95, yc + 1.15], [.5, yc + 1.5], [-.5, yc + 1.5], [-.95, yc + 1.15], [-1.0, yc + .5]], zr + .14, .4, { muatan: [['gulung', 0, yc + 1.32, 1.2, .12], ['tas', .72, yc + 1.05, .3, .24]] });
    meriamUtama(K, { y: yc - .85, z: zr + .4, naik: .31, turun: .09, mantel: { a: .32, t: .26, d: .24, e: 2.4 }, kerah: [.15, .12, .22], L: 3.95, r0: .095, r1: .073, pembuang: [2.55, .48, .12], selubung: [.1, 2.4, .1, 3], mg: [.27, .3], isi: y0 => K.add('bidik_laser', kotak(.2, .34, .16, 0, y0 - .0, zr + .64, .03), K.W.b) });
  });
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-tank-3.mjs', ASET);
