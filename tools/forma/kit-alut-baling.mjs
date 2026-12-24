// Kit alutsista: pesawat baling-baling. Berkas ini = alat keluarga pesawat + pesawat Perang Dunia I, balon, kapal udara.
// Lanjutannya: kit-alut-baling-2 (pemburu PD II) · -3 (serang & pengebom PD II) · -4 (angkut, latih, serang ringan) · -5 (interior).
// Pakai: node tools/forma/kit-alut-baling.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci> → ringkas-glb.mjs
//
// KONTRAK
//   Sculta: x kanan, y ke belakang (HIDUNG di −y), z atas, meter. Engine: (x, z, −y), hidung di +z.
//   SIKAP: pesawat beroda ekor dibuat MENDATAR (sikap terbang), roda utama menapak z = 0, roda ekor masih di udara. Sebab: poros part di forma.js selalu
//   lurus sumbu aset; kalau kemiringan dipanggang ke geometri, baling-baling oleng saat berputar. Untuk pesawat yang parkir di tanah pakai DATA.sikap:
//     [a, y, z]: aktor.rotation.x = a; aktor.position.set(0, y − y·cos a + z·sin a, z − y·sin a − z·cos a)   (putar di poros roda utama; awak anak aktor ikut)
//   Tanpa `sikap` = beroda hidung, sudah berdiri benar.
//   PART: baling-baling `baling`/`baling1…` (z, berputar terus) · kemudi `kemudi` (y) · `elevl elevr` (x) · guling `aill ailr` (x, berlawanan) · `kanopi`
//   · senapan putar `mg…`/kubah `kubah…` (y) · pintu ruang bom `pintubom…` (z) · roda fl fr (utama), rc (ekor), fc (hidung) (x).
import fs from 'node:fs';
import { Rakit, badan, cangkang, penampang, baling, rudal, deret, lingkar, kotak, silinder, bubut, bubutY, bubutX, pipa, bola, prismaX, prismaZ, prismaY, loftZ, loftY, loftX, titik3,
  DUA, CAT, HITAM, BENING, KANVAS, KULIT, KAYU, KROM, KARET, SENJATA, BESI, LAMPU, LAMPU_MERAH, M, hex, f, P, pts2, tulis } from './alat-perang.mjs';
export * from './alat-perang.mjs';

const pipaH = (t, r, s = 5) => `tube(${titik3(t)}, r=${f(r)}, segs=${s})`;
/* =====================================================================================================
   1. BADAN: bentuk memanjang yang bisa ditanya letak permukaannya
   ===================================================================================================== */
const DEG = 180 / Math.PI;
const sup = (v, e) => Math.sign(v) * Math.abs(v) ** (2 / e);
/** st seperti badan(): [[y, a, ta, tb, zc, ea, eb], …] hidung → ekor. .solid = loft; .titik(y, sudut°, lebih) di permukaan (0 = kanan, 90 = atas) */
export class Bentuk {
  constructor(st, { n = 4, seg = 26, xc = 0 } = {}) {
    this.st = st.map(s => [s[0], s[1], s[2], s[3] ?? s[2], s[4] ?? 0, s[5] ?? 2, s[6] ?? s[5] ?? 2]);
    Object.assign(this, { n, seg, xc });
    const L = this.st, m = L.slice(1).map((s, i) => s.map((v, j) => (v - L[i][j]) / (s[0] - L[i][0])));
    this.g = L.map((s, i) => s.map((_, j) => {
      const a = m[i - 1]?.[j], b = m[i]?.[j];
      return a === undefined ? b : b === undefined ? a : a * b <= 0 ? 0 : (2 * a * b) / (a + b);
    }));
  }
  /** stasiun halus yang sudah ditipiskan: ruas lurus tidak dibagi-bagi percuma (galat < 0,4% lebar badan) */
  get halusSt() {
    const L = this.st, H = []; for (let i = 1; i < L.length; i++) for (let k = i > 1 ? 1 : 0; k <= this.n; k++) H.push(this.di(L[i - 1][0] + ((L[i][0] - L[i - 1][0]) * k) / this.n));
    const tol = Math.max(...L.map(s => s[1])) * .006, simpan = new Set([0, H.length - 1]), bobot = [0, 1, 1, 1, 1, .05, .05];
    (function bagi(a, b) { let m = 0, im = -1; for (let i = a + 1; i < b; i++) { const u = (H[i][0] - H[a][0]) / (H[b][0] - H[a][0]); for (let j = 1; j < 7; j++) { const e = Math.abs(H[i][j] - H[a][j] - (H[b][j] - H[a][j]) * u) * bobot[j]; if (e > m) { m = e; im = i; } } } if (m > tol) { simpan.add(im); bagi(a, im); bagi(im, b); } })(0, H.length - 1);
    return H.filter((_, i) => simpan.has(i));
  }
  get solid() { return badan(this.n > 1 ? this.halusSt : this.st, { n: 1, seg: this.seg, xc: this.xc }); }
  di(y) {
    const L = this.st, i = Math.max(0, Math.min(L.length - 2, L.findIndex(s => s[0] > y) - 1 + (y >= L.at(-1)[0] ? L.length : 0)));
    const h = L[i + 1][0] - L[i][0], t = Math.max(0, Math.min(1, (y - L[i][0]) / h)), t2 = t * t, t3 = t2 * t;
    if (this.n === 1) return L[i].map((v, j) => v + (L[i + 1][j] - v) * t);
    return L[i].map((v, j) => (2 * t3 - 3 * t2 + 1) * v + (t3 - 2 * t2 + t) * h * this.g[i][j] + (-2 * t3 + 3 * t2) * L[i + 1][j] + (t3 - t2) * h * this.g[i + 1][j]);
  }
  titik(y, d, lebih = 0) {
    const [, a, ta, tb, zc, ea, eb] = this.di(y), t = d / DEG, c = Math.cos(t), s = Math.sin(t), e = s >= 0 ? ea : eb;
    return [this.xc + (a + lebih) * sup(c, e), y, zc + ((s >= 0 ? ta : tb) + lebih) * sup(s, e)];
  }
  atas(y) { const q = this.di(y); return q[4] + q[2]; }
  bawah(y) { const q = this.di(y); return q[4] - q[3]; }
  /** z permukaan atas pada jarak x dari tengah */
  zDi(y, x) { const [, a, ta, , zc, ea] = this.di(y), u = Math.min(1, Math.abs(x - this.xc) / a); return zc + ta * (1 - u ** ea) ** (1 / ea); }
  /** sudut (derajat) di permukaan sisi kanan yang tingginya z */
  sudutDi(y, z) { let a = -90, b = 90; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; this.titik(y, m)[2] < z ? a = m : b = m; } return (a + b) / 2; }
  /** arah normal di penampang (derajat dari +x) dan kemiringan memanjang */
  normal(y, d) {
    const p = this.titik(y, d - 1.5), q = this.titik(y, d + 1.5), u = this.titik(y - .05, d), v = this.titik(y + .05, d);
    const nx = q[2] - p[2], nz = -(q[0] - p[0]), L = Math.hypot(nx, nz) || 1;
    return { phi: Math.atan2(nz, nx) * DEG, yaw: -Math.atan(((v[0] - u[0]) * nx + (v[2] - u[2]) * nz) / L / .1) * DEG };
  }
  /** potongan stasiun antara ya dan yb (untuk kaca, gelang) */
  potong(ya, yb, lebih = 0) {
    const Y = [ya, ...this.st.map(s => s[0]).filter(y => y > ya + .02 && y < yb - .02), yb], halus = [];
    Y.forEach((y, i) => { if (i) halus.push((Y[i - 1] + y) / 2); halus.push(y); });
    return halus.map(y => { const q = this.di(y); return [y, q[1] + lebih, q[2] + lebih, q[3] + lebih, q[4], q[5], q[6]]; });
  }
}
/** pelat kecil menempel mengikuti kulit: d = panjang (y), w = tinggi/keliling, t = tebal; bulat = piringan */
export function tempel(B, y, d, [pj, w, t], { bulat = 0, tanam = .3, putar = 0 } = {}) {
  const { phi, yaw } = B.normal(y, d), p = B.titik(y, d);
  return `${bulat ? `cyl(${f(w / 2)},${f(t)},segs=16,axis=x)${pj !== w ? ` | scale(1,${f(pj / w)},1)` : ''}` : `box${P(t, pj, w)}`} | move(${f(t * (.5 - tanam))},0,0)${putar ? ` | rot(${f(putar)},0,0)` : ''} | rot(0,0,${f(yaw)}) | rot(0,${f(-phi)},0) | move${P(...p)}`;
}
/** garis panel keliling di y; tebal .02 */
export const gelang = (B, y, lebih = .004, l = .018) => badan(B.potong(y - l / 2, y + l / 2, lebih).filter((_, i, a) => i === 0 || i === a.length - 1), { n: 1, seg: B.seg, xc: B.xc });
/** garis panel memanjang di sudut d dari ya ke yb */
export const garisBadan = (B, d, ya, yb, r = .007, n = 7) => pipaH(deret(ya, yb, n).map(y => B.titik(y, d, r * .1)), r, 4);

/* =====================================================================================================
   2. KULIT & KAMUFLASE
   ===================================================================================================== */
