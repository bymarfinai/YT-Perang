// Kit alutsista: meriam & howitzer swagerak (rantai dan beroda), mortir swagerak. Meriam tarik ada di kit-alut-artileri.mjs.
// Pakai: node tools/forma/kit-alut-artileri-2.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci>
// Kaki rantai, lambung, palka, dan perlengkapan luar memakai alat kit tank (kit-alut-tank-alat.mjs); laras & rem moncong memakai alat kit artileri.
// Pose diam: jalan (laras rebah ke depan). `ukuran` = [lebar, panjang termasuk laras, tinggi] tipe acuan. Antena diikat ke depan supaya tinggi terukur tetap jujur.
import { ruangKaca, isiSopir } from './kaca-ruang.mjs';
import {
  pendaftar, kaki, lambung, spatbor, rok, kisi, bak, garis, baut, menaraLas, menaraCor, cincin, mantel, palkaTank, pintuTegak, kubah, periskopLuar, asap, stasiunSenjata, panorama, bidik, rakMenara, lampu, lampuBelakang,
  kaitTank, kabel, perkakas, drum, knalpot, tigaSisi, cermin, satukan, senapanMesin, gulungan,
  lingkar, deret, DUA, kotak, silinder, bola, pipa, prismaX, prismaY, prismaZ, pita, loftZ, bubut, bubutY, cr, rrect, f, P, CAT, KARET, BESI, BAJA_TUA, HITAM, SENJATA, KROM, KACA, LAMPU, LAMPU_MERAH, GAGANG, KANVAS, KANVAS_TUA, KULIT,
  jeriken, KAYU, BENING, tulis, M, hex, susut,
} from './kit-alut-tank-alat.mjs';
import {
  pendaftar as daftarIsi, bubutX, lengkung as halus, KREM, pelapis, kursi, tuasKemudi, pedal, papanJarum, radio, periskop, lampuKabin, kabelDinding, pemadam, kotakAlat, petiPeluru, mesinV, dindingApi, ransel, senapan,
  Sub, larasMeriam, rodaKaret, engkol, kursiTembak, granatTitik, dongkrak, batang, bidik as bidikMeriam, rad, KUNINGAN, BAJA } from './kit-alut-artileri-alat.mjs';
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
/** titik duduk dengan gaya: lantai = tinggi jok dari lantai di bawah telapak, maju = jarak telapak ke depan (awak diuji cek-awak.mjs) */
const dudukGaya = (K, x, y, z, siapa, ry = 0, lantai = .42, maju = .4) => (K.titik.duduk ||= []).push([f(x), f(z), f(-y), ry, siapa, { lantai, maju }]);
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
function sekopBelakang(K, y, z, w, { h = .75, naik = 1, x = 0, id = 'sekop', sudut = 62 } = {}) {
  K.part(id, [x, y, z], ['x', naik ? -rad(sudut) : 0, naik ? 0 : 1.2], () => {
    const b = `${prismaX([[0, 0], [.09, .02], [.16, -h * .5], [.12, -h], [.06, -h], [.05, -h * .5]], -w / 2, w / 2)}`;
    K.add('daun', `${b}${naik ? ` | rot(${sudut},0,0)` : ''} | move${P(x, y + .06, z)}`, K.W.b);
    K.ulang('rusuk', `${prismaX([[.1, .0], [.2, -h * .1], [.22, -h * .5], [.16, -h * .5]], -.025, .025)}${naik ? ` | rot(${sudut},0,0)` : ''}`, deret(-w * .4, w * .4, 4).map(u => [x + u, y + .06, z]), K.W.c);
    K.add('lengan', DUA.map(([s]) => batang([x + s * w * .36, y - .08, z], [x + s * w * .36, y + .1, z], .045)).reduce((p, q) => `${p} | add(${q})`), K.W.c);
  });
}
/** Lambung howitzer beratap modern: mesin depan, ruang tembak belakang. o.sisi = siluet; bw/nb = setengah lebar atas/bawah; zs = alas sponson; tk = argumen kaki() */
function badanGerak(K, o) {
  const { sisi, bw, nb, zs, zd, y0, y1 } = o, belang = K.W.belang.length, tk = belang > 1 ? { ...o.tk, pola: 'kembar', pitch: .24, baut: 5 } : o.tk;   // cat belang sudah berat: rantai satu potong
  if (belang > 1) K.jumlahBelang = 2;
  lambung(K, { sisi, tampang: o.tampang || [[nb, 0], [nb, zs], [bw, zs], [bw, zd - .12], [bw - .1, zd + 1.2]], rongga: o.rongga || [], buka: o.buka || null });
  kaki(K, { bb: nb, ...tk });
  if (o.spat !== 0) spatbor(K, { x0: nb, x1: bw + .02, y0: o.ys0 ?? y0 + .35, y1: o.ys1 ?? y1 - .15, z: zs - .005, depan: o.spatDepan || [.3, .2], belakang: o.spatBlk || [.12, .2] });
  if (o.sopir) { const [x, y, z, rx = 0] = o.sopir; palkaTank(K, 'palkas', { x, y, z, r: .3, engsel: o.engselSopir || (x < 0 ? 'l' : 'r'), di: 'lambung', rx, orang: 'sopir', turun: 1.05 }); periskopLuar(K, 'periskop_sopir', [[x - .22, y - .33, z - Math.sin(rad(rx)) * .33 - .03 * !!rx, 12], [x, y - .39, z - Math.sin(rad(rx)) * .39 - .03 * !!rx, 0], [x + .22, y - .33, z - Math.sin(rad(rx)) * .33 - .03 * !!rx, -12]], .8); }
  if (o.kisi) o.kisi.forEach((k, i) => kisi(K, `kisi${i}`, k));
  if (o.lampu) { const [x, y, z] = o.lampu; lampu(K, 'lampu', DUA.map(([s]) => [s * x, y, z]), .08); }
  kaitTank(K, 'kait_depan', DUA.map(([s]) => [s * nb * .62, o.kaitD?.[0] ?? y0 + .08, o.kaitD?.[1] ?? .8]), -1); kaitTank(K, 'kait_belakang', DUA.map(([s]) => [s * nb * .62, y1 + .03, .68]), 1);
  lampuBelakang(K, DUA.map(([s]) => [s * (o.xLampu ?? bw - .16), y1 + .02, zd - .3]));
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
function asapDi(K, M, i, u, z, { n = 4, baris = 1, dua = DUA } = {}) {
  const [x, y, sd] = muka(M, i, u, z);
  dua.forEach(([s]) => { asap(K, 'asap', s * (x + .1 * Math.sin(rad(sd))), y - .1 * Math.cos(rad(sd)), z, s, { n, baris, arah: sd, alas: false }); K.add('asap_dudukan', `${kotak(n * .105 + .04, .36, baris * .105 + .04, 0, .1, (baris - 1) * .052 - .03, .01)} | rot(0,0,${f(s * sd)}) | move${P(s * x, y, z)}`, K.W.c); });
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
function kabinKaca(K, { nama = 'kabin', sisi, w, lantai, depan = [], samping = [], belakang = [], kursi = [], setir = null, bahan = K.W.a, belang = true, t = .05, miring = 0, orang = ['sopir', 'komandan', 'penembak', 'pengisi', 'pengisi'], hadap = 0, dasbor = 1, tk = .42, bak: bk = null, maju = .4 }) {
  const ys = sisi.map(p => p[0]), y0 = Math.min(...ys), y1 = Math.max(...ys), zt = Math.max(...sisi.map(p => p[1])), S = d => prismaX(d ? susut(sisi, d) : sisi, -w + d, w - d), ym = (y0 + y1) / 2;
  const bd = depan.map(([x, l, z, h]) => kotak(l, y1 - y0, h, x, y0 + (y1 - y0) * .2 - (y1 - y0) / 2 + .1, z, 0)), bs = samping.map(([y, l, z, h]) => kotak(w * 4, l, h, 0, y, z, 0)), bb = belakang.map(([x, l, z, h]) => kotak(l, .8, h, x, y1, z, 0)), semua = [...bd, ...bs, ...bb];
  // bak kaki [setengah lebar, z alas, y0, y1]: lantai kabin turun di antara roda supaya awak muat duduk di bawah atap
  const zb = Math.min(...sisi.map(p => p[1])), lubangBak = bk && kotak(bk[0] * 2 - t * 2, bk[3] - bk[2] - t * 2, lantai + .1 - bk[1] - t, 0, (bk[2] + bk[3]) / 2, (lantai + .1 + bk[1] + t) / 2, 0), lk = bk ? bk[1] + t : lantai;
  const tepi = `${S(0)} | bevel(sharp,0.02)${bk ? ` | add(${kotak(bk[0] * 2, bk[3] - bk[2], lantai - bk[1], 0, (bk[2] + bk[3]) / 2, (lantai + bk[1]) / 2, .01)})` : ''}`;
  K.kulitC(nama, tepi, { bahan, belang, rongga: [S(t), ...semua, ...(bk ? [lubangBak] : [])] });
  if (semua.length) K.add(`${nama}_kaca`, `${S(.018)} | cut(${S(.03)}) | intersect(${satukan(semua)})`, BENING);
  K.add(`${nama}_lantai`, `${kotak(w * 2 - t * 2 - .01, y1 - y0 - t * 2 - .3, .03, 0, ym + .1, lantai, 0)}${bk ? ` | cut(${lubangBak})` : ''}`, K.W.c);
  kursi.forEach(([x, y], i) => { K.add(`${nama}_kursi`, `${kotak(.46, .44, .1, x, y, lk + tk - .04, .03)} | add(${kotak(.44, .1, .56, x, y + .25, lk + tk + .3, .03, [-9, 0, 0])}) | add(${kotak(.36, .34, tk - .08, x, y, lk + tk / 2 - .04, .01)})`, KANVAS_TUA); dudukGaya(K, x, y - .02, lk + tk + .01, orang[i] || 'awak', hadap, Math.max(.24, Math.min(.42, tk)), maju); });
  if (setir !== null) {
    const ds = Math.min(...kursi.map(k => k[1])) - .62;
    if (dasbor) K.add(`${nama}_dasbor`, `${prismaX([[ds - .2, lk + .4], [ds + .06, lk + .52], [ds + .02, lk + .72], [ds - .2, lk + .78]], -w + t + .01, w - t - .01)}`, HITAM);
    K.add(`${nama}_setir`, `torus(0.19,0.016,segs=20,rings=6) | rot(62,0,0) | move(${f(setir)},${f(ds + .24)},${f(lk + .8)}) | add(${batang([setir, ds + .24, lk + .8], [setir, ds + .02, lk + .62], .02)}) | add(${kotak(.36, .02, .03, setir, ds + .24, lk + .8, 0, [62, 0, 0])})`, HITAM);
  }
}
const penuhG = h => h.concat([...h].reverse().filter(([x]) => x > 1e-6).map(([x, y]) => [-x, y]));
/** Ruang tembak beratap terbuka: dinding pelat miring setebal t dari z0 ke z1, denah separuh kanan bawah & atas; celah = [x, lebar, z0, z1] lubang meriam di dinding depan; rendah = potongan [[y0, y1, z], …] dinding yang lebih pendek */
function bakTembak(K, { z0, z1, bawah, atas, t = .03, lantai = z0 + .02, celah, rendah = [], nama = 'bak', pintu, belang = true }) {
  const d = (g, q) => penuhG(kecil(g, q)), k = (z1 - z0);
  K.kulitC(nama, `${loftZ([[z0, d(bawah, 0)], [z1, d(atas, 0)]])} | cut(${loftZ([[z0 - .01, d(bawah, t)], [z1 + .01, d(atas, t)]])})`, { belang, rongga: [...(celah ? [kotak(celah[1], 1.4, celah[3] - celah[2], celah[0], Math.min(...bawah.map(p => p[1])) + .35, (celah[2] + celah[3]) / 2)] : []), ...rendah.map(([a, b, z]) => kotak(8, b - a, 3, 0, (a + b) / 2, z + 1.5))] });
  K.add(`${nama}_lantai`, `${prismaZ(d(bawah, .012), lantai - .03, lantai)}`, K.W.c);
  // rusuk menempel di sisi dalam dinding, mengikuti miringnya, berhenti di bibir yang rendah
  const b = kecil(bawah, t + .02), a = kecil(atas, t + .02);
  K.add(`${nama}_rusuk`, satukan(DUA.flatMap(([s]) => b.slice(1, -1).map((p, i) => { const q = a[i + 1], puncak = Math.min(z1, ...rendah.filter(([u, v]) => Math.max(p[1], q[1]) > u - .05 && Math.min(p[1], q[1]) < v + .05).map(r => r[2])) - .04, k2 = (puncak - z0) / k; return batang([s * p[0], p[1], z0 + .01], [s * (p[0] + (q[0] - p[0]) * k2), p[1] + (q[1] - p[1]) * k2, puncak], .022); }))), K.W.b);
}
/** Meriam di ruang tembak: tiang, garpu, perisai kecil ikut berputar, kursi & roda tangan. T = [x, y, z] poros laras */
function meriamBak(K, { T: [x, y, z], z0, putar = .3, w = .26, perisai: pr, kursi = [[-1, .55, .42]], meriam: m, fn, siapa = ['juru arah', 'juru dongak'] }) {
  K.part('menara', [x, y, z0], ['y', -putar, putar], () => {
    K.add('tiang', `${prismaX([[y - .42, z0], [y + .5, z0], [y + .22, z - .32], [y - .2, z - .32]], x - .22, x + .22)} | bevel(sharp,0.02)`, K.W.b);
    DUA.forEach(([s]) => { K.add('garpu', `${prismaX([[y - .28, z - .42], [y + .3, z - .42], [y + .12, z + .1], [y - .12, z + .1]], x + s * w - .03, x + s * w + .03)} | bevel(sharp,0.01)`, K.W.a); K.add('garpu_bantalan', silinder(.09, .1, x + s * (w + .03), y, z, 'x', 18), K.W.c); });
    K.add('garpu_alas', kotak(w * 2 + .1, .56, .07, x, y, z - .4, .015), K.W.b);
    if (pr) { const [yp, g, mr = 0] = pr; K.add('perisai', `${prismaY(cermin(g).map(([a, b]) => [a + x, b]), yp - .012, yp + .012)} | cut(${silinder(.17, 1, x, yp, z, 'y', 22)})${mr ? ` | move(0,${f(-yp)},${f(-z)}) | rot(${-mr},0,0) | move(0,${f(yp)},${f(z)})` : ''}`, K.W.a); }
    kursi.forEach(([s, dy, h], i) => { const xk = x + s * (w + .36), yk = y + dy, zk = z0 + h; K.add('kursi', `${silinder(.16, .05, xk, yk, zk, 'z', 16)} | add(${batang([xk, yk, zk], [x + s * w * .7, yk - .15, z0 + .12], .022)})`, KULIT); K.orang('duduk', xk, yk, zk + .025, siapa[i]); engkol(K, `r_menara_engkol${i}`, x + s * (w + .16), y + dy - .42, z - .1, .12, s, .14); });
    bidikMeriam(K, 'r_menara_bidik', x - w - .12, y + .12, z + .12, .9); K.add('bidik_lengan', batang([x - w, y + .08, z + .02], [x - w - .12, y + .12, z + .14], .02), K.W.b);
    K.part('laras', [x, y, z], ['x', -rad(m.naik), rad(m.turun)], () => { const { naik, turun, ...lm } = m; Sub.prototype.tempel.call(K, larasMeriam({ catA: K.W.a, catB: K.W.b, sungsang: 'baji', ...lm }), K.awalan, [x, y, z]); fn?.(); });
  });
}
/** rak granat tegak di dinding ruang tembak: titik [[x, y], …] */
const rakPeluru = (K, nama, titik, z, r, h, selongsong = 0) => { granatTitik(K, nama, titik.map(([x, y]) => [x, y, z + .02 + selongsong]), r, h, CAT('#5c6440')); if (selongsong) K.ulang(`${nama}_selongsong`, silinder(r * 1.06, selongsong, 0, 0, selongsong / 2 + .02, 'z', 14), titik.map(([x, y]) => [x, y, z]), KUNINGAN); };

/** Roda ban karet berpasangan kiri-kanan: as = [y, …]; belok = jumlah as depan yang bisa dibelokkan (dicatat di nama saja) */
const rodaRoda = (K, as, x, R, w, o = {}) => as.forEach((y, i) => DUA.forEach(([s, d]) => rodaKaret(K, `roda_${d}${i}`, s, s * x, y, R, w, { cat: K.W.a, ...o })));
/** Sasis truk: dua gelagar, palang, gardan, per daun, spatbor lengkung, tangki, bumper; as = [y, …], x = tengah ban, z = tinggi gelagar */
function sasisTruk(K, { y0, y1, z = 1.0, as, x, R, w, tapak = [], bumper = 1, geladak = null, o = {} }) {
  DUA.forEach(([s]) => { K.add('gelagar', `${kotak(.09, y1 - y0 - .3, .26, s * .42, (y0 + y1) / 2, z, .01)}`, HITAM); K.ulang('per_daun', `${prismaX([[-.5, .1], [0, 0], [.5, .1], [.5, .06], [0, -.09], [-.5, .06]], -.045, .045)}`, as.map(y => [s * .56, y, R + .12]), BAJA_TUA); });
  K.ulang('palang', kotak(.8, .1, .16, 0, 0, 0, .01), deret(y0 + .5, y1 - .4, 5).map(y => [0, y, z]), HITAM); K.ulang('gardan', `${silinder(.075, x * 2 - w, 0, 0, 0, 'x', 14)} | add(${bola(.2, .22, .2, 0, 0, 0, 16)})`, as.map(y => [0, y, R]), BAJA_TUA); K.add('poros_kopel', silinder(.045, as.at(-1) - as[0], 0, (as[0] + as.at(-1)) / 2, R + .08, 'y', 12), BAJA_TUA);
  rodaRoda(K, as, x, R, w, o);
  tapak.forEach(([y, a = 1]) => DUA.forEach(([s]) => { const p = lengkung(R + .1, 18 * a, 162); K.add('spatbor_roda', `${prismaX(p.map(([u, v]) => [y + u, R + v]).concat(p.map(([u, v]) => [y + u * .94, R + v * .94]).reverse()), Math.min(s * (x - w / 2 - .06), s * (x + w / 2 + .03)), Math.max(s * (x - w / 2 - .06), s * (x + w / 2 + .03)))}`, K.W.c); }));
  if (bumper) K.add('bumper', `${kotak((x + w / 2) * 2 - .1, .16, .3, 0, y0 + .08, z - .22, .03)}`, K.W.b); kaitTank(K, 'kait', [[-.45, y0 - .01, z - .22], [.45, y0 - .01, z - .22]], -1); K.add('palang_ekor', `${kotak((x + .12) * 2, .1, .18, 0, y1 - .06, z, .015)} | add(${kotak(.84, .3, .2, 0, y1 - .2, z, .01)})`, HITAM); lampuBelakang(K, DUA.map(([s]) => [s * (x + .02), y1 + .01, z + .02]));
  if (geladak) { const [a, b, lebar = x + w / 2, tz = z + .15] = geladak; K.add('geladak', `${kotak(lebar * 2, b - a, .08, 0, (a + b) / 2, tz, .01)}`, K.W.b); K.add('geladak_tepi', DUA.map(([s]) => kotak(.04, b - a, .14, s * (lebar - .01), (a + b) / 2, tz - .02, .008)).reduce((p, q) => `${p} | add(${q})`), K.W.c); }
}
const lengkung = (r, a0, a1, n = 9) => deret(a0, a1, n).map(a => [r * Math.cos(rad(a)), r * Math.sin(rad(a))]);
/** cermin spion panjang di kedua sisi kabin */
const spion = (K, x, y, z) => { K.add('spion_tangkai', DUA.map(([s]) => pipa([[s * (x - .03), y, z + .25], [s * (x + .16), y - .08, z + .25], [s * (x + .16), y - .08, z - .25], [s * (x - .03), y, z - .25]], .013)).reduce((p, q) => `${p} | add(${q})`), HITAM); K.ulang('spion', kotak(.16, .05, .36, 0, 0, 0, .012), DUA.map(([s]) => [s * (x + .17), y - .08, z]), HITAM); K.ulang('spion_kaca', kotak(.13, .008, .32, 0, 0, 0, 0), DUA.map(([s]) => [s * (x + .17), y - .052, z]), KROM); };
/** pintu kabin: garis pintu, gagang, pijakan (hiasan di kulit) */
const pintuKabin = (K, w, y, l, z0, z1) => DUA.forEach(([s, d]) => { K.add('pintu_garis', `${prismaX([[y - l / 2, z0], [y + l / 2, z0], [y + l / 2, z1], [y - l / 2, z1]], s * w - .008, s * w + .008)} | cut(${prismaX([[y - l / 2 + .02, z0 + .02], [y + l / 2 - .02, z0 + .02], [y + l / 2 - .02, z1 - .02], [y - l / 2 + .02, z1 - .02]], s * w - 1, s * w + 1)})`, K.W.c); K.ulang('pintu_gagang', kotak(.03, .16, .035, 0, 0, 0, .01), [[s * (w + .018), y + l / 2 - .14, z0 + (z1 - z0) * .42]], HITAM); K.add('pijakan', `${kotak(.2, l * .7, .03, s * (w - .06), y, z0 - .32, .008)} | add(${batang([s * (w - .06), y - l * .3, z0 - .32], [s * (w - .06), y - l * .3, z0 + .03], .014)}) | add(${batang([s * (w - .06), y + l * .3, z0 - .32], [s * (w - .06), y + l * .3, z0 + .03], .014)})`, HITAM); });
/** kaki penopang samping: silinder tegak + piring; turun ke tanah saat menembak (part ty) */
const penopang = (K, titik, z, h) => titik.forEach(([x, y], i) => { K.add('penopang_rumah', `${kotak(.18, .18, h, x, y, z, .015)}`, K.W.b); K.part(`penopang${i}`, [x, y, z], ['ty', -(z - h / 2 - .12), 0], () => { K.add('batang', silinder(.055, h + .1, x, y, z - .08, 'z', 14), BAJA); K.add('piring', `${bubut([[0, 0], [.2, 0], [.2, .03], [.07, .08], [0, .08]], 20)} | move${P(x, y, z - h / 2 - .14)}`, K.W.b); }); });
/** Badan panser beroda: siluet samping, lebar atas bw, lebar bawah nb di antara roda, lengkung roda dipotong */
function badanPanser(K, { sisi, bw, nb, zs, zd, as, x, R, w, rongga = [], buka, atap = .22, ban = {} }) {
  lambung(K, { sisi, tampang: [[nb, 0], [nb, zs], [bw, zs + .12], [bw, zd - .3], [bw - atap, zd + .4]], rongga: [...as.flatMap(y => DUA.map(([s]) => silinder(R + .09, .9, s * (nb + .45), y, R, 'x', 26))), ...rongga], buka: buka || null });
  rodaRoda(K, as, x, R, w, ban); K.ulang('gardan', silinder(.08, x * 2 - w, 0, 0, 0, 'x', 14), as.map(y => [0, y, R]), BAJA_TUA); K.ulang('lengan_roda', `${batang([0, 0, 0], [0, .3, .3], .045)}`, as.flatMap(y => DUA.map(([s]) => [s * (nb + .08), y, R])), BAJA_TUA);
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
      kubah(K, 'palkak', { x: .62, y: 1.0, z: 2.92, r: .32, t: .14 }); palkaTank(K, 'palkap', { x: -.6, y: 1.15, z: 2.915, a: .34, b: .28, di: 'cangkang', orang: 'pengisi' }); senapanMesin(K, 'mg', .62, .35, 3.3, { tiang: .36, k: .9 });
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
      kubah(K, 'palkak', { x: .72, y: .85, z: 2.62, r: .32, t: .13 }); senapanMesin(K, 'mg', .72, .23, 2.95, { tiang: .31, k: .85 }); palkaTank(K, 'palkap', { x: -.68, y: .9, z: 2.615, r: .32, di: 'cangkang', orang: 'pengisi' }); panorama(K, 'panorama', .15, .25, 2.62, { r: .09, t: .16, tiang: .04 }); bidikDi(K, M, -.62, { d: .42 }); asapDi(K, M, 1, .55, 2.24, { n: 6 });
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
      kubah(K, 'palkak', { x: .6, y: 1.15, z: 2.44, r: .32, t: .14 }); senapanMesin(K, 'mg', .6, .53, 2.76, { tiang: .3, k: .85 }); palkaTank(K, 'palkap', { x: -.6, y: 1.2, z: 2.435, r: .31, di: 'cangkang', orang: 'pengisi' }); bidikDi(K, M, -.5, { d: .36 });
      DUA.forEach(([s, d]) => pintuTegak(K, 'pintusisi' + d, { x: s * 1.22, y: 1.5, z: 2.2, w: .58, t: .42, sisi: d, engsel: 1, miring: 33 })); rakMenara(K, [[-.85, 2.92], [-.85, 3.25], [.85, 3.25], [.85, 2.92]], 1.8, .42, { alas: 3, muatan: [['tas', -.4, 3.08, .6, .28], ['gulung', .4, 3.08, .8, .12]] });
      antena(K, 'antena', 0, 2.3, 2.42); K.ulang('gelang', 'torus(0.05,0.016,segs=14,rings=6) | rot(90,0,0)', [[.6, .0, 2.46], [-.85, .5, 2.46], [.7, 2.2, 2.46]], BESI);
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
      kubah(K, 'palkak', { x: .72, y: .9, z: 2.82, r: .33, t: .15 }); senapanMesin(K, 'mg', .72, .23, 3.16, { tiang: .32, k: .95 }); palkaTank(K, 'palkap', { x: -.7, y: .95, z: 2.815, r: .32, di: 'cangkang', orang: 'pengisi' }); bidikDi(K, M, -.7, { d: .42 }); asapDi(K, M, 2, .5, 2.42, { n: 4 }); panorama(K, 'panorama', .05, .55, 2.82, { r: .1, t: .18, tiang: .05 });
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
    meriam: { y: .35, z: 2.0, naik: 70, turun: 3, kal: .122, depan: 3.4, rb: .125, rm: .082, tebal: 1.2, rem: 'ganda', remSkala: 1.05, evak: [2.0, .7, .15], poros: .4 }, fn() {
      kubah(K, 'palkak', { x: -.48, y: 1.3, z: 2.42, r: .3, t: .16 }); palkaTank(K, 'palkap', { x: .5, y: 1.45, z: 2.41, r: .29, di: 'cangkang', orang: 'pengisi' }); K.add('lampu_sorot', `${bubutY([[0, -.1], [.1, -.08], [.12, .1], [.0, .1]], -.48, .82, 2.62, 16)}`, K.W.b); K.add('lampu_sorot_kaca', silinder(.1, .01, -.48, .715, 2.62, 'y', 16), LAMPU);
      periskopLuar(K, 'periskop', [[.35, .85, 2.38, 0], [-.05, 1.0, 2.42, 0]], .8); antena(K, 'antena', .75, 2.1, 2.35, 1.4); DUA.forEach(([s]) => tanggaSisi(K, 'pegangan', s, 1.13, 1.6, 2.05, 1, .5)); K.add('kipas', bubut([[0, 0], [.16, 0], [.16, .06], [.08, .1], [0, .1]], 18) + ' | move(0,2.0,2.42)', K.W.b);
    } });
});

