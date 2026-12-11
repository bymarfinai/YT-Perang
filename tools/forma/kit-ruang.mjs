// Kit ruangan + perabot (real metres). Room frame: x width, y depth, z up; the FRONT side (y = -d/2) is OPEN
// for the camera, back wall at y = +d/2. In the engine the open side faces +z. Floor top at z = 0.
// Material names are the contract with formaActor(): planks, plaster, oak, oak2, paint, concrete, tile, iron,
// brass, glass, skyglass (window light), felt, rug, books, canvas, black, green.
// Usage: node tools/forma/kit-ruang.mjs → assets/forma/src/ruang-*.forma, perabot-*.forma
import fs from 'node:fs';
const OUT = 'assets/forma/src'; fs.mkdirSync(OUT, { recursive: true });
const f = n => +(+n).toFixed(3);
const M = (n, c, r = .8, m = 0) => `mat("${n}", color=(${c.map(f).join(',')}), roughness=${r}, metallic=${m})`;
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const OAK = M('oak', [.36, .22, .12], .55), OAK2 = M('oak2', [.42, .27, .15], .5), TRIM = M('paint', [.9, .88, .82], .65),
  BRASS = M('brass', [.75, .6, .3], .3, .8), IRON = M('iron', [.2, .21, .22], .5, .5), STEEL = M('iron', [.42, .46, .42], .5, .5),
  BLACK = M('black', [.08, .08, .09], .4, .3);

