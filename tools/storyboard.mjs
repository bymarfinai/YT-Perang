// Storyboard dulu, animasi kemudian (STANDAR 001).
//   npm run storyboard NNN
// Membaca episodes/NNN-*/storyboard.md + words.json (VO asli atau estimasi), lalu:
//   1. mengecek aturan STANDAR 001 SEBELUM animasi dibuat (ritme, hook, Opa, glide, Narasi → Layar, layar bersih)
//   2. menulis storyboard.review.md : tabel shot + teks narasi yang terdengar di shot itu (untuk dibaca user)
//   3. menulis storyboard.gen.js    : kerangka S, HOST_SHOTS, GLIDE, SUBJ, exposure sheet untuk story.js
//
// Format storyboard.md:
//   alias: voytek=wojtek, kasino=cassino          (opsional: ejaan TTS → kata yang dipakai di kolom)
//   | id | mulai | say | layar | kamera | lokasi | catatan |
//   |---|---|---|---|---|---|---|
//   | h1 | 0 | prajurit | Wojtek memanggul peti peluru, ledakan di belakang | rendah 3/4 + shake | cassino | flash-forward |
//   | h3 | beruang | - | OPA pop-in, kedip + nunjuk | host | meja-opa | opa |
//   | camp2 | baru | baru | prajurit Polandia lesu | medium, sisi kiri | kamp | glide |
// mulai/say = kata narasi, `kata#2` = kemunculan ke-2 (angka = kata yang diucapkan, mis. 1942). Detik mentah: `0` atau `6.4s`. say `-` hanya untuk shot Opa.
// catatan: opa · glide · flash-forward · teks (teks 3D besar) · kartu
import fs from 'node:fs';
import path from 'node:path';
import { resolveEpisode, loadWords, EP_DIR } from './lib.mjs';

const q = process.argv[2];
if (!q) { console.log('Pakai: npm run storyboard 039'); process.exit(1); }
const slug = resolveEpisode(q);
const dir = path.join(EP_DIR, slug);
const sbFile = path.join(dir, 'storyboard.md');
if (!fs.existsSync(sbFile)) { console.log(`✖ ${slug}: storyboard.md belum ada. Lihat format di kepala tools/storyboard.mjs.`); process.exit(1); }
const md = fs.readFileSync(sbFile, 'utf8');