/* ---------- 12. 2S3 ---------- 7,77 × 3,25 × 3,05 m; laras 152 mm L/27. Ciri: menara besar membulat di belakang, laras gemuk agak pendek dengan pengisap asap & rem dua sekat, 6 roda berjarak tak sama + 4 rol, sekop lipat di ekor. */
T('howitzer-gerak-soviet-71', { nama: 'Howitzer gerak 152 mm Soviet', kelompok: RANTAI, acuan: '2S3 Akatsiya', tahun: 1971, ukuran: [3.25, 7.77, 3.05] }, CATNYA.soviet, K => {
  badanGerak(K, { y0: -3.45, y1: 3.45, bw: 1.58, nb: 1.12, zs: 1.08, zd: 1.78, sisi: [[-3.45, 1.02], [-3.0, .45], [3.25, .45], [3.45, .8], [3.45, 1.78], [-1.35, 1.78], [-3.35, 1.2]], tk: { x: 1.36, w: .48, R: .335, lebar: .28, roda: [-2.2, -1.5, -.72, .2, 1.15, 2.1], gigi: [-2.92, .8, .3], gigiN: 13, pemalas: [2.92, .68, .29], rol: [[-1.9, .98], [-.6, .98], [.7, .98], [1.9, .98]], rr: .08, pola: 'gerigi', kendur: .02, baut: 8, gaya: 'cekung' },
    sopir: [-1.0, -1.75, 1.67, 16], lampu: [1.25, -3.1, 1.42], kisi: [{ x: .45, y: -2.35, z: 1.49, w: 1.2, d: 1.0, n: 9, rx: 16.2 }, { x: .6, y: -1.0, z: 1.782, w: 1.1, d: .45, n: 5 }], perkakas: [-1.35, -.5, 1.79], kabel: [[1.35, -.8, 1.8], [1.44, -.1, 1.79], [1.38, .5, 1.8]], ys0: -3.05, pintu: [.95, 1.0, 1.25] });
  K.add('knalpot', `${kotak(.12, .7, .2, 1.62, -1.7, 1.42, .02)}`, BAJA_TUA); sekopBelakang(K, 3.42, .62, 1.7, { h: .55, sudut: 165 }); sangga(K, -2.4, 1.48, 2.26, { a: .38, r: .13, rebah: -.05 });
  menaraCorBesar(K, { ring: [1.05, 1.25], z0: 1.78, aras: [[1.82, 1.32, 1.5, 1.75, 3.2], [2.15, 1.42, 1.68, 1.95, 3.2], [2.5, 1.32, 1.35, 1.85, 3.2], [2.72, 1.05, .95, 1.55, 3], [2.78, .7, .55, 1.15, 2.6]], mt: { y: -.52, a: .46, t: .32, d: .4, e: 4, tirus: .62 },
    meriam: { y: -.1, z: 2.26, naik: 60, turun: 4, kal: .152, depan: 3.35, rb: .165, rm: .115, tebal: 1.15, rem: 'ganda', remSkala: 1.0, evak: [1.7, .75, .2], poros: .45 }, fn() {
      kubah(K, 'palkak', { x: -.62, y: .95, z: 2.74, r: .33, t: .17 }); senapanMesin(K, 'mg', -.62, .35, 3.12, { tiang: .37, k: .8 }); palkaTank(K, 'palkap', { x: .62, y: 1.25, z: 2.73, r: .31, di: 'cangkang', orang: 'pengisi' }); K.add('lampu_sorot', `${bubutY([[0, -.12], [.11, -.1], [.14, .1], [0, .1]], -.2, .35, 2.86, 16)}`, K.W.b); K.add('lampu_sorot_kaca', silinder(.12, .01, -.2, .245, 2.86, 'y', 16), LAMPU);
      DUA.forEach(([s, d]) => { bak(K, 'peti_sisi', [[s * 1.42, 1.9, 1.95, .16, .9, .4]]); tanggaSisi(K, 'pegangan', s, 1.36, .7, 2.2, 1, .6); }); pintuTegak(K, 'pintusisi', { x: -1.4, y: 1.0, z: 2.15, w: .6, t: .5, sisi: 'l', engsel: 1 }); K.add('ekor_rak', `${kotak(1.7, .25, .5, 0, 3.02, 2.15, .03)}`, K.W.b); periskopLuar(K, 'periskop', [[.4, .45, 2.72, 0]]); antena(K, 'antena', .9, 2.2, 2.66, 1.5);
    } });
});

/* ---------- 13. 2S19 ---------- 11,92 × 3,58 × 2,99 m; sasis tank (gigi penggerak belakang), 6 roda rapat + rok karet. Ciri: menara kotak raksasa menutup hampir seluruh badan dengan muka miring, kotak generator di belakang, ban berjalan peluru, laras panjang berpengisap + rem bersekat tiga. */
const sasisTankRusia = (K, extra = {}) => { badanGerak(K, { y0: -3.45, y1: 3.5, bw: 1.62, nb: 1.12, zs: .98, zd: 1.42, tampang: [[1.12, 0], [1.12, .98], [1.62, .98], [1.62, 1.34], [1.5, 1.42], [1.5, 3]], sisi: [[-3.45, .92], [-3.1, .45], [3.2, .45], [3.5, .8], [3.5, 1.42], [-1.95, 1.42], [-3.35, 1.05]], tk: { x: 1.42, w: .56, R: .37, lebar: .36, roda: deret(-2.35, 2.1, 6), gigi: [2.92, .74, .31], gigiN: 12, pemalas: [-3.0, .68, .28], rol: [[-1.6, .9], [.2, .9], [1.9, .9]], rr: .07, pola: 'gerigi', kendur: .02, gaya: 'cekung', baut: 8 },
    lampu: [1.1, -3.12, 1.32], ys0: -3.15, kabel: [[-1.3, 2.3, 1.45], [-.6, 2.9, 1.46], [.5, 2.95, 1.46], [1.2, 2.4, 1.45]], kaitD: [-3.42, .82], ...extra });
  palkaTank(K, 'palkas', { x: 0, y: -2.25, z: 1.34, a: .33, b: .27, engsel: 'l', di: 'lambung', rx: 14.8, pegang: false }); dudukGaya(K, 0, -2.27, .75, 'sopir', 0, .24, .5); periskopLuar(K, 'periskop_sopir', [[0, -2.62, 1.21, 0]], .8); K.ulang('baji_depan', prismaX([[0, 0], [.35, .09], [.35, .13], [0, .04]], -.55, .55), [[-.0, -3.2, 1.09], [0, -2.95, 1.155]].slice(0, 1), K.W.b);
  kisi(K, 'kisi_mesin', { x: 0, y: 2.95, z: 1.43, w: 2.2, d: .7, n: 8 }); drum(K, 'balok_kayu', [[0, 3.68, .95]], .1, 2.2, 'x', GAGANG); };
T('howitzer-gerak-rusia-89', { nama: 'Howitzer gerak 152 mm Rusia', kelompok: RANTAI, acuan: '2S19 Msta-S', tahun: 1989, ukuran: [3.58, 11.92, 2.99] }, CATNYA.rusiaBelang, K => {
  K.luasMenara = [-2.4, 2.6, 1.7, .6, .5]; sasisTankRusia(K); rok(K, { x: 1.74, sisi: [[-3.0, .9], [-2.8, 1.36], [3.3, 1.36], [3.3, .72], [-2.75, .72]], n: 5, t: .035 }); sangga(K, -2.95, 1.2, 2.02, { a: .4, r: .135, rebah: -.05 });
  const g = [[0, -1.7], [.6, -1.7], [1.3, -1.05], [1.6, -.4], [1.6, 2.75], [1.45, 3.05], [0, 3.05]];
  menaraBesar(K, { ring: [.25, 1.25], z0: 1.42, zm: 1.98, z1: 2.58, g, atas: [.3, .85, .16], bawah: [.12, .35, .2, .2], mt: { y: -1.38, a: .44, t: .34, d: .5, e: 5, tirus: .6 },
    meriam: { y: -.75, z: 2.0, naik: 68, turun: 4, kal: .152, depan: 6.55, rb: .17, rm: .112, tebal: 1.9, rem: 'tiga', remSkala: 1.0, evak: [2.75, .9, .2], poros: .5 }, fn(M) {
      kubah(K, 'palkak', { x: .78, y: .35, z: 2.58, r: .34, t: .16 }); senapanMesin(K, 'mg', .78, -.32, 2.94, { tiang: .34, k: .95 }); palkaTank(K, 'palkap', { x: -.75, y: .5, z: 2.575, r: .32, di: 'cangkang', orang: 'penembak' }); bidikDi(K, M, -.66, { d: .42, t: .26 }); asapDi(K, M, 1, .5, 2.12, { n: 3, baris: 1 });
      DUA.forEach(([s, d]) => { pintuTegak(K, 'pintusisi' + d, { x: s * 1.605, y: .55, z: 1.82, w: .72, t: .32, sisi: d, engsel: 1 }); tanggaSisi(K, 'pegangan', s, 1.42, 1.6, 2.22, 1, .7); });
      // generator + ban berjalan pengisi peluru dari luar
      K.add('generator', `${kotak(1.1, .7, .3, .75, 2.2, 2.7, .03)}`, K.W.a); kisi(K, 'generator_kisi', { x: .75, y: 2.2, z: 2.856, w: .8, d: .5, n: 5 }); K.add('ban_peluru', `${prismaX([[2.0, 2.62], [3.28, 2.62], [3.4, 2.5], [3.4, 2.42], [3.2, 2.54], [2.0, 2.54]], -.95, -.35)} | bevel(sharp,0.01)`, K.W.b); K.ulang('ban_peluru_rol', silinder(.04, .52, 0, 0, 0, 'x', 10), deret(2.15, 3.2, 6).map(y => [-.65, y, 2.63]), BESI);
      pintuTegak(K, 'pintuekor', { x: .3, y: 3.05, z: 2.0, w: .7, t: .6, sisi: 'b', engsel: 1, miring: 8 }); antena(K, 'antena', 1.1, 2.75, 2.56);
    } });
});

/* ---------- 14. 2S35 ---------- ±11,9 × 3,6 × 3,0 m; laras 152 mm L/52. Ciri: menara tanpa awak bersudut tajam seperti intan, sungsang tertutup selubung kotak panjang, laras sangat panjang tanpa pengisap asap + rem bercelah, stasiun senjata kecil di atap. */
T('howitzer-gerak-rusia-15', { nama: 'Howitzer gerak 152 mm Rusia terbaru', kelompok: RANTAI, acuan: '2S35 Koalitsiya-SV', tahun: 2015, ukuran: [3.6, 11.9, 3.0] }, CATNYA.rusia, K => {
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
  badanGerak(K, { y0: -3.0, y1: 3.0, bw: 1.28, nb: .92, zs: .86, zd: 1.42, sisi: [[-3.0, .95], [-2.55, .42], [2.75, .42], [3.0, .8], [2.9, 1.42], [-1.35, 1.42], [-2.9, 1.08]], tk: { x: 1.115, w: .31, R: .27, lebar: .22, roda: deret(-1.85, 1.75, 5), gigi: [2.5, .66, .25], gigiN: 12, pemalas: [-2.5, .6, .24], rol: [[-1.5, .74], [-.4, .74], [.7, .74], [1.7, .74]], rr: .065, pola: 'gerigi', kendur: .02, baut: 6, gaya: 'jari', n: 6, pitch: .13 },
    lampu: [1.0, -2.6, 1.32], perkakas: [1.1, 1.3, 1.43], ys0: -2.55, kaitD: [-2.85, .8], rel: [-.8, .9] });
  palkaTank(K, 'palkas', { x: -.42, y: -1.75, z: 1.33, r: .29, engsel: 'l', di: 'lambung', rx: 12.4, orang: 'sopir', turun: .95 }); periskopLuar(K, 'periskop_sopir', [[-.64, -2.08, 1.23, 10], [-.42, -2.13, 1.22, 0], [-.2, -2.08, 1.23, -10]], .75); kisi(K, 'kisi', { x: 0, y: 2.35, z: 1.422, w: 1.7, d: .75, n: 8 }); DUA.forEach(([s]) => K.add('knalpot', kotak(.08, .4, .14, s * 1.3, 2.3, 1.2, .015), BAJA_TUA));
  K.add('pemecah_ombak', prismaX([[-2.75, 1.12], [-2.68, 1.13], [-2.62, 1.4], [-2.66, 1.4]], -1.0, 1.0), K.W.b);
  const g = [[0, -1.25], [.5, -1.25], [1.0, -.7], [1.12, .0], [1.02, .85], [.6, 1.35], [0, 1.35]];
  menaraBesar(K, { ring: [.05, .95], z0: 1.42, zm: 1.55, z1: 2.06, g, atas: [.45, .6, .35], mt: { y: -.72, a: .27, t: .24, d: .3, e: 3, tirus: .62 }, meriam: { y: -.45, z: 1.82, naik: 80, turun: 4, kal: .12, depan: 1.95, rb: .115, rm: .09, tebal: .7, rem: 'bibir', remSkala: .8, poros: .35 }, fn() {
      kubah(K, 'palkak', { x: -.38, y: .25, z: 2.06, r: .29, t: .13 }); palkaTank(K, 'palkap', { x: .4, y: .4, z: 2.055, r: .27, di: 'cangkang', orang: 'pengisi' }); periskopLuar(K, 'periskop', [[.25, -.1, 2.05, 0]], .8); DUA.forEach(([s]) => tanggaSisi(K, 'pegangan', s, .84, .5, 1.78, 1, .5)); antena(K, 'antena', .45, .95, 1.98, 1.3); K.ulang('gelang', 'torus(0.04,0.013,segs=12,rings=5) | rot(90,0,0)', [[.4, -.45, 2.08], [-.4, -.45, 2.08], [0, .85, 2.08]], BESI);
    } });
});

/* =====================================================================================================
   KELUARGA 2: MERIAM GERAK TERBUKA, RODA RANTAI (modern)
   ===================================================================================================== */
const cerukSungsang = (yt, { belakang: b, sw }, z) => kotak(sw + .12, b, 3, 0, yt + .22 + b / 2, z + 1.5);
/** Dudukan meriam terbuka berputar: meja, dua pipi, kursi juru tembak kiri, roda tangan, bidik, pengait peluru. T = [y,z] poros laras */
function dudukanTerbuka(K, { ring: [yr, r], z0, T: [yt, zt], w = .42, tebal = .07, pipi: gp, putar = .5, meriam: m, kursi = [[-1, .25, .1]], ceruk = 0, fn }) {
  // ceruk: lubang di meja (dan geladak, lewat `rongga` pemanggil) tempat sungsang turun saat laras mendongak penuh
  const cel = ceruk ? ` | cut(${cerukSungsang(yt, m, z0 - 1)})` : '';
  K.add('ring', `${silinder(r, .1, 0, yr, z0 - .01, 'z', 36)}${cel}`, K.W.c);
  K.part('menara', [0, yr, z0], ['y', -putar, putar], () => {
    K.add('meja', `${bubut([[0, z0 + .03], [r * .96, z0 + .03], [r, z0 + .07], [r, z0 + .12], [0, z0 + .14]], 32)} | move(0,${f(yr)},0)${cel}`, K.W.b);
    DUA.forEach(([s]) => { K.add('pipi', `${prismaX(gp, s * w - tebal / 2, s * w + tebal / 2)} | bevel(sharp,0.012)`, K.W.a); K.add('bantalan', `${bubut([[0, 0], [.16, 0], [.16, .05], [.11, .09], [0, .1]], 20)} | rot(0,${s * 90},0) | move${P(s * (w + tebal / 2), yt, zt)}`, K.W.b); K.ulang('pipi_baut', silinder(.02, .03, 0, 0, 0, 'x', 6), gp.map(([y, z]) => [s * (w + tebal / 2 + .008), y + (yt - y) * .18, z + (zt - z) * .18]), K.W.c); K.add('imbang', `${batang([s * (w - .12), yt - .1, z0 + .2], [s * (w - .12), yt - 1.0, zt - .28], .06)}`, K.W.b); });
    kursi.forEach(([s, y, dz], i) => { const x = s * (w + .42), z = z0 + .46 + dz; kursiTembak(K, `r_menara_kursi${i}`, x, y, z, [s * (w + .02), y, z0 + .3], { sandar: .32 }); engkol(K, `r_menara_roda${i}`, s * (w + .22), y - .5, z + .34, .15, s, .2); bidikMeriam(K, `r_menara_bidik${i}`, s * (w + .3), y - .62, z + .55, 1.1); K.add('bidik_lengan', batang([s * w, y - .55, z + .5], [s * (w + .3), y - .62, z + .57], .024), K.W.b); K.add('pijakan', `${kotak(.36, .3, .03, x, y - .5, z - .42, .008)} | add(${batang([s * w, y - .3, z0 + .2], [x, y - .48, z - .43], .022)})`, K.W.b); K.orang('duduk', x, y + .02, z + .025, i ? 'juru dongak' : 'juru arah'); });
    meriam(K, { y: yt, z: zt, sungsang: 'ulir', ...m }); fn?.();
  });
}

/* ---------- 16. 2S5 ---------- 8,33 × 3,25 × 2,76 m; meriam 152 mm L/54 tanpa kubah. Ciri: meriam panjang ramping telanjang rebah di atas badan rendah, sekop besar bertangkai di ekor, kabin sopir rendah di depan, 6 roda sasis 2S3. */
T('meriam-gerak-terbuka-75', { nama: 'Meriam gerak terbuka 152 mm', kelompok: TERBUKA, acuan: '2S5 Giatsint-S', tahun: 1975, ukuran: [3.25, 8.33, 2.76] }, CATNYA.soviet, K => {
  badanGerak(K, { y0: -3.7, y1: 3.45, bw: 1.58, nb: 1.12, zs: 1.08, zd: 1.72, sisi: [[-3.7, 1.02], [-3.25, .45], [3.2, .45], [3.45, .75], [3.45, 1.5], [1.6, 1.5], [1.4, 1.72], [-1.75, 1.72], [-3.6, 1.2]], tk: { x: 1.36, w: .48, R: .335, lebar: .28, roda: [-2.45, -1.72, -.9, .05, 1.0, 1.95], gigi: [-3.15, .8, .3], gigiN: 13, pemalas: [2.85, .68, .29], rol: [[-2.1, .98], [-.8, .98], [.5, .98], [1.8, .98]], rr: .08, pola: 'gerigi', kendur: .02, baut: 8 },
    sopir: [-.98, -2.05, 1.64, 15.7], lampu: [1.25, -3.35, 1.4], kisi: [{ x: .4, y: -2.65, z: 1.475, w: 1.2, d: .9, n: 8, rx: 15.7 }], ys0: -3.3, las: [-.6, .6], kabel: [[1.3, -1.4, 1.74], [1.42, -.7, 1.73], [1.35, -.1, 1.74]], kaitD: [-3.6, .85], rongga: [cerukSungsang(2.05, { belakang: 1.35, sw: .5 }, .88)] });
  kubah(K, 'palkak', { x: -.95, y: -1.25, z: 1.72, r: .3, t: .2, di: 'lambung', orang: 'komandan', turun: 1.0 }); bak(K, 'bak_peluru', [[1.12, .55, 1.72, .7, 1.5, .28], [-1.12, .75, 1.72, .7, 1.1, .28]]); sangga(K, -2.9, 1.4, 2.16, { a: .34, r: .12, rebah: -.05 }); K.add('knalpot', kotak(.12, .7, .2, 1.62, -1.9, 1.4, .02), BAJA_TUA);
  dudukanTerbuka(K, { ring: [2.35, .8], z0: 1.5, T: [2.05, 2.2], w: .36, pipi: [[1.55, 1.62], [2.95, 1.62], [2.7, 1.95], [2.25, 2.42], [1.85, 2.42], [1.65, 2.05]], putar: .26, ceruk: 1, kursi: [[-1, 2.45, 0]], meriam: { naik: 57, turun: 2, kal: .152, depan: 6.0, belakang: 1.35, rb: .16, rm: .098, tebal: 2.4, rem: 'ganda', remSkala: 1.05, sw: .5, sh: .5, sp: .5, poros: .85, buaian: { w: .38, h: .26, z: -.24, dari: -.7, sampai: 1.7 }, tabung: [[-.14, .24, .06, -.4, 1.6], [.14, .24, .06, -.4, 1.6]], jaga: .2 } });
  // pengisi peluru: baki & rantai di kanan; sekop besar
  K.add('baki_isi', `${prismaY([[.62, 1.98], [.66, 1.86], [.86, 1.86], [.9, 1.98], [.84, 1.91], [.68, 1.91]], 2.4, 3.3)}`, K.W.b); K.add('baki_isi_kaki', kotak(.1, .12, .36, .76, 2.9, 1.68), K.W.c); granatTitik(K, 'peluru_siap', [[.76, 3.2, 1.96]], .076, .7, CAT('#5c6440'), [[90, 0, 0]]);
  sekopBelakang(K, 3.42, .85, 2.3, { h: .95, sudut: 145 }); K.orang('berdiri', .55, 3.2, 1.5, 'pengisi', .1); K.add('tangga_ekor', pipa([[-1.3, 3.46, 1.45], [-1.3, 3.56, 1.45], [-1.0, 3.56, 1.45], [-1.0, 3.46, 1.45]], .016), BESI);
});

