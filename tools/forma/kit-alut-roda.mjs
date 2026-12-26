// Kit alutsista: kendaraan lapis baja beroda ban (panser, pengangkut pasukan, kendaraan antiranjau) + alat keluarga untuk kit-alut-roda-2 / -3.
// Meter ukuran asli · depan = −y · tapak z = 0 · sisi l = x negatif, r = x positif · tanpa lambang/angka/tulisan.
// Pakai: node tools/forma/kit-alut-roda.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci>
//
// CARA KERJA: tiap badan = SILUET SAMPING ∩ PENAMPANG ∩ DENAH (class Badan), lalu dipotong bidang miring (iris) dan ruang roda (arch).
//   Pelat, pintu, garis las, baut, dan lampu menempel lewat H.x(y,z) / H.z(x,y) = titik tepat di permukaan, jadi tidak ada yang melayang.
//   Poros, gerak, anak, dan titik duduk didaftarkan oleh fungsi keluarganya sendiri (K.poros, K.gerak, K.duduk) → DATA selalu cocok dengan bentuk.
// PART: roda fl fr rl rr (4×4) atau w0l w0r w1l … (6×6, 8×8, depan → belakang) · menara (y) · laras (x, − = naik; anak menara)
//   senjata atap: stasiun (y) + stasiunl (x) · palka* (x atau z) · pintu* (y) · tangga/ram belakang: ram (x, − = turun ke tanah)
import {
  Rakit, kotak, silinder, bola, pipa, prismaX, prismaY, prismaZ, pita, loftZ, loftY, bubut, bubutY, bubutX, telur, deret, lingkar, DUA, f, P, pts2, cr, rrect, susut, potong,
  CAT, M, hex, KARET, BESI, BAJA_TUA, HITAM, SENJATA, KROM, KACA, LAMPU, LAMPU_MERAH, KAYU, GAGANG, KANVAS, KANVAS_TUA, KULIT, TALI, BENING, KREM, KREM2, KIRI, KANAN,
  senapanMesin, pegangan, jeriken, gulungan, alatSamping, kabelDerek, kait, antena, kursi, kemudi, papanJarum, pedal, tuas, petiPeluru, ransel, tulis, rantai, rodaTank, rodaGigi, radio, lengkung,
} from './alat-perang.mjs';
import { PERANG_POROS, PERANG_ANAK } from './kit-kendaraan-perang.mjs';

export const ASET = {};
export const DATA = {};
export const gabung = d => d.reduce((a, b) => `${a} | add(${b})`);

/* =====================================================================================================
   1. KERANGKA: perakit yang mendaftarkan poros/gerak/titik sendiri
   ===================================================================================================== */
export class Kend extends Rakit {
  constructor(kunci, D) { super(kunci); this.D = D; }
  // koordinat Sculta → ENGINE
  poros(id, x, y, z, gerak, anak) {
    this.D.poros[id] = [x, z, -y].map(v => +v.toFixed(3));
    if (gerak) this.D.gerak[id] = gerak;
    if (anak) this.D.anak[id] = anak;
  }
  /** h = tinggi permukaan jok dari lantai di bawah kaki (bila diisi, gaya duduk ikut rendah/tinggi jok) */
  duduk(x, y, z, siapa, ry = 0, h = null) { (this.D.titik.duduk ||= []).push([+x.toFixed(3), +z.toFixed(3), +(-y).toFixed(3), +ry.toFixed(3), siapa, ...(h == null ? [] : [{ lantai: +Math.min(.6, Math.max(.12, h)).toFixed(2), maju: .5 }])]); }
  berdiri(x, y, z, siapa, ry = 0) { (this.D.titik.berdiri ||= []).push([+x.toFixed(3), +z.toFixed(3), +(-y).toFixed(3), +ry.toFixed(3), siapa]); }
}
export function buat(DATA, ASET) {
  return (kunci, data, fn) => {
    DATA[kunci] = { halus: 20, kotor: .35, ...data };
    ASET[kunci] = () => {
      const D = DATA[kunci];
      D.poros = {}; D.anak = {}; D.gerak = {}; D.titik = {}; D.buka = data.buka || [];
      PERANG_POROS[kunci] = D.poros; PERANG_ANAK[kunci] = D.anak;
      const K = new Kend(kunci, D);
      BADAN.delete(D);
      fn(K);
      // titik orang dari berkas interior (kit-alut-roda-5) digabung ke kunci luarnya
      Object.entries(D.titikDalam || {}).forEach(([k, v]) => { D.titik[k] = [...(D.titik[k] || []), ...v]; });
      // cucu didahulukan: forma.js menghitung letak relatif anak sekali jalan
      const dalam = id => (D.anak[id] ? 1 + dalam(D.anak[id]) : 0);
      D.anak = Object.fromEntries(Object.entries(D.anak).sort((a, b) => dalam(b[0]) - dalam(a[0])));
      PERANG_ANAK[kunci] = D.anak;
      D.gerak.roda = 1;
      return K.baris;
    };
    ASET[kunci].gambar = fn;   // dipakai kit cerita untuk versi rusak
  };
}
// jalankan semua generator sekali supaya DATA (poros, gerak, titik) terisi saat diimpor
export const daftarkan = ASET => Object.entries(ASET).forEach(([k, fn]) => { try { fn(); } catch (e) { console.error('gagal menyiapkan', k, e.message); } });
const aset = buat(DATA, ASET);

/* ---------- warna ---------- */
export const W = {
  zaitun: CAT('#6d7350'), zaitun2: CAT('#5b6142'), nato: CAT('#68715a'), nato2: CAT('#58614c'), hutan: CAT('#5b6349'), hutan2: CAT('#4c543d'),
  soviet: CAT('#6b7354'), soviet2: CAT('#5c6448'), gurun: CAT('#b7a077'), gurun2: CAT('#a08a62'), pasir: CAT('#c4ad80'), pasir2: CAT('#ab9468'),
  abu: CAT('#6f777a'), abu2: CAT('#5d6568'), kelabu: CAT('#7f8782'), kuning: CAT('#b59d63'), kuning2: CAT('#9d8651'), cokelat: CAT('#6f553a'), cokelat2: CAT('#5a4530'),
  loreng: CAT('#3b4031'), pink: CAT('#c79a86'), pink2: CAT('#b18471'), biru: CAT('#5e7488'), putih: CAT('#cfd0c6'),
};

/* =====================================================================================================
   2. BADAN: siluet samping ∩ penampang ∩ denah
   ===================================================================================================== */
export const cermin = h => {
  const b = h.slice().reverse().map(([x, v]) => [-x, v]);
  return h.concat(b.filter(([x]) => Math.abs(x) > 1e-6));
};
const interp = (seg, a) => {   // nilai kedua terbesar di potongan garis pada nilai pertama = a
  let v = -Infinity;
  seg.forEach(([p, q]) => {
    const [a0, b0] = p, [a1, b1] = q;
    if ((a - a0) * (a - a1) > 1e-9) return;
    v = Math.max(v, Math.abs(a1 - a0) < 1e-9 ? Math.max(b0, b1) : b0 + ((b1 - b0) * (a - a0)) / (a1 - a0));
  });
  return v;
};
const garis = (p, tutup) => p.slice(0, tutup ? undefined : -1).map((q, i) => [q, p[(i + 1) % p.length]]);
let nomor = 0;
// badan berongga yang pernah dibuat, supaya berkas interior bisa melapisi dinding dalamnya: DATA[kunci] → [{B, tebal, rongga, lubang, buka}]
export const BADAN = new Map();
/** rongga yang menyempit di antara ruang roda: di bawah za selebar ±xa, di atasnya bebas */
export const ruang = (xa, za, y0, y1, z0, z1) => `${kotak(9, y1 - y0, z1 - za, 0, (y0 + y1) / 2, (z1 + za) / 2)} | add(${kotak(2 * xa, y1 - y0, za - z0 + .05, 0, (y0 + y1) / 2, (z0 + za + .05) / 2)})`;
export class Badan {
  /** sisi = [[y,z]…] tertutup · tampang = separuh [[x,z]…] bawah→atas · denah = separuh [[x,y]…] depan→belakang
   *  iris = [[titik],[normal keluar]] bidang pemotong (dicerminkan kiri-kanan) · arch = [{y,r,z,xin,gaya:'bundar'|'trapesium',bawah}] ruang roda */
  constructor(K, n, { sisi, tampang, denah, iris = [], arch = [] }) {
    Object.assign(this, { K, n, sisi, tampang, denah, arch, temps: new Map(), iris: iris.map(([p, v]) => { const L = Math.hypot(...v); return [p, v.map(q => q / L)]; }) });
    const y = sisi.map(p => p[0]), z = sisi.map(p => p[1]);
    this.Y = [Math.min(...y), Math.max(...y)]; this.Z = [Math.min(...z), Math.max(...z)]; this.X = Math.max(...denah.map(p => p[0]));
  }
  bentuk(d = 0) {
    const [y0, y1] = this.Y, [z0, z1] = this.Z, X = this.X + 1, S = p => (d ? susut(p, d) : p);
    let b = `${prismaX(S(this.sisi), -X, X)} | intersect(${prismaY(S(cermin(this.tampang)), y0 - 1, y1 + 1)}) | intersect(${prismaZ(S(cermin(this.denah)), z0 - 1, z1 + 1)})`;
    this.iris.forEach(([p, v]) => (Math.abs(v[0]) < 1e-6 ? [1] : [1, -1]).forEach(s => {
      const n = [v[0] * s, v[1], v[2]], c = [p[0] * s, p[1], p[2]].map((q, i) => q + n[i] * (6 - d));
      b += ` | cut(box(24,24,12) | rot(0,${f((Math.acos(n[2]) * 180) / Math.PI)},${f((Math.atan2(n[1], n[0]) * 180) / Math.PI)}) | move${P(...c)})`;
    }));
    return b;
  }
  // bentuk ± d disimpan sebagai bentuk sementara (dipakai berulang)
  t(d = 0) {
    const k = f(d);
    if (!this.temps.has(k)) { const n = `${this.n}${nomor++}`; this.K.temp(n, this.bentuk(d)); this.temps.set(k, `_${n}`); }
    return this.temps.get(k);
  }
  // lebar separuh permukaan di (y, z)
  x(y, z) {
    let v = Math.min(interp(garis(this.tampang.map(([a, b]) => [b, a])), z), interp(garis(this.denah.map(([a, b]) => [b, a])), y));
    this.iris.forEach(([p, n]) => { if (n[0] > .02) v = Math.min(v, (n[0] * p[0] + n[1] * (p[1] - y) + n[2] * (p[2] - z)) / n[0]); });
    return v;
  }
  // tinggi permukaan atas di (x, y)
  z(x, y) {
    const T = cermin(this.tampang);
    let v = Math.min(interp(garis(this.sisi, true), y), interp(garis(T, true), x));
    this.iris.forEach(([p, n]) => { if (n[2] > .02) v = Math.min(v, (n[2] * p[2] + n[1] * (p[1] - y) + n[0] * (p[0] - Math.abs(x))) / n[2]); });
    return v;
  }
  // y permukaan depan (−1) atau belakang (+1) di tinggi z
  y(z, arah = 1) { return arah * interp(garis(this.sisi.map(([a, b]) => [b, arah * a]), true), z); }
  miringAtas(y) { return (Math.atan2(this.z(0, y + .06) - this.z(0, y - .06), .12) * 180) / Math.PI; }
  polaArch({ y, r, z, gaya = 'bundar', rd = r, rb = r, tinggi = r }) {
    if (gaya === 'trapesium') return [[y - rd * 1.12, -.5], [y - rd * 1.12, z * .7], [y - rd * .72, z + tinggi], [y + rb * .72, z + tinggi], [y + rb * 1.12, z * .7], [y + rb * 1.12, -.5]];
    return [[y - r, -.5], ...deret(Math.PI, 0, 15).map(a => [y + r * Math.cos(a), z + tinggi * Math.sin(a)]), [y + r, -.5]];
  }
  /** Bangun kulitnya. rongga = wilayah ruang dalam (bentuk) → berlubang setebal `tebal`; lubang = pemotong tambahan; buka = {id: wilayah}; loreng = [[bentuk, bahan]…] */
  jadi(nama, cat, { rongga = null, tebal = .05, lubang = [], buka = {}, loreng = [], dalamArch = HITAM, bibir = null } = {}) {
    const K = this.K, L = [];
    this.arch.forEach(a => DUA.forEach(([s]) => L.push(prismaX(this.polaArch(a), s > 0 ? a.xin : -this.X - 1, s > 0 ? this.X + 1 : -a.xin))));
    if (rongga) { K.temp(`${this.n}r`, `${this.bentuk(tebal)} | intersect(${rongga})`); L.push(`_${this.n}r`); }
    K.temp(`${this.n}k`, potong(this.t(0), [...L, ...lubang]));
    const daerah = Object.entries(buka), dasar = `_${this.n}k`;
    const pecah = (b, awalan, akhiran) => {
      let sisa = b;
      loreng.forEach(([w, bahan], i) => { K.add(`${awalan}${nama}_loreng${i}${akhiran}`, `${b} | intersect(${w})${loreng.slice(0, i).map(q => ` | cut(${q[0]})`).join('')}`, bahan); sisa += ` | cut(${w})`; });
      K.add(`${awalan}${nama}${akhiran}`, sisa, cat);
    };
    daerah.forEach(([id, w]) => { K.temp(`${this.n}k${id}`, `${dasar} | intersect(${w})`); pecah(`_${this.n}k${id}`, `r_${id}_`, ''); });
    if (daerah.length) { K.temp(`${this.n}ks`, potong(dasar, daerah.map(q => q[1]))); pecah(`_${this.n}ks`, '', ''); } else pecah(dasar, '', '');
    this.rongga = rongga;
    if (rongga && K.D) BADAN.set(K.D, [...(BADAN.get(K.D) || []), { B: this, tebal, rongga, lubang, buka }]);
    // dinding dalam ruang roda gelap + bibir spatbor
    this.arch.forEach((a, i) => DUA.forEach(([s, sd]) => {
      if (dalamArch) K.add(`arch_dalam${i}_${sd}`, `${prismaX(this.polaArch({ ...a, r: a.r - .015, rd: (a.rd ?? a.r) - .015, rb: (a.rb ?? a.r) - .015, tinggi: (a.tinggi ?? a.r) - .015 }), s * a.xin - .006, s * a.xin + .006)} | intersect(${kotak(9, 9, 4, 0, a.y, 2.35)})`, dalamArch);
      if (bibir) {
        const t = this.polaArch(a).slice(1, -1).filter(([, z]) => z > (a.bawah ?? Math.max(.5, this.Z[0] + .01)));
        const q = t.flatMap((a, j) => (j && this.x(...a) !== this.x(...t[j - 1]) ? [.25, .5, .75].map(f => a.map((v, c) => t[j - 1][c] + (v - t[j - 1][c]) * f)) : []).concat([a]));   // mengikuti lekuk badan di antara dua sudut
        K.add(`arch_bibir${i}_${sd}`, pipa(q.map(([y, z]) => [s * (Math.min(this.x(y, z), this.X) - .004), y, z]), bibir), cat);
      }
    }));
    return this;
  }
  // pelat yang mengikuti permukaan: tebal t, hanya di dalam wilayah `w`
  tempel(nama, w, t, bahan, dalam = .012) { this.K.add(nama, `${this.t(-t)} | intersect(${w}) | cut(${this.t(dalam)})`, bahan); }
  // pelat di sisi s: rentang y & z
  pelat(nama, s, [y0, y1], [z0, z1], t, bahan, b = .05) {
    const p = susut([[y0, z0], [y1, z0], [y1, z1], [y0, z1]], 0), c = b ? [[y0 + b, z0], [y1 - b, z0], [y1, z0 + b], [y1, z1 - b], [y1 - b, z1], [y0 + b, z1], [y0, z1 - b], [y0, z0 + b]] : p;
    this.tempel(nama, prismaX(c, s > 0 ? .3 : -this.X - 1, s > 0 ? this.X + 1 : -.3), t, bahan);
  }
  // garis las melingkari badan di y, atau memanjang di z
  garis(nama, ys, bahan, l = .022, t = .008) { ys.forEach(y => this.tempel(nama, kotak(9, l, 9, 0, y, 1.5), t, bahan)); }
  baut(nama, s, titik, r = .02, bahan = BESI) { this.K.ulang(nama, silinder(r, .035, 0, 0, 0, 'x', 6), titik.map(([y, z]) => [s * (this.x(y, z) + .004), y, z]), bahan); }
  /** daun pintu samping mengikuti lekuk badan → part r_<id> (engsel tegak). engsel 'depan' | 'belakang' */
  pintu(id, s, [y0, y1], [z0, z1], cat, { engsel = 'depan', t = .022, port = null, jendela = null, gagang = true, buang = null } = {}) {   // buang = wilayah yang tidak boleh ditempati daun (mis. muka kaca depan yang miring)
    const K = this.K, sd = s > 0 ? 'r' : 'l', w = b => prismaX([[y0 + b, z0], [y1 - b, z0], [y1, z0 + b], [y1, z1 - b], [y1 - b, z1], [y0 + b, z1], [y0, z1 - b], [y0, z0 + b]], s > 0 ? .4 : -this.X - 1, s > 0 ? this.X + 1 : -.4);
    let b = `${this.t(-t)} | intersect(${w(.06)}) | cut(${this.t(this.rongga ? .042 : .012)})`;
    if (jendela) b += ` | cut(${jendela})`;
    if (buang) b += ` | cut(${buang})`;
    K.add(`r_${id}_daun`, b, cat);
    const ye = engsel === 'depan' ? y0 : y1, yg = engsel === 'depan' ? y1 - .1 : y0 + .1, zm = (z0 + z1) / 2;
    [z0 + (z1 - z0) * (buang ? .12 : .2), z0 + (z1 - z0) * (buang ? .42 : .8)].forEach(z => K.add(`r_${id}_engsel`, `${silinder(.024, .13, s * (this.x(ye, z) + t), ye, z, 'z', 10)} | add(${kotak(.03, .14, .05, s * (this.x(ye, z) + t), ye + (engsel === 'depan' ? .08 : -.08), z)})`, BESI));
    if (gagang) K.add(`r_${id}_gagang`, pipa([[s * (this.x(yg, zm - .08) + t - .01), yg, zm - .08], [s * (this.x(yg, zm) + t + .045), yg, zm - .07], [s * (this.x(yg, zm) + t + .045), yg, zm + .07], [s * (this.x(yg, zm + .08) + t - .01), yg, zm + .08]], .013), BESI);
    const xe = s * (this.x(ye, zm) + t);
    K.poros(id, xe, ye, zm, ['y', 0, (engsel === 'depan' ? -s : s) * 1.7]);
    return sd;
  }
  /** pintu/ram belakang mengikuti bidang belakang. engsel 'kiri' | 'kanan' | 'bawah' */
  belakang(id, [x0, x1], [z0, z1], cat, { engsel = 'bawah', t = .025, b = .06, jendela = null, gagang = true } = {}) {
    const K = this.K, w = prismaY([[x0 + b, z0], [x1 - b, z0], [x1, z0 + b], [x1, z1 - b], [x1 - b, z1], [x0 + b, z1], [x0, z1 - b], [x0, z0 + b]], this.Y[1] - 1.1, this.Y[1] + 1);
    K.add(`r_${id}_daun`, `${this.t(-t)} | intersect(${w}) | cut(${this.t(this.rongga ? .05 : .012)})${jendela ? ` | cut(${jendela})` : ''}`, cat);
    const zm = (z0 + z1) / 2, xm = (x0 + x1) / 2;
    if (engsel === 'bawah') {
      K.ulang(`r_${id}_engsel`, `${silinder(.03, .16, 0, 0, 0, 'x', 10)} | add(${kotak(.1, .03, .14, 0, .01, .06)})`, [x0 + (x1 - x0) * .2, x0 + (x1 - x0) * .8].map(x => [x, this.y(z0) + t, z0 + .03]), BESI);
      const xd = (x1 - x0) * .24, za = z0 + (z1 - z0) * .14, zb = z1 - (z1 - z0) * .12;
      const pl = (a, c, tt) => `${this.t(-tt)} | intersect(${prismaY(segi(xm - a, xm + a, za + c, zb - c, .08), this.Y[1] - 1.1, this.Y[1] + 1)}) | cut(${this.t(.01 - t)})`;
      K.add(`r_${id}_pintu_kecil`, pl(xd, 0, t + .022), cat);
      K.add(`r_${id}_rusuk`, `${gabung([-1, 1].map(s => kotak(.07, .05, (z1 - z0) * .8, xm + s * (x1 - x0) * .38, this.y(zm) + t + .012, zm, .01, [(-Math.atan2(this.y(z1 - .05) - this.y(z0 + .05), z1 - z0 - .1) * 180) / Math.PI, 0, 0])))}`, cat);
      K.add(`r_${id}_gagang`, pipa([[xm + xd - .08, this.y(zm - .1) + t, zm - .1], [xm + xd - .08, this.y(zm) + t + .07, zm - .08], [xm + xd - .08, this.y(zm) + t + .07, zm + .08], [xm + xd - .08, this.y(zm + .1) + t, zm + .1]], .013), BESI);
      K.poros(id, xm, this.y(z0) + t, z0 + .03, ['x', 0, -1.75]);
    } else {
      const xe = engsel === 'kiri' ? x0 : x1, s = engsel === 'kiri' ? 1 : -1;
      [z0 + (z1 - z0) * .2, z0 + (z1 - z0) * .8].forEach(z => K.add(`r_${id}_engsel`, `${silinder(.024, .14, xe, this.y(z) + t, z, 'z', 10)} | add(${kotak(.16, .03, .05, xe + s * .08, this.y(z) + t, z)})`, BESI));
      if (gagang) { const xg = engsel === 'kiri' ? x1 - .1 : x0 + .1; K.add(`r_${id}_gagang`, pipa([[xg, this.y(zm - .08) + t - .01, zm - .08], [xg, this.y(zm) + t + .05, zm - .07], [xg, this.y(zm) + t + .05, zm + .07], [xg, this.y(zm + .08) + t - .01, zm + .08]], .013), BESI); }
      K.poros(id, xe, this.y(zm) + t, zm, ['y', 0, s * 1.8]);
    }
  }
}
/** pita loreng bergelombang melintang (menembus x) antara y0..y1; n pita selebar ±l. Tiap benih beda pola. */
export function belang(benih, y0, y1, z0, z1, n, l = .55) {
  let a = benih * 7919 + 13;
  const rnd = () => { a = (a * 16807) % 2147483647; return a / 2147483647; };
  for (let i = 0; i < 5; i++) rnd();
  const L = (y1 - y0) / n;
  return gabung(Array.from({ length: n }, (_, i) => {
    const y = y0 + L * (i + .5) + (rnd() - .5) * L * .4, m = (rnd() - .5) * 2.2, w = l * (.7 + rnd() * .6), zs = deret(z0, z1, 5);
    const kiri = zs.map(z => [y - w / 2 + (z - z0) * m + (rnd() - .5) * w * .9, z]), kanan = zs.map(z => [y + w / 2 + (z - z0) * m + (rnd() - .5) * w * .9, z]).reverse();
    return prismaX(cr(kiri, 3).concat(cr(kanan, 3)), -4, 4);
  }));
}

/* =====================================================================================================
   3. RODA, GANDAR
   ===================================================================================================== */
// satu bentuk diulang di titik relatif, jadi satu jaring (dipakai di roda supaya jaringnya sama untuk semua roda)
const serempak = (prim, titik) => { const [a, ...b] = titik; return `${prim} | move${P(...a)}${b.length ? ` | add(${prim}, at=[${b.map(q => P(...q)).join(',')}])` : ''}`; };
/** Roda ban: ban + kembang (dua baris gigi berselang) + pelek menurut gaya:
 *  'modern' cincin pelek berbaut + naf reduksi · 'lama' piringan cekung + mur · 'lubang' piringan berlubang · 'jari' jari-jari kayu/kawat · 'mobil' piringan ringan */
export function roda(K, id, s, x, y, R, Wd, { cat, z = R, gaya = 'modern', pr = .6, gigi = 20, part = true, kembang = true, karet = KARET, jari = 12, tutup = null } = {}) {
  const n = part ? `r_${id}` : id, h = Wd / 2, rp = R * pr, T = b => `${b} | move${P(x, y, z)}`, X = (p, seg) => `${bubut(p, seg)} | rot(0,${s * 90},0)`;
  const cincin = (m, r, rr, l, d, seg = 6) => serempak(silinder(rr, l, 0, 0, 0, 'x', seg), lingkar(m, r, (a, b) => [s * d, a, b], .2));
  K.add(`${n}_ban`, T(X([[rp, -h * .78], [R * .8, -h], [R * .92, -h * .94], [R * .955, -h * .66], [R * .955, h * .66], [R * .92, h * .94], [R * .8, h], [rp, h * .78], [rp, -h * .78]], 28)), karet);
  if (kembang) {
    const g = (x0, x1, a0) => `extrude2d(${pts2(Array.from({ length: gigi }, (_, k) => [[0, .9], [.12, 1], [.52, 1], [.64, .9]].map(([u, r]) => { const a = ((k + u + a0) * 2 * Math.PI) / gigi; return [r * R * Math.cos(a), r * R * Math.sin(a)]; })).flat())}, z0=${f(x0)}, z1=${f(x1)}) | cut(cyl(${f(R * .88)},${f(Wd * 3)},segs=20)) | rot(0,90,0)`;
    K.add(`${n}_kembanga`, T(g(-h * .86, -h * .03, 0)), karet);
    K.add(`${n}_kembangb`, T(g(h * .03, h * .86, .5)), karet);
  }
  if (gaya === 'modern') {
    K.add(`${n}_pelek`, T(X([[0, -h * .5], [rp * .9, -h * .5], [rp * .94, -h * .85], [rp * 1.05, -h * .85], [rp * 1.05, h * .84], [rp * .86, h * .84], [rp * .82, h * .62], [rp * .64, h * .5], [rp * .5, h * .52], [rp * .46, h * .8], [rp * .32, h * .95], [0, h * .95]], 26)), cat);
    K.add(`${n}_mur`, T(`${cincin(12, rp * .95, R * .022, Wd * .05, h * .85)} | add(${cincin(8, rp * .57, R * .024, Wd * .06, h * .53)})`), BESI);
    K.add(`${n}_naf`, T(`${X([[0, h * .92], [rp * .16, h * .92], [rp * .13, h * 1.03], [0, h * 1.03]], 14)} | add(${cincin(5, rp * .27, R * .016, Wd * .05, h * .95)})`), tutup || HITAM);
  } else if (gaya === 'lama' || gaya === 'mobil') {
    const L = gaya === 'mobil' ? .1 : .25;
    K.add(`${n}_pelek`, T(X([[0, -h * .3], [rp * .84, -h * .3], [rp * .9, -h * .88], [rp * 1.05, -h * .88], [rp * 1.05, h * .86], [rp * .92, h * .86], [rp * .84, h * L], [rp * .56, h * (L + .22)], [rp * .44, h * (L + .3)], [rp * .4, h * .74], [rp * .22, h * .95], [0, h * .95]], 24)), cat);
    K.add(`${n}_mur`, T(cincin(6, rp * .62, R * .032, Wd * .12, h * (L + .18))), BESI);
  } else if (gaya === 'lubang') {
    K.add(`${n}_pelek`, T(`${X([[0, -h * .1], [rp * .84, -h * .1], [rp * .9, -h * .88], [rp * 1.05, -h * .88], [rp * 1.05, h * .86], [rp * .92, h * .86], [rp * .86, h * .3], [rp * .5, h * .5], [rp * .42, h * .56], [rp * .38, h * .9], [rp * .2, h * 1.05], [0, h * 1.05]], 24)} | cut(${cincin(8, rp * .69, rp * .1, Wd * 2, 0, 10)})`), cat);
    K.add(`${n}_mur`, T(cincin(8, rp * .47, R * .028, Wd * .1, h * .58)), BESI);
  } else if (gaya === 'jari') {
    K.add(`${n}_pelek`, T(X([[rp * .9, -h * .8], [rp * 1.05, -h * .8], [rp * 1.05, h * .8], [rp * .9, h * .8], [rp * .9, -h * .8]], 24)), cat);
    K.add(`${n}_naf`, T(X([[0, -h * .9], [rp * .2, -h * .9], [rp * .22, h * .9], [rp * .12, h * 1.4], [0, h * 1.4]], 16)), tutup || cat);
    K.add(`${n}_jarijari`, T(gabung(Array.from({ length: jari }, (_, i) => `${kotak(h * .7, rp * .09, rp * .8, 0, 0, rp * .54)} | rot(${f((360 * i) / jari)},0,0)`))), cat);
  }
}
/** Semua roda panser: ys = letak gandar depan→belakang. Nama part 4×4: fl fr rl rr; lebih: w0l… + gandar, lengan ayun, peredam */
export function semuaRoda(K, { x, ys, R, Wd, cat, gaya = 'modern', suspensi = 'lengan', ...o }) {
  ys.forEach((y, i) => {
    DUA.forEach(([s, sd]) => roda(K, ys.length === 2 ? (i ? 'r' : 'f') + sd : `w${i}${sd}`, s, s * x, y, R, Wd, { cat, gaya, ...o }));
  });
  if (suspensi === 'lengan') {
    K.ulang('gandar', silinder(.045, 2 * x - Wd * .9, 0, 0, 0, 'x', 10), ys.map(y => [0, y, R]), HITAM);
    K.ulang('lengan', `${kotak(.34, .3, .07, 0, 0, -.1, .02)} | add(${silinder(.055, .5, .06, 0, .18, 'z', 10)})`, ys.flatMap(y => DUA.map(([s]) => [s * (x - Wd / 2 - .16), y, R])), BESI);
  } else if (suspensi === 'daun') {
    K.ulang('gandar', `${silinder(.055, 2 * x - Wd * .8, 0, 0, 0, 'x', 10)} | add(${bola(.15, .16, .16)})`, ys.map(y => [0, y, R]), HITAM);
    K.ulang('per', `${prismaX(pita([[-.46, .1], [-.24, .03], [0, 0], [.24, .03], [.46, .1]], .022), -.035, .035)} | add(${prismaX(pita([[-.34, .035], [-.17, -.01], [0, -.03], [.17, -.01], [.34, .035]], .022), -.035, .035)}) | add(${prismaX(pita([[-.2, -.02], [0, -.055], [.2, -.02]], .022), -.035, .035)}) | add(${kotak(.1, .1, .16, 0, 0, -.02)})`, ys.flatMap(y => DUA.map(([s]) => [s * (x - Wd / 2 - .22), y, R + .1])), BESI);
  }
}

/* =====================================================================================================
   4. BAGIAN BERGERAK & PERLENGKAPAN LUAR
   ===================================================================================================== */
/** Palka: engsel di (x,y,z); daun memanjang menjauhi engsel. arah = sisi engsel: 'belakang' (daun ke depan) | 'depan' | 'kiri' | 'kanan'; a = lebar sepanjang engsel, p = panjang daun; bundar → bundar garis tengah p; miring = kemiringan atap (derajat, + = naik ke belakang) */
export function tutup(K, id, [x, y, z], { a = .56, p = .52, t = .04, arah = 'belakang', bundar = false, miring = 0, cat, anak = '', per = false, buka = 1.9 } = {}) {
  const rz = { belakang: 0, depan: 180, kiri: 90, kanan: -90 }[arah], T = b => `${b}${rz ? ` | rot(0,0,${rz})` : ''}${miring ? ` | rot(${f(miring)},0,0)` : ''} | move${P(x, y, z)}`;
  const daun = bundar ? `${bubut([[0, 0], [p / 2, 0], [p / 2, t * .7], [p / 2 - .03, t], [0, t * 1.15]], 22)} | move(0,${f(-p / 2 - .02)},0)` : `${prismaZ(rrect(a / 2, p / 2, .07, .07, 3), 0, t)} | move(0,${f(-p / 2 - .02)},0) | bevel(sharp,0.008)`;
  K.add(`r_${id}_daun`, T(daun), cat);
  K.add(`r_${id}_engsel`, T(`${silinder(.02, a * .8, 0, 0, t * .6, 'x', 8)} | add(${kotak(.05, .13, .022, -a * .26, -.06, t + .008)}) | add(${kotak(.05, .13, .022, a * .26, -.06, t + .008)})`), BESI);
  K.add(`r_${id}_gagang`, T(pipa([[-.07, -p * .8, t], [-.07, -p * .8, t + .05], [.07, -p * .8, t + .05], [.07, -p * .8, t]], .01)), BESI);
  if (per) K.add(`r_${id}_periskop`, T(`${kotak(.2, .12, .1, 0, -p * .5, t + .05, .012)}`), cat), K.add(`r_${id}_kaca`, T(kotak(.15, .02, .05, 0, -p * .5 - .055, t + .06)), KACA);
  const g = { belakang: ['x', 0, -buka], depan: ['x', 0, buka], kiri: ['z', 0, buka], kanan: ['z', 0, -buka] }[arah];
  K.poros(id, x, y, z + .02, g, anak);
}
// deret periskop/blok kaca pengemudi di atap atau lereng; titik = [[x,y,z,putarZ]…]
export function blokKaca(K, n, titik, cat, { w = .2, t = .11, awalan = '' } = {}) {
  K.ulang(`${awalan}${n}`, `${prismaX([[-.07, -.02], [.09, -.02], [.09, t * .8], [.02, t], [-.05, t], [-.07, t * .85]], -w / 2, w / 2)}`, titik.map(q => q.slice(0, 3)), cat, titik.map(q => [0, 0, q[3] || 0]));
  K.ulang(`${awalan}${n}_kaca`, `${kotak(w * .8, .012, t * .5, 0, -.071, t * .48)}`, titik.map(q => q.slice(0, 3)), KACA, titik.map(q => [0, 0, q[3] || 0]));
}
/** Pelontar asap: n tabung di sisi s; dongak derajat; sebar derajat antar tabung; awalan 'r_menara_' bila di menara */
export function asap(K, n, x, y, z, s, { jumlah = 4, r = .042, L = .2, awalan = '', cat = HITAM, ruang = .11, arah = 40, baris = 1, sebar = 8 } = {}) {
  const t = [], p = [];
  for (let b = 0; b < baris; b++) for (let i = 0; i < jumlah; i++) { t.push([x + s * i * .015, y + (i - (jumlah - 1) / 2) * ruang, z + b * ruang]); p.push([48, 0, s * (arah + (i - (jumlah - 1) / 2) * sebar)]); }
  K.ulang(`${awalan}${n}`, `${bubut([[0, 0], [r, 0], [r, L], [r * .78, L], [r * .78, L * .7], [0, L * .7]], 12)}`, t, cat, p);
  K.add(`${awalan}${n}_kaki`, kotak(.07, jumlah * ruang, .04 + (baris - 1) * ruang, x - s * .02, y, z + ((baris - 1) * ruang) / 2), BESI);
}
// lampu depan kotak berpelindung (dua bohlam) — kendaraan modern
export function lampuKotak(K, n, x, y, z, cat, { w = .3, h = .16, jaga = true, d = .12 } = {}) {
  K.add(`${n}_rumah`, `${kotak(w, d, h, x, y, z, .02)} | cut(${kotak(w * .88, d, h * .78, x, y - d * .75, z)})`, cat);
  K.ulang(`${n}_bohlam`, `${bubutY([[0, 0], [h * .33, 0], [h * .26, .03], [0, .04]], 0, 0, 0, 14)}`, [[x - w * .22, y - d * .24, z], [x + w * .22, y - d * .24, z]], LAMPU);
  if (jaga) K.add(`${n}_jaga`, `${pipa([[x - w * .56, y + .04, z - h * .6], [x - w * .56, y - d * .9, z - h * .5], [x - w * .56, y - d * .9, z + h * .5], [x - w * .56, y + .04, z + h * .66]], .012)} | add(${pipa([[x + w * .56, y + .04, z - h * .6], [x + w * .56, y - d * .9, z - h * .5], [x + w * .56, y - d * .9, z + h * .5], [x + w * .56, y + .04, z + h * .66]], .012)}) | add(${silinder(.012, w * 1.12, x, y - d * .9, z + h * .36, 'x', 6)}) | add(${silinder(.012, w * 1.12, x, y - d * .9, z - h * .36, 'x', 6)})`, cat);
}
// lampu bundar kecil berumah mangkuk
export function lampuBulat(K, n, x, y, z, r, cat, { kaki = 0, jaga = false } = {}) {
  if (kaki) K.add(`${n}_kaki`, silinder(r * .25, kaki, x, y + r * .4, z - r * .6 - kaki / 2, 'z', 8), cat);
  K.add(`${n}_rumah`, bubutY([[0, -r * 1.3], [r * .6, -r * 1.1], [r, -r * .3], [r * 1.08, 0], [r * 1.08, r * .25], [r * .92, r * .25], [r * .9, 0], [0, 0]], x, y, z, 18), cat);
  K.add(`${n}_kaca`, bubutY([[0, 0], [r * .9, 0], [r * .75, r * .24], [0, r * .34]], x, y, z, 16), LAMPU);
  if (jaga) K.add(`${n}_jaga`, `${pipa([[x - r * 1.3, y + r, z - r * .5], [x - r * 1.3, y - r, z - r * .4], [x + r * 1.3, y - r, z - r * .4], [x + r * 1.3, y + r, z - r * .5]], r * .12)} | add(${pipa([[x - r * 1.3, y + r, z + r * .5], [x - r * 1.3, y - r, z + r * .5], [x + r * 1.3, y - r, z + r * .5], [x + r * 1.3, y + r, z + r * .5]], r * .12)}) | add(${pipa([[x, y - r, z - r * .5], [x, y - r, z + r * 1.3], [x, y + r, z + r * 1.3]], r * .12)})`, cat);
}
export const lampuBelakang = (K, n, x, y, z, { w = .09, h = .16 } = {}) => {
  K.add(`${n}_rumah`, kotak(w * 1.3, .06, h * 1.2, x, y, z, .012), HITAM);
  K.add(`${n}_kaca`, `${kotak(w, .03, h * .42, x, y + .03, z + h * .26, .008)}`, LAMPU_MERAH);
  K.add(`${n}_mundur`, `${kotak(w, .03, h * .36, x, y + .03, z - h * .26, .008)}`, LAMPU);
};
/** kisi udara: bingkai + bilah, bidang 'atas' | 'samping' | 'belakang'/'depan'. pusat (x,y,z); ukuran a × b */
export function kisi(K, n, x, y, z, a, b, cat, { bidang = 'atas', bilah = 8, s = 1, bahan = HITAM, awalan = '' } = {}) {
  const T = bidang === 'atas' ? '' : bidang === 'samping' ? ` | rot(0,${s * 90},0)` : bidang === 'depan' ? ' | rot(90,0,0)' : ' | rot(-90,0,0)';
  // lokal: a sepanjang sumbu lintang (x), b sepanjang y; permukaan menghadap +z
  const lok = q => `${q}${T} | move${P(x, y, z)}`;
  const [A, B] = bidang === 'samping' ? [b, a] : [a, b];
  K.add(`${awalan}${n}_bingkai`, lok(`${kotak(A + .07, B + .07, .035)} | cut(${kotak(A, B, .2)})`), cat);
  K.add(`${awalan}${n}_dasar`, lok(kotak(A + .02, B + .02, .012, 0, 0, -.012)), HITAM);
  const arah = bidang === 'samping';
  K.add(`${awalan}${n}_bilah`, lok(serempak(`${arah ? kotak(.012, B + .02, (A / bilah) * .8, 0, 0, 0, 0, [0, 50, 0]) : kotak(A + .02, .012, (B / bilah) * .8, 0, 0, 0, 0, [50, 0, 0])}`, deret(-.5 + .5 / bilah, .5 - .5 / bilah, bilah).map(u => (arah ? [u * A, 0, 0] : [0, u * B, 0])))), bahan);
}
export function knalpot(K, n, titik, r, { bahan = BAJA_TUA, peredam = null } = {}) {
  K.add(n, pipa(titik, r), bahan);
  if (peredam) { const [x, y, z, L, R, sb] = peredam; K.add(`${n}_peredam`, `${bubut([[0, -L / 2], [R * .8, -L / 2], [R, -L * .42], [R, L * .42], [R * .8, L / 2], [0, L / 2]], 16)} | ${sb === 'x' ? 'rot(0,90,0)' : sb === 'z' ? 'move(0,0,0)' : 'rot(90,0,0)'} | move${P(x, y, z)}`, bahan); }
}
export function spion(K, n, s, x, y, z, { L = .3, w = .17, h = .28, naik = .12 } = {}) {
  K.add(`${n}_tangkai`, pipa([[x, y, z], [x + s * L * .8, y - .06, z + naik], [x + s * L, y - .08, z + naik + h * .2]], .013), HITAM);
  K.add(n, kotak(w, .045, h, x + s * L, y - .1, z + naik + h * .3, .015), HITAM);
  K.add(`${n}_cermin`, kotak(w * .82, .008, h * .84, x + s * L, y - .075, z + naik + h * .3), KROM);
}
// sepatu tarik modern (dua kuping + sekel)
export const sekel = (K, n, x, y, z, dy) => K.add(n, `${kotak(.03, .12, .12, x - .045, y + dy * .04, z, .01)} | add(${kotak(.03, .12, .12, x + .045, y + dy * .04, z, .01)}) | add(${silinder(.018, .16, x, y + dy * .07, z, 'x', 8)}) | add(${pipa([[x - .03, y + dy * .07, z], [x - .035, y + dy * .15, z - .04], [x + .035, y + dy * .15, z - .04], [x + .03, y + dy * .07, z]], .013)})`, BESI);
// peti perkakas di sisi, sumbu panjang y
export function peti(K, n, x, y, z, w, p, h, cat, { kunci = true, s = Math.sign(x) || 1 } = {}) {
  K.add(n, `${kotak(w, p, h, x, y, z, .018)}`, cat);
  K.add(`${n}_tutup`, `${kotak(w + .02, p + .02, .035, x, y, z + h / 2 - .02, .008)}`, cat);
  if (kunci) K.ulang(`${n}_kunci`, kotak(.025, .05, .08), [[x + s * (w / 2 + .012), y - p * .3, z + h * .3], [x + s * (w / 2 + .012), y + p * .3, z + h * .3]], BESI);
}
// rak pipa (keranjang barang): kotak kawat w × d × h, pusat dasar
export function rak(K, n, x, y, z, w, d, h, { r = .014, bahan = BESI, jeruji = 5, isi = null } = {}) {
  const cincin = zz => pipa([[x - w / 2, y - d / 2, zz], [x + w / 2, y - d / 2, zz], [x + w / 2, y + d / 2, zz], [x - w / 2, y + d / 2, zz], [x - w / 2, y - d / 2, zz]], r);
  K.add(n, `${cincin(z)} | add(${cincin(z + h * .5)}) | add(${cincin(z + h)})`, bahan);
  K.add(`${n}_tegak`, gabung([...deret(-.5, .5, jeruji).flatMap(u => [[x + u * w, y - d / 2], [x + u * w, y + d / 2]]), [x - w / 2, y], [x + w / 2, y]].map(([a, b]) => silinder(r * .8, h, a, b, z + h / 2, 'z', 6))), bahan);
  K.add(`${n}_dasar`, gabung(deret(-.4, .4, 4).map(u => kotak(w, .03, .012, x, y + u * d, z))), bahan);
  if (isi) {
    if (isi === 'barang' || isi === 'gulung') gulungan(K, `${n}_gulung`, x, y - d * .12, z + .14, w * .82, Math.min(.12, d * .32), KANVAS_TUA);
    if (isi === 'barang') K.add(`${n}_tas`, `${kotak(w * .32, d * .7, h * .85, x - w * .28, y + .02, z + h * .55, .05)} | add(${kotak(w * .28, d * .66, h * .7, x + w * .2, y + .03, z + h * .62, .05)})`, KANVAS);
  }
}
// tangga/pijakan: injakan berjajar di sisi
export const injakan = (K, n, s, x, y, zs, { w = .34 } = {}) => K.ulang(n, pipa([[-s * .03, -w / 2, .4], [0, -w / 2, 0], [0, w / 2, 0], [-s * .03, w / 2, .4]], .014), zs.map(z => [x, y, z]), BESI);
export function baling(K, id, x, y, z, R) {   // baling-baling air kecil di corong
  K.add(`${id}_corong`, `${bubut([[R * .96, -.1], [R * 1.06, -.1], [R * 1.06, .1], [R * .96, .1], [R * .96, -.1]], 20)} | rot(90,0,0) | move${P(x, y, z)}`, HITAM);
  K.add(`r_${id}_bilah`, `${gabung([0, 1, 2, 3].map(i => `${kotak(R * .4, .015, R * .85, 0, 0, R * .46, 0, [0, 0, 32])} | rot(0,${i * 90},0)`))} | add(${bola(R * .2, R * .3, R * .2)}) | move${P(x, y, z)}`, KUNING);
  K.poros(id, x, y, z, ['z', 0, 6.28]);
}
const KUNING = M('brass', hex('#a88a4a'), .4, .7);

