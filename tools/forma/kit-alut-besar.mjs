// Kit alutsista: pesawat besar. Berkas ini = keluarga bentuk (badan, sayap, mesin, kaki roda, ruang muat, kokpit) + pengebom jet.
// Lanjutannya: kit-alut-besar-2.mjs (angkut), kit-alut-besar-3.mjs (khusus), kit-alut-drone.mjs (tanpa awak); semuanya mengimpor alat dari sini.
// Pakai: node tools/forma/kit-alut-besar.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci>
// Koordinat: x kanan, y ke belakang (HIDUNG di −y), z atas, meter. DATA.poros memakai koordinat engine (x, z, −y).
import {
  Rakit, badan, penampang, loftY, sayap, sirip, baling, airfoil, kotak, silinder, bola, pipa, bubut, bubutY, prismaX, prismaY, prismaZ, loftX, deret, lingkar, DUA, pts2, P, f, rudal,
  CAT, HITAM, BENING, KARET, KROM, KACA, KANVAS, KULIT, BESI, LAMPU, LAMPU_MERAH, M, hex, tulis,
} from './alat-perang.mjs';

/* =====================================================================================================
   A. BAHAN & ALAT KECIL
   ===================================================================================================== */
export const LAMPU_HIJAU = M('skyglass', hex('#2c9a57'), .3), GELAP = CAT('#2b2d30', .7), LOGAM = CAT('#a9adad', .42, .45), PUTIH = CAT('#d9dad4', .55), ABU = CAT('#8d979e', .62, .12), ABU2 = CAT('#737d85', .62, .12), GARIS = CAT('#4c5257', .7), PANAS = CAT('#4b4a48', .45, .5);
const RAD = Math.PI / 180, lerp = (a, b, t) => a + (b - a) * t;
export const satukan = d => d.reduce((a, b) => `${a} | add(${b})`);
export const kurangi = (dasar, d) => [dasar, ...d.filter(Boolean).map(b => `cut(${b})`)].join(' | ');
/** profil bubut berongga (cincin): titik pertama diulang supaya tidak ditutup ke sumbu */
export const cincinY = (p, x, y, z, seg) => bubutY([...p, p[0]], x, y, z, seg);
const luasPoli = p => p.reduce((a, q, i) => a + q[0] * p[(i + 1) % p.length][1] - p[(i + 1) % p.length][0] * q[1], 0);
export const ccw = p => (luasPoli(p) < 0 ? p.slice().reverse() : p);
/** bercak kamuflase: poligon tak beraturan di sekitar (cx,cy) */
export const bercak = (cx, cy, rx, ry, benih = 1, n = 14) => Array.from({ length: n }, (_, i) => {
  const a = (i / n) * 2 * Math.PI, g = .78 + .22 * Math.sin(a * 3 + benih * 1.7) + .16 * Math.sin(a * 2 - benih * 2.3);
  return [cx + rx * g * Math.cos(a), cy + ry * g * Math.sin(a)];
});

/** Rakit pesawat: menyimpan poros, gerak, dan titik duduk ke DATA asetnya sambil membangun bentuk */
export class Pesawat extends Rakit {
  constructor(kunci, D) { super(kunci); this.D = D; }
  /** daftar part gerak r_<id>_*: poros di koordinat Sculta (x,y,z); gerak = [sumbu engine, dari, sampai] */
  part(id, [x, y, z], gerak, anak) { this.D.poros[id] = [f(x), f(z), f(-y)]; if (gerak) this.D.gerak[id] = gerak; if (anak) this.D.anak[id] = anak; }
  duduk(x, y, z, peran = 'pilot', o = {}, ry = 0) { (this.D.titik.duduk ||= []).push([f(x), f(z), f(-y), ry, peran, { lantai: .42, maju: .5, ...o }]); }
}
/** pembuat pendaftar aset: aset(kunci, data, (K, D) => { … }) mengisi DATA dan ASET sekaligus */
export const pendaftar = (ASET, DATA) => (kunci, data, buat) => {
  const D = DATA[kunci] = { halus: 30, kotor: 0, poros: {}, anak: {}, gerak: {}, titik: {}, ...data }, K = new Pesawat(kunci, D);
  buat(K, D);
  const baris = K.baris;
  ASET[kunci] = () => baris;
};

/* =====================================================================================================
   B. BADAN PESAWAT
   ===================================================================================================== */
/** baris rapat [y,a,ta,tb,zc,ea,eb]: interpolasi yang sama persis dengan badan() di alat-perang */
function rapat(st, n) {
  const L = st.map(s => [s[0], s[1], s[2], s[3] ?? s[2], s[4] ?? 0, s[5] ?? 2, s[6] ?? s[5] ?? 2]), Y = L.map(s => s[0]);
  const iris = L.slice(1).map((s, i) => s.map((v, j) => (v - L[i][j]) / (s[0] - L[i][0])));
  const g = L.map((s, i) => s.map((_, j) => { const a = iris[i - 1]?.[j], b = iris[i]?.[j]; return a === undefined ? b : b === undefined ? a : a * b <= 0 ? 0 : (2 * a * b) / (a + b); }));
  const R = [];
  for (let i = 0; i < L.length - 1; i++) {
    const h = Y[i + 1] - Y[i], datar = L[i].slice(1).every((v, j) => Math.abs(v - L[i + 1][j + 1]) < 1e-6), m = datar ? 1 : n;   // ruas lurus tidak perlu dibagi
    for (let k = 0; k < m; k++) { const t = k / m, t2 = t * t, t3 = t2 * t; R.push(L[i].map((v, j) => (2 * t3 - 3 * t2 + 1) * v + (t3 - 2 * t2 + t) * h * g[i][j] + (-2 * t3 + 3 * t2) * L[i + 1][j] + (t3 - t2) * h * g[i + 1][j])); }
  }
  R.push(L.at(-1));
  return R;
}
/** Badan pesawat dari stasiun badan(); tahu letak kulitnya sendiri, jadi jendela, garis, pintu, dan ruang bisa ditempel tepat. */
export class Tubuh {
  constructor(K, st, { seg = 32, n = 4, nama = 'badan' } = {}) {
    this.K = K; this.st = st; this.seg = seg; this.nama = nama; this.R = rapat(st, n); this.lubang = []; this.y0 = st[0][0]; this.y1 = st.at(-1)[0];
  }
  v(y) {
    const R = this.R; if (y <= R[0][0]) return [y, ...R[0].slice(1)]; if (y >= R.at(-1)[0]) return [y, ...R.at(-1).slice(1)];
    const i = R.findIndex(r => r[0] > y), a = R[i - 1], b = R[i], t = (y - a[0]) / (b[0] - a[0]);
    return a.map((q, j) => lerp(q, b[j], t));
  }
  /** setengah lebar kulit di ketinggian z */
  x(y, z) { const [, a, ta, tb, zc, ea, eb] = this.v(y), atas = z >= zc, e = atas ? ea : eb, u = Math.min(1, Math.abs(z - zc) / (atas ? ta : tb)); return a * (1 - u ** e) ** (1 / e); }
  /** ketinggian kulit atas (s=1) / bawah (s=−1) di x */
  z(y, x = 0, s = 1) { const [, a, ta, tb, zc, ea, eb] = this.v(y), e = s > 0 ? ea : eb, u = Math.min(1, Math.abs(x) / a); return zc + s * (s > 0 ? ta : tb) * (1 - u ** e) ** (1 / e); }
  /** kemiringan normal di sisi (derajat dari mendatar) */
  miring(y, z) { const d = .05, x1 = this.x(y, z - d), x2 = this.x(y, z + d); return Math.atan2(x1 - x2, 2 * d) / RAD; }
  /** baris terpotong y0…y1, disusutkan d ke dalam (d < 0 = melebar) */
  baris(y0, y1, d = 0) {
    const L = [this.v(y0), ...this.R.filter(r => r[0] > y0 + .015 && r[0] < y1 - .015), this.v(y1)];
    return L.map(([y, a, ta, tb, zc, ea, eb]) => [y, a - d, ta - d, tb - d, zc, ea, eb]).filter(r => d <= 0 || (r[1] > d * .6 && r[2] > d * .6 && r[3] > d * .6));
  }
  loft(L, seg = this.seg) { return loftY(L.map(([y, a, ta, tb, zc, ea, eb]) => [y, penampang(Math.max(a, .004), Math.max(ta, .004), Math.max(tb, .004), zc, ea, eb, seg)])); }
  padat(y0 = this.y0, y1 = this.y1, d = 0) { return this.loft(this.baris(y0, y1, d)); }
  /** kulit tipis: dari `luar` meter di luar permukaan sampai `tebal` ke dalam; ujungnya terbuka */
  kulit(y0, y1, luar = .006, tebal = .03) {
    const D = this.baris(y0, y1, tebal), a = D[0], b = D.at(-1);
    return `${this.padat(y0, y1, -luar)} | cut(${this.loft([[a[0] - .05, ...a.slice(1)], ...D.slice(1, -1), [b[0] + .05, ...b.slice(1)]])})`;
  }
  /** cincin garis panel / rusuk pada tiap y */
  cincin(nama, ys, { lebar = .03, luar = .006, tebal = .03, bahan = GARIS } = {}) {
    ys.forEach((y, i) => { const r = this.v(y), o = q => [q, ...r.slice(1, 4).map(v => v + luar), ...r.slice(4)], d = q => [q, ...r.slice(1, 4).map(v => v - tebal), ...r.slice(4)];
      this.K.add(`${nama}${i}`, `${this.loft([o(y - lebar / 2), o(y + lebar / 2)])} | cut(${this.loft([d(y - lebar), d(y + lebar)])})`, bahan); });
  }
  /** garis panel memanjang di ketinggian z (kedua sisi) */
  jalur(nama, y0, y1, z, { bahan = GARIS, r = .012, n = 7 } = {}) { DUA.forEach(([s, q]) => this.K.add(`${nama}_${q}`, pipa(deret(y0, y1, n).map(y => [s * (this.x(y, z) - r * .35), y, z]), r), bahan)); }
  /** jendela kabin kecil berderet di kedua sisi (atau sisi tertentu) */
  jendela(nama, ys, z, { w = .13, h = .17, sisi = DUA, bahan = KACA } = {}) {
    const T = [], R = []; sisi.forEach(([s]) => ys.forEach(y => { T.push([s * (this.x(y, z) - .004), y, z]); R.push([0, -s * this.miring(y, z), 0]); }));
    this.K.ulang(nama, `sphere(1,segs=10) | scale${P(.022, w, h)}`, T, bahan, R);
    this.K.ulang(`${nama}_bingkai`, `sphere(1,segs=10) | scale${P(.014, w * 1.25, h * 1.2)}`, T, GARIS, R);
  }
  /** garis pintu (bingkai tipis pada kulit) + gagang + engsel */
  pintu(nama, s, y, z, w, h, { bahan = GARIS, t = .04 } = {}) {
    const luar = kotak(4, w, h, s * 2.02, y, z), dalam = kotak(5, w - 2 * t, h - 2 * t, s * 2.02, y, z);
    this.K.add(nama, `${this.kulit(y - w / 2 - .1, y + w / 2 + .1, .008, .02)} | intersect(${luar}) | cut(${dalam})`, bahan);
    this.K.add(`${nama}_gagang`, kotak(.04, .16, .05, s * (this.x(y, z) + .012), y + w * .3, z), GELAP);
  }
  /** potongan warna pada kulit: daftar bentuk pemotong */
  warna(nama, y0, y1, bentuk, bahan, luar = .007) { this.K.add(nama, `${this.kulit(y0, y1, luar, .02)} | intersect(${satukan([].concat(bentuk))})`, bahan); }
  /** bangun kulit utama. warna = [[nama, bentukWilayah, bahan], …] membelah kulit (bukan menempel); part = [[id, nama, wilayah, bahan], …] dipisah jadi r_<id>_* */
  buat(bahan, { warna = [], part = [], y0 = this.y0, y1 = this.y1 } = {}) {
    const K = this.K; K.temp(`${this.nama}0`, kurangi(this.padat(y0, y1), this.lubang)); let kini = `_${this.nama}0`, i = 0;
    for (const [n, w, b] of [...part.map(([id, n, w, b]) => [`r_${id}_${n}`, w, b || bahan]), ...warna]) { K.add(n, `${kini} | intersect(${w})`, b); K.temp(`${this.nama}${++i}`, `${kini} | cut(${w})`); kini = `_${this.nama}${i}`; }
    K.add(this.nama, kini, bahan);
  }
}
/** wilayah y0…y1 penuh / di bawah z / di atas z */
export const ANTARA = (y0, y1) => kotak(60, y1 - y0, 60, 0, (y0 + y1) / 2, 0);
export const BAWAH = z => kotak(60, 200, 40, 0, 0, z - 20);
export const ATAS = z => kotak(60, 200, 40, 0, 0, z + 20);

