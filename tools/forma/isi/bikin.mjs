// Tulis .forma, kompilasi ketat (Sculta), dan padatkan komponen pustaka isi.
// Pakai: FORMA=<wrapper sculta> node tools/forma/isi/bikin.mjs [nama …]   → assets/forma/src/isi-<nama>.forma + assets/forma/isi-<nama>.glb
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
const ROOT = path.resolve(import.meta.dirname, '../../..'), DIR = path.join(ROOT, 'tools/forma');
const ISI = {}; for (const k of fs.readdirSync(DIR).filter(n => /^kit-isi(-\d+)?\.mjs$/.test(n)).sort()) Object.assign(ISI, (await import(path.join(DIR, k))).ISI);
const minta = process.argv.slice(2), FORMA = process.env.FORMA; if (!FORMA) throw new Error('isi dulu FORMA=<perintah sculta>');

/** hanya letak titik dan indeks yang disimpan (normal & uv dihitung ulang forma.js), titik kembar disatukan, jerat kembar dipakai bersama */
export function padatkan(b) {
  const n = b.readUInt32LE(12), j = JSON.parse(b.subarray(20, 20 + n).toString('utf8')), bin = b.subarray(28 + n), ruas = [], accessors = [], bufferViews = [], sudah = new Map(); let awal = 0;
  const tulis = (isi, target) => { const p = Buffer.from(isi.buffer, isi.byteOffset, isi.byteLength), g = (4 - (p.length % 4)) % 4; bufferViews.push({ buffer: 0, byteOffset: awal, byteLength: p.length, target }); ruas.push(p, Buffer.alloc(g)); awal += p.length + g; return bufferViews.length - 1; };
  const baca = i => { const a = j.accessors[i], v = j.bufferViews[a.bufferView], u = { 5121: 1, 5123: 2, 5125: 4, 5126: 4 }[a.componentType], k = { SCALAR: 1, VEC3: 3 }[a.type], o = (v.byteOffset || 0) + (a.byteOffset || 0), lk = v.byteStride || u * k, out = new Float64Array(a.count * k); for (let q = 0; q < a.count; q++) for (let c = 0; c < k; c++) { const at = o + q * lk + c * u; out[q * k + c] = a.componentType === 5126 ? bin.readFloatLE(at) : u === 1 ? bin[at] : u === 2 ? bin.readUInt16LE(at) : bin.readUInt32LE(at); } return out; };
  for (const m of j.meshes) for (const p of m.primitives) { const P = baca(p.attributes.POSITION), I = p.indices === undefined ? Array.from({ length: P.length / 3 }, (_, i) => i) : baca(p.indices), peta = new Map(), T = [], X = [];
    for (const i of I) { const v = [0, 1, 2].map(c => Math.round(P[i * 3 + c] * 1e4) / 1e4), q = v.join(); let u = peta.get(q); if (u === undefined) { u = T.length / 3; peta.set(q, u); T.push(...v); } X.push(u); }
    const S = []; for (let i = 0; i < X.length; i += 3) if (X[i] !== X[i + 1] && X[i + 1] !== X[i + 2] && X[i] !== X[i + 2]) S.push(X[i], X[i + 1], X[i + 2]);
    const kunci = T.join() + '|' + S.join(); if (!sudah.has(kunci)) { const min = [1e9, 1e9, 1e9], max = [-1e9, -1e9, -1e9]; T.forEach((v, i) => { min[i % 3] = Math.min(min[i % 3], v); max[i % 3] = Math.max(max[i % 3], v); }); accessors.push({ bufferView: tulis(new Float32Array(T), 34962), componentType: 5126, count: T.length / 3, type: 'VEC3', min: [...new Float32Array(min)], max: [...new Float32Array(max)] }, { bufferView: tulis(new Uint16Array(S), 34963), componentType: 5123, count: S.length, type: 'SCALAR' }); sudah.set(kunci, accessors.length); }
    const a = sudah.get(kunci); p.attributes = { POSITION: a - 2 }; p.indices = a - 1; delete p.extras; }
  for (const L of [j.scenes, j.nodes, j.meshes, j.materials]) (L || []).forEach(o => delete o.extras); delete j.extras; delete j.extensionsUsed; delete j.extensionsRequired;
  Object.assign(j, { accessors, bufferViews, buffers: [{ byteLength: awal }], asset: { version: '2.0', generator: 'ringkas-glb' } });
  let t = Buffer.from(JSON.stringify(j)); t = Buffer.concat([t, Buffer.alloc((4 - (t.length % 4)) % 4, 32)]); const isi = Buffer.concat(ruas), k = Buffer.alloc(20), k2 = Buffer.alloc(8); k.write('glTF'); k.writeUInt32LE(2, 4); k.writeUInt32LE(28 + t.length + isi.length, 8); k.writeUInt32LE(t.length, 12); k.write('JSON', 16); k2.writeUInt32LE(isi.length, 0); k2.write('BIN\0', 4); return Buffer.concat([k, t, k2, isi]);
}

let total = 0; for (const [nama, d] of Object.entries(ISI)) { if (minta.length && !minta.includes(nama)) continue;
  const kunci = 'isi-' + nama, src = path.join(ROOT, 'assets/forma/src', kunci + '.forma'), tmp = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'isi-')), 'a.glb');
  fs.writeFileSync(src, `# Pustaka isi alutsista YT-Perang — "${kunci}" (dibuat oleh tools/forma/kit-isi*.mjs; edit generatornya, bukan file ini)\n` + d.buat().join('\n') + '\n');
  try { execFileSync(FORMA, ['eval', '--strict', '--scene', '--out', tmp, src], { stdio: 'pipe' }); const b = padatkan(fs.readFileSync(tmp)); fs.writeFileSync(path.join(ROOT, 'assets/forma', kunci + '.glb'), b); total += b.length; console.log('✔', nama, Math.round(b.length / 1024) + ' KB'); }
  catch (e) { console.log('✘', nama, String(e.stderr || e.stdout || e.message).trim().slice(0, 500)); } fs.rmSync(path.dirname(tmp), { recursive: true }); }
console.log('jumlah', Math.round(total / 1024) + ' KB');
