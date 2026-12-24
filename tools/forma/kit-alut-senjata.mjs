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
export const BIRU = CAT('#34383d', .42, .45), PARKER = CAT('#4a4d49', .55, .35), GELAP = CAT('#2b2d30', .5, .3), BAJA = CAT('#8b9094', .35, .6), POLIMER = CAT('#2d2e30', .75, .05);
export const TAN = CAT('#b39c73', .7, .05), HIJAU = CAT('#59633f', .72, .05), ABU = CAT('#7d8284', .5, .4), KUNINGAN = M('brass', hex('#c9a04a'), .35, .6), TEMBAGA = M('brass', hex('#b06a3c'), .4, .5);
export const WALNUT = M('oak', hex('#7b4a2a'), .6), BIRCH = M('oak', hex('#a5652f'), .55), MERAHKAYU = M('oak', hex('#8a3f22'), .5), BAKELIT = CAT('#8a3a1e', .45, .05), KAYUTUA = M('oak', hex('#553320'), .7);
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
  constructor(kunci) { this.K = new Rakit(kunci); this.bawah = Infinity; this.por = {}; this.ger = {}; this.an = {}; this.tan = {}; this.akhir = [0, 0, 0]; }
  lihat(...z) { this.bawah = Math.min(this.bawah, ...z); }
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
    this.lihat(...pts.map(p => p[1]));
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
    this.lihat(...g.map(p => p[1] - t / 2));
    this.K.add(nama, this.tembus([...sisi(t / 2), ...sisi(-t / 2).reverse()], w, x), bahan);
  }
  kot(nama, w, [d0, d1], [z0, z1], bahan, o = {}) { this.pel(nama, [[d0, z0], [d1, z0], [d1, z1], [d0, z1]], w, bahan, { b: 1.5, ...o }); }
  /** benda bubut searah laras: [[d, r], …] belakang → depan; bor = jari lubang di ujung depan, borB = di belakang */
  lar(nama, st, z, bahan, { x = 0, seg = 18, bor = 0, borB = 0, dalam = 14, potong = [] } = {}) {
    const a = st[0][0], b = st.at(-1)[0], p = [borB ? [borB, a + dalam] : null, [borB, a], ...st.map(([d, r]) => [r, d]), [bor, b], bor ? [bor, b - dalam] : null].filter(Boolean);
    if (borB) p.unshift([0, a + dalam]); if (bor) p.push([0, b - dalam]);
    const q = p.filter((v, i) => !i || Math.hypot(v[0] - p[i - 1][0], v[1] - p[i - 1][1]) > .05);
    this.lihat(z - Math.max(...st.map(s => s[1])));
    this.K.add(nama, bubutY(q.map(([r, d]) => [r / 1e3, d / 1e3]), x / 1e3, 0, z / 1e3, seg) + potong.map(l => ` | cut(${l})`).join(''), bahan);
  }
  sil(nama, r, d0, d1, z, bahan, o = {}) { this.lar(nama, [[d0, r], [d1, r]], z, bahan, o); }
  /** badan melintang (sumbu x), mis. sekrup, drum samping: pusat (x, d, z) */
  poros(nama, r, l, x, d, z, bahan, seg = 16) { this.lihat(z - r); this.K.add(nama, `cyl(${f(r / 1e3)},${f(l / 1e3)},segs=${seg},axis=x) | move(${f(x / 1e3)},${f(-d / 1e3)},${f(z / 1e3)})`, bahan); }
  tegak(nama, r, z0, z1, x, d, bahan, seg = 16) { this.lihat(z0); this.K.add(nama, `cyl(${f(r / 1e3)},${f((z1 - z0) / 1e3)},segs=${seg},axis=z) | move(${f(x / 1e3)},${f(-d / 1e3)},${f((z0 + z1) / 2e3)})`, bahan); }
  /** pipa lewat titik [x, d, z] */
  pip(nama, t, r, bahan, seg = r < 3 ? 6 : r < 8 ? 8 : 12) { this.lihat(...t.map(p => p[2] - r)); this.K.add(nama, `tube(${T3(t.map(([x, d, z]) => [x / 1e3, -d / 1e3, z / 1e3]))}, r=${f(r / 1e3)}, segs=${seg})`, bahan); }
  bola(nama, a, b, c, x, d, z, bahan, seg = 12) { this.lihat(z - c); this.K.add(nama, `sphere(1,segs=${seg}) | scale(${f(a / 1e3)},${f(b / 1e3)},${f(c / 1e3)}) | move(${f(x / 1e3)},${f(-d / 1e3)},${f(z / 1e3)})`, bahan); }
  /** satu bentuk kecil diulang di [x, d, z] */
  ul(nama, bentuk, t, bahan, putar) { this.K.ulang(nama, bentuk, t.map(([x, d, z]) => [x / 1e3, -d / 1e3, z / 1e3]), bahan, putar); }
  gerak(id, sumbu, a, b, titik, induk) { this.ger[id] = [sumbu, a, b]; if (titik) this.por[id] = titik; if (induk) this.an[id] = induk; }
  kiri(x, d, z) { this.tan.kiri = [x, d, z]; }
  moncong(d, z) { this.akhir = [0, d, z]; }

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