/* =====================================================================================================
   5. SENJATA & MENARA
   ===================================================================================================== */
// ruas laras: [[jari, jarak]…]
export const LARAS = {
  // meriam otomatis 20–40 mm: pangkal berselubung, laras ramping, peredam berlubang di ujung
  otomatis: (k, L) => [[k * 2.6, 0], [k * 2.6, L * .1], [k * 1.9, L * .13], [k * 1.6, L * .5], [k * 1.35, L * .52], [k * 1.2, L * .9], [k * 1.9, L * .905], [k * 1.9, L * .97], [k * 1.6, L]],
  // meriam tank: selongsong panas, pengisap asap di tengah
  tank: (k, L, { evak = .55, rem = null } = {}) => { const R = k * .95, e = L * evak, u = [[R * 1.5, 0], [R * 1.45, L * .07], [R * 1.18, L * .1], [R * 1.12, e - .22], [R * 1.75, e - .2], [R * 1.85, e], [R * 1.75, e + .2], [R * 1.05, e + .22], [R * .92, L - .02], [R * .92, L]];
    return rem ? [...u.slice(0, -2), [R * .9, L - k * 7], [R * 1.6, L - k * 6.8], [R * 1.7, L - k * .6], [R * 1.4, L]] : u; },
  lama: (k, L) => [[k * 2.4, 0], [k * 2.3, L * .16], [k * 1.7, L * .2], [k * 1.35, L * .7], [k * 1.2, L - .06], [k * 1.4, L - .05], [k * 1.4, L]],
  remGanda: (k, L) => [[k * 2.2, 0], [k * 2.1, L * .14], [k * 1.6, L * .18], [k * 1.2, L - k * 6], [k * 2, L - k * 5.8], [k * 2.1, L - k * 4], [k * 1.3, L - k * 3.7], [k * 1.3, L - k * 3], [k * 2.1, L - k * 2.7], [k * 2, L - k * .6], [k * 1.6, L]],
};
/** Senjata utama sebagai part r_<id> (anak menara): poros di (x,y,z), laras keluar ke depan. mantel = {w,h,d,b,gaya:'kotak'|'bulat'|'baji'} */
export function meriam(K, { id = 'laras', anak = 'menara', x = 0, y, z, maju = .2, ruas, kal, cat, cat2 = cat, mantel = null, koaks = null, naik = .5, turun = .12, bahan = cat, seg = 20 }) {
  const n = `r_${id}_`;
  if (mantel) {
    const { w = .6, h = .5, d = .3, b = .05, gaya = 'kotak' } = mantel;
    if (gaya === 'bulat') K.add(`${n}mantel`, `${bola(w / 2, d, h / 2, x, y - maju + d * .55, z, 20)}`, cat2);
    else if (gaya === 'baji') K.add(`${n}mantel`, `${prismaX([[y - maju + d * .9, z - h / 2], [y - maju, z - h * .3], [y - maju - d * .25, z - h * .05], [y - maju - d * .1, z + h * .28], [y - maju + d * .9, z + h / 2]], x - w / 2, x + w / 2)} | bevel(sharp,${b * .4})`, cat2);
    else K.add(`${n}mantel`, `${prismaY(rrect(w / 2, h / 2, Math.min(b * 1.6, h * .3), Math.min(b * 1.6, h * .3), 3).map(([a, c]) => [a + x, c + z]), y - maju - .02, y - maju + d)} | bevel(sharp,${b * .35})`, cat2);
  }
  const [r, p] = ruas.at(-1);
  K.add(`${n}tabung`, bubutY([[0, -.12], [ruas[0][0], -.12], ...ruas, [Math.min(kal / 2, r * .75), p], [Math.min(kal / 2, r * .75), p - .2], [0, p - .2]], x, y - maju, z, seg), bahan);
  if (koaks) K.add(`${n}koaks`, bubutY([[0, -.05], [.026, -.05], [.026, .12], [.015, .13], [.015, .3], [0, .3]], x + koaks[0], y - maju, z + koaks[1], 10), SENJATA);
  K.poros(id, x, y, z, ['x', -naik, turun], anak);
}
/** Menara bersegi: tingkat = [[z, separuh denah [[x,y]…] depan→belakang]…] di koordinat badan; pusat putar (x0,y0) */
export function menara(K, { id = 'menara', x0 = 0, y0 = 0, tingkat, cat, z, cincin = .8, lubang = [], loreng = [], pisah = false, bev = .015, nama = 'kulit', putar = [-3.14, 3.14] }) {
  const n = `r_${id}_`, zb = z ?? tingkat[0][0];
  K.temp(`mnr_${id}`, `${loftZ(tingkat.map(([zz, p]) => [zz, cermin(p).map(([a, b]) => [a + x0, b])]))}${bev ? ` | bevel(sharp,${bev})` : ''}${lubang.map(l => ` | cut(${l})`).join('')}`);
  loreng.forEach(([w, b], i) => K.add(`${n}${nama}_loreng${i}`, `_mnr_${id} | intersect(${w})${pisah ? loreng.slice(0, i).map(q => ` | cut(${q[0]})`).join('') : ''}`, b));   // pisah: dua pita loreng yang bersilang tidak menempel di bidang yang sama
  K.add(`${n}${nama}`, potong(`_mnr_${id}`, loreng.map(q => q[0])), cat);
  if (cincin) K.add(`${n}cincin`, `${bubut([[0, -.04], [cincin, -.04], [cincin, .05], [0, .05]], 32)} | move${P(x0, y0, zb)}`, HITAM);
  K.poros(id, x0, y0, zb, ['y', ...putar]);
}
// kotak bidik berkaca (teropong siang/malam) di menara atau stasiun senjata
export function bidik(K, n, x, y, z, w, d, h, cat, { awalan = 'r_menara_', mata = 2 } = {}) {
  K.add(`${awalan}${n}`, `${kotak(w, d, h, x, y, z + h / 2, .02)} | cut(${kotak(w * .84, .1, h * .7, x, y - d / 2, z + h * .52)})`, cat);
  K.add(`${awalan}${n}_lensa`, gabung(mata === 1 ? [silinder(h * .28, .02, x, y - d / 2 + .042, z + h * .52, 'y', 14)] : [silinder(h * .27, .02, x - w * .2, y - d / 2 + .042, z + h * .52, 'y', 14), silinder(h * .2, .02, x + w * .22, y - d / 2 + .042, z + h * .55, 'y', 12)]), KACA);
}
/** Stasiun senjata kendali jauh di atap: part r_<id> (y) + r_<id>l (x). gaya: 'mg' 12,7 mm | 'gl' pelontar granat | 'mk30' meriam 30 mm */
export function stasiun(K, x, y, z, cat, { id = 'stasiun', gaya = 'mg', k = 1, anak = '' } = {}) {
  const n = `r_${id}_`, m = `r_${id}l_`, q = (w, d, t, a, b, c, v = 0) => kotak(w * k, d * k, t * k, x + a * k, y + b * k, z + c * k, v * k);
  K.add(`${n}alas`, `${bubut([[0, 0], [.3 * k, 0], [.3 * k, .05 * k], [.2 * k, .08 * k], [.17 * k, .2 * k], [0, .2 * k]], 22)} | move${P(x, y, z)}`, cat);
  K.add(`${n}garpu`, `${q(.44, .3, .06, 0, 0, .22, .015)} | add(${q(.05, .3, .32, -.2, 0, .37, .015)}) | add(${q(.05, .3, .32, .2, 0, .37, .015)})`, cat);
  K.add(`${n}optik`, `${q(.2, .3, .3, .36, -.02, .38, .02)} | cut(${q(.16, .1, .2, .36, -.17, .4)})`, cat);
  K.add(`${n}optik_kaca`, `${silinder(.055 * k, .02, x + .36 * k, y - .115 * k, z + .44 * k, 'y', 14)} | add(${silinder(.035 * k, .02, x + .36 * k, y - .115 * k, z + .34 * k, 'y', 12)})`, KACA);
  K.add(`${n}peti`, `${q(.26, .42, .28, -.37, .02, .36, .02)} | add(${q(.28, .44, .03, -.37, .02, .5)})`, W.zaitun2);
  K.add(`${n}kabel`, pipa([[x + .3 * k, y + .13 * k, z + .3 * k], [x + .2 * k, y + .22 * k, z + .12 * k], [x + .05 * k, y + .12 * k, z + .05 * k]], .014 * k), HITAM);
  const zl = z + .44 * k, B = (p, dy, seg = 14) => bubutY(p.map(([r, d]) => [r * k, d * k]), x, y + dy * k, zl, seg);
  if (gaya === 'mk30') {
    K.add(`${m}badan`, `${kotak(.2 * k, .8 * k, .22 * k, x, y + .06 * k, zl, .02)}`, SENJATA);
    K.add(`${m}laras`, B([[0, 0], [.05, 0], [.05, .3], [.032, .34], [.026, 1.6], [.042, 1.62], [.042, 1.76], [0, 1.76]], -.3), SENJATA);
  } else if (gaya === 'gl') {
    K.add(`${m}badan`, `${kotak(.2 * k, .42 * k, .2 * k, x, y + .05 * k, zl, .02)}`, SENJATA);
    K.add(`${m}laras`, B([[0, 0], [.045, 0], [.045, .24], [.035, .25], [.035, .34], [.024, .34], [.024, .2], [0, .2]], -.15), SENJATA);
  } else {
    K.add(`${m}badan`, `${kotak(.12 * k, .56 * k, .15 * k, x, y + .08 * k, zl, .015)} | add(${kotak(.05 * k, .1 * k, .13 * k, x, y + .4 * k, zl)})`, SENJATA);
    K.add(`${m}laras`, B([[0, 0], [.04, 0], [.04, .22], [.022, .24], [.018, .98], [.03, .99], [.03, 1.1], [.012, 1.1], [.012, 1], [0, 1]], -.18), SENJATA);
  }
  K.add(`${m}buaian`, kotak(.36 * k, .16 * k, .06 * k, x, y, zl - .1 * k, .01), cat);
  K.poros(id, x, y, z, ['y', -3.14, 3.14], anak);
  K.poros(`${id}l`, x, y, zl, ['x', -.8, .2], id);
}
/** Cincin senapan terbuka berperisai (penembak berdiri): part r_<id>; perisai depan+samping, senapan mesin di tiang */
export function cincinTembak(K, x, y, z, cat, { id = 'menara', r = .42, perisai = true, k = 1, tinggi = .5, atap = false, senjata = 'mg' } = {}) {
  const n = `r_${id}_`;
  K.add(`${n}cincin`, `${bubut([[r, 0], [r + .09, 0], [r + .09, .07], [r, .07], [r, 0]], 30)} | move${P(x, y, z)}`, HITAM);
  K.add(`${n}landasan`, `${bubut([[r - .02, .06], [r + .06, .06], [r + .06, .09], [r - .02, .09], [r - .02, .06]], 30)} | move${P(x, y, z)}`, cat);
  if (perisai) {
    const h = tinggi, R = r + .06, zz = z + .08;
    const L = (a, b) => prismaZ([a, b, [b[0] * .93, b[1] * .93], [a[0] * .93, a[1] * .93]], 0, h);
    const sudut = [[-R * .55, -R * 1.15], [R * .55, -R * 1.15], [R * 1.12, -R * .4], [R * 1.12, R * .75]];
    const bingkai = [[sudut[1], sudut[2]], [sudut[2], sudut[3]], [[-sudut[2][0], sudut[2][1]], [-sudut[1][0], sudut[1][1]]], [[-sudut[3][0], sudut[3][1]], [-sudut[2][0], sudut[2][1]]]];
    bingkai.forEach(([a, b], i) => {
      const cx = (a[0] + b[0]) / 2, cy = (a[1] + b[1]) / 2;
      K.add(`${n}perisai${i}`, `${L(a, b)}${i % 2 === 0 || i === 1 ? ` | cut(${kotak(.26, .26, h * .34, cx, cy, h * .66)})` : ''} | move${P(x, y, zz)}`, cat);
      if (i % 2 === 0 || i === 1) K.add(`${n}kaca${i}`, `${L(a, b)} | intersect(${kotak(.27, .27, h * .35, cx, cy, h * .66)}) | scale(.985,.985,1) | move${P(x, y, zz)}`, BENING);
    });
    [[-1, 1], [1, 1]].forEach(([s], i) => K.add(`${n}perisai_depan${i}`, `${prismaZ([[s * R * .14, -R * 1.15], [s * R * .55, -R * 1.15], [s * R * .55, -R * 1.06], [s * R * .14, -R * 1.06]].slice()[s > 0 ? 'slice' : 'reverse'](), 0, h * .92)} | move${P(x, y, zz)}`, cat));
  }
  if (atap) K.add(`${n}atap`, `${kotak(r * 2.1, r * 1.5, .04, x, y - r * .1, z + tinggi + .45, .012)} | add(${gabung([[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => silinder(.018, .42, x + a * r * .98, y - r * .1 + b * r * .66, z + tinggi + .23, 'z', 8)))})`, cat);
  if (senjata === 'mg') senapanMesin(K, `${n}mg`, x, y - r * 1.02, z + tinggi * .72 + .12, { k, tiang: .34 });
  K.poros(id, x, y, z, ['y', -3.14, 3.14]);
}
// antena cambuk yang ringan (dudukan + pegas + batang)
export { antena };

/* =====================================================================================================
   6. KACA & ISI KABIN
   ===================================================================================================== */
const cembung = p => (p.reduce((a, q, i) => a + q[0] * p[(i + 1) % p.length][1] - p[(i + 1) % p.length][0] * q[1], 0) > 0 ? p : p.slice().reverse());
export const segi = (a0, a1, b0, b1, c = .03) => [[a0 + c, b0], [a1 - c, b0], [a1, b0 + c], [a1, b1 - c], [a1 - c, b1], [a0 + c, b1], [a0, b1 - c], [a0, b0 + c]];
export class Kaca {
  constructor(H, tebal = .05) { this.H = H; this.isi = []; this.tebal = tebal; }
  bentuk(q, d = 0) {
    const { H } = this, p = d ? susut(cembung(q.p), -d) : cembung(q.p);
    if (q.b === 'samping') return prismaX(p, q.s > 0 ? q.xin : -H.X - 1, q.s > 0 ? H.X + 1 : -q.xin);
    return q.b === 'depan' ? prismaY(p, H.Y[0] - 1, q.batas) : prismaY(p, q.batas, H.Y[1] + 1);
  }
  // p samping = [[y,z]…]; sisi 0 = dua-duanya; part = nama part pintu (tanpa r_) bila kaca ikut pintu
  samping(p, { sisi = 0, xin = .35, part = '' } = {}) { (sisi ? [sisi] : [-1, 1]).forEach(s => this.isi.push({ b: 'samping', p, s, xin, part: part && part + (s > 0 ? 'r' : 'l') })); return this; }
  depan(p, batas, part = '') { this.isi.push({ b: 'depan', p, batas, part }); return this; }
  belakang(p, batas, part = '') { this.isi.push({ b: 'belakang', p, batas, part }); return this; }
  get lubang() { return this.isi.map(q => this.bentuk(q)); }
  pasang(cat, { bingkai = .045, menonjol = .016, karet = false } = {}) {
    const { H } = this, K = H.K;
    this.isi.forEach((q, i) => {
      const a = q.part ? `r_${q.part}_` : '', w = this.bentuk(q);
      K.add(`${a}kaca${i}`, `${H.t(.02)} | intersect(${w}) | cut(${H.t(this.tebal * .8)})`, BENING);
      if (bingkai) K.add(`${a}kaca_bingkai${i}`, `${H.t(-menonjol)} | intersect(${this.bentuk(q, bingkai)}) | cut(${w}) | cut(${H.t(.01)})`, karet ? HITAM : cat);
    });
  }
}
/** Isi kabin ringkas: jok (daftar [x,y,z,nama]), setir, dasbor berjarum, pedal, tuas. lantai = z lantai */
export function isiKabin(K, { jok = [], lantai, setir = null, dasbor = null, w = .46, bahan = KANVAS_TUA, sandar = .5, tuasDi = null, kaki = 'kotak', lantaiKotak = null, d = .44 }) {
  jok.forEach(([x, y, z, siapa, ry = 0]) => {
    K.taruh('jok', [x, y, z], ry ? (-ry * 180) / Math.PI : 0, kursi({ h: z - lantai, w, d, sandar, bahan, kaki, tb: .08 }));
    if (siapa) K.duduk(x, y, z, siapa, ry, z - lantai);
  });
  if (lantaiKotak) K.add('kabin_lantai', kotak(...lantaiKotak), HITAM);
  if (dasbor) {
    const { x = 0, y, z, w: wd, h = .24, d: dd = .26, cat = HITAM, jam } = dasbor;
    K.add('dasbor', `${prismaX([[y - dd, z - h / 2], [y, z - h / 2], [y + .02, z], [y - dd * .25, z + h / 2], [y - dd, z + h / 2]], x - wd / 2, x + wd / 2)} | bevel(sharp,0.015)`, cat);
    const xs = jam ?? (setir ? setir[0] : x);
    K.taruh('dasbor_jam', [xs, y + .012, z - .01], 0, papanJarum(.34, .13, [[-.1, 0, .045, -40], [.1, 0, .045, 30], [0, .01, .03, 60]]));
  }
  if (setir) { const [x, y, z, r = .21, m = -50] = setir; K.taruh('setir', [x, y, z], 0, kemudi(r, m, .42)); K.taruh('pedal', [x, y - .2, lantai + .01], 0, pedal(3, .12)); }
  if (tuasDi) K.taruh('tuas_gigi', tuasDi, 0, tuas(.36));
}

/* =====================================================================================================
   7. ASET: PANSER & PENGANGKUT PASUKAN
   ===================================================================================================== */
const PD2 = 'Mobil lapis baja lama', DINGIN = 'Panser Perang Dingin', APC = 'Panser angkut pasukan', TEMPUR = 'Panser bermeriam', RANJAU = 'Kendaraan antiranjau', INTAI = 'Kendaraan intai lapis baja';

/* ---------- keluarga BTR (perahu beroda delapan) ---------- P 7,65 × L 2,90 × T 2,41 m; roda Ø 1,13; gandar tak sama jarak (celah lebar di tengah untuk pintu). */
const BTR = {
  y: [-2.3, -.95, .72, 2.07],
  lubang: [],
  badan(K, { arch = true } = {}) {
    return new Badan(K, 'H', {
      sisi: [[-3.1, .5], [-3.72, 1.0], [-3.83, 1.18], [-2.72, 1.62], [-2.28, 1.93], [2.55, 1.98], [3.62, 1.78], [3.82, 1.4], [3.55, .55]],
      tampang: [[.7, .5], [.9, .72], [.92, 1.16], [1.42, 1.2], [1.45, 1.36], [1.03, 1.98]],
      denah: [[.78, -3.83], [1.2, -3.2], [1.45, -2.5], [1.45, 3.1], [1.3, 3.82]],
      iris: [[[1.25, -2.62, 1.5], [.72, -.42, .5]]],
    });
  },
  menaraKecil(K, C, C2) {   // kerucut terpancung + senapan 14,5 mm
    const z = 1.97, y = -.62;
    K.add('r_menara_kulit', `${bubut([[0, 0], [.74, 0], [.76, .05], [.48, .36], [.42, .4], [0, .41]], 26)} | move${P(0, y, z)}`, C);
    K.add('r_menara_cincin', `${bubut([[0, -.03], [.8, -.03], [.8, .03], [0, .03]], 28)} | move${P(0, y, z)}`, C2);
    K.poros('menara', 0, y, z, ['y', -3.14, 3.14]);
    meriam(K, { y: y - .5, z: z + .22, maju: .06, ruas: [[.07, 0], [.07, .3], [.045, .34], [.04, .8], [.026, .82], [.022, 1.5], [.036, 1.52], [.036, 1.66]], kal: .016, cat: C2, mantel: { w: .42, h: .26, d: .22, b: .04 }, koaks: [-.13, .0], bahan: SENJATA, naik: 1.0 });
    bidik(K, 'bidik', .3, y - .22, z + .28, .16, .22, .18, C2, { mata: 1 });
  },
  menara30(K, C, C2) {   // menara datar BPPU: meriam 30 mm menggantung di luar kiri atas
    const z = 1.97, y = -.62;
    menara(K, { y0: y, tingkat: [[z + .02, [[.5, y - .82], [.78, y - .5], [.8, y + .45], [.55, y + .8]]], [z + .22, [[.42, y - .78], [.72, y - .46], [.74, y + .45], [.5, y + .74]]], [z + .34, [[.3, y - .5], [.52, y - .32], [.55, y + .4], [.36, y + .6]]]], cat: C, cincin: .8 });
    K.add('r_menara_alas', `${kotak(.62, .7, .22, 0, y + .02, z + .4, .04)}`, C2);
    meriam(K, { y: y - .1, z: z + .62, maju: .3, ruas: LARAS.otomatis(.024, 1.95), kal: .03, cat: C, mantel: { w: .3, h: .3, d: .8, b: .05 }, koaks: [.22, .02], bahan: SENJATA, naik: 1.1 });
    bidik(K, 'bidik', .42, y - .1, z + .34, .26, .34, .34, C2);
    asap(K, 'asap_l', -.62, y + .35, z + .36, -1, { jumlah: 3, awalan: 'r_menara_', arah: 25 });
    asap(K, 'asap_r', .62, y + .35, z + .36, 1, { jumlah: 3, awalan: 'r_menara_', arah: 25 });
  },
  rakit(K, C, C2, { menara: m = 'kecil', loreng = [], jadi = {} } = {}) {
    const H = this.badan(K), Y = this.y;
    H.jadi('lambung', C, { loreng, ...jadi });
    semuaRoda(K, { x: 1.2, ys: Y, R: .565, Wd: .33, cat: C, ...(jadi.rongga ? { suspensi: null } : {}) });
    if (jadi.rongga) K.ulang('as_roda', silinder(.1, .24, 0, 0, 0, 'x', 14), Y.flatMap(y => DUA.map(([s]) => [s * 1.0, y, .565])), HITAM);   // lengan ayun akan menembus ruang dalam
    // jendela depan berpenutup baja terbuka (tutupnya terangkat)
    DUA.forEach(([s, sd]) => {
      const x = s * .42, yk = -2.52;
      H.tempel(`kaca_bingkai_${sd}`, kotak(.52, 1, .27, x, yk, 1.77), .03, C2);
      H.tempel(`kaca_${sd}`, kotak(.42, 1, .19, x, yk, 1.77), .036, jadi.rongga ? BENING : KACA);
      K.add(`atap_tudung_${sd}`, `${kotak(.5, .34, .025, x, -2.44, 2.01, .008, [-14, 0, 0])} | add(${pipa([[x, -2.4, 1.96], [x, -2.52, 2.02]], .012)})`, C2);
      H.pelat(`lengkung_roda_${sd}`, s, [-3.05, 2.85], [1.2, 1.29], .05, C2, 0);
      // pintu samping belah dua (atas ke depan, bawah jadi tangga) di celah antara gandar 2 dan 3
      H.pintu(`pintu${sd}`, s, [-.42, .3], [1.36, 1.9], C2, { engsel: 'depan' });
      K.add(`pintu_bawah_${sd}`, `${kotak(.05, .7, .42, s * .95, -.06, .95, .015)} | add(${kotak(.12, .5, .03, s * 1.0, -.06, .8, .008)})`, C2);
      // lubang tembak bundar bertutup
      [[-1.75, 1.62], [-1.2, 1.62], [.85, 1.62]].forEach(([y, z], i) => {
        const xx = s * (H.x(y, z) - .01);
        K.add(`tembak_${sd}${i}`, `${bubut([[0, 0], [.1, 0], [.1, .025], [.06, .06], [0, .065]], 16)} | rot(0,${s * 56},0) | move${P(xx, y, z)}`, C2);
      });
      K.ulang(`periskop_${sd}`, kotak(.05, .16, .07, 0, 0, 0, .01), [-1.5, -.9, .6, 1.2].map(y => [s * (H.x(y, 1.88) - .03), y, 1.9]), KACA);
      // knalpot di pundak belakang, bekal, tali
      knalpot(K, `knalpot_${sd}`, [[s * .85, 2.3, 1.85], [s * 1.12, 2.45, 1.84], [s * 1.18, 2.7, 1.82]], .05, { peredam: [s * 1.16, 3.05, 1.78, .8, .13, 'y'] });
      K.ulang(`knalpot_pita_${sd}`, kotak(.03, .05, .3), [[s * 1.16, 2.85, 1.72], [s * 1.16, 3.25, 1.72]], BESI);
      lampuBulat(K, `lampu_${sd}`, s * .82, -3.42, 1.46, .1, C2, { jaga: true });
      lampuBelakang(K, `lampu_belakang_${sd}`, s * 1.12, 3.68, 1.42);
      sekel(K, `sekel_depan_${sd}`, s * .55, -3.6, .92, -1);
      sekel(K, `sekel_belakang_${sd}`, s * .55, 3.66, .9, 1);
      injakan(K, `injak_${sd}`, s, s * 1.3, 1.45, [1.5], { w: .3 });
      tutup(K, `palka${sd}`, [s * .42, -1.52, H.z(.42, -1.7) - .005], { p: .52, a: .5, cat: C2, per: true });
      tutup(K, `palkab${sd}`, [s * .42, .9, H.z(.42, .7) - .005], { p: .62, a: .62, arah: s > 0 ? 'kiri' : 'kanan', cat: C2 });
    });
    // pemecah ombak terlipat di hidung, winch, geladak mesin, corong air
    H.tempel('papan_ombak', kotak(1.9, .75, 2, 0, -3.32, 1.3), .035, C2);
    H.tempel('papan_ombak_rusuk', gabung([-.6, 0, .6].map(x => kotak(.05, .7, 2, x, -3.32, 1.3))), .055, C2);
    H.garis('las', [-2.05, .42, 1.62], C2);
    kisi(K, 'kisi_a', -.42, 2.3, H.z(0, 2.3) + .012, .7, .8, C2, { bilah: 7 });
    kisi(K, 'kisi_b', .42, 2.3, H.z(0, 2.3) + .012, .7, .8, C2, { bilah: 7 });
    K.add('atap_mesin', `${kotak(1.5, .55, .035, 0, 3.05, H.z(0, 3.05) + .01, .01, [H.miringAtas(3.05), 0, 0])}`, C2);
    baling(K, 'corong', 0, 3.86, .98, .27);
    K.add('corong_tutup', `${bubut([[0, 0], [.33, 0], [.33, .03], [0, .06]], 24)} | rot(-72,0,0) | move(0,3.9,1.4)`, C2);
    kabelDerek(K, 'kabel', [[-1.12, -1.9, 1.86], [-1.09, -.9, 1.93], [-1.1, .2, 1.92], [-1.1, 1.3, 1.92]], .018);
    alatSamping(K, 'alat', 1, jadi.rongga ? 1.385 : 1.3, 1.55, 1.62);
    antena(K, 'antena_a', -.86, 1.62, 1.96, 1.9);
    antena(K, 'antena_b', .86, -2.1, 1.93, 1.4);
    m === 'kecil' ? this.menaraKecil(K, C, C2) : m === 'mg30' ? this.menara30(K, C, C2) : 0;
    return H;
  },
};
aset('panser-angkut-80', { nama: 'Panser angkut roda delapan 1980', kelompok: APC, acuan: 'BTR-80', tahun: 1984, ukuran: [2.9, 7.65, 2.41], buka: ['bukaa', 'pintul', 'palkal', 'palkabl'] }, K => {
  // berongga dari kaca depan sampai sekat mesin; separuh kiri atas lambung = r_bukaa
  BTR.rakit(K, W.soviet, W.soviet2, { jadi: { tebal: .045, rongga: kotak(9, 4.55, 1.6, 0, -.42, 1.38), lubang: [...DUA.map(([s]) => kotak(.42, .9, .19, s * .42, -2.6, 1.77)), silinder(.6, .5, 0, -.62, 1.95, 'z', 28), ...DUA.map(([s]) => kotak(.4, .4, .4, s * .42, -1.79, 1.95))], buka: { bukaa: kotak(4, 4.35, 3, -2.01, -.4, 2.68) } } });
  K.pindah('bukaa', /^(lengkung_roda_l|tembak_l|periskop_l|kabel|antena_a|injak_l)/); K.pindah('bukaa', /^las(_\d+)?$/, 'belah');
});
aset('panser-angkut-meriam-13', { nama: 'Panser angkut bermeriam otomatis 2013', kelompok: APC, acuan: 'BTR-82A', tahun: 2013, ukuran: [2.9, 7.65, 2.8] }, K => {
  BTR.rakit(K, W.soviet, W.soviet2, { menara: 'mg30', jadi: { tebal: .045, rongga: kotak(9, 2.2, 1.6, 0, -1.6, 1.38), lubang: DUA.map(([s]) => kotak(.42, .9, .19, s * .42, -2.6, 1.77)) }, loreng: [[belang(5, -3.8, 3.8, .4, 2.1, 4, .7), CAT('#7a6c4c')], [belang(9, -3.4, 3.4, .4, 2.1, 3, .45), W.loreng]] });
  isiKabin(K, { jok: [[.42, -1.72, .82, 'sopir'], [-.42, -1.72, .82, 'komandan']], lantai: .6, setir: [.42, -2.12, 1.32, .19], dasbor: { y: -2.26, z: 1.52, w: 1.5, h: .2 }, w: .44, sandar: .8 });
});


