// Shared helpers: episode discovery, metadata, and the self-contained HTML build.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const EP_DIR = path.join(ROOT, 'episodes');
export const DIST_DIR = path.join(ROOT, 'dist');
export const OUT_DIR = process.env.OUTPUT_DIR ? path.resolve(process.env.OUTPUT_DIR) : path.join(ROOT, 'output');
export const STATUSES = ['idea', 'script', 'voiced', 'built', 'ready', 'rendered', 'posted'];

export function listEpisodes() {
  if (!fs.existsSync(EP_DIR)) return [];
  return fs.readdirSync(EP_DIR)
    .filter(d => /^\d{3}-/.test(d) && fs.statSync(path.join(EP_DIR, d)).isDirectory())
    .sort();
}

/** Episode uji (salinan pembanding standar 001/819 dsb.) memakai nomor folder 800–999; bukan episode produksi (target 360). */
export const TEST_FROM = 800;
export function isTestEpisode(slug) { return +slug.slice(0, 3) >= TEST_FROM; }

/** Accepts "001", "1", "czech-hedgehog" or the full folder name. */
export function resolveEpisode(q) {
  const all = listEpisodes();
  const n = /^\d+$/.test(q) ? String(+q).padStart(3, '0') : null;
  const hit = all.find(d => d === q) || (n && all.find(d => d.startsWith(n + '-'))) || all.find(d => d.includes(q));
  if (!hit) throw new Error(`Episode "${q}" tidak ditemukan di episodes/`);
  return hit;
}

export function readMeta(slug) {
  const p = path.join(EP_DIR, slug, 'meta.json');
  return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : { slug, status: 'idea' };
}
export function writeMeta(slug, meta) {
  fs.writeFileSync(path.join(EP_DIR, slug, 'meta.json'), JSON.stringify(meta, null, 2) + '\n');
}

/** Normalises ElevenLabs Scribe output (or an already-compact list) to [[text,start,end],...]. */
export function loadWords(file) {
  const w = JSON.parse(fs.readFileSync(file, 'utf8'));
  const list = Array.isArray(w) ? w : w.words;
  return list
    .filter(x => Array.isArray(x) || (x.type || 'word') === 'word')
    .map(x => Array.isArray(x) ? x : [x.text, +x.start.toFixed(3), +x.end.toFixed(3)]);
}

/** story.js (sections //@@SET //@@STORY //@@SFX //@@UPDATE) + engine/story-template.html → full episode HTML */
export function composeStory(src) {
  const parts = {}; let cur = null;
  for (const line of src.split('\n')) { const m = line.match(/^\/\/@@(SET|STORY|SFX|UPDATE)\b/); if (m) { cur = m[1]; parts[cur] = []; continue; } if (cur) parts[cur].push(line); }
  let html = fs.readFileSync(path.join(ROOT, 'engine', 'story-template.html'), 'utf8');
  for (const k of ['SET', 'STORY', 'SFX', 'UPDATE']) { if (!parts[k]) throw new Error('story.js: bagian //@@' + k + ' belum ada'); html = html.replace('/*@' + k + '@*/', () => parts[k].join('\n')); }
  return html;
}

/** Pustaka gerak (assets/gerak/*.json, hasil tools/cozyclay/bake.mjs) → {nama: data}; dipakai engine kalau window.GERAK_CC.
    Klip dasar (CozyClay) selalu ikut. Pustaka mocap lama diarsipkan di assets/gerak/arsip/mocap dan TIDAK dibaca; klip yang mau dipakai
    lagi dipindah ke assets/gerak/mocap, dan hanya ikut kalau namanya
    tertulis harfiah di `teks` (story.js) sebagai 'nama' / "nama" / 'nama<' → ukuran HTML episode tidak membengkak.
    teks === '*' → semua klip (galeri). */
export function gerakLib(teks = '') {
  const dir = path.join(ROOT, 'assets', 'gerak'); if (!fs.existsSync(dir)) return '{}';
  const lib = {}, baca = (d, f) => JSON.parse(fs.readFileSync(path.join(d, f), 'utf8'));
  for (const f of fs.readdirSync(dir)) if (f.endsWith('.json') && !f.startsWith('opa-masuk-tunjuk')) lib[f.slice(0, -5)] = baca(dir, f);
  const mc = path.join(dir, 'mocap');
  if (fs.existsSync(mc)) for (const f of fs.readdirSync(mc)) { if (!f.endsWith('.json')) continue; const n = f.slice(0, -5);
    if (teks === '*' || new RegExp(`['"\`]${n}<?['"\`]`).test(teks)) { if (lib[n]) throw new Error(`gerak: nama klip mocap "${n}" bentrok dengan klip dasar`); lib[n] = baca(mc, f); } }
  for (const d of Object.values(lib)) { delete d.sumber; delete d.catatan; }
  return JSON.stringify(lib);
}

