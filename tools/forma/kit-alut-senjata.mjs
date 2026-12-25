// Kit alutsista: senjata infanteri, bagian 1 = alat bentuk senjata genggam + pistol + pistol mitraliur.
// Bagian lain: kit-alut-senjata-2.mjs (senapan, senapan runduk) · kit-alut-senjata-3.mjs (senapan mesin, granat, tembak roket, senjata tajam) · kit-alut-amunisi.mjs (bom, rudal lepas, ranjau).
// Properti visual untuk animasi: hanya bentuk luar, tanpa mekanisme dalam. Tanpa merek, tulisan, atau lambang.
//
// ATURAN TITIK (semua senjata genggam di kit ini)
//   Laras ke depan (−y Sculta = +z engine), atas = z. x = 0 dan y = 0 tepat di tengah genggaman tangan kanan (gagang pistol atau leher popor).
//   Tinggi: titik terendah benda (magasin, gagang, atau popor) menapak di z = 0, jadi gagang ada di ketinggian h.
//   DATA.tangan.kanan = [0, h, 0] dan DATA.tangan.kiri = tempat tangan kiri (koordinat ENGINE, meter). DATA.moncong = ujung laras.
//   DATA.geser = [0, −h, 0]: tambahkan ini ke posisi aset supaya titik asalnya pindah ke gagang, sama dengan aturan genggam-senapan-lontak / genggam-karabin
//   di kit-genggam.mjs. Contoh: g.position.set(...DATA.geser) di dalam pembungkus, lalu pembungkusnya dipasang ke tangan.
//   Senjata tajam: gagang searah z, bilah ke atas, (0, 0) di tengah genggaman (sama dengan genggam-keris).
//   Senjata berkaki tiga, ranjau, dan rak: berdiri di tanah, tanpa `geser`.
// Panjang total = tipe acuan. Gagang, pelatuk, dan pegangan depan ±15% lebih gemuk karena telapak tokoh kartun lebar; karena itu lebar dan tinggi tidak dibandingkan (ukuran 0).
// PART (koordinat engine): r_mag magasin (py turun) · r_kokang tuas/geser kokang (pz mundur) · r_pelatuk (x +) · r_popor lipat · r_kaki kaki dua (x) · r_tutup · r_laras (z putar).
// Pakai: node tools/forma/kit-alut-senjata.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci> → node tools/forma/ringkas-glb.mjs <kunci…>
import { Rakit, bubutY, CAT, HITAM, KROM, KARET, KAYU, KULIT, KANVAS, BENING, M, hex, tulis } from './alat-perang.mjs';

/* =====================================================================================================
   1. ALAT BENTUK. Semua angka milimeter: d = maju dari gagang (+ = ke moncong), z = atas, x = kanan
   ===================================================================================================== */
const f = n => +(+n).toFixed(5);
const T2 = a => `[${a.map(([a, b]) => `(${f(a)},${f(b)})`).join(',')}]`;
const T3 = a => `[${a.map(p => `(${p.map(f).join(',')})`).join(',')}]`;
export const BIRU = CAT('#596069', .42, .3), PARKER = CAT('#6a6e68', .6, .2), GELAP = CAT('#565a60', .55, .12), BAJA = CAT('#a3a8ac', .38, .45), POLIMER = CAT('#5a5c60', .8, .02);
export const TAN = CAT('#b39c73', .7, .05), HIJAU = CAT('#5f654c', .72, .05), ABU = CAT('#7d8284', .5, .4), KUNINGAN = M('brass', hex('#c9a04a'), .35, .6), TEMBAGA = M('brass', hex('#b06a3c'), .4, .5);
export const WALNUT = M('oak', hex('#80543a'), .6), BIRCH = M('oak', hex('#a5652f'), .55), MERAHKAYU = M('oak', hex('#8a3f22'), .5), BAKELIT = CAT('#6d3f2b', .5, .05), KAYUTUA = M('oak', hex('#553320'), .7);
export const LENSA = M('glass', hex('#4d7f93'), .08, .2), KRIM = CAT('#d9d2bd', .6), ZAITUN = CAT('#5c6340', .72, .1), PASIR = CAT('#b7a173', .72, .1);

/** poligon membulat: [[a, b, jari?], …] → titik; tiap sudut punya jari-jari lengkung sendiri */
const lengkungkan = (pts, buka = false) => {
  const N = pts.length, out = [];
  pts.forEach((p, i) => {
    if (!p[2] || (buka && (i === 0 || i === N - 1))) return out.push([p[0], p[1]]);
    const a = pts[(i + N - 1) % N], c = pts[(i + 1) % N], l1 = Math.hypot(p[0] - a[0], p[1] - a[1]), l2 = Math.hypot(c[0] - p[0], c[1] - p[1]);
    const e1 = [(p[0] - a[0]) / l1, (p[1] - a[1]) / l1], e2 = [(c[0] - p[0]) / l2, (c[1] - p[1]) / l2];
    const silang = e1[0] * e2[1] - e1[1] * e2[0], fi = Math.atan2(Math.abs(silang), e1[0] * e2[0] + e1[1] * e2[1]);
    if (fi < .03) return out.push([p[0], p[1]]);
    const t = Math.min(p[2] * Math.tan(fi / 2), .48 * Math.min(l1, l2)), r = t / Math.tan(fi / 2), s = Math.sign(silang), n = p[3] || Math.min(6, Math.max(1, Math.ceil(fi / .42)));
    const m = [p[0] - e1[0] * t, p[1] - e1[1] * t], pusat = [m[0] - e1[1] * r * s, m[1] + e1[0] * r * s];
    for (let k = 0; k <= n; k++) { const u = (s * fi * k) / n, q = [m[0] - pusat[0], m[1] - pusat[1]]; out.push([pusat[0] + q[0] * Math.cos(u) - q[1] * Math.sin(u), pusat[1] + q[0] * Math.sin(u) + q[1] * Math.cos(u)]); }
  });
  return out;
};
const luas = p => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0) / 2;
/** poligon sudut (berlawanan jarum jam) disusutkan b ke dalam; b dikecilkan sendiri kalau ada sisi yang terbalik */
const susutkan = (pts, b0) => {
  const N = pts.length;
  for (let b = b0; b > .2; b *= .8) {
    const o = pts.map((p, i) => {
      const a = pts[(i + N - 1) % N], c = pts[(i + 1) % N], l1 = Math.hypot(p[0] - a[0], p[1] - a[1]), l2 = Math.hypot(c[0] - p[0], c[1] - p[1]);
      const n1 = [-(p[1] - a[1]) / l1, (p[0] - a[0]) / l1], n2 = [-(c[1] - p[1]) / l2, (c[0] - p[0]) / l2], k = b / Math.max(.25, 1 + n1[0] * n2[0] + n1[1] * n2[1]);
      const cembung = n1[0] * n2[1] - n1[1] * n2[0] > 0;
      return [p[0] + (n1[0] + n2[0]) * k, p[1] + (n1[1] + n2[1]) * k, p[2] ? (cembung ? Math.max(p[2] - b, .6) : p[2] + b) : 0];
    });
    if (o.every((p, i) => { const q = o[(i + 1) % N], a = pts[i], c = pts[(i + 1) % N]; return (q[0] - p[0]) * (c[0] - a[0]) + (q[1] - p[1]) * (c[1] - a[1]) > .15 * ((c[0] - a[0]) ** 2 + (c[1] - a[1]) ** 2); })) return o;
  }
  return pts;
};
export const kecil = (w, l, t) => `box(${f(w / 1e3)},${f(l / 1e3)},${f(t / 1e3)})`;
export const busur = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n));

export class Rakitan {
  constructor(kunci) { this.K = new Rakit(kunci); this.bawah = Infinity; this.dMin = Infinity; this.dMaks = -Infinity; this.por = {}; this.ger = {}; this.an = {}; this.tan = {}; this.akhir = [0, 0, 0]; }
  lihat(...z) { this.bawah = Math.min(this.bawah, ...z); }
  jarak(...d) { this.dMin = Math.min(this.dMin, ...d); this.dMaks = Math.max(this.dMaks, ...d); }
  /** bentuk pelat dari siluet samping: tepinya membulat (b = besar lekuk, n = jumlah tingkat). pts [[d, z, jari?], …], w = tebal penuh di x */
  siluet(pts, w, { b = 3, n = 1, x = 0 } = {}) {
    let p = pts.map(([d, z, r]) => [-d, z, r || 0]);
    if (luas(p) < 0) p = p.reverse();
    const s = susutkan(p, b), lapis = [], bx = Math.min(b, w * .48);
    // interpolasi dari poligon susut ke poligon penuh, titik demi titik
    const A = lengkungkan(p.map((q, i) => [q[0], q[1], q[2], 0])), B = lengkungkan(s);
    if (A.length !== B.length) { const C = lengkungkan(s.map((q, i) => [q[0], q[1], p[i][2] ? Math.max(q[2], .6) : 0])); B.length = 0; B.push(...C); }
    const sama = A.length === B.length;
    for (let k = 0; k <= n; k++) { const t = (k / n) * Math.PI / 2, u = 1 - Math.sin(t), v = 1 - Math.cos(t); lapis.push([w / 2 - bx * v, sama ? A.map((q, i) => [q[0] + (B[i][0] - q[0]) * u, q[1] + (B[i][1] - q[1]) * u]) : A]); }
    const tingkat = [...lapis.map(([a, q]) => [a, q]), ...lapis.slice().map(([a, q]) => [-a, q])].sort((a, c) => a[0] - c[0]).filter((q, i, L) => !i || q[0] - L[i - 1][0] > .05);
    return `loft([${tingkat.map(([a, q]) => `(${f((x + a) / 1e3)},${T2(q.map(([y, z]) => [y / 1e3, z / 1e3]))})`).join(',')}]) | rot(90,0,90)`;
  }
  pel(nama, pts, w, bahan, o = {}) {
    this.lihat(...pts.map(p => p[1])); this.jarak(...pts.map(p => p[0]));
    let s = this.siluet(pts, w, o);
    (o.lubang || []).forEach(l => (s += ` | cut(${this.tembus(l)})`));
    (o.potong || []).forEach(l => (s += ` | cut(${l})`));
    (o.tambah || []).forEach(l => (s += ` | add(${l})`));
    this.K.add(nama, s, bahan);
  }
  /** prisma pelat polos (untuk lubang tembus samping) */
  tembus(pts, w = 200, x = 0) { let p = lengkungkan(pts.map(([d, z, r]) => [-d, z, r || 0])); if (luas(p) < 0) p = p.reverse(); return `extrude2d(${T2(p.map(q => [q[0] / 1e3, q[1] / 1e3]))}, z0=${f((x - w / 2) / 1e3)}, z1=${f((x + w / 2) / 1e3)}) | rot(90,0,90)`; }
  /** pita tebal t mengikuti garis samping terbuka: pelindung pelatuk, popor kawat pipih, pegas */
  strip(nama, garis, t, w, bahan, { x = 0 } = {}) {
    const g = lengkungkan(garis, true), sisi = k => g.map((p, i) => { const a = g[Math.max(0, i - 1)], c = g[Math.min(g.length - 1, i + 1)], l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1; return [p[0] - ((c[1] - a[1]) / l) * k, p[1] + ((c[0] - a[0]) / l) * k]; });
    this.lihat(...g.map(p => p[1] - t / 2)); this.jarak(...g.flatMap(p => [p[0] - t / 2, p[0] + t / 2]));
    this.K.add(nama, this.tembus([...sisi(t / 2), ...sisi(-t / 2).reverse()], w, x), bahan);
  }
  kot(nama, w, [d0, d1], [z0, z1], bahan, o = {}) { this.pel(nama, [[d0, z0], [d1, z0], [d1, z1], [d0, z1]], w, bahan, { b: 1.5, ...o }); }
  /** benda bubut searah laras: [[d, r], …] belakang → depan; bor = jari lubang di ujung depan, borB = di belakang */
  lar(nama, st, z, bahan, { x = 0, seg = 18, bor = 0, borB = 0, dalam = 14, potong = [] } = {}) {
    const a = st[0][0], b = st.at(-1)[0]; dalam = Math.min(dalam, (b - a) * .6);
    const p = [borB ? [borB, a + dalam] : null, [borB, a], ...st.map(([d, r]) => [r, d]), [bor, b], bor ? [bor, b - dalam] : null].filter(Boolean);
    if (borB) p.unshift([0, a + dalam]); if (bor) p.push([0, b - dalam]);
    const q = p.filter((v, i) => !i || Math.hypot(v[0] - p[i - 1][0], v[1] - p[i - 1][1]) > .05);
    this.lihat(z - Math.max(...st.map(s => s[1]))); this.jarak(a, b);
    this.K.add(nama, bubutY(q.map(([r, d]) => [r / 1e3, d / 1e3]), x / 1e3, 0, z / 1e3, seg) + potong.map(l => ` | cut(${l})`).join(''), bahan);
  }
  sil(nama, r, d0, d1, z, bahan, o = {}) { this.lar(nama, [[d0, r], [d1, r]], z, bahan, o); }
  /** badan melintang (sumbu x), mis. sekrup, drum samping: pusat (x, d, z) */
  poros(nama, r, l, x, d, z, bahan, seg = 16) { this.lihat(z - r); this.jarak(d - r, d + r); this.K.add(nama, `cyl(${f(r / 1e3)},${f(l / 1e3)},segs=${seg},axis=x) | move(${f(x / 1e3)},${f(-d / 1e3)},${f(z / 1e3)})`, bahan); }
  tegak(nama, r, z0, z1, x, d, bahan, seg = 16) { this.lihat(z0); this.K.add(nama, `cyl(${f(r / 1e3)},${f((z1 - z0) / 1e3)},segs=${seg},axis=z) | move(${f(x / 1e3)},${f(-d / 1e3)},${f((z0 + z1) / 2e3)})`, bahan); }
  /** pipa lewat titik [x, d, z] */
  pip(nama, t, r, bahan, seg = r < 3 ? 6 : r < 8 ? 8 : 12) { this.lihat(...t.map(p => p[2] - r)); this.jarak(...t.flatMap(p => [p[1] - r, p[1] + r])); this.K.add(nama, `tube(${T3(t.map(([x, d, z]) => [x / 1e3, -d / 1e3, z / 1e3]))}, r=${f(r / 1e3)}, segs=${seg})`, bahan); }
  bola(nama, a, b, c, x, d, z, bahan, seg = 12) { this.lihat(z - c); this.jarak(d - b, d + b); this.K.add(nama, `sphere(1,segs=${seg}) | scale(${f(a / 1e3)},${f(b / 1e3)},${f(c / 1e3)}) | move(${f(x / 1e3)},${f(-d / 1e3)},${f(z / 1e3)})`, bahan); }
  /** satu bentuk kecil diulang di [x, d, z] */
  ul(nama, bentuk, t, bahan, putar) { this.K.ulang(nama, bentuk, t.map(([x, d, z]) => [x / 1e3, -d / 1e3, z / 1e3]), bahan, putar); }
  /** semua yang dibuat di dalam fn masuk part r_<id>_* (yang sudah bernama r_… dibiarkan jadi part sendiri) */
  bagian(id, fn) { const { add, ulang } = this.K, K = this.K; K.add = (n, ...a) => add.call(K, n.startsWith('r_') ? n : `r_${id}_${n}`, ...a); K.ulang = (n, ...a) => ulang.call(K, n.startsWith('r_') ? n : `r_${id}_${n}`, ...a); fn(); delete K.add; delete K.ulang; }
  gerak(id, sumbu, a, b, titik, induk) { this.ger[id] = [sumbu, a, b]; if (titik) this.por[id] = titik; if (induk) this.an[id] = induk; }
  kiri(x, d, z) { this.tan.kiri = [x, d, z]; }
  moncong(d, z) { this.akhir = [0, d, z]; }
  /** tengah genggaman tangan kanan kalau bukan di (0, 0): seluruh benda digeser supaya titik ini jadi x = y = 0 */
  pusat(d, z) { this.pg = [d, z]; }

