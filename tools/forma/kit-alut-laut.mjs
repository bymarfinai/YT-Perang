// Kit alutsista LAUT, berkas 1 dari 7: ALAT KELUARGA (lambung, bangunan atas, tiang, meriam, peluncur, radar, pesawat geladak, lambung selam).
// Isi asetnya: -2 kuno & 1900–1918 · -3 Perang Dunia II · -4 Perang Dingin · -5 modern permukaan · -6 kapal selam & tanpa awak · -7 interior.
// Koordinat Sculta: HALUAN di −y, x kanan +, z atas; LUNAS di z = 0, garis air di z = draf. Letak memanjang ditulis u = 0 (ujung haluan) … 1 (ujung buritan).
// Pakai: node tools/forma/kit-alut-laut-<n>.mjs [kunci…]
import fs from 'node:fs';
import { Rakit, badan, sayap, sirip, rudal, f, M, hex, pts2, P, kotak, silinder, bola, pipa, prismaX, prismaZ, bubut, bubutY, loftZ, CAT, KAYU, KANVAS, TALI, HITAM, BESI, KARET, LAMPU, LAMPU_MERAH, BENING, tulis } from './alat-perang.mjs';
export * from './alat-perang.mjs';

export const DATA = {}, ASET = {};
export const PUTIH = CAT('#d9dad4', .6), HIJAU_LAMPU = M('skyglass', hex('#2c9a57'), .3), KACA_LAUT = M('glass', hex('#22303a'), .12, .3), GELAP = M('black', hex('#1d1f21'), .75, .1),
  BAJA = CAT('#4c5154', .5, .3), KUNINGAN = M('brass', hex('#b08a3a'), .35, .8), MERAH_LUNAS = CAT('#7c342b', .75), JINGGA = CAT('#c8622b', .6), GARIS_PUTIH = CAT('#e4e4dc', .8), GARIS_KUNING = CAT('#d9b43a', .8);
export const deretan = (a, b, n) => Array.from({ length: n }, (_, i) => (n > 1 ? a + ((b - a) * i) / (n - 1) : (a + b) / 2));
export const keliling = (n, r, fn, a0 = 0) => Array.from({ length: n }, (_, i) => { const t = a0 + (i * 2 * Math.PI) / n; return fn(r * Math.cos(t), r * Math.sin(t), (t * 180) / Math.PI, i); });
export const jumlah = a => a.reduce((x, y) => `${x} | add(${y})`);
const jepit = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** kurva halus monoton lewat titik kontrol [[x,y],…] → fungsi(x); lurus=true untuk patahan tajam */
export function kurva(T, lurus = false) {
  if (typeof T === 'number') return () => T;
  const n = T.length, d = T.slice(1).map((p, i) => (p[1] - T[i][1]) / ((p[0] - T[i][0]) || 1e-9));
  const g = T.map((_, i) => { const a = d[i - 1], b = d[i]; if (a === undefined) return b ?? 0; if (b === undefined) return a; return a * b <= 0 ? 0 : (2 * a * b) / (a + b); });
  return x => {
    if (x <= T[0][0]) return T[0][1];
    if (x >= T[n - 1][0]) return T[n - 1][1];
    let i = 0;
    while (i < n - 2 && T[i + 1][0] <= x) i++;
    const h = T[i + 1][0] - T[i][0];
    if (h < 1e-9) return T[i + 1][1];
    const t = (x - T[i][0]) / h;
    if (lurus) return T[i][1] + (T[i + 1][1] - T[i][1]) * t;
    const t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * T[i][1] + (t3 - 2 * t2 + t) * h * g[i] + (-2 * t3 + 3 * t2) * T[i + 1][1] + (t3 - t2) * h * g[i + 1];
  };
}

/** Kapal: perakit dengan daftar part (poros, gerak, anak) yang terisi sendiri. */
export class Kapal extends Rakit {
  constructor(kunci) {
    super(kunci);
    Object.assign(this, { poros: {}, gerak: {}, anak: {}, titik: { duduk: [], berdiri: [], kamera: [] }, warna: {} });
  }
  unik(n) { const k = this.nama.get(n) || 0; this.nama.set(n, k + 1); return k ? `${n}_v${k}` : n; }
  ulangSkala(nama, bentuk, titik, bahan, putar, skala) { this.isi.push({ nama: this.unik(nama), bentuk, bahan, titik, putar, skala }); }
  get baris() {
    const t3 = a => `[${a.map(p => P(...p)).join(',')}]`, out = [];
    this.isi.forEach(q => {
      if (q.temp) return out.push(q.temp);
      if (!q.titik) return out.push(`${q.nama} = ${q.bentuk} | ${q.bahan}`);
      for (let i = 0; i < q.titik.length; i += 250) {
        const n = q.titik.length > 250 ? `${q.nama}_k${i / 250}` : q.nama, rot = q.putar ? `, rot=${t3(q.putar.slice(i, i + 250))}` : '', sk = q.skala ? `, scale=${t3(q.skala.slice(i, i + 250))}` : '';
        out.push(`${n} = inst(${q.bentuk} | ${q.bahan}, at=${t3(q.titik.slice(i, i + 250))}${rot}${sk}, name="${n}")`);
      }
    });
    return out;
  }
  /** daftarkan part gerak: poros dalam koordinat Sculta */
  part(id, [x, y, z], gerak, anak) { this.poros[id] = [x, z, -y].map(v => +(+v).toFixed(3)); if (gerak) this.gerak[id] = gerak; if (anak) this.anak[id] = anak; }
  y(u) { return (u - .5) * this.L; }