/* ---------- keluarga menara bersegi & rakitan umum panser ---------- */
// separuh denah menara: w = setengah lebar, Lf/Lb = panjang ke depan/belakang dari pusat, hd/hb = lebar hidung/ekor (bagian dari w), cf/cb = panjang serongan
export const denahMenara = (w, Lf, Lb, { hd = .55, cf = .4, hb = .8, cb = .2 } = {}, y = 0) => [[w * hd, y - Lf], [w, y - Lf + cf], [w, y + Lb - cb], [w * hb, y + Lb]];
/** Menara lapis baja bersegi lengkap. dasar/atas = argumen denahMenara; senjata = argumen meriam (y, z relatif ke pusat menara) */
export function menaraSegi(K, { x = 0, y, z, h, dasar, atas, tengah = null, C, C2, cincin = .7, senjata = {}, palka = [], bidikan = [], asapan = null, rakBelakang = null, loreng = [], pisah = false, kotakSisi = null, antenaDi = [], bev = .015, panel = dasar[2] > 1.3 ? [[-.45, .2], [.27, .85], [.92, 1.5]] : null }) {
  const T = [[z + .02, denahMenara(...dasar, y)]];
  if (tengah) T.push([z + h * tengah[0], denahMenara(...tengah[1], y)]);
  T.push([z + h, denahMenara(...atas, y)]);
  menara(K, { x0: x, y0: y, tingkat: T, cat: C, cincin, loreng, pisah, z, bev });
  if (panel) {   // pelat tambahan berbaut di sisi menara, mengikuti kemiringannya
    const tebal = T.map(([zz, p]) => [zz, p.map(([a, b], i) => [a + .035, b + (i < 2 ? -.02 : .02)])]);
    K.add('r_menara_panel', `${loftZ(tebal.map(([zz, p]) => [zz, cermin(p).map(([a, b]) => [a + x, b])]))} | intersect(${gabung(panel.map(([a, b]) => kotak(9, b - a, h * .78, 0, y + (a + b) / 2, z + h * .47)))}) | cut(_mnr_menara)`, C2);
  }
  if (senjata) meriam(K, { cat: C, cat2: C2, x, ...senjata, y: y + senjata.y, z: z + senjata.z });
  palka.forEach(([px, py, o = {}], i) => tutup(K, `palkam${'abc'[i]}`, [x + px, y + py, z + h - .004 + (o.dz || 0)], { bundar: true, p: .52, a: .4, cat: C2, anak: 'menara', per: false, ...o }));
  bidikan.forEach(([bx, by, w, d, t, o = {}], i) => bidik(K, `bidik${i}`, x + bx, y + by, z + h - .01 + (o.dz || 0), w, d, t, C2, o));
  if (asapan) DUA.forEach(([s, sd]) => asap(K, `asap_${sd}`, x + s * asapan[0], y + asapan[1], z + asapan[2], s, { awalan: 'r_menara_', cat: C2, ...(asapan[3] || {}) }));
  if (rakBelakang) { const [w, d, t, dz = .06, isi = 'barang'] = rakBelakang; rak(K, 'r_menara_rak', x, y + (dasar[2] + atas[2]) / 2 + d / 2 - .02, z + dz, w, d, t, { isi }); }
  if (kotakSisi) DUA.forEach(([s, sd]) => peti(K, `r_menara_peti_${sd}`, x + s * kotakSisi[0], y + kotakSisi[1], z + kotakSisi[2], kotakSisi[3], kotakSisi[4], kotakSisi[5], C2));
  antenaDi.forEach(([ax, ay, L, dz = 0], i) => antena(K, `r_menara_antena${i}`, x + ax, y + ay, z + h + dz, L));
}
/** Rakitan umum: lampu, lampu belakang, sekel, garis las, periskop sopir, alat, antena, kisi, knalpot, spion, tangga. Semuanya opsional. */
export function umum(K, H, C, C2, o) {
  const lb = o.lampuBelakang, ld = o.lampu;
  DUA.forEach(([s, sd]) => {
    if (ld) { const [x, z, g = 'kotak', k = 1, y = H.y(z, -1)] = ld; g === 'kotak' ? lampuKotak(K, `lampu_${sd}`, s * x, y - .02, z, C2, { w: .3 * k, h: .16 * k }) : lampuBulat(K, `lampu_${sd}`, s * x, y - .1, z, .1 * k, C2, { jaga: g === 'jaga' }); }
    if (lb) lampuBelakang(K, `lampu_belakang_${sd}`, s * lb[0], (lb[2] ?? H.y(lb[1])) + .02, lb[1]);
    if (o.sekel) { const [x, za, zb] = o.sekel; sekel(K, `sekel_depan_${sd}`, s * x, H.y(za, -1), za, -1); sekel(K, `sekel_belakang_${sd}`, s * x, H.y(zb), zb, 1); }
    if (o.spion) { const [y, z, x = H.x(y, z)] = o.spion; spion(K, `spion_${sd}`, s, s * (x - .02), y, z, o.spionO); }
    if (o.lumpur) o.lumpur.forEach(([x, y, z, w, h]) => K.add(`lidah_lumpur_${sd}`, kotak(w, .02, h, s * x, y, z), KARET));
    if (o.injak) { const [y, zs, x] = o.injak; zs.forEach((z, i) => K.add(`injak_${sd}${i}`, pipa([[s * ((x ?? H.x(y, z)) - .02), y - .17, z + .03], [s * ((x ?? H.x(y, z)) + .09), y - .17, z], [s * ((x ?? H.x(y, z)) + .09), y + .17, z], [s * ((x ?? H.x(y, z)) - .02), y + .17, z + .03]], .014), BESI)); }
  });
  if (o.las) H.garis('las', o.las, C2);
  if (o.periskop) { const [x, y, j = .24, putar = 28] = o.periskop, zz = xx => H.z(xx, y) - .01; blokKaca(K, 'periskop', [[x - j, y + .06, zz(x - j), putar], [x, y, zz(x), 0], [x + j, y + .06, zz(x + j), -putar]], C2); }
  if (o.alat) alatSamping(K, 'alat', o.alat[0], o.alat[0] * (H.x(o.alat[1], o.alat[2]) + .03), o.alat[1], o.alat[2]);
  (o.antena || []).forEach(([x, y, L = 1.8], i) => antena(K, `antena_${'abc'[i]}`, x, y, H.z(x, y) - .01, L));
  (o.kisi || []).forEach(([x, y, a, b, bilah = 7], i) => kisi(K, `kisi_${'abcd'[i]}`, x, y, H.z(x, y) + .012, a, b, C2, { bilah }));
}
// tabung rudal di sisi menara: jumlah × baris
export function tabungRudal(K, n, x, y, z, { jumlah = 2, baris = 1, r = .085, L = 1.3, awalan = 'r_menara_', cat = W.zaitun2, dongak = 0 } = {}) {
  const t = []; for (let b = 0; b < baris; b++) for (let i = 0; i < jumlah; i++) t.push([x + (i - (jumlah - 1) / 2) * r * 2.25, y, z + (b - (baris - 1) / 2) * r * 2.25]);
  K.ulang(`${awalan}${n}`, `${bubut([[0, -L / 2], [r * .96, -L / 2], [r * 1.05, -L * .48], [r * 1.05, -L * .43], [r, -L * .42], [r, L * .42], [r * 1.05, L * .43], [r * 1.05, L * .48], [r * .9, L / 2], [0, L / 2]], 16)} | rot(${90 - dongak},0,0)`, t, cat);
  K.add(`${awalan}${n}_klem`, `${kotak(jumlah * r * 2.3, .05, baris * r * 2.3 + .05, x, y - L * .22, z)} | add(${kotak(jumlah * r * 2.3, .05, baris * r * 2.3 + .05, x, y + L * .22, z)})`, BESI);
}

/* ---------- PANSER RODA DELAPAN MODERN ---------- */
const LORENG = { // pita warna: [benih, jumlah, lebar, warna]
  nato: [[3, 4, .7, CAT('#5f5846')], [8, 3, .42, CAT('#33362f')]],
  gurun: [[4, 3, .7, CAT('#85775c')]],
  indo: [[6, 4, .62, CAT('#736a4d')], [11, 3, .5, CAT('#39402e')]],
  tiongkok: [[7, 4, .6, CAT('#9a8c5e')], [12, 3, .4, CAT('#3c4a3e')]],
};
export const pitaLoreng = (nama, Y, Z = [.3, 3.6]) => LORENG[nama].map(([b, n, l, w]) => [belang(b, Y[0], Y[1], Z[0], Z[1], n, l), w]);

// Ciri: lereng depan panjang dan rata, sisi miring masuk, dua pintu belakang; menara dua orang bermeriam 25 mm di tengah, baling-baling air.
function lavStryker(K, C, C2, { stryker = false, loreng = [], jadi = {} } = {}) {
  const S = stryker, yb = S ? 3.47 : 3.19, yd = -yb, zR = S ? 2.02 : 1.86, R = .55, ys = S ? [-2.2, -1.0, .42, 1.62] : [-2.0, -.92, .42, 1.5];
  const H = new Badan(K, 'H', {
    sisi: [[yd + .62, .5], [yd, .98], [yd + .05, 1.16], [yd + 1.75, zR - .03], [yd + 2.0, zR], [yb - .12, zR], [yb, zR - .35], [yb - .1, .56]],
    tampang: S ? [[.62, .5], [.95, .86], [1.3, 1.02], [1.36, 1.18], [1.3, 1.92], [1.12, zR]] : [[.6, .5], [.9, .84], [1.2, 1.0], [1.25, 1.12], [.98, zR]],
    denah: [[.92, yd], [S ? 1.36 : 1.25, yd + 1.3], [S ? 1.36 : 1.25, yb - .1], [S ? 1.3 : 1.18, yb]],
    arch: ys.map(y => ({ y, r: .62, z: .58, xin: .78, tinggi: .6 })),
  });
  H.jadi('lambung', C, { loreng, bibir: .022, ...jadi });
  semuaRoda(K, { x: S ? 1.13 : 1.06, ys, R, Wd: .32, cat: C });
  return { H, ys, yb, yd, zR };
}
aset('panser-angkut-meriam-83', { nama: 'Panser amfibi bermeriam ringan 1983', kelompok: APC, acuan: 'LAV-25', tahun: 1983, ukuran: [2.5, 6.39, 2.69] }, K => {
  const C = W.nato, C2 = W.nato2, lr = pitaLoreng('nato', [-3.3, 3.3]), { H, yb, yd, zR } = lavStryker(K, C, C2, { loreng: lr });
  umum(K, H, C, C2, { lampu: [.82, 1.2, 'jaga', 1, yd + .12], lampuBelakang: [1.02, 1.5], sekel: [.5, .85, .8], las: [-1.1, .5], periskop: [-.45, -1.42], alat: [1, 1.0, 1.5], antena: [[-.8, 2.6, 1.9], [.8, 2.6, 1.9]], injak: [-1.0, [1.3], 1.22], spion: [-2.0, 1.62], kisi: [[.5, -1.35, .7, .7]] });
  H.tempel('papan_ombak', kotak(1.7, .75, 3, 0, yd + .72, 1.4), .035, C2);
  tutup(K, 'palkas', [-.45, -.75, zR], { p: .56, a: .56, cat: C2 });
  tutup(K, 'palkap', [-.42, 2.2, zR], { p: .9, a: .6, arah: 'kiri', cat: C2 }); tutup(K, 'palkaq', [.42, 2.2, zR], { p: .9, a: .6, arah: 'kanan', cat: C2 });
  H.belakang('pintubl', [-.95, -.03], [.75, 1.7], C2, { engsel: 'kiri' }); H.belakang('pintubr', [.03, .95], [.75, 1.7], C2, { engsel: 'kanan' });
  knalpot(K, 'knalpot', [[1.0, -1.5, 1.6], [1.3, -1.35, 1.62], [1.3, -.9, 1.66]], .06, { peredam: [1.27, -.55, 1.62, .8, .12, 'y'] });
  baling(K, 'airl', -.85, yb - .02, .62, .2); baling(K, 'airr', .85, yb - .02, .62, .2);
  menaraSegi(K, { y: .15, z: zR, h: .5, C, C2, dasar: [.86, 1.0, .85, { hd: .5, cf: .7, hb: .75, cb: .3 }], atas: [.62, .55, .7, { hd: .6, cf: .4, hb: .8, cb: .25 }], loreng: lr,
    senjata: { y: -.62, z: .24, maju: .2, ruas: LARAS.otomatis(.02, 2.0), kal: .025, mantel: { w: .42, h: .34, d: .3, gaya: 'baji' }, koaks: [.16, 0], bahan: SENJATA, naik: 1.0 },
    palka: [[-.3, .42], [.32, .42]], bidikan: [[.36, -.32, .24, .26, .2], [-.36, -.3, .22, .24, .16]], asapan: [.86, -.42, .2, { jumlah: 4, arah: 30 }], rakBelakang: [1.3, .36, .34, .08], antenaDi: [[-.5, .6, 1.5]] });
  senapanMesin(K, 'r_menara_mg', .1, .4, zR + .82, { k: .8, tiang: .3 });
});
function strykerUmum(K, C, C2, lr, jadi = {}) {
  const r = lavStryker(K, C, C2, { stryker: true, loreng: lr, jadi }), { H, yb, yd, zR } = r;
  umum(K, H, C, C2, { lampu: [.92, 1.22, 'kotak', 1, yd + .12], lampuBelakang: [1.14, 1.6], sekel: [.55, .86, .8], periskop: [-.5, -1.52], antena: [[-1.0, 3.1, 2.0], [1.0, 3.1, 2.0]], injak: [-1.62, [1.25], 1.3], spion: [-2.15, 1.62], kisi: [[.55, -1.3, .8, .8]] });
  // pelat keramik berbaut di kedua sisi: kotak-kotak yang bikin sisinya tidak polos
  DUA.forEach(([s, sd]) => {
    [[-1.72, -.86], [-.82, .04], [.08, .94], [.98, 1.84], [1.88, 2.74]].forEach(([a, b], i) => {
      H.pelat(`pelat_${sd}`, s, [a, b], [1.24, 1.9], .03, i % 2 ? C : C2, .03);
      H.baut(`pelat_baut_${sd}`, s, [[a + .1, 1.32], [b - .1, 1.32], [a + .1, 1.8], [b - .1, 1.8]].map(([y, z]) => [y, z]), .026);
    });
    rak(K, `rak_${sd}`, s * 1.0, 1.6, zR + .03, .3, 1.7, .22, { isi: null });
    K.add(`rak_ransel_${sd}`, gabung([1.1, 1.55, 2.05].map((y, i) => kotak(.27, .38, .24, s * 1.0, y, zR + .17, .06))), i_kanvas(s));
    jeriken(K, `jeriken_${sd}`, s * 1.27, 3.02, 1.52, C2);
  });
  H.tempel('panel_hidung', kotak(1.5, .8, 3, 0, yd + 1.0, 1.4), .028, C2);
  H.tempel('panel_hidung_b', gabung([-.4, .4].map(x => kotak(.05, .76, 3, x, yd + 1.0, 1.4))), .045, C2);
  H.belakang('ram', [-.98, .98], [.72, 1.9], C2, { engsel: 'bawah' });
  tutup(K, 'palkas', [-.5, -.85, zR], { p: .56, a: .56, cat: C2 });
  tutup(K, 'palkap', [-.42, 2.4, zR], { p: .9, a: .6, arah: 'kiri', cat: C2 }); tutup(K, 'palkaq', [.42, 2.4, zR], { p: .9, a: .6, arah: 'kanan', cat: C2 });
  knalpot(K, 'knalpot', [[1.05, -1.9, 1.55], [1.42, -1.8, 1.6], [1.44, -1.3, 1.95]], .06);
  kabelDerek(K, 'kabel', [[-1.02, -1.6, 2.0], [-.98, -1.0, 2.05], [-.98, .5, 2.05]], .018);
  return r;
}
const i_kanvas = s => (s > 0 ? KANVAS : KANVAS_TUA);
aset('panser-angkut-stasiun-02', { nama: 'Panser angkut senapan kendali jauh 2002', kelompok: APC, acuan: 'Stryker M1126 ICV', tahun: 2002, ukuran: [2.72, 6.95, 2.64], buka: ['bukaa', 'palkas', 'palkak'] }, K => {
  // berongga: pos sopir kiri depan + ruang regu; separuh kiri atas lambung = r_bukaa
  const C = W.zaitun, C2 = W.zaitun2, { zR } = strykerUmum(K, C, C2, [], { tebal: .05, rongga: ruang(.72, 1.25, -1.9, 3.36, .6, 1.965), lubang: [kotak(1.7, 1, .98, 0, 3.4, 1.3), silinder(.24, .3, -.45, .3, 2.0), kotak(.42, .42, .3, -.5, -1.12, 2.0)], buka: { bukaa: kotak(4, 4.95, 3, -2.01, .78, 2.72) } });
  tutup(K, 'palkak', [-.45, .62, zR], { p: .62, a: .5, bundar: true, cat: C2 });
  asap(K, 'asap_l', -1.05, -.55, zR + .06, -1, { jumlah: 4 }); asap(K, 'asap_r', 1.05, -.55, zR + .06, 1, { jumlah: 4 });
  stasiun(K, .35, .1, zR, C2, { k: 1 });
  K.pindah('bukaa', /^(pelat_l|pelat_baut_l|rak_l|rak_ransel_l|asap_l|kabel)/); K.pindah('bukaa', /^periskop/, p => p[0] < 0);
});
aset('panser-angkut-meriam-18', { nama: 'Panser angkut menara meriam 30 mm 2018', kelompok: APC, acuan: 'Stryker Dragoon M1296', tahun: 2018, ukuran: [2.72, 6.95, 3.1] }, K => {
  const C = W.gurun, C2 = W.gurun2, { zR } = strykerUmum(K, C, C2, []);
  menaraSegi(K, { y: .45, z: zR, h: .66, C, C2, cincin: .8, dasar: [.8, .95, .8, { hd: .55, cf: .35, hb: .85, cb: .2 }], tengah: [.35, [.92, 1.05, .9, { hd: .5, cf: .45, hb: .85, cb: .22 }]], atas: [.62, .6, .7, { hd: .7, cf: .2, hb: .85, cb: .2 }],
    senjata: { y: -.7, z: .34, maju: .28, ruas: LARAS.otomatis(.025, 2.35), kal: .03, mantel: { w: .4, h: .36, d: .4, b: .05 }, koaks: [-.17, .06], bahan: SENJATA, naik: 1.0 },
    palka: [[-.28, .5, { bundar: false, p: .5, a: .46 }]], bidikan: [[.34, -.3, .3, .34, .34], [-.3, -.3, .22, .24, .2]], asapan: [.92, .2, .4, { jumlah: 4 }] });
});
/** Lambung panser umum dari angka: hidung (ujung bawah zh1, ujung atas zh2, atap mulai ya), penampang (perut xb, pinggang xs@zs, sisi xw@zw, atap xr), ekor.
 *  atas = titik tambahan siluet atas antara ujung hidung dan atap [[y,z]…]; belakangAtas = titik tambahan sebelum ekor */
export function lambung(K, C, { yd, yb, z0 = .5, naik = .6, zh1, zh2 = zh1 + .16, atas = [], ya, zR, belakangAtas = [], ekorZ = zR - .3, ekorD = .1, ekorB = .12, xb = .62, xs = .95, zs = .92, xw, zw = 1.15, zw2 = zw, xw2 = xw, xr, xn = xw * .72, yn = 1.2, xe = xw * .95, ye = .15, ys, R, Wd, rx, arch = {}, iris = [], loreng = [], bibir = .02, gaya = 'modern', suspensi = 'lengan', jadi = {}, roda: oRoda = {}, kaca = null, jendela = null, C2 = C }) {
  const H = new Badan(K, 'H', {
    sisi: [[yd + naik, z0], [yd, zh1], [yd + .04, zh2], ...atas, [ya, zR], ...belakangAtas, [yb - ekorD, zR - (belakangAtas.length ? zR - belakangAtas.at(-1)[1] : 0)], [yb, ekorZ], [yb - ekorB, z0 + .04]],
    tampang: [[xb, z0], [xs, zs], [xw, zw], ...(zw2 > zw ? [[xw2, zw2]] : []), [xr, zR + .002]],
    denah: [[xn, yd], [xw, yd + yn], [xw, yb - ye], [xe, yb]],
    arch: arch === null ? [] : ys.map(y => ({ y, r: R + .08, z: R + .02, xin: rx - Wd / 2 - .1, tinggi: R + .06, ...arch })), iris,
  });
  const J = kaca && new Kaca(H, jadi.tebal ?? .05);
  if (J) kaca(J, H);
  const RK = jendela && ruangKabin(H, jendela, KEMUDI_KANAN.test(K.D.nama));
  H.jadi('lambung', C, { loreng, bibir, ...jadi, ...(RK ? { tebal: RK.T, rongga: RK.bentuk } : {}), lubang: [...(jadi.lubang || []), ...(J ? J.lubang : []), ...(RK ? [lubangKaca(jendela)] : [])] });
  if (J) J.pasang(C2);
  if (RK) { isiRuang(K, H, RK, jendela); kacaBening(K, H, C2, jendela); }
  semuaRoda(K, { x: rx, ys, R, Wd, cat: C, gaya, suspensi, ...oRoda });
  return H;
}
// meriam tank di menara segi: bungkus laras kaliber k (m), panjang L dari mantel
const meriamTank = (k, L, o = {}) => ({ ruas: LARAS.tank(k, L, o), kal: k, naik: .32, turun: .12 });

// Ciri: badan tinggi terbagi modul depan + kotak pasukan belakang (sambungan tegas), muka curam pendek, roda besar, ram belakang.
aset('panser-modul-08', { nama: 'Panser angkut modular 2008', kelompok: APC, acuan: 'Boxer (APC)', tahun: 2008, ukuran: [2.99, 7.88, 2.9] }, K => {
  const C = W.nato, C2 = W.nato2, lr = pitaLoreng('nato', [-4, 4]), yd = -3.94, yb = 3.94, zR = 2.3;
  const H = lambung(K, C, { yd, yb, z0: .56, naik: .7, zh1: 1.05, zh2: 1.42, atas: [[-2.75, 2.05]], ya: -2.1, zR, xb: .7, xs: 1.05, zs: .95, xw: 1.45, zw: 1.3, zw2: 1.95, xr: 1.18, xn: 1.16, yn: .9, ekorZ: 1.9, ys: [-2.72, -1.32, .72, 2.12], R: .66, Wd: .4, rx: 1.24, loreng: lr });
  // modul pasukan: kotak sedikit lebih lebar & tinggi, sambungannya berbayang
  H.tempel('modul', kotak(9, 4.4, 2.2, 0, 1.66, 2.36), .05, C);
  H.tempel('modul_sambungan', kotak(9, .06, 2.4, 0, -.6, 2.3), .06, HITAM);
  H.tempel('modul_rusuk', gabung([.45, 1.45, 2.45, 3.3].map(y => kotak(9, .045, 1.9, 0, y, 2.5))), .066, C2);
  umum(K, H, C, C2, { lampu: [.98, 1.52, 'kotak', 1.1, yd + .1], lampuBelakang: [1.18, 1.72], sekel: [.55, .95, .9], periskop: [.55, -2.0], antena: [[-1.0, .1, 2], [1.0, 3.4, 2]], injak: [-1.95, [1.5, 1.8]], spion: [-2.62, 1.86], kisi: [[-.55, -1.35, .9, 1.0]] });
  H.tempel('panel_hidung', kotak(1.7, .7, 3, 0, -3.3, 1.7), .028, C2);
  H.pelat('kisi_samping_l', -1, [-2.0, -.9], [1.5, 1.95], .03, C2);
  kisi(K, 'kisi_mesin', -H.x(-1.45, 1.72) - .02, -1.45, 1.72, .9, .3, C2, { bidang: 'samping', s: -1 });
  H.belakang('ram', [-1.0, 1.0], [.74, 2.1], C2);
  DUA.forEach(([s, sd]) => { peti(K, `peti_${sd}`, s * 1.5, 1.95, 1.72, .14, 1.0, .4, C2); peti(K, `petib_${sd}`, s * 1.5, 3.05, 1.72, .14, .7, .4, C2); asap(K, `asap_${sd}`, s * 1.2, -2.2, zR - .05, s, { jumlah: 4 }); });
  tutup(K, 'palkas', [.55, -1.35, zR], { p: .56, a: .56, cat: C2 });
  tutup(K, 'palkap', [-.4, 2.5, zR + .05], { p: .95, a: .62, arah: 'kiri', cat: C2 }); tutup(K, 'palkaq', [.4, 2.5, zR + .05], { p: .95, a: .62, arah: 'kanan', cat: C2 });
  stasiun(K, 0, .3, zR + .05, C2, { k: 1.05 });
});
// Ciri: hidung landai panjang, sisi atas miring masuk dengan garis pinggang tinggi, menara dua orang 30 mm yang besar.
aset('panser-angkut-menara-04', { nama: 'Panser angkut bermenara 30 mm 2004', kelompok: APC, acuan: 'Patria AMV (Rosomak)', tahun: 2004, ukuran: [2.8, 7.7, 2.99] }, K => {
  const C = W.hutan, C2 = W.hutan2, yd = -3.85, yb = 3.85, zR = 2.16;
  const H = lambung(K, C, { yd, yb, z0: .52, naik: .8, zh1: 1.02, zh2: 1.2, ya: -1.75, atas: [[-2.6, 1.86]], zR, xb: .66, xs: 1.0, zs: .95, xw: 1.36, zw: 1.26, zw2: 1.62, xr: 1.04, xn: 1.0, yn: 1.3, ekorZ: 1.82, ys: [-2.5, -1.12, .52, 1.88], R: .6, Wd: .37, rx: 1.17 });
  umum(K, H, C, C2, { lampu: [.92, 1.34, 'kotak', 1, yd + .22], lampuBelakang: [1.12, 1.66], sekel: [.52, .92, .86], periskop: [-.5, -1.66], antena: [[-.9, 2.9, 2], [.9, 2.9, 2]], injak: [-1.8, [1.35, 1.7]], spion: [-2.5, 1.72], kisi: [[.55, -1.2, .8, .7]], las: [-1.0, 1.35], alat: [-1, .9, 1.7] });
  H.tempel('papan_ombak', kotak(1.9, .9, 3, 0, -3.15, 1.4), .035, C2);
  H.belakang('ram', [-.98, .98], [.72, 1.92], C2);
  DUA.forEach(([s, sd]) => { peti(K, `peti_${sd}`, s * 1.27, 2.7, 1.78, .2, 1.3, .32, C2); baling(K, `air${sd}`, s * .72, yb - .02, .66, .2); H.pelat(`pelat_${sd}`, s, [-2.05, -.55], [1.3, 1.6], .025, C2); });
  tutup(K, 'palkas', [-.5, -1.05, zR], { p: .56, a: .56, cat: C2 });
  tutup(K, 'palkap', [-.4, 2.9, zR], { p: .8, a: .6, arah: 'kiri', cat: C2 }); tutup(K, 'palkaq', [.4, 2.9, zR], { p: .8, a: .6, arah: 'kanan', cat: C2 });
  menaraSegi(K, { y: .55, z: zR, h: .6, C, C2, cincin: .85, dasar: [1.0, 1.15, 1.2, { hd: .6, cf: .5, hb: .7, cb: .4 }], tengah: [.45, [1.04, 1.2, 1.25, { hd: .55, cf: .55, hb: .7, cb: .4 }]], atas: [.8, .75, 1.0, { hd: .7, cf: .35, hb: .75, cb: .3 }],
    senjata: { y: -.85, z: .32, maju: .3, ruas: LARAS.otomatis(.025, 2.3), kal: .03, mantel: { w: .5, h: .4, d: .4, gaya: 'baji' }, koaks: [.2, 0], bahan: SENJATA, naik: 1.0 },
    palka: [[-.38, .55], [.38, .55]], bidikan: [[.42, -.5, .3, .32, .26], [-.42, -.4, .26, .3, .3]], asapan: [.98, -.1, .3, { jumlah: 4 }], rakBelakang: [1.4, .36, .34, .1], antenaDi: [[-.6, .9, 1.5]] });
});
// Ciri: roda terbuka di sisi dengan spatbor datar, hidung lancip, loreng cokelat-hijau, menara tanpa awak 30 mm.
aset('panser-angkut-indonesia-16', { nama: 'Panser angkut roda delapan Indonesia', kelompok: APC, acuan: 'Pandur II 8×8 (Cobra)', tahun: 2016, ukuran: [2.67, 7.02, 2.9] }, K => {
  const C = W.hutan, C2 = W.hutan2, lr = pitaLoreng('indo', [-3.6, 3.6]), yd = -3.5, yb = 3.5, zR = 2.05;
  const H = lambung(K, C, { yd, yb, z0: .5, naik: .75, zh1: 1.0, zh2: 1.14, ya: -1.55, zR, xb: .62, xs: .9, zs: .95, xw: 1.28, zw: 1.18, xr: .98, xn: .9, yn: 1.5, ekorZ: 1.75, ys: [-2.18, -.92, .55, 1.8], R: .56, Wd: .35, rx: 1.14, loreng: lr });
  umum(K, H, C, C2, { lampu: [.8, 1.22, 'jaga', 1, yd + .2], lampuBelakang: [1.05, 1.58], sekel: [.5, .88, .82], periskop: [-.48, -1.44], antena: [[-.85, 2.8, 2], [.85, 2.8, 2]], injak: [-1.5, [1.3, 1.6]], spion: [-2.2, 1.56], kisi: [[.5, -1.0, .8, .75]], las: [-.55, 1.2], alat: [1, 1.0, 1.58] });
  H.tempel('papan_ombak', kotak(1.7, .8, 3, 0, -2.85, 1.4), .035, C2);
  DUA.forEach(([s, sd]) => {
    H.pelat(`spatbor_${sd}`, s, [-2.95, 2.6], [1.17, 1.24], .06, C2, 0);
    H.pintu(`pintu${sd}`, s, [-.62, .18], [1.27, 1.9], C2, { engsel: 'depan' });
    peti(K, `peti_${sd}`, s * 1.2, 2.6, 1.55, .16, .95, .34, C2);
  });
  H.belakang('pintubl', [-.9, -.03], [.74, 1.86], C2, { engsel: 'kiri' }); H.belakang('pintubr', [.03, .9], [.74, 1.86], C2, { engsel: 'kanan' });
  jeriken(K, 'jeriken', -1.12, yb + .02, 1.1, C2, 90); jeriken(K, 'jeriken_b', 1.12, yb + .02, 1.1, C2, 90);
  tutup(K, 'palkas', [-.48, -.86, zR], { p: .54, a: .54, cat: C2 });
  tutup(K, 'palkap', [-.4, 2.45, zR], { p: .85, a: .6, arah: 'kiri', cat: C2 }); tutup(K, 'palkaq', [.4, 2.45, zR], { p: .85, a: .6, arah: 'kanan', cat: C2 });
  menaraSegi(K, { y: .45, z: zR, h: .52, C, C2, cincin: .74, loreng: lr, dasar: [.72, .85, .8, { hd: .8, cf: .2, hb: .8, cb: .2 }], tengah: [.5, [.8, .95, .9, { hd: .7, cf: .3, hb: .8, cb: .25 }]], atas: [.62, .55, .7, { hd: .8, cf: .2, hb: .8, cb: .2 }],
    senjata: { y: -.62, z: .3, maju: .3, ruas: LARAS.otomatis(.025, 2.2), kal: .03, mantel: { w: .36, h: .34, d: .5 }, koaks: [-.16, .08], bahan: SENJATA, naik: 1.0 },
    bidikan: [[.36, -.28, .32, .36, .36], [-.32, .15, .28, .3, .42]], asapan: [.8, .35, .3, { jumlah: 3 }] });
});
// Ciri: badan tinggi bersisi rata berpanel besar, roda besar rapat, menara satu orang di tengah-kanan, muka tegak bertingkat.
aset('panser-tempur-08', { nama: 'Panser tempur infanteri 2008', kelompok: APC, acuan: 'VBCI', tahun: 2008, ukuran: [2.98, 7.6, 3.0] }, K => {
  const C = W.nato, C2 = W.nato2, lr = pitaLoreng('nato', [-3.8, 3.8]), yd = -3.8, yb = 3.8, zR = 2.24;
  const H = lambung(K, C, { yd, yb, z0: .56, naik: .7, zh1: 1.06, zh2: 1.3, ya: -1.95, atas: [[-2.95, 1.72]], zR, xb: .7, xs: 1.0, zs: .98, xw: 1.45, zw: 1.36, zw2: 2.0, xw2: 1.4, xr: 1.2, xn: 1.1, yn: .95, ekorZ: 2.0, ys: [-2.62, -1.22, .28, 1.68], R: .63, Wd: .4, rx: 1.24, loreng: lr });
  umum(K, H, C, C2, { lampu: [1.0, 1.42, 'kotak', 1, yd + .16], lampuBelakang: [1.24, 1.75], sekel: [.55, .95, .9], periskop: [-.55, -1.85], antena: [[-1.05, 3.2, 2], [1.05, 3.2, 2]], injak: [-1.95, [1.45, 1.8]], spion: [-2.65, 1.86], kisi: [[.55, -1.3, .95, .8], [.55, -2.25, .8, .3, 4]] });
  DUA.forEach(([s, sd]) => {
    [[-2.35, -1.4], [-1.34, -.4], [-.34, .6], [.66, 1.6], [1.66, 2.6]].forEach(([a, b], i) => { H.pelat(`panel_${sd}`, s, [a, b], [1.46, 1.98], .03, i % 2 ? C2 : C, .04); H.baut(`panel_baut_${sd}`, s, [[a + .1, 1.54], [b - .1, 1.54], [a + .1, 1.9], [b - .1, 1.9]], .024); });
    peti(K, `peti_${sd}`, s * 1.42, 3.12, 1.7, .16, .78, .5, C2);
  });
  H.tempel('panel_hidung', kotak(1.8, .7, 3, 0, -3.3, 1.5), .03, C2);
  H.belakang('ram', [-1.02, 1.02], [.76, 2.06], C2);
  tutup(K, 'palkas', [-.55, -1.22, zR], { p: .56, a: .56, cat: C2 });
  tutup(K, 'palkap', [-.4, 2.75, zR], { p: .9, a: .6, arah: 'kiri', cat: C2 }); tutup(K, 'palkaq', [.4, 2.75, zR], { p: .9, a: .6, arah: 'kanan', cat: C2 });
  menaraSegi(K, { x: .12, y: .35, z: zR, h: .58, C, C2, cincin: .78, loreng: lr, dasar: [.8, .95, .85, { hd: .5, cf: .55, hb: .6, cb: .4 }], atas: [.58, .5, .66, { hd: .65, cf: .3, hb: .7, cb: .25 }],
    senjata: { y: -.62, z: .3, maju: .25, ruas: LARAS.otomatis(.021, 2.1), kal: .025, mantel: { w: .46, h: .38, d: .36, gaya: 'baji' }, koaks: [.18, .02], bahan: SENJATA, naik: .9 },
    palka: [[-.12, .5]], bidikan: [[.32, -.26, .28, .32, .3]], asapan: [.8, .25, .26, { jumlah: 4 }] });
});
// Ciri: badan sangat tinggi, lereng depan besar & rata, menara jauh tanpa awak dengan meriam 30 mm + dua pasang tabung rudal.
aset('panser-tempur-15', { nama: 'Panser tempur infanteri 2015', kelompok: APC, acuan: 'K-17 Bumerang', tahun: 2015, ukuran: [3.2, 8.0, 3.25] }, K => {
  const C = W.soviet, C2 = W.soviet2, yd = -4.0, yb = 4.0, zR = 2.36;
  const H = lambung(K, C, { yd, yb, z0: .56, naik: .9, zh1: 1.12, zh2: 1.26, ya: -1.7, zR, xb: .72, xs: 1.05, zs: 1.0, xw: 1.56, zw: 1.38, zw2: 1.62, xr: 1.18, xn: 1.05, yn: 1.4, ekorZ: 2.0, ys: [-2.6, -1.18, .5, 1.95], R: .64, Wd: .42, rx: 1.3, arch: { gaya: 'trapesium', rd: .7, rb: .7 } });
  umum(K, H, C, C2, { lampu: [1.02, 1.42, 'kotak', 1, yd + .25], lampuBelakang: [1.3, 1.85], sekel: [.6, 1.0, .95], periskop: [-.55, -1.58], antena: [[-1.0, 3.3, 2.1], [1.0, 3.3, 2.1]], injak: [-1.88, [1.5, 1.8]], spion: [-2.6, 1.85], kisi: [[.6, -1.0, .9, .8]], las: [-.6, 1.4] });
  H.tempel('papan_ombak', kotak(2.1, 1.0, 3, 0, -3.1, 1.6), .035, C2);
  H.tempel('papan_ombak_rusuk', gabung([-.7, 0, .7].map(x => kotak(.06, .94, 3, x, -3.1, 1.6))), .058, C2);
  DUA.forEach(([s, sd]) => {
    [[-1.9, -.75], [-.68, .47], [.54, 1.69], [1.76, 2.9]].forEach(([a, b], i) => H.pelat(`panel_${sd}`, s, [a, b], [1.68, 2.2], .035, i % 2 ? C2 : C, .06));
    baling(K, `air${sd}`, s * .9, yb, .72, .22);
  });
  H.belakang('ram', [-1.02, 1.02], [.78, 2.1], C2);
  tutup(K, 'palkas', [-.55, -.92, zR], { p: .58, a: .58, cat: C2 }); tutup(K, 'palkak', [.55, .0, zR], { p: .58, a: .58, cat: C2 });
  tutup(K, 'palkap', [-.42, 3.0, zR], { p: .8, a: .62, arah: 'kiri', cat: C2 }); tutup(K, 'palkaq', [.42, 3.0, zR], { p: .8, a: .62, arah: 'kanan', cat: C2 });
  menaraSegi(K, { y: 1.05, z: zR, h: .58, C, C2, cincin: .8, dasar: [.74, .95, .85, { hd: .5, cf: .5, hb: .8, cb: .2 }], tengah: [.55, [.84, 1.05, .95, { hd: .45, cf: .6, hb: .8, cb: .25 }]], atas: [.6, .6, .75, { hd: .6, cf: .35, hb: .8, cb: .2 }],
    senjata: { y: -.7, z: .34, maju: .3, ruas: LARAS.otomatis(.025, 2.2), kal: .03, mantel: { w: .34, h: .34, d: .5 }, koaks: [.17, .04], bahan: SENJATA, naik: 1.1 },
    bidikan: [[.38, -.42, .3, .36, .3], [-.3, .2, .3, .32, .36]], asapan: [.78, .55, .2, { jumlah: 3 }] });
  DUA.forEach(([s, sd]) => tabungRudal(K, `rudal_${sd}`, s * 1.08, .95, zR + .46, { jumlah: 2, r: .085, L: 1.35 }));
});
// Ciri: badan kotak sangat tinggi, tiga jendela depan kecil berpenutup, sisi tegak berpanel, warna kelabu zaitun.
aset('panser-angkut-kota-20', { nama: 'Panser angkut lapis tebal 2020', kelompok: APC, acuan: 'Eitan', tahun: 2020, ukuran: [3.0, 7.9, 3.1] }, K => {
  const C = CAT('#8b8871'), C2 = CAT('#777562'), yd = -3.95, yb = 3.95, zR = 2.5;
  const H = lambung(K, C, { yd, yb, z0: .58, naik: .7, zh1: 1.1, zh2: 1.45, atas: [[-3.05, 1.82], [-2.55, 2.42]], ya: -2.2, zR, xb: .72, xs: 1.04, zs: 1.0, xw: 1.48, zw: 1.4, zw2: 2.2, xw2: 1.42, xr: 1.18, xn: 1.2, yn: .7, ekorZ: 2.3, ys: [-2.75, -1.3, .75, 2.2], R: .66, Wd: .42, rx: 1.26, C2, jendela: { kacaDepan: [0, -.78, .78].map(x => [x, .5, 2.12, .3, -2.75]) } });
  umum(K, H, C, C2, { lampu: [1.05, 1.56, 'kotak', 1, yd + .22], lampuBelakang: [1.24, 2.0], sekel: [.58, 1.0, .92], antena: [[-1.0, 3.3, 2], [1.0, 3.3, 2]], injak: [-2.0, [1.5, 1.85]], spion: [-2.7, 2.1], kisi: [[-.55, -1.2, .8, .8]] });
  K.ulang('wiper', kotak(.014, .014, .24, 0, 0, 0, 0, [-40, 20, 0]), [[-.6, -2.86, 2.12], [.18, -2.86, 2.12], [.96, -2.86, 2.12]], HITAM);
  H.tempel('panel_hidung', kotak(1.9, .55, 3, 0, -3.42, 1.6), .03, C2);
  DUA.forEach(([s, sd]) => {
    [[-1.85, -.75], [-.68, .42], [.5, 1.6], [1.68, 2.78], [2.86, 3.7]].forEach(([a, b], i) => { H.pelat(`panel_${sd}`, s, [a, b], [1.5, 2.18], .05, i % 2 ? C2 : C, .05); H.baut(`baut_${sd}`, s, [[a + .12, 1.6], [b - .12, 1.6], [a + .12, 2.08], [b - .12, 2.08]].map(q => q), .03); });
    asap(K, `asap_${sd}`, s * 1.12, -1.75, zR + .06, s, { jumlah: 4 });
  });
  H.belakang('ram', [-1.02, 1.02], [.78, 2.24], C2);
  rak(K, 'rak_atap', 0, 3.15, zR + .02, 2.0, .9, .26, { isi: 'barang' });
  tutup(K, 'palkas', [.6, -1.35, zR], { p: .56, a: .56, cat: C2 }); tutup(K, 'palkak', [-.6, .2, zR], { p: .6, a: .5, bundar: true, cat: C2 });
  stasiun(K, .35, .55, zR, C2, { k: 1.15, gaya: 'mk30' });
  K.add('atap_kamera', `${silinder(.05, .5, -.9, 1.1, zR + .25)} | add(${bola(.13, .13, .13, -.9, 1.1, zR + .55, 16)})`, HITAM);
});
// badan panser roda delapan Tiongkok: hidung lancip bertingkat, sisi atas miring; dipakai dua varian
function badanTimur(K, C, C2, lr, zR) {
  const yd = -4.0, yb = 4.0, H = lambung(K, C, { yd, yb, z0: .54, naik: .95, zh1: 1.04, zh2: 1.16, ya: -1.85, atas: [[-2.75, 1.82]], zR, xb: .68, xs: 1.0, zs: .98, xw: 1.45, zw: 1.26, zw2: 1.4, xr: 1.06, xn: .85, yn: 1.7, ekorZ: zR - .3, ys: [-2.55, -1.12, .72, 2.12], R: .62, Wd: .4, rx: 1.24, loreng: lr });
  umum(K, H, C, C2, { lampu: [.86, 1.3, 'jaga', 1.05, yd + .3], lampuBelakang: [1.18, 1.62], sekel: [.52, .95, .88], periskop: [-.52, -1.72], antena: [[-.95, 3.3, 2], [.95, 3.3, 2]], injak: [-1.85, [1.4, 1.75]], spion: [-2.6, 1.68], las: [-.9, 1.5], alat: [1, 1.6, 1.62] });
  H.tempel('papan_ombak', kotak(1.9, .95, 3, 0, -3.25, 1.4), .035, C2);
  DUA.forEach(([s, sd]) => { H.pelat(`pelat_${sd}`, s, [-2.0, 2.9], [1.24, 1.38], .045, C2, 0); baling(K, `air${sd}`, s * .82, yb - .02, .7, .21); peti(K, `peti_${sd}`, s * 1.3, 2.75, 1.62, .18, 1.1, .3, C2); });
  tutup(K, 'palkas', [-.52, -1.1, zR], { p: .56, a: .56, cat: C2 });
  return H;
}
aset('panser-tempur-timur-08', { nama: 'Panser tempur infanteri Asia Timur 2008', kelompok: APC, acuan: 'ZBL-08', tahun: 2008, ukuran: [3.0, 8.0, 2.85] }, K => {
  const C = CAT('#707a5c'), C2 = CAT('#606a4e'), lr = pitaLoreng('tiongkok', [-4, 4]), zR = 2.1, H = badanTimur(K, C, C2, lr, zR);
  H.belakang('pintu', [-.55, .55], [.76, 1.9], C2, { engsel: 'kanan' });
  kisi(K, 'kisi_a', .55, -1.2, zR + .012, .8, .8, C2);
  tutup(K, 'palkap', [-.4, 3.0, zR], { p: .36, a: .6, arah: 'kiri', cat: C2 }); tutup(K, 'palkaq', [.4, 3.0, zR], { p: .36, a: .6, arah: 'kanan', cat: C2 });
  menaraSegi(K, { y: .55, z: zR, h: .56, C, C2, cincin: .8, loreng: lr, pisah: true, dasar: [.95, 1.1, 1.0, { hd: .45, cf: .8, hb: .6, cb: .5 }], atas: [.66, .55, .75, { hd: .6, cf: .4, hb: .7, cb: .3 }],
    senjata: { y: -.72, z: .28, maju: .25, ruas: LARAS.otomatis(.025, 2.2), kal: .03, mantel: { w: .48, h: .36, d: .34, gaya: 'baji' }, koaks: [.18, .0], bahan: SENJATA, naik: .9 },
    palka: [[-.32, .5], [.32, .5]], bidikan: [[.38, -.3, .28, .3, .22]], asapan: [.92, .1, .24, { jumlah: 3 }], rakBelakang: [1.2, .32, .3, .08] });
  DUA.forEach(([s, sd]) => tabungRudal(K, `rudal_${sd}`, s * 1.02, .3, zR + .55, { jumlah: 1, r: .08, L: 1.25 }));
});
aset('panser-meriam-timur-11', { nama: 'Panser meriam 105 mm Asia Timur', kelompok: TEMPUR, acuan: 'ZTL-11', tahun: 2011, ukuran: [3.0, 8.9, 2.9] }, K => {
  const C = CAT('#707a5c'), C2 = CAT('#606a4e'), lr = pitaLoreng('tiongkok', [-4, 4]), zR = 1.98, H = badanTimur(K, C, C2, lr, zR);
  H.belakang('pintu', [-.5, .5], [.76, 1.75], C2, { engsel: 'kanan' });
  kisi(K, 'kisi_a', .0, 3.1, zR + .012, 1.5, .8, C2);
  menaraSegi(K, { y: .65, z: zR, h: .66, C, C2, cincin: .95, loreng: lr, pisah: true, dasar: [1.2, 1.35, 1.75, { hd: .3, cf: 1.0, hb: .85, cb: .3 }], tengah: [.4, [1.24, 1.45, 1.8, { hd: .28, cf: 1.05, hb: .85, cb: .3 }]], atas: [.96, .8, 1.6, { hd: .5, cf: .5, hb: .85, cb: .3 }],
    senjata: { y: -1.0, z: .34, maju: .4, ...meriamTank(.105, 3.75, { evak: .52, rem: true }), mantel: { w: .62, h: .46, d: .5 }, koaks: [.24, .02] },
    palka: [[-.45, .4], [.45, .4]], bidikan: [[.55, -.45, .34, .36, .26], [-.3, -.35, .26, .28, .3]], asapan: [1.12, .55, .26, { jumlah: 4 }], rakBelakang: [1.9, .42, .42, .1], antenaDi: [[-.7, 1.4, 1.6], [.7, 1.4, 1.6]] });
  senapanMesin(K, 'r_menara_mg', .45, -.05, zR + 1.02, { k: .9, tiang: .3 });
});
// Ciri: menara datar bermuka baji besar gaya tank, roda dua pasang berjarak, badan rendah lebar, loreng hijau-cokelat.
aset('panser-meriam-jepang-16', { nama: 'Panser meriam 105 mm Jepang', kelompok: TEMPUR, acuan: 'Type 16 MCV', tahun: 2016, ukuran: [2.98, 8.45, 2.87] }, K => {
  const C = CAT('#5f6b4c'), C2 = CAT('#515c41'), lr = [[belang(14, -4, 4, .3, 3, 4, .8), CAT('#645c49')]], yd = -3.75, yb = 3.75, zR = 1.92;
  const H = lambung(K, C, { yd, yb, z0: .52, naik: .75, zh1: 1.0, zh2: 1.22, ya: -1.85, zR, xb: .66, xs: 1.0, zs: .98, xw: 1.44, zw: 1.32, zw2: 1.62, xr: 1.16, xn: 1.05, yn: 1.1, ekorZ: 1.75, ys: [-2.55, -1.25, 1.0, 2.35], R: .57, Wd: .37, rx: 1.24, loreng: lr });
  umum(K, H, C, C2, { lampu: [1.0, 1.34, 'kotak', 1, yd + .2], lampuBelakang: [1.22, 1.5], sekel: [.55, .92, .86], periskop: [.5, -1.74], injak: [-1.9, [1.35]], spion: [-2.5, 1.66], kisi: [[-.45, -1.15, 1.0, .8]] });
  H.tempel('panel_hidung', kotak(1.7, .8, 3, 0, -2.95, 1.5), .028, C2);
  DUA.forEach(([s, sd]) => { [[-.55, .35], [.4, 1.3], [1.36, 2.26], [2.32, 3.3]].forEach(([a, b], i) => H.pelat(`panel_${sd}`, s, [a, b], [1.36, 1.6], .035, i % 2 ? C2 : C, .03)); });
  H.belakang('pintu', [-.55, .55], [.74, 1.72], C2, { engsel: 'kanan' });
  tutup(K, 'palkas', [.5, -1.15, zR], { p: .54, a: .54, cat: C2 });
  menaraSegi(K, { y: .55, z: zR, h: .66, C, C2, cincin: .95, loreng: lr, dasar: [1.18, 1.3, 1.75, { hd: .45, cf: .8, hb: .9, cb: .15 }], tengah: [.5, [1.22, 1.5, 1.8, { hd: .4, cf: .95, hb: .9, cb: .15 }]], atas: [1.05, .95, 1.72, { hd: .5, cf: .55, hb: .9, cb: .15 }],
    senjata: { y: -1.0, z: .36, maju: .42, ...meriamTank(.105, 3.55, { evak: .5, rem: true }), mantel: { w: .6, h: .5, d: .5 }, koaks: [-.26, .04] },
    palka: [[-.48, .35], [.48, .35]], bidikan: [[.62, -.5, .38, .4, .3], [-.5, -.3, .3, .32, .4]], asapan: [1.16, .5, .24, { jumlah: 4 }], rakBelakang: [2.0, .4, .44, .08], antenaDi: [[-.85, 1.5, 1.6], [.85, 1.5, 1.6]] });
  senapanMesin(K, 'r_menara_mg', .48, -.1, zR + 1.0, { k: .9, tiang: .3 });
});
// Ciri: badan depan rendah landai, menara baji di belakang tengah, laras 105 mm panjang berujung rem berlubang.
aset('panser-meriam-italia-91', { nama: 'Panser pemburu tank Italia 1991', kelompok: TEMPUR, acuan: 'B1 Centauro', tahun: 1991, ukuran: [2.94, 8.55, 2.73] }, K => {
  const C = W.nato, C2 = W.nato2, lr = pitaLoreng('nato', [-3.8, 3.8]), yd = -3.72, yb = 3.72, zR = 1.82;
  const H = lambung(K, C, { yd, yb, z0: .5, naik: .8, zh1: .98, zh2: 1.1, ya: -1.35, zR, belakangAtas: [[.6, 1.82], [1.7, 1.98]], ekorZ: 1.7, xb: .64, xs: .95, zs: .95, xw: 1.42, zw: 1.24, xr: 1.02, xn: .95, yn: 1.5, ys: [-2.45, -.85, .75, 2.2], R: .6, Wd: .36, rx: 1.22, loreng: lr });
  umum(K, H, C, C2, { lampu: [.92, 1.22, 'kotak', 1, yd + .3], lampuBelakang: [1.15, 1.5], sekel: [.52, .9, .84], periskop: [-.5, -1.24], injak: [-1.6, [1.35]], spion: [-2.2, 1.5], kisi: [[.5, -.75, .8, .7]], alat: [-1, 1.4, 1.55] });
  H.tempel('panel_hidung', kotak(1.5, 1.1, 3, 0, -2.6, 1.5), .028, C2);
  DUA.forEach(([s, sd]) => { peti(K, `peti_${sd}`, s * 1.3, 1.5, 1.56, .2, 1.4, .3, C2); });
  H.belakang('pintu', [-.5, .5], [.72, 1.7], C2, { engsel: 'kanan' });
  tutup(K, 'palkas', [-.5, -.66, zR], { p: .52, a: .52, cat: C2 });
  menaraSegi(K, { y: .95, z: 1.9, h: .62, C, C2, cincin: .92, loreng: lr, dasar: [1.15, 1.3, 1.55, { hd: .38, cf: .85, hb: .8, cb: .35 }], atas: [.86, .7, 1.4, { hd: .5, cf: .45, hb: .85, cb: .3 }],
    senjata: { y: -.95, z: .32, maju: .4, ...meriamTank(.105, 4.05, { evak: .55, rem: true }), mantel: { w: .6, h: .44, d: .5 }, koaks: [.24, .0] },
    palka: [[-.42, .35], [.42, .35]], bidikan: [[.5, -.4, .32, .36, .24], [-.42, -.2, .24, .26, .3]], asapan: [1.02, .35, .26, { jumlah: 4 }], rakBelakang: [1.7, .4, .4, .08], antenaDi: [[-.7, 1.25, 1.6]] });
  senapanMesin(K, 'r_menara_mg', -.42, -.05, 2.86, { k: .8, tiang: .3 });
});
// Ciri: lebih gemuk, menara besar bersisi tegak panjang ke belakang, laras 120 mm berpenampang tebal + rem, senapan kendali jauh di atap.
aset('panser-meriam-italia-21', { nama: 'Panser meriam 120 mm terbaru', kelompok: TEMPUR, acuan: 'Centauro II', tahun: 2021, ukuran: [3.12, 8.9, 3.2] }, K => {
  const C = CAT('#74775c'), C2 = CAT('#63664d'), yd = -3.95, yb = 3.95, zR = 1.98;
  const H = lambung(K, C, { yd, yb, z0: .55, naik: .8, zh1: 1.05, zh2: 1.25, ya: -1.75, zR, belakangAtas: [[1.6, 1.98], [2.2, 2.14]], ekorZ: 1.9, xb: .7, xs: 1.02, zs: 1.0, xw: 1.52, zw: 1.34, zw2: 1.7, xr: 1.22, xn: 1.1, yn: 1.2, ys: [-2.65, -1.0, .75, 2.3], R: .66, Wd: .42, rx: 1.3 });
  umum(K, H, C, C2, { lampu: [1.02, 1.4, 'kotak', 1, yd + .22], lampuBelakang: [1.26, 1.7], sekel: [.56, .98, .9], periskop: [-.55, -1.62], injak: [-1.85, [1.45]], spion: [-2.5, 1.74], kisi: [[.55, -1.05, .95, .85]] });
  H.tempel('panel_hidung', kotak(1.8, .9, 3, 0, -3.0, 1.5), .03, C2);
  DUA.forEach(([s, sd]) => { [[-1.7, -.5], [-.42, .78], [.86, 2.06], [2.14, 3.4]].forEach(([a, b], i) => { H.pelat(`panel_${sd}`, s, [a, b], [1.4, 1.68], .045, i % 2 ? C2 : C, .03); }); });
  H.belakang('pintu', [-.55, .55], [.78, 1.85], C2, { engsel: 'kanan' });
  tutup(K, 'palkas', [-.55, -.98, zR], { p: .56, a: .56, cat: C2 });
  menaraSegi(K, { y: .75, z: 2.03, h: .72, C, C2, cincin: 1.0, dasar: [1.28, 1.45, 2.0, { hd: .42, cf: .8, hb: .92, cb: .12 }], tengah: [.6, [1.3, 1.55, 2.05, { hd: .4, cf: .85, hb: .92, cb: .12 }]], atas: [1.1, 1.0, 1.95, { hd: .5, cf: .5, hb: .92, cb: .12 }],
    senjata: { y: -1.1, z: .4, maju: .42, ...meriamTank(.12, 4.05, { evak: .55, rem: true }), mantel: { w: .72, h: .52, d: .55 }, koaks: [.28, .04] },
    palka: [[-.5, .3], [.5, .3]], bidikan: [[.62, -.6, .4, .42, .34], [-.4, -.45, .32, .34, .42]], asapan: [1.24, .3, .3, { jumlah: 4 }], antenaDi: [[-.9, 1.75, 1.6], [.9, 1.75, 1.6]] });
  stasiun(K, .1, 1.35, 2.75, C2, { k: .8, anak: 'menara' });
});
// Ciri: roda besar berjarak sama, badan rendah berhidung runcing, laras 76 mm sangat ramping panjang, warna gurun.
aset('panser-meriam-afrika-89', { nama: 'Panser meriam cepat Afrika', kelompok: TEMPUR, acuan: 'Rooikat 76', tahun: 1989, ukuran: [2.9, 8.2, 2.8] }, K => {
  const C = CAT('#a38c62'), C2 = CAT('#8e7a55'), yd = -3.54, yb = 3.55, zR = 1.9;
  const H = lambung(K, C, { yd, yb, z0: .52, naik: .7, zh1: 1.05, zh2: 1.2, ya: -1.75, zR, ekorZ: 1.6, ekorD: .5, xb: .66, xs: .95, zs: 1.0, xw: 1.36, zw: 1.3, xr: .96, xn: .85, yn: 1.5, ys: [-2.35, -.85, .75, 2.25], R: .64, Wd: .4, rx: 1.22 });
  umum(K, H, C, C2, { lampu: [.78, 1.32, 'jaga', 1.05, yd + .22], lampuBelakang: [1.1, 1.45], sekel: [.5, .95, .86], periskop: [0, -1.6], spion: [-2.1, 1.6], kisi: [[-.45, 2.35, .7, 1.0], [.45, 2.35, .7, 1.0]], alat: [1, .7, 1.6], las: [-1.0, 1.55] });
  H.tempel('panel_hidung', kotak(1.3, .8, 3, 0, -2.75, 1.5), .028, C2);
  DUA.forEach(([s, sd]) => { H.pelat(`spatbor_${sd}`, s, [-2.95, 2.95], [1.3, 1.38], .06, C2, 0); H.pintu(`pintu${sd}`, s, [-.38, .3], [1.4, 1.85], C2, { engsel: 'depan' }); peti(K, `peti_${sd}`, s * 1.18, 1.35, 1.6, .2, .9, .32, C2); });
  tutup(K, 'palkas', [0, -1.0, zR], { p: .52, a: .56, cat: C2 });
  menaraSegi(K, { y: .25, z: zR, h: .66, C, C2, cincin: .9, dasar: [1.05, 1.2, 1.35, { hd: .4, cf: .7, hb: .75, cb: .35 }], atas: [.78, .7, 1.2, { hd: .55, cf: .4, hb: .8, cb: .3 }],
    senjata: { y: -.9, z: .34, maju: .35, ...meriamTank(.076, 3.95, { evak: .6 }), mantel: { w: .5, h: .42, d: .45 }, koaks: [.2, .0] },
    palka: [[-.4, .3], [.4, .3]], bidikan: [[.46, -.35, .3, .32, .22]], asapan: [.96, .3, .26, { jumlah: 4 }], rakBelakang: [1.4, .4, .4, .06], antenaDi: [[-.6, 1.05, 1.6]] });
  senapanMesin(K, 'r_menara_mg', -.4, -.1, zR + 1.0, { k: .8, tiang: .3 });
});


