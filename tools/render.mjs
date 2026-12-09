// Render episodes to MP4 (1080x1920, 30 fps, H.264 + AAC), frame by frame.
//
//   npm run render 001                    -> output/001-czech-hedgehog.mp4
//   npm run render -- 001 002 003         -> several episodes
//   npm run render:all                    -> every episode with status "ready" that has no MP4 yet
//                                            (lewati episode uji 800–999 dan yang ⛔ DITAHAN; render tetap bisa per nomor)
//   npm run preview 001                   -> fast low-res check (540x960, 15 fps)
//
// Options:  --from 10 --to 20   render only part of the timeline (seconds)
//           --fps 30            frame rate
//           --force             re-render even if the MP4 exists
//           --headed            run a visible browser window (use if GPU isn't picked up headless)
//           --keep-wav          keep the rendered audio mix next to the MP4
//           --skip-gate         render final tanpa gerbang mutu STANDAR 001 (darurat; dicatat di meta.json)
//
// Gerbang mutu: render final (bukan --preview, bukan --from/--to) hanya jalan kalau episode lulus
// tools/gate.mjs (skor 001 ≥ 7/8, Narasi→Layar, qa-clip 0). Hasil `npm run ready NNN` dipakai
// selama story.js belum berubah; kalau berubah, gerbang dijalankan ulang di sini.
// Output folder: ./output, or set OUTPUT_DIR (e.g. a Google Drive folder) to write there.
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import ffmpegPath from 'ffmpeg-static';
import { launchBrowser as gateBrowser, fullGate, printGate, storyHash, MIN_SCORE } from './gate.mjs';
import { listEpisodes, resolveEpisode, readMeta, writeMeta, buildEpisode, isTestEpisode, OUT_DIR, fmtTime } from './lib.mjs';

// ---------- args ----------
const argv = process.argv.slice(2);
const VALUE_OPTS = new Set(['from', 'to', 'fps']);
const opts = {}, positional = [];
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a.startsWith('--')) { const k = a.slice(2); if (VALUE_OPTS.has(k)) opts[k] = argv[++i]; else opts[k] = true; }
  else positional.push(a);
}
const PREVIEW = !!opts.preview;
const FPS = +(opts.fps || (PREVIEW ? 15 : 30));
const W = PREVIEW ? 540 : 1080, H = PREVIEW ? 960 : 1920;

let slugs;
if (opts.all) {
  const skipped = { uji: [], tahan: [] };
  slugs = listEpisodes().filter(s => {
    const m = readMeta(s);
    if (m.status !== 'ready' || (!opts.force && fs.existsSync(path.join(OUT_DIR, s + '.mp4')))) return false;
    if (isTestEpisode(s)) { skipped.uji.push(s.slice(0, 3)); return false; }   // salinan uji: bukan untuk di-upload
    if (m.hold) { skipped.tahan.push(s.slice(0, 3)); return false; }          // ⛔ DITAHAN: jangan di-render massal
    return true;
  });
  if (skipped.tahan.length) console.log(`↷ dilewati (⛔ DITAHAN): ${skipped.tahan.join(', ')}  — render manual: npm run render NNN`);
  if (skipped.uji.length) console.log(`↷ dilewati (episode uji 800–999): ${skipped.uji.length} episode  — render manual: npm run render NNN`);
} else slugs = positional.map(resolveEpisode);
slugs = slugs.filter(s => {
  if (!readMeta(s).vo_pending || opts.preview) return true;
  console.log(`⚠ ${s}: VO belum ada (voice.mp3 masih placeholder hening). Pakai --preview untuk cek gambar saja.`);
  return false;
});
if (!slugs.length) {
  console.log(opts.all ? 'Tidak ada episode berstatus "ready" yang belum di-render.' : 'Pakai: npm run render 001   (lihat README)');
  process.exit(0);
}
fs.mkdirSync(OUT_DIR, { recursive: true });