  /* =========================== LAMBUNG ===========================
     L,B,D,T = panjang, lebar, tinggi geladak tengah, draf.
     dek   [[u,z],…]  garis geladak dilihat dari samping (dua titik ber-u sama = undakan)
     haluan [[z,maju],…] ujung depan tiap ketinggian: jarak mundur dari titik terdepan · buritan idem dari titik terbelakang
     masuk/keluar = bagian panjang yang meruncing di depan/belakang · tajam [air, geladak] pangkat keruncingan (1 = lurus, 2,5 = gemuk)
     tr [[z,rasio],…] lebar cermin buritan · bulat = pangkat pembulatan buritan · tampang [[z,rasio],…] setengah lebar tiap ketinggian (patahan tajam) */
  lambung(o) {
    const { L, B, D, T } = Object.assign(this, { L: o.L, B: o.B, D: o.D, T: o.T });
    const dek = o.dek || [[0, D], [1, D]], zMaks = Math.max(...dek.map(p => p[1])) + (o.tambah ?? 0), g = o.garis ?? Math.max(.12, D * .035);
    const hal = kurva(o.haluan || [[0, L * .04], [T, L * .02], [zMaks, 0]], o.haluanLurus), bur = kurva(o.buritan || [[0, L * .1], [T * .8, L * .02], [T, L * .01], [zMaks, 0]], o.buritanLurus);
    const rb = o.bilga ?? T * .55, datar = o.datar ?? .72, tegak = z => (z >= rb ? 1 : datar + (1 - datar) * Math.sqrt(1 - (1 - z / rb) ** 2));
    const mid = o.tampang ? kurva(o.tampang, true) : z => tegak(z) * (z > T ? 1 + (o.mekar ?? 0) * ((z - T) / (D - T)) : 1);
    const [t0, t1] = o.tajam || [1.45, 2], Le = kurva(o.masuk ?? .42), Lx = kurva(o.keluar ?? .35), tr = kurva(o.tr ?? [[0, .1], [T, .55], [D, .7]]), q = o.bulat ?? 2;
    const runc = z => t0 + (t1 - t0) * jepit((z - T * .3) / (zMaks - T * .3)), cu = o.ujung ?? .05;
    this.hb = (y, z) => {
      const a = -L / 2 + hal(z), b = L / 2 - bur(z), t = jepit((y - a) / (Le(z) * L)), s = jepit((b - y) / (Lx(z) * L)), r = tr(z);
      return Math.max(cu, (B / 2) * mid(z) * (1 - (1 - t) ** runc(z)) * (r + (1 - r) * (1 - (1 - s) ** q)));
    };
    this.ujung = z => [-L / 2 + hal(z), L / 2 - bur(z)];
    const bd = o.bundar ?? 0;
    if (bd) { const hb0 = this.hb; this.hb = (y, z) => { const b = L / 2 - bur(z), s = jepit((b - y) / (bd * L)); return Math.max(cu, hb0(y, z) * Math.sqrt(1 - (1 - s) ** 2)); }; }
    const n = o.titik ?? 30, bagi0 = Array.from({ length: n }, (_, i) => { const t = i / (n - 1); return .5 * t + .5 * (t < .5 ? 2 * t * t * (t < .5 ? 1 : 0) : 1 - 2 * (1 - t) ** 2); }), bagi = bd ? [...bagi0.slice(0, -1), 1 - bd * .45, 1 - bd * .22, 1 - bd * .08, 1 - bd * .015, 1].sort((a, b) => a - b) : bagi0;
    this.garisAir = (z, d = 0) => { const [a, b] = this.ujung(z), ys = bagi.map(t => a + d + (b - a - 2 * d) * t); return [...ys.map(y => [Math.max(this.hb(y, z) - d, .03), y]), ...ys.map(y => [-Math.max(this.hb(y, z) - d, .03), y]).reverse()]; };
    const tingkat = (zs, d = 0) => loftZ([...new Set(zs.map(z => +z.toFixed(4)))].sort((a, b) => a - b).map(z => [z, this.garisAir(z, d)]));
    const patah = (o.tampang || []).map(p => p[0]).filter(z => z > T + g && z < zMaks - .05);
    this.temp('atas', tingkat([...deretan(T + g, zMaks + .02, o.aras ?? 5), ...patah]));
    const W = this.warna, zb = [0, .04, .13, .28, .45, .65, .85, 1].map(k => k * T);
    if (!o.tanpaBawah) { this.add('lunas', tingkat(zb), W.bawah || MERAH_LUNAS); this.add('garis_air', tingkat([T, T + g]), W.garis || GELAP); }
    // garis geladak → potongan
    const Y = u => this.y(u), gd = dek.map(([u, z]) => [Y(u), z]);
    this.dz = u => { const i = dek.findIndex((p, k) => k < dek.length - 1 && u >= p[0] && u < dek[k + 1][0]); if (i < 0) return u < dek[0][0] ? dek[0][1] : dek.at(-1)[1]; const a = dek[i], b = dek[i + 1]; return a[1] + ((b[1] - a[1]) * (u - a[0])) / (b[0] - a[0]); };
    const rapi = [[-L / 2 - 3, gd[0][1]], ...gd, [L / 2 + 3, gd.at(-1)[1]]].filter((p, i, a) => !i || p[0] !== a[i - 1][0] || p[1] !== a[i - 1][1]);
    const datarSemua = rapi.every(p => Math.abs(p[1] - zMaks) < .001);
    if (!datarSemua) this.temp('langit', prismaX([...rapi, [L / 2 + 3, zMaks + 4], [-L / 2 - 3, zMaks + 4]], -B, B));
    let kulit = datarSemua ? '_atas' : '_atas | cut(_langit)';
    if (o.lubang) o.lubang.forEach(l => (kulit += ` | cut(${l})`));
    this.temp('kulit', kulit);
    if (W.belang) {   // kamuflase: potongan warna besar pada kulit yang sama; belang = [[bahan, [[u,z],…]],…]
      const pt = W.belang.map(([, q], i) => (this.temp('belang' + i, prismaX(q.map(([u, z]) => [Y(u), z]), -B, B)), '_belang' + i));
      this.add('lambung', `_kulit${pt.map(p => ` | cut(${p})`).join('')}`, W.lam);
      W.belang.forEach(([b], i) => this.add('lambung_belang', `_kulit | intersect(${pt[i]})${pt.slice(0, i).map(p => ` | cut(${p})`).join('')}`, b));
    } else this.add('lambung', '_kulit', W.lam);
    // lembar geladak per ruas (di atas undakan masing-masing)
    if (!o.tanpaGeladak) {
      const ruas = []; let r = [gd[0]];
      for (let i = 1; i < gd.length; i++) { if (gd[i][0] === gd[i - 1][0]) { ruas.push(r); r = [gd[i]]; } else r.push(gd[i]); }
      ruas.push(r);
      ruas.filter(r => r.length > 1).forEach((r, i) => {
        const z0 = Math.min(...r.map(p => p[1])), z1 = Math.max(...r.map(p => p[1]));
        r = r.map((p, k) => [p[0] + (k === 0 && i > 0 ? .02 : k === r.length - 1 && i < ruas.length - 1 ? -.02 : 0), p[1]]);
        this.add('geladak_' + i, `${tingkat(z1 - z0 > .1 ? deretan(z0 - .06, z1 + .03, 3) : [z0 - .06, z1 + .03], o.tepiDek ?? Math.min(.18, B * .02))} | intersect(${prismaX([...r.map(([y, z]) => [y, z - .012]), ...r.map(([y, z]) => [y, z + .028]).reverse()], -B, B)})${(o.lubang || []).map(l => ` | cut(${l})`).join('')}`, (o.bahanDek || [])[i] || W.dek);
      });
    }
    return this;
  }
  /** garis sejajar tepi geladak/lambung: [[x,y,z],…] sisi s, masuk = jarak ke dalam */
  tepi(s, u0, u1, n = 12, zf = u => this.dz(u), masuk = .2) { return deretan(u0, u1, n).map(u => { const z = zf(u); return [s * Math.max(this.hb(this.y(u), z) - masuk, .05), this.y(u), z]; }); }
  /** pagar: tiang + kawat mengikuti titik-titik 3D */
  pagar(nama, titik, { h = 1.05, jarak = 2.2, r = .022 + this.L * .00009, kawat = 2, bahan = this.warna.pagar || this.warna.atas || BAJA } = {}) {
    const d = [0]; titik.slice(1).forEach((p, i) => d.push(d[i] + Math.hypot(...p.map((v, k) => v - titik[i][k]))));
    const tot = d.at(-1), n = Math.max(1, Math.round(tot / jarak)), di = s => { let i = 0; while (i < d.length - 2 && d[i + 1] < s) i++; const t = (s - d[i]) / (d[i + 1] - d[i] || 1); return titik[i].map((v, k) => v + (titik[i + 1][k] - v) * t); };
    this.ulang(nama + '_tiang', kotak(r * 1.7, r * 1.7, h, 0, 0, h / 2), deretan(0, tot, n + 1).map(di), bahan);
    for (let k = 1; k <= kawat; k++) this.add(nama + '_kawat', pipa(titik.map(([x, y, z]) => [x, y, z + (h * k) / kawat - r]), r * .8), bahan);
  }
  pagarTepi(u0, u1, o = {}) { [-1, 1].forEach(s => this.pagar('pagar_tepi', this.tepi(s, u0, u1, o.n ?? Math.max(3, Math.round(((u1 - u0) * this.L) / 6)), o.z, o.masuk ?? .22), o)); }
  /** pelat pelindung (bulwark) di tepi geladak dari u0 ke u1 setinggi h */
  bulwark(u0, u1, h, { t = .08, n = 14, bahan = this.warna.lam, mekar = 0, tutup = u0 < .01 } = {}) {
    [-1, 1].forEach(s => {
      const a = deretan(u0, u1, n).map(u => { const y = Math.max(this.y(u), this.ujung(this.dz(u))[0] + .02), z = this.dz(u); return [s * this.hb(y, z), y, z]; });
      this.add('bulwark', `sheet([${[-.12, h].map((d, i) => `[${a.map(([x, y, z]) => P(Math.sign(s) * Math.max(Math.abs(x) - t / 2 + (i ? mekar : 0), .02), y - (i ? mekar * .6 : 0), z + d)).join(',')}]`).join(',')}], t=${f(t)})`, bahan);
    });
  }
  /** strip/rusuk mengikuti lambung pada ketinggian zf */
  strip(nama, u0, u1, zf, r, bahan, n = 18) { [-1, 1].forEach(s => this.add(nama, pipa(this.tepi(s, u0, u1, n, zf, -r * .3), r), bahan)); }
  /** tempelkan bentuk (menghadap +x lokal) di sisi lambung: letak [[u,z],…] kedua sisi */
  tempel(nama, bentuk, letak, bahan, { keluar = 0, sisi = [-1, 1] } = {}) {
    const at = [], rot = [];
    sisi.forEach(s => letak.forEach(([u, z]) => {
      const y = this.y(u), d = .4, a = (Math.atan2(this.hb(y + d, z) - this.hb(y - d, z), 2 * d) * 180) / Math.PI;
      at.push([s * (this.hb(y, z) + keluar), y, z]); rot.push([0, 0, s > 0 ? -a : 180 + a]);
    }));
    this.ulang(nama, bentuk, at, bahan, rot);
  }
  tingkap(u0, u1, n, dz, r = .2) { this.tempel('tingkap', silinder(r, .08, 0, 0, 0, 'x', 10), deretan(u0, u1, n).map(u => [u, this.dz(u) - dz]), KACA_LAUT); this.tempel('tingkap_bingkai', `torus(${f(r * 1.08)},${f(r * .22)},segs=10,rings=6) | rot(0,90,0)`, deretan(u0, u1, n).map(u => [u, this.dz(u) - dz]), this.warna.lam); }
  jangkar(u, dz, k = 1, { sisi = [-1, 1], bahan = BAJA } = {}) {
    const z = this.dz(u) - dz;
    this.tempel('ulup', `cyl(${f(.42 * k)},.14,segs=14,axis=x)`, [[u, z + .25 * k]], this.warna.lam, { sisi });
    this.tempel('jangkar', `${kotak(.16 * k, .2 * k, 1.7 * k, .1 * k, 0, -.45 * k)} | add(${prismaX([[-.85, -1.0], [0, -1.55], [.85, -1.0], [.6, -.95], [0, -1.2], [-.6, -.95]].map(p => p.map(v => v * k)), .02 * k, .26 * k)})`, [[u, z]], bahan, { sisi });
  }
  /** sekoci ber-davit di dua sisi pada geladak z: letak [[x,u,z],…] */
  sekoci(letak, { L = 7, B = 2.1, davit = true, tutup = KANVAS, badanSekoci = PUTIH } = {}) {
    const T = B * .42, penampangS = (a, h, o) => Array.from({ length: 9 }, (_, i) => { const t = (i / 8) * Math.PI; return [-a * Math.cos(t), -h * Math.sin(t) ** .8 + o]; });
    const st = [[-.5, .06, .75, .16], [-.42, .55, .9, .08], [-.2, .95, 1, 0], [.15, 1, 1, 0], [.4, .75, .95, .06], [.5, .3, .8, .14]];
    const lam = `loft([${st.map(([y, a, h, o]) => `(${f(y * L)},${pts2(penampangS((a * B) / 2, h * T, o * T))})`).join(',')}]) | rot(90,0,0) | scale(1,-1,1)`;
    const at = letak.map(([x, u, z]) => [x, this.y(u), z ?? this.dz(u)]);
    this.ulang('sekoci', lam, at.map(([x, y, z]) => [x, y, z + T * 1.15]), badanSekoci);
    const tutupan = k => [...st.map(([y, a]) => [(a * B * k) / 2, y * L * (k > .8 ? .97 : .9)]), ...st.map(([y, a]) => [(-a * B * k) / 2, y * L * (k > .8 ? .97 : .9)]).reverse()];
    this.ulang('sekoci_terpal', loftZ([[0, tutupan(.96)], [B * .07, tutupan(.75)], [B * .15, tutupan(.12)]]), at.map(([x, y, z]) => [x, y, z + T * 1.2]), tutup);
    if (davit) {
      const h = T + 1.7, dv = s => `${pipa([[-s * B * .62, 0, 0], [-s * B * .62, 0, h * .75], [-s * B * .4, 0, h], [s * B * .1, 0, h + .12]], .09)} | add(${silinder(.02, h - T, s * B * .05, 0, (h + T) / 2 + .25)})`;
      [-1, 1].forEach(s => { const q = at.filter(p => Math.sign(p[0]) === s); if (q.length) this.ulang('davit', dv(s), q.flatMap(([x, y, z]) => [[x, y - L * .33, z], [x, y + L * .33, z]]), this.warna.atas || BAJA); });
    }
  }
  /** Blok bangunan atas: u0..u1, lebar w, tinggi h, dasar z (bawaan geladak). miring [depan, belakang, sisi] = kemiringan ke dalam (m) sampai puncak; pot = [depan, belakang] potongan sudut (m); bulat = [jari depan, jari belakang].
      jend = {z, h, depan, sisi (u panjang ruas), tiang}: pita kaca anjungan · tingkap = [[tinggi, n], …] · pintu = n · pagar = pagar di atapnya. → z atap */
  blok(nama, u0, u1, w, h, o = {}) {
    (this.dataBlok ||= {})[nama] = { u0, u1, w, h, o }; const y0 = o.y ? o.y[0] : this.y(u0), y1 = o.y ? o.y[1] : this.y(u1), z = this.dataBlok[nama].z = o.z ?? this.dz((u0 + u1) / 2) - .05, [mf, mb, ms] = o.miring || [0, 0, 0], [pf, pb] = o.pot || [0, 0], [rf, rb] = o.bulat || [0, 0], x0 = o.x ?? 0, bahan = o.bahan || this.warna.atas;
    const denah = (k, d = 0) => {   // k = 0 dasar … 1 puncak, d = menggembung keluar
      const a = Math.max(w / 2 - ms * k + d, .05), y = [y0 + mf * k - d, y1 - mb * k + d];
      const sudut = (sx, sy, p, r) => {
        const yy = sy < 0 ? y[0] : y[1], c = Math.min(p || r, a * .98, (y[1] - y[0]) * .48);
        if (r) return Array.from({ length: 6 }, (_, i) => { const t = (i / 5) * Math.PI / 2; return [sx * (a - c + c * Math.cos(t)), yy - sy * (c - c * Math.sin(t))]; });
        return c > .01 ? [[sx * a, yy - sy * (o.potY ? o.potY[sy < 0 ? 0 : 1] : c)], [sx * (a - c), yy]] : [[sx * a, yy]];
      };
      return [...sudut(1, 1, pb, rb), ...sudut(-1, 1, pb, rb).reverse(), ...sudut(-1, -1, pf, rf), ...sudut(1, -1, pf, rf).reverse()].map(([x, yy]) => [x0 + x, yy]);
    };
    this.add(nama, loftZ([[z, denah(0)], [z + h, denah(1)]]), bahan);
    /* tempelan dinding (tingkap, pintu, kotak alat) hanya boleh di ruas LURUS: pada sudut terpotong/membulat besar dan muka miring, letak bawaannya melayang.
       rapi(ys, tinggi[]) = letak asli bila semuanya menempel; kalau tidak, dibagi ulang di ruas lurus (kosong bila ruasnya < .7 m) */
    const c0 = Math.min(Math.max(pf, rf), (w / 2 - ms) * .98, (y1 - y0) * .48), c1 = Math.min(Math.max(pb, rb), (w / 2 - ms) * .98, (y1 - y0) * .48), cy0 = pf && !rf && o.potY ? o.potY[0] : c0, cy1 = pb && !rb && o.potY ? o.potY[1] : c1;
    const celah = (y, k) => { const a = y0 + mf * k, b = y1 - mb * k, tepi = (d, c, cy, r) => (d < -.02 ? 9 : d >= cy ? 0 : r ? c - Math.sqrt(Math.max(0, c * c - (c - d) ** 2)) : c * (1 - d / cy)); return Math.max(tepi(y - a, c0, cy0, rf), tepi(b - y, c1, cy1, rb)); };
    const rapi = (ys, tinggi, jarak = 1.2) => { const K = tinggi.map(q => q / h); if (ys.every(y => K.every(k => celah(y, k) < .22))) return ys; const a = Math.max(...K.map(k => y0 + mf * k + cy0)) + .45, b = Math.min(...K.map(k => y1 - mb * k - cy1)) - .45; return b - a < -.2 ? [] : b - a < jarak ? [(a + b) / 2] : deretan(a, b, Math.min(ys.length, Math.floor((b - a) / jarak) + 1)); };
    if (o.atap !== 0) this.add(nama + '_atap', loftZ([[z + h - .02, denah(1, o.atap ?? .12)], [z + h + .09, denah(1, o.atap ?? .12)]]), o.bahanAtap || bahan);
    const muka = [];   // semua ruas dinding: untuk kaca dan tingkap
    if (o.jend) {
      const J = { z: h * .55, h: h * .3, depan: true, sisi: .5, tiang: 1.1, ...o.jend }, k0 = J.z / h, k1 = (J.z + J.h) / h;
      const pita = loftZ([[z + J.z, denah(k0, .035)], [z + J.z + J.h, denah(k1, .035)]]), yb = y0 + (y1 - y0) * J.sisi;
      this.add(nama + '_kaca', J.sisi >= 1 ? pita : `${pita} | intersect(${kotak(w * 1.4, 400, h * 2, x0, yb - 200, z + h / 2)})`, KACA_LAUT);
      const D0 = denah((k0 + k1) / 2, .05), at = [], rot = [], N = D0.length;
      D0.forEach((p, i) => { const q = D0[(i + 1) % N], l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.round(l / J.tiang)); if (l < .25) return; for (let k = 0; k <= n; k++) { const t = k / n, y = p[1] + (q[1] - p[1]) * t; if (y < yb + .05) { at.push([p[0] + (q[0] - p[0]) * t, y, z + J.z + J.h / 2]); rot.push([0, 0, (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI]); } } });
      if (at.length) this.ulang(nama + '_tiangkaca', kotak(Math.min(.12, J.tiang * .12), .09, J.h * 1.04), at, bahan, rot);
      this.add(nama + '_topi', `${loftZ([[z + J.z + J.h, denah(k1, .16)], [z + J.z + J.h + .1, denah(k1, .16)]])}${J.sisi >= 1 ? '' : ` | intersect(${kotak(w * 1.6, 400, h * 2, x0, yb - 200, z + h / 2)})`}`, bahan);
    }
    (o.tingkap || []).forEach(([zz, n, r = .2]) => { const ys = rapi(deretan(y0 + 1 + mf, y1 - 1 - mb, n), [zz]); if (!ys.length) return; const k = zz / h, at = [-1, 1].flatMap(s => ys.map(y => [x0 + s * (w / 2 - ms * k), y, z + zz])); this.ulang(nama + '_tingkap', silinder(r, .1, 0, 0, 0, 'x', 10), at, KACA_LAUT); this.ulang(nama + '_tkbingkai', `torus(${f(r * 1.08)},${f(r * .2)},segs=10,rings=6) | rot(0,90,0)`, at, bahan); });
    if (o.kotakjend) o.kotakjend.forEach(([zz, n, l, t]) => { const ys = deretan(y0 + (o.bulat?.[0] || o.pot?.[0] || 0) + l + .3, y1 - (o.bulat?.[1] || o.pot?.[1] || 0) - l - .3, n), k = zz / h; this.ulang(nama + '_kotakjend', kotak(.08, l, t), [-1, 1].flatMap(s => ys.map(y => [x0 + s * (w / 2 - ms * k), y, z + zz])), KACA_LAUT); });
    const yp = o.pintu ? rapi(deretan(y0 + (y1 - y0) * .25, y0 + (y1 - y0) * .8, o.pintu), [.1, Math.min(2, h)], 2) : []; if (yp.length) { const ys = yp, k = 1 / h, sm = (Math.atan2(ms, h) * 180) / Math.PI, at = [-1, 1].flatMap(s => ys.map(y => [x0 + s * (w / 2 - ms * k + .02), y, z + 1.08])), rot = [-1, 1].flatMap(s => ys.map(() => [0, -s * sm, 0]));
      this.ulang(nama + '_pintu', kotak(.09, .85, 1.85, 0, 0, 0, .03), at, this.warna.pintu || bahan, rot); this.ulang(nama + '_pintutepi', `${kotak(.05, 1.02, 2.02)}`, at, GELAP, rot); }
    // perlengkapan dinding: kotak alat, kisi angin, tangga tempel (supaya dinding panjang tidak polos)
    const pj = y1 - y0 - mf - mb; if ((o.tempelan ?? (h >= 1.9 && pj > 5 && !ms)) && !o.kotakjend) {
      const n = Math.max(1, Math.round(pj / 5)), ys = deretan(y0 + pj * .12, y1 - pj * .1, n * 2), sisi = [-1, 1], ya = rapi(ys.filter((_, i) => i % 2 === 0), [.05, .95], 2.4), yk = rapi(ys.filter((_, i) => i % 2 === 1), [h - .85, h - .25], 2.4), yt = rapi([y1 - pj * .06], [0, 1 * h]);
      if (ya.length) this.ulang(nama + '_kotakalat', `${kotak(.3, .7, .9, 0, 0, 0, .04)} | add(${kotak(.34, .76, .06, 0, 0, .46)})`, sisi.flatMap(s => ya.map(y => [x0 + s * (w / 2 + .1), y, z + .5])), bahan);
      if (yk.length) this.ulang(nama + '_kisiangin', `${kotak(.1, .8, .55)} | add(${jumlah([-.18, 0, .18].map(k => kotak(.16, .7, .05, 0, 0, k)))})`, sisi.flatMap(s => yk.map(y => [x0 + s * (w / 2 + .03), y, z + h - .55])), this.warna.pintu || bahan);
      if (yt.length) this.ulang(nama + '_tanggatempel', `${jumlah([-.2, .2].map(k => kotak(.05, .05, h, 0, k, h / 2)))} | add(${jumlah(deretan(.3, h - .15, Math.round(h / .4)).map(q => kotak(.05, .4, .04, 0, 0, q)))})`, sisi.map(s => [x0 + s * (w / 2 + .1), yt[0], z]), BAJA);
    }
    if (o.pagar) { const a = w / 2 - ms - .12, ya = y0 + mf + .15, yb2 = y1 - mb - .15, p = Math.max(pf, rf) * .7, zz = z + h + .08; this.pagar(nama + '_pagar', [[x0 - a, yb2, zz], [x0 - a, ya + p, zz], [x0 - a + p, ya, zz], [x0 + a - p, ya, zz], [x0 + a, ya + p, zz], [x0 + a, yb2, zz], ...(o.pagar === 2 ? [[x0 - a, yb2, zz]] : [])], o.opsiPagar || {}); }
    return z + h + .08;
  }
  /** Cerobong lonjong: a × b setengah sumbu (x, y), h tinggi, condong = mundurnya puncak; topi = tinggi pita gelap */
  cerobong(nama, u, h, a, b, { z = this.dz(u), condong = 0, topi = h * .16, kerucut = .94, bahan = this.warna.atas, topiBahan = GELAP, pipa: np = 2, x = 0, e = 2.2, gelang = 2, tudung = false } = {}) {
    const y = this.y(u), oval = (k, d = 0) => Array.from({ length: 24 }, (_, i) => { const t = (i / 24) * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t), q = 1 - (1 - kerucut) * k; return [x + (a * q + d) * Math.sign(c) * Math.abs(c) ** (2 / e), y + condong * k + (b * q + d) * Math.sign(s) * Math.abs(s) ** (2 / e)]; });
    const kt = 1 - topi / h;
    this.add(nama, loftZ([[z - .2, oval(0)], [z + h * kt, oval(kt)]]), bahan);
    this.add(nama + '_topi', `${loftZ([[z + h * kt, oval(kt, .02)], [z + h, oval(1, .02)]])} | cut(${loftZ([[z + h - Math.min(1, h * .1), oval(1, -Math.min(.18, a * .15))], [z + h + .1, oval(1, -Math.min(.18, a * .15))]])})`, topiBahan);
    for (let i = 0; i < gelang; i++) { const k = (.3 + i * .35) * kt; this.add(nama + '_gelang', loftZ([[z + h * k, oval(k, .07)], [z + h * k + .12, oval(k, .07)]]), bahan); }
    if (np) this.ulang(nama + '_pipa', `cyl(${f(a * .09)},${f(h * .95)},segs=8) | move(0,0,${f(h * .475)}) | rot(${f((-Math.atan2(condong, h) * 180) / Math.PI)},0,0)`, deretan(-a * .4, a * .4, np).map(q => [x + q, y - b * 1.06, z]), bahan);
    if (np) this.ulang(nama + '_pipabelakang', `cyl(${f(a * .08)},${f(h * .85)},segs=8) | move(0,0,${f(h * .425)}) | rot(${f((-Math.atan2(condong, h) * 180) / Math.PI)},0,0)`, [[x, y + b * 1.05, z]], bahan);
    if (tudung) this.ulang(nama + '_kisi', kotak(a * 1.7, .07, .07), deretan(-b * .7, b * .7, 6).map(q => [x, y + condong + q, z + h - .06]), BESI);
    return z + h;
  }
  /** pasang alat (daftar [bentuk, bahan]) di banyak tempat: letak [[x,u,z?,arah?,condong?],…]; arah derajat (0 = ke haluan, 180 = ke buritan, 90 = kanan) */
  pasang(nama, alat, letak) {
    const at = letak.map(([x, u, z]) => [x, this.y(u), z ?? this.dz(u)]), rot = letak.map(([, , , a = 0]) => [0, 0, a]);
    alat.forEach(([b, m], i) => this.ulang(`${nama}_${i}`, b, at, m, rot));
  }
  /** pasang satu alat sebagai part r_<id>_*; gerak = [sumbu, dari, sampai] */
  pasangPart(id, alat, [x, u, z = this.dz(u), arah = 0], gerak = ['y', -2, 2], anak, porosLokal = [0, 0, 0]) {
    const y = this.y(u), r = (arah * Math.PI) / 180, [px, py, pz] = porosLokal;
    alat.forEach(([b, m], i) => this.add(`r_${id}_${i}`, `${b}${arah ? ` | rot(0,0,${f(arah)})` : ''} | move${P(x, y, z)}`, m));
    this.part(id, [x + px * Math.cos(r) - py * Math.sin(r), y + px * Math.sin(r) + py * Math.cos(r), z + pz], gerak, anak);
  }
  /** meriam: m = {rumah:[…], laras:[…], engsel:[y,z]} dari pabrik di bawah → part <id> (berputar) + <id>l (mendongak) */
  meriam(id, m, x, u, { z = this.dz(u), arah = 0, gerak } = {}) {
    this.pasangPart(id, m.rumah, [x, u, z, arah], gerak || ['y', -2.2, 2.2]);
    const s = Math.round(arah / 90) % 4, naik = { 0: ['x', .06, -.6], 2: ['x', -.06, .6], 1: ['z', -.06, .6], '-1': ['z', .06, -.6] }[s] || ['x', 0, .6];
    this.pasangPart(id + 'l', m.laras, [x, u, z, arah], naik, id, [0, m.engsel[0], m.engsel[1]]);
  }
  /** tiang kisi mengecil (ruas serupa → instansi berskala, hemat): kaki = 4 atau 3 */
  tiangKisi(nama, u, h, w0, w1, { z = this.dz(u), n = 6, r = w0 * .035, bahan = this.warna.atas, x = 0 } = {}) {
    const q = (w1 / w0) ** (1 / n), h0 = (h * (1 - q)) / (1 - q ** n), a = w0 / 2, b = a * q, y = this.y(u), S = [[-1, -1], [1, -1], [1, 1], [-1, 1]], ruas = [];
    S.forEach(([sx, sy], i) => { const [tx, ty] = S[(i + 1) % 4]; ruas.push(pipa([[sx * a, sy * a, 0], [sx * b, sy * b, h0]], r), pipa([[sx * a, sy * a, 0], [tx * b, ty * b, h0]], r * .6), pipa([[sx * b, sy * b, h0], [tx * b, ty * b, h0]], r * .7)); });
    const at = [], sk = []; let zz = 0; for (let i = 0; i < n; i++) { at.push([x, y, z + zz]); sk.push([q ** i, q ** i, q ** i]); zz += h0 * q ** i; }
    ruas.forEach((b2, i) => this.ulangSkala(`${nama}_${i}`, b2, at, bahan, at.map(() => [0, 0, 0]), sk));
    return z + h;
  }
  /** tiang utama + andang + kaki tiga: andang [[tinggi, panjang],…] */
  tiang(nama, u, h, { z = this.dz(u), r = h * .012, kaki = 0, andang = [], condong = 0, bahan = this.warna.atas, x = 0, lampu = true } = {}) {
    const y = this.y(u);
    this.add(nama, `cone(${f(r)},${f(r * .45)},${f(h)},segs=12) | move(0,0,${f(h / 2)}) | rot(${f((-Math.atan2(condong, h) * 180) / Math.PI)},0,0) | move${P(x, y, z)}`, bahan);
    if (kaki) this.ulang(nama + '_kaki', pipa([[0, 0, 0], [-kaki * .55, -Math.abs(kaki) * .9 * Math.sign(1), -h * .62]], r * .7), [[x, y + condong * .62, z + h * .62], [x, y + condong * .62, z + h * .62]], bahan, [[0, 0, 0], [0, 0, 63]]);
    andang.forEach(([t, l], i) => this.add(nama + '_andang' + i, `${pipa([[x - l / 2, y + (condong * t) / h, z + t], [x + l / 2, y + (condong * t) / h, z + t]], r * .35)}`, bahan));
    if (andang.length) this.ulang(nama + '_tetes', silinder(r * .22, 1, 0, 0, .3), andang.flatMap(([t, l]) => [-.45, -.25, .25, .45].map(k => [x + k * l, y + (condong * t) / h, z + t])), bahan);
    if (lampu) this.add(nama + '_lampu', bola(r * .8, r * .8, r * .8, x, y + condong, z + h), LAMPU);
    return z + h;
  }
  /** baling-baling kapal di (x, u, z): R jari, n bilah; arah +y. Poros + penyangga A + part r_prop<i> */
  propeler(id, x, u, zp, R, n = 4, { poros = 6, x0 = x, z0 = Math.max(zp, R + .06) + R * .35, bahan = KUNINGAN, pedang = .25, penyangga = true, naik = 1.4 * R } = {}) {
    const y = this.y(u), z = Math.max(zp, R + .06), bilah = Array.from({ length: 14 }, (_, i) => { const t = (i / 13) * Math.PI, r = R * (.12 + .88 * (1 - Math.cos(t)) / 2), w = R * .3 * Math.sin(t) ** .7 + R * .03; return [r, w]; });
    const geser = r => pedang * R * (r / R) ** 2, garis = [...bilah.map(([r, w]) => [geser(r) - w, r]), ...bilah.slice(1, -1).reverse().map(([r, w]) => [geser(r) + w, r])].reverse();
    const ident = `extrude2d(${pts2(garis)}, z0=${f(-R * .02)}, z1=${f(R * .02)}) | rot(90,0,0) | rot(0,0,38)`;
    this.ulang(`r_${id}_bilah`, ident, Array.from({ length: n }, () => [x, y, z]), bahan, Array.from({ length: n }, (_, i) => [0, (360 * i) / n, 0]));
    this.add(`r_${id}_naf`, `${bubut([[0, -R * .42], [R * .06, -R * .38], [R * .17, -R * .1], [R * .19, R * .2], [0, R * .2]], 16)} | rot(90,0,0) | move${P(x, y, z)}`, bahan);
    this.part(id, [x, y, z], ['z', 0, 25]);
    if (poros) this.add(id + '_poros', pipa([[x, y - R * .15, z], [x0, y - poros, z0]], R * .09), this.warna.bawah || MERAH_LUNAS);
    if (poros && penyangga) this.add(id + '_penyangga', `${pipa([[x, y - R * .4, z], [x - Math.sign(x || 1) * R * .9, y - R * .5, z + naik]], R * .07)} | add(${pipa([[x, y - R * .4, z], [x + Math.sign(x || 1) * R * .35, y - R * .5, z + naik]], R * .07)})`, this.warna.bawah || MERAH_LUNAS);
  }
  kemudi(id, x, u, z0, z1, c, { t = .12, bahan = this.warna.bawah || MERAH_LUNAS } = {}) { const y = this.y(u); this.add(`r_${id}_daun`, sirip([[z0, y - c * .4, c * .78, x, t], [z1, y - c * .45, c, x, t]]), bahan); this.part(id, [x, y - c * .1, (z0 + z1) / 2], ['y', -.6, .6]); }
  /** bolder, kapstan, palka, rakit penolong, corong udara, tangga */
  perlengkapan({ bolder = [.06, .12, .3, .7, .9, .96], kapstan = .075, rakit = [], corong = [], palka = [], tangga = [], rantai = true, k = jepit(this.L / 140, .35, 1.3) } = {}) {
    const at = bolder.flatMap(u => [-1, 1].flatMap(s => [-.4, .4].map(d => [s * Math.max(this.hb(this.y(u), this.dz(u)) - .55 * k - .15, .3), this.y(u) + d * k, this.dz(u)])));
    this.ulang('bolder', `cyl(${f(.15 * k)},${f(.5 * k)},segs=10) | add(cyl(${f(.2 * k)},${f(.08 * k)},segs=10) | move(0,0,${f(.27 * k)})) | move(0,0,${f(.25 * k)})`, at, BAJA);
    if (kapstan) {
      const y = this.y(kapstan), z = this.dz(kapstan), sx = Math.min(.8 * k, this.hb(y, z) * .5);
      this.ulang('kapstan', `${bubut([[0, 0], [.55, 0], [.5, .25], [.3, .4], [.32, .75], [.48, .9], [.48, 1], [0, 1]].map(p => p.map(v => v * k)), 14)}`, [[-sx, y, z], [sx, y, z]], BAJA);
      if (rantai) { const ya = this.y(kapstan) - Math.min(5 * k, (y - this.ujung(z)[0]) * .6), n = Math.round((y - ya) / (.34 * k)); this.ulang('rantai', `torus(${f(.13 * k)},${f(.045 * k)},segs=8,rings=6) | scale(1,1.4,1)`, [-1, 1].flatMap(s => deretan(ya, y - .5 * k, n).map(q => [s * sx, q, this.dz(q / this.L + .5) + .07 * k])), BAJA); }
    }
    if (rakit.length) { this.pasang('rakit', [[`${bubut([[0, -.75], [.26, -.75], [.33, -.65], [.33, .65], [.26, .75], [0, .75]], 12)} | rot(90,0,0) | move(0,0,.55)`, PUTIH], [`${kotak(.7, .08, .3, 0, -.4, .15)} | add(${kotak(.7, .08, .3, 0, .4, .15)})`, BAJA]], rakit); }
    if (corong.length) this.pasang('corong', [[`${pipa([[0, 0, 0], [0, 0, 1.3], [0, -.12, 1.6], [0, -.5, 1.75]], .24)} | add(${bubutY([[0, 0], [.24, 0], [.42, .28], [.42, .32], [0, .32]], 0, -.45, 1.75, 14)})`, this.warna.atas], [`cyl(.36,.02,segs=14,axis=y) | move(0,-.785,1.75)`, GELAP]], corong);
    if (palka.length) this.pasang('palka', [[kotak(1.2, 1.2, .3, 0, 0, .15, .05), this.warna.atas], [`${kotak(1.0, 1.0, .07, 0, 0, .33, .03)} | add(torus(.16,.03,segs=10,rings=6) | move(0,0,.42))`, BAJA]], palka);
    tangga.forEach(([x, u, z0, z1, s = 1]) => { const y = this.y(u), h = z1 - z0, d = h * .62 * s, n = Math.max(3, Math.round(h / .32)); this.add('tangga_ibu', `${pipa([[x - .35, y, z0], [x - .35, y - d, z1]], .05)} | add(${pipa([[x + .35, y, z0], [x + .35, y - d, z1]], .05)})`, BAJA); this.ulang('tangga_anak', kotak(.7, .2, .04), deretan(0, 1, n).map(t => [x, y - d * t, z0 + h * t]), BAJA); });
  }
  lampuJalan(u, x, z, k = Math.min(1, Math.max(.35, this.L / 30))) { 
    // lampu yang melayang di samping blok bersudut besar ditarik ke dinding lurus blok itu
    const y = this.y(u), B = Object.values(this.dataBlok || {}).filter(b => !b.o.x && z >= b.z - .05 && z <= b.z + b.h + .3 && y > this.y(b.u0) - .5 && y < this.y(b.u1) + .5).map(b => { const [mf, , ms] = b.o.miring || [0, 0, 0], q = (z - b.z) / b.h, c = Math.max(b.o.pot?.[0] || 0, b.o.bulat?.[0] || 0), a = this.y(b.u0) + mf * q, d = y - a, r = b.o.bulat?.[0], tepi = d < 0 ? 9 : d >= c ? 0 : r ? c - Math.sqrt(c * c - (c - d) ** 2) : c - d; return { a: b.w / 2 - ms * q, celah: tepi, ya: a + c + .5, yb: this.y(b.u1) }; });
    const p = B.sort((a, b) => b.a - a.a)[0], g = p ? x - p.a + p.celah : 0; if (p && g > .3 && x - p.a < 2.5) { x = p.a + .02; if (p.celah > .05) u = Math.min(p.ya, p.yb - .5) / this.L + .5; }
    this.ulang('lampu_papan', kotak(.1 * k, .9 * k, .5 * k), [[-x - .02, this.y(u) + .15 * k, z], [x + .02, this.y(u) + .15 * k, z]], this.warna.atas); x += .14 * k; this.add('lampu_kiri', bola(.13 * k, .16 * k, .13 * k, -x, this.y(u), z), LAMPU_MERAH); this.add('lampu_kanan', bola(.13 * k, .16 * k, .13 * k, x, this.y(u), z), HIJAU_LAMPU); }
  tali(nama, ruas, r = .018 + this.L * .00006, bahan = BAJA) { ruas.forEach(q => this.add(nama, pipa(q.map(([x, u, z]) => [x, this.y(u), z]), r), bahan)); }
}
const prismaY = (xz, y0, y1) => `extrude2d(${pts2(xz)}, z0=${f(-y1)}, z1=${f(-y0)}) | rot(90,0,0)`;