/** Inlines words + narration + three.js into one offline HTML file: dist/<slug>.html */
export function buildEpisode(slug) {
  const dir = path.join(EP_DIR, slug);
  const story = path.join(dir, 'story.js');
  const need = [fs.existsSync(story) ? 'story.js' : 'episode.html', 'words.json', 'voice.mp3'];
  for (const f of need) if (!fs.existsSync(path.join(dir, f))) throw new Error(`${slug}: file ${f} belum ada`);
  const storyTeks = fs.existsSync(story) ? fs.readFileSync(story, 'utf8') : '';
  let html = fs.existsSync(story) ? composeStory(storyTeks) : fs.readFileSync(path.join(dir, 'episode.html'), 'utf8');
  const words = JSON.stringify(loadWords(path.join(dir, 'words.json')));
  const voice = 'data:audio/mpeg;base64,' + fs.readFileSync(path.join(dir, 'voice.mp3')).toString('base64');
  const three = fs.readFileSync(path.join(ROOT, 'engine', 'three.iife.min.js'), 'utf8');
  // function replacers: the inserted code may contain "$&"-style sequences
  const chars = fs.readFileSync(path.join(ROOT, 'engine', 'chars.js'), 'utf8');
  const props = fs.readFileSync(path.join(ROOT, 'engine', 'props.js'), 'utf8');
  const sfxp = path.join(ROOT, 'engine', 'sfx.js'), sfx = fs.existsSync(sfxp) ? fs.readFileSync(sfxp, 'utf8') : '';
  let engage = 'null'; try { const m = JSON.parse(fs.readFileSync(path.join(dir, 'meta.json'), 'utf8')); if (m.engage) engage = JSON.stringify({ badge: m.engage.badge, question: m.engage.question, cta: m.engage.cta, dur: m.engage.dur }); } catch {}
  let style = 'null'; try { const m = JSON.parse(fs.readFileSync(path.join(dir, 'meta.json'), 'utf8')); if (m.style) style = JSON.stringify(m.style); } catch {}
  // GLB assets (meta.json "glb": {"key": "assets/…/file.glb"}) are embedded as base64 and parsed by GLTFLoader at startup
  let glb = 'null'; try { const m = JSON.parse(fs.readFileSync(path.join(dir, 'meta.json'), 'utf8')); if (m.glb) glb = JSON.stringify(Object.fromEntries(Object.entries(m.glb).map(([k, f]) => [k, fs.readFileSync(path.join(ROOT, f)).toString('base64')]))); } catch (e) { if (e.code === 'ENOENT' && !String(e.path).endsWith('meta.json')) throw e; }
  // KAKI_BLENDER (TOKOH_V2): kaki aset Blender ikut tertanam hanya kalau story.js menyalakannya
  if (/KAKI_BLENDER\s*=\s*(1|true)/.test(storyTeks)) { const g = glb === 'null' ? {} : JSON.parse(glb);
    for (const [k, f] of [['kaki_panjang', 'assets/kaki/kaki-panjang.glb'], ['kaki_pendek', 'assets/kaki/kaki-pendek.glb']]) if (fs.existsSync(path.join(ROOT, f))) g[k] = fs.readFileSync(path.join(ROOT, f)).toString('base64');
    glb = JSON.stringify(g); }
  // TOKOH_V3 (Opa): badan Blender ber-rig + data mocap utuh (assets/gerak/v3) untuk klip yang namanya tertulis harfiah di story.js
  let v3 = '';
  if (/TOKOH_V3\s*=\s*(1|true)/.test(storyTeks)) { const g = glb === 'null' ? {} : JSON.parse(glb); g.opa_badan = fs.readFileSync(path.join(ROOT, 'assets/tokoh/opa-badan.glb')).toString('base64'); glb = JSON.stringify(g);
    const d3 = path.join(ROOT, 'assets/gerak/v3'), V = {}; if (fs.existsSync(d3)) for (const f of fs.readdirSync(d3)) { const n = f.slice(0, -5); if (f.endsWith('.json') && new RegExp(`['"\`]${n}<?['"\`]`).test(storyTeks)) V[n] = JSON.parse(fs.readFileSync(path.join(d3, f), 'utf8')); }
    v3 = `<script>window.GERAK_V3=${JSON.stringify(V)};</script>`; }
  const gltf = glb === 'null' ? '' : fs.readFileSync(path.join(ROOT, 'engine', 'three-gltf.iife.min.js'), 'utf8');
  if (v3) html = html.replace('</head>', () => v3 + '</head>');
  html = html.replace('__GLTF__', () => gltf).replace('__GLB__', () => glb);
  html = html.replace('__STYLE__', () => style);
  html = html.replace('__GERAK__', () => gerakLib(storyTeks));
  html = html.replace('__ENGAGE__', () => engage).replace('__WORDS__', () => words).replace('__VOICE__', () => voice).replace('__THREE__', () => three).replace('__CHARS3D__', () => fs.readFileSync(path.join(ROOT, 'engine', 'chars3d.js'), 'utf8')).replace('__CHARS__', () => chars).replace('__PROPS__', () => props).replace('__SFX__', () => sfx);
  fs.mkdirSync(DIST_DIR, { recursive: true });
  const out = path.join(DIST_DIR, slug + '.html');
  fs.writeFileSync(out, html);
  return out;
}

export function slugify(s) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48);
}

export function fmtTime(sec) {
  sec = Math.max(0, Math.round(sec));
  const m = Math.floor(sec / 60), s = sec % 60;
  return `${m}m${String(s).padStart(2, '0')}s`;
}
