// Kit alutsista: jet tempur dan serang. Berkas ini = MESIN KELUARGA (fungsi jet()) + jet generasi 1–2.
// Generasi 3–4 di kit-alut-jet-2.mjs, generasi 4,5 ke atas di kit-alut-jet-3.mjs.
// Pakai: node tools/forma/kit-alut-jet.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci>
//
// Cara membaca data satu jet (semua meter):
//   s = jarak dari UJUNG HIDUNG badan ke belakang · z = tinggi dari tanah · x = ke samping. Titik asal dipindah ke tengah pesawat di akhir.
//   badan   [[s, a, atas, bawah, zPusat, kotakAtas, kotakBawah, geserX], …]  a = setengah lebar; 2 = lonjong, 4 = hampir kotak, 1.3 = bersudut di pinggang
//           atau [[s, [[x,z], … separuh kanan dari puncak ke perut]], …] untuk badan siluman bersegi (sudut = indeks titik pinggang)
//   sayap   st: [[x, sTepiDepan, panjang, z, tebal], …] dari akar ke ujung
//   sirip   st: [[z, sTepiDepan, panjang, x, tebal], …] dari bawah ke atas
// PART (sumbu ENGINE): r_kanopi (kanopib = kanopi kedua) · r_elevl/r_elevr (bidang guling belakang, atau elevon pada sayap delta) · r_kanardl/r_kanardr
//   r_kemudi (kemudil/kemudir bila sirip dua) · r_sayapl/r_sayapr (sayap ayun) · r_kakid, r_kakil, r_kakir = kaki roda depan/kiri/kanan ('lepas' = disembunyikan saat terbang)
//   r_rudal<n>l/r, r_bom<n>…, r_tangki<n>…, r_roket<n>… = muatan gantung, tiap butir bisa dilepas/diluncurkan sendiri oleh adegan.
import { Rakit, penampang, loftY, loftX, bubutY, kakiRoda, kotak, silinder, pipa, bola, prismaZ, deret, DUA, CAT, HITAM, BENING, KROM, LAMPU, LAMPU_MERAH, M, hex, f, pts2, tulis } from './alat-perang.mjs';
export { DUA, CAT, HITAM, BENING, KROM, LAMPU, LAMPU_MERAH, M, hex, kotak, silinder, pipa, bola, bubutY, loftX, loftY, prismaZ, penampang, tulis, f, pts2, deret };
export const ASET = {}, DATA = {};

/* ============================================================ 1. KULIT BADAN ============================================================ */
/** Hermite monoton per kolom terhadap kolom 0: licin, tidak menggelembung melewati titik kontrol */
export function padat(L, n) {
  if (n <= 1) return L;
  const iris = L.slice(1).map((r, i) => r.map((v, j) => (v - L[i][j]) / (r[0] - L[i][0])));
  const g = L.map((r, i) => r.map((_, j) => {
    const a = iris[i - 1]?.[j], b = iris[i]?.[j];
    if (a === undefined) return b;
    if (b === undefined) return a;
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
  }));
  const out = [];
  for (let i = 0; i < L.length - 1; i++) {
    const h = L[i + 1][0] - L[i][0];
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      out.push(L[i].map((v, j) => (2 * t3 - 3 * t2 + 1) * v + (t3 - 2 * t2 + t) * h * g[i][j] + (-2 * t3 + 3 * t2) * L[i + 1][j] + (t3 - t2) * h * g[i + 1][j]));
    }
  }
  return [...out, L.at(-1)];
}
const sela = (L, s) => {   // baris hasil interpolasi lurus di s
  if (s <= L[0][0]) return [s, ...L[0].slice(1)];
  if (s >= L.at(-1)[0]) return [s, ...L.at(-1).slice(1)];
  const i = L.findIndex(r => r[0] >= s), a = L[Math.max(i - 1, 0)], b = L[i], t = (s - a[0]) / (b[0] - a[0] || 1);
  return a.map((v, j) => v + (b[j] - v) * t);
};

/** Kulit memanjang. Superelips, atau poligon separuh (cermin kiri-kanan), atau poligon penuh di samping (penuh: true, mulai dari sudut luar, lewat atas; kiri = indeks sudut dalam). */
export class Kulit {
  constructor(st, { seg = 28, n = 4, xc = 0, sudut = 0, penuh = false, sisi = 1 } = {}) {
    this.poli = Array.isArray(st[0][1]);
    this.seg = seg; this.xc = xc; this.sudut = sudut; this.penuh = penuh; this.sisi = sisi;
    const L = st.map(r => (this.poli ? [r[0], ...r[1].flat()] : [r[0], r[1], r[2], r[3] ?? r[2], r[4] ?? 0, r[5] ?? 2, r[6] ?? r[5] ?? 2, r[7] ?? 0]));
    this.b = padat(L, n);
    this.a0 = L[0][0]; this.a1 = L.at(-1)[0];
    this.kiri = this.poli ? (penuh ? sudut : sudut * 2) : seg / 2;
  }
  baris(s) { return sela(this.b, s); }
  potong(a, b) { return [this.baris(a), ...this.b.filter(r => r[0] > a + .004 && r[0] < b - .004), this.baris(b)]; }
  titik(r, g = 0) {   // keliling penampang; indeks 0 = pinggang kanan, lalu ke atas; g = tumbuh ke luar
    if (!this.poli) return penampang(Math.max(r[1] + g, .004), Math.max(r[2] + g, .004), Math.max(r[3] + g, .004), r[4], r[5], r[6], this.seg, this.xc + this.sisi * r[7]);
    const h = [];
    for (let i = 1; i < r.length; i += 2) h.push([r[i], r[i + 1]]);
    let p;
    if (this.penuh) {
      p = h.map(([x, z]) => [this.xc + x, z]);
      if (this.sisi < 0) { const c = this.sudut, q = p.map(([x, z]) => [-x, z]); p = [...q.slice(0, c + 1).reverse(), ...q.slice(c + 1).reverse()]; }
    } else {
      const c = this.sudut, H = h.length;
      p = [...h.slice(0, c + 1).reverse(), ...h.slice(1).map(([x, z]) => [-x, z]), ...h.slice(c + 1, H - 1).reverse()];
    }
    if (g) {
      const cx = p.reduce((t, q) => t + q[0], 0) / p.length, cz = p.reduce((t, q) => t + q[1], 0) / p.length;
      p = p.map(([x, z]) => { const d = Math.hypot(x - cx, z - cz) || 1; return [x + ((x - cx) / d) * g, z + ((z - cz) / d) * g]; });
    }
    return p;
  }
  puncak(s) { return Math.max(...this.titik(this.baris(s)).map(p => p[1])); }
  perut(s) { return Math.min(...this.titik(this.baris(s)).map(p => p[1])); }
  lebar(s) { return Math.max(...this.titik(this.baris(s)).map(p => p[0])); }
  /** loft antara a..b; bagian: 'semua' | 'atas' | 'bawah' (terbelah di pinggang, geser k titik) */
  loft(a = this.a0, b = this.a1, bagian = 'semua', k = 0, g = 0) {
    return loftY(this.potong(a, b).map(r => [r[0], this.iris(this.titik(r, g), bagian, k)]));
  }
  iris(p, bagian, k = 0) {
    if (bagian === 'semua') return p;
    const N = p.length, q = i => p[((i % N) + N) % N], out = [];
    if (bagian === 'atas') for (let i = k; i <= this.kiri - k; i++) out.push(q(i));
    else for (let i = this.kiri - k; i <= N + k; i++) out.push(q(i));
    return out;
  }
  /** garis panel melingkar (cincin tipis sedikit menonjol) */
  cincin(s, w = .02, g = .004) { const r = this.baris(s); return loftY([[s - w / 2, this.titik(r, g)], [s + w / 2, this.titik(r, g)]]); }
  /** pelat penutup tipis di kulit: u0..u1 = pecahan keliling dari pinggang (0) ke pinggang seberang (1); negatif = sisi bawah */
  pelat(u0, u1, a, b, g = .004) {
    const di = (p, u) => { const N = p.length, v = u >= 0 ? u * this.kiri : u * (N - this.kiri), i = Math.floor(v), t = v - i, A = p[((i % N) + N) % N], B = p[(((i + 1) % N) + N) % N]; return [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]; };
    return loftY([a, (a + b) / 2, b].map(s => { const r = this.baris(s), L = this.titik(r, g), D = this.titik(r, -.03), U = deret(u0, u1, 4); return [s, [...U.map(u => di(D, u)).reverse(), ...U.map(u => di(L, u))]]; }));
  }
  /** garis panel memanjang di titik keliling ke-i (boleh pecahan) */
  garis(i, a, b, w = .018, g = .004) {
    return loftY(this.potong(a, b).map(r => {
      const p = this.titik(r), N = p.length, i0 = Math.floor(i), t = i - i0, A = p[((i0 % N) + N) % N], B = p[(i0 + 1 + N) % N];
      const x = A[0] + (B[0] - A[0]) * t, z = A[1] + (B[1] - A[1]) * t, d = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, ux = (B[0] - A[0]) / d, uz = (B[1] - A[1]) / d;
      const e = Math.min(w / 2, d * .4), nx = uz, nz = -ux;   // n = arah keluar
      return [r[0], [[-e, -.02], [-e, g], [e, g], [e, -.02]].map(([k, j]) => [x + ux * k + nx * j, z + uz * k + nz * j])];
    }));
  }
}

/* ============================================================ 2. BIDANG (sayap, ekor, sirip) ============================================================ */
/** stasiun sayap di |x| = x (interpolasi lurus) → [x, s, c, z, tebal] */
export const diSayap = (st, x) => sela(st.map(r => [r[0], r[1], r[2], r[3], r[4] ?? r[2] * .05]), x);
const tebalDi = (x, t) => 5 * t * (.2969 * Math.sqrt(x) - .126 * x - .3516 * x * x + .2843 * x ** 3 - .1036 * x ** 4);
/** potongan profil dari pecahan f0..f1 panjang sayap; sisi 'semua' | 'atas' | 'bawah' */
function prof([, s, c, z, tb], f0 = 0, f1 = 1, sisi = 'semua', n = 6) {
  const N = f1 - f0 < .35 ? 3 : n, xs = Array.from({ length: N + 1 }, (_, i) => f0 + (f1 - f0) * (f0 < .02 ? .5 - .5 * Math.cos((Math.PI * i) / N) : i / N));
  const h = x => tebalDi(x, 1) * tb + Math.min(.005, c * .02) * x;
  const at = xs.map(x => [s + c * x, z + h(x)]).reverse(), bw = xs.map(x => [s + c * x, z - h(x)]);
  if (f0 < .001) at.pop();
  if (sisi === 'atas') return [...(f0 < .001 ? [[s, z]] : [[s + c * f0, z]]), [s + c * f1, z], ...at];
  if (sisi === 'bawah') return [...bw, [s + c * f1, z], ...(f0 < .001 ? [] : [[s + c * f0, z]])];
  return [...bw, ...at];
}
/** satu lempeng sayap di sisi sd, dari xa ke xb, antara pecahan fa(x)..fb(x) */
function lempeng(sd, st, xa, xb, fa, fb, sisi) {
  const X = [xa, ...st.map(r => r[0]).filter(x => x > xa + .01 && x < xb - .01), xb];
  return loftX(X.map(x => { const r = diSayap(st, x); return [sd * x, prof(r, fa(r), fb(r), sisi)]; }));
}
/** garis engsel/panel tipis di sayap: dari (x1, pecahan f1) ke (x2, f2) */
function garisSayap(sd, st, x1, f1, x2, f2, w = .02) {
  const q = (x, fr) => { const [, s, c, z, tb] = diSayap(st, x), h = tebalDi(Math.max(fr, .02), 1) * tb + .006, y = s + c * fr; return [sd * x, [[y - w / 2, z - h], [y + w / 2, z - h], [y + w / 2, z + h], [y - w / 2, z + h]]]; };
  return loftX([q(x1, f1), q(x2, f2)]);
}

