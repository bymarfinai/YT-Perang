// Kit fasad: generates Forma scripts for detailed buildings (real metres).
// Frame: x = facade width, y = depth (FRONT face at y = -D/2), z = up. In the engine the front faces +z.
// Material names are the contract with formaActor() in the engine (plaster, stone, brick, tiles, shingle,
// siding, planks, wood, paint, glass, shutter, door, zinc, iron, concrete, canvas): it textures by name.
// Usage: node tools/forma/kit-fasad.mjs  → assets/forma/src/fasad-*.forma
import fs from 'node:fs';
const OUT = 'assets/forma/src';
fs.mkdirSync(OUT, { recursive: true });
const f = n => +n.toFixed(3);
const M = (name, c, r = .8, m = 0) => `mat("${name}", color=(${c.map(f).join(',')}), roughness=${r}, metallic=${m})`;
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);

function building(o) {
  const S = Object.assign({
    bays: 3, bayW: 2.4, floors: 3, floorH: 3.3, groundH: 3.6, depth: 9, sideBays: 3,
    wall: 'plaster', wallCol: '#dccdae', trimCol: '#b9b2a4', frameCol: '#efece4', shutterCol: '#3c5a46',
    roof: 'gable', roofCol: '#7a3424', roofMat: 'tiles', pitch: .9, overhang: .45,
    shutters: true, quoins: true, bands: true, cornice: true, plinth: true, dormers: 0, chimney: true,
    winW: 1.15, winH: 1.7, doorBay: null, arch: true, porch: null, shop: false, stepGable: false,
    siding: false, lowWin: false, parapet: false
  }, o);
  const W = S.bays * S.bayW + .6, D = S.depth, H = S.groundH + (S.floors - 1) * S.floorH;
  const yF = -D / 2, L = [];
  const wallM = M(S.wall, hex(S.wallCol), .9), trimM = M('stone', hex(S.trimCol), .85), frM = M('paint', hex(S.frameCol), .6);
  const door = S.doorBay ?? Math.floor(S.bays / 2);
  const bx = i => -W / 2 + .3 + S.bayW * (i + .5);
  // ---- openings: [x, y, zc, w, h, face] face: 'F' front, 'L'/'R' sides
  const ops = [];
  for (let fl = 0; fl < S.floors; fl++) {
    const z0 = fl === 0 ? 0 : S.groundH + (fl - 1) * S.floorH;
    const fh = fl === 0 ? S.groundH : S.floorH;
    const wh = S.lowWin ? S.winH * .55 : S.winH;
    for (let i = 0; i < S.bays; i++) {
      if (fl === 0 && i === door) { ops.push({ x: bx(i), z: 1.3, w: 1.3, h: 2.6, face: 'F', door: true }); continue; }
      if (fl === 0 && S.shop) { ops.push({ x: bx(i), z: 1.55, w: S.bayW - .35, h: 2.4, face: 'F', shop: true }); continue; }
      ops.push({ x: bx(i), z: z0 + fh * .52, w: S.winW, h: wh, face: 'F' });
    }
    if (S.sideBays) for (let j = 0; j < S.sideBays; j++) {
      const yy = -D / 2 + D * (j + .5) / S.sideBays;
      ops.push({ x: -W / 2, y: yy, z: z0 + fh * .52, w: S.winW * .9, h: wh, face: 'L' });
      ops.push({ x: W / 2, y: yy, z: z0 + fh * .52, w: S.winW * .9, h: wh, face: 'R' });
    }
  }
  // ---- walls with recessed openings (0.32 m reveal)
  L.push(`_w = box(${f(W)},${f(D)},${f(H)}) | align_z0(0)`);
  const cutF = ops.filter(o => o.face === 'F').map(o => `(${f(o.x)},${f(yF + .16)},${f(o.z)})`);
  ops.filter(o => o.face === 'F').forEach(o => L.push(`_w = _w | cut(box(${f(o.w)},0.34,${f(o.h)}), at=[(${f(o.x)},${f(yF + .16)},${f(o.z)})])`));
  ops.filter(o => o.face !== 'F').forEach(o => L.push(`_w = _w | cut(box(0.34,${f(o.w)},${f(o.h)}), at=[(${f(o.x + (o.face === 'L' ? .16 : -.16))},${f(o.y)},${f(o.z)})])`));
  L.push(`walls = _w | ${wallM}`);
  if (S.siding) {   // horizontal clapboards proud of the wall
    const n = Math.floor(H / .22);
    L.push(`siding = box(${f(W + .04)},0.03,0.05) | array(${n},(0,0,0.22)) | move(0,${f(yF - .015)},0.3) | ${M('siding', hex(S.wallCol), .85)}`);
  }
  if (S.plinth) L.push(`plinth = box(${f(W + .24)},${f(D + .24)},0.75) | bevel(vertical,0.04) | align_z0(0) | ${M('stone', [.5, .49, .46], .9)}`);
  if (S.bands) for (let fl = 1; fl < S.floors; fl++) {
    const z = S.groundH + (fl - 1) * S.floorH - .05;
    L.push(`band${fl} = box(${f(W + .14)},${f(D + .14)},0.2) | bevel(sharp,0.04) | move(0,0,${f(z)}) | ${trimM}`);
  }
  if (S.cornice && !S.stepGable) L.push(`cornice = box(${f(W + .5)},${f(D + .5)},0.34) | bevel(sharp,0.1,segs=2) | move(0,0,${f(H - .08)}) | ${trimM}`);
  if (S.quoins) {
    const q = []; for (let k = 0; k < Math.floor((H - 1) / .9); k++) { const z = 1.1 + k * .9; for (const sx of [-1, 1]) q.push(`(${f(sx * (W / 2 - .2))},${f(yF - .02)},${f(z)})`); }
    L.push(`quoins = box(0.5,0.1,0.4) | bevel(sharp,0.03) | add(box(0.5,0.1,0.4) | bevel(sharp,0.03), at=[${q.join(',')}]) | ${trimM}`);
  }
  // ---- joinery per opening
  ops.forEach((o, k) => {
    const front = o.face === 'F', sx = o.face === 'L' ? -1 : 1;
    const P = (dx, dy, dz) => front ? `(${f(o.x + dx)},${f(yF + dy)},${f(o.z + dz)})` : `(${f(o.x - sx * dy)},${f(o.y + dx)},${f(o.z + dz)})`;
    const R = (dx, dy, dz) => front ? `(${f(dx)},${f(dy)},${f(dz)})` : `(${f(-sx * dy)},${f(dx)},${f(dz)})`;
    const B = (w, d, h) => front ? `box(${f(w)},${f(d)},${f(h)})` : `box(${f(d)},${f(w)},${f(h)})`;
    if (o.door) {
      L.push(`door${k} = ${B(o.w - .06, .07, o.h - .04)} | add(${B(.42, .04, .75)}, at=[${R(-.3, .25, .5)},${R(.3, .25, .5)},${R(-.3, .25, -.45)},${R(.3, .25, -.45)}].map0) | move(0,0,0) | ${M('door', [.36, .18, .12], .5)}`.replace('.map0', ''));
      L[L.length - 1] = `door${k} = ${B(o.w - .06, .07, o.h - .04)} | move${P(0, .3, 0)} | ${M('door', [.36, .18, .12], .5)}`;
      L.push(`dpan${k} = ${B(.42, .03, .72)} | add(${B(.42, .03, .72)}, at=[${R(.3, .25, .45)},${R(-.3, .25, -.45)},${R(.3, .25, -.45)}]) | move${P(-.3, .25, .45)} | ${M('door', [.3, .15, .1], .5)}`);
      L.push(`knob${k} = sphere(0.04) | move${P(.42, .22, -.1)} | ${M('iron', [.7, .58, .3], .3, .8)}`);
      if (S.arch) L.push(`arch${k} = cyl(${f(o.w / 2 + .22)},0.24,axis=y) | cut(cyl(${f(o.w / 2)},0.5,axis=y)) | cut(box(4,1,2), at=[(0,0,-1)]) | move${P(0, -.06, o.h / 2)} | ${trimM}`);
      else L.push(`lint${k} = ${B(o.w + .3, .14, .26)} | move${P(0, -.05, o.h / 2 + .13)} | ${trimM}`);
      L.push(`steps${k} = ${B(o.w + .7, .45, .17)} | add(${B(o.w + .7, .9, .17)}, at=[${R(0, -.45, -.17)}]) | move${P(0, -.2, -o.z + .255)} | ${M('stone', [.5, .49, .46], .9)}`);
      return;
    }
    if (o.shop) {   // big display window + awning
      L.push(`shopg${k} = ${B(o.w - .05, .04, o.h - .05)} | move${P(0, .28, 0)} | ${M('glass', [.14, .18, .24], .05, .3)}`);
      L.push(`shopf${k} = ${B(o.w, .1, .1)} | move${R(0, 0, -o.h / 2 + .05)} | add(${B(o.w, .1, .1)}, at=[${R(0, 0, o.h / 2 - .05)}]) | add(${B(.1, .1, o.h)}, at=[${R(-o.w / 2 + .05, 0, 0)},${R(o.w / 2 - .05, 0, 0)},${R(0, 0, 0)}]) | move${P(0, .22, 0)} | ${frM}`);
      L.push(`awn${k} = ${B(o.w + .2, 1.1, .05)} | rot(${front ? -20 : 0},${front ? 0 : sx * 20},0) | move${P(0, -.5, o.h / 2 + .35)} | ${M('canvas', [.62, .18, .16], .9)}`);
      return;
    }
    L.push(`glass${k} = ${B(o.w - .02, .04, o.h - .02)} | move${P(0, .3, 0)} | ${M('glass', [.14, .18, .24], .05, .3)}`);
    L.push(`frame${k} = ${B(.07, .08, o.h)} | add(${B(o.w, .08, .07)}, at=[${R(0, .26, o.h * .18)},${R(0, .26, -o.h / 2 + .035)},${R(0, .26, o.h / 2 - .035)}]) | add(${B(.07, .08, o.h)}, at=[${R(-o.w / 2 + .035, .26, 0)},${R(o.w / 2 - .035, .26, 0)}]) | move${P(0, .26, 0)} | ${frM}`);
    L.push(`sill${k} = ${B(o.w + .2, .2, .09)} | bevel(sharp,0.02) | move${P(0, -.06, -o.h / 2 - .05)} | ${trimM}`);
    L.push(`lint${k} = ${B(o.w + .16, .12, .22)} | bevel(sharp,0.03) | add(${B(.2, .14, .28)}, at=[${R(0, -.06, o.h / 2 + .13)}]) | move${P(0, -.05, o.h / 2 + .12)} | ${trimM}`);
    if (S.shutters && front) {
      const n = Math.max(4, Math.floor(o.h / .12));
      L.push(`shut${k} = box(0.52,0.06,${f(o.h)}) | add(box(0.42,0.03,0.04) | array(${n},(0,0,0.12)), at=[(0,-0.04,${f(-o.h / 2 + .1)})]) | add(box(0.52,0.06,${f(o.h)}) | add(box(0.42,0.03,0.04) | array(${n},(0,0,0.12)), at=[(0,-0.04,${f(-o.h / 2 + .1)})]), at=[(${f(o.w + .54)},0,0)]) | move(${f(o.x - o.w / 2 - .28)},${f(yF - .05)},${f(o.z)}) | ${M('shutter', hex(S.shutterCol), .6)}`);
    }
  });
  // ---- porch / veranda
  if (S.porch) {
    const p = S.porch, pw = p.w ?? W - .4, pd = p.d ?? 2.6, ph = p.h ?? S.groundH - .2, n = p.cols ?? Math.max(3, Math.round(pw / 2.2) + 1);
    L.push(`pdeck = box(${f(pw)},${f(pd)},0.35) | move(0,${f(yF - pd / 2)},0.17) | ${M('planks', [.5, .38, .26], .8)}`);
    L.push(`pcols = cyl(0.12,${f(ph)}) | add(cyl(0.12,${f(ph)}) | array(${n - 1},(${f((pw - .4) / (n - 1))},0,0)), at=[(${f((pw - .4) / (n - 1))},0,0)]) | move(${f(-pw / 2 + .2)},${f(yF - pd + .2)},${f(.35 + ph / 2)}) | ${M('paint', hex(S.frameCol), .6)}`);
    L.push(`proof = box(${f(pw + .4)},${f(pd + .5)},0.14) | rot(-8,0,0) | move(0,${f(yF - pd / 2 - .1)},${f(.35 + ph + .15)}) | ${M(S.roofMat, hex(S.roofCol), .85)}`);
    L.push(`prail = box(${f(pw - .4)},0.06,0.06) | add(box(0.04,0.04,0.8) | array(${Math.floor((pw - .4) / .25)},(0.25,0,0)), at=[(${f(-(pw - .4) / 2)},0,-0.4)]) | move(0,${f(yF - pd + .2)},${f(.35 + .85)}) | ${M('paint', hex(S.frameCol), .6)}`);
  }
  // ---- roof
  const oh = S.overhang, rw = W + 2 * oh, rd = D + 2 * oh;
  if (S.roof === 'gable') {        // ridge along y (front gable) when S.frontGable, else ridge along x
    if (S.frontGable) {
      const rh = (W / 2 + oh) * S.pitch;
      L.push(`roof = extrude2d([(${f(-rw / 2)},0),(${f(rw / 2)},0),(0,${f(rh)})], ${f(-rd / 2)}, ${f(rd / 2)}) | rot(90,0,0) | move(0,0,${f(H + .05)}) | ${M(S.roofMat, hex(S.roofCol), .85)}`);
      L.push(`gable = extrude2d([(${f(-W / 2)},0),(${f(W / 2)},0),(0,${f(rh - oh * S.pitch)})], -0.15, 0.15) | rot(90,0,0) | move(0,${f(yF + .15)},${f(H)}) | ${wallM}`);
    } else {
      const rh = (D / 2 + oh) * S.pitch;
      L.push(`roof = extrude2d([(${f(-rd / 2)},0),(${f(rd / 2)},0),(0,${f(rh)})], ${f(-rw / 2)}, ${f(rw / 2)}) | rot(90,0,0) | rot(0,0,90) | move(0,0,${f(H + .05)}) | ${M(S.roofMat, hex(S.roofCol), .85)}`);
    }
  } else if (S.roof === 'hip') {
    const rh = Math.min(W, D) / 2 * S.pitch, rx = Math.max(.1, (W - D) / 2 + .1), ry = Math.max(.1, (D - W) / 2 + .1);
    L.push(`roof = loft([(0,[(${f(-rw / 2)},${f(-rd / 2)}),(${f(rw / 2)},${f(-rd / 2)}),(${f(rw / 2)},${f(rd / 2)}),(${f(-rw / 2)},${f(rd / 2)})]),(${f(rh)},[(${f(-rx)},${f(-ry)}),(${f(rx)},${f(-ry)}),(${f(rx)},${f(ry)}),(${f(-rx)},${f(ry)})])]) | move(0,0,${f(H + .05)}) | ${M(S.roofMat, hex(S.roofCol), .85)}`);
  } else if (S.roof === 'flat') {
    L.push(`roof = box(${f(W - .1)},${f(D - .1)},0.2) | move(0,0,${f(H + .1)}) | ${M('concrete', [.45, .45, .44], .9)}`);
    if (S.parapet) L.push(`parapet = box(${f(W + .1)},${f(D + .1)},0.8) | cut(box(${f(W - .3)},${f(D - .3)},1)) | move(0,0,${f(H + .35)}) | ${trimM}`);
  }
  if (S.stepGable) {               // Dutch stepped gable on the front, ridge along y behind it
    const steps = 4, sh = .9, rh = steps * sh, st = [];
    for (let k = 0; k < steps; k++) { const w = W - k * (W / (steps + 1)); st.push(`(0,0,${f(H + k * sh + sh / 2)})|${f(w)}`); }
    st.forEach((s, k) => { const [, w] = s.split('|'); L.push(`step${k} = box(${w},0.4,${f(sh)}) | add(box(${f(+w + .16)},0.5,0.12), at=[(0,0,${f(sh / 2)})]) | move(0,${f(yF + .2)},${f(H + k * sh + sh / 2)}) | ${wallM}`); });
    L.push(`stepcap = box(0.9,0.5,0.5) | move(0,${f(yF + .2)},${f(H + rh + .25)}) | ${trimM}`);
    L.push(`roof = extrude2d([(${f(-W / 2)},0),(${f(W / 2)},0),(0,${f(rh)})], ${f(-D / 2 + .3)}, ${f(D / 2)}) | rot(90,0,0) | move(0,0,${f(H)}) | ${M(S.roofMat, hex(S.roofCol), .85)}`);
    L.push(`gwin = box(0.8,0.3,1.1) | move(0,${f(yF + .1)},${f(H + 1.3)}) | ${M('glass', [.14, .18, .24], .05, .3)}`);
  }
  for (let i = 0; i < S.dormers; i++) {
    const x = -W / 2 + W * (i + .5) / S.dormers;
    L.push(`dormer${i} = box(1.2,1.3,1.3) | cut(box(0.75,0.4,0.85), at=[(0,-0.65,0.05)]) | add(extrude2d([(-0.8,0),(0.8,0),(0,0.7)], -0.75,0.75) | rot(90,0,0), at=[(0,0,0.65)]) | move(${f(x)},${f(yF + 1.4)},${f(H + .9)}) | ${wallM}`);
    L.push(`dglass${i} = box(0.72,0.04,0.8) | move(${f(x)},${f(yF + 1.0)},${f(H + .95)}) | ${M('glass', [.14, .18, .24], .05, .3)}`);
  }
  if (S.chimney) L.push(`chimney = box(0.8,0.6,${f(S.pitch * 3 + 1.6)}) | add(box(1.0,0.8,0.18), at=[(0,0,${f((S.pitch * 3 + 1.6) / 2)})]) | move(${f(W / 2 - 1.2)},${f(D / 4)},${f(H + (S.pitch * 3 + 1.6) / 2)}) | ${M('brick', [.55, .28, .2], .9)}`);
  if (S.roof !== 'flat' && !S.stepGable) L.push(`gutter = cyl(0.08,${f(W + .8)},axis=x) | move(0,${f(yF - oh + .05)},${f(H)}) | ${M('zinc', [.45, .47, .5], .4, .6)}`);
  L.push(`dpipe = cyl(0.06,${f(H)}) | move(${f(W / 2 - .12)},${f(yF - .1)},${f(H / 2)}) | ${M('zinc', [.45, .47, .5], .4, .6)}`);
  return L.join('\n') + '\n';
}