/* ---------- 17. 2S7 ---------- 13,1 × 3,38 × 3,0 m; meriam 203 mm L/55. Ciri: laras raksasa telanjang jauh melewati hidung, kabin awak tinggi menonjol di paling depan dengan jendela kecil, 7 roda, sekop buldoser raksasa di ekor. */
T('meriam-gerak-raksasa-75', { nama: 'Meriam gerak raksasa 203 mm', kelompok: TERBUKA, acuan: '2S7 Pion', tahun: 1975, ukuran: [3.38, 13.1, 3.0] }, CATNYA.soviet, K => {
  badanGerak(K, { y0: -5.1, y1: 4.6, bw: 1.6, nb: 1.12, zs: 1.1, zd: 1.7, sisi: [[-4.75, .95], [-4.4, .5], [4.2, .5], [4.6, .9], [4.6, 1.5], [3.0, 1.55], [-4.7, 1.55]], rongga: [kotak(2.06, 1.6, 1.2, 0, -3.9, 1.5), cerukSungsang(2.75, { belakang: 1.5, sw: .66 }, 1.12)], tk: { x: 1.4, w: .5, R: .335, lebar: .32, roda: deret(-2.95, 3.05, 7), gigi: [-3.95, .78, .32], gigiN: 13, pemalas: [3.95, .72, .3], rol: deret(-2.8, 2.8, 5).map(y => [y, .98]), rr: .075, pola: 'kembar', kendur: .02, baut: 8, pitch: .2 },
    ys0: -4.2, ys1: 4.3, las: [-1.5, 1.0, 2.6], rel: [-2.0, 2.4], kaitD: [-4.72, .85], perkakas: [1.35, -1.6, 1.56] });
  // kabin depan menonjol: berongga, kaca bening, 3 kursi & setir
  const kb = [[-5.3, 1.15], [-5.05, .95], [-3.05, .95], [-3.05, 2.28], [-3.2, 2.36], [-4.6, 2.36], [-5.25, 1.62]], w = 1.45;
  kabinKaca(K, { sisi: kb, w, lantai: 1.0, tk: .17, depan: [[-.72, 1.0, 1.96, .38], [.72, 1.0, 1.96, .38]], samping: [[-4.3, .55, 1.96, .36], [-3.55, .5, 1.98, .34]], kursi: [[-.75, -3.7], [0, -3.55], [.75, -3.7]], setir: -.75 });
  palkaTank(K, 'palkas', { x: -.75, y: -3.85, z: 2.36, r: .28, engsel: 'l', di: 'kabin', dalam: .001 }); palkaTank(K, 'palkak', { x: .75, y: -3.85, z: 2.36, r: .28, engsel: 'r', di: 'kabin', dalam: .001 }); lampu(K, 'lampu', DUA.map(([s]) => [s * 1.15, -5.36, 1.36]), .09);
  kisi(K, 'kisi', { x: 0, y: -2.2, z: 1.552, w: 2.4, d: 1.3, n: 12 }); bak(K, 'bak_sisi', [[-1.2, .2, 1.55, .6, 1.8, .34], [1.2, .2, 1.55, .6, 1.8, .34]]); K.add('knalpot', kotak(.12, .9, .24, 1.66, -2.4, 1.38, .02), BAJA_TUA); sangga(K, -.9, 1.56, 2.7, { a: .5, r: .19, rebah: 0 });
  dudukanTerbuka(K, { ring: [3.05, .95], z0: 1.5, T: [2.75, 2.7], w: .46, tebal: .09, pipi: [[2.0, 1.62], [3.8, 1.62], [3.5, 2.2], [3.0, 2.96], [2.5, 2.96], [2.2, 2.3]], putar: .26, ceruk: 1, kursi: [[-1, 3.2, 0], [1, 3.2, 0]], meriam: { naik: 60, turun: 1, kal: .203, depan: 10.05, belakang: 1.5, rb: .23, rm: .15, tebal: 3.2, rem: 'bibir', remSkala: .8, sw: .66, sh: .64, sp: .6, poros: 1.05, buaian: { w: .5, h: .3, z: -.32, dari: -.8, sampai: 2.4 }, tabung: [[-.17, .33, .08, -.5, 2.2], [.17, .33, .08, -.5, 2.2]], cincin: [[4.6, .24, .06]], jaga: .2 } });
  sekopBelakang(K, 4.62, 1.0, 2.7, { h: 1.1 }); K.add('derek_isi', `${batang([1.05, 4.2, 1.5], [1.05, 4.35, 2.5], .05)} | add(${batang([1.05, 4.35, 2.5], [.55, 4.55, 2.62], .04)}) | add(${batang([.55, 4.55, 2.6], [.55, 4.55, 2.2], .01)})`, K.W.b); K.orang('berdiri', -.75, 4.2, 1.52, 'pengisi');
});

/* ---------- 18. 2S4 ---------- 8,5 × 3,25 × 3,2 m; mortir 240 mm. Ciri: tabung mortir raksasa rebah di atas badan dengan alas besar terlipat di ekor, badan gaya 2S3 tanpa menara, kubah komandan kecil. Sesudah tiba, mortir diayun ke belakang (laras.x −1,4) sampai alasnya menapak tanah. */
T('mortir-gerak-raksasa-72', { nama: 'Mortir gerak raksasa 240 mm', kelompok: MORTIR, acuan: '2S4 Tyulpan', tahun: 1972, ukuran: [3.25, 8.5, 3.2] }, CATNYA.soviet, K => {
  badanGerak(K, { y0: -3.7, y1: 3.55, bw: 1.58, nb: 1.12, zs: 1.08, zd: 1.8, sisi: [[-3.7, 1.02], [-3.25, .45], [3.3, .45], [3.55, .8], [3.55, 1.8], [-1.6, 1.8], [-3.6, 1.2]], tk: { x: 1.36, w: .48, R: .335, lebar: .28, roda: [-2.45, -1.72, -.9, .05, 1.0, 1.95], gigi: [-3.15, .8, .3], gigiN: 13, pemalas: [2.9, .68, .29], rol: [[-2.1, .98], [-.8, .98], [.5, .98], [1.8, .98]], rr: .08, pola: 'gerigi', kendur: .02, baut: 8 },
    sopir: [-.98, -1.95, 1.7, 16.7], lampu: [1.25, -3.35, 1.42], kisi: [{ x: .45, y: -2.55, z: 1.515, w: 1.2, d: .95, n: 9, rx: 16.7 }], ys0: -3.3, perkakas: [1.38, -.6, 1.81], pintu: null });
  kubah(K, 'palkak', { x: -.95, y: -1.0, z: 1.8, r: .32, t: .24, di: 'lambung', orang: 'komandan', turun: 1.0 }); senapanMesin(K, 'mg', -.5, -1.2, 2.25, { tiang: .43, k: .8 }); palkaTank(K, 'palkap', { x: 1.0, y: .9, z: 1.795, a: .36, b: .45, engsel: 'r', di: 'lambung', orang: 'pengisi' }); K.add('knalpot', kotak(.12, .7, .2, 1.62, -1.9, 1.42, .02), BAJA_TUA);
  // mortir: berporos di ekor badan, berputar ke belakang (x positif = tegak lalu ke tanah)
  const zt = 2.42, yt = 3.45;
  K.part('laras', [0, 3.66, .85], ['x', -1.4, 0], () => {
    K.add('tabung', bubutY([[0, -1.1], [.2, -1.1], [.24, -1.0], [.24, -.5], [.2, -.4], [.19, 3.6], [.21, 3.62], [.21, 3.75], [.122, 3.75], [.122, 3.2], [0, 3.2]], 0, 2.95, zt, 28), K.W.a);
    K.ulang('gelang', bubutY([[.16, -.05], [.245, -.05], [.245, .05], [.16, .05], [.16, -.05]], 0, 0, 0, 24), [.4, 1.5, 2.6].map(d => [0, 2.95 - d, zt]), K.W.b); K.ulang('hentak', silinder(.07, 2.0, 0, 0, 0, 'y', 16), [[-.3, 2.5, zt + .02], [.3, 2.5, zt + .02]], K.W.b); K.ulang('hentak_klem', kotak(.8, .1, .22, 0, 0, 0, .02), [[0, 1.6, zt], [0, 3.35, zt]], K.W.b);
    K.add('rangka', DUA.map(([s]) => prismaX([[1.3, zt - .16], [3.6, zt - .16], [3.6, zt - .5], [3.35, zt - .56], [2.9, zt - .32], [1.3, zt - .26]], s * .42 - .04, s * .42 + .04)).reduce((a, b) => `${a} | add(${b})`), K.W.a);
    K.ulang('rangka_palang', kotak(.84, .1, .1, 0, 0, 0, .015), [[0, 1.5, zt - .22], [0, 2.9, zt - .26]], K.W.b); K.add('poros', silinder(.07, 1.5, 0, 3.66, .85, 'x', 18), BAJA); K.add('lengan_ayun', DUA.map(([s]) => `${prismaX([[3.58, .76], [3.74, .76], [3.8, 2.0], [3.7, 2.3], [3.58, 2.3]], s * .55 - .05, s * .55 + .05)} | add(${kotak(.2, .12, .14, s * .5, 3.62, 2.26, .01)})`).reduce((a, b) => `${a} | add(${b})`), K.W.b);
    // alas bundar besar berusuk di ekor, tegak saat jalan
    K.add('alas', `${bubutY([[0, 0], [.35, 0], [.4, -.1], [.95, -.2], [1.02, -.24], [1.02, -.32], [.0, -.32]], 0, 4.1, zt - .15, 32)}`, K.W.b); K.ulang('alas_rusuk', prismaX([[0, .35], [.18, .9], [.22, .9], [.1, .35]].map(([a, b]) => [a, b]), -.02, .02), lingkar(8, 1, () => [0, 4.14, zt - .15]), K.W.a, lingkar(8, 1, (_, __, t) => [0, (t * 180) / Math.PI, 0])); K.add('alas_sendi', silinder(.14, .3, 0, 4.12, zt, 'y', 18), BAJA);
  });
  K.ulang('engsel_ayun', kotak(.14, .16, .3, 0, 0, 0, .02), DUA.map(([s]) => [s * .72, 3.6, .85]), K.W.c); K.add('dudukan_laras', `${prismaY([[-.4, 1.8], [.4, 1.8], [.3, 2.18], [.2, 2.26], [-.2, 2.26], [-.3, 2.18]], -.15, .05)} | cut(${silinder(.2, 1, 0, 0, zt, 'y', 24)})`, K.W.b); antena(K, 'antena', 1.3, 2.9, 1.8, 1.4);
});

/* ---------- 19 & 20. M107 dan M110A2 ---------- sasis sama (5 roda besar, tanpa pemalas belakang, sekop buldoser), meriam ditukar. M107: 11,3 × 3,15 × 3,47 m, laras 175 mm ramping 10,5 m tanpa rem. M110A2: 10,73 × 3,15 × 3,14 m, laras 203 mm gemuk + rem dua sekat. */
function sasis107(K, m) {
  badanGerak(K, { y0: -2.95, y1: 2.8, bw: 1.55, nb: 1.05, zs: 1.02, zd: 1.42, tampang: [[1.05, 0], [1.05, 3]], sisi: [[-2.95, .95], [-2.55, .5], [2.6, .5], [2.8, .75], [2.8, 1.32], [.6, 1.32], [.35, 1.5], [-1.2, 1.5], [-2.85, 1.18]], tk: { x: 1.32, w: .46, R: .4, lebar: .32, roda: deret(-1.55, 1.75, 5), gigi: [-2.38, .84, .32], gigiN: 11, pemalas: [2.42, .52, .4], pola: 'karet', kendur: .06, baut: 10 },
    lampu: [.82, -2.88, 1.36], xLampu: .92, ys0: -2.45, ys1: 2.55, las: [], rel: [-1.0, .6], kaitD: [-2.85, .8], rongga: [cerukSungsang(1.25, m, 1.12)] });
  DUA.forEach(([s]) => K.add('geladak', `${kotak(.5, 4.6, .05, s * 1.3, .1, 1.1, .01)}`, K.W.b)); bak(K, 'bak_sisi', [[1.3, -.7, 1.12, .44, 1.5, .26], [-1.3, .1, 1.12, .44, 1.1, .26]]);
  palkaTank(K, 'palkas', { x: -.62, y: -1.55, z: 1.44, r: .29, engsel: 'l', di: 'lambung', rx: 11, orang: 'sopir', turun: .95 }); periskopLuar(K, 'periskop_sopir', [[-.62, -1.95, 1.34, 0], [-.4, -1.88, 1.35, -14]], .75); kisi(K, 'kisi', { x: .3, y: -1.75, z: 1.41, w: 1.0, d: 1.2, n: 11, rx: 11 }); K.add('knalpot', `${pipa([[1.08, -1.6, 1.2], [1.2, -1.4, 1.42], [1.2, -.4, 1.45]], .06)}`, BAJA_TUA);
  sekopBelakang(K, 2.86, .75, 2.4, { h: .95 }); K.add('pijakan_ekor', `${kotak(2.0, .5, .04, 0, 2.62, 1.34, .01)}`, K.W.b);
}
const dudukan107 = (K, m, fn) => dudukanTerbuka(K, { ring: [1.55, .82], z0: 1.32, T: [1.25, 2.7], w: .44, tebal: .08, pipi: [[.65, 1.45], [2.2, 1.45], [2.0, 2.15], [1.5, 2.94], [1.0, 2.94], [.75, 2.2]], putar: .52, ceruk: 1, kursi: [[-1, 1.55, 0], [1, 1.55, 0]], meriam: m, fn });
T('meriam-gerak-terbuka-62', { nama: 'Meriam gerak laras ramping 175 mm', kelompok: TERBUKA, acuan: 'M107 175 mm', tahun: 1962, ukuran: [3.15, 11.3, 3.47] }, CATNYA.hijau, K => {
  sasis107(K, { belakang: 1.1, sw: .56 }); sangga(K, -2.35, 1.3, 2.7, { a: .4, r: .155, rebah: -.1 });
  dudukan107(K, { naik: 60, turun: 1, kal: .175, depan: 9.1, belakang: 1.1, rb: .2, rm: .118, tebal: 2.8, rem: null, sw: .56, sh: .54, sp: .5, poros: .95, buaian: { w: .46, h: .28, z: -.3, dari: -.7, sampai: 1.8 }, tabung: [[-.16, .3, .075, -.5, 1.7], [.16, .3, .075, -.5, 1.7]], cincin: [[2.9, .19, .06]], jaga: .2 });
  K.add('derek_isi', `${prismaY([[.62, 1.98], [.66, 1.84], [.9, 1.84], [.94, 1.98], [.88, 1.9], [.68, 1.9]], 2.1, 2.95)} | add(${batang([.78, 2.4, 1.36], [.78, 2.45, 1.86], .05)})`, K.W.b); granatTitik(K, 'peluru_siap', [[.78, 2.9, 1.99]], .0875, .72, CAT('#5c6440'), [[90, 0, 0]]); K.orang('berdiri', -.35, 2.6, 1.36, 'pengisi');
});
T('howitzer-gerak-terbuka-77', { nama: 'Howitzer gerak terbuka 203 mm', kelompok: TERBUKA, acuan: 'M110A2 203 mm', tahun: 1977, ukuran: [3.15, 10.73, 3.14] }, CATNYA.nato, K => {
  sasis107(K, { belakang: 1.15, sw: .62 }); sangga(K, -2.35, 1.3, 2.7, { a: .42, r: .185, rebah: -.1 });
  dudukan107(K, { naik: 63, turun: 2, kal: .203, depan: 7.35, belakang: 1.15, rb: .235, rm: .148, tebal: 2.4, rem: 'ganda', remSkala: 1.08, sw: .62, sh: .58, sp: .5, poros: .95, buaian: { w: .5, h: .28, z: -.33, dari: -.7, sampai: 1.8 }, tabung: [[-.18, .33, .08, -.5, 1.7], [.18, .33, .08, -.5, 1.7]], cincin: [[2.5, .235, .07]], jaga: .2 });
  K.add('derek_isi', `${prismaY([[.6, 2.0], [.65, 1.84], [.92, 1.84], [.97, 2.0], [.9, 1.9], [.67, 1.9]], 2.1, 2.95)} | add(${batang([.78, 2.4, 1.36], [.78, 2.45, 1.86], .05)})`, K.W.b); granatTitik(K, 'peluru_siap', [[.785, 2.9, 2.0]], .1, .78, CAT('#5c6440'), [[90, 0, 0]]); K.orang('berdiri', -.78, 2.6, 1.36, 'pengisi'); gulungan(K, 'jaring', 1.3, .75, 1.28, .9, .12, KANVAS, 'y');
});

/* =====================================================================================================
   KELUARGA 3: MERIAM GERAK PERANG DUNIA II
   ===================================================================================================== */
/* ---------- 21. Bishop ---------- 5,64 × 2,77 × 2,83 m; sasis tank infanteri + meriam 25 pon. Ciri: kotak menara tinggi kaku seperti lemari, laras pendek menyembul tanpa rem, roda tiga-tiga berukuran campur, pintu besar di belakang menara. */
T('howitzer-gerak-kotak-42', { nama: 'Howitzer gerak menara kotak 1942', kelompok: PD2, acuan: 'Bishop 25-pdr', tahun: 1942, ukuran: [2.77, 5.64, 2.83] }, CATNYA.gurun, K => {
  lambung(K, { nama: 'lambung_bawah', sisi: [[-2.75, .85], [-2.45, .45], [2.35, .45], [2.7, .8], [2.7, 1.05], [-2.7, 1.05]], tampang: [[.8, 0], [.8, 3]], bahan: K.W.b });
  lambung(K, { sisi: [[-2.72, 1.0], [-2.1, 1.08], [-1.75, 1.42], [.9, 1.42], [1.0, 1.36], [2.6, 1.1], [2.7, 1.0]], tampang: [[.86, 0], [.86, 1.15], [.72, 3]] });
  spatbor(K, { x0: .78, x1: 1.36, y0: -2.45, y1: 2.45, z: 1.02, depan: [.3, .22], belakang: [.25, .2] });
  kaki(K, { x: 1.1, w: .36, R: .28, lebar: .2, dobel: false, roda: [-1.75, -1.1, -.48, .32, .94, 1.6], gigi: [2.35, .68, .29], gigiN: 16, pemalas: [-2.4, .66, .27], rol: [[-1.4, .84], [0, .84], [1.35, .84]], rr: .08, pola: 'gerigi', pitch: .125, t: .04, lengan: 'datar', bb: .8, kendur: .03, gaya: 'cekung', baut: 6 });
  pintuTegak(K, 'pintusopir', { x: 0, y: -1.92, z: 1.24, w: .5, t: .28, sisi: 'd', engsel: 1, miring: 45, tebal: .03 }); lampu(K, 'lampu', [[-1.05, -2.6, 1.12], [1.05, -2.6, 1.12]], .075, { jaga: false }); kisi(K, 'kisi', { x: 0, y: 1.75, z: 1.25, w: 1.2, d: 1.0, n: 9, rx: -9.3 }); drum(K, 'tangki', [[-1.08, 1.1, 1.18]], .15, .9, 'y'); K.add('knalpot', `${pipa([[1.0, .9, 1.12], [1.12, 1.2, 1.16], [1.12, 2.3, 1.16]], .06)}`, BAJA_TUA); kaitTank(K, 'kait', [[-.5, -2.6, .75], [.5, -2.6, .75]]); perkakas(K, 'alat', 1.1, -1.3, 1.05); bak(K, 'bak_sisi', [[-1.12, -1.2, 1.04, .34, .8, .22]]);
  const g = [[0, -1.05], [1.12, -1.05], [1.24, -.8], [1.24, .85], [1.12, 1.0], [0, 1.0]];
  menaraBesar(K, { ring: [-.15, .72], z0: 1.42, zm: 2.72, z1: 2.8, g, atas: [.05, .05, .05], meriam: { y: -.75, z: 2.0, naik: 15, turun: 5, kal: .0876, depan: 1.55, rb: .085, rm: .062, tebal: .4, rem: 'bibir', remSkala: .8, poros: .35, buaian: { w: .2, h: .16, z: -.18, dari: -.1, sampai: .75 } }, mt: { kotak: kotak(.62, .1, .78, 0, -1.08, 2.02, .02) }, fn() {
      DUA.forEach(([s, d]) => { pintuTegak(K, 'pintuekor' + d, { x: s * .3, y: 1.0, z: 2.1, w: .58, t: 1.05, sisi: 'b', engsel: s }); K.ulang('paku', silinder(.022, .02, 0, 0, 0, 'x', 7), [1.6, 2.1, 2.6].flatMap(z => [-.7, 0, .7].map(y => [s * 1.25, y, z])), K.W.b); K.ulang('las', kotak(.02, .035, 1.2), [-.75, .8].map(y => [s * 1.245, y, 2.05]), K.W.b); });
      K.ulang('paku_depan', silinder(.022, .02, 0, 0, 0, 'y', 7), DUA.flatMap(([s]) => [1.6, 2.1, 2.6].flatMap(z => [.5, .95].map(x => [s * x, -1.06, z]))), K.W.b); palkaTank(K, 'palkak', { x: .45, y: .2, z: 2.8, a: .34, b: .4, di: 'cangkang', orang: 'komandan' }); K.add('kipas', bubut([[0, 0], [.17, 0], [.17, .06], [.08, .1], [0, .1]], 18) + ' | move(-0.45,-0.3,2.8)', K.W.b); periskopLuar(K, 'periskop', [[-.45, .3, 2.8, 0]], .8); antena(K, 'antena', -.95, .75, 2.78, 1.2); K.add('celah_bidik', kotak(.2, .02, .07, -.62, -1.06, 2.35), HITAM);
    } });
  K.orang('berdiri', -.35, .1, .92, 'pengisi');
});

/* sasis tank Amerika bogi: dipakai Priest, Sexton, M12 */
function sasisBogi(K, { y1 = 2.75, hidung = 'bulat', zd = 1.35, lebarB = .86, bw = 1.28 }) {
  lambung(K, { nama: 'lambung_bawah', sisi: [[-2.7, .75], [-2.35, .42], [2.35, .42], [y1, .9], [y1, 1.12], [-2.75, 1.12]], tampang: [[lebarB, 0], [lebarB, 3]], bahan: K.W.b });
  K.add('hidung', `${prismaX(cr([[-2.1, .46], [-2.55, .5], [-2.85, .72], [-2.88, .98], [-2.65, 1.22], [-2.2, 1.32], [-2.0, 1.0]], 3, true), -lebarB - .02, lebarB + .02)}${hidung === 'baut' ? '' : ' | bevel(sharp,0.02)'}`, K.W.a);
  if (hidung === 'baut') K.ulang('hidung_flens', prismaX(cr([[-2.1, .43], [-2.58, .47], [-2.89, .7], [-2.92, .98], [-2.67, 1.25], [-2.2, 1.35], [-2.0, 1.0]], 3, true), -.025, .025), [[-.3, 0, 0], [.3, 0, 0]], K.W.b);
  kaki(K, { x: 1.12, w: .42, R: .26, lebar: .22, dobel: false, roda: [-1.78, -1.32, -.28, .18, 1.22, 1.68], gigi: [-2.42, .74, .3], gigiN: 13, pemalas: [2.28, .6, .28], rol: [[-1.45, 1.0], [.05, 1.0], [1.55, 1.0]], rr: .07, pola: 'pelat', pitch: .152, lengan: 'bogi', bb: lebarB, gaya: 'jari', n: 5, kendur: .02 });
  kaitTank(K, 'kait', [[-.5, -2.84, .62], [.5, -2.84, .62]]); lampuBelakang(K, DUA.map(([s]) => [s * .75, y1 + .02, 1.02])); return { zd, bw };
}
/* ---------- 22. M7 Priest ---------- 6,02 × 2,87 × 2,54 m (2,95 dengan mimbar mg). Ciri: "mimbar" bundar senapan mesin di kanan depan, ruang tembak terbuka berdinding tinggi, howitzer 105 mm tergeser ke kanan tanpa rem, tiga bogi roda, hidung bundar. */
T('howitzer-gerak-mimbar-42', { nama: 'Howitzer gerak bermimbar 105 mm', kelompok: PD2, acuan: 'M7 Priest', tahun: 1942, ukuran: [2.87, 6.02, 2.95] }, CATNYA.amerika, K => {
  sasisBogi(K, { hidung: 'baut' }); lambung(K, { nama: 'badan_depan', sisi: [[-2.45, 1.12], [-2.35, 1.3], [-1.5, 1.72], [-1.3, 1.72], [-1.3, 1.12]], tampang: [[1.34, 0], [1.34, 3]] }); lambung(K, { nama: 'geladak_mesin', sisi: [[1.35, 1.1], [1.35, 1.52], [2.65, 1.42], [2.78, 1.1]], tampang: [[1.34, 0], [1.34, 3]] });
  DUA.forEach(([s]) => K.add('sponson', kotak(.46, 3.0, .05, s * 1.11, .05, 1.13), K.W.b)); K.add('lantai_awak', kotak(1.7, 2.7, .05, 0, .05, .72), K.W.c);
  bakTembak(K, { z0: 1.12, z1: 2.32, bawah: [[0, -1.45], [1.36, -1.45], [1.36, 1.4], [0, 1.4]], atas: [[0, -1.15], [1.3, -1.15], [1.3, 1.4], [0, 1.4]], lantai: 1.13 - .0, celah: [.18, .8, 1.5, 2.6], rendah: [[-.35, 2, 1.98]], nama: 'bak' });
  kisi(K, 'kisi', { x: 0, y: 2.0, z: 1.475, w: 1.9, d: .95, n: 9, rx: -4.4 }); pintuTegak(K, 'pintusopir', { x: -.62, y: -1.92, z: 1.5, w: .62, t: .36, sisi: 'd', engsel: -1, miring: 63, tebal: .04, celah: true }); lampu(K, 'lampu', DUA.map(([s]) => [s * 1.05, -2.45, 1.36]), .08);
  // mimbar bundar + cincin senapan mesin
  K.add('mimbar', `${bubut([[.4, 1.1], [.43, 1.1], [.43, 2.55], [.4, 2.55], [.4, 1.1]], 28)} | move(1.0,-1.25,0) | cut(${kotak(1.2, .8, 1.3, .75, -.72, 2.1)})`, K.W.a); K.add('mimbar_cincin', `torus(.42,.035,segs=28,rings=8) | move(1.0,-1.25,2.56)`, K.W.b); K.part('mg', [1.0, -1.25, 2.58], ['y', -3.14, 3.14], () => { senapanMesin(K, 'mgs', 1.0, -1.82, 2.86, { tiang: .22, k: .95 }); K.add('lengan', kotak(.09, .26, .05, 1.0, -1.74, 2.61, .01), BESI); }); K.add('mimbar_lantai', silinder(.4, .03, 1.0, -1.25, 1.32, 'z', 24), K.W.c);
  meriamBak(K, { T: [.18, -.75, 1.95], z0: .75, putar: .4, w: .24, perisai: [-1.02, [[.42, 1.55], [.42, 2.35], [.3, 2.42]], 8], kursi: [[-1, .5, .62]], meriam: { naik: 35, turun: 5, kal: .105, depan: 1.75, belakang: .75, rb: .1, rm: .076, tebal: .6, rem: null, sw: .3, sh: .3, sp: .32, poros: .5, buaian: { w: .26, h: .18, z: -.2, dari: -.5, sampai: 1.15 }, tabung: [[0, .19, .06, -.5, 1.1]] } });
  rakPeluru(K, 'rak_kiri', deret(-.2, 1.15, 8).flatMap(y => [[-1.0, y], [-1.16, y]]), 1.14, .0525, .42, .3); rakPeluru(K, 'rak_kanan', deret(.1, 1.15, 6).flatMap(y => [[1.0, y], [1.16, y]]), 1.14, .0525, .42, .3); K.ulang('rak_pita', kotak(.36, 1.6, .03), [[-1.09, .48, 1.62], [1.09, .5, 1.62]], K.W.b);
  dudukGaya(K, -.6, -.95, .93, 'sopir', 0, .18, .5); K.add('kursi_sopir', `${kotak(.4, .4, .08, -.6, -.95, .89, .03)} | add(${kotak(.4, .07, .4, -.6, -.72, 1.12, .02)}) | add(${kotak(.1, .1, .14, -.6, -.95, .8)})`, KULIT); K.orang('berdiri', 1.0, -1.13, 1.34, 'penembak mimbar'); K.orang('berdiri', -.45, .75, .75, 'pengisi'); K.orang('berdiri', .55, .95, .75, 'pembantu');
  gulungan(K, 'terpal', 0, 2.55, 1.6, 1.8, .13, KANVAS); perkakas(K, 'alat', -1.15, 1.95, 1.5); DUA.forEach(([s]) => K.ulang('paku', silinder(.02, .02, 0, 0, 0, 'x', 7), deret(-1.1, 1.2, 7).map(y => [s * 1.37, y, 1.24]), K.W.b));
});

