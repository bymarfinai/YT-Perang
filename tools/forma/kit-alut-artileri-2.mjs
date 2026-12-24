// Kit alutsista: meriam & howitzer swagerak (rantai dan beroda), mortir swagerak. Meriam tarik ada di kit-alut-artileri.mjs.
// Pakai: node tools/forma/kit-alut-artileri-2.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci>
// Kaki rantai, lambung, palka, dan perlengkapan luar memakai alat kit tank (kit-alut-tank-alat.mjs); laras & rem moncong memakai alat kit artileri.
// Pose diam: jalan (laras rebah ke depan). `ukuran` = [lebar, panjang termasuk laras, tinggi] tipe acuan. Antena diikat ke depan supaya tinggi terukur tetap jujur.
import {
  pendaftar, kaki, lambung, spatbor, rok, kisi, bak, garis, baut, menaraLas, menaraCor, cincin, mantel, palkaTank, pintuTegak, kubah, periskopLuar, asap, stasiunSenjata, panorama, bidik, rakMenara, lampu, lampuBelakang,
  kaitTank, kabel, perkakas, drum, knalpot, tigaSisi, cermin, satukan, senapanMesin, gulungan,
  lingkar, deret, DUA, kotak, silinder, bola, pipa, prismaX, prismaY, prismaZ, pita, loftZ, bubut, bubutY, cr, rrect, f, P, CAT, KARET, BESI, BAJA_TUA, HITAM, SENJATA, KROM, KACA, LAMPU, LAMPU_MERAH, GAGANG, KANVAS, KANVAS_TUA, KULIT,
  jeriken, KAYU, BENING, tulis, M, hex, susut,
} from './kit-alut-tank-alat.mjs';
import { Sub, larasMeriam, rodaKaret, engkol, kursiTembak, granatTitik, dongkrak, batang, bidik as bidikMeriam, rad, KUNINGAN, BAJA } from './kit-alut-artileri-alat.mjs';
const ASET = {}, DATA = {}, T = pendaftar(ASET, DATA);
export { DATA };
const PD2 = 'Meriam gerak Perang Dunia II', RANTAI = 'Howitzer gerak beratap, roda rantai', TERBUKA = 'Meriam gerak terbuka, roda rantai', BERODA = 'Meriam gerak di atas truk dan panser', MORTIR = 'Mortir gerak';
// palet [cat utama, cat aksen, belang…]
const CATNYA = {
  amerika: ['#77754f', '#656343'], soviet: ['#69744f', '#5a6442'], jerman: ['#ad9a68', '#96855a', '#6f7550', '#87634a'], jermanAbu: ['#646a69', '#545a59'],
  nato: ['#717b5c', '#5f684d', '#5f5140', '#3f413c'], hijau: ['#737c5e', '#61694f'], inggris: ['#6b745a', '#5a624b', '#3f423c'], gurun: ['#c3ad82', '#aa966f'], rusia: ['#6a7352', '#5a6245'],
  rusiaBelang: ['#6e7655', '#5d6547', '#a08f63', '#43473b'], jepang: ['#6c7557', '#5c644a', '#7a6549'], tiongkok: ['#78805f', '#666d50', '#a49a70', '#4f5643'], korea: ['#69735a', '#58614b', '#6d5a45', '#3b3e39'],
};

/* =====================================================================================================
   ALAT KELUARGA
   ===================================================================================================== */
/** denah separuh kanan dikecilkan: dx dari sisi, df dari depan, db dari belakang */
const kecil = (g, dx, df = dx, db = dx) => { const m = (Math.min(...g.map(p => p[1])) + Math.max(...g.map(p => p[1]))) / 2; return g.map(([x, y]) => [x > 1e-6 ? Math.max(.02, x - dx) : 0, y < m ? y + df : y - db]); };
/** part laras: tabung lengkap dari larasMeriam, asal di poros dongak */
function meriam(K, { x = 0, y, z, naik = 70, turun = 3, id = 'laras', ...o }, isi) {
  K.part(id, [x, y, z], ['x', -rad(naik), rad(turun)], () => {
    Sub.prototype.tempel.call(K, larasMeriam({ sungsang: null, catA: K.W.a, catB: K.W.b, ...o }), K.awalan, [x, y, z]);
    if (isi) isi();
  });
}
/** antena cambuk yang diikat melengkung ke depan */
const antena = (K, nama, x, y, z, L = 1.5, dy = -1) => K.add(nama, `${silinder(.035, .12, x, y, z + .06, 'z', 12)} | add(${silinder(.022, .1, x, y, z + .16, 'z', 8)}) | add(${pipa([[x, y, z + .2], [x, y + dy * L * .12, z + .36], [x, y + dy * L * .45, z + .4], [x, y + dy * L, z + .2]], .008)})`, HITAM);
/** penyangga laras saat jalan: dua kaki A + cincin penjepit, di geladak depan */
function sangga(K, y, z, zl, { a = .35, r = .13, rebah = 0 } = {}) {
  K.part('sangga', [0, y, z + .04], ['x', 0, 1.5], () => {
    K.add('kaki', DUA.map(([s]) => pipa([[s * a, y, z + .03], [s * r * 1.15, y + rebah, zl - r * .2]], .03)).reduce((p, q) => `${p} | add(${q})`), K.W.b);
    K.add('cincin', `${bubutY([[r, -.045], [r * 1.25, -.045], [r * 1.25, .045], [r, .045], [r, -.045]], 0, y + rebah, zl, 20)} | add(${kotak(.05, .07, .07, 0, y + rebah, zl + r * 1.28, .01)})`, K.W.b);
  });
  K.ulang('sangga_engsel', `${kotak(.12, .1, .06, 0, 0, .03, .01)} | add(${silinder(.028, .16, 0, 0, .04, 'x', 10)})`, DUA.map(([s]) => [s * a, y, z - .01]), K.W.c);
}
/** sekop penahan di ekor; turun = 1: menancap di tanah. part sekop berporos di engsel */
function sekopBelakang(K, y, z, w, { h = .75, naik = 1, x = 0, id = 'sekop', dalam = .34 } = {}) {
  K.part(id, [x, y, z], ['x', 0, naik ? .9 : -1.2], () => {
    const b = `${prismaX([[0, 0], [.09, .02], [.16, -h * .5], [.12, -h], [.06, -h], [.05, -h * .5]], -w / 2, w / 2)}`;
    K.add('daun', `${b}${naik ? ` | rot(62,0,0)` : ''} | move${P(x, y + .06, z)}`, K.W.b);
    K.ulang('rusuk', `${prismaX([[.1, .0], [.2, -h * .1], [.22, -h * .5], [.16, -h * .5]], -.025, .025)}${naik ? ` | rot(62,0,0)` : ''}`, deret(-w * .4, w * .4, 4).map(u => [x + u, y + .06, z]), K.W.c);
    K.add('lengan', DUA.map(([s]) => batang([x + s * w * .36, y - .08, z], [x + s * w * .36, y + .1, z], .045)).reduce((p, q) => `${p} | add(${q})`), K.W.c);
  });
}
/** Lambung howitzer beratap modern: mesin depan, ruang tembak belakang. o.sisi = siluet; bw/nb = setengah lebar atas/bawah; zs = alas sponson; tk = argumen kaki() */
function badanGerak(K, o) {
  const { sisi, bw, nb, zs, zd, y0, y1 } = o, belang = K.W.belang.length, tk = belang > 1 ? { ...o.tk, pola: 'kembar', pitch: .22 } : o.tk;   // cat belang sudah berat: rantai satu potong
  if (belang > 1) K.jumlahBelang = 2;
  lambung(K, { sisi, tampang: o.tampang || [[nb, 0], [nb, zs], [bw, zs], [bw, zd - .12], [bw - .1, zd + 1.2]], rongga: o.rongga || [], buka: o.buka || null });
  kaki(K, { bb: nb, ...tk });
  if (o.spat !== 0) spatbor(K, { x0: nb, x1: bw + .02, y0: o.ys0 ?? y0 + .35, y1: o.ys1 ?? y1 - .15, z: zs - .005, depan: o.spatDepan || [.3, .2], belakang: o.spatBlk || [.12, .2] });
  if (o.sopir) { const [x, y, z, rx = 0] = o.sopir; palkaTank(K, 'palkas', { x, y, z, r: .3, engsel: o.engselSopir || (x < 0 ? 'l' : 'r'), di: 'lambung', rx, orang: 'sopir', turun: 1.05 }); periskopLuar(K, 'periskop_sopir', [[x - .22, y - .33, z - Math.sin(rad(rx)) * .33 - .03 * !!rx, 12], [x, y - .39, z - Math.sin(rad(rx)) * .39 - .03 * !!rx, 0], [x + .22, y - .33, z - Math.sin(rad(rx)) * .33 - .03 * !!rx, -12]], .8); }
  if (o.kisi) o.kisi.forEach((k, i) => kisi(K, `kisi${i}`, k));
  if (o.lampu) { const [x, y, z] = o.lampu; lampu(K, 'lampu', DUA.map(([s]) => [s * x, y, z]), .08); }
  kaitTank(K, 'kait_depan', DUA.map(([s]) => [s * nb * .62, o.kaitD?.[0] ?? y0 + .08, o.kaitD?.[1] ?? .8]), -1); kaitTank(K, 'kait_belakang', DUA.map(([s]) => [s * nb * .62, y1 + .03, .68]), 1);
  lampuBelakang(K, DUA.map(([s]) => [s * (bw - .16), y1 + .02, zd - .3]));
  if (o.pintu) pintuTegak(K, 'pintu', { x: 0, y: y1 + .005, z: o.pintu[2], w: o.pintu[0], t: o.pintu[1], sisi: 'b', engsel: 1, celah: true });
  // sisi sponson: rel, baut, kotak alat, perkakas
  DUA.forEach(([s]) => { K.ulang('las', kotak(.02, .03, zd - zs - .16), (o.las || [-.5, .9, 1.9]).map(y => [s * (bw + .004), y, (zs + zd) / 2 - .06]), K.W.b); K.add('rel_sisi', pipa([[s * bw, o.rel?.[0] ?? -.2, zd - .28], [s * (bw + .05), o.rel?.[0] ?? -.2, zd - .28], [s * (bw + .05), o.rel?.[1] ?? 1.6, zd - .28], [s * bw, o.rel?.[1] ?? 1.6, zd - .28]], .014), BESI); });
  if (o.perkakas) perkakas(K, 'alat', ...o.perkakas);
  if (o.kabel) kabel(K, 'kabel', o.kabel);
}
/** Menara las howitzer: g = denah bawah separuh kanan, atas = pengecilan [dx, df, db], zm = tinggi mulai miring; ring = [y, r] */
// titik di muka miring menara: sisi ke-i denah kanan, u 0..1 di sepanjang sisi, tinggi z → [x, y, sudut sisi]
const muka = (M, i, u, z) => { const a = kecil(M.g, ...M.atas), t = Math.max(0, Math.min(1, (z - M.zm) / (M.z1 - M.zm))), q = k => M.g[k].map((v, j) => v + (a[k][j] - v) * t), [p, r] = [q(i), q(i + 1)]; return [p[0] + (r[0] - p[0]) * u, p[1] + (r[1] - p[1]) * u, (Math.atan2(r[1] - p[1], r[0] - p[0]) * 180) / Math.PI]; };
/** pelontar asap menempel di muka miring menara, dengan dudukan yang masuk ke pelat */
function asapDi(K, M, i, u, z, { n = 4, baris = 1 } = {}) {
  const [x, y, sd] = muka(M, i, u, z);
  DUA.forEach(([s]) => { asap(K, 'asap', s * (x + .1 * Math.sin(rad(sd))), y - .1 * Math.cos(rad(sd)), z, s, { n, baris, arah: sd, alas: false }); K.add('asap_dudukan', `${kotak(n * .105 + .04, .36, baris * .105 + .04, 0, .1, (baris - 1) * .052 - .03, .01)} | rot(0,0,${f(s * sd)}) | move${P(s * x, y, z)}`, K.W.c); });
}
/** rumah bidik di tepi depan atap, tepat di belakang lipatan muka miring */
function bidikDi(K, M, x, { d = .4, w = .34, ...o } = {}) {
  const a = kecil(M.g, ...M.atas), ax = Math.abs(x) + w / 2; let y = a[0][1];
  for (let i = 0; i + 1 < a.length; i++) if (a[i][0] <= ax && ax <= a[i + 1][0] && a[i + 1][1] < 1.5) y = a[i][1] + ((ax - a[i][0]) / (a[i + 1][0] - a[i][0] || 1)) * (a[i + 1][1] - a[i][1]);
  bidik(K, 'bidik', x, y + d / 2 + .04, M.z1 - .02, { w, d, t: .22, dua: false, ...o });
}
function menaraBesar(K, { ring: [yr, r], z0, zm, z1, g, atas = [.12, .3, .1], bawah = null, meriam: m, mt, fn, kulit = {}, putar = 3.14 }) {
  cincinRing(K, yr, z0, r);
  K.part('menara', [0, yr, z0], ['y', -putar, putar], () => {
    menaraLas(K, [[z0 + .03, bawah ? kecil(g, ...bawah) : g], ...(bawah ? [[z0 + .03 + bawah[3], g]] : []), [zm, g], [z1, kecil(g, ...atas)]], kulit);
    if (mt) { if (mt.kotak) K.add('mantel_alas', mt.kotak, K.W.b); }
    if (m) meriam(K, m, () => { if (mt?.a) mantel(K, { z: m.z, ...mt }); mt?.fn?.(); });
    fn?.({ g, atas, zm, z1 });
  });
}
const cincinRing = (K, y, z, r) => K.add('ring', `${silinder(r, .1, 0, y, z - .01, 'z', 36)}`, K.W.c);
/** menara cor membulat (loftTelur): aras = [[z, a, depan, belakang, kekotakan], …] */
function menaraCorBesar(K, { ring: [yr, r], z0, aras, mt, meriam: m, fn }) {
  cincinRing(K, yr, z0, r);
  K.part('menara', [0, yr, z0], ['y', -3.14, 3.14], () => { menaraCor(K, aras, yr); meriam(K, m, () => mantel(K, { z: m.z, ...mt })); fn?.(); });
}
/** Kabin kaca: siluet samping berongga; depan = [[x, lebar, z, tinggi], …], samping = [[y, lebar, z, tinggi], …] jendela tembus berkaca bening; di dalam ada lantai, dasbor, setir, kursi.
 *  kursi = [[x, y], …], setir = x sopir, belakang = jendela belakang */