/* =====================================================================================================
   C. KOKPIT, KACA, KANOPI
   ===================================================================================================== */
/** baji jendela: sektor sudut a0…a1 (0 = lurus depan, 90 = kanan) dari titik (0,yc), tinggi z0…z1 */
const baji = (yc, a0, a1, z0, z1, lebih = 0) => { const J = 9, t = a => [J * Math.sin(a * RAD), yc - J * Math.cos(a * RAD)]; const A = a0 - lebih, B = a1 + lebih; return prismaZ(ccw([[0, yc], t(A), t((A + B) / 2), t(B)]), z0 - lebih * .02, z1 + lebih * .02); };
/** Kokpit berkaca di hidung badan T. panes = [[a0,a1,z0,z1], …] sisi kanan (dicerminkan; pane yang melintasi 0 tidak). y0…y1 = rongga, zl = lantai, yk = letak kursi. */
export function kokpit(K, T, { y0, y1, zl, yk, panes, yc = yk, lebar = .52, kursi = 2, tinggi = .45, tebal = .09, langit = 99, bingkai = GELAP, belakang = [], isi = true, dinding = CAT('#8b9088', .8), rangka = 2.2, panelY = .82, putar = 0 }) {
  const semua = panes.flatMap(([a, b, c, d]) => (a < 0 && b > 0 ? [[a, b, c, d]] : [[a, b, c, d], [-b, -a, c, d]]));
  const J = K.unik('_jend').slice(1), H = K.unik('_kab').slice(1);
  K.temp(J, satukan(semua.map(p => baji(yc, ...p))));
  K.temp(H, `${T.padat(y0, y1, tebal)} | intersect(${kotak(20, 60, Math.min(langit, zl + 6) - zl, 0, 0, (zl + Math.min(langit, zl + 6)) / 2)})`);
  T.lubang.push(`_${H}`, `_${J}`);
  const ya = Math.max(T.y0 + .12, yc - 9), yb = Math.min(T.y1, y1 + 1);
  K.temp(J + 'k', T.kulit(ya, yb, -.012, .035)); K.temp(J + 'b', T.kulit(ya, yb, .012, .03));
  K.add('kaca_kokpit', `_${J}k | intersect(_${J})`, BENING);
  K.add('bingkai_kokpit', `_${J}b | intersect(${satukan(semua.map(p => baji(yc, ...p, rangka)))}) | cut(_${J})`, bingkai);
  if (!isi) return;
  const w = Math.max(.3, T.x(yk, zl + .5) - tebal - .04), X = kursi === 1 ? [0] : [-lebar, lebar];
  isiKokpit(K, { X, y: yk, zl, w, tinggi, panelY, dinding, yb: y1, wb: T.x(y1 - .05, zl + .6) - tebal, hb: Math.min(langit, T.z(y1 - .05)) - tebal - zl });
  X.forEach((x, i) => K.duduk(x, yk, zl + tinggi, i || kursi === 1 ? (kursi === 1 ? 'pilot' : 'kopilot') : 'pilot', { lantai: tinggi }));
  belakang.forEach(([x, y, ry]) => K.duduk(x, y, zl + tinggi, 'awak', { lantai: tinggi }, ry || 0));
  if (belakang.length) kursiAwak(K, 'kursi_awak', belakang.map(([x, y, ry]) => [x, y, zl + tinggi, (ry || 0) / RAD]));
}
/** kursi awak berulang: titik [x,y,zDudukan,putarDerajat engine] */
export function kursiAwak(K, nama, T, { kain = KANVAS, kepala = true } = {}) {
  const at = T.map(([x, y, z]) => [x, y, z]), rot = T.map(([, , , r = 0]) => [0, 0, r]);
  K.ulang(nama, `${kotak(.46, .46, .11, 0, 0, -.055, .03)} | add(${kotak(.44, .1, .72, 0, .27, .33, .03, [-9, 0, 0])})${kepala ? ` | add(${kotak(.27, .1, .2, 0, .34, .8, .03, [-9, 0, 0])})` : ''}`, at, kain, rot);
  K.ulang(`${nama}_kaki`, `${kotak(.32, .36, .24, 0, .02, -.24, .02)} | add(${kotak(.05, .36, .05, -.27, .03, .16)}) | add(${kotak(.05, .36, .05, .27, .03, .16)})`, at, GELAP, rot);
}
function isiKokpit(K, { X, y, zl, w, tinggi, panelY, dinding, yb, wb, hb }) {
  const z = zl + tinggi, yp = y - panelY;
  K.add('kokpit_lantai', kotak(w * 1.7, Math.max(.6, yb - yp), .03, 0, (yb + yp) / 2, zl + .012), GELAP);
  kursiAwak(K, 'kursi', X.map(x => [x, y, z]));
  const lp = Math.min(w * 1.75, X.length * 1.06);
  K.add('panel', `${kotak(lp, .1, .42, 0, yp, z + .24, .03, [-8, 0, 0])} | add(${kotak(lp * 1.02, .34, .05, 0, yp + .06, z + .48, .02, [6, 0, 0])})`, HITAM);
  const L = X.flatMap(x => [[x - .17, yp + .068, z + .27], [x + .17, yp + .068, z + .27]]).concat(X.length > 1 ? [[0, yp + .068, z + .27]] : []);
  K.ulang('layar', kotak(.24, .012, .2, 0, 0, 0, 0, [-8, 0, 0]), L, M('glass', hex('#2f4a45'), .2));
  K.ulang('kemudi', `${kotak(.06, .06, .5, 0, 0, -.28)} | add(${pipa([[-.17, .02, .1], [-.16, .02, -.02], [0, 0, -.03], [.16, .02, -.02], [.17, .02, .1]], .02)})`, X.map(x => [x, y - .52, z + .12]), HITAM);
  if (X.length > 1) K.add('pedestal', `${kotak(.32, .66, .36, 0, yp + .4, z - .12, .03)} | add(${kotak(.05, .04, .16, -.06, yp + .42, z + .12)}) | add(${kotak(.05, .04, .16, .06, yp + .42, z + .12)})`, GELAP);
  K.add('sekat', kotak(wb * 1.55, .05, Math.min(hb * .92, 2.1), 0, yb - .04, zl + Math.min(hb * .92, 2.1) / 2), dinding);
}
/** Kanopi menonjol: st = stasiun kulit luar kaca (badan), dasar z = alas. cincin = y bingkai melintang, balok = bingkai memanjang di puncak */
export function kanopi(K, awalan, st, alas, { cincin = [], balok = false, t = .025, bingkai = GELAP, kaca = BENING, seg = 24, tebalBingkai = .05 } = {}) {
  const T = new Tubuh(K, st, { seg }), y0 = st[0][0], y1 = st.at(-1)[0], a = kotak(8, y1 - y0 + 1, 6, 0, (y0 + y1) / 2, alas + 3), n = awalan + 'bg', A = K.unik('_' + n.replace(/^r_/, 'k')).slice(1);
  K.add(`${awalan}kaca`, `${T.padat()} | cut(${T.loft(T.baris(y0 + t, y1 - t, t))}) | intersect(${a})`, kaca);
  K.temp(A, `${T.padat(y0, y1, -.012)} | cut(${T.loft(T.baris(y0 + .05, y1 - .05, .03))}) | intersect(${a})`);
  const w = [kotak(8, y1 - y0 + 1, .1, 0, (y0 + y1) / 2, alas + .05), ...cincin.map(y => kotak(8, tebalBingkai, 6, 0, y, alas + 3)), ...(balok ? [kotak(tebalBingkai, y1 - y0 + 1, 6, 0, (y0 + y1) / 2, alas + 3)] : [])];
  K.add(`${awalan}bingkai`, `_${A} | intersect(${satukan(w)})`, bingkai);
  return T;
}
/** Hidung kaca berangka (pos pembidik/navigator): badan T dari ujung y0 sampai y1. rongga ikut dilubangi. */
export function hidungKaca(K, T, y0, y1, { cincin = [], jari = 8, bingkai = GELAP, zl = null, wilayah = null, orang = true } = {}) {
  const w = wilayah || ANTARA(y0 - 1, y1), zc = T.v(y1)[4], H = K.unik('_hk').slice(1), R = T.v(y1)[1];
  K.temp(H, `${T.padat(y0 + .03, y1 + R * 1.5, .07)}`); T.lubang.push(`_${H}`, w);
  K.add('hidung_kaca', `${T.padat(y0, y1 + .1, .004)} | cut(${T.padat(y0 + .03, y1 + .2, .03)}) | intersect(${w})`, BENING);
  const D = [...[...cincin, y1 - .03].map(y => kotak(12, .06, 12, 0, y, zc)), ...Array.from({ length: jari / 2 }, (_, i) => kotak(.05, 12, 12, 0, 0, zc, 0, [0, (i * 360) / jari, 0]))];
  K.temp(H + 'b', `${T.padat(y0, y1 + .1, -.008)} | cut(${T.padat(y0 + .04, y1 + .2, .045)}) | intersect(${w})`);
  K.add('hidung_rangka', `_${H}b | intersect(${satukan(D)})`, bingkai);
  if (orang) { const z = (zl ?? T.z(y1, 0, -1) + .16) + .3; kursiAwak(K, 'kursi_bidik', [[0, y1 + R * .75, z]], { kepala: false }); K.add('alat_bidik', `${silinder(.07, .4, 0, y1 + R * .1, z + .1)} | add(${kotak(.26, .22, .2, 0, y1 + R * .1, z + .3, .03)})`, HITAM); K.duduk(0, y1 + R * .75, z, 'pembidik', { lantai: .3 }); }
}

