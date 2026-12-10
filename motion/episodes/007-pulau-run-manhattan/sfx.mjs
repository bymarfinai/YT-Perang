// Render SFX + ambience 007 (synth seri engine/sfx.js) ke WAV. Waktu dari kata.js proyek motion-format.
// Pakai (dari root YT-Perang): KATA=output/mf/007-pulau-run-manhattan/kata.js node motion/episodes/007-pulau-run-manhattan/sfx.mjs sfx.wav
import { chromium } from 'playwright'; import fs from 'fs';
const sfx = fs.readFileSync((process.env.YTP || '.') + '/engine/sfx.js', 'utf8');
const KATA = JSON.parse(fs.readFileSync('' + (process.env.KATA || 'kata.js') + '', 'utf8').replace(/^[\s\S]*?window\.KATA=/, '').replace(/;\s*$/, ''));
const kt = (w, n = 0) => { const pas = w[0] === '=', ww = pas ? w.slice(1) : w, k = KATA.filter(k => { const b = k.w.toLowerCase().replace(/[^a-z0-9-]/g, ''); return pas ? b === ww : b.startsWith(ww); }); return (k[Math.min(n, k.length - 1)] || {t0: 0}).t0; };
const B = [0, kt('abad') - .2, kt('=belanda', 1) - .15, kt('perebutannya') - .2, kt('=di', 2) - .3, kt('lalu') - .25, kt('untungnya') - .2, kt('bayangkan') - .2, kt('hari') - .2, kt('run', 3) - .2, kt('karena') - .25];
const END = kt('zamannya') + 3.9;
const EV = [   // [nama, t, ...arg] — jarang, di jeda VO
  ['creak', .5, 1.2], ['gull', 1.2, .5], ['creak', 3.0, .9], ['splash', 3.8, .35],
  ['clang', B[1] + .05, 1400, .18], ['creak', kt('berharga') - .1, .7], ['tick', kt('emas') + .35, 3, .5], ['paper', kt('=dan') + .1, .5, .5],
  ['wind', B[2] - .1, 3, .5], ['gull', kt('inggris') - .3, .6], ['pen', kt('panjangnya') - .1, 1.3, .35],
  ['rumble', B[3] - .05, 3.5, .55], ['eerie', kt('sejarah') - .4, 3.2, .4],
  ['horn', B[4] + .3, 1.6, .25], ['creak', kt('merebut') + .2, 1.2], ['gull', kt('amsterdam') + .2, .5],
  ['paper', B[5] + .05, .6, .7], ['pen', kt('perjanjian') - .2, 1.1, .6], ['stamp', kt('dapat') + .55, .8], ['stamp', kt('dapat', 1) + .55, .8],
  ['creak', B[6] + .2, .6], ['scrape', kt('bibit') - .1, 1.6], ['tick', kt('runtuh') - .2, 6, .9], ['clang', kt('runtuh') + .15, 900, .35], ['creak', kt('runtuh') + .1, .9],
  ['click', B[7] + .1, .6], ['thud', kt('karung') + .25, .5],
  ['wind', B[8], 3, .25], ['gull', B[9] + .4, .4],
  ['clang', B[10] + .1, 1300, .2], ['creak', B[10] + .4, 1.4], ['timpani', kt('zamannya') + .85]];
const BEDS = t => { const s = B.findIndex((b, i) => t >= b && (i === B.length - 1 || t < B[i + 1]));
  return [{sea: 1, wind: .35, gulls: .25}, {room: .7}, {sea: .8, wind: .6, gulls: .15}, {fire: 1, wind: .45}, {harbor: .7, gulls: .35, wind: .3}, {room: .7}, {room: .7, clock: .25}, {room: .7}, {city: .55, sea: .35}, {sea: .7, birds: .35, wind: .25}, {room: .6}][s] || {}; };
const b = await chromium.launch(); const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.setContent('<html><body><script>' + sfx + '</script></body></html>');
const AMB = []; for (let t = 0; t < END; t += .1) AMB.push(BEDS(t));
const wav = await p.evaluate(async ({EV, END, AMB}) => {
  const sr = 48000, oc = new OfflineAudioContext(2, Math.ceil(sr * END), sr), out = oc.createGain(); out.gain.value = .55; out.connect(oc.destination);
  const X = YTSfx(oc, {out, T0: 0, END, ambience: tt => ({beds: AMB[Math.min(AMB.length - 1, Math.floor(tt * 10))]})});
  EV.forEach(([n, t, ...a]) => { if (X.S[n]) X.S[n](t, ...a); }); X.beds();
  const buf = await oc.startRendering(), L = buf.getChannelData(0), R = buf.getChannelData(1), n = L.length;
  const ab = new ArrayBuffer(44 + n * 4), v = new DataView(ab), ws = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  ws(0, 'RIFF'); v.setUint32(4, 36 + n * 4, true); ws(8, 'WAVE'); ws(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 2, true); v.setUint32(24, sr, true); v.setUint32(28, sr * 4, true); v.setUint16(32, 4, true); v.setUint16(34, 16, true); ws(36, 'data'); v.setUint32(40, n * 4, true);
  for (let i = 0; i < n; i++) { v.setInt16(44 + i * 4, Math.max(-1, Math.min(1, L[i])) * 32767, true); v.setInt16(46 + i * 4, Math.max(-1, Math.min(1, R[i])) * 32767, true); }
  let s = ''; const u = new Uint8Array(ab); for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); }, {EV, END, AMB});
fs.writeFileSync(process.argv[2], Buffer.from(wav, 'base64')); console.log('ok', END.toFixed(2), 'errs', errs); await b.close();
