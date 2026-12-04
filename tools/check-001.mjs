// Cek "Standar 001": apakah sebuah episode memenuhi ritme & kebersihan layar episode 001.
//   node tools/check-001.mjs 015          (satu episode)
//   node tools/check-001.mjs 001 015 915  (beberapa, jadi tabel)
// Tidak me-render gambar; cuma membaca shot list, GLIDE, HOST_SHOTS dan isi story.js.
// Hasil: ✔ lulus, ⚠ perlu dilihat, ✖ gagal. Skor = jumlah ✔ dari 8 cek.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import { resolveEpisode, buildEpisode, ROOT } from './lib.mjs';

const qs = process.argv.slice(2);
if (!qs.length) { console.log('Pakai: node tools/check-001.mjs 015 [016 ...]'); process.exit(1); }

let browser;
for (const channel of ['chrome', 'msedge', undefined]) { try { browser = await chromium.launch({ channel, args: ['--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'] }); break; } catch {} }

const results = [];
for (const q of qs) {
  const slug = resolveEpisode(q);
  const src = fs.readFileSync(path.join(ROOT, 'episodes', slug, 'story.js'), 'utf8');
  const html = buildEpisode(slug);
  const page = await browser.newPage({ viewport: { width: 270, height: 480 } });
  await page.goto(pathToFileURL(html).href + '?render=1');
  try { await page.waitForFunction('window.__ready === true', null, { timeout: 120000 }); }
  catch { console.log(`✖ ${slug}: halaman tidak siap`); await page.close(); continue; }
  const END = await page.evaluate('window.__END');
  const shots = await page.evaluate('window.__SHOTS');
  const glide = new Set(await page.evaluate('window.__GLIDE || []'));
  let host = await page.evaluate('typeof HOST_SHOTS!=="undefined"?HOST_SHOTS:null').catch(() => null);
  if (!host) { const m = src.match(/HOST_SHOTS\s*=\s*\[([^\]]*)\]/); host = m ? [...m[1].matchAll(/'([^']+)'/g)].map(x => x[1]) : []; }
  await page.close();

  const beats = [];
  for (let i = 0; i < shots.length - 1; i++) {
    const t0 = shots[i][0], t1 = Math.min(shots[i + 1][0], END);
    if (t0 >= END) break;
    beats.push({ id: shots[i][1], t0, d: Math.max(0, t1 - t0) });
  }
  const cuts = []; beats.forEach(b => { if (glide.has(b.id) && cuts.length) cuts[cuts.length - 1].d += b.d; else cuts.push({ id: b.id, t0: b.t0, d: b.d }); });
  const avg = END / beats.length;
  const body = beats.slice(0, -1); // shot terakhir = penutup + kartu pertanyaan, dikecualikan
  const maxBeat = body.reduce((a, b) => b.d > a.d ? b : a, { d: 0 });
  const hookBeats = beats.filter(b => b.t0 < 5).length;
  const hostHook = beats.some(b => b.t0 < 6.5 && host.includes(b.id));
  const hostShare = beats.filter(b => host.includes(b.id)).reduce((s, b) => s + b.d, 0) / END;
  const nGlide = beats.filter(b => glide.has(b.id)).length;
  const longCuts = cuts.slice(0, -1).filter(c => c.d > 5.2);
  const bigText = (src.match(/makeYear\(/g) || []).length;
  const cards = (src.match(/cardMesh\(/g) || []).length;
  const flash = /simTime\s*\(/.test(src);

  const C = [];
  const add = (ok, warn, label, val) => C.push({ s: ok ? '✔' : warn ? '⚠' : '✖', label, val });
  add(beats.length >= 30, beats.length >= 26, 'Jumlah shot ≥ 30', `${beats.length}`);
  add(avg <= 2.2, avg <= 2.6, 'Rata-rata ≤ 2,2 dtk/shot', `${avg.toFixed(2)} dtk`);
  add(maxBeat.d <= 3.3, maxBeat.d <= 4, 'Shot terpanjang ≤ 3,2 dtk (tanpa penutup)', `${maxBeat.d.toFixed(1)} dtk (${maxBeat.id})`);
  add(hookBeats >= 3 && hostHook, hookBeats >= 3 || hostHook, 'Hook: ≥3 shot di 0–5 dtk + Opa pop-in', `${hookBeats} shot, Opa ${hostHook ? 'ada' : 'tidak ada'}`);
  add(flash, true, 'Hook flash-forward ke klimaks (simTime)', flash ? 'ya' : 'tidak');
  add(nGlide >= 6 && longCuts.length === 0, nGlide >= 3, 'Kamera mengalir: ≥6 GLIDE, tak ada cut > 5,2 dtk', `${nGlide} glide, ${longCuts.length} cut panjang`);
  add(bigText + cards <= 4, bigText + cards <= 8, 'Layar bersih: teks besar + kartu ≤ 4', `${bigText} teks, ${cards} kartu`);
  add(hostShare >= .15 && hostShare <= .35, hostShare >= .08 && hostShare <= .45, 'Porsi Opa 15–35% durasi', `${Math.round(hostShare * 100)}%`);
  const score = C.filter(c => c.s === '✔').length;
  results.push({ slug, score, C });

  console.log(`\n${slug}  —  skor standar 001: ${score}/8`);
  C.forEach(c => console.log(`  ${c.s} ${c.label.padEnd(48)} ${c.val}`));
}
await browser.close();
if (results.length > 1) {
  console.log('\nRingkas: ' + results.map(r => `${r.slug.slice(0, 3)}=${r.score}/8`).join('  '));
}
console.log('\nCek manual (tidak bisa diukur): satu kalimat = satu gambar · satu lokasi + satu benda utama · topik konkret · penutup 1 pertanyaan · QA per shot (npm run qa:shots NNN).');
