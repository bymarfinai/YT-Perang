// P9 / 025 Cod Wars — V2, review Claude. Visible: brown mottling / pale lateral line / three dorsal fins; stepped ship bridges, aft working deck, four aircraft nacelles, submarine sail, dock architecture and radome silhouette. Hidden surfaces, fittings, dimensions and colors inferred. See qa/eps025/ASET-025.md. Exterior visual approximations, not engineering models.
// Forma axes: x transverse, y fore-aft (bow -y), z up. All dimensions metres.
import fs from 'node:fs';
import { f, M, hex, pts2, P } from './kit-kendaraan.mjs';
const OUT = 'assets/forma/src';
const mat = (n, h, r = 0.8, m = 0) =>
  M(
    n,
    hex(h).map((v) => v ** 1.18),
    r,
    m,
  );
const C = {
  steel: mat('iron', '#626b6d', 0.75, 0.25),
  white: mat('paint', '#d5d5ce'),
  grey: mat('paint', '#929b9d'),
  dark: mat('black', '#25282a'),
  red: mat('paint', '#873e36'),
  wood: mat('planks', '#857052'),
  glass: mat('glass', '#263e48', 0.18, 0.1),
  trim: mat('trim', '#c4c1b5'),
  rub: mat('rubber', '#242729'),
  rope: mat('canvas', '#a39270'),
  orange: mat('paint', '#c96c35'),
  green: mat('paint', '#50664d'),
  brass: mat('brass', '#9f854d'),
  concrete: mat('concrete', '#898780'),
  zinc: mat('zinc', '#797e80'),
  light: mat('skyglass', '#e7e1bd', 0.35),
};
const B = (x, y, z, w, d, h) => 'box(' + [w, d, h].map(f).join(',') + ') | move' + P(x, y, z);
const E = (x, y, z, a, b, c) =>
  'sphere(1,segs=24) | scale(' + [a, b, c].map(f).join(',') + ') | move' + P(x, y, z);
const CY = (x, y, z, r, h, axis = 'z') =>
  'cyl(' + f(r) + ',' + f(h) + ',segs=20,axis=' + axis + ') | move' + P(x, y, z);
const T = (a, b, r) => 'tube([' + P(...a) + ',' + P(...b) + '], r=' + f(r) + ')';
const path = (ps, r) => 'tube([' + ps.map((a) => P(...a)).join(',') + '], r=' + f(r) + ')';
const ex = (ps, a, b) => 'extrude2d(' + pts2(ps) + ', z0=' + f(a) + ', z1=' + f(b) + ')';
const fin = (ps, t = 0.04) => ex(ps, -t / 2, t / 2) + ' | rot(90,0,90)';
const seq = (a, b, n) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));
const ellipse = (a, b, z = 0, n = 32) =>
  Array.from({ length: n }, (_, i) => [
    a * Math.cos((i * 2 * Math.PI) / n),
    z + b * Math.sin((i * 2 * Math.PI) / n),
  ]);
const loft = (st) =>
  'loft([' + st.map(([z, ps]) => '(' + f(z) + ',' + pts2(ps) + ')').join(',') + '], segs=48)';
const ring = (x, y, z, R, r, axis = 'z') =>
  'torus(' +
  f(R) +
  ',' +
  f(r) +
  ',segs=40)' +
  (axis === 'x' ? ' | rot(0,90,0)' : axis === 'y' ? ' | rot(90,0,0)' : '') +
  ' | move' +
  P(x, y, z);