/* ---------- 23. Sexton ---------- 6,12 × 2,72 × 2,44 m. Ciri: bogi & hidung sama dengan sasis Amerika, tetapi ruang tembak setangkup membulat rendah tanpa mimbar, meriam 25 pon di tengah dengan rem dua sekat, sopir di kanan, rak kotak di geladak belakang. */
T('howitzer-gerak-kanada-43', { nama: 'Meriam gerak 25 pon Kanada', kelompok: PD2, acuan: 'Sexton 25-pdr', tahun: 1943, ukuran: [2.72, 6.12, 2.44] }, ['#6b6b4c', '#5a5a3f', '#4a4c3e'], K => {
  sasisBogi(K, {}); lambung(K, { nama: 'badan_depan', sisi: [[-2.5, 1.12], [-2.35, 1.3], [-1.75, 1.75], [-1.5, 1.8], [-1.5, 1.12]], tampang: [[1.3, 0], [1.3, 1.5], [1.18, 3]] }); lambung(K, { nama: 'geladak_mesin', sisi: [[1.35, 1.1], [1.35, 1.6], [2.65, 1.5], [2.9, 1.1]], tampang: [[1.3, 0], [1.3, 3]] }); DUA.forEach(([s]) => K.add('sponson', kotak(.46, 3.1, .05, s * 1.09, .0, 1.13), K.W.b)); K.add('lantai_awak', kotak(1.7, 2.8, .05, 0, 0, .72), K.W.c);
  bakTembak(K, { z0: 1.12, z1: 2.2, bawah: [[0, -1.55], [.9, -1.55], [1.32, -1.25], [1.32, 1.4], [0, 1.4]], atas: [[0, -1.1], [.85, -1.1], [1.22, -.85], [1.22, 1.4], [0, 1.4]], lantai: 1.13, celah: [0, .74, 1.55, 2.6], rendah: [[.2, 2, 1.95]] });
  pintuTegak(K, 'pintusopir', { x: .62, y: -2.02, z: 1.54, w: .55, t: .32, sisi: 'd', engsel: 1, miring: 53, tebal: .04, celah: true }); lampu(K, 'lampu', DUA.map(([s]) => [s * 1.0, -2.45, 1.36]), .08); kisi(K, 'kisi', { x: 0, y: 1.75, z: 1.572, w: 1.9, d: .5, n: 6, rx: -4.4 }); bak(K, 'bak_ekor', [[-.7, 2.35, 1.52, 1.1, .5, .3], [.7, 2.35, 1.52, 1.1, .5, .3]]);
  meriamBak(K, { T: [0, -.75, 1.88], z0: .75, putar: .35, w: .22, perisai: [-1.05, [[.38, 1.55], [.38, 2.28], [.26, 2.36]], 8], kursi: [[-1, .5, .6]], meriam: { naik: 40, turun: 9, kal: .0876, depan: 2.0, belakang: .7, rb: .082, rm: .056, tebal: .7, rem: 'ganda', remSkala: 1.15, sw: .26, sh: .26, sp: .3, poros: .46, buaian: { w: .24, h: .18, z: -.2, dari: -.45, sampai: 1.2 } } });
  rakPeluru(K, 'rak_kiri', deret(-.4, 1.2, 9).flatMap(y => [[-.98, y], [-1.12, y]]), 1.14, .044, .36, .18); rakPeluru(K, 'rak_kanan', deret(-.1, 1.2, 8).flatMap(y => [[.98, y], [1.12, y]]), 1.14, .044, .36, .18); K.ulang('rak_pita', kotak(.32, 1.7, .03), [[-1.05, .4, 1.46], [1.05, .55, 1.46]], K.W.b);
  K.add('kursi_sopir', `${kotak(.4, .4, .08, .64, -.92, .89, .03)} | add(${kotak(.4, .07, .4, .64, -.69, 1.12, .02)}) | add(${kotak(.1, .1, .14, .64, -.92, .8)})`, KULIT); dudukGaya(K, .64, -.92, .93, 'sopir', 0, .18, .5); K.orang('berdiri', -.4, .8, .75, 'pengisi'); K.orang('berdiri', .5, .8, .75, 'komandan');
  DUA.forEach(([s]) => { senapanMesin(K, `mg${s > 0 ? 'r' : 'l'}`, s * 1.05, .9, 2.25, { tiang: .3, k: .75 }); }); gulungan(K, 'terpal', -.0, 1.42, 2.04, 2.2, .1, KANVAS); antena(K, 'antena', -1.1, 1.25, 1.96, 1.3); perkakas(K, 'alat', -1.1, -1.55 + .4, 1.14);
});

/* ---------- 24. Wespe ---------- 4,81 × 2,28 × 2,3 m; howitzer 105 mm di sasis tank ringan. Ciri: mungil, 5 roda + 3 rol, badan depan rendah panjang, ruang tembak tinggi terbuka di ekor berdinding miring, rem dua sekat. */
T('howitzer-gerak-ringan-43', { nama: 'Howitzer gerak ringan 105 mm', kelompok: PD2, acuan: 'Sd.Kfz. 124 Wespe', tahun: 1943, ukuran: [2.28, 4.81, 2.3] }, CATNYA.jerman, K => {
  K.luas = [-2, 2.2, 1.05, 2]; lambung(K, { nama: 'lambung_bawah', sisi: [[-2.2, .8], [-1.95, .4], [2.05, .4], [2.3, .75], [2.3, 1.0], [-2.2, 1.0]], tampang: [[.72, 0], [.72, 3]], bahan: K.W.b, belang: false }); lambung(K, { sisi: [[-2.2, .92], [-1.55, 1.12], [-1.3, 1.36], [.3, 1.36], [.3, .9]], tampang: [[.86, 0], [.86, 1.15], [.74, 3]] });
  spatbor(K, { x0: .72, x1: 1.1, y0: -2.0, y1: 2.0, z: .98, depan: [.32, .26], belakang: [.25, .2] }); kaki(K, { x: .94, w: .3, R: .275, lebar: .17, dobel: false, roda: deret(-1.35, 1.35, 5), gigi: [-2.0, .7, .3], gigiN: 14, pemalas: [2.05, .56, .27], idler: { gaya: 'jari', n: 6 }, rol: [[-1.0, .87], [0, .87], [1.0, .87]], rr: .08, pola: 'gerigi', pitch: .11, t: .035, bb: .72, kendur: .02, baut: 6 });
  K.add('rumah_sopir', `${prismaX([[-1.62, 1.08], [-1.45, 1.5], [-.75, 1.5], [-.6, 1.3]], -.72, -.12)} | bevel(sharp,0.02)`, K.W.a); K.add('celah_sopir', kotak(.32, .04, .05, -.42, -1.545, 1.34, 0, [-22, 0, 0]), HITAM); palkaTank(K, 'palkas', { x: -.42, y: -1.08, z: 1.5, a: .24, b: .24, orang: 'sopir', turun: .95 });
  kisi(K, 'kisi', { x: .4, y: -.35, z: 1.362, w: .55, d: .9, n: 8 }); K.add('knalpot', `${silinder(.09, .9, 1.08, .6, 1.1, 'y', 16)} | add(${pipa([[.86, .1, 1.1], [1.08, .1, 1.1], [1.08, .2, 1.1]], .04)})`, BAJA_TUA); lampu(K, 'lampu', [[-.95, -1.95, 1.14]], .08, { jaga: false }); kaitTank(K, 'kait', [[-.45, -2.15, .7], [.45, -2.15, .7]]); perkakas(K, 'alat', .95, -1.1, 1.0);
  bakTembak(K, { z0: 1.0, z1: 2.22, bawah: [[0, .1], [.7, .1], [1.08, .4], [1.08, 2.0], [.95, 2.2], [0, 2.2]], atas: [[0, .5], [.6, .5], [.9, .78], [.9, 1.95], [.82, 2.1], [0, 2.1]], celah: [0, .72, 1.4, 2.5], rendah: [[1.55, 2.6, 1.72]], lantai: 1.03 });
  meriamBak(K, { T: [0, .72, 1.8], z0: 1.03, putar: .17, w: .24, perisai: [.4, [[.36, 1.42], [.36, 2.2], [.26, 2.26]], 10], kursi: [[-1, .55, .42]], meriam: { naik: 45, turun: 5, kal: .105, depan: 2.3, belakang: .6, rb: .098, rm: .07, tebal: .7, rem: 'ganda', remSkala: 1.05, sw: .28, sh: .28, sp: .3, poros: .5, buaian: { w: .25, h: .16, z: -.18, dari: -.4, sampai: 1.1 }, tabung: [[0, .18, .055, -.4, 1.05]] } });
  rakPeluru(K, 'rak_siap', deret(1.25, 1.95, 5).flatMap(y => [[.78, y]]), 1.04, .0525, .42, .16); K.add('rak_pita', kotak(.03, .8, .04, .71, 1.6, 1.4), K.W.b); K.orang('berdiri', .35, 1.65, 1.04, 'pengisi'); K.orang('berdiri', -.2, 1.85, 1.04, 'komandan'); K.add('radio', kotak(.3, .22, .24, -.75, 1.85, 1.35, .02), HITAM); antena(K, 'antena', -.85, 1.75, 1.72, 1.1); gulungan(K, 'terpal', 0, 2.28, 1.35, 1.3, .1, KANVAS); jeriken(K, 'jeriken', -.95, 2.12 - 1.6, 1.0, K.W.b);
});

/* ---------- 25. Hummel ---------- 7,17 × 2,97 × 2,81 m; howitzer 150 mm. Ciri: 8 roda kecil berpasangan + 4 rol, mesin di tengah, ruang tembak sangat tinggi terbuka di belakang, laras gemuk 150 mm tanpa rem, knalpot di sisi. */
T('howitzer-gerak-berat-43', { nama: 'Howitzer gerak berat 150 mm', kelompok: PD2, acuan: 'Sd.Kfz. 165 Hummel', tahun: 1943, ukuran: [2.97, 7.17, 2.81] }, CATNYA.jerman, K => {
  K.luas = [-2.9, 3, 1.35, 2.4]; lambung(K, { nama: 'lambung_bawah', sisi: [[-3.1, .9], [-2.8, .45], [2.85, .45], [3.1, .8], [3.1, 1.1], [-3.0, 1.1]], tampang: [[.92, 0], [.92, 3]], bahan: K.W.b, belang: false }); lambung(K, { sisi: [[-3.05, 1.05], [-2.35, 1.22], [-1.95, 1.55], [.2, 1.62], [.2, 1.0]], tampang: [[1.1, 0], [1.1, 1.3], [.95, 3]] });
  spatbor(K, { x0: .92, x1: 1.45, y0: -2.75, y1: 2.8, z: 1.1, depan: [.3, .22], belakang: [.2, .2] }); kaki(K, { x: 1.22, w: .4, R: .235, lebar: .22, roda: deret(-2.0, 2.05, 8), gigi: [-2.75, .74, .33], gigiN: 16, pemalas: [2.75, .62, .3], idler: { gaya: 'jari', n: 7 }, rol: [[-1.75, .97], [-.6, .97], [.6, .97], [1.75, .97]], rr: .1, pola: 'kembar', pitch: .125, lengan: 'daun', bb: .92, kendur: .02, baut: 6 });
  K.add('kabin_sopir', `${prismaX([[-2.25, 1.25], [-2.0, 1.72], [-1.2, 1.76], [-1.0, 1.55]], -1.0, 1.0)} | bevel(sharp,0.02)`, K.W.a); K.ulang('celah_sopir', kotak(.3, .04, .06, 0, 0, 0, 0, [-28, 0, 0]), [[-.55, -2.14, 1.52], [.55, -2.14, 1.52]], HITAM); DUA.forEach(([s, d]) => palkaTank(K, 'palkas' + d, { x: s * .55, y: -1.6, z: 1.74, a: .26, b: .25, orang: s < 0 ? 'sopir' : 'juru radio', turun: 1.0 }));
  kisi(K, 'kisi', { x: 0, y: -.5, z: 1.6, w: 1.5, d: .85, n: 8, rx: 1.9 }); DUA.forEach(([s]) => K.add('knalpot', `${silinder(.09, .8, s * 1.32, -.2, 1.25, 'y', 16)}`, BAJA_TUA)); lampu(K, 'lampu', [[-1.2, -2.7, 1.26]], .085, { jaga: false }); kaitTank(K, 'kait', [[-.5, -3.02, .8], [.5, -3.02, .8]]); perkakas(K, 'alat', 1.2, -1.6, 1.12); sangga(K, -2.45, 1.2, 2.18, { a: .3, r: .12, rebah: .1 });
  bakTembak(K, { z0: 1.1, z1: 2.74, bawah: [[0, .05], [.95, .05], [1.42, .45], [1.42, 2.7], [1.2, 3.02], [0, 3.02]], atas: [[0, .55], [.8, .55], [1.16, .9], [1.16, 2.6], [1.0, 2.82], [0, 2.82]], celah: [0, .86, 1.65, 3.0], rendah: [[2.05, 3.4, 2.35]], lantai: 1.13 });
  meriamBak(K, { T: [0, .95, 2.18], z0: 1.13, putar: .26, w: .3, perisai: [.5, [[.44, 1.68], [.44, 2.7], [.32, 2.78]], 12], kursi: [[-1, .6, .55]], meriam: { naik: 42, turun: 3, kal: .15, depan: 4.5, belakang: .85, rb: .145, rm: .105, tebal: 1.3, rem: null, sw: .4, sh: .4, sp: .42, poros: .62, buaian: { w: .34, h: .2, z: -.25, dari: -.6, sampai: 1.6 }, tabung: [[0, .25, .075, -.6, 1.45]] } });
  pintuTegak(K, 'pintuekor', { x: 0, y: 2.93, z: 1.72, w: .8, t: .95, sisi: 'b', engsel: 1, miring: 8 }); rakPeluru(K, 'rak_siap', deret(1.55, 2.55, 5).flatMap(y => [[1.1, y]]), 1.14, .075, .62); K.add('rak_pita', kotak(.03, 1.1, .04, 1.0, 2.05, 1.5), K.W.b); K.ulang('isian', silinder(.08, .3, 0, 0, .16, 'z', 16), deret(1.55, 2.4, 5).map(y => [-1.12, y, 1.14]), KUNINGAN); K.orang('berdiri', .5, 2.2, 1.14, 'pengisi'); K.orang('berdiri', -.55, 2.3, 1.14, 'komandan'); senapanMesin(K, 'mg', .85, 1.0, 2.86, { tiang: .15, k: .7 }); antena(K, 'antena', -1.08, 2.3, 2.34, 1.4); bak(K, 'bak_ekor', [[-1.2, 2.5 + .5, 1.12 - .0, .3, .1, .3]].slice(1));
});

/* ---------- 26. Karl-Gerät ---------- 11,15 × 3,16 × 4,38 m; mortir 600 mm, 124 ton. Ciri: badan kotak panjang datar seperti gerbong di atas 8 roda, tabung super gemuk pendek di dudukan raksasa di tengah, geladak & pagar awak, granat setinggi orang. */
T('mortir-gerak-raksasa-40', { nama: 'Mortir raksasa bergerak 600 mm', kelompok: PD2, acuan: 'Karl-Gerät 040', tahun: 1940, ukuran: [3.16, 11.15, 4.38] }, ['#74787a', '#606567'], K => {
  const L = 5.55; lambung(K, { nama: 'lambung', sisi: [[-L, .95], [-5.05, .5], [5.05, .5], [L, .95], [L, 1.75], [5.3, 1.95], [-5.3, 1.95], [-L, 1.75]], tampang: [[1.02, 0], [1.02, 1.22], [1.38, 1.22], [1.38, 3]], rongga: [kotak(1.7, 4.3, 1.1, 0, .2, 1.75), kotak(.76, .86, .8, -.8, -4.97, 1.66), kotak(.56, .86, .5, -.7, -4.97, 1.26)] });
  K.add('dasar_palung', kotak(1.72, 4.32, .04, 0, .2, 1.21), K.W.c);
  kaki(K, { x: 1.3, w: .5, R: .31, lebar: .32, roda: deret(-3.6, 3.6, 8), gigi: [-4.75, .74, .36], gigiN: 16, pemalas: [4.75, .72, .34], rol: deret(-3.4, 3.4, 6).map(y => [y, 1.02]), rr: .085, pola: 'kembar', pitch: .24, bb: 1.02, kendur: .02, baut: 10 });
  DUA.forEach(([s, d]) => { K.add('rok', `${kotak(.05, 9.6, .22, s * 1.555, 0, 1.36, .01)} | add(${kotak(.22, 9.6, .04, s * 1.46, 0, 1.45, .01)})`, K.W.a); K.ulang('paku', silinder(.028, .03, 0, 0, 0, 'x', 7), deret(-5.0, 5.0, 21).map(y => [s * 1.385, y, 1.68]), K.W.b); K.add('pagar', satukan([pipa([[s * 1.3, -5.0, 1.95], [s * 1.3, -5.0, 2.75], [s * 1.3, -2.5, 2.75], [s * 1.3, -2.5, 1.95]], .02), pipa([[s * 1.3, 2.9, 1.95], [s * 1.3, 2.9, 2.75], [s * 1.3, 5.0, 2.75], [s * 1.3, 5.0, 1.95]], .02)]), BESI); K.ulang('pagar_tiang', silinder(.016, .8, 0, 0, 0, 'z', 8), [-4.2, -3.3, 3.6, 4.3].map(y => [s * 1.3, y, 2.35]), BESI); K.ulang('pagar_rel', silinder(.012, 2.2, 0, 0, 0, 'y', 6), [[s * 1.3, -3.75, 2.35], [s * 1.3, 3.95, 2.35]], BESI); tanggaSisi(K, 'tangga', s, 1.38, 4.6, 1.0, 3, .36, .3); });
  kisi(K, 'kisi', { x: 0, y: -3.85, z: 1.955, w: 1.9, d: 1.2, n: 11 }); K.ulang('palka_geladak', `${kotak(.7, .7, .04, 0, 0, .02, .01)} | add(${pipa([[-.1, .2, .04], [-.1, .2, .09], [.1, .2, .09], [.1, .2, .04]], .012)})`, [[-.6, 3.6, 1.95], [.6, 3.6, 1.95], [0, 4.6, 1.95]], K.W.b); K.add('sopir_rumah', `${prismaX([[-5.38, 1.93], [-5.23, 2.38], [-4.5, 2.38], [-4.5, 1.93]], -1.22, -.38)} | bevel(sharp,0.02) | cut(${prismaX([[-5.33, 1.9], [-5.19, 2.34], [-4.54, 2.34], [-4.54, 1.9]], -1.18, -.42)}) | cut(${kotak(.5, .3, .13, -.8, -5.28, 2.19)})`, K.W.a); K.add('sopir_kaca', kotak(.5, .015, .14, -.8, -5.28, 2.19, 0, [-18, 0, 0]), BENING); K.add('sopir_kursi', `${kotak(.42, .4, .08, -.76, -4.84, 1.15, .02)} | add(${kotak(.42, .07, .4, -.76, -4.62, 1.4, .02)})`, KULIT); lampu(K, 'lampu', DUA.map(([s]) => [s * 1.1, -5.5, 1.62]), .11, { jaga: false }); kaitTank(K, 'kait', [[-.6, -5.5, .95], [.6, -5.5, .95]], -1);
  K.part('menara', [0, .7, 1.95], ['y', -.035, .035], () => {
    DUA.forEach(([s]) => { K.add('pipi', `${prismaX([[-1.6, 1.75], [2.5, 1.75], [2.3, 2.3], [1.25, 3.25], [.35, 3.25], [-.9, 2.35]], s * .98 - .09, s * .98 + .09)} | cut(${silinder(.2, 1, s * .98, -.55, 2.1, 'x', 20)}) | cut(${silinder(.24, 1, s * .98, 1.65, 2.2, 'x', 20)}) | bevel(sharp,0.02)`, K.W.a); K.add('bantalan', `${bubut([[0, 0], [.32, 0], [.32, .06], [.22, .12], [0, .13]], 26)} | rot(0,${s * 90},0) | move${P(s * 1.07, .8, 2.9)}`, K.W.b); K.ulang('pipi_baut', silinder(.035, .04, 0, 0, 0, 'x', 6), [[-1.3, 1.9], [-.2, 1.9], [.9, 1.9], [2.2, 1.9], [.1, 2.95], [1.5, 2.9]].map(([y, z]) => [s * 1.085, y, z]), BESI); });
    engkol(K, 'r_menara_engkol0', -1.3, 1.6, 2.6, .22, -1, .22); engkol(K, 'r_menara_engkol1', 1.3, -.2, 2.45, .2, 1, .2); K.add('panggung', `${kotak(.3, 1.5, .04, -1.25, 1.7, 1.99, .01)}`, K.W.c);
    K.part('laras', [0, .8, 2.9], ['x', -1.2, .06], () => {
      const tb = new Sub(); tb.add('tabung', bubutY([[0, -1.35], [.5, -1.35], [.58, -1.25], [.58, -.75], [.52, -.68], [.52, 1.5], [.47, 1.55], [.46, 3.1], [.52, 3.14], [.52, 3.34], [.3, 3.34], [.3, 1.0], [0, 1.0]], 0, 0, 0, 40), K.W.a); tb.ulang('gelang', bubutY([[.45, -.06], [.57, -.06], [.57, .06], [.45, .06], [.45, -.06]], 0, 0, 0, 34), [[0, -.1, 0], [0, -.85, 0], [0, -1.45, 0]], K.W.b);
      tb.add('buaian', `${prismaY([[-.84, -.2], [-.6, -.55], [.6, -.55], [.84, -.2], [.84, .12], [-.84, .12]], -1.5, .9)} | cut(${silinder(.53, 4, 0, 0, 0, 'y', 34)}) | bevel(sharp,0.02)`, K.W.b); tb.ulang('hentak', silinder(.12, 2.3, 0, 0, 0, 'y', 20), [[-.3, -.35, -.62], [.3, -.35, -.62], [-.42, -.4, .52], [.42, -.4, .52]], K.W.a); tb.add('klem', `${kotak(1.2, .14, .3, 0, -1.3, .42, .03)} | cut(${silinder(.53, 4, 0, 0, 0, 'y', 34)})`, K.W.b); tb.add('poros', `${silinder(.2, 2.2, 0, 0, 0, 'x', 26)} | cut(${silinder(.5, 3, 0, 0, 0, 'y', 26)})`, BAJA); tb.add('sungsang', `${bubutY([[0, -1.62], [.3, -1.62], [.36, -1.5], [.36, -1.34], [0, -1.34]], 0, 0, 0, 30)} | add(${kotak(.9, .06, .1, 0, 1.66, 0, .02)})`, BAJA);
      Sub.prototype.tempel.call(K, tb, K.awalan, [0, .8, 2.9], [-14, 0, 0]);
    });
  });
  // granat 600 mm berdiri di geladak belakang + derek kecil
  K.add('granat', `${bubut([[0, 0], [.26, 0], [.3, .05], [.3, 1.0], [.26, 1.3], [.14, 1.6], [.05, 1.72], [0, 1.72]], 26)} | rot(90,0,0) | move(0,5.3,2.38)`, CAT('#6d7068')); K.add('granat_pita', `${silinder(.305, .06, 0, 5.05, 2.38, 'y', 26)} | add(${silinder(.305, .06, 0, 4.35, 2.38, 'y', 26)})`, KUNINGAN); K.ulang('granat_dudukan', `${prismaY([[-.4, 0], [.4, 0], [.34, .3], [-.34, .3]], -.08, .08)} | cut(${silinder(.31, 1, 0, 0, .43, 'y', 24)})`, [[0, 4.95, 1.95], [0, 4.4, 1.95]], KAYU);
  dudukGaya(K, -.76, -4.86, 1.2, 'sopir', 0, .18, .5); K.orang('berdiri', -1.15, 3.3, 1.96, 'komandan'); K.orang('berdiri', -.35, 3.3, 1.96, 'pengisi'); K.orang('berdiri', .9, 3.3, 1.96, 'juru derek'); K.orang('berdiri', -.7, -2.7, 1.96, 'juru arah');
});

