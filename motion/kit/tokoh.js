/* ============ [10b] KARAKTER SERI (engine chars3d + aturan motion-shorts-3d) ============ */
const YC = window.YTChars;
const TOKOH = (() => {
  const mk = (look, h, dim) => { const c = YTChars3D.make(THREE, look, h, {hull: true, dim});
    const tint = C('#FFE6CC').multiplyScalar(dim * (h > 1 ? .7 : .8));
    c.root.traverse(m => { if (!m.material || Array.isArray(m.material)) return; const mt = m.material;
      if (mt.map) { mt.map.encoding = THREE.sRGBEncoding; mt.map.needsUpdate = true; }
      if (mt.matcap) { mt.matcap.encoding = THREE.sRGBEncoding; mt.matcap.needsUpdate = true; }
      if (mt.isMeshBasicMaterial && mt.map) mt.color.copy(tint);
      mt.needsUpdate = true; });
    c.root.visible = false; c.h = h; return c; };
  const T = {}; for (const k in DAFTAR_TOKOH) { const [look, h, dim] = DAFTAR_TOKOH[k]; T[k] = mk(look, h, dim); SET_MEJA.add(T[k].root); }
  return T; })();
/* --- gerak dari engine seri --- */
const backOut = k => { k = Math.min(1, Math.max(0, k)); const c1 = 1.70158; return 1 + (c1 + 1) * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };
const anticK = u => { if (u <= 0) return 0; if (u >= 1) return 1; if (u < .22) { const k = u / .22; return -.14 * k * k * (3 - 2 * k); } return -.14 + 1.14 * backOut((u - .22) / .78); };
const POSE_KEYS = ['expr', 'armL', 'armR', 'handL', 'handR', 'look', 'fwdL', 'fwdR'];
const lerpPose = (a, b, k) => { const o = Object.assign({}, b); for (const key of POSE_KEYS) { const va = a[key], vb = b[key];
  if (Array.isArray(va) && Array.isArray(vb) && va.length === vb.length) o[key] = vb.map((x, i) => va[i] + (x - va[i]) * k);
  else if (typeof va === 'number' && typeof vb === 'number') o[key] = va + (vb - va) * k; else if (va !== undefined && k < .3) o[key] = va; } return o; };
const HOSTST = {point: {expr: 'smirk', armL: [1.5, .1], handL: 'point', armR: [.25, .2], handR: 'baton', fwdL: 0, fwdR: 0}, stern: {expr: 'stern', armL: [.12, .1], armR: [.25, .2], handR: 'baton', fwdL: 0, fwdR: 0},
  worried: {expr: 'worried', armL: [1.5, .1], handL: 'point', armR: [.25, .2], handR: 'baton', fwdL: 0, fwdR: 0}, open: {expr: 'smirk', armR: [1.4, .5], handR: 'open', armL: [.25, .2], handL: 'baton', fwdL: 0, fwdR: 0},
  hook: {expr: 'smirk', armR: [2.6, 1.6], handR: 'point', armL: [.25, .2], handL: 'baton', fwdL: 0, fwdR: 0}, wink: {expr: 'wink', armR: [1.6, 1.6], handR: 'fist', armL: [.2, .2], fwdL: 0, fwdR: 0},
  jalan: {expr: 'smirk', armL: [.12, .1], armR: [.25, .2], handR: 'baton', fwdL: 0, fwdR: 0}};
/* jadwal pose: [[t, pose], ...] → pose saat t (blend antisipasi .42 dtk) + berapa lama sejak ganti */
const poseAt = (J, t) => { let i = -1; for (let k = 0; k < J.length; k++) if (t >= J[k][0]) i = k; if (i <= 0) return {pose: J[0][1], since: i < 0 ? 0 : t - J[0][0]};
  const u = (t - J[i][0]) / .42; return {pose: u >= 1 ? J[i][1] : lerpPose(J[i - 1][1], J[i][1], anticK(u)), since: t - J[i][0]}; };
