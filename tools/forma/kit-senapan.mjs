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
// Pakai: node tools/forma/kit-senapan.mjs → assets/forma/src/senapan-bolt.forma, kompilasi forma-build.mjs, lalu tools/forma/tanam-tekstur.py senapan-bolt
import fs from 'node:fs';
import { f, M, hex, pts2, P } from './kit-kendaraan.mjs';
const OUT = 'assets/forma/src';
const mat = (n, h, r = 0.8, m = 0) => M(n, hex(h).map((v) => v ** 1.18), r, m);
const C = {
  kayu: mat('wood', '#754a2c', 0.55),
  besi: mat('iron', '#4b5053', 0.4, 0.65),
  besiAus: mat('iron', '#808487', 0.34, 0.75),
  hitam: mat('black', '#151617', 0.5, 0.2),
};
const BORE = 0.045;

const B = (x, y, z, w, d, h) => 'box(' + [w, d, h].map(f).join(',') + ') | move' + P(x, y, z);
const E = (x, y, z, a, b, c, n = 24) => 'sphere(1,segs=' + n + ') | scale(' + [a, b, c].map(f).join(',') + ') | move' + P(x, y, z);
const CY = (x, y, z, r, h, axis = 'y', segs = 28) => 'cyl(' + f(r) + ',' + f(h) + ',segs=' + segs + ',axis=' + axis + ') | move' + P(x, y, z);
const path = (ps, r) => 'tube([' + ps.map((a) => P(...a)).join(',') + '], r=' + f(r) + ')';
const loft = (st, seg = 56) => 'loft([' + st.map(([y, ps]) => '(' + f(y) + ',' + pts2(ps) + ')').join(',') + '], segs=' + seg + ') | rot(90,0,0) | scale(1,-1,1)';
// profil [[jari-jari, y], …] diputar di sumbu laras (z = BORE)
const tutupProfil = (p) => (p[0][0] > 1e-6 && p.at(-1)[0] > 1e-6 && (p[0][0] !== p.at(-1)[0] || p[0][1] !== p.at(-1)[1]) ? [...p, p[0]] : p); // profil yang tidak menyentuh sumbu = berongga, harus ditutup sendiri
const bubut = (ps, seg = 32, z = BORE) => 'revolve(' + pts2(tutupProfil(ps)) + ', segs=' + seg + ') | rot(90,0,0) | scale(1,-1,1) | move' + P(0, 0, z);
// pelat: garis luar [[y, z], …] setebal w di posisi x
const pelat = (ps, w, x = 0) => 'extrude2d(' + pts2(ps) + ', z0=' + f(-w / 2) + ', z1=' + f(w / 2) + ') | rot(90,0,90) | move' + P(x, 0, 0);
const seq = (a, b, n) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));
const gabung = (a) => a.reduce((x, y) => x + ' | add(' + y + ')');
// kurva mulus (Catmull-Rom) lewat titik-titik kunci: bentuk organik tanpa patahan
const halus = (a, n = 5, tutup = false) => {
  const o = [], N = a.length, at = (i) => (tutup ? a[(i + N) % N] : a[Math.max(0, Math.min(N - 1, i))]);
  for (let i = 0; i < (tutup ? N : N - 1); i++) for (let k = 0; k < n; k++) {
    const t = k / n, [p, q, r, s] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    o.push(q.map((v, j) => 0.5 * (2 * v + (r[j] - p[j]) * t + (2 * p[j] - 5 * v + 4 * r[j] - s[j]) * t * t + (3 * v - p[j] - 3 * r[j] + s[j]) * t ** 3)));
  }
  if (!tutup) o.push(a[N - 1]);
  return o;
};
// penampang membulat (superelips): setengah lebar hw, tepi atas zt, tepi bawah zb. p < 1 → lebih kotak.
const pen = (hw, zt, zb, p = 0.55, n = 40) => {
  const zc = (zt + zb) / 2, hh = (zt - zb) / 2;
  return Array.from({ length: n }, (_, i) => {
    const t = (i * 2 * Math.PI) / n, c = Math.cos(t), s = Math.sin(t);
    return [hw * Math.sign(c) * Math.abs(c) ** p, zc + hh * Math.sign(s) * Math.abs(s) ** p];
  });
};
// sekrup berkepala alur; sumbu 'x' (sisi) atau 'z' (bawah)
const sekrup = (x, y, z, r, sumbu) => {
  const t = 0.0024, s = sumbu === 'x' ? Math.sign(x) : Math.sign(z), T = f(t);
  return sumbu === 'x'
    ? CY(x, y, z, r, t, 'x', 18) + ' | cut(box(0.0016,' + f(r * 3) + ',' + f(r * 0.3) + ') | rot(' + f((y * 9001) % 90) + ',0,0) | move' + P(x + s * t * 0.5, y, z) + ')'
    : CY(x, y, z, r, t, 'z', 18) + ' | cut(box(' + f(r * 3) + ',' + f(r * 0.3) + ',0.0016) | move' + P(x, y, z + s * t * 0.5) + ')';
};
class Model {
  constructor() { this.L = []; this.i = 0; this.lukis = {}; }
  add(n, s, m, lukis) { const k = n + '_' + this.i++; this.L.push(k + ' = ' + s + ' | ' + m); if (lukis) this.lukis[k] = lukis; }
}

