// Kit pesawat pengebom bermesin dua generik, era awal 1940-an (episode 027: "pesawat pengebom bisa melakukan pekerjaan serupa").
// Koordinat Sculta: x = lebar sayap, y = panjang (DEPAN di y negatif), z = atas, meter ukuran asli. Posisi terbang (roda terlipat).
// Generik, tanpa lambang, tanpa nomor, tanpa merek. Bentuk diambil dari ciri umum pengebom sedang (hidung kaca, kokpit bertingkap,
// dua mesin radial bercowl di sayap tengah, ekor dua sirip). Ukuran perkiraan: panjang 16,6 m, bentang 22 m.
// Sayap, ekor, dan bilah baling-baling memakai penampang airfoil (loft), rangka kaca = kulit badan yang sama digeser 2 cm, jadi pas.
// Bagian berawalan r_propL_ / r_propR_ = baling-baling yang bisa diputar engine (userData.parts). Poros: (±3.6, 1.5, 4.62) di koordinat engine.
// Pakai: node tools/forma/kit-pengebom.mjs → assets/forma/src/pesawat-pengebom-40an.forma, kompilasi forma-build.mjs,
//        lalu tools/forma/tanam-tekstur.py pesawat-pengebom-40an (garis panel, paku keling, jelaga knalpot ada di tekstur)
import fs from 'node:fs';
import { f, M, hex, pts2, P } from './kit-kendaraan.mjs';
const OUT = 'assets/forma/src';
const mat = (n, h, r = 0.8, m = 0) => M(n, hex(h).map((v) => v ** 1.18), r, m);
const C = {
  kulit: mat('paint', '#5f6345', 0.62, 0.05),
  gelap: mat('black', '#2b2d2e', 0.55),
  besi: mat('iron', '#5b6063', 0.5, 0.45),
  krom: mat('chrome', '#a2a7aa', 0.3, 0.7),
  kaca: mat('glass', '#2c4450', 0.08, 0.15),
  karet: mat('rubber', '#202224'),
  knalpot: mat('iron', '#54443a', 0.8, 0.3),
};
const PERUT = '#a3aba6';
const B = (x, y, z, w, d, h) => 'box(' + [w, d, h].map(f).join(',') + ') | move' + P(x, y, z);
const E = (x, y, z, a, b, c, n = 32) => 'sphere(1,segs=' + n + ') | scale(' + [a, b, c].map(f).join(',') + ') | move' + P(x, y, z);
const CY = (x, y, z, r, h, axis = 'z', n = 24) => 'cyl(' + f(r) + ',' + f(h) + ',segs=' + n + ',axis=' + axis + ') | move' + P(x, y, z);
const path = (ps, r) => 'tube([' + ps.map((a) => P(...a)).join(',') + '], r=' + f(r) + ')';
const seq = (a, b, n) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));
const gabung = (a) => a.reduce((x, y) => x + ' | add(' + y + ')');
const halus = (a, n = 4) => { // Catmull-Rom
  const o = [], N = a.length, at = (i) => a[Math.max(0, Math.min(N - 1, i))];
  for (let i = 0; i < N - 1; i++) for (let k = 0; k < n; k++) { const t = k / n, [p, q, r, s] = [at(i - 1), at(i), at(i + 1), at(i + 2)]; o.push(q.map((v, j) => 0.5 * (2 * v + (r[j] - p[j]) * t + (2 * p[j] - 5 * v + 4 * r[j] - s[j]) * t * t + (3 * v - p[j] - 3 * r[j] + s[j]) * t ** 3))); }
  o.push(a[N - 1]); return o;
};
const oval = (a, b, z = 0, x = 0, p = 1, n = 48) => Array.from({ length: n }, (_, i) => { const t = (i * 2 * Math.PI) / n, c = Math.cos(t), s = Math.sin(t); return [x + a * Math.sign(c) * Math.abs(c) ** p, z + b * Math.sign(s) * Math.abs(s) ** p]; });
const loftY = (st, seg = 56) => 'loft([' + st.map(([y, ps]) => '(' + f(y) + ',' + pts2(ps) + ')').join(',') + '], segs=' + seg + ') | rot(90,0,0) | scale(1,-1,1)'; // penampang (x, z)
const loftX = (st, seg = 60) => 'loft([' + st.map(([x, ps]) => '(' + f(x) + ',' + pts2(ps) + ')').join(',') + '], segs=' + seg + ') | rot(90,0,90)'; // penampang (y, z)
const loftZ = (st, seg = 60) => 'loft([' + st.map(([z, ps]) => '(' + f(z) + ',' + pts2(ps) + ')').join(',') + '], segs=' + seg + ')'; // penampang (x, y)
const tutupProfil = (p) => (p[0][0] > 1e-6 && p.at(-1)[0] > 1e-6 && (p[0][0] !== p.at(-1)[0] || p[0][1] !== p.at(-1)[1]) ? [...p, p[0]] : p); // profil yang tidak menyentuh sumbu = berongga, harus ditutup sendiri
const bubutY = (ps, x, y, z, seg = 44) => 'revolve(' + pts2(tutupProfil(ps)) + ', segs=' + seg + ') | rot(90,0,0) | scale(1,-1,1) | move' + P(x, y, z);
// airfoil: titik (searah tali busur, tebal) dari tepi depan y0 ke tepi belakang y1; t = tebal relatif, lengkung = camber
const airfoil = (y0, y1, z, t = 0.14, lengkung = 0.02, n = 18) => {
  const c = y1 - y0, u = seq(0, Math.PI, n).map((a) => (1 - Math.cos(a)) / 2), h = (v) => 5 * t * (0.2969 * Math.sqrt(v) - 0.126 * v - 0.3516 * v * v + 0.2843 * v ** 3 - 0.1015 * v ** 4) + 0.0025, cb = (v) => 4 * lengkung * v * (1 - v);
  return [...u.map((v) => [y0 + v * c, z + (cb(v) - h(v)) * c]), ...u.slice(1, -1).reverse().map((v) => [y0 + v * c, z + (cb(v) + h(v)) * c])];
};
class Model {
  constructor() { this.L = []; this.i = 0; this.lukis = {}; }
  add(n, s, m, lukis) { const k = n + '_' + this.i++; this.L.push(k + ' = ' + s + ' | ' + m); if (lukis) this.lukis[k] = lukis; }
}