/* =====================================================================================================
   D. SAYAP & EKOR
   ===================================================================================================== */
/** Sayap/stabilo kiri-kanan: st = [[x, yTepiDepan, panjang, z, tebal, lengkung, puntir], …] dari akar ke ujung */
export class Sayap {
  constructor(st) { this.st = st.map(([x, y, c, z = 0, t = .11, m = .012, p = 0]) => [x, y, c, z, t, m, p]); }
  di(x) { const S = this.st; if (x <= S[0][0]) return S[0]; if (x >= S.at(-1)[0]) return S.at(-1); const i = S.findIndex(s => s[0] > x), a = S[i - 1], b = S[i], t = (x - a[0]) / (b[0] - a[0]); return a.map((v, j) => lerp(v, b[j], t)); }
  /** z permukaan atas (1) / bawah (−1) di pecahan tali busur u */
  z(x, u, s = 1) { const [, , c, z, t, m, p] = this.di(x), T = 5 * t * (.2969 * Math.sqrt(u) - .126 * u - .3516 * u * u + .2843 * u ** 3 - .1036 * u ** 4); return z + c * (4 * m * u * (1 - u) + s * T) - c * (u - .25) * Math.sin(p * RAD); }
  y(x, u = 0) { const [, y, c] = this.di(x); return y + c * u; }
  /** pita di denah: dari pecahan u0 ke u1 antara x0…x1 (tebal pita t meter bila u1 kosong) */
  pita(s, x0, x1, u0, u1 = null, t = .05) {
    const X = [x0, ...this.st.map(q => q[0]).filter(x => x > x0 + .01 && x < x1 - .01), x1];
    return prismaZ(ccw([...X.map(x => [s * x, this.y(x, u0)]), ...X.slice().reverse().map(x => [s * x, u1 === null ? this.y(x, u0) + t : this.y(x, u1)])]), -40, 60);
  }
  gemuk(d) { return this.st.map(([x, y, c, z, t, m, p]) => [x, y - d * .4, c + d * .8, z, t + (2 * d) / c, m, p]); }
  /** flap = [[x0,x1,u], …] garis bilah; tepi = bahan tepi depan; kemudi = {x0,x1,u,id,gerak} → r_<id>l / r_<id>r */
  pasang(K, nama, { bahan = ABU, n = 9, tepi = null, tepiU = .05, flap = [], garis = GARIS, rusuk = [], kemudi = null, sisi = DUA, loreng = null, potong = [], lebarGaris = .05, part = null, ujungLampu = nama === 'sayap' } = {}) {
    const nama0 = nama, S = this.st, a = S[0][0], b = S.at(-1)[0];
    sisi.forEach(([s, q]) => {
      nama = part ? `r_${part}${q}_${nama0}` : nama0;
      const B = kurangi(sayap(s, S, n), potong), g = `${nama.replace(/[^a-z0-9]/gi, '')}${q}g`;
      if (kemudi) {
        const w = this.pita(s, kemudi.x0, kemudi.x1, kemudi.u, 1.2), xm = (kemudi.x0 + kemudi.x1) / 2;
        K.temp(g + 's', B); K.add(`${nama}_${q}`, `_${g}s | cut(${w})`, bahan); K.add(`r_${kemudi.id}${q}_daun`, `_${g}s | intersect(${w})`, kemudi.bahan || bahan);
        K.part(kemudi.id + q, [s * xm, this.y(xm, kemudi.u), this.di(xm)[3]], kemudi.gerak || ['x', -.3, .3]);
      } else K.add(`${nama}_${q}`, B, bahan);
      if (flap.length || rusuk.length || loreng || tepi) K.temp(g, sayap(s, this.gemuk(.008), n));
      const L = flap.flatMap(([x0, x1, u]) => [this.pita(s, x0, x1, u, null, lebarGaris), this.pita(s, x0, x0 + .04, u, 1.1), this.pita(s, x1 - .04, x1, u, 1.1)]).concat(rusuk.map(x => this.pita(s, x, x + .035, .06, 1.1)));
      if (L.length) K.add(`${nama}_garis_${q}`, `_${g} | intersect(${satukan(L)})`, garis);
      if (tepi) K.add(`${nama}_tepi_${q}`, `_${g} | intersect(${this.pita(s, a, b, -.1, tepiU)})`, tepi);
      if (loreng) loreng.forEach(([warna, blobs], i) => K.add(`${nama}_loreng${i}_${q}`, `_${g} | intersect(${satukan(blobs.map(([x, u, rx, ry, k]) => prismaZ(ccw(bercak(s * x, this.y(x, u), rx, ry, k + (s > 0 ? 0 : 3))), 0, 60)))}) | intersect(${kotak(60, 90, 30, 0, 0, this.st[0][3] + 15 - .02 + Math.min(0, ...S.map(q => q[3] - S[0][3])))})`, warna));
      if (ujungLampu) K.add(`${part ? `r_${part}${q}_` : ''}lampu_${q}`, bola(.05, .12, .05, s * (b + .01), this.y(b, .25), this.di(b)[3]), s < 0 ? LAMPU_MERAH : LAMPU_HIJAU);
    });
    return this;
  }
}
/** Sirip tegak: st = [[z, yTepiDepan, panjang, x, tebal], …] dari bawah ke atas */
export class Sirip {
  constructor(st) { this.st = st.map(([z, y, c, x = 0, t = .1]) => [z, y, c, x, t]); }
  di(z) { const S = this.st; if (z <= S[0][0]) return S[0]; if (z >= S.at(-1)[0]) return S.at(-1); const i = S.findIndex(s => s[0] > z), a = S[i - 1], b = S[i], t = (z - a[0]) / (b[0] - a[0]); return a.map((v, j) => lerp(v, b[j], t)); }
  y(z, u = 0) { const q = this.di(z); return q[1] + q[2] * u; }
  pita(z0, z1, u0, u1 = null, t = .05) { const Z = [z0, ...this.st.map(q => q[0]).filter(z => z > z0 + .01 && z < z1 - .01), z1]; return prismaX(ccw([...Z.map(z => [this.y(z, u0), z]), ...Z.slice().reverse().map(z => [u1 === null ? this.y(z, u0) + t : this.y(z, u1), z])]), -30, 30); }
  /** kemudi = {z0,z1,u,part}: part true → r_<id>_daun bisa digerakkan; tanpa part = garis saja */
  pasang(K, nama, { bahan = ABU, kemudi = null, tepi = null, garis = GARIS, rusuk = [], n = 8, puncak = null } = {}) {
    const g = 's' + nama.replace(/[^a-z0-9]/gi, ''), G = this.st.map(([z, y, c, x, t]) => [z, y - .004, c + .008, x, t + .016 / c]);
    if (kemudi?.part) {
      const w = this.pita(kemudi.z0, kemudi.z1, kemudi.u, 1.2), zm = (kemudi.z0 + kemudi.z1) / 2, id = kemudi.id || 'kemudi';
      K.temp(g, sirip(this.st, n)); K.add(nama, `_${g} | cut(${w})`, bahan); K.add(`r_${id}_daun`, `_${g} | intersect(${w}) | scale(1,1,1)`, kemudi.bahan || bahan);
      K.part(id, [this.di(zm)[3], this.y(zm, kemudi.u), zm], kemudi.gerak || ['y', -.3, .3]);
    } else K.add(nama, sirip(this.st, n), bahan);
    K.temp(g + 'g', sirip(G, n)); const L = [];
    if (kemudi) { const { z0, z1, u } = kemudi; L.push(this.pita(z0, z1, u, null, .045)); if (!kemudi.part) L.push(this.pita(z0, z0 + .045, u, 1.1), this.pita(z1 - .045, z1, u, 1.1)); }
    rusuk.forEach(z => L.push(this.pita(z, z + .035, .05, kemudi ? kemudi.u : 1)));
    if (L.length) K.add(`${nama}_garis`, `_${g}g | intersect(${satukan(L)})`, garis);
    if (tepi) K.add(`${nama}_tepi`, `_${g}g | intersect(${this.pita(this.st[0][0], this.st.at(-1)[0], -.1, .06)})`, tepi);
    if (puncak) K.add(`${nama}_puncak`, `_${g}g | intersect(${kotak(4, 60, 20, 0, 0, puncak[0] + 10)})`, puncak[1]);
    return this;
  }
}

/* =====================================================================================================
   E. MESIN
   ===================================================================================================== */
