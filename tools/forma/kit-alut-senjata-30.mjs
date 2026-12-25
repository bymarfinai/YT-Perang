// Kit alutsista: senjata infanteri gelombang 2, bagian 30 = alat pistol melengkung + pistol otomatis lama (ALUTSISTA.md §6, "Pistol/PM").
// Properti visual untuk animasi: hanya bentuk luar dan bagian luar yang bergerak. Tanpa merek, tulisan, atau lambang.
// Aturan titik pegang dan arti part ada di kepala kit-alut-senjata.mjs. Milimeter: d = maju dari gagang, z = atas, x = kanan.
//
// Beda dengan pistol gelombang 1: peluncur (slide) dibuat dari irisan melintang yang bisa berubah sepanjang laras (kubah, miring, bertingkat),
// dan gagang dari irisan lonjong sepanjang porosnya, jadi punggung, perut jari, dan alasnya melengkung sendiri-sendiri untuk tiap tipe.
// Pakai: node tools/forma/kit-alut-senjata-30.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci> → node tools/forma/ringkas-glb.mjs <kunci…>
import { CAT, HITAM, KARET, M, hex, tulis } from './alat-perang.mjs';
import { pabrik, kecil, lubangSelubung, BIRU, GELAP, PARKER, BAJA, POLIMER, WALNUT, MERAHKAYU, BAKELIT } from './kit-alut-senjata.mjs';
const f = n => +(+n).toFixed(5), mm = v => f(v / 1e3), RAD = Math.PI / 180;
export const PISTOL = 'Pistol', NIKEL = CAT('#b4b7b6', .34, .55), EBONIT = CAT('#2f2b29', .5, .05), KAYUMERAH = MERAHKAYU, HITAMDOP = CAT('#3c3e42', .7, .08);

/* =====================================================================================================
   1. ALAT PISTOL
   ===================================================================================================== */
/** Peluncur / badan memanjang searah laras. st = [[d, a, zb, zt, r, k?], …]: a = setengah lebar, zb–zt = bawah–atas, r = tinggi lekuk bahu,
 *  k = bagian atas yang tetap datar (0 = kubah penuh, 1 = kotak). n = 1 → bahu miring rata; n ≥ 3 → bahu bulat. bawah = lekuk tepi bawah */
export const luncur = (G, nama, st, bahan, { n = 4, k = 0, bawah = 0, x = 0, potong = [] } = {}) => {
  const irisan = ([, a, zb, zt, r, kk = k]) => {
    const kanan = Array.from({ length: n + 1 }, (_, i) => { const t = (i / n) * Math.PI / 2; return n === 1 ? (i ? [a * kk, zt] : [a, zt - r]) : [a * kk + a * (1 - kk) * Math.cos(t), zt - r + r * Math.sin(t)]; });
    if (kk < .02) kanan[n][0] = .02;
    const dasar = bawah ? [[a - bawah, zb], [a, zb + bawah]] : [[a, zb]], sisi = [...dasar, ...kanan];
    return [...sisi, ...sisi.slice().reverse().map(([u, z]) => [-u, z])].map(([u, z]) => [mm(u + x), mm(z)]);
  };
  G.lihat(...st.map(s => s[2])); G.jarak(...st.map(s => s[0]));
  const T = st.map(s => [-s[0] / 1e3, irisan(s)]).map(([y, p]) => [-y, p]).sort((p, q) => p[0] - q[0]);
  // loft bersumbu z lalu diputar: sumbu z Sculta jadi −y (moncong)
  G.K.add(nama, `loft([${T.map(([z, p]) => `(${f(z)},[${p.map(([u, v]) => `(${u},${v})`).join(',')}])`).join(',')}]) | rot(90,0,0)${potong.map(c => ` | cut(${c})`).join('')}`, bahan);
};
/** kotak pemotong di (x, d, z) */
export const kotakPotong = (w, [d0, d1], [z0, z1], x = 0) => `${kecil(w, d1 - d0, z1 - z0)} | move(${mm(x)},${mm(-(d0 + d1) / 2)},${mm((z0 + z1) / 2)})`;
/** lengkung halus tanpa menggelembung (Hermite monoton) untuk stasiun gagang */
const haluskan = (st, n) => {
  if (n < 2) return st;
  const g = st.map((s, i) => s.map((_, j) => { const p = st[i - 1], q = st[i + 1], a = p && (s[j] - p[j]) / (s[0] - p[0]), b = q && (q[j] - s[j]) / (q[0] - s[0]); return a === undefined ? b : b === undefined ? a : a * b <= 0 ? 0 : (2 * a * b) / (a + b); })), out = [];
  st.slice(0, -1).forEach((s, i) => { const q = st[i + 1], h = q[0] - s[0]; for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; out.push(s.map((v, j) => (2 * t3 - 3 * t2 + 1) * v + (t3 - 2 * t2 + t) * h * g[i][j] + (3 * t2 - 2 * t3) * q[j] + (t3 - t2) * h * g[i + 1][j])); } });
  return [...out, st.at(-1)];
};
/** Gagang melengkung. titik = [d, z] pangkal poros, miring = derajat (bawah condong ke belakang). st = [[t, blk, dpn, a], …]:
 *  t = jarak ke bawah sepanjang poros, blk/dpn = tepi belakang (−) dan depan (+) dari poros, a = setengah lebar. e = kekotakan (2 lonjong, 4 hampir kotak).
 *  Mengembalikan T(t, u) → [d, z] supaya sekrup, alas magasin, dan alur jari bisa ditempel tepat. */
