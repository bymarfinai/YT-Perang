// Print production status and regenerate EPISODES.md (tracker for all episodes).
//   npm run status
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, OUT_DIR, STATUSES, listEpisodes, readMeta } from './lib.mjs';

const TARGET = 360;
const rows = listEpisodes().map(s => ({ ...readMeta(s), slug: s, mp4: fs.existsSync(path.join(OUT_DIR, s + '.mp4')) }));
const count = Object.fromEntries(STATUSES.map(k => [k, rows.filter(r => r.status === k).length]));
const md = `# Daftar Episode

Target: **${TARGET} episode** · dibuat: **${rows.length}** · ${STATUSES.map(k => `${k}: ${count[k]}`).join(' · ')}

Status: \`idea\` → \`script\` → \`voiced\` → \`built\` → \`ready\` → \`rendered\` → \`posted\`

| No | Episode | Judul | Status | Durasi | MP4 lokal |
|---:|---|---|---|---:|:-:|
${rows.map(r => `| ${String(r.no ?? '').padStart(3, '0')} | \`${r.slug}\` | ${r.title || ''} | ${r.hold ? "⛔ DITAHAN · " : ""}${r.status}${r.vo_pending && !r.hold ? " · VO menyusul" : ""} | ${r.duration ? r.duration.toFixed(1) + ' s' : ''} | ${r.mp4 ? '✅' : ''} |`).join('\n')}
`;
fs.writeFileSync(path.join(ROOT, 'EPISODES.md'), md);
console.log(`${rows.length}/${TARGET} episode  ·  ` + STATUSES.map(k => `${k}:${count[k]}`).join('  '));
console.log('EPISODES.md diperbarui.');
