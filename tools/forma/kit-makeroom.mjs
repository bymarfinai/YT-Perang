// Upgrade every makeRoom({...}) in episodes/*/story.js to a Forma shell with the same size/colours:
// recessed framed windows on the left wall, panelled wainscot, chair rail, baseboard, crown, beams, a door.
// Writes assets/forma/src/mr-<ep>-<i>.forma, adds kit:'mr-<ep>-<i>' to the call and the GLB to meta.json.
// Usage: node tools/forma/kit-makeroom.mjs [ep,ep]   then   FORMA=... node tools/forma-build.mjs mr-
import fs from 'node:fs';
import { room } from './kit-ruang.mjs';
const only = (process.argv[2] || '').split(',').filter(Boolean);
for (const dir of fs.readdirSync('episodes').filter(d => /^\d{3}-/.test(d)).filter(d => !only.length || only.includes(d.slice(0, 3)))) {
  const p = `episodes/${dir}/story.js`; if (!fs.existsSync(p)) continue;
  let s = fs.readFileSync(p, 'utf8'), i = 0, changed = false;
  s = s.replace(/makeRoom\(\{([^}]*)\}\)/g, (m, body) => {
    const key = `mr-${dir.slice(0, 3)}-${i++}`;
    const get = (k, d) => { const r = body.match(new RegExp(`\\b${k}:([^,]+)`)); return r ? r[1].replace(/'/g, '').trim() : d; };
    const w = +get('w', 12), d = +get('d', 10), h = +get('h', 4.4), win = get('window', 'true') !== 'false';
    const src = room({ w, d, h, wallCol: get('wall', '#d8c9a8'), wainsCol: get('wains', '#5a3e2a'), floorCol: get('floor', '#7a5a3a'), walls: ['B', 'L'], ceiling: false,
      beams: h >= 4.4 ? 3 : 0, wins: win ? [-1, 1].map(k => ({ wall: 'L', x: k * d * .22, w: 1.2, h: 2.0, z: 2.3 })) : [], doors: [{ wall: 'B', x: w * .32 }] });
    fs.writeFileSync(`assets/forma/src/${key}.forma`, `# makeRoom upgrade for ${dir} (#${i - 1}) — dibuat oleh tools/forma/kit-makeroom.mjs\n` + src);
    const mp = `episodes/${dir}/meta.json`, meta = JSON.parse(fs.readFileSync(mp, 'utf8')); meta.glb = Object.assign(meta.glb || {}, { [key]: `assets/forma/${key}.glb` }); fs.writeFileSync(mp, JSON.stringify(meta, null, 2));
    changed = true; return body.includes('kit:') ? m : `makeRoom({${body},kit:'${key}'})`;
  });
  if (changed) { fs.writeFileSync(p, s); console.log('✔', dir, i, 'ruangan'); }
}