function kabinKaca(K, { nama = 'kabin', sisi, w, lantai, depan = [], samping = [], belakang = [], kursi = [], setir = null, bahan = K.W.a, belang = true, t = .05, miring = 0, orang = ['sopir', 'komandan', 'penembak', 'pengisi', 'pengisi'], hadap = 0, dasbor = 1, tk = .42 }) {
  const ys = sisi.map(p => p[0]), y0 = Math.min(...ys), y1 = Math.max(...ys), zt = Math.max(...sisi.map(p => p[1])), S = d => prismaX(d ? susut(sisi, d) : sisi, -w + d, w - d), ym = (y0 + y1) / 2;
  const bd = depan.map(([x, l, z, h]) => kotak(l, y1 - y0, h, x, y0 + (y1 - y0) * .2 - (y1 - y0) / 2 + .1, z, 0)), bs = samping.map(([y, l, z, h]) => kotak(w * 4, l, h, 0, y, z, 0)), bb = belakang.map(([x, l, z, h]) => kotak(l, .8, h, x, y1, z, 0)), semua = [...bd, ...bs, ...bb];
  const tepi = `${S(0)} | bevel(sharp,0.02)`;
  K.kulitC(nama, tepi, { bahan, belang, rongga: [S(t), ...semua] });
  if (semua.length) K.add(`${nama}_kaca`, `${S(.018)} | cut(${S(.03)}) | intersect(${satukan(semua)})`, BENING);
  K.add(`${nama}_lantai`, kotak(w * 2 - t * 2 - .01, y1 - y0 - t * 2 - .3, .03, 0, ym + .1, lantai, 0), K.W.c);
  kursi.forEach(([x, y], i) => { K.add(`${nama}_kursi`, `${kotak(.46, .44, .1, x, y, lantai + tk - .04, .03)} | add(${kotak(.44, .1, .56, x, y + .25, lantai + tk + .3, .03, [-9, 0, 0])}) | add(${kotak(.36, .34, tk - .08, x, y, lantai + tk / 2 - .04, .01)})`, KANVAS_TUA); K.orang('duduk', x, y - .02, lantai + tk + .01, orang[i] || 'awak', hadap); });
  if (setir !== null) {
    const ds = Math.min(...kursi.map(k => k[1])) - .62;
    if (dasbor) K.add(`${nama}_dasbor`, `${prismaX([[ds - .2, lantai + .4], [ds + .06, lantai + .52], [ds + .02, lantai + .72], [ds - .2, lantai + .78]], -w + t + .01, w - t - .01)}`, HITAM);
    K.add(`${nama}_setir`, `torus(0.19,0.016,segs=20,rings=6) | rot(62,0,0) | move(${f(setir)},${f(ds + .24)},${f(lantai + .8)}) | add(${batang([setir, ds + .24, lantai + .8], [setir, ds + .02, lantai + .62], .02)}) | add(${kotak(.36, .02, .03, setir, ds + .24, lantai + .8, 0, [62, 0, 0])})`, HITAM);
  }
}
/** peti-peti di sisi menara + pegangan tangga */
const tanggaSisi = (K, nama, s, x, y, z0, n = 3, w = .3, dz = .3) => K.ulang(nama, pipa([[0, -w / 2, 0], [s * .08, -w / 2, 0], [s * .08, w / 2, 0], [0, w / 2, 0]], .013), deret(0, n - 1, n).map(i => [s * x, y, z0 + i * dz]), BESI);

/* =====================================================================================================
   KELUARGA 1: HOWITZER GERAK BERATAP, RODA RANTAI
   ===================================================================================================== */
/* ---------- 1. M109A2 ---------- hull 6,1 m; laras 39 kaliber 6,05 m; 9,12 × 3,15 × 3,28 m.
   Ciri: menara segi delapan bersisi miring di belakang, laras dengan pengisap asap + rem dua sekat, 7 roda kecil tanpa rol, gigi penggerak depan, dua sekop di ekor, rak kotak di belakang menara. */
const trek109 = (geser = 0, extra = {}) => ({ x: 1.38, w: .38, R: .3, lebar: .27, roda: deret(-1.95, 2.0, 7).map(y => y + geser), gigi: [-2.62 + geser, .72, .3], gigiN: 11, pemalas: [2.62 + geser, .58, .27], pola: 'karet', pitch: .19, gaya: 'cekung', baut: 10, kendur: .04, ...extra });
T('howitzer-gerak-amerika-79', { nama: 'Howitzer gerak 155 mm 1979', kelompok: RANTAI, acuan: 'M109A2', tahun: 1979, ukuran: [3.15, 9.12, 3.28] }, CATNYA.nato, K => {
  K.luas = [-3.1, 3.1, 1.6, 2.4]; K.luasMenara = [-1.8, 1.8, 1.4, .5, .5];
  badanGerak(K, { y0: -3.05, y1: 3.0, bw: 1.54, nb: 1.17, zs: 1.02, zd: 1.86, sisi: [[-3.05, .95], [-2.8, .5], [2.9, .5], [3.0, .7], [3.0, 1.86], [-1.15, 1.86], [-2.95, 1.15]], tk: trek109(), sopir: [-.95, -.95, 1.86], lampu: [1.18, -2.72, 1.42], pintu: [.95, 1.0, 1.26],
    kisi: [{ x: .55, y: -1.9, z: 1.575, w: 1.3, d: 1.0, n: 9, rx: 21.5 }, { x: .75, y: -.82, z: 1.862, w: .9, d: .5, n: 5 }], perkakas: [-1.2, .1, 1.87], kabel: [[1.2, -.6, 1.88], [1.32, 0, 1.88], [1.3, .3, 1.88]], ys0: -2.75 });
  K.add('knalpot', `${kotak(.12, .7, .2, 1.58, -1.5, 1.5, .02)} | cut(${kotak(.1, .6, .12, 1.62, -1.5, 1.5)})`, BAJA_TUA);
  sangga(K, -2.55, 1.32, 2.26, { a: .4, r: .12, rebah: -.1 });
  DUA.forEach(([s, d]) => sekopBelakang(K, 3.0, 1.0, .5, { x: s * 1.05, id: 'sekop' + d, h: .7 }));
  const g = [[.62, -.75], [1.18, -.25], [1.42, .5], [1.42, 1.9], [1.2, 2.5], [0, 2.5]].reduce((a, p) => a.concat([p]), [[0, -.75]]);
  menaraBesar(K, { ring: [.95, 1.25], z0: 1.86, zm: 2.28, z1: 2.92, g, atas: [.3, .28, .22], mt: { y: -.62, a: .42, t: .34, d: .42, e: 5, tirus: .62 },
    meriam: { y: -.2, z: 2.3, naik: 75, turun: 3, kal: .155, depan: 4.55, rb: .16, rm: .105, tebal: 1.5, rem: 'ganda', remSkala: 1.05, evak: [2.5, .8, .19], poros: .5 }, fn(M) {
      kubah(K, 'palkak', { x: .62, y: 1.0, z: 2.92, r: .32, t: .14 }); palkaTank(K, 'palkap', { x: -.6, y: 1.15, z: 2.915, a: .34, b: .28, di: 'cangkang', orang: 'pengisi' }); senapanMesin(K, 'mg', .62, .72, 3.3, { tiang: .2, k: .9 });
      DUA.forEach(([s, d]) => { pintuTegak(K, 'pintusisi' + d, { x: s * 1.355, y: 1.25, z: 2.55, w: .62, t: .54, sisi: d, engsel: 1, miring: 25 }); });
      bidikDi(K, M, -.5, { d: .36 }); periskopLuar(K, 'periskop', [[.3, .35, 2.9, 0]], .9);
      rakMenara(K, [[-1.1, 2.48], [-1.1, 3.1], [1.1, 3.1], [1.1, 2.48]], 2.08, .5, { alas: 4, muatan: [['peti', -.6, 2.8, .7, .42], ['tas', .1, 2.8, .5, .4], ['gulung', .72, 2.8, .7, .13]] });
      antena(K, 'antena', -.95, 2.1, 2.86); K.ulang('gelang', 'torus(0.05,0.016,segs=14,rings=6) | rot(90,0,0)', [[.72, -.1, 2.94], [-.75, -.1, 2.94], [.8, 2.0, 2.94], [-.8, 2.0, 2.94]], BESI);
    } });
});

/* ---------- 3. M1299 ---------- laras 58 kaliber 9 m; badan M109A7. ±12,7 × 3,9 × 3,3 m (angka laras 9 m resmi, panjang total hitungan).
   Ciri: laras luar biasa panjang bertabung tebal di pangkal, menara M109 kotak dengan kotak besar di belakang, sekop, sasis lebar. */
const badanA7 = (K, extra = {}) => badanGerak(K, { y0: -3.45, y1: 3.25, bw: 1.62, nb: 1.17, zs: 1.08, zd: 1.95, sisi: [[-3.45, 1.0], [-3.1, .5], [3.15, .5], [3.25, .72], [3.25, 1.95], [-1.05, 1.95], [-3.3, 1.22]], tk: { pitch: .19, x: 1.42, w: .46, R: .31, lebar: .34, roda: deret(-2.15, 2.1, 7), gigi: [-2.95, .78, .3], gigiN: 11, pemalas: [2.8, .62, .28], pola: 'karet', pitch: .19, baut: 8, kendur: .035, dobel: true },
  sopir: [-1.02, -.85, 1.95], lampu: [1.25, -3.02, 1.52], pintu: [1.0, 1.1, 1.3], kisi: [{ x: .5, y: -2.05, z: 1.63, w: 1.4, d: 1.2, n: 11, rx: 18 }, { x: .8, y: -.75, z: 1.952, w: 1.0, d: .5, n: 5 }], perkakas: [-1.3, .3, 1.96], ys0: -3.1, ...extra });
