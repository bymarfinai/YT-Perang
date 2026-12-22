// P11 / 028 — American Revolution, exterior museum-style visual assets.
// References in qa/eps028/ASET-028.md. Visible: curved oak hull, metal bands, copper crown;
// sailing ship with three masts, layered wales, stern windows and shrouds;
// steep Dutch-style brick gables; thick wooden joiner's bench.
// Hidden surfaces, colors and dimensions are artistic estimates. Nonfunctional exhibits.
// No weapons, explosive container details, pressure systems or internal submarine mechanism.
// Sculta x width, y length/front -y, z up; metres.
import fs from 'node:fs';

const OUT = 'assets/forma/src';
const f = (n) => +n.toFixed(5);
const P = (...v) => '(' + v.map(f).join(',') + ')';
const mat = (n, c, r = 0.82, m = 0) =>
  'mat("' + n + '", color=' + P(...c) + ', roughness=' + r + ', metallic=' + m + ')';
const C = {
  oak: mat('oak', [0.34, 0.18, 0.085]),
  lightwood: mat('planks', [0.45, 0.28, 0.14]),
  darkwood: mat('wood', [0.18, 0.085, 0.039]),
  copper: mat('brass', [0.52, 0.24, 0.11], 0.43, 0.4),
  brass: mat('brass', [0.64, 0.43, 0.18], 0.42, 0.45),
  iron: mat('iron', [0.18, 0.18, 0.16], 0.77, 0.2),
  black: mat('black', [0.058, 0.046, 0.038]),
  glass: mat('glass', [0.12, 0.16, 0.17], 0.18, 0.14),
  canvas: mat('canvas', [0.74, 0.69, 0.53]),
  rope: mat('rope', [0.39, 0.3, 0.18]),
  plaster: mat('plaster', [0.66, 0.59, 0.47]),
  stone: mat('stone', [0.5, 0.47, 0.42]),
  brick: mat('brick', [0.31, 0.16, 0.1]),
  tiles: mat('tiles', [0.29, 0.13, 0.072]),
  green: mat('paint', [0.105, 0.2, 0.13]),
  cream: mat('paint', [0.68, 0.61, 0.44]),
  red: mat('paint', [0.44, 0.1, 0.055]),
  white: mat('paint', [0.7, 0.68, 0.58]),
  rubber: mat('rubber', [0.045, 0.045, 0.039]),
  zinc: mat('zinc', [0.43, 0.43, 0.39]),
  bulb: mat('skyglass', [1, 0.75, 0.38], 0.3),
};
const B = (x, y, z, w, d, h) => 'box' + P(w, d, h) + ' | move' + P(x, y, z);
const E = (x, y, z, a, b, c) => 'sphere(1,segs=40) | scale' + P(a, b, c) + ' | move' + P(x, y, z);
const CY = (x, y, z, r, h, axis = 'z') =>
  'cyl(' + f(r) + ',' + f(h) + ',axis=' + axis + ',segs=32) | move' + P(x, y, z);
const T = (ps, r) => 'tube([' + ps.map((v) => P(...v)).join(',') + '], r=' + f(r) + ')';
const R = (x, y, z, a, b, axis = 'z') =>
  'torus(' +
  f(a) +
  ',' +
  f(b) +
  ',segs=48)' +
  (axis === 'x' ? ' | rot(0,90,0)' : axis === 'y' ? ' | rot(90,0,0)' : '') +
  ' | move' +
  P(x, y, z);
const seq = (a, b, n) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));
const ellipse = (a, b, n = 48) =>
  Array.from({ length: n }, (_, i) => [
    a * Math.cos((i * 2 * Math.PI) / n),
    b * Math.sin((i * 2 * Math.PI) / n),
  ]);
const square = (x, y, w, d) => [
  [x - w / 2, y - d / 2],
  [x + w / 2, y - d / 2],
  [x + w / 2, y + d / 2],
  [x - w / 2, y + d / 2],
];
const loft = (st) =>
  'loft([' +
  st.map(([z, ps]) => '(' + f(z) + ',[' + ps.map((v) => P(...v)).join(',') + '])').join(',') +
  '],segs=64)';
const ex = (ps, a, b) =>
  'extrude2d([' + ps.map((v) => P(...v)).join(',') + '],' + f(a) + ',' + f(b) + ')';
