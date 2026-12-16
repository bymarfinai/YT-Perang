// Kit Los Angeles 1942: kafetaria Broadway dan toko sudut Moderne.
// Foto 1940 LAPL: tiga lengkung, kisi sulur, dua bay tepi, kanopi tengah, frieze.
// Foto Hollywood/Cahuenga 1930-an: sudut melengkung, pita kaca, sirip vertikal, menara pipih, awning.
// Perkiraan: ukuran, warna, sisi tertutup, belakang, utilitas atap; merek generik.
// https://tessa.lapl.org/b12
// https://martinturnbull.com/photo-blog/2024/08/09/looking-north-up-the-600-block-of-s-broadway-including-schabers-cafeteria-desmonds-and-sees-candies-downtown-los-angeles-circa-1928-2/
// https://www.beforethe101.com/post/hollywood-streamline-moderne-cahuenga-dentist
// https://calisphere.org/item/d0e16ecbb35b9ff0e62235d2d707a920/
import fs from 'node:fs';
const OUT = 'assets/forma/src';
fs.mkdirSync(OUT, { recursive: true });
const { sin, cos, PI, atan2, hypot } = Math,
  f = (x) => String(+x.toFixed(5)),
  t = (a) => '(' + a.map(f).join(',') + ')';
const pal = {
  stone: [0.54, 0.48, 0.37],
  plaster: [0.66, 0.63, 0.54],
  brick: [0.31, 0.16, 0.105],
  concrete: [0.29, 0.28, 0.25],
  paint: [0.12, 0.22, 0.18],
  brass: [0.46, 0.29, 0.13],
  glass: [0.1, 0.15, 0.2],
  iron: [0.12, 0.13, 0.12],
  trim: [0.28, 0.15, 0.085],
  skyglass: [0.85, 0.57, 0.24],
  canvas: [0.42, 0.22, 0.12],
  black: [0.07, 0.07, 0.06],
  chrome: [0.4, 0.42, 0.43],
  door: [0.2, 0.12, 0.075],
  zinc: [0.32, 0.34, 0.34],
};
const mat = (m) =>
  'mat("' +
  m +
  '", color=' +
  t(pal[m]) +
  ', roughness=' +
  (['glass', 'brass', 'chrome', 'skyglass'].includes(m) ? 0.23 : 0.86) +
  ', metallic=' +
  (['brass', 'chrome'].includes(m) ? 0.6 : 0) +
  ')';
const arc = (x, z, r, a = 0, b = 180, n = 24) =>
  Array.from({ length: n + 1 }, (_, i) => [
    x + r * cos(((a + ((b - a) * i) / n) * PI) / 180),
    z + r * sin(((a + ((b - a) * i) / n) * PI) / 180),
  ]);