function luarA7(K) {
  rok(K, { x: 1.66, sisi: [[-3.0, 1.0], [-2.75, 1.32], [3.1, 1.32], [3.1, .92], [-2.7, .92]], n: 7, t: .035 });
  K.add('knalpot', `${kotak(.12, .8, .24, 1.66, -1.6, 1.62, .02)} | cut(${kotak(.1, .7, .16, 1.7, -1.6, 1.62)})`, BAJA_TUA); K.ulang('knalpot_sirip', kotak(.02, .02, .18), deret(-1.85, -1.35, 5).map(y => [1.7, y, 1.62]), K.W.c);
}
T('howitzer-gerak-laras-panjang-22', { nama: 'Howitzer gerak laras sangat panjang', kelompok: RANTAI, acuan: 'M1299 ERCA', tahun: 2022, ukuran: [3.6, 12.7, 3.4] }, CATNYA.hijau, K => {
  badanA7(K); luarA7(K); sangga(K, -3.0, 1.4, 2.48, { a: .42, r: .15, rebah: -.1 });
  DUA.forEach(([s, d]) => sekopBelakang(K, 3.25, 1.05, .55, { x: s * 1.12, id: 'sekop' + d, h: .72 }));
  const g = [[0, -.85], [.72, -.85], [1.3, -.35], [1.56, .35], [1.56, 2.75], [0, 2.75]];
  menaraBesar(K, { ring: [1.0, 1.28], z0: 1.95, zm: 2.5, z1: 3.08, g, atas: [.2, .32, .06], mt: { y: -.7, a: .46, t: .38, d: .5, e: 6, tirus: .6 },
    meriam: { y: -.25, z: 2.48, naik: 65, turun: 3, kal: .155, depan: 7.7, rb: .175, rm: .115, tebal: 2.6, rem: 'ganda', remSkala: 1.15, poros: .5, selubung: [.19, .9, 2.4], cincin: [[3.4, .15, .05]] }, fn(M) {
      kubah(K, 'palkak', { x: .72, y: .95, z: 3.08, r: .32, t: .13 }); palkaTank(K, 'palkap', { x: -.65, y: 1.0, z: 3.075, a: .36, b: .3, di: 'cangkang', orang: 'pengisi' }); stasiunSenjata(K, 'rws', .05, .5, 3.08, { k: .62, L: 1.1 });
      DUA.forEach(([s, d]) => pintuTegak(K, 'pintusisi' + d, { x: s * 1.5, y: 1.2, z: 2.72, w: .65, t: .52, sisi: d, engsel: 1, miring: 19 }));
      // kotak pengisi otomatis menonjol di ekor
      K.add('ekor', `${prismaX([[2.7, 2.1], [3.55, 2.2], [3.55, 3.0], [2.7, 3.1]], -1.3, 1.3)} | bevel(sharp,0.03)`, K.W.a); K.ulang('ekor_rusuk', kotak(.05, .03, .74), deret(-1.1, 1.1, 5).map(x => [x, 3.565, 2.6]), K.W.b); K.add('ekor_pintu', `${kotak(.9, .03, .6, 0, 3.575, 2.6, .01)}`, K.W.b);
      asapDi(K, M, 1, .55, 2.72, { n: 3 });
      bidikDi(K, M, -.7); antena(K, 'antena', -1.15, 2.5, 3.06); antena(K, 'antena', 1.15, 2.5, 3.06);
      DUA.forEach(([s]) => bak(K, 'peti_sisi', [[s * 1.66, 2.3, 2.2, .2, .85, .4]]));
    } });
});

/* ---------- 4. AS-90 ---------- 9,07 × 3,3 × 3,0 m; laras 39 kaliber. Ciri: menara kotak besar bersisi tegak dengan muka miring dua bidang, bidang sisi polos berpintu besar, 6 roda, gigi depan, tangga di depan. */
T('howitzer-gerak-inggris-92', { nama: 'Howitzer gerak 155 mm Inggris', kelompok: RANTAI, acuan: 'AS-90', tahun: 1992, ukuran: [3.5, 9.07, 3.0] }, CATNYA.inggris, K => {
  K.luasMenara = [-1.9, 2.0, 1.6, .5, .5];
  badanGerak(K, { y0: -3.5, y1: 3.45, bw: 1.65, nb: 1.2, zs: 1.02, zd: 1.72, sisi: [[-3.5, .98], [-3.1, .45], [3.3, .45], [3.45, .75], [3.45, 1.72], [-1.4, 1.72], [-3.4, 1.2]], tk: { pitch: .19, x: 1.44, w: .46, R: .35, lebar: .3, roda: deret(-2.1, 2.2, 6), gigi: [-2.95, .74, .31], gigiN: 11, pemalas: [2.95, .68, .28], rol: [[-1.3, .93], [0, .93], [1.4, .93]], rr: .075, pola: 'karet', baut: 10, kendur: .02 },
    sopir: [.95, -1.6, 1.68, 6], engselSopir: 'r', lampu: [1.3, -3.18, 1.42], pintu: [.9, 1.0, 1.2], kisi: [{ x: -.55, y: -2.3, z: 1.495, w: 1.3, d: 1.1, n: 10, rx: 14.6 }], perkakas: [-1.42, -.8, 1.73], ys0: -3.1 });
  K.add('knalpot', `${kotak(.12, .8, .22, -1.7, -1.9, 1.4, .02)}`, BAJA_TUA); sangga(K, -3.0, 1.32, 2.2, { a: .42, r: .13, rebah: -.08 });
  const g = [[0, -1.05], [.62, -1.05], [1.42, -.45], [1.55, .0], [1.55, 2.95], [1.35, 3.25], [0, 3.25]];
  menaraBesar(K, { ring: [.75, 1.3], z0: 1.72, zm: 2.22, z1: 2.78, g, atas: [.14, .62, .1], mt: { y: -.88, a: .36, t: .34, d: .42, e: 5, tirus: .66 },
    meriam: { y: -.35, z: 2.22, naik: 70, turun: 5, kal: .155, depan: 4.45, rb: .165, rm: .108, tebal: 1.5, rem: 'ganda', remSkala: 1.1, evak: [2.3, .85, .2], poros: .5 }, fn(M) {
      kubah(K, 'palkak', { x: .75, y: .95, z: 2.78, r: .33, t: .14 }); senapanMesin(K, 'mg', .75, .6, 3.1, { tiang: .16, k: .85 }); palkaTank(K, 'palkap', { x: -.72, y: 1.0, z: 2.775, a: .36, b: .32, di: 'cangkang', orang: 'pengisi' });
      DUA.forEach(([s, d]) => { pintuTegak(K, 'pintusisi' + d, { x: s * 1.535, y: 1.4, z: 2.3, w: .8, t: .82, sisi: d, engsel: 1, miring: 4 }); K.ulang('rusuk_sisi', kotak(.03, .05, .86), [.4, 2.3, 2.8].map(y => [s * 1.55, y, 2.26]), K.W.b); });
      asapDi(K, M, 1, .5, 2.42, { n: 5 }); bidikDi(K, M, -.62); periskopLuar(K, 'periskop', [[.35, .3, 2.78, 0], [-.3, .3, 2.78, 0]]);
      rakMenara(K, [[-1.2, 3.22], [-1.2, 3.38], [1.2, 3.38], [1.2, 3.22]], 1.95, .5, { alas: 2 }); bak(K, 'peti_atas', [[-.75, 2.55, 2.78, .8, .55, .2], [.7, 2.6, 2.78, .9, .45, .16]]);
      antena(K, 'antena', -1.2, 2.95, 2.76); antena(K, 'antena', 1.2, 2.95, 2.76);
    } });
});

/* ---------- 5. PzH 2000 ---------- 11,7 × 3,6 × 3,1 m; laras 52 kaliber 8,06 m. Ciri: laras sangat panjang berpengisap & rem bercelah banyak, menara raksasa panjang sampai ekor dengan muka miring, bantalan pelindung di atap, 7 roda, rok samping. */
T('howitzer-gerak-jerman-98', { nama: 'Howitzer gerak 155 mm Jerman', kelompok: RANTAI, acuan: 'PzH 2000', tahun: 1998, ukuran: [3.6, 11.7, 3.1] }, CATNYA.nato, K => {
  K.luasMenara = [-2.2, 2.6, 1.7, .6, .5]; K.luas = [-3.8, 3.8, 1.75, 2.2];
  badanGerak(K, { y0: -3.9, y1: 3.85, bw: 1.7, nb: 1.2, zs: 1.12, zd: 1.82, sisi: [[-3.9, 1.05], [-3.5, .5], [3.7, .5], [3.85, .8], [3.85, 1.82], [-1.7, 1.82], [-3.8, 1.28]], tk: { pitch: .19, x: 1.45, w: .5, R: .33, lebar: .34, roda: deret(-2.45, 2.55, 7), gigi: [-3.3, .8, .32], gigiN: 11, pemalas: [3.25, .68, .3], rol: [[-1.7, .98], [-.4, .98], [.9, .98], [2.2, .98]], rr: .075, pola: 'karet', baut: 10, kendur: .02 },
    sopir: [.98, -1.95, 1.77, 14], engselSopir: 'r', lampu: [1.35, -3.55, 1.52], pintu: [1.05, 1.1, 1.25], kisi: [{ x: -.5, y: -2.6, z: 1.6, w: 1.5, d: 1.2, n: 11, rx: 14.4 }], ys0: -3.45 });
  rok(K, { x: 1.74, sisi: [[-3.3, 1.02], [-3.05, 1.36], [3.6, 1.36], [3.6, .95], [-3.0, .95]], n: 7, t: .04 }); K.add('knalpot', `${kotak(.14, .9, .24, -1.74, -2.3, 1.62, .02)}`, BAJA_TUA);
  sangga(K, -3.25, 1.42, 2.34, { a: .45, r: .14, rebah: -.1 });
  const g = [[0, -1.35], [.7, -1.35], [1.45, -.7], [1.6, -.1], [1.6, 3.45], [1.4, 3.75], [0, 3.75]];
  menaraBesar(K, { ring: [.75, 1.32], z0: 1.82, zm: 2.35, z1: 2.92, g, atas: [.26, .75, .12], mt: { y: -1.15, a: .42, t: .38, d: .5, e: 6, tirus: .6 },
    meriam: { y: -.55, z: 2.34, naik: 65, turun: 2.5, kal: .155, depan: 6.15, rb: .175, rm: .112, tebal: 2.0, rem: 'celah', remSkala: 1.25, remN: 7, evak: [2.9, .95, .21], poros: .5 }, fn(M) {
      kubah(K, 'palkak', { x: .75, y: .75, z: 2.92, r: .33, t: .1 }); palkaTank(K, 'palkap', { x: -.68, y: .85, z: 2.915, a: .36, b: .32, di: 'cangkang', orang: 'pengisi' }); senapanMesin(K, 'mg', -.68, .45, 3.12, { tiang: .14, k: .8 });
      panorama(K, 'panorama', .25, .35, 2.92, { r: .1, t: .16, tiang: .04 }); bidikDi(K, M, -.55, { d: .42, t: .26 });
      DUA.forEach(([s, d]) => { bak(K, 'peti_sisi', [[s * 1.56, 2.8, 2.0, .16, 1.0, .5]]); pintuTegak(K, 'pintusisi' + d, { x: s * 1.51, y: 1.3, z: 2.6, w: .7, t: .5, sisi: d, engsel: 1, miring: 24.5 }); });
      asapDi(K, M, 1, .5, 2.5, { n: 4, baris: 2 });
      // bantalan pelindung bertonjolan di atap + pintu isi peluru di ekor
      K.ulang('bantalan', `${kotak(.36, .46, .05, 0, 0, .025, .01)} | add(${[-.1, .1].flatMap(a => [-.14, 0, .14].map(b => `cone(0.035,0.008,0.05,segs=8) | move(${a},${b},0.07)`)).reduce((a, b) => `${a} | add(${b})`)})`, deret(1.55, 3.3, 4).flatMap(y => deret(-1.0, 1.0, 5).map(x => [x, y, 2.92])), K.W.c);
      pintuTegak(K, 'pintuekor', { x: 0, y: 3.71, z: 2.4, w: .95, t: .62, sisi: 'b', engsel: 1, miring: 6 });
      antena(K, 'antena', -1.2, 3.45, 2.9); antena(K, 'antena', 1.2, 3.45, 2.9);
    } });
});

/* ---------- 6. K9 ---------- 12,0 × 3,4 × 2,73 m; laras 52 kaliber. Ciri: menara lebar rendah bersudut tajam di muka, sisi miring ke dalam, ekor menara menggantung + tangga pintu, 6 roda, laras panjang berpengisap. */
const sasisK9 = (K, extra = {}) => badanGerak(K, { y0: -3.7, y1: 3.7, bw: 1.66, nb: 1.2, zs: 1.05, zd: 1.66, sisi: [[-3.7, 1.0], [-3.3, .45], [3.5, .45], [3.7, .75], [3.7, 1.66], [-1.55, 1.66], [-3.6, 1.2]], tk: { pitch: .19, x: 1.43, w: .48, R: .35, lebar: .32, roda: deret(-2.25, 2.35, 6), gigi: [-3.12, .77, .32], gigiN: 11, pemalas: [3.12, .7, .3], rol: [[-1.4, .95], [.05, .95], [1.5, .95]], rr: .07, pola: 'karet', baut: 10, kendur: .02 },
  sopir: [-.98, -1.85, 1.6, 12], lampu: [1.32, -3.38, 1.42], pintu: [.95, .95, 1.15], kisi: [{ x: .55, y: -2.45, z: 1.45, w: 1.35, d: 1.15, n: 11, rx: 12.6 }], perkakas: [1.42, -1.0, 1.67], ys0: -3.3, ...extra });
