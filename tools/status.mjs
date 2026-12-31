// Print production status and regenerate EPISODES.md (tracker for all episodes).
//   npm run status
// Episode produksi (001–799) dihitung ke target 360. Episode uji (800–999: salinan pembanding standar 001/819, uji bokeh, dsb.)
// ditaruh di tabel terpisah dan TIDAK ikut dihitung, supaya progres tidak terlihat dua kali lipat.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, OUT_DIR, STATUSES, TEST_FROM, listEpisodes, readMeta, isTestEpisode } from './lib.mjs';

const TARGET = 360;
const all = listEpisodes().map(s => ({ ...readMeta(s), slug: s, mp4: fs.existsSync(path.join(OUT_DIR, s + '.mp4')) }));
const rows = all.filter(r => !isTestEpisode(r.slug)), tests = all.filter(r => isTestEpisode(r.slug));
const count = Object.fromEntries(STATUSES.map(k => [k, rows.filter(r => r.status === k).length]));
const held = rows.filter(r => r.hold && !r.arsip).length, arsip = rows.filter(r => r.arsip).length;
const statusCell = r => `${r.arsip ? '📦 ARSIP · ' : r.hold ? '⛔ DITAHAN · ' : ''}${r.status}${r.vo_pending && !r.hold ? ' · VO menyusul' : ''}`;
const line = (r, no) => `| ${no} | \`${r.slug}\` | ${r.title || ''} | ${statusCell(r)} | ${r.duration ? r.duration.toFixed(1) + ' s' : ''} | ${r.mp4 ? '✅' : ''} |`;
// nomor episode produksi yang disalin: meta.no kalau < 800, kalau tidak dari nomor folder (902 → 002, 819 → 019)
const asal = r => (r.no != null && r.no < TEST_FROM) ? r.no : +r.slug.slice(0, 3) % 100;
const head = '| No | Episode | Judul | Status | Durasi | MP4 lokal |\n|---:|---|---|---|---:|:-:|';
const md = `# Daftar Episode

Target: **${TARGET} episode** · dibuat: **${rows.length}** · ${STATUSES.map(k => `${k}: ${count[k]}`).join(' · ')}${held ? ` · ditahan: ${held}` : ''}${arsip ? ` · arsip: ${arsip}` : ''}

Status: \`idea\` → \`script\` → \`voiced\` → \`built\` → \`ready\` → \`rendered\` → \`posted\`

${head}
${rows.map(r => line(r, String(r.no ?? '').padStart(3, '0'))).join('\n')}

## Episode uji (${TEST_FROM}–999)

Salinan pembanding untuk menguji standar baru (bukan untuk di-upload, tidak dihitung ke target). Kolom "Asal" = nomor episode produksi yang disalin.

| Uji | Asal | Episode | Judul | Status | Durasi | MP4 lokal |
|---:|---:|---|---|---|---:|:-:|
${tests.map(r => `| ${r.slug.slice(0, 3)} | ${String(asal(r)).padStart(3, '0')} | \`${r.slug}\` | ${r.title || ''} | ${statusCell(r)} | ${r.duration ? r.duration.toFixed(1) + ' s' : ''} | ${r.mp4 ? '✅' : ''} |`).join('\n')}
`;
fs.writeFileSync(path.join(ROOT, 'EPISODES.md'), md);
console.log(`${rows.length}/${TARGET} episode produksi  ·  ` + STATUSES.map(k => `${k}:${count[k]}`).join('  ') + (held ? `  ·  ditahan:${held}` : '') + `  ·  uji: ${tests.length}`);
console.log('EPISODES.md diperbarui.');
