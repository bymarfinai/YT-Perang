// Alat pesawat patah untuk kit udara 063–077: membagi pesawat stok jadi beberapa keping, lalu tiap keping dipindah dan dimiringkan sendiri.
// Stoknya digambar ulang lewat ASET[kunci].buat(K) supaya tiap bagian masih bisa dipotong; berkas stok tidak disentuh.
import fs from 'node:fs';
import { gab, acak, pipa, deret, f, P } from './alat-cerita.mjs';
import { kump } from './alat-kokpit.mjs';
const RD = Math.PI / 180;
/** gerak keping: poros p, putar derajat [rx, ry, rz] (urut x, y, z), geser d. → { op: potongan skrip, titik: p => p sesudah digerakkan } */
export const gerakan = (p, [rx = 0, ry = 0, rz = 0] = [], d = [0, 0, 0]) => ({
  op: `move${P(...p.map(v => -v))} | rot${P(rx, ry, rz)} | move${P(...p.map((v, i) => v + d[i]))}`,
  titik: q => { let [x, y, z] = q.map((v, i) => v - p[i]); const u = (a, b, w) => [a * Math.cos(w * RD) - b * Math.sin(w * RD), a * Math.sin(w * RD) + b * Math.cos(w * RD)]; [y, z] = u(y, z, rx); [z, x] = u(z, x, ry); [x, y] = u(x, y, rz); return [x, y, z].map((v, i) => v + p[i] + d[i]); },
});
/** baca .forma aset stok jadi isi K yang masih bisa dipotong (untuk stok yang tidak punya ASET[kunci].buat). buang = regex nama yang dilewati; data = DATA kunci itu */
export function bacaStok(K, kunci, { buang = /^$/, data } = {}) {
  const tiga = t => [...t.matchAll(/\(([^)]*)\)/g)].map(m => m[1].split(',').map(Number));
  fs.readFileSync(new URL(`../../assets/forma/src/${kunci}.forma`, import.meta.url), 'utf8').split('\n').forEach(b => {
    const m = b.match(/^([a-zA-Z_0-9]+) = (.*)$/); if (!m) return; const [, nama, isi] = m;
    if (nama[0] === '_') return K.isi.push({ temp: b }); if (buang.test(nama)) return;
    const i = isi.lastIndexOf(' | mat('), ulang = isi.startsWith('inst('); if (i < 0) throw new Error('tanpa mat: ' + nama);
    if (!ulang) return K.isi.push({ nama: K.unik(nama), bentuk: isi.slice(0, i), bahan: isi.slice(i + 3) });
    const e = isi.slice(i).match(/^ \| (mat\(.*?metallic=[\d.]+[^)]*\)), at=\[(.*?)\](?:, rot=\[(.*?)\])?, name=/); if (!e) throw new Error('inst aneh: ' + nama);
    const titik = tiga(e[2]), r = e[3] && tiga(e[3]); K.isi.push({ nama: K.unik(nama), bentuk: isi.slice(5, i), bahan: e[1], titik, putar: r && titik.map((_, k) => r[k % r.length]) });
  });
  if (data) for (const q of ['poros', 'gerak', 'anak', 'titik']) K[q] = { ...K[q], ...structuredClone(data[q] || {}) };
}
/** rentang angka penampang loft (untuk tahu bagian itu sampai mana) */
export const rentangLoft = b => { const L = [...b.matchAll(/\((-?[\d.]+),\[\(/g)].map(m => +m[1]); return [Math.min(...L), Math.max(...L)]; };
/** bidang robek bergerigi: badan padat di sisi `arah` dari letak `di` pada sumbu 'x' atau 'y'. Dipakai cut() untuk satu keping dan intersect() untuk keping lain */
export function bidangRobek(sumbu, di, arah, { benih = 1, gerigi = .12, lebar = 3, z0 = -1, z1 = 6, n = 15, tingkat = 26 } = {}) {
  const R = acak(benih * 41), jauh = di + arah * 20;
  return `loft([${deret(z0, z1, tingkat).map(z => { const tepi = deret(-lebar, lebar, n).map(a => [di + (R() - .5) * 2 * gerigi, a + (R() - .5) * lebar / n * .5]); const T = [[jauh, -lebar - .013], ...tepi, [jauh, lebar + .017]].map(([a, b]) => (sumbu === 'y' ? [b, a] : [a, b])); const luas = T.reduce((s, q, i) => { const w = T[(i + 1) % T.length]; return s + q[0] * w[1] - w[0] * q[1]; }, 0); return `(${f(z)},[${(luas < 0 ? T.reverse() : T).map(q => `(${q.map(f).join(',')})`).join(',')}])`; }).join(',')}])`;
}
/** bagi isi K. keping = { id: { gerak, pilih: (q, pusat) => false | true | ' | cut(…)' } }; bagian boleh masuk ke lebih dari satu keping. q.kp = id memaksa satu keping.
    tetap = regex part yang tetap boleh bergerak (sisanya jadi benda mati, awalan r_ dibuang) */
export function pecahKeping(K, keping, { tetap = /^$/ } = {}) {
  const lama = K.isi; K.isi = lama.filter(q => q.temp); K.nama = new Map();
  lama.filter(q => !q.temp).forEach(q => Object.entries(keping).forEach(([id, { gerak, pilih }]) => {
    if (q.kp && q.kp !== id) return;
    const nama = (tetap.test(q.nama) ? q.nama : q.nama.replace(/^r_[a-z0-9]+_/, '')) + (q.kp || tetap.test(q.nama) ? '' : `_${id}`), op = gerak ? ` | ${gerak.op}` : '';
    if (q.titik) { const B = q.titik.map((p, i) => [p, i]).filter(([p]) => q.kp || pilih(q, p) === true).map(([p, i]) => `${q.bentuk}${q.putar ? ` | rot${P(...q.putar[i])}` : ''} | move${P(...p)}${op}`); if (B.length) K.add(nama, kump(B), q.bahan); return; }
    const r = q.kp ? true : pilih(q, null); if (!r) return;
    K.add(nama, `${r === true ? q.bentuk : `(${q.bentuk})${r}`}${op}`, q.bahan);
  }));
}
/** serpihan pelat melengkung keluar di sepanjang tepi robek. cincin(a, luar) → titik di tepi (a derajat); sumbu = arah robek [x, y, z]; pusat = tengah lubang */
export function pelatRobek(cincin, sumbu, pusat, { a0 = 0, a1 = 360, n = 16, panjang = .22, buka = .5, benih = 1, tebal = .008, boleh = 1 } = {}) {
  const R = acak(benih * 59), L = [];
  for (let i = 0; i < n; i++) {
    if (R() > boleh) continue;
    const w = (a1 - a0) / n, a = a0 + w * (i + .5 + (R() - .5) * .5), l = panjang * (.45 + .9 * R()), b = buka * (.1 + 1.1 * R()), T = [-.55, 0, .55].map(k => cincin(a + k * w * (.75 + .5 * R())));
    const luar = T[1].map((v, j) => v - pusat[j]), dot = luar.reduce((s, v, j) => s + v * sumbu[j], 0), N0 = luar.map((v, j) => v - dot * sumbu[j]), p = Math.hypot(...N0) || 1, N = N0.map(v => v / p);
    const baris = [0, .35, .7, 1].map((t, k) => T.map((q, m) => { const kecil = 1 - .72 * t * (.7 + .6 * R()), c = T[1]; return q.map((v, j) => c[j] + (v - c[j]) * Math.max(.12, kecil) + sumbu[j] * l * (t - .3 * b * t * t) + N[j] * l * b * t * t - (k === 0 ? sumbu[j] * .05 : 0)); }));
    L.push(`sheet([${baris.map(B => `[${B.map(q => P(...q)).join(',')}]`).join(',')}], t=${tebal})`);
  }
  return kump(L);
}
/** selubung kusut yang menghubungkan dua cincin sesudah kepingnya digerakkan: A(a), B(a) → titik; pusat dipakai untuk arah kerutan */
export function selubungKusut(A, B, { n = 7, seg = 48, kerut = .035, benih = 1, tebal = .012, a0 = -87, a1 = 267 } = {}) {   // celah kecil di bawah: cincin yang menutup penuh dianggap menembus dirinya
  const R = acak(benih * 67), fase = deret(0, 1, n).map(() => R() * 6.28), rata = F => deret(0, 330, 12).map(F).reduce((s, q) => s.map((v, i) => v + q[i] / 12), [0, 0, 0]), ca = rata(A), cb = rata(B);
  return `sheet([${deret(0, 1, n).map((t, i) => `[${deret(a0, a1, seg).map(a => { const p = A(a), q = B(a), c = ca.map((v, j) => v + (cb[j] - v) * t), m = p.map((v, j) => v + (q[j] - v) * t), u = m.map((v, j) => v - c[j]), l = Math.hypot(...u) || 1, ujung = i === 0 || i === n - 1 ? 0 : 1, k = ujung * kerut * ((i % 2 ? 1 : -1) * (.7 + .3 * Math.sin(a * RD * 3 + fase[i])) + .5 * Math.sin(a * RD * 5 + fase[i])); return P(...m.map((v, j) => v + (u[j] / l) * k)); }).join(',')}]`).join(',')}], t=${tebal})`;
}
export { kump, gab, pipa };