/* ---------- PANSER RODA ENAM & EMPAT ---------- */
// menara dua orang bermeriam 90 mm (dipakai panser Indonesia & Amerika): muka baji, laras ramping berujung rem tiga cincin
function menara90(K, { y, z, C, C2, lr = [], w = 1, L = 3.0 }) {
  menaraSegi(K, { y, z, h: .62, C, C2, cincin: .82, loreng: lr, dasar: [.98 * w, 1.05, 1.1, { hd: .42, cf: .6, hb: .7, cb: .4 }], atas: [.7 * w, .6, .95, { hd: .55, cf: .35, hb: .75, cb: .3 }],
    senjata: { y: -.78, z: .32, maju: .32, ruas: [[.1, 0], [.095, .3], [.075, .34], [.058, L - .55], [.085, L - .53], [.09, L - .42], [.062, L - .4], [.062, L - .3], [.09, L - .28], [.09, L - .18], [.062, L - .16], [.08, L]], kal: .09, mantel: { w: .5, h: .42, d: .42, gaya: 'baji' }, koaks: [.2, 0], naik: .45 },
    palka: [[-.34, .4], [.34, .4]], bidikan: [[.42, -.32, .28, .3, .24]], asapan: [.92, .2, .24, { jumlah: 4 }], rakBelakang: [1.3, .36, .36, .06], antenaDi: [[-.5, .85, 1.6]] });
  senapanMesin(K, 'r_menara_mg', -.34, y - .02, z + .96, { k: .8, tiang: .3 });
}
// badan panser roda enam Indonesia: muka bersudut dengan dua kaca depan besar, kaca pintu samping, sisi miring; isi = berongga penuh
function badanAnoa(K, C, C2, lr, { zR = 2.17, buka = {}, lubang = [], penuh = true, pintuSamping = true } = {}) {
  const yd = -3.0, yb = 3.0;
  const H = lambung(K, C, { yd, yb, z0: .52, naik: .5, zh1: .92, zh2: 1.22, atas: [[-2.3, 1.5], [-1.92, 2.08]], ya: -1.75, zR, xb: .56, xs: .85, zs: .82, xw: 1.22, zw: 1.2, zw2: 1.34, xr: 1.02, xn: 1.0, yn: .7, ekorZ: zR - .16, ekorD: .06, ys: [-1.92, -.22, 1.38], R: .56, Wd: .34, rx: 1.06, loreng: lr, C2,
    jadi: { rongga: penuh ? ruang(.76, 1.28, -2.08, 2.92, .62, 3.6) : kotak(9, 2.0, 3, 0, -1.08, 2.12), tebal: .06, buka, lubang },
    kaca: (J) => { J.depan(segi(-.88, -.05, 1.62, 2.02), -1.4).depan(segi(.05, .88, 1.62, 2.02), -1.4).samping([[-1.72, 1.6], [-1.15, 1.6], [-1.15, 2.0], [-1.6, 2.0]], { part: 'pintu' }); } });
  umum(K, H, C, C2, { lampu: [.8, 1.08, 'kotak', 1, yd + .06], lampuBelakang: [1.05, 1.62], sekel: [.45, .82, .76], injak: [-1.42, [1.12]], spion: [-1.95, 1.62], las: [.62, 1.9] });
  // kap mesin & kisi hidung
  H.tempel('kap', kotak(1.6, .6, 2, 0, -2.62, 1.6), .025, C2);
  kisi(K, 'kisi_hidung', 0, H.y(1.06, -1) - .012, 1.07, .95, .2, C2, { bidang: 'depan', bilah: 4 });
  DUA.forEach(([s, sd]) => {
    K.ulang(`wiper_${sd}`, kotak(.014, .014, .3, 0, 0, 0, 0, [-32, s * 24, 0]), [[s * .46, H.y(1.8, -1) - .03, 1.8]], HITAM);
    if (pintuSamping) H.pintu(`pintu${sd}`, s, [-1.84, -1.06], [1.26, 2.06], C2, { engsel: 'depan', jendela: prismaX([[-1.72, 1.6], [-1.15, 1.6], [-1.15, 2.0], [-1.6, 2.0]], s > 0 ? .4 : -3, s > 0 ? 3 : -.4) });
    [.25, 1.15, 2.05].forEach((y, i) => {   // jendela + lubang tembak pasukan
      const x = s * (H.x(y, 1.78) + .004);
      K.add(`tembak_${sd}${i}`, `${kotak(.05, .34, .2, x, y, 1.78, .012, [0, s * -14, 0].map((v, k) => v))}`, C2);
      K.add(`tembak_kaca_${sd}${i}`, kotak(.02, .24, .11, x + s * .026, y, 1.8, 0, [0, s * -14, 0]), KACA);
      K.add(`tembak_lubang_${sd}${i}`, `${silinder(.045, .05, s * (H.x(y, 1.62) + .01), y, 1.62, 'x', 14)}`, HITAM);
    });
  });
  return H;
}
aset('panser-angkut-indonesia-09', { nama: 'Panser angkut roda enam Indonesia', kelompok: APC, acuan: 'Pindad Anoa 6×6', tahun: 2009, ukuran: [2.5, 6.0, 2.9], buka: ['bukaa', 'menara', 'palkap', 'palkaq', 'palkas'] }, K => {
  const C = W.hutan, C2 = W.hutan2, lr = pitaLoreng('indo', [-3.1, 3.1]), zR = 2.17;
  const H = badanAnoa(K, C, C2, lr, { lubang: [silinder(.35, 1, -.3, -.2, zR)], buka: { bukaa: `${kotak(9, 6.2, 1.2, 0, 1.0, 2.66)} | add(${kotak(3, 5.0, 1.2, -1.75, 1.45, 1.96)})` } });
  isiKabin(K, { jok: [[.5, -1.25, 1.02, 'sopir'], [-.5, -1.25, 1.02, 'komandan']], lantai: .66, setir: [.5, -1.62, 1.42], dasbor: { y: -1.86, z: 1.38, w: 1.7 }, lantaiKotak: [1.5, 4.7, .03, 0, .45, .645] });
  H.belakang('pintubl', [-.86, -.02], [.72, 1.98], C2, { engsel: 'kiri', jendela: kotak(.3, 3, .18, -.44, 3, 1.72) }); H.belakang('pintubr', [.02, .86], [.72, 1.98], C2, { engsel: 'kanan', jendela: kotak(.3, 3, .18, .44, 3, 1.72) });
  tutup(K, 'palkap', [-.42, 1.95, zR], { p: 1.0, a: .56, arah: 'kiri', cat: C2 }); tutup(K, 'palkaq', [.42, 1.95, zR], { p: 1.0, a: .56, arah: 'kanan', cat: C2 });
  tutup(K, 'palkas', [.5, -1.0, zR], { p: .5, a: .5, cat: C2 });
  cincinTembak(K, -.3, -.2, zR, C2, { r: .36, tinggi: .42, k: .95 });
  DUA.forEach(([s, sd]) => asap(K, `atap_asap_${sd}`, s * .9, -1.35, zR + .05, s, { jumlah: 3 }));
  antena(K, 'antena_a', -.8, 2.6, zR, 1.9); antena(K, 'antena_b', .8, 2.6, zR, 1.9);
  knalpot(K, 'knalpot', [[1.05, .95, 1.98], [1.24, .85, 2.02], [1.24, .4, 2.04]], .05);
  alatSamping(K, 'alat', 1, H.x(2.3, 1.48) + .03, 2.3, 1.5);
  jeriken(K, 'jeriken_l', -.95, 3.03, 1.0, C2, 90); jeriken(K, 'jeriken_r', .95, 3.03, 1.0, C2, 90); K.add('jeriken_rak', gabung(DUA.map(([s]) => kotak(.24, .34, .03, s * .95, 2.98, .985, .006))), BESI);
  K.pindah('bukaa', /^(antena|atap_|tembak_l|tembak_kaca_l|tembak_lubang_l|las$)/);
});
aset('panser-meriam-indonesia-14', { nama: 'Panser meriam 90 mm Indonesia', kelompok: TEMPUR, acuan: 'Pindad Badak 6×6', tahun: 2014, ukuran: [2.5, 6.6, 2.9] }, K => {
  const C = W.hutan, C2 = W.hutan2, lr = pitaLoreng('indo', [-3.1, 3.1]), zR = 1.95, yd = -3.0, yb = 3.0;
  const H = lambung(K, C, { yd, yb, z0: .52, naik: .6, zh1: .96, zh2: 1.18, ya: -1.75, zR, xb: .56, xs: .85, zs: .82, xw: 1.24, zw: 1.2, zw2: 1.36, xr: 1.0, xn: .95, yn: .9, ekorZ: 1.7, ys: [-1.92, -.22, 1.38], R: .56, Wd: .34, rx: 1.07, loreng: lr });
  umum(K, H, C, C2, { lampu: [.8, 1.1, 'kotak', 1, yd + .08], lampuBelakang: [1.05, 1.5], sekel: [.45, .84, .76], injak: [-1.3, [1.2]], spion: [-2.0, 1.5], periskop: [0, -1.62], antena: [[.8, 2.6, 1.8]], kisi: [[-.42, 2.3, .7, .8], [.42, 2.3, .7, .8]], las: [-1.1, 1.75], alat: [-1, 1.7, 1.55] });
  H.tempel('panel_hidung', kotak(1.4, .8, 3, 0, -2.4, 1.6), .028, C2);
  DUA.forEach(([s, sd]) => { H.pintu(`pintu${sd}`, s, [-1.4, -.72], [1.3, 1.88], C2, { engsel: 'depan' }); peti(K, `peti_${sd}`, s * 1.17, 2.2, 1.6, .16, 1.1, .32, C2); });
  H.belakang('pintu', [-.45, .45], [.74, 1.66], C2, { engsel: 'kanan' });
  tutup(K, 'palkas', [0, -1.0, zR], { p: .5, a: .54, cat: C2 });
  menara90(K, { y: .35, z: zR, C, C2, lr, L: 2.75 });
});
aset('panser-meriam-korea-13', { nama: 'Panser meriam 90 mm amfibi', kelompok: TEMPUR, acuan: 'Tarantula 6×6 (Black Fox)', tahun: 2013, ukuran: [2.6, 6.5, 2.75] }, K => {
  const C = CAT('#66704f'), C2 = CAT('#565f42'), zR = 1.86, yd = -3.0, yb = 3.0;
  const H = lambung(K, C, { yd, yb, z0: .5, naik: 1.0, zh1: 1.14, zh2: 1.3, ya: -1.7, zR, xb: .6, xs: .92, zs: 1.02, xw: 1.28, zw: 1.26, xr: .92, xn: .74, yn: 1.6, ekorZ: 1.62, ekorB: .3, ys: [-1.75, -.3, 1.45], R: .58, Wd: .36, rx: 1.08, arch: { gaya: 'trapesium' } });
  umum(K, H, C, C2, { lampu: [.62, 1.36, 'jaga', 1, yd + .16], lampuBelakang: [1.02, 1.46], sekel: [.4, 1.0, .8], spion: [-1.8, 1.5], periskop: [-.35, -1.56], antena: [[-.75, 2.5, 1.9], [.75, 2.5, 1.9]], kisi: [[0, 2.3, 1.3, .8]], alat: [1, 1.6, 1.5] });
  H.tempel('papan_ombak', kotak(1.4, .9, 3, 0, -2.5, 1.6), .035, C2);
  DUA.forEach(([s, sd]) => { H.pelat(`pelat_${sd}`, s, [-1.95, 2.7], [1.2, 1.3], .05, C2, 0); baling(K, `air${sd}`, s * .75, yb - .1, .74, .22); H.pintu(`pintu${sd}`, s, [-1.3, -.62], [1.34, 1.8], C2, { engsel: 'depan' }); });
  H.belakang('pintu', [-.42, .42], [.98, 1.58], C2, { engsel: 'kanan' });
  tutup(K, 'palkas', [-.35, -1.0, zR], { p: .5, a: .54, cat: C2 });
  menara90(K, { y: .3, z: zR, C, C2, L: 2.7 });
});
// Ciri: hidung perahu landai dengan kaca depan selebar badan, sela lebar antara gandar 1-2-3, badan panjang rata.
aset('panser-angkut-jerman-79', { nama: 'Panser angkut roda enam Jerman 1979', kelompok: APC, acuan: 'TPz Fuchs', tahun: 1979, ukuran: [2.98, 6.83, 2.5] }, K => {
  const C = W.nato, C2 = W.nato2, lr = pitaLoreng('nato', [-3.5, 3.5]), yd = -3.41, yb = 3.41, zR = 2.3;
  const H = lambung(K, C, { yd, yb, z0: .5, naik: .85, zh1: 1.1, zh2: 1.28, atas: [[-2.3, 1.62], [-2.02, 2.18]], ya: -1.85, zR, xb: .66, xs: 1.0, zs: .98, xw: 1.45, zw: 1.36, xr: 1.1, xn: .95, yn: 1.3, ekorZ: 2.05, ekorB: .4, ys: [-2.05, -.3, 1.72], R: .63, Wd: .38, rx: 1.24, loreng: lr, C2,
    jadi: { rongga: kotak(9, 1.5, 1.6, 0, -1.35, 1.7), tebal: .06 }, kaca: J => J.depan(segi(-.98, -.04, 1.72, 2.1), -1.5).depan(segi(.04, .98, 1.72, 2.1), -1.5).samping([[-1.78, 1.72], [-1.15, 1.72], [-1.15, 2.1], [-1.66, 2.1]], { part: 'pintu' }) });
  isiKabin(K, { jok: [[.55, -1.3, 1.16, 'sopir'], [-.55, -1.3, 1.16, 'komandan']], lantai: .92, setir: [.55, -1.66, 1.5], dasbor: { y: -1.86, z: 1.5, w: 1.8 } });
  umum(K, H, C, C2, { lampu: [.85, 1.44, 'jaga', 1.05, yd + .3], lampuBelakang: [1.14, 1.8], sekel: [.5, 1.0, .86], injak: [-1.45, [1.4, 1.1]], spion: [-1.95, 1.8], antena: [[-.95, 2.9, 2], [.95, 2.9, 2]], kisi: [[-.5, -.35, .9, .9]], las: [.35, 2.3], alat: [-1, 1.6, 1.8] });
  H.tempel('papan_ombak', kotak(1.8, .8, 3, 0, -2.9, 1.6), .035, C2);
  DUA.forEach(([s, sd]) => { H.pintu(`pintu${sd}`, s, [-1.9, -1.05], [1.42, 2.16], C2, { engsel: 'depan', jendela: prismaX([[-1.78, 1.72], [-1.15, 1.72], [-1.15, 2.1], [-1.66, 2.1]], s > 0 ? .4 : -3, s > 0 ? 3 : -.4) }); peti(K, `peti_${sd}`, s * 1.36, .75, 1.75, .18, 1.0, .36, C2); baling(K, `air${sd}`, s * .95, yb - .2, .8, .24); H.pelat(`pelat_${sd}`, s, [-2.6, 3.2], [1.26, 1.34], .05, C2, 0); });
  H.belakang('pintubl', [-.85, -.02], [.8, 2.05], C2, { engsel: 'kiri' }); H.belakang('pintubr', [.02, .85], [.8, 2.05], C2, { engsel: 'kanan' });
  [[-.45, .75], [.45, .75], [0, 2.0]].forEach(([x, y], i) => tutup(K, `palka${'abc'[i]}`, [x, y, zR], { p: .62, a: .62, bundar: i === 2, cat: C2 }));
  senapanMesin(K, 'atap_mg', .5, -.95, zR + .42, { k: .9 });
  DUA.forEach(([s, sd]) => sd === 'l' && asap(K, 'asap_l', s * 1.2, .1, 2.06, s, { jumlah: 6 }));
  knalpot(K, 'knalpot', [[-1.05, .5, 2.2], [-1.32, .6, 2.1], [-1.36, 1.1, 2.08]], .06);
});
// Ciri: kotak rapi bermuka tegak dua kaca besar, roda depan persis di bawah kabin, penembak di kubah depan kanan.
aset('panser-angkut-prancis-76', { nama: 'Panser angkut roda empat Prancis 1976', kelompok: APC, acuan: 'VAB 4×4', tahun: 1976, ukuran: [2.49, 5.98, 2.5] }, K => {
  const C = CAT('#66704f'), C2 = CAT('#566043'), lr = pitaLoreng('nato', [-3, 3]), yd = -2.99, yb = 2.99, zR = 2.06;
  const H = lambung(K, C, { yd, yb, z0: .55, naik: .45, zh1: 1.0, zh2: 1.32, atas: [[-2.62, 1.48], [-2.36, 1.95]], ya: -2.2, zR, xb: .66, xs: .95, zs: .98, xw: 1.2, zw: 1.3, xr: 1.0, xn: 1.02, yn: .55, ekorZ: 1.92, ys: [-1.72, 1.28], R: .62, Wd: .36, rx: 1.04, loreng: lr, C2,
    jadi: { rongga: kotak(9, 1.5, 1.85, 0, -1.7, 1.625), tebal: .055 }, kaca: J => J.depan(segi(-.9, -.05, 1.55, 1.93), -1.8).depan(segi(.05, .9, 1.55, 1.93), -1.8).samping([[-2.15, 1.54], [-1.5, 1.54], [-1.5, 1.92], [-2.05, 1.92]], { part: 'pintu' }) });
  isiKabin(K, { jok: [[-.5, -1.62, .92, 'sopir'], [.5, -1.62, .92, 'komandan']], lantai: .72, setir: [-.5, -1.98, 1.3], dasbor: { y: -2.22, z: 1.34, w: 1.7 } });
  umum(K, H, C, C2, { lampu: [.82, 1.2, 'jaga', 1, yd + .02], lampuBelakang: [1.0, 1.65], sekel: [.45, .85, .8], injak: [-1.9, [1.36]], spion: [-2.3, 1.62], antena: [[-.85, 2.5, 1.9], [.85, 2.5, 1.9]], kisi: [[-.5, -.55, .8, .9]], las: [-1.2, .3, 1.8] });
  kisi(K, 'kisi_hidung', 0, H.y(1.2, -1) - .012, 1.2, .9, .18, C2, { bidang: 'depan', bilah: 4 });
  DUA.forEach(([s, sd]) => {
    H.pintu(`pintu${sd}`, s, [-2.24, -1.4], [1.32, 1.98], C2, { engsel: 'depan', jendela: prismaX([[-2.15, 1.54], [-1.5, 1.54], [-1.5, 1.92], [-2.05, 1.92]], s > 0 ? .4 : -3, s > 0 ? 3 : -.4) });
    [.6, 1.45, 2.3].forEach((y, i) => { H.pelat(`tutup_tembak_${sd}${i}`, s, [y - .24, y + .24], [1.6, 1.86], .03, C2, .04); K.add(`tembak_${sd}${i}`, silinder(.05, .05, s * (H.x(y, 1.72) + .03), y, 1.72, 'x', 14), HITAM); });
    baling(K, `air${sd}`, s * .82, yb + .02, .8, .24); peti(K, `peti_${sd}`, s * 1.16, -.2, 1.16, .2, .9, .4, C2);
  });
  H.belakang('pintubl', [-.62, -.02], [.8, 1.92], C2, { engsel: 'kiri', jendela: kotak(.28, 3, .2, -.32, 3, 1.66) }); H.belakang('pintubr', [.02, .62], [.8, 1.92], C2, { engsel: 'kanan', jendela: kotak(.28, 3, .2, .32, 3, 1.66) });
  tutup(K, 'palkap', [-.4, 1.9, zR], { p: .8, a: .56, arah: 'kiri', cat: C2 }); tutup(K, 'palkaq', [.4, 1.9, zR], { p: .8, a: .56, arah: 'kanan', cat: C2 });
  cincinTembak(K, .45, -1.3, zR, C2, { r: .33, tinggi: .32, k: .85 });
});
// Ciri: sangat tinggi, kabin depan berkaca besar menyatu, tiga gandar (1 + 2 belakang), rak barang di sisi, senapan kendali jauh.
function badanScorpion(K, C, C2, { zR, kaca = true, ys }) {
  const yd = -3.6, yb = 3.6;
  return lambung(K, C, { yd, yb, z0: .62, naik: .5, zh1: 1.05, zh2: 1.55, atas: [[-2.85, 1.78], [-2.35, zR - .12]], ya: -2.1, zR, xb: .62, xs: .92, zs: 1.02, xw: 1.24, zw: 1.36, zw2: 1.95, xw2: 1.25, xr: 1.08, xn: 1.0, yn: .5, ekorZ: zR - .2, ys, R: .64, Wd: .38, rx: 1.05, C2,
    jadi: { rongga: kotak(9, 1.95, 1.8, 0, -1.5, zR - .62), tebal: .07 },
    kaca: J => J.depan(segi(-.98, -.05, 1.92, zR - .22), -1.8).depan(segi(.05, .98, 1.92, zR - .22), -1.8).samping([[-2.18, 1.9], [-1.4, 1.9], [-1.4, zR - .25], [-2.0, zR - .25]], { part: 'pintu' }) });
}
function lengkapScorpion(K, H, C, C2, zR) {
  isiKabin(K, { jok: [[-.52, -1.35, zR - 1.16, 'sopir'], [.52, -1.35, zR - 1.16, 'komandan']], lantai: zR - 1.42, setir: [-.52, -1.76, zR - .82], dasbor: { y: -2.02, z: zR - .88, w: 1.9 } });
  umum(K, H, C, C2, { lampu: [.95, 1.36, 'kotak', 1.1, -3.56], lampuBelakang: [1.08, 1.95], sekel: [.5, .95, .88], injak: [-1.8, [1.05, 1.36], 1.18], spion: [-2.3, 2.1] });
  kisi(K, 'kisi_hidung', 0, H.y(1.32, -1) - .012, 1.32, 1.1, .3, C2, { bidang: 'depan', bilah: 5 });
  H.tempel('kap', kotak(1.8, .5, 2, 0, -3.2, 1.9), .025, C2);
  K.add('bemper', `${kotak(2.1, .22, .3, 0, -3.52, .98, .04)}`, C2);
  DUA.forEach(([s, sd]) => H.pintu(`pintu${sd}`, s, [-2.3, -1.24], [1.42, zR - .16], C2, { engsel: 'depan', jendela: prismaX([[-2.18, 1.9], [-1.4, 1.9], [-1.4, zR - .25], [-2.0, zR - .25]], s > 0 ? .4 : -3, s > 0 ? 3 : -.4) }));
}
aset('panser-angkut-prancis-19', { nama: 'Panser angkut roda enam Prancis terbaru', kelompok: APC, acuan: 'VBMR Griffon', tahun: 2019, ukuran: [2.54, 7.58, 3.3] }, K => {
  const C = CAT('#7a7358'), C2 = CAT('#68624a'), zR = 2.72, H = badanScorpion(K, C, C2, { zR, ys: [-2.4, .7, 2.2] });
  lengkapScorpion(K, H, C, C2, zR);
  DUA.forEach(([s, sd]) => {
    [[-1.1, -.1], [-.02, .98], [1.06, 2.06], [2.14, 3.3]].forEach(([a, b], i) => { H.pelat(`panel_${sd}`, s, [a, b], [1.98, 2.5], .045, i % 2 ? C : C2, .05); });
    peti(K, `peti_${sd}`, s * 1.22, -.85, 1.2, .24, 1.2, .62, C2); rak(K, `rak_${sd}`, s * 1.02, 1.6, zR - .02, .34, 2.6, .26, { isi: null });
    K.add(`rak_tas_${sd}`, gabung([.7, 1.3, 1.95, 2.5].map(y => kotak(.3, .46, .26, s * 1.02, y, zR + .14, .06))), i_kanvas(s));
    asap(K, `asap_${sd}`, s * 1.0, -1.9, zR + .02, s, { jumlah: 4 });
  });
  H.belakang('ram', [-.95, .95], [.82, 2.44], C2);
  tutup(K, 'palkap', [-.35, 2.0, zR], { p: .8, a: .5, arah: 'kiri', cat: C2 }); tutup(K, 'palkaq', [.35, 2.0, zR], { p: .8, a: .5, arah: 'kanan', cat: C2 });
  stasiun(K, .2, -.6, zR, C2, { k: 1.0 }); antena(K, 'antena_a', -.7, 3.2, zR, 1.8); antena(K, 'antena_b', .7, 3.2, zR, 1.8);
});
aset('panser-intai-prancis-21', { nama: 'Panser intai meriam 40 mm Prancis', kelompok: TEMPUR, acuan: 'EBRC Jaguar', tahun: 2021, ukuran: [2.99, 7.1, 3.53] }, K => {
  const C = CAT('#7a7358'), C2 = CAT('#68624a'), zR = 2.42, H = badanScorpion(K, C, C2, { zR, ys: [-2.3, .55, 2.1] });
  lengkapScorpion(K, H, C, C2, zR);
  DUA.forEach(([s, sd]) => { [[-1.1, .1], [.2, 1.4], [1.5, 2.7]].forEach(([a, b], i) => H.pelat(`panel_${sd}`, s, [a, b], [1.5, 2.16], .16, i % 2 ? C : C2, .08)); peti(K, `peti_${sd}`, s * 1.2, -.9, 1.15, .24, 1.1, .55, C2); });
  H.belakang('pintu', [-.55, .55], [.85, 2.1], C2, { engsel: 'kanan' }); kisi(K, 'kisi_mesin', 0, 2.9, zR + .012, 1.5, .9, C2);
  menaraSegi(K, { y: .75, z: zR, h: .72, C, C2, cincin: .9, dasar: [1.05, 1.2, 1.2, { hd: .45, cf: .75, hb: .8, cb: .3 }], tengah: [.45, [1.1, 1.28, 1.25, { hd: .42, cf: .8, hb: .8, cb: .3 }]], atas: [.8, .75, 1.05, { hd: .6, cf: .4, hb: .85, cb: .25 }],
    senjata: { y: -.9, z: .36, maju: .3, ruas: [[.12, 0], [.12, .35], [.08, .38], [.075, 1.2], [.055, 1.22], [.05, 2.1], [.065, 2.12], [.065, 2.3]], kal: .04, mantel: { w: .5, h: .46, d: .45 }, koaks: null, naik: .8 },
    palka: [[-.36, .42], [.36, .42]], bidikan: [[.5, -.5, .34, .36, .3]], asapan: [1.0, .3, .34, { jumlah: 5 }], antenaDi: [[-.6, 1.0, 1.5]] });
  tabungRudal(K, 'rudal', -1.28, .95, zR + .46, { jumlah: 1, baris: 2, r: .1, L: 1.45 });
  stasiun(K, -.35, .7, zR + .72, C2, { k: .75, anak: 'menara' });
});
// Ciri: rendah lebar bersudut-sudut, kaca depan besar melengkung bersegi, dua roda besar, tiang kamera pengintai menjulang.
aset('kendaraan-intai-jerman-03', { nama: 'Kendaraan intai bertiang kamera', kelompok: INTAI, acuan: 'Fennek', tahun: 2003, ukuran: [2.49, 5.71, 3.0] }, K => {
  const C = W.nato, C2 = W.nato2, lr = pitaLoreng('nato', [-2.9, 2.9]), yd = -2.85, yb = 2.85, zR = 1.8;
  const H = lambung(K, C, { yd, yb, z0: .42, naik: .5, zh1: .86, zh2: 1.0, atas: [[-1.85, 1.24], [-1.1, 1.74]], ya: -.9, zR, belakangAtas: [[1.0, 1.8]], ekorZ: 1.3, ekorD: .3, xb: .6, xs: .85, zs: .85, xw: 1.22, zw: 1.1, xr: .82, xn: .92, yn: .8, ys: [-1.62, 1.62], R: .6, Wd: .38, rx: 1.04, loreng: lr, C2,
    jadi: { rongga: kotak(9, 2.0, 1.55, 0, -.45, 1.225), tebal: .055 }, kaca: J => J.depan(segi(-.86, -.32, 1.34, 1.68), -.6).depan(segi(-.26, .26, 1.34, 1.68), -.6).depan(segi(.32, .86, 1.34, 1.68), -.6).samping([[-1.1, 1.3], [-.45, 1.3], [-.45, 1.62], [-.95, 1.62]]) });
  isiKabin(K, { jok: [[0, -.62, .66, 'sopir'], [-.5, .12, .67, 'komandan'], [.5, .12, .67, 'pengamat']], lantai: .48, setir: [0, -1.02, 1.02, .19], dasbor: { y: -1.24, z: 1.08, w: 1.5 } });
  umum(K, H, C, C2, { lampu: [.86, 1.0, 'kotak', .95, yd + .22], lampuBelakang: [1.0, 1.15], sekel: [.42, .78, .72], spion: [-1.35, 1.3], antena: [[-.65, 1.0, 1.8], [.65, 1.0, 1.8]], kisi: [[0, 2.05, 1.2, .8]], las: [.75] });
  H.tempel('kap', kotak(1.6, .7, 2, 0, -2.25, 1.3), .028, C2);
  DUA.forEach(([s, sd]) => { H.pintu(`pintu${sd}`, s, [-.36, .42], [.92, 1.68], C2, { engsel: 'depan' }); peti(K, `peti_${sd}`, s * 1.02, 1.72, 1.52, .3, 1.0, .3, C2); asap(K, `asap_${sd}`, s * .9, .85, 1.78, s, { jumlah: 3 }); });
  // tiang kamera teleskopik: naik-turun (part tiang)
  K.add('atap_dudukan', `${silinder(.16, .14, -.35, .7, zR + .05)} | add(${kotak(.4, .4, .06, -.35, .7, zR + .02, .01)})`, C2);
  K.add('r_tiang_batang', `${silinder(.06, .95, -.35, .7, zR + .5)} | add(${silinder(.085, .4, -.35, .7, zR + .28)})`, HITAM);
  K.add('r_tiang_kepala', `${kotak(.5, .34, .34, -.35, .7, zR + 1.08, .04)} | cut(${silinder(.09, .1, -.47, .53, zR + 1.12, 'y', 16)}) | cut(${kotak(.18, .1, .16, -.2, .53, zR + 1.12)})`, C2);
  K.add('r_tiang_lensa', `${silinder(.085, .02, -.47, .56, zR + 1.12, 'y', 16)} | add(${kotak(.17, .02, .15, -.2, .56, zR + 1.12)})`, KACA);
  K.poros('tiang', -.35, .7, zR + .1, ['y', -3.14, 3.14]);
  cincinTembak(K, .42, .3, zR, C2, { r: .3, perisai: false, k: .85, tinggi: .3 });
});
// Ciri: mungil seperti mobil bersegi, kap pendek landai, tiga pintu berkaca, senapan di atap.
aset('kendaraan-intai-prancis-90', { nama: 'Kendaraan intai mungil 1990', kelompok: INTAI, acuan: 'Panhard VBL', tahun: 1990, ukuran: [2.02, 3.8, 2.14] }, K => {
  const C = W.nato, C2 = W.nato2, lr = pitaLoreng('nato', [-1.9, 1.9]), yd = -1.9, yb = 1.9, zR = 1.7;
  const H = lambung(K, C, { yd, yb, z0: .4, naik: .35, zh1: .72, zh2: .92, atas: [[-.95, 1.12], [-.55, 1.62]], ya: -.4, zR, ekorZ: 1.3, ekorD: .3, xb: .5, xs: .66, zs: .62, xw: .98, zw: .98, xr: .66, xn: .74, yn: .6, ys: [-1.22, 1.23], R: .42, Wd: .26, rx: .85, loreng: lr, C2,
    jadi: { rongga: kotak(9, 2.35, 1.32, 0, .35, 1.085), tebal: .045 }, kaca: J => J.depan(segi(-.6, -.04, 1.2, 1.56), .1).depan(segi(.04, .6, 1.2, 1.56), .1).samping([[-.5, 1.14], [.12, 1.14], [.12, 1.5], [-.34, 1.5]], { part: 'pintu' }).belakang(segi(-.3, .3, 1.32, 1.56), 1.2, 'pintub') });
  isiKabin(K, { jok: [[.36, .05, .59, 'sopir'], [-.36, .05, .59, 'penembak'], [0, .82, .59, 'pengamat']], lantai: .44, setir: [.36, -.34, .94, .18], dasbor: { y: -.55, z: .94, w: 1.3, h: .2 }, w: .42 });
  umum(K, H, C, C2, { lampu: [.62, .84, 'kotak', .75, yd + .02], lampuBelakang: [.82, 1.02], sekel: [.35, .6, .58], spion: [-.7, 1.2], antena: [[-.5, 1.2, 1.7]] });
  H.tempel('kap', kotak(1.1, .7, 2, 0, -1.4, 1.0), .022, C2); kisi(K, 'kisi_kap', 0, -1.32, H.z(0, -1.32) + .03, .6, .35, C2, { bilah: 5 });
  DUA.forEach(([s, sd]) => { H.pintu(`pintu${sd}`, s, [-.6, .32], [.7, 1.58], C2, { engsel: 'depan', buang: mukaMiring(-.95, .4, .4, 1.12, 1.62), jendela: prismaX([[-.5, 1.14], [.12, 1.14], [.12, 1.5], [-.34, 1.5]], s > 0 ? .3 : -3, s > 0 ? 3 : -.3) }); asap(K, `asap_${sd}`, s * .62, .55, 1.68, s, { jumlah: 2, r: .035 }); jeriken(K, `jeriken_${sd}`, s * .62, 1.98, .88, C2, 90); });
  H.belakang('pintub', [-.42, .42], [.7, 1.62], C2, { engsel: 'kanan', jendela: kotak(.6, 2, .24, 0, 1.8, 1.44) });
  cincinTembak(K, -.2, .45, zR, C2, { r: .28, perisai: false, k: .85, tinggi: .22 });
  K.add('serep', `${bubut([[.24, -.12], [.36, -.13], [.41, -.08], [.41, .08], [.36, .13], [.24, .12], [.24, -.12]], 24)} | rot(90,0,0) | move(0,2.05,1.1)`, KARET);
});


