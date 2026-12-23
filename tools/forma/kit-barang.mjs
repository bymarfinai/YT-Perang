// Kit barang kecil (real metres, z-up, bottom at z=0, front = -y → +z in the engine).
// Material names are the contract with formaActor(): planks, oak, oak2, iron, brass, canvas, sack, rope, paint, black,
// cardboard, olive, glass, steel. Keep metallic ≤ .15 (no env map in the engine).
// Usage: node tools/forma/kit-barang.mjs → assets/forma/src/barang-*.forma
import fs from 'node:fs';
const OUT = 'assets/forma/src'; fs.mkdirSync(OUT, { recursive: true });
const f = n => +(+n).toFixed(3);
const M = (n, c, r = .8, m = 0) => `mat("${n}", color=(${c.map(f).join(',')}), roughness=${r}, metallic=${m})`;
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const P = (x, y, z) => `(${f(x)},${f(y)},${f(z)})`;
const WOOD = M('planks', [.5, .36, .22], .85), WOOD2 = M('oak2', [.4, .28, .17], .8), DARK = M('oak', [.3, .2, .12], .7),
  IRON = M('iron', [.22, .22, .23], .55, .12), BRASS = M('brass', [.72, .56, .28], .35, .15),
  ROPE = M('rope', [.62, .52, .34], .95), SACK = M('sack', [.7, .6, .42], .95), PAINT = (c, n = 'paint') => M(n, hex(c), .6, .05);

// wooden crate: 6 slatted faces with gaps, corner battens, two iron straps, nail heads
function crate(o = {}) {
  const { w = .8, d = .5, h = .5, slats = 3, straps = true, stencil = false } = o, L = [], g = .012, t = .022;
  L.push(`core = box(${f(w - .04)},${f(d - .04)},${f(h - .04)}) | move(0,0,${f(h / 2)}) | ${DARK}`);
  const sh = (h - g * (slats - 1)) / slats;
  for (let i = 0; i < slats; i++) { const z = sh / 2 + i * (sh + g);
    L.push(`fb${i} = box(${f(w)},${t},${f(sh)}) | bevel(sharp,0.004) | add(box(${f(w)},${t},${f(sh)}) | bevel(sharp,0.004), at=[${P(0, d - t, 0)}]) | move(0,${f(-d / 2 + t / 2)},${f(z)}) | ${i % 2 ? WOOD2 : WOOD}`);
    L.push(`sb${i} = box(${t},${f(d - 2 * t)},${f(sh)}) | bevel(sharp,0.004) | add(box(${t},${f(d - 2 * t)},${f(sh)}) | bevel(sharp,0.004), at=[${P(w - t, 0, 0)}]) | move(${f(-w / 2 + t / 2)},0,${f(z)}) | ${i % 2 ? WOOD : WOOD2}`); }
  const ts = Math.max(2, Math.round(d / .17)), tw = (d - g * (ts - 1)) / ts;
  for (let i = 0; i < ts; i++) L.push(`lid${i} = box(${f(w)},${f(tw)},${t}) | bevel(sharp,0.004) | move(0,${f(-d / 2 + tw / 2 + i * (tw + g))},${f(h - t / 2)}) | ${i % 2 ? WOOD2 : WOOD}`);
  // corner battens on front/back + diagonal brace on the front
  const bw = .06, bt = .018;
  L.push(`bat = box(${bw},${bt},${f(h)}) | add(box(${bw},${bt},${f(h)}), at=[${P(w - bw, 0, 0)},${P(0, d + bt, 0)},${P(w - bw, d + bt, 0)}]) | move(${f(-w / 2 + bw / 2)},${f(-d / 2 - bt / 2)},${f(h / 2)}) | ${WOOD2}`);
  L.push(`rim = box(${f(w - 2 * bw)},${bt},${bw}) | add(box(${f(w - 2 * bw)},${bt},${bw}), at=[${P(0, 0, h - bw)},${P(0, d + bt, 0)},${P(0, d + bt, h - bw)}]) | move(0,${f(-d / 2 - bt / 2)},${f(bw / 2)}) | ${WOOD2}`);
  const dl = Math.hypot(w - 2 * bw, h - 2 * bw), da = Math.atan2(h - 2 * bw, w - 2 * bw) * 180 / Math.PI;
  L.push(`brace = box(${f(dl)},${bt},${f(bw * .9)}) | rot(0,${f(-da)},0) | move(0,${f(-d / 2 - bt / 2)},${f(h / 2)}) | ${WOOD2}`);
  if (straps) [-w * .32, w * .32].forEach((x, i) => L.push(`strap${i} = box(0.03,${f(d + .012)},${f(h + .012)}) | cut(box(0.05,${f(d - .01)},${f(h - .01)})) | move(${f(x)},0,${f(h / 2)}) | ${IRON}`));
  const nails = []; [-1, 1].forEach(s => [.06, h - .06].forEach(z => [-w / 2 + .03, w / 2 - .03].forEach(x => nails.push(P(x, s * (d / 2 + .02), z)))));
  if (o.nails) L.push(`nails = sphere(0.007, segs=6) | add(sphere(0.007, segs=6), at=[${nails.slice(1).map(p => p).join(',')}]) | move${nails[0]} | ${IRON}`);
  if (stencil) L.push(`mark = box(${f(w * .36)},0.004,${f(h * .28)}) | move(${f(-w * .05)},${f(-d / 2 - .021)},${f(h * .5)}) | ${M('black', [.12, .1, .08], .9)}`);
  return L;
}
// fix nails: absolute 'at' + move would double-offset → place each nail explicitly instead
function nailsLine(pts) { return `nails = ${pts.map((p, i) => i ? `add(sphere(0.007, segs=6), at=[${p}])` : `sphere(0.007, segs=6) | move${p}`).join(' | ')} | ${IRON}`; }