class Model {
  constructor() {
    this.lines = [];
    this.n = 0;
  }
  add(n, g, m) {
    this.lines.push(n + '_' + ++this.n + ' = ' + g + ' | ' + m);
  }
  b(n, m, ...v) {
    this.add(n, B(...v), m);
  }
  e(n, m, ...v) {
    this.add(n, E(...v), m);
  }
  c(n, m, ...v) {
    this.add(n, CY(...v), m);
  }
  t(n, m, ps, r) {
    this.add(n, T(ps, r), m);
  }
  r(n, m, ...v) {
    this.add(n, R(...v), m);
  }
  // True recessed windows and door openings on all walls.
  wall(axis, offset, len, h, ops, m = C.brick) {
    const sign = Math.sign(offset);
    const pt = (u, z, d) => (axis === 'y' ? [u, offset + sign * d, z] : [offset + sign * d, u, z]);
    const b = (u, z, d, w, hh, th) =>
      B(...pt(u, z, d), ...(axis === 'y' ? [w, th, hh] : [th, w, hh]));
    let g = b(0, h / 2, -0.24, len, h, 0.48);
    for (const o of ops) g += ' | cut(' + b(o.u, o.z, -0.24, o.w, o.h, 0.65) + ')';
    this.add('wall', g, m);
    for (const o of ops) {
      const { u, z, w, h: hh } = o;
      this.add('recess', b(u, z, -0.34, w - 0.05, hh - 0.05, 0.06), o.door ? C.darkwood : C.glass);
      for (let a of [-1, 1])
        this.add('jamb', b(u + a * (w / 2 + 0.055), z, 0.025, 0.13, hh, 0.18), C.cream);
      this.add('lintel', b(u, z + hh / 2 + 0.07, 0.06, w + 0.28, 0.15, 0.25), C.stone);
      this.add('sill', b(u, z - hh / 2 - 0.06, 0.07, w + 0.28, 0.14, 0.25), C.stone);
      if (o.door) {
        this.add('door_panel', b(u, z, -0.28, w * 0.68, hh * 0.75, 0.035), C.oak);
        this.add('handle', b(u + w * 0.28, z - 0.12, -0.24, 0.075, 0.09, 0.08), C.brass);
      } else {
        this.add('muntin', b(u, z, -0.25, 0.07, hh, 0.08), C.cream);
        for (let v of [-hh / 6, hh / 6])
          this.add('crossbar', b(u, z + v, -0.25, w - 0.06, 0.07, 0.08), C.cream);
        for (let a of [-1, 1]) {
          this.add('shutter', b(u + a * (w * 0.78), z, 0.045, w * 0.42, hh, 0.1), C.green);
          for (let v of [-hh * 0.3, hh * 0.3])
            this.add(
              'shutter_rail',
              b(u + a * w * 0.78, z + v, 0.11, w * 0.39, 0.08, 0.065),
              C.darkwood,
            );
        }
      }
    }
  }
}
// Sculptural display replica only: continuous solid outer hull, decorative seams.
function turtle() {
  const L = new Model();
  const st = [
    [0.0, 0.12, 0.15],
    [0.12, 0.35, 0.4],
    [0.3, 0.57, 0.61],
    [0.55, 0.7, 0.75],
    [0.85, 0.78, 0.85],
    [1.1, 0.8, 0.88],
    [1.37, 0.75, 0.83],
    [1.61, 0.64, 0.72],
    [1.84, 0.49, 0.55],
    [1.98, 0.31, 0.35],
  ];
  L.add('wooden_body', loft(st.map(([z, a, b]) => [z, ellipse(a, b, 72)])), C.oak);
  // Visible decorative oak stave seams follow the curvature; no joinery specification.
  for (let i = 0; i < 28; i++) {
    const a = (i * 2 * Math.PI) / 28;
    const ps = st
      .slice(1)
      .map(([z, x, y]) => [(x + 0.004) * Math.cos(a), (y + 0.004) * Math.sin(a), z]);
    L.t('stave_seam', C.darkwood, ps, 0.006);
  }
  // Broad central belt and curved ornamental straps.
  L.add(
    'equatorial_belt',
    loft([
      [1.03, ellipse(0.807, 0.887, 72)],
      [1.14, ellipse(0.807, 0.887, 72)],
    ]),
    C.iron,
  );
  for (let i = 0; i < 6; i++) {
    const a = (i * 2 * Math.PI) / 6 + 0.22;
    const ps = st
      .slice(1, -1)
      .map(([z, x, y]) => [(x + 0.015) * Math.cos(a), (y + 0.015) * Math.sin(a), z]);
    L.t('display_strap', C.iron, ps, 0.025);
    for (let [z, x, y] of st.slice(2, -1))
      L.e(
        'rivet',
        C.copper,
        (x + 0.04) * Math.cos(a),
        (y + 0.04) * Math.sin(a),
        z,
        0.016,
        0.016,
        0.016,
      );
  }
  L.add(
    'base_cap',
    loft([
      [0, ellipse(0.12, 0.15)],
      [0.08, ellipse(0.28, 0.32)],
      [0.17, ellipse(0.42, 0.45)],
    ]),
    C.iron,
  );
  L.c('crown_flange', C.copper, 0, 0, 1.98, 0.38, 0.1);
  L.add(
    'crown',
    loft([
      [2.01, ellipse(0.32, 0.32)],
      [2.18, ellipse(0.29, 0.29)],
      [2.28, ellipse(0.2, 0.2)],
    ]),
    C.copper,
  );
  L.c('cap', C.copper, 0, 0, 2.3, 0.2, 0.06);
  for (let a of seq(0, Math.PI * 2, 7).slice(0, -1)) {
    const x = 0.303 * Math.cos(a),
      y = 0.303 * Math.sin(a);
    const orient = f((a * 180) / Math.PI + 90);
    L.add(
      'port_bezel',
      'torus(.055,.012,segs=32) | rot(90,0,' + orient + ') | move' + P(x, y, 2.125),
      C.brass,
    );
    L.e('port_dark', C.glass, x, y, 2.125, 0.038, 0.038, 0.038);
  }
  // Nonfunctional paddle-like silhouette and rudder, no internal shafts or linkage.
  L.c('r_prop_center', C.brass, 0, -0.94, 1.13, 0.055, 0.13, 'y');
  for (let sign of [-1, 1])
    L.e('r_prop_paddle', C.darkwood, 0, -1.01, 1.13 + sign * 0.23, 0.075, 0.042, 0.24);
  L.add('r_rudder_display', 'box(.065,.38,.67) | bevel(sharp,.025) | move(0,1.02,.58)', C.darkwood);
  for (let z of [0.39, 0.77]) {
    L.b('r_rudder_band', C.iron, 0, 1.02, z, 0.08, 0.39, 0.045);
    L.b('display_brace', C.iron, 0, 0.81, z, 0.085, 0.29, 0.07);
  }
  L.e('top_knob', C.copper, 0, 0, 2.37, 0.07, 0.07, 0.07);
  return L;
}
// Period two-deck sailing vessel: generic unarmed exterior inspired by museum models.
// No artillery, fittings for weapons, exact ship plans or internal structure.
function sailing() {
  const L = new Model();
  const len = 47,
    w = 12.7;
  function hull(z, k) {
    const a = seq(0, 1, 38).map((t) => {
      const bow = Math.min(1, t / 0.27);
      const aft = t > 0.72 ? 1 - 0.18 * ((t - 0.72) / 0.28) ** 1.8 : 1;
      return [
        Math.max(0.06, (w / 2) * k * Math.sin((Math.PI / 2) * bow) ** 0.72 * aft),
        -len / 2 + len * t,
      ];
    });
    return a.concat(
      a
        .slice()
        .reverse()
        .map(([x, y]) => [-x, y]),
    );
  }
  L.add(
    'lower_hull',
    loft([
      [0, hull(0, 0.16)],
      [1.0, hull(1, 0.48)],
      [3.1, hull(3, 0.83)],
      [5.1, hull(5, 0.98)],
    ]),
    C.darkwood,
  );
  L.add(
    'upper_hull',
    loft([
      [5.1, hull(5, 0.98)],
      [7.0, hull(7, 1)],
      [9.2, hull(9, 0.89)],
    ]),
    C.oak,
  );
  L.add(
    'deck',
    loft([
      [9.15, hull(9, 0.89)],
      [9.3, hull(9, 0.89)],
    ]),
    C.lightwood,
  );
  // Raised fore and aft decks; visible hull planking and dark curved wales.
  for (let sign of [-1, 1]) {
    for (let [z, k] of [
      [5.3, 0.99],
      [6.5, 1.0],
      [7.65, 0.96],
      [8.75, 0.91],
    ]) {
      const ps = hull(z, k)
        .slice(0, 38)
        .map(([x, y]) => [sign * (x + 0.04), y, z]);
      L.t('wale', C.black, ps, 0.09);
    }
    for (let z of seq(5.65, 8.5, 7)) {
      let k = 1 - (0.1 * Math.max(0, z - 7)) / 2.2;
      L.t(
        'plank_course',
        C.darkwood,
        hull(z, k)
          .slice(1, 38)
          .map(([x, y]) => [sign * (x + 0.025), y, z]),
        0.033,
      );
    }
    for (let t of seq(0.15, 0.98, 29)) {
      const y = -len / 2 + len * t,
        x =
          sign *
          ((w / 2) *
            0.89 *
            Math.sin((Math.PI / 2) * Math.min(1, t / 0.27)) ** 0.72 *
            (t > 0.72 ? 1 - 0.18 * ((t - 0.72) / 0.28) ** 1.8 : 1));
      L.b('rail_post', C.darkwood, x, y, 9.66, 0.16, 0.16, 0.75);
    }
    const rail = hull(9, 0.89)
      .slice(0, 38)
      .map(([x, y]) => [sign * x, y, 10.06]);
    L.t('rail', C.oak, rail, 0.09);
  }
  L.b('foredeck', C.lightwood, 0, -15, 9.68, 6.5, 9.2, 0.45);
  L.b('quarterdeck', C.lightwood, 0, 15.8, 9.86, 9.9, 13.5, 0.6);
  L.b('stern_house', C.oak, 0, 20.6, 10.5, 9.7, 4.7, 2.3);
  for (let z of [8.3, 10.3]) {
    for (let x of seq(-4.0, 4.0, 7)) {
      L.b('stern_window_frame', C.brass, x, 23.62, z, 1.06, 0.2, 1.3);
      L.b('stern_window', C.glass, x, 23.74, z, 0.83, 0.055, 1.05);
      L.b('stern_muntin', C.brass, x, 23.79, z, 0.07, 0.06, 1.05);
      L.b('stern_crossbar', C.brass, x, 23.79, z, 0.83, 0.06, 0.07);
    }
    L.b('gallery_cornice', C.brass, 0, 23.66, z + 0.78, 10.1, 0.42, 0.18);
  }
  for (let sign of [-1, 1]) {
    L.t(
      'stern_scroll',
      C.brass,
      [
        [sign * 4.7, 23.72, 7.8],
        [sign * 5.15, 23.75, 9.0],
        [sign * 5.2, 23.72, 10.8],
        [sign * 4.4, 23.72, 11.7],
      ],
      0.12,
    );
    for (let y of [17.9, 20.2, 22.1]) {
      L.b('gallery_side_window', C.glass, sign * 4.91, y, 10.4, 0.065, 1.05, 1.05);
      L.b('gallery_side_trim', C.brass, sign * 4.97, y, 11.02, 0.15, 1.2, 0.14);
    }
  }
  // Ship lanterns, deck hatches, companionway, small boat and rigging.
  for (let x of [-3.8, 0, 3.8]) {
    L.c('lantern_post', C.brass, x, 22.9, 12.0, 0.07, 1.0);
    L.b('lantern_frame', C.brass, x, 22.9, 12.65, 0.48, 0.48, 0.62);
    L.b('lantern_glass', C.glass, x, 22.65, 12.65, 0.34, 0.035, 0.42);
    L.e('r_lamps_bulb', C.bulb, x, 22.61, 12.65, 0.09, 0.06, 0.09);
    L.e('lantern_cap', C.brass, x, 22.9, 13.01, 0.31, 0.31, 0.18);
  }
  for (let y of [-8, 1, 7]) {
    L.b('hatch_frame', C.darkwood, 0, y, 9.48, 2.7, 2.8, 0.32);
    for (let x of seq(-1.16, 1.16, 8)) L.b('hatch_grate', C.lightwood, x, y, 9.68, 0.12, 2.6, 0.11);
    for (let v of seq(-1.2, 1.2, 8))
      L.b('hatch_crossbar', C.lightwood, 0, y + v, 9.7, 2.5, 0.12, 0.1);
  }
  L.e('longboat', C.lightwood, 0, 5.5, 10.2, 1.0, 3.6, 0.55);
  L.b('longboat_seat', C.darkwood, 0, 5.5, 10.66, 1.45, 0.35, 0.12);
  for (let sign of [-1, 1])
    for (let z of seq(9.4, 11.1, 7))
      L.b(
        'companionway_tread',
        C.lightwood,
        sign * 2.5,
        10.0 + (z - 9.4) * 1.2,
        z,
        0.9,
        0.35,
        0.12,
      );
  for (let [y, height, span] of [
    [-12, 30, 8.6],
    [0, 35, 10.2],
    [15, 27, 7.5],
  ]) {
    L.t(
      'mast',
      C.oak,
      [
        [0, y, 9.3],
        [0, y, height + 9],
      ],
      0.22,
    );
    for (let z of [height * 0.44 + 9, height * 0.72 + 9]) {
      L.t(
        'yard',
        C.darkwood,
        [
          [-span, z === 0 ? 0 : y, z],
          [span, y, z],
        ],
        0.12,
      );
      // Curved canvas surface, sculptural closed thin loft; furled edges visible.
      const hh = height * 0.23;
      const stations = seq(0, 1, 9).map((t) => [
        z - hh * t,
        square(0, y - 0.6 * Math.sin(Math.PI * t), span * 2 * (1 - 0.14 * t), 0.12),
      ]);
      L.add('sail', loft(stations.slice().reverse()), C.canvas);
      for (let sign of [-1, 1])
        L.t(
          'sail_edge',
          C.rope,
          seq(0, 1, 12).map((t) => [
            sign * span * (1 - 0.14 * t),
            y - 0.6 * Math.sin(Math.PI * t),
            z - hh * t,
          ]),
          0.045,
        );
    }
    L.c('mast_top', C.darkwood, 0, y, height * 0.48 + 9, 0.85, 0.18);
    for (let sign of [-1, 1]) {
      for (let j = 0; j < 6; j++)
        L.t(
          'shroud',
          C.rope,
          [
            [sign * 5.15, y - 2.4 + j * 0.88, 9.5],
            [0, y, height * 0.65 + 9],
          ],
          0.035,
        );
      for (let j = 1; j < 8; j++) {
        let t = j / 9;
        L.t(
          'ratline',
          C.rope,
          [
            [sign * 5.15 * (1 - t), y - 2.4 * (1 - t), 9.5 + (height * 0.65 - 0.5) * t],
            [sign * 5.15 * (1 - t), y + 2 * (1 - t), 9.5 + (height * 0.65 - 0.5) * t],
          ],
          0.027,
        );
      }
    }
  }
  L.t(
    'bowsprit',
    C.oak,
    [
      [0, -20, 9.8],
      [0, -33, 15.0],
    ],
    0.2,
  );
  L.t(
    'stay',
    C.rope,
    [
      [0, -32, 14.8],
      [0, -12, 39],
    ],
    0.055,
  );
  L.t(
    'stay',
    C.rope,
    [
      [0, -12, 39],
      [0, 0, 44],
      [0, 15, 36],
    ],
    0.055,
  );
  L.add('rudder_display', 'box(.32,2.7,5.3) | bevel(sharp,.15) | move(0,23.5,3.0)', C.darkwood);
  return L;
}