  /* ---------- bagian yang berulang di banyak senjata ---------- */
  /** pelatuk + pelindungnya. d,z = engsel pelatuk; jalur pelindung dari belakang ke depan */
  pelatuk(d, z, bahan, { t = 24, w = 9, jaga = null, tebal = 4.5, lebar = 15, bahanJaga = bahan } = {}) {
    this.strip('r_pelatuk_daun', [[d, z + 3], [d - 1, z - t * .4, 14], [d + t * .22, z - t]], 5.5, w, bahan);
    this.gerak('pelatuk', 'x', 0, .35, [0, d, z]);
    if (jaga) this.strip('pelindung', jaga, tebal, lebar, bahanJaga);
  }
  /** magasin menyapu ke bawah dari (d, z): p = tebal depan-belakang, l = panjang, tekuk = total sudut lengkung ke depan (derajat), miring = sudut awal */
  mag(d, z, p, l, w, bahan, { tekuk = 0, miring = 0, rusuk = 1, alas = 6, n = tekuk ? 6 : 1, id = 'mag', bahanAlas = bahan, melintang = 0, b = 2.5 } = {}) {
    const R = Math.PI / 180, dp = [], bl = []; let c = [d, z], s = miring * R;
    const jalur = [[...c, s]]; for (let k = 0; k < n; k++) { const m = s + (tekuk * R) / n / 2; c = [c[0] + Math.sin(m) * l / n, c[1] - Math.cos(m) * l / n]; s += (tekuk * R) / n; jalur.push([...c, s]); }
    const di = (i, u) => { const [a, q, t] = jalur[i]; return [a + Math.cos(t) * u, q + Math.sin(t) * u]; };
    const pita = (u0, u1, i0 = 0) => [...jalur.map((_, i) => i).slice(i0).map(i => di(i, u0)), ...jalur.map((_, i) => i).slice(i0).reverse().map(i => di(i, u1))];
    this.pel(`r_${id}_badan`, pita(-p / 2, p / 2), w, bahan, { b });
    if (rusuk) this.pel(`r_${id}_rusuk`, pita(-p * .16, p * .1), w + 3, bahan, { b: 1.2 });
    if (melintang) for (let i = 1; i <= melintang; i++) { const k = (i / (melintang + 1)) * n, a = Math.min(n - 1, Math.floor(k)), t = k - a, m = di(a, 0), o = di(a + 1, 0), q = jalur[a][2]; this.K.add(`r_${id}_gelang${i}`, `${kecil(w + 2.4, p * .94, 3.4)} | rot(${f(-q / R)},0,0) | move(0,${f(-(m[0] + (o[0] - m[0]) * t) / 1e3)},${f((m[1] + (o[1] - m[1]) * t) / 1e3)})`, bahan); }
    if (alas) { const [a, q, t] = jalur.at(-1), tt = (u, v) => [a + Math.cos(t) * u + Math.sin(t) * v, q + Math.sin(t) * u - Math.cos(t) * v]; this.pel(`r_${id}_alas`, [tt(-p / 2 - 2, -1), tt(p / 2 + 3, -1), tt(p / 2 + 3, alas), tt(-p / 2 - 2, alas)], w + 3, bahanAlas, { b: 1.5 }); }
    this.gerak(id, 'py', 0, -f((l + 15) / 1e3));
  }
  /** rel bergerigi (dudukan aksesori) di atas ketinggian z */
  rel(nama, d0, d1, z, bahan, { w = 21, t = 9, jarak = 11, x = 0 } = {}) {
    this.pel(nama, [[d0, z - 1], [d1, z - 1], [d1, z + t * .45], [d0, z + t * .45]], w * .8, bahan, { b: 1, x });
    const n = Math.floor((d1 - d0) / jarak), a = (d0 + d1) / 2 - ((n - 1) * jarak) / 2;
    this.ul(nama + '_gigi', kecil(w, jarak * .52, t * .62), Array.from({ length: n }, (_, i) => [x, a + i * jarak, z + t * .7]), bahan);
  }
  /** rel samping/bawah: sisi 'l' | 'r' | 'b' pada pusat (x|z) */
  relSisi(nama, d0, d1, sisi, jauh, z, bahan) {
    const n = Math.floor((d1 - d0) / 11), a = (d0 + d1) / 2 - ((n - 1) * 11) / 2, B = sisi === 'b', s = sisi === 'l' ? -1 : 1;
    this.ul(nama, B ? kecil(20, 6, 6) : kecil(6, 6, 20), Array.from({ length: n }, (_, i) => (B ? [0, a + i * 11, jauh] : [s * jauh, a + i * 11, z])), bahan);
    if (B) this.lihat(jauh - 3);
  }
  /** pejera depan: tiang di atas z setinggi h; jenis 'telinga' | 'gelang' | 'tiang' | 'segitiga' */
  pejera(d, z, h, bahan, jenis = 'telinga', id = 'pejera') {
    if (jenis === 'segitiga') this.pel(id, [[d - 26, z], [d + 8, z], [d + 4, z + h], [d - 6, z + h]], 9, bahan, { b: 1.5 });
    else this.pel(id, [[d - 9, z], [d + 9, z], [d + 6, z + h * .55], [d - 6, z + h * .55]], 13, bahan, { b: 1.5 });
    this.ul(id + '_jarum', kecil(3.4, 4, h * .6), [[0, d, z + h * .72]], bahan);
    if (jenis === 'telinga' || jenis === 'segitiga') this.ul(id + '_telinga', kecil(2.6, 11, h * .62), [[-6.5, d, z + h * .78], [6.5, d, z + h * .78]], bahan, [[0, -14, 0], [0, 14, 0]]);
    if (jenis === 'gelang') this.K.add(id + '_gelang', `torus(${f(h * .42 / 1e3)},.0016,segs=14) | rot(90,0,0) | move(0,${f(-d / 1e3)},${f((z + h * .8) / 1e3)})`, bahan);
  }
  /** pisir belakang: 'daun' (geser bertingkat), 'takik', 'lubang' */
  pisir(d, z, bahan, jenis = 'takik', h = 12) {
    if (jenis === 'daun') { this.pel('pisir_alas', [[d - 28, z - 1], [d + 30, z - 1], [d + 30, z + 6], [d - 20, z + 9], [d - 28, z + 9]], 17, bahan, { b: 1.5 }); this.pel('pisir_daun', [[d - 26, z + 9], [d + 26, z + 6], [d + 26, z + 9], [d - 26, z + 14]], 11, bahan, { b: .8 }); this.kot('pisir_geser', 19, [d - 6, d + 4], [z + 7, z + 13], bahan); }
    else if (jenis === 'lubang') { this.kot('pisir_alas', 16, [d - 14, d + 14], [z - 1, z + h * .4], bahan); this.K.add('pisir_cincin', `torus(${f(h * .4 / 1e3)},.0022,segs=12) | rot(90,0,0) | move(0,${f(-(d - 4) / 1e3)},${f((z + h * .8) / 1e3)})`, bahan); this.ul('pisir_telinga', kecil(2.6, 18, h), [[-8.5, d, z + h * .6], [8.5, d, z + h * .6]], bahan); }
    else this.kot('pisir', 18, [d - 6, d + 6], [z - 1, z + h * .7], bahan, { potong: [`${kecil(4, 30, 6)} | move(0,${f(-d / 1e3)},${f((z + h * .7) / 1e3)})`] });
  }
  /** teropong bidik di sumbu z: r = jari tabung, ob/ok = [jari, panjang] corong depan/belakang, pasak = titik cincin dudukan, dasar = tinggi alas dudukan */
  teropong(d0, d1, z, r, ob, ok, pasak, dasar, bahan = GELAP, { kenop = 1, bahanPasak = bahan } = {}) {
    this.lar('teropong', [[d0, ok[0]], [d0 + ok[1], ok[0]], [d0 + ok[1] + 18, r], [d1 - ob[1] - 26, r], [d1 - ob[1], ob[0]], [d1, ob[0]]], z, bahan, { bor: ob[0] - 2.4, borB: ok[0] - 2.4, dalam: 7, seg: 20 });
    this.sil('teropong_kaca', ob[0] - 2, d1 - 7, d1 - 5, z, LENSA); this.sil('teropong_mata', ok[0] - 2, d0 + 5, d0 + 7, z, LENSA);
    if (kenop) { const m = (d0 + ok[1] + d1 - ob[1]) / 2; this.kot('teropong_rumah', r * 2.1, [m - r, m + r], [z - r * 1.03, z + r * 1.05], bahan, { b: 3 }); this.tegak('teropong_kenop', r * .62, z + r, z + r + 13, 0, m, bahan, 14); this.poros('teropong_kenop2', r * .62, 13, r + 6, m, z, bahan, 14); }
    pasak.forEach((d, i) => { this.sil(`pasak${i}`, r + 3, d - 7, d + 7, z, bahanPasak, { seg: 16 }); this.pel(`pasak_kaki${i}`, [[d - 11, dasar - 1], [d + 11, dasar - 1], [d + 7, z - r * .6], [d - 7, z - r * .6]], 14, bahanPasak, { b: 1.5 }); });
  }
  /** kaki dua terbuka (part r_kaki, engsel di (d, z)); tapak = ketinggian tanah relatif gagang */
  kaki2(d, z, l, bahan, { buka = 105, r = 5.5, maju = 0, lipat = 1.5, ganda = 0, tapak = 12 } = {}) {
    [-1, 1].forEach(s => {
      const a = [s * 9, d, z], b = [s * buka, d + maju, z - l];
      this.pip('r_kaki_batang', [a, b], r, bahan); if (ganda) this.pip('r_kaki_batang', [[s * 9, d - ganda, z - 4], [b[0] * .8 + 2 * s, d + maju * .8, z - l * .8]], r * .7, bahan);
      this.pip('r_kaki_ruas', [[a[0] + (b[0] - a[0]) * .5, a[1] + (b[1] - a[1]) * .5, a[2] + (b[2] - a[2]) * .5], [a[0] + (b[0] - a[0]) * .62, a[1] + (b[1] - a[1]) * .62, a[2] + (b[2] - a[2]) * .62]], r * 1.45, bahan);
      this.kot('r_kaki_tapak', 20, [b[1] - tapak, b[1] + tapak], [z - l - 4, z - l + 3], bahan, { x: b[0] });
    });
    this.kot('r_kaki_engsel', 28, [d - 9, d + 9], [z - 9, z + 9], bahan, { b: 2.5 });
    this.gerak('kaki', 'x', 0, lipat, [0, d, z]);
  }
  /** peredam kilat bercelah */
  celah(nama, r, d0, d1, z, n = 4) { this.ul(nama, `box(${f(r * .5 / 1e3)},${f((d1 - d0) / 1e3)},.0016) | move(0,0,${f(r / 1e3)})`, Array.from({ length: n }, () => [0, (d0 + d1) / 2, z]), HITAM, Array.from({ length: n }, (_, i) => [0, (360 * i) / n + 180 / n, 0])); }
}

/** haluskan titik kabel/selang (Catmull-Rom), n ruas per bagian */
export const lentur = (pts, n = 4) => pts.flatMap((p, i) => { if (i === pts.length - 1) return [p]; const a = pts[Math.max(0, i - 1)], b = pts[i + 1], c = pts[Math.min(pts.length - 1, i + 2)]; return Array.from({ length: n }, (_, k) => { const t = k / n; return p.map((v, j) => .5 * (2 * v + (b[j] - a[j]) * t + (2 * a[j] - 5 * v + 4 * b[j] - c[j]) * t * t + (3 * v - a[j] - 3 * b[j] + c[j]) * t ** 3)); }); });