const extr = (pts, a, b) => 'extrude2d([' + pts.map(t).join(',') + '],' + f(a) + ',' + f(b) + ')';
class Kit {
  constructor(key, ref) {
    this.key = key;
    this.i = 0;
    this.L = [
      '# ' +
        key +
        ' (dibuat oleh tools/forma/kit-kota-la42.mjs; edit generatornya, bukan file ini)',
      '# ' + ref,
      '# Ukuran, warna, belakang, sisi tak terlihat dan utilitas atap: perkiraan. Meter; depan -Y.',
    ];
  }
  add(n, s, m) {
    this.L.push(n + '_' + String(++this.i).padStart(4, '0') + ' = ' + s + ' | ' + mat(m));
  }
  box(n, m, x, y, z, w, d, h, b = 0) {
    this.add(
      n,
      'box' + t([w, d, h]) + (b ? ' | bevel(sharp,' + f(b) + ')' : '') + ' | move' + t([x, y, z]),
      m,
    );
  }
  cyl(n, m, x, y, z, r, h, a = 'z') {
    this.add(n, 'cyl(' + f(r) + ',' + f(h) + ',axis=' + a + ') | move' + t([x, y, z]), m);
  }
  rod(n, m, a, b, w = 0.045) {
    const [x, y, z] = a,
      [X, Y, Z] = b,
      dx = X - x,
      dy = Y - y,
      dz = Z - z,
      le = hypot(dx, dy, dz);
    if (le < 0.001) return;
    this.add(
      n,
      'box' +
        t([le + w, w, w]) +
        ' | rot' +
        t([0, (-atan2(dz, hypot(dx, dy)) * 180) / PI, (atan2(dy, dx) * 180) / PI]) +
        ' | move' +
        t([(x + X) / 2, (y + Y) / 2, (z + Z) / 2]),
      m,
    );
  }
  chain(n, m, p, y, w = 0.04) {
    for (let i = 1; i < p.length; i++)
      this.rod(n, m, [p[i - 1][0], y, p[i - 1][1]], [p[i][0], y, p[i][1]], w);
  }
  slab(n, m, p, z, h) {
    this.add(n, extr(p, z - h / 2, z + h / 2), m);
  }
  // A face is a local XZ facade: positive local Y is inward; translate/rotate as unit.
  face(tag, x, y, a, w, H, ops, m = 'brick') {
    const r = (a * PI) / 180,
      P = (u, v, z) => [x + u * cos(r) - v * sin(r), y + u * sin(r) + v * cos(r), z];
    const move = (s) => s + ' | rot(0,0,' + f(a) + ')';
    const box = (n, m, u, v, z, W, D, h, b = 0) =>
      this.add(
        n,
        move('box' + t([W, D, h]) + (b ? ' | bevel(sharp,' + f(b) + ')' : '')) +
          ' | move' +
          t(P(u, v, z)),
        m,
      );
    let wall = 'box' + t([w, 0.42, H]) + ' | move(0,.21,' + f(H / 2) + ')';
    for (const o of ops) {
      const [u, z, W, h, type] = o;
      wall += ' | cut(box' + t([W, 0.49, h]) + ', at=[' + t([u, 0.21, z]) + '])';
    }
    this.add(tag + '_wall', move(wall) + ' | move' + t([x, y, 0]), m);
    for (const [u, z, W, h, type] of ops) {
      const door = type === 'door',
        shop = type === 'shop',
        steel = type === 'service';
      box(
        'recess_' + (door || steel ? 'door' : 'glass'),
        steel ? 'iron' : door ? 'door' : 'glass',
        u,
        0.3,
        z,
        W - 0.05,
        0.055,
        h - 0.05,
      );
      for (const dx of [-W / 2 + 0.055, W / 2 - 0.055])
        box('jamb', 'trim', u + dx, 0.22, z, 0.11, 0.14, h, 0.009);
      for (const dz of [-h / 2 + 0.055, h / 2 - 0.055])
        box('rail', 'trim', u, 0.22, z + dz, W, 0.14, 0.11, 0.009);
      box('lintel', 'stone', u, -0.035, z + h / 2 + 0.075, W + 0.2, 0.15, 0.14, 0.015);
      if (door || steel) {
        box('handle', 'brass', u + W * 0.32, 0.235, z - 0.15, 0.055, 0.11, 0.19, 0.009);
        box('threshold', 'stone', u, -0.14, 0.08, W + 0.35, 0.55, 0.16, 0.012);
      } else {
        box('sill', 'stone', u, -0.07, z - h / 2 - 0.045, W + 0.22, 0.3, 0.09, 0.016);
        box('muntin', 'trim', u, 0.24, z, 0.055, 0.065, h - 0.12);
        box('muntin', 'trim', u, 0.24, z + h * 0.16, W - 0.12, 0.065, 0.055);
        if (shop) box('muntin', 'trim', u, 0.24, z - h * 0.2, W - 0.12, 0.065, 0.055);
      }
    }
    let left = -w / 2;
    for (const op of ops
      .filter((o) => ['door', 'service'].includes(o[4]))
      .sort((a, b) => a[0] - b[0])) {
      const end = op[0] - op[2] / 2 - 0.04;
      if (end - left > 0.05)
        box('plinth', 'stone', (left + end) / 2, -0.035, 0.15, end - left, 0.11, 0.3, 0.012);
      left = op[0] + op[2] / 2 + 0.04;
    }
    if (w / 2 - left > 0.05)
      box('plinth', 'stone', (left + w / 2) / 2, -0.035, 0.15, w / 2 - left, 0.11, 0.3, 0.012);
    return { box, P };
  }
  roof(w, d, H) {
    this.box('roof', 'concrete', 0, 0, H - 0.1, w, d, 0.2);
    for (const s of [-1, 1]) {
      this.box('parapet', 'brick', s * (w / 2 - 0.14), 0, H + 0.3, 0.28, d, 0.6);
      this.box('coping', 'stone', s * (w / 2 - 0.14), 0, H + 0.64, 0.42, d + 0.12, 0.12, 0.02);
      this.box('parapet', 'brick', 0, s * (d / 2 - 0.14), H + 0.3, w - 0.55, 0.28, 0.6);
      this.box('coping', 'stone', 0, s * (d / 2 - 0.14), H + 0.64, w - 0.55, 0.42, 0.12, 0.02);
    }
    this.utilities(w, d, H);
  }
  utilities(w, d, H) {
    for (let j = 1; j < 6; j++)
      this.box('roof_seam', 'black', 0, -d / 2 + (j * d) / 6, H + 0.015, w - 0.7, 0.035, 0.03);
    for (const x of [-w * 0.26, w * 0.26])
      for (const y of [-d * 0.22, d * 0.22]) {
        this.box('vent_base', 'concrete', x, y, H + 0.2, 0.85, 1.05, 0.4, 0.02);
        this.box('vent_cap', 'iron', x, y, H + 0.46, 1.03, 1.23, 0.12, 0.035);
        for (let j = 0; j < 5; j++)
          this.box(
            'vent_louvre',
            'black',
            x + (j - 2) * 0.13,
            y - 0.53,
            H + 0.24,
            0.065,
            0.04,
            0.2,
          );
      }
    for (const y of [-d * 0.19, d * 0.15]) {
      this.box('skylight_curb', 'concrete', 0, y, H + 0.16, 2.1, 1.5, 0.32, 0.025);
      for (const s of [-1, 1]) {
        this.add(
          'skylight_glass',
          'box(1.11,1.50,.055) | rot(0,' + s * 25 + ',0) | move' + t([s * 0.5, y, H + 0.53]),
          'glass',
        );
        for (let j = 0; j < 4; j++)
          this.add(
            'skylight_bar',
            'box(1.14,.055,.065) | rot(0,' +
              s * 25 +
              ',0) | move' +
              t([s * 0.5, y - 0.7 + j * 0.46, H + 0.57]),
            'iron',
          );
      }
      this.box('skylight_ridge', 'iron', 0, y, H + 0.79, 0.1, 1.55, 0.09);
    }
    this.box('stairhouse', 'brick', -w * 0.27, d * 0.32, H + 1.25, 2.7, 2.5, 2.5, 0.025);
    this.box('stairhouse_cap', 'concrete', -w * 0.27, d * 0.32, H + 2.55, 2.95, 2.75, 0.16, 0.02);
    this.box('roof_hatch', 'iron', w * 0.3, d * 0.28, H + 0.25, 1.1, 1.2, 0.5, 0.025);
  }
  service(w, d, H, side = 1) {
    const x = side * (w / 2 + 0.72),
      y = -d * 0.22;
    for (const yy of [-d * 0.36, d * 0.36])
      this.cyl('downpipe', 'zinc', side * (w / 2 + 0.1), yy, H / 2, 0.06, H - 0.1);
    for (const z of [2.9, 5.7].filter((z) => z < H - 0.5)) {
      this.box('escape_deck', 'iron', x, y, z, 1.3, 4.7, 0.075);
      for (const dz of [0.46, 0.92])
        this.box('escape_rail', 'iron', x + side * 0.61, y, z + dz, 0.045, 4.7, 0.045);
      for (let j = 0; j < 9; j++)
        this.box(
          'escape_post',
          'iron',
          x + side * 0.61,
          y - 2.25 + j * 0.56,
          z + 0.46,
          0.045,
          0.045,
          0.92,
        );
      for (const yy of [y - 1.8, y + 1.8])
        this.rod(
          'escape_brace',
          'iron',
          [x + side * 0.55, yy, z - 0.04],
          [side * (w / 2 + 0.04), yy, z - 0.8],
          0.06,
        );
    }
    for (let j = 0; j < 14; j++)
      this.box('escape_tread', 'iron', x, y + 2.05 - j * 0.3, 2.96 + j * 0.195, 0.8, 0.23, 0.045);
    for (const dx of [-0.43, 0.43])
      this.rod('escape_stringer', 'iron', [x + dx, y + 2.05, 2.96], [x + dx, y - 1.85, 5.5], 0.085);
    for (const dx of [-0.25, 0.25])
      this.box('ladder', 'iron', x + dx, y - 2.31, 1.45, 0.045, 0.045, 2.9);
    for (let j = 0; j < 9; j++)
      this.box('ladder_rung', 'iron', x, y - 2.31, 0.2 + j * 0.3, 0.52, 0.045, 0.045);
    for (const dx of [-0.23, 0.23])
      this.box('roof_ladder', 'iron', w * 0.43 + dx, d / 2 + 0.22, H / 2, 0.045, 0.05, H);
    for (let j = 0; j < Math.floor(H / 0.31); j++)
      this.box('roof_rung', 'iron', w * 0.43, d / 2 + 0.22, 0.2 + j * 0.31, 0.48, 0.05, 0.045);
  }
  save() {
    fs.writeFileSync(OUT + '/' + this.key + '.forma', this.L.join('\n') + '\n');
    console.log(this.key, this.i, 'parts');
  }
}
const win = (u, z, w = 1.1, h = 1.5) => [u, z, w, h, 'window'],
  door = (u, z = 1.34, w = 1.2, h = 2.55) => [u, z, w, h, 'service'];
