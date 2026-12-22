// P10 / Yogyakarta 1949. Photo references and assumptions: qa/eps026/ASET-026.md.
// Visible: Pal Putih square taper, crown and stepped base; Toegoe twin towers,
// arcades and balcony; colonial post office arched windows and hipped tiled roof;
// Malioboro shop awnings and stepped gables; Javanese limasan clay roof and timber.
// Rear/side details, dimensions, color, equipment and street props are estimates.
// Sculta x width, y depth (front -y), z up, real metres. No logos or flags.
import fs from 'node:fs';

const OUT = 'assets/forma/src';
const f = (n) => +n.toFixed(5);
const P = (...v) => '(' + v.map(f).join(',') + ')';
const mat = (n, c, r = 0.83, m = 0) =>
  'mat("' + n + '", color=' + P(...c) + ', roughness=' + r + ', metallic=' + m + ')';
const C = {
  plaster: mat('plaster', [0.66, 0.6, 0.5]),
  white: mat('plaster', [0.79, 0.76, 0.65]),
  stone: mat('stone', [0.5, 0.47, 0.42]),
  concrete: mat('concrete', [0.37, 0.35, 0.31]),
  brick: mat('brick', [0.31, 0.16, 0.1]),
  tiles: mat('tiles', [0.34, 0.15, 0.08]),
  darktile: mat('tiles', [0.24, 0.13, 0.08]),
  wood: mat('wood', [0.22, 0.12, 0.06]),
  door: mat('door', [0.17, 0.09, 0.045]),
  green: mat('paint', [0.1, 0.2, 0.12]),
  cream: mat('paint', [0.64, 0.56, 0.39]),
  trim: mat('trim', [0.7, 0.65, 0.51]),
  iron: mat('iron', [0.15, 0.17, 0.15], 0.78, 0.18),
  zinc: mat('zinc', [0.43, 0.44, 0.39]),
  brass: mat('brass', [0.64, 0.43, 0.18], 0.32, 0.42),
  black: mat('black', [0.045, 0.043, 0.038]),
  glass: mat('glass', [0.12, 0.17, 0.19], 0.13, 0.18),
  bulb: mat('skyglass', [1, 0.76, 0.39], 0.3),
  canvas: mat('canvas', [0.46, 0.38, 0.24]),
  rubber: mat('rubber', [0.035, 0.033, 0.028]),
  red: mat('paint', [0.49, 0.12, 0.07]),
  paper: mat('paint', [0.76, 0.7, 0.54]),
};
const box = (x, y, z, w, d, h) => 'box' + P(w, d, h) + ' | move' + P(x, y, z);
const cyl = (x, y, z, r, h, axis = 'z', segs = 32) =>
  'cyl(' + f(r) + ',' + f(h) + ',segs=' + segs + ',axis=' + axis + ') | move' + P(x, y, z);
const sphere = (x, y, z, a, b, c) =>
  'sphere(1,segs=32) | scale' + P(a, b, c) + ' | move' + P(x, y, z);
const tube = (ps, r) => 'tube([' + ps.map((v) => P(...v)).join(',') + '], r=' + f(r) + ')';
const ring = (x, y, z, R, r, axis = 'z') =>
  'torus(' +
  f(R) +
  ',' +
  f(r) +
  ',segs=48)' +
  (axis === 'x' ? ' | rot(0,90,0)' : axis === 'y' ? ' | rot(90,0,0)' : '') +
  ' | move' +
  P(x, y, z);
const seq = (a, b, n) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));
const loft = (stations) =>
  'loft([' +
  stations.map(([z, ps]) => '(' + f(z) + ',[' + ps.map((v) => P(...v)).join(',') + '])').join(',') +
  '],segs=32)';