// Popor kayu, dari pelat popor (belakang) ke ujung popor (depan): [y, setengah lebar, atas, bawah, kekotakan].
// Titik kunci dihaluskan Catmull-Rom supaya pergelangan & gagang setengah pistol mengalir, tidak bersegi.
const POPOR = halus([
  [0.330, 0.0205, 0.010, -0.117, 0.70], // pelat popor (tumit atas, jari kaki bawah)
  [0.318, 0.0222, 0.014, -0.114, 0.70],
  [0.260, 0.0222, 0.0175, -0.099, 0.74],
  [0.200, 0.0208, 0.0185, -0.084, 0.78],
  [0.150, 0.0186, 0.0185, -0.0715, 0.82],
  [0.118, 0.0170, 0.0190, -0.0670, 0.86], // tonjolan gagang setengah pistol
  [0.092, 0.0162, 0.0215, -0.0610, 0.90],
  [0.070, 0.0162, 0.0262, -0.0480, 0.90], // pergelangan, paling ramping
  [0.048, 0.0182, 0.0320, -0.0355, 0.74],
  [0.022, 0.0212, 0.0358, -0.0302, 0.58],
  [-0.030, 0.0224, 0.0365, -0.0300, 0.52],
  [-0.080, 0.0222, 0.0365, -0.0285, 0.52], // dudukan magasen
  [-0.112, 0.0206, 0.0362, -0.0150, 0.56],
  [-0.160, 0.0194, 0.0360, -0.0085, 0.60],
  [-0.300, 0.0182, 0.0360, -0.0040, 0.62],
  [-0.480, 0.0162, 0.0358, 0.0020, 0.64],
  [-0.550, 0.0150, 0.0352, 0.0050, 0.68],
  [-0.572, 0.0122, 0.0335, 0.0090, 0.74], // ujung popor
], 4);
const yAt = (y) => { // setengah lebar, atas, bawah, kekotakan popor di posisi y
  for (let i = 1; i < POPOR.length; i++) if (y >= POPOR[i][0]) {
    const A = POPOR[i - 1], Z = POPOR[i], u = (y - A[0]) / (Z[0] - A[0]);
    return [1, 2, 3, 4].map((k) => A[k] + (Z[k] - A[k]) * u);
  }
  return POPOR[POPOR.length - 1].slice(1);
};
// gelang pengikat: melingkari popor + penutup laras di posisi y, tepinya membulat
const gelang = (y, tebal, atas) => loft([[0.5, 0], [0.42, 0.0018], [-0.42, 0.0018], [-0.5, 0]].map(([u, g]) => { const [a, , b] = yAt(y + u * tebal); return [y + u * tebal, pen(a + 0.0006 + g, atas + g, b - 0.0006 - g, 0.62)]; }));

