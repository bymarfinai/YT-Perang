// Alat keluarga helikopter untuk kit-alut-heli*.mjs. Tidak membuat aset sendiri.
// Kesepakatan semua helikopter: tiang rotor utama di x = 0, y = 0 (rotor tandem/miring: titik tengah badan), DEPAN di −y, roda/ski di z = 0.
// Rotor = part r_rotor (sumbu y engine; tandem & koaksial punya r_rotorb), rotor ekor = r_ekor (sumbu x), pintu geser r_pintul/r_pintur (pz, diam = TERBUKA),
// pintu belakang r_ramp (x), menara senjata r_menara (y) + r_laras (x), bola pengintai r_mata (y), rotor miring r_naselh… (x).
// Sisi "l" = x negatif, "r" = x positif (dilihat dari depan ke layar; kiri pilot yang sebenarnya = x positif).
import {
  Rakit, badan, penampang, loftX, loftY, airfoil, sayap, sirip, prismaX, prismaY, prismaZ, kotak, silinder, bola, pipa, bubut, bubutY, bubutX,
  deret, lingkar, susut, rrect, cr, lengkung, DUA, CAT, M, hex, f, pts2, P, HITAM, BENING, KANVAS, KANVAS_TUA, KROM, KARET, BESI, SENJATA, LAMPU, LAMPU_MERAH,
} from './alat-perang.mjs';

export const DATA = {};   // berkas alat: tidak ada aset
export const HIJAU = M('skyglass', hex('#2c9a57'), .3);
export const LAYAR = M('glass', hex('#2f4a45'), .2);
export const ALU = M('zinc', hex('#8b8f8c'), .5, .3);
export const JOK = M('canvas', hex('#5d5a46'), .95);
export const JOK_ABU = M('canvas', hex('#4b4e50'), .95);
export const BILAH = CAT('#34373a', .6);
export const KUNING = CAT('#c9a23c', .6);
export const LENSA = M('glass', hex('#22343c'), .1);
export const gab = daftar => daftar.length ? daftar.reduce((a, b) => `${a} | add(${b})`) : null;

/* =============== bentuk =============== */
// sudut poligon dibulatkan sejauh r, arah dinormalkan berlawanan jarum jam
export function tumpul(poli, r = .06, n = 3) {
  const N = poli.length, luas = poli.reduce((a, p, i) => a + p[0] * poli[(i + 1) % N][1] - poli[(i + 1) % N][0] * p[1], 0);
  const Q = luas < 0 ? [...poli].reverse() : poli;
  if (r <= 0) return Q;
  return Q.flatMap((p, i) => {
    const a = Q[(i + N - 1) % N], b = Q[(i + 1) % N], la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]);
    const d = Math.min(r, la * .42, lb * .42), A = p.map((v, k) => v + ((a[k] - v) / la) * d), B = p.map((v, k) => v + ((b[k] - v) / lb) * d);
    return deret(0, 1, n + 1).map(t => p.map((v, k) => (1 - t) ** 2 * A[k] + 2 * t * (1 - t) * v + t * t * B[k]));
  });
}

/** Lambung = badan memanjang. st = [[y, setengahLebar, zBawah, zAtas, kekotakanAtas, kekotakanBawah, zLebar], …] dari depan ke belakang.
 *  hidung/buntut = [panjang, zUjung, pangkat, sisa] → ujungnya dibulatkan mulus menuju zUjung (sisa = bagian ukuran yang tersisa di ujung). */
export class Lambung {
  constructor(st, { n = 3, seg = 26, hidung = null, buntut = null, xc = 0 } = {}) {
    this.L = st.map(([y, a, zb, zt, ea = 2.6, eb = ea, zc = (zb + zt) / 2]) => [y, a, zb, zt, ea, eb, zc]);
    Object.assign(this, { n, seg, hidung, buntut, xc, y0: st[0][0], y1: st.at(-1)[0] });
    const L = this.L, iris = L.slice(1).map((s, i) => s.map((v, j) => (v - L[i][j]) / (s[0] - L[i][0])));
    this.g = L.map((s, i) => s.map((_, j) => {
      const a = iris[i - 1]?.[j], b = iris[i]?.[j];
      return a === undefined ? b : b === undefined ? a : a * b <= 0 ? 0 : (2 * a * b) / (a + b);
    }));
    const ys = new Set();
    for (let i = 0; i < L.length - 1; i++) for (let k = 0; k < n; k++) ys.add(+(L[i][0] + ((L[i + 1][0] - L[i][0]) * k) / n).toFixed(4));
    ys.add(this.y1);
    const bulat = (y0, arah, p) => { for (const [a, b] of [[0, p]]) deret(0, 1, 7).forEach(u => ys.add(+(y0 + arah * (a + (b - a) * u * u)).toFixed(4))); };
    if (hidung) { for (const y of [...ys]) if (y < this.y0 + hidung[0] - 1e-6 && y > this.y0) ys.delete(y); bulat(this.y0, 1, hidung[0]); }
    if (buntut) { for (const y of [...ys]) if (y > this.y1 - buntut[0] + 1e-6 && y < this.y1) ys.delete(y); bulat(this.y1, -1, buntut[0]); }
    this.ys = [...ys].sort((a, b) => a - b);
  }
  /** bak kokpit: rongga kasar (hemat titik) di dalam kanopi ini, dari ujung ke ujung dikurangi m */
  bak(d = .05, m = [.09, .09]) { const k = this.kasar ||= new Lambung(this.L, { n: 1, seg: 18, xc: this.xc }); return k.loft(-d, this.y0 + m[0] + (d - .05), this.y1 - m[1] - (d - .05)); }
  /** [a, zb, zt, ea, eb, zc] di y */
  di(y) {
    const L = this.L, yy = Math.min(this.y1, Math.max(this.y0, y));
    let i = L.findIndex(s => s[0] >= yy) - 1;
    i = Math.max(0, i);
    const h = L[i + 1][0] - L[i][0], t = (yy - L[i][0]) / h, t2 = t * t, t3 = t2 * t;
    let q = L[i].map((v, j) => (n1 => n1)((2 * t3 - 3 * t2 + 1) * v + (t3 - 2 * t2 + t) * h * this.g[i][j] + (-2 * t3 + 3 * t2) * L[i + 1][j] + (t3 - t2) * h * this.g[i + 1][j])).slice(1);
    const kecil = ([p, zh, k = 2, sisa = .02], jarak) => {
      if (jarak >= p) return;
      const u = Math.max(0, jarak / p), s = Math.max(sisa, (1 - (1 - u) ** k) ** (1 / k));
      q = [q[0] * s, zh + (q[1] - zh) * s, zh + (q[2] - zh) * s, q[3], q[4], zh + (q[5] - zh) * s];
    };
    if (this.hidung) kecil(this.hidung, yy - this.y0);
    if (this.buntut) kecil(this.buntut, this.y1 - yy);
    return q;
  }
  iris(y, d = 0) {
    const [a, zb, zt, ea, eb, zc] = this.di(y);
    return penampang(Math.max(.006, a + d), Math.max(.006, zt - zc + d), Math.max(.006, zc - zb + d), zc, ea, eb, this.seg, this.xc);
  }
  /** bentuk padat; d = ditebalkan (+) / disusutkan (−), hanya ruas y1..y2 */
  loft(d = 0, y1 = this.y0, y2 = this.y1) {
    const ys = [y1, ...this.ys.filter(y => y > y1 + .012 && y < y2 - .012), y2];
    return loftY(ys.map(y => [y, this.iris(y, d)]));
  }
  /** rongga terbuka di ujung (mulut isap, pipa): dari luar ujung ke dalam sejauh p */
  lubang(t, p, ujung = 'depan') {
    const y = ujung === 'depan' ? this.y0 : this.y1, a = ujung === 'depan' ? 1 : -1, q = this.iris(y, -t);
    return loftY([[y - a * .06, q], [y + a * .01, this.iris(y + a * .01, -t)], [y + a * p, this.iris(y + a * p, -t)]]);
  }
  /** setengah lebar kulit di ketinggian z */
  x(y, z, d = 0) {
    const [a, zb, zt, ea, eb, zc] = this.di(y), at = z >= zc, h = at ? zt - zc : zc - zb, e = at ? ea : eb;
    return a * Math.max(0, 1 - Math.min(1, Math.abs(z - zc) / h) ** e) ** (1 / e) + d;
  }
  /** setengah lebar kulit bersegi (persis seperti yang dirender) */
  xs(y, z) {
    const p = this.iris(y).map(([x, q]) => [x - this.xc, q]).filter(q => q[0] >= -1e-6).sort((a, b) => a[1] - b[1]);
    if (z < p[0][1] - .02 || z > p.at(-1)[1] + .02) return null;
    for (let i = 1; i < p.length; i++) if (z <= p[i][1]) { const t = (z - p[i - 1][1]) / Math.max(1e-6, p[i][1] - p[i - 1][1]); return p[i - 1][0] + (p[i][0] - p[i - 1][0]) * Math.max(0, t); }
    return p.at(-1)[0];
  }
  /** garis tepi jendela/panel J menempel di kulit → daftar jalur titik 3D (null bila keluar dari kulit) */
  jejak(J, langkah = .42) {
    const p0 = tumpul(J.poli, J.r, 2), rapat = [];
    p0.forEach(q => { const a = rapat.at(-1); if (!a || Math.hypot(a[0] - q[0], a[1] - q[1]) > .038) rapat.push(q); });
    if (Math.hypot(rapat[0][0] - rapat.at(-1)[0], rapat[0][1] - rapat.at(-1)[1]) < .038) rapat.pop();
    const p = rapat.flatMap((q, i) => { const b = rapat[(i + 1) % rapat.length], n = Math.max(1, Math.round(Math.hypot(b[0] - q[0], b[1] - q[1]) / langkah)); return Array.from({ length: n }, (_, k) => q.map((v, j) => v + ((b[j] - v) * k) / n)); });
    p.push(p[0]);
    return J.S.flatMap(s => {
      const T = p.map(([u, v]) => {
        if (J.jenis === 'x') { if (u < this.y0 || u > this.y1) return null; const x = this.xs(u, v); return x === null || x < J.batas[0] ? null : [this.xc + s * x, u, v]; }
        if (J.jenis === 'z') { if (v < this.y0 || v > this.y1 || Math.abs(u) > this.di(v)[0]) return null; return [s * u, v, this.z(v, u, J.batas[1] > this.di(v)[5])]; }
        let a = Math.max(this.y0, J.batas[0]), b = Math.min(this.y1, J.batas[1]);
        const isi = y => { const x = this.xs(y, v); return x !== null && x > Math.abs(u) + .001; };
        if (isi(a) || !isi(b)) return null;
        for (let k = 0; k < 16; k++) { const m = (a + b) / 2; if (isi(m)) b = m; else a = m; }
        return [s * u, b, v];
      });
      const jalur = [[]];
      T.forEach(t => { if (t) jalur.at(-1).push(t); else if (jalur.at(-1).length) jalur.push([]); });
      return jalur.filter(j => j.length > 2);
    });
  }
  /** tinggi kulit di sisi x; atas = false → perut */
  z(y, x = 0, atas = true) {
    const [a, zb, zt, ea, eb, zc] = this.di(y), e = atas ? ea : eb, h = atas ? zt - zc : zc - zb;
    return zc + (atas ? 1 : -1) * h * Math.max(0, 1 - Math.min(1, Math.abs(x - this.xc) / a) ** e) ** (1 / e);
  }
}