class Model {
  constructor() {
    this.L = [];
    this.i = 0;
  }
  add(n, s, m) {
    this.L.push(n + '_' + this.i++ + ' = ' + s + ' | ' + m);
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
  t(n, m, a, b, r) {
    this.add(n, T(a, b, r), m);
  }
  rail(a, b, h = 1) {
    let n = Math.max(2, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2) + 1);
    for (let i = 0; i < n; i++) {
      let p = a.map((v, j) => v + ((b[j] - v) * i) / (n - 1));
      this.t('stanchion', C.steel, p, [p[0], p[1], p[2] + h], 0.035);
    }
    for (let v of [0.5, 1])
      this.t('rail', C.steel, [a[0], a[1], a[2] + h * v], [b[0], b[1], b[2] + h * v], 0.035);
  }
  // Solid shell with real recesses, not glass applied onto solid exterior.
  wall(n, x, y, z, w, h, axis, ops, m = C.white, th = 0.34) {
    const pos = (u, v, dep = 0) =>
      axis === 'y' ? [x + u, y + dep, z + v] : [x + dep, y + u, z + v];
    const box = (u, v, dep, ww, hh, tt) =>
      B(...pos(u, v, dep), ...(axis === 'y' ? [ww, tt, hh] : [tt, ww, hh]));
    let s = box(0, 0, 0, w, h, th);
    for (const o of ops) s += ' | cut(' + box(o.u, o.v, 0, o.w, o.h, th + 0.12) + ')';
    this.add(n, s, m);
    for (const o of ops) {
      const { u, v, w: ww, h: hh, door = false } = o;
      let sign = o.sign || 1;
      const fm = o.frame || C.trim;
      this.add(
        'recess',
        box(u, v, -sign * 0.1, ww - 0.025, hh - 0.025, 0.05),
        door ? C.wood : C.glass,
      );
      for (const a of [-1, 1]) {
        this.add('jamb', box(u + a * (ww / 2 - 0.035), v, sign * 0.12, 0.07, hh, 0.16), fm);
        this.add('lintel', box(u, v + a * (hh / 2 - 0.035), sign * 0.12, ww, 0.07, 0.16), fm);
      }
      if (!door) {
        this.add('muntin', box(u, v, sign * 0.12, 0.045, hh, 0.09), fm);
        this.add('sill', box(u, v - hh / 2 - 0.04, sign * 0.16, ww + 0.15, 0.08, 0.25), fm);
      } else this.add('handle', box(u + ww * 0.3, v, sign * 0.09, 0.08, 0.1, 0.12), C.brass);
    }
  }
  cabin(y, z, w, d, h, m = C.white, n = 5) {
    const win = (count, span, sign) =>
      seq(-span / 2, span / 2, count).map((u) => ({
        u,
        v: h * 0.18,
        w: Math.min(0.95, (span / (count - 1)) * 0.72),
        h: h * 0.38,
        sign,
      }));
    for (let s of [-1, 1]) {
      this.wall('bulkhead', 0, y + (s * d) / 2, z + h / 2, w, h, 'y', win(n, w * 0.77, s), m, 0.26);
      this.wall(
        'bulkhead',
        (s * w) / 2,
        y,
        z + h / 2,
        d,
        h,
        'x',
        win(Math.max(2, Math.round(d / 2)), d * 0.7, s),
        m,
        0.26,
      );
    }
    this.b('deckhouse_roof', m, 0, y, z + h + 0.08, w + 0.4, d + 0.4, 0.16);
  }
}
// waterline loft: closed polygon at each z; bow and stern differ. No internal working systems.
function hull(o, L) {
  const { len, w, draft, deck, colour, stern = 0.55 } = o;
  const shape = (z, k) => {
    let ps = seq(0, 1, 33).map((t) => {
      let bow = Math.min(1, t / 0.28),
        aft = t > 0.78 ? 1 - (1 - stern) * ((t - 0.78) / 0.22) ** 1.7 : 1;
      let y = -len / 2 + len * t + (1 - k) * len * 0.04 * (1 - 2 * t);
      return [Math.max(0.018, (w / 2) * k * Math.sin((Math.PI / 2) * bow) ** 0.75 * aft), y];
    });
    return ps.concat(
      ps
        .slice()
        .reverse()
        .map(([x, y]) => [-x, y]),
    );
  };
  const st = (a, b, ka, kb) =>
    loft(seq(a, b, 5).map((z, i) => [z, shape(z, ka + ((kb - ka) * i) / 4)]));
  L.add('underwater_hull', st(0, draft - 0.1, 0.22, 0.94), C.red);
  L.add('waterline', st(draft - 0.1, draft + 0.1, 0.94, 0.96), C.dark);
  L.add('topsides', st(draft + 0.1, deck - 0.12, 0.96, 1), colour);
  L.add('deck', st(deck - 0.12, deck, 1, 1), C.wood);
  const raise = len * 0.022;
  const fore = fin(
    [
      [-len * 0.501, deck - 0.03],
      [-len * 0.501, deck + raise],
      [-len * 0.32, deck + raise * 0.62],
      [-len * 0.18, deck + 0.03],
    ],
    w + 2,
  );
  L.add(
    'raised_forecastle',
    loft([
      [deck - 0.03, shape(deck, 1)],
      [deck + raise, shape(deck + raise, 1)],
    ]) +
      ' | intersect(' +
      fore +
      ')',
    colour,
  );
  return (t) =>
    (w / 2) *
    Math.sin((Math.PI / 2) * Math.min(1, t / 0.28)) ** 0.75 *
    (t > 0.78 ? 1 - (1 - stern) * ((t - 0.78) / 0.22) ** 1.7 : 1);
}
function ship(type) {
  const o = {
      guard: { len: 63, w: 10, deck: 6.1, draft: 4, colour: C.grey, stern: 0.45 },
      frigate: { len: 113, w: 13, deck: 7, draft: 4.7, colour: C.grey, stern: 0.65 },
      trawler: { len: 58.4, w: 10.2, deck: 5.6, draft: 4.5, colour: C.dark, stern: 0.3 },
    }[type],
    L = new Model(),
    { len, w, deck } = o,
    hb = hull(o, L);
  const g = type === 'guard',
    tr = type === 'trawler',
    fy = tr ? len * 0.19 : -len * 0.13,
    cw = w * 0.76,
    cd = len * (tr ? 0.22 : 0.2);
  L.cabin(fy, deck, cw, cd, 2.4, g || tr ? C.white : C.grey, 7);
  L.cabin(fy - 1, deck + 2.55, cw * 0.82, cd * 0.61, 2.35, g || tr ? C.white : C.grey, 7);
  // distinct stepped bow deck, taller rear funnel for trawler.
  L.b('foredeck', C.grey, 0, -len * 0.31, deck + len * 0.015, w * 0.38, len * 0.1, 0.4);
  if (!tr) L.cabin(fy + cd * 0.9, deck, w * 0.69, len * 0.19, 2.5, C.grey, 4);
  let funnelY = tr ? len * 0.32 : len * 0.13;
  L.b('funnel_support', tr ? C.white : C.grey, 0, funnelY, deck + 1.4, w * 0.36, w * 0.45, 2.8);
  L.add(
    'funnel',
    'box(' +
      [w * 0.24, w * 0.32, g ? 5 : 4.2].map(f).join(',') +
      ') | bevel(vertical,0.32) | move' +
      P(0, funnelY, deck + 4.8),
    tr ? C.orange : C.grey,
  );
  L.b('funnel_cap', C.dark, 0, funnelY, deck + (g ? 7.3 : 6.9), w * 0.26, w * 0.34, 0.32);
  let my = tr ? -len * 0.13 : fy,
    mz = tr ? deck : deck + 5.1,
    mh = tr ? 12 : g ? 9 : 12;
  L.t('mast', tr ? C.wood : C.steel, [0, my, mz], [0, my, mz + mh], tr ? 0.18 : 0.28);
  for (let s of [-1, 1])
    L.t('mast_brace', C.steel, [s * w * 0.3, my + 1.5, mz], [0, my, mz + mh * 0.77], 0.09);
  L.t('yardarm', C.steel, [-w * 0.38, my, mz + mh * 0.8], [w * 0.38, my, mz + mh * 0.8], 0.065);
  L.b('r_radar_panel', C.grey, 0, my, mz + mh + 0.15, w * 0.54, 0.22, 0.44);
  L.c('r_radar_pedestal', C.steel, 0, my, mz + mh - 0.2, 0.19, 0.5);
  L.e('r_lamps_mast', C.light, 0, my, mz + mh + 0.6, 0.12, 0.12, 0.14);
  for (let s of [-1, 1]) {
    L.e(
      'r_lamps_nav',
      s < 0 ? M('skyglass', [0.8, 0.06, 0.04], 0.35) : M('skyglass', [0.08, 0.6, 0.18], 0.35),
      s * cw * 0.53,
      fy,
      deck + 3,
      0.15,
      0.15,
      0.18,
    );
    for (let i = 0; i < 12; i++) {
      let t = 0.13 + i * 0.066,
        y = (t - 0.5) * len,
        t2 = t + 0.066;
      L.rail([s * hb(t) * 0.95, y, deck], [s * hb(t2) * 0.95, (t2 - 0.5) * len, deck], 0.95);
    }
    for (let i = 0; i < 6; i++) {
      let y = fy - cd * 0.4 + i * cd * 0.16;
      L.add('porthole', ring(s * cw * 0.505, y, deck + 1.05, 0.18, 0.035, 'x'), C.trim);
    }
    let by = tr ? fy + 3 : len * 0.14,
      bz = deck + 3.3;
    L.e('lifeboat', C.orange, s * w * 0.38, by, bz, 0.8, 2.9, 0.5);
    L.b('boat_cover', C.white, s * w * 0.38, by, bz + 0.23, 1.35, 4.5, 0.14);
    for (let k of [-1, 1]) {
      L.t(
        'davit',
        C.steel,
        [s * w * 0.32, by + k * 2, bz - 1.9],
        [s * w * 0.43, by + k * 2, bz + 0.9],
        0.085,
      );
    }
    for (let y of [-len * 0.36, len * 0.37]) {
      L.c('bollard', C.steel, s * w * 0.31, y, deck + 0.28, 0.22, 0.55);
      L.c('bollard_cap', C.steel, s * w * 0.31, y, deck + 0.57, 0.31, 0.1);
    }
    for (let j = 0; j < 2; j++)
      L.add(
        'life_ring',
        ring(s * cw * 0.53, fy + cd * (j * 0.5 - 0.2), deck + 2.5, 0.4, 0.095, 'x'),
        C.orange,
      );
  }
  L.add(
    'rudder',
    fin(
      [
        [len * 0.38, 0.65],
        [len * 0.48, 0.7],
        [len * 0.48, o.draft * 0.8],
        [len * 0.39, o.draft * 0.9],
      ],
      0.22,
    ),
    C.steel,
  );
  L.c('r_prop_hub', C.brass, 0, len * 0.405, o.draft * 0.45, 0.3, 0.65, 'y');
  for (let i = 0; i < 3; i++) {
    let a = (i * 2 * Math.PI) / 3;
    L.t(
      'r_prop_blade',
      C.brass,
      [0, len * 0.405, o.draft * 0.45],
      [Math.cos(a) * 0.8, len * 0.405, o.draft * 0.45 + Math.sin(a) * 0.8],
      0.12,
    );
  }
  for (let y of [-len * 0.28, len * 0.34])
    L.b('hatch', C.steel, 0, y, deck + 0.22, w * 0.35, 2.1, 0.44);
  if (tr) {
    for (let s of [-1, 1]) {
      L.t('rigging', C.rope, [0, my, mz + mh], [s * w * 0.34, -len * 0.34, deck + 1], 0.035);
      L.t('boom', C.orange, [0, my, mz + 4], [s * w * 0.45, my + 7, deck + 6], 0.13);
    }
    for (let j = 0; j < 3; j++)
      L.c('drum', C.steel, 0, -len * 0.13 + j * 1.5, deck + 0.65, 0.6, w * 0.36, 'x');
  } else {
    L.b('foredeck_equipment', C.grey, 0, -len * 0.34, deck + 1.1, w * 0.3, w * 0.29, 1.3);
    L.c('radome_base', C.grey, 0, len * 0.25, deck + 1.8, 0.38, 3.6);
    L.e('radome', C.white, 0, len * 0.25, deck + 3.7, 0.85, 0.85, 0.85);
    L.b('aft_hatch', C.grey, 0, len * 0.34, deck + 0.25, w * 0.38, 3, 0.5);
  }
  if (g) {
    L.add('tower', 'box(1.8,2.4,6.2) | bevel(vertical,0.3) | move' + P(0, my, deck + 8), C.white);
    L.cabin(my, deck + 10.8, 2.4, 2.1, 1.4, C.white, 3);
    for (let y of [len * 0.27, len * 0.34])
      L.b('aft_workhouse', C.grey, 0, y, deck + 0.7, w * 0.45, 2.5, 1.4);
  }
  if (!g && !tr) {
    L.add('main_mast', 'box(2.0,2.8,8) | bevel(vertical,0.32) | move' + P(0, my, deck + 9), C.grey);
    L.b('aft_platform', C.grey, 0, len * 0.27, deck + 2, w * 0.63, 7, 4);
    L.t('aft_mast', C.steel, [0, len * 0.27, deck + 4], [0, len * 0.27, deck + 11.5], 0.24);
    L.b('r_aftradar_panel', C.grey, 0, len * 0.27, deck + 11.6, 4, 0.7, 1.1);
    L.b('aft_equipment', C.grey, 0, len * 0.4, deck + 0.8, w * 0.36, 4, 1.6);
  }
  if (tr) {
    L.b('side_workdeck', C.wood, 0, -len * 0.04, deck + 0.12, w * 0.82, len * 0.29, 0.22);
    for (let y of [-len * 0.23, -len * 0.04]) {
      L.b('fish_hold', C.steel, 0, y, deck + 0.37, w * 0.38, 2.9, 0.55);
      L.b('hatch_lid', C.wood, 0, y, deck + 0.68, w * 0.41, 3.1, 0.12);
    }
    L.t('aft_mast', C.steel, [0, len * 0.34, deck + 3], [0, len * 0.34, deck + 12], 0.15);
  }
  // Exterior working-deck details; arrangement is an artistic estimate.
  for (let sign of [-1, 1]) {
    const sx = sign * w * 0.4;
    // Boarding ladder between decks.
    for (let j = 0; j < 8; j++)
      L.t(
        'ladder_rung',
        C.steel,
        [sx - 0.23, fy + cd * 0.51, deck + 0.2 + j * 0.31],
        [sx + 0.23, fy + cd * 0.51, deck + 0.2 + j * 0.31],
        0.038,
      );
    for (let q of [-0.25, 0.25])
      L.t(
        'ladder_rail',
        C.steel,
        [sx + q, fy + cd * 0.51, deck],
        [sx + q, fy + cd * 0.51, deck + 2.65],
        0.046,
      );
    // Vents and mooring rope coils.
    for (let y of [len * 0.04, len * 0.23, len * 0.36]) {
      L.c('vent_stem', C.grey, sign * w * 0.29, y, deck + 0.45, 0.19, 0.9);
      L.e('vent_cowl', C.grey, sign * w * 0.29, y, deck + 0.91, 0.3, 0.23, 0.23);
      L.e('vent_mouth', C.dark, sign * w * 0.29, y - 0.21, deck + 0.91, 0.21, 0.045, 0.16);
    }
    for (let j = 0; j < 3; j++)
      L.add(
        'mooring_coil',
        ring(sign * w * 0.27, len * 0.34, deck + 0.1 + j * 0.07, 0.43, 0.06),
        C.rope,
      );
    // Solid anchor prop on forecastle.
    let ay = -len * 0.32,
      ax = sign * hb(0.18) * 0.98,
      az = deck + len * 0.011;
    L.t('anchor_shank', C.steel, [ax, ay, az - 0.7], [ax, ay, az + 0.7], 0.12);
    L.add(
      'anchor_flukes',
      path(
        [
          [ax, ay - 0.65, az - 0.25],
          [ax, ay - 0.42, az - 0.61],
          [ax, ay, az - 0.72],
          [ax, ay + 0.42, az - 0.61],
          [ax, ay + 0.65, az - 0.25],
        ],
        0.11,
      ),
      C.steel,
    );
    L.add('anchor_ring', ring(ax, ay, az + 0.72, 0.2, 0.055, 'x'), C.steel);
    L.b('fairlead', C.steel, sx, len * 0.42, deck + 0.13, 0.65, 0.45, 0.26);
    L.rail([sign * w * 0.25, len * 0.44, deck], [0, len * 0.46, deck], 0.95);
  }
  for (let i = 0; i < 4; i++)
    L.b('roof_vent', C.grey, (i - 1.5) * cw * 0.16, fy, deck + 5.18, 0.48, 0.62, 0.22);
  return L;
}
function coast() {
  return ship('guard');
}
function frigate() {
  return ship('frigate');
}
function trawler() {
  return ship('trawler');
}