// Cafeteria: central three full-height arches plus two narrow outer bays.
{
  const k = new Kit(
    'fasad-kafetaria-broadway',
    'Foto LAPL 1940 dan Broadway 1928: tiga lengkung, sulur besi, frieze berukir, kanopi pusat, bay tepi.',
  );
  const W = 15.8,
    D = 18,
    H = 10.5,
    y = -D / 2;
  let wall = 'box(15.8,.48,10.5) | move(0,.24,5.25)';
  const centers = [-4.05, 0, 4.05],
    ap = (x, r, b = 0.32) => [[x - r, b], [x + r, b], ...arc(x, 6.45, r, 0, 180, 32)];
  for (const x of centers)
    wall += ' | cut(' + extr(ap(x, 1.62), -0.3, 0.3) + ' | rot(90,0,0), at=[(0,.24,0)])';
  for (const x of [-6.85, 6.85])
    for (const [z, w, h] of [
      [1.62, 1.25, 2.6],
      [6.4, 0.9, 1.35],
    ])
      wall += ' | cut(box' + t([w, 0.55, h]) + ', at=[' + t([x, 0.24, z]) + '])';
  k.add('front_wall', wall + ' | move' + t([0, y, 0]), 'stone');
  for (const x of centers) {
    let gg = extr(ap(x, 1.58, 0.36), -0.025, 0.025) + ' | rot(90,0,0)';
    if (x === 0) gg += ' | cut(box(2.95,.10,2.9), at=[(0,0,1.75)])';
    k.add('arched_glass', gg + ' | move' + t([0, y + 0.3, 0]), 'glass');
    for (const rr of [1.66, 1.8])
      k.chain('arch_mould', 'stone', arc(x, 6.45, rr, 0, 180, 36), y - 0.07, 0.09);
    for (const s of [-1, 1])
      k.box('arch_jamb', 'stone', x + s * 1.7, y - 0.06, 3.38, 0.15, 0.18, 6.1, 0.018);
    for (const z of [3.4, 5.82, 6.45]) k.box('transom', 'brass', x, y + 0.2, z, 3.15, 0.09, 0.085);
    for (const dx of [-1.02, 0, 1.02])
      k.box('muntin', 'trim', x + dx, y + 0.19, 1.85, 0.08, 0.1, 3.0);
    k.box('sill', 'stone', x, y - 0.12, 0.3, 3.44, 0.35, 0.14, 0.02);
    // interlaced scrollwork: three tiers, side ribbons and arch spandrels
    for (const [r, n] of [
      [0.32, 5],
      [0.49, 7],
    ])
      for (let j = 0; j < n; j++) {
        const a = (PI * (j + 0.5)) / n,
          xx = x + 1.04 * cos(a),
          zz = 6.45 + 1.04 * sin(a);
        k.chain('iron_scroll', 'iron', arc(xx, zz, r * 0.47, 0, 360, 20), y + 0.1, 0.072);
        k.chain(
          'iron_scroll',
          'iron',
          arc(xx + 0.12 * cos(a), zz + 0.12 * sin(a), r * 0.26, 0, 360, 14),
          y + 0.07,
          0.065,
        );
      }
    for (const s of [-1, 1])
      for (let j = 0; j < 7; j++) {
        const xx = x + s * 1.28,
          zz = 3.74 + j * 0.36;
        k.chain('iron_scroll', 'iron', arc(xx, zz, 0.17, 0, 360, 14), y + 0.12, 0.068);
      }
    for (let j = 0; j < 13; j++) {
      let xx = x - 1.44 + j * 0.24;
      k.box('baluster', 'iron', xx, y + 0.1, 4.55, 0.068, 0.075, 1.3);
    }
    for (const rr of [0.82, 1.28])
      k.chain('iron_arc_link', 'iron', arc(x, 6.45, rr, 0, 180, 24), y + 0.08, 0.075);
    for (const q of [-1, 1])
      k.box('iron_spine', 'iron', x + q * 1.28, y + 0.1, 4.84, 0.07, 0.08, 2.58);
    for (const zz of [3.91, 5.21, 5.82])
      k.box('balustrade', 'iron', x, y + 0.09, zz, 3.12, 0.075, 0.065);
    k.box('keystone', 'stone', x, y - 0.16, 8.34, 0.31, 0.22, 0.5, 0.035);
    for (const s of [-1, 1])
      k.chain('crest', 'stone', arc(x + s * 0.13, 8.45, 0.12, 0, 360, 16), y - 0.23, 0.065);
  }
  for (const x of [-6.85, 6.85])
    for (const [z, w, h] of [
      [1.62, 1.25, 2.6],
      [6.4, 0.9, 1.35],
    ]) {
      k.box('outer_glass', 'glass', x, y + 0.3, z, w - 0.04, 0.05, h - 0.04);
      for (const s of [-1, 1]) {
        k.box('outer_jamb', 'trim', x + s * (w / 2 - 0.05), y + 0.22, z, 0.1, 0.12, h);
        k.box('outer_rail', 'trim', x, y + 0.22, z + s * (h / 2 - 0.05), w, 0.12, 0.1);
      }
      k.box('outer_muntin', 'iron', x, y + 0.23, z, 0.05, 0.07, h - 0.1);
      k.box('outer_sill', 'stone', x, y - 0.08, z - h / 2 - 0.05, w + 0.18, 0.26, 0.1);
      k.box('outer_lintel', 'stone', x, y - 0.06, z + h / 2 + 0.08, w + 0.18, 0.18, 0.14);
    }
  for (const x of [-5.98, -2.05, 2.05, 5.98]) {
    k.box('pilaster', 'stone', x, y - 0.13, 4.15, 0.3, 0.32, 6.8, 0.025);
    for (const z of [0.7, 7.55]) k.box('capital', 'stone', x, y - 0.16, z, 0.5, 0.44, 0.23, 0.025);
  }
  for (const [z, w, h, d] of [
    [8.86, 15.85, 0.16, 0.26],
    [9.05, 15.95, 0.16, 0.4],
    [10.17, 16.0, 0.18, 0.44],
    [10.4, 16.1, 0.19, 0.52],
  ])
    k.box('cornice', 'stone', 0, y - 0.12, z, w, d, h, 0.025);
  k.box('frieze', 'plaster', 0, y - 0.12, 9.62, 15.2, 0.17, 0.82, 0.02);
  for (let j = 0; j < 61; j++)
    k.box('dentil', 'stone', -7.5 + j * 0.25, y - 0.25, 9.17, 0.12, 0.19, 0.13, 0.012);
  for (const x of [-6.8, -4.6, -2.3, 0, 2.3, 4.6, 6.8]) {
    k.chain('frieze_rosette', 'stone', arc(x, 9.62, 0.25, 0, 360, 20), y - 0.23, 0.065);
    for (const s of [-1, 1])
      k.chain('frieze_scroll', 'stone', arc(x + s * 0.43, 9.62, 0.17, 0, 360, 16), y - 0.23, 0.065);
  }
  for (const [z, w, d, h] of [
    [3.45, 4.15, 1.85, 0.18],
    [3.65, 4.35, 1.98, 0.18],
    [3.84, 4.55, 2.12, 0.18],
  ])
    k.box('canopy', 'stone', 0, y - d / 2, z, w, d, h, 0.035);
  k.box('canopy_sign', 'paint', 0, y - 2.13, 3.66, 4.22, 0.1, 0.31, 0.012);
  for (const x of [-0.75, 0.75]) {
    k.box('entry_leaf', 'glass', x, y + 0.3, 1.75, 1.43, 0.07, 2.88, 0.012);
    for (const dx of [-0.68, 0.68])
      k.box('door_stile', 'brass', x + dx, y + 0.24, 1.75, 0.065, 0.09, 2.88);
    for (const z of [0.34, 3.14]) k.box('door_rail', 'brass', x, y + 0.24, z, 1.43, 0.09, 0.08);
    k.box('door_kickplate', 'brass', x, y + 0.22, 0.54, 1.31, 0.05, 0.3);
  }
  for (const x of [-1.55, 1.55]) {
    k.box('entry_doorpost', 'brass', x, y + 0.18, 1.58, 0.1, 0.16, 2.7);
    k.cyl('handle', 'brass', x * 0.6, y + 0.12, 1.25, 0.033, 0.28);
  }
  for (let j = 0; j < 3; j++)
    k.box(
      'entry_step',
      'stone',
      0,
      y - 0.22 - j * 0.26,
      0.09 * (3 - j),
      4.0,
      0.32,
      0.18 * (3 - j),
      0.012,
    );
  for (const x of [-5.35, 5.35]) {
    k.box('poster_back', 'trim', x, y - 0.07, 1.9, 0.62, 0.08, 1.25, 0.018);
    for (const s of [-1, 1])
      k.box('poster_frame', 'brass', x + s * 0.34, y - 0.14, 1.9, 0.055, 0.11, 1.33);
    k.box('wall_lamp', 'iron', x, y - 0.2, 3.02, 0.19, 0.22, 0.35, 0.03);
    k.cyl('r_lamps_wall', 'skyglass', x, y - 0.32, 3.05, 0.09, 0.22);
  }
  for (const s of [-1, 1]) {
    let F = k.face('side', (s * W) / 2, 0, s === 1 ? 90 : -90, D, H, [
      door(-4.7),
      door(4.7),
      ...[-6, -3, 0, 3, 6].map((u) => win(u, 6.6)),
      win(-1.4, 3.8, 0.75, 0.55),
      win(1.4, 3.8, 0.75, 0.55),
    ]);
    F.box('side_band', 'stone', 0, -0.05, 8.8, D, 0.14, 0.14);
    for (const u of [-4.7, 4.7]) F.box('exit_canopy', 'iron', u, -0.5, 2.8, 1.65, 1.0, 0.1, 0.02);
  }
  k.face('rear', 0, D / 2, 180, W, H, [
    door(0, 1.65, 2.6, 3.1),
    door(-5),
    ...[-5, -2.5, 0, 2.5, 5].map((u) => win(u, 6.2)),
  ]);
  k.box('loading_dock', 'concrete', 0, D / 2 + 0.45, 0.18, 3.4, 0.9, 0.36, 0.025);
  k.roof(W, D, H);
  k.box('kitchen_annex', 'brick', -5.7, D / 2 + 1.1, 1.65, 3.1, 2.2, 3.3, 0.025);
  k.box('annex_roof', 'concrete', -5.7, D / 2 + 1.1, 3.36, 3.3, 2.4, 0.12, 0.025);
  k.box('exhaust_duct', 'zinc', -5.7, D / 2 + 0.3, 6.65, 0.42, 0.42, 6.5, 0.025);
  k.box('exhaust_hood', 'iron', -5.7, D / 2 + 0.3, 9.98, 0.65, 0.65, 0.15, 0.025);
  for (const x of [-5.6, -3.8]) {
    k.cyl('kitchen_stack', 'zinc', x, -4.5, H + 0.85, 0.19, 1.7);
    k.cyl('stack_cap', 'iron', x, -4.5, H + 1.74, 0.29, 0.12);
  }
  k.service(W, D, H);
  k.save();
}
// Rounded corner medical/retail building; true cut openings in each tangent wall.
{
  const k = new Kit(
    'gedung-sudut-moderne',
    'Foto 1930-an Hollywood/Cahuenga: sudut kurva, kaca pita 2 tingkat, blade tower pipih, sirip sisi, awning. Nama toko generik.',
  );
  const W = 18,
    D = 19,
    H = 8.1,
    cx = 5,
    cy = -5.5,
    R = 4;
  const p = (r, a) => [cx + r * cos((a * PI) / 180), cy + r * sin((a * PI) / 180)];
  const fp = (r) => [
    [-9, -9.5],
    [5, -9.5],
    ...Array.from({ length: 24 }, (_, i) => p(r, -90 + ((i + 1) * 90) / 24)),
    [9, 9.5],
    [-9, 9.5],
  ];
  const outline = fp(R);
  k.slab('base', 'concrete', outline, 0.16, 0.32);
  k.slab('roof', 'concrete', outline, H - 0.1, 0.2);
  const frontops = [
    ...[-5.9, -3.7, -1.5, 1.0, 3.2].map((u) => [u, 5.45, 1.8, 1.65, 'window']),
    ...[-5.9, -3.7, 1.0, 3.2].map((u) => [u, 1.85, 1.82, 2.65, 'shop']),
    [-1.5, 1.5, 1.7, 2.8, 'door'],
  ];
  let F = k.face(
    'front',
    -2,
    -9.5,
    0,
    14,
    H,
    frontops.map((o) => [o[0] + 2, ...o.slice(1)]),
    'plaster',
  );
  for (const z of [3.55, 6.64, 7.74]) F.box('band', 'stone', 0, -0.1, z, 14, 0.24, 0.16, 0.025);
  // rounded facade 12 tangent panels; each has a cut with 0.30m recess
  for (let j = 0; j < 12; j++) {
    const a = -90 + ((j + 0.5) * 90) / 12,
      [x, y] = p(R, a),
      w = 2 * R * sin(PI / 48);
    const C = k.face(
      'curve',
      x,
      y,
      a + 90,
      w + 0.018,
      H,
      [
        [0, 1.9, w - 0.095, 2.7, 'shop'],
        [0, 5.45, w - 0.095, 1.65, 'window'],
      ],
      'plaster',
    );
  }
  // continuous curved bands and sign board above windows
  for (const [z, h] of [
    [3.55, 0.18],
    [6.54, 0.18],
    [7.78, 0.22],
  ]) {
    const outer = Array.from({ length: 33 }, (_, i) => p(R + 0.08, -90 + (i * 90) / 32)),
      inner = Array.from({ length: 33 }, (_, i) => p(R - 0.2, 0 - (i * 90) / 32));
    k.slab('curved_band', 'plaster', outer.concat(inner), z, h);
  }
  const sideops = [];
  for (let j = 0; j < 7; j++) {
    let u = -6 + j * 1.9;
    sideops.push([u, 5.45, 1.38, 1.65, 'window'], [u, 1.85, 1.48, 2.65, 'shop']);
  }
  let S = k.face('side', 9, 2, 90, 15, H, sideops, 'plaster');
  for (let j = 0; j < 8; j++)
    S.box('vertical_fin', 'plaster', -6.8 + j * 1.94, -0.22, 6.55, 0.32, 0.63, 3.6, 0.035);
  for (const z of [3.55, 6.65, 7.78]) S.box('band', 'stone', 0, -0.09, z, 15, 0.22, 0.16, 0.025);
  for (let j = 0; j < 75; j++)
    S.box(
      'awning_stripe',
      j % 2 ? 'canvas' : 'plaster',
      -6.9 + j * 0.184,
      -0.83,
      3.02,
      0.185,
      1.55,
      0.065,
      0.008,
    );
  for (let j = 0; j < 8; j++)
    S.box('awning_support', 'iron', -6.8 + j * 1.95, -0.75, 2.94, 0.055, 1.4, 0.07);
  // blade tower and stepped fin shoulders: broad face rather than thin pole.
  k.box('tower', 'plaster', 8.1, -5.7, 11.0, 1.05, 2.7, 9.0, 0.065);
  k.box('tower_edge', 'stone', 8.62, -5.7, 11.0, 0.11, 2.78, 9.0, 0.025);
  for (const q of [-1, 1]) {
    for (const y0 of [-6.91, -4.49])
      k.box('tower_edge_lis', 'stone', 8.1 + q * 0.585, y0, 11.0, 0.12, 0.13, 8.95, 0.025);
    k.box('tower_sign_panel', 'paint', 8.1 + q * 0.545, -5.7, 11.65, 0.1, 1.96, 3.25, 0.04);
    for (const z0 of [9.6, 9.84, 10.08, 13.6, 13.84, 14.08])
      k.box('speedline', 'chrome', 8.1 + q * 0.61, -5.7, z0, 0.11, 2.35, 0.095, 0.012);
  }
  k.box('tower_coping', 'stone', 8.1, -5.7, 15.56, 1.22, 2.88, 0.16, 0.035);
  for (const s of [-1, 1])
    k.box('tower_shoulder', 'plaster', 8.1 + s * 0.36, -5.7, 8.88, 0.22, 1.48, 2.4, 0.025);
  for (const [x, y] of [
    [-4, -9.5],
    [1, -9.5],
    [9, 1],
    [9, 6],
  ])
    k.cyl('r_lamps_entry', 'skyglass', x, y, 3.32, 0.085, 0.18);
  k.face('back', 0, D / 2, 180, W, H, [
    door(0, 1.65, 2.4, 3.0),
    door(-5),
    ...[-6, -3, 0, 3, 6].map((u) => win(u, 5.6)),
  ]);
  k.face('partywall', -W / 2, 0, -90, D, H, [
    door(-5),
    door(5),
    ...[-6, -3, 0, 3, 6].map((u) => win(u, 5.6)),
    win(0, 3.2, 0.8, 0.6),
  ]);
  for (const x of [-7, 6]) k.cyl('downpipe', 'zinc', x, D / 2 + 0.1, H / 2, 0.06, H - 0.05);
  // parapet on back and left, curve roof coping
  k.box('parapet', 'plaster', -8.8, 0, H + 0.36, 0.35, D, 0.72, 0.025);
  k.box('coping', 'stone', -8.8, 0, H + 0.76, 0.46, D, 0.12, 0.025);
  k.box('parapet', 'plaster', 0, 9.3, H + 0.36, W, 0.35, 0.72, 0.025);
  k.box('coping', 'stone', 0, 9.3, H + 0.76, W, 0.46, 0.12, 0.025);
  const outer = Array.from({ length: 33 }, (_, i) => p(R + 0.02, -90 + (i * 90) / 32)),
    inner = Array.from({ length: 33 }, (_, i) => p(R - 0.34, 0 - (i * 90) / 32));
  k.slab('curve_parapet', 'plaster', outer.concat(inner), H + 0.38, 0.76);
  k.slab('curve_coping', 'stone', outer.concat(inner), H + 0.82, 0.12);
  k.box('front_parapet', 'plaster', -2, -9.34, H + 0.32, 14, 0.32, 0.64, 0.025);
  k.box('front_coping', 'stone', -2, -9.34, H + 0.69, 14, 0.44, 0.1, 0.025);
  k.box('right_parapet', 'plaster', 8.84, 2, H + 0.32, 0.32, 15, 0.64, 0.025);
  k.box('right_coping', 'stone', 8.84, 2, H + 0.69, 0.44, 15, 0.1, 0.025);
  k.box('machine_room', 'plaster', -5.7, 4.1, H + 0.86, 3.6, 3.0, 1.72, 0.035);
  k.box('machine_cap', 'concrete', -5.7, 4.1, H + 1.79, 3.8, 3.2, 0.14, 0.025);
  for (let j = 0; j < 5; j++)
    k.box('machine_louvre', 'iron', -6.9 + j * 0.6, 2.56, H + 0.83, 0.36, 0.07, 0.74);
  for (const x of [2.6, 5.0])
    for (const y of [3.4, 5.8]) k.box('tank_leg', 'iron', x, y, H + 0.7, 0.12, 0.12, 1.4);
  k.cyl('water_tank', 'zinc', 3.8, 4.6, H + 2.2, 1.44, 1.6);
  k.cyl('tank_cap', 'iron', 3.8, 4.6, H + 3.04, 1.51, 0.1);
  for (const z0 of [H + 1.48, H + 2.11, H + 2.75])
    k.add('tank_band', 'torus(1.45,.04,segs=32) | move' + t([3.8, 4.6, z0]), 'iron');
  for (let j = 1; j < 5; j++)
    k.box('roof_seam', 'black', -7 + j * 3, 1, H + 0.018, 0.045, 15, 0.035);
  k.box('roof_hatch', 'iron', -3, -4, H + 0.2, 1.2, 1.1, 0.4, 0.025);
  k.box('rear_service_canopy', 'iron', 0, D / 2 + 0.65, 3.3, 3.2, 1.4, 0.12, 0.025);
  k.service(W, D, H, -1);
  k.save();
}