/** anak part yang paling dalam lebih dulu: formaAktor menghitung posisi relatif satu per satu, jadi induk tidak boleh dipindah sebelum anaknya */
const urutAnak = an => { const dalam = id => (an[id] ? 1 + dalam(an[id]) : 0); return Object.fromEntries(Object.entries(an).sort((a, b) => dalam(b[0]) - dalam(a[0]))); };
/** pabrik kit: daftar(kunci, data, buat). Bentuk dibangun sekali waktu impor untuk tahu tinggi gagang, lalu ditapakkan di z = 0. */
export function pabrik(ASET, DATA) {
  return (kunci, { nama, kelompok, acuan, tahun, p = 0, l = 0, t = 0, halus = 30, tanah = false, ...lain }, buat) => {
    const G = new Rakitan(kunci); buat(G);
    const nyata = (G.dMaks - G.dMin) / 1e3, kk = p && !tanah ? p / nyata : 1, [pd, pz] = G.pg || [0, 0], alas = -G.bawah / 1e3, h = alas + pz / 1e3, E = ([x, d, z]) => [f(x / 1e3), f(z / 1e3 + alas), f(((d - pd) * kk) / 1e3)];
    // panjang disamakan dengan tipe acuan (tarikan kecil searah laras)
    const k = kk;
    if (Math.abs(k - 1) > .11) console.error(`${kunci}: panjang ${nyata.toFixed(3)} vs acuan ${p} (×${k.toFixed(3)})`);
    if (Math.abs(k - 1) > .004) { G.K.isi.forEach(q => { if (q.titik) { q.titik = q.titik.map(([x, y, z]) => [x, y * k, z]); if (!q.putar) q.bentuk += ` | scale(1,${f(k)},1)`; } else if (q.nama) q.bentuk += ` | scale(1,${f(k)},1)`; }); }
    G.K.geser(0, (pd * k) / 1e3, alas);
    DATA[kunci] = { nama, kelompok, acuan, tahun, ukuran: [l, p, t], halus, kotor: 0, poros: Object.fromEntries(Object.entries(G.por).map(([k, v]) => [k, E(v)])), anak: urutAnak(G.an), gerak: G.ger, titik: {},
      ...(tanah ? {} : { tangan: { kanan: [0, f(h), 0], ...(G.tan.kiri ? { kiri: E(G.tan.kiri) } : {}) }, geser: [0, -f(h), 0] }), ...(G.akhir[1] ? { moncong: E(G.akhir) } : {}), ...lain };
    ASET[kunci] = () => G.K.baris;
  };
}
const ASET = {};
export const DATA = {};
const buat = pabrik(ASET, DATA);

/* =====================================================================================================
   2. PISTOL. Rangka: siluet gagang + rangka bawah, geser (slide) atau laras terbuka, pelindung pelatuk, pelat gagang.
   ===================================================================================================== */
const PISTOL = 'Pistol';
/** alur jari di geser: n garis tegak mulai d0 */
export const gerigi = (G, nama, w, d0, n, z0, z1, bahan = HITAM, langkah = 4.2) => G.ul(nama, kecil(w, 1.7, z1 - z0), Array.from({ length: n }, (_, i) => [0, d0 + i * langkah, (z0 + z1) / 2]), bahan);

/* Luger: laras telanjang meruncing, sambungan lutut di belakang dengan dua kenop bulat, gagang sangat miring, pejera berkaki di ujung laras. P 222 */
buat('pistol-lutut-08', { nama: 'Pistol lutut 1908', kelompok: PISTOL, acuan: 'Luger P08', tahun: 1908, p: .222 }, G => {
  G.pel('rangka', [[-52, 44, 6], [-46, 30, 6], [-22, 22, 10], [-44, -52, 6], [-46, -62, 4], [-2, -66, 5], [2, -50, 8], [22, 14, 10], [30, 18], [70, 20, 6], [72, 40], [66, 48], [-40, 48, 6]], 27, BIRU, { b: 4, n: 2 });
  G.pel('gagang_kayu', [[-20, 16, 8], [-39, -50, 5], [-4, -55, 5], [17, 8, 10], [8, 18, 6]], 36, WALNUT, { b: 5, n: 2 });
  G.lar('laras', [[58, 13], [72, 13], [74, 9.5], [150, 7.6], [152, 9.4], [158, 9.4], [158, 7.4], [162, 7.4]], 56, BIRU, { bor: 4.5 });
  G.pel('pejera', [[147, 63], [160, 63], [156, 73, 2], [152, 73, 2]], 4, BIRU, { b: .6 });
  G.pel('penerima', [[-50, 47], [62, 47], [62, 64, 5], [28, 66, 4], [18, 62], [-34, 60, 8], [-56, 54, 5]], 20, BIRU, { b: 3 });
  G.pel('r_kokang_lutut', [[-54, 52, 4], [-22, 58], [20, 58], [20, 70, 4], [-14, 74, 8], [-40, 68, 8], [-56, 60, 4]], 12, BAJA, { b: 2 });
  [-1, 1].forEach(s => G.poros('r_kokang_kenop', 11, 9, s * 13, -20, 66, BIRU, 18)); G.gerak('kokang', 'x', 0, .5, [0, -52, 54]);
  G.pelatuk(38, 24, BAJA, { t: 24, jaga: [[20, 20], [18, -4, 8], [30, -10, 10], [56, -8, 14], [62, 20]] });
  G.poros('r_mag_kenop', 7, 34, 0, -24, -70, WALNUT); G.kot('r_mag_badan', 18, [-38, -8], [-72, -40], BAJA); G.gerak('mag', 'py', 0, -.11);
  G.poros('tuas', 5, 32, 0, -40, 40, BAJA); G.moncong(162, 56); G.kiri(-22, 0, -30); G.pusat(-14, -14);
});

/** rangka + geser pistol otomatis modern. s = { geser:[[d,z,r]…], wG, rangka:[…], wR, bahan, bahanR } */
const otomatis = (G, { geser, wG = 26, rangka, wR = 29, bahan = BIRU, bahanR = bahan, bG = 4, gagang, wP = 36, bahanP = WALNUT, bP = 4 }) => {
  G.pel('r_kokang_geser', geser, wG, bahan, { b: bG, n: 2 }); G.gerak('kokang', 'pz', 0, -.04);
  G.pel('rangka', rangka, wR, bahanR, { b: 4.5, n: 2 });
  if (gagang) { G.pel('gagang', gagang, wP, bahanP, { b: bP, n: 2 }); }
};
const bidik = (G, d0, d1, z, w = 18) => { G.kot('r_kokang_pisir', w, [d0, d0 + 11], [z - 2, z + 6], GELAP, { potong: [`${kecil(3.6, 30, 6)} | move(0,${-(d0 + 5) / 1e3},${(z + 6) / 1e3})`] }); G.pel('r_kokang_pejera', [[d1 - 13, z - 2], [d1, z - 2], [d1 - 1, z + 5.5], [d1 - 5, z + 5.5]], 4, GELAP, { b: .5 }); };
const mulut = (G, d, z, r, bahan = BAJA, rb = 4.8) => G.sil('r_kokang_mulut', r, d - 10, d + .6, z, bahan, { bor: rb });
export const palu = (G, d, z, pts, bahan = BIRU) => { G.pel('r_palu_badan', pts, 8, bahan, { b: 1 }); G.gerak('palu', 'x', 0, -.6, [0, d, z]); };

/* M1911: geser tinggi beratap bulat, pengaman gagang berekor, pelatuk pendek, gagang kayu bermotif belah ketupat dua sekrup, bantalan pegas utama melengkung. P 216 */
buat('pistol-dinas-11', { nama: 'Pistol dinas 1911', kelompok: PISTOL, acuan: 'M1911A1', tahun: 1911, p: .216 }, G => {
  otomatis(G, { bahan: PARKER,
    geser: [[-46, 38], [104, 38], [106, 31], [168, 31, 3], [168, 60, 8], [-46, 60, 5]], wG: 25,
    rangka: [[-62, 33, 4], [-50, 26, 8], [-34, 16, 14], [-38, -10, 20], [-52, -56, 6], [-54, -70, 3], [-6, -73, 3], [20, 12, 6], [26, 22, 4], [104, 22, 5], [106, 38], [-46, 38, 3]], wR: 27,
    gagang: [[-28, 12, 6], [-46, -60, 5], [-12, -64, 5], [12, 8, 6], [2, 14, 5]], wP: 37 });
  G.lar('r_kokang_moncong', [[158, 12.5], [169, 12.5], [169, 9], [170, 9]], 48, BAJA, { bor: 5 }); G.sil('r_kokang_sumbat', 7.5, 160, 169.5, 35, GELAP);
  bidik(G, -44, 162, 60, 16); gerigi(G, 'r_kokang_gerigi', 25.6, -40, 7, 41, 55);
  G.kot('lubang_selongsong', 25.4, [38, 74], [50, 57], GELAP, { b: .6 });
  palu(G, -42, 40, [[-50, 36], [-40, 36], [-46, 56, 2], [-64, 64, 3], [-66, 58, 2], [-54, 50, 3]]);
  G.pelatuk(44, 26, BAJA, { t: 21, jaga: [[22, 14], [24, -2, 8], [34, -8, 8], [62, -8, 10], [68, 22, 4]] });
  G.ul('sekrup', 'cyl(.0042,.0395,segs=10,axis=x)', [[0, -10, 6], [0, -28, -54]], BAJA); G.kot('r_mag_alas', 20, [-48, -10], [-78, -66], BIRU); G.gerak('mag', 'py', 0, -.11);
  G.pel('tuas_geser', [[10, 34], [44, 35], [44, 40], [28, 40], [10, 38]], 31, GELAP, { b: 1 }); G.poros('kancing', 4, 31, 0, 24, 12, GELAP);
  G.moncong(170, 48); G.kiri(-22, 0, -30); G.pusat(-14, -16);
});

/* Mauser C96: gagang bulat "sapu", magasin kotak di depan pelatuk, laras tipis panjang, pisir geser panjang, palu bercincin. P 288 (gagang sampai moncong) */
buat('pistol-gagang-sapu-96', { nama: 'Pistol gagang sapu 1896', kelompok: PISTOL, acuan: 'Mauser C96', tahun: 1896, p: .288 }, G => {
  G.pel('rangka', [[-58, 44, 5], [-52, 32, 8], [-30, 26, 8], [18, 22, 6], [22, 20], [70, 20], [72, -26, 5], [112, -24, 5], [112, 34, 4], [100, 48], [-54, 48, 4]], 25, BIRU, { b: 2.5 });
  G.ul('panel', kecil(26, 26, 32), [[0, 92, 2]], GELAP); G.ul('panel_b', kecil(26, 46, 9), [[0, -8, 37], [0, 48, 36]], GELAP);
  G.pel('gagang_kayu', [[-26, 30, 8], [-34, 6, 20], [-50, -34, 14], [-62, -68, 12], [-34, -80, 14], [-20, -58, 14], [-6, -20, 20], [6, 22, 8]], 36, WALNUT, { b: 14, n: 3 });
  G.pip('tali_gagang', [[-9, -46, -66], [-9, -46, -86], [9, -46, -86], [9, -46, -66]], 2.4, BIRU);
  G.kot('penerima', 21, [-58, 112], [47, 61], BIRU, { b: 2.5 }); G.kot('r_kokang_baut', 17, [-74, -48], [50, 60], BAJA, { b: 2 }); G.ul('r_kokang_sayap', kecil(27, 9, 9), [[0, -68, 56]], BIRU); G.gerak('kokang', 'pz', 0, -.04);
  G.lar('laras', [[108, 12], [120, 11], [128, 8.6], [206, 7], [214, 7]], 54, BIRU, { bor: 4.2 }); G.pel('pejera', [[200, 59], [213, 59], [210, 68, 2], [205, 68, 2]], 4, BIRU, { b: .6 });
  G.pel('pisir', [[2, 60], [82, 60], [82, 65], [8, 72, 3], [2, 70]], 12, BIRU, { b: 1.5 }); G.kot('pisir_geser', 17, [32, 44], [63, 72], BAJA);
  palu(G, -52, 40, [[-56, 40], [-46, 42], [-50, 56, 3], [-58, 68, 4], [-70, 64, 4], [-68, 54, 4]]); G.poros('palu_lubang', 3.2, 9.5, 0, -61, 60, HITAM, 10);
  G.pelatuk(42, 24, BAJA, { t: 22, jaga: [[22, 24], [20, 2, 8], [32, -6, 10], [58, -4, 10], [70, 8, 4]] });
  G.kot('alas_magasin', 27, [70, 114], [-31, -24], BIRU); G.moncong(214, 54); G.kiri(-24, 0, -34); G.pusat(-24, -18);
});