const dalamPoli = ([x, y], p) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < ((p[j][0] - p[i][0]) * (y - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
/** pita kamuflase bergelombang melintang: di y, selebar w, miring k (dy/dx), ombak o; → poligon denah [[x,y],…] */
export const pitaKamu = (y, w, k = 0, o = .25, fase = 0, xm = 9, pj = 2.6) => {
  const X = deret(-xm, xm, Math.max(9, Math.round(xm * 2 / (pj / 5)))), g = x => o * (Math.sin((x * 6.283) / pj + fase) + .45 * Math.sin((x * 14.3) / pj + fase * 2.1));
  return [...X.map(x => [x, y + k * x + g(x) - w / 2]), ...X.slice().reverse().map(x => [x, y + k * x + g(x + .7) + w / 2 + o * .3 * Math.cos(x * 3 + fase)])];
};
/** bercak lonjong (kamuflase bercak) */
export const bercak = (x, y, a, b, fase = 0, n = 14) => lingkar(n, 1, (c, s, t) => [x + a * c * (1 + .16 * Math.sin(3 * t + fase)), y + b * s * (1 + .16 * Math.cos(2 * t + fase))]);
/** tambah satu benda bercat; kamu = [{ bahan, poli: [[x,y]…][] }] memotong warna dari atas; contoh = titik denah untuk melihat bercak mana yang kena */
function bercat(K, nama, solid, bahan, kamu, contoh) {
  if (!kamu?.length) return K.add(nama, solid, bahan);
  const kena = [];
  for (const z of kamu) for (const p of z.poli) { const n = contoh.filter(q => dalamPoli(q, p) && !kena.some(([o]) => dalamPoli(q, o))).length; if (n === contoh.length) return K.add(nama, solid, z.bahan); if (n) kena.push([p, z.bahan]); }
  if (!kena.length) return K.add(nama, solid, bahan);
  const t = K.unik('s_' + nama); K.temp(t, solid);
  const iris = kena.map(([p]) => prismaZ(p, -2, 30));
  const utuh = contoh.every(q => kena.some(([p]) => dalamPoli(q, p)));      // seluruhnya tertutup bercak: warna dasar tidak bersisa
  if (!utuh) K.add(nama, `_${t}${iris.map(p => ` | cut(${p})`).join('')}`, bahan);
  kena.forEach(([, b], i) => K.add(nama + '_kamu', `_${t}${utuh && i === kena.length - 1 ? '' : ` | intersect(${iris[i]})`}${iris.slice(0, i).map(p => ` | cut(${p})`).join('')}`, b));
}
/** Kulit badan pesawat. o: bahan, bawah: { bahan, k } (garis cat perut: 0 = tengah, 1 = dasar), kamu, lubang: [solid…], panel: [y…], garis: [[sudut, ya, yb]…], panelBahan, zona: [{ bahan, potong }] */
export function kulitBadan(K, nama, B, { bahan, bawah, kamu, lubang = [], panel = [], garis = [], panelBahan = CAT('#4b4d48', .7), zona = [] } = {}) {
  K.temp(nama, B.solid + [...(K.lubang || []), ...lubang].map(q => ` | cut(${q})`).join(''));
  let sisa = '_' + nama;
  const y0 = B.st[0][0], y1 = B.st.at(-1)[0];
  zona.forEach((z, i) => { K.add(`${nama}_z${i}`, `${sisa} | intersect(${z.potong})`, z.bahan); sisa += ` | cut(${z.potong})`; });
  if (bawah) {
    const Y = deret(y0 - .05, y1 + .05, 26), garisCat = y => { const q = B.di(Math.max(y0, Math.min(y1, y))); return q[4] - q[3] * (typeof bawah.k === 'function' ? bawah.k(y) : bawah.k ?? .35); };
    const lebar = Math.max(...B.st.map(s => s[1])) + 1, pr = prismaX([...Y.map(y => [y, -3]), ...Y.slice().reverse().map(y => [y, garisCat(y)])], B.xc - lebar, B.xc + lebar);
    K.add(nama + '_perut', `${sisa} | intersect(${pr})`, bawah.bahan);
    sisa += ` | cut(${pr})`;
  }
  const contoh = deret(y0 + .1, y1 - .1, 24).flatMap(y => { const a = B.di(y)[1]; return [-.9, -.45, 0, .45, .9].map(u => [B.xc + u * a, y]); });
  bercat(K, nama, sisa, bahan, kamu, contoh);
  panel.forEach((y, i) => K.add(`${nama}_panel${i}`, gelang(B, y) + (K.lubang || []).map(q => ` | cut(${q})`).join(''), panelBahan));
  garis.forEach(([d, a, b], i) => K.add(`${nama}_garis${i}`, garisBadan(B, d, a, b) + (Math.abs(d) < 90 ? ` | add(${garisBadan(B, 180 - d, a, b)})` : ''), panelBahan));
}

/* =====================================================================================================
   3. SAYAP, EKOR, KEMUDI
   ===================================================================================================== */
const jepit = (v, a, b) => Math.max(a, Math.min(b, v));
const tebalAir = u => 5 * (.2969 * Math.sqrt(u) - .126 * u - .3516 * u * u + .2843 * u ** 3 - .1036 * u ** 4);
/** irisan sayap [y, z] (atau setengahnya) antara u0..u1 panjang chord. bagian: 'penuh' | 'atas' | 'bawah' */
function irisan([, y, c, z = 0, t = .12, m = .02, p = 0], u0, u1, bagian, n) {
  const r = p / DEG, U = Array.from({ length: n + 1 }, (_, i) => u0 + (u1 - u0) * (u0 ? i / n : 1 - Math.cos((Math.PI * i) / n / 2)));
  const med = u => 4 * m * u * (1 - u), tb = u => t * tebalAir(u) + (u * .003) / Math.max(c, .05);
  const put = (u, w) => [y + c * (.25 + (u - .25) * Math.cos(r) + w * Math.sin(r)), z + c * (w * Math.cos(r) - (u - .25) * Math.sin(r))];
  const A = U.map(u => put(u, med(u) + tb(u))), B = U.map(u => put(u, med(u) - tb(u))), C = U.map(u => put(u, med(u)));
  const [x, w] = bagian === 'atas' ? [C, A] : bagian === 'bawah' ? [B, C] : [B, A];
  return [...x, ...w.slice(u0 ? 0 : 1).reverse()];
}
const selaSt = (st, x) => { let i = st.findIndex(s => s[0] >= x); if (i < 1) i = i < 0 ? st.length - 1 : 1; const a = st[i - 1], b = st[i], t = (x - a[0]) / (b[0] - a[0]); return Array.from({ length: 7 }, (_, j) => { const d = [0, 0, 0, 0, .12, .02, 0][j]; return (a[j] ?? d) + ((b[j] ?? d) - (a[j] ?? d)) * t; }); };
/** ujung sayap membulat: tambah stasiun yang memendek sepanjang L ke luar; g = bagian mundurnya tepi depan (0 = tepi depan lurus, 1 = tepi belakang lurus) */
export function ujungBulat(st, L, g = .5, n = 5) {
  const a = st.at(-1).slice(), b = st.at(-2) || a, mz = a[0] === b[0] ? 0 : ((a[3] ?? 0) - (b[3] ?? 0)) / (a[0] - b[0]);
  while (a.length < 7) a.push([0, 0, 0, 0, .12, .02, 0][a.length]);
  return [...st, ...Array.from({ length: n }, (_, i) => { const t = ((i + 1) / n) * 1.5, c = a[2] * Math.cos(t) ** .85; return [a[0] + L * Math.sin(t), a[1] + (a[2] - c) * g, c, a[3] + mz * L * Math.sin(t), a[4], a[5], a[6]]; })];
}
/** sayap lonjong (elips): akar x0, setengah bentang b, chord tengah c0, garis seperempat yq, g = bagian chord di depan yq, dih = tan dihedral */
export const elips = (x0, b, c0, yq, { g = .3, z = 0, dih = .1, t0 = .13, t1 = .08, m = .02, n = 8, pangkat = .5 } = {}) => Array.from({ length: n }, (_, i) => {
  const x = i === n - 1 ? b * .997 : x0 + (b - x0) * Math.sin(((i / (n - 1)) * Math.PI) / 2), c = Math.max(c0 * (1 - (x / b) ** 2) ** pangkat, .12), u = x / b;
  return [x, yq - g * c, c, z + dih * x, t0 + (t1 - t0) * u, m, 0];
});
/** Satu bidang (sayap/stabilo) di sisi s, dengan kemudi berengsel. st = [[|x|, yTepiDepan, chord, z, tebal, camber, puntir]…] akar → ujung.
 *  o: atas, bawah (bahan), kamu, kontrol: [{ id, x0, x1, u: pecahan chord | [yAwal, yAkhir], tetap, bahan }], rusuk: [x…] (sayap berlapis kain), n */
export function bidang(K, nama, s, st, { atas, bawah = atas, kamu, kontrol = [], rusuk = [], rusukBahan, n = 7, celah = .012 } = {}) {
  const uDi = (k, q) => (Array.isArray(k.u) ? jepit((k.u[0] + ((k.u[1] - k.u[0]) * (q[0] - k.x0)) / (k.x1 - k.x0) - q[1]) / q[2], .45, .9) : k.u);
  const batas = [st[0][0], ...kontrol.flatMap(k => [k.x0, k.x1]), st.at(-1)[0]].sort((a, b) => a - b).filter((x, i, a) => !i || x - a[i - 1] > .004), XS = st.map(q => q[0]);
  const solid = (Q, u0, u1, bag) => loftX(Q.map(q => [s * q[0], irisan(q, u0(q), u1(q), bag, n)]));
  const nol = () => 0, satu = () => 1, contoh = (Q, a, b) => Q.flatMap((q, i) => (i ? [q, selaSt(Q, (q[0] + Q[i - 1][0]) / 2)] : [q])).flatMap(q => [.03, .25, .5, .75, .97].map(u => [s * q[0], q[1] + q[2] * (a(q) + (b(q) - a(q)) * u)]));
  // badan sayap per ruas: di ruas berkemudi tepi belakangnya terpotong di garis engsel
  batas.slice(1).forEach((x1, i) => {
    const x0 = batas[i], k = kontrol.find(k => k.x0 <= x0 + .004 && k.x1 >= x1 - .004), Q = [x0, ...XS.filter(x => x > x0 + .01 && x < x1 - .01), x1].map(x => selaSt(st, x)), uw = k ? q => uDi(k, q) : satu;
    bercat(K, `${nama}_atas`, solid(Q, nol, uw, 'atas'), atas, kamu, contoh(Q, nol, uw));
    K.add(`${nama}_bawah`, solid(Q, nol, uw, 'bawah'), bawah);
  });
  for (const k of kontrol) {
    const R = [k.x0 + .012, ...XS.filter(x => x > k.x0 + .03 && x < k.x1 - .03), k.x1 - .012].map(x => selaSt(st, x)), a = q => uDi(k, q) + celah / q[2];
    const nm = k.tetap ? `${nama}_${k.id}` : `r_${k.id}_${nama}`;
    bercat(K, nm + '_atas', solid(R, a, satu, 'atas'), k.bahan ?? atas, k.bahan ? null : kamu, contoh(R, a, satu));
    K.add(nm + '_bawah', solid(R, a, satu, 'bawah'), k.bahan ?? bawah);
    if (!k.tetap) { const q = selaSt(st, (k.x0 + k.x1) / 2), u = uDi(k, q); K.poros[k.id] = [s * q[0], q[3], -(q[1] + u * q[2])]; }
  }
  rusuk.forEach(x => { const q = selaSt(st, x), k = kontrol.find(k => x >= k.x0 && x <= k.x1), u1 = k ? uDi(k, q) - .01 : .985, w = [...q]; w[4] = q[4] + .012 / q[2] * 1.0; K.add(nama + '_rusuk', loftX([[s * x - .014, irisan(w, 0, u1, 'penuh', 5)], [s * x + .014, irisan(w, 0, u1, 'penuh', 5)]]), rusukBahan ?? atas); });
}
/** Sirip tegak + kemudi. st = [[z, yTepiDepan, chord, x, tebal]…] bawah → atas. kemudi: { id, z0, z1, u, bahan, tetap } */
export function siripTegak(K, nama, st, { bahan, kamu, kemudi, n = 7, celah = .014 } = {}) {
  const S = st.map(([z, y, c, x = 0, t = .09]) => [z, y, c, x, t, 0, 0]), k = kemudi && { x0: kemudi.z0 ?? S[0][0], x1: kemudi.z1 ?? S.at(-1)[0], u: kemudi.u };
  const uDi = q => (Array.isArray(k.u) ? jepit((k.u[0] + ((k.u[1] - k.u[0]) * (q[0] - k.x0)) / (k.x1 - k.x0) - q[1]) / q[2], .08, .93) : k.u);
  const solid = (Q, a, b) => loftZ(Q.map(q => [q[0], irisan([0, q[1], q[2], 0, q[4], 0, 0], a(q), b(q), 'penuh', n).map(([y, w]) => [q[3] + w, y])]));
  const contoh = (Q, a, b) => Q.flatMap(q => [.02, .3, .6, .98].map(u => [q[3], q[1] + q[2] * (a(q) + (b(q) - a(q)) * u)])), ZS = S.map(q => q[0]);
  const batas = [ZS[0], ...(k ? [k.x0, k.x1] : []), ZS.at(-1)].sort((a, b) => a - b).filter((x, i, a) => !i || x - a[i - 1] > .004);
  batas.slice(1).forEach((x1, i) => {
    const x0 = batas[i], di = k && k.x0 <= x0 + .004 && k.x1 >= x1 - .004, Q = [x0, ...ZS.filter(x => x > x0 + .01 && x < x1 - .01), x1].map(x => selaSt(S, x)), uw = di ? uDi : () => 1;
    bercat(K, nama, solid(Q, () => 0, uw), bahan, kamu, contoh(Q, () => 0, uw));
  });
  if (k) {
    const R = [k.x0 + .012, ...ZS.filter(x => x > k.x0 + .03 && x < k.x1 - .03), k.x1 - .004].map(x => selaSt(S, x)), a = q => uDi(q) + celah / q[2], id = kemudi.id ?? 'kemudi';
    bercat(K, kemudi.tetap ? nama + '_kemudi' : `r_${id}_${nama}`, solid(R, a, () => 1), kemudi.bahan ?? bahan, kemudi.bahan ? null : kamu, contoh(R, a, () => 1));
    if (!kemudi.tetap) { const q = selaSt(S, (k.x0 + k.x1) / 2); K.poros[id] = [q[3], q[0], -(q[1] + uDi(q) * q[2])]; K.gerak[id] = ['y', -.4, .4]; }
  }
}
/** sayap utama dua sisi: aileron `aill/ailr` + flap; ail, flap = [x0, x1, u] */
export function sayapUtama(K, nama, st, { ail, flap, sisi = DUA, ...o } = {}) {
  sisi.forEach(([s, n]) => {
    bidang(K, `${nama}_${n}`, s, st, { ...o, kontrol: [...(ail ? [{ id: 'ail' + n, x0: ail[0], x1: ail[1], u: ail[2], bahan: o.ailBahan }] : []), ...(flap ? [].concat(Array.isArray(flap[0]) ? flap : [flap]).map((q, i) => ({ id: 'flap' + i, x0: q[0], x1: q[1], u: q[2], tetap: 1 })) : [])] });
    if (ail) K.gerak['ail' + n] = ['x', -.3 * s, .3 * s];
  });
}
/** stabilo dua sisi + elevator elevl/elevr */
export function stabilo(K, st, { elev, sisi = DUA, nama = 'stabilo', n: nn = 5, ...o } = {}) {
  sisi.forEach(([s, n]) => {
    bidang(K, `${nama}_${n}`, s, st, { ...o, n: nn, kontrol: elev ? [{ id: 'elev' + n, x0: elev[0], x1: elev[1], u: elev[2], bahan: o.elevBahan }] : [] });
    if (elev) K.gerak['elev' + n] = ['x', -.35, .35];
  });
}
/** tiang sayap bertepi licin dari a ke b (hampir tegak); c = panjang (y), t = tebal */
export const tiangLicin = (a, b, c = .11, t = .035) => { const [p, q] = a[2] < b[2] ? [a, b] : [b, a], o = ([x, y, z]) => [z, lingkar(10, 1, (u, v) => [x + (t / 2) * u, y + (c / 2) * v])]; return loftZ([o(p), o(q)]); };
export const kawat = (...L) => L.map(([a, b]) => pipa([a, b], .008)).map((q, i) => (i ? `add(${q})` : q)).join(' | ');

/* =====================================================================================================
   4. KOKPIT & KANOPI
   ===================================================================================================== */
export const DALAM = { hijau: CAT('#66714a', .75), abu: CAT('#7d8480', .75), kayu: M('planks', hex('#9a7448'), .85), biru: CAT('#5f7f80', .75), hitam: CAT('#33363a', .75) };
/** Lubang kokpit + isi. y = titik duduk pilot (tengah jok), w = setengah lebar lubang, z = permukaan jok, depan/belakang = jangkauan lubang dari y,
 *  lantai = jarak lantai di bawah jok, bahan dinding dalam. Dipanggil SEBELUM kulitBadan. Setiap panggilan = satu kursi */
export function kokpit(K, B, { y, w = .3, z, depan = .85, belakang = .35, lantai = .3, bahan = DALAM.hijau, jok = KULIT, peran = 'pilot', panel = true, tongkat = 'batang', hadap = 0, lubang = true, sandar = .62, kaki, bidik = false, e = 3, dx = 0 } = {}) {
  const zl = z - lantai, za = Math.max(...deret(y - depan, y + belakang, 5).map(q => B.atas(q))) + .35, ya = y - depan, yb = y + belakang, h = d => [[ya + d, w * .86 - d], [ya + .2, w - d], [yb - .15, w - d], [yb - d, w * .88 - d]].map(([yy, a]) => [yy, B.xc + 0, a, yy]);
  if (lubang) {
    const zc = (zl + za) / 2, t = (za - zl) / 2, st = d => h(d).map(([yy, , a]) => [yy, a, t, t - d, zc, 5, e]);
    (K.lubang ||= []).push(badan(st(0), { n: 1, seg: 24, xc: B.xc }));
    // pelapis dinding dalam setinggi pinggang
    const at = Math.min(B.zDi(ya + .1, w * .8), B.zDi(yb - .05, w * .8), B.zDi(y, w)) - .03;
    K.add('kokpit_dinding', `${badan(st(-.004), { n: 1, seg: 16, xc: B.xc })} | cut(${badan(st(.014).map(q => [...q.slice(0, 2), q[2], q[3], q[4] + .002, q[5], q[6]]), { n: 1, seg: 16, xc: B.xc })}) | cut(${kotak(2, 4, 3, B.xc, y, at + 1.5)})`, bahan);
  }
  const X = B.xc + dx, XP = B.xc, R = q => (hadap ? `${q} | move${P(-X, -y, 0)} | rot(0,0,${hadap}) | move${P(X, y, 0)}` : q);
  const lb = Math.min(w * 1.45, .46), jd = Math.min(.4, belakang + .12);
  K.add('jok', R(`${kotak(lb, jd, .1, X, y - .02, z - .05, .025)} | add(${kotak(lb * .96, .08, sandar, X, y + jd / 2 - .02, z + sandar / 2 - .06, .025, [-9, 0, 0])})`), jok);
  K.add('jok_bak', R(`${kotak(lb + .04, jd + .04, .05, X, y - .02, z - .115, .015)} | add(${kotak(lb + .05, .025, sandar + .04, X, y + jd / 2 + .03, z + sandar / 2 - .06, .008, [-9, 0, 0])}) | add(${kotak(.05, .05, Math.max(.05, lantai - .13), X - lb * .4, y, zl + (lantai - .13) / 2)}) | add(${kotak(.05, .05, Math.max(.05, lantai - .13), X + lb * .4, y, zl + (lantai - .13) / 2)})`), bahan);
  K.add('sabuk', R([-1, 1].map(s => kotak(.045, .014, sandar * .85, X + s * lb * .26, y + jd / 2 - .075, z + sandar * .44, 0, [-9, 0, 0])).join(' | add(') + ')'), KANVAS);
  if (panel) {
    const yp = y - Math.min(depan - .13, .72), zp = Math.min(z + .5, B.zDi(Math.min(yp + .05, y), w * .55) + .02), hp = .3, wp = w * 1.7;
    K.add('panel', R(`${prismaY([[XP - wp / 2, zp - hp], [XP + wp / 2, zp - hp], [XP + wp / 2, zp - .05], [XP + wp * .32, zp + .03], [XP - wp * .32, zp + .03], [XP - wp / 2, zp - .05]], yp - .03, yp + .01)}`), CAT('#2d2f31', .7));
    const jam = [[-.33, -.07], [-.11, -.05], [.11, -.05], [.33, -.07], [-.33, -.2], [-.11, -.19], [.11, -.19], [.33, -.2]].map(([a, b]) => [XP + a * wp, yp + .014, zp + b]);
    if (!hadap) { K.ulang('jam', silinder(.043 * Math.min(1, wp / .5), .012, 0, 0, 0, 'y', 14), jam, M('plaster', hex('#dcd8c4'), .6)); K.ulang('jam_muka', silinder(.036 * Math.min(1, wp / .5), .016, 0, 0, 0, 'y', 14), jam, HITAM); K.ulang('jarum', kotak(.006, .02, .034, 0, 0, .008, 0, [0, 35, 0]), jam, M('paint', hex('#e8e2c8'), .6)); }
    if (bidik) K.add('bidik', `${kotak(.09, .1, .07, X, yp + .02, zp + .06, .015)} | add(${kotak(.07, .008, .08, X, yp + .02, zp + .13, 0, [-35, 0, 0])})`, HITAM);
  }
  if (tongkat === 'batang') K.add('tongkat', R(`${pipa([[X, y - .4, zl], [X, y - .37, z + .02], [X, y - .33, z + .16]], .015)} | add(torus(.05,.011,segs=12,rings=6) | rot(72,0,0) | move${P(X, y - .325, z + .2)})`), HITAM);
  if (tongkat === 'setir') K.add('setir', R(`${pipa([[X, y - .58, zl], [X, y - .5, z + .22]], .024)} | add(${pipa([[X - .15, y - .47, z + .34], [X - .16, y - .47, z + .2], [X - .06, y - .47, z + .17], [X + .06, y - .47, z + .17], [X + .16, y - .47, z + .2], [X + .15, y - .47, z + .34]], .016)})`), HITAM);
  if (tongkat) K.add('pedal', R(`${kotak(.09, .03, .13, X - w * .4, y - Math.min(depan - .08, .76), zl + .14, 0, [-25, 0, 0])} | add(${kotak(.09, .03, .13, X + w * .4, y - Math.min(depan - .08, .76), zl + .14, 0, [-25, 0, 0])})`), BESI);
  if (tongkat && w > .24) K.add('gas', R(`${kotak(.05, .3, .1, XP - w + .045, y - .28, z + .16, .01)} | add(${pipa([[XP - w + .05, y - .28, z + .2], [XP - w + .06, y - .31, z + .31]], .009)}) | add(${bola(.02, .02, .02, XP - w + .06, y - .31, z + .32)})`), HITAM);
  K.titik.duduk.push([X, z, -y, (hadap * Math.PI) / 180, peran, kaki ?? { lantai, maju: Math.min(.5, depan - .3) }]);
}
/** Kanopi berbingkai. st = [[y, a, zPuncak, kotak], …] depan → belakang; alasnya otomatis mengikuti kulit B. bingkai = [y…]; rel = sudut bingkai memanjang;
 *  ruas = [{ sampai: y, part: 'kanopi' }…] membagi kaca jadi bagian tetap dan bagian geser */
export function kanopi(K, B, { st, bingkai = [], rel = [], ruas, warna, r = .014, geser, kaca = BENING, seg = 20, nama = 'kanopi', dasar } = {}) {
  const alas = (y, a) => dasar ? dasar(y) : B.zDi(Math.max(B.st[0][0], Math.min(B.st.at(-1)[0], y)), B.xc + Math.min(a, B.di(y)[1] * .985)) - .012;
  const C = new Bentuk(st.map(([y, a, z, e = 2.2]) => { const b = alas(y, a); return [y, a, Math.max(z - b, .012), .05, b, e, 2]; }), { seg, xc: B.xc, n: 3 });
  const y0 = st[0][0], y1 = st.at(-1)[0], Y = deret(y0 - .1, y1 + .1, 14), lantai = d => prismaX([...Y.map(y => [y, -5]), ...Y.slice().reverse().map(y => [y, C.di(Math.max(y0, Math.min(y1, y)))[4] + d])], B.xc - 3, B.xc + 3);
  const bagi = ruas ?? [{ sampai: y1 }];
  let a = y0;
  bagi.forEach(({ sampai: b, part }, i) => {
    const pre = part ? `r_${part}_` : '', L = part ? .006 : 0, q = C.potong(a, b, L), nm = `${pre}${nama}_${i}`;
    K.add(nm + '_kaca', `${cangkang(q, .012, { buka: [a > y0, b < y1], n: 1, seg, xc: B.xc })} | cut(${lantai(.004)})`, kaca);
    const Yb = bingkai.filter(y => y > a - .01 && y < b + .01).concat(part ? [a + .012, b - .012] : []).filter((y, i, x) => x.findIndex(v => Math.abs(v - y) < .02) === i);
    Yb.forEach(y => K.add(nm + '_gelung', pipaH(deret(0, 180, 11).map(d => C.titik(y, d, L)), r, 5), warna));
    rel.forEach(d => { const [d0, ya, yb] = Array.isArray(d) ? d : [d, y0, y1], p = Math.max(ya, a), q = Math.min(yb, b); if (q - p > .05) [d0, ...(d0 === 90 ? [] : [180 - d0])].forEach(g => K.add(nm + '_rel', pipaH(deret(p + (p === y0 ? .02 : 0), q - (q === y1 ? .02 : 0), 5).map(y => C.titik(y, g, L)), r * .85, 5), warna)); });
    [1, 179].forEach(d => K.add(nm + '_ambang', pipaH(deret(a + .02, b - .02, 5).map(y => C.titik(y, d, L)), r * .95, 4), warna));
    if (part && geser) K.gerak[part] = geser;
    a = b;
  });
  return C;
}
/** Hidung kaca berbingkai: kulit B di depan y = sampai diganti kaca; ruang di belakangnya berongga sampai y = dalam. Dipanggil SEBELUM kulitBadan.
 *  bingkai = [y…] gelung penuh, rel = [sudut…] rusuk memanjang, atas/bawah: batasi rel. isi: lantai, bantal, teropong bidik */
export function hidungKaca(K, B, { sampai, dalam = sampai + .7, bingkai = [], rel = [90, 30, 150, -30, -150, -90], warna, r = .016, kaca = BENING, bahan = DALAM.hijau, lantai = -.35, isi = true, muka, seg = B.seg } = {}) {
  const y0 = B.st[0][0], q = B.potong(y0, sampai), zc = B.di(sampai)[4], w = B.di(sampai)[1];
  (K.lubang ||= []).push(kotak(6, sampai - y0 + 1, 6, B.xc, (sampai + y0 - 1) / 2, zc), badan(B.potong(sampai - .3, dalam, -.045), { n: 1, seg, xc: B.xc }));
  K.add('hidung_kaca', cangkang(q, .014, { buka: [false, true], n: 1, seg, xc: B.xc }), kaca);
  K.add('hidung_dinding', cangkang(B.potong(sampai + .02, dalam, -.04), .012, { buka: [true, false], n: 1, seg, xc: B.xc }), bahan);
  [...bingkai, sampai].forEach(y => K.add('hidung_gelung', pipaH(deret(0, 360, 25).map(d => B.titik(y, d, .002)), r), warna));
  rel.forEach(d => { const [g, a, b] = Array.isArray(d) ? d : [d, y0 + .04, sampai]; K.add('hidung_rel', pipaH(deret(a, b, 7).map(y => B.titik(y, g, .002)), r * .9), warna); });
  if (muka) K.add('hidung_muka', silinder(muka, .03, B.xc, y0 + .01, B.st[0][4], 'y', 14), warna);
  if (isi) {
    const zl = zc + B.di(sampai)[3] * lantai, L = dalam - y0 - .55;
    K.add('hidung_lantai', kotak(w * 1.45, L, .035, B.xc, dalam - L / 2 - .02, zl, .008), bahan);
    K.add('hidung_bantal', kotak(w * .8, .7, .07, B.xc, sampai - .05, zl + .05, .02), KULIT);
    K.add('hidung_bidik', `${kotak(.12, .18, .16, B.xc, y0 + .52, zl + .24, .015)} | add(${silinder(.035, .2, B.xc, y0 + .45, zl + .37, 'z', 10)}) | add(${silinder(.05, .16, B.xc, y0 + .52, zl + .09, 'z', 10)})`, HITAM);
    K.ulang('hidung_kotak', kotak(.1, .3, .22, 0, 0, 0, .012), [[B.xc - w * .72, sampai + .1, zl + .3], [B.xc + w * .72, sampai + .1, zl + .3]], HITAM);
  }
}
/** Kubah punggung/perut di badan B pada y: lubang + kubah; panggil SEBELUM kulitBadan. o = opsi kubahSenapan */
export function kubahBadan(K, B, id, y, R, { benam = .03, ...o } = {}) {
  const z = o.bawah ? B.bawah(y) + benam : B.atas(y) - benam, x = B.xc;
  (K.lubang ||= []).push(silinder(R * .84, .9, x, y, z + (o.bawah ? .02 : -.02), 'z', 22));
  K.add(id + '_sumur', silinder(R * .84 - .004, .04, x, y, z + (o.bawah ? .42 : -.42), 'z', 20), DALAM.hitam);
  kubahSenapan(K, id, x, y, z, R, o);
}
/** senapan mesin tangan yang keluar dari jendela/hidung kaca: part r_<id>, pangkal bola di (x, y, z), arah° dari hidung, dongak° */
export function senapanBola(K, id, x, y, z, { arah = 0, dongak = 0, L = .75, r = .02, dalam = .45, bola: rb = .06, warna = GELAP } = {}) {
  const T = q => `${q} | rot(${f(-dongak)},0,0) | rot(0,0,${f(arah)}) | move${P(x, y, z)}`;
  K.add(`r_${id}_bola`, bola(rb, rb, rb, x, y, z, 10), warna);
  K.add(`r_${id}_laras`, T(bubutY([[0, -.02], [r * 1.4, -.02], [r * 1.4, L * .55], [r * .75, L * .57], [r * .75, L - .05], [r * 1.1, L - .04], [r * 1.1, L], [r * .4, L], [r * .4, L - .04], [0, L - .04]], 0, 0, 0, 10)), SENJATA);
  K.add(`r_${id}_kotak`, T(`${kotak(.075, dalam, .11, 0, dalam / 2, 0, .01)} | add(${pipa([[-.05, dalam, .04], [-.05, dalam + .06, .04], [-.05, dalam + .06, -.06]], .012)}) | add(${pipa([[.05, dalam, .04], [.05, dalam + .06, .04], [.05, dalam + .06, -.06]], .012)}) | add(${kotak(.06, .14, .12, 0, dalam * .35, .1, .01)})`), SENJATA);
  K.poros[id] = [x, z, -y]; K.gerak[id] = ['y', -.35, .35];
}
/** kaca depan kecil kokpit terbuka: tiga lembar kaca berbingkai */
export function kacaAngin(K, x, y, z, w, h, warna = HITAM, k = 0) {
  const n = K.unik('angin'), T = [[-w * .5, w * .32, w * .62, 28], [0, 0, w * .62, 0], [w * .5, w * .32, w * .62, -28]];
  T.forEach(([dx, dy, l, rz], i) => {
    const put = q => `${q} | rot(-28,0,0) | rot(0,0,${-rz}) | move${P(x + dx * .94, y + dy * .55, z)}`;
    K.add(`${n}_kaca${i}`, put(kotak(l, .008, h, 0, 0, h / 2)), BENING);
    K.add(`${n}_bingkai${i}`, put(pipa([[-l / 2, 0, 0], [-l / 2, 0, h], [l / 2, 0, h], [l / 2, 0, 0]], .011)), warna);
  });
}

/* =====================================================================================================
   5. MESIN, RODA, SENJATA, PERLENGKAPAN
   ===================================================================================================== */
export const LOGAM = CAT('#b3b8ba', .42, .45), GELAP = CAT('#3a3b3a', .7, .15), KNALPOT = M('iron', hex('#5a4638'), .8, .25), KARAT = KNALPOT;
const keX = x => [].concat(x).map(q => [q, 0, 0]);
/** silinder mesin radial: pusat (x, y, z), R luar, n silinder, baris. x = angka atau larik (mesin kembar memakai bentuk yang sama) */
export function silinderRadial(K, nm, x, y, z, R, { n = 9, baris = 1, bahan = CAT('#5e6163', .55, .35), kubah = CAT('#7d8486', .5, .3) } = {}) {
  const X = [].concat(x), r0 = R * .4, h = R * .58, bentuk = `revolve(${pts2([[0, 0], [R * .13, 0], [R * .13, h * .15], ...[.25, .45, .65, .85].flatMap(u => [[R * .175, h * u], [R * .175, h * (u + .07)], [R * .135, h * (u + .08)], [R * .135, h * (u + .13)]]), [R * .12, h], [0, h]])}, segs=10) | move(0,0,${f(r0)})`;
  for (let b = 0; b < baris; b++) { const S = X.flatMap(x => Array.from({ length: n }, (_, i) => [x, ((i + b * .5) * 360) / n])); K.ulang(`${nm}_silinder${b}`, bentuk, S.map(q => [q[0], y + b * R * .36, z]), bahan, S.map(q => [0, q[1], 0])); }
  const S = X.flatMap(x => Array.from({ length: n }, (_, i) => [x, (i * 360) / n]));
  K.ulang(`${nm}_batang`, `cyl(${f(R * .018)},${f(h * .95)},segs=5) | move(${f(R * .07)},${f(-R * .1)},${f(r0 + h * .42)})`, S.map(q => [q[0], y, z]), HITAM, S.map(q => [0, q[1], 0]));
  K.ulang(`${nm}_karter`, bubutY([[0, -R * .1], [R * .42, -R * .1], [R * .42, R * .08], [R * .33, R * .2], [R * .2, R * .27], [R * .16, R * .42], [0, R * .42]], 0, y, z, 18), keX(x), kubah);
}
/** Cowling radial berongga dengan bibir membulat, muka mesin, sirip pendingin belakang. yd = bibir depan, L panjang, R jari terbesar, mulut = jari lubang depan; x boleh larik */
export function cowling(K, nm, x, yd, z, R, L, { mulut = R * .72, ekor = R * .95, bahan, bibir = bahan, n = 9, baris = 2, sirip: s = 0, siripBahan = bahan, isi = true, pipih = 1, kamu, seg = 28 } = {}) {
  const X = [].concat(x);
  const luar = [[mulut, L * .02], [mulut + (R - mulut) * .12, 0], [mulut + (R - mulut) * .5, -L * .025], [R * .955, -L * .09], [R * .99, -L * .2], [R, -L * .42], [R * .985, -L * .72], [ekor, -L]];
  const kulit = [...luar, [ekor - .03, -L], [mulut + .02, -L * .5], [mulut - .01, -L * .12], [mulut - .004, -L * .01], [mulut, L * .02]];
  const skala = pipih !== 1 ? ` | move${P(0, -yd, -z)} | scale(1,1,${pipih}) | move${P(0, yd, z)}` : '';
  if (kamu && X.length === 1) bercat(K, nm + '_cowling', `${bubutY(kulit, 0, yd, z, seg)}${skala} | move(${f(X[0])},0,0)`, bahan, kamu, deret(yd, yd + L, 5).flatMap(y => [-1, 0, 1].map(u => [X[0] + u * R * .9, y])));
  else K.ulang(nm + '_cowling', bubutY(kulit, 0, yd, z, seg) + skala, keX(x), bahan);
  if (bibir !== bahan) K.ulang(nm + '_bibir', bubutY([[mulut - .004, L * .022], [mulut + (R - mulut) * .12, .004], [mulut + (R - mulut) * .5, -L * .02], [R * .96, -L * .086], [R * .999, -L * .2], [R * .98, -L * .2], [mulut, -L * .1], [mulut - .004, L * .022]].map(([r, d]) => [r + .003, d + .003]), 0, yd, z, seg) + skala, keX(x), bibir);
  K.ulang(nm + '_dalam', silinder(mulut + .01, .03, 0, yd + L * .55, z, 'y', 20), keX(x), HITAM);
  if (isi) silinderRadial(K, nm, x, yd + L * .28, z, mulut * .98, { n, baris: Math.min(baris, 2) });
  K.ulang(nm + '_sabuk', bubutY([[R * .9, -L * .44], [R * 1.005, -L * .44], [R * 1.005, -L * .47], [R * .9, -L * .47], [R * .9, -L * .44]], 0, yd, z, seg) + skala, keX(x), GELAP);
  if (s) { const S = X.flatMap(x => Array.from({ length: s }, (_, i) => [x, ((i + .5) * 360) / s])); K.ulang(nm + '_sirip', kotak((Math.PI * 2 * ekor) / s * .9, R * .2, .014, 0, yd + L + R * .07, ekor + .012, 0, [7, 0, 0]), S.map(q => [q[0], 0, z]), siripBahan, S.map(q => [0, q[1], 0])); }
}
/** nasel mesin kembar: st seperti badan() di x = 0, dipasang di tiap x. o: bahan, bawah {bahan,k}, panel */
export function nasel(K, nm, x, st, { bahan, bawah, panel = [], n = 3, seg = 24 } = {}) {
  const N = new Bentuk(st, { n, seg }), X = keX(x), y0 = st[0][0], y1 = st.at(-1)[0]; let atas = N.solid;
  if (bawah) { const Y = deret(y0 - .05, y1 + .05, 14), k = bawah.k ?? .35, w = Math.max(...st.map(s => s[1])) + .3, p = prismaX([...Y.map(y => [y, -3]), ...Y.slice().reverse().map(y => { const q = N.di(jepit(y, y0, y1)); return [y, q[4] - q[3] * k]; })], -w, w); K.temp(nm, atas); K.ulang(nm + '_perut', `_${nm} | intersect(${p})`, X, bawah.bahan); atas = `_${nm} | cut(${p})`; }
  K.ulang(nm, atas, X, bahan);
  panel.forEach((y, i) => K.ulang(`${nm}_panel${i}`, gelang(N, y), X, CAT('#4b4d48', .7)));
  return N;
}
/** sumur roda: bidang gelap menempel di muka bawah sayap st, di (x, y) dua sisi; r jari-jari, pj = panjang lonjong ke luar */
export function sumurRoda(K, st, x, y, r, pj = 0) {
  const z = x => { const q = selaSt(st, x), u = jepit((y - q[1]) / q[2], .02, .98); return q[3] + q[2] * (4 * q[5] * u * (1 - u) - q[4] * tebalAir(u)); };
  const D = [...deret(-90, 90, 9).map(d => [pj + r * Math.cos(d / DEG), y + r * Math.sin(d / DEG)]), ...deret(90, 270, 9).map(d => [r * Math.cos(d / DEG), y + r * Math.sin(d / DEG)])];
  DUA.forEach(([s]) => { const a = Math.atan2(z(x + .3) - z(x - .3), .6) * DEG; const R = D.filter((p, i) => !i || Math.hypot(p[0] - D[i - 1][0], p[1] - D[i - 1][1]) > .001).map(([p, q]) => [s * p, q]); K.add('sumur', `${prismaZ(s > 0 ? R : R.reverse(), -.006, .03)} | rot(0,${f(-a * s)},0) | move${P(s * x, 0, z(x))}`, HITAM); });
}
/** sayap lurus meruncing: akar (x0, chord c0, tepi depan y0) → ujung (b, c1, y1), ujung membulat sepanjang r */
export const runcing = (x0, c0, y0, b, c1, y1, { z = 0, dih = .1, t0 = .15, t1 = .1, m = .02, r = .5, g = .5, n = 5 } = {}) => { const p = [x0, y0, c0, z + dih * x0, t0, m, 0], u = [b - r, y1, c1, z + dih * (b - r), t1, m, 0]; return r > .02 ? ujungBulat([p, u], r, g, n) : [p, u]; };
/** baling-baling bersama part + gerak; id 'baling', 'baling1'… */
export function kipas(K, id, x, y, z, R, n, o = {}) { baling(K, id, x, y, z, R, n, o); K.poros[id] = [x, z, -y]; K.gerak[id] = ['z', 0, 99]; if (z - R < .08) console.log(`! ${K.kunci}: ujung ${id} ${(z - R).toFixed(2)} m dari tanah (mendatar)`); }
/** deretan pipa gas buang di sisi badan (mesin sebaris): dari ya ke yb, n buah, tinggi z */
export function knalpot(K, B, ya, yb, n, z, { r = .038, panjang = .16, sisi = DUA, naik = 0, pipih = 1.5, bahan = KNALPOT, nama = 'knalpot' } = {}) {
  sisi.forEach(([s, nn]) => {
    const T = deret(ya, yb, n).map(y => { const zz = z + ((y - ya) / (yb - ya || 1)) * naik, d = B.sudutDi(y, zz), p = B.titik(y, d); return [B.xc + s * (p[0] - B.xc), y, zz]; });
    K.ulang(`${nama}_${nn}`, `tube([(0,-.05,0),(${f(s * r * 1.1)},0,0),(${f(s * (r * 1.9))},${f(panjang)},${f(-r * .3)})], r=${f(r)}, segs=8) | scale(1,1,${pipih})`, T, bahan);
    K.add(`${nama}_alas_${nn}`, `loft([${[0, 1].map(i => { const t = T[i ? n - 1 : 0]; return `(${f(t[1] + (i ? .08 : -.08))},${pts2([[t[0] - .02, t[2] - r * 1.9], [t[0] + .012, t[2] - r * 1.9], [t[0] + .012, t[2] + r * 1.9], [t[0] - .02, t[2] + r * 1.9]].map(([a, b]) => [a, -b]))})`; }).join(',')}]) | rot(-90,0,0)`, GELAP);
  });
}
/** satu roda pesawat sebagai part r_<id> (berputar): ban, pelek bertutup, mur */
export function rodaPesawat(K, id, x, y, R, W, s = 1, { pelek = CAT('#9da19c', .5, .3), zR = R, jari = 0, kain, part = true } = {}) {
  const a = part ? `r_${id}` : id;
  K.add(a + '_ban', bubutX([[R * .58, -W * .42], [R * .8, -W / 2], [R * .93, -W * .44], [R * .985, -W * .28], [R, 0], [R * .985, W * .28], [R * .93, W * .44], [R * .8, W / 2], [R * .58, W * .42], [R * .58, -W * .42]], s, x, y, zR, R < .22 ? 16 : 26), KARET);
  if (jari) { K.add(a + '_pelek', `torus(${f(R * .62)},${f(W * .22)},segs=24,rings=6) | rot(0,90,0) | move${P(x, y, zR)}`, pelek); K.add(a + '_naf', silinder(R * .09, W * 1.5, x, y, zR, 'x', 12), BESI); K.ulang(a + '_jari', `cyl(.006,${f(R * .6)},segs=4) | move(0,0,${f(R * .3)})`, lingkar(jari, 1, () => [x, y, zR]), BESI, lingkar(jari, 1, (c, q, t) => [t * DEG, 0, 0])); }
  else {
    K.add(a + '_pelek', bubutX([[0, -W * .34], [R * .56, -W * .4], [R * .6, -W * .42], [R * .6, W * .42], [R * .55, W * .4], [R * .5, W * .26], [R * .28, W * .3], [R * .22, W * .42], [0, W * .42]], s, x, y, zR, R < .22 ? 12 : 22), kain ?? pelek);
    if (!kain) K.ulang(a + '_mur', silinder(R * .035, .02, 0, 0, 0, 'x', 6), lingkar(6, R * .37, (c, q) => [x + s * W * .29, y + c, zR + q]), BESI);
  }
  K.roda.push({ id, y, zR, R });
  if (part) { K.poros[id] = [x, zR, -y]; K.gerak.roda = 1; }
}
/** Kaki roda utama satu tiang: (x, y) roda, pangkal di (xa, ya, za). sisi = sisi luar; pintu = [lebar, panjang/tinggi] pelat penutup di sisi luar */
export function kakiUtama(K, id, { x, y, R, W, xa = x, ya = y, za, sisi = 1, garpu = false, r = R * .13, bahan = CAT('#a9aca6', .5, .3), pelek, pintu, pintuBahan = bahan, sumur, zR = R, ganda = 0 } = {}) {
  const n = 'kaki_' + id, L = za - zR, xt = x - sisi * (garpu || ganda ? 0 : W / 2 + r + .01), ux = (xa - xt) / L, uy = (ya - y) / L, di = (z, dx = 0, dy = 0) => [xt + ux * (z - zR) + dx, y + uy * (z - zR) + dy, z];
  K.add(n + '_tiang', `${pipa([di(zR + L * .42), di(za)], r)} | add(${pipa([di(zR + L * .4), di(zR + L * .46)], r * 1.22)})`, bahan);
  K.add(n + '_krom', pipa([di(zR + (garpu ? R * 1.05 : .02)), di(zR + L * .44)], r * .68), KROM);
  K.add(n + '_gunting', pipa([di(zR + L * .43, 0, r), di(zR + L * .24, 0, r + R * .3), di(zR + .07, 0, r)], r * .3), bahan);
  if (garpu) K.add(n + '_garpu', pipa([[x - W * .75, y, zR], [x - W * .75, y, zR + R * .8], di(zR + R * 1.12), [x + W * .75, y, zR + R * .8], [x + W * .75, y, zR]], r * .5), bahan);
  K.add(n + '_as', silinder(r * .62, garpu ? W * 1.7 : ganda ? ganda + W : W / 2 + r * 2, garpu || ganda ? x : xt + sisi * (W / 4 + r), y, zR, 'x', 12), bahan);
  if (ganda) { rodaPesawat(K, id, x + sisi * ganda / 2, y, R, W, sisi, { pelek, zR }); rodaPesawat(K, id + '2', x - sisi * ganda / 2, y, R, W, -sisi, { pelek, zR }); }
  else rodaPesawat(K, id, x, y, R, W, sisi, { pelek, zR });
  if (pintu) { const [w, z0, z1] = pintu, o = r + .015; K.add(n + '_pintu', `loft([${[z0, (z0 + z1) / 2, z1].map((z, i) => { const [a, b] = di(z), k = [.72, 1, .92][i]; return `(${f(z)},${pts2([[-.012, -w / 2 * k], [.012, -w / 2 * k], [.02, 0], [.012, w / 2 * k], [-.012, w / 2 * k], [-.004, 0]].map(([p, q]) => [a - sisi * o * -1 + sisi * p * sisi, b + q]))})`; }).join(',')}])`, pintuBahan); }
  if (sumur) K.add(n + '_sumur', prismaZ(sumur.poli, sumur.z0, sumur.z1), HITAM);
}
/** kaki tetap bersepatu: tiang pipih dari sayap (xa, ya, za) + sepatu tetes air yang menutup roda */
export function rodaBersepatu(K, id, x, y, R, W, za, { xa = x, ya = y, bahan, lebar = W * 1.5, tiang = [.62, .2], bawah = .5, ekor = 2 } = {}) {
  const w = lebar / 2, zt = R * 1.05;
  K.add('kaki_' + id, loftZ([[R * 1.5, 1, .8], [(R * 1.5 + za) / 2, .5, .92], [za, 0, 1.15]].map(([z, k, s]) => [z, lingkar(14, 1, (c, q) => [xa + (x - xa) * k + (tiang[1] / 2) * s * c, ya + (y - ya) * k + (tiang[0] / 2) * s * q + (q > 0 ? .08 * q : 0)])])), bahan);
  K.add('sepatu_' + id, `${badan([[y - R * 1.28, w * .12, R * .12, R * .12, zt], [y - R * 1.12, w * .62, R * .55, R * .6, zt], [y - R * .5, w, R * 1.0, R * 1.0, zt], [y + R * .5, w * .95, R * .95, R * .95, zt], [y + R * 1.4, w * .5, R * .5, R * .5, zt + R * .05], [y + R * ekor, w * .06, R * .1, R * .1, zt + R * .1]], { seg: 20, xc: x })} | cut(${kotak(W * 4, R * 6, R, x, y, R * bawah - R / 2)}) | cut(${silinder(R * 1.04, W * 1.18, x, y, R, 'x', 22)})`, bahan);
  rodaPesawat(K, id, x, y, R, W, 1);
}
/** torpedo di perut/gantungan: hidung yh, pusat (x, z) */
export function torpedoUdara(K, x, yh, z, R = .225, L = 5, { kayu = true } = {}) {
  K.add('torpedo', badan([[yh + L * .13, R, R, R, z], [yh + L * .8, R, R, R, z], [yh + L * .96, R * .3, R * .3, R * .3, z]], { seg: 18, xc: x }), CAT('#7d8484', .4, .4));
  K.add('torpedo_kepala', badan([[yh, R * .22, R * .22, R * .22, z], [yh + L * .025, R * .75, R * .75, R * .75, z], [yh + L * .08, R * 1.01, R * 1.01, R * 1.01, z], [yh + L * .16, R * 1.012, R * 1.012, R * 1.012, z]], { seg: 18, xc: x }), CAT('#8b3b2e', .6));
  K.ulang('torpedo_sirip', kotak(.012, L * .08, R * .9, 0, yh + L * .92, R * .7), [0, 1, 2, 3].map(() => [x, 0, z]), GELAP, [0, 90, 180, 270].map(a => [0, a, 0]));
  K.ulang('torpedo_kipas', kotak(.05, .012, R * .7, 0, yh + L * .985, R * .4, 0, [0, 0, 35]), [0, 1, 2, 3].map(() => [x, 0, z]), M('brass', hex('#b8934c'), .4, .7), [45, 135, 225, 315].map(a => [0, a, 0]));
  if (kayu) K.add('torpedo_kayu', `${kotak(R * 2.7, L * .1, .02, x, yh + L * .97, z + R * .5)} | add(${kotak(.02, L * .09, R * 2.1, x - R * 1.3, yh + L * .97, z)}) | add(${kotak(.02, L * .09, R * 2.1, x + R * 1.3, yh + L * .97, z)})`, CAT('#8a6b45', .85));
  K.ulang('torpedo_sabuk', `${silinder(R * 1.04, .06, x, 0, z, 'y', 18)} | add(${kotak(.08, .06, R * 1.1, x, 0, z + R * 1.3)})`, [[0, yh + L * .3, 0], [0, yh + L * .62, 0]], GELAP);
}
/** roda ekor kecil bergarpu */
export function rodaEkor(K, x, y, za, R = .16, W = .1, { zR, ya = y - R * .6, bahan = CAT('#a9aca6', .5, .3) } = {}) {
  K.add('kaki_ekor', `${pipa([[x, ya - R * .3, za], [x, y, zR + R * 1.15]], R * .2)} | add(${pipa([[x - W * .7, y, zR], [x - W * .7, y, zR + R * .9], [x, y, zR + R * 1.2], [x + W * .7, y, zR + R * .9], [x + W * .7, y, zR]], R * .11)}) | add(${silinder(R * .1, W * 1.55, x, y, zR, 'x', 8)})`, bahan);
  rodaPesawat(K, 'rc', x, y, R, W, 1, { zR });
}
/** laras senapan pesawat menghadap depan, titik = [[x,y,z]…] pangkal laras (pakai cermin() untuk dua sisi) */
export function larasMG(K, nm, titik, L, r = .02, { selongsong = .6, bahan = SENJATA } = {}) {
  K.ulang(nm, bubutY([[0, 0], [r * 1.5, 0], [r * 1.5, L * selongsong], [r * .8, L * selongsong + .01], [r * .8, L - .05], [r * 1.15, L - .045], [r * 1.15, L], [r * .45, L], [r * .45, L - .05], [0, L - .05]], 0, 0, 0, 10), titik, bahan);
}
/** cermin: titik kanan → kanan + kiri */
export const cermin = (...T) => T.flatMap(([x, y, z]) => [[x, y, z], [-x, y, z]]);
/** Senapan mesin ringan awak belakang di cincin putar: part r_<id>; arah = derajat dari hidung (180 = ke belakang), dongak ° */
export function senapanCincin(K, id, x, y, z, { R = .42, arah = 180, dongak = 18, laras: nl = 1, L = 1.0, cincin = true, t = .28, piringan = false, cat = GELAP } = {}) {
  const T = q => `${q} | rot(${f(-dongak)},0,0) | rot(0,0,${f(arah)}) | move${P(x, y, z + t)}`, a = `r_${id}`, r = R * .75;
  if (cincin) { K.add(`${id}_rel`, `torus(${f(R)},.022,segs=28,rings=6) | move${P(x, y, z)}`, cat); K.add(`${a}_cincin`, `torus(${f(R)},.026,segs=28,rings=6) | move${P(x, y, z + .045)}`, BESI); }
  K.add(`${a}_tiang`, `${pipa([[x - R * .5, y, z + .05], [x, y, z + t], [x + R * .5, y, z + .05]].map(([p, q, s]) => { const c = Math.cos(arah / DEG), n = Math.sin(arah / DEG), dx = p - x, dy = -r * .9; return [x + dx * c - dy * n, y + dx * n + dy * c, s]; }), .016)}`, cat);
  (nl === 2 ? [-.06, .06] : [0]).forEach((d, i) => {
    K.add(`${a}_kotak${i}`, T(`${kotak(.06, .42, .1, d, -r * .75, .03, .01)} | add(${kotak(.05, .06, .13, d, -r * .75 + .2, -.05, .01)})`), SENJATA);
    K.add(`${a}_laras${i}`, T(bubutY([[0, 0], [.028, 0], [.028, L * .5], [.013, L * .52], [.013, L - .06], [.022, L - .05], [.022, L], [.008, L], [.008, L - .04], [0, L - .04]], d, -r * .75 - .2, .04, 10)), SENJATA);
    K.add(`${a}_magasin${i}`, T(piringan ? `cyl(.1,.05,segs=16) | move${P(d, -r * .75 - .06, .11)}` : kotak(.05, .13, .16, d, -r * .75 - .04, .14, .01)), GELAP);
  });
  K.poros[id] = [x, z, -y]; K.gerak[id] = ['y', -.9, .9];
}
/** Kubah senapan bertenaga: cincin alas + kubah kaca berusuk + laras ganda + jok. bawah = kubah perut. arah derajat dari hidung */
export function kubahSenapan(K, id, x, y, z, R, { arah = 0, laras: nl = 2, tinggi = R * .85, bawah = false, L = 1.1, bahan = GELAP, dongak = 0, rusuk = 4, kaca = BENING, tutup = 0, jok = true, jarak = .3, elips: ep = 1 } = {}) {
  const a = `r_${id}`, k = bawah ? -1 : 1, T = q => `${q} | rot(0,0,${f(arah)}) | move${P(x, y, z)}`, prof = [[R, 0], [R * 1.0, tinggi * .18], [R * .95, tinggi * .45], [R * .8, tinggi * .72], [R * .52, tinggi * .92], [R * .22, tinggi * .985], [.02, tinggi]];
  const kaca0 = `revolve(${pts2([...prof, ...prof.slice().reverse().map(([r, h]) => [Math.max(r - .014, .005), Math.max(h - .014, 0)]), [R, 0]])}, segs=20)${bawah ? ' | rot(180,0,0)' : ''}`;
  K.add(`${a}_kaca`, T(kaca0), kaca);
  K.add(`${a}_alas`, T(`revolve(${pts2([[R * .82, -.04], [R * 1.05, -.04], [R * 1.05, .05], [R * .99, .06], [R * .82, .06], [R * .82, -.04]])}, segs=20)`), bahan);
  const st = deret(0, 180, rusuk + 1).slice(0, rusuk);
  st.forEach(d => K.add(`${a}_rusuk`, T(pipaH([...prof.map(([r, h]) => [(r + .002) * Math.cos(d / DEG), (r + .002) * Math.sin(d / DEG), k * h]), ...prof.slice(0, -1).reverse().map(([r, h]) => [-(r + .002) * Math.cos(d / DEG), -(r + .002) * Math.sin(d / DEG), k * h])], .012, 4)), bahan));
  K.add(`${a}_gelang`, T(`torus(${f(R * .955)},.012,segs=20,rings=4) | move(0,0,${f(k * tinggi * .45)})`), bahan);
  if (tutup) K.add(`${a}_tutup`, T(`revolve(${pts2([[.0, tinggi * .7], [R * .82, tinggi * .7], [R * .55, tinggi * .93], [R * .22, tinggi], [0, tinggi * 1.01]])}, segs=24)${bawah ? ' | rot(180,0,0)' : ''}`), bahan);
  const zs = k * tinggi * .42;
  (nl === 2 ? [-R * jarak, R * jarak] : nl === 4 ? [-R * .5, -R * .25, R * .25, R * .5] : [0]).forEach((d, i) => {
    K.add(`${a}_kotak${i}`, T(`${kotak(.08, R * .8, .13, d, -R * .32, 0, .012)} | rot(${f(-dongak)},0,0) | move(0,0,${f(zs)})`), SENJATA);
    K.add(`${a}_laras${i}`, T(`${bubutY([[0, 0], [.032, 0], [.032, L * .55], [.017, L * .57], [.017, L - .06], [.026, L - .05], [.026, L], [.01, L], [.01, L - .04], [0, L - .04]], d, -R * .7, .02, 8)} | rot(${f(-dongak)},0,0) | move(0,0,${f(zs)})`), SENJATA);
  });
  if (jok && !bawah) K.add(`${a}_jok`, T(`${kotak(.34, .3, .06, 0, R * .3, tinggi * .02, .02)} | add(${kotak(.32, .05, .3, 0, R * .5, tinggi * .2, .02)})`), KULIT);
  K.poros[id] = [x, z, -y]; K.gerak[id] = ['y', -.8, .8];
}
/** Bom era baling-baling; x = angka atau larik (bentuk sama dipakai ulang). yh = ujung hidung */
export function bomMulus(K, nm, x, yh, z, R, L, { bahan = CAT('#5a5f45', .7), kotakEkor = true } = {}) {
  const X = [].concat(x);
  K.ulang(nm, badan([[yh, R * .12, R * .12, R * .12, z], [yh + R * .5, R * .7, R * .7, R * .7, z], [yh + R * 1.5, R, R, R, z], [yh + L * .55, R, R, R, z], [yh + L * .82, R * .55, R * .55, R * .55, z], [yh + L, R * .16, R * .16, R * .16, z]], { seg: 16, n: 2 }), keX(x), bahan);
  K.ulang(nm + '_sirip', prismaX([[yh + L * .72, R * .55], [yh + L * .84, R * 1.02], [yh + L * 1.0, R * 1.02], [yh + L * 1.0, R * .1], [yh + L * .8, R * .4]], -.007, .007), X.flatMap(x => [0, 1, 2, 3].map(() => [x, 0, z])), bahan, X.flatMap(() => [45, 135, 225, 315].map(a => [0, a, 0])));
  if (kotakEkor) K.ulang(nm + '_kotak', `${silinder(R * 1.03, L * .11, 0, yh + L * .93, z, 'y', 16)} | cut(${silinder(R * .97, L * .2, 0, yh + L * .93, z, 'y', 16)})`, keX(x), bahan);
}
/** tangki cadangan tetes air */
export const tangkiLuar = (K, nm, x, y, z, R, L, bahan = LOGAM) => { K.ulang(nm, badan([[y - L * .42, R * .1, R * .1, R * .1, z], [y - L * .34, R * .55, R * .55, R * .55, z], [y - L * .15, R, R, R, z], [y + L * .1, R, R, R, z], [y + L * .38, R * .5, R * .5, R * .5, z], [y + L * .58, .02, .02, .02, z]], { seg: 18, n: 3 }), keX(x), bahan); K.ulang(nm + '_sabuk', silinder(R * 1.012, .03, 0, 0, 0, 'y', 18), [].concat(x).flatMap(q => [[q, y - L * .14, z], [q, y + L * .08, z]]), GELAP); };
/** gantungan/pilon pipih di bawah sayap */
export const pilon = (K, nm, x, y, zb, za, pj, bahan, t = .07) => K.ulang(nm, `loft([${[[zb, pj * .8, t * .8], [za, pj, t]].map(([z, p, w]) => `(${f(z)},${pts2(lingkar(12, 1, (c, s) => [(w / 2) * sup(c, 2.4), y + (p / 2) * sup(s, 2.4)]))})`).join(',')}])`, keX(x), bahan);
/** lampu ujung sayap merah/hijau, lampu ekor */
export const lampuSayap = (K, x, y, z) => DUA.forEach(([s, n]) => K.add('lampu_' + n, bola(.03, .06, .028, s * x, y, z, 8), n === 'l' ? LAMPU_MERAH : M('skyglass', hex('#2c9a57'), .3)));
export const pitot = (K, x, y, z, L = .45) => K.add('pitot', `${silinder(.011, L, x, y - L / 2, z, 'y', 6)} | add(${kotak(.02, .08, .1, x, y, z + .04)})`, GELAP);
/** tiang antena + kawat ke sirip */
export function antenaKawat(K, a, b, tinggi = .5, bahan = GELAP) { if (tinggi) K.add('antena_tiang', tiangLicin(a, [a[0], a[1] + .05, a[2] + tinggi], .07, .025), bahan); K.add('antena_kawat', pipa([[a[0], a[1] + .05, a[2] + tinggi], b], .006), HITAM); }
/** jendela bundar/persegi gelap berbingkai menempel di badan, dua sisi: sudut di sisi kanan */
export function jendela(K, nm, B, ys, d, pj, w, { bulat = 0, bingkai = GELAP, sisi = DUA, kaca = M('glass', hex('#33464f'), .12, .2) } = {}) {
  sisi.forEach(([, n]) => ys.forEach(y => { const s = n === 'r' ? d : 180 - d; K.add(`${nm}_bingkai_${n}`, tempel(B, y, s, [pj + .06, w + .06, .03], { bulat, tanam: .75 }), bingkai); K.add(`${nm}_kaca_${n}`, tempel(B, y, s, [pj, w, .036], { bulat, tanam: .72 }), kaca); }));
}
/** kotak radiator/pendingin menggantung: mulut berkisi di depan, buang di belakang */
export function radiator(K, nm, x, y, zAtas, w, L, h, bahan, { kisi = 5 } = {}) {
  const st = d => [[y - L / 2, w / 2 * .92 - d, .05, h * .82 - d, zAtas, 4, 3.4], [y - L * .3, w / 2 - d, .05, h - d, zAtas, 4, 3.2], [y + L * .15, w / 2 - d, .05, h * .92 - d, zAtas, 4, 3.2], [y + L / 2, w / 2 * .82 - d, .05, h * .45 - d, zAtas, 4, 3]];
  const dl = st(.022), X = [].concat(x); dl[0] = [y - L / 2 - .05, ...dl[0].slice(1)]; dl[3] = [y + L / 2 + .05, ...dl[3].slice(1)];
  K.ulang(nm, `${badan(st(0), { n: 2, seg: 16 })} | cut(${badan(dl.map(q => [q[0], q[1], .02, q[3], zAtas - .028, 4, q[6]]), { n: 2, seg: 16 })})`, keX(x), bahan);
  K.ulang(nm + '_sarang', kotak(w * .94, .02, h * .8, 0, y - L * .22, zAtas - h * .44), keX(x), HITAM);
  K.ulang(nm + '_kisi', kotak(w * .93, .014, .012), X.flatMap(x => deret(zAtas - h * .75, zAtas - h * .12, kisi).map(z => [x, y - L * .3, z])), GELAP);
}

/* =====================================================================================================
   6. PENDAFTARAN: gambar sekali saat dimuat; poros, gerak, duduk, dan sikap ikut terisi dari gambarnya
   ===================================================================================================== */
export class Pesawat extends Rakit { constructor(k) { super(k); this.poros = {}; this.gerak = {}; this.anak = {}; this.titik = { duduk: [] }; this.roda = []; } }
/** sikap parkir: roda utama & roda ekor sama-sama menapak */
function hitungSikap(R) {
  const u = R.find(r => r.id === 'fl'), e = R.find(r => r.id === 'rc'); if (!u || !e || e.zR - e.R < .02) return undefined;
  let a = 0; const dy = e.y - u.y, dz = e.zR - u.zR;
  for (let i = 0; i < 40; i++) a = Math.asin((u.R - e.R + dz * Math.cos(a)) / dy);
  return [-+a.toFixed(4), u.zR, -u.y];
}
/** daftar(ASET, DATA)(kunci, data, K => …): data boleh menimpa poros/gerak/titik/anak */
export const daftar = (ASET, DATA) => (kunci, data, gambar) => {
  const K = new Pesawat(kunci); gambar(K); const b = K.baris;
  ASET[kunci] = () => b;
  const bulat = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, Array.isArray(v) ? v.map(q => (typeof q === 'number' ? +q.toFixed(3) : q)) : v]));
  DATA[kunci] = { halus: 30, kotor: 0, ...data, poros: bulat({ ...K.poros, ...data.poros }), anak: { ...K.anak, ...data.anak }, gerak: { ...K.gerak, ...data.gerak }, titik: { ...K.titik, duduk: K.titik.duduk.map(d => d.map(q => (typeof q === 'number' ? +q.toFixed(3) : q))), ...data.titik } };
  const s = data.sikap ?? hitungSikap(K.roda); if (s) DATA[kunci].sikap = s;
};
/** Padatkan GLB jadi (sesudah ringkas-glb.mjs): jaring diam sebahan dalam satu part disatukan. Bentuk tidak berubah, berkas 15–25% lebih kecil, panggilan gambar jauh berkurang.
 *  Pakai: node tools/forma/kit-alut-baling.mjs --padat kunci… */