/* ---------- 27. SU-76M ---------- 4,97 × 2,74 × 2,1 m; meriam 76 mm. Ciri: badan rendah bermoncong miring, 6 roda kecil + 3 rol, ruang tembak terbuka di ekor dengan dinding depan miring & samping rendah, perisai laras bulat, rem dua sekat. */
T('meriam-gerak-ringan-42', { nama: 'Meriam gerak ringan 76 mm', kelompok: PD2, acuan: 'SU-76M', tahun: 1942, ukuran: [2.74, 4.97, 2.1] }, CATNYA.soviet, K => {
  lambung(K, { nama: 'lambung_bawah', sisi: [[-2.45, .82], [-2.1, .32], [2.2, .32], [2.42, .7], [2.42, .95], [-2.4, .95]], tampang: [[.85, 0], [.85, 3]], bahan: K.W.b }); lambung(K, { sisi: [[-2.45, .85], [-1.15, 1.36], [.1, 1.36], [.1, .85]], tampang: [[1.32, 0], [1.32, 1.0], [1.18, 3]] });
  spatbor(K, { x0: .85, x1: 1.36, y0: -2.05, y1: 2.2, z: .93, depan: [.28, .24], belakang: [.18, .18] }); kaki(K, { x: 1.14, w: .32, R: .28, lebar: .18, dobel: false, roda: deret(-1.6, 1.55, 6), gigi: [-2.18, .66, .28], gigiN: 14, pemalas: [2.12, .5, .27], idler: { gaya: 'cekung' }, rol: [[-1.0, .82], [0, .82], [1.0, .82]], rr: .08, pola: 'gerigi', pitch: .115, t: .035, bb: .85, kendur: .02, baut: 6 });
  palkaTank(K, 'palkas', { x: 0, y: -1.62, z: 1.18, a: .3, b: .26, engsel: 'b', di: 'lambung', rx: 21.4, orang: 'sopir', turun: .85 }); periskopLuar(K, 'periskop_sopir', [[0, -1.98, 1.03, 0]], .8); kisi(K, 'kisi', { x: .75, y: -.45, z: 1.362, w: .5, d: .75, n: 7 }); K.add('knalpot', `${pipa([[1.15, -.7, 1.12], [1.32, -.6, 1.14], [1.32, .0, 1.14]], .05)}`, BAJA_TUA); lampu(K, 'lampu', [[-.95, -1.95, 1.2]], .08, { jaga: false }); kaitTank(K, 'kait', [[-.5, -2.38, .68], [.5, -2.38, .68]]); perkakas(K, 'alat', -1.1, -1.2, .96);
  bakTembak(K, { z0: .93, z1: 2.04, bawah: [[0, -.35], [.95, -.35], [1.32, .05], [1.32, 2.3], [0, 2.3]], atas: [[0, .25], [.85, .25], [1.12, .55], [1.12, 2.2], [0, 2.2]], celah: [0, .7, 1.35, 1.95], rendah: [[1.0, 3, 1.62]], lantai: .96 });
  meriamBak(K, { T: [0, .35, 1.64], z0: .96, putar: .28, w: .2, perisai: null, kursi: [[-1, .6, .42]], meriam: { naik: 25, turun: 3, kal: .076, depan: 2.75, belakang: .6, rb: .07, rm: .045, tebal: 1.0, rem: 'ganda', remSkala: 1.3, sw: .22, sh: .24, sp: .26, poros: .42, buaian: { w: .2, h: .14, z: -.15, dari: -.4, sampai: 1.0 }, tabung: [[0, .13, .042, -.3, .9]] }, fn() { K.add('perisai_bola', `${bola(.34, .3, .3, 0, -.02, 1.64, 24)} | cut(${kotak(2, 1, 2, 0, .56, 1.64)})`, K.W.a); } });
  rakPeluru(K, 'rak_siap', deret(1.2, 2.1, 7).flatMap(y => [[1.0, y], [.88, y + .05]]), .97, .04, .3, .28); K.add('rak_pita', kotak(.3, 1.05, .03, .95, 1.67, 1.3), K.W.b); K.orang('berdiri', .4, 1.4, .97, 'pengisi'); K.orang('berdiri', -.35, 1.75, .97, 'komandan'); pintuTegak(K, 'pintuekor', { x: .35, y: 2.27, z: 1.27, w: .7, t: .6, sisi: 'b', engsel: 1, miring: 5 }); gulungan(K, 'terpal', -.0, 2.36, 1.7, 1.9, .09, KANVAS); antena(K, 'antena', -1.05, .7, 2.0, 1.1);
});

/* ---------- 28. ISU-152 ---------- 9,18 × 3,07 × 2,48 m; meriam-howitzer 152 mm. Ciri: rumah meriam kotak tinggi di depan sasis tank berat, topeng laras cor besar, laras gemuk + rem bercelah, 6 roda kecil dengan 3 rol, drum bahan bakar silinder di ekor. */
T('meriam-serbu-berat-44', { nama: 'Meriam serbu berat 152 mm', kelompok: PD2, acuan: 'ISU-152', tahun: 1944, ukuran: [3.07, 9.18, 2.48] }, CATNYA.soviet, K => {
  lambung(K, { nama: 'lambung_bawah', sisi: [[-3.25, .95], [-2.85, .5], [3.05, .5], [3.4, .95], [3.4, 1.15], [-3.25, 1.1]], tampang: [[.95, 0], [.95, 3]], bahan: K.W.b }); lambung(K, { sisi: [[-3.3, 1.05], [-2.95, 1.12], [-2.2, 2.42], [.35, 2.42], [.7, 1.6], [2.55, 1.6], [3.4, 1.1], [3.4, 1.0]], tampang: [[.9, 0], [.9, 1.05], [1.5, 1.05], [1.5, 1.2], [1.24, 2.6]] });
  spatbor(K, { x0: .95, x1: 1.53, y0: -3.0, y1: 3.1, z: 1.07, depan: [.35, .3], belakang: [.3, .25] }); kaki(K, { x: 1.22, w: .62, R: .275, lebar: .4, roda: deret(-2.15, 2.15, 6), gigi: [2.95, .78, .33], gigiN: 14, pemalas: [-2.95, .72, .3], rol: [[-1.5, .98], [0, .98], [1.5, .98]], rr: .09, pola: 'gerigi', pitch: .16, bb: .95, kendur: .02, baut: 8 });
  K.add('celah_sopir', `${kotak(.4, .08, .2, -.72, -2.66, 1.68, .02, [-30, 0, 0])}`, K.W.b); K.add('celah_sopir_kaca', kotak(.26, .04, .05, -.72, -2.72, 1.68, 0, [-30, 0, 0]), KACA); kubah(K, 'palkak', { x: .78, y: -1.15, z: 2.42, r: .28, t: .05, kaca: 0, di: 'lambung', orang: 'komandan', turun: 1.1 }); palkaTank(K, 'palkap', { x: -.72, y: -1.15, z: 2.42, r: .29, di: 'lambung', orang: 'penembak' }); palkaTank(K, 'palkal', { x: .1, y: -.1, z: 2.42, a: .42, b: .26, di: 'lambung' }); K.part('mg', [.78, -1.15, 2.5], ['y', -3.14, 3.14], () => senapanMesin(K, 'mgs', .78, -1.84, 2.82, { tiang: .36, k: 1 })); periskopLuar(K, 'periskop', [[-.72, -1.62, 2.42, 0], [.35, -1.7, 2.42, 0], [.78, -.66, 2.42, 180]], .85);
  kisi(K, 'kisi', { x: 0, y: 1.7, z: 1.602, w: 1.2, d: .9, n: 8 }); DUA.forEach(([s]) => kisi(K, `kisi_sisi${s > 0 ? 'r' : 'l'}`, { x: s * .98, y: 1.7, z: 1.602, w: .4, d: 1.1, n: 10 })); DUA.forEach(([s]) => { drum(K, 'drum', [[s * 1.36, 1.75, 1.4], [s * 1.36, .45, 1.4]], .18, .95, 'y'); K.ulang('pegangan', pipa([[0, -.35, 0], [s * .08, -.35, .02], [s * .08, .35, .02], [0, .35, 0]], .016), [[s * 1.33, -1.6, 1.95], [s * 1.33, -.5, 1.95]], BESI); }); kabel(K, 'kabel', [[-1.45, -2.4, 1.12], [-1.46, -1.4, 1.12], [-1.44, -.3, 1.12]]); lampu(K, 'lampu', [[-1.2, -3.0, 1.32]], .085, { jaga: false }); kaitTank(K, 'kait', [[-.6, -3.22, .8], [.6, -3.22, .8]]); K.ulang('knalpot', `${bubutY([[.05, 0], [.08, 0], [.08, .3], [.05, .3], [.05, 0]], 0, 0, 0, 14)} | rot(-25,0,180)`, [[-.4, 3.15, 1.32], [.4, 3.15, 1.32]], BAJA_TUA);
  K.part('laras', [.12, -2.15, 1.82], ['x', -.35, .05], () => { K.add('topeng', `loft([${[[0, .58, .5], [.35, .56, .46], [.62, .4, .36], [.72, .26, .26]].map(([d, a, b]) => `(${f(d)},${`[${cr([[-a, -b], [a, -b], [a, b], [-a, b]], 3, true).map(([x, z]) => `(${f(x + .12)},${f(z + 1.82)})`).join(',')}]`})`).join(',')}]) | rot(90,0,0) | move(0,-2.3,0)`, K.W.a); K.ulang('topeng_baut', silinder(.03, .04, 0, 0, 0, 'y', 7), DUA.flatMap(([s]) => [1.5, 1.82, 2.14].map(z => [.12 + s * .47, -2.7, z])), K.W.b); Sub.prototype.tempel.call(K, larasMeriam({ kal: .152, depan: 3.1, rb: .17, rm: .115, tebal: 1.7, rem: 'celah', remSkala: .8, remN: 6, sungsang: null, catA: K.W.a, catB: K.W.b }), K.awalan, [.12, -2.15, 1.82]); });
  K.orang('duduk', -.72, -1.75, 1.2, 'sopir');
});

/* ---------- 29. M12 ---------- 6,73 × 2,67 × 2,88 m; meriam 155 mm Prancis di sasis tank menengah. Ciri: laras pendek-gemuk telanjang rebah di atas badan, mesin di tengah, kabin depan rendah dengan dua tutup sopir, dudukan meriam terbuka di ekor, sekop buldoser. */
T('meriam-gerak-amerika-42', { nama: 'Meriam gerak terbuka 155 mm 1942', kelompok: PD2, acuan: 'M12 GMC', tahun: 1942, ukuran: [2.67, 6.73, 2.7] }, CATNYA.amerika, K => {
  sasisBogi(K, { y1: 2.75 }); lambung(K, { sisi: [[-2.5, 1.12], [-2.35, 1.3], [-1.6, 1.95], [-.6, 1.95], [-.6, 1.58], [.95, 1.58], [.95, 1.12]], tampang: [[1.32, 0], [1.32, 3]] }); DUA.forEach(([s, d]) => { K.add('sponson', kotak(.46, 1.85, .05, s * 1.1, 1.85, 1.13), K.W.b); K.add('dinding_ekor', `${prismaX([[.95, 1.12], [2.75, 1.12], [2.75, 1.45], [1.2, 1.7], [.95, 1.7]], s * 1.3 - .02, s * 1.3 + .02)}`, K.W.a); pintuTegak(K, 'pintusopir' + d, { x: s * .62, y: -2.02, z: 1.62, w: .62, t: .38, sisi: 'd', engsel: s, miring: 49, tebal: .04, celah: true }); palkaTank(K, 'palkas' + d, { x: s * .62, y: -1.12, z: 1.95, a: .3, b: .3, di: 'lambung', orang: s < 0 ? 'sopir' : 'komandan', turun: 1.0 }); });
  K.add('lantai_awak', kotak(1.7, 1.75, .05, 0, 1.85, .95), K.W.c); kisi(K, 'kisi', { x: 0, y: .1, z: 1.582, w: 2.0, d: 1.2, n: 11 }); lampu(K, 'lampu', DUA.map(([s]) => [s * 1.02, -2.45, 1.36]), .08); sangga(K, -1.75, 1.8, 2.24, { a: .3, r: .13, rebah: 0 });
  dudukanTerbuka(K, { ring: [1.65, .74], z0: .98, T: [1.4, 2.12], w: .36, pipi: [[.95, 1.12], [2.3, 1.12], [2.1, 1.75], [1.65, 2.34], [1.15, 2.34], [.98, 1.8]], putar: .24, kursi: [[-1, 1.75, .3]], meriam: { naik: 30, turun: 5, kal: .155, depan: 4.25, belakang: 1.05, rb: .165, rm: .115, tebal: 1.6, rem: null, sw: .46, sh: .46, sp: .46, poros: .82, buaian: { w: .4, h: .3, z: -.27, dari: -.6, sampai: 1.6 }, cincin: [[2.2, .165, .06]], jaga: .15 } });
  sekopBelakang(K, 2.8, .95, 2.2, { h: .8, sudut: 150 }); rakPeluru(K, 'rak_siap', deret(1.45, 2.5, 6).map(y => [1.12, y]), 1.16, .0775, .6); K.add('rak_pita', kotak(.03, 1.25, .04, 1.02, 1.97, 1.5), K.W.b); K.orang('berdiri', .55, 2.35, .98, 'pengisi'); gulungan(K, 'terpal', -.85, -.2, 1.68, .9, .1, KANVAS); perkakas(K, 'alat', 1.12, -.0, 1.6); DUA.forEach(([s]) => K.ulang('paku', silinder(.02, .02, 0, 0, 0, 'x', 7), deret(-1.4, .8, 7).map(y => [s * 1.325, y, 1.24]), K.W.b));
});

/* ---------- 30. M40 ---------- 9,1 × 3,15 × 2,84 m; meriam 155 mm laras panjang. Ciri: sasis tank menengah diperlebar dengan bogi pegas mendatar & rantai lebar, laras panjang bertabung pemulih besar rebah sampai jauh ke depan, panggung awak & sekop di ekor. */
T('meriam-gerak-amerika-45', { nama: 'Meriam gerak laras panjang 155 mm 1945', kelompok: PD2, acuan: 'M40 GMC', tahun: 1945, ukuran: [3.15, 9.1, 2.84] }, CATNYA.amerika, K => {
  const bw = 1.4; lambung(K, { nama: 'lambung_bawah', sisi: [[-3.1, .85], [-2.75, .45], [2.9, .45], [3.15, .85], [3.15, 1.15], [-3.05, 1.15]], tampang: [[.95, 0], [.95, 3]], bahan: K.W.b }); K.add('hidung', `${prismaX(cr([[-2.4, .5], [-2.95, .55], [-3.25, .8], [-3.27, 1.05], [-3.0, 1.28], [-2.5, 1.32], [-2.3, 1.0]], 3, true), -.96, .96)} | bevel(sharp,0.02)`, K.W.a);
  lambung(K, { sisi: [[-2.9, 1.15], [-2.75, 1.32], [-2.1, 1.88], [-1.0, 1.88], [-1.0, 1.55], [1.15, 1.55], [1.15, 1.15]], tampang: [[bw, 0], [bw, 3]] }); spatbor(K, { x0: .95, x1: 1.56, y0: -2.6, y1: 2.9, z: 1.15, depan: [.32, .25], belakang: [.2, .2] });
  kaki(K, { x: 1.27, w: .56, R: .26, lebar: .4, roda: [-2.0, -1.5, -.4, .1, 1.2, 1.7], gigi: [-2.75, .76, .31], gigiN: 13, pemalas: [2.55, .64, .3], rol: [[-1.75, 1.0], [-.15, 1.0], [1.45, 1.0]], rr: .075, pola: 'kembar', pitch: .16, lengan: 'datar', bb: .95, gaya: 'jari', n: 5, kendur: .02 });
  DUA.forEach(([s, d]) => { palkaTank(K, 'palkas' + d, { x: s * .72, y: -1.55, z: 1.88, r: .27, di: 'lambung', engsel: s < 0 ? 'l' : 'r', orang: s < 0 ? 'sopir' : 'komandan', turun: 1.0 }); K.add('dinding_ekor', `${prismaX([[1.15, 1.15], [3.1, 1.15], [3.1, 1.4], [1.5, 1.62], [1.15, 1.62]], s * 1.4 - .02, s * 1.4 + .02)}`, K.W.a); }); periskopLuar(K, 'periskop', DUA.map(([s]) => [s * .72, -1.98, 1.88, 0]), .8); K.add('lantai_awak', kotak(1.86, 1.95, .05, 0, 2.1, .98), K.W.c); kisi(K, 'kisi', { x: 0, y: .1, z: 1.552, w: 2.2, d: 1.5, n: 13 }); lampu(K, 'lampu', DUA.map(([s]) => [s * 1.15, -2.85, 1.4]), .08); sangga(K, -2.35, 1.66, 2.41, { a: .34, r: .14, rebah: -.05 }); kaitTank(K, 'kait', [[-.55, -3.24, .7], [.55, -3.24, .7]]); lampuBelakang(K, DUA.map(([s]) => [s * .8, 3.17, 1.02]));
  dudukanTerbuka(K, { ring: [1.95, .82], z0: 1.01, T: [1.65, 2.28], w: .42, tebal: .08, pipi: [[1.15, 1.16], [2.65, 1.16], [2.45, 1.85], [1.95, 2.52], [1.35, 2.52], [1.18, 1.9]], putar: .31, ceruk: 1, kursi: [[-1, 2.0, .3], [1, 2.0, .3]], meriam: { naik: 55, turun: 5, kal: .155, depan: 7.2, belakang: 1.2, rb: .175, rm: .11, tebal: 2.2, rem: null, sw: .5, sh: .48, sp: .46, poros: .92, buaian: { w: .42, h: .26, z: -.26, dari: -.6, sampai: 1.9 }, tabung: [[-.16, .3, .08, -.5, 1.9], [.16, .3, .08, -.5, 1.9]], jaga: .15 } });
  sekopBelakang(K, 3.18, .95, 2.4, { h: .85, sudut: 150 }); K.add('lantai_lipat', `${kotak(1.7, .5, .04, 0, 3.3, 1.02, .01)} | add(${pipa([[-.8, 3.5, 1.04], [-.8, 3.5, 1.5], [.8, 3.5, 1.5], [.8, 3.5, 1.04]], .018)})`, K.W.b); K.orang('berdiri', .72, 2.85, 1.02, 'pengisi'); bak(K, 'bak_sisi', [[1.2, 2.55, 1.17, .3, .8, .3], [-1.2, 2.55, 1.17, .3, .8, .3]]); perkakas(K, 'alat', -1.2, .2, 1.57);
});

/* ---------- 31. M50 Ontos ---------- 3,83 × 2,6 × 2,13 m. Ciri: enam meriam tanpa tolak balik 106 mm mengapit kubah mungil (tiga di tiap sisi), badan pendek bermuka miring, 4 roda besar per sisi, senapan bidik di atas laras luar. */
T('meriam-tanpa-tolak-enam-55', { nama: 'Kendaraan enam meriam tanpa tolak balik', kelompok: TERBUKA, acuan: 'M50 Ontos', tahun: 1955, ukuran: [2.6, 3.83, 2.13] }, CATNYA.hijau, K => {
  lambung(K, { sisi: [[-1.75, .72], [-1.45, .36], [1.5, .36], [1.72, .62], [1.72, 1.4], [.1, 1.5], [-.45, 1.45], [-1.7, .95]], tampang: [[.72, 0], [.72, .84], [1.2, .84], [1.2, 1.05], [.95, 1.8]] }); spatbor(K, { x0: .72, x1: 1.24, y0: -1.5, y1: 1.55, z: .84, depan: [.2, .2], belakang: [.12, .16] });
  kaki(K, { x: .98, w: .5, R: .29, lebar: .22, dobel: false, roda: deret(-.98, 1.0, 4), gigi: [-1.42, .62, .21], gigiN: 11, pemalas: [1.45, .52, .21], pola: 'karet', pitch: .13, bb: .72, kendur: .02, baut: 6 });
  palkaTank(K, 'palkas', { x: -.52, y: -.95, z: 1.25, r: .25, engsel: 'l', di: 'lambung', rx: 21.8, orang: 'sopir', turun: .85 }); periskopLuar(K, 'periskop_sopir', [[-.52, -1.27, 1.1, 0]], .75); kisi(K, 'kisi', { x: .42, y: -1.0, z: 1.232, w: .8, d: .75, n: 7, rx: 21.8 }); lampu(K, 'lampu', DUA.map(([s]) => [s * .92, -1.62, 1.12]), .07); pintuTegak(K, 'pintubl', { x: -.3, y: 1.725, z: 1.0, w: .58, t: .72, sisi: 'b', engsel: -1 }); pintuTegak(K, 'pintubr', { x: .3, y: 1.725, z: 1.0, w: .58, t: .72, sisi: 'b', engsel: 1 }); kaitTank(K, 'kait', [[-.42, -1.68, .62], [.42, -1.68, .62]]); lampuBelakang(K, DUA.map(([s]) => [s * 1.05, 1.73, 1.0])); K.add('knalpot', kotak(.1, .5, .14, 1.2, -.6, 1.02, .015), BAJA_TUA);
  cincinRing(K, .35, 1.49, .48); K.part('menara', [0, .35, 1.5], ['y', -.7, .7], () => {
    menaraCor(K, [[1.52, .5, .52, .5, 2.4], [1.72, .5, .5, .5, 2.4], [1.9, .36, .34, .4, 2.3], [1.95, .2, .18, .22, 2]], .35); palkaTank(K, 'palkak', { x: 0, y: .42, z: 1.94, r: .24, di: 'cangkang', orang: 'komandan', turun: 1.05 });
    K.part('laras', [0, .3, 1.72], ['x', -.35, .17], () => {
      K.add('poros', silinder(.08, 2.2, 0, .3, 1.72, 'x', 18), K.W.b); const pos = [[.68, 1.7], [.98, 1.56], [.98, 1.9]], semua = DUA.flatMap(([s]) => pos.map(([x, z]) => [s * x, 0, z]));
      K.ulang('tabung', bubutY([[0, -.75], [.09, -.75], [.09, -.1], [.066, .0], [.066, 2.1], [.075, 2.12], [.075, 2.18], [.0525, 2.18], [.0525, 1.8], [0, 1.8]], 0, .3, 0, 20), semua, K.W.a); K.ulang('corong', `${bubutY([[.04, -1.0], [.1, -1.0], [.055, -.86], [.09, -.74], [.03, -.74], [.03, -.86], [.04, -1.0]], 0, .3, 0, 18)}`, semua, K.W.c); K.ulang('kamar_lubang', silinder(.012, .02, 0, 0, 0, 'z', 6), semua.flatMap(([x, , z]) => [.45, .6, .75, .9].map(y => [x, y, z + .088])), HITAM);
      DUA.forEach(([s]) => { K.add('rangka', satukan([kotak(.08, .3, .5, s * .83, .3, 1.73, .015), kotak(.4, .08, .08, s * .83, .2, 1.72, .012), kotak(.07, .1, .46, s * .98, -.4, 1.73, .012), kotak(.36, .07, .07, s * .83, -.4, 1.7, .012), batang([s * .83, .3, 1.72], [s * .83, -.4, 1.72], .035)]), K.W.b); K.add('senapan_bidik', `${kotak(.05, .4, .07, s * .98, .25, 2.03, .008)} | add(${silinder(.012, .8, s * .98, -.35, 2.035, 'y', 8)})`, SENJATA); });
    }); senapanMesin(K, 'mg', .32, .12, 2.02, { tiang: .1, k: .6 });
  });
});

/* ---------- 2. M109A7 ---------- 9,7 × 3,9 (dengan keranjang) × 3,3 m (3,7 dengan mg). Badan sasis baru lebih panjang, menara lebar bersisi tegak. Berongga: ada berkas isi (`-dalam`).
   Ciri: menara kotak lebar dengan peti di sisi & rak besar di ekor, laras 39 kaliber berpengisap, 7 roda, rok pelat, pintu belakang, penyangga laras jarak jauh. */
