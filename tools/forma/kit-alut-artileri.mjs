// Kit alutsista: meriam tarik, mortir, meriam tanpa tolak balik, meriam antiudara tarik, meriam pantai. Swagerak ada di kit-alut-artileri-2.mjs.
// Pakai: node tools/forma/kit-alut-artileri.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci>
// Pose diam semua meriam tarik: siap tembak (ekor terbuka, laras mendongak). `ukuran` = ukuran pada pose itu; ukuran nyata tipe acuannya (panjang laras, roda) ada di komentar tiap aset.
import {
  Sub, pendaftar, cat, W, KUNINGAN, BAJA, larasMeriam, pasangLaras, rodaKayu, rodaPadat, rodaKaret, perisai, pipi, ekor, engkol, bidik, kursiTembak, granatTitik, perbekalan, dongkrak, batang, rad,
  kotak, silinder, bola, pipa, prismaX, prismaY, prismaZ, pita, bubut, bubutX, bubutY, loftZ, deret, lingkar, lengkung, DUA, CAT, KARET, BESI, BAJA_TUA, HITAM, SENJATA, KROM, KACA, LAMPU, KAYU, GAGANG, KANVAS, KULIT, TALI,
  f, M, hex, P, pts2, cr, rrect, tulis,
} from './kit-alut-artileri-alat.mjs';
const { ASET, DATA, aset } = pendaftar();
export { DATA };
const LAMA = 'Meriam dan howitzer sampai 1945', KINI = 'Howitzer tarik modern', ANTITANK = 'Meriam antitank', UDARA = 'Meriam antiudara', RINGAN = 'Mortir dan meriam ringan', RAKSASA = 'Meriam raksasa dan pantai';

/* =====================================================================================================
   KELUARGA 1: KERETA DUA RODA (ekor tunggal atau ekor belah)
   ===================================================================================================== */
/**
 * Meriam beroda dua: laras di kereta atas yang bisa menyapu (part menara), kereta bawah + poros + roda + ekor diam.
 * T = [y,z] poros dongak; as = [y,z,lebar] poros roda; py = y pasak putar; alas = [jari, z bawah, z atas] meja putar
 * pp = {garis, jarak, t, lubang}; ek = {x, y, z, p, …opsi ekor}|null; roda = (K,s,d) => …; arah = sapuan ± derajat; naik = [naik, turun] derajat tambahan dari pose diam
 */
function duaRoda(K, { c: [A, B], T, dongak, laras, naik, arah = 25, as, py = 0, alas = [.24, .5, .62], pp, ek, roda, bodi = [.5, .9, .16], engkolan = [[-1, .1, -.1], [-1, .4, -.26]], bidikan = [-1, .02, .2], re = .11 }) {
  const [ty, tz] = T, [ya, za, la] = as;
  const titik = pasangLaras(K, larasMeriam({ catA: A, catB: B, ...laras }), [0, ty, tz], dongak, naik);
  K.part('menara', [0, py, alas[1]], 'y', -rad(arah), rad(arah));
  // kereta atas
  pipi(K, 'r_menara_', pp.garis, pp.jarak, pp.t || .035, T, { bahan: A, bahan2: B, lubang: pp.lubang, rb: pp.rb || .08 });
  const y0 = Math.min(...pp.garis.map(q => q[0])), y1 = Math.max(...pp.garis.map(q => q[0])), z0 = Math.min(...pp.garis.map(q => q[1]));
  K.add('r_menara_lantai', `${kotak(pp.jarak * 2 + .02, (y1 - y0) * .9, .06, 0, (y0 + y1) / 2, z0 + .03, .012)} | add(${silinder(alas[0], alas[2] - alas[1], 0, py, (alas[1] + alas[2]) / 2, 'z', 30)})`, B);
  // kereta bawah + poros
  K.add('meja', `${bubut([[0, alas[1] - .1], [alas[0] * 1.15, alas[1] - .1], [alas[0] * 1.2, alas[1] - .06], [alas[0] * 1.2, alas[1] - .005], [0, alas[1] - .005]], 30)} | move${P(0, py, 0)}`, B);
  const zb = alas[1] - .1;
  K.add('bodi', `${kotak(bodi[0], bodi[1], bodi[2], 0, py + .04, zb - bodi[2] / 2 + .01, .025)}`, A);
  K.add('as', `${silinder(.05, la, 0, ya, za, 'x', 16)} | add(${kotak(la * .62, .13, .12, 0, ya, za, .02)})`, B);
  if (Math.abs(za - zb) > .14) DUA.forEach(([s]) => K.add('kaki_as', kotak(.07, .16, Math.abs(zb - za) + .1, s * bodi[0] * .42, ya, (zb + za) / 2, .01), B));
  DUA.forEach(([s, d]) => roda(K, s, d));
  // ekor
  let uj;
  if (ek) DUA.forEach(([s, d]) => { const t = ekor(K, `ekor${d}_`, s, [s * ek.x, ek.y, ek.z], ek.p, { bahan: A, bahan2: B, ...ek }); if (s > 0) uj = t; });
  // roda tangan & teropong (kiri), ikut kereta atas
  engkolan.forEach(([s, dy, dz], i) => engkol(K, `r_menara_engkol${i}`, s * (pp.jarak + (pp.t || .035) + .15), ty + dy, tz + dz, re, s, .16));
  if (bidikan) {
    const [s, dy, dz] = bidikan;
    K.add('r_menara_braket', pipa([[s * pp.jarak, ty + dy, tz + dz - .1], [s * (pp.jarak + .14), ty + dy, tz + dz - .08], [s * (pp.jarak + .14), ty + dy, tz + dz + .02]], .02), B);
    bidik(K, 'r_menara_bidik', s * (pp.jarak + .14), ty + dy, tz + dz);
  }
  K.ekorDi = uj;
  return titik;
}
// awak bawaan: juru bidik kiri, pengisi kanan belakang, komandan
const awak = (K, x, y, ryl = 0) => { K.berdiri(-x, y, 0, ryl, 'juru bidik'); K.berdiri(x + .1, y + .55, 0, -.4, 'pengisi'); K.berdiri(-x - .75, y + 1.3, 0, .3, 'komandan'); };

/* ---------- 75 mm 1897 ---------- laras 2,72 m, roda kayu Ø 1,33, jejak 1,51 m. Ciri: ekor tiang tunggal, laras panjang di atas luncuran, perisai rendah dua keping bertekuk, rol di bawah moncong. */
aset('meriam-lapangan-97', { nama: 'Meriam lapangan tembak cepat 1897', kelompok: LAMA, acuan: 'Canon de 75 mle 1897', tahun: 1897, ukuran: [1.86, 4.55, 1.72], halus: 30 }, K => {
  const c = cat('abuBiru', .7), [A, B] = c, R = .667;
  duaRoda(K, { c, T: [-.08, 1.0], dongak: 9, naik: [9, 18], arah: 3, as: [0, R, 1.5], py: 0, alas: [.12, .62, .7], bodi: [.3, .5, .1],
    laras: { kal: .075, depan: 1.86, belakang: .86, rb: .085, rm: .06, tebal: .55, rem: 'bibir', sungsang: 'ulir', sw: .2, sh: .22, sp: .22, naik: .13, poros: .42,
      buaian: { w: .19, h: .15, z: -.01, dari: -.72, sampai: 1.35 }, tabung: [[0, -.11, .05, -.5, .7]], klem: [[1.72, .055, .075, .13, .1]] },
    pp: { garis: [[-.32, .68], [-.2, 1.0], [-.02, 1.05], [.16, .96], [.42, .68]], jarak: .15, t: .03, rb: .06 },
    roda: (K, s, d) => rodaKayu(K, 'f' + d, s, s * .755, 0, R, { n: 12, cat: A }), engkolan: [[-1, .28, -.12], [1, .25, -.1]], bidikan: [-1, .05, .16], re: .1 });
  // ekor tiang tunggal
  ekor(K, 'ekor_', 1, [0, .1, .66], 2.35, { sudut: 0, h0: .22, h1: .12, w: .2, w1: .12, zu: .13, sekop: { w: .36, h: .3, miring: 25 }, bahan: A, bahan2: B, mata: .07, gagang: 0, engsel: .04 });
  K.ulang('ekor_pegangan', pipa([[0, -.14, 0], [.07, -.12, .02], [.07, .12, .02], [0, .14, 0]], .013), [[.07, 2.0, .2], [-.07, 2.0, .2]], BESI, [[0, 0, 0], [0, 0, 180]]);
  // perisai: bawah tegak, atas rebah, kap di atas laras
  perisai(K, 'perisai_', [[0, .62], [.36, .62], [.6, .74], [.62, 1.3], [0, 1.3]], { y: -.2, miring: 0, celah: [.17, .55, 1.31], bahan: A, bahan2: B, baut: [[.54, .85], [.54, 1.2], [.27, 1.24], [.27, .7]] });
  perisai(K, 'perisai_atas_', [[0, 1.3], [.62, 1.3], [.6, 1.56], [.5, 1.62], [0, 1.62]], { y: -.2, miring: 28, celah: [.17, 1.2, 1.44], lubang: [[-.34, 1.44, .1, .07]], bahan: A, bahan2: B, baut: [[.54, 1.36], [.27, 1.36]] });
  perisai(K, 'perisai_bawah_', [[0, .3], [.5, .3], [.5, .6], [0, .6]], { y: -.13, miring: -10, bahan: B });
  // dua kursi awak menempel ekor
  DUA.forEach(([s, d]) => { kursiTembak(K, 'kursi' + d, s * .43, .72, .62, [s * .1, .5, .62], { sandar: .22, w: .3 }); });
  K.duduk(-.43, .74, .645, 0, 'juru bidik'); K.duduk(.43, .74, .645, 0, 'juru tutup'); K.berdiri(.3, 1.6, 0, 0, 'pengisi');
  perbekalan(K, .62, 1.75, 6, { r: .0375, h: .42, n: 4, berdiri: 4, selongsong: .35 });
});