export function gabungGlb(masuk, keluar = masuk) {
  const b = fs.readFileSync(masuk), n = b.readUInt32LE(12), j = JSON.parse(b.subarray(20, 20 + n)), bin = b.subarray(28 + n);
  const pakai = j.meshes.map(() => 0); j.nodes.forEach(q => q.mesh !== undefined && pakai[q.mesh]++);
  const lihat = (i, T, k) => { const a = j.accessors[i], v = j.bufferViews[a.bufferView], o = v.byteOffset || 0, s = bin.subarray(o, o + a.count * k * T.BYTES_PER_ELEMENT); return new T(s.buffer.slice(s.byteOffset, s.byteOffset + s.length)); };
  const idxOf = i => lihat(i, j.accessors[i].componentType === 5125 ? Uint32Array : Uint16Array, 1);
  const grup = new Map(), nodes = [], jadi = [];                              // jadi: { nama, mat, P, I } atau mesh asli
  j.nodes.forEach(q => {
    const m = q.mesh === undefined ? null : j.meshes[q.mesh], p = m?.primitives[0], mat = p && j.materials[p.material]?.name || '';
    if (!m || m.primitives.length > 1 || pakai[q.mesh] > 1 || q.children || q.matrix || q.translation || q.rotation || q.scale || /^glass/.test(mat) || /rantai[lr]_/.test(q.name)) return nodes.push({ q });
    const id = (q.name.match(/^r_([a-z0-9]+)_/) || [])[1], k = (id ?? '') + '|' + p.material;
    if (!grup.has(k)) { const g = { nama: id ? `r_${id}_g${grup.size}` : `g${grup.size}`, mat: p.material, isi: [] }; grup.set(k, g); nodes.push({ g }); }
    grup.get(k).isi.push(p);
  });
  const acc = [], bv = [], ruas = [], meshes = [], peta = new Map(); let awal = 0;
  const tulis = (x, target) => { const p = Buffer.from(x.buffer, x.byteOffset, x.byteLength), g = (4 - p.length % 4) % 4; bv.push({ buffer: 0, byteOffset: awal, byteLength: p.length, target }); ruas.push(p, Buffer.alloc(g)); awal += p.length + g; return bv.length - 1; };
  const r = v => +v.toFixed(5);
  const jaring = (P, I, material) => { const min = [1e9, 1e9, 1e9], max = [-1e9, -1e9, -1e9]; P.forEach((v, i) => { min[i % 3] = Math.min(min[i % 3], v); max[i % 3] = Math.max(max[i % 3], v); }); const besar = P.length / 3 > 65535;
    acc.push({ bufferView: tulis(P, 34962), componentType: 5126, count: P.length / 3, type: 'VEC3', min: min.map(r), max: max.map(r) }, { bufferView: tulis(besar ? Uint32Array.from(I) : Uint16Array.from(I), 34963), componentType: besar ? 5125 : 5123, count: I.length, type: 'SCALAR' });
    meshes.push({ primitives: [{ attributes: { POSITION: acc.length - 2 }, indices: acc.length - 1, material }] }); return meshes.length - 1; };
  j.nodes = nodes.map(({ q, g }) => {
    if (g) { const Ps = g.isi.map(p => lihat(p.attributes.POSITION, Float32Array, 3)), P = new Float32Array(Ps.reduce((s, x) => s + x.length, 0)), I = []; let o = 0; g.isi.forEach((p, i) => { P.set(Ps[i], o * 3); for (const v of idxOf(p.indices)) I.push(v + o); o += Ps[i].length / 3; }); return { name: g.nama, mesh: jaring(P, I, g.mat) }; }
    if (q.mesh === undefined) return q;
    if (!peta.has(q.mesh)) { const p = j.meshes[q.mesh].primitives; if (p.length > 1) throw new Error('primitif banyak'); peta.set(q.mesh, jaring(lihat(p[0].attributes.POSITION, Float32Array, 3), idxOf(p[0].indices), p[0].material)); }
    const o = { name: q.name, mesh: peta.get(q.mesh) }; for (const k of ['translation', 'rotation', 'scale', 'matrix']) if (q[k]) o[k] = q[k].map(r); return o;
  });
  j.scenes = [{ nodes: j.nodes.map((_, i) => i) }]; j.scene = 0; Object.assign(j, { meshes, accessors: acc, bufferViews: bv, buffers: [{ byteLength: awal }] });
  let teks = Buffer.from(JSON.stringify(j)); teks = Buffer.concat([teks, Buffer.alloc((4 - teks.length % 4) % 4, 32)]);
  const isi = Buffer.concat(ruas), k = Buffer.alloc(20), k2 = Buffer.alloc(8); k.write('glTF'); k.writeUInt32LE(2, 4); k.writeUInt32LE(28 + teks.length + isi.length, 8); k.writeUInt32LE(teks.length, 12); k.write('JSON', 16); k2.writeUInt32LE(isi.length, 0); k2.write('BIN\0', 4);
  fs.writeFileSync(keluar, Buffer.concat([k, teks, k2, isi])); return [b.length >> 10, (28 + teks.length + isi.length) >> 10];
}
const ASET = {};
export const DATA = {};
const P1 = 'Pesawat Perang Dunia I';
const buat = daftar(ASET, DATA);

if (import.meta.url === `file://${process.argv[1]}`) {
  const A = process.argv.slice(2);
  if (A[0] === '--padat') A.slice(1).forEach(k => { const p = new URL(`../../assets/forma/${k}.glb`, import.meta.url).pathname; if (fs.existsSync(p)) console.log(k, gabungGlb(p).join(' → ') + ' KB'); });
  else tulis('kit-alut-baling.mjs', ASET);
}