/** Nasel jet, dibuat sekali lalu diulang di semua titik [[x,y,z] = tengah bibir mulut, …]. R jari-jari luar, L panjang selubung. gaya 'kipas' (bypass besar, inti menonjol) | 'lurus' (turbojet/bypass kecil) */
export function naselJet(K, id, titik, R, L, { bahan = ABU, bibir = LOGAM, gaya = 'kipas', bilah = 16, inti = .55, ekor = .5, hidung = .34, keluar = .8, seg = 26, mulut: m = .8, catHidung = GELAP, garis = true, kipas = true } = {}) {
  const n = `mesin_${id}`, add = (q, p, bhn, sg = seg, ring = 0) => K.ulang(`${n}_${q}`, (ring ? cincinY : bubutY)(p, 0, 0, 0, sg), titik, bhn);
  const tb = Math.max(.03, R * .04), rb = R * keluar;
  add('bibir', [[R * m, -R * .3], [R * (m + .01), -R * .08], [R * (m + .06), 0], [R * .93, -R * .06], [R * .975, -R * .3]], bibir, seg, 1);
  if (gaya === 'kipas') {
    const ri = R * inti;
    add('selubung', [[R * m, -R * .29], [R * .974, -R * .29], [R, -L * .32], [R * .985, -L * .6], [rb, -L], [rb - tb, -L], [R * .84, -L * .62], [R * .8, -L * .3]], bahan, seg, 1);
    add('inti', [[0, -L * .5], [ri * 1.12, -L * .55], [ri * 1.1, -L * .95], [ri * .74, -L - R * ekor * 1.3], [ri * .66, -L - R * ekor * 1.3], [ri * .7, -L - R * ekor * .9], [0, -L - R * ekor * .9]], PANAS, 20);
    add('kerucut', [[0, -L - R * ekor * .6], [ri * .48, -L - R * ekor * .7], [ri * .36, -L - R * ekor * 1.3], [0, -L - R * ekor * 2]], PANAS, 14);
  } else {
    add('selubung', [[R * m, -R * .29], [R * .974, -R * .29], [R, -L * .25], [R * .99, -L * .62], [rb, -L], [rb - tb, -L], [rb - tb, -L * .8], [R * .8, -L * .5]], bahan, seg, 1);
    add('nosel', [[0, -L * .8], [rb * .9, -L * .8], [rb * .86, -L - R * ekor * .5], [rb * .76, -L - R * ekor * .5], [rb * .7, -L * .93], [0, -L * .93]], PANAS, seg);
    add('kerucut', [[0, -L * .9], [rb * .36, -L * .92], [rb * .2, -L - R * ekor * .3], [0, -L - R * ekor * .5]], PANAS, 12);
  }
  if (garis) add('garis', [[R * .95, -L * .5], [R * 1.003, -L * .5], [R * 1.002, -L * .5 - .04], [R * .95, -L * .5 - .04]], GARIS, seg, 1);
  // sudu kipas depan
  const yk = -R * .62; add('dalam', [[0, yk - .06], [R * .83, yk - .06], [R * .83, yk - .12], [0, yk - .12]], HITAM, 18);
  if (kipas) {
    const w = (R * 2.5) / bilah, r0 = R * hidung * .8, sudu = satukan(Array.from({ length: bilah }, (_, i) => `${kotak(w, .02, R * m - r0, 0, 0, (R * m + r0) / 2, 0, [0, 0, 28])} | rot(0,${f((360 * i) / bilah)},0)`).slice(0, 1));
    const p = titik.flatMap(() => Array.from({ length: bilah }, (_, i) => [0, (360 * i) / bilah, 0])); K.ulang(`${n}_bilah`, sudu, titik.flatMap(([x, y, z]) => Array.from({ length: bilah }, () => [x, y - yk, z])), CAT('#8a9194', .4, .5), p);
  }
  add('hidung', [[0, yk - .05], [R * hidung, yk - .05], [R * hidung * .85, yk + R * hidung * .5], [R * hidung * .45, yk + R * hidung * .95], [0, yk + R * hidung * 1.1]], catHidung, 16);
}
/** pilon: dari nasel (z0, y0, panjang c0) ke sayap (z1, y1, c1) */
export const pilon = (K, nama, x, z0, y0, c0, z1, y1, c1, { bahan = ABU, t = .1, x1 = x } = {}) => { const a = [z0, y0, c0, x, t], b = [z1, y1, c1, x1, t]; K.add(nama, sirip(z0 < z1 ? [a, b] : [b, a], 6), bahan); };
/** Nasel turboprop + baling-baling. titik = {id: [x,y,z]} pusat bidang putar. R jari nasel, L panjang ke belakang, Rp jari baling. dagu = mulut udara bawah (1) / atas (−1) / 0. kontra = jarak baling kedua yang berlawanan */
export function naselProp(K, titik, { nama = 'nasel', R = .55, L = 4, Rp = 2, bilah = 4, bahan = ABU, dagu = 1, lebar = Rp * .16, pedang = 0, kait = 1, spinner = [R * .55, R * 1.6], bahanBaling = GELAP, ujung, catSpinner = GELAP, kontra = 0, naik = .15, tinggi = 1.1, seg = 24, knalpot = 1, geser = R * .5 + kontra, zEkor = 0, garis = [.14, .34, .55] } = {}) {
  const T0 = Object.values(titik), g = geser, sini = (n, b, bhn) => K.ulang(n, b, T0, bhn);
  const st = [[g, R * .62, R * .62, R * .62, 0], [g + R * .25, R * .84, R * .84, R * .86, 0], [g + L * .2, R, R * tinggi * .95, R * 1.02, 0], [g + L * .5, R * .98, R * tinggi, R, naik * R], [g + L * .8, R * .7, R * .72, R * .66, naik * 2 * R + zEkor * .5], [g + L, .06, .08, .08, naik * 2.6 * R + zEkor]];
  const Q = new Pesawat('', { poros: {}, gerak: {} }), T = new Tubuh(Q, st, { seg, n: 3 });
  Q.add(nama, T.padat(), bahan); T.cincin(nama + '_garis', garis.map(u => g + L * u), { lebar: .035 });
  if (dagu) {
    const zz = -dagu * R * .9, D = (d, y0, y1) => badan([[y0, R * .5 - d, R * .24 - d, R * .28 - d, zz, 2.6], [y0 + L * .16, R * .52 - d, R * .3 - d, R * .28 - d, zz, 2.6], [y1, R * .2, R * .1, R * .06, zz + dagu * R * .25, 2.2]], { n: 2, seg: 16 });
    Q.add(nama + '_dagu', `${D(0, g + R * .12, g + L * .5)} | cut(${D(R * .07, g + R * .05, g + L * .34)})`, bahan); Q.add(nama + '_mulut', kotak(R * .8, .04, R * .38, 0, g + R * .7, zz), HITAM);
  }
  if (knalpot) Q.add(nama + '_knalpot', pipa([[0, g + L * .55, -R * .62 * knalpot], [0, g + L * .72, -R * .8 * knalpot]], R * .26), PANAS);
  Q.isi.forEach(q => sini(q.nama, q.bentuk, q.bahan));
  const o = { lebar, spinner, bahan: bahanBaling, catSpinner, kait, pedang, ...(ujung ? { ujung } : {}) };
  for (const [id, [x, y, z]] of Object.entries(titik)) {
    baling(K, 'prop' + id, x, y, z, Rp, bilah, o); K.part('prop' + id, [x, y, z], ['z', 0, 40]);
    if (kontra) { baling(K, 'prob' + id, x, y + kontra, z, Rp, bilah, { ...o, kait: -kait, spinner: [spinner[0] * 1.08, kontra * 1.2] }); K.part('prob' + id, [x, y + kontra, z], ['z', 0, -40]); }
  }
}

/* =====================================================================================================
   F. KAKI RODA
   ===================================================================================================== */
/** Kaki roda besar, dibuat sekali untuk semua letak [[x,y], …]. zAtas = pangkal tiang; roda di kolom (geser x) × baris (geser y). R jari ban, W lebar ban. penopang = [geser y, z] batang miring */
export function kaki(K, nama, letak, zAtas, R, W, { kolom = [-.35, .35], baris = [0], bahan = CAT('#c4c7c4', .5, .3), tiang = R * .2, penopang = null } = {}) {
  const zt = Math.max(zAtas, R * 1.6), T = letak.map(([x, y]) => [x, y, 0]), kx = Math.max(...kolom.map(Math.abs)), a = (n, b) => K.ulang(`${nama}_${n}`, b, T, bahan);
  a('tiang', `${silinder(tiang, zt - R * 1.4, 0, 0, (zt + R * 1.4) / 2, 'z', 14)} | add(${silinder(tiang * .7, R * .9, 0, 0, R * 1.4, 'z', 12)})`);
  if (baris.length > 1) a('bogi', kotak(tiang * 1.7, Math.max(...baris) - Math.min(...baris) + R * .3, tiang * 1.7, 0, (Math.max(...baris) + Math.min(...baris)) / 2, R, tiang * .3));
  if (kx > .05) a('gandar', satukan(baris.map(b => silinder(tiang * .55, kx * 2, 0, b, R, 'x', 10))));
  a('gunting', pipa([[0, tiang * 1.1, R * 2.1], [0, tiang * 1.1 + R * .35, R * 1.7], [0, tiang * 1.1, R * 1.25]], tiang * .28));
  if (penopang) a('penopang', pipa([[0, penopang[0], penopang[1]], [0, 0, lerp(zt, R, .55)]], tiang * .55));
  roda(K, nama, letak.flatMap(([x, y]) => baris.flatMap(b => kolom.map(k => [x + k, y + b, R]))), R, W);
}
/** hanya rodanya (untuk kaki yang tersembunyi di gondola) */
export function roda(K, nama, T, R, W, { pelek = CAT('#c4c7c4', .5, .3), seg = 22 } = {}) {
  K.ulang(`${nama}_ban`, `revolve(${pts2([[R * .55, -W / 2 + .01], [R * .86, -W / 2], [R * .97, -W * .36], [R, -W * .18], [R, W * .18], [R * .97, W * .36], [R * .86, W / 2], [R * .55, W / 2 - .01]])}, segs=${seg}) | rot(0,90,0)`, T, KARET);
  K.ulang(`${nama}_pelek`, `revolve(${pts2([[0, -W * .3], [R * .2, -W * .4], [R * .46, -W * .22], [R * .57, -W * .42], [R * .57, W * .42], [R * .46, W * .22], [R * .2, W * .4], [0, W * .3]])}, segs=16) | rot(0,90,0)`, T, pelek);
}
/** pintu roda: pelat tipis tegak di sisi */
export const pintuRoda = (K, nama, x, y, z, p, t, miring = 0, bahan = ABU) => K.add(nama, kotak(.04, p, t, x, y, z, .01, [0, miring, 0]), bahan);