/* ---------- 15 cm sFH 18 ---------- laras 4,44 m, roda baja Ø 1,2, ekor belah 3 m. Ciri: tabung pemulih di atas laras, sepasang tabung penyeimbang tegak, roda cor berjari-jari, tanpa perisai & tanpa rem moncong. */
aset('howitzer-lapangan-33', { nama: 'Howitzer berat Jerman 1933', kelompok: LAMA, acuan: '15 cm sFH 18', tahun: 1933, ukuran: [3.65, 6.95, 2.55], halus: 26 }, K => {
  const c = cat('abuLapangan'), [A, B] = c, R = .6;
  duaRoda(K, { c, T: [.1, 1.32], dongak: 22, naik: [20, 22], arah: 28, as: [0, R, 1.75], py: 0, alas: [.34, .72, .82], bodi: [.75, .95, .2],
    laras: { kal: .149, depan: 3.05, belakang: 1.3, rb: .175, rm: .108, tebal: 1.1, rem: 'bibir', sungsang: 'mendatar', sw: .42, sh: .42, sp: .48, naik: .1, poros: .7, busur: .55, busurX: .16, jaga: .25,
      buaian: { w: .34, h: .22, z: -.16, dari: -1.0, sampai: 1.55 }, tabung: [[0, .33, .085, -.85, 1.25], [0, -.2, .09, -.95, 1.3]], klem: [[.3, .2, .12, .4, .44], [1.15, .19, .12, .36, .42]], cincin: [[1.75, .15, .05]] },
    pp: { garis: [[-.5, .8], [-.42, 1.05], [-.12, 1.4], [.18, 1.46], [.34, 1.36], [.62, .98], [.72, .8]], jarak: .3, t: .05, lubang: [[-.2, 1.02, .09], [.3, 1.0, .11]] },
    ek: { x: .34, y: .4, z: .56, p: 3.0, sudut: 27, h0: .3, h1: .18, w: .17, zu: .16, rusuk: 5, peti: 1, sekop: { w: .62, h: .44, miring: 20 } },
    roda: (K, s, d) => rodaPadat(K, 'f' + d, s, s * .95, 0, R, .2, { cat: A, gaya: 'jari', n: 10 }), engkolan: [[-1, .3, -.12], [-1, .62, -.32]], re: .14, bidikan: [-1, .1, .26] });
  // tabung penyeimbang tegak kiri-kanan
  DUA.forEach(([s, d]) => {
    K.add('r_menara_imbang' + d, `${batang([s * .43, -.52, .74], [s * .43, -.4, 1.46], .075)} | add(${batang([s * .43, -.4, 1.4], [s * .43, -.34, 1.78], .038)}) | add(${kotak(.14, .16, .1, s * .4, -.5, .8, .012)})`, B);
    K.add('spatbor' + d, prismaX(pita(cr([[.42, .98], [.2, 1.22], [-.1, 1.26], [-.4, 1.06]], 4), .016), s * .95 - .13, s * .95 + .13), A);
    K.add('spatbor_kaki' + d, pipa([[s * .45, 0, .7], [s * .8, 0, 1.0], [s * .9, 0, 1.24]], .018), B);
  });
  awak(K, .78, .9);
  perbekalan(K, .1, 3.05, 4, { r: .0745, h: .62, n: 3, berdiri: 3, pelantak: 1.7 });
});

/* ---------- 7,5 cm Pak 40 ---------- laras 3,45 m + rem, tinggi 1,25 m, lebar 2,0 m, panjang 6,2 m. Ciri: sangat rendah, perisai pelat ganda bersudut dengan sayap menyudut, rem moncong dua sekat, roda cakram berlubang. */
aset('meriam-antitank-41', { nama: 'Meriam antitank Jerman 1941', kelompok: ANTITANK, acuan: '7,5 cm Pak 40', tahun: 1941, ukuran: [2.35, 5.9, 1.3], halus: 24 }, K => {
  const c = cat('kuningTua'), [A, B] = c, R = .46;
  duaRoda(K, { c, T: [-.02, .92], dongak: 4, naik: [18, 8], arah: 30, as: [0, R, 1.42], py: 0, alas: [.24, .54, .6], bodi: [.6, .6, .14],
    laras: { kal: .075, depan: 2.75, belakang: .72, rb: .092, rm: .052, tebal: .5, rem: 'ganda', remSkala: 1.05, sungsang: 'mendatar', sw: .28, sh: .26, sp: .3, poros: .5, jaga: .22,
      buaian: { w: .24, h: .15, z: -.13, dari: -.6, sampai: 1.15 }, klem: [[.55, .11, -.02, .22, .24]] },
    pp: { garis: [[-.34, .58], [-.26, .86], [-.1, .98], [.08, .98], [.24, .86], [.4, .58]], jarak: .2, t: .03 },
    ek: { x: .24, y: .22, z: .42, p: 2.42, sudut: 24, h0: .19, h1: .12, w: .12, zu: .13, sekop: { w: .4, h: .32, miring: 20 }, peti: 1 },
    roda: (K, s, d) => rodaPadat(K, 'f' + d, s, s * .8, 0, R, .13, { cat: A, n: 6, lubang: .2 }), engkolan: [[-1, .28, -.1], [-1, .46, -.2]], re: .09, bidikan: [-1, -.12, .06] });
  // perisai ganda: pelat depan & belakang berjarak, tepi atas bertakik, sayap menyudut
  [[-.36, A, 0], [-.27, B, .02]].forEach(([y, b, d], i) => perisai(K, `r_menara_perisai${i}_`, [[0, .5], [.44, .5], [.5, .62], [.5, 1.08 - d], [.36, 1.22 - d], [.16, 1.22 - d], [.12, 1.16 - d], [0, 1.16 - d]], {
    y, miring: 24, t: .012, celah: [.16, .74, 1.2], lubang: [[-.33, 1.02, .11, .07]], bahan: b, bahan2: B, baut: i ? [] : [[.4, .6], [.44, .84], [.4, 1.06], [.22, .6], [.22, 1.1]],
    sayap: { x: .5, sudut: 32, garis: [[0, .56], [.3, .6], [.34, .92], [.2, 1.06 - d], [0, 1.08 - d]] } }));
  perisai(K, 'perisai_bawah_', [[0, .2], [.44, .2], [.5, .28], [.5, .46], [0, .46]], { y: -.3, miring: -14, bahan: A, bahan2: B, baut: [[.4, .42], [.2, .42]] });
  K.add('r_menara_kap', prismaX(pita([[-.38, 1.14], [-.2, 1.2], [.0, 1.18]], .012), -.2, .2), B);
  awak(K, .55, .75);
  perbekalan(K, .25, 2.35, 8, { r: .0375, h: .62, n: 3, berdiri: 0, selongsong: .5 });
});