/** daftarkan aset: kapal('kunci', data, K => {…}); poros/gerak/anak/titik diisi sendiri dari hasil rakitan */
export const pabrik = (ASET, DATA) => (kunci, data, buat) => {
  let simpan;
  const bangun = () => { if (!simpan) { simpan = new Kapal(kunci); buat(simpan); } return simpan; };
  ASET[kunci] = Object.assign(() => bangun().baris, { buat });   // .buat: dipakai versi rusak di kit cerita (kit-johnston dst.)
  const d = { halus: 32, kotor: 0, ...data };
  for (const n of ['poros', 'gerak', 'anak', 'titik']) Object.defineProperty(d, n, { enumerable: true, get: () => ({ ...bangun()[n], ...(data[n] || {}) }) });
  DATA[kunci] = d;
};

/* =====================================================================================================
   ALAT KAPAL: tiap fungsi mengembalikan daftar [bentuk, bahan] di sekitar titik (0,0,0) di geladak, menghadap −y
   ===================================================================================================== */
export const CATK = CAT('#8b9499', .6);
/** loft segi delapan: tingkat = [[z, setengah lebar depan, setengah lebar belakang, yDepan, yBelakang, potong depan, potong belakang], …] */
export const faset = T => loftZ(T.map(([z, a, b, y0, y1, p = .02, q = p]) => [z, [[a - p, y0], [a, y0 + p], [b, y1 - q], [b - q, y1], [-b + q, y1], [-b, y1 - q], [-a, y0 + p], [-a + p, y0]]]));
/** meriam: gaya siku (baja PD II) · datar (Yamato/kotak) · drum (1900-an) · perisai (kecil PD II) · bundar (kubah modern) · siluman · mk45 · terbuka
 *  w,l,t = rumah; n laras, kal = jari-jari ujung laras, pj = panjang laras dari muka rumah, jarak antar laras */