/** revolver: silinder putar (r_silinder), rangka terbuka di atasnya, palu berekor, batang ejektor atau rusuk laras */
const silinderPeluru = (G, d0, d1, z, r, n, bahan = BIRU, alur = 1) => {
  const lub = Array.from({ length: n }, (_, i) => { const a = (i * 2 * Math.PI) / n; return `cyl(${f(r * .24 / 1e3)},.012,segs=10,axis=y) | move(${f(Math.sin(a) * r * .63 / 1e3)},${f(-d1 / 1e3)},${f((z + Math.cos(a) * r * .63) / 1e3)})`; });
  const al = alur ? Array.from({ length: n }, (_, i) => { const a = ((i + .5) * 2 * Math.PI) / n; return `cyl(${f(r * .2 / 1e3)},${f((d1 - d0) * .62 / 1e3)},segs=8,axis=y) | move(${f(Math.sin(a) * r * 1.08 / 1e3)},${f(-(d1 - (d1 - d0) * .25) / 1e3)},${f((z + Math.cos(a) * r * 1.08) / 1e3)})`; }) : [];
  G.lar('r_silinder_badan', [[d0, r * .94], [d0 + 2, r], [d1 - 2, r], [d1, r * .94]], z, bahan, { potong: [...lub, ...al], seg: 24 });
  G.ul('r_silinder_pantek', kecil(3, 6, 2.5), Array.from({ length: n }, (_, i) => [0, d0 + 7, z]), HITAM, Array.from({ length: n }, (_, i) => [0, (360 * i) / n + 180 / n, 0])); G.K.isi.at(-1).bentuk = `${kecil(3, 6, 2)} | move(0,0,${f(r / 1e3)})`;
  G.gerak('silinder', 'z', 0, 6.2832, [0, (d0 + d1) / 2, z]);
};
/* Webley Mk VI: patah ke bawah di depan silinder, laras segi delapan beralur bidik tinggi, sanggurdi kunci di belakang silinder, gagang paruh burung, gelang tali. P 286 */
buat('revolver-patah-15', { nama: 'Revolver patah 1915', kelompok: PISTOL, acuan: 'Webley Mk VI', tahun: 1915, p: .286 }, G => {
  G.pel('rangka', [[-37, 24, 8], [-30, 12, 10], [-31, -6, 16], [-50, -50, 14], [-58, -66, 5], [-26, -74, 6], [-8, -46, 16], [8, 0, 18], [26, 10, 6], [92, 14, 5], [98, 30, 4], [92, 34], [28, 34], [28, 64, 3], [8, 64, 8], [-6, 48, 14], [-24, 36, 12]], 25, BIRU, { b: 4, n: 2, lubang: [[[30, 26], [84, 26], [84, 60], [30, 60]]] });
  G.pel('gagang', [[-28, 6, 6], [-26, -8, 14], [-46, -52, 10], [-52, -64, 5], [-28, -70, 6], [-12, -44, 14], [6, 0, 14], [-4, 14, 6]], 37, WALNUT, { b: 7, n: 2 });
  G.pip('gelang_tali', [[-8, -41, -60], [-7, -43, -79], [7, -43, -79], [8, -41, -60]], 2.4, BIRU);
  silinderPeluru(G, 33, 82, 44, 22, 6);
  G.pel('jembatan', [[18, 62], [96, 62], [96, 72, 3], [30, 74, 4], [18, 72, 3]], 14, BIRU, { b: 2 });
  G.pel('laras_bawah', [[84, 22, 5], [106, 18, 8], [120, 38, 8], [212, 44, 3], [212, 48], [84, 48]], 13, BIRU, { b: 2 });
  G.lar('laras', [[84, 12.5], [104, 11], [226, 10]], 55, BIRU, { bor: 5.8, seg: 8 }); G.pel('rusuk', [[90, 64], [226, 62], [226, 68], [90, 71]], 7, BIRU, { b: 1 }); G.pel('pejera', [[196, 66], [226, 66], [222, 78, 3], [212, 78, 6]], 4, BIRU, { b: .6 });
  G.pel('sanggurdi', [[14, 40], [24, 40], [26, 76, 3], [12, 76, 3]], 30, BAJA, { b: 2 }); G.poros('engsel', 6, 28, 0, 98, 22, BAJA);
  palu(G, -12, 44, [[-18, 40], [-6, 44], [-6, 64, 3], [-26, 76, 5], [-34, 72, 3], [-20, 60, 5]]);
  G.pelatuk(44, 14, BAJA, { t: 24, jaga: [[16, 8], [18, -12, 10], [32, -18, 10], [60, -14, 12], [68, 12]] });
  G.moncong(226, 55); G.kiri(-22, 0, -30); G.pusat(-12, -22);
});
/* Nagant M1895: silinder panjang polos menempel pangkal laras, laras tipis bertangga, batang ejektor di samping kanan, gagang bulat pendek. P 235 */
buat('revolver-dinas-95', { nama: 'Revolver dinas 1895', kelompok: PISTOL, acuan: 'Nagant M1895', tahun: 1895, p: .235 }, G => {
  G.pel('rangka', [[-32, 26, 8], [-26, 12, 10], [-27, -2, 12], [-44, -40, 14], [-46, -54, 5], [-18, -58, 6], [-4, -34, 14], [12, 6, 16], [28, 12, 6], [92, 14, 5], [96, 64, 4], [22, 68, 5], [6, 60, 10], [-6, 44, 12], [-20, 36, 10]], 24, BIRU, { b: 4, n: 2, lubang: [[[31, 22], [84, 22], [84, 60], [31, 60]]] });
  G.pel('gagang', [[-24, 4, 6], [-22, -8, 12], [-40, -40, 10], [-42, -50, 5], [-20, -53, 6], [-8, -32, 14], [7, 2, 14], [-2, 14, 6]], 35, WALNUT, { b: 7, n: 2 });
  silinderPeluru(G, 33, 82, 42, 20, 7);
  G.lar('laras', [[94, 12], [106, 12], [112, 9], [196, 7.4], [196, 7.8], [200, 7.8]], 53, BIRU, { bor: 4.4 }); G.pel('pejera', [[184, 58], [199, 58], [197, 70, 5], [193, 70, 3]], 4, BIRU, { b: .6 });
  G.pip('ejektor', [[15, 40, 40], [15, 128, 40]], 3, BAJA); G.sil('ejektor_kepala', 5, 126, 136, 40, BAJA, { x: 15 }); G.pel('pintu', [[14, 22, 4], [32, 22, 4], [32, 50, 6], [14, 50, 6]], 5, BAJA, { x: 14, b: 1 });
  palu(G, -8, 44, [[-14, 40], [-2, 44], [0, 66, 3], [-22, 76, 5], [-30, 72, 3], [-16, 58, 5]]); G.pip('gelang_tali', [[-8, -32, -55], [-6, -33, -66], [6, -33, -66], [8, -32, -55]], 2.4, BIRU);
  G.pelatuk(44, 14, BAJA, { t: 22, jaga: [[16, 8], [20, -10, 10], [32, -15, 10], [56, -12, 14], [64, 12]] });
  G.moncong(200, 53); G.kiri(-22, 0, -26); G.pusat(-9, -18);
});

/* TT-33: siluet lurus kotak, gerigi tegak berselang lebar-sempit, gagang hampir tegak dengan pelat hitam beralur mendatar. P 194 */
buat('pistol-lurus-33', { nama: 'Pistol lurus 1933', kelompok: PISTOL, acuan: 'TT-33', tahun: 1933, p: .194 }, G => {
  otomatis(G, { geser: [[-46, 38], [100, 38], [102, 30], [145, 30, 3], [145, 60, 7], [-46, 60, 5]], wG: 23,
    rangka: [[-52, 36, 4], [-46, 24, 6], [-34, 14, 10], [-38, -56, 4], [-38, -62, 3], [8, -65, 3], [18, 10, 6], [26, 20, 4], [100, 20, 4], [101, 38], [-46, 38]], wR: 24,
    gagang: [[-29, 10, 5], [-32, -54, 4], [1, -56, 4], [11, 6, 5]], wP: 34, bahanP: POLIMER, bP: 3 });
  gerigi(G, 'gagang_alur', 35, -24, 7, -46, -4, HITAM, 4.6); gerigi(G, 'r_kokang_gerigi', 23.7, -40, 5, 40, 55, HITAM, 6);
  G.lar('r_kokang_moncong', [[136, 11], [146, 11], [146, 8], [148, 8]], 49, BAJA, { bor: 4.2 }); G.sil('r_kokang_sumbat', 6.5, 138, 146, 35, GELAP); bidik(G, -44, 140, 60, 14);
  palu(G, -40, 42, [[-48, 38], [-38, 38], [-44, 56, 3], [-54, 58, 4], [-56, 48, 4]]); G.kot('lubang_selongsong', 23.4, [36, 68], [49, 56], GELAP, { b: .6 });
  G.pelatuk(42, 24, BAJA, { t: 20, jaga: [[18, 12], [21, -4, 8], [32, -9, 8], [58, -8, 10], [64, 20]] });
  G.kot('r_mag_alas', 21, [-38, 10], [-71, -62], BIRU); G.gerak('mag', 'py', 0, -.11); G.poros('gelang', 4, 28, 0, -34, -58, BAJA, 10); G.moncong(148, 49); G.kiri(-22, 0, -30); G.pusat(-11, -16);
});

/* Walther P38: geser terpotong di atas laras sehingga laras telanjang, pejera di laras, gagang bakelit cokelat beralur, palu cincin. P 216 */
buat('pistol-laras-terbuka-38', { nama: 'Pistol laras terbuka 1938', kelompok: PISTOL, acuan: 'Walther P38', tahun: 1938, p: .216 }, G => {
  otomatis(G, { geser: [[-50, 38], [96, 38], [98, 44], [90, 50, 6], [44, 52, 4], [38, 62, 5], [-50, 62, 6]], wG: 27,
    rangka: [[-58, 38, 4], [-48, 26, 8], [-32, 14, 14], [-44, -50, 10], [-46, -66, 4], [0, -69, 4], [2, -50, 10], [20, 8, 8], [28, 20, 4], [92, 20, 6], [100, 40, 4], [-50, 40]], wR: 28,
    gagang: [[-26, 12, 8], [-40, -58, 6], [-6, -62, 6], [12, 6, 8], [2, 16, 5]], wP: 38, bahanP: BAKELIT, bP: 6 });
  G.lar('laras', [[40, 9], [96, 9], [98, 11], [112, 9.6], [164, 8.4], [166, 8.4]], 54, BIRU, { bor: 4.5 }); G.pel('pejera', [[150, 60], [165, 60], [161, 71, 2], [156, 71, 3]], 4, BIRU, { b: .6 });
  G.kot('r_kokang_pisir', 16, [-44, -34], [60, 68], GELAP); gerigi(G, 'r_kokang_gerigi', 27.6, -44, 6, 42, 57);
  [6, -8, -22, -36, -50].forEach((z, i) => G.pel(`gagang_alur${i}`, [[-22 - i * 3.6, z - 1], [8 - i * 3.6, z - 2], [8 - i * 3.6, z], [-22 - i * 3.6, z + 1]], 38.6, HITAM, { b: .3 }));
  palu(G, -44, 42, [[-52, 38], [-40, 40], [-46, 58, 3], [-60, 64, 5], [-64, 54, 5]]); G.pel('tuas_aman', [[-36, 44], [-26, 44], [-24, 54, 3], [-36, 54, 3]], 32, BAJA, { b: 1 });
  G.pelatuk(44, 22, BAJA, { t: 22, jaga: [[20, 12], [22, -6, 10], [34, -12, 10], [58, -10, 14], [66, 20]] });
  G.kot('r_mag_alas', 22, [-46, 2], [-75, -67], BIRU); G.gerak('mag', 'py', 0, -.11); G.moncong(166, 54); G.kiri(-23, 0, -30); G.pusat(-13, -18);
});

/* Makarov: kecil, laras tetap di dalam geser meruncing, gagang bakelit merah-cokelat satu lembar dengan sekrup di belakang, pelindung pelatuk bulat. P 161 */
buat('pistol-saku-51', { nama: 'Pistol saku 1951', kelompok: PISTOL, acuan: 'Makarov PM', tahun: 1951, p: .161 }, G => {
  otomatis(G, { geser: [[-46, 36], [70, 36], [110, 38, 6], [113, 44, 4], [113, 56, 6], [-46, 60, 5]], wG: 24, bG: 5,
    rangka: [[-52, 34, 4], [-44, 22, 8], [-30, 12, 12], [-34, -44, 8], [-34, -52, 4], [10, -55, 4], [18, 8, 8], [26, 20], [72, 20, 5], [76, 36], [-46, 36]], wR: 24,
    gagang: [[-34, 14, 8], [-38, -46, 6], [4, -50, 6], [15, 4, 8], [4, 16, 6]], wP: 34, bahanP: BAKELIT, bP: 6 });
  mulut(G, 113, 49, 8); bidik(G, -44, 106, 58, 14); gerigi(G, 'r_kokang_gerigi', 24.6, -40, 7, 39, 53); G.kot('lubang_selongsong', 24.4, [28, 56], [48, 55], GELAP, { b: .6 });
  palu(G, -42, 40, [[-50, 36], [-38, 38], [-44, 54, 3], [-54, 58, 4], [-58, 50, 4]]); G.pel('r_kokang_aman', [[-38, 44], [-24, 47], [-24, 52], [-38, 52]], 29, BAJA, { b: 1 });
  G.pelatuk(40, 22, BAJA, { t: 20, tebal: 5, jaga: [[17, 14], [22, -3, 8], [32, -9, 12], [56, -8, 16], [62, 20]] });
  G.kot('r_mag_alas', 21, [-34, 20], [-60, -53], BIRU); G.gerak('mag', 'py', 0, -.1); G.moncong(114, 49); G.kiri(-21, 0, -26); G.pusat(-10, -14);
});

/* Beretta 92: geser terbuka di atas dengan laras kelihatan, pelindung pelatuk bersudut depan, gagang tebal, tuas aman di geser. P 217 */
buat('pistol-geser-terbuka-76', { nama: 'Pistol geser terbuka 1976', kelompok: PISTOL, acuan: 'Beretta 92 / M9', tahun: 1976, p: .217 }, G => {
  otomatis(G, { bahan: GELAP, geser: [[-52, 38], [162, 38, 3], [162, 60, 4], [146, 60, 4], [140, 48, 4], [52, 48, 4], [44, 62, 5], [-52, 62, 6]], wG: 28,
    rangka: [[-60, 36, 4], [-48, 24, 10], [-32, 12, 14], [-46, -56, 12], [-46, -68, 4], [4, -72, 4], [4, -54, 10], [22, 8, 8], [28, 20, 4], [116, 20, 8], [122, 38], [-52, 38]], wR: 31,
    gagang: [[-26, 10, 8], [-42, -60, 6], [-2, -64, 6], [14, 6, 8], [4, 16, 6]], wP: 39, bahanP: POLIMER, bP: 5 });
  G.lar('laras', [[44, 9], [162, 8.4], [165, 8.4]], 53, BAJA, { bor: 4.7 }); G.kot('r_kokang_pisir', 18, [-46, -36], [60, 67], GELAP); G.pel('r_kokang_pejera', [[146, 58], [160, 58], [157, 66], [152, 66]], 4, GELAP, { b: .5 });
  gerigi(G, 'r_kokang_gerigi', 28.6, -46, 7, 41, 56); G.sil('r_kokang_sumbat', 6, 154, 163, 41, BAJA); G.ul('sekrup', 'cyl(.004,.0415,segs=10,axis=x)', [[0, -12, 2], [0, -26, -52]], BAJA);
  palu(G, -44, 42, [[-52, 38], [-42, 38], [-48, 58, 3], [-62, 62, 5], [-64, 52, 4]]); G.pel('r_kokang_aman', [[-34, 46], [-20, 48], [-20, 54], [-34, 55]], 34, GELAP, { b: 1 });
  G.pelatuk(46, 22, GELAP, { t: 23, jaga: [[22, 10], [24, -8, 10], [34, -13, 8], [68, -13, 6], [73, 0], [68, 20]] });
  G.kot('r_mag_alas', 24, [-46, 8], [-78, -70], GELAP); G.gerak('mag', 'py', 0, -.12); G.moncong(165, 53); G.kiri(-23, 0, -30); G.pusat(-13, -18);
});