/* ---------- 77 mm FK 96 n.A. ---------- laras 2,08 m, roda kayu Ø 1,36, jejak 1,53 m. Ciri: laras pendek di buaian kotak penuh, perisai satu keping dengan bibir atas melengkung & lembar bawah berengsel, kotak pada ekor tunggal. */
aset('meriam-lapangan-96', { nama: 'Meriam lapangan Jerman Perang Dunia I', kelompok: LAMA, acuan: '7,7 cm FK 96 n.A.', tahun: 1904, halus: 30 }, K => {
  const c = cat('abuHijau'), [A, B] = c, R = .68;
  duaRoda(K, { c, T: [-.1, 1.02], dongak: 10, naik: [6, 20], arah: 4, as: [0, R, 1.5], py: 0, alas: [.14, .62, .7], bodi: [.32, .5, .1],
    laras: { kal: .077, depan: 1.3, belakang: .72, rb: .088, rm: .062, tebal: .4, rem: 'bibir', sungsang: 'mendatar', sw: .22, sh: .22, sp: .24, naik: .15, poros: .4,
      buaian: { w: .2, h: .16, z: 0, dari: -.62, sampai: 1.12 }, klem: [[1.0, .08, .13, .2, .2]] },
    pp: { garis: [[-.34, .68], [-.22, 1.0], [-.04, 1.08], [.12, 1.0], [.4, .68]], jarak: .15, t: .03, rb: .06 },
    roda: (K, s, d) => rodaKayu(K, 'f' + d, s, s * .765, 0, R, { n: 12 }), engkolan: [[-1, .3, -.12], [1, .26, -.1]], bidikan: [-1, .06, .2], re: .1 });
  ekor(K, 'ekor_', 1, [0, .1, .66], 2.05, { sudut: 0, h0: .26, h1: .14, w: .26, w1: .14, zu: .14, sekop: { w: .46, h: .34, miring: 25 }, bahan: A, bahan2: B, mata: .07, gagang: 0, engsel: .04, peti: 1 });
  K.ulang('ekor_pegangan', pipa([[0, -.14, 0], [.07, -.12, .02], [.07, .12, .02], [0, .14, 0]], .013), [[.08, 1.75, .22], [-.08, 1.75, .22]], BESI, [[0, 0, 0], [0, 0, 180]]);
  perisai(K, 'perisai_', [[0, .56], [.6, .56], [.64, .66], [.64, 1.36], ...cr([[.64, 1.36], [.58, 1.52], [.4, 1.6], [.16, 1.62]], 3), [0, 1.62]], { y: -.22, miring: 8, celah: [.14, .55, 1.36], lubang: [[-.3, 1.42, .1, .08]], bahan: A, bahan2: B, baut: [[.58, .7], [.58, 1.0], [.58, 1.3], [.24, .64], [.24, 1.5]], rusuk: [[.5, .62, .5, 1.44]] });
  perisai(K, 'perisai_bawah_', [[0, .2], [.5, .2], [.56, .28], [.56, .54], [0, .54]], { y: -.2, miring: -6, bahan: B });
  K.ulang('perisai_engsel', silinder(.018, .14, 0, 0, 0, 'x', 8), [[-.4, -.225, .55], [0, -.225, .55], [.4, -.225, .55]], BESI);
  DUA.forEach(([s, d]) => kursiTembak(K, 'kursi' + d, s * .45, .68, .62, [s * .13, .46, .62], { sandar: .22, w: .3 }));
  K.duduk(-.45, .7, .645, 0, 'juru bidik'); K.duduk(.45, .7, .645, 0, 'juru tutup'); K.berdiri(.35, 1.5, 0, 0, 'pengisi');
  perbekalan(K, .66, 1.65, 6, { r: .0385, h: .4, n: 4, berdiri: 4, selongsong: .3 });
});

/* ---------- 42 cm "Big Bertha" ---------- laras 5,04 m (L/12), berat 42 ton. Ciri: laras pendek gemuk, roda besi besar berselop pelat (radgürtel), perisai melengkung, ekor kotak raksasa, bordes pengisi bertangga. */
aset('mortir-raksasa-14', { nama: 'Howitzer pengepung raksasa 1914', kelompok: RAKSASA, acuan: '42 cm M-Gerät "Dicke Bertha"', tahun: 1914, halus: 24 }, K => {
  const c = cat(['#80867c', '#686e65']), [A, B] = c, R = .92, T = [-.3, 2.35];
  duaRoda(K, { c, T, dongak: 42, naik: [22, 40], arah: 4, as: [-.1, R + .08, 3.0], py: -.1, alas: [.7, 1.2, 1.36], bodi: [1.5, 2.2, .5],
    laras: { kal: .42, depan: 3.1, belakang: 1.65, rb: .42, rm: .34, tebal: 1.2, rem: 'bibir', remSkala: .4, sungsang: 'mendatar', sw: 1.15, sh: 1.05, sp: .85, poros: 1.5, busur: .95, busurX: .56, naik: .1,
      buaian: { w: 1.0, h: .5, z: -.42, dari: -1.1, sampai: 1.7 }, tabung: [[-.24, .5, .13, -.6, 1.75], [.24, .5, .13, -.6, 1.75], [0, -.66, .16, -.7, 1.4]], klem: [[.2, .5, .06, 1.05, 1.0], [1.45, .44, .06, .98, .92]], cincin: [[2.2, .42, .07]] },
    pp: { garis: [[-1.25, 1.32], [-1.0, 1.8], [-.6, 2.5], [-.15, 2.62], [.25, 2.35], [.8, 1.6], [1.2, 1.32]], jarak: .68, t: .09, rb: .2, lubang: [[-.55, 1.75, .17], [.25, 1.72, .19]] },
    roda: (K, s, d) => {                                                      // roda + 12 selop pelat
      rodaPadat(K, 'f' + d, s, s * 1.42, -.1, R, .26, { cat: A, gaya: 'jari', n: 10, ban: .1, karet: BESI, z: R + .09 });
      const n = 12, a = lingkar(n, R + .03, (p, q, t) => [p, q, t], Math.PI / 2);
      K.ulang(`r_f${d}_selop`, `${kotak(.5, .44, .055, 0, 0, 0, .012)} | add(${kotak(.34, .1, .1, 0, 0, .05)}) | add(${kotak(.5, .04, .03, 0, -.15, -.035)}) | add(${kotak(.5, .04, .03, 0, .15, -.035)})`, a.map(([p, q]) => [s * 1.42, -.1 + p, R + .09 + q]), B, a.map(([, , t]) => [(t * 180) / Math.PI + 90, 0, 0]));
    }, engkolan: [[-1, .5, -.6], [-1, .95, -.85]], re: .26, bidikan: [-1, .1, .45] });
  // ekor kotak raksasa
  ekor(K, 'ekor_', 1, [0, .8, .98], 4.3, { sudut: 0, h0: .75, h1: .42, w: 1.0, w1: .55, zu: .32, sekop: { w: 1.5, h: .75, miring: 18 }, bahan: A, bahan2: B, gagang: 0, rusuk: 6, engsel: .1 });
  K.ulang('ekor_paku', silinder(.022, .03, 0, 0, 0, 'z', 6), deret(1.5, 4.7, 12).flatMap(y => [[-.32 + (y - 1.5) * .025, y, 1.33 - (y - .8) * .194], [.32 - (y - 1.5) * .025, y, 1.33 - (y - .8) * .194]]), BESI);
  // perisai melengkung
  const S = new Sub(), g = deret(-62, 62, 13).map(a => [1.75 * Math.sin(rad(a)), 1.1 - 1.75 * Math.cos(rad(a))]), gd = g.map(([x, y]) => [x * .99, y + .025]).reverse();
  S.add('perisai', `${prismaZ(g.concat(gd), 0, 1.75)} | cut(${kotak(1.12, 2, 1.4, 0, -.6, 1.25)}) | cut(${kotak(.16, 2, .12, -.85, 0, 1.2)}) | rot(-8,0,0)`, A);
  S.ulang('perisai_paku', silinder(.02, .02, 0, 0, 0, 'z', 6), g.filter((_, i) => i % 2 === 0).map(([x, y]) => [x, y + .012, 1.755]).map(([x, y, z]) => [x, y * Math.cos(rad(8)) + z * Math.sin(rad(8)), -y * Math.sin(rad(8)) + z * Math.cos(rad(8))]), BESI);
  K.tempel(S, 'r_menara_', [0, -.55, 1.38]);
  // bordes pengisi + tangga + pagar + kereta peluru
  K.add('bordes', `${kotak(2.7, 1.5, .06, 0, 1.95, 1.5, .012)}`, KAYU);
  K.ulang('bordes_siku', pipa([[0, 0, 0], [.75, 0, .52]], .04), [[.45, 1.45, .95], [.45, 2.45, .95], [-.45, 1.45, .95], [-.45, 2.45, .95]], B, [[0, 0, 0], [0, 0, 0], [0, 0, 180], [0, 0, 180]]);
  DUA.forEach(([s, d]) => {
    K.add('pagar' + d, `${pipa([[s * 1.3, 1.25, 1.5], [s * 1.3, 1.25, 2.35], [s * 1.3, 2.65, 2.35], [s * 1.3, 2.65, 1.5]], .025)} | add(${batang([s * 1.3, 1.25, 1.95], [s * 1.3, 2.65, 1.95], .018)})`, B);
    K.add('tangga' + d, `${batang([s * .95, 3.35, .03], [s * .95, 2.7, 1.52], .03)} | add(${batang([s * 1.3, 3.35, .03], [s * 1.3, 2.7, 1.52], .03)})`, B);
    K.ulang('tangga_anak' + d, kotak(.36, .14, .03), deret(.25, 1.3, 5).map(z => [s * 1.125, 3.35 - (z - .03) * .436, z]), B);
  });
  granatTitik(K, 'peluru', [[-.72, 1.7, 1.53]], .205, 1.35, CAT('#6d7466'));
  K.add('peluru_alas', `${bubut([[0, 0], [.26, 0], [.26, .03], [0, .03]], 20)} | move(-.72,1.7,1.5)`, B);
  // derek peluru melengkung
  K.add('derek', pipa(lengkung([[-1.12, 1.32, 1.5], [-1.12, 1.32, 3.1], [-1.05, 1.42, 3.4], [-.9, 1.58, 3.5], [-.74, 1.7, 3.42]], 3), .04), B);
  K.add('derek_tali', `${batang([-.72, 1.7, 3.42], [-.72, 1.7, 2.98], .012)} | add(torus(.05,.014,segs=14,rings=6) | rot(90,0,0) | move(-.72,1.7,2.93))`, BESI);
  K.berdiri(-.75, 2.25, 1.53, 0, 'pengisi'); K.berdiri(.8, 2.0, 1.53, -.6, 'juru tutup'); K.berdiri(-1.9, .3, 0, 0, 'juru bidik');
});