function room(o) {
  const S = Object.assign({ w: 6, d: 5, h: 3.2, wall: 'plaster', wallCol: '#c8bd9e', floor: 'planks', floorCol: '#73502e',
    wains: true, wainsCol: '#5c3820', crown: true, beams: 0, ceiling: true, wins: [{ wall: 'B', x: .6, w: 1.6, h: 1.7, z: 1.75 }],
    doors: [{ wall: 'L', x: -.9 }], pilasters: 0, pipes: false, tiles: false, walls: ['B', 'L', 'R'] }, o);
  const { w, d, h } = S, L = [], T = .2;
  const wallM = M(S.wall, hex(S.wallCol), .9);
  L.push(`floor = box(${f(w)},${f(d)},0.1) | move(0,0,-0.05) | ${M(S.floor, hex(S.floorCol), .7)}`);
  if (S.ceiling) L.push(`ceiling = box(${f(w)},${f(d)},0.12) | move(0,0,${f(h + .06)}) | ${M(S.wall, hex(S.wallCol).map(v => Math.min(1, v * 1.08)), .95)}`);
  // walls with openings
  const W = { B: [`box(${f(w + 2 * T)},${T},${f(h)}) | move(0,${f(d / 2 + T / 2)},${f(h / 2)})`], L: [`box(${T},${f(d)},${f(h)}) | move(${f(-w / 2 - T / 2)},0,${f(h / 2)})`], R: [`box(${T},${f(d)},${f(h)}) | move(${f(w / 2 + T / 2)},0,${f(h / 2)})`] };
  const pos = (wall, x, z, dy = 0) => wall === 'B' ? `(${f(x)},${f(d / 2 + T / 2 + dy)},${f(z)})` : `(${f((wall === 'L' ? -1 : 1) * (w / 2 + T / 2 + dy))},${f(x)},${f(z)})`;
  const bx = (wall, a, t, hh) => wall === 'B' ? `box(${f(a)},${f(t)},${f(hh)})` : `box(${f(t)},${f(a)},${f(hh)})`;
  S.wins.forEach(o => W[o.wall].push(`cut(${bx(o.wall, o.w, T * 3, o.h)}, at=[${pos(o.wall, o.x, o.z)}])`));
  S.doors.forEach(o => W[o.wall].push(`cut(${bx(o.wall, 1.0, T * 3, 2.15)}, at=[${pos(o.wall, o.x, 1.07)}])`));
  for (const k of S.walls) L.push(`wall${k} = ${W[k].join(' | ')} | ${wallM}`);
  const inner = (wall, x, z, t, a, hh, off = 0) => `${bx(wall, a, t, hh)} | move${pos(wall, x, z, -T / 2 - t / 2 + off)}`;
  // trims (back + both sides)
  const runs = [['B', 0, w], ['L', 0, d], ['R', 0, d]].filter(r => S.walls.includes(r[0]));
  runs.forEach(([k, x, a]) => {
    L.push(`base${k} = ${inner(k, x, .075, .05, a, .15)} | ${OAK}`);
    if (S.wains) {
      L.push(`wains${k} = ${inner(k, x, .55, .03, a, 1.0)} | ${M(S.tiles ? 'tile' : 'oak', hex(S.tiles ? '#e8e8e2' : S.wainsCol), .55)}`);
      L.push(`rail${k} = ${inner(k, x, 1.07, .07, a, .06)} | ${S.tiles ? M('tile', [.3, .5, .45], .4) : OAK}`);
      if (!S.tiles) { const n = Math.floor(a / .9), pts = []; for (let i = 0; i < n; i++) pts.push(pos(k, -a / 2 + .45 + i * .9 + x, .55, -T / 2 - .06)); L.push(`panels${k} = ${bx(k, .7, .03, .6)} | add(${bx(k, .7, .03, .6)}, at=[${pts.slice(1).map(p => p).join(',')}].rel) | ${OAK2}`.replace(/\].rel/, ']')); L[L.length - 1] = `panels${k} = ${pts.map(p => `${bx(k, .7, .03, .6)} | move${p}`).join(' | add(')}${' )'.repeat(0)} | ${OAK2}`; L.pop(); pts.forEach((p, i) => L.push(`pan${k}${i} = ${bx(k, .7, .03, .6)} | move${p} | ${OAK2}`)); }
    }
    if (S.crown) L.push(`crown${k} = ${inner(k, x, h - .07, .14, a, .14)} | bevel(sharp,0.05) | ${TRIM}`);
  });
  for (let i = 0; i < S.beams; i++) L.push(`beam${i} = box(0.18,${f(d)},0.22) | move(${f(-w / 2 + w * (i + 1) / (S.beams + 1))},0,${f(h - .11)}) | ${OAK}`);
  for (let i = 0; i < S.pilasters; i++) { const x = -w / 2 + w * (i + 1) / (S.pilasters + 1); L.push(`pil${i} = box(0.45,0.16,${f(h)}) | add(box(0.6,0.22,0.25), at=[(0,0,${f(h / 2 - .12)}),(0,0,${f(-h / 2 + .12)})]) | move(${f(x)},${f(d / 2 - .08)},${f(h / 2)}) | ${TRIM}`); }
  if (S.pipes) { L.push(`pipes = cyl(0.09,${f(w)},axis=x) | add(cyl(0.06,${f(w)},axis=x), at=[(0,-0.3,0.05)]) | move(0,${f(d / 2 - .3)},${f(h - .25)}) | ${IRON}`); L.push(`duct = box(0.6,${f(d)},0.35) | move(${f(w / 2 - .6)},0,${f(h - .2)}) | ${STEEL}`); }
  // windows: frame + mullions + sky glass + sill; doors: frame + panelled leaf + knob
  S.wins.forEach((o, i) => {
    const p = (dx, dz, dy) => o.wall === 'B' ? `(${f(o.x + dx)},${f(d / 2 + dy)},${f(o.z + dz)})` : `(${f((o.wall === 'L' ? -1 : 1) * (w / 2 + dy))},${f(o.x + dx)},${f(o.z + dz)})`;
    L.push(`sky${i} = ${bx(o.wall, o.w, .03, o.h)} | move${p(0, 0, .05)} | ${M('skyglass', [.75, .85, .95], .1)}`);
    L.push(`wfr${i} = ${bx(o.wall, o.w + .2, .12, .1)} | move${p(0, -o.h / 2 - .05, -.06)} | add(${bx(o.wall, o.w + .2, .12, .1)} | move${p(0, o.h / 2 + .05, -.06)}) | add(${bx(o.wall, .08, .1, o.h)} | move${p(-o.w / 2, 0, -.04)}) | add(${bx(o.wall, .08, .1, o.h)} | move${p(o.w / 2, 0, -.04)}) | add(${bx(o.wall, .06, .06, o.h)} | move${p(0, 0, .02)}) | add(${bx(o.wall, o.w, .06, .05)} | move${p(0, o.h * .15, .02)}) | ${TRIM}`);
    L.push(`wsill${i} = ${bx(o.wall, o.w + .3, .28, .05)} | move${p(0, -o.h / 2 - .1, -.18)} | ${TRIM}`);
  });
  S.doors.forEach((o, i) => {
    const p = (dx, dz, dy) => o.wall === 'B' ? `(${f(o.x + dx)},${f(d / 2 + dy)},${f(dz)})` : `(${f((o.wall === 'L' ? -1 : 1) * (w / 2 + dy))},${f(o.x + dx)},${f(dz)})`;
    L.push(`dfr${i} = ${bx(o.wall, 1.25, .12, .12)} | move${p(0, 2.2, -.08)} | add(${bx(o.wall, .12, .12, 2.2)} | move${p(-.56, 1.1, -.08)}) | add(${bx(o.wall, .12, .12, 2.2)} | move${p(.56, 1.1, -.08)}) | ${OAK}`);
    L.push(`dleaf${i} = ${bx(o.wall, .95, .05, 2.1)} | move${p(0, 1.06, -.02)} | ${OAK2}`);
    L.push(`dknob${i} = sphere(0.035) | move${p(.36, 1.0, -.08)} | ${BRASS}`);
  });
  return L.join('\n') + '\n';
}
export const ROOMS = {
  kantor: { w: 6, d: 5, h: 3.2, beams: 3 },
  kantor12: { w: 9, d: 6, h: 3.4, beams: 3, wallCol: '#cfc6ac', wins: [{ wall: 'B', x: -2.5, w: 2.2, h: 1.9, z: 2.0 }], doors: [{ wall: 'R', x: -1.4 }] },
  lab: { w: 7, d: 6, h: 3.4, wall: 'plaster', wallCol: '#d8d6cc', tiles: true, floor: 'tile', floorCol: '#9a9a92', crown: false, beams: 0, wins: [{ wall: 'B', x: -1.6, w: 1.6, h: 1.8, z: 1.9 }, { wall: 'B', x: 1.6, w: 1.6, h: 1.8, z: 1.9 }], doors: [{ wall: 'R', x: -1.2 }] },
  aula: { w: 10, d: 8, h: 4.2, wallCol: '#cfc3a4', beams: 0, pilasters: 4, wins: [{ wall: 'B', x: -3, w: 1.5, h: 2.6, z: 2.3 }, { wall: 'B', x: 3, w: 1.5, h: 2.6, z: 2.3 }, { wall: 'L', x: 0, w: 1.5, h: 2.6, z: 2.3 }], doors: [{ wall: 'R', x: 1.5 }] },
  'aula-pers': { w: 12, d: 13, h: 4.6, wallCol: '#cbbf9f', beams: 0, pilasters: 0, wins: [{ wall: 'L', x: 1, w: 1.5, h: 2.8, z: 2.4 }, { wall: 'L', x: -3, w: 1.5, h: 2.8, z: 2.4 }, { wall: 'R', x: 1, w: 1.5, h: 2.8, z: 2.4 }], doors: [{ wall: 'R', x: -3.5 }] },
  'arsip-besar': { w: 26, d: 16, h: 5.2, wallCol: '#d2ccbe', wains: false, crown: true, pilasters: 6, wins: [], doors: [] },
  'kantor-lebar': { w: 12, d: 7, h: 3.4, beams: 4, wallCol: '#c4cbbd', wainsCol: '#4a3a2c', wins: [{ wall: 'B', x: -3, w: 2.0, h: 1.9, z: 2.0 }, { wall: 'B', x: 3.2, w: 2.0, h: 1.9, z: 2.0 }], doors: [{ wall: 'R', x: -1.5 }] },
  'aula-lebar': { w: 16, d: 13, h: 4.8, wallCol: '#cbbf9f', beams: 0, wins: [{ wall: 'L', x: 1, w: 1.5, h: 2.8, z: 2.5 }, { wall: 'L', x: -3, w: 1.5, h: 2.8, z: 2.5 }, { wall: 'R', x: 1, w: 1.5, h: 2.8, z: 2.5 }], doors: [{ wall: 'R', x: -3.5 }] },
  'ruang-perang': { w: 16, d: 12, h: 4.4, wallCol: '#b9ae94', wainsCol: '#4a3426', beams: 0, pilasters: 5, wins: [{ wall: 'L', x: -1, w: 1.4, h: 2.4, z: 2.4 }, { wall: 'L', x: 2.5, w: 1.4, h: 2.4, z: 2.4 }], doors: [{ wall: 'R', x: -2 }] },
  bunker: { w: 8, d: 7, h: 3.0, wall: 'concrete', wallCol: '#8d8a82', floor: 'concrete', floorCol: '#6e6c66', wains: false, crown: false, beams: 0, wins: [], doors: [{ wall: 'L', x: 1.5 }], pipes: true },
};