/* =====================================================================================================
   G. RUANG MUAT BERPINTU BELAKANG & RUANG BOM
   ===================================================================================================== */
/** Ruang muat berongga. y0 = sekat depan, yA…yB = pintu rampa, yB…yC = pintu atas; zl = lantai, langit = plafon, w = setengah lebar pintu.
 *  gaya 'atas' (daun belakang terlipat ke atas) | 'sayap' (dua daun samping membuka keluar). Kembalikan daftar part untuk Tubuh.buat(). */
export function ruangMuat(K, T, { y0, yA, yB, yC, zl, langit, w, tebal = .14, gaya = 'atas', bahanDalam = CAT('#9aa39a', .8), bahanPintu, turun = null, bangku = true, rusuk = 1.1, kain = CAT('#a2482f', .9), angkat = gaya === 'atas' ? -.36 : -.8 }) {
  const Z = tz => T.v(tz)[4], N = K.unik('_muat').slice(1);
  K.temp(N, `${T.padat(y0, yA, tebal)} | intersect(${kotak(20, 90, langit - zl, 0, 0, (langit + zl) / 2)}) | add(${T.padat(yA - .02, yC + .3, tebal)} | intersect(${kotak(20, 90, langit + 5, 0, 0, (langit - 5) / 2)}))`);
  const wil = (a, b, k = 0) => { const L = deret(a, b, 5); return prismaX(ccw([[a, -2], [b, -2], ...L.slice().reverse().map(y => [y, Math.min(Z(y) - k * T.v(y)[3], langit - .1)])]), -w, w); };
  T.lubang.push(`_${N}`);
  // rampa: kulit bawah + lantai rampa
  const zb = T.z(yA, 0, -1), sudutRampa = Math.atan2(T.z(yB, 0, -1) - zb, yB - yA), Lr = Math.hypot(yB - yA, T.z(yB, 0, -1) - zb), ujungZ = T.z(yB, 0, -1) + tebal + .04;
  turun = turun ?? -(sudutRampa + Math.asin(Math.min(.95, zb / Lr)));
  K.add('r_rampa_lantai', `${prismaX([[yA + .03, zl - .1], [yB - .03, ujungZ - .06], [yB - .03, ujungZ], [yA + .03, zl]], -w + .04, w - .04)} | intersect(${T.padat(yA, yB, tebal * .4)})`, GELAP);
  K.add('r_rampa_alur', satukan([-.62, .62].map(k => prismaX([[yA + .1, zl + .002], [yB - .15, ujungZ + .002], [yB - .15, ujungZ + .03], [yA + .1, zl + .03]], k * w - .06, k * w + .06))), CAT('#b9b2a0', .6));
  K.part('rampa', [0, yA, zb + tebal * .4], ['x', 0, f(turun)]);
  const part = [['rampa', 'kulit', wil(yA, yB), bahanPintu]];
  if (gaya === 'atas') { part.push(['pintuatas', 'kulit', wil(yB, yC, .3), bahanPintu]); K.part('pintuatas', [0, yC, T.z(yC, 0, -1) + tebal], ['x', 0, angkat]); }
  else { const W = `(${wil(yB, yC)})`; DUA.forEach(([s, q]) => { part.push([`pintu${q}`, 'kulit', `${wil(yB, yC)} | intersect(${kotak(20, 200, 40, s * 10, 0, 0)})`, bahanPintu]); const ym = yB + .1; K.part('pintu' + q, [s * Math.min(w, T.v((yB + yC) / 2)[1] * .8), yC, Z(yC)], ['y', 0, s * angkat * 1.6]); }); }
  // isi ruang: lantai berel, rusuk dinding, bangku jaring, lampu
  const wl = T.x((y0 + yA) / 2, zl + .05) - tebal, p = yA - y0;
  K.add('muat_lantai', kotak(wl * 2 - .04, p - .06, .03, 0, y0 + p / 2, zl + .012), CAT('#6b6f68', .75));
  K.ulang('muat_rel', kotak(.08, p - .2, .03), [-.7, -.25, .25, .7].map(k => [k * wl, y0 + p / 2, zl + .035]), CAT('#b9b2a0', .6));
  K.add('muat_sekat', `${T.padat(y0 - .02, y0 + .05, tebal * .8)} | intersect(${kotak(20, 90, langit - zl, 0, 0, (langit + zl) / 2)})`, bahanDalam);
  const ym = y0 + p * .55, r = T.v(ym), iris2 = d => T.loft([[ym - .05, ...r.slice(1, 4).map(v => v - d), ...r.slice(4)], [ym + .05, ...r.slice(1, 4).map(v => v - d), ...r.slice(4)]]);
  const cincin = `${iris2(tebal - .01)} | cut(${T.loft([[ym - .1, ...r.slice(1, 4).map(v => v - tebal - .07), ...r.slice(4)], [ym + .1, ...r.slice(1, 4).map(v => v - tebal - .07), ...r.slice(4)]])}) | intersect(${kotak(20, 90, langit - zl - .02, 0, 0, (langit + zl) / 2)})`;
  const nR = Math.max(3, Math.round(p / rusuk)); K.ulang('muat_rusuk', cincin, deret(y0 + .5, yA - .3, nR).map(y => [0, y - ym, 0]), bahanDalam);
  K.ulang('muat_lampu', kotak(.14, .5, .05), deret(y0 + 1, yA - .8, Math.max(2, Math.round(p / 3))).map(y => [0, y, Math.min(langit, T.z(y) - tebal) - .04]), LAMPU);
  if (bangku) DUA.forEach(([s, q]) => { const xb = Math.min(wl, T.x(ym, zl + .5) - tebal) - .3; K.add(`muat_bangku_${q}`, `${kotak(.44, p * .8, .05, s * xb, y0 + p * .5, zl + .45, .02)} | add(${kotak(.04, p * .8, .55, s * (xb + .2), y0 + p * .5, zl + .85)})`, kain); K.ulang(`muat_bangku_kaki_${q}`, kotak(.04, .04, .45), deret(y0 + p * .12, y0 + p * .88, Math.round(p / 1.6) + 1).map(y => [s * (xb - .18), y, zl + .22]), LOGAM); });
  return part;
}
/** Ruang bom di perut: lubang + dua daun r_bomL/R berengsel di tepi luar. isi(K,yTengah,zLangit) menaruh muatan */
export function ruangBom(K, T, y0, y1, w, dalam, { bahan = ABU, tebal = .06, gerak = 1.45, nomor = '' } = {}) {
  const zb = Math.min(...deret(y0, y1, 5).map(y => T.z(y, 0, -1))), zw = Math.min(...deret(y0, y1, 5).map(y => T.z(y, w, -1))), ym = (y0 + y1) / 2, atas = zb + dalam;
  T.lubang.push(kotak(2 * w, y1 - y0, dalam + 1, 0, ym, atas - (dalam + 1) / 2));
  const N = K.unik('_bom').slice(1); K.temp(N, T.kulit(y0 - .1, y1 + .1, 0, tebal));
  DUA.forEach(([s, q]) => { K.add(`r_bom${nomor}${q}_daun`, `_${N} | intersect(${kotak(w - .02, y1 - y0 - .03, 3, s * (w / 2 - .003), ym, zw - 1.2)})`, bahan); K.part(`bom${nomor}${q}`, [s * w, ym, zw + tebal * .5], ['z', 0, s * gerak]); });
  const t = .03; K.add(`ruang_bom${nomor}`, `${kotak(2 * w - .004, y1 - y0 - .004, dalam - .02, 0, ym, atas - dalam / 2 + .01 + .15)} | cut(${kotak(2 * w - 2 * t, y1 - y0 - 2 * t, dalam + 1, 0, ym, atas - t - (dalam + 1) / 2)}) | intersect(${T.padat(y0 - .1, y1 + .1, .02)})`, CAT('#c9ccc0', .8));
  K.ulang(`ruang_bom${nomor}_rusuk`, kotak(2 * w - 2 * t, .06, .1), deret(y0 + .4, y1 - .4, Math.max(2, Math.round((y1 - y0) / 1.2))).map(y => [0, y, atas - t - .05]), CAT('#a7ab9c', .8));
  return { ym, atas: atas - t, zb };
}
/** bom gantung ramping (hidung ke −y), tengah di (x,y,z) */
export function bom(K, nama, T, R, L, bahan = CAT('#565c46', .6)) {
  K.ulang(nama, bubut([[0, L * .5], [R * .4, L * .47], [R * .8, L * .38], [R, L * .22], [R, -L * .12], [R * .62, -L * .36], [R * .4, -L * .5], [0, -L * .5]], 14) + ' | rot(90,0,0)', T, bahan);
  K.ulang(`${nama}_sirip`, `${kotak(R * 2.1, L * .17, .012, 0, L * .41, 0)} | add(${kotak(.012, L * .17, R * 2.1, 0, L * .41, 0)}) | rot(0,45,0)`, T, bahan);
}
/** tangki luar / tangki ujung sayap */
export const tangki = (K, nama, x, y, z, R, L, bahan = ABU) => K.add(nama, badan([[y - L * .5, .02, .02, .02, z], [y - L * .42, R * .6, R * .6, R * .6, z], [y - L * .22, R, R, R, z], [y + L * .15, R, R, R, z], [y + L * .4, R * .5, R * .5, R * .5, z], [y + L * .5, .03, .03, .03, z]], { seg: 18, n: 3 }) + ` | move${P(x, 0, 0)}`, bahan);
/** antena kecil: bilah di atas/bawah badan */
export const bilahAntena = (K, nama, T, ys, { atas = 1, h = .32, bahan = GARIS } = {}) => ys.forEach((y, i) => { const z = T.z(y, 0, atas); K.add(`${nama}${i}`, atas > 0 ? sirip([[z - .06, y, .36, 0, .07], [z + h, y + .16, .18, 0, .07]], 5) : `${sirip([[-.06, y, .36, 0, .07], [h, y + .16, .18, 0, .07]], 5)} | scale(1,1,-1) | move(0,0,${f(z)})`, bahan); });
/** gondola roda di sisi perut (sponson): st = badan() tanpa x, dicerminkan */
export const gondola = (K, nama, xc, st, bahan, potong = [], seg = 24) => DUA.forEach(([s, q]) => K.add(`${nama}_${q}`, kurangi(badan(st, { seg, n: 3, xc: s * xc }), potong.map(p => p(s))), bahan));