// ---- kata & anchor (sama dengan A() di engine) ----
const norm = s => s.toLowerCase().replace(/[.,:;!?…"“”()]+/g, '').replace(/\.\.\./g, '');
const words = loadWords(path.join(dir, 'words.json')).map(([w, s, e]) => ({ w, s, e, n: norm(w) }));
const alias = {};
const am = md.match(/^alias:\s*(.+)$/mi);
if (am) am[1].split(',').forEach(p => { const [a, b] = p.split('=').map(x => norm(x.trim())); if (a && b) alias[a] = b; });
const storyFile = path.join(dir, 'story.js');
if (fs.existsSync(storyFile)) { const m = fs.readFileSync(storyFile, 'utf8').match(/const FIX=\{([^}]*)\}/); if (m) [...m[1].matchAll(/'([^']+)':'([^']+)'/g)].forEach(([, a, b]) => { alias[norm(a)] ??= norm(b); }); }
const findWord = (spec) => {
  if (spec == null || spec === '' || spec === '-') return null;
  if (spec === '0' || /^\d+(\.\d+)?s$/.test(spec)) return { t: parseFloat(spec), ok: true }; // detik: 0 atau 6.4s
  const [w, nn] = spec.split('#'); const want = norm(w), occ = +(nn || 1);
  let k = 0;
  for (const x of words) if (x.n === want || alias[x.n] === want) { k++; if (k === occ) return { t: x.s, ok: true }; }
  return { t: null, ok: false };
};
const VOICE_END = words.length ? words[words.length - 1].e : 0, END = VOICE_END + 2.2;

// ---- tabel ----
const rows = [];
for (const ln of md.split('\n')) {
  if (!/^\s*\|/.test(ln) || /^\s*\|\s*-/.test(ln)) continue;
  const c = ln.split('|').slice(1, -1).map(x => x.trim());
  if (!c.length || c[0].toLowerCase() === 'id') continue;
  const [id, mulai, say, layar = '', kamera = '', lokasi = '', catatan = ''] = c;
  const cat = catatan.toLowerCase();
  rows.push({ id, mulai, say, layar, kamera, lokasi, catatan, opa: /\bopa\b/.test(cat) || /^opa\b/i.test(layar), glide: /glide/.test(cat), flash: /flash/.test(cat), teks: /\bteks\b/.test(cat), kartu: /\bkartu\b/.test(cat) });
}
if (!rows.length) { console.log('✖ Tabel storyboard kosong.'); process.exit(1); }

const P = []; // masalah
const W8 = []; // peringatan
rows.forEach(r => { const a = findWord(r.mulai); r.t0 = a ? a.t : null; if (!a || !a.ok) P.push(`${r.id}: kata mulai "${r.mulai}" tidak ada di narasi`); });
rows.forEach((r, i) => { r.t1 = i < rows.length - 1 ? rows[i + 1].t0 : END; r.d = (r.t1 ?? 0) - (r.t0 ?? 0); });
rows.forEach((r, i) => { if (i && r.t0 != null && rows[i - 1].t0 != null && r.t0 <= rows[i - 1].t0) P.push(`${r.id}: mulai (${r.t0.toFixed(1)}s) tidak setelah shot sebelumnya`); });
const narr = r => words.filter(x => x.s >= (r.t0 ?? 0) - .01 && x.s < (r.t1 ?? 0) - .01).map(x => x.w).join(' ');

// ---- cek STANDAR 001 ----
const C = []; const add = (ok, warn, label, val) => C.push({ s: ok ? '✔' : warn ? '⚠' : '✖', label, val });
const body = rows.slice(0, -1);
const avg = END / rows.length;
const maxR = body.reduce((a, r) => r.d > a.d ? r : a, { d: 0, id: '-' });
const hook = rows.filter(r => r.t0 != null && r.t0 < 5);
const hostHook = rows.some(r => r.opa && r.t0 != null && r.t0 < 6.5);
const opaShare = rows.filter(r => r.opa).reduce((s, r) => s + Math.max(0, r.d), 0) / END;
const cuts = []; rows.forEach(r => { if (r.glide && cuts.length) cuts[cuts.length - 1].d += r.d; else cuts.push({ id: r.id, d: r.d }); });
const longCuts = cuts.slice(0, -1).filter(c => c.d > 5.2);
const nGlide = rows.filter(r => r.glide).length;
const nText = rows.filter(r => r.teks || r.kartu).length;
add(rows.length >= 30, rows.length >= 26, 'Jumlah shot ≥ 30', `${rows.length}`);
add(avg <= 2.2, avg <= 2.6, 'Rata-rata ≤ 2,2 dtk/shot', `${avg.toFixed(2)} dtk`);
add(maxR.d <= 3.3, maxR.d <= 4, 'Shot terpanjang ≤ 3,2 dtk (tanpa penutup)', `${maxR.d.toFixed(1)} dtk (${maxR.id})`);
add(hook.length >= 3 && hostHook, hook.length >= 3 || hostHook, 'Hook: ≥3 shot di 0–5 dtk + Opa pop-in', `${hook.length} shot, Opa ${hostHook ? 'ada' : 'tidak ada'}`);
add(rows[0] && rows[0].flash, true, 'Hook flash-forward ke klimaks', rows[0] && rows[0].flash ? 'ya' : 'tidak (tulis "flash-forward" di catatan shot pertama)');
add(nGlide >= 6 && !longCuts.length, nGlide >= 3, 'Kamera mengalir: ≥6 glide, tak ada cut > 5,2 dtk', `${nGlide} glide, ${longCuts.length} cut panjang${longCuts.length ? ' (' + longCuts.map(c => c.id).join(', ') + ')' : ''}`);
add(nText <= 4, nText <= 6, 'Layar bersih: shot dengan teks/kartu ≤ 4', `${nText}`);
add(opaShare >= .15 && opaShare <= .35, opaShare >= .08 && opaShare <= .45, 'Porsi Opa 15–35% durasi', `${Math.round(opaShare * 100)}%`);
const score = C.filter(c => c.s === '✔').length;

// Narasi → Layar
const story = body.filter(r => !r.opa);
const nl = story.map(r => {
  const pr = [];
  if (!r.say || r.say === '-') pr.push('say kosong');
  else { const a = findWord(r.say); if (!a.ok) pr.push(`kata "${r.say}" tidak ada di narasi`); else if (r.t0 != null && (a.t < r.t0 - .05 || a.t >= r.t1)) pr.push(`kata "${r.say}" diucapkan di ${a.t.toFixed(1)}s, di luar shot ini (${r.t0.toFixed(1)}–${r.t1.toFixed(1)}s)`); }
  if (!r.layar || r.layar.length < 4) pr.push('kolom layar kosong');
  else if (r.say && r.say !== '-' && !norm(r.layar).includes(norm(r.say.split('#')[0])) && !/\(=|≈/.test(r.layar)) W8.push(`${r.id}: kata "${r.say}" tidak tertulis di kolom layar — pastikan bendanya memang yang disebut (tulis "(= …)" kalau sinonim)`);
  return { id: r.id, pr };
});
const nlBad = nl.filter(x => x.pr.length);
// lain-lain
const locs = [...new Set(rows.filter(r => !r.opa).map(r => r.lokasi.toLowerCase()).filter(Boolean))];
if (locs.length > 4) W8.push(`${locs.length} lokasi (${locs.join(', ')}). 001 memakai 1 lokasi utama; pertimbangkan menggabung.`);
rows.forEach((r, i) => { if (i && r.kamera && r.kamera.toLowerCase() === rows[i - 1].kamera.toLowerCase()) W8.push(`${rows[i - 1].id} → ${r.id}: kamera sama berturut-turut ("${r.kamera}")`); });
rows.forEach(r => { if (r.d > 0 && r.d < .6 && r.t0 > 5) W8.push(`${r.id}: cuma ${r.d.toFixed(1)} dtk, terlalu singkat untuk dibaca`); });

// ---- output ----
console.log(`\nStoryboard ${slug}  —  ${rows.length} shot · ${END.toFixed(1)} dtk`);
console.log(`  [1] Skor standar 001: ${score}/8 ${score >= 7 ? '✔' : '✖ (minimal 7)'}`);
C.forEach(c => console.log(`      ${c.s} ${c.label.padEnd(46)} ${c.val}`));
console.log(`  [2] Narasi → Layar: ${story.length - nlBad.length}/${story.length} ${nlBad.length ? '✖' : '✔'}`);
nlBad.forEach(x => console.log(`      ✖ ${x.id.padEnd(10)} ${x.pr.join(' · ')}`));
P.forEach(p => console.log(`  ✖ ${p}`));
W8.forEach(w => console.log(`  ⚠ ${w}`));
const pass = score >= 7 && !nlBad.length && !P.length;
console.log(pass ? '\n✔ Storyboard lulus. Tunjukkan storyboard.review.md ke user; setelah disetujui baru bangun animasi.' : '\n✖ Perbaiki storyboard dulu, jangan mulai animasi.');

const esc = s => String(s).replace(/\|/g, '/');
const review = [`# Storyboard ${slug}`, '', `${rows.length} shot · ${END.toFixed(1)} dtk · skor 001 ${score}/8 · Narasi → Layar ${story.length - nlBad.length}/${story.length}${pass ? ' · LULUS' : ' · BELUM LULUS'}`, '',
  '| # | detik | narasi (terdengar) | layar | kamera | lokasi | cek |', '|---|---|---|---|---|---|---|',
  ...rows.map((r, i) => { const bad = nl.find(x => x.id === r.id && x.pr.length); return `| ${i + 1} ${r.id} | ${(r.t0 ?? 0).toFixed(1)}–${(r.t1 ?? 0).toFixed(1)} (${r.d.toFixed(1)}) | ${esc(narr(r))} | ${r.opa ? '🎖 ' : ''}${esc(r.layar)}${r.glide ? ' ↪' : ''} | ${esc(r.kamera)} | ${esc(r.lokasi)} | ${bad ? '✖ ' + bad.pr.join('; ') : '✔'} |`; })].join('\n') + '\n';
fs.writeFileSync(path.join(dir, 'storyboard.review.md'), review);

const sp = s => { if (s === '0' || /^\d+(\.\d+)?s$/.test(s)) return String(parseFloat(s)); const [w, n] = s.split('#'); return n ? `A('${norm(w)}',${n})` : `A('${norm(w)}')`; };
const gen = [
  `// Dihasilkan dari storyboard.md oleh: npm run storyboard ${slug.slice(0, 3)}  (salin ke //@@STORY lalu lengkapi)`,
  '// id | Narasi → Layar | Kamera | Lokasi | Catatan',
  ...rows.map(r => `// ${r.id} | "${narr(r)}" → ${r.layar} | ${r.kamera} | ${r.lokasi} | ${r.catatan}`),
  `const S=[${rows.map((r, i) => `[${i === 0 ? 0 : sp(r.mulai)},'${r.id}']`).join(',')},[END+5,'end']];`,
  `const HOST_SHOTS=[${rows.filter(r => r.opa).map(r => `'${r.id}'`).join(',')}];`,
  `const GLIDE={${rows.filter(r => r.glide).map(r => `${r.id}:.8`).join(',')}};`,
  'const SUBJ={',
  ...story.map(r => { const [w, n] = (r.say || '').split('#'); return `  ${r.id}:{say:'${norm(w || '')}'${n ? `,n:${n}` : ''},at:subjBox(/* TODO: ${r.layar} */)},`; }),
  '};',
].join('\n') + '\n';
fs.writeFileSync(path.join(dir, 'storyboard.gen.js'), gen);
console.log(`  → ${path.relative(process.cwd(), path.join(dir, 'storyboard.review.md'))}\n  → ${path.relative(process.cwd(), path.join(dir, 'storyboard.gen.js'))}`);
process.exit(pass ? 0 : 1);
