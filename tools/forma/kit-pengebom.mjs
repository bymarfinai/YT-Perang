// Kit pesawat pengebom bermesin dua generik, era awal 1940-an (episode 027: "pesawat pengebom bisa melakukan pekerjaan serupa").
// Koordinat Sculta: x = lebar sayap, y = panjang (DEPAN di y negatif), z = atas, meter ukuran asli. Posisi terbang (roda terlipat).
// Generik, tanpa lambang, tanpa nomor, tanpa merek. Bentuk diambil dari ciri umum pengebom sedang (hidung kaca, kokpit bertingkap,
// dua mesin radial bercowl di sayap tengah, ekor dua sirip). Ukuran perkiraan: panjang 16,6 m, bentang 22 m.
// Bagian berawalan r_propL_ / r_propR_ = baling-baling yang bisa diputar engine (userData.parts).
// Pakai: node tools/forma/kit-pengebom.mjs → assets/forma/src/pesawat-pengebom-40an.forma
import fs from 'node:fs';
import { f, M, hex, pts2, P } from './kit-kendaraan.mjs';
const OUT = 'assets/forma/src';
const mat = (n, h, r = 0.8, m = 0) => M(n, hex(h).map((v) => v ** 1.18), r, m);
const C = {
  olive: mat('paint', '#5d6247', 0.7, 0.05),
  olive2: mat('paint', '#4d5239', 0.75, 0.05),
  belly: mat('paint', '#8d9590', 0.7, 0.05),
  dark: mat('black', '#232526', 0.6),
  zinc: mat('zinc', '#7b8082', 0.5, 0.15),
  iron: mat('iron', '#3e4244', 0.6, 0.15),
  glass: mat('glass', '#2a414c', 0.15, 0.1),
  rub: mat('rubber', '#202224'),
  exhaust: mat('iron', '#4a3a30', 0.85, 0.1),
};
const B = (x, y, z, w, d, h) => 'box(' + [w, d, h].map(f).join(',') + ') | move' + P(x, y, z);
const E = (x, y, z, a, b, c) => 'sphere(1,segs=24) | scale(' + [a, b, c].map(f).join(',') + ') | move' + P(x, y, z);
const CY = (x, y, z, r, h, axis = 'z') => 'cyl(' + f(r) + ',' + f(h) + ',segs=24,axis=' + axis + ') | move' + P(x, y, z);
const T = (a, b, r) => 'tube([' + P(...a) + ',' + P(...b) + '], r=' + f(r) + ')';
const path = (ps, r) => 'tube([' + ps.map((a) => P(...a)).join(',') + '], r=' + f(r) + ')';
const ex = (ps, a, b) => 'extrude2d(' + pts2(ps) + ', z0=' + f(a) + ', z1=' + f(b) + ')';
const seq = (a, b, n) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));
const ellipse = (a, b, z = 0, n = 32) =>
  Array.from({ length: n }, (_, i) => [a * Math.cos((i * 2 * Math.PI) / n), z + b * Math.sin((i * 2 * Math.PI) / n)]);
const loft = (st) => 'loft([' + st.map(([z, ps]) => '(' + f(z) + ',' + pts2(ps) + ')').join(',') + '], segs=48)';
const ring = (x, y, z, R, r) => 'torus(' + f(R) + ',' + f(r) + ',segs=40) | rot(90,0,0) | move' + P(x, y, z);
class Model {
  constructor() { this.L = []; this.i = 0; }
  add(n, s, m) { this.L.push(n + '_' + this.i++ + ' = ' + s + ' | ' + m); }
  b(n, m, ...v) { this.add(n, B(...v), m); }
  e(n, m, ...v) { this.add(n, E(...v), m); }
  c(n, m, ...v) { this.add(n, CY(...v), m); }
  t(n, m, a, b, r) { this.add(n, T(a, b, r), m); }
}

// Penampang badan: [y, setengah lebar, setengah tinggi, tinggi pusat]. Hidung di y = -8,3, ekor di y = +8,3.
const ST = [
  [-8.3, 0.18, 0.18, 1.72],
  [-7.9, 0.68, 0.72, 1.66],
  [-7.0, 0.98, 1.05, 1.62],
  [-5.2, 1.14, 1.28, 1.62],
  [0.0, 1.14, 1.28, 1.62],
  [3.0, 0.98, 1.08, 1.68],
  [6.0, 0.6, 0.72, 1.84],
  [8.3, 0.2, 0.26, 2.0],
];
const zAt = (y) => { // tinggi pusat & setengah ukuran badan di posisi y (interpolasi linier antar penampang)
  for (let i = 1; i < ST.length; i++) if (y <= ST[i][0]) {
    const [y0, a0, b0, z0] = ST[i - 1], [y1, a1, b1, z1] = ST[i], u = (y - y0) / (y1 - y0);
    return [a0 + (a1 - a0) * u, b0 + (b1 - b0) * u, z0 + (z1 - z0) * u];
  }
  return ST[ST.length - 1].slice(1);
};