function house(kind) {
  const L = new Model(),
    ic = kind.includes('islandia'),
    wh = kind.includes('gudang');
  const w = wh ? 15 : ic ? 7.4 : 5.6,
    d = wh ? 20 : 8.6,
    h = wh ? 5.5 : 5.2,
    rise = wh ? 2.2 : 2.5;
  const wall = ic
    ? mat('paint', wh ? '#8b9a9b' : '#ad5546')
    : wh
      ? M('brick', [0.31, 0.16, 0.1], 0.9)
      : mat('brick', '#925e49');
  const roof = ic ? mat('zinc', '#435b65') : mat('tiles', '#504843'),
    trim = ic ? C.white : mat('stone', '#c0b6a1'),
    base = C.concrete;
  L.b('foundation', base, 0, 0, 0.13, w + 0.12, d + 0.12, 0.26);
  let all = [];
  for (let s of [-1, 1]) {
    let a = [];
    if (wh) {
      a.push({ u: 0, v: -h / 2 + 1.85, w: 3.6, h: 3.5, door: true, sign: s, frame: trim });
      for (let u of [-w * 0.32, w * 0.32])
        a.push({ u, v: 0.45, w: 1.7, h: 1.4, sign: s, frame: trim });
    } else {
      for (let u of [-w * 0.28, w * 0.28]) {
        a.push({ u, v: -1.0, w: 1.1, h: 1.35, sign: s, frame: trim });
        a.push({ u, v: 1.25, w: 1.1, h: 1.4, sign: s, frame: trim });
      }
      a.push({ u: 0, v: -h / 2 + 1.12, w: 0.91, h: 2.05, door: true, sign: s, frame: trim });
    }
    L.wall('end_wall', 0, (s * d) / 2, h / 2, w, h, 'y', a, wall, 0.32);
    all.push({ axis: 'y', s, ops: a, span: w });
    const gable =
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
      P(0, (s * d) / 2, 0);
    L.add('gable', gable, wall);
    const side = [];
    for (let u of wh ? [-7, -3.5, 0, 3.5, 7] : [-2.4, 2.4]) {
      side.push({ u, v: wh ? 0.75 : -0.9, w: wh ? 1.65 : 1.0, h: 1.35, sign: s, frame: trim });
      if (!wh) side.push({ u, v: 1.25, w: 1.0, h: 1.35, sign: s, frame: trim });
    }
    L.wall('side_wall', (s * w) / 2, 0, h / 2, d, h, 'x', side, wall, 0.32);
    all.push({ axis: 'x', s, ops: side, span: d });
    const sl = Math.hypot(w / 2 + 0.3, rise + 0.12),
      angle = (Math.atan2(rise, w / 2) * 180) / Math.PI;
    L.add(
      'roof_plane',
      'box(' +
        f(sl) +
        ',' +
        f(d + 0.6) +
        ',0.15) | rot(0,' +
        f(s * angle) +
        ',0) | move' +
        P((s * w) / 4, 0, h + rise / 2 + 0.08),
      roof,
    );
    if (ic)
      for (let y of seq(-d / 2 - 0.25, d / 2 + 0.25, Math.round(d / 0.2) + 1))
        L.t('roof_rib', roof, [0, y, h + rise + 0.18], [s * (w / 2 + 0.23), y, h + 0.12], 0.026);
    else
      for (let k = 1; k < Math.round(sl / 0.32); k++) {
        let t = k / Math.round(sl / 0.32);
        L.t(
          'tile_course',
          roof,
          [((s * w) / 2) * t, -d / 2 - 0.25, h + rise * (1 - t) + 0.14],
          [((s * w) / 2) * t, d / 2 + 0.25, h + rise * (1 - t) + 0.14],
          0.025,
        );
      }
    for (let x of [-w / 2, w / 2]) L.b('corner_trim', trim, x, (s * d) / 2, h / 2, 0.12, 0.13, h);
    L.t(
      'gutter',
      C.zinc,
      [s * (w / 2 + 0.25), -d / 2 - 0.3, h + 0.01],
      [s * (w / 2 + 0.25), d / 2 + 0.3, h + 0.01],
      0.07,
    );
    L.t(
      'downpipe',
      C.zinc,
      [s * (w / 2 + 0.18), d / 2 - 0.12, h],
      [s * (w / 2 + 0.18), d / 2 - 0.12, 0.3],
      0.05,
    );
    L.b('step', base, 0, s * (d / 2 + 0.24), 0.1, wh ? 4 : 1.3, 0.66, 0.2);
  }
  // corrugation cut at openings, never covers glazing.
  if (ic)
    for (let q of all) {
      for (let u of seq(-q.span / 2 + 0.12, q.span / 2 - 0.12, Math.round(q.span / 0.18))) {
        let intervals = [[0.3, h - 0.04]];
        for (let o of q.ops)
          if (Math.abs(u - o.u) < o.w / 2 + 0.05) {
            let lo = h / 2 + o.v - o.h / 2,
              hi = h / 2 + o.v + o.h / 2;
            intervals = intervals.flatMap(([a, b]) =>
              lo >= b || hi <= a
                ? [[a, b]]
                : [
                    [a, Math.min(b, lo)],
                    [Math.max(a, hi), b],
                  ].filter(([c, d]) => d - c > 0.04),
            );
          }
        for (let [a, b] of intervals) {
          let pos = (z) =>
            q.axis === 'y' ? [u, q.s * (d / 2 + 0.17), z] : [q.s * (w / 2 + 0.17), u, z];
          L.t('corrugation', wall, pos(a), pos(b), 0.026);
        }
      }
    }
  L.t('ridge', roof, [0, -d / 2 - 0.3, h + rise + 0.18], [0, d / 2 + 0.3, h + rise + 0.18], 0.09);
  if (!wh) {
    L.b('chimney', ic ? C.white : wall, w * 0.22, d * 0.25, h + rise * 0.81, 0.65, 0.67, 2.0);
    L.b('chimney_cap', trim, w * 0.22, d * 0.25, h + rise * 0.81 + 1.03, 0.82, 0.84, 0.16);
    for (let x of [-0.15, 0.15])
      L.c('chimney_pot', roof, w * 0.22 + x, d * 0.25, h + rise * 0.81 + 1.3, 0.13, 0.45);
  } else
    for (let x of [-w * 0.23, w * 0.23]) {
      L.b('roof_vent_base', C.zinc, x, 0, h + rise * 0.6, 0.95, 0.95, 0.5);
      L.e('roof_vent_cap', C.zinc, x, 0, h + rise * 0.6 + 0.4, 0.65, 0.65, 0.2);
    }
  if (kind === 'gudang-ikan-inggris') {
    // Distinct rear loading bay and roof; inferred from dock photographs.
    const stone = M('stone', [0.5, 0.48, 0.44], 0.88);
    for (let sign of [-1, 1]) {
      L.b('plinth', stone, sign * (w / 2 + 0.17), 0, 0.32, 0.17, d, 0.56);
      for (let y of [-7.8, -4.1, -0.5, 3.1, 7.2])
        L.b('pilaster', wall, sign * (w / 2 + 0.16), y, 2.65, 0.26, 0.42, 4.7);
      L.b('cornice', stone, sign * (w / 2 + 0.15), 0, h - 0.18, 0.27, d, 0.22);
      for (let y of [-6.6, 5.8])
        for (let j = 0; j < 5; j++)
          L.b('vent_louver', C.dark, sign * (w / 2 + 0.19), y, 4.25 + j * 0.105, 0.1, 0.76, 0.065);
    }
    L.b('loading_canopy', C.zinc, 0, d / 2 + 1.04, 3.78, 5.7, 2.25, 0.18);
    for (let x of [-2.45, 2.45])
      L.t('canopy_brace', C.steel, [x, d / 2 + 0.14, 2.75], [x, d / 2 + 1.85, 3.73], 0.075);
    L.b('loading_step', stone, 0, d / 2 + 0.56, 0.18, 4.2, 1.15, 0.36);
    L.b('name_panel', stone, 0, -d / 2 - 0.2, 4.68, 4.1, 0.14, 0.62);
    for (let z of seq(0.5, 5.7, 17))
      L.t('ladder_rung', C.steel, [w / 2 + 0.4, 3.9, z], [w / 2 + 0.4, 4.55, z], 0.04);
    for (let y of [3.87, 4.58])
      L.t('ladder_rail', C.steel, [w / 2 + 0.4, y, 0.3], [w / 2 + 0.4, y, 5.9], 0.05);
    L.b('roof_monitor', C.zinc, -2.4, -3.8, 7.0, 1.5, 3.8, 0.8);
    L.b('roof_monitor_glass', C.glass, -2.4, -3.8, 7.42, 1.35, 3.6, 0.09);
    for (let y of seq(-5.4, -2.2, 6))
      L.b('roof_monitor_bar', C.zinc, -2.4, y, 7.48, 1.45, 0.09, 0.09);
  }
  return L;
}
function codPeti() {
  const L = new Model(),
    back = mat('paint', '#77784d'),
    belly = mat('paint', '#c4bd9f'),
    mid = mat('paint', '#938b62'),
    dark = mat('black', '#33372e'),
    eyes = mat('brass', '#b69a56');
  // Body loft along y; head -y. z=0 at lowest belly.
  const st = [
    [-0.36, 0.018, 0.026, 0.115],
    [-0.32, 0.053, 0.064, 0.13],
    [-0.25, 0.075, 0.095, 0.13],
    [-0.12, 0.081, 0.115, 0.12],
    [0.02, 0.074, 0.103, 0.12],
    [0.14, 0.05, 0.068, 0.12],
    [0.25, 0.024, 0.035, 0.12],
    [0.29, 0.017, 0.026, 0.12],
  ];
  const form =
    loft(st.map(([y, a, b, z]) => [y, ellipse(a, b, z)])) + ' | rot(90,0,0) | scale(1,-1,1)';
  const maskA = B(0, 0, 0.207, 0.3, 0.85, 0.1),
    maskB = B(0, 0, 0.042, 0.3, 0.85, 0.085);
  L.add('body', form + ' | cut(' + maskA + ') | cut(' + maskB + ')', mid);
  L.add('back', form + ' | intersect(' + maskA + ')', back);
  L.add('belly', form + ' | intersect(' + maskB + ')', belly);
  for (let s of [-1, 1]) {
    L.e('eye', eyes, s * 0.051, -0.283, 0.165, 0.015, 0.017, 0.017);
    L.e('pupil', dark, s * 0.063, -0.283, 0.165, 0.006, 0.011, 0.011);
    L.add(
      'gill',
      path(
        [
          [s * 0.06, -0.244, 0.19],
          [s * 0.076, -0.225, 0.15],
          [s * 0.07, -0.239, 0.095],
        ],
        0.003,
      ),
      dark,
    );
    L.add(
      'lateral_line',
      path(
        st.slice(1, -1).map(([y, a, b, z]) => [s * a * 0.97, y, z + 0.008]),
        0.002,
      ),
      belly,
    );
    for (let i = 0; i < 36; i++) {
      let t = ((i * 17) % 37) / 37,
        y = -0.22 + t * 0.4,
        z = 0.14 + (((i * 11) % 13) / 13) * 0.049;
      let a = 0.078 * (1 - Math.max(0, y) * 2.5);
      L.e('mottle', dark, s * a * 0.87, y, z, 0.002, 0.003, 0.002);
    }
    L.add(
      'pectoral',
      fin(
        [
          [-0.21, 0.125],
          [-0.04, 0.07],
          [-0.11, 0.12],
          [-0.2, 0.16],
        ],
        0.012,
      ) +
        ' | rot(0,' +
        s * 24 +
        ',0) | move' +
        P(s * 0.045, 0, 0),
      back,
    );
  }
  for (const [a, b, base, ht] of [
    [-0.2, -0.065, 0.216, 0.085],
    [-0.045, 0.1, 0.2, 0.065],
    [0.12, 0.23, 0.17, 0.043],
  ])
    L.add(
      'dorsal',
      fin(
        [
          [a, base],
          [a + 0.028, base + ht * 0.7],
          [b - 0.025, base + ht],
          [b, base],
        ],
        0.009,
      ),
      back,
    );
  for (const [a, b, z] of [
    [-0.01, 0.12, 0.035],
    [0.15, 0.25, 0.067],
  ])
    L.add(
      'anal',
      fin(
        [
          [a, z],
          [a + 0.03, z - 0.026],
          [b - 0.02, z - 0.018],
          [b, z],
        ],
        0.008,
      ),
      belly,
    );
  L.add(
    'r_tail_fin',
    fin(
      [
        [0.26, 0.1],
        [0.38, 0.048],
        [0.4, 0.059],
        [0.38, 0.12],
        [0.4, 0.19],
        [0.37, 0.2],
        [0.26, 0.145],
      ],
      0.01,
    ),
    back,
  );
  L.t('chin_barbel', belly, [0, -0.34, 0.081], [0, -0.35, 0.042], 0.004);
  return L;
}