export function menara({ gaya = 'siku', w = 9, l = 12, t = 2.8, n = 2, kal = .28, pj = 13, jarak = w / (n + 1), cat = CATK, larasCat = cat, barbet = 0, telinga = false, kantong = GELAP, dongak = 0, tembaga = false }) {
  const h = w / 2, R = [], z0 = barbet;
  if (barbet) R.push([`cyl(${f(w * .4)},${f(barbet + .3)},segs=28) | move(0,0,${f(barbet / 2)})`, cat]);
  const G = {
    siku: [[z0, h * .72, h * .86, -l * .42, l * .55, h * .1, h * .3], [z0 + t * .42, h * .8, h * .96, -l * .45, l * .58, h * .12, h * .34], [z0 + t, h * .62, h * .72, -l * .3, l * .5, h * .1, h * .26]],
    datar: [[z0, h * .8, h * .9, -l * .44, l * .54, h * .08, h * .2], [z0 + t * .55, h * .84, h * .96, -l * .46, l * .56, h * .08, h * .22], [z0 + t, h * .74, h * .86, -l * .33, l * .54, h * .06, h * .2]],
    drum: [[z0, h * .9, h * .9, -l * .5, l * .5, h * .42, h * .42], [z0 + t * .85, h * .9, h * .9, -l * .5, l * .5, h * .42, h * .42], [z0 + t, h * .78, h * .78, -l * .43, l * .43, h * .4, h * .4]],
    perisai: [[z0, h * .86, h * .9, -l * .46, l * .5, h * .3, h * .14], [z0 + t * .7, h * .86, h * .9, -l * .44, l * .5, h * .3, h * .14], [z0 + t, h * .66, h * .78, -l * .26, l * .48, h * .24, h * .12]],
    siluman: [[z0, h, h, -l * .5, l * .5, h * .3, h * .3], [z0 + t * .35, h * .96, h * .96, -l * .5, l * .48, h * .3, h * .3], [z0 + t, h * .42, h * .5, -l * .12, l * .36, h * .14, h * .2]],
    mk45: [[z0, h, h, -l * .5, l * .5, h * .45, h * .45], [z0 + t * .55, h, h, -l * .5, l * .5, h * .45, h * .45], [z0 + t * .86, h * .82, h * .88, -l * .36, l * .46, h * .4, h * .42], [z0 + t, h * .5, h * .62, -l * .16, l * .34, h * .26, h * .3]],
  }[gaya];
  const yl = -l * (gaya === 'siluman' ? .3 : .32), zl = z0 + t * (gaya === 'bundar' ? .5 : .55), xs = deretan(-(n - 1) / 2, (n - 1) / 2, n).map(k => k * jarak);
  if (G) R.push([faset(G), cat]);
  if (gaya === 'bundar') R.push([`${bubut([[0, 0], [h, 0], [h, t * .4], [h * .94, t * .62], [h * .74, t * .84], [h * .42, t * .97], [0, t]], 26)} | scale(1,${f(l / w)},1) | move(0,0,${f(z0)})`, cat]);
  if (gaya === 'terbuka') {
    R.push([`${bubut([[0, 0], [h * .55, 0], [h * .5, .2], [h * .28, .4], [h * .24, t * .5], [0, t * .5]], 18)} | move(0,0,${f(z0)}) | add(${kotak(h * .7, l * .45, t * .22, 0, 0, z0 + t * .52, .03)})`, cat]);
    R.push([`${prismaX([[-l * .4, z0 + .25], [-l * .4, z0 + t * .95], [-l * .1, z0 + t], [-l * .1, z0 + t - .05], [-l * .37, z0 + t * .92], [-l * .37, z0 + .25]], -h * .9, h * .9)} | cut(${kotak(jarak * (n - 1) + kal * 5, 1, t * .42, 0, -l * .4, z0 + t * .62)}) | add(${kotak(.05, l * .3, t * .7, -h * .88, -l * .25, z0 + t * .6)}) | add(${kotak(.05, l * .3, t * .7, h * .88, -l * .25, z0 + t * .6)})`, cat]);
  }
  if (telinga) R.push([`${kotak(w * 1.12, .9, .8, 0, l * .33, z0 + t * .72, .1)}`, cat]);
  if (w > 5 && G) R.push([`${[-.4, .4].map(k => `box(.7,.9,.35) | move(${f(k * h)},${f(l * .1)},${f(z0 + t + .1)})`).reduce((a, b) => `${a} | add(${b})`)} | add(${kotak(.9, .9, .2, 0, l * .32, z0 + t + .02)})`, cat]);
  if (w > 2 && G && gaya !== 'siluman') R.push([kotak(.75, .08, Math.min(1.7, t * .7), 0, l * (gaya === 'siku' ? .56 : .5), z0 + t * .42, .02), GELAP]);
  const pd = pj + l * .5 + yl, profil = [[0, -l * .06], [kal * 1.9, -l * .06], [kal * 1.8, pd * .22], [kal * 1.45, pd * .3], [kal * 1.3, pd * .62], [kal * 1.02, pd * .95], [kal * 1.12, pd], [kal * .55, pd], [kal * .55, pd - kal * 3], [0, pd - kal * 3]], lk = `${bubut(profil, 16)} | rot(${f(90 - dongak)},0,0)`;
  const LR = [[jumlah(xs.map(x => `${lk} | move(${f(x)},${f(yl)},${f(zl)})`)), larasCat], [jumlah(xs.map(x => `cyl(${f(kal * .5)},.05,segs=10,axis=y) | move(0,${f(-pd + kal * 2.8)},0) | rot(${f(-dongak)},0,0) | move(${f(x)},${f(yl)},${f(zl)})`)), HITAM]];
  if (kantong && gaya !== 'terbuka') LR.push([jumlah(xs.map(x => bola(kal * 2.5, l * .13, Math.min(kal * 2.6, t * .4), x, -l * (gaya === 'siku' || gaya === 'datar' ? .39 : gaya === 'siluman' ? .36 : .44), zl, 12))), kantong]);
  if (tembaga) LR.push([jumlah(xs.map(x => `cyl(${f(kal * 1.16)},${f(kal * 1.2)},segs=14,axis=y) | move(${f(x)},${f(yl - pd * .93)},${f(zl)})`)), KUNINGAN]);
  return { rumah: R, laras: LR, engsel: [yl, zl], semua: [...R, ...LR] };
}
const L1 = (r, p, y, z, dongak = 12, x = 0) => `${bubut([[0, 0], [r * 1.8, 0], [r * 1.6, p * .3], [r, p * .4], [r, p * .93], [r * 1.5, p * .94], [r * 1.5, p], [0, p]], 8)} | rot(${90 - dongak},0,0) | move${P(x, y, z)}`;
export const ALAT = {
  /** bak pelindung bundar (terbuka) */
  bak: (r, h = 1.1, cat = CATK) => [[`pipe(${f(r)},${f(r - .07)},${f(h)},segs=20) | move(0,0,${f(h / 2)})`, cat]],
  oerlikon: (cat = CATK) => [[`${bubut([[0, 0], [.35, 0], [.3, .1], [.13, .3], [.1, 1.05], [0, 1.05]], 10)} | add(${kotak(.9, .05, .75, 0, -.25, 1.35)})`, cat], [`${L1(.035, 1.7, -.1, 1.35)} | add(${kotak(.12, .7, .16, 0, .15, 1.33)}) | add(cyl(.14,.1,segs=10) | move(0,-.05,1.5))`, BAJA]],
  mitraliur: (cat = BAJA, n = 1) => [[`${silinder(.05, 1.05, 0, 0, .52)} | add(${kotak(.3, .3, .04, 0, 0, .02)})`, cat], [`${jumlah(deretan(-(n - 1) * .1, (n - 1) * .1, n).map(x => L1(.022, 1.15, -.1, 1.15, 6, x)))} | add(${kotak(.12 + (n - 1) * .2, .55, .15, 0, .1, 1.14, .02)}) | add(${kotak(.18, .28, .2, .2 + n * .05, .05, 1.1, .02)})`, HITAM]],
  tiga25: (cat = CATK) => [[`${bubut([[0, 0], [.8, 0], [.75, .2], [.3, .35], [.25, .9], [0, .9]], 14)} | add(${kotak(1.3, 1.2, .3, 0, .2, .95, .05)})`, cat], [`${jumlah([-.3, 0, .3].map(x => L1(.04, 2.0, -.2, 1.2, 18, x)))} | add(${kotak(.9, .7, .3, 0, .1, 1.2, .04)})`, BAJA]],
  bofors2: (cat = CATK) => [[`${bubut([[0, 0], [1, 0], [.95, .3], [.5, .45], [.5, .9], [0, .9]], 16)} | add(${kotak(1.9, 1.5, .25, 0, .25, .95, .05)}) | add(${kotak(2.0, .06, 1.0, 0, -.6, 1.5)})`, cat], [`${jumlah([-.25, .25].map(x => L1(.055, 2.6, -.2, 1.55, 15, x)))} | add(${kotak(.9, 1.0, .4, 0, .2, 1.5, .05)})`, BAJA]],
  bofors4: (cat = CATK) => [[`${bubut([[0, 0], [1.5, 0], [1.45, .3], [.8, .45], [.8, .85], [0, .85]], 18)} | add(${kotak(3.0, 2.0, .25, 0, .3, .95, .05)}) | add(${kotak(.06, 1.7, 1.1, -1.45, .2, 1.5)}) | add(${kotak(.06, 1.7, 1.1, 1.45, .2, 1.5)})`, cat], [`${jumlah([-.85, -.55, .55, .85].map(x => L1(.055, 2.6, -.2, 1.6, 15, x)))} | add(${kotak(.7, 1.1, .45, -.7, .25, 1.5, .05)}) | add(${kotak(.7, 1.1, .45, .7, .25, 1.5, .05)})`, BAJA]],
  pompom: (cat = CATK) => [[`${bubut([[0, 0], [1.5, 0], [1.4, .35], [.8, .5], [.8, 1], [0, 1]], 16)} | add(${kotak(2.6, 2.1, 1.1, 0, .3, 1.5, .1)})`, cat], [jumlah([-.75, -.25, .25, .75].flatMap(x => [1.3, 1.75].map(z => L1(.07, 1.7, -.7, z, 12, x)))), BAJA]],
  meriamSatu: (kal = .05, pj = 4, t = 2, cat = CATK, perisai = true) => { const m = menara({ gaya: 'terbuka', w: perisai ? 2.4 : 1.6, l: 2.6, t, n: 1, kal, pj, cat, larasCat: BAJA }); return perisai ? m.semua : [m.rumah[0], ...m.laras]; },
  /* senjata jarak dekat modern */
  ciws: (cat = CATK) => [[`${bubut([[0, 0], [1.05, 0], [1.0, .25], [.6, .35], [.55, .8], [0, .8]], 18)} | add(${kotak(1.2, 1.1, .5, 0, .05, 1.0, .06)}) | add(${kotak(.18, .8, 1.0, -.55, .1, 1.6, .04)}) | add(${kotak(.18, .8, 1.0, .55, .1, 1.6, .04)})`, cat], [`cyl(.44,1.15,segs=18) | add(sphere(.44,segs=18)|move(0,0,.575)) | move(0,.1,2.45)`, PUTIH], [`${jumlah(keliling(6, .06, (a, b) => silinder(.022, 1.5, a, -1.1, 1.55 + b, 'y', 6)))} | add(cyl(.11,.12,segs=10,axis=y)|move(0,-1.55,1.55)) | add(cyl(.2,.9,segs=12,axis=y)|move(0,-.35,1.55)) | add(${kotak(.5, .8, .42, 0, .35, 1.35, .05)})`, HITAM]],
  ak630: (cat = CATK) => [[`${bubut([[0, 0], [.95, 0], [.95, .45], [.88, .85], [.62, 1.2], [.3, 1.35], [0, 1.38]], 20)}`, cat], [`cyl(.15,1.5,segs=12,axis=y) | move(0,-1.15,.85) | add(cyl(.2,.3,segs=12,axis=y) | move(0,-.85,.85))`, HITAM]],
  goalkeeper: (cat = CATK) => [[`${bubut([[0, 0], [1.2, 0], [1.1, .4], [0, .4]], 18)} | add(${kotak(1.7, 1.9, 1.3, 0, .2, 1.05, .12)}) | add(${kotak(.5, .5, 1.1, 0, .4, 2.1, .06)})`, cat], [`cyl(.42,.18,segs=16,axis=y) | move(0,-.15,2.35) | add(cyl(.3,.6,segs=14) | move(.0,.45,2.9))`, PUTIH], [`cyl(.13,2.2,segs=12,axis=y) | move(0,-1.7,1.15) | add(cyl(.24,.6,segs=12,axis=y) | move(0,-.95,1.15))`, HITAM]],
  kashtan: (cat = CATK) => [[`${bubut([[0, 0], [1.2, 0], [1.1, .5], [.7, .6], [0, .6]], 18)} | add(${kotak(1.2, 1.5, 1.6, 0, .1, 1.35, .15)}) | add(${kotak(2.6, .7, .3, 0, .2, 1.3, .05)})`, cat], [`${jumlah([-1.05, 1.05].flatMap(x => [1.75, 2.1].map(z => silinder(.14, 2.2, x, 0, z, 'y', 10))))}`, CAT('#6b7467')], [`${jumlah([-1.05, 1.05].map(x => silinder(.13, 2.2, x, -.8, 1.1, 'y', 10)))}`, HITAM], [`cyl(.4,.14,segs=16,axis=y) | move(0,-.75,2.0) | add(cyl(.6,.12,segs=14,axis=y)|scale(1,1,.35)|move(0,-.1,2.6))`, PUTIH]],
  meriam30: (cat = CATK) => [[`${faset([[0, .8, .8, -.9, .9, .3], [.5, .8, .8, -.9, .9, .3], [1.35, .45, .5, -.4, .7, .15]])}`, cat], [`${L1(.045, 2.6, -.4, .9, 4)}`, HITAM], [`${kotak(.35, .3, .3, .35, -.1, 1.45, .04)}`, BAJA]],
  rws: (cat = CATK) => [[`${bubut([[0, 0], [.35, 0], [.3, .5], [0, .5]], 12)} | add(${kotak(.6, .5, .35, 0, .05, .7, .05)}) | add(${kotak(.25, .3, .28, -.42, 0, .75, .03)})`, cat], [`${L1(.028, 1.3, -.2, .8, 3)}`, HITAM]],
  ram: (cat = CATK) => [[`${bubut([[0, 0], [1.0, 0], [.9, .3], [.45, .4], [.45, .8], [0, .8]], 16)} | add(${kotak(.16, .9, 1.1, -.8, 0, 1.2, .04)}) | add(${kotak(.16, .9, 1.1, .8, 0, 1.2, .04)})`, cat], [`${kotak(1.4, 2.7, 1.15, 0, 0, 1.6, .08, [-12, 0, 0])}`, PUTIH], [`${jumlah(deretan(-.5, .5, 5).flatMap(x => deretan(-.36, .36, 4).map(z => `cyl(.09,.04,segs=8,axis=y) | move(${f(x)},-1.36,${f(z)})`)))} | rot(-12,0,0) | move(0,0,1.6)`, HITAM]],
  /* peluncur rudal */
  tabungMiring: (n = 4, { r = .33, L = 4.6, sudut = 32, bahan = CATK, tutup = PUTIH, kolom = 2 } = {}) => {   // rudal antikapal bertabung bundar, moncong ke −y dan mendongak
    const xs = deretan(-(kolom - 1) / 2, (kolom - 1) / 2, kolom).map(k => k * r * 2.25), bz = Math.ceil(n / kolom), zs = deretan(0, bz - 1, bz).map(k => k * r * 2.25), T = `rot(${-sudut},0,0) | move(0,0,${f(L * .5 * Math.sin(sudut * Math.PI / 180) + r * 1.6)})`, pos = xs.flatMap(x => zs.map(z => [x, z]));
    return [[`${jumlah(pos.map(([x, z]) => silinder(r, L, x, 0, z, 'y', 14)))} | ${T}`, bahan], [`${jumlah(pos.map(([x, z]) => `cyl(${f(r * 1.08)},.16,segs=14,axis=y) | move(${f(x)},${f(-L / 2)},${f(z)}) | add(cyl(${f(r * 1.08)},.16,segs=14,axis=y) | move(${f(x)},${f(L / 2)},${f(z)}))`))} | ${T}`, tutup], [`${jumlah(xs.map(x => `${pipa([[x, -L * .3, 0], [x, -L * .3, L * .8 * Math.sin(sudut * Math.PI / 180) + r]], .07)} | add(${pipa([[x, L * .3, 0], [x, L * .3, r * 1.2]], .07)})`))} | add(${kotak(xs.at(-1) - xs[0] + r * 2, L * .8, .12, 0, 0, .06)})`, BAJA]];
  },
  kotakMiring: (n = 4, { w = .8, L = 5.6, sudut = 20, bahan = CATK, kolom = 2 } = {}) => {
    const xs = deretan(-(kolom - 1) / 2, (kolom - 1) / 2, kolom).map(k => k * w * 1.12), bz = Math.ceil(n / kolom), pos = xs.flatMap(x => deretan(0, bz - 1, bz).map(k => [x, k * w * 1.12])), T = `rot(${-sudut},0,0) | move(0,0,${f(L * .5 * Math.sin(sudut * Math.PI / 180) + w * .75)})`;
    return [[`${jumlah(pos.map(([x, z]) => kotak(w, L, w, x, 0, z, .06)))} | ${T}`, bahan], [`${jumlah(pos.flatMap(([x, z]) => [-.46, 0, .46].map(k => kotak(w * 1.06, .1, w * 1.06, x, k * L, z))))} | ${T}`, BAJA], [`${kotak(xs.at(-1) - xs[0] + w, L * .7, .14, 0, 0, .07)} | add(${jumlah(xs.map(x => pipa([[x, -L * .3, .1], [x, -L * .3, L * .8 * Math.sin(sudut * Math.PI / 180) + w * .5]], .08)))})`, BAJA]];
  },
  lenganRudal: (n = 1, cat = CATK) => [[`${bubut([[0, 0], [1.4, 0], [1.4, .25], [.75, .4], [.7, 1.3], [0, 1.3]], 18)} | add(${kotak(n > 1 ? 2.6 : 1.1, 1.0, 1.0, 0, .2, 1.8, .12)})`, cat], [`${jumlah((n > 1 ? [-1.25, 1.25] : [0]).map(x => kotak(.3, 3.8, .35, x, -.7, 2.35, .04, [-14, 0, 0])))}`, BAJA], [`${jumlah((n > 1 ? [-1.25, 1.25] : [0]).map(x => `${bubutY([[0, 2.3], [.05, 2.25], [.17, 1.6], [.17, -2.1], [0, -2.1]], 0, 0, 0, 12)} | add(box(1.1,.7,.03) | move(0,1.6,0)) | add(box(.03,.7,1.0) | move(0,1.6,0)) | rot(-14,0,0) | move(${x},-.8,2.72)`))}`, PUTIH]],
  asroc: (cat = CATK) => [[`${bubut([[0, 0], [1.5, 0], [1.4, .5], [.8, .6], [0, .6]], 18)} | add(${kotak(.25, 1.4, 1.5, -1.65, .4, 1.3, .06)}) | add(${kotak(.25, 1.4, 1.5, 1.65, .4, 1.3, .06)})`, cat], [`${kotak(3.0, 5.0, 1.75, 0, 0, 1.75, .06, [-8, 0, 0])}`, cat], [`${jumlah([-.75 - .37, -.37, .37, 1.12].flatMap(x => [-.42, .42].map(z => kotak(.62, .05, .72, x, -2.52, z))))} | rot(-8,0,0) | move(0,0,1.75)`, PUTIH]],
  sparrow: (cat = CATK) => ALAT.asroc(cat).map(([b, m]) => [`${b} | scale(.72,.76,.9)`, m]),
  torpedo3: (cat = CATK) => [[`${bubut([[0, 0], [.5, 0], [.4, .3], [.25, .7], [0, .7]], 14)}`, cat], [`${jumlah([[-.24, .85], [.24, .85], [0, 1.26]].map(([x, z]) => silinder(.22, 3.0, x, -.1, z, 'y', 12)))} | add(${jumlah([[-.24, .85], [.24, .85], [0, 1.26]].map(([x, z]) => silinder(.25, .4, x, 1.4, z, 'y', 12)))})`, cat], [`${jumlah([[-.24, .85], [.24, .85], [0, 1.26]].map(([x, z]) => silinder(.18, .04, x, -1.61, z, 'y', 12)))}`, HITAM]],
  torpedoTabung: (n = 3, { r = .32, L = 7.6, cat = CATK, perisai = false } = {}) => { const xs = deretan(-(n - 1) / 2, (n - 1) / 2, n).map(k => k * r * 2.2); return [[`${bubut([[0, 0], [1.5, 0], [1.4, .25], [.9, .4], [.9, .75], [0, .75]], 18)} | add(${kotak(n * r * 2.2, 1.6, .3, 0, 0, .8, .05)})`, cat], [`${jumlah(xs.map(x => `${silinder(r, L, x, -.2, 1.25, 'y', 14)} | add(${silinder(r * 1.14, .25, x, -1.4, 1.25, 'y', 14)}) | add(${silinder(r * 1.14, .25, x, 1.2, 1.25, 'y', 14)}) | add(${silinder(r * 1.12, .6, x, L / 2 - .4, 1.25, 'y', 14)})`))}`, cat], [`${jumlah(xs.map(x => silinder(r * .82, .05, x, -L / 2 - .2, 1.25, 'y', 14)))} | add(${kotak(.6, .7, .8, xs.at(-1) + r + .35, .6, 1.3, .05)})`, BAJA], ...(perisai ? [[`${faset([[.7, n * r * 1.25, n * r * 1.25, -.9, 1.9, .5], [2.3, n * r * 1.2, n * r * 1.2, -.8, 1.8, .5], [2.7, n * r * .9, n * r * .9, -.4, 1.5, .4]])}`, cat]] : [])]; },
  rbu: (cat = CATK) => [[`${bubut([[0, 0], [.8, 0], [.7, .3], [.35, .4], [.35, 1], [0, 1]], 14)}`, cat], [`${jumlah(keliling(12, .62, (a, b, t, i) => `cyl(.13,1.7,segs=8,axis=y) | move(${f(a)},0,${f(b)})`, .26))} | add(cyl(.45,1.1,segs=14,axis=y)) | rot(-18,0,0) | move(0,0,1.5)`, cat], [`${jumlah(keliling(12, .62, (a, b) => `cyl(.1,.04,segs=8,axis=y) | move(${f(a)},-.86,${f(b)})`, .26))} | rot(-18,0,0) | move(0,0,1.5)`, HITAM]],
  tabungBesar: (n, { r = .8, L = 11, sudut = 10, bahan = CATK, susun = 2, tutup = BAJA } = {}) => { const xs = deretan(-(Math.ceil(n / susun) - 1) / 2, (Math.ceil(n / susun) - 1) / 2, Math.ceil(n / susun)).map(k => k * r * 2.15), p = xs.flatMap(x => deretan(0, susun - 1, susun).map(k => [x, k * r * 2.15])), T = `rot(${-sudut},0,0) | move(0,0,${f(Math.sin(sudut * Math.PI / 180) * L / 2 + r * 1.1)})`; return [[`${jumlah(p.map(([x, z]) => bubutY([[0, L / 2 + r * .3], [r * .7, L / 2 + r * .22], [r, L / 2], [r, -L / 2], [r * .7, -L / 2 - r * .2], [0, -L / 2 - r * .25]], x, 0, z, 18)))} | ${T}`, bahan], [`${jumlah(p.flatMap(([x, z]) => [-.42, -.14, .14, .42].map(k => `cyl(${f(r * 1.05)},.14,segs=18,axis=y) | move(${f(x)},${f(k * L)},${f(z)})`)))} | ${T}`, tutup], [`${jumlah(xs.flatMap(x => [[-.3], [.3]].map(([k]) => kotak(r * 1.4, .5, r * 1.2 + (k < 0 ? Math.sin(sudut * Math.PI / 180) * L * .8 : .1), x, k * L, (r * .6 + (k < 0 ? Math.sin(sudut * Math.PI / 180) * L * .4 : .05))))))}`, BAJA]]; },
  relBomDalam: (cat = CATK) => [[`${pipa([[-.5, -2, .9], [-.5, 2, .55]], .06)} | add(${pipa([[.5, -2, .9], [.5, 2, .55]], .06)}) | add(${pipa([[-.5, -2, 0], [-.5, -2, 1.6], [-.5, 2, 1.25], [-.5, 2, 0]], .05)}) | add(${pipa([[.5, -2, 0], [.5, -2, 1.6], [.5, 2, 1.25], [.5, 2, 0]], .05)})`, cat], [jumlah(deretan(-1.6, 1.7, 6).map(y => silinder(.29, .72, 0, y, 1.2 - (y + 2) * .0875, 'x', 12))), CAT('#4a4c46')]],
  pelontarBom: (cat = CATK) => [[`${bubut([[0, 0], [.35, 0], [.3, .15], [.18, .25], [.16, .7], [0, .7]], 10)} | rot(0,20,0)`, cat], [silinder(.24, .66, .3, 0, .95, 'y', 12), CAT('#4a4c46')]],
  pengecoh: (cat = CATK) => [[`${kotak(.9, .9, .12, 0, 0, .06)} | add(${jumlah(deretan(-.3, .3, 3).flatMap(x => [-.2, .2].map(y => `cyl(.1,1.1,segs=8) | rot(38,0,0) | move(${f(x)},${f(y)},.6)`)))})`, cat]],
  /* radar & pengarah tembakan */
  jaring: (w, h, bahan = BAJA, r = .05) => { const n = Math.max(3, Math.round(w / .8)), m = Math.max(2, Math.round(h / .7)); return [[`${jumlah([...deretan(-w / 2, w / 2, n + 1).map(x => kotak(r, r, h, x, 0, h / 2)), ...deretan(0, h, m + 1).map(z => kotak(w, r * .9, r, 0, 0, z))])} | add(${kotak(.18, .3, h * 1.02, 0, .2, h / 2)})`, bahan], [`${silinder(.14, .7, 0, .2, -.25)}`, bahan]]; },
  parabola: (w, h, bahan = BAJA) => [[`sheet([${[0, .5, 1].map(k => `[${deretan(-1, 1, 9).map(t => P((t * w) / 2 * (k === .5 ? 1 : .86), -t * t * w * .16 - Math.abs(k - .5) * h * .3 + .4, k * h)).join(',')}]`).join(',')}], t=.05)`, bahan], [`${pipa([[0, .4, h * .2], [0, -w * .32, h * .25], [0, -w * .34, h * .5]], .05)} | add(${kotak(.35, .2, .25, 0, -w * .34, h * .5, .02)}) | add(${kotak(.3, .4, h * .5, 0, .55, h * .3, .03)}) | add(${silinder(.16, .6, 0, .4, -.2)})`, bahan]],
  bilahRadar: (w, bahan = PUTIH) => [[`${kotak(w, .22, .3, 0, 0, .35, .05)}`, bahan], [`${silinder(.13, .35, 0, 0, .08)} | add(${kotak(.35, .35, .2, 0, 0, .08, .03)})`, BAJA]],
  papanRadar: (w, h, t = .5, bahan = CAT('#3f454a'), miring = 12) => [[`${kotak(w, t, h, 0, 0, 0, Math.min(.12, t * .25))} | rot(${-miring},0,0) | move(0,0,${f(h / 2 + .4)})`, bahan], [`${silinder(Math.min(.5, w * .12), .8, 0, .1, .1)} | add(${kotak(w * .3, t * 1.6, .3, 0, .1, .45, .05)})`, BAJA]],
  duaPapan: (w, h, bahan = CAT('#5a6266')) => [[`${kotak(w, .18, h, 0, -.6, h * .62, .03, [-22, 0, 0])} | add(${kotak(w * .92, .18, h * .8, 0, .7, h * .55, .03, [202, 0, 0])})`, bahan], [`${silinder(.22, .8, 0, 0, .1)} | add(${kotak(w * .3, 1.4, .3, 0, 0, h * .45, .04)}) | add(${jumlah(deretan(-h * .3, h * .3, 4).map(z => kotak(w * 1.02, .06, .06, 0, -.72 - z * .4, h * .62 + z)))})`, BAJA]],
  kubah: (r, bahan = PUTIH, kaki = r * .5) => [[`${bubut([[0, 0], [r * .72, 0], [r * .72, kaki], ...deretan(-45, 90, 8).map(d => [r * Math.cos((d * Math.PI) / 180), kaki + r * .7 + r * Math.sin((d * Math.PI) / 180)])].map(([a, b]) => [Math.max(a, 0), b]), 20)}`, bahan]],
  pengarah: (cat = CATK, piring = 1.0) => [[`${bubut([[0, 0], [.9, 0], [.85, .3], [.6, .4], [.6, .7], [0, .7]], 16)} | add(${kotak(2.4, 2.2, 1.5, 0, .2, 1.4, .25)}) | add(${kotak(4.4, .5, .5, 0, .4, 1.6, .08)})`, cat], [`${bubutY([[0, 0], [piring, .35], [piring, .42], [0, .1]], 0, -.9, 2.2, 18)} | add(${silinder(.05, .5, 0, -1.3, 2.2, 'y')})`, BAJA]],
  penyinar: (r = 1.1, cat = CATK) => [[`${bubut([[0, 0], [r * .8, 0], [r * .7, .3], [r * .35, .4], [r * .35, r * .9], [0, r * .9]], 14)} | add(${kotak(r * 1.9, .25, r * .9, 0, .2, r * 1.0, .05)})`, cat], [`${bubutY([[0, r * .4], [r * .35, r * .36], [r * .75, r * .2], [r, 0], [r, -.1], [r * .3, -r * .5], [0, -r * .5]], 0, 0, r * 1.7, 20)} | rot(0,0,0)`, PUTIH], [`${silinder(r * .2, .4, 0, -r * .5, r * 1.7, 'y')}`, BAJA]],
  sorot: (r = .5, cat = CATK) => [[`${silinder(.07, .9, 0, 0, .45)} | add(${bubutY([[0, -r * .6], [r * .6, -r * .5], [r, 0], [r, r * .4], [0, r * .4]], 0, 0, .9 + r, 16)})`, cat], [silinder(r * .88, .04, 0, -r * .42, .9 + r, 'y', 16), LAMPU]],
  pengukur: (w = 7, cat = CATK) => [[`${bubut([[0, 0], [1.5, 0], [1.5, 1.4], [1.3, 1.9], [0, 2]], 18)} | add(${silinder(.42, w, 0, -.1, 1.35, 'x', 14)}) | add(${kotak(.5, .9, .9, -w / 2, -.1, 1.35, .08)}) | add(${kotak(.5, .9, .9, w / 2, -.1, 1.35, .08)})`, cat]],
  satelit: (r = 1.1) => [[`${bubut([[0, 0], [r * .8, 0], [r, r * .5], [r * .95, r * 1.1], [r * .6, r * 1.6], [0, r * 1.75]], 18)}`, PUTIH]],
  rhib: (L = 6.5, w = 2.3) => [[`${badan([[-L / 2, .15, .15, .2, .75], [-L * .3, w * .3, .1, .55, .62], [L * .1, w * .36, .1, .6, .6], [L / 2, w * .34, .1, .5, .6]], { n: 2, seg: 14 })}`, BAJA], [`${pipa([[-w * .38, L * .5, .72], [-w * .42, 0, .74], [-w * .36, -L * .28, .8], [-w * .15, -L * .47, .95], [w * .15, -L * .47, .95], [w * .36, -L * .28, .8], [w * .42, 0, .74], [w * .38, L * .5, .72]], w * .115)}`, CAT('#3b3f42')], [`${kotak(w * .4, .9, .9, 0, L * .12, 1.05, .08)} | add(${pipa([[-w * .35, L * .36, .7], [-w * .33, L * .36, 1.9], [w * .33, L * .36, 1.9], [w * .35, L * .36, .7]], .05)}) | add(${kotak(.5, .5, 1.1, 0, L * .52, .8, .08)})`, GELAP], [`${kotak(.2, L * .7, .3, -w * .3, 0, .1)} | add(${kotak(.2, L * .7, .3, w * .3, 0, .1)})`, BAJA]],
  derek: (t = 5, l = 7, cat = CATK) => [[`${bubut([[0, 0], [.6, 0], [.5, t], [0, t]], 14)} | add(${pipa([[0, 0, t * .75], [0, -l, t * 1.15]], .2)}) | add(${pipa([[0, .1, t], [0, -l, t * 1.18]], .05)}) | add(${pipa([[0, -l, t * 1.15], [0, -l, t * .8]], .04)}) | add(${kotak(.25, .25, .4, 0, -l, t * .75)})`, cat]],
};

