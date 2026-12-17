/* YT-Perang · sumber gerak dari mocap BVH (mis. CMU Graphics Lab Motion Capture Database, bebas dipakai riset & komersial).
   Berkas BVH mentah TIDAK disimpan di repo (besar): unduh sendiri, lalu MOCAP_DIR=/path/ke/data node tools/cozyclay/bake.mjs <nama>
   Yang dikembalikan meniru keluaran CozyClay supaya retarget di bake.mjs sama persis:
     sk     { index, restWorldPos, restWorldRot }  pose dasar (frame T-pose BVH) dengan NAMA TULANG X BOT
     frames [{ s:{P,R}, c:{yaw, head_pitch, head_yaw, head_roll} }]  posisi & rotasi dunia per frame, 24 fps, meter X Bot
   Langkah: baca hierarki → FK → skala (panjang kaki = kaki X Bot) → lantai di y=0 → arah badan dari garis panggul
            → putar & geser supaya frame acuan berdiri di (0,0) menghadap `hadap`. */
import fs from 'node:fs';

const D = Math.PI / 180;
const mm = (A, B) => A.map(r => [0, 1, 2].map(j => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j]));
const mv = (M, v) => M.map(r => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]);
const T = M => [0, 1, 2].map(i => M.map(r => r[i]));
const ROT = {
  X: a => [[1, 0, 0], [0, Math.cos(a), -Math.sin(a)], [0, Math.sin(a), Math.cos(a)]],
  Y: a => [[Math.cos(a), 0, Math.sin(a)], [0, 1, 0], [-Math.sin(a), 0, Math.cos(a)]],
  Z: a => [[Math.cos(a), -Math.sin(a), 0], [Math.sin(a), Math.cos(a), 0], [0, 0, 1]] };
const I3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
const fromXYZ = M => { const y = Math.asin(Math.max(-1, Math.min(1, M[0][2]))); return [Math.atan2(-M[1][2], M[2][2]), y, Math.atan2(-M[0][1], M[0][0])]; };
const len = a => Math.hypot(...a), sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];

export function bacaBVH(teks) {
  const tok = teks.split(/\s+/).filter(Boolean); let i = 0;
  const J = [], tumpuk = [];
  while (tok[i] !== 'MOTION') {
    const w = tok[i++];
    if (w === 'ROOT' || w === 'JOINT') { J.push({ nama: tok[i++], induk: tumpuk.at(-1) ?? -1, off: [0, 0, 0], ch: [] }); }
    else if (w === 'End') { i++; J.push({ nama: J[tumpuk.at(-1)].nama + '_End', induk: tumpuk.at(-1), off: [0, 0, 0], ch: [] }); }
    else if (w === '{') tumpuk.push(J.length - 1);
    else if (w === '}') tumpuk.pop();
    else if (w === 'OFFSET') { J[tumpuk.at(-1)].off = [+tok[i], +tok[i + 1], +tok[i + 2]]; i += 3; }
    else if (w === 'CHANNELS') { const n = +tok[i++]; J[tumpuk.at(-1)].ch = tok.slice(i, i + n); i += n; }
  }
  i++; if (tok[i] !== 'Frames:') throw new Error('BVH: Frames: tidak ada'); const n = +tok[i + 1]; i += 2;
  const dt = +tok[i + 2]; i += 3;
  const nch = J.reduce((a, j) => a + j.ch.length, 0), data = new Float64Array(n * nch);
  for (let k = 0; k < n * nch; k++) data[k] = +tok[i + k];
  return { J, n, dt, nch, data };
}
// FK satu frame → posisi & rotasi dunia tiap sendi (satuan BVH)
function fk(B, f) {
  const P = [], R = []; let c = f * B.nch;
  for (const j of B.J) {
    let t = [0, 0, 0], r = I3;
    for (const ch of j.ch) { const v = B.data[c++]; if (ch.endsWith('position')) t['XYZ'.indexOf(ch[0])] = v; else r = mm(r, ROT[ch[0]](v * D)); }
    if (j.induk < 0) { P.push([j.off[0] + t[0], j.off[1] + t[1], j.off[2] + t[2]]); R.push(r); }
    else { const o = mv(R[j.induk], [j.off[0] + t[0], j.off[1] + t[1], j.off[2] + t[2]]), p = P[j.induk]; P.push([p[0] + o[0], p[1] + o[1], p[2] + o[2]]); R.push(mm(R[j.induk], r)); }
  }
  return { P, R };
}
// nama X Bot ← kandidat nama BVH (yang pertama ada dipakai)
const ALIAS = { Hips: ['Hips'], Spine: ['Spine', 'LowerBack'], Spine2: ['Spine1', 'Spine2', 'Chest'], Head: ['Head'],
  ...Object.fromEntries(['Left', 'Right'].flatMap(s => [[s + 'UpLeg', [s + 'UpLeg']], [s + 'Leg', [s + 'Leg']], [s + 'Foot', [s + 'Foot']], [s + 'ToeBase', [s + 'ToeBase']],
    [s + 'Toe_End', [s + 'ToeBase_End', s + 'ToeBase']], [s + 'Arm', [s + 'Arm']], [s + 'ForeArm', [s + 'ForeArm']], [s + 'Hand', [s + 'Hand']],
    [s + 'HandMiddle1', [s + 'HandIndex1', s + 'HandMiddle1', s + 'FingerBase', s + 'Hand_End']]])) };

