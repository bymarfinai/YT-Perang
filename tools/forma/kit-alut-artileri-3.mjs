// Kit alutsista: artileri Tiongkok (howitzer rantai, meriam truk, panser howitzer, howitzer tarik, mortir, meriam antiudara kembar).
// Pakai: node tools/forma/kit-alut-artileri-3.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci>
// Alat keluarga di bawah disalin dari kit-alut-artileri.mjs, kit-alut-artileri-2.mjs, dan kit-alut-tank-7.mjs (tidak diekspor di sana).
// Swagerak: pose jalan, laras rebah ke depan. Tarik & mortir: pose siap tembak, `ukuran` = kotak luar pada pose itu. Sumber ukuran: qa/alutsista/kit-alut-artileri-china.md.
import { ruangKaca, isiSopir } from './kaca-ruang.mjs';
import {
  BAJA_TUA, BENING, BESI, CAT, DUA, GAGANG, HITAM, KACA, KANVAS, KANVAS_TUA, KAYU, KROM, M, P, SENJATA, asap, bak, baut, bidik, bola, bubut, bubutY, cermin, cincin, deret, drum, f, garis, kabel, 
  kaitTank, kaki, kisi, knalpot, kotak, kubah, lambung, lampu, lampuBelakang, lingkar, mantel, menaraLas, palkaTank, panorama, periskopLuar, perkakas, pintuTegak, pipa, prismaX, prismaY, prismaZ, 
  rakMenara, rok, rrect, satukan, senapanMesin, silinder, spatbor, susut, tulis, pendaftar, acak,
} from './kit-alut-tank-alat.mjs';
import {
  Sub, pendaftar as daftarTarik, larasMeriam, pasangLaras, rodaKaret, pipi, ekor, engkol, bidik as bidikMeriam, kursiTembak, granatTitik, perbekalan, dongkrak, batang, rad, cat, KUNINGAN, BAJA, 
  lengkung as halus, pts2, TALI,
} from './kit-alut-artileri-alat.mjs';
const ASET = {}, DATA = {}, T = pendaftar(ASET, DATA);
const { ASET: A2, DATA: D2, aset } = daftarTarik();
export { DATA };
const RANTAI = 'Howitzer gerak beratap, roda rantai', BERODA = 'Meriam gerak di atas truk dan panser', MORTIR = 'Mortir gerak', KINI = 'Howitzer tarik modern', UDARA = 'Meriam antiudara', RINGAN = 'Mortir dan meriam ringan';
const CAT_KINI = ['#6b7650', '#59633f', '#8c845a', '#434b37'], CAT_LAMA = ['#66704a', '#56603d'], CAT_GURUN = ['#a8946a', '#927f58', '#7a7550'];
const gabungDua = fn => DUA.map(([s]) => fn(s)).reduce((a, b) => `${a} | add(${b})`);

/* =====================================================================================================
   ALAT KELUARGA (salinan)
   ===================================================================================================== */
/** kamuflase kotak-kotak besar: gumpalan diganti tangga balok, dipakai kendaraan Tiongkok masa kini */
const digital = (K, { n = 2, besar = 1 } = {}) => {
  K.jumlahBelang = n; K.jumlahMenara = 1;
  K.gumpal = function ([y0, y1, lx, zc, zh, jml], geser = 0) {
    const r = acak(this.benih + geser + 5), nb = this.W.belang.length;
    return this.W.belang.map((_, c) => satukan(Array.from({ length: jml * 2 }, (_, i) => {
      const s = i % 2 ? 1 : -1, sel = (y1 - y0) / jml, y = y0 + (Math.floor(i / 2) + .18 + (c + .7 * r()) / nb) * sel, z = zc + zh * (r() - .5) * 1.1, a = zh * (.55 + .3 * r()) * besar, b = sel / nb * (.34 + .16 * r()) * besar;
      const blok = (dy, dz, w, t, x0) => kotak(lx * 1.25 - x0, w, t, s * (lx * 1.25 + x0) / 2, y + dy, z + dz);
      return satukan([blok(0, 0, b * 1.25, a, .11 + .5 * r() * lx), blok(b * .83, a * .43, b * .97, a * .71, .2 + .4 * r() * lx), blok(-b * .79, -a * .37, b * .89, a * .63, .27 + .4 * r() * lx)]);
    })));
  };
};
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
const lengkung = (r, a0, a1, n = 9) => deret(a0, a1, n).map(a => [r * Math.cos(rad(a)), r * Math.sin(rad(a))]);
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
    bidikMeriam(K, 'r_menara_bidik', s * (pp.jarak + .14), ty + dy, tz + dz);
  }
  K.ekorDi = uj;
  return titik;
}
// awak bawaan: juru bidik kiri, pengisi kanan belakang, komandan
const awak = (K, x, y, ryl = 0) => { K.berdiri(-x, y, 0, ryl, 'juru bidik'); K.berdiri(x + .1, y + .55, 0, -.4, 'pengisi'); K.berdiri(-x - .75, y + 1.3, 0, .3, 'komandan'); };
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
  K.add('kaki_rantai', pipa(halus([[-lebar * .6, X[1] - .07, X[2] * .42], [0, X[1] - .07, X[2] * .3], [lebar * .6, X[1] - .07, X[2] * .42]], 5), .008), BESI);
}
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
/* =====================================================================================================
   KELUARGA 1: HOWITZER GERAK RODA RANTAI
   ===================================================================================================== */