/* ============================================================ 3. SENJATA GANTUNG ============================================================ */
// R jari-jari, L panjang, h = panjang hidung, b = hidung bulat, warna, hw = warna hidung, S = sirip [[jarak dari hidung, akar, ujung, tinggi, geser], …], n sirip, sd = sudut sirip pertama
const PUTIH = '#d9dad4', ABU_R = '#b9bfc0', ZAITUN = '#5c6248', GELAP = '#2b2d30', KUNING = '#c9a227';
export const SENJATA = {
  aim9b: { R: .064, L: 2.83, h: .2, b: 1, w: PUTIH, hw: GELAP, S: [[.3, .22, .02, .13, .2], [2.38, .42, .3, .2, .12]] },
  aim9: { R: .064, L: 2.87, h: .22, b: 1, w: '#cfd2d0', hw: GELAP, S: [[.34, .22, .05, .17, .13], [2.38, .44, .28, .22, .16]], g: [[.8, .05, KUNING]] },
  aim9x: { R: .064, L: 3.02, h: .26, b: 1, w: ABU_R, hw: GELAP, S: [[.62, .16, .1, .07, .06], [2.62, .3, .2, .13, .08]], g: [[.9, .05, KUNING]] },
  aim120: { R: .089, L: 3.65, h: .55, w: ABU_R, hw: '#cfd3d1', S: [[1.72, .36, .04, .17, .3], [3.24, .32, .16, .2, .14]], g: [[1.1, .06, KUNING], [2.3, .05, '#6b4a2e']] },
  aim7: { R: .1, L: 3.66, h: .7, w: PUTIH, hw: '#e6e6e0', S: [[1.42, .52, .06, .4, .44], [3.2, .38, .16, .3, .2]], g: [[.95, .06, KUNING]] },
  aim54: { R: .19, L: 3.95, h: 1, w: PUTIH, hw: '#c8c6ba', S: [[1.55, 1.75, .5, .27, 1.2], [3.5, .38, .3, .27, .06]], g: [[1.25, .07, KUNING]] },
  aim4: { R: .083, L: 2.02, h: .25, b: 1, w: '#c9ccc6', hw: '#7e5b2f', S: [[.85, 1, .3, .17, .7]] },
  meteor: { R: .089, L: 3.67, h: .6, w: ABU_R, hw: '#d8dad6', S: [[3.3, .3, .16, .16, .12]], pipi: 1, g: [[1.2, .06, KUNING]] },
  irist: { R: .064, L: 2.94, h: .22, b: 1, w: ABU_R, hw: GELAP, S: [[1.15, 1.0, .85, .05, .1], [2.66, .24, .14, .16, .1]], g: [[.75, .05, KUNING]] },
  asraam: { R: .083, L: 2.9, h: .25, b: 1, w: ABU_R, hw: GELAP, S: [[2.62, .24, .12, .14, .12]] },
  r3: { R: .064, L: 2.83, h: .2, b: 1, w: PUTIH, hw: GELAP, S: [[.3, .22, .02, .13, .2], [2.36, .44, .3, .2, .13]] },
  r60: { R: .06, L: 2.1, h: .2, b: 1, w: PUTIH, hw: GELAP, S: [[.25, .1, .06, .05, .03], [.42, .16, .04, .11, .11], [1.45, .5, .32, .14, .16]] },
  r73: { R: .085, L: 2.9, h: .24, b: 1, w: PUTIH, hw: GELAP, S: [[.34, .13, .07, .06, .05], [.62, .2, .06, .13, .13], [2.45, .36, .24, .17, .1]] },
  r27: { R: .115, L: 4.08, h: .7, w: PUTIH, hw: '#c8c6ba', S: [[.85, .16, .1, .1, .06], [1.55, .3, .56, .37, -.12], [3.5, .42, .3, .27, .12]] },
  r77: { R: .1, L: 3.6, h: .6, w: PUTIH, hw: '#c8c6ba', S: [[1.5, 1.0, .75, .1, .2]], kisi: 1 },
  r23: { R: .1, L: 4.4, h: .6, w: PUTIH, hw: '#d2d0c6', S: [[.9, .2, .1, .1, .08], [2.0, .8, .06, .42, .68], [3.75, .42, .25, .25, .15]] },
  r40: { R: .155, L: 5.9, h: 1.1, w: PUTIH, hw: '#c8c6ba', S: [[1.35, .4, .1, .2, .28], [2.75, 1.75, .3, .6, 1.4], [5.2, .5, .35, .3, .15]] },
  r33: { R: .19, L: 4.15, h: .8, w: PUTIH, hw: '#c8c6ba', S: [[1.7, 1.5, .8, .26, .6], [3.6, .4, .28, .35, .12]] },
  r37: { R: .19, L: 4.06, h: .95, w: PUTIH, hw: '#c8c6ba', S: [[1.9, 1.3, 1.0, .12, .2], [3.55, .4, .28, .27, .12]] },
  r98: { R: .14, L: 4.2, h: .7, w: PUTIH, hw: '#c8c6ba', S: [[.75, .3, .1, .18, .2], [2.2, 1.1, .2, .35, .85]] },
  rs2: { R: .1, L: 2.5, h: .35, w: PUTIH, hw: '#c8c6ba', S: [[.5, .2, .06, .15, .14], [1.35, .55, .2, .24, .35]] },
  magic: { R: .079, L: 2.75, h: .25, b: 1, w: PUTIH, hw: GELAP, S: [[.4, .14, .08, .09, .06], [.62, .22, .06, .15, .16], [2.3, .38, .24, .2, .14]] },
  mica: { R: .08, L: 3.1, h: .4, w: ABU_R, hw: GELAP, S: [[1.0, 1.35, 1.2, .07, .15], [2.72, .3, .16, .16, .12]] },
  s530: { R: .13, L: 3.8, h: .75, w: PUTIH, hw: '#c8c6ba', S: [[1.35, 1.6, .9, .18, .7], [3.35, .4, .28, .3, .12]] },
  r530: { R: .13, L: 3.28, h: .7, w: PUTIH, hw: '#c8c6ba', S: [[1.3, 1.0, .1, .42, .9], [2.8, .35, .2, .3, .15]] },
  firestreak: { R: .11, L: 3.19, h: .45, w: PUTIH, hw: '#4a5a58', S: [[1.35, .55, .5, .26, .06], [2.65, .3, .2, .18, .1]] },
  python: { R: .08, L: 3.1, h: .24, b: 1, w: '#b9b39c', hw: GELAP, S: [[.35, .12, .06, .06, .06], [.6, .22, .08, .15, .14], [2.35, .62, .4, .17, .2]] },
  derby: { R: .08, L: 3.62, h: .5, w: '#b9b39c', hw: '#d8d6cc', S: [[.75, .22, .08, .16, .14], [2.0, .5, .2, .2, .3], [3.3, .28, .18, .12, .1]] },
  astra: { R: .089, L: 3.6, h: .55, w: ABU_R, hw: '#d8d6cc', S: [[1.45, 1.35, 1.1, .08, .2], [3.22, .3, .18, .19, .12]] },
  pl5: { R: .064, L: 2.9, h: .22, b: 1, w: PUTIH, hw: GELAP, S: [[.36, .2, .08, .14, .12], [2.42, .42, .3, .17, .12]] },
  pl8: { R: .08, L: 2.95, h: .24, b: 1, w: PUTIH, hw: GELAP, S: [[.36, .3, .06, .24, .26], [2.2, .7, .45, .25, .25]] },
  pl10: { R: .08, L: 3, h: .26, b: 1, w: '#e2e3de', hw: GELAP, S: [[1.2, 1.15, .95, .05, .15], [2.65, .3, .2, .18, .1]] },
  pl12: { R: .1, L: 3.93, h: .6, w: '#e2e3de', hw: '#d2d0c6', S: [[1.95, .36, .06, .17, .3], [3.5, .34, .2, .2, .14]] },
  pl15: { R: .1, L: 4, h: .62, w: '#e2e3de', hw: '#d2d0c6', S: [[2.1, .4, .12, .12, .28], [3.62, .28, .16, .15, .12]] },
  harm: { R: .127, L: 4.17, h: .6, w: PUTIH, hw: '#c2c0b4', S: [[1.75, .6, .12, .43, .42], [3.85, .32, .2, .22, .1]] },
  shrike: { R: .1, L: 3.05, h: .6, w: PUTIH, hw: '#c2c0b4', S: [[1.35, .4, .05, .35, .36], [2.75, .26, .16, .16, .1]] },
  maverick: { R: .152, L: 2.49, h: .26, b: 1, w: '#8b9082', hw: '#40464a', S: [[.95, 1.2, .3, .21, .95], [2.22, .24, .2, .21, .04]] },
  hellfire: { R: .089, L: 1.63, h: .2, b: 1, w: ZAITUN, hw: GELAP, S: [[.4, .12, .08, .07, .05], [1.25, .34, .22, .08, .12]] },
  harpun: { R: .172, L: 3.85, h: .5, w: '#dfe0dc', hw: '#c2c0b4', S: [[1.75, .75, .35, .29, .4], [3.45, .35, .2, .24, .14]] },
  exocet: { R: .175, L: 4.7, h: .75, w: '#c9ccc6', hw: '#c2c0b4', S: [[2.0, .85, .15, .38, .7], [4.2, .4, .22, .22, .18]] },
  rbs15: { R: .25, L: 4.35, h: .8, w: '#8b938c', hw: '#6a7270', S: [[2.6, .9, .4, .4, .45]] },
  kormoran: { R: .172, L: 4.4, h: .7, w: '#7f8a80', hw: '#5d655d', S: [[1.9, .9, .2, .33, .7], [3.95, .35, .25, .2, .1]] },
  jsm: { R: .22, L: 4, h: .7, w: '#8f979b', hw: '#7a8286', S: [[3.4, .4, .2, .25, .2]] },
  stormshadow: { R: .24, L: 5.1, h: .8, w: '#7c8288', hw: '#5d6368', S: [[2.2, .8, .3, .5, .7], [4.6, .4, .3, .3, .1]], n: 2, sd: 90 },
  kh29: { R: .19, L: 3.9, h: .5, w: '#c9ccc6', hw: '#8d8f88', S: [[.5, .25, .12, .16, .14], [2.2, 1.3, .3, .36, 1.0]] },
  kh31: { R: .18, L: 4.7, h: .8, w: '#c9ccc6', hw: '#8d8f88', S: [[2.6, .6, .3, .3, .3], [4.2, .42, .26, .3, .12]], ram: 1 },
  kh35: { R: .21, L: 3.85, h: .5, w: '#c9ccc6', hw: '#a9aaa2', S: [[1.9, .7, .4, .26, .25], [3.45, .32, .2, .2, .1]] },
  kh25: { R: .138, L: 3.7, h: .3, b: 1, w: '#c9ccc6', hw: GELAP, S: [[.6, .2, .08, .2, .14], [2.4, 1.0, .2, .28, .8]] },
  kh58: { R: .19, L: 4.8, h: .8, w: '#c9ccc6', hw: '#a9aaa2', S: [[1.9, 1.0, .1, .42, .9], [4.2, .4, .25, .25, .15]] },
  brahmos: { R: .33, L: 8.3, h: 1.2, w: '#c9ccc6', hw: '#5f6468', S: [[4.6, 1.2, .4, .5, .8], [7.5, .5, .3, .35, .2]] },
  yj12: { R: .37, L: 6.3, h: 1.2, w: '#c9ccc6', hw: '#8d8f88', S: [[3.4, 1.4, .4, .4, .9], [5.8, .45, .25, .3, .2]] },
  yj83: { R: .18, L: 5, h: .6, w: '#dfe0dc', hw: '#c2c0b4', S: [[2.3, .7, .35, .3, .35], [4.55, .4, .22, .26, .15]] },
  mk82: { R: .137, L: 2.2, h: .75, w: ZAITUN, S: [[1.72, .46, .3, .07, .14]], bom: 1, g: [[.78, .06, KUNING]] },
  mk82sn: { R: .137, L: 2.3, h: .75, w: ZAITUN, S: [[1.6, .66, .6, .12, .04]], bom: 1 },
  mk83: { R: .178, L: 3, h: 1, w: ZAITUN, S: [[2.35, .6, .4, .1, .18]], bom: 1, g: [[1.05, .06, KUNING]] },
  mk84: { R: .229, L: 3.28, h: 1.1, w: ZAITUN, S: [[2.6, .62, .42, .16, .18]], bom: 1, g: [[1.15, .06, KUNING]] },
  jdam: { R: .15, L: 2.35, h: .75, w: '#747b80', S: [[1.95, .34, .2, .12, .12], [.95, .7, .55, .03, .1]], bom: 1 },
  gbu12: { R: .137, L: 3.27, h: .95, w: '#6f7564', hw: '#aeb2ae', S: [[.45, .22, .12, .2, .1], [2.65, .6, .4, .28, .2]], bom: 1 },
  gbu10: { R: .229, L: 4.3, h: 1.2, w: '#6f7564', hw: '#aeb2ae', S: [[.5, .28, .16, .28, .12], [3.5, .75, .5, .4, .25]], bom: 1 },
  gbu31: { R: .229, L: 3.88, h: 1.1, w: '#747b80', S: [[3.3, .45, .28, .18, .16], [1.5, 1.2, 1.0, .04, .1]], bom: 1 },
  sdb: { R: .095, L: 1.8, h: .5, w: '#8f979b', S: [[1.55, .22, .12, .1, .08]], bom: 1 },
  klaster: { R: .2, L: 2.35, h: .45, w: '#d5d6d0', S: [[1.75, .58, .5, .14, .08]] },
  napalm: { R: .235, L: 3.3, h: .8, w: '#a9adab', S: [] , ekor: .6 },
  fab100: { R: .134, L: 1.05, h: .35, w: '#6a7268', S: [[.78, .27, .24, .06, .03]], bom: 1 },
  fab250: { R: .15, L: 1.95, h: .5, w: '#747c72', S: [[1.5, .45, .4, .08, .05]], bom: 1 },
  fab500: { R: .2, L: 2.45, h: .7, w: '#747c72', S: [[1.95, .5, .4, .13, .1]], bom: 1 },
  kab500: { R: .2, L: 3.05, h: .5, b: 1, w: '#747c72', hw: GELAP, S: [[.55, .2, .1, .18, .1], [2.45, .5, .35, .28, .15]] },
  upab: { R: .2, L: 3, h: .6, w: '#8b9399', S: [[2.6, .36, .25, .2, .1]] },
  spice: { R: .2, L: 3.3, h: .5, b: 1, w: '#8b9082', hw: GELAP, S: [[.6, .2, .1, .16, .1], [2.8, .4, .28, .22, .12]] },
  nuklir: { R: .25, L: 3.7, h: .9, w: '#c9ccc6', hw: '#b0512f', S: [[2.95, .7, .4, .24, .3]] },
  hvar: { R: .064, L: 1.75, h: .3, w: '#8b9082', S: [[1.45, .25, .22, .11, .02]] },
  zuni: { R: .2, L: 2.5, h: .3, w: '#dfe0dc', S: [], sarang: 4 },
  lau: { R: .2, L: 1.55, h: .06, w: '#dfe0dc', S: [], sarang: 13 },
  ub32: { R: .24, L: 2.08, h: .55, w: '#a9b0b0', S: [], sarang: 13, kerucut: 1, ekor: .45 },
  s24: { R: .12, L: 2.33, h: .45, w: '#9aa19b', S: [[1.95, .34, .26, .18, .08]] },
  r4m: { R: .0275, L: .81, h: .14, w: '#8b9082', S: [] },
  mk4: { R: .2, L: 2.2, h: .5, w: '#dfe0dc', S: [], ekor: .5 },
  litening: { R: .2, L: 2.2, h: .24, b: 1, w: '#9aa3a8', hw: '#30363b', S: [] },
  khibiny: { R: .17, L: 4, h: .7, w: '#c9ccc6', hw: '#c8c6ba', S: [], ekor: .7 },
  ecm: { R: .17, L: 3.3, h: .5, w: '#7d868c', hw: '#c8c6ba', S: [], ekor: .4 },
  alq99: { R: .27, L: 4.7, h: .9, w: '#a4acb0', hw: '#c8c6ba', S: [], ekor: 1.2, angin: 1 },
  meriam: { R: .24, L: 5, h: .9, w: '#8b938c', hw: '#50565a', S: [], ekor: 1 },
  tangki: { S: [] },
};
/** satu bentuk diulang keliling sumbu y, digabung jadi satu jaring (lebih ringan daripada banyak node) */
const keliling = (bentuk, sudut) => sudut.map((a, i) => { const q = `${bentuk} | rot(0,${f(a)},0)`; return i ? `add(${q})` : q; }).join(' | ');
const letak = (x, s, z) => ` | move(${f(x)},${f(s)},${f(z)})`;
/** satu senjata, hidung di (0, 0, 0) memanjang ke +y (belakang), ditulis di titik (x, s, z) */
export function senjata(K, id, jenis, x, s, z, o = {}) {
  const q = { ...SENJATA[jenis], ...o }, { R, L } = q, seg = R > .2 ? 18 : R > .1 ? 14 : 12, cat = CAT(q.w || '#a4acb0', .5), nm = n => `${id}_${n}`;
  if (jenis === 'tangki') {   // tangki bahan bakar cadangan
    const st = [[0, .012], [.06 * L, .4 * R], [.2 * L, .82 * R], [.36 * L, R], [.62 * L, R], [.82 * L, .72 * R], [.95 * L, .32 * R], [L, .02]].map(([d, r]) => [d, r, r]);
    K.add(nm('tangki'), `${new Kulit(st, { seg: 18, n: 2 }).loft()} | move(${f(x)},${f(s)},${f(z)})`, cat);
    [.36, .62].forEach((u, i) => K.add(nm('kelim' + i), silinder(R * 1.012, .025, x, s + L * u, z, 'y', 18), CAT('#5d656b')));
    if (q.sirip) K.ulang(nm('sirip'), `extrude2d(${pts2([[.8 * L, R * .5], [.88 * L, R * 1.35], [.96 * L, R * 1.35], [.96 * L, R * .2]])}, z0=-.012, z1=.012) | rot(90,0,90)`, [[x, s, z], [x, s, z]], cat, q.sirip === 1 ? [[0, 90, 0], [0, -90, 0]] : [[0, 135, 0], [0, -135, 0]]);
    return;
  }
  const H = q.h, ogif = deret(0, 1, 6).map(u => [R * (q.b ? Math.sqrt(1 - (1 - u) ** 2) : q.bom ? Math.sin((u * Math.PI) / 2) ** .7 : Math.sin((u * Math.PI) / 2) ** .85), -u * H]);
  if (q.kerucut) ogif.splice(0, 6, [R * .5, 0], [R * .62, -.1], [R * .95, -H * .85], [R, -H]);
  if (!q.kerucut && q.sarang) ogif.splice(0, 6, [0, 0], [R * .9, 0], [R, -H]);
  const ek = q.ekor || (q.bom ? L * .4 : R * .8), er = q.ekor || q.bom ? .3 : .75;
  K.add(nm('hidung'), bubutY([...(ogif[0][0] > 0 ? [[0, 0]] : []), ...ogif, [0, -H - .002]], x, s, z, seg), q.hw ? CAT(q.hw, .4) : cat);
  K.add(nm('badan'), bubutY([[0, -H], [R, -H], [R, -(L - ek)], [R * (er + .45 * (1 - er)), -(L - ek * .42)], [R * er, -L], [R * er * .6, -L], [0, -L + R * .4]], x, s, z, seg), cat);
  (q.g || []).forEach(([d, w, c], i) => K.add(nm('gelang' + i), silinder(R * 1.015, w, x, s + d, z, 'y', seg), CAT(c)));
  const n = q.n || 4, sd = q.sd ?? 45, putar = Array.from({ length: n }, (_, k) => sd + (360 * k) / n), ps = letak(x, s, z);
  q.S.forEach(([d, akar, ujung, h, geser = 0], i) => {
    const t = Math.max(R * .06, .006), r0 = R * (q.bom && d > L * .6 ? .45 : .9);
    K.add(nm('sirip' + i), keliling(`extrude2d(${pts2([[d, r0], [d + geser, R + h], [d + geser + ujung, R + h], [d + akar, r0]])}, z0=${f(-t / 2)}, z1=${f(t / 2)}) | rot(90,0,90)`, putar) + ps, cat);
  });
  if (q.kisi) K.add(nm('kisi'), keliling(`(${kotak(.22, .03, .16, 0, L - .28, R + .1)} | cut(${kotak(.08, .1, .12, .055, L - .28, R + .1)}) | cut(${kotak(.08, .1, .12, -.055, L - .28, R + .1)}))`, putar) + ps, cat);
  if (q.pipi) [-1, 1].forEach((a, i) => K.add(nm('pipi' + i), new Kulit([[1.45, .02, .03, .03, 0], [1.75, .045, .055, .055, 0, 3], [3.2, .045, .055, .055, 0, 3], [3.6, .03, .03, .03, 0]], { seg: 10, n: 1, xc: a * R * .8 }).loft() + ` | move(${f(x)},${f(s)},${f(z - R * .75)})`, cat));
  if (q.ram) K.add(nm('ram'), keliling(silinder(.055, 2.1, 0, 3.3, R + .05, 'y', 10), putar.map(p => p + 45)) + ps, cat);
  if (q.sarang) {   // moncong tabung roket
    const LB = q.sarang > 6 ? [[0, 0], ...Array.from({ length: 6 }, (_, i) => [.42 * R * Math.cos(i * 1.047), .42 * R * Math.sin(i * 1.047)]), ...(q.kerucut ? [] : Array.from({ length: 9 }, (_, i) => [.76 * R * Math.cos(i * .698), .76 * R * Math.sin(i * .698)]))] : [[-.5, -.5], [.5, -.5], [-.5, .5], [.5, .5]].map(p => p.map(v => v * R));
    K.add(nm('lubang'), LB.map(([a, b], i) => { const c = silinder(q.sarang > 6 ? R * .14 : .068, .03, a, -.004, b, 'y', 7); return i ? `add(${c})` : c; }).join(' | ') + ps, HITAM);
  }
  if (q.angin) K.add(nm('angin'), `${kotak(.62, .02, .05, 0, -.06, 0)} | add(${kotak(.05, .025, .62, 0, -.06, 0)})` + ps, HITAM);
}