const ASET = {};
export const DATA = {};
const aset = pendaftar(ASET, DATA);
export { P as titik };

/* =====================================================================================================
   H. ASET: PENGEBOM JET
   ===================================================================================================== */
const PB = 'Pengebom jet';
/** titik kanan → kanan + kiri */
export const cermin = T => T.flatMap(([x, ...r]) => [[-x, ...r], [x, ...r]]);
const TUJUH = a => deret(0, 1, a);

/* ---------- PENGEBOM SAYAP LEBAR 1949 ---------- 19,96 × 19,5 × 4,77 m. Ciri: sayap pendek lebar dengan dua mesin menembus sayap, badan cerutu bundar, kanopi gelembung kecil, hidung kaca, stabilo menyerong ke atas, sirip bundar. */
aset('pengebom-sayap-lebar-49', { nama: 'Pengebom jet sayap lebar 1949', kelompok: PB, acuan: 'Canberra B.2', tahun: 1949, ukuran: [19.5, 19.96, 4.77] }, K => {
  const A = CAT('#a9b2b4', .55, .12), B = CAT('#5c6468', .6), Z = 1.95;
  const T = new Tubuh(K, [[-9.98, .05, .05, .05, Z - .1], [-9.8, .3, .3, .3, Z - .08], [-9.2, .62, .62, .6, Z - .04], [-8.2, .84, .86, .84, Z], [-6.5, .94, .94, .94, Z], [2.5, .94, .94, .94, Z], [6, .72, .74, .66, Z + .1], [9.2, .28, .34, .24, Z + .3], [9.95, .06, .08, .06, Z + .32]], { seg: 30 });
  hidungKaca(K, T, -9.98, -9.0, { cincin: [-9.6], jari: 6, orang: false });
  T.lubang.push(badan([[-8.0, .2, .5, .5, 2.2], [-7.6, .5, .6, .8, 2.3, 3], [-5.9, .5, .6, .8, 2.3, 3], [-5.6, .2, .5, .5, 2.2]], { n: 1, seg: 16 }));
  kanopi(K, 'kanopi_', [[-8.15, .04, .06, .1, 2.72], [-7.6, .44, .42, .2, 2.72], [-6.8, .54, .6, .2, 2.72], [-6.0, .46, .5, .2, 2.72], [-5.35, .08, .12, .1, 2.74]], 2.74, { cincin: [-7.35] });
  isiKokpit(K, { X: [0], y: -6.6, zl: 1.55, w: .5, tinggi: .4, panelY: .75, dinding: GELAP, yb: -5.8, wb: .4, hb: .7 }); K.duduk(0, -6.6, 1.95, 'pilot');
  ruangBom(K, T, -3.4, 2.2, .62, 1.0, { bahan: B });
  T.buat(A, { warna: [['perut', BAWAH(Z - .25), B]] });
  T.cincin('garis', [-8.7, -5, -3.6, 2.6, 5, 7.4]); T.pintu('palka_awak', 1, -7.0, 1.75, .8, .95); bilahAntena(K, 'antena', T, [-1.5], { h: .28 });
  const W = new Sayap([[.6, -3.9, 5.9, Z + .1, .12, .01], [3.3, -3.7, 5.5, Z + .14, .12, .01], [8.9, -1.2, 2.5, Z + .3, .1, .01], [9.75, -.6, 1.3, Z + .32, .07, 0]]);
  W.pasang(K, 'sayap', { bahan: A, flap: [[1.0, 2.5, .78], [4.2, 9, .76]], rusuk: [6.4] });
  naselJet(K, 'utama', cermin([[3.0, -5.5, Z + .1]]), .62, 5.6, { bahan: A, gaya: 'lurus', hidung: .55, mulut: .84, ekor: .8 });
  new Sayap([[.2, 7.1, 2.4, Z + .5, .1, 0], [3.9, 7.9, 1.2, Z + 1.05, .09, 0], [4.18, 8.2, .6, Z + 1.08, .07, 0]]).pasang(K, 'stabilo', { bahan: A, flap: [[.6, 3.8, .62]] });
  new Sirip([[2.4, 5.4, 4.0, 0, .08], [2.8, 6.5, 2.9, 0, .1], [4.3, 7.6, 1.75, 0, .09], [4.77, 8.1, .9, 0, .07]]).pasang(K, 'sirip', { bahan: A, kemudi: { z0: 2.75, z1: 4.72, u: .6, part: 1 } });
  kaki(K, 'hidung', [[0, -6.9]], 1.3, .28, .18, { kolom: [-.17, .17] }); kaki(K, 'utama', cermin([[1.95, -.4]]), 1.8, .5, .34, { kolom: [0] }); DUA.forEach(([s, n]) => pintuRoda(K, 'pintu_' + n, s * 2.25, -.4, 1.1, .9, .85, 0, B));
});

/* ---------- PENGEBOM HIDUNG KACA 1948 ---------- 17,65 × 21,45 × 6,7 m. Ciri: sayap lurus tapi ekor disapu, dua nasel panjang menggantung di bawah sayap, hidung kaca navigator, kanopi seperti jet tempur, menara senapan ekor. */
aset('pengebom-hidung-kaca-48', { nama: 'Pengebom jet hidung kaca 1948', kelompok: PB, acuan: 'Il-28', tahun: 1948, ukuran: [21.45, 17.65, 6.7] }, K => {
  const A = CAT('#aeb5b3', .45, .35), Z = 2.3;
  const T = new Tubuh(K, [[-8.8, .25, .25, .25, Z - .1], [-8.5, .48, .5, .48, Z - .08], [-7.4, .7, .74, .74, Z - .04], [-6, .82, .86, .86, Z], [1.5, .84, .88, .86, Z], [5.5, .62, .7, .52, Z + .2], [7.9, .46, .5, .4, Z + .36], [8.8, .4, .46, .4, Z + .36]], { seg: 30 });
  hidungKaca(K, T, -8.8, -7.3, { cincin: [-8.1], jari: 8 });
  T.lubang.push(badan([[-5.9, .2, .6, .5, 2.7], [-5.5, .46, .7, .7, 2.7, 3], [-4.0, .46, .7, .7, 2.7, 3], [-3.7, .2, .6, .5, 2.7]], { n: 1, seg: 16 }));
  kanopi(K, 'kanopi_', [[-6.1, .05, .05, .1, 3.02], [-5.5, .4, .42, .2, 3.02], [-4.7, .46, .6, .2, 3.02], [-3.9, .42, .52, .2, 3.02], [-2.6, .1, .12, .1, 3.04]], 3.05, { cincin: [-5.3, -3.9] });
  isiKokpit(K, { X: [0], y: -4.5, zl: 2.0, w: .46, tinggi: .4, panelY: .72, dinding: GELAP, yb: -3.9, wb: .4, hb: .7 }); K.duduk(0, -4.5, 2.4, 'pilot');
  // pos penembak ekor berkaca + dua meriam
  T.lubang.push(ANTARA(8.0, 12)); const E = new Tubuh(K, [[7.95, .46, .52, .4, Z + .38], [8.4, .45, .56, .38, Z + .42], [8.75, .3, .4, .2, Z + .42]], { seg: 20 });
  K.add('ekor_kaca', `${E.kulit(7.95, 8.75, 0, .03)} | intersect(${ATAS(Z + .42)})`, BENING); K.add('ekor_rangka', `${E.kulit(7.95, 8.75, .01, .05)} | intersect(${satukan([BAWAH(Z + .44), kotak(.05, 9, 9, 0, 8, Z), kotak(9, .05, 9, 0, 8.35, Z), kotak(9, .05, 9, 0, 8.72, Z)])})`, A);
  kursiAwak(K, 'kursi_ekor', [[0, 7.98, Z + .12, 180]], { kepala: false }); K.ulang('meriam_ekor', silinder(.045, 1.0, 0, 0, 0, 'y', 10), [[-.16, 8.9, Z + .2], [.16, 8.9, Z + .2]], HITAM);
  ruangBom(K, T, -2.6, 1.2, .55, .95, { bahan: A });
  T.buat(A); T.cincin('garis', [-6.6, -2.9, 1.5, 3.6, 5.6]); T.jendela('jendela', [-6.9], Z + .1, { w: .2, h: .18 }); bilahAntena(K, 'antena', T, [-1], { h: .4 });
  const W = new Sayap([[.6, -3.1, 3.9, Z + .55, .12, .015], [3.4, -3.0, 3.5, Z + .5, .12, .015], [10.2, -2.45, 1.7, Z + .38, .11, .01], [10.72, -2.1, .9, Z + .37, .08, 0]]);
  W.pasang(K, 'sayap', { bahan: A, flap: [[1.1, 2.6, .74], [4.3, 6.8, .74], [6.9, 10.2, .74]], rusuk: [5.4, 8.3] });
  naselJet(K, 'utama', cermin([[3.45, -5.3, Z - .02]]), .66, 6.6, { bahan: A, gaya: 'lurus', hidung: .42, ekor: .7, keluar: .62 });
  DUA.forEach(([s, n]) => K.add('nasel_bahu_' + n, badan([[-3.9, .1, .1, .1, Z + .3], [-2.6, .5, .5, .3, Z + .4], [.4, .5, .4, .3, Z + .4], [2.2, .08, .1, .1, Z + .3]], { seg: 16, n: 3 }) + ` | move(${s * 3.45},0,0)`, A));
  new Sayap([[.3, 5.6, 2.3, Z + .72, .1, 0], [3.3, 7.35, 1.25, Z + 1.05, .09, 0], [3.6, 7.7, .7, Z + 1.07, .07, 0]]).pasang(K, 'stabilo', { bahan: A, flap: [[.7, 3.3, .66]] });
  new Sirip([[Z + .6, 3.9, 4.0, 0, .09], [Z + 1.1, 4.8, 3.1, 0, .1], [6.3, 7.3, 1.45, 0, .09], [6.7, 7.75, .8, 0, .06]]).pasang(K, 'sirip', { bahan: A, kemudi: { z0: 3.4, z1: 6.3, u: .68 } });
  kaki(K, 'hidung', [[0, -5.9]], 1.6, .3, .18, { kolom: [-.17, .17] }); kaki(K, 'utama', cermin([[3.45, -.6]]), 1.9, .58, .36, { kolom: [0] }); DUA.forEach(([s, n]) => pintuRoda(K, 'pintu_' + n, s * 3.95, -.6, 1.3, 1.2, .7, 0, A));
});

