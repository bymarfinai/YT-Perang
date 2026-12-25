// Alat bersama amunisi gelombang 2 (kit-alut-amunisi-20 … -29). Tidak membuat aset.
// Properti visual untuk animasi: hanya bentuk luar dan bagian luar yang bergerak. Tanpa tulisan, nomor, atau lambang.
// Koordinat sama dengan kit lama: s = jarak dari ekor (mm), hidung ke depan, S(s) = jarak dari tengah panjang, z = tinggi sumbu badan.
import { CAT, HITAM } from './alat-perang.mjs';
import { pabrik, BAJA, GELAP, LENSA, KUNINGAN, kecil } from './kit-alut-senjata.mjs';
import { f, m, P3, KELABU, KELABUTUA, sirip, sayapSisi, kubah, lancip } from './kit-alut-amunisi.mjs';
import { ruas, keluarga, ekorLepas, nozel, baling } from './kit-alut-amunisi-alat.mjs';
export * from './kit-alut-amunisi-alat.mjs';
export { CAT, HITAM, KARET, KROM, TALI, KANVAS, tulis } from './alat-perang.mjs';
export { BAJA, GELAP, LENSA, KUNINGAN, TEMBAGA, WALNUT, BIRCH, KAYUTUA, ZAITUN, kecil } from './kit-alut-senjata.mjs';
export { f, m, P3, PUTIH, KELABU, KELABUTUA, RADOM, OLIF, PASIRTUA, KUNING, COKLAT, HITAMLICIN, MERAH, lancip, kubah, sirip, sayapSisi, badanKotak, siripKisi, ganjal } from './kit-alut-amunisi.mjs';
export const PERAK = CAT('#b4b8b8', .35, .5), GADING = CAT('#c4c1b4', .55, .05), JINGGA = CAT('#c8622a', .55), BESI = CAT('#6b6f6e', .5, .5), PERUNGGU = CAT('#a07a45', .4, .6), HIJAUTUA = CAT('#3f4a38', .65, .06), HIJAU = CAT('#5a6a52', .6, .1), BIRUABU = CAT('#66737c', .55, .12), LAUT = CAT('#3d5a52', .5, .08), PASIR = CAT('#b7a37a', .7, .05), BIRUTUA = CAT('#33485c', .5, .1), TANAH = CAT('#7d6243', .98);

/** siapkan satu kit: const { ASET, DATA, buat, rudal, bom, … } = siapkan() */
export function siapkan() {
  const ASET = {}, DATA = {}, buat = pabrik(ASET, DATA), K = keluarga(buat, DATA), turun = {};
  // ganjal kayu turun penuh ke bawah tanah (kit lama selalu 0,4 m; di sini setinggi ganjalnya)
  const K2 = keluarga((k, d, fn) => buat(k, d, G => { fn(G); if (G.ger.dudukan) G.gerak('dudukan', 'py', 0, -turun[k]); }), DATA), dalam = o => f(Math.max(.4, ((o.rendah ?? o.R ?? 0) + (o.R ?? 0) * .3 + (o.tumpu ?? 0) + 120) / 1e3));
  const bungkus = fn => (k, d, o, c) => { turun[k] = dalam(o); return fn(k, d, o, c); };
  return { ASET, DATA, buat, ...K, rudal: bungkus(K2.rudal), bom: bungkus(K2.bom), siluman: bungkus(K2.siluman) };
}