T('howitzer-gerak-korea-99', { nama: 'Howitzer gerak 155 mm Korea', kelompok: RANTAI, acuan: 'K9', tahun: 1999, ukuran: [3.4, 12.0, 2.93] }, CATNYA.korea, K => {
  K.luasMenara = [-2.2, 2.6, 1.6, .5, .45]; K.luas = [-3.6, 3.6, 1.7, 2];
  sasisK9(K); K.add('knalpot', `${kotak(.13, .85, .2, 1.7, -2.2, 1.38, .02)}`, BAJA_TUA); rok(K, { x: 1.69, sisi: [[-3.1, .98], [-2.9, 1.24], [3.45, 1.24], [3.45, .9], [-2.85, .9]], n: 6, t: .03 }); sangga(K, -3.05, 1.3, 2.15, { a: .42, r: .135, rebah: -.1 });
  const g = [[0, -1.5], [.55, -1.5], [1.35, -.55], [1.6, .3], [1.5, 2.9], [1.35, 3.5], [0, 3.5]];
  menaraBesar(K, { ring: [.7, 1.3], z0: 1.66, zm: 2.08, z1: 2.62, g, atas: [.34, .7, .16], bawah: [.14, .3, .3, .22], mt: { y: -1.18, a: .4, t: .32, d: .5, e: 6, tirus: .55 },
    meriam: { y: -.55, z: 2.14, naik: 70, turun: 2.5, kal: .155, depan: 6.85, rb: .172, rm: .11, tebal: 2.0, rem: 'celah', remSkala: 1.2, remN: 6, evak: [2.75, .9, .2], poros: .5 }, fn(M) {
      kubah(K, 'palkak', { x: .72, y: .85, z: 2.62, r: .32, t: .13 }); senapanMesin(K, 'mg', .72, .5, 2.95, { tiang: .15, k: .85 }); palkaTank(K, 'palkap', { x: -.68, y: .9, z: 2.615, r: .32, di: 'cangkang', orang: 'pengisi' }); panorama(K, 'panorama', .15, .25, 2.62, { r: .09, t: .16, tiang: .04 }); bidikDi(K, M, -.62, { d: .42 }); asapDi(K, M, 1, .55, 2.24, { n: 6 });
      DUA.forEach(([s, d]) => { pintuTegak(K, 'pintusisi' + d, { x: s * 1.41, y: 1.5, z: 2.36, w: .72, t: .46, sisi: d, engsel: 1, miring: 32 }); tanggaSisi(K, 'pijakan', s, 1.36, 2.7, 2.18, 2, .3, .18); });
      rakMenara(K, [[-1.2, 3.45], [-1.2, 3.72], [1.2, 3.72], [1.2, 3.45]], 1.98, .42, { alas: 2, muatan: [['gulung', 0, 3.58, 1.8, .11]] }); bak(K, 'peti_atas', [[-.6, 2.7, 2.62, .8, .6, .14], [.65, 2.7, 2.62, .7, .7, .12]]);
      antena(K, 'antena', -1.0, 3.1, 2.6); antena(K, 'antena', 1.0, 3.1, 2.6);
    } });
});

/* ---------- 7. Krab ---------- 12,1 × 3,58 × 3,0 m: sasis gaya K9 + menara gaya AS-90 tapi laras 52 kaliber. Ciri: menara kotak tegak tinggi di atas sasis rendah ber-rok, laras panjang, kotak di sisi menara. */
T('howitzer-gerak-polandia-08', { nama: 'Howitzer gerak 155 mm Polandia', kelompok: RANTAI, acuan: 'AHS Krab', tahun: 2008, ukuran: [3.6, 12.1, 3.0] }, CATNYA.nato, K => {
  K.benih = 77; K.luasMenara = [-1.9, 2.2, 1.6, .5, .5]; K.luas = [-3.6, 3.6, 1.7, 2];
  sasisK9(K, { sopir: [-.98, -1.85, 1.6, 12] }); rok(K, { x: 1.75, sisi: [[-3.3, 1.0], [-3.1, 1.34], [3.55, 1.34], [3.55, .78], [-3.05, .78]], n: 5, t: .05 }); sangga(K, -3.05, 1.3, 2.18, { a: .42, r: .135, rebah: -.1 });
  const g = [[0, -1.15], [.62, -1.15], [1.42, -.5], [1.55, 0], [1.55, 2.9], [1.38, 3.2], [0, 3.2]];
  menaraBesar(K, { ring: [.7, 1.3], z0: 1.66, zm: 2.16, z1: 2.74, g, atas: [.13, .66, .08], mt: { y: -.95, a: .37, t: .34, d: .45, e: 5, tirus: .66 },
    meriam: { y: -.4, z: 2.17, naik: 70, turun: 3.5, kal: .155, depan: 7.05, rb: .17, rm: .11, tebal: 2.0, rem: 'ganda', remSkala: 1.15, evak: [2.7, .9, .2], poros: .5 }, fn(M) {
      kubah(K, 'palkak', { x: .75, y: .9, z: 2.74, r: .33, t: .14 }); senapanMesin(K, 'mg', .75, .55, 3.05, { tiang: .15, k: .85 }); palkaTank(K, 'palkap', { x: -.72, y: .95, z: 2.735, a: .36, b: .32, di: 'cangkang', orang: 'pengisi' });
      DUA.forEach(([s, d]) => { pintuTegak(K, 'pintusisi' + d, { x: s * 1.535, y: .85, z: 2.24, w: .78, t: .8, sisi: d, engsel: 1, miring: 4 }); bak(K, 'peti_sisi', [[s * 1.66, 2.2, 1.95, .2, 1.4, .6]]); });
      asapDi(K, M, 1, .5, 2.35, { n: 4, baris: 2 }); bidikDi(K, M, -.62); panorama(K, 'panorama', .1, .5, 2.74, { r: .09, t: .16, tiang: .04 }); K.add('pendingin', `${kotak(1.6, .5, .26, 0, 2.75, 2.87, .03)}`, K.W.b); K.ulang('pendingin_sirip', kotak(.03, .02, .2), deret(-.7, .7, 9).map(x => [x, 3.005, 2.87]), HITAM);
      rakMenara(K, [[-1.2, 3.18], [-1.2, 3.42], [1.2, 3.42], [1.2, 3.18]], 1.9, .5, { alas: 2 }); antena(K, 'antena', -1.25, 2.6, 2.72); antena(K, 'antena', 1.25, 2.6, 2.72);
    } });
});

/* ---------- 8. Type 75 ---------- 7,79 × 3,09 × 2,55 m (3,2 dengan senapan mesin); laras 30 kaliber 4,65 m. Ciri: menara segi enam rendah di belakang, laras pendek, hidung baji, 6 roda, lambung aluminium berdinding tegak. */
T('howitzer-gerak-jepang-75', { nama: 'Howitzer gerak 155 mm Jepang 1975', kelompok: RANTAI, acuan: 'Type 75', tahun: 1975, ukuran: [3.09, 7.79, 2.95] }, CATNYA.jepang, K => {
  badanGerak(K, { y0: -3.3, y1: 3.3, bw: 1.5, nb: 1.1, zs: .98, zd: 1.6, sisi: [[-3.3, .92], [-2.95, .42], [3.2, .42], [3.3, .7], [3.3, 1.6], [-1.3, 1.6], [-3.2, 1.05]], tk: { pitch: .19, x: 1.32, w: .4, R: .35, lebar: .27, roda: deret(-2.05, 2.05, 6), gigi: [-2.78, .7, .29], gigiN: 11, pemalas: [2.75, .62, .28], pola: 'karet', baut: 8, kendur: .05 },
    sopir: [-.85, -1.55, 1.53, 16], lampu: [1.15, -3.0, 1.3], pintu: [.9, .9, 1.1], kisi: [{ x: .5, y: -2.1, z: 1.37, w: 1.2, d: 1.0, n: 9, rx: 16 }], perkakas: [1.25, -.9, 1.61], ys0: -2.95 });
  sangga(K, -2.7, 1.2, 1.98, { a: .36, r: .13, rebah: -.05 });
  const g = [[0, -.7], [.7, -.7], [1.32, .1], [1.4, 1.0], [1.3, 2.4], [.9, 2.95], [0, 2.95]];
  menaraBesar(K, { ring: [1.0, 1.15], z0: 1.6, zm: 2.0, z1: 2.44, g, atas: [.3, .4, .25], mt: { y: -.52, a: .4, t: .3, d: .4, e: 5, tirus: .6 },
    meriam: { y: -.1, z: 1.98, naik: 65, turun: 5, kal: .155, depan: 3.85, rb: .165, rm: .11, tebal: 1.2, rem: 'ganda', remSkala: 1.05, evak: [1.55, .75, .195], poros: .45 }, fn(M) {
      kubah(K, 'palkak', { x: .6, y: 1.15, z: 2.44, r: .32, t: .14 }); senapanMesin(K, 'mg', .6, .8, 2.76, { tiang: .15, k: .85 }); palkaTank(K, 'palkap', { x: -.6, y: 1.2, z: 2.435, r: .31, di: 'cangkang', orang: 'pengisi' }); bidikDi(K, M, -.5, { d: .36 });
      DUA.forEach(([s, d]) => pintuTegak(K, 'pintusisi' + d, { x: s * 1.22, y: 1.5, z: 2.2, w: .58, t: .42, sisi: d, engsel: 1, miring: 33 })); rakMenara(K, [[-.85, 2.92], [-.85, 3.25], [.85, 3.25], [.85, 2.92]], 1.8, .42, { alas: 3, muatan: [['tas', -.4, 3.08, .6, .28], ['gulung', .4, 3.08, .8, .12]] });
      antena(K, 'antena', -.75, 2.3, 2.42); K.ulang('gelang', 'torus(0.05,0.016,segs=14,rings=6) | rot(90,0,0)', [[.6, .0, 2.46], [-.85, .5, 2.46], [.7, 2.2, 2.46]], BESI);
    } });
});

/* ---------- 9. Type 99 ---------- 11,3 × 3,2 × 3,2 m (4,3 dengan antena/mg); laras 52 kaliber. Ciri: menara sangat tinggi & besar bersisi hampir tegak, muka miring lebar, laras panjang dengan rem bercelah banyak, tanpa pengisap asap, 7 roda. */
T('howitzer-gerak-jepang-99', { nama: 'Howitzer gerak 155 mm Jepang 1999', kelompok: RANTAI, acuan: 'Type 99', tahun: 1999, ukuran: [3.2, 11.3, 3.5] }, CATNYA.jepang, K => {
  K.benih = 31; K.luasMenara = [-1.9, 2.3, 1.5, .7, .6];
  badanGerak(K, { y0: -3.4, y1: 3.4, bw: 1.55, nb: 1.12, zs: .98, zd: 1.62, sisi: [[-3.4, .92], [-3.05, .45], [3.25, .45], [3.4, .7], [3.4, 1.62], [-1.4, 1.62], [-3.3, 1.08]], tk: { pitch: .19, x: 1.35, w: .42, R: .31, lebar: .28, roda: deret(-2.2, 2.25, 7), gigi: [-2.92, .72, .3], gigiN: 11, pemalas: [2.88, .64, .28], rol: [[-1.4, .87], [0, .87], [1.45, .87]], rr: .07, pola: 'karet', baut: 8, kendur: .02 },
    sopir: [-.9, -1.7, 1.55, 15], lampu: [1.2, -3.1, 1.3], pintu: [.9, .95, 1.1], kisi: [{ x: .5, y: -2.25, z: 1.39, w: 1.25, d: 1.1, n: 10, rx: 15.9 }], ys0: -3.05 });
  sangga(K, -2.85, 1.22, 2.26, { a: .4, r: .135, rebah: -.08 });
  const g = [[0, -1.0], [.6, -1.0], [1.35, -.3], [1.48, .4], [1.48, 3.0], [1.2, 3.35], [0, 3.35]];
  menaraBesar(K, { ring: [.85, 1.2], z0: 1.62, zm: 2.45, z1: 3.05, g, atas: [.16, .75, .1], mt: { y: -.8, a: .42, t: .4, d: .45, e: 6, tirus: .6 },
    meriam: { y: -.3, z: 2.26, naik: 70, turun: 5, kal: .155, depan: 6.85, rb: .17, rm: .112, tebal: 2.2, rem: 'celah', remSkala: 1.3, remN: 8, selubung: [.17, .6, 1.8], poros: .5 }, fn(M) {
      kubah(K, 'palkak', { x: .72, y: 1.0, z: 3.05, r: .33, t: .14 }); senapanMesin(K, 'mg', .72, .65, 3.36, { tiang: .15, k: .85 }); palkaTank(K, 'palkap', { x: -.68, y: 1.05, z: 3.045, r: .32, di: 'cangkang', orang: 'pengisi' }); bidikDi(K, M, -.62); asapDi(K, M, 1, .5, 2.62, { n: 4 });
      DUA.forEach(([s, d]) => { pintuTegak(K, 'pintusisi' + d, { x: s * 1.485, y: 1.3, z: 2.08, w: .72, t: .78, sisi: d, engsel: 1 }); K.ulang('rusuk_sisi', kotak(.025, .04, .8), [.5, 2.2, 2.8].map(y => [s * 1.482, y, 2.05]), K.W.b); });
      pintuTegak(K, 'pintuekor', { x: 0, y: 3.355, z: 2.15, w: .9, t: .85, sisi: 'b', engsel: 1 }); bak(K, 'peti_atas', [[0, 2.6, 3.05, 1.5, .6, .15]]); antena(K, 'antena', -1.0, 3.0, 3.03); antena(K, 'antena', 1.0, 3.0, 3.03);
    } });
});