/* ---------- metode yang memakai alat di atas ---------- */
Object.assign(Kapal.prototype, {
  /** ladang sel peluncur tegak: nx × ny modul (tiap modul 1 tutup), sel = ukuran modul */
  vls(nama, u, z, nx, ny, sel = .85, { x = 0, bahan = this.warna.vls || CAT('#6d7579'), alas = this.warna.atas, jeda = 0, tinggi = .35 } = {}) {
    const y = this.y(u), dx = i => (i - (nx - 1) / 2) * sel + (jeda ? (i >= nx / 2 ? jeda / 2 : -jeda / 2) : 0);
    this.add(nama + '_alas', kotak(nx * sel + jeda + .5, ny * sel + .5, tinggi, x, y, z + tinggi / 2 - .02, .04), alas);
    const at = []; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) at.push([x + dx(i), y + (j - (ny - 1) / 2) * sel, z + tinggi + .02]);
    this.ulang(nama + '_tutup', `${kotak(sel * .84, sel * .84, .08, 0, 0, 0, .02)} | add(${kotak(sel * .2, sel * .5, .05, 0, 0, .05)})`, at, bahan);
  },
  /** geladak helikopter: garis + lingkaran + jaring tepi */
  helipad(u0, u1, w, { z = this.dz((u0 + u1) / 2) + .035, r = Math.min(w * .32, 4.2), jaring = true, bahan = GARIS_PUTIH } = {}) {
    const y0 = this.y(u0) + .5, y1 = this.y(u1) - .5, yc = (y0 + y1) / 2, t = Math.max(.16, this.B * .012), h = .03;
    this.add('garis_heli', `pipe(${f(r)},${f(r - t)},${h},segs=32) | move(0,${f(yc)},${f(z + h / 2)})`, bahan);
    this.ulang('garis_heli_tepi', kotak(w * .82, t, h), [[0, y0, z + h / 2], [0, y1, z + h / 2]], bahan);
    this.ulang('garis_heli_sisi', kotak(t, y1 - y0, h), [[-w * .41, yc, z + h / 2], [w * .41, yc, z + h / 2]], bahan);
    this.add('garis_heli_h', `${kotak(t, r * .9, h, -r * .3, yc, z + h / 2)} | add(${kotak(t, r * .9, h, r * .3, yc, z + h / 2)}) | add(${kotak(r * .6, t, h, 0, yc, z + h / 2)})`, bahan);
    if (jaring) { const n = Math.max(3, Math.round((y1 - y0) / 2.6)); [-1, 1].forEach(s => { const p = this.tepi(s, u0 + .01, u1 - .01, n, () => z - .05, -.02); this.ulang('jaring_rangka', `${pipa([[0, 0, 0], [s * 1.2, 0, .18]], .035)}`, p, BAJA); for (const k of [.45, .85, 1.2]) this.add('jaring', pipa(p.map(([x, y, q]) => [x + s * k, y, q + .15 * k]), .025), BAJA); }); }
  },
  /** pintu gulung hanggar di dinding belakang (yBelakang), z dasar */
  pintuHanggar(nama, u, z, w, h, { x = 0, miring = 0 } = {}) {
    const y = this.y(u); this.add(nama, kotak(w, .14, h, x, y - miring / 2, z + h / 2, 0, [miring ? (Math.atan2(miring, h) * 180) / Math.PI : 0, 0, 0]), this.warna.pintu || CAT('#5b6367'));
    this.ulang(nama + '_bilah', kotak(w * .97, .06, .07), deretan(.2, h - .2, Math.round(h / .55)).map(q => [x, y + .07 - (miring * q) / h, z + q]), GELAP);
    this.add(nama + '_kusen', `${kotak(.2, .22, h + .2, x - w / 2 - .08, y - miring / 2, z + h / 2, 0, [miring ? (Math.atan2(miring, h) * 180) / Math.PI : 0, 0, 0])} | add(${kotak(.2, .22, h + .2, x + w / 2 + .08, y - miring / 2, z + h / 2, 0, [miring ? (Math.atan2(miring, h) * 180) / Math.PI : 0, 0, 0])}) | add(${kotak(w + .4, .22, .2, x, y - miring, z + h + .05)})`, this.warna.atas);
  },
  /** panel radar tetap (segi delapan) di dinding: pusat [x,y,z], jari r, rz hadap (0 = depan), miring derajat ke atas */
  panelRadar(letak, r, { bahan = CAT('#c3c9ca'), segi = 8, tepi = CAT('#5b6367') } = {}) {
    const bt = k => `extrude2d(${pts2(keliling(segi, r * k, (a, b) => [a, b], Math.PI / segi))}, z0=-.06, z1=.06) | rot(90,0,0)`;
    this.ulang('panel_radar', `${bt(1.12)}`, letak.map(q => q.slice(0, 3)), tepi, letak.map(q => [-(q[4] || 0), 0, q[3] || 0]).map(([a, b, c]) => euler(a, c)));
    this.ulang('panel_radar_muka', `${bt(1)} | move(0,-.05,0)`, letak.map(q => q.slice(0, 3)), bahan, letak.map(q => euler(-(q[4] || 0), q[3] || 0)));
  },
  radar(id, alat, [x, u, z, arah = 0]) { this.pasangPart(id, alat, [x, u, z, arah], ['y', 0, 25]); },
});
/** putar miring (sumbu x) dulu lalu hadap (sumbu z): Sculta memutar x → y → z, jadi langsung */
const euler = (rx, rz) => [rx, 0, rz];

