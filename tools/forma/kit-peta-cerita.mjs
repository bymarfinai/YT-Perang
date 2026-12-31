#!/usr/bin/env node
// Peta kertas untuk episode 042, 043, 045, 047, 048, 056, 058, 060, 061, 063–070, 072–077. Pakai: node tools/forma/kit-peta-cerita.mjs [kunci…]
// Garis pantai asli dari Natural Earth 1:10 juta (domain publik), sudah dipotong di gambar/peta-cerita.json (banten: GSHHG resolusi penuh, LGPL; 061: GSHHG juga; mulai 063 lewat gambar/potong-peta.py, boleh berisi danau, sungai, dan gunung). Tanpa batas negara, nama, atau lambang.
// Lembar 0,9 × 0,62 m di atas papan. Bagian bergerak: r_rute1…n (ruas garis, munculkan satu per satu), r_pin (paku penanda), r_kita / r_lawan / r_utama (kapal penanda), r_<nama> dari pesawat().
import fs from 'node:fs';
import { pabrikCerita, tulisCerita, gab, acak, gunung, kotak, silinder, bola, pipa, deret, CAT, M, hex, HITAM, KROM, f } from './alat-cerita.mjs';
import { bubut } from './kit-alut-laut.mjs';
export const DATA = {}, ASET = {};
const buat = pabrikCerita(ASET, DATA), D = JSON.parse(fs.readFileSync(new URL('./gambar/peta-cerita.json', import.meta.url)));
const W = .84, H = .56, z = .02, KERTAS = M('paper', hex('#dfe3d6'), .95), TEPI = M('paper', hex('#e9e1c9'), .95), DARAT = M('paper', hex('#c9b27c'), .95), PANTAI = CAT('#4c4433', .9), TIPIS = CAT('#a9b3a8', .95), MERAH = CAT('#b2362a', .6), SUNGAI = CAT('#4d7f9c', .85), DANAU = CAT('#86abba', .9), BUKIT = CAT('#6d5531', .9), BIRU = CAT('#2f4f74', .6), KAYU = M('wood', hex('#6e472a'), .7), HIJAU = CAT('#2f6b45', .7), KAYU_MUDA = M('wood', hex('#c29a62'), .6);
/** penanda pesawat kayu bersayap sayung (hidung +y), panjang p; gemuk = pesawat angkut atau tanker */
const pesawatKayu = (p, gemuk) => { const b = p * (gemuk ? .062 : .055), L = gemuk ? [[0, .5], [.055, .42], [.062, .16], [.47, -.13], [.47, -.21], [.062, -.06], [.05, -.33], [.19, -.44], [.19, -.5], [0, -.46]] : [[0, .5], [.05, .3], [.075, .1], [.34, -.2], [.34, -.29], [.085, -.24], [.075, -.33], [.2, -.45], [.2, -.5], [0, -.46]];
  return gab([`extrude2d([${[...L, ...L.slice(1, -1).reverse().map(([a, c]) => [-a, c])].map(([a, c]) => `(${f(a * p)},${f(c * p)})`).join(',')}], z0=0, z1=${f(p * .055)})`, kotak(b * 1.5, p * .74, p * .07, 0, -.04 * p, p * .085, p * .012), kotak(p * .018, p * .16, p * .15, 0, -.4 * p, p * .14, p * .005)]); };
