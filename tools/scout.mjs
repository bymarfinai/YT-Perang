// Virtual location scouting: render a grid of candidate cameras for one beat, then pick the best angle.
//   node tools/scout.mjs NNN shotId x,y,z [dist=12] [fov=44]
// Candidates: 8 azimuths × (low 1.0 m, eye 1.7 m, high dist·0.6) + 4 long-lens far views = 28 frames,
// labelled  a<deg>-<low|eye|high|far>  → qa/NNN-*/scout-<shot>.jpg  (+ JSON of every candidate's pos/look/fov).
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url'; import { execFileSync } from 'node:child_process';
import { chromium } from 'playwright'; import { buildEpisode, EP_DIR } from './lib.mjs';
const [n, shotId, tgt, distA, fovA] = process.argv.slice(2); const dir = fs.readdirSync(EP_DIR).find(d => d.startsWith(n)); const html = buildEpisode(dir);
const T = tgt.split(',').map(Number), D = +(distA || 12), FOV = +(fovA || 44);
let b; for (const channel of ['chrome', 'msedge', undefined]) { try { b = await chromium.launch({ channel, args: ['--enable-unsafe-swiftshader'] }); break; } catch {} }
const p = await b.newPage({ viewport: { width: 270, height: 480 } }); await p.goto(pathToFileURL(html).href + '?render=1');
await p.waitForFunction('window.__ready===true', null, { timeout: 120000 });
const shots = await p.evaluate('window.__SHOTS'), END = await p.evaluate('window.__END');
const i = shots.findIndex(s => s[1] === shotId); if (i < 0) { console.log('shot not found'); process.exit(1); }
const t = (shots[i][0] + Math.min(shots[i + 1] ? shots[i + 1][0] : END, END)) / 2;
const out = path.join(path.dirname(EP_DIR), 'qa', dir, 'scout-' + shotId); fs.mkdirSync(out, { recursive: true });
const C = []; for (let a = 0; a < 360; a += 45) { const r = a * Math.PI / 180, ox = Math.cos(r) * D, oz = Math.sin(r) * D;
  C.push({ id: `a${a}-low`, pos: [T[0] + ox, 1.0, T[2] + oz], look: [T[0], T[1] + D * .12, T[2]], fov: FOV });
  C.push({ id: `a${a}-eye`, pos: [T[0] + ox * .8, 1.7, T[2] + oz * .8], look: [T[0], T[1], T[2]], fov: FOV });
  C.push({ id: `a${a}-high`, pos: [T[0] + ox * .9, T[1] + D * .6, T[2] + oz * .9], look: [T[0], T[1] * .6, T[2]], fov: FOV }); }
[0, 90, 180, 270].forEach(a => { const r = (a + 22) * Math.PI / 180; C.push({ id: `a${a + 22}-far`, pos: [T[0] + Math.cos(r) * D * 3.2, 2.2, T[2] + Math.sin(r) * D * 3.2], look: [T[0], T[1], T[2]], fov: FOV * .45 }); });
const files = [];
for (const c of C) { await p.evaluate(o => { window.__camOv = o; }, c); await p.evaluate(tt => window.__drawFrame(tt), t); const f = path.join(out, c.id + '.png'); await p.screenshot({ path: f }); files.push([c.id, f]); }
await b.close(); fs.writeFileSync(path.join(out, 'candidates.json'), JSON.stringify(C, null, 1));
const py = `from PIL import Image,ImageDraw\nimport json,sys\nfs=json.loads(sys.argv[1]);W,H=180,320;cols=8;rows=(len(fs)+cols-1)//cols\no=Image.new('RGB',(W*cols,(H+18)*rows),'#111');d=ImageDraw.Draw(o)\nfor k,(i,f) in enumerate(fs):\n  x,y=(k%cols)*W,(k//cols)*(H+18);o.paste(Image.open(f).resize((W,H)),(x,y+18));d.text((x+4,y+3),i,fill='#ffd21f')\no.save(sys.argv[2],quality=85)`;
execFileSync('python3', ['-c', py, JSON.stringify(files), out + '.jpg']); console.log('✔ ' + C.length + ' kandidat → ' + out + '.jpg');
