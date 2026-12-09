// Kit gedung tinggi (Manhattan / kota modern): generates Forma scripts for towers in real metres.
// Frame: x = width, y = depth (FRONT face at y = -D/2), z = up. In the engine the front faces +z.
// Facade = real geometry, no painted windows: proud piers, spandrel bands, glass RECESSED behind them,
// cornices/parapets per setback. Glass is split per floor × 3–4 bays so formaActor lights a random part
// of the windows (lit:, night()). Material names are the formaActor contract (stone, brick, concrete,
// paint, zinc, iron, planks, shingle, canvas, door, glass).
// Usage: node tools/forma/kit-gedung.mjs  → assets/forma/src/gedung-*.forma
import fs from 'node:fs';
const OUT = 'assets/forma/src';
fs.mkdirSync(OUT, { recursive: true });
const f = n => +(+n).toFixed(3);
const M = (name, c, r = .8, m = 0) => `mat("${name}", color=(${c.map(f).join(',')}), roughness=${r}, metallic=${m})`;
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const GLASS = M('glass', [.14, .18, .24], .05, .3);

// one rectangular block with windows on all four faces
// o: {w,d,z0,floors,floorH,bay,winR (window share of floor height), pierW, pierD, pier, span, core, chunk, mull}
function block(L, id, o) {
  const S = Object.assign({ floorH: 3.6, bay: 3, winR: .6, pierW: .5, pierD: .55, chunk: 3, mull: null, cx: 0, cy: 0, glassV: -.22 }, o);
  const H = S.floors * S.floorH, z0 = S.z0, w = S.w, d = S.d, sp = S.floorH * (1 - S.winR), wh = S.floorH * S.winR;
  const faces = [
    ['F', w, (u, v) => [u, -d / 2 - v]], ['B', w, (u, v) => [-u, d / 2 + v]],
    ['L', d, (u, v) => [-w / 2 - v, -u]], ['R', d, (u, v) => [w / 2 + v, u]]];
  const dims = (fc, su, sv, sz) => (fc === 'F' || fc === 'B') ? `box(${f(su)},${f(sv)},${f(sz)})` : `box(${f(sv)},${f(su)},${f(sz)})`;
  const P = (fn, u, v, z) => { const [x, y] = fn(u, v); return `(${f(x + S.cx)},${f(y + S.cy)},${f(z)})`; };
  L.push(`${id}core = box(${f(w - .5)},${f(d - .5)},${f(H)}) | move(${f(S.cx)},${f(S.cy)},${f(z0 + H / 2)}) | ${S.core}`);
  for (const [fc, len, fn] of faces) {
    const nb = Math.max(1, Math.round(len / S.bay)), bw = len / nb;
    // piers: nb+1 vertical strips, proud of the face
    const pts = []; for (let k = 0; k <= nb; k++) pts.push(P(fn, -len / 2 + k * bw, S.pierD / 2 - .25, z0 + H / 2));
    L.push(`${id}p${fc} = ${dims(fc, S.pierW, S.pierD, H)} | add(${dims(fc, S.pierW, S.pierD, H)}, at=[${pts.slice(1).map(p => rel(p, pts[0])).join(',')}]) | move${pts[0]} | ${S.pier}`);
    // spandrels: one band per floor (array), between face plane and slightly proud
    L.push(`${id}s${fc} = ${dims(fc, len - .02, .32, sp)} | array(${S.floors},(0,0,${f(S.floorH)})) | move${P(fn, 0, -.1, z0 + sp / 2)} | ${S.span}`);
    // glass per floor × chunk of bays, recessed
    const nc = Math.ceil(nb / S.chunk);
    for (let fl = 0; fl < S.floors; fl++) for (let c = 0; c < nc; c++) {
      const b0 = c * S.chunk, b1 = Math.min(nb, b0 + S.chunk), u0 = -len / 2 + b0 * bw, u1 = -len / 2 + b1 * bw;
      L.push(`${id}g${fc}${fl}_${c} = ${dims(fc, u1 - u0, .04, wh)} | move${P(fn, (u0 + u1) / 2, S.glassV, z0 + fl * S.floorH + sp + wh / 2)} | ${GLASS}`);
    }
    if (S.mull) {   // thin mullion in the middle of every bay, full height
      const mp = []; for (let k = 0; k < nb; k++) mp.push(P(fn, -len / 2 + (k + .5) * bw, -.12, z0 + H / 2));
      L.push(`${id}m${fc} = ${dims(fc, .09, .12, H)} | add(${dims(fc, .09, .12, H)}, at=[${mp.slice(1).map(p => rel(p, mp[0])).join(',')}]) | move${mp[0]} | ${S.mull}`);
    }
  }
  return z0 + H;
}
function rel(p, p0) { const a = p.slice(1, -1).split(',').map(Number), b = p0.slice(1, -1).split(',').map(Number); return `(${f(a[0] - b[0])},${f(a[1] - b[1])},${f(a[2] - b[2])})`; }
// cap / cornice slab over a block
const cap = (L, id, w, d, z, h, mat, over = .35, cx = 0, cy = 0) => L.push(`${id} = box(${f(w + over * 2)},${f(d + over * 2)},${f(h)}) | bevel(sharp,${f(Math.min(.08, h / 4))}) | move(${f(cx)},${f(cy)},${f(z + h / 2)}) | ${mat}`);
// shop-front ground floor: tall glass between stone piers on all faces + entrance & canopy on the front
function ground(L, id, w, d, h, o) {
  const S = Object.assign({ bay: 4, pier: null, canopy: true }, o);
  L.push(`${id}core = box(${f(w - .6)},${f(d - .6)},${f(h)}) | move(0,0,${f(h / 2)}) | ${S.core}`);
  const faces = [['F', w, (u, v) => [u, -d / 2 - v]], ['B', w, (u, v) => [-u, d / 2 + v]], ['L', d, (u, v) => [-w / 2 - v, -u]], ['R', d, (u, v) => [w / 2 + v, u]]];
  const dims = (fc, su, sv, sz) => (fc === 'F' || fc === 'B') ? `box(${f(su)},${f(sv)},${f(sz)})` : `box(${f(sv)},${f(su)},${f(sz)})`;
  for (const [fc, len, fn] of faces) {
    const nb = Math.max(1, Math.round(len / S.bay)), bw = len / nb, P = (u, v, z) => { const [x, y] = fn(u, v); return `(${f(x)},${f(y)},${f(z)})`; };
    const pts = []; for (let k = 0; k <= nb; k++) pts.push(P(-len / 2 + k * bw, .1, h / 2));
    L.push(`${id}p${fc} = ${dims(fc, .8, .7, h)} | add(${dims(fc, .8, .7, h)}, at=[${pts.slice(1).map(p => rel(p, pts[0])).join(',')}]) | move${pts[0]} | ${S.pier}`);
    L.push(`${id}b${fc} = ${dims(fc, len + .2, .5, .7)} | move${P(0, .05, h - .35)} | ${S.pier}`);   // sign band
    for (let k = 0; k < nb; k++) {
      const u = -len / 2 + (k + .5) * bw, door = fc === 'F' && k === Math.floor(nb / 2);
      if (door) {
        L.push(`${id}door = ${dims(fc, bw - 1.4, .08, 2.9)} | move${P(u, -.25, 1.45)} | ${M('door', [.25, .17, .1], .5)}`);
        L.push(`${id}dglass = ${dims(fc, bw - 1.6, .04, h - 4.0)} | move${P(u, -.27, 2.9 + (h - 4.0) / 2 + .1)} | ${GLASS}`);
        if (S.canopy) L.push(`${id}canopy = ${dims(fc, bw + .6, 2.2, .25)} | move${P(u, 1.1, 3.4)} | ${M('iron', [.2, .19, .18], .5, .6)}`);
      } else {
        L.push(`${id}w${fc}${k} = ${dims(fc, bw - .9, .04, h - 1.6)} | move${P(u, -.25, .5 + (h - 1.6) / 2)} | ${GLASS}`);
        L.push(`${id}k${fc}${k} = ${dims(fc, bw - .9, .3, .5)} | move${P(u, -.1, .25)} | ${S.pier}`);   // stall riser
        if (S.awning && k % 2 === 0) L.push(`${id}a${fc}${k} = ${dims(fc, bw - .6, 1.4, .06)} | rot(${fc === 'F' ? -18 : fc === 'B' ? 18 : 0},${fc === 'L' ? 18 : fc === 'R' ? -18 : 0},0) | move${P(u, .75, h - 1.1)} | ${M('canvas', hex(S.awning), .9)}`);
      }
    }
  }
}
// rooftop wooden water tank on steel legs (NYC classic)
function waterTower(L, id, x, y, z, s = 1) {
  const r = 2.1 * s, h = 3.6 * s, legH = 3.2 * s;
  L.push(`${id}legs = box(0.25,0.25,${f(legH)}) | add(box(0.25,0.25,${f(legH)}), at=[(${f(r * 1.3)},0,0),(0,${f(r * 1.3)},0),(${f(r * 1.3)},${f(r * 1.3)},0)]) | move(${f(x - r * .65)},${f(y - r * .65)},${f(z + legH / 2)}) | ${M('iron', [.18, .17, .16], .6, .5)}`);
  L.push(`${id}deck = box(${f(r * 2.2)},${f(r * 2.2)},0.2) | move(${f(x)},${f(y)},${f(z + legH)}) | ${M('iron', [.18, .17, .16], .6, .5)}`);
  L.push(`${id}tank = cyl(${f(r)},${f(h)},segs=20) | move(${f(x)},${f(y)},${f(z + legH + .1 + h / 2)}) | ${M('planks', [.48, .34, .22], .9)}`);
  L.push(`${id}hoops = cyl(${f(r + .04)},0.1,segs=20) | array(4,(0,0,${f(h / 4)})) | move(${f(x)},${f(y)},${f(z + legH + .1 + h / 8)}) | ${M('iron', [.15, .14, .13], .6, .5)}`);
  L.push(`${id}roof = cone(${f(r + .15)},0.1,${f(1.6 * s)},segs=20) | move(${f(x)},${f(y)},${f(z + legH + .1 + h + .8 * s)}) | ${M('shingle', [.3, .27, .25], .85)}`);
}
// rooftop mechanical box
const mech = (L, id, w, d, h, x, y, z, mat) => L.push(`${id} = box(${f(w)},${f(d)},${f(h)}) | move(${f(x)},${f(y)},${f(z + h / 2)}) | ${mat}`);