/* Glock 17: geser kotak persis, rangka polimer satu badan dengan gagang bertakik jari, pelindung pelatuk kotak, tanpa palu. P 204 */
buat('pistol-polimer-82', { nama: 'Pistol polimer 1982', kelompok: PISTOL, acuan: 'Glock 17', tahun: 1982, p: .204 }, G => {
  otomatis(G, { bahan: GELAP, bahanR: POLIMER, geser: [[-48, 36], [154, 36, 2], [154, 61, 4], [-48, 61, 3]], wG: 27, bG: 3.5,
    rangka: [[-56, 34, 5], [-46, 24, 8], [-34, 10, 14], [-52, -50, 10], [-54, -66, 4], [-8, -72, 4], [-4, -58, 5], [2, -44, 6], [2, -34, 5], [9, -20, 6], [8, -10, 5], [18, 8, 8], [26, 20, 4], [148, 20, 4], [150, 36], [-48, 36]], wR: 31 });
  mulut(G, 154, 50, 8.5, GELAP); G.sil('r_kokang_sumbat', 5, 146, 154.6, 39, HITAM); bidik(G, -46, 148, 61, 19); gerigi(G, 'r_kokang_gerigi', 27.6, -42, 7, 40, 57); G.kot('lubang_selongsong', 27.4, [36, 68], [50, 59], HITAM, { b: .6 });
  G.ul('bintik', kecil(32.4, 26, 1.6), [-8, -16, -24, -32, -40, -48, -56].map(z => [0, -16 + z * .27, z]), HITAM); G.relSisi('rel', 104, 146, 'b', 20, 0, POLIMER);
  G.pelatuk(46, 22, GELAP, { t: 22, jaga: [[20, 10], [23, -8, 8], [32, -14, 6], [70, -12, 4], [74, 4, 4], [72, 20]], bahanJaga: POLIMER, tebal: 5.5 });
  G.kot('r_mag_alas', 27, [-56, -4], [-79, -69], POLIMER, { b: 2.5 }); G.gerak('mag', 'py', 0, -.12); G.poros('kancing', 3.4, 33, 0, 26, 26, GELAP, 10); G.moncong(155, 50); G.kiri(-24, 0, -30); G.pusat(-14, -18);
});

/* Desert Eagle: sangat besar, laras tetap segitiga-trapesium dengan rel di atas, moncong lubang besar, geser cuma separuh belakang. P 270 */
buat('pistol-raksasa-83', { nama: 'Pistol raksasa 1983', kelompok: PISTOL, acuan: 'Desert Eagle .50', tahun: 1983, p: .27 }, G => {
  otomatis(G, { bahan: BAJA, geser: [[-56, 38], [204, 38, 2], [206, 46], [66, 46], [60, 74, 6], [-56, 74, 6]], wG: 32, bG: 4,
    rangka: [[-66, 38, 5], [-54, 26, 10], [-36, 12, 14], [-52, -60, 10], [-54, -74, 4], [6, -78, 4], [6, -58, 10], [24, 8, 8], [32, 18, 4], [150, 18, 8], [156, 38], [-56, 38]], wR: 34,
    gagang: [[-30, 10, 8], [-48, -66, 6], [0, -70, 6], [16, 6, 8], [6, 16, 6]], wP: 43, bahanP: POLIMER, bP: 6 });
  G.K.add('laras', `extrude2d([(-.016,.046),(.016,.046),(.0145,.062),(.008,.077),(-.008,.077),(-.0145,.062)], z0=.062, z1=.204) | cut(cyl(.0068,.04,segs=16) | move(0,.06,.204)) | rot(90,0,0)`, BAJA);
  G.rel('rel_laras', 76, 190, 76, BAJA, { w: 15, t: 6, jarak: 14 }); G.pel('pejera', [[186, 76], [202, 76], [200, 86], [192, 86]], 5, GELAP, { b: .6 }); G.kot('r_kokang_pisir', 20, [-50, -38], [72, 81], GELAP);
  gerigi(G, 'r_kokang_gerigi', 32.6, -48, 7, 44, 66, HITAM, 4.6); G.pel('r_kokang_aman', [[-30, 52], [-14, 54], [-14, 60], [-30, 62]], 40, GELAP, { b: 1 });
  palu(G, -48, 44, [[-58, 38], [-46, 40], [-52, 64, 3], [-68, 72, 5], [-70, 62, 4]], GELAP);
  G.pelatuk(50, 22, GELAP, { t: 25, tebal: 6, jaga: [[25, 8], [28, -12, 10], [40, -18, 8], [78, -16, 6], [82, 0], [78, 18]], bahanJaga: BAJA });
  G.kot('r_mag_alas', 27, [-54, 10], [-85, -76], GELAP); G.gerak('mag', 'py', 0, -.13); G.moncong(204, 60); G.kiri(-26, 0, -32); G.pusat(-14, -20);
});

/* SIG P320 / M17: geser miring tepi atas, gerigi depan-belakang, rangka polimer cokelat pasir, rel bawah, pelat bidik optik kecil. P 203 */
buat('pistol-modular-17', { nama: 'Pistol modular 2017', kelompok: PISTOL, acuan: 'SIG P320 / M17', tahun: 2017, p: .203 }, G => {
  otomatis(G, { bahan: TAN, geser: [[-48, 38], [152, 38, 2], [152, 52, 3], [142, 65, 6], [-48, 65, 4]], wG: 27, bG: 6,
    rangka: [[-60, 36, 5], [-48, 26, 8], [-34, 10, 16], [-50, -52, 10], [-50, -66, 4], [-2, -70, 4], [0, -52, 12], [20, 8, 10], [28, 22, 4], [146, 22, 5], [150, 38], [-48, 38]], wR: 32 });
  mulut(G, 152, 51, 8.5, GELAP); G.sil('r_kokang_sumbat', 5, 146, 152.6, 41, GELAP); bidik(G, -20, 146, 64, 18); gerigi(G, 'r_kokang_gerigi', 27.6, -42, 6, 42, 60, GELAP); gerigi(G, 'r_kokang_gerigi_depan', 27.6, 112, 5, 42, 58, GELAP); G.kot('lubang_selongsong', 27.4, [36, 68], [52, 62], HITAM, { b: .6 });
  G.pel('gagang_kasar', [[-34, -4, 8], [-44, -58, 5], [-8, -61, 5], [10, -4, 8]], 33.5, CAT('#8f7a56', .85), { b: 3 }); G.kot('pelat_optik', 22, [-46, -24], [64, 67], GELAP); G.relSisi('rel', 100, 144, 'b', 22, 0, TAN);
  G.pelatuk(46, 24, GELAP, { t: 23, jaga: [[20, 10], [23, -7, 8], [32, -13, 6], [68, -12, 6], [73, 2, 4], [70, 22]], bahanJaga: TAN, tebal: 5.5 }); G.pel('tuas_geser', [[2, 32], [34, 33], [34, 38], [2, 37]], 35, GELAP, { b: 1 });
  G.kot('r_mag_alas', 27, [-51, 2], [-79, -67], GELAP, { b: 2.5 }); G.gerak('mag', 'py', 0, -.12); G.moncong(153, 51); G.kiri(-24, 0, -30); G.pusat(-13, -18);
});

/* Pindad G2: turunan pistol geser baja klasik: rangka baja, gagang karet berjari, palu cincin, ekor berang-berang, geser bersudut di depan, rel pendek. P ±211 (perkiraan dari laras 114 mm) */
buat('pistol-dinas-nusantara-09', { nama: 'Pistol dinas Indonesia 2009', kelompok: PISTOL, acuan: 'Pindad G2 Combat', tahun: 2009, p: .211 }, G => {
  otomatis(G, { bahan: GELAP, geser: [[-46, 38], [150, 38, 3], [155, 46, 4], [150, 61, 7], [112, 63, 5], [-46, 63, 5]], wG: 25, bG: 5,
    rangka: [[-70, 38, 4], [-56, 30, 8], [-36, 16, 14], [-36, -10, 20], [-46, -56, 8], [-46, -68, 4], [2, -71, 4], [18, 10, 8], [26, 22, 4], [140, 22, 6], [148, 38], [-46, 38]], wR: 29,
    gagang: [[-32, 10, 8], [-40, -60, 6], [-3, -63, 5], [3, -46, 5], [1, -36, 4], [8, -22, 5], [6, -12, 4], [14, 6, 6], [4, 14, 5]], wP: 38, bahanP: POLIMER, bP: 6 });
  G.lar('r_kokang_moncong', [[142, 10], [154, 10], [154, 8], [156, 8]], 51, BAJA, { bor: 4.6 }); bidik(G, -44, 146, 62, 18); gerigi(G, 'r_kokang_gerigi', 25.6, -40, 8, 42, 58); gerigi(G, 'r_kokang_gerigi_depan', 25.6, 116, 5, 42, 56); G.kot('lubang_selongsong', 25.4, [36, 70], [51, 60], BAJA, { b: .6 });
  palu(G, -42, 42, [[-50, 38], [-40, 38], [-46, 56, 3], [-60, 62, 5], [-62, 53, 4]]); G.relSisi('rel', 104, 138, 'b', 21, 0, GELAP); G.pel('tuas_aman', [[-44, 32], [-24, 32], [-22, 38], [-44, 38]], 33, GELAP, { b: 1 });
  G.pelatuk(44, 24, BAJA, { t: 22, jaga: [[20, 12], [23, -6, 10], [34, -12, 10], [62, -11, 12], [70, 22]] }); G.kot('r_mag_alas', 24, [-47, 7], [-78, -69], GELAP); G.gerak('mag', 'py', 0, -.12); G.moncong(156, 51); G.kiri(-23, 0, -30); G.pusat(-13, -16);
});

/* Pistol suar: laras kuningan gemuk pendek kaliber 26 mm, patah ke bawah (r_laras), gagang kayu bulat, palu besar. P 230 */
buat('pistol-suar-30', { nama: 'Pistol suar 1930', kelompok: PISTOL, acuan: 'pistol suar 26,5 mm', tahun: 1930, p: .23 }, G => {
  G.pel('rangka', [[-46, 40, 8], [-40, 22, 12], [-32, 4, 12], [-50, -46, 10], [-52, -58, 5], [-14, -62, 6], [0, -30, 14], [16, 10, 10], [28, 18, 5], [66, 16, 6], [70, 34], [22, 36], [22, 74, 8], [-6, 74, 10], [-30, 62, 12]], 27, PARKER, { b: 5, n: 2 });
  G.pel('gagang', [[-30, 8, 6], [-29, -6, 12], [-46, -46, 8], [-47, -54, 5], [-17, -57, 6], [-5, -28, 14], [11, 6, 10], [0, 16, 6]], 38, WALNUT, { b: 8, n: 2 });
  G.lar('r_laras_tabung', [[24, 22], [40, 22], [42, 20], [160, 18.5], [162, 21], [174, 21], [176, 19]], 56, KUNINGAN, { bor: 15, dalam: 50, seg: 24 }); G.pel('r_laras_engsel', [[44, 22, 6], [72, 22, 8], [84, 42], [44, 42]], 18, PARKER, { b: 3 }); G.gerak('laras', 'x', 0, .8, [0, 62, 24]);
  G.poros('engsel', 6, 32, 0, 62, 24, BAJA); G.pel('r_laras_pejera', [[160, 74], [174, 74], [172, 84, 2], [166, 84, 2]], 5, KUNINGAN, { b: .8 });
  palu(G, -12, 52, [[-20, 46], [-6, 48], [-6, 72, 4], [-28, 88, 6], [-40, 82, 5], [-24, 68, 6]], PARKER); G.pip('gelang_tali', [[-9, -36, -58], [-7, -37, -72], [7, -37, -72], [9, -36, -58]], 2.6, PARKER);
  G.pelatuk(42, 18, BAJA, { t: 24, w: 10, jaga: [[14, 8], [17, -10, 10], [28, -17, 10], [56, -14, 12], [62, 18]] }); G.moncong(176, 56); G.kiri(-24, 0, -30); G.pusat(-13, -20);
});

/* =====================================================================================================
   3. PISTOL MITRALIUR. z = 0 gagang; sumbu laras di z ≈ 60–75. popor kayu = siluet tebal bertepi bulat besar.
   ===================================================================================================== */
