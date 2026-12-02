// Scaffold the next episode folder from the engine template.
//   npm run new -- "Enigma: mesin sandi yang dibobol"
import fs from 'node:fs';
import path from 'node:path';
import { EP_DIR, ROOT, listEpisodes, slugify, writeMeta } from './lib.mjs';

const title = process.argv.slice(2).join(' ').trim();
if (!title) { console.log('Pakai: npm run new -- "Judul episode"'); process.exit(1); }
const last = listEpisodes().map(d => +d.slice(0, 3)).reduce((a, b) => Math.max(a, b), 0);
const no = last + 1;
const slug = `${String(no).padStart(3, '0')}-${slugify(title)}`;
const dir = path.join(EP_DIR, slug);
fs.mkdirSync(dir, { recursive: true });
fs.copyFileSync(path.join(ROOT, 'engine', 'episode-template.html'), path.join(dir, 'episode.html'));
writeMeta(slug, { no, slug, title, status: 'idea', voice: 'Tigor (sxYRUJ3RFLJ2dEsIEqsa)', duration: null, sources: [], caption: '', hashtags: [] });
fs.writeFileSync(path.join(dir, 'script.md'), `# ${String(no).padStart(3, '0')} — ${title}

## Naskah narasi (±130–180 kata)
<!-- Beat: hook absurd → setting → 3–4 aksi memuncak → snap → "Untungnya… / Sialnya…" → analogi → konsekuensi → konteks sejarah → twist callback -->


## Versi TTS (nama asing ditulis fonetis)


## Sumber fakta
-

## Caption & hashtag
`);
console.log(`✔ ${slug} dibuat. Isi script.md, lalu generate voice.mp3 + words.json (ElevenLabs), lalu edit episode.html.`);
