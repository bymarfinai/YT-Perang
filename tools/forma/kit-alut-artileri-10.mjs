// Kit alutsista: meriam dan howitzer tarik negara lain 1873–1945 (yang belum ada di kit-alut-artileri.mjs), termasuk yang dipakai KNIL, Jepang, dan Inggris di Indonesia.
// Pose diam: siap tembak (ekor terbuka, laras mendongak). `ukuran` = [lebar, panjang, tinggi] kotak luar pada pose itu termasuk peluru di sekitarnya; ukuran nyata tipe acuannya (panjang laras, roda) ada di komentar tiap aset.
// Pakai: node tools/forma/kit-alut-artileri-10.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci>. Catatan: qa/alutsista/kit-alut-artileri-negara-lain.md
import {
  Sub, pendaftar, cat, W, KUNINGAN, BAJA, larasMeriam, pasangLaras, rodaKayu, rodaPadat, rodaKaret, perisai, pipi, ekor, engkol, bidik, kursiTembak, granatTitik, perbekalan, dongkrak, batang, rad,
  kotak, silinder, bola, pipa, prismaX, prismaY, prismaZ, pita, bubut, bubutX, bubutY, loftZ, deret, lingkar, lengkung, DUA, CAT, KARET, BESI, BAJA_TUA, HITAM, SENJATA, KROM, KACA, LAMPU, KAYU, GAGANG, KANVAS, KULIT, TALI,
  radio, pemadam, senapan, ransel, f, M, hex, P, pts2, cr, rrect, tulis,
} from './kit-alut-artileri-alat.mjs';
const { ASET, DATA, aset } = pendaftar();
export { DATA };
const LAMA = 'Meriam dan howitzer sampai 1945', ANTITANK = 'Meriam antitank', RAKSASA = 'Meriam raksasa dan pantai', GUNUNG = 'Mortir dan meriam ringan';