/* ---------- PANSER PERANG DINGIN ---------- */
// Ciri: lambung perahu bersudut tinggi di atas empat roda besar, menara kecil satu orang, pintu samping belah dua.
aset('panser-patroli-amerika-71', { nama: 'Panser patroli Amerika 1971', kelompok: DINGIN, acuan: 'Cadillac Gage V-150', tahun: 1971, ukuran: [2.26, 5.69, 2.54] }, K => {
  const C = W.zaitun, C2 = W.zaitun2, yd = -2.84, yb = 2.84, zR = 1.98;
  const H = lambung(K, C, { yd, yb, z0: .62, naik: .75, zh1: 1.12, zh2: 1.24, atas: [[-1.75, 1.5], [-1.45, 1.86]], ya: -1.25, zR, belakangAtas: [[1.35, 1.98]], ekorZ: 1.3, ekorD: .3, ekorB: .5, xb: .5, xs: .8, zs: 1.02, xw: 1.1, zw: 1.26, xr: .82, xn: .66, yn: 1.0, ys: [-1.42, 1.25], R: .63, Wd: .36, rx: .95, arch: { gaya: 'trapesium' }, suspensi: 'daun', gaya: 'lama' });
  umum(K, H, C, C2, { lampu: [.52, 1.3, 'jaga', 1, yd + .1], lampuBelakang: [.88, 1.35], sekel: [.36, 1.0, .95], spion: [-1.65, 1.42], antena: [[.6, 1.0, 1.9]], kisi: [[-.35, 1.0, .6, .5]], alat: [-1, 1.4, 1.5] });
  // blok kaca keliling pengemudi
  [-.55, -.18, .18, .55].forEach((x, i) => { H.tempel(`kaca_bingkai${i}`, kotak(.32, .8, .2, x, -1.6, 1.68), .025, C2); H.tempel(`kaca${i}`, kotak(.25, .8, .13, x, -1.6, 1.68), .032, KACA); });
  DUA.forEach(([s, sd]) => {
    H.pintu(`pintu${sd}`, s, [-.5, .32], [1.28, 1.9], C2, { engsel: 'depan' }); K.add(`pintu_bawah_${sd}`, `${kotak(.05, .8, .36, s * .86, -.09, .98, .015)}`, C2);
    [-.95, .75].forEach((y, i) => { K.add(`tembak_${sd}${i}`, `${silinder(.07, .05, s * (H.x(y, 1.62) + .01), y, 1.62, 'x', 14)}`, HITAM); H.tempel(`intip_${sd}${i}`, kotak(3, .3, .11, s * 1.6, y, 1.8), .02, KACA); });
    H.pelat(`gari_${sd}`, s, [-2.1, 2.3], [1.24, 1.3], .04, C2, 0);
  });
  H.belakang('pintub', [.1, .72], [1.0, 1.7], C2, { engsel: 'kanan' });
  menaraSegi(K, { y: .05, z: zR, h: .5, C, C2, cincin: .56, dasar: [.62, .66, .62, { hd: .55, cf: .35, hb: .7, cb: .25 }], atas: [.42, .36, .46, { hd: .6, cf: .2, hb: .7, cb: .2 }],
    senjata: { y: -.44, z: .24, maju: .18, ruas: LARAS.otomatis(.019, 1.5), kal: .02, mantel: { w: .5, h: .28, d: .24 }, koaks: [-.16, 0], bahan: SENJATA, naik: .9 }, palka: [[0, .28, { p: .5 }]], asapan: [.58, .2, .2, { jumlah: 4 }] });
  K.add('winch', `${kotak(.5, .16, .16, 0, yd - .02, 1.1, .02)}`, HITAM);
});
aset('panser-meriam-amerika-79', { nama: 'Panser meriam roda enam Amerika', kelompok: TEMPUR, acuan: 'Cadillac Gage V-300 / Commando', tahun: 1979, ukuran: [2.54, 7.0, 2.7] }, K => {
  const C = CAT('#a89468'), C2 = CAT('#938058'), yd = -3.2, yb = 3.2, zR = 1.98;
  const H = lambung(K, C, { yd, yb, z0: .58, naik: .8, zh1: 1.1, zh2: 1.24, atas: [[-1.9, 1.52], [-1.62, 1.86]], ya: -1.4, zR, ekorZ: 1.75, xb: .55, xs: .85, zs: 1.0, xw: 1.2, zw: 1.26, xr: .92, xn: .76, yn: 1.2, ys: [-1.82, .35, 1.65], R: .6, Wd: .36, rx: 1.02, arch: { gaya: 'trapesium', rd: .62, rb: .62 }, suspensi: 'daun' });
  umum(K, H, C, C2, { lampu: [.62, 1.3, 'jaga', 1, yd + .14], lampuBelakang: [1.0, 1.55], sekel: [.42, .98, .9], spion: [-1.9, 1.46], kisi: [[-.45, -.75, .7, .6]], alat: [1, -.75, 1.6], las: [.98, 1.9] });
  [-.62, -.2, .2, .62].forEach((x, i) => { H.tempel(`kaca_bingkai${i}`, kotak(.36, .8, .2, x, -1.76, 1.7), .025, C2); H.tempel(`kaca${i}`, kotak(.28, .8, .13, x, -1.76, 1.7), .032, KACA); });
  DUA.forEach(([s, sd]) => { H.pintu(`pintu${sd}`, s, [-1.2, -.5], [1.3, 1.9], C2, { engsel: 'depan' }); [1.2, 2.3].forEach((y, i) => K.add(`tembak_${sd}${i}`, silinder(.07, .05, s * (H.x(y, 1.62) + .01), y, 1.62, 'x', 14), HITAM)); peti(K, `peti_${sd}`, s * 1.16, 2.6, 1.55, .16, .8, .32, C2); });
  H.belakang('pintubl', [-.72, -.02], [.8, 1.8], C2, { engsel: 'kiri' }); H.belakang('pintubr', [.02, .72], [.8, 1.8], C2, { engsel: 'kanan' });
  tutup(K, 'palkas', [-.4, -.82, zR], { p: .46, a: .5, cat: C2 });
  menara90(K, { y: .55, z: zR, C, C2, L: 3.0, w: .95 });
});
// Ciri: tiga roda sama jarak berspatbor membulat, lereng depan curam, menara bersisi-lima dengan meriam 76 mm pendek gemuk, geladak mesin bertingkat.
aset('panser-meriam-inggris-59', { nama: 'Panser meriam Inggris 1959', kelompok: DINGIN, acuan: 'FV601 Saladin', tahun: 1959, ukuran: [2.54, 5.28, 2.39] }, K => {
  const C = CAT('#657050'), C2 = CAT('#556042'), yd = -2.4, yb = 2.53, zR = 1.62;
  const H = lambung(K, C, { yd, yb, z0: .5, naik: .45, zh1: .82, zh2: .95, atas: [[-1.62, 1.36]], ya: -1.35, zR, belakangAtas: [[.9, 1.62], [1.0, 1.52]], ekorZ: 1.35, xb: .5, xs: .72, zs: .7, xw: .98, zw: 1.1, xr: .78, xn: .5, yn: 1.0, ys: [-1.52, 0, 1.52], R: .56, Wd: .3, rx: 1.02, arch: null, gaya: 'lama' });
  DUA.forEach(([s, sd]) => {
    // spatbor menyambung: tiga busur
    [-1.52, 0, 1.52].forEach((y, i) => K.add(`spatbor_${sd}${i}`, prismaX(pita(cr([[y - .68, .62], [y - .62, .95], [y - .34, 1.2], [y, 1.25], [y + .34, 1.2], [y + .62, .95], [y + .68, .62]], 3), .03), s > 0 ? .74 : -1.24, s > 0 ? 1.24 : -.74), C));
    peti(K, `peti_${sd}`, s * 1.02, 2.15, 1.32, .34, .7, .26, C2); K.add(`tabir_${sd}`, silinder(.07, .8, s * 1.06, .02, 1.36, 'y', 12), C2);
    asap(K, `asap_${sd}`, s * .92, -1.0, 1.42, s, { jumlah: 6, r: .035, L: .16, ruang: .09 });
    H.pintu(`pintu${sd}`, s, [-.22, .5], [1.12, 1.52], C2, { engsel: 'depan' });
  });
  umum(K, H, C, C2, { lampu: [.62, 1.08, 'bulat', 1, -1.95], lampuBelakang: [.86, .98], sekel: [.35, .72, .68], antena: [[.62, 1.4, 1.8]] });
  H.tempel('visor', kotak(.62, .5, .2, 0, -1.52, 1.42), .03, C2); H.tempel('visor_celah', kotak(.44, .5, .06, 0, -1.52, 1.43), .036, KACA);
  [1.2, 1.5, 1.8, 2.1].forEach((y, i) => kisi(K, `kisi${i}`, 0, y, H.z(0, y) + .015, 1.25, .24, C2, { bilah: 4 }));
  knalpot(K, 'knalpot', [[1.02, 1.0, 1.42], [1.15, 1.1, 1.5]], .05, { peredam: [1.12, 1.5, 1.52, .7, .09, 'y'] });
  menaraSegi(K, { y: -.05, z: zR, h: .58, C, C2, cincin: .82, dasar: [.86, .95, .9, { hd: .62, cf: .42, hb: .62, cb: .42 }], atas: [.78, .78, .8, { hd: .62, cf: .38, hb: .62, cb: .4 }],
    senjata: { y: -.72, z: .3, maju: .2, ruas: [[.13, 0], [.12, .28], [.09, .32], [.07, 1.6], [.078, 1.62], [.078, 1.72]], kal: .076, mantel: { w: .72, h: .42, d: .3, b: .08 }, koaks: [-.24, .02], naik: .35 },
    palka: [[-.34, .42], [.34, .42]], bidikan: [[.34, -.3, .18, .2, .14, { mata: 1 }]], rakBelakang: [1.1, .28, .3, .08] });
  senapanMesin(K, 'r_menara_mg', -.34, -.1, zR + .92, { k: .75, tiang: .3 });
});
// Ciri: mesin di depan dengan kisi hidung besar, kotak pasukan tinggi di belakang, tiga roda sama jarak, kubah senapan kecil.
aset('panser-angkut-inggris-52', { nama: 'Panser angkut Inggris 1952', kelompok: DINGIN, acuan: 'FV603 Saracen', tahun: 1952, ukuran: [2.54, 4.8, 2.46] }, K => {
  const C = CAT('#657050'), C2 = CAT('#556042'), yd = -2.45, yb = 2.42, zR = 2.0;
  const H = lambung(K, C, { yd, yb, z0: .5, naik: .3, zh1: .8, zh2: 1.32, atas: [[-1.35, 1.48], [-.98, 1.92]], ya: -.85, zR, ekorZ: 1.85, xb: .5, xs: .74, zs: .72, xw: 1.0, zw: 1.18, xr: .82, xn: .56, yn: 1.3, ys: [-1.52, 0, 1.52], R: .56, Wd: .3, rx: 1.02, arch: null, gaya: 'lama' });
  DUA.forEach(([s, sd]) => {
    [-1.52, 0, 1.52].forEach((y, i) => K.add(`spatbor_${sd}${i}`, prismaX(pita(cr([[y - .68, .62], [y - .62, .95], [y - .34, 1.2], [y, 1.25], [y + .34, 1.2], [y + .62, .95], [y + .68, .62]], 3), .03), s > 0 ? .74 : -1.24, s > 0 ? 1.24 : -.74), C));
    peti(K, `peti_${sd}`, s * 1.05, .76, 1.36, .3, 1.1, .24, C2);
    [-.35, .55, 1.4].forEach((y, i) => { H.pelat(`intip_${sd}${i}`, s, [y - .2, y + .2], [1.6, 1.82], .03, C2, .04); K.add(`tembak_${sd}${i}`, silinder(.05, .05, s * (H.x(y, 1.7) + .03), y, 1.7, 'x', 12), HITAM); });
    asap(K, `asap_${sd}`, s * .98, -1.75, 1.32, s, { jumlah: 3, r: .035, L: .16 });
    kisi(K, `kisi_${sd}`, s * (H.x(-1.7, 1.2) + .02), -1.75, 1.18, .8, .24, C2, { bidang: 'samping', s, bilah: 5 });
  });
  kisi(K, 'kisi_hidung', 0, H.y(1.08, -1) - .015, 1.08, .8, .42, C2, { bidang: 'depan', bilah: 7 });
  [-1.95, -1.6].forEach((y, i) => kisi(K, `kisi_atas${i}`, 0, y, H.z(0, y) + .02, .8, .28, C2, { bilah: 4 }));
  umum(K, H, C, C2, { lampu: [.72, 1.22, 'bulat', 1, -2.2], lampuBelakang: [.88, 1.1], sekel: [.35, .72, .68], antena: [[.6, 2.1, 1.8]] });
  H.tempel('visor', kotak(.7, .7, .26, 0, -1.15, 1.72), .03, C2); H.tempel('visor_celah', kotak(.5, .7, .09, 0, -1.15, 1.74), .036, KACA);
  H.belakang('pintubl', [-.62, -.02], [.72, 1.86], C2, { engsel: 'kiri' }); H.belakang('pintubr', [.02, .62], [.72, 1.86], C2, { engsel: 'kanan' });
  menaraSegi(K, { y: .05, z: zR, h: .38, C, C2, cincin: .55, dasar: [.6, .6, .56, { hd: .6, cf: .3, hb: .7, cb: .25 }], atas: [.5, .46, .48, { hd: .6, cf: .25, hb: .7, cb: .22 }],
    senjata: { y: -.42, z: .2, maju: .16, ruas: [[.045, 0], [.045, .4], [.03, .42], [.024, .75], [.032, .76], [.032, .84]], kal: .012, mantel: { w: .3, h: .24, d: .2 }, bahan: SENJATA, naik: .7 }, palka: [[0, .28, { p: .46 }]] });
  tutup(K, 'palkap', [0, 1.55, zR], { p: .6, a: .7, cat: C2 });
});
// Ciri: enam roda besar rapat tanpa spatbor, badan rendah seperti tank ringan, menara lebar pendek, laras 105 mm sangat panjang.
aset('panser-meriam-prancis-81', { nama: 'Panser meriam 105 mm Prancis', kelompok: TEMPUR, acuan: 'AMX-10 RC', tahun: 1981, ukuran: [2.95, 9.15, 2.6] }, K => {
  const C = W.nato, C2 = W.nato2, lr = pitaLoreng('nato', [-3.3, 3.3]), yd = -3.12, yb = 3.12, zR = 1.62;
  const H = lambung(K, C, { yd, yb, z0: .46, naik: .7, zh1: .92, zh2: 1.04, ya: -1.5, zR, ekorZ: 1.45, xb: .66, xs: .92, zs: .8, xw: 1.36, zw: 1.18, zw2: 1.32, xr: 1.18, xn: 1.05, yn: .9, ys: [-1.6, 0, 1.6], R: .58, Wd: .36, rx: 1.24, arch: null, loreng: lr });
  umum(K, H, C, C2, { lampu: [.95, 1.12, 'jaga', 1, yd + .2], lampuBelakang: [1.12, 1.3], sekel: [.5, .8, .76], periskop: [-.5, -1.38], kisi: [[-.45, 2.35, .8, .9], [.45, 2.35, .8, .9]] });
  H.tempel('papan_ombak', kotak(1.7, .8, 3, 0, -2.45, 1.4), .035, C2);
  DUA.forEach(([s, sd]) => { H.pelat(`pelat_${sd}`, s, [-1.95, 2.9], [1.2, 1.31], .04, C2, 0); K.add(`lidah_${sd}`, kotak(.4, .02, .5, s * 1.2, 2.7, .95), KARET); peti(K, `peti_${sd}`, s * 1.24, 2.4, 1.42, .2, 1.0, .22, C2); baling(K, `air${sd}`, s * .85, yb, .75, .2); });
  tutup(K, 'palkas', [-.5, -.82, zR], { p: .5, a: .54, cat: C2 });
  menaraSegi(K, { y: .3, z: zR, h: .68, C, C2, cincin: .95, loreng: lr, dasar: [1.2, 1.2, 1.45, { hd: .5, cf: .7, hb: .75, cb: .45 }], atas: [.95, .85, 1.3, { hd: .55, cf: .45, hb: .78, cb: .4 }],
    senjata: { y: -.85, z: .34, maju: .4, ...meriamTank(.105, 4.45, { evak: .5, rem: true }), mantel: { w: .62, h: .46, d: .5, gaya: 'baji' }, koaks: [.26, 0] },
    palka: [[-.46, .3], [.46, .3]], bidikan: [[.55, -.42, .32, .36, .26], [-.5, -.3, .2, .24, .2, { mata: 1 }]], asapan: [1.08, .5, .3, { jumlah: 2, r: .05 }], rakBelakang: [1.7, .36, .4, .08], antenaDi: [[-.7, 1.15, 1.6], [.7, 1.15, 1.6]] });
});
// Ciri: badan tinggi panjang, kaca depan besar tiga bidang untuk sopir di tengah, menara 20 mm tepat di belakangnya, dua gandar belakang rapat.
aset('panser-tempur-afrika-76', { nama: 'Panser tempur infanteri Afrika', kelompok: DINGIN, acuan: 'Ratel 20', tahun: 1976, ukuran: [2.52, 7.21, 2.92] }, K => {
  const C = CAT('#a38c62'), C2 = CAT('#8e7a55'), yd = -3.6, yb = 3.6, zR = 2.1;
  const H = lambung(K, C, { yd, yb, z0: .6, naik: .6, zh1: 1.06, zh2: 1.24, atas: [[-2.75, 1.46], [-2.42, 1.98]], ya: -2.25, zR, ekorZ: 1.95, xb: .6, xs: .92, zs: 1.02, xw: 1.22, zw: 1.3, zw2: 1.5, xr: 1.02, xn: .8, yn: 1.0, ys: [-2.32, .62, 2.0], R: .62, Wd: .36, rx: 1.02, C2, arch: { gaya: 'trapesium', rd: .62, rb: .62 },
    jadi: { rongga: kotak(9, 1.3, 1.7, 0, -2.0, 1.6), tebal: .055 }, kaca: J => J.depan(segi(-.42, .42, 1.55, 1.94), -2.0).samping([[-2.42, 1.58], [-1.95, 1.58], [-1.95, 1.9], [-2.32, 1.9]]) });
  isiKabin(K, { jok: [[0, -1.95, .96, 'sopir']], lantai: .77, setir: [0, -2.31, 1.34], dasbor: { y: -2.48, z: 1.34, w: 1.2 } });
  umum(K, H, C, C2, { lampu: [.72, 1.3, 'jaga', 1, yd + .14], lampuBelakang: [1.04, 1.7], sekel: [.45, .95, .9], spion: [-2.5, 1.66], antena: [[-.8, 3.1, 2], [.8, 3.1, 2]], las: [-1.1, 1.3, 2.6], alat: [-1, 1.4, 1.8] });
  H.tempel('kap', kotak(1.3, .6, 2, 0, -3.1, 1.5), .028, C2); K.add('bemper', kotak(2.2, .14, .24, 0, yd - .02, .92, .04), C2);
  DUA.forEach(([s, sd]) => {
    H.pintu(`pintu${sd}`, s, [-1.05, -.3], [1.06, 1.98], C2, { engsel: 'belakang' });
    [.2, 1.0, 1.8, 2.6].forEach((y, i) => { H.pelat(`intip_${sd}${i}`, s, [y - .22, y + .22], [1.68, 1.9], .025, C2, .03); H.tempel(`intip_kaca_${sd}${i}`, kotak(3, .28, .1, s * 1.7, y, 1.82), .032, KACA); K.add(`tembak_${sd}${i}`, silinder(.045, .05, s * (H.x(y, 1.6) + .01), y, 1.6, 'x', 12), HITAM); });
  });
  H.belakang('pintub', [.15, .85], [.85, 1.9], C2, { engsel: 'kanan' }); kisi(K, 'kisi_belakang', -.42, H.y(1.6) + .02, 1.6, .7, .5, C2, { bidang: 'belakang' });
  [[-.45, .6], [.45, .6], [-.45, 1.8], [.45, 1.8]].forEach(([x, y], i) => tutup(K, `palka${'abcd'[i]}`, [x, y, zR], { p: .41, a: .5, arah: x < 0 ? 'kiri' : 'kanan', cat: C2 }));
  menaraSegi(K, { y: -1.05, z: zR, h: .58, C, C2, cincin: .66, dasar: [.72, .8, .72, { hd: .55, cf: .42, hb: .65, cb: .32 }], atas: [.5, .46, .56, { hd: .6, cf: .28, hb: .7, cb: .25 }],
    senjata: { y: -.56, z: .28, maju: .2, ruas: LARAS.otomatis(.019, 1.7), kal: .02, mantel: { w: .42, h: .32, d: .3 }, koaks: [.15, .0], bahan: SENJATA, naik: .7 }, palka: [[-.24, .3, { p: .46 }], [.26, .3, { p: .4 }]], asapan: [.66, .12, .2, { jumlah: 2 }], bidikan: [[.26, -.22, .2, .22, .18, { mata: 1 }]] });
});
// Ciri: mungil bersisi miring, empat roda di sudut, menara bundar dua orang dengan meriam 90 mm yang kelihatan terlalu besar, ban serep di belakang.
aset('panser-ringan-prancis-61', { nama: 'Panser ringan meriam 90 mm', kelompok: DINGIN, acuan: 'Panhard AML-90', tahun: 1961, ukuran: [1.97, 5.11, 2.07] }, K => {
  const C = CAT('#75785a'), C2 = CAT('#64674b'), yd = -1.86, yb = 1.9, zR = 1.38;
  const H = lambung(K, C, { yd, yb, z0: .42, naik: .4, zh1: .72, zh2: .84, ya: -.95, atas: [[-1.3, 1.16]], zR, belakangAtas: [[.75, 1.38]], ekorZ: .95, ekorD: .25, xb: .46, xs: .66, zs: .62, xw: .95, zw: .98, xr: .64, xn: .42, yn: .9, ys: [-1.24, 1.24], R: .47, Wd: .28, rx: .82, arch: { gaya: 'bundar' }, gaya: 'lama' });
  umum(K, H, C, C2, { lampu: [.5, .92, 'jaga', .85, yd + .16], lampuBelakang: [.78, .85], sekel: [.3, .66, .6], antena: [[.5, .95, 1.7]], kisi: [[0, 1.3, .7, .6]] });
  H.tempel('visor', kotak(.5, .5, .2, 0, -1.15, 1.2), .028, C2); H.tempel('visor_kaca', kotak(.36, .5, .08, 0, -1.15, 1.21), .034, KACA);
  DUA.forEach(([s, sd]) => { H.pintu(`pintu${sd}`, s, [-.46, .22], [.66, 1.24], C2, { engsel: 'depan' }); H.pelat(`kotak_${sd}`, s, [.32, .72], [.75, 1.15], .1, C2, .05); jeriken(K, `jeriken_${sd}`, s * .52, 1.98, .75, C2, 90); });
  K.add('serep', `${bubut([[.26, -.12], [.4, -.13], [.45, -.08], [.45, .08], [.4, .13], [.26, .12], [.26, -.12]], 24)} | rot(90,0,0) | move(0,2.02,.98)`, KARET);
  K.temp('ml', `${loftZ([[zR + .02, telur(.82, .85, .95, 2.4, 0)], [zR + .26, telur(.86, .92, 1.0, 2.4, 0)], [zR + .5, telur(.7, .72, .82, 2.3, 0)], [zR + .6, telur(.5, .5, .6, 2.2, .02)]])}`);
  K.add('r_menara_kulit', '_ml', C); K.add('r_menara_cincin', silinder(.68, .06, 0, 0, zR + .01, 'z', 30), HITAM); K.poros('menara', 0, 0, zR, ['y', -3.14, 3.14]);
  meriam(K, { y: -.7, z: zR + .3, maju: .22, ruas: [[.1, 0], [.095, .3], [.075, .33], [.06, 1.9], [.085, 1.92], [.09, 2.02], [.06, 2.04], [.06, 2.12], [.09, 2.14], [.09, 2.28]], kal: .09, cat: C, cat2: C2, mantel: { w: .52, h: .4, d: .34, b: .08 }, koaks: [-.18, 0], naik: .26 });
  [[-.3, .36], [.3, .36]].forEach(([x, y], i) => tutup(K, `palkam${'ab'[i]}`, [x, y, zR + .565], { bundar: true, p: .46, a: .34, cat: C2, anak: 'menara' }));
  DUA.forEach(([s, sd]) => asap(K, `asap_${sd}`, s * .78, .42, zR + .28, s, { jumlah: 2, awalan: 'r_menara_', cat: C2 }));
  bidik(K, 'bidik', .3, -.38, zR + .5, .18, .2, .16, C2, { mata: 1 }); peti(K, 'r_menara_kotak', 0, .98, zR + .28, .7, .2, .26, C2, { kunci: false });
});
// Ciri: badan simetris depan-belakang, empat roda tengah dari baja berusuk yang bisa diangkat, menara ayun rendah dengan laras panjang.
aset('panser-intai-prancis-51', { nama: 'Panser intai delapan roda Prancis', kelompok: DINGIN, acuan: 'Panhard EBR', tahun: 1951, ukuran: [2.42, 6.15, 2.32] }, K => {
  const C = CAT('#6f7a55'), C2 = CAT('#5e6847'), yd = -2.78, yb = 2.78, zR = 1.4;
  const H = lambung(K, C, { yd, yb, z0: .45, naik: .35, zh1: .72, zh2: .86, atas: [[-1.7, 1.2]], ya: -1.35, zR, belakangAtas: [[1.35, 1.4], [1.7, 1.2]], ekorZ: .9, ekorD: .001, ekorB: .35, xb: .5, xs: .66, zs: .62, xw: .98, zw: .98, xr: .66, xn: .42, yn: 1.3, ye: 1.3, xe: .42, ys: [-2.0, 2.0], R: .54, Wd: .26, rx: 1.06, arch: null, suspensi: 'daun', gaya: 'lama' });
  // empat roda tengah baja bergigi
  DUA.forEach(([s, sd]) => {
    [-.62, .62].forEach((y, i) => {
      const n = `w${i}${sd}`, x = s * 1.06, z = .58, R = .48;
      K.add(`r_${n}_pelek`, bubutX([[0, -.1], [R * .8, -.1], [R * .84, -.13], [R, -.13], [R, .13], [R * .84, .13], [R * .8, .02], [R * .4, .05], [R * .3, .12], [0, .12]], s, x, y, z, 26), C2);
      K.ulang(`r_${n}_rusuk`, kotak(.28, .05, .05, 0, 0, 0, 0), lingkar(18, R + .012, (a, b) => [x, y + a, z + b]), BESI, lingkar(18, 1, (a, b, t) => [(t * 180) / Math.PI, 0, 0]));
    });
    K.add(`spatbor_${sd}`, `${prismaX(pita(cr([[-2.62, .62], [-2.5, 1.0], [-2.2, 1.18], [-1.7, 1.2], [1.7, 1.2], [2.2, 1.18], [2.5, 1.0], [2.62, .62]], 3), .025), s > 0 ? .8 : -1.21, s > 0 ? 1.21 : -.8)}`, C);
    peti(K, `peti_${sd}`, s * 1.02, 0, 1.33, .3, 1.5, .22, C2);
    [-1, 1].forEach((a, i) => { lampuBulat(K, `lampu_${sd}${i}`, s * .5, a < 0 ? -2.5 : 2.5, 1.02, .08, C2); });
  });
  sekel(K, 'sekel_a', 0, yd + .02, .72, -1); sekel(K, 'sekel_b', 0, yb - .02, .72, 1);
  [-1, 1].forEach((a, i) => { H.tempel(`visor${i}`, kotak(.6, .3, 1, 0, a * 1.55, 1.2), .03, C2); tutup(K, i ? 'palkab' : 'palkad', [0, a < 0 ? -.95 : .95, zR], { p: .42, a: .5, arah: a < 0 ? 'belakang' : 'depan', cat: C2 }); });
  kisi(K, 'kisi', 0, -1.55, H.z(0, -1.55) + .04, .4, .1, C2, { bilah: 2 });
  // menara ayun: ring bawah + kepala mengikuti laras
  const z = zR;
  K.add('r_menara_mangkuk', `${loftZ([[z, telur(.72, .72, .72, 2)], [z + .2, telur(.84, .7, .8, 2.2)], [z + .3, telur(.8, .62, .74, 2.2)]])}`, C2); K.add('r_menara_cincin', silinder(.76, .05, 0, 0, z, 'z', 30), HITAM); K.poros('menara', 0, 0, z, ['y', -3.14, 3.14]);
  K.add('r_laras_kepala', `${loftZ([[z + .22, denahMenara(.66, 1.0, 1.0, { hd: .45, cf: .5, hb: .85, cb: .15 }).flatMap(q => [q])], [z + .5, denahMenara(.74, 1.1, 1.15, { hd: .42, cf: .6, hb: .85, cb: .15 })], [z + .82, denahMenara(.5, .5, 1.0, { hd: .55, cf: .35, hb: .85, cb: .15 })]].map(([zz, p]) => [zz, cermin(p)]))} | bevel(sharp,0.02)`, C);
  meriam(K, { y: 0, z: z + .48, maju: 1.0, ruas: [[.13, 0], [.12, .25], [.085, .3], [.06, 2.05], [.085, 2.08], [.085, 2.26], [.07, 2.3]], kal: .075, cat: C, naik: .26, turun: .17 });
  [[-.24, .35], [.24, .35]].forEach(([x, y], i) => K.add(`r_laras_palka${i}`, silinder(.21, .05, x, y, z + .84, 'z', 20), C2));
  DUA.forEach(([s, sd]) => asap(K, `asap_${sd}`, s * .72, .3, z + .55, s, { jumlah: 2, awalan: 'r_laras_', cat: C2 }));
  antena(K, 'antena', .55, 1.2, zR - .02, 1.7);
});
// Ciri: hidung perahu landai, badan membesar ke belakang, menara kerucut kecil di tengah, tutup jendela depan ganda, corong air tunggal.
aset('kendaraan-intai-soviet-62', { nama: 'Kendaraan intai amfibi Soviet', kelompok: INTAI, acuan: 'BRDM-2', tahun: 1962, ukuran: [2.35, 5.75, 2.31] }, K => {
  const C = W.soviet, C2 = W.soviet2, yd = -2.87, yb = 2.87, zR = 1.86;
  const H = lambung(K, C, { yd, yb, z0: .45, naik: .9, zh1: 1.02, zh2: 1.18, atas: [[-1.75, 1.46], [-1.4, 1.8]], ya: -1.2, zR, belakangAtas: [[.75, 1.86], [1.0, 1.7]], ekorZ: 1.5, ekorB: .35, xb: .55, xs: .82, zs: .9, xw: 1.12, zw: 1.2, xr: .8, xn: .74, yn: 1.0, ys: [-1.58, 1.52], R: .59, Wd: .33, rx: .97, suspensi: 'daun', gaya: 'lama', C2, jendela: { kacaDepan: DUA.map(([s]) => [s * .36, .4, 1.64, .16, -1.6]) } });
  BTR.menaraKecil(K, C, C2);
  // geser menara kecil keluarga BTR ke pusat kendaraan ini
  const dy = .72, dz = zR - 1.97;
  K.isi.forEach(q => { if (q.nama && /^r_(menara|laras)_/.test(q.nama)) q.bentuk += ` | move(0,${f(dy)},${f(dz)})`; });
  K.poros('menara', 0, -.62 + dy, zR, ['y', -3.14, 3.14]); K.poros('laras', 0, -1.12 + dy, zR + .22, ['x', -1, .12], 'menara');
  umum(K, H, C, C2, { lampu: [.72, 1.3, 'jaga', 1, yd + .2], lampuBelakang: [.95, 1.4], sekel: [.42, .95, .88], antena: [[-.65, .55, 1.8]], kisi: [[-.4, 1.5, .6, .8], [.4, 1.5, .6, .8]], las: [-1.05, .62], alat: [1, .5, 1.5] });
  DUA.forEach(([s, sd]) => {
    K.add(`tudung_${sd}`, `${kotak(.5, .3, .025, s * .36, -1.42, 1.93, .008, [-12, 0, 0])} | add(${pipa([[s * .36, -1.32, 1.8], [s * .36, -1.42, 1.93]], .012)})`, C2);
    [-.55, -.2, .15].forEach((y, i) => K.add(`periskop_${sd}${i}`, kotak(.06, .16, .08, s * (H.x(y, 1.72) - .01), y, 1.74, .01), KACA));
    K.add(`tembak_${sd}`, `${silinder(.08, .06, s * (H.x(.35, 1.5) + .01), .35, 1.5, 'x', 14)}`, C2); tutup(K, `palka${sd}`, [s * .38, -.62, zR], { p: .46, a: .5, cat: C2 });
    knalpot(K, `knalpot_${sd}`, [[s * .85, 1.0, 1.62], [s * 1.0, 1.1, 1.62]], .045, { peredam: [s * 1.0, 1.6, 1.56, .8, .1, 'y'] });
    H.pelat(`perut_${sd}`, s, [-.85, .75], [1.22, 1.28], .04, C2, 0);
  });
  H.tempel('papan_ombak', kotak(1.3, .7, 3, 0, -2.3, 1.6), .035, C2); baling(K, 'air', 0, yb - .18, .95, .24);
});
aset('panser-angkut-60', { nama: 'Panser angkut roda delapan 1960', kelompok: DINGIN, acuan: 'BTR-60PB', tahun: 1960, ukuran: [2.83, 7.56, 2.31] }, K => {
  const C = CAT('#69714c'), C2 = CAT('#5a6240'), yd = -3.78, yb = 3.78, zR = 1.9;
  const H = lambung(K, C, { yd, yb, z0: .48, naik: .75, zh1: 1.0, zh2: 1.2, atas: [[-2.75, 1.56], [-2.4, 1.84]], ya: -2.2, zR, belakangAtas: [[2.0, 1.9]], ekorZ: 1.5, ekorD: .1, ekorB: .3, xb: .68, xs: .92, zs: 1.1, xw: 1.38, zw: 1.2, zw2: 1.32, xr: 1.0, xn: .8, yn: 1.4, ys: [-2.2, -.85, .68, 2.03], R: .55, Wd: .33, rx: 1.18, arch: null, gaya: 'lama', iris: [[[1.2, -2.6, 1.5], [.72, -.42, .5]]], C2, jendela: { kacaDepan: DUA.map(([s]) => [s * .42, .38, 1.7, .14, -2.58]) } });
  BTR.menaraKecil(K, C, C2);
  K.isi.forEach(q => { if (q.nama && /^r_(menara|laras)_/.test(q.nama)) q.bentuk += ' | move(0,-0.42,-0.07)'; });
  K.poros('menara', 0, -1.04, zR, ['y', -3.14, 3.14]); K.poros('laras', 0, -1.54, zR + .22, ['x', -1, .12], 'menara');
  umum(K, H, C, C2, { lampu: [.8, 1.36, 'jaga', 1, yd + .3], lampuBelakang: [1.08, 1.36], sekel: [.5, .92, .86], antena: [[-.8, .3, 1.9]], kisi: [[-.42, 2.45, .7, .8], [.42, 2.45, .7, .8]], las: [-1.95, .25, 1.75], alat: [1, .9, 1.55] });
  DUA.forEach(([s, sd]) => {
    K.add(`tudung_${sd}`, `${kotak(.48, .28, .025, s * .42, -2.42, 1.96, .008, [-12, 0, 0])}`, C2);
    H.pintu(`pintu${sd}`, s, [-.42, .22], [1.36, 1.82], C2, { engsel: 'depan' });
    [-1.5, .75, 1.45].forEach((y, i) => K.add(`tembak_${sd}${i}`, `${silinder(.08, .06, s * (H.x(y, 1.6) + .01), y, 1.6, 'x', 14)}`, C2));
    H.pelat(`lengkung_${sd}`, s, [-3.0, 3.1], [1.2, 1.28], .05, C2, 0);
    knalpot(K, `knalpot_${sd}`, [[s * .9, 2.1, 1.72], [s * 1.12, 2.2, 1.7]], .05, { peredam: [s * 1.14, 2.8, 1.62, 1.0, .11, 'y'] });
    tutup(K, `palka${sd}`, [s * .42, -1.72, zR], { p: .42, a: .5, cat: C2 }); tutup(K, `palkab${sd}`, [s * .42, .95, zR], { p: .6, a: .6, arah: s > 0 ? 'kanan' : 'kiri', cat: C2 });
  });
  H.tempel('papan_ombak', kotak(1.8, .75, 3, 0, -3.25, 1.4), .035, C2); baling(K, 'air', 0, yb - .1, .98, .26);
});


