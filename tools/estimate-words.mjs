// Estimate per-word narration timings from a script (for building an episode before the VO exists).
// Calibrated on the "Tigor" voice (ElevenLabs eleven_v4) from episodes 001–002.
//   node tools/estimate-words.mjs episodes/003-.../tts.txt > episodes/003-.../words.json
// When the real VO arrives, replace voice.mp3 + words.json: shots are anchored to words, so they re-time themselves.
import fs from 'node:fs';
const text = fs.readFileSync(process.argv[2], 'utf8');
const toks = text.replace(/\s+/g, ' ').trim().split(' ');
const words = []; let t = 0;
for (const w of toks) {
  const core = w.replace(/[.,:;!?…]+$/, '').replace(/\.\.\.$/, '');
  const letters = core.replace(/[^\p{L}\p{N}]/gu, '').length;
  const num = /^\d{4}$/.test(core);                     // years are read as several words
  const dur = num ? 1.2 : 0.06 + letters * 0.045;   // fitted on 001–002 (mean start error ≈ 0.6 s)
  words.push([w, +t.toFixed(3), +(t + dur).toFixed(3)]);
  t += dur + 0.07;
  if (/\.\.\.$/.test(w)) t += 0.6; else if (/[.?!:]$/.test(w)) t += 0.35; else if (/,$/.test(w)) t += 0.15;
}
process.stdout.write(JSON.stringify(words));