// ---------- browser ----------
async function launch() {
  const args = ['--ignore-gpu-blocklist', '--enable-gpu-rasterization', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'];
  const headless = !opts.headed;
  for (const channel of ['chrome', 'msedge', undefined]) {   // installed Chrome/Edge usually gives real GPU
    try { return await chromium.launch({ channel, headless, args }); } catch { /* try next */ }
  }
  throw new Error('Browser tidak bisa dijalankan. Jalankan: npm run setup');
}

async function renderOne(browser, slug) {
  const t0 = Date.now();
  console.log(`\n▶ ${slug}`);
  const html = buildEpisode(slug);
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.goto(pathToFileURL(html).href + '?render=1');
  await page.waitForFunction('window.__ready === true', null, { timeout: 120000 });
  if (errors.length) throw new Error('Error di halaman: ' + errors.join(' | '));
  const gpu = await page.evaluate('window.__gpu');
  console.log('  GPU:', gpu);
  if (/swiftshader|llvmpipe|software/i.test(gpu)) console.log('  ⚠ Render pakai CPU (lambat). Coba tambahkan --headed, atau pastikan Google Chrome terpasang.');

  const END = await page.evaluate('window.__END');
  const from = Math.max(0, +(opts.from || 0)), to = Math.min(END, opts.to != null ? +opts.to : END);
  const base = slug + (PREVIEW ? '.preview' : '') + (opts.from || opts.to ? `.${from}-${to}` : '');
  const wav = path.join(OUT_DIR, base + '.wav'), mp4 = path.join(OUT_DIR, base + '.mp4');

  // 1) audio: narration + march + sfx, rendered offline (sample-exact, independent of PC speed)
  process.stdout.write('  audio… ');
  const b64 = await page.evaluate(() => window.__renderAudio());
  fs.writeFileSync(wav, Buffer.from(b64, 'base64'));
  console.log('ok');

  // 2) video: draw each frame at an exact timestamp, screenshot, pipe JPEGs into ffmpeg
  const ff = spawn(ffmpegPath, [
    '-y', '-loglevel', 'error',
    '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-ss', String(from), '-i', wav,
    '-map', '0:v', '-map', '1:a',
    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', PREVIEW ? '26' : '18', '-pix_fmt', 'yuv420p', '-r', String(FPS),
    '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', mp4,
  ], { stdio: ['pipe', 'inherit', 'inherit'] });
  const N = Math.ceil((to - from) * FPS);
  const tStart = Date.now();
  for (let i = 0; i < N; i++) {
    const t = from + i / FPS;
    await page.evaluate(tt => window.__drawFrame(tt), t);
    const jpg = await page.screenshot({ type: 'jpeg', quality: PREVIEW ? 85 : 95 });
    if (!ff.stdin.write(jpg)) await once(ff.stdin, 'drain');
    if (i % FPS === 0 || i === N - 1) {
      const done = i + 1, el = (Date.now() - tStart) / 1000, eta = el / done * (N - done);
      process.stdout.write(`\r  video ${done}/${N} frame  (${(done / el).toFixed(1)} fps, sisa ~${fmtTime(eta)})   `);
    }
  }
  ff.stdin.end();
  const [code] = await once(ff, 'close');
  await page.close();
  if (code !== 0) throw new Error('ffmpeg gagal (kode ' + code + ')');
  if (!opts['keep-wav']) fs.rmSync(wav, { force: true });
  console.log(`\n  ✔ ${mp4}  (${fmtTime((Date.now() - t0) / 1000)})`);

  if (!PREVIEW && !opts.from && !opts.to) {
    const m = readMeta(slug);
    Object.assign(m, { status: m.status === 'posted' ? 'posted' : 'rendered', duration: +END.toFixed(2), renderedAt: new Date().toISOString() });
    writeMeta(slug, m);
  }
}

// ---------- gerbang mutu (STANDAR 001) ----------
if (!PREVIEW && !opts.from && !opts.to) {
  if (opts['skip-gate']) {
    console.log('⚠ --skip-gate: render tanpa gerbang mutu STANDAR 001.');
    for (const s of slugs) { const m = readMeta(s); m.gate_skipped = new Date().toISOString().slice(0, 10); writeMeta(s, m); }
  } else {
    const gb = await gateBrowser(); const pass = [];
    for (const s of slugs) {
      const g = readMeta(s).gate;
      if (g && g.hash && g.hash === storyHash(s) && g.score >= MIN_SCORE) { pass.push(s); continue; }
      console.log(`\n⏳ Gerbang mutu ${s}...`);
      const r = await fullGate(gb, s); printGate(r, { verbose: true });
      if (r.pass) { const m = readMeta(s); m.gate = { score: r.score, subj: `${r.subjPass}/${r.subjTotal}`, clip: r.clip.findings.length, hash: r.hash, date: new Date().toISOString().slice(0, 10) }; writeMeta(s, m); pass.push(s); }
      else console.log(`  ✖ ${s} tidak di-render. Perbaiki dulu (npm run check ${s.slice(0, 3)}), atau --skip-gate kalau darurat.`);
    }
    await gb.close();
    slugs = pass;
    if (!slugs.length) { console.log('\nTidak ada episode yang lulus gerbang mutu.'); process.exit(1); }
  }
}

const browser = await launch();
let ok = 0;
for (const s of slugs) {
  try { await renderOne(browser, s); ok++; }
  catch (e) { console.log(`\n  ✖ ${s}: ${e.message}`); }
}
await browser.close();
console.log(`\nSelesai: ${ok}/${slugs.length} episode.`);
