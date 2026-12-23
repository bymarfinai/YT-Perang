#!/usr/bin/env node
/* Periksa GLB tokoh baru terhadap cetakan (assets/tokoh/infantri-tripo.glb) sebelum dipakai: tulang wajib, arah hadap, proporsi, jari, ukuran.
     node tools/tripo/cek-tokoh.mjs <tokoh.glb> [...]   → GAGAL = tidak bisa dipakai; CATATAN = jalan, tapi lihat gambarnya */
import fs from 'node:fs';
import path from 'node:path';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const WAJIB = ['Hips', 'Spine', 'Spine1', 'Neck', 'Head', ...['Left', 'Right'].flatMap(s => ['Arm', 'ForeArm', 'Hand', 'UpLeg', 'Leg', 'Foot', 'ToeBase'].map(x => s + x))];
const kali = (a, b) => { const o = Array(16).fill(0); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o; };
const lokal = n => { if (n.matrix) return n.matrix; const [x, y, z, w] = n.rotation || [0, 0, 0, 1], s = n.scale || [1, 1, 1], t = n.translation || [0, 0, 0];
  return [(1 - 2 * (y * y + z * z)) * s[0], 2 * (x * y + z * w) * s[0], 2 * (x * z - y * w) * s[0], 0, 2 * (x * y - z * w) * s[1], (1 - 2 * (x * x + z * z)) * s[1], 2 * (y * z + x * w) * s[1], 0, 2 * (x * z + y * w) * s[2], 2 * (y * z - x * w) * s[2], (1 - 2 * (x * x + y * y)) * s[2], 0, ...t, 1]; };
function baca(f) {
  const b = fs.readFileSync(f), g = JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12)).toString('utf8')), P = {};
  const jalan = (i, m) => { const n = g.nodes[i], w = kali(m, lokal(n)); if (n.name) P[n.name.replace(/^mixamorig:?/, '')] = [w[12], w[13], w[14]]; (n.children || []).forEach(c => jalan(c, w)); };
  for (const i of g.scenes[g.scene || 0].nodes) jalan(i, [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
  return { P, g, mb: b.length / 1e6 };
}
const kurang = (a, b) => a.map((x, i) => x - b[i]), pj = a => Math.hypot(...a), jr = (P, a, b) => pj(kurang(P[a], P[b]));
const proporsi = P => { const kaki = Math.min(P.LeftFoot[1], P.RightFoot[1]), t = P.Head[1] - kaki; return { pinggul: (P.Hips[1] - kaki) / t, lengan: (jr(P, 'LeftArm', 'LeftForeArm') + jr(P, 'LeftForeArm', 'LeftHand')) / t, bahu: jr(P, 'LeftArm', 'RightArm') / t }; };
const C = proporsi(baca(path.join(ROOT, 'assets/tokoh/infantri-tripo.glb')).P);
let buruk = 0;
for (const f of process.argv.slice(2)) {
  const { P, g, mb } = baca(f), gagal = [], catat = [], hilang = WAJIB.filter(n => !P[n]);
  if (!(g.skins || []).length) gagal.push('belum di-rig (tidak ada skin)'); else if (hilang.length) gagal.push('tulang tidak ada: ' + hilang.join(', '));
  else {
    const sat = v => { const l = pj(v) || 1; return v.map(x => x / l); }, a = sat(kurang(P.LeftArm, P.RightArm)), b = sat(kurang(P.LeftUpLeg, P.RightUpLeg)), sudut = Math.atan2(a[2] + b[2], a[0] + b[0]) * 180 / Math.PI;
    if (Math.abs(sudut) > 3) catat.push('menghadap ' + sudut.toFixed(0) + '° dari depan (diputar otomatis oleh YTGerakLapis.tokoh)');
    for (const s of ['Left', 'Right']) { const m = s + 'HandMiddle1'; if (!P[m] || jr(P, m, s + 'Hand') < .15 * jr(P, s + 'Hand', s + 'ForeArm')) catat.push('tulang jari ' + (s === 'Left' ? 'kiri' : 'kanan') + ' menumpuk di pergelangan (dicerminkan dari tangan sebelahnya)'); }
    if (catat.filter(x => x.startsWith('tulang jari')).length === 2) gagal.push('jari kedua tangan tidak terbaca: rig ulang');
    const p = proporsi(P); for (const k in C) if (Math.abs(p[k] / C[k] - 1) > .25) catat.push(k + ' ' + Math.round((p[k] / C[k] - 1) * 100) + '% dari cetakan');
    const L = jr(P, 'LeftArm', 'LeftForeArm') + jr(P, 'LeftForeArm', 'LeftHand'), Rr = jr(P, 'RightArm', 'RightForeArm') + jr(P, 'RightForeArm', 'RightHand'); if (Math.abs(L / Rr - 1) > .1) catat.push('panjang lengan kiri dan kanan beda ' + Math.round(Math.abs(L / Rr - 1) * 100) + '%');
  }
  if (mb > 3) catat.push(mb.toFixed(1) + ' MB: padatkan dulu (≤ 3 MB)');
  console.log((gagal.length ? 'GAGAL  ' : 'LAYAK  ') + path.basename(f)); for (const x of gagal) console.log('   ✘ ' + x); for (const x of catat) console.log('   • ' + x);
  if (gagal.length) buruk = 1;
}
process.exit(buruk);