/** satu bilah lepas: akar [a, b] → ujung [c, e], pangkal di (x, z), tinggi h, sudut 0 = ke atas */
export const bilah = (G, S, nama, [a, b], [c, e], x, z, h, sudut, t, bahan) => { G.K.add(nama, ekorLepas(nama, a, b, c, e, x, z, h, sudut, t).bentuk(S), bahan); G.jarak(S(a), S(c), S(b), S(e)); };
/** cincin/silinder pendek berongga di ekor: s..s+w, jari luar r */
export const cincin = (G, S, nama, s, w, r, z, bahan, { t = Math.max(3, r * .05), seg = 30, x = 0 } = {}) => { G.jarak(S(s), S(s + w)); G.lihat(z - r); G.K.add(nama, `cyl(${m(r)},${m(w)},segs=${seg},axis=y) | cut(cyl(${m(r - t)},${m(w * 2)},segs=${seg},axis=y)) | move${P3(x, S(s + w / 2), z)}`, bahan); };
/** bingkai kotak berongga (ekor kotak bom lama), sisi a; putar 45 = belah ketupat */
export const bingkai = (G, S, nama, s, w, a, z, bahan, { t = Math.max(4, a * .03), putar = 0 } = {}) => { G.jarak(S(s), S(s + w)); G.K.add(nama, `box(${m(a)},${m(w)},${m(a)}) | cut(box(${m(a - 2 * t)},${m(w * 2)},${m(a - 2 * t)}))${putar ? ` | rot(0,${putar},0)` : ''} | move${P3(0, S(s + w / 2), z)}`, bahan); };
/** n batang kecil melingkar (tabung semprot, baut, corong) sejajar sumbu, di jari R */
export const lingkar = (G, S, nama, s, l, r, R, z, n, bahan, { mulai = 0, seg = 12 } = {}) => { G.jarak(S(s), S(s + l)); G.K.ulang(nama, `cyl(${m(r)},${m(l)},segs=${seg},axis=y)`, Array.from({ length: n }, (_, i) => { const a = ((mulai + (360 * i) / n) * Math.PI) / 180; return [m(Math.sin(a) * R), m(-S(s + l / 2)), m(z + Math.cos(a) * R)]; }), bahan); };
/** lorong kabel di sisi badan (sudut 0 = atas) */
export const lorong = (G, S, nama, a, b, R, z, w, h, bahan, sudut = 0) => { G.K.add(nama, `box(${m(w)},${m(b - a)},${m(h)}) | bevel(sharp,${f(Math.min(w, h) * .0002)}) | move(0,0,${m(R + h * .3)}) | rot(0,${sudut},0) | move${P3(0, S((a + b) / 2), z)}`, bahan); };
/** sayap yang bisa dilipat ke belakang (r_sayapl/r, sumbu y): akar [a, b], ujung [c, e], |x| x0 → x1; naik = sudut */
export const sayapPutar = (G, S, [a, b], [c, e], x0, x1, z, bahan, o = {}, id = 'sayap') => [[-1, 'l'], [1, 'r']].forEach(([s, k]) => { sayapSisi(G, `r_${id}${k}_bilah`, s, S(a), S(b), S(c), S(e), x0, x1, z, bahan, o); G.gerak(`${id}${k}`, 'y', 0, s * 1.4, [s * x0 * 1.3, S((a + b) / 2), z]); });
/** pendorong lepas (r_pendorong): tabung s0..s1 jari R menyempit ke r1 di s2, bersirip */
export const pendorong = (G, S, z, { st, bahan, bor, sirip: q, bahanSirip = KELABUTUA }) => { G.lar('r_pendorong_tabung', st.map(([s, r]) => [S(s), r]), z, bahan, { borB: bor, dalam: bor * .7, seg: 32 }); if (q) sirip(G, 'r_pendorong_sirip', S(q.akar[0]), S(q.akar[1]), S(q.ujung[0]), S(q.ujung[1]), q.r0 * .9, q.r, z, q.n ?? 4, bahanSirip, { t: q.t ?? 16, sudut: q.sudut ?? 45 }); G.gerak('pendorong', 'pz', 0, -2); };
/** corong kerucut di ekor: [[x, dz, r]…] */
export const corong = (G, S, z, daftar, p = 150, bahan = GELAP) => daftar.forEach(([x, dz, r], i) => G.lar(`corong${i}`, [[S(-p), r], [S(-p) + 8, r * .98], [S(10), r * .62]], z + dz, bahan, { x, borB: r * .78, dalam: p * .3, seg: 22 }));