/* ---------- 240 mm M1 ---------- laras 8,4 m, menembak tanpa roda. Ciri: laras sangat panjang di buaian besar, dua tabung pemulih atas-bawah, empat kaki cengkeram, sepasang ekor kotak besar bersekop lebar. */
aset('howitzer-berat-43', { nama: 'Howitzer raksasa Amerika 1943', kelompok: RAKSASA, acuan: '240 mm howitzer M1', tahun: 1943, halus: 24 }, K => {
  const c = cat('zaitun'), [A, B] = c, T = [0, 1.95];
  const L = larasMeriam({ kal: .24, depan: 6.1, belakang: 1.95, rb: .32, rm: .185, tebal: 1.9, rem: 'bibir', remSkala: .5, sungsang: 'ulir', sw: .78, sh: .78, sp: .7, naik: .1, poros: 1.4, busur: 1.0, busurX: .42, catA: A, catB: B, cincin: [[2.9, .3, .08]],
    buaian: { w: .8, h: .42, z: -.28, dari: -1.35, sampai: 2.35 }, tabung: [[-.21, .53, .125, -1.1, 2.2], [.21, .53, .125, -1.1, 2.2]], klem: [[.5, .36, .16, .82, .9], [1.9, .33, .16, .78, .84]] });
  L.add('baki', `${prismaY([[-.3, -.42], [-.24, -.5], [.24, -.5], [.3, -.42], [.26, -.42], [.22, -.46], [-.22, -.46], [-.26, -.42]], 1.9, 3.1)}`, B);
  pasangLaras(K, L, [0, ...T], 24, [38, 20]);
  K.part('menara', [0, 0, .7], 'y', -.38, .38);
  pipi(K, 'r_menara_', [[-1.15, .72], [-1.0, 1.1], [-.4, 2.05], [.2, 2.2], [.5, 2.0], [1.2, .95], [1.3, .72]], .58, .08, T, { bahan: A, bahan2: B, lubang: [[-.4, 1.25, .16], [.35, 1.25, .2]], rb: .17 });
  K.add('r_menara_lantai', `${kotak(1.24, 2.2, .1, 0, .05, .77, .02)} | add(${silinder(.62, .1, 0, 0, .7, 'z', 36)})`, B);
  DUA.forEach(([s, d]) => K.add('r_menara_imbang' + d, `${batang([s * .78, -1.05, .85], [s * .78, -.75, 2.1], .13)} | add(${batang([s * .78, -.75, 2.05], [s * .7, -.62, 2.7], .06)}) | add(${kotak(.26, .3, .2, s * .7, -1.0, .88, .03)})`, B));
  engkol(K, 'r_menara_engkol0', -.86, .55, 1.6, .2, -1, .26); engkol(K, 'r_menara_engkol1', -.86, 1.02, 1.2, .18, -1, .26);
  K.add('r_menara_braket', pipa([[-.6, .2, 1.95], [-.86, .2, 2.0], [-.86, .2, 2.12]], .028), B); bidik(K, 'r_menara_bidik', -.86, .2, 2.1, 1.3);
  // rangka dasar + empat kaki cengkeram + ekor
  K.add('dasar', `${prismaZ(rrect(1.0, 1.45, .3, .3, 4), .24, .64)} | bevel(sharp,0.03)`, A);
  K.add('dasar_cincin', bubut([[0, .6], [.75, .6], [.75, .665], [0, .665]], 36), B);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([s, t], i) => K.add('kaki' + i, `${prismaX([[t * 1.0 - .13, .3], [t * 1.0 + .13, .3], [t * 1.0 + .13, .58], [t * 1.0 - .13, .58]], Math.min(s * .9, s * 1.75), Math.max(s * .9, s * 1.75))} | add(${silinder(.09, .55, s * 1.65, t * 1.0, .38, 'z', 16)}) | add(${bubut([[0, 0], [.34, 0], [.34, .04], [.12, .12], [0, .12]], 26)} | move(${s * 1.65},${t},0))`, B));
  DUA.forEach(([s, d]) => ekor(K, `ekor${d}_`, s, [s * .72, 1.3, .52], 4.7, { sudut: 22, h0: .5, h1: .3, w: .32, zu: .24, bahan: A, bahan2: B, rusuk: 6, gagang: 2, engsel: .12, sekop: { w: 1.5, h: .72, miring: 20 } }));
  K.berdiri(-1.25, .75, 0, 0, 'juru bidik'); K.berdiri(.75, 2.9, 0, -.2, 'pengisi'); K.berdiri(-.8, 3.4, 0, .1, 'pengisi'); K.berdiri(2.2, 2, 0, -.6, 'komandan');
  perbekalan(K, 0, 4.9, 4, { r: .12, h: 1.05, n: 3, berdiri: 0, pelantak: 2.8 });
});

/* ---------- 10,5 cm leFH 18 ---------- laras 2,94 m, lebar 1,98 m, tinggi 1,88 m, roda Ø 1,16. Ciri: tabung pemulih panjang di atas laras, buaian gemuk, perisai dengan bagian atas lipat & sudut terpotong, ekor belah kotak, roda berjari-jari lebar. */
aset('howitzer-ringan-35', { nama: 'Howitzer ringan Jerman 1935', kelompok: LAMA, acuan: '10,5 cm leFH 18', tahun: 1935, halus: 26 }, K => {
  const c = cat('kuningTua'), [A, B] = c, R = .58;
  duaRoda(K, { c, T: [-.05, 1.12], dongak: 18, naik: [20, 22], arah: 28, as: [0, R, 1.5], py: 0, alas: [.27, .66, .74], bodi: [.6, .7, .16],
    laras: { kal: .105, depan: 1.95, belakang: .9, rb: .125, rm: .082, tebal: .75, rem: 'bibir', sungsang: 'mendatar', sw: .34, sh: .32, sp: .36, naik: .1, poros: .56, busur: .42, busurX: .13, jaga: .2,
      buaian: { w: .27, h: .19, z: -.13, dari: -.72, sampai: 1.2 }, tabung: [[0, .26, .066, -.6, .98]], klem: [[.2, .15, .1, .28, .34], [.9, .14, .1, .26, .32]] },
    pp: { garis: [[-.42, .72], [-.34, .96], [-.12, 1.18], [.1, 1.22], [.3, 1.06], [.5, .72]], jarak: .24, t: .04, lubang: [[.12, .88, .08]] },
    ek: { x: .28, y: .3, z: .5, p: 2.4, sudut: 26, h0: .25, h1: .15, w: .15, zu: .15, rusuk: 5, peti: 1, sekop: { w: .5, h: .38, miring: 20 } },
    roda: (K, s, d) => rodaPadat(K, 'f' + d, s, s * .84, 0, R, .15, { cat: A, gaya: 'jari', n: 12 }), engkolan: [[-1, .3, -.1], [-1, .55, -.28]], re: .12, bidikan: [-1, 0, .22] });
  perisai(K, 'r_menara_perisai_', [[0, .72], [.5, .72], [.72, .92], [.72, 1.42], [0, 1.42]], { y: -.42, miring: 12, celah: [.2, .7, 1.43], bahan: A, bahan2: B, baut: [[.64, .95], [.64, 1.32], [.3, .8], [.3, 1.34]], rusuk: [[.58, .82, .58, 1.4]] });
  perisai(K, 'r_menara_perisai_lipat_', [[0, 1.42], [.72, 1.42], [.6, 1.7], [0, 1.7]], { y: -.27, miring: 34, celah: [.2, 1.3, 1.58], lubang: [[-.42, 1.55, .13, .08]], bahan: A, bahan2: B, baut: [[.6, 1.46], [.3, 1.46]] });
  perisai(K, 'perisai_bawah_', [[0, .22], [.5, .22], [.62, .34], [.62, .58], [0, .58]], { y: -.36, miring: -10, bahan: B });
  awak(K, .7, .85);
  perbekalan(K, .15, 2.45, 5, { r: .0525, h: .48, n: 3, berdiri: 3, selongsong: .26 });
});