// Generic colonial waterfront townhouse; not a reconstruction of a specific address.
function house() {
  const L = new Model();
  const w = 7.6,
    d = 10.2,
    h = 6.5;
  L.b('foundation', C.stone, 0, 0, 0.18, w + 0.22, d + 0.22, 0.36);
  L.wall('y', -d / 2, w, h, [
    { u: 0, z: 1.47, w: 1.3, h: 2.45, door: true },
    { u: -2.35, z: 1.91, w: 1.25, h: 1.65 },
    { u: 2.35, z: 1.91, w: 1.25, h: 1.65 },
    ...[-2.35, 0, 2.35].map((u) => ({ u, z: 4.78, w: 1.2, h: 1.66 })),
  ]);
  L.wall('y', d / 2, w, h, [
    { u: -2, z: 1.48, w: 1.1, h: 2.3, door: true },
    { u: 1.8, z: 1.88, w: 1.3, h: 1.6 },
    { u: -1.8, z: 4.75, w: 1.3, h: 1.6 },
    { u: 1.8, z: 4.75, w: 1.3, h: 1.6 },
  ]);
  for (let s of [-1, 1]) {
    L.wall(
      'x',
      (s * w) / 2,
      d,
      h,
      [-3.2, 0, 3.2].flatMap((u) => [
        { u, z: 1.9, w: 1.15, h: 1.55 },
        { u, z: 4.75, w: 1.15, h: 1.55 },
      ]),
    );
    L.b('side_cornice', C.stone, s * (w / 2 + 0.04), 0, h - 0.1, 0.22, d + 0.15, 0.22);
    L.t(
      'gutter',
      C.zinc,
      [
        [s * (w / 2 + 0.15), -d / 2, h],
        [s * (w / 2 + 0.15), d / 2, h],
      ],
      0.065,
    );
    L.t(
      'downpipe',
      C.zinc,
      [
        [s * (w / 2 + 0.15), d / 2 - 0.2, h],
        [s * (w / 2 + 0.15), d / 2 - 0.2, 0.45],
      ],
      0.05,
    );
  }
  // Steep roof and stepped brick end gable, typical Dutch-influenced townscape.
  const rise = 3.35;
  L.add(
    'roof',
    loft([
      [h, square(0, 0, w + 0.35, d + 0.4)],
      [h + rise, square(0, 0, 0.1, d + 0.4)],
    ]),
    C.tiles,
  );
  for (let s of [-1, 1]) {
    for (let i = 0; i < 11; i++) {
      let t = i / 11,
        x = ((s * (w + 0.35)) / 2) * (1 - t),
        z = h + rise * t + 0.04;
      L.t(
        'tile_course',
        C.tiles,
        [
          [x, -d / 2 - 0.2, z],
          [x, d / 2 + 0.2, z],
        ],
        0.036,
      );
    }
    L.t(
      'gable_edge',
      C.stone,
      [
        [(s * w) / 2, -d / 2 - 0.14, h],
        [0, -d / 2 - 0.14, h + rise],
      ],
      0.1,
    );
  }
  L.t(
    'ridge',
    C.tiles,
    [
      [0, -d / 2 - 0.22, h + rise + 0.06],
      [0, d / 2 + 0.22, h + rise + 0.06],
    ],
    0.09,
  );
  for (let [ww, z, hh] of [
    [7.55, 6.73, 0.54],
    [6.05, 7.28, 0.55],
    [4.55, 7.83, 0.55],
    [3.05, 8.38, 0.55],
    [1.55, 8.93, 0.55],
    [0.72, 9.47, 0.54],
  ]) {
    L.b('stepped_gable', C.brick, 0, -d / 2 - 0.05, z, ww, 0.42, hh);
    L.b('gable_coping', C.stone, 0, -d / 2 - 0.05, z + hh / 2, ww + 0.15, 0.51, 0.1);
  }
  // Rear gable differs: simple triangle and chimney against back roof.
  L.add(
    'rear_gable',
    ex(
      [
        [-w / 2, h],
        [w / 2, h],
        [0, h + rise],
      ],
      -0.16,
      0.16,
    ) +
      ' | rot(90,0,0) | move' +
      P(0, d / 2, 0),
    C.brick,
  );
  L.b('chimney', C.brick, 0, 3.7, 9.8, 0.95, 1.15, 2.45);
  L.b('chimney_cap', C.stone, 0, 3.7, 11.07, 1.13, 1.3, 0.17);
  for (let s of [-1, 1]) {
    L.b('attic_shutter', C.green, s * 0.76, -d / 2 - 0.31, 7.5, 0.67, 0.1, 0.89);
    L.b('iron_anchor', C.iron, s * 2.9, -d / 2 - 0.26, 6.15, 0.14, 0.07, 0.42);
    L.b('anchor_cross', C.iron, s * 2.9, -d / 2 - 0.3, 6.15, 0.35, 0.065, 0.12);
  }
  for (let z of [3.45, 6.24]) L.b('front_band', C.stone, 0, -d / 2 - 0.12, z, w + 0.18, 0.23, 0.15);
  for (let i = 0; i < 3; i++)
    L.b('step', C.stone, 0, -d / 2 - 0.5 + i * 0.15, 0.065 + i * 0.105, 1.75, 0.4, 0.13);
  L.b('rear_canopy', C.tiles, -2, d / 2 + 0.56, 2.8, 2.1, 1.38, 0.16);
  for (let x of [-2.86, -1.14])
    L.t(
      'canopy_brace',
      C.oak,
      [
        [x, d / 2, 2.08],
        [x, d / 2 + 1.12, 2.77],
      ],
      0.065,
    );
  return L;
}
// Thick plank workbench with open braced trestle, ordinary hand-tool props.
function bench() {
  const L = new Model();
  for (let x of [-0.82, 0.82])
    for (let y of [-0.28, 0.28]) {
      L.b('leg', C.oak, x, y, 0.415, 0.16, 0.16, 0.83);
      L.b('foot', C.darkwood, x, y, 0.055, 0.21, 0.21, 0.11);
    }
  for (let y of [-0.28, 0.28]) {
    L.b('long_stretcher', C.darkwood, 0, y, 0.28, 1.65, 0.13, 0.15);
    L.b('apron', C.oak, 0, y, 0.74, 1.89, 0.13, 0.16);
  }
  for (let x of [-0.82, 0.82]) L.b('end_stretcher', C.oak, x, 0, 0.29, 0.15, 0.6, 0.15);
  for (let i = 0; i < 4; i++)
    L.b('top_plank', C.lightwood, 0, -0.3 + i * 0.2, 0.87, 2.08, 0.198, 0.12);
  L.b('tool_tray', C.darkwood, 0, 0.26, 0.98, 1.75, 0.16, 0.08);
  for (let y of [-0.15, 0.0, 0.15]) L.b('loose_board', C.oak, 0.35, y, 0.965, 0.63, 0.12, 0.045);
  // Distinct ordinary woodworking vise silhouette; no device assembly.
  L.b('vise_mount', C.oak, -0.62, -0.34, 0.75, 0.35, 0.2, 0.3);
  L.b('vise_jaw', C.darkwood, -0.62, -0.48, 0.75, 0.35, 0.13, 0.4);
  L.c('vise_knob', C.iron, -0.62, -0.57, 0.76, 0.06, 0.13, 'y');
  L.t(
    'vise_handle',
    C.oak,
    [
      [-0.75, -0.64, 0.76],
      [-0.49, -0.64, 0.76],
    ],
    0.024,
  );
  for (let x of [-0.75, -0.49]) L.e('handle_end', C.oak, x, -0.64, 0.76, 0.038, 0.038, 0.038);
  L.b('shelf', C.lightwood, 0, 0, 0.33, 1.65, 0.45, 0.07);
  return L;
}
// Wardrobe analogy — open back interior, animated separate leaves with inset panels.
function wardrobe() {
  const L = new Model();
  const w = 1.56,
    d = 0.81,
    h = 2.03;
  L.b('plinth', C.darkwood, 0, 0, 0.075, w + 0.1, d + 0.1, 0.15);
  L.b('floor', C.oak, 0, 0, 0.18, w, 0.78, 0.07);
  for (let s of [-1, 1]) {
    L.b('side', C.oak, s * 0.75, 0, 1.08, 0.065, 0.81, 1.87);
    L.b('side_panel', C.darkwood, s * 0.788, 0, 1.09, 0.032, 0.61, 1.52);
    L.b('side_molding', C.oak, s * 0.805, 0, 1.09, 0.032, 0.53, 1.44);
  }
  L.b('back', C.lightwood, 0, 0.385, 1.08, 1.49, 0.065, 1.87);
  for (let x of seq(-0.66, 0.66, 9))
    L.b('rear_board_joint', C.darkwood, x, 0.424, 1.08, 0.013, 0.02, 1.85);
  L.b('top', C.oak, 0, 0, 2.01, w + 0.06, d + 0.05, 0.12);
  L.b('cornice', C.darkwood, 0, 0, 2.105, w + 0.14, d + 0.12, 0.09);
  L.b('cornice_cap', C.oak, 0, 0, 2.17, w + 0.22, d + 0.19, 0.07);
  for (let x of [-0.37, 0.37]) {
    const side = x < 0 ? -1 : 1,
      id = x < 0 ? 'daun0' : 'daun1';
    const n = 'r_' + id + '_';
    L.b(n + 'leaf', C.oak, x, -0.447, 1.08, 0.725, 0.07, 1.78);
    for (let z of [0.69, 1.5]) {
      L.b(n + 'panel', C.darkwood, x, -0.49, z, 0.53, 0.025, 0.62);
      L.b(n + 'panel_inset', C.oak, x, -0.507, z, 0.45, 0.026, 0.53);
    }
    for (let z of [0.4, 1.72]) L.c(n + 'hinge', C.brass, x + side * 0.35, -0.49, z, 0.026, 0.12);
    L.e(n + 'handle', C.brass, x - side * 0.26, -0.518, 1.1, 0.032, 0.03, 0.032);
  }
  L.t(
    'hanging_rail',
    C.oak,
    [
      [-0.67, 0, 1.8],
      [0.67, 0, 1.8],
    ],
    0.027,
  );
  return L;
}
// Modern stationary exercise bicycle for the narrator's explicit analogy.
function bike() {
  const L = new Model();
  const center = [0, 0.12, 0.51],
    seat = [0, 0.38, 1.04],
    head = [0, -0.39, 1.05];
  for (let y of [-0.48, 0.48]) {
    L.t(
      'base',
      C.iron,
      [
        [-0.3, y, 0.045],
        [0.3, y, 0.045],
      ],
      0.045,
    );
    for (let x of [-0.28, 0.28]) L.b('foot', C.rubber, x, y, 0.025, 0.09, 0.12, 0.05);
  }
  L.t(
    'base_beam',
    C.iron,
    [
      [0, -0.48, 0.08],
      [0, 0.48, 0.08],
    ],
    0.055,
  );
  for (let [a, b] of [
    [[0, -0.4, 0.1], head],
    [[0, 0.4, 0.1], seat],
    [center, head],
    [center, seat],
  ])
    L.t('frame', C.red, [a, b], 0.036);
  L.c('r_roda_flywheel', C.iron, 0, -0.24, 0.38, 0.3, 0.1, 'x');
  for (let s of [-1, 1]) {
    L.r('r_roda_rim', C.zinc, s * 0.06, -0.24, 0.38, 0.245, 0.018, 'x');
    L.c('r_roda_hub', C.black, s * 0.065, -0.24, 0.38, 0.08, 0.04, 'x');
    L.t(
      'r_pedal_arm',
      C.iron,
      [
        [s * 0.085, 0.12, 0.51],
        [s * 0.1, 0.12 + s * 0.17, 0.51],
      ],
      0.019,
    );
    L.b('r_pedal_platform', C.rubber, s * 0.17, 0.12 + s * 0.17, 0.51, 0.15, 0.085, 0.035);
  }
  L.e('belt_cover', C.black, 0.075, -0.03, 0.45, 0.06, 0.24, 0.17);
  L.t('seat_post', C.zinc, [seat, [0, 0.38, 1.14]], 0.022);
  L.e('saddle', C.rubber, 0, 0.38, 1.16, 0.15, 0.19, 0.05);
  L.t('handle_stem', C.zinc, [head, [0, -0.42, 1.26]], 0.025);
  L.t(
    'handlebar',
    C.iron,
    [
      [-0.22, -0.3, 1.25],
      [-0.17, -0.42, 1.28],
      [0, -0.48, 1.28],
      [0.17, -0.42, 1.28],
      [0.22, -0.3, 1.25],
    ],
    0.025,
  );
  for (let s of [-1, 1])
    L.t(
      'grip',
      C.rubber,
      [
        [s * 0.18, -0.39, 1.27],
        [s * 0.23, -0.29, 1.25],
      ],
      0.034,
    );
  L.b('console', C.black, 0, -0.46, 1.35, 0.2, 0.11, 0.08);
  L.b('display', C.glass, 0, -0.46, 1.398, 0.15, 0.07, 0.012);
  return L;
}
const MODELS = {
  'kapal-selam-turtle': turtle,
  'kapal-layar-inggris-abad18': sailing,
  'fasad-kolonial-new-york': house,
  'perabot-meja-kerja-kayu': bench,
  'perabot-lemari-kayu': wardrobe,
  'barang-sepeda-statis': bike,
};
fs.mkdirSync(OUT, { recursive: true });
const keys = process.argv.slice(2);
for (const k of keys.length ? keys : Object.keys(MODELS)) {
  if (!MODELS[k]) throw Error('kunci tidak dikenal: ' + k);
  const L = MODELS[k]();
  fs.writeFileSync(
    OUT + '/' + k + '.forma',
    '# dibuat oleh tools/forma/kit-turtle1776.mjs; edit generatornya, bukan file ini\n' +
      '# P11 / 028; model visual nonfungsional; ukuran dan sisi tersembunyi perkiraan.\n' +
      L.lines.join('\n') +
      '\n',
  );
  console.log(k, L.lines.length + ' nodes');
}