const square = (x, y, w, d) => [
  [x - w / 2, y - d / 2],
  [x + w / 2, y - d / 2],
  [x + w / 2, y + d / 2],
  [x - w / 2, y + d / 2],
];
class Model {
  constructor() {
    this.lines = [];
    this.n = 0;
  }
  add(n, g, m) {
    this.lines.push(n + '_' + ++this.n + ' = ' + g + ' | ' + m);
  }
  b(n, m, ...v) {
    this.add(n, box(...v), m);
  }
  c(n, m, ...v) {
    this.add(n, cyl(...v), m);
  }
  e(n, m, ...v) {
    this.add(n, sphere(...v), m);
  }
  t(n, m, ps, r) {
    this.add(n, tube(ps, r), m);
  }
  r(n, m, ...v) {
    this.add(n, ring(...v), m);
  }
  // All walls are shells with true cuts; front of glass is 0.30m behind outer wall.
  wall(n, axis, offset, length, z0, h, ops, m = C.plaster, th = 0.48) {
    const s = Math.sign(offset) || 1;
    const pt = (u, v, d = 0) => (axis === 'y' ? [u, offset + s * d, v] : [offset + s * d, u, v]);
    const B = (u, v, d, w, hh, tt) =>
      box(...pt(u, v, d), ...(axis === 'y' ? [w, tt, hh] : [tt, w, hh]));
    let g = B(0, z0 + h / 2, -th / 2, length, h, th);
    for (const o of ops) {
      const { u, z, w, h: hh } = o;
      g += ' | cut(' + B(u, z, -th / 2, w, hh, th + 0.14) + ')';
      if (o.arch) {
        g += ' | cut(' + cyl(...pt(u, z + hh / 2, -th / 2), w / 2, th + 0.16, axis) + ')';
      }
    }
    this.add(n, g, m);
    for (const o of ops) {
      const { u, z, w, h: hh } = o;
      const fill = o.door ? C.door : C.glass;
      if (!o.open) {
        this.add('recess', B(u, z, -0.34, w - 0.05, hh - 0.04, 0.065), fill);
        if (o.arch)
          this.add(
            'arch_glass',
            cyl(...pt(u, z + hh / 2, -0.34), w / 2 - 0.035, 0.065, axis),
            fill,
          );
      }
      for (const a of [-1, 1]) {
        this.add('jamb', B(u + a * (w / 2 + 0.055), z, 0.025, 0.12, hh, 0.16), C.trim);
      }
      this.add('sill', B(u, z - hh / 2 - 0.055, 0.08, w + 0.32, 0.11, 0.25), C.stone);
      if (o.arch) {
        const points = seq(0, Math.PI, 25).map((a) =>
          pt(u + (w / 2 + 0.055) * Math.cos(a), z + hh / 2 + (w / 2 + 0.055) * Math.sin(a), 0.055),
        );
        this.t('arch_molding', C.trim, points, 0.082);
        this.add('keystone', B(u, z + hh / 2 + w / 2 + 0.12, 0.07, 0.21, 0.26, 0.2), C.stone);
      } else this.add('lintel', B(u, z + hh / 2 + 0.07, 0.05, w + 0.27, 0.14, 0.22), C.trim);
      if (!o.open && !o.door) {
        this.add('muntin', B(u, z, -0.22, 0.075, hh, 0.09), C.wood);
        this.add('crossbar', B(u, z + 0.15, -0.22, w - 0.04, 0.075, 0.09), C.wood);
      }
      if (o.door) {
        this.add('door_panel', B(u, z, -0.29, w * 0.66, hh * 0.72, 0.045), C.wood);
        this.add('handle', B(u + w * 0.3, z - 0.12, -0.245, 0.08, 0.12, 0.09), C.brass);
      }
    }
  }
  bands(w, d, z, m = C.stone) {
    this.b('cornice', m, 0, 0, z, w + 0.23, d + 0.23, 0.19);
    this.b('cornice_cap', C.trim, 0, 0, z + 0.14, w + 0.35, d + 0.35, 0.12);
  }
  base(w, d) {
    this.b('foundation', C.concrete, 0, 0, 0.11, w + 0.24, d + 0.24, 0.22);
    this.b('plinth', C.stone, 0, 0, 0.29, w + 0.13, d + 0.13, 0.14);
  }
  // Four-slope roof with flat ridge, contrasting ridges, tile courses and gutters.
  hip(x, y, w, d, z, rise, ridge, m = C.tiles) {
    this.add(
      'hip_roof',
      loft([
        [z, square(x, y, w, d)],
        [z + rise, square(x, y, ridge, 0.14)],
      ]),
      m,
    );
    this.t(
      'ridge_cap',
      m,
      [
        [x - ridge / 2, y, z + rise + 0.06],
        [x + ridge / 2, y, z + rise + 0.06],
      ],
      0.1,
    );
    for (const s of [-1, 1]) {
      for (const t of [-1, 1])
        this.t(
          'hip_cap',
          m,
          [
            [x + (s * w) / 2, y + (t * d) / 2, z + 0.025],
            [x + (s * ridge) / 2, y + t * 0.07, z + rise + 0.03],
          ],
          0.085,
        );
      for (let j = 1; j < 10; j++) {
        const t = j / 10,
          half = (w + (ridge - w) * t) / 2;
        this.t(
          'tile_course',
          m,
          [
            [x - half, y + s * ((d / 2) * (1 - t) + 0.07 * t), z + rise * t + 0.035],
            [x + half, y + s * ((d / 2) * (1 - t) + 0.07 * t), z + rise * t + 0.035],
          ],
          0.038,
        );
      }
      this.t(
        'gutter',
        C.zinc,
        [
          [x - w / 2, y + (s * d) / 2, z - 0.025],
          [x + w / 2, y + (s * d) / 2, z - 0.025],
        ],
        0.065,
      );
    }
  }
  downpipe(x, y, h) {
    this.t(
      'downpipe',
      C.zinc,
      [
        [x, y, h],
        [x, y, 0.34],
        [x, y - 0.14, 0.22],
      ],
      0.055,
    );
  }
  pilaster(x, y, z, h, w = 0.34) {
    this.b('pilaster', C.trim, x, y, z, w, 0.24, h);
    for (const a of [-1, 1])
      this.b('capital', C.stone, x, y, z + (a * h) / 2, w + 0.17, 0.32, 0.15);
  }
  // Stone stair in front, grounded and not intersecting the door opening.
  steps(x, y, w) {
    for (let i = 0; i < 3; i++)
      this.b('step', C.stone, x, y - 0.2 + i * 0.19, 0.065 + i * 0.11, w, 0.42, 0.13);
  }
}
function tugu() {
  const L = new Model();
  // Historic pre-revitalization monument: stepped square base, plaques and tall taper.
  for (const [w, z, h] of [
    [4.1, 0.16, 0.32],
    [3.75, 0.47, 0.3],
    [3.35, 0.76, 0.28],
    [2.85, 1.05, 0.3],
  ])
    L.b('step', C.stone, 0, 0, z, w, w, h);
  for (const [w, z, h] of [
    [2.55, 1.45, 0.5],
    [2.4, 2.02, 0.64],
    [2.82, 2.47, 0.25],
    [2.47, 2.7, 0.2],
  ])
    L.b('pedestal', C.white, 0, 0, z, w, w, h);
  L.add(
    'plaque_body',
    loft([
      [2.8, square(0, 0, 2.1, 2.1)],
      [5.0, square(0, 0, 2.1, 2.1)],
    ]),
    C.white,
  );
  for (let s of [-1, 1]) {
    for (let axis of ['x', 'y']) {
      const b = (n, m, u, d, z, w, hh, tt) =>
        L.b(n, m, ...(axis === 'y' ? [u, s * d, z, w, tt, hh] : [s * d, u, z, tt, w, hh]));
      b('plaque_frame', C.stone, 0, 1.09, 3.89, 1.25, 1.52, 0.15);
      b('blank_plaque', C.black, 0, 1.18, 3.89, 0.95, 1.23, 0.05);
      for (let u of [-0.88, 0.88]) b('corner_pilaster', C.trim, u, 1.1, 3.87, 0.18, 1.96, 0.2);
      for (let u of [-0.72, 0.72]) {
        L.e(
          'lower_rosette',
          C.stone,
          ...(axis === 'y'
            ? [u, s * 1.23, 2.04, 0.15, 0.045, 0.15]
            : [s * 1.23, u, 2.04, 0.045, 0.15, 0.15]),
        );
      }
    }
  }
  for (const [w, z, h] of [
    [2.6, 5.12, 0.24],
    [2.85, 5.32, 0.16],
    [2.95, 5.48, 0.17],
    [2.3, 5.65, 0.18],
  ])
    L.b('cornice', C.white, 0, 0, z, w, w, h);
  L.add(
    'obelisk',
    loft([
      [5.74, square(0, 0, 1.86, 1.86)],
      [8.0, square(0, 0, 1.55, 1.55)],
      [12.05, square(0, 0, 1.02, 1.02)],
    ]),
    C.white,
  );
  for (let s of [-1, 1]) {
    L.t(
      'raised_edge',
      C.trim,
      [
        [s * 0.8, -0.93, 5.8],
        [s * 0.65, -0.78, 8],
        [s * 0.43, -0.53, 12],
      ],
      0.065,
    );
    L.t(
      'raised_edge',
      C.trim,
      [
        [s * 0.8, 0.93, 5.8],
        [s * 0.65, 0.78, 8],
        [s * 0.43, 0.53, 12],
      ],
      0.065,
    );
    L.t(
      'raised_edge',
      C.trim,
      [
        [-0.93, s * 0.8, 5.8],
        [-0.78, s * 0.65, 8],
        [-0.53, s * 0.43, 12],
      ],
      0.065,
    );
    L.t(
      'raised_edge',
      C.trim,
      [
        [0.93, s * 0.8, 5.8],
        [0.78, s * 0.65, 8],
        [0.53, s * 0.43, 12],
      ],
      0.065,
    );
    for (let a of [-1, 1]) {
      L.e('ornamental_bud', C.stone, s * 0.77, a * 0.77, 5.94, 0.17, 0.17, 0.24);
      L.e('crown_bud', C.brass, s * 0.56, a * 0.56, 12.15, 0.16, 0.16, 0.3);
    }
  }
  for (const [w, z, h] of [
    [1.28, 12.14, 0.2],
    [1.59, 12.4, 0.25],
    [1.82, 12.63, 0.21],
    [1.36, 12.84, 0.2],
  ])
    L.b('crown', C.white, 0, 0, z, w, w, h);
  L.add(
    'finial',
    loft([
      [12.94, square(0, 0, 0.8, 0.8)],
      [13.5, square(0, 0, 0.5, 0.5)],
      [14.4, square(0, 0, 0.2, 0.2)],
      [15.0, square(0, 0, 0.025, 0.025)],
    ]),
    C.brass,
  );
  return L;
}
function hotel() {
  const L = new Model();
  const w = 19,
    d = 13,
    h = 7.9;
  L.base(w, d);
  const front = [-6.5, 0, 6.5].map((u) => ({
    u,
    z: 1.7,
    w: u ? 2.65 : 3.65,
    h: 2.7,
    arch: true,
    door: u === 0,
  }));
  for (const u of [-6.5, 0, 6.5]) front.push({ u, z: 5.95, w: 2.0, h: 1.65 });
  L.wall('front', 'y', -d / 2, w, 0, h, front, C.white);
  L.wall(
    'rear',
    'y',
    d / 2,
    w,
    0,
    h,
    [-6, -2, 2, 6].flatMap((u) => [
      { u, z: 2, w: 1.4, h: 2.1 },
      { u, z: 5.6, w: 1.4, h: 1.65 },
    ]),
    C.plaster,
  );
  for (let s of [-1, 1]) {
    L.wall(
      'side',
      'x',
      (s * w) / 2,
      d,
      0,
      h,
      [-4, 0, 4].flatMap((u) => [
        { u, z: 2, w: 1.7, h: 2.3, arch: true },
        { u, z: 5.75, w: 1.5, h: 1.7 },
      ]),
      C.white,
    );
    L.downpipe(s * (w / 2 + 0.08), d / 2 - 0.2, h);
  }
  L.bands(w, d, 4.1);
  L.bands(w, d, h);
  L.hip(0, 0.1, w + 0.4, d + 0.55, h + 0.24, 2.4, 8.5, C.darktile);
  // Twin towers: framed openings on all four faces and separate roofs.
  for (let x of [-7.2, 7.2]) {
    const tw = 3.9,
      td = 4.3,
      top = 11.8;
    L.b('tower_mass', C.white, x, -3.9, 8.78, tw, td, 1.8);
    for (const yy of [-6.08, -1.72]) {
      const g =
        box(x, yy, 10.55, tw, 0.42, 2.5) +
        ' | cut(' +
        box(x, yy, 10.45, 1.56, 0.6, 1.22) +
        ') | cut(' +
        cyl(x, yy, 11.06, 0.78, 0.7, 'y') +
        ')';
      L.add('tower_arch_wall', g, C.white);
      L.b('tower_shadow', C.glass, x, yy + (yy < -3.9 ? 0.22 : -0.22), 10.45, 1.5, 0.06, 1.2);
      for (let u of [-1.5, 1.5]) L.b('tower_pier', C.stone, x + u, yy, 10.55, 0.24, 0.54, 2.5);
    }
    for (let s of [-1, 1]) {
      const xx = x + (s * tw) / 2;
      L.add(
        'tower_side',
        box(xx, -3.9, 10.55, 0.42, td, 2.5) + ' | cut(' + box(xx, -3.9, 10.45, 0.6, 1.6, 1.3) + ')',
        C.white,
      );
      L.b('tower_side_glass', C.glass, xx - s * 0.25, -3.9, 10.45, 0.06, 1.54, 1.25);
    }
    L.b('tower_cornice', C.stone, x, -3.9, 11.85, tw + 0.35, td + 0.35, 0.24);
    L.hip(x, -3.9, tw + 0.65, td + 0.65, 12.02, 1.35, 0.3, C.darktile);
    L.t(
      'finial',
      C.iron,
      [
        [x, -3.9, 13.35],
        [x, -3.9, 13.83],
      ],
      0.065,
    );
  }
  // Balcony, balustrades, deep arcade and stepped central gable.
  L.b('balcony_slab', C.stone, 0, -7.48, 4.12, 10.8, 2.3, 0.27);
  for (let x of seq(-5.15, 5.15, 34)) L.b('baluster', C.trim, x, -8.55, 4.66, 0.11, 0.15, 0.79);
  L.b('balustrade_cap', C.stone, 0, -8.55, 5.09, 10.7, 0.24, 0.14);
  for (let x of [-5.18, 5.18]) {
    L.b('balcony_pier', C.white, x, -8.2, 4.7, 0.32, 0.75, 1.1);
    L.pilaster(x, -6.66, 2.02, 3.65, 0.55);
    for (let y of [-8.32, -7.86, -7.4, -6.94])
      L.b('baluster_side', C.trim, x, y, 4.66, 0.15, 0.12, 0.79);
  }
  L.b('name_panel', C.stone, 0, -8.5, 4.0, 6.5, 0.2, 0.5);
  // Historic photograph shows a shallow tiled canopy above the balcony.
  L.add('balcony_canopy', 'box(10.1,2.35,.19) | rot(12,0,0) | move(0,-7.32,6.70)', C.darktile);
  for (let x of [-4.6, 0, 4.6])
    L.t(
      'canopy_brace',
      C.iron,
      [
        [x, -6.52, 6.04],
        [x, -8.24, 6.55],
      ],
      0.06,
    );
  for (const [ww, zz, hh] of [
    [7.3, 8.25, 0.65],
    [5.3, 8.75, 0.6],
    [3.5, 9.24, 0.55],
    [1.8, 9.68, 0.5],
  ]) {
    L.b('step_gable', C.white, 0, -6.65, zz, ww, 0.65, hh);
    L.b('gable_coping', C.stone, 0, -6.65, zz + hh / 2, ww + 0.17, 0.78, 0.12);
  }
  L.steps(0, -6.9, 4.2);
  L.b('rear_service', C.brick, 3.8, 7.8, 1.65, 6.2, 2.5, 3.3);
  L.hip(3.8, 7.8, 6.6, 2.9, 3.3, 0.85, 4.4);
  L.b('rear_door', C.wood, 3.8, 9.08, 1.35, 1.35, 0.13, 2.45);
  return L;
}
function post() {
  const L = new Model();
  const w = 22,
    d = 15,
    h = 8.5;
  L.base(w, d);
  const fs = [-8, -4, 0, 4, 8].flatMap((u) => [
    { u, z: 1.8, w: 2.2, h: 2.9, door: u === 0 },
    { u, z: 5.55, w: 2.65, h: 1.65, arch: true },
  ]);
  L.wall('front', 'y', -d / 2, w, 0, h, fs, C.white);
  L.wall(
    'rear',
    'y',
    d / 2,
    w,
    0,
    h,
    [-7, -2, 3, 8].flatMap((u) => [
      { u, z: 2, w: 1.6, h: 2.8, door: u === 3 },
      { u, z: 5.65, w: 1.65, h: 2 },
    ]),
    C.plaster,
  );
  for (let s of [-1, 1]) {
    L.wall(
      'side',
      'x',
      (s * w) / 2,
      d,
      0,
      h,
      [-5, 0, 5].flatMap((u) => [
        { u, z: 2.0, w: 1.8, h: 2.35 },
        { u, z: 5.6, w: 2, h: 1.9, arch: true },
      ]),
      C.white,
    );
    L.downpipe(s * (w / 2 + 0.12), d / 2 - 0.3, h);
  }
  L.bands(w, d, 3.75);
  L.bands(w, d, h);
  for (let x of [-10, -6, -2, 2, 6, 10]) L.pilaster(x, -d / 2 - 0.13, 6.15, 3.75, 0.34);
  for (let x of seq(-10.6, 10.6, 42))
    L.b('dentil', C.stone, x, -d / 2 - 0.18, 8.29, 0.16, 0.21, 0.23);
  L.hip(0, 0, w + 0.8, d + 0.8, h + 0.25, 3.2, 12.0);
  // Projecting dormer with actual window opening and cap, three finials.
  const dorm =
    box(0, -3.95, 10.3, 3.4, 1.85, 1.7) + ' | cut(' + box(0, -4.78, 10.34, 2.55, 0.6, 1.06) + ')';
  L.add('dormer', dorm, C.white);
  L.b('dormer_glass', C.glass, 0, -4.68, 10.34, 2.5, 0.065, 1.0);
  for (let x of [-1.0, 0, 1.0]) L.b('dormer_muntin', C.trim, x, -4.8, 10.34, 0.1, 0.12, 1.1);
  L.hip(0, -3.95, 3.8, 2.2, 11.15, 0.58, 2.65);
  for (let x of [-8.8, 8.8]) L.e('roof_finial', C.white, x, -6.4, 9.64, 0.13, 0.13, 0.28);
  // Front canopy and recessed entrance, small rear loading canopy.
  L.b('front_canopy', C.tiles, 0, -8.45, 3.41, 12, 2.2, 0.22);
  for (let x of [-5.4, -1.8, 1.8, 5.4]) {
    L.b('porch_column', C.white, x, -9.28, 1.73, 0.32, 0.33, 3.36);
    L.b('column_base', C.stone, x, -9.28, 0.18, 0.48, 0.5, 0.36);
  }
  L.steps(0, -7.8, 2.75);
  L.b('sign_panel', C.trim, 0, -7.79, 7.67, 6.0, 0.18, 0.6);
  L.b('rear_canopy', C.zinc, 3, d / 2 + 1.1, 3.32, 5.5, 2.25, 0.17);
  for (let x of [1, 5])
    L.t(
      'canopy_brace',
      C.iron,
      [
        [x, d / 2, 2.58],
        [x, d / 2 + 1.8, 3.27],
      ],
      0.07,
    );
  L.b('roof_vent', C.zinc, -5, 2, 10.45, 0.92, 0.95, 1.1);
  L.e('vent_cowl', C.zinc, -5, 2, 11.03, 0.68, 0.66, 0.23);
  return L;
}