/* ---------- 152 mm ML-20 ---------- laras 4,93 m termasuk rem, lebar 2,35, tinggi 2,27 m. Ciri: rem moncong bercelah banyak, dua tabung penyeimbang tegak mengapit laras, perisai besar bersudut, ban ganda. */
aset('howitzer-berat-37', { nama: 'Howitzer-meriam Soviet 1937', kelompok: LAMA, acuan: '152 mm ML-20', tahun: 1937, halus: 26 }, K => {
  const c = cat('hijauTimur'), [A, B] = c, R = .61;
  duaRoda(K, { c, T: [.05, 1.42], dongak: 20, naik: [26, 20], arah: 29, as: [0, R, 1.7], py: 0, alas: [.34, .8, .9], bodi: [.78, 1.0, .2],
    laras: { kal: .152, depan: 3.05, belakang: 1.25, rb: .175, rm: .116, tebal: 1.15, rem: 'celah', remSkala: .72, remN: 6, sungsang: 'ulir', sw: .42, sh: .42, sp: .44, naik: .1, poros: .74, busur: .55, busurX: .17,
      buaian: { w: .36, h: .24, z: -.17, dari: -.95, sampai: 1.75 }, tabung: [[0, .3, .08, -.8, 1.55]], klem: [[.3, .2, .1, .4, .42], [1.4, .18, .1, .36, .4]] },
    pp: { garis: [[-.52, .88], [-.42, 1.15], [-.12, 1.5], [.16, 1.56], [.4, 1.38], [.7, .88]], jarak: .31, t: .05, lubang: [[-.12, 1.12, .1], [.25, 1.1, .11]] },
    ek: { x: .36, y: .45, z: .6, p: 3.1, sudut: 25, h0: .32, h1: .2, w: .2, zu: .18, rusuk: 5, sekop: { w: .62, h: .48, miring: 20 } },
    roda: (K, s, d) => { rodaPadat(K, 'f' + d, s, s * 1.06, 0, R, .16, { cat: A, n: 8, lubang: .13 }); K.add(`r_f${d}_ban2`, bubutX([[.4, -.08], [R * .98, -.08], [R, -.06], [R, .06], [R * .98, .08], [.4, .08]], s, s * .87, 0, R, 32), KARET); },
    engkolan: [[-1, .35, -.15], [-1, .68, -.38]], re: .15, bidikan: [-1, .05, .3] });
  DUA.forEach(([s, d]) => K.add('r_menara_imbang' + d, `${batang([s * .46, -.56, .85], [s * .46, -.48, 1.75], .085)} | add(${silinder(.1, .06, s * .46, -.482, 1.74, 'z', 18)}) | add(${batang([s * .46, -.48, 1.7], [s * .4, -.42, 2.08], .036)}) | add(${kotak(.2, .2, .12, s * .4, -.52, .92, .02)})`, B));
  perisai(K, 'r_menara_perisai_', [[0, .92], [.6, .92], [.86, 1.12], [.86, 1.62], [.68, 1.86], [0, 1.86]], { y: -.36, miring: 16, celah: [.27, .9, 1.87], lubang: [[-.52, 1.66, .13, .09]], bahan: A, bahan2: B, baut: [[.78, 1.2], [.78, 1.54], [.38, 1.0], [.38, 1.78], [.6, 1.78]], rusuk: [[.68, .98, .68, 1.8]] });
  awak(K, .85, 1.0);
  perbekalan(K, .15, 3.3, -4, { r: .076, h: .66, n: 3, berdiri: 3, selongsong: .4 });
});

/* ---------- 122 mm M-30 ---------- laras 2,8 m, lebar 1,98, tinggi 1,82 m, roda Ø 1,2. Ciri: laras pendek tanpa rem, perisai tinggi berbahu miring dengan pelat tengah menonjol, ekor kotak berpaku, roda baja berlubang. */
aset('howitzer-lapangan-38', { nama: 'Howitzer lapangan Soviet 1938', kelompok: LAMA, acuan: '122 mm M-30', tahun: 1938, halus: 26 }, K => {
  const c = cat('hijauTimur'), [A, B] = c, R = .6;
  duaRoda(K, { c, T: [-.02, 1.2], dongak: 18, naik: [40, 20], arah: 24, as: [0, R, 1.5], py: 0, alas: [.28, .68, .76], bodi: [.62, .75, .18],
    laras: { kal: .122, depan: 1.95, belakang: .88, rb: .14, rm: .098, tebal: .62, rem: 'bibir', remSkala: .8, sungsang: 'ulir', sw: .36, sh: .36, sp: .34, naik: .08, poros: .6, busur: .44, busurX: .15,
      buaian: { w: .3, h: .2, z: -.14, dari: -.75, sampai: 1.3 }, tabung: [[0, .25, .07, -.62, 1.2]], klem: [[.2, .16, .08, .32, .36], [1.05, .15, .08, .3, .34]] },
    pp: { garis: [[-.42, .74], [-.34, .98], [-.1, 1.27], [.14, 1.3], [.34, 1.14], [.54, .74]], jarak: .26, t: .042, lubang: [[.1, .95, .09]] },
    ek: { x: .3, y: .32, z: .52, p: 2.75, sudut: 24, h0: .27, h1: .17, w: .17, zu: .16, rusuk: 6, sekop: { w: .52, h: .4, miring: 20 } },
    roda: (K, s, d) => rodaPadat(K, 'f' + d, s, s * .84, 0, R, .18, { cat: A, n: 8, lubang: .12 }), engkolan: [[-1, .3, -.12], [-1, .56, -.3]], re: .13, bidikan: [-1, .02, .26] });
  perisai(K, 'r_menara_perisai_', [[0, .72], [.56, .72], [.76, .9], [.76, 1.46], [.52, 1.76], [0, 1.76]], { y: -.4, miring: 15, celah: [.24, .7, 1.77], lubang: [[-.44, 1.5, .12, .09]], bahan: A, bahan2: B, baut: [[.68, .98], [.68, 1.38], [.34, .8], [.34, 1.68], [.48, 1.68]], rusuk: [[.6, .8, .6, 1.6]] });
  perisai(K, 'r_menara_perisai_tengah_', [[0, 1.46], [.3, 1.46], [.3, 1.86], [0, 1.86]], { y: -.24, miring: 15, bahan: B, bahan2: A, baut: [[.25, 1.52], [.25, 1.8]] });
  awak(K, .75, .9);
  perbekalan(K, .15, 2.85, 5, { r: .061, h: .55, n: 3, berdiri: 3, selongsong: .34 });
});

/* ---------- 76 mm ZiS-3 ---------- laras 3,4 m + rem, lebar 1,6, tinggi 1,37 m. Ciri: ramping & ringan, rem dua sekat, tabung pemulih atas + rem hentak bawah di laras panjang tipis, perisai datar bertepi miring, ekor pipa bulat. */
aset('meriam-divisi-42', { nama: 'Meriam divisi Soviet 1942', kelompok: LAMA, acuan: '76 mm ZiS-3', tahun: 1942, halus: 26 }, K => {
  const c = cat('hijauTimur'), [A, B] = c, R = .48;
  duaRoda(K, { c, T: [-.05, .95], dongak: 8, naik: [28, 12], arah: 27, as: [0, R, 1.3], py: 0, alas: [.22, .56, .62], bodi: [.5, .55, .13],
    laras: { kal: .076, depan: 2.45, belakang: .72, rb: .09, rm: .053, tebal: .5, rem: 'ganda', remSkala: 1.05, sungsang: 'baji', sw: .26, sh: .28, sp: .28, naik: .04, poros: .46, jaga: .22,
      buaian: { w: .2, h: .14, z: -.13, dari: -.6, sampai: 1.02 }, tabung: [[0, .15, .052, -.5, 1.0]], klem: [[.9, .1, .03, .19, .27], [.2, .1, .03, .2, .27]] },
    pp: { garis: [[-.34, .6], [-.24, .88], [-.08, 1.02], [.1, 1.02], [.26, .88], [.42, .6]], jarak: .19, t: .03 },
    ek: { x: .22, y: .2, z: .44, p: 2.3, sudut: 25, h0: .15, h1: .11, w: .12, zu: .13, bulat: true, rusuk: 3, sekop: { w: .4, h: .32, miring: 20 } },
    roda: (K, s, d) => rodaPadat(K, 'f' + d, s, s * .72, 0, R, .15, { cat: A, n: 8, lubang: .14 }), engkolan: [[-1, .26, -.08], [-1, .45, -.22]], re: .1, bidikan: [-1, .02, .16] });
  perisai(K, 'r_menara_perisai_', [[0, .56], [.56, .56], [.72, .72], [.72, 1.16], [.56, 1.38], [.2, 1.38], [.16, 1.32], [0, 1.32]], { y: -.36, miring: 18, celah: [.16, .74, 1.2], lubang: [[-.36, 1.18, .12, .08]], bahan: A, bahan2: B, baut: [[.64, .78], [.64, 1.1], [.3, .64], [.3, 1.3], [.52, 1.28]], rusuk: [[.56, .62, .56, 1.3]] });
  perisai(K, 'perisai_bawah_', [[0, .2], [.42, .2], [.52, .3], [.52, .5], [0, .5]], { y: -.32, miring: -12, bahan: B });
  awak(K, .6, .75);
  perbekalan(K, .12, 2.2, 6, { r: .038, h: .62, n: 4, berdiri: 0, selongsong: .38 });
});