/* ---------- MOBIL LAPIS BAJA LAMA (1914–1952) ---------- */
/** spatbor lengkung di atas roda: busur a0..a1 derajat (0 = belakang, 90 = atas, 180 = depan), dari x0 ke x1 (nilai mutlak) */
export function spatbor(K, n, s, y, z, r, [x0, x1], cat, { a0 = 10, a1 = 170, t = .025, ekor = null, muka = null } = {}) {
  const p = deret(a1, a0, 12).map(a => [y + r * Math.cos((a * Math.PI) / 180), z + r * Math.sin((a * Math.PI) / 180)]);
  if (muka) p.unshift(muka); if (ekor) p.push(...ekor);
  K.add(n, prismaX(pita(p, t), s > 0 ? x0 : -x1, s > 0 ? x1 : -x0), cat);
  K.add(`${n}_bibir`, pipa(p.map(([a, b]) => [s * x1, a, b]), .014), cat);
}
// senapan mesin berpendingin air (selubung gemuk) sebagai part laras
const maxim = (L = .75) => [[.05, 0], [.055, .02], [.055, L], [.03, L + .01], [.02, L + .02], [.03, L + .1]];
// Ciri: kap mesin baja panjang dengan pintu radiator, menara silinder bertepi miring, roda berjari-jari, geladak kayu berpeti di belakang.
aset('mobil-lapis-baja-14', { nama: 'Mobil lapis baja Inggris 1914', kelompok: PD2, acuan: 'Rolls-Royce Armoured Car', tahun: 1914, ukuran: [1.93, 4.93, 2.54] }, K => {
  const C = CAT('#77776a'), C2 = CAT('#66675b'), R = .42;
  const H = new Badan(K, 'H', { sisi: [[-1.98, .62], [-2.02, 1.22], [-.95, 1.36], [-.72, 1.7], [.82, 1.7], [1.0, 1.42], [1.0, .62]], tampang: [[.42, .62], [.6, .86], [.66, 1.35], [.54, 1.702]], denah: [[.3, -2.02], [.42, -.95], [.72, -.45], [.72, .6], [.6, 1.0]] });
  H.jadi('lambung', C);
  K.add('rangka', gabung(DUA.map(([s]) => kotak(.08, 4.5, .13, s * .36, .05, .56))), HITAM);
  [-1.55, 1.42].forEach((y, i) => DUA.forEach(([s, sd]) => { roda(K, (i ? 'r' : 'f') + sd, s, s * (i ? .76 : .74), y, R, i ? .26 : .13, { cat: C2, gaya: 'jari', pr: .74, jari: 12, kembang: false }); }));
  K.ulang('gandar', silinder(.05, 1.3, 0, 0, 0, 'x', 12), [[0, -1.55, R], [0, 1.42, R]], HITAM);
  K.ulang('per', prismaX(pita([[-.5, .12], [-.25, .03], [0, 0], [.25, .03], [.5, .12]], .04), -.04, .04), [[-.44, -1.55, .48], [.44, -1.55, .48], [-.44, 1.42, .48], [.44, 1.42, .48]], BESI);
  // pintu radiator dua daun terbuka sedikit + kisi
  kisi(K, 'radiator', 0, -2.035, .94, .46, .5, C2, { bidang: 'depan', bilah: 7 });
  DUA.forEach(([s, sd]) => {
    K.add(`daun_radiator_${sd}`, `${kotak(.26, .025, .56, 0, 0, 0, .006)} | rot(0,0,${f(s * 58)}) | move(${f(s * .335)},-2.13,.94)`, C);
    spatbor(K, `spatbor_depan_${sd}`, s, -1.55, R, .54, [.6, .95], C2, { a0: 25, a1: 165, ekor: [[-.85, .52], [-.6, .5]] });
    spatbor(K, `spatbor_belakang_${sd}`, s, 1.42, R, .54, [.58, .95], C2, { a0: 0, a1: 150 });
    K.add(`injakan_${sd}`, kotak(.3, 1.5, .035, s * .8, .15, .5, .008), KAYU);
    peti(K, `peti_${sd}`, s * .82, .25, .64, .24, .85, .22, KAYU);
    lampuBulat(K, `lampu_${sd}`, s * .56, -1.92, 1.02, .1, C2, { kaki: .12 });
    H.pintu(`pintu${sd}`, s, [-.42, .3], [.88, 1.52], C2, { engsel: 'depan' });
    H.pelat(`kap_garis_${sd}`, s, [-1.8, -1.05], [.8, 1.16], .014, C2, .03);
    K.ulang(`kap_kisi_${sd}`, kotak(.03, .035, .22), deret(-1.7, -1.15, 7).map(y => [s * (H.x(y, 1.0) + .012), y, .98]), HITAM);
  });
  H.tempel('celah_l', kotak(.32, .6, .07, -.24, -.85, 1.54), .02, C2); H.tempel('celah_r', kotak(.32, .6, .07, .24, -.85, 1.54), .02, C2);
  H.tempel('celah_l2', kotak(.24, .6, .025, -.24, -.85, 1.54), .026, HITAM); H.tempel('celah_r2', kotak(.24, .6, .025, .24, -.85, 1.54), .026, HITAM);
  // geladak kayu
  K.add('geladak', `${kotak(1.3, 1.42, .06, 0, 1.72, .98)}`, KAYU); K.ulang('geladak_bibir', kotak(.04, 1.42, .16), [[-.63, 1.72, 1.06], [.63, 1.72, 1.06]], KAYU);
  K.add('geladak_papan', gabung(deret(-.5, .5, 6).map(x => kotak(.014, 1.4, .012, x, 1.72, 1.012))), HITAM);
  K.taruh('muatan', [-.32, 1.5, 1.01], 0, petiPeluru(false)); K.taruh('muatan', [-.02, 1.5, 1.01], 0, petiPeluru(false)); K.taruh('muatan', [-.18, 1.95, 1.01], 90, petiPeluru(false));
  gulungan(K, 'terpal', .28, 2.02, 1.14, .5, .12, KANVAS); jeriken(K, 'jeriken', .38, 1.45, 1.01, C2);
  // menara silinder bertepi miring
  K.add('r_menara_kulit', `${bubut([[0, 1.7], [.72, 1.7], [.72, 2.1], [.52, 2.46], [0, 2.46]], 30)} | move(0,.08,0)`, C);
  K.add('r_menara_gelang', `${bubut([[.71, 1.72], [.745, 1.72], [.745, 1.8], [.71, 1.8], [.71, 1.72]], 30)} | move(0,.08,0)`, C2);
  K.ulang('r_menara_paku', silinder(.016, .02, 0, 0, 0, 'x', 6), lingkar(18, .722, (a, b) => [a, b + .08, 2.04]), BESI, lingkar(18, 1, (a, b, t) => [0, 0, (t * 180) / Math.PI]));
  tutup(K, 'palka', [0, .4, 2.455], { bundar: true, p: .56, a: .42, cat: C2, anak: 'menara' });
  K.poros('menara', 0, .08, 1.7, ['y', -3.14, 3.14]);
  meriam(K, { y: -.52, z: 1.96, maju: .1, ruas: maxim(.62), kal: .012, cat: C, cat2: C2, bahan: SENJATA, mantel: { w: .34, h: .3, d: .24, b: .04 }, naik: .4 });
  K.add('serep_ban', `${bubut([[.3, -.07], [.4, -.07], [.42, 0], [.4, .07], [.3, .07], [.3, -.07]], 24)} | rot(0,90,0) | move(0,0,0) | rot(90,0,0) | rot(0,0,90) | move(0,2.5,.98)`, KARET);
  knalpot(K, 'knalpot', [[.3, -.6, .5], [.34, 1.0, .42], [.34, 2.35, .42]], .035);
});
// Ciri: kap truk berhidung miring, kabin menyatu, dua gandar belakang di bawah menara bermeriam 45 mm, ban serep berputar di sisi.
aset('mobil-lapis-baja-soviet-38', { nama: 'Mobil lapis baja roda enam Soviet', kelompok: PD2, acuan: 'BA-10', tahun: 1938, ukuran: [2.07, 4.66, 2.21] }, K => {
  const C = W.soviet, C2 = W.soviet2, R = .42;
  const H = new Badan(K, 'H', { sisi: [[-1.95, .58], [-2.12, 1.05], [-1.05, 1.24], [-.85, 1.66], [.02, 1.68], [.14, 1.5], [1.95, 1.5], [2.28, 1.02], [2.05, .6]], tampang: [[.46, .58], [.64, .85], [.72, 1.25], [.58, 1.682]], denah: [[.34, -2.12], [.5, -1.05], [.74, -.7], [.74, 1.7], [.62, 2.28]] });
  H.jadi('lambung', C);
  K.add('rangka', gabung(DUA.map(([s]) => kotak(.08, 4.0, .14, s * .36, .05, .54))), HITAM);
  semuaRoda(K, { x: .84, ys: [-1.62, .92, 1.8], R, Wd: .24, cat: C2, gaya: 'lama', suspensi: 'daun', pr: .62 });
  kisi(K, 'radiator', 0, H.y(.86, -1) - .02, .84, .46, .4, C2, { bidang: 'depan', bilah: 6 });
  DUA.forEach(([s, sd]) => {
    spatbor(K, `spatbor_depan_${sd}`, s, -1.62, R, .53, [.58, 1.02], C, { a0: 30, a1: 170, ekor: [[-.92, .56], [-.7, .52]] });
    K.add(`spatbor_belakang_${sd}`, prismaX(pita([[.32, .5], [.5, .84], [.75, .97], [1.97, .97], [2.22, .84], [2.33, .55]], .025), s > 0 ? .68 : -1.02, s > 0 ? 1.02 : -.68), C);
    K.add(`injakan_${sd}`, kotak(.28, 1.05, .035, s * .85, -.2, .52, .008), C2);
    // ban serep bebas berputar (membantu melewati gundukan)
    roda(K, `serep_${sd}`, s, s * .92, -.18, .38, .2, { cat: C2, gaya: 'lama', part: false, z: .78 });
    K.add(`serep_poros_${sd}`, silinder(.05, .3, s * .8, -.18, .78, 'x', 12), BESI);
    lampuBulat(K, `lampu_${sd}`, s * .5, -2.12, 1.14, .09, C2, { kaki: .12 }); lampuBelakang(K, `lampu_belakang_${sd}`, s * .5, 2.2, .82);
    H.pintu(`pintu${sd}`, s, [-.62, -.02], [.95, 1.56], C2, { engsel: 'depan' });
    K.ulang(`kap_kisi_${sd}`, kotak(.03, .035, .2), deret(-1.9, -1.2, 8).map(y => [s * (H.x(y, .98) + .012), y, .98]), HITAM);
    H.tempel(`celah_${sd}`, kotak(.3, .6, .09, s * .26, -.95, 1.46), .022, C2); H.tempel(`celah2_${sd}`, kotak(.2, .6, .025, s * .26, -.95, 1.46), .028, HITAM);
    H.tempel(`intip_${sd}`, kotak(3, .22, .07, s * 1.7, -.32, 1.34), .036, C2);
  });
  alatSamping(K, 'alat', 1, H.x(1.3, 1.2) + .03, 1.3, 1.2); kait(K, 'kait', -.3, 2.2, .72, 1); kait(K, 'kait_b', .3, 2.2, .72, 1);
  senapanMesin(K, 'mg_dummy', 0, 0, -9, {}); K.isi = K.isi.filter(q => !/^mg_dummy/.test(q.nama || ''));
  K.add('mg_bola', bola(.13, .1, .13, .34, -.98, 1.3, 16), C2); K.add('mg_lambung', bubutY([[0, 0], [.028, 0], [.028, .28], [.014, .3], [.014, .46], [0, .46]], .34, -1.04, 1.3, 10), SENJATA);
  menaraSegi(K, { y: .98, z: 1.5, h: .56, C, C2, cincin: .68, panel: null, dasar: [.66, .8, .82, { hd: .62, cf: .34, hb: .62, cb: .34 }], atas: [.56, .58, .7, { hd: .62, cf: .28, hb: .62, cb: .3 }],
    senjata: { y: -.62, z: .29, maju: .18, ruas: [[.07, 0], [.065, .3], [.045, .34], [.034, 1.62], [.04, 1.63], [.04, 1.7]], kal: .045, mantel: { w: .52, h: .34, d: .26, gaya: 'bulat' }, koaks: [.14, 0], naik: .35 },
    palka: [[-.24, .4, { p: .4, a: .36, bundar: false }], [.24, .4, { p: .4, a: .36, bundar: false }]], bidikan: [[.24, -.24, .14, .14, .14, { mata: 1 }]] });
  knalpot(K, 'knalpot', [[-.4, -.5, .44], [-.46, .4, .4], [-.5, 2.2, .46]], .035);
});
// Ciri: mungil, semua pelat miring seperti permata, menara buka kecil bersegi sepuluh, roda depan-belakang di luar badan.
aset('mobil-lapis-baja-soviet-42', { nama: 'Mobil lapis baja ringan Soviet', kelompok: PD2, acuan: 'BA-64', tahun: 1942, ukuran: [1.74, 3.66, 1.9] }, K => {
  const C = W.soviet, C2 = W.soviet2, R = .4;
  const H = new Badan(K, 'H', { sisi: [[-1.5, .5], [-1.76, .84], [-.62, 1.12], [-.28, 1.52], [.42, 1.52], [1.55, 1.1], [1.78, .8], [1.5, .5]], tampang: [[.34, .5], [.62, .98], [.38, 1.522]], denah: [[.3, -1.76], [.46, -1.0], [.62, -.5], [.62, .6], [.46, 1.05], [.34, 1.78]], iris: [[[.44, -.4, 1.4], [.5, -.55, .6]]] });
  H.jadi('lambung', C, { lubang: [silinder(.34, 1.1, 0, .08, 1.17)] });
  semuaRoda(K, { x: .74, ys: [-1.16, 1.16], R, Wd: .22, cat: C2, gaya: 'lama', suspensi: 'daun', pr: .62 });
  DUA.forEach(([s, sd]) => {
    [[-1.16, 'depan'], [1.16, 'belakang']].forEach(([y, n]) => spatbor(K, `spatbor_${n}_${sd}`, s, y, R, .5, [.5, .87], C2, { a0: 22, a1: 158 }));
    H.pintu(`pintu${sd}`, s, [-.36, .3], [.66, 1.18], C2, { engsel: 'depan' });
    lampuBelakang(K, `lampu_belakang_${sd}`, s * .28, 1.72, .92, { w: .07, h: .12 });
    H.tempel(`celah_${sd}`, kotak(.22, .5, .08, s * .15, -.45, 1.36), .02, C2); 
  });
  H.tempel('celah_kaca', kotak(.42, .5, .03, 0, -.45, 1.37), .027, HITAM);
  lampuBulat(K, 'lampu', -.3, -1.62, 1.06, .085, C2, { kaki: .1 });
  kisi(K, 'kisi', 0, 1.05, H.z(0, 1.05) + .02, .5, .5, C2, { bilah: 5 }); kait(K, 'kait', 0, -1.66, .66, -1); kait(K, 'kait_b', 0, 1.7, .66, 1);
  alatSamping(K, 'alat', 1, H.x(.65, .9) + .03, .65, .92);
  // menara terbuka bersegi: cangkang
  const p8 = (r, y0) => lingkar(8, r, (a, b) => [a, b + y0], Math.PI / 8);
  K.add('r_menara_kulit', `${loftZ([[1.53, p8(.46, .08)], [1.88, p8(.36, .08)]])} | cut(${loftZ([[1.5, p8(.44, .08)], [1.95, p8(.318, .08)]])})`, C);
  K.add('r_menara_cincin', `${bubut([[.36, 1.49], [.44, 1.49], [.44, 1.54], [.36, 1.54], [.36, 1.49]], 28)} | move(0,.08,0)`, HITAM);
  K.poros('menara', 0, .08, 1.52, ['y', -3.14, 3.14]);
  K.add('r_laras_badan', `${kotak(.08, .4, .1, 0, -.26, 1.82, .015)} | add(${silinder(.1, .05, 0, -.2, 1.89, 'z', 18)})`, SENJATA); K.add('r_laras_tabung', bubutY([[0, 0], [.024, 0], [.024, .28], [.014, .3], [.014, .42], [.024, .5], [0, .5]], 0, -.42, 1.82, 12), SENJATA);
  K.add('r_laras_garpu', `${pipa([[0, -.2, 1.76], [0, -.24, 1.6], [0, -.3, 1.56]], .022)}`, BESI); K.poros('laras', 0, -.24, 1.76, ['x', -.7, .12], 'menara');
  K.berdiri(0, .1, .62, 'penembak');
});
// Ciri: sisi berlekuk tajam di tengah (atas dan bawah sama-sama miring), menara buka bersegi sepuluh dengan tutup kawat, meriam 20 mm.
aset('mobil-lapis-baja-jerman-37', { nama: 'Mobil lapis baja ringan Jerman', kelompok: PD2, acuan: 'Sd.Kfz. 222', tahun: 1937, ukuran: [1.95, 4.8, 2.0] }, K => {
  const C = CAT('#5f6467'), C2 = CAT('#505558'), R = .47;
  const H = new Badan(K, 'H', { sisi: [[-1.7, .46], [-2.16, .86], [-1.02, 1.1], [-.72, 1.48], [.72, 1.48], [2.05, 1.16], [2.28, .84], [1.9, .46]], tampang: [[.46, .46], [.94, .96], [.56, 1.482]], denah: [[.36, -2.16], [.52, -1.35], [.94, -.62], [.94, .62], [.52, 1.4], [.42, 2.28]], iris: [[[.7, -.6, 1.3], [.5, -.42, .7]]] });
  H.jadi('lambung', C, { lubang: [silinder(.48, .7, 0, .1, 1.45), silinder(.56, .64, 0, .1, .98)] });
  semuaRoda(K, { x: .82, ys: [-1.4, 1.4], R, Wd: .24, cat: C2, gaya: 'lubang', suspensi: 'daun', pr: .58 });
  DUA.forEach(([s, sd]) => {
    [[-1.4, 'depan', 20, 165], [1.4, 'belakang', 8, 160]].forEach(([y, n, a0, a1]) => spatbor(K, `spatbor_${n}_${sd}`, s, y, R, .58, [.56, .975], C, { a0, a1 }));
    H.pintu(`pintu${sd}`, s, [-.42, .32], [.58, .92], C2, { engsel: 'depan', gagang: false }); H.pelat(`pintu_atas_${sd}`, s, [-.42, .32], [1.0, 1.36], .022, C2, .04);
    lampuBulat(K, `lampu_${sd}`, s * .74, -1.72, 1.2, .085, C2, { kaki: .12 }); lampuBelakang(K, `lampu_belakang_${sd}`, s * .78, 1.95, .92, { w: .07, h: .12 });
    H.tempel(`visor_${sd}`, kotak(.3, .7, .15, s * .22, -.9, 1.32), .03, C2); H.tempel(`visor_celah_${sd}`, kotak(.2, .7, .025, s * .22, -.9, 1.32), .036, HITAM);
    K.ulang(`tongkat_${sd}`, `${silinder(.008, .3, 0, 0, .15, 'z', 6)} | add(${bola(.024, .024, .024, 0, 0, .31, 10)})`, [[s * .93, -1.88, .96]], BESI);
    peti(K, `peti_${sd}`, s * .82, .92, 1.12, .2, .42, .24, C2);
  });
  kisi(K, 'kisi', 0, 1.42, H.z(0, 1.42) + .02, .62, .6, C2, { bilah: 7 });
  K.add('serep', `${bubut([[.27, -.11], [.43, -.12], [.47, -.07], [.47, .07], [.43, .12], [.27, .11], [.27, -.11]], 24)} | rot(90,0,0) | move(0,2.38,.98)`, KARET); K.add('serep_naf', bubutY([[0, 0], [.26, 0], [.24, .06], [0, .06]], 0, 2.45, .98, 18), C2);
  jeriken(K, 'jeriken', .22, -1.98, 1.02, C2, 90); jeriken(K, 'jeriken_b', -.22, -1.98, 1.02, C2, 90);
  knalpot(K, 'knalpot', [[-.48, 1.6, 1.04], [-.66, 1.7, 1.08]], .035, { peredam: [-.74, 1.9, 1.24, .6, .07, 'y'] });
  // menara terbuka bersegi sepuluh + dua daun kawat
  const pn = (r, k = 1) => lingkar(10, r, (a, b) => [a * k, b + .1], Math.PI / 10), za = 1.49, zb = 1.92;
  K.add('r_menara_kulit', `${loftZ([[za, pn(.74)], [zb, pn(.55)]])} | cut(${loftZ([[za - .05, pn(.735)], [zb + .05, pn(.5)]])})`, C);
  K.add('r_menara_cincin', `${bubut([[.56, za - .05], [.7, za - .05], [.7, za + .01], [.56, za + .01], [.56, za - .05]], 30)} | move(0,.1,0)`, HITAM);
  DUA.forEach(([s, sd]) => {
    const kawat = [...deret(-.4, .4, 7).map(y => kotak(.4, .012, .012, s * .22, .1 + y, 0)), ...deret(.07, .39, 5).map(x => kotak(.012, .84, .012, s * x, .1, .001))];
    K.add(`r_jaring${sd}_kawat`, `${gabung(kawat)} | rot(0,${s * 9},0) | move(0,0,${f(zb + .07)})`, BESI);
    K.add(`r_jaring${sd}_rangka`, `${pipa([[s * .03, -.36, 0], [s * .36, -.3, 0], [s * .44, .1, 0], [s * .36, .5, 0], [s * .03, .56, 0], [s * .03, -.36, 0]], .016)} | rot(0,${s * 9},0) | move(0,0,${f(zb + .07)})`, C2);
    K.poros(`jaring${sd}`, s * .44, .1, zb + .02, ['z', 0, -s * 2.2], 'menara');
  });
  K.poros('menara', 0, .1, za, ['y', -3.14, 3.14]);
  meriam(K, { y: -.32, z: 1.76, maju: .3, ruas: [[.04, 0], [.04, .3], [.026, .32], [.02, .95], [.032, .97], [.032, 1.08]], kal: .02, cat: C, cat2: C2, bahan: SENJATA, mantel: { w: .5, h: .26, d: .12, b: .03 }, koaks: [-.16, 0], naik: 1.0 });
  K.add('r_laras_sungsang', `${kotak(.12, .7, .13, 0, -.1, 1.76, .02)} | add(${silinder(.1, .08, 0, -.05, 1.87, 'z', 16)})`, SENJATA);
  K.taruh('jok', [-.3, .36, .82], 0, kursi({ h: .16, w: .34, d: .32, sandar: .2, bahan: KULIT, kaki: 'kotak' })); K.duduk(-.3, .36, .82, 'penembak', 0, .16); antena(K, 'antena', .78, .72, 1.18, 1.7);
});
// Ciri: delapan roda di bawah spatbor panjang menyambung, badan perahu berlekuk, menara lonjong berpunggung miring, meriam 50 mm berem ganda.
aset('mobil-lapis-baja-jerman-43', { nama: 'Mobil lapis baja berat roda delapan', kelompok: PD2, acuan: 'Sd.Kfz. 234/2 Puma', tahun: 1943, ukuran: [2.36, 6.8, 2.1] }, K => {
  const C = CAT('#a18a5c'), C2 = CAT('#8b7750'), R = .5, lr = [[belang(5, -3, 3, .4, 2.4, 4, .34), CAT('#66704a')], [belang(11, -3, 3, .4, 2.4, 3, .24), CAT('#6e5038')]];
  const H = new Badan(K, 'H', { sisi: [[-2.4, .42], [-2.98, .86], [-1.9, 1.18], [-1.35, 1.5], [.9, 1.52], [2.55, 1.32], [2.98, .9], [2.5, .42]], tampang: [[.55, .42], [.78, .8], [1.08, 1.02], [.7, 1.522]], denah: [[.42, -2.98], [.8, -2.2], [1.08, -1.4], [1.08, 1.3], [.8, 2.3], [.5, 2.98]] });
  H.jadi('lambung', C, { loreng: lr });
  semuaRoda(K, { x: .97, ys: [-2.06, -.72, .72, 2.06], R, Wd: .28, cat: C, gaya: 'lubang', suspensi: 'daun', pr: .58 });
  DUA.forEach(([s, sd]) => {
    const p = [[-2.72, .72], [-2.55, 1.02], [-2.3, 1.1], [2.3, 1.1], [2.55, 1.02], [2.72, .72]];
    K.add(`spatbor_${sd}`, prismaX(pita(p, .03), s > 0 ? .66 : -1.18, s > 0 ? 1.18 : -.66), C); K.add(`spatbor_bibir_${sd}`, pipa(p.map(([y, z]) => [s * 1.18, y, z]), .016), C2);
    [[-1.9, .75], [-.92, .8], [.1, .8], [1.12, .8]].forEach(([y, L], i) => peti(K, `peti_${sd}${i}`, s * 1.0, y, 1.27, .3, L, .3, i % 2 ? C2 : C));
    lampuBulat(K, `lampu_${sd}`, s * .92, -2.5, 1.2, .08, C2, { kaki: .1 }); lampuBelakang(K, `lampu_belakang_${sd}`, s * .9, 2.62, .9, { w: .08, h: .12 });
    knalpot(K, `knalpot_${sd}`, [[s * .7, 2.0, 1.2], [s * .95, 2.1, 1.2]], .035, { peredam: [s * 1.02, 2.15, 1.23, .55, .09, 'y'] });
    H.tempel(`visor_${sd}`, kotak(.34, .9, .15, s * .26, -1.65, 1.36), .032, C2); H.tempel(`visor_celah_${sd}`, kotak(.24, .9, .025, s * .26, -1.65, 1.36), .038, HITAM);
    tutup(K, `palka${sd}`, [s * .3, -.85, 1.51], { p: .42, a: .46, cat: C2 });
  });
  [[-.36, 1.6], [.36, 1.6], [-.36, 2.2], [.36, 2.2]].forEach(([x, y], i) => kisi(K, `kisi${i}`, x, y, H.z(x, y) + .015, .5, .44, C2, { bilah: 5 }));
  gulungan(K, 'terpal', 0, 2.72, 1.32, 1.2, .1, KANVAS); kait(K, 'kait', -.3, -2.76, .72, -1); kait(K, 'kait_b', .3, -2.76, .72, -1);
  const y0 = .1, z = 1.52, m = (a, bf, bb, zz) => [zz, telur(a, bf, bb, 2.7, y0)];
  K.temp('mn', `${loftZ([m(.8, .92, 1.05, z + .02), m(.7, .74, .9, z + .34), m(.56, .5, .72, z + .54)])}`);
  lr.forEach(([w, b], i) => K.add(`r_menara_loreng${i}`, `_mn | intersect(${w})`, b)); K.add('r_menara_kulit', potong('_mn', lr.map(q => q[0])), C);
  K.add('r_menara_cincin', silinder(.76, .06, 0, y0, z, 'z', 32), HITAM); K.poros('menara', 0, y0, z, ['y', -3.14, 3.14]);
  meriam(K, { y: y0 - .66, z: z + .28, maju: .28, ruas: [[.12, 0], [.1, .16], [.062, .3], [.05, 2.35], [.085, 2.37], [.09, 2.46], [.055, 2.48], [.055, 2.53], [.09, 2.55], [.085, 2.64]], kal: .05, cat: C, cat2: C2, mantel: { w: .5, h: .4, d: .42, gaya: 'bulat' }, koaks: [.2, 0], naik: .35 });
  [[-.24, .38], [.26, .38]].forEach(([x, y], i) => tutup(K, `palkam${'ab'[i]}`, [x, y0 + y, z + .535], { bundar: true, p: .42, a: .32, cat: C2, anak: 'menara' }));
  DUA.forEach(([s, sd]) => asap(K, `asap_${sd}`, s * .76, y0 - .32, z + .28, s, { jumlah: 3, awalan: 'r_menara_', cat: C2 }));
  antena(K, 'r_menara_antena', -.36, y0 + .72, z + .42, 1.5);
});
/** Setengah rantai Jerman: L = [y depan, y belakang], roda jalan ys; badan peti mati terbuka */
function setengahRantaiJerman(K, C, C2, lr, { yd, yb, yRoda, gigi, jalan, malas, yKaca, w = 1.0, zTop = 1.74, bangku }) {
  const R = .45, X = w - .2;
  const H = new Badan(K, 'H', { sisi: [[yd + .22, .6], [yd, .92], [yd + .08, 1.12], [yKaca - .42, 1.36], [yKaca, zTop], [yb - .32, zTop], [yb, 1.18], [yb - .3, .56]], tampang: [[.5, .56], [.58, .78], [w * .98, 1.14], [w * .82, zTop + .002]], denah: [[.4, yd], [.62, yKaca - .55], [w * .98, yKaca + .1], [w * .98, yb - .4], [w * .8, yb]] });
  const atas = kotak(w * 1.42, yb - .52 - (yKaca + .85), 1.4, 0, (yb - .52 + yKaca + .85) / 2, 1.9, .001);
  H.jadi('lambung', C, { loreng: lr, tebal: .04, rongga: kotak(9, yb - yKaca, 1.4, 0, (yb + yKaca) / 2 - .02, 1.42), lubang: [atas, ...DUA.map(([s]) => kotak(.5, .58, .3, s * .37, yKaca + .46, zTop, .03)), ...DUA.map(([s]) => prismaY(segi(s > 0 ? .1 : -.56, s > 0 ? .56 : -.1, zTop - .24, zTop - .1), yKaca - 1, yKaca + .3))] });
  K.add('lantai', kotak(1.0, yb - yKaca - .5, .03, 0, (yb + yKaca) / 2, .735), HITAM);
  K.add('rangka', gabung(DUA.map(([s]) => kotak(.1, yb - yd - .8, .14, s * .4, (yb + yd) / 2, .56))), HITAM);
  K.ulang('gandar', silinder(.05, 2 * X - .1, 0, 0, 0, 'x', 12), [[0, yRoda, R]], HITAM);
  DUA.forEach(([s, sd]) => {
    roda(K, 'f' + sd, s, s * X, yRoda, R, .22, { cat: C, gaya: 'lubang', pr: .58 });
    spatbor(K, `spatbor_${sd}`, s, yRoda, R, .55, [.44, w + .03], C, { a0: 25, a1: 165, ekor: [[yKaca - .1, .72]] });
    lampuBulat(K, `lampu_${sd}`, s * .72, yRoda - .3, 1.14, .08, C2, { kaki: .1 });
    // kaki rantai: roda bertumpuk selang-seling
    const xr = X - .02, z0 = .31;
    rantai(K, `rantai${sd}`, { x: s * xr, w: .27, pitch: .14, t: .05, pola: 'batang', kendur: .02, lingkaran: [[gigi, .52, .25], [malas, .42, .235], ...jalan.map(y => [y, z0, .285])] });
    rodaGigi(K, `w0${sd}`, s, s * xr, gigi, .52, .235, .22, { cat: C, gigi: 12 });
    jalan.forEach((y, i) => rodaTank(K, `w${i + 1}${sd}`, s, s * (xr + (i % 2 ? -.085 : .06)), y, z0, .255, i % 2 ? .1 : .13, { cat: C, ban: .13, baut: 6 }));
    rodaTank(K, `w${jalan.length + 1}${sd}`, s, s * xr, malas, .42, .21, .12, { cat: C, ban: .13, baut: 6 });
    K.add(`kaki_${sd}`, gabung(jalan.map(y => silinder(.04, .34, s * (xr - .22), y, z0, 'x', 10))), HITAM);
    // peti panjang di atas rantai mengikuti sisi miring
    const n = bangku > 2 ? 3 : 2, L = (yb - .75 - (yKaca + .35)) / n;
    for (let i = 0; i < n; i++) peti(K, `peti_${sd}${i}`, s * (w - .14), yKaca + .35 + L * (i + .5), .93, .26, L - .06, .22, C2);
    H.tempel(`visor_${sd}`, kotak(.52, .5, .2, s * .33, yKaca - .1, zTop - .02), .03, C2);
    K.add(`visor_kaca_${sd}`, `${kotak(.44, .03, .12, s * .33, 0, 0)} | rot(-42,0,0) | move(0,${f(yKaca + .04 - .17 * .42 / .38)},${f(zTop - .17)})`, KACA);
    H.pelat(`visor_samping_${sd}`, s, [yKaca + .28, yKaca + .62], [zTop - .22, zTop - .08], .02, C2, .02);
    H.pelat(`kap_kisi_${sd}`, s, [yd + .5, yKaca - .65], [1.02, 1.14], .02, C2, .03);
    // bangku & sandaran
    const ya = yKaca + 1.05, yz = yb - .62;
    K.add(`bangku_${sd}`, `${kotak(.34, yz - ya, .07, s * .56, (ya + yz) / 2, 1.14, .02)}`, KULIT); K.ulang(`bangku_kaki_${sd}`, kotak(.28, .04, .38), deret(ya + .15, yz - .15, 3).map(y => [s * .56, y, .93]), HITAM);
    deret(ya + .32, yz - .3, bangku).forEach((y, i) => K.duduk(s * .56, y, 1.18, `pasukan ${s < 0 ? 'kiri' : 'kanan'} ${i + 1}`, -s * Math.PI / 2, .43));
    K.ulang(`senapan_rak_${sd}`, `${kotak(.035, .5, .06, 0, 0, 0, .01)} | add(${silinder(.012, .5, 0, -.5, .02, 'y', 8)})`, [[s * .76, (ya + yz) / 2, 1.5]], KAYU);
  });
  K.taruh('jok', [-.36, yKaca + .52, .95], 0, kursi({ h: .2, w: .42, d: .4, sandar: .36, bahan: KULIT, kaki: 'kotak' })); K.duduk(-.36, yKaca + .52, .95, 'sopir', 0, .2);
  K.taruh('jok', [.36, yKaca + .52, .95], 0, kursi({ h: .2, w: .42, d: .4, sandar: .36, bahan: KULIT, kaki: 'kotak' })); K.duduk(.36, yKaca + .52, .95, 'komandan', 0, .2);
  K.taruh('setir', [-.36, yKaca + .18, 1.27], 0, kemudi(.19, -62, .4)); K.taruh('panel', [.0, yKaca + .03, 1.4], 0, papanJarum(.5, .14, [[-.14, 0, .045, -40], [0, 0, .045, 20], [.14, 0, .045, 70]]));
  H.belakang('pintubl', [-.56, -.01], [.8, zTop - .12], C2, { engsel: 'kiri' }); H.belakang('pintubr', [.01, .56], [.8, zTop - .12], C2, { engsel: 'kanan' });
  kisi(K, 'kisi_kap', 0, yd + .62, H.z(0, yd + .62) + .02, .5, .34, C2, { bilah: 5 }); H.tempel('kap', kotak(.9, (yKaca - .5 - yd) * .62, 2, 0, yKaca - .55 - (yKaca - .5 - yd) * .28, 1.5), .016, C2);
  K.add('bemper', `${silinder(.06, 1.5, 0, yd - .02, .66, 'x', 14)}`, C2); lampuBelakang(K, 'lampu_belakang', -.72, H.y(1.0) + .02, 1.0, { w: .07, h: .12 });
  // senapan mesin berperisai di tepi depan atap, satu lagi di belakang
  const ym = yKaca + 1.16, yp = yKaca + .8; // poros di bibir depan bak; perisai persis di belakang palka sopir
  K.add('r_mg_perisai', gabung([kotak(.3, .018, .42, -.26, ym - .42, zTop + .3, 0, [-14, 0, 14]), kotak(.3, .018, .42, .26, ym - .42, zTop + .3, 0, [-14, 0, -14]), kotak(.3, .018, .16, 0, ym - .43, zTop + .18, 0, [-14, 0, 0])]), C);
  K.add('r_mg_lengan', `${silinder(.05, .1, 0, yp, zTop + .03, 'z', 14)} | add(${pipa([[0, yp, zTop + .06], [0, ym - .2, zTop + .12], [0, ym - .12, zTop + .3]], .02)})`, BESI);
  K.add('r_mg_senapan', `${kotak(.06, .46, .09, 0, ym - .1, zTop + .33, .012)} | add(${kotak(.035, .26, .09, 0, ym + .24, zTop + .31, .02)}) | add(${bubutY([[0, 0], [.026, 0], [.026, .5], [.014, .52], [.014, .62], [0, .62]], 0, ym - .3, zTop + .34, 12)})`, SENJATA);
  K.poros('mg', 0, yp, zTop, ['y', -.7, .7]); K.berdiri(0, ym + .5, .75, 'penembak');
  antena(K, 'antena', .74, yKaca + .3, zTop - .04, 1.5);
  return H;
}
const MUSTARD = () => [CAT('#a18a5c'), CAT('#8b7750')];
// Ciri: hidung peti mati lancip, badan atas terbuka bersisi miring, roda jalan bertumpuk selang-seling, pintu belakang ganda.
aset('setengah-rantai-jerman-39', { nama: 'Setengah rantai angkut Jerman', kelompok: PD2, acuan: 'Sd.Kfz. 251 Ausf. D', tahun: 1939, ukuran: [2.1, 5.8, 1.75] }, K => {
  const [C, C2] = MUSTARD();
  setengahRantaiJerman(K, C, C2, [[belang(5, -3, 3, .5, 2, 4, .3), CAT('#66704a')]], { yd: -2.88, yb: 2.86, yRoda: -2.02, gigi: -.42, jalan: [.12, .5, .88, 1.26, 1.64, 2.02], malas: 2.46, yKaca: -1.0, bangku: 4 });
});
aset('setengah-rantai-jerman-41', { nama: 'Setengah rantai angkut kecil Jerman', kelompok: PD2, acuan: 'Sd.Kfz. 250', tahun: 1941, ukuran: [1.95, 4.56, 1.66] }, K => {
  setengahRantaiJerman(K, CAT('#5f6467'), CAT('#505558'), [], { yd: -2.27, yb: 2.25, yRoda: -1.5, gigi: -.1, jalan: [.38, .74, 1.1, 1.46], malas: 1.86, yKaca: -.66, w: .93, zTop: 1.66, bangku: 2 });
});
// Ciri: sangat rendah dan mungil, pelat bersegi banyak, atap lipat di tengah, empat roda besar berspatbor sayap.
aset('mobil-intai-inggris-40', { nama: 'Mobil intai mungil Inggris', kelompok: PD2, acuan: 'Daimler Dingo', tahun: 1940, ukuran: [1.72, 3.18, 1.5] }, K => {
  const C = CAT('#75704c'), C2 = CAT('#635f41'), R = .4;
  const H = new Badan(K, 'H', { sisi: [[-1.2, .4], [-1.5, .72], [-.82, .98], [-.5, 1.44], [.34, 1.46], [.62, 1.12], [1.38, 1.02], [1.55, .68], [1.25, .4]], tampang: [[.38, .4], [.72, .86], [.5, 1.462]], denah: [[.32, -1.5], [.44, -.92], [.72, -.5], [.72, .46], [.44, .9], [.36, 1.55]], iris: [[[.56, -.5, 1.2], [.6, -.5, .55]]] });
  H.jadi('lambung', C);
  semuaRoda(K, { x: .72, ys: [-1.0, 1.0], R, Wd: .24, cat: C2, gaya: 'lama', suspensi: 'daun', pr: .58 });
  DUA.forEach(([s, sd]) => {
    [[-1.0, 'depan', 15, 165], [1.0, 'belakang', 10, 165]].forEach(([y, n, a0, a1]) => spatbor(K, `spatbor_${n}_${sd}`, s, y, R, .5, [.47, .86], C, { a0, a1 }));
    H.pintu(`pintu${sd}`, s, [-.36, .26], [.6, 1.3], C2, { engsel: 'belakang' }); lampuBulat(K, `lampu_${sd}`, s * .3, -1.32, .98, .075, C2, { kaki: .06 }); lampuBelakang(K, `lampu_belakang_${sd}`, s * .28, 1.52, .86, { w: .06, h: .1 });
    H.tempel(`visor_${sd}`, kotak(.28, .6, .13, s * .2, -.68, 1.28), .026, C2); H.tempel(`visor_celah_${sd}`, kotak(.2, .6, .03, s * .2, -.68, 1.28), .032, HITAM); peti(K, `peti_${sd}`, s * .7, .5, .92, .18, .28, .2, C2);
  });
  // atap kanvas-baja geser: dua panel berengsel
  tutup(K, 'palkad', [0, -.06, 1.455], { p: .36, a: .74, cat: C2 }); tutup(K, 'palkab', [0, -.04, 1.455], { p: .32, a: .74, arah: 'depan', cat: C2 });
  [.78, 1.12].forEach((y, i) => kisi(K, `kisi${i}`, 0, y, H.z(0, y) + .02, .52, .26, C2, { bilah: 4 }));
  K.add('senapan_celah', bubutY([[0, 0], [.05, 0], [.05, .1], [.022, .12], [.016, .5], [.026, .52], [.02, .6], [0, .6]], .02, -.62, 1.12, 12), SENJATA);
  gulungan(K, 'terpal', 0, 1.42, 1.16, .72, .1, KANVAS); alatSamping(K, 'alat', 1, H.x(-.05, .7) + .1, 0, .54); antena(K, 'antena', .4, .52, 1.2, 1.6);
});
aset('mobil-intai-inggris-52', { nama: 'Mobil intai Inggris bermenara', kelompok: INTAI, acuan: 'Ferret Mk 2', tahun: 1952, ukuran: [1.91, 3.84, 1.88] }, K => {
  const C = CAT('#657050'), C2 = CAT('#556042'), R = .46;
  const H = new Badan(K, 'H', { sisi: [[-1.4, .42], [-1.78, .8], [-1.02, 1.06], [-.72, 1.42], [.5, 1.44], [.74, 1.2], [1.72, 1.12], [1.88, .74], [1.55, .42]], tampang: [[.42, .42], [.8, .92], [.52, 1.442]], denah: [[.36, -1.78], [.5, -1.1], [.8, -.6], [.8, .56], [.5, 1.05], [.42, 1.88]], iris: [[[.62, -.62, 1.15], [.6, -.5, .55]]] });
  H.jadi('lambung', C);
  semuaRoda(K, { x: .8, ys: [-1.14, 1.14], R, Wd: .27, cat: C2, gaya: 'lama', suspensi: 'daun', pr: .56 });
  DUA.forEach(([s, sd]) => {
    [[-1.14, 'depan', 20, 165], [1.14, 'belakang', 8, 160]].forEach(([y, n, a0, a1]) => spatbor(K, `spatbor_${n}_${sd}`, s, y, R, .57, [.52, .955], C, { a0, a1 }));
    lampuBulat(K, `lampu_${sd}`, s * .36, -1.62, 1.06, .085, C2, { jaga: true }); lampuBelakang(K, `lampu_belakang_${sd}`, s * .36, 1.84, .92, { w: .07, h: .12 });
    H.tempel(`visor_${sd}`, kotak(3, .3, .16, s * 1.65, -.42, 1.2), .028, C2); asap(K, `asap_${sd}`, s * .74, -1.05, 1.055, s, { jumlah: 3, r: .035, L: .15, ruang: .09 });
  });
  H.tempel('visor', kotak(.56, .6, .22, 0, -.88, 1.26), .03, C2); H.tempel('visor_kaca', kotak(.42, .6, .09, 0, -.88, 1.27), .036, KACA);
  peti(K, 'peti_l', -.86, -.02, .86, .24, .8, .44, C2); H.pintu('pintur', 1, [-.4, .3], [.62, 1.28], C2, { engsel: 'depan' });
  K.add('serep', `${bubut([[.26, -.12], [.4, -.13], [.45, -.08], [.45, .08], [.4, .13], [.26, .12], [.26, -.12]], 24)} | rot(0,90,0) | move(.94,.02,.88)`, KARET); K.add('serep_naf', silinder(.255, .1, .94, .02, .88, 'x', 20), C2);
  K.isi = K.isi.filter(q => !/^r_pintur/.test(q.nama || '')); delete K.D.poros.pintur; delete K.D.gerak.pintur;
  [.92, 1.24, 1.56].forEach((y, i) => kisi(K, `kisi${i}`, 0, y, H.z(0, y) + .02, .62, .24, C2, { bilah: 4 }));
  menaraSegi(K, { y: -.02, z: 1.44, h: .4, C, C2, cincin: .5, panel: null, dasar: [.5, .5, .5, { hd: .5, cf: .28, hb: .6, cb: .24 }], atas: [.42, .4, .44, { hd: .5, cf: .24, hb: .6, cb: .2 }],
    senjata: { y: -.34, z: .2, maju: .14, ruas: [[.045, 0], [.045, .34], [.028, .36], [.022, .62], [.032, .64], [.032, .72]], kal: .012, mantel: { w: .26, h: .22, d: .18 }, bahan: SENJATA, naik: .8 }, palka: [[0, .3, { p: .46, bundar: false, a: .5 }]] });
  antena(K, 'antena', -.42, .7, 1.24, 1.6);
});