// NOAA / MarLIN: mottled brown, pale lateral line, 3 dorsal and 2 anal fins, chin barbel.
// Exact proportions and unseen surfaces are estimates.
function cod() {
  const L = new Model();
  const skin = M('paint', [0.43, 0.34, 0.22], 0.84);
  const pale = M('paint', [0.7, 0.68, 0.55], 0.84);
  const belly = M('paint', [0.87, 0.85, 0.75], 0.82);
  const brown = M('paint', [0.23, 0.18, 0.105], 0.85);
  const spot = M('paint', [0.18, 0.125, 0.075], 0.87);
  const line = M('paint', [0.78, 0.73, 0.56], 0.88);
  const eye = M('brass', [0.48, 0.35, 0.15], 0.4, 0.05);
  const pupil = M('paint', [0.014, 0.012, 0.011], 0.38);
  const st = [
    [-0.372, 0.006, 0.009, 0.133],
    [-0.36, 0.03, 0.039, 0.132],
    [-0.34, 0.052, 0.063, 0.132],
    [-0.31, 0.069, 0.083, 0.131],
    [-0.265, 0.08, 0.103, 0.125],
    [-0.21, 0.086, 0.115, 0.125],
    [-0.145, 0.085, 0.118, 0.125],
    [-0.075, 0.081, 0.114, 0.125],
    [0.0, 0.074, 0.106, 0.125],
    [0.075, 0.063, 0.092, 0.125],
    [0.145, 0.047, 0.072, 0.125],
    [0.21, 0.033, 0.051, 0.125],
    [0.265, 0.021, 0.031, 0.125],
    [0.298, 0.017, 0.023, 0.125],
  ];
  const form =
    'loft([' +
    st.map(([y, a, b, z]) => '(' + f(y) + ',' + pts2(ellipse(a, b, z, 64)) + ')').join(',') +
    '], segs=96) | rot(90,0,0) | scale(1,-1,1)';
  // Disjoint color bands to prevent duplicate body faces.
  const bands = [
    [0, 0.06, belly],
    [0.06, 0.09, pale],
    [0.09, 0.193, skin],
    [0.193, 0.225, M('paint', [0.34, 0.265, 0.17], 0.85)],
    [0.225, 0.3, brown],
  ];
  bands.forEach(([a, b, m], i) =>
    L.add('body_band' + i, form + ' | intersect(' + B(0, 0, (a + b) / 2, 0.5, 1, b - a) + ')', m),
  );
  function sample(y) {
    let i = st.findIndex((v) => v[0] >= y);
    if (i < 1) i = 1;
    let a = st[i - 1],
      b = st[i],
      t = (y - a[0]) / (b[0] - a[0]);
    return a.map((v, j) => v + (b[j] - v) * t);
  }
  function surface(y, theta, sign, offset = 0) {
    const [, a, b, z] = sample(y);
    return [sign * (a * Math.cos(theta) + offset), y, z + b * Math.sin(theta)];
  }
  function softFin(name, points, t, m) {
    let ps = points;
    for (let k = 0; k < 2; k++)
      ps = ps.flatMap((p, i) => {
        const q = ps[(i + 1) % ps.length];
        return [p.map((v, j) => v * 0.75 + q[j] * 0.25), p.map((v, j) => v * 0.25 + q[j] * 0.75)];
      });
    L.add(name, fin(ps, t), m);
  }
  softFin(
    'dorsal1',
    [
      [-0.23, 0.213],
      [-0.18, 0.308],
      [-0.145, 0.313],
      [-0.09, 0.234],
      [-0.08, 0.22],
    ],
    0.009,
    brown,
  );
  softFin(
    'dorsal2',
    [
      [-0.07, 0.222],
      [-0.035, 0.275],
      [0.018, 0.283],
      [0.095, 0.2],
    ],
    0.008,
    brown,
  );
  softFin(
    'dorsal3',
    [
      [0.105, 0.198],
      [0.15, 0.238],
      [0.183, 0.236],
      [0.246, 0.16],
    ],
    0.007,
    brown,
  );
  softFin(
    'anal1',
    [
      [-0.008, 0.044],
      [0.041, 0.012],
      [0.09, 0.019],
      [0.133, 0.074],
    ],
    0.008,
    pale,
  );
  softFin(
    'anal2',
    [
      [0.138, 0.066],
      [0.174, 0.041],
      [0.2, 0.054],
      [0.25, 0.104],
    ],
    0.007,
    pale,
  );
  softFin(
    'r_tail_fin',
    [
      [0.274, 0.102],
      [0.388, 0.057],
      [0.405, 0.064],
      [0.398, 0.129],
      [0.407, 0.194],
      [0.386, 0.202],
      [0.275, 0.15],
    ],
    0.012,
    brown,
  );
  for (let sign of [-1, 1]) {
    const ep = surface(-0.307, 0.46, sign, 0.003);
    L.e('eye', eye, ...ep, 0.012, 0.019, 0.018);
    L.e('pupil', pupil, ep[0] + sign * 0.009, ep[1] - 0.002, ep[2], 0.006, 0.012, 0.012);
    L.add(
      'gill',
      path(
        seq(-0.72, 1.08, 16).map((a) => surface(-0.241 + 0.012 * Math.cos(a), a, sign, 0.002)),
        0.0025,
      ),
      brown,
    );
    L.add(
      'lateral_line',
      path(
        seq(-0.24, 0.286, 35).map((y) =>
          surface(y, 0.12 + 0.24 * Math.exp(-(((y + 0.19) / 0.1) ** 2)), sign, 0.0015),
        ),
        0.0025,
      ),
      line,
    );
    for (let i = 0; i < 104; i++) {
      const y = -0.27 + (((i * 37) % 107) / 107) * 0.55;
      const a = 0.3 + (((i * 53) % 109) / 109) * 1.05;
      const q = surface(y, a, sign, 0.0008);
      const r = 0.0017 + (i % 5) * 0.00065;
      L.e('mottle', spot, ...q, 0.0018, r * 1.35, r);
    }
    // Fin bases intersect flank; no detached fins.
    L.add(
      'pectoral',
      ex(
        [
          [sign * 0.055, -0.21],
          [sign * 0.1, -0.18],
          [sign * 0.12, -0.1],
          [sign * 0.085, -0.085],
          [sign * 0.055, -0.17],
        ],
        0.112,
        0.119,
      ),
      brown,
    );
    L.add(
      'pelvic',
      fin(
        [
          [-0.23, 0.072],
          [-0.18, 0.008],
          [-0.135, 0.035],
          [-0.17, 0.082],
        ],
        0.008,
      ) +
        ' | move' +
        P(sign * 0.032, 0, 0),
      pale,
    );
  }
  L.add(
    'mouth',
    path(
      [
        [-0.041, -0.347, 0.111],
        [0, -0.366, 0.107],
        [0.041, -0.347, 0.111],
      ],
      0.0025,
    ),
    brown,
  );
  L.add(
    'chin_barbel',
    path(
      [
        [0, -0.353, 0.092],
        [0, -0.365, 0.07],
        [0, -0.36, 0.047],
      ],
      0.004,
    ),
    pale,
  );
  return L;
}

