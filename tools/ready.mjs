// Tandai episode "ready" HANYA kalau lulus semua gerbang mutu (tools/gate.mjs).
//   npm run ready 015
// Lulus → meta.json: status "ready" + gate {score, subj, clip, hash, date}.
// Gagal → status tidak berubah, daftar masalah dicetak.
// Kalau story.js diubah setelah ready, render final akan menjalankan gerbang lagi (hash berbeda).
import { resolveEpisode, readMeta, writeMeta } from './lib.mjs';
import { launchBrowser, fullGate, printGate } from './gate.mjs';

const qs = process.argv.slice(2).filter(a => !a.startsWith('--'));
if (!qs.length) { console.log('Pakai: npm run ready 015'); process.exit(1); }
const browser = await launchBrowser();
let fail = 0;
for (const q of qs) {
  const slug = resolveEpisode(q);
  const m = readMeta(slug);
  if (m.vo_pending) { console.log(`✖ ${slug}: VO belum ada (vo_pending). Pasang voice.mp3 + words.json dulu.`); fail++; continue; }
  const r = await fullGate(browser, slug);
  printGate(r);
  if (r.pass) {
    m.status = 'ready';
    m.gate = { score: r.score, subj: `${r.subjPass}/${r.subjTotal}`, clip: r.clip.findings.length, hash: r.hash, date: new Date().toISOString().slice(0, 10) };
    writeMeta(slug, m);
    console.log(`  → status "ready". Jangan lupa tonton preview-nya dulu sebelum upload.`);
  } else { fail++; console.log('  → status tidak diubah. Perbaiki yang ✖ lalu jalankan lagi.'); }
}
await browser.close();
process.exit(fail ? 1 : 0);