const PM = 'Pistol mitraliur';
/** popor kayu/polimer bertepi bulat + pelat alas popor. pts siluet penuh; alasnya di sisi d terkecil */
export const popor = (G, nama, pts, w, bahan, { b = 12, n = 3, pelat = GELAP, lubang = [], bagian = '' } = {}) => {
  G.pel(`${bagian}${nama}`, pts, w, bahan, { b, n, lubang });
  if (pelat) { const kiri = pts.filter(p => p[0] < Math.min(...pts.map(q => q[0])) + 22).sort((a, c) => a[1] - c[1]), a = kiri[0], c = kiri.at(-1); G.pel(`${bagian}${nama}_alas`, [[a[0] - 5, a[1] - 1, 4], [a[0] + 5, a[1] - 2], [c[0] + 5, c[1] + 1], [c[0] - 5, c[1] + .5, 4]], w * .96, pelat, { b: 5, n: 2 }); }
};
/** gagang pistol mandiri: puncak di (d, z), miring ke belakang m mm, tinggi t */
export const gagangPistol = (G, d, z, t, bahan, { m = 26, p = 38, w = 33, jari = 0, b = 8, nama = 'gagang' } = {}) => {
  const dpn = jari ? [[d - m + p * .5 + 2, z - t + 6, 6], ...busur(jari - 1, u => u).flatMap((u, i) => { const v = .82 - u * .5, x = d - m * v + p * .5; return [[x + 3, z - t * v - 3, 4], [x - 2, z - t * v + 5, 4]]; })] : [[d - m + p * .5, z - t + 4, 7]];
  G.pel(nama, [[d - p * .5, z, 4], [d - m * .45 - p * .5, z - t * .45, 14], [d - m - p * .5, z - t + 2, 6], [d - m + p * .5 - 6, z - t - 2, 5], ...dpn, [d + p * .5, z - 4, 8], [d + p * .5 + 4, z]], w, bahan, { b, n: 2 });
};
/** lubang pendingin selubung laras: baris lubang bulat/lonjong hitam sekeliling */
export const lubangSelubung = (G, nama, r, d0, d1, z, baris, n, { l = 9, w = 6 } = {}) => {
  const t = [], q = []; for (let i = 0; i < n; i++) for (let k = 0; k < baris; k++) { t.push([0, d0 + ((i + .5) * (d1 - d0)) / n, z]); q.push([0, (360 * (k + .5)) / baris, 0]); }
  G.ul(nama, `cyl(${f(w / 2e3)},.0024,segs=8) | scale(1,${f(l / w)},1) | move(0,0,${f((r - .5) / 1e3)})`, t, HITAM, q);
};

/* MP 18: selubung laras berlubang besar, popor kayu senapan penuh, magasin siput di sisi kiri, tabung penerima bulat. P 832 */
buat('pistol-mitraliur-18', { nama: 'Pistol mitraliur 1918', kelompok: PM, acuan: 'MP 18', tahun: 1918, p: .832 }, G => {
  popor(G, 'popor', [[-300, 36, 8], [-292, -78, 10], [-190, -44, 60], [-60, -4, 40], [-10, -12, 20], [30, 8, 20], [200, 10, 14], [218, 22, 12], [214, 42], [-30, 44, 14], [-70, 42, 40], [-150, 36, 40]], 46, WALNUT);
  G.lar('penerima', [[-62, 14], [-56, 21], [214, 21]], 58, BIRU); G.sil('selubung', 21, 214, 500, 58, BIRU, { seg: 20, bor: 15 }); G.sil('laras', 9, 230, 512, 58, GELAP, { bor: 5 }); lubangSelubung(G, 'lubang', 21, 232, 492, 58, 6, 9, { l: 14, w: 11 });
  G.kot('r_kokang_tuas', 9, [20, 30], [54, 62], BAJA, { x: 27 }); G.poros('r_kokang_kenop', 7, 14, 36, 25, 58, BAJA); G.gerak('kokang', 'pz', 0, -.05); G.kot('alur_kokang', 4, [-20, 110], [55, 61], HITAM, { x: 20.5, b: .5 });
  G.K.add('rumah_magasin', `${kecil(34, 46, 34)} | move(-.034,-.140,.058)`, BIRU); G.K.add('r_mag_leher', `${kecil(66, 34, 24)} | move(-.082,-.140,.058)`, BIRU);
  G.K.add('r_mag_siput', `cyl(.052,.036,segs=24,axis=x) | scale(1,1,1) | rot(0,0,90) | move(-.128,-.128,.058)`, BIRU); G.K.add('r_mag_tutup', 'cyl(.03,.044,segs=20,axis=y) | move(-.128,-.128,.058)', BAJA); G.gerak('mag', 'px', 0, -.09);
  G.pisir(170, 77, BIRU, 'daun'); G.pejera(488, 78, 16, BIRU, 'tiang'); G.pelatuk(52, 14, BAJA, { t: 26, jaga: [[14, 8], [22, -18, 12], [40, -26, 10], [72, -22, 14], [84, 10]], bahanJaga: BIRU });
  G.pip('gelang_tali', [[-9, -200, -44], [-8, -200, -62], [8, -200, -62], [9, -200, -44]], 2.4, BIRU); G.moncong(512, 58); G.kiri(0, 190, 4);
});

/* MP 40: tanpa kayu, rangka bawah logam bergaris cekung, laras telanjang dengan penyangga di bawah, magasin lurus panjang di depan, popor lipat dua batang ke bawah. P 833 (popor terbuka) */
buat('pistol-mitraliur-40', { nama: 'Pistol mitraliur popor lipat 1940', kelompok: PM, acuan: 'MP 40', tahun: 1940, p: .833 }, G => {
  G.lar('penerima', [[-88, 14], [-82, 20], [150, 20], [152, 23], [176, 23], [180, 14]], 62, BIRU); G.lar('laras', [[178, 13], [196, 11], [360, 8.4], [408, 8.4], [410, 11], [428, 11]], 62, BIRU, { bor: 5 });
  G.pel('rangka', [[-84, 48], [-84, 28, 8], [-40, 20, 14], [30, 14, 10], [44, 16], [96, 16, 8], [178, 30, 8], [178, 52]], 36, BIRU, { b: 5, n: 2 }); G.pel('lambung_bakelit', [[-20, 24, 6], [130, 20, 6], [150, 42, 6], [-20, 46, 6]], 40, BAKELIT, { b: 6, n: 2 });
  gagangPistol(G, -6, 26, 104, BAKELIT, { m: 24, p: 34, w: 34 }); G.pelatuk(44, 18, BAJA, { t: 25, jaga: [[10, 14], [18, -14, 10], [34, -20, 10], [66, -17, 14], [76, 18]], bahanJaga: BIRU });
  G.pel('rumah_magasin', [[136, 48], [136, -14, 4], [178, -12, 4], [178, 48]], 32, BIRU, { b: 3 }); G.mag(156, -6, 32, 190, 23, BIRU, { miring: 3, rusuk: 1 });
  G.pel('pejera', [[404, 70], [428, 70], [424, 86, 4], [410, 86, 4]], 8, BIRU, { b: 1.5 }); G.K.add('pejera_gelang', 'torus(.0085,.0018,segs=14) | rot(90,0,0) | move(0,-.418,.092)', BIRU); G.pel('sandaran', [[196, 52], [400, 52], [400, 45, 3], [206, 41, 4]], 9, GELAP, { b: 2 }); G.kot('kait_laras', 8, [380, 392], [30, 48], BIRU); G.pisir(120, 80, BIRU, 'takik', 14);
  G.kot('r_kokang_tuas', 22, [8, 18], [60, 68], BAJA, { x: -26, b: 2 }); G.gerak('kokang', 'pz', 0, -.05); G.kot('alur_kokang', 4, [-30, 110], [60, 67], HITAM, { x: -18.6, b: .5 });
  [-1, 1].forEach(s => G.pip('r_popor_batang', [[s * 21, -72, 36], [s * 21, -290, 4], [s * 21, -318, 0]], 5.4, BIRU)); G.poros('r_popor_engsel', 13, 50, 0, -72, 36, BIRU); G.pel('r_popor_alas', [[-330, 40, 8], [-318, 42, 6], [-312, 0, 10], [-304, -56, 8], [-318, -60, 6]], 40, BIRU, { b: 4 });
  G.gerak('popor', 'x', 0, -2.9, [0, -72, 36]); G.moncong(428, 62); G.kiri(0, 156, -60);
});

/* Thompson M1928: tabung bundar besar di bawah, gagang depan kayu berjari, laras bersirip dengan kompensator, penerima balok panjang, popor kayu turun. P 852 */
buat('pistol-mitraliur-drum-28', { nama: 'Pistol mitraliur drum 1928', kelompok: PM, acuan: 'Thompson M1928', tahun: 1928, p: .852 }, G => {
  popor(G, 'popor', [[-342, 10, 8], [-326, -116, 10], [-200, -52, 60], [-110, 2, 30], [-84, 16, 10], [-84, 48, 4], [-104, 48, 20], [-190, 24, 60]], 42, WALNUT);
  G.pel('penerima', [[-98, 46], [168, 46], [168, 82, 4], [-60, 82, 8], [-98, 70, 14]], 34, BIRU, { b: 3 }); G.pel('rangka', [[-90, 24, 6], [150, 24, 6], [160, 46], [-90, 46]], 30, BIRU, { b: 2.5 });
  gagangPistol(G, -8, 28, 96, WALNUT, { m: 22, p: 36, w: 36, b: 10 }); gagangPistol(G, 260, 40, 96, WALNUT, { m: 20, p: 34, w: 36, jari: 4, b: 9, nama: 'gagang_depan' }); G.kot('alas_gagang', 24, [168, 288], [36, 48], BIRU);
  G.lar('laras', [[166, 15], [296, 13], [300, 9], [424, 8.4]], 64, BIRU); G.ul('sirip', 'cyl(.0165,.0036,segs=16,axis=y)', Array.from({ length: 15 }, (_, i) => [0, 174 + i * 8.6, 64]), BIRU);
  G.lar('kompensator', [[420, 11], [470, 11], [474, 9.5]], 64, BIRU, { bor: 6 }); G.ul('kompensator_celah', kecil(16, 3, 6), [0, 1, 2, 3].map(i => [0, 434 + i * 9, 73]), HITAM); G.pel('pejera', [[424, 74], [448, 74], [432, 92, 2], [426, 92, 2]], 4, BIRU, { b: .6 });
  G.lar('r_mag_drum', [[82, 60], [86, 64], [132, 64], [136, 60]], -18, BIRU, { seg: 32 }); G.lar('r_mag_muka', [[78, 26], [140, 26]], -18, BIRU, { seg: 20 }); G.ul('r_mag_rusuk', kecil(5, 60, 26), Array.from({ length: 6 }, () => [0, 109, -18]), GELAP, Array.from({ length: 6 }, (_, i) => [0, i * 60, 0])); G.K.isi.at(-1).bentuk = `${kecil(5, 56, 24)} | move(0,0,.042)`; G.poros('r_mag_kunci', 5, 6, 0, 142, -18, BAJA); G.gerak('mag', 'px', 0, -.16);
  G.pel('r_kokang_kenop', [[70, 82], [90, 82], [88, 98, 4], [72, 98, 4]], 15, BAJA, { b: 2 }); G.gerak('kokang', 'pz', 0, -.08); G.kot('alur_kokang', 7, [-30, 130], [81, 83], HITAM, { b: .4 }); G.pel('pisir', [[-88, 80], [-40, 82], [-44, 88], [-84, 100, 4], [-90, 98]], 18, BIRU, { b: 1.5 });
  G.pelatuk(38, 26, BAJA, { t: 26, jaga: [[8, 22], [14, -6, 10], [30, -13, 10], [58, -10, 12], [66, 24]], bahanJaga: BIRU }); G.poros('tuas', 5, 38, 0, 4, 40, BAJA); G.moncong(474, 64); G.kiri(0, 248, -10);
});

/* Sten Mk II: tabung polos berselubung pendek berlubang, magasin mendatar di kiri, popor rangka batang T. P 762 */
buat('pistol-mitraliur-pipa-41', { nama: 'Pistol mitraliur pipa 1941', kelompok: PM, acuan: 'Sten Mk II', tahun: 1941, p: .762 }, G => {
  G.lar('penerima', [[-128, 16], [-122, 20], [232, 20]], 50, PARKER); G.lar('selubung', [[232, 22], [238, 23], [326, 23], [330, 19]], 50, PARKER, { bor: 13 }); G.sil('laras', 9, 300, 398, 50, BIRU, { bor: 5 }); lubangSelubung(G, 'lubang', 23, 244, 324, 50, 6, 3, { l: 14, w: 11 });
  G.pel('rumah_pelatuk', [[-70, 14, 5], [66, 14, 5], [66, 40], [-70, 40]], 26, PARKER, { b: 2.5 }); G.poros('kenop_pilih', 5, 44, 0, 34, 26, BAJA);
  G.pip('popor_batang', [[0, -118, 40], [0, -128, 26], [0, -352, 8]], 10.5, PARKER, 14); G.pel('popor_alas', [[-364, 62, 5], [-354, 62, 4], [-350, -62, 4], [-360, -62, 5]], 34, PARKER, { b: 3 }); G.pel('popor_siku', [[-150, 24], [-90, 40], [-90, 4, 6], [-120, 6, 8]], 6, PARKER, { b: 1 }); G.strip('gagang', [[-88, 30], [-70, -30, 10], [-30, -36, 10], [-14, 14]], 9, 24, PARKER);
  G.pel('gagang_isi', [[-78, 16], [-62, -24, 6], [-38, -27, 6], [-24, 14]], 18, PARKER, { b: 3 });
  G.K.add('rumah_magasin', 'cyl(.0265,.074,segs=20,axis=y) | move(0,-.176,.050)', PARKER); G.K.add('leher_magasin', `${kecil(70, 46, 34)} | move(-.052,-.176,.050)`, PARKER); G.K.add('r_mag_badan', `${kecil(196, 34, 22)} | rot(0,0,4) | move(-.176,-.180,.050)`, BIRU); G.K.add('r_mag_rusuk', `${kecil(180, 12, 25)} | rot(0,0,4) | move(-.182,-.181,.050)`, BIRU); G.K.add('r_mag_alas', `${kecil(7, 40, 27)} | rot(0,0,4) | move(-.276,-.187,.050)`, BIRU); G.gerak('mag', 'px', 0, -.2);
  G.poros('r_kokang_tuas', 5.5, 34, 32, 70, 50, BAJA); G.poros('r_kokang_kenop', 8, 8, 48, 70, 50, BAJA); G.gerak('kokang', 'pz', 0, -.07); G.kot('alur_kokang', 5, [-40, 90], [47, 53], HITAM, { x: 18.6, b: .5 }); G.kot('lubang_selongsong', 14, [150, 200], [40, 60], HITAM, { x: 21.5, b: 1 });
  G.pelatuk(28, 18, BAJA, { t: 26, jaga: [[-6, 14], [2, -16, 10], [16, -22, 10], [48, -18, 12], [56, 14]], bahanJaga: PARKER }); G.pel('pejera', [[316, 70], [330, 70], [326, 82, 2], [320, 82, 2]], 5, PARKER, { b: .8 }); G.pel('pisir', [[-112, 68], [-102, 68], [-102, 84, 4], [-112, 84, 4]], 14, PARKER, { b: 1 });
  G.pusat(-46, -4); G.moncong(398, 50); G.kiri(0, 286, 50);
});