/** bangku memanjang menghadap ke dalam + titik duduk */
export const bangku = (K, { x, y0, y1, z, lantai, n, w = .32, bahan = KAYU }) => DUA.forEach(([s, sd]) => { K.add(`bangku_${sd}`, kotak(w, y1 - y0, .05, s * x, (y0 + y1) / 2, z - .025, .01), bahan); K.ulang(`bangku_kaki_${sd}`, kotak(w * .8, .04, z - .05 - lantai), [y0 + .15, y1 - .15].map(y => [s * x, y, (z - .05 + lantai) / 2]), HITAM); deret(y0 + .25, y1 - .25, n).forEach((y, i) => K.duduk(s * x, y, z, `pasukan ${s < 0 ? 'kiri' : 'kanan'} ${i + 1}`, -s * Math.PI / 2, z - lantai)); });
/* ---------- KACA BENING + KABIN BERISI (mobil lapis baja berjendela sungguhan) ---------- */
const kacaD = ([x, w, z, h, y], d = 0) => kotak(w + 2 * d, 1.1, h + 2 * d, x, y, z, .025), kacaS = ([y, w, z, h, p], s, d = 0) => p ? prismaX(d ? susut(cembung(p), -d) : cembung(p), s > 0 ? .4 : -3, s > 0 ? 3 : -.4) : kotak(1.6, w + 2 * d, h + 2 * d, s * 1.2, y, z, .025);
/** jendela samping bersudut bebas [[y,z]…] → entri kacaSisi */
export const kacaSudut = p => { const y = p.map(q => q[0]), z = p.map(q => q[1]), a = Math.min(...y), b = Math.max(...y), c = Math.min(...z), e = Math.max(...z); return [(a + b) / 2, b - a, (c + e) / 2, e - c, p]; };
/** semua lubang jendela, dibesarkan d */
export const lubangKaca = (o, d = 0) => gabung([...(o.kacaDepan || []).map(q => kacaD(q, d)), ...(o.kacaSisi || []).flatMap(q => DUA.map(([s]) => kacaS(q, s, d)))]);
/** kaca bening + bingkai; kaca samping yang berada di daun pintu ikut pintunya */
export function kacaBening(K, H, C2, o) {
  const pasang = (a, n, w, wb, t) => { K.add(`${a}${n}`, `${H.t(.012)} | intersect(${w}) | cut(${H.t(.04)})`, BENING); K.add(`${a}${n}_bingkai`, `${H.t(-t)} | intersect(${wb}) | cut(${w}) | cut(${H.t(.006)})`, C2); };
  o.kacaDepan.forEach((q, i) => pasang('', `kacad${i}`, kacaD(q), kacaD(q, .04), .016));
  (o.kacaSisi || []).forEach((q, i) => DUA.forEach(([s, sd]) => {
    const j = (o.pintu || []).findIndex(([y0, y1, z0, z1, p = {}]) => !(p.sisi && p.sisi !== s) && q[0] > y0 && q[0] < y1 && q[2] > z0 && q[2] < z1);
    pasang(j < 0 ? '' : `r_pintu${j ? 'abc'[j] : ''}${sd}_`, `kacas${i}_${sd}`, kacaS(q, s), kacaS(q, s, .04), .028);
  }));
}
/** jok tertinggi di (x, y) supaya kepala berhelm (ujungnya 1,06 m di atas jok) tidak menembus atap; samping = duduk menghadap ke tengah */
export function jokAman(H, x, y, samping = false, T = .09) {
  const [bx, by] = samping ? [[-.19, .17], [-.21, .21]] : [[-.21, .21], [-.21, .17]]; let v = 9; x = Math.abs(x);
  for (const i of [0, .5, 1]) for (const j of [0, .5, 1]) { const dx = bx[0] + i * (bx[1] - bx[0]), dy = by[0] + j * (by[1] - by[0]); v = Math.min(v, H.z(x + dx, y + dy) - T - .95, H.z(x + dx * .65, y + dy * .8) - T - 1.06); }
  return v;
}
/** tempat duduk terbaik di sekitar (x0, y0): jok setinggi mungkin (maks jok), sedekat mungkin ke tempat asal → [x, y, jok] */
const tempatDuduk = (H, x0, [ya, y0, yb], jok, xmin = .24) => { let b = null; for (let y = ya; y <= yb + 1e-6; y += .05) for (let x = xmin; x <= Math.max(x0, xmin) + 1e-6; x += .02) { const j = Math.min(jok, jokAman(H, x, y)), n = j - .3 * Math.abs(y - y0) - .5 * Math.abs(x - x0); if (!b || n > b[3]) b = [x, y, j, n]; } return b; };
/** hitung ruang kabin dari letak jendela, ruang roda, dan badan. o.kabin menimpa hasil hitungan (y1, lantai, jok, belakang: 'jok' | 'bangku' | null) */
export function ruangKabin(H, o, kanan) {
  const D = o.kacaDepan, S = o.kacaSisi || [], T = .06, zk = D[0][2], zb = Math.min(...D.map(q => q[2] - q[3] / 2)), k = o.kabin || {};
  const yk = H.y(zk, -1), y0 = k.y0 ?? H.y(zb - .06, -1) + .02, dasar = H.Z[0] + .07, jok0 = k.jok ?? Math.max(H.Z[0] + .34, zk - 1.12 + .24, Math.min(zk - .7, zk - 1.12 + .46)), q0 = tempatDuduk(H, Math.min(.52, Math.max(.24, H.x(yk + .78, jok0 + .1) - .37)), [yk + .62, yk + .78, yk + 1.2], jok0), ys = q0[1], akhir = Math.max(ys + .75, ...S.map(q => q[0] + q[1] / 2 + .22)), y1 = k.y1 ?? Math.min(akhir, H.Y[1] - .12);
  const jok = Math.max(dasar + .1, q0[2]), lantai = Math.min(k.lantai ?? Math.max(H.Z[0] + .1, zk - 1.12), Math.max(dasar, jok - .24));
  const A = H.arch.filter(a => a.y + a.r * 1.15 > y0 && a.y - a.r * 1.15 < y1), xa = A.length ? Math.min(...A.map(a => a.xin)) - .05 : 9, za = A.length ? Math.max(...A.map(a => a.z + a.tinggi)) + .05 : lantai;
  const zt = H.Z[1] + 1, bentuk = `${kotak(9, y1 - y0, zt - Math.max(za, lantai), 0, (y0 + y1) / 2, (zt + Math.max(za, lantai)) / 2)}${za > lantai ? ` | add(${kotak(2 * xa, y1 - y0, za - lantai + .05, 0, (y0 + y1) / 2, (lantai + za + .05) / 2)})` : ''}`;
  const lebar = (y, zz) => Math.min(H.x(y, zz) - T, zz < za ? xa : 9);
  return { H, xs: q0[0], y0, y1, lantai, jok, xa, za, bentuk, lebar, ys, yk, zb, zk, T, sisi: kanan ? -1 : 1, belakang: k.belakang };
}
export const KEMUDI_KANAN = /Inggris|Indonesia|Afrika|Jepang|India|Singapura/;   // letak setir: kanan kendaraan = x negatif
export function isiRuang(K, H, R, o) {
  const w = Math.min(.5, R.lebar(R.ys, R.jok + .1) - .08), x = Math.min(R.xs, Math.max(.24, R.lebar(R.ys, R.jok + .1) - w / 2 - .06)), dash = R.lebar(R.yk + .15, R.zb - .1), berdua = x > .2 && w > .3, s = R.sisi;
  isiKabin(K, { w, bahan: KANVAS_TUA, sandar: Math.min(.56, R.zk + .12 - R.jok), lantai: R.lantai, jok: [[s * x, R.ys, R.jok, 'sopir'], ...(berdua ? [[-s * x, R.ys, R.jok, 'komandan']] : [])], setir: [s * x, R.ys - .42, Math.min(R.jok + .34, R.zb + .06), .19], dasbor: { y: R.ys - .56, z: Math.min(R.zb - .06, R.jok + .34), w: 2 * dash - .08, h: .22 } });
  const S = (o.kacaSisi || []).filter(q => q[0] > R.ys + .35), mulai = R.ys + .62;
  if (R.belakang === null || !S.length || R.y1 - mulai < .4) return;
  if (R.belakang === 'bangku' || (R.belakang !== 'jok' && R.y1 - mulai > 1.3)) {
    let yb = R.y1 - .1; while (yb > mulai + .8 && jokAman(R.H, .45, yb - .25, true) < R.lantai + .12) yb -= .1;
    const Y = deret(mulai, yb, 6), lb = Math.min(...Y.map(y => R.lebar(y, R.jok + .02))), l = .36, xm = lb - l / 2 - .02; let b = null;
    for (let x = xm; x > .42; x -= .02) { const j = Math.min(R.jok, ...Y.slice(1, -1).map(y => jokAman(R.H, x, y, true))), n = j - .6 * (xm - x); if (!b || n > b[2]) b = [x, j, n]; } b ||= [xm, R.jok];
    bangku(K, { x: b[0], y0: mulai, y1: yb, z: Math.max(R.lantai + .14, b[1]), lantai: R.lantai, w: l, n: Math.max(1, Math.floor((yb + .1 - mulai) / .58)), bahan: KANVAS_TUA });
  } else { const y = Math.min(R.ys + .92, R.y1 - .3), wb = Math.min(.5, R.lebar(y, R.jok + .1) - .08), xb = Math.max(.24, Math.min(.52, R.lebar(y, R.jok + .1) - wb / 2 - .06)); const q = tempatDuduk(R.H, xb, [Math.max(R.ys + .8, y - .15), y, Math.max(y, R.y1 - .25)], R.jok), jb = Math.max(R.lantai + .1, q[2]); isiKabin(K, { w: Math.min(wb, 2 * q[0] - .04), sandar: .5, lantai: R.lantai, jok: [[-q[0], q[1], jb, 'pasukan kiri'], [q[0], q[1], jb, 'pasukan kanan']] }); }
}
/* ---------- KELUARGA MOBIL BERKABIN KACA (antiranjau, jip lapis baja, mobil taktis) ---------- */
/** badan berkaca: g = {sisi,tampang,denah,iris,arch}; kaca(J,H) mengisi jendela; o = opsi jadi + {bingkai} */
export function badanKaca(K, g, C, C2, o, kaca) {
  const H = new Badan(K, o.n || 'H', g), J = new Kaca(H, o.tebal ?? .06);
  kaca(J, H);
  H.jadi(o.nama || 'lambung', C, { tebal: .06, ...o, lubang: [...J.lubang, ...(o.lubang || [])] });
  J.pasang(C2, o.bingkai || {});
  return H;
}
/** pintu kiri-kanan berjendela: poly sama dengan J.samping(poly,{part:id}) */
/** wilayah muka kaca depan yang miring, dari (y0, zb) naik ke (y0 + dy, zr): dipakai sebagai `buang` pada pintu supaya daunnya tidak ikut melipat ke kaca depan */
export const mukaMiring = (y0, dy, z0, zb, zr, m = .1) => prismaX([[y0 - 1, z0 - .5], [y0 + m, z0 - .5], [y0 + m, zb], [y0 + dy + m, zr], [y0 + dy + m, zr + .5], [y0 - 1, zr + .5]], -3, 3);
export const pintuJendela = (H, id, y, z, poly, cat, o = {}) => DUA.forEach(([s, sd]) => H.pintu(id + sd, s, y, z, cat, { engsel: 'depan', ...o, jendela: poly && prismaX(poly, s > 0 ? .3 : -9, s > 0 ? 9 : -.3) }));
/** spatbor bersegi di atas roda depan/belakang, berlubang roda; [y0,y1] rentang, zt atas */
export function spatborKotak(K, n, s, y, R, [x0, x1], [y0, y1], zt, cat, { zb = .62, r = R + .1, serong = .16, tebal = null } = {}) {
  const p = [[y0, zb], [y0, zt - serong], [y0 + serong, zt], [y1, zt], [y1, zb]], X = (a, b) => (s > 0 ? [a, b] : [-b, -a]);
  K.add(n, `${prismaX(p, ...X(x0, x1))} | cut(${prismaX(lingkar(22, r, (a, b) => [y + a, R + b]), ...X(tebal ? x0 - .1 : x0 - .1, x1 + .1))}) | cut(${prismaX([[y - r, -.2], [y + r, -.2], [y + r, R], [y - r, R]], ...X(x0 - .1, x1 + .1))}) | bevel(sharp,0.02)`, cat);
}
/** dua bangku panjang berhadapan + titik duduk pasukan */
export function bangkuDua(K, { x, y0, y1, z, lantai, n, bahan = KANVAS_TUA, lebar = .4, sandar = .5 }) {
  DUA.forEach(([s, sd]) => {
    K.add(`bangku_${sd}`, `${kotak(lebar, y1 - y0, .08, s * x, (y0 + y1) / 2, z - .04, .02)}`, bahan);
    if (sandar) K.add(`bangku_sandar_${sd}`, `${kotak(.07, y1 - y0, sandar, s * (x + lebar / 2 - .02), (y0 + y1) / 2, z + sandar / 2 + .06, .02)}`, bahan);
    K.ulang(`bangku_kaki_${sd}`, kotak(lebar * .8, .04, z - .08 - lantai), deret(y0 + .15, y1 - .15, 3).map(y => [s * x, y, (z - .08 + lantai) / 2]), HITAM);
    deret(y0 + .28, y1 - .28, n).forEach((y, i) => K.duduk(s * x, y, z, `pasukan ${s < 0 ? 'kiri' : 'kanan'} ${i + 1}`, -s * Math.PI / 2, z - lantai));
  });
}
/** bemper baja bertulang + kait */
export const bemper = (K, n, y, z, w, h, cat, dy = -1) => { K.add(n, `${kotak(w, .16, h, 0, y, z, .035)}`, cat); DUA.forEach(([s, sd]) => sekel(K, `${n}_kait_${sd}`, s * w * .3, y + dy * .08, z, dy)); };
export const lampuPasang = (K, x, y, z, C2, k = 1, gaya = 'bulat') => DUA.forEach(([s, sd]) => (gaya === 'kotak' ? lampuKotak(K, `lampu_${sd}`, s * x, y, z, C2, { w: .28 * k, h: .16 * k, jaga: false }) : lampuBulat(K, `lampu_${sd}`, s * x, y, z, .1 * k, C2, { jaga: gaya === 'jaga' })));
const rangkaBawah = (K, y0, y1, z, x = .42) => K.add('rangka', gabung(DUA.map(([s]) => kotak(.1, y1 - y0, .2, s * x, (y0 + y1) / 2, z))), HITAM);