/* ---------- 10. PLZ-05 ---------- 11,6 × 3,38 × 3,1 m (3,55 dengan mg); laras 52 kaliber. Ciri: menara kotak besar dengan muka baji & tonjolan kiri-kanan, laras berpengisap + rem satu sekat, 6 roda + rok bawah bergerigi, belang gurun-hijau. */
T('howitzer-gerak-tiongkok-05', { nama: 'Howitzer gerak 155 mm Tiongkok', kelompok: RANTAI, acuan: 'PLZ-05', tahun: 2005, ukuran: [3.4, 11.6, 3.35] }, CATNYA.tiongkok, K => {
  K.luasMenara = [-1.9, 2.3, 1.6, .5, .5]; K.luas = [-3.4, 3.5, 1.7, 2];
  badanGerak(K, { y0: -3.55, y1: 3.5, bw: 1.62, nb: 1.16, zs: 1.04, zd: 1.72, sisi: [[-3.55, .98], [-3.15, .48], [3.35, .48], [3.5, .75], [3.5, 1.72], [-1.5, 1.72], [-3.45, 1.16]], tk: { pitch: .19, x: 1.4, w: .44, R: .34, lebar: .3, roda: [-2.1, -1.3, -.45, .45, 1.35, 2.2], gigi: [-2.95, .74, .3], gigiN: 12, pemalas: [2.95, .68, .29], rol: [[-1.6, .92], [0, .92], [1.6, .92]], rr: .075, pola: 'karet', baut: 8, kendur: .02 },
    sopir: [-.95, -1.75, 1.66, 16], lampu: [1.28, -3.24, 1.38], pintu: [.95, .95, 1.2], kisi: [{ x: .5, y: -2.4, z: 1.465, w: 1.35, d: 1.1, n: 10, rx: 16 }], perkakas: [1.36, -.9, 1.73], ys0: -3.2 });
  rok(K, { x: 1.655, sisi: [[-3.05, 1.0], [-2.85, 1.26], [3.3, 1.26], [3.3, .84], [2.6, .84], [2.4, .94], [.9, .94], [.7, .84], [-.7, .84], [-.9, .94], [-2.4, .94], [-2.6, .84], [-2.8, .84]], n: 6, t: .03 }); sangga(K, -3.0, 1.3, 2.24, { a: .42, r: .135, rebah: -.08 });
  const g = [[0, -1.2], [.55, -1.2], [.75, -.95], [1.4, -.45], [1.52, .2], [1.52, 2.8], [1.35, 3.2], [0, 3.2]];
  menaraBesar(K, { ring: [.75, 1.25], z0: 1.72, zm: 2.28, z1: 2.82, g, atas: [.18, .55, .12], mt: { y: -1.0, a: .4, t: .36, d: .48, e: 6, tirus: .58 },
    meriam: { y: -.45, z: 2.24, naik: 68, turun: 3, kal: .155, depan: 6.95, rb: .17, rm: .11, tebal: 2.0, rem: 'tunggal', remSkala: 1.05, evak: [2.7, .9, .2], poros: .5 }, fn(M) {
      kubah(K, 'palkak', { x: .72, y: .9, z: 2.82, r: .33, t: .15 }); senapanMesin(K, 'mg', .72, .55, 3.16, { tiang: .17, k: .95 }); palkaTank(K, 'palkap', { x: -.7, y: .95, z: 2.815, r: .32, di: 'cangkang', orang: 'pengisi' }); bidikDi(K, M, -.7, { d: .42 }); asapDi(K, M, 2, .5, 2.42, { n: 4 }); panorama(K, 'panorama', .05, .55, 2.82, { r: .1, t: .18, tiang: .05 });
      DUA.forEach(([s, d]) => { pintuTegak(K, 'pintusisi' + d, { x: s * 1.525, y: 1.2, z: 2.05, w: .75, t: .5, sisi: d, engsel: 1 }); bak(K, 'peti_sisi', [[s * 1.6, 2.4, 1.95, .16, 1.0, .42]]); });
      rakMenara(K, [[-1.25, 3.18], [-1.25, 3.48], [1.25, 3.48], [1.25, 3.18]], 1.95, .5, { alas: 3, muatan: [['peti', -.6, 3.34, .8, .24], ['gulung', .55, 3.34, 1.0, .12]] }); antena(K, 'antena', -1.15, 2.8, 2.8); antena(K, 'antena', 1.15, 2.8, 2.8);
    } });
});

/* ---------- 11. 2S1 ---------- 7,26 × 2,85 × 2,73 m; laras 122 mm sepanjang ±4,3 m. Ciri: badan amfibi rendah berhidung perahu, 7 roda besar berjajar tanpa rol, menara pendek membulat jauh di belakang, laras pendek berpengisap dan rem dua sekat. */
T('howitzer-gerak-amfibi-71', { nama: 'Howitzer gerak amfibi 122 mm', kelompok: RANTAI, acuan: '2S1 Gvozdika', tahun: 1971, ukuran: [2.85, 7.26, 2.73] }, CATNYA.soviet, K => {
  badanGerak(K, { y0: -3.6, y1: 3.6, bw: 1.38, nb: .98, zs: .98, zd: 1.62, spatDepan: [.2, .25], sisi: [[-3.6, 1.12], [-3.0, .4], [3.4, .4], [3.6, .85], [3.55, 1.62], [-1.5, 1.62], [-3.45, 1.32]], tk: { x: 1.2, w: .4, R: .35, lebar: .2, dobel: false, roda: deret(-2.3, 2.45, 7), gigi: [-3.08, .76, .27], gigiN: 13, pemalas: [3.05, .66, .26], pola: 'gerigi', gaya: 'cekung', kendur: .05, baut: 8 },
    sopir: [-.8, -1.85, 1.55, 9], lampu: [1.05, -3.2, 1.45], kisi: [{ x: .45, y: -2.2, z: 1.52, w: .95, d: .9, n: 8, rx: 8.7 }, { x: .5, y: -1.15, z: 1.622, w: .8, d: .5, n: 5 }], perkakas: [-1.15, -.3, 1.63], kabel: [[1.2, -.9, 1.65], [1.26, -.2, 1.64], [1.22, .3, 1.65]], ys0: -3.1, pintu: [1.0, .85, 1.15], kaitD: [-3.3, .95], rel: [.4, 2.6] });
  K.add('pemecah_ombak', `${prismaX([[-3.35, 1.34], [-3.2, 1.36], [-3.28, 1.6], [-3.33, 1.6]], -1.15, 1.15)}`, K.W.b); K.add('knalpot', `${kotak(.5, .16, .1, .75, -.72, 1.68, .02)}`, BAJA_TUA); sangga(K, -2.35, 1.49, 1.98, { a: .3, r: .1, rebah: -.05 });
  menaraCorBesar(K, { ring: [1.35, 1.08], z0: 1.62, aras: [[1.66, 1.12, 1.2, 1.3, 2.8], [1.95, 1.2, 1.38, 1.42, 2.8], [2.3, 1.02, 1.0, 1.25, 2.8], [2.42, .8, .72, 1.0, 2.6], [2.45, .5, .4, .7, 2.4]], mt: { y: -.0, a: .36, t: .26, d: .32, e: 4, tirus: .62 },
    meriam: { y: .35, z: 2.0, naik: 70, turun: 3, kal: .122, depan: 3.75, rb: .125, rm: .082, tebal: 1.2, rem: 'ganda', remSkala: 1.05, evak: [2.0, .7, .15], poros: .4 }, fn() {
      kubah(K, 'palkak', { x: -.48, y: 1.3, z: 2.42, r: .3, t: .16 }); palkaTank(K, 'palkap', { x: .5, y: 1.45, z: 2.41, r: .29, di: 'cangkang', orang: 'pengisi' }); K.add('lampu_sorot', `${bubutY([[0, -.1], [.1, -.08], [.12, .1], [.0, .1]], -.48, .82, 2.62, 16)}`, K.W.b); K.add('lampu_sorot_kaca', silinder(.1, .01, -.48, .715, 2.62, 'y', 16), LAMPU);
      periskopLuar(K, 'periskop', [[.35, .85, 2.38, 0], [-.05, 1.0, 2.42, 0]], .8); antena(K, 'antena', .75, 2.1, 2.35, 1.4); DUA.forEach(([s]) => tanggaSisi(K, 'pegangan', s, 1.13, 1.6, 2.05, 1, .5)); K.add('kipas', bubut([[0, 0], [.16, 0], [.16, .06], [.08, .1], [0, .1]], 18) + ' | move(0,2.0,2.42)', K.W.b);
    } });
});

/* ---------- 12. 2S3 ---------- 7,77 × 3,25 × 3,05 m; laras 152 mm L/27. Ciri: menara besar membulat di belakang, laras gemuk agak pendek dengan pengisap asap & rem dua sekat, 6 roda berjarak tak sama + 4 rol, sekop lipat di ekor. */
T('howitzer-gerak-soviet-71', { nama: 'Howitzer gerak 152 mm Soviet', kelompok: RANTAI, acuan: '2S3 Akatsiya', tahun: 1971, ukuran: [3.25, 7.77, 3.05] }, CATNYA.soviet, K => {
  badanGerak(K, { y0: -3.45, y1: 3.45, bw: 1.58, nb: 1.12, zs: 1.08, zd: 1.78, sisi: [[-3.45, 1.02], [-3.0, .45], [3.25, .45], [3.45, .8], [3.45, 1.78], [-1.35, 1.78], [-3.35, 1.2]], tk: { x: 1.36, w: .48, R: .335, lebar: .28, roda: [-2.2, -1.5, -.72, .2, 1.15, 2.1], gigi: [-2.92, .8, .3], gigiN: 13, pemalas: [2.92, .68, .29], rol: [[-1.9, .98], [-.6, .98], [.7, .98], [1.9, .98]], rr: .08, pola: 'gerigi', kendur: .02, baut: 8, gaya: 'cekung' },
    sopir: [-1.0, -1.75, 1.67, 16], lampu: [1.25, -3.1, 1.42], kisi: [{ x: .45, y: -2.35, z: 1.49, w: 1.2, d: 1.0, n: 9, rx: 16.2 }, { x: .6, y: -1.0, z: 1.782, w: 1.1, d: .45, n: 5 }], perkakas: [-1.35, -.5, 1.79], kabel: [[1.35, -.8, 1.8], [1.44, -.1, 1.79], [1.38, .5, 1.8]], ys0: -3.05, pintu: [.95, 1.0, 1.25] });
  K.add('knalpot', `${kotak(.12, .7, .2, 1.62, -1.7, 1.42, .02)}`, BAJA_TUA); sekopBelakang(K, 3.47, .62, 1.7, { h: .6 }); sangga(K, -2.4, 1.48, 2.26, { a: .38, r: .13, rebah: -.05 });
  menaraCorBesar(K, { ring: [1.05, 1.25], z0: 1.78, aras: [[1.82, 1.32, 1.5, 1.75, 3.2], [2.15, 1.42, 1.68, 1.95, 3.2], [2.5, 1.32, 1.35, 1.85, 3.2], [2.72, 1.05, .95, 1.55, 3], [2.78, .7, .55, 1.15, 2.6]], mt: { y: -.52, a: .46, t: .32, d: .4, e: 4, tirus: .62 },
    meriam: { y: -.1, z: 2.26, naik: 60, turun: 4, kal: .152, depan: 3.62, rb: .165, rm: .115, tebal: 1.15, rem: 'ganda', remSkala: 1.0, evak: [1.7, .75, .2], poros: .45 }, fn() {
      kubah(K, 'palkak', { x: -.62, y: .95, z: 2.74, r: .33, t: .17 }); senapanMesin(K, 'mg', -.62, .6, 3.12, { tiang: .2, k: .8 }); palkaTank(K, 'palkap', { x: .62, y: 1.25, z: 2.73, r: .31, di: 'cangkang', orang: 'pengisi' }); K.add('lampu_sorot', `${bubutY([[0, -.12], [.11, -.1], [.14, .1], [0, .1]], -.2, .35, 2.86, 16)}`, K.W.b); K.add('lampu_sorot_kaca', silinder(.12, .01, -.2, .245, 2.86, 'y', 16), LAMPU);
      DUA.forEach(([s, d]) => { bak(K, 'peti_sisi', [[s * 1.42, 1.9, 1.95, .16, .9, .4]]); tanggaSisi(K, 'pegangan', s, 1.36, .7, 2.2, 1, .6); }); pintuTegak(K, 'pintusisi', { x: -1.4, y: 1.0, z: 2.15, w: .6, t: .5, sisi: 'l', engsel: 1 }); K.add('ekor_rak', `${kotak(1.7, .25, .5, 0, 3.02, 2.15, .03)}`, K.W.b); periskopLuar(K, 'periskop', [[.4, .45, 2.72, 0]]); antena(K, 'antena', .9, 2.2, 2.66, 1.5);
    } });
});

