// Kit kendaraan realistis (Forma): bentuk mengikuti benda asli, ukuran 1:1 dalam meter.
// Frame: x = lebar, y = panjang (DEPAN di -y), z = atas, roda menapak z = 0. Di engine depan menghadap +z.
// Teknik bodi: siluet SAMPING (banyak titik) ∩ DENAH (sudut membulat) ∩ PENAMPANG (tumblehome) → satu solid
// yang melengkung ke tiga arah. Kaca, pilar, atap, bemper, strip, lis = potongan dari solid yang sama
// (intersect/cut lalu sedikit di-scale keluar), jadi semuanya ikut lekuk bodi.
// Bagian yang dianimasikan dipisah jadi node bernama `r_<id>_*` (roda: berputar di sumbu x) → engine
// mengelompokkannya per <id> dengan pivot di tengah (userData.parts.r_fl, …).
// Nama material = kontrak formaDress: paint, chrome, rubber, black, trim, glass, skyglass (menyala), plate.
// Pakai: node tools/forma/kit-kendaraan.mjs → assets/forma/src/kendaraan-*.forma
import fs from 'node:fs';
const OUT = 'assets/forma/src';
const f = n => +(+n).toFixed(4);
const M = (name, c, r = .8, m = 0) => `mat("${name}", color=(${c.map(f).join(',')}), roughness=${r}, metallic=${m})`;
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const pts2 = a => `[${a.map(([x, y]) => `(${f(x)},${f(y)})`).join(',')}]`;
const P = (x, y, z) => `(${f(x)},${f(y)},${f(z)})`;
// one primitive repeated at absolute points: prim | add(prim, at=[relative]) | move(first)   (move AFTER all adds)
const multi = (prim, pts) => `${prim}${pts.length > 1 ? ` | add(${prim}, at=[${pts.slice(1).map(([x, y, z]) => P(x - pts[0][0], y - pts[0][1], z - pts[0][2])).join(',')}])` : ''} | move${P(...pts[0])}`;
// smooth closed curve through control points (Catmull-Rom), n samples per span
function cr(cp, n = 4, closed = false) {
  const out = [], N = cp.length, g = i => closed ? cp[(i + N) % N] : cp[Math.max(0, Math.min(N - 1, i))];
  for (let i = 0; i < (closed ? N : N - 1); i++) for (let k = 0; k < n; k++) {
    const t = k / n, p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    out.push([0, 1].map(j => .5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t * t + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t * t * t)));
  }
  if (!closed) out.push(cp[N - 1]);
  return out;
}
// rounded-rectangle outline (half sizes a,b; corner radii rf front (-y) / rr rear), n pts per corner
function rrect(a, b, rf, rr, n = 5, bulgeF = 0, bulgeR = 0) {
  const o = [], arc = (cx, cy, r, a0) => { for (let k = 0; k <= n; k++) { const t = (a0 + 90 * k / n) * Math.PI / 180; o.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]); } };
  arc(a - rf, -b + rf, rf, -90); arc(a - rr, b - rr, rr, 0); o.push([0, b + bulgeR]); arc(-a + rr, b - rr, rr, 90); arc(-a + rf, -b + rf, rf, 180); o.push([0, -b - bulgeF]);
  return o;
}
// tyre + hubcap pair as named spin parts (axis x). side = ±1
function wheel(L, id, x, y, R, W, o = {}) {
  const t = [], rim = o.rim ?? R * .62, s = Math.sign(x) || 1;
  // tyre section revolved: tread, rounded shoulders, sidewall, bead
  t.push([rim * .98, -W / 2 + .01], [R * .9, -W / 2], [R * .97, -W / 2 + W * .12], [R, -W / 2 + W * .3], [R, W / 2 - W * .3], [R * .97, W / 2 - W * .12], [R * .9, W / 2], [rim * .98, W / 2 - .01]);
  L.push(`r_${id}_tyre = revolve(${pts2(t)}, segs=28) | rot(0,90,0) | move${P(x, y, R)} | ${o.rubber}`);
  // steel wheel / hubcap: dished disc with a raised centre, sits just inside the outer sidewall
  const hc = [[0, 0], [rim * .95, 0], [rim, W * .12], [rim * .82, W * .2], [rim * .45, W * .24], [rim * .3, W * .32], [0, W * .32]];
  L.push(`r_${id}_hub = revolve(${pts2(hc)}, segs=24) | rot(0,${s > 0 ? 90 : -90},0) | move${P(x + s * (W / 2 - W * .3), y, R)} | ${o.hub}`);
}