/* ---------- PENGEBOM SAYAP SAPU 1947 ---------- 32,6 × 35,4 × 8,5 m. Ciri: sayap tipis 35° dengan enam mesin (pod ganda di dalam + pod tunggal dekat ujung), kanopi tandem seperti jet tempur, roda sepeda, sirip tinggi. */
aset('pengebom-sayap-sapu-47', { nama: 'Pengebom sayap sapu 1947', kelompok: PB, acuan: 'B-47E', tahun: 1947, ukuran: [35.4, 32.6, 8.5] }, K => {
  const A = CAT('#b3b9ba', .38, .5), B = CAT('#e0e0da', .5), Z = 2.45;
  const T = new Tubuh(K, [[-16.3, .1, .1, .1, Z - .35], [-16.0, .45, .42, .4, Z - .32], [-14.8, .9, .85, .85, Z - .2], [-13, 1.15, 1.15, 1.15, Z], [-9, 1.2, 1.3, 1.25, Z], [6, 1.2, 1.3, 1.2, Z], [11, .9, 1.05, .75, Z + .2], [15, .5, .62, .42, Z + .4], [16.1, .3, .36, .3, Z + .42]]);
  T.lubang.push(badan([[-14.2, .2, .7, .5, 3.1], [-13.8, .58, .8, .9, 3.1, 3], [-10.6, .62, .8, .9, 3.1, 3], [-10.2, .2, .7, .5, 3.1]], { n: 1, seg: 16 }));
  kanopi(K, 'kanopi_', [[-14.8, .06, .06, .1, 3.36], [-14.0, .5, .5, .2, 3.4], [-12.6, .62, .78, .2, 3.45], [-11, .58, .74, .2, 3.5], [-9.4, .1, .16, .1, 3.62]], 3.46, { cincin: [-13.7, -12.3, -10.9] });
  [[-12.9, 'pilot'], [-11.3, 'kopilot']].forEach(([y, p], i) => { kursiAwak(K, 'kursi' + i, [[0, y, 2.72]]); K.add('panel' + i, `${kotak(.95, .1, .4, 0, y - .75, 3.0, .03)} | add(${kotak(.9, .3, .05, 0, y - .7, 3.22, .02)})`, HITAM); K.add('kemudi' + i, pipa([[-.16, y - .5, 2.95], [-.15, y - .5, 2.8], [.15, y - .5, 2.8], [.16, y - .5, 2.95]], .02), HITAM); K.duduk(0, y, 2.72, p); });
  ruangBom(K, T, -4.6, -.2, .8, 1.5, { bahan: B });
  T.buat(A, { warna: [['perut', BAWAH(Z - .5), B], ['radom', ANTARA(-20, -15.6), PUTIH]] });
  T.cincin('garis', [-14.6, -9.6, -6.6, .6, 4.2, 7.5, 10.6, 13.4]); T.jalur('garis_sisi', -9, 12, Z + .5); bilahAntena(K, 'antena', T, [-7.5, 3]);
  K.add('hidung_kaca', `${T.kulit(-15.9, -14.9, .008, .03)} | intersect(${satukan([-1, 1].map(s => kotak(.6, .7, .3, s * .75, -15.4, Z - .1)))})`, KACA);
  K.ulang('meriam_ekor', silinder(.05, 1.1, 0, 0, 0, 'y', 10), [[-.16, 16.4, Z + .45], [.16, 16.4, Z + .45]], HITAM);
  const W = new Sayap([[.9, -6.3, 5.6, Z + 1.0, .11, .01, 1], [7.4, -1.75, 4.45, Z + .95, .1, .01, 1], [17.1, 5.05, 2.75, Z + .6, .09, .008], [17.7, 5.7, 1.5, Z + .58, .07, 0]]);
  W.pasang(K, 'sayap', { bahan: A, flap: [[1.6, 6.8, .74], [8.6, 16.6, .76]], rusuk: [4.4, 10.5, 13.6] });
  const x1 = 7.5, y1 = W.y(x1) - 3.4, z1 = Z - .75, x2 = 14.2, y2 = W.y(x2) - 2.0, z2 = Z + .1;
  naselJet(K, 'dalam', cermin([[x1 - .52, y1, z1], [x1 + .52, y1, z1]]), .55, 3.9, { bahan: A, gaya: 'lurus', hidung: .4, ekor: .8 }); naselJet(K, 'luar', cermin([[x2, y2, z2]]), .55, 3.9, { bahan: A, gaya: 'lurus', hidung: .4, ekor: .8 });
  DUA.forEach(([s, n]) => {
    K.add('pod_' + n, badan([[y1 + .4, .05, .25, .2, z1], [y1 + 1.2, .4, .45, .34, z1], [y1 + 3.2, .4, .45, .34, z1], [y1 + 4.6, .05, .1, .1, z1 + .2]], { seg: 16, n: 3 }) + ` | move(${s * x1},0,0)`, A);
    pilon(K, 'pilon_' + n, s * x1, z1 + .2, y1 + 1.0, 3.4, Z + .95, W.y(x1) + .1, 3.2, { bahan: A, t: .08 }); pilon(K, 'pilon2_' + n, s * x2, z2 + .3, y2 + 1.2, 2.6, Z + .75, W.y(x2) + .1, 2.4, { bahan: A, t: .1 });
    tangki(K, 'tangki_' + n, s * 11.2, W.y(11.2) + 1.0, Z - .15, .5, 6.2, A); pilon(K, 'pilon_tangki_' + n, s * 11.2, Z + .2, W.y(11.2) + .2, 2, Z + .8, W.y(11.2) + .5, 2, { bahan: A, t: .07 });
  });
  new Sayap([[.5, 11.0, 2.9, Z + 1.5, .1, 0], [4.7, 13.9, 1.6, Z + 1.55, .08, 0], [5.05, 14.3, .9, Z + 1.56, .06, 0]]).pasang(K, 'stabilo', { bahan: A, flap: [[1.0, 4.6, .7]] });
  new Sirip([[Z + .9, 9.4, 5.4, 0, .08], [Z + 1.5, 10.6, 4.2, 0, .1], [8.1, 14.0, 1.9, 0, .09], [8.5, 14.5, 1.1, 0, .06]]).pasang(K, 'sirip', { bahan: A, kemudi: { z0: 4.1, z1: 8.0, u: .72 }, rusuk: [5.6, 6.8] });
  kaki(K, 'sepeda', [[0, -7.2], [0, 3.4]], 1.6, .68, .44, { kolom: [-.36, .36] }); [-7.2, 3.4].forEach((y, i) => DUA.forEach(([s, n]) => pintuRoda(K, `pintu${i}_${n}`, s * .78, y, 1.15, 1.7, .6, s * 8, B)));
  kaki(K, 'cadik', cermin([[x1, y1 + 2.2]]), 1.4, .32, .2, { kolom: [-.17, .17], tiang: .06 });
});