const A7 = {
  // ruang tembak: di belakang sekat mesin (y > −.75), lantai .62; menara menyatu lewat cincin
  lantai: .62, sekat: -.72,
  rongga: d => `${kotak(2.34 - 2 * d - .12, 3.85 - 2 * d, 1.26 - 2 * d, 0, 1.24, 1.25, 0)} | add(${kotak(3.24 - 2 * d - .12, 3.85 - 2 * d, .8 - 2 * d, 0, 1.24, 1.5, 0)})`,
  g: [[0, -.85], [.75, -.85], [1.4, -.35], [1.62, .3], [1.62, 2.9], [1.45, 3.15], [0, 3.15]], atas: [.12, .42, .08], zm: 2.5, z1: 3.05, z0: 1.95,
  // pos sopir di kiri depan (menyambung ke ruang tembak) dan ruang mesin di sebelah kanannya
  sopir: d => `${prismaX(susut([[-1.72, .62], [-.6, .62], [-.6, 1.88], [-1.05, 1.88], [-1.72, 1.66]], d), -1.11 + d, -.5 - d)} | add(${prismaX(susut([[-1.72, 1.14], [-.6, 1.14], [-.6, 1.88], [-1.05, 1.88], [-1.72, 1.66]], d), -1.55 + d, -.5 - d)})`,
  mesin: () => `${prismaX([[-2.9, .6], [-.78, .6], [-.78, 1.86], [-1.08, 1.86], [-2.9, 1.27]], -.42, 1.1)} | add(${prismaX([[-2.6, 1.14], [-.78, 1.14], [-.78, 1.86], [-1.08, 1.86], [-2.6, 1.37]], -.42, 1.54)})`,
  ruang(d) { return `${this.rongga(d)} | add(${this.sopir(d)})`; },
  lubang: [silinder(1.24, .6, 0, 1.0, 1.95, 'z', 36), kotak(.98, .6, 1.08, 0, 3.2, 1.3), silinder(.27, .5, -.86, -1.1, 1.95, 'z', 24)],
  menara(d) { const g = kecil(this.g, d, d, d), a = kecil(kecil(this.g, ...this.atas), d, d, d), p = penuhG; return `${loftZ([[this.z0 + .03 + d, p(g)], [this.zm, p(g)], [this.z1 - d, p(a)]])} | add(${silinder(1.3 - d, .5, 0, 1.0, 1.92, 'z', 36)})`; },
  lubangMenara: [silinder(.29, .6, .74, 1.0, 3.05, 'z', 24), kotak(.65, .55, .6, -.68, 1.05, 3.05), kotak(.9, 1.0, .62, 0, -.75, 2.42)],
};
T('howitzer-gerak-amerika-15', { nama: 'Howitzer gerak 155 mm modern', kelompok: RANTAI, acuan: 'M109A7 Paladin', tahun: 2015, ukuran: [3.6, 9.7, 3.5] }, CATNYA.gurun, K => {
  K.bagianBuka = ['bukaa', 'bukam', 'palkas', 'palkap'];
  badanA7(K, { rongga: [A7.ruang(0), A7.mesin(), ...A7.lubang], buka: { bukaa: `${kotak(9, 9, 1, 0, 0, 2.38)} | add(${kotak(4, 9, 1.2, -2, 0, 1.67)})` }, sopir: null, perkakas: null, kisi: [{ x: .5, y: -2.05, z: 1.63, w: 1.4, d: 1.2, n: 11, rx: 18 }], rel: [-.4, 1.6] });
  palkaTank(K, 'palkas', { x: -.86, y: -1.1, z: 1.95, r: .3, engsel: 'l' }); K.part('bukaa', [0, 0, 1.9], null, () => periskopLuar(K, 'periskop_sopir', [[-1.08, -1.45, 1.8, 12], [-.86, -1.5, 1.78, 0], [-.64, -1.45, 1.8, -12]], .8));
  luarA7(K); sangga(K, -3.0, 1.4, 2.48, { a: .42, r: .135, rebah: -.1 });
  const { g, atas, zm, z1, z0 } = A7, M = { g, atas, zm, z1 };
  K.add('ring', `${bubut([[1.24, -.06], [1.36, -.06], [1.36, .05], [1.24, .05], [1.24, -.06]], 40)} | move(0,1.0,1.95)`, K.W.c);
  K.part('menara', [0, 1.0, z0], ['y', -3.14, 3.14], () => {
    menaraLas(K, [[z0 + .03, g], [zm, g], [z1, kecil(g, ...atas)]], { rongga: [A7.menara(.045), ...A7.lubangMenara], buka: { bukam: kotak(20, 40, 20, -10, 0, 0) } });
    meriam(K, { y: -.25, z: 2.48, naik: 75, turun: 3, kal: .155, depan: 5.0, rb: .16, rm: .105, tebal: 1.5, rem: 'ganda', remSkala: 1.1, evak: [2.55, .85, .19] }, () => mantel(K, { z: 2.48, y: -.7, a: .48, t: .36, d: .46, e: 6, tirus: .6 }));
    kubah(K, 'palkak', { x: .74, y: 1.0, z: z1, r: .33, t: .14, di: null }); palkaTank(K, 'palkap', { x: -.68, y: 1.05, z: z1 - .003, a: .36, b: .3, orang: 'pengisi' }); senapanMesin(K, 'mg', .74, .33, 3.42, { tiang: .34, k: .95 });
    asapDi(K, M, 1, .55, 2.66, { n: 3, dua: [DUA.find(([s]) => s > 0)] });
    K.part('bukam', [0, 1.0, z0], null, () => { bidikDi(K, M, -.62, { d: .42, t: .26 }); asapDi(K, M, 1, .55, 2.66, { n: 3, dua: [DUA.find(([s]) => s < 0)] }); bak(K, 'petila', [[-1.7, 2.35, 2.1, .16, 1.0, .5]]); bak(K, 'petilb', [[-1.7, 1.35, 2.1, .16, .7, .34]]); });
    panorama(K, 'panorama', .12, .35, z1, { r: .1, t: .18, tiang: .05 });
    bak(K, 'petira', [[1.7, 2.35, 2.1, .16, 1.0, .5]]); bak(K, 'petirb', [[1.7, 1.35, 2.1, .16, .7, .34]]);
    rakMenara(K, [[-1.35, 3.1], [-1.35, 3.72], [1.35, 3.72], [1.35, 3.1]], 2.12, .6, { alas: 4, muatan: [['peti', -.85, 3.42, .7, .45], ['tas', -.1, 3.42, .55, .4], ['tas', .5, 3.42, .5, .4, 1], ['gulung', .98, 3.42, .55, .15]] }); antena(K, 'antena', -1.2, 2.75, z1 - .02); antena(K, 'antena', 1.2, 2.75, z1 - .02);
  });
  K.orang('duduk', -.84, -1.02, .76, 'sopir'); K.orang('duduk', -.78, .5, 1.35, 'penembak'); K.orang('duduk', .75, 1.0, 1.55, 'komandan'); K.orang('berdiri', -.55, 1.7, .66, 'pengisi'); K.orang('berdiri', .42, 1.85, .66, 'juru peluru');
  K.titik.kamera = [[-1.0, 2.75, -2.1, .45, 1.9, .6], [.5, 2.85, -.95, -.35, 2.15, -3.0], [-.75, 1.72, .1, -.86, 1.2, 1.5]];
});

/* ---------- isi M109A7 ---------- ruang tembak + menara: sungsang 155 mm dengan sumbat ulir & baki pendorong, rak granat rebah di ekor menara, rak isian di sponson, kursi penembak & komandan menggantung di cincin, pos sopir, mesin di balik sekat */
{
  const isi = daftarIsi(), PUTIH = CAT('#cfcfbf', .72, .05), ABU = CAT('#7b8078', .7, .1), LAYAR = M('glass', hex('#4f7a6c'), .25, .1), LT = .64;
  isi.aset('howitzer-gerak-amerika-15-dalam', { nama: 'Isi howitzer gerak 155 mm modern', kelompok: RANTAI, acuan: 'Isi M109A7 Paladin', tahun: 2015, halus: 20, kotor: .35 }, K => {
    pelapis(K, 'lapis', d => A7.ruang(d), A7.lubang, { bukaa: `${kotak(9, 9, 1, 0, 0, 2.38)} | add(${kotak(4, 9, 1.2, -2, 0, 1.67)})` }, PUTIH);
    pelapis(K, 'lapis', d => A7.menara(.045 + d), [...A7.lubangMenara, silinder(1.22, .5, 0, 1.0, 1.95, 'z', 36)], { bukam: kotak(20, 40, 20, -10, 0, 0) }, PUTIH, 'r_menara_');
    // lantai bergaris anti licin
    K.add('lantai', `${kotak(2.18, 3.8, .025, 0, 1.24, .632)} | add(${kotak(.58, 1.06, .025, -.805, -1.13, .636)})`, ABU); K.ulang('lantai_alur', kotak(.14, .02, .008), deret(-.45, 2.9, 14).flatMap((y, i) => deret(-.9, .9, 7).map(x => [x + (i % 2 ? .07 : -.07), y, .648])), BESI);
    // ---- pos sopir
    K.taruh('sopir_kursi', [-.84, -1.0, .74], 0, kursi({ h: .11, tb: .07, rz: -.03, sandar: .42, w: .4 })); K.taruh('sopir_pedal', [-.8, -1.62, LT], 0, pedal(3, .13)); K.taruh('sopir_panel', [-.8, -1.6, 1.34], 0, papanJarum(.5, .24, [[-.15, .03, .07, -40], [0, .03, .07, 25], [.15, .03, .07, 70]], { sakelar: [[-.12, -.08], [-.06, -.08], [0, -.08]], lampu: [[.07, -.08], [.12, -.08]] })); K.add('sopir_panel_braket', `${batang([-.95, -1.63, 1.34], [-.95, -1.7, 1.36], .018)} | add(${batang([-.65, -1.63, 1.34], [-.65, -1.7, 1.36], .018)})`, BESI);
    K.add('sopir_kemudi', `${pipa([[-.8, -1.55, 1.12], [-.8, -1.42, 1.18]], .025)} | add(${pipa([[-.98, -1.36, 1.27], [-.96, -1.4, 1.18], [-.8, -1.42, 1.17], [-.64, -1.4, 1.18], [-.62, -1.36, 1.27]], .018)})`, HITAM); DUA.forEach(([s]) => K.taruh(`r_bukaa_periskop${s > 0 ? 'r' : 'l'}`, [-.86 + s * .2, -1.5, 1.7], 0, periskop(), .55));
    // ---- ruang mesin di balik sekat
    K.taruh('sekat', [.52, -.71, .62], 180, dindingApi(1.12, 1.22, { bahan: PUTIH })); K.taruh('mesin', [.3, -1.75, .64], 0, mesinV({ L: 1.25, w: .82, h: .66, sil: 6 })); K.add('radiator', `${kotak(1.2, .1, .5, .35, -2.75, .9, .02)} | add(${kotak(.3, .9, .4, 1.3, -1.6, 1.38, .03)})`, HITAM); K.ulang('radiator_sirip', kotak(.02, .012, .42), deret(-.18, .88, 14).map(x => [x, -2.695, .9]), BESI);
    // ---- rak granat tegak di lantai sepanjang sekat depan & kiri
    const S1 = CAT('#5c6440'), S2 = CAT('#8d8f86');
    granatTitik(K, 'granat_lantai', deret(-.02, .95, 6).flatMap(x => [[x, -.52, LT + .03], [x + .09, -.34, LT + .03]]).filter(([x]) => x < 1.0), .0775, .72, S1); K.add('rak_lantai', `${kotak(1.14, .42, .03, .5, -.43, LT + .015, .004)} | add(${kotak(1.14, .02, .06, .5, -.22, LT + .36)}) | add(${kotak(.02, .42, .06, -.06, -.43, LT + .36)}) | add(${kotak(.03, .03, .4, -.06, -.22, LT + .2)}) | add(${kotak(.03, .03, .4, 1.06, -.22, LT + .2)})`, BESI);
    // ---- rak isian modular di sponson (tabung rebah melintang), kanan & kiri belakang
    DUA.forEach(([s, d]) => { const t = deret(1.62, 3.0, 8).flatMap(y => [1.24, 1.43, 1.62].map(z => [s * 1.3, y, z])); K.ulang(`isian${d}`, `${bubutX([[0, -.22], [.075, -.22], [.08, -.2], [.08, .2], [.075, .22], [0, .22]], s, 0, 0, 0, 16)}`, t, CAT('#b9a274')); K.ulang(`isian_tutup${d}`, `${silinder(.082, .03, 0, 0, 0, 'x', 16)} | add(${kotak(.02, .1, .02, -s * .02, 0, 0, .004)})`, t.map(([x, y, z]) => [x - s * .22, y, z]), CAT('#6b5a3c')); K.add(`isian_rangka${d}`, [1.145, 1.335, 1.525, 1.715].map(z => kotak(.46, 1.6, .012, s * 1.3, 2.31, z)).concat([1.52, 2.31, 3.1].map(y => kotak(.46, .014, .6, s * 1.3, y, 1.43))).reduce((a, b) => `${a} | add(${b})`), BESI); });
    // ---- sponson depan: kiri radio + kotak alat, kanan tangki hidrolik + pemadam
    K.taruh('alat', [-1.33, -.2, 1.115], 90, kotakAlat()); K.taruh('peti_a', [-1.33, .3, 1.115], 0, petiPeluru()); K.taruh('peti_b', [-1.33, .6, 1.115], 0, petiPeluru(true)); K.taruh('ransel', [-1.33, 1.1, 1.115], 90, ransel(false)); K.add('hidrolik', `${bubutY([[0, 0], [.17, 0], [.2, .05], [.2, .75], [.17, .8], [0, .8]], 1.32, .35, 1.36, 22)} | add(${kotak(.3, .06, .1, 1.32, .15, 1.16)}) | add(${kotak(.3, .06, .1, 1.32, -.25, 1.16)})`, ABU); K.add('hidrolik_pipa', pipa(halus([[1.32, -.46, 1.36], [1.32, -.56, 1.5], [1.32, .6, 1.72], [1.3, 1.3, 1.74]], 3), .018), KUNINGAN); K.taruh('pemadam', [1.06, .95, LT], -90, pemadam()); K.taruh('pemadam_b', [-1.06, -.35, LT], 90, pemadam()); K.taruh('kabel', [1.53, 0, 1.8], 0, kabelDinding([[0, 3.0, 0], [0, -.5, 0]], .012));
    K.taruh('senapan', [-1.04, 2.75, LT], 90, senapan()); K.taruh('senapan_b', [-1.04, 2.5, LT], 90, senapan());
    // ---- menara: ring gigi, sungsang, baki pendorong
    K.ulang('ring_gigi', kotak(.06, .05, .05), lingkar(72, 1.205, (a, b) => [a, 1.0 + b, 1.94]), BAJA, lingkar(72, 1, (a, b, t) => [0, 0, (t * 180) / Math.PI]));
    const poros = [0, -.25, 2.48];
    K.tempel(larasMeriam({ kal: .155, depan: .3, belakang: 1.0, rb: .15, tebal: .2, rem: null, sungsang: 'ulir', sw: .48, sh: .46, sp: .46, buaian: { w: .42, h: .2, z: -.33, dari: -.35, sampai: .3, bahan: CAT('#7d8471') }, tabung: [[-.17, .3, .055, -.62, .28, CAT('#7d8471')], [.17, .3, .055, -.62, .28, CAT('#7d8471')]], catA: CAT('#8f958a'), catB: CAT('#7d8471') }), 'r_laras_', poros); K.part('laras', poros, 'x', -1.3, .05, 'menara'); K.part('menara', [0, 1.0, 1.95], 'y', -3.14, 3.14); K.part('bukam', [0, 1.0, 1.95], null, 0, 0, 'menara');
    K.add('r_laras_baki', `${prismaY([[-.12, 2.38], [-.09, 2.33], [.09, 2.33], [.12, 2.38], [.1, 2.38], [.075, 2.35], [-.075, 2.35], [-.1, 2.38]], .84, 1.62)}`, BAJA); K.add('r_laras_pendorong', `${silinder(.035, .7, 0, 1.3, 2.3, 'y', 14)} | add(${silinder(.06, .05, 0, 1.6, 2.42, 'y', 16)}) | add(${kotak(.05, .05, .16, 0, 1.6, 2.36)})`, BAJA); K.add('r_laras_baki_lengan', `${batang([-.18, .6, 2.2], [-.1, .95, 2.33], .02)} | add(${batang([.18, .6, 2.2], [.1, .95, 2.33], .02)})`, BESI); granatTitik(K, 'r_laras_granat', [[0, 1.55, 2.432]], .0775, .72, S1, [[90, 0, 0]]);
    // penembak di kiri depan: kursi gantung, bidik, layar, roda tangan
    const gantung = (n, x, y, z, s) => { K.taruh(`r_menara_${n}`, [x, y, z], 0, kursi({ h: .12, w: .38, d: .36, sandar: .34, kaki: 'tiang' })); K.add(`r_menara_${n}_lengan`, `${pipa([[x, y, z - .1], [s * 1.12, y + .05, z - .1], [s * 1.18, y + .06, 1.98]], .025)} | add(${kotak(.12, .16, .05, s * 1.19, y + .06, 1.99, .01)})`, BESI); K.add(`r_menara_${n}_pijakan`, `${kotak(.34, .16, .025, x, y - .42, z - .42, .006)} | add(${pipa([[x, y - .1, z - .08], [x, y - .38, z - .4]], .016)})`, BESI); };
    gantung('kursi_penembak', -.78, .5, 1.33, -1); gantung('kursi_komandan', .75, 1.0, 1.53, 1);
    K.add('r_menara_bidik', `${kotak(.2, .22, .3, -.72, -.16, 2.72, .02)} | add(${silinder(.05, .16, -.72, .02, 2.62, 'y', 16)}) | add(${silinder(.04, .3, -.72, -.12, 2.92, 'z', 14)})`, HITAM); K.add('r_menara_bidik_bantal', `torus(.05,.02,segs=18,rings=6) | rot(90,0,0) | move(-.72,.11,2.62)`, KARET);
    K.taruh('r_menara_layar', [-.78, -.12, 2.28], 0, L => { L.add('kotak', kotak(.46, .1, .34, 0, 0, 0, .02), HITAM); L.add('kaca', kotak(.36, .008, .24, 0, .052, .02, .003), LAYAR); L.ulang('tombol', kotak(.03, .012, .02), deret(-.17, .17, 7).map(x => [x, .053, -.13]), KREM); L.add('braket', batang([0, -.05, 0], [0, -.28, .0], .03), BESI); });
    K.taruh('r_menara_layar_komandan', [.88, .48, 2.35], -10, L => { L.add('kotak', kotak(.42, .1, .32, 0, 0, 0, .02), HITAM); L.add('kaca', kotak(.32, .008, .22, 0, .052, .02, .003), LAYAR); L.ulang('tombol', kotak(.03, .012, .02), deret(-.15, .15, 6).map(x => [x, .053, -.12]), KREM); L.add('braket', `${batang([.1, -.04, 0], [.35, -.1, .1], .025)}`, BESI); });
    engkol(K, 'r_menara_putar', -.44, .02, 2.05, .12, 1, .1); engkol(K, 'r_menara_dongak', -1.12, .1, 2.12, .12, -1, .1); K.add('r_menara_engkol_rumah', `${kotak(.16, .22, .2, -.44, -.18, 2.05, .02)} | add(${kotak(.12, .2, .2, -1.2, -.02, 2.12, .02)})`, ABU);
    // radio & interkom di dinding kanan, lampu, kabel, pipa udara
    K.taruh('r_menara_radio', [1.4, 1.75, 2.15], 90, radio({ dua: false }), .78); K.add('r_menara_radio_rak', `${kotak(.26, .5, .03, 1.42, 1.75, 2.13, .006)}`, BESI); DUA.forEach(([s, d]) => K.taruh(`${s < 0 ? 'r_bukam' : 'r_menara'}_lampu${d}`, [s * .35, 1.75, 2.99], 0, lampuKabin())); K.add('r_menara_pipa_udara', `${pipa(halus([[1.38, .3, 2.62], [1.4, 1.2, 2.62], [1.4, 2.2, 2.62]], 3), .045)}`, ABU);
    // ---- rak granat rebah di ekor menara: pangkal menghadap awak, 12 × 4
    const kol = [...deret(-1.3, -.34, 6), ...deret(.34, 1.3, 6)], tk = [2.15, 2.35, 2.55, 2.75], rk = tk.flatMap(z => kol.filter(x => Math.abs(x) < 1.52 - Math.max(0, z - 2.5) * .5).map(x => [x, 2.3, z]));
    granatTitik(K, 'r_menara_granat', rk.map(([x, y, z]) => [x, y, z]), .0775, .7, S1, rk.map(() => [-90, 0, 0])); K.ulang('r_menara_rak_ring', bubutY([[.08, -.02], [.092, -.02], [.092, .02], [.08, .02], [.08, -.02]], 0, 0, 0, 16), rk.flatMap(([x, , z]) => [[x, 2.36, z], [x, 2.8, z]]), BESI);
    K.add('r_menara_rak_rangka', [2.05, 2.25, 2.45, 2.65, 2.85].flatMap(z => DUA.map(([s]) => kotak(1.14, .5, .012, s * .82, 2.58, z))).concat(DUA.flatMap(([s]) => [.24, 1.4].map(x => kotak(.014, .5, .82, s * x, 2.58, 2.45)))).reduce((a, b) => `${a} | add(${b})`), BESI); K.ulang('r_menara_pengunci', `${kotak(.03, .02, .1)} | add(${kotak(.08, .02, .02, 0, 0, .04)})`, rk.map(([x, , z]) => [x, 2.31, z - .085]), CAT('#a5382a'));
    // lemari sumbu di tengah ekor menara
    K.taruh('r_menara_lemari', [0, 2.6, 2.06], 0, L => { L.add('badan', kotak(.42, .5, .78, 0, 0, .39, .02), PUTIH); L.ulang('laci', `${kotak(.36, .02, .16, 0, 0, 0, .006)} | add(${pipa([[-.06, -.01, 0], [-.06, -.035, 0], [.06, -.035, 0], [.06, -.01, 0]], .007)})`, [.13, .32, .51, .68].map(z => [0, -.255, z]), ABU); });
    K.ulang('r_menara_pegangan', pipa([[-.12, 0, 0], [-.12, 0, -.06], [.12, 0, -.06], [.12, 0, 0]], .011), [[.35, .55, 3.0], [.3, 2.1, 2.99]], BESI);
  });
  Object.assign(ASET, isi.ASET); Object.assign(DATA, isi.DATA);
}

/* =====================================================================================================
   KELUARGA 4: DI ATAS TRUK DAN PANSER BERODA
   ===================================================================================================== */
/* ---------- 32. CAESAR ---------- 10,0 × 2,55 × 3,7 m; 155 mm L/52. Ciri: truk 6×6 kabin lapis baja di atas roda depan, meriam terbuka rebah melewati atap kabin, sekop lebar di ekor, rak peluru & isian di tengah. */
T('meriam-truk-prancis-08', { nama: 'Meriam truk 6 roda 155 mm', kelompok: BERODA, acuan: 'CAESAR 6×6', tahun: 2008, ukuran: [2.55, 10, 3.7] }, CATNYA.nato, K => {
  K.jumlahBelang = 2; K.luas = [-4.9, -2.4, 1.2, 2.8]; sasisTruk(K, { y0: -4.9, y1: 4.75, z: 1.02, as: [-3.55, 1.35, 2.85], x: 1.03, R: .6, w: .4, tapak: [[1.35, .8], [2.85, .8]], geladak: [-2.2, 4.65, 1.22, 1.32] });
  kabinKaca(K, { sisi: [[-4.95, 1.0], [-4.95, 1.75], [-4.62, 2.72], [-4.45, 2.82], [-2.35, 2.82], [-2.35, 1.3], [-2.85, 1.3], [-2.95, 1.0]], w: 1.24, lantai: 1.32, depan: [[-.58, 1.0, 2.25, .56], [.58, 1.0, 2.25, .56]], samping: [[-4.0, .7, 2.28, .56], [-2.95, .6, 2.28, .5]], kursi: [[-.75, -3.75], [.75, -3.75], [-.8, -2.85], [0, -2.85], [.8, -2.85]], setir: -.75, tk: .35 });
  pintuKabin(K, 1.24, -4.02, .95, 1.36, 2.68); spion(K, 1.24, -4.65, 2.2); lampu(K, 'lampu', DUA.map(([s]) => [s * .98, -5.0, 1.25]), .1, { jaga: false }); K.add('kisi_depan', satukan(deret(1.35, 1.65, 5).map(z => kotak(1.2, .03, .035, 0, -4.96, z))), HITAM); palkaTank(K, 'palkak', { x: .55, y: -3.2, z: 2.82, r: .28, di: 'kabin', dalam: .001 });
  // rak peluru & isian di antara kabin dan meriam
  DUA.forEach(([s, d]) => { bak(K, 'bak_peluru' + d, [[s * .88, -1.45, 1.36, .66, 1.3, .8], [s * .92, .0, 1.36, .58, 1.3, .5]]); }); drum(K, 'tangki', [[-1.0, -1.4, .82], [1.0, -1.4, .82]], .24, 1.1, 'y', K.W.b); sangga(K, -1.95, 1.36, 3.02, { a: .3, r: .13, rebah: .05 });
  dudukanTerbuka(K, { ring: [3.55, .74], z0: 1.38, T: [3.25, 3.04], w: .34, tebal: .09, pipi: [[2.75, 1.5], [4.2, 1.5], [4.0, 2.2], [3.55, 3.26], [3.0, 3.26], [2.75, 2.4]], putar: .3, kursi: [], meriam: { naik: 66, turun: 3, kal: .155, depan: 7.65, belakang: 1.15, rb: .165, rm: .108, tebal: 2.3, rem: 'ganda', remSkala: 1.1, sungsang: 'ulir', sw: .46, sh: .46, sp: .46, poros: .85, buaian: { w: .4, h: .24, z: -.26, dari: -.6, sampai: 1.7 }, tabung: [[-.16, .24, .07, -.5, 1.6], [.16, .24, .07, -.5, 1.6]], jaga: .15 }, fn() { bak(K, 'panel_bidik', [[-.62, 3.6, 2.1, .3, .36, .36]]); K.add('panel_layar', kotak(.02, .24, .2, -.78, 3.6, 2.3), KACA); K.add('panel_lengan', batang([-.4, 3.6, 2.2], [-.6, 3.6, 2.2], .04), K.W.b); } });
  sekopBelakang(K, 4.75, 1.05, 2.3, { h: .75, sudut: 150 }); K.orang('berdiri', -1.75, 3.9, 0, 'juru arah', -1.4); K.orang('berdiri', -.6, 5.7, 0, 'pengisi'); K.orang('berdiri', .6, 5.9, 0, 'pengisi'); antena(K, 'antena', -1.05, -2.5, 2.8); gulungan(K, 'jaring', .9, .0, 1.98, 1.1, .1, KANVAS, 'y');
});

