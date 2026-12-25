// Render SFX + ambience satu episode (synth seri engine/sfx.js) ke WAV.
// Pakai (dari root YT-Perang): node motion/tools/sfx.mjs <EP> <keluar.wav>
// Resep efek: motion/episodes/<EP>/sfx.mjs → export default (kt) => ({END, B, EV, BEDS})
//   B = awal tiap adegan, EV = [[nama, t, ...arg]], BEDS = daftar suasana per adegan (indeks sama dengan B).
import { chromium } from 'playwright'; import fs from 'fs'; import path from 'path'; import { pathToFileURL } from 'url';
const EP = process.argv[2], OUT = process.argv[3], ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const sfx = fs.readFileSync(path.join(ROOT, 'engine/sfx.js'), 'utf8');
const kataF = [path.join(ROOT, 'output/mf', EP, 'kata.js'), path.join(ROOT, 'motion/episodes', EP, 'kata.js')].find(f => fs.existsSync(f));
const KATA = JSON.parse(fs.readFileSync(kataF, 'utf8').replace(/^[\s\S]*?window\.KATA\s*=\s*/, '').replace(/;\s*$/, ''));
const hilang = [];
const kt = (w, n = 0) => { const pas = w[0] === '=', ww = pas ? w.slice(1) : w, k = KATA.filter(k => { const b = k.w.toLowerCase().replace(/[^a-z0-9-]/g, ''); return pas ? b === ww : b.startsWith(ww); });
  if (!k.length) hilang.push(w); return (k[Math.min(n, k.length - 1)] || {t0: 0}).t0; };
const resep = (await import(pathToFileURL(path.join(ROOT, 'motion/episodes', EP, 'sfx.mjs')).href)).default(kt);
if (hilang.length) { console.error('kata tidak ditemukan:', hilang.join(', ')); process.exit(1); }
const {END, B, EV, BEDS} = resep;
const bedAt = t => { let s = 0; B.forEach((b, i) => { if (t >= b) s = i; }); return typeof BEDS === 'function' ? BEDS(t, s) : BEDS[s] || {}; };
const AMB = []; for (let t = 0; t < END; t += .1) AMB.push(bedAt(t));
const b = await chromium.launch(); const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.setContent('<html><body><script>' + sfx + '</script></body></html>');
const wav = await p.evaluate(async ({EV, END, AMB}) => {
  const sr = 48000, oc = new OfflineAudioContext(2, Math.ceil(sr * END), sr), out = oc.createGain(); out.gain.value = .55; out.connect(oc.destination);
  const X = YTSfx(oc, {out, T0: 0, END, ambience: tt => ({beds: AMB[Math.min(AMB.length - 1, Math.floor(tt * 10))]})});
  const tak = []; EV.forEach(([n, t, ...a]) => { if (X.S[n]) X.S[n](t, ...a); else tak.push(n); }); X.beds();
  const buf = await oc.startRendering(), L = buf.getChannelData(0), R = buf.getChannelData(1), n = L.length;
  let pk = 0; for (let i = 0; i < n; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i])); if (pk > .98) for (let i = 0; i < n; i++) { L[i] *= .98 / pk; R[i] *= .98 / pk; }   // campuran ramai: kecilkan utuh, jangan terpotong
  const ab = new ArrayBuffer(44 + n * 4), v = new DataView(ab), ws = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  ws(0, 'RIFF'); v.setUint32(4, 36 + n * 4, true); ws(8, 'WAVE'); ws(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 2, true); v.setUint32(24, sr, true); v.setUint32(28, sr * 4, true); v.setUint16(32, 4, true); v.setUint16(34, 16, true); ws(36, 'data'); v.setUint32(40, n * 4, true);
  for (let i = 0; i < n; i++) { v.setInt16(44 + i * 4, Math.max(-1, Math.min(1, L[i])) * 32767, true); v.setInt16(46 + i * 4, Math.max(-1, Math.min(1, R[i])) * 32767, true); }
  let s = ''; const u = new Uint8Array(ab); for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return {b64: btoa(s), tak, pk}; }, {EV, END, AMB});
fs.writeFileSync(OUT, Buffer.from(wav.b64, 'base64')); console.log('ok', EP, END.toFixed(2) + ' dtk', EV.length + ' efek', wav.pk > .98 ? `dikecilkan ${(20 * Math.log10(wav.pk / .98)).toFixed(1)} dB` : '', wav.tak.length ? 'efek tak dikenal: ' + wav.tak.join(',') : '', errs.length ? 'error: ' + errs : ''); await b.close();
