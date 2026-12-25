// Mengecilkan GLB aset perang sesudah forma-build: catatan penyunting Sculta dibuang, bentuknya tetap.
// Pakai: node tools/forma/ringkas-glb.mjs [kunci …]   (kosong = semua aset di stok-perang.mjs beserta berkas interiornya)
import fs from 'node:fs';
import { STOK } from './stok-perang.mjs';
import { STOK as ALUT } from './stok-alutsista.mjs';

// Buang catatan penyunting Sculta (extras permukaan analitik) dari GLB jadi: geometri, nama node, dan material tidak berubah sedikit pun.
function ringkasGlb(berkas) {
  const b = fs.readFileSync(berkas);
  const n = b.readUInt32LE(12);
  const j = JSON.parse(b.subarray(20, 20 + n).toString('utf8'));
  delete j.extras;
  delete j.asset?.extras;
  [...(j.scenes || []), ...(j.nodes || []), ...(j.meshes || []), ...(j.materials || []), ...(j.meshes || []).flatMap(m => m.primitives)].forEach(o => delete o.extras);
  let teks = Buffer.from(JSON.stringify(j), 'utf8');
  teks = Buffer.concat([teks, Buffer.alloc((4 - (teks.length % 4)) % 4, 0x20)]);
  const sisa = b.subarray(20 + n);
  const kepala = Buffer.from(b.subarray(0, 20));
  kepala.writeUInt32LE(20 + teks.length + sisa.length, 8);
  kepala.writeUInt32LE(teks.length, 12);
  fs.writeFileSync(berkas, Buffer.concat([kepala, teks, sisa]));
  return [b.length, 20 + teks.length + sisa.length].map(v => Math.round(v / 1024));
}

// Alutsista (stok-alutsista.mjs) dipadatkan lebih jauh: normal & uv dibuang dan titik kembar disatukan, karena forma.js selalu menghitung ulang keduanya. Tampilan sama persis.
function padatkanGlb(berkas) {
  const b = fs.readFileSync(berkas), n = b.readUInt32LE(12), j = JSON.parse(b.subarray(20, 20 + n).toString('utf8'));
  if (j.asset?.generator === 'ringkas-glb') return [b.length, b.length].map(v => Math.round(v / 1024));
  const bin = b.subarray(28 + n), ruas = [], accessors = [], bufferViews = [], sudah = new Map();
  let awal = 0;
  const tulis = (isi, target) => { const p = Buffer.from(isi.buffer, isi.byteOffset, isi.byteLength), ganjal = (4 - (p.length % 4)) % 4; bufferViews.push({ buffer: 0, byteOffset: awal, byteLength: p.length, target }); ruas.push(p, Buffer.alloc(ganjal)); awal += p.length + ganjal; return bufferViews.length - 1; };
  const baca = i => { const a = j.accessors[i], v = j.bufferViews[a.bufferView], T = { 5121: [Uint8Array, 1], 5123: [Uint16Array, 2], 5125: [Uint32Array, 4], 5126: [Float32Array, 4] }[a.componentType], k = { SCALAR: 1, VEC3: 3 }[a.type], o = (v.byteOffset || 0) + (a.byteOffset || 0), lk = v.byteStride || T[1] * k, out = new T[0](a.count * k); for (let q = 0; q < a.count; q++) for (let c = 0; c < k; c++) out[q * k + c] = T[1] === 1 ? bin[o + q * lk + c] : T[1] === 2 ? bin.readUInt16LE(o + q * lk + c * 2) : a.componentType === 5126 ? bin.readFloatLE(o + q * lk + c * 4) : bin.readUInt32LE(o + q * lk + c * 4); return out; };
  for (const m of j.meshes) for (const p of m.primitives) {
    const kunci = p.attributes.POSITION + '|' + p.indices;
    if (!sudah.has(kunci)) {
      const P = baca(p.attributes.POSITION), I = p.indices === undefined ? Uint32Array.from({ length: P.length / 3 }, (_, i) => i) : baca(p.indices), peta = new Map(), titik = [], idx = [];
      for (const i of I) { const q = P[i * 3] + ',' + P[i * 3 + 1] + ',' + P[i * 3 + 2]; let u = peta.get(q); if (u === undefined) { u = titik.length / 3; peta.set(q, u); titik.push(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]); } idx.push(u); }
      const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity]; titik.forEach((v, i) => { min[i % 3] = Math.min(min[i % 3], v); max[i % 3] = Math.max(max[i % 3], v); });
      accessors.push({ bufferView: tulis(new Float32Array(titik), 34962), componentType: 5126, count: titik.length / 3, type: 'VEC3', min, max });
      const besar = titik.length / 3 > 65535; accessors.push({ bufferView: tulis(besar ? new Uint32Array(idx) : new Uint16Array(idx), 34963), componentType: besar ? 5125 : 5123, count: idx.length, type: 'SCALAR' });
      sudah.set(kunci, [accessors.length - 2, accessors.length - 1]);
    }
    const [a, i] = sudah.get(kunci); p.attributes = { POSITION: a }; p.indices = i;
  }
  Object.assign(j, { accessors, bufferViews, buffers: [{ byteLength: awal }], asset: { version: '2.0', generator: 'ringkas-glb' } }); delete j.extensionsUsed; delete j.extensionsRequired;
  let teks = Buffer.from(JSON.stringify(j)); teks = Buffer.concat([teks, Buffer.alloc((4 - (teks.length % 4)) % 4, 0x20)]);
  const isi = Buffer.concat(ruas), k = Buffer.alloc(20), k2 = Buffer.alloc(8); k.write('glTF'); k.writeUInt32LE(2, 4); k.writeUInt32LE(28 + teks.length + isi.length, 8); k.writeUInt32LE(teks.length, 12); k.write('JSON', 16); k2.writeUInt32LE(isi.length, 0); k2.write('BIN\0', 4);
  fs.writeFileSync(berkas, Buffer.concat([k, teks, k2, isi])); return [b.length, 28 + teks.length + isi.length].map(v => Math.round(v / 1024));
}

const minta = process.argv.slice(2);
let a = 0, b = 0;
for (const kunci of ALUT.flatMap(s => [s.kunci, s.isi].filter(Boolean))) {
  const p = `assets/forma/${kunci}.glb`;
  if ((minta.length && !minta.includes(kunci)) || !fs.existsSync(p)) continue;
  ringkasGlb(p);
  const [x, y] = padatkanGlb(p);
  a += x; b += y;
}
for (const kunci of STOK.flatMap(s => [s.kunci, s.isi].filter(Boolean))) {
  const p = `assets/forma/${kunci}.glb`;
  if ((minta.length && !minta.includes(kunci)) || !fs.existsSync(p)) continue;
  const [x, y] = ringkasGlb(p);
  a += x; b += y;
}
console.log(`${(a / 1024).toFixed(1)} → ${(b / 1024).toFixed(1)} MB`);
