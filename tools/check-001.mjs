// Cek cepat STANDAR 001 (gerbang 1 + 2, tanpa qa-clip). Tidak me-render gambar penuh.
//   npm run check 015            (satu episode, rinci)
//   npm run check 001 015 915    (beberapa; ringkasan di akhir)
// Gerbang lengkap (+ qa-clip) dan ubah status jadi "ready":  npm run ready NNN
import { resolveEpisode } from './lib.mjs';
import { launchBrowser, checkEpisode, printGate, MIN_SCORE } from './gate.mjs';

const qs = process.argv.slice(2).filter(a => !a.startsWith('--'));
if (!qs.length) { console.log('Pakai: npm run check 015 [016 ...]'); process.exit(1); }
const browser = await launchBrowser();
const results = [];
for (const q of qs) {
  const r = await checkEpisode(browser, resolveEpisode(q));
  printGate(r, { verbose: qs.length <= 3 || process.argv.includes('--verbose') });
  results.push(r);
}
await browser.close();
if (results.length > 1) {
  console.log('\nRingkas (skor 001 · narasi→layar):');
  results.forEach(r => console.log(r.error ? `  ${r.slug}: error` : `  ${r.slug.slice(0, 3)}  ${r.score}/8 ${r.score >= MIN_SCORE ? '✔' : '✖'}  ·  ${r.subjPass}/${r.subjTotal} ${r.subjOk ? '✔' : '✖'}`));
}
console.log('\nCek manual (tidak bisa diukur): rasa cerita · satu lokasi + satu benda utama · topik konkret · penutup 1 pertanyaan · tonton preview.');
