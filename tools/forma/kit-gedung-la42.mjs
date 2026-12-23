// LA 1942: empat varian bangunan, referensi foto (bukan survei ukuran).
// Darkroom storefront: https://miraclemilela.com/the-miracle-mile/historical-photos/
// Mayan Hotel: https://skyscraperpage.com/forum/showthread.php?page=1145&t=170279
// Eastern Columbia: https://historicplacesla.lacity.org/report/4a1f8cac-897d-4b02-a59f-ee34514d4b5e
// Bradbury: https://www.loc.gov/item/ca0212/
// Semua dimensi, bay yang tidak terlihat, belakang, warna & utilitas: perkiraan. Tanpa merek.
import fs from 'node:fs';
const OUT = 'assets/forma/src';
fs.mkdirSync(OUT, { recursive: true });
const { PI, sin, cos, hypot, atan2 } = Math,
  f = (x) => String(+x.toFixed(4)),
  t = (a) => '(' + a.map(f).join(',') + ')';
const C = {
  stone: [0.59, 0.52, 0.4],
  brick: [0.32, 0.17, 0.115],
  plaster: [0.64, 0.59, 0.5],
  concrete: [0.3, 0.29, 0.26],
  paint: [0.07, 0.23, 0.19],
  trim: [0.23, 0.16, 0.1],
  iron: [0.1, 0.11, 0.1],
  zinc: [0.32, 0.33, 0.32],
  brass: [0.47, 0.29, 0.13],
  glass: [0.1, 0.15, 0.2],
  skyglass: [0.85, 0.58, 0.25],
  door: [0.2, 0.12, 0.07],
  canvas: [0.34, 0.12, 0.1],
  black: [0.055, 0.055, 0.05],
  tiles: [0.07, 0.32, 0.28],
  chrome: [0.41, 0.43, 0.42],
};
const M = (m, c = C[m]) =>
  'mat("' +
  m +
  '", color=' +
  t(c) +
  ', roughness=' +
  (['glass', 'brass', 'chrome', 'skyglass'].includes(m) ? 0.25 : 0.84) +
  ', metallic=' +
  (['brass', 'chrome'].includes(m) ? 0.5 : 0) +
  ')';
const arc = (x, z, r, a = 0, b = 180, n = 24) =>
  Array.from({ length: n + 1 }, (_, i) => [
    x + r * cos(((a + ((b - a) * i) / n) * PI) / 180),
    z + r * sin(((a + ((b - a) * i) / n) * PI) / 180),
  ]);
