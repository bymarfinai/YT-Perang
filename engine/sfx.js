/* =====================================================================
   YT-Perang SFX synth — every sound effect and ambience bed is generated
   sample-by-sample in code (no audio files): layered transients, modal
   metal/wood/membrane resonances, physical bubble model, stick-slip
   friction, babble crowds, FM birds, custom stereo reverbs.
   Usage inside buildMix:  const X = YTSfx(ctx, {out, T0, END, ambience});
                           Object.assign(S, X.S);  X.beds();
   Same names/signatures as the old node-graph kit, so every story.js keeps
   working. Each call is seeded by its time -> natural variation, deterministic.
   ===================================================================== */
function YTSfx(ctx, O) {
  const SR = ctx.sampleRate, TAU = Math.PI * 2, E = Math.exp, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max;
  const out = O.out, T0 = O.T0 || 0, END = O.END || 70;
  const N = d => max(1, Math.ceil(d * SR)), F = n => new Float32Array(n);
  const rnd = seed => { let s = (Math.floor(abs(seed) * 7919.37 + 1013) % 2147483645) + 1; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
  const clamp = (x, a, b) => x < a ? a : x > b ? b : x;

  /* ---------------- generators ---------------- */
  const white = (n, r) => { const x = F(n); for (let i = 0; i < n; i++) x[i] = r() * 2 - 1; return x; };
  const pink = (n, r) => { const x = F(n); let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < n; i++) { const w = r() * 2 - 1; b0 = .99886 * b0 + w * .0555179; b1 = .99332 * b1 + w * .0750759; b2 = .969 * b2 + w * .153852; b3 = .8665 * b3 + w * .3104856; b4 = .55 * b4 + w * .5329522; b5 = -.7616 * b5 - w * .016898; x[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * .5362) * .11; b6 = w * .115926; } return x; };
  const brown = (n, r) => { const x = F(n); let l = 0; for (let i = 0; i < n; i++) { l = (l + .02 * (r() * 2 - 1)) / 1.02; x[i] = l * 3.5; } return x; };
  const blep = (t, dt) => { if (t < dt) { t /= dt; return t + t - t * t - 1; } if (t > 1 - dt) { t = (t - 1) / dt; return t * t + t + t + 1; } return 0; };
  // oscillator with frequency as number or f(tSec); types sine|saw|square|tri|pulse(width)
  const osc = (n, f, type = 'sine', ph = 0, pw = .5) => { const x = F(n), fn = typeof f === 'function'; let p = ph, fr = fn ? 0 : f;
    for (let i = 0; i < n; i++) { if (fn) fr = f(i / SR); const dt = fr / SR; let v;
      if (type === 'sine') v = sin(TAU * p);
      else if (type === 'saw') v = 2 * p - 1 - blep(p, dt);
      else if (type === 'square' || type === 'pulse') { const w = type === 'pulse' ? pw : .5; v = (p < w ? 1 : -1) + blep(p, dt) - blep((p + 1 - w) % 1, dt); }
      else v = 1 - 4 * abs(p - .5);
      x[i] = v; p += dt; p -= Math.floor(p); } return x; };
  // decaying sinusoid added in place (complex rotation -> cheap)
  const mode = (x, f, a, d, ph = 0, at = 0, att = 0) => { if (f <= 0 || f > SR * .47) return x; const w = TAU * f / SR, c = cos(w), s = sin(w), k = E(-1 / (d * SR)); let re = cos(ph) * a, im = sin(ph) * a;
    const i0 = Math.floor(at * SR), na = att * SR; for (let i = i0; i < x.length; i++) { const j = i - i0; x[i] += (na > 0 && j < na ? j / na : 1) * im; const r2 = re * c - im * s; im = (re * s + im * c) * k; re = r2 * k; if (abs(re) + abs(im) < 1e-6) break; } return x; };

  /* ---------------- processors ---------------- */
  // RBJ biquad; f = Hz or f(tSec); type lp|hp|bp|peak|notch
  const bq = (x, type, f, Q = .707, gain = 0) => { const y = F(x.length); let x1 = 0, x2 = 0, y1 = 0, y2 = 0, b0 = 1, b1 = 0, b2 = 0, a1 = 0, a2 = 0;
    const upd = fr => { fr = clamp(fr, 12, SR * .45); const w = TAU * fr / SR, c = cos(w), s = sin(w), al = s / (2 * Q), A = Math.pow(10, gain / 40); let a0;
      if (type === 'lp') { b0 = (1 - c) / 2; b1 = 1 - c; b2 = b0; a0 = 1 + al; a1 = -2 * c; a2 = 1 - al; }
      else if (type === 'hp') { b0 = (1 + c) / 2; b1 = -(1 + c); b2 = b0; a0 = 1 + al; a1 = -2 * c; a2 = 1 - al; }
      else if (type === 'bp') { b0 = al; b1 = 0; b2 = -al; a0 = 1 + al; a1 = -2 * c; a2 = 1 - al; }
      else if (type === 'notch') { b0 = 1; b1 = -2 * c; b2 = 1; a0 = 1 + al; a1 = -2 * c; a2 = 1 - al; }
      else { b0 = 1 + al * A; b1 = -2 * c; b2 = 1 - al * A; a0 = 1 + al / A; a1 = -2 * c; a2 = 1 - al / A; }
      b0 /= a0; b1 /= a0; b2 /= a0; a1 /= a0; a2 /= a0; };
    const fn = typeof f === 'function'; if (!fn) upd(f);
    for (let i = 0; i < x.length; i++) { if (fn && (i & 31) === 0) upd(f(i / SR)); const v = b0 * x[i] + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = x[i]; y2 = y1; y1 = v; y[i] = v; } return y; };
  const lp = (x, f, Q) => bq(x, 'lp', f, Q), hp = (x, f, Q) => bq(x, 'hp', f, Q), bp = (x, f, Q = 1) => bq(x, 'bp', f, Q);
  const env = (x, fn) => { for (let i = 0; i < x.length; i++) x[i] *= fn(i / SR); return x; };
  const ad = (a, d) => t => t < a ? t / a : E(-(t - a) / d);
  const ahr = (a, h, r) => t => t < a ? t / a : t < a + h ? 1 : E(-(t - a - h) / r);
  const fadeIO = (dur, a, r) => t => min(1, t / a, max(0, (dur - t) / r));
  const sat = (x, k = 1.5) => { const n = Math.tanh(k); for (let i = 0; i < x.length; i++) x[i] = Math.tanh(x[i] * k) / n; return x; };
  const gain = (x, g) => { for (let i = 0; i < x.length; i++) x[i] *= g; return x; };
  const mix = (dst, src, g = 1, at = 0) => { const o = Math.floor(at * SR); for (let i = 0; i < src.length && i + o < dst.length; i++) if (i + o >= 0) dst[i + o] += src[i] * g; return dst; };
  const peak = x => { let p = 0; for (let i = 0; i < x.length; i++) p = max(p, abs(x[i])); return p; };
  const norm = (x, to = .9) => { const p = peak(x); return p > 1e-9 ? gain(x, to / p) : x; };
  const allp = (x, d, g) => { const y = F(x.length), b = F(d); let k = 0; for (let i = 0; i < x.length; i++) { const z = b[k], v = -g * x[i] + z; b[k] = x[i] + g * v; y[i] = v; k = (k + 1) % d; } return y; };
  // random-walk smoothed modulator in [0,1]
  const walk = (n, r, rate = 2, sm = .9995) => { const x = F(n); let v = .5, tg = .5, c = 0; for (let i = 0; i < n; i++) { if (--c <= 0) { tg = r(); c = SR / rate * (.5 + r()); } v = v * sm + tg * (1 - sm); x[i] = v; } return x; };
  // mono -> decorrelated stereo
  const st = (m, w = .3, pan = 0) => { const d = allp(allp(allp(m, 113, .6), 337, .6), 541, .55), L = F(m.length), R = F(m.length), gl = cos((pan + 1) * Math.PI / 4) * 1.41, gr = sin((pan + 1) * Math.PI / 4) * 1.41;
    for (let i = 0; i < m.length; i++) { L[i] = (m[i] + w * d[i]) * gl; R[i] = (m[i] - w * d[i]) * gr; } return [L, R]; };
  const stMix = (dst, src, g = 1, at = 0) => { mix(dst[0], src[0], g, at); mix(dst[1], src[1], g, at); return dst; };
  const fin = (s, to = .9, k = 1.2) => { const p = max(peak(s[0]), peak(s[1])); if (p > 1e-9) { gain(s[0], 1 / p); gain(s[1], 1 / p); } sat(s[0], k); sat(s[1], k); gain(s[0], to); gain(s[1], to); return s; };
  // sprinkle grains: times in [t0,t1] weighted by dens(t) (0..1)
  const sprinkle = (x, r, t0, t1, count, grain, dens) => { for (let i = 0; i < count; i++) { let t = t0 + r() * (t1 - t0); if (dens && r() > dens(t)) continue; const g = grain(r, t); mix(x, g.buf, g.g ?? 1, t); } return x; };

  /* ---------------- grain makers ---------------- */
  const clickG = (r, fc, dur = .004, Q = 2) => { const x = bp(white(N(dur + .01), r), fc, Q); env(x, t => E(-t / (dur * .35))); return x; };
  const bubbleG = (f0, a = 1) => { const d = .043 * f0 + .0014 * Math.pow(f0, 1.5), n = N(min(5 / d, .25)), x = F(n); let p = 0;
    for (let i = 0; i < n; i++) { const t = i / SR, f = f0 * (1 + .1 * d * t); p += f / SR; x[i] = a * sin(TAU * p) * E(-d * t) * min(1, t / .0008); } return x; };
  const metalTick = (r, f) => { const x = F(N(.12)); mode(x, f, 1, .03, r() * 6); mode(x, f * 2.71, .5, .02, r() * 6); mode(x, f * 5.2, .25, .012); mix(x, clickG(r, 6000, .002), .6); return x; };

  /* ---------------- reverbs (custom IRs) ---------------- */
  const mkIR = (dur, fHi, fLo, er, seed) => { const n = N(dur), b = ctx.createBuffer(2, n, SR);
    for (let c = 0; c < 2; c++) { const r = rnd(seed + c * 31), d = b.getChannelData(c); let l = 0;
      for (let i = 0; i < n; i++) { const t = i / SR, fc = fLo + (fHi - fLo) * E(-t / (dur * .25)), a = E(-TAU * fc / SR); l = l * a + (r() * 2 - 1) * (1 - a); d[i] = l * E(-6.9 * t / dur) * min(1, t / .006); }
      er.forEach(([ms, g], k) => { const i = Math.floor((ms + (c ? 1.7 * k : 0)) * SR / 1000); if (i < n) d[i] += g * (k % 2 ? -1 : 1); });
      let e = 0; for (let i = 0; i < n; i++) e += d[i] * d[i]; e = Math.sqrt(e) || 1; for (let i = 0; i < n; i++) d[i] /= e; } return b; };
  const roomIn = ctx.createGain(), hallIn = ctx.createGain(), waterIn = ctx.createGain();
  { const cv = ctx.createConvolver(); cv.buffer = mkIR(.75, 7000, 1800, [[7, .5], [11, .4], [17, .35], [23, .3], [31, .22], [43, .16]], 5); const g = ctx.createGain(); g.gain.value = 1.4; roomIn.connect(cv); cv.connect(g); g.connect(out); }
  { const cv = ctx.createConvolver(); cv.buffer = mkIR(3.2, 6000, 700, [[19, .35], [41, .28], [77, .2], [130, .14]], 9); const g = ctx.createGain(); g.gain.value = 1.2; hallIn.connect(cv); cv.connect(g); g.connect(out);
    // outdoor slap-back echo from distant terrain
    const dl = ctx.createDelay(1); dl.delayTime.value = .23; const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1600; const eg = ctx.createGain(); eg.gain.value = .22; hallIn.connect(dl); dl.connect(f); f.connect(eg); eg.connect(out); }
  { const cv = ctx.createConvolver(); cv.buffer = mkIR(1.6, 1200, 300, [[15, .4], [33, .3]], 13); const g = ctx.createGain(); g.gain.value = 1.3; waterIn.connect(cv); cv.connect(g); g.connect(out); }

  /* ---------------- player ---------------- */
  const play = (s, t, o = {}) => { const v = (o.v ?? 1) * .8; if (!s || !(v > 0)) return; const b = ctx.createBuffer(2, s[0].length, SR); b.copyToChannel(s[0], 0); b.copyToChannel(s[1], 1);
    const src = ctx.createBufferSource(); src.buffer = b; let node = src; if (o.pan && ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = clamp(o.pan, -1, 1); src.connect(p); node = p; }
    const g = ctx.createGain(); g.gain.value = v; node.connect(g); g.connect(out);
    if (o.wet) { const w = ctx.createGain(); w.gain.value = v * o.wet; node.connect(w); w.connect(o.rev === 'room' ? roomIn : o.rev === 'water' ? waterIn : hallIn); }
    src.start(max(t, 0)); };

  /* =====================================================================
     SOUND DESIGN — each returns a stereo pair [L,R]
     ===================================================================== */
  const G = {};
  // --- impacts & weapons ---
  G.boom = (sd, far = 0) => { const r = rnd(sd), d = 3.2 + far, n = N(d), m = F(n);
    const crack = hp(white(N(.03), r), 1200 - far * 900); env(crack, t => E(-t / .004)); mix(m, crack, 1.3 - far * .9);
    const sub = osc(n, t => 26 + 70 * E(-t / .09), 'sine'); env(sub, t => min(1, t / .004) * E(-t / (.55 + far * .3))); mix(m, sub, 1.4);
    const body = lp(brown(n, r), t => 180 + (2600 - far * 1800) * E(-t / (.12 + far * .1)), .8); env(body, t => min(1, t / .006) * E(-t / (.7 + far * .5))); mix(m, sat(body, 2.5), 1.1);
    const roll = lp(brown(n, r), 140, .7); env(roll, t => E(-((t - .6 - far * .3) ** 2) / .5) * .9); mix(m, roll, .7);
    if (far < .8) sprinkle(m, r, .15, 1.8, 70, (r, t) => ({ buf: clickG(r, 1500 + r() * 4000, .003 + r() * .01, 3), g: .35 * E(-t / .6) * r() }));
    return fin(st(m, .45), .95, 1.6); };
  G.flak = (sd) => { const r = rnd(sd), n = N(2.4), m = F(n);
    const c = hp(white(N(.02), r), 2200); env(c, t => E(-t / .0025)); mix(m, c, 1.2);
    const pop = osc(n, t => 45 + 120 * E(-t / .03), 'sine'); env(pop, ad(.002, .14)); mix(m, pop, 1);
    const body = lp(pink(n, r), t => 300 + 3000 * E(-t / .05)); env(body, t => min(1, t / .003) * E(-t / .35)); mix(m, body, .9);
    const tail = lp(brown(n, r), 260); env(tail, t => E(-((t - .5) ** 2) / .4)); mix(m, tail, .5);
    sprinkle(m, r, .05, .6, 18, (r) => ({ buf: clickG(r, 3000 + r() * 3000, .002, 4), g: .2 * r() }));
    return fin(st(m, .5), .9, 1.8); };
  G.bigGun = (sd) => { const r = rnd(sd), n = N(5.5), m = F(n);
    [0, .012].forEach((o, k) => { const c = hp(white(N(.04), r), 700); env(c, t => E(-t / .006)); mix(m, c, 1.4 - k * .5, o); });
    const sub = osc(n, t => 18 + 46 * E(-t / .15), 'sine'); env(sub, t => min(1, t / .006) * E(-t / 1.1)); mix(m, sub, 1.8);
    const body = lp(brown(n, r), t => 120 + 2200 * E(-t / .18), .9); env(body, t => min(1, t / .008) * E(-t / 1.2)); mix(m, sat(body, 3), 1.3);
    [[.62, .5], [1.35, .35], [2.2, .22], [3.1, .14]].forEach(([at, g]) => { const e = lp(brown(N(1.6), r), 330, .7); env(e, ad(.05, .45)); mix(m, e, g, at); });
    sprinkle(m, r, .3, 3, 90, (r, t) => ({ buf: clickG(r, 900 + r() * 2500, .004 + r() * .012, 2), g: .3 * E(-t / 1.2) * r() }));
    return fin(st(m, .55), 1, 1.8); };
  G.gun = (sd, n0 = 6) => { const r = rnd(sd), per = .085, d = n0 * per + .9, n = N(d), m = F(n);
    for (let i = 0; i < n0; i++) { const at = i * per + (r() - .5) * .006, k = .8 + r() * .3;
      const c = hp(white(N(.012), r), 2800); env(c, t => E(-t / .0015)); mix(m, c, 1.2 * k, at);
      const b = bp(white(N(.12), r), 700 + r() * 500, .9); env(b, t => min(1, t / .001) * E(-t / .028)); mix(m, sat(b, 2), .9 * k, at);
      const th = osc(N(.1), t => 48 + 90 * E(-t / .012), 'sine'); env(th, ad(.001, .035)); mix(m, th, .6 * k, at);
      mix(m, metalTick(r, 2600 + r() * 800), .12, at + .03);
      const e = lp(white(N(.25), r), 1300); env(e, ad(.004, .06)); mix(m, e, .18 * k, at + .15 + r() * .04); }
    return fin(st(m, .35), .9, 1.5); };
  G.thud = (sd) => { const r = rnd(sd), n = N(1.1), m = F(n);
    const s = osc(n, t => 38 + 70 * E(-t / .05), 'sine'); env(s, t => min(1, t / .003) * E(-t / .2)); mix(m, s, 1.1);
    const b = lp(brown(n, r), t => 220 + 1800 * E(-t / .02), .7); env(b, ad(.002, .14)); mix(m, sat(b, 2), 1);
    const c = lp(white(N(.012), r), 3500); env(c, t => E(-t / .002)); mix(m, c, .5);
    sprinkle(m, r, .04, .5, 22, (r, t) => ({ buf: clickG(r, 1800 + r() * 3000, .002, 3), g: .12 * r() * E(-t / .2) }));
    return fin(st(m, .2), .9, 1.3); };
  G.crash = (sd) => { const r = rnd(sd), n = N(2.6), m = F(n); mix(m, G.thud(sd)[0], .9);
    for (let i = 0; i < 9; i++) { const x = F(N(1.6)), f = 220 + r() * 1400; [1, 2.76, 5.4, 8.9].forEach((q, k) => mode(x, f * q, 1 / (k + 1), .9 / (k + 1) * (.5 + r()), r() * 6)); mix(x, clickG(r, 4000, .003), .7); mix(m, x, .25 * (.5 + r()), r() * .25); }
    sprinkle(m, r, .05, 1.6, 60, (r, t) => ({ buf: bubbleG(3000 + r() * 5000, 1), g: .12 * r() * E(-t / .7) }));
    const sh = hp(pink(N(1), r), 2500); env(sh, ad(.003, .25)); mix(m, sh, .4);
    return fin(st(m, .6), .9, 1.4); };
  G.rumble = (sd, dur = 3) => { const r = rnd(sd), n = N(dur + 1), m = lp(brown(n, r), 110, .8), w = walk(n, r, 3, .9993);
    for (let i = 0; i < n; i++) m[i] *= (.35 + w[i] ** 2 * 1.6) * fadeIO(dur + .8, .6, 1)(i / SR);
    const sub = osc(n, t => 30 + 3 * sin(t * 1.3), 'sine'); env(sub, fadeIO(dur + .8, .6, 1)); mix(m, sub, .25);
    return fin(st(m, .5), .9, 1.2); };
  G.whistle = (sd, dur = 1.4) => { const r = rnd(sd), n = N(dur + .1), m = F(n);
    const f = t => 420 + 1500 * Math.pow(1 - clamp(t / dur, 0, 1), 1.6), o = osc(n, t => f(t) * (1 + .004 * sin(t * 37)), 'sine'); env(o, t => min(1, t / .15) * (.4 + .6 * t / dur) * (t < dur ? 1 : E(-(t - dur) / .01))); mix(m, o, .9);
    const air = bp(pink(n, r), f, 6); env(air, t => min(1, t / .2) * (t < dur ? 1 : 0)); mix(m, air, .6);
    return fin(st(m, .25), .7, 1.1); };
  G.splash = (sd, big = 0) => { const r = rnd(sd), d = 1.6 + big, n = N(d), m = F(n);
    const b = lp(pink(n, r), t => 900 + 2600 * E(-t / (.08 + big * .1)), .6); env(b, t => min(1, t / .006) * E(-t / (.25 + big * .3))); mix(m, b, 1);
    const th = osc(N(.4), t => 50 + 90 * E(-t / .04), 'sine'); env(th, ad(.002, .08 + big * .1)); mix(m, th, .6 + big * .5);
    sprinkle(m, r, .01, .7 + big * .6, 90 + big * 120, (r, t) => ({ buf: bubbleG(500 + r() * 2600, 1), g: .35 * r() * E(-t / (.35 + big * .3)) }));
    sprinkle(m, r, .3, d - .2, 30 + big * 70, (r, t) => ({ buf: bubbleG(2200 + r() * 3000, 1), g: .15 * r() }), t => E(-(t - .3) / (.4 + big * .5)));
    return fin(st(m, .6), .9, 1.3); };
  G.splashBig = sd => { const s = G.splash(sd, 1); stMix(s, G.boom(sd + 3, .9), .4); return fin(s, .95, 1.3); };
  G.timpani = (sd, f0 = 82) => { const r = rnd(sd), n = N(2.4), m = F(n);
    [1, 1.504, 1.742, 2, 2.245, 2.494, 2.8].forEach((q, k) => mode(m, f0 * q, [1, .7, .45, .4, .3, .22, .15][k], [1.6, 1, .7, .6, .45, .4, .3][k], r() * 6));
    for (let i = 0; i < n; i++) m[i] *= 1; const mal = lp(white(N(.03), r), 900); env(mal, t => E(-t / .006)); mix(m, mal, .6);
    return fin(st(m, .3), .9, 1.2); };

  // --- metal, wood, mechanics ---
  G.clang = (sd, f0 = 420) => { const r = rnd(sd), n = N(2.6), L = F(n), R = F(n);
    [[1, 1, 2], [2.756, .7, 1.4], [5.404, .5, .95], [8.933, .32, .6], [13.34, .18, .4], [1.47, .14, .5], [3.91, .12, .35]].forEach(([q, a, d]) => { const f = f0 * q * (1 + (r() - .5) * .004); mode(L, f, a, d, r() * 6); mode(R, f * (1 + (r() - .5) * .005), a, d, r() * 6); });
    const ex = hp(white(N(.008), r), 2500); env(ex, t => E(-t / .0015)); mix(L, ex, .8); mix(R, ex, .8);
    return fin([L, R], .85, 1.3); };
  G.creak = (sd, dur = .8) => { const r = rnd(sd), n = N(dur + .1), m = F(n), w = walk(n, r, 8, .996); let p = 0;
    for (let i = 0; i < n; i++) { const t = i / SR, rate = 35 + 120 * w[i] + 40 * t / dur; p += rate / SR; if (p >= 1) { p -= 1; m[i] += .8 + r() * .4; } }
    let y = F(n); [[320, 9, 1], [780, 10, .7], [1500, 12, .45], [2600, 14, .25]].forEach(([f, q, g]) => mix(y, bq(m, 'bp', f * (.95 + r() * .1), q), g));
    env(y, fadeIO(dur, .08, .15)); return fin(st(y, .25), .7, 1.4); };
  G.scrape = (sd, dur = 1) => { const r = rnd(sd), n = N(dur + .1), w = walk(n, r, 12, .995), s = F(n); let p = 0;
    for (let i = 0; i < n; i++) { p += (150 + 450 * w[i]) / SR; if (p >= 1) { p -= 1; s[i] = 1; } }
    let y = mix(bq(s, 'bp', 1200, 4), bp(pink(n, r), t => 700 + 900 * t / dur, 3), .8); mix(y, bq(s, 'bp', 3100, 6), .5);
    for (let i = 0; i < n; i++) y[i] *= (.4 + w[i]) * fadeIO(dur, .05, .1)(i / SR); return fin(st(y, .3), .7, 1.5); };
  G.crank = (sd, n0 = 6) => { const r = rnd(sd), d = n0 * .16 + .3, m = F(N(d));
    for (let i = 0; i < n0; i++) { const at = i * .16 + (r() - .5) * .01; mix(m, metalTick(r, 2300 + r() * 600), .9, at); mix(m, clickG(r, 900, .006, 2), .5, at + .004); if (i % 3 === 1) mix(m, G.creak(sd + i, .14)[0], .5, at + .03); }
    return fin(st(m, .3), .75, 1.3); };
  G.drill = (sd, dur = 1.5) => { const r = rnd(sd), n = N(dur + .1), y = F(n), base = bp(pink(n, r), 1800, 2);
    for (let i = 0; i < n; i++) { const t = i / SR, rot = .5 + .5 * sin(TAU * 4.2 * t); y[i] = base[i] * (.35 + .65 * rot ** 3); }
    sprinkle(y, r, 0, dur, Math.floor(dur * 160), (r) => ({ buf: clickG(r, 1200 + r() * 3500, .003 + r() * .006, 2), g: .5 * r() }));
    const sq = osc(n, t => 980 + 60 * sin(TAU * 4.2 * t), 'saw'); mix(y, bp(sq, 1100, 8), .06);
    env(y, fadeIO(dur, .1, .12)); return fin(st(y, .3), .7, 1.4); };
  G.screech = (sd, dur = .5) => { const r = rnd(sd), n = N(dur + .1), s = F(n), w = walk(n, r, 20, .99); let p = 0;
    for (let i = 0; i < n; i++) { p += (2300 + 700 * w[i] + 400 * sin(i / SR * 9)) / SR; if (p >= 1) { p -= 1; s[i] = 1; } }
    const y = mix(bq(s, 'bp', 3000, 9), bq(s, 'bp', 5200, 12), .6); env(y, fadeIO(dur, .02, .08)); return fin(st(y, .3), .55, 1.6); };
  G.click = (sd) => { const r = rnd(sd), m = F(N(.08)); mix(m, clickG(r, 3200, .0025, 3), 1); mix(m, clickG(r, 5200, .002, 4), .7, .0021); mix(m, clickG(r, 1200, .006, 2), .3); return fin(st(m, .15), .6, 1.1); };
  G.tick = (sd, n0 = 4) => { const r = rnd(sd), m = F(N(n0 * .5 + .2));
    for (let i = 0; i < n0; i++) { const x = F(N(.1)), f = i % 2 ? 1900 : 2400; mode(x, f, 1, .018); mode(x, f * 2.3, .4, .01); mode(x, 620, .4, .03); mix(x, clickG(r, 5000, .0015), .5); mix(m, x, i % 2 ? .7 : 1, i * .5); }
    return fin(st(m, .2), .55, 1.1); };
  G.stamp = (sd) => { const r = rnd(sd), m = F(N(.5)); const th = osc(N(.2), t => 70 + 90 * E(-t / .015), 'sine'); env(th, ad(.001, .05)); mix(m, th, 1);
    const b = lp(white(N(.12), r), 1100); env(b, ad(.001, .025)); mix(m, b, .9); const sl = hp(white(N(.05), r), 2500); env(sl, ad(.001, .012)); mix(m, sl, .5, .003);
    mix(m, clickG(r, 700, .02, 3), .3, .05); return fin(st(m, .2), .85, 1.3); };
  G.shutter = (sd) => { const r = rnd(sd), m = F(N(.5)); mix(m, metalTick(r, 3400), .9); const wh = bp(white(N(.06), r), t => 2000 + 30000 * t, 3); env(wh, fadeIO(.05, .005, .02)); mix(m, wh, .4, .01);
    mix(m, metalTick(r, 2900), .8, .065); for (let i = 0; i < 5; i++) mix(m, clickG(r, 4200, .0015, 4), .3, .2 + i * .035); return fin(st(m, .2), .6, 1.2); };
  G.pop = (sd) => { const r = rnd(sd), n = N(.25), m = F(n); const o = osc(n, t => 380 + 900 * (1 - E(-t / .025)), 'sine'); env(o, ad(.002, .05)); mix(m, o, 1);
    mix(m, bubbleG(1400 + r() * 300), .4, .005); mix(m, clickG(r, 2500, .002), .35); return fin(st(m, .15), .6, 1.1); };
  G.beep = (sd, f = 1200) => { const n = N(.18), m = osc(n, f, 'square'); const y = lp(m, f * 3); env(y, fadeIO(.13, .004, .01)); mix(y, osc(n, f, 'sine'), .6); env(y, t => t < .13 ? 1 : 0); return fin(st(y, .05), .4, 1); };
  G.zap = (sd) => { const r = rnd(sd), n = N(.35), m = osc(n, t => 2400 * E(-t / .08) + 120, 'square'); env(m, ad(.002, .09)); const y = lp(m, 6000);
    sprinkle(y, r, 0, .25, 40, r => ({ buf: clickG(r, 3000 + r() * 4000, .001), g: .5 * r() })); return fin(st(y, .3), .55, 1.6); };

  // --- water & air ---
  G.bubbles = (sd, n0 = 8) => { const r = rnd(sd), m = F(N(n0 * .11 + .5)); for (let i = 0; i < n0 * 2; i++) mix(m, bubbleG(250 + r() * 900 * (1 + r()), 1), .5 + r() * .5, i * .055 + r() * .05); return fin(st(m, .5), .7, 1.2); };
  G.underwater = (sd, dur = 3) => { const r = rnd(sd), n = N(dur + .5), m = lp(brown(n, r), 260, .8), w = walk(n, r, 1.5, .9995);
    for (let i = 0; i < n; i++) m[i] *= (.5 + w[i]) * fadeIO(dur + .4, .5, .6)(i / SR); sprinkle(m, r, 0, dur, Math.floor(dur * 6), r => ({ buf: lp(bubbleG(180 + r() * 500, 1), 900), g: .25 * r() }));
    const tone = osc(n, 52, 'sine'); env(tone, fadeIO(dur + .4, .5, .6)); mix(m, tone, .15); return fin(st(m, .5), .8, 1.2); };
  G.torpedo = (sd, dur = 2) => { const r = rnd(sd), n = N(dur + .4), m = F(n); const wh = osc(n, t => 330 + 50 * t / dur, 'saw'); mix(m, lp(wh, 1400, 2), .3);
    const pr = osc(n, t => 26, 'sine'); for (let i = 0; i < n; i++) m[i] *= .6 + .4 * pr[i]; stMixMono(m, G.underwater(sd, dur)[0], .7); sprinkle(m, r, 0, dur, Math.floor(dur * 50), r => ({ buf: bubbleG(400 + r() * 1500, 1), g: .3 * r() }));
    env(m, fadeIO(dur + .3, .2, .3)); return fin(st(m, .4), .75, 1.2); };
  function stMixMono(d, s, g) { mix(d, s, g); }
  G.waves = (sd, dur = 4) => { const r = rnd(sd), n = N(dur + 1), m = F(n);
    for (let k = 0; k < dur; k += 1.6 + r() * .8) { const wn = N(2.6), sw = lp(brown(wn, r), t => 250 + 900 * E(-((t - 1) ** 2) / .3), .7); env(sw, t => E(-((t - 1) ** 2) / .35)); mix(m, sw, 1, k);
      const crest = hp(pink(wn, r), 1800); env(crest, t => E(-((t - 1.15) ** 2) / .08)); mix(m, crest, .6, k);
      sprinkle(m, r, k + 1.1, k + 2.4, 60, r => ({ buf: bubbleG(1800 + r() * 3500, 1), g: .08 * r() })); }
    env(m, fadeIO(dur + .9, .4, .5)); return fin(st(m, .7), .75, 1.1); };
  G.wind = (sd, dur = 3) => { const r = rnd(sd), n = N(dur + .5), w = walk(n, r, .8, .9997), x = pink(n, r), y = bq(x, 'bp', t => 300 + 700 * w[Math.min(n - 1, Math.floor(t * SR))], 1.2);
    const wh = bq(x, 'bp', t => 700 + 500 * w[Math.min(n - 1, Math.floor(t * SR))], 18); for (let i = 0; i < n; i++) y[i] = (y[i] + wh[i] * .5) * (.25 + w[i] ** 2 * 1.4) * fadeIO(dur + .4, .6, .7)(i / SR);
    return fin(st(y, .8), .6, 1.1); };
  G.steam = (sd, dur = 1) => { const r = rnd(sd), n = N(dur + .2), y = hp(white(n, r), 2200, .8), w = walk(n, r, 15, .998); for (let i = 0; i < n; i++) y[i] *= (.7 + .3 * w[i]) * ahr(.03, dur - .2, .15)(i / SR); return fin(st(y, .5), .5, 1.1); };
  G.jet = (sd, dur = 1.6) => { const r = rnd(sd), n = N(dur + .6), m = F(n), pk = dur * .5, dist = t => 1 / (1 + ((t - pk) / (dur * .25)) ** 2);
    const roar = lp(pink(n, r), t => 600 + 3500 * dist(t), .8); for (let i = 0; i < n; i++) roar[i] *= dist(i / SR); mix(m, sat(roar, 2), 1);
    const wh = osc(n, t => 2900 * (t < pk ? 1.06 : .9) * (1 - .05 * Math.tanh((t - pk) * 6)), 'saw'); const wy = bp(wh, 3000, 4); for (let i = 0; i < n; i++) wy[i] *= dist(i / SR) ** 2; mix(m, wy, .15);
    sprinkle(m, r, pk - .3, pk + .4, 120, r => ({ buf: clickG(r, 1500 + r() * 3000, .002), g: .15 * r() })); return fin(st(m, .5), .85, 1.4); };
  G.engineProp = (sd, dur = 2) => { const r = rnd(sd), n = N(dur + .5), m = F(n), fire = osc(n, t => 34 + 3 * sin(t * 2), 'pulse', 0, .18);
    mix(m, lp(fire, 380, 1.5), 1); const blade = osc(n, t => 102 + 9 * sin(t * 2), 'saw'); mix(m, bp(blade, 520, 2), .5); mix(m, lp(brown(n, r), 200), .4);
    sprinkle(m, r, 0, dur, Math.floor(dur * 40), r => ({ buf: metalTick(r, 1500 + r() * 800), g: .05 })); env(m, fadeIO(dur + .4, .3, .4)); return fin(st(m, .4), .75, 1.6); };
  G.train = (sd, dur = 3, rate = .55) => { const r = rnd(sd), n = N(dur + .5), m = F(n);
    for (let k = 0; k < dur; k += rate) { [0, rate / 2].forEach((o, j) => { const ch = lp(white(N(.3), r), 900); env(ch, ad(.004, .09)); mix(m, ch, j ? .6 : .9, k + o); });
      [0, .11].forEach(o => mix(m, metalTick(r, 900 + r() * 200), .4, k + rate * .7 + o)); }
    mix(m, lp(brown(n, r), 180), .4); env(m, fadeIO(dur + .4, .3, .5)); return fin(st(m, .4), .8, 1.3); };

  // --- signals & electronics ---
  G.siren = (sd, dur = 4) => { const r = rnd(sd), n = N(dur + .8), m = F(n), up = dur * .45, hold = dur * .7;
    const f = t => t < up ? 120 + 330 * Math.pow(t / up, .7) : t < hold ? 450 + 6 * sin(t * 5) : 450 - 300 * Math.pow((t - hold) / (dur - hold), .8);
    [1, 1.2].forEach((q, k) => { const o = osc(n, t => f(t) * q, 'square'); const y = lp(o, 1500, 1.2); for (let i = 0; i < n; i++) y[i] *= (.7 + .3 * sin(TAU * 7 * i / SR + k)); mix(m, y, k ? .6 : 1); });
    env(m, t => min(1, t / .6) * (t < dur ? 1 : E(-(t - dur) / .25))); return fin(st(m, .3), .55, 1.3); };
  G.morse = (sd, pat = '... --- ...', f = 760, u = .07) => { const r = rnd(sd); let len = 0; for (const c of pat) len += c === '.' ? 2 * u : c === '-' ? 4 * u : 3 * u;
    const n = N(len + .3), m = F(n), key = F(n); let k = 0;
    for (const c of pat) { if (c === '.' || c === '-') { const d = c === '.' ? u : u * 3, i0 = Math.floor(k * SR), i1 = Math.floor((k + d) * SR), rmp = N(.004); for (let i = i0; i < i1 && i < n; i++) key[i] = min(1, (i - i0) / rmp, (i1 - i) / rmp); k += c === '.' ? 2 * u : 4 * u; } else k += 3 * u; }
    const o = osc(n, f, 'sine'); for (let i = 0; i < n; i++) m[i] = o[i] * key[i]; mix(m, bp(white(n, r), 1500, .7), .05); return fin(st(m, .1), .45, 1); };
  G.radio = (sd, dur = 1.2) => { const r = rnd(sd), n = N(dur + .2), m = bp(white(n, r), t => 400 + 3000 * sin(Math.PI * clamp(t / dur, 0, 1)), 1.2);
    const het = osc(n, t => 300 + 2800 * Math.abs(1 - 2 * t / dur), 'sine'); mix(m, het, .25); sprinkle(m, r, 0, dur, Math.floor(dur * 60), r => ({ buf: clickG(r, 2000 + r() * 3000, .0015), g: .5 * r() }));
    env(m, fadeIO(dur, .03, .1)); return fin(st(m, .2), .45, 1.5); };
  G.static = (sd, dur = .8) => { const r = rnd(sd), n = N(dur + .1), m = bp(white(n, r), 1800, .5), w = walk(n, r, 18, .99); for (let i = 0; i < n; i++) m[i] *= .5 + w[i];
    sprinkle(m, r, 0, dur, Math.floor(dur * 120), r => ({ buf: clickG(r, 2500 + r() * 3000, .001), g: r() })); env(m, fadeIO(dur, .01, .05)); return fin(st(m, .2), .4, 1.6); };
  G.squawk = (sd) => { const r = rnd(sd), n = N(.35), m = bp(white(n, r), 1600, 1.5); env(m, ad(.003, .05)); const ch = osc(n, t => 1400 - 900 * t / .3, 'saw'); env(ch, fadeIO(.25, .01, .05)); mix(m, bp(ch, 1500, 2), .7, .05); return fin(st(m, .2), .45, 1.6); };
  G.hum = (sd, dur = 2) => { const n = N(dur + .5), m = F(n); [[50, 1], [100, .6], [150, .5], [250, .25], [350, .12]].forEach(([f, a]) => mix(m, osc(n, f, 'sine'), a)); sat(m, 3);
    env(m, fadeIO(dur + .4, .3, .4)); return fin(st(m, .1), .4, 1); };
  G.ping = (sd) => { const n = N(2.6), m = F(n); const o = osc(n, t => 1450 - 25 * t, 'sine'); env(o, t => min(1, t / .012) * E(-t / .55)); mix(m, o, 1); const o2 = osc(n, 2900, 'sine'); env(o2, ad(.01, .12)); mix(m, o2, .15); return fin(st(m, .1), .55, 1); };
  G.tape = (sd, dur = 2) => { const r = rnd(sd), n = N(dur + .3), m = F(n), mo = osc(n, t => 62 * (1 + .01 * sin(t * 3)), 'saw'); mix(m, lp(mo, 300), .4); const hs = hp(white(n, r), 4000); mix(m, hs, .15);
    sprinkle(m, r, 0, dur, Math.floor(dur * 4), r => ({ buf: metalTick(r, 1800), g: .08 })); env(m, fadeIO(dur + .2, .15, .2)); return fin(st(m, .3), .35, 1.1); };
  G.eerie = (sd, dur = 3) => { const r = rnd(sd), n = N(dur + 1), m = F(n); [220, 233.1, 311, 466].forEach((f, k) => { const o = osc(n, t => f * (1 + .006 * sin(t * (.3 + k * .2))), 'sine'); mix(m, o, .4 / (k + 1)); });
    const wh = bp(pink(n, r), 1200, 3); mix(m, wh, .3); env(m, fadeIO(dur + .8, .8, 1)); return fin(st(m, .8), .45, 1); };

  // --- creatures & voices ---
  const voice = (n, f0fn, vow, r) => { const src = osc(n, f0fn, 'saw'); const y = F(n); vow.forEach(([f, q, g]) => mix(y, bq(src, 'bp', f, q), g)); mix(y, bp(white(n, r), vow[1][0], 2), .06); return y; };
  G.wail = (sd, dur = 2.2) => { const r = rnd(sd), n = N(dur + .4), y = voice(n, t => (300 + 200 * sin(Math.PI * clamp(t / dur, 0, 1))) * (1 + .03 * sin(TAU * 5.5 * t)), [[500, 6, 1], [900, 7, .6], [2500, 9, .25]], r);
    env(y, fadeIO(dur, .3, .6)); return fin(st(y, .4), .5, 1.2); };
  G.gull = (sd) => { const r = rnd(sd), n = N(.9), m = F(n);
    [0, .32, .55].forEach((o, k) => { if (k === 2 && r() < .5) return; const d = .22 + r() * .05, x = voice(N(d + .05), t => (1300 + 500 * sin(Math.PI * t / d)) * (1 + .04 * sin(TAU * 30 * t)), [[1400, 5, 1], [2600, 6, .6], [4200, 8, .3]], r); env(x, fadeIO(d, .02, .06)); mix(m, x, 1 - k * .2, o); });
    return fin(st(m, .3), .4, 1.3); };
  G.dog = (sd) => { const r = rnd(sd), m = F(N(.8)); [0, .3].forEach(o => { const d = .14, x = voice(N(d + .03), t => 450 - 1100 * t, [[600, 4, 1], [1300, 5, .7], [2600, 7, .3]], r); mix(x, bp(white(x.length, r), 1000, 1.5), .3); env(x, ad(.008, .05)); mix(m, sat(x, 2), 1, o); });
    return fin(st(m, .3), .5, 1.3); };
  G.growl = (sd) => { const r = rnd(sd), n = N(.9), x = voice(n, t => 90 + 15 * sin(t * 6), [[350, 3, 1], [800, 4, .5], [1700, 5, .2]], r), am = walk(n, r, 30, .97); for (let i = 0; i < n; i++) x[i] *= .5 + am[i];
    env(x, fadeIO(.8, .05, .2)); return fin(st(x, .3), .55, 1.8); };
  G.heartbeat = (sd, n0 = 4) => { const m = F(N(n0 * .85 + .5)); for (let i = 0; i < n0; i++) [[0, 60, .12, 1], [.22, 70, .09, .75]].forEach(([o, f, d, a]) => { const x = osc(N(.3), t => f * .65 + f * .5 * E(-t / .02), 'sine'); env(x, ad(.004, d)); mix(m, lp(x, 180), a, i * .85 + o); });
    return fin(st(m, .1), .9, 1.4); };
  const babble = (n, r, voices = 10, lvl = 1, cheer = 0) => { const y = F(n);
    for (let v = 0; v < voices; v++) { const f0 = (cheer ? 220 : 110) + r() * (cheer ? 180 : 120), syl = 3.5 + r() * 3, pr = r() * 6; const vow = [[300 + r() * 500, 5, 1], [900 + r() * 1300, 6, .6], [2400 + r() * 500, 8, .2]];
      const x = voice(n, t => f0 * (1 + .12 * sin(t * (1.1 + v * .17) + pr) + (cheer ? .2 * sin(t * .8) : 0)), vow, r); const gate = walk(n, r, syl, .997), far = .3 + r() * .7;
      for (let i = 0; i < n; i++) y[i] += x[i] * gate[i] ** 3 * far; }
    return gain(lp(y, 3200), lvl); };
  G.crowd = (sd, dur = 2.5) => { const r = rnd(sd), n = N(dur + .6), y = babble(n, r, 12); env(y, fadeIO(dur + .5, .3, .4)); return fin(st(y, .7), .55, 1.2); };
  G.cheer = (sd, dur = 2) => { const r = rnd(sd), n = N(dur + .6), y = babble(n, r, 14, 1, 1); sprinkle(y, r, 0, dur, Math.floor(dur * 50), r => ({ buf: hp(clickG(r, 1800 + r() * 1500, .006, 1), 900), g: .5 * r() }));
    env(y, fadeIO(dur + .5, .2, .5)); return fin(st(y, .8), .6, 1.3); };

  // --- work / paper / steps ---
  G.dig = (sd, n0 = 3) => { const r = rnd(sd), m = F(N(n0 * .62 + .8));
    for (let i = 0; i < n0; i++) { const k = i * .62 + (r() - .5) * .05; const sc = bp(pink(N(.25), r), t => 1600 - 3000 * t, 3); env(sc, fadeIO(.2, .02, .05)); mix(m, sc, .7, k);
      mix(m, metalTick(r, 1100 + r() * 300), .25, k); const th = lp(brown(N(.3), r), 380); env(th, ad(.004, .07)); mix(m, th, 1, k + .22); const s = osc(N(.2), t => 55 + 50 * E(-t / .02), 'sine'); env(s, ad(.002, .05)); mix(m, s, .5, k + .22);
      sprinkle(m, r, k + .25, k + .55, 16, r => ({ buf: clickG(r, 1500 + r() * 2500, .003, 3), g: .2 * r() })); }
    return fin(st(m, .3), .75, 1.3); };
  G.steps = (sd, n0 = 4, rate = .42, hard = 0) => { const r = rnd(sd), m = F(N(n0 * rate + .4));
    for (let i = 0; i < n0; i++) { const k = i * rate + (r() - .5) * .03; [[0, 1], [.045, .6]].forEach(([o, a]) => { const x = hard ? bp(white(N(.08), r), 1700 + r() * 400, 2) : lp(white(N(.1), r), 700); env(x, ad(.001, hard ? .012 : .025)); mix(m, x, a, k + o); });
      if (!hard) sprinkle(m, r, k, k + .12, 12, r => ({ buf: clickG(r, 2500 + r() * 3000, .002, 3), g: .15 * r() })); else { const x = F(N(.1)); mode(x, 180 + r() * 40, .5, .03); mix(m, x, .5, k); } }
    return fin(st(m, .2), .55, 1.2); };
  G.type = (sd, n0 = 8) => { const r = rnd(sd), m = F(N(n0 * .09 + .4));
    for (let i = 0; i < n0; i++) { const k = i * .09 + (r() - .5) * .03, a = .6 + r() * .4; const x = F(N(.08)); mode(x, 2100 + r() * 500, 1, .012); mode(x, 900 + r() * 100, .6, .02); mode(x, 240, .4, .03); mix(x, clickG(r, 4500, .0015), .8); mix(m, x, a, k); }
    return fin(st(m, .2), .5, 1.2); };
  G.paper = (sd, dur = .5) => { const r = rnd(sd), n = N(dur + .1), m = F(n), sw = hp(pink(n, r), 1800); env(sw, fadeIO(dur, .03, .1)); mix(m, sw, .3);
    sprinkle(m, r, 0, dur, Math.floor(dur * 260), r => ({ buf: clickG(r, 2500 + r() * 6000, .0015 + r() * .003, 1.5), g: .4 * r() })); return fin(st(m, .4), .45, 1.3); };
  G.pen = (sd, dur = 1) => { const r = rnd(sd), n = N(dur + .1), y = bp(white(n, r), t => 2600 + 900 * sin(TAU * 7 * t), 3), w = walk(n, r, 9, .995);
    for (let i = 0; i < n; i++) y[i] *= (.2 + w[i] ** 2) * (.6 + .4 * sin(TAU * 7 * i / SR) ** 2) * fadeIO(dur, .03, .05)(i / SR); return fin(st(y, .2), .3, 1.2); };

  /* ---------------- public kit (same names/args as before) ---------------- */
  const sd = (t, k = 0) => t * 1000.37 + k * 77.7;
  const S = {
    clang: (t, f0 = 420, v = 1) => play(G.clang(sd(t), f0), t, { v: .5 * v, wet: .35 }),
    thud: (t, v = 1) => play(G.thud(sd(t)), t, { v: .8 * v, wet: .2 }),
    scrape: (t, dur = 1) => play(G.scrape(sd(t), dur), t, { v: .45, wet: .15 }),
    whoosh: t => play(st(whooshM(sd(t)), .2), t, { v: .55, wet: .2 }),
    pop: t => play(G.pop(sd(t)), t, { v: .5 }),
    gun: (t, n = 6, v = 1) => play(G.gun(sd(t), n), t, { v: .7 * v, wet: .45 }),
    wail: (t, dur = 2.2, v = 1) => play(G.wail(sd(t), dur), t, { v: .5 * v, wet: .5 }),
    beep: (t, f = 1200, v = 1) => play(G.beep(sd(t), f), t, { v: .5 * v, wet: .1, rev: 'room' }),
    splash: (t, v = 1) => play(G.splash(sd(t)), t, { v: .75 * v, wet: .25 }),
    jet: (t, dur = 1.6, v = 1) => play(G.jet(sd(t), dur), t, { v: .7 * v, wet: .3 }),
    click: (t, v = 1) => play(G.click(sd(t)), t, { v: .5 * v, wet: .12, rev: 'room' }),
    type: (t, n = 8) => play(G.type(sd(t), n), t, { v: .7, wet: .2, rev: 'room' }),
    static: (t, dur = .8) => play(G.static(sd(t), dur), t, { v: .4 }),
    squawk: (t, v = 1) => play(G.squawk(sd(t)), t, { v: .45 * v }),
    creak: (t, dur = .8) => play(G.creak(sd(t), dur), t, { v: .5, wet: .25, rev: 'room' }),
    timpani: t => play(G.timpani(sd(t)), t, { v: .75, wet: .4 }),
    boom: (t, v = 1, far = 0) => play(G.boom(sd(t), far), t, { v: .9 * v, wet: .5 + far * .3 }),
    flak: (t, v = 1, pan = 0) => play(G.flak(sd(t)), t, { v: .7 * v, pan, wet: .6 }),
    bigGun: (t, v = 1) => play(G.bigGun(sd(t)), t, { v: 1 * v, wet: .55 }),
    whistle: (t, dur = 1.4, v = 1) => play(G.whistle(sd(t), dur), t, { v: .5 * v, wet: .3 }),
    siren: (t, dur = 4, v = 1) => play(G.siren(sd(t), dur), t, { v: .5 * v, wet: .7 }),
    morse: (t, pat = '... --- ...', f = 760, u = .07, v = 1) => play(G.morse(sd(t), pat, f, u), t, { v: .5 * v, wet: .1, rev: 'room' }),
    radio: (t, dur = 1.2, v = 1) => play(G.radio(sd(t), dur), t, { v: .45 * v }),
    hum: (t, dur = 2, v = 1) => play(G.hum(sd(t), dur), t, { v: .35 * v }),
    waves: (t, dur = 4, v = 1) => play(G.waves(sd(t), dur), t, { v: .6 * v, wet: .2 }),
    wind: (t, dur = 3, v = 1) => play(G.wind(sd(t), dur), t, { v: .5 * v }),
    dig: (t, n = 3, v = 1) => play(G.dig(sd(t), n), t, { v: .65 * v, wet: .2 }),
    steps: (t, n = 4, rate = .42, v = 1, hard = 0) => play(G.steps(sd(t), n, rate, hard), t, { v: .75 * v, wet: hard ? .3 : .1, rev: hard ? 'room' : 'hall' }),
    crank: (t, n = 6, v = 1) => play(G.crank(sd(t), n), t, { v: .55 * v, wet: .2, rev: 'room' }),
    drill: (t, dur = 1.5, v = 1) => play(G.drill(sd(t), dur), t, { v: .55 * v, wet: .25, rev: 'water' }),
    screech: (t, dur = .5, v = 1) => play(G.screech(sd(t), dur), t, { v: .45 * v, wet: .3 }),
    bubbles: (t, n = 8, v = 1) => play(G.bubbles(sd(t), n), t, { v: .55 * v, wet: .4, rev: 'water' }),
    underwater: (t, dur = 3, v = 1) => play(G.underwater(sd(t), dur), t, { v: .55 * v, wet: .4, rev: 'water' }),
    heartbeat: (t, n = 4, v = 1) => play(G.heartbeat(sd(t), n), t, { v: .8 * v }),
    crowd: (t, dur = 2.5, v = 1) => play(G.crowd(sd(t), dur), t, { v: .5 * v, wet: .35, rev: 'room' }),
    cheer: (t, dur = 2, v = 1) => play(G.cheer(sd(t), dur), t, { v: .55 * v, wet: .4 }),
    train: (t, dur = 3, v = 1, rate = .55) => play(G.train(sd(t), dur, rate), t, { v: .6 * v, wet: .3 }),
    steam: (t, dur = 1, v = 1) => play(G.steam(sd(t), dur), t, { v: .45 * v, wet: .2 }),
    torpedo: (t, dur = 2, v = 1) => play(G.torpedo(sd(t), dur), t, { v: .6 * v, wet: .4, rev: 'water' }),
    ping: (t, v = 1) => play(G.ping(sd(t)), t, { v: .5 * v, wet: 1.1, rev: 'water' }),
    stamp: (t, v = 1) => play(G.stamp(sd(t)), t, { v: .7 * v, wet: .25, rev: 'room' }),
    paper: (t, dur = .5, v = 1) => play(G.paper(sd(t), dur), t, { v: .45 * v, wet: .15, rev: 'room' }),
    pen: (t, dur = 1, v = 1) => play(G.pen(sd(t), dur), t, { v: .7 * v, wet: .1, rev: 'room' }),
    shutter: (t, v = 1) => play(G.shutter(sd(t)), t, { v: .5 * v, wet: .15, rev: 'room' }),
    tape: (t, dur = 2, v = 1) => play(G.tape(sd(t), dur), t, { v: .4 * v, wet: .1, rev: 'room' }),
    gull: (t, v = 1) => play(G.gull(sd(t)), t, { v: .4 * v, wet: .35, pan: .3 }),
    horn: (t, dur = 1.6, v = 1) => play(hornS(sd(t), dur), t, { v: .55 * v, wet: .7 }),
    growl: (t, v = 1) => play(G.growl(sd(t)), t, { v: .5 * v, wet: .2 }),
    crash: (t, v = 1) => play(G.crash(sd(t)), t, { v: .75 * v, wet: .4 }),
    rumble: (t, dur = 3, v = 1) => play(G.rumble(sd(t), dur), t, { v: .7 * v, wet: .3 }),
    tick: (t, n = 4, v = 1) => play(G.tick(sd(t), n), t, { v: .45 * v, wet: .15, rev: 'room' }),
    eerie: (t, dur = 3, v = 1) => play(G.eerie(sd(t), dur), t, { v: .4 * v, wet: .8 }),
    zap: (t, v = 1) => play(G.zap(sd(t)), t, { v: .45 * v, wet: .2 }),
    splashBig: (t, v = 1) => play(G.splashBig(sd(t)), t, { v: .85 * v, wet: .4 }),
    dog: (t, v = 1) => play(G.dog(sd(t)), t, { v: .45 * v, wet: .4, pan: -.3 }),
    engineProp: (t, dur = 2, v = 1) => play(G.engineProp(sd(t), dur), t, { v: .55 * v, wet: .2 }),
  };
  function whooshM(s) { const r = rnd(s), n = N(.8), x = pink(n, r), pk = .32, bell = t => E(-((t - pk) ** 2) / .025);
    const y = bq(x, 'bp', t => 250 + 2600 * bell(t) + 300 * t, 1.3); for (let i = 0; i < n; i++) y[i] *= bell(i / SR); const lo = lp(brown(n, r), 160); for (let i = 0; i < n; i++) lo[i] *= bell(i / SR); mix(y, lo, .5); return norm(y, .9); }
  function hornS(s, dur) { const r = rnd(s), n = N(dur + 1.2), m = F(n); [[110, 1], [138.6, .8], [55, .4]].forEach(([f, a]) => { const o = osc(n, t => f * (1 - .03 * E(-t / .15)) * (1 + .003 * sin(TAU * 4.5 * t)), 'saw'); mix(m, lp(o, 900, 1.2), a); });
    sat(m, 1.8); env(m, t => min(1, t / .12) * (t < dur ? 1 : E(-(t - dur) / .2))); return fin(st(m, .4), .7, 1.2); }

  /* =====================================================================
     AMBIENCE BEDS — 12 s seamless loops, only the beds an episode uses
     ===================================================================== */
  const LOOP = 12, XF = 2;
  const loopify = s => { const L = N(LOOP), xf = N(XF); return s.map(c => { const o = c.slice(0, L); for (let i = 0; i < xf; i++) { const w = i / xf; o[i] = c[i] * Math.sqrt(w) + c[L + i] * Math.sqrt(1 - w); } return o; }); };
  const BED = {
    sea: r => { const n = N(LOOP + XF), m = F(n), sw = t => .55 + .25 * sin(TAU * .09 * t) + .2 * sin(TAU * .143 * t + 1);
      const b = lp(brown(n, r), t => 350 + 500 * sw(t), .6); for (let i = 0; i < n; i++) b[i] *= sw(i / SR); mix(m, b, 1);
      const f = hp(pink(n, r), 2200); for (let i = 0; i < n; i++) f[i] *= sw(i / SR) ** 4; mix(m, f, .35);
      sprinkle(m, r, 0, LOOP + XF, 500, r => ({ buf: bubbleG(1500 + r() * 4000, 1), g: .05 * r() })); return st(norm(m, .5), .8); },
    harbor: r => { const n = N(LOOP + XF), m = F(n); for (let k = 0; k < LOOP + XF; k += .6 + r() * 1.1) { const s = lp(brown(N(.6), r), 500 + r() * 400); env(s, ad(.03, .15)); mix(m, s, .8, k); sprinkle(m, r, k + .05, k + .5, 8, r => ({ buf: bubbleG(700 + r() * 1800, 1), g: .08 * r() })); }
      for (let k = 1; k < LOOP; k += 3 + r() * 3) mix(m, G.creak(r() * 1e4, .5 + r() * .6)[0], .25, k); { const bell = F(N(3)); [1, 2.4, 3.9].forEach((q, j) => mode(bell, 640 * q, 1 / (j + 1), 2 / (j + 1))); mix(m, bell, .06, 7.3); }
      return st(norm(m, .45), .7); },
    wind: r => [G.wind(r() * 1e4, LOOP + XF)[0], G.wind(r() * 1e4, LOOP + XF)[0]].map(x => gain(x, .9)),
    storm: r => { const a = G.wind(r() * 1e4, LOOP + XF)[0], n = a.length; const rain = hp(pink(n, r), 2500); mix(a, rain, .35); sprinkle(a, r, 0, LOOP + XF, 1400, r => ({ buf: bubbleG(2500 + r() * 4500, 1), g: .06 * r() }));
      const th = G.rumble(r() * 1e4, 3.5)[0]; mix(a, th, .6, 5); return st(norm(a, .6), .8); },
    rain: r => { const n = N(LOOP + XF), m = hp(pink(n, r), 3000); gain(m, .25); sprinkle(m, r, 0, LOOP + XF, 2600, r => ({ buf: r() < .7 ? bubbleG(2500 + r() * 5000, 1) : clickG(r, 3000 + r() * 4000, .002), g: .12 * r() })); return st(norm(m, .45), .9); },
    city: r => { const n = N(LOOP + XF), m = lp(brown(n, r), 220, .7), w = walk(n, r, .4, .9998); for (let i = 0; i < n; i++) m[i] *= .5 + w[i];
      for (let k = .5; k < LOOP; k += 2.5 + r() * 3) { const d = 2.2, c = lp(pink(N(d), r), t => 300 + 700 * E(-((t - 1.1) ** 2) / .3)); env(c, t => E(-((t - 1.1) ** 2) / .35)); mix(m, c, .5, k); }
      { const h = F(N(1)); [[330, 0], [415, .35]].forEach(([f, o]) => { const x = lp(osc(N(.3), f, 'saw'), 1200); env(x, fadeIO(.28, .02, .05)); mix(h, x, .12, o); }); mix(m, h, 1, 6.2); }
      sprinkle(m, r, 0, LOOP, 18, r => ({ buf: lp(clickG(r, 900, .02, 1), 1200), g: .1 }));
      return st(norm(m, .45), .8); },
    room: r => { const n = N(LOOP + XF), m = lp(brown(n, r), 160, .7); mix(m, lp(pink(n, r), 900), .08); mix(m, osc(n, 60, 'sine'), .03); mix(m, osc(n, 120, 'sine'), .012);
      for (let k = 2; k < LOOP; k += 4 + r() * 4) mix(m, G.creak(r() * 1e4, .3 + r() * .3)[0], .07, k); return st(norm(m, .35), .5); },
    hum: r => { const n = N(LOOP + XF); return st(norm(G.hum(r() * 1e4, LOOP + XF)[0].subarray(0, n).slice(), .16), .1); },
    radio: r => { const n = N(LOOP + XF), m = bp(white(n, r), 1800, .6), w = walk(n, r, 6, .995); for (let i = 0; i < n; i++) m[i] *= .3 + w[i] * .8;
      sprinkle(m, r, 0, LOOP + XF, 900, r => ({ buf: clickG(r, 2000 + r() * 3000, .001), g: .4 * r() })); const v = babble(n, r, 2, .3); mix(m, bp(v, 1500, 1.2), .6); return st(norm(m, .3), .2); },
    crowd: r => { const n = N(LOOP + XF); return st(norm(babble(n, r, 16), .45), .8); },
    tunnel: r => { const n = N(LOOP + XF), m = lp(brown(n, r), 90, .8); mix(m, bp(pink(n, r), 300, 2), .1); mix(m, osc(n, 41, 'sine'), .08);
      for (let k = .7; k < LOOP; k += 1.3 + r() * 2.2) { const d = bubbleG(900 + r() * 900, 1); mix(m, d, .25, k); mix(m, d, .1, k + .19); mix(m, d, .05, k + .41); } return st(norm(m, .5), .6); },
    underwater: r => { const n = N(LOOP + XF), m = lp(brown(n, r), 240, .8), w = walk(n, r, .6, .9997); for (let i = 0; i < n; i++) m[i] *= .5 + w[i]; mix(m, osc(n, 36, 'sine'), .1);
      sprinkle(m, r, 0, LOOP + XF, 60, r => ({ buf: lp(bubbleG(150 + r() * 600, 1), 1000), g: .2 * r() })); return st(norm(m, .55), .7); },
    fire: r => { const n = N(LOOP + XF), m = lp(brown(n, r), 420), w = walk(n, r, 4, .997); for (let i = 0; i < n; i++) m[i] *= .4 + w[i];
      sprinkle(m, r, 0, LOOP + XF, 700, r => ({ buf: clickG(r, 1200 + r() * 5000, .001 + r() * .004, 1.5), g: r() < .1 ? .9 : .25 * r() })); return st(norm(m, .5), .7); },
    engine: r => { const n = N(LOOP + XF), m = F(n), fire = osc(n, t => 24 + .8 * sin(t * .7), 'pulse', 0, .2); mix(m, lp(fire, 260, 1.4), 1); mix(m, bp(osc(n, 72, 'saw'), 400, 2), .3); mix(m, lp(brown(n, r), 160), .5);
      sprinkle(m, r, 0, LOOP + XF, 200, r => ({ buf: metalTick(r, 1200 + r() * 1200), g: .03 })); return st(norm(sat(m, 1.6), .28), .4); },
    night: r => { const n = N(LOOP + XF), m = F(n);
      for (let c = 0; c < 5; c++) { const f = 4100 + r() * 1100, per = .5 + r() * .5, ph = r(); for (let k = ph * per; k < LOOP + XF; k += per * (.9 + r() * .2)) for (let p = 0; p < 3 + Math.floor(r() * 2); p++) { const x = osc(N(.02), f, 'sine'); env(x, t => sin(Math.PI * t / .02) ** 2); mix(m, x, .25 * (.4 + c * .15), k + p * .033); } }
      for (let k = 1; k < LOOP; k += 2.5 + r() * 3) { const x = bp(osc(N(.25), t => 18 + 4 * t, 'pulse', 0, .2), 520, 3); env(x, fadeIO(.24, .02, .08)); mix(m, x, .5, k); }
      return st(norm(m, .3), .9); },
    jungle: r => { const n = N(LOOP + XF), m = F(n), cic = bp(white(n, r), 5200, 6); for (let i = 0; i < n; i++) { const t = i / SR; cic[i] *= (.5 + .5 * sin(TAU * 85 * t)) * (.4 + .6 * (.5 + .5 * sin(TAU * .11 * t))); } mix(m, cic, .35);
      for (let k = .5; k < LOOP; k += 1.4 + r() * 2.2) { const f = 1400 + r() * 1800, d = .25 + r() * .3; const x = osc(N(d), t => f * (1 + .25 * sin(TAU * (8 + r() * 6) * t)) * (1 - .3 * t / d), 'sine'); env(x, fadeIO(d, .02, .08)); mix(m, x, .2, k); }
      for (let k = .3; k < LOOP; k += .9 + r() * 1.5) { const x = bp(osc(N(.18), 22, 'pulse', 0, .15), 700, 3); env(x, fadeIO(.17, .01, .05)); mix(m, x, .35, k); }
      return st(norm(m, .35), .9); },
    birds: r => { const n = N(LOOP + XF), m = F(n);
      for (let k = .4; k < LOOP; k += 1 + r() * 1.8) { const f = 2600 + r() * 2200, nn = 2 + Math.floor(r() * 5), pan = r(); for (let p = 0; p < nn; p++) { const d = .05 + r() * .07, x = osc(N(d), t => f * (1 + (r() < .5 ? 1 : -1) * .3 * t / d) * (1 + .05 * sin(TAU * 60 * t)), 'sine'); env(x, t => sin(Math.PI * t / d) ** 2); mix(m, x, .25 * (.5 + pan * .5), k + p * (d + .03)); } }
      return st(norm(m, .3), .9); },
    gulls: r => { const n = N(LOOP + XF), m = F(n); for (let k = .8; k < LOOP; k += 3 + r() * 3) mix(m, G.gull(r() * 1e4)[0], .5 + r() * .5, k); return st(norm(m, .35), .8); },
    clock: r => { const n = N(LOOP + XF), m = F(n); for (let k = 0; k < LOOP + XF - .1; k += .5) { const x = F(N(.1)), f = (k * 2) % 2 ? 1900 : 2350; mode(x, f, 1, .015); mode(x, f * 2.3, .4, .008); mode(x, 600, .35, .03); mix(m, x, .5, k); } return st(norm(m, .3), .2); },
    typing: r => { const n = N(LOOP + XF), m = F(n); let k = .3; while (k < LOOP) { const nk = 4 + Math.floor(r() * 9); mix(m, G.type(r() * 1e4, nk)[0], .8, k); k += nk * .09 + .4 + r() * 1.4; if (r() < .15 && k < LOOP - 1) { const b = F(N(1)); mode(b, 2700, 1, .5); mode(b, 6100, .4, .3); mix(m, b, .3, k); k += 1; } } return st(norm(m, .35), .4); },
    digging: r => { const n = N(LOOP + XF), m = F(n); for (let k = .3; k < LOOP; k += 1.4 + r() * .8) mix(m, G.dig(r() * 1e4, 1)[0], .9, k); return st(norm(m, .4), .6); },
    flakfar: r => { const n = N(LOOP + XF), m = F(n); for (let k = .2; k < LOOP; k += .5 + r() * 1.2) { const b = lp(G.flak(r() * 1e4)[0], 900); mix(m, b, .4 + r() * .5, k); } return st(norm(m, .5), .9); },
  };
  // run beds for the whole film; returns true when handled
  function beds() { const amb = O.ambience; if (typeof amb !== 'function') return false; const used = new Set();
    for (let t = 0; t < END; t += .2) { const a = amb(t), bd = (a && a.beds) || {}; for (const k in bd) if (+bd[k] > 0 && BED[k]) used.add(k); }
    used.forEach(k => { const s = loopify(BED[k](rnd(k.length * 131 + 7))), b = ctx.createBuffer(2, s[0].length, SR); b.copyToChannel(s[0], 0); b.copyToChannel(s[1], 1);
      const src = ctx.createBufferSource(); src.buffer = b; src.loop = true; src.loopStart = 0; src.loopEnd = b.duration; const g = ctx.createGain(); g.gain.value = 0; src.connect(g); g.connect(out);
      const off = (k.length * 3.7) % LOOP; src.start(T0, off); src.stop(T0 + END + .5);
      let last = -1; for (let t = 0; t < END; t += .1) { const a = amb(t), v = +(((a && a.beds) || {})[k] || 0) * .6; if (v !== last) { g.gain.setTargetAtTime(v, T0 + t, .35); last = v; } } });
    return true; }
  return { S, G, beds, play, st, BEDS: Object.keys(BED) };
}
