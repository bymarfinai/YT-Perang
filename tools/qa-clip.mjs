// Clipping / framing audit per shot (frame at the middle of every beat).
//   node tools/qa-clip.mjs NNN [--all]
// Reports, for things that are inside the camera frustum:
//   CAM   camera inside a solid prop mesh box            (camera passes through an object)
//   CHAR  character card standing inside a prop mesh box (body or feet go through an object)
//   PROP  two different props whose mesh boxes overlap a lot (asset goes through another asset)
//   EDGE  character card partly outside the frame (cut off head/feet)
// Rooms, sea, ground, sky, FX and the rails/wires of a prop itself are ignored.
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright'; import { buildEpisode, EP_DIR } from './lib.mjs';
const n = process.argv[2]; const dir = fs.readdirSync(EP_DIR).find(d => d.startsWith(n)); const html = buildEpisode(dir);
let b; for (const channel of ['chrome', 'msedge', undefined]) { try { b = await chromium.launch({ channel, args: ['--enable-unsafe-swiftshader'] }); break; } catch {} }
const p = await b.newPage({ viewport: { width: 270, height: 480 } }); await p.goto(pathToFileURL(html).href + '?render=1');
await p.waitForFunction('window.__ready===true', null, { timeout: 120000 });
const shots = await p.evaluate('window.__SHOTS'), END = await p.evaluate('window.__END');
const rows = [];
for (let i = 0; i < shots.length - 1; i++) {
  const [t0, id] = shots[i], t1 = Math.min(shots[i + 1][0], END); if (t1 <= t0) continue; const t = (t0 + t1) / 2;
  await p.evaluate(tt => window.__drawFrame(tt), t);
  const r = await p.evaluate(() => {
    const T = window.THREE, sc = window.__scene, cam = window.__camera, LC = window.__LCARD, LF = window.__LFX;
    cam.updateMatrixWorld(true); const fr = new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    const vis = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
    const top = o => { let q = o; while (q.parent && q.parent !== sc) q = q.parent; return q; };
    const skipTop = q => q.userData.room || q.userData.noclip || q.userData.hollow || q.name === 'room' || /sky|ground/i.test(q.name || '');
    const props = [], chars = [];
    const inLocal = (P, v, m) => { if (!P.o.geometry.boundingBox) P.o.geometry.computeBoundingBox(); const lb = P.o.geometry.boundingBox.clone(); const sz = lb.getSize(new T.Vector3()); if (Math.min(sz.x, sz.y, sz.z) < 2 * m + .02) return false; lb.expandByScalar(-m); return lb.containsPoint(P.o.worldToLocal(v.clone())); };
    sc.traverse(o => {
      if (!o.isMesh || !vis(o)) return; if (o.layers.mask & (1 << LF)) return;
      if (o.layers.mask & (1 << LC)) { const tp = top(o); if (tp.userData && tp.userData.isChar || o.userData.isChar) chars.push(o); return; }
      const tp = top(o); if (skipTop(tp) || o.userData.noclip) return; if (o.material && (o.material.transparent && o.material.opacity < .35)) return;
      const bx = new T.Box3().setFromObject(o); const s = bx.getSize(new T.Vector3());
      if (s.x > 120 || s.z > 120) return;                    // ground / sea / big backdrops
      const thin = Math.min(s.x, s.y, s.z); if (thin < .03) return;                       // wires, lines, decals
      props.push({ o, tp, bx, s });
    });
    const name = q => (q.name || q.type) + '@' + q.position.toArray().map(v => v.toFixed(0)).join(',');
    const out = [];
    const cp = cam.position;
    for (const P of props) { if (inLocal(P, cp, .05) && P.s.x * P.s.y * P.s.z > .2) out.push('CAM  in ' + name(P.tp)); }
    for (const c of chars) {
      c.updateMatrixWorld(true); const base = c.getWorldPosition(new T.Vector3()); const h = (c.geometry.boundingBox || (c.geometry.computeBoundingBox(), c.geometry.boundingBox)).getSize(new T.Vector3()).y * c.scale.y;
      if (h < .2) continue;
      if (c.material && c.material.visible === false) continue;   // kartu 2D yang disembunyikan (mis. Opa saat HOST3D)
      const box = new T.Box3().setFromObject(c); if (!fr.intersectsBox(box)) continue;
      // frame edges
      const pts = [new T.Vector3(base.x, box.max.y - .02, base.z), new T.Vector3(base.x, box.min.y + .05, base.z)].map(v => v.project(cam));
      const hx = new T.Vector3(base.x, box.max.y - (box.max.y - box.min.y) * .12, base.z).project(cam); if (hx.z < 1 && (pts[0].y > 1.0 || Math.abs(hx.x) > .97)) out.push('EDGE ' + c.name + ' kepala terpotong frame');
      const probes = [.12, .35, .55].map(k => new T.Vector3(base.x, box.min.y + (box.max.y - box.min.y) * k, base.z));
      for (const P of props) { if (P.s.y < .25) continue; const hit = probes.filter(v => inLocal(P, v, .06)).length; if (hit >= 2) { out.push('CHAR ' + c.name + ' menembus ' + name(P.tp) + ' [' + P.s.toArray().map(v => v.toFixed(1)).join('x') + ']'); break; } }
    }
    // prop-prop overlap between different top-level objects, inside the frustum
    const inF = props.filter(P => fr.intersectsBox(P.bx) && P.s.x * P.s.y * P.s.z > .05);
    const seen = new Set();
    for (let a = 0; a < inF.length; a++) for (let c = a + 1; c < inF.length; c++) {
      const A = inF[a], B = inF[c]; if (A.tp === B.tp) continue; if (A.tp.userData.isChar || B.tp.userData.isChar) continue; /* tokoh 3D × benda: dicek lebih teliti oleh qa-tembus (gerbang 4) */ const veg = q => /tree|palm|fern|bush|shrub|reed/i.test(q.name || ''); if (veg(A.tp) && veg(B.tp)) continue; const key = A.tp.uuid < B.tp.uuid ? A.tp.uuid + B.tp.uuid : B.tp.uuid + A.tp.uuid; if (seen.has(key)) continue;
      const I = A.bx.clone().intersect(B.bx); if (I.isEmpty()) continue; const iv = I.getSize(new T.Vector3()); const vol = iv.x * iv.y * iv.z;
      const va = A.s.x * A.s.y * A.s.z, vb = B.s.x * B.s.y * B.s.z; if (!(vol > .25 * Math.min(va, vb) && vol > .02)) continue;
      // confirm in oriented space: B's local box corners → A's local frame, intersect with A's local box (kills false hits from rotated long meshes)
      const lb = o => { if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); return o.geometry.boundingBox; };
      const la = lb(A.o), lbB = lb(B.o), inv = new T.Matrix4().copy(A.o.matrixWorld).invert(), bb = new T.Box3();
      for (let k = 0; k < 8; k++) bb.expandByPoint(new T.Vector3(k & 1 ? lbB.max.x : lbB.min.x, k & 2 ? lbB.max.y : lbB.min.y, k & 4 ? lbB.max.z : lbB.min.z).applyMatrix4(B.o.matrixWorld).applyMatrix4(inv));
      const J = la.clone().intersect(bb); if (J.isEmpty()) continue; const js = J.getSize(new T.Vector3()), jv = js.x * js.y * js.z, sa = la.getSize(new T.Vector3()), sb = bb.getSize(new T.Vector3());
      if (jv > .25 * Math.min(sa.x * sa.y * sa.z, sb.x * sb.y * sb.z)) { seen.add(key); out.push('PROP ' + name(A.tp) + ' × ' + name(B.tp)); }
    }
    return [...new Set(out)].slice(0, 12);
  });
  rows.push([id, t.toFixed(1), r]);
}
await b.close();
let bad = 0; for (const [id, t, r] of rows) { if (!r.length && !process.argv.includes('--all')) continue; bad += r.length; console.log(`${id.padEnd(10)} ${t.padStart(5)}s  ${r.length ? r.join('\n                  ') : 'ok'}`); }
console.log(`${dir}: ${bad} temuan di ${rows.filter(x => x[2].length).length}/${rows.length} shot`);