// Penampang badan: [y, setengah lebar, setengah tinggi, tinggi pusat]. Hidung di y = -8,3, ekor di y = +8,3.
const ST = halus([
  [-8.32, 0.16, 0.16, 1.70], [-8.2, 0.40, 0.42, 1.69], [-7.85, 0.70, 0.75, 1.66], [-7.0, 0.98, 1.06, 1.62], [-5.4, 1.13, 1.27, 1.62], [-2.5, 1.16, 1.30, 1.62], [0.6, 1.12, 1.25, 1.63],
  [3.4, 0.92, 1.02, 1.72], [6.0, 0.62, 0.72, 1.86], [7.6, 0.38, 0.44, 1.96], [8.3, 0.22, 0.26, 2.0],
], 3);
const badan = (g = 0, st = ST) => loftY(st.map(([y, a, b, z]) => [y, oval(a + g, b + g, z, 0, 0.94)]));
// kaca kokpit: [y, setengah lebar, puncak z]
const KK = halus([[-6.75, 0.36, 2.62], [-6.35, 0.58, 2.98], [-5.85, 0.70, 3.24], [-5.2, 0.74, 3.32], [-4.4, 0.72, 3.27], [-3.6, 0.62, 3.10], [-2.9, 0.44, 2.90], [-2.4, 0.26, 2.74]], 3);
const kanopi = (g = 0) => loftY(KK.map(([y, a, t]) => [y, oval(a + g, t + g - 2.3, 2.3, 0, 0.86, 40)]), 44);