/* ---------- PLZ-07 ---------- 6,66 × 3,28 × 2,5 m (tanpa mg & laras), 122 mm. Ciri: badan rendah turunan kendaraan tempur infanteri dengan 6 roda kecil dan rok karet, menara kotak lebar bermuka baji di tengah belakang, laras berpengisap dengan rem dua sekat, kamuflase kotak. */
T('howitzer-gerak-timur-07', { nama: 'Howitzer gerak 122 mm Asia Timur 2007', kelompok: RANTAI, acuan: 'PLZ-07', tahun: 2007, ukuran: [3.28, 6.9, 2.95] }, CAT_KINI, K => {
  digital(K); K.luas = [-3.3, 3.3, 1.6, 1.8]; K.luasMenara = [-1.2, 2.3, 1.45, .4, .45];
  badanGerak(K, { y0: -3.3, y1: 3.32, bw: 1.56, nb: 1.08, zs: .96, zd: 1.58, sisi: [[-3.3, .96], [-2.9, .44], [3.15, .44], [3.32, .75], [3.32, 1.58], [-1.2, 1.58], [-3.2, 1.12]], tk: { x: 1.32, w: .4, R: .31, lebar: .27, roda: [-2.0, -1.2, -.38, .45, 1.28, 2.05], gigi: [-2.78, .72, .28], gigiN: 12, pemalas: [2.76, .64, .27], rol: [[-1.5, .87], [0, .87], [1.5, .87]], rr: .07, kendur: .02 },
    sopir: [-.85, -1.6, 1.49, 13], lampu: [1.2, -3.02, 1.3], pintu: [1.0, .85, 1.1], kisi: [{ x: .5, y: -2.05, z: 1.39, w: 1.15, d: 1.0, n: 9, rx: 13 }], ys0: -2.95, las: [.9, 1.9] });
  rok(K, { x: 1.6, sisi: [[-2.85, .92], [-2.7, 1.14], [3.1, 1.14], [3.1, .8], [-2.7, .8]], n: 6, t: .03 }); sangga(K, -2.65, 1.24, 1.94, { a: .36, r: .11, rebah: -.05 });
  const g = [[0, -.85], [.55, -.85], [1.15, -.3], [1.42, .2], [1.42, 2.15], [1.25, 2.5], [0, 2.5]];
  menaraBesar(K, { ring: [.65, 1.1], z0: 1.58, zm: 2.08, z1: 2.5, g, atas: [.2, .5, .14], bawah: [.06, .1, .1, .05], mt: { y: -.62, a: .34, t: .28, d: .4, e: 5, tirus: .6 },
    meriam: { y: -.2, z: 1.98, naik: 70, turun: 3, kal: .122, depan: 2.75, rb: .125, rm: .085, tebal: 1.0, rem: 'ganda', remSkala: 1.0, evak: [1.55, .65, .155], poros: .4 }, fn(M) {
      kubah(K, 'palkak', { x: .62, y: .8, z: 2.5, r: .31, t: .12 }); senapanMesin(K, 'mg', .62, .3, 2.76, { tiang: .22, k: .85 }); palkaTank(K, 'palkap', { x: -.6, y: .85, z: 2.495, r: .3, di: 'cangkang', orang: 'penembak' }); bidikDi(K, M, -.6, { d: .34 }); asapDi(K, M, 2, .5, 2.2, { n: 4 }); panorama(K, 'panorama', .02, .42, 2.5, { r: .09, t: .16, tiang: .04 });
      DUA.forEach(([s, d]) => pintuTegak(K, 'pintusisi' + d, { x: s * 1.425, y: 1.0, z: 1.86, w: .62, t: .36, sisi: d, engsel: 1 })); rakMenara(K, [[-1.1, 2.48], [-1.1, 2.76], [1.1, 2.76], [1.1, 2.48]], 1.8, .42, { alas: 3, muatan: [['peti', -.5, 2.62, .7, .22], ['gulung', .5, 2.62, .9, .11]] }); antena(K, 'antena', 1.0, 2.15, 2.48);
    } });
});
/* ---------- PLZ-89 ---------- 122 mm L/32; panjang badan ±6,6 m, sumber berselisih. Ciri: sasis angkut kotak panjang berhidung miring dengan 6 roda besar bercelah lebar dan roda gigi depan, menara las bersisi miring di belakang sekali, laras ramping berpengisap, dua palka bundar, tanpa rok. */
T('howitzer-gerak-timur-89', { nama: 'Howitzer gerak 122 mm Asia Timur 1989', kelompok: RANTAI, acuan: 'PLZ-89 (ukuran perkiraan)', tahun: 1989, ukuran: [3.05, 7.4, 2.75] }, CAT_LAMA, K => {
  badanGerak(K, { y0: -3.35, y1: 3.35, bw: 1.44, nb: 1.0, zs: .96, zd: 1.6, sisi: [[-3.35, 1.05], [-2.95, .44], [3.2, .44], [3.35, .75], [3.3, 1.6], [-1.6, 1.6], [-3.2, 1.22]], tk: { x: 1.22, w: .36, R: .34, lebar: .22, dobel: false, roda: deret(-2.0, 2.15, 6), gigi: [-2.82, .74, .28], gigiN: 13, pemalas: [2.8, .66, .26], rol: [[-1.6, .9], [0, .9], [1.6, .9]], rr: .07, pola: 'gerigi', gaya: 'cekung', kendur: .03, baut: 8 },
    sopir: [-.8, -1.85, 1.52, 13], lampu: [1.1, -3.05, 1.38], kisi: [{ x: .5, y: -2.15, z: 1.485, w: 1.0, d: .8, n: 8, rx: 13 }], perkakas: [-1.2, -.6, 1.61], kabel: [[1.2, -1.2, 1.62], [1.3, -.5, 1.62], [1.24, .0, 1.62]], ys0: -2.95, pintu: [1.0, .85, 1.12], rel: [.4, 2.6] });
  sangga(K, -2.35, 1.42, 1.98, { a: .32, r: .1, rebah: -.05 }); K.add('knalpot', kotak(.1, .5, .16, 1.48, -1.4, 1.42, .02), BAJA_TUA);
  const g = [[0, -.15], [.5, -.15], [1.05, .35], [1.3, .85], [1.3, 2.75], [1.1, 3.1], [0, 3.1]];
  menaraBesar(K, { ring: [1.35, 1.05], z0: 1.6, zm: 1.95, z1: 2.42, g, atas: [.3, .5, .25], bawah: [.08, .1, .1, .05], mt: { y: .05, a: .32, t: .25, d: .36, e: 4, tirus: .62 },
    meriam: { y: .4, z: 1.99, naik: 70, turun: 3, kal: .122, depan: 3.7, rb: .12, rm: .08, tebal: 1.1, rem: 'ganda', remSkala: 1.0, evak: [2.3, .65, .145], poros: .4 }, fn(M) {
      kubah(K, 'palkak', { x: -.48, y: 1.5, z: 2.42, r: .3, t: .14 }); palkaTank(K, 'palkap', { x: .48, y: 1.55, z: 2.415, r: .29, di: 'cangkang', orang: 'pengisi' }); senapanMesin(K, 'mg', .48, 1.0, 2.66, { tiang: .2, k: .8 }); bidikDi(K, M, -.5, { d: .3, w: .3 }); K.ulang('pegangan', pipa([[0, -.25, 0], [.07, -.25, 0], [.07, .25, 0], [0, .25, 0]], .013), [[1.28, 1.5, 1.9], [1.28, 2.2, 1.9]], BESI); K.add('kipas', `${bubut([[0, 0], [.15, 0], [.15, .06], [.08, .1], [0, .1]], 18)} | move(0,2.35,2.41)`, K.W.b); bak(K, 'peti_ekor', [[-.5, 3.02, 1.85, .7, .2, .34], [.5, 3.02, 1.85, .7, .2, .34]]); antena(K, 'antena', .9, 2.5, 2.38, 1.3);
    } });
});
/* ---------- PLZ-45 ---------- 10,52 × 3,30 × 3,42 m (dengan laras & mg), 155 mm L/45. Ciri: menara las sangat tinggi dan panjang bermuka miring curam, atap datar tinggi, laras berpengisap dengan rem satu sekat besar, 6 roda + 3 rol tanpa rok, peti-peti di sisi, cat hijau polos. */
T('howitzer-gerak-timur-97', { nama: 'Howitzer gerak 155 mm Asia Timur 1997', kelompok: RANTAI, acuan: 'PLZ-45', tahun: 1997, ukuran: [3.3, 10.52, 3.42] }, CAT_GURUN, K => {
  K.jumlahBelang = 2; K.luas = [-3.4, 3.4, 1.6, 2]; K.luasMenara = [-1.6, 2.6, 1.5, .6, .6];
  badanGerak(K, { y0: -3.4, y1: 3.4, bw: 1.6, nb: 1.12, zs: 1.02, zd: 1.68, sisi: [[-3.4, .98], [-3.0, .46], [3.25, .46], [3.4, .75], [3.4, 1.68], [-1.4, 1.68], [-3.3, 1.18]], tk: { x: 1.37, w: .45, R: .34, lebar: .28, roda: [-2.05, -1.25, -.42, .45, 1.3, 2.12], gigi: [-2.88, .76, .3], gigiN: 13, pemalas: [2.85, .68, .29], rol: [[-1.4, .93], [1.4, .93]], rr: .08, pola: 'gerigi', kendur: .02, baut: 8 },
    sopir: [-.9, -1.7, 1.6, 14.7], lampu: [1.25, -3.12, 1.38], pintu: [1.0, .95, 1.18], kisi: [{ x: .5, y: -2.3, z: 1.455, w: 1.3, d: 1.0, n: 10, rx: 14.7 }], perkakas: [1.32, -.8, 1.69], ys0: -3.05, kabel: [[-1.3, -1.0, 1.7], [-1.42, -.4, 1.7], [-1.34, .0, 1.7]] });
  sangga(K, -2.85, 1.28, 2.24, { a: .4, r: .135, rebah: -.06 });
  const g = [[0, -.75], [.6, -.75], [1.3, -.1], [1.48, .35], [1.48, 2.9], [1.3, 3.25], [0, 3.25]];
  menaraBesar(K, { ring: [.95, 1.2], z0: 1.68, zm: 2.2, z1: 2.88, g, atas: [.22, .85, .12], bawah: [.08, .1, .1, .06], mt: { y: -.52, a: .4, t: .36, d: .46, e: 5, tirus: .6 },
    meriam: { y: .0, z: 2.24, naik: 72, turun: 3, kal: .155, depan: 6.15, rb: .165, rm: .11, tebal: 1.8, rem: 'tunggal', remSkala: 1.15, evak: [2.6, .9, .195], poros: .5 }, fn(M) {
      kubah(K, 'palkak', { x: .68, y: 1.2, z: 2.88, r: .33, t: .14 }); senapanMesin(K, 'mg', .68, .65, 3.18, { tiang: .26, k: .9 }); palkaTank(K, 'palkap', { x: -.66, y: 1.25, z: 2.875, r: .31, di: 'cangkang', orang: 'pengisi' }); bidikDi(K, M, -.6, { d: .38 }); asapDi(K, M, 1, .55, 2.36, { n: 4 }); periskopLuar(K, 'periskop', [[-.2, .72, 2.88, 0]], .9);
      DUA.forEach(([s, d]) => { pintuTegak(K, 'pintusisi' + d, { x: s * 1.485, y: 1.25, z: 2.02, w: .78, t: .56, sisi: d, engsel: 1 }); bak(K, 'peti_sisi', [[s * 1.54, 2.35, 1.9, .14, .9, .42]]); }); pintuTegak(K, 'pintuekor', { x: 0, y: 3.255, z: 2.2, w: 1.0, t: .7, sisi: 'b', engsel: 1 }); rakMenara(K, [[-1.2, 3.2], [-1.2, 3.42], [-.62, 3.42], [-.62, 3.2]], 1.95, .5, { alas: 3, muatan: [['peti', -.9, 3.32, .45, .3]] }); antena(K, 'antena', -1.0, 2.8, 2.85); antena(K, 'antena', 1.0, 2.8, 2.85);
    } });
});

/* =====================================================================================================
   KELUARGA 2: DI ATAS TRUK
   ===================================================================================================== */