// Forma's add(x, at=[...]) places copies at positions in the CURRENT frame, so a move() must come after the adds.
function relAdds(line) {
  const parts = []; let d = 0, cur = '';
  for (let i = 0; i < line.length; i++) { const c = line[i]; if (c === '(' || c === '[') d++; if (c === ')' || c === ']') d--;
    if (d === 0 && line.startsWith(' | ', i)) { parts.push(cur); cur = ''; i += 2; continue; } cur += c; }
  parts.push(cur);
  const mi = parts.findIndex((x, k) => k > 0 && x.startsWith('move(')), la = parts.map((x, k) => x.startsWith('add(') ? k : -1).filter(k => k > mi).pop();
  if (mi > 0 && la > mi) { const [mv] = parts.splice(mi, 1); parts.splice(la, 0, mv); }
  return parts.join(' | ');
}
// ---- furniture (origin at floor centre, front = -y)
const P = {
  'meja-kantor': `top = box(1.6,0.8,0.05) | bevel(sharp,0.015) | move(0,0,0.76) | ${OAK}
peds = box(0.45,0.72,0.72) | move(-0.57,0,0.36) | add(box(0.45,0.72,0.72), at=[(1.14,0,0)]) | ${OAK}
drw = box(0.4,0.03,0.2) | array(3,(0,0,-0.23)) | move(-0.57,-0.37,0.6) | add(box(0.4,0.03,0.2) | array(3,(0,0,-0.23)), at=[(1.14,0,0)]) | ${OAK2}
pulls = box(0.1,0.03,0.02) | array(3,(0,0,-0.23)) | move(-0.57,-0.4,0.62) | add(box(0.1,0.03,0.02) | array(3,(0,0,-0.23)), at=[(1.14,0,0)]) | ${BRASS}
blot = box(0.6,0.4,0.01) | move(0,-0.05,0.79) | ${M('felt', [.18, .32, .22], .9)}
papers = box(0.22,0.3,0.03) | move(0.45,0.1,0.8) | ${M('paint', [.94, .92, .86], .8)}`,
  'kursi': `seat = box(0.48,0.46,0.05) | move(0,0,0.46) | ${OAK}
back = box(0.48,0.05,0.5) | move(0,0.21,0.75) | ${OAK}
legs = cyl(0.022,0.45) | move(-0.21,-0.2,0.22) | add(cyl(0.022,0.45), at=[(0.42,0,0),(0,0.4,0),(0.42,0.4,0)]) | ${OAK}`,
  'lemari-buku': `case = box(1.1,0.35,2.1) | cut(box(1.0,0.4,0.42), at=[(0,-0.05,-0.75),(0,-0.05,-0.27),(0,-0.05,0.21),(0,-0.05,0.69)]) | move(0,0,1.05) | ${OAK}
books = box(0.06,0.24,0.32) | array(11,(0.085,0,0)) | move(-0.45,0,0.46) | add(box(0.06,0.24,0.3) | array(10,(0.09,0,0)), at=[(0.01,0,0.47)]) | add(box(0.07,0.24,0.34) | array(9,(0.1,0,0)), at=[(0.02,0,0.96)]) | add(box(0.05,0.24,0.28) | array(12,(0.075,0,0)), at=[(0,0,1.43)]) | ${M('books', [.55, .2, .16], .8)}
books2 = box(0.06,0.24,0.3) | array(5,(0.17,0,0)) | move(-0.4,0,0.45) | add(box(0.06,0.24,0.33) | array(4,(0.2,0,0)), at=[(0.05,0,0.96)]) | ${M('books', [.2, .3, .45], .8)}`,
  'arsip': `body = box(0.5,0.6,1.3) | bevel(vertical,0.02) | move(0,0,0.65) | ${STEEL}
fronts = box(0.44,0.02,0.27) | array(4,(0,0,0.31)) | move(0,-0.31,0.2) | ${M('iron', [.38, .42, .38], .5, .5)}
handles = box(0.12,0.03,0.025) | array(4,(0,0,0.31)) | move(0,-0.33,0.28) | ${BRASS}`,
  'mesin-tik': `body = box(0.42,0.32,0.12) | bevel(sharp,0.03) | move(0,0,0.06) | ${BLACK}
roller = cyl(0.035,0.5,axis=x) | move(0,0.12,0.16) | ${BLACK}
keys = box(0.025,0.025,0.015) | array(10,(0.033,0,0)) | move(-0.15,-0.1,0.13) | add(box(0.025,0.025,0.015) | array(10,(0.033,0,0)), at=[(0.01,0.04,0.01),(0.02,0.08,0.02)]) | ${M('paint', [.85, .85, .8], .5)}
paper = box(0.22,0.01,0.2) | move(0,0.14,0.27) | ${M('paint', [.95, .94, .9], .8)}`,
  'telepon': `base = box(0.16,0.2,0.06) | bevel(sharp,0.015) | move(0,0,0.03) | ${BLACK}
dial = cyl(0.05,0.01) | move(0,-0.03,0.065) | ${M('paint', [.85, .85, .8], .5)}
hand = cyl(0.022,0.22,axis=x) | move(0,0.05,0.1) | add(sphere(0.035), at=[(-0.11,0,0),(0.11,0,0)]) | ${BLACK}`,
  'lampu-meja': `base = cyl(0.09,0.025) | move(0,0,0.012) | ${BRASS}
stem = cyl(0.012,0.38) | move(0,0,0.2) | ${BRASS}
shade = cone(0.06,0.16,0.14) | rot(0,25,0) | move(0.05,0,0.4) | ${M('green', [.12, .4, .25], .3, .4)}`,
  'lampu-gantung': `cord = cyl(0.008,0.8) | move(0,0,-0.4) | ${BLACK}
shade = cone(0.05,0.3,0.2) | move(0,0,-0.88) | ${M('green', [.14, .3, .22], .35, .2)}
bulb = sphere(0.05) | move(0,0,-0.96) | ${M('skyglass', [1, .9, .7], .2)}`,
  'peta-dinding': `frame = box(1.4,0.04,0.95) | ${M('oak', [.25, .15, .08], .5)}
map = box(1.28,0.02,0.83) | move(0,-0.02,0) | ${M('canvas', [.85, .8, .62], .9)}
land = box(0.5,0.01,0.3) | move(-0.2,-0.035,0.1) | add(box(0.35,0.01,0.25), at=[(0.55,0,-0.25)]) | ${M('canvas', [.55, .68, .45], .9)}`,
  'jam-dinding': `face = cyl(0.18,0.05,axis=y) | ${M('paint', [.94, .92, .86], .4)}
rim = torus(0.18,0.02) | rot(90,0,0) | move(0,-0.03,0) | ${BRASS}
hands = box(0.01,0.01,0.13) | move(0,-0.04,0.05) | add(box(0.1,0.01,0.01), at=[(0.04,0,-0.05)]) | ${BLACK}`,
  'karpet': `rug = box(2.6,1.8,0.012) | move(0,0,0.006) | ${M('rug', [.5, .16, .13], .95)}
border = box(2.4,1.6,0.004) | move(0,0,0.013) | ${M('rug', [.28, .12, .1], .95)}
inner = box(2.0,1.2,0.004) | move(0,0,0.016) | ${M('rug', [.55, .2, .14], .95)}`,
  'gantungan': `pole = cyl(0.025,1.8) | move(0,0,0.9) | add(cyl(0.18,0.03), at=[(0,0,-0.89)]) | ${OAK}
pegs = cyl(0.012,0.3,axis=x) | rot(0,30,0) | move(0.1,0,1.7) | add(cyl(0.012,0.3,axis=x) | rot(0,-30,0), at=[(-0.2,0,0)]) | ${OAK}
coat = box(0.4,0.12,0.9) | move(0.08,-0.05,1.2) | ${M('canvas', [.35, .32, .22], .9)}`,
  'papan-tulis': `board = box(2.2,0.05,1.2) | move(0,0,1.5) | ${M('green', [.12, .22, .18], .85)}
frame = box(2.3,0.07,0.08) | move(0,0,0.9) | add(box(2.3,0.07,0.08), at=[(0,0,1.2)]) | add(box(0.08,0.07,1.25), at=[(-1.12,0,0.6),(1.12,0,0.6)]) | ${OAK}
tray = box(2.2,0.15,0.03) | move(0,-0.08,0.88) | ${OAK}
legs = box(0.06,0.5,2.2) | move(-1.2,0,1.1) | add(box(0.06,0.5,2.2), at=[(2.4,0,0)]) | ${OAK}`,
  'meja-lab': `top = box(2.2,0.8,0.06) | move(0,0,0.92) | ${M('black', [.12, .12, .13], .3, .1)}
cab = box(2.1,0.72,0.88) | move(0,0,0.44) | ${M('paint', [.72, .7, .62], .6)}
doors = box(0.48,0.02,0.7) | array(4,(0.52,0,0)) | move(-0.78,-0.37,0.45) | ${M('paint', [.62, .6, .52], .6)}
flasks = cone(0.08,0.02,0.18) | move(-0.6,0,1.04) | add(cone(0.06,0.015,0.14), at=[(0.25,0.1,-0.02)]) | add(cyl(0.035,0.2), at=[(0.6,-0.1,0.0),(0.68,-0.1,0.0),(0.76,-0.1,0.0)]) | ${M('glass', [.6, .8, .75], .05, .1)}
burner = cyl(0.03,0.15) | move(0.2,0.15,1.03) | ${BRASS}
rack = box(0.3,0.08,0.02) | move(0.68,-0.1,1.0) | ${OAK}`,
  'rak-besi': `posts = box(0.04,0.04,2.0) | move(-0.6,-0.25,1.0) | add(box(0.04,0.04,2.0), at=[(1.2,0,0),(0,0.5,0),(1.2,0.5,0)]) | ${STEEL}
shelves = box(1.24,0.54,0.03) | array(4,(0,0,0.6)) | move(0,0,0.2) | ${STEEL}
boxes = box(0.4,0.4,0.3) | move(-0.35,0,0.37) | add(box(0.45,0.4,0.35), at=[(0.6,0,0.02),(0.2,0,0.6),(-0.1,0,1.2)]) | ${M('canvas', [.6, .48, .32], .9)}`,
  'meja-rapat': `top = box(3.2,1.2,0.06) | bevel(sharp,0.02) | move(0,0,0.76) | ${OAK}
legs = box(0.1,0.1,0.73) | move(-1.4,-0.45,0.36) | add(box(0.1,0.1,0.73), at=[(2.8,0,0),(0,0.9,0),(2.8,0.9,0)]) | ${OAK}
papers = box(0.22,0.3,0.01) | array(4,(0.75,0,0)) | move(-1.1,-0.35,0.8) | ${M('paint', [.94, .92, .86], .8)}`,
  'podium': `body = box(0.7,0.5,1.1) | bevel(vertical,0.04) | move(0,0,0.55) | ${OAK}
top = box(0.8,0.6,0.06) | rot(-15,0,0) | move(0,0,1.15) | ${OAK2}
mic = cyl(0.008,0.3) | rot(-20,0,0) | move(0,-0.2,1.32) | add(sphere(0.035), at=[(0,-0.05,0.15)]) | ${BLACK}`,
  'radio': `case = box(0.6,0.35,0.42) | bevel(sharp,0.03) | move(0,0,0.21) | ${OAK}
grill = box(0.32,0.02,0.22) | move(-0.08,-0.18,0.24) | ${M('canvas', [.6, .52, .38], .9)}
dial = cyl(0.06,0.02,axis=y) | move(0.18,-0.18,0.26) | ${M('paint', [.9, .82, .6], .4)}
knobs = cyl(0.025,0.03,axis=y) | move(0.12,-0.19,0.1) | add(cyl(0.025,0.03,axis=y), at=[(0.12,0,0)]) | ${BLACK}`,
  'peti': `body = box(0.9,0.45,0.35) | bevel(sharp,0.01) | move(0,0,0.175) | ${M('planks', [.42, .33, .2], .85)}
lid = box(0.92,0.47,0.04) | move(0,0,0.37) | ${M('planks', [.36, .28, .17], .85)}
bat = box(0.05,0.48,0.02) | array(3,(0.35,0,0)) | move(-0.35,0,0.4) | ${M('planks', [.3, .23, .14], .85)}`,
  'sofa': `base = box(1.9,0.85,0.42) | bevel(all,0.06) | move(0,0,0.21) | ${M('canvas', [.42, .2, .16], .9)}
back = box(1.9,0.22,0.5) | bevel(all,0.06) | move(0,0.32,0.62) | ${M('canvas', [.42, .2, .16], .9)}
arms = box(0.22,0.85,0.3) | bevel(all,0.05) | move(-0.85,0,0.55) | add(box(0.22,0.85,0.3) | bevel(all,0.05), at=[(1.7,0,0)]) | ${M('canvas', [.38, .18, .14], .9)}
cush = box(0.85,0.7,0.12) | bevel(all,0.04) | move(-0.43,-0.05,0.48) | add(box(0.85,0.7,0.12) | bevel(all,0.04), at=[(0.86,0,0)]) | ${M('canvas', [.46, .22, .17], .9)}`,
};
// ---- perabot detail (Des 2026): menimpa versi kotak di atas. Detail bisa dihitung; tulisan/angka ditempel engine (FORMA_HIAS di motion/kit/forma.js),
//      jadi posisi permukaan bertulisan (piringan telepon, tuts mesin tik, kertas, piringan radio, laci arsip) jangan digeser tanpa menyesuaikan FORMA_HIAS.
const CREAM = M('plate', [.86, .82, .7], .45), RUBBER = M('rubber', [.03, .03, .03], .9), CHROME = M('chrome', [.7, .72, .74], .25, 1), FELT = M('felt', [.3, .3, .32], .95);
const pos3 = a => `[${a.map(p => `(${p.map(f).join(',')})`).join(',')}]`;
const P_DETAIL = {
  // telepon meja 40-an: piringan 10 lubang (angka = stiker), penahan jari, garpu gagang 2, gagang berbentuk (corong dengar + bicara), kabel kain, pelat nomor depan
  'telepon': [
    `base = box(0.17,0.21,0.05) | bevel(all,0.014,segs=3) | move(0,0,0.03) | ${BLACK}`,
    `foot = box(0.182,0.222,0.008) | bevel(vertical,0.016,segs=2) | move(0,0,0.004) | ${RUBBER}`,
    `dial = cyl(0.05,0.01,segs=48) | cut(cyl(0.0088,0.03,segs=20,at=${pos3([...Array(10)].map((_, d) => { const a = (30 + d * 30) / 57.2958; return [.034 * Math.cos(a), -.034 * Math.sin(a), 0]; }))})) | move(0,-0.03,0.065) | ${BLACK}`,
    `dialring = torus(0.051,0.0025,segs=48) | move(0,-0.03,0.07) | ${CHROME}`,
    `dialstop = box(0.004,0.012,0.006) | rot(0,0,25) | move(0.042,-0.05,0.073) | ${CHROME}`,
    `cradle = box(0.022,0.03,0.05,at=[(-0.068,0.05,0.075),(0.068,0.05,0.075)]) | cut(box(0.03,0.04,0.02,at=[(-0.068,0.05,0.098),(0.068,0.05,0.098)])) | ${BLACK}`,
    `handle = cyl(0.012,0.15,axis=x,segs=20) | move(0,0.05,0.112) | ${BLACK}`,
    `necks = cyl(0.013,0.032,segs=20) | rot(0,-35,0) | move(-0.082,0.05,0.1) | ${BLACK}`,
    `necks2 = cyl(0.013,0.032,segs=20) | rot(0,35,0) | move(0.082,0.05,0.1) | ${BLACK}`,
    `ear = revolve([(0.0,0.0),(0.03,0.0),(0.032,0.006),(0.026,0.024),(0.012,0.03),(0.0,0.03)],segs=36) | move(-0.1,0.05,0.062) | ${BLACK}`,
    `mouth = revolve([(0.0,0.0),(0.028,0.0),(0.03,0.006),(0.024,0.022),(0.012,0.028),(0.0,0.028)],segs=36) | move(0.1,0.05,0.064) | ${BLACK}`,
    `earholes = cyl(0.0022,0.004,segs=8,at=${pos3([[0, 0, 0], ...[...Array(6)].map((_, k) => [.012 * Math.cos(k * 1.047), .012 * Math.sin(k * 1.047), 0])])}) | move(-0.1,0.05,0.0615) | ${M('black', [.01, .01, .01], .8)}`,
    `cord = tube([(0.0,0.105,0.02),(0.03,0.13,0.012),(0.07,0.15,0.008),(0.11,0.15,0.008),(0.14,0.13,0.01),(0.16,0.1,0.02),(0.165,0.075,0.04),(0.15,0.055,0.058),(0.122,0.05,0.07)], r=0.0035) | ${M('canvas', [.15, .12, .1], .9)}`,
    `numplate = box(0.05,0.003,0.016) | bevel(vertical,0.002) | move(0,-0.106,0.028) | ${CREAM}`,
    `numring = box(0.056,0.002,0.022) | cut(box(0.05,0.01,0.016)) | move(0,-0.1075,0.028) | ${CHROME}`].join('\n'),
  // radio meja nisan (tombstone) 40-an: lengkung atas, kisi kain + 7 bilah kayu berukir, bingkai, piringan skala (angka = stiker), 3 kenop bergerigi, alas & kaki
  'radio': [
    `case = cyl(0.17,0.24,axis=y,segs=56,at=(0,0,0.28)) | add(box(0.34,0.24,0.26,at=(0,0,0.15))) | cut(cyl(0.125,0.03,axis=y,segs=48,at=(0,-0.12,0.31))) | ${OAK}`,
    `plinth = box(0.37,0.26,0.022) | bevel(top_rim,0.008) | move(0,0,0.011) | ${OAK2}`,
    `feet = box(0.05,0.05,0.008,at=[(-0.15,-0.1,-0.004),(0.15,-0.1,-0.004),(-0.15,0.1,-0.004),(0.15,0.1,-0.004)]) | ${RUBBER}`,
    `cloth = cyl(0.126,0.004,axis=y,segs=48) | move(0,-0.104,0.31) | ${M('canvas', [.55, .46, .32], .95)}`,
    `frets = box(0.014,0.024,0.3,at=${pos3([-.09, -.06, -.03, 0, .03, .06, .09].map(x => [x, -.112, .31]))}) | intersect(cyl(0.126,0.04,axis=y,segs=48,at=(0,-0.112,0.31))) | ${OAK2}`,
    `fretarch = torus(0.126,0.007,segs=48) | rot(90,0,0) | move(0,-0.121,0.31) | ${OAK2}`,
    `inlay = torus(0.163,0.003,segs=56) | rot(90,0,0) | intersect(box(0.4,0.02,0.2,at=(0,0,0.1))) | move(0,-0.121,0.28) | ${M('oak2', [.7, .55, .32], .5)}`,
    `dialface = cyl(0.042,0.006,axis=y,segs=40) | move(0,-0.123,0.115) | ${CREAM}`,
    `dialbezel = torus(0.045,0.004,segs=40) | rot(90,0,0) | move(0,-0.124,0.115) | ${BRASS}`,
    `knobs = cyl(0.02,0.022,axis=y,segs=18,at=[(-0.11,-0.131,0.07),(0.11,-0.131,0.07),(0,-0.131,0.045)]) | ${BLACK}`,
    `knobcaps = cyl(0.012,0.006,axis=y,segs=18,at=[(-0.11,-0.144,0.07),(0.11,-0.144,0.07),(0,-0.144,0.045)]) | ${BRASS}`].join('\n'),
  // kursi kantor kayu: dudukan berlekuk, 4 kaki + 6 palang, 2 tiang punggung, sandaran atas melengkung, palang tengah, 3 bilah
  'kursi': [
    `seat = box(0.46,0.44,0.035) | bevel(all,0.012,segs=2) | move(0,0,0.455) | ${OAK}`,
    `legs = cyl(0.018,0.44,segs=14,at=[(-0.2,-0.18,0.22),(0.2,-0.18,0.22)]) | add(box(0.034,0.034,0.94,at=[(-0.2,0.19,0.47),(0.2,0.19,0.47)])) | ${OAK}`,
    `rungs = cyl(0.009,0.38,axis=x,segs=10,at=[(0,-0.18,0.16),(0,0.19,0.16),(0,0.005,0.12)]) | add(cyl(0.009,0.36,axis=y,segs=10,at=[(-0.2,0.005,0.2),(0.2,0.005,0.2)])) | ${OAK2}`,
    `toprail = box(0.46,0.03,0.085) | bevel(all,0.01,segs=2) | move(0,0.2,0.89) | ${OAK}`,
    `midrail = box(0.4,0.022,0.035) | move(0,0.195,0.57) | ${OAK}`,
    `slats = box(0.05,0.014,0.27,at=[(-0.1,0.195,0.72),(0,0.195,0.72),(0.1,0.195,0.72)]) | ${OAK2}`,
    `apron = box(0.42,0.02,0.05,at=[(0,-0.2,0.415),(0,0.18,0.415)]) | add(box(0.02,0.36,0.05,at=[(-0.21,0,0.415),(0.21,0,0.415)])) | ${OAK}`].join('\n'),
  // lampu meja bankir: alas kuningan berundak, tiang, lengan, kap kaca hijau setengah silinder bertutup ujung, bohlam, rantai tarik 9 butir
  'lampu-meja': [
    `base = box(0.2,0.13,0.018) | bevel(all,0.006,segs=2) | move(0,0,0.009) | add(box(0.15,0.09,0.012) | bevel(top_rim,0.004) | move(0,0.0,0.024)) | ${BRASS}`,
    `stem = cyl(0.008,0.25,segs=16) | move(0,0.03,0.155) | ${BRASS}`,
    `arm = box(0.012,0.05,0.012) | move(0,0.008,0.28) | ${BRASS}`,
    `shade = pipe(0.066,0.06,0.27,axis=x,segs=40) | intersect(box(0.3,0.2,0.1,at=(0,0,0.05))) | add(cyl(0.066,0.005,axis=x,segs=40,at=[(-0.135,0,0),(0.135,0,0)]) | intersect(box(0.3,0.2,0.1,at=(0,0,0.05)))) | rot(-14,0,0) | move(0,-0.02,0.272) | ${M('green', [.08, .32, .18], .15, .3)}`,
    `bulb = sphere(0.022,segs=16) | move(0,-0.02,0.262) | ${M('skyglass', [1, .9, .7], .2)}`,
    `chain = sphere(0.0028,segs=8,at=${pos3([...Array(9)].map((_, k) => [.06, -.062, .262 - k * .007]))}) | add(cyl(0.005,0.012,segs=10,at=(0.06,-0.062,0.196))) | ${BRASS}`].join('\n'),
  // meja kantor: daun bertepi, 2 lemari laci (3 laci + pelat kunci), laci tengah, panel belakang, alas tendang, blotter berujung kulit, kertas (stiker ketikan)
  'meja-kantor': [
    `top = box(1.6,0.8,0.05) | bevel(sharp,0.015) | move(0,0,0.76) | ${OAK}`,
    `edge = box(1.62,0.82,0.02) | bevel(all,0.008) | move(0,0,0.725) | ${OAK2}`,
    `peds = box(0.45,0.72,0.66,at=[(-0.57,0,0.39),(0.57,0,0.39)]) | ${OAK}`,
    `kick = box(0.43,0.7,0.06,at=[(-0.57,0.01,0.03),(0.57,0.01,0.03)]) | ${M('oak', [.2, .12, .07], .6)}`,
    `drw = box(0.4,0.03,0.19,at=${pos3([-.57, .57].flatMap(x => [.6, .38, .16].map(z => [x, -.37, z + .02])))}) | bevel(vertical,0.006) | ${OAK2}`,
    `drwc = box(0.6,0.03,0.07) | bevel(vertical,0.006) | move(0,-0.37,0.69) | ${OAK2}`,
    `back = box(0.7,0.02,0.56) | move(0,0.36,0.44) | ${OAK}`,
    `pulls = box(0.1,0.02,0.018,at=${pos3([...[-.57, .57].flatMap(x => [.6, .38, .16].map(z => [x, -.392, z + .05])), [0, -.392, .69]])}) | bevel(all,0.005) | ${BRASS}`,
    `locks = cyl(0.009,0.006,axis=y,segs=16,at=${pos3([[-.57, -.388, .69], [.57, -.388, .69], [.15, -.388, .69]])}) | ${BRASS}`,
    `blot = box(0.6,0.4,0.008) | move(0,-0.05,0.789) | ${M('felt', [.18, .32, .22], .9)}`,
    `blotends = box(0.05,0.4,0.012,at=[(-0.3,-0.05,0.79),(0.3,-0.05,0.79)]) | ${M('rug', [.3, .14, .08], .6)}`,
    `papers = box(0.22,0.3,0.03) | move(0.45,0.1,0.8) | ${M('paint', [.94, .92, .86], .8)}`].join('\n'),
  // sofa chesterfield: lengan menggulung, 2 baris kancing (punggung 2 × 9, lengan 2 × 3), 2 bantal, kaki bubut
  'sofa': [
    `base = box(1.9,0.85,0.36) | bevel(all,0.05) | move(0,0,0.25) | ${M('canvas', [.42, .2, .16], .9)}`,
    `back = box(1.9,0.22,0.5) | bevel(all,0.06) | move(0,0.32,0.62) | ${M('canvas', [.42, .2, .16], .9)}`,
    `arms = box(0.22,0.85,0.3,at=[(-0.85,0,0.52),(0.85,0,0.52)]) | add(cyl(0.13,0.87,axis=y,segs=28,at=[(-0.87,0,0.66),(0.87,0,0.66)])) | ${M('canvas', [.38, .18, .14], .9)}`,
    `cush = box(0.85,0.7,0.12,at=[(-0.43,-0.05,0.49),(0.43,-0.05,0.49)]) | bevel(all,0.04) | ${M('canvas', [.46, .22, .17], .9)}`,
    `buttons = sphere(0.011,segs=8,at=${pos3([[.66, .7], [.82, .55]].flatMap(([z, dx], r) => [...Array(9)].map((_, i) => [-.8 + i * .2 + (r ? .1 : 0) * (i < 8 ? 1 : 0), .205, z])).concat([-1, 1].flatMap(s => [-.25, 0, .25].map(y => [s * .87, y, .8]))))}) | ${M('canvas', [.3, .14, .1], .8)}`,
    `feet = cyl(0.035,0.07,segs=14,at=[(-0.85,-0.36,0.035),(0.85,-0.36,0.035),(-0.85,0.36,0.035),(0.85,0.36,0.035)]) | ${M('oak', [.2, .12, .07], .5)}`].join('\n'),
  // mesin tik 40-an: 30 tuts bulat bertangkai (huruf = stiker), tuts spasi, keranjang 24 batang huruf, 2 gulungan pita, rol + 2 kenop, tuas balik, penjepit kertas, kertas (ketikan = stiker)
  'mesin-tik': [
    `body = box(0.42,0.32,0.12) | bevel(sharp,0.03) | move(0,0,0.06) | ${BLACK}`,
    `deck = box(0.38,0.12,0.03) | bevel(sharp,0.01) | rot(-12,0,0) | move(0,-0.06,0.12) | ${BLACK}`,
    `stems = cyl(0.0028,0.03,segs=8,at=${pos3([0, 1, 2].flatMap(r => [...Array(10)].map((_, i) => [-.15 + .033 * i + .01 * r, -.1 + .04 * r, .118 + .01 * r])))}) | ${CHROME}`,
    `keys = cyl(0.0118,0.005,segs=20,at=${pos3([0, 1, 2].flatMap(r => [...Array(10)].map((_, i) => [-.15 + .033 * i + .01 * r, -.1 + .04 * r, .135 + .01 * r])))}) | ${M('paint', [.85, .85, .8], .5)}`,
    `keyrims = torus(0.0122,0.0014,segs=20,at=${pos3([0, 1, 2].flatMap(r => [...Array(10)].map((_, i) => [-.15 + .033 * i + .01 * r, -.1 + .04 * r, .136 + .01 * r])))}) | ${CHROME}`,
    `space = box(0.2,0.016,0.008) | bevel(all,0.003) | move(0,-0.135,0.122) | ${CHROME}`,
    ...[...Array(24)].map((_, i) => { const a = -66 + i * 132 / 23; return `tb${i} = box(0.0022,0.05,0.0018) | move(0,0.025,0) | rot(28,0,${f(a)}) | move(0,0.03,0.128) | ${CHROME}`; }),
    `basket = arc_tube(center=(0,0.03,0.128), rx=0.065, rz=0.03, start=-90, end=90, r=0.003) | rot(90,0,0) | ${CHROME}`,
    `spools = cyl(0.03,0.012,segs=28,at=[(-0.165,0.1,0.126),(0.165,0.1,0.126)]) | ${CHROME}`,
    `ribbon = cyl(0.02,0.008,segs=24,at=[(-0.165,0.1,0.134),(0.165,0.1,0.134)]) | ${M('black', [.06, .04, .04], .6)}`,
    `roller = cyl(0.035,0.5,axis=x,segs=32) | move(0,0.12,0.16) | ${BLACK}`,
    `knobs = cyl(0.026,0.03,axis=x,segs=20,at=[(-0.265,0.12,0.16),(0.265,0.12,0.16)]) | ${BLACK}`,
    `rail = box(0.52,0.05,0.018) | move(0,0.13,0.125) | ${CHROME}`,
    `bail = cyl(0.0025,0.26,axis=x,segs=8,at=(0,0.086,0.18)) | add(cyl(0.008,0.012,axis=x,segs=14,at=[(-0.06,0.086,0.18),(0.06,0.086,0.18)])) | ${CHROME}`,
    `lever = tube([(-0.24,0.11,0.17),(-0.27,0.06,0.2),(-0.3,0.0,0.215)], r=0.005) | ${CHROME}`,
    `paper = box(0.22,0.01,0.2) | move(0,0.14,0.27) | ${M('paint', [.95, .94, .9], .8)}`].join('\n'),
};
P_DETAIL['papan-tulis'] = P['papan-tulis'] + `\nchalk = cyl(0.0055,0.07,axis=x,segs=10,at=[(-0.6,-0.1,0.907),(-0.48,-0.11,0.907),(0.3,-0.1,0.907)]) | ${M('paint', [.95, .95, .92], .9)}
eraser = box(0.13,0.05,0.025,at=(0.65,-0.09,0.91)) | ${OAK2}
eraserfelt = box(0.13,0.05,0.012,at=(0.65,-0.09,0.892)) | ${FELT}`;
P_DETAIL['arsip'] = P['arsip'] + `\nholders = box(0.098,0.005,0.047,at=${pos3([0, 1, 2, 3].map(k => [0, -.3215, .23 + .31 * k]))}) | cut(box(0.088,0.02,0.039,at=${pos3([0, 1, 2, 3].map(k => [0, -.3215, .23 + .31 * k]))})) | ${BRASS}
latches = box(0.04,0.012,0.01,at=${pos3([0, 1, 2, 3].map(k => [0, -.342, .265 + .31 * k]))}) | ${BRASS}
grooves = box(0.46,0.006,0.008,at=${pos3([0, 1, 2, 3].map(k => [0, -.3, .348 + .31 * k]))}) | ${BLACK}`;
Object.assign(P, P_DETAIL);
if (import.meta.url === `file://${process.argv[1]}`) {
  for (const [k, s] of Object.entries(ROOMS)) fs.writeFileSync(`${OUT}/ruang-${k}.forma`, `# Kit ruangan YT-Perang — "${k}" (dibuat oleh tools/forma/kit-ruang.mjs)\n` + room(s));
  for (const [k, s] of Object.entries(P)) fs.writeFileSync(`${OUT}/perabot-${k}.forma`, `# Perabot YT-Perang — "${k}" (dibuat oleh tools/forma/kit-ruang.mjs)\n` + s.split('\n').map(relAdds).join('\n') + '\n');
  console.log('✔', Object.keys(ROOMS).length, 'ruangan +', Object.keys(P).length, 'perabot →', OUT);
}
export { room };