// steel drum 55 gal: d .585, h .88, two rolling hoops, rolled chimes, bung + vent on the lid
function drum(o = {}) {
  const { col = '#3d5a7a', rust = false } = o, r = .2925, h = .88, L = [];
  L.push(`shell = cyl(${r},${f(h - .02)},segs=24) | move(0,0,${f(h / 2)}) | ${PAINT(col)}`);
  L.push(`hoops = torus(${r},0.012,segs=24) | add(torus(${r},0.012,segs=24), at=[(0,0,${f(h * .34)})]) | move(0,0,${f(h * .33)}) | ${PAINT(col)}`);
  L.push(`chime = torus(${f(r - .006)},0.012,segs=24) | add(torus(${f(r - .006)},0.012,segs=24), at=[(0,0,${f(h - .02)})]) | move(0,0,0.01) | ${IRON}`);
  L.push(`bung = cyl(0.03,0.016) | move(${f(r * .55)},0,${f(h)}) | add(cyl(0.018,0.014) | move(${f(-r * .55)},0,${f(h)})) | ${IRON}`);
  if (rust) L.push(`rustband = cyl(${f(r + .002)},0.08,segs=24) | move(0,0,0.04) | ${M('rust', [.42, .2, .1], .95)}`);
  return L;
}
// wooden barrel (≈ 200 l): revolved bulge, staves as faceted segs, 4 iron hoops
function barrel(o = {}) {
  const { h = .9, rm = .3, re = .24 } = o, L = [], prof = [];
  for (let i = 0; i <= 10; i++) { const z = h * i / 10, k = Math.sin(Math.PI * i / 10); prof.push(`(${f(re + (rm - re) * k)},${f(z)})`); }
  L.push(`body = revolve([(0,0),${prof.join(',')},(0,${f(h)})], segs=18) | ${WOOD}`);
  const rr = z => re + (rm - re) * Math.sin(Math.PI * z / h);
  [.06, .26, .74, .94].forEach((k, i) => L.push(`hoop${i} = torus(${f(rr(h * k) + .004)},0.012,segs=18) | move(0,0,${f(h * k)}) | ${IRON}`));
  L.push(`head = cyl(${f(re - .015)},0.02,segs=24) | move(0,0,${f(h - .025)}) | ${WOOD2}`);
  return L;
}
// burlap sack, filled and tied: slumped lumpy body (loft of irregular rings), gathered neck, rope tie, flared tuft, seams
function sack(o = {}) {
  const { h = .62, r = .27, lying = false, col = '#8f7550' } = o, L = [], S = M('sack', hex(col), .97), S2 = M('sack', hex(col).map(v => v * .82), .97);
  if (lying) return [`bag = box(0.85,0.5,0.28) | bevel(all,0.11,segs=3) | move(0,0,0.14) | ${M('sack', hex('#b39a6b'), .95)}`, `ear = box(0.1,0.3,0.14) | bevel(all,0.04,segs=2) | move(0.46,0,0.13) | ${M('sack', hex('#b39a6b'), .95)}`, `tie = cyl(0.07,0.03,axis=x) | move(0.43,0,0.13) | ${ROPE}`];
  const ring = (z, R, k) => '(' + f(z) + ',[' + Array.from({ length: 30 }, (_, i) => { const a = i / 30 * Math.PI * 2, w = 1 + .07 * Math.sin(a * 3 + k) + .05 * Math.cos(a * 2 - k); return '(' + f(R * w * Math.cos(a) * 1.08) + ',' + f(R * w * Math.sin(a) * .82) + ')'; }).join(',') + '])';
  const st = [[0, r * .86], [h * .08, r * 1.06], [h * .3, r * 1.12], [h * .55, r * 1.05], [h * .7, r * .9], [h * .8, r * .55], [h * .86, r * .2], [h * .9, r * .16]];
  L.push(`body = loft([${st.map(([z, R], i) => ring(z, R, i * 1.3)).join(',')}],segs=24) | ${S}`);
  const tf = []; for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2; tf.push(`sphere(1,segs=10) | scale(${f(r * .09)},${f(r * .05)},${f(h * .07)}) | rot(${f(18 * Math.sin(a))},${f(18 * Math.cos(a))},0) | move(${f(r * .1 * Math.cos(a))},${f(r * .1 * Math.sin(a))},${f(h * .97)})`); }
  L.push(`tuft = ${tf.map((g, k) => k ? `add(${g})` : g).join(' | ')} | ${S2}`);
  L.push(`tie = torus(${f(r * .17)},0.014,segs=16) | move(0,0,${f(h * .9)}) | add(torus(${f(r * .17)},0.012,segs=16) | move(0,0,${f(h * .87)})) | ${ROPE}`);
  L.push(`tail = tube([${P(r * .17, 0, h * .89)},${P(r * .35, -.03, h * .82)},${P(r * .4, -.05, h * .7)}], r=0.008) | ${ROPE}`);
  return L;
}
// sandbag (60 × 35 × 15 cm): pillow made by beveling a box hard
function sandbag() { return [`bag = box(0.6,0.34,0.14) | bevel(all,0.05,segs=3) | move(0,0,0.07) | ${M('sack', [.62, .56, .4], .97)}`, `seam = box(0.02,0.36,0.1) | move(0.29,0,0.07) | ${M('sack', [.5, .44, .3], .97)}`]; }
// pallet EUR 1.2 × .8 × .144
function pallet() {
  const L = [], tb = .022, bh = .078;
  const top = [-.345, -.1725, 0, .1725, .345].map(y => P(0, y, .144 - tb / 2));
  L.push(`deck = ${top.map((p, i) => i ? `add(box(1.2,0.1,${tb}), at=[${p}])` : `box(1.2,0.1,${tb}) | move${p}`).join(' | ')} | ${WOOD}`);
  const blk = []; [-.5, 0, .5].forEach(x => [-.345, 0, .345].forEach(y => blk.push(P(x, y, tb + bh / 2))));
  L.push(`blocks = ${blk.map((p, i) => i ? `add(box(0.145,0.1,${bh}), at=[${p}])` : `box(0.145,0.1,${bh}) | move${p}`).join(' | ')} | ${DARK}`);
  L.push(`stringers = box(1.2,0.1,${f(tb)}) | move(0,-0.345,${f(tb + bh + tb / 2 - .022)}) | add(box(1.2,0.1,${tb}) | move(0,0.345,${f(tb + bh - tb / 2)})) | ${WOOD2}`);
  L.push(`bottom = ${[-.345, 0, .345].map((y, i) => i ? `add(box(1.2,0.1,${tb}), at=[${P(0, y, tb / 2)}])` : `box(1.2,0.1,${tb}) | move${P(0, y, tb / 2)}`).join(' | ')} | ${WOOD2}`);
  return L;
}
// ammo box (generic metal can, olive): lid, hinge, latch lever, folding handle
function ammoBox(o = {}) {
  const { w = .3, d = .16, h = .19 } = o, L = [];
  L.push(`can = box(${w},${d},${f(h - .03)}) | bevel(vertical,0.01) | move(0,0,${f((h - .03) / 2)}) | ${PAINT('#3c4229', 'olive')}`);
  L.push(`lid = box(${f(w + .012)},${f(d + .012)},0.035) | bevel(sharp,0.006) | move(0,0,${f(h - .0175)}) | ${PAINT('#434a2e', 'olive')}`);
  L.push(`ribs = box(${f(w + .004)},0.006,0.01) | add(box(${f(w + .004)},0.006,0.01), at=[(0,${f(d + .004)},0)]) | move(0,${f(-d / 2 - .002)},0.04) | ${PAINT('#3c4229', 'olive')}`);
  L.push(`latch = box(0.016,0.02,0.07) | move(${f(w / 2 + .006)},0,${f(h - .045)}) | ${IRON}`);
  L.push(`handle = arc_tube(center=(0,0,${f(h + .01)}), rx=0.06, rz=0.035, start=-80, end=80, r=0.007) | ${IRON}`);
  return L;
}
// jerrycan 20 l: .47 × .165 × .345, X stamping, triple handle, spout
function jerrycan(o = {}) {
  const { col = '#4c5634' } = o, w = .345, d = .165, h = .47, L = [];
  L.push(`body = box(${w},${d},${f(h - .05)}) | bevel(vertical,0.02) | bevel(top_rim,0.012) | move(0,0,${f((h - .05) / 2)}) | ${PAINT(col, 'olive')}`);
  const dl = Math.hypot(w * .8, (h - .05) * .78), da = Math.atan2((h - .05) * .78, w * .8) * 180 / Math.PI;
  [-1, 1].forEach(s => [da, -da].forEach((a, i) => L.push(`x${s > 0 ? 'f' : 'b'}${i} = box(${f(dl)},0.012,0.03) | rot(0,${f(a)},0) | move(0,${f(s * (d / 2 + .002))},${f((h - .05) / 2)}) | ${PAINT(col, 'olive')}`)));
  L.push(`rib = box(${f(w + .01)},${f(d + .01)},0.015) | move(0,0,${f((h - .05) * .5)}) | ${PAINT(col, 'olive')}`);
  [-.07, 0, .07].forEach((x, i) => L.push(`hd${i} = box(0.03,0.025,0.06) | move(${f(x)},0,${f(h - .03)}) | ${PAINT(col, 'olive')}`));
  L.push(`grip = cyl(0.012,0.18,axis=x) | move(0,0,${f(h - .005)}) | ${PAINT(col, 'olive')}`);
  L.push(`spout = cyl(0.025,0.04) | rot(0,-30,0) | move(${f(w / 2 - .05)},0,${f(h - .03)}) | add(box(0.06,0.05,0.012) | move(${f(w / 2 - .04)},0,${f(h - .005)})) | ${IRON}`);
  return L;
}
// hurricane lantern: fuel tank, two side air tubes, glowing globe (skyglass) with wire guards, vented top, bail
function lantern() {
  const L = [], TIN = PAINT('#3c4a3a'), TIN2 = PAINT('#2c362c');
  L.push(`tank = revolve([(0,0),(0.08,0),(0.085,0.012),(0.085,0.045),(0.07,0.065),(0.035,0.072),(0,0.072)], segs=28) | ${TIN}`);
  L.push(`cap_fill = cyl(0.012,0.014) | move(0.05,0,0.07) | ${IRON}`);
  L.push(`burner = cyl(0.03,0.02,segs=20) | move(0,0,0.082) | ${BRASS}`);
  L.push(`wick_knob = cyl(0.009,0.03,axis=x,segs=12) | move(0.04,0,0.085) | ${BRASS}`);
  L.push(`globe = revolve([(0,0.09),(0.038,0.09),(0.06,0.12),(0.066,0.16),(0.058,0.2),(0.036,0.225),(0,0.225)], segs=28) | ${M('skyglass', [1, .78, .45], .25)}`);
  L.push(`flame = sphere(1,segs=12) | scale(0.012,0.012,0.028) | move(0,0,0.13) | ${M('skyglass', [1, .62, .25], .3)}`);
  [-1, 1].forEach((s, i) => L.push(`airtube${i} = tube([${P(s * .078, 0, .06)},${P(s * .085, 0, .12)},${P(s * .085, 0, .22)},${P(s * .055, 0, .265)}], r=0.007) | ${TIN}`));
  [45, 135, 225, 315].forEach((a, i) => { const x = .074 * Math.cos(a * Math.PI / 180), y = .074 * Math.sin(a * Math.PI / 180); L.push(`guard${i} = tube([${P(x * .6, y * .6, .095)},${P(x, y, .15)},${P(x * .8, y * .8, .22)}], r=0.0028) | ${IRON}`); });
  L.push(`gring = torus(0.07,0.003,segs=24) | move(0,0,0.16) | ${IRON}`);
  L.push(`top = revolve([(0,0.225),(0.062,0.225),(0.066,0.235),(0.045,0.26),(0.028,0.275),(0,0.275)], segs=28) | ${TIN2}`);
  L.push(`vent = cyl(0.022,0.02,segs=16) | move(0,0,0.285) | add(cyl(0.03,0.004,segs=16) | move(0,0,0.297)) | ${TIN2}`);
  L.push(`bail = arc_tube(center=(0,0,0.27), rx=0.09, rz=0.09, start=-90, end=90, r=0.0035) | ${IRON}`);
  L.push(`grip = cyl(0.008,0.05,axis=x,segs=12) | move(0,0,0.36) | ${M('oak', [.3, .2, .12], .7)}`);
  return L;
}
// wooden bucket with iron bands + rope handle
function bucket() {
  const L = [];
  L.push(`pail = revolve([(0,0),(0.13,0),(0.16,0.3),(0.145,0.3),(0.12,0.02),(0,0.02)], segs=16) | ${WOOD}`);
  [.05, .25].forEach((z, i) => L.push(`band${i} = torus(${f(.133 + z * .1)},0.008,segs=24) | move(0,0,${z}) | ${IRON}`));
  L.push(`bail = arc_tube(center=(0,0,0.3), rx=0.16, rz=0.1, start=-90, end=90, r=0.006) | ${ROPE}`);
  return L;
}
// cardboard box with half-open flaps + tape
function carton(o = {}) {
  const { w = .5, d = .35, h = .32, open = false } = o, L = [], C = M('cardboard', [.66, .5, .32], .95);
  L.push(`box0 = box(${w},${d},${h}) | bevel(sharp,0.004) | move(0,0,${f(h / 2)}) | ${C}`);
  if (open) { L.push(`flapA = box(${w},0.004,${f(d / 2)}) | rot(-25,0,0) | move(0,${f(-d / 2 - .03)},${f(h + d / 4 - .02)}) | ${C}`); L.push(`flapB = box(${w},0.004,${f(d / 2)}) | rot(30,0,0) | move(0,${f(d / 2 + .03)},${f(h + d / 4 - .02)}) | ${C}`); }
  else L.push(`tape = box(0.05,${f(d + .004)},0.003) | move(0,0,${f(h + .0015)}) | add(box(0.05,0.003,0.08) | move(0,${f(-d / 2 - .0015)},${f(h - .04)})) | ${M('paint', [.78, .7, .52], .4)}`);
  return L;
}
// sea chest / spice chest with domed lid, iron corners, hasp, rope handles
function chest(o = {}) {
  const { w = .9, d = .5, h = .45 } = o, L = [];
  L.push(`base = box(${w},${d},${f(h * .62)}) | bevel(sharp,0.01) | move(0,0,${f(h * .31)}) | ${WOOD}`);
  L.push(`lid = cyl(${f(d / 2)},${w},segs=16,axis=x) | intersect(box(${f(w + .1)},${f(d + .1)},${f(d / 2)}) | move(0,0,${f(d / 4)})) | scale(1,1,${f(h * .38 / (d / 2))}) | move(0,0,${f(h * .62)}) | ${WOOD2}`);
  [-w * .3, 0, w * .3].forEach((x, i) => L.push(`band${i} = box(0.04,${f(d + .012)},${f(h * .62 + .006)}) | move(${f(x)},0,${f(h * .31)}) | ${IRON}`));
  L.push(`corners = box(0.07,0.07,${f(h * .62 + .01)}) | add(box(0.07,0.07,${f(h * .62 + .01)}), at=[${P(w - .06, 0, 0)},${P(0, d - .06, 0)},${P(w - .06, d - .06, 0)}]) | move(${f(-w / 2 + .03)},${f(-d / 2 + .03)},${f(h * .31)}) | ${IRON}`);
  L.push(`hasp = box(0.06,0.015,0.1) | move(0,${f(-d / 2 - .01)},${f(h * .6)}) | add(cyl(0.02,0.015,axis=y) | move(0,${f(-d / 2 - .02)},${f(h * .55)})) | ${BRASS}`);
  [-1, 1].forEach((s, i) => L.push(`rh${i} = torus(0.05,0.01,segs=16) | rot(0,90,0) | move(${f(s * (w / 2 + .02))},0,${f(h * .4)}) | ${ROPE}`));
  return L;
}
// rope coil on the deck
function ropeCoil() { return [0, 1, 2, 3].map(i => `coil${i} = torus(${f(.25 - i * .045)},0.022,segs=16) | move(0,0,${f(.022 + (i % 2) * .01)}) | ${ROPE}`).concat([`end = tube([(0.25,0,0.03),(0.33,0.12,0.02),(0.42,0.1,0.02)], r=0.02) | ${ROPE}`]); }
// admiralty anchor (generic): shank, arms with flukes, stock, ring
function anchor() {
  const L = [];
  L.push(`shank = box(0.12,0.1,2.0) | bevel(vertical,0.03) | move(0,0,1.05) | ${IRON}`);
  L.push(`arms = arc_tube(center=(0,0,0.65), rx=0.7, rz=0.6, start=-165, end=-15, r=0.06) | ${IRON}`);
  [-1, 1].forEach((s, i) => L.push(`fluke${i} = extrude2d([(0,0),(0.18,0.08),(0.05,0.34)], z0=-0.03, z1=0.03) | rot(90,0,${s > 0 ? 0 : 180}) | move(${f(s * .67)},0,${f(.47)}) | ${IRON}`));
  L.push(`stock = cyl(0.06,1.6,axis=y) | move(0,0,1.85) | ${DARK}`);
  L.push(`ring = torus(0.13,0.025,segs=20) | rot(90,0,0) | move(0,0,2.15) | ${IRON}`);
  return L;
}
// wooden picket fence segment 2.4 m
function fence(o = {}) {
  const { len = 2.4, h = 1.0, col = null } = o, L = [], Wm = col ? PAINT(col) : WOOD, n = Math.round(len / .16);
  L.push(`posts = box(0.09,0.09,${f(h + .15)}) | add(box(0.09,0.09,${f(h + .15)}), at=[${P(len, 0, 0)}]) | move(${f(-len / 2)},0,${f((h + .15) / 2)}) | ${DARK}`);
  L.push(`rails = box(${len},0.04,0.08) | add(box(${len},0.04,0.08), at=[${P(0, 0, h * .55)}]) | move(0,0.06,${f(h * .2)}) | ${Wm}`);
  const pk = []; for (let i = 0; i < n; i++) pk.push(P(-len / 2 + .08 + i * len / n, .1, h / 2));
  L.push(`pickets = ${pk.map((p, i) => (i ? `add(box(0.085,0.02,${f(h)}) | cut(box(0.1,0.04,0.1) | rot(0,45,0) | move(0.06,0,${f(h / 2)})) | cut(box(0.1,0.04,0.1) | rot(0,45,0) | move(-0.06,0,${f(h / 2)})), at=[${p}])` : `box(0.085,0.02,${f(h)}) | cut(box(0.1,0.04,0.1) | rot(0,45,0) | move(0.06,0,${f(h / 2)})) | cut(box(0.1,0.04,0.1) | rot(0,45,0) | move(-0.06,0,${f(h / 2)})) | move${p}`)).join(' | ')} | ${Wm}`);
  return L;
}
// ladder 3 m leaning-ready (straight)
function ladder(o = {}) {
  const { h = 3, w = .45 } = o, L = [], n = Math.round(h / .3);
  L.push(`rails = box(0.05,0.035,${h}) | bevel(vertical,0.008) | add(box(0.05,0.035,${h}) | bevel(vertical,0.008), at=[${P(w, 0, 0)}]) | move(${f(-w / 2)},0,${f(h / 2)}) | ${WOOD}`);
  L.push(`rungs = cyl(0.016,${w},axis=x) | array(${n},(0,0,0.3)) | move(0,0,0.25) | ${WOOD2}`);
  return L;
}
// rough wooden bench / trestle
function bench() { return [`top = box(1.6,0.3,0.05) | bevel(sharp,0.008) | move(0,0,0.45) | ${WOOD}`, `legs = box(0.06,0.26,0.42) | add(box(0.06,0.26,0.42), at=[(1.3,0,0)]) | move(-0.65,0,0.21) | ${WOOD2}`, `brace = box(1.3,0.04,0.06) | move(0,0,0.15) | ${WOOD2}`]; }
// industrial shelf with crates (storage rack)
function rack() {
  const L = [], w = 2, d = .6, h = 2.2;
  L.push(`uprights = box(0.06,0.06,${h}) | add(box(0.06,0.06,${h}), at=[${P(w, 0, 0)},${P(0, d, 0)},${P(w, d, 0)}]) | move(${f(-w / 2)},${f(-d / 2)},${f(h / 2)}) | ${PAINT('#2f4a6a')}`);
  L.push(`beams = ${[.15, .9, 1.65].map((z, i) => (i ? `add(box(${w},0.05,0.09), at=[${P(0, 0, z)}])` : `box(${w},0.05,0.09) | move${P(0, 0, z)}`)).join(' | ')} | add(box(${w},0.05,0.09) | move(0,${f(d)},0.15)) | add(box(${w},0.05,0.09) | move(0,${f(d)},0.9)) | add(box(${w},0.05,0.09) | move(0,${f(d)},1.65)) | move(0,${f(-d / 2)},0) | ${PAINT('#c46a24')}`);
  L.push(`decks = box(${w},${d},0.025) | array(3,(0,0,0.75)) | move(0,0,0.2) | ${WOOD}`);
  return L;
}
// wheelbarrow
function wheelbarrow() {
  const L = [];
  L.push(`tray = loft([(0.2,[(-0.35,-0.25),(0.3,-0.2),(0.3,0.2),(-0.35,0.25)]),(0.55,[(-0.55,-0.36),(0.48,-0.33),(0.48,0.33),(-0.55,0.36)])]) | shell(0.012, open_top=true) | ${PAINT('#4b6a3c')}`);
  L.push(`handles = box(1.4,0.035,0.035) | add(box(1.4,0.035,0.035), at=[(0,0.5,0)]) | rot(0,-6,0) | move(-0.2,-0.25,0.33) | ${WOOD}`);
  L.push(`wheel = cyl(0.2,0.08,segs=24,axis=y) | move(0.6,0,0.2) | ${M('black', [.08, .08, .08], .9)}`);
  L.push(`hub = cyl(0.06,0.1,axis=y) | move(0.6,0,0.2) | ${IRON}`);
  L.push(`legs = box(0.03,0.03,0.25) | add(box(0.03,0.03,0.25), at=[(0,0.44,0)]) | move(-0.45,-0.22,0.12) | ${IRON}`);
  return L;
}
// stack of 3 crates as one prop (handy for set dressing)
function crateStack() {
  const a = crate({ w: .8, d: .5, h: .5 }).map(l => l.replace(/^(\w+) =/, 'a_$1 =')),
    b = crate({ w: .8, d: .5, h: .5 }).map(l => l.replace(/^(\w+) =/, 'b_$1 =') + ' | move(0.85,0.05,0)'),
    c = crate({ w: .6, d: .45, h: .4, slats: 2 }).map(l => l.replace(/^(\w+) =/, 'c_$1 =') + ' | rot(0,0,12) | move(0.42,0,0.5)');
  return [...a, ...b, ...c];
}
// absolute 'at' + later move() double-offsets inside add(): rebuild lines that use add(..., at=) then move() so
// the move happens AFTER the adds (same fix as kit-ruang's relAdds)
function relAdds(line) {
  const parts = []; let d = 0, cur = '';
  for (let i = 0; i < line.length; i++) { const c = line[i]; if (c === '(' || c === '[') d++; if (c === ')' || c === ']') d--;
    if (d === 0 && line.startsWith(' | ', i)) { parts.push(cur); cur = ''; i += 2; continue; } cur += c; }
  parts.push(cur); return parts.join(' | ');
}