export const pegang = (G, nama, [d0, z0], miring, st, bahan, { e = 2.8, n = 3, seg = 20, x = 0, potong = [], ingat = 1 } = {}) => {
  const q = miring * RAD, T = (t, u) => [d0 - t * Math.sin(q) + u * Math.cos(q), z0 - t * Math.cos(q) - u * Math.sin(q)];
  const S = haluskan(st.map(s => s.slice(0, 4)), n), iris = ([, b, p, a]) => Array.from({ length: seg }, (_, i) => { const w = ((i + .5) / seg) * 2 * Math.PI, c = Math.cos(w), s = Math.sin(w); return [mm(x + a * Math.sign(c) * Math.abs(c) ** (2 / e)), mm(-((b + p) / 2) + ((p - b) / 2) * Math.sign(s) * Math.abs(s) ** (2 / e))]; });
  S.forEach(([t, b, p]) => [T(t, b), T(t, p)].forEach(([d, z]) => { G.lihat(z); G.jarak(d); }));
  G.K.add(nama, `loft([${S.slice().reverse().map(s => `(${mm(-s[0])},[${iris(s).map(([u, v]) => `(${u},${v})`).join(',')}])`).join(',')}]) | rot(${f(miring)},0,0) | move(0,${mm(-d0)},${mm(z0)})${potong.map(c => ` | cut(${c})`).join('')}`, bahan);
  if (ingat) G._p = { titik: [d0, z0], miring, S, e };
  T.sudut = miring; return T;
};
/** setengah lebar gagang terakhir di (t, u): dipakai supaya hiasan mengikuti lengkungnya */
const lebarDi = (P, t, u = 0) => { const S = P.S, i = Math.max(0, S.findIndex(s => s[0] >= t)), p = S[Math.max(0, i - 1)], q = S[i], k = q[0] === p[0] ? 0 : (t - p[0]) / (q[0] - p[0]), [, b, d, a] = p.map((v, j) => v + (q[j] - v) * k), v = Math.min(1, Math.abs((u - (b + d) / 2) / ((d - b) / 2))); return { b, d, a, x: a * (1 - v ** P.e) ** (1 / P.e) }; };
/** gelang tipis mengikuti irisan gagang (atau pelat gagang) terakhir: n buah dari t0 ke t1, menonjol naik mm */
export const alurGagang = (G, nama, T, [t0, t1], n, bahan = HITAM, tebal = 1.5, naik = .45) => { const P = G._p; for (let i = 0; i < n; i++) { const t = t0 + ((t1 - t0) * i) / Math.max(1, n - 1), { b, d, a } = lebarDi(P, t); pegang(G, `${nama}${i}`, P.titik, P.miring, [[t - tebal / 2, b - naik, d + naik, a + naik], [t + tebal / 2, b - naik, d + naik, a + naik]], bahan, { e: P.e, n: 1, seg: 14, ingat: 0 }); } };
/** alur memanjang searah gagang di posisi u, menempel di lengkung kedua sisi */
export const garisGagang = (G, nama, T, us, t0, t1, bahan = GELAP, r = 1) => us.forEach((u, i) => [-1, 1].forEach(s => G.pip(`${nama}${i}`, [0, .33, .67, 1].map(k => { const t = t0 + (t1 - t0) * k, [d, z] = T(t, u); return [s * (lebarDi(G._p, t, u).x - .1), d, z]; }), r, bahan)));
/** sekrup gagang di (t, u) */
export const sekrup = (G, T, daftar, w, r = 4, bahan = BAJA) => G.ul('sekrup', `cyl(${mm(r)},${mm(w)},segs=10,axis=x)`, daftar.map(([t, u]) => { const [d, z] = T(t, u); return [0, d, z]; }), bahan);
/** alas magasin: irisan gagang paling bawah dilanjutkan; bibir = jauh menonjol ke depan */
export const alasMag = (G, titik, miring, [t0, t1], [b, p, a], bahan, { bibir = 0, e = 3.4 } = {}) => { pegang(G, 'r_mag_alas', titik, miring, [[t0, b + 1.5, p - 1.5 + bibir * .4, a - 1], [t0 + 2, b, p + bibir * .7, a], [t1, b, p + bibir, a - .6]], bahan, { e, n: 1, seg: 16, ingat: 0 }); G.gerak('mag', 'py', 0, -.11); };
/** alur jari di peluncur; condong = geseran atas ke depan (mm) */
export const alurGeser = (G, nama, w, d0, n, [z0, z1], { langkah = 4.2, condong = 0, bahan = HITAM, tebal = 1.7 } = {}) => { const h = z1 - z0, a = Math.atan2(condong, h) / RAD; G.ul(nama, kecil(w, tebal, Math.hypot(h, condong)), Array.from({ length: n }, (_, i) => [0, d0 + i * langkah + condong / 2, (z0 + z1) / 2]), bahan, Array.from({ length: n }, () => [a, 0, 0])); };
/** pisir takik dan pejera di atas peluncur */
export const bidik = (G, d0, d1, z, w = 17, { h = 6, depan = 'landai', titik = 0 } = {}) => {
  G.kot('r_kokang_pisir', w, [d0, d0 + 11], [z - 2, z + h], GELAP, { b: 1, potong: [kotakPotong(3.8, [d0 - 6, d0 + 18], [z + h * .35, z + h + 3])] });
  G.pel('r_kokang_pejera', depan === 'landai' ? [[d1 - 14, z - 2], [d1, z - 2], [d1 - 1, z + h - .5], [d1 - 4, z + h - .5]] : depan === 'bulat' ? [[d1 - 13, z - 2], [d1, z - 2], [d1 - 3, z + h, 5], [d1 - 9, z + h, 5]] : [[d1 - 9, z - 2], [d1, z - 2], [d1, z + h - .5, 1], [d1 - 6, z + h - .5, 1]], 4, GELAP, { b: .5 });
  if (titik) G.ul('r_kokang_titik', 'cyl(.0011,.0012,segs=8,axis=y)', [[-5, d0 - .2, z + h * .45], [5, d0 - .2, z + h * .45]], KRIMTITIK);
};
const KRIMTITIK = CAT('#e8e3cf', .5);
/** bibir laras di moncong (part peluncur), r = jari luar, rb = lubang */
export const mulut = (G, d, z, r, { bahan = BAJA, rb = 4.8, keluar = .8, id = 'r_kokang_mulut' } = {}) => G.lar(id, [[d - 12, r], [d + keluar - .6, r], [d + keluar, r - .7]], z, bahan, { bor: rb, seg: 20 });
/** palu luar: 'cincin' | 'taji' | 'pendek' di (d, z) */
export const palu = (G, d, z, jenis = 'taji', bahan = GELAP, s = 1) => {
  const q = (a, b, r) => [d + a * s, z + b * s, r];
  if (jenis === 'cincin') G.pel('r_palu_badan', [q(4, -4), q(5, 10, 4), q(-1, 19, 5), q(-11, 21, 6), q(-17, 13, 6), q(-13, 5, 5), q(-5, -4)], 7.5, bahan, { b: 1, lubang: [[q(-5, 11, 3), q(-7, 16, 3), q(-12, 15, 3), q(-10, 9, 3)]] });
  else if (jenis === 'taji') G.pel('r_palu_badan', [q(4, -4), q(5, 14, 3), q(0, 19, 3), q(-18, 23, 2), q(-20, 19, 2), q(-8, 12, 5), q(-5, -4)], 7.5, bahan, { b: 1 });
  else G.pel('r_palu_badan', [q(4, -4), q(5, 12, 3), q(-4, 17, 4), q(-11, 12, 4), q(-6, -4)], 8, bahan, { b: 1 });
  G.gerak('palu', 'x', 0, -.6, [0, d, z]);
};
/** lubang keluar selongsong di kanan: takik di peluncur + balok laras terang di dalamnya. Pakai hasilnya sebagai `potong` */
export const takik = (d0, d1, z0, z1, a) => kotakPotong(a * 1.1, [d0, d1], [z0, z1 + 6], a * .62);
export const balokLaras = (G, d0, d1, z0, z1, a, bahan = BAJA) => G.kot('balok_laras', a * 1.5, [d0 - 1, d1 + 1], [z0 - 3, z1 - 1.4], bahan, { x: a * .1, b: 2 });
/** silinder revolver n lubang beralur; zigzag = alur berliku */
export const silinder = (G, d0, d1, z, r, n, bahan = BIRU, { alur = .62, putar = 0, polos = 0 } = {}) => {
  const lub = Array.from({ length: n }, (_, i) => { const a = (i * 2 * Math.PI) / n + putar; return `cyl(${mm(r * .235)},.012,segs=10,axis=y) | move(${mm(Math.sin(a) * r * .63)},${mm(-d1)},${mm(z + Math.cos(a) * r * .63)})`; });
  const al = polos ? [] : Array.from({ length: n }, (_, i) => { const a = ((i + .5) * 2 * Math.PI) / n + putar; return `cyl(${mm(r * .2)},${mm((d1 - d0) * alur)},segs=8,axis=y) | move(${mm(Math.sin(a) * r * 1.08)},${mm(-(d1 - (d1 - d0) * alur * .42))},${mm(z + Math.cos(a) * r * 1.08)})`; });
  G.lar('r_silinder_badan', [[d0, r * .93], [d0 + 2.5, r], [d1 - 2.5, r], [d1, r * .93]], z, bahan, { potong: [...lub, ...al], seg: 24 }); G.gerak('silinder', 'z', 0, 6.2832, [0, (d0 + d1) / 2, z]);
};
/** cincin tali di alas gagang */
export const cincinTali = (G, d, z, bahan = BAJA, r = 7) => { G.K.add('cincin_tali', `torus(${mm(r)},.0014,segs=14) | rot(0,90,0) | move(0,${mm(-d)},${mm(z - r)})`, bahan); G.lihat(z - 2 * r - 1.4); G.jarak(d - r, d + r); };