/** penanda kapal kayu (haluan −y), panjang p */
const kapalKayu = (p, besar) => { const l = p * .16; return gab([`extrude2d([${[[0, -.5], [l / p, -.24], [l / p, .4], [l / p * .7, .5], [-l / p * .7, .5], [-l / p, .4], [-l / p, -.24]].map(([a, b]) => `(${f(a * p)},${f(b * p)})`).join(',')}], z0=0, z1=${f(p * .1)})`, kotak(l * 1.1, p * .3, p * .1, 0, -.02 * p, p * .145, p * .01), ...(besar ? [kotak(l * .7, p * .12, p * .16, 0, -.08 * p, p * .26, p * .01), silinder(p * .03, p * .12, 0, .08 * p, p * .24, 'z', 12), kotak(l * .8, p * .1, p * .05, 0, -.28 * p, p * .12), kotak(l * .8, p * .1, p * .05, 0, .3 * p, p * .12)] : [silinder(p * .035, p * .12, 0, .05 * p, p * .24, 'z', 10)])]); };
const peta = (kunci, data, id, isi) => buat(kunci, { kelompok: data.eps, halus: 24, buka: [], acuan: 'Garis pantai Natural Earth 1:10 juta (domain publik)', tahun: 1943, lukis: { px: 2048, lepas: 1, bagian: D[id].kisi && { sungai: { pola: 'polos' }, ...(D[id].danau && { danau: { pola: 'polos' }, r_waduk: { pola: 'polos' } }), bukit0: { pola: 'polos' }, bukit1: { pola: 'polos' }, bukit2: { pola: 'polos' } } }, ...data }, K => {
  const { kotak: [x0, y0, x1, y1], darat, danau = [], sungai = [], gunung: bukit = [], kisi: garisLaut } = D[id], T = (lon, lat) => [((lon - x0) / (x1 - x0) - .5) * W, ((lat - y0) / (y1 - y0) - .5) * H];
  K.add('papan', kotak(.98, .7, .018, 0, 0, .009, .004), KAYU); K.add('lembar', kotak(.91, .63, .0012, 0, 0, z - .0014, .0003), TEPI); K.add('laut', kotak(W, H, .0012, 0, 0, z - .0004, 0), KERTAS);
  // tiap daratan: kepingan tipis + garis pantai
  darat.forEach((p, i) => { K.add('darat', `extrude2d([${p.map(q => `(${q[0]},${q[1]})`).join(',')}], z0=${f(z)}, z1=${f(z + .0009)})`, DARAT); });
  const tepi = p => Math.abs(p[0]) > W / 2 - .0012 || Math.abs(p[1]) > H / 2 - .0012, R = []; darat.forEach(p => { let r = []; [...p, p[0]].forEach((q, i, A) => { if (i && tepi(q) && tepi(A[i - 1])) { if (r.length > 1) R.push(r); r = []; } if (!r.length || Math.hypot(q[0] - r.at(-1)[0], q[1] - r.at(-1)[1]) > .0012) r.push(q); }); if (r.length > 1) R.push(r); });
  R.forEach(r => r.slice(1).forEach((q, i) => { const p = r[i], l = Math.hypot(q[0] - p[0], q[1] - p[1]); K.garisPantai = K.garisPantai || []; K.garisPantai.push([l, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2, Math.atan2(q[1] - p[1], q[0] - p[0]) * 57.29578]); }));
  // ringkas: n = ruas pantai disatukan jadi n bagian (ruas yang berjauhan sekelompok), untuk peta berpantai sangat panjang; tanpa ini penanaman tekstur bisa belasan menit
  if (data.ringkas) { const G = K.garisPantai || []; for (let i = 0; i < data.ringkas; i++) { const L = G.filter((_, j) => j % data.ringkas === i); if (L.length) K.add('pesisir_' + i, gab(L.map(g => kotak(+g[0] + .0009, .0011, .0006, g[1], g[2], z + .0011, 0, [0, 0, g[3]]))), PANTAI); } delete K.garisPantai; }
  { const G = K.garisPantai || [], kel = new Map(); G.forEach(g => { const l = Math.max(.0015, Math.round(g[0] / .0015) * .0015).toFixed(4); (kel.get(l) || kel.set(l, []).get(l)).push(g); }); for (const [l, L] of kel) K.ulang('pesisir' + Math.round(+l * 1e4) + 'g', kotak(+l + .0009, .0011, .0006, 0, 0, 0), L.map(g => [g[1], g[2], z + .0011]), PANTAI, L.map(g => [0, 0, g[3]])); delete K.garisPantai; }
  // isi daratan (peta pedalaman): danau, sungai, tanda gunung
  if (danau.length) K.add('danau', gab(danau.map(p => `extrude2d([${p.map(q => `(${q[0]},${q[1]})`).join(',')}], z0=${f(z + .0004)}, z1=${f(z + .0013)})`)), DANAU);
  if (sungai.length) K.add('sungai', gab(sungai.map(p => `extrude2d([${p.map(q => `(${q[0]},${q[1]})`).join(',')}], z0=${f(z + .0007)}, z1=${f(z + .0014)})`)), SUNGAI);
  [.65, .8, 1].forEach((b, i) => { const L = bukit.filter(q => q[2] <= b && q[2] > (i ? [.65, .8][i - 1] : 0)), t = .011 * b; if (L.length) K.ulang('bukit' + i, gab([`extrude2d([(${f(-t)},${f(-t * .5)}),(0,${f(t * .8)}),(${f(t)},${f(-t * .5)}),(${f(t * .8)},${f(-t * .5)}),(0,${f(t * .5)}),(${f(-t * .8)},${f(-t * .5)})], z0=0, z1=.0006)`, `extrude2d([(${f(t * .1)},${f(t * .32)}),(${f(t * .62)},${f(-t * .5)}),(${f(t * .22)},${f(-t * .5)})], z0=0, z1=.0006)`]), L.map(q => [q[0], q[1], z + .0008]), BUKIT); });
  const st = [.1, .25, .5, 1, 2, 5, 10, 20].find(s => (x1 - x0) / s < 9), kisi = (a, b) => K.add('kisi', kotak(a ? .0007 : W, a ? H : .0007, .0003, a ? b : 0, a ? 0 : b, z + .0003), TIPIS);
  if (garisLaut) garisLaut.forEach(([x, y, l, tegak]) => K.add('kisi', kotak(tegak ? .0007 : l, tegak ? l : .0007, .0003, x, y, z + .0003), TIPIS)); else {
  for (let v = Math.ceil(x0 / st) * st; v < x1; v += st) kisi(1, T(v, y0)[0]); for (let v = Math.ceil(y0 / st) * st; v < y1; v += st) kisi(0, T(x0, v)[1]); }
  K.add('bingkai', gab([[0, H / 2, W, .0016], [0, -H / 2, W, .0016], [W / 2, 0, .0016, H], [-W / 2, 0, .0016, H]].map(([x, y, a, b]) => kotak(a + .0016, b + .0016, .0008, x, y, z + .0006))), PANTAI);
  const [mx, my] = data.mawar || [-.34, .2]; K.add('mawar', gab([.036, .031].map(r => `torus(${r},.0006,segs=48,rings=6) | move(${mx},${my},${z + .0008})`).concat(deret(0, 337.5, 16).map((a, i) => `extrude2d([(-.0022,0),(0,-.0022),(.0022,0),(0,${i % 4 ? i % 2 ? .014 : .021 : .03})], z0=0, z1=.0006) | rot(0,0,${a}) | move(${mx},${my},${z + .0006})`))), BIRU);
  K.ulang('paku_sudut', bubut([[0, 0], [.0055, 0], [.006, .0015], [.004, .004], [0, .0045]], 20), [[-.445, .305], [.445, .305], [-.445, -.305], [.445, -.305]].map(([x, y]) => [x, y, z - .001]), KROM);
  /** garis putus-putus per ruas: nama part, titik lon-lat, jumlah ruas */
  const rute = (nama, L, n, bahan = MERAH, w = .0036, panah = true) => { const P = L.map(q => T(...q)), J = P.slice(1).map((q, i) => Math.hypot(q[0] - P[i][0], q[1] - P[i][1])), tot = J.reduce((a, b) => a + b, 0), di = t => { let s = t * tot; for (let i = 0; i < J.length; i++) { if (s <= J[i] || i === J.length - 1) return [0, 1].map(k => P[i][k] + (P[i + 1][k] - P[i][k]) * Math.min(1, s / J[i])); s -= J[i]; } };
    deret(0, n - 1, n).forEach(i => { const a = di((i + .08) / n), b = di((i + .78) / n), g = Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.29578; K.add(`r_${nama}${i + 1}_garis`, kotak(Math.hypot(b[0] - a[0], b[1] - a[1]), w, .001, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z + .0022, 0, [0, 0, g]), bahan); if (panah && i === n - 1) K.add(`r_${nama}${i + 1}_panah`, `extrude2d([(0,${f(-w * 2.2)}),(${f(w * 4.4)},0),(0,${f(w * 2.2)})], z0=0, z1=.001) | rot(0,0,${f(g)}) | move(${f(b[0])},${f(b[1])},${f(z + .0017)})`, bahan); K.poros[nama + (i + 1)] = [a[0], z, -a[1]]; }); };
  const pin = (nama, lon, lat, bahan = MERAH) => { const [x, y] = T(lon, lat); K.add(`r_${nama}_jarum`, `cyl(.0009,.03,segs=10) | move(0,0,.015) | rot(8,-6,0) | move(${f(x)},${f(y)},${f(z)})`, KROM); K.add(`r_${nama}_kepala`, `${bola(.0062, .0062, .0062, 0, 0, .033, 22)} | rot(8,-6,0) | move(${f(x)},${f(y)},${f(z)})`, bahan); K.poros[nama] = [x, z, -y]; K.gerak[nama] = ['py', 0, .2]; };
  const kapal = (nama, L, p, bahan, besar) => { K.ulang(`r_${nama}_kapal${Math.round(p * 1000)}`, kapalKayu(p, besar), L.map(([lon, lat]) => [...T(lon, lat), z + .001]), bahan, L.map(q => [0, 0, q[2] || 0])); K.poros[nama] = K.poros[nama] || [0, z, 0]; };
  /** pesawat kayu: nama part, [bujur, lintang, arah (derajat, 0 = utara, berlawanan jarum jam)], panjang */
  const pesawat = (nama, [lon, lat, g], p, bahan, gemuk) => { const [x, y] = T(lon, lat); K.ulang(`r_${nama}_pesawat`, pesawatKayu(p, gemuk), [[x, y, z + .004]], bahan, [[0, 0, g]]); K.poros[nama] = [+x.toFixed(4), z, +(-y).toFixed(4)]; K.gerak[nama] = ['px', -.4, .4]; };
  /** satu kapal penanda dengan poros sendiri: [bujur, lintang, arah (0 = haluan ke selatan, berlawanan jarum jam)] */
  const satu = (nama, q, p, bahan, besar) => { const [x, y] = T(q[0], q[1]); kapal(nama, [q], p, bahan, !!besar); K.poros[nama] = [+x.toFixed(4), z, +(-y).toFixed(4)]; K.gerak[nama] = ['px', -.4, .4]; };
  /** n kancing kecil mengelilingi titik; jari-jari r dan besar b dalam meter lembar */
  K.lingkar = (nama, lon, lat, r, n, b, bahan, [a0, a1] = [0, 360]) => { const [x, y] = T(lon, lat); for (let i = 0; i < n; i++) { const a = (a0 + (i + .5) / n * (a1 - a0)) * Math.PI / 180, q = [x + Math.cos(a) * r, y + Math.sin(a) * r]; K.add(`r_${nama}${i + 1}`, gab([silinder(b, .0022, q[0], q[1], z + .0032, 'z', 22), silinder(b * .6, .0016, q[0], q[1], z + .005, 'z', 18)]), bahan); K.poros[nama + (i + 1)] = [+q[0].toFixed(4), z, +(-q[1]).toFixed(4)]; } };
  /** jembatan yang tertutup: palang silang; g = arah jalannya */
  K.palang = (lon, lat, g) => { const [x, y] = T(lon, lat); K.add('r_palang', gab([45, -45].map(d => kotak(.013, .003, .0014, x, y, z + .0034 + (d > 0 ? 0 : .0012), 0, [0, 0, g + d]))), MERAH); K.poros.palang = [+x.toFixed(4), z, +(-y).toFixed(4)]; };
  isi(K, { T, rute, pin, kapal, pesawat, satu });
});
peta('peta-bougainville-43', { nama: 'Peta garis foto di pesisir', eps: '042 Old 666', mawar: [.33, .17] }, 'bougainville', (K, { rute, pin }) => { rute('rute', [[154.42, -5.42], [154.72, -5.95], [155.05, -6.55]], 11); pin('pin', 154.67, -5.42); K.titik.kamera = [[.05, .55, .5, 0, 0, 0]]; });
peta('peta-samar-44', { nama: 'Peta laut Samar', eps: '043 Johnston', tahun: 1944, mawar: [.34, -.2] }, 'samar', (K, { kapal, rute, T }) => {
  // empat kapal tempur, delapan penjelajah, sebelas perusak lawan enam kapal induk kecil dan tujuh pengawal (letak diperjelas, bukan skala)
  kapal('lawan', deret(0, 3, 4).map(i => [125.9 + i * .72, 13.5 - i * .06, 8]), .062, MERAH, true); kapal('lawan', deret(0, 7, 8).map(i => [125.65 + (i % 4) * .72 + (i > 3 ? .3 : 0), i > 3 ? 12.05 : 12.72, 8]), .04, MERAH, true); kapal('lawan', deret(0, 10, 11).map(i => [i < 6 ? 128.75 + (i % 2) * .34 : 125.05 + (i % 2) * .28, 13.55 - Math.floor((i % 6) / 2) * .62, 8]), .025, MERAH, false);
  kapal('kita', deret(0, 5, 6).map(i => [127.0 + (i % 3) * .42, 10.75 - Math.floor(i / 3) * .42, 190]), .022, BIRU, false); kapal('kita', deret(0, 5, 6).map(i => [126.6 + [0, .2, 1.7, 1.95, .85, 1.3][i], [10.6, 10.15, 10.7, 10.2, 11.15, 9.95][i], 190]), .015, BIRU, false); kapal('utama', [[127.35, 11.42, 12]], .017, KAYU_MUDA, false); K.poros.utama = [T(127.35, 11.42)[0], z, -T(127.35, 11.42)[1]];
});
peta('peta-muara-loire-42', { nama: 'Peta muara sungai', eps: '045 St Nazaire', tahun: 1942, mawar: [-.12, -.2] }, 'loire', (K, { rute, pin }) => { rute('rute', [[-2.98, 47.02], [-2.62, 47.09], [-2.36, 47.17], [-2.215, 47.262]], 10); pin('pin', -2.2, 47.272); });
peta('peta-lituania-41', { nama: 'Peta serbuan ke timur laut', eps: '047 Raseiniai', tahun: 1941, mawar: [.33, -.18] }, 'lituania', (K, { rute, pin }) => { rute('rute', [[20.6, 54.5], [21.9, 55.05], [22.95, 55.33]], 7, HITAM, .005); rute('lanjut', [[23.3, 55.45], [24.6, 56.4], [26.6, 57.3]], 7, HITAM, .005); pin('pin', 23.12, 55.38); });
peta('peta-pasifik-41', { nama: 'Peta Samudra Pasifik', eps: '048 Wake', tahun: 1941, mawar: [.33, .19] }, 'pasifik', (K, { rute, pin, T }) => { rute('rute', [[167.7, 9.2], [167.1, 13.5], [166.7, 17.8]], 4); rute('bantuan', [[202, 21.4], [189, 20.8], [175, 20]], 8, BIRU); pin('pin', 166.62, 19.28); pin('pinhawaii', 202.1, 21.4, BIRU); const [x, y] = T(166.62, 19.28); K.add('pulau_kecil', silinder(.0016, .0009, x, y, z + .0005, 'z', 14), PANTAI); });
peta('peta-jawa-australia-42', { nama: 'Peta Jawa ke Australia', eps: '056 Kapal pulau', tahun: 1942, mawar: [-.33, -.19] }, 'jawa-australia', (K, { rute, pin }) => { rute('rute', [[112.9, -7.1], [114.3, -7.05], [115.7, -7.6], [115.8, -9.2], [114.9, -13], [113.2, -19], [112.6, -24.5], [114.3, -28.5]], 14); pin('pin', 112.73, -7.2); pin('pintiba', 114.62, -28.77, BIRU); });
peta('peta-arafura-62', { nama: 'Peta Laut Arafura', eps: '058 Laut Aru', tahun: 1962, mawar: [.33, -.18] }, 'arafura', (K, { rute, pin, kapal, T }) => {
  // letak kapal diperjelas, bukan skala; r_cepat1–3 = kapal cepat, r_perusak1–2, r_pulang1/2 = dua jejak menjauh, r_belok = satu jejak melengkung
  rute('rute', [[134.0, -6.6], [134.2, -5.5], [134.75, -4.95]], 7); [[134.85, -4.92, -28], [134.68, -5.07, -28], [134.52, -5.22, -28]].forEach((q, i) => { kapal('cepat' + (i + 1), [q], .02, MERAH, false); K.poros['cepat' + (i + 1)] = [T(q[0], q[1])[0], z, -T(q[0], q[1])[1]]; }); [[135.45, -4.62, 60], [135.75, -4.95, 60]].forEach((q, i) => { kapal('perusak' + (i + 1), [q], .036, BIRU, true); K.poros['perusak' + (i + 1)] = [T(q[0], q[1])[0], z, -T(q[0], q[1])[1]]; }); rute('pulang', [[134.4, -5.3], [134.0, -5.45], [133.3, -5.95]], 5, HITAM); rute('belok', [[134.95, -4.8], [135.15, -4.75], [135.3, -4.95], [135.2, -5.15]], 4, MERAH); void pin; });