/* ---------- 13. 2S19 ---------- 11,92 × 3,58 × 2,99 m; sasis tank (gigi penggerak belakang), 6 roda rapat + rok karet. Ciri: menara kotak raksasa menutup hampir seluruh badan dengan muka miring, kotak generator di belakang, ban berjalan peluru, laras panjang berpengisap + rem bersekat tiga. */
const sasisTankRusia = (K, extra = {}) => { badanGerak(K, { y0: -3.45, y1: 3.5, bw: 1.62, nb: 1.12, zs: .98, zd: 1.42, tampang: [[1.12, 0], [1.12, .98], [1.62, .98], [1.62, 1.34], [1.5, 1.42], [1.5, 3]], sisi: [[-3.45, .92], [-3.1, .45], [3.2, .45], [3.5, .8], [3.5, 1.42], [-1.95, 1.42], [-3.35, 1.05]], tk: { x: 1.42, w: .56, R: .37, lebar: .36, roda: deret(-2.35, 2.1, 6), gigi: [2.92, .74, .31], gigiN: 12, pemalas: [-3.0, .68, .28], rol: [[-1.6, .9], [.2, .9], [1.9, .9]], rr: .07, pola: 'gerigi', kendur: .02, gaya: 'cekung', baut: 8 },
    lampu: [1.1, -3.12, 1.32], ys0: -3.15, kabel: [[-1.3, 2.3, 1.45], [-.6, 2.9, 1.46], [.5, 2.95, 1.46], [1.2, 2.4, 1.45]], kaitD: [-3.42, .82], ...extra });
  palkaTank(K, 'palkas', { x: 0, y: -2.25, z: 1.34, a: .33, b: .27, engsel: 'l', di: 'lambung', rx: 14.8, orang: 'sopir', turun: 1.0 }); periskopLuar(K, 'periskop_sopir', [[0, -2.62, 1.21, 0]], .8); K.ulang('baji_depan', prismaX([[0, 0], [.35, .09], [.35, .13], [0, .04]], -.55, .55), [[-.0, -3.2, 1.09], [0, -2.95, 1.155]].slice(0, 1), K.W.b);
  kisi(K, 'kisi_mesin', { x: 0, y: 2.95, z: 1.43, w: 2.2, d: .7, n: 8 }); drum(K, 'balok_kayu', [[0, 3.68, .95]], .1, 2.2, 'x', GAGANG); };
T('howitzer-gerak-rusia-89', { nama: 'Howitzer gerak 152 mm Rusia', kelompok: RANTAI, acuan: '2S19 Msta-S', tahun: 1989, ukuran: [3.58, 11.92, 2.99] }, CATNYA.rusiaBelang, K => {
  K.luasMenara = [-2.4, 2.6, 1.7, .6, .5]; sasisTankRusia(K); rok(K, { x: 1.74, sisi: [[-3.0, .9], [-2.8, 1.36], [3.3, 1.36], [3.3, .72], [-2.75, .72]], n: 5, t: .035 }); sangga(K, -2.95, 1.2, 2.02, { a: .4, r: .135, rebah: -.05 });
  const g = [[0, -1.7], [.6, -1.7], [1.3, -1.05], [1.6, -.4], [1.6, 2.75], [1.45, 3.05], [0, 3.05]];
  menaraBesar(K, { ring: [.25, 1.25], z0: 1.42, zm: 1.98, z1: 2.58, g, atas: [.3, .85, .16], bawah: [.12, .35, .2, .2], mt: { y: -1.38, a: .44, t: .34, d: .5, e: 5, tirus: .6 },
    meriam: { y: -.75, z: 2.0, naik: 68, turun: 4, kal: .152, depan: 6.55, rb: .17, rm: .112, tebal: 1.9, rem: 'tiga', remSkala: 1.0, evak: [2.75, .9, .2], poros: .5 }, fn(M) {
      kubah(K, 'palkak', { x: .78, y: .35, z: 2.58, r: .34, t: .16 }); senapanMesin(K, 'mg', .78, -.02, 2.94, { tiang: .17, k: .95 }); palkaTank(K, 'palkap', { x: -.75, y: .5, z: 2.575, r: .32, di: 'cangkang', orang: 'penembak' }); bidikDi(K, M, -.66, { d: .42, t: .26 }); asapDi(K, M, 1, .5, 2.12, { n: 3, baris: 1 });
      DUA.forEach(([s, d]) => { pintuTegak(K, 'pintusisi' + d, { x: s * 1.605, y: .55, z: 1.82, w: .72, t: .32, sisi: d, engsel: 1 }); tanggaSisi(K, 'pegangan', s, 1.42, 1.6, 2.22, 1, .7); });
      // generator + ban berjalan pengisi peluru dari luar
      K.add('generator', `${kotak(1.1, .7, .3, .75, 2.2, 2.7, .03)}`, K.W.a); kisi(K, 'generator_kisi', { x: .75, y: 2.2, z: 2.856, w: .8, d: .5, n: 5 }); K.add('ban_peluru', `${prismaX([[2.0, 2.62], [3.28, 2.62], [3.4, 2.5], [3.4, 2.42], [3.2, 2.54], [2.0, 2.54]], -.95, -.35)} | bevel(sharp,0.01)`, K.W.b); K.ulang('ban_peluru_rol', silinder(.04, .52, 0, 0, 0, 'x', 10), deret(2.15, 3.2, 6).map(y => [-.65, y, 2.63]), BESI);
      pintuTegak(K, 'pintuekor', { x: .3, y: 3.05, z: 2.0, w: .7, t: .6, sisi: 'b', engsel: 1, miring: 8 }); antena(K, 'antena', 1.1, 2.75, 2.56);
    } });
});

/* ---------- 14. 2S35 ---------- ±11,9 × 3,6 × 3,0 m; laras 152 mm L/52. Ciri: menara tanpa awak bersudut tajam seperti intan, sungsang tertutup selubung kotak panjang, laras sangat panjang tanpa pengisap asap + rem bercelah, stasiun senjata kecil di atap. */
T('howitzer-gerak-rusia-15', { nama: 'Howitzer gerak 152 mm Rusia terbaru', kelompok: RANTAI, acuan: '2S35 Koalitsiya-SV', tahun: 2015, ukuran: [3.6, 11.9, 3.2] }, CATNYA.rusia, K => {
  sasisTankRusia(K); rok(K, { x: 1.75, sisi: [[-3.1, .95], [-2.85, 1.38], [3.35, 1.38], [3.35, .7], [-2.75, .7]], n: 6, t: .045 }); DUA.forEach(([s]) => bak(K, 'bak_sisi', [[s * 1.48, -1.55, 1.42, .3, 1.0, .2]])); sangga(K, -2.95, 1.2, 2.06, { a: .4, r: .14, rebah: -.05 });
  const g = [[0, -1.5], [.45, -1.5], [1.2, -.9], [1.62, .3], [1.55, 2.3], [1.15, 3.2], [0, 3.2]];
  menaraBesar(K, { ring: [.35, 1.25], z0: 1.42, zm: 1.95, z1: 2.66, g, atas: [.62, .75, .5], bawah: [.25, .4, .4, .3], meriam: { y: -.65, z: 2.06, naik: 70, turun: 4, kal: .152, depan: 6.4, rb: .165, rm: .108, tebal: 2.6, rem: 'celah', remSkala: 1.15, remN: 6, poros: .5, selubung: [.185, 1.3, 2.5] },
    mt: { fn() { K.add('selubung_kotak', `loft([${[[.35, 1], [1.1, .95], [1.75, .72]].map(([d, k]) => `(${f(d)},${`[${cr([[-.42 * k, -.3 * k], [.42 * k, -.3 * k], [.46 * k, .1 * k], [.28 * k, .32 * k], [-.28 * k, .32 * k], [-.46 * k, .1 * k]], 1, true).map(([x, z]) => `(${f(x)},${f(z + 2.06)})`).join(',')}]`})`).join(',')}]) | rot(90,0,0) | move(0,-0.65,0)`, K.W.a); } }, fn(M) {
      stasiunSenjata(K, 'rws', .45, .9, 2.66, { k: .75, L: 1.1 }); panorama(K, 'panorama', -.45, .75, 2.66, { r: .12, t: .24, tiang: .06, kotakan: true }); palkaTank(K, 'palkap', { x: -.4, y: 1.7, z: 2.655, a: .36, b: .3, di: 'cangkang', orang: 'perawat' });
      asapDi(K, M, 1, .45, 2.12, { n: 4 }); K.ulang('garis_panel', kotak(.02, .9, .02), DUA.flatMap(([s]) => [[s * .85, .7, 2.665], [s * .85, 1.8, 2.665]]), K.W.c); pintuTegak(K, 'pintuekor', { x: 0, y: 3.12, z: 2.02, w: 1.0, t: .46, sisi: 'b', engsel: 1, miring: 30 });
      DUA.forEach(([s]) => { K.ulang('kisi_samping', kotak(.03, .5, .03, 0, 0, 0, 0, [0, 0, 0]), deret(1.66, 1.86, 4).map(z => [s * 1.575, 1.6, z]), K.W.c); K.add('penangkis', `${bubut([[0, 0], [.12, 0], [.12, .12], [.05, .16], [0, .16]], 16)} | move(${s * .95},2.2,2.52)`, K.W.b); }); antena(K, 'antena', -.75, 2.6, 2.5); K.add('sensor_angin', `${silinder(.018, .4, .5, 2.4, 2.82, 'z', 8)} | add(${bola(.045, .045, .05, .5, 2.4, 3.04, 12)})`, HITAM);
    } });
});