/** pabrik kit: daftar(kunci, data, buat). Bentuk dibangun sekali waktu impor untuk tahu tinggi gagang, lalu ditapakkan di z = 0. */
export function pabrik(ASET, DATA) {
  return (kunci, { nama, kelompok, acuan, tahun, p = 0, l = 0, t = 0, halus = 30, tanah = false, ...lain }, buat) => {
    const G = new Rakitan(kunci); buat(G);
    const h = -G.bawah / 1e3, E = ([x, d, z]) => [f(x / 1e3), f(z / 1e3 + h), f(d / 1e3)];
    G.K.geser(0, 0, h);
    DATA[kunci] = { nama, kelompok, acuan, tahun, ukuran: [l, p, t], halus, kotor: 0, poros: Object.fromEntries(Object.entries(G.por).map(([k, v]) => [k, E(v)])), anak: G.an, gerak: G.ger, titik: {},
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
const gerigi = (G, nama, w, d0, n, z0, z1, bahan = HITAM, langkah = 4.2) => G.ul(nama, kecil(w, 1.7, z1 - z0), Array.from({ length: n }, (_, i) => [0, d0 + i * langkah, (z0 + z1) / 2]), bahan);

/* Luger: laras telanjang meruncing, sambungan lutut di belakang dengan dua kenop bulat, gagang sangat miring, pejera berkaki di ujung laras. P 222 */
buat('pistol-lutut-08', { nama: 'Pistol lutut 1908', kelompok: PISTOL, acuan: 'Luger P08', tahun: 1908, p: .222 }, G => {
  G.pel('rangka', [[-52, 44, 6], [-46, 30, 6], [-22, 22, 10], [-44, -52, 6], [-46, -62, 4], [-2, -66, 5], [2, -50, 8], [22, 14, 10], [30, 18], [70, 20, 6], [72, 40], [66, 48], [-40, 48, 6]], 27, BIRU, { b: 4, n: 2 });
  G.pel('gagang_kayu', [[-20, 16, 8], [-39, -50, 5], [-4, -55, 5], [17, 8, 10], [8, 18, 6]], 36, WALNUT, { b: 5, n: 2 });
  G.lar('laras', [[58, 13], [72, 13], [74, 9.5], [150, 7.6], [152, 9.4], [158, 9.4], [158, 7.4], [162, 7.4]], 56, BIRU, { bor: 4.5 });
  G.pel('pejera', [[147, 63], [160, 63], [156, 73, 2], [152, 73, 2]], 4, BIRU, { b: .6 });
  G.pel('penerima', [[-50, 47], [62, 47], [62, 64, 5], [28, 66, 4], [18, 62], [-34, 60, 8], [-56, 54, 5]], 20, BIRU, { b: 3 });
  G.pel('r_kokang_lutut', [[-54, 52, 4], [-22, 58], [20, 58], [20, 70, 4], [-14, 74, 8], [-40, 68, 8], [-56, 60, 4]], 12, BIRU, { b: 2 });
  [-1, 1].forEach(s => G.poros('r_kokang_kenop', 11, 9, s * 13, -20, 66, BIRU, 18)); G.gerak('kokang', 'x', 0, -.5, [0, -52, 54]);
  G.pelatuk(38, 24, BIRU, { t: 24, jaga: [[20, 20], [18, -4, 8], [30, -10, 10], [56, -8, 14], [62, 20]] });
  G.poros('r_mag_kenop', 7, 34, 0, -26, -68, WALNUT); G.kot('r_mag_badan', 18, [-42, -6], [-70, -40], BAJA); G.gerak('mag', 'py', 0, -.11);
  G.poros('tuas', 5, 32, 0, -40, 40, BAJA); G.moncong(162, 56); G.kiri(-22, 4, -22);
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-senjata.mjs', ASET);
