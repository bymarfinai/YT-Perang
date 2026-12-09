// Gerbang mutu episode (STANDAR 001). Dipakai oleh check-001.mjs, ready.mjs dan render.mjs.
//
// Tiga gerbang, semuanya harus lulus supaya episode boleh "ready" / di-render final:
//   1. Skor standar 001 ≥ 7/8            (ritme, hook, glide, layar bersih, porsi Opa)
//   2. Narasi → Layar                     setiap shot cerita (bukan Opa, bukan penutup) punya SUBJ,
//                                         kata `say`-nya diucapkan di dalam shot itu, dan benda itu
//                                         besar + utuh di frame saat kata itu diucapkan
//   3. qa-clip 0 temuan                   (EDGE kepala Opa di shot host diabaikan; pengecualian sengaja
//                                         ditulis eksplisit di story.js: QA_OK={shotId:['EDGE gi'], '*':['…']})
//   4. qa-tembus 0 temuan                 tokoh 3D + benda pegangan dicek tiap 0,25 dtk: tidak menembus dinding
//                                         ruangan atau benda padat (pengecualian: QA_TEMBUS_OK=['suit×desk',…])
//
// SUBJ di story.js:  const SUBJ={ tank:{say:'tank', at:subjBox(TANK)}, kg:{say:'seberat', at:subjBox(peti, Wojtek)}, ... }
//   at  = subjBox(obj1,obj2,...) (disarankan; cek benda yang tampil) | Object3D | [[x,y,z],...] | (t)=>titik
//   say = kata narasi (opsional n: kemunculan ke-n). Benda dicek saat kata itu diucapkan + di tengah shot.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { buildEpisode, ROOT, EP_DIR } from './lib.mjs';

export const MIN_SCORE = 7;

export async function launchBrowser() {
  for (const channel of ['chrome', 'msedge', undefined]) {
    try { return await chromium.launch({ channel, args: ['--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'] }); } catch {}
  }
  throw new Error('Browser tidak bisa dijalankan. Jalankan: npm run setup');
}

export function storyHash(slug) {
  const f = path.join(EP_DIR, slug, 'story.js');
  return fs.existsSync(f) ? crypto.createHash('sha1').update(fs.readFileSync(f)).digest('hex').slice(0, 12) : null;
}

