/* Padatkan klip GLB Tripo (rangka saja, 30 fps, linear) jadi biner kecil untuk ditanam di halaman galeri.
   Isi: rotasi semua tulang (int16, selisih antar-frame) + posisi pinggul (float32), lalu gzip. Tidak ada frame yang dibuang, kecuali `potong` frame terakhir yang cacat di sumbernya.
   Laju maju klip berjalan dibuang (selisih posisi akhir-awal, linear) supaya bisa diulang di tempat; goyang pinggulnya tetap, dan laju yang
   dibuang dicatat di `laju` (satuan rangka per klip) supaya tokoh bisa dimajukan dengan kecepatan yang cocok.
     node tools/tripo/padat.mjs <folder klip .glb dari Tripo>   → assets/gerak/tripo/<preset>.json (label & opsi: tools/tripo/preset.json) */
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

export function bacaKlip(f) {
  const b = fs.readFileSync(f), L = b.readUInt32LE(12), g = JSON.parse(b.subarray(20, 20 + L)), isi = b.subarray(28 + L);
  const acc = i => { const a = g.accessors[i], v = g.bufferViews[a.bufferView], n = { SCALAR: 1, VEC3: 3, VEC4: 4 }[a.type], o = (v.byteOffset || 0) + (a.byteOffset || 0);
    if (a.componentType !== 5126 || (v.byteStride && v.byteStride !== 4 * n)) throw new Error(f + ': accessor tidak didukung');
    return new Float32Array(isi.buffer.slice(isi.byteOffset + o, isi.byteOffset + o + a.count * n * 4)); };
  const an = g.animations[0], rot = [], waktu = acc(an.samplers[0].input); let pinggul = null;
  for (const c of an.channels) { const s = an.samplers[c.sampler], nama = g.nodes[c.target.node].name, v = acc(s.output);
    if (c.target.path === 'rotation') rot.push([nama, v]); else if (c.target.path === 'translation' && /Hips$/.test(nama)) pinggul = [nama, v]; }
  return { n: waktu.length, fps: Math.round(1 / (waktu[1] - waktu[0])), rot, pinggul };
}

const sudut = (v, a, b) => { let d = 0; for (let i = 0; i < 4; i++) d += v[a * 4 + i] * v[b * 4 + i]; return 2 * Math.acos(Math.min(1, Math.abs(d))) * 180 / Math.PI; };

export function padatkan(f, { jalan = false, potong = 0 } = {}) {
  const k = bacaKlip(f), n = k.n - potong, P = Float32Array.from(k.pinggul[1].subarray(0, n * 3));
  const badan = k.rot.filter(([b]) => !/Hand|End/.test(b)), beda = badan.reduce((a, [, v]) => a + sudut(v, 0, n - 1), 0) / badan.length;
  const geser = i => P[(n - 1) * 3 + i] - P[i], pindah = Math.hypot(geser(0), geser(1), geser(2));
  const d = [geser(0), geser(1), geser(2)];
  if (jalan) { for (let t = 0; t < n; t++) for (let i = 0; i < 3; i++) P[t * 3 + i] -= d[i] * t / (n - 1); }
  // berputar mulus bila pose dan posisi akhirnya kembali ke awal; selain itu dimainkan sekali
  const jenis = jalan || (beda < 8 && pindah < .06) ? 'siklus' : 'sekali';
  const q = new Int16Array(k.rot.length * n * 4); let o = 0;
  for (const [, v] of k.rot) for (let i = 0; i < 4; i++) { let lalu = 0; for (let t = 0; t < n; t++) { const x = Math.round(v[t * 4 + i] * 32767); q[o++] = x - lalu; lalu = x; } }   // selisih melingkar int16, dipulihkan persis
  const isi = Buffer.concat([Buffer.from(q.buffer), Buffer.from(P.buffer)]);
  return { n, fps: k.fps, jenis, beda: +beda.toFixed(1), pindah: +pindah.toFixed(2), ...(jalan ? { laju: d.map(x => +x.toFixed(4)) } : {}), tulang: k.rot.map(r => r[0]), pinggul: k.pinggul[0], d: zlib.gzipSync(isi, { level: 9 }).toString('base64') };
}

if (process.argv[1] && import.meta.url === new URL('file://' + path.resolve(process.argv[1])).href) {
  const [, , dir] = process.argv, ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..'), OUT = path.join(ROOT, 'assets/gerak/tripo');
  if (!dir) { console.error('pakai: node tools/tripo/padat.mjs <folder klip .glb>'); process.exit(1); }
  fs.mkdirSync(OUT, { recursive: true }); let n = 0;
  for (const [nama, p] of Object.entries(JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/tripo/preset.json'), 'utf8')).preset)) {
    if (p.racik) continue;   // racikan: tools/tripo/racik-gerak.cjs
    const f = path.join(dir, nama + '.glb'); if (!fs.existsSync(f)) { console.warn('klip tidak ada:', nama); continue; }
    fs.writeFileSync(path.join(OUT, nama + '.json'), JSON.stringify(padatkan(f, p)) + '\n'); n++; }
  console.log(n + ' klip → assets/gerak/tripo');
}