/* =====================================================================================================
   PESAWAT GELADAK (contoh kecil untuk kapal induk; roda di z = 0, hidung ke −y)
   ===================================================================================================== */
const DUAS = [-1, 1];
/** baling-baling tunggal: L panjang, S bentang, lipat = sayap terlipat ke atas, wb = letak akar sayap (bagian L) */
export function pesawatBaling({ L = 10, S = 13, cat = CAT('#3c4f63'), perut = cat, lipat = false, gemuk = .62, kaca = .5, biplan = false, dorong = .3 } = {}) {
  const z = L * .19, R = L * .062 * (gemuk / .62) * 1.35, y = k => (k - .5) * L, akar = L * .27, uj = akar * .5;
  const tubuh = badan([[y(.02), R * .8, R * .8, R * .85, z], [y(.08), R, R, R, z], [y(.35), R * .95, R * 1.05, R * 1.05, z], [y(.7), R * .5, R * .62, R * .6, z + R * .25], [y(1), .05, .12, .08, z + R * .5]], { n: 2, seg: 14 });
  const sy = (s, zz) => (lipat ? `${sayap(s, [[0, 0, akar, 0, .13], [S * .17, akar * .06, akar * .86, .0, .12]], 5)} | move(0,${f(y(dorong))},${f(zz)}) | add(${sayap(s, [[0, 0, akar * .86, 0, .12], [S * .3, akar * .3, uj, 0, .1]], 5)} | rot(0,${-s * 78},0) | move(${f(s * S * .17)},${f(y(dorong) + akar * .06)},${f(zz)}))` : `${sayap(s, [[0, 0, akar, 0, .13], [S * .47, akar * .3, uj, S * .035, .1], [S * .5, akar * .48, uj * .4, S * .037, .08]], 5)} | move(0,${f(y(dorong))},${f(zz)})`);
  const dr = [[`${tubuh} | add(${sy(-1, z - R * .6)}) | add(${sy(1, z - R * .6)})${biplan ? ` | add(${sy(-1, z + R * 1.9)}) | add(${sy(1, z + R * 1.9)})` : ''}`, cat],
    [`${sayap(-1, [[0, 0, L * .13, 0, .09], [S * .17, L * .04, L * .07, 0, .08]], 4)} | add(${sayap(1, [[0, 0, L * .13, 0, .09], [S * .17, L * .04, L * .07, 0, .08]], 4)}) | move(0,${f(y(.86))},${f(z + R * .55)}) | add(${sirip([[z + R * .3, y(.8), L * .19, 0, .08], [z + L * .15, y(.9), L * .09, 0, .08]], 5)})`, cat],
    [`${bola(R * .55, L * (kaca > .5 ? .17 : .09), R * .75, 0, y(.4), z + R * .85, 12)}`, KACA_LAUT],
    [`${bubutY([[0, -.1], [R * .4, -.1], [R * .3, R * .5], [0, R * .8]], 0, y(.02), z, 10)} | add(${jumlah([0, 1, 2].map(i => `box(${f(L * .022)},.05,${f(L * .16)}) | move(0,0,${f(L * .08)}) | rot(0,${i * 120 + 20},0) | move(0,${f(y(0))},${f(z)})`))}) | add(${jumlah(DUAS.map(s => `${silinder(L * .012, z - R - .1, s * S * .11, y(dorong + .04), (z - R * .6) / 2 + .1)} | add(${silinder(L * .038, L * .02, s * S * .11 + s * .1, y(dorong + .03), L * .038, 'x', 12)})`))}) | add(${silinder(L * .015, .1, 0, y(.93), L * .11, 'x', 8)}) | add(${kotak(.06, .06, z - L * .1, 0, y(.93), z / 2 + L * .05)})`, GELAP]];
  if (biplan) dr.push([jumlah(DUAS.flatMap(s => [.18, .36].map(k => kotak(.07, .07, R * 2.5, s * S * k, y(dorong) + akar * .3, z + R * .65)))), BAJA]);
  const yr = y(dorong + .03);   // berdiri di atas roda ekor: hidung mendongak
  return dr.map(([b, m]) => [`${b} | move(0,${f(-yr)},0) | rot(-8.6,0,0) | move(0,${f(yr)},0)`, m]);
}
/** jet geladak: sayap [akar, ujung, sapuan] m; ekor 1|2; kanard; delta; lipat; hidung ke −y */
export function pesawatJet({ L = 18, S = 13, cat = CAT('#8f999f'), gelap = CAT('#5f6a71'), akar = L * .3, ujung = L * .09, sapu = L * .17, ekor = 2, kanard = false, delta = false, lipat = .62, mesin = 2, w = L * .075, mulut = 'sisi', siluman = false, tanpaAwak = false } = {}) {
  const z = L * .125, y = k => (k - .5) * L, h = L * .05, ls = S / 2, la = ls * lipat, c1 = akar + (ujung - akar) * lipat, s1 = sapu * lipat, ya = y(delta ? .36 : .4);
  const e = siluman ? 1.5 : 2.4;
  const tubuh = badan([[y(0), .02, .02, .02, z - h * .1], [y(.08), w * .42, h * .6, h * .5, z], [y(.2), w * .7, h * .95, h * .7, z, 2, 2], [y(.38), w * 1.5, h * .95, h * .8, z, e, 2.6], [y(.75), w * 1.5, h * .8, h * .75, z, e, 2.6], [y(.95), w * 1.15, h * .5, h * .5, z, 2.4, 2.4]], { n: 2, seg: 16 });
  const sy = s => { const p = `${sayap(s, [[w * .5, 0, akar, 0, .05, 0], [la, s1, c1, 0, .045, 0]], 4)} | move(0,${f(ya)},${f(z)})`; return lipat < 1 ? `${p} | add(${sayap(s, [[0, 0, c1, 0, .045, 0], [ls - la, sapu - s1, ujung, 0, .04, 0]], 4)} | rot(0,${-s * 80},0) | move(${f(s * la)},${f(ya + s1)},${f(z)}))` : p; };
  const st = kanard ? [[w * .8, 0, L * .1, 0, .05, 0], [S * .26, L * .07, L * .04, 0, .04, 0]] : [[w * .9, 0, L * .13, 0, .05, 0], [S * .29, L * .08, L * .055, 0, .04, 0]];
  const ek = ekor === 2 ? DUAS.map(s => `${sirip([[z + h * .4, y(.74), L * .17, 0, .05], [z + L * .165, y(.86), L * .07, 0, .04]], 4)} | move(0,0,${f(-z)}) | rot(0,${s * (siluman ? 26 : 15)},0) | move(${f(s * w * 1.15)},0,${f(z)})`) : ekor === 1 ? [sirip([[z + h * .4, y(.7), L * .22, 0, .05], [z + L * .19, y(.88), L * .08, 0, .04]], 4)] : [];
  const D = [[`${tubuh} | add(${sy(-1)}) | add(${sy(1)})`, cat]];
  if (!(delta && !kanard) && !tanpaAwak) D.push([jumlah(DUAS.map(s => `${sayap(s, st, 4)} | move(0,${f(y(kanard ? .27 : .86))},${f(z + (kanard ? h * .5 : 0))})`)), cat]);
  if (ek.length) D.push([jumlah(ek), gelap]);
  if (!tanpaAwak) D.push([bola(w * .5, L * .085, h * .95, 0, y(.19), z + h * .85, 12), KACA_LAUT]);
  D.push([`${jumlah((mesin === 2 ? [-1, 1] : [0]).map(k => `${bubutY([[0, 0], [w * .55, 0], [w * .45, -L * .06], [0, -L * .05]], k * w * .62, y(.95), z, 14)}`))} | add(${jumlah(mulut === 'bawah' ? [kotak(w * 1.6, .1, h * .8, 0, y(.33), z - h * .95)] : DUAS.map(s => kotak(w * .55, .1, h * 1.1, s * w * 1.1, y(.32), z - h * .1)))}) | add(${jumlah([[0, .2], [-w * 1.4, .62], [w * 1.4, .62]].map(([x, k]) => `${kotak(.14, .14, z - h * .4, x, y(k), (z - h * .3) / 2)} | add(${silinder(L * .02, .25, x, y(k), L * .02, 'x', 10)})`))})`, GELAP]);
  if (mulut === 'bawah') D.push([kotak(w * 1.7, L * .3, h, 0, y(.5), z - h * .75, .05), cat]); else D.push([jumlah(DUAS.map(s => kotak(w * .7, L * .2, h * 1.25, s * w * 1.1, y(.42), z - h * .1, .05))), cat]);
  return D;
}
/** turboprop radar geladak (kubah piring di punggung) */
export const pesawatRadarGeladak = (cat = CAT('#9aa3a8')) => [[`${badan([[-8.7, .3, .4, .4, 2.6], [-7.4, .95, 1.1, 1.1, 2.6], [-2, 1.0, 1.15, 1.15, 2.6], [4, .8, .85, .8, 2.75], [8.6, .15, .2, .2, 3]], { n: 2, seg: 14 })} | add(${sayap(-1, [[.6, -3, 3.6, 3.4, .13], [5, -2.7, 3, 3.4, .12]], 4)}) | add(${sayap(1, [[.6, -3, 3.6, 3.4, .13], [5, -2.7, 3, 3.4, .12]], 4)}) | add(${jumlah(DUAS.map(s => badan([[-5.6, .45, .45, .45, 3], [-2, .5, .55, .55, 3], [1.4, .15, .2, .2, 3.2]], { n: 1, seg: 12, xc: s * 3.4 })))}) | add(${jumlah([-3.6, -1.6, 1.6, 3.6].map(x => sirip([[2.7, 6.6, 1.7, x, .08], [4.8, 7.0, 1.2, x, .08]], 4)))}) | add(${kotak(7.4, 1.6, .16, 0, 7.5, 3.1)}) | add(${kotak(.7, 1.6, 1, 0, .4, 4.1)})`, cat], [`${bubut([[0, 0], [2, .05], [3.6, .3], [3.65, .45], [2, .75], [0, .85]], 28)} | move(0,.5,4.5)`, CAT('#b9c0c2')], [`${kotak(1.3, .8, .5, 0, -7.0, 3.25, .1)}`, KACA_LAUT], [`${jumlah(DUAS.flatMap(s => keliling(6, 1, (a, b, t) => `box(.2,.05,1.9) | move(0,0,.95) | rot(0,${f(t)},0) | move(${s * 3.4},-5.7,3)`)))} | add(${jumlah([[0, -6.4], [-3.4, -.6], [3.4, -.6]].map(([x, y]) => `${kotak(.18, .18, 2.2, x, y, 1.3)} | add(${silinder(.42, .35, x, y, .42, 'x', 12)})`))})`, GELAP]];
/** helikopter geladak: L badan, R rotor (n bilah), koaksial = dua rotor bertumpuk, lipat = bilah dilipat ke belakang */
export function heliGeladak({ L = 13, R = 8, n = 4, cat = CAT('#8f999f'), koaksial = false, w = 1.15, lipat = false, tinggi = 1 } = {}) {
  const y = k => (k - .42) * L, z = 1.55 * tinggi, h = 1.05 * tinggi, zr = z + h + .85 * tinggi;
  const bil = zz => (lipat ? deretan(-14, 14, n).map(a => `box(.38,${f(R * .95)},.05) | move(0,${f(R * .5)},0) | rot(0,0,${f(a)}) | move(0,${f(y(.36))},${f(zz)})`) : keliling(n, 1, (a, b, t) => `box(.38,${f(R)},.05) | move(0,${f(R / 2)},0) | rot(0,0,${f(t + 20)}) | move(0,${f(y(.36))},${f(zz)})`));
  return [[`${badan([[y(0), w * .4, h * .4, h * .4, z - .2], [y(.07), w * .85, h * .75, h * .7, z - .1], [y(.2), w, h, h, z, 3], [y(.55), w, h, h, z, 3], [y(koaksial ? .78 : .7), w * .5, h * .5, h * .4, z + h * .45], [y(koaksial ? .9 : .97), .2, .25, .2, z + h * .6]], { n: 2, seg: 14 })} | add(${kotak(w * 1.3, L * .3, .7 * tinggi, 0, y(.36), z + h + .2, .15)}) | add(${koaksial ? `${kotak(w * 3.2, .8, .1, 0, y(.88), z + h * .6)} | add(${sirip([[z + h * .3, y(.8), 1.3, -w * 1.6, .1], [z + h * 1.7, y(.84), 1, -w * 1.6, .1]], 4)}) | add(${sirip([[z + h * .3, y(.8), 1.3, w * 1.6, .1], [z + h * 1.7, y(.84), 1, w * 1.6, .1]], 4)})` : `${sirip([[z + h * .3, y(.88), 1.5, 0, .1], [z + h * 2.3, y(.99), 1, 0, .1]], 4)} | add(${kotak(w * 2.6, .7, .08, 0, y(.93), z + h * .7)})`})`, cat],
    [`${kotak(w * 1.5, .9, .75, 0, y(.105), z + h * .3, .15)} | add(${kotak(w * 2.04, 1, .6, 0, y(.2), z + h * .3, .03)})`, KACA_LAUT],
    [`${jumlah([...bil(zr), ...(koaksial ? bil(zr + 1.1) : [])])} | add(${silinder(.22, koaksial ? 1.8 : .8, 0, y(.36), zr - (koaksial ? -.2 : .3))})${koaksial ? '' : ` | add(${jumlah([0, 90].map(a => `box(.05,.16,2.2) | rot(${a + 20},0,0) | move(.22,${f(y(1.03))},${f(z + h * 2)})`))})`} | add(${jumlah([[-w, .22], [w, .22], [0, .72]].map(([x, k]) => `${kotak(.12, .12, z - h * .5, x, y(k), (z - h * .5) / 2 + .1)} | add(${silinder(.3, .22, x, y(k), .3, 'x', 12)})`))})`, GELAP]];
}