export const STYLES = {
  eropa: { bays: 3, floors: 3, roof: 'gable', frontGable: true, dormers: 0 },
  eropa2: { bays: 4, floors: 4, wallCol: '#c9c3b6', trimCol: '#9c968b', roof: 'gable', dormers: 3, shutters: false, quoins: false, roofCol: '#4a4c52' },
  belanda: { bays: 2, bayW: 2.3, floors: 4, floorH: 3.0, groundH: 3.3, wall: 'brick', wallCol: '#8a3a2a', trimCol: '#d8d2c6', frameCol: '#f2efe8', shutters: false, quoins: false, bands: false, stepGable: true, roof: 'none', chimney: false, depth: 10, sideBays: 0, arch: false },
  'belanda-kecil': { bays: 2, bayW: 2.3, floors: 3, floorH: 2.9, groundH: 3.2, wall: 'brick', wallCol: '#8a3a2a', trimCol: '#d8d2c6', frameCol: '#f2efe8', shutterCol: '#2f4a3a', shutters: true, quoins: false, bands: false, stepGable: true, roof: 'none', chimney: false, depth: 8, sideBays: 0, arch: false },
  kolonial: { bays: 5, bayW: 2.6, floors: 1, groundH: 4.6, winH: 2.6, winW: 1.3, wallCol: '#f1ede2', trimCol: '#d6d0c2', shutterCol: '#2f5a3a', roof: 'hip', pitch: .75, roofCol: '#8a3a26', quoins: false, porch: { d: 3.2, h: 4.0 }, chimney: false, depth: 11, arch: false },
  amerika50: { bays: 3, bayW: 2.5, floors: 1, groundH: 3.1, wall: 'siding', siding: true, wallCol: '#e6dcc4', frameCol: '#ffffff', shutterCol: '#3f5d48', roof: 'gable', roofMat: 'shingle', roofCol: '#4a3a34', pitch: .65, quoins: false, bands: false, cornice: false, porch: { w: 4.2, d: 2.2, h: 2.6 }, depth: 8, arch: false, plinth: true },
  amerika50b: { bays: 3, bayW: 2.4, floors: 2, floorH: 2.9, groundH: 3.0, wall: 'siding', siding: true, wallCol: '#e6dcc4', frameCol: '#ffffff', shutterCol: '#6a2e2a', roof: 'gable', frontGable: true, roofMat: 'shingle', roofCol: '#3e4248', pitch: .8, quoins: false, bands: false, cornice: false, porch: { w: 3.2, d: 1.8, h: 2.5 }, depth: 8, arch: false },
  amerika50c: { bays: 4, bayW: 2.3, floors: 1, groundH: 3.0, wall: 'siding', siding: true, wallCol: '#e6dcc4', frameCol: '#ffffff', shutterCol: '#2b4a6a', roof: 'hip', roofMat: 'shingle', roofCol: '#5a4a44', pitch: .55, quoins: false, bands: false, cornice: false, porch: { d: 2.0, h: 2.5 }, depth: 8, arch: false, doorBay: 1 },
  barak: { bays: 7, bayW: 2.6, floors: 1, groundH: 3.0, wall: 'planks', wallCol: '#7a5a3a', frameCol: '#d8d2c6', shutters: false, quoins: false, bands: false, cornice: false, roof: 'gable', roofMat: 'tiles', roofCol: '#5a3326', pitch: .55, chimney: true, depth: 7, sideBays: 2, arch: false },
  /* small Central-European town houses (Czech town in 001): 1–2 storeys, ridge parallel to the street, pastel render */
  ceko: { bays: 2, bayW: 2.3, floors: 1, groundH: 3.4, depth: 6, sideBays: 2, wallCol: '#e8dcc2', trimCol: '#c9bda4', shutterCol: '#4a6a4c', roof: 'gable', pitch: .95, roofCol: '#9a4a30', dormers: 1, quoins: true, bands: false },
  ceko2: { bays: 3, bayW: 2.2, floors: 2, floorH: 2.9, groundH: 3.2, depth: 6.5, sideBays: 2, wallCol: '#e9cfa8', trimCol: '#cdb48c', shutterCol: '#6a3a2a', roof: 'gable', frontGable: true, pitch: 1.05, roofCol: '#8a3a28', quoins: false },
  /* single-storey wooden barracks/hut on piers (replaces PK.barracks in 010/012/013/023): 4 bays × 2.9 m, 4.6 m deep */
  'barak-kayu': { bays: 4, bayW: 2.9, floors: 1, groundH: 2.9, depth: 4.6, sideBays: 1, wall: 'planks', wallCol: '#b9a27a', frameCol: '#efe8da', trimCol: '#8a7a62', shutters: false, quoins: false, bands: false, cornice: false, roof: 'gable', roofMat: 'shingle', roofCol: '#4a4038', pitch: .5, chimney: true, arch: false, winW: 1.0, winH: 1.1 },
  adobe: { bays: 2, bayW: 2.2, floors: 1, groundH: 2.8, depth: 5, sideBays: 1, wallCol: '#e2c9a0', trimCol: '#b89a72', frameCol: '#6a4a2e', shutterCol: '#4f7a8c', roof: 'gable', roofMat: 'tiles', roofCol: '#a8502e', pitch: .4, quoins: false, bands: false, cornice: false, chimney: false, arch: false, plinth: true, winW: .9, winH: 1.1 },
  adobe2: { bays: 3, bayW: 2.1, floors: 1, groundH: 2.9, depth: 5.5, sideBays: 1, wallCol: '#e7b8a2', trimCol: '#c08a70', frameCol: '#5a3e28', shutterCol: '#3f6a4a', roof: 'hip', roofMat: 'tiles', roofCol: '#9a4628', pitch: .35, quoins: false, bands: false, cornice: false, chimney: false, arch: false, plinth: true, winW: .9, winH: 1.1, doorBay: 1 },
  toko: { bays: 3, floors: 3, shop: true, wallCol: '#d9c39a', trimCol: '#a89c86', roof: 'flat', parapet: true, quoins: false, shutters: true, chimney: false, doorBay: 0, arch: false },
  bunker: { bays: 3, bayW: 2.6, floors: 1, groundH: 3.2, wall: 'concrete', wallCol: '#8f8c84', trimCol: '#77746c', lowWin: true, winW: 1.0, shutters: false, quoins: false, bands: false, roof: 'flat', parapet: true, chimney: false, cornice: false, sideBays: 1, arch: false, plinth: false },
};
if (import.meta.url === `file://${process.argv[1]}`) {
  for (const [k, s] of Object.entries(STYLES)) fs.writeFileSync(`${OUT}/fasad-${k}.forma`, `# Kit fasad YT-Perang — gaya "${k}" (dibuat oleh tools/forma/kit-fasad.mjs; edit generatornya, bukan file ini)\n` + building(s));
  console.log('✔', Object.keys(STYLES).length, 'fasad →', OUT);
}
export { building };