/**
 * Torpedo bundar. hidung: [jenis 'datar'|'bulat'|'lonjong', panjang, bahan] · ekor: panjang kerucut ekor
 * dorong: 'ganda' (dua baling berlawanan) | 'tunggal' | 'pompa' (cincin pompa-jet) | 'sabit' (banyak bilah melengkung)
 * sirip: seperti rudal(); bagian: [[s0, s1, bahan]…] ruas berwarna; pita: [[s, w, bahan]…]
 */
export const pabrikTorpedo = rudal => (kunci, data, o, tambahan) => {
  const { L, R, warna, hidung: [jenis, ph, bh], ekor, dorong = 'ganda', bagian = [], rd = R * .42 } = o, mulai = o.mulai ?? R * .55, tr = L - ph;
  const kepala = jenis === 'datar' ? [[tr, R], [tr + ph * .45, R * .985], [tr + ph * .8, R * .9], [tr + ph * .95, R * .76], [L, R * .62]] : jenis === 'bulat' ? kubah(tr, L, R, { r1: R * .04, n: 8 }) : lancip(tr, L, R, { r1: R * .1, k: .62, n: 8 });
  const e = [[mulai, rd * .8], [mulai + ekor * .28, R * .66], [mulai + ekor * .62, R * .9], [mulai + ekor, R]], potong = [mulai + ekor, ...bagian.flatMap(q => [q[0], q[1]]), tr].sort((a, b) => a - b).filter((v, i, L) => !i || v > L[i - 1]);
  const badan = [{ st: e, b: o.bahanEkor ?? warna }, ...potong.slice(1).map((b, i) => ({ st: [[potong[i] - 1, R], [b, R]], b: bagian.find(q => q[0] <= potong[i] && q[1] >= b)?.[2] ?? warna })), { st: kepala, b: bh ?? warna }];
  rudal(kunci, data, { seg: 32, duduk: [.3, .72], ...o, badan, pita: (o.pita || []).map(([s, w, b, r]) => [s, w, b, r ?? R * 1.006]) }, (G, S, z) => {
    G.lar('poros', [[S(mulai * .12), rd * .16], [S(mulai * .3), rd * .3], [S(mulai + 6), rd * .8]], z, KELABUTUA, { seg: 18 });
    const b = o.bahanBaling ?? PERUNGGU;
    if (dorong === 'ganda') baling(G, S, z, o.rb ?? R * .74, mulai * .72, mulai * .34, b);
    if (dorong === 'tunggal') baling1(G, S, z, o.rb ?? R * .76, mulai * .55, o.bilah ?? 2, b);
    if (dorong === 'sabit') balingSabit(G, S, z, o.rb ?? R * .82, mulai * .5, o.bilah ?? 7, b);
    if (dorong === 'pompa') { const w = mulai * 1.15, r = o.rb ?? R * .8; cincin(G, S, 'pompa', 0, w, r, z, KELABUTUA, { t: r * .09 }); G.K.ulang('pompa_tahan', `box(${m(r * .07)},${m(w * .3)},${m(r * .72)}) | move(0,0,${m(r * .6)})`, Array.from({ length: 6 }, () => [0, m(-S(w * .8)), m(z)]), KELABUTUA, Array.from({ length: 6 }, (_, i) => [0, i * 60, 0])); balingSabit(G, S, z, r * .86, w * .4, 9, b); }
    tambahan?.(G, S, z);
  });
};
export const baling1 = (G, S, z, r, s, n, bahan = PERUNGGU) => { G.lar('r_baling_naf', [[S(s) - r * .3, r * .1], [S(s) - r * .2, r * .22], [S(s) + r * .3, r * .28]], z, bahan, { seg: 16 }); G.K.ulang('r_baling_daun', `loft([(${m(r * .2)},[${ruas(-r * .18, r * .18, r * .1)}]),(${m(r * .62)},[${ruas(-r * .32, r * .32, r * .06)}]),(${m(r)},[${ruas(-r * .1, r * .16, r * .03)}])]) | rot(0,0,38)`, Array.from({ length: n }, () => [0, m(-S(s)), m(z)]), bahan, Array.from({ length: n }, (_, k) => [0, (360 * k) / n, 0])); G.gerak('baling', 'z', 0, 6.2832, [0, S(s), z]); };
/** baling bilah banyak menyapu (satu putaran) */
export const balingSabit = (G, S, z, r, s, n, bahan = PERUNGGU) => { G.lar('r_baling_naf', [[S(s) - r * .35, r * .1], [S(s) - r * .2, r * .24], [S(s) + r * .25, r * .32]], z, bahan, { seg: 18 }); const g = (h, a, b, t, x) => `(${m(h)},[${ruas(a, b, t).split('),(').map(q => q.replace(/[()]/g, '').split(',').map(Number)).map(([u, v]) => `(${f(u + x / 1e3)},${v})`).join(',')}])`; G.K.ulang('r_baling_daun', `loft([${g(r * .24, -r * .16, r * .16, r * .09, 0)},${g(r * .55, -r * .2, r * .2, r * .06, r * .06)},${g(r * .82, -r * .2, r * .16, r * .04, r * .2)},${g(r, -r * .1, r * .06, r * .02, r * .36)}]) | rot(0,0,34)`, Array.from({ length: n }, () => [0, m(-S(s)), m(z)]), bahan, Array.from({ length: n }, (_, k) => [0, (360 * k) / n, 0])); G.gerak('baling', 'z', 0, 6.2832, [0, S(s), z]); };

