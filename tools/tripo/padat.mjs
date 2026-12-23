/* Padatkan klip GLB Tripo (rangka saja, 30 fps, linear) jadi biner kecil untuk ditanam di halaman galeri.
   Isi: rotasi semua tulang (int16, selisih antar-frame) + posisi pinggul (float32), lalu gzip. Tidak ada frame yang dibuang, kecuali `potong` frame terakhir yang cacat di sumbernya.
   Laju maju klip berjalan dibuang (selisih posisi akhir-awal, linear) supaya bisa diulang di tempat; goyang pinggulnya tetap. */
import fs from 'node:fs';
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
  if (jalan) { const d = [geser(0), geser(1), geser(2)]; for (let t = 0; t < n; t++) for (let i = 0; i < 3; i++) P[t * 3 + i] -= d[i] * t / (n - 1); }
  // berputar mulus bila pose dan posisi akhirnya kembali ke awal; selain itu dimainkan sekali
  const jenis = jalan || (beda < 8 && pindah < .06) ? 'siklus' : 'sekali';
  const q = new Int16Array(k.rot.length * n * 4); let o = 0;
  for (const [, v] of k.rot) for (let i = 0; i < 4; i++) { let lalu = 0; for (let t = 0; t < n; t++) { const x = Math.round(v[t * 4 + i] * 32767); q[o++] = x - lalu; lalu = x; } }   // selisih melingkar int16, dipulihkan persis
  const isi = Buffer.concat([Buffer.from(q.buffer), Buffer.from(P.buffer)]);
  return { n, fps: k.fps, jenis, beda: +beda.toFixed(1), pindah: +pindah.toFixed(2), tulang: k.rot.map(r => r[0]), pinggul: k.pinggul[0], d: zlib.gzipSync(isi, { level: 9 }).toString('base64') };
}