export const ITEMS = {
  peti: () => crate(), 'peti-besar': () => crate({ w: 1.2, d: .8, h: .8, slats: 4 }), 'peti-kecil': () => crate({ w: .5, d: .35, h: .32, slats: 2, straps: false }),
  'peti-tumpuk': crateStack, drum: () => drum(), 'drum-merah': () => drum({ col: '#8a2a20', rust: true }), 'drum-olive': () => drum({ col: '#4e5536' }),
  tong: () => barrel(), karung: () => sack(), 'karung-rebah': () => sack({ lying: true }), 'karung-pasir': sandbag, palet: pallet,
  amunisi: () => ammoBox(), jerigen: () => jerrycan(), lentera: lantern, ember: bucket, kardus: () => carton(), 'kardus-buka': () => carton({ open: true, w: .45, d: .35, h: .3 }),
  'peti-rempah': () => chest(), tali: ropeCoil, jangkar: anchor, pagar: () => fence(), 'pagar-putih': () => fence({ col: '#e8e4da' }), tangga: () => ladder(),
  bangku: bench, rak: rack, gerobak: wheelbarrow,
};
if (process.argv[1] && process.argv[1].endsWith('kit-barang.mjs')) {
  for (const [k, fn] of Object.entries(ITEMS)) {
    let L = fn(); L = L.map(l => /^ *nails = /.test(l) ? l : l);
    const nl = L.findIndex(l => /(^|_)nails = /.test(l));
    if (nl >= 0) { const pre = L[nl].match(/^(\w*nails) = /)[1], suf = L[nl].split(` | ${IRON}`)[1] || ''; const pts = [...L[nl].split(` | ${IRON}`)[0].matchAll(/\((-?[\d.]+),(-?[\d.]+),(-?[\d.]+)\)/g)].map(m => `(${m[1]},${m[2]},${m[3]})`);
      L[nl] = nailsLine(pts).replace(/^nails/, pre) + suf; }
    fs.writeFileSync(`${OUT}/barang-${k}.forma`, `# Barang YT-Perang — "${k}" (dibuat oleh tools/forma/kit-barang.mjs)\n` + L.map(relAdds).join('\n') + '\n');
  }
  console.log(Object.keys(ITEMS).length, 'barang →', OUT);
}