/* ---------- 33. ATMOS ---------- 9,5 × 2,55 × 3,3 m; 155 mm L/52. Ciri: truk 6×6 kabin moncong tumpul, dua sekop besar berengsel di sisi belakang, meriam di dudukan terbuka dengan pelat pelindung kecil, rak peluru tegak terbuka di tengah. */
T('meriam-truk-israel-05', { nama: 'Meriam truk padang pasir 155 mm', kelompok: BERODA, acuan: 'ATMOS 2000', tahun: 2005, ukuran: [2.6, 9.7, 3.4] }, CATNYA.gurun, K => {
  sasisTruk(K, { y0: -4.7, y1: 4.5, z: 1.0, as: [-3.0, 1.5, 2.95], x: 1.05, R: .58, w: .38, tapak: [[-3.0], [1.5, .8], [2.95, .8]], geladak: [-1.55, 4.4, 1.25, 1.28] });
  // moncong mesin + kabin
  K.kulitC('moncong', `${prismaX([[-4.7, 1.0], [-4.72, 1.65], [-4.5, 1.8], [-3.4, 1.92], [-3.4, 1.0]], -.78, .78)} | bevel(sharp,0.04)`, { belang: true }); K.add('kisi_depan', satukan([...deret(1.12, 1.55, 6).map(z => kotak(1.1, .04, .035, 0, -4.715, z)), kotak(1.16, .03, .54, 0, -4.7, 1.33)]), HITAM); K.ulang('kisi_kap', kotak(.04, .5, .1), DUA.flatMap(([s]) => [-4.2, -3.75].map(y => [s * .775, y, 1.5])), HITAM);
  kabinKaca(K, { sisi: [[-3.5, 1.2], [-3.5, 1.9], [-3.2, 2.6], [-3.05, 2.68], [-1.65, 2.68], [-1.65, 1.2]], w: 1.2, lantai: 1.25, depan: [[-.55, .95, 2.26, .46], [.55, .95, 2.26, .46]], samping: [[-2.72, .62, 2.22, .5], [-2.0, .4, 2.22, .44]], kursi: [[-.7, -2.4], [0, -2.25], [.7, -2.4]], setir: -.7, tk: .28 });
  pintuKabin(K, 1.2, -2.7, .85, 1.26, 2.55); spion(K, 1.2, -3.3, 2.1); lampu(K, 'lampu', DUA.map(([s]) => [s * .98, -3.68, 1.42]), .1, { jaga: false }); K.add('lampu_rumah', DUA.map(([s]) => kotak(.3, .3, .26, s * .98, -3.52, 1.36, .03)).reduce((a, b) => `${a} | add(${b})`), K.W.b);
  granatTitik(K, 'rak_peluru', [-.95, -.7, -.45, -.2, .05, .3].flatMap(y => DUA.flatMap(([s]) => [.75, 1.0].map(x => [s * x, y, 1.36]))), .0775, .78, CAT('#5c6440')); K.add('rak_rangka', DUA.map(([s]) => satukan([kotak(.62, 1.6, .04, s * .87, -.32, 1.34), pipa([[s * .6, -1.1, 1.8], [s * 1.16, -1.1, 1.8], [s * 1.16, .46, 1.8], [s * .6, .46, 1.8], [s * .6, -1.1, 1.8]], .018), ...[[.6, -1.1], [1.16, -1.1], [1.16, .46], [.6, .46]].map(([x, y]) => batang([s * x, y, 1.3], [s * x, y, 1.8], .018))])).reduce((a, b) => `${a} | add(${b})`), K.W.b); bak(K, 'bak_sisi', DUA.map(([s]) => [s * 1.0, .1, .72, .4, 1.1, .5])); sangga(K, -1.35, 1.32, 2.94, { a: .3, r: .13, rebah: .05 });
  dudukanTerbuka(K, { ring: [2.95, .74], z0: 1.33, T: [2.6, 2.96], w: .36, tebal: .09, pipi: [[2.1, 1.45], [3.7, 1.45], [3.4, 2.2], [2.95, 3.16], [2.3, 3.16], [2.1, 2.2]], putar: .43, kursi: [[-1, 3.0, .35]], meriam: { naik: 70, turun: 3, kal: .155, depan: 6.6, belakang: 1.15, rb: .165, rm: .108, tebal: 2.0, rem: 'ganda', remSkala: 1.1, evak: [2.6, .85, .19], sw: .48, sh: .48, sp: .46, poros: .88, buaian: { w: .42, h: .26, z: -.27, dari: -.6, sampai: 1.6 }, tabung: [[0, .27, .08, -.5, 1.5]], jaga: .15 } });
  DUA.forEach(([s, d]) => K.part('sekop' + d, [s * 1.0, 4.45, .85], ['x', -2.9, 0], () => { K.add('lengan', prismaX([[4.38, .78], [4.52, .74], [4.75, 1.7], [4.6, 1.75], [4.4, 1.05]], s * .95 - .06, s * .95 + .06), K.W.a); K.add('daun', `${kotak(.95, .08, .75, s * .72, 4.74, 1.55, .02, [10, 0, 0])}`, K.W.b); K.ulang('gigi', prismaX([[-.04, 0], [.04, 0], [0, .14]], -.05, .05), deret(-.36, .36, 4).map(u => [s * .72 + u, 4.8, 1.9]), BAJA_TUA); }));
  K.orang('berdiri', .9, 5.3, 0, 'pengisi'); K.orang('berdiri', -.4, 5.4, 0, 'pengisi'); antena(K, 'antena', 1.0, -1.8, 2.66); K.add('ban_serep', `${bubutY([[.28, -.17], [.5, -.18], [.56, -.12], [.56, .12], [.5, .18], [.28, .17], [.28, -.17]], 0, -1.33, 1.95, 24)}`, KARET);
});

/* ---------- 34. Bohdana ---------- ±11 × 2,75 × 3,6 m; 155 mm L/52, sasis 8×8. Ciri: kabin lapis baja panjang bermuka tegak berjendela kecil, delapan roda (dua-dua), laras panjang rebah di atas kabin, rumah pengisi otomatis kotak di belakang meriam. */
T('meriam-truk-ukraina-18', { nama: 'Meriam truk 8 roda 155 mm', kelompok: BERODA, acuan: '2S22 Bohdana', tahun: 2018, ukuran: [2.75, 11.2, 3.7] }, ['#6b7453', '#586045', '#3f4638', '#93885f'], K => {
  K.jumlahBelang = 2; K.luas = [-5.4, -1.8, 1.3, 2.9]; sasisTruk(K, { y0: -5.35, y1: 5.2, z: 1.05, as: [-4.05, -2.6, 2.1, 3.55], x: 1.1, R: .61, w: .42, tapak: [[2.1, .8], [3.55, .8]], geladak: [-1.6, 5.1, 1.3, 1.36] });
  kabinKaca(K, { sisi: [[-5.4, .95], [-5.42, 1.9], [-5.15, 2.86], [-5.0, 2.94], [-1.75, 2.94], [-1.75, 1.35], [-4.75, 1.35], [-4.85, .95]], w: 1.32, lantai: 1.4, depan: [[-.6, .92, 2.42, .44], [.6, .92, 2.42, .44]], samping: [[-4.35, .6, 2.42, .42], [-3.3, .5, 2.42, .36], [-2.45, .5, 2.42, .36]], kursi: [[-.8, -4.1], [.8, -4.1], [-.8, -2.5], [0, -2.5], [.8, -2.5]], setir: -.8 });
  pintuKabin(K, 1.32, -4.35, .9, 1.46, 2.8); pintuKabin(K, 1.32, -2.95, .9, 1.46, 2.8); spion(K, 1.32, -5.15, 2.25); lampu(K, 'lampu', DUA.map(([s]) => [s * 1.0, -5.47, 1.25]), .1, { jaga: false }); K.add('kisi_depan', satukan(deret(1.35, 1.8, 7).map(z => kotak(1.3, .035, .04, 0, -5.42, z))), HITAM); palkaTank(K, 'palkak', { x: .6, y: -3.3, z: 2.94, r: .28, di: 'kabin', dalam: .001 }); K.ulang('baut_pelat', silinder(.025, .02, 0, 0, 0, 'x', 6), DUA.flatMap(([s]) => [-3.72, -2.35, -1.95].flatMap(y => [1.6, 2.7].map(z => [s * 1.325, y, z]))), K.W.b);
  DUA.forEach(([s, d]) => bak(K, 'bak_peluru' + d, [[s * .95, -.75, 1.4, .7, 1.5, .75], [s * 1.0, .95, 1.4, .6, 1.5, .55]])); drum(K, 'tangki', [[-1.05, -.6, .82], [1.05, -.6, .82]], .26, 1.3, 'y', K.W.b); K.add('knalpot', `${pipa([[1.1, .35, 1.0], [1.18, .35, 1.6], [1.18, .35, 2.6]], .06)} | cut(${silinder(.045, 1, 1.18, .35, 2.7, 'z', 14)})`, BAJA_TUA); sangga(K, -1.45, 1.4, 3.18, { a: .32, r: .13, rebah: .05 });
  dudukanTerbuka(K, { ring: [3.65, .78], z0: 1.41, T: [3.3, 3.2], w: .38, tebal: .1, pipi: [[2.7, 1.54], [4.5, 1.54], [4.3, 2.4], [3.7, 3.42], [3.0, 3.42], [2.7, 2.4]], putar: .5, kursi: [], meriam: { naik: 65, turun: 3, kal: .155, depan: 7.95, belakang: 1.2, rb: .17, rm: .108, tebal: 2.4, rem: 'ganda', remSkala: 1.15, sw: .5, sh: .5, sp: .5, poros: .95, buaian: { w: .44, h: .26, z: -.28, dari: -.6, sampai: 1.7 }, tabung: [[-.17, .27, .075, -.5, 1.6], [.17, .27, .075, -.5, 1.6]] }, fn() { K.add('pengisi_rumah', `${prismaX([[3.7, 1.55], [4.75, 1.55], [4.75, 2.5], [4.5, 2.7], [3.7, 2.7]], .5, 1.15)} | bevel(sharp,0.02)`, K.W.a); K.ulang('pengisi_tutup', kotak(.03, .34, .5, 0, 0, 0, .01), [[1.165, 4.0, 2.1], [1.165, 4.42, 2.1]], K.W.b); K.add('pengisi_lengan', satukan([batang([.8, 4.1, 2.68], [.62, 4.1, 3.0], .05), batang([.62, 4.1, 3.0], [.3, 4.35, 3.0], .04)]), K.W.b); } });
  penopang(K, [[-1.15, 4.6], [1.15, 4.6]], 1.05, .5); sekopBelakang(K, 5.2, 1.1, 2.4, { h: .7, sudut: 150 }); K.orang('berdiri', -1.9, 4.2, 0, 'juru arah', -1.4); K.orang('berdiri', -.5, 6.2, 0, 'pengisi'); antena(K, 'antena', -1.1, -1.95, 2.92);
});

/* ---------- 35. Archer ---------- 14,1 × 3,0 × 3,3 m; 155 mm L/52. Ciri: truk artikulasi (depan 1 as, belakang 2 as) beroda raksasa, kabin lapis baja miring di depan, laras tersimpan dalam palung panjang di atas kabin, menara tanpa awak kotak di ekor. */
T('meriam-truk-swedia-16', { nama: 'Meriam truk artikulasi 155 mm', kelompok: BERODA, acuan: 'Archer', tahun: 2016, ukuran: [3.0, 14.1, 3.3] }, ['#68735a', '#566049', '#3c4539', '#8a8a66'], K => {
  K.jumlahBelang = 2; K.luas = [-4.9, -2.1, 1.3, 2.9]; K.luasMenara = [-1.2, 2.0, 1.2, .6, .5]; const R = .82, as = [-3.55, 1.75, 3.55]; sasisTruk(K, { y0: -5.0, y1: 5.55, z: 1.25, as, x: 1.17, R, w: .62, tapak: [], geladak: [-.6, 5.45, 1.4, 1.5], o: { kembang: 14 } });
  K.add('sendi', `${silinder(.22, .7, 0, -1.4, 1.25, 'z', 22)} | add(${kotak(.7, .5, .12, 0, -1.4, 1.5, .02)}) | add(${kotak(.7, .5, .12, 0, -1.4, 1.02, .02)})`, BAJA_TUA); K.ulang('sendi_silinder', silinder(.06, 1.0, 0, 0, 0, 'y', 14), [[-.55, -1.35, 1.2], [.55, -1.35, 1.2]], BAJA);
  K.kulitC('moncong', `${prismaX([[-5.55, 1.25], [-5.6, 1.75], [-4.6, 1.98], [-4.6, 1.25]], -1.05, 1.05)} | bevel(sharp,0.03)`, { belang: false }); K.add('kisi_depan', satukan(deret(1.38, 1.68, 5).map(z => kotak(1.4, .04, .035, 0, -5.585, z))), HITAM);
  kabinKaca(K, { sisi: [[-4.95, 1.72], [-4.95, 1.95], [-4.35, 2.78], [-4.2, 2.84], [-2.1, 2.84], [-2.1, 1.72]], w: 1.32, lantai: 1.76, depan: [[-.68, .95, 2.36, .5], [.68, .95, 2.36, .5]], samping: [[-3.75, .62, 2.4, .46], [-2.85, .5, 2.42, .4]], kursi: [[-.52, -3.4], [.52, -3.4], [-.52, -2.5], [.52, -2.5]], setir: -.52, tk: .27, bak: [.82, 1.39, -4.25, -2.13] });
  DUA.forEach(([s]) => K.add('sayap_depan', `${prismaX([[-4.55, 1.72], [-4.35, 1.95], [-2.75, 1.95], [-2.55, 1.6], [-2.68, 1.6], [-2.85, 1.86], [-4.28, 1.86], [-4.45, 1.66]], Math.min(s * .84, s * 1.49), Math.max(s * .84, s * 1.49))}`, K.W.c)); K.ulang('tangga_kabin', `${kotak(.3, .5, .03)} | add(${kotak(.3, .5, .03, 0, 0, -.35)}) | add(${batang([0, -.22, -.35], [0, -.22, .3], .016)}) | add(${batang([0, .22, -.35], [0, .22, .3], .016)})`, DUA.map(([s]) => [s * 1.25, -2.3, 1.45]), HITAM); spion(K, 1.32, -4.5, 2.35); lampu(K, 'lampu', DUA.map(([s]) => [s * .85, -5.6, 1.5]), .1, { jaga: false });
  stasiunSenjata(K, 'rws', .75, -2.6, 2.84, { k: .7, L: 1.0 });
  // palung laras di atas kabin
  K.add('palung', `${prismaY([[-.34, 2.86], [.34, 2.86], [.38, 3.1], [.3, 3.1], [.27, 2.92], [-.27, 2.92], [-.3, 3.1], [-.38, 3.1]], -6.0, -.2)} | bevel(sharp,0.01)`, K.W.a); K.add('palung_kaki', satukan([kotak(.5, .5, .1, 0, -4.4, 2.82), kotak(.12, .12, 1.4, -.25, -.5, 2.2, .01), kotak(.12, .12, 1.4, .25, -.5, 2.2, .01)]), K.W.b); bak(K, 'bak_sisi', DUA.map(([s]) => [s * 1.05, .4, 1.55, .7, 1.4, .7])); DUA.forEach(([s]) => K.add('spatbor_belakang', kotak(.66, 3.8, .05, s * 1.17, 2.7, 1.68, .01), K.W.c));
  cincinRing(K, 3.3, 1.56, .95); K.part('menara', [0, 3.3, 1.56], ['y', -1.3, 1.3], () => {
    menaraLas(K, [[1.6, [[0, 1.9], [1.0, 1.9], [1.3, 2.3], [1.3, 5.2], [1.1, 5.5], [0, 5.5]]], [2.7, [[0, 1.9], [1.0, 1.9], [1.3, 2.3], [1.3, 5.2], [1.1, 5.5], [0, 5.5]]], [3.32, [[0, 2.6], [.75, 2.6], [.95, 2.9], [.95, 4.8], [.85, 5.1], [0, 5.1]]]], { rongga: [kotak(.72, 2.4, 1.6, 0, 1.9, 3.0)] });
    meriam(K, { y: 2.75, z: 3.04, naik: 70, turun: 0, kal: .155, depan: 9.6, rb: .165, rm: .108, tebal: 2.4, rem: 'tiga', remSkala: 1.0, poros: .7, buaian: { w: .4, h: .24, z: -.24, dari: .0, sampai: 1.4 } }); K.ulang('palka_isi', `${kotak(.03, .9, .6, 0, 0, 0, .01)} | add(${kotak(.03, .05, .2, .015, .3, 0, .005)})`, DUA.flatMap(([s]) => [2.95, 4.1].map(y => [s * 1.31, y, 2.15])), K.W.b); K.ulang('garis_atap', kotak(.02, 1.6, .02), [[-.5, 3.9, 3.325], [.5, 3.9, 3.325]], K.W.c); K.add('radar', `${kotak(.24, .16, .2, .45, 3.0, 3.38, .02)}`, HITAM);
  });
  penopang(K, [[-1.1, 5.35], [1.1, 5.35]], 1.2, .55); antena(K, 'antena', -1.1, -2.3, 2.82);
});

/* ---------- 36 & 37. Dana dan Zuzana 2 ---------- sasis 8×8, menara terbelah di tengah, kabin rendah di depan, mesin di ekor. Dana: 11,16 × 3,0 × 3,35 m, 152 mm, rem dua sekat. Zuzana 2: 12,97 × 3,0 × 3,53 m, 155 mm L/52 + kamar mg, menara lebih bersudut & panel sisi. */
function sasisDana(K) {
  const as = [-3.35, -1.95, 1.85, 3.25]; sasisTruk(K, { y0: -4.45, y1: 4.35, z: 1.05, as, x: 1.2, R: .66, w: .48, tapak: [], geladak: [-2.3, 4.25, 1.4, 1.4] });
  kabinKaca(K, { sisi: [[-4.5, .8], [-4.62, 1.35], [-4.15, 2.12], [-4.0, 2.18], [-2.5, 2.18], [-2.3, 1.85], [-2.3, 1.45], [-4.1, 1.42], [-4.2, .8]], w: 1.35, lantai: 1.48, bak: [.92, .87, -4.05, -2.42], depan: [[-.66, 1.05, 1.74, .4], [.66, 1.05, 1.74, .4]], samping: [[-3.55, .55, 1.78, .36], [-2.85, .42, 1.8, .34]], kursi: [], setir: null });
  DUA.forEach(([s]) => { dudukGaya(K, s * .66, -3.05, 1.05, s < 0 ? 'sopir' : 'komandan', 0, .12, .5); K.add('kursi_kabin', `${kotak(.4, .42, .12, s * .66, -3.03, .98, .02)} | add(${kotak(.4, .09, .85, s * .66, -2.78, 1.42, .03)})`, KANVAS_TUA); }); K.add('konsol_kabin', kotak(.7, 1.5, .3, 0, -3.2, 1.07, .02), HITAM); K.add('setir', `torus(0.19,0.016,segs=20,rings=6) | rot(62,0,0) | move(-0.66,-3.5,1.56)`, HITAM); DUA.forEach(([s, d]) => palkaTank(K, 'palkab' + d, { x: s * .62, y: -3.1, z: 2.18, r: .28, engsel: d, di: 'kabin', dalam: .001 })); lampu(K, 'lampu', DUA.map(([s]) => [s * 1.05, -4.62, 1.2]), .1, { jaga: false }); spion(K, 1.35, -4.0, 1.85);
  DUA.forEach(([s]) => { K.add('spatbor_belakang', `${prismaX([[1.0, 1.36], [1.15, 1.46], [3.95, 1.46], [4.1, 1.36], [4.1, 1.42], [3.95, 1.52], [1.15, 1.52], [1.0, 1.42]], Math.min(s * .95, s * 1.47), Math.max(s * .95, s * 1.47))}`, K.W.c); K.add('spatbor_depan', `${prismaX([[-2.95 + .35, 1.42], [-1.15, 1.42], [-1.05, 1.3], [-1.02, 1.36], [-1.12, 1.48], [-2.6, 1.48]], Math.min(s * .95, s * 1.47), Math.max(s * .95, s * 1.47))}`, K.W.c); }); bak(K, 'bak_sisi', DUA.map(([s]) => [s * 1.15, -.05, .85, .5, 1.5, .5]));
  K.kulitC('mesin', `${prismaX([[2.35, 1.42], [2.45, 2.05], [4.2, 2.0], [4.35, 1.42]], -1.15, 1.15)} | bevel(sharp,0.03)`, { belang: false }); kisi(K, 'kisi', { x: 0, y: 3.35, z: 2.035, w: 1.8, d: 1.0, n: 10, rx: -1.6 }); K.ulang('kisi_sisi', kotak(.03, .9, .04), DUA.flatMap(([s]) => deret(1.55, 1.85, 5).map(z => [s * 1.155, 3.4, z])), HITAM); K.add('knalpot', `${silinder(.09, .8, 1.02, 3.2, 2.14, 'y', 16)}`, BAJA_TUA); penopang(K, [[-1.2, 1.0], [1.2, 1.0], [0, 4.35 - .1]], .92, .5);
}
const menaraBelah = (K, { z1, y0 = -1.7, y1 = 1.95, m, mirip, belakang = .35, fn }) => { cincinRing(K, .3, 1.45, 1.1); K.part('menara', [0, .3, 1.45], ['y', -3.92, 3.92], () => {
  DUA.forEach(([s, d]) => { const g = [[.26, y0 + .35], [.85, y0 + .35], [1.42, y0 + .85], [1.42, y1 - .2], [1.25, y1], [.26, y1]], a = [[.26, y0 + .95], [.75, y0 + .95], [1.12, y0 + 1.25], [1.12, y1 - .35], [1.02, y1 - .2], [.26, y1 - .2]], pp = q => s > 0 ? q.map(p => [...p]) : q.map(([x, y]) => [-x, y]).reverse(); K.kulitC('rumah_' + d, `${loftZ([[1.5, pp(g)], [mirip, pp(g)], [z1, pp(a)]])} | bevel(sharp,0.025)`, { belang: true }); pintuTegak(K, 'pintusisi' + d, { x: s * 1.425, y: .55, z: 2.02, w: .75, t: .75, sisi: d, engsel: s, tebal: .03 }); palkaTank(K, 'palkaa' + d, { x: s * .68, y: .35, z: z1, r: .28, engsel: d, di: 'rumah_' + d, dalam: .001, orang: s < 0 ? 'penembak' : 'pengisi' }); });
  K.add('meja_tengah', kotak(.6, 3.2, .14, 0, .3, 1.56, .02), K.W.c); K.add('garpu_tengah', DUA.map(([s]) => prismaX([[-.55, 1.6], [.55, 1.6], [.35, 2.75], [-.15, 2.75]], s * .24 - .03, s * .24 + .03)).reduce((a, b) => `${a} | add(${b})`), K.W.b); meriam(K, m); fn?.(); }); };