// Shophouse, generic period-inspired, for narrative metaphor; doors fold outward.
function shop() {
  const L = new Model();
  const w = 7.8,
    d = 8.5,
    h = 6.1;
  L.base(w, d);
  L.wall(
    'front',
    'y',
    -d / 2,
    w,
    0,
    h,
    [
      { u: 0, z: 1.78, w: 4.8, h: 2.95, open: true },
      { u: -2.25, z: 4.7, w: 1.23, h: 1.52, arch: true },
      { u: 0, z: 4.7, w: 1.23, h: 1.52, arch: true },
      { u: 2.25, z: 4.7, w: 1.23, h: 1.52, arch: true },
    ],
    C.plaster,
  );
  L.wall(
    'back',
    'y',
    d / 2,
    w,
    0,
    h,
    [
      { u: -1.9, z: 1.53, w: 1.15, h: 2.45, door: true },
      { u: 1.7, z: 2, w: 1.4, h: 1.4 },
      { u: 0, z: 4.65, w: 1.5, h: 1.6 },
    ],
    C.brick,
  );
  for (let s of [-1, 1]) {
    L.wall(
      'side',
      'x',
      (s * w) / 2,
      d,
      0,
      h,
      [-2.5, 1.7].flatMap((u) => [
        { u, z: 2.0, w: 1.25, h: 1.55 },
        { u, z: 4.65, w: 1.25, h: 1.5 },
      ]),
      C.plaster,
    );
    L.downpipe(s * (w / 2 + 0.08), d / 2 - 0.2, h);
  }
  // Open shop interior with back wall visible, no glowing plane.
  L.b('floor', C.stone, 0, 0, 0.38, w - 0.45, d - 0.45, 0.16);
  L.b('upper_floor', C.wood, 0, 0, 3.68, w - 0.6, d - 0.6, 0.16);
  L.b('shop_counter', C.wood, 0, -0.65, 0.96, 3.4, 0.68, 1.16);
  L.b('counter_top', C.trim, 0, -0.65, 1.59, 3.55, 0.8, 0.12);
  for (let x of [-2.8, 2.8]) {
    for (let z of [0.65, 1.2, 1.75, 2.3]) L.b('display_shelf', C.wood, x, 0.4, z, 0.5, 3.1, 0.1);
    L.pilaster(x, -d / 2 - 0.13, 1.8, 3.1, 0.37);
  }
  for (let x of [-1.8, -0.6, 0.6, 1.8]) {
    const id = Math.round((x + 1.8) / 1.2);
    const n = 'r_daun' + id + '_';
    L.b(n + 'leaf', C.door, x, -4.31, 1.78, 1.17, 0.11, 2.87);
    for (let u of [-0.52, 0.52]) L.b(n + 'stile', C.wood, x + u, -4.39, 1.78, 0.1, 0.07, 2.86);
    for (let z of [0.46, 1.73, 3.1]) L.b(n + 'rail', C.wood, x, -4.39, z, 1.15, 0.075, 0.12);
    const side = id < 2 ? -1 : 1;
    for (let z of [0.77, 2.65]) L.c(n + 'hinge', C.iron, x + side * 0.58, -4.42, z, 0.048, 0.15);
    L.e(n + 'handle', C.brass, x - side * 0.42, -4.46, 1.54, 0.045, 0.06, 0.055);
  }
  L.steps(0, -4.5, 5.25);
  // Canvas canopy on visible metal ribs and a generic painted sign.
  L.add('awning', 'box(7.9,2.05,.15) | rot(10,0,0) | move(0,-5.26,3.49)', C.canvas);
  for (let x of seq(-3.7, 3.7, 7))
    L.t(
      'awning_brace',
      C.iron,
      [
        [x, -4.25, 3.04],
        [x, -6.19, 3.32],
        [x, -4.25, 3.78],
      ],
      0.045,
    );
  L.b('awning_valance', C.red, 0, -6.26, 3.28, 7.92, 0.12, 0.32);
  L.b('name_panel', C.green, 0, -4.43, 3.84, 5.9, 0.14, 0.55);
  L.bands(w, d, 6.0);
  L.hip(0, 0, w + 0.45, d + 0.45, 6.23, 2.05, 3.0, C.darktile);
  for (let [ww, z] of [
    [5.8, 6.43],
    [4.5, 6.83],
    [3.1, 7.23],
    [1.7, 7.63],
  ]) {
    L.b('step_gable', C.white, 0, -4.35, z, ww, 0.53, 0.44);
    L.b('gable_cap', C.stone, 0, -4.35, z + 0.23, ww + 0.15, 0.65, 0.11);
  }
  L.b('rear_vent', C.wood, 0, 4.39, 3.7, 1.18, 0.14, 0.46);
  for (let i = 0; i < 5; i++)
    L.b('vent_slats', C.iron, 0, 4.49, 3.51 + i * 0.085, 1.1, 0.07, 0.045);
  return L;
}
// Rural house: period-inspired wooden wall and woven bamboo panels, limasan roof.
function limasan() {
  const L = new Model();
  const w = 8.8,
    d = 7.4,
    h = 3.15;
  L.base(w, d);
  L.wall(
    'front',
    'y',
    -d / 2,
    w,
    0,
    h,
    [
      { u: 0, z: 1.43, w: 1.52, h: 2.28, door: true },
      { u: -2.65, z: 1.65, w: 1.4, h: 1.45 },
      { u: 2.65, z: 1.65, w: 1.4, h: 1.45 },
    ],
    C.wood,
  );
  L.wall(
    'back',
    'y',
    d / 2,
    w,
    0,
    h,
    [
      { u: 2.1, z: 1.4, w: 1.18, h: 2.22, door: true },
      { u: -2.0, z: 1.72, w: 1.34, h: 1.28 },
    ],
    C.canvas,
  );
  for (let s of [-1, 1]) {
    L.wall(
      'side',
      'x',
      (s * w) / 2,
      d,
      0,
      h,
      [
        { u: -1.75, z: 1.65, w: 1.3, h: 1.45 },
        { u: 1.75, z: 1.65, w: 1.3, h: 1.45 },
      ],
      C.canvas,
    );
    for (let y of [-3.35, 0, 3.35])
      L.b('timber_post', C.wood, s * (w / 2 + 0.02), y, 1.69, 0.22, 0.2, 2.83);
  }
  // Bamboo strips separated from opening geometry.
  for (let s of [-1, 1]) {
    for (let z of seq(0.55, 2.9, 14)) {
      for (let y of [-2.75, 0, 2.75])
        L.b('bamboo_course', C.cream, s * (w / 2 + 0.015), y, z, 0.045, 1.45, 0.032);
    }
  }
  for (let x of [-4.2, -1.9, 1.9, 4.2]) {
    L.b('veranda_post', C.wood, x, -4.9, 1.56, 0.19, 0.19, 2.94);
    L.b('post_foot', C.stone, x, -4.9, 0.13, 0.31, 0.31, 0.26);
  }
  L.b('veranda_beam', C.wood, 0, -4.9, 3.0, 9.0, 0.22, 0.25);
  L.b('veranda_floor', C.stone, 0, -4.38, 0.18, 9.0, 1.4, 0.36);
  L.hip(0, 0, w + 2.0, d + 2.4, 3.05, 2.45, 4.6, C.tiles);
  L.add('veranda_roof', 'box(10.4,1.8,.13) | rot(13,0,0) | move(0,-4.65,3.02)', C.tiles);
  for (let x of [-2.5, 2.5])
    L.t(
      'veranda_brace',
      C.wood,
      [
        [x, -4.9, 2.5],
        [x + 0.45, -4.9, 3.0],
      ],
      0.068,
    );
  L.steps(0, -5.13, 1.9);
  L.b('rear_lean_to', C.tiles, 2.5, 4.3, 2.46, 3.9, 1.4, 0.15);
  for (let x of [0.8, 4.1]) L.b('rear_post', C.wood, x, 4.7, 1.22, 0.16, 0.16, 2.43);
  return L;
}
// Generic 1940s tabletop radio display, not a measured PC-2 or electrical schematic.
function radio() {
  const L = new Model();
  L.add('case', 'box(0.70,0.42,0.48) | bevel(sharp,0.025) | move(0,0,0.265)', C.iron);
  for (let x of [-0.27, 0.27])
    for (let y of [-0.15, 0.15]) L.b('rubber_foot', C.rubber, x, y, 0.017, 0.065, 0.065, 0.034);
  L.b('front_panel', C.black, 0, -0.222, 0.265, 0.68, 0.035, 0.44);
  for (let x of [-0.19, 0.02, 0.23]) {
    L.c('meter_bezel', C.brass, x, -0.247, 0.389, 0.069, 0.023, 'y');
    L.c('meter_face', C.paper, x, -0.262, 0.389, 0.057, 0.011, 'y');
  }
  for (let [x, z, R] of [
    [-0.23, 0.18, 0.058],
    [0, 0.18, 0.068],
    [0.23, 0.18, 0.044],
  ]) {
    L.c('knob_socket', C.iron, x, -0.25, z, R + 0.012, 0.025, 'y');
    const id = 'r_knob' + (x < 0 ? 0 : x > 0 ? 2 : 1) + '_';
    L.c(id + 'body', C.black, x, -0.281, z, R, 0.055, 'y');
    for (let i = 0; i < 12; i++) {
      let a = (i * Math.PI) / 6;
      L.c(id + 'rib', C.iron, x + R * Math.cos(a), -0.287, z + R * Math.sin(a), 0.006, 0.035, 'y');
    }
  }
  for (let x of [-0.14, -0.07, 0.07, 0.14])
    L.c('switch', C.brass, x, -0.267, 0.086, 0.015, 0.032, 'y');
  L.e('r_lamps_pilot', C.bulb, 0.296, -0.251, 0.3, 0.012, 0.012, 0.012);
  for (let s of [-1, 1]) {
    L.t(
      'handle',
      C.iron,
      [
        [s * 0.3, -0.248, 0.13],
        [s * 0.3, -0.302, 0.13],
        [s * 0.3, -0.302, 0.4],
        [s * 0.3, -0.248, 0.4],
      ],
      0.018,
    );
    for (let i = 0; i < 7; i++)
      L.b('vent_slot', C.black, s * 0.351, -0.1 + i * 0.033, 0.28, 0.012, 0.016, 0.2);
  }
  for (let x of seq(-0.27, 0.27, 11)) L.b('top_vent', C.black, x, 0.065, 0.507, 0.019, 0.19, 0.012);
  for (let x of [-0.22, 0, 0.22]) L.c('back_socket', C.iron, x, 0.225, 0.13, 0.024, 0.035, 'y');
  for (let x of [-0.29, 0.29])
    for (let z of [0.09, 0.44]) L.c('screw', C.zinc, x, -0.244, z, 0.01, 0.012, 'y');
  return L;
}
function morse() {
  const L = new Model();
  L.add('base', 'box(0.3,0.16,0.034) | bevel(sharp,0.012) | move(0,0,0.017)', C.wood);
  L.add('base_plate', 'box(0.22,0.1,0.006) | bevel(sharp,0.003) | move(0,0.005,0.037)', C.black);
  for (let x of [-0.125, 0.125]) for (let y of [-0.058, 0.058]) L.c('screw', C.brass, x, y, 0.036, 0.009, 0.008, 'z', 12);
  // trunnion pillars + pivot
  for (let x of [-0.04, 0.04]) L.b('pillar', C.brass, x, 0.035, 0.068, 0.014, 0.03, 0.06);
  L.c('pivot_pin', C.iron, 0, 0.035, 0.088, 0.008, 0.1, 'x', 12);
  // tapered lever (part r_key), spring, knob with skirt
  L.b('r_key_lever', C.brass, 0, -0.015, 0.094, 0.02, 0.15, 0.012);
  L.b('r_key_arm', C.brass, 0, -0.088, 0.1, 0.013, 0.03, 0.01);
  L.add('r_key_skirt', 'cyl(0.03,0.006,segs=24) | move(0,-0.1,0.11)', C.black);
  L.add('r_key_knob', 'cyl(0.022,0.022,segs=24) | move(0,-0.1,0.124)', C.black);
  L.add('r_key_cap', 'sphere(1,segs=24) | scale(0.023,0.023,0.01) | move(0,-0.1,0.135)', C.black);
  for (let k = 0; k < 5; k++) L.r('spring', C.iron, 0, 0.012, 0.045 + k * 0.008, 0.008, 0.0018);
  L.c('adjust_screw', C.brass, 0, 0.065, 0.11, 0.007, 0.04, 'z', 12);
  L.c('adjust_nut', C.brass, 0, 0.065, 0.094, 0.012, 0.008, 'z', 6);
  L.c('contact_post', C.brass, 0, -0.07, 0.055, 0.01, 0.04, 'z', 12);
  L.c('contact_tip', C.zinc, 0, -0.07, 0.077, 0.006, 0.006, 'z', 12);
  for (let x of [-0.1, 0.1]) {
    L.c('terminal', C.brass, x, 0.048, 0.05, 0.012, 0.026, 'z', 12);
    L.c('terminal_nut', C.brass, x, 0.048, 0.066, 0.016, 0.008, 'z', 8);
  }
  L.t('cable', C.rubber, [[0.1, 0.06, 0.05], [0.14, 0.09, 0.03], [0.19, 0.13, 0.012], [0.23, 0.2, 0.008], [0.24, 0.3, 0.008]], 0.006);
  L.t('cable', C.rubber, [[-0.1, 0.06, 0.05], [-0.06, 0.1, 0.03], [0.02, 0.14, 0.012], [0.12, 0.2, 0.008], [0.2, 0.3, 0.008]], 0.006);
  return L;
}
// Generic civil siren exterior only, no internal rotor or operational construction.
// Read at a glance: tapered steel mast, ladder, railed platform, drum with FOUR flared horns + conical hat.
function siren() {
  const L = new Model();
  L.b('foundation', C.concrete, 0, 0, 0.2, 1.4, 1.4, 0.4);
  L.c('base_flange', C.iron, 0, 0, 0.46, 0.34, 0.12);
  for (let i = 0; i < 4; i++) {
    let a = (i * Math.PI) / 2 + Math.PI / 4;
    L.c('bolt', C.iron, 0.26 * Math.cos(a), 0.26 * Math.sin(a), 0.43, 0.035, 0.07);
  }
  L.add('mast', 'cone(0.2,0.12,7.0,segs=20) | move(0,0,3.97)', C.iron);
  for (let z of [1.0, 3.0, 5.0, 6.9]) L.c('collar', C.iron, 0, 0, z, 0.2 - z * 0.011, 0.08);
  // ladder on the back (+y)
  for (let x of [-0.17, 0.17]) L.b('ladder_rail', C.iron, x, 0.26, 3.9, 0.035, 0.035, 6.6);
  for (let k = 0; k < 20; k++) L.c('rung', C.iron, 0, 0.26, 0.9 + k * 0.32, 0.014, 0.34, 'x', 8);
  L.b('service_box', C.green, 0, -0.27, 1.4, 0.46, 0.3, 0.6);
  L.b('box_door', C.iron, 0, -0.43, 1.4, 0.38, 0.04, 0.5);
  L.e('handle', C.brass, 0.13, -0.46, 1.42, 0.03, 0.02, 0.03);
  L.t('conduit', C.iron, [[0, -0.27, 1.7], [0, -0.2, 2.4], [0, -0.16, 7.2]], 0.025);
  // platform + railing
  L.b('platform', C.iron, 0, 0, 7.42, 1.7, 1.7, 0.08);
  for (const [x, y] of [[-0.8, -0.8], [0.8, -0.8], [0.8, 0.8], [-0.8, 0.8]]) {
    L.c('rail_post', C.iron, x, y, 7.92, 0.025, 0.95, 'z', 8);
    L.t('brace', C.iron, [[x * 0.95, y * 0.95, 7.38], [x * 0.2, y * 0.2, 6.6]], 0.03);
  }
  for (const z of [8.38, 7.9]) {
    L.b('rail', C.iron, 0, -0.8, z, 1.62, 0.04, 0.04);
    L.b('rail', C.iron, 0, 0.8, z, 1.62, 0.04, 0.04);
    L.b('rail', C.iron, -0.8, 0, z, 0.04, 1.62, 0.04);
    L.b('rail', C.iron, 0.8, 0, z, 0.04, 1.62, 0.04);
  }
  // siren drum + four horns
  L.c('drum_base', C.iron, 0, 0, 7.6, 0.32, 0.28);
  L.c('drum', C.green, 0, 0, 8.05, 0.42, 0.62);
  L.r('drum_band', C.iron, 0, 0, 7.78, 0.42, 0.025);
  L.r('drum_band', C.iron, 0, 0, 8.33, 0.42, 0.025);
  for (let i = 0; i < 4; i++) {
    const a = (i * 90 + 45);
    L.add('horn', 'cone(0.13,0.42,1.05,segs=24) | rot(0,90,0) | move(0.92,0,0) | rot(0,0,' + a + ') | move(0,0,8.05)', C.green);
    L.add('horn_mouth', 'cyl(0.38,0.03,segs=24,axis=x) | move(1.44,0,0) | rot(0,0,' + a + ') | move(0,0,8.05)', C.black);
    L.add('horn_lip', 'torus(0.42,0.03,segs=32) | rot(0,90,0) | move(1.45,0,0) | rot(0,0,' + a + ') | move(0,0,8.05)', C.iron);
  }
  L.add('hat', 'cone(0.72,0.06,0.42,segs=24) | move(0,0,8.62)', C.zinc);
  L.c('hat_stem', C.iron, 0, 0, 8.4, 0.05, 0.2);
  L.c('finial', C.iron, 0, 0, 8.9, 0.04, 0.22);
  return L;
}
function lamp() {
  const L = new Model();
  L.b('foot', C.stone, 0, 0, 0.12, 0.49, 0.49, 0.24);
  L.c('base', C.iron, 0, 0, 0.54, 0.18, 0.6);
  L.c('post', C.iron, 0, 0, 2.45, 0.069, 3.3);
  for (let z of [0.3, 0.82, 1.0, 3.9, 4.1]) L.c('collar', C.iron, 0, 0, z, 0.12, 0.1);
  L.t(
    'curved_arm',
    C.iron,
    [
      [0, 0, 4.05],
      [0, -0.13, 4.38],
      [0, -0.4, 4.54],
      [0, -0.66, 4.54],
      [0, -0.86, 4.38],
    ],
    0.055,
  );
  L.t(
    'brace',
    C.iron,
    [
      [0, 0, 3.9],
      [0, -0.46, 4.1],
      [0, -0.72, 4.38],
    ],
    0.036,
  );
  L.c('shade', C.iron, 0, -0.86, 4.31, 0.26, 0.1);
  L.add(
    'shade_top',
    loft([
      [4.34, square(0, -0.86, 0.46, 0.46)],
      [4.53, square(0, -0.86, 0.18, 0.18)],
    ]),
    C.iron,
  );
  L.e('lamp_glass', C.glass, 0, -0.86, 4.14, 0.15, 0.15, 0.16);
  L.e('r_lamps_bulb', C.bulb, 0, -0.86, 4.02, 0.065, 0.065, 0.045);
  return L;
}
// Bicycle / onthel. Generic vintage roadster silhouette; wheels separately grouped.
function bicycle() {
  const L = new Model();
  const rz = 0.35,
    fy = -0.68,
    by = 0.68;
  for (let [id, y] of [
    ['depan', fy],
    ['belakang', by],
  ]) {
    L.r('r_' + id + '_tire', C.rubber, 0, y, rz, 0.327, 0.023, 'x');
    L.r('r_' + id + '_rim', C.zinc, 0, y, rz, 0.302, 0.011, 'x');
    L.c('r_' + id + '_hub', C.iron, 0, y, rz, 0.038, 0.125, 'x');
    for (let i = 0; i < 24; i++) {
      const a = (i * Math.PI) / 12;
      L.t(
        'r_' + id + '_spoke',
        C.zinc,
        [
          [i % 2 ? 0.043 : -0.043, y, rz],
          [0, y + 0.299 * Math.cos(a), rz + 0.299 * Math.sin(a)],
        ],
        0.0038,
      );
    }
    const ps = seq(0.12, Math.PI - 0.12, 24).map((a) => [
      0,
      y + 0.358 * Math.cos(a),
      rz + 0.358 * Math.sin(a),
    ]);
    L.t('mudguard', C.green, ps, 0.022);
  }
  const crank = [0, 0.12, 0.38],
    seat = [0, 0.32, 1.02],
    head = [0, -0.48, 1.02];
  for (let [a, b] of [
    [crank, seat],
    [crank, head],
    [seat, head],
    [crank, [0, by, rz]],
    [seat, [0, by, rz]],
  ])
    L.t('frame', C.green, [a, b], 0.025);
  for (let x of [-0.044, 0.044])
    L.t(
      'front_fork',
      C.iron,
      [
        [x, fy, rz],
        [x, -0.53, 0.87],
        [0, -0.48, 1.02],
      ],
      0.019,
    );
  L.t('seat_post', C.zinc, [seat, [0, 0.36, 1.13]], 0.016);
  L.e('saddle', C.door, 0, 0.35, 1.15, 0.13, 0.17, 0.047);
  L.t('handlebar_stem', C.zinc, [head, [0, -0.48, 1.22]], 0.022);
  L.t(
    'handlebar',
    C.zinc,
    [
      [-0.25, -0.32, 1.21],
      [-0.19, -0.45, 1.23],
      [0, -0.48, 1.22],
      [0.19, -0.45, 1.23],
      [0.25, -0.32, 1.21],
    ],
    0.017,
  );
  for (let s of [-1, 1])
    L.t(
      'grip',
      C.rubber,
      [
        [s * 0.19, -0.37, 1.22],
        [s * 0.26, -0.3, 1.21],
      ],
      0.026,
    );
  L.c('chainwheel', C.iron, 0.055, 0.12, 0.38, 0.09, 0.016, 'x');
  L.t(
    'pedal_arm',
    C.iron,
    [
      [0.07, 0.12, 0.38],
      [0.09, 0.25, 0.3],
    ],
    0.012,
  );
  L.b('pedal', C.rubber, 0.14, 0.25, 0.3, 0.14, 0.072, 0.024);
  L.t(
    'chaincase',
    C.green,
    [
      [0.068, 0.12, 0.38],
      [0.068, 0.68, 0.35],
    ],
    0.047,
  );
  for (let y of seq(0.37, 0.82, 7)) L.b('carrier_slat', C.iron, 0, y, 0.84, 0.23, 0.035, 0.025);
  for (let s of [-1, 1])
    L.t(
      'carrier_support',
      C.iron,
      [
        [s * 0.105, 0.8, 0.83],
        [s * 0.07, 0.68, 0.38],
      ],
      0.012,
    );
  L.e('headlamp', C.iron, 0, -0.56, 0.94, 0.067, 0.075, 0.067);
  L.e('headlamp_lens', C.glass, 0, -0.623, 0.94, 0.052, 0.026, 0.052);
  return L;
}

const MODELS = {
  'tugu-pal-putih': tugu,
  'gedung-hotel-toegoe': hotel,
  'gedung-kantor-pos-yogya': post,
  'fasad-toko-malioboro': shop,
  'rumah-limasan-jawa': limasan,
  'perabot-radio-perjuangan': radio,
  'barang-kunci-morse': morse,
  'menara-sirene-kota': siren,
  'lampu-jalan-kolonial': lamp,
  'kendaraan-sepeda-onthel': bicycle,
};
fs.mkdirSync(OUT, { recursive: true });
const keys = process.argv.slice(2);
for (const k of keys.length ? keys : Object.keys(MODELS)) {
  if (!MODELS[k]) throw Error('kunci tidak dikenal: ' + k);
  const L = MODELS[k]();
  fs.writeFileSync(
    OUT + '/' + k + '.forma',
    '# dibuat oleh tools/forma/kit-yogya49.mjs; edit generatornya, bukan file ini\n' +
      '# P10 / 026; rekonstruksi visual; ukuran dan sisi tersembunyi perkiraan.\n' +
      L.lines.join('\n') +
      '\n',
  );
  console.log(k, L.lines.length + ' nodes');
}