const PAINT = (c, r = .32, m = .15) => M('paint', hex(c), r, m);
const CHROME = M('chrome', [.86, .87, .9], .12, 1), RUBBER = M('rubber', [.06, .06, .065], .85), BLACK = M('black', [.03, .03, .035], .55),
  TRIM = M('trim', [.05, .05, .055], .4, .2), GLASS = M('glass', [.1, .13, .16], .05, .3), PLATE = M('plate', [.9, .9, .86], .5),
  LAMP = c => M('skyglass', c, .2);

export const KENDARAAN = {
  /* Taksi kuning New York generik era 1990–2000-an (sedan full-size bodi-di-rangka, tanpa merek/logo).
     Ukuran: P 5,20 × L 1,95 × T 1,45 m (badan), wheelbase 2,90 m, track 1,60 m, ban 225/60R16 (Ø 0,69 m).
     Referensi proporsi: sedan polisi/taksi full-size AS 1992–2011 (P 5,39 / L 1,98 / T 1,46 / WB 2,91). */
  taksi: () => {
    const L = [], Y = PAINT('#f3bd12'), W = .975, FA = -1.5, RA = 1.4, R = .345;
    // ---- three views of the body
    const side = cr([[-2.6, .27], [-2.63, .44], [-2.63, .66], [-2.58, .79], [-2.2, .84], [-1.45, .9], [-.98, .955],
      [-.62, 1.16], [-.26, 1.39], [-.05, 1.44], [.55, 1.45], [1.0, 1.42], [1.18, 1.37], [1.5, 1.15], [1.72, 1.0],
      [2.1, .985], [2.48, .975], [2.6, .93], [2.635, .72], [2.63, .45], [2.58, .27], [1.9, .2], [-1.9, .2]], 4, true);
    const plan = rrect(W, 2.64, .32, .26, 6, .03, .02);
    const sec = cr([[0, .18], [.86, .18], [.95, .26], [.975, .42], [.982, .62], [.975, .86], [.95, .95], [.9, .98],
      [.84, 1.12], [.78, 1.3], [.74, 1.41], [.62, 1.46], [0, 1.47], [-.62, 1.46], [-.74, 1.41], [-.78, 1.3], [-.84, 1.12],
      [-.9, .98], [-.95, .95], [-.975, .86], [-.982, .62], [-.975, .42], [-.95, .26], [-.86, .18]], 3, true);
    L.push(`_side = extrude2d(${pts2(side)}, z0=-1.2, z1=1.2) | rot(90,0,90)`);
    L.push(`_plan = extrude2d(${pts2(plan)}, z0=0, z1=2)`);
    L.push(`_sec = extrude2d(${pts2(sec)}, z0=-3, z1=3) | rot(90,0,0)`);
    L.push(`_B = _side | intersect(_plan) | intersect(_sec)`);
    // wheel arches (slightly taller than round), body below the beltline
    const arch = `cyl(0.415,2.4,segs=36,axis=x) | scale(1,1.06,1)`;
    L.push(`_arches = ${arch} | move(0,${f(FA)},0.36) | add(${arch} | move(0,${f(RA)},0.36))`);
    // greenhouse zone: above the beltline, between the cowl and the rear deck (hood + trunk lid stay paint)
    L.push(`_GZ = box(2.2,2.68,0.8) | move(0,0.36,1.35)`);
    L.push(`body = _B | cut(_GZ) | cut(_arches) | ${Y}`);
    // wheel-well liners: a 25 mm dark band just inside the arch cut
    L.push(`_wells = cyl(0.395,2.4,segs=36,axis=x) | scale(1,1.06,1) | move(0,${f(FA)},0.36) | add(cyl(0.395,2.4,segs=36,axis=x) | scale(1,1.06,1) | move(0,${f(RA)},0.36))`);
    L.push(`tubs = ${multi('cyl(0.4,0.04,segs=28,axis=x)', [[-.6, FA, .36], [.6, FA, .36], [-.6, RA, .36], [.6, RA, .36]])} | ${BLACK}`);   // inner wheelhouse walls: no daylight through the arches
    L.push(`wells = _B | cut(_GZ) | intersect(_arches) | cut(_wells) | ${BLACK}`);
    // greenhouse: glass core + painted shell (roof + A/B/C pillars) left over after cutting the window openings
    L.push(`_G = _B | intersect(_GZ)`);
    L.push(`glass = _G | ${GLASS}`);
    const dloF = cr([[-.86, .985], [-.5, 1.18], [-.2, 1.355], [.1, 1.375], [.24, 1.375], [.24, .985]], 3);
    const dloR = cr([[.37, .985], [.37, 1.375], [.85, 1.365], [1.03, 1.33], [1.2, 1.2], [1.3, 1.07], [1.33, .985]], 3);
    const ws = [[-.8, .9], [.8, .9], [.78, 1.0], [.66, 1.37], [.5, 1.41], [-.5, 1.41], [-.66, 1.37], [-.78, 1.0]];
    L.push(`_dlo = extrude2d(${pts2(dloF)}, z0=-1.3, z1=1.3) | rot(90,0,90) | add(extrude2d(${pts2(dloR)}, z0=-1.3, z1=1.3) | rot(90,0,90))`);
    L.push(`_ws = extrude2d(${pts2(ws)}, z0=-3, z1=3) | rot(90,0,0)`);
    L.push(`roof = _G | scale(1.012,1.004,1.006) | cut(_dlo) | cut(_ws) | ${Y}`);
    // black rubber surround at the base of every window (beltline)
    L.push(`belt = _B | intersect(box(2.2,2.7,0.05) | move(0,0.365,0.945)) | scale(1.012,1.006,1) | ${TRIM}`);
    // door seams (shallow grooves), cut into the body skin on both sides
    const seam = [];[-.9, .3, 1.36].forEach(y => [-.975, .975].forEach(x => seam.push([x, y, .63])));
    L.push(`seams = _B | intersect(${multi('box(0.06,0.012,0.6)', seam)}) | scale(1.006,1,1) | ${TRIM}`);
    // black protective side moulding (mid door) — conforms to the side bulge
    L.push(`molding = _B | intersect(box(2.2,4.2,0.06) | move(0,-0.05,0.53)) | cut(_arches) | scale(1.014,1,1) | ${TRIM}`);
    // checker band: two rows of alternating black squares just under the beltline, front door → rear door
    const sq = .075, chk = [];
    for (let k = 0; k < 28; k++) chk.push([0, -.86 + (k + .5) * sq, .74 + (k % 2 + .5) * sq]);   // two rows, alternating
    L.push(`_chk = ${multi(`box(2.4,${f(sq + .004)},${f(sq + .004)})`, chk)}`);
    L.push(`checker = _B | intersect(_chk) | intersect(box(2.2,6,0.79) | move(0,0,0.555)) | scale(1.008,1,1) | ${BLACK}`);
    // bumpers: wraparound chrome, a slice of the body pushed outward
    L.push(`bumpers = _B | intersect(box(2.2,0.42,0.2) | move(0,-2.48,0.42) | add(box(2.2,0.42,0.2) | move(0,2.48,0.42))) | scale(1.015,1.018,1) | ${CHROME}`);
    L.push(`bumpstrip = _B | intersect(box(2.2,0.42,0.05) | move(0,-2.48,0.42) | add(box(2.2,0.42,0.05) | move(0,2.48,0.42))) | scale(1.02,1.024,1) | ${RUBBER}`);
    // front: grille (black recess + chrome surround), headlamps, amber parking lamps
    L.push(`grille = box(0.86,0.06,0.16) | bevel(sharp,0.015) | move(0,-2.62,0.64) | ${BLACK}`);
    L.push(`grillebar = box(0.9,0.03,0.02) | add(box(0.9,0.03,0.02), at=[(0,0,0.08),(0,0,0.16)]) | add(box(0.02,0.03,0.18) | add(box(0.02,0.03,0.18), at=[(0.88,0,0)]) | move(-0.44,0,0.08)) | move(0,-2.645,0.56) | ${CHROME}`);
    L.push(`heads = box(0.3,0.05,0.13) | bevel(sharp,0.02) | add(box(0.3,0.05,0.13) | bevel(sharp,0.02), at=[(1.24,0,0)]) | move(-0.62,-2.615,0.66) | ${LAMP([1, .97, .88])}`);
    L.push(`parks = box(0.16,0.05,0.07) | add(box(0.16,0.05,0.07), at=[(1.6,0,0)]) | move(-0.8,-2.58,0.55) | ${LAMP([1, .55, .12])}`);
    // rear: wraparound tail lamps, plate recess (blank), trunk lock
    L.push(`tails = box(0.36,0.05,0.16) | bevel(sharp,0.02) | add(box(0.36,0.05,0.16) | bevel(sharp,0.02), at=[(1.3,0,0)]) | move(-0.65,2.62,0.75) | ${LAMP([.92, .08, .05])}`);
    L.push(`plate = box(0.31,0.02,0.16) | move(0,2.65,0.62) | ${PLATE}`);
    // door handles, mirrors (stalk + housing), antenna
    L.push(`handles = box(0.02,0.14,0.035) | add(box(0.02,0.14,0.035), at=[(0,1.16,0),(1.99,0,0),(1.99,1.16,0)]) | move(-0.995,-0.1,0.86) | ${CHROME}`);
    L.push(`mirrors = ${multi('box(0.16,0.05,0.04)', [[-.94, -.84, 1.0], [.94, -.84, 1.0]])} | add(${multi('box(0.17,0.07,0.12) | bevel(sharp,0.025)', [[-1.05, -.86, 1.06], [1.05, -.86, 1.06]])}) | ${BLACK}`);
    L.push(`antenna = cyl(0.004,0.75,segs=6) | move(0.6,2.2,1.35) | ${BLACK}`);
    // roof sign (transverse, lit), TAXI lettering on front and back faces
    L.push(`signbase = box(0.86,0.24,0.04) | bevel(sharp,0.012) | move(0,0.15,1.485) | ${BLACK}`);
    L.push(`sign = box(0.82,0.2,0.24) | bevel(sharp,0.035,segs=2) | move(0,0.15,1.62) | ${LAMP([1, .94, .72])}`);
    L.push(`signtext = text3d("TAXI", height=0.13, depth=0.012) | rot(90,0,0) | move(0,0.044,1.555) | add(text3d("TAXI", height=0.13, depth=0.012) | rot(90,0,180) | move(0,0.256,1.555)) | ${BLACK}`);
    // tyres + hubcaps (named spin groups)
    const wo = { rubber: RUBBER, hub: M('chrome', [.78, .79, .8], .25, .9) };
    wheel(L, 'fl', -.8, FA, R, .225, wo); wheel(L, 'fr', .8, FA, R, .225, wo); wheel(L, 'rl', -.8, RA, R, .225, wo); wheel(L, 'rr', .8, RA, R, .225, wo);
    // underbody (dark) so the gap under the sills reads as shadow, not daylight
    L.push(`under = box(1.7,4.4,0.12) | move(0,0,0.23) | ${BLACK}`);
    return L;
  },
};

export { f, M, hex, pts2, P, multi, cr, rrect, wheel };

if (import.meta.url === `file://${process.argv[1]}`) {
  fs.mkdirSync(OUT, { recursive: true });
  const only = process.argv.slice(2);
  for (const [k, fn] of Object.entries(KENDARAAN)) if (!only.length || only.includes(k))
    fs.writeFileSync(`${OUT}/kendaraan-${k}.forma`, `# Kit kendaraan YT-Perang — "${k}" (dibuat oleh tools/forma/kit-kendaraan.mjs; edit generatornya, bukan file ini)\n` + fn().join('\n') + '\n');
  console.log('✔', Object.keys(KENDARAAN).length, 'kendaraan →', OUT);
}