const extr = (p, a, b) => 'extrude2d([' + p.map(t).join(',') + '],' + f(a) + ',' + f(b) + ')';
const arch = (x, z, w, h) => {
  let r = w / 2,
    b = z - h / 2,
    s = z + h / 2 - r;
  return [[x - r, b], [x + r, b], ...arc(x, s, r, 0, 180, 24)];
};
class Kit {
  constructor(key, ref) {
    this.key = key;
    this.L = [
      '# ' +
        key +
        ' (dibuat oleh tools/forma/kit-gedung-la42.mjs; edit generatornya, bukan file ini)',
      '# ' + ref,
      '# Perkiraan: dimensi, warna, jumlah bay tersembunyi, sisi belakang & atap. Meter, depan -Y.',
    ];
    this.n = 0;
    this.count = {};
  }
  add(n, s, m, c) {
    this.count[n] = (this.count[n] || 0) + 1;
    this.L.push(n + '_' + ++this.n + ' = ' + s + ' | ' + M(m, c));
  }
  box(n, m, x, y, z, w, d, h, b = 0, c) {
    this.add(
      n,
      'box' + t([w, d, h]) + (b ? ' | bevel(sharp,' + f(b) + ')' : '') + ' | move' + t([x, y, z]),
      m,
      c,
    );
  }
  cyl(n, m, x, y, z, r, h, a = 'z', c) {
    this.add(
      n,
      'cyl(' + f(r) + ',' + f(h) + ',axis=' + a + ',segs=32) | move' + t([x, y, z]),
      m,
      c,
    );
  }
  rod(n, m, a, b, w = 0.055) {
    const [x, y, z] = a,
      [X, Y, Z] = b,
      dx = X - x,
      dy = Y - y,
      dz = Z - z,
      l = hypot(dx, dy, dz);
    if (l < 0.001) return;
    this.add(
      n,
      'box' +
        t([l + w, w, w]) +
        ' | rot' +
        t([0, (-atan2(dz, hypot(dx, dy)) * 180) / PI, (atan2(dy, dx) * 180) / PI]) +
        ' | move' +
        t([(x + X) / 2, (y + Y) / 2, (z + Z) / 2]),
      m,
    );
  }
  // local facade inward +Y; all wall openings cut through each storey panel.
  face(tag, x, y, a, w, z0, h, ops, wall = 'brick', col) {
    const r = (a * PI) / 180,
      P = (u, v, z) => [x + u * cos(r) - v * sin(r), y + u * sin(r) + v * cos(r), z0 + z];
    const place = (s, u, v, z) => s + ' | rot(0,0,' + f(a) + ') | move' + t(P(u, v, z));
    const B = (n, m, u, v, z, W, D, H, b = 0, c) =>
      this.add(
        n,
        place('box' + t([W, D, H]) + (b ? ' | bevel(sharp,' + f(b) + ')' : ''), u, v, z),
        m,
        c,
      );
    let s = 'box' + t([w, 0.44, h]) + ' | move(0,.22,' + f(h / 2) + ')';
    for (const [u, z, W, H, type] of ops) {
      if (type === 'arch')
        s += ' | cut(' + extr(arch(u, z, W, H), -0.3, 0.3) + ' | rot(90,0,0), at=[(0,.22,0)])';
      else s += ' | cut(box' + t([W, 0.56, H]) + ', at=[' + t([u, 0.22, z]) + '])';
    }
    this.add(tag + '_wall', place(s, 0, 0, 0), wall, col);
    for (const [u, z, W, H, type] of ops) {
      const door = ['door', 'service'].includes(type),
        shop = type === 'shop',
        ar = type === 'arch';
      if (ar) {
        this.add(
          'arched_glass',
          place(extr(arch(u, z, W - 0.065, H - 0.06), -0.022, 0.022) + ' | rot(90,0,0)', 0, 0.3, 0),
          'glass',
        );
        for (const rr of [W / 2 + 0.05, W / 2 + 0.14]) {
          const pp = arc(u, z + H / 2 - W / 2, rr, 0, 180, 18);
          for (let j = 1; j < pp.length; j++)
            this.rod(
              'arch_mould',
              'stone',
              P(pp[j - 1][0], -0.035, pp[j - 1][1]),
              P(pp[j][0], -0.035, pp[j][1]),
              0.075,
            );
        }
      } else
        B(
          door ? 'recess_door' : 'recess_glass',
          door ? (type === 'service' ? 'iron' : 'door') : 'glass',
          u,
          0.3,
          z,
          W - 0.06,
          0.06,
          H - 0.06,
        );
      const jh = ar ? H - W / 2 : H,
        jz = ar ? z - W / 4 : z;
      for (const q of [-1, 1])
        B('jamb', 'trim', u + q * (W / 2 - 0.045), 0.21, jz, 0.09, 0.15, jh, 0.008);
      B('bottom_rail', 'trim', u, 0.21, z - H / 2 + 0.045, W, 0.14, 0.09);
      if (!ar) B('top_rail', 'trim', u, 0.21, z + H / 2 - 0.045, W, 0.14, 0.09);
      if (door) {
        B('handle', 'brass', u + W * 0.3, 0.23, z - 0.12, 0.05, 0.11, 0.19, 0.008);
        if (z0 === 0) B('threshold', 'stone', u, -0.18, 0.09, W + 0.25, 0.65, 0.18, 0.015);
        B('door_panel', 'trim', u, 0.26, z - 0.52, W - 0.2, 0.035, 0.55, 0.015);
      } else {
        B('sill', 'stone', u, -0.055, z - H / 2 - 0.055, W + 0.18, 0.26, 0.11, 0.015);
        B('muntin', 'trim', u, 0.24, z, 0.055, 0.06, H - 0.12);
        B('muntin', 'trim', u, 0.24, z + H * 0.13, W - 0.1, 0.06, 0.06);
        if (shop) B('muntin', 'trim', u, 0.24, z - H * 0.21, W - 0.1, 0.06, 0.06);
      }
      if (!ar) B('lintel', 'stone', u, -0.035, z + H / 2 + 0.07, W + 0.15, 0.16, 0.13, 0.014);
    }
    return { B, P };
  }
  ring(w, d, z, h, mat = 'stone', over = 0.15) {
    for (const q of [-1, 1]) {
      this.box('band', mat, 0, q * (d / 2 + over / 2), z, w + 2 * over, over, h, 0.012);
      this.box('band', mat, q * (w / 2 + over / 2), 0, z, over, d, h, 0.012);
    }
  }
  floor(w, d, z, h, nf, ns, o = {}) {
    const all = [];
    for (const [tag, x, y, a, len, n] of [
      ['front', 0, -d / 2, 0, w, nf],
      ['right', w / 2, 0, 90, d, ns],
      ['back', 0, d / 2, 180, w, nf],
      ['left', -w / 2, 0, -90, d, ns],
    ]) {
      const ops = [],
        bw = len / n;
      for (let j = 0; j < n; j++) {
        let u = -len / 2 + (j + 0.5) * bw + (o.pair ? (j % 2 === 0 ? 0.16 : -0.16) : 0);
        let type = o.arch ? 'arch' : o.ground ? 'shop' : 'window',
          zz = o.ground ? 1.85 : h * 0.53,
          ww = Math.min(bw * 0.66, o.ground ? 2.8 : 1.55),
          hh = o.ground ? 2.6 : o.arch ? h * 0.64 : h * 0.58;
        if (o.ground && j === Math.floor(n / 2)) {
          type = tag === 'front' ? 'door' : 'service';
          zz = 1.46;
          hh = 2.8;
          ww = 1.35;
        }
        if (
          o.escape &&
          (tag === 'back' || (o.frontEscape && tag === 'front')) &&
          j === Math.floor(n / 2)
        ) {
          type = 'service';
          zz = 1.3;
          hh = 2.5;
          ww = 1.0;
        }
        ops.push([u, zz, ww, hh, type]);
      }
      const a1 = this.face(tag, x, y, a, len, z, h, ops, o.wall || 'brick', o.col);
      all.push(a1);
      if (o.piers) {
        for (let j = 0; j <= n; j++) {
          const u = -len / 2 + j * bw;
          a1.B('pier', o.pierMat || 'stone', u, -0.15, h / 2, 0.3, 0.31, h, 0.025, o.pierCol);
          if (o.flute)
            for (const dx of [-0.082, 0.082])
              a1.B(
                'flute',
                o.pierMat || 'stone',
                u + dx,
                -0.34,
                h / 2,
                0.045,
                0.055,
                h - 0.12,
                0.004,
                o.pierCol,
              );
        }
      }
      if (o.awning && tag === 'front')
        for (let j = 0; j < n; j++)
          if (j !== Math.floor(n / 2)) {
            const u = -len / 2 + (j + 0.5) * bw;
            a1.B('awning', 'canvas', u, -0.6, 3.32, bw * 0.83, 1.16, 0.09, 0.012);
            for (const dx of [-bw * 0.35, bw * 0.35])
              a1.B('awning_brace', 'iron', u + dx, -0.55, 3.2, 0.045, 1.05, 0.065);
          }
    }
    return all;
  }
  roof(w, d, z, o = {}) {
    this.box('roof', 'concrete', 0, 0, z - 0.1, w, d, 0.2);
    for (const q of [-1, 1]) {
      this.box('parapet', o.wall || 'brick', q * (w / 2 - 0.14), 0, z + 0.32, 0.28, d, 0.64);
      this.box('coping', 'stone', q * (w / 2 - 0.14), 0, z + 0.69, 0.42, d + 0.12, 0.12, 0.02);
      this.box('parapet', o.wall || 'brick', 0, q * (d / 2 - 0.14), z + 0.32, w - 0.56, 0.28, 0.64);
      this.box('coping', 'stone', 0, q * (d / 2 - 0.14), z + 0.69, w - 0.56, 0.42, 0.12, 0.02);
    }
    for (let j = 1; j < 6; j++)
      this.box('roof_seam', 'black', 0, -d / 2 + (j * d) / 6, z + 0.015, w - 0.65, 0.035, 0.03);
    for (const x of [-w * 0.24, w * 0.24])
      for (const y of [-d * 0.22, d * 0.22]) {
        this.box('vent', 'iron', x, y, z + 0.25, 0.74, 0.86, 0.5, 0.025);
        this.box('vent_cap', 'zinc', x, y, z + 0.53, 0.91, 1.01, 0.12, 0.025);
        for (let j = 0; j < 4; j++)
          this.box('louvre', 'black', x + (j - 1.5) * 0.14, y - 0.45, z + 0.23, 0.075, 0.04, 0.19);
      }
    for (const y of o.atrium ? [] : [-d * 0.17, d * 0.18]) {
      this.box('skylight_curb', 'stone', 0, y, z + 0.16, 1.9, 1.4, 0.32, 0.02);
      for (const q of [-1, 1]) {
        this.add(
          'skylight_glass',
          'box(1.0,1.4,.055) | rot(0,' + q * 24 + ',0) | move' + t([q * 0.45, y, z + 0.5]),
          'glass',
        );
        for (let j = 0; j < 4; j++)
          this.add(
            'skylight_bar',
            'box(1.05,.055,.055) | rot(0,' +
              q * 24 +
              ',0) | move' +
              t([q * 0.45, y - 0.64 + j * 0.43, z + 0.54]),
            'iron',
          );
      }
      this.box('ridge', 'iron', 0, y, z + 0.72, 0.09, 1.5, 0.08);
    }
    this.box('stairhouse', 'brick', -w * 0.29, d * 0.28, z + 1.2, 2.4, 2.4, 2.4, 0.025);
    this.box('stairhouse_roof', 'concrete', -w * 0.29, d * 0.28, z + 2.45, 2.65, 2.65, 0.14, 0.025);
    this.box('hatch', 'iron', w * 0.29, d * 0.28, z + 0.2, 1, 1.1, 0.4, 0.025);
    this.box('chimney', 'brick', w * 0.34, -d * 0.32, z + 0.72, 0.65, 0.65, 1.44, 0.02);
    this.box('chimney_cap', 'stone', w * 0.34, -d * 0.32, z + 1.47, 0.81, 0.81, 0.12, 0.02);
  }
  escapes(w, d, levels, front = false) {
    const q = front ? -1 : 1,
      y = q * (d / 2 + 0.77),
      low = levels[0];
    for (let k = 0; k < levels.length; k++) {
      let z = levels[k];
      this.box('escape_deck', 'iron', 0, y, z, 5.0, 1.4, 0.085);
      for (const zz of [0.48, 0.96])
        this.box('escape_rail', 'iron', 0, y + q * 0.65, z + zz, 5.0, 0.05, 0.05);
      for (let j = 0; j < 11; j++)
        this.box('escape_post', 'iron', -2.4 + j * 0.48, y + q * 0.65, z + 0.48, 0.05, 0.05, 0.96);
      for (const x of [-1.9, 1.9])
        this.rod(
          'escape_brace',
          'iron',
          [x, y + q * 0.62, z - 0.04],
          [x, q * (d / 2 + 0.02), z - 0.9],
          0.075,
        );
      if (k === levels.length - 1) continue;
      let h = levels[k + 1] - z,
        dir = k % 2 ? -1 : 1,
        N = Math.ceil(h / 0.2);
      for (let j = 0; j < N; j++)
        this.box(
          'escape_tread',
          'iron',
          dir * (-2.1 + (j * 4.2) / (N - 1)),
          y,
          z + 0.09 + (j * (h - 0.18)) / (N - 1),
          0.28,
          0.76,
          0.05,
        );
      for (const yy of [y - 0.42, y + 0.42])
        this.rod('escape_stringer', 'iron', [dir * -2.12, yy, z], [dir * 2.12, yy, z + h], 0.085);
    }
    for (const x of [-2.25, -1.75])
      this.box('escape_ladder', 'iron', x, y + 0.03, low / 2, 0.05, 0.055, low);
    for (let j = 0; j < Math.floor(low / 0.3); j++)
      this.box('ladder_rung', 'iron', -2, y + 0.03, 0.15 + j * 0.3, 0.54, 0.05, 0.05);
  }
  pipes(w, d, H) {
    for (const x of [-w * 0.44, w * 0.44]) {
      this.cyl('downpipe', 'zinc', x, d / 2 + 0.09, H / 2, 0.065, H - 0.04);
      for (let z = 1; z < H; z += 3)
        this.box('pipe_bracket', 'iron', x, d / 2 + 0.075, z, 0.19, 0.18, 0.07);
    }
  }
  save() {
    fs.writeFileSync(OUT + '/' + this.key + '.forma', this.L.join('\n') + '\n');
    console.log(this.key, this.n, 'parts');
    fs.writeFileSync('qa-count-' + this.key + '.json', JSON.stringify(this.count));
  }
}
// H1.03: Darkroom-inspired photographic shop. Recessed entrance and camera-shaped display.
{
  const k = new Kit(
    'fasad-toko-foto-deco',
    'Foto toko kamera Wilshire 1938: bidang kamera horizontal membulat, lensa bulat, kaca transom grid, pintu kiri; nama generik.',
  );
  const W = 10,
    D = 12,
    H = 5.8,
    y = -D / 2;
  let F = k.face(
    'front',
    0,
    y,
    0,
    W,
    0,
    H,
    [
      [-3.22, 1.51, 1.5, 2.8, 'door'],
      [1.2, 1.72, 6.55, 2.85, 'shop'],
      [0, 3.94, 8.5, 0.9, 'window'],
    ],
    'plaster',
    [0.48, 0.47, 0.43],
  );
  for (let j = 0; j < 10; j++)
    F.B('transom_grid', 'trim', -3.95 + j * 0.87, 0.19, 3.94, 0.045, 0.07, 0.86);
  for (const x of [-4.69, 4.69]) F.B('side_pier', 'black', x, -0.13, 2.7, 0.38, 0.32, 5.4, 0.045);
  F.B('sign_panel', 'black', 0, -0.095, 4.91, 9.15, 0.18, 0.76, 0.035);
  // camera casing: frame ring with cut opening and rounded corners, display behind it.
  const shell =
    'box(6.80,.58,3.18) | bevel(vertical,0.13,segs=4) | cut(box(6.12,.80,1.85), at=[(0,0,0)]) | move' +
    t([1.2, y - 0.48, 1.78]);
  k.add('camera_body', shell, 'black');
  for (const z of [0.32, 0.59, 2.98, 3.3])
    k.box('camera_stripe', 'chrome', 1.2, y - 0.8, z, 6.48, 0.075, 0.075, 0.025);
  k.add(
    'lens_ring',
    'cyl(1.04,.40,axis=y,segs=64) | cut(cyl(.80,.55,axis=y,segs=64)) | move' +
      t([1.2, y - 0.86, 1.78]),
    'chrome',
  );
  k.add(
    'lens_inner',
    'cyl(.84,.22,axis=y,segs=64) | cut(cyl(.72,.34,axis=y,segs=64)) | move' +
      t([1.2, y - 1.06, 1.78]),
    'black',
  );
  k.cyl('r_lensa_display', 'glass', 1.2, y - 0.96, 1.78, 0.72, 0.06, 'y', [0.025, 0.042, 0.065]);
  for (let j = 0; j < 12; j++) {
    const a = (j * PI) / 6;
    k.cyl(
      'r_lamps_lens',
      'skyglass',
      1.2 + 0.91 * cos(a),
      y - 1.075,
      1.78 + 0.91 * sin(a),
      0.027,
      0.035,
      'y',
    );
  }
  for (const x of [-1.1, 3.5]) {
    k.cyl('camera_knob', 'chrome', x, y - 0.84, 2.66, 0.18, 0.11, 'y');
    k.cyl('r_lamps_display', 'skyglass', x, y - 0.84, 0.62, 0.085, 0.07, 'y');
  }
  for (const q of [-1, 1])
    k.face(
      'side',
      (q * W) / 2,
      0,
      q === 1 ? 90 : -90,
      D,
      0,
      H,
      [
        [-3, 3.3, 1.15, 1.25, 'window'],
        [0, 3.3, 1.15, 1.25, 'window'],
        [3, 1.5, 1.2, 2.75, 'service'],
      ],
      'brick',
    );
  k.face('back', 0, D / 2, 180, W, 0, H, [
    [-2.7, 3.5, 1.2, 1.1, 'window'],
    [2.7, 3.5, 1.2, 1.1, 'window'],
    [0, 1.5, 1.4, 2.8, 'service'],
  ]);
  k.box('base', 'concrete', 0, 0, 0.12, W, D, 0.24);
  k.ring(W, D, H - 0.16, 0.24, 'stone');
  k.box('roof', 'concrete', 0, 0, H - 0.1, W, D, 0.2);
  k.ring(W, D, H + 0.26, 0.52, 'brick', 0.22);
  k.ring(W, D, H + 0.58, 0.12, 'stone', 0.34);
  for (const x of [-2.4, 0.1, 2.6])
    k.box('roof_seam', 'black', x, 0, H + 0.02, 0.035, D - 0.7, 0.035);
  for (const x of [-2.9, 2.9]) {
    k.cyl('darkroom_vent', 'zinc', x, 3.1, H + 0.63, 0.24, 1.26);
    k.cyl('vent_cowl', 'iron', x, 3.1, H + 1.28, 0.38, 0.15);
  }
  k.box('roof_hatch', 'iron', -3.6, 4.5, H + 0.17, 1.1, 1.2, 0.34, 0.025);
  k.box('rear_service_awning', 'iron', 0, D / 2 + 0.58, 3.05, 2.1, 1.2, 0.13, 0.02);
  k.box('rear_step', 'concrete', 0, D / 2 + 0.36, 0.12, 1.8, 0.7, 0.24, 0.025);
  k.pipes(W, D, H);
  // rear roof access ladder clear of openings
  for (const x of [-4.45, -4.05])
    k.box('roof_ladder', 'iron', x, D / 2 + 0.23, H / 2, 0.05, 0.05, H);
  for (let j = 0; j < 18; j++)
    k.box('roof_rung', 'iron', -4.25, D / 2 + 0.23, 0.18 + j * 0.31, 0.45, 0.05, 0.05);
  k.save();
}
// H1.04: 5 storey brick hotel, period photo with repeated windows, ornate base/cornice.
{
  const k = new Kit(
    'gedung-hotel-bata',
    'Foto Mayan Hotel: massa bata lima lantai, cornice batu, deret jendela, tangga luar, toko bawah. Bay/ornamen dihitung sebagai rekonstruksi periode.',
  );
  const W = 21,
    D = 17,
    h0 = 4.3,
    fh = 3.05,
    H = h0 + 4 * fh;
  k.box('base', 'concrete', 0, 0, 0.1, W, D, 0.2);
  k.floor(W, D, 0, h0, 7, 5, { ground: true, wall: 'stone', piers: true, awning: true });
  k.ring(W, D, h0, 0.23);
  for (let j = 0; j < 4; j++) {
    let z = h0 + j * fh;
    k.floor(W, D, z, fh, 7, 5, { wall: 'brick', escape: true, frontEscape: true, arch: j === 0 });
    if (j === 0 || j === 3) k.ring(W, D, z + fh - 0.13, 0.18);
  }
  for (const [dz, h, o] of [
    [-0.1, 0.21, 0.23],
    [0.12, 0.23, 0.4],
    [0.34, 0.18, 0.48],
  ])
    k.ring(W, D, H + dz, h, 'stone', o);
  for (let j = 0; j < 41; j++) {
    let x = -10 + j * 0.5;
    k.box('dentil', 'stone', x, -D / 2 - 0.15, H - 0.26, 0.16, 0.24, 0.17, 0.012);
  }
  for (let j = 0; j < 33; j++)
    for (const q of [-1, 1])
      k.box('dentil', 'stone', q * (W / 2 + 0.15), -8 + j * 0.5, H - 0.26, 0.24, 0.16, 0.17, 0.012);
  for (const q of [-1, 1]) {
    for (const x of [-W / 2 + 0.35, W / 2 - 0.35]) {
      k.box('corner_pier', 'brick', x, q * (D / 2 + 0.07), h0 + 2 * fh, 0.35, 0.28, 4 * fh, 0.035);
      k.box('corner_cap', 'stone', x, q * (D / 2 + 0.14), H - 0.35, 0.55, 0.38, 0.44, 0.03);
    }
    k.box('frieze', 'stone', 0, q * (D / 2 + 0.03), H - 0.58, W, 0.18, 0.55, 0.025);
    for (let j = 0; j < 7; j++) {
      const x = -9 + j * 3;
      k.cyl('frieze_medallion', 'stone', x, q * (D / 2 + 0.18), H - 0.58, 0.16, 0.07, 'y');
    }
  }
  k.roof(W, D, H + 0.45);
  k.escapes(W, D, [h0, h0 + fh, h0 + 2 * fh, h0 + 3 * fh]);
  k.escapes(W, D, [h0, h0 + fh, h0 + 2 * fh, h0 + 3 * fh], true);
  k.pipes(W, D, H);
  k.box('hotel_sign', 'paint', 0, -D / 2 - 0.1, 3.87, 3.55, 0.13, 0.48, 0.025);
  k.box('hotel_canopy', 'iron', 0, -D / 2 - 0.8, 3.22, 3.8, 1.8, 0.18, 0.035);
  for (const x of [-1.5, 1.5])
    k.cyl('r_lamps_entry', 'skyglass', x, -D / 2 - 0.68, 3.1, 0.08, 0.12);
  k.save();
}
// H1.05: Eastern Columbia inspired 13-storey Deco tower; staggered silhouette, vertical flutes, clock crown.
{
  const k = new Kit(
    'gedung-menara-deco-la',
    'Foto Eastern Columbia 1930: terra cotta hijau, garis vertikal, setback, menara jam, ornamen geometris. Jumlah bay disederhanakan, merek dihapus.',
  );
  const W = 28,
    D = 24,
    h0 = 5.2,
    fh = 3.5,
    main = h0 + 9 * fh;
  let col = [0.065, 0.28, 0.23],
    pier = [0.09, 0.36, 0.3];
  k.box('base', 'concrete', 0, 0, 0.11, W, D, 0.22);
  k.floor(W, D, 0, h0, 8, 6, { ground: true, wall: 'stone', piers: true, awning: true });
  k.box('office_sign', 'paint', 0, -D / 2 - 0.1, 4.52, 7.0, 0.13, 0.56, 0.025);
  k.ring(W, D, h0, 0.3, 'stone');
  for (let j = 0; j < 9; j++) {
    let z = h0 + j * fh;
    k.floor(W, D, z, fh, 8, 6, {
      wall: 'stone',
      col,
      piers: true,
      pierMat: 'stone',
      pierCol: pier,
    });
  }
  for (const q of [-1, 1])
    for (let j = 0; j <= 8; j++) {
      let x = -W / 2 + (j * W) / 8;
      for (const dx of [-0.082, 0.082])
        k.box(
          'vertical_flute',
          'stone',
          x + dx,
          q * (D / 2 + 0.32),
          h0 + (9 * fh) / 2,
          0.05,
          0.06,
          9 * fh - 0.12,
          0.008,
          pier,
        );
    }
  k.ring(W, D, main, 0.34, 'stone', 0.28);
  // setback decks, upper tier and clock crown; all four elevations.
  k.box('setback_roof', 'concrete', 0, 0, main + 0.15, W, D, 0.3);
  let z = main + 0.3,
    w = 20,
    d = 17;
  for (let j = 0; j < 3; j++) {
    k.floor(w, d, z + j * fh, fh, 6, 5, {
      wall: 'stone',
      col,
      piers: true,
      pierMat: 'stone',
      pierCol: pier,
    });
  }
  z += 3 * fh;
  k.ring(w, d, z, 0.28, 'stone');
  k.box('setback_roof', 'concrete', 0, 0, z + 0.12, w, d, 0.24);
  for (const q of [-1, 1]) {
    for (let j = 0; j < 11; j++) {
      let x = -10 + j * 2;
      k.box('crown_fin', 'stone', x, q * (D / 2 - 0.2), main + 0.65, 0.36, 0.44, 1.3, 0.025, pier);
    }
  }
  let CW = 11,
    CD = 10,
    CH = 6.5,
    cz = z + 0.24;
  for (const [x, y, a, len] of [
    [0, -CD / 2, 0, CW],
    [CW / 2, 0, 90, CD],
    [0, CD / 2, 180, CW],
    [-CW / 2, 0, -90, CD],
  ]) {
    const F = k.face(
      'clock_tower',
      x,
      y,
      a,
      len,
      cz,
      CH,
      [
        [-3.4, 1.35, 1.1, 1.7, 'window'],
        [3.4, 1.35, 1.1, 1.7, 'window'],
        [0, 1.05, 1.15, 1.9, 'service'],
      ],
      'stone',
      col,
    );
    for (const u of [-len / 2 + 0.26, len / 2 - 0.26])
      F.B('clock_pier', 'stone', u, -0.15, CH / 2, 0.4, 0.35, CH, 0.03, pier);
  }
  for (const [xx, yy, a] of [
    [0, -CD / 2, 0],
    [CW / 2, 0, 90],
    [0, CD / 2, 180],
    [-CW / 2, 0, -90],
  ]) {
    let R = (a * PI) / 180,
      P = (u, v, h) => [xx + u * cos(R) - v * sin(R), yy + u * sin(R) + v * cos(R), h];
    k.add(
      'clock_rim',
      'cyl(1.72,.20,axis=y,segs=64) | cut(cyl(1.52,.35,axis=y,segs=64)) | rot(0,0,' +
        a +
        ') | move' +
        t(P(0, -0.23, cz + 4.1)),
      'brass',
    );
    k.add(
      'clock_face',
      'cyl(1.52,.10,axis=y,segs=64) | rot(0,0,' + a + ') | move' + t(P(0, -0.16, cz + 4.1)),
      'stone',
    );
    // marks and hands are physical clock components, no letters/numbers.
    for (let j = 0; j < 12; j++) {
      let b = (j * PI) / 6;
      k.rod(
        'clock_tick',
        'iron',
        P(1.2 * sin(b), -0.235, cz + 4.1 + 1.2 * cos(b)),
        P(1.39 * sin(b), -0.235, cz + 4.1 + 1.39 * cos(b)),
        0.065,
      );
    }
    k.rod('clock_hand', 'iron', P(0, -0.29, cz + 4.1), P(0.48, -0.29, cz + 4.8), 0.09);
    k.rod('clock_hand', 'iron', P(0, -0.3, cz + 4.1), P(-0.91, -0.3, cz + 4.45), 0.07);
  }
  let top = cz + CH;
  k.ring(CW, CD, top, 0.28, 'stone');
  k.box('crown_roof', 'concrete', 0, 0, top + 0.12, CW, CD, 0.24);
  k.box('crown_step', 'stone', 0, 0, top + 0.75, 8.1, 7.4, 1.3, 0.08, col);
  k.box('crown_cap', 'stone', 0, 0, top + 1.48, 8.4, 7.7, 0.16, 0.03);
  k.cyl('mast', 'iron', 0, 0, top + 2.62, 0.08, 2.2);
  k.cyl('r_lamps_beacon', 'skyglass', 0, 0, top + 3.78, 0.12, 0.16);
  // utility deck behind crown, drains and side service; avoid oversized water tank.
  k.box('mech', 'concrete', 0, 7.1, z + 0.95, 4.8, 2.0, 1.8, 0.03);
  for (let j = 0; j < 8; j++)
    k.box('mech_louvre', 'iron', -1.9 + j * 0.54, 8.13, z + 0.95, 0.3, 0.06, 0.62);
  for (const q of [-1, 1]) {
    k.box('setback_parapet', 'stone', q * (W / 2 - 0.15), 0, main + 0.58, 0.3, D, 0.55, 0.02, col);
    k.box(
      'setback_parapet',
      'stone',
      0,
      q * (D / 2 - 0.15),
      main + 0.58,
      W - 0.6,
      0.3,
      0.55,
      0.02,
      col,
    );
    k.box('setback_parapet', 'stone', q * (w / 2 - 0.15), 0, z + 0.58, 0.3, d, 0.55, 0.02, col);
    k.box(
      'setback_parapet',
      'stone',
      0,
      q * (d / 2 - 0.15),
      z + 0.58,
      w - 0.6,
      0.3,
      0.55,
      0.02,
      col,
    );
  }
  k.box('roof_hatch', 'iron', 7.5, 6, z + 0.38, 1.1, 1.2, 0.28, 0.02);
  for (const [ww, dd, zz] of [
    [W, D, main],
    [w, d, z],
  ]) {
    k.ring(ww, dd, zz + 0.88, 0.13, 'stone', 0.18);
    for (const q of [-1, 1])
      for (const x of [-ww / 2 + 0.8, ww / 2 - 0.8]) {
        k.box(
          'finial_plinth',
          'stone',
          x,
          q * (dd / 2 - 0.65),
          zz + 0.52,
          0.72,
          0.72,
          0.74,
          0.035,
          pier,
        );
        k.box(
          'finial_step',
          'stone',
          x,
          q * (dd / 2 - 0.65),
          zz + 1.02,
          0.5,
          0.5,
          0.28,
          0.035,
          pier,
        );
        k.box('finial_cap', 'stone', x, q * (dd / 2 - 0.65), zz + 1.25, 0.28, 0.28, 0.18, 0.025);
      }
  }
  for (const q of [-1, 1]) {
    k.box('upper_roof_vent', 'iron', q * 6.8, 4.4, z + 0.35, 0.8, 1.2, 0.55, 0.025);
    k.box('vent_cap', 'zinc', q * 6.8, 4.4, z + 0.68, 1.02, 1.4, 0.12, 0.025);
  }
  for (const x of [-3.4, 3.4])
    for (const y of [-3.0, 3.0]) {
      k.box('crown_finial', 'stone', x, y, top + 1.87, 0.38, 0.38, 0.7, 0.025, pier);
      k.box('crown_finial_cap', 'stone', x, y, top + 2.25, 0.23, 0.23, 0.12, 0.02);
    }
  k.pipes(W, D, main);
  k.pipes(w, d, z);
  k.save();
}
// H1.06: Bradbury inspired 5 storey brick/stone commercial block with arched top and atrium skylight.
{
  const k = new Kit(
    'gedung-komersial-prewar-la',
    'Foto LOC Bradbury: lima lantai, batu-bata, jendela berpasangan, arcades lantai atas, cornice berat, toko dasar & atrium skylight. Rekonstruksi luar, bukan replika denah.',
  );
  const W = 25,
    D = 21,
    h0 = 4.6,
    fh = 3.5,
    H = h0 + 4 * fh;
  k.box('base', 'concrete', 0, 0, 0.11, W, D, 0.22);
  k.floor(W, D, 0, h0, 7, 6, { ground: true, wall: 'stone', piers: true, awning: true });
  k.ring(W, D, h0 + 0.02, 0.25, 'stone', 0.26);
  for (let j = 0; j < 4; j++) {
    let z = h0 + j * fh;
    k.floor(W, D, z, fh, 10, 8, {
      wall: j === 3 ? 'stone' : 'brick',
      piers: j !== 3,
      arch: j === 3,
      pair: j === 3,
      escape: j !== 3,
    });
    if (j === 2 || j === 3) k.ring(W, D, z + fh - 0.08, 0.2, 'stone', 0.27);
  }
  for (const [z, h, o] of [
    [H + 0.12, 0.22, 0.28],
    [H + 0.36, 0.25, 0.44],
    [H + 0.59, 0.22, 0.66],
  ])
    k.ring(W, D, z, h, 'stone', o);
  for (const q of [-1, 1]) {
    for (let j = 0; j < 50; j++)
      k.box(
        'dentil',
        'stone',
        -12.25 + j * 0.5,
        q * (D / 2 + 0.26),
        H + 0.21,
        0.16,
        0.24,
        0.16,
        0.015,
      );
    for (let j = 0; j < 42; j++)
      k.box(
        'dentil',
        'stone',
        q * (W / 2 + 0.26),
        -10.25 + j * 0.5,
        H + 0.21,
        0.24,
        0.16,
        0.16,
        0.015,
      );
  }
  k.roof(W, D, H + 0.7, { atrium: true });
  const zz = H + 0.7;
  // large glazed ridge over central atrium (exterior-only asset).
  k.box('atrium_curb', 'stone', 0, 0, zz + 0.22, 8.2, 10.0, 0.44, 0.02);
  for (const q of [-1, 1]) {
    k.add(
      'atrium_glass',
      'box(4.40,9.8,.08) | rot(0,' + q * 24 + ',0) | move' + t([q * 2, 0, zz + 1.45]),
      'glass',
    );
    for (let j = 0; j < 13; j++)
      k.add(
        'atrium_bar',
        'box(4.45,.08,.08) | rot(0,' +
          q * 24 +
          ',0) | move' +
          t([q * 2, -4.8 + j * 0.8, zz + 1.51]),
        'iron',
      );
  }
  k.box('atrium_ridge', 'iron', 0, 0, zz + 2.43, 0.12, 10, 0.11, 0.01);
  k.escapes(W, D, [h0, h0 + fh, h0 + 2 * fh]);
  k.pipes(W, D, H);
  k.box('store_sign', 'paint', -6.9, -D / 2 - 0.1, 3.97, 5.5, 0.13, 0.47, 0.025);
  k.box('store_sign', 'paint', 6.9, -D / 2 - 0.1, 3.97, 5.5, 0.13, 0.47, 0.025);
  k.box('entry_canopy', 'iron', 0, -D / 2 - 0.65, 3.6, 4.1, 1.7, 0.18, 0.03);
  for (const x of [-1.4, 1.4])
    k.cyl('r_lamps_entry', 'skyglass', x, -D / 2 - 0.62, 3.48, 0.1, 0.14);
  k.save();
}