/* ---------- PCL-181 ---------- 9,68 × 2,58 × 3,5 m, 155 mm L/52. Ciri: truk 6×6 kabin ganda lapis baja panjang bermuka datar miring, laras panjang rebah melewati atap kabin dengan rem dua sekat, sekop lebar di ekor, dua bak peluru tertutup di tengah, kamuflase kotak. */
T('meriam-truk-timur-19', { nama: 'Meriam truk 155 mm Asia Timur 2019', kelompok: BERODA, acuan: 'PCL-181', tahun: 2019, ukuran: [2.58, 9.68, 3.5] }, CAT_KINI, K => {
  digital(K); K.luas = [-4.85, -1.7, 1.25, 2.8]; sasisTruk(K, { y0: -4.75, y1: 4.55, z: 1.02, as: [-3.4, 1.4, 2.85], x: 1.04, R: .61, w: .42, tapak: [[1.4, .8], [2.85, .8]], geladak: [-1.55, 4.45, 1.24, 1.32] });
  kabinKaca(K, { sisi: [[-4.8, 1.0], [-4.84, 1.5], [-4.78, 1.98], [-4.42, 2.74], [-4.28, 2.82], [-1.72, 2.82], [-1.72, 1.3], [-2.68, 1.3], [-2.78, 1.0]], w: 1.26, lantai: 1.32, depan: [[-.6, 1.02, 2.32, .5], [.6, 1.02, 2.32, .5]], samping: [[-3.9, .66, 2.3, .5], [-2.62, .6, 2.3, .5]], kursi: [[-.78, -3.62], [.78, -3.62], [-.8, -2.35], [0, -2.35], [.8, -2.35]], setir: -.78, tk: .33 });
  pintuKabin(K, 1.26, -3.92, .92, 1.36, 2.7); pintuKabin(K, 1.26, -2.6, .86, 1.36, 2.7); spion(K, 1.26, -4.55, 2.24); lampu(K, 'lampu', DUA.map(([s]) => [s * 1.0, -4.9, 1.3]), .1, { jaga: false }); K.add('kisi_depan', satukan([...deret(1.4, 1.78, 5).map(z => kotak(1.36, .03, .04, 0, -4.85, z)), kotak(1.4, .02, .46, 0, -4.835, 1.59)]), HITAM); palkaTank(K, 'palkak', { x: .55, y: -2.75, z: 2.82, r: .28, di: 'kabin', dalam: .001 }); senapanMesin(K, 'mg_atap', .55, -3.25, 3.02, { tiang: .18, k: .85 }); K.ulang('baut_pelat', silinder(.022, .02, 0, 0, 0, 'x', 6), DUA.flatMap(([s]) => [-3.28, -2.06].flatMap(y => [1.5, 2.6].map(z => [s * 1.265, y, z]))), K.W.b);
  DUA.forEach(([s, d]) => { bak(K, 'bak_peluru' + d, [[s * .88, -.85, 1.36, .7, 1.25, .92], [s * .94, .55, 1.36, .58, 1.4, .55]]); K.add('peti_bawah' + d, kotak(.4, .8, .5, s * 1.0, .1, .84, .03), K.W.b); }); drum(K, 'tangki', [[-1.0, -.85, .82], [1.0, -.85, .82]], .25, .95, 'y', K.W.b); sangga(K, -1.5, 1.4, 3.02, { a: .3, r: .13, rebah: .05 });
  dudukanTerbuka(K, { ring: [3.3, .74], z0: 1.38, T: [3.0, 3.04], w: .34, tebal: .09, pipi: [[2.5, 1.5], [3.95, 1.5], [3.75, 2.2], [3.3, 3.26], [2.75, 3.26], [2.5, 2.4]], putar: .4, kursi: [], meriam: { naik: 66, turun: 3, kal: .155, depan: 7.1, belakang: 1.1, rb: .165, rm: .108, tebal: 2.2, rem: 'ganda', remSkala: 1.1, sungsang: 'ulir', sw: .46, sh: .46, sp: .46, poros: .85, buaian: { w: .4, h: .24, z: -.26, dari: -.6, sampai: 1.7 }, tabung: [[-.16, .24, .07, -.5, 1.6], [.16, .24, .07, -.5, 1.6]], jaga: .15 }, fn() { bak(K, 'panel_bidik', [[-.62, 3.35, 2.1, .3, .36, .36]]); K.add('panel_layar', kotak(.02, .24, .2, -.78, 3.35, 2.3), KACA); K.add('panel_lengan', batang([-.4, 3.35, 2.2], [-.6, 3.35, 2.2], .04), K.W.b); K.add('baki_isi', `${prismaY([[.44, 2.6], [.48, 2.48], [.68, 2.48], [.72, 2.6], [.66, 2.53], [.5, 2.53]], 3.5, 4.3)}`, K.W.b); K.add('baki_lengan', batang([.38, 3.55, 2.3], [.58, 3.75, 2.48], .035), K.W.b); } });
  penopang(K, [[-1.1, .0], [1.1, .0]].map(([x, y]) => [x, y + 2.12]), .98, .46); sekopBelakang(K, 4.55, 1.05, 2.3, { h: .75, sudut: 150 }); K.orang('berdiri', -1.75, 3.7, 0, 'juru arah', -1.4); K.orang('berdiri', -.6, 5.5, 0, 'pengisi'); K.orang('berdiri', .6, 5.7, 0, 'pengisi'); antena(K, 'antena', -1.05, -1.9, 2.8);
});
/** muka jip lapis baja (keluarga mobil taktis generasi ketiga): kap pendek + kabin berkaca tegak */
function mukaTaktis(K, { y0, yk, y1, w, zk = 1.52, zt = 2.34, lantai = .98, kursi, samping }) {
  K.kulitC('moncong', `${prismaX([[y0, .98], [y0 + .04, 1.34], [y0 + .5, zk - .06], [yk + .1, zk], [yk + .1, .9], [y0 + .3, .84]], -.8, .8)} | bevel(sharp,0.04)`, { belang: true }); K.add('kisi_depan', satukan([...deret(1.06, 1.26, 4).map(z => kotak(1.04, .03, .035, 0, y0 - .005, z)), kotak(1.08, .03, .28, 0, y0 + .025, 1.16)]), HITAM); K.add('kap_kisi', kotak(.8, .3, .02, 0, yk - .3, zk + .002, .005), HITAM);
  DUA.forEach(([s]) => K.add('spatbor_depan', `${prismaX([[y0 + .06, 1.0], [y0 + .1, 1.3], [y0 + .34, 1.42], [yk + .06, 1.42], [yk + .06, 1.3], [y0 + .42, 1.3], [y0 + .28, 1.0]], Math.min(s * .78, s * (w + .03)), Math.max(s * .78, s * (w + .03)))} | bevel(sharp,0.02)`, K.W.a)); lampu(K, 'lampu', DUA.map(([s]) => [s * (w - .14), y0 + .05, 1.2]), .075, { jaga: false });
  kabinKaca(K, { sisi: [[yk, .9], [yk, zk], [yk + .3, zt - .08], [yk + .42, zt], [y1 - .1, zt], [y1, zt - .1], [y1, .9]], w, lantai, depan: [[-.52, .84, (zk + zt) / 2, zt - zk - .3], [.52, .84, (zk + zt) / 2, zt - zk - .3]], samping, kursi, setir: kursi[0][0], tk: .22, dasbor: 1 });
}
/* ---------- PCL-171 ---------- ±7 × 2,38 × 2,13 m (tinggi acuan tanpa meriam), 122 mm. Ciri: truk taktis lapis baja kecil roda enam berkap pendek, howitzer 122 mm kecil rebah di atas kabin, sekop lipat, bak peluru rendah di belakang kabin, dua gandar rapat. */
T('meriam-truk-timur-ringan-17', { nama: 'Meriam truk taktis 122 mm Asia Timur 2017', kelompok: BERODA, acuan: 'PCL-171 (tinggi perkiraan)', tahun: 2017, ukuran: [2.38, 7, 2.75] }, CAT_KINI, K => {
  digital(K); K.luas = [-3.4, -.6, 1.1, 2.4]; sasisTruk(K, { y0: -3.4, y1: 3.4, z: .84, as: [-2.42, 1.15, 2.35], x: .98, R: .52, w: .36, tapak: [[1.15, .8], [2.35, .8]], geladak: [-.5, 3.3, 1.14, 1.12] });
  mukaTaktis(K, { y0: -3.4, yk: -2.0, y1: -.6, w: 1.1, kursi: [[-.55, -1.05], [.55, -1.05]], samping: [[-1.22, .64, 1.94, .42]] }); pintuKabin(K, 1.1, -1.25, .92, 1.02, 2.2); spion(K, 1.1, -1.8, 1.8); palkaTank(K, 'palkak', { x: .5, y: -1.05, z: 2.34, r: .26, di: 'kabin', dalam: .001 });
  DUA.forEach(([s, d]) => bak(K, 'bak_peluru' + d, [[s * .78, .1, 1.16, .62, 1.0, .62]])); drum(K, 'tangki', [[-.98, .1, .76]], .2, .8, 'y', K.W.b); bak(K, 'peti_kanan', [[.98, .1, .56, .34, .8, .42]]); sangga(K, -.42, 1.16, 2.52, { a: .28, r: .1, rebah: .0 });
  dudukanTerbuka(K, { ring: [2.1, .62], z0: 1.18, T: [1.9, 2.52], w: .28, tebal: .07, pipi: [[1.5, 1.28], [2.6, 1.28], [2.45, 1.85], [2.1, 2.68], [1.7, 2.68], [1.5, 2.0]], putar: .4, kursi: [], meriam: { naik: 68, turun: 0, kal: .122, depan: 4.45, belakang: .95, rb: .125, rm: .082, tebal: 1.3, rem: 'ganda', remSkala: 1.1, sungsang: 'baji', sw: .36, sh: .36, sp: .38, poros: .7, buaian: { w: .32, h: .18, z: -.2, dari: -.5, sampai: 1.3 }, tabung: [[0, .2, .065, -.45, 1.25]] }, fn() { bak(K, 'panel_bidik', [[-.52, 2.2, 1.85, .26, .3, .3]]); K.add('panel_layar', kotak(.02, .2, .18, -.66, 2.2, 2.0), KACA); K.add('panel_lengan', batang([-.3, 2.2, 1.9], [-.5, 2.2, 1.9], .035), K.W.b); } });
  penopang(K, [[-1.0, 1.75], [1.0, 1.75]].map(([x]) => [x, .74]), .86, .4); sekopBelakang(K, 3.4, .9, 2.0, { h: .6, sudut: 150 }); K.orang('berdiri', -1.6, 2.4, 0, 'juru arah', -1.4); K.orang('berdiri', -.3, 4.1, 0, 'pengisi'); K.orang('berdiri', .7, 4.3, 0, 'pengisi'); antena(K, 'antena', -.9, -.75, 2.32, 1.2);
});
/* ---------- PCL-161 ---------- 122 mm di truk 4×4, bobot 12–13 ton; ukuran perkiraan. Ciri: truk dua gandar beroda besar, kabin ganda tegak lapis baja, howitzer di ekor dengan laras melewati atap kabin, kaki penopang di belakang roda, bak peluru di tengah. */
T('meriam-truk-timur-empat-roda-16', { nama: 'Meriam truk 4 roda 122 mm Asia Timur 2016', kelompok: BERODA, acuan: 'PCL-161 (ukuran perkiraan)', tahun: 2016, ukuran: [2.5, 7.6, 3.2] }, CAT_KINI, K => {
  digital(K); K.luas = [-3.75, -1, 1.2, 2.6]; sasisTruk(K, { y0: -3.65, y1: 3.6, z: 1.0, as: [-2.4, 1.85], x: 1.01, R: .6, w: .42, tapak: [[1.85, .9]], geladak: [-.75, 3.5, 1.2, 1.3] });
  kabinKaca(K, { sisi: [[-3.7, 1.0], [-3.72, 1.9], [-3.45, 2.64], [-3.32, 2.72], [-.95, 2.72], [-.95, 1.3], [-1.68, 1.3], [-1.78, 1.0]], w: 1.2, lantai: 1.3, depan: [[-.56, .98, 2.26, .48], [.56, .98, 2.26, .48]], samping: [[-2.95, .62, 2.24, .48], [-1.75, .55, 2.24, .48]], kursi: [[-.72, -2.62], [.72, -2.62], [-.76, -1.48], [0, -1.48], [.76, -1.48]], setir: -.72, tk: .28 });
  pintuKabin(K, 1.2, -2.95, .88, 1.34, 2.6); pintuKabin(K, 1.2, -1.75, .8, 1.34, 2.6); spion(K, 1.2, -3.5, 2.15); lampu(K, 'lampu', DUA.map(([s]) => [s * .94, -3.78, 1.22]), .1, { jaga: false }); K.add('kisi_depan', satukan(deret(1.35, 1.72, 6).map(z => kotak(1.2, .03, .035, 0, -3.735, z))), HITAM); palkaTank(K, 'palkak', { x: .5, y: -1.9, z: 2.72, r: .27, di: 'kabin', dalam: .001 });
  DUA.forEach(([s, d]) => bak(K, 'bak_peluru' + d, [[s * .84, -.18, 1.34, .64, .95, .72]])); drum(K, 'tangki', [[-.98, -.3, .8], [.98, -.3, .8]], .23, .85, 'y', K.W.b); sangga(K, -.62, 1.36, 2.92, { a: .3, r: .1, rebah: 0 });
  dudukanTerbuka(K, { ring: [2.45, .68], z0: 1.36, T: [2.2, 2.92], w: .3, tebal: .08, pipi: [[1.75, 1.46], [3.0, 1.46], [2.85, 2.1], [2.45, 3.1], [2.0, 3.1], [1.75, 2.3]], putar: .4, kursi: [[-1, 2.6, .3]], meriam: { naik: 68, turun: 1, kal: .122, depan: 5.35, belakang: .95, rb: .13, rm: .084, tebal: 1.5, rem: 'ganda', remSkala: 1.15, sungsang: 'baji', sw: .38, sh: .38, sp: .4, poros: .74, buaian: { w: .34, h: .2, z: -.21, dari: -.5, sampai: 1.4 }, tabung: [[-.1, .21, .055, -.45, 1.35], [.1, .21, .055, -.45, 1.35]] } });
  penopang(K, [[-1.05, 2.95], [1.05, 2.95]], .98, .45); sekopBelakang(K, 3.6, 1.0, 2.1, { h: .65, sudut: 150 }); K.orang('berdiri', -.4, 4.6, 0, 'pengisi'); K.orang('berdiri', .8, 4.4, 0, 'pengisi'); antena(K, 'antena', -1.0, -1.15, 2.7);
});
/* ---------- PCL-09 ---------- howitzer 122 mm di truk 6×6; ukuran perkiraan. Ciri: truk angkut berkabin datar biasa tanpa lapis baja, kompartemen awak kotak di belakang kabin, howitzer dengan tabung hentak di ATAS laras dan perisai kecil di bak terbuka, empat kaki penopang. */
T('meriam-truk-timur-09', { nama: 'Meriam truk 6 roda 122 mm Asia Timur 2009', kelompok: BERODA, acuan: 'PCL-09 (ukuran perkiraan)', tahun: 2009, ukuran: [2.5, 8.6, 3.2] }, CAT_KINI, K => {
  digital(K); K.luas = [-4.15, -.7, 1.2, 2.6]; sasisTruk(K, { y0: -4.05, y1: 4.2, z: 1.0, as: [-2.95, 1.45, 2.85], x: 1.02, R: .59, w: .4, tapak: [[1.45, .8], [2.85, .8]], geladak: [-.75, 4.1, 1.22, 1.3] });
  kabinKaca(K, { sisi: [[-4.1, 1.0], [-4.12, 1.9], [-3.98, 2.64], [-3.88, 2.7], [-2.36, 2.7], [-2.3, 2.62], [-2.3, 1.0]], w: 1.2, lantai: 1.3, depan: [[0, 2.06, 2.24, .56]], samping: [[-3.28, .74, 2.24, .52]], kursi: [[-.64, -2.95], [.64, -2.95]], setir: -.64, tk: .26 });
  K.kulitC('ruang_awak', `${prismaX([[-2.2, 1.32], [-2.2, 2.62], [-2.12, 2.7], [-.95, 2.7], [-.87, 2.62], [-.87, 1.32]], -1.2, 1.2)} | bevel(sharp,0.02)`, { belang: true }); K.ulang('ruang_awak_kaca', kotak(.02, .5, .36, 0, 0, 0, .01), DUA.map(([s]) => [s * 1.203, -1.55, 2.28]), KACA); K.ulang('ruang_awak_lis', `${kotak(.02, .74, 1.2)} | cut(${kotak(1, .7, 1.16)})`, DUA.map(([s]) => [s * 1.203, -1.55, 2.0]), K.W.c); K.ulang('ruang_awak_gagang', kotak(.03, .14, .035), DUA.map(([s]) => [s * 1.215, -1.28, 1.98]), HITAM);
  pintuKabin(K, 1.2, -3.2, .98, 1.3, 2.58); spion(K, 1.2, -3.95, 2.14); lampu(K, 'lampu', DUA.map(([s]) => [s * .94, -4.18, 1.2]), .1, { jaga: false }); K.add('kisi_depan', satukan([...deret(1.4, 1.78, 5).map(z => kotak(1.5, .03, .04, 0, -4.13, z)), kotak(1.54, .02, .46, 0, -4.112, 1.59)]), HITAM);
  DUA.forEach(([s, d]) => bak(K, 'bak_peluru' + d, [[s * .86, .05, 1.34, .62, 1.3, .5]])); drum(K, 'tangki', [[-1.0, -.4, .8]], .24, 1.0, 'y', K.W.b); bak(K, 'peti_kanan', [[1.0, -.4, .56, .4, 1.1, .5]]); sangga(K, -.6, 1.34, 2.86, { a: .3, r: .1, rebah: 0 });
  dudukanTerbuka(K, { ring: [2.75, .7], z0: 1.36, T: [2.5, 2.86], w: .3, tebal: .08, pipi: [[2.05, 1.46], [3.3, 1.46], [3.15, 2.1], [2.75, 3.02], [2.3, 3.02], [2.05, 2.3]], putar: .4, kursi: [[-1, 2.9, .3]], meriam: { naik: 68, turun: 0, kal: .122, depan: 5.2, belakang: 1.0, rb: .13, rm: .084, tebal: 1.4, rem: 'ganda', remSkala: 1.2, sungsang: 'baji', sw: .38, sh: .38, sp: .4, poros: .74, klem: [[.5, .16, .07, .3, .46], [1.7, .14, .07, .28, .44]], tabung: [[-.08, .23, .06, -.6, 1.9], [.08, .23, .06, -.6, 1.9]] }, fn() { K.add('perisai', `${prismaY([[-.78, 2.35], [-.78, 2.95], [-.62, 3.1], [-.24, 3.1], [-.24, 2.35]], 1.94, 1.956)} | add(${prismaY([[.78, 2.35], [.78, 2.95], [.62, 3.1], [.24, 3.1], [.24, 2.35]].reverse(), 1.94, 1.956)}) | add(${gabungDua(s => batang([s * .3, 2.3, 2.6], [s * .5, 1.95, 2.6], .022))})`, K.W.a); } });
  penopang(K, [[-1.05, .92], [1.05, .92], [-1.05, 3.85], [1.05, 3.85]].map(([x, y]) => [x, y > 2 ? 3.72 : .62]), .96, .44); K.orang('berdiri', -.4, 5.1, 0, 'pengisi'); K.orang('berdiri', .8, 4.9, 0, 'pengisi'); K.add('tangga_ekor', satukan([pipa([[-.35, 4.2, 1.0], [-.35, 4.3, .5], [.35, 4.3, .5], [.35, 4.2, 1.0]], .02), batang([-.33, 4.25, .76], [.33, 4.25, .76], .018)]), BESI); antena(K, 'antena', -1.0, -1.1, 2.68);
  ruangKaca(K, { badan: /^ruang_awak$/, ruang: [prismaX([[-2.13, 1.4], [-2.13, 2.59], [-2.09, 2.63], [-.98, 2.63], [-.94, 2.59], [-.94, 1.4]], -1.14, 1.14)], kaca: /^ruang_awak_kaca$/, bingkai: K.W.b }); isiSopir(K, { jok: [-.75, 0, .75].map(x => [x, -1.42, 1.5]), lantai: 1.4, sandar: .55 });
});