/* ---------- 25-pounder ---------- laras 2,47 m, lebar 2,13, tinggi 1,65 m. Ciri: ekor kotak punuk lengkung tunggal, meja bundar di bawah roda supaya bisa berputar penuh, perisai lebar rendah, rem dua sekat. */
aset('meriam-howitzer-40', { nama: 'Meriam-howitzer Inggris 1940', kelompok: LAMA, acuan: 'Ordnance QF 25-pounder', tahun: 1940, halus: 26 }, K => {
  const c = cat('perunggu'), [A, B] = c, R = .6, H = .06;
  duaRoda(K, { c, T: [-.1, 1.12], dongak: 14, naik: [26, 18], arah: 4, as: [0, R + H, 1.6], py: 0, alas: [.2, .72, .8], bodi: [.4, .6, .12],
    laras: { kal: .0876, depan: 1.7, belakang: .78, rb: .105, rm: .066, tebal: .55, rem: 'ganda', remSkala: .92, sungsang: 'baji', sw: .3, sh: .32, sp: .32, naik: .06, poros: .52, busur: .36, busurX: .12,
      buaian: { w: .25, h: .2, z: -.15, dari: -.72, sampai: 1.15 }, klem: [[.2, .13, .02, .26, .3], [.95, .12, .02, .24, .28]] },
    pp: { garis: [[-.38, .78], [-.3, 1.0], [-.14, 1.2], [.04, 1.2], [.2, 1.05], [.42, .78]], jarak: .22, t: .036 },
    roda: (K, s, d) => rodaKaret(K, 'f' + d, s, s * .82, 0, R, .2, { cat: A, z: R + H }), engkolan: [[-1, .24, -.08], [1, .3, -.12]], re: .12, bidikan: [-1, .02, .22] });
  // ekor kotak berpunuk: dua pelat samping lengkung + tutup, terbuka di tengah
  const garisE = [[-.15, .5], [-.12, .8], [.35, .86], [.9, .82], [1.4, .62], [2.0, .34], [2.45, .22], [2.45, .1], [2.0, .14], [1.35, .36], [.85, .54], [.35, .56], [.1, .5]];
  DUA.forEach(([s, d]) => K.add('ekor_sisi' + d, `${prismaX(garisE, s * .27 - .025, s * .27 + .025)} | cut(${silinder(.09, .3, s * .27, .5, .7, 'x', 18)}) | cut(${silinder(.075, .3, s * .27, .95, .66, 'x', 18)})`, A));
  K.add('ekor_tutup', prismaX(pita([[.62, .85], [.95, .8], [1.4, .62], [2.0, .34], [2.45, .22]].reverse(), .02), -.25, .25), B);
  K.add('ekor_alas', prismaX(pita([[1.3, .39], [2.0, .14], [2.45, .1]], .02), -.25, .25), B);
  K.add('ekor_sekop', `${kotak(.7, .03, .36, 0, 2.5, .18, .01)} | add(${prismaX([[2.1, .16], [2.5, .03], [2.5, .3]], -.2, -.17)}) | add(${prismaX([[2.1, .16], [2.5, .03], [2.5, .3]], .17, .2)})`, B);
  K.add('ekor_mata', `torus(.08,.025,segs=20,rings=8) | move(0,2.66,.3) | add(${kotak(.07, .18, .07, 0, 2.55, .3, .01)})`, BAJA);
  K.ulang('ekor_pegangan', pipa([[0, -.16, 0], [.09, -.14, .02], [.09, .14, .02], [0, .16, 0]], .014), [[.29, 1.75, .4], [-.29, 1.75, .4]], BESI, [[-26, 0, 0], [26, 0, 180]]);
  // meja bundar
  K.add('meja_bundar', `${bubut([[1.0, 0], [1.14, 0], [1.14, H], [1.0, H], [1.0, 0]], 48)} | add(${kotak(.12, 2.1, .045, 0, 0, .025)}) | add(${kotak(2.1, .12, .045, 0, 0, .025)}) | add(${kotak(.1, 2.1, .04, 0, 0, .022, 0, [0, 0, 45])}) | add(${kotak(.1, 2.1, .04, 0, 0, .022, 0, [0, 0, -45])}) | add(${silinder(.16, .05, 0, 0, .025, 'z', 24)})`, B);
  K.ulang('meja_kait', pipa([[0, 0, 0], [0, .0, .42]], .025), [[0, .3, .05], [0, -.3, .05]], B);
  perisai(K, 'perisai_', [[0, .74], [.6, .74], [.7, .84], [.7, 1.42], [.6, 1.5], [0, 1.5]], { y: -.36, miring: 16, celah: [.2, .72, 1.42], lubang: [[-.4, 1.34, .14, .09]], bahan: A, bahan2: B, baut: [[.62, .9], [.62, 1.36], [.3, .8], [.3, 1.44]], rusuk: [[.55, .8, .55, 1.46]] });
  K.duduk(-.48, .62, .72, 0, 'juru bidik'); kursiTembak(K, 'kursi', -.48, .6, .695, [-.29, .5, .62], { sandar: 0, w: .3 });
  K.berdiri(.62, .9, 0, -.4, 'pengisi'); K.berdiri(-1.3, 1.9, 0, .3, 'komandan');
  perbekalan(K, .8, 1.95, 4, { r: .044, h: .4, n: 4, berdiri: 4, selongsong: .28 });
});

/* ---------- 105 mm M101 ---------- laras 2,57 m, lebar 2,21, tinggi 1,73 m, roda Ø 1,07. Ciri: luncuran panjang di bawah laras + tabung pemulih di atasnya menonjol sampai dekat moncong, perisai dua sayap berengsel, ban pompa besar. */
aset('howitzer-lapangan-40', { nama: 'Howitzer lapangan Amerika 105 mm', kelompok: LAMA, acuan: 'M2A1 / M101 105 mm', tahun: 1941, halus: 26 }, K => {
  const c = cat('zaitun'), [A, B] = c, R = .53;
  duaRoda(K, { c, T: [-.05, 1.08], dongak: 16, naik: [40, 18], arah: 23, as: [0, R, 1.55], py: 0, alas: [.27, .62, .7], bodi: [.62, .7, .15],
    laras: { kal: .105, depan: 1.72, belakang: .84, rb: .122, rm: .086, tebal: .7, rem: 'bibir', remSkala: .5, sungsang: 'mendatar', sw: .34, sh: .32, sp: .36, naik: .04, poros: .56, busur: .4, busurX: .13,
      buaian: { w: .25, h: .15, z: -.14, dari: -.7, sampai: 1.42 }, tabung: [[0, .21, .07, -.62, 1.36], [0, -.2, .05, -.5, 1.2]], klem: [[.15, .14, .04, .28, .38], [1.2, .12, .04, .25, .35]] },
    pp: { garis: [[-.4, .68], [-.32, .92], [-.12, 1.14], [.1, 1.17], [.28, 1.02], [.46, .68]], jarak: .24, t: .036, lubang: [[.08, .86, .07]] },
    ek: { x: .3, y: .28, z: .48, p: 2.75, sudut: 26, h0: .24, h1: .15, w: .16, zu: .15, rusuk: 5, sekop: { w: .52, h: .38, miring: 20 } },
    roda: (K, s, d) => rodaKaret(K, 'f' + d, s, s * .92, 0, R, .23, { cat: A }), engkolan: [[-1, .28, -.1], [1, .3, -.12]], re: .12, bidikan: [-1, .02, .2] });
  DUA.forEach(([s, d]) => {
    const p = [[.24, .74], [.74, .74], [.78, .8], [.78, 1.36], [.62, 1.5], [.24, 1.5]].map(([x, z]) => [s * x, z - .74]);
    const S = new Sub();
    S.add('perisai' + d, prismaY(s > 0 ? p : p.reverse(), -.007, .007), A);
    S.ulang('perisai_baut' + d, silinder(.014, .02, 0, 0, 0, 'y', 7), [[.3, .06], [.3, .4], [.3, .7], [.7, .1], [.7, .58], [.5, .7]].map(([x, z]) => [s * x, -.012, z]), B);
    S.add('perisai_rusuk' + d, pipa([[s * .5, .016, .02], [s * .5, .016, .72]], .016), B);
    K.tempel(S, 'r_menara_', [0, -.34, .74], [-18, 0, s * 8]);
    K.add('perisai_bawah' + d, `${kotak(.42, .012, .24, s * .36, -.3, .42, 0, [14, 0, 0])}`, B);
  });
  awak(K, .72, .85);
  perbekalan(K, .12, 2.75, 5, { r: .0525, h: .48, n: 3, berdiri: 3, selongsong: .37 });
});

