// Kit senapan genggam. Saat ini satu aset: senapan bolt-action generik era Perang Dunia II (`senapan-bolt`).
// Dibuat sebagai pembanding 1:1 senapan Tripo (assets/tokoh/senapan-tripo.glb) supaya tokoh seri punya senapan Sculta
// yang bisa direvisi dan tuas kokangnya bisa digerakkan.
//
// Koordinat Sculta: x = lebar, y = panjang (DEPAN/moncong di y negatif), z = atas, meter ukuran asli.
// Titik asal (0,0,0) = pelatuk (tempat jari telunjuk), supaya mudah ditaruh di tangan (sama dengan pembungkus
// senapan di engine/gerak-lapis.js: origin = gagang pelatuk). Sumbu laras di z = BORE.
// Sisi KANAN senapan (penembak tangan kanan) = x negatif (depan -y, atas +z).
//
// Ukuran (dari senapan bolt-action militer sejenis, tanpa merek; selebihnya perkiraan):
//   panjang total 1,11 m (moncong y = -0,78 … pelat popor y = +0,33), panjang tarik (pelatuk → popor) 0,33 m,
//   laras menonjol ±0,20 m di depan ujung popor, tinggi popor di pelat 0,14 m, lebar popor ±0,045 m.
// Tanpa tulisan, nomor seri, cap, atau lambang.
//
// Part gerak: r_baut_* = baut/tuas kokang. Poros = sumbu laras di belakang badan (engine: [0, BORE, -0.07]).
//   Kokang: parts.baut.rotation.z = -sudut (angkat tuas, maks ±90°), lalu tarik ke belakang parts.baut.position.z -= tarik (maks 0,10 m). Opsi poros: ARTILERI_OPSI['senapan-bolt'].
//   Pose diam: tuas turun ke kanan, baut tertutup.
// Pakai: node tools/forma/kit-senapan.mjs → assets/forma/src/senapan-bolt.forma
import fs from 'node:fs';
import { f, M, hex, pts2, P } from './kit-kendaraan.mjs';
const OUT = 'assets/forma/src';
const mat = (n, h, r = 0.8, m = 0) => M(n, hex(h).map((v) => v ** 1.18), r, m);
const C = {
  kayu: mat('wood', '#8f5530', 0.6),
  kayuGelap: mat('wood', '#4a2a16', 0.7),
  besi: mat('iron', '#2c2f31', 0.42, 0.55),
  besiAus: mat('iron', '#4a4d4f', 0.35, 0.6),
  hitam: mat('black', '#151617', 0.5, 0.2),
};
const BORE = 0.045;

const B = (x, y, z, w, d, h) => 'box(' + [w, d, h].map(f).join(',') + ') | move' + P(x, y, z);
const E = (x, y, z, a, b, c) => 'sphere(1,segs=20) | scale(' + [a, b, c].map(f).join(',') + ') | move' + P(x, y, z);
const CY = (x, y, z, r, h, axis = 'y', segs = 24) => 'cyl(' + f(r) + ',' + f(h) + ',segs=' + segs + ',axis=' + axis + ') | move' + P(x, y, z);
const path = (ps, r) => 'tube([' + ps.map((a) => P(...a)).join(',') + '], r=' + f(r) + ')';
const loft = (st) => 'loft([' + st.map(([y, ps]) => '(' + f(y) + ',' + pts2(ps) + ')').join(',') + '], segs=48) | rot(90,0,0) | scale(1,-1,1)';
const seq = (a, b, n) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));
// penampang membulat (superelips): setengah lebar hw, tepi atas zt, tepi bawah zb. p < 1 → lebih kotak.
const pen = (hw, zt, zb, p = 0.55, n = 32) => {
  const zc = (zt + zb) / 2, hh = (zt - zb) / 2;
  return Array.from({ length: n }, (_, i) => {
    const t = (i * 2 * Math.PI) / n, c = Math.cos(t), s = Math.sin(t);
    return [hw * Math.sign(c) * Math.abs(c) ** p, zc + hh * Math.sign(s) * Math.abs(s) ** p];
  });
};
class Model {
  constructor() { this.L = []; this.i = 0; }
  add(n, s, m) { this.L.push(n + '_' + this.i++ + ' = ' + s + ' | ' + m); }
}