export function muatBVH(file, { xbLeg = .889, kecepatan = 1, hadap = 0, acuan = 0, lantai, saring = 1 } = {}) {
  const B = bacaBVH(fs.readFileSync(file, 'utf8')), nm = Object.fromEntries(B.J.map((j, i) => [j.nama, i]));
  const index = {}, peta = [];
  for (const [xb, kand] of Object.entries(ALIAS)) { const k = kand.find(n => n in nm); if (k === undefined) throw new Error(`BVH: tulang untuk ${xb} tidak ada (${kand})`); index[xb] = peta.length; peta.push(nm[k]); }
  const ambil = s => ({ P: peta.map(i => s.P[i]), R: peta.map(i => s.R[i]) });
  // frame 0 CMU = T-pose (hadap +Z) → pose dasar
  const T0 = ambil(fk(B, 0)), ix = n => index[n];
  const kaki = ['Left', 'Right'].map(s => len(sub(T0.P[ix(s + 'UpLeg')], T0.P[ix(s + 'Leg')])) + len(sub(T0.P[ix(s + 'Leg')], T0.P[ix(s + 'Foot')])));
  const S = xbLeg / ((kaki[0] + kaki[1]) / 2);
  const langkah = 1 / B.dt / 24 * kecepatan, n = Math.floor((B.n - 2) / langkah) + 1;
  // saring sebelum diturunkan ke 24 fps: posisi sendi dirata-rata segitiga ±W frame sumber (getar penanda 120 Hz tidak ikut terambil); rotasi dari frame tengah
  const Wp = Math.max(0, Math.round(langkah * saring)), cache = new Map(), fkc = i => { i = Math.max(1, Math.min(B.n - 1, i)); if (!cache.has(i)) cache.set(i, ambil(fk(B, i))); return cache.get(i); };
  const mentah = Array.from({ length: n }, (_, k) => { const c = 1 + Math.round(k * langkah), s0 = fkc(c); if (!Wp) return s0; let w = 0; const P = s0.P.map(() => [0, 0, 0]);
    for (let d = -Wp; d <= Wp; d++) { const g = Wp + 1 - Math.abs(d), q = fkc(c + d).P; w += g; for (let j = 0; j < P.length; j++) { P[j][0] += q[j][0] * g; P[j][1] += q[j][1] * g; P[j][2] += q[j][2] * g; } }
    return { P: P.map(v => [v[0] / w, v[1] / w, v[2] / w]), R: s0.R }; });
  // lantai: tinggi pergelangan saat menapak = persentil rendah tinggi pergelangan terendah sepanjang klip
  const pg = mentah.map(s => Math.min(s.P[ix('LeftFoot')][1], s.P[ix('RightFoot')][1])).sort((a, b) => a - b);
  const tapak = lantai ?? Math.max(0, Math.min(.09 / S, pg[Math.floor(pg.length * .05)]));
  // pose dasar: panggul di atas (0,0), pergelangan setinggi `tapak` (→ bob 0 = berdiri tegak di lantai)
  const h0 = T0.P[ix('Hips')], dy = tapak - (T0.P[ix('LeftFoot')][1] + T0.P[ix('RightFoot')][1]) / 2;
  const sk = { index, restWorldPos: T0.P.map(p => [(p[0] - h0[0]) * S, (p[1] + dy) * S, (p[2] - h0[2]) * S]), restWorldRot: T0.R };
  // arah badan: garis paha kiri-kanan (ditahan kalau garisnya nyaris tegak, mis. berguling), dibuka lipatannya lalu dihaluskan
  let yaw = [], prev = 0;
  for (const s of mentah) { const l = sub(s.P[ix('LeftUpLeg')], s.P[ix('RightUpLeg')]), h = Math.hypot(l[0], l[2]) / len(l); let a = h > .35 ? Math.atan2(-l[2], l[0]) : prev;
    if (yaw.length) a = prev + Math.atan2(Math.sin(a - prev), Math.cos(a - prev)); yaw.push(prev = a); }
  const W = 3; yaw = yaw.map((_, i) => { let a = 0, c = 0; for (let k = -W; k <= W; k++) { const j = Math.max(0, Math.min(n - 1, i + k)); a += yaw[j]; c++; } return a / c; });
  // normalisasi: frame acuan di (0,0) menghadap `hadap`
  const a = hadap * D - yaw[acuan], Ra = ROT.Y(a), p0 = mentah[acuan].P[ix('Hips')];
  const frames = mentah.map((s, k) => {
    const P = s.P.map(p => { const q = mv(Ra, [p[0] - p0[0], 0, p[2] - p0[2]]); return [q[0] * S, p[1] * S, q[2] * S]; }), R = s.R.map(r => mm(Ra, r));
    const dada = mm(s.R[ix('Spine2')], T(T0.R[ix('Spine2')])), kep = mm(s.R[ix('Head')], T(T0.R[ix('Head')])), e = fromXYZ(mm(T(dada), kep)).map(v => Math.max(-65, Math.min(65, v / D)));   // arah kepala relatif dada apa adanya (klip ditandai kepala:'asli')
    return { s: { P, R }, c: { yaw: (yaw[k] + a) / D, head_pitch: e[0], head_yaw: e[1], head_roll: -e[2] } };
  });
  return { sk, frames, fps: 24, info: { sendi: B.J.length, frameAsli: B.n, fpsAsli: Math.round(1 / B.dt), skala: S, tapak: tapak * S } };
}