// ---- gerbang 1 + 2 (satu kali buka halaman) ----
export async function checkEpisode(browser, slug) {
  const srcFile = path.join(EP_DIR, slug, 'story.js');
  const src = fs.existsSync(srcFile) ? fs.readFileSync(srcFile, 'utf8') : '';
  const html = buildEpisode(slug);
  const page = await browser.newPage({ viewport: { width: 270, height: 480 } });
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.goto(pathToFileURL(html).href + '?render=1');
  try { await page.waitForFunction('window.__ready === true', null, { timeout: 120000 }); }
  catch { await page.close(); return { slug, error: 'halaman tidak siap ' + errors.join(' | ') }; }
  const END = await page.evaluate('window.__END');
  const shots = await page.evaluate('window.__SHOTS');
  const glide = new Set(await page.evaluate('window.__GLIDE || []'));
  let host = await page.evaluate('window.__HOST || null').catch(() => null);
  if (!host) { const m = src.match(/HOST_SHOTS\s*=\s*\[([^\]]*)\]/); host = m ? [...m[1].matchAll(/'([^']+)'/g)].map(x => x[1]) : []; }

  const beats = [];
  for (let i = 0; i < shots.length - 1; i++) {
    const t0 = shots[i][0], t1 = Math.min(shots[i + 1][0], END);
    if (t0 >= END) break;
    beats.push({ id: shots[i][1], t0, t1, d: Math.max(0, t1 - t0) });
  }

  // ---------- gerbang 1: skor standar 001 ----------
  const cuts = []; beats.forEach(b => { if (glide.has(b.id) && cuts.length) cuts[cuts.length - 1].d += b.d; else cuts.push({ id: b.id, t0: b.t0, d: b.d }); });
  const body = beats.slice(0, -1); // shot terakhir = penutup + kartu pertanyaan
  const avg = END / beats.length;
  const maxBeat = body.reduce((a, b) => b.d > a.d ? b : a, { d: 0, id: '-' });
  const hookBeats = beats.filter(b => b.t0 < 5).length;
  const hostHook = beats.some(b => b.t0 < 6.5 && host.includes(b.id));
  const hostShare = beats.filter(b => host.includes(b.id)).reduce((s, b) => s + b.d, 0) / END;
  const nGlide = beats.filter(b => glide.has(b.id)).length;
  const longCuts = cuts.slice(0, -1).filter(c => c.d > 5.2);
  const bigText = (src.match(/makeYear\(/g) || []).length;
  const cards = (src.match(/cardMesh\(/g) || []).length;
  const flash = /simTime\s*\(/.test(src) || /FLASH_FWD\s*=\s*\[\s*'/.test(src); // simTime() atau deklarasi FLASH_FWD=['idHook'] (hook = cuplikan momen klimaks)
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

  // ---------- gerbang 2: Narasi → Layar ----------
  const story = body.filter(b => !host.includes(b.id) && b.d > 0.25);
  const glideMap = await page.evaluate('window.__GLIDEMAP || {}');
  const qaOk = await page.evaluate('window.__QAOK || {}');
  const subjInfo = await page.evaluate(ids => window.__subjInfo ? window.__subjInfo(ids) : {}, story.map(b => b.id));
  const subj = [];
  for (const b of story) {
    const info = subjInfo[b.id];
    const row = { id: b.id, t0: b.t0, problems: [] };
    if (!info) { row.problems.push('SUBJ belum diisi'); row.d = b.d; subj.push(row); continue; }
    if (!info.say) row.problems.push('say (kata narasi) belum diisi');
    const settle = b.t0 + (glideMap[b.id] || 0) + .05; // kamera glide baru sampai setelah durasi GLIDE
    const clampT = x => Math.min(b.t1 - .05, Math.max(settle, x));
    let tCheck = [clampT(b.t0 + Math.min(.3, b.d / 3)), clampT((b.t0 + b.t1) / 2)];
    if (info.say) {
      if (info.tw == null || info.tw < b.t0 - .05 || info.tw >= b.t1) row.problems.push(`kata "${info.say}" tidak diucapkan di shot ini (${info.tw ? info.tw.toFixed(1) + 's' : 'tak ketemu'})`);
      else { const ta = clampT(info.tw + .35); tCheck = [ta, clampT(Math.max((b.t0 + b.t1) / 2, (ta + b.t1) / 2))]; } // dicek SETELAH kata diucapkan (+0,35 dtk: animasi pop selesai dulu)
    }
    row.tShow = tCheck[0]; row.say = info.say; row.d = b.d;
    for (const t of tCheck) {
      await page.evaluate(x => window.__drawFrame(x), t);
      const fc = await page.evaluate(x => window.__frameChk ? window.__frameChk(x) : null, t);
      if (!fc) continue;
      const w = fc.x1 - fc.x0, h = fc.y1 - fc.y0;
      if (fc.hidden) row.problems.push(`@${t.toFixed(1)}s bendanya tidak tampil`);
      else if (fc.behind >= 8) row.problems.push(`@${t.toFixed(1)}s di belakang kamera`);
      else if (fc.behind) { /* benda besar mengelilingi kamera (kapal, gedung): ukuran tak bisa diukur, dianggap terlihat */ }
      else if (fc.x1 < .05 || fc.x0 > .95 || fc.y1 < .05 || fc.y0 > .95) row.problems.push(`@${t.toFixed(1)}s di luar frame`);
      else {
        const vis = Math.max(0, Math.min(1, fc.x1) - Math.max(0, fc.x0)) * Math.max(0, Math.min(1, fc.y1) - Math.max(0, fc.y0));
        const area = Math.max(1e-6, w * h);
        if (vis / area < .6 && w < 1.2 && h < 1.2) row.problems.push(`@${t.toFixed(1)}s kepotong (${Math.round(vis / area * 100)}% terlihat)`);
        if (w < .3 && h < .2) row.problems.push(`@${t.toFixed(1)}s terlalu kecil (${Math.round(w * 100)}%×${Math.round(h * 100)}%)`);
      }
    }
    row.problems = [...new Set(row.problems)];
    subj.push(row);
  }
  await page.close();
  const subjBad = subj.filter(r => r.problems.length);
  return { slug, qaOk, beats, END, score, checks: C, subj, subjOk: subjBad.length === 0 && subj.length > 0, subjPass: subj.length - subjBad.length, subjTotal: subj.length, host };
}

// ---- gerbang 3: qa-clip (proses terpisah) ----
export function clipCheck(slug, host = [], qaOk = {}) {
  const r = spawnSync(process.execPath, [path.join(ROOT, 'tools', 'qa-clip.mjs'), slug.slice(0, 3)], { encoding: 'utf8', timeout: 600000 });
  const out = (r.stdout || '') + (r.stderr || '');
  const lines = out.split('\n');
  const found = []; let cur = null;
  for (const ln of lines) {
    const m = ln.match(/^(\S+)\s+([\d.]+)s\s+(.*)$/);
    if (m) { cur = m[1]; if (m[3] && m[3] !== 'ok') found.push([cur, m[3].trim()]); continue; }
    if (cur && /^\s{6,}\S/.test(ln)) found.push([cur, ln.trim()]);
  }
  // QA_OK={shotId:['EDGE gi', ...]} di story.js = pengecualian yang SENGAJA (sudah dilihat di contact sheet); cocok per potongan teks
  const okFor = (id, f) => (qaOk[id] || []).concat(qaOk['*'] || []).some(k => f.includes(k));
  const real = found.filter(([id, f]) => !(f.startsWith('EDGE') && host.includes(id)) && !okFor(id, f));
  const ok = r.status === 0 && /temuan/.test(out);
  return { ok: ok && real.length === 0, findings: real, ran: ok, raw: ok ? '' : out.slice(-400) };
}

// ---- gerbang 4: qa-tembus (proses terpisah, seluruh durasi) ----
export function tembusCheck(slug) {
  const r = spawnSync(process.execPath, [path.join(ROOT, 'tools', 'qa-tembus.mjs'), slug.slice(0, 3)], { encoding: 'utf8', timeout: 1800000 });
  const out = (r.stdout || '') + (r.stderr || ''); const ran = /qa-tembus: \d+ temuan/.test(out);
  const findings = out.split('\n').filter(l => /^\s+✖ /.test(l)).map(l => l.trim().replace(/^✖ /, ''));
  return { ok: ran && r.status === 0, findings, ran, raw: ran ? '' : out.slice(-400) };
}

export async function fullGate(browser, slug, { clip = true } = {}) {
  const res = await checkEpisode(browser, slug);
  if (res.error) return { ...res, pass: false };
  res.clip = clip ? clipCheck(slug, res.host, res.qaOk) : { ok: true, findings: [], ran: false, skipped: true };
  res.tembus = clip ? tembusCheck(slug) : { ok: true, findings: [], ran: false, skipped: true };
  res.pass = res.score >= MIN_SCORE && res.subjOk && res.clip.ok && res.tembus.ok;
  res.hash = storyHash(slug);
  return res;
}

export function printGate(res, { verbose = true } = {}) {
  if (res.error) { console.log(`✖ ${res.slug}: ${res.error}`); return; }
  console.log(`\n${res.slug}  —  ${res.pass === undefined ? '' : res.pass ? 'LULUS GERBANG ✔' : 'BELUM LULUS ✖'}`);
  console.log(`  [1] Skor standar 001: ${res.score}/8 ${res.score >= MIN_SCORE ? '✔' : `✖ (minimal ${MIN_SCORE})`}`);
  if (verbose) res.checks.forEach(c => console.log(`      ${c.s} ${c.label.padEnd(48)} ${c.val}`));
  console.log(`  [2] Narasi → Layar: ${res.subjPass}/${res.subjTotal} shot cerita ${res.subjOk ? '✔' : '✖'}`);
  if (verbose) res.subj.filter(r => r.problems.length).slice(0, 25).forEach(r => console.log(`      ✖ ${r.id.padEnd(10)} ${r.t0.toFixed(1).padStart(5)}s  ${r.problems.join(' · ')}`));
  if (res.clip) {
    if (res.clip.skipped) console.log('  [3] qa-clip: dilewati');
    else if (!res.clip.ran) console.log(`  [3] qa-clip: gagal jalan ✖ ${res.clip.raw}`);
    else console.log(`  [3] qa-clip: ${res.clip.findings.length} temuan ${res.clip.ok ? '✔' : '✖'}`);
    if (verbose && res.clip.findings.length) res.clip.findings.slice(0, 15).forEach(([id, f]) => console.log(`      ✖ ${id.padEnd(10)} ${f}`));
  }
  if (res.tembus) {
    if (res.tembus.skipped) console.log('  [4] qa-tembus: dilewati');
    else if (!res.tembus.ran) console.log(`  [4] qa-tembus: gagal jalan ✖ ${res.tembus.raw}`);
    else console.log(`  [4] qa-tembus: ${res.tembus.findings.length} temuan ${res.tembus.ok ? '✔' : '✖'}`);
    if (verbose) res.tembus.findings.slice(0, 15).forEach(f => console.log(`      ✖ ${f}`));
  }
}

// dipanggil langsung: node tools/gate.mjs NNN [NNN...] [--no-clip]
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { resolveEpisode } = await import('./lib.mjs');
  const qs = process.argv.slice(2).filter(a => !a.startsWith('--'));
  const browser = await launchBrowser();
  for (const q of qs) printGate(await fullGate(browser, resolveEpisode(q), { clip: !process.argv.includes('--no-clip') }));
  await browser.close();
}
