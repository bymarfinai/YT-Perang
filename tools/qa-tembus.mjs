// Cek "nembus" (tembus/clipping) untuk tokoh 3D dan benda yang mereka pegang, di SEPANJANG episode.
//   node tools/qa-tembus.mjs NNN [--step 0.25] [--from 0] [--to END]
// qa-clip hanya mengecek 1 frame per shot dan mengabaikan dinding ruangan; alat ini mengecek tiap 0,25 dtk:
//   DINDING  titik badan/benda pegangan keluar dari ruang dalam makeRoom (lewat dinding/panel kayu)
//   BENDA    titik badan/benda pegangan ada DI DALAM benda padat lain (kursi, meja, peti, kendaraan...)
//   TOKOH    badan/lengan satu tokoh masuk ke badan tokoh lain (berdiri berimpit)
//   TANGAN   hanya telapak tangan yang masuk (memegang benda) — dicatat, tidak dihitung gagal
// Hanya yang terlihat kamera (di dalam frustum) yang dilaporkan. Temuan berurutan digabung jadi rentang waktu.
// Pengecualian sengaja: const QA_TEMBUS_OK=['tech×desk', ...] di story.js (cocok sebagian dengan teks temuan).
import fs from 'node:fs'; import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright'; import { buildEpisode, EP_DIR } from './lib.mjs';
const A = process.argv.slice(2), n = A[0]; const opt = k => { const i = A.indexOf('--' + k); return i > 0 ? +A[i + 1] : null; };
const dir = fs.readdirSync(EP_DIR).find(d => d.startsWith(n)); const html = buildEpisode(dir);
let b; for (const channel of ['chrome', 'msedge', undefined]) { try { b = await chromium.launch({ channel, args: ['--enable-unsafe-swiftshader'] }); break; } catch {} }
const p = await b.newPage({ viewport: { width: 216, height: 384 } }); await p.goto(pathToFileURL(html).href + '?render=1');
await p.waitForFunction('window.__ready===true', null, { timeout: 120000 });
if (A.includes('--why')) await p.evaluate(() => { window.__WHY = 1 });
const END = await p.evaluate('window.__END'), step = opt('step') || .25, t0 = opt('from') ?? 0, t1 = opt('to') ?? END;
const OK = await p.evaluate(() => typeof QA_TEMBUS_OK !== 'undefined' ? QA_TEMBUS_OK : []);
const hits = [];
for (let t = t0; t <= t1; t += step) {
  await p.evaluate(tt => window.__drawFrame(tt), t);
  const r = await p.evaluate(() => {
    const T = window.THREE, sc = window.__scene, cam = window.__camera, LF = window.__LFX, LC = window.__LCARD;
    cam.updateMatrixWorld(true); const fr = new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    const vis = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
    const top = o => { let q = o; while (q.parent && q.parent !== sc) q = q.parent; return q; };
    const nm = q => (q.name || q.type).replace(/^char3d:/, '');
    // 1) pelaku: tokoh 3D (+ benda pegangan: userData.held atau nama wand/baton/held)
    const actors = [];
    sc.children.forEach(o => {
      if (!vis(o)) return; const c3 = o.userData && o.userData.c3, held = o.userData && (o.userData.held || /wand|held|baton/i.test(o.name || ''));
      if (!c3 && !held) return; const pts = [];
      o.updateMatrixWorld(true);
      o.traverse(m => { if (!m.isMesh || !vis(m) || (m.material && m.material.side === T.BackSide)) return;
        const pa = m.geometry.attributes.position, k = Math.max(1, Math.floor(pa.count / 60)); let hand = false; for (let q = m; q && q !== o; q = q.parent) if (q.userData.part === 'hand') hand = true;
        for (let i = 0; i < pa.count; i += k) { const v = new T.Vector3().fromBufferAttribute(pa, i).applyMatrix4(m.matrixWorld); v.hand = hand; pts.push(v); } });
      actors.push({ o, name: c3 ? nm(o) : (o.name || 'pegangan'), pts: pts.filter(v => fr.containsPoint(v)), feet: o.position.y });
    });
    if (!actors.length) return [];
    // 2) ruang dalam setiap makeRoom
    const rooms = []; sc.traverse(o => { if (o.userData && o.userData.room && o.userData.interior && vis(o)) { const I = o.userData.interior; o.updateMatrixWorld(true);
      rooms.push({ o, inv: new T.Matrix4().copy(o.matrixWorld).invert(), box: new T.Box3(new T.Vector3(-I.w / 2 + I.inset, -.05, -I.d / 2 + I.inset), new T.Vector3(I.w / 2 - .04, I.h, I.d / 2 - .04)), full: new T.Box3(new T.Vector3(-I.w / 2 - .5, -1, -I.d / 2 - .5), new T.Vector3(I.w / 2 + .5, I.h + 1, I.d / 2 + .5)) }) } });
    // 3) benda padat (bukan ruangan, tanah, langit, FX, tokoh)
    const solids = []; const actorSet = new Set(actors.map(a => a.o));
    sc.traverse(m => {
      if (!m.isMesh || !vis(m)) return; if (m.layers.mask & ((1 << LF) | (1 << LC))) return; const tp = top(m);
      if (actorSet.has(tp) || (tp.userData && (tp.userData.room || tp.userData.isChar || tp.userData.noclip || tp.userData.hollow)) || m.userData.noclip || /sky|ground|room/i.test(tp.name || '')) return;
      for (let q = m; q && q !== sc; q = q.parent) if (q.userData && q.userData.room) return;
      if (m.material && m.material.transparent && m.material.opacity < .35) return; if (m.material && m.material.side === T.BackSide) return;
      if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); const lb = m.geometry.boundingBox, s = lb.getSize(new T.Vector3());
      const ws = new T.Box3().setFromObject(m).getSize(new T.Vector3()); if (ws.x > 60 || ws.z > 60) return; if (Math.min(s.x, s.y, s.z) < .002 && m.geometry.type !== 'BoxGeometry') return;
      solids.push({ m, tp, lb, inv: new T.Matrix4().copy(m.matrixWorld).invert(), box: m.geometry.type === 'BoxGeometry' });
    });
    const rc = new T.Raycaster(), dir = new T.Vector3(.577, .577, .577), out = [];
    const inside = (S, v) => { const l = v.clone().applyMatrix4(S.inv); const sh = S.lb.clone().expandByScalar(-.012); if (!sh.containsPoint(l)) return false; if (S.box) return true;
      const sd = S.m.material.side; S.m.material.side = T.DoubleSide; rc.set(v, dir); rc.far = 50; const h = []; S.m.raycast(rc, h); S.m.material.side = sd; return h.length % 2 === 1; };
    // 4) tokoh vs tokoh: titik badan/lengan tokoh A di dalam silinder badan (dada+kepala) tokoh B
    const bodies = actors.filter(a => a.o.userData.c3).map(a => { const bx = new T.Box3().setFromObject(a.o), H = bx.max.y - a.feet; return { a, x: a.o.position.x, z: a.o.position.z, y0: a.feet + .3 * H, y1: a.feet + .9 * H, r: .12 * H }; });
    for (const A1 of bodies) for (const B1 of bodies) { if (A1 === B1) continue;
      const k = A1.a.pts.filter(v => v.y > B1.y0 && v.y < B1.y1 && Math.hypot(v.x - B1.x, v.z - B1.z) < B1.r).length; if (k >= 3) out.push('TOKOH ' + A1.a.name + '×' + B1.a.name + ' (' + k + ' titik)'); }
    for (const a of actors) {
      if (!a.pts.length) continue;
      for (const R of rooms) { const loc = a.pts.map(v => v.clone().applyMatrix4(R.inv)); if (!R.full.containsPoint(a.o.position.clone().applyMatrix4(R.inv))) continue;
        const bad = loc.filter(v => !R.box.containsPoint(v)); if (bad.length >= 2) out.push('DINDING ' + a.name + ' keluar ruangan (' + bad.length + ' titik)'); }
      const seen = new Set();
      for (const S of solids) { const key = nm(S.tp) + (S.tp.name ? '' : '@' + S.tp.position.toArray().map(v => v.toFixed(1)).join(',')); if (seen.has(key)) continue; const ins = a.pts.filter(v => inside(S, v)), k = ins.length, body = ins.filter(v => !v.hand).length; if (k >= 2) { seen.add(key); out.push((body >= 2 ? 'BENDA ' : 'TANGAN ') + a.name + '×' + key + ' (' + k + ' titik)' + (window.__WHY ? ' tinggi ' + ins.filter(v => !v.hand).map(v => (v.y - a.o.position.y).toFixed(2)).slice(0, 8).join('/') : '')); } }
    }
    return out;
  });
  r.forEach(s => hits.push([t, s]));
}
await b.close();
if (A.includes('--why')) hits.forEach(([t, s]) => console.log(t.toFixed(2), s));
const by = {}; hits.forEach(([t, s]) => { const k = s.replace(/ \(\d+ titik\).*/, ''); (by[k] = by[k] || []).push(t); });
let bad = 0;
for (const [k, ts] of Object.entries(by)) {
  const rg = []; ts.forEach(t => { const l = rg[rg.length - 1]; if (l && t - l[1] <= step * 1.5) l[1] = t; else rg.push([t, t]); });
  const ok = k.startsWith('TANGAN') || OK.some(o => k.includes(o)); if (!ok) bad++;
  console.log((ok ? '  (ok) ' : '  ✖ ') + k + '  @ ' + rg.map(([a, z]) => a === z ? a.toFixed(2) : a.toFixed(2) + '–' + z.toFixed(2)).join(', '));
}
console.log(bad ? `qa-tembus: ${bad} temuan ✖` : 'qa-tembus: 0 temuan ✔');
process.exit(bad ? 1 : 0);
