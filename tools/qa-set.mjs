// Audit set/studio (dunia 3D) — STANDAR 001 + STYLE-GUIDE §19 (bangunan/interior dari kit Forma, bukan kotak polos).
//   node tools/qa-set.mjs 017              → daftar "kotak polos" yang TERLIHAT di shot cerita + frame studio Opa
//   node tools/qa-set.mjs 002-038 --sum
// Kotak polos = Mesh BoxGeometry setinggi ≥ 2,2 m dan selebar ≥ 3,5 m (dinding/bangunan/aula), material tanpa tekstur (map), bukan lantai tipis, dan tampak (≥ 4 % layar) di frame tengah shot.
// Frame studio Opa (shot HOST pertama) disimpan ke qa/<slug>/set-host.png, frame kotak polos ke qa/<slug>/set-<id>.png.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { buildEpisode, EP_DIR } from './lib.mjs';
import { launchBrowser } from './gate.mjs';
const args = process.argv.slice(2), SUM = args.includes('--sum'), spec = args.find(a => !a.startsWith('--'));
const all = fs.readdirSync(EP_DIR).filter(d => /^\d{3}-/.test(d)).sort();
const slugs = /^\d{3}-\d{3}$/.test(spec) ? (([a, b]) => all.filter(d => +d.slice(0, 3) >= a && +d.slice(0, 3) <= b))(spec.split('-').map(Number)) : all.filter(d => d.startsWith(spec.padStart(3, '0')));
const br = await launchBrowser();
for (const slug of slugs) {
  const src = fs.readFileSync(path.join(EP_DIR, slug, 'story.js'), 'utf8');
  const hm = src.match(/HOST_SHOTS\s*=\s*\[([^\]]*)\]/), host = hm ? [...hm[1].matchAll(/'([^']+)'/g)].map(x => x[1]) : [];
  const pg = await br.newPage({ viewport: { width: 270, height: 480 } });
  await pg.goto(pathToFileURL(buildEpisode(slug)).href + '?render=1');
  try { await pg.waitForFunction('window.__ready === true', null, { timeout: 120000 }); } catch { console.log(`✖ ${slug}: tidak siap`); await pg.close(); continue; }
  const shots = await pg.evaluate('window.__SHOTS');
  const od = path.join(path.dirname(EP_DIR), 'qa', slug); fs.mkdirSync(od, { recursive: true });
  const found = {};
  for (let i = 0; i < shots.length - 1; i++) {
    const [t0, id] = shots[i], t = (t0 + shots[i + 1][0]) / 2;
    if (host.includes(id)) { if (!fs.existsSync(path.join(od, 'set-host.png')) || i < 3) { await pg.evaluate(t => window.__drawFrame(t), t); await pg.screenshot({ path: path.join(od, 'set-host.png') }); } continue; }
    const hits = await pg.evaluate(t => {
      window.__drawFrame(t); const out = []; const cam = window.__eval('camera'), sc = window.__eval('scene'); const THREE = window.THREE;
      sc.traverseVisible(o => { if (!o.isMesh || !o.geometry || o.geometry.type !== 'BoxGeometry') return; const m = Array.isArray(o.material) ? o.material[0] : o.material; if (!m || m.map || m.isMeshBasicMaterial || m.transparent) return;
        const p = o.geometry.parameters, s = new THREE.Vector3(); o.getWorldScale(s); const hx = p.width * s.x, hy = p.height * s.y, hz = p.depth * s.z, d = [hx, hy, hz].sort((a, b) => b - a); if (hy < 2.2 || Math.max(hx, hz) < 3.5) return;
        const b = new THREE.Box3().setFromObject(o); let x0 = 9, x1 = -9, y0 = 9, y1 = -9, front = 0; for (let k = 0; k < 8; k++) { const v = new THREE.Vector3(k & 1 ? b.max.x : b.min.x, k & 2 ? b.max.y : b.min.y, k & 4 ? b.max.z : b.min.z).project(cam); if (v.z < 1) front++; x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); }
        if (!front) return; const a = (Math.min(1, x1) - Math.max(-1, x0)) * (Math.min(1, y1) - Math.max(-1, y0)) / 4; if (x1 < -1 || x0 > 1 || y1 < -1 || y0 > 1 || a < .04) return;
        out.push(`${o.name || o.parent?.name || 'box'} ${d.map(v => v.toFixed(1)).join('×')} #${m.color.getHexString()} ${(a * 100).toFixed(0)}%`); });
      return out; }, t);
    if (hits.length) { found[id] = hits; await pg.screenshot({ path: path.join(od, `set-${id}.png`) }); }
  }
  await pg.close();
  const ids = Object.keys(found);
  if (SUM) console.log(`${slug}: ${ids.length} shot dengan kotak polos${ids.length ? ' — ' + ids.map(i => `${i}(${found[i].length})`).join(' ') : ' ✔'}`);
  else { console.log(`\n${slug}`); for (const i of ids) console.log(`  ${i.padEnd(12)} ${found[i].slice(0, 4).join(' · ')}`); }
}
await br.close();