/* =====================================================================================================
   KAPAL KECIL: lambung cepat bersudut, kursi, konsol kemudi, kabin berkaca bening berongga
   ===================================================================================================== */
/** lambung planing bersudut (chine) */
export const cepat = (K, o) => K.lambung({ haluan: [[0, o.L * .1], [o.T, o.L * .045], [o.D * 1.4, 0]], buritan: [[0, .3], [o.T, .1], [o.D, 0]], masuk: .55, keluar: .3, tajam: [1.35, 2.1], tr: .88, tampang: [[0, .1], [o.T * .75, .86], [o.T, .9], [o.D * .75, .96], [o.D * 1.4, 1]], titik: 26, tepiDek: .04, garis: .06, bilga: .3, datar: .5, ...o });
/** kursi awak di atas tiang; asal di lantai, menghadap −y; dudukan .44 m */
export const kursiAwak = (cat = CAT('#4b5257', .7), jok = CAT('#23282b', .85), sandar = .62) => [[`${bubut([[0, 0], [.2, 0], [.17, .05], [.07, .09], [.07, .34], [0, .34]], 14)} | add(${kotak(.44, .44, .05, 0, 0, .36, .02)})`, cat], [`${kotak(.48, .48, .09, 0, 0, .41, .04)} | add(${kotak(.46, .1, sandar, 0, .27, .47 + sandar / 2, .045, [-9, 0, 0])}) | add(${kotak(.26, .1, .18, 0, .37, .47 + sandar + .1, .04, [-9, 0, 0])})`, jok], [`${jumlah([-1, 1].map(s => `${kotak(.06, .32, .05, s * .28, .06, .66, .02)} | add(${pipa([[s * .28, .2, .42], [s * .28, .2, .66]], .018)})`))}`, cat]];
/** meja kemudi; asal di lantai, muka alat ke +y (juru mudi berdiri/duduk di y +.55); setir/tuas/layar = letak x */
export const konsolKemudi = ({ w = 1.4, t = .95, setir = [0], tuas = [.42], layar = [], jam = 5, cat = CAT('#4b5257', .7), d = .42 } = {}) => {
  const muka = `rot(-24,0,0) | move(0,0,${f(t)})`, D = [[`${prismaX([[-d / 2, 0], [d * .3, 0], [d * .38, t - .14], [-d / 2 + .02, t + .12], [-d / 2, t + .12]], -w / 2, w / 2)}`, cat]];
  D.push([jumlah(deretan(-w * .42, w * .42, jam).map(x => `cyl(.06,.03,segs=14) | move(${f(x)},-.06,.03) | ${muka}`)), PUTIH], [jumlah(deretan(-w * .42, w * .42, jam).map((x, i) => `box(.012,.075,.01) | rot(0,0,${-40 + i * 23}) | move(${f(x)},-.06,.05) | ${muka}`)), HITAM]);
  if (layar.length) { D.push([jumlah(layar.map(x => `${kotak(.38, .07, .3, x, -.1, t + .24, .02, [-10, 0, 0])}`)), GELAP], [jumlah(layar.map(x => kotak(.33, .01, .25, x, -.062, t + .243, 0, [-10, 0, 0]))), LAMPU_LAYAR]); }
  if (setir.length) D.push([jumlah(setir.map(x => `torus(.19,.018,segs=20,rings=6) | add(${jumlah([0, 60, 120].map(a => `box(.37,.02,.02) | rot(0,0,${a})`))}) | rot(66,0,0) | move(${f(x)},${f(d * .38 + .14)},${f(t - .08)}) | add(${pipa([[x, d * .3, t - .16], [x, d * .38 + .14, t - .08]], .025)})`)), HITAM]);
  if (tuas.length) D.push([jumlah(tuas.flatMap(x => [-.04, .04].map(k => `${pipa([[x + k, .02, t - .02], [x + k, -.03, t + .16]], .012)} | add(${bola(.028, .028, .028, x + k, -.03, t + .17, 8)})`))), MERAH_TUAS]);
  return D;
};
export const LAMPU_LAYAR = CAT('#3f7f78', .35), MERAH_TUAS = CAT('#b23b2e', .5);
Object.assign(Kapal.prototype, {
  /** kabin berongga dengan kaca BENING: y0..y1 (meter), lebar w, lantai z, tinggi h, ambang = tinggi bawah kaca; miring [depan, belakang, sisi]; pintu 'belakang' */
  kabin(nama, y0, y1, w, z, h, { ambang = .95, miring = [.3, .1, .08], bahan = this.warna.atas, atap = bahan, tiang = .9, pintu = .8, x = 0, sirip = .1, t = .06, r = .035, kaca = BENING, sisiKaca = true, r2 = .04, potong = '' } = {}) {
    const q = (k, d = 0) => { const a = w / 2 - miring[2] * k - d, b = y0 + miring[0] * k + d, c = y1 - miring[1] * k - d; return [[x - a, b], [x + a, b], [x + a, c], [x - a, c]]; }, ka = ambang / h, za = z + ambang, zt = z + h;
    const pt = (pintu ? ` | cut(${kotak(pintu, 1, h - .12, x, y1 - .1, z + (h - .12) / 2 + .02)})` : '') + (potong ? ` | cut(${potong})` : '');
    this.add(nama + '_dinding', `${loftZ([[z, q(0)], [za, q(ka)]])} | cut(${loftZ([[z - .1, q(0, t)], [za + .1, q(ka, t)]])})${pt}`, bahan);
    this.add(nama + '_kaca', `${loftZ([[za - .02, q(ka, .02)], [zt, q(1, .02)]])} | cut(${loftZ([[za - .1, q(ka, .035)], [zt + .1, q(1, .035)]])})${pt}`, kaca);
    const A0 = q(ka, .015), A1 = q(1, .015), ruas = []; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, l = Math.hypot(A0[j][0] - A0[i][0], A0[j][1] - A0[i][1]), n = Math.max(1, Math.round(l / tiang)); for (let k = 0; k < n; k++) { const m = k / n, L = (a, b) => [a[0] + (b[0] - a[0]) * m, a[1] + (b[1] - a[1]) * m], p = L(A0[i], A0[j]), o = L(A1[i], A1[j]); if (i === 2 && pintu && Math.abs(p[0] - x) < pintu / 2 && k) continue; ruas.push(pipa([[p[0], p[1], za - .02], [o[0], o[1], zt]], r)); } }
    this.add(nama + '_tiang', jumlah([...ruas, ...(pintu ? [-1, 1].map(s => pipa([[x + s * (pintu / 2 + .03), y1 - .01, z], [x + s * (pintu / 2 + .03), y1 - miring[1] - .01, zt]], r)) : [])]), bahan);
    this.add(nama + '_atap', `${loftZ([[zt - .01, q(1, -sirip)], [zt + .07, q(1, -sirip)], [zt + .11, q(1, -sirip + .07)]])}`, atap); return zt + .11;
  },
  /** ruang cekung di geladak: dinding dari lambung yang dipotong (pakai `lubang` di lambung); ini lantai + bibirnya */
  cekung(nama, x0, x1, y0, y1, z, { lantai = KAYU, bibir = 0, zd = 0, bahan = this.warna.atas } = {}) { this.add(nama + '_lantai', kotak(x1 - x0, y1 - y0, .05, (x0 + x1) / 2, (y0 + y1) / 2, z - .025), lantai); if (bibir) this.add(nama + '_bibir', `${kotak(x1 - x0 + .16, y1 - y0 + .16, bibir, (x0 + x1) / 2, (y0 + y1) / 2, zd + bibir / 2, .02)} | cut(${kotak(x1 - x0 - .02, y1 - y0 - .02, bibir * 4, (x0 + x1) / 2, (y0 + y1) / 2, zd)})`, bahan); },
});