// Popor kayu, dari pelat popor (belakang) ke ujung popor (depan): [y, setengah lebar, atas, bawah].
const POPOR = [
  [0.330, 0.021, 0.012, -0.118], // pelat popor (tumit atas, jari kaki bawah)
  [0.318, 0.022, 0.015, -0.115],
  [0.260, 0.0215, 0.018, -0.098],
  [0.200, 0.020, 0.019, -0.082],
  [0.150, 0.018, 0.019, -0.068],
  [0.125, 0.0165, 0.020, -0.062],
  [0.105, 0.0158, 0.021, -0.066], // gagang pistol: tonjolan bawah di belakang pelindung pelatuk
  [0.085, 0.0155, 0.023, -0.068],
  [0.065, 0.016, 0.028, -0.055], // pergelangan, paling ramping
  [0.048, 0.018, 0.033, -0.036],
  [0.030, 0.021, 0.036, -0.030],
  [-0.085, 0.022, 0.036, -0.030], // dudukan magasen
  [-0.110, 0.020, 0.036, -0.012],
  [-0.300, 0.018, 0.036, -0.004],
  [-0.480, 0.016, 0.036, 0.002],
  [-0.565, 0.0145, 0.035, 0.006], // ujung popor
];
const yAt = (y) => { // setengah lebar, atas, bawah popor di posisi y
  for (let i = 1; i < POPOR.length; i++) if (y >= POPOR[i][0]) {
    const [y0, a0, t0, b0] = POPOR[i - 1], [y1, a1, t1, b1] = POPOR[i], u = (y - y0) / (y1 - y0);
    return [a0 + (a1 - a0) * u, t0 + (t1 - t0) * u, b0 + (b1 - b0) * u];
  }
  return POPOR[POPOR.length - 1].slice(1);
};
// cincin pengikat: pelat besi melingkari popor + penutup laras di posisi y
const cincin = (L, y, tebal, atas) => {
  const [a, , b] = yAt(y);
  L.add('band', loft([[y + tebal / 2, pen(a + 0.002, atas, b - 0.002, 0.5)], [y - tebal / 2, pen(a + 0.002, atas, b - 0.002, 0.5)]]), C.besi);
};

