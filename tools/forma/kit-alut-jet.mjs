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
export { kakiRoda, DUA, CAT, HITAM, BENING, KROM, LAMPU, LAMPU_MERAH, M, hex, kotak, silinder, pipa, bola, bubutY, loftX, loftY, prismaZ, penampang, tulis, f, pts2, deret };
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
  /** separuh lebar kulit pada ketinggian z (0 kalau di luar badan) */
  separuh(s, z) { const p = this.titik(this.baris(s)); let x = 0; p.forEach((a, i) => { const b = p[(i + 1) % p.length]; if ((a[1] - z) * (b[1] - z) <= 0 && a[1] !== b[1]) x = Math.max(x, a[0] + ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1])); }); return x; }
  /** ketinggian terendah yang separuh lebarnya sudah >= x */
  dasarDi(s, x) { const z0 = this.perut(s); for (let z = z0; z < z0 + 1.2; z += .01) if (this.separuh(s, z) >= x) return z; return z0 + .07; }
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
  pelat(u0, u1, a, b, g = .006) {
    const N = this.titik(this.baris(a)).length, ix = u => Math.round(u >= 0 ? u * this.kiri : u * (N - this.kiri)), i0 = ix(u0), i1 = Math.max(ix(u1), i0 + 1), I = Array.from({ length: i1 - i0 + 1 }, (_, i) => (((i0 + i) % N) + N) % N);
    return loftY(this.potong(a, b).map(r => { const L = this.titik(r, g), D = this.titik(r, -.03); return [r[0], [...I.map(i => D[i]).reverse(), ...I.map(i => L[i])]]; }));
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

/** material seri menaikkan saturasi; warna kulit dilembutkan supaya kamuflase tidak mencolok */
const lembut = (h, k = .62, t = 1.06) => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), m = (c[0] + c[1] + c[2]) / 3; return '#' + c.map(v => Math.min(255, Math.round((m + (v - m) * k) * t)).toString(16).padStart(2, '0')).join(''); };
const gelapkan = (h, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(h.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
export class Jet {
  constructor(kunci, S) {
    this.k = kunci; this.S = S; this.K = new Rakit(kunci);
    this.poros = {}; this.gerak = {}; this.titik = { duduk: [] }; this.anak = {}; this.no = {};
    const w = Object.fromEntries(Object.entries(S.cat).map(([k, v]) => [k, typeof v === 'string' && ['atas', 'bawah', 'sirip', 'tepi', 'bingkai'].includes(k) ? lembut(v) : v])), [rr, mm] = w.kilap || [.62, .12];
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
      return { bahan: CAT(lembut(w), ...(this.S.cat.kilap || [.62, .12])), Z, X };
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
    const a = arah === 'Z' ? '_kz' : '_kx', kena = this.kamo.map(() => 0);
    contoh.forEach(([x, s, z]) => { for (let j = kena.length - 1; j >= 0; j--) if (this.kamo[j][arah].some(p => (arah === 'Z' ? didalam(p, x, s) : didalam(p, s, z)))) { kena[j]++; break; } });
    kena.forEach((v, j) => { if (v < 2) kena[j] = 0; });   // sentuhan sangat tipis diabaikan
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
const gabung = L => L.map((q, i) => (i ? `add(${q})` : q)).join(' | ');
    const CC = (S.panel || deret(bd.a0 + (bd.a1 - bd.a0) * .1, bd.a1 - .6, 8)).filter(s => !(this.lubang || []).some(q => s > q.s0 - .05 && s < q.s1 + .05));
    if (CC.length) K.add('panel', gabung(CC.map(s => bd.cincin(s))), this.B.garis);
    // pelat servis di sisi badan (nada sedikit lebih gelap) supaya kulit tidak polos
    const k0 = [].concat(S.kanopi || [])[0], sK = k0 ? k0.st[0][0] : 2, sB = k0 ? k0.st.at(-1)[0] : 4, sR = ruas[0][1] === 'radom' ? ruas[0][0] : bd.a0 + .4;
    const PL = S.pelat || (bd.poli || this.kamo ? [] : [[.03, .17, sR + .12, Math.min(sR + .75, sK + .4)], [-.22, -.05, sK + .1, sK + .8], [.05, .2, sB - .9, sB - .35], [.12, .3, sB + .5, sB + 1.3], [-.2, .0, bd.a1 - 2.6, bd.a1 - 1.9], [.1, .32, bd.a1 - 1.75, bd.a1 - 1.1]]);
    if (PL.length) K.add('pelat', gabung(PL.flatMap(([u0, u1, a, b]) => [bd.pelat(u0, u1, a, b), u0 >= 0 ? bd.pelat(1 - u1, 1 - u0, a, b) : bd.pelat(-1 - u1, -1 - u0, a, b)])), this.B.pelat);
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
        this.kulit(id + '_a', kl.loft(s0, kl.a1, 'atas', q.belah || 0) + iris + ` | cut(${rongga})`, q.warna || 'atas', this.contohKulit(kl, s0 + (q.geser || 0) + .5, kl.a1));
        K.add(id + '_b', kl.loft(s0, kl.a1, 'bawah', q.belah || 0) + iris + ` | cut(${rongga})`, this.B.bawah);
      } else this.kulit(id, kl.loft() + iris + ` | cut(${rongga})`, q.warna || 'atas', this.contohKulit(kl, s0 + (q.geser || 0) + .5, kl.a1));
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
      if (q.ayun) { const [x, s, sudut] = q.ayun; this.poros[id + n] = [sd * x, s, diSayap(st, x)[3]]; this.gerak[id + n] = ['y', 0, sd * sudut]; }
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
    // jok dibatasi lengkung kaca di atas helm tokoh kita (pusat kepala .86 di atas jok, jari-jari .2), termasuk kursi yang bergeser ke samping
    const atap = (s, x) => { const p = di(s), u = Math.min(Math.abs(x) / p[1], .98); return p[3] + p[2] * (1 - u ** e) ** (1 / e); };
    const muat = (s, x) => Math.min(...[-.16, 0, .16].flatMap(ds => deret(-1.2, 1.2, 6).map(u => atap(Math.min(Math.max(s + ds, s0 + .02), s1 - .02), x + .2 * Math.sin(u)) - .86 - .2 * Math.cos(u)))) - .05;
    const jok = kr.map(([s, naik = 0, x = 0]) => { const p = di(s); return Math.min(p[3] - .12 + naik, p[3] + p[2] - 1.09 + naik, Math.max(muat(s, x), p[3] - .95)); });
    const dasar = Math.max(...deret(a0, a1, 6).map(s => bd.perut(s))) + .07, lantai = Math.max(Math.min(...jok) - .32, dasar);
    const T = [...ruas(a0, a1)].map(r => [Math.min(r[1] - .035, bd.lebar(r[0]) - .05), r[0]]).filter(p => p[0] > .06);
    // bak bertingkat: bagian atas selebar kanopi, bagian kaki menyempit mengikuti perut badan supaya tidak menembus kulit bawah
    const denahDi = z => { const h = T.map(([x, s]) => [Math.max(Math.min(x, bd.separuh(s, z) - .045), .05), s]); return [...h, ...h.map(([x, s]) => [-x, s]).reverse()]; };
    let zw = lantai; while (zw < lantai + 1 && T.some(([x, s]) => bd.separuh(s, zw) - .045 < x && zw < bd.baris(s)[4] - .02)) zw += .02;
    if (bd.poli) zw = Math.min(zw, lantai + .5);
    const denah = [...T.map(([x, s]) => [x, s]), ...T.map(([x, s]) => [-x, s]).reverse()], kaki = denahDi(lantai), za = Math.max(...R.map(r => r[2] + r[3])) + .5;
    K.temp('bak' + (no || ''), prismaZ(denah, zw, za) + (zw > lantai + .01 ? ` | add(${prismaZ(kaki, lantai, zw + .02)})` : ''));
    (this.lubang ||= []).push({ n: '_bak' + (no || ''), s0: T[0][1], s1: T.at(-1)[1], z0: lantai });
    const lk = .42 * Math.min(1, (di(kr[0][0])[1] - .05) / .3) / 2 + .055;
    const bawah = kr.map(([s, , x = 0]) => Math.max(lantai + .02, ...[-.23, .23].map(ds => bd.dasarDi(s + ds, Math.abs(x) + lk) + .03)));
    const zj = kr.map((_, i) => Math.max(jok[i], lantai + .12, bawah[i] + .09)), dalam = Math.min(.22, ...zj.map((z, i) => z - bawah[i]));
    this.isiKokpit(kr.map(([s, , x = 0], i) => ({ s, x, z: zj[i], lb: x ? di(s)[1] / 2 : di(s)[1], pan: di(Math.max(s - .8, a0 + .1)), bbr: di(s)[3], muka: Math.max(s - .8, a0 + .14) })), lantai, kaki, q, no || 0, dalam, zw);
  }
  /* --- isi kokpit: kursi lontar, panel, tameng silau, tongkat, tuas gas, konsol, teropong bidik --- */
  isiKokpit(D, lantai, denah, q, no, dalam = .22, zw = lantai) {
    const { K } = this, S = this.S, era = q.era || S.era || 'jarum', nn = no || '';
    K.add('kokpit_lantai' + nn, prismaZ(denah.map(([x, s]) => [x * .985, s]), lantai - .004, lantai + .025), HITAM);
    const T = D.map(d => [d.x, d.s, d.z]), kc = Math.min(1, (D[0].lb - .05) / .3);
    const lk = .42 * kc;
    K.ulang('kursi_rangka' + nn, `${kotak(lk + .05, .1, .7 + dalam, 0, .25 - (.22 - dalam) * .13, .41 - dalam / 2, 0, [-15, 0, 0])}`, T, CAT('#33363a', .6));
    K.ulang('kursi_bak' + nn, kotak(lk + .04, .46, dalam - .06 + .03, 0, .0, -(dalam + .03) / 2, .01), T, CAT('#3d4145', .6));
    K.ulang('kursi_jok' + nn, kotak(lk - .04, .4, .07, 0, -.01, -.035, .025), T, KANVAS_K);
    K.ulang('kursi_punggung' + nn, kotak(lk - .06, .07, .6, 0, .185, .3, .025, [-15, 0, 0]), T, KANVAS_K);
    K.ulang('kursi_kepala' + nn, kotak(.24 * kc, .11, .19, 0, .33, .73, .03, [-15, 0, 0]), T, era === 'layar' ? CAT('#4d5237') : CAT('#6d3b2c'));
    K.ulang('kursi_tuas' + nn, pipa([[-.07, -.21, -.03], [-.05, -.24, .06], [.05, -.24, .06], [.07, -.21, -.03]], .012), T, CAT('#d8b12f'));
    if (era !== 'polos') K.ulang('kursi_tarik' + nn, pipa([[-.08, .3, .82], [-.05, .24, .87], [.05, .24, .87], [.08, .3, .82]], .011), T, CAT('#d8b12f'));
    // tongkat kemudi, tuas gas, pedal, konsol
    const kanan = S.tongkat === 'kanan';
    K.ulang('tongkat' + nn, `${pipa(kanan ? [[.2, -.2, -.02], [.2, -.22, .1]] : [[0, -.36, lantai - D[0].z], [0, -.34, -.02], [0, -.3, .13]], .014)}`, T, HITAM);
    K.ulang('tongkat_genggam' + nn, kotak(.036, .04, .11, kanan ? .2 : 0, kanan ? -.22 : -.3, .16, .01, [12, 0, 0]), T, HITAM);
    const damping = D.length > 1 && D[0].x !== 0;
    D.forEach((d, i) => {
      const xi = Math.min((damping ? d.lb * 2 : d.lb) - .1, damping ? 2 : .44), tz = d.bbr - .06 - Math.max(lantai, zw - .02), no2 = nn + (i ? 'b' : ''), xp = d.x;
      if (tz > .08 && !(damping && i)) DUA.forEach(([sd, n]) => K.add(`konsol${n}${no2}`, kotak(.13, .8, Math.min(tz, .4), sd * xi, d.s - .22, d.bbr - .06 - Math.min(tz, .4) / 2), CAT('#4b5054')));
      if (damping && !i) K.add('konsol_tengah' + no2, kotak(.14, .8, .3, 0, d.s - .25, d.z - .02), CAT('#4b5054'));
      K.add('tuasgas' + no2, kotak(.05, .07, .09, damping ? (i ? .05 : -(xi - .03)) : -(xi - .03), d.s - .3, damping && i ? d.z + .16 : d.bbr, .01, [-15, 0, 0]), HITAM);
      // panel + tameng silau
      const lp = Math.min(d.pan[1] * (damping ? .82 : 1.55), .78), zp = d.pan[3] - .02, tg = Math.min(.36, zp + .1 - lantai);
      K.add('panel_alat' + no2, kotak(lp, .06, tg, xp, d.muka, zp + .08 - tg / 2, .015), CAT('#2c2f32'));
      K.add('tameng' + no2, kotak(lp * .96, .26, .05, xp, d.muka - .06, zp + .1, .02, [8, 0, 0]), HITAM);
      if (era === 'layar') K.ulang('layar' + no2, kotak(.145, .012, .145), (lp > .5 ? [[-.19, -.06], [0, -.12], [.19, -.06]] : [[-.1, -.07], [.1, -.07]]).map(([x, z]) => [xp + x, d.muka + .034, zp + z]), KACA_L);
      else if (era === 'lebar') K.add('layar' + no2, kotak(lp * .86, .012, .2, xp, d.muka + .034, zp - .05), KACA_L);
      else {
        const tt = [[-.18, .0], [-.06, .0], [.06, .0], [.18, .0], [-.12, -.12], [0, -.12], [.12, -.12]].filter(([x]) => Math.abs(x) < lp / 2 - .04).map(([x, z]) => [xp + x, d.muka + .036, zp + z]);
        K.ulang('jarum' + no2, silinder(.044, .014, 0, 0, 0, 'y', 12), tt, CAT('#c9cbc2'));
        K.ulang('jarum_muka' + no2, silinder(.036, .02, 0, 0, 0, 'y', 12), tt, HITAM);
      }
      if (i === 0 && q.hud !== 0) { K.add('bidik' + no2, kotak(.1, .12, .06, xp, d.muka - .05, zp + .15, .01), HITAM); K.add('hud' + no2, kotak(era === 'jarum' ? .09 : .17, .01, .14, xp, d.muka - .06, zp + .25, 0, [-28, 0, 0]), BENING); }
      this.titik.duduk.push([d.x, d.z, d.s, 0, 'pilot', { lantai: +(d.z - lantai).toFixed(2), maju: .45 }]);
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
        if (o.pusat) senjata(this.K, id, jenis, X, s, z, o);
        else if (o.ujung) this.K.add(`rel${kel}${this.no[kel]}${n}`, kotak(.07, Math.min(q.L * .75, 2.2), .07, X, s + q.L * .52, z, .02), this.B.bawah), senjata(this.K, id, jenis, X + sd * (q.R + .05), s, z, o);
        else {
          const pt = Math.min(q.L * .55, ada ? w[2] * .7 : 2), t0 = s + q.L * .5 - pt / 2, zb = z + q.R - .03, za = zb + ht + .07;
          if (o.tiang !== 0 && !o.samping && ht > .02) this.K.add(`tiang${kel}${this.no[kel]}${n}`, `extrude2d(${pts2([[t0 + pt * .06, zb], [t0 + pt * .94, zb], [t0 + pt, za], [t0 - pt * .1, za]])}, z0=${o.tb ? f(-o.tb) : '-.045'}, z1=${o.tb ? f(o.tb) : '.045'}) | rot(90,0,90) | move(${f(X)},0,0)`, this.warna(o.wt || 'bawah'));
          if (o.samping) this.K.add(`tiang${kel}${this.no[kel]}${n}`, kotak(o.samping + .1, Math.min(q.L * .4, 1.2), .05, X - sd * (o.samping / 2 + q.R - .02), s + q.L * .5, z), this.B.bawah);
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
    if (S.lampuekor !== 0) K.add('lampu_ekor', bola(.03, .05, .03, 0, (S.lampuekor || [this.L * .985, 0])[0], S.lampuekor ? S.lampuekor[1] : bd.puncak(bd.a1) - .02, 6), LAMPU);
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


/* Ciri: badan mirip hiu berpenampang segitiga, dua mesin tabung di bawah sayap, sayap sedikit tersapu, empat moncong meriam di hidung. P 10,6 × L 12,6 × T 3,5 */
jet('jet-mesin-ganda-44', ['Jet tempur pertama 1944', G1, 'Me 262A-1a', 1944, [12.6, 10.6, 3.5]], {
  cat: { atas: '#686d5a', bawah: '#a3b1b3', sirip: '#7e8a80', kilap: [.75, .05], garis: '#4a4f43' }, kamo: { warna: ['#4c5144'], n: [6], r: [1.5], lebar: 6, benih: 4 }, panjang: 10.5, belah: 1,
  badan: [[0, .03, .03, .03, 1.42], [.25, .16, .17, .16, 1.42], [.9, .32, .36, .3, 1.4, 2, 2.4], [2, .47, .62, .38, 1.36, 1.8, 3], [3.6, .58, .84, .4, 1.34, 1.7, 3.4], [5.5, .6, .92, .4, 1.34, 1.7, 3.4], [7.2, .44, .8, .36, 1.42, 1.8, 2.8], [9, .22, .5, .28, 1.62, 1.9, 2.2], [10.5, .05, .2, .16, 1.86]],
  panel: [.3, 1.9, 3.2, 6.6, 8.2], pelat: [[.1, .3, .7, 1.7], [.1, .3, 7.2, 7.9]],
  kanopi: { st: [[3.75, .06, 2.16], [4.15, .27, 2.5], [4.7, .33, 2.62], [5.4, .3, 2.55], [6.1, .16, 2.3]], depan: 4.35, buka: 'samping', kursi: [[5.05]], jeruji: [1.0], bingkai: [5.55] },
  sayap: { st: [[.35, 3.65, 2.75, 1.16, .3], [2.15, 4.2, 2.15, 1.3, .24], [5.9, 5.45, 1.15, 1.62, .11], [6.28, 5.75, .7, 1.65, .05]], gerakan: [3.9, 5.85, .3, 'aileron'], garis: [[.8, .8, 1.6, .8], [2.7, .8, 3.8, .78], [.8, .13, 5.9, .13]] },
  lain: [{ id: 'mesin', x: 2.15, dua: 1, seg: 22, st: [[2.95, .26, .28, .28, 1.12], [3.1, .33, .35, .35, 1.12], [3.9, .43, .46, .46, 1.12], [5.4, .43, .46, .46, 1.12], [6.5, .3, .32, .32, 1.12]], panel: [3.5, 5.6] }],
  sirip: [{ st: [[2.05, 7.95, 2.4, 0, .2], [3.2, 9.15, 1.15, 0, .1], [3.5, 9.5, .7, 0, .05]], kemudi: [2.3, 3.32, .5] }],
  ekor: { st: [[.1, 8.75, 1.35, 2.22, .14], [1.75, 9.45, .75, 2.22, .06], [1.97, 9.65, .45, 2.22, .03]], gerakan: [.2, 1.85, .36, 'elev'] },
  nosel: { x: 2.15, s: 6.45, z: 1.12, R: .3, L: .42, R2: .25, kelopak: 0, warna: 'logam' },
  roda: { depan: [1.75, .32, .14, 1, 1.2], utama: [1.25, 5.15, .42, .2, 1, 1.25] },
  antena: [[7.4, .25]],
}, (K, J) => {
  DUA.forEach(([s, n]) => {
    K.add('mesin_mulut' + n, silinder(.24, .06, s * 2.15, 2.93, 1.12, 'y', 20), HITAM);
    K.add('mesin_hidung' + n, bubutY([[0, .12], [.1, .02], [.13, -.12], [0, -.12]], s * 2.15, 2.96, 1.12, 14), J.B.logam);
    K.ulang('moncong' + n, silinder(.035, .3, 0, 0, 0, 'y', 8), [[s * .17, .62, 1.62], [s * .09, .52, 1.66]], HITAM);
    const rak = Array.from({ length: 6 }, (_, i) => [s * (3.0 + i * .13), 4.75 + i * .04, 1.22 + i * .01]);
    K.add('rak_roket' + n, kotak(.86, .5, .03, s * 3.32, 5.15, 1.29), J.B.bawah);
    K.ulang('roket_kecil' + n, bubutY([[0, 0], [.02, -.08], [.0275, -.16], [.0275, -.7], [.012, -.78], [0, -.78]], 0, 0, 0, 7), rak, CAT('#77786c'));
  });
});

/* Ciri: pesawat roket gemuk tanpa ekor datar, sayap tersapu kecil, baling-baling mungil pembangkit listrik di hidung, lepas landas di atas kereta roda dengan papan luncur. P 5,98 × L 9,33 × T 2,75 */
jet('jet-roket-44', ['Pesawat tempur roket 1944', G1, 'Me 163B', 1944, [9.33, 5.98, 2.75]], {
  cat: { atas: '#686d5a', bawah: '#a3b1b3', sirip: '#7e8a80', kilap: [.75, .05], garis: '#4a4f43' }, kamo: { warna: ['#4c5144'], n: [4], r: [1.2], lebar: 4.5, benih: 9 }, panjang: 5.95,
  badan: [[.12, .06, .06, .06, 1.2], [.35, .27, .3, .28, 1.2], [.9, .46, .5, .46, 1.22], [1.8, .56, .66, .52, 1.25], [2.8, .55, .68, .52, 1.27], [4, .42, .55, .42, 1.32], [5.2, .25, .34, .28, 1.4], [5.8, .16, .18, .18, 1.42]],
  panel: [.6, 3.6, 4.7], pelat: [[.1, .3, 3.7, 4.3]],
  kanopi: { st: [[1.0, .1, 1.76], [1.35, .3, 2.0], [1.9, .39, 2.17], [2.6, .37, 2.16], [3.4, .2, 1.96]], depan: 1.02, buka: 'samping', kursi: [[2.35]], bingkai: [1.5] },
  sayap: { st: [[.4, 1.7, 2.1, 1.12, .28], [4.3, 3.6, 1.05, 1.24, .12], [4.66, 3.9, .7, 1.25, .05]], gerakan: [2.3, 4.25, .3, 'elev'], garis: [[2.4, .1, 4.2, .1], [.9, .8, 2.2, .8]] },
  sirip: [{ st: [[1.7, 3.95, 1.75, 0, .16], [2.5, 4.7, 1.0, 0, .1], [2.75, 5.05, .55, 0, .04]], kemudi: [1.85, 2.6, .45] }, { id: 'perut', st: [[.98, 4.75, .8, 0, .05], [1.2, 4.4, 1.3, 0, .08]] }],
  nosel: { s: 5.72, z: 1.42, R: .13, L: .2, R2: .11, kelopak: 0, warna: 'logam', inti: 0 },
  roda: { depan: [null, .1, .1], utama: [.62, 2.55, .33, .15, 1, .6], pintu: 0, sisi: 1 },
  antena: [[3.75, .35]],
}, (K, J) => {
  K.add('kincir_poros', bubutY([[0, .12], [.05, .04], [.07, -.04], [.07, -.12], [0, -.12]], 0, .04, 1.2, 12), J.B.gelap);
  K.add('r_kincir_bilah', `${kotak(.62, .015, .055, 0, 0, 0)} | rot(0,20,0) | move(0,-.02,1.2)`, CAT('#b8452e')); J.poros.kincir = [0, -.02, 1.2]; J.gerak.kincir = ['z', 0, 40];
  K.add('papan_luncur', `extrude2d([(.9,.62),(1.05,.52),(3.6,.52),(3.75,.6),(3.7,.66),(1.0,.66)], z0=-.13, z1=.13) | rot(90,0,90)`, J.B.gelap);
  K.ulang('luncur_kaki', kotak(.08, .16, .34, 0, 0, 0), [[0, 1.5, .72], [0, 2.6, .72], [0, 3.4, .74]], J.B.kaki);
  DUA.forEach(([s, n]) => K.add(`r_kaki${n}_poros`, silinder(.045, .56, s * .3, 2.55, .33, 'x', 10), J.B.kaki));
  K.add('roda_ekor', silinder(.12, .08, 0, 5.0, .82, 'x', 16), HITAM); K.add('roda_ekor_garpu', kotak(.05, .1, .34, 0, 4.98, 1.0), J.B.kaki);
  DUA.forEach(([s, n]) => K.add('moncong' + n, silinder(.035, .4, s * .58, 1.85, 1.14, 'y', 10), HITAM));
});

/* Ciri: mesin jet dipanggul di punggung, ekor datar mendongak dengan dua sirip di ujungnya, ujung sayap menekuk ke bawah. P 9,05 × L 7,2 × T 2,6 */
jet('jet-punggung-45', ['Jet bermesin punggung 1945', G1, 'He 162A-2', 1945, [7.2, 9.05, 2.6]], {
  cat: { atas: '#686d5a', bawah: '#a3b1b3', sirip: '#686d5a', kilap: [.75, .05], garis: '#4a4f43' }, kamo: { warna: ['#4c5144'], n: [5], r: [1.1], lebar: 3.6, benih: 6 }, panjang: 9.0,
  badan: [[0, .03, .03, .03, 1.02], [.3, .2, .2, .19, 1.03], [1, .37, .38, .36, 1.05], [2, .43, .5, .44, 1.08], [3.6, .44, .52, .44, 1.1, 2.3], [5.4, .33, .42, .36, 1.16], [7.2, .2, .27, .24, 1.28], [8.6, .06, .1, .1, 1.4]],
  panel: [.45, 1.2, 4.6, 6.3, 7.4], pelat: [[-.25, -.05, 1.2, 1.9], [.1, .3, 5.4, 6.0]],
  kanopi: { st: [[1.05, .07, 1.47], [1.4, .28, 1.77], [1.85, .34, 1.98], [2.4, .32, 1.97], [2.75, .24, 1.82], [3.0, .17, 1.68]], depan: 1.55, kursi: [[2.2]], jeruji: [1.05] },
  lain: [{ id: 'mesin', st: [[2.75, .27, .3, .27, 2.12], [2.9, .34, .37, .33, 2.12], [3.6, .39, .47, .5, 2.12], [5.3, .39, .46, .6, 2.12], [6.35, .28, .29, .29, 2.12]], seg: 22, panel: [3.4, 4.6, 5.5] }],
  sayap: { st: [[.25, 3.15, 2.1, 1.62, .26], [3.0, 3.6, 1.2, 1.76, .13], [3.15, 3.64, 1.12, 1.74, .1], [3.6, 3.95, .7, 1.45, .04]], gerakan: [1.7, 2.9, .28, 'aileron'], garis: [[.5, .8, 1.6, .78]] },
  ekor: { st: [[.05, 7.35, 1.05, 1.42, .11], [1.3, 7.65, .8, 1.72, .07]], gerakan: [.12, 1.25, .28, 'elev'] },
  sirip: [{ x: 1.3, st: [[1.12, 7.75, .7, 0, .04], [1.35, 7.5, 1.15, 0, .08], [2.0, 7.65, 1.05, 0, .08], [2.38, 7.95, .65, 0, .04]], kemudi: [1.35, 2.1, .38] }],
  nosel: { s: 6.3, z: 2.12, R: .27, L: .5, R2: .22, kelopak: 0, warna: 'logam' },
  roda: { depan: [.95, .2, .1, 1, .85], utama: [.82, 4.05, .3, .16, 1, .95], miring: .45 },
  meriam: [[.24, .82, .9, .5, .022]], selongsong: 0,
}, (K, J) => { K.add('mesin_mulut', silinder(.26, .05, 0, 2.74, 2.125, 'y', 20), HITAM); K.add('mesin_hidung', bubutY([[0, .1], [.09, .02], [.12, -.1], [0, -.1]], 0, 2.74, 2.125, 14), J.B.logam); });

/* Ciri: dua mesin gemuk di tengah sayap lurus lebar, ekor salib (bidang datar di tengah sirip), kanopi gelembung. P 13,59 × L 11,33 × T 3,96 */
jet('jet-mesin-sayap-49', ['Jet tempur mesin di sayap', G1, 'Gloster Meteor F.8', 1949, [11.33, 13.59, 3.96]], {
  cat: { atas: '#5f6a5a', bawah: '#a7b0b2', sirip: '#5f6a5a', kilap: [.7, .08], garis: '#454b42' }, kamo: { warna: ['#6d747a'], n: [6], r: [1.6], lebar: 5.5, benih: 12 }, panjang: 13.55,
  badan: [[0, .03, .03, .03, 1.62], [.3, .2, .2, .2, 1.62], [1.3, .42, .43, .43, 1.62], [3, .56, .62, .56, 1.62], [5, .6, .68, .58, 1.62], [7.5, .56, .66, .56, 1.64], [10, .4, .5, .44, 1.72], [12, .22, .3, .28, 1.84], [13.3, .06, .1, .1, 1.95]],
  panel: [.6, 2.3, 6.2, 8.4, 10.4, 11.8], pelat: [[.05, .22, 1.2, 1.9], [.1, .3, 6.6, 7.4], [-.22, -.05, 8.8, 9.6]],
  kanopi: { st: [[2.55, .06, 2.2], [3.0, .3, 2.6], [3.6, .38, 2.78], [4.4, .36, 2.75], [5.4, .2, 2.4]], depan: 3.1, buka: 'geser', kursi: [[4.0]], jeruji: [1.0] },
  sayap: { st: [[.4, 4.75, 3.35, 1.42, .38], [2.75, 4.95, 3.0, 1.46, .34], [5.2, 5.5, 1.5, 1.72, .14], [5.66, 5.8, .9, 1.76, .05]], gerakan: [3.5, 5.15, .34, 'aileron'], garis: [[.8, .8, 1.5, .8], [3.0, .12, 5.2, .12]] },
  lain: [{ id: 'mesin', x: 2.15, dua: 1, seg: 24, st: [[3.75, .44, .44, .44, 1.45], [3.95, .53, .54, .54, 1.45], [5.2, .6, .62, .62, 1.45], [6.8, .58, .6, .6, 1.45], [8.4, .4, .41, .41, 1.45]], panel: [4.6, 6.2, 7.6] }],
  sirip: [{ st: [[2.05, 10.1, 2.9, 0, .22], [2.85, 11.2, 2.0, 0, .17], [3.75, 11.95, 1.2, 0, .1], [3.96, 12.15, .85, 0, .05]], kemudi: [3.0, 3.85, .5] }, { id: 'perut', st: [[1.22, 11.6, 1.2, 0, .05], [1.6, 10.9, 2.1, 0, .1]] }],
  ekor: { st: [[.05, 11.5, 1.5, 2.85, .15], [2.2, 12.0, .95, 2.85, .07], [2.34, 12.15, .7, 2.85, .04]], gerakan: [.14, 2.2, .4, 'elev'] },
  nosel: { x: 2.15, s: 8.3, z: 1.45, R: .4, L: .4, R2: .33, kelopak: 0, warna: 'logam' },
  roda: { depan: [1.6, .28, .17, 1, 1.35], utama: [1.35, 6.1, .44, .22, 1, 1.45] },
  muatan: [['tangki', 4.35, { R: .27, L: 3.1, w: '#5f6a5a', ts: .1 }]], antena: [[7.2, .3]],
}, (K, J) => {
  DUA.forEach(([s, n]) => {
    K.add('mesin_mulut' + n, silinder(.41, .06, s * 2.15, 3.735, 1.45, 'y', 24), HITAM);
    K.add('mesin_hidung' + n, bubutY([[0, .22], [.1, .14], [.16, -.02], [0, -.02]], s * 2.15, 3.73, 1.45, 16), J.B.logam);
    K.ulang('moncong' + n, bola(.05, .28, .05, 0, 0, 0, 8), [[s * .5, 1.75, 1.78], [s * .52, 1.75, 1.46]], HITAM);
  });
});

/* Ciri: sayap lurus tipis dengan tangki di ujung, mulut udara kecil di pangkal sayap, badan licin, kanopi gelembung. P 10,5 × L 12 × T 3,43 */
jet('jet-sayap-lurus-45', ['Jet sayap lurus 1945', G1, 'P-80C', 1945, [12.0, 10.5, 3.43]], {
  cat: { ...PERAK, radom: '#5a6350' }, panjang: 10.45,
  badan: [[0, .03, .03, .03, 1.42], [.25, .17, .18, .17, 1.42], [1.1, .4, .42, .4, 1.44], [2.6, .56, .58, .54, 1.48], [4.4, .64, .64, .6, 1.5], [6, .64, .64, .6, 1.5], [7.8, .54, .56, .52, 1.52], [9.3, .39, .42, .4, 1.56], [10.0, .32, .33, .33, 1.58]],
  radom: .3, panel: [1.4, 2.1, 5.2, 6.3, 7.4, 8.8],
  kanopi: { st: [[2.1, .06, 2.06], [2.5, .28, 2.38], [3.1, .37, 2.57], [3.9, .35, 2.54], [4.9, .16, 2.22]], depan: 2.7, buka: 'geser', kursi: [[3.5]] },
  mulut: [{ x: .62, st: [[3.35, .17, .3, .32, 1.42, 2.6], [4.3, .24, .34, .36, 1.42, 2.6], [5.8, .14, .24, .26, 1.45], [6.8, .04, .1, .1, 1.45]], miring: [0, 12], geser: .08, tebal: .018, dalam: .5 }],
  sayap: { st: [[.4, 4.0, 2.75, 1.22, .32], [5.5, 4.95, 1.05, 1.46, .11], [5.68, 5.05, .85, 1.47, .06]], gerakan: [3.3, 5.45, .28, 'aileron'], garis: [[.9, .78, 3.2, .77], [.9, .13, 5.4, .13]] },
  sirip: [{ st: [[1.95, 8.0, 2.05, 0, .2], [3.1, 8.95, 1.15, 0, .1], [3.43, 9.3, .7, 0, .05]], kemudi: [2.1, 3.25, .42] }],
  ekor: { st: [[.15, 8.45, 1.3, 1.92, .13], [2.1, 8.95, .75, 1.92, .06], [2.27, 9.1, .55, 1.92, .03]], gerakan: [.32, 2.15, .34, 'elev'] },
  nosel: { s: 9.92, z: 1.58, R: .32, L: .35, R2: .28, kelopak: 0, warna: 'logam' },
  roda: { depan: [1.55, .26, .15, 1, 1.25], utama: [1.35, 5.35, .36, .18, 1] },
  muatan: [['tangki', 5.72, { pusat: 1, ujung: 1, R: .29, L: 3.3, s: 3.9, w: '#aeb3b6' }], ['hvar', 2.6, { ts: .1 }], ['hvar', 3.1, { ts: .1 }], ['hvar', 3.6, { ts: .1 }]],
  antena: [[6.0, .28]],
}, (K) => DUA.forEach(([s, n]) => K.ulang('moncong' + n, silinder(.022, .3, 0, 0, 0, 'y', 8), [[s * .3, .72, 1.3], [s * .34, .8, 1.4], [s * .24, .66, 1.2]], HITAM)));

/* Ciri: mulut udara di hidung berbibir atas menonjol, sayap tersapu 35°, kanopi gelembung besar digeser, ekor datar rendah tersapu. P 11,4 × L 11,31 × T 4,5 */
jet('jet-sayap-sapu-49', ['Jet sayap sapu 1949', G1, 'F-86F', 1949, [11.31, 11.44, 4.5]], {
  cat: { ...PERAK }, panjang: 11.4, geser: 0,
  badan: [[0, .37, .38, .32, 1.58], [.3, .46, .47, .42, 1.6], [1.2, .57, .6, .56, 1.65], [2.8, .66, .72, .66, 1.7], [4.6, .72, .76, .72, 1.72], [6.4, .7, .74, .7, 1.75], [8.2, .58, .62, .56, 1.82], [9.8, .44, .47, .42, 1.92], [10.4, .4, .41, .4, 1.95]],
  ruas: [[5.35, 'atas'], [6.15, '#c79f2e'], [10.4, 'atas']], hidung: { tebal: .035, dalam: .7 }, panel: [1.4, 5.33, 6.17, 7.2, 8.4, 9.6],
  kanopi: { st: [[1.95, .07, 2.42], [2.4, .33, 2.78], [3.1, .42, 2.98], [3.9, .4, 2.97], [5.0, .22, 2.66]], depan: 2.75, buka: 'geser', kursi: [[3.5]], jeruji: [1.05] },
  sayap: { st: [[.5, 3.6, 3.35, 1.4, .34], [5.3, 7.2, 1.55, 1.66, .13], [5.65, 7.5, 1.1, 1.68, .06]], garis: [[1.0, .77, 2.9, .76], [3.05, .76, 5.1, .75], [.9, .13, 5.3, .13]], rusuk: [2.98] },
  lain: [{ id: 'radom_hidung', st: [[-.03, .1, .05, .06, 1.95], [.3, .2, .12, .1, 1.98], [1.0, .16, .1, .1, 2.1], [1.4, .02, .02, .02, 2.12]], warna: 'gelap', seg: 14, n: 2 }],
  sirip: [{ st: [[2.25, 7.75, 2.9, 0, .24], [2.7, 8.5, 2.35, 0, .2], [4.3, 9.85, 1.35, 0, .1], [4.5, 10.1, .95, 0, .05]], kemudi: [2.75, 4.1, .5] }],
  ekor: { st: [[.36, 9.05, 1.45, 2.05, .13], [2.0, 10.3, .75, 2.3, .06], [2.12, 10.42, .55, 2.31, .03]], sPoros: 9.85 },
  nosel: { s: 10.32, z: 1.95, R: .4, L: .4, R2: .36, kelopak: 0, warna: 'logam' },
  roda: { depan: [1.75, .28, .17, 1, 1.35], utama: [1.27, 5.3, .37, .2, 1] },
  muatan: [['tangki', 2.75, { R: .27, L: 3.7, w: '#aeb3b6', ts: .2, sirip: 2 }], ['aim9b', 1.9, { ts: .2 }]],
  antena: [[7.1, .26]],
}, (K, J) => DUA.forEach(([s, n]) => { K.add('pelat_senapan' + n, J.bd.pelat(s > 0 ? -.06 : -1.24, s > 0 ? .24 : -.94, .95, 1.85), J.B.pelat); K.ulang('moncong' + n, bola(.035, .16, .035, 0, 0, 0, 6), [[s * .585, 1.15, 1.86], [s * .6, 1.15, 1.7], [s * .59, 1.15, 1.54]], HITAM); }));

/* Ciri: hidung bolong bersekat, sayap tersapu 45° berpagar tiga, ekor datar tinggi di sirip, badan lebih panjang dengan pipa pembakar lanjut. P 11,26 × L 9,63 × T 3,8 */
jet('jet-hidung-bolong-53', ['Jet hidung bolong 1953', G1, 'MiG-17F', 1953, [9.63, 11.26, 3.8]], {
  cat: { atas: '#9aa39f', bawah: '#a9b6bb', kilap: [.6, .2], garis: '#666d6b' }, kamo: { warna: ['#767b69'], n: [6], r: [1.3], lebar: 5, benih: 8 }, panjang: 11.1,
  badan: [[0, .37, .4, .4, 1.55], [.35, .47, .5, .5, 1.56], [1.2, .6, .62, .62, 1.58], [2.6, .7, .72, .7, 1.6], [4.8, .73, .74, .73, 1.6], [7, .69, .71, .67, 1.62], [9, .57, .59, .54, 1.67], [10.7, .42, .43, .4, 1.75]],
  hidung: { tebal: .035, sekat: .1 }, panel: [.32, 1.3, 5.2, 6.4, 7.6, 9.6],
  kanopi: { st: [[1.75, .06, 2.26], [2.1, .27, 2.55], [2.6, .33, 2.72], [3.2, .33, 2.72], [3.9, .25, 2.54], [4.5, .1, 2.37]], depan: 2.35, buka: 'geser', kursi: [[3.0]], bingkai: [3.6] },
  sayap: { st: [[.55, 3.0, 3.3, 1.5, .28], [2.4, 4.95, 2.45, 1.44, .2], [4.6, 6.85, 1.6, 1.36, .1], [4.815, 7.15, 1.1, 1.35, .05]], pagar: [[1.85, .1, 1, .12], [2.95, .1, 1, .11], [3.95, .1, 1, .1]] },
  sirip: [{ st: [[2.1, 6.9, 3.4, 0, .26], [2.95, 8.65, 2.05, 0, .18], [3.8, 9.95, 1.1, 0, .1]], kemudi: [2.98, 3.68, .42] }, { id: 'perut', st: [[.98, 9.0, .8, 0, .04], [1.2, 8.6, 1.4, 0, .05]] }],
  ekor: { st: [[.05, 9.15, 1.45, 2.95, .13], [1.94, 10.55, .7, 2.95, .06]], gerakan: [.12, 1.86, .34, 'elev'] },
  nosel: { s: 10.6, z: 1.755, R: .41, L: .4, R2: .37, kelopak: 12 },
  roda: { depan: [1.15, .24, .15, 1, 1.15], utama: [1.9, 4.75, .33, .17], sisi: -1 },
  muatan: [['tangki', 2.6, { R: .24, L: 2.8, w: '#a9b6bb', ts: .1 }], ['fab100', 3.5, { ts: .14 }]],
  meriam: [[.3, 1.03, 1.0, 1.0, .024]], antena: [[5.0, .3]],
});

/* Ciri: badan polong pendek, dua batang ekor dihubungkan satu bidang datar, mulut udara segitiga di pangkal sayap. P 9,37 × L 11,58 × T 2,69 */
jet('jet-ekor-ganda-45', ['Jet berbatang ekor ganda', G1, 'Vampire FB.5', 1948, [11.58, 9.37, 2.69]], {
  cat: { atas: '#7d8a92', bawah: '#a8b4bc', sirip: '#7d8a92', kilap: [.6, .1] }, kamo: { warna: ['#5d6a5c'], n: [6], r: [1.5], lebar: 5.8, benih: 21 }, panjang: 9.3, lampuekor: 0,
  badan: [[0, .05, .05, .05, 1.28], [.2, .23, .24, .23, 1.28], [.9, .45, .48, .44, 1.28], [2, .6, .64, .56, 1.3], [3.4, .66, .74, .6, 1.32], [4.8, .6, .66, .54, 1.33], [5.9, .4, .43, .38, 1.35], [6.3, .33, .35, .33, 1.36]],
  panel: [.55, 3.6, 4.6, 5.5], pelat: [[.05, .22, .7, 1.2], [.1, .3, 4.0, 4.5]],
  kanopi: { st: [[1.05, .08, 1.82], [1.45, .33, 2.16], [2.0, .4, 2.36], [2.7, .36, 2.33], [3.4, .18, 2.12]], depan: 1.6, buka: 'geser', maks: .7, kursi: [[2.35]], jeruji: [1.0] },
  mulut: [{ x: .82, st: [[2.35, .3, .17, .2, 1.27, 2.2], [3.2, .4, .2, .22, 1.27, 2.4], [4.4, .3, .15, .15, 1.27]], miring: [0, 22], geser: .1, tebal: .025, dalam: .55 }],
  sayap: { st: [[.4, 2.55, 2.75, 1.25, .34], [1.75, 2.85, 2.45, 1.29, .3], [5.45, 3.7, 1.15, 1.42, .12], [5.79, 4.0, .65, 1.43, .05]], gerakan: [3.4, 5.4, .3, 'aileron'], garis: [[1.9, .8, 3.3, .78], [1.9, .14, 5.4, .14], [.9, .82, 1.4, .82]], rusuk: [3.35] },
  lain: [{ id: 'batang', x: 1.6, seg: 14, st: [[4.6, .1, .12, .12, 1.32], [5.4, .13, .16, .15, 1.36], [7.4, .11, .13, .13, 1.52], [8.9, .05, .07, .07, 1.66]], panel: [6.2] }],
  ekor: { st: [[0, 7.75, 1.15, 1.98, .11], [1.62, 7.75, 1.15, 1.98, .11]], gerakan: [.02, 1.5, .34, 'elev'] },
  sirip: [{ x: 1.6, st: [[1.28, 8.1, .65, 0, .05], [1.55, 7.7, 1.3, 0, .1], [2.2, 7.85, 1.3, 0, .1], [2.55, 8.15, .95, 0, .07], [2.69, 8.45, .55, 0, .04]], kemudi: [1.55, 2.5, .42] }],
  nosel: { s: 6.2, z: 1.36, R: .33, L: .35, R2: .29, kelopak: 0, warna: 'logam' },
  roda: { depan: [.95, .24, .14, 1, 1.0], utama: [1.95, 3.6, .33, .16, 1] },
  muatan: [['hvar', 2.55, { ts: .1 }], ['hvar', 2.95, { ts: .1 }], ['tangki', 3.9, { R: .25, L: 2.7, ts: .12, w: '#a8b4bc' }]],
}, (K) => DUA.forEach(([s, n]) => K.ulang('moncong' + n, bola(.045, .2, .045, 0, 0, 0, 6), [[s * .22, .55, 1.0], [s * .32, .62, 1.08]], HITAM)));

/* Ciri: badan sangat licin, mulut udara segitiga di pangkal sayap, sayap tersapu 40° bergigi, dua benjol wadah selongsong di dagu. P 13,98 × L 10,26 × T 4,01 */
jet('jet-serang-ramping-56', ['Jet tempur ramping 1956', G1, 'Hawker Hunter F.6', 1956, [10.26, 13.98, 4.01]], {
  cat: { atas: '#6b7278', bawah: '#a9b2b6', sirip: '#6b7278', radom: '#3b3f43' }, kamo: { warna: ['#565f50'], n: [6], r: [1.6], lebar: 5, benih: 11 }, panjang: 13.9,
  badan: [[0, .03, .03, .03, 1.6], [.2, .12, .12, .12, 1.6], [1, .32, .33, .33, 1.6], [2.4, .52, .54, .54, 1.62], [4.4, .64, .68, .64, 1.65], [6.5, .68, .7, .66, 1.68], [8.6, .64, .66, .62, 1.7], [11, .5, .52, .48, 1.76], [13.1, .37, .39, .37, 1.84]],
  radom: .3, panel: [.85, 1.9, 5.6, 7.2, 9.0, 10.8, 12.2],
  kanopi: { st: [[2.55, .06, 2.2], [3.0, .28, 2.52], [3.6, .35, 2.7], [4.3, .33, 2.68], [5.3, .14, 2.38]], depan: 3.2, buka: 'geser', kursi: [[4.0]], jeruji: [1.05] },
  mulut: [{ x: .82, st: [[4.55, .32, .24, .24, 1.62, 1.7], [5.4, .42, .25, .25, 1.62, 2], [7, .36, .2, .2, 1.62, 2.4]], miring: [0, 38], geser: .28, tebal: .025, dalam: .85 }],
  sayap: { st: [[.45, 4.75, 4.25, 1.6, .36], [1.4, 5.35, 3.6, 1.57, .32], [3.35, 7.05, 2.4, 1.5, .19], [3.37, 6.85, 2.6, 1.5, .19], [4.95, 8.25, 1.6, 1.44, .1], [5.13, 8.55, 1.1, 1.43, .05]], gerakan: [3.45, 4.9, .32, 'aileron'], garis: [[1.2, .8, 3.2, .78]] },
  sirip: [{ st: [[2.1, 9.65, 3.5, 0, .22], [2.8, 11.1, 2.3, 0, .16], [3.85, 12.4, 1.2, 0, .08], [4.01, 12.65, .8, 0, .04]], kemudi: [2.85, 3.75, .4] }],
  ekor: { st: [[.08, 11.35, 1.6, 2.5, .13], [1.68, 12.6, .75, 2.5, .06], [1.8, 12.75, .5, 2.5, .03]], gerakan: [.2, 1.72, .34, 'elev'] },
  lain: [{ id: 'benjol', x: .3, seg: 12, warna: 'bawah', st: [[3.9, .03, .03, .03, 1.1], [4.4, .15, .1, .14, 1.08], [5.1, .15, .1, .14, 1.06], [5.7, .03, .03, .03, 1.06]] }],
  nosel: { s: 13.0, z: 1.84, R: .37, L: .55, R2: .32, kelopak: 0, warna: 'logam' },
  roda: { depan: [2.6, .27, .16, 1, 1.35], utama: [2.25, 7.75, .37, .2, 1] },
  muatan: [['tangki', 2.25, { R: .27, L: 3.6, w: '#a9b2b6', ts: .18, sirip: 1 }], ['lau', 3.7, { ts: .15, w: '#8b9399' }]],
  antena: [[6.2, .25]],
}, (K) => DUA.forEach(([s, n]) => K.ulang('moncong' + n, bola(.04, .26, .04, 0, 0, 0, 6), [[s * .28, 2.75, 1.17], [s * .42, 3.0, 1.27]], HITAM)));

/* Ciri: jet kapal induk sayap lurus dengan tangki tetap di ujung, mulut udara segitiga di pangkal sayap, pipa buang di bawah ekor yang menjulur, warna biru laut. P 11,35 × L 11,58 × T 3,45 */
jet('jet-kapal-induk-49', ['Jet kapal induk 1949', G1, 'F9F-2 Panther', 1949, [11.58, 11.35, 3.45]], {
  cat: { atas: '#33455f', bawah: '#33455f', sirip: '#33455f', radom: '#8d9296', kilap: [.45, .15], garis: '#1f2b3b' }, panjang: 11.2,
  badan: [[0, .05, .05, .05, 1.35], [.2, .2, .2, .2, 1.35], [.9, .42, .43, .42, 1.37], [2.4, .6, .62, .58, 1.42], [4.4, .72, .72, .68, 1.47], [6.2, .72, .7, .66, 1.52], [8, .52, .56, .36, 1.62], [9.6, .3, .38, .16, 1.74], [10.9, .1, .18, .08, 1.86]],
  radom: .75, panel: [1.4, 5.2, 6.6, 9.3],
  kanopi: { st: [[2.2, .06, 2.04], [2.6, .3, 2.38], [3.2, .38, 2.58], [4.0, .35, 2.56], [5.0, .18, 2.28]], depan: 2.8, buka: 'geser', kursi: [[3.6]], jeruji: [1.05] },
  mulut: [{ x: .92, st: [[3.85, .34, .2, .24, 1.35, 2], [4.8, .44, .22, .26, 1.35, 2.3], [6.2, .3, .16, .16, 1.35]], miring: [0, 26], geser: .16, tebal: .025, dalam: .7 }],
  lain: [{ id: 'pipa', seg: 20, st: [[5.2, .5, .3, .6, 1.4], [6.6, .5, .4, .5, 1.36], [7.9, .33, .34, .33, 1.38]], warna: 'atas' }],
  sayap: { st: [[.4, 4.1, 2.9, 1.25, .34], [1.6, 4.35, 2.55, 1.28, .3], [5.35, 5.05, 1.45, 1.52, .13]], gerakan: [3.4, 5.2, .32, 'aileron'], garis: [[1.4, .8, 3.2, .78], [1.5, .14, 5.2, .14], [2.45, .02, 2.47, .98]], rusuk: [3.3] },
  sirip: [{ st: [[1.95, 8.3, 2.7, 0, .2], [2.6, 9.0, 2.0, 0, .16], [3.3, 9.75, 1.15, 0, .09], [3.45, 10.0, .75, 0, .05]], kemudi: [2.62, 3.25, .4] }],
  ekor: { st: [[.05, 9.25, 1.4, 2.4, .13], [2.2, 10.05, .75, 2.4, .06], [2.35, 10.2, .5, 2.4, .03]], gerakan: [.16, 2.25, .34, 'elev'] },
  nosel: { s: 7.85, z: 1.38, R: .33, L: .3, R2: .3, kelopak: 0, warna: 'logam' },
  roda: { depan: [1.5, .24, .14, 1, 1.15], utama: [1.35, 5.7, .33, .18, 1] },
  muatan: [['tangki', 5.52, { pusat: 1, ujung: 1, R: .27, L: 3.4, s: 4.05, w: '#33455f' }], ['hvar', 2.3, { ts: .1 }], ['hvar', 2.8, { ts: .1 }], ['mk82', 3.5, { ts: .14 }]],
  antena: [[6.0, .28]],
}, (K, J) => {
  K.ulang('moncong', bola(.035, .14, .035, 0, 0, 0, 6), [[.2, .3, 1.28], [-.2, .3, 1.28], [.12, .24, 1.2], [-.12, .24, 1.2]], HITAM);
  K.add('kait_ekor', pipa([[0, 8.4, 1.3], [0, 10.2, 1.35], [0, 10.45, 1.28]], .035), J.B.kaki);
});

/* Ciri: mulut udara lonjong pipih di hidung, sayap tersapu 45°, pantat logam gosong, sirip lebar, ekor datar rendah. P 15,2 (dengan pitot) × L 11,82 × T 4,95 */
jet('jet-pertama-supersonik-54', ['Jet supersonik pertama', G2, 'F-100D', 1954, [11.82, 15.2, 4.95]], {
  cat: { atas: '#8c8464', bawah: '#b3b6b2', sirip: '#8c8464', kilap: [.7, .08], garis: '#4d4b40' }, kamo: { warna: ['#5b6650', '#434e40'], n: [5, 4], r: [1.7, 1.5], lebar: 5.5, benih: 5 }, panjang: 14.3, geser: .5,
  badan: [[0, .5, .25, .27, 1.62, 2.3], [.3, .6, .36, .38, 1.63, 2.3], [1.4, .7, .56, .56, 1.7, 2.3], [3, .78, .74, .7, 1.78, 2.3], [5, .84, .82, .8, 1.84, 2.3], [7.5, .84, .82, .82, 1.88, 2.3], [10, .74, .76, .74, 1.92], [12.4, .6, .62, .6, 1.97], [13.4, .54, .55, .54, 2.0]],
  ruas: [[10.9, 'atas'], [13.4, 'logam']], hidung: { tebal: .03, dalam: .8 }, panel: [1.3, 2.1, 6, 7.6, 9.3, 10.88, 12.1],
  kanopi: { st: [[2.6, .06, 2.52], [3.1, .3, 2.88], [3.8, .38, 3.08], [4.7, .34, 3.0], [5.8, .16, 2.68]], depan: 3.4, kursi: [[4.3]], jeruji: [1.0] },
  sayap: { st: [[.6, 4.9, 4.7, 1.62, .32], [2.3, 6.6, 3.55, 1.6, .24], [5.5, 9.85, 1.85, 1.57, .1], [5.91, 10.4, 1.15, 1.56, .05]], garis: [[1.1, .78, 3.0, .76], [3.1, .76, 5.4, .74], [1.0, .12, 5.6, .12]], pagar: [[3.95, .02, .55, .1]] },
  sirip: [{ st: [[2.45, 9.3, 4.0, 0, .25], [2.9, 10.1, 3.15, 0, .2], [4.7, 11.9, 1.75, 0, .1], [4.95, 12.25, 1.2, 0, .05]], kemudi: [2.75, 3.9, .55] }],
  ekor: { st: [[.5, 11.35, 2.0, 1.55, .13], [2.6, 13.35, .95, 1.55, .06], [2.75, 13.55, .6, 1.55, .03]], sPoros: 12.7 },
  nosel: { s: 13.3, z: 2.0, R: .54, L: .9, R2: .47, kelopak: 14 },
  roda: { depan: [3.3, .25, .14, 2, 1.35], utama: [1.88, 8.1, .42, .22, 1] },
  pitot: [0, 1.42, .5, 1.5],
  muatan: [['tangki', 2.75, { R: .33, L: 4.6, w: '#b3b6b2', ts: .3, sirip: 2 }], ['mk82', 1.75, { ts: .22 }], ['napalm', 4.1, { ts: .22 }]],
  antena: [[6.8, .3]],
}, (K, J) => { K.ulang('moncong', bola(.035, .3, .035, 0, 0, 0, 6), [[.42, 2.3, 1.22], [-.42, 2.3, 1.22], [.3, 2.35, 1.17], [-.3, 2.35, 1.17]], HITAM); K.add('pipa_isi', pipa([[2.9, 6.9, 1.5], [2.9, 6.2, 1.36], [2.9, 4.6, 1.36]], .035), J.B.bawah); K.add('pipa_isi_kaki', kotak(.03, .3, .22, 2.9, 7.2, 1.52), J.B.bawah); });

/* Ciri: "peluru bersayap": badan sangat panjang ramping, sayap trapesium mungil menukik ke bawah, ekor T, tangki di ujung sayap. P 16,66 × L 6,63 (tanpa tangki ujung) × T 4,09 */
jet('jet-peluru-58', ['Jet peluru bersayap mungil', G2, 'F-104G', 1958, [7.3, 16.66, 4.09]], {
  cat: { atas: '#6e7670', bawah: '#b0b6b8', sirip: '#6e7670', radom: '#c4c6bf', garis: '#494f4a' }, kamo: { warna: ['#5a6450'], n: [6], r: [1.4], lebar: 3.2, benih: 17 }, panjang: 16.3,
  badan: [[0, .012, .012, .012, 1.62], [.3, .07, .07, .07, 1.62], [1.4, .24, .24, .24, 1.62], [2.8, .4, .4, .4, 1.63], [4.4, .47, .5, .48, 1.65], [6.4, .5, .52, .5, 1.66], [9, .56, .56, .55, 1.68], [11.5, .58, .58, .57, 1.7], [13.8, .53, .54, .53, 1.72], [15.4, .45, .45, .45, 1.74]],
  radom: 1.7, panel: [2.5, 6.4, 8.3, 10, 11.8, 13.6], pitot: [0, 1.62, .03, .25],
  kanopi: { st: [[3.2, .05, 2.1], [3.7, .25, 2.42], [4.4, .33, 2.62], [5.2, .32, 2.6], [6.1, .16, 2.3]], depan: 3.95, buka: 'samping', kursi: [[4.95]], jeruji: [1.05] },
  mulut: [{ x: .5, st: [[6.05, .34, .4, .4, 1.68], [7.2, .4, .45, .46, 1.68], [9, .38, .44, .46, 1.68], [11.5, .16, .3, .3, 1.7]], miring: [0, 12], geser: .08, tebal: .02, dalam: .8, kerucut: [.55, 5.8, .26, .85, 1.68] }],
  sayap: { st: [[.45, 7.75, 4.1, 1.66, .14], [.85, 8.1, 3.7, 1.6, .13], [3.24, 9.15, 1.9, 1.18, .06]], garis: [[1.0, .78, 2.0, .78], [2.1, .78, 3.1, .78], [1.0, .14, 3.1, .14]], rusuk: [2.05], lampu: 0 },
  sirip: [{ st: [[2.1, 11.6, 4.1, 0, .22], [2.5, 12.9, 3.0, 0, .17], [3.95, 14.75, 1.7, 0, .09]], kemudi: [2.5, 3.6, .5] }, { id: 'perut', st: [[.72, 13.2, .9, 0, .04], [1.2, 12.6, 1.9, 0, .05]] }],
  lain: [{ id: 'gandaran', seg: 12, st: [[14.6, .02, .02, .02, 4.0], [14.95, .08, .08, .08, 4.0], [16.0, .08, .08, .08, 4.0], [16.55, .02, .02, .02, 4.0]], warna: 'sirip' }],
  ekor: { st: [[.05, 14.75, 1.75, 4.0, .1], [1.82, 15.55, .75, 4.0, .04]], sPoros: 15.6 },
  nosel: { s: 15.3, z: 1.74, R: .45, L: .75, R2: .4, kelopak: 14 },
  roda: { depan: [4.4, .24, .13, 1, 1.35], utama: [1.35, 8.75, .34, .18, 1, 1.4], miring: .8 },
  muatan: [['tangki', 3.42, { pusat: 1, ujung: 1, R: .24, L: 4.6, s: 7.3, w: '#b0b6b8', sirip: 2 }], ['aim9b', 2.1, { ts: .18 }], ['nuklir', 0, { s: 7.6, ts: .1, R: .22 }]],
  antena: [[7.4, .24]],
}, (K, J) => K.add('lubang_gatling', bola(.06, .5, .1, -.44, 5.0, 1.42, 10), HITAM));

/* Ciri: penerobos besar berhidung panjang, mulut udara menyerong ke depan di pangkal sayap, sayap kecil 45°, sirip tinggi bermulut udara di pangkalnya, sirip perut. P 19,6 × L 10,65 × T 5,99 */
jet('jet-penerobos-61', ['Jet penerobos pembawa bom', G2, 'F-105D', 1961, [10.65, 19.6, 5.99]], {
  cat: { atas: '#8c8464', bawah: '#b3b6b2', sirip: '#8c8464', radom: '#33373a', kilap: [.7, .08], garis: '#4d4b40' }, kamo: { warna: ['#5b6650', '#434e40'], n: [6, 5], r: [1.8, 1.6], lebar: 5, benih: 7 }, panjang: 19.2,
  badan: [[0, .012, .012, .012, 2.3], [.3, .1, .1, .1, 2.3], [1.2, .32, .33, .33, 2.32], [2.8, .52, .55, .55, 2.36], [4.8, .62, .68, .68, 2.4], [7.5, .62, .76, .76, 2.42], [10.5, .58, .74, .76, 2.44], [13.5, .72, .78, .76, 2.46], [16, .7, .72, .7, 2.48], [18.0, .58, .58, .58, 2.5]],
  ruas: [[1.35, 'radom'], [16.9, 'atas'], [18, 'logam']], panel: [2.4, 6.8, 8.4, 11, 12.9, 14.8, 16.88], pitot: [0, 2.3, .04, .7],
  kanopi: { st: [[3.6, .06, 3.0], [4.1, .29, 3.32], [4.8, .37, 3.52], [5.6, .34, 3.48], [6.6, .17, 3.2]], depan: 4.4, kursi: [[5.3]], jeruji: [1.0] },
  mulut: [{ x: .98, st: [[6.4, .44, .23, .23, 2.38, 1.8], [8.0, .5, .27, .27, 2.38, 2.2], [9.6, .3, .2, .2, 2.38]], miring: [0, -46], geser: .55, tebal: .025, dalam: 1.3 }],
  sayap: { st: [[.55, 7.1, 5.3, 2.38, .3], [1.5, 8.0, 4.4, 2.36, .26], [4.95, 11.25, 2.1, 2.24, .1], [5.32, 11.75, 1.4, 2.23, .05]], garis: [[1.4, .8, 3.7, .77], [3.8, .77, 5.0, .75], [1.6, .12, 5.0, .12]], rusuk: [3.75] },
  sirip: [{ st: [[3.05, 12.7, 5.1, 0, .32], [3.6, 14.4, 3.7, 0, .26], [5.6, 16.4, 1.85, 0, .12], [5.99, 16.95, 1.05, 0, .05]], kemudi: [3.55, 5.0, .62] }, { id: 'perut', st: [[1.22, 14.9, 1.7, 0, .06], [1.85, 14.0, 3.0, 0, .08]] }],
  ekor: { st: [[.62, 14.75, 2.5, 2.2, .15], [2.5, 16.6, 1.2, 2.2, .06], [2.65, 16.85, .8, 2.2, .03]], sPoros: 16.3 },
  nosel: { s: 17.9, z: 2.5, R: .59, L: 1.2, R2: .54, kelopak: 4 },
  roda: { depan: [4.6, .28, .19, 1, 1.9], utama: [2.6, 10.8, .45, .25, 1], sisi: -1 },
  muatan: [['tangki', 2.0, { R: .35, L: 5.6, w: '#b3b6b2', ts: .3, s: 7.6, sirip: 2 }], ['mk82', 3.4, { ts: .24, n: 2 }], ['mk83', 0, { s: 7.2, ts: .16, n: 2 }], ['mk83', 0, { s: 10.4, ts: .16, n: 2 }]],
  antena: [[7.6, .3]],
}, (K, J) => { K.add('mulut_sirip', new Kulit([[12.55, .1, .12, .1, 3.3], [13.6, .13, .16, .15, 3.32], [15.5, .1, .12, .12, 3.35]], { seg: 12, n: 2 }).loft(), J.B.sirip); K.add('mulut_sirip_dalam', silinder(.085, .03, 0, 12.54, 3.3, 'y', 12), HITAM); K.add('lubang_gatling', bola(.06, .5, .1, -.44, 2.6, 2.6, 10), HITAM); });

/* Ciri: delta besar, badan "botol soda", mulut udara tinggi di belakang kokpit, sirip terpotong datar di ujung, tanpa ekor datar. P 21,55 × L 11,67 × T 6,18 */
jet('jet-pencegat-delta-59', ['Pencegat delta jarak jauh', G2, 'F-106A', 1959, [11.67, 21.55, 6.18]], {
  cat: { atas: '#8f989c', bawah: '#8f989c', sirip: '#8f989c', radom: '#33373a' }, panjang: 20.7,
  badan: [[0, .012, .012, .012, 2.35], [.35, .1, .1, .1, 2.35], [1.6, .34, .33, .33, 2.36], [3.4, .55, .54, .56, 2.38], [5.6, .66, .7, .72, 2.42], [8.5, .7, .82, .82, 2.45, 2.3], [12, .66, .8, .8, 2.47, 2.2], [15.5, .74, .78, .78, 2.5], [18.6, .64, .66, .66, 2.55], [19.7, .57, .58, .58, 2.57]],
  radom: 1.9, panel: [2.8, 7.2, 9.4, 11.6, 13.6, 15.8, 17.6], pitot: [0, 2.35, .04, .95],
  kanopi: { st: [[3.7, .06, 2.98], [4.3, .3, 3.32], [5.1, .37, 3.52], [6.0, .34, 3.5], [7.2, .2, 3.28]], depan: 4.6, kursi: [[5.55]], jeruji: [Math.PI / 2 - .001], bingkai: [6.5] },
  mulut: [{ x: .78, st: [[7.35, .3, .5, .46, 2.62, 3], [8.8, .34, .5, .5, 2.62, 3], [11, .3, .42, .46, 2.6, 2.4], [13.5, .08, .2, .2, 2.6]], miring: [0, 18], geser: .12, tebal: .025, dalam: 1.0, sekat: [.6, 7.05, .5, 2.62, .8] }],
  lain: [{ id: 'punuk', st: [[6.9, .2, .3, .2, 3.05], [9, .22, .32, .2, 3.08], [13, .18, .26, .2, 3.08], [18.5, .1, .14, .2, 3.05]], seg: 14 }],
  sayap: { st: [[.55, 7.6, 10.1, 1.95, .4], [5.55, 15.9, 1.75, 1.95, .07], [5.83, 16.7, .8, 1.95, .04]], gerakan: [1.0, 5.4, .75, 'elev'], garis: [[1.3, .1, 5.4, .13], [2.9, .87, 2.92, .99]], pagar: [[3.7, .0, .1, .12]], rusuk: [2.9] },
  sirip: [{ st: [[3.1, 12.9, 5.4, 0, .34], [6.18, 16.8, 1.75, 0, .1]], kemudi: [3.6, 5.6, .7] }],
  nosel: { s: 19.55, z: 2.57, R: .58, L: 1.15, R2: .5, warna: '#77706a' },
  roda: { depan: [5.0, .25, .15, 2, 1.9], utama: [2.35, 12.6, .45, .22, 1] },
  muatan: [['tangki', 1.95, { R: .33, L: 6.2, s: 9.6, ts: .16, sirip: 1 }], ['aim4', .22, { badan: 1, s: 8.4, z: 1.33, ts: .2 }]],
  antena: [[9.6, .3]], antenab: [[5.9, .22]],
}, (K, J) => { DUA.forEach(([s, n]) => K.add('pintu_rudal' + n, kotak(.02, 3.4, .36, s * .5, 10.0, 1.52, .01, [0, s * 14, 0]), J.B.atas)); });

/* Ciri: mulut udara di bawah hidung kecil, sayap tinggi yang bisa dimiringkan, badan panjang seperti buaya, rudal di sisi badan. P 16,53 × L 10,87 × T 4,8 */
jet('jet-buaya-57', ['Jet kapal induk sayap angkat', G2, 'F-8E Crusader', 1957, [10.87, 16.53, 4.8]], {
  cat: { atas: '#959da0', bawah: '#d2d4d0', sirip: '#959da0', radom: '#33373a' }, panjang: 16.4,
  badan: [[0, .012, .012, .012, 1.95], [.25, .09, .09, .09, 1.95], [.9, .27, .26, .3, 1.92], [1.8, .43, .42, .7, 1.86, 2, 2.4], [3.4, .56, .54, .84, 1.86, 2, 2.8], [5.4, .62, .66, .88, 1.88, 2.2, 3], [8, .64, .66, .88, 1.9, 2.4, 3], [11, .62, .64, .78, 1.92, 2.3, 2.5], [13.6, .56, .56, .62, 1.94], [15.0, .52, .52, .52, 1.95]],
  radom: .8, ruas: [[.8, 'radom'], [12.9, 'atas'], [15, 'logam']], panel: [2.6, 9.9, 11.5, 12.88, 14.1], pitot: [0, 1.95, .04, .35], belah: 1,
  kanopi: { st: [[2.0, .06, 2.38], [2.4, .27, 2.7], [3.0, .35, 2.9], [3.8, .33, 2.87], [4.7, .18, 2.6]], depan: 2.6, kursi: [[3.5]], jeruji: [1.0] },
  mulut: [{ st: [[.95, .33, .2, .3, 1.42, 2.6], [1.8, .44, .28, .36, 1.4, 2.6], [3.4, .5, .3, .38, 1.4, 2.8], [4.6, .4, .2, .2, 1.4]], miring: [10, 0], geser: .06, tebal: .025, dalam: .8, warna: 'bawah', seg: 22 }],
  lain: [{ id: 'punggung_sayap', st: [[5.4, .3, .1, .3, 2.45, 3], [6.4, .52, .32, .3, 2.42, 3.4], [9.2, .52, .3, .3, 2.4, 3.4], [10.2, .3, .1, .2, 2.4, 3]], seg: 20 }],
  sayap: { st: [[.3, 5.9, 4.4, 2.58, .28], [3.3, 8.85, 2.55, 2.42, .16], [3.32, 8.6, 2.8, 2.42, .16], [5.1, 10.2, 1.6, 2.32, .08], [5.43, 10.75, .85, 2.3, .04]], garis: [[.9, .8, 3.1, .77], [3.45, .78, 5.0, .75], [.8, .1, 5.1, .13], [3.42, .03, 3.44, .97]], rusuk: [] },
  sirip: [{ st: [[2.35, 9.6, 5.2, 0, .3], [2.85, 11.1, 3.8, 0, .24], [4.6, 13.55, 1.6, 0, .09], [4.8, 13.95, 1.05, 0, .04]], kemudi: [2.8, 3.95, .55] }, { id: 'perut', x: .42, warna: 'bawah', st: [[.88, 12.0, 1.1, .2, .04], [1.35, 11.4, 1.9, 0, .05]] }],
  ekor: { st: [[.5, 12.7, 2.2, 1.85, .13], [2.6, 14.9, 1.0, 1.95, .06], [2.75, 15.15, .6, 1.96, .03]], sPoros: 14.2 },
  nosel: { s: 14.9, z: 1.95, R: .52, L: .95, R2: .46, kelopak: 14 },
  roda: { depan: [3.2, .25, .14, 2, 1.2], utama: [1.3, 9.3, .33, .19, 1, 1.35], miring: .75 },
  muatan: [['aim9b', 1.0, { badan: 1, s: 3.9, z: 2.1, samping: .3 }], ['aim9b', 1.0, { badan: 1, s: 3.9, z: 1.62, samping: .3 }], ['mk82', 2.6, { ts: .26, n: 2 }]],
  antena: [[5.0, .25]],
}, (K, J) => { DUA.forEach(([s, n]) => K.ulang('moncong' + n, bola(.035, .22, .04, 0, 0, 0, 6), [[s * .54, 3.3, 1.55], [s * .57, 3.4, 1.7]], HITAM)); K.add('kait_ekor', pipa([[0, 12.6, 1.28], [0, 14.6, 1.15], [0, 14.85, 1.05]], .035), J.B.kaki); });

/* Ciri: mulut udara bundar berkerucut di hidung, dua mesin ditumpuk atas-bawah, sayap delta yang belakangnya terpotong masuk, tangki perut besar, rudal di sisi hidung. P 16,84 × L 10,62 × T 5,97 */
jet('jet-mesin-tumpuk-59', ['Pencegat dua mesin tumpuk', G2, 'Lightning F.6', 1959, [10.62, 16.84, 5.97]], {
  cat: { ...PERAK, radom: '#3b3f43' }, panjang: 15.9, geser: .3,
  badan: [[0, .47, .47, .47, 2.1], [.3, .53, .54, .54, 2.1], [1.6, .62, .68, .72, 2.12, 2.2], [3.4, .68, .86, .9, 2.14, 2.6], [5.5, .7, 1.0, .98, 2.14, 3], [8.5, .7, 1.02, 1.0, 2.16, 3], [11.5, .66, 1.0, .98, 2.2, 3], [13.8, .6, 1.02, 1.0, 2.24, 2.8], [15.2, .52, 1.0, 1.0, 2.26, 2.6]],
  hidung: { tebal: .025, dalam: .9, kerucut: [-.35, .27, .8] }, panel: [1.0, 5.6, 7.5, 9.4, 11.4, 13.2, 14.4], belah: 0,
  kanopi: { st: [[1.75, .07, 2.85], [2.2, .31, 3.2], [2.9, .4, 3.4], [3.8, .37, 3.38], [5.2, .2, 3.18]], depan: 2.65, kursi: [[3.5]], jeruji: [1.0], bingkai: [4.3] },
  sayap: { st: [[.6, 5.35, 6.1, 2.2, .3], [2.2, 8.15, 4.3, 2.16, .22], [2.5, 8.7, 3.3, 2.15, .18], [4.95, 12.6, 1.95, 2.09, .09], [5.31, 13.5, .85, 2.08, .04]], garis: [[.9, .8, 2.15, .82], [2.6, .8, 4.9, .74], [1.0, .08, 5.0, .12]], rusuk: [2.45], pagar: [[4.3, 0, .12, .1]] },
  sirip: [{ st: [[3.05, 10.4, 4.4, 0, .28], [3.6, 11.4, 3.6, 0, .22], [5.75, 13.45, 1.95, 0, .1], [5.97, 13.9, 1.35, 0, .05]], kemudi: [3.4, 5.3, .5] }],
  ekor: { st: [[.55, 12.35, 2.3, 1.75, .14], [2.1, 14.7, 1.0, 1.75, .06], [2.25, 15.1, .5, 1.75, .03]], sPoros: 14.0 },
  lain: [{ id: 'perut', st: [[3.6, .1, .3, .1, 1.35], [4.6, .5, .3, .3, 1.32, 2.4], [7, .6, .3, .36, 1.3, 2.4], [9.4, .52, .3, .32, 1.32, 2.4], [11.2, .1, .3, .1, 1.35]], warna: 'atas', panel: [5.6, 8.2] }],
  nosel: [{ s: 15.1, z: 2.76, R: .48, L: .8, R2: .42, id: 'a' }, { s: 15.1, z: 1.76, R: .48, L: .8, R2: .42, id: 'b' }],
  roda: { depan: [2.7, .26, .13, 1, 1.5], utama: [2.6, 9.0, .42, .16, 1], sisi: 1 },
  pitot: [0, 1.66, .5, 1.2],
  muatan: [['firestreak', 1.08, { badan: 1, s: 2.9, z: 1.85, samping: .4 }]],
  antena: [[6.8, .26]],
}, (K, J) => DUA.forEach(([s, n]) => {   // tangki feri di ATAS sayap, tanda pengenalnya
  K.add('tiang_atas' + n, `extrude2d([(8.3,2.2),(10.1,2.2),(9.9,2.72),(8.6,2.72)], z0=-.05, z1=.05) | rot(90,0,90) | move(${f(s * 2.6)},0,0)`, J.B.bawah);
  senjata(K, 'r_tangki1' + n, 'tangki', s * 2.6, 7.0, 2.98, { R: .32, L: 4.6, w: '#aeb3b6', sirip: 1 });
}));

/* Ciri: delta murni tanpa ekor datar, badan tawon, mulut udara setengah lingkaran berkerucut, hidung kerucut ramping. P 15,03 × L 8,22 × T 4,5 */
{
  const Z = 1.8;
  jet('jet-delta-61', ['Jet delta 1961', G2, 'Mirage IIIE', 1961, [8.22, 15.03, 4.5]], {
    cat: { atas: '#8f8a6a', bawah: '#a9b4b9', sirip: '#8f8a6a', radom: '#33373a', kilap: [.7, .08], garis: '#5a5746' }, kamo: { warna: ['#5e6a50'], n: [5], r: [1.5], lebar: 4, benih: 14 }, panjang: 14.4,
    badan: [[0, .012, .012, .012, Z - .02], [.3, .07, .07, .07, Z - .02], [1.3, .24, .23, .24, Z - .01], [2.7, .41, .41, .45, Z], [4.4, .5, .52, .56, Z], [6.2, .58, .54, .58, Z], [8.6, .6, .55, .58, Z], [11, .56, .54, .55, Z], [13.2, .47, .47, .47, Z]],
    radom: 1.55, panel: [2.2, 6.6, 8.2, 9.8, 11.4, 12.6], pitot: [0, Z - .02, .03, .65],
    kanopi: { st: [[3.0, .05, Z + .43], [3.5, .26, Z + .72], [4.1, .33, Z + .89], [4.8, .31, Z + .88], [5.8, .15, Z + .62]], depan: 3.75, kursi: [[4.55]], jeruji: [1.05] },
    mulut: [{ x: .5, st: [[5.0, .3, .45, .45, Z - .03], [6.2, .36, .48, .5, Z - .03], [8.2, .26, .4, .44, Z], [9.8, .08, .2, .2, Z]], miring: [0, 14], geser: .08, tebal: .02, dalam: .8, kerucut: [.54, 4.8, .22, .75, Z - .03] }],
    lain: [{ id: 'punuk', st: [[5.5, .14, .3, .2, Z + .3], [7, .17, .3, .2, Z + .36], [10, .13, .2, .2, Z + .4], [12.4, .06, .1, .2, Z + .38]], seg: 12 }],
    sayap: { st: [[.5, 5.85, 6.55, Z - .3, .26], [4.11, 12.0, .65, Z - .3, .03]], gerakan: [.8, 3.8, .55, 'elev'], garis: [[1.0, .09, 3.8, .12], [2.3, .9, 2.32, .99]], rusuk: [2.3], pagar: [[2.75, .0, .06, .1]] },
    sirip: [{ st: [[Z + .45, 8.7, 4.4, 0, .2], [Z + .9, 9.9, 3.4, 0, .16], [4.5, 12.4, 1.1, 0, .05]], kemudi: [Z + .75, Z + 2.2, .6] }],
    nosel: { s: 13.1, z: Z, R: .48, L: 1.1, R2: .4 },
    roda: { depan: [4.35, .23, .13, 1, 1.4], utama: [1.57, 9.1, .38, .18, 1] },
    muatan: [['aim9b', 3.3, { ts: .14 }], ['tangki', 2.05, { R: .27, L: 4.4, s: 7.4, w: '#a9b4b9', ts: .2 }], ['r530', 0, { s: 7.2, ts: .16 }]],
    antena: [[7.6, .24]], antenab: [[4.2, .2]],
  });
}

/* Ciri: delta ganda (pangkal lebar lalu ujung tersapu lebih landai), mulut udara lonjong di pangkal sayap, tanpa ekor datar. P 15,35 × L 9,42 × T 3,89 */
jet('jet-delta-ganda-60', ['Jet delta ganda', G2, 'Saab J 35F Draken', 1960, [9.42, 15.35, 3.89]], {
  cat: { atas: '#5c6e64', bawah: '#97a3a8', sirip: '#5c6e64', radom: '#33373a', garis: '#3c4842' }, kamo: { warna: ['#46546a'], n: [6], r: [1.6], lebar: 4.6, benih: 6 }, panjang: 15,
  badan: [[0, .012, .012, .012, 1.72], [.3, .09, .09, .09, 1.72], [1.3, .31, .31, .31, 1.72], [2.8, .5, .5, .5, 1.72], [4.6, .6, .6, .58, 1.72], [7, .64, .64, .6, 1.72], [9.5, .62, .62, .6, 1.72], [12, .56, .56, .55, 1.74], [13.7, .5, .5, .5, 1.76]],
  radom: 1.45, panel: [2.2, 6.4, 8, 9.8, 11.4, 12.8], pitot: [0, 1.72, .03, .5],
  kanopi: { st: [[2.6, .06, 2.17], [3.1, .3, 2.5], [3.7, .37, 2.68], [4.5, .35, 2.66], [5.6, .2, 2.44]], depan: 3.35, kursi: [[4.2]], jeruji: [1.05], bingkai: [4.95] },
  mulut: [{ x: .86, st: [[4.1, .3, .3, .3, 1.68, 2.1], [5.4, .44, .33, .33, 1.68, 2.2], [7.5, .5, .28, .3, 1.68, 2.2], [10, .4, .16, .2, 1.68]], miring: [0, 16], geser: .08, tebal: .022, dalam: .8 }],
  sayap: { st: [[.5, 4.6, 8.8, 1.62, .52], [1.15, 5.0, 8.3, 1.62, .46], [2.55, 9.0, 4.45, 1.6, .24], [2.9, 9.5, 3.95, 1.59, .2], [4.5, 11.3, 1.65, 1.56, .06], [4.71, 11.75, 1.0, 1.55, .03]], gerakan: [1.2, 4.35, .62, 'elev'], garis: [[1.4, .07, 2.5, .08], [3.0, .12, 4.4, .14], [2.6, .84, 2.62, .99]], rusuk: [2.6] },
  sirip: [{ st: [[2.2, 9.2, 4.7, 0, .28], [2.6, 10.6, 3.2, 0, .2], [3.7, 12.6, 1.45, 0, .09], [3.89, 13.0, .85, 0, .04]], kemudi: [2.55, 3.4, .5] }],
  nosel: { s: 13.6, z: 1.76, R: .51, L: 1.1, R2: .43 },
  roda: { depan: [4.0, .25, .14, 1, 1.35], utama: [1.35, 8.75, .37, .19, 1] },
  muatan: [['aim4', 3.0, { ts: .16, w: '#c9ccc6' }], ['aim9b', .42, { badan: 1, s: 7.4, ts: .14 }], ['tangki', .42, { badan: 1, R: .24, L: 3.6, s: 9.3, ts: .12, w: '#97a3a8' }]],
  antena: [[7.0, .22]],
}, (K, J) => DUA.forEach(([s, n]) => { K.add('roda_ekor' + n, silinder(.09, .07, s * .22, 12.9, .82, 'x', 14), HITAM); K.add('roda_ekor_kaki' + n, kotak(.04, .08, .42, s * .22 + s * .055, 12.85, 1.05), J.B.kaki); }));

/* Ciri: hidung bolong bersekat, dua mesin berdampingan, sayap tersapu tajam 55° berpagar tinggi, meriam di pangkal sayap. P 14,64 (dengan pitot) × L 9,0 × T 3,88 */
jet('jet-hidung-bolong-55', ['Jet hidung bolong dua mesin', G2, 'MiG-19S', 1955, [9, 14.64, 3.88]], {
  cat: { ...PERAK }, panjang: 12.5, geser: .9,
  badan: [[0, .4, .42, .42, 1.58], [.4, .5, .52, .52, 1.58], [1.4, .62, .64, .64, 1.6], [3, .7, .72, .7, 1.62], [5, .74, .74, .7, 1.64], [7.4, .84, .7, .66, 1.65, 2.3], [9.6, .86, .58, .56, 1.67, 2.6], [11.4, .8, .46, .46, 1.7, 2.8]],
  hidung: { tebal: .03, sekat: .09 }, panel: [.38, 1.5, 5.4, 6.8, 8.4, 9.8],
  kanopi: { st: [[2.2, .06, 2.32], [2.6, .28, 2.62], [3.1, .34, 2.8], [3.8, .33, 2.79], [4.9, .17, 2.5]], depan: 2.9, buka: 'geser', kursi: [[3.55]], bingkai: [4.2] },
  sayap: { st: [[.6, 3.9, 4.1, 1.6, .28], [4.3, 9.15, 1.75, 1.45, .09], [4.5, 9.6, 1.05, 1.44, .04]], pagar: [[2.35, .08, 1, .22]], garis: [[1.0, .8, 2.25, .78], [2.5, .77, 4.2, .74], [.9, .1, 4.3, .12]], rusuk: [] },
  sirip: [{ st: [[2.2, 7.3, 4.0, 0, .24], [2.6, 8.5, 2.95, 0, .19], [3.7, 10.3, 1.5, 0, .09], [3.88, 10.7, .9, 0, .04]], kemudi: [2.55, 3.5, .45] }, { id: 'perut', st: [[.95, 9.6, 1.2, 0, .04], [1.25, 9.1, 1.9, 0, .05]] }],
  ekor: { st: [[.7, 9.75, 1.75, 1.75, .12], [2.45, 11.9, .75, 1.75, .05], [2.58, 12.1, .4, 1.75, .03]], sPoros: 11.3 },
  nosel: [{ x: .41, s: 11.3, z: 1.7, R: .4, L: .6, R2: .35, kelopak: 12 }],
  roda: { depan: [1.9, .26, .13, 1, 1.15], utama: [2.05, 6.3, .36, .18], sisi: -1 },
  pitot: [0, 1.28, .5, 2.8],
  muatan: [['tangki', 2.75, { R: .26, L: 3.6, w: '#aeb3b6', ts: .16, sirip: 1 }], ['ub32', 1.55, { R: .16, L: 1.5, ts: .14 }]],
  antena: [[5.6, .28]],
}, (K, J) => { DUA.forEach(([s, n]) => { K.add('meriam_sayap' + n, silinder(.03, 1.5, s * .98, 3.95, 1.58, 'y', 10), HITAM); K.add('selongsong' + n, new Kulit([[4.1, .05, .05, .05, 1.58], [4.7, .08, .09, .09, 1.58], [5.6, .02, .02, .02, 1.58]], { seg: 10, n: 2, xc: s * .98 }).loft(), J.B.atas); }); K.add('meriam_hidung', silinder(.028, 1.2, .34, .95, 1.06, 'y', 10), HITAM); });

/* Ciri: badan silinder besar berhidung bolong berkerucut kecil, sayap tersapu 62° berpagar dua, dua pipa saluran di punggung, dua pitot di hidung. P 18,0 (dengan pitot) × L 9,31 × T 4,99 */
jet('jet-serang-pipa-59', ['Jet serang badan pipa', G2, 'Su-7BKL', 1959, [9.31, 18, 4.99]], {
  cat: { atas: '#8b8463', bawah: '#a4b3bb', sirip: '#8b8463', kilap: [.7, .08], garis: '#55523f' }, kamo: { warna: ['#5f6a4d'], n: [7], r: [1.7], lebar: 4.6, benih: 13 }, panjang: 16.4, geser: .7,
  badan: [[0, .5, .5, .5, 2.0], [.5, .57, .57, .57, 2.0], [1.8, .67, .68, .68, 2.0], [4, .74, .77, .75, 2.0], [7, .77, .78, .77, 2.0], [10, .77, .78, .77, 2.0], [12.8, .73, .73, .73, 2.0], [15.2, .6, .6, .6, 2.0]],
  hidung: { tebal: .025, dalam: 1, kerucut: [-.2, .24, .75, '#3f6b57'] }, panel: [.5, 2, 6.4, 8, 9.8, 11.6, 13.4],
  kanopi: { st: [[2.9, .06, 2.78], [3.3, .28, 3.08], [3.9, .35, 3.27], [4.6, .33, 3.24], [5.7, .18, 2.92]], depan: 3.65, buka: 'geser', kursi: [[4.35]], jeruji: [1.05] },
  lain: [{ id: 'pipa_punggung', x: .24, st: [[5.3, .05, .05, .05, 2.74], [6, .09, .1, .1, 2.74], [11.5, .09, .1, .1, 2.74], [12.4, .03, .04, .04, 2.72]], seg: 10, n: 1 }],
  sayap: { st: [[.6, 5.4, 5.7, 1.85, .34], [2.0, 8.0, 3.75, 1.8, .26], [4.4, 12.2, 1.85, 1.68, .1], [4.655, 12.75, 1.05, 1.67, .04]], pagar: [[2.6, .02, .85, .2], [4.35, .0, .5, .16]], garis: [[.95, .8, 2.5, .78], [2.8, .78, 4.2, .74]], rusuk: [] },
  sirip: [{ st: [[2.65, 10.6, 4.4, 0, .28], [3.1, 11.7, 3.3, 0, .22], [4.8, 13.9, 1.65, 0, .1], [4.99, 14.3, 1.1, 0, .05]], kemudi: [2.95, 4.5, .55] }],
  ekor: { st: [[.6, 12.75, 2.3, 1.95, .14], [2.2, 14.95, 1.1, 1.95, .06], [2.35, 15.2, .7, 1.95, .03]], sPoros: 14.4 },
  nosel: { s: 15.1, z: 2.0, R: .6, L: .6, R2: .54 },
  roda: { depan: [2.6, .29, .16, 1, 1.45], utama: [1.95, 8.5, .44, .22], sisi: -1 },
  pitot: [[.2, 2.6, .5, 2.1], [-.2, 2.6, .5, 1.3]],
  muatan: [['ub32', 2.95, { ts: .2 }], ['fab500', 1.35, { ts: .2 }], ['tangki', .4, { badan: 1, R: .3, L: 4.2, s: 6.2, w: '#a4b3bb', ts: .12, sirip: 1 }]],
  antena: [[6.4, .3]], antenab: [[4.6, .2]],
}, (K, J) => { DUA.forEach(([s, n]) => { K.add('meriam_sayap' + n, silinder(.03, .7, s * .86, 6.0, 1.86, 'y', 10), HITAM); K.add('gandaran' + n, new Kulit([[13.9, .01, .01, .01, 1.95], [14.6, .05, .05, .05, 1.95], [15.6, .04, .04, .04, 1.95]], { seg: 10, n: 2, xc: s * 2.3 }).loft(), J.B.atas); }); });

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-jet.mjs', ASET);