/* ---------- geladak terbang ---------- */
Object.assign(Kapal.prototype, {
  /** denah [[x,u],…] (berlawanan jarum jam dilihat dari atas); z = permukaan; t = tebal; lubang = [[x0,x1,u0,u1],…] sumur lift */
  dekTerbang(denah, z, t, { dek = this.warna.dekTerbang || this.warna.dek, tepi = this.warna.atas, lubang = [] } = {}) {
    let p = denah.map(([x, u]) => [x, this.y(u)]); const luas = p.reduce((s, [x, y], i) => { const [a, b] = p[(i + 1) % p.length]; return s + x * b - a * y; }, 0); if (luas < 0) p = p.reverse();
    const lub = lubang.map(([a, b, c, d]) => ` | cut(${kotak(b - a, this.y(d) - this.y(c), t * 6, (a + b) / 2, (this.y(c) + this.y(d)) / 2, z - t * .5)})`).join('');
    const cx = p.reduce((s, q) => s + q[0], 0) / p.length, cy = p.reduce((s, q) => s + q[1], 0) / p.length;
    this.add('dek_rangka', prismaZ(p, z - t, z - .06) + lub, tepi); this.add('dek_terbang', prismaZ(p.map(([x, y]) => [cx + (x - cx) * .996, cy + (y - cy) * .999]), z - .07, z) + lub, dek);
    this.zt = z; return this;
  },
  garis(ruas, w = .35, bahan = GARIS_PUTIH, z = this.zt) { ruas.forEach(([x0, u0, x1, u1, putus]) => { const a = [x0, this.y(u0)], b = [x1, this.y(u1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]), r = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI, n = putus ? Math.max(2, Math.round(l / (putus * 2))) : 1; this.ulang('garis_dek', kotak(putus ? l / n / 2 : l, w, .03), deretan(0, 1, putus ? n : 1).map(k => { const q = putus ? (.25 + k * (n - .5)) / n : .5; return [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, z + .016]; }), bahan, Array.from({ length: putus ? n : 1 }, () => [0, 0, r])); }); },
  /** lift pesawat sebagai part (naik turun) + garis tepi */
  lift(id, x0, x1, u0, u1, turun = 6, { dasar = true } = {}) {
    const x = (x0 + x1) / 2, y = (this.y(u0) + this.y(u1)) / 2, w = x1 - x0 - .12, l = this.y(u1) - this.y(u0) - .12, z = this.zt;
    this.add(`r_${id}_pelat`, kotak(w, l, .5, x, y, z - .19), this.warna.lift || CAT('#5d666b', .8)); this.add(`r_${id}_garis`, `${kotak(w - .4, l - .4, .03, x, y, z + .072)} | cut(${kotak(w - 1, l - 1, .2, x, y, z)})`, GARIS_KUNING); this.part(id, [x, y, z], ['py', 0, -turun]);
    if (dasar) this.add(id + '_dasar', kotak(w + .1, l + .1, .08, x, y, z - turun - .55), GELAP);
  },
  katapel(ruas, z = this.zt) { ruas.forEach(([x0, u0, x1, u1]) => { this.garis([[x0, u0, x1, u1]], .55, GELAP, z); const a = this.y(u0), b = this.y(u1), l = Math.hypot(x1 - x0, b - a), r = (Math.atan2(b - a, x1 - x0) * 180) / Math.PI; [-.45, .45].forEach(d => this.add('katapel_tepi', `${kotak(l, .08, .035)} | move(0,${d},0) | rot(0,0,${f(r)}) | move${P((x0 + x1) / 2, (a + b) / 2, z + .016)}`, GARIS_PUTIH)); }); },
  /** kawat penahan: [x0,u0,x1,u1] tiap kawat */
  kawat(ruas, z = this.zt) { this.tali('kawat_tahan', ruas.map(([a, b, c, d]) => [[a, b, z + .06], [c, d, z + .06]]), .07); },
  /** pelat penahan semburan (part jbd<n>) */
  tameng(id, x, u, arah = 0, w = 9, z = this.zt) { const y = this.y(u); this.add(`r_${id}_pelat`, `${kotak(w, 3.4, .16, 0, -1.7, 0)} | rot(-52,0,0) | rot(0,0,${f(arah)}) | move${P(x, y, z + .1)}`, CAT('#8a6a55', .7)); this.add(`${id}_topang`, `${jumlah(deretan(-w * .35, w * .35, 3).map(q => pipa([[q, .7, .05], [q, -1.0, 1.4]], .1)))} | rot(0,0,${f(arah)}) | move${P(x, y, z)}`, BAJA); this.part(id, [x, y, z + .1], ['x', 0, .85]); },
  /** barisan pesawat: jenis = daftar [bentuk, bahan]; letak [[x,u,arah],…] */
  parkir(nama, jenis, letak, z = this.zt) { this.pasang(nama, jenis, letak.map(([x, u, a = 0]) => [x, u, z, a])); },
  /** galeri samping geladak terbang (jalan sempit + pagar) sepanjang sisi */
  galeri(nama, x, u0, u1, z, w = 1.6) { const y0 = this.y(u0), y1 = this.y(u1), s = Math.sign(x); this.add(nama, kotak(w, y1 - y0, .16, x, (y0 + y1) / 2, z), this.warna.atas); this.pagar(nama + '_pagar', [[x + s * w * .48, y0, z], [x + s * w * .48, y1, z]], { jarak: 3.5 }); this.ulang(nama + '_siku', `${prismaY([[-s * w * .5, -.1], [-s * w * .5, -1.6], [s * w * .5, -.1]].sort((a, b) => 0), -.08, .08)}`, deretan(y0 + .5, y1 - .5, Math.max(2, Math.round((y1 - y0) / 7))).map(y => [x, y, z]), this.warna.atas); },
});
/** gandakan letak [x,u,z,arah] ke kiri-kanan; laras dirapatkan sejajar kapal (sikap berlayar) kecuali tetap = true */
export const dua = (letak, tetap) => letak.flatMap(([x, u, z, b = 0]) => { const a = tetap ? b : b > 50 && b <= 90 ? 16 : b > 90 && b < 130 ? 164 : b; return [[x, u, z, a], [-x, u, z, -a]]; });
/** rakit apung lonjong tergantung di dinding */
ALAT.carley = (cat = CATK) => [[`torus(.8,.17,segs=18,rings=8) | scale(1,1.7,1)`, cat], [`${kotak(1.2, 2.3, .06)}`, KANVAS]];
/** pesawat apung + ketapel putar */
ALAT.ketapel = (L = 18) => [[`${kotak(.3, L, .35, -.7, 0, 1.2)} | add(${kotak(.3, L, .35, .7, 0, 1.2)}) | add(${jumlah(deretan(-L * .47, L * .47, 9).map(y => kotak(1.6, .2, .2, 0, y, 1.1)))}) | add(${silinder(1.3, 1.1, 0, 0, .55)})`, BAJA]];
ALAT.pesawatApung = (cat = CAT('#6d7f86'), biplan = true) => [...pesawatBaling({ L: 9, S: 12, cat, biplan, gemuk: .5 }).filter((_, i) => i !== 3).map(([b, m]) => [`${b} | move(0,0,1.9)`, m]), [`${badan([[-4.4, .1, .1, .1, 1.1], [-3.4, .42, .3, .35, .9], [0, .45, .3, .4, .85], [3.6, .1, .1, .1, 1.1]], { n: 2, seg: 12 })} | add(${jumlah([-1.6, 1].flatMap(y => DUAS.map(s => pipa([[0, y, 1], [s * .5, y, 2.6]], .07))))}) | add(${jumlah([0, 60, 120].map(a => `box(.14,.05,2.7) | rot(0,${a},0) | move(0,-4.6,3.6)`))})`, BAJA]];
/** Rapatkan GLB jadi: angka letak/putaran node dibulatkan (0,1 mm) dan nama instansi berulang dipendekkan; geometri & nama part tidak berubah.
 *  Pakai sesudah ringkas-glb.mjs: node tools/forma/kit-alut-laut.mjs --rapatkan <kunci…> */
export function rapatkan(berkas) {
  const b = fs.readFileSync(berkas), n = b.readUInt32LE(12), j = JSON.parse(b.subarray(20, 20 + n).toString('utf8')), bulat = a => a.map(v => +v.toFixed(4) || 0);
  j.nodes.forEach(q => { for (const k of ['translation', 'scale']) if (q[k]) q[k] = bulat(q[k]); if (q.rotation) q.rotation = q.rotation.map(v => +v.toFixed(5) || 0); if (q.name && !/^r_/.test(q.name)) delete q.name; else if (q.name) q.name = q.name.replace(/^(r_[a-z0-9]+_).*$/, '$1x'); });
  j.meshes.forEach(m => delete m.name);
  j.accessors.forEach(a => { for (const k of ['min', 'max']) if (a[k]) a[k] = a[k].map(v => +v.toFixed(5) || 0); });
  let t = Buffer.from(JSON.stringify(j)); t = Buffer.concat([t, Buffer.alloc((4 - (t.length % 4)) % 4, 0x20)]);
  const sisa = b.subarray(20 + n), k = Buffer.from(b.subarray(0, 20)); k.writeUInt32LE(20 + t.length + sisa.length, 8); k.writeUInt32LE(t.length, 12);
  fs.writeFileSync(berkas, Buffer.concat([k, t, sisa]));
  return [b.length, 20 + t.length + sisa.length].map(v => Math.round(v / 1024));
}
if (import.meta.url === `file://${process.argv[1]}` && process.argv[2] === '--rapatkan') process.argv.slice(3).forEach(k => { const p = `assets/forma/${k}.glb`; if (fs.existsSync(p)) console.log(k, rapatkan(p).join(' → '), 'KB'); });
