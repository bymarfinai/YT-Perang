// Audit variasi sudut kamera (shot yang ada asetnya / SUBJ) — supaya tidak monoton "dari depan, dari samping".
//   node tools/qa-angle.mjs 017          → tabel per shot
//   node tools/qa-angle.mjs 001-038 --sum
// Per shot cerita (yang punya SUBJ), diukur saat kata SUBJ diucapkan:
//   elev  : sudut kamera terhadap pusat subjek (−: dari bawah / worm, 0: sejajar mata, +: dari atas)
//           kelas: RENDAH < −8° · SEJAJAR −8..12° · ATAS 12..45° · TOP > 45°
//   ukuran: ukuran sudut subjek dibanding fov vertikal — EWS < 12 % · WS 12–35 % · MS 35–65 % · CU 65–100 % · ECU > 100 %
//   gerak : perpindahan kamera selama shot (dolly/orbit/crane) dibanding jarak ke subjek
// Temuan:
//   SAMA   : dua shot berturut-turut ke subjek yang sama dengan beda arah < 30° DAN ukuran sama (aturan 30°)
//   MONOTON: ≥ 4 shot berturut-turut dengan kelas sudut tinggi yang sama
//   Ringkasan: sebaran kelas elev/arah/ukuran; target tiap episode punya ≥ 3 kelas elev dan ≥ 3 kelas ukuran; SAMA = 0.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { buildEpisode, EP_DIR, loadWords } from './lib.mjs';
import { launchBrowser } from './gate.mjs';
const args = process.argv.slice(2), SUM = args.includes('--sum'), spec = args.find(a => !a.startsWith('--'));
const all = fs.readdirSync(EP_DIR).filter(d => /^\d{3}-/.test(d)).sort();
const slugs = /^\d{3}-\d{3}$/.test(spec) ? (([a, b]) => all.filter(d => +d.slice(0, 3) >= a && +d.slice(0, 3) <= b))(spec.split('-').map(Number)) : all.filter(d => d.startsWith(spec.padStart(3, '0')));
const norm = s => s.toLowerCase().replace(/[.,:;!?…"“”()]+/g, '');
const cls = (v, cuts, names) => { for (let i = 0; i < cuts.length; i++) if (v < cuts[i]) return names[i]; return names[names.length - 1]; };
const br = await launchBrowser();
for (const slug of slugs) {
  const src = fs.readFileSync(path.join(EP_DIR, slug, 'story.js'), 'utf8');
  const subj = {}; for (const m of src.matchAll(/(\w+):\{say:'([^']+)'(?:,n:(\d+))?,at:/g)) subj[m[1]] = { say: m[2], n: +(m[3] || 1) };
  const words = loadWords(path.join(EP_DIR, slug, 'words.json'));
  const sayT = (w, n) => { let k = 0; for (const [x, s] of words) if (norm(x) === norm(w)) { k++; if (k === n) return s; } return null; };
  const pg = await br.newPage({ viewport: { width: 270, height: 480 } });
  await pg.goto(pathToFileURL(buildEpisode(slug)).href + '?render=1');
  try { await pg.waitForFunction('window.__ready === true', null, { timeout: 120000 }); } catch { console.log(`✖ ${slug}: tidak siap`); await pg.close(); continue; }
  const shots = await pg.evaluate('window.__SHOTS');
  const rows = [];
  for (let i = 0; i < shots.length - 1; i++) {
    const [t0, id] = shots[i], t1 = shots[i + 1][0]; if (!subj[id]) continue;
    const ts = sayT(subj[id].say, subj[id].n); const t = Math.min(t1 - .05, Math.max(t0 + .05, (ts ?? (t0 + t1) / 2) + .35));
    const r = await pg.evaluate(([t, t0, t1, id]) => {
      const T = window.__eval('THREE'), cam = window.__eval('camera'), S = window.__eval('SUBJ');
      const box = () => { const v = S[id]; const at = typeof v.at === 'function' ? v.at() : v.at; const b = Array.isArray(at) ? new T.Box3(new T.Vector3(...at[0]), new T.Vector3(...at[1])) : at; return b; };
      const objOf = () => { const v = S[id]; return v && v.obj; };
      window.__drawFrame(t0 + .02); const p0 = cam.position.clone(); window.__drawFrame(t1 - .02); const p1 = cam.position.clone();
      window.__drawFrame(t); const b = box(); if (!b) return null; const c = b.getCenter(new T.Vector3()), sz = b.getSize(new T.Vector3()), cp = cam.position.clone(), d = c.clone().sub(cp);
      const elev = Math.atan2(-d.y, Math.hypot(d.x, d.z)) * 180 / Math.PI;
      const rad = sz.length() / 2 * .8, size = 2 * Math.atan(rad / Math.max(.1, d.length())) / (cam.fov * Math.PI / 180);
      const heading = Math.atan2(d.x, d.z) * 180 / Math.PI;
      return { elev, az: null, size, heading, move: p0.distanceTo(p1) / Math.max(.5, d.length()), dist: d.length() };
    }, [t, t0, t1, id]);
    if (!r) continue;
    rows.push({ id, t, ...r, E: cls(r.elev, [-8, 12, 45], ['RENDAH', 'SEJAJAR', 'ATAS', 'TOP']), Z: cls(r.size, [.12, .35, .65, 1.0], ['EWS', 'WS', 'MS', 'CU', 'ECU']), M: r.move > .25 ? 'gerak' : r.move > .08 ? 'pelan' : 'diam' });
  }
  await pg.close();
  // findings
  let same = 0, mono = 0, run = 1; const flags = {};
  rows.forEach((r, i) => { if (!i) return; const p = rows[i - 1]; let dh = Math.abs(r.heading - p.heading) % 360; if (dh > 180) dh = 360 - dh;
    if (subj[r.id].say && dh < 30 && r.Z === p.Z && Math.abs(r.dist - p.dist) / Math.max(r.dist, p.dist) < .4 && r.E === p.E) { same++; flags[r.id] = (flags[r.id] || []).concat('SAMA'); }
    run = r.E === p.E ? run + 1 : 1; if (run === 4) { mono++; flags[r.id] = (flags[r.id] || []).concat('MONOTON'); } });
  const dist = k => { const c = {}; rows.forEach(r => c[r[k]] = (c[r[k]] || 0) + 1); return c; };
  const DE = dist('E'), DZ = dist('Z'), DM = dist('M');
  const fmt = d => Object.entries(d).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${Math.round(v / rows.length * 100)}%`).join(' · ');
  if (SUM) { console.log(`${slug.slice(0, 3)} n=${rows.length} | elev: ${fmt(DE)} | ukuran: ${fmt(DZ)} | gerak: ${fmt(DM)} | SAMA ${same} · MONOTON ${mono}`); continue; }
  console.log(`\n${slug} — variasi sudut (${rows.length} shot ber-SUBJ)`);
  console.log('  id           elev°  kelas    ukuran  gerak   temuan');
  for (const r of rows) console.log(`  ${r.id.padEnd(12)} ${r.elev.toFixed(0).padStart(4)}  ${r.E.padEnd(8)} ${r.Z.padEnd(6)}  ${r.M.padEnd(6)}  ${(flags[r.id] || []).join(' ')}`);
  console.log(`  elev: ${fmt(DE)}\n  ukuran: ${fmt(DZ)}\n  gerak: ${fmt(DM)}\n  SAMA ${same} · MONOTON ${mono}`);
}
await br.close();