/* ---------- 155 mm M114 ---------- laras 3,79 m, lebar 2,44, tinggi 1,8 m. Ciri: laras tebal pendek dengan luncuran penuh, sepasang tabung penyeimbang miring ke depan, perisai kecil dua lembar, kaki tembak ulir di bawah hidung kereta. */
aset('howitzer-lapangan-42', { nama: 'Howitzer Amerika 155 mm', kelompok: LAMA, acuan: 'M114 155 mm', tahun: 1942, halus: 26 }, K => {
  const c = cat('zaitun'), [A, B] = c, R = .58;
  howitzer155(K, c, { depan: 2.55, rem: 'bibir', remSkala: .45, R });
  perbekalan(K, .15, 3.3, 4, { r: .0775, h: .64, n: 3, berdiri: 3, pelantak: 1.7 });
});
/** kereta M114, dipakai juga oleh KH-179 (laras panjang) */
function howitzer155(K, c, { depan, rem, remSkala, R, dongak = 20, larasCat }) {
  const [A, B] = c;
  duaRoda(K, { c, T: [0, 1.22], dongak, naik: [40, 20], arah: 24, as: [-.02, R, 1.75], py: 0, alas: [.34, .7, .8], bodi: [.74, .95, .2],
    laras: { kal: .155, depan, belakang: 1.2, rb: .178, rm: .125, tebal: 1.05, rem, remSkala, sungsang: 'ulir', sw: .44, sh: .44, sp: .42, naik: .1, poros: .74, busur: .52, busurX: .18, cincin: [[1.5, .165, .04]],
      buaian: { w: .36, h: .2, z: -.17, dari: -.9, sampai: 1.75 }, tabung: [[-.1, .27, .062, -.75, 1.6], [.1, .27, .062, -.75, 1.6], [0, -.31, .07, -.7, 1.5]], klem: [[.35, .2, .08, .4, .44], [1.45, .19, .08, .38, .42]] },
    pp: { garis: [[-.5, .78], [-.4, 1.02], [-.14, 1.3], [.14, 1.34], [.36, 1.18], [.62, .78]], jarak: .31, t: .045, lubang: [[-.1, 1.0, .09], [.24, .98, .1]] },
    ek: { x: .36, y: .42, z: .54, p: 3.05, sudut: 26, h0: .3, h1: .19, w: .19, zu: .17, rusuk: 5, peti: 1, sekop: { w: .64, h: .48, miring: 20 } },
    roda: (K, s, d) => rodaKaret(K, 'f' + d, s, s * 1.03, -.02, R, .29, { cat: A }), engkolan: [[-1, .32, -.12], [1, .32, -.14]], re: .15, bidikan: [-1, .05, .28] });
  DUA.forEach(([s, d]) => {
    K.add('r_menara_imbang' + d, `${batang([s * .45, .32, .92], [s * .45, -.3, 1.16], .07)} | add(${batang([s * .45, -.3, 1.16], [s * .4, -.66, 1.3], .034)})`, B);
    K.add('r_menara_perisai' + d, `${prismaY([[.3, 0], [.86, 0], [.92, .1], [.92, .5], [.74, .66], [.3, .66]].map(([x, z]) => [s * x, z])[s > 0 ? 'slice' : 'reverse'](), -.008, .008)} | rot(-20,0,0) | move(0,-.36,.86)`, A);
    K.add('r_menara_perisai_siku' + d, `${pipa([[s * .33, -.05, .98], [s * .6, -.48, 1.25]], .018)} | add(${pipa([[s * .33, -.1, .9], [s * .5, -.38, .95]], .018)})`, B);
  });
  dongkrak(K, 'kaki_tembak', 0, -.52, .55, { r: .06, piring: .24, bahan: A, roda: 0 });
  K.add('kaki_tembak_lengan', kotak(.3, .4, .16, 0, -.4, .52, .02), B);
  awak(K, .85, 1.05);
}

/* ---------- 155 mm M1 "Long Tom" ---------- laras 7,37 m, lebar 2,51, tinggi 2,6 m. Ciri: laras panjang sekali, delapan ban di dua gandar, sepasang tabung penyeimbang besar miring di depan, ekor kotak panjang bersekop. */
aset('meriam-berat-40', { nama: 'Meriam berat laras panjang 1940', kelompok: LAMA, acuan: '155 mm Gun M1 "Long Tom"', tahun: 1940, halus: 24 }, K => {
  const c = cat('zaitun'), [A, B] = c, R = .5;
  duaRoda(K, { c, T: [.25, 1.68], dongak: 18, naik: [45, 18], arah: 30, as: [-.62, R, 1.9], py: 0, alas: [.46, .96, 1.08], bodi: [1.0, 2.3, .34],
    laras: { kal: .155, depan: 5.5, belakang: 1.65, rb: .22, rm: .122, tebal: 1.7, rem: 'bibir', remSkala: .4, sungsang: 'ulir', sw: .5, sh: .5, sp: .5, naik: .1, poros: .9, busur: .68, busurX: .22, cincin: [[2.4, .19, .05]],
      buaian: { w: .44, h: .28, z: -.22, dari: -1.2, sampai: 2.35 }, tabung: [[-.13, .34, .08, -1.0, 2.2], [.13, .34, .08, -1.0, 2.2]], klem: [[.4, .24, .1, .5, .56], [2.0, .22, .1, .46, .52]] },
    pp: { garis: [[-.65, 1.06], [-.52, 1.35], [-.05, 1.78], [.35, 1.84], [.6, 1.62], [.9, 1.06]], jarak: .38, t: .055, lubang: [[-.1, 1.34, .12], [.4, 1.32, .13]], rb: .11 },
    ek: { x: .48, y: 1.0, z: .74, p: 4.2, sudut: 22, h0: .38, h1: .24, w: .24, zu: .2, rusuk: 6, peti: 1, sekop: { w: .9, h: .58, miring: 20 } },
    roda: (K, s, d) => [-1.2, -.05].forEach((y, i) => [.86, 1.16].forEach((x, j) => rodaKaret(K, `f${d}${i * 2 + j}`, s, s * x, y - .0, R, .25, { cat: A, kembang: 14 }))),
    engkolan: [[-1, .45, -.2], [-1, .85, -.45]], re: .17, bidikan: [-1, .1, .34] });
  K.add('as_belakang', silinder(.055, 1.9, 0, -.05, R, 'x', 16), B); K.add('as_depan', silinder(.055, 1.9, 0, -1.2, R, 'x', 16), B);
  DUA.forEach(([s, d]) => {
    K.add('timbangan' + d, `${prismaX([[-1.3, .44], [-1.3, .56], [-.72, .74], [-.52, .74], [.05, .56], [.05, .44]], s * .6 - .05, s * .6 + .05)}`, B);
    K.add('r_menara_imbang' + d, `${batang([s * .56, .1, 1.18], [s * .56, -.85, 1.62], .1)} | add(${batang([s * .56, -.85, 1.62], [s * .5, -1.35, 1.86], .046)}) | add(${silinder(.12, .07, s * .56, .1, 1.18, 'x', 18)})`, B);
  });
  awak(K, 1.0, 1.4);
  perbekalan(K, .1, 4.7, 4, { r: .0775, h: .72, n: 4, berdiri: 0, pelantak: 2.4 });
});

/* =====================================================================================================
   KELUARGA 2: MERIAM PASAK TENGAH (berputar 360°)
   ===================================================================================================== */