/* ---------- ALAT (salinan dari kit-alut-artileri.mjs yang tidak diekspor di sana) ---------- */
export function duaRoda(K, { c: [A, B], T, dongak, laras, naik, arah = 25, as, py = 0, alas = [.24, .5, .62], pp, ek, roda, bodi = [.5, .9, .16], engkolan = [[-1, .1, -.1], [-1, .4, -.26]], bidikan = [-1, .02, .2], re = .11 }) {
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
export const awak = (K, x, y, ryl = 0) => { K.berdiri(-x, y, 0, ryl, 'juru bidik'); K.berdiri(x + .1, y + .55, 0, -.4, 'pengisi'); K.berdiri(-x - .75, y + 1.3, 0, .3, 'komandan'); };
export function keretaSilang(K, [A, B], { dp, bl, z = .55, w = .34, h = .22, samping, r = .5, roda, tarik = 1 }) {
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
export const cincinBidik = (K, n, x, y, z, r = .1) => K.add(n, `torus(${f(r)},0.007,segs=22,rings=5) | rot(90,0,0) | move${P(x, y, z)} | add(torus(${f(r * .5)},0.005,segs=16,rings=5) | rot(90,0,0) | move${P(x, y, z)}) | add(${kotak(r * 2, .006, .008, x, y, z)}) | add(${kotak(.008, .006, r * 2, x, y, z)}) | add(${silinder(.009, .1, x, y, z - r - .045, 'z', 6)})`, SENJATA);
export function mortirKaki(K, [A, B], { kal, p, dongak, yb = .3, zb, alas, kaki = .62, lebar = .3, tebal = 1.2, redam = 0, tinggi }) {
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
export function granatMortir(K, n, titik, r, h, bahan = CAT('#6b7048'), putar) {
  K.ulang(`${n}_badan`, bubut([[0, h * .3], [r * .35, h * .3], [r * .8, h * .42], [r, h * .58], [r, h * .66], [r * .86, h * .82], [r * .4, h * .93], [0, h * .93]], 16), titik, bahan, putar);
  K.ulang(`${n}_sumbu`, bubut([[0, h * .92], [r * .42, h * .92], [r * .3, h * .97], [r * .1, h], [0, h]], 12), titik, KUNINGAN, putar);
  K.ulang(`${n}_ekor`, `${silinder(r * .24, h * .32, 0, 0, h * .17, 'z', 10)} | add(${kotak(r * 1.7, .006, h * .16, 0, 0, h * .09)}) | add(${kotak(.006, r * 1.7, h * .16, 0, 0, h * .09)})`, titik, SENJATA, putar);
}
export function tabungTanpaTolak({ kal, depan, belakang, r, kamar, corong, lubang = 0, catA, catB }) {
  const L = new Sub(), k = kal / 2, [rk, p0, p1] = kamar;                       // kamar = [jari, dari, sampai] jarak ke belakang
  L.add('tabung', bubutY([[0, -p0], [r * 1.12, -p0], [r * 1.12, -p0 + .06], [r, -p0 + .08], [r, depan - .07], [r * 1.12, depan - .055], [r * 1.12, depan], [k, depan], [k, depan - .4], [0, depan - .4]], 0, 0, 0, 26), catA);
  L.add('kamar', bubutY([[0, -p1], [rk * .8, -p1], [rk, -p1 + .05], [rk, -p0 - .1], [r * 1.05, -p0 + .02], [0, -p0 + .02]], 0, 0, 0, 28), catB);
  if (lubang) { const n = 14, dd = deret(p0 + .16, p1 - .1, lubang), t = dd.flatMap((d, i) => Array.from({ length: n }, (_, j) => [d, (360 / n) * (j + (i % 2) / 2)])); L.ulang('kamar_lubang', silinder(rk * .11, .02, 0, 0, 0, 'z', 8), t.map(([d, a]) => [rk * .995 * Math.sin(rad(a)), d, rk * .995 * Math.cos(rad(a))]), HITAM, t.map(([, a]) => [0, a, 0])); }
  L.add('corong', bubutY([[rk * .45, -p1 - corong[1]], [corong[0], -p1 - corong[1]], [corong[0] * .96, -p1 - corong[1] + .03], [rk * .62, -p1 - .05], [rk * .85, -p1 + .02], [rk * .3, -p1 + .02], [rk * .45, -p1 - .06], [corong[0] * .85, -p1 - corong[1] + .01]], 0, 0, 0, 26), catB);
  L.add('corong_lubang', silinder(rk * .42, .03, 0, p1 + .03, 0, 'y', 20), HITAM);
  L.add('tuas_sungsang', `${pipa([[rk * .9, p1 - .02, 0], [rk * 1.35, p1 + .02, rk * .3], [rk * 1.5, p1 + .02, rk * 1.0]], .014)} | add(${bola(.026, .026, .026, rk * 1.5, p1 + .02, rk * 1.05, 10)})`, BAJA);
  return L;
}
export function mesinBantu(K, x, y, z, w, d, h, [A, B], { sopir = 0 } = {}) {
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
const gabung3 = p => p.reduce((a, b) => `${a} | add(${b})`);
/** ekor kotak tunggal */
const ekorTunggal = (K, [A, B], y, z, p, o = {}) => ekor(K, 'ekor_', 1, [0, y, z], p, { sudut: 0, h0: .22, h1: .13, w: .3, w1: .2, zu: .13, sekop: { w: .42, h: .32, miring: 24 }, bahan: A, bahan2: B, mata: .07, engsel: .05, ...o });
const baut6 = (x, z0, z1) => [[x, z0], [x, (z0 + z1) / 2], [x, z1]];
/** hijau-kuning kaki Jepang */
const JP = [CAT('#8a8250', .75), CAT('#736c40', .75)];

/* ---------- 7,5 cm Krupp C/73 ---------- laras ±2,0 m, roda kayu Ø 1,4 (perkiraan). Ciri: laras baja polos tanpa peredam hentakan, kereta pipi baja mengecil ke ekor, roda kayu tinggi, tanpa perisai. */
aset('meriam-kolonial-73', { nama: 'Meriam lapangan kolonial 1873', kelompok: LAMA, acuan: 'Krupp 7,5 cm C/73 (kelas meriam KNIL di Aceh; ukuran perkiraan)', tahun: 1873, ukuran: [2.99, 3.79, 1.4], halus: 28 }, K => {
  const c = [CAT('#5d6a5c', .8), CAT('#48534a', .8)], [A, B] = c, R = .7;
  duaRoda(K, { c, T: [-.02, 1.02], dongak: 7, naik: [12, 14], arah: 1, as: [0, R, 1.42], alas: [.08, .62, .68], bodi: [.24, .3, .08], laras: { kal: .075, depan: 1.36, belakang: .66, rb: .105, rm: .062, tebal: .4, rem: 'bibir', remSkala: .8, sungsang: 'mendatar', sw: .27, sh: .24, sp: .3, poros: .4, larasCat: CAT('#6b5a34', .45, .6), catB: CAT('#5c4c2b', .5, .6), cincin: [[.42, .108, .03], [.0, .118, .04]] },
    pp: { garis: [[-.26, .66], [-.16, .98], [-.02, 1.08], [.12, 1.0], [.5, .66]], jarak: .17, t: .03, rb: .06, lubang: [] }, roda: (K, s, d) => rodaKayu(K, 'f' + d, s, s * .76, 0, R, { n: 12, w: .08 }), engkolan: [[1, .3, -.2]], bidikan: null, re: .09 });
  ekorTunggal(K, c, .1, .64, 1.85, { h0: .24, w: .37, w1: .16, sekop: null, mata: .08, rusuk: 3 }); K.add('ulir_dongak', `${silinder(.03, .34, 0, .46, .82, 'z', 12)} | add(${silinder(.08, .02, 0, .46, .78, 'z', 14)})`, BAJA);
  DUA.forEach(([s, d]) => K.add('kursi_as' + d, `${kotak(.3, .26, .04, s * .44, 0, .86, .01)} | add(${pipa([[s * .3, .1, .88], [s * .3, .1, 1.04], [s * .58, .1, 1.04], [s * .58, .1, .88]], .012)}) | add(${kotak(.05, .1, .14, s * .44, 0, .78, .006)})`, KAYU));
  K.add('r_awak_ember', `${bubut([[0, 0], [.12, 0], [.15, .26], [.135, .26], [.11, .02], [0, .02]], 18)} | move(-1.05,.9,0)`, KAYU); awak(K, .75, 1.0); perbekalan(K, 1.0, 1.4, 12, { r: .0375, h: .2, n: 4, berdiri: 4, pelantak: 1.9 });
});
/* ---------- 75 mm Tipe 38 ---------- laras 2,29 m (L/31), roda kayu Ø 1,4. Ciri: ekor rangka terbuka yang memberi ruang sungsang, perisai datar rendah, buaian kotak panjang di bawah laras. */
aset('meriam-lapangan-jepang-05', { nama: 'Meriam lapangan Jepang 1905', kelompok: LAMA, acuan: 'Tipe 38 75 mm (diperbaiki)', tahun: 1905, ukuran: [2.61, 4.33, 1.53], halus: 28 }, K => {
  const c = JP, [A, B] = c, R = .7;
  duaRoda(K, { c, T: [-.05, .98], dongak: 14, naik: [28, 22], arah: 4, as: [0, R, 1.42], alas: [.12, .6, .68], bodi: [.3, .4, .1], laras: { kal: .075, depan: 1.62, belakang: .66, rb: .078, rm: .052, tebal: .5, rem: 'bibir', remSkala: .8, sungsang: 'mendatar', sw: .2, sh: .19, sp: .24, naik: .08, poros: .4, buaian: { w: .17, h: .15, z: -.06, dari: -.5, sampai: 1.28 } },
    pp: { garis: [[-.24, .66], [-.16, .94], [-.04, 1.05], [.1, .98], [.3, .66]], jarak: .15, t: .028, rb: .055 }, roda: (K, s, d) => rodaKayu(K, 'f' + d, s, s * .755, 0, R, { n: 12, cat: A }), engkolan: [[-1, .26, -.14], [1, .3, -.12]], re: .09, bidikan: [-1, .04, .16] });
  DUA.forEach(([s, d]) => ekor(K, `ekor${d}_`, s, [s * .2, .08, .62], 2.35, { sudut: -3.2, h0: .18, h1: .12, w: .07, zu: .13, sekop: null, bahan: A, bahan2: B, rusuk: 3, gagang: s > 0 ? 0 : 0, engsel: .035 })); K.add('ekor_palang', gabung3([[1.0, .42], [1.7, .28]].map(([y, z]) => kotak(.4, .08, .08, 0, y, z, .01))), B); K.add('ekor_sekop', `${kotak(.5, .03, .34, 0, 2.42, .17, .008)} | add(${kotak(.26, .2, .1, 0, 2.34, .16, .01)})`, B); K.add('ekor_mata', 'torus(.07,.02,segs=18,rings=8) | move(0,2.55,.2)', BAJA);
  perisai(K, 'perisai_', [[0, .5], [.58, .5], [.62, .6], [.62, 1.32], [.54, 1.4], [0, 1.4]], { y: -.24, miring: 8, celah: [.13, .78, 1.41], lubang: [[-.32, 1.2, .1, .07]], bahan: A, bahan2: B, baut: [...baut6(.56, .62, 1.3), [.24, .58], [.24, 1.34]] }); awak(K, .75, .9); perbekalan(K, 1.0, 1.7, 10, { r: .0375, h: .3, n: 4, berdiri: 3, selongsong: .29 });
});
/* ---------- 75 mm Tipe 94 ---------- laras 1,56 m, roda Ø 0,96. Ciri: meriam gunung yang bisa dibongkar 11 beban; ekor belah tipis, perisai kecil berlipat, buaian lebih panjang dari laras. */
aset('meriam-gunung-jepang-34', { nama: 'Meriam gunung Jepang 1934', kelompok: LAMA, acuan: 'Tipe 94 75 mm', tahun: 1934, ukuran: [2.23, 3.1, 1.24], halus: 28 }, K => {
  const c = JP, [A, B] = c, R = .48;
  duaRoda(K, { c, T: [-.02, .78], dongak: 20, naik: [25, 28], arah: 20, as: [0, R, 1.02], alas: [.15, .5, .56], bodi: [.34, .4, .1], laras: { kal: .075, depan: 1.0, belakang: .56, rb: .072, rm: .05, tebal: .36, rem: null, sungsang: 'mendatar', sw: .19, sh: .18, sp: .22, naik: .07, poros: .36, buaian: { w: .16, h: .14, z: -.055, dari: -.42, sampai: 1.12 }, tabung: [[0, .09, .03, -.3, .3]] },
    pp: { garis: [[-.2, .55], [-.12, .76], [0, .85], [.1, .78], [.24, .55]], jarak: .14, t: .024, rb: .05 }, ek: { x: .15, y: .12, z: .44, p: 1.9, sudut: 26, h0: .11, h1: .07, w: .09, zu: .1, rusuk: 4, sekop: { w: .24, h: .32, miring: 8, sirip: 0 } },
    roda: (K, s, d) => rodaKayu(K, 'f' + d, s, s * .57, 0, R, { n: 10, w: .06, cat: B }), engkolan: [[-1, .2, -.08], [1, .22, -.1]], re: .075, bidikan: [-1, 0, .13] });
  perisai(K, 'r_menara_perisai_', [[0, .55], [.4, .55], [.48, .62], [.48, 1.06], [.36, 1.16], [0, 1.16]], { y: -.3, miring: 14, t: .01, celah: [.12, .62, 1.17], bahan: A, bahan2: B, baut: [...baut6(.42, .64, 1.04), [.2, 1.1]] }); awak(K, .7, .7); perbekalan(K, .15, 1.6, 6, { r: .0375, h: .28, n: 4, berdiri: 3, selongsong: .19 });
});
/* ---------- 70 mm Tipe 92 ---------- laras 0,79 m, lebar 0,91, roda Ø 0,7. Ciri: meriam batalion mungil: laras pendek gemuk, roda baja berlubang di poros engkol, kaki pipa melengkung, perisai seperempat. */
aset('howitzer-batalion-jepang-32', { nama: 'Meriam batalion mungil Jepang 1932', kelompok: LAMA, acuan: 'Tipe 92 70 mm', tahun: 1932, ukuran: [1.52, 2.17, 1.04], halus: 28 }, K => {
  const c = JP, [A, B] = c, R = .35;
  duaRoda(K, { c, T: [-.02, .62], dongak: 28, naik: [42, 36], arah: 22, as: [0, R, .7], alas: [.13, .4, .46], bodi: [.28, .3, .08], laras: { kal: .07, depan: .47, belakang: .3, rb: .062, rm: .05, tebal: .2, rem: null, sungsang: 'ulir', sw: .16, sh: .16, sp: .15, naik: .05, poros: .3, buaian: { w: .13, h: .11, z: -.04, dari: -.2, sampai: .4 } },
    pp: { garis: [[-.16, .45], [-.09, .6], [0, .68], [.09, .62], [.18, .45]], jarak: .11, t: .02, rb: .042 }, ek: { x: .12, y: .08, z: .34, p: 1.25, sudut: 20, h0: .075, h1: .06, w: .075, zu: .09, bulat: true, rusuk: 2, sekop: { w: .22, h: .2, miring: 16, sirip: 0 }, gagang: 1 },
    roda: (K, s, d) => rodaPadat(K, 'f' + d, s, s * .41, 0, R, .08, { cat: B, n: 8, lubang: .13, ban: .05, karet: BESI }), engkolan: [[-1, .13, -.04], [1, .15, -.05]], re: .055, bidikan: [-1, 0, .1] });
  perisai(K, 'r_menara_perisai_', [[0, .4], [.27, .4], [.33, .46], [.33, .8], [.25, .88], [0, .88]], { y: -.24, miring: 10, t: .008, celah: [.1, .5, .89], bahan: A, bahan2: B, baut: baut6(.28, .48, .78) }); K.berdiri(-.65, .5, 0, .5, 'juru bidik'); K.berdiri(.62, .8, 0, -.5, 'pengisi'); perbekalan(K, .1, 1.35, 6, { r: .035, h: .24, n: 4, berdiri: 4, selongsong: .12 });
});
/* ---------- 105 mm Tipe 91 ---------- laras 2,54 m, roda kayu Ø 1,3. Ciri: howitzer ringan ekor belah panjang, perisai lebar bertepi miring, laras polos di atas buaian. */
aset('howitzer-jepang-31', { nama: 'Howitzer lapangan Jepang 1931', kelompok: LAMA, acuan: 'Tipe 91 105 mm', tahun: 1931, ukuran: [3.13, 4.25, 1.9], halus: 28 }, K => {
  const c = JP, [A, B] = c, R = .64;
  duaRoda(K, { c, T: [.02, 1.02], dongak: 25, naik: [20, 30], arah: 22, as: [0, R, 1.5], alas: [.22, .62, .7], bodi: [.5, .55, .15], laras: { kal: .105, depan: 1.74, belakang: .8, rb: .112, rm: .074, tebal: .55, rem: null, sungsang: 'ulir', sw: .28, sh: .27, sp: .28, naik: .09, poros: .52, busur: .38, busurX: .12, buaian: { w: .23, h: .17, z: -.09, dari: -.6, sampai: 1.35 }, klem: [[1.3, .08, .06, .19, .22]] },
    pp: { garis: [[-.32, .68], [-.22, .96], [-.04, 1.12], [.14, 1.06], [.4, .68]], jarak: .22, t: .035, rb: .07 }, ek: { x: .24, y: .22, z: .54, p: 2.6, sudut: 26, h0: .18, h1: .12, w: .12, zu: .14, sekop: { w: .34, h: .4, miring: 12 } }, roda: (K, s, d) => rodaKayu(K, 'f' + d, s, s * .8, 0, R, { n: 12, cat: A }), engkolan: [[-1, .26, -.1], [1, .3, -.14]], bidikan: [-1, .02, .2] });
  perisai(K, 'r_menara_perisai_', [[0, .7], [.5, .7], [.62, .82], [.62, 1.38], [.46, 1.58], [0, 1.58]], { y: -.36, miring: 16, celah: [.17, .8, 1.59], lubang: [[-.4, 1.3, .1, .08]], bahan: A, bahan2: B, baut: [...baut6(.55, .86, 1.34), [.26, 1.5], [.42, 1.52]] }); awak(K, .8, .9); perbekalan(K, .15, 2.2, 6, { r: .0525, h: .42, n: 3, berdiri: 4, selongsong: .24 });
});
/* ---------- 37 mm Tipe 94 ---------- laras 1,71 m, lebar 1,19, roda Ø 0,78. Ciri: sangat rendah, perisai miring lebar dua lipatan, roda baja berlubang, sekop dipukul palu. */
aset('meriam-antitank-jepang-34', { nama: 'Meriam antitank ringan Jepang 1934', kelompok: ANTITANK, acuan: 'Tipe 94 37 mm', tahun: 1934, ukuran: [2.1, 3.37, 1.01], halus: 28 }, K => {
  const c = JP, [A, B] = c, R = .39;
  duaRoda(K, { c, T: [-.02, .6], dongak: 4, naik: [23, 13], arah: 30, as: [0, R, .94], alas: [.14, .4, .46], bodi: [.3, .34, .08], laras: { kal: .037, depan: 1.24, belakang: .47, rb: .044, rm: .028, tebal: .3, rem: 'bibir', remSkala: .8, sungsang: 'mendatar', sw: .15, sh: .14, sp: .17, naik: .04, poros: .28, buaian: { w: .12, h: .1, z: -.045, dari: -.4, sampai: .72 } },
    pp: { garis: [[-.18, .45], [-.1, .6], [0, .67], [.1, .6], [.2, .45]], jarak: .115, t: .02, rb: .04 }, ek: { x: .13, y: .1, z: .36, p: 1.7, sudut: 28, h0: .08, h1: .06, w: .07, zu: .08, rusuk: 3, sekop: { w: .22, h: .3, miring: 6, sirip: 0 } }, roda: (K, s, d) => rodaPadat(K, 'f' + d, s, s * .53, 0, R, .08, { cat: B, n: 10, lubang: .1, ban: .06, karet: BESI }), engkolan: [[-1, .18, -.05], [-1, .3, -.1]], re: .06, bidikan: [-1, 0, .09] });
  perisai(K, 'r_menara_perisai_', [[0, .4], [.4, .4], [.55, .48], [.55, .72], [.42, .9], [.14, .94], [0, .94]], { y: -.28, miring: 34, t: .009, celah: [.09, .5, .82], lubang: [[-.24, .78, .08, .05]], bahan: A, bahan2: B, baut: [...baut6(.48, .5, .72), [.22, .86]] }); K.berdiri(-.65, .7, 0, .2, 'juru bidik'); K.berdiri(.6, 1.0, 0, -.4, 'pengisi'); perbekalan(K, .1, 1.7, 5, { r: .0185, h: .1, n: 6, berdiri: 6, selongsong: .13 });
});
/* ---------- 47 mm Tipe 1 ---------- laras 2,53 m, roda karet Ø 0,86. Ciri: laras panjang ramping, perisai rendah bertepi atas bergelombang, roda karet di suspensi pegas. */
aset('meriam-antitank-jepang-42', { nama: 'Meriam antitank Jepang 1942', kelompok: ANTITANK, acuan: 'Tipe 1 47 mm', tahun: 1942, ukuran: [2.83, 4.31, 1.18], halus: 28 }, K => {
  const c = JP, [A, B] = c, R = .43;
  duaRoda(K, { c, T: [-.02, .74], dongak: 4, naik: [15, 14], arah: 30, as: [0, R, 1.26], alas: [.18, .48, .55], bodi: [.42, .42, .1], laras: { kal: .047, depan: 1.88, belakang: .65, rb: .062, rm: .036, tebal: .6, rem: 'bibir', remSkala: .7, sungsang: 'mendatar', sw: .19, sh: .19, sp: .24, naik: .05, poros: .38, jaga: .16, buaian: { w: .16, h: .13, z: -.06, dari: -.5, sampai: 1.1 } },
    pp: { garis: [[-.24, .53], [-.15, .72], [0, .82], [.14, .76], [.28, .53]], jarak: .15, t: .026, rb: .05 }, ek: { x: .17, y: .14, z: .42, p: 2.3, sudut: 28, h0: .12, h1: .08, w: .1, zu: .1, sekop: { w: .3, h: .3, miring: 14 } }, roda: (K, s, d) => rodaKaret(K, 'f' + d, s, s * .7, 0, R, .15, { cat: B, mur: 6 }), engkolan: [[-1, .22, -.06], [-1, .38, -.12]], re: .075, bidikan: [-1, 0, .12] });
  perisai(K, 'r_menara_perisai_', [[0, .46], [.5, .46], [.74, .54], [.74, .82], [.6, .98], [.42, .96], [.26, 1.06], [0, 1.06]], { y: -.34, miring: 28, t: .012, celah: [.11, .6, .94], lubang: [[-.28, .88, .1, .06]], bahan: A, bahan2: B, baut: [...baut6(.66, .58, .8), [.34, .9], [.2, .54]] }); awak(K, .8, .8); perbekalan(K, .15, 2.0, 6, { r: .0235, h: .16, n: 5, berdiri: 5, selongsong: .28 });
});
/* ---------- 75 mm Bofors L/20 ---------- laras 1,5 m, roda Ø 0,9 (sebagian perkiraan). Ciri: meriam gunung KNIL: ekor kotak bisa dilipat, perisai bersegi delapan, laras pendek di atas buaian tinggi, roda cakram baja. */
aset('meriam-gunung-hindia-34', { nama: 'Meriam gunung tentara Hindia 1934', kelompok: LAMA, acuan: 'Bofors 75 mm L/20 M.34 (KNIL; ukuran sebagian perkiraan)', tahun: 1934, ukuran: [2.18, 3.04, 1.32], halus: 28 }, K => {
  const c = cat('hijauTimur2'), [A, B] = c, R = .46;
  duaRoda(K, { c, T: [-.02, .84], dongak: 16, naik: [34, 26], arah: 4, as: [0, R, .9], alas: [.12, .54, .6], bodi: [.34, .4, .12], laras: { kal: .075, depan: .98, belakang: .52, rb: .08, rm: .056, tebal: .4, rem: null, sungsang: 'mendatar', sw: .21, sh: .2, sp: .22, naik: .1, poros: .36, buaian: { w: .19, h: .17, z: -.06, dari: -.4, sampai: .92 }, tabung: [[0, .11, .04, -.3, .55]], klem: [[.75, .06, .05, .15, .19]] },
    pp: { garis: [[-.22, .58], [-.14, .82], [0, .92], [.12, .84], [.28, .58]], jarak: .15, t: .026, rb: .055 }, roda: (K, s, d) => rodaPadat(K, 'f' + d, s, s * .52, 0, R, .1, { cat: A, n: 6, lubang: .16, ban: .07 }), engkolan: [[-1, .22, -.08], [1, .24, -.1]], re: .08, bidikan: [-1, .02, .16] });
  ekorTunggal(K, c, .12, .52, 1.75, { h0: .18, w: .3, w1: .18, sekop: { w: .36, h: .3, miring: 20 } }); perisai(K, 'r_menara_perisai_', [[0, .52], [.36, .52], [.5, .66], [.5, 1.08], [.34, 1.28], [0, 1.28]], { y: -.32, miring: 12, t: .01, celah: [.13, .62, 1.29], bahan: A, bahan2: B, baut: [...baut6(.44, .7, 1.04), [.24, 1.2], [.26, .58]] }); awak(K, .7, .7); perbekalan(K, .85, 1.3, 10, { r: .0375, h: .28, n: 3, berdiri: 4, selongsong: .18 });
});
/* ---------- 47 mm Böhler ---------- laras 1,68 m, lebar 0,99, roda Ø 0,78 bisa dilepas. Ciri: tanpa perisai, badan telanjang rendah, kaki pipa panjang, kaki ketiga di depan. */
aset('meriam-antitank-austria-35', { nama: 'Meriam antitank tanpa perisai 1935', kelompok: ANTITANK, acuan: 'Böhler 47 mm M35 (dipakai KNIL)', tahun: 1935, ukuran: [2.3, 3.34, 1.04], halus: 28 }, K => {
  const c = cat('hijauTimur2'), [A, B] = c, R = .39;
  duaRoda(K, { c, T: [-.04, .62], dongak: 7, naik: [49, 17], arah: 31, as: [0, R, .84], alas: [.15, .42, .48], bodi: [.32, .4, .09], laras: { kal: .047, depan: 1.14, belakang: .54, rb: .056, rm: .036, tebal: .36, rem: 'bibir', remSkala: 1.2, sungsang: 'mendatar', sw: .18, sh: .17, sp: .2, naik: .05, poros: .32, jaga: .14, buaian: { w: .15, h: .13, z: -.05, dari: -.42, sampai: .8 } },
    pp: { garis: [[-.2, .47], [-.12, .62], [0, .7], [.1, .64], [.22, .47]], jarak: .13, t: .024, rb: .045 }, ek: { x: .14, y: .12, z: .36, p: 1.75, sudut: 30, h0: .085, h1: .07, w: .08, zu: .09, bulat: true, rusuk: 3, sekop: { w: .24, h: .26, miring: 14, sirip: 0 } }, roda: (K, s, d) => rodaPadat(K, 'f' + d, s, s * .46, 0, R, .1, { cat: A, n: 8, lubang: .11, ban: .12 }), engkolan: [[-1, .2, -.05], [1, .22, -.05]], re: .07, bidikan: [-1, 0, .1] });
  K.add('kaki_depan', `${batang([0, -.2, .4], [0, -.5, .06], .03)} | add(${kotak(.2, .16, .025, 0, -.52, .03, .008)}) | add(${kotak(.1, .12, .12, 0, -.18, .4, .01)})`, B); K.berdiri(-.65, .6, 0, .2, 'juru bidik'); K.berdiri(.6, .9, 0, -.4, 'pengisi'); perbekalan(K, .15, 1.7, 5, { r: .0235, h: .15, n: 5, berdiri: 5, selongsong: .22 });
});
/* ---------- QF 3.7 inci ---------- 94 mm, laras 1,19 m, roda Ø 1,2. Ciri: laras pendek gemuk dengan tabung peredam menonjol jauh di depan, perisai besar bersegi, ekor belah ramping; dipakai divisi India di Jawa 1945–1946. */
aset('howitzer-gunung-inggris-17', { nama: 'Howitzer gunung Inggris 1917', kelompok: LAMA, acuan: 'QF 3.7 inci Mk I (dipakai pasukan Inggris-India)', tahun: 1917, ukuran: [2.25, 3.2, 1.48], halus: 28 }, K => {
  const c = cat('perunggu'), [A, B] = c, R = .6;
  duaRoda(K, { c, T: [0, .92], dongak: 24, naik: [16, 29], arah: 20, as: [0, R, 1.12], alas: [.18, .58, .65], bodi: [.4, .44, .12], laras: { kal: .094, depan: .74, belakang: .45, rb: .1, rm: .082, tebal: .3, rem: null, sungsang: 'ulir', sw: .25, sh: .24, sp: .22, naik: .1, poros: .46, buaian: { w: .2, h: .16, z: -.07, dari: -.35, sampai: .7 }, tabung: [[0, -.08, .07, -.3, 1.05]] },
    pp: { garis: [[-.24, .63], [-.15, .88], [0, 1.0], [.12, .94], [.3, .63]], jarak: .18, t: .03, rb: .06 }, ek: { x: .19, y: .16, z: .5, p: 2.05, sudut: 22, h0: .13, h1: .1, w: .1, zu: .12, sekop: { w: .3, h: .36, miring: 14 } }, roda: (K, s, d) => rodaKayu(K, 'f' + d, s, s * .62, 0, R, { n: 12, cat: A }), engkolan: [[-1, .24, -.1], [1, .26, -.12]], re: .085, bidikan: [-1, 0, .2] });
  perisai(K, 'r_menara_perisai_', [[0, .6], [.4, .6], [.52, .7], [.52, 1.3], [.4, 1.48], [0, 1.48]], { y: -.3, miring: 6, celah: [.16, .7, 1.49], lubang: [[-.32, 1.24, .1, .1]], bahan: A, bahan2: B, baut: [...baut6(.46, .74, 1.28), [.24, 1.42]] }); awak(K, .75, .8); perbekalan(K, .1, 1.8, 6, { r: .047, h: .34, n: 3, berdiri: 4, selongsong: .1 });
});
/* ---------- 75 mm M1A1 ---------- laras 1,2 m, roda karet Ø 0,8. Ciri: laras pendek diapit rumah luncur bersegi atas-bawah, ekor kotak berlubang tiga, tanpa perisai; juga dipakai TNI. */
aset('howitzer-gunung-amerika-40', { nama: 'Howitzer gunung Amerika 1940', kelompok: LAMA, acuan: 'M1A1 75 mm pada kereta M8 (juga dipakai Belanda dan TNI)', tahun: 1940, ukuran: [2.28, 2.92, 1.2], halus: 28 }, K => {
  const c = cat('zaitun'), [A, B] = c, R = .4;
  duaRoda(K, { c, T: [.04, .72], dongak: 18, naik: [27, 23], arah: 3, as: [0, R, 1.0], alas: [.12, .48, .54], bodi: [.32, .5, .12], laras: { kal: .075, depan: .82, belakang: .38, rb: .07, rm: .056, tebal: .4, rem: null, sungsang: 'mendatar', sw: .2, sh: .19, sp: .2, naik: .1, poros: .32, buaian: { w: .19, h: .14, z: -.08, dari: -.34, sampai: .74 }, klem: [[.62, .1, 0, .2, .2], [-.05, .11, .02, .21, .23]], busur: .22, busurX: .07 },
    pp: { garis: [[-.16, .52], [-.1, .7], [.02, .82], [.14, .76], [.3, .52]], jarak: .15, t: .026, rb: .05 }, roda: (K, s, d) => rodaKaret(K, 'f' + d, s, s * .56, 0, R, .16, { cat: A }), engkolan: [[-1, .22, -.06], [1, .24, -.1]], re: .08, bidikan: [-1, .02, .16] });
 DUA.forEach(([s, d]) => K.add('ekor' + d, `${prismaX([[.1, .42], [.1, .6], [.9, .5], [2.0, .2], [2.0, .08], [.9, .3]], s * .16 - .014, s * .16 + .014)}${[[.5, .47, .07], [.85, .4, .06], [1.2, .32, .05]].map(([y, z, r]) => ` | cut(${silinder(r, .2, s * .16, y, z, 'x', 16)})`).join('')}`, A)); K.add('ekor_tutup', `${kotak(.32, .5, .02, 0, 1.55, .325, .006, [-15, 0, 0])} | add(${kotak(.32, .06, .08, 0, .3, .52, .01)}) | add(${kotak(.32, .06, .06, 0, 1.0, .38, .01)}) | add(${kotak(.32, .06, .1, 0, 1.98, .14, .01)})`, B); K.add('ekor_sekop', `${kotak(.46, .026, .3, 0, 2.03, .15, .008, [16, 0, 0])}`, B); K.add('ekor_mata', `torus(.06,.018,segs=18,rings=8) | move(0,2.12,.22)`, BAJA); K.add('ekor_gagang', pipa([[-.14, 1.8, .24], [-.42, 1.84, .24], [-.42, 1.9, .24], [.42, 1.9, .24], [.42, 1.84, .24], [.14, 1.8, .24]], .015), BESI);
  awak(K, .7, .7); perbekalan(K, .85, 1.2, 10, { r: .0375, h: .28, n: 4, berdiri: 4, selongsong: .2 });
});
/* ---------- 7,5 cm leIG 18 ---------- laras 0,89 m, lebar 1,6, roda Ø 0,9. Ciri: laras tersembunyi di balok persegi panjang yang ujung belakangnya terangkat saat diisi, perisai lebar, ekor kotak. */
aset('meriam-infanteri-jerman-32', { nama: 'Meriam infanteri ringan Jerman 1932', kelompok: LAMA, acuan: '7,5 cm leIG 18', tahun: 1932, ukuran: [2.42, 2.41, 1.2], halus: 28 }, K => {
  const c = cat('abuLapangan'), [A, B] = c, R = .45;
  duaRoda(K, { c, T: [.02, .74], dongak: 16, naik: [56, 26], arah: 6, as: [0, R, 1.24], alas: [.14, .48, .55], bodi: [.36, .44, .12], laras: { kal: .075, depan: .58, belakang: .3, rb: .06, rm: .054, tebal: .3, rem: null, sungsang: null, naik: .06, poros: .34, buaian: { w: .19, h: .12, z: -.1, dari: -.34, sampai: .5 } },
    pp: { garis: [[-.2, .53], [-.12, .72], [0, .82], [.12, .76], [.26, .53]], jarak: .145, t: .026, rb: .05 }, roda: (K, s, d) => rodaPadat(K, 'f' + d, s, s * .7, 0, R, .11, { cat: A, n: 8, lubang: .12, ban: .1 }), engkolan: [[-1, .2, -.06], [-1, .34, -.16]], re: .075, bidikan: [-1, 0, .14] });
  const L = new Sub(); L.add('balok', `${kotak(.17, .8, .17, 0, .02, .06, .02)} | cut(${silinder(.0375, 2, 0, 0, .06, 'y', 18)})`, A); L.ulang('balok_pita', kotak(.185, .04, .185, 0, 0, .06, .02), [[0, -.3, 0], [0, .1, 0], [0, .34, 0]], B); L.add('balok_tuas', pipa([[.08, .3, .06], [.16, .32, .06], [.17, .36, .18]], .013), BAJA); K.tempel(L, 'r_laras_', [0, .02, .74], [-16, 0, 0]);
  ekorTunggal(K, c, .1, .46, 1.55, { h0: .17, w: .28, w1: .2, sekop: { w: .42, h: .3, miring: 18 } }); perisai(K, 'perisai_', [[0, .4], [.46, .4], [.62, .5], [.62, .92], [.48, 1.1], [0, 1.1]], { y: -.26, miring: 18, t: .01, celah: [.14, .52, 1.0], lubang: [[-.28, .96, .1, .06]], bahan: A, bahan2: B, baut: [...baut6(.55, .54, .9), [.26, 1.04]] }); awak(K, .75, .7); perbekalan(K, .9, 1.2, 10, { r: .0375, h: .3, n: 3, berdiri: 4 });
});
/* ---------- 18-pounder ---------- 83,8 mm, laras 2,46 m, roda Ø 1,42. Ciri: tabung pemulih berlilit tali di ATAS laras, ekor tiang tunggal, perisai lebar, roda kayu besar; meriam utama Inggris Perang Dunia I. */
aset('meriam-lapangan-inggris-04', { nama: 'Meriam lapangan Inggris 1904', kelompok: LAMA, acuan: 'Ordnance QF 18-pounder', tahun: 1904, ukuran: [2.69, 4.46, 1.58], halus: 28 }, K => {
  const c = cat('khaki'), [A, B] = c, R = .71;
  duaRoda(K, { c, T: [-.06, 1.04], dongak: 9, naik: [7, 14], arah: 4, as: [0, R, 1.5], alas: [.12, .64, .72], bodi: [.3, .42, .1], laras: { kal: .0838, depan: 1.7, belakang: .76, rb: .088, rm: .06, tebal: .6, rem: 'bibir', remSkala: .8, sungsang: 'ulir', sw: .21, sh: .2, sp: .22, naik: .04, poros: .4, tabung: [[0, .15, .062, -.35, 1.12, TALI]], klem: [[1.1, .09, .05, .16, .26], [.2, .1, .05, .19, .28], [-.35, .1, .05, .19, .28]], buaian: { w: .17, h: .08, z: -.09, dari: -.4, sampai: 1.0 } },
    pp: { garis: [[-.26, .7], [-.16, 1.0], [-.04, 1.1], [.1, 1.02], [.34, .7]], jarak: .15, t: .028, rb: .06 }, roda: (K, s, d) => rodaKayu(K, 'f' + d, s, s * .78, 0, R, { n: 12, cat: A }), engkolan: [[-1, .3, -.14], [1, .3, -.14]], re: .09, bidikan: [-1, .05, .16] });
  ekorTunggal(K, c, .1, .66, 2.3, { bulat: true, h0: .15, h1: .12, w: .15, w1: .13, zu: .13, sekop: { w: .4, h: .3, miring: 24 }, rusuk: 3 }); perisai(K, 'perisai_', [[0, .56], [.6, .56], [.68, .64], [.68, 1.5], [.6, 1.58], [0, 1.58]], { y: -.24, miring: 6, celah: [.13, .86, 1.36], lubang: [[-.34, 1.32, .11, .08]], bahan: A, bahan2: B, baut: [...baut6(.62, .68, 1.48), [.3, 1.52], [.3, .62]], rusuk: [[.4, .6, .4, 1.54]] }); DUA.forEach(([s, d]) => { kursiTembak(K, 'kursi' + d, s * .36, .72, .64, [s * .06, .6, .58], { sandar: 0, w: .28 }); K.duduk(s * .36, .74, .665, 0, s < 0 ? 'juru bidik' : 'juru tutup'); }); K.berdiri(.35, 1.8, 0, -.2, 'pengisi'); perbekalan(K, 1.0, 1.7, 12, { r: .042, h: .3, n: 4, berdiri: 3, selongsong: .29 });
});
/* ---------- 155 mm C17S ---------- laras 2,33 m (L/15), roda Ø 1,33. Ciri: laras pendek di atas balok luncur besar bersegi, moncong berbibir terompet, ekor kotak melengkung, perisai lengkung tinggi. */
aset('howitzer-prancis-17', { nama: 'Howitzer berat Prancis 1917', kelompok: LAMA, acuan: 'Canon de 155 C mle 1917 Schneider', tahun: 1917, ukuran: [3.23, 4.56, 2.07], halus: 28 }, K => {
  const c = cat('abuBiru', .72), [A, B] = c, R = .665;
  duaRoda(K, { c, T: [.04, 1.14], dongak: 24, naik: [18, 24], arah: 3, as: [0, R, 1.6], alas: [.2, .7, .78], bodi: [.5, .7, .18], laras: { kal: .155, depan: 1.4, belakang: .93, rb: .14, rm: .112, tebal: .7, rem: 'bibir', remSkala: 1.0, sungsang: 'ulir', sw: .34, sh: .32, sp: .3, naik: .16, poros: .56, busur: .46, busurX: .13, buaian: { w: .38, h: .26, z: -.06, dari: -.8, sampai: 1.12 } },
    pp: { garis: [[-.4, .76], [-.26, 1.1], [0, 1.28], [.22, 1.2], [.52, .76]], jarak: .26, t: .04, rb: .08, lubang: [[-.02, .95, .08]] }, roda: (K, s, d) => rodaKayu(K, 'f' + d, s, s * .88, 0, R, { n: 12, w: .12, cat: A }), engkolan: [[-1, .32, -.14], [1, .36, -.18]], re: .12, bidikan: [-1, .04, .28] });
  ekorTunggal(K, c, .2, .68, 2.7, { h0: .34, h1: .2, w: .5, w1: .32, zu: .18, sekop: { w: .7, h: .44, miring: 24 }, peti: 0 }); perisai(K, 'perisai_', [[0, .7], [.62, .7], [.72, .82], [.72, 1.62], [.56, 1.86], [0, 1.86]], { y: -.36, miring: 14, celah: [.24, .84, 1.87], lubang: [[-.46, 1.5, .12, .1]], bahan: A, bahan2: B, baut: [...baut6(.66, .86, 1.58), [.34, 1.8], [.52, 1.8]], rusuk: [[.4, .74, .4, 1.8]] }); awak(K, .85, 1.0); perbekalan(K, 1.05, 2.0, 12, { r: .0775, h: .56, n: 3, berdiri: 3, pelantak: 1.8 });
});
/* ---------- 100 mm Škoda vz. 14 ---------- laras 1,93 m (L/19), roda Ø 1,3. Ciri: laras pendek berbuaian penuh, perisai lebar dengan bibir atas lipat, ekor kotak berpelana. */
aset('howitzer-austria-14', { nama: 'Howitzer lapangan Austria-Hungaria 1914', kelompok: LAMA, acuan: 'Škoda 10 cm vz. 14', tahun: 1914, ukuran: [2.88, 3.76, 1.67], halus: 28 }, K => {
  const c = cat('abuHijau'), [A, B] = c, R = .65;
  duaRoda(K, { c, T: [0, 1.0], dongak: 22, naik: [26, 29], arah: 3, as: [0, R, 1.48], alas: [.14, .62, .7], bodi: [.36, .5, .12], laras: { kal: .1, depan: 1.2, belakang: .73, rb: .1, rm: .076, tebal: .5, rem: 'bibir', remSkala: .8, sungsang: 'mendatar', sw: .26, sh: .24, sp: .26, naik: .1, poros: .44, buaian: { w: .23, h: .19, z: -.08, dari: -.6, sampai: 1.12 } },
    pp: { garis: [[-.28, .68], [-.18, .96], [0, 1.1], [.14, 1.04], [.4, .68]], jarak: .18, t: .03, rb: .065 }, roda: (K, s, d) => rodaKayu(K, 'f' + d, s, s * .78, 0, R, { n: 12, w: .085 }), engkolan: [[-1, .28, -.12], [1, .3, -.14]], re: .1, bidikan: [-1, .02, .2] });
  ekorTunggal(K, c, .12, .64, 2.2, { h0: .26, w: .36, w1: .22, peti: 0, sekop: { w: .54, h: .36, miring: 24 } }); perisai(K, 'perisai_', [[0, .52], [.6, .52], [.66, .6], [.66, 1.36], [0, 1.36]], { y: -.3, miring: 10, celah: [.17, .72, 1.37], lubang: [[-.38, 1.22, .11, .08]], bahan: A, bahan2: B, baut: [...baut6(.6, .64, 1.3), [.3, 1.3], [.3, .58]] }); perisai(K, 'perisai_atas_', [[.18, 1.36], [.66, 1.36], [.6, 1.58], [.18, 1.58]].map(([x, z]) => [x, z]), { y: -.16, miring: 34, bahan: B, celah: [.19, 1.2, 1.7] }); awak(K, .8, .9); perbekalan(K, 1.0, 1.7, 12, { r: .05, h: .38, n: 3, berdiri: 4, selongsong: .18 });
});
/* ---------- BL 5.5 inci ---------- 140 mm, laras 4,36 m, roda karet Ø 1,2. Ciri: dua "tanduk" pegas penyeimbang tegak di kiri-kanan laras, ekor belah kekar, tanpa perisai. */
aset('meriam-sedang-inggris-41', { nama: 'Meriam sedang bertanduk Inggris 1941', kelompok: LAMA, acuan: 'BL 5.5 inci Mk 3', tahun: 1941, ukuran: [4.36, 7.19, 2.96], halus: 28 }, K => {
  const c = cat('zaitunTua'), [A, B] = c, R = .6;
  duaRoda(K, { c, T: [.14, 1.26], dongak: 26, naik: [19, 31], arah: 30, as: [0, R, 1.9], alas: [.34, .76, .86], bodi: [.75, .9, .22], laras: { kal: .14, depan: 3.3, belakang: 1.06, rb: .155, rm: .096, tebal: 1.1, rem: 'bibir', remSkala: .8, sungsang: 'ulir', sw: .38, sh: .38, sp: .36, naik: .1, poros: .74, busur: .5, busurX: .18, buaian: { w: .32, h: .24, z: -.17, dari: -.8, sampai: 1.7 }, tabung: [[0, -.33, .07, -.6, 1.3]], cincin: [[2.0, .135, .04]] },
    pp: { garis: [[-.36, .84], [-.24, 1.12], [.04, 1.4], [.26, 1.38], [.6, .98], [.66, .84]], jarak: .31, t: .05, rb: .1, lubang: [[-.02, 1.06, .09]] }, ek: { x: .36, y: .4, z: .58, p: 3.2, sudut: 28, h0: .28, h1: .19, w: .2, zu: .18, rusuk: 5, peti: 1, sekop: { w: .6, h: .5, miring: 18 } }, roda: (K, s, d) => rodaKaret(K, 'f' + d, s, s * 1.0, 0, R, .3, { cat: A }), engkolan: [[-1, .3, -.1], [1, .34, -.14]], re: .14, bidikan: [-1, .06, .28] });
  DUA.forEach(([s, d]) => { K.add('r_menara_tanduk' + d, `${bubut([[0, 0], [.1, 0], [.11, .04], [.11, 1.42], [.09, 1.5], [.05, 1.54], [0, 1.54]], 20)} | rot(8,0,0) | move(${s * .47},-.18,.94)`, B); K.ulang('r_menara_tanduk_pita' + d, bubut([[.09, 0], [.122, 0], [.122, .05], [.09, .05], [.09, 0]], 20), [.2, .7, 1.2].map(q => [s * .47, -.18 - q * .139, .94 + q * .99]), A, [.2, .7, 1.2].map(() => [8, 0, 0])); K.add('r_menara_tanduk_siku' + d, `${kotak(.2, .22, .12, s * .4, -.18, .92, .015)}`, B); }); awak(K, .95, 1.1); perbekalan(K, .1, 3.2, 5, { r: .07, h: .56, n: 3, berdiri: 4, pelantak: 2.0 });
});
/* ---------- 45 mm M-42 ---------- laras 3,09 m (L/68,6), roda Ø 0,8. Ciri: laras sangat panjang dan kurus, perisai datar tinggi berbahu, roda baja berban karet, ekor belah pipa. */
aset('meriam-antitank-soviet-42', { nama: 'Meriam antitank laras panjang Soviet 1942', kelompok: ANTITANK, acuan: '45 mm M-42', tahun: 1942, ukuran: [2.59, 4.66, 1.18], halus: 28 }, K => {
  const c = cat('hijauTimur'), [A, B] = c, R = .41;
  duaRoda(K, { c, T: [-.04, .74], dongak: 4, naik: [21, 12], arah: 30, as: [0, R, 1.2], alas: [.17, .48, .55], bodi: [.4, .4, .1], laras: { kal: .045, depan: 2.45, belakang: .64, rb: .06, rm: .033, tebal: .6, rem: null, sungsang: 'baji', sw: .18, sh: .2, sp: .22, naik: .06, poros: .36, jaga: .14, buaian: { w: .14, h: .13, z: -.06, dari: -.46, sampai: .92 } },
    pp: { garis: [[-.22, .53], [-.14, .72], [0, .82], [.12, .76], [.26, .53]], jarak: .14, t: .026, rb: .05 }, ek: { x: .16, y: .13, z: .42, p: 2.0, sudut: 29, h0: .1, h1: .08, w: .1, zu: .1, bulat: true, rusuk: 3, sekop: { w: .3, h: .28, miring: 16 } }, roda: (K, s, d) => rodaPadat(K, 'f' + d, s, s * .68, 0, R, .13, { cat: A, n: 8, lubang: .13, ban: .22 }), engkolan: [[-1, .22, -.06], [-1, .36, -.12]], re: .075, bidikan: [-1, 0, .12] });
  perisai(K, 'r_menara_perisai_', [[0, .44], [.48, .44], [.7, .56], [.7, .86], [.52, 1.1], [.3, 1.18], [0, 1.18]], { y: -.32, miring: 18, t: .012, celah: [.1, .6, .98], lubang: [[-.26, 1.0, .11, .07]], bahan: A, bahan2: B, baut: [...baut6(.62, .6, .84), [.26, 1.1], [.24, .52]] }); awak(K, .75, .8); perbekalan(K, .15, 1.8, 5, { r: .0225, h: .16, n: 5, berdiri: 5, selongsong: .31 });
});
/* ---------- 8,8 cm PaK 43 ---------- laras 6,28 m (L/71), kereta silang. Ciri: meriam sangat panjang di atas kaki silang rendah, perisai baji lebar rendah, rem moncong dua sekat. */
aset('meriam-antitank-silang-43', { nama: 'Meriam antitank berat kaki silang 1943', kelompok: ANTITANK, acuan: '8,8 cm PaK 43', tahun: 1943, ukuran: [3.32, 7.21, 1.67], halus: 26 }, K => {
  const c = cat('kuningTua'), [A, B] = c, T = [.2, 1.04]; keretaSilang(K, c, { dp: 1.7, bl: 1.7, z: .5, w: .42, h: .22, samping: 1.5, r: .5, tarik: 0 }); K.part('menara', [0, 0, .5], 'y', -3.14, 3.14); K.add('r_menara_piring', `${bubut([[0, .505], [.62, .505], [.62, .57], [0, .57]], 36)}`, B); pipi(K, 'r_menara_', [[-.44, .57], [-.3, .9], [.08, 1.18], [.34, 1.16], [.54, .9], [.6, .57]], .28, .045, T, { bahan: A, bahan2: B, rb: .09, lubang: [[.12, .8, .08]] });
  pasangLaras(K, larasMeriam({ kal: .088, depan: 4.75, belakang: 1.25, rb: .125, rm: .066, tebal: 1.4, rem: 'ganda', remSkala: 1.05, sungsang: 'baji', sw: .34, sh: .36, sp: .4, naik: .06, poros: .66, jaga: .3, catA: A, catB: B, buaian: { w: .3, h: .2, z: -.14, dari: -.8, sampai: 1.7 }, tabung: [[0, .2, .06, -.4, 1.5]], cincin: [[2.6, .105, .04]] }), [0, ...T], 5, [35, 13]);
  perisai(K, 'r_menara_perisai_', [[0, .56], [.7, .56], [1.1, .68], [1.1, 1.16], [.78, 1.56], [0, 1.56]], { y: -.62, miring: 32, celah: [.24, .7, 1.4], lubang: [[-.5, 1.36, .16, .1]], bahan: A, bahan2: B, baut: [...baut6(1.0, .74, 1.1), [.4, .64], [.4, 1.48], [.7, 1.48]], rusuk: [[.6, .62, .6, 1.5]] }); DUA.forEach(([s, d]) => { engkol(K, 'r_menara_roda' + d, s * .46, .18, .92, .12, s, .16); }); kursiTembak(K, 'r_menara_kursi', -.56, .72, .74, [-.26, .5, .62], { sandar: .26 }); K.duduk(-.56, .74, .765, 0, 'juru bidik'); K.add('r_menara_braket', pipa([[-.28, .16, 1.1], [-.42, .16, 1.12], [-.42, .16, 1.24]], .018), B); bidik(K, 'r_menara_bidik', -.42, .16, 1.24); K.berdiri(.6, 1.35, 0, -.2, 'pengisi'); K.berdiri(-1.5, 1.9, 0, .4, 'komandan'); perbekalan(K, 1.15, 1.7, -15, { r: .044, h: .38, n: 3, berdiri: 0, selongsong: .82 });
});
/* ---------- 203 mm B-4 ---------- laras 5,09 m (L/25), kereta bawah rantai. Ciri: howitzer raksasa di atas dua rantai baja lebar, ekor kotak besar, laras tebal bertingkat, derek peluru di belakang. */
aset('howitzer-raksasa-rantai-31', { nama: 'Howitzer raksasa beralas rantai Soviet 1931', kelompok: RAKSASA, acuan: '203 mm B-4', tahun: 1931, ukuran: [4.06, 7.44, 4.08], halus: 24 }, K => {
  const c = cat('hijauTimur'), [A, B] = c;
  duaRoda(K, { c, T: [.3, 2.0], dongak: 30, naik: [28, 28], arah: 4, as: [0, .55, 2.0], py: .2, alas: [.42, 1.18, 1.3], bodi: [.86, 1.7, .3], laras: { kal: .203, depan: 3.6, belakang: 1.5, rb: .25, rm: .16, tebal: 1.5, rem: null, sungsang: 'ulir', sw: .58, sh: .56, sp: .5, naik: .16, poros: .94, busur: .8, busurX: .24, cincin: [[1.55, .245, .06], [2.6, .19, .04]], buaian: { w: .48, h: .32, z: -.26, dari: -1.1, sampai: 1.9 }, tabung: [[-.17, .33, .08, -.8, 1.5], [.17, .33, .08, -.8, 1.5]] },
    pp: { garis: [[-.7, 1.28], [-.5, 1.6], [.1, 2.16], [.5, 2.16], [.9, 1.7], [1.1, 1.28]], jarak: .4, t: .06, rb: .13, lubang: [[-.1, 1.62, .13], [.5, 1.62, .14]] }, roda: (K, s, d) => {
      const p = [[-1.3, .5], [-1.18, .16], [-.95, .03], [.95, .03], [1.18, .16], [1.3, .5], [1.18, .84], [.95, .98], [-.95, .98], [-1.18, .84], [-1.3, .5]], x = s * 1.12; const g = p.slice(0, -1); K.add('rantai' + d, `${prismaX(g, x - .23, x + .23)} | cut(${prismaX(g.map(([y, z]) => [y * .955, .505 + (z - .505) * .9]), x - .3, x + .3)})`, BESI); const t = []; deret(-1.0, 1.0, 11).forEach(y => t.push([[x, y, .012], 0], [[x, y, .995], 0])); K.ulang('rantai_tapak' + d, kotak(.48, .13, .024, 0, 0, 0, .004), t.map(q => q[0]), BAJA_TUA);
      K.add('rantai_badan' + d, `${prismaX([[-.95, .34], [.95, .34], [1.1, .52], [.95, .72], [-.95, .72], [-1.1, .52]], x - .12, x + .12)}`, A); [[-1.02, .5, .4], [1.02, .5, .4]].forEach(([y, z, r], i) => K.add(`rantai_gigi${i}${d}`, `${bubutX([[0, -.16], [r * .3, -.16], [r * .95, -.09], [r, -.09], [r, .09], [r * .95, .09], [r * .3, .16], [0, .16]], s, x, y, z, 26)}`, B)); K.ulang('rantai_roda' + d, bubutX([[0, -.15], [.15, -.15], [.16, 0], [.15, .15], [0, .17]], s, 0, 0, 0, 18), deret(-.62, .62, 5).map(y => [x, y, .23]), B); }, engkolan: [[-1, .4, -.3], [1, .44, -.34]], re: .19, bidikan: [-1, .1, .4] });
  ekorTunggal(K, c, .9, .92, 3.5, { h0: .56, h1: .32, w: .74, w1: .5, zu: .26, sekop: { w: 1.1, h: .7, miring: 22 }, rusuk: 6, gagang: 0 }); K.add('derek_tiang', `${pipa([[.34, 2.3, .9], [.34, 2.3, 2.5], [.2, 1.9, 2.74], [0, 1.7, 2.7]], .045)} | add(${pipa([[0, 1.7, 2.68], [0, 1.7, 2.2]], .012)}) | add(${kotak(.12, .3, .05, 0, 1.7, 2.18, .01)})`, B);
  DUA.forEach(([s, d]) => K.add('geladak' + d, `${kotak(.5, 1.5, .05, s * .72, 1.4, 1.02, .01)} | add(${kotak(.3, .08, .08, s * .5, .9, .98)}) | add(${kotak(.3, .08, .08, s * .5, 1.9, .98)})`, B)); K.berdiri(-.78, 1.4, 1.05, 0, 'juru bidik'); K.berdiri(.78, 1.7, 1.05, -.2, 'pengisi'); K.berdiri(-1.6, 2.8, 0, .4, 'komandan'); perbekalan(K, 1.4, 3.2, 8, { r: .1015, h: .8, n: 2, berdiri: 3, pelantak: 2.4 });
});
if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-artileri-10.mjs', ASET);
