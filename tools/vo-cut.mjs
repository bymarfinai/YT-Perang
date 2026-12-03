#!/usr/bin/env node
/**
 * Cut one long VO take (several episodes joined by "[long pause]") into per-episode voice.mp3 + words.json.
 *   node tools/vo-cut.mjs output/vo/take1.mp3 output/vo/take1.words.json 003,004,005,006
 * words.json = ElevenLabs Scribe word timestamps ({words:[{text,type,start,end}]} or a bare list).
 * Cuts at the (n-1) longest silences, checks each part's word count against the episode's tts.txt,
 * writes episodes/NNN-…/voice.mp3 + words.json, clears meta.vo_pending and sets status "vo-baru".
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import ffmpegPath from 'ffmpeg-static';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), EP = path.join(ROOT, 'episodes');
const [mp3, wj, list] = process.argv.slice(2);
if (!mp3 || !wj || !list) { console.error('pakai: node tools/vo-cut.mjs take.mp3 take.words.json 003,004,…'); process.exit(1); }
const eps = list.split(',').map(n => fs.readdirSync(EP).find(d => d.startsWith(n + '-')));
const raw = JSON.parse(fs.readFileSync(wj, 'utf8')), words = (Array.isArray(raw) ? raw : raw.words).filter(w => (w.type || 'word') === 'word');
// Scribe often writes the "[long pause]" tags into the transcript: cut exactly there when they are all present,
// otherwise fall back to the (n-1) longest silences.
const isTag = w => /^\[|\]$/.test(w.text);
const marks = words.map((w, i) => /^\[long/i.test(w.text) ? i : -1).filter(i => i >= 0);
let cuts, gaps;
if (marks.length === eps.length - 1) { cuts = [0, ...marks, words.length]; gaps = marks.map(i => ({ i, g: (words[i + 2] || words[i]).start - words[i - 1].end })); }
else { gaps = words.slice(1).map((w, i) => ({ i: i + 1, g: w.start - words[i].end })).sort((a, b) => b.g - a.g).slice(0, eps.length - 1).sort((a, b) => a.i - b.i); cuts = [0, ...gaps.map(g => g.i), words.length]; }
let bad = 0;
eps.forEach((d, k) => {
  const seg = words.slice(cuts[k], cuts[k + 1]).filter(w => !isTag(w)), dir = path.join(EP, d), want = fs.readFileSync(path.join(dir, 'tts.txt'), 'utf8').trim().split(/\s+/).length;
  const s = Math.max(0, seg[0].start - .12), e = seg[seg.length - 1].end + .35, ok = Math.abs(seg.length - want) / want < .2; if (!ok) bad++;
  console.log(`${d}: ${seg.length} kata (naskah ${want}) ${(e - s).toFixed(1)} dtk · "${seg[0].text} … ${seg[seg.length - 1].text}"${k ? ` · jeda ${gaps[k - 1].g.toFixed(2)} dtk` : ''}${ok ? '' : '  ⚠ cek'}`);
  execFileSync(ffmpegPath, ['-y', '-loglevel', 'error', '-ss', s.toFixed(3), '-to', e.toFixed(3), '-i', mp3, '-c:a', 'libmp3lame', '-b:a', '128k', path.join(dir, 'voice.mp3')]);
  fs.writeFileSync(path.join(dir, 'words.json'), JSON.stringify({ words: seg.map(w => ({ text: w.text, type: 'word', start: +(w.start - s).toFixed(3), end: +(w.end - s).toFixed(3) })) }));
  const mf = path.join(dir, 'meta.json'), m = JSON.parse(fs.readFileSync(mf, 'utf8')); delete m.vo_pending; m.status = 'vo-baru';
  m.vo = { voice: 'Tigor (sxYRUJ3RFLJ2dEsIEqsa)', model: 'eleven_v4', take: path.basename(mp3), cut: [+s.toFixed(3), +e.toFixed(3)] };
  fs.writeFileSync(mf, JSON.stringify(m, null, 2) + '\n');
});
if (bad) { console.error(`${bad} potongan jumlah katanya jauh beda dari naskah — dengarkan dulu sebelum lanjut.`); process.exit(2); }