/* PPSh-41: selubung laras berlubang lonjong dengan moncong miring terpotong, tabung bundar 71 butir, popor kayu birch penuh, penerima setengah pipa. P 843 */
buat('pistol-mitraliur-drum-41', { nama: 'Pistol mitraliur drum 1941', kelompok: PM, acuan: 'PPSh-41', tahun: 1941, p: .843 }, G => {
  popor(G, 'popor', [[-330, 26, 8], [-318, -94, 10], [-200, -56, 60], [-70, -18, 40], [-24, -24, 20], [20, 6, 24], [140, 10, 10], [146, 24], [144, 40], [-60, 40, 20], [-90, 38, 40], [-160, 26, 60]], 44, BIRCH);
  G.pel('penerima', [[-74, 38], [-74, 62, 14], [-50, 72, 8], [150, 72], [150, 38]], 34, BIRU, { b: 9, n: 3 });
  G.pel('selubung', [[148, 42, 4], [486, 42, 3], [486, 44], [462, 78, 3], [148, 78, 4]], 32, BIRU, { b: 9, n: 3 }); G.sil('laras', 8.6, 440, 484, 60, GELAP); G.sil('mulut', 7, 470, 482, 60, HITAM);
  const lb = [0, 1, 2, 3, 4].map(i => 200 + i * 52); G.ul('lubang', `cyl(.0062,.0336,segs=10,axis=x) | scale(1,2.8,1)`, lb.map(d => [0, d, 62]), HITAM); G.ul('lubang_atas', `cyl(.0052,.0372,segs=10) | scale(1,2.8,1)`, lb.map(d => [0, d, 60]), HITAM);
  G.lar('r_mag_drum', [[84, 68], [89, 73], [142, 73], [147, 68]], -36, BIRU, { seg: 32 }); G.lar('r_mag_muka', [[79, 22], [152, 22]], -36, BIRU, { seg: 20 }); G.lar('r_mag_cincin', [[80, 48], [151, 48]], -36, PARKER, { seg: 26 }); G.kot('r_mag_leher', 26, [100, 136], [30, 46], BIRU); G.gerak('mag', 'py', 0, -.09);
  G.pel('jaga_magasin', [[78, 14], [152, 14], [152, 38], [78, 38]], 38, BIRU, { b: 2.5 });
  G.poros('r_kokang_tuas', 6, 26, 26, 40, 58, BAJA); G.poros('r_kokang_kenop', 7.5, 8, 38, 40, 58, BAJA); G.gerak('kokang', 'pz', 0, -.07); G.kot('alur_kokang', 5, [-40, 90], [55, 61], HITAM, { x: 15.6, b: .5 });
  G.pisir(110, 72, BIRU, 'daun'); G.pejera(446, 77, 18, BIRU, 'gelang'); G.pelatuk(34, 8, BAJA, { t: 26, jaga: [[-14, -6], [2, -28, 12], [18, -34, 10], [56, -28, 14], [70, 10]], bahanJaga: BIRU });
  G.pusat(-18, -2); G.moncong(484, 60); G.kiri(0, 128, -30);
});

/* M3 "Grease Gun": tabung lebar pendek, laras kecil menjulur, magasin panjang lurus, popor kawat tarik, tutup lubang selongsong berengsel. P 745 (popor ditarik) */
buat('pistol-mitraliur-pompa-42', { nama: 'Pistol mitraliur pompa gemuk 1942', kelompok: PM, acuan: 'M3 Grease Gun', tahun: 1942, p: .745 }, G => {
  G.lar('penerima', [[-96, 22], [-90, 27], [146, 27], [150, 24]], 62, PARKER, { seg: 24 }); G.lar('mur', [[148, 22], [156, 24], [180, 24], [184, 18]], 62, PARKER, { seg: 12 }); G.sil('laras', 9.6, 180, 366, 62, PARKER, { bor: 6 });
  G.pel('rangka', [[-84, 40], [-80, 24, 6], [60, 24], [78, 18], [140, 18, 5], [140, 44]], 32, PARKER, { b: 3 }); G.pel('rumah_magasin', [[80, 40], [80, -20, 4], [126, -20, 4], [126, 40]], 38, PARKER, { b: 3 }); G.mag(103, -12, 38, 208, 26, PARKER, { rusuk: 1 });
  gagangPistol(G, -10, 28, 104, PARKER, { m: 26, p: 40, w: 36 }); gerigi(G, 'gagang_alur', 37, -38, 5, -56, -20, HITAM, 6);
  G.pel('r_tutup_daun', [[74, 86], [130, 86], [130, 92, 3], [74, 92, 3]], 28, PARKER, { b: 2 }); G.gerak('tutup', 'z', 0, -1.8, [-14, 100, 88]); G.kot('lubang_selongsong', 24, [80, 126], [84, 86.8], HITAM, { b: .5 });
  [-1, 1].forEach(s => G.pip('r_popor_kawat', [[s * 23, 40, 44], [s * 23, -340, 44], [s * 20, -350, 40], [s * 15, -353, 10], [s * 13, -350, -66], [0, -350, -70]], 4, PARKER)); G.gerak('popor', 'pz', 0, .2);
  G.pelatuk(36, 22, BAJA, { t: 26, jaga: [[8, 20], [16, -10, 10], [32, -17, 10], [68, -14, 12], [78, 20]], bahanJaga: PARKER }); G.pel('pejera', [[134, 86], [146, 86], [144, 98, 3], [138, 98, 3]], 5, PARKER, { b: .8 }); G.pel('pisir', [[-88, 84], [-78, 84], [-78, 100, 4], [-88, 100, 4]], 16, PARKER, { b: 1 });
  G.poros('r_kokang_engkol', 9, 10, 32, 30, 40, BAJA); G.pip('r_kokang_tuas', [[36, 30, 40], [38, 30, 66], [48, 32, 70]], 4, BAJA); G.gerak('kokang', 'x', 0, -.9, [32, 30, 40]); G.moncong(366, 62); G.kiri(0, 103, -40);
});

/* Owen: magasin tegak di ATAS, dua gagang pistol kayu, laras bersirip dengan kompensator, popor rangka, cat belang hijau-kuning. P 813 */
buat('pistol-mitraliur-magasin-atas-41', { nama: 'Pistol mitraliur magasin atas 1941', kelompok: PM, acuan: 'Owen Gun', tahun: 1941, p: .813 }, G => {
  const H = CAT('#5d6b3e', .75), K = CAT('#b79b4c', .75);
  G.lar('penerima', [[-146, 14], [-140, 20], [40, 20]], 56, H); G.lar('penerima_tengah', [[-60, 20.6], [0, 20.6]], 56, K); G.lar('penerima_depan', [[40, 20], [150, 20], [156, 14]], 56, K); G.pel('rangka', [[-70, 40], [-66, 20, 6], [70, 20, 6], [76, 40]], 26, H, { b: 2.5 });
  G.lar('laras', [[154, 11], [330, 9], [402, 9]], 56, BIRU, { bor: 5 }); G.ul('sirip', 'cyl(.0135,.0036,segs=14,axis=y)', Array.from({ length: 9 }, (_, i) => [0, 172 + i * 9, 56]), BIRU); G.celah('kompensator', 9, 372, 398, 56, 4);
  G.K.add('rumah_magasin', `${kecil(34, 50, 50)} | move(0,-.110,.092)`, H); const M0 = `box(.023,.034,.200)`; G.K.add('r_mag_badan', `${M0} | rot(-4,0,0) | move(0,-.116,.196)`, BIRU); G.K.add('r_mag_rusuk', `box(.026,.011,.186) | rot(-4,0,0) | move(0,-.116,.196)`, BIRU); G.K.add('r_mag_alas', `box(.027,.04,.007) | rot(-4,0,0) | move(0,-.123,.298)`, BIRU); G.gerak('mag', 'py', 0, .2);
  gagangPistol(G, -14, 24, 94, WALNUT, { m: 20, p: 36, w: 36, jari: 4, b: 8 }); G.kot('alas_gagang', 22, [100, 178], [28, 42], H); gagangPistol(G, 146, 32, 92, WALNUT, { m: 18, p: 34, w: 36, jari: 4, b: 8, nama: 'gagang_depan' });
  G.strip('popor_rangka', [[-140, 60], [-200, 56, 40], [-396, 30, 10], [-404, 20, 10], [-396, -78, 12], [-384, -80, 8], [-200, -10, 60], [-134, 40]], 9, 15, H); G.pel('popor_alas', [[-411, 32, 5], [-398, 34, 4], [-388, -84, 4], [-402, -84, 5]], 36, K, { b: 4 });
  G.poros('r_kokang_tuas', 5.5, 26, 28, -100, 56, BAJA); G.gerak('kokang', 'pz', 0, .05); G.pelatuk(32, 20, BAJA, { t: 32, jaga: [[4, 18], [12, -18, 10], [28, -26, 10], [70, -22, 14], [86, 20]], bahanJaga: H }); G.pel('pejera', [[326, 64], [340, 64], [336, 82, 2], [330, 82, 2]], 5, BIRU, { b: .8, x: 0 }); G.pel('pisir', [[-116, 74], [-106, 74], [-106, 88, 3], [-116, 88, 3]], 14, H, { b: 1 });
  G.moncong(402, 56); G.kiri(0, 137, -14);
});

/* Uzi: penerima kotak, magasin masuk lewat gagang, kenop kokang di atas, pelindung bakelit hitam di depan, popor logam lipat. P 640 (popor terbuka) */
buat('pistol-mitraliur-kotak-54', { nama: 'Pistol mitraliur kotak 1954', kelompok: PM, acuan: 'Uzi', tahun: 1954, p: .64 }, G => {
  G.pel('penerima', [[-122, 36, 3], [170, 36, 3], [170, 88, 3], [-122, 88, 3]], 42, PARKER, { b: 3 }); G.ul('rusuk', kecil(44.5, 120, 5), [[0, 40, 48], [0, 40, 58]], PARKER); G.pel('tutup_atas', [[-118, 86], [160, 86], [160, 94, 4], [-118, 94, 4]], 30, PARKER, { b: 3 });
  G.pel('lengan_depan', [[62, 18, 8], [160, 18, 8], [166, 40, 4], [156, 66, 5], [70, 66, 5], [60, 40]], 52, POLIMER, { b: 8, n: 2 }); gerigi(G, 'lengan_alur', 53, 82, 9, 26, 58, HITAM, 8);
  G.pel('gagang', [[-26, 38, 4], [-28, 0, 12], [-28, -86, 4], [18, -86, 4], [20, 0, 10], [24, 20, 8], [36, 38]], 38, POLIMER, { b: 7, n: 2 }); G.pel('pengaman', [[-36, 30, 4], [-24, 34], [-24, -44, 4], [-33, -38, 4]], 14, PARKER, { b: 2 }); G.mag(-5, -80, 34, 70, 24, BIRU, {});
  G.lar('mur_laras', [[168, 20], [186, 20], [190, 15]], 66, PARKER, { seg: 14 }); G.sil('laras', 9, 188, 226, 66, BIRU, { bor: 5 });
  G.pel('r_kokang_kenop', [[60, 93], [80, 93], [80, 106, 4], [60, 106, 4]], 18, POLIMER, { b: 3 }); G.kot('alur_kokang', 7, [-60, 100], [93.4, 95], HITAM, { b: .3 }); G.gerak('kokang', 'pz', 0, -.08); G.kot('lubang_selongsong', 6, [10, 62], [64, 80], HITAM, { x: 19.4, b: .5 });
  G.pejera(150, 93, 18, PARKER, 'telinga'); G.pisir(-106, 93, PARKER, 'lubang', 15); G.pelatuk(48, 34, BAJA, { t: 26, jaga: [[20, 20], [28, -2, 10], [42, -8, 8], [62, -6, 10], [70, 22]], bahanJaga: PARKER });
  [-1, 1].forEach(s => { G.pel('r_popor_lengan', [[-118, 70, 4], [-116, 52, 4], [-270, 32, 4], [-400, 20, 4], [-400, 36, 4], [-270, 50, 4]], 5, PARKER, { x: s * 13, b: 1 }); }); G.poros('r_popor_sendi', 9, 34, 0, -262, 41, PARKER); G.pel('r_popor_alas', [[-414, 62, 6], [-400, 62, 5], [-398, -44, 5], [-410, -46, 6]], 32, PARKER, { b: 3 }); G.gerak('popor', 'x', 0, -2.95, [0, -118, 60]);
  G.pusat(-4, -22); G.moncong(226, 66); G.kiri(0, 116, 30);
});