/* ---------- 122 mm D-30 ---------- laras 4,66 m, tiga ekor 120°, roda terangkat. Ciri: rumah pemulih di ATAS laras, rem moncong bercelah + mata tarik di bawah moncong, tiga kaki menyebar, roda menggantung di samping. */
aset('howitzer-tiga-kaki-60', { nama: 'Howitzer tiga kaki 1960', kelompok: KINI, acuan: '2A18 (D-30) 122 mm', tahun: 1960, ukuran: [4.4, 6.1, 2.35], halus: 26 }, K => {
  const c = cat('hijauTimur2'), [A, B] = c, T = [.15, .98];
  const L = larasMeriam({ kal: .122, depan: 3.35, belakang: .95, rb: .135, rm: .085, tebal: .9, rem: 'celah', remSkala: 1.1, remN: 6, sungsang: 'baji', sw: .32, sh: .4, sp: .4, poros: .62, busur: .42, busurX: .2, jaga: .24, catA: A, catB: B,
    buaian: { w: .3, h: .2, z: .3, dari: -.62, sampai: 1.35 }, klem: [[1.2, .16, .12, .3, .46], [.35, .17, .12, .34, .48]], tabung: [[-.075, .32, .062, 1.3, 1.62], [.075, .32, .062, 1.3, 1.62]] });
  L.add('mata_tarik', `${kotak(.08, .16, .16, 0, -3.62, -.16, .012)} | add(torus(.07,.022,segs=18,rings=8) | rot(0,90,0) | move(0,-3.62,-.27))`, BAJA);
  pasangLaras(K, L, [0, ...T], 14, [40, 18]);
  K.part('menara', [0, 0, .5], 'y', -3.14, 3.14);
  pipi(K, 'r_menara_', [[-.42, .56], [-.36, .78], [-.05, 1.08], [.24, 1.12], [.42, .92], [.5, .56]], .25, .045, T, { bahan: A, bahan2: B, lubang: [[-.1, .78, .08], [.24, .8, .08]] });
  K.add('r_menara_alas', `${bubut([[0, .46], [.4, .46], [.42, .5], [.42, .58], [.3, .62], [0, .62]], 34)}`, B);
  // perisai kecil dua daun
  DUA.forEach(([s, d]) => K.add('r_menara_perisai' + d, `${prismaY([[s * .3, .7], [s * .78, .78], [s * .8, 1.35], [s * .66, 1.5], [s * .3, 1.5]].slice()[s > 0 ? 'slice' : 'reverse'](), -.007, .007)} | rot(-14,0,0) | move(0,-.12,.02)`, A));
  DUA.forEach(([s]) => K.add('r_menara_siku', pipa([[s * .28, -.1, .8], [s * .5, -.32, .95], [s * .7, -.4, 1.12]], .018), B));
  engkol(K, 'r_menara_engkol0', -.5, .3, .98, .13, -1, .24); engkol(K, 'r_menara_engkol1', -.5, .52, .78, .11, -1, .24);
  bidik(K, 'r_menara_bidik', -.46, .12, 1.2);
  // badan tengah + dongkrak + tiga ekor
  K.add('pangkal', `${bubut([[0, .2], [.36, .2], [.5, .27], [.52, .4], [.46, .455], [0, .455]], 34)} | add(${bubut([[0, 0], [.34, 0], [.34, .03], [.16, .08], [.14, .25], [0, .25]], 30)})`, A);
  [[0, 1], [120, 1], [240, 1]].forEach(([a], i) => {
    const E = new Sub();
    ekor(E, `kaki${i}_`, 1, [0, .3, .33], i ? 1.75 : 2.05, { sudut: 0, h0: .26, h1: .15, w: .2, w1: .15, zu: .12, bahan: A, bahan2: B, sekop: { w: .42, h: .14, miring: 8, sirip: 0 }, gagang: 0, rusuk: 3, engsel: .09 });
    E.add(`kaki${i}_pasak`, `${silinder(.028, .52, 0, i ? 2.0 : 2.3, .27, 'z', 12)} | add(${silinder(.05, .05, 0, i ? 2.0 : 2.3, .52, 'z', 12)})`, BAJA);
    K.tempel(E, '', [0, 0, 0], [0, 0, a]);
  });
  // roda terangkat di lengan ayun
  DUA.forEach(([s, d]) => {
    rodaKaret(K, 'r' + d, s, s * .92, -.02, .44, .22, { cat: A, z: .74 });
    K.add('lengan' + d, `${pipa([[s * .4, .05, .42], [s * .62, .04, .52], [s * .72, 0, .74]], .05)} | add(${silinder(.045, .24, s * .8, -.02, .74, 'x', 14)})`, B);
  });
  K.duduk(-.72, .95, .45, 0, 'juru bidik'); kursiTembak(K, 'r_menara_kursi', -.72, .93, .425, [-.3, .45, .57], { sandar: .22, w: .32 });
  K.berdiri(.62, 1.05, 0, -.5, 'pengisi'); K.berdiri(-1.4, 1.5, 0, .4, 'komandan');
  perbekalan(K, .95, 1.75, -20, { r: .061, h: .55, n: 3, berdiri: 0, selongsong: .4 });
});

/* ---------- 155 mm M777 ---------- 39 kaliber, panjang tembak 10,7 m, lebar 3,72 m. Ciri: rangka titanium ramping, poros dongak rendah jauh di belakang, dua kaki depan menyebar bertapak, dua tabung besar mengapit laras, mata tarik di rem moncong. */
aset('howitzer-ringan-05', { nama: 'Howitzer ringan titanium 2005', kelompok: KINI, acuan: 'M777A2 155 mm', tahun: 2005, ukuran: [3.72, 10.5, 3], halus: 24 }, K => {
  const c = cat(['#8c8d70', '#71735b']), [A, B] = c, T = [1.25, .82];
  const L = larasMeriam({ kal: .155, depan: 5.35, belakang: .95, rb: .165, rm: .104, tebal: 1.5, rem: 'ganda', remSkala: .95, sungsang: 'ulir', sw: .44, sh: .44, sp: .42, naik: .14, poros: .84, jaga: .0, catA: A, catB: B, cincin: [[1.7, .175, .05], [3.0, .16, .05]],
    tabung: [[-.27, .2, .075, .1, 2.95], [.27, .2, .075, .1, 2.95], [0, -.14, .07, -.4, 2.7]] });
  // buaian rangka: dua rel bawah + palang + sekat gelang
  DUA.forEach(([s]) => { L.add('rel', `${kotak(.07, 3.3, .1, s * .25, -1.25, -.02, .012)}`, A); });
  L.ulang('sekat', `${prismaY(rrect(.37, .24, .1, .1, 4).map(([x, z]) => [x, z + .1]), -.03, .03)} | cut(${silinder(.182, .3, 0, 0, .14, 'y', 24)})`, [.05, .95, 1.9, 2.85].map(d => [0, -d, 0]), B);
  L.add('mata_tarik', `${kotak(.07, .1, .2, 0, -5.82, -.07, .01)} | add(torus(.075,.022,segs=18,rings=8) | rot(0,90,0) | move(0,-5.82,-.2))`, BAJA);
  L.add('baki', `${prismaY([[-.16, -.16], [-.13, -.2], [.13, -.2], [.16, -.16], [.13, -.17], [-.13, -.17]], .75, 1.5)}`, A);
  pasangLaras(K, L, [0, ...T], 16, [54, 14]);
  K.part('menara', [0, .1, .4], 'y', -.4, .4);
  // sadel atas: dua lengan ramping dari pasak depan ke poros dongak belakang
  pipi(K, 'r_menara_', [[-.35, .46], [-.3, .62], [.7, .74], [1.1, 1.0], [1.35, 1.0], [1.5, .8], [1.36, .62], [.4, .5], [.2, .46]], .42, .05, T, { bahan: A, bahan2: B, lubang: [[.6, .62, .06], [.95, .72, .08]], rb: .1 });
  K.add('r_menara_silang', `${kotak(.84, .16, .1, 0, -.15, .52, .02)} | add(${kotak(.84, .12, .1, 0, 1.36, .69, .02)}) | add(${bubut([[0, .42], [.3, .42], [.3, .5], [0, .5]], 30)} | move(0,.1,0))`, B);
  DUA.forEach(([s, d]) => K.add('r_menara_imbang' + d, `${batang([s * .5, -.3, .58], [s * .5, .3, .86], .055)} | add(${batang([s * .5, .3, .86], [s * .44, .72, 1.05], .032)})`, B));
  // rangka bawah + kaki depan menyebar + ekor belakang + roda
  K.add('rangka', `${prismaZ([[-.42, -.55], [.42, -.55], [.5, .2], [.42, .75], [-.42, .75], [-.5, .2]], .24, .4)} | cut(${prismaZ([[-.22, -.35], [.22, -.35], [.28, .1], [.2, .5], [-.2, .5], [-.28, .1]], .1, .37)}) | bevel(sharp,0.02)`, A);
  DUA.forEach(([s, d]) => {
    const E = new Sub();
    ekor(E, 'kaki_', s, [0, 0, .3], 1.75, { sudut: 0, h0: .18, h1: .12, w: .13, w1: .1, zu: .13, bahan: A, bahan2: B, sekop: null, gagang: 1, rusuk: 2, engsel: .07 });
    E.add('kaki_tapak', `${prismaZ(rrect(.26, .2, .08, .08, 3), 0, .03)} | add(${silinder(.07, .12, 0, 0, .08, 'z', 16)}) | move(0,1.78,0)`, B);
    K.tempel(E, 'depan' + d + '_', [s * .38, -.45, 0], [0, 0, s * 142]);
    ekor(K, 'ekor' + d + '_', s, [s * .4, .6, .33], 2.55, { sudut: 24, h0: .2, h1: .14, w: .15, w1: .11, zu: .16, bahan: A, bahan2: B, sekop: { w: .66, h: .46, miring: 26 }, rusuk: 3, gagang: 2, engsel: .075 });
    rodaKaret(K, 'f' + d, s, s * 1.22, .35, .46, .26, { cat: B });
    K.add('lengan' + d, `${pipa([[s * .45, .3, .34], [s * .8, .3, .4], [s * 1.0, .35, .46]], .055)} | add(${batang([s * .5, .05, .55], [s * .98, .3, .5], .035)})`, B);
  });
  engkol(K, 'r_menara_engkol0', -.62, 1.0, .95, .11, -1, .16); engkol(K, 'r_menara_engkol1', .62, 1.0, .95, .11, 1, .16);
  K.add('r_menara_braket', pipa([[-.44, 1.28, .95], [-.6, 1.28, 1.0], [-.6, 1.28, 1.16]], .02), B); bidik(K, 'r_menara_bidik', -.6, 1.28, 1.15);
  K.add('r_menara_layar', kotak(.2, .05, .15, .6, 1.3, 1.16, .012, [-12, 0, 0]), HITAM); K.add('r_menara_layar_kaca', kotak(.16, .01, .11, .6, 1.328, 1.165, 0, [-12, 0, 0]), KACA); K.add('r_menara_layar_kaki', pipa([[.44, 1.28, .95], [.6, 1.28, 1.0], [.6, 1.28, 1.1]], .018), B);
  K.berdiri(-.95, 1.5, 0, .2, 'juru bidik'); K.berdiri(.95, 1.75, 0, -.4, 'juru dongak'); K.berdiri(.4, 2.6, 0, 0, 'pengisi');
  perbekalan(K, 0, 3.6, 0, { r: .0775, h: .82, n: 3, berdiri: 0, pelantak: 1.9 });
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-artileri.mjs', ASET);