/** jendela/bukaan: pemotong berbentuk prisma. JX = siluet samping [[y,z]…] selebar x0..x1 (kiri+kanan), JY = tampak depan [[x,z]…] sedalam y0..y1, JZ = denah [[x,y]…] setinggi z0..z1.
 *  dua = cerminkan ke sisi satunya; sisi = −1/1 hanya satu sisi (x0..x1 tetap positif) */
const tanda = (fn, info) => Object.assign(fn, info);
export const JX = (poli, [x0, x1] = [.25, 5], { r = .06, dua = true, sisi = 0 } = {}) => tanda(d => {
  const p = tumpul(d ? susut(tumpul(poli, 0), -d) : poli, r + Math.max(0, d)), S = sisi ? [sisi] : dua && x0 > 0 ? [1, -1] : [1];
  return gab(S.map(s => prismaX(p, ...(s > 0 ? [x0 - d, x1] : [-x1, -x0 + d]))));
}, { jenis: 'x', poli, r, S: sisi ? [sisi] : [1, -1], batas: [x0, x1] });
export const JY = (poli, [y0, y1], { r = .06, dua = false } = {}) => tanda(d => {
  const p = tumpul(d ? susut(tumpul(poli, 0), -d) : poli, r + Math.max(0, d));
  return gab([p, ...(dua ? [p.map(([x, z]) => [-x, z]).reverse()] : [])].map(q => prismaY(q, y0 - d, y1 + d)));
}, { jenis: 'y', poli, r, S: dua ? [1, -1] : [1], batas: [y0, y1] });
export const JZ = (poli, [z0, z1], { r = .06, dua = false } = {}) => tanda(d => {
  const p = tumpul(d ? susut(tumpul(poli, 0), -d) : poli, r + Math.max(0, d));
  return gab([p, ...(dua ? [p.map(([x, y]) => [-x, y]).reverse()] : [])].map(q => prismaZ(q, z0 - d, z1 + d)));
}, { jenis: 'z', poli, r, S: dua ? [1, -1] : [1], batas: [z0, z1] });
/** kaca datar kanopi berbingkai: ruas antar rusuk Y[]; ambang = [[y,z], …]; tiap ruas = kaca samping + kaca atap */
export function panelDatar(kan, Y, ambang, { g = .035, tepi = .07, atap = true, dari = .15 } = {}) {
  const amb = y => { const i = Math.max(1, ambang.findIndex(q => q[0] >= y)), [a, b] = [ambang[i - 1], ambang[i] || ambang.at(-1)]; return a[1] + ((b[1] - a[1]) * Math.min(1, Math.max(0, (y - a[0]) / (b[0] - a[0] || 1)))); };
  return Y.slice(0, -1).flatMap((y, i) => {
    const a = y + g, b = Y[i + 1] - g, ys = [a, ...kan.ys.filter(q => q > a + .05 && q < b - .05), b], puncak = q => kan.di(q)[2] - tepi;
    const isi = ys.filter(q => puncak(q) > amb(q) + .05), hasil = [];
    if (isi.length > 1) hasil.push(JX([...isi.map(q => [q, amb(q)]), ...isi.reverse().map(q => [q, puncak(q)])], [dari, 5], { r: .025 }));
    if (atap) hasil.push(JZ([...ys.map(q => [kan.di(q)[0] - tepi, q]), ...[...ys].reverse().map(q => [-kan.di(q)[0] + tepi, q])], [amb((a + b) / 2) - .1, 9], { r: .025 }));
    return hasil;
  });
}
/** kaca kanopi melengkung: tiap ruas satu lembar kiri + kanan sampai garis tengah */
export const panelLengkung = (Y, zk, { g = .04, x0 = .04, naik = 0 } = {}) => Y.slice(0, -1).map((y, i) => JX([[y + g, zk + i * naik], [Y[i + 1] - g, zk + (i + 1) * naik], [Y[i + 1] - g, 9], [y + g, 9]], [x0, 5], { r: .03 }));
/** segi empat [[a0,b0],[a1,b1]] → poligon */
export const segi = (a0, b0, a1, b1) => [[a0, b0], [a1, b0], [a1, b1], [a0, b1]];

