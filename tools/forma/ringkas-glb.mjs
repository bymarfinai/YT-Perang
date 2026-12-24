// Mengecilkan GLB aset perang sesudah forma-build: catatan penyunting Sculta dibuang, bentuknya tetap.
// Pakai: node tools/forma/ringkas-glb.mjs [kunci …]   (kosong = semua aset di stok-perang.mjs beserta berkas interiornya)
import fs from 'node:fs';
import { STOK } from './stok-perang.mjs';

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

const minta = process.argv.slice(2);
let a = 0, b = 0;
for (const kunci of STOK.flatMap(s => [s.kunci, s.isi].filter(Boolean))) {
  const p = `assets/forma/${kunci}.glb`;
  if ((minta.length && !minta.includes(kunci)) || !fs.existsSync(p)) continue;
  const [x, y] = ringkasGlb(p);
  a += x; b += y;
}
console.log(`${(a / 1024).toFixed(1)} → ${(b / 1024).toFixed(1)} MB`);