function pengebom() {
  const L = new Model(), KULIT = { pola: 'panel', jarak: 1.15, aus: 0.12, dasar: 'logam' };

  // ---- badan: satu loft; hidung depan = kaca, dipotong tepat di bidang y = -6,95 ----
  const depan = B(0, -8.0, 1.7, 4, 2.1, 4), ambang = B(0, -4.6, 1.7, 3, 5.4, 2.14); // ambang kaca kokpit di z = 2,77
  const garisBadan = [['z-', -0.42, -2.9, -0.42, 1.6, 1.6], ['z-', 0.42, -2.9, 0.42, 1.6, 1.6], ['z-', 0, -2.9, 0, 1.6, 1.3], ['z-', -0.42, -2.9, 0.42, -2.9, 1.6], ['z-', -0.42, 1.6, 0.42, 1.6, 1.6],
    ['x', 2.6, 1.15, 2.6, 2.05, 1.3], ['x', 3.35, 1.15, 3.35, 2.05, 1.3], ['x', 2.6, 2.05, 3.35, 2.05, 1.3], ['x', 2.6, 1.15, 3.35, 1.15, 1.3]];
  L.add('fuselage', badan() + ' | cut(' + depan + ')', C.kulit, { ...KULIT, bulat: [0, 1.65, 8], perut: [PERUT, 1.05], garis: garisBadan });
  L.add('nose_glass', badan(-0.012) + ' | intersect(' + B(0, -7.70, 1.7, 4, 1.52, 4) + ')', C.kaca);
  const cincinHidung = [-6.97, -7.42, -7.84].map((y, i) => B(0, y, 1.7, 4, i ? 0.05 : 0.10, 4)), rusukHidung = [0, 45, 90, 135].map((a) => 'box(0.05,4,4) | rot(0,' + a + ',0) | move' + P(0, -8, 1.68));
  L.add('nose_frame', badan(0.016) + ' | cut(' + badan(-0.03) + ') | intersect(' + gabung([...cincinHidung, ...rusukHidung]) + ') | intersect(' + B(0, -7.62, 1.7, 4, 1.42, 4) + ')', C.gelap);
  L.add('nose_cap', E(0, -8.235, 1.69, 0.36, 0.13, 0.38) + ' | add(' + CY(0, -8.62, 1.69, 0.028, 0.75, 'y', 16) + ') | add(' + CY(0, -8.30, 1.69, 0.085, 0.22, 'y', 20) + ')', C.gelap, { dasar: 'logam', aus: 0.2 });

  // ---- kokpit bertingkap: kaca di atas ambang, rangka = kulit kaca yang sama digeser ----
  L.add('canopy', kanopi() + ' | cut(' + ambang + ')', C.kaca);
  const palang = [-6.42, -5.86, -5.2, -4.5, -3.75, -3.0].map((y) => B(0, y, 3, 3, 0.055, 2)), bujur = [B(0, -4.6, 3.3, 0.055, 6, 1), ...[-1, 1].map((s) => B(s * 0.44, -4.6, 3.2, 0.05, 6, 1)), B(0, -4.6, 2.80, 3, 6, 0.09)];
  L.add('canopy_frame', kanopi(0.018) + ' | cut(' + kanopi(-0.02) + ') | cut(' + ambang + ') | intersect(' + gabung([...palang, ...bujur]) + ')', C.kulit);
  L.add('canopy_fairing', kanopi(0.055) + ' | intersect(' + B(0, -4.6, 2.55, 3, 5.4, 0.48) + ')', C.kulit, KULIT);
  // ---- kubah penembak atas: cincin, kubah berangka, dua laras ----
  L.add('dorsal_ring', CY(0, 1.6, 2.86, 0.60, 0.14, 'z', 40) + ' | bevel(sharp,0.03)', C.kulit, { dasar: 'logam', aus: 0.2 });
  L.add('dorsal_dome', E(0, 1.6, 2.90, 0.50, 0.50, 0.50, 36) + ' | cut(' + B(0, 1.6, 2.4, 3, 3, 1.0) + ')', C.kaca);
  L.add('dorsal_frame', E(0, 1.6, 2.90, 0.517, 0.517, 0.517, 36) + ' | cut(' + E(0, 1.6, 2.90, 0.485, 0.485, 0.485, 36) + ') | cut(' + B(0, 1.6, 2.4, 3, 3, 1.0) + ') | intersect(' + gabung([0, 60, 120].map((a) => 'box(0.045,3,3) | rot(0,0,' + a + ') | move' + P(0, 1.6, 2.9))) + ')', C.gelap);
  L.add('dorsal_guns', gabung([-0.14, 0.14].map((x) => CY(x, 2.35, 3.08, 0.030, 0.85, 'y', 14) + ' | add(' + CY(x, 2.10, 3.08, 0.052, 0.40, 'y', 16) + ')')), C.besi);
  // ---- jendela samping: kaca berbingkai mengikuti lengkung badan ----
  const jend = [[-6.15, 0.30], [-1.6, 0.22], [-0.9, 0.22], [3.9, 0.26]], lub = (r) => gabung(jend.map(([y, q]) => 'cyl(' + f(q * 0.72 * r) + ',4,segs=32,axis=x) | scale(1,1.35,1) | move' + P(0, y, 1.98)));
  L.add('side_window', badan(0.010) + ' | cut(' + badan(-0.04) + ') | intersect(' + lub(1) + ')', C.kaca);
  L.add('window_frame', badan(0.024) + ' | cut(' + badan(-0.03) + ') | intersect(' + lub(1.22) + ') | cut(' + lub(0.98) + ')', C.gelap);

  // ---- sayap: satu loft airfoil dari ujung ke ujung, tepi depan menyapu, ujung membulat ----
  const SY = [[0, -2.75, 1.32, 1.49, 0.155], [1.1, -2.72, 1.30, 1.49, 0.155], [3.6, -2.60, 1.18, 1.50, 0.15], [6.5, -2.20, 0.95, 1.60, 0.135], [9.2, -1.80, 0.70, 1.70, 0.12], [10.4, -1.58, 0.52, 1.745, 0.11], [10.85, -1.36, 0.30, 1.76, 0.10], [11.0, -0.98, -0.10, 1.765, 0.08]];
  const sayap = [...SY.slice(1).reverse().map(([x, a, b, z, t]) => [-x, airfoil(a, b, z, t)]), ...SY.map(([x, a, b, z, t]) => [x, airfoil(a, b, z, t)])];
  const gs = []; for (const s of [-1, 1]) for (const sisi of ['z+', 'z-']) gs.push([sisi, s * 6.6, 0.38, s * 10.25, 0.10, 2], [sisi, s * 6.6, 0.38, s * 6.6, 1.0, 2], [sisi, s * 10.25, 0.10, s * 10.25, 0.6, 2], [sisi, s * 1.35, 0.60, s * 6.45, 0.40, 2], [sisi, s * 6.45, 0.40, s * 6.45, 1.0, 2], [sisi, s * 7.0, 0.62, s * 8.6, 0.50, 1.3]);
  const jel = [-1, 1].flatMap((s) => [-1, 1].map((d) => [s * 3.6 + d * 0.78, -2.2, 1.72, 0.30, 4.2]));
  L.add('wing', loftX(sayap, 72), C.kulit, { ...KULIT, perut: [PERUT, null], garis: gs, jelaga: jel });
  L.add('nav_light', gabung([-1, 1].map((s) => E(s * 10.93, -0.62, 1.79, 0.10, 0.16, 0.055, 18))), C.kaca);

  for (const s of [-1, 1]) {
    // ---- mesin: nasel loft, cowl berongga bersirip belakang, mesin radial 9 silinder, knalpot ----
    const x = s * 3.6, z = 1.5, pr = s < 0 ? 'r_propL' : 'r_propR';
    const NS = halus([[-3.35, 0.66, 0.66, 1.50], [-2.9, 0.74, 0.76, 1.49], [-1.6, 0.74, 0.80, 1.42], [0.2, 0.64, 0.70, 1.38], [1.7, 0.42, 0.44, 1.42], [2.6, 0.20, 0.19, 1.47], [2.95, 0.05, 0.05, 1.49]], 4);
    L.add('nacelle', loftY(NS.map(([y, a, b, c]) => [y, oval(a, b, c, x, 0.95, 44)])), C.kulit, { ...KULIT, jarak: 0.95, bulat: [x, z, 6], perut: [PERUT, 1.02], jelaga: [-1, 1].map((d) => [x + d * 0.76, -2.25, 1.62, 0.26, 3.6]), garis: [['z-', x - 0.34, -1.9, x - 0.34, 0.9, 1.3], ['z-', x + 0.34, -1.9, x + 0.34, 0.9, 1.3], ['z-', x, -1.9, x, 0.9, 1.1], ['z-', x - 0.34, -1.9, x + 0.34, -1.9, 1.3], ['z-', x - 0.34, 0.9, x + 0.34, 0.9, 1.3]] });
    const cowl = halus([[0.62, -4.20], [0.67, -4.285], [0.74, -4.30], [0.805, -4.23], [0.835, -4.0], [0.845, -3.65], [0.825, -3.32]], 4).concat([[0.80, -3.20], [0.775, -3.20], [0.79, -3.4], [0.80, -3.65], [0.785, -3.95], [0.70, -4.12]]);
    const celahSirip = gabung(seq(0, 330, 12).map((a) => 'box(0.022,0.20,0.3) | move' + P(0, -3.26, 0.82) + ' | rot(0,' + f(a + 15) + ',0)'));
    L.add('cowl', bubutY(cowl, 0, 0, 0, 56) + ' | cut(' + celahSirip + ') | move' + P(x, 0, z), C.kulit, { ...KULIT, jarak: 0.7, bulat: [x, z, 6], perut: [PERUT, 1.02] });
    L.add('cowl_lip', bubutY(halus([[0.605, -4.17], [0.645, -4.285], [0.70, -4.322], [0.765, -4.290], [0.790, -4.225]], 4).concat([[0.76, -4.20], [0.66, -4.15]]), x, 0, z, 56), C.gelap, { dasar: 'logam', aus: 0.35 });
    const bintang = (a, r, y) => [r * Math.cos(a), y, r * Math.sin(a)], sil = seq(0, 320, 9).map((a) => a - 90);
    L.add('engine_case', bubutY([[0, -4.42], [0.10, -4.42], [0.14, -4.36], [0.26, -4.28], [0.30, -4.18], [0.30, -3.85], [0, -3.85]], x, 0, z, 32), C.besi, { karat: 0.12 });
    L.add('engine_cyl', gabung(sil.map((a) => gabung([CY(0, 0, 0.46, 0.085, 0.36, 'z', 12), ...seq(0.37, 0.61, 5).map((h) => CY(0, 0, h, 0.115, 0.022, 'z', 14)), B(0, 0, 0.655, 0.15, 0.17, 0.05) + ' | bevel(sharp,0.012)']) + ' | rot(0,' + f(a) + ',0) | move(0,-4.02,0)')) + ' | move' + P(x, 0, z), C.gelap, { dasar: 'logam', aus: 0.5 });
    L.add('engine_rods', gabung(sil.flatMap((a) => [-1, 1].map((d) => { const r = ((a + d * 5) * Math.PI) / 180, p = bintang(r, 0.27, -4.20), q = bintang(((a + d * 3.2) * Math.PI) / 180, 0.64, -4.11); return path([p, q], 0.013); }))) + ' | move' + P(x, 0, z), C.krom);
    L.add('firewall', CY(x, -3.62, z, 0.77, 0.06, 'y', 40), C.gelap, { pola: 'karet' });
    L.add('exhaust', gabung([-1, 1].flatMap((d) => [path(halus([[x + d * 0.70, -3.45, z + 0.16], [x + d * 0.83, -3.15, z + 0.17], [x + d * 0.845, -2.7, z + 0.17], [x + d * 0.83, -2.2, z + 0.16]], 4), 0.085) + ' | cut(' + CY(x + d * 0.83, -2.2, z + 0.16, 0.062, 0.3, 'y', 18) + ')'])), C.knalpot, { karat: 0.35, arah: 'y' });
    L.add('oil_scoop', loftY([[-3.05, oval(0.17, 0.13, z - 0.80, x, 0.7, 28)], [-2.8, oval(0.19, 0.15, z - 0.79, x, 0.7, 28)], [-1.9, oval(0.10, 0.05, z - 0.74, x, 0.8, 28)]], 32) + ' | cut(' + loftY([[-3.2, oval(0.14, 0.10, z - 0.80, x, 0.7, 28)], [-2.75, oval(0.12, 0.09, z - 0.80, x, 0.7, 28)]], 32) + ')', C.kulit, KULIT);
    // ---- baling-baling: tudung poros + tiga bilah airfoil yang terpuntir ----
    L.add(pr + '_spinner', bubutY(halus([[0.235, -4.44], [0.238, -4.56], [0.205, -4.74], [0.13, -4.89], [0.05, -4.955]], 4).reduce((a, p) => [...a, p], [[0, -4.44]]).concat([[0, -4.965]]), x, 0, z, 36), C.gelap, { dasar: 'logam', aus: 0.3 });
    const bilah = loftZ(halus([[0.12, 0.075, 0.075, 62], [0.26, 0.085, 0.066, 58], [0.42, 0.125, 0.040, 50], [0.75, 0.155, 0.026, 38], [1.10, 0.150, 0.019, 29], [1.45, 0.122, 0.013, 23], [1.66, 0.085, 0.009, 20], [1.75, 0.030, 0.005, 19]], 3).map(([h, c, t, p]) => { const a = (p * Math.PI) / 180; return [h, oval(c, t, 0, 0, 1, 28).map(([u, v]) => [u * Math.cos(a) - v * Math.sin(a), u * Math.sin(a) + v * Math.cos(a)])]; }), 32);
    for (let j = 0; j < 3; j++) L.add(pr + '_blade', bilah + ' | rot(0,' + 120 * j + ',0) | move' + P(x, -4.62, z), C.gelap, { dasar: 'logam', aus: 0.12 });
  }

  // ---- ekor: stabilizer datar + dua sirip tegak airfoil di ujungnya ----
  const ek = [[4.36, 6.62, 7.95, 2.02, 0.09], [2.4, 6.36, 8.05, 2.01, 0.10], [0, 6.1, 8.2, 2.0, 0.11]], ge = [];
  for (const s of [-1, 1]) for (const sisi of ['z+', 'z-']) ge.push([sisi, s * 0.35, 7.48, s * 4.2, 7.42, 1.7], [sisi, s * 0.35, 7.48, s * 0.35, 8.3, 1.7]);
  L.add('tailplane', loftX([...ek.map(([x, a, b, z, t]) => [-x, airfoil(a, b, z, t, 0)]), ...ek.slice(0, 2).reverse().map(([x, a, b, z, t]) => [x, airfoil(a, b, z, t, 0)])], 60), C.kulit, { ...KULIT, jarak: 0.9, perut: [PERUT, null], garis: ge });
  const SR = halus([[1.32, 7.15, 7.75], [1.45, 6.86, 8.05], [1.75, 6.60, 8.28], [2.2, 6.48, 8.36], [2.75, 6.62, 8.34], [3.2, 6.90, 8.22], [3.45, 7.18, 8.04], [3.56, 7.45, 7.86]], 3);
  for (const s of [-1, 1]) L.add('fin', loftZ(SR.map(([z, a, b]) => [z, airfoil(a, b, 0, 0.10, 0).map(([y, t]) => [s * 4.36 + t, y])]), 52), C.kulit, { ...KULIT, jarak: 0.8, garis: [['x', 7.58, 1.2, 7.58, 3.7, 1.7], ['x', 7.95, 2.0, 7.95, 2.9, 1.2]] });
  // kubah ekor + laras
  L.add('tail_glass', E(0, 8.30, 2.0, 0.235, 0.34, 0.27, 28) + ' | cut(' + B(0, 7.9, 2, 2, 0.8, 2) + ')', C.kaca);
  L.add('tail_ring', bubutY([[0.215, 8.24], [0.262, 8.24], [0.262, 8.34], [0.215, 8.34]], 0, 0, 2.0, 32) + ' | add(' + CY(0, 8.80, 1.95, 0.026, 0.55, 'y', 14) + ')', C.gelap, { dasar: 'logam', aus: 0.2 });

  // ---- antena, pitot ----
  L.add('antenna_mast', loftZ([[2.70, oval(0.030, 0.10, -2.15, 0, 1, 20)], [3.42, oval(0.016, 0.050, -2.05, 0, 1, 20)]], 24), C.gelap);
  L.add('antenna_wire', path([[0, -2.05, 3.40], [0, 2.7, 2.98], [0, 7.05, 2.14]], 0.010), C.gelap, { pola: 'polos' });
  L.add('pitot', path([[0.95, -6.55, 1.10], [0.98, -6.7, 0.86], [0.98, -7.35, 0.86]], 0.022), C.krom);
  return L;
}

const models = { 'pesawat-pengebom-40an': pengebom };
fs.mkdirSync(OUT, { recursive: true });
for (const [k, fn] of Object.entries(models)) {
  const L = fn(), lukis = { px: 2048, uk: 3.2, tumpul: 0.004, halus: 34, bagian: L.lukis };
  fs.writeFileSync(OUT + '/' + k + '.forma',
    '# dibuat oleh tools/forma/kit-pengebom.mjs; edit generatornya, bukan file ini\n# 027; pengebom bermesin dua generik awal 1940-an, tanpa lambang. Ukuran perkiraan.\n# lukis: ' + JSON.stringify(lukis, (_, v) => (typeof v === 'number' ? +v.toFixed(4) : v)) + '\n' + L.L.join('\n') + '\n');
  console.log(k, L.L.length + ' nodes');
}