/* =====================================================================================================
   KELUARGA 3: PANSER BERODA BERMENARA HOWITZER
   ===================================================================================================== */
/* ---------- PLL-09 ---------- 8 × 3,0 × 2,1 m (tanpa menara), 122 mm. Ciri: panser roda delapan berhidung baji dengan mesin kanan depan, menara howitzer bersudut besar di belakang, laras sedang berpengisap, dua gandar depan berdekatan, baling-baling di buntut. */
T('howitzer-beroda-timur-09', { nama: 'Howitzer panser 8 roda 122 mm Asia Timur 2009', kelompok: BERODA, acuan: 'PLL-09', tahun: 2009, ukuran: [3.0, 8.0, 3.2] }, CAT_KINI, K => {
  digital(K); const as = [-2.75, -1.35, 1.05, 2.45], zd = 2.08; K.luas = [-3.9, 3.9, 1.5, 2]; K.luasMenara = [-.6, 2.6, 1.4, .35, .5]; badanPanser(K, { sisi: [[-3.95, 1.15], [-3.5, .62], [3.75, .62], [3.98, 1.0], [3.94, zd], [-1.8, zd], [-2.7, 1.9]], bw: 1.48, nb: .92, zs: 1.02, zd, as, x: 1.25, R: .63, w: .44, atap: .2 });
  palkaTank(K, 'palkas', { x: -.68, y: -1.35, z: zd, a: .3, b: .3, engsel: 'l', di: 'lambung', orang: 'sopir', turun: 1.1 }); periskopLuar(K, 'periskop_sopir', [[-.92, -1.76, 2.08, 14], [-.68, -1.8, 2.07, 0], [-.44, -1.76, 2.08, -14]], .85); kisi(K, 'kisi', { x: .6, y: -1.35, z: zd + .002, w: 1.0, d: .8, n: 8 }); K.ulang('kisi_sisi', kotak(.03, .8, .04), deret(1.5, 1.8, 5).map(z => [1.45, -1.4, z]), HITAM); lampu(K, 'lampu', DUA.map(([s]) => [s * 1.1, -3.4, 1.62]), .09); K.add('papan_ombak', prismaX([[-3.86, 1.24], [-2.78, 1.89], [-2.81, 1.94], [-3.9, 1.3]], -.95, .95), K.W.b); kaitTank(K, 'kait', [[-.55, -3.72, .9], [.55, -3.72, .9]]);
  DUA.forEach(([s, d]) => { bak(K, 'bak_sisi' + d, [[s * 1.5, -.15, 1.32, .1, .85, .48]]); K.ulang('garis_sisi', kotak(.02, .03, .7), [-.62, .4, 1.75, 3.1].map(y => [s * 1.482, y, 1.5]), K.W.c); K.add('baling' + d, `${bubutY([[.19, -.1], [.24, -.1], [.24, .1], [.19, .1], [.19, -.1]], s * .78, 4.06, .92, 22)} | add(${gabungDua(q => kotak(.36, .02, .06, s * .78, 4.06, .92, 0, [0, q * 45, 0]))})`, HITAM); }); pintuTegak(K, 'pintuekor', { x: 0, y: 3.96, z: 1.55, w: 1.0, t: .85, sisi: 'b', engsel: 1 }); lampuBelakang(K, DUA.map(([s]) => [s * 1.28, 3.96, 1.7])); spion(K, 1.36, -2.5, 1.86); sangga(K, -2.35, 1.96, 2.5, { a: .36, r: .11, rebah: 0 });
  const g = [[0, -.55], [.5, -.55], [1.05, .0], [1.32, .5], [1.32, 2.45], [1.1, 2.8], [0, 2.8]];
  menaraBesar(K, { ring: [1.15, 1.08], z0: zd, zm: 2.5, z1: 2.98, g, atas: [.3, .6, .18], bawah: [.1, .12, .12, .08], mt: { y: -.32, a: .34, t: .28, d: .4, e: 5, tirus: .6 }, meriam: { y: .1, z: 2.5, naik: 68, turun: 3, kal: .122, depan: 3.55, rb: .125, rm: .084, tebal: 1.2, rem: 'ganda', remSkala: 1.0, evak: [2.2, .65, .15], poros: .4 }, fn(M) {
    kubah(K, 'palkak', { x: .56, y: 1.15, z: 2.98, r: .3, t: .12 }); senapanMesin(K, 'mg', .56, .65, 3.2, { tiang: .2, k: .85 }); palkaTank(K, 'palkap', { x: -.56, y: 1.2, z: 2.975, r: .29, di: 'cangkang', orang: 'penembak' }); bidikDi(K, M, -.54, { d: .32 }); asapDi(K, M, 2, .5, 2.62, { n: 4 }); K.ulang('panel', kotak(.03, .8, .3, 0, 0, 0, .01), DUA.map(([s]) => [s * 1.325, 1.6, 2.32]), K.W.b); rakMenara(K, [[-.95, 2.76], [-.95, 3.02], [.95, 3.02], [.95, 2.76]], 2.25, .42, { alas: 3, muatan: [['peti', -.4, 2.9, .6, .2], ['gulung', .45, 2.9, .75, .1]] }); antena(K, 'antena', -.9, 2.4, 2.95, 1.3); } });
});
/* ---------- PLL-05 ---------- 6,70 × 2,80 × 2,82 m (3,2 dengan kubah), 120 mm. Ciri: panser roda enam berhidung perahu tajam dan dua kaca depan, gandar depan terpisah jauh, menara baja kecil bersudut dengan laras mortir-howitzer pendek gemuk, baling-baling di pojok belakang. */
T('mortir-beroda-timur-05', { nama: 'Mortir-howitzer panser 6 roda 120 mm', kelompok: MORTIR, acuan: 'PLL-05', tahun: 2005, ukuran: [2.8, 6.7, 3.0] }, CAT_KINI, K => {
  digital(K); const as = [-2.0, .25, 1.65], zd = 2.08; K.luas = [-3.2, 3.2, 1.4, 2]; K.luasMenara = [-.8, 1.7, 1.1, .35, .4]; badanPanser(K, { sisi: [[-3.3, 1.12], [-2.7, .58], [3.1, .58], [3.3, .95], [3.26, zd], [-1.45, zd], [-1.85, 1.62]], bw: 1.38, nb: .9, zs: .98, zd, as, x: 1.18, R: .58, w: .4, atap: .24, rongga: [kotak(2.0, 1.2, 1.4, 0, -.98, 1.33)] });
  const zk = z => -1.85 + .4 * (z - 1.62) / .46; DUA.forEach(([s, d]) => { K.add('kaca_depan' + d, `${kotak(.74, .03, .3, 0, 0, 0, .02)} | rot(-41,0,0) | move${P(s * .44, zk(1.86) - .012, 1.86)}`, KACA); K.add('kaca_bingkai' + d, `${kotak(.84, .03, .4, 0, 0, 0, .02)} | cut(${kotak(.72, 1, .28)}) | rot(-41,0,0) | move${P(s * .44, zk(1.86) - .018, 1.86)}`, K.W.b); palkaTank(K, 'palkas' + d, { x: s * .56, y: -1.08, z: zd, a: .28, b: .27, engsel: d, di: 'lambung', orang: s < 0 ? 'sopir' : 'komandan', turun: 1.1 }); K.add('baling' + d, `${bubutY([[.19, -.1], [.25, -.1], [.25, .1], [.19, .1], [.19, -.1]], s * .98, 3.36, .78, 22)} | add(${gabungDua(q => kotak(.36, .02, .06, s * .98, 3.36, .78, 0, [0, q * 45, 0]))})`, HITAM); K.ulang('tembak' + d, silinder(.07, .05, 0, 0, 0, 'x', 14), [2.2, 2.75].map(y => [s * 1.375, y, 1.55]), K.W.b); K.ulang('garis_sisi', kotak(.02, .03, .6), [-.7, 1.0, 2.5].map(y => [s * 1.382, y, 1.42]), K.W.c); });
  lampu(K, 'lampu', DUA.map(([s]) => [s * .95, -2.92, 1.34]), .09); K.add('papan_ombak', prismaX([[-3.2, 1.17], [-2.05, 1.565], [-2.07, 1.61], [-3.23, 1.22]], -.85, .85), K.W.b); kaitTank(K, 'kait', [[-.5, -3.06, .88], [.5, -3.06, .88]]); pintuTegak(K, 'pintuekorl', { x: -.4, y: 3.28, z: 1.4, w: .72, t: 1.0, sisi: 'b', engsel: 1, miring: 1 }); pintuTegak(K, 'pintuekorr', { x: .4, y: 3.28, z: 1.4, w: .72, t: 1.0, sisi: 'b', engsel: -1, miring: 1 }); lampuBelakang(K, DUA.map(([s]) => [s * 1.2, 3.29, 1.7])); spion(K, 1.25, -1.75, 1.78); K.add('knalpot', `${silinder(.09, .8, 1.3, -.35, 1.92, 'y', 16)}`, BAJA_TUA); kisi(K, 'kisi', { x: .75, y: -.32, z: zd + .002, w: .7, d: .5, n: 5 });
  const g = [[0, -.72], [.42, -.72], [.88, -.2], [1.02, .2], [1.02, 1.35], [.8, 1.72], [0, 1.72]];
  menaraBesar(K, { ring: [1.0, .92], z0: zd, zm: 2.3, z1: 2.74, g: g.map(([x, y]) => [x, y + .5]), atas: [.24, .42, .24], bawah: [.08, .1, .1, .05], mt: { y: .0, a: .27, t: .24, d: .32, e: 4, tirus: .7 }, meriam: { y: .35, z: 2.42, naik: 80, turun: 4, kal: .12, depan: 2.35, rb: .11, rm: .084, tebal: .9, rem: 'bibir', remSkala: .8, evak: [1.15, .5, .135], poros: .34 }, fn(M) {
    kubah(K, 'palkak', { x: .42, y: 1.35, z: 2.74, r: .28, t: .13 }); senapanMesin(K, 'mg', .42, .9, 2.98, { tiang: .2, k: .8 }); palkaTank(K, 'palkap', { x: -.42, y: 1.4, z: 2.735, r: .27, di: 'cangkang', orang: 'penembak' }); bidikDi(K, M, -.4, { d: .28, w: .28 }); asapDi(K, M, 2, .5, 2.42, { n: 3 }); bak(K, 'peti_ekor', [[0, 2.28, 2.3, 1.2, .22, .3]]); antena(K, 'antena', -.7, 1.9, 2.7, 1.2); } });
  ruangKaca(K, { badan: /^lambung$/, ruang: [prismaX([[-1.95, .7], [-1.95, 1.5], [-1.76, 1.6], [-1.4, 2.01], [-1.3, 2.01], [-1.3, .7]], -.9, .9)], kaca: /^kaca_depan[lr]$/, bingkai: K.W.b, buang: /^kaca_bingkai[lr]$/ }); isiSopir(K, { siapa: false, jok: DUA.map(([s]) => [s * .56, -1.0, .92]), lantai: .66, setir: [-.5, -1.42, 1.34, .17], dasbor: [-1.62, 1.44, 1.7] });
});