// Historical display silhouette: paired rounded hooks and decorative chain.
// Solid blunt prop; no working blades or cutting mechanism.
function cutter() {
  const L = new Model();
  L.add('artifact_body', 'box(0.26,0.70,0.18) | bevel(sharp,0.045) | move(0,0,0.12)', C.steel);
  for (let sign of [-1, 1]) {
    const ps = [
      [sign * 0.1, 0.13, 0.16],
      [sign * 0.25, 0.09, 0.16],
      [sign * 0.42, -0.06, 0.16],
      [sign * 0.46, -0.22, 0.16],
      [sign * 0.39, -0.31, 0.16],
      [sign * 0.3, -0.31, 0.16],
    ];
    L.add('blunt_hook', path(ps, 0.072), C.steel);
    L.e('rounded_tip', C.steel, sign * 0.3, -0.31, 0.16, 0.073, 0.073, 0.073);
  }
  L.add('display_eye', ring(0, 0.38, 0.16, 0.09, 0.028, 'y'), C.steel);
  for (let i = 0; i < 5; i++)
    L.add(
      'display_chain',
      ring(0, 0.48 + i * 0.095, 0.08, 0.065, 0.018, i % 2 ? 'x' : 'z'),
      C.steel,
    );
  return L;
}
function net() {
  const L = new Model();
  const n = 24,
    m = 19;
  const pt = (i, j) => {
    let a = ((i + (j % 2) * 0.5) * 2 * Math.PI) / n,
      t = j / (m - 1),
      r = 1.25 * (1 - t) ** 0.7 + 0.07;
    return [r * Math.cos(a), -2 + 4 * t, 1.33 + r * Math.sin(a)];
  };
  for (let j = 0; j < m - 1; j++)
    for (let i = 0; i < n; i++) {
      L.t('mesh', C.rope, pt(i, j), pt(i, j + 1), 0.013);
      L.t('mesh', C.rope, pt(i, j), pt((i + (j % 2 ? 1 : -1) + n) % n, j + 1), 0.013);
    }
  for (let i = 0; i < n; i += 2) {
    let [x, y, z] = pt(i, 0);
    L.e('float', C.orange, x, y, z, 0.1, 0.13, 0.1);
  }
  return L;
}
function crate() {
  const L = new Model(),
    w = 0.9,
    d = 0.6;
  for (let i = 0; i < 5; i++) L.b('floor_plank', C.wood, -0.36 + i * 0.18, 0, 0.035, 0.17, d, 0.07);
  for (let s of [-1, 1]) {
    for (let j = 0; j < 3; j++) {
      L.b('side_plank', C.wood, (s * w) / 2, 0, 0.11 + j * 0.085, 0.035, d, 0.075);
      L.b('end_plank', C.wood, 0, (s * d) / 2, 0.11 + j * 0.085, w, 0.035, 0.075);
    }
    for (let t of [-1, 1]) L.b('corner', C.wood, s * 0.41, t * 0.26, 0.16, 0.06, 0.06, 0.32);
  }
  const fish = codPeti();
  for (let i = 0; i < 5; i++) {
    for (let line of fish.L) {
      let e = line.indexOf(' = '),
        m = line.lastIndexOf(' | mat(');
      L.L.push(
        'catch' +
          i +
          '_' +
          line.slice(0, e) +
          ' = ' +
          line.slice(e + 3, m) +
          ' | scale(0.62,0.62,0.62) | rot(0,90,0) | move' +
          P(-0.3 + i * 0.15, 0, 0.29) +
          ' ' +
          line.slice(m),
      );
    }
  }
  return L;
}
function floats() {
  const L = new Model();
  for (let i = 0; i < 5; i++) {
    let x = (i - 2) * 0.25;
    L.e('float', i % 2 ? C.white : C.orange, x, 0, 0.12, 0.11, 0.11, 0.12);
    L.add('float_ring', ring(x, 0, 0.12, 0.112, 0.012, 'y'), C.rope);
  }
  L.t('line', C.rope, [-0.63, 0, 0.12], [0.63, 0, 0.12], 0.016);
  return L;
}
function bollard() {
  const L = new Model();
  L.add('base', 'box(0.65,0.50,0.08) | bevel(vertical,0.07) | move(0,0,0.04)', C.steel);
  L.c('stem', C.steel, 0, 0, 0.24, 0.14, 0.42);
  L.e('cap', C.steel, 0, 0, 0.45, 0.26, 0.17, 0.09);
  for (let x of [-0.23, 0.23])
    for (let y of [-0.16, 0.16]) L.c('bolt', C.zinc, x, y, 0.09, 0.038, 0.04);
  return L;
}
function winch() {
  const L = new Model();
  L.b('base', C.steel, 0, 0, 0.08, 1.5, 0.8, 0.16);
  for (let s of [-1, 1]) {
    L.b('housing', C.green, s * 0.56, 0, 0.4, 0.25, 0.62, 0.64);
    L.c('r_drum_flange', C.steel, s * 0.37, 0, 0.52, 0.32, 0.08, 'x');
  }
  L.c('r_drum_core', C.steel, 0, 0, 0.52, 0.23, 0.7, 'x');
  for (let x of seq(-0.3, 0.3, 14))
    L.add('r_drum_wrap', ring(x, 0, 0.52, 0.24, 0.014, 'x'), C.rope);
  L.e('motor_case', C.green, 0.77, 0, 0.35, 0.21, 0.25, 0.22);
  return L;
}
function rope() {
  const L = new Model();
  for (let i = 0; i < 9; i++)
    L.add('coil', ring(0, 0, 0.025 + i * 0.022, 0.32 - i * 0.013, 0.025), C.rope);
  L.add(
    'loose_end',
    path(
      [
        [0.2, 0, 0.19],
        [0.4, 0.12, 0.05],
        [0.56, 0.04, 0.025],
        [0.61, -0.14, 0.025],
      ],
      0.025,
    ),
    C.rope,
  );
  return L;
}
function lifeRing() {
  const L = new Model();
  L.add('ring', ring(0, 0, 0.09, 0.3, 0.09), C.orange);
  for (let a of [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2])
    L.add(
      'white_band',
      path(
        seq(a - 0.15, a + 0.15, 6).map((t) => [0.3 * Math.cos(t), 0.3 * Math.sin(t), 0.09]),
        0.093,
      ),
      C.white,
    );
  return L;
}
function radome() {
  const L = new Model();
  L.b('concrete_base', C.concrete, 0, 0, 0.2, 5.6, 5.6, 0.4);
  L.c('tower', C.concrete, 0, 0, 2.7, 2.2, 5);
  L.c('rim', C.zinc, 0, 0, 5.1, 2.65, 0.4);
  L.b('door_frame', C.trim, 0, -2.19, 1.18, 1.05, 0.19, 2.05);
  L.b('step', C.concrete, 0, -2.48, 0.18, 1.25, 0.58, 0.28);
  L.b('handle', C.brass, 0.27, -2.29, 1.15, 0.12, 0.1, 0.08);
  L.b('sign_panel', C.trim, 0, -2.23, 2.52, 1.45, 0.14, 0.38);
  for (let j = 0; j < 6; j++)
    L.b('vent_louver', C.dark, 0, 2.21, 2.1 + j * 0.14, 1.05, 0.12, 0.085);
  for (let i = 0; i < 20; i++) {
    let a = (i * Math.PI) / 10,
      b = ((i + 1) * Math.PI) / 10;
    L.rail(
      [2.52 * Math.cos(a), 2.52 * Math.sin(a), 5.28],
      [2.52 * Math.cos(b), 2.52 * Math.sin(b), 5.28],
      0.85,
    );
  }
  L.b('service_door', C.steel, 0, -2.18, 1.15, 0.8, 0.13, 1.9);
  L.b('door_lintel', C.trim, 0, -2.22, 2.15, 1.0, 0.16, 0.12);
  for (let z of seq(0.55, 4.8, 12))
    L.t('ladder_rung', C.steel, [2.25, -0.22, z], [2.25, 0.22, z], 0.03);
  for (let y of [-0.22, 0.22]) L.t('ladder_rail', C.steel, [2.25, y, 0.3], [2.25, y, 5.1], 0.04);
  L.e('dome', C.white, 0, 0, 7.4, 3.3, 3.3, 3.3);
  for (let j = 0; j < 8; j++) {
    let a = (2 * Math.PI * j) / 8;
    L.add(
      'dome_seam',
      path(
        seq(-1.05, 1.05, 17).map((t) => [
          3.3 * Math.cos(t) * Math.cos(a),
          3.3 * Math.cos(t) * Math.sin(a),
          7.4 + 3.3 * Math.sin(t),
        ]),
        0.018,
      ),
      C.trim,
    );
  }
  return L;
}
function sub() {
  const L = new Model(),
    st = [
      [-44, 0.12, 0.15, 4],
      [-41, 1.8, 2.3, 4],
      [-34, 3.6, 3.7, 4],
      [-15, 3.75, 3.8, 4],
      [15, 3.75, 3.8, 4],
      [30, 3.0, 2.9, 4],
      [41, 0.65, 0.85, 4],
      [44, 0.15, 0.2, 4],
    ];
  const s =
    loft(st.map(([y, a, b, z]) => [y, ellipse(a, b, z)])) + ' | rot(90,0,0) | scale(1,-1,1)';
  L.add('hull', s, C.dark);
  L.add('sail', 'box(2.5,9,4.0) | bevel(vertical,0.9) | move(0,-6,9.0)', C.grey);
  L.b('sail_cap', C.dark, 0, -6, 11.04, 2.5, 8.7, 0.1);
  // Generic exterior plate lines and sail details.
  for (let j = 0; j < 5; j++)
    L.b('bridge_window', C.glass, -0.82 + j * 0.41, -10.51, 10.44, 0.28, 0.12, 0.25);
  for (let sign of [-1, 1]) {
    for (let j = 0; j < 9; j++)
      L.b('limber_slot', C.dark, sign * 2.35, -24 + j * 5.2, 6.97, 0.13, 0.84, 0.22);
    for (let j = 0; j < 7; j++)
      L.b('sail_panel', C.steel, sign * 1.25, -9 + j * 0.9, 8.6, 0.05, 0.065, 2.6);
    L.t('sail_handrail', C.steel, [sign * 1.18, -9.5, 10.65], [sign * 1.18, -2.5, 10.65], 0.055);
  }
  for (let y of [-29, -19, -9, 3, 15, 26]) {
    const radius = y < -29 ? 3.4 : y > 25 ? 3.0 : 3.72;
    L.add(
      'plate_seam',
      path(
        seq(-0.65, 1.92, 20).map((a) => [radius * Math.cos(a), y, 4 + radius * Math.sin(a)]),
        0.025,
      ),
      C.steel,
    );
  }
  L.b('deck_platform', C.grey, 0, -6, 7.77, 4.4, 23, 0.13);
  L.add(
    'cross_tail_lower',
    fin(
      [
        [35, 4],
        [42, 0.4],
        [44, 1.1],
        [43, 4],
      ],
      0.25,
    ),
    C.dark,
  );
  L.c('r_prop_hub', C.brass, 0, 43.9, 4, 0.38, 0.55, 'y');
  for (let j = 0; j < 4; j++) {
    let a = (j * Math.PI) / 2;
    L.t(
      'r_prop_blade',
      C.brass,
      [0, 44, 4],
      [1.15 * Math.cos(a), 44, 4 + 1.15 * Math.sin(a)],
      0.12,
    );
  }

  for (let y of [-8, -5, -2]) L.c('mast', C.steel, 0, y, 12.3, 0.12, 2.7);
  for (let s of [-1, 1]) {
    L.add(
      'aft_plane',
      ex(
        [
          [0, 32],
          [s * 5, 35],
          [s * 5, 37],
          [0, 39],
        ],
        3.9,
        4.15,
      ),
      C.dark,
    );
    L.add(
      'bow_plane',
      ex(
        [
          [0, -30],
          [s * 5, -28],
          [s * 5, -25],
          [0, -24],
        ],
        3.8,
        4.05,
      ),
      C.dark,
    );
  }
  L.add(
    'rudder',
    fin(
      [
        [35, 4],
        [41, 8],
        [44, 7],
        [43, 4],
      ],
      0.28,
    ),
    C.dark,
  );
  for (let y of seq(-22, 20, 12)) L.b('deck_vent', C.grey, 0, y, 7.79, 1.35, 0.45, 0.08);
  // Keel lowest point was z=.20 m; ground the whole exterior without changing its shape.
  L.L = L.L.map(line => line.replace(' | mat(', ' | move(0,0,-0.2) | mat('));
  return L;
}
function plane() {
  const L = new Model(),
    st = [
      [-17.5, 0.06, 0.08, 3.4],
      [-16.6, 0.65, 0.8, 3.4],
      [-14.4, 1.55, 1.75, 3.45],
      [-10, 1.74, 1.91, 3.45],
      [4, 1.74, 1.91, 3.45],
      [10, 1.45, 1.6, 3.5],
      [14.3, 0.62, 0.7, 3.5],
      [17.0, 0.12, 0.16, 3.5],
    ];
  const body =
    loft(st.map(([y, a, b, z]) => [y, ellipse(a, b, z)])) + ' | rot(90,0,0) | scale(1,-1,1)';
  const ma = B(0, 0, 1.9, 4, 37, 1.3),
    mb = B(0, -14.7, 4.55, 3.7, 1.65, 0.8);
  L.add('fuselage', body + ' | cut(' + ma + ') | cut(' + mb + ')', C.white);
  L.add('belly', body + ' | intersect(' + ma + ')', C.grey);
  L.add('cockpit_glass', body + ' | intersect(' + mb + ')', C.glass);
  for (let s of [-1, 1]) {
    L.add(
      'wing',
      ex(
        [
          [0, -3],
          [s * 7, -2],
          [s * 15, 1],
          [s * 15, 3],
          [s * 7, 4.5],
          [0, 5],
        ],
        3.02,
        3.48,
      ),
      C.white,
    );
    L.add(
      'tailplane',
      ex(
        [
          [0, 11],
          [s * 5.6, 13],
          [s * 5.6, 15],
          [0, 15],
        ],
        4.4,
        4.6,
      ),
      C.grey,
    );
    for (let i = 1; i <= 2; i++) {
      let x = s * (i === 1 ? 4.5 : 9.3),
        y = i === 1 ? -1.7 : -0.2;
      L.e('nacelle', C.grey, x, y, 3.35, 0.6, 2.25, 0.68);
      L.e('r_prop' + (s < 0 ? i : i + 2) + '_hub', C.dark, x, y - 2.1, 3.35, 0.2, 0.28, 0.2);
      for (let j = 0; j < 4; j++) {
        let a = (j * Math.PI) / 2;
        L.t(
          'r_prop' + (s < 0 ? i : i + 2) + '_blade',
          C.dark,
          [x + Math.cos(a) * 0.2, y - 2.1, 3.35 + Math.sin(a) * 0.2],
          [x + Math.cos(a) * 1.6, y - 2.1, 3.35 + Math.sin(a) * 1.6],
          0.1,
        );
      }
    }
    for (let y of [-9, -6, -3, 0, 3, 6, 9])
      L.e('window', C.glass, s * 1.71, y, 3.8, 0.035, 0.22, 0.18);
  }
  // Generic aircraft skin panel joins, antenna and nacelle trims.
  for (let y of [-9, -4, 2, 7]) {
    let a = y < 7 ? 1.74 : 1.6,
      b = y < 7 ? 1.91 : 1.74;
    L.add(
      'panel_seam',
      path(
        seq(0, 2 * Math.PI, 49).map((t) => [a * Math.cos(t), y, 3.45 + b * Math.sin(t)]),
        0.018,
      ),
      C.zinc,
    );
  }
  for (let sign of [-1, 1]) {
    L.b('cabin_door_frame', C.zinc, sign * 1.71, -8, 3.42, 0.055, 0.1, 1.5);
    L.b('cabin_door_frame', C.zinc, sign * 1.71, -7.05, 3.42, 0.055, 0.1, 1.5);
    L.b('cabin_door_lintel', C.zinc, sign * 1.71, -7.52, 4.17, 0.055, 0.96, 0.075);
    L.t('wing_panel_join', C.zinc, [sign * 3, 3.5, 3.51], [sign * 14.5, 2.1, 3.51], 0.036);
    for (let i = 1; i <= 2; i++) {
      let x = sign * (i === 1 ? 4.5 : 9.3),
        y = i === 1 ? -1.7 : -0.2;
      L.add('nacelle_ring', ring(x, y - 1.42, 3.35, 0.46, 0.075, 'y'), C.zinc);
      L.e('nacelle_exhaust', C.dark, x, y + 1.72, 3.35, 0.23, 0.35, 0.21);
    }
  }
  L.t('antenna', C.steel, [0, -2, 5.34], [0, -1.5, 6.05], 0.045);
  L.t('antenna', C.steel, [0, 7, 5.18], [0, 7.4, 5.78], 0.04);
  L.e('r_lamps_beacon', M('skyglass', [0.85, 0.1, 0.055], 0.35), 0, 1.5, 5.43, 0.095, 0.095, 0.095);
  L.add(
    'tail',
    fin(
      [
        [9, 4.5],
        [13, 10],
        [15.5, 10],
        [15.5, 4.5],
      ],
      0.28,
    ),
    C.white,
  );
  L.t('tail_boom', C.grey, [0, 15, 3.5], [0, 18.3, 3.5], 0.14);
  for (let [x, y] of [
    [0, -12],
    [-4.5, 1],
    [4.5, 1],
  ]) {
    L.t('r_kaki_strut', C.steel, [x, y, 2.7], [x, y, 0.47], 0.11);
    const id = x === 0 ? 'roda0' : x < 0 ? 'roda1' : 'roda2';
    L.c('r_' + id + '_wheel', C.rub, x, y, 0.45, 0.45, 0.3, 'x');
    L.c('r_' + id + '_hub', C.zinc, x, y, 0.45, 0.2, 0.32, 'x');
  }
  return L;
}
const models = {
  'kapal-penjaga-pantai-islandia': coast,
  'kapal-fregat-inggris': frigate,
  'kapal-pukat-inggris': trawler,
  'alat-pemotong-jaring': cutter,
  'barang-jaring-pukat': net,
  'ikan-kod': cod,
  'fasad-islandia': () => house('fasad-islandia'),
  'gudang-ikan-islandia': () => house('gudang-ikan-islandia'),
  'gudang-ikan-inggris': () => house('gudang-ikan-inggris'),
  'fasad-inggris-pesisir': () => house('fasad-inggris-pesisir'),
  'pesawat-patroli-maritim': plane,
  'menara-radar-kubah': radome,
  'kapal-selam-soviet': sub,
  'barang-peti-ikan': crate,
  'barang-pelampung': floats,
  'barang-bolder': bollard,
  'barang-winch-kapal': winch,
  'barang-tali-gulung': rope,
  'barang-pelampung-ring': lifeRing,
};
const keys = process.argv.slice(2);
fs.mkdirSync(OUT, { recursive: true });
for (let k of keys.length ? keys : Object.keys(models)) {
  if (!models[k]) throw Error('kunci tidak dikenal: ' + k);
  const L = models[k]();
  fs.writeFileSync(
    OUT + '/' + k + '.forma',
    '# dibuat oleh tools/forma/kit-codwars.mjs; edit generatornya, bukan file ini\n# P9 / 025; rekonstruksi visual, detail tak terdokumentasi merupakan inferensi.\n' +
      L.L.join('\n') +
      '\n',
  );
  console.log(k, L.L.length + ' nodes');
}