const STONE = c => M('stone', hex(c), .9), BRICK = c => M('brick', hex(c), .9), PAINT = (c, r = .6, m = 0) => M('paint', hex(c), r, m);
const CORE = M('concrete', [.25, .25, .26], .9);

export const STYLES = {
  // art-deco setback tower: limestone piers, dark bronze spandrels, three setbacks, fluted crown + spire
  deco: () => {
    const L = [], st = STONE('#d3c7ad'), br = PAINT('#4a3a2e', .5, .3);
    ground(L, 'g', 34, 30, 7, { core: CORE, pier: STONE('#b8ab90'), bay: 4.2 });
    let z = block(L, 'a', { w: 34, d: 30, z0: 7, floors: 14, bay: 2.8, winR: .55, pierW: .9, pier: st, span: br, core: CORE, chunk: 4 });
    cap(L, 'ac', 34, 30, z, .7, STONE('#c2b69b'), .3);
    z = block(L, 'b', { w: 26, d: 22, z0: z + .7, floors: 10, bay: 2.6, winR: .55, pierW: .85, pier: st, span: br, core: CORE });
    cap(L, 'bc', 26, 22, z, .6, STONE('#c2b69b'), .3);
    z = block(L, 'c', { w: 18, d: 15, z0: z + .6, floors: 8, bay: 2.5, winR: .55, pierW: .8, pier: st, span: br, core: CORE });
    cap(L, 'cc', 18, 15, z, .6, STONE('#c2b69b'), .3);
    // crown: stepped drums with vertical fins, then a spire
    let zc = z + .6;
    [[12, 10, 5], [8.5, 7, 4.5], [5.5, 4.5, 4]].forEach(([w, d, h], i) => {
      L.push(`cr${i} = box(${w},${d},${h}) | move(0,0,${f(zc + h / 2)}) | ${st}`);
      const fins = []; for (let k = -2; k <= 2; k++) fins.push(`(${f(k * w / 5)},${f(-d / 2 - .2)},0)`, `(${f(k * w / 5)},${f(d / 2 + .2)},0)`);
      L.push(`crf${i} = box(0.35,0.4,${f(h + 1.2)}) | add(box(0.35,0.4,${f(h + 1.2)}), at=[${fins.slice(1).map(p => rel(p, fins[0])).join(',')}]) | move(${f(-2 * w / 5)},${f(-d / 2 - .2)},${f(zc + (h + 1.2) / 2)}) | ${PAINT('#b89a5a', .35, .6)}`);
      L.push(`crw${i} = box(${f(w * .5)},${f(d + .06)},${f(h * .45)}) | move(0,0,${f(zc + h * .55)}) | ${GLASS}`);
      zc += h;
    });
    L.push(`spire = cone(1.1,0.05,16,segs=8) | move(0,0,${f(zc + 8)}) | ${PAINT('#c9b27a', .3, .7)}`);
    return L;
  },
  // pre-war brick apartment/office block: stone base, brick piers, heavy cornice, water tower
  prewar: () => {
    const L = [];
    ground(L, 'g', 28, 22, 5.5, { core: CORE, pier: STONE('#c9bfa8'), bay: 3.6, awning: '#7a2a24', canopy: false });
    let z = block(L, 'a', { w: 28, d: 22, z0: 5.5, floors: 2, floorH: 3.6, bay: 2.4, winR: .55, pierW: .9, pier: STONE('#c9bfa8'), span: STONE('#bdb39b'), core: CORE });
    cap(L, 'band', 28, 22, z, .45, STONE('#d8cfb8'), .25);
    z = block(L, 'b', { w: 28, d: 22, z0: z + .45, floors: 13, floorH: 3.3, bay: 2.4, winR: .5, pierW: 1.0, pierD: .45, pier: BRICK('#8a4632'), span: BRICK('#7e3e2c'), core: CORE });
    cap(L, 'cor', 28, 22, z, 1.1, STONE('#d8cfb8'), .7);
    L.push(`parapet = box(28.4,22.4,1.2) | cut(box(27.6,21.6,2)) | move(0,0,${f(z + 1.1 + .6)}) | ${BRICK('#8a4632')}`);
    waterTower(L, 'wt', 6, 4, z + 1.1);
    mech(L, 'stair', 5, 4, 3.2, -7, -3, z + 1.1, BRICK('#7e3e2c'));
    return L;
  },
  // narrower, taller brick tower with stone setback crown and water tower
  prewar2: () => {
    const L = [];
    ground(L, 'g', 22, 20, 5.5, { core: CORE, pier: STONE('#bfb39a'), bay: 3.6, awning: '#2f4a3a', canopy: true });
    let z = block(L, 'a', { w: 22, d: 20, z0: 5.5, floors: 20, floorH: 3.3, bay: 2.2, winR: .5, pierW: .9, pierD: .45, pier: BRICK('#a0603e'), span: BRICK('#94563a'), core: CORE });
    cap(L, 'ac', 22, 20, z, .6, STONE('#d8cfb8'), .35);
    z = block(L, 'b', { w: 15, d: 13, z0: z + .6, floors: 4, floorH: 3.3, bay: 2.5, winR: .55, pierW: .7, pier: STONE('#d0c5ad'), span: STONE('#c2b69b'), core: CORE });
    cap(L, 'bc', 15, 13, z, .9, STONE('#d8cfb8'), .5);
    waterTower(L, 'wt', 2.5, 1.5, z + .9, .9);
    return L;
  },
  // modern glass tower: dark curtain wall with thin metal mullions, slim spandrel bands, two setbacks, plant crown
  kaca: () => {
    const L = [], mul = M('zinc', [.62, .66, .7], .35, .7), sp = PAINT('#2c3a48', .3, .4);
    ground(L, 'g', 30, 30, 8, { core: CORE, pier: M('stone', [.55, .55, .56], .5), bay: 5, canopy: true });
    let z = block(L, 'a', { w: 30, d: 30, z0: 8, floors: 24, floorH: 3.8, bay: 3, winR: .78, pierW: .18, pierD: .3, pier: mul, span: sp, core: CORE, chunk: 4, glassV: -.12 });
    cap(L, 'ac', 30, 30, z, .4, mul, .1);
    z = block(L, 'b', { w: 24, d: 24, z0: z + .4, floors: 10, floorH: 3.8, bay: 3, winR: .78, pierW: .18, pierD: .3, pier: mul, span: sp, core: CORE, chunk: 4, glassV: -.12 });
    cap(L, 'bc', 24, 24, z, .4, mul, .1);
    L.push(`crown = box(20,20,7) | cut(box(19.2,19.2,8)) | move(0,0,${f(z + .4 + 3.5)}) | ${mul}`);
    const fins = []; for (let k = 0; k < 9; k++) fins.push(`(${f(-9 + k * 2.25)},-10.1,0)`, `(${f(-9 + k * 2.25)},10.1,0)`, `(-10.1,${f(-9 + k * 2.25)},0)`, `(10.1,${f(-9 + k * 2.25)},0)`);
    L.push(`crownfins = box(0.15,0.15,7) | add(box(0.15,0.15,7), at=[${fins.slice(1).map(p => rel(p, fins[0])).join(',')}]) | move(-9,-10.1,${f(z + .4 + 3.5)}) | ${mul}`);
    mech(L, 'plant', 12, 12, 4, 0, 0, z + .4, CORE);
    L.push(`mast = cyl(0.25,12,segs=8) | move(4,4,${f(z + .4 + 4 + 6)}) | ${mul}`);
    return L;
  },
  // mid-century office slab: white stone grid, deep reveals, flat top with plant room
  slab: () => {
    const L = [], st = STONE('#e2ddd0');
    ground(L, 'g', 44, 18, 6, { core: CORE, pier: STONE('#9a958a'), bay: 4.4, canopy: true });
    const z = block(L, 'a', { w: 44, d: 18, z0: 6, floors: 22, floorH: 3.5, bay: 2.2, winR: .6, pierW: .35, pierD: .7, pier: st, span: st, core: CORE, chunk: 4 });
    cap(L, 'ac', 44, 18, z, .8, st, .15);
    mech(L, 'plant', 16, 10, 4.5, 4, 0, z + .8, STONE('#cfc9bb'));
    return L;
  },
  // cast-iron loft (SoHo-style): tall windows, cream iron piers, cornice, fire escape on the front
  loft: () => {
    const L = [], ir = PAINT('#d9d0b8', .6), fe = M('iron', [.12, .12, .12], .6, .5);
    ground(L, 'g', 24, 20, 5, { core: CORE, pier: ir, bay: 4, awning: '#30405a', canopy: false });
    const z = block(L, 'a', { w: 24, d: 20, z0: 5, floors: 6, floorH: 4.2, bay: 3, winR: .66, pierW: .55, pierD: .5, pier: ir, span: ir, core: CORE });
    cap(L, 'cor', 24, 20, z, 1.2, PAINT('#c9bfa4', .6), .8);
    // fire escape: platform + railing per floor, zig-zag ladders, on the front face
    for (let k = 0; k < 6; k++) {
      const zz = 5 + k * 4.2 + .1;
      L.push(`fp${k} = box(9,1.3,0.12) | move(0,-10.95,${f(zz)}) | ${fe}`);
      L.push(`fr${k} = box(9,0.06,0.06) | add(box(0.05,0.05,1.0) | array(19,(0.5,0,0)), at=[(-4.5,0,-0.5)]) | move(0,-11.55,${f(zz + 1.0)}) | ${fe}`);
      if (k < 5) L.push(`fl${k} = box(0.7,0.08,5.2) | rot(0,${k % 2 ? 52 : -52},0) | move(${k % 2 ? 1.6 : -1.6},-11.1,${f(zz + 2.1)}) | ${fe}`);
    }
    waterTower(L, 'wt', -5, 3, z + 1.2, .85);
    return L;
  },
};