/* =====================================================================================================
   KELUARGA 4: DITARIK DAN DIPANGGUL (siap tembak; `ukuran` = kotak luar pada pose itu)
   ===================================================================================================== */
/* ---------- PLL-01 / WA021 ---------- 155 mm L/45, laras ±7 m, bobot ±9,8 ton. Ciri: laras sangat panjang dengan rem satu sekat besar, empat roda berderet dua-dua di gandar goyang, piring tembak bundar, ekor belah panjang bersekop, dua tabung hentak di atas laras. */
aset('howitzer-timur-laras-panjang-88', { nama: 'Howitzer tarik jarak jauh Asia Timur 1988', kelompok: KINI, acuan: 'PLL-01 (WA021) 155 mm', tahun: 1988, ukuran: [5.1, 10.7, 3.75], halus: 26 }, K => {
  const c = cat('hijauTiongkok'), [A, B] = c, R = .5;
  duaRoda(K, { c, T: [.4, 1.34], dongak: 19, naik: [52, 22], arah: 30, as: [-.3, .72, 1.4], py: .1, alas: [.42, .84, .94], bodi: [.9, 1.5, .26],
    laras: { kal: .155, depan: 5.55, belakang: 1.2, rb: .18, rm: .11, tebal: 1.8, rem: 'tunggal', remSkala: 1.15, sungsang: 'ulir', sw: .46, sh: .46, sp: .46, naik: .1, poros: .84, busur: .56, busurX: .2, cincin: [[2.5, .17, .05], [3.6, .15, .04]],
      buaian: { w: .4, h: .22, z: -.18, dari: -1.0, sampai: 2.1 }, tabung: [[-.12, .28, .07, -.8, 2.0], [.12, .28, .07, -.8, 2.0]], klem: [[.35, .22, .08, .44, .5], [1.85, .2, .08, .4, .46]] },
    pp: { garis: [[-.45, .94], [-.32, 1.2], [.15, 1.44], [.52, 1.46], [.72, 1.24], [.85, .94]], jarak: .35, t: .05, rb: .1, lubang: [[.14, 1.14, .1], [.48, 1.14, .1]] },
    ek: { x: .46, y: .85, z: .62, p: 3.75, sudut: 26, h0: .32, h1: .2, w: .22, zu: .2, rusuk: 5, peti: 1, sekop: { w: .85, h: .58, miring: 20 } },
    roda: (K, s, d) => { [-.86, .2].forEach((y, i) => rodaKaret(K, `f${d}${i}`, s, s * 1.06, y, R, .3, { cat: A, kembang: 14 })); K.add('goyang' + d, `${prismaX([[-.93, .42], [-.93, .56], [-.46, .78], [-.2, .78], [.27, .56], [.27, .42], [-.14, .6], [-.52, .6]], s * .8 - .05, s * .8 + .05)}`, B); },
    engkolan: [[-1, .32, -.12], [1, .32, -.12]], re: .15, bidikan: [-1, .05, .32] });
  DUA.forEach(([s, d]) => K.add('r_menara_imbang' + d, `${batang([s * .46, .3, 1.0], [s * .46, -.45, 1.3], .07)} | add(${batang([s * .46, -.45, 1.3], [s * .3, -.85, 1.5], .036)})`, B)); K.add('piring_tembak', `${bubut([[0, .0], [.58, 0], [.62, .04], [.6, .08], [.2, .14], [0, .14]], 34)} | add(${silinder(.12, .5, 0, 0, .36, 'z', 20)}) | move(0,-.33,0)`, B); K.add('mata_tarik', `${batang([0, -1.0, .66], [0, -1.35, .6], .05)} | add(torus(.08,.025,segs=18,rings=8) | move(0,-1.45,.6))`, BAJA);
  awak(K, 1.05, 1.55); perbekalan(K, .1, 4.3, 5, { r: .0775, h: .9, n: 4, berdiri: 0, pelantak: 2.0 });
});
/* ---------- AH4 ---------- 155 mm L/39, bobot ±4,5 ton. Ciri: rangka ringan rendah dengan poros dongak di belakang, empat kaki menyebar (dua pendek ke depan, dua panjang ke belakang), palung buaian tertutup panjang di bawah laras, roda kecil terangkat, komputer bidik di kiri. */
aset('howitzer-ringan-timur-16', { nama: 'Howitzer ringan Asia Timur 2016', kelompok: KINI, acuan: 'AH4 155 mm', tahun: 2016, ukuran: [3.7, 9.3, 2.85], halus: 24 }, K => {
  const c = cat(['#6f7a55', '#59633f']), [A, B] = c, T = [1.15, .86];
  const L = larasMeriam({ kal: .155, depan: 5.3, belakang: .95, rb: .165, rm: .106, tebal: 1.5, rem: 'tunggal', remSkala: 1.0, sungsang: 'ulir', sw: .44, sh: .44, sp: .42, naik: .16, poros: .84, catA: A, catB: B, cincin: [[1.8, .175, .05], [3.1, .16, .05]], buaian: { w: .38, h: .2, z: -.12, dari: -.5, sampai: 3.2 }, tabung: [[-.24, .28, .065, -.1, 2.5], [.24, .28, .065, -.1, 2.5]], klem: [[.35, .21, .07, .56, .5], [2.3, .19, .07, .54, .46]] });
  L.add('mata_tarik', `${kotak(.07, .1, .2, 0, -5.72, -.06, .01)} | add(torus(.075,.022,segs=18,rings=8) | rot(0,90,0) | move(0,-5.72,-.19))`, BAJA); pasangLaras(K, L, [0, ...T], 17, [53, 15]); K.part('menara', [0, .1, .4], 'y', -.4, .4);
  pipi(K, 'r_menara_', [[-.4, .46], [-.35, .66], [.6, .8], [1.0, 1.04], [1.26, 1.04], [1.42, .84], [1.28, .62], [.4, .5], [.2, .46]], .42, .05, T, { bahan: A, bahan2: B, lubang: [[.5, .65, .06], [.85, .75, .08]], rb: .1 }); K.add('r_menara_silang', `${kotak(.84, .16, .1, 0, -.18, .53, .02)} | add(${kotak(.84, .12, .1, 0, 1.28, .7, .02)}) | add(${bubut([[0, .42], [.32, .42], [.32, .5], [0, .5]], 30)} | move(0,.1,0))`, B);
  DUA.forEach(([s, d]) => K.add('r_menara_imbang' + d, `${batang([s * .5, -.3, .6], [s * .5, .25, .9], .055)} | add(${batang([s * .5, .25, .9], [s * .44, .66, 1.1], .032)})`, B)); K.add('rangka', `${prismaZ([[-.45, -.6], [.45, -.6], [.5, .2], [.42, .75], [-.42, .75], [-.5, .2]], .24, .4)} | bevel(sharp,0.02)`, A); K.ulang('rangka_rusuk', kotak(.86, .05, .03, 0, 0, 0, .008), [[0, -.45, .405], [0, .6, .405]], B);
  DUA.forEach(([s, d]) => { const E = new Sub(); ekor(E, 'kaki_', s, [0, 0, .3], 1.55, { sudut: 0, h0: .2, h1: .13, w: .15, w1: .11, zu: .13, bahan: A, bahan2: B, sekop: null, gagang: 1, rusuk: 2, engsel: .07 }); E.add('kaki_tapak', `${prismaZ(rrect(.26, .2, .08, .08, 3), 0, .03)} | add(${silinder(.07, .12, 0, 0, .08, 'z', 16)}) | move(0,1.58,0)`, B); K.tempel(E, 'depan' + d + '_', [s * .4, -.5, 0], [0, 0, s * 136]);
    ekor(K, 'ekor' + d + '_', s, [s * .4, .6, .33], 2.7, { sudut: 25, h0: .22, h1: .15, w: .16, w1: .12, zu: .16, bahan: A, bahan2: B, sekop: { w: .7, h: .48, miring: 26 }, rusuk: 4, gagang: 2, engsel: .075 }); rodaKaret(K, 'f' + d, s, s * 1.24, .3, .45, .25, { cat: B, kembang: 14 }); K.add('lengan' + d, `${pipa([[s * .45, .25, .34], [s * .8, .25, .4], [s * 1.02, .3, .45]], .055)} | add(${batang([s * .5, .0, .55], [s * 1.0, .26, .5], .035)})`, B); engkol(K, 'r_menara_engkol' + d, s * .62, .92, .98, .11, s, .16); });
  K.add('r_menara_braket', pipa([[-.44, 1.2, .98], [-.6, 1.2, 1.03], [-.6, 1.2, 1.2]], .02), B); bidikMeriam(K, 'r_menara_bidik', -.6, 1.2, 1.19); K.add('r_menara_layar', kotak(.2, .05, .15, -.82, 1.2, 1.1, .012, [-12, 0, 0]), HITAM); K.add('r_menara_layar_kaca', kotak(.16, .01, .11, -.82, 1.228, 1.105, 0, [-12, 0, 0]), KACA); K.add('r_menara_layar_kaki', pipa([[-.6, 1.2, 1.05], [-.82, 1.19, 1.06]], .018), B);
  K.berdiri(-1.0, 1.55, 0, .2, 'juru bidik'); K.berdiri(.95, 1.7, 0, -.4, 'juru dongak'); K.berdiri(.4, 2.7, 0, 0, 'pengisi'); perbekalan(K, 0, 3.7, 0, { r: .0775, h: .82, n: 3, berdiri: 0, pelantak: 1.9 });
});
/* ---------- PP-87 ---------- mortir 82 mm, laras ±1,4 m, bobot ±40 kg. Ciri: tabung panjang ramping, alas bundar lebar bergagang tiga, kaki dua dengan rantai, gelang penahan di tengah, granat bersirip panjang di alas papan. */
aset('mortir-infanteri-timur-87', { nama: 'Mortir infanteri 82 mm Asia Timur 1987', kelompok: RINGAN, acuan: 'PP-87 82 mm', tahun: 1987, ukuran: [2.26, 1.55, 1.34], halus: 30 }, K => {
  mortirKaki(K, cat('hijauTiongkok'), { kal: .082, p: 1.4, dongak: 56, zb: .15, alas: { bentuk: 'bundar', r: .3 }, lebar: .36, tinggi: .78, tebal: 1.24, kaki: .58 });
  K.add('r_awak_alas', kotak(.62, .42, .02, .84, .35, .011, .004), GAGANG); granatMortir(K, 'r_awak_granat', [[.64, .28, .02], [.78, .42, .02], [.92, .28, .02], [1.04, .43, .02]], .041, .44, CAT('#5f6b45'));
  K.add('r_awak_peti', `${kotak(.5, .34, .22, -.86, .85, .11, .008)} | cut(${kotak(.46, .3, .3, -.86, .85, .19)})`, KAYU); K.ulang('r_awak_peti_isi', silinder(.041, .42, 0, 0, 0, 'x', 14), [[-.86, .76, .075], [-.86, .85, .075], [-.86, .94, .075]], CAT('#5f6b45')); K.berdiri(-.66, .15, 0, .9, 'juru bidik'); K.berdiri(.62, -.1, 0, 2.4, 'pengisi');
});
/* ---------- PP-89 ---------- mortir 60 mm jarak jauh, laras ±1,3 m, bobot ±22 kg. Ciri: tabung kecil sangat ramping, alas bundar mungil, kaki dua tipis berjarak sempit, peredam kerucut kecil di moncong, ransel angkut dan granat kecil di samping. */
aset('mortir-ringan-timur-89', { nama: 'Mortir ringan 60 mm Asia Timur 1989', kelompok: RINGAN, acuan: 'PP-89 60 mm', tahun: 1989, ukuran: [1.86, 1.33, 1.22], halus: 28 }, K => {
  mortirKaki(K, cat(['#6b7650', '#59633f']), { kal: .06, p: 1.2, dongak: 55, zb: .15, alas: { bentuk: 'bundar', r: .2 }, lebar: .26, tinggi: .64, tebal: 1.26, kaki: .56, redam: .05 });
  granatMortir(K, 'r_awak_granat', [[.52, .3, 0], [.63, .42, 0], [.74, .3, 0], [.85, .42, 0], [.96, .3, 0]], .03, .33, CAT('#5f6b45')); K.taruh('r_awak_ransel', [-.68, .7, 0], 20, l => { l.add('badan', `${kotak(.34, .2, .42, 0, 0, .21, .05)} | add(${kotak(.24, .08, .22, 0, -.13, .16, .03)}) | add(${kotak(.35, .22, .1, 0, 0, .4, .04)})`, KANVAS); l.ulang('sabuk', kotak(.03, .23, .02, 0, 0, 0, .005), [[-.09, -.01, .455], [.09, -.01, .455]], TALI); }); K.berdiri(-.56, .1, 0, .9, 'juru bidik'); K.berdiri(.52, -.15, 0, 2.4, 'pengisi');
});
/* ---------- W99 ---------- mortir otomatis 82 mm, bobot ±650 kg. Ciri: laras tebal pendek mendatar berselubung sirip di atas kereta dua roda kecil, klip empat granat di sisi kanan, ekor belah tipis, dongkrak bundar di depan, roda tangan di kiri. */
aset('mortir-otomatis-timur-99', { nama: 'Mortir otomatis 82 mm Asia Timur 1999', kelompok: RINGAN, acuan: 'W99 82 mm', tahun: 1999, ukuran: [2.48, 2.97, 1.39], halus: 26 }, K => {
  const c = cat('hijauTiongkok'), [A, B] = c, T = [.05, .92];
  duaRoda(K, { c, T, dongak: 22, naik: [60, 23], arah: 30, as: [.0, .37, 1.2], py: 0, alas: [.2, .5, .58], bodi: [.42, .6, .12], laras: { kal: .082, depan: 1.05, belakang: .5, rb: .075, rm: .054, tebal: .5, rem: null, sungsang: null, poros: .46, buaian: { w: .2, h: .14, z: -.13, dari: -.6, sampai: .5 } },
    pp: { garis: [[-.24, .58], [-.18, .8], [-.05, 1.0], [.12, 1.0], [.2, .8], [.28, .58]], jarak: .19, t: .03, rb: .06, lubang: [[.03, .75, .05]] }, ek: { x: .22, y: .28, z: .4, p: 1.75, sudut: 24, h0: .14, h1: .1, w: .1, zu: .1, rusuk: 2, gagang: 1, sekop: { w: .34, h: .28, miring: 22 } }, roda: (K, s, d) => rodaKaret(K, 'f' + d, s, s * .72, 0, .36, .16, { cat: A, kembang: 14 }), engkolan: [[-1, .24, -.08], [-1, .1, -.24]], re: .1, bidikan: [-1, -.02, .16] });
  // rumah mekanik + sirip pendingin + klip empat granat: part laras yang sama
  const L = new Sub(); L.add('rumah', `${kotak(.22, .62, .22, 0, .3, .0, .02)} | add(${kotak(.17, .3, .1, 0, .22, .13, .02)}) | add(${silinder(.05, .2, 0, .7, 0, 'y', 16)})`, B); L.ulang('sirip', bubutY([[.05, -.012], [.098, -.01], [.098, .01], [.05, .012], [.05, -.012]], 0, 0, 0, 24), deret(.14, .62, 9).map(d => [0, -d, 0]), A); L.add('klip', `${kotak(.36, .05, .1, .3, .12, -.0, .01)} | add(${kotak(.36, .05, .1, .3, .46, -.0, .01)}) | add(${kotak(.38, .4, .02, .3, .29, -.055, .005)})`, B); L.ulang('klip_granat', bubutY([[0, -.32], [.014, -.32], [.016, -.08], [.036, .02], [.041, .1], [.036, .18], [.012, .24], [0, .25]], 0, 0, 0, 14), [.16, .26, .36, .46].map(x => [x, .26, .0]), CAT('#5f6b45')); K.tempel(L, 'r_laras_', [0, ...T], [-22, 0, 0]);
  K.add('dongkrak_depan', `${bubut([[0, 0], [.19, 0], [.2, .02], [.06, .06], [.035, .1], [.035, .42], [0, .42]], 24)} | move(0,-.34,0)`, B); K.add('dongkrak_lengan', kotak(.12, .3, .08, 0, -.24, .4, .015), A); K.add('r_awak_alas', kotak(.62, .42, .02, 1.05, 1.1, .011, .004), GAGANG); granatMortir(K, 'r_awak_granat', [[.86, 1.02, .02], [1.0, 1.18, .02], [1.14, 1.02, .02], [1.26, 1.18, .02]], .041, .4, CAT('#5f6b45')); K.berdiri(-.72, .95, 0, .3, 'juru bidik'); K.berdiri(.85, .55, 0, -1.0, 'pengisi');
});
/* ---------- Type 65 ---------- dua meriam 37 mm L/63 di satu buaian, laras 2,36 m, bobot 2,7 ton. Ciri: dua laras sejajar berjarak rapat dengan corong kerucut di moncong dan pegas di pangkal, klip lima peluru tegak di atas tiap meriam, kereta empat roda berkaki silang, dua kursi dengan bidikan cincin, perisai kecil. */
aset('meriam-antiudara-kembar-65', { nama: 'Meriam antiudara kembar 37 mm Asia Timur', kelompok: UDARA, acuan: 'Type 65 37 mm kembar', tahun: 1965, ukuran: [3.51, 5.11, 2.51], halus: 26 }, K => {
  const c = cat('hijauTiongkok'), [A, B] = c, T = [.12, 1.32]; keretaSilang(K, c, { dp: 1.9, bl: 1.9, z: .64, w: .34, h: .2, samping: 1.4, r: .5, roda: { R: .4, w: .2, x: .8 } }); K.part('menara', [0, 0, .64], 'y', -3.14, 3.14);
  K.add('r_menara_piring', `${bubut([[0, .645], [.58, .645], [.58, .71], [0, .71]], 36)} | add(${kotak(1.7, .8, .05, 0, .72, .68, .01)})`, B); pipi(K, 'r_menara_', [[-.34, .71], [-.26, 1.0], [-.02, 1.44], [.26, 1.44], [.4, 1.1], [.5, .71]], .3, .045, T, { bahan: A, bahan2: B, lubang: [[.06, 1.0, .1]] });
  const L = new Sub(); L.add('poros', silinder(.06, .8, 0, 0, 0, 'x', 18), BAJA); L.add('buaian', `${kotak(.5, 1.3, .14, 0, -.1, -.13, .02)} | add(${kotak(.5, .1, .24, 0, -.72, -.04, .02)})`, A);
  DUA.forEach(([s, d]) => { const x = s * .14; L.add('mekanik' + d, `${kotak(.19, .95, .24, x, .32, .02, .02)} | add(${silinder(.06, .22, x, .88, .02, 'y', 16)})`, B); L.add('pegas' + d, bubutY([[0, .2], [.075, .2], [.075, .3], [.06, .32], [.06, .75], [.075, .78], [.075, .84], [0, .84]], x, 0, .03, 20), A); L.add('laras' + d, bubutY([[0, .8], [.045, .8], [.04, 1.2], [.031, 2.05], [.034, 2.08], [.066, 2.36], [.06, 2.36], [.0185, 2.12], [0, 2.12]], x, 0, .03, 20), SENJATA); L.add('corong_isi' + d, `${kotak(.15, .34, .16, x, .3, .2, .01)} | cut(${kotak(.11, .3, .2, x, .3, .24)})`, B); L.ulang('klip' + d, `${silinder(.0185, .3, 0, .02, 0, 'y', 10)}`, deret(0, 4, 5).map(i => [x, .3, .2 + i * .045]), KUNINGAN); L.add('klip_rel' + d, kotak(.05, .02, .24, x, .47, .3, .004), SENJATA); });
  pasangLaras(K, L, [0, ...T], 28, [55, 30]);
  DUA.forEach(([s, d]) => { kursiTembak(K, 'r_menara_kursi' + d, s * .72, .62, 1.04, [s * .36, .5, .74], { sandar: .28 }); engkol(K, 'r_menara_roda' + d, s * .5, .12, 1.28, .14, s, .18); K.duduk(s * .72, .64, 1.065, 0, s < 0 ? 'juru arah' : 'juru dongak'); K.add('r_menara_pijak' + d, `${kotak(.28, .22, .025, s * .72, .02, .77, .006)} | add(${batang([s * .32, .3, .7], [s * .72, .02, .76], .018)})`, B); const p = [[.36, 0], [.94, .06], [1.0, .2], [1.0, .56], [.8, .72], [.36, .72]].map(([x, z]) => [s * x, z]), S2 = new Sub(); S2.add('perisai' + d, `${prismaY(s > 0 ? p : p.reverse(), -.008, .008)} | cut(${kotak(.18, .3, .12, s * .72, 0, .48)})`, A); K.tempel(S2, 'r_menara_', [0, -.42, .94], [-16, 0, s * 8]); K.add('r_menara_siku' + d, pipa([[s * .32, -.1, 1.04], [s * .58, -.42, 1.14]], .02), B); cincinBidik(K, 'r_menara_cincin' + d, s * .7, -.22, 1.76, .1); K.add('r_menara_cincin_kaki' + d, batang([s * .33, .0, 1.42], [s * .7, -.22, 1.62], .014), SENJATA); });
  K.berdiri(-1.05, 1.3, 0, .9, 'pengisi'); K.berdiri(1.05, 1.3, 0, -.9, 'pengisi'); perbekalan(K, 1.7, 1.7, -25, { r: .0185, h: .38, n: 6, berdiri: 0, selongsong: .25 });
});

for (const k in D2) { ASET[k] = A2[k]; DATA[k] = D2[k]; }
if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-artileri-3.mjs', ASET);