function senapanBolt() {
  const L = new Model(), kayu = { arah: 'y', skala: 0.8 };

  // ---- popor: satu loft kayu; pelat popor besi dipotong dari loft yang sama, alur jari dan celah tali benar-benar dicoak ----
  const popor = loft(POPOR.map(([y, a, t, b, p]) => [y, pen(a, t, b, p)]));
  const plt = B(0, 0.329, -0.06, 0.1, 0.007, 0.3);
  const celah = 'cyl(0.0105,0.09,segs=24,axis=x) | scale(1,1.75,1) | move' + P(0, 0.205, -0.040);
  const alur = [-1, 1].map((s) => 'sphere(1,segs=28) | scale(0.0042,0.135,0.0052) | move' + P(s * 0.0205, -0.255, 0.0185));
  L.add('stock', popor + ' | cut(' + plt + ') | cut(' + celah + ')' + alur.map((a) => ' | cut(' + a + ')').join('') + ' | cut(' + CY(0, -0.2, BORE, 0.0152, 0.62) + ')', C.kayu, kayu);
  L.add('butt_plate', popor + ' | intersect(' + plt + ') | add(' + pelat(halus([[0.330, 0.006], [0.316, 0.0145], [0.292, 0.0182], [0.276, 0.0188], [0.276, 0.0202], [0.292, 0.0198], [0.318, 0.0165], [0.332, 0.010]], 3, true), 0.013) + ')', C.besi);
  L.add('butt_screw', gabung([[0.3335, -0.022], [0.3335, -0.098]].map(([y, z]) => CY(0, y, z, 0.0042, 0.003, 'y', 18) + ' | cut(box(0.012,0.0016,0.0013) | move' + P(0, y + 0.0014, z) + ')')), C.besiAus);
  // cakram bongkar baut + lapisan celah tali
  L.add('stock_disc', gabung([-1, 1].map((s) => CY(s * 0.0176, 0.150, -0.027, 0.0125, 0.004, 'x') + ' | cut(' + CY(s * 0.0196, 0.150, -0.027, 0.0045, 0.004, 'x', 18) + ')')), C.besiAus);
  L.add('sling_slot', 'cyl(0.0112,0.0408,segs=24,axis=x) | scale(1,1.72,1) | cut(cyl(0.0092,0.08,segs=24,axis=x) | scale(1,1.78,1)) | move' + P(0, 0.205, -0.040), C.besi);
  // penutup laras atas dari kayu: selongsong setengah lingkaran, dari pejera belakang sampai gelang depan
  L.add('handguard', bubut([[0.0128, -0.202], [0.0186, -0.202], [0.0192, -0.206], [0.0186, -0.36], [0.0168, -0.548], [0.0160, -0.553], [0.0115, -0.553]], 40) + ' | intersect(' + B(0, -0.37, BORE + 0.0135, 0.06, 0.4, 0.045) + ')', C.kayu, kayu);

  // ---- gelang pengikat + pegas + mata tali ----
  L.add('band', gelang(-0.37, 0.017, BORE + 0.0186), C.besi);
  L.add('band', gelang(-0.556, 0.030, BORE + 0.0162) + ' | add(' + sekrup(-0.0185, -0.556, 0.014, 0.0042, 'x') + ')', C.besi);
  L.add('band_spring', B(-0.0188, -0.342, 0.022, 0.0028, 0.040, 0.0062) + ' | bevel(sharp,0.0009)', C.besiAus);
  L.add('sling_swivel', 'torus(0.0088,0.0019,segs=26) | scale(1,1,1) | rot(0,90,0) | move' + P(0, -0.37, -0.0145) + ' | add(' + B(0, -0.37, -0.0055, 0.011, 0.009, 0.006) + ') | add(torus(0.0088,0.0019,segs=26) | rot(0,90,0) | move' + P(0, 0.232, -0.1035) + ') | add(' + B(0, 0.232, -0.0945, 0.013, 0.026, 0.005) + ' | bevel(sharp,0.0014))', C.besi);

  // ---- badan (receiver): satu bubutan, dicoak untuk celah pengisian; rel kiri, pelat bawah, lidah belakang ----
  L.add('receiver', bubut([[0.0110, 0.064], [0.0176, 0.064], [0.0186, 0.0615], [0.0186, 0.031], [0.0172, 0.028], [0.0172, -0.066], [0.0188, -0.070], [0.0196, -0.074], [0.0196, -0.102], [0.0180, -0.107], [0.0110, -0.107]], 44)
    + ' | cut(' + B(-0.006, -0.0185, BORE + 0.017, 0.040, 0.088, 0.026) + ') | cut(' + B(-0.02, -0.0185, BORE + 0.001, 0.0215, 0.088, 0.013) + ' | bevel(sharp,0.003))'
    + ' | add(' + pelat(halus([[0.060, 0.030], [0.060, 0.041], [0.078, 0.0365], [0.100, 0.0245], [0.104, 0.0195], [0.092, 0.0215], [0.074, 0.0262]], 3, true), 0.0135) + ')', C.besi);
  L.add('stripper_guide', B(0, 0.0355, BORE + 0.0215, 0.022, 0.010, 0.010) + ' | bevel(sharp,0.002) | cut(' + B(0, 0.0355, BORE + 0.0255, 0.0125, 0.03, 0.010) + ')', C.besi);
  L.add('bolt_stop', B(0.0195, 0.044, BORE - 0.001, 0.005, 0.034, 0.011) + ' | bevel(sharp,0.0018) | add(' + CY(0.0195, 0.060, BORE - 0.001, 0.0068, 0.0052, 'x', 20) + ')', C.besiAus);
  L.add('follower', B(0, -0.0185, BORE - 0.0085, 0.017, 0.080, 0.004) + ' | bevel(sharp,0.0012)', C.besiAus);

  // ---- laras bertingkat: satu bubutan berlubang ----
  L.add('barrel', bubut([[0, -0.098], [0.0158, -0.098], [0.0155, -0.150], [0.0142, -0.166], [0.0136, -0.205], [0.0127, -0.214], [0.0122, -0.44], [0.0114, -0.450], [0.0104, -0.60], [0.0099, -0.768], [0.0106, -0.770], [0.0106, -0.7775], [0.0090, -0.7805], [0.0050, -0.7795], [0.0042, -0.770], [0.0042, -0.70], [0, -0.70]], 36), C.besi, { arah: 'y' });
  L.add('cleaning_rod', bubut([[0, -0.55], [0.0031, -0.55], [0.0031, -0.742], [0.0042, -0.746], [0.0046, -0.752], [0.0046, -0.763], [0.0034, -0.768], [0, -0.769]], 16, BORE - 0.0172), C.besiAus, { arah: 'y' });
  L.add('bayonet_lug', pelat([[-0.572, 0.016], [-0.572, 0.026], [-0.628, 0.0285], [-0.632, 0.024], [-0.622, 0.0205], [-0.622, 0.015]], 0.0085) + ' | bevel(sharp,0.0014)', C.besi);

  // ---- pejera depan bertudung ----
  L.add('front_sight', bubut([[0.0094, -0.733], [0.0122, -0.733], [0.0130, -0.736], [0.0130, -0.758], [0.0122, -0.761], [0.0094, -0.761]], 30) + ' | add(' + pelat([[-0.732, BORE + 0.010], [-0.735, BORE + 0.020], [-0.759, BORE + 0.020], [-0.763, BORE + 0.010]], 0.011) + ' | bevel(sharp,0.0014))', C.besi);
  L.add('front_blade', pelat([[-0.741, BORE + 0.018], [-0.746, BORE + 0.0325], [-0.750, BORE + 0.0325], [-0.752, BORE + 0.018]], 0.0024), C.hitam);
  L.add('front_hood', bubut([[0.0112, -0.733], [0.0130, -0.733], [0.0130, -0.763], [0.0112, -0.763]], 32, BORE + 0.0225) + ' | cut(' + B(0, -0.748, BORE + 0.008, 0.05, 0.05, 0.022) + ') | cut(' + CY(0, -0.748, BORE + 0.036, 0.0034, 0.02, 'z', 16) + ')', C.besi);

  // ---- pejera belakang: dudukan melengkung, daun tangga, penggeser berkenop ----
  L.add('rear_base', pelat(halus([[-0.128, BORE + 0.012], [-0.130, BORE + 0.0215], [-0.150, BORE + 0.0245], [-0.176, BORE + 0.0205], [-0.200, BORE + 0.0165], [-0.202, BORE + 0.010], [-0.165, BORE + 0.009]], 4, true), 0.0215) + ' | bevel(sharp,0.0016)', C.besi);
  L.add('rear_leaf', 'box(0.0150,0.066,0.0034) | bevel(sharp,0.0007) | cut(' + gabung(seq(-0.026, 0.022, 9).map((y) => 'box(0.0052,0.0014,0.002) | move' + P(-0.0050, y, 0.0017))) + ') | rot(8,0,0) | move' + P(0, -0.163, BORE + 0.0244) + ' | add(' + CY(0, -0.1945, BORE + 0.0186, 0.0030, 0.0185, 'x', 16) + ')', C.besiAus);
  L.add('rear_slider', 'box(0.0245,0.0105,0.0085) | bevel(sharp,0.0016) | add(' + gabung([-1, 1].map((s) => CY(s * 0.0132, 0, 0, 0.0044, 0.0042, 'x', 18))) + ') | rot(8,0,0) | move' + P(0, -0.172, BORE + 0.0231), C.besi);
  L.add('rear_notch', B(0, -0.1325, BORE + 0.0325, 0.0165, 0.0042, 0.010) + ' | bevel(sharp,0.0009) | cut(box(0.0042,0.02,0.0042) | rot(0,45,0) | move' + P(0, -0.1325, BORE + 0.0372) + ')', C.besi);

  // ---- magasen, pelindung pelatuk (satu busur pipih), pelatuk ----
  L.add('floorplate', loft(halus([[0.012, 0.0075, 1], [0.004, 0.0118, 1], [-0.020, 0.0128, 1], [-0.066, 0.0128, 1], [-0.090, 0.0105, 1], [-0.106, 0.0050, 1]], 3).map(([y, a]) => { const [, , b] = yAt(y); return [y, pen(a, b + 0.004, b - 0.0042, 0.62, 28)]; }), 32) + ' | add(' + CY(0, -0.002, -0.0352, 0.0032, 0.003, 'z', 14) + ')', C.besi);
  const busurP = seq(Math.PI, 2 * Math.PI, 19).map((t) => [0.0165 - 0.0375 * Math.cos(t) * -1, -0.0335 + 0.0295 * Math.sin(t) * (1 - 0.10 * Math.cos(t))]); // [y, z]
  const pipih = (A, t) => { const o = [], n = []; A.forEach((p, i) => { const q = A[Math.min(A.length - 1, i + 1)], r = A[Math.max(0, i - 1)], d = [q[0] - r[0], q[1] - r[1]], l = Math.hypot(...d); o.push([p[0] - (d[1] / l) * t, p[1] + (d[0] / l) * t]); n.unshift([p[0] + (d[1] / l) * t, p[1] - (d[0] / l) * t]); }); return [...o, ...n]; };
  L.add('trigger_guard', pelat(pipih(busurP, 0.0017), 0.0108) + ' | bevel(sharp,0.0008) | add(' + loft(halus([[0.108, 0.0046, -0.0655], [0.094, 0.0068, -0.0610], [0.074, 0.0070, -0.0495], [0.056, 0.0068, -0.0385], [0.046, 0.0062, -0.0345]], 3).map(([y, a, z]) => [y, pen(a, z + 0.0035, z - 0.0030, 0.62, 24)]), 28) + ')', C.besi);
  L.add('trigger', pelat(halus([[0.004, -0.026], [0.006, -0.036], [0.0015, -0.046], [-0.0055, -0.0535], [-0.0085, -0.0530], [-0.0040, -0.0450], [-0.0015, -0.036], [-0.004, -0.026]], 4, true), 0.0066) + ' | bevel(sharp,0.0012)', C.besiAus);
  L.add('guard_screw', gabung([sekrup(0, -0.050, yAt(-0.050)[2] - 0.0045, 0.0046, 'z'), sekrup(0, 0.082, -0.0562, 0.0044, 'z')]), C.besiAus);
  L.add('side_screw', gabung([-1, 1].flatMap((s) => [[-0.092, 0.010], [0.030, 0.008]].map(([y, z]) => sekrup(s * (yAt(y)[0] + 0.0004), y, z, 0.0052, 'x')))), C.besiAus);

  // ---- baut & tuas kokang (part r_baut) ----
  L.add('r_baut_body', bubut([[0, 0.118], [0.0102, 0.118], [0.0102, -0.072], [0.0088, -0.076], [0, -0.076]], 30) + ' | cut(' + gabung([[-0.030, 0.0032], [-0.012, 0.0032]].map(([y, r]) => 'cyl(' + r + ',0.02,segs=14,axis=x) | scale(1,1.7,1) | move' + P(-0.0135, y, BORE + 0.0035))) + ')', C.besiAus, { arah: 'y', bersih: 0.5 });
  L.add('r_baut_extractor', pelat([[0.004, 0.0030], [0.006, -0.0030], [-0.066, -0.0030], [-0.0705, -0.0010], [-0.0705, 0.0030]], 0.0030) + ' | bevel(sharp,0.0007) | move' + P(-0.0104, 0, BORE - 0.0008), C.besi);
  L.add('r_baut_shroud', bubut(halus([[0.0098, 0.106], [0.0128, 0.107], [0.0136, 0.112], [0.0134, 0.128], [0.0120, 0.139], [0.0088, 0.1445]], 3).concat([[0, 0.1455], [0, 0.106]]), 30) + ' | cut(' + B(0, 0.146, BORE + 0.0085, 0.0085, 0.03, 0.011) + ')', C.besi);
  L.add('r_baut_cocking', bubut([[0, 0.136], [0.0058, 0.136], [0.0062, 0.148], [0.0054, 0.1545], [0.0030, 0.1570], [0, 0.1572]], 22), C.besiAus);
  L.add('r_baut_safety', CY(0, 0.127, BORE + 0.0125, 0.0050, 0.022, 'y', 20) + ' | add(' + pelat(halus([[0.128, BORE + 0.014], [0.127, BORE + 0.028], [0.131, BORE + 0.0335], [0.138, BORE + 0.0335], [0.1395, BORE + 0.0280], [0.1365, BORE + 0.014]], 4, true), 0.0048) + ' | bevel(sharp,0.0010))', C.besi);
  const TS = halus([[-0.004, 0.078, BORE], [-0.016, 0.078, BORE - 0.0010], [-0.030, 0.0795, BORE - 0.0080], [-0.0415, 0.083, BORE - 0.0215], [-0.0470, 0.0870, BORE - 0.0360]], 4);
  L.add('r_baut_handle', path(TS, 0.0047) + ' | add(' + E(-0.012, 0.078, BORE - 0.0005, 0.0085, 0.0098, 0.0084) + ') | add(' + E(-0.0482, 0.0884, BORE - 0.0430, 0.0112, 0.0112, 0.0112, 32) + ')', C.besiAus, { bersih: 0.4 });
  return L;
}

const models = { 'senapan-bolt': senapanBolt };
fs.mkdirSync(OUT, { recursive: true });
for (const [k, fn] of Object.entries(models)) {
  const L = fn();
  fs.writeFileSync(OUT + '/' + k + '.forma',
    '# dibuat oleh tools/forma/kit-senapan.mjs; edit generatornya, bukan file ini\n# senapan bolt-action generik era Perang Dunia II, tanpa tulisan/lambang. Asal = pelatuk.\n# lukis: ' + JSON.stringify({ px: 2048, uk: 0.22, tumpul: 0.005, bagian: L.lukis }) + '\n' + L.L.join('\n') + '\n');
  console.log(k, L.L.length + ' nodes');
}