// ---- street furniture & vehicles (kota-*): same frame (front = -y → +z in the engine), real metres
const SKYG = c => M('skyglass', c, .2);   // self-lit (headlights, lamp heads, roof sign)
export const KOTA = {
  // generic yellow taxi sedan (no brand): 5.2 × 1.95 × 1.5 m
  taksi: () => {
    const L = [], Y = PAINT('#f2c018', .25, .45), CH = M('zinc', [.8, .8, .82], .2, .9), BL = M('black', [.05, .05, .05], .6);
    L.push(`body = box(1.92,5.0,0.62) | bevel(sharp,0.12,segs=2) | move(0,0,0.66) | ${Y}`);
    L.push(`hood = box(1.84,1.3,0.08) | bevel(sharp,0.03) | move(0,-1.85,0.98) | ${Y}`);
    L.push(`deck = box(1.84,1.0,0.08) | bevel(sharp,0.03) | move(0,1.95,0.98) | ${Y}`);
    L.push(`cabin = loft([(0,[(-0.88,-1.2),(0.88,-1.2),(0.88,1.4),(-0.88,1.4)]),(0.5,[(-0.74,-0.55),(0.74,-0.55),(0.74,1.05),(-0.74,1.05)])]) | move(0,0,0.98) | ${GLASS}`);
    L.push(`roof = box(1.5,1.62,0.07) | bevel(sharp,0.03) | move(0,0.25,1.5) | ${Y}`);
    L.push(`bumpers = box(1.96,0.16,0.18) | bevel(sharp,0.05) | add(box(1.96,0.16,0.18) | bevel(sharp,0.05), at=[(0,5.12,0)]) | move(0,-2.56,0.5) | ${CH}`);
    L.push(`grille = box(1.1,0.04,0.22) | move(0,-2.51,0.74) | ${CH}`);
    L.push(`wheels = cyl(0.34,0.24,segs=16,axis=x) | add(cyl(0.34,0.24,segs=16,axis=x), at=[(1.66,0,0),(0,3.1,0),(1.66,3.1,0)]) | move(-0.83,-1.55,0.34) | ${BL}`);
    L.push(`hubs = cyl(0.17,0.26,segs=12,axis=x) | add(cyl(0.17,0.26,segs=12,axis=x), at=[(1.66,0,0),(0,3.1,0),(1.66,3.1,0)]) | move(-0.83,-1.55,0.34) | ${CH}`);
    L.push(`heads = box(0.36,0.05,0.16) | add(box(0.36,0.05,0.16), at=[(1.32,0,0)]) | move(-0.66,-2.5,0.8) | ${SKYG([1, .95, .82])}`);
    L.push(`tails = box(0.32,0.05,0.14) | add(box(0.32,0.05,0.14), at=[(1.36,0,0)]) | move(-0.68,2.5,0.82) | ${SKYG([.95, .12, .08])}`);
    L.push(`sign = box(0.72,0.24,0.2) | bevel(sharp,0.04) | move(0,0.2,1.64) | ${SKYG([1, .93, .7])}`);
    const ch = []; for (let k = 0; k < 14; k++) ch.push(`(0,${f(k * .22)},${k % 2 ? .07 : 0})`);
    L.push(`checkL = box(0.02,0.11,0.07) | add(box(0.02,0.11,0.07), at=[${ch.slice(1).join(',')}]) | move(-0.97,-1.3,0.78) | ${BL}`);
    L.push(`checkR = box(0.02,0.11,0.07) | add(box(0.02,0.11,0.07), at=[${ch.slice(1).join(',')}]) | move(0.97,-1.3,0.78) | ${BL}`);
    L.push(`mirrors = box(0.14,0.08,0.1) | add(box(0.14,0.08,0.1), at=[(2.0,0,0)]) | move(-1.0,-1.05,1.08) | ${Y}`);
    return L;
  },
  // street lamp: cast-iron pole, curved-look arm, lamp head lit from below (≈ 8 m)
  lampu: () => {
    const L = [], IR = M('iron', [.12, .14, .13], .5, .4);
    L.push(`base = cone(0.32,0.16,0.9,segs=12) | move(0,0,0.45) | ${IR}`);
    L.push(`pole = cyl(0.1,7.2,segs=12) | move(0,0,4.5) | ${IR}`);
    L.push(`ring = cyl(0.16,0.12,segs=12) | array(3,(0,0,2.2)) | move(0,0,1.1) | ${IR}`);
    L.push(`arm = box(0.1,2.1,0.1) | rot(-12,0,0) | move(0,-1.0,8.05) | ${IR}`);
    L.push(`brace = box(0.06,1.2,0.06) | rot(-40,0,0) | move(0,-0.5,7.55) | ${IR}`);
    L.push(`head = box(0.5,0.95,0.2) | bevel(sharp,0.06) | move(0,-2.0,8.3) | ${IR}`);
    L.push(`lens = box(0.4,0.8,0.05) | move(0,-2.0,8.18) | ${SKYG([1, .86, .6])}`);
    L.push(`cap = sphere(0.14) | move(0,0,8.15) | ${IR}`);
    return L;
  },
};
if (import.meta.url === `file://${process.argv[1]}`) {
  for (const [k, fn] of Object.entries(KOTA)) fs.writeFileSync(`${OUT}/kota-${k}.forma`, `# Kit kota YT-Perang — "${k}" (dibuat oleh tools/forma/kit-gedung.mjs)\n` + fn().join('\n') + '\n');
  for (const [k, fn] of Object.entries(STYLES)) fs.writeFileSync(`${OUT}/gedung-${k}.forma`, `# Kit gedung YT-Perang — gaya "${k}" (dibuat oleh tools/forma/kit-gedung.mjs; edit generatornya, bukan file ini)\n` + fn().join('\n') + '\n');
  console.log('✔', Object.keys(STYLES).length, 'gedung →', OUT);
}