/* ---------- 15. 2S9 ---------- 6,02 × 2,63 × 2,3 m. Ciri: badan aluminium mungil untuk diterjunkan, 5 roda kecil + 4 rol, gigi penggerak belakang, menara kerucut segi banyak di tengah, laras 120 mm pendek tebal tanpa rem. */
T('mortir-gerak-lintas-udara-81', { nama: 'Mortir gerak lintas udara 120 mm', kelompok: MORTIR, acuan: '2S9 Nona-S', tahun: 1981, ukuran: [2.63, 6.02, 2.3] }, CATNYA.soviet, K => {
  badanGerak(K, { y0: -3.0, y1: 3.0, bw: 1.28, nb: .92, zs: .86, zd: 1.42, sisi: [[-3.0, .95], [-2.55, .42], [2.75, .42], [3.0, .8], [2.9, 1.42], [-1.35, 1.42], [-2.9, 1.08]], tk: { x: 1.12, w: .32, R: .27, lebar: .22, roda: deret(-1.85, 1.75, 5), gigi: [2.5, .66, .25], gigiN: 12, pemalas: [-2.5, .6, .24], rol: [[-1.5, .74], [-.4, .74], [.7, .74], [1.7, .74]], rr: .065, pola: 'gerigi', kendur: .02, baut: 6, gaya: 'jari', n: 6, pitch: .13 },
    lampu: [1.0, -2.6, 1.32], perkakas: [1.1, 1.3, 1.43], ys0: -2.55, kaitD: [-2.85, .8], rel: [-.8, .9] });
  palkaTank(K, 'palkas', { x: 0, y: -1.75, z: 1.33, r: .29, engsel: 'l', di: 'lambung', rx: 12.4, orang: 'sopir', turun: .95 }); periskopLuar(K, 'periskop_sopir', [[-.22, -2.08, 1.23, 10], [0, -2.13, 1.22, 0], [.22, -2.08, 1.23, -10]], .75); kisi(K, 'kisi', { x: 0, y: 2.35, z: 1.422, w: 1.7, d: .75, n: 8 }); DUA.forEach(([s]) => K.add('knalpot', kotak(.08, .4, .14, s * 1.3, 2.3, 1.2, .015), BAJA_TUA));
  K.add('pemecah_ombak', prismaX([[-2.75, 1.12], [-2.68, 1.13], [-2.62, 1.4], [-2.66, 1.4]], -1.0, 1.0), K.W.b);
  const g = [[0, -1.25], [.5, -1.25], [1.0, -.7], [1.12, .0], [1.02, .85], [.6, 1.35], [0, 1.35]];
  menaraBesar(K, { ring: [.05, .95], z0: 1.42, zm: 1.55, z1: 2.06, g, atas: [.45, .6, .35], mt: { y: -.72, a: .27, t: .24, d: .3, e: 3, tirus: .62 }, meriam: { y: -.45, z: 1.82, naik: 80, turun: 4, kal: .12, depan: 1.95, rb: .115, rm: .09, tebal: .7, rem: 'bibir', remSkala: .8, poros: .35 }, fn() {
      kubah(K, 'palkak', { x: -.38, y: .25, z: 2.06, r: .29, t: .13 }); palkaTank(K, 'palkap', { x: .4, y: .4, z: 2.055, r: .27, di: 'cangkang', orang: 'pengisi' }); periskopLuar(K, 'periskop', [[.25, -.1, 2.05, 0]], .8); DUA.forEach(([s]) => tanggaSisi(K, 'pegangan', s, .84, .5, 1.78, 1, .5)); antena(K, 'antena', .45, .95, 1.98, 1.3); K.ulang('gelang', 'torus(0.04,0.013,segs=12,rings=5) | rot(90,0,0)', [[.4, -.45, 2.08], [-.4, -.45, 2.08], [0, .85, 2.08]], BESI);
    } });
});

/* =====================================================================================================
   KELUARGA 2: MERIAM GERAK TERBUKA, RODA RANTAI (modern)
   ===================================================================================================== */
/** Dudukan meriam terbuka berputar: meja, dua pipi, kursi juru tembak kiri, roda tangan, bidik, pengait peluru. T = [y,z] poros laras */
function dudukanTerbuka(K, { ring: [yr, r], z0, T: [yt, zt], w = .42, tebal = .07, pipi: gp, putar = .5, meriam: m, kursi = [[-1, .25, .1]], fn }) {
  cincinRing(K, yr, z0, r);
  K.part('menara', [0, yr, z0], ['y', -putar, putar], () => {
    K.add('meja', `${bubut([[0, z0 + .03], [r * .96, z0 + .03], [r, z0 + .07], [r, z0 + .12], [0, z0 + .14]], 32)} | move(0,${f(yr)},0)`, K.W.b);
    DUA.forEach(([s]) => { K.add('pipi', `${prismaX(gp, s * w - tebal / 2, s * w + tebal / 2)} | bevel(sharp,0.012)`, K.W.a); K.add('bantalan', `${bubut([[0, 0], [.16, 0], [.16, .05], [.11, .09], [0, .1]], 20)} | rot(0,${s * 90},0) | move${P(s * (w + tebal / 2), yt, zt)}`, K.W.b); K.ulang('pipi_baut', silinder(.02, .03, 0, 0, 0, 'x', 6), gp.map(([y, z]) => [s * (w + tebal / 2 + .008), y + (yt - y) * .18, z + (zt - z) * .18]), K.W.c); K.add('imbang', `${batang([s * (w - .12), yt - .1, z0 + .2], [s * (w - .12), yt - 1.0, zt - .28], .06)}`, K.W.b); });
    kursi.forEach(([s, y, dz], i) => { const x = s * (w + .42), z = z0 + .46 + dz; kursiTembak(K, `r_menara_kursi${i}`, x, y, z, [s * (w + .02), y, z0 + .3], { sandar: .32 }); engkol(K, `r_menara_roda${i}`, s * (w + .22), y - .5, z + .34, .15, s, .2); bidikMeriam(K, `r_menara_bidik${i}`, s * (w + .3), y - .62, z + .55, 1.1); K.add('bidik_lengan', batang([s * w, y - .55, z + .5], [s * (w + .3), y - .62, z + .57], .024), K.W.b); K.add('pijakan', `${kotak(.36, .3, .03, x, y - .5, z - .42, .008)} | add(${batang([s * w, y - .3, z0 + .2], [x, y - .48, z - .43], .022)})`, K.W.b); K.orang('duduk', x, y + .02, z + .025, i ? 'juru dongak' : 'juru arah'); });
    meriam(K, { y: yt, z: zt, sungsang: 'ulir', ...m }); fn?.();
  });
}

/* ---------- 16. 2S5 ---------- 8,33 × 3,25 × 2,76 m; meriam 152 mm L/54 tanpa kubah. Ciri: meriam panjang ramping telanjang rebah di atas badan rendah, sekop besar bertangkai di ekor, kabin sopir rendah di depan, 6 roda sasis 2S3. */
T('meriam-gerak-terbuka-75', { nama: 'Meriam gerak terbuka 152 mm', kelompok: TERBUKA, acuan: '2S5 Giatsint-S', tahun: 1975, ukuran: [3.25, 8.33, 2.76] }, CATNYA.soviet, K => {
  badanGerak(K, { y0: -3.7, y1: 3.45, bw: 1.58, nb: 1.12, zs: 1.08, zd: 1.72, sisi: [[-3.7, 1.02], [-3.25, .45], [3.2, .45], [3.45, .75], [3.45, 1.5], [1.6, 1.5], [1.4, 1.72], [-1.75, 1.72], [-3.6, 1.2]], tk: { x: 1.36, w: .48, R: .335, lebar: .28, roda: [-2.45, -1.72, -.9, .05, 1.0, 1.95], gigi: [-3.15, .8, .3], gigiN: 13, pemalas: [2.85, .68, .29], rol: [[-2.1, .98], [-.8, .98], [.5, .98], [1.8, .98]], rr: .08, pola: 'gerigi', kendur: .02, baut: 8 },
    sopir: [-.98, -2.05, 1.64, 15.7], lampu: [1.25, -3.35, 1.4], kisi: [{ x: .4, y: -2.65, z: 1.475, w: 1.2, d: .9, n: 8, rx: 15.7 }], ys0: -3.3, las: [-.6, .6], kabel: [[1.3, -1.4, 1.74], [1.42, -.7, 1.73], [1.35, -.1, 1.74]], kaitD: [-3.6, .85] });
  kubah(K, 'palkak', { x: -.95, y: -1.25, z: 1.72, r: .3, t: .2, di: 'lambung', orang: 'komandan', turun: 1.0 }); bak(K, 'bak_peluru', [[1.12, .55, 1.72, .7, 1.5, .28], [-1.12, .75, 1.72, .7, 1.1, .28]]); sangga(K, -2.9, 1.4, 2.16, { a: .34, r: .12, rebah: -.05 }); K.add('knalpot', kotak(.12, .7, .2, 1.62, -1.9, 1.4, .02), BAJA_TUA);
  dudukanTerbuka(K, { ring: [2.35, .8], z0: 1.5, T: [2.05, 2.2], w: .36, pipi: [[1.55, 1.62], [2.95, 1.62], [2.7, 1.95], [2.25, 2.42], [1.85, 2.42], [1.65, 2.05]], putar: .26, kursi: [[-1, 2.45, 0]], meriam: { naik: 57, turun: 2, kal: .152, depan: 6.2, belakang: 1.35, rb: .16, rm: .098, tebal: 2.4, rem: 'ganda', remSkala: 1.05, sw: .5, sh: .5, sp: .5, poros: .85, buaian: { w: .38, h: .26, z: -.24, dari: -.7, sampai: 1.7 }, tabung: [[-.14, .24, .06, -.4, 1.6], [.14, .24, .06, -.4, 1.6]], jaga: .2 } });
  // pengisi peluru: baki & rantai di kanan; sekop besar
  K.add('baki_isi', `${prismaY([[.62, 1.98], [.66, 1.86], [.86, 1.86], [.9, 1.98], [.84, 1.91], [.68, 1.91]], 2.4, 3.3)}`, K.W.b); K.add('baki_isi_kaki', kotak(.1, .12, .36, .76, 2.9, 1.68), K.W.c); granatTitik(K, 'peluru_siap', [[.76, 3.2, 1.96]], .076, .7, CAT('#5c6440'), [[90, 0, 0]]);
  sekopBelakang(K, 3.5, .85, 2.3, { h: .95 }); K.orang('berdiri', .55, 3.2, 1.5, 'pengisi', .1); K.add('tangga_ekor', pipa([[-1.3, 3.46, 1.45], [-1.3, 3.56, 1.45], [-1.0, 3.56, 1.45], [-1.0, 3.46, 1.45]], .016), BESI);
});

/* ---------- 17. 2S7 ---------- 13,1 × 3,38 × 3,0 m; meriam 203 mm L/55. Ciri: laras raksasa telanjang jauh melewati hidung, kabin awak tinggi menonjol di paling depan dengan jendela kecil, 7 roda, sekop buldoser raksasa di ekor. */
T('meriam-gerak-raksasa-75', { nama: 'Meriam gerak raksasa 203 mm', kelompok: TERBUKA, acuan: '2S7 Pion', tahun: 1975, ukuran: [3.38, 13.1, 3.0] }, CATNYA.soviet, K => {
  badanGerak(K, { y0: -5.1, y1: 4.6, bw: 1.6, nb: 1.12, zs: 1.1, zd: 1.7, sisi: [[-4.75, .95], [-4.4, .5], [4.2, .5], [4.6, .9], [4.6, 1.5], [3.0, 1.55], [-4.7, 1.55]], tk: { x: 1.4, w: .5, R: .335, lebar: .32, roda: deret(-2.95, 3.05, 7), gigi: [-3.95, .78, .32], gigiN: 13, pemalas: [3.95, .72, .3], rol: deret(-2.8, 2.8, 5).map(y => [y, .98]), rr: .075, pola: 'kembar', kendur: .02, baut: 8, pitch: .2 },
    ys0: -4.2, ys1: 4.3, las: [-1.5, 1.0, 2.6], rel: [-2.0, 2.4], kaitD: [-4.72, .85], perkakas: [1.35, -1.6, 1.56] });
  // kabin depan menonjol: berongga, kaca bening, 3 kursi & setir
  const kb = [[-5.3, 1.15], [-5.05, .95], [-3.05, .95], [-3.05, 2.45], [-3.25, 2.55], [-4.55, 2.55], [-5.25, 1.75]], w = 1.45;
  kabinKaca(K, { sisi: kb, w, lantai: 1.05, depan: [[-.75, .95, 2.18, .42], [.75, .95, 2.18, .42]], samping: [[-4.35, .55, 2.12, .42], [-3.55, .5, 2.15, .36]], kursi: [[-.8, -3.75], [0, -3.6], [.8, -3.75]], setir: -.8 });
  palkaTank(K, 'palkas', { x: -.75, y: -3.85, z: 2.55, r: .28, engsel: 'l', di: 'kabin', dalam: .001 }); palkaTank(K, 'palkak', { x: .75, y: -3.85, z: 2.55, r: .28, engsel: 'r', di: 'kabin', dalam: .001 }); lampu(K, 'lampu', DUA.map(([s]) => [s * 1.2, -5.12, 1.62]), .09);
  kisi(K, 'kisi', { x: 0, y: -2.2, z: 1.552, w: 2.4, d: 1.3, n: 12 }); bak(K, 'bak_sisi', [[-1.2, .2, 1.55, .6, 1.8, .34], [1.2, .2, 1.55, .6, 1.8, .34]]); K.add('knalpot', kotak(.12, .9, .24, 1.66, -2.4, 1.38, .02), BAJA_TUA); sangga(K, -.9, 1.56, 2.2, { a: .5, r: .19, rebah: 0 });
  dudukanTerbuka(K, { ring: [3.05, .95], z0: 1.5, T: [2.75, 2.24], w: .46, tebal: .09, pipi: [[2.0, 1.62], [3.8, 1.62], [3.5, 2.05], [3.0, 2.5], [2.5, 2.5], [2.2, 2.1]], putar: .26, kursi: [[-1, 3.2, 0], [1, 3.2, 0]], meriam: { naik: 60, turun: 1, kal: .203, depan: 10.05, belakang: 1.5, rb: .23, rm: .15, tebal: 3.2, rem: 'bibir', remSkala: .8, sw: .66, sh: .64, sp: .6, poros: 1.05, buaian: { w: .5, h: .3, z: -.32, dari: -.8, sampai: 2.4 }, tabung: [[-.17, .33, .08, -.5, 2.2], [.17, .33, .08, -.5, 2.2]], cincin: [[4.6, .24, .06]], jaga: .2 } });
  sekopBelakang(K, 4.62, 1.0, 2.7, { h: 1.1 }); K.add('derek_isi', `${batang([1.05, 4.2, 1.5], [1.05, 4.35, 2.5], .05)} | add(${batang([1.05, 4.35, 2.5], [.55, 4.55, 2.62], .04)}) | add(${batang([.55, 4.55, 2.6], [.55, 4.55, 2.2], .01)})`, K.W.b); K.orang('berdiri', -.2, 4.4, 1.52, 'pengisi');
});