const ASET = {};
export const DATA = {};
const buat = pabrik(ASET, DATA);

/* =====================================================================================================
   2. PISTOL OTOMATIS LAMA
   ===================================================================================================== */
/* Nambu Tipe 94: rangka depan dalam dan tinggi, gagang kecil mengecil ke bawah, peluncur sempit yang belakangnya lebih tinggi, laras menonjol dari sela depan, batang pemicu di sisi kiri. P 187 */
buat('pistol-jepang-34', { nama: 'Pistol Jepang 1934', kelompok: PISTOL, acuan: 'Nambu Tipe 94', tahun: 1934, p: .187 }, G => {
  luncur(G, 'r_kokang_geser', [[-52, 9, 40, 58, 6], [-47, 11, 38, 64, 9], [-12, 11.5, 38, 65, 9], [6, 11.5, 38, 60, 9], [92, 11, 38, 59, 9], [97, 9, 40, 56, 8]], BIRU); G.gerak('kokang', 'pz', 0, -.035);
  G.pel('rangka', [[-40, 40, 3], [-36, 26, 6], [-20, 14, 8], [18, 6, 4], [28, 12, 5], [70, 8, 8], [98, 14, 6], [110, 36, 4], [108, 42, 3]], 24, BIRU, { b: 4, n: 2 });
  G.lar('laras', [[80, 8], [120, 7.2], [128, 6.8]], 49, BIRU, { bor: 4 });
  const T = pegang(G, 'gagang', [-4, 24], 14, [[0, -20, 20, 14], [24, -17, 17, 15.5], [52, -15, 14, 14.5], [78, -14, 13, 13]], BIRU, { e: 3.2 });
  pegang(G, 'gagang_pelat', [-4, 24], 14, [[12, -14, 14, 16.5], [30, -13, 13, 17.5], [52, -11.5, 11, 16.5], [71, -11, 10, 15]], EBONIT, { e: 4 }); alurGagang(G, 'gagang_alur', T, [22, 62], 7, GELAP);
  alasMag(G, [-4, 24], 14, [78, 87], [-16, 16, 12], BAJA); alurGeser(G, 'r_kokang_gerigi', 23.6, -47, 6, [43, 58], { langkah: 3.6 }); G.kot('batang_pemicu', 2.6, [-26, 34], [33, 38], BAJA, { x: -12.6, b: .6 }); G.kot('jendela', 12, [12, 44], [55, 61], HITAM, { b: 1 });
  bidik(G, -46, 96, 57, 12, { h: 8 }); G.pelatuk(38, 16, BAJA, { t: 21, w: 7, jaga: [[15, 8], [20, -12, 12], [38, -20, 12], [60, -10, 12], [66, 10]], bahanJaga: BIRU }); G.moncong(128, 49); G.kiri(-21, 0, -26); G.pusat(-14, -16);
});
/* Mauser HSc: pelindung pelatuk segitiga menyambung lurus ke rangka depan, peluncur ramping bertulang di atas, gagang kayu membungkus, palu hampir tersembunyi. P 160 */
buat('pistol-ramping-40', { nama: 'Pistol saku ramping 1940', kelompok: PISTOL, acuan: 'Mauser HSc', tahun: 1940, p: .16 }, G => {
  luncur(G, 'r_kokang_geser', [[-44, 8, 38, 50, 5], [-38, 11, 34, 56, 8], [-20, 12, 32, 58, 9], [80, 12, 32, 57, 9], [104, 10.5, 33, 55, 9], [112, 8, 36, 51, 7]], BIRU, { potong: [takik(24, 52, 47, 58, 12)] }); balokLaras(G, 24, 52, 40, 55, 12); G.gerak('kokang', 'pz', 0, -.035);
  G.pel('rangka', [[-42, 36, 3], [-38, 24, 8], [-22, 12, 8], [16, 8, 4], [22, 18, 3], [70, 18, 3], [86, 26, 4], [104, 35, 3]], 22, BIRU, { b: 5, n: 2 }); G.pel('segitiga_depan', [[56, 19], [62, 0, 5], [70, 1, 5], [102, 33, 3], [76, 30]], 11, BIRU, { b: 3 }); G.strip('pelindung', [[14, 9], [20, -8, 8], [36, -11, 14], [64, 2]], 4.5, 11, BIRU);
  const T = pegang(G, 'gagang', [-6, 24], 17, [[0, -16, 18, 12], [18, -17, 16, 16], [44, -16, 14, 16.5], [68, -17, 15, 15], [74, -16, 14, 13]], WALNUT, { e: 2.5 }); G.kot('punggung', 8, [-29, -22], [2, 30], BIRU, { b: 2 }); sekrup(G, T, [[38, 0]], 33.6, 3.4);
  alasMag(G, [-6, 24], 17, [73, 80], [-15, 15, 11], BIRU, { bibir: 7 }); alurGeser(G, 'r_kokang_gerigi', 24.4, -34, 8, [37, 51], { langkah: 3 }); G.pel('r_kokang_aman', [[-30, 42, 2], [-14, 44, 3], [-14, 49, 3], [-30, 48, 2]], 28, BAJA, { b: 1 }); G.kot('r_kokang_tulang', 5, [-30, 86], [55, 59.6], GELAP, { b: .8 });
  bidik(G, -36, 106, 57, 10, { h: 5 }); mulut(G, 112, 46, 6.8); G.pel('r_palu_badan', [[-47, 42], [-42, 41], [-42, 55, 3], [-49, 53, 3]], 5, BAJA, { b: 1 }); G.gerak('palu', 'x', 0, -.4, [0, -43, 41]); G.pelatuk(38, 17, BAJA, { t: 20, w: 7.5 }); G.moncong(113, 46); G.kiri(-20, 0, -24); G.pusat(-14, -16);
});
/* Browning M1900: dua tabung bertumpuk (pegas di atas laras), sisi datar, rangka depan tegak lurus, gagang pendek lurus, cincin tali. P 163 */
buat('pistol-saku-00', { nama: 'Pistol saku 1900', kelompok: PISTOL, acuan: 'Browning M1900', tahun: 1900, p: .163 }, G => {
  luncur(G, 'r_kokang_geser', [[-44, 10.5, 34, 62, 8], [34, 10.5, 34, 63, 9], [36, 10, 46, 63, 9], [100, 9.6, 46, 62.5, 9], [106, 7.5, 49, 60, 7]], BIRU, { potong: [takik(4, 34, 47, 62, 10.5)] }); balokLaras(G, 4, 33, 38, 58, 10); G.gerak('kokang', 'pz', 0, -.035);
  G.lar('laras', [[20, 9.6], [103, 9.6], [106, 8.6]], 37, BIRU, { bor: 4 }); G.pel('rangka', [[-44, 35, 3], [-40, 24, 6], [-26, 14, 8], [14, 6, 4], [22, 14, 4], [66, 14, 3], [100, 15, 3], [104, 34, 2]], 21, BIRU, { b: 2.5 });
  const T = pegang(G, 'gagang', [-8, 24], 8, [[0, -21, 21, 11], [40, -20, 18, 11.4], [74, -20, 17, 11.4]], BIRU, { e: 4.4 }); pegang(G, 'gagang_pelat', [-8, 24], 8, [[13, -16, 16, 14.5], [40, -17, 15, 16], [68, -17, 14, 15]], EBONIT, { e: 5 }); alurGagang(G, 'gagang_alur', T, [22, 60], 8, GELAP, 1.3); sekrup(G, T, [[41, -1]], 33.2, 3.2);
  alasMag(G, [-8, 24], 8, [73, 79], [-18, 16, 10], BAJA); cincinTali(G, -38, -46); alurGeser(G, 'r_kokang_gerigi', 21.6, -40, 9, [40, 56], { langkah: 3.1 }); G.pel('tuas_aman', [[-30, 28, 3], [-6, 31, 3], [-6, 36, 3], [-30, 34, 3]], 25, BAJA, { b: 1 }); G.poros('sekrup_depan', 4, 22, 0, 84, 25, BAJA, 12);
  bidik(G, -40, 102, 61, 11, { h: 5, depan: 'bulat' }); G.pelatuk(38, 14, BAJA, { t: 20, w: 7, jaga: [[17, 6], [22, -10, 10], [38, -15, 14], [56, -8, 12], [62, 13]], bahanJaga: BIRU }); G.moncong(106, 37); G.kiri(-20, 0, -26); G.pusat(-12, -16);
});
/* Astra 400: badan pipa bulat bertingkat seperti pipa air, moncong bergerigi, gagang tegak dengan pengaman punggung, palu tidak ada. P 235 */
buat('pistol-pipa-21', { nama: 'Pistol pipa 1921', kelompok: PISTOL, acuan: 'Astra 400', tahun: 1921, p: .235 }, G => {
  G.lar('r_kokang_geser', [[-60, 9], [-57, 12.5], [-50, 13.5], [66, 13.5], [70, 11.6], [156, 11.6], [158, 10.4]], 50, BIRU, { seg: 26, potong: [takik(28, 60, 53, 64, 14)] }); balokLaras(G, 28, 60, 46, 60, 13); G.gerak('kokang', 'pz', 0, -.04); luncur(G, 'r_kokang_alas', [[-56, 11.5, 34, 50, 2, .9], [70, 11.5, 34, 50, 2, .9]], BIRU);
  G.lar('r_kokang_sumbat', [[156, 10.5], [158, 12.2], [168, 12.2], [170, 10]], 50, BAJA, { bor: 5, seg: 24 }); G.ul('r_kokang_sumbat_alur', 'torus(.0122,.0008,segs=20) | rot(90,0,0)', [[0, 160, 50], [0, 163, 50], [0, 166, 50]], GELAP);
  G.pel('rangka', [[-58, 36, 4], [-52, 26, 8], [-34, 14, 10], [14, 6, 4], [24, 18, 4], [70, 19, 6], [84, 33, 4], [150, 38, 3], [150, 42], [-56, 42]], 24, BIRU, { b: 4, n: 2 });
  const T = pegang(G, 'gagang', [-10, 24], 9, [[0, -26, 23, 12], [36, -24, 19, 12.5], [88, -23, 19, 12.5]], BIRU, { e: 3.6 }); pegang(G, 'gagang_pelat', [-10, 24], 9, [[14, -15, 17, 16], [46, -17, 15, 18], [82, -17, 15, 16.5]], WALNUT, { e: 4.2 }); alurGagang(G, 'gagang_alur', T, [24, 72], 9, GELAP, 1.2); sekrup(G, T, [[19, 8], [77, -8]], 34, 3.4); pegang(G, 'r_aman_punggung', [-10, 24], 9, [[14, -29, -18, 4], [40, -29.5, -18, 4], [66, -26, -18, 4]], BAJA, { e: 3, ingat: 0 }); G.gerak('aman', 'pz', 0, .004);
  alasMag(G, [-10, 24], 9, [88, 95], [-20, 18, 10], BAJA); G.ul('r_kokang_gerigi', 'torus(.0136,.0008,segs=22) | rot(90,0,0)', [0, 1, 2, 3, 4, 5].map(i => [0, -47 + i * 3.6, 50]), HITAM); G.pel('tuas_aman', [[18, 26, 3], [40, 28, 3], [40, 33, 3], [18, 33, 3]], 28, BAJA, { b: 1 }); bidik(G, -46, 152, 61, 10, { h: 6, depan: 'bulat' });
  G.pelatuk(42, 18, BAJA, { t: 23, w: 8, jaga: [[14, 6], [19, -8, 10], [38, -14, 14], [62, -6, 14], [70, 18]], bahanJaga: BIRU }); G.moncong(170, 50); G.kiri(-22, 0, -30); G.pusat(-15, -20);
});
/* Radom VIS 35: peluncur menirus ke depan, pelindung pelatuk segitiga membulat, gagang melebar di alas, tuas turunkan palu di peluncur, tiga tuas di kiri. P 211 */
buat('pistol-polandia-35', { nama: 'Pistol dinas Polandia 1935', kelompok: PISTOL, acuan: 'FB Radom Vis wz. 35', tahun: 1935, p: .211 }, G => {
  luncur(G, 'r_kokang_geser', [[-50, 12, 36, 60, 7, .25], [96, 12, 36, 60, 7, .25], [100, 11.4, 31, 59, 8, .1], [156, 10.6, 30, 57, 9, 0], [160, 9, 32, 55, 8, 0]], BIRU, { potong: [takik(32, 68, 49, 60, 12)] }); balokLaras(G, 32, 68, 42, 57, 12); G.gerak('kokang', 'pz', 0, -.04);
  G.pel('rangka', [[-64, 32, 3], [-52, 25, 8], [-32, 14, 8], [14, 8, 4], [24, 18, 3], [84, 18, 4], [98, 24, 4], [100, 38], [-50, 38, 3]], 25, BIRU, { b: 4, n: 2 });
  const T = pegang(G, 'gagang', [-10, 24], 15, [[0, -24, 21, 12.5], [28, -20, 19, 12.8], [60, -21, 20, 12.8], [92, -26, 23, 12.8]], BIRU, { e: 3.8 }); pegang(G, 'gagang_pelat', [-10, 24], 15, [[12, -14, 15, 15.5], [36, -15, 14.5, 18], [64, -16, 16, 18], [87, -20, 19, 16.5]], EBONIT, { e: 4 }); [-1, 1].forEach(s => G.pel('gagang_segitiga', [[-34, -22, 2], [-8, -18, 2], [-28, -44, 2]], 1.4, BAKELIT, { x: s * 18, b: .4 })); sekrup(G, T, [[24, 2], [78, -1]], 36, 3.6);
  alasMag(G, [-10, 24], 15, [91, 98], [-22, 20, 11], BIRU); alurGeser(G, 'r_kokang_gerigi', 24.6, -45, 9, [40, 54], { langkah: 3.5 }); G.pel('r_kokang_tuas', [[-20, 46, 3], [-2, 44, 3], [2, 49, 3], [-18, 53, 3]], 3.4, BAJA, { x: -13, b: 1 }); G.pel('tuas_geser', [[14, 32], [48, 33], [48, 38], [24, 38], [14, 36]], 28, GELAP, { b: 1 }); G.pel('tuas_bongkar', [[-34, 32], [-20, 32], [-20, 38], [-34, 38]], 28, GELAP, { b: 1 });
  bidik(G, -47, 154, 58, 15, { h: 6 }); mulut(G, 160, 47, 7.6); palu(G, -46, 38, 'cincin', BIRU); G.pelatuk(44, 20, BAJA, { t: 22, w: 8, jaga: [[14, 6], [22, -10, 8], [34, -13, 8], [70, 4, 14], [78, 18]], bahanJaga: BIRU }); G.moncong(161, 47); G.kiri(-22, 0, -30); G.pusat(-18, -20);
});
/* CZ 27: peluncur berpundak dengan ujung laras pendek, alur miring rapat di belakang, gagang ebonit sekeliling menonjol ke belakang, pelindung oval besar, kancing kunci di sisi. P 155 */
buat('pistol-saku-27', { nama: 'Pistol saku 1927', kelompok: PISTOL, acuan: 'CZ 27', tahun: 1927, p: .155 }, G => {
  luncur(G, 'r_kokang_geser', [[-42, 9, 34, 54, 5, .5], [-37, 11.4, 32, 57, 6, .45], [88, 11.4, 32, 57, 6, .45], [94, 9.6, 35, 55, 7, .2], [106, 9, 36, 54, 7, .1]], BIRU, { potong: [takik(18, 48, 46, 58, 11.4)] }); balokLaras(G, 18, 48, 38, 54, 11); G.gerak('kokang', 'pz', 0, -.035);
  G.pel('rangka', [[-40, 34, 4], [-34, 22, 8], [16, 6, 4], [24, 14, 5], [74, 14, 6], [92, 22, 4], [94, 34]], 21, BIRU, { b: 3.5, n: 2 }); G.poros('kunci_depan', 5, 24, 0, 78, 24, BAJA, 14);
  const T = pegang(G, 'gagang', [-6, 22], 12, [[0, -23, 19, 13], [16, -25, 16, 16], [40, -21, 14, 16.8], [66, -20, 15, 15.5], [74, -19, 14, 13.5]], EBONIT, { e: 2.6 }); alurGagang(G, 'gagang_alur', T, [22, 58], 10, GELAP, 1.1); G.K.add('gagang_cakram', `cyl(.007,${mm(34.6)},segs=16,axis=x) | move(0,${mm(-T(14, -2)[0])},${mm(T(14, -2)[1])})`, EBONIT);
  alasMag(G, [-6, 22], 12, [73, 79], [-17, 14, 10.5], BIRU, { bibir: 5 }); alurGeser(G, 'r_kokang_gerigi', 23.2, -34, 12, [35, 51], { langkah: 2.7, condong: 4, tebal: 1.2 }); bidik(G, -38, 86, 56, 11, { h: 5, depan: 'bulat' }); mulut(G, 106, 45, 6.6, { keluar: 3 }); palu(G, -38, 36, 'pendek', BAJA, .8); G.poros('kancing_aman', 4, 24, 0, 6, 26, BAJA, 10);
  G.pelatuk(38, 13, BAJA, { t: 20, w: 7, jaga: [[14, 4], [20, -10, 12], [40, -16, 16], [64, -8, 16], [72, 14]], bahanJaga: BIRU }); G.moncong(109, 45); G.kiri(-20, 0, -24); G.pusat(-12, -16);
});
/* Steyr M1912: gagang tegak hampir 90° terhadap laras, peluncur panjang tinggi bersisi rata, palu besar, alur jari kasar, cincin tali di alas, magasin tetap (tanpa alas lepas). P 216 */
buat('pistol-tegak-12', { nama: 'Pistol tegak Austria 1912', kelompok: PISTOL, acuan: 'Steyr M1912', tahun: 1912, p: .216 }, G => {
  luncur(G, 'r_kokang_geser', [[-52, 11, 36, 64, 5, .5], [24, 11, 36, 64, 5, .5], [30, 11, 36, 62, 7, .2], [150, 10.8, 36, 61, 8, .1], [154, 9.4, 38, 59, 7, .1]], BIRU, { potong: [`${kotakPotong(16, [30, 62], [54, 70])}`] }); G.kot('balok_laras', 14, [30, 62], [48, 58], BAJA, { b: 3 }); G.gerak('kokang', 'pz', 0, -.04);
  G.pel('rangka', [[-58, 34, 4], [-50, 22, 8], [-30, 12, 6], [16, 8, 4], [26, 16, 4], [120, 17, 6], [148, 26, 5], [152, 38], [-52, 38]], 23, BIRU, { b: 3 });
  const T = pegang(G, 'gagang', [-6, 22], 4, [[0, -26, 23, 11.5], [30, -24, 21, 12], [94, -24, 21, 12]], BIRU, { e: 4.6 }); pegang(G, 'gagang_pelat', [-6, 22], 4, [[10, -19, 18, 15.5], [44, -20, 17, 18], [88, -20, 17, 16]], WALNUT, { e: 3.6 }); alurGagang(G, 'gagang_alur', T, [22, 78], 11, GELAP, 1.1); sekrup(G, T, [[49, -1]], 37, 3.8); G.kot('alas', 23, [-39, 13], [-79, -71], BIRU, { b: 3 }); cincinTali(G, -28, -78, BAJA, 7.5);
  alurGeser(G, 'r_kokang_gerigi', 22.8, -47, 6, [40, 58], { langkah: 5.4, tebal: 2.6 }); G.pel('tuas_aman', [[-48, 30, 4], [-30, 30, 4], [-22, 36, 3], [-26, 42, 3], [-48, 40, 4]], 3, BAJA, { x: -13, b: 1 }); bidik(G, -20, 146, 60, 14, { h: 7, depan: 'bulat' }); mulut(G, 154, 49, 7.6); palu(G, -50, 40, 'taji', BIRU, 1.15); G.poros('pasak', 5, 25, 0, 44, 28, BAJA, 14);
  G.pelatuk(42, 14, BAJA, { t: 23, w: 7.5, jaga: [[16, 6], [21, -12, 12], [40, -18, 16], [62, -8, 14], [68, 16]], bahanJaga: BIRU }); G.moncong(155, 49); G.kiri(-22, 0, -30); G.pusat(-8, -20);
});
/* Glisenti M1910: laras menirus menonjol dari penerima kotak, kepala baut bergerigi di belakang, gagang sangat miring, pelat samping besar, pelindung bulat kecil. P 210 */
buat('pistol-italia-10', { nama: 'Pistol dinas Italia 1910', kelompok: PISTOL, acuan: 'Glisenti M1910', tahun: 1910, p: .21 }, G => {
  G.pel('rangka', [[-42, 42, 4], [-40, 28, 8], [-22, 16, 8], [18, 8, 4], [26, 16, 4], [82, 16, 6], [92, 28, 4], [92, 42]], 24, BIRU, { b: 4, n: 2 }); G.pel('pelat_samping', [[-8, 20, 3], [80, 20, 3], [84, 38, 3], [-20, 40, 4]], 25.4, GELAP, { b: 1 });
  luncur(G, 'penerima', [[-40, 11, 40, 60, 7, .3], [88, 11, 40, 60, 7, .3], [94, 9, 43, 58, 7, .1]], BIRU, { potong: [`${kotakPotong(13, [16, 46], [54, 70])}`] }); G.lar('laras', [[90, 10], [98, 8.2], [146, 6.8], [152, 6.8]], 50, BIRU, { bor: 4.5 }); G.pel('pejera', [[136, 55], [150, 55], [147, 67, 2], [143, 67, 2]], 4, BIRU, { b: .6 });
  G.lar('r_kokang_baut', [[-58, 9], [-56, 11], [-44, 11], [-42, 8], [30, 8]], 50, BAJA, { seg: 20 }); G.ul('r_kokang_alur', 'torus(.0111,.0008,segs=18) | rot(90,0,0)', [[0, -54, 50], [0, -51, 50], [0, -48, 50]], GELAP); G.gerak('kokang', 'pz', 0, -.035); G.kot('pisir', 13, [-36, -26], [58, 68], BIRU, { b: 1 });
  const T = pegang(G, 'gagang', [-4, 24], 27, [[0, -20, 21, 12], [30, -19, 18, 12.5], [66, -19, 18, 12.5], [90, -21, 19, 12.5]], BIRU, { e: 3.8 }); pegang(G, 'gagang_pelat', [-4, 24], 27, [[14, -14, 15, 15], [40, -14.5, 13.5, 18], [82, -16, 14, 16.5]], WALNUT, { e: 3.4 }); alurGagang(G, 'gagang_alur', T, [24, 70], 9, GELAP, 1.1); alasMag(G, [-4, 24], 27, [89, 96], [-18, 17, 11], BAJA);
  G.poros('sekrup_depan', 6, 26, 0, 84, 26, BAJA, 14); G.strip('aman_depan', [[19, 6], [14, -16, 14], [6, -30]], 5, 10, BAJA); G.pelatuk(42, 16, BAJA, { t: 22, w: 7.5, jaga: [[18, 6], [24, -10, 10], [40, -16, 14], [58, -8, 14], [64, 16]], bahanJaga: BIRU }); G.moncong(152, 50); G.kiri(-22, -8, -28); G.pusat(-22, -20);
});
/* SIG P210: rangka memeluk peluncur dari luar (rel di dalam), peluncur sempit dan rendah, badan depan panjang rata, gagang kayu beralur tegak, kait magasin di tumit. P 215 */
buat('pistol-swiss-49', { nama: 'Pistol dinas Swiss 1949', kelompok: PISTOL, acuan: 'SIG P210', tahun: 1949, p: .215 }, G => {
  luncur(G, 'r_kokang_geser', [[-46, 10.4, 40, 60, 7, .2], [150, 10.4, 40, 59, 7, .2], [158, 9, 41, 56, 7, .1]], BIRU, { potong: [takik(34, 66, 49, 62, 10.4)] }); balokLaras(G, 34, 66, 42, 57, 10); G.gerak('kokang', 'pz', 0, -.04);
  G.pel('rangka', [[-68, 38, 3], [-54, 30, 8], [-34, 16, 10], [14, 8, 4], [24, 17, 3], [118, 18, 6], [140, 24, 8], [146, 47, 3], [-48, 47, 4], [-56, 44, 4]], 26, BIRU, { b: 3.5, n: 2 });
  const T = pegang(G, 'gagang', [-10, 24], 14, [[0, -24, 21, 12.5], [26, -20, 18, 13], [60, -21, 18, 13], [94, -24, 20, 13]], BIRU, { e: 3.6 }); pegang(G, 'gagang_pelat', [-10, 24], 14, [[8, -16, 15, 15], [34, -17, 14.5, 18.6], [62, -18, 15, 18.6], [90, -20, 17, 16.5]], WALNUT, { e: 3 }); garisGagang(G, 'gagang_alur', T, [-11, -6, -1, 4, 9], 20, 80); G.kot('kait_tumit', 10, [-60, -48], [-74, -64], BAJA, { b: 1.5 });
  alasMag(G, [-10, 24], 14, [94, 100], [-22, 19, 11], BIRU, { bibir: 3 }); alurGeser(G, 'r_kokang_gerigi', 21.4, -42, 8, [48, 57], { langkah: 3.4 }); G.pel('tuas_geser', [[14, 30], [56, 33], [56, 38], [14, 36]], 29, GELAP, { b: 1 }); G.poros('tuas_aman', 5, 30, 0, 6, 14, GELAP, 12); bidik(G, -44, 154, 58, 14, { h: 6 }); mulut(G, 158, 49, 7.2); palu(G, -46, 42, 'taji', BIRU, .95);
  G.pelatuk(44, 18, BAJA, { t: 22, w: 8, jaga: [[14, 6], [20, -8, 10], [38, -14, 12], [62, -8, 14], [70, 17]], bahanJaga: BIRU }); G.moncong(159, 49); G.kiri(-23, 0, -30); G.pusat(-16, -20);
});
/* CZ 75: peluncur sangat rendah terbenam di rangka, rangka depan panjang bertingkat, punuk ekor di tangkai, palu cincin, pelindung berkait depan. P 206 */
buat('pistol-ceko-75', { nama: 'Pistol dinas Ceko 1975', kelompok: PISTOL, acuan: 'CZ 75', tahun: 1975, p: .206 }, G => {
  luncur(G, 'r_kokang_geser', [[-46, 11, 42, 61, 7, .3], [96, 11, 42, 61, 7, .3], [102, 10.4, 40, 60, 8, .1], [148, 10, 38, 58, 8, 0], [152, 8.6, 40, 56, 7, 0]], GELAP, { potong: [takik(32, 64, 50, 62, 11)] }); balokLaras(G, 32, 64, 43, 58, 11); G.gerak('kokang', 'pz', 0, -.04);
  G.pel('rangka', [[-70, 40, 4], [-60, 32, 6], [-44, 24, 14], [-34, 14, 8], [14, 6, 4], [24, 18, 3], [96, 18, 4], [104, 26, 5], [138, 30, 4], [142, 40, 2], [96, 42], [90, 48, 3], [-48, 48, 4], [-56, 46, 4]], 27, GELAP, { b: 4, n: 2 });
  const T = pegang(G, 'gagang', [-10, 24], 16, [[0, -21, 21, 13], [18, -17, 19, 13.5], [44, -20, 17, 13.5], [70, -21, 18, 13.5], [96, -19, 20, 13.5]], GELAP, { e: 3.2 }); pegang(G, 'gagang_pelat', [-10, 24], 16, [[8, -13, 15, 15.5], [32, -16, 14, 19], [60, -18, 14, 19], [92, -16, 16, 16.5]], POLIMER, { e: 2.8 }); alurGagang(G, 'gagang_alur', T, [28, 82], 9, HITAM, 1.2); sekrup(G, T, [[52, -2]], 39, 3.6);
  alasMag(G, [-10, 24], 16, [95, 103], [-18, 20, 12.5], GELAP, { bibir: 2 }); alurGeser(G, 'r_kokang_gerigi', 22.6, -42, 9, [50, 59], { langkah: 3.2 }); G.pel('tuas_aman', [[-40, 34, 3], [-18, 35, 3], [-16, 41, 3], [-40, 42, 3]], 31, BAJA, { b: 1 }); G.pel('tuas_geser', [[18, 28], [46, 31], [46, 37], [18, 34]], 30, GELAP, { b: 1 }); bidik(G, -42, 148, 59, 15, { h: 6 }); mulut(G, 152, 49, 7.2); palu(G, -46, 44, 'cincin', GELAP, .95);
  G.pelatuk(44, 18, GELAP, { t: 22, w: 8, jaga: [[14, 6], [20, -9, 8], [32, -14, 10], [62, -12, 6], [68, -8, 4], [70, 6, 14], [78, 18]] }); G.moncong(153, 49); G.kiri(-23, 0, -30); G.pusat(-16, -20);
});
/* Ruger Standard: penerima tabung bulat polos dengan dua kuping baut di belakang, laras lurus menirus, gagang sangat miring tipis. P 222 */
buat('pistol-latihan-49', { nama: 'Pistol latihan tabung 1949', kelompok: PISTOL, acuan: 'Ruger Standard / Mk I', tahun: 1949, p: .222 }, G => {
  G.lar('penerima', [[-46, 11], [-42, 12], [70, 12], [74, 10.5]], 50, BIRU, { seg: 26, potong: [takik(8, 34, 50, 62, 12)] }); G.kot('jendela', 12, [9, 33], [44, 58], BAJA, { b: 2 }); G.lar('laras', [[70, 10], [80, 9.6], [172, 7.6], [174, 7]], 50, BIRU, { bor: 3.2, seg: 22 });
  G.lar('r_kokang_baut', [[-60, 9], [-58, 10.4], [-44, 10.4]], 50, BAJA, { seg: 20 }); G.ul('r_kokang_kuping', kecil(7, 12, 13), [[-13, -53, 52], [13, -53, 52]], BAJA); G.ul('r_kokang_alur', kecil(35, 1.6, 12), [[0, -57, 52], [0, -53, 52], [0, -49, 52]], GELAP); G.gerak('kokang', 'pz', 0, -.035);
  G.pel('rangka', [[-46, 42, 3], [-44, 30, 8], [-24, 18, 8], [16, 10, 4], [26, 20, 4], [66, 21, 6], [78, 34, 4], [78, 42]], 21, BIRU, { b: 4, n: 2 }); const T = pegang(G, 'gagang', [-6, 24], 28, [[0, -18, 20, 11], [34, -17, 17, 11.5], [98, -19, 18, 11.5]], BIRU, { e: 3.4 }); pegang(G, 'gagang_pelat', [-6, 24], 28, [[14, -13.5, 14, 14], [42, -14, 13, 17], [92, -16, 15, 15.5]], EBONIT, { e: 3 }); alurGagang(G, 'gagang_alur', T, [24, 82], 11, GELAP, 1.1); alasMag(G, [-6, 24], 28, [97, 104], [-17, 17, 10], BAJA, { bibir: 3 });
  G.kot('pisir', 15, [-40, -30], [60, 68], GELAP, { b: 1 }); G.pel('pejera', [[158, 56], [171, 56], [169, 69, 3], [162, 69, 3]], 4, BIRU, { b: .6 }); G.kot('kait_tumit', 9, [-68, -56], [-65, -56], BAJA, { b: 1 }); G.poros('kancing', 4, 24, 0, -22, 32, BAJA, 10); G.pelatuk(42, 20, BAJA, { t: 21, w: 7, jaga: [[16, 8], [22, -6, 10], [38, -12, 14], [60, -4, 14], [66, 20]], bahanJaga: BIRU }); G.moncong(174, 50); G.kiri(-21, -8, -28); G.pusat(-24, -20);
});
/* APS Stechkin: Makarov yang dibesarkan: peluncur panjang meninggi di belakang, laras menonjol, pisir drum putar, tuas pilih di peluncur, gagang bakelit panjang beralur. P 225 */
buat('pistol-otomatis-soviet-51', { nama: 'Pistol otomatis Soviet 1951', kelompok: PISTOL, acuan: 'Stechkin APS', tahun: 1951, p: .225 }, G => {
  luncur(G, 'r_kokang_geser', [[-54, 11, 36, 60, 6, .3], [-46, 12.4, 34, 62, 7, .3], [118, 12, 34, 61, 8, .15], [148, 10.6, 37, 58, 8, .05], [154, 9, 40, 55, 7, .05]], BIRU, { potong: [takik(36, 68, 50, 62, 12.4)] }); balokLaras(G, 36, 68, 42, 58, 12); G.gerak('kokang', 'pz', 0, -.045); G.lar('laras', [[140, 7], [168, 6.6], [170, 6]], 48, BAJA, { bor: 4.6 });
  G.pel('rangka', [[-56, 34, 4], [-48, 22, 8], [-30, 12, 8], [16, 6, 4], [26, 16, 4], [84, 17, 8], [98, 30, 5], [100, 38], [-52, 38]], 25, BIRU, { b: 4, n: 2 }); const T = pegang(G, 'gagang', [-8, 24], 12, [[0, -25, 22, 13], [20, -24, 19, 17], [54, -21, 17, 18], [92, -22, 17, 17.5], [104, -21, 17, 16]], BAKELIT, { e: 2.9 }); alurGagang(G, 'gagang_alur', T, [30, 92], 12, CAT('#4b2a1c', .6), 1.2); cincinTali(G, -52, -70, BAJA, 6);
  alasMag(G, [-8, 24], 12, [103, 111], [-20, 18, 12.5], BIRU, { bibir: 3 }); alurGeser(G, 'r_kokang_gerigi', 25.4, -46, 9, [39, 54], { langkah: 3.6 }); G.pel('r_kokang_pilih', [[-28, 46, 3], [-6, 48, 3], [-6, 54, 3], [-28, 53, 3]], 30, BAJA, { b: 1 }); G.kot('r_kokang_pisir', 17, [-48, -34], [60, 67], GELAP, { b: 1 }); G.poros('r_kokang_drum', 5.5, 22, 0, -30, 64, BAJA, 16); G.pel('r_kokang_pejera', [[136, 58], [150, 56], [148, 67], [144, 67]], 4, GELAP, { b: .5 });
  palu(G, -50, 38, 'cincin', BIRU); G.pelatuk(42, 16, BAJA, { t: 23, w: 8, jaga: [[16, 6], [22, -10, 10], [40, -17, 14], [66, -8, 18], [74, 16]], bahanJaga: BIRU }); G.moncong(170, 48); G.kiri(-23, 0, -30); G.pusat(-14, -20);
});
/* PSS: sangat ringkas dan gemuk, peluncur tinggi pendek bermoncong rata tanpa laras kelihatan, gagang lebar lurus, tuas di peluncur. P 165 */
buat('pistol-senyap-soviet-83', { nama: 'Pistol senyap Soviet 1983', kelompok: PISTOL, acuan: 'PSS', tahun: 1983, p: .165 }, G => {
  luncur(G, 'r_kokang_geser', [[-52, 11, 36, 60, 5, .55], [-46, 13, 34, 64, 6, .55], [94, 13, 34, 64, 6, .55], [108, 12.4, 34, 60, 8, .4], [110, 11, 36, 57, 7, .4]], GELAP, { potong: [takik(22, 66, 48, 64, 13)] }); balokLaras(G, 22, 66, 42, 60, 13, GELAP); G.gerak('kokang', 'pz', 0, -.04); G.ul('r_kokang_panel', kecil(26.6, 26, 9), [[0, 82, 44]], HITAMDOP);
  G.pel('rangka', [[-56, 34, 3], [-46, 22, 8], [-30, 12, 8], [18, 6, 4], [26, 14, 3], [92, 14, 3], [108, 20, 4], [108, 37], [-52, 37]], 26, GELAP, { b: 3 }); const T = pegang(G, 'gagang', [-6, 22], 9, [[0, -27, 24, 13.5], [22, -26, 22, 17.5], [58, -25, 21, 18], [80, -25, 21, 17]], HITAMDOP, { e: 3.4 }); [28, 38, 48, 58, 68].forEach((t, i) => alurGagang(G, 'gagang_alur' + i, T, [t, t], 1, HITAM, 2));
  alasMag(G, [-6, 22], 9, [79, 88], [-24, 22, 13], GELAP, { bibir: 4 }); alurGeser(G, 'r_kokang_gerigi', 26.6, -45, 5, [40, 58], { langkah: 5.2, condong: -3, tebal: 2.4 }); G.pel('r_kokang_aman', [[-18, 50, 3], [2, 52, 3], [2, 57, 3], [-18, 57, 3]], 31, BAJA, { b: 1 }); bidik(G, -44, 104, 62, 18, { h: 6 }); G.lar('r_kokang_mulut', [[100, 9], [111, 9]], 49, HITAM, { bor: 4, seg: 20 }); palu(G, -50, 38, 'pendek', GELAP);
  G.pelatuk(44, 15, BAJA, { t: 22, w: 8, jaga: [[18, 6], [24, -12, 6], [34, -17, 5], [66, -16, 5], [74, 0, 5], [76, 14]], bahanJaga: GELAP }); G.moncong(112, 49); G.kiri(-23, 0, -28); G.pusat(-9, -20);
});
/* PB: gagang Makarov, tabung peredam besar menyatu dua tingkat, peluncur hanya pendek di belakang. P 310 (dengan peredam depan) */
buat('pistol-senyap-soviet-67', { nama: 'Pistol senyap Soviet 1967', kelompok: PISTOL, acuan: 'PB (6P9) dengan peredam', tahun: 1967, p: .31 }, G => {
  luncur(G, 'r_kokang_geser', [[-50, 10, 34, 58, 6, .2], [-44, 12, 33, 60, 8, .15], [52, 12, 33, 60, 8, .15], [58, 10, 35, 58, 8, .1]], BIRU, { potong: [takik(18, 50, 48, 60, 12)] }); balokLaras(G, 18, 50, 42, 57, 12); G.gerak('kokang', 'pz', 0, -.035); G.lar('peredam_pangkal', [[54, 13], [58, 16], [128, 16], [131, 14]], 46, BIRU, { seg: 26 }); G.lar('r_peredam_badan', [[130, 13], [134, 15.4], [252, 15.4], [256, 13.5]], 46, BIRU, { bor: 5, seg: 26 }); G.ul('r_peredam_alur', 'torus(.0155,.0008,segs=24) | rot(90,0,0)', [0, 1, 2, 3, 4].map(i => [0, 140 + i * 4, 46]), HITAM); G.gerak('peredam', 'pz', 0, .14);
  G.pel('rangka', [[-54, 32, 3], [-46, 22, 8], [-30, 12, 8], [16, 6, 4], [26, 16, 4], [70, 16, 6], [92, 24, 5], [96, 34, 3], [-48, 36]], 23, BIRU, { b: 4, n: 2 }); const T = pegang(G, 'gagang', [-8, 24], 11, [[0, -23, 21, 12], [18, -24, 18, 16], [44, -21, 16, 17.4], [76, -21, 17, 16.5], [84, -20, 16, 14.5]], BAKELIT, { e: 2.7 }); alurGagang(G, 'gagang_alur', T, [28, 66], 8, CAT('#4b2a1c', .6), 1.1); sekrup(G, T, [[42, -14]], 30, 3.4);
  alasMag(G, [-8, 24], 11, [83, 90], [-19, 17, 11], BIRU, { bibir: 4 }); alurGeser(G, 'r_kokang_gerigi', 24.6, -42, 8, [37, 53], { langkah: 3.6 }); G.pel('r_kokang_aman', [[-28, 44, 3], [-12, 47, 3], [-12, 52, 3], [-28, 52, 3]], 28, BAJA, { b: 1 }); G.kot('r_kokang_pisir', 13, [-40, -30], [58, 66], GELAP, { b: 1 }); G.pel('pejera', [[240, 60], [252, 60], [250, 70, 2], [246, 70, 2]], 4, GELAP, { b: .5 }); palu(G, -46, 37, 'cincin', BIRU, .9);
  G.pelatuk(40, 16, BAJA, { t: 21, w: 8, jaga: [[16, 6], [22, -8, 10], [38, -14, 14], [58, -6, 16], [64, 16]], bahanJaga: BIRU }); G.moncong(256, 46); G.kiri(-21, 0, -26); G.pusat(-14, -18);
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-senjata-30.mjs', ASET);
