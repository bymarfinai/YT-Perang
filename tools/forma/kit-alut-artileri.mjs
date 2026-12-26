// Kit alutsista: meriam tarik, mortir, meriam tanpa tolak balik, meriam antiudara tarik, meriam pantai. Swagerak ada di kit-alut-artileri-2.mjs.
// Pakai: node tools/forma/kit-alut-artileri.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci>
// Pose diam semua meriam tarik: siap tembak (ekor terbuka, laras mendongak). `ukuran` = [lebar, panjang, tinggi] kotak luar pada pose itu termasuk peluru di sekitarnya (bukan ukuran jalan di buku); ukuran nyata tipe acuannya (panjang laras, roda) ada di komentar tiap aset.
import {
  Sub, pendaftar, cat, W, KUNINGAN, BAJA, larasMeriam, pasangLaras, rodaKayu, rodaPadat, rodaKaret, perisai, pipi, ekor, engkol, bidik, kursiTembak, granatTitik, perbekalan, dongkrak, batang, rad,
  kotak, silinder, bola, pipa, prismaX, prismaY, prismaZ, pita, bubut, bubutX, bubutY, loftZ, deret, lingkar, lengkung, DUA, CAT, KARET, BESI, BAJA_TUA, HITAM, SENJATA, KROM, KACA, LAMPU, KAYU, GAGANG, KANVAS, KULIT, TALI,
  radio, pemadam, senapan, ransel,
  f, M, hex, P, pts2, cr, rrect, tulis,
} from './kit-alut-artileri-alat.mjs';
const { ASET, DATA, aset } = pendaftar();
export { ASET, DATA };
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
aset('meriam-lapangan-97', { nama: 'Meriam lapangan tembak cepat 1897', kelompok: LAMA, acuan: 'Canon de 75 mle 1897', tahun: 1897, ukuran: [2.34, 4.7, 1.59], halus: 30 }, K => {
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
aset('howitzer-lapangan-33', { nama: 'Howitzer berat Jerman 1933', kelompok: LAMA, acuan: '15 cm sFH 18', tahun: 1933, ukuran: [4.05, 6.88, 2.75], halus: 26 }, K => {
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
aset('meriam-antitank-41', { nama: 'Meriam antitank Jerman 1941', kelompok: ANTITANK, acuan: '7,5 cm Pak 40', tahun: 1941, ukuran: [2.88, 5.83, 1.3], halus: 24 }, K => {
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
aset('meriam-lapangan-96', { nama: 'Meriam lapangan Jerman Perang Dunia I', kelompok: LAMA, acuan: '7,7 cm FK 96 n.A.', tahun: 1904, ukuran: [2.4, 3.86, 1.61], halus: 30 }, K => {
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
aset('mortir-raksasa-14', { nama: 'Howitzer pengepung raksasa 1914', kelompok: RAKSASA, acuan: '42 cm M-Gerät "Dicke Bertha"', tahun: 1914, ukuran: [3.34, 8.26, 4.97], halus: 24 }, K => {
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
aset('howitzer-berat-43', { nama: 'Howitzer raksasa Amerika 1943', kelompok: RAKSASA, acuan: '240 mm howitzer M1', tahun: 1943, ukuran: [6.47, 12.11, 4.79], halus: 24 }, K => {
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
aset('howitzer-ringan-35', { nama: 'Howitzer ringan Jerman 1935', kelompok: LAMA, acuan: '10,5 cm leFH 18', tahun: 1935, ukuran: [3.2, 4.93, 1.96], halus: 26 }, K => {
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
aset('howitzer-berat-37', { nama: 'Howitzer-meriam Soviet 1937', kelompok: LAMA, acuan: '152 mm ML-20', tahun: 1937, ukuran: [4, 7.24, 2.93], halus: 26 }, K => {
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
aset('howitzer-lapangan-38', { nama: 'Howitzer lapangan Soviet 1938', kelompok: LAMA, acuan: '122 mm M-30', tahun: 1938, ukuran: [3.39, 5.31, 2.03], halus: 26 }, K => {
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
aset('meriam-divisi-42', { nama: 'Meriam divisi Soviet 1942', kelompok: LAMA, acuan: '76 mm ZiS-3', tahun: 1942, ukuran: [2.82, 5.4, 1.47], halus: 26 }, K => {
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
aset('meriam-howitzer-40', { nama: 'Meriam-howitzer Inggris 1940', kelompok: LAMA, acuan: 'Ordnance QF 25-pounder', tahun: 1940, ukuran: [2.84, 4.88, 1.78], halus: 26 }, K => {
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
aset('howitzer-lapangan-40', { nama: 'Howitzer lapangan Amerika 105 mm', kelompok: LAMA, acuan: 'M2A1 / M101 105 mm', tahun: 1941, ukuran: [3.56, 4.96, 1.75], halus: 26 }, K => {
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
aset('howitzer-lapangan-42', { nama: 'Howitzer Amerika 155 mm', kelompok: LAMA, acuan: 'M114 155 mm', tahun: 1942, ukuran: [4.07, 6.7, 2.36], halus: 26 }, K => {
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
aset('meriam-berat-40', { nama: 'Meriam berat laras panjang 1940', kelompok: LAMA, acuan: '155 mm Gun M1 "Long Tom"', tahun: 1940, ukuran: [5.04, 11.01, 3.64], halus: 24 }, K => {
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

/* ---------- 3,7 cm Pak 36 ---------- laras 1,66 m, lebar 1,65, tinggi 1,17 m. Ciri: mungil, perisai miring rata dengan lembar atas lipat, buaian menonjol panjang di bawah laras tipis, roda baja cakram, ekor pipa. */
aset('meriam-antitank-36', { nama: 'Meriam antitank ringan Jerman 1936', kelompok: ANTITANK, acuan: '3,7 cm Pak 36', tahun: 1936, ukuran: [2.43, 3.76, 1.18], halus: 26 }, K => {
  const c = cat('abuLapangan'), [A, B] = c, R = .45;
  duaRoda(K, { c, T: [-.05, .76], dongak: 5, naik: [20, 8], arah: 30, as: [0, R, 1.25], py: 0, alas: [.17, .48, .54], bodi: [.4, .42, .1],
    laras: { kal: .037, depan: 1.42, belakang: .5, rb: .05, rm: .032, tebal: .35, rem: 'bibir', remSkala: 1.2, sungsang: 'mendatar', sw: .17, sh: .17, sp: .2, naik: .03, poros: .34, jaga: .16,
      buaian: { w: .13, h: .11, z: -.07, dari: -.42, sampai: .82 }, klem: [[.72, .05, .01, .1, .12]] },
    pp: { garis: [[-.24, .52], [-.18, .74], [-.06, .83], [.06, .83], [.18, .72], [.28, .52]], jarak: .135, t: .024, rb: .05 },
    ek: { x: .16, y: .14, z: .4, p: 1.95, sudut: 27, h0: .1, h1: .08, w: .1, zu: .11, bulat: true, rusuk: 3, sekop: { w: .3, h: .26, miring: 20 } },
    roda: (K, s, d) => rodaPadat(K, 'f' + d, s, s * .73, 0, R, .13, { cat: A, n: 8, lubang: .1, ban: .2 }), engkolan: [[-1, .22, -.06], [-1, .36, -.15]], re: .075, bidikan: [-1, -.02, .1] });
  perisai(K, 'r_menara_perisai_', [[0, .46], [.44, .46], [.6, .56], [.6, .82], [.48, .98], [0, .98]], { y: -.36, miring: 30, t: .01, celah: [.1, .6, .86], lubang: [[-.27, .84, .1, .06]], bahan: A, bahan2: B, baut: [[.52, .6], [.52, .8], [.24, .52], [.24, .93], [.44, .93]], rusuk: [[.44, .5, .44, .95]] });
  perisai(K, 'perisai_bawah_', [[0, .2], [.34, .2], [.42, .28], [.42, .44], [0, .44]], { y: -.36, miring: -16, bahan: B });
  K.berdiri(-.5, .75, 0, 0, 'juru bidik'); K.berdiri(.55, 1.1, 0, -.3, 'pengisi'); K.berdiri(-1.1, 1.9, 0, .3, 'komandan');
  perbekalan(K, .15, 1.85, 6, { r: .022, h: .3, n: 6, berdiri: 5, selongsong: .24 });
});

/* ---------- 6-pounder / 57 mm M1 ---------- laras 2,85 m, lebar 1,8, tinggi 1,28 m. Ciri: sangat rendah, perisai dua lembar rata rendah lebar bertepi atas bergerigi, laras tipis panjang, ban pompa kecil. */
aset('meriam-antitank-42', { nama: 'Meriam antitank Inggris 1942', kelompok: ANTITANK, acuan: 'Ordnance QF 6-pounder / M1 57 mm', tahun: 1942, ukuran: [2.7, 4.9, 1.26], halus: 26 }, K => {
  const c = cat('khaki'), [A, B] = c, R = .41;
  duaRoda(K, { c, T: [-.02, .84], dongak: 4, naik: [11, 6], arah: 45, as: [0, R, 1.3], py: 0, alas: [.21, .5, .56], bodi: [.5, .55, .13],
    laras: { kal: .057, depan: 2.2, belakang: .62, rb: .075, rm: .044, tebal: .42, rem: 'ganda', remSkala: .95, sungsang: 'baji', sw: .23, sh: .25, sp: .26, poros: .42, jaga: .2,
      buaian: { w: .19, h: .14, z: -.1, dari: -.5, sampai: .95 }, klem: [[.8, .07, 0, .16, .18]] },
    pp: { garis: [[-.28, .54], [-.2, .8], [-.06, .91], [.08, .91], [.22, .78], [.34, .54]], jarak: .17, t: .028, rb: .06 },
    ek: { x: .2, y: .18, z: .42, p: 2.15, sudut: 26, h0: .14, h1: .1, w: .12, zu: .12, bulat: true, rusuk: 3, sekop: { w: .38, h: .3, miring: 20 } },
    roda: (K, s, d) => rodaKaret(K, 'f' + d, s, s * .79, 0, R, .16, { cat: A, kembang: 14 }), engkolan: [[-1, .26, -.08], [-1, .42, -.18]], re: .085, bidikan: [-1, 0, .1] });
  perisai(K, 'r_menara_perisai_', [[0, .44], [.62, .44], [.68, .5], [.68, .98], [.52, 1.0], [.48, 1.08], [.34, 1.08], [.3, 1.0], [.2, 1.02], [0, 1.02]], { y: -.34, miring: 26, celah: [.13, .66, .98], bahan: A, bahan2: B, baut: [[.62, .5], [.62, .74], [.62, .94], [.2, .5], [.24, .98]], rusuk: [[.5, .46, .5, 1.0]] });
  perisai(K, 'perisai_bawah_', [[0, .16], [.5, .16], [.56, .22], [.56, .42], [0, .42]], { y: -.34, miring: -12, bahan: B });
  K.berdiri(-.55, .8, 0, 0, 'juru bidik'); K.berdiri(.6, 1.2, 0, -.3, 'pengisi'); K.berdiri(-1.3, 1.9, 0, .3, 'komandan');
  perbekalan(K, .15, 2.05, 5, { r: .0285, h: .5, n: 5, berdiri: 0, selongsong: .42 });
});

/* ---------- 17-pounder ---------- laras 4,2 m + rem, lebar 2,2, tinggi 1,6 m. Ciri: laras sangat panjang, perisai baji dua lembar menyudut tajam ke belakang, ekor kotak berat, ban besar. */
aset('meriam-antitank-43', { nama: 'Meriam antitank berat Inggris 1943', kelompok: ANTITANK, acuan: 'Ordnance QF 17-pounder', tahun: 1943, ukuran: [3.46, 7.12, 1.56], halus: 26 }, K => {
  const c = cat('perunggu'), [A, B] = c, R = .52;
  duaRoda(K, { c, T: [0, 1.08], dongak: 5, naik: [12, 7], arah: 30, as: [0, R, 1.55], py: 0, alas: [.28, .62, .7], bodi: [.66, .75, .17],
    laras: { kal: .0762, depan: 3.45, belakang: .82, rb: .105, rm: .058, tebal: .8, rem: 'ganda', remSkala: 1.15, sungsang: 'baji', sw: .32, sh: .34, sp: .34, poros: .56, jaga: .24, naik: .02,
      buaian: { w: .27, h: .2, z: -.14, dari: -.68, sampai: 1.35 }, tabung: [[-.09, .16, .045, -.5, 1.15], [.09, .16, .045, -.5, 1.15]], klem: [[.25, .12, .02, .3, .36], [1.1, .11, .02, .28, .34]] },
    pp: { garis: [[-.4, .68], [-.3, .98], [-.1, 1.18], [.12, 1.18], [.32, 1.0], [.48, .68]], jarak: .235, t: .036 },
    ek: { x: .28, y: .28, z: .5, p: 2.75, sudut: 25, h0: .25, h1: .16, w: .16, zu: .15, rusuk: 5, sekop: { w: .54, h: .42, miring: 20 } },
    roda: (K, s, d) => rodaKaret(K, 'f' + d, s, s * .95, .05, R, .23, { cat: A }), engkolan: [[-1, .32, -.1], [-1, .54, -.25]], re: .115, bidikan: [-1, .02, .16] });
  // dua lembar bersudut seperti baji
  [[-.42, A, 1], [-.31, B, .93]].forEach(([y, bh, q], i) => DUA.forEach(([s, d]) => {
    const p = [[.17, 0], [.78, .06], [.84, .16], [.8, .56], [.6, .78], [.17, .82]].map(([x, z]) => [s * x * q, z * q]), S = new Sub();
    S.add('perisai' + i + d, prismaY(s > 0 ? p : p.reverse(), -.008, .008), bh);
    if (!i) S.ulang('perisai_baut' + d, silinder(.015, .022, 0, 0, 0, 'y', 7), [[.24, .08], [.24, .4], [.24, .74], [.74, .14], [.72, .5], [.55, .7]].map(([x, z]) => [s * x, -.013, z]), B);
    K.tempel(S, 'r_menara_', [0, y, .64], [-24, 0, s * 20]);
  }));
  K.add('r_menara_perisai_atas', `${kotak(.36, .014, .2, 0, -.13, 1.36, 0, [-24, 0, 0])}`, A);
  awak(K, .72, .9);
  perbekalan(K, .12, 2.8, 5, { r: .038, h: .82, n: 4, berdiri: 0, selongsong: .58 });
});

/* ---------- meriam gunung 105 mm Mod 56 ---------- laras 1,48 m (L/14), lebar 1,5, tinggi 1,9 m. Ciri: pendek mungil, rem moncong bercelah, perisai bersudut, ekor tiga ruas berengsel, bisa dibongkar jadi 12 bagian (engsel & pasak menonjol). */
aset('meriam-gunung-56', { nama: 'Meriam gunung bongkar pasang', kelompok: LAMA, acuan: 'OTO Melara Mod 56 105 mm', tahun: 1957, ukuran: [2.43, 3.58, 1.56], halus: 26 }, K => {
  const c = cat('hijauNato'), [A, B] = c, R = .42;
  duaRoda(K, { c, T: [.05, .92], dongak: 20, naik: [42, 22], arah: 18, as: [-.05, R, 1.2], py: 0, alas: [.22, .54, .62], bodi: [.46, .5, .13],
    laras: { kal: .105, depan: 1.02, belakang: .55, rb: .115, rm: .085, tebal: .35, rem: 'celah', remSkala: .5, remN: 4, sungsang: 'baji', sw: .3, sh: .32, sp: .3, naik: .07, poros: .5, busur: .34, busurX: .13,
      buaian: { w: .25, h: .2, z: -.15, dari: -.52, sampai: .92 }, tabung: [[0, -.29, .045, -.4, .75]], klem: [[.12, .13, .04, .27, .3], [.72, .12, .04, .25, .28]] },
    pp: { garis: [[-.32, .6], [-.24, .8], [-.06, .98], [.14, .99], [.28, .86], [.4, .6]], jarak: .21, t: .03, lubang: [[.06, .74, .06]] },
    roda: (K, s, d) => rodaKaret(K, 'f' + d, s, s * .66, -.05, R, .17, { cat: A, kembang: 14 }), engkolan: [[-1, .25, -.08], [-1, .42, -.2]], re: .09, bidikan: [-1, .02, .18] });
  // ekor tiga ruas: pangkal, tengah, ujung dengan engsel berpasak
  DUA.forEach(([s, d]) => {
    const E = new Sub(), z = [.46, .34, .22, .13], y = [0, .72, 1.42, 2.05];
    [0, 1, 2].forEach(i => E.add('ruas' + i, `loft([(${-y[i + 1]},${pts2([[-.055 + i * .006, z[i + 1] - .07], [.055 - i * .006, z[i + 1] - .07], [.055 - i * .006, z[i + 1] + .07], [-.055 + i * .006, z[i + 1] + .07]])}),(${-y[i] - .03},${pts2([[-.06 + i * .006, z[i] - .085], [.06 - i * .006, z[i] - .085], [.06 - i * .006, z[i] + .085], [-.06 + i * .006, z[i] + .085]])})]) | rot(90,0,0) | bevel(sharp,0.008)`, A));
    E.ulang('engsel', `${silinder(.045, .19, 0, 0, 0, 'x', 14)} | add(${silinder(.02, .26, 0, 0, 0, 'x', 10)})`, [1, 2].map(i => [0, y[i] + .015, z[i] + .06]), BESI);
    E.add('sekop', `${kotak(.36, .025, .3, 0, 2.08, .155, .006, null)} | add(${kotak(.02, .3, .12, -.1, 1.95, .13)}) | add(${kotak(.02, .3, .12, .1, 1.95, .13)})`, B);
    E.add('gagang', pipa([[s * .05, 1.6, .24], [s * .13, 1.62, .24], [s * .13, 1.82, .2], [s * .05, 1.84, .2]], .012), BESI);
    K.tempel(E, 'ekor' + d + '_', [s * .2, .2, 0], [0, 0, -s * 24]);
    K.add('pasak' + d, silinder(.04, .3, s * .2, .2, .46, 'z', 14), BESI);
  });
  perisai(K, 'r_menara_perisai_', [[0, .56], [.42, .56], [.62, .72], [.62, 1.18], [.44, 1.42], [0, 1.42]], { y: -.3, miring: 16, celah: [.18, .6, 1.42], bahan: A, bahan2: B, baut: [[.54, .74], [.54, 1.12], [.26, .64], [.26, 1.34], [.4, 1.34]], rusuk: [[.46, .66, .46, 1.32]] });
  K.berdiri(-.55, .85, 0, 0, 'juru bidik'); K.berdiri(.6, 1.1, 0, -.3, 'pengisi'); K.berdiri(-1.2, 1.8, 0, .3, 'komandan');
  perbekalan(K, .12, 1.95, 5, { r: .0525, h: .46, n: 3, berdiri: 2, selongsong: .3 });
});

/* =====================================================================================================
   HOWITZER TARIK MODERN
   ===================================================================================================== */
/** mesin bantu di hidung kereta: rumah berkisi, tangki, kursi + setir sopir (FH-70, FH-2000, G5, TRF1) */
function mesinBantu(K, x, y, z, w, d, h, [A, B], { sopir = 0 } = {}) {
  K.add('apu', `${kotak(w, d, h, x, y, z, .035)} | cut(${kotak(w * .7, .1, h * .5, x, y - d / 2, z + h * .05)})`, A);
  K.ulang('apu_kisi', kotak(w * .7, .02, .03, 0, 0, 0, 0, [30, 0, 0]), deret(z - h * .15, z + h * .27, 5).map(v => [x, y - d / 2 + .025, v]), HITAM);
  K.add('apu_knalpot', pipa([[x + w * .36, y + d * .2, z + h * .45], [x + w * .36, y + d * .2, z + h * .8], [x + w * .36, y + d * .45, z + h * .9]], .032), BAJA_TUA);
  K.add('apu_tutup', `${kotak(w * .55, d * .5, .02, x - w * .1, y, z + h / 2 + .01, .006)} | add(${pipa([[x - w * .2, y - .06, z + h / 2 + .01], [x - w * .2, y - .06, z + h / 2 + .06], [x, y - .06, z + h / 2 + .06], [x, y - .06, z + h / 2 + .01]], .01)})`, B);
  if (sopir) {
    const sx = x + sopir * (w / 2 + .28);
    kursiTembak(K, 'sopir', sx, y + .12, z + h * .3, [x + sopir * w * .4, y + .1, z], { sandar: .3 });
    K.add('sopir_setir', `torus(.14,.014,segs=20,rings=6) | rot(40,0,0) | move${P(sx, y - .34, z + h * .3 + .34)} | add(${batang([sx, y - .34, z + h * .3 + .34], [sx - sopir * .1, y - .5, z], .016)}) | add(${batang([sx - sopir * .1, y - .5, z], [x + sopir * w * .3, y - .25, z], .016)})`, HITAM);
    K.duduk(sx, y + .12, z + h * .3 + .025, 0, 'sopir');
  }
}
/** kaki dasar bundar (firing platform) di bawah pasak */
const kakiDasar = (K, y, z, r, [A, B]) => { K.add('dasar', `${bubut([[0, 0], [r, 0], [r, .035], [r * .72, .07], [r * .34, .1], [r * .3, z], [0, z]], 34)} | move(0,${y},0)`, B); K.ulang('dasar_rusuk', prismaX([[r * .3, .06], [r * .92, .035], [r * .3, z * .75]], -.012, .012), lingkar(6, 1, () => [0, y, 0]), A, lingkar(6, 1, (_, __, t) => [0, 0, (t * 180) / Math.PI])); };

/* ---------- 152 mm D-20 ---------- laras 5,2 m + rem dua sekat, lebar 2,35, tinggi 1,93 m. Ciri: perisai tepi atas bergelombang dengan pelat geser tengah, roda besar, dongkrak bundar di bawah hidung, roda kecil di tiap ekor. */
aset('howitzer-meriam-50', { nama: 'Howitzer-meriam Soviet 1950-an', kelompok: KINI, acuan: '152 mm D-20', tahun: 1950, ukuran: [4.15, 8.03, 2.69], halus: 26 }, K => {
  const c = cat('hijauTimur2'), [A, B] = c, R = .57;
  duaRoda(K, { c, T: [.05, 1.24], dongak: 16, naik: [28, 18], arah: 29, as: [0, R, 1.65], py: 0, alas: [.33, .72, .8], bodi: [.74, .9, .19],
    laras: { kal: .152, depan: 3.7, belakang: 1.1, rb: .17, rm: .112, tebal: 1.1, rem: 'ganda', remSkala: 1, sungsang: 'baji', sw: .42, sh: .46, sp: .44, naik: .06, poros: .72, busur: .52, busurX: .17, jaga: .26,
      buaian: { w: .34, h: .22, z: -.18, dari: -.85, sampai: 1.4 }, tabung: [[-.1, .26, .07, -.7, 1.35], [.1, .26, .07, -.7, 1.35]], klem: [[.3, .2, .06, .38, .42], [1.25, .19, .06, .36, .4]] },
    pp: { garis: [[-.5, .8], [-.4, 1.04], [-.12, 1.32], [.16, 1.36], [.38, 1.2], [.64, .8]], jarak: .3, t: .045, lubang: [[-.1, 1.0, .09], [.24, 1.0, .1]] },
    ek: { x: .35, y: .42, z: .54, p: 3.1, sudut: 27, h0: .3, h1: .19, w: .19, zu: .18, rusuk: 5, roda: .17, sekop: { w: .6, h: .46, miring: 20 } },
    roda: (K, s, d) => rodaKaret(K, 'f' + d, s, s * 1.0, 0, R, .27, { cat: A }), engkolan: [[-1, .34, -.12], [-1, .62, -.32]], re: .14, bidikan: [-1, .05, .28] });
  perisai(K, 'r_menara_perisai_', [[0, .78], [.6, .78], [.9, .96], [.9, 1.4], [.78, 1.56], [.62, 1.5], [.46, 1.62], [.3, 1.56], [0, 1.56]], { y: -.42, miring: 22, celah: [.26, .76, 1.57], lubang: [[-.56, 1.36, .13, .09]], bahan: A, bahan2: B, baut: [[.82, 1.02], [.82, 1.36], [.36, .86], [.36, 1.46], [.64, 1.42]], rusuk: [[.7, .86, .7, 1.5]] });
  perisai(K, 'r_menara_perisai_geser_', [[0, 1.42], [.32, 1.42], [.32, 1.74], [0, 1.74]], { y: -.17, miring: 22, bahan: B, bahan2: A, baut: [[.27, 1.47], [.27, 1.69]] });
  dongkrak(K, 'dongkrak', 0, -.55, .6, { r: .055, piring: .3, bahan: A, roda: 0 });
  K.add('dongkrak_lengan', kotak(.26, .3, .16, 0, -.45, .54, .02), B);
  awak(K, .85, 1.0);
  perbekalan(K, .12, 3.4, 5, { r: .076, h: .7, n: 3, berdiri: 3, selongsong: .5 });
});

/* ---------- 130 mm M-46 ---------- laras 7,6 m dengan rem "lada", lebar 2,45, tinggi 2,55 (gerak), panjang 11,7 m. Ciri: laras luar biasa panjang & ramping, rem berlubang banyak, tabung pemulih panjang di atas-bawah, perisai kecil bersayap. */
aset('meriam-lapangan-54', { nama: 'Meriam jarak jauh Soviet 1954', kelompok: KINI, acuan: '130 mm M-46', tahun: 1954, ukuran: [4.47, 10.2, 3.21], halus: 26 }, K => {
  const c = cat('hijauTimur'), [A, B] = c, R = .6;
  duaRoda(K, { c, T: [.15, 1.32], dongak: 16, naik: [29, 18], arah: 25, as: [0, R, 1.75], py: 0, alas: [.36, .78, .86], bodi: [.8, 1.1, .2],
    laras: { kal: .13, depan: 5.6, belakang: 1.35, rb: .17, rm: .092, tebal: 1.5, rem: 'lada', remSkala: .85, remN: 7, sungsang: 'mendatar', sw: .42, sh: .4, sp: .46, naik: .06, poros: .76, busur: .56, busurX: .18, jaga: .26,
      buaian: { w: .36, h: .22, z: -.18, dari: -1.0, sampai: 2.0 }, tabung: [[0, .27, .085, -.8, 2.5]], klem: [[.35, .2, .08, .4, .46], [1.75, .18, .08, .36, .42]] },
    pp: { garis: [[-.5, .86], [-.4, 1.1], [-.04, 1.4], [.28, 1.44], [.5, 1.26], [.76, .86]], jarak: .32, t: .048, lubang: [[0, 1.08, .1], [.36, 1.06, .1]] },
    ek: { x: .38, y: .5, z: .6, p: 3.5, sudut: 25, h0: .34, h1: .22, w: .21, zu: .19, rusuk: 5, sekop: { w: .72, h: .52, miring: 20 } },
    roda: (K, s, d) => rodaKaret(K, 'f' + d, s, s * 1.06, 0, R, .3, { cat: A }), engkolan: [[-1, .4, -.14], [-1, .72, -.38]], re: .15, bidikan: [-1, .08, .28] });
  DUA.forEach(([s, d]) => K.add('r_menara_imbang' + d, `${batang([s * .47, .5, 1.0], [s * .47, -.35, 1.3], .075)} | add(${batang([s * .47, -.35, 1.3], [s * .42, -.8, 1.46], .036)})`, B));
  perisai(K, 'r_menara_perisai_', [[0, .86], [.55, .86], [.82, 1.04], [.82, 1.4], [.6, 1.62], [0, 1.62]], { y: -.38, miring: 24, celah: [.27, .84, 1.63], lubang: [[-.52, 1.42, .12, .08]], bahan: A, bahan2: B, baut: [[.74, 1.1], [.74, 1.36], [.36, .94], [.36, 1.54]], rusuk: [[.64, .94, .64, 1.52]] });
  awak(K, .9, 1.2);
  perbekalan(K, .12, 3.9, 5, { r: .065, h: .68, n: 4, berdiri: 3, selongsong: .6 });
});

/* ---------- 152 mm 2A65 ---------- laras 7,2 m + rem tiga sekat, lebar 2,5 m. Ciri: rem moncong tiga sekat ramping, roda kembar, perisai kecil melengkung, piring dasar, ekor dengan roda bantu, tabung penyeimbang di depan. */
aset('howitzer-meriam-86', { nama: 'Howitzer Soviet 1986 (152 mm)', kelompok: KINI, acuan: '2A65 Msta-B 152 mm', tahun: 1986, ukuran: [4.79, 9.86, 3.37], halus: 26 }, K => {
  const c = cat('hijauTimur2'), [A, B] = c, R = .54;
  duaRoda(K, { c, T: [.2, 1.3], dongak: 18, naik: [50, 20], arah: 27, as: [0, R, 1.8], py: 0, alas: [.36, .74, .84], bodi: [.82, 1.1, .22],
    laras: { kal: .152, depan: 5.1, belakang: 1.25, rb: .185, rm: .11, tebal: 1.6, rem: 'tiga', remSkala: 1, sungsang: 'baji', sw: .46, sh: .5, sp: .46, naik: .08, poros: .8, busur: .56, busurX: .19, jaga: .24, cincin: [[2.2, .17, .05]],
      buaian: { w: .4, h: .24, z: -.2, dari: -.95, sampai: 1.7 }, tabung: [[-.13, .28, .075, -.8, 1.6], [.13, .28, .075, -.8, 1.6]], klem: [[.35, .21, .06, .44, .5], [1.5, .2, .06, .42, .46]] },
    pp: { garis: [[-.52, .84], [-.42, 1.08], [-.02, 1.38], [.34, 1.42], [.56, 1.22], [.82, .84]], jarak: .34, t: .05, lubang: [[.0, 1.06, .1], [.4, 1.04, .11]] },
    ek: { x: .4, y: .5, z: .56, p: 3.5, sudut: 27, h0: .32, h1: .2, w: .2, zu: .2, rusuk: 5, peti: 1, roda: .22, sekop: { w: .78, h: .54, miring: 20 } },
    roda: (K, s, d) => [.88, 1.13].forEach((x, i) => rodaKaret(K, `f${d}${i}`, s, s * x, 0, R, .21, { cat: A, kembang: 14 })), engkolan: [[-1, .4, -.12], [-1, .7, -.34]], re: .15, bidikan: [-1, .1, .3] });
  perisai(K, 'r_menara_perisai_', [[0, .84], [.5, .84], [.78, 1.0], [.78, 1.46], [.66, 1.62], [0, 1.62]], { y: -.4, miring: 20, celah: [.3, .82, 1.63], lubang: [[-.54, 1.42, .14, .1]], bahan: A, bahan2: B, baut: [[.7, 1.06], [.7, 1.4], [.38, .92], [.38, 1.54], [.6, 1.54]], rusuk: [[.62, .92, .62, 1.56]] });
  DUA.forEach(([s, d]) => K.add('r_menara_imbang' + d, `${batang([s * .5, .5, .98], [s * .5, -.4, 1.24], .085)} | add(${batang([s * .5, -.4, 1.24], [s * .44, -.9, 1.4], .04)})`, B));
  kakiDasar(K, -.62, .42, .42, c);
  K.add('dasar_lengan', kotak(.34, .5, .2, 0, -.55, .5, .03), B);
  awak(K, .92, 1.15);
  perbekalan(K, .12, 3.9, 5, { r: .076, h: .86, n: 3, berdiri: 3, selongsong: .55 });
});

/* ---------- 105 mm M102 ---------- laras 3,38 m, lebar 1,96, tinggi 1,59, panjang 5,18 m. Ciri: ekor kotak aluminium melengkung seperti tulang garpu dengan roda gilas di ujungnya, piring dasar bundar di depan, sangat rendah, tanpa rem & tanpa perisai. */
aset('howitzer-lintas-udara-64', { nama: 'Howitzer ringan lintas udara 1964', kelompok: KINI, acuan: 'M102 105 mm', tahun: 1964, ukuran: [2.38, 4.93, 2.02], halus: 26 }, K => {
  const c = cat('hijauNato'), [A, B] = c, T = [.62, .82];
  const L = larasMeriam({ kal: .105, depan: 2.55, belakang: .72, rb: .115, rm: .076, tebal: .8, rem: null, sungsang: 'baji', sw: .32, sh: .34, sp: .32, naik: .1, poros: .74, catA: A, catB: B, jaga: .18,
    buaian: { w: .28, h: .2, z: -.1, dari: -.6, sampai: 1.75 }, klem: [[.25, .13, .08, .27, .2], [1.55, .12, .08, .24, .18]], tabung: [[0, -.26, .05, -.2, 1.3]] });
  pasangLaras(K, L, [0, ...T], 24, [51, 26], { induk: undefined });
  // ekor garpu: dua lengan melengkung menyatu di belakang; seluruh kereta berputar di atas piring depan
  DUA.forEach(([s, d]) => {
    const jalur = cr([[.2, -.55], [.36, -.1], [.45, .5], [.42, 1.2], [.28, 2.0], [.1, 2.75]], 5), n = jalur.length;
    const Z = i => { const u = i / (n - 1); return .42 + .28 * Math.sin(u * Math.PI) - .12 * u; }, H = i => .17 + .1 * Math.sin(Math.min(1, (i / (n - 1)) * 1.2) * Math.PI);
    K.add('lengan' + d, `loft([${jalur.map(([x, y], i) => `(${f(-y)},${pts2([[s * x - .06, Z(i) - H(i) / 2], [s * x + .06, Z(i) - H(i) / 2], [s * x + .06, Z(i) + H(i) / 2], [s * x - .06, Z(i) + H(i) / 2]])})`).reverse().join(',')}]) | rot(90,0,0)`, A);
    K.add('dudukan' + d, `${prismaX([[.42, .62], [.8, .62], [.72, .9], [.52, .9]], s * .4 - .04, s * .4 + .04)}`, B);
    K.add('bantalan' + d, bubutX([[0, 0], [.1, 0], [.1, .03], [.07, .06], [0, .06]], s, s * .44, ...T, 20), BESI);
    rodaKaret(K, 'f' + d, s, s * .84, .35, .38, .2, { cat: A, z: .46, kembang: 14 });
    K.add('as' + d, `${pipa([[s * .45, .35, .56], [s * .62, .35, .5], [s * .78, .35, .46]], .045)}`, B);
    K.add('imbang' + d, `${batang([s * .3, 1.25, .62], [s * .27, .45, .8], .05)} | add(${batang([s * .27, .45, .8], [s * .2, -.05, .94], .026)})`, B);
  });
  K.add('silang', `${kotak(.62, .14, .12, 0, -.5, .42, .02)} | add(${kotak(.86, .1, .1, 0, 1.25, .56, .015)}) | add(${kotak(.3, .4, .14, 0, 2.62, .32, .03)})`, B);
  K.add('dasar', `${bubut([[0, 0], [.62, 0], [.66, .02], [.62, .05], [.3, .1], [.16, .16], [.14, .4], [0, .4]], 40)} | move(0,-.5,0)`, B);
  K.ulang('dasar_pasak', `${silinder(.018, .34, 0, 0, .17, 'z', 8)} | add(${silinder(.034, .03, 0, 0, .33, 'z', 10)})`, lingkar(8, .56, (a, b) => [a, b - .5, .02]), BESI);
  K.add('gilas', `${bubutX([[0, -.26], [.13, -.26], [.17, -.2], [.17, .2], [.13, .26], [0, .26]], 1, 0, 2.86, .17, 26)}`, KARET);
  K.add('gilas_garpu', `${kotak(.03, .34, .1, -.3, 2.76, .2, .008)} | add(${kotak(.03, .34, .1, .3, 2.76, .2, .008)}) | add(${kotak(.63, .05, .1, 0, 2.6, .24, .008)}) | add(${silinder(.025, .66, 0, 2.86, .17, 'x', 10)})`, B);
  K.add('mata', `torus(.07,.022,segs=20,rings=8) | rot(0,0,0) | move(0,3.14,.32) | add(${kotak(.06, .32, .05, 0, 2.95, .36, .01)})`, BAJA);
  engkol(K, 'engkol0', -.62, .8, .86, .11, -1, .16); engkol(K, 'engkol1', .62, .85, .86, .11, 1, .16);
  K.add('braket', pipa([[-.42, .55, .86], [-.58, .55, .92], [-.58, .55, 1.04]], .02), B); bidik(K, 'bidik', -.58, .55, 1.02);
  K.berdiri(-.95, 1.15, 0, .2, 'juru bidik'); K.berdiri(.95, 1.35, 0, -.4, 'pengisi'); K.berdiri(-1.5, 2.2, 0, .4, 'komandan');
  perbekalan(K, 1.15, 2.4, -10, { r: .0525, h: .5, n: 3, berdiri: 0, selongsong: .37 });
});

/* ---------- 105 mm L118/M119 ---------- panjang tembak 6,32 m, lebar 1,78, tinggi 2,13 m. Ciri: ekor pipa busur tunggal lebar terbuka, rem dua sekat pada laras ramping, piring dasar bundar, roda di luar lengan. */
aset('howitzer-ringan-76', { nama: 'Howitzer ringan 105 mm modern', kelompok: KINI, acuan: 'L118 / M119A3 105 mm', tahun: 1976, ukuran: [2.92, 6.26, 2.24], halus: 26 }, K => {
  const c = cat('hijauKini'), [A, B] = c, T = [.18, .98];
  const L = larasMeriam({ kal: .105, depan: 3.0, belakang: .85, rb: .12, rm: .068, tebal: .8, rem: 'ganda', remSkala: 1.05, sungsang: 'baji', sw: .32, sh: .36, sp: .34, naik: .08, poros: .62, catA: A, catB: B, busur: .4, busurX: .16,
    buaian: { w: .26, h: .2, z: -.13, dari: -.7, sampai: 1.5 }, tabung: [[0, .2, .05, -.55, .9]], klem: [[.2, .14, .06, .28, .34], [1.3, .13, .02, .26, .3]] });
  pasangLaras(K, L, [0, ...T], 18, [52, 23]);
  K.part('menara', [0, 0, .55], 'y', -.09, .09);
  pipi(K, 'r_menara_', [[-.3, .6], [-.22, .82], [0, 1.04], [.26, 1.06], [.4, .9], [.46, .6]], .27, .038, T, { bahan: A, bahan2: B, lubang: [[.12, .8, .07]] });
  K.add('r_menara_lantai', `${kotak(.58, .7, .06, 0, .08, .62, .012)} | add(${silinder(.24, .1, 0, 0, .56, 'z', 28)})`, B);
  // ekor busur pipa
  const jalur = lengkung([[-.2, -.35, .5], [-.5, .1, .56], [-.62, .9, .52], [-.55, 1.8, .4], [-.3, 2.6, .24], [0, 2.75, .2], [.3, 2.6, .24], [.55, 1.8, .4], [.62, .9, .52], [.5, .1, .56], [.2, -.35, .5]], 4);
  K.add('ekor', pipa(jalur, .068), A);
  K.ulang('ekor_gelang', bubutY([[.05, -.03], [.085, -.03], [.085, .03], [.05, .03], [.05, -.03]], 0, 0, 0, 18), [[-.62, .9, .52], [.62, .9, .52], [-.55, 1.8, .4], [.55, 1.8, .4]], B, [[0, 0, 0], [0, 0, 0], [-10, 0, 9], [-10, 0, -9]]);
  K.add('silang', `${pipa([[-.62, .95, .52], [.62, .95, .52]], .045)} | add(${kotak(.5, .5, .14, 0, -.15, .46, .025)}) | add(${pipa([[-.5, .1, .54], [.5, .1, .54]], .05)})`, B);
  K.add('sekop', `${kotak(.62, .03, .36, 0, 2.86, .185, .01)} | add(${prismaX([[2.62, .2], [2.86, .02], [2.86, .34]], -.2, -.17)}) | add(${prismaX([[2.62, .2], [2.86, .02], [2.86, .34]], .17, .2)})`, B);
  K.add('mata', `torus(.075,.022,segs=20,rings=8) | move(0,3.06,.26) | add(${kotak(.06, .2, .05, 0, 2.93, .27, .01)})`, BAJA);
  K.ulang('pegangan', pipa([[0, -.14, 0], [.09, -.12, .02], [.09, .12, .02], [0, .14, 0]], .013), [[.56, 1.6, .44], [-.56, 1.6, .44]], BESI, [[-9, 0, 6], [9, 0, 174]]);
  DUA.forEach(([s, d]) => { rodaKaret(K, 'f' + d, s, s * .8, .12, .4, .19, { cat: A, kembang: 14, z: .4 }); K.add('as' + d, pipa([[s * .46, .1, .55], [s * .6, .12, .48], [s * .74, .12, .4]], .042), B); });
  K.add('dasar', `${bubut([[0, 0], [.55, 0], [.6, .025], [.55, .06], [.2, .12], [.13, .4], [0, .4]], 40)} | move(0,-.15,0)`, B);
  K.ulang('dasar_lubang', silinder(.06, .02, 0, 0, 0, 'z', 14), lingkar(8, .42, (a, b) => [a, b - .15, .078]), HITAM);
  engkol(K, 'r_menara_engkol0', -.46, .42, .92, .11, -1, .16); engkol(K, 'r_menara_engkol1', -.46, .3, .72, .09, -1, .16);
  K.add('r_menara_braket', pipa([[-.28, .2, 1.0], [-.46, .2, 1.06], [-.46, .2, 1.18]], .02), B); bidik(K, 'r_menara_bidik', -.46, .2, 1.16);
  K.berdiri(-.85, 1.0, 0, .2, 'juru bidik'); K.berdiri(.2, 1.65, 0, 0, 'pengisi'); K.berdiri(-1.5, 2.1, 0, .4, 'komandan');
  perbekalan(K, 1.2, 2.2, -10, { r: .0525, h: .5, n: 3, berdiri: 3, selongsong: .37 });
});

/* ---------- 155 mm M198 ---------- panjang tembak 11 m, lebar 2,8, laras 6,1 m. Ciri: menara atas menjulang dengan tabung penyeimbang berdiri miring, roda terangkat di samping, piring tembak bundar, ekor kotak lebar bersekop besar. */
aset('howitzer-berat-79', { nama: 'Howitzer Amerika 155 mm 1979', kelompok: KINI, acuan: 'M198 155 mm', tahun: 1979, ukuran: [4.93, 9.93, 3.43], halus: 26 }, K => {
  const c = cat('hijauNato'), [A, B] = c;
  duaRoda(K, { c, T: [.35, 1.34], dongak: 20, naik: [52, 22], arah: 22, as: [-.35, .72, 1.5], py: 0, alas: [.42, .78, .9], bodi: [.9, 1.6, .26],
    laras: { kal: .155, depan: 4.6, belakang: 1.2, rb: .18, rm: .108, tebal: 1.5, rem: 'ganda', remSkala: 1, sungsang: 'ulir', sw: .46, sh: .46, sp: .44, naik: .12, poros: .84, busur: .55, busurX: .2, cincin: [[1.95, .165, .05]],
      buaian: { w: .38, h: .2, z: -.12, dari: -.9, sampai: 1.9 }, tabung: [[-.22, .16, .07, -.75, 1.75], [.22, .16, .07, -.75, 1.75], [0, .33, .08, -.6, 1.85]], klem: [[.35, .22, .12, .58, .46], [1.65, .21, .12, .56, .42]] },
    pp: { garis: [[-.6, .9], [-.42, 1.1], [.05, 1.32], [.35, 1.5], [.55, 1.42], [.72, 1.1], [.8, .9]], jarak: .36, t: .05, rb: .1, lubang: [[.0, 1.08, .09], [.4, 1.12, .1]] },
    ek: { x: .5, y: .75, z: .55, p: 3.7, sudut: 23, h0: .34, h1: .2, w: .22, zu: .2, rusuk: 4, peti: 1, sekop: { w: 1.0, h: .62, miring: 24 } },
    roda: (K, s, d) => { rodaKaret(K, 'f' + d, s, s * 1.12, -.35, .53, .32, { cat: A, z: .72 }); K.add('ayun' + d, pipa([[s * .5, -.1, .6], [s * .75, -.2, .66], [s * .92, -.35, .72]], .07), B); },
    engkolan: [[-1, .3, -.1], [1, .3, -.1]], re: .15, bidikan: [-1, .05, .32] });
  DUA.forEach(([s, d]) => K.add('r_menara_imbang' + d, `${batang([s * .52, -.42, .95], [s * .52, -.3, 1.65], .085)} | add(${batang([s * .52, -.3, 1.6], [s * .44, -.18, 1.9], .042)}) | add(${kotak(.2, .22, .12, s * .46, -.42, .98, .02)})`, B));
  kakiDasar(K, -.3, .56, .62, c);
  awak(K, 1.0, 1.4);
  perbekalan(K, .1, 4.3, 5, { r: .0775, h: .82, n: 4, berdiri: 0, pelantak: 2.0 });
});

/* ---------- 155 mm FH-70 ---------- panjang tembak 9,8 m, lebar 2,2 m, laras L/39 6,02 m. Ciri: mesin bantu + kursi sopir di hidung sehingga bisa jalan sendiri, baki pengisi peluru di sungsang, roda utama besar di tengah, dua roda kecil di ekor. */
aset('howitzer-mesin-bantu-78', { nama: 'Howitzer bermesin bantu 1978', kelompok: KINI, acuan: 'FH-70 155 mm', tahun: 1978, ukuran: [4.97, 9.93, 3.26], halus: 26 }, K => {
  const c = cat('hijauNato'), [A, B] = c, R = .56;
  duaRoda(K, { c, T: [.5, 1.3], dongak: 18, naik: [50, 22], arah: 28, as: [-.2, R, 1.6], py: .25, alas: [.4, .78, .88], bodi: [.85, 1.7, .26],
    laras: { kal: .155, depan: 4.7, belakang: 1.15, rb: .18, rm: .11, tebal: 1.5, rem: 'ganda', remSkala: 1.05, sungsang: 'baji', sw: .5, sh: .52, sp: .46, naik: .1, poros: .84, busur: .55, busurX: .2, jaga: .22, cincin: [[2.1, .17, .06]],
      buaian: { w: .4, h: .3, z: -.16, dari: -.95, sampai: 1.55 }, tabung: [[-.12, .27, .07, -.7, 1.45], [.12, .27, .07, -.7, 1.45]], klem: [[.35, .21, .06, .44, .5], [1.35, .2, .06, .42, .48]] },
    pp: { garis: [[-.3, .88], [-.2, 1.1], [.28, 1.42], [.62, 1.42], [.8, 1.2], [.92, .88]], jarak: .35, t: .05, rb: .1, lubang: [[.3, 1.12, .1]] },
    ek: { x: .46, y: .95, z: .58, p: 3.5, sudut: 26, h0: .32, h1: .22, w: .24, zu: .22, rusuk: 4, peti: 0, roda: .27, sekop: { w: .95, h: .62, miring: 22 } },
    roda: (K, s, d) => rodaKaret(K, 'f' + d, s, s * .95, -.2, R, .32, { cat: A }), engkolan: [[-1, .32, -.1], [-1, .52, -.28]], re: .14, bidikan: [-1, .02, .3] });
  mesinBantu(K, 0, -1.05, .74, .95, .7, .5, c, { sopir: -1 });
  // baki pengisi setengah otomatis di kanan sungsang
  K.add('r_laras_baki', `${prismaY([[-.12, -.03], [-.09, -.09], [.09, -.09], [.12, -.03], [.09, -.06], [-.09, -.06]], 0, .95)} | rot(-18,0,0) | move(.42,1.55,1.04)`, A);
  K.add('r_laras_baki_lengan', `${batang([.4, 1.25, 1.04], [.42, 1.9, .86], .025)} | add(${batang([.24, 1.4, 1.08], [.42, 1.6, .96], .03)})`, B);
  DUA.forEach(([s, d]) => K.add('r_menara_imbang' + d, `${batang([s * .5, .8, 1.0], [s * .5, -.05, 1.26], .08)} | add(${batang([s * .5, -.05, 1.26], [s * .42, -.5, 1.42], .04)})`, B));
  awak(K, .95, 1.6);
  perbekalan(K, .1, 4.3, 5, { r: .0775, h: .82, n: 4, berdiri: 0, pelantak: 1.9 });
});

/* ---------- 155 mm TRF1 ---------- panjang tembak 10 m, laras L/40 6,2 m. Ciri: buaian kotak besar bersudut menutup pangkal laras, rem dua sekat lebar, mesin bantu di depan kiri, lengan pengisi hidraulik, ekor kotak lurus. */
aset('howitzer-prancis-89', { nama: 'Howitzer Prancis 155 mm', kelompok: KINI, acuan: 'TRF1 155 mm', tahun: 1989, ukuran: [5.04, 10.27, 3.08], halus: 24 }, K => {
  const c = cat(['#7b7c5e', '#63644b']), [A, B] = c, R = .56;
  duaRoda(K, { c, T: [.4, 1.28], dongak: 16, naik: [48, 20], arah: 30, as: [-.2, R, 1.65], py: .15, alas: [.42, .76, .88], bodi: [.95, 1.6, .28],
    laras: { kal: .155, depan: 4.75, belakang: 1.2, rb: .17, rm: .112, tebal: 1.2, rem: 'ganda', remSkala: 1.2, sungsang: 'mendatar', sw: .52, sh: .5, sp: .48, naik: .04, poros: .92, busur: .55, busurX: .24, jaga: .2,
      buaian: { w: .56, h: .5, z: 0, dari: -.7, sampai: 1.5 }, tabung: [[0, .33, .09, -.55, 1.35]], klem: [[1.62, .16, 0, .38, .36]] },
    pp: { garis: [[-.45, .88], [-.3, 1.1], [.16, 1.36], [.54, 1.42], [.72, 1.2], [.84, .88]], jarak: .4, t: .055, rb: .11, lubang: [[.12, 1.08, .1]] },
    ek: { x: .5, y: .85, z: .6, p: 3.6, sudut: 26, h0: .32, h1: .26, w: .26, w1: .22, zu: .24, rusuk: 3, roda: .24, sekop: { w: .85, h: .64, miring: 20 } },
    roda: (K, s, d) => rodaKaret(K, 'f' + d, s, s * 1.0, -.2, R, .34, { cat: A }), engkolan: [[-1, .3, -.12]], re: .14, bidikan: [-1, .05, .34] });
  mesinBantu(K, -.28, -.98, .8, .62, .72, .52, c);
  K.add('hidung', `${kotak(.5, .7, .24, .3, -.95, .66, .03)} | add(${silinder(.13, .6, .32, -.95, .9, 'y', 18)})`, B);
  // lengan pengisi hidraulik di kanan
  K.add('r_laras_pengisi', `${batang([.36, .7, 1.4], [.5, 1.5, 1.22], .05)} | add(${prismaY([[-.12, 0], [-.09, -.07], [.09, -.07], [.12, 0], [.09, -.035], [-.09, -.035]], 1.2, 2.05)} | rot(-10,0,0) | move(.5,0,1.3))`, B);
  K.add('r_menara_konsol', `${kotak(.24, .12, .3, -.64, .95, 1.2, .02)} | add(${pipa([[-.42, .8, 1.1], [-.6, .92, 1.1]], .025)})`, A);
  K.ulang('r_menara_konsol_tombol', silinder(.014, .02, 0, 0, 0, 'y', 8), [[-.7, 1.015, 1.27], [-.64, 1.015, 1.27], [-.58, 1.015, 1.27], [-.7, 1.015, 1.2], [-.58, 1.015, 1.2]], CAT('#b03a24'));
  awak(K, 1.0, 1.6);
  perbekalan(K, .1, 4.3, 5, { r: .0775, h: .82, n: 4, berdiri: 0, pelantak: 1.9 });
});

/* ---------- 155 mm G5 ---------- laras L/45 6,98 m, panjang tembak 11 m, lebar 2,5 m. Ciri: rem moncong bercelah tunggal besar, empat roda utama berderet (dua gandar goyang), mesin bantu di hidung, piring tembak bundar, dua roda bantu di ekor. */
aset('howitzer-jarak-jauh-83', { nama: 'Howitzer jarak jauh Afrika Selatan', kelompok: KINI, acuan: 'G5 155 mm', tahun: 1983, ukuran: [5.29, 10.92, 3.84], halus: 26 }, K => {
  const c = cat('pasir'), [A, B] = c, R = .48;
  duaRoda(K, { c, T: [.45, 1.36], dongak: 20, naik: [52, 23], arah: 32, as: [-.35, .72, 1.4], py: .1, alas: [.42, .84, .94], bodi: [.95, 1.9, .28],
    laras: { kal: .155, depan: 5.6, belakang: 1.25, rb: .185, rm: .112, tebal: 1.9, rem: 'tunggal', remSkala: 1.2, sungsang: 'ulir', sw: .48, sh: .48, sp: .46, naik: .1, poros: .86, busur: .58, busurX: .2, cincin: [[2.6, .175, .06]],
      buaian: { w: .4, h: .24, z: -.18, dari: -1.0, sampai: 2.0 }, tabung: [[-.13, .28, .075, -.8, 1.9], [.13, .28, .075, -.8, 1.9]], klem: [[.35, .22, .08, .46, .5], [1.75, .2, .08, .42, .46]] },
    pp: { garis: [[-.45, .94], [-.3, 1.18], [.2, 1.46], [.58, 1.48], [.78, 1.26], [.9, .94]], jarak: .36, t: .05, rb: .1, lubang: [[.18, 1.16, .1], [.54, 1.16, .1]] },
    ek: { x: .5, y: .95, z: .62, p: 3.7, sudut: 27, h0: .34, h1: .22, w: .24, zu: .22, rusuk: 4, roda: .3, peti: 1, sekop: { w: .9, h: .62, miring: 20 } },
    roda: (K, s, d) => { [-.88, .12].forEach((y, i) => rodaKaret(K, `f${d}${i}`, s, s * 1.08, y, R, .32, { cat: A, kembang: 14 })); K.add('goyang' + d, `${prismaX([[-.95, .4], [-.95, .54], [-.5, .76], [-.26, .76], [.19, .54], [.19, .4], [-.2, .58], [-.56, .58]], s * .8 - .05, s * .8 + .05)}`, B); },
    engkolan: [[-1, .32, -.12], [1, .32, -.12]], re: .15, bidikan: [-1, .05, .32] });
  mesinBantu(K, 0, -1.55, .8, .85, .62, .46, c, { sopir: -1 });
  kakiDasar(K, -.38, .6, .5, c);
  awak(K, 1.05, 1.6);
  perbekalan(K, .1, 4.4, 5, { r: .0775, h: .9, n: 4, berdiri: 0, pelantak: 2.0 });
});

/* ---------- 155 mm FH-2000 ---------- laras L/52 8,06 m, panjang tembak 11 m. Ciri: laras sangat panjang rem dua sekat, mesin bantu rapi berkap di hidung, roda besar, pelantak peluru otomatis di sungsang, cat hijau tua dua warna. */
aset('howitzer-singapura-93', { nama: 'Howitzer 52 kaliber Asia Tenggara', kelompok: KINI, acuan: 'FH-2000 155 mm', tahun: 1993, ukuran: [5.24, 11.85, 3.92], halus: 26 }, K => {
  const c = cat('hijauKini'), [A, B] = c, R = .62;
  duaRoda(K, { c, T: [.6, 1.38], dongak: 18, naik: [52, 21], arah: 30, as: [-.15, R, 1.75], py: .3, alas: [.42, .86, .96], bodi: [.95, 1.7, .28],
    laras: { kal: .155, depan: 6.5, belakang: 1.3, rb: .195, rm: .112, tebal: 2.1, rem: 'ganda', remSkala: 1.1, sungsang: 'baji', sw: .52, sh: .54, sp: .48, naik: .1, poros: .88, busur: .58, busurX: .2, jaga: .24, cincin: [[2.3, .185, .05], [3.4, .165, .04]],
      buaian: { w: .42, h: .26, z: -.18, dari: -1.0, sampai: 1.95 }, tabung: [[-.14, .29, .08, -.8, 1.85], [.14, .29, .08, -.8, 1.85]], klem: [[.35, .23, .08, .5, .54], [1.75, .21, .08, .46, .5]] },
    pp: { garis: [[-.3, .96], [-.15, 1.2], [.35, 1.5], [.74, 1.5], [.92, 1.28], [1.04, .96]], jarak: .37, t: .05, rb: .1, lubang: [[.35, 1.18, .1], [.7, 1.18, .09]] },
    ek: { x: .5, y: 1.1, z: .64, p: 3.6, sudut: 27, h0: .34, h1: .24, w: .26, zu: .24, rusuk: 4, roda: .3, peti: 1, sekop: { w: .95, h: .64, miring: 20 } },
    roda: (K, s, d) => { rodaKaret(K, 'f' + d, s, s * 1.08, -.15, R, .38, { cat: A }); K.add('spatbor' + d, prismaX(pita(cr([[.42, 1.1], [.15, 1.32], [-.2, 1.36], [-.6, 1.18]], 4), .016), s * 1.08 - .2, s * 1.08 + .2), A); K.add('spatbor_kaki' + d, pipa([[s * .45, -.1, .78], [s * .85, -.1, 1.1], [s * .95, -.1, 1.33]], .022), B); },
    engkolan: [[-1, .34, -.12], [-1, .56, -.3]], re: .15, bidikan: [-1, .05, .34] });
  mesinBantu(K, 0, -1.12, .84, 1.15, .62, .56, c, { sopir: -1 });
  K.add('r_laras_pelantak', `${silinder(.05, .9, .34, 1.95, 1.42, 'y', 14)} | add(${prismaY([[.18, 1.04], [.22, .98], [.42, .98], [.46, 1.04], [.42, 1.01], [.22, 1.01]], 1.5, 2.4)}) | add(${kotak(.06, .06, .42, .34, 1.7, 1.22, .01)})`, B);
  awak(K, 1.05, 1.9);
  perbekalan(K, .1, 4.5, 5, { r: .0775, h: .9, n: 4, berdiri: 0, pelantak: 2.0 });
});

/* ---------- 155 mm KH-179 ---------- laras L/39 di kereta gaya M114, panjang 10,4 m, lebar 2,44 m. Ciri: kereta tua (perisai kecil dua lembar, kaki tembak ulir) dengan laras baru panjang ber-rem dua sekat. */
aset('howitzer-korea-83', { nama: 'Howitzer Korea 155 mm', kelompok: KINI, acuan: 'KH-179 155 mm', tahun: 1983, ukuran: [4.07, 9.76, 3.16], halus: 26 }, K => {
  const c = cat(['#6d7355', '#575c43']);
  howitzer155(K, c, { depan: 4.75, rem: 'ganda', remSkala: 1.05, R: .58, dongak: 17 });
  perbekalan(K, .1, 3.5, 5, { r: .0775, h: .82, n: 4, berdiri: 0, pelantak: 1.8 });
});

/* ---------- 105 mm LG1 ---------- laras L/30 3,15 m, berat cuma 1,5 ton, dipakai Marinir Indonesia. Ciri: siluet rendah minimalis, roda menjadi sandaran tembak, rem dua sekat, ekor belah ramping dengan sekop bundar. */
aset('howitzer-marinir-90', { nama: 'Howitzer ringan marinir 105 mm', kelompok: KINI, acuan: 'LG1 Mk II 105 mm', tahun: 1990, ukuran: [3.37, 5.63, 2.06], halus: 26 }, K => {
  const c = cat('hijauNato'), [A, B] = c, R = .42;
  duaRoda(K, { c, T: [.15, .88], dongak: 20, naik: [50, 22], arah: 18, as: [-.1, R, 1.35], py: 0, alas: [.25, .54, .62], bodi: [.56, .8, .14],
    laras: { kal: .105, depan: 2.45, belakang: .72, rb: .118, rm: .07, tebal: .6, rem: 'ganda', remSkala: 1.1, sungsang: 'baji', sw: .32, sh: .34, sp: .32, naik: .06, poros: .56, busur: .38, busurX: .15,
      buaian: { w: .26, h: .16, z: -.13, dari: -.6, sampai: 1.2 }, tabung: [[-.13, .1, .042, -.5, 1.1], [.13, .1, .042, -.5, 1.1]], klem: [[.2, .14, .03, .34, .3], [1.0, .13, .03, .33, .28]] },
    pp: { garis: [[-.3, .6], [-.2, .76], [.06, .94], [.24, .97], [.36, .84], [.46, .6]], jarak: .24, t: .034 },
    ek: { x: .28, y: .3, z: .42, p: 2.5, sudut: 27, h0: .17, h1: .12, w: .13, zu: .14, rusuk: 3, sekop: { w: .5, h: .36, miring: 24 } },
    roda: (K, s, d) => rodaKaret(K, 'f' + d, s, s * .85, -.1, R, .22, { cat: B, kembang: 14 }), engkolan: [[-1, .22, -.06], [1, .22, -.06]], re: .1, bidikan: [-1, .02, .18] });
  DUA.forEach(([s, d]) => K.add('r_menara_imbang' + d, `${batang([s * .33, .4, .7], [s * .33, -.12, .86], .045)} | add(${batang([s * .33, -.12, .86], [s * .28, -.45, .96], .024)})`, B));
  awak(K, .75, 1.0);
  perbekalan(K, .12, 2.6, 5, { r: .0525, h: .5, n: 3, berdiri: 3, selongsong: .37 });
});

/* =====================================================================================================
   KELUARGA 2: MERIAM PASAK TENGAH (berputar 360°)
   ===================================================================================================== */
/* ---------- 122 mm D-30 ---------- laras 4,66 m, tiga ekor 120°, roda terangkat. Ciri: rumah pemulih di ATAS laras, rem moncong bercelah + mata tarik di bawah moncong, tiga kaki menyebar, roda menggantung di samping. */
aset('howitzer-tiga-kaki-60', { nama: 'Howitzer tiga kaki 1960', kelompok: KINI, acuan: '2A18 (D-30) 122 mm', tahun: 1960, ukuran: [3.84, 6.2, 2.08], halus: 26 }, K => {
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
aset('howitzer-ringan-05', { nama: 'Howitzer ringan titanium 2005', kelompok: KINI, acuan: 'M777A2 155 mm', tahun: 2005, ukuran: [3.58, 9.11, 2.76], halus: 24 }, K => {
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

/* =====================================================================================================
   KELUARGA 3: MERIAM ANTIUDARA
   ===================================================================================================== */
/**
 * Kereta silang empat roda: balok memanjang + dua kaki samping + dongkrak; meja putar di (0,0,z).
 * dp/bl = panjang balok ke depan/belakang; samping = panjang kaki kiri-kanan; roda = {R,w,x}; r = jari meja
 */
function keretaSilang(K, [A, B], { dp, bl, z = .55, w = .34, h = .22, samping, r = .5, roda, tarik = 1 }) {
  K.add('balok', `loft([${[[-bl, w * .6, h * .7], [-r, w, h], [r, w, h], [dp, w * .6, h * .7]].map(([a, ww, hh]) => `(${f(a)},${pts2(rrect(ww / 2, hh / 2, .03, .03, 2).map(([x, q]) => [x, q + z - .12]))})`).join(',')}]) | rot(90,0,0)`, A);
  K.ulang('balok_rusuk', kotak(w * .92, .05, h + .02, 0, 0, z - .12, .01), [-bl * .55, dp * .55, -bl * .8, dp * .8].map(y => [0, -y, 0]), B);
  K.add('meja', `${bubut([[0, z - .16], [r, z - .16], [r * 1.05, z - .1], [r * 1.05, z - .02], [r * .95, z], [0, z]], 38)}`, B);
  K.ulang('meja_baut', silinder(.018, .02, 0, 0, z, 'z', 6), lingkar(12, r * .97, (a, b) => [a, b, 0]), BESI);
  DUA.forEach(([s, d]) => {
    K.add('kaki' + d, `loft([(${f(r * .7)},${pts2(rrect(.13, h * .45, .02, .02, 2).map(([x, q]) => [x, q + z - .12]))}),(${f(samping)},${pts2(rrect(.08, h * .28, .02, .02, 2).map(([x, q]) => [x, q + z - .18]))})]) | rot(90,0,0) | rot(0,0,${s > 0 ? 90 : -90})`, A);
    K.add('engsel' + d, silinder(.05, h * 1.3, s * r * .98, 0, z - .12, 'z', 14), BESI);
    dongkrak(K, 'dongkrak' + d, s * samping, 0, z - .08, { r: .034, piring: .16, bahan: B });
  });
  dongkrak(K, 'dongkrak_d', 0, -dp + .05, z - .02, { r: .036, piring: .16, bahan: B }); dongkrak(K, 'dongkrak_b', 0, bl - .05, z - .02, { r: .036, piring: .16, bahan: B });
  if (roda) [[-dp * .82, 'f'], [bl * .82, 'r']].forEach(([y, q]) => {
    K.add('as_' + q, `${silinder(.045, roda.x * 2, 0, y, roda.R, 'x', 14)} | add(${kotak(.5, .16, .14, 0, y, (roda.R + z - .12) / 2 + .02, .02)}) | add(${kotak(roda.x * 1.3, .09, .09, 0, y, roda.R, .015)})`, B);
    DUA.forEach(([s, d]) => rodaKaret(K, q + d, s, s * roda.x, y, roda.R, roda.w, { cat: A, kembang: 14 }));
  });
  if (tarik) K.add('batang_tarik', `${pipa([[-.16, -dp, z - .14], [0, -dp - .75, z - .2]], .032)} | add(${pipa([[.16, -dp, z - .14], [0, -dp - .75, z - .2]], .032)}) | add(torus(.07,.022,segs=18,rings=8) | move(0,${f(-dp - .84)},${f(z - .2)}))`, B);
}
/** bidikan cincin antiudara */
const cincinBidik = (K, n, x, y, z, r = .1) => K.add(n, `torus(${f(r)},0.007,segs=22,rings=5) | rot(90,0,0) | move${P(x, y, z)} | add(torus(${f(r * .5)},0.005,segs=16,rings=5) | rot(90,0,0) | move${P(x, y, z)}) | add(${kotak(r * 2, .006, .008, x, y, z)}) | add(${kotak(.008, .006, r * 2, x, y, z)}) | add(${silinder(.009, .1, x, y, z - r - .045, 'z', 6)})`, SENJATA);

/* ---------- 8,8 cm Flak 36 ---------- laras 4,93 m, kaki silang, berat 5 ton. Ciri: laras panjang bertingkat di atas tiang tinggi, tabung pemulih atas laras & rem bawah, dua tabung penyeimbang miring, perisai besar miring berlekuk, kaki samping lipat. */
aset('meriam-antiudara-88', { nama: 'Meriam antiudara 88 mm', kelompok: UDARA, acuan: '8,8 cm Flak 36', tahun: 1936, ukuran: [3.82, 6.11, 3.06], halus: 26 }, K => {
  const c = cat('kuningTua'), [A, B] = c, T = [.12, 1.72];
  const L = larasMeriam({ kal: .088, depan: 3.75, belakang: 1.15, rb: .135, rm: .068, catA: A, catB: B, rem: 'bibir', remSkala: 1.1, ruas: [[.135, -.8], [.135, .55], [.115, .6], [.112, 1.6], [.09, 1.66], [.086, 2.6], [.074, 2.66], [.066, 3.75]],
    sungsang: 'mendatar', sw: .36, sh: .34, sp: .42, poros: .74, busur: .52, busurX: .2, jaga: .26, naik: .06,
    buaian: { w: .3, h: .2, z: -.17, dari: -.85, sampai: 1.5 }, tabung: [[0, .22, .07, -.7, 1.45]], klem: [[.35, .15, .05, .32, .42], [1.4, .14, .05, .3, .38]] });
  L.add('baki', `${prismaY([[-.32, .02], [-.3, -.05], [-.16, -.05], [-.14, .02], [-.18, -.02], [-.28, -.02]], .5, 1.25)}`, B);
  pasangLaras(K, L, [0, ...T], 18, [62, 20]);
  K.part('menara', [0, 0, .68], 'y', -3.14, 3.14);
  // tiang bawah + kereta putar
  K.add('tiang', `loft([(.5,${pts2(rrect(.42, .5, .12, .12, 4))}),(.72,${pts2(rrect(.36, .4, .12, .12, 4))}),(1.02,${pts2(rrect(.26, .28, .12, .12, 4))})])`, A);
  K.add('tiang_cincin', bubut([[0, 1.0], [.34, 1.0], [.36, 1.04], [.34, 1.08], [0, 1.08]], 32), B);
  K.D.poros.menara = [0, 1.08, 0];
  pipi(K, 'r_menara_', [[-.42, 1.1], [-.38, 1.3], [-.06, 1.86], [.24, 1.88], [.42, 1.6], [.5, 1.1]], .29, .05, T, { bahan: A, bahan2: B, lubang: [[-.08, 1.42, .1], [.22, 1.42, .09]], rb: .1 });
  K.add('r_menara_lantai', kotak(.62, .92, .08, 0, .04, 1.13, .015), B);
  DUA.forEach(([s, d]) => K.add('r_menara_imbang' + d, `${batang([s * .16, -.42, 1.18], [s * .16, -.98, 1.62], .075)} | add(${batang([s * .16, -.98, 1.62], [s * .14, -1.28, 1.86], .035)})`, B));
  // perisai besar miring berlekuk
  perisai(K, 'r_menara_perisai_', [[0, 1.02], [.62, 1.02], [.92, 1.3], [.92, 1.86], [.7, 2.2], [.34, 2.32], [0, 2.32]], { y: -.62, miring: 22, celah: [.3, 1.14, 2.33], lubang: [[.55, 1.9, .16, .12]], bahan: A, bahan2: B, baut: [[.84, 1.36], [.84, 1.8], [.4, 1.12], [.4, 2.22], [.64, 2.14]], rusuk: [[.74, 1.2, .74, 2.1]] });
  // juru arah & juru dongak di sisi kanan, juru sumbu di kiri
  [[.62, .28, .16], [.62, 1.0, .0]].forEach(([x, y, q], i) => { kursiTembak(K, 'r_menara_kursi' + i, x + .1, y + .06, 1.02, [.3, y - .1, 1.14], { sandar: .28 }); engkol(K, 'r_menara_roda' + i, .5, y - .34, 1.5 - i * .06, .14, 1, .2); K.duduk(x + .1, y + .08, 1.045, 0, i ? 'juru arah' : 'juru dongak'); });
  K.add('r_menara_lengan_kursi', `${pipa([[.34, .3, 1.16], [.5, .75, 1.12], [.62, .95, 1.0]], .03)} | add(${batang([.32, .66, 1.44], [.46, .66, 1.44], .02)}) | add(${batang([.32, .3, 1.2], [.32, .7, 1.46], .025)})`, B);
  K.add('r_menara_penyetel', `${kotak(.34, .3, .36, -.52, .5, 1.4, .03)} | add(${silinder(.06, .1, -.58, .5, 1.63, 'z', 14)}) | add(${silinder(.06, .1, -.44, .5, 1.63, 'z', 14)}) | add(${batang([-.3, .35, 1.2], [-.5, .5, 1.28], .03)})`, A);
  keretaSilang(K, c, { dp: 2.4, bl: 2.4, z: .52, w: .5, h: .28, samping: 1.75, r: .5, tarik: 0 });
  K.ulang('pasak', `${silinder(.025, .6, 0, 0, .3, 'z', 10)} | add(${silinder(.045, .05, 0, 0, .58, 'z', 12)})`, [[-1.45, .16, 0], [1.45, .16, 0], [-1.45, -.16, 0], [1.45, -.16, 0]], BESI);
  K.berdiri(-.95, 1.5, 0, .5, 'pengisi'); K.berdiri(-1.5, .6, 0, .9, 'juru sumbu'); K.berdiri(1.6, 1.9, 0, -.4, 'komandan');
  perbekalan(K, -.85, 1.95, 20, { r: .044, h: .78, n: 4, berdiri: 0, selongsong: .57 });
});

/* ---------- Bofors 40 mm L/60 ---------- laras 2,25 m, panjang 6,5 m, lebar 1,83 m. Ciri: pegas pemulih besar melilit pangkal laras, corong peredam kilat, dua kursi penembak kiri-kanan dengan bidikan cincin, klip empat peluru masuk dari atas, kereta empat roda. */
aset('meriam-antiudara-40', { nama: 'Meriam antiudara 40 mm', kelompok: UDARA, acuan: 'Bofors 40 mm L/60 (M1)', tahun: 1934, ukuran: [3.32, 4.84, 2.53], halus: 26 }, K => {
  const c = cat('zaitun'), [A, B] = c, T = [.05, 1.28];
  keretaSilang(K, c, { dp: 1.85, bl: 1.85, z: .62, w: .32, h: .2, samping: 1.25, r: .42, roda: { R: .4, w: .2, x: .74 } });
  K.part('menara', [0, 0, .62], 'y', -3.14, 3.14);
  K.add('r_menara_piring', `${bubut([[0, .625], [.5, .625], [.5, .68], [0, .68]], 34)} | add(${kotak(1.5, .55, .05, 0, .55, .655, .01)})`, B);
  pipi(K, 'r_menara_', [[-.28, .68], [-.2, 1.0], [-.08, 1.38], [.12, 1.38], [.28, 1.1], [.4, .68]], .24, .04, T, { bahan: A, bahan2: B, lubang: [[.05, .95, .09]] });
  const L = larasMeriam({ kal: .04, depan: 1.95, belakang: .2, rb: .055, rm: .036, tebal: .7, rem: 'corong', remSkala: 1.05, sungsang: null, poros: .56, catA: A, catB: B, buaian: { w: .2, h: .14, z: -.12, dari: -.4, sampai: .42 } });
  L.add('rumah', `${kotak(.27, .82, .34, 0, .28, .02, .03)} | add(${kotak(.18, .3, .16, 0, .78, -.04, .02)})`, B);
  L.add('pegas_alas', bubutY([[.05, .42], [.085, .42], [.085, .5], [.07, .52], [.07, 1.08], [.085, 1.1], [.085, 1.16], [.05, 1.16]], 0, 0, 0, 22), A);
  L.ulang('pegas', 'torus(.083,.011,segs=22,rings=6) | rot(82,0,0)', deret(.55, 1.05, 11).map(d => [0, -d, 0]), BAJA_TUA);
  L.add('wadah', `${kotak(.2, .3, .34, 0, .26, .34, .015)} | cut(${kotak(.15, .24, .4, 0, .26, .42)})`, A);
  granatTitik(L, 'klip', deret(-.09, .09, 4).map(v => [0, .26 + v, .48]).map(([x, y, z]) => [x, y + .18, z]), .019, .34, CAT('#6b6f47'), deret(0, 1, 4).map(() => [90, 0, 0]));
  L.add('talang', `${prismaY([[-.1, -.24], [.1, -.24], [.1, -.2], [-.1, -.2]], .55, 1.0)} | rot(18,0,0)`, B);
  pasangLaras(K, L, [0, ...T], 32, [55, 34]);
  // dua penembak duduk
  DUA.forEach(([s, d]) => {
    kursiTembak(K, 'r_menara_kursi' + d, s * .62, .42, 1.0, [s * .3, .35, .72], { sandar: .26 });
    engkol(K, 'r_menara_roda' + d, s * .4, -.02, 1.24, .13, s, .16);
    cincinBidik(K, 'r_menara_cincin' + d, s * .58, -.38, 1.74, .11);
    K.add('r_menara_cincin_tiang' + d, pipa([[s * .27, -.05, 1.34], [s * .46, -.3, 1.5], [s * .58, -.38, 1.58]], .014), SENJATA);
    K.add('r_menara_pijak' + d, `${kotak(.26, .2, .025, s * .62, -.12, .72, .006)} | add(${batang([s * .3, .2, .68], [s * .62, -.12, .71], .018)})`, B);
    K.duduk(s * .62, .44, 1.025, 0, s < 0 ? 'juru arah' : 'juru dongak');
  });
  K.add('r_menara_pagar', pipa(lengkung([[-.72, .45, .7], [-.72, .85, 1.25], [-.4, 1.0, 1.3], [.4, 1.0, 1.3], [.72, .85, 1.25], [.72, .45, .7]], 3), .018), B);
  K.berdiri(0, .72, .68, 0, 'pengisi');
  perbekalan(K, 1.25, 1.5, -20, { r: .021, h: .42, n: 6, berdiri: 6, selongsong: .31 });
});

/* ---------- 2 cm Flakvierling 38 ---------- lebar 2,4, tinggi 2,1 m. Ciri: empat laras ramping dua-dua di kiri-kanan, magasin kotak menonjol ke samping, perisai segi, alas segitiga berdongkrak tiga. */
aset('meriam-antiudara-empat-38', { nama: 'Meriam antiudara empat laras', kelompok: UDARA, acuan: '2 cm Flakvierling 38', tahun: 1940, ukuran: [2.66, 2.86, 1.87], halus: 26 }, K => {
  const c = cat('abuLapangan'), [A, B] = c, T = [.05, 1.12];
  const g = lingkar(3, 1.25, (a, b) => [a, b], -Math.PI / 2);
  K.add('alas', `${prismaZ(cr(g.flatMap(([x, y], i) => { const [p, q] = g[(i + 1) % 3]; return [[x * .96, y * .96], [(x + p) * .36, (y + q) * .36]]; }), 3, true), .26, .4)} | cut(${silinder(.34, 1, 0, 0, .3, 'z', 26)}) | bevel(sharp,0.015)`, A);
  K.add('alas_cincin', bubut([[.34, .36], [.62, .36], [.62, .46], [.34, .46], [.34, .36]], 34), B);
  g.forEach(([x, y], i) => dongkrak(K, 'dongkrak' + i, x * .95, y * .95, .42, { r: .034, piring: .17, bahan: B }));
  K.part('menara', [0, 0, .46], 'y', -3.14, 3.14);
  K.add('r_menara_meja', `${bubut([[0, .465], [.6, .465], [.6, .54], [0, .54]], 34)} | add(${kotak(.7, .8, .05, 0, .55, .515, .01)})`, B);
  pipi(K, 'r_menara_', [[-.25, .54], [-.2, .85], [-.06, 1.22], [.14, 1.22], [.26, .95], [.34, .54]], .22, .04, T, { bahan: A, bahan2: B, lubang: [[.04, .82, .08]] });
  const L = new Sub();
  L.add('poros', `${silinder(.055, 1.3, 0, 0, 0, 'x', 18)} | add(${silinder(.08, .4, 0, 0, 0, 'x', 18)})`, BAJA);
  DUA.forEach(([s, d]) => {
    L.add('rangka' + d, `${kotak(.07, .5, .56, s * .4, .02, 0, .02)}`, A);
    [-1, 1].forEach((t, i) => {
      const S2 = new Sub();
      S2.add('badan', `${kotak(.1, .78, .13, 0, .2, 0, .015)} | add(${silinder(.04, .16, 0, .66, 0, 'y', 14)}) | add(${kotak(.07, .5, .06, 0, -.35, -.05, .01)})`, SENJATA);
      S2.add('laras', bubutY([[0, .18], [.032, .18], [.032, .3], [.021, .34], [.018, 1.25], [.034, 1.3], [.036, 1.44], [.012, 1.44], [.012, 1.3], [0, 1.3]], 0, 0, 0, 14), SENJATA);
      S2.ulang('laras_cincin', bubutY([[.02, -.012], [.03, -.01], [.03, .01], [.02, .012], [.02, -.012]], 0, 0, 0, 12), deret(.45, 1.1, 4).map(q => [0, -q, 0]), SENJATA);
      S2.add('magasin', `${kotak(.34, .13, .055, s * .2, .08, .01, .008)} | rot(0,${s * 6},0)`, CAT('#4d5250'));
      S2.add('magasin_kait', kotak(.03, .15, .08, s * .06, .08, .01, .006), BAJA);
      L.tempel(S2, `m${d}${i}_`, [s * .52, 0, t * .19], [0, 0, 0]);
    });
    L.add('talang' + d, `${prismaX([[.1, -.3], [.5, -.36], [.5, -.4], [.1, -.34]], s * .52 - .09, s * .52 + .09)}`, B);
  });
  pasangLaras(K, L, [0, ...T], 22, [68, 28]);
  perisai(K, 'r_menara_perisai_', [[0, .62], [.72, .62], [.95, .8], [.95, 1.36], [.78, 1.62], [.34, 1.74], [0, 1.74]], { y: -.34, miring: 14, celah: [.1, 1.1, 1.75], lubang: DUA.map(([s]) => [s * .52, 1.22, .24, .66]), bahan: A, bahan2: B, baut: [[.87, .86], [.87, 1.3], [.26, .7], [.26, 1.66], [.72, 1.56]], rusuk: [[.76, .72, .76, 1.56]] });
  kursiTembak(K, 'r_menara_kursi', 0, .72, .82, [0, .45, .54], { sandar: .3 }); K.duduk(0, .74, .845, 0, 'penembak');
  engkol(K, 'r_menara_roda0', -.32, .34, 1.02, .12, -1, .12); engkol(K, 'r_menara_roda1', .32, .34, .96, .12, 1, .12);
  K.ulang('r_menara_pedal', `${kotak(.1, .2, .02, 0, 0, 0, .005, [24, 0, 0])} | add(${silinder(.012, .09, 0, .06, -.045, 'z', 8)})`, [[-.16, .24, .63], [.16, .24, .63]], BESI);
  K.add('r_menara_bidik_tiang', pipa([[-.2, .05, 1.2], [-.2, .15, 1.42], [0, .15, 1.48]], .016), SENJATA); cincinBidik(K, 'r_menara_bidik', 0, .15, 1.62, .1);
  K.berdiri(-1.05, .45, 0, 1.2, 'pengisi'); K.berdiri(1.05, .45, 0, -1.2, 'pengisi');
  K.taruh('r_awak_peti', [1.2, 1.25, 0], 30, l => { l.add('badan', kotak(.42, .3, .24, 0, 0, .14, .012), CAT('#5b5f49')); l.add('tutup', `${kotak(.43, .31, .03, 0, 0, .27, .006)} | add(${pipa([[-.1, 0, .28], [-.1, 0, .33], [.1, 0, .33], [.1, 0, .28]], .01)})`, B); });
});

/* ---------- Oerlikon 20 mm ---------- laras 1,4 m, tiang kerucut dek kapal. Ciri: tiang kerucut, magasin drum di atas, sandaran bahu lengkung + sabuk, perisai dua daun menyudut, pegas melilit pangkal laras. */
aset('meriam-otomatis-dek-39', { nama: 'Meriam otomatis dek kapal 20 mm', kelompok: UDARA, acuan: 'Oerlikon 20 mm Mk 4', tahun: 1939, ukuran: [1.59, 2.45, 2.15], halus: 28 }, K => {
  const c = cat('abuBiru'), [A, B] = c, T = [0, 1.4];
  K.add('tiang', `${bubut([[0, 0], [.46, 0], [.46, .035], [.3, .08], [.24, .3], [.16, .85], [.15, 1.0], [0, 1.0]], 32)}`, A);
  K.ulang('tiang_baut', `${silinder(.024, .04, 0, 0, .045, 'z', 6)}`, lingkar(10, .39, (a, b) => [a, b, 0]), BESI);
  K.ulang('tiang_rusuk', prismaX([[.2, .5], [.24, .3], [.29, .1], [.42, .04], [.42, .03], [.2, .03]], -.012, .012), lingkar(6, 1, () => [0, 0, 0]), B, lingkar(6, 1, (_, __, t) => [0, 0, (t * 180) / Math.PI]));
  engkol(K, 'tiang_roda', -.3, 0, .72, .13, -1, .16);
  K.part('menara', [0, 0, 1.0], 'y', -3.14, 3.14);
  K.add('r_menara_kepala', `${bubut([[0, 1.0], [.17, 1.0], [.17, 1.08], [.12, 1.12], [0, 1.12]], 26)} | add(${prismaY([[-.18, 1.1], [.18, 1.1], [.18, 1.46], [.12, 1.46], [.12, 1.17], [-.12, 1.17], [-.12, 1.46], [-.18, 1.46]], -.07, .07)})`, B);
  const L = new Sub();
  L.add('badan', `${kotak(.13, .8, .16, 0, .15, .02, .02)} | add(${silinder(.055, .2, 0, .6, .02, 'y', 16)}) | add(${kotak(.1, .4, .06, 0, .1, .12, .01)})`, SENJATA);
  L.add('poros', silinder(.05, .4, 0, 0, 0, 'x', 16), BAJA);
  L.add('laras', bubutY([[0, .2], [.055, .2], [.055, .32], [.03, .36], [.03, .8], [.021, .84], [.017, 1.42], [.024, 1.43], [.024, 1.5], [.011, 1.5], [.011, 1.38], [0, 1.38]], 0, 0, .03, 18), SENJATA);
  L.ulang('pegas', 'torus(.047,.01,segs=18,rings=6) | rot(82,0,0)', deret(.38, .76, 11).map(d => [0, -d, .03]), BAJA_TUA);
  L.add('drum', `${bubutY([[0, -.1], [.17, -.1], [.18, -.08], [.18, .08], [.17, .1], [0, .1]], 0, .02, .29, 26)} | add(${bubutY([[0, -.12], [.05, -.12], [.05, .12], [0, .12]], 0, .02, .29, 16)}) | add(${kotak(.12, .16, .1, 0, .02, .12, .01)})`, CAT('#4e565a'));
  L.add('drum_gagang', pipa([[-.06, .02, .46], [-.06, .02, .51], [.06, .02, .51], [.06, .02, .46]], .01), BESI);
  DUA.forEach(([s, d]) => { L.add('bahu' + d, pipa(lengkung([[s * .05, .6, .02], [s * .16, .72, .03], [s * .2, .86, .1], [s * .19, .98, .06], [s * .19, 1.0, -.08]], 4), .024), B); L.add('bahu_bantal' + d, `${kotak(.1, .05, .24, s * .19, 1.0, -.0, .02)}`, KULIT); L.add('gagang' + d, `${silinder(.017, .13, s * .13, .5, -.12, 'z', 10)} | add(${silinder(.012, .12, s * .07, .5, -.06, 'x', 8)})`, GAGANG); });
  cincinBidik(L, 'cincin', 0, -.3, .42, .1); L.add('cincin_kaki', silinder(.012, .22, 0, -.3, .17, 'z', 8), SENJATA); L.add('pejera', `${silinder(.008, .14, 0, .38, .2, 'z', 6)} | add(${bola(.013, .013, .013, 0, .38, .28)})`, SENJATA);
  pasangLaras(K, L, [0, ...T], 28, [58, 38]);
  // perisai dua daun
  DUA.forEach(([s, d]) => { const p = [[.13, 0], [.52, 0], [.58, .1], [.58, .72], [.44, .86], [.13, .86]].map(([x, z]) => [s * x, z]), S2 = new Sub();
    S2.add('perisai' + d, prismaY(s > 0 ? p : p.reverse(), -.007, .007), A);
    S2.ulang('perisai_baut' + d, silinder(.014, .02, 0, 0, 0, 'y', 7), [[.2, .08], [.2, .78], [.5, .08], [.5, .7], [.35, .43]].map(([x, z]) => [s * x, -.012, z]), B);
    K.tempel(S2, 'r_menara_', [0, -.3, 1.05], [-6, 0, s * 16]);
    K.add('r_menara_siku' + d, pipa([[s * .16, 0, 1.2], [s * .34, -.2, 1.3]], .02), B); K.add('r_menara_siku2' + d, pipa([[s * .16, 0, 1.4], [s * .34, -.22, 1.6]], .02), B); });
  K.berdiri(0, 1.05, 0, 0, 'penembak'); K.berdiri(.9, .5, 0, -1.1, 'pengisi');
  K.taruh('r_awak_drum', [.85, .95, 0], 20, l => { l.add('badan', `${bubut([[0, 0], [.17, 0], [.18, .02], [.18, .18], [.17, .2], [0, .2]], 26)} | add(${pipa([[-.06, 0, .2], [-.06, 0, .25], [.06, 0, .25], [.06, 0, .2]], .01)})`, CAT('#4e565a')); });
});

/* ---------- M45 Quadmount ---------- empat senapan mesin 12,7 mm di trailer M20. Ciri: penembak duduk di tengah di antara dua pelat miring, sepasang senapan di tiap sisi, peti peluru besar "batu nisan" berdiri di luar. */
aset('senapan-mesin-empat-43', { nama: 'Senapan mesin berat empat laras', kelompok: UDARA, acuan: 'M45 Quadmount pada trailer M20', tahun: 1943, ukuran: [1.96, 3.45, 1.73], halus: 24 }, K => {
  const c = cat('zaitun'), [A, B] = c, T = [.0, 1.12];
  // trailer rendah: bak + rangka + 4 dongkrak + 2 roda
  K.add('trailer', `${prismaZ(rrect(.72, 1.0, .14, .14, 4), .3, .44)} | bevel(sharp,0.015)`, A);
  K.add('trailer_rel', `${kotak(.08, 2.5, .1, -.55, 0, .28, .012)} | add(${kotak(.08, 2.5, .1, .55, 0, .28, .012)}) | add(${kotak(1.2, .1, .1, 0, -1.2, .28, .012)}) | add(${kotak(1.2, .1, .1, 0, 1.2, .28, .012)})`, B);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([s, t], i) => dongkrak(K, 'dongkrak' + i, s * .78, t * 1.2, .4, { r: .028, piring: .13, bahan: B }));
  K.ulang('dongkrak_lengan', kotak(.3, .08, .08, 0, 0, .28, .01), [[-.65, -1.2, 0], [.65, -1.2, 0], [-.65, 1.2, 0], [.65, 1.2, 0]], B);
  DUA.forEach(([s, d]) => { rodaKaret(K, 'f' + d, s, s * .88, .05, .33, .2, { cat: A, kembang: 14, z: .34 }); K.add('as' + d, silinder(.04, .3, s * .72, .05, .34, 'x', 12), BESI); });
  K.add('batang_tarik', `${pipa([[-.4, -1.24, .28], [0, -1.95, .34]], .03)} | add(${pipa([[.4, -1.24, .28], [0, -1.95, .34]], .03)}) | add(torus(.07,.022,segs=18,rings=8) | move(0,-2.03,.34))`, B);
  K.part('menara', [0, 0, .44], 'y', -3.14, 3.14);
  K.add('r_menara_meja', `${bubut([[0, .445], [.58, .445], [.6, .47], [.6, .54], [.52, .56], [0, .56]], 36)}`, B);
  // bak penembak: lantai, sandaran, dinding samping, pelat depan miring kiri-kanan
  DUA.forEach(([s, d]) => {
    K.add('r_menara_dinding' + d, prismaX([[-.5, .55], [-.42, .95], [-.12, 1.2], [.18, 1.2], [.55, 1.0], [.72, .7], [.72, .55]], s * .31 - .02, s * .31 + .02), A);
    const p = [[.33, .58], [.82, .58], [.86, .66], [.8, 1.2], [.58, 1.42], [.33, 1.46]].map(([x, z]) => [s * x, z - .58]), S2 = new Sub();
    S2.add('perisai' + d, prismaY(s > 0 ? p : p.reverse(), -.008, .008), A);
    S2.ulang('perisai_baut' + d, silinder(.014, .02, 0, 0, 0, 'y', 7), [[.42, .06], [.42, .8], [.74, .06], [.7, .56]].map(([x, z]) => [s * x, -.012, z]), B);
    K.tempel(S2, 'r_menara_', [0, -.56, .58], [-24, 0, 0]);
  });
  K.add('r_menara_perut', prismaX([[-.5, .56], [-.44, .56], [-.36, .92], [-.42, .94]], -.3, .3), A);
  K.add('r_menara_kursi', `${kotak(.44, .44, .08, 0, .22, .72, .03)} | add(${kotak(.42, .08, .56, 0, .5, 1.0, .03, [-14, 0, 0])}) | add(${kotak(.3, .3, .14, 0, .22, .62, .02)})`, KULIT);
  K.add('r_menara_mesin', `${kotak(.5, .4, .4, 0, .86, .78, .03)} | add(${silinder(.09, .42, 0, .86, 1.03, 'x', 18)}) | add(${pipa([[.2, .9, .95], [.28, 1.05, 1.1], [.28, 1.12, 1.25]], .025)})`, B);
  K.add('r_menara_kemudi', `${pipa([[-.12, -.12, 1.06], [-.12, -.2, 1.0], [.12, -.2, 1.0], [.12, -.12, 1.06]], .016)} | add(${pipa([[0, -.2, 1.0], [0, -.32, .7], [0, -.34, .56]], .02)})`, HITAM);
  K.add('r_menara_bidik', `${kotak(.16, .13, .12, 0, -.24, 1.34, .02)} | add(${pipa([[-.3, -.12, 1.18], [-.1, -.24, 1.3], [.1, -.24, 1.3], [.3, -.12, 1.18]], .016)})`, HITAM); K.add('r_menara_bidik_kaca', kotak(.12, .008, .11, 0, -.2, 1.46, 0, [30, 0, 0]), M('clearglass', hex('#cfe0e4'), .1));
  // dua pasang senapan + peti "nisan"
  const L = new Sub();
  L.add('poros', `${silinder(.05, 1.3, 0, 0, 0, 'x', 18)} | cut(${kotak(.58, 1, 1)})`, BAJA);
  DUA.forEach(([s, d]) => {
    L.add('rangka' + d, `${kotak(.05, .5, .5, s * .42, .05, 0, .015)} | add(${silinder(.12, .06, s * .38, 0, 0, 'x', 20)})`, A);
    [-1, 1].forEach((t, i) => {
      const z = t * .15, x = s * .52;
      L.add(`mg${d}${i}`, `${kotak(.085, .62, .13, x, .22, z, .012)} | add(${kotak(.06, .1, .06, x, .56, z, .01)})`, SENJATA);
      L.add(`mg${d}${i}_laras`, bubutY([[0, .08], [.036, .08], [.036, .32], [.022, .34], [.019, 1.02], [.026, 1.03], [.026, 1.1], [.009, 1.1], [.009, 1.0], [0, 1.0]], x, 0, z, 14), SENJATA);
      L.ulang(`mg${d}${i}_lubang`, silinder(.009, .08, 0, 0, 0, 'x', 8), deret(.12, .29, 4).map(q => [x, -q, z]), HITAM);
    });
    [-1, 1].forEach((t, i) => L.add(`peti${d}${i}`, `${prismaX([[-.14 + i * .32, -.3], [.14 + i * .32, -.3], ...deret(0, 180, 7).map(a => [i * .32 + .14 * Math.cos(rad(a)), .2 + .12 * Math.sin(rad(a))])], s * .72 - .075, s * .72 + .075)} | bevel(sharp,0.01)`, B));
    L.ulang(`sabuk${d}`, `${kotak(.14, .05, .018)}`, [[s * .61, .02, .22], [s * .61, .32, .1]], KUNINGAN, [[0, s * 20, 0], [0, s * 20, 0]]);
  });
  pasangLaras(K, L, [0, ...T], 24, [62, 30]);
  K.duduk(0, .22, .76, 0, 'penembak', { maju: .5 }); K.berdiri(-1.35, .5, 0, 1.4, 'pengisi'); K.berdiri(1.35, .5, 0, -1.4, 'pengisi');
});

/* ---------- ZU-23-2 ---------- lebar 1,83, panjang 4,57, tinggi 1,87 m. Ciri: dua laras kembar berujung corong, dua roda ditidurkan ke samping saat menembak, alas segitiga berdongkrak, peti sabuk peluru di luar kiri-kanan, dua kursi. */
aset('meriam-antiudara-kembar-60', { nama: 'Meriam antiudara kembar 23 mm', kelompok: UDARA, acuan: 'ZU-23-2', tahun: 1960, ukuran: [2.76, 3.28, 1.93], halus: 26 }, K => {
  const c = cat('hijauTimur2'), [A, B] = c, T = [.1, .98];
  const kaki = [[0, -1.35], [-.82, .85], [.82, .85]];
  K.add('alas', `${kaki.map(([x, y]) => batang([0, 0, .3], [x, y, .26], .055)).reduce((a, b) => `${a} | add(${b})`)} | add(${bubut([[0, .2], [.42, .2], [.46, .26], [.46, .36], [0, .36]], 34)}) | add(${batang(...[[-.82, .85, .26], [.82, .85, .26]], .04)})`, A);
  kaki.forEach(([x, y], i) => dongkrak(K, 'dongkrak' + i, x, y, .32, { r: .032, piring: .16, bahan: B }));
  K.add('batang_tarik', `${pipa([[0, -1.35, .26], [0, -1.95, .22]], .035)} | add(torus(.06,.02,segs=18,rings=8) | move(0,-2.02,.22))`, B);
  // roda rebah: sumbu roda tegak, menempel di samping alas
  DUA.forEach(([s, d]) => { const Rd = new Sub(); rodaKaret(Rd, 'r' + d, 1, 0, 0, .34, .18, { cat: A, kembang: 14, z: 0 }); K.tempel(Rd, '', [s * .98, -.12, .235], [0, s * -62, 0]); K.add('ayun' + d, pipa([[s * .35, -.05, .3], [s * .7, -.1, .34], [s * .9, -.12, .24]], .04), B); });
  K.part('menara', [0, 0, .36], 'y', -3.14, 3.14);
  K.add('r_menara_meja', `${bubut([[0, .365], [.44, .365], [.44, .43], [0, .43]], 34)} | add(${kotak(.9, .6, .05, 0, .55, .41, .012)})`, B);
  pipi(K, 'r_menara_', [[-.28, .43], [-.22, .7], [-.02, 1.08], [.2, 1.08], [.3, .8], [.38, .43]], .2, .04, T, { bahan: A, bahan2: B, lubang: [[.05, .7, .08]] });
  const L = new Sub();
  L.add('poros', silinder(.055, .95, 0, 0, 0, 'x', 18), BAJA);
  L.add('buaian', `${kotak(.34, 1.0, .1, 0, .0, -.1, .02)} | add(${kotak(.3, .08, .22, 0, -.42, 0, .02)})`, A);
  DUA.forEach(([s, d]) => {
    const x = s * .1;
    L.add('mg' + d, `${kotak(.12, .92, .17, x, .2, .02, .015)} | add(${silinder(.045, .2, x, .72, .02, 'y', 14)})`, SENJATA);
    L.add('laras' + d, bubutY([[0, .25], [.045, .25], [.045, .42], [.031, .46], [.025, 1.75], [.032, 1.76], [.055, 2.0], [.05, 2.0], [.02, 1.8], [0, 1.8]], x, 0, .03, 18), SENJATA);
    L.add('gagang' + d, pipa([[x - .03, .1, .1], [x - .03, .1, .19], [x - .03, .4, .19], [x - .03, .4, .1]], .012), GAGANG);
    L.add('peti' + d, `${kotak(.24, .5, .34, s * .44, .12, -.0, .02)} | add(${kotak(.26, .52, .03, s * .44, .12, .17, .008)}) | add(${kotak(.16, .16, .05, s * .25, .08, .1, .01)})`, B);
    L.ulang('peti_rusuk' + d, kotak(.016, .46, .02), [[s * .565, .12, .06], [s * .565, .12, -.06]], A);
    granatTitik(L, 'sabuk' + d, deret(-.08, .08, 4).map(v => [s * .27, .28 + v, .15]), .014, .2, CAT('#6b6f47'), deret(0, 1, 4).map(() => [90, 0, 0]));
  });
  pasangLaras(K, L, [0, ...T], 26, [60, 32]);
  kursiTembak(K, 'r_menara_kursil', -.42, .78, .68, [-.3, .7, .43], { sandar: .26, w: .32 }); kursiTembak(K, 'r_menara_kursir', .42, .78, .62, [.3, .7, .43], { sandar: .26, w: .32 });
  engkol(K, 'r_menara_roda0', -.42, .36, .84, .12, -1, .2); engkol(K, 'r_menara_roda1', .42, .36, .72, .12, 1, .2);
  K.add('r_menara_bidik', `${pipa([[-.22, .15, 1.05], [-.4, .3, 1.2], [-.4, .42, 1.3]], .018)} | add(${kotak(.12, .22, .14, -.4, .42, 1.34, .02)}) | add(${silinder(.025, .08, -.4, .56, 1.34, 'y', 12)})`, HITAM);
  K.duduk(-.42, .8, .705, 0, 'penembak'); K.duduk(.42, .8, .645, 0, 'juru arah');
  K.taruh('r_awak_peti', [1.25, .9, 0], -15, l => { l.add('badan', `${kotak(.24, .5, .34, 0, 0, .17, .02)} | add(${kotak(.26, .52, .03, 0, 0, .34, .008)})`, B); });
});

/* ---------- 57 mm S-60 ---------- laras 4,39 m dengan rem "lada", lebar 2,05, tinggi 2,37 m (gerak). Ciri: laras tunggal ramping panjang, klip empat peluru rebah di baki kiri, perisai kecil, kereta empat roda, dua kursi. */
aset('meriam-antiudara-50', { nama: 'Meriam antiudara 57 mm', kelompok: UDARA, acuan: 'S-60 57 mm', tahun: 1950, ukuran: [3.9, 5.42, 3.2], halus: 26 }, K => {
  const c = cat('hijauTimur2'), [A, B] = c, T = [.12, 1.42];
  keretaSilang(K, c, { dp: 2.15, bl: 2.15, z: .66, w: .36, h: .22, samping: 1.5, r: .52, roda: { R: .46, w: .22, x: .86 } });
  K.part('menara', [0, 0, .66], 'y', -3.14, 3.14);
  K.add('r_menara_piring', `${bubut([[0, .665], [.6, .665], [.6, .73], [0, .73]], 36)} | add(${kotak(1.7, .8, .05, 0, .72, .7, .01)})`, B);
  pipi(K, 'r_menara_', [[-.36, .73], [-.28, 1.05], [-.02, 1.54], [.26, 1.54], [.42, 1.2], [.52, .73]], .27, .045, T, { bahan: A, bahan2: B, lubang: [[.06, 1.05, .1]] });
  const L = larasMeriam({ kal: .057, depan: 3.35, belakang: .3, rb: .095, rm: .045, tebal: 1.3, rem: 'lada', remSkala: .9, remN: 6, sungsang: null, poros: .66, busur: .42, busurX: .17, catA: A, catB: B, buaian: { w: .26, h: .2, z: -.14, dari: -.55, sampai: 1.05 }, klem: [[1.0, .1, 0, .24, .28]] });
  L.add('rumah', `${kotak(.32, 1.0, .36, 0, .3, .02, .03)} | add(${silinder(.09, .34, 0, .92, .02, 'y', 18)})`, B);
  L.add('baki', `${prismaZ([[-.72, .02], [-.16, .02], [-.16, .62], [-.72, .62]], .08, .1)} | add(${kotak(.6, .02, .07, -.44, .02, .12)}) | add(${kotak(.6, .02, .07, -.44, .62, .12)})`, A);
  granatTitik(L, 'klip', deret(-.64, -.26, 4).map(x => [x, .62, .14]), .029, .52, CAT('#6b6f47'), deret(0, 1, 4).map(() => [90, 0, 0]));
  L.add('pegas', bubutY([[.06, .9], [.11, .9], [.11, 1.0], [.1, 1.02], [.1, 1.5], [.11, 1.52], [.11, 1.6], [.06, 1.6]], 0, 0, 0, 22), A);
  pasangLaras(K, L, [0, ...T], 28, [55, 30]);
  DUA.forEach(([s, d]) => {
    kursiTembak(K, 'r_menara_kursi' + d, s * .68, .62, 1.08, [s * .34, .5, .76], { sandar: .28 }); engkol(K, 'r_menara_roda' + d, s * .46, .12, 1.36, .14, s, .18); K.duduk(s * .68, .64, 1.105, 0, s < 0 ? 'juru arah' : 'juru dongak');
    K.add('r_menara_pijak' + d, `${kotak(.28, .22, .025, s * .68, .02, .8, .006)} | add(${batang([s * .3, .3, .72], [s * .68, .02, .79], .018)})`, B);
    const p = [[.24, 0], [.86, .06], [.94, .2], [.94, .62], [.74, .8], [.24, .8]].map(([x, z]) => [s * x, z]), S2 = new Sub();
    S2.add('perisai' + d, `${prismaY(s > 0 ? p : p.reverse(), -.008, .008)} | cut(${kotak(.18, .3, .12, s * .66, 0, .52)})`, A); S2.ulang('perisai_baut' + d, silinder(.015, .022, 0, 0, 0, 'y', 7), [[.32, .06], [.32, .72], [.86, .2], [.86, .56]].map(([x, z]) => [s * x, -.013, z]), B);
    K.tempel(S2, 'r_menara_', [0, -.42, 1.0], [-16, 0, s * 8]); K.add('r_menara_siku' + d, pipa([[s * .28, -.1, 1.1], [s * .5, -.42, 1.2]], .02), B);
    cincinBidik(K, 'r_menara_cincin' + d, s * .66, -.22, 1.82, .1); K.add('r_menara_cincin_kaki' + d, batang([s * .3, .0, 1.5], [s * .66, -.22, 1.68], .014), SENJATA);
  });
  K.berdiri(-1.0, .95, .725, .9, 'pengisi'); K.berdiri(1.9, 1.4, 0, -.5, 'komandan');
  perbekalan(K, -1.6, 1.4, 25, { r: .029, h: .55, n: 5, berdiri: 5, selongsong: .35 });
});

/* ---------- 100 mm KS-19 ---------- laras 5,74 m + rem, panjang 9,3 (gerak), lebar 2,35, tinggi 2,2 m. Ciri: laras besar dengan rem dua sekat, perisai lebar, meja awak lebar berpagar, penyetel sumbu, kereta empat roda besar. */
aset('meriam-antiudara-100', { nama: 'Meriam antiudara 100 mm', kelompok: UDARA, acuan: 'KS-19 100 mm', tahun: 1948, ukuran: [4.75, 7.09, 3.95], halus: 26 }, K => {
  const c = cat('hijauTimur'), [A, B] = c, T = [.2, 1.72];
  keretaSilang(K, c, { dp: 2.6, bl: 2.6, z: .74, w: .46, h: .28, samping: 1.9, r: .66, roda: { R: .53, w: .27, x: .98 } });
  K.part('menara', [0, 0, .74], 'y', -3.14, 3.14);
  K.add('r_menara_piring', `${bubut([[0, .745], [.76, .745], [.76, .82], [0, .82]], 38)} | add(${prismaZ(rrect(1.12, .82, .2, .2, 4).map(([x, y]) => [x, y + .75]), .77, .82)})`, B);
  pipi(K, 'r_menara_', [[-.5, .82], [-.4, 1.2], [-.02, 1.86], [.34, 1.88], [.56, 1.45], [.7, .82]], .33, .055, T, { bahan: A, bahan2: B, lubang: [[.0, 1.25, .12], [.34, 1.2, .11]], rb: .11 });
  const L = larasMeriam({ kal: .1, depan: 4.5, belakang: 1.2, rb: .15, rm: .076, tebal: 1.5, rem: 'ganda', remSkala: 1.05, sungsang: 'mendatar', sw: .42, sh: .4, sp: .46, naik: .08, poros: .8, busur: .55, busurX: .2, jaga: .26, catA: A, catB: B,
    buaian: { w: .36, h: .24, z: -.18, dari: -.9, sampai: 1.8 }, tabung: [[-.1, .25, .07, -.7, 1.7], [.1, .25, .07, -.7, 1.7]], klem: [[.35, .18, .06, .38, .44], [1.65, .16, .06, .34, .4]] });
  L.add('baki', `${prismaY([[-.5, .06], [-.47, -.02], [-.3, -.02], [-.27, .06], [-.31, .015], [-.46, .015]], .7, 1.75)}`, A); granatTitik(L, 'siap', [[-.385, 1.62, .075]], .05, .85, CAT('#6b6f47'), [[90, 0, 0]]);
  pasangLaras(K, L, [0, ...T], 24, [60, 26]);
  DUA.forEach(([s, d]) => K.add('r_menara_imbang' + d, `${batang([s * .43, -.3, .95], [s * .43, -.8, 1.62], .085)} | add(${batang([s * .43, -.8, 1.62], [s * .34, -1.1, 2.02], .04)})`, B));
  perisai(K, 'r_menara_perisai_', [[0, 1.05], [.8, 1.05], [1.1, 1.25], [1.1, 1.85], [.88, 2.12], [0, 2.12]], { y: -.62, miring: 16, celah: [.32, 1.1, 2.13], lubang: [[-.68, 1.86, .18, .12], [.68, 1.86, .18, .12]], bahan: A, bahan2: B, baut: [[1.0, 1.3], [1.0, 1.8], [.42, 1.12], [.42, 2.04], [.8, 2.04]], rusuk: [[.9, 1.16, .9, 2.04]] });
  DUA.forEach(([s, d]) => { kursiTembak(K, 'r_menara_kursi' + d, s * .74, .62, 1.2, [s * .42, .55, .84], { sandar: .28 }); engkol(K, 'r_menara_roda' + d, s * .54, .14, 1.56, .15, s, .2); K.duduk(s * .74, .64, 1.225, 0, s < 0 ? 'juru arah' : 'juru dongak'); });
  K.add('r_menara_penyetel', `${kotak(.36, .34, .5, -.85, 1.32, 1.08, .03)} | add(${silinder(.075, .12, -.85, 1.32, 1.38, 'z', 16)}) | add(${kotak(.26, .02, .16, -.85, 1.5, 1.16, .006)})`, A);
  K.add('r_menara_pagar', pipa([[-1.05, .4, .82], [-1.05, .4, 1.6], [-1.05, 1.5, 1.6], [-1.05, 1.5, .82]], .02) + ` | add(${pipa([[1.05, .4, .82], [1.05, .4, 1.6], [1.05, 1.5, 1.6], [1.05, 1.5, .82]], .02)}) | add(${pipa([[-1.05, .4, 1.2], [-1.05, 1.5, 1.2]], .014)}) | add(${pipa([[1.05, .4, 1.2], [1.05, 1.5, 1.2]], .014)})`, B);
  K.berdiri(-.45, 1.3, .82, 0, 'pengisi'); K.berdiri(.65, 1.3, .82, -.2, 'juru sumbu'); K.berdiri(1.9, 1.9, 0, -.5, 'komandan');
  perbekalan(K, -1.9, 1.9, 25, { r: .05, h: .95, n: 4, berdiri: 0, selongsong: .7 });
});

/* ---------- Oerlikon GDF 35 mm kembar ---------- panjang 7,8 (gerak), lebar 2,26, tinggi 2,6 m; laras 3,15 m. Ciri: dua laras berjauhan dengan ujung tebal pengukur kecepatan, peti peluru silinder kiri-kanan, satu penembak duduk di tengah belakang, kaki silang. */
aset('meriam-antiudara-kembar-63', { nama: 'Meriam antiudara kembar 35 mm', kelompok: UDARA, acuan: 'Oerlikon GDF 35 mm', tahun: 1963, ukuran: [3.62, 5.29, 3.04], halus: 26 }, K => {
  const c = cat('hijauNato'), [A, B] = c, T = [.1, 1.5];
  keretaSilang(K, c, { dp: 2.1, bl: 2.1, z: .7, w: .4, h: .24, samping: 1.6, r: .56, roda: { R: .43, w: .23, x: .88 } });
  K.part('menara', [0, 0, .7], 'y', -3.14, 3.14);
  K.add('r_menara_piring', `${bubut([[0, .705], [.66, .705], [.68, .74], [.66, .82], [0, .82]], 38)}`, B);
  K.add('r_menara_badan', `${prismaX([[-.55, .82], [-.45, 1.12], [.45, 1.12], [1.05, .95], [1.05, .82]], -.4, .4)} | bevel(sharp,0.025)`, A);
  pipi(K, 'r_menara_', [[-.3, 1.1], [-.2, 1.4], [-.04, 1.64], [.24, 1.64], [.36, 1.4], [.46, 1.1]], .25, .06, T, { bahan: A, bahan2: B, rb: .1 });
  const L = new Sub();
  L.add('poros', silinder(.075, 1.1, 0, 0, 0, 'x', 20), BAJA);
  DUA.forEach(([s, d]) => {
    const x = s * .42;
    L.add('buaian' + d, `${kotak(.2, 1.7, .24, x, .05, 0, .03)} | add(${kotak(.16, .5, .18, x, -.95, 0, .03)})`, A);
    L.add('mekanik' + d, `${kotak(.16, .7, .14, x, .4, .16, .02)} | add(${silinder(.06, .2, x, .98, .02, 'y', 16)})`, SENJATA);
    L.add('laras' + d, bubutY([[0, 1.1], [.06, 1.1], [.06, 1.3], [.045, 1.36], [.034, 2.9], [.034, 2.98], [.06, 3.0], [.06, 3.32], [.045, 3.36], [.045, 3.42], [.0175, 3.42], [.0175, 3.1], [0, 3.1]], x, 0, 0, 20), SENJATA);
    L.ulang('laras_celah' + d, kotak(.13, .03, .035), [3.06, 3.14, 3.22].map(q => [x, -q, 0]), HITAM);
    L.add('peti' + d, `${bubutX([[0, -.16], [.24, -.16], [.27, -.12], [.27, .12], [.24, .16], [0, .16]], s, s * .74, .28, .0, 28)}`, B);
    L.add('peti_tutup' + d, `${kotak(.2, .26, .1, s * .58, .22, .2, .02)} | add(${bubutX([[0, .16], [.1, .16], [.08, .19], [0, .19]], s, s * .74, .28, 0, 20)})`, A);
    granatTitik(L, 'klip' + d, deret(-.06, .06, 3).map(v => [s * .7, .4 + v, .3]), .018, .32, CAT('#6b6f47'), deret(0, 1, 3).map(() => [90, 0, 0]));
  });
  pasangLaras(K, L, [0, ...T], 26, [60, 30]);
  kursiTembak(K, 'r_menara_kursi', 0, 1.0, 1.24, [0, .8, 1.0], { sandar: .34 }); K.duduk(0, 1.02, 1.265, 0, 'penembak');
  K.add('r_menara_kendali', `${kotak(.34, .12, .2, 0, .52, 1.32, .02)} | add(${pipa([[-.12, .6, 1.34], [-.12, .72, 1.4]], .018)}) | add(${pipa([[.12, .6, 1.34], [.12, .72, 1.4]], .018)}) | add(${kotak(.1, .12, .24, 0, .5, 1.16, .015)})`, HITAM);
  K.add('r_menara_bidik', `${pipa([[0, .3, 1.7], [0, .45, 1.95]], .025)} | add(${kotak(.22, .26, .2, 0, .5, 2.02, .03)}) | add(${silinder(.03, .1, 0, .66, 2.0, 'y', 12)}) | add(${silinder(.05, .06, .0, .35, 2.03, 'y', 16)}) | add(${kotak(.5, .1, .08, 0, .25, 1.66, .015)})`, HITAM);
  K.add('r_menara_rangka_aman', pipa(lengkung([[-.42, .7, 1.0], [-.45, 1.3, 1.1], [-.4, 1.4, 1.65], [0, 1.42, 1.78], [.4, 1.4, 1.65], [.45, 1.3, 1.1], [.42, .7, 1.0]], 3), .022), B);
  K.berdiri(-1.35, .9, 0, 1.1, 'pengisi'); K.berdiri(1.35, .9, 0, -1.1, 'pengisi');
  perbekalan(K, 1.6, 1.7, -20, { r: .018, h: .38, n: 7, berdiri: 0, selongsong: .22 });
});

/* =====================================================================================================
   KELUARGA 4: MERIAM TANPA TOLAK BALIK DAN MORTIR
   ===================================================================================================== */
/** tabung tanpa tolak balik: kamar gembung berlubang di belakang + corong buang; kembali Sub berporos di titik asal */
function tabungTanpaTolak({ kal, depan, belakang, r, kamar, corong, lubang = 0, catA, catB }) {
  const L = new Sub(), k = kal / 2, [rk, p0, p1] = kamar;                       // kamar = [jari, dari, sampai] jarak ke belakang
  L.add('tabung', bubutY([[0, -p0], [r * 1.12, -p0], [r * 1.12, -p0 + .06], [r, -p0 + .08], [r, depan - .07], [r * 1.12, depan - .055], [r * 1.12, depan], [k, depan], [k, depan - .4], [0, depan - .4]], 0, 0, 0, 26), catA);
  L.add('kamar', bubutY([[0, -p1], [rk * .8, -p1], [rk, -p1 + .05], [rk, -p0 - .1], [r * 1.05, -p0 + .02], [0, -p0 + .02]], 0, 0, 0, 28), catB);
  if (lubang) { const n = 14, dd = deret(p0 + .16, p1 - .1, lubang), t = dd.flatMap((d, i) => Array.from({ length: n }, (_, j) => [d, (360 / n) * (j + (i % 2) / 2)])); L.ulang('kamar_lubang', silinder(rk * .11, .02, 0, 0, 0, 'z', 8), t.map(([d, a]) => [rk * .995 * Math.sin(rad(a)), d, rk * .995 * Math.cos(rad(a))]), HITAM, t.map(([, a]) => [0, a, 0])); }
  L.add('corong', bubutY([[rk * .45, -p1 - corong[1]], [corong[0], -p1 - corong[1]], [corong[0] * .96, -p1 - corong[1] + .03], [rk * .62, -p1 - .05], [rk * .85, -p1 + .02], [rk * .3, -p1 + .02], [rk * .45, -p1 - .06], [corong[0] * .85, -p1 - corong[1] + .01]], 0, 0, 0, 26), catB);
  L.add('corong_lubang', silinder(rk * .42, .03, 0, p1 + .03, 0, 'y', 20), HITAM);
  L.add('tuas_sungsang', `${pipa([[rk * .9, p1 - .02, 0], [rk * 1.35, p1 + .02, rk * .3], [rk * 1.5, p1 + .02, rk * 1.0]], .014)} | add(${bola(.026, .026, .026, rk * 1.5, p1 + .02, rk * 1.05, 10)})`, BAJA);
  return L;
}

/* ---------- M40 106 mm ---------- panjang 3,4 m, tinggi 1,12 m. Ciri: kamar besar berlubang banyak, corong buang di belakang, senapan bidik .50 menempel di atas laras, tripod dengan satu roda depan dan dua kaki belakang bergagang. */
aset('meriam-tanpa-tolak-53', { nama: 'Meriam tanpa tolak balik 106 mm', kelompok: RINGAN, acuan: 'M40 106 mm', tahun: 1953, ukuran: [2.46, 3.35, 1.28], halus: 28 }, K => {
  const [A, B] = cat('zaitun'), T = [.1, .92];
  const L = tabungTanpaTolak({ kal: .105, depan: 2.0, belakang: 1, r: .068, kamar: [.125, .28, .98], corong: [.1, .2], lubang: 6, catA: A, catB: B });
  // senapan bidik di atas laras
  L.add('bidik_mg', `${kotak(.06, .42, .09, 0, .1, .2, .01)} | add(${kotak(.045, .1, .05, 0, .34, .2, .008)})`, SENJATA);
  L.add('bidik_laras', bubutY([[0, .05], [.018, .05], [.013, .75], [.02, .76], [.02, .84], [.007, .84], [.007, .76], [0, .76]], 0, 0, .205, 12), SENJATA);
  L.ulang('bidik_klem', kotak(.06, .035, .13, 0, 0, .13, .008), [[0, -.55, 0], [0, .12, 0]], B);
  L.add('bidik_magasin', kotak(.03, .09, .12, 0, .06, .3, .008), B);
  L.add('teropong', `${silinder(.022, .3, -.17, .1, .16, 'y', 14)} | add(${silinder(.03, .05, -.17, .27, .16, 'y', 14)}) | add(${batang([-.06, .1, .06], [-.17, .1, .13], .014)})`, HITAM);
  L.add('poros', silinder(.045, .36, 0, 0, -.06, 'x', 16), BAJA);
  pasangLaras(K, L, [0, ...T], 6, [22, 12]);
  K.part('menara', [0, .1, .5], 'y', -3.14, 3.14);
  K.add('r_menara_garpu', `${prismaY([[-.17, .56], [.17, .56], [.17, .9], [.12, .9], [.12, .64], [-.12, .64], [-.12, .9], [-.17, .9]], .02, .16)} | add(${silinder(.075, .16, 0, .1, .52, 'z', 20)})`, A);
  engkol(K, 'r_menara_engkol', -.28, .16, .74, .09, -1, .12); engkol(K, 'r_menara_engkol2', -.02, .32, .58, .08, 1, .1);
  // tripod: roda depan + dua kaki belakang bergagang
  K.add('kepala', `${silinder(.11, .1, 0, .1, .42, 'z', 24)} | add(${bola(.1, .1, .06, 0, .1, .38, 18)})`, B);
  K.add('kaki_depan', `${batang([0, .05, .4], [0, -.72, .24], .035)} | add(${kotak(.14, .06, .04, 0, -.72, .25, .01)}) | add(${kotak(.02, .22, .06, -.07, -.82, .22, .006)}) | add(${kotak(.02, .22, .06, .07, -.82, .22, .006)})`, A);
  rodaKaret(K, 'fc', 1, 0, -.9, .2, .1, { cat: A, kembang: 12, mur: 5 });
  DUA.forEach(([s, d]) => { K.add('kaki' + d, `${batang([s * .04, .14, .4], [s * .62, 1.05, .06], .032)} | add(${kotak(.16, .1, .03, s * .64, 1.08, .02, .008, [0, 0, s * -30])}) | add(${pipa([[s * .5, .86, .13], [s * .58, .8, .2], [s * .72, 1.02, .16], [s * .62, 1.05, .08]], .013)})`, A); });
  K.berdiri(-.6, .75, 0, .1, 'penembak'); K.berdiri(.55, 1.15, 0, -.6, 'pengisi');
  perbekalan(K, 1.05, 1.0, -20, { r: .0525, h: .7, n: 3, berdiri: 2 });
});

/* ---------- B-10 82 mm ---------- panjang 1,85 m, tinggi ±0,9 m. Ciri: ramping kecil, corong buang bersekat, tripod tiga kaki lipat dengan dua roda kecil di samping & satu roda mungil di bawah moncong. */
aset('meriam-tanpa-tolak-54', { nama: 'Meriam tanpa tolak balik 82 mm', kelompok: RINGAN, acuan: 'B-10 82 mm', tahun: 1954, ukuran: [2.05, 2.26, 0.95], halus: 28 }, K => {
  const [A, B] = cat('hijauTimur'), T = [.05, .72];
  const L = tabungTanpaTolak({ kal: .082, depan: 1.12, belakang: .7, r: .05, kamar: [.078, .18, .52], corong: [.09, .16], catA: A, catB: B });
  L.add('roda_moncong', `${bubutX([[0, -.03], [.055, -.03], [.06, -.02], [.06, .02], [.055, .03], [0, .03]], 1, 0, -.98, -.13, 16)}`, KARET); L.add('roda_moncong_garpu', `${kotak(.012, .04, .1, -.04, -.98, -.09)} | add(${kotak(.012, .04, .1, .04, -.98, -.09)}) | add(${kotak(.092, .04, .012, 0, -.98, -.052)})`, B);
  L.add('teropong', `${silinder(.02, .2, -.13, .08, .1, 'y', 14)} | add(${silinder(.028, .04, -.13, .2, .1, 'y', 14)}) | add(${batang([-.04, .08, .03], [-.13, .08, .08], .012)}) | add(${kotak(.04, .07, .08, -.13, .06, .12, .01)})`, HITAM);
  L.add('gagang', pipa([[-.02, -.62, .05], [-.02, -.62, .13], [-.02, -.42, .13], [-.02, -.42, .05]], .012), GAGANG);
  L.add('picu', `${kotak(.05, .14, .06, .09, .1, -.03, .01)} | add(${pipa([[.09, .14, -.05], [.09, .17, -.15]], .014)})`, HITAM);
  pasangLaras(K, L, [0, ...T], 8, [25, 14]);
  K.part('menara', [0, .05, .46], 'y', -3.14, 3.14);
  K.add('r_menara_garpu', `${prismaY([[-.12, .5], [.12, .5], [.12, .75], [.075, .75], [.075, .56], [-.075, .56], [-.075, .75], [-.12, .75]], 0, .1)} | add(${silinder(.05, .1, 0, .05, .46, 'z', 18)})`, A);
  engkol(K, 'r_menara_engkol', -.2, .06, .62, .065, -1, .1); engkol(K, 'r_menara_engkol2', .2, .06, .52, .06, 1, .12);
  K.add('kepala', `${silinder(.075, .07, 0, .05, .4, 'z', 22)}`, B);
  [[0, -.62], [-.5, .62], [.5, .62]].forEach(([x, y], i) => K.add('kaki' + i, `${batang([x * .1, .05 + y * .06, .38], [x, y, .05], .024)} | add(${kotak(.09, .12, .02, x, y, .02, .006)}) | add(${prismaX([[y - .02, .02], [y + .02, .02], [y + .01, .07], [y - .01, .07]], x - .012, x + .012)})`, A));
  DUA.forEach(([s, d]) => { rodaKaret(K, 'r' + d, s, s * .42, .08, .2, .07, { cat: A, kembang: 12, mur: 5 }); });
  K.add('as', `${silinder(.02, .78, 0, .08, .2, 'x', 12)} | add(${batang([0, .06, .38], [0, .08, .2], .022)})`, B);
  K.berdiri(-.5, .6, 0, .2, 'penembak'); K.berdiri(.5, .85, 0, -.7, 'pengisi');
  perbekalan(K, .95, .85, -20, { r: .041, h: .5, n: 3, berdiri: 2 });
});

/** granat mortir bersirip berdiri (hidung ke atas) */
function granatMortir(K, n, titik, r, h, bahan = CAT('#6b7048'), putar) {
  K.ulang(`${n}_badan`, bubut([[0, h * .3], [r * .35, h * .3], [r * .8, h * .42], [r, h * .58], [r, h * .66], [r * .86, h * .82], [r * .4, h * .93], [0, h * .93]], 16), titik, bahan, putar);
  K.ulang(`${n}_sumbu`, bubut([[0, h * .92], [r * .42, h * .92], [r * .3, h * .97], [r * .1, h], [0, h]], 12), titik, KUNINGAN, putar);
  K.ulang(`${n}_ekor`, `${silinder(r * .24, h * .32, 0, 0, h * .17, 'z', 10)} | add(${kotak(r * 1.7, .006, h * .16, 0, 0, h * .09)}) | add(${kotak(.006, r * 1.7, h * .16, 0, 0, h * .09)})`, titik, SENJATA, putar);
}
/**
 * Mortir berkaki dua: tabung dari titik bola B (0,yb,zb) miring `dongak`; alas 'bundar'|'segitiga'; kaki 'K'|'A'
 * part laras = tabung saja (sudut kecil), porosnya bola alas
 */
function mortirKaki(K, [A, B], { kal, p, dongak, yb = .3, zb, alas, kaki = .62, lebar = .3, tebal = 1.2, redam = 0, tinggi }) {
  const L = new Sub(), r = kal / 2 * tebal, u = kaki * p;
  L.add('tabung', bubutY([[0, -.04], [r * .5, -.045], [r * .6, 0], [r * .8, .03], [r * 1.25, .06], [r * 1.25, p * .1], [r * 1.02, p * .13], [r, p - .05], [r * 1.1, p - .04], [r * 1.1, p], [kal / 2, p], [kal / 2, p * .75], [0, p * .75]], 0, 0, 0, 28), A);
  L.ulang('sirip', bubutY([[r * 1.15, -.006], [r * 1.42, 0], [r * 1.15, .006], [r * 1.15, -.006]], 0, 0, 0, 24), deret(.075, p * .1 - .01, 5).map(d => [0, -d, 0]), B);
  if (redam) L.add('redam', bubutY([[r * 1.02, p - .16], [r * 1.25, p - .16], [r * 2.1, p + redam], [r * 1.95, p + redam], [r * 1.05, p - .1], [r * 1.02, p - .16]], 0, 0, 0, 26), B);
  L.add('klem', `${bubutY([[r * .98, u - .05], [r * 1.35, u - .05], [r * 1.35, u + .05], [r * .98, u + .05], [r * .98, u - .05]], 0, 0, 0, 24)} | add(${kotak(r * 1.4, .08, r * 1.2, 0, -u, -r * 1.7, .01)})`, BAJA);
  L.add('bidik', `${batang([-r * 1.2, -u, 0], [-r * 1.3 - .08, -u, .02], .013)} | add(${silinder(.02, .1, -r * 1.3 - .09, -u, .07, 'z', 12)}) | add(${kotak(.04, .07, .05, -r * 1.3 - .09, -u, .13, .008)}) | add(${silinder(.012, .06, -r * 1.3 - .09, -u + .05, .13, 'y', 10)})`, HITAM);
  pasangLaras(K, L, [0, yb, zb], dongak, [8, 6], { induk: undefined });
  const c = Math.cos(rad(dongak)), s = Math.sin(rad(dongak)), Q = [0, yb - u * c - r * 1.9 * s, zb + u * s - r * 1.9 * c];
  // alas
  if (alas.bentuk === 'bundar') {
    const R = alas.r;
    K.add('alas', `${bubut([[0, .03], [R * .96, .03], [R, .045], [R, .065], [R * .9, .07], [R * .3, .09], [r * 1.6, zb - .03], [0, zb - .03]], 36)} | move(0,${yb},0)`, B);
    K.ulang('alas_rusuk', prismaX([[r * 1.5, .06], [R * .88, .06], [R * .8, .1], [r * 1.5, zb - .05]], -.008, .008), lingkar(8, 1, () => [0, yb, 0]), A, lingkar(8, 1, (_, __, t) => [0, 0, (t * 180) / Math.PI]));
    K.ulang('alas_taji', prismaX([[R * .3, .032], [R * .9, .032], [R * .8, 0], [R * .4, 0]], -.01, .01), lingkar(6, 1, () => [0, yb, 0]), B, lingkar(6, 1, (_, __, t) => [0, 0, (t * 180) / Math.PI]));
    K.ulang('alas_gagang', pipa([[-.08, R * .96, .06], [-.07, R * 1.1, .09], [.07, R * 1.1, .09], [.08, R * .96, .06]], .012), [[0, yb, 0], [0, yb, 0], [0, yb, 0]], BESI, [[0, 0, 0], [0, 0, 120], [0, 0, 240]]);
  }
  K.add('alas_bola', `${bola(r * .85, r * .85, r * .85, 0, yb, zb - .02, 18)} | add(${bubut([[0, zb - .09], [r * 1.5, zb - .09], [r * 1.3, zb - .01], [r * .9, zb], [0, zb - .03]], 22)} | move(0,${yb},0))`, BAJA);
  // kaki dua + ulir dongak + ulir arah
  const X = [0, Q[1] - .04, Q[2] - tinggi * .36];
  K.add('ulir', `${batang(X, Q, .022)} | add(${batang([X[0], X[1], X[2] - .12], [X[0], X[1] + .01, X[2] + tinggi * .16], .034)}) | add(${silinder(.018, lebar * .75, Q[0], Q[1], Q[2], 'x', 12)})`, BAJA);
  engkol(K, 'engkol_arah', lebar * .4 + .03, Q[1], Q[2], .05, 1, .08); engkol(K, 'engkol_dongak', .13, X[1], X[2] + .02, .055, 1, .1);
  DUA.forEach(([sg, d]) => K.add('kaki' + d, `${batang([0, X[1], X[2]], [sg * lebar, X[1] - .12, .06], .021)} | add(${bubut([[0, 0], [.055, 0], [.055, .015], [.025, .05], [.02, .1], [0, .1]], 16)} | move(${f(sg * lebar)},${f(X[1] - .125)},0))`, A));
  K.add('kaki_rantai', pipa(lengkung([[-lebar * .6, X[1] - .07, X[2] * .42], [0, X[1] - .07, X[2] * .3], [lebar * .6, X[1] - .07, X[2] * .42]], 5), .008), BESI);
}

/* ---------- mortir 81 mm modern ---------- laras 1,28 m, berat ±42 kg. Ciri: kerucut peredam ledak di moncong, pangkal bersirip pendingin, alas bundar ringan, kaki K ramping. */
aset('mortir-infanteri-84', { nama: 'Mortir infanteri 81 mm modern', kelompok: RINGAN, acuan: 'M252 / L16 81 mm', tahun: 1984, ukuran: [2.04, 1.52, 1.3], halus: 30 }, K => {
  const c = cat('hijauNato');
  mortirKaki(K, c, { kal: .081, p: 1.22, dongak: 58, zb: .15, alas: { bentuk: 'bundar', r: .275 }, lebar: .34, tinggi: .72, redam: .07 });
  K.add('r_awak_alas', kotak(.62, .42, .02, .82, .35, .011, .004), GAGANG); granatMortir(K, 'r_awak_granat', [[.62, .28, .02], [.76, .42, .02], [.9, .28, .02], [1.02, .43, .02]], .0405, .42);
  K.taruh('r_awak_tabung', [-.75, .75, 0], 25, l => { l.ulang('badan', `${silinder(.055, .5, 0, 0, .06, 'y', 16)}`, [[0, 0, 0], [.125, 0, 0], [.062, 0, .105]], CAT('#565d42')); l.ulang('tutup', silinder(.06, .05, 0, 0, .06, 'y', 16), [[0, -.25, 0], [.125, -.25, 0], [.062, -.25, .105]], HITAM); });
  K.berdiri(-.65, .15, 0, .9, 'juru bidik'); K.berdiri(.6, -.1, 0, 2.4, 'pengisi');
});

/* ---------- mortir 120 mm ---------- laras 1,86 m, dengan kereta tarik dua roda di sampingnya. Ciri: tabung besar, alas bundar besar berusuk, peredam di klem, kereta roda kecil terpisah. */
aset('mortir-berat-38', { nama: 'Mortir berat 120 mm', kelompok: RINGAN, acuan: '120-PM-38 / M120', tahun: 1938, ukuran: [3.67, 2.08, 1.87], halus: 28 }, K => {
  const c = cat('hijauTimur'), [A, B] = c;
  mortirKaki(K, c, { kal: .12, p: 1.86, dongak: 60, yb: .45, zb: .22, alas: { bentuk: 'bundar', r: .5 }, kaki: .6, lebar: .52, tinggi: 1.05, tebal: 1.22 });
  // kereta roda dua di samping kanan
  const X = 1.55, Y = 1.0;
  DUA.forEach(([s, d]) => rodaPadat(K, 'r' + d, s, X + s * .5, Y, .3, .11, { cat: A, n: 6, lubang: .13, ban: .2 }));
  K.add('kereta', `${silinder(.035, .95, X, Y, .3, 'x', 14)} | add(${batang([X - .2, Y - .1, .34], [X - .2, Y + .5, .52], .03)}) | add(${batang([X + .2, Y - .1, .34], [X + .2, Y + .5, .52], .03)}) | add(${kotak(.46, .06, .08, X, Y + .5, .53, .012)}) | add(${kotak(.46, .06, .08, X, Y, .34, .012)}) | add(${batang([X, Y - .02, .33], [X, Y - .95, .1], .032)}) | add(torus(.06,.018,segs=18,rings=8) | move(${X},${f(Y - 1.02)},.1))`, B);
  K.add('r_awak_alas', kotak(.8, .5, .025, -1.15, .75, .013, .004), GAGANG); granatMortir(K, 'r_awak_granat', [[-1.42, .66, .025], [-1.24, .85, .025], [-1.06, .66, .025], [-.88, .85, .025]], .06, .6);
  K.berdiri(-.75, .1, 0, .8, 'juru bidik'); K.berdiri(.8, .25, 0, -2.4, 'pengisi');
});

/* ---------- mortir 240 mm M-240 ---------- laras 5,34 m, berat 4,15 ton, lebar 2,49, tinggi 2,2 m, panjang 6,5 m. Ciri: tabung raksasa di atas roda, diisi dari belakang dengan melipat tabung mendatar, alas bundar besar, busur dongak, rangka huruf A. */
aset('mortir-raksasa-50', { nama: 'Mortir raksasa 240 mm', kelompok: RINGAN, acuan: 'M-240 240 mm', tahun: 1950, ukuran: [3.19, 4.14, 4.79], halus: 26 }, K => {
  const c = cat('hijauTimur2'), [A, B] = c, T = [0, 1.45], D = 58;
  const L = new Sub(), r = .165;
  L.add('tabung', bubutY([[0, -1.15], [r * 1.15, -1.15], [r * 1.3, -1.05], [r * 1.3, -.75], [r, -.65], [r * .92, 3.4], [r * 1.05, 3.42], [r * 1.05, 3.55], [.12, 3.55], [.12, 2.9], [0, 2.9]], 0, 0, 0, 32), A);
  L.ulang('tabung_gelang', bubutY([[r * .9, -.05], [r * 1.18, -.05], [r * 1.18, .05], [r * .9, .05], [r * .9, -.05]], 0, 0, 0, 28), [0, .9, 1.9, 2.8].map(d => [0, -d, 0]), B);
  L.add('ekor', `${bubutY([[0, -1.46], [.06, -1.46], [.09, -1.38], [.09, -1.15], [0, -1.15]], 0, 0, 0, 20)}`, BAJA);
  L.add('engsel_isi', `${silinder(.07, .52, 0, .6, -.16, 'x', 18)} | add(${kotak(.4, .3, .12, 0, .6, -.14, .02)})`, BAJA);
  L.add('poros', silinder(.08, .8, 0, 0, 0, 'x', 20), BAJA);
  L.add('imbang', `${silinder(.06, 1.7, -.24, -.9, .02, 'y', 16)} | add(${silinder(.06, 1.7, .24, -.9, .02, 'y', 16)}) | add(${kotak(.6, .08, .14, 0, -1.72, .02, .02)}) | add(${kotak(.6, .08, .14, 0, -.12, .02, .02)})`, B);
  L.add('mata_tarik', `${bubutY([[0, 3.55], [.14, 3.55], [.14, 3.62], [.05, 3.68], [.05, 3.75], [0, 3.75]], 0, 0, -.0, 20)} | cut(${silinder(.121, .04, 0, -3.56, 0, 'y', 20)}) | add(torus(.075,.024,segs=18,rings=8) | rot(0,90,0) | move(0,-3.82,0))`, BAJA);
  pasangLaras(K, L, [0, ...T], D, [16, 54], { induk: undefined });
  // rangka A + poros roda + busur
  const R = .56, yR = -.1;
  DUA.forEach(([s, d]) => {
    rodaKaret(K, 'f' + d, s, s * 1.02, yR, R, .3, { cat: A });
    K.add('rangka' + d, `${batang([s * .36, 0, 1.45], [s * .55, -.65, .62], .06)} | add(${batang([s * .36, 0, 1.45], [s * .5, .5, .6], .06)}) | add(${batang([s * .55, -.65, .62], [s * .5, .5, .6], .055)}) | add(${bubutX([[0, 0], [.13, 0], [.13, .06], [.08, .1], [0, .1]], s, s * .34, 0, 1.45, 22)})`, B);
    K.add('as' + d, `${silinder(.055, .5, s * .76, yR, R, 'x', 14)} | add(${kotak(.12, .3, .16, s * .54, yR, R, .02)})`, B);
    K.add('batang_alas' + d, batang([s * .5, .5, .6], [s * .16, .76, .24], .05), B);
  });
  K.add('silang', `${silinder(.05, 1.12, 0, -.65, .62, 'x', 14)} | add(${silinder(.05, 1.0, 0, .5, .6, 'x', 14)})`, B);
  K.add('ulir_dongak', `${batang([.0, -.65, .62], [0, -.72, 1.95], .045)} | add(${batang([0, -.65, .62], [0, -.69, 1.3], .075)}) | add(${kotak(.24, .2, .16, 0, -.66, .66, .02)})`, BAJA);
  engkol(K, 'engkol', -.42, -.68, .95, .17, -1, .4); engkol(K, 'engkol_arah', .62, -.5, 1.0, .13, 1, .14);
  K.add('braket', pipa([[-.4, 0, 1.45], [-.58, .02, 1.48], [-.58, .02, 1.58]], .024), B); bidik(K, 'bidik', -.58, .02, 1.56, 1.1);
  // alas bundar besar
  const ya = .79;
  K.add('alas', `${bubut([[0, 0], [.72, 0], [.78, .03], [.78, .07], [.7, .1], [.3, .14], [.2, .24], [.12, .24], [0, .16]], 40)} | move(0,${ya},0)`, B);
  K.ulang('alas_rusuk', prismaX([[.18, .1], [.7, .08], [.62, .15], [.18, .22]], -.014, .014), lingkar(8, 1, () => [0, ya, 0]), A, lingkar(8, 1, (_, __, t) => [0, 0, (t * 180) / Math.PI]));
  // granat 240 di kereta dorong
  K.add('r_awak_kereta', `${kotak(.4, 1.0, .05, 1.75, 1.2, .3, .01)} | add(${pipa([[1.6, 1.65, .32], [1.6, 2.0, .75], [1.9, 2.0, .75], [1.9, 1.65, .32]], .02)}) | add(${kotak(.4, .05, .14, 1.75, .95, .37, .01)}) | add(${kotak(.4, .05, .14, 1.75, 1.4, .37, .01)})`, B);
  DUA.forEach(([s, d]) => K.add('r_awak_kereta_roda' + d, bubutX([[0, -.03], [.15, -.03], [.16, 0], [.15, .03], [0, .03]], s, 1.75 + s * .24, 1.2, .16, 22), KARET));
  K.add('r_awak_kereta_as', silinder(.02, .5, 1.75, 1.2, .16, 'x', 10), BESI); K.add('r_awak_kereta_tiang', kotak(.06, .06, .16, 1.75, 1.2, .22), B);
  granatMortir(K, 'r_awak_granat', [[1.75, 1.95, .52]], .12, 1.45, CAT('#6b7048'), [[90, 0, 0]]);
  K.berdiri(-1.1, .55, 0, .3, 'juru bidik'); K.berdiri(1.0, 1.75, 0, -.5, 'pengisi'); K.berdiri(-1.0, 1.7, 0, .5, 'pengisi');
});

/* ---------- Minenwerfer 25 cm ---------- laras ±0,75 m, berat 768 kg. Ciri: tabung pendek gemuk mendongak di antara dua silinder hentak, dudukan peti baja, dua roda kayu kecil, ranjau besar bersumbu kuningan, papan alas parit. */
aset('mortir-parit-16', { nama: 'Pelontar ranjau parit Perang Dunia I', kelompok: RINGAN, acuan: '25 cm schwerer Minenwerfer', tahun: 1916, ukuran: [2.63, 2.64, 1.54], halus: 28 }, K => {
  const c = cat('abuHijau'), [A, B] = c, T = [.1, .82], D = 50;
  const L = new Sub();
  L.add('tabung', bubutY([[0, -.42], [.1, -.42], [.17, -.36], [.175, -.2], [.165, -.12], [.155, .7], [.175, .72], [.175, .8], [.125, .8], [.125, -.1], [0, -.1]], 0, 0, 0, 34), A);
  L.ulang('gelang', bubutY([[.14, -.02], [.18, -.02], [.18, .02], [.14, .02], [.14, -.02]], 0, 0, 0, 28), [.05, .4].map(d => [0, -d, 0]), B);
  DUA.forEach(([s, d]) => L.add('hentak' + d, bubutY([[0, -.34], [.045, -.34], [.055, -.3], [.055, .42], [.04, .46], [.026, .46], [.026, .56], [0, .56]], s * .235, 0, 0, 18), B));
  L.add('buaian', `${kotak(.6, .1, .13, 0, -.34, -.02, .02)} | add(${kotak(.6, .1, .13, 0, .22, -.02, .02)}) | cut(${silinder(.15, 2, 0, 0, 0, 'y', 26)})`, A);
  L.add('poros', `${silinder(.05, .82, 0, 0, 0, 'x', 18)} | cut(${silinder(.13, 1, 0, 0, 0, 'y', 20)})`, BAJA);
  L.add('busur', prismaX([...deret(10, 150, 9).map(a => [.28 * Math.cos(rad(a)), -.28 * Math.sin(rad(a))]), ...deret(150, 10, 9).map(a => [.23 * Math.cos(rad(a)), -.23 * Math.sin(rad(a))])], -.33, -.3), BAJA);
  pasangLaras(K, L, [0, ...T], D, [25, 5]);
  K.part('menara', [0, .1, .3], 'y', -.21, .21);
  pipi(K, 'r_menara_', [[-.42, .32], [-.36, .5], [-.04, .9], [.24, .9], [.5, .55], [.56, .32]], .35, .035, T, { bahan: A, bahan2: B, lubang: [[-.12, .52, .07], [.28, .52, .07]], rb: .07 });
  K.add('r_menara_lantai', `${kotak(.72, .95, .05, 0, .07, .32, .01)} | add(${silinder(.3, .07, 0, .1, .27, 'z', 28)})`, B);
  engkol(K, 'r_menara_engkol', -.5, .2, .66, .11, -1, .14); engkol(K, 'r_menara_engkol2', .5, -.18, .5, .09, 1, .14);
  K.add('peti', `${prismaX([[-.72, .06], [-.72, .2], [-.5, .24], [.66, .24], [.88, .16], [.88, .06]], -.46, .46)} | bevel(sharp,0.02)`, A);
  K.ulang('peti_paku', silinder(.014, .02, 0, 0, 0, 'x', 6), DUA.flatMap(([s]) => deret(-.6, .75, 9).map(y => [s * .465, y, .12])), BESI);
  DUA.forEach(([s, d]) => { rodaKayu(K, 'f' + d, s, s * .62, .05, .42, { n: 10, w: .06, z: .48 }); K.add('as' + d, silinder(.03, .24, s * .55, .05, .48, 'x', 12), BESI); K.add('siku' + d, kotak(.05, .14, .34, s * .47, .05, .34, .01), B); });
  K.add('papan', `${kotak(1.7, 2.3, .06, 0, .15, .03, .006)}`, KAYU); K.ulang('papan_celah', kotak(1.72, .014, .012), deret(-.75, 1.05, 6).map(y => [0, y, .057]), GAGANG);
  // ranjau: badan silinder berhidung tumpul, sumbu kuningan, pita alur
  const ranjau = (x, y, z, rot, i) => { K.add('r_awak_ranjau' + i, `${bubut([[0, 0], [.09, 0], [.122, .04], [.122, .62], [.1, .76], [.05, .84], [0, .84]], 24)} | rot${P(...rot)} | move${P(x, y, z)}`, CAT('#7a7e70')); K.add('r_awak_ranjau_sumbu' + i, `${bubut([[0, .83], [.05, .83], [.04, .9], [.02, .93], [0, .93]], 14)} | add(${bubut([[.11, .1], [.128, .1], [.128, .14], [.11, .14], [.11, .1]], 24)}) | rot${P(...rot)} | move${P(x, y, z)}`, KUNINGAN); };
  ranjau(1.3, .5, 0, [0, 0, 0], 0); ranjau(1.6, .75, 0, [0, 0, 0], 1); ranjau(1.35, 1.6, .129, [90, 0, 25], 2);
  K.berdiri(-1.05, .5, 0, .6, 'juru bidik'); K.berdiri(.95, -.5, 0, 2.6, 'pengisi');
});

/* =====================================================================================================
   KELUARGA 5: MERIAM PANTAI DALAM KASEMAT
   ===================================================================================================== */
/* ---------- kasemat meriam pantai 1942 ---------- acuan M272 berisi 15 cm TbtsK C/36 (laras 7,16 m); bangunan nyata ±10 × 12 × 5 m.
   Ciri: kubus beton tebal, celah tembak berundak melebar ke luar, bibir atap menjorok, laras kapal panjang menjulur, perisai kotak menutup celah, pintu baja di belakang, timbunan tanah berumput. */
const BETON = M('concrete', hex('#b2ada0'), .95), BETON2 = M('concrete', hex('#98937f'), .95), RUMPUT = M('grass', hex('#7c7d5c'), .95), TANAH = M('soil', hex('#8f7a58'), .95);
const PANTAI = {
  lt: .12, at: 3.4, kiri: 3.3,
  // ruang meriam, lorong, gudang peluru (kiri), gudang isian (kanan); d = susut ke dalam
  ruang: d => [[-3.3, 3.3, -3.2, 2.4], [-.65, .65, 2.8, 7.4], [-3.3, -.95, 2.8, 6.3], [.95, 3.3, 2.8, 6.3]].map(([a, b, p, q], i) => kotak(b - a - 2 * d, q - p - 2 * d, 3.28 - 2 * d, (a + b) / 2, (p + q) / 2, 1.76, 0)),
  pintu: [kotak(1.1, .9, 2.0, 0, 2.6, 1.12), kotak(.9, 1.0, 1.95, -.8, 4.5, 1.095), kotak(.9, 1.0, 1.95, .8, 4.5, 1.095)],
  celah: [kotak(3.5, 1.4, 2.05, 0, -3.5, 1.975), kotak(4.5, 1.4, 2.25, 0, -4.55, 1.975), kotak(5.5, 1.0, 2.5, 0, -4.95, 1.99)],
};
aset('kasemat-meriam-pantai-42', { nama: 'Kasemat meriam pantai', kelompok: RAKSASA, acuan: 'Kasemat M272 dengan meriam 15 cm TbtsK C/36', tahun: 1942, ukuran: [12.63, 16.19, 5.66], halus: 26, buka: ['bukaa', 'bukab'] }, K => {
  const [A, B] = cat('abuLapangan'), BJ = cat('hijauTimur2')[1], T = [-1.2, 1.78];
  const luar = `${prismaX([[-5, 0], [-5, 3.5], [-5.35, 3.55], [-5.35, 4.05], [-4.7, 4.75], [6.9, 4.75], [7.2, 4.5], [7.2, 0]], -4.6, 4.6)} | bevel(sharp,0.05)`;
  // lorong menembus dinding belakang hanya setinggi pintu
  const ruang = K.temp('ruang', PANTAI.ruang(0).reduce((a, b) => `${a} | add(${b})`));
  const isi = K.temp('isi', `${ruang} | cut(${kotak(3, 1.2, 2, 0, 7.4, 3.17)})`);
  K.kulit('beton', luar, [isi, ...PANTAI.pintu, ...PANTAI.celah, kotak(1.6, .5, 2.2, 0, 7.15, 1.2),
    ...DUA.flatMap(([s]) => [kotak(2.4, .5, .3, s * 4.2, -.6, 2.75), kotak(2.4, .3, .3, s * 4.2, 4.6, 2.9)])], { bukaa: kotak(20, 20, 4, 0, 0, 5.4), bukab: kotak(20, 4, 6, 0, -5.2, .4) }, BETON);
  // bekas papan cetakan: garis tipis mendatar + tegak di sisi luar
  DUA.forEach(([s]) => { K.ulang('cetakan', kotak(.02, 10.3, .025, 0, 0, 0), deret(.5, 2.5, 5).map(z => [s * 4.605, 2.0, z]), BETON2); K.ulang('r_bukab_cetakan_sisi', kotak(.02, 1.7, .025, 0, 0, 0), deret(.5, 2.5, 5).map(z => [s * 4.605, -4.1, z]), BETON2); });
  K.ulang('cetakan_belakang', kotak(3.3, .02, .025), deret(.6, 3.0, 5).flatMap(z => [[-2.7, 7.205, z], [2.7, 7.205, z]]), BETON2);
  K.ulang('r_bukab_cetakan', kotak(1.5, .02, .025), deret(.6, 3.0, 5).flatMap(z => [[-3.75, -5.005, z], [3.75, -5.005, z]]), BETON2);
  // atap: rumput & tanah, kait besi, cerobong angin, periskop
  const bukit = (n, [x, y], [a, b, t], r) => { K.add(`r_bukaa_${n}`, `${loftZ([[4.7, lingkar(18, 1, (c, d) => [a * c, b * d])], [4.72 + t * .55, lingkar(18, 1, (c, d) => [a * .78 * c, b * .8 * d])], [4.72 + t, lingkar(18, 1, (c, d) => [a * .4 * c, b * .42 * d])]])} | rot(0,0,${r}) | move(${x},${y},0)`, RUMPUT); };
  bukit('rumput', [-1.6, 1.2], [2.6, 3.4, .3], 8); bukit('rumput', [2.2, 3.6], [2.0, 2.6, .24], -20); bukit('tanah', [2.4, -2.2], [1.8, 1.7, .18], 15);
  K.ulang('r_bukaa_semak', `${bola(.22, .2, .16, 0, 0, .1, 9)} | add(${bola(.15, .16, .13, .18, .1, .07, 8)})`, [[-2.8, -.6, 4.92], [-1.2, 3.1, 4.94], [2.9, 4.6, 4.9], [1.5, 2.6, 4.92], [-.4, .2, 5.0]], M('grass', hex('#6a6d4c'), .95));
  K.ulang('r_bukaa_kait', pipa([[-.12, 0, 0], [-.12, 0, .16], [.12, 0, .16], [.12, 0, 0]], .02), deret(-3.6, 3.6, 7).flatMap(x => [[x, -4.45, 4.74], [x, 6.5, 4.74]]), BESI);
  K.ulang('r_bukaa_cerobong', `${bubut([[0, 0], [.16, 0], [.16, .5], [.3, .52], [.3, .6], [.05, .72], [0, .72]], 20)}`, [[-3.4, 5.4, 4.7], [3.4, .6, 4.7]], BJ);
  K.add('r_bukaa_periskop', `${silinder(.07, .8, .1, 5.6, 5.1, 'z', 14)} | add(${kotak(.18, .2, .22, .1, 5.6, 5.55, .02)})`, BJ); K.add('r_bukaa_periskop_kaca', kotak(.13, .01, .1, .1, 5.495, 5.57), KACA);
  // timbunan tanah berumput di kiri-kanan + undakan pintu belakang + karung pasir
  DUA.forEach(([s, d]) => {
    const g = [[4.55, 0], [6.3, 0], [6.1, .3], [5.3, 1.15], [4.55, 1.7]].map(([x, z]) => [s * x, z]);
    K.add('timbunan' + d, `${prismaY(s > 0 ? g : g.reverse(), -4.2, 5.8)} | cut(${kotak(6, 3, 4, s * 5.5, -5.1, 1.6, 0, [-38, 0, 0])}) | cut(${kotak(6, 3, 4, s * 5.5, 6.9, 1.6, 0, [38, 0, 0])}) | bevel(sharp,0.08)`, RUMPUT);
    K.ulang('semak' + d, `${bola(.26, .24, .2, 0, 0, .1, 9)} | add(${bola(.17, .18, .14, .2, .1, .07, 8)})`, [[s * 5.4, -1.6, 1.05], [s * 5.8, 2.6, .62], [s * 5.1, 3.6, 1.28], [s * 6.0, .3, .4]], M('grass', hex('#6a6d4c'), .95));
  });
  const karung = `${loftZ([[-.09, rrect(.24, .13, .1, .1, 3)], [0, rrect(.28, .16, .12, .12, 3)], [.09, rrect(.24, .13, .1, .1, 3)]])}`;
  K.ulang('karung', karung, [0, 1, 2].flatMap(i => deret(7.55, 9.2 - i * .3, 4 - (i > 1)).flatMap(y => DUA.map(([s]) => [s * 1.35, y + (i % 2) * .22, .1 + i * .19]))), M('sack', hex('#b5a37c'), .95), [0, 1, 2].flatMap(i => deret(0, 1, 4 - (i > 1)).flatMap((_, j) => DUA.map(([s]) => [0, 0, 90 + ((i * 7 + j * 5) % 9) - 4]))));
  K.add('jalan_masuk', `${kotak(1.9, 1.9, .12, 0, 8.1, .06, .02)}`, BETON2);
  // pintu baja kembar di belakang
  DUA.forEach(([s, d], i) => {
    const id = i ? 'pintub' : 'pintua', X = s * .62;
    K.part(id, [X, 6.98, 1.2], 'y', s > 0 ? -1.9 : 0, s > 0 ? 0 : 1.9);
    K.add(`r_${id}_daun`, `${kotak(.6, .05, 2.02, s * .305, 6.98, 1.14, .012)} | add(${kotak(.5, .02, .05, s * .305, 7.01, .5)}) | add(${kotak(.5, .02, .05, s * .305, 7.01, 1.75)})`, BJ);
    K.ulang(`r_${id}_engsel`, `${silinder(.03, .16, 0, 0, 0, 'z', 10)} | add(${kotak(.3, .02, .07, -s * .15, .02, 0)})`, [[X, 7.0, .5], [X, 7.0, 1.75]], BESI);
    K.add(`r_${id}_gagang`, pipa([[s * .09, 7.005, 1.0], [s * .09, 7.06, 1.0], [s * .09, 7.06, 1.25], [s * .09, 7.005, 1.25]], .013), BESI);
    K.ulang(`r_${id}_paku`, silinder(.018, .02, 0, 0, 0, 'y', 7), [.25, .85, 1.4, 2.0].flatMap(z => [[s * .06, 7.01, z], [s * .55, 7.01, z]]), BESI);
  });
  // meriam kapal: tiang + cincin lantai, menara berisi pipi & perisai kotak, laras panjang
  K.add('landasan', `${bubut([[0, .12], [1.0, .12], [1.0, .2], [.85, .24], [.6, .3], [.44, .55], [.4, .95], [0, .95]], 36)} | move(0,${T[0]},0)`, B);
  K.ulang('landasan_baut', silinder(.035, .05, 0, 0, .215, 'z', 6), lingkar(14, .92, (a, b) => [a, T[0] + b, 0]), BESI);
  K.part('menara', [0, T[0], .95], 'y', -.85, .85);
  K.add('r_menara_cincin', `${bubut([[0, .95], [.52, .95], [.56, 1.0], [.52, 1.08], [0, 1.08]], 34)} | move(0,${T[0]},0)`, B);
  pipi(K, 'r_menara_', [[-1.75, 1.08], [-1.6, 1.55], [-1.35, 1.95], [-1.05, 1.95], [-.8, 1.6], [-.65, 1.08]], .34, .06, T, { bahan: A, bahan2: B, lubang: [[-1.2, 1.35, .1]], rb: .12 });
  const kotakPerisai = d => prismaX([[-2.38 + d, .5 - (d ? .1 : 0)], [-2.5 + d, 1.5], [-2.15 + d * .7, 2.75 - d], [-.75 + (d ? .1 : 0), 2.85 - d], [-.75 + (d ? .1 : 0), 2.1], [-1.5 + (d ? .1 : 0), .5 - (d ? .1 : 0)]], -1.36 + d, 1.36 - d);
  K.add('r_menara_perisai', `${kotakPerisai(0)} | cut(${kotakPerisai(.025)}) | cut(${kotak(.7, 1.4, 1.75, 0, -2.4, 2.0)}) | cut(${kotak(.24, 1, .16, -.8, -2.4, 1.98)}) | cut(${kotak(.24, 1, .16, .8, -2.4, 1.98)})`, A);
  K.ulang('r_menara_perisai_baut', silinder(.016, .02, 0, 0, 0, 'x', 6), DUA.flatMap(([s]) => [[-2.3, .7], [-2.35, 1.5], [-2.05, 2.55], [-1.4, 2.68], [-.9, 2.7], [-.9, 2.2], [-1.35, 1.0]].map(([y, z]) => [s * 1.368, y, z])), B);
  DUA.forEach(([s, d]) => K.add('r_menara_siku' + d, `${batang([s * .37, -1.5, 1.2], [s * 1.33, -1.9, 1.1], .035)} | add(${batang([s * .37, -1.2, 1.88], [s * 1.33, -1.6, 2.2], .03)})`, B));
  const L = larasMeriam({ kal: .15, depan: 5.3, belakang: 1.75, rb: .2, rm: .105, tebal: 1.6, rem: 'bibir', remSkala: 1.05, sungsang: 'mendatar', sw: .52, sh: .5, sp: .6, naik: .06, poros: .86, busur: .55, busurX: .24, jaga: .3, catA: A, catB: B,
    buaian: { w: .46, h: .28, z: -.2, dari: -1.0, sampai: 1.75 }, tabung: [[-.14, .3, .085, -.8, 1.5], [.14, .3, .085, -.8, 1.5]], klem: [[.45, .24, .08, .5, .56], [1.5, .22, .08, .46, .52]] });
  pasangLaras(K, L, [0, ...T], 6, [18, 9]);
  DUA.forEach(([s, d]) => {
    kursiTembak(K, 'r_menara_kursi' + d, s * .82, -1.05, .72, [s * .42, -1.1, 1.12], { sandar: .3 }); engkol(K, 'r_menara_roda' + d, s * .62, -1.62, 1.42, .17, s, .24); K.duduk(s * .82, -1.03, .745, 0, s < 0 ? 'juru arah' : 'juru dongak');
    K.add('r_menara_pijak' + d, `${kotak(.4, .4, .03, s * .82, -1.65, .32, .008)} | add(${pipa([[s * .82, -1.05, .62], [s * .82, -1.45, .34], [s * .82, -1.6, .335]], .022)})`, B);
    bidik(K, 'r_menara_bidik' + d, s * .82, -1.72, 1.78, .9); K.add('r_menara_bidik_lengan' + d, batang([s * .37, -1.5, 1.7], [s * .82, -1.72, 1.8], .024), B);
  });
  K.berdiri(.35, 1.4, .12, .1, 'pengisi'); K.berdiri(-1.5, 1.2, .12, .6, 'pembawa peluru'); K.berdiri(2.4, .4, .12, -1.6, 'penerima telepon'); K.berdiri(-1.7, 4.9, .12, -1.57, 'juru gudang'); K.berdiri(1.9, 4.6, .12, 1.57, 'juru gudang'); K.berdiri(0, 5.6, .12, 0, 'penjaga');
  K.D.titik.kamera = [[2.9, 2.55, -2.1, -.6, 1.3, 2.0], [-2.9, 2.5, -.4, .9, 1.4, 1.6], [-1.25, 2.4, -3.0, -2.4, .9, -5.9], [1.2, 2.4, -3.0, 2.6, .9, -5.9]];
});

/* isi kasemat: ruang meriam (rak siap tembak, gerobak peluru, telepon, papan peta, kipas angin tangan), gudang peluru, gudang isian, lorong */
aset('kasemat-meriam-pantai-42-dalam', { nama: 'Isi kasemat meriam pantai', kelompok: RAKSASA, acuan: 'Isi kasemat meriam pantai', tahun: 1942, halus: 20, kotor: .4 }, K => {
  const LT = .12, BJ = cat('hijauTimur2')[1], ABU = CAT('#8b908a'), KAPUR = M('plaster', hex('#e4dfd0'), .95), [S1] = [CAT('#5c6440')];
  // kapur dinding: lapis tipis mengikuti ruang
  K.kulit('kapur', PANTAI.ruang(.002).reduce((a, b) => `${a} | add(${b})`), [...PANTAI.ruang(.016), kotak(20, 20, .3, 0, 1, 0), kotak(3, 1.2, 2, 0, 7.4, 3.17), ...PANTAI.pintu, ...PANTAI.celah, kotak(1.6, 1, 2.2, 0, 7.15, 1.2), ...DUA.flatMap(([s]) => [kotak(2.4, .5, .3, s * 4.2, -.6, 2.75), kotak(2.4, .3, .3, s * 4.2, 4.6, 2.9)])], { bukaa: kotak(20, 20, 4, 0, 0, 5.37), bukab: kotak(20, 4, 6, 0, -5.17, .37) }, KAPUR);
  K.add('lantai_gudang', `${kotak(2.2, 3.3, .04, -2.12, 4.55, .145, .004)} | add(${kotak(2.2, 3.3, .04, 2.12, 4.55, .145, .004)})`, KAYU); K.ulang('lantai_celah', kotak(2.2, .014, .012), DUA.flatMap(([s]) => deret(3.2, 5.9, 9).map(y => [s * 2.12, y, .163])), GAGANG);
  // kusen besi tiap pintu
  K.add('kusen_a', `${kotak(1.2, .06, 2.08, 0, 2.38, 1.14)} | cut(${kotak(1.04, .2, 2.0, 0, 2.38, 1.1)})`, BJ);
  DUA.forEach(([s]) => K.add('kusen_b', `${kotak(.05, 1.1, 2.03, s * .64, 4.5, 1.12)} | cut(${kotak(.2, .94, 1.95, s * .64, 4.5, 1.08)})`, BJ));
  const lampu = (n, x, y, z, ke) => { K.add(`${n}_kap`, `${bubut([[0, .03], [.05, .03], [.14, -.05], [.15, -.05], [.06, .06], [0, .07]], 18)} | move${P(x, y, z)}`, BJ); K.add(`${n}_bohlam`, bola(.045, .045, .06, x, y, z - .03, 12), LAMPU); K.add(`${n}_lengan`, pipa([[x, y, z + .06], [x, y, z + .13], [ke[0], ke[1], z + .13]], .012), BESI); };
  lampu('lampu0', -2.95, -1.2, 2.75, [-3.28, -1.2]); lampu('lampu1', 2.95, .6, 2.75, [3.28, .6]); lampu('lampu2', -2.1, 5.95, 2.7, [-2.1, 6.28]); lampu('lampu3', 2.1, 5.95, 2.7, [2.1, 6.28]); lampu('lampu4', .35, 5.6, 2.7, [.63, 5.6]); lampu('lampu5', -1.7, 2.05, 2.75, [-1.7, 2.38]);
  K.add('kabel_lampu', `${pipa([[-3.27, -2.8, 2.98], [-3.27, 2.3, 2.98]], .012)} | add(${pipa([[3.27, -2.8, 2.98], [3.27, 2.3, 2.98]], .012)}) | add(${pipa([[.63, 2.9, 2.9], [.63, 6.6, 2.9]], .012)})`, HITAM);
  // rak siap tembak di dinding kiri ruang meriam: granat 150 mm berdiri dalam dua tingkat bersekat
  const rakGranat = (x, y, n, rz) => K.taruh('rak_siap', [x, y, LT], rz, l => {
    const w = n * .21 + .1;
    l.add('rangka', `${kotak(w, .3, .05, 0, 0, .06, .005)} | add(${kotak(w, .3, .04, 0, 0, .92, .005)}) | add(${kotak(.05, .3, 1.75, -w / 2, 0, .9)}) | add(${kotak(.05, .3, 1.75, w / 2, 0, .9)}) | add(${kotak(w, .03, .06, 0, -.15, .42)}) | add(${kotak(w, .03, .06, 0, -.15, 1.28)}) | add(${kotak(w, .02, .06, 0, .14, .42)}) | add(${kotak(w, .02, .06, 0, .14, 1.28)})`, GAGANG);
    granatTitik(l, 'granat', deret(-(n - 1) * .105, (n - 1) * .105, n).flatMap(v => [[v, 0, .085], [v, 0, .94]]), .075, .68, S1);
  });
  rakGranat(-3.1, -.2, 7, 90); rakGranat(-3.1, 1.55, 6, 90);
  // kaleng isian siap pakai di dinding kanan belakang
  const kaleng = (n, titik, putar) => { K.ulang(`${n}_badan`, bubut([[0, 0], [.095, 0], [.095, .02], [.09, .03], [.09, .8], [.095, .81], [.095, .86], [.04, .87], [0, .87]], 16), titik, CAT('#8b8f7c'), putar); K.ulang(`${n}_gagang`, pipa([[-.04, 0, .86], [-.04, 0, .91], [.04, 0, .91], [.04, 0, .86]], .009), titik, BESI, putar); };
  kaleng('isian_siap', deret(1.2, 2.2, 5).flatMap(y => [[3.15, y, LT], [2.93, y + .1, LT]]));
  // gerobak peluru
  K.taruh('gerobak', [-1.15, 1.75, LT], 12, l => {
    l.add('rangka', `${kotak(.5, 1.05, .05, 0, 0, .3, .008)} | add(${pipa([[-.2, .5, .32], [-.2, .85, .85], [.2, .85, .85], [.2, .5, .32]], .02)}) | add(${kotak(.05, 1.0, .12, -.22, 0, .37)}) | add(${kotak(.05, 1.0, .12, .22, 0, .37)})`, ABU);
    l.ulang('roda', `${bubut([[0, -.03], [.13, -.03], [.14, 0], [.13, .03], [0, .03]], 18)} | rot(0,90,0)`, [[-.27, -.35, .14], [.27, -.35, .14], [-.27, .35, .14], [.27, .35, .14]], KARET); l.ulang('as', silinder(.018, .56, 0, 0, 0, 'x', 8), [[0, -.35, .14], [0, .35, .14]], BESI); l.ulang('tiang', kotak(.06, .06, .16), [[-.18, -.35, .21], [.18, -.35, .21], [-.18, .35, .21], [.18, .35, .21]], ABU);
    granatTitik(l, 'granat', [[-.1, .34, .4], [.1, .34, .4]], .075, .68, S1, [[90, 0, 0], [90, 0, 0]]);
  });
  // katrol & rel di langit-langit (ikut atap)
  K.add('r_bukaa_rel', `${kotak(.1, 4.6, .03, -1.5, -.1, 3.36)} | add(${kotak(.03, 4.6, .12, -1.5, -.1, 3.29)}) | add(${kotak(.1, 4.6, .03, -1.5, -.1, 3.22)})`, ABU);
  K.add('r_bukaa_katrol', `${kotak(.16, .24, .14, -1.5, .9, 3.13, .02)} | add(${silinder(.09, .1, -1.5, .9, 2.98, 'x', 18)}) | add(${pipa([[-1.5, .82, 2.97], [-1.5, .82, 2.2]], .01)}) | add(${pipa([[-1.5, .98, 2.97], [-1.5, .98, 1.9]], .01)}) | add(${pipa([[-1.5, .82, 2.2], [-1.5, .75, 2.1], [-1.5, .82, 2.02], [-1.5, .88, 2.08]], .016)})`, BESI);
  // sudut telepon: meja, bangku, telepon lapangan/radio, peta dinding, jam tanpa angka
  K.taruh('meja', [2.85, -.3, LT], -90, l => {
    l.add('papan', kotak(1.1, .6, .04, 0, 0, .76, .008), KAYU); l.ulang('kaki', kotak(.05, .05, .74), [[-.5, -.25, .37], [.5, -.25, .37], [-.5, .25, .37], [.5, .25, .37]], GAGANG); l.add('palang', kotak(1.0, .03, .06, 0, .25, .3), GAGANG);
    l.add('telepon', `${kotak(.24, .16, .12, -.32, .08, .84, .015)} | add(${pipa([[-.44, .08, .93], [-.42, .08, .96], [-.22, .08, .96], [-.2, .08, .93]], .022)}) | add(${silinder(.012, .08, -.18, .06, .84, 'x', 8)})`, HITAM);
    l.add('buku', kotak(.22, .28, .03, .1, -.05, .795, .004), M('paper', hex('#d9cda8'), .9)); l.add('mug', `${bubut([[0, 0], [.04, 0], [.04, .09], [.034, .09], [.034, .012], [0, .012]], 14)} | move(.4,-.1,.78)`, M('zinc', hex('#c9cbc6'), .5, .3));
  });
  K.taruh('radio', [3.05, -.68, .905], -90, radio({ dua: false }), .8);
  K.add('bangku', `${kotak(.34, .34, .05, 2.15, -.3, .57, .01)} | add(${kotak(.05, .05, .45, 2.03, -.42, .345)}) | add(${kotak(.05, .05, .45, 2.27, -.42, .345)}) | add(${kotak(.05, .05, .45, 2.03, -.18, .345)}) | add(${kotak(.05, .05, .45, 2.27, -.18, .345)})`, GAGANG);
  K.add('peta_papan', kotak(.03, 1.1, .75, 3.27, -1.9, 1.95, .006), GAGANG); K.add('peta_kertas', kotak(.012, 1.0, .66, 3.25, -1.9, 1.95), M('paper', hex('#ded3ac'), .9)); K.add('peta_laut', kotak(.006, .46, .62, 3.243, -2.15, 1.95), M('paper', hex('#8fb0b5'), .9));
  K.ulang('peta_garis', 'torus(.12,.006,segs=20,rings=5) | rot(0,90,0)', [[3.24, -1.75, 1.95], [3.24, -1.6, 2.1]], CAT('#a5382a'));
  // kipas angin tangan berpipa (ventilator pelindung) di dinding belakang kanan
  K.taruh('kipas', [2.1, 2.2, LT], 180, l => { l.add('rumah', `${bubutX([[0, -.12], [.24, -.12], [.26, -.08], [.26, .08], [.24, .12], [0, .12]], 1, 0, .0, 1.05, 24)} | add(${kotak(.18, .16, .9, 0, 0, .45, .015)}) | add(${kotak(.3, .24, .05, 0, 0, .03, .01)})`, BJ); l.add('pipa', pipa(lengkung([[0, -.02, 1.28], [0, -.02, 1.9], [0, -.05, 2.55], [.5, -.05, 2.7], [1.0, -.05, 2.7]], 4), .075), ABU); l.add('engkol', `${batang([.12, 0, 1.05], [.2, 0, 1.05], .016)} | add(${batang([.2, 0, 1.05], [.2, .22, 1.2], .014)}) | add(${silinder(.02, .14, .27, .22, 1.2, 'x', 10)})`, BAJA); });
  // sikat & pelantak di dinding, ember, pemadam, jaket & helm
  K.ulang('pelantak', `${silinder(.02, 2.2, 0, 0, 1.2, 'z', 8)} | add(${silinder(.07, .16, 0, 0, 2.28, 'z', 14)})`, [[-3.18, -2.2, LT], [-3.18, -2.45, LT]], GAGANG); K.ulang('pelantak_kait', kotak(.1, .5, .04), [[-3.23, -2.32, .9], [-3.23, -2.32, 1.9]], BESI);
  K.add('ember', `${bubut([[0, 0], [.12, 0], [.16, .3], [.15, .3], [.11, .015], [0, .015]], 18)} | add(${pipa([[-.155, 0, .28], [-.13, 0, .4], [.13, 0, .4], [.155, 0, .28]], .007)}) | move(-2.95,-2.85,${LT})`, M('zinc', hex('#a4a8a4'), .5, .4));
  K.taruh('pemadam', [1.05, 2.28, .75], 180, pemadam()); K.taruh('ransel', [-2.6, 2.2, 1.2], 180, ransel());
  K.taruh('senapan0', [-.52, 3.4, LT], 90, senapan()); K.taruh('senapan1', [-.52, 3.65, LT], 90, senapan());
  // lorong: pipa udara + kabel
  K.add('lorong_pipa', `${pipa([[-.52, 2.86, 3.1], [-.52, 6.7, 3.1]], .07)}`, ABU); K.ulang('lorong_klem', kotak(.18, .04, .2), deret(3.2, 6.4, 4).map(y => [-.55, y, 3.12]), BESI);
  // gudang peluru (kiri): rak kayu tiga tingkat, granat rebah menghadap dinding
  const rak = (n, x, s, y0, y1, isi) => { const zs = [LT + .1, 1.0, 1.85], d = y1 - y0, ym = (y0 + y1) / 2; K.add(`${n}_rangka`, zs.map(z => kotak(.72, d, .05, x, ym, z, .004)).concat([y0, ym, y1].flatMap(y => [kotak(.06, .06, 2.45, x - .33, y, 1.35), kotak(.06, .06, 2.45, x + .33, y, 1.35)])).reduce((a, b) => `${a} | add(${b})`), GAGANG); isi(zs, d, ym); };
  rak('rak_a', -2.9, 1, 2.95, 6.1, (zs, d, ym) => { const t = [], r = []; zs.forEach(z => { deret(ym - d / 2 + .16, ym + d / 2 - .16, 15).forEach((y, i) => { if (Math.abs(y - ym) > .07) { t.push([-3.23, y, z + .025 + .078]); r.push([0, 90, 0]); } }); deret(ym - d / 2 + .27, ym + d / 2 - .27, 14).forEach(y => { if (Math.abs(y - ym) > .1) { t.push([-3.23, y, z + .025 + .078 + .15]); r.push([0, 90, 0]); } }); }); granatTitik(K, 'granat_gudang', t, .075, .66, S1, r); });
  K.taruh('peti_sumbu', [-1.3, 5.7, .165], 0, l => { l.ulang('peti', `${kotak(.5, .36, .24, 0, 0, .12, .01)} | add(${kotak(.52, .38, .03, 0, 0, .245, .006)})`, [[0, 0, 0], [0, 0, .265], [.0, .02, .53]], KAYU, [[0, 0, 0], [0, 0, 6], [0, 0, -5]]); l.ulang('kait', kotak(.06, .02, .07), [[0, -.19, .2], [0, -.19, .47], [0, -.17, .73]], BESI); });
  K.add('papan_catat', `${kotak(.5, .03, .4, -1.75, 6.26, 1.75, .006)}`, GAGANG); K.add('papan_kertas', `${kotak(.4, .01, .3, -1.75, 6.24, 1.75)}`, M('paper', hex('#ded3ac'), .9));
  // gudang isian (kanan): kaleng rebah bertumpuk sarang lebah dalam rak
  rak('rak_b', 2.88, 1, 2.95, 6.1, (zs, d, ym) => { const t = []; zs.forEach(z => { deret(ym - d / 2 + .18, ym + d / 2 - .18, 14).forEach(y => { if (Math.abs(y - ym) > .1) t.push([2.47, y, z + .025 + .097]); }); deret(ym - d / 2 + .285, ym + d / 2 - .285, 13).forEach(y => { if (Math.abs(y - ym) > .06) t.push([2.47, y, z + .025 + .097 + .17]); }); }); kaleng('isian_gudang', t, t.map(() => [0, 90, 0])); });
  K.ulang('meja_timbang', kotak(.5, .7, .04, 0, 0, 0, .006), [[1.35, 5.85, .85]], KAYU); K.ulang('meja_timbang_kaki', kotak(.05, .05, .7), [[1.15, 5.55, .5], [1.55, 5.55, .5], [1.15, 6.15, .5], [1.55, 6.15, .5]], GAGANG);
  kaleng('isian_meja', [[1.3, 5.7, .87]]);
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-artileri.mjs', ASET);