T('meriam-beroda-ceko-81', { nama: 'Meriam beroda menara belah 152 mm', kelompok: BERODA, acuan: 'vz. 77 Dana', tahun: 1981, ukuran: [3.0, 11.16, 3.35] }, CATNYA.soviet, K => {
  sasisDana(K); sangga(K, -2.65, 2.0, 2.52, { a: .3, r: .13, rebah: 0 }); menaraBelah(K, { z1: 2.95, mirip: 2.25, m: { y: .1, z: 2.55, naik: 70, turun: 4, kal: .152, depan: 6.0, belakang: 1.15, rb: .16, rm: .108, tebal: 1.7, rem: 'ganda', remSkala: 1.1, sungsang: 'baji', sw: .38, sh: .46, sp: .46, poros: .42, buaian: { w: .34, h: .24, z: -.25, dari: -.6, sampai: 1.6 }, tabung: [[-.09, .26, .06, -.5, 1.6], [.09, .26, .06, -.5, 1.6]] }, fn() { senapanMesin(K, 'mg', .68, -.05, 3.18, { tiang: .2, k: .8 }); K.add('derek', satukan([pipa([[-.1, 1.7, 2.9], [-.1, 1.75, 3.2], [-.1, .9, 3.25]], .035), kotak(.36, .2, .12, -.2, 1.65, 2.9)]), K.W.b); periskopLuar(K, 'periskop', [[-.68, -.12, 2.95, 0]], .9); bak(K, 'peti_ekor', DUA.map(([s]) => [s * .8, 2.08, 1.9, .8, .26, .6])); } }); antena(K, 'antena', 1.0, 1.45, 2.92);
});
T('meriam-beroda-slowakia-18', { nama: 'Meriam beroda menara belah 155 mm', kelompok: BERODA, acuan: 'Zuzana 2', tahun: 2018, ukuran: [3.0, 12.97, 3.53] }, CATNYA.nato, K => {
  K.jumlahBelang = 1; K.luas = [-4.5, -2.3, 1.3, 2.1]; K.luasMenara = [-1.6, 1.7, 1.3, .7, .5]; sasisDana(K); sangga(K, -2.65, 2.0, 2.62, { a: .3, r: .13, rebah: 0 }); menaraBelah(K, { z1: 3.12, y0: -1.85, y1: 2.15, mirip: 2.55, m: { y: .1, z: 2.65, naik: 72, turun: 3, kal: .155, depan: 7.65, belakang: 1.2, rb: .165, rm: .108, tebal: 2.3, rem: 'tiga', remSkala: .95, sungsang: 'baji', sw: .38, sh: .48, sp: .48, poros: .42, buaian: { w: .34, h: .24, z: -.25, dari: -.6, sampai: 1.9 }, tabung: [[-.09, .27, .06, -.5, 1.8], [.09, .27, .06, -.5, 1.8]] }, fn() { stasiunSenjata(K, 'rws', .7, 1.2, 3.12, { k: .62, L: .95 }); panorama(K, 'panorama', -.72, 1.05, 3.12, { r: .1, t: .2, tiang: .05, kotakan: true }); K.ulang('pelat_sisi', `${kotak(.05, .8, .62, 0, 0, 0, .015)}`, DUA.flatMap(([s]) => [-.35, 1.45].map(y => [s * 1.445, y, 2.1])), K.W.b); K.ulang('asap', bubut([[.03, 0], [.045, 0], [.045, .2], [.03, .2], [.03, 0]], 12), DUA.flatMap(([s]) => [0, 1, 2, 3].map(i => [s * (.45 + i * .11), -1.42 + i * .02, 2.3])), K.W.c, DUA.flatMap(([s]) => [0, 1, 2, 3].map(() => [55, 0, s * 10]))); bak(K, 'peti_ekor', DUA.map(([s]) => [s * .82, 2.3, 1.9, .9, .3, .75])); } }); antena(K, 'antena', 1.0, 1.7, 3.08);
});

/* ---------- 38. G6 ---------- 10,34 × 3,4 × 3,3 m; 155 mm L/45. Ciri: enam roda raksasa, hidung baji lancip bak kapal dengan sopir sendirian di tengah berkaca tiga, menara besar bermuka miring di belakang, laras panjang. */
T('meriam-beroda-afrika-87', { nama: 'Meriam beroda raksasa 155 mm', kelompok: BERODA, acuan: 'G6 Rhino', tahun: 1987, ukuran: [3.4, 10.34, 3.6] }, ['#a8946a', '#927f59'], K => {
  const as = [-3.0, .95, 2.75], R = .82; badanPanser(K, { sisi: [[-4.35, 1.05], [-4.1, .75], [-3.4, .62], [4.2, .62], [4.35, .95], [4.35, 1.9], [-1.55, 1.9], [-2.0, 1.72], [-3.5, 1.5]], bw: 1.52, nb: .92, zs: .95, zd: 1.95, as, x: 1.36, R, w: .62, atap: .12, ban: { kembang: 14 }, rongga: [kotak(.98, 1.2, 1.4, 0, -2.4, 1.42)] });
  // rumah sopir di tengah hidung
  kabinKaca(K, { nama: 'rumah_sopir', sisi: [[-3.35, 1.3], [-3.05, 1.95], [-2.95, 2.0], [-2.0, 2.0], [-1.7, 1.75], [-1.7, 1.3]], w: .52, lantai: 1.33, bak: [.485, .73, -2.99, -1.81], depan: [[0, .84, 1.68, .34]], samping: [[-2.5, .6, 1.74, .3]], kursi: [], setir: null }); dudukGaya(K, 0, -2.35, .86, 'sopir', 0, .18, .5); K.add('kursi_sopir', kotak(.44, .1, .4, 0, -2.08, 1.6, .03), KANVAS_TUA); palkaTank(K, 'palkas', { x: 0, y: -2.45, z: 2.0, a: .3, b: .3, di: 'rumah_sopir', dalam: .001 });
  DUA.forEach(([s]) => { K.add('pemecah_semak', `${prismaX([[-4.3, 1.05], [-3.6, 1.52], [-3.5, 1.62], [-4.35, 1.14]], s * .75 - .04, s * .75 + .04)}`, K.W.b); K.add('tangga', satukan([kotak(.08, .5, .04, s * 1.5, -.95, 1.0), kotak(.08, .5, .04, s * 1.5, -.95, .7), batang([s * 1.5, -1.18, .68], [s * 1.5, -1.18, 1.3], .018), batang([s * 1.5, -.72, .68], [s * 1.5, -.72, 1.3], .018)]), BESI); }); lampu(K, 'lampu', DUA.map(([s]) => [s * 1.05, -3.62, 1.52]), .1); kisi(K, 'kisi', { x: 0, y: -1.1, z: 1.905, w: 1.5, d: .55, n: 6 }); kaitTank(K, 'kait', [[-.5, -4.24, .9], [.5, -4.24, .9]]); lampuBelakang(K, DUA.map(([s]) => [s * 1.25, 4.37, 1.6])); pintuTegak(K, 'pintuekor', { x: 0, y: 4.355, z: 1.35, w: .8, t: .8, sisi: 'b', engsel: 1 }); bak(K, 'bak_sisi', DUA.map(([s]) => [s * 1.2, -1.05, 1.9, .5, .7, .2])); K.add('kawat_potong', prismaX([[-3.45, 1.5], [-3.4, 1.5], [-3.3, 2.15], [-3.34, 2.15]], -.02, .02), BESI); sangga(K, -1.75, 1.75, 2.42, { a: .62, r: .14, rebah: 0 });
  penopang(K, [[-1.25, -.35 + .2], [1.25, -.35 + .2], [-1.2, 4.2], [1.2, 4.2]], .95, .5);
  const g = [[0, -.75], [.6, -.75], [1.3, .1], [1.5, .55], [1.5, 3.15], [1.35, 3.45], [0, 3.45]];
  menaraBesar(K, { ring: [1.5, 1.25], z0: 1.9, zm: 2.3, z1: 3.0, g, atas: [.35, .75, .15], bawah: [.1, .1, .1, .08], mt: { y: -.42, a: .42, t: .34, d: .46, e: 5, tirus: .6 }, meriam: { y: .1, z: 2.45, naik: 75, turun: 5, kal: .155, depan: 5.7, rb: .165, rm: .108, tebal: 1.8, rem: 'ganda', remSkala: 1.15, evak: [2.5, .9, .195], poros: .5 }, fn(M) {
      kubah(K, 'palkak', { x: .68, y: 1.4, z: 3.0, r: .33, t: .16 }); senapanMesin(K, 'mg', .68, .75, 3.36, { tiang: .34, k: .9 }); palkaTank(K, 'palkap', { x: -.62, y: 1.5, z: 2.995, r: .3, di: 'cangkang', orang: 'pengisi' }); bidikDi(K, M, -.55, { d: .4, t: .24 }); asapDi(K, M, 1, .5, 2.42, { n: 4 }); DUA.forEach(([s, d]) => { pintuTegak(K, 'pintusisi' + d, { x: s * 1.505, y: 1.55, z: 2.2, w: .7, t: .3, sisi: d, engsel: 1 }); bak(K, 'peti' + d, [[s * 1.5, 2.65, 1.98, .1, .8, .36]]); }); rakMenara(K, [[-1.2, 3.4], [-1.2, 3.95], [1.2, 3.95], [1.2, 3.4]], 2.05, .5, { muatan: [['peti', -.7, 3.68, .6, .42], ['tas', .1, 3.68, .5, .4], ['gulung', .75, 3.68, .6, .14]] }); antena(K, 'antena', -1.0, 2.9, 2.98); } });
});

/* ---------- 39. RCH 155 ---------- 10,4 × 2,99 × 3,6 m; 155 mm L/52. Ciri: panser 8×8 bersudut dengan hidung miring, menara tanpa awak tinggi seperti kristal di belakang, laras panjang ber-rem bersekat, kamera & senapan kecil di atap. */
T('howitzer-beroda-jerman-14', { nama: 'Howitzer panser 8 roda 155 mm', kelompok: BERODA, acuan: 'RCH 155', tahun: 2014, ukuran: [2.99, 10.4, 3.6] }, CATNYA.nato, K => {
  K.jumlahBelang = 2; const as = [-2.75, -1.4, 1.2, 2.55]; badanPanser(K, { sisi: [[-3.95, 1.1], [-3.55, .62], [3.8, .62], [3.98, 1.0], [3.92, 2.1], [-1.9, 2.1], [-3.0, 1.75]], bw: 1.45, nb: .92, zs: .98, zd: 2.1, as, x: 1.24, R: .66, w: .46, atap: .2 });
  palkaTank(K, 'palkas', { x: -.55, y: -2.05, z: 2.05, a: .34, b: .3, engsel: 'l', di: 'lambung', orang: 'sopir', turun: 1.1 }); palkaTank(K, 'palkak', { x: .6, y: -1.55, z: 2.1, r: .3, engsel: 'r', di: 'lambung', orang: 'komandan', turun: 1.1 }); periskopLuar(K, 'periskop_sopir', [[-.8, -2.47, 1.9, 12], [-.55, -2.5, 1.89, 0], [-.3, -2.47, 1.9, -12]], .85); kisi(K, 'kisi', { x: .55, y: -2.5, z: 1.915, w: .9, d: .75, n: 7, rx: 17.6 }); lampu(K, 'lampu', DUA.map(([s]) => [s * 1.05, -3.45, 1.55]), .09); K.add('pelat_hidung', `${prismaX([[-3.96, 1.12], [-3.05, 1.76], [-3.08, 1.82], [-4.0, 1.18]], -.8, .8)} | bevel(sharp,0.01)`, K.W.a); kaitTank(K, 'kait', [[-.55, -3.8, .85], [.55, -3.8, .85]]);
  DUA.forEach(([s, d]) => { bak(K, 'bak_sisi' + d, [[s * 1.47, .0, 1.3, .1, 1.0, .5]]); K.ulang('pelat_sisi', kotak(.05, .95, .5, 0, 0, 0, .015), [[s * 1.46, -1.45 - .0, 1.68], [s * 1.46, 1.2, 1.68], [s * 1.46, 2.5, 1.68]], K.W.b); K.add('knalpot', kotak(.06, .4, .18, s * 1.46, -2.45, 1.62, .01), BAJA_TUA); }); pintuTegak(K, 'pintuekor', { x: 0, y: 3.95, z: 1.42, w: 1.1, t: 1.1, sisi: 'b', engsel: 1, miring: 3 }); lampuBelakang(K, DUA.map(([s]) => [s * 1.25, 3.95, 1.7])); spion(K, 1.35, -2.75, 1.85); sangga(K, -1.05, 2.1, 2.72, { a: .5, r: .14, rebah: 0 });
  const g = [[0, -.35], [.55, -.35], [1.15, .25], [1.38, .7], [1.38, 3.2], [1.1, 3.6], [0, 3.6]];
  menaraBesar(K, { ring: [1.55, 1.2], z0: 2.1, zm: 2.6, z1: 3.38, g, atas: [.42, .8, .4], bawah: [.15, .2, .2, .15], mt: { y: .0, a: .44, t: .36, d: .5, e: 4, tirus: .62 }, meriam: { y: .6, z: 2.76, naik: 65, turun: 2, kal: .155, depan: 6.55, rb: .17, rm: .11, tebal: 2.0, rem: 'celah', remSkala: 1.1, remN: 7, evak: [2.9, .9, .2], poros: .5 }, fn(M) {
      stasiunSenjata(K, 'rws', .45, 2.0, 3.38, { k: .6, L: .9 }); panorama(K, 'panorama', -.45, 1.7, 3.38, { r: .1, t: .18, tiang: .05, kotakan: true }); asapDi(K, M, 1, .5, 2.7, { n: 4 }); K.ulang('panel', `${kotak(.03, 1.0, .42, 0, 0, 0, .01)} | add(${kotak(.03, .05, .18, .015, .35, 0, .005)})`, DUA.flatMap(([s]) => [1.3, 2.5].map(y => [s * 1.375, y, 2.4])), K.W.b); K.ulang('garis_atap', kotak(1.5, .02, .02), [[0, 1.45, 3.383], [0, 2.6, 3.383]], K.W.c); pintuTegak(K, 'pintuisi', { x: 0, y: 3.6, z: 2.45, w: 1.3, t: .4, sisi: 'b', engsel: 1 }); antena(K, 'antena', -.75, 2.95, 3.35); } });
});

/* ---------- 40. Stryker MC ---------- 6,95 × 2,72 × 2,64 m. Ciri: panser 8×8 berhidung panjang miring, dua daun atap belakang terbuka lebar, mortir 120 mm berdiri di meja putar di dalam, awak berdiri di ruang terbuka. */
T('panser-mortir-05', { nama: 'Panser pembawa mortir 120 mm', kelompok: MORTIR, acuan: 'M1129 Stryker MC', tahun: 2005, ukuran: [2.72, 6.95, 2.75] }, CATNYA.hijau, K => {
  const as = [-2.2, -1.0, .75, 1.95], zd = 2.1; badanPanser(K, { sisi: [[-3.5, 1.05], [-3.1, .52], [3.2, .52], [3.45, .85], [3.4, zd], [-1.55, zd], [-3.35, 1.32]], bw: 1.34, nb: .84, zs: .98, zd, as, x: 1.14, R: .54, w: .36, atap: .3, rongga: [kotak(1.56, 2.9, 1.7, 0, 1.75, 1.62), kotak(2.3, 2.9, .75, 0, 1.75, 1.6), kotak(1.5, 2.3, .8, 0, 1.75, 2.2)] });
  K.add('lantai_dalam', kotak(1.6, 2.92, .04, 0, 1.75, .78), K.W.c); DUA.forEach(([s, d]) => { K.part('daun' + d, [s * .87, 1.75, zd + .02], ['z', s > 0 ? 0 : -2.06, s > 0 ? 2.06 : 0], () => { K.add('pelat', `${kotak(.74, 2.26, .045, s * 1.05, 1.75, zd + .32, .01, [0, -s * 62, 0])}`, K.W.a); K.ulang('rusuk', kotak(.6, .05, .04, 0, 0, 0, .008, [0, -s * 62, 0]), deret(.9, 2.6, 4).map(y => [s * 1.03, y, zd + .335]), K.W.b); }); K.ulang('engsel', silinder(.03, .16, 0, 0, 0, 'y', 10), [.9, 1.75, 2.6].map(y => [s * .82, y, zd + .02]), BESI); bak(K, 'tas_sisi', [[s * 1.36, .0, 1.35, .12, .9, .4]]); });
  // mortir di meja putar
  K.add('meja_ring', bubut([[.0, .8], [.62, .8], [.62, .86], [0, .86]], 32) + ' | move(0,1.75,0)', K.W.c); K.part('menara', [0, 1.75, .86], ['y', -.8, .8], () => { K.add('meja', bubut([[0, .87], [.56, .87], [.56, .93], [0, .95]], 32) + ' | move(0,1.75,0)', K.W.b); K.add('kaki_dua', DUA.map(([s]) => pipa([[s * .3, 1.35, .92], [s * .06, 1.52, 1.75]], .03)).reduce((a, b) => `${a} | add(${b})`), K.W.b); K.add('klem', silinder(.13, .08, 0, 1.53, 1.75, 'x', 16), K.W.c); bidikMeriam(K, 'r_menara_bidik', -.22, 1.5, 1.78, .9); K.add('bidik_lengan', batang([0, 1.53, 1.75], [-.22, 1.5, 1.8], .018), K.W.b);
    K.part('laras', [0, 1.98, 1.02], ['x', -.4, .25], () => { K.add('tabung', `${bubut([[0, -.06], [.07, -.03], [.09, .04], [.088, .4], [.078, .5], [.078, 1.65], [.09, 1.67], [.09, 1.74], [.06, 1.74], [.06, .5], [0, .5]], 26)} | rot(${f(27)},0,0) | move(0,1.98,1.02)`, K.W.a); K.add('bola_alas', bola(.1, .1, .1, 0, 1.98, 1.0, 18), BAJA_TUA); }); });
  rakPeluru(K, 'rak_mortir', deret(.6, 2.9, 9).map(y => [.96, y]), 1.26, .06, .5); K.add('rak_pita', kotak(.02, 2.5, .05, .86, 1.75, 1.55), K.W.b); K.add('bangku', satukan([kotak(.34, 1.8, .07, -.95, 1.75, 1.26, .02), kotak(.05, 1.8, .4, -1.12, 1.75, 1.5, .02)]), KANVAS_TUA); DUA.forEach(([s]) => { K.add('kursi_lipat', `${kotak(.4, .36, .06, s * .48, 2.72, 1.17, .02)} | add(${kotak(.4, .06, .42, s * .48, 2.94, 1.42, .02)}) | add(${pipa([[s * .48 - .16, 2.86, .8], [s * .48 - .16, 2.6, 1.14]], .014)}) | add(${pipa([[s * .48 + .16, 2.86, .8], [s * .48 + .16, 2.6, 1.14]], .014)})`, KANVAS_TUA); dudukGaya(K, s * .48, 2.7, 1.2, s < 0 ? 'juru hitung' : 'pembawa', 0, .42, .3); }); K.orang('berdiri', .45, 1.0, .8, 'pengisi'); K.orang('berdiri', -.45, 1.0, .8, 'penembak');
  palkaTank(K, 'palkas', { x: -.6, y: -1.35, z: zd, r: .29, engsel: 'l', di: 'lambung', orang: 'sopir', turun: 1.1 }); periskopLuar(K, 'periskop_sopir', [[-.84, -1.7, 2.03, 12], [-.6, -1.74, 2.01, 0], [-.36, -1.7, 2.03, -12]], .85); kubah(K, 'palkak', { x: .55, y: -.2, z: zd, r: .32, t: .2, di: 'lambung', orang: 'komandan', turun: 1.1 }); K.part('mg', [.55, -.9, 2.32], ['y', -.9, .9], () => senapanMesin(K, 'mgs', .55, -.9, 2.62, { tiang: .48, k: .95 })); kisi(K, 'kisi', { x: .55, y: -2.15, z: 1.86, w: .9, d: .9, n: 8, rx: 23.4 }); K.add('knalpot', kotak(.08, .5, .2, 1.32, -1.55, 1.55, .015), BAJA_TUA); lampu(K, 'lampu', DUA.map(([s]) => [s * 1.02, -3.2, 1.5]), .085); K.add('papan_ombak', prismaX([[-3.42, 1.3], [-2.75, 1.6], [-2.78, 1.65], [-3.45, 1.35]], -.9, .9), K.W.b); kaitTank(K, 'kait', [[-.55, -3.32, .8], [.55, -3.32, .8]]); lampuBelakang(K, DUA.map(([s]) => [s * 1.05, 3.42, 1.75])); K.add('ramp', `${kotak(1.5, .07, 1.25, 0, 3.45, 1.22, .02)} | add(${kotak(1.1, .04, .85, 0, 3.5, 1.2, .015)})`, K.W.a); K.ulang('ramp_engsel', silinder(.04, .2, 0, 0, 0, 'x', 10), [[-.5, 3.47, .6], [.5, 3.47, .6]], BESI); spion(K, 1.1, -2.6, 1.72); antena(K, 'antena', -1.0, .25, zd, 1.4);
});

/* ---------- 41. NEMO di AMV ---------- 7,7 × 2,8 × 3,0 m. Ciri: panser 8×8 rata tinggi, menara kecil bersegi tajam dengan laras mortir 120 mm panjang licin tanpa rem (3 m), pelat hidung lancip, roda besar rapat dua-dua. */
T('panser-mortir-menara-17', { nama: 'Panser mortir berkubah 120 mm', kelompok: MORTIR, acuan: 'NEMO di atas Patria AMV', tahun: 2017, ukuran: [2.8, 7.7, 3.05] }, ['#6d7460', '#5b624f', '#454b42'], K => {
  const as = [-2.55, -1.2, .95, 2.3], zd = 2.3; badanPanser(K, { sisi: [[-3.85, 1.25], [-3.45, .6], [3.6, .6], [3.82, .95], [3.75, zd], [-1.9, zd], [-3.0, 1.85]], bw: 1.38, nb: .86, zs: 1.02, zd, as, x: 1.17, R: .62, w: .4, atap: .2 });
  palkaTank(K, 'palkas', { x: -.6, y: -1.55, z: zd, a: .3, b: .32, engsel: 'l', di: 'lambung', orang: 'sopir', turun: 1.1 }); periskopLuar(K, 'periskop_sopir', [[-.85, -1.98, 2.24, 12], [-.6, -2.02, 2.22, 0], [-.35, -1.98, 2.24, -12]], .85); K.add('kaca_sopir', `${kotak(.9, .04, .26, -.55, -2.47, 2.1, .01, [-67, 0, 0])}`, KACA); kisi(K, 'kisi', { x: .55, y: -1.45, z: zd + .002, w: .95, d: .75, n: 7 }); K.ulang('kisi_sisi', kotak(.03, .7, .04), deret(1.8, 2.05, 4).map(z => [1.365, -1.5, z]), HITAM); lampu(K, 'lampu', DUA.map(([s]) => [s * 1.05, -3.35, 1.68]), .09); K.add('pelat_hidung', prismaX([[-3.86, 1.27], [-3.02, 1.86], [-3.05, 1.91], [-3.9, 1.33]], -.85, .85), K.W.b); kaitTank(K, 'kait', [[-.55, -3.7, .9], [.55, -3.7, .9]]); DUA.forEach(([s, d]) => { bak(K, 'bak_sisi' + d, [[s * 1.4, -.12, 1.35, .1, .9, .5]]); bak(K, 'bak_ekor' + d, [[s * 1.4, 3.2, 1.5, .1, .7, .5]]); K.ulang('pelat_sisi', kotak(.04, 1.0, .45, 0, 0, 0, .012), [[s * 1.385, .95, 1.75], [s * 1.385, 2.2, 1.75]], K.W.b); palkaTank(K, 'palkab' + d, { x: s * .5, y: 3.05, z: zd, a: .36, b: .42, engsel: d, di: 'lambung', orang: 'pengisi' }); }); pintuTegak(K, 'pintuekor', { x: 0, y: 3.8, z: 1.5, w: 1.2, t: 1.2, sisi: 'b', engsel: 1, miring: 2 }); lampuBelakang(K, DUA.map(([s]) => [s * 1.2, 3.8, 1.9])); spion(K, 1.25, -2.75, 1.95); K.add('baling', DUA.map(([s]) => silinder(.2, .16, s * .62, 3.86, .82, 'y', 22)).reduce((a, b) => `${a} | add(${b})`), HITAM);
  const g = [[0, -.55], [.45, -.55], [.95, .05], [1.02, .4], [1.0, 1.75], [.75, 2.1], [0, 2.1]];
  menaraBesar(K, { ring: [.85, .9], z0: zd, zm: 2.45, z1: 2.95, g, atas: [.4, .65, .35], bawah: [.12, .15, .15, .05], mt: { kotak: kotak(.42, .3, .3, 0, -.38, 2.62, .03), a: .22, t: .2, d: .4, e: 4, tirus: .7, y: -.45 }, meriam: { y: .1, z: 2.62, naik: 85, turun: 3, kal: .12, depan: 2.75, rb: .1, rm: .078, tebal: .9, rem: 'bibir', remSkala: .7, selubung: [.105, .5, 1.6], poros: .34 }, fn(M) {
      panorama(K, 'panorama', .35, .7, 2.95, { r: .09, t: .16, tiang: .04, kotakan: true }); palkaTank(K, 'palkap', { x: -.28, y: 1.0, z: 2.95, a: .3, b: .28, di: 'cangkang', orang: 'penembak' }); asapDi(K, M, 1, .5, 2.52, { n: 3 }); K.ulang('garis_sisi', kotak(.02, .02, .3), DUA.flatMap(([s]) => [.7, 1.35].map(y => [s * .915, y, 2.62])), K.W.c); antena(K, 'antena', .35, 1.6, 2.93, 1.2); } });
  ruangKaca(K, { badan: /^lambung$/, ruang: [prismaX([[-2.85, .78], [-2.85, 1.83], [-1.88, 2.22], [-1.0, 2.22], [-1.0, .78]], -1.0, -.1)], kaca: /^kaca_sopir$/, bingkai: K.W.b }); isiSopir(K, { siapa: false, jok: [[-.6, -1.5, 1.1]], lantai: .78, setir: [-.58, -1.92, 1.55, .17], dasbor: [-2.35, 1.6, .8, -.55] });
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-artileri-2.mjs', ASET);