/* ---------- benda berdiri di tanah (ranjau, peluru) ---------- */
/** bubut tegak dengan stasiun [r, h] di (x, d), alas z0 */
export const diri = (G, nama, st, bahan, { x = 0, d = 0, z0 = 0, seg = 28, potong = [], akhir = '' } = {}) => { const q = st.map(([r, h]) => [r, h + z0]), R = Math.max(...q.map(p => p[0])); G.lihat(Math.min(...q.map(p => p[1]))); G.jarak(d - R, d + R); const p = [q[0][0] ? [0, q[0][1]] : null, ...q, q.at(-1)[0] ? [0, q.at(-1)[1]] : null].filter(Boolean); G.K.add(nama, `revolve([${p.map(v => `(${m(v[0])},${m(v[1])})`).join(',')}],segs=${seg})` + potong.map(c => ` | cut(${c})`).join('') + akhir + ` | move${P3(x, d, 0)}`, bahan); };
/** bilah sirip di benda berdiri */
export const siripDiri = (G, nama, { x = 0, d = 0, z0 = 0, r0, a, b, r1, c, e, n, t, mulai = 0 }, bahan) => { G.jarak(d - r1, d + r1); G.K.ulang(nama, `loft([(${m(r0)},[(${m(-t / 2)},${m(a)}),(${m(t / 2)},${m(a)}),(${m(t / 2)},${m(b)}),(${m(-t / 2)},${m(b)})]),(${m(r1)},[(${m(-t / 4)},${m(c)}),(${m(t / 4)},${m(c)}),(${m(t / 4)},${m(e)}),(${m(-t / 4)},${m(e)})])]) | rot(90,0,0)`, Array.from({ length: n }, () => [m(x), m(-d), m(z0)]), bahan, Array.from({ length: n }, (_, i) => [0, 0, mulai + (360 * i) / n])); };
/** n benda sama melingkar di bidang tanah, jari R, tinggi z */
export const melingkar = (G, nama, bentuk, n, R, z, bahan, { x = 0, d = 0, mulai = 0 } = {}) => G.ul(nama, bentuk, Array.from({ length: n }, (_, i) => { const a = ((mulai + (360 * i) / n) * Math.PI) / 180; return [x + Math.cos(a) * R, d - Math.sin(a) * R, z]; }), bahan, Array.from({ length: n }, (_, i) => [0, 0, mulai + (360 * i) / n]));
/** gagang jinjing kawat di samping benda bundar */
export const gagang = (G, nama, x, d, z, w, h, r, bahan) => G.pip(nama, [[x, d - w / 2, z], [x + h, d - w / 2, z + 1], [x + h * 1.1, d, z + 1], [x + h, d + w / 2, z + 1], [x, d + w / 2, z]], r, bahan, 8);