// Ciri: badan sempit tinggi berperut V jauh di atas roda, moncong truk sempit dengan spatbor terpisah, deretan jendela besar, pintu belakang ganda.
aset('kendaraan-antiranjau-afrika-79', { nama: 'Kendaraan antiranjau perut V 1979', kelompok: RANJAU, acuan: 'Casspir', tahun: 1979, ukuran: [2.45, 6.9, 3.13] }, K => {
  const C = CAT('#a08a62'), C2 = CAT('#8b7855'), R = .6;
  const zJ = [1.98, 2.5], jen = [[-.05, .75], [.87, 1.67], [1.79, 2.59]], pj = segi(-.98, -.25, ...zJ, .06);
  const H = badanKaca(K, { sisi: [[-3.1, .98], [-3.3, 1.12], [-3.24, 1.62], [-1.62, 1.8], [-1.3, 2.58], [-1.12, 2.8], [3.2, 2.8], [3.34, 2.6], [3.42, 1.35], [2.9, .86], [-1.0, .82]], tampang: [[.18, .82], [1.0, 1.46], [1.1, 2.05], [.96, 2.802]], denah: [[.5, -3.3], [.6, -1.8], [1.1, -1.3], [1.1, 3.42]] }, C, C2, { rongga: kotak(9, 4.6, 1.75, 0, 1.0, 2.03), lubang: [silinder(.3, 1, .4, -.5, 2.8)] },
    J => { J.depan(segi(-.9, -.05, 1.92, 2.5), -1.0).depan(segi(.05, .9, 1.92, 2.5), -1.0).samping(pj); jen.forEach(q => J.samping(segi(...q, ...zJ, .06))); J.belakang(segi(-.62, -.12, 2.0, 2.45), 2.8, 'pintubl').belakang(segi(.12, .62, 2.0, 2.45), 2.8, 'pintubr'); });
  rangkaBawah(K, -3.2, 3.0, .74); semuaRoda(K, { x: .94, ys: [-2.3, 1.95], R, Wd: .36, cat: C, suspensi: 'daun' });
  isiKabin(K, { jok: [[.5, -.62, 1.6, 'sopir'], [-.5, -.62, 1.6, 'komandan']], lantai: 1.17, setir: [.5, -1.0, 1.88], dasbor: { y: -1.24, z: 1.78, w: 1.5 }, lantaiKotak: [1.2, 4.4, .03, 0, 1.0, 1.155] });
  bangkuDua(K, { x: .62, y0: -.1, y1: 2.95, z: 1.6, lantai: 1.17, n: 5, sandar: .3 });
  DUA.forEach(([s, sd]) => {
    spatborKotak(K, `spatbor_${sd}`, s, -2.3, R, [.52, 1.16], [-3.12, -1.42], 1.42, C, { zb: .8 });
    K.add(`spatbor_belakang_${sd}`, prismaX(pita([[1.1, .9], [1.3, 1.34], [2.6, 1.34], [2.85, .95]], .03), s > 0 ? .8 : -1.18, s > 0 ? 1.18 : -.8), C);
    H.pelat(`intip_${sd}`, s, [.0, 2.5], [1.64, 1.84], .02, C2, .03); K.ulang(`tembak_${sd}`, silinder(.055, .04, 0, 0, 0, 'x', 14), [.35, 1.27, 2.19].map(y => [s * (H.x(y, 1.74) + .025), y, 1.74]), HITAM);
    injakan(K, `injak_${sd}`, s, s * 1.0, -.62, [1.0, 1.3]); spion(K, `spion_${sd}`, s, s * .98, -1.24, 2.02);
    K.add(`tangki_${sd}`, `${kotak(.32, .9, .44, s * .82, .35, .92, .05)}`, C2); K.ulang(`tangki_sabuk_${sd}`, kotak(.34, .04, .46), [[s * .82, .1, .92], [s * .82, .6, .92]], HITAM);
    lampuBelakang(K, `lampu_belakang_${sd}`, s * .9, 3.42, 1.5);
  });
  kisi(K, 'radiator', 0, H.y(1.36, -1) - .02, 1.36, .78, .4, C2, { bidang: 'depan', bilah: 7 }); lampuPasang(K, .84, -3.14, 1.12, C2, 1.0, 'jaga'); bemper(K, 'bemper', -3.4, .86, 2.2, .24, C2);
  H.belakang('pintubl', [-.78, -.02], [1.42, 2.62], C2, { engsel: 'kiri', jendela: kotak(.5, 3, .45, -.37, 3.4, 2.225) }); H.belakang('pintubr', [.02, .78], [1.42, 2.62], C2, { engsel: 'kanan', jendela: kotak(.5, 3, .45, .37, 3.4, 2.225) });
  K.add('tangga', gabung([pipa([[-.4, 3.38, 1.3], [-.4, 3.5, .5]], .018), pipa([[.4, 3.38, 1.3], [.4, 3.5, .5]], .018), ...[.55, .85, 1.12].map(z => silinder(.018, .8, 0, 3.5 - (z - .5) * .15, z, 'x', 8))]), BESI);
  [[-.45, .7], [.45, .7], [-.45, 1.7], [.45, 1.7]].forEach(([x, y], i) => tutup(K, `palka${'abcd'[i]}`, [x, y, 2.8], { p: .41, a: .62, arah: x < 0 ? 'kiri' : 'kanan', cat: C2 }));
  cincinTembak(K, .4, -.5, 2.79, C2, { r: .33, perisai: false, tinggi: .2, k: .85 }); K.berdiri(.4, -.5, 1.17, 'penembak');
  antena(K, 'antena', -.8, 2.9, 2.79, 1.8);
});
// Ciri: kotak lurus tinggi di atas tiga gandar, hidung pendek menurun, jendela persegi kecil-kecil tebal, tangga belakang.
aset('kendaraan-antiranjau-amerika-04', { nama: 'Kendaraan antiranjau roda enam', kelompok: RANJAU, acuan: 'Cougar 6×6', tahun: 2004, ukuran: [2.74, 7.08, 2.64], buka: ['bukaa', 'bukaal', 'palkal', 'palkar', 'menara'] }, K => {
  const C = CAT('#ab9a72'), C2 = CAT('#978761'), R = .58, zJ = [1.86, 2.26], pj = segi(-1.38, -.82, ...zJ, .06), jen = [[-.2, .3], [.62, 1.12], [1.44, 1.94], [2.26, 2.76]];
  const H = badanKaca(K, { sisi: [[-3.0, .8], [-3.32, 1.0], [-3.3, 1.42], [-2.2, 1.62], [-1.85, 2.34], [-1.7, 2.46], [3.36, 2.46], [3.44, 2.3], [3.44, 1.1], [3.1, .74]], tampang: [[.4, .74], [1.14, 1.3], [1.18, 2.1], [1.08, 2.462]], denah: [[.72, -3.32], [.86, -2.35], [1.18, -1.8], [1.18, 3.44]] }, C, C2, { tebal: .08, rongga: kotak(9, 5.0, 1.7, 0, .85, 1.86), lubang: [silinder(.34, 1, 0, -.1, 2.4)], buka: { bukaa: `${kotak(9, 4.86, 2, 0, .92, 3.35)} | add(${kotak(4, 4.86, 1.2, -3.05, .92, 1.91)})` } },
    J => { J.depan(segi(-.98, -.06, 1.78, 2.22), -1.5).depan(segi(.06, .98, 1.78, 2.22), -1.5).samping(pj, { part: 'pintu' }); jen.forEach(q => J.samping(segi(...q, ...zJ, .06), { sisi: 1 }).samping(segi(...q, ...zJ, .06), { sisi: -1, part: 'bukaa' })); });
  rangkaBawah(K, -3.1, 3.2, .72); semuaRoda(K, { x: 1.08, ys: [-2.4, 1.2, 2.5], R, Wd: .38, cat: C, suspensi: 'daun' });
  isiKabin(K, { jok: [[-.55, -1.05, 1.28, 'sopir'], [.55, -1.05, 1.28, 'komandan']], lantai: .92, setir: [-.55, -1.42, 1.62], dasbor: { y: -1.68, z: 1.56, w: 1.8 }, lantaiKotak: [1.3, 5.0, .03, 0, .8, .905] });
  bangkuDua(K, { x: .76, y0: -.3, y1: 3.1, z: 1.28, lantai: .92, n: 5, sandar: .3 });
  DUA.forEach(([s, sd]) => {
    spatborKotak(K, `spatbor_${sd}`, s, -2.4, R, [.72, 1.34], [-3.2, -1.62], 1.38, C, { zb: .72 });
    K.add(`spatbor_belakang_${sd}`, prismaX(pita([[.42, .9], [.6, 1.26], [3.1, 1.26], [3.3, .92]], .03), s > 0 ? .95 : -1.33, s > 0 ? 1.33 : -.95), C);
    peti(K, `peti_${sd}`, s * 1.14, -.35, 1.02, .34, 1.1, .5, C2); spion(K, `spion_${sd}`, s, s * 1.12, -1.72, 1.9); injakan(K, `injak_${sd}`, s, s * 1.12, -1.1, [.86, 1.14]);
    K.ulang(`baut_${sd}`, silinder(.018, .02, 0, 0, 0, 'x', 6), deret(-.4, 3.2, 13).flatMap(y => [1.72, 2.36].map(z => [s * (H.x(y, z) + .004), y, z])), BESI);
    lampuBelakang(K, `lampu_belakang_${sd}`, s * 1.02, 3.45, 1.3); tutup(K, `palka${sd}`, [s * .5, 2.4, 2.46], { p: .7, a: .5, cat: C2 });
  });
  pintuJendela(H, 'pintu', [-1.52, -.68], [1.24, 2.38], pj, C2);
  kisi(K, 'radiator', 0, H.y(1.18, -1) - .02, 1.2, 1.05, .34, C2, { bidang: 'depan', bilah: 6 }); lampuPasang(K, .98, -3.22, 1.14, C2, 1, 'kotak'); bemper(K, 'bemper', -3.42, .82, 2.3, .28, C2);
  H.tempel('kap', kotak(1.2, .7, 2, 0, -2.75, 1.5), .02, C2);
  H.belakang('pintubl', [-.86, -.02], [1.0, 2.36], C2, { engsel: 'kiri', jendela: null }); H.belakang('pintubr', [.02, .86], [1.0, 2.36], C2, { engsel: 'kanan', jendela: null });
  K.add('tangga', gabung([...[-.36, .36].map(x => pipa([[x, 3.4, 1.0], [x, 3.58, .38]], .02)), ...[.45, .68, .9].map(z => kotak(.72, .1, .03, 0, 3.58 - (z - .38) * .29, z))]), BESI);
  cincinTembak(K, 0, -.1, 2.45, C2, { r: .42, tinggi: .5, k: .95 }); K.berdiri(0, -.1, 1.1, 'penembak'); antena(K, 'antena_a', -.95, -1.4, 2.45, 1.8); antena(K, 'antena_b', .95, 3.1, 2.45, 1.8);
  K.pindah('bukaa', /^(baut_l|antena)/);
});
// Ciri: moncong truk komersial tinggi membulat, kotak lapis baja tinggi terpisah di belakang kabin, kubah penembak bersegi berkaca, pintu belakang ram kecil.
aset('kendaraan-antiranjau-amerika-07', { nama: 'Kendaraan antiranjau moncong truk', kelompok: RANJAU, acuan: 'MaxxPro', tahun: 2007, ukuran: [2.59, 6.45, 3.05] }, K => {
  const C = CAT('#b0a079'), C2 = CAT('#9a8b67'), R = .58, zJ = [1.82, 2.34], pj = [[-1.12, 1.8], [-.42, 1.8], [-.42, 2.32], [-.94, 2.32]];
  const H = badanKaca(K, { sisi: [[-1.42, 1.0], [-1.5, 1.66], [-1.02, 2.5], [-.88, 2.62], [3.1, 2.62], [3.2, 2.46], [3.2, 1.2], [2.9, .84], [-1.2, .84]], tampang: [[.42, .84], [1.1, 1.36], [1.16, 2.1], [1.02, 2.622]], denah: [[.92, -1.5], [1.16, -.95], [1.16, 3.2]] }, C, C2, { tebal: .08, rongga: kotak(9, 4.4, 1.7, 0, .9, 1.96), lubang: [silinder(.36, 1, 0, .55, 2.6)] },
    J => { J.depan(segi(-.92, -.05, 1.78, 2.34), -.7).depan(segi(.05, .92, 1.78, 2.34), -.7).samping(pj, { part: 'pintu' }); [[.45, .95], [1.95, 2.45]].forEach(q => J.samping(segi(...q, 1.92, 2.3, .05))); });
  rangkaBawah(K, -3.1, 3.0, .72); semuaRoda(K, { x: 1.06, ys: [-2.2, 2.0], R, Wd: .38, cat: C, suspensi: 'daun' });
  // moncong mesin
  const M2 = new Badan(K, 'M', { sisi: [[-2.98, .92], [-3.05, 1.2], [-2.95, 1.62], [-2.5, 1.74], [-1.36, 1.84], [-1.36, .92]], tampang: [[.6, .92], [.68, 1.3], [.62, 1.7], [.44, 1.842]], denah: [[.52, -3.05], [.68, -2.7], [.74, -1.36]] });
  M2.jadi('moncong', C); kisi(K, 'radiator', 0, M2.y(1.3, -1) - .015, 1.3, .8, .56, HITAM, { bidang: 'depan', bilah: 9 }); M2.tempel('kap_garis', kotak(.9, 1.1, 3, 0, -2.0, 1.8), .014, C2);
  isiKabin(K, { jok: [[-.52, -.3, 1.44, 'sopir'], [.52, -.3, 1.44, 'komandan']], lantai: 1.02, setir: [-.52, -.68, 1.74], dasbor: { y: -.96, z: 1.62, w: 1.8 }, lantaiKotak: [1.4, 4.2, .03, 0, .95, 1.005] });
  bangkuDua(K, { x: .74, y0: .5, y1: 2.95, z: 1.44, lantai: 1.02, n: 3, sandar: .4 });
  DUA.forEach(([s, sd]) => {
    spatbor(K, `spatbor_${sd}`, s, -2.2, R, .72, [.6, 1.27], C, { a0: 15, a1: 165, t: .03, ekor: [[-1.4, .78]] });
    K.add(`spatbor_belakang_${sd}`, prismaX(pita([[1.2, .95], [1.42, 1.28], [2.58, 1.28], [2.8, .95]], .03), s > 0 ? .9 : -1.27, s > 0 ? 1.27 : -.9), C);
    lampuKotak(K, `lampu_${sd}`, s * .96, -2.9, 1.16, C2, { w: .26, h: .18, jaga: false }); K.add(`lampu_kaki_${sd}`, kotak(.4, .1, .08, s * .8, -2.86, 1.06), C2);
    peti(K, `peti_${sd}`, s * 1.12, .55, 1.02, .3, 1.2, .46, C2); spion(K, `spion_${sd}`, s, s * 1.0, -1.32, 1.9, { h: .4 }); injakan(K, `injak_${sd}`, s, s * 1.1, -.68, [.8, 1.1]); lampuBelakang(K, `lampu_belakang_${sd}`, s * 1.0, 3.22, 1.36);
    H.pelat(`pelat_${sd}`, s, [.2, 3.0], [1.4, 1.78], .05, C2, .06);
  });
  pintuJendela(H, 'pintu', [-1.28, -.28], [1.14, 2.5], pj, C2, { buang: mukaMiring(-1.5, .48, 1.0, 1.66, 2.5) }); bemper(K, 'bemper', -3.14, .82, 2.3, .28, C2);
  H.belakang('ram', [-.72, .72], [1.1, 2.42], C2);
  // kubah penembak bersegi berkaca
  cincinTembak(K, 0, .55, 2.61, C2, { r: .46, tinggi: .56, k: .95, atap: false }); K.berdiri(0, .55, 1.24, 'penembak');
  antena(K, 'antena_a', -.9, 2.9, 2.61, 1.8); antena(K, 'antena_b', .9, 2.9, 2.61, 1.8);
  knalpot(K, 'knalpot', [[.72, -1.5, 1.4], [.95, -1.45, 1.4], [1.0, -1.42, 1.9], [1.0, -1.42, 2.7]], .05);
});
// Ciri: kap menurun lebar menyatu spatbor, kabin empat pintu berkaca kecil, sisi miring, bak barang pendek di belakang.
aset('kendaraan-antiranjau-ringan-09', { nama: 'Kendaraan antiranjau serba medan', kelompok: RANJAU, acuan: 'Oshkosh M-ATV', tahun: 2009, ukuran: [2.49, 6.27, 2.7] }, K => {
  const C = CAT('#b0a079'), C2 = CAT('#9a8b67'), R = .58, zJ = [1.68, 2.08];
  const pa = [[-.98, 1.64], [-.28, 1.64], [-.28, 2.06], [-.78, 2.06]], pb = segi(.12, .78, 1.64, 2.06, .06);
  const H = badanKaca(K, { sisi: [[-2.7, .78], [-3.0, 1.02], [-2.95, 1.36], [-1.4, 1.6], [-1.0, 2.2], [-.86, 2.28], [1.25, 2.28], [1.5, 1.7], [1.56, .8]], tampang: [[.4, .78], [1.02, 1.12], [1.1, 1.5], [.86, 2.282]], denah: [[.78, -3.0], [.98, -2.2], [1.1, -1.2], [1.1, 1.56]], arch: [{ y: -2.05, r: .68, z: R, xin: .74, tinggi: .66, gaya: 'trapesium' }] }, C, C2, { tebal: .08, rongga: kotak(9, 2.6, 1.5, 0, .1, 1.62), lubang: [silinder(.36, 1, 0, .2, 2.28)] },
    J => J.depan(segi(-.84, -.05, 1.72, 2.1), -.7).depan(segi(.05, .84, 1.72, 2.1), -.7).samping(pa, { part: 'pintua' }).samping(pb, { part: 'pintub' }).belakang(segi(-.3, .3, 1.8, 2.05), .9));
  rangkaBawah(K, -2.8, 3.0, .74); semuaRoda(K, { x: 1.04, ys: [-2.05, 1.95], R, Wd: .4, cat: C });
  isiKabin(K, { jok: [[-.5, -.4, 1.12, 'sopir'], [.5, -.4, 1.12, 'komandan'], [-.5, .62, 1.12, 'pasukan kiri'], [.5, .62, 1.12, 'pasukan kanan']], lantai: .92, setir: [-.5, -.78, 1.44], dasbor: { y: -1.04, z: 1.42, w: 1.6 }, lantaiKotak: [1.6, 2.5, .03, 0, .1, .905] });
  pintuJendela(H, 'pintua', [-1.1, -.12], [1.0, 2.16], pa, C2); pintuJendela(H, 'pintub', [-.06, .92], [1.0, 2.16], pb, C2);
  // bak barang + spatbor belakang
  K.add('bak', `${kotak(1.9, 1.3, .06, 0, 2.24, 1.28)} | add(${kotak(.05, 1.3, .3, -.93, 2.24, 1.44)}) | add(${kotak(.05, 1.3, .3, .93, 2.24, 1.44)}) | add(${kotak(1.9, .05, .3, 0, 2.87, 1.44)})`, C); peti(K, 'bak_peti', -.4, 2.1, 1.52, .8, .8, .42, C2); K.taruh('bak_ransel', [.5, 1.95, 1.31], 0, ransel(true)); K.taruh('bak_ransel', [.5, 2.45, 1.31], 0, ransel(true)); jeriken(K, 'jeriken', .12, 2.6, 1.31, C2);
  DUA.forEach(([s, sd]) => {
    K.add(`spatbor_belakang_${sd}`, prismaX(pita([[1.2, .9], [1.38, 1.22], [2.5, 1.22], [2.72, .92]], .035), s > 0 ? .84 : -1.25, s > 0 ? 1.25 : -.84), C); K.add(`spatbor_depan_${sd}`, prismaX(pita([[-2.78, .92], [-2.6, 1.24], [-1.5, 1.24], [-1.3, .92]], .035), s > 0 ? .84 : -1.25, s > 0 ? 1.25 : -.84), C);
    lampuBelakang(K, `lampu_belakang_${sd}`, s * .84, 2.9, 1.12); spion(K, `spion_${sd}`, s, s * .98, -1.1, 1.74, { h: .34 }); injakan(K, `injak_${sd}`, s, s * 1.0, -.6, [.82]); injakan(K, `injak_b_${sd}`, s, s * 1.0, .42, [.82]);
    lampuKotak(K, `lampu_${sd}`, s * .72, H.y(1.18, -1) - .01, 1.18, C2, { w: .26, h: .16, jaga: false });
  });
  kisi(K, 'radiator', 0, H.y(1.2, -1) - .015, 1.2, .74, .24, C2, { bidang: 'depan', bilah: 5 }); H.tempel('kap', kotak(1.2, 1.1, 2, 0, -2.15, 1.6), .022, C2); kisi(K, 'kisi_kap', 0, -2.0, H.z(0, -2.0) + .035, .7, .42, C2, { bilah: 5 });
  bemper(K, 'bemper', -3.06, .82, 1.9, .24, C2); bemper(K, 'bemper_belakang', 2.96, .86, 1.8, .2, C2, 1);
  K.add('serep', `${bubut([[.3, -.16], [.5, -.18], [.57, -.1], [.57, .1], [.5, .18], [.3, .16], [.3, -.16]], 26)} | rot(0,90,0) | rot(0,0,90) | move(.32,1.66,1.86)`, KARET); K.add('serep_naf', silinder(.3, .1, .32, 1.66, 1.86, 'y', 20), C);
  cincinTembak(K, 0, .2, 2.27, C2, { r: .42, tinggi: .5, k: .95 }); K.berdiri(0, .2, .92, 'penembak'); antena(K, 'antena_a', -.75, 1.1, 2.27, 1.8); antena(K, 'antena_b', .75, 1.1, 2.27, 1.8);
});
// Ciri: bus lapis baja: muka tegak berkaca dua besar, badan V panjang mulus, jendela pasukan kecil, ban serep, pintu belakang tunggal.
aset('kendaraan-antiranjau-australia-04', { nama: 'Pengangkut antiranjau Australia', kelompok: RANJAU, acuan: 'Bushmaster', tahun: 2004, ukuran: [2.48, 7.18, 2.65] }, K => {
  const C = CAT('#7d7a55'), C2 = CAT('#6a6847'), lr = [[belang(4, -3.5, 3.5, .5, 2.8, 4, .3), CAT('#5d6646')], [belang(13, -3.5, 3.5, .5, 2.8, 3, .22), CAT('#4b4636')]], R = .58;
  const pj = [[-2.12, 1.72], [-1.5, 1.72], [-1.5, 2.2], [-1.98, 2.2]], jen = [[-.55, -.05], [.4, .9], [1.35, 1.85], [2.3, 2.8]];
  const H = badanKaca(K, { sisi: [[-3.0, .72], [-3.38, .98], [-3.36, 1.4], [-2.62, 1.66], [-2.3, 2.3], [-2.12, 2.44], [3.4, 2.44], [3.5, 2.26], [3.5, 1.0], [3.1, .72]], tampang: [[.45, .72], [1.14, 1.2], [1.2, 1.7], [1.02, 2.442]], denah: [[.82, -3.38], [1.02, -2.9], [1.2, -2.1], [1.2, 3.5]], arch: [-2.35, 1.7].map(y => ({ y, r: .68, z: R, xin: .76, tinggi: .64 })) }, C, C2, { loreng: lr, bibir: .02, rongga: kotak(9, 5.6, 1.7, 0, .5, 1.84), lubang: [silinder(.32, 1, -.35, -.95, 2.42)] },
    J => { J.depan(segi(-1.0, -.05, 1.76, 2.26), -2.0).depan(segi(.05, 1.0, 1.76, 2.26), -2.0).samping(pj); jen.forEach(q => J.samping(segi(...q, 1.74, 2.1, .06))); J.belakang(segi(-.28, .28, 1.75, 2.1), 2.9, 'pintub'); });
  rangkaBawah(K, -3.0, 3.1, .66); semuaRoda(K, { x: 1.0, ys: [-2.35, 1.7], R, Wd: .38, cat: C, suspensi: 'daun' });
  isiKabin(K, { jok: [[.55, -1.58, 1.3, 'sopir'], [-.55, -1.58, 1.3, 'komandan']], lantai: .9, setir: [.55, -1.98, 1.58], dasbor: { y: -2.24, z: 1.54, w: 1.9 }, lantaiKotak: [1.4, 5.3, .03, 0, .6, .885] });
  bangkuDua(K, { x: .78, y0: -.6, y1: 3.1, z: 1.3, lantai: .9, n: 5, sandar: .34 });
  DUA.forEach(([s, sd]) => { spion(K, `spion_${sd}`, s, s * 1.06, -2.3, 1.9, { h: .4 }); peti(K, `peti_${sd}`, s * 1.02, -.35, .98, .34, 1.5, .44, C2); injakan(K, `injak_${sd}`, s, s * 1.12, -1.5, [.92, 1.2]); lampuBelakang(K, `lampu_belakang_${sd}`, s * 1.02, 3.51, 1.24); jeriken(K, `jeriken_${sd}`, s * .9, 3.62, 1.55, C2, 90); });
  kisi(K, 'radiator', 0, H.y(1.18, -1) - .015, 1.2, 1.1, .3, C2, { bidang: 'depan', bilah: 6 }); lampuPasang(K, .82, -3.36, 1.18, C2, .95, 'kotak'); bemper(K, 'bemper', -3.46, .84, 2.2, .3, C2); H.tempel('kap', kotak(1.4, .5, 2, 0, -3.0, 1.6), .02, C2);
  H.belakang('pintub', [-.5, .5], [.95, 2.28], C2, { engsel: 'kanan', jendela: kotak(.56, 3, .35, 0, 3.4, 1.925) });
  K.add('serep', `${bubut([[.3, -.16], [.5, -.18], [.57, -.1], [.57, .1], [.5, .18], [.3, .16], [.3, -.16]], 26)} | move(.45,2.3,2.62)`, KARET); K.add('serep_naf', silinder(.3, .12, .45, 2.3, 2.62, 'z', 20), C2);
  tutup(K, 'palkaa', [-.45, 1.0, 2.44], { p: .7, a: .5, cat: C2 }); tutup(K, 'palkab', [.45, 1.0, 2.44], { p: .7, a: .5, cat: C2 });
  cincinTembak(K, -.35, -.95, 2.43, C2, { r: .38, tinggi: .42, k: .9, perisai: false }); K.berdiri(-.35, -.95, 1.0, 'penembak'); antena(K, 'antena_a', -.9, 3.1, 2.43, 1.8); antena(K, 'antena_b', .9, 3.1, 2.43, 1.8);
});
// Ciri: kecil bersudut dengan kabin seperti kokpit, perut V, dua pintu depan, pelat modul bersekat, ban besar.
aset('kendaraan-antiranjau-inggris-12', { nama: 'Mobil patroli antiranjau Inggris', kelompok: RANJAU, acuan: 'Foxhound', tahun: 2012, ukuran: [2.1, 5.4, 2.35] }, K => {
  const C = CAT('#a49570'), C2 = CAT('#8f8160'), R = .5, pj = [[-1.02, 1.5], [-.4, 1.5], [-.4, 1.9], [-.84, 1.9]];
  const H = badanKaca(K, { sisi: [[-2.25, .62], [-2.52, .88], [-2.48, 1.18], [-1.42, 1.42], [-1.06, 2.02], [-.9, 2.1], [2.0, 2.1], [2.5, 1.62], [2.56, .95], [2.3, .62]], tampang: [[.34, .62], [.92, 1.02], [1.0, 1.4], [.8, 2.102]], denah: [[.62, -2.52], [.82, -1.9], [1.0, -1.1], [1.0, 2.1], [.86, 2.56]], arch: [-1.75, 1.6].map(y => ({ y, r: .58, z: R, xin: .62, tinggi: .56, gaya: 'trapesium' })) }, C, C2, { rongga: kotak(9, 3.4, 1.6, 0, .6, 1.5), lubang: [silinder(.3, 1, 0, .5, 2.1)] },
    J => J.depan(segi(-.74, -.04, 1.52, 1.94), -.8).depan(segi(.04, .74, 1.52, 1.94), -.8).samping(pj, { part: 'pintu' }).samping(segi(.55, 1.05, 1.56, 1.86, .05)));
  rangkaBawah(K, -2.2, 2.2, .6, .34); semuaRoda(K, { x: .86, ys: [-1.75, 1.6], R, Wd: .32, cat: C });
  isiKabin(K, { jok: [[.44, -.48, .95, 'sopir'], [-.44, -.48, .95, 'komandan']], lantai: .76, setir: [.44, -.86, 1.26], dasbor: { y: -1.1, z: 1.26, w: 1.5 }, lantaiKotak: [1.1, 3.2, .03, 0, .6, .745] });
  bangkuDua(K, { x: .58, y0: .35, y1: 1.95, z: .95, lantai: .76, n: 2, sandar: .3 });
  pintuJendela(H, 'pintu', [-1.14, -.24], [.94, 2.0], pj, C2, { buang: mukaMiring(-1.42, .36, .62, 1.42, 2.02) });
  DUA.forEach(([s, sd]) => { [[.0, .9], [.96, 1.86]].forEach(([a, b], i) => H.pelat(`modul_${sd}${i}`, s, [a, b], [1.12, 1.48], .06, i ? C2 : C, .08)); spion(K, `spion_${sd}`, s, s * .86, -1.1, 1.58); lampuBelakang(K, `lampu_belakang_${sd}`, s * .8, 2.56, 1.12); asap(K, `asap_${sd}`, s * .74, -.75, 2.12, s, { jumlah: 2 }); injakan(K, `injak_${sd}`, s, s * .9, -.7, [.72]); });
  kisi(K, 'radiator', 0, H.y(1.02, -1) - .015, 1.02, .8, .22, C2, { bidang: 'depan', bilah: 5 }); lampuPasang(K, .56, H.y(1.12, -1) + .3, 1.18, C2, .85, 'jaga'); bemper(K, 'bemper', -2.58, .74, 1.6, .22, C2); H.tempel('kap', kotak(1.1, .7, 2, 0, -1.95, 1.4), .02, C2);
  H.belakang('pintubl', [-.62, -.02], [.86, 1.86], C2, { engsel: 'kiri' }); H.belakang('pintubr', [.02, .62], [.86, 1.86], C2, { engsel: 'kanan' });
  cincinTembak(K, 0, .5, 2.09, C2, { r: .36, tinggi: .4, k: .85, perisai: false }); K.berdiri(0, .68, .76, 'penembak'); antena(K, 'antena', -.7, 1.7, 2.09, 1.7);
});
// Ciri: kap datar lebar bersudut, kabin empat pintu berkaca trapesium, roda menonjol besar, atap rata berpembidik.
aset('mobil-taktis-lapis-baja-19', { nama: 'Mobil taktis lapis baja 2019', kelompok: RANJAU, acuan: 'JLTV L-ATV', tahun: 2019, ukuran: [2.5, 6.2, 2.6] }, K => {
  const C = CAT('#66704f'), C2 = CAT('#566043'), R = .56, pa = [[-.86, 1.52], [-.2, 1.52], [-.2, 1.92], [-.66, 1.92]], pb = [[.1, 1.52], [.78, 1.52], [.72, 1.92], [.1, 1.92]];
  const H = badanKaca(K, { sisi: [[-2.55, .7], [-2.88, .96], [-2.84, 1.3], [-1.3, 1.5], [-.88, 2.06], [-.74, 2.14], [1.02, 2.14], [1.3, 1.62], [1.36, .7]], tampang: [[.5, .7], [1.0, 1.0], [1.08, 1.4], [.82, 2.142]], denah: [[.86, -2.88], [1.02, -2.3], [1.08, -1.2], [1.08, 1.36]], arch: [{ y: -1.92, r: .66, z: R, xin: .7, tinggi: .64, gaya: 'trapesium' }] }, C, C2, { tebal: .07, rongga: kotak(9, 2.3, 1.5, 0, .1, 1.5), lubang: [silinder(.34, 1, 0, .2, 2.1)] },
    J => J.depan(segi(-.8, -.05, 1.6, 1.98), -.6).depan(segi(.05, .8, 1.6, 1.98), -.6).samping(pa, { part: 'pintua' }).samping(pb, { part: 'pintub' }));
  rangkaBawah(K, -2.6, 2.9, .66); semuaRoda(K, { x: 1.03, ys: [-1.92, 1.95], R, Wd: .4, cat: HITAM });
  isiKabin(K, { jok: [[-.48, -.32, .98, 'sopir'], [.48, -.32, .98, 'komandan'], [-.48, .66, .98, 'pasukan kiri'], [.48, .66, .98, 'pasukan kanan']], lantai: .8, setir: [-.48, -.7, 1.3], dasbor: { y: -.94, z: 1.3, w: 1.6 }, lantaiKotak: [1.6, 2.2, .03, 0, .15, .785] });
  pintuJendela(H, 'pintua', [-.98, -.06], [.86, 2.04], pa, C2); pintuJendela(H, 'pintub', [0, .92], [.86, 2.04], pb, C2);
  // bak barang tertutup terpal
  K.add('bak', `${prismaX([[1.38, 1.14], [1.38, 1.62], [2.96, 1.56], [2.98, 1.14]], -.98, .98)} | bevel(sharp,0.025)`, C); K.add('bak_terpal', `${prismaX([[1.42, 1.6], [1.46, 1.98], [2.7, 1.92], [2.9, 1.54]], -.9, .9)} | bevel(sharp,0.05)`, KANVAS_TUA); K.ulang('bak_tali', kotak(1.84, .03, .03), [[0, 1.8, 1.955], [0, 2.4, 1.93]], HITAM);
  DUA.forEach(([s, sd]) => {
    K.add(`spatbor_belakang_${sd}`, prismaX(pita([[1.22, .86], [1.38, 1.16], [2.5, 1.16], [2.7, .88]], .035), s > 0 ? .82 : -1.25, s > 0 ? 1.25 : -.82), C); K.add(`spatbor_depan_${sd}`, prismaX(pita([[-2.62, .9], [-2.46, 1.2], [-1.38, 1.2], [-1.2, .88]], .035), s > 0 ? .84 : -1.25, s > 0 ? 1.25 : -.84), C);
    lampuBelakang(K, `lampu_belakang_${sd}`, s * .86, 2.98, 1.3); spion(K, `spion_${sd}`, s, s * .94, -1.0, 1.62, { h: .32 }); injakan(K, `injak_${sd}`, s, s * .98, -.5, [.74]);
    lampuKotak(K, `lampu_${sd}`, s * .78, H.y(1.12, -1) - .01, 1.12, C2, { w: .24, h: .16, jaga: false });
  });
  kisi(K, 'radiator', 0, H.y(1.12, -1) - .015, 1.12, .86, .24, C2, { bidang: 'depan', bilah: 5 }); H.tempel('kap', kotak(1.3, 1.1, 2, 0, -2.0, 1.5), .022, C2); kisi(K, 'kisi_kap', 0, -1.85, H.z(0, -1.85) + .035, .8, .4, C2, { bilah: 5 });
  bemper(K, 'bemper', -2.94, .78, 1.9, .24, C2); bemper(K, 'bemper_belakang', 3.0, .84, 1.7, .2, C2, 1);
  stasiun(K, 0, .2, 2.13, C2, { k: .95 }); antena(K, 'antena_a', -.72, .92, 2.13, 1.8); antena(K, 'antena_b', .72, .92, 2.13, 1.8);
});
// Ciri: truk kabin di atas mesin bermuka tegak dua kaca besar, kotak pasukan panjang terpisah berjendela, tiga gandar (1 + 2), ram belakang.
aset('kendaraan-antiranjau-rusia-14', { nama: 'Kendaraan antiranjau roda enam Rusia', kelompok: RANJAU, acuan: 'Typhoon-K 6×6 (KamAZ-63968)', tahun: 2014, ukuran: [2.55, 8.99, 3.3] }, K => {
  const C = CAT('#5c6547'), C2 = CAT('#4d563b'), R = .66, pj = [[-3.86, 1.98], [-3.12, 1.98], [-3.12, 2.56], [-3.7, 2.56]], jen = [[-1.6, -1.1], [-.5, 0], [.6, 1.1], [1.7, 2.2], [2.8, 3.3]];
  const H = badanKaca(K, { sisi: [[-4.2, .9], [-4.48, 1.2], [-4.4, 1.8], [-4.02, 2.74], [-3.86, 2.86], [-2.7, 2.86], [-2.6, 2.7], [-2.6, .9]], tampang: [[.8, .9], [1.14, 1.2], [1.2, 1.9], [1.04, 2.862]], denah: [[1.0, -4.48], [1.2, -4.1], [1.2, -2.6]], arch: [{ y: -3.0, r: .76, z: R, xin: .74, tinggi: .72 }] }, C, C2, { tebal: .08, rongga: kotak(9, 1.6, 1.4, 0, -3.5, 2.12) },
    J => J.depan(segi(-1.0, -.05, 1.94, 2.6), -3.7).depan(segi(.05, 1.0, 1.94, 2.6), -3.7).samping(pj, { part: 'pintu' }));
  const B = badanKaca(K, { sisi: [[-2.44, 1.0], [-2.48, 2.9], [-2.36, 3.02], [4.22, 3.02], [4.36, 2.84], [4.42, 1.2], [4.1, .92]], tampang: [[.7, .92], [1.18, 1.42], [1.24, 2.0], [1.06, 3.022]], denah: [[1.24, -2.48], [1.24, 4.42]], arch: [1.25, 2.75].map(y => ({ y, r: .76, z: R, xin: .74, tinggi: .74 })) }, C, C2, { n: 'B', nama: 'kotak', tebal: .08, rongga: kotak(9, 6.4, 1.8, 0, .9, 2.4) },
    J => { jen.forEach(q => J.samping(segi(...q, 2.08, 2.5, .06))); });
  rangkaBawah(K, -4.2, 4.2, .86); semuaRoda(K, { x: 1.04, ys: [-3.0, 1.25, 2.75], R, Wd: .42, cat: C });
  isiKabin(K, { jok: [[-.55, -3.28, 1.7, 'sopir'], [.55, -3.28, 1.7, 'komandan']], lantai: 1.44, setir: [-.55, -3.7, 2.04], dasbor: { y: -3.98, z: 1.94, w: 2.0 } });
  K.add('pasukan_lantai', kotak(1.7, 6.2, .03, 0, .9, 1.495), HITAM); bangkuDua(K, { x: .8, y0: -2.1, y1: 3.8, z: 1.85, lantai: 1.51, n: 7, sandar: .1 });
  pintuJendela(H, 'pintu', [-3.98, -2.98], [1.52, 2.72], pj, C2);
  DUA.forEach(([s, sd]) => {
    [[-2.2, -.9], [-.8, .4], [.5, 1.7], [1.8, 3.0], [3.1, 4.1]].forEach(([a, b], i) => B.pelat(`modul_${sd}`, s, [a, b], [1.56, 1.98], .05, i % 2 ? C : C2, .06)); spion(K, `spion_${sd}`, s, s * 1.1, -4.02, 2.1, { h: .5, w: .2 }); injakan(K, `injak_${sd}`, s, s * 1.1, -3.62, [1.0, 1.28]);
    peti(K, `peti_${sd}`, s * 1.0, -.6, 1.02, .4, 1.9, .5, C2); lampuBelakang(K, `lampu_belakang_${sd}`, s * 1.02, B.y(1.4) + .01, 1.4); lampuKotak(K, `lampu_${sd}`, s * .84, H.y(1.3, -1) - .01, 1.32, C2, { w: .34, h: .18, jaga: false });
  });
  kisi(K, 'radiator', 0, H.y(1.42, -1) - .015, 1.45, 1.1, .4, C2, { bidang: 'depan', bilah: 6 }); bemper(K, 'bemper', -4.5, .92, 2.4, .32, C2);
  B.belakang('ram', [-.85, .85], [1.24, 2.76], C2);
  [[-.5, -1.2], [.5, -1.2], [-.5, 1.6], [.5, 1.6]].forEach(([x, y], i) => tutup(K, `palka${'abcd'[i]}`, [x, y, 3.02], { p: .66, a: .6, cat: C2 }));
  stasiun(K, 0, -.2, 3.01, C2, { k: .95 }); antena(K, 'antena_a', -.95, 3.9, 3.01, 1.8); antena(K, 'antena_b', .95, 3.9, 3.01, 1.8);
});
/* ---------- TRUK LAPIS BAJA SOVIET TERBUKA ---------- */
// Ciri: moncong truk lapis baja panjang, bak pasukan terbuka bersisi miring dengan lubang tembak, senapan mesin di tepi depan.
function trukBajaSoviet(K, C, C2, { yd, yb, ys, R, X, w, zT, zk, yk, xm, Wd, bangku, z0 = .7, zj = z0 + .21, palka = false }) {
  const H = badanKaca(K, { sisi: [[yd + .15, z0 + .06], [yd, z0 + .5], [yk - .1, zk], [yk + .22, zT], [yb - .08, zT], [yb, z0 + .5], [yb - .25, z0]], tampang: [[.5, z0], [w * .92, z0 + .38], [w, zT - .5], [w * .86, zT + .002]], denah: [[xm * .8, yd], [xm, yk - .7], [w, yk + .1], [w, yb]] }, C, C2, { tebal: .035, rongga: kotak(9, yb - yk + .1, 2, 0, (yb + yk) / 2 + .12, z0 + 1.14), lubang: [kotak(w * 1.56, yb - yk - 1.02, 1.6, 0, (yb + yk) / 2 + .4, zT + .02, 0), ...(palka ? DUA.map(([s]) => kotak(.52, .62, .3, s * .43, yk + .67, zT, .03)) : [])] },
    J => J.depan(segi(-w * .72, -.05, zk + .14, zT - .1), yk + .6).depan(segi(.05, w * .72, zk + .14, zT - .1), yk + .6).samping(segi(yk + .32, yk + .72, zT - .42, zT - .16, .04), { part: 'pintu' }));
  rangkaBawah(K, yd + .1, yb - .1, z0 - .1, .38); semuaRoda(K, { x: X, ys, R, Wd, cat: C2, gaya: 'lama', suspensi: 'daun', pr: .58 });
  isiKabin(K, { jok: [[-.42, yk + .72, zj, 'sopir'], [.42, yk + .72, zj, 'komandan']], lantai: z0 + .07, setir: [-.42, yk + .38, zj + .36], dasbor: { y: yk + .12, z: zk - .06, w: w * 1.5 }, sandar: .36, lantaiKotak: [w * 1.2, yb - yk - .1, .03, 0, (yb + yk) / 2 + .08, z0 + .055] });
  bangkuDua(K, { x: w - .38, y0: yk + 1.35, y1: yb - .25, z: z0 + .475, lantai: z0 + .07, n: bangku, bahan: KAYU, sandar: 0, lebar: .36 });
  DUA.forEach(([s, sd]) => {
    spatbor(K, `spatbor_${sd}`, s, ys[0], R, R + .13, [xm * .82, X + Wd / 2 + .04], C, { a0: 20, a1: 160, ekor: [[yk + .1, z0 - .12]] }); K.add(`injakan_${sd}`, kotak(.3, ys[1] - yk - R - .4, .035, s * (X), (yk + .1 + ys[1] - R - .3) / 2, z0 - .12), C2);
    K.add(`spatbor_belakang_${sd}`, prismaX(pita([[ys[1] - R - .22, z0 - .1], [ys[1] - R + .02, 2 * R + .1], [ys.at(-1) + R - .02, 2 * R + .1], [ys.at(-1) + R + .2, z0]], .03), s > 0 ? w * .6 : -X - Wd / 2 - .04, s > 0 ? X + Wd / 2 + .04 : -w * .6), C);
    H.pintu(`pintu${sd}`, s, [yk + .2, yk + .9], [z0 + .42, zT - .08], C2, { engsel: 'depan', jendela: prismaX(segi(yk + .32, yk + .72, zT - .42, zT - .16, .04), s > 0 ? .3 : -9, s > 0 ? 9 : -.3) });
    K.ulang(`tembak_${sd}`, silinder(.065, .03, 0, 0, 0, 'x', 14), deret(yk + 1.6, yb - .5, bangku).map(y => [s * (H.x(y, zT - .3) + .01), y, zT - .3]), HITAM);
    lampuBulat(K, `lampu_${sd}`, s * X, ys[0] - .32, 2 * R + .2, .1, C2, { kaki: .12, jaga: true }); lampuBelakang(K, `lampu_belakang_${sd}`, s * w * .8, yb + .01, z0 + .55);
    K.ulang(`kap_kisi_${sd}`, kotak(.03, .04, .3), deret(yd + .5, yk - .5, 7).map(y => [s * (H.x(y, z0 + .42) + .01), y, z0 + .42]), HITAM);
  });
  kisi(K, 'radiator', 0, H.y(z0 + .36, -1) - .015, z0 + .36, xm * 1.05, .4, C2, { bidang: 'depan', bilah: 6 }); K.add('bemper', kotak(X * 2 + Wd * .6, .12, .2, 0, yd - .06, z0 - .02, .03), C2); kait(K, 'kait_l', -.38, yd - .1, z0 - .02, -1); kait(K, 'kait_r', .38, yd - .1, z0 - .02, -1);
  H.belakang('pintubl', [-.56, -.02], [z0 + .24, zT - .1], C2, { engsel: 'kiri' }); H.belakang('pintubr', [.02, .56], [z0 + .24, zT - .1], C2, { engsel: 'kanan' });
  K.add('r_mg_dudukan', `${silinder(.05, .1, 0, yk + .82, zT + .03, 'z', 12)}`, BESI); senapanMesin(K, 'r_mg_senapan', 0, yk + .82, zT + .36, { k: .95, tiang: .32 }); K.poros('mg', 0, yk + .82, zT, ['y', -1.2, 1.2]); K.berdiri(0, yk + 1.54, z0 + .07, 'penembak');
  antena(K, 'antena', w * .84, yk + .7, zT - .03, 1.7); return H;
}
aset('panser-angkut-50', { nama: 'Truk lapis baja roda enam Soviet', kelompok: DINGIN, acuan: 'BTR-152', tahun: 1950, ukuran: [2.32, 6.55, 2.36] }, K => trukBajaSoviet(K, W.soviet, W.soviet2, { yd: -3.2, yb: 3.25, ys: [-2.25, 1.25, 2.4], R: .54, X: .98, Wd: .32, w: 1.12, zT: 2.06, zk: 1.52, yk: -1.2, xm: .56, bangku: 5, z0: .74 }));
aset('panser-angkut-kecil-50', { nama: 'Mobil lapis baja angkut kecil Soviet', kelompok: DINGIN, acuan: 'BTR-40', tahun: 1950, ukuran: [1.9, 5.0, 2.2] }, K => trukBajaSoviet(K, CAT('#6d7449'), CAT('#5d6440'), { yd: -2.42, yb: 2.48, ys: [-1.55, 1.42], R: .48, X: .8, Wd: .28, w: .94, zT: 1.8, zk: 1.32, yk: -.86, xm: .48, bangku: 3, z0: .6, zj: .88, palka: true }));

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-roda.mjs', ASET); else daftarkan(ASET);