/* ---------- 18. 2S4 ---------- 8,5 × 3,25 × 3,2 m; mortir 240 mm. Ciri: tabung mortir raksasa rebah di atas badan dengan alas besar terlipat di ekor, badan gaya 2S3 tanpa menara, kubah komandan kecil. Sesudah tiba, mortir direbahkan ke belakang sampai alasnya menapak. */
T('mortir-gerak-raksasa-72', { nama: 'Mortir gerak raksasa 240 mm', kelompok: MORTIR, acuan: '2S4 Tyulpan', tahun: 1972, ukuran: [3.25, 8.5, 3.2] }, CATNYA.soviet, K => {
  badanGerak(K, { y0: -3.7, y1: 3.55, bw: 1.58, nb: 1.12, zs: 1.08, zd: 1.8, sisi: [[-3.7, 1.02], [-3.25, .45], [3.3, .45], [3.55, .8], [3.55, 1.8], [-1.6, 1.8], [-3.6, 1.2]], tk: { x: 1.36, w: .48, R: .335, lebar: .28, roda: [-2.45, -1.72, -.9, .05, 1.0, 1.95], gigi: [-3.15, .8, .3], gigiN: 13, pemalas: [2.9, .68, .29], rol: [[-2.1, .98], [-.8, .98], [.5, .98], [1.8, .98]], rr: .08, pola: 'gerigi', kendur: .02, baut: 8 },
    sopir: [-.98, -1.95, 1.7, 16.7], lampu: [1.25, -3.35, 1.42], kisi: [{ x: .45, y: -2.55, z: 1.515, w: 1.2, d: .95, n: 9, rx: 16.7 }], ys0: -3.3, perkakas: [1.38, -.6, 1.81], pintu: null });
  kubah(K, 'palkak', { x: -.95, y: -1.0, z: 1.8, r: .32, t: .24, di: 'lambung', orang: 'komandan', turun: 1.0 }); senapanMesin(K, 'mg', -.95, -1.35, 2.25, { tiang: .18, k: .8 }); palkaTank(K, 'palkap', { x: 1.0, y: .9, z: 1.795, a: .36, b: .45, engsel: 'r', di: 'lambung', orang: 'pengisi' }); K.add('knalpot', kotak(.12, .7, .2, 1.62, -1.9, 1.42, .02), BAJA_TUA);
  // mortir: berporos di ekor badan, berputar ke belakang (x positif = tegak lalu ke tanah)
  const zt = 2.42, yt = 3.45;
  K.part('laras', [0, yt, 1.95], ['x', -1.95, 0], () => {
    K.add('tabung', bubutY([[0, -1.1], [.2, -1.1], [.24, -1.0], [.24, -.5], [.2, -.4], [.19, 3.6], [.21, 3.62], [.21, 3.75], [.122, 3.75], [.122, 3.2], [0, 3.2]], 0, 2.95, zt, 28), K.W.a);
    K.ulang('gelang', bubutY([[.16, -.05], [.245, -.05], [.245, .05], [.16, .05], [.16, -.05]], 0, 0, 0, 24), [.4, 1.5, 2.6].map(d => [0, 2.95 - d, zt]), K.W.b); K.ulang('hentak', silinder(.07, 2.0, 0, 0, 0, 'y', 16), [[-.3, 2.5, zt + .02], [.3, 2.5, zt + .02]], K.W.b); K.ulang('hentak_klem', kotak(.8, .1, .22, 0, 0, 0, .02), [[0, 1.6, zt], [0, 3.35, zt]], K.W.b);
    K.add('rangka', DUA.map(([s]) => prismaX([[1.3, zt - .16], [3.6, zt - .16], [3.6, zt - .5], [3.35, zt - .56], [2.9, zt - .32], [1.3, zt - .26]], s * .42 - .04, s * .42 + .04)).reduce((a, b) => `${a} | add(${b})`), K.W.a);
    K.ulang('rangka_palang', kotak(.84, .1, .1, 0, 0, 0, .015), [[0, 1.5, zt - .22], [0, 2.9, zt - .26]], K.W.b); K.add('poros', silinder(.07, 1.1, 0, yt, 1.95, 'x', 18), BAJA);
    // alas bundar besar berusuk di ekor, tegak saat jalan
    K.add('alas', `${bubutY([[0, 0], [.35, 0], [.4, -.1], [.95, -.2], [1.02, -.24], [1.02, -.32], [.0, -.32]], 0, 4.1, zt - .15, 32)}`, K.W.b); K.ulang('alas_rusuk', prismaX([[0, .35], [.18, .9], [.22, .9], [.1, .35]].map(([a, b]) => [a, b]), -.02, .02), lingkar(8, 1, () => [0, 4.14, zt - .15]), K.W.a, lingkar(8, 1, (_, __, t) => [0, (t * 180) / Math.PI, 0])); K.add('alas_sendi', silinder(.14, .3, 0, 4.12, zt, 'y', 18), BAJA);
  });
  K.add('penyangga', DUA.map(([s]) => prismaX([[3.1, 1.75], [3.56, 1.75], [3.56, 2.02], [3.34, 2.04]], s * .5 - .035, s * .5 + .035)).reduce((a, b) => `${a} | add(${b})`), K.W.b); K.add('dudukan_laras', `${prismaY([[-.4, 1.8], [.4, 1.8], [.3, 2.18], [.2, 2.26], [-.2, 2.26], [-.3, 2.18]], -.15, .05)} | cut(${silinder(.2, 1, 0, 0, zt, 'y', 24)})`, K.W.b); antena(K, 'antena', 1.3, 2.9, 1.8, 1.4);
  DUA.forEach(([s]) => K.add('dongkrak', `${batang([s * .85, 3.3, 1.85], [s * .5, 1.9, 2.2], .05)}`, BAJA));
});

/* ---------- 19 & 20. M107 dan M110A2 ---------- sasis sama (5 roda besar, tanpa pemalas belakang, sekop buldoser), meriam ditukar. M107: 11,3 × 3,15 × 3,47 m, laras 175 mm ramping 10,5 m tanpa rem. M110A2: 10,73 × 3,15 × 3,14 m, laras 203 mm gemuk + rem dua sekat. */
function sasis107(K) {
  badanGerak(K, { y0: -2.95, y1: 2.8, bw: 1.55, nb: 1.05, zs: 1.02, zd: 1.42, tampang: [[1.05, 0], [1.05, 3]], sisi: [[-2.95, .95], [-2.55, .5], [2.6, .5], [2.8, .75], [2.8, 1.32], [.6, 1.32], [.35, 1.5], [-1.2, 1.5], [-2.85, 1.18]], tk: { x: 1.32, w: .46, R: .4, lebar: .32, roda: deret(-1.55, 1.75, 5), gigi: [-2.38, .84, .32], gigiN: 11, pemalas: [2.42, .52, .4], pola: 'karet', kendur: .06, baut: 10 },
    lampu: [.82, -2.88, 1.36], ys0: -2.45, ys1: 2.55, las: [], rel: [-1.0, .6], kaitD: [-2.85, .8] });
  DUA.forEach(([s]) => K.add('geladak', `${kotak(.5, 4.6, .05, s * 1.3, .1, 1.1, .01)}`, K.W.b)); bak(K, 'bak_sisi', [[1.3, -.7, 1.12, .44, 1.5, .26], [-1.3, .1, 1.12, .44, 1.1, .26]]);
  palkaTank(K, 'palkas', { x: -.62, y: -1.55, z: 1.44, r: .29, engsel: 'l', di: 'lambung', rx: 11, orang: 'sopir', turun: .95 }); periskopLuar(K, 'periskop_sopir', [[-.62, -1.95, 1.34, 0], [-.4, -1.88, 1.35, -14]], .75); kisi(K, 'kisi', { x: .3, y: -1.75, z: 1.41, w: 1.0, d: 1.2, n: 11, rx: 11 }); K.add('knalpot', `${pipa([[1.08, -1.6, 1.2], [1.2, -1.4, 1.42], [1.2, -.4, 1.45]], .06)}`, BAJA_TUA);
  sekopBelakang(K, 2.86, .75, 2.4, { h: .95 }); K.add('pijakan_ekor', `${kotak(2.0, .5, .04, 0, 2.62, 1.34, .01)}`, K.W.b);
}
const dudukan107 = (K, m, fn) => dudukanTerbuka(K, { ring: [1.55, .82], z0: 1.32, T: [1.25, 2.12], w: .44, tebal: .08, pipi: [[.65, 1.45], [2.2, 1.45], [2.0, 1.85], [1.5, 2.36], [1.0, 2.36], [.75, 1.9]], putar: .52, kursi: [[-1, 1.55, 0], [1, 1.55, 0]], meriam: m, fn });
T('meriam-gerak-terbuka-62', { nama: 'Meriam gerak laras ramping 175 mm', kelompok: TERBUKA, acuan: 'M107 175 mm', tahun: 1962, ukuran: [3.15, 11.3, 2.9] }, CATNYA.hijau, K => {
  sasis107(K); sangga(K, -2.35, 1.3, 2.12, { a: .4, r: .155, rebah: -.1 });
  dudukan107(K, { naik: 60, turun: 1, kal: .175, depan: 9.1, belakang: 1.45, rb: .2, rm: .118, tebal: 2.8, rem: null, sw: .56, sh: .54, sp: .5, poros: .95, buaian: { w: .46, h: .28, z: -.3, dari: -.7, sampai: 1.8 }, tabung: [[-.16, .3, .075, -.5, 1.7], [.16, .3, .075, -.5, 1.7]], cincin: [[2.9, .19, .06]], jaga: .2 });
  K.add('derek_isi', `${prismaY([[.62, 1.98], [.66, 1.84], [.9, 1.84], [.94, 1.98], [.88, 1.9], [.68, 1.9]], 2.1, 2.95)} | add(${batang([.78, 2.4, 1.36], [.78, 2.45, 1.86], .05)})`, K.W.b); granatTitik(K, 'peluru_siap', [[.78, 2.9, 1.99]], .0875, .72, CAT('#5c6440'), [[90, 0, 0]]); K.orang('berdiri', -.35, 2.6, 1.36, 'pengisi');
});
T('howitzer-gerak-terbuka-77', { nama: 'Howitzer gerak terbuka 203 mm', kelompok: TERBUKA, acuan: 'M110A2 203 mm', tahun: 1977, ukuran: [3.15, 10.73, 2.9] }, CATNYA.nato, K => {
  sasis107(K); sangga(K, -2.35, 1.3, 2.12, { a: .42, r: .185, rebah: -.1 });
  dudukan107(K, { naik: 63, turun: 2, kal: .203, depan: 7.35, belakang: 1.45, rb: .235, rm: .148, tebal: 2.4, rem: 'ganda', remSkala: 1.08, sw: .62, sh: .58, sp: .5, poros: .95, buaian: { w: .5, h: .28, z: -.33, dari: -.7, sampai: 1.8 }, tabung: [[-.18, .33, .08, -.5, 1.7], [.18, .33, .08, -.5, 1.7]], cincin: [[2.5, .235, .07]], jaga: .2 });
  K.add('derek_isi', `${prismaY([[.6, 2.0], [.65, 1.84], [.92, 1.84], [.97, 2.0], [.9, 1.9], [.67, 1.9]], 2.1, 2.95)} | add(${batang([.78, 2.4, 1.36], [.78, 2.45, 1.86], .05)})`, K.W.b); granatTitik(K, 'peluru_siap', [[.785, 2.9, 2.0]], .1, .78, CAT('#5c6440'), [[90, 0, 0]]); K.orang('berdiri', -.35, 2.6, 1.36, 'pengisi'); gulungan(K, 'jaring', 1.3, .75, 1.28, .9, .12, KANVAS, 'y');
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-artileri-2.mjs', ASET);