/* MP5: penerima cap berlekuk, tabung kokang di atas laras dengan tuas kiri, lengan depan "Tropis" melebar, magasin melengkung, gelang pejera besar, popor polimer pejal. P 680 */
buat('pistol-mitraliur-polisi-66', { nama: 'Pistol mitraliur polisi 1966', kelompok: PM, acuan: 'MP5A2', tahun: 1966, p: .68 }, G => {
  G.pel('penerima', [[-104, 34, 3], [146, 34, 4], [146, 82, 4], [80, 90, 6], [-104, 84, 8]], 34, GELAP, { b: 9, n: 2 }); G.ul('lekuk', kecil(35.4, 88, 5), [[0, 30, 50], [0, 30, 62]], HITAM); G.pel('rangka_bawah', [[-62, 38], [-58, 22, 6], [64, 22, 5], [74, 38]], 32, POLIMER, { b: 3 });
  G.sil('tabung_kokang', 11, 130, 322, 86, GELAP); G.pel('lengan_depan', [[146, 30, 10], [262, 26, 16], [288, 40, 8], [288, 74, 8], [146, 74, 6]], 50, POLIMER, { b: 14, n: 3 }); G.ul('lengan_alur', kecil(51, 90, 3), [[0, 214, 44], [0, 214, 53], [0, 214, 62]], HITAM);
  G.lar('laras', [[286, 10], [330, 10], [332, 8], [366, 8]], 62, GELAP, { bor: 5 }); G.sil('laras_kuping', 10, 344, 356, 62, GELAP, { seg: 6 }); G.pel('pejera_kaki', [[306, 56, 4], [332, 56, 4], [330, 98, 4], [310, 98, 4]], 14, GELAP, { b: 2 }); G.K.add('pejera_gelang', 'cyl(.0155,.014,segs=18,axis=y) | cut(cyl(.0125,.02,segs=16,axis=y)) | move(0,-.320,.110)', GELAP); G.ul('pejera_jarum', kecil(3, 4, 14), [[0, 320, 105]], GELAP);
  G.poros('r_kokang_tuas', 5.5, 30, -22, 296, 88, POLIMER); G.gerak('kokang', 'pz', 0, -.09); G.kot('alur_kokang', 4, [190, 300], [84, 90], HITAM, { x: -9.8, b: .4 });
  G.lar('pisir_drum', [[-84, 13], [-62, 13]], 96, GELAP, { seg: 14 }); G.kot('pisir_alas', 20, [-90, -56], [82, 92], GELAP);
  G.pel('rumah_magasin', [[80, 36], [82, 8, 4], [128, 4, 4], [130, 36]], 33, GELAP, { b: 2.5 }); G.mag(105, 12, 32, 168, 22, GELAP, { tekuk: 20, miring: 4, rusuk: 1 }); gagangPistol(G, -10, 28, 104, POLIMER, { m: 26, p: 38, w: 35, jari: 0 });
  G.pelatuk(40, 24, GELAP, { t: 25, jaga: [[10, 20], [18, -8, 10], [34, -15, 10], [66, -12, 12], [74, 22]], bahanJaga: POLIMER, tebal: 5.5 }); G.poros('pilih', 6, 38, 0, 0, 32, GELAP);
  popor(G, 'popor', [[-314, 74, 8], [-304, -58, 10], [-262, -52, 20], [-206, 22, 40], [-160, 36, 20], [-104, 36, 3], [-104, 82, 3], [-150, 78, 20]], 38, POLIMER, { b: 9, n: 2 });
  G.moncong(366, 62); G.kiri(0, 216, 22);
});

/* P90: badan membulat futuristik tanpa popor terpisah, magasin bening rebah memanjang di atas, lubang ibu jari, rel optik. P 500 */
buat('pistol-mitraliur-futuris-90', { nama: 'Pistol mitraliur bentuk lonjong 1990', kelompok: PM, acuan: 'FN P90', tahun: 1990, p: .5 }, G => {
  G.pel('badan', [[-284, 62, 16], [-284, -76, 18], [-120, -80, 20], [-66, -62, 20], [-20, -88, 14], [40, -86, 18], [64, -36, 22], [130, -44, 20], [168, -10, 24], [168, 40, 14], [140, 62, 6]], 50, POLIMER, { b: 14, n: 3, lubang: [[[-74, 18, 14], [-52, -44, 18], [-22, -46, 16], [-6, 8, 14], [-30, 28, 14]], [[24, 20, 14], [22, -46, 16], [44, -52, 14], [62, -14, 16], [104, -12, 14], [106, 20, 14]]] });
  G.pel('penerima', [[-150, 60], [170, 50], [176, 58, 4], [170, 92, 6], [-30, 92, 6], [-40, 66]], 32, GELAP, { b: 4, n: 2 }); G.rel('rel', 0, 120, 100, GELAP, { w: 20 }); G.pel('alas_rel', [[-8, 90], [130, 90], [120, 101], [2, 101]], 14, GELAP, { b: 1.5 });
  G.pel('r_mag_badan', [[-288, 60, 8], [40, 60], [40, 90, 4], [-288, 90, 10]], 38, M('clearglass', hex('#7a5a33'), .15), { b: 7, n: 2 }); G.pel('r_mag_ujung', [[-292, 58, 8], [-262, 58], [-262, 92], [-292, 92, 10]], 40, POLIMER, { b: 7, n: 2 }); G.ul('r_mag_peluru', 'cyl(.0036,.026,segs=8,axis=x)', Array.from({ length: 22 }, (_, i) => [0, -252 + i * 12, 74]), KUNINGAN); G.gerak('mag', 'py', 0, .08);
  G.lar('laras', [[168, 12], [186, 12], [188, 9], [214, 9], [216, 7]], 36, GELAP, { bor: 4 }); G.celah('peredam', 9, 192, 210, 36, 5); G.pelatuk(36, 14, GELAP, { t: 26 }); [-1, 1].forEach(s => G.kot('r_kokang_tuas', 12, [112, 126], [48, 58], GELAP, { x: s * 26, b: 2 })); G.gerak('kokang', 'pz', 0, -.05);
  G.pel('bantalan', [[-292, 52, 8], [-282, 54], [-282, -66], [-292, -64, 8]], 44, KARET, { b: 5 }); G.pusat(-2, -20); G.moncong(216, 36); G.kiri(0, 84, -14);
});

/* MP7: seukuran pistol besar, magasin lewat gagang, gagang depan lipat, rel atas penuh, popor tarik dua batang, peredam kilat panjang. P 638 (popor ditarik) */
buat('pistol-mitraliur-saku-01', { nama: 'Pistol mitraliur saku 2001', kelompok: PM, acuan: 'MP7A1', tahun: 2001, p: .638 }, G => {
  G.pel('badan', [[-118, 34, 6], [-46, 30, 10], [30, 26, 8], [44, 24], [160, 24, 10], [186, 36, 8], [186, 74, 6], [-118, 74, 8]], 42, POLIMER, { b: 7, n: 2 }); G.rel('rel', -100, 180, 76, GELAP); G.kot('lubang_selongsong', 6, [24, 66], [52, 66], HITAM, { x: 19.6, b: .5 });
  G.pel('gagang', [[-34, 36, 4], [-38, 0, 10], [-50, -80, 5], [-4, -86, 5], [18, 0, 12], [32, 30, 6]], 37, POLIMER, { b: 7, n: 2 }); G.mag(-26, -78, 36, 88, 24, GELAP, { miring: -8 }); G.ul('gagang_bintik', kecil(38.2, 24, 2), [-14, -26, -38, -50, -62].map(z => [0, -16 + z * .2, z]), HITAM);
  G.pel('r_gagang2_badan', [[122, 26, 4], [118, -48, 8], [150, -50, 8], [158, 26, 4]], 30, POLIMER, { b: 7, n: 2 }); G.gerak('gagang2', 'x', 0, -1.5, [0, 140, 26]);
  G.lar('laras', [[184, 12], [196, 12], [198, 9], [214, 9]], 52, GELAP); G.lar('peredam', [[212, 11], [252, 11], [255, 9]], 52, GELAP, { bor: 5 }); G.celah('peredam_celah', 11, 218, 246, 52, 5);
  [-1, 1].forEach(s => G.pip('r_popor_batang', [[s * 14, -80, 58], [s * 14, -372, 58]], 5, GELAP)); G.pel('r_popor_alas', [[-384, 76, 8], [-364, 78, 6], [-364, 40, 6], [-370, -44, 8], [-384, -46, 8]], 38, POLIMER, { b: 6, n: 2 }); G.gerak('popor', 'pz', 0, .22);
  G.pel('r_kokang_tuas', [[-126, 74, 3], [-108, 74], [-108, 84, 3], [-126, 84, 3]], 40, GELAP, { b: 2 }); G.gerak('kokang', 'pz', 0, -.05); G.pejera(172, 84, 18, GELAP, 'telinga'); G.pisir(-84, 84, GELAP, 'lubang', 15);
  G.pelatuk(46, 26, GELAP, { t: 25, jaga: [[24, 14], [32, -6, 10], [46, -12, 8], [70, -10, 10], [78, 24]], bahanJaga: POLIMER, tebal: 5.5 }); G.pusat(-14, -20); G.moncong(255, 52); G.kiri(0, 136, -12);
});

/* Vector: badan bawah bersudut turun sejajar tangan, laras sangat rendah, magasin di depan gagang miring, rel atas panjang, popor lipat samping. P 617 */
buat('pistol-mitraliur-siku-09', { nama: 'Pistol mitraliur siku 2009', kelompok: PM, acuan: 'KRISS Vector', tahun: 2009, p: .617 }, G => {
  G.pel('badan_atas', [[-128, 52, 4], [40, 42, 4], [168, 42, 4], [196, 56, 4], [196, 96, 4], [-128, 96, 6]], 40, GELAP, { b: 5 }); G.rel('rel', -118, 190, 97, GELAP);
  G.pel('badan_bawah', [[-44, 60, 4], [-34, 30, 8], [40, 24, 6], [62, -40, 8], [84, -62, 6], [138, -54, 6], [150, 10, 6], [184, 18, 5], [184, 60]], 42, POLIMER, { b: 6, lubang: [[[104, 34, 8], [118, -8, 8], [138, 0, 6], [140, 34, 6]]] }); G.pel('garis', [[66, 40, 4], [92, -44, 4], [100, -44, 4], [78, 40, 4]], 43.5, GELAP, { b: 1 });
  G.mag(108, -50, 34, 112, 28, GELAP, { miring: 5 }); G.sil('laras', 9.6, 180, 286, 26, GELAP, { bor: 6 }); G.lar('laras_kerah', [[178, 15], [196, 15], [200, 12]], 26, GELAP); G.relSisi('rel_bawah', 150, 182, 'b', 15, 0, GELAP);
  gagangPistol(G, -14, 40, 104, POLIMER, { m: 30, p: 38, w: 35 }); G.pelatuk(34, 30, GELAP, { t: 25, tebal: 5.5, bahanJaga: POLIMER, jaga: [[4, 14], [12, -6, 10], [26, -12, 8], [48, -10, 4], [54, 4]] });
  G.pip('r_popor_batang', [[0, -124, 70], [0, -160, 66], [0, -316, 58]], 11, GELAP, 12); G.pel('r_popor_alas', [[-332, 92, 8], [-312, 92, 6], [-300, 60, 10], [-314, -26, 8], [-332, -28, 8]], 36, POLIMER, { b: 6, n: 2 }); G.kot('r_popor_engsel', 34, [-134, -116], [54, 86], GELAP, { b: 3 }); G.gerak('popor', 'y', 0, -2.9, [16, -124, 70]);
  G.pel('r_kokang_tuas', [[66, 72, 3], [100, 72, 3], [100, 80, 3], [66, 82, 3]], 10, GELAP, { x: -23, b: 2 }); G.gerak('kokang', 'pz', 0, -.05); G.pejera(180, 105, 18, GELAP, 'telinga'); G.pisir(-96, 105, GELAP, 'lubang', 15); G.kot('lubang_selongsong', 5, [92, 132], [66, 82], HITAM, { x: 18.6, b: .5 }); G.moncong(286, 26); G.kiri(0, 122, 0);
});

/* Pindad PM2: turunan senapan serbu dalam negeri berkaliber pistol: penerima persegi, lengan depan polimer berusuk, magasin lurus tipis, popor rangka lipat ke kanan. P ±710 (perkiraan) */
buat('pistol-mitraliur-nusantara-06', { nama: 'Pistol mitraliur Indonesia 2006', kelompok: PM, acuan: 'Pindad PM2-V1', tahun: 2006, p: .71 }, G => {
  G.pel('penerima_atas', [[-108, 48], [130, 48], [130, 82, 4], [-100, 82, 8], [-108, 74, 4]], 34, GELAP, { b: 4, n: 2 }); G.pel('penerima_bawah', [[-104, 26, 4], [60, 22, 4], [128, 22, 4], [128, 48], [-104, 48]], 31, GELAP, { b: 3 }); G.rel('rel', -90, 100, 82, GELAP, { w: 18, t: 7 });
  G.pel('lengan_depan', [[128, 26, 8], [262, 32, 10], [262, 76, 8], [128, 80, 6]], 44, POLIMER, { b: 9, n: 2 }); gerigi(G, 'lengan_alur', 45, 150, 7, 36, 48, HITAM, 14); G.lar('laras', [[260, 9], [352, 8.6], [354, 11], [392, 11], [395, 9]], 60, GELAP, { bor: 5 }); G.celah('peredam', 11, 360, 386, 60, 6);
  G.pel('pejera_kaki', [[284, 54], [308, 54], [304, 92, 3], [290, 92, 3]], 14, GELAP, { b: 2 }); G.pejera(297, 90, 16, GELAP, 'telinga', 'pejera2'); G.pisir(-70, 88, GELAP, 'lubang', 15);
  G.mag(98, 28, 32, 178, 23, GELAP, { miring: 4 }); G.pel('rumah_magasin', [[76, 30], [80, -2, 4], [122, -2, 4], [122, 30]], 32, GELAP, { b: 2.5 }); gagangPistol(G, -12, 28, 102, POLIMER, { m: 28, p: 38, w: 35 });
  G.pelatuk(38, 24, GELAP, { t: 25, tebal: 5.5, jaga: [[8, 18], [16, -8, 10], [32, -15, 10], [64, -12, 12], [72, 22]] }); G.poros('r_kokang_tuas', 5, 22, 26, 60, 60, BAJA); G.gerak('kokang', 'pz', 0, -.06); G.kot('alur_kokang', 4, [-10, 100], [57, 63], HITAM, { x: 16, b: .4 });
  G.pip('r_popor_atas', [[0, -108, 66], [0, -300, 56]], 6.5, GELAP); G.pip('r_popor_bawah', [[0, -118, 48], [0, -200, 34], [0, -302, -34]], 5.5, GELAP); G.pel('r_popor_alas', [[-314, 72, 6], [-300, 72, 5], [-296, -44, 5], [-310, -46, 6]], 34, POLIMER, { b: 5, n: 2 }); G.kot('r_popor_engsel', 30, [-122, -104], [38, 78], GELAP, { b: 3 }); G.gerak('popor', 'y', 0, -2.95, [14, -114, 60]); G.moncong(395, 60); G.kiri(0, 196, 28);
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-senjata.mjs', ASET);