function pengebom() {
  const L = new Model();
  const body = loft(ST.map(([y, a, b, z]) => [y, ellipse(a, b, z)])) + ' | rot(90,0,0) | scale(1,-1,1)';

  // ---- badan: atas zaitun, perut abu, hidung kaca ----
  const hidung = B(0, -8.0, 1.7, 3, 2.2, 3); // bagian depan y < -6,9 jadi kaca
  const perut = B(0, 0, 0.45, 4, 20, 1.5);  // bagian bawah z < 1,2 jadi warna perut
  L.add('fuselage', body + ' | cut(' + hidung + ') | cut(' + perut + ')', C.olive);
  L.add('belly', body + ' | intersect(' + perut + ') | cut(' + hidung + ')', C.belly);
  L.add('nose_glass', body + ' | intersect(' + hidung + ')', C.glass);
  // rangka kaca hidung: cincin + rusuk memanjang
  for (const y of [-7.0, -7.45, -7.85]) {
    const [a, b, z] = zAt(y);
    L.add('nose_frame', path(seq(0, 2 * Math.PI, 33).map((t) => [a * 1.01 * Math.cos(t), y, z + b * 1.01 * Math.sin(t)]), 0.028), C.dark);
  }
  for (const t of [0, Math.PI / 3, (2 * Math.PI) / 3, Math.PI, (4 * Math.PI) / 3, (5 * Math.PI) / 3])
    L.add('nose_rib', path(seq(-8.25, -6.95, 6).map((y) => { const [a, b, z] = zAt(y); return [a * 1.01 * Math.cos(t), y, z + b * 1.01 * Math.sin(t)]; }), 0.024), C.dark);
  L.e('nose_cap', C.dark, 0, -8.32, 1.72, 0.12, 0.06, 0.12);

  // ---- kokpit bertingkap di atas badan ----
  L.e('canopy', C.glass, 0, -5.1, 2.72, 0.72, 1.55, 0.55);
  L.e('canopy_base', C.olive, 0, -5.1, 2.6, 0.8, 1.65, 0.3);
  for (const y of [-6.2, -5.6, -5.0, -4.4, -3.8]) // bingkai melintang
    L.add('canopy_frame', path(seq(0, Math.PI, 13).map((t) => [0.73 * Math.cos(t) * Math.sqrt(Math.max(0, 1 - ((y + 5.1) / 1.56) ** 2)), y, 2.72 + 0.56 * Math.sin(t) * Math.sqrt(Math.max(0, 1 - ((y + 5.1) / 1.56) ** 2))]), 0.022), C.dark);
  L.add('canopy_spine', path(seq(-6.5, -3.7, 9).map((y) => [0, y, 2.72 + 0.56 * Math.sqrt(Math.max(0, 1 - ((y + 5.1) / 1.56) ** 2)) + 0.01]), 0.026), C.dark);
  // jendela samping navigator + kubah pengamat atas
  for (const s of [-1, 1]) for (const y of [-6.4, -2.0, 1.2]) L.e('side_window', C.glass, s * 1.13, y, 1.85, 0.04, 0.32, 0.2);
  L.e('dorsal_dome', C.glass, 0, 1.6, 2.86, 0.48, 0.62, 0.34);
  L.add('dorsal_ring', ring(0, 1.6, 2.78, 0.5, 0.05).replace('rot(90,0,0)', 'rot(0,0,0)'), C.dark);

  // ---- sayap tengah (atas sedikit dari garis badan), lancip ke ujung ----
  for (const s of [-1, 1]) {
    const wing = [[0, -2.7], [s * 4.5, -2.6], [s * 10.6, -1.5], [s * 11.0, -1.0], [s * 11.0, 0.2], [s * 10.6, 0.5], [s * 4.5, 1.1], [0, 1.3]];
    L.add('wing', ex(wing, 1.36, 1.66), C.olive);
    L.add('wing_under', ex(wing, 1.32, 1.37), C.belly);
    // aileron & flap: garis gelap di permukaan atas
    L.add('aileron_seam', T([s * 6.5, 0.55, 1.67], [s * 10.5, 0.15, 1.67], 0.025), C.dark);
    L.add('flap_seam', T([s * 1.3, 1.05, 1.67], [s * 6.4, 0.6, 1.67], 0.025), C.dark);
    L.add('wing_spar_seam', T([s * 1.2, -1.2, 1.67], [s * 10.6, -0.6, 1.67], 0.018), C.olive2);
    L.e('nav_light', C.glass, s * 11.02, -0.4, 1.51, 0.06, 0.2, 0.06);

    // ---- mesin: nacelle panjang, cowl bundar, knalpot, baling-baling 3 bilah ----
    const x = s * 3.6, pr = s < 0 ? 'r_propL' : 'r_propR';
    L.e('nacelle', C.olive, x, -1.0, 1.45, 0.72, 3.3, 0.78);
    L.add('nacelle_belly', E(x, -1.0, 1.45, 0.72, 3.3, 0.78) + ' | intersect(' + B(x, -1, 0.95, 2, 8, 0.6) + ')', C.belly);
    L.c('cowl', C.olive2, x, -3.7, 1.5, 0.82, 1.1, 'y');
    L.add('cowl_lip', ring(x, -4.25, 1.5, 0.74, 0.08), C.dark);
    L.c('engine_face', C.iron, x, -4.18, 1.5, 0.68, 0.06, 'y');
    for (let k = 0; k < 9; k++) { const a = (k * 2 * Math.PI) / 9; // silinder mesin radial terlihat di dalam cowl
      L.e('cylinder', C.iron, x + Math.cos(a) * 0.45, -4.15, 1.5 + Math.sin(a) * 0.45, 0.11, 0.1, 0.11); }
    for (const dz of [-0.35, 0.35]) L.t('exhaust', C.exhaust, [x + s * 0.78, -3.3, 1.5 + dz], [x + s * 0.8, -2.2, 1.45 + dz], 0.07);
    L.e(pr + '_spinner', C.dark, x, -4.55, 1.5, 0.24, 0.42, 0.24);
    for (let j = 0; j < 3; j++) { const a = (j * 2 * Math.PI) / 3 + Math.PI / 2;
      L.add(pr + '_blade', 'box(0.22,0.06,1.55) | bevel(sharp,0.03) | move(0,0,0.95) | rot(0,' + f((a * 180) / Math.PI - 90) + ',0) | move' + P(x, -4.62, 1.5), C.dark); }
    L.b('gear_door', C.dark, x, 0.2, 0.68, 0.02, 1.6, 0.01); // garis pintu roda terlipat di perut nacelle
  }

  // ---- ekor: stabilizer datar + dua sirip tegak di ujungnya ----
  for (const s of [-1, 1]) {
    L.add('tailplane', ex([[0, 6.0], [s * 4.3, 6.6], [s * 4.3, 7.9], [0, 8.4]], 1.94, 2.08), C.olive);
    L.add('elevator_seam', T([s * 0.4, 7.55, 2.09], [s * 4.2, 7.45, 2.09], 0.02), C.dark);
    L.b('fin', C.olive, s * 4.3, 7.35, 2.55, 0.14, 1.9, 1.25);
    L.e('fin_top', C.olive, s * 4.3, 7.4, 3.15, 0.07, 0.95, 0.55);
    L.e('fin_bottom', C.olive, s * 4.3, 7.35, 1.95, 0.07, 0.8, 0.35);
    L.add('rudder_seam', T([s * 4.38, 7.85, 1.75], [s * 4.38, 7.85, 3.5], 0.02), C.dark);
  }
  L.e('tail_glass', C.glass, 0, 8.25, 2.0, 0.2, 0.3, 0.25);

  // ---- detail badan: garis panel, pintu ruang bom, antena ----
  for (const y of [-6.0, -3.0, 0.0, 2.6, 5.0]) {
    const [a, b, z] = zAt(y);
    L.add('panel_seam', path(seq(0.15, Math.PI - 0.15, 17).map((t) => [a * 1.005 * Math.cos(t), y, z + b * 1.005 * Math.sin(t)]), 0.015), C.olive2);
  }
  L.b('bomb_bay_l', C.dark, -0.32, -0.8, 0.35, 0.02, 4.2, 0.012);
  L.b('bomb_bay_r', C.dark, 0.32, -0.8, 0.35, 0.02, 4.2, 0.012);
  L.b('bomb_bay_c', C.dark, 0, -0.8, 0.34, 0.66, 0.02, 0.012);
  L.t('antenna_mast', C.dark, [0, -3.4, 2.85], [0, -3.2, 3.35], 0.03);
  L.t('antenna_wire', C.dark, [0, -3.2, 3.35], [0, 7.0, 2.45], 0.008);
  L.e('pitot', C.zinc, 0.9, -8.0, 1.3, 0.02, 0.25, 0.02);
  return L;
}

const models = { 'pesawat-pengebom-40an': pengebom };
fs.mkdirSync(OUT, { recursive: true });
for (const [k, fn] of Object.entries(models)) {
  const L = fn();
  fs.writeFileSync(OUT + '/' + k + '.forma',
    '# dibuat oleh tools/forma/kit-pengebom.mjs; edit generatornya, bukan file ini\n# 027; pengebom bermesin dua generik awal 1940-an, tanpa lambang. Ukuran perkiraan.\n' + L.L.join('\n') + '\n');
  console.log(k, L.L.length + ' nodes');
}
