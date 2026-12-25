// Mengukur ruang di dalam kulit aset dari .glb-nya (koordinat engine: x kanan, y atas, z depan). Dipakai fungsi keluarga dan cek-isi.
import fs from 'node:fs';
import path from 'node:path';
const DIR = path.resolve(import.meta.dirname, '../../../assets/forma');
const kali = (A, B) => { const o = new Float64Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += A[k * 4 + r] * B[c * 4 + k]; return o; };
const matriks = n => { if (n.matrix) return n.matrix; const [x, y, z, w] = n.rotation || [0, 0, 0, 1], [a, b, c] = n.scale || [1, 1, 1], t = n.translation || [0, 0, 0]; return [(1 - 2 * (y * y + z * z)) * a, 2 * (x * y + z * w) * a, 2 * (x * z - y * w) * a, 0, 2 * (x * y - z * w) * b, (1 - 2 * (x * x + z * z)) * b, 2 * (y * z + x * w) * b, 0, 2 * (x * z + y * w) * c, 2 * (y * z - x * w) * c, (1 - 2 * (x * x + y * y)) * c, 0, ...t, 1]; };
/** simpul(kunci) → [{nm, bahan, T: Float64Array segitiga (9 angka per muka), mn, mx}] */
export function simpul(kunci) { const b = fs.readFileSync(path.join(DIR, kunci + '.glb')), n = b.readUInt32LE(12), j = JSON.parse(b.subarray(20, 20 + n).toString('utf8')), bin = b.subarray(28 + n), out = [];
  const baca = i => { const a = j.accessors[i], v = j.bufferViews[a.bufferView], u = { 5121: 1, 5123: 2, 5125: 4, 5126: 4 }[a.componentType], k = { SCALAR: 1, VEC3: 3 }[a.type], o = (v.byteOffset || 0) + (a.byteOffset || 0), lk = v.byteStride || u * k, r = new Float64Array(a.count * k); for (let q = 0; q < a.count; q++) for (let c = 0; c < k; c++) { const at = o + q * lk + c * u; r[q * k + c] = a.componentType === 5126 ? bin.readFloatLE(at) : u === 1 ? bin[at] : u === 2 ? bin.readUInt16LE(at) : bin.readUInt32LE(at); } return r; };
  const jalan = (i, M) => { const d = j.nodes[i], L = kali(M, matriks(d)); if (d.mesh !== undefined) for (const p of j.meshes[d.mesh].primitives) { const P = baca(p.attributes.POSITION), I = p.indices === undefined ? Array.from({ length: P.length / 3 }, (_, q) => q) : baca(p.indices), T = new Float64Array(I.length * 3), mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
      I.forEach((q, k) => { const [x, y, z] = [P[q * 3], P[q * 3 + 1], P[q * 3 + 2]]; for (let c = 0; c < 3; c++) { const v = L[c] * x + L[4 + c] * y + L[8 + c] * z + L[12 + c]; T[k * 3 + c] = v; mn[c] = Math.min(mn[c], v); mx[c] = Math.max(mx[c], v); } }); out.push({ nm: d.name || j.meshes[d.mesh].name || '', bahan: j.materials?.[p.material]?.name, T, mn, mx }); } (d.children || []).forEach(c => jalan(c, L)); };
  j.scenes[0].nodes.forEach(i => jalan(i, [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1])); return out; }
/** Ukur: kumpulan simpul yang dianggap kulit */
export class Ukur {
  constructor(kunci, S) { this.S = S || simpul(kunci); this.kunci = kunci; }
  pilih(pola) { const r = new RegExp(pola); return this.S.filter(s => r.test(s.nm)); }
  ada(pola) { return this.pilih(pola).length > 0; }
  kotak(pola) { const L = typeof pola === 'string' ? this.pilih(pola) : pola; if (!L.length) return null; const mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9]; L.forEach(s => { for (let c = 0; c < 3; c++) { mn[c] = Math.min(mn[c], s.mn[c]); mx[c] = Math.max(mx[c], s.mx[c]); } }); return { mn, mx, p: mn.map((v, c) => (v + mx[c]) / 2), u: mx.map((v, c) => v - mn[c]) }; }
  /** semua jarak tembus sinar dari titik o ke arah d (vektor satuan) terhadap simpul berpola, urut dari dekat */
  sinar(pola, o, d) { const H = []; for (const s of typeof pola === 'string' ? this.pilih(pola) : pola) { const T = s.T; for (let i = 0; i < T.length; i += 9) { const ax = T[i], ay = T[i + 1], az = T[i + 2], e1 = [T[i + 3] - ax, T[i + 4] - ay, T[i + 5] - az], e2 = [T[i + 6] - ax, T[i + 7] - ay, T[i + 8] - az], p = [d[1] * e2[2] - d[2] * e2[1], d[2] * e2[0] - d[0] * e2[2], d[0] * e2[1] - d[1] * e2[0]], det = e1[0] * p[0] + e1[1] * p[1] + e1[2] * p[2]; if (Math.abs(det) < 1e-12) continue; const t = [o[0] - ax, o[1] - ay, o[2] - az], u = (t[0] * p[0] + t[1] * p[1] + t[2] * p[2]) / det; if (u < 0 || u > 1) continue; const q = [t[1] * e1[2] - t[2] * e1[1], t[2] * e1[0] - t[0] * e1[2], t[0] * e1[1] - t[1] * e1[0]], v = (d[0] * q[0] + d[1] * q[1] + d[2] * q[2]) / det; if (v < 0 || u + v > 1) continue; const w = (e2[0] * q[0] + e2[1] * q[1] + e2[2] * q[2]) / det; if (w > 1e-6) H.push(w); } } return H.sort((a, b) => a - b); }
  /** setengah lebar terdalam (kulit terluar) di ketinggian y, letak z, dilihat dari luar */
  lebar(pola, y, z, sisi = 1) { const H = this.sinar(pola, [sisi * 50, y + 1.3e-4, z + 1.7e-4], [-sisi, 0, 0]); return H.length ? 50 - H[0] : 0; }
  atas(pola, x, z) { const H = this.sinar(pola, [x + 1.3e-4, 90, z + 1.7e-4], [0, -1, 0]); return H.length ? 90 - H[0] : null; }
  bawah(pola, x, z) { const H = this.sinar(pola, [x + 1.3e-4, -50, z + 1.7e-4], [0, 1, 0]); return H.length ? H[0] - 50 : null; }
}
export const bulat = (v, n = 3) => Array.isArray(v) ? v.map(q => bulat(q, n)) : typeof v === 'number' ? Math.round(v * 10 ** n) / 10 ** n : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, q]) => [k, bulat(q, n)])) : v;