/* jalur: [[t, x, z], ...] linear per ruas dengan ease in-out → posisi, fase langkah, kecepatan, pantulan berhenti, arah */
const jalur = (P, t, h) => { const ez = k => k * k * (3 - 2 * k), pos = tt => { if (tt <= P[0][0]) return [P[0][1], P[0][2], 0];
    let d = 0; for (let i = 0; i < P.length - 1; i++) { const [t0, x0, z0] = P[i], [t1, x1, z1] = P[i + 1], L = Math.hypot(x1 - x0, z1 - z0);
      if (tt < t1) { const k = ez((tt - t0) / (t1 - t0)); return [x0 + (x1 - x0) * k, z0 + (z1 - z0) * k, d + L * k]; } d += L; }
    const q = P[P.length - 1]; return [q[1], q[2], d]; };
  const [x, z, dist] = pos(t), a = pos(t - .03), b = pos(t + .03), sp = Math.hypot(b[0] - a[0], b[1] - a[1]) / .06, sk = h / 1.9;
  let dir = 0, stop = -9; for (let i = 0; i < P.length - 1; i++) { const dx = P[i + 1][1] - P[i][1], dz = P[i + 1][2] - P[i][2]; if (Math.hypot(dx, dz) > 1e-5) { if (t >= P[i][0]) dir = Math.atan2(dx, dz); if (t >= P[i + 1][0]) stop = P[i + 1][0]; } }
  const tau = t - stop, q = tau > 0 && tau < 1.2 ? Math.exp(-5 * tau) * Math.cos(13 * tau) : 0;
  return {x, z, ph: Math.PI * dist / (.52 * sk), vv: Math.min(1, sp / (1.15 * sk)), q, dir}; };
const kedip = t => { const per = 1.4, k = t % per, i = Math.floor(t / per), off = ((Math.sin(i * 12.9898) * 43758.5453 % 1) + 1) % 1 * .9; return Math.abs(k - off) < .035; };
const bicara = t => KT.some(k => t >= k.t0 && t <= (k.t1 || k.t0 + .3)) ? +(.25 + .75 * Math.abs(Math.sin(t * 15.7))).toFixed(1) : 0;
/* pasang tokoh: jalur + jadwal pose; hadap = kamera (dibatasi ±0,62 rad dari arah jalan), kepala menoleh ke kamera */
const pasang = (c, y, P, J, t, o = {}) => { const m = jalur(P, t, c.h), camY = Math.atan2(cam.position.x - m.x, cam.position.z - m.z);
  const face = o.face !== undefined ? o.face : camY + (o.belok || 0); let d = m.dir - face; d = Math.atan2(Math.sin(d), Math.cos(d));
  const yaw = face + Math.max(-.62, Math.min(.62, d)) * Math.min(1, m.vv * 1.4);
  const {pose, since} = poseAt(J, t); let wind = Math.sin(t * 1.7) * .8; if (since < 2.2) wind += 1.7 * Math.exp(-since * 2.8) * Math.sin(since * 10 + .5);
  c.root.visible = true; c.root.position.set(m.x, y, m.z); c.root.rotation.y = yaw;
  c.pose({t, ph: m.ph, vv: m.vv, q: m.q, ant: o.ant ? o.ant(t) : 0, headYaw: Math.max(-.5, Math.min(.5, Math.atan2(Math.sin(camY - yaw), Math.cos(camY - yaw)) * .45)) + (o.lirik ? o.lirik(t) : 0),
    st: Object.assign({blink: kedip(t + m.x * 7), talk: o.talk ? bicara(t) : 0, wind: +wind.toFixed(2)}, pose)});
  c.root.updateMatrixWorld(true); return m; };
/* --- properti baru: pot bibit yang diselundupkan, petak "koloni lain", pohon pala tumbuh --- */