peta('peta-teluk-banten-42', { nama: 'Peta Teluk Banten', eps: '060 Selat Sunda', tahun: 1942, mawar: [-.33, .19], acuan: 'Garis pantai GSHHG resolusi penuh (Wessel & Smith, LGPL)' }, 'banten', (K, { rute, kapal, T }) => {
  // dua kapal datang dari timur (r_kita1 depan = Perth, r_kita2 belakang = Houston); r_lawan = kapal angkut di dalam teluk, r_jaga = kapal perang di luar. Letak diperjelas, bukan skala
  const satu = (nama, q, p, bahan) => { kapal(nama, [q], p, bahan, true); const [x, y] = T(q[0], q[1]); K.poros[nama] = [+x.toFixed(4), z, +(-y).toFixed(4)]; K.gerak[nama] = ['px', -.4, .1]; };
  satu('kita1', [106.305, -5.873, -84], .042, BIRU); satu('kita2', [106.352, -5.882, -84], .042, BIRU);
  const R = acak(60), L = []; [[106.127, 106.19, -5.956, 5], [106.122, 106.205, -5.972, 6], [106.118, 106.215, -5.988, 6], [106.135, 106.205, -6.004, 5], [106.163, 106.182, -6.0135, 2]].forEach(([a, b, y, n], k) => deret(a, b, n).forEach((x, i) => L.push([x + (R() - .5) * .004 + (k % 2) * .003, y + (R() - .5) * .004, 150 + R() * 50])));
  // tanpa menimpa pulau kecil di teluk
  const pulau = [[106.146, -5.981], [106.144, -5.997], [106.152, -6.004], [106.19, -6.018]]; kapal('lawan', L.filter(([x, y]) => pulau.every(([a, b]) => Math.hypot(x - a, y - b) > .0065)), .0165, MERAH, false);
  kapal('jaga', [[106.13, -5.862, 80], [106.185, -5.842, 100], [106.215, -5.905, 60], [106.105, -5.835, 95], [106.24, -5.868, 120]], .026, MERAH, true);
  rute('rute', [[106.29, -5.874], [106.215, -5.882], [106.15, -5.905], [106.118, -5.925]], 8, BIRU, .003); K.titik.kamera = [[.05, .55, .5, 0, 0, 0], [.3, .2, .12, -.05, .02, .02]];
});
peta('peta-singapura-australia-43', { nama: 'Peta Singapura, Selat Lombok, Australia', eps: '061 Selat Lombok', tahun: 1943, ringkas: 40, mawar: [-.32, -.18], acuan: 'Garis pantai GSHHG resolusi penuh (Wessel & Smith, LGPL); rute perkiraan' }, 'lombok', (K, { rute, pin, kapal, T }) => {
  // r_rute1–14 = jalan pulang dari Singapura sampai Teluk Exmouth; r_perahu = kapal nelayan di Selat Lombok, r_jaga = kapal perang di sebelahnya. Letak diperjelas, bukan skala
  rute('rute', [[104.6, .6], [106.2, .1], [107.8, -.6], [108.8, -2.2], [109.4, -3.9], [111.5, -5.2], [114.6, -6.6], [115.75, -7.7], [115.8, -9.3], [115.3, -13], [114.5, -18], [114.25, -21.4]], 14, MERAH, .0034);
  kapal('perahu', [[115.8, -8.62, 0]], .019, BIRU, false); kapal('jaga', [[116.35, -9.6, 0]], .026, HITAM, true); [['perahu', 115.8, -8.62], ['jaga', 116.35, -9.6]].forEach(([n, a, b]) => { const [x, y] = T(a, b); K.poros[n] = [+x.toFixed(4), z, +(-y).toFixed(4)]; });
  pin('pinsingapura', 103.85, 1.32); pin('pinaustralia', 114.12, -22.1, BIRU); K.titik.kamera = [[.05, .55, .5, 0, 0, 0], [.12, .22, .2, .035, 0, -.04]];
});
peta('peta-hanoi-laos-67', { nama: 'Peta Hanoi ke Laos', eps: '063 Pardo', tahun: 1967, mawar: [.33, -.18], acuan: 'Garis pantai dan sungai Natural Earth 1:10 juta (domain publik); gunung dari Terrain Tiles (SRTM)' }, 'hanoi-laos', (K, { rute, pin, pesawat }) => {
  // r_pinhanoi biru = Hanoi, r_pin merah = sasaran di utaranya; r_jet1 depan (Aman), r_jet2 belakang (Pardo); r_tanker jauh di barat daya
  rute('rute', [[105.72, 21.44], [104.75, 20.85], [103.95, 20.35]], 9); pin('pin', 105.86, 21.56); pin('pinhanoi', 105.85, 21.03, BIRU);
  pesawat('jet1', [103.62, 20.42, 122], .036, BIRU); pesawat('jet2', [103.98, 20.06, 122], .036, BIRU); pesawat('tanker', [101.35, 18.35, 80], .062, KAYU, true);
  K.titik.kamera = [[.05, .55, .5, 0, 0, 0], [.1, .22, .3, -.02, .02, 0]];
});
// ---------- 064–077. Letak penanda diperjelas, bukan skala; yang perkiraan dicatat di qa/eps<NNN>/ ----------
peta('peta-kreta-42', { nama: 'Peta Kreta', eps: '064 Thrasher', tahun: 1942, mawar: [-.32, -.17], acuan: 'Garis pantai Natural Earth 1:10 juta (domain publik)' }, 'kreta', (K, { rute, pin, satu }) => {
  // r_selam = kapal selam di utara pulau; r_lawan1–3 = kapal pemasok dan dua pengawalnya; r_pin = Teluk Suda
  rute('rute', [[24.3, 36.45], [24.75, 36.2], [24.85, 35.87]], 6, BIRU, .003); satu('selam', [24.86, 35.77, 5], .034, BIRU); satu('lawan1', [24.45, 35.7, -80], .042, MERAH, 1); satu('lawan2', [24.36, 35.83, -80], .026, MERAH); satu('lawan3', [24.62, 35.6, -80], .026, MERAH);
  pin('pin', 24.08, 35.49); K.titik.kamera = [[.05, .55, .5, 0, 0, 0], [.1, .24, .22, 0, .02, -.05]];
});
peta('peta-laut-utara-44', { nama: 'Peta Laut Utara', eps: '065 Dua pesawat menempel', tahun: 1944, ringkas: 40, mawar: [-.09, .19], acuan: 'Garis pantai, sungai, dan danau Natural Earth 1:10 juta (domain publik)' }, 'laut-utara', (K, { rute, pin, pesawat }) => {
  // r_rute = dari Hamburg ke laut; r_atas, r_bawah = dua pengebom yang bertemu; r_putar = berbelok ke selatan ke darat; r_pulang = jalan pulang yang tidak jadi
  rute('rute', [[9.8, 53.62], [9.1, 54.15], [8.5, 54.42]], 5, BIRU); rute('putar', [[6.95, 54.3], [6.95, 54.0], [7.6, 53.72]], 4); rute('pulang', [[6.7, 54.6], [5, 54.1], [3, 53.3], [1.5, 52.55]], 9, HITAM, .0028);
  pesawat('atas', [7.95, 54.82, 82], .05, BIRU, true); pesawat('bawah', [7.62, 54.36, 70], .05, KAYU, true); pin('pin', 10, 53.55); pin('pinpangkalan', 1.17, 52.39, BIRU);
  K.titik.kamera = [[.05, .55, .5, 0, 0, 0], [.25, .24, .15, .17, .02, -.07]];
});
peta('peta-belgia-44', { nama: 'Peta Belgia', eps: '066 Lanzerath', tahun: 1944, mawar: [-.33, -.17], acuan: 'Garis pantai dan sungai Natural Earth 1:10 juta (domain publik); gunung dari Terrain Tiles (SRTM)' }, 'belgia', (K, { rute, pin }) => {
  // r_pin biru = punggung bukit Lanzerath; r_rute = panah besar dari timur; r_lanjut = tujuan panah itu: Liège lalu Antwerpen (r_pintujuan)
  rute('rute', [[7.85, 50.42], [7.3, 50.44], [6.72, 50.385]], 4, HITAM, .011); rute('lanjut', [[6.2, 50.37], [5.6, 50.6], [4.52, 51.14]], 9, HITAM, .0036); pin('pin', 6.337, 50.359, BIRU); pin('pintujuan', 4.4, 51.22);
  K.titik.kamera = [[.05, .55, .5, 0, 0, 0], [.2, .22, .22, .13, .02, .03]];
});
peta('peta-atlantik-43', { nama: 'Peta Samudra Atlantik', eps: '067 William D. Porter', tahun: 1943, ringkas: 40, mawar: [-.05, .19], acuan: 'Garis pantai Natural Earth 1:10 juta (domain publik)' }, 'atlantik', (K, { rute, pin, satu }) => {
  // r_utama = kapal tempur, r_kawal1–2 = perusak lain, r_perusak merah = Porter; r_torpedo = jejaknya; r_rute = menyeberang ke Afrika utara
  rute('rute', [[-54, 32.3], [-40, 32.6], [-22, 34.2], [-9, 35.9], [-5.7, 35.95], [-1.2, 36]], 13, BIRU, .003); rute('lewat', [[-75.4, 36.8], [-71, 35.2], [-67, 33.6]], 3, BIRU, .003, false);
  satu('utama', [-60.5, 32.3, 95], .056, BIRU, 1); satu('kawal1', [-57, 36.6, 95], .028, BIRU); satu('kawal2', [-68.5, 30.2, 95], .028, BIRU); satu('perusak', [-59, 24.6, 120], .03, MERAH); rute('torpedo', [[-59.6, 26.2], [-60.2, 30.6]], 4, MERAH, .0024);
  pin('pin', -76.3, 36.9, BIRU); pin('pintujuan', -.65, 35.7, BIRU); K.titik.kamera = [[.05, .55, .5, 0, 0, 0], [-.1, .22, .22, -.23, .02, .02]];
});
peta('peta-guadalcanal-rabaul-42', { nama: 'Peta Guadalcanal ke Rabaul', eps: '068 Sakai', tahun: 1942, ringkas: 40, mawar: [-.15, -.17], acuan: 'Garis pantai dan sungai Natural Earth 1:10 juta (domain publik); gunung dari Terrain Tiles (SRTM)' }, 'solomon', (K, { rute, pin, pesawat }) => {
  // r_pin = Guadalcanal, r_pinpulang = Rabaul; r_rute1–14 = jalan pulang lurus, 560 mil laut; r_jet = pesawatnya di awal rute
  rute('rute', [[158.75, -8.5], [152.45, -4.4]], 14, BIRU, .0034); pesawat('tempur', [159.2, -8.82, 56], .034, KAYU); pin('pin', 160.04, -9.43); pin('pinpulang', 152.17, -4.2, BIRU);
  K.titik.kamera = [[.05, .55, .5, 0, 0, 0], [.34, .2, .3, .1, .02, .02]];
});
peta('peta-katanga-61', { nama: 'Peta Kongo selatan', eps: '069 Jadotville', tahun: 1961, mawar: [-.33, -.17], acuan: 'Garis pantai, sungai, dan danau Natural Earth 1:10 juta (domain publik); gunung dari Terrain Tiles (SRTM)' }, 'katanga', (K, { rute, pin }) => {
  // r_pin = Jadotville (kompi yang terkepung), r_pinpangkalan = Elisabethville; r_bantuan = bantuan yang berhenti di jembatan Lufira (r_palang); r_kepung1–10 = lingkaran pengepung
  pin('pin', 26.73, -10.98, BIRU); pin('pinpangkalan', 27.48, -11.66, BIRU); rute('bantuan', [[27.43, -11.6], [27.05, -11.27]], 4, BIRU, .0042);
  K.lingkar('kepung', 26.73, -10.98, .017, 8, .004, MERAH); K.palang(26.89, -11.13, 138); K.titik.kamera = [[.05, .55, .5, 0, 0, 0], [0, .2, .26, -.01, .02, .05]];
});
peta('peta-sumatra-33', { nama: 'Peta Sumatra', eps: '070 Kapal Tujuh Provinsi', tahun: 1933, ringkas: 40, mawar: [-.33, -.17], acuan: 'Garis pantai, sungai, dan danau Natural Earth 1:10 juta (domain publik); gunung dari Terrain Tiles (SRTM)' }, 'sumatra', (K, { rute, pin, satu, pesawat }) => {
  // r_rute1–13 = dari ujung utara menyusuri pantai barat; r_kapal di selatan; r_pin = tempat dibom, dekat Selat Sunda; r_terbang1–3 = pesawat
  rute('rute', [[94.95, 5.4], [94.9, 4.2], [95.3, 2], [96.9, -.2], [98.1, -2], [99.5, -3.8], [100.9, -5.2]], 13, BIRU, .0034); satu('kapal', [101.9, -5.8, 55], .046, BIRU, 1);
  pin('pinawal', 95.32, 5.55, BIRU); pin('pin', 103.6, -6.3); [[104.1, -5.2, 120], [104.9, -5.6, 120], [104.6, -4.6, 120]].forEach((q, i) => pesawat('terbang' + (i + 1), q, .024, KAYU));
  K.titik.kamera = [[.05, .55, .5, 0, 0, 0], [.1, .22, .42, .05, .02, .2]];
});
peta('peta-korea-50', { nama: 'Peta Korea', eps: '072 Hudner dan Brown', tahun: 1950, ringkas: 40, mawar: [.33, .17], acuan: 'Garis pantai, sungai, dan danau Natural Earth 1:10 juta (domain publik); gunung dari Terrain Tiles (SRTM)' }, 'korea', (K, { rute, pin, satu, pesawat }) => {
  // r_kapal = kapal induk di lepas pantai timur; r_tempur1–2 berdampingan ke waduk beku; r_pin = tempat jatuh, di barat waduk (Yudam-ni); r_waduk = waduk Chosin, bentuk asli dibesarkan 4 kali supaya kelihatan
  { const p = D.korea.danau[0], [cx, cy] = [0, 1].map(k => p.reduce((a, q) => a + q[k], 0) / p.length), q = p.map(([x, y]) => [cx + .0055 + (x - cx) * 4, cy + (y - cy) * 4]); K.add('r_waduk_tepi', gab(q.map((a, i) => { const b = q[(i + 1) % q.length]; return kotak(Math.hypot(b[0] - a[0], b[1] - a[1]) + .0007, .0009, .0006, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z + .0016, 0, [0, 0, Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.29578]); })), PANTAI); K.add('r_waduk', `extrude2d([${q.map(a => `(${f(a[0])},${f(a[1])})`).join(',')}], z0=${f(z + .0005)}, z1=${f(z + .0016)})`, DANAU); K.poros.waduk = [+cx.toFixed(4), z, +(-cy).toFixed(4)]; }
  satu('kapal', [130, 39.35, 200], .05, BIRU, 1); rute('rute', [[129.7, 39.6], [129.0, 39.95]], 4, BIRU); pesawat('tempur1', [128.2, 40.03, 62], .028, KAYU); pesawat('tempur2', [128.45, 40.56, 62], .028, KAYU); pin('pin', 126.92, 40.55);
  K.titik.kamera = [[.05, .55, .5, 0, 0, 0], [.14, .2, .1, .02, .02, -.12]];
});
peta('peta-garis-batas-72', { nama: 'Peta garis batas Vietnam', eps: '073 Bat 21', tahun: 1972, mawar: [.32, .17], acuan: 'Garis pantai Natural Earth 1:10 juta (domain publik); sungai dan gunung dari Terrain Tiles (SRTM)' }, 'garis-batas', (K, { rute, pin, T }) => {
  // r_batas1–16 = garis batas 1954–1976 (menyusuri Sungai Ben Hai, lalu lurus ke barat); r_pin = tempat bersembunyi, 2 km di utara jembatan Cam Lo; r_kepung1–9 dan r_kepung_timur1_1–3_1 = pasukan di sekelilingnya.
  // r_golf1–9 = lubang golf bayangan dari persembunyian ke sungai. Jarak dan arahnya bukan skala, supaya terbaca: aslinya hanya beberapa kilometer
  rute('batas', [[106.52, 16.935], [106.659, 16.935], [106.703, 16.908], [106.813, 16.9], [106.867, 16.917], [106.917, 16.929], [106.963, 16.961], [107.012, 16.986], [107.058, 17.016], [107.112, 17.027]], 16, MERAH, .005, false); pin('pin', 106.99, 16.832, BIRU); K.lingkar('kepung', 106.99, 16.832, .048, 9, .0056, MERAH, [140, 345]); [[106.999, 16.958], [107.053, 16.975], [107.12, 16.945]].forEach(([a, b], i) => K.lingkar('kepung_timur' + (i + 1) + '_', a, b, 0, 1, .0056, MERAH));
  const [px, py] = T(106.99, 16.832), P = [[.007, .01], [-.013, .032], [.004, .056], [.033, .067], [.061, .058], [.046, .037], [.018, .03], [.04, .01], [.062, .024], [.083, .013]].map(([a, b]) => [px + a, py + b]);
  P.slice(1).forEach((q, i) => { const p = P[i], g = Math.atan2(q[1] - p[1], q[0] - p[0]), l = Math.hypot(q[0] - p[0], q[1] - p[1]) - .005, x = (p[0] + q[0]) / 2, y = (p[1] + q[1]) / 2, G = g * 57.29578, W2 = .0058;
    // lapangan: garis lonjong; tempat pukul: kotak kecil; lubang: titik hitam dalam lingkaran
    const lonjong = deret(0, 27, 28).map(k => { const t = k / 28 * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t); return [Math.sign(c) * Math.abs(c) ** .7 * l / 2, Math.sign(s) * Math.abs(s) ** .8 * W2 * (1 + .25 * Math.sin(i * 2 + c * 2))]; });
    K.add(`r_golf${i + 1}_garis`, gab(lonjong.map((a, k) => { const b = lonjong[(k + 1) % 28]; return kotak(Math.hypot(b[0] - a[0], b[1] - a[1]) + .0008, .0011, .0008, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z + .0024, 0, [0, 0, Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.29578]); })) + ` | rot(0,0,${f(G)}) | move(${f(x)},${f(y)},0)`, HIJAU);
    const e = l / 2 - .006; K.add(`r_golf${i + 1}_lubang`, silinder(.0021, .001, x + Math.cos(g) * e, y + Math.sin(g) * e, z + .0026, 'z', 18), HITAM); K.add(`r_golf${i + 1}_awal`, kotak(.003, .003, .001, x - Math.cos(g) * e, y - Math.sin(g) * e, z + .0026, 0, [0, 0, G]), HIJAU); K.poros['golf' + (i + 1)] = [+x.toFixed(4), z, +(-y).toFixed(4)]; });
  K.titik.kamera = [[.05, .55, .5, 0, 0, 0], [.02, .2, .24, .02, .02, .06]];
});
peta('peta-teluk-persia-88', { nama: 'Peta Teluk Persia', eps: '074 Samuel B. Roberts', tahun: 1988, ringkas: 40, mawar: [-.32, -.17], acuan: 'Garis pantai, sungai, dan danau Natural Earth 1:10 juta (domain publik); gunung dari Terrain Tiles (SRTM)' }, 'teluk-persia', (K, { rute, pin, satu, T }) => {
  // r_kapal = fregat di tengah teluk, sekitar 55 mil di timur laut Qatar; r_ranjau1–9; r_rute = jalan masuk (mundurnya lewat jalan yang sama); r_pin = Dubai
  satu('kapal', [52.45, 26.5, -60], .046, BIRU, 1); rute('rute', [[55.9, 26.35], [54.8, 25.95], [53.35, 26.2]], 6, BIRU);
  [[51.75, 26.95], [51.95, 26.62], [52.1, 27], [52.2, 26.15], [52.75, 26.1], [52.95, 26.75], [51.55, 26.6], [52.55, 27.05], [51.9, 26.3]].forEach(([a, b], i) => { const [x, y] = T(a, b); K.add(`r_ranjau${i + 1}`, gab([bola(.0052, .0052, .0052, x, y, z + .005, 22), ...deret(0, 300, 6).map(d => silinder(.0008, .0125, x, y, z + .0055, 'x', 8) + ` | move(${f(-x)},${f(-y)},0) | rot(0,0,${d}) | move(${f(x)},${f(y)},0)`)]), HITAM); K.poros['ranjau' + (i + 1)] = [+x.toFixed(4), z, +(-y).toFixed(4)]; });
  pin('pin', 55.29, 25.24, BIRU); K.titik.kamera = [[.05, .55, .5, 0, 0, 0], [.08, .2, .2, -.01, .02, .02]];
});
peta('peta-baghdad-03', { nama: 'Peta Baghdad', eps: '075 Pesawat kargo', tahun: 2003, mawar: [.33, .17], acuan: 'Garis pantai, sungai, dan danau Natural Earth 1:10 juta (domain publik)' }, 'baghdad', (K, { rute, pin, pesawat, T }) => {
  // r_landas = landasan bandara di barat kota; r_putar1–12 = lingkaran terbang yang kembali ke landasan (dibesarkan); r_kargo = pesawatnya; r_kota = petak kota di kedua tepi Sungai Tigris; r_pin = Baghdad
  const [lx, ly] = T(44.23, 33.262), R = acak(75), kota = []; K.add('r_landas', gab([-.0035, .0035].map(d => kotak(.03, .0028, .001, 0, d, 0, 0))) + ` | rot(0,0,-58) | move(${f(lx)},${f(ly)},${f(z + .0016)})`, HITAM); K.poros.landas = [lx, z, -ly];
  for (let i = -6; i <= 6; i++) for (let j = -5; j <= 5; j++) { const b = 44.4 + i * .021, l = 33.335 + j * .021, r = Math.hypot(i / 6.2, j / 5.2); if (r < 1 && R() > r * r * .55) { const [x, y] = T(b, l); if (Math.hypot(x - lx, y - ly) > .02) kota.push(kotak(.0042 + R() * .0009, .0036 + R() * .0009, .0008, x, y, z + .0013)); } }
  K.add('r_kota', gab(kota), BUKIT);
  rute('putar', [[44.2, 33.31], [44.12, 33.47], [43.98, 33.62], [43.76, 33.67], [43.57, 33.57], [43.52, 33.4], [43.62, 33.2], [43.84, 33.07], [44.08, 33.03], [44.27, 33.1], [44.27, 33.19]], 14); pesawat('kargo', [43.98, 33.62, 62], .038, KAYU, true); pin('pin', 44.4, 33.335, BIRU);
  K.titik.kamera = [[.05, .55, .5, 0, 0, 0], [.02, .2, .24, -.04, .02, -.01]];
});
peta('peta-nuristan-09', { nama: 'Peta Afganistan timur', eps: '076 Pos Keating', tahun: 2009, mawar: [-.33, -.17], acuan: 'Pantai tidak ada; sungai dan gunung dari Terrain Tiles (SRTM)' }, 'nuristan', (K, { rute, pin }) => {
  // r_pin = pos di dasar lembah; r_pinheli = Jalalabad, asal helikopter; r_pinkota = Kabul; r_kepung1–12 = lawan di lereng sekelilingnya
  pin('pin', 71.329, 35.423, BIRU); pin('pinheli', 70.5, 34.4, KAYU); pin('pinkota', 69.18, 34.53, KAYU); rute('heli', [[70.53, 34.46], [71.22, 35.28]], 9, BIRU, .0034); K.lingkar('kepung', 71.329, 35.423, .027, 12, .0046, MERAH);
  K.titik.kamera = [[.05, .55, .5, 0, 0, 0], [.14, .2, .1, .1, .02, -.12]];
});
peta('peta-bosnia-95', { nama: 'Peta Bosnia', eps: '077 O’Grady', tahun: 1995, ringkas: 40, mawar: [-.17, -.115], acuan: 'Garis pantai, sungai, dan danau Natural Earth 1:10 juta (domain publik); gunung dari Terrain Tiles (SRTM)' }, 'bosnia', (K, { rute, pin, satu, pesawat }) => {
  // r_pin = tempat jatuh, di barat laut Bosnia; r_pinpangkalan = Aviano; r_rute = terbang dari sana; r_kapal = kapal pembawa helikopter; r_jemput = marinir datang; r_kepung1–8 = pencari
  pin('pin', 16.7, 44.5); pin('pinpangkalan', 12.6, 46.03, BIRU); rute('rute', [[12.75, 45.95], [14.6, 45.35], [16.05, 44.85]], 8, BIRU); pesawat('jet', [16.28, 44.74, -122], .03, KAYU);
  satu('kapal', [15.2, 43.05, 215], .044, BIRU, 1); rute('jemput', [[15.5, 43.35], [16.5, 44.28]], 6); K.lingkar('kepung', 16.7, 44.5, .022, 8, .0044, HITAM); K.titik.kamera = [[.05, .55, .5, 0, 0, 0], [.1, .2, .2, .06, .02, 0]];
});
if (import.meta.url === `file://${process.argv[1]}`) tulisCerita('kit-peta-cerita.mjs', ASET);