/* ---------- PENGEBOM DELAPAN MESIN 1961 ---------- 48,5 × 56,4 × 12,4 m. Ciri: delapan mesin berpasangan di empat pod, sayap sapu panjang di bahu, badan bersisi rata, roda sepeda empat bogi + roda kecil ujung sayap, dua benjolan sensor di dagu, sirip tegak persegi. */
aset('pengebom-delapan-mesin-61', { nama: 'Pengebom delapan mesin 1961', kelompok: PB, acuan: 'B-52H', tahun: 1961, ukuran: [56.4, 48.5, 12.4], buka: ['bukaa'] }, K => {
  const A = CAT('#6e7674', .7, .08), A2 = CAT('#5d6462', .7, .08), Z = 3.35;
  const T = new Tubuh(K, [[-24.3, .05, .05, .05, 2.75], [-24.0, .5, .5, .42, 2.78], [-23.2, 1.0, .95, .85, 2.86], [-22, 1.32, 1.45, 1.15, 2.98, 2.2, 2.4], [-20.4, 1.48, 1.95, 1.5, 3.12, 2.5, 2.8], [-18, 1.52, 1.95, 1.75, Z, 3, 3.4], [6, 1.52, 1.95, 1.75, Z, 3, 3.4], [14, 1.3, 1.75, 1.45, Z + .1, 2.8, 3], [20, .95, 1.35, .95, Z + .3, 2.5], [23.4, .62, .8, .6, Z + .4], [24.2, .4, .5, .4, Z + .4]], { seg: 28 });
  kokpit(K, T, { y0: -22.6, y1: -18.9, zl: 2.95, yk: -20.7, yc: -20.6, lebar: .55, panes: [[2.5, 34, 4.05, 4.72], [38, 68, 4.05, 4.68], [72, 100, 4.1, 4.62], [104, 128, 4.2, 4.6]] });
  const rb = ruangBom(K, T, -7.2, 1.4, .95, 2.3, { bahan: A2 });
  bom(K, 'bom', deret(-5.6, -.2, 3).flatMap(y => [[-.42, y, rb.atas - .55], [.42, y, rb.atas - .55], [-.42, y, rb.atas - 1.15], [.42, y, rb.atas - 1.15]]), .23, 1.75);
  T.buat(A, { warna: [['radom', ANTARA(-30, -22.95), GELAP]], part: [['bukaa', 'kulit', `${kotak(4, 4.6, 5, -2, -20.65, 5.45)} | cut(${BAWAH(2.96)})`]] });
  T.cincin('garis', [-18.3, -14.5, -10.5, 3.6, 7.5, 11.5, 15.5, 19.5]); T.jalur('garis_sisi', -18, 14, 4.15, { n: 5 });
  K.ulang('dagu', `${bola(.36, .62, .42)} | add(${kotak(.34, .3, .34, 0, -.35, -.03, .05)})`, cermin([[.62, -22.0, 1.95]]), GELAP);
  T.pintu('palka_awak', -1, -17.4, 3.0, .8, 1.1); bilahAntena(K, 'antena', T, [-15, -9, 9]); bilahAntena(K, 'antena_perut', T, [-12.5, 4.2], { atas: -1 });
  const W = new Sayap([[1.2, -9.6, 10.6, 4.85, .13, .015, 1], [3, -8.3, 9.3, 4.85, .12, .015, 1], [18.3, 3.2, 5.9, 4.7, .1, .015], [27.6, 10.2, 3.6, 4.35, .09, .01], [28.2, 11.4, 2.2, 4.33, .07, 0]]);
  W.pasang(K, 'sayap', { bahan: A, flap: [[3.2, 9.4, .76], [11.6, 17.4, .76]], rusuk: [5, 14.5, 21, 24.5], tepi: A2 });
  // empat pod berisi dua mesin + pilon miring ke depan
  const pod = [10.4, 18.3].map(x => [x, W.y(x) - 3.7, W.di(x)[3] - 1.85]);
  naselJet(K, 'pod', cermin(pod.flatMap(([x, y, z]) => [[x - .68, y, z], [x + .68, y, z]])), .72, 3.9, { bahan: A2, ekor: .9, inti: .56, bilah: 14 });
  K.ulang('pod', badan([[.5, .06, .3, .25, .1], [1.4, .5, .55, .42, .08], [3.4, .5, .6, .42, .12], [5.6, .06, .2, .1, .45]], { seg: 18, n: 3 }), cermin(pod), A2);
  DUA.forEach(([s, n]) => pod.forEach(([x, y, z], i) => pilon(K, `pilon_${n}${i}`, s * x, z + .3, y + 1.3, 4.6, z + 1.9, W.y(x) + .3, 4.2, { bahan: A, t: .09 })));
  // tangki luar + rudal jelajah di pilon dalam
  const yr = W.y(6.4) + 1.2, rj = cermin([[5.98, yr, 3.33], [6.82, yr, 3.33], [6.4, yr, 2.7]]);
  K.ulang('rudal', badan([[-3.1, .03, .03, .03, 0], [-2.8, .22, .16, .2, 0, 2.6], [-1.8, .34, .28, .3, 0, 3], [1.8, .34, .28, .3, 0, 3], [3.1, .18, .18, .18, 0]], { seg: 16, n: 2 }), rj, CAT('#c3c6bd', .6));
  K.ulang('rudal_sirip', `${kotak(.95, .3, .03, 0, 2.7, 0)} | add(${kotak(.03, .4, .5, 0, 2.7, .28)})`, rj, CAT('#a9ada4', .6));
  DUA.forEach(([s, n]) => {
    tangki(K, 'tangki_' + n, s * 23.4, W.y(23.4) + 1.2, 3.35, .5, 5.2, A2); pilon(K, 'pilon_tangki_' + n, s * 23.4, 3.6, W.y(23.4) + .2, 1.8, 4.5, W.y(23.4) + .6, 1.8, { bahan: A2, t: .08 });
    pilon(K, 'pilon_rudal_' + n, s * 6.4, 3.45, yr - 2.4, 5.4, 4.7, W.y(6.4) + .6, 4.6, { bahan: A2, t: .06 });
  });
  new Sayap([[.7, 16.4, 5.1, 4.3, .1, 0], [7.4, 21.0, 2.6, 4.45, .08, 0], [7.9, 21.6, 1.6, 4.46, .07, 0]]).pasang(K, 'stabilo', { bahan: A, flap: [[1.4, 7.2, .72]] });
  new Sirip([[4.9, 14.6, 7.0, 0, .1], [5.6, 15.3, 6.3, 0, .1], [11.9, 20.0, 2.9, 0, .09], [12.4, 20.6, 2.0, 0, .06]]).pasang(K, 'sirip', { bahan: A, kemudi: { z0: 5.6, z1: 11.7, u: .8 }, rusuk: [7.7, 9.8] });
  K.add('sirip_pangkal', badan([[10, .04, .05, .1, 5.0], [14.5, .22, .35, .4, 5.0], [21.5, .2, .4, .5, 4.9], [23, .05, .1, .2, 4.8]], { seg: 14, n: 3 }), A);
  // bogi sepeda depan & belakang + roda kecil ujung sayap
  kaki(K, 'bogi', cermin([[1.02, -10.4], [1.02, 4.6]]), 2.1, .62, .4, { kolom: [-.27, .27], penopang: [1.2, 1.9] }); K.ulang('pintu_roda', kotak(.04, 1.7, .8), cermin([[1.72, -10.4, 1.45], [1.72, 4.6, 1.45]]), A2);
  kaki(K, 'cadik', cermin([[25.4, W.y(25.4) + 1.6]]), 4.3, .38, .22, { kolom: [0], tiang: .07 });
});

/* ---------- PENGEBOM DELTA SUPERSONIK 1956 ---------- 29,5 × 17,3 × 8,9 m. Ciri: sayap delta lancip tanpa ekor datar, empat mesin di pod terpisah, badan ramping berpinggang, tabung raksasa berisi bom dan bahan bakar di bawah perut, kaki roda sangat tinggi. */
aset('pengebom-delta-supersonik-56', { nama: 'Pengebom delta supersonik 1956', kelompok: PB, acuan: 'B-58 Hustler', tahun: 1956, ukuran: [17.3, 29.5, 8.9] }, K => {
  const A = CAT('#bcc2c4', .34, .55), Z = 4.0;
  const T = new Tubuh(K, [[-13.2, .1, .1, .1, Z - .1], [-12, .34, .34, .34, Z - .06], [-10, .62, .66, .62, Z], [-7.5, .78, .86, .78, Z], [-3, .74, .86, .74, Z], [2, .62, .78, .62, Z], [7, .56, .7, .56, Z], [11, .34, .44, .34, Z + .05], [13.6, .08, .1, .08, Z + .1]], { seg: 28 });
  K.add('pitot', `${silinder(.03, 1.9, 0, -14.1, Z - .1, 'y', 8)} | add(cone(0.03,0.1,0.5,segs=12) | rot(90,0,0) | move(0,-13.2,${Z - .1}))`, HITAM);
  T.lubang.push(badan([[-10.6, .2, .4, .4, Z + .4], [-10.2, .5, .5, .6, Z + .4, 3], [-8.6, .52, .5, .6, Z + .4, 3], [-8.3, .2, .4, .4, Z + .4]], { n: 1, seg: 16 }));
  kanopi(K, 'kanopi_', [[-11.3, .05, .05, .1, Z + .42], [-10.3, .42, .52, .2, Z + .42], [-9.2, .52, .74, .2, Z + .42], [-7.6, .3, .5, .2, Z + .5]], Z + .5, { cincin: [-10.3, -9.0], balok: true });
  isiKokpit(K, { X: [0], y: -9.2, zl: Z - .12, w: .5, tinggi: .36, panelY: .7, dinding: GELAP, yb: -8.5, wb: .4, hb: .7 }); K.duduk(0, -9.2, Z + .24, 'pilot');
  T.jendela('jendela', [-7.0, -5.2], Z + .45, { w: .2, h: .16 });
  T.buat(A); T.cincin('garis', [-11.6, -7.9, -6.1, -4.2, -.5, 3.5, 7.4, 10]); K.ulang('palka', kotak(.7, 1.1, .03), [[0, -6.9, T.z(-6.9) + .0], [0, -5.1, T.z(-5.1) + .0]], CAT('#8f9698', .5, .3));
  const W = new Sayap([[.4, -6.6, 15.9, Z - .25, .045, 0], [2.9, -2.3, 11.4, Z - .27, .045, 0], [8.2, 6.9, 2.3, Z - .32, .04, 0], [8.65, 7.7, .9, Z - .33, .04, 0]]);
  W.pasang(K, 'sayap', { bahan: A, flap: [[1, 4.6, .84], [4.9, 7.8, .72]], rusuk: [3.8, 5.8] });
  const x1 = 3.55, y1 = -1.6, x2 = 6.5, y2 = 3.2;
  naselJet(K, 'dalam', cermin([[x1, y1, Z - 1.35]]), .52, 7.0, { bahan: A, gaya: 'lurus', hidung: .5, mulut: .84, ekor: .9, bilah: 12 }); naselJet(K, 'luar', cermin([[x2, y2, Z - 1.0]]), .52, 6.6, { bahan: A, gaya: 'lurus', hidung: .5, mulut: .84, ekor: .9, bilah: 12 });
  K.ulang('kerucut_mulut', bubutY([[0, -.2], [.26, -.2], [.12, .25], [0, .55]], 0, 0, 0, 16), cermin([[x1, y1, Z - 1.35], [x2, y2, Z - 1.0]]), A);
  DUA.forEach(([s, n]) => { pilon(K, 'pilon1_' + n, s * x1, Z - 1.0, y1 + 1.2, 5, Z - .3, y1 + 2.4, 5, { bahan: A, t: .05 }); pilon(K, 'pilon2_' + n, s * x2, Z - .6, y2 + .9, 5, Z - .3, y2 + 1.2, 4, { bahan: A, t: .07 }); });
  K.add('pod_perut', badan([[-9.2, .03, .03, .03, 2.2], [-7.6, .34, .34, .34, 2.22], [-5, .72, .74, .74, 2.28], [3, .74, .76, .76, 2.3], [6.8, .42, .42, .42, 2.4], [8.4, .06, .06, .06, 2.45]], { seg: 24 }), CAT('#d5d7d3', .5, .2));
  K.add('pod_pilon', prismaX([[-5.4, 2.8], [4.2, 2.8], [5.2, Z - .4], [-4.4, Z - .4]], -.14, .14), A); K.ulang('pod_sirip', kotak(1.5, 1.1, .05), [[0, 7, 2.4]], A);
  new Sirip([[Z + .4, 6.4, 6.2, 0, .05], [Z + .9, 7.6, 5.0, 0, .05], [8.6, 12.2, 1.9, 0, .045], [8.9, 12.6, 1.4, 0, .04]]).pasang(K, 'sirip', { bahan: A, kemudi: { z0: 5.0, z1: 8.4, u: .74 }, rusuk: [6.6] });
  kaki(K, 'hidung', [[0, -7.9]], Z - .5, .29, .18, { kolom: [-.17, .17], tiang: .1, penopang: [1.6, Z - .7] });
  kaki(K, 'utama', cermin([[2.25, 2.4]]), Z - .4, .29, .16, { kolom: [-.42, -.2, .2, .42], baris: [-.36, .36], tiang: .1, penopang: [-1.6, Z - .5] });
  DUA.forEach(([s, n]) => pintuRoda(K, 'pintu_' + n, s * 2.85, 2.2, Z - 1.1, 2.2, 1.1, s * -8, A)); K.ulang('pintu_hidung', kotak(.03, 1.9, .7), cermin([[.34, -6.9, 2.75]]), A);
});
if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-besar.mjs', ASET);