/* ============================================================ 4. MESIN KELUARGA ============================================================ */
const acak = benih => { let a = benih * 7919 + 13; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const didalam = (P, x, y) => { let d = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if (P[i][1] > y !== P[j][1] > y && x < ((P[j][0] - P[i][0]) * (y - P[i][1])) / (P[j][1] - P[i][1]) + P[i][0]) d = !d; return d; };
const KANVAS_K = M('canvas', hex('#5f5d46'), .95), KACA_L = M('glass', hex('#2f4a45'), .2), LOGAM = CAT('#8f8b84', .42, .55), NOSEL = CAT('#4b4a48', .45, .5);

const gelapkan = (h, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(h.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
export class Jet {
  constructor(kunci, S) {
    this.k = kunci; this.S = S; this.K = new Rakit(kunci);
    this.poros = {}; this.gerak = {}; this.titik = { duduk: [] }; this.anak = {}; this.no = {};
    const w = S.cat, [rr, mm] = w.kilap || [.62, .12];
    this.B = { atas: CAT(w.atas, rr, mm), bawah: CAT(w.bawah || w.atas, rr, mm), radom: CAT(w.radom || '#3b3f43', .6), sirip: CAT(w.sirip || w.atas, rr, mm), garis: CAT(w.garis || '#5a6167', .7), tepi: CAT(w.tepi || w.atas, rr, mm), pelat: CAT(gelapkan(w.atas, .9), rr, mm), logam: LOGAM, hitam: HITAM, gelap: CAT('#2f3236', .6), kaki: CAT(w.kaki || '#d6d8d4', .5, .2), bingkai: CAT(w.bingkai || w.atas, rr, mm) };
    this.bd = new Kulit(S.badan, { seg: S.seg || 28, n: S.n || 3, sudut: S.sudut || 0 });
    this.L = S.panjang || this.bd.a1;
    this.siapKamo();
  }
  warna(b) { return this.B[b] || (typeof b === 'string' && b[0] === '#' ? CAT(b, .6, .1) : b); }
  /* --- kamuflase: bercak besar dilihat dari atas (badan, sayap) dan dari samping (sirip) --- */
  siapKamo() {
    const c = this.S.kamo; if (!c) return;
    const r = acak(c.benih || 3), Lp = this.L, lb = c.lebar || 7;
    const gumpal = (cx, cy, rx, ry) => {
      const n = c.jenis === 'pecah' ? 5 : 13, a0 = r() * 6;
      return Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI, k = c.jenis === 'pecah' ? .8 + r() * .6 : .72 + r() * .5; return [cx + rx * k * Math.cos(a + (n < 6 ? a0 : 0)), cy + ry * k * Math.sin(a + (n < 6 ? a0 : 0))]; });
    };
    this.kamo = c.warna.map((w, j) => {
      const Z = [], X = [], n = c.n?.[j] ?? 7, u = c.r?.[j] ?? 1.5;
      for (let i = 0; i < n; i++) Z.push(gumpal((((i * (j ? .382 : .618) + .13 + j * .3 + r() * .1) % 1) * 2 - 1) * lb * .85, Lp * (.04 + (.92 * (i + .5)) / n) + (r() - .5) * .8, u * (.8 + r() * .8), u * (.6 + r() * .6)));
      const zt = this.S.tinggi || 5; X.push(gumpal(Lp * (.72 + .12 * j), zt * (.5 + .22 * j), u * .75, zt * .1), gumpal(Lp * (.93 - .1 * j), zt * (.8 - .22 * j), u * .8, zt * .1));
      return { bahan: CAT(w, ...(this.S.cat.kilap || [.62, .12])), Z, X };
    });
    this.kamo.forEach((m, j) => {
      m.adaZ = m.adaX = 0;
this.K.temp('kz' + j, m.Z.map((p, i) => (i ? ` | add(${prismaZ(p, -2, 9.03 + i * .01)})` : prismaZ(p, -2, 9.03))).join(''));
      this.K.temp('kx' + j, `extrude2d(${pts2(m.X[0])}, z0=-9.1, z1=9.1) | add(extrude2d(${pts2(m.X[1])}, z0=-9.1, z1=9.1)) | rot(90,0,90)`);
    });
  }
  /** tambah kulit berwarna; contoh = titik-titik [x, s, z] di kulit untuk menguji bercak mana yang kena */
  kulit(nama, bentuk, bahan, contoh, arah = 'Z') {
    const K = this.K; bahan = this.warna(bahan);
    if (!this.kamo || !contoh || (bahan !== this.B.atas && bahan !== this.B.sirip)) return K.add(nama, bentuk, bahan);
    const kena = this.kamo.map((m, j) => contoh.filter(([x, s, z]) => m[arah].some(p => (arah === 'Z' ? didalam(p, x, s) : didalam(p, s, z)))).length), a = arah === 'Z' ? '_kz' : '_kx';
    if (!kena.some(Boolean)) return K.add(nama, bentuk, bahan);
    const t = 'd_' + nama; K.temp(t, bentuk);
    let sisa = '_' + t;
    for (let j = kena.length - 1; j >= 0; j--) {
      if (!kena[j]) continue;
      if (kena[j] === contoh.length) { K.add(`${nama}_k${j}`, sisa, this.kamo[j].bahan); return; }
      K.add(`${nama}_k${j}`, `${sisa} | intersect(${a}${j})`, this.kamo[j].bahan);
      sisa += ` | cut(${a}${j})`;
    }
    K.add(nama, sisa, bahan);
  }
  contohKulit(kl, a, b) { const c = []; kl.potong(a, b).forEach(r => kl.titik(r).forEach(([x, z], i) => { if (i <= kl.kiri) c.push([x, r[0], z]); })); return c; }

  /* --- badan utama: ruas warna, belah dua warna, lubang kokpit, mulut hidung, garis panel --- */
  badanUtama() {
    const { S, K, bd } = this, ruas = S.ruas || (S.radom ? [[S.radom, 'radom'], [bd.a1, 'atas']] : [[bd.a1, 'atas']]);
    let a = bd.a0; const potongan = [];
    ruas.forEach(([b, w]) => { potongan.push([a, b, w]); a = b; });
    const lubang = (s0, s1, zb) => (this.lubang || []).filter(q => q.s1 > s0 && q.s0 < s1 && q.z0 < zb).map(q => ` | cut(${q.n})`).join('');
    potongan.forEach(([s0, s1, w], i) => {
      const dua = S.cat.bawah && w === 'atas', nm = 'badan' + (i || '');
      if (!dua) return this.kulit(nm, bd.loft(s0, s1) + lubang(s0, s1, 99), w, this.contohKulit(bd, s0, s1));
      const k = S.belah || 0, zp = Math.max(...bd.potong(s0, s1).map(r => bd.iris(bd.titik(r), 'atas', k)[0][1]));
      this.kulit(nm + '_a', bd.loft(s0, s1, 'atas', k) + lubang(s0, s1, 99), w, this.contohKulit(bd, s0, s1));
      K.add(nm + '_b', bd.loft(s0, s1, 'bawah', k) + lubang(s0, s1, zp), this.B.bawah);
    });
    (S.panel || deret(bd.a0 + (bd.a1 - bd.a0) * .1, bd.a1 - .6, 8)).forEach((s, i) => { if (!(this.lubang || []).some(q => s > q.s0 - .05 && s < q.s1 + .05)) K.add('panel' + i, bd.cincin(s), this.B.garis); });
    // pelat servis di sisi badan (nada sedikit lebih gelap) supaya kulit tidak polos
    const k0 = [].concat(S.kanopi || [])[0], sK = k0 ? k0.st[0][0] : 2, sB = k0 ? k0.st.at(-1)[0] : 4, sR = ruas[0][1] === 'radom' ? ruas[0][0] : bd.a0 + .4;
    const PL = S.pelat || (bd.poli ? [] : [[.03, .17, sR + .12, Math.min(sR + .75, sK + .4)], [-.22, -.05, sK + .1, sK + .8], [.05, .2, sB - .9, sB - .35], [.12, .3, sB + .5, sB + 1.3], [-.2, .0, bd.a1 - 2.6, bd.a1 - 1.9], [.1, .32, bd.a1 - 1.75, bd.a1 - 1.1]]);
    PL.forEach(([u0, u1, a, b], n) => DUA.forEach(([sd, m]) => K.add(`pelat${n}${m}`, sd > 0 ? bd.pelat(u0, u1, a, b) : u0 >= 0 ? bd.pelat(1 - u1, 1 - u0, a, b) : bd.pelat(-1 - u1, -1 - u0, a, b), this.B.pelat)));
    (S.garis || []).forEach(([i, s0, s1], n) => [i, bd.kiri - i].forEach((j, m) => K.add(`grs${n}${m}`, bd.garis(j, s0, s1), this.B.garis)));
  }
  /* --- gelondong tambahan: nasel mesin, punuk, batang ekor, … --- */
  gelondong(q) {
    const { K } = this;
    (q.x && q.cermin !== 0 ? DUA : [[1, '']]).forEach(([sd, n]) => {
      const kl = new Kulit(q.st, { seg: q.seg || 18, n: q.n || 3, xc: sd * (q.x || 0), sudut: q.sudut || 0, penuh: !!q.penuh, sisi: sd }), id = q.id + n;
      if (q.dua && this.S.cat.bawah) {
        this.kulit(id + '_a', kl.loft(kl.a0, kl.a1, 'atas', q.belah || 0), q.warna || 'atas', this.contohKulit(kl, kl.a0, kl.a1));
        K.add(id + '_b', kl.loft(kl.a0, kl.a1, 'bawah', q.belah || 0), this.B.bawah);
      } else this.kulit(id, kl.loft(), q.warna || 'atas', this.contohKulit(kl, kl.a0, kl.a1));
      (q.panel || []).forEach((s, i) => K.add(`${id}_p${i}`, kl.cincin(s), this.B.garis));
      this[id] = kl;
    });
  }
  /* --- mulut udara: cangkang berongga, bibir bisa miring, dalamnya gelap --- */
  mulut(q) {
    const { K } = this, t = q.tebal || .035, dl = q.dalam || .8;
    (q.cermin === 0 || (!q.x && !q.penuh) ? [[1, '']] : DUA).forEach(([sd, n]) => {
      const kl = new Kulit(q.st, { seg: q.seg || 20, n: q.n || 2, xc: sd * (q.x || 0), sudut: q.sudut || 0, penuh: !!q.penuh, sisi: sd }), id = (q.id || 'mulut') + n, s0 = kl.a0, r0 = kl.baris(s0), P0 = kl.titik(r0);
      const cx = (Math.max(...P0.map(p => p[0])) + Math.min(...P0.map(p => p[0]))) / 2, cz = (Math.max(...P0.map(p => p[1])) + Math.min(...P0.map(p => p[1]))) / 2;
      const rongga = loftY([[s0 - 1.2, kl.titik(r0, -t)], ...kl.potong(s0 + .02, s0 + dl).map(r => [r[0], kl.titik(r, -t)])]);
      const [rx, rz] = q.miring || [0, 0], iris = rx || rz ? ` | cut(${kotak(5, 3, 5, 0, -1.5, 0)} | rot(${rx},0,${sd * rz}) | move(${f(cx)},${f(s0 + (q.geser || .3))},${f(cz)}))` : '';
      const dua = q.dua && this.S.cat.bawah;
      if (dua) {
        this.kulit(id + '_a', kl.loft(s0, kl.a1, 'atas', q.belah || 0) + iris + ` | cut(${rongga})`, q.warna || 'atas', this.contohKulit(kl, s0, kl.a1));
        K.add(id + '_b', kl.loft(s0, kl.a1, 'bawah', q.belah || 0) + iris + ` | cut(${rongga})`, this.B.bawah);
      } else this.kulit(id, kl.loft() + iris + ` | cut(${rongga})`, q.warna || 'atas', this.contohKulit(kl, s0, kl.a1));
      const rd = kl.baris(s0 + dl - .02); K.add(id + '_dalam', loftY([[s0 + dl - .03, kl.titik(rd, -t + .004)], [s0 + dl + .02, kl.titik(rd, -t + .004)]]), HITAM);
      (q.panel || []).forEach((s, i) => K.add(`${id}_p${i}`, kl.cincin(s), this.B.garis));
      if (q.sekat) { const [x, s, p, z, h, m = 0] = q.sekat; K.add(id + '_sekat', `extrude2d(${pts2([[s + m, z - h / 2], [s + p, z - h / 2], [s + p, z + h / 2], [s, z + h / 2]])}, z0=-.014, z1=.014) | rot(90,0,90) | move(${f(sd * x)},0,0)`, this.B.atas); }
      if (q.kerucut) { const [x, s, R, p, z] = q.kerucut; K.add(id + '_kerucut', bubutY([[0, 0], [R * .32, -p * .3], [R * .7, -p * .62], [R, -p], [R * .9, -p * 1.4], [0, -p * 1.4]], sd * x, s, z, 18), CAT(q.wk || '#4a4f53', .5)); }
      this[id] = kl;
    });
  }
  /* --- pipa buang --- */
  nosel(q) {
    const { K } = this, { s, z, R, L = .8, R2 = R * .8 } = q, B = q.warna ? this.warna(q.warna) : NOSEL;
    (q.x ? DUA : [[1, '']]).forEach(([sd, n]) => {
      const x = sd * (q.x || 0), id = 'nosel' + (q.id || '') + n;
      if (q.kotak) {   // pipa pipih dua daun (F-22)
        const [w, h, h2] = q.kotak;
        const irs = (a, b) => [[-a, -b], [a, -b], [a, b], [-a, b]].map(([u, v]) => [x + u, z + v]);
        K.add(id, `${loftY([[s, irs(w, h)], [s + L * .45, irs(w, h)], [s + L, irs(w * .97, h2)]])} | cut(${loftY([[s + .1, irs(w - .05, h2 * .6)], [s + L + .2, irs(w - .05, h2 - .03)]])})`, B);
        K.add(id + '_dalam', kotak(w * 1.9, .03, h2 * 1.3, x, s + .13, z), HITAM);
        [0, 1].forEach(j => K.add(`${id}_daun${j}`, `extrude2d(${pts2([[-w * .97, 0], [w * .97, 0], [0, L * .35]])}, z0=-.012, z1=.012) | move(${f(x)},${f(s + L - .02)},${f(z + (j ? -1 : 1) * (h2 - .014))})`, B));
        return;
      }
      K.add(id, bubutY([[R * .72, 0], [R, 0], [R, -L * .25], [(R + R2) / 2 * 1.03, -L * .65], [R2, -L], [R2 - .025, -L], [R2 * .92, -L * .55], [R * .72, -.05]], x, s, z, 26), B);
      K.add(id + '_dalam', silinder(R * .75, .03, x, s + .04, z, 'y', 20), HITAM);
      if (q.inti !== 0) K.add(id + '_inti', bubutY([[0, -.05], [R * .32, -.05], [R * .26, -L * .3], [0, -L * .55]], x, s, z, 14), CAT('#5d534b', .5, .4));
      const nk = q.kelopak ?? 14; if (!nk) return;
      const mir = -Math.atan2(R - R2, L * .75) * 57.3;
      const sdt = Array.from({ length: nk }, (_, i) => (i * 360) / nk);
      K.add(id + '_celah', keliling(kotak(.016, L * .72, .02, 0, L * .62, (R * .93 + R2) / 2 + .004, 0, [mir, 0, 0]), sdt) + letak(x, s, z), HITAM);
      if (q.gerigi) K.add(id + '_gigi', keliling(`extrude2d(${pts2([[-R2 * Math.sin(Math.PI / nk) * .97, 0], [R2 * Math.sin(Math.PI / nk) * .97, 0], [0, q.gerigi]])}, z0=-.011, z1=.011) | move(0,${f(L - .015)},${f(R2 * Math.cos(Math.PI / nk) - .008)})`, sdt.map(a => a + 180 / nk)) + letak(x, s, z), B);
    });
  }
  /* --- bidang datar: sayap, ekor, kanard --- */
  bidang(id, q) {
    const { K } = this, st = q.st, xa = st[0][0], xb = st.at(-1)[0], dua = this.S.cat.bawah && !q.satu;
    DUA.forEach(([sd, n]) => {
      const aw = q.utuh ? `r_${q.part}${n}_` : q.ayun ? `r_${id}${n}_` : '';
      const pasang = (nm, x0, x1, fa, fb, bahan, awalan = aw) => {
        const contoh = []; deret(x0, x1, 9).forEach(x => { const r = diSayap(st, x); deret(fa(r), fb(r), 6).forEach(u => contoh.push([sd * x, r[1] + r[2] * u, r[3]])); });
        if (dua && bahan !== 'tepi') { this.kulit(`${awalan}${nm}${n}_a`, lempeng(sd, st, x0, x1, fa, fb, 'atas'), bahan, contoh); K.add(`${awalan}${nm}${n}_b`, lempeng(sd, st, x0, x1, fa, fb, 'bawah'), this.B.bawah); }
        else this.kulit(`${awalan}${nm}${n}`, lempeng(sd, st, x0, x1, fa, fb, 'semua'), bahan, contoh);
      };
      const nol = () => 0, satu = () => 1, w = q.warna || 'atas';
      const d0 = q.tepi ? r => Math.min(.3, q.tepi / r[2]) : nol;
      if (q.tepi) pasang(id + '_tepi', q.tepiDari ?? xa, xb, nol, d0, 'tepi');
      const e = q.gerakan;   // bagian belakang yang bergerak: [x0, x1, panjang, idPart]
      if (e) {
        const [x0, x1, c, idp] = e, fe = r => 1 - Math.min(.6, c / r[2]);
        if (x0 > xa + .02) pasang(id + '_dalam', xa, x0, q.tepiDari > xa ? nol : d0, satu, w);
        pasang(id, Math.max(x0, xa), x1, d0, fe, w); pasang(idp, Math.max(x0, xa), x1, fe, satu, q.warnaGerak || w, `r_${idp}${n}_`);
        if (x1 < xb - .02) pasang(id + '_ujung', x1, xb, d0, satu, w);
        const m = diSayap(st, (Math.max(x0, xa) + x1) / 2); this.poros[idp + n] = [sd * m[0], m[1] + m[2] * fe(m), m[3]]; this.gerak[idp + n] = ['x', -.35, .35];
      } else pasang(id, xa, xb, d0, satu, w);
      if (q.utuh) { const m = diSayap(st, xa + (xb - xa) * .25); this.poros[q.part + n] = [sd * xa, q.sPoros ?? m[1] + m[2] * .45, m[3]]; this.gerak[q.part + n] = ['x', -(q.maks || .3), q.maks || .3]; }
      if (q.ayun) { const [x, s, sudut] = q.ayun; this.poros[id + n] = [sd * x, s, diSayap(st, x)[3]]; this.gerak[id + n] = ['y', 0, sd * -sudut]; }
      const sp = xb - xa, x = u => xa + sp * u, G = q.garis ?? (id === 'sayap' ? [[x(.18), .77, x(.6), .77], [x(.62), .77, x(.93), .77], [x(.22), .1, x(.95), .1]] : []);
      G.forEach(([a, b, c, d], i) => K.add(`${aw}${id}_garis${n}${i}`, garisSayap(sd, st, a, b, c, d), this.B.garis));
      if (id === 'sayap' && q.rusuk !== 0) (q.rusuk || [x(.61)]).forEach((a, i) => { const r = diSayap(st, a); K.add(`${aw}rusuk${n}${i}`, loftX([[sd * a - .01, prof([r[0], r[1], r[2], r[3], r[4] + .012], .12, .98, 'semua')], [sd * a + .01, prof([r[0], r[1], r[2], r[3], r[4] + .012], .12, .98, 'semua')]]), this.B.garis); });
      (q.pagar || []).forEach(([a, f0, f1, h], i) => { const r = diSayap(st, a), s0 = r[1] + r[2] * f0, s1 = r[1] + r[2] * f1; K.add(`${aw}pagar${n}${i}`, `extrude2d(${pts2([[s0, r[3] - .02], [s1, r[3] - .02], [s1, r[3] + h * .7], [s0 + .1, r[3] + h + r[4] / 2], [s0 - .06, r[3] + h * .5]])}, z0=-.012, z1=.012) | rot(90,0,90) | move(${f(sd * a)},0,0)`, this.warna(w)); });
      if (id === 'sayap' && q.lampu !== 0) { const r = diSayap(st, xb - .04); K.add(`${aw}lampu${n}`, bola(.035, .09, .03, sd * (xb - .02), r[1] + r[2] * .25, r[3], 6), n === 'l' ? LAMPU_MERAH : M('skyglass', hex('#2c9a57'), .3)); }
    });
  }
  /* --- sirip tegak + daun kemudi --- */
  sirip(q, no) {
    const { K } = this, st = q.st.map(r => [r[0], r[1], r[2], r[3] || 0, r[4] ?? r[2] * .055]), za = st[0][0], zb = st.at(-1)[0], id = q.id || 'sirip' + (no || '');
    (q.x || q.cermin ? DUA : [[1, '']]).forEach(([sd, n]) => {
      const lp = (z0, z1, fa, fb) => {
        const Z = [z0, ...st.map(r => r[0]).filter(z => z > z0 + .01 && z < z1 - .01), z1];
        return `loft([${Z.map(z => { const r = diSayap(st, z); return `(${f(z)},${pts2(prof([0, r[1], r[2], 0, r[4]], fa(r), fb(r)).map(([y, h]) => [sd * ((q.x || 0) + r[3]) - h, y]))})`; }).join(',')}])`;
      };
      const pasang = (nm, z0, z1, fa, fb, bahan) => { const c = []; deret(z0, z1, 7).forEach(z => { const r = diSayap(st, z); deret(fa(r), fb(r), 6).forEach(u => c.push([0, r[1] + r[2] * u, z])); }); this.kulit(nm, lp(z0, z1, fa, fb), bahan, c, 'X'); };
      const nol = () => 0, satu = () => 1, w = q.warna || 'sirip', atas = q.tudung || zb;
      if (q.tudung) pasang(id + '_tudung' + n, q.tudung, zb, nol, satu, q.warnaTudung || 'radom');
      const idp = q.part || 'kemudi';
      if (q.kemudi) {
        const [z1, z2, c] = q.kemudi, fe = r => 1 - Math.min(.7, c / r[2]);
        if (z1 > za + .02) pasang(id + '_bawah' + n, za, z1, nol, satu, w);
        pasang(id + n, z1, z2, nol, fe, w); pasang(`r_${idp}${n}_daun`, z1, z2, fe, satu, q.warnaKemudi || w);
        if (z2 < atas - .02) pasang(id + '_atas' + n, z2, atas, nol, satu, w);
        const m = diSayap(st, (z1 + z2) / 2); this.poros[idp + n] = [sd * ((q.x || 0) + m[3]), m[1] + m[2] * fe(m), m[0]]; this.gerak[idp + n] = ['y', -.35, .35];
      } else if (q.utuh) {
        pasang(`r_${idp}${n}_daun`, za, atas, nol, satu, w); const m = diSayap(st, za); this.poros[idp + n] = [sd * ((q.x || 0) + m[3]), m[1] + m[2] * .5, za]; this.gerak[idp + n] = ['y', -.25, .25];
      } else pasang(id + n, za, atas, nol, satu, w);
    });
  }
  /* --- kanopi: kaca depan tetap + tutup bergerak, bingkai ikut lekuk; bibirnya menempel persis di kulit badan --- */
  kanopi(q, no) {
    const { K, bd } = this, e = q.e || 2.15, id = no ? 'kanopi' + 'bcd'[no - 1] : 'kanopi';
    const bibir = (s, a) => { if (bd.poli) { const p = bd.titik(bd.baris(s)); let z = bd.puncak(s); for (let i = 0; i < bd.kiri / 2; i++) if (p[i][0] >= a && p[i + 1][0] <= a) z = p[i][1] + ((p[i + 1][1] - p[i][1]) * (p[i][0] - a)) / (p[i][0] - p[i + 1][0] || 1); return z; } const r = bd.baris(s), k = Math.min(.96, a / r[1]); return r[4] + r[2] * (1 - k ** r[5]) ** (1 / r[5]); };
    const R = padat(q.st, 3).map(([s, a, zt, dz = 0]) => { const zb = Math.min(bibir(s, a) - .015 + dz, zt - .012); return [s, Math.max(a, .02), zt - zb, zb]; });
    const di = s => sela(R, s), ruas = (a, b) => [di(a), ...R.filter(r => r[0] > a + .01 && r[0] < b - .01), di(b)];
    const lengk = (r, g, t0, t1, n) => deret(t0, t1, n).map(t => { const a = Math.max(r[1] + g, .006), h = Math.max(r[2] + g, .006); return [a * Math.sign(Math.cos(t)) * Math.abs(Math.cos(t)) ** (2 / e), r[3] + h * Math.abs(Math.sin(t)) ** (2 / e)]; });
    const busur = (r, lr, dl) => { const o = lengk(r, lr, 0, Math.PI, 13), d = Math.min(dl, r[1] * .45, r[2] * .45), i = lengk(r, -d, 0, Math.PI, 13).reverse(); const b = r[3] - .05; return [[o[0][0], b], ...o, [o.at(-1)[0], b], [i[0][0], b], ...i, [i.at(-1)[0], b]]; };
    const kaca = (a, b) => loftY(ruas(a, b).map(r => [r[0], busur(r, 0, .012)])), gelang = (a, b, g = .012, d = .035) => loftY(ruas(a, b).map(r => [r[0], busur(r, g, d)]));
    const bibirnya = (a, b, sd) => loftY(ruas(a, b).map(r => { const w = Math.min(.03, r[1] * .4), h = Math.min(.05, r[2] * .5); return [r[0], [[r[1] - w, r[3] - .06], [r[1] + .014, r[3] - .06], [r[1] + .012, r[3] + h], [r[1] - w - .004, r[3] + h]].map(([x, z]) => [sd * x, z])]; }).map(([y, p]) => [y, sd < 0 ? p.reverse() : p]));
    const s0 = R[0][0], s1 = R.at(-1)[0], sp = q.depan ?? s0, B = this.warna(q.warna || 'bingkai'), KC = q.kaca ? M('clearglass', hex(q.kaca), .08) : BENING, w = q.lebar || .045;
    if (sp > s0 + .05) {
      K.add('kacadepan' + (no || ''), kaca(s0, sp), KC);
      DUA.forEach(([sd, n]) => K.add(`kacadepan_bibir${n}${no || ''}`, bibirnya(s0, sp, sd), B));
      K.add('kacadepan_busur' + (no || ''), gelang(sp - w, sp), B);
      (q.jeruji || []).forEach(t => [t, Math.PI - t].forEach((u, i) => K.add('jeruji' + i, loftY(ruas(s0 + .04, sp).map(r => { const g = lengk(r, .012, u - .035 / Math.max(r[1], .08), u + .035 / Math.max(r[1], .08), 2), d = lengk(r, -Math.min(.02, r[2] * .4), u - .035 / Math.max(r[1], .08), u + .035 / Math.max(r[1], .08), 2); return [r[0], [g[0], g[1], d[1], d[0]]]; })), B)));
    }
    const P = `r_${id}_`;
    K.add(P + 'kaca', kaca(sp + .004, s1), KC);
    DUA.forEach(([sd, n]) => K.add(`${P}bibir${n}`, bibirnya(sp + .004, s1, sd), B));
    K.add(P + 'muka', gelang(sp + .004, sp + .004 + w), B);
    K.add(P + 'buntut', gelang(s1 - w * 1.3, s1), B);
    (q.bingkai || []).forEach((s, i) => K.add(P + 'busur' + i, gelang(s - w / 2, s + w / 2), B));
    const rb = R.at(-1), rd = di(sp), am = Math.max(...R.map(r => r[1]));
    const [pr, gr] = { belakang: [[0, s1, rb[3]], ['x', 0, -(q.maks || .65)]], depan: [[0, sp, rd[3]], ['x', 0, q.maks || .6]], samping: [[am, (sp + s1) / 2, di((sp + s1) / 2)[3]], ['z', 0, -1.1]], geser: [[0, (sp + s1) / 2, rd[3]], ['pz', 0, -(q.maks || .8)]] }[q.buka || 'belakang'];
    this.poros[id] = pr; this.gerak[id] = gr;
    // lubang kokpit mengikuti denah kanopi
    const kr = q.kursi, a0 = Math.max(s0 + (sp > s0 ? .22 : .5), kr[0][0] - 1.35), a1 = Math.min(s1 - .06, kr.at(-1)[0] + .52);
    const jok = kr.map(([s, naik = 0]) => { const p = di(s); return Math.min(p[3] - .12, p[3] + p[2] - 1.09) + naik; });
    const dasar = Math.max(...deret(a0, a1, 6).map(s => bd.perut(s))) + .07, lantai = Math.max(Math.min(...jok) - .32, dasar);
    const T = [...ruas(a0, a1)].map(r => [Math.min(r[1] - .035, bd.lebar(r[0]) - .05), r[0]]).filter(p => p[0] > .06);
    const denah = [...T.map(([x, s]) => [x, s]), ...T.map(([x, s]) => [-x, s]).reverse()];
    K.temp('bak' + (no || ''), prismaZ(denah, lantai, Math.max(...R.map(r => r[2] + r[3])) + .5));
    (this.lubang ||= []).push({ n: '_bak' + (no || ''), s0: T[0][1], s1: T.at(-1)[1], z0: lantai });
    this.isiKokpit(kr.map(([s], i) => ({ s, z: Math.max(jok[i], lantai + .16), lb: di(s)[1], pan: di(Math.max(s - .8, a0 + .1)), bbr: di(s)[3], muka: Math.max(s - .8, a0 + .14) })), lantai, denah, q, no || 0);
  }
  /* --- isi kokpit: kursi lontar, panel, tameng silau, tongkat, tuas gas, konsol, teropong bidik --- */
  isiKokpit(D, lantai, denah, q, no) {
    const { K } = this, S = this.S, era = q.era || S.era || 'jarum', nn = no || '';
    K.add('kokpit_lantai' + nn, prismaZ(denah.map(([x, s]) => [x * .985, s]), lantai - .004, lantai + .025), HITAM);
    const T = D.map(d => [0, d.s, d.z]), kc = Math.min(1, (D[0].lb - .05) / .3);
    const lk = .42 * kc;
    K.ulang('kursi_rangka' + nn, `${kotak(lk + .05, .1, .92, 0, .25, .3, 0, [-15, 0, 0])}`, T, CAT('#33363a', .6));
    K.ulang('kursi_bak' + nn, kotak(lk + .04, .46, .16, 0, .0, -.14, .03), T, CAT('#3d4145', .6));
    K.ulang('kursi_jok' + nn, kotak(lk - .04, .4, .07, 0, -.01, -.035, .025), T, KANVAS_K);
    K.ulang('kursi_punggung' + nn, kotak(lk - .06, .07, .6, 0, .185, .3, .025, [-15, 0, 0]), T, KANVAS_K);
    K.ulang('kursi_kepala' + nn, kotak(.24 * kc, .11, .19, 0, .33, .73, .03, [-15, 0, 0]), T, era === 'layar' ? CAT('#4d5237') : CAT('#6d3b2c'));
    K.ulang('kursi_tuas' + nn, pipa([[-.07, -.21, -.03], [-.05, -.24, .06], [.05, -.24, .06], [.07, -.21, -.03]], .012), T, CAT('#d8b12f'));
    if (era !== 'polos') K.ulang('kursi_tarik' + nn, pipa([[-.08, .3, .82], [-.05, .24, .87], [.05, .24, .87], [.08, .3, .82]], .011), T, CAT('#d8b12f'));
    // tongkat kemudi, tuas gas, pedal, konsol
    const kanan = S.tongkat === 'kanan';
    K.ulang('tongkat' + nn, `${pipa(kanan ? [[.2, -.2, -.02], [.2, -.22, .1]] : [[0, -.36, lantai - D[0].z], [0, -.34, -.02], [0, -.3, .13]], .014)}`, T, HITAM);
    K.ulang('tongkat_genggam' + nn, kotak(.036, .04, .11, kanan ? .2 : 0, kanan ? -.22 : -.3, .16, .01, [12, 0, 0]), T, HITAM);
    D.forEach((d, i) => {
      const xi = Math.min(d.lb - .1, .44), tz = d.bbr - .06 - lantai, no2 = nn + (i ? 'b' : '');
      if (tz > .15) DUA.forEach(([sd, n]) => K.add(`konsol${n}${no2}`, kotak(.13, .8, Math.min(tz, .4), sd * xi, d.s - .22, d.bbr - .06 - Math.min(tz, .4) / 2), CAT('#4b5054')));
      K.add('tuasgas' + no2, kotak(.05, .07, .09, -(xi - .03), d.s - .3, d.bbr + .0, .01, [-15, 0, 0]), HITAM);
      // panel + tameng silau
      const lp = Math.min(d.pan[1] * 1.55, .78), zp = d.pan[3] - .02, tg = Math.min(.36, zp + .1 - lantai);
      K.add('panel_alat' + no2, kotak(lp, .06, tg, 0, d.muka, zp + .08 - tg / 2, .015), CAT('#2c2f32'));
      K.add('tameng' + no2, kotak(lp * .96, .26, .05, 0, d.muka - .06, zp + .1, .02, [8, 0, 0]), HITAM);
      if (era === 'layar') K.ulang('layar' + no2, kotak(.145, .012, .145), (lp > .5 ? [[-.19, -.06], [0, -.12], [.19, -.06]] : [[-.1, -.07], [.1, -.07]]).map(([x, z]) => [x, d.muka + .034, zp + z]), KACA_L);
      else if (era === 'lebar') K.add('layar' + no2, kotak(lp * .86, .012, .2, 0, d.muka + .034, zp - .05), KACA_L);
      else {
        const tt = [[-.18, .0], [-.06, .0], [.06, .0], [.18, .0], [-.12, -.12], [0, -.12], [.12, -.12]].filter(([x]) => Math.abs(x) < lp / 2 - .04).map(([x, z]) => [x, d.muka + .036, zp + z]);
        K.ulang('jarum' + no2, silinder(.044, .014, 0, 0, 0, 'y', 12), tt, CAT('#c9cbc2'));
        K.ulang('jarum_muka' + no2, silinder(.036, .02, 0, 0, 0, 'y', 12), tt, HITAM);
      }
      if (i === 0 && q.hud !== 0) { K.add('bidik' + no2, kotak(.1, .12, .06, 0, d.muka - .05, zp + .15, .01), HITAM); K.add('hud' + no2, kotak(era === 'jarum' ? .09 : .17, .01, .14, 0, d.muka - .06, zp + .25, 0, [-28, 0, 0]), BENING); }
      this.titik.duduk.push([0, d.z, d.s, 0, 'pilot', { lantai: +(d.z - lantai).toFixed(2), maju: .45 }]);
    });
  }
  /* --- kaki roda; semua ikut part kakid/kakil/kakir supaya bisa disembunyikan saat terbang --- */
  roda() {
    const { K, S } = this, r = S.roda; if (!r) return;
    const zA = (x, s) => { const st = S.sayap?.st; if (st && x >= st[0][0]) { const q = diSayap(st, x); if (s > q[1] && s < q[1] + q[2]) return q[3]; } return this.bd.perut(s) + .2; };
    const [sd, R, W, n = 1, z] = r.depan, zd = z ?? this.bd.perut(sd) + .18;
    const pintu = (nm, x, s, p, za, t, mir) => K.add(nm, kotak(.025, p, t, x, s, za - t / 2 + .03, .01, [0, mir, 0]), this.B.bawah);   // sisi atasnya masuk ke badan
    if (sd !== null) {
      kakiRoda(K, 'depan', r.xd || 0, sd, zd, R, W, { roda: n, sisi: 1, part: 'kakid', bahan: this.B.kaki });
      K.add('r_kakid_topang', pipa([[r.xd || 0, sd + (r.topang || -1) * -Math.min(.7, zd * .6), zd - .02], [r.xd || 0, sd, R * 2.3]], Math.max(.025, R * .1)), this.B.kaki);
      if (r.pintud !== 0) DUA.forEach(([a, nn]) => pintu('r_kakid_pintu' + nn, (r.xd || 0) + a * (R * .3 + .14 + (n > 1 ? W : 0)), sd, r.pintud || R * 3.2, zd + .04, Math.min(.56, zd * .5), a * 8));
      this.gerak.kakid = ['lepas'];
    }
    if (r.lampu !== 0 && sd !== null) K.add('r_kakid_lampu', silinder(.055, .04, r.xd || 0, sd - R * .35 - .03, R * 2.75, 'y', 12), LAMPU);
    const [x, s, RU, WU, nU = 1, zU, tandem] = r.utama;
    DUA.forEach(([a, nn]) => {
      const zu = zU ?? zA(x, s), part = 'kaki' + nn, m = r.miring || 0;   // m = pangkal kaki lebih ke dalam (meter)
      kakiRoda(K, 'utama', a * x, s, m ? RU * 2.9 : zu, RU, WU, { roda: nU, sisi: a * (r.sisi || 1), tandem: tandem || 0, part, bahan: this.B.kaki });
      if (m) K.add(`r_${part}_lengan`, pipa([[a * (x - m), s, zu], [a * x, s, RU * 1.7]], RU * .17), this.B.kaki);
      K.add(`r_${part}_topang`, pipa([[a * (x - Math.max(.35, m + .1)), s - .1, zu], [a * x, s, RU * 2.1]], RU * .09), this.B.kaki);
      if (r.pintu !== 0) pintu(`r_${part}_pintu`, a * (x + (r.sisi || 1) * (RU * .16 + WU * (nU > 1 ? 1.6 : 1) + .07)), s, r.pintu || RU * 2.2, zu - .1, Math.min(.55, Math.max(.2, (zu - RU) * .55)), a * -6);
      this.gerak[part] = ['lepas'];
    });
  }
  /* --- muatan gantung: [jenis, x, { s: hidung, z, ujung, n (susun), ts: tinggi tiang, … }] --- */
  muatan() {
    const { S } = this;
    (S.muatan || []).forEach(([jenis, x, o = {}]) => {
      const q = { ...SENJATA[jenis], ...o }, kel = jenis === 'tangki' ? 'tangki' : ['litening', 'khibiny', 'ecm', 'alq99', 'meriam', 'mk4'].includes(jenis) ? 'pod' : q.sarang || jenis === 'hvar' || jenis === 'r4m' || jenis === 's24' ? 'roket' : q.bom || ['napalm', 'klaster', 'kab500', 'nuklir'].includes(jenis) ? 'bom' : 'rudal';
      this.no[kel] = (this.no[kel] || 0) + 1;
      const st = o.st || S.sayap.st, ada = x >= st[0][0] && x <= st.at(-1)[0] + .4 && !o.badan, w = ada ? diSayap(st, Math.min(x, st.at(-1)[0])) : null;
      const bw = o.z !== undefined ? null : ada ? w[3] - w[4] * .42 : this.bd.perut(o.s + q.L / 2);
      const ht = o.ts ?? (o.ujung ? 0 : ada ? .26 : .1), z = o.z ?? (o.ujung ? w[3] : bw - ht - q.R), s = o.s ?? w[1] + w[2] * (o.u ?? .42) - q.L * .5;
      (x && o.sisi === undefined ? DUA : [[o.sisi || 1, x ? (o.sisi < 0 ? 'l' : 'r') : '']]).forEach(([sd, n]) => {
        const id = `r_${kel}${this.no[kel]}${n}`, X = sd * x;
        if (o.ujung) this.K.add(`rel${kel}${this.no[kel]}${n}`, kotak(.07, Math.min(q.L * .75, 2.2), .07, X, s + q.L * .52, z, .02), this.B.bawah), senjata(this.K, id, jenis, X + sd * (q.R + .05), s, z, o);
        else {
          const pt = Math.min(q.L * .55, ada ? w[2] * .7 : 2), t0 = s + q.L * .5 - pt / 2, zb = z + q.R - .03, za = zb + ht + .07;
          if (o.tiang !== 0 && ht > .02) this.K.add(`tiang${kel}${this.no[kel]}${n}`, `extrude2d(${pts2([[t0 + pt * .06, zb], [t0 + pt * .94, zb], [t0 + pt, za], [t0 - pt * .1, za]])}, z0=${o.tb ? f(-o.tb) : '-.045'}, z1=${o.tb ? f(o.tb) : '.045'}) | rot(90,0,90) | move(${f(X)},0,0)`, this.warna(o.wt || 'bawah'));
          const jj = o.n === 2 ? [[-q.R * 1.15, -q.R * .3], [q.R * 1.15, -q.R * .3]] : o.n === 3 ? [[0, -q.R * .95], [-q.R * 1.7, q.R * .5], [q.R * 1.7, q.R * .5]] : [[0, 0]];
          if (o.n) this.K.add(`rak${kel}${this.no[kel]}${n}`, kotak(o.n === 3 ? q.R * 1.5 : q.R * 2.2, q.L * .6, o.n === 3 ? q.R * 1.2 : .08, X, s + q.L * .5, z + q.R * (o.n === 3 ? .75 : .95), .02), this.B.bawah);
          const baris = o.baris || 1;   // dua butir berderet depan-belakang
          let c = 0;
          for (let b = 0; b < baris; b++) jj.forEach(([dx, dz]) => { const idn = jj.length * baris > 1 ? id.replace(/^(r_[a-z]+\d+)/, `$1${'abcdef'[c++]}`) : id; senjata(this.K, idn, jenis, X + dx, s + b * (q.L + .12), z + dz, o); });
        }
      });
    });
  }
  pelengkap() {
    const { K, S, bd } = this;
    const bilah = (s, z, h, arah) => `extrude2d(${pts2([[s, z - arah * .06], [s + h * 1.1, z - arah * .06], [s + h * 1.15, z + arah * h], [s + h * .55, z + arah * h]])}, z0=-.012, z1=.012) | rot(90,0,90)`;
    (S.antena || []).forEach(([s, h], i) => K.add('antena' + i, bilah(s, bd.puncak(s + h * .5), h, 1), this.B.garis));
    (S.antenab || []).forEach(([s, h], i) => K.add('antenab' + i, bilah(s, bd.perut(s + h * .5), h, -1), this.B.garis));
    (S.pitot ? [].concat(S.pitot[0]?.length ? S.pitot : [S.pitot]) : []).forEach(([x, z, s, p], i) => { K.add('pitot' + i, silinder(.02, p * .45, x, s - p * .225, z, 'y', 8), this.B.garis); K.add('pitot_ujung' + i, silinder(.01, p * .6, x, s - p * .7, z, 'y', 6), KROM); });
    (S.meriam || []).forEach(([x, z, s, p, R = .022], i) => DUA.filter(([a]) => x || a > 0).forEach(([a, n]) => { K.add(`meriam${i}${n}`, `${silinder(R, p, a * x, s + p / 2, z, 'y', 10)}`, HITAM); if (S.selongsong !== 0) K.add(`selongsong${i}${n}`, new Kulit([[s + p * .35, R * 1.2, R * 1.2, R * 1.2, z], [s + p, R * 2.4, R * 2.2, R * 2.2, z], [s + p * 2.2, .01, .01, .01, z]], { seg: 10, n: 2, xc: a * x }).loft(), this.B.atas); }));
    (S.lubang_meriam || []).forEach(([x, z, s, p, h = .08, sisi], i) => DUA.filter(([a]) => !sisi || a === sisi).forEach(([a, n]) => K.add(`bekas${i}${n}`, bola(.03, p / 2, h / 2, a * x, s + p / 2, z), HITAM)));
    K.add('lampu_ekor', bola(.03, .05, .03, 0, (S.lampuekor || [this.L * .985, 0])[0], S.lampuekor ? S.lampuekor[1] : bd.puncak(bd.a1) - .02, 6), LAMPU);
  }
  bangun(ciri) {
    const { S, K } = this;
    [].concat(S.kanopi || []).forEach((q, i) => this.kanopi(q, i));
    if (S.hidung) {   // mulut udara di ujung hidung: badan berongga
      const t = S.hidung.tebal || .05, d = S.hidung.dalam || .8, bd = this.bd, r0 = bd.baris(bd.a0);
      K.temp('rongga', loftY([[bd.a0 - .4, bd.titik(r0, -t)], ...bd.potong(bd.a0 + .02, bd.a0 + d).map(r => [r[0], bd.titik(r, -t - (r[0] - bd.a0) * (S.hidung.susut || .05))])]));
      (this.lubang ||= []).push({ n: '_rongga', s0: bd.a0 - .4, s1: bd.a0 + d, z0: -9 });
      K.add('mulut_dalam', loftY([[bd.a0 + d - .04, bd.titik(bd.baris(bd.a0 + d), -t - d * (S.hidung.susut || .05) + .004)], [bd.a0 + d + .02, bd.titik(bd.baris(bd.a0 + d), -t - d * (S.hidung.susut || .05) + .004)]]), HITAM);
      if (S.hidung.sekat) { const r = bd.baris(bd.a0 + .15); K.add('mulut_sekat', kotak(S.hidung.sekat, d - .2, r[2] + r[3] - t, 0, bd.a0 + d / 2 + .1, r[4] + (r[2] - r[3]) / 2), this.B.atas); }
      if (S.hidung.kerucut) { const [s, R, p, w] = S.hidung.kerucut, z = r0[4]; K.add('kerucut', bubutY([[0, 0], [R * .3, -p * .26], [R * .62, -p * .52], [R, -p], [R, -(bd.a0 + d - s)], [0, -(bd.a0 + d - s)]], 0, s, z, 24), CAT(w || '#4a4f53', .5)); }
    }
    this.badanUtama();
    (S.lain || []).forEach(q => this.gelondong(q));
    (S.mulut || []).forEach(q => this.mulut(q));
    [].concat(S.nosel || []).forEach((q, i) => this.nosel({ id: i || '', ...q }));
    if (S.sayap) this.bidang('sayap', S.sayap);
    if (S.sayap2) this.bidang('sayap2', S.sayap2);
    if (S.ekor) this.bidang('ekor', { satu: 0, ...(S.ekor.gerakan ? {} : { utuh: 1, part: 'elev' }), ...S.ekor });
    if (S.kanard) this.bidang('kanard', { ...(S.kanard.gerakan || S.kanard.mati ? {} : { utuh: 1, part: 'kanard' }), ...S.kanard });
    (S.sirip || []).forEach((q, i) => this.sirip(q, i));
    this.roda(); this.muatan(); this.pelengkap();
    ciri?.(K, this);
    const g = -this.L / 2 + (S.geser || 0); K.geser(0, g, 0);
    this.poros = Object.fromEntries(Object.entries(this.poros).map(([k, [x, s, z]]) => [k, [x, z, -(s + g)].map(v => +v.toFixed(3))]));
    this.titik.duduk = this.titik.duduk.map(([x, z, s, ...r]) => [x, +z.toFixed(2), +(-(s + g)).toFixed(2), ...r]);
    return this;
  }
}
/** daftar satu jet: info = [nama, kelompok, acuan, tahun, [lebar, panjang, tinggi]] */
export const jet = (kunci, [nama, kelompok, acuan, tahun, ukuran], S, ciri, D = DATA, A = ASET) => {
  const J = new Jet(kunci, { tinggi: ukuran[2], ...S }).bangun(ciri);
  D[kunci] = { nama, kelompok, acuan, tahun, ukuran, halus: S.halus || 30, kotor: 0, poros: J.poros, gerak: J.gerak, titik: J.titik, anak: J.anak };
  A[kunci] = () => J.K.baris;
};

/* ============================================================ 5. GENERASI 1–2 ============================================================ */
export const G1 = 'Jet perintis 1942–1955', G2 = 'Jet supersonik 1955–1965';
const PERAK = { atas: '#aeb3b6', kilap: [.42, .5], garis: '#73797d' };

/* Ciri: mulut udara di ujung hidung bersekat tegak, sayap tersapu 35° berpagar dua, ekor datar di tengah sirip tinggi, kanopi gelembung digeser. P 10,1 × L 10,1 × T 3,7 */
jet('jet-hidung-bolong-49', ['Jet tempur hidung bolong 1949', G1, 'MiG-15bis', 1949, [10.08, 10.1, 3.7]], {
  cat: { ...PERAK, bawah: null }, panjang: 10.1,
  badan: [[0, .37, .4, .4, 1.55], [.35, .47, .5, .5, 1.56], [1.2, .6, .62, .62, 1.58], [2.6, .7, .72, .7, 1.6], [4.6, .73, .74, .73, 1.6], [6.4, .68, .7, .66, 1.62], [8.2, .55, .57, .52, 1.68], [9.6, .4, .41, .38, 1.76]],
  hidung: { tebal: .035, sekat: .1 }, panel: [.32, 1.3, 5.2, 6.1, 7.6, 8.9],
  kanopi: { st: [[1.75, .06, 2.26], [2.1, .27, 2.55], [2.6, .33, 2.72], [3.2, .33, 2.72], [3.9, .25, 2.54], [4.5, .1, 2.37]], depan: 2.35, buka: 'geser', kursi: [[3.0]], bingkai: [3.6] },
  sayap: { st: [[.55, 2.75, 2.75, 1.5, .27], [5.04, 6.1, 1.55, 1.36, .15]], pagar: [[2.05, .05, 1, .12], [3.45, .05, 1, .11]] },
  sirip: [{ st: [[2.1, 6.0, 3.3, 0, .26], [2.95, 7.75, 1.95, 0, .18], [3.7, 9.0, 1.05, 0, .1]], kemudi: [2.98, 3.6, .42] }],
  ekor: { st: [[.05, 8.2, 1.45, 2.95, .13], [1.98, 9.5, .7, 2.95, .06]], gerakan: [.12, 1.9, .34, 'elev'] },
  nosel: { s: 9.55, z: 1.765, R: .395, L: .28, R2: .36, kelopak: 0, warna: 'logam' },
  roda: { depan: [1.15, .24, .15, 1, 1.15], utama: [1.9, 4.35, .33, .17], sisi: -1 },
  muatan: [['tangki', 2.75, { R: .24, L: 2.7, w: '#aeb3b6', ts: .1 }]],
  meriam: [[.3, 1.03, 1.0, 1.0, .024]], antena: [[5.0, .3]],
});

/* Ciri: hidung bolong berkerucut runcing, sayap segitiga kecil, badan pipa dengan punuk punggung tebal, sirip lebar, pipa pitot panjang di atas hidung. P 15,76 (dengan pitot) × L 7,15 × T 4,13 */
jet('jet-segitiga-59', ['Jet segitiga hidung kerucut', G2, 'MiG-21bis', 1972, [7.15, 15.76, 4.13]], {
  cat: { atas: '#8b979b', bawah: '#a9b8bf', sirip: '#8b979b', radom: '#3f6b57' }, panjang: 12.6, geser: 1,
  badan: [[0, .44, .44, .44, 1.62], [.5, .5, .5, .5, 1.62], [1.6, .57, .58, .58, 1.62], [3.2, .62, .64, .63, 1.63], [6, .64, .66, .64, 1.64], [9, .6, .62, .6, 1.65], [11, .53, .54, .52, 1.67], [12.1, .47, .47, .47, 1.68]],
  hidung: { dalam: 1, tebal: .025, kerucut: [-.62, .29, 1.05, '#3f6b57'] }, panel: [.45, 1.7, 5.9, 7.4, 9, 10.9],
  lain: [{ id: 'punuk', st: [[4.55, .27, .42, .3, 2.0, 2.2], [5.2, .27, .46, .3, 2.0, 2.2], [7.5, .25, .44, .3, 1.98, 2.2], [9.6, .17, .3, .3, 1.98], [11.2, .05, .16, .2, 1.98]] }],
  kanopi: { st: [[2.3, .05, 2.3], [2.65, .25, 2.5], [3.2, .33, 2.66], [3.8, .33, 2.66], [4.6, .27, 2.46]], depan: 2.95, buka: 'samping', kursi: [[3.7]], jeruji: [1.05] },
  sayap: { st: [[.55, 5.05, 5.1, 1.6, .24], [3.575, 9.55, .62, 1.54, .04]], gerakan: [2.1, 3.3, .38, 'aileron'], garis: [[.75, .82, 2.05, .74]], pagar: [[3.05, .15, .55, .09]] },
  sirip: [{ st: [[2.15, 8.0, 4.1, 0, .22], [2.6, 9.2, 3.05, 0, .17], [4.13, 11.45, 1.4, 0, .07]], kemudi: [2.45, 3.85, .55], tudung: 3.95, warnaTudung: '#3f6b57' }, { id: 'perut', st: [[.72, 9.9, 1.3, 0, .05], [1.2, 9.2, 2.3, 0, .06]] }],
  ekor: { st: [[.5, 11.0, 1.55, 1.68, .1], [1.87, 12.85, .62, 1.68, .04]], sPoros: 12.1 },
  nosel: { s: 12.05, z: 1.68, R: .465, L: .3, R2: .43 },
  roda: { depan: [2.35, .25, .11, 1, 1.15], utama: [1.38, 6.9, .4, .2], sisi: -1 },
  pitot: [.1, 2.06, .4, 2.9],
  muatan: [['r3', 2.0, { ts: .2 }], ['ub32', 2.75, { ts: .16 }], ['tangki', 0, { R: .3, L: 4.2, s: 5.2, ts: .12, sirip: 2 }]],
  antena: [[6.4, .22]], antenab: [[4.2, .18]],
}, (K, J) => { K.add('pipa_meriam', silinder(.03, .7, 0, 5.4, .97, 'y', 8), HITAM); });

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-jet.mjs', ASET);
