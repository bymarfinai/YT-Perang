// Render every sound of engine/sfx.js in sequence (plus a few ambience beds) to a WAV for listening / QA.
// usage: node tools/sfx-demo.mjs out.wav [names,comma,separated]
import { chromium } from 'playwright';
import fs from 'fs';
const sfx = fs.readFileSync(new URL('../engine/sfx.js', import.meta.url), 'utf8');
const only = process.argv[3] ? process.argv[3].split(',') : null;
let b; for (const channel of ['chrome', 'msedge', undefined]) { try { b = await chromium.launch({ channel }); break; } catch {} }
const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
await p.setContent('<html><body><script>' + sfx + '</script></body></html>');
const r = await p.evaluate(async (only) => {
  const LIST = [['boom', []], ['boom', [1, .8]], ['flak', []], ['bigGun', []], ['gun', [6]], ['whistle', [1.4]], ['thud', []], ['crash', []], ['rumble', [3]], ['clang', [420]], ['timpani', []],
    ['creak', [.8]], ['scrape', [1]], ['crank', [6]], ['drill', [1.5]], ['screech', [.6]], ['click', []], ['tick', [4]], ['stamp', []], ['shutter', []], ['pop', []], ['beep', []], ['zap', []],
    ['splash', []], ['splashBig', []], ['bubbles', [8]], ['underwater', [3]], ['torpedo', [2]], ['waves', [4]], ['wind', [3]], ['steam', [1]], ['jet', [1.8]], ['engineProp', [2.5]], ['train', [3]],
    ['siren', [4]], ['morse', []], ['radio', [1.2]], ['static', [.8]], ['squawk', []], ['hum', [2]], ['ping', []], ['tape', [2]], ['eerie', [3]],
    ['wail', [2.2]], ['gull', []], ['dog', []], ['growl', []], ['heartbeat', [4]], ['crowd', [2.5]], ['cheer', [2]], ['dig', [3]], ['steps', [4, .42]], ['steps', [4, .42, 1, 1]], ['type', [8]], ['paper', [.6]], ['pen', [1]], ['horn', [1.6]]]
    .filter(([n]) => !only || only.includes(n));
  const DUR = { boom: 3.4, bigGun: 5.5, rumble: 3.6, siren: 4.6, waves: 4.5, wind: 3.4, train: 3.4, eerie: 3.6, crowd: 3, cheer: 2.6, underwater: 3.4, crash: 2.6, engineProp: 2.9 };
  let t = .3; const marks = []; LIST.forEach(([n, a]) => { marks.push([n, +t.toFixed(2)]); t += (DUR[n] || (a[0] && a[0] > 1 && a[0] < 6 ? a[0] + .8 : 1.6)) + .35; });
  const beds = only ? [] : ['sea', 'harbor', 'wind', 'storm', 'rain', 'city', 'room', 'crowd', 'tunnel', 'underwater', 'fire', 'engine', 'night', 'jungle', 'birds', 'gulls', 'clock', 'typing', 'digging', 'flakfar', 'radio', 'hum'];
  const bedStart = t; t += beds.length * 4 + .5; const END = t;
  const sr = 48000, oc = new OfflineAudioContext(2, Math.ceil(sr * END), sr), out = oc.createGain(); out.gain.value = .55; out.connect(oc.destination);
  const t0 = performance.now();
  const X = YTSfx(oc, { out, T0: 0, END, ambience: tt => { const i = Math.floor((tt - bedStart) / 4); return { beds: tt >= bedStart && beds[i] ? { [beds[i]]: 1 } : {} }; } });
  LIST.forEach(([n, a], i) => X.S[n](marks[i][1], ...a)); if (beds.length) X.beds(); beds.forEach((bn, i) => marks.push(['bed:' + bn, +(bedStart + i * 4).toFixed(2)]));
  const gen = performance.now() - t0; const buf = await oc.startRendering();
  const L = buf.getChannelData(0), R = buf.getChannelData(1); let pk = 0; for (let i = 0; i < L.length; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i]));
  const n = L.length, ab = new ArrayBuffer(44 + n * 4), v = new DataView(ab); const ws = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  ws(0, 'RIFF'); v.setUint32(4, 36 + n * 4, true); ws(8, 'WAVE'); ws(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 2, true); v.setUint32(24, sr, true); v.setUint32(28, sr * 4, true); v.setUint16(32, 4, true); v.setUint16(34, 16, true); ws(36, 'data'); v.setUint32(40, n * 4, true);
  for (let i = 0; i < n; i++) { v.setInt16(44 + i * 4, Math.max(-1, Math.min(1, L[i])) * 32767, true); v.setInt16(46 + i * 4, Math.max(-1, Math.min(1, R[i])) * 32767, true); }
  let s = ''; const u = new Uint8Array(ab); for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768));
  return { b64: btoa(s), marks, pk, gen: Math.round(gen), dur: END };
}, only);
fs.writeFileSync(process.argv[2] || 'sfx-demo.wav', Buffer.from(r.b64, 'base64'));
console.log(JSON.stringify({ peak: +r.pk.toFixed(3), genMs: r.gen, dur: +r.dur.toFixed(1) }), errs.slice(0, 5));
fs.writeFileSync((process.argv[2] || 'sfx-demo.wav').replace(/\.wav$/, '.txt'), r.marks.map(([n, t]) => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}  ${n}`).join('\n'));
await b.close();