const garis3 = (titik, r) => `tube([${titik.map(t => P(...t)).join(',')}], r=${f(r)}, segs=4)`;
/* =============== perakit helikopter =============== */
let acak = 7;
const rnd = () => ((acak = (acak * 16807) % 2147483647) / 2147483647);
export class Heli extends Rakit {
  constructor(kunci, { cat = '#6a7050', cat2, garis, kabin = '#3d4034' } = {}) {
    super(kunci);
    const gelap = (h, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(h.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
    this.A = CAT(cat, .62);
    this.B = CAT(cat2 || gelap(cat, .84), .62);
    this.G = CAT(garis || gelap(cat, .62), .7);
    this.D = CAT(kabin, .8);
    Object.assign(this, { poros: {}, anak: {}, gerak: {}, titik: { duduk: [], berdiri: [], kamera: [] }, warna: cat, ruang: null, seri: 0 });
    acak = [...kunci].reduce((a, c) => a + c.charCodeAt(0) * 31, 77);
  }
  porosnya(id, [x, y, z], gerak, induk) {
    this.poros[id] = [x, z, -y].map(v => +v.toFixed(3));
    if (gerak) this.gerak[id] = gerak;
    if (induk) this.anak[id] = induk;
  }
  duduk(x, y, z, rz, nama, lantai = .42) { this.titik.duduk.push([+x.toFixed(3), +z.toFixed(3), +(-y).toFixed(3), +rz.toFixed(3), nama, { lantai, maju: .45 }]); }

  /** Kulit utama berongga + kaca + bingkai karet + garis panel.
   *  lam Lambung · ruang [y1,y2] rongga kabin · dasar/langit = batas z rongga · kaca [J…] · bukaan [J…] (tembus tanpa kaca) · tambah [bentuk] disatukan dulu · loreng [[bahan, [bentuk]], …]
   *  garis: { cincin: [y…], datar: [[z,y1,y2]…], pintu: [J…] } */
  kulitUtama(lam, { nama = 'badan', t = .045, ruang = null, dasar = null, langit = null, kaca = [], bukaan = [], tambah = [], kurang = [], loreng = [], garis = {}, bahan = this.A, kacaBahan = BENING, bingkai = .028, bingkaiBahan = HITAM, belah = null, bak = null } = {}) {
    const N = nama;
    this.lam = lam;
    this.temp(`${N}k`, [lam.loft(), ...tambah.map(b => `add(${b})`)].join(' | '));
    if (ruang) {
      const batas = (dasar !== null || langit !== null) ? ` | intersect(${kotak(12, 60, (langit ?? 20) - (dasar ?? -20), 0, 0, ((langit ?? 20) + (dasar ?? -20)) / 2)})` : '';
      this.temp(`${N}ruang`, lam.loft(-t, ...ruang) + batas);
      this.ruang = `_${N}ruang`;
    }
    const K0 = kaca.map(j => j(0)), B0 = bukaan.map(j => j(0));
    if (kaca.length) this.temp(`${N}kaca`, gab(K0));
    this.jendela = [...kaca, ...bukaan];
    this.lubangKulit = [...K0, ...B0, ...kurang];
    const lubang = [...(ruang ? [`_${N}ruang`] : []), ...(kaca.length ? [`_${N}kaca`] : []), ...B0, ...kurang];
    const jadi = [`_${N}k`, ...lubang.map(b => `cut(${b})`)].join(' | ');
    const bagi = (nm, bentuk, bh) => {
      if (!belah) return this.add(nm, bentuk, bh);
      const tt = `${N}b${this.seri++}`;
      this.temp(tt, bentuk);
      this.add(`r_${belah[0]}_${nm}`, `_${tt} | intersect(${belah[1]})`, bh);
      this.add(nm, `_${tt} | cut(${belah[1]})`, bh);
    };
    if (loreng.length) {
      this.temp(`${N}j`, jadi);
      const semua = loreng.map(([, b], i) => { this.temp(`${N}l${i}`, gab(b)); return `_${N}l${i}`; });
      loreng.forEach(([bh], i) => bagi(`${N}_loreng${i}`, [`_${N}j | intersect(${semua[i]})`, ...semua.slice(0, i).map(b => `cut(${b})`)].join(' | '), bh));
      bagi(N, [`_${N}j`, ...semua.map(b => `cut(${b})`)].join(' | '), bahan);
    } else bagi(N, jadi, bahan);
    if (kaca.length && ruang) bagi(`${N}_kaca`, `_${N}k | intersect(_${N}kaca) | cut(_${N}ruang)`, kacaBahan);
    // garis panel & bingkai: pita/pipa tipis yang mengikuti kulit
    const { cincin = [], datar = [], pintu = [] } = garis, rongga = [...(ruang ? [ruang] : []), ...(bak ? [bak] : [])];
    const didalam = y => rongga.some(([p, q]) => y > p - .03 && y < q + .03), G = cincin.filter(y => !didalam(y)).map(y => lam.loft(.006, y - .008, y + .008)), jejakG = G.map((_, i) => [[-9, cincin.filter(y => !didalam(y))[i], 1.6]]);   // jejakG = titik tiap garis, dibaca belahSisi
    const dalam = cincin.filter(didalam);
    if (dalam.length) G.push(`${lam.loft(.006, Math.min(...dalam) - .1, Math.max(...dalam) + .1)} | cut(_${N}k) | intersect(${gab(dalam.map(y => kotak(9, .016, 9, 0, y, 2)))})${[...(kaca.length ? [`_${N}kaca`] : []), ...B0].map(q => ` | cut(${q})`).join('')}`);
    if (dalam.length) jejakG.push(dalam.map(y => [-9, y, 1.6]));
    if (datar.length) jejakG.push(datar.flatMap(([z, p, q]) => deret(p, q, 9).map(y => [-9, y, z])));
    if (datar.length) G.push(gab(datar.flatMap(([z, p, q]) => [1, -1].map(s => garis3(deret(p, q, Math.max(2, Math.round((q - p) / .6))).map(y => [s * lam.xs(y, z), y, z]), .009)))));
    const Gp = pintu.flatMap(j => lam.jejak(j)).map(t => garis3(t, .009));
    if (Gp.length) { G.push(gab(Gp)); jejakG.push(pintu.flatMap(j => lam.jejak(j)).flat()); }
    G.forEach((q, i) => { bagi(`${N}_garis`, q, this.G); this.isi.at(-1).jejak = jejakG[i]; });
    if (kaca.length && bingkai) bagi(`${N}_bingkai`, gab(kaca.flatMap(j => lam.jejak(j)).map(t => garis3(t, bingkai / 2))), bingkaiBahan);
  }
  /** Tampilan potong: dinding sisi x negatif (di luar x, ruas y, setinggi z) jadi part r_bukaa_*. belah = nama yang dibelah wilayah itu, pindah = nama yang ikut seluruhnya */
  belahSisi({ x = -.35, y: [a, b], z: [c, d], belah = /^badan/, pindah = null }) {
    const w = kotak(8, b - a, d - c, x - 4, (a + b) / 2, (c + d) / 2), baru = [];
    this.isi.forEach(q => {
      if (!q.nama || q.nama.startsWith('r_')) return baru.push(q);
      if (pindah?.test(q.nama)) return baru.push({ ...q, nama: `r_bukaa_${q.nama}` });
      const kena = ([px, py, pz]) => px < x && py > a + .02 && py < b - .02 && pz > c + .02 && pz < d - .02;
      if (!belah.test(q.nama) || (q.jejak && !q.jejak.some(kena))) return baru.push(q);
      if (q.titik) {   // benda berulang: dipilah per titik
        [[true, 'r_bukaa_'], [false, '']].forEach(([ya, awal]) => { const T = q.titik.filter(p => kena(p) === ya); if (T.length) baru.push({ ...q, nama: awal + q.nama, titik: T, putar: q.putar?.filter((_, i) => kena(q.titik[i]) === ya) }); });
        return;
      }
      const t = `sisi${this.seri++}`;
      baru.push({ temp: `_${t} = ${q.bentuk}` }, { ...q, nama: `r_bukaa_${q.nama}`, bentuk: `_${t} | intersect(${w})` }, { ...q, bentuk: `_${t} | cut(${w})` });
    });
    this.isi = baru;
    return w;
  }
  /** badan tambahan (selubung mesin, sponson, tonjolan) yang dipotong rongga kabin */
  tutup(nama, bentuk, bahan = this.A, kurang = []) { this.add(nama, [bentuk, ...(this.ruang ? [`cut(${this.ruang})`] : []), ...kurang.map(b => `cut(${b})`)].join(' | '), bahan); }
  /** nasel mesin dari Lambung: isap/buang = kedalaman mulut berongga */
  nasel(nama, lam, { isap = 0, buang = 0, t = .035, bahan = this.A, bibir = null, kurang = [] } = {}) {
    this.tutup(nama, lam.loft(), bahan, [...(isap ? [lam.lubang(t, isap)] : []), ...(buang ? [lam.lubang(t, buang, 'belakang')] : []), ...kurang]);
    if (isap) this.add(`${nama}_isap`, loftY([[lam.y0 + isap - .05, lam.iris(lam.y0 + isap, -t * .8)], [lam.y0 + isap - .02, lam.iris(lam.y0 + isap, -t * .8)]]), HITAM);
    if (buang) this.add(`${nama}_buang`, loftY([[lam.y1 - buang + .02, lam.iris(lam.y1 - buang, -t * .8)], [lam.y1 - buang + .05, lam.iris(lam.y1 - buang, -t * .8)]]), HITAM);
    if (bibir) this.add(`${nama}_bibir`, `${lam.loft(.006, lam.y0 - .004, lam.y0 + .05)} | cut(${lam.lubang(t * .9, .3)})`, bibir);
  }
  /** Pintu geser di kedua sisi: poli siluet samping [y,z]; diam TERBUKA (mundur dy, keluar `keluar`); part r_pintul/r, tutup = pz + dy */
  pintuGeser(poli, dy, { jendela = [], keluar = .07, sisi = [-1, 1], t = .04, bahan = this.A, rel = true, gagang = [.12, .45], id = 'pintu' } = {}) {
    const ys = poli.map(q => q[0]), zs = poli.map(q => q[1]), [ya, yb, za, zb] = [Math.min(...ys), Math.max(...ys), Math.min(...zs), Math.max(...zs)];
    sisi.forEach(s => {
      const n = s < 0 ? 'l' : 'r', a = `r_${id}${n}`, J = q => JX(q, [.2, 5], { sisi: s, r: .05 })(0), g = ` | move${P(s * keluar, dy, 0)}`, dalam = this.lam.loft(-t, ya - .2, yb + .2);
      this.temp(`${id}${n}`, `_badank | intersect(${J(poli)}) | cut(${dalam})`);
      this.add(`${a}_daun`, [`_${id}${n}`, ...jendela.map(q => `cut(${J(q)})`)].join(' | ') + g, bahan);
      if (jendela.length) this.add(`${a}_kaca`, `_${id}${n} | intersect(${gab(jendela.map(J))}) | scale(.997,1,1)${g}`, BENING);
      const yg = ya + gagang[0], zg = za + gagang[1];
      this.add(`${a}_gagang`, kotak(.035, .05, .17, s * (this.lam.x(yg, zg) + keluar + .012), yg + dy, zg, .008), HITAM);
      if (rel) [zb + .03, za - .03].forEach((z, i) => this.add(`rel_${id}${i}${n}`, pipa(deret(ya + .1, yb + dy, 6).map(y => [s * (this.lam.x(y, z) + .02), y, z]), .018), this.G));
      this.gerak[`${id}${n}`] = ['pz', 0, +(dy - .02).toFixed(2)];
    });
  }
  /** Kanopi berbingkai di atas badan: kulit tipis lam2 di luar badan utama; panel [J…] jadi kaca, sisanya bingkai. Bak kokpitnya: masukkan lam2.bak() ke `kurang` kulitUtama lebih dulu. */
  kanopi(lam2, panel, { nama = 'kanopi', t = .028, bahan = this.A, kaca = BENING, bak = null, id = null, mb = [.09, .09] } = {}) {
    const a = id ? `r_${id}_` : '';
    this.temp(`${nama}s`, `${lam2.loft()} | cut(${lam2.loft(-t, lam2.y0 + t, lam2.y1 - t)}) | cut(_badank)`);
    this.temp(`${nama}p`, gab(panel.map(j => j(0))));
    this.add(`${a}${nama}`, `_${nama}s | cut(_${nama}p)`, bahan);
    this.add(`${a}${nama}_kaca`, `_${nama}s | intersect(_${nama}p)`, kaca);
    if (bak) this.add(`${nama}_bak`, `${lam2.bak(.053, mb)} | cut(${lam2.bak(.07, mb)}) | intersect(${kotak(9, 60, 9, 0, 0, bak - 4.5)})`, this.D);
  }

  /* ---------- rotor ---------- */
  /** Rotor utama. n bilah, a0 = sudut bilah pertama (derajat dari +x). hub: sendi | goyang | karet | topi | tegar. ujung: kotak | sapu | dayung | lancip | rebah. tiang = z alas tiang (statis) */
  rotor(id, [x, y, z], R, n, { a0 = 0, lebar = R * .06, akar = .17, kulai = .03, ujung = 'kotak', arah = 1, hub = 'sendi', bahan = BILAH, ujungBahan = KUNING, tiang = null, rt = R * .011, hubBahan = BESI, piring = true, k = 1, gerak = true, strip = null } = {}) {
    const a = `r_${id}`, w = lebar, z0 = u => -kulai * R * Math.max(0, u - .1) ** 1.9, h = R * .012 * k;
    const iris = (u, c = w, geser = 0, tebal = .115, dz = 0) => {
      const q = airfoil(-c * .3 + geser, c, z0(u) + dz, tebal, .01, 7 * (1 - u), 6);
      return [u * R, arah < 0 ? q : q.map(([p, s]) => [-p, s]).reverse()];
    };
    const ruas = {
      kotak: [[.955], [1]], sapu: [[.93], [.935, w, .01], [1, w * .72, w * .42]], lancip: [[.93], [.985, w * .72, w * .18], [1, w * .4, w * .4]],
      dayung: [[.86], [.89, w * 1.04, -w * .08], [.93, w * 1.3, -w * .1], [.975, w * 1.2, w * .06], [1, w * .7, w * .42]], rebah: [[.93], [.965, w * .92, w * .1, .11, -R * .004], [1, w * .6, w * .4, .1, -R * .016]],
    }[ujung];
    const uj = ruas[0][0], putar = Array.from({ length: n }, (_, i) => [0, 0, a0 + (360 * i) / n]), titik = putar.map(() => [x, y, z]);
    this.ulang(`${a}_bilah`, loftX([iris(akar, w * .55, w * .2, .2), iris(akar + .035, w * .92, 0, .15), ...deret(akar + .09, uj, 5).map(u => iris(u))]), titik, bahan, putar);
    this.ulang(`${a}_ujung`, loftX([iris(uj), ...ruas.slice(1).map(q => iris(...q))]), titik, ujungBahan || bahan, putar);
    if (strip) this.ulang(`${a}_strip`, loftX([iris(strip, w * 1.012, 0, .13), iris(strip + .025, w * 1.012, 0, .13)]), titik, KUNING, putar);
    const pangkal = akar * R + .02;
    if (hub === 'goyang') {
      this.add(`${a}_naf`, `${kotak(pangkal * 1.1, h * 2.6, h * 1.5, 0, 0, 0, h * .3)} | rot(0,0,${f(a0)}) | move${P(x, y, z)} | add(${silinder(h * 1.5, h * 3, x, y, z, 'z', 18)}) | add(${silinder(h * .7, h * 5, x, y, z + h * 1.6, 'z', 14)})`, hubBahan);
      this.ulang(`${a}_kelopak`, `${kotak(pangkal * .62, w * .62, h * .5, pangkal * .72, 0, h * .15, h * .12)} | add(${silinder(h * .5, h * 1.6, pangkal * .92, 0, h * .2, 'z', 10)})`, titik, hubBahan, putar);
    } else {
      const nafR = { sendi: h * 2.6, karet: h * 3, topi: h * 3.4, tegar: h * 2.2 }[hub];
      this.add(`${a}_naf`, `${bubut([[0, -h * 1.3], [nafR, -h * 1.3], [nafR * 1.05, -h * .9], [nafR * 1.05, h * .9], [nafR * .9, h * 1.3], [h * 1.1, h * 1.5], [h * 1.1, h * 2.4], [0, h * 2.5]], 24)} | move${P(x, y, z)}`, hubBahan);
      const p = pangkal;
      if (hub === 'sendi' || hub === 'topi') this.ulang(`${a}_lengan`, `${silinder(h * .62, p - nafR * .7, (p + nafR * .7) / 2, 0, 0, 'x', 12)} | add(${kotak(h * 2, h * 1.9, h * 1.8, nafR + h * .9, 0, 0, h * .3)}) | add(${kotak(p * .22, w * .56, h * 1.05, p * .9, 0, 0, h * .2)}) | add(${silinder(h * .42, h * 2.6, nafR + h * 2.6, 0, 0, 'z', 10)})`, titik, hubBahan, putar);
      if (hub === 'sendi') this.ulang(`${a}_redam`, `${silinder(h * .5, p * .42, nafR + p * .24, h * 1.7, h * .2, 'x', 10)} | add(${silinder(h * .26, p * .7, nafR + p * .32, h * 1.7, h * .2, 'x', 8)})`, titik, KROM, putar);
      if (hub === 'karet' || hub === 'tegar') this.ulang(`${a}_lengan`, `${loftX([[nafR * .5, tumpul(segi(-h * 2.1, -h * .8, h * 2.1, h * .8), h * .3, 2)], [nafR * 1.3, tumpul(segi(-h * 1.5, -h * .7, h * 1.5, h * .7), h * .3, 2)], [p * .75, tumpul(segi(-w * .24, -h * .5, w * .24, h * .5), h * .2, 2)], [p * 1.1, tumpul(segi(-w * .34, -h * .55, w * .34, h * .55), h * .2, 2)]])}`, titik, hubBahan, putar);
      if (hub === 'karet') this.ulang(`${a}_bantal`, silinder(h * .8, h * 2.6, nafR * 1.15, 0, 0, 'z', 12), titik, HITAM, putar);
      if (hub === 'topi' || hub === 'karet') this.add(`${a}_topi`, `${bubut([[0, h * 1.6], [nafR * 1.25, h * 1.6], [nafR * 1.2, h * 2.4], [nafR * .8, h * 3.5], [0, h * 4]], 24)} | move${P(x, y, z)}`, this.B);
    }
    if (tiang !== null) {
      const zp = z - Math.max(h * 4.5, (z - tiang) * .45);
      this.ulang(`${a}_tongkat`, pipa([[nafR0(h), h * 1.4, zp - z + h * .2], [nafR0(h) * 1.25, h * 1.7, -h * .4]], h * .27), titik, KROM, putar);
      this.add(`tiang_${id}`, silinder(rt, z - tiang + .02, x, y, (z + tiang) / 2, 'z', 16), hubBahan);
      if (piring) this.add(`${a}_piring`, `${bubut([[rt * .9, -h * .5], [nafR0(h) * 1.15, -h * .5], [nafR0(h) * 1.15, h * .4], [rt * 1.6, h * 1.1], [rt * .9, h * 1.1], [rt * .9, -h * .5]], 22)} | move${P(x, y, zp)}`, hubBahan);
    }
    this.porosnya(id, [x, y, z], gerak ? ['y', 0, arah * 60] : null);
    return this;
  }
  /** Rotor ekor pada sumbu x di (x,y,z). s = sisi pasang (+1/−1), sudut = daftar sudut bilah khusus (rotor gunting) */
  rotorEkor([x, y, z], R, n, { id = 'ekor', s = 1, lebar = R * .15, a0 = 20, sudut = null, bahan = BILAH, ujungBahan = KUNING, arah = 1, miring = 0 } = {}) {
    const a = `r_${id}`, S = sudut || Array.from({ length: n }, (_, i) => a0 + (360 * i) / n);
    const iris = (u, c = lebar) => [u * R, airfoil(-c * .35, c, 0, .13, 0, 0, 5).map(([yy, xx]) => [xx + s * R * .02, yy])];
    const bil = us => `loft([${us.map(([u, c]) => { const [zz, p] = iris(u, c); return `(${f(zz)},${pts2(tumpul(p, 0))})`; }).join(',')}])`;
    const T = b => (miring ? `${b} | rot(0,${f(miring)},0)` : b);   // seluruh rotor dimiringkan
    const put = S.map(q => [q, 0, 0]), tt = S.map(() => [x, y, z]);
    if (miring) S.forEach((q, i) => { this.add(`${a}_bilah`, `${bil([[.14, lebar * .5], [.24], [.9]])} | rot(${f(q)},0,0) | rot(0,${f(miring)},0) | move${P(x, y, z)}`, bahan); this.add(`${a}_ujung`, `${bil([[.9], [1, lebar * .9]])} | rot(${f(q)},0,0) | rot(0,${f(miring)},0) | move${P(x, y, z)}`, ujungBahan || bahan); });
    else {
      this.ulang(`${a}_bilah`, bil([[.14, lebar * .5], [.24], [.9]]), tt, bahan, put);
      this.ulang(`${a}_ujung`, bil([[.9], [1, lebar * .9]]), tt, ujungBahan || bahan, put);
    }
    this.add(`${a}_naf`, `${T(bubut([[0, -R * .07], [R * .075, -R * .07], [R * .09, 0], [R * .075, R * .05], [R * .04, R * .1], [0, R * .1]], 16) + ` | rot(0,${s * 90},0)`)} | move${P(x + s * R * .02, y, z)}`, BESI);
    this.add(`${a}_lengan`, `${T(gab(S.map(q => `${kotak(R * .05, R * .07, R * .24, s * R * .02, 0, R * .12)} | rot(${f(q)},0,0)`)))} | move${P(x, y, z)}`, BESI);
    this.porosnya(id, [x, y, z], ['x', 0, arah * 90]);
  }
  /** Kipas ekor berselubung (fenestron): gelang + bilah + penyangga; siripnya digabung lewat `sirip` (bentuk) */
  kipasEkor([x, y, z], R, { tebal = .34, n = 10, bibir = R * .28, sirip: S = [], bahan = this.A, arah = 1 } = {}) {
    const h = tebal / 2, B = R + bibir;
    this.temp('gelang', `${bubut([[0, -h], [R, -h], [R + bibir * .3, -h * 1.04], [B, -h * .55], [B * 1.02, 0], [B, h * .55], [R + bibir * .3, h * 1.04], [R, h], [0, h]], 40)} | rot(0,90,0) | move${P(x, y, z)}`);
    this.add('gelang_ekor', [`_gelang`, ...S.map(b => `add(${b})`), `cut(${silinder(R, tebal * 3, x, y, z, 'x', 40)})`].join(' | '), bahan);
    this.add('gelang_dalam', `${bubut([[R - .012, -h * .9], [R + .01, -h * .9], [R + .01, h * .9], [R - .012, h * .9], [R - .012, -h * .9]], 40)} | rot(0,90,0) | move${P(x, y, z)}`, HITAM);
    const iris = (u, c, p) => [u * R, airfoil(-c / 2, c, 0, .12, 0, p, 5).map(([yy, xx]) => [xx, yy])];
    const put = Array.from({ length: n }, (_, i) => [(360 * i) / n, 0, 0]);
    this.ulang('r_ekor_bilah', `loft([${[iris(.3, R * .17, 34), iris(.65, R * .2, 24), iris(.95, R * .2, 16)].map(([zz, p]) => `(${f(zz)},${pts2(tumpul(p, 0))})`).join(',')}])`, put.map(() => [x, y, z]), BILAH, put);
    this.add('r_ekor_naf', bubutX([[0, -h * .5], [R * .32, -h * .45], [R * .33, h * .1], [R * .2, h * .45], [0, h * .5]], 1, x, y, z, 22), BESI);
    this.ulang('ekor_penyangga', kotak(.03, R * .1, R * .8, -h * .72, 0, R * .62), [0, 1, 2].map(() => [x, y, z]), this.G, [35, 155, 275].map(q => [q, 0, 0]));
    this.add('ekor_naf', silinder(R * .27, h * .4, x - h * .72, y, z, 'x', 20), this.G);
    this.porosnya('ekor', [x, y, z], ['x', 0, arah * 90]);
  }

  /* ---------- kaki ---------- */
  ski({ x = 1.1, y0 = -2.4, y1 = 1.6, kaki = [-1.1, .9], zBadan = .6, xBadan = .5, r = .045, naik = .3, pijak = true, bahan = this.D } = {}) {
    const ln = naik * 1.4 + .3;
    DUA.forEach(([s, n]) => {
      this.add(`ski_${n}`, pipa([...lengkung([[y0, r + naik], [y0 + ln * .3, r + naik * .42], [y0 + ln * .68, r + naik * .08], [y0 + ln * 1.2, r]], 3), [y1, r]].map(([y, z]) => [s * x, y, z]), r), bahan);
      this.ulang(`ski_sepatu${n}`, kotak(r * 2.3, .42, .02), kaki.map(y => [s * x, y, .012]), BESI);
      if (pijak) this.add(`pijakan_${n}`, `${kotak(.15, .34, .025, s * (x * .9 + .02), kaki[0] + .26, zBadan * .42, .006)} | add(${pipa([[s * x * .9, kaki[0], zBadan * .42], [s * x * .9, kaki[0] + .3, zBadan * .42 - .02]], r * .5)})`, HITAM);
    });
    kaki.forEach((y, i) => this.add(`kaki_ski${i}`, pipa(lengkung([[-x, r], [-x * .9, zBadan * .42], [-xBadan, zBadan * .93], [0, zBadan], [xBadan, zBadan * .93], [x * .9, zBadan * .42], [x, r]], 3).map(([xx, z]) => [xx, y, z]), r * .95), bahan));
  }
  /** Roda pada as di (x,y,R); batang = [[dari],[ke]] pipa penopang; roda 1|2; s = arah as menonjol dari titik x */
  roda(nama, x, y, R, W, { roda = 1, s = 1, batang = [], r = R * .2, peredam = null, bahan = ALU, pelek = ALU, putar = 0 } = {}) {
    const X = roda === 2 ? [x - W * .5 - r * 1.15, x + W * .5 + r * 1.15] : [x + s * (W * .5 + r * 1.1)];
    const ban = `${bubut([[R * .55, -W / 2 + .01], [R * .84, -W / 2], [R * .96, -W * .38], [R, -W * .18], [R, W * .18], [R * .96, W * .38], [R * .84, W / 2], [R * .55, W / 2 - .01], [R * .55, -W / 2 + .01]], 24)} | rot(0,90,0)`;
    this.ulang(`${nama}_ban`, ban, X.map(v => [v, y, R]), KARET);
    this.ulang(`${nama}_pelek`, `${bubut([[0, -W * .3], [R * .22, -W * .42], [R * .48, -W * .26], [R * .57, -W * .42], [R * .57, W * .42], [R * .48, W * .26], [R * .22, W * .42], [0, W * .3]], 20)} | rot(0,90,0)`, X.map(v => [v, y, R]), pelek);
    this.add(`${nama}_as`, `${silinder(r * .7, Math.max(...X) - Math.min(...X, x) + r, (Math.max(...X, x) + Math.min(...X, x)) / 2, y, R, 'x', 12)} | add(${bola(r * 1.15, r * 1.3, r * 1.3, x, y, R, 12)})`, bahan);
    batang.forEach((b, i) => this.add(`${nama}_batang${i}`, pipa([[x, y, R], ...b], r * .72), bahan));
    if (peredam) {
      const [p, q] = peredam, m = p.map((v, i) => v + (q[i] - v) * .5);
      this.add(`${nama}_peredam`, pipa([m, q], r * .85), bahan);
      this.add(`${nama}_krom`, pipa([p, m], r * .5), KROM);
    }
  }
  /** tiang roda tegak dengan garpu (roda hidung) */
  rodaTegak(nama, x, y, zAtas, R, W, { roda = 2, s = 1, condong = 0, r = R * .2, bahan = ALU } = {}) {
    this.roda(nama, x, y, R, W, { roda, s, r, bahan });
    const t = z => [x, y - condong * ((z - R) / (zAtas - R)), z], zm = R + (zAtas - R) * .45;
    this.add(`${nama}_krom`, pipa([t(R), t(zm + .03)], r * .72), KROM);
    this.add(`${nama}_tiang`, pipa([t(zm), t(zAtas)], r * 1.1), bahan);
    this.add(`${nama}_gunting`, pipa([[x, y + r * .8, R + r], [x, y + r * 1.4 + R * .45, (R + zm) / 2], [x, y - condong * .45 + r * 1.1, zm + r]], r * .32), bahan);
  }

  /* ---------- isi kabin ---------- */
  lantai(z, [y1, y2], { t = .05, tebalKulit = .045, bahan = this.D, lam = this.lam, nama = 'lantai', rusuk = 0 } = {}) {
    this.add(nama, `${lam.loft(-tebalKulit + .004, y1, y2)} | intersect(${kotak(12, 60, t, 0, 0, z - t / 2)})`, bahan);
    if (rusuk) { const ys = deret(y1 + .25, y2 - .25, rusuk); this.ulang(`${nama}_rusuk`, kotak(1, .035, .014), [], ALU); this.isi.pop(); ys.forEach((y, i) => { const w = lam.x(y, z + .02, -tebalKulit - .06) * 2; if (w > .3) this.add(`${nama}_rusuk`, kotak(w, .035, .014, 0, y, z + .006), ALU); }); }
  }
  /** sekat melintang mengikuti penampang badan */
  sekat(nama, y, { t = .03, tebalKulit = .045, bahan = this.D, lam = this.lam, zBawah = -9, zAtas = 20, pintu = null } = {}) {
    this.add(nama, `${lam.loft(-tebalKulit + .004, y - t / 2, y + t / 2)} | intersect(${kotak(12, 60, zAtas - zBawah, 0, 0, (zAtas + zBawah) / 2)})${pintu ? ` | cut(${kotak(pintu[0], 1, pintu[1], pintu[3] || 0, y, pintu[2] + pintu[1] / 2)})` : ''}`, bahan);
  }
  /** kursi awak (menghadap depan) di titik [[x,y,z dudukan], …]; gaya perisai | polos | kanvas */
  kursi(nama, titik, { gaya = 'perisai', h = .4, w = .48, bahan = JOK, rangka = HITAM, putar = null } = {}) {
    // perut badan yang melengkung naik memotong kaki kursi: pendekkan kakinya
    const naik = Math.max(0, ...titik.flatMap(([x, y, z]) => [-.17, .23].map(d => this.perut(Math.abs(x) + w * .34 + .025, y + d) - (z - h))));
    h -= naik;
    const put = putar ? putar.map(q => [0, 0, q]) : undefined, dy = .22;
    this.ulang(`${nama}_jok`, `${prismaZ(rrect(w / 2, .22, .07, .07, 3), -.09, 0)} | add(${prismaZ(rrect(w / 2 - .03, .035, .03, .03, 2), .04, .66)} | rot(-7,0,0) | move(0,${dy},0)) | add(${kotak(w * .52, .09, .2, 0, dy + .1, .78, .03)})`, titik, bahan, put);
    if (gaya === 'perisai') this.ulang(`${nama}_mangkuk`, `${kotak(w + .08, .05, .82, 0, dy + .1, .33, .015, [-7, 0, 0])} | add(${kotak(.035, .36, .34, -w / 2 - .03, .06, .02, .01)}) | add(${kotak(.035, .36, .34, w / 2 + .03, .06, .02, .01)}) | add(${kotak(.035, .2, .4, -w / 2 - .03, dy - .01, .34, .01)}) | add(${kotak(.035, .2, .4, w / 2 + .03, dy - .01, .34, .01)}) | add(${kotak(w + .02, .42, .03, 0, .02, -.11)})`, titik, rangka, put);
    else this.ulang(`${nama}_rangka`, `${pipa([[-w / 2, -.2, -.1], [-w / 2, dy, -.1], [-w / 2 + .01, dy + .08, .62], [w / 2 - .01, dy + .08, .62], [w / 2, dy, -.1], [w / 2, -.2, -.1], [-w / 2, -.2, -.1]], .016)}`, titik, rangka, put);
    if (h > .16) this.ulang(`${nama}_kaki`, `${kotak(.05, .4, .03, -w * .34, .03, -h + .016)} | add(${kotak(.05, .4, .03, w * .34, .03, -h + .016)}) | add(${kotak(.04, .06, h - .13, -w * .34, -.08, -h / 2 - .05)}) | add(${kotak(.04, .06, h - .13, w * .34, -.08, -h / 2 - .05)}) | add(${kotak(.04, .06, h - .13, -w * .34, .16, -h / 2 - .05)}) | add(${kotak(.04, .06, h - .13, w * .34, .16, -h / 2 - .05)})`, titik, ALU, put);
    this.ulang(`${nama}_sabuk`, [-1, 1].map(s => `${kotak(.045, .012, .56, s * w * .22, dy - .05, .33, 0, [-7, 0, 0])} | add(${kotak(.18, .045, .012, s * w * .26, .02, .008, 0, [0, 0, s * 16])})`).reduce((p, q) => `${p} | add(${q})`), titik, M('canvas', hex('#cfc8ae'), .95), put);
  }
  /** tinggi permukaan dalam perut badan di (x,y); sangat rendah bila tidak ada kabin */
  perut(x, y) { return this.ruang && Math.abs(x) < this.lam.di(y)[0] ? this.lam.z(y, x, false) + .05 : -9; }
  /** Bangku pasukan lipat satuan: titik [[x,y,lantai, putarZ], …] (0 = menghadap depan) */
  /** jarak x bangku yang punggungnya merapat ke dinding (tidak menembus kulit) */
  rapat(x, y, lantai) { return this.ruang ? Math.sign(x) * Math.min(Math.abs(x), ...[.42, .75, 1.1].map(d => this.lam.x(y, lantai + d, -.05) - (d < .5 ? .22 : .29))) : x; }
  bangku(nama, titik, { h = .44, bahan = KANVAS, w = .46 } = {}) {
    // bangku menghadap samping = bangku dinding: rapat ke kulit, hanya berkaki depan
    const dinding = titik.filter(q => Math.abs(q[3]) === 90);
    if (dinding.length && dinding.length < titik.length) { this.bangku(`${nama}_d`, dinding, { h, bahan, w }); titik = titik.filter(q => Math.abs(q[3]) !== 90); }
    const wall = dinding.length === titik.length && dinding.length;
    if (wall) titik = titik.map(([x, y, z, p]) => [this.rapat(x, y, z), y, z, p]);
    const T = titik.map(q => q.slice(0, 3)), put = titik.map(q => [0, 0, q[3] || 0]);
    const kaki = wall ? Math.max(.01, ...titik.flatMap(([x, y, z]) => [-.23, .23].map(d => this.perut(Math.abs(x) - .1, y + d) - z))) : 0;   // ujung kaki bangku dinding di atas lengkung perut
    this.ulang(`${nama}_kanvas`, `${kotak(w, .4, .035, 0, 0, h, .012)} | add(${kotak(w, .035, .56, 0, .22, h + .32, .012, [-6, 0, 0])})`, T, bahan, put);
    this.ulang(`${nama}_rangka`, [-1, 1].map(s => pipa([...(wall ? [[s * w * .5, -.12, kaki]] : [[s * w * .5, -.2, 0]]), [s * w * .5, -.2, h - .01], [s * w * .5, .2, h - .01], [s * w * .5, .27, h + .64]], .014)).concat([kotak(w, .03, .03, 0, .27, h + .63)]).reduce((p, q) => `${p} | add(${q})`), T, ALU, put);
    this.ulang(`${nama}_sabuk`, [-1, 1].map(s => `${kotak(.045, .012, .5, s * w * .24, .19, h + .32, 0, [-6, 0, 0])}`).concat([kotak(w * .9, .045, .012, 0, 0, h + .025)]).reduce((p, q) => `${p} | add(${q})`), T, M('canvas', hex('#cfc8ae'), .95), put);
  }
  /** Kokpit dua kursi berdampingan. y,z = titik dudukan kursi; lantai; panel = [y, zBawah, zAtas, lebar] */
  kokpit({ x = .45, y, z, lantai, panel, gaya = 'layar', kursi = 'perisai', jok = JOK, konsol = true, atas = null, satu = false, nama = 'k' }) {
    const X = satu ? [0] : [-x, x], h = z - lantai;
    this.kursi(`${nama}_kursi`, X.map(q => [q, y, z]), { gaya: kursi, h, bahan: jok });
    this.tongkat(X.map(q => [q, y, z]), lantai, nama);
    if (panel) {
      const [yp, z0, z1, w] = panel, ruang = this.ruang ? ` | intersect(${this.lam.loft(-.05, Math.max(this.lam.y0 + .08, yp - 1), yp + 1)})` : '';
      this.add(`${nama}_panel`, `${prismaX([[yp - .34, z0], [yp - .02, z0], [yp - .06, z1 - .03], [yp + .06, z1], [yp + .05, z1 + .035], [yp - .34, z1 + .01]], -w / 2, w / 2)}${ruang}`, HITAM);
      const zm = (z0 + z1) / 2 + .02, T = (px, pz) => [px, yp - .015 - ((pz - z0) / (z1 - .03 - z0)) * .04, pz];   // muka papan condong: alat duduk rata di permukaannya
      if (gaya === 'layar') {
        const n = satu ? 3 : w > 1.3 ? 6 : 4, xs = deret(-w / 2 + .17, w / 2 - .17, n);
        this.ulang(`${nama}_layar_bingkai`, kotak(.2, .02, .19, 0, 0, 0, .006), xs.map(q => T(q, zm)), CAT('#4a4d4e', .7));
        this.ulang(`${nama}_layar`, kotak(.155, .012, .14, 0, .012, .005), xs.map(q => T(q, zm)), LAYAR);
        this.ulang(`${nama}_tombol`, kotak(.018, .012, .012), xs.flatMap(q => deret(-.06, .06, 4).map(d => { const [a, b, c] = T(q + d, zm - .08); return [a, b + .012, c]; })), KROM);
      } else {
        const xs = X.flatMap(q => [-.13, 0, .13].flatMap(d => [[q + d, zm + .055], [q + d, zm - .075]])).concat(satu ? [] : [[-.06, zm + .06], [.06, zm + .06], [-.06, zm - .03], [.06, zm - .03]]).filter(q => Math.abs(q[0]) < w / 2 - .05);
        this.ulang(`${nama}_jam_bingkai`, `${bubut([[0, 0], [.055, 0], [.055, .012], [.046, .018], [.044, .008], [0, .008]], 14)} | rot(-90,0,0)`, xs.map(([a, b]) => T(a, b)), KROM);
        this.ulang(`${nama}_jam_muka`, silinder(.044, .004, 0, .011, 0, 'y', 14), xs.map(([a, b]) => T(a, b)), M('plaster', hex('#e8e2cd'), .6));
        this.ulang(`${nama}_jam_jarum`, kotak(.007, .004, .036, 0, .0155, .012), xs.map(([a, b]) => T(a, b)), CAT('#a63822'), xs.map((_, i) => [0, (i * 67) % 360, 0]));
      }
    }
    if (konsol && !satu && panel) {
      const [yp, z0] = panel, w = Math.min(.26, 2 * x - .56);
      if (w > .08) {
        this.add(`${nama}_konsol`, prismaX([[yp - .1, lantai], [yp - .1, z0 + .1], [yp + .05, z0 + .08], [y - .32, z - .02], [y + .2, z - .02], [y + .2, lantai]], -w / 2, w / 2), HITAM);
        this.ulang(`${nama}_konsol_kenop`, silinder(.016, .03, 0, 0, 0, 'z', 8), deret(y - .24, y + .1, 4).flatMap(q => [-1, 1].map(s => [s * w * .24, q, z - .005])), KROM);
      }
    }
    if (atas) {   // panel sakelar di langit-langit: [y, z]
      this.add(`${nama}_atas`, kotak(.34, .5, .06, 0, atas[0], atas[1], .015), HITAM);
      this.ulang(`${nama}_atas_kenop`, silinder(.011, .03, 0, 0, 0, 'z', 6), deret(-.18, .18, 4).flatMap(q => [-.1, 0, .1].map(p => [p, atas[0] + q, atas[1] - .035])), KROM);
    }
    if (satu) this.duduk(0, y, z, 0, 'pilot', h); else { this.duduk(x, y, z, 0, 'pilot kiri', h); this.duduk(-x, y, z, 0, 'pilot kanan', h); }
  }
  /** tongkat kendali, tuas angkat, dan pedal untuk tiap kursi */
  tongkat(titik, lantai, nama = 'k') {
    const h = titik[0][2] - lantai, L = titik.map(([x, y]) => [x, y, lantai]);
    const alas = (x, y, z, ys, dx) => [x, y, Math.max(z, ...ys.map(d => this.perut(Math.abs(x) + dx, y + d)))];   // pedal & sepatu tongkat naik mengikuti lengkung hidung
    this.ulang(`${nama}_tongkat`, `${pipa(lengkung([[0, -.42, 0], [0, -.52, h * .5], [0, -.4, h + .16]], 3), .014)} | add(${kotak(.045, .05, .15, 0, -.4, h + .21, .012)}) | add(${bubut([[0, 0], [.06, 0], [.02, .08], [0, .08]], 12)} | move(0,-0.42,0))`, L.map(([x, y, z]) => alas(x, y, z, [-.48, -.36], .06)), HITAM);
    this.ulang(`${nama}_angkat`, `${pipa([[.3, .12, .06], [.3, -.28, h * .72 + .08]], .016)} | add(${pipa([[.3, -.2, h * .58 + .08], [.3, -.32, h * .78 + .08]], .026)})`, L.map(([x, y, z]) => alas(x, y, z - .06, [-.28, .12], x > 0 ? .33 : -.27)).map(([x, y, z], i) => [x, y, Math.max(L[i][2], z)]), HITAM);
    this.ulang(`${nama}_pedal`, [-1, 1].map(s => `${kotak(.09, .02, .13, s * .11, -.76, .13, 0, [24, 0, 0])} | add(${pipa([[s * .11, -.77, .12], [s * .11, -.84, .01]], .01)})`).reduce((p, q) => `${p} | add(${q})`), L.map(([x, y, z]) => alas(x, y, z, [-.85, -.78], .15)), ALU);
  }

  /* ---------- senjata & alat ---------- */
  /** bola pengintai (part r_<id>): lensa menghadap depan, digantung di atasnya */
  mata(id, x, y, z, r, { bahan = this.B, gantung = 1, gerak = true } = {}) {
    this.add(`${id}_dudukan`, silinder(r * .62, r * .7, x, y, z + gantung * r * 1.15, 'z', 18), this.G);
    this.add(`r_${id}_garpu`, `${silinder(r * .8, r * .28, x, y, z + gantung * r * .82, 'z', 20)} | add(${kotak(r * .22, r * .7, r * 1.1, x - r * .98, y, z + gantung * r * .32, r * .06)}) | add(${kotak(r * .22, r * .7, r * 1.1, x + r * .98, y, z + gantung * r * .32, r * .06)})`, bahan);
    this.add(`r_${id}_bola`, `${bola(r * .93, r * .93, r * .93, x, y, z, 24)} | cut(${kotak(r * 1.4, r, r * 1.1, x, y - r * 1.25, z)})`, bahan);
    this.add(`r_${id}_lensa`, `${silinder(r * .3, r * .1, x - r * .3, y - r * .74, z + r * .05, 'y', 16)} | add(${silinder(r * .2, r * .1, x + r * .36, y - r * .74, z + r * .16, 'y', 14)}) | add(${silinder(r * .13, r * .1, x + r * .36, y - r * .74, z - r * .3, 'y', 12)})`, LENSA);
    this.porosnya(id, [x, y, z], gerak ? ['y', -1.2, 1.2] : null);
  }
  /** Meriam/senapan dagu berputar: r_menara (y) + r_laras (x). jenis: rantai (30 mm satu laras) | gatling | ganda | granat */
  dagu(x, y, z, { jenis = 'rantai', p = 1.5, k = 1, bahan = this.B, idM = 'menara', idL = 'laras', kubah = true } = {}) {
    const r = .24 * k;
    if (kubah) this.add(`r_${idM}_kubah`, `${bubut([[0, -r * .75], [r * .55, -r * .7], [r * .95, -r * .2], [r, r * .3], [0, r * .3]], 22)} | move${P(x, y, z + r * .5)}`, bahan);
    this.add(`r_${idM}_garpu`, `${kotak(r * .2, r * .8, r * 1.4, x - r * .62, y, z - r * .1, .01)} | add(${kotak(r * .2, r * .8, r * 1.4, x + r * .62, y, z - r * .1, .01)}) | add(${silinder(r * .8, r * .5, x, y, z + r * .75, 'z', 18)})`, bahan);
    const zl = z - r * .4, L = `r_${idL}`;
    this.add(`${L}_kotak`, `${kotak(r * .85, r * 2.4, r * .8, x, y + r * .4, zl, r * .12)}`, SENJATA);
    if (jenis === 'rantai') {
      this.add(`${L}_pipa`, bubutY([[0, 0], [.055 * k, 0], [.055 * k, p * .35], [.036 * k, p * .38], [.032 * k, p * .9], [.05 * k, p * .91], [.05 * k, p], [.018, p], [.018, p * .9], [0, p * .9]], x, y - r * .6, zl, 16), SENJATA);
      this.add(`${L}_peredam`, `${silinder(.024 * k, p * .5, x - .055 * k, y - r * .6 - p * .22, zl - .05 * k, 'y', 10)} | add(${silinder(.024 * k, p * .5, x + .055 * k, y - r * .6 - p * .22, zl - .05 * k, 'y', 10)})`, KROM);
    } else if (jenis === 'granat') this.add(`${L}_pipa`, bubutY([[0, 0], [.07, 0], [.07, p * .5], [.05, p * .52], [.05, p], [.025, p], [.025, p * .8], [0, p * .8]], x, y - r * .6, zl, 16), SENJATA);
    else {
      const n = jenis === 'ganda' ? 2 : jenis === 'gatling4' ? 4 : jenis === 'gatling6' ? 6 : 3, rr = jenis === 'ganda' ? .05 * k : .042 * k;
      this.add(`${L}_pipa`, gab(lingkar(n, rr, (a, b) => silinder(.017 * k, p, x + a, y - r * .6 - p / 2, zl + b, 'y', 8), jenis === 'ganda' ? 0 : Math.PI / 2)), SENJATA);
      this.add(`${L}_klem`, [.02, .55, .93].map(u => silinder(rr + .026 * k, .035, x, y - r * .6 - p * u, zl, 'y', 14)).reduce((a, b) => `${a} | add(${b})`), BESI);
    }
    this.porosnya(idM, [x, y, z], ['y', -1.4, 1.4]);
    this.porosnya(idL, [x, y, zl], ['x', -.18, .6], idM);
  }
  /** tabung roket: laras bundar berlubang di muka; L panjang, r jari-jari, n lubang (7 | 19 | 20 | 32) */
  tabungRoket(nama, titik, r, L, { n = 19, bahan = this.B, isi = '#5b5d58', hidung = false } = {}) {
    this.ulang(nama, `${bubut([[0, -L / 2], [r * .8, -L / 2], [r * .97, -L * .4], [r, -L * .3], [r, L * .44], [r * .95, L / 2], [0, L / 2]], 22)} | rot(90,0,0)`, titik, bahan);
    this.ulang(`${nama}_gelang`, `cyl(${f(r * 1.03)},${f(L * .03)},segs=22,axis=y)`, titik.flatMap(([x, y, z]) => [[x, y - L * .14, z], [x, y + L * .16, z]]), this.G);
    const L1 = lingkar(6, r * .43, (a, b) => [a, b]), L2 = lingkar(12, r * .78, (a, b) => [a, b]), S = n <= 7 ? [[0, 0], ...lingkar(6, r * .6, (a, b) => [a, b])] : [[0, 0], ...L1, ...L2];
    const rr = n <= 7 ? r * .24 : r * .165;
    this.ulang(`${nama}_lubang`, silinder(rr, .02, 0, 0, 0, 'y', 10), titik.flatMap(([x, y, z]) => S.map(([a, b]) => [x + a, y - L / 2 - .004, z + b])), HITAM);
    if (hidung) this.ulang(`${nama}_peluru`, `${bubut([[0, 0], [rr * .8, 0], [rr * .66, .05], [0, .12]], 8)} | rot(90,0,0)`, titik.flatMap(([x, y, z]) => S.map(([a, b]) => [x + a, y - L / 2 - .01, z + b])), CAT(isi, .5, .3));
  }
  /** Rak rudal: badan rudal diulang di titik; r jari, L panjang; hidung: kaca (pencari laser) | tajam | datar (tabung) ; rel di atasnya */
  rudalan(nama, titik, r, L, { hidung = 'kaca', bahan = CAT('#4c5145', .6), sirip: S = r * 1.1, rel = true, gelang = true } = {}) {
    if (hidung === 'datar') {
      this.ulang(nama, `${bubut([[0, -L / 2], [r, -L / 2], [r, L / 2], [r * .82, L / 2], [r * .8, L / 2 - .05], [0, L / 2 - .05]], 16)} | rot(90,0,0)`, titik, bahan);
      this.ulang(`${nama}_gelang`, `cyl(${f(r * 1.08)},${f(r * .5)},segs=16,axis=y)`, titik.flatMap(([x, y, z]) => [-.46, -.1, .3, .46].map(u => [x, y + u * L, z])), this.G);
      this.ulang(`${nama}_muka`, silinder(r * .8, .02, 0, 0, 0, 'y', 14), titik.map(([x, y, z]) => [x, y - L / 2 + .035, z]), HITAM);
      return;
    }
    const og = hidung === 'kaca' ? [[r, L * .42], [r * .92, L * .455], [r * .62, L * .488], [0, L * .5]] : [[r, L * .34], [r * .7, L * .44], [r * .28, L * .49], [0, L * .5]];
    this.ulang(nama, `${bubut([[0, -L / 2], [r * .8, -L / 2], [r, -L * .47], ...og], 16)} | rot(90,0,0)`, titik, bahan);
    if (hidung === 'kaca') this.ulang(`${nama}_mata`, `${bubut([[0, L * .455], [r * .94, L * .455], [r * .66, L * .492], [0, L * .505]], 14)} | rot(90,0,0)`, titik, LENSA);
    this.ulang(`${nama}_sirip`, [45, 135].map(a => kotak(.012, L * .14, r * 2 + S * 2, 0, L * .41, 0, 0, [0, a, 0])).concat([45, 135].map(a => kotak(.01, L * .07, r * 2 + S * .8, 0, -L * .18, 0, 0, [0, a, 0]))).reduce((a, b) => `${a} | add(${b})`), titik, bahan);
    if (gelang) this.ulang(`${nama}_gelang`, `cyl(${f(r * 1.03)},.05,segs=14,axis=y)`, titik.map(([x, y, z]) => [x, y - L * .06, z]), CAT('#c9a227', .6));
    if (rel) this.ulang(`${nama}_rel`, kotak(r * .7, L * .92, r * .5, 0, .02, r * 1.3), titik, this.G);
  }
  /** Muatan sayap: tiang gantungan + isinya. z = perut sayap. jenis: roket19 | roket20 | roket7 | rudal4 | rudal2 | tabung2 | tabung4 | tabung6 | tabung8 | aam | aam2 | tangki | kanon */
  muat(nama, x, y, z, jenis, { h = .22, bahan = this.B, terang = CAT('#c9cac3', .5) } = {}) {
    this.tiang(`${nama}_gantung`, [[x, y + .05, z + .02]], h, .66);
    const zt = z - h, kisi2 = (n, m, a, b, z0) => Array.from({ length: n * m }, (_, i) => [x + ((i % n) - (n - 1) / 2) * a, y, z0 - Math.floor(i / n) * b]);
    if (/^roket/.test(jenis)) { const [rr, L, n] = { roket19: [.2, 1.6, 19], roket20: [.23, 1.75, 19], roket7: [.13, 1.4, 7], roket12: [.17, 1.45, 19] }[jenis]; this.tabungRoket(nama, [[x, y, zt - rr + .02]], rr, L, { n, bahan }); }
    if (/^rudal/.test(jenis)) { const T = kisi2(2, jenis === 'rudal4' ? 2 : 1, .32, .3, zt - .12); this.rudalan(nama, T, .087, 1.6); this.add(`${nama}_rak`, kotak(.09, 1.2, jenis === 'rudal4' ? .46 : .16, x, y + .04, zt - (jenis === 'rudal4' ? .2 : .06), .02), this.G); }
    if (/^tabung/.test(jenis)) {
      const n = +jenis.slice(6), kol = n === 2 ? 2 : n === 4 ? 2 : n === 6 ? 3 : 4, b = n / kol, T = kisi2(kol, b, .19, .2, zt - .1);
      this.rudalan(nama, T, .082, 1.75, { hidung: 'datar', bahan: this.B });
      this.add(`${nama}_rak`, kotak(kol * .19 + .02, .5, .06, x, y, zt + .0, .01), this.G);
    }
    if (/^aam/.test(jenis)) this.rudalan(nama, jenis === 'aam2' ? [[x - .11, y, zt - .08], [x + .11, y, zt - .08]] : [[x, y, zt - .08]], .048, 1.55, { bahan: terang, rel: true, sirip: .07 });
    if (jenis === 'tangki') this.add(nama, badan([[-1.6, .02, .02, .02, 0], [-1.2, .16, .16, .16, 0], [-.5, .26, .26, .26, 0], [.8, .26, .26, .26, 0], [1.5, .15, .15, .15, 0], [1.9, .03, .03, .03, 0]], { seg: 18, n: 3 }) + ` | move${P(x, y, zt - .24)}`, bahan);
    if (jenis === 'kanon') { this.add(nama, badan([[-.75, .1, .1, .1, 0], [-.5, .16, .17, .17, 0], [.6, .16, .17, .17, 0], [1.0, .05, .05, .05, 0]], { seg: 16, n: 3 }) + ` | move${P(x, y, zt - .16)}`, bahan); this.add(`${nama}_laras`, `${silinder(.024, 1.0, x - .035, y - 1.0, zt - .16, 'y', 10)} | add(${silinder(.024, 1.0, x + .035, y - 1.0, zt - .16, 'y', 10)})`, SENJATA); }
  }
  /** kaki roda utama pesawat berekor roda: lengan seret + peredam tegak */
  kakiUtama(x, y, R, W, { xb, yb, zb, zp, bahan = ALU } = {}) {
    DUA.forEach(([s, n]) => this.roda(`roda_${n}`, s * x, y, R, W, { s, batang: [[[s * xb, yb, zb]]], r: R * .23, peredam: [[s * x * .98, y, R + .1], [s * (xb + .05), y + .05, zp]], bahan }));
  }
  /** Tiang gantungan di bawah sayap: pelat ramping */
  tiang(nama, titik, h = .25, p = .7, w = .07) { this.ulang(nama, `${prismaX([[-p * .5, 0], [p * .5, 0], [p * .36, -h], [-p * .36, -h]], -w / 2, w / 2)}`, titik, this.G); }
  /** senapan pintu di ambang: part r_mg<l|r>; jenis tunggal | gatling */
  senapanPintu(id, s, x, y, z, lantai, { jenis = 'tunggal' } = {}) {
    const T = b => `${b} | rot(0,0,${s * 90}) | move${P(x, y, z)}`, a = `r_${id}`;
    this.add(`${id}_tiang`, `${silinder(.03, z - lantai - .06, x, y, (z + lantai) / 2 - .03, 'z', 12)} | add(${silinder(.09, .03, x, y, lantai + .015, 'z', 16)})`, HITAM);
    this.add(`${a}_badan`, T(`${kotak(.1, .42, .13, 0, .1, .02, .012)} | add(${kotak(.12, .1, .06, 0, 0, -.05)}) | add(${kotak(.12, .2, .17, -s * .13, .04, -.02, .012)})`), SENJATA);
    this.add(`${a}_laras`, T(jenis === 'gatling' ? `${gab(lingkar(6, .035, (p, q) => silinder(.012, .62, p, -.4, q + .03, 'y', 6)))} | add(${silinder(.055, .05, 0, -.42, .03, 'y', 14)}) | add(${silinder(.055, .03, 0, -.68, .03, 'y', 14)})` : `${bubut([[0, 0], [.03, 0], [.03, .3], [.018, .32], [.018, .62], [.026, .63], [.026, .7], [0, .7]], 12)} | rot(90,0,0) | move(0,-0.1,0.03)`), SENJATA);
    this.add(`${a}_gagang`, T(gab([-.06, .06].map(q => pipa([[q * .6, .29, .06], [q, .36, .1], [q, .36, -.04], [q * .6, .29, -.02]], .013)))), HITAM);
    this.porosnya(id, [x, y, z], ['y', -.5, .5]);
  }

  /* ---------- rincian kecil di kulit ---------- */
  /** kisi hembus: n bilah di sisi/atas kulit */
  kisi(nama, titik, w, h, { n = 5, putar = [0, 0, 0], bahan = HITAM } = {}) {
    this.ulang(nama, `${kotak(w, .012, h)}`, titik.flatMap(([x, y, z, dy = .07]) => deret(-(n - 1) / 2, (n - 1) / 2, n).map(i => [x, y + i * dy, z])), bahan, titik.flatMap(q => Array.from({ length: n }, () => q[4] || putar)));
  }
  lampuNav(x, y, z) { DUA.forEach(([s, n]) => this.add(`lampu_${n}`, bola(.03, .06, .035, s * x, y, z, 10), s > 0 ? LAMPU_MERAH : HIJAU)); }
  suar(x, y, z, r = .06) { this.add('suar', `${bubut([[0, 0], [r * 1.2, 0], [r, r * .5], [r * .8, r * 1.1], [0, r * 1.5]], 14)} | move${P(x, y, z)}`, LAMPU_MERAH); }
  sorot(x, y, z, r = .09) { this.add('sorot_rumah', bubutY([[0, -r], [r * .7, -r * .8], [r, 0], [r * .9, r * .1], [0, r * .1]], x, y, z, 16), this.G); this.add('sorot', silinder(r * .82, .03, x, y - r * .1, z, 'y', 16), LAMPU); }
  /** antena pelat tegak di atas (arah 1) atau perut (−1) */
  pisau(nama, titik, h = .22, c = .2) { titik.forEach(([x, y, z, arah = 1], i) => this.add(`${nama}${i}`, prismaX(tumpul([[y - c / 2, z - arah * .03], [y + c / 2, z - arah * .03], [y + c * .5, z + arah * h], [y + c * .1, z + arah * h]], .03, 2), x - .012, x + .012), HITAM)); }
  /** antena kawat panjang bertiang sepanjang ekor */
  /** antena kawat bertiang di sisi badan: titik [[y,z], …] pada kulit lam, sisi s */
  kawat(nama, titik, { s = 1, r = .011, jarak = .13, lam = this.lam } = {}) {
    const T = titik.map(([y, z]) => [s * (lam.x(y, z) + jarak), y, z]);
    this.add(nama, pipa(T, r), HITAM);
    this.ulang(`${nama}_tiang`, silinder(r * .9, jarak + .05, 0, 0, 0, 'x', 6), T.map(([x, y, z]) => [x - s * jarak / 2, y, z]), HITAM);
  }
  /** pipa pitot sepasang tumbuh dari kulit atas (atau perut) di (±x, y) */
  pitot(x, y, p = .32, { atas = true, lam = this.lam, t = .09, satu = 0 } = {}) {
    const z = lam.z(y, x, atas), a = atas ? 1 : -1;
    this.add('pitot', gab((satu ? [satu] : [-1, 1]).map(s => pipa([[s * x, y + .06, z - a * .04], [s * x, y, z + a * t], [s * x, y - p, z + a * t]], .012))), BESI);
  }
  /** jenjang kaki menempel di kulit sisi: [[y,z], …] */
  jenjang(titik, { p = .4, keluar = .2, lam = this.lam } = {}) {
    DUA.forEach(([s, n]) => this.add(`jenjang_${n}`, gab(titik.map(([y, z]) => { const x = lam.x(y, z); return `${kotak(.13, p, .025, s * (x + keluar - .04), y, z - .05, .006)} | add(${pipa([[s * (x - .04), y - p * .3, z + .05], [s * (x + keluar - .04), y - p * .3, z - .05]], .015)}) | add(${pipa([[s * (x - .04), y + p * .3, z + .05], [s * (x + keluar - .04), y + p * .3, z - .05]], .015)})`; })), HITAM));
  }
  wiper(lam, y0, y1, x = .3) { DUA.forEach(([s, n]) => { this.add(`wiper_${n}`, pipa(deret(y1, y0, 4).map((y, i) => [s * (x + i * .05), y, lam.z(y, x + i * .05) + .012]), .01), HITAM); }); }
  gagang(nama, titik, p = .16) { this.ulang(nama, pipa([[0, -p / 2, 0], [.035, -p / 2, 0], [.035, p / 2, 0], [0, p / 2, 0]], .01), titik.map(q => q.slice(0, 3)), HITAM, titik.map(q => [0, 0, q[0] < 0 ? 180 : 0])); }
  /** pelontar suar: kotak berlubang petak menempel di sisi/perut */
  suarPanas(nama, titik, { w = .26, h = .2 } = {}) {
    this.ulang(nama, kotak(.07, w, h, 0, 0, 0, .008), titik.map(q => q.slice(0, 3)), this.G);
    this.ulang(`${nama}_sel`, kotak(.012, .035, .035), titik.flatMap(([x, y, z]) => deret(-.38, .38, 4).flatMap(u => deret(-.36, .36, 3).map(v => [x + Math.sign(x) * .034, y + u * w, z + v * h]))), HITAM);
  }
  /** knalpot: pipa berongga dari (x,y,z) ke belakang, belok keluar `yaw` derajat (searah sisi s), menunjuk naik `naik` */
  knalpot(nama, x, y, z, r, L, { yaw = 0, naik = 0, bahan = CAT('#4b4642', .6, .3), rx = 1 } = {}) {
    const s = Math.sign(x) || 1, T = b => `${b} | scale(${rx},1,1) | rot(${f(-90 + naik)},0,0) | rot(0,0,${f(-s * yaw)}) | move${P(x, y, z)}`;
    this.add(nama, T(bubut([[r * .84, 0], [r, 0], [r * 1.02, L * .9], [r * .97, L], [r * .84, L], [r * .84, 0]], 22)), bahan);
    this.add(`${nama}_isi`, T(`cyl(${f(r * .86)},0.03,segs=18) | move(0,0,${f(L * .55)})`), HITAM);
  }
  /** loreng otomatis: n gumpalan besar berliku, prisma melintang per sisi */
  gumpal(benih, [y0, y1], [z0, z1], n, ukuran = .7) {
    acak = benih * 7919 + 13;
    return [-1, 1].flatMap(s => Array.from({ length: n }, (_, i) => {
      const yc = y0 + ((i + .25 + rnd() * .5) * (y1 - y0)) / n, zc = z0 + (.15 + rnd() * .7) * (z1 - z0), a = ukuran * (.8 + rnd() * .6), b = ukuran * (.6 + rnd() * .5);
      const p = cr(Array.from({ length: 7 }, (_, k) => { const t = (k / 7) * 2 * Math.PI, m = .7 + rnd() * .5; return [yc + a * m * Math.cos(t), zc + b * m * Math.sin(t)]; }), 3, true);
      return s > 0 ? prismaX(p, .003, 6) : prismaX(p, -6, -.003);
    }));
  }
}
const nafR0 = h => h * 2.6;

/** ukuran tampak [lebar, panjang, tinggi] dari data nyata: rotor garis tengah D dengan n bilah berhenti di sudut a0; badan = [yHidung, yEkor] sejauh panjang badan nyata; lain = lebar/tinggi nyata */
export function ukur({ D, n, a0 = 0, badan: [ya, yb], T, y = 0, W = 0, c = .06 }) {
  // sudut bilah ikut dihitung selebar tali busur c (bagian dari jari-jari)
  const R = D / 2, q = (c * R) / 2, s = Array.from({ length: n }, (_, i) => ((a0 + (360 * i) / n) * Math.PI) / 180);
  const xs = s.flatMap(t => [1, -1].map(k => R * Math.cos(t) - k * q * Math.sin(t))), ys = s.flatMap(t => [1, -1].map(k => y + R * Math.sin(t) + k * q * Math.cos(t)));
  return [Math.max(W, Math.max(...xs) - Math.min(...xs)), Math.max(yb, ...ys) - Math.min(ya, ...ys), T].map(v => +v.toFixed(2));
}

/** daftar(aset): kunci → {data, buat}. Mengembalikan fungsi aset(kunci, data, opsiHeli, K => …) yang mengisi ASET & DATA kit pemanggil */
/** rakitan luar yang sudah jadi: dibaca kit interior (lam, lubangKulit, titik) */
export const RAKITAN = {};
export const pendaftar = (ASET, DT) => (kunci, data, opsi, buat) => {
  const K = new Heli(kunci, opsi);
  buat(K);
  RAKITAN[kunci] = K;
  if (kunci.endsWith('-dalam')) { ASET[kunci] = () => K.baris; return; }
  DT[kunci] = { halus: 30, kotor: 0, ...data, poros: { ...K.poros, ...data.poros }, anak: { ...K.anak, ...data.anak }, gerak: { ...K.gerak, ...data.gerak }, titik: { ...K.titik, ...data.titik } };
  if (data.berdiri) DT[kunci].titik.berdiri = data.berdiri;
  ASET[kunci] = () => K.baris;
};
export { sayap, sirip, badan, prismaX, prismaY, prismaZ, kotak, silinder, bola, pipa, bubut, bubutY, bubutX, deret, lingkar, susut, rrect, cr, lengkung, loftX, loftY, airfoil, DUA, CAT, M, hex, f, P, pts2, HITAM, BENING, KANVAS, KANVAS_TUA, KROM, KARET, BESI, SENJATA, LAMPU, LAMPU_MERAH };

/** dua kokpit bertingkat satu garis: o = { kan, Y, ambang | zk, bak, a: [y,z,lantai,[panel]], b: […], gaya } → kanopi + isi + titik duduk */
export function duaKokpit(K, { kan, Y, ambang = null, zk = null, naik = 0, bak, a, b, gaya = 'layar', nama = 'kanopi', bahan = K.A, tepi }) {
  K.kanopi(kan, ambang ? panelDatar(kan, Y, ambang, tepi ? { tepi } : {}) : panelLengkung(Y, zk, { naik }), { nama, bak, bahan });
  K.kokpit({ satu: true, y: a[0], z: a[1], lantai: a[2], panel: a[3], nama: 'a', gaya });
  K.kokpit({ satu: true, y: b[0], z: b[1], lantai: b[2], panel: b[3], nama: 'b', gaya });
  K.titik.duduk[0][4] = 'penembak';
  K.titik.duduk[1][4] = 'pilot';
}

/** isi kabin angkut: o = { y:[depan,belakang], z: lantai, langit, kok: opsi kokpit, bangku: [[x,y,putarZ]…], h: tinggi dudukan bangku, pintu? } → lantai + sekat belakang + kokpit + bangku + titik duduk */
export function isiKabin(K, { y, z, langit, kok, h = .44, bangku = [], sekatTengah = null, sekat = true, t = .045 }) {
  K.lantai(z, [y[0], y[1]], { tebalKulit: t });
  if (sekat) K.sekat('sekat', y[1] - .02, { zBawah: z - .05, zAtas: langit, tebalKulit: t });
  if (sekatTengah) K.sekat('sekat_tengah', sekatTengah[0], { zBawah: z - .05, zAtas: sekatTengah[1] || langit, tebalKulit: t, pintu: sekatTengah[2] || null });
  if (kok) K.kokpit({ lantai: z, ...kok });
  if (bangku.length) K.bangku('bangku', bangku.map(([x, yy, p]) => [x, yy, z, p]), { h });
  bangku.forEach(([x, yy, p], i) => K.duduk(Math.abs(p) === 90 ? K.rapat(x, yy, z) - Math.sign(x) * .06 : x, yy, z + h + .01, (p * Math.PI) / 180, `pasukan ${i + 1}`, h));
}
/** roket/rudal di gantungan samping kabin: palang + muatan */
export function gantungan(K, x0, x1, y, z, jenis, { h = .14, dua = true, sisi = null, r = .035 } = {}) {
  (sisi ? [[sisi, sisi > 0 ? 'l' : 'r']] : DUA).forEach(([s, n]) => {
    K.add(`palang_${n}`, `${pipa([[s * x0, y - .2, z - .12], [s * x1, y - .2, z]], r)} | add(${pipa([[s * x0, y + .25, z - .12], [s * x1, y + .25, z]], r)})`, K.G);
    K.muat(`muat_${n}`, s * x1, y, z, jenis, { h });
  });
}

/** pintu landai (ramp) belakang dari kulit badan. y0,z0 = engsel di lantai; y1,z1 = bibir belakang; zA = tepi atas lubang; w = setengah lebar.
 *  Pakai: const L = landai({...}); K.kulitUtama(lam, { kurang: L.lubang, … }); L.pasang(K) → r_ramp (tertutup; putar ke bawah) + r_pintub (daun atas, engsel atas) */
export function landai({ y0, z0, y1, z1, zA, w, yb, turun = .55, daun = true, t = .05 }) {
  const m = .018, bawah = q => prismaX([[y0 + q, z0 - 3], [y1 - q, z0 - 3], [y1 - q, z1], [y0 + q, z0]], -w + q, w - q);
  const atas = q => prismaX([[y1 + q, z1 + q], [yb + 1, z1 + q], [yb + 1, zA - q], [y1 + q, zA - q]], -w + q, w - q);
  return {
    lubang: [bawah(0), prismaX([[y1 - .06, z1 - 1], [yb + 1, z1 - 1], [yb + 1, zA], [y1 - .06, zA]], -w, w)],
    pasang(K, bahan = K.A) {
      const lam = K.lam;
      K.add('r_ramp_kulit', `_badank | intersect(${bawah(m)}) | cut(${lam.loft(-t, y0 - .4, y1 + .4)})`, bahan);
      const n = Math.hypot(y1 - y0, z1 - z0), T = (u, d) => [y0 + (y1 - y0) * u - ((z1 - z0) / n) * d, z0 + (z1 - z0) * u + ((y1 - y0) / n) * d];
      // pelat & pijakan dipotong mengikuti kulit: perut yang membulat lebih sempit daripada pintunya
      K.add('r_ramp_pelat', `${prismaX([T(.012, 0), T(.985, 0), T(.985, -.07), T(.012, -.07)].reverse(), -w + .05, w - .05)} | intersect(${lam.loft(-.02)})`, K.D);
      const ux = (Math.atan2(z1 - z0, y1 - y0) * 180) / Math.PI;
      K.add('r_ramp_pijak', gab(deret(.1, .92, Math.max(4, Math.round(n / .35))).map(u => { const [y, z] = T(u, .008), b = 2 * Math.min(w - .125, (lam.xs(y, z - .012) ?? 0) - .07); return b > .2 ? kotak(b, .05, .022, 0, y, z, 0, [ux, 0, 0]) : null; }).filter(Boolean)), ALU);
      K.ulang('r_ramp_engsel', silinder(.04, .16, 0, 0, 0, 'x', 10), [-.75, -.25, .25, .75].map(u => [u * w, y0, z0 - .03]), BESI);
      K.porosnya('ramp', [0, y0, z0], ['x', -turun, 0]);
      if (daun) {
        K.add('r_pintub_kulit', `_badank | intersect(${atas(m)}) | cut(${lam.loft(-t, y1 - .4, yb - t)})`, bahan);
        K.porosnya('pintub', [0, yb - .1, zA], ['x', 0, 1.2]);
      }
    },
  };
}
/** ganti daun atas landai(): hanya panel perut (|x| < w, y0..y1) yang bergerak, melipat KE DALAM kabin pada engsel belakangnya; sisi & pangkal ekor diam. Panggil sesudah L.pasang(K). */
export function daunLipat(K, { y0, y1, w, zA, yb, lebar = .98, t = .05, buka = -.95 }) {
  const lam = K.lam, i = K.isi.findIndex(q => q.nama === 'r_pintub_kulit'), bahan = K.isi[i].bahan, m = .018, zE = lam.z(y1, w, false); K.isi.splice(i, 1);
  const kotakY = (a, b, x, z0, z1) => prismaX([[a, z0], [b, z0], [b, z1], [a, z1]], -x, x), dalam = lam.loft(-t, y0 - .4, yb - t);
  K.add('pangkal_ekor', `_badank | intersect(${kotakY(y0 + m, yb + 1, lebar - m, .2, zA - m)}) | cut(${dalam}) | cut(${kotakY(y0 - .2, y1 + m, w + m, .1, 2.0)})`, bahan);
  K.add('r_pintub_kulit', `_badank | intersect(${kotakY(y0 + m, y1, w, .2, 1.98)}) | cut(${dalam})`, bahan);
  K.porosnya('pintub', [0, y1, zE], ['x', buka, 0]);
}
/** baling pendorong di ekor, sumbu y: bilah n, jari R → r_pendorong_* (putar sumbu z) */
export function pendorong(K, [x, y, z], R, n, { id = 'pendorong', lebar = R * .24, ujungBahan = KUNING } = {}) {
  const iris = (u, c, p) => [u * R, airfoil(-c / 2, c, 0, .11, 0, p, 5)], S = Array.from({ length: n }, (_, i) => [0, (360 * i) / n + 12, 0]), T = S.map(() => [x, y, z]);
  const bil = q => `loft([${q.map(([zz, p]) => `(${f(zz)},${pts2(tumpul(p, 0))})`).join(',')}])`;
  K.ulang(`r_${id}_bilah`, bil([iris(.16, lebar * .7, 48), iris(.5, lebar, 34), iris(.88, lebar * .9, 22)]), T, BILAH, S);
  K.ulang(`r_${id}_ujung`, bil([iris(.88, lebar * .9, 22), iris(1, lebar * .6, 20)]), T, ujungBahan, S);
  K.add(`r_${id}_naf`, bubutY([[0, -R * .16], [R * .2, -R * .16], [R * .2, R * .1], [R * .14, R * .28], [R * .05, R * .38], [0, R * .39]], x, y, z, 24), K.B);
  K.porosnya(id, [x, y, z], ['z', 0, 60]);
}