function senapanBolt() {
  const L = new Model();

  // ---- popor: satu loft kayu; pelat popor besi dipotong dari loft yang sama ----
  const popor = loft(POPOR.map(([y, a, t, b]) => [y, pen(a, t, b, y > 0.1 ? 0.62 : 0.5)]));
  const pelat = B(0, 0.329, -0.06, 0.1, 0.006, 0.3);
  const lubangTali = 'cyl(0.011,0.06,segs=20,axis=x) | scale(1,1.6,1) | move' + P(0, 0.2, -0.045); // celah tali sandang menembus popor
  L.add('stock', popor + ' | cut(' + pelat + ') | cut(' + lubangTali + ')', C.kayu);
  L.add('butt_plate', popor + ' | intersect(' + pelat + ')', C.besi);
  L.add('butt_plate_tang', path([[0, 0.329, 0.008], [0, 0.31, 0.016], [0, 0.27, 0.022]], 0.004), C.besi); // lidah pelat di atas popor
  for (const z of [-0.02, -0.105]) L.add('butt_screw', CY(0, 0.333, z, 0.004, 0.003, 'y', 12), C.besiAus);
  // cakram besi di sisi popor + lapisan celah tali (kayu gelap di dalam lubang)
  for (const s of [-1, 1]) L.add('stock_disc', CY(s * 0.019, 0.15, -0.032, 0.012, 0.004, 'x'), C.besiAus);
  L.add('sling_slot', 'cyl(0.011,0.03,segs=20,axis=x) | scale(1,1.6,1) | move' + P(0, 0.2, -0.045) + ' | cut(cyl(0.0095,0.05,segs=20,axis=x) | scale(1,1.6,1) | move' + P(0, 0.2, -0.045) + ')', C.besi);
  // alur jari di sisi popor depan (dua sisi)
  for (const s of [-1, 1]) L.add('finger_groove', path(seq(-0.13, -0.38, 6).map((y) => { const [a, t, b] = yAt(y); return [s * (a + 0.0005), y, b + (t - b) * 0.55]; }), 0.0035), C.kayuGelap);
  // penutup laras atas (kayu) di antara pejera belakang dan cincin depan
  L.add('handguard', CY(0, -0.33, BORE + 0.002, 0.0165, 0.29) + ' | intersect(' + B(0, -0.33, BORE + 0.01, 0.05, 0.3, 0.03) + ')', C.kayu);

  // ---- cincin pengikat + pegas cincin ----
  cincin(L, -0.37, 0.016, BORE + 0.019);
  cincin(L, -0.56, 0.03, BORE + 0.016);
  L.add('band_spring', B(-0.0222, -0.345, 0.02, 0.003, 0.02, 0.006), C.besiAus);
  L.add('sling_swivel_front', 'torus(0.007,0.002,segs=20) | rot(0,90,0) | move' + P(0, -0.37, -0.012), C.besi);
  L.add('sling_swivel_rear', 'torus(0.007,0.002,segs=20) | rot(0,90,0) | move' + P(0, 0.22, -0.094), C.besi);

  // ---- badan (receiver): cincin depan, jembatan belakang, celah pengisian ----
  L.add('receiver', CY(0, -0.02, BORE, 0.0175, 0.16) + ' | cut(' + B(0, 0.005, BORE + 0.016, 0.022, 0.06, 0.016) + ')', C.besi);
  L.add('receiver_ring', CY(0, -0.088, BORE, 0.0195, 0.03), C.besi);
  L.add('receiver_bridge', CY(0, 0.048, BORE, 0.0185, 0.03), C.besi);
  L.add('tang', B(0, 0.078, 0.027, 0.012, 0.04, 0.006) + ' | bevel(all,0.002)', C.besi); // lidah belakang menyatu ke pergelangan
  L.add('stripper_guide', B(0, 0.04, BORE + 0.02, 0.016, 0.012, 0.006), C.besiAus);

  // ---- laras bertingkat ----
  L.add('barrel', CY(0, -0.155, BORE, 0.0145, 0.11), C.besi);
  L.add('barrel', CY(0, -0.335, BORE, 0.0122, 0.25), C.besi);
  L.add('barrel', CY(0, -0.62, BORE, 0.0098, 0.32), C.besi);
  L.add('muzzle', CY(0, -0.775, BORE, 0.0102, 0.012) + ' | cut(' + CY(0, -0.775, BORE, 0.0045, 0.03) + ')', C.besiAus);
  L.add('cleaning_rod', CY(0, -0.66, BORE - 0.017, 0.0032, 0.2), C.besiAus);
  L.add('rod_tip', E(0, -0.762, BORE - 0.017, 0.0042, 0.006, 0.0042), C.besiAus);
  L.add('bayonet_lug', B(0, -0.6, 0.017, 0.008, 0.05, 0.01), C.besi);

  // ---- pejera depan bertudung ----
  L.add('front_base', CY(0, -0.752, BORE, 0.012, 0.024), C.besi);
  L.add('front_post', B(0, -0.752, BORE + 0.018, 0.009, 0.014, 0.016), C.besi);
  L.add('front_blade', B(0, -0.752, BORE + 0.031, 0.0022, 0.008, 0.012), C.hitam);
  // tudung pejera depan: lembaran setengah tabung di atas tiang pejera
  const tudungLuar = CY(0, -0.752, BORE + 0.018, 0.0125, 0.026);
  const tudungDalam = CY(0, -0.752, BORE + 0.018, 0.0098, 0.04);
  L.add('front_hood', tudungLuar + ' | cut(' + tudungDalam + ') | intersect(' + B(0, -0.752, BORE + 0.028, 0.03, 0.03, 0.022) + ')', C.besi);

  // ---- pejera belakang (daun bertangga) ----
  L.add('rear_base', B(0, -0.17, BORE + 0.016, 0.026, 0.06, 0.012) + ' | bevel(all,0.003)', C.besi);
  L.add('rear_leaf', 'box(0.024,0.05,0.004) | rot(-6,0,0) | move' + P(0, -0.165, BORE + 0.025), C.besiAus);
  L.add('rear_slider', B(0, -0.175, BORE + 0.027, 0.028, 0.01, 0.007), C.besi);
  for (const s of [-1, 1]) L.add('rear_ear', B(s * 0.0105, -0.142, BORE + 0.031, 0.003, 0.008, 0.01), C.besi);
  for (const y of [-0.185, -0.175, -0.165, -0.155]) L.add('rear_tick', B(-0.0125, y, BORE + 0.0265, 0.0008, 0.0015, 0.004), C.besiAus);

  // ---- pelindung pelatuk, pelatuk, pelat magasen ----
  L.add('floorplate', B(0, -0.045, -0.034, 0.024, 0.085, 0.006) + ' | bevel(all,0.0025)', C.besi);
  L.add('floor_button', CY(0, -0.003, -0.037, 0.003, 0.003, 'z', 12), C.besiAus);
  // pelindung pelatuk: lengkung elips halus dari pelat magasen ke pergelangan
  L.add('trigger_guard', path(seq(Math.PI, 2 * Math.PI, 15).map((t) => [0, 0.005 + 0.034 * Math.cos(t) - 0.002 * Math.sin(t), -0.032 + 0.028 * Math.sin(t)]), 0.004), C.besi);
  L.add('trigger', path(seq(0, 1, 6).map((u) => [0, -0.003 + 0.006 * u * u - 0.004 * u, -0.029 - 0.022 * u]), 0.0026), C.besi);
  for (const y of [-0.078, 0.055]) L.add('guard_screw', CY(0, y, -0.036, 0.0045, 0.004, 'z', 12), C.besiAus);
  // sekrup silang & cincin sekrup di sisi popor
  for (const s of [-1, 1]) for (const [y, z] of [[-0.06, 0.012], [0.02, 0.006], [-0.24, 0.016]]) L.add('side_screw', CY(s * (yAt(y)[0] + 0.0008), y, z, 0.0045, 0.002, 'x', 14), C.besiAus);

  // ---- baut & tuas kokang (part r_baut) ----
  L.add('r_baut_body', CY(0, 0.04, BORE, 0.0105, 0.15), C.besiAus);
  L.add('r_baut_shroud', CY(0, 0.123, BORE, 0.0125, 0.028), C.besi);
  L.add('r_baut_shroud_cap', E(0, 0.138, BORE, 0.0115, 0.006, 0.0115), C.besi);
  L.add('r_baut_safety', B(0, 0.142, BORE + 0.012, 0.004, 0.006, 0.014) + ' | bevel(all,0.0015)', C.besi);
  L.add('r_baut_root', CY(-0.012, 0.075, BORE, 0.0085, 0.014, 'x'), C.besi);
  L.add('r_baut_handle', path([[-0.012, 0.075, BORE], [-0.03, 0.078, BORE - 0.006], [-0.043, 0.082, BORE - 0.02], [-0.047, 0.086, BORE - 0.033]], 0.0045), C.besi);
  L.add('r_baut_knob', E(-0.048, 0.087, BORE - 0.037, 0.0105, 0.0105, 0.0105), C.besi);
  return L;
}

const models = { 'senapan-bolt': senapanBolt };
fs.mkdirSync(OUT, { recursive: true });
for (const [k, fn] of Object.entries(models)) {
  const L = fn();
  fs.writeFileSync(OUT + '/' + k + '.forma',
    '# dibuat oleh tools/forma/kit-senapan.mjs; edit generatornya, bukan file ini\n# senapan bolt-action generik era Perang Dunia II, tanpa tulisan/lambang. Asal = pelatuk.\n' + L.L.join('\n') + '\n');
  console.log(k, L.L.length + ' nodes');
}
