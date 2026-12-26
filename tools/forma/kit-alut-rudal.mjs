// Kit alutsista: roket, rudal, radar, pertahanan udara (berkas 1 dari 5: fungsi keluarga + peluncur roket artileri).
//   kit-alut-rudal.mjs     fungsi keluarga (truk berat, lambung rantai, rudal, tabung, panel radar) + peluncur roket
//   kit-alut-rudal-2.mjs   rudal balistik & jelajah darat, silo
//   kit-alut-rudal-3.mjs   rudal pertahanan udara
//   kit-alut-rudal-4.mjs   meriam antiudara swagerak, radar, pengacau
//   kit-alut-rudal-5.mjs   interior lengkap (-dalam)
// Part yang dipakai di semua peluncur: alas (putar mendatar, sumbu y) · peluncur (tegak/dongak, sumbu x, NEGATIF = naik, poros di engsel) ·
//   rudal, rudal2… (anak peluncur; pz = meluncur di sepanjang rel) · radar (putar y) · roda w0l…w7r · palka…
// Aset didaftarkan lewat aset(kunci, data, fn): fn(K) mengisi K dan mencatat K.part(id, poros, {induk, gerak}) serta K.duduk(…) sendiri,
//   jadi poros/anak/gerak/titik di DATA selalu cocok dengan bentuknya. Titik & poros ditulis dalam koordinat Sculta (x, y, z), diubah otomatis ke engine.
// Pakai: node tools/forma/kit-alut-rudal.mjs [kunci…]
import { ruangKaca, isiSopir } from './kaca-ruang.mjs';
import * as A from './alat-perang.mjs';
import {
  Rakit, badan, sirip, kotak, silinder, bola, pipa, prismaX, prismaY, prismaZ, bubut, bubutY, bubutX, deret, lingkar, pita, susut, rrect, cr, kursi, kemudi, papanJarum, tuas,
  rantai, rodaTank, rodaGigi, lampuDepan, antena, jeriken, gulungan, DUA, CAT, KARET, BESI, BAJA_TUA, HITAM, SENJATA, KROM, KACA, LAMPU, LAMPU_MERAH, BENING, KANVAS, KANVAS_TUA, KULIT, KAYU, M, hex, P, f, pts2, tulis,
} from './alat-perang.mjs';

/* =====================================================================================================
   1. PENDAFTARAN
   ===================================================================================================== */
export const buatDaftar = () => {
  const DATA = {}, ASET = {};
  const aset = (kunci, data, fn) => {
    const bikin = () => { const K = new Rakit(kunci); K.D = { poros: {}, anak: {}, gerak: {}, titik: {} }; fn(K); K.D.spat?.(-99); return K; };
    const K = bikin();
    const dalam = id => (K.D.anak[id] ? 1 + dalam(K.D.anak[id]) : 0);   // forma.js memasang anak berurutan: yang paling dalam harus lebih dulu
    K.D.anak = Object.fromEntries(Object.entries(K.D.anak).sort((a, b) => dalam(b[0]) - dalam(a[0])));
    DATA[kunci] = { halus: 22, kotor: .5, ...data, poros: { ...K.D.poros, ...data.poros }, anak: { ...K.D.anak, ...data.anak }, gerak: { ...K.D.gerak, ...data.gerak }, titik: { ...K.D.titik, ...data.titik } };
    ASET[kunci] = () => bikin().baris;
  };
  return { DATA, ASET, aset };
};
Object.assign(Rakit.prototype, {
  part(id, [x, y, z], { induk, gerak } = {}) { this.D.poros[id] = [x, z, -y]; if (induk) this.D.anak[id] = induk; if (gerak) this.D.gerak[id] = gerak; },
  // o.lantai di kit ini = tinggi lantai dari tanah; disimpan sebagai jarak jok ke lantai (arti `lantai` di engine/gerak-lapis.js)
  duduk(x, y, z, peran, o = {}, ry = 0) { (this.D.titik.duduk ||= []).push([x, z, -y, ry, peran, o.lantai === undefined ? o : { ...o, lantai: +(z - o.lantai).toFixed(3) }]); },
  berdiri(x, y, z, peran, ry = 0) { (this.D.titik.berdiri ||= []).push([x, z, -y, ry, peran]); },
  sementara(bentuk) { const n = `t${this.isi.length}`; this.temp(n, bentuk); return '_' + n; },
  // rakit sekelompok benda di koordinat lokal lalu putar [rx, ry, rz] (urutan x→y→z) dan taruh di titik; dipakai rudal tegak, peluncur mendongak
  letak(awalan, [x, y, z], [rx, ry, rz], fn) {
    const L = new Rakit(); L.D = this.D; fn(L);
    const R = matriks(rx, ry, rz), nol = !rx && !ry && !rz;
    L.isi.forEach(q => {
      if (q.temp) throw new Error('temp di dalam letak');
      if (q.titik) this.ulang(awalan + q.nama, q.bentuk, q.titik.map(p => kali(R, p).map((v, i) => v + [x, y, z][i])), q.bahan, nol ? q.putar : q.titik.map((_, i) => euler(gabungR(R, matriks(...(q.putar?.[i] || [0, 0, 0]))))));
      else this.add(awalan + q.nama, `${q.bentuk}${nol ? '' : ` | rot${P(rx, ry, rz)}`} | move${P(x, y, z)}`, q.bahan);
    });
  },
});
const RAD = Math.PI / 180;
const matriks = (a, b, c) => {
  const [x, y, z] = [a, b, c].map(v => v * RAD), [cx, sx, cy, sy, cz, sz] = [Math.cos(x), Math.sin(x), Math.cos(y), Math.sin(y), Math.cos(z), Math.sin(z)];
  return [[cz * cy, cz * sy * sx - sz * cx, cz * sy * cx + sz * sx], [sz * cy, sz * sy * sx + cz * cx, sz * sy * cx - cz * sx], [-sy, cy * sx, cy * cx]];
};
const kali = (R, p) => R.map(r => r[0] * p[0] + r[1] * p[1] + r[2] * p[2]);
const gabungR = (A1, B) => A1.map(r => [0, 1, 2].map(j => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j]));
const euler = R => [Math.atan2(R[2][1], R[2][2]), Math.asin(Math.max(-1, Math.min(1, -R[2][0]))), Math.atan2(R[1][0], R[0][0])].map(v => v / RAD);

/* =====================================================================================================
   2. BENTUK KECIL BERSAMA
   ===================================================================================================== */
export const gab = a => a.reduce((x, y) => `${x} | add(${y})`);
export const HIJAU = '#5b6846', ZAITUN = '#666a4d', PASIR = '#b39c70', HIJAU_NATO = '#5e6c52', ABU = '#868d8c', PUTIH = CAT('#d9dad3', .55, .05), KUNING = CAT('#c99a2c', .6), MERAH = CAT('#a5382a', .55), ALU = CAT('#a9adab', .45, .5), SELANG = M('rubber', hex('#1f2021'), .8);
export const gelap = (h, k = .78) => '#' + [1, 3, 5].map(i => Math.round(parseInt(h.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
export const muda = (h, k = .15) => '#' + [1, 3, 5].map(i => { const v = parseInt(h.slice(i, i + 2), 16); return Math.round(v + (255 - v) * k).toString(16).padStart(2, '0'); }).join('');
// kulit digelembungkan g meter dari pusatnya → lapisan tipis yang ikut lekuk (karet kaca, garis pintu, loreng)
export const gembung = (kulit, [x, y, z], [a, b, c], g = .006) => `${kulit} | move${P(-x, -y, -z)} | scale${P(1 + g / a, 1 + g / b, 1 + g / c)} | move${P(x, y, z)}`;
const kotakBatas = poli => { const a = [0, 1].map(i => Math.min(...poli.map(p => p[i]))), b = [0, 1].map(i => Math.max(...poli.map(p => p[i]))); return [a, b]; };
// K.pusatLoreng = { nama: [x,y,z] }: pusat gembung lain, untuk lambung berhidung landai yang lorengnya masih menempel di lerengnya
// loreng: pita bergelombang besar pada kulit yang sama. benih = pola, n = jumlah bercak, warna = [hex, …]
export function loreng(K, nama, kulit, c, h, warna, { benih = 1, n = 3, sumbu = 'y' } = {}) {
  let a = benih * 97 + 13;
  const acak = () => (a = (a * 16807) % 2147483647) / 2147483647, tebal = Math.max(.007, Math.max(...h) * .0016);
  warna.forEach((w, j) => {
    const kel = K.sementara(gembung(kulit, K.pusatLoreng?.[nama] || c, h, tebal * (1 + j * .6)));   // tiap warna selapis lebih luar supaya tidak berkelip di tempat bertumpuk
    const bercak = deret(-1, 1, n * 2 + 1).filter((_, i) => i % 2 === (j % 2)).slice(0, n + 1).map(u => {
      const pusat = u + (acak() - .5) * .25, lb = (.55 + acak() * .5) / (n * 2), miring = (acak() - .5) * .5;
      const kiri = deret(-1.15, 1.15, 6).map(v => [pusat - lb * (.7 + acak() * .7) + miring * v, v]), kanan = deret(-1.15, 1.15, 6).map(v => [pusat + lb * (.7 + acak() * .7) + miring * v, v]);
      const poli = cr(kiri.concat(kanan.reverse()), 2, true);
      return sumbu === 'y' ? `${prismaX(poli.map(([p, q]) => [(p - pusat) * h[1] * 1.1, q * h[2]]), -h[0] * 1.6 - .6, h[0] * 1.6 + .6)} | rot(0,0,33) | move${P(c[0], c[1] + pusat * h[1] * 1.1, c[2])}` : prismaY(poli.map(([p, q]) => [c[0] + p * h[0], c[2] + q * h[2]]), c[1] - h[1] * 1.3, c[1] + h[1] * 1.3);
    });
    K.add(`${nama}_loreng${j}`, `${kel} | intersect(${K.sementara(gab(bercak))})`, CAT(w));
  });
}
// kotak perkakas samping berpintu: bingkai menonjol, dua kunci, gagang; s = sisi (muka ke arah s)
export function petiSamping(K, n, s, x, y0, y1, z0, z1, d, cat, { sekat = 1 } = {}) {
  const y = (y0 + y1) / 2, z = (z0 + z1) / 2, L = y1 - y0, t = z1 - z0, xm = x - s * d / 2;
  K.add(n, kotak(d, L, t, xm, y, z, .025), cat);
  const w = L / sekat, tk = Array.from({ length: sekat }, (_, i) => y0 + w * (i + .5));
  K.ulang(`${n}_daun`, kotak(.03, w - .09, t - .1, 0, 0, 0, .012), tk.map(v => [x + s * .008, v, z]), cat);
  K.ulang(`${n}_kunci`, `${kotak(.03, .05, .09)} | add(${kotak(.02, .16, .025, s * .012, 0, .0)})`, tk.map(v => [x + s * .03, v, z + t * .22]), HITAM);
}
export function tangkiSolar(K, n, s, x, y, z, r, L, cat) {
  K.add(n, `${bubut([[0, -L / 2], [r * .85, -L / 2], [r, -L / 2 + .04], [r, L / 2 - .04], [r * .85, L / 2], [0, L / 2]], 20)} | rot(90,0,0) | move${P(x - s * r, y, z)}`, cat);
  K.ulang(`${n}_sabuk`, `cyl(${f(r * 1.03)},.05,segs=20,axis=y)`, [-.3, .3].map(u => [x - s * r, y + u * L, z]), HITAM);
  K.add(`${n}_tutup`, silinder(.055, .06, x - s * r * .7, y - L * .12, z + r * .92, 'z', 12), BESI);
}
// dongkrak penahan (kaki peluncur): bak selubung + batang + tapak bundar; zt = tinggi atas, turun = jarak tapak dari tanah
export function dongkrak(K, n, s, x, y, zt, { turun = .28, r = .075, cat = CAT('#3c4234'), lengan = .3 } = {}) {
  K.add(n, `${kotak(r * 2.6, r * 2.6, zt * .55, x, y, zt - zt * .275, .015)} | add(${kotak(lengan, r * 2, r * 1.8, x - s * lengan / 2, y, zt - r)})`, cat);
  K.add(`${n}_batang`, silinder(r * .7, zt * .45 - turun + .1, x, y, (zt * .45 + turun + .1) / 2, 'z', 12), KROM);
  K.add(`${n}_tapak`, `${bubut([[0, 0], [r * 2.4, 0], [r * 2.4, .03], [r, .09], [0, .09]], 16)} | move${P(x, y, turun)}`, cat);
}
export function kisi(K, n, x, y, z, w, h, muka = 'y', bilah = 6, cat = HITAM) {   // kisi udara: bak gelap + bilah
  const L = muka === 'y' ? [w, .03, h] : muka === 'x' ? [.03, w, h] : [w, h, .03];
  K.add(n, kotak(...L, x, y, z), HITAM);
  const d = deret(-h / 2 + h / bilah / 2, h / 2 - h / bilah / 2, bilah);
  K.ulang(`${n}_bilah`, muka === 'y' ? kotak(w, .05, .02, 0, 0, 0, 0, [25, 0, 0]) : muka === 'x' ? kotak(.05, w, .02, 0, 0, 0, 0, [0, 25, 0]) : kotak(w, .02, .05, 0, 0, 0, 0, [25, 0, 0]), d.map(v => (muka === 'z' ? [x, y + v, z + .02] : [x, y, z + v])), cat);
}
export const pagar = (K, n, titik, tinggi = .9, r = .018, bahan = BESI) => {   // pagar tangan mengikuti titik [x,y,z]
  K.add(n, gab([pipa(titik.map(([x, y, z]) => [x, y, z + tinggi]), r), pipa(titik.map(([x, y, z]) => [x, y, z + tinggi * .5]), r * .8), ...titik.map(([x, y, z]) => silinder(r, tinggi, x, y, z + tinggi / 2, 'z', 8))]), bahan);
};
export const tanggaTegak = (K, n, x, y, z0, z1, w = .36, bahan = BESI, muka = 'y') => {   // tangga lurus menempel dinding
  const c = Math.round((z1 - z0) / .28);
  K.add(n, gab([-1, 1].map(s => (muka === 'y' ? silinder(.018, z1 - z0, x + s * w / 2, y, (z0 + z1) / 2, 'z', 8) : silinder(.018, z1 - z0, x, y + s * w / 2, (z0 + z1) / 2, 'z', 8)))), bahan);
  K.ulang(`${n}_anak`, `cyl(.014,${f(w)},segs=6,axis=${muka === 'y' ? 'x' : 'y'})`, deret(z0 + .1, z1 - .08, c).map(z => [x, y, z]), bahan);
};

/* =====================================================================================================
   3. TRUK BERAT (sasis tangga + gandar + roda + spatbor + kabin berkaca & berisi)
   ===================================================================================================== */
// roda truk hemat titik: ban berkembang palang, pelek cekung, naf, mur
export function rodaTruk(K, id, s, x, y, R, W, cat, { ganda = 0, rp = R * .56, kembang = 14, part = true } = {}) {
  const n = part ? `r_${id}` : id, h = W / 2;
  const ban = `revolve(${pts2([[rp, -h * .82], [R * .82, -h], [R * .94, -h * .9], [R * .965, -h * .55], [R * .965, h * .55], [R * .94, h * .9], [R * .82, h], [rp, h * .82]])}, segs=26) | rot(0,90,0)`;
  const letak = ganda ? [x, x - s * ganda] : [x];
  K.ulang(`${n}_ban`, ban, letak.map(v => [v, y, R]), KARET);
  if (kembang) K.ulang(`${n}_kembang`, `${kotak(W * .5, R * .13, R * .07, W * .22, 0, 0, 0, [0, 0, 20])} | add(${kotak(W * .5, R * .13, R * .07, -W * .22, 0, 0, 0, [0, 0, -20])})`, letak.slice(0, 1).flatMap(v => lingkar(kembang, R * .968, (a, b) => [v, y + a, R + b])), KARET, lingkar(kembang, 1, (a, b, t) => [t / RAD - 90, 0, 0]));
  K.add(`${n}_pelek`, ganda
    ? bubutX([[0, -h * .4], [rp * .5, -h * .4], [rp * .8, -h * .7], [rp * 1.04, -h * .7], [rp * 1.04, h * .92], [rp * .93, h * .92], [rp * .86, -h * .3], [rp * .55, -h * .15], [rp * .42, h * .5], [rp * .3, h * .62], [0, h * .62]], s, x, y, R, 22)
    : bubutX([[0, -h * .5], [rp * .8, -h * .5], [rp * .86, -h * .9], [rp * 1.04, -h * .9], [rp * 1.04, h * .92], [rp * .93, h * .92], [rp * .84, h * .25], [rp * .55, h * .42], [rp * .46, h * .8], [rp * .3, h * 1.05], [0, h * 1.05]], s, x, y, R, 22), cat);
  K.ulang(`${n}_mur`, `cyl(${f(R * .035)},${f(W * .16)},segs=6,axis=x)`, lingkar(8, rp * .68, (a, b) => [x + s * h * (ganda ? -.1 : .42), y + a, R + b]), BESI);
}

/** Truk: o = { cat, cat2, yd, yb (ujung depan/belakang), W, R, WB, as: [y…], ganda: [indeks gandar beroda kembar], zr = sisi atas rangka, rel = [y0, y1], spat: 'lengkung'|'rata'|0, lampu } */
export function sasis(K, o) {
  const { cat, cat2, yd, yb, W, R, WB, as, ganda = [], zr = R * 1.75, spat = 'lengkung', lampuBelakang = true, tanpaRoda = false, awal = 0 } = o;
  const xl = W * .17, tr = .24, y0 = o.rel?.[0] ?? yd + .25, y1 = o.rel?.[1] ?? yb - .05, L = y1 - y0, RG = CAT(gelap(o.warnaRangka || '#3a3f36', 1), .7);
  K.add('rangka', gab(DUA.flatMap(([s]) => [kotak(.03, L, tr, s * xl, (y0 + y1) / 2, zr - tr / 2), kotak(.1, L, .025, s * (xl - .035), (y0 + y1) / 2, zr - .0125), kotak(.1, L, .025, s * (xl - .035), (y0 + y1) / 2, zr - tr + .0125)])), RG);
  K.ulang('rangka_silang', kotak(xl * 2, .12, .15), deret(y0 + .1, y1 - .1, Math.max(3, Math.round(L / 1.6))).map(y => [0, y, zr - .13]), RG);
  const xr = W / 2 - WB / 2 - .01;
  if (!tanpaRoda) as.forEach((y, i) => {
    const g = ganda.includes(i);
    const gd = y => `${silinder(R * .13, xr * 2 - .1, 0, y, R, 'x', 12)} | add(${bola(R * .3, R * .32, R * .3, 0, y, R, 14)}) | add(${gab(DUA.map(([s]) => kotak(.1, .9, .07, s * xl, y, R + .16, .02)))}) | add(${gab(DUA.map(([s]) => kotak(.1, .12, zr - tr - R + .02, s * xl, y, (zr - tr + R) / 2)))})`; if (as.length < 7) K.add(`gandar${i}`, gd(y), RG); else if (!i) K.ulang('gandar', gd(0), as.map(q => [0, q, 0]), RG);
    DUA.forEach(([s, n]) => rodaTruk(K, `w${i + awal}${n}`, s, s * xr, y, R, g ? WB * .94 : WB, cat, { ganda: g ? WB * 1.12 : 0, kembang: as.length > 4 ? 12 : 14 }));
  });
  K.add('gardan', silinder(.05, Math.max(...as) - Math.min(...as), 0, (Math.max(...as) + Math.min(...as)) / 2, R + .02, 'y', 10), RG);
  // spatbor per gandar atau rata per kelompok; ditunda sampai panjang kabin diketahui: gandar di bawah kabin memakai lengkung roda kabin, bukan spatbor
  K.D.gandar = { as, R, WB, W };
  if (spat) K.D.spat = batas => {
    K.D.spat = null;
    const kel = [];
    as.filter(y => y - R * .7 > batas).forEach(y => { const t = kel.at(-1); if (t && spat === 'rata' && y - t.at(-1) < R * 3) t.push(y); else kel.push([y]); });
    kel.forEach((g, i) => {
      if (o.tanpaSpatDepan && g[0] === as[0]) return;
      const a = g[0], b = g.at(-1), r = R * 1.16, garis = spat === 'rata'
        ? [[a - R * 1.25, R * .95], [a - R * 1.12, R * 1.85], [a - R * .95, R * 2.12], [b + R * .95, R * 2.12], [b + R * 1.12, R * 1.85], [b + R * 1.25, R * .75]]
        : a === b ? deret(-10, 190, 10).map(t => [a - r * Math.cos(t * RAD), R + r * Math.sin(t * RAD)])
        : [...deret(-10, 100, 5).map(t => [a - r * Math.cos(t * RAD), R + r * Math.sin(t * RAD)]), ...deret(80, 190, 5).map(t => [b - r * Math.cos(t * RAD), R + r * Math.sin(t * RAD)])];
      K.ulang(`spatbor${i}`, prismaX(pita(garis, .02), -WB * .56 - .02, WB * .56 + .02), DUA.map(([s]) => [s * (W / 2 - WB * .56 - .02), 0, 0]), cat2);
    });
  };
  if (lampuBelakang) {
    K.add('bemper_belakang', `${kotak(W * .92, .1, .16, 0, yb - .05, zr - .32, .02)} | add(${gab(DUA.map(([s]) => kotak(.1, .12, .2, s * xl, yb - .1, zr - .2)))})`, RG);
    K.ulang('lampu_belakang', kotak(.2, .04, .1, 0, 0, 0, .012), DUA.map(([s]) => [s * W * .38, yb + .01, zr - .32]), LAMPU_MERAH);
    K.add('kait_belakang', `${pipa([[-.06, yb, zr - .34], [-.06, yb + .13, zr - .34], [.06, yb + .13, zr - .34], [.06, yb, zr - .34]], .025)}`, BESI);
    K.ulang('lidah_lumpur', kotak(WB * 1.05, .02, .42), DUA.map(([s]) => [s * xr, Math.min(yb - .02, Math.max(...as) + R * 1.3), R * .95]), KARET);
  }
  return { zr, xl, xr };
}

/** Kabin: sisi = siluet samping [[y,z],…]; hw = setengah lebar bawah, ha = setengah lebar atap, zt = tinggi mulai menyempit; xc = pusat x.
 *  kacaS = [poli yz…] jendela samping, kacaD = [[x0,x1],…] + zd [z0,z1] kaca depan, yKaca = batas y kaca depan [a,b]; pintu = [poli yz…] garis pintu.
 *  isi: kursi = [[x,'peran'],…], ys = y jok, zl = lantai, setir = x setir. Kaca tembus dan ruangnya berongga. */
export function kabin(K, nama, o) {
  const { sisi, hw, ha = hw - .06, xc = 0, t = .06, kacaS = [], kacaD = [], zd, yKaca, kacaB, cat, cat2, pintu = [], kursi: KR = [], ys, zl, setir, hs = .42, lr } = o;
  const [[ya, za], [yb, zb]] = kotakBatas(sisi), zt = o.zt ?? za + (zb - za) * .55, b = Math.min(.12, hw * .16);
  const muka = [[-hw, za], [hw, za], [hw, zt], [ha + (hw - ha) * .12, zb - b * .9], [ha - b * .35, zb - b * .22], [ha - b, zb], [-ha + b, zb], [-ha + b * .35, zb - b * .22], [-ha - (hw - ha) * .12, zb - b * .9], [-hw, zt]].map(([x, z]) => [x + xc, z]);
  const G = K.D.gandar, sisiLuar = xc === 0 ? [-1, 1] : [Math.sign(xc)];
  if (K.D.spat) K.D.spat(yb);
  const busur = e => (G && !o.tanpaBusur ? G.as.filter(y => y - G.R * .7 <= yb && y + G.R > ya && G.R * 2.08 > za).flatMap(y => sisiLuar.map(s => ` | cut(${silinder(G.R * 1.09 + e, G.WB + .3 + e * 2, s * (G.W / 2 - G.WB / 2 + .1 - e * 0), y, G.R, 'x', 24)})`)).join('') : '');   // lengkung roda di kabin
  const luar = K.sementara(`${prismaX(sisi, xc - hw - .5, xc + hw + .5)} | intersect(${prismaY(muka, ya - .5, yb + .5)})${busur(0)}`);
  const ron = K.sementara(`${prismaX(susut(sisi, t), xc - hw - .4, xc + hw + .4)} | intersect(${prismaY(susut(muka, t), ya - .4, yb + .4)})${busur(.045)}`);
  const lub = (e = 0) => [
    ...kacaS.map(p => prismaX(e ? susut(p, -e) : p, xc - hw - .3 - e, xc + hw + .3 + e)),
    ...kacaD.map(([a, c]) => { const at = z => { const k = Math.max(0, (z - zt) / (zb - zt)); return 1 - k * (1 - ha / hw); }; return prismaY([[a, zd[0]], [c, zd[0]], [c * at(zd[1]), zd[1]], [a * at(zd[1]), zd[1]]].map(([x, z]) => [x + xc, z]).map(([x, z], i) => [x + (i === 1 || i === 2 ? e : -e), z + (i < 2 ? -e : e)]), yKaca[0] - e / 2, yKaca[1] + e / 2); }),
    ...(kacaB ? kacaB.map(([a, c, z0, z1]) => prismaY(rrect((c - a) / 2 + e, (z1 - z0) / 2 + e, .05, .05, 2).map(([x, z]) => [x + (a + c) / 2 + xc, z + (z0 + z1) / 2]), yb - .3 - e / 2, yb + .3 + e / 2)) : [])];
  const jen = K.sementara(gab(lub())), c = [xc, (ya + yb) / 2, (za + zb) / 2], h = [hw, (yb - ya) / 2, (zb - za) / 2];
  const kulit = K.sementara(`${luar} | cut(${ron}) | cut(${jen})`), ronL = K.sementara(`${prismaX(susut(sisi, t - .006), xc - hw - .4, xc + hw + .4)} | intersect(${prismaY(susut(muka, t - .006), ya - .4, yb + .4)})${busur(.039)}`);   // ronL: ruang dalam sedikit lebih besar, supaya karet tidak sebidang dengan dinding dalam
  K.add(nama, kulit, cat);
  if (o.loreng) loreng(K, nama, `${kulit}`, c, h, o.loreng, { benih: o.benih || 1, n: 2 });
  K.add(`${nama}_kaca`, `${luar} | intersect(${jen}) | cut(${ron})`, BENING);
  K.add(`${nama}_karet`, `${gembung(luar, c, h, .009)} | intersect(${K.sementara(gab(lub(.03)))}) | cut(${K.sementara(gab(lub(-.005)))}) | cut(${ronL})`, HITAM);
  pintu.forEach((p, i) => K.add(`${nama}_garis${i}`, `${gembung(luar, c, h, .005)} | intersect(${prismaX(p, xc - hw - .3, xc + hw + .3)} | cut(${prismaX(susut(p, .018), xc - hw - .4, xc + hw + .4)})) | cut(${jen}) | cut(${ronL})`, HITAM));
  // isi: lantai, jok, setir, dasbor
  if (KR.length) {
    const yd = yKaca ? Math.min(...sisi.filter(p => p[1] > zl + .5 && p[1] < zl + 1.0).map(p => p[0]), ys - .75) : ys - .75;
    K.add(`${nama}_lantai`, kotak(hw * 2 - t * 2 - .04, yb - ya - t * 2 - .06, .04, xc, (ya + yb) / 2, zl - .02), HITAM);
    KR.forEach(([x, peran], i) => {
      K.taruh(`${nama}_jok${i}`, [x, ys, zl + hs], 0, kursi({ h: hs, w: .46, d: .42, sandar: .52, kaki: 'kotak', bahan: KANVAS_TUA, tb: .1 }));
      K.duduk(x, ys, zl + hs, peran, { lantai: zl, maju: .45 });
    });
    const xd = [xc - hw + t + .08, xc + hw - t - .08], yD = o.yDasbor ?? yd + .2;
    K.add(`${nama}_dasbor`, `${prismaX([[yD - .16, zl + .5], [yD + .1, zl + .55], [yD + .13, zl + .74], [yD + .02, zl + .84], [yD - .16, zl + .82]], xd[0], xd[1])}`, HITAM);
    if (setir !== undefined) {
      K.taruh(`${nama}_setir`, [setir, ys - .43, zl + .8], 0, kemudi(.21, -52, .4));
      K.ulang(`${nama}_jam`, `cyl(.055,.02,segs=12,axis=y) | rot(-18,0,0)`, [-.13, 0, .13].map(d => [setir + d, yD + .125, zl + .7]), M('plaster', hex('#e8e2cf'), .6));
    }
    if (o.layar) K.add(`${nama}_layar`, kotak(.34, .03, .24, o.layar, yD + .13, zl + .86, .01, [-10, 0, 0]), M('glass', hex('#2f4a45'), .2));
  }
  return { luar, ron, jen, c, h, muka };
}

// spion, wiper, gagang, pijakan, lampu putar: aksesori kabin
export function aksesoriKabin(K, n, { hw, yd, zk, pintu, xc = 0, cat2, spion = true, pijakan = null, kipas = [], sisiKabin = [-1, 1], tz = .38 }) {
  if (spion) K.ulang(`${n}_spion`, `${kotak(.17, .06, tz, 0, 0, 0, .02)}`, sisiKabin.map(s => [xc + s * (hw + .1), yd - .06, zk]), HITAM);
  if (spion) K.add(`${n}_spion_lengan`, gab(sisiKabin.flatMap(s => [-1, 1].map(u => pipa([[xc + s * (hw - .04), yd + .12, zk + u * tz * .42], [xc + s * (hw + .1), yd - .03, zk + u * tz * .42]], .013)))), HITAM);
  if (pintu) K.ulang(`${n}_gagang`, kotak(.03, .16, .035, 0, 0, 0), sisiKabin.map(s => [xc + s * (hw + .015), pintu[0], pintu[1]]), HITAM);
  if (pijakan) K.ulang(`${n}_pijakan`, `${kotak(.06, .4, .03, 0, 0, 0)} | add(${kotak(.03, .03, pijakan[2] || .3, 0, -.18, (pijakan[2] || .3) / 2)}) | add(${kotak(.03, .03, pijakan[2] || .3, 0, .18, (pijakan[2] || .3) / 2)})`, sisiKabin.map(s => [xc + s * (hw - .02), pijakan[0], pijakan[1]]), HITAM);
  if (kipas.length) K.ulang(`${n}_wiper`, kotak(.018, .02, .42, 0, 0, .18), kipas.map(k => [k[0], k[1], k[2]]), HITAM, kipas.map(k => [k[3] || -8, 28, 0]));
}

/** KABIN DATAR (mesin di bawah/belakang kursi): o = { yd muka depan, d panjang kabin, W lebar, z0 bawah, z1 atap, zk [bawah,atas] kaca, miring = mundurnya kaca, gaya: 'biasa'|'lapis'|'kembar' } */
export function kabinDatar(K, o) {
  const { cat, cat2, yd, d = 2.0, W = 2.5, z0 = 1.0, z1 = 2.95, miring = .28, dagu = .1, setirX = .55, gaya = 'biasa', lampuZ = z0 + .1 } = o;
  const zl = o.zl ?? z1 - 1.72, zk = o.zk || [z1 - .98, z1 - .3], hw = W / 2, yk = z => yd + miring * Math.max(0, (z - zk[0] + .1) / (z1 - zk[0] + .1));
  const lapis = gaya === 'lapis';
  const sisi = lapis
    ? [[yd + dagu, z0], [yd, z0 + .3], [yd, zk[0] - .12], [yk(z1), z1], [yd + d, z1], [yd + d, z0]]
    : [[yd + dagu, z0], [yd, z0 + .12], [yd, zk[0] - .1], [yk(z1 - .14), z1 - .14], [yk(z1) + .1, z1 - .03], [yd + d * .55, z1], [yd + d - .12, z1 - .03], [yd + d, z1 - .14], [yd + d, z0]];
  const pd = [yd + d * .2, yd + d * (o.pintuAkhir ?? .82)], g = lapis ? .12 : .05;
  const ks = [[[yk(zk[0]) + .22 + g, zk[0] + g], [yk(zk[1]) + .22 + g, zk[1] - g * .4], [pd[1] - .08 - g, zk[1] - g * .4], [pd[1] - .08 - g, zk[0] + g]]];
  if (o.kabinBelakang) ks.push([[pd[1] + .12, zk[0] + .1], [pd[1] + .12, zk[1]], [yd + d - .2, zk[1]], [yd + d - .2, zk[0] + .1]]);
  const kd = o.kacaDepan || (lapis ? [[-hw + .2, -.09], [.09, hw - .2]] : [[-hw + .12, -.035], [.035, hw - .12]]);
  const kb = kabin(K, 'kabin', { sisi, hw, ha: hw - (o.tumble ?? .08), zt: zk[0] - .05, cat, cat2, kacaS: ks, kacaD: kd, zd: [zk[0] + g * .6, zk[1] - g * .3], yKaca: [yd - .4, yd + .35 + miring], kacaB: o.tanpaKacaBelakang ? null : [[-hw + .35, -.12, zk[0] + .05, zk[1] - .02], [.12, hw - .35, zk[0] + .05, zk[1] - .02]],
    pintu: [[[pd[0], z0 + .12], [pd[0], zk[0]], [yk(zk[1]) + .16, zk[1] + .09], [pd[1], zk[1] + .09], [pd[1], z0 + .12]]], kursi: (o.kursi || [setirX, -setirX]).map((x, i) => [x, i ? (i === 1 ? 'juru tembak' : 'komandan') : 'sopir']), ys: yd + Math.min(d * .58, 1.25), zl, setir: setirX, layar: o.layar === 0 ? undefined : -setirX, loreng: o.loreng, benih: o.benih, t: lapis ? .09 : .06, yDasbor: yd + .3 });
  aksesoriKabin(K, 'kabin', { hw, yd: yd + .12, zk: (zk[0] + zk[1]) / 2 + .02, pintu: [pd[1] - .16, zk[0] - .22], pijakan: [(pd[0] + pd[1]) / 2, z0 - .32, .32], cat2, kipas: kd.map(([a, b]) => [(a + b) / 2, yd - .015 + miring * .12, zk[0] + .04, -Math.atan2(miring, z1 - zk[0]) / RAD]) });
  // muka: gril, bemper, lampu
  const zg = (z0 + zk[0]) / 2 + .1;
  if (o.gril !== 0) kisi(K, 'gril', 0, yd - .012, zg, o.gril?.[0] || W * .46, o.gril?.[1] || .34, 'y', 5, cat2);
  K.add('bemper', `${prismaZ(rrect(hw, .16, .07, .02, 3), 0, .3)} | bevel(sharp,.02) | move${P(0, yd + .02, lampuZ - .32)}`, o.catBemper || cat2);
  DUA.forEach(([s, n]) => {
    if (o.lampuKotak) { K.add(`lampu${n}`, kotak(.34, .06, .17, s * (hw - .3), yd - .13, lampuZ - .17, .02), HITAM); K.ulang(`lampu${n}_kaca`, silinder(.062, .03, 0, 0, 0, 'y', 14), [-.075, .075].map(u => [s * (hw - .3) + u, yd - .165, lampuZ - .17]), LAMPU); }
    else lampuDepan(K, `lampu${n}`, s * (hw - .3), yd - .06, lampuZ + .12, .1, cat2, false);
    K.add(`kait_depan${n}`, `${pipa([[s * .5 - .05, yd - .1, lampuZ - .2], [s * .5 - .05, yd - .25, lampuZ - .2], [s * .5 + .05, yd - .25, lampuZ - .2], [s * .5 + .05, yd - .1, lampuZ - .2]], .022)}`, BESI);
  });
  K.add('palka_atap', `${prismaZ(rrect(.3, .3, .08, .08, 3), 0, .05)} | add(${kotak(.05, .5, .05, 0, 0, .05)}) | move${P(-setirX, yd + d * .62, z1 - .01)}`, cat2);
  if (o.sirene) K.add('lampu_putar', `${bubut([[0, 0], [.07, 0], [.07, .1], [.04, .14], [0, .14]], 14)} | move${P(setirX, yd + d * .7, z1)}`, M('skyglass', hex('#d9822b'), .3));
  return kb;
}

/** TRUK BERMONCONG (1940–60-an): kap + gril + spatbor bundar + kabin tegak. o = { yd, kap = panjang kap, dk = panjang kabin, W, zf = tinggi rangka, zkap = tinggi kap, z1 = atap, yr = y gandar depan, R } */
export function kabinBonet(K, o) {
  const { cat, cat2, yd, kap = 1.6, dk = 1.35, W = 2.2, zr, z1, R, WB, yr, hk = .5, zkap = zr + .75, setirX = .48, lampuR = .11, spatHw = W / 2, gaya = 'bundar' } = o, yk = yd + kap, zl = o.zl ?? zr + .06, hw = o.hwKabin ?? W * .43;
  // kap mesin: melebar ke dinding api, atas membulat
  const irisan = (w, zt, e = 3.2) => A.penampang(w, zt - zr - .12, .12, zr + .12, e, 6, 24);
  K.add('kap', A.loftY([[yd + .12, irisan(hk * .86, zkap - .08)], [yd + .2, irisan(hk * .92, zkap - .03)], [yd + kap * .6, irisan(hk * 1.05, zkap + .02)], [yk + .03, irisan(hk * 1.25, zkap + .1)]]), cat);
  K.add('kap_garis', `${pipa([[0, yd + .2, zkap - .02], [0, yd + kap * .6, zkap + .03], [0, yk, zkap + .11]], .014)}`, cat2);
  DUA.forEach(([s, n]) => { K.ulang(`kap_kisi${n}`, kotak(.03, .09, .26, 0, 0, 0, 0, [0, 0, s * 18]), deret(yd + kap * .4, yd + kap * .8, 6).map(y => [s * hk * 1.04, y, zr + .36]), HITAM); K.add(`kap_kunci${n}`, kotak(.03, .05, .12, s * hk * 1.0, yd + kap * .3, zkap - .34), BESI); });
  // gril tegak berpelindung + bemper
  K.add('gril_bak', kotak(hk * 1.6, .06, zkap - zr - .1, 0, yd + .1, (zkap + zr) / 2, .03), HITAM);
  K.ulang('gril_batang', kotak(.035, .05, zkap - zr - .06, 0, 0, 0, .01), deret(-hk * .78, hk * .78, 9).map(x => [x, yd + .06, (zkap + zr) / 2]), cat);
  K.add('gril_bingkai', `${kotak(hk * 1.8, .1, .07, 0, yd + .09, zkap - .06, .02)} | add(${kotak(hk * 1.8, .1, .07, 0, yd + .09, zr, .02)}) | add(${kotak(.07, .1, zkap - zr, hk * .88, yd + .09, (zkap + zr) / 2, .02)}) | add(${kotak(.07, .1, zkap - zr, -hk * .88, yd + .09, (zkap + zr) / 2, .02)})`, cat);
  K.add('bemper', `${kotak(W * .92, .1, .2, 0, yd - .06, zr - .2, .025)} | add(${gab(DUA.map(([s]) => kotak(.1, .3, .14, s * .4, yd + .1, zr - .2)))})`, cat2);
  DUA.forEach(([s, n]) => {
    K.add(`kait_depan${n}`, pipa([[s * .5 - .05, yd - .1, zr - .2], [s * .5 - .05, yd - .22, zr - .2], [s * .5 + .05, yd - .22, zr - .2], [s * .5 + .05, yd - .1, zr - .2]], .022), BESI);
    // spatbor melengkung menyatu dengan papan injak
    const r = R * 1.2, x0 = s * (hk * .9), x1 = s * spatHw, g = gaya === 'rata'
      ? [[yr - r * 1.12, R + .02], [yr - r * 1.08, R + r * .82], [yr - r * .9, R + r * .98], [yr + r * .75, R + r * .98], [yr + r * 1.25, zr - .28], [yk + dk * .9, zr - .3]]
      : [...deret(-5, 120, 8).map(t => [yr - r * Math.cos(t * RAD), R + r * Math.sin(t * RAD)]), [yr + r * 1.15, zr - .22], [yr + r * 1.5, zr - .3], [yk + dk * .9, zr - .3]];
    K.add(`spatbor_depan${n}`, `${prismaX(pita(g, .03), Math.min(x0, x1), Math.max(x0, x1))}`, cat);
    lampuDepan(K, `lampu${n}`, s * (hk + (spatHw - hk) * .5), yr - r * .62, R + r * .98 + lampuR * .9, lampuR, cat, o.jaga ?? true, .05);
  });
  // kabin tegak: atap membulat, kaca depan dua daun
  const yb = yk + dk, zk = [zkap + .16, z1 - .2], m = o.miring ?? .14;
  const sisi = cr([[yk, zr - .02], [yk, zk[0] - .06], [yk + m, z1 - .13], [yk + m + .13, z1 - .02], [yb - .14, z1], [yb - .02, z1 - .12], [yb, zk[0]], [yb, zr - .02]], 1);
  const kb = kabin(K, 'kabin', { sisi, hw, ha: hw - .1, zt: zk[0], cat, cat2, kacaS: [[[yk + .2, zk[0] - .02], [yk + m + .14, zk[1]], [yb - .3, zk[1]], [yb - .24, zk[0] - .02]]], kacaD: [[-hw + .14, -.03], [.03, hw - .14]], zd: [zk[0], zk[1] - .01], yKaca: [yk - .3, yk + m + .12], kacaB: [[-.3, .3, zk[0] + .1, zk[1] - .02]],
    pintu: [[[yk + .1, zr + .05], [yk + .1, zk[0] - .06], [yk + m + .06, zk[1] + .07], [yb - .16, zk[1] + .07], [yb - .16, zr + .05]]], kursi: [[setirX, 'sopir'], [-setirX, 'juru tembak']], ys: yb - .48, zl, hs: o.hs ?? .3, setir: setirX, yDasbor: yk + .24, loreng: o.loreng });
  aksesoriKabin(K, 'kabin', { hw, yd: yk + .1, zk: (zk[0] + zk[1]) / 2, pintu: [yb - .3, zk[0] - .16], pijakan: null, cat2, tz: .28, kipas: [[-hw * .5, yk - .02 + m * .2, zk[0] + .02, -8], [hw * .5, yk - .02 + m * .2, zk[0] + .02, -8]] });
  return { ...kb, yb };
}

/** KABIN BELAH (pengangkut rudal delapan roda): dua kabin sempit kiri-kanan, kaca depan condong ke depan, moncong mesin/rudal di tengah. */
export function kabinBelah(K, o) {
  const { cat, cat2, yd, d = 2.5, W = 3.05, w = .98, z0 = 1.15, z1 = 2.75, condong = .22, zl = z1 - 1.62 } = o, zk = [z1 - .78, z1 - .16];
  if (o.satu) {   // sisi kanan tanpa kabin: bak mesin rendah + radiator
    K.add('bak_kanan', `${kotak(w, d - .2, z1 - .55 - z0, -(W / 2 - w / 2), yd + d / 2 + .08, (z0 + z1 - .55) / 2, .04)}`, cat);
    kisi(K, 'bak_kisi', -(W / 2 - w / 2), yd + d * .45, z1 - .54, w * .7, d * .5, 'z', 8, cat2);
    K.add('lampul_rumah', kotak(.62, .1, .26, -(W / 2 - w / 2), yd + .16, z0 + .28, .03), cat2); K.ulang('lampul_kaca', silinder(.085, .04, 0, 0, 0, 'y', 16), [-.15, .15].map(u => [-(W / 2 - w / 2) + u, yd + .1, z0 + .28]), LAMPU);
  }
  DUA.forEach(([s, n]) => {
    if (o.satu && s < 0) return;
    const xc = s * (W / 2 - w / 2), hw = w / 2;
    const sisi = [[yd + .25, z0], [yd + .08, z0 + .3], [yd + .02, zk[0] - .1], [yd - condong + .02, z1 - .06], [yd - condong + .08, z1], [yd + d - .12, z1], [yd + d, z1 - .1], [yd + d, z0]];
    kabin(K, 'kabin' + n, { sisi, hw, ha: hw - .05, xc, zt: zk[0], cat, cat2, kacaS: [[[yd + .22, zk[0]], [yd + .1, zk[1]], [yd + d * .43, zk[1]], [yd + d * .43, zk[0]]], [[yd + d * .55, zk[0]], [yd + d * .55, zk[1]], [yd + d * .86, zk[1]], [yd + d * .86, zk[0]]]],
      kacaD: [[-hw + .1, hw - .1]], zd: [zk[0], zk[1]], yKaca: [yd - condong - .3, yd + .2], pintu: [[[yd + .32, z0 + .1], [yd + .16, zk[0]], [yd + .05, zk[1] + .08], [yd + d * .48, zk[1] + .08], [yd + d * .48, z0 + .1]]],
      kursi: [[xc, s > 0 ? 'sopir' : 'komandan']], ys: yd + .95, zl, setir: s > 0 ? xc : undefined, hs: .4, loreng: o.loreng, benih: 1 + (s > 0) });
    if (!(K.D.gandar && K.D.gandar.as.some(y => Math.abs(y - yd - 1.95) < 1.1))) K.taruh('jokb' + n, [xc, yd + 1.95, zl + .4], 0, kursi({ h: .4, w: .46, d: .4, kaki: 'kotak', bahan: KANVAS_TUA }));
    aksesoriKabin(K, 'kabin' + n, { hw, xc, yd: yd - .05, zk: (zk[0] + zk[1]) / 2, sisiKabin: [s], pintu: [yd + d * .42, zk[0] - .2], pijakan: [yd + d * .28, z0 - .3, .3], cat2, kipas: [[xc, yd - .03 - condong * .1, zk[1] - .4, 14]] });
    K.add(`lampu${n}_rumah`, kotak(.62, .1, .26, xc, yd + .08, z0 + .28, .03), cat2);
    K.ulang(`lampu${n}_kaca`, silinder(.085, .04, 0, 0, 0, 'y', 16), [-.15, .15].map(u => [xc + u, yd + .02, z0 + .28]), LAMPU);
  });
  // moncong tengah: penutup mesin rendah, kisi, bemper pelat
  const wt = W - 2 * w;
  K.add('moncong', `${prismaX([[yd + .3, z0], [yd + .12, z0 + .2], [yd + .12, z1 - 1.0], [yd + .3, z1 - .86], [yd + d + .4, z1 - .86], [yd + d + .4, z0]], -wt / 2 + .015, wt / 2 - .015)} | bevel(sharp,.03)`, cat);
  kisi(K, 'moncong_kisi', 0, yd + .11, z0 + .34, wt - .2, .34, 'y', 6, cat2);
  K.add('bemper', `${prismaX([[yd + .02, z0 - .28], [yd - .08, z0 - .2], [yd - .08, z0 + .06], [yd + .1, z0 + .14], [yd + .3, z0 + .14], [yd + .3, z0 - .28]], -W / 2 + .06, W / 2 - .06)} | bevel(sharp,.02)`, cat2);
  DUA.forEach(([s, n]) => K.add(`kait_depan${n}`, pipa([[s * .45 - .06, yd - .02, z0 - .08], [s * .45 - .06, yd - .2, z0 - .08], [s * .45 + .06, yd - .2, z0 - .08], [s * .45 + .06, yd - .02, z0 - .08]], .028), BESI));
}

/** KABIN RENDAH LEBAR (pengangkut rudal berat modern): satu kabin pendek berhidung miring di depan gandar pertama. */
export function kabinRendah(K, o) {
  const { cat, cat2, yd, d = 2.4, W = 3.05, z0 = 1.0, z1 = 2.6, zl = z1 - 1.66, kemiringan = .62 } = o, zk = o.zk || [z1 - .74, z1 - .16], hw = W / 2;
  const sisi = [[yd + .3, z0 - .3], [yd + .04, z0 - .02], [yd, z0 + .2], [yd + .16, zk[0] - .1], [yd + kemiringan, z1 - .05], [yd + kemiringan + .1, z1], [yd + d - .1, z1], [yd + d, z1 - .08], [yd + d, z0 - .3]];
  const ky = z => yd + .16 + (kemiringan - .16) * (z - zk[0] + .1) / (z1 - zk[0] + .05), dua = o.duaPintu !== false && d > 2.2, p1 = yd + d * (dua ? .56 : .8);
  const ks = [[[ky(zk[0]) + .2, zk[0]], [ky(zk[1]) + .22, zk[1]], [p1 - .1, zk[1]], [p1 - .1, zk[0]]]];
  if (dua) ks.push([[p1 + .1, zk[0]], [p1 + .1, zk[1]], [yd + d - .22, zk[1]], [yd + d - .22, zk[0]]]);
  const garisP = [[ky(zk[0]) + .08, z0], [ky(zk[0]) + .08, zk[0]], [ky(zk[1]) + .12, zk[1] + .08], [p1, zk[1] + .08], [p1, z0]];
  const kb = kabin(K, 'kabin', { sisi, hw, ha: hw - .07, zt: zk[0], cat, cat2, kacaS: ks, kacaD: o.kacaDepan || [[-hw + .14, -.54], [-.46, .46], [.54, hw - .14]], zd: [zk[0] + .01, zk[1]], yKaca: [yd - .3, yd + kemiringan + .06], kacaB: null,
    pintu: dua ? [garisP, [[p1 + .03, z0], [p1 + .03, zk[1] + .08], [yd + d - .12, zk[1] + .08], [yd + d - .12, z0]]] : [garisP], kursi: o.duaOrang ? [[.95, 'sopir'], [-.95, 'komandan']] : [[.95, 'sopir'], [0, 'komandan'], [-.95, 'juru tembak']], ys: yd + (o.jok ?? 1.12 + kemiringan * .25), zl, hs: .4, setir: .95, layar: -.95, yDasbor: yd + .3 + kemiringan * .4, loreng: o.loreng, benih: o.benih });
  aksesoriKabin(K, 'kabin', { hw, yd: ky(zk[1]), zk: (zk[0] + zk[1]) / 2, pintu: [p1 - .16, zk[0] - .18], pijakan: [yd + d * .4, z0 - .58, .28], cat2, kipas: [[-.8, ky(zk[0]) - .05, zk[0], -38], [.8, ky(zk[0]) - .05, zk[0], -38]] });
  K.add('bemper', `${prismaX([[yd + .05, z0 - .42], [yd - .1, z0 - .34], [yd - .1, z0 - .1], [yd + .06, z0 - .02], [yd + .35, z0 - .02], [yd + .35, z0 - .42]], -hw + .04, hw - .04)} | bevel(sharp,.02)`, cat2);
  DUA.forEach(([s, n]) => {
    K.add(`lampu${n}_rumah`, kotak(.5, .1, .2, s * (hw - .42), yd - .02, z0 + .09, .03), HITAM);
    K.ulang(`lampu${n}_kaca`, silinder(.07, .04, 0, 0, 0, 'y', 16), [-.12, .12].map(u => [s * (hw - .42) + u, yd - .075, z0 + .09]), LAMPU);
    K.add(`kait_depan${n}`, pipa([[s * .5 - .06, yd - .02, z0 - .25], [s * .5 - .06, yd - .22, z0 - .25], [s * .5 + .06, yd - .22, z0 - .25], [s * .5 + .06, yd - .02, z0 - .25]], .028), BESI);
  });
  kisi(K, 'gril', 0, yd - .005, z0 + .1, W * .42, .2, 'y', 4, cat2);
  return kb;
}

/* =====================================================================================================
   4. LAMBUNG BERODA RANTAI
   ===================================================================================================== */
/** o = { cat, cat2, sisi: siluet lambung atas [[y,z],…], hw: setengah lebar lambung atas, bawah: siluet lambung bawah, wr: lebar rantai, W: lebar luar rantai,
 *  roda: [y…], R, zr = pusat roda, gigi: [y,z,R] penggerak, pemalas: [y,z,R], rol: [[y,z,r]…], gaya, pola, pitch, ban } */
export function lambungRantai(K, o) {
  const { cat, cat2, sisi, hw, bawah, wr = .4, W, roda, R, gigi, pemalas, rol = [], gaya = 'cekung', pola = 'karet', pitch = .15, t = .05, ban = .16, kendur = .06, gigiN = 12, bevel = .02 } = o;
  const x = W / 2 - wr / 2, zr = o.zr ?? R + t + .015, hb = o.hb ?? x - wr / 2 - .05;
  K.add('lambung_bawah', prismaX(bawah, -hb, hb), cat2);
  const muka = o.muka, atas = muka ? `${prismaX(sisi, -hw, hw)} | intersect(${prismaY(muka, -9, 9)})` : `${prismaX(sisi, -hw, hw)}${bevel ? ` | bevel(sharp,${bevel})` : ''}`;
  const kulit = K.sementara(o.lubang ? `${atas} | cut(${o.lubang})` : atas);
  K.add('lambung', kulit, cat);
  const [[ya, za], [yb, zb]] = kotakBatas(sisi);
  if (o.loreng) loreng(K, 'lambung', kulit, [0, (ya + yb) / 2, (za + zb) / 2], [hw, (yb - ya) / 2, (zb - za) / 2], o.loreng, { benih: o.benih || 2 });
  const depan = gigi[0] < pemalas[0], nR = roda.length;
  DUA.forEach(([s, n]) => {
    rantai(K, `rantai${n}`, { x: s * x, w: wr, pitch, t, pola, kendur, lingkaran: [[gigi[0], gigi[1], gigi[2] + .03], [pemalas[0], pemalas[1], pemalas[2] + .03], ...roda.map(y => [y, zr, R + .03])], penopang: rol.map(([y, z, r]) => [y, z, r + .03]) });
    roda.forEach((y, i) => rodaTank(K, `w${i + 1}${n}`, s, s * x, y, zr, R, wr * .62, { cat, gaya, ban, baut: nR > 6 ? 0 : 8 }));
    rodaGigi(K, `w${depan ? 0 : nR + 1}${n}`, s, s * x, gigi[0], gigi[1], gigi[2], wr * .7, { cat, gigi: gigiN });
    rodaTank(K, `w${depan ? nR + 1 : 0}${n}`, s, s * x, pemalas[0], pemalas[1], pemalas[2], wr * .5, { cat, gaya: 'lubang', ban: .05, karet: BESI, baut: 0 });
    if (rol.length) K.ulang(`rol${n}`, silinder(rol[0][2], wr * .6, 0, 0, 0, 'x', 14), rol.map(([y, z]) => [s * x, y, z]), BESI);
    K.ulang(`lengan${n}`, prismaX([[-.05, -.05], [.3, .1], [.3, .2], [-.05, .07]], -.04, .04), roda.map(y => [s * (hb + .03), y, zr]), cat2);
  });
  return { kulit, x, zr, hb };
}
// palka sopir bundar/kotak berengsel; x,y,z = pusat; part r_<id>
export function palkaKecil(K, id, x, y, z, a, b, cat, { induk } = {}) {
  K.add(`r_${id}_daun`, `${prismaZ(rrect(a, b, Math.min(a, b) * .4, Math.min(a, b) * .4, 4), 0, .05)} | bevel(sharp,.012) | move${P(x, y, z)}`, cat);
  K.add(`r_${id}_gagang`, pipa([[x - .08, y - b * .4, z + .05], [x - .08, y - b * .4, z + .1], [x + .08, y - b * .4, z + .1], [x + .08, y - b * .4, z + .05]], .012), BESI);
  K.add(`r_${id}_engsel`, silinder(.022, a * 1.2, x, y + b + .01, z + .03, 'x', 8), BESI);
  K.part(id, [x, y + b + .01, z + .03], { induk, gerak: ['x', 0, -1.6] });
}
export const periskopLuar = (K, n, titik, cat, putar) => { K.ulang(`${n}_periskop`, kotak(.2, .13, .1, 0, 0, .05, .02), titik, cat, putar); K.ulang(`${n}_periskop_kaca`, kotak(.15, .02, .05, 0, -.062, .055), titik, KACA, putar); };

/** Lambung tank keluarga T-72/T-90 (enam roda, hidung baji pendek): dipakai TOS-1A dan kendaraan turunannya. atap z = 1,42 */
export function lambungTankTimur(K, { cat, cat2, loreng: LR, atap = 1.42 }) {
  const roda = [-2.0, -1.18, -.36, .46, 1.28, 2.1];
  lambungRantai(K, { cat, cat2, W: 3.46, wr: .55, hw: 1.66, R: .36, roda, gigi: [2.95, .72, .34], pemalas: [-2.85, .68, .3], rol: [[-1.2, 1.0, .1], [.2, 1.0, .1], [1.6, 1.0, .1]], pitch: .15, pola: 'karet', loreng: LR,
    sisi: [[-3.0, 1.0], [-3.12, 1.12], [-1.85, atap], [2.7, atap], [3.35, atap - .12], [3.38, 1.0]], bawah: [[-3.2, .82], [-2.6, .42], [3.0, .42], [3.3, .72], [3.3, 1.05], [-3.1, 1.05]] });
  K.ulang('rok', kotak(.04, .72, .46, 0, 0, 0, .012), DUA.flatMap(([s]) => deret(-2.55, 2.55, 8).map(y => [s * 1.72, y, 1.0])), cat2);
  K.ulang('blok_reaktif', kotak(.36, .3, .1, 0, 0, 0, .02), [-1.2, -.8, -.4, 0, .4, .8, 1.2].flatMap(x => [[x, -2.75, 1.27], [x, -2.4, 1.35]]), cat, Array.from({ length: 14 }, () => [13.5, 0, 0]));
  DUA.forEach(([s, n]) => { lampuDepan(K, 'lampu' + n, s * 1.2, -2.95, 1.42, .09, cat2); K.add('spatbor_depan' + n, prismaX(pita([[-3.35, .82], [-3.32, 1.02], [-3.1, 1.1], [-2.8, 1.12]], .025), s * 1.45 - .28, s * 1.45 + .28), cat); K.add('kait' + n, pipa([[s * .7 - .06, -3.0, .9], [s * .7 - .06, -3.25, .9], [s * .7 + .06, -3.25, .9], [s * .7 + .06, -3.0, .9]], .03), BESI); K.ulang('bak_spatbor' + n, kotak(.5, .85, .2, 0, 0, 0, .03), [-.2, .85, 1.9].map(y => [s * 1.42, y, atap + .08]), cat); });
  palkaKecil(K, 'palkad', 0, -1.72, atap - .005, .28, .22, cat2); periskopLuar(K, 'sopir', [[0, -2.05, atap - .03]], cat2);
  kisi(K, 'mesin_kisi', 0, 2.2, atap + .01, 2.0, .8, 'z', 8, cat2); K.add('knalpot', `${kotak(.14, .7, .2, 1.74, 1.7, atap - .1, .02)}`, BAJA_TUA);
  K.ulang('drum', `${bubut([[0, -.42], [.24, -.42], [.26, -.38], [.26, .38], [.24, .42], [0, .42]], 18)} | rot(0,90,0)`, [[-.55, 3.52, 1.18], [.55, 3.52, 1.18]], cat); K.add('drum_penahan', gab([-.85, -.25, .25, .85].map(x => pipa([[x, 3.3, 1.0], [x, 3.55, .9], [x, 3.8, 1.1]], .022))), cat2);
}

/* =====================================================================================================
   5. RUDAL, TABUNG, PEMBUNGKUS
   ===================================================================================================== */
export const HULU = CAT('#3f4a38'), RUDAL_PUTIH = CAT('#dcdcd4', .5, .05), RUDAL_HIJAU = CAT('#5a6647', .6), RUDAL_ABU = CAT('#a3a9a6', .5, .1);
/** Rudal di sumbu +z lokal, EKOR di z = 0, hidung di z = L (pakai letak(…, [x,y,z], [90,0,0]) → hidung menghadap −y; [0,0,0] → berdiri).
 *  ruas = [[z0, r0, z1, r1, bahan], …] badan bertingkat; hidung = [z0, r, panjang, bahan, 'ogif'|'kerucut'|'tumpul']; sirip = [[z0, akar, ujung, tinggi, geser, jari, tebal, bahan, n, sudut], …]; gelang = [[z, lebar, r, bahan]] */
export function rudalTegak({ ruas, hidung, sirip: S = [], gelang = [], nosel, seg = 26 }) {
  return L => {
    ruas.forEach(([z0, r0, z1, r1, b], i) => L.add(`ruas${i}`, `revolve(${pts2([[0, z0], [r0, z0], [r1, z1], [0, z1]])}, segs=${seg})`, b));
    if (hidung) {
      const [z0, r, p, b, jenis = 'ogif', tumpul = .06] = hidung;
      const prof = jenis === 'kerucut' ? [[r, 0], [r * tumpul * 1.6, p * .97], [r * tumpul, p * .99], [0, p]] : jenis === 'tumpul' ? deret(0, 1, 7).map(u => [r * Math.sqrt(Math.max(0, 1 - u * u)), u * p]) : deret(0, 1, 9).map(u => [u === 1 ? 0 : r * (1 - u ** 2) ** .8 * (1 - u * .12), u * p]);
      L.add('hidung', `revolve(${pts2([[0, z0 - .002], ...prof.map(([a, c]) => [Math.max(0, a), z0 + c])])}, segs=${seg})`, b);
    }
    gelang.forEach(([z, w, r, b], i) => L.add(`gelang${i}`, `revolve(${pts2([[r * .9, z], [r * 1.006 + .003, z], [r * 1.006 + .003, z + w], [r * .9, z + w]])}, segs=${seg})`, b || HITAM));
    S.forEach(([z0, akar, ujung, h, geser, r, t, b, n = 4, sudut = 45], i) => {
      const satu = `extrude2d(${pts2([[r * .92, z0], [r + h, z0 + geser], [r + h, z0 + geser + ujung], [r * .92, z0 + akar]])}, z0=${f(-t / 2)}, z1=${f(t / 2)}) | rot(90,0,0)`;
      L.ulang(`sirip${i}`, satu, Array.from({ length: n }, () => [0, 0, 0]), b, Array.from({ length: n }, (_, k) => [0, 0, sudut + (k * 360) / n]));
    });
    if (nosel) nosel.forEach(([x, y, r, p], i) => L.add(`nosel${i}`, `revolve(${pts2([[r * .5, .05], [r * .62, 0], [r, -p], [r * .9, -p], [r * .5, -.02]])}, segs=18) | move${P(x, y, 0)}`, CAT('#3d3b39', .5, .5)));
  };
}
/** Tabung kedap sepanjang −y: o = { x, y0 (mulut depan), y1, z, R, cat, tutup: bahan, gelang: n, lebarGelang, kepala: 'datar'|'kubah' } */
export function tabung(K, n, { x = 0, y0, y1, z, R, cat, tutup = HITAM, gelang = 5, wg = .06, tg = .03, kepala = 'datar', seg = 26, catGelang = cat, loreng: LR, benih, ekor = 'kubah' }) {
  const L = y1 - y0, prof = [[0, -L], [R * .7, -L], [R * (ekor === 'kubah' ? .95 : 1), -L + (ekor === 'kubah' ? .1 : .01)], [R, -L + .16], [R, -.16], [R, 0]];
  K.add(n, bubutY([...prof, [0, 0]], x, y0, z, seg), cat);
  K.add(`${n}_tutup`, kepala === 'kubah' ? bubutY([[0, -.01], [R * 1.03, -.01], [R * 1.03, .05], [R * .9, .14], [R * .5, .22], [0, .25]], x, y0, z, seg) : bubutY([[0, -.02], [R * 1.05, -.02], [R * 1.05, .07], [R * .9, .1], [R * .82, .06], [0, .06]], x, y0, z, seg), tutup);
  if (LR) loreng(K, n, `${bubutY([...prof, [0, 0]], x, y0, z, seg)}`, [x, (y0 + y1) / 2, z], [R, L / 2, R], LR, { benih, n: Math.max(2, Math.round(L / 3)) });
  if (gelang) K.ulang(`${n}_gelang`, `revolve(${pts2([[R * .95, -wg / 2], [R + tg, -wg / 2], [R + tg, wg / 2], [R * .95, wg / 2]])}, segs=${seg}) | rot(90,0,0)`, deret(y0 + L * .1, y1 - L * .08, gelang).map(y => [x, y, z]), catGelang);
}
/** Ikatan pipa roket: titik = [[x,z],…]; mulut depan y0, belakang y1; isi = 'hidung' memperlihatkan hidung roket */
export function pipaRoket(K, n, titik, { y0, y1, r, cat, hidung = MERAH, isi = true, seg = 14, ulir = false }) {
  const L = y1 - y0, dalam = Math.min(.35, L * .2);
  K.ulang(`${n}_pipa`, `revolve(${pts2([[0, -L + .02], [r * .62, -L + .02], [r * .62, -L], [r, -L], [r, 0], [r * .86, 0], [r * .86, -dalam], [0, -dalam]])}, segs=${seg}) | rot(90,0,0)`, titik.map(([x, z]) => [x, y0, z]), cat);
  if (isi) K.ulang(`${n}_hidung`, `revolve(${pts2([[0, -dalam - .02], [r * .78, -dalam - .02], [r * .7, -dalam * .75], [r * .42, -dalam * .3], [r * .14, -dalam * .06], [0, -dalam * .04]])}, segs=10) | rot(90,0,0)`, titik.map(([x, z]) => [x, y0, z]), hidung);
}
export const kisiTitik = (kolom, baris, dx, dz, x0 = 0, z0 = 0) => Array.from({ length: baris }, (_, j) => Array.from({ length: kolom }, (_, i) => [x0 + (i - (kolom - 1) / 2) * dx, z0 + (j - (baris - 1) / 2) * dz])).flat();
/** Panel radar datar: bingkai + rusuk kisi + punggung berisi kotak elektronik. Pusat (x,y,z), muka −y, lebar w, tinggi h, tebal t, condong a derajat (positif = muka mendongak) */
export function panelRadar(K, n, x, y, z, w, h, { t = .25, a = 0, cat, muka = CAT('#6d7468', .7), kolom = 8, baris = 10, bentuk = 'kotak', punggung = true, putar = 0 } = {}) {
  K.letak(n, [x, y, z], [-a, 0, putar], L => {
    const sudut = bentuk === 'segi8' ? Math.min(w, h) * .2 : bentuk === 'bulat' ? 0 : .03;
    const kon = (d = 0) => bentuk === 'bulat' ? lingkar(30, 1, (c, s) => [c * (w / 2 - d), s * (h / 2 - d)]) : [[-w / 2 + sudut, -h / 2], [w / 2 - sudut, -h / 2], [w / 2, -h / 2 + sudut], [w / 2, h / 2 - sudut], [w / 2 - sudut, h / 2], [-w / 2 + sudut, h / 2], [-w / 2, h / 2 - sudut], [-w / 2, -h / 2 + sudut]].map(([p, q]) => [p * (1 - 2 * d / w), q * (1 - 2 * d / h)]);
    L.add('_bak', `${prismaY(kon(), -t / 2, t / 2)}${bentuk === 'bulat' ? '' : ' | bevel(sharp,.012)'}`, cat);
    L.add('_muka', prismaY(kon(.07), -t / 2 - .02, -t / 2 + .02), muka);
    if (kolom) {
      const m = bentuk === 'kotak' ? 1 : .0, pot = (u, W2, H2) => (bentuk === 'bulat' ? Math.sqrt(Math.max(.05, 1 - (u / (W2 / 2)) ** 2)) : bentuk === 'segi8' ? Math.min(1, 1 - Math.max(0, Math.abs(u) - (W2 / 2 - sudut)) / (H2 / 2)) : 1);
      L.add('_kisi', gab([...deret(-w / 2 + .1, w / 2 - .1, kolom + 1).map(u => kotak(.018, .02, (h - .16) * pot(u, w, h), u, -t / 2 - .025, 0)), ...deret(-h / 2 + .1, h / 2 - .1, baris + 1).map(v => kotak((w - .16) * pot(v, h, w), .016, .018, 0, -t / 2 - .024, v))]), CAT('#4c5249', .7));
    }
    if (punggung) { L.ulang('_kotak', kotak(w * .26, .16, h * .22, 0, 0, 0, .02), kisiTitik(2, 3, w * .42, h * .3).map(([p, q]) => [p, t / 2 + .06, q]), CAT('#474c42')); L.add('_rusuk', `${kotak(w * .9, .06, .06, 0, t / 2 + .02, h * .46)} | add(${kotak(w * .9, .06, .06, 0, t / 2 + .02, -h * .46)})`, HITAM); }
  });
}
/** Piring parabola: pusat (x,y,z) = dasar piring, muka −y (putar lewat letak), jari a (mendatar) × b (tegak), dalam d. kisi = jala kawat berusuk */
export function piring(K, n, x, y, z, a, b, d, { cat = CAT('#8b9288'), jala = false, corong = d * 2.2, rot = [0, 0, 0], tebal = .03, nr = 9, nl = 7 } = {}) {
  K.letak(n, [x, y, z], rot, L => {
    if (!jala) {
      const u = deret(0, 1, 9);
      L.add('_piring', `revolve(${pts2([...u.map(v => [v, d * v * v - tebal]), ...u.slice().reverse().map(v => [v, d * v * v])])}, segs=32) | rot(90,0,0) | scale(${f(a)},1,${f(b)})`, cat);
      L.ulang('_rusuk', pipa([[0, .03 + tebal, 0], [.35, -d * .12 + .03 + tebal, 0], [.7, -d * .49 + .03 + tebal, 0], [.98, -d * .96 + .03 + tebal, 0]].map(([p, q]) => [p * Math.min(a, b), q, 0]), .025), Array.from({ length: 6 }, () => [0, 0, 0]), HITAM, Array.from({ length: 6 }, (_, i) => [0, i * 60, 0]));
    } else {
      const lk = (p, q) => -d * ((p / a) ** 2 + (q / b) ** 2), batas = u => Math.sqrt(Math.max(.02, 1 - u * u));
      L.add('_jala', gab([...deret(-.96, .96, nr).map(u => { const q = b * batas(u) ** (b / a < .7 ? .6 : 1); return pipa(deret(-q, q, 6).map(v => [u * a, lk(u * a, v), v]), .016); }), ...deret(-.94, .94, nl).map(u => { const q = a * batas(u) ** (b / a < .7 ? .35 : 1); return pipa(deret(-q, q, 9).map(v => [v, lk(v, u * b), u * b]), .018); })]), cat);
      L.add('_bingkai', gab([pipa([...lingkar(24, 1, (c, s) => { const p = Math.sign(c) * Math.abs(c) ** .6 * a, q = Math.sign(s) * Math.abs(s) ** .8 * b; return [p, lk(p, q) + .02, q]; }), [a, lk(a, 0) + .02, 0]], .028), pipa(deret(-a, a, 9).map(v => [v, lk(v, 0) + .06, 0]), .04)]), cat);
    }
    if (corong) L.add('_corong', `${gab([[a * .55, 0], [-a * .55, 0], [0, -b * .6]].map(([p, q]) => pipa([[p, -d * ((p / a) ** 2 + (q / b) ** 2), q], [p * .06, -corong, q * .06]], .02)))} | add(${bubutY([[0, -.1], [.1, -.1], [.14, -.02], [.14, .16], [0, .16]], 0, -corong, 0, 14)})`, HITAM);
  });
}
/** Menara kisi segi empat meruncing: alas (x,y,z0) lebar w0 → w1 setinggi h; n ruas silang */
export function menaraKisi(K, n, x, y, z0, w0, w1, h, { ruas = 6, r = .05, bahan = BESI, seg } = {}) {
  const W = k => w0 + (w1 - w0) * k, sd = [[-1, -1], [1, -1], [1, 1], [-1, 1]], S = [];
  sd.forEach(([a, b]) => S.push(pipa([[x + a * w0 / 2, y + b * w0 / 2, z0], [x + a * w1 / 2, y + b * w1 / 2, z0 + h]], r)));
  for (let i = 0; i < ruas; i++) { const k0 = i / ruas, k1 = (i + 1) / ruas; sd.forEach(([a, b], j) => { const [c, d] = sd[(j + 1) % 4], q = (u, v, k) => [x + u * W(k) / 2, y + v * W(k) / 2, z0 + h * k]; S.push(pipa([q(a, b, k0), q(c, d, k1)], r * .55), pipa([q(c, d, k0), q(a, b, k1)], r * .55), pipa([q(a, b, k1), q(c, d, k1)], r * .6)); }); }
  for (let i = 0; i < S.length; i += 26) K.add(`${n}${i ? '_' + i : ''}`, gab(S.slice(i, i + 26)), bahan);
}

/* =====================================================================================================
   6. PELUNCUR ROKET ARTILERI
   ===================================================================================================== */
const { DATA, ASET, aset } = buatDaftar();
export { DATA };
const PR = { kelompok: 'Peluncur roket' };
/** Meja putar + ikatan pipa: o = { titik, y0, y1, r, yT/zT pusat meja, yp/zp engsel dongak, cat, cat2, n = pelat ikat, roket: indeks pipa yang roketnya bisa meluncur, bungkus: kotak luar tertutup } */
export function peluncurPipa(K, o) {
  const { titik, y0, y1, r, yT, zT, yp, zp, cat, cat2, pelat = 4, roket = 0, R0 = .75, hidung = MERAH, naik = -.95, badanRoket = CAT('#8b8f82', .5, .2) } = o, xs = titik.map(p => p[0]), zs = titik.map(p => p[1]);
  const xa = Math.min(...xs) - r - .02, xb = Math.max(...xs) + r + .02, za = Math.min(...zs) - r - .02, zb = Math.max(...zs) + r + .02, w = xb - xa, h = zb - za, xc = (xa + xb) / 2, zc = (za + zb) / 2;
  pipaRoket(K, 'r_peluncur', titik.filter((_, i) => i !== roket), { y0, y1, r, cat, hidung });
  pipaRoket(K, 'r_peluncur_a', [titik[roket]], { y0, y1, r, cat, isi: false });
  K.letak('r_rudal_', [titik[roket][0], y0 - 0 + (y1 - y0) * .93, titik[roket][1]], [90, 0, 0], rudalTegak({ seg: 12, ruas: [[0, r * .74, (y1 - y0) * .72, r * .74, badanRoket]], hidung: [(y1 - y0) * .72, r * .76, (y1 - y0) * .2, hidung], sirip: [[.02, .2, .12, r * .1, .08, r * .74, .008, badanRoket]] }));
  K.part('rudal', [titik[roket][0], (y0 + y1) / 2, titik[roket][1]], { induk: 'peluncur', gerak: ['pz', 0, 40] });
  // pelat ikat berlubang tidak perlu: pipa menembus pelat
  K.ulang('r_peluncur_pelat', `${prismaY(rrect(w / 2 + .03, h / 2 + .03, .06, .06, 3), -.025, .025)}`, deret(y0 + (y1 - y0) * .12, y1 - (y1 - y0) * .1, pelat).map(y => [xc, y, zc]), cat2);
  K.add('r_peluncur_rel', gab(DUA.map(([s]) => kotak(.08, (y1 - y0) * .8, .12, xc + s * w * .3, (y0 + y1) / 2 + .1, za - .08))), cat2);
  K.add('r_peluncur_poros', `${silinder(.09, w * .8, xc, yp, zp, 'x', 14)} | add(${gab(DUA.map(([s]) => prismaX([[yp - .16, zp - .1], [yp + .16, zp - .1], [yp + .3, za], [yp - .5, za]], xc + s * w * .3 - .03, xc + s * w * .3 + .03)))})`, cat2);
  K.add('r_peluncur_teropong', `${kotak(.16, .28, .2, xa - .13, yp - .5, zp + .3, .02)} | add(${kotak(.1, .1, .08, xa - .05, yp - .5, zp + .22)})`, HITAM);
  K.part('peluncur', [xc, yp, zp], { induk: 'alas', gerak: ['x', 0, naik] });
  // meja putar, dua dinding penopang, tabung dongkrak
  K.add('r_alas_meja', `${bubut([[0, 0], [R0, 0], [R0, .1], [R0 * .9, .16], [0, .16]], 28)} | move${P(0, yT, zT)}`, cat2);
  K.add('r_alas_penopang', gab(DUA.map(([s]) => prismaX([[yT - R0 * .8, zT + .14], [yp + .22, zT + .14], [yp + .15, zp + .12], [yp - .15, zp + .12], [yT - R0 * .3, zT + .34], [yT - R0 * .8, zT + .3]], xc + s * w * .42 - .04, xc + s * w * .42 + .04))), cat);
  K.add('r_alas_dongkrak', pipa([[xc, yT - R0 * .55, zT + .16], [xc, yT - R0 * .55 - .02 + (yT - yp) * .1, Math.max(za - .1, zT + .3)]], .07), KROM);
  K.part('alas', [0, yT, zT], { gerak: ['y', -Math.PI * .6, Math.PI * .6] });
  return { xa, xb, za, zb };
}

/* ---------- BM-21 ---------- P 7,35 × L 2,40 × T 3,09. Ciri: truk bermoncong Ural enam roda, 40 pipa (4 baris × 10), ban cadangan di belakang kabin, kabin bundar kaca dua daun. */
aset('peluncur-roket-40-63', { ...PR, nama: 'Truk peluncur 40 roket 1963', acuan: 'BM-21 Grad (Ural-375D)', tahun: 1963, ukuran: [2.4, 7.35, 3.09] }, K => {
  const h = HIJAU, cat = CAT(h), cat2 = CAT(gelap(h)), yd = -3.68, R = .6, zr = 1.12;
  sasis(K, { cat, cat2, yd, yb: 3.62, W: 2.4, R, WB: .38, as: [-2.42, 1.08, 2.48], zr, spat: 'rata', tanpaSpatDepan: true });
  kabinBonet(K, { cat, cat2, yd, kap: 1.72, dk: 1.35, W: 2.4, zr, z1: 2.68, R, WB: .38, yr: -2.42, hk: .5, zkap: 1.85, gaya: 'rata', hwKabin: 1.08 });
  petiSamping(K, 'peti_l', -1, -1.2, -.5, .3, .72, 1.1, .5, cat2); petiSamping(K, 'peti_r', 1, 1.2, -.5, .3, .72, 1.1, .5, cat2);
  K.add('geladak', `${kotak(2.3, 4.1, .07, 0, 1.55, zr + .1, .015)}`, cat2);
  rodaTruk(K, 'cadangan', 1, 0, 0, .58, .34, cat, { part: false }); K.isi.splice(-4).forEach(q => K.isi.push(q.titik ? { ...q, titik: q.titik.map(([a, b, c]) => [a - .68, b - .2, c + zr + .12]) } : { ...q, bentuk: q.bentuk + ` | move(-.68,-.2,${zr + .12})` }));
  peluncurPipa(K, { titik: kisiTitik(10, 4, .172, .172, 0, 2.68), y0: .02, y1: 3.02, r: .078, yT: 1.75, zT: zr + .13, yp: 2.3, zp: 1.95, cat, cat2, roket: 34, hidung: CAT('#6d7358') });
});

/** Kotak roket sekali pakai (pod) di part `a`: x pusat, y0 mulut depan, y1, z pusat, w × h, kolom × baris tutup bundar r */
export function pod(K, a, n, x, y0, y1, z, w, h, kolom, baris, r, cat, { tutup = CAT('#3b3f36', .7), rusuk = 4, persegi = false, loreng: LR, benih } = {}) {
  if (LR) loreng(K, `${a}${n}`, kotak(w, y1 - y0, h, x, (y0 + y1) / 2, z, .025), [x, (y0 + y1) / 2, z], [w / 2, (y1 - y0) / 2, h / 2], LR, { benih, n: 3 });
  K.add(`${a}${n}`, kotak(w, y1 - y0, h, x, (y0 + y1) / 2, z, .025), cat);
  const t = kisiTitik(kolom, baris, w / kolom * .97, h / baris * .97, x, z);
  K.ulang(`${a}${n}_tutup`, persegi ? kotak(r * 1.9, .05, r * 1.9, 0, 0, 0, .03) : bubutY([[0, -.02], [r, -.02], [r, .035], [r * .8, .035], [r * .74, .012], [0, .012]], 0, 0, 0, 18), t.map(([p, q]) => [p, y0, q]), tutup);
  K.ulang(`${a}${n}_nosel`, silinder(r * .8, .06, 0, 0, 0, 'y', 14), t.map(([p, q]) => [p, y1, q]), HITAM);
  if (rusuk) K.ulang(`${a}${n}_rusuk`, `${kotak(w + .05, .07, h + .05, 0, 0, 0, .012)}`, deret(y0 + .25, y1 - .25, rusuk).map(y => [x, y, z]), cat);
}
/** Penopang peluncur kotak di meja putar: part alas + engsel peluncur. w = lebar antar dinding */
export function dudukanPeluncur(K, { yT, zT, yp, zp, w, R0 = .8, cat, cat2, naik = -1.05, dongkrakY = yT - R0 * .6, dongkrakZ = zp, putar = Math.PI, meja = true }) {
  if (meja) K.add('r_alas_meja', `${bubut([[0, 0], [R0, 0], [R0, .12], [R0 * .9, .18], [0, .18]], 28)} | move${P(0, yT, zT)}`, cat2);
  K.add('r_alas_penopang', `${gab(DUA.map(([s]) => prismaX([[yT - R0 * .7, zT + .12], [yp + .3, zT + .12], [yp + .18, zp + .15], [yp - .18, zp + .15], [yT - R0 * .2, zT + .4], [yT - R0 * .7, zT + .34]], s * w / 2 - .05, s * w / 2 + .05)))} | add(${kotak(w, R0 * 1.4, .12, 0, yT, zT + .22)})`, cat);
  K.add('r_alas_dongkrak', gab(DUA.map(([s]) => pipa([[s * w * .28, yT + R0 * .3, zT + .2], [s * w * .28, dongkrakY, dongkrakZ]], .06))), KROM);
  K.add('r_peluncur_as', silinder(.1, w + .16, 0, yp, zp, 'x', 16), cat2);
  K.part('alas', [0, yT, zT], { gerak: ['y', -putar, putar] }); K.part('peluncur', [0, yp, zp], { induk: 'alas', gerak: ['x', 0, naik] });
}
/** Rudal/roket yang siap meluncur di dalam wadah part peluncur: pusat mulut (x, yMulut, z), panjang L, jari R (sembunyi di balik tutup sampai digeser) */
export function roketSiap(K, id, x, yMulut, z, R, L, { bahan = CAT('#8b8f82', .5, .2), hidung = CAT('#4b5040'), jenis = 'ogif', induk = 'peluncur', sirip: S = 1 } = {}) {
  K.letak(`r_${id}_`, [x, yMulut + L + .06, z], [90, 0, 0], rudalTegak({ seg: 14, ruas: [[0, R, L * .76, R, bahan]], hidung: [L * .76, R, L * .24, hidung, jenis], sirip: S ? [[.03, L * .08, L * .05, R * .16, L * .02, R, .012, bahan]] : [] }));
  K.part(id, [x, yMulut + L / 2, z], { induk, gerak: ['pz', 0, 60] });
}

/* ---------- BM-13 Katyusha di truk Studebaker ---------- P 7,47 × L 2,30 × T 2,80. Ciri: 8 rel balok I sepanjang 5 m di atas kabin, 16 roket M-13 bersirip menempel di atas & bawah rel, pelindung api di kaca kabin, truk bermoncong. */
aset('peluncur-roket-rel-41', { ...PR, nama: 'Peluncur roket rel 1941', acuan: 'BM-13N Katyusha (truk US6)', tahun: 1941, ukuran: [2.3, 7.47, 2.8] }, K => {
  const h = '#5f6b48', cat = CAT(h), cat2 = CAT(gelap(h)), yd = -3.6, R = .47, zr = .92;
  sasis(K, { cat, cat2, yd, yb: 3.55, W: 2.2, R, WB: .23, as: [-2.72, 1.45, 2.52], ganda: [1, 2], zr, spat: 'rata', tanpaSpatDepan: true });
  kabinBonet(K, { cat, cat2, yd, kap: 1.62, dk: 1.2, W: 2.2, zr, z1: 2.3, R, WB: .23, yr: -2.72, hk: .44, zkap: 1.5, hwKabin: .88, zl: .82, setirX: .4 });
  K.add('pelindung_kaca', gab(DUA.map(([s]) => kotak(.8, .02, .42, s * .44, -2.13, 1.98, 0, [-28, 0, 0]))), cat2);
  tangkiSolar(K, 'tangki', 1, 1.08, -.15, .72, .24, .8, cat2); petiSamping(K, 'peti', -1, -1.08, -.45, .35, .55, .9, .4, cat2);
  K.add('bingkai', `${kotak(1.5, 3.2, .12, 0, 1.35, 1.02)} | add(${gab([.55, 2.3].flatMap(y => DUA.map(([s]) => kotak(.1, .12, 1.05, s * .62, y, 1.55))))}) | add(${kotak(1.4, .1, .1, 0, .55, 2.05)}) | add(${kotak(1.4, .1, .1, 0, 2.3, 2.05)})`, cat2);
  const xr = deret(-.95, .95, 8), y0 = -2.35, y1 = 2.85, z = 2.46, a = [90, 0, 0];
  K.ulang('r_peluncur_rel', `${kotak(.075, y1 - y0, .018, 0, 0, .06)} | add(${kotak(.075, y1 - y0, .018, 0, 0, -.06)}) | add(${kotak(.02, y1 - y0, .13, 0, 0, 0)})`, xr.map(x => [x, (y0 + y1) / 2, z]), cat);
  K.ulang('r_peluncur_lubang', silinder(.028, .03, 0, 0, 0, 'x', 10), xr.flatMap(x => deret(y0 + .3, y1 - .3, 7).map(y => [x, y, z])), HITAM);
  K.add('r_peluncur_ikat', gab([y0 + .5, -.2, 1.1, 2.3].map(y => kotak(2.1, .09, .07, 0, y, z - .1))), cat2);
  const roket = L => rudalTegak({ seg: 12, ruas: [[.03, .06, 1.3, .06, CAT('#6c7462', .5)]], hidung: [1.3, .066, .5, CAT('#59614d', .5)], sirip: [[.05, .22, .16, .1, .05, .06, .008, CAT('#6c7462', .5)]] })(L);
  const M1 = new Rakit(); M1.D = {}; M1.letak('', [0, 0, 0], a, roket);
  const tk = xr.flatMap(x => [[x, 2.75, z + .15], [x, 2.75, z - .19]]).slice(1);
  M1.isi.forEach(q => q.titik ? q.titik.forEach((_, i) => K.ulang('r_peluncur_roket_' + q.nama, q.bentuk, tk, q.bahan, tk.map(() => q.putar[i]))) : K.ulang('r_peluncur_roket_' + q.nama, q.bentuk, tk, q.bahan));
  K.letak('r_rudal_', [xr[0], 2.75, z + .15], a, roket);
  K.part('rudal', [xr[0], 2, z + .15], { induk: 'peluncur', gerak: ['pz', 0, 40] });
  K.part('peluncur', [0, 2.3, 2.14], { gerak: ['x', 0, -.72] });
  K.add('r_peluncur_engsel', silinder(.05, 1.6, 0, 2.3, 2.14, 'x', 12) + ` | add(${kotak(1.3, .1, .28, 0, 2.3, 2.25)})`, cat2);
  K.add('ulir', pipa([[0, .7, 1.1], [0, .3, 2.3]], .05), KROM); K.add('engkol', pipa([[-.72, 2.2, 1.45], [-.95, 2.2, 1.45], [-.95, 2.35, 1.3], [-1.05, 2.35, 1.3]], .018), BESI);
});

/* ---------- Nebelwerfer 41 ---------- P 3,60 × L 1,67 × T 1,49. Ciri: enam laras pendek melingkar seperti silinder pistol, kereta dua roda dari meriam antitank ringan, dua kaki belakang, tumpuan depan. */
aset('peluncur-roket-enam-laras-41', { ...PR, nama: 'Peluncur roket enam laras 1941', acuan: '15 cm Nebelwerfer 41', tahun: 1941, ukuran: [1.67, 3.6, 1.49], halus: 28 }, K => {
  const cat = CAT('#6d7067'), cat2 = CAT('#565950'), R = .46, c = [0, -.72, 1.12], T = lingkar(6, .2, (a, b) => [a, b], Math.PI / 2);
  DUA.forEach(([s, n]) => rodaTruk(K, 'w0' + n, s, s * .72, -.55, R, .2, cat, { kembang: 0 }));
  K.add('gandar', `${silinder(.05, 1.3, 0, -.55, R, 'x', 12)} | add(${kotak(.5, .3, .22, 0, -.5, .55, .03)}) | add(${prismaX([[-.68, .6], [-.3, .6], [-.38, 1.02], [-.6, 1.02]], -.3, -.25)}) | add(${prismaX([[-.68, .6], [-.3, .6], [-.38, 1.02], [-.6, 1.02]], .25, .3)})`, cat);
  DUA.forEach(([s, n]) => { K.add('kaki_' + n, pipa([[s * .16, -.4, .52], [s * .24, .8, .34], [s * .3, 2.0, .16]], .05), cat); K.add('taji_' + n, kotak(.24, .05, .3, s * .3, 2.06, .15, .01, [-12, 0, 0]), cat2); K.add('gagang_' + n, pipa([[s * .24, 1.5, .28], [s * .24, 1.5, .42], [s * .3, 1.75, .38], [s * .3, 1.75, .22]], .014), BESI); });
  K.add('tumpuan', `${pipa([[0, -.7, .5], [0, -.95, .06]], .035)} | add(${bubut([[0, 0], [.13, 0], [.13, .03], [0, .05]], 14)} | move(0,-.95,0))`, cat2);
  pipaRoket(K, 'r_peluncur', T.slice(0, 5).map(([x, z]) => [x, c[2] + z]), { y0: -1.42, y1: -.12, r: .092, cat, hidung: CAT('#4b5648'), seg: 18 });
  pipaRoket(K, 'r_peluncur_a', [[T[5][0], c[2] + T[5][1]]], { y0: -1.42, y1: -.12, r: .092, cat, isi: false, seg: 18 });
  roketSiap(K, 'rudal', T[5][0], -1.38, c[2] + T[5][1], .072, 1.0, { hidung: CAT('#4b5648'), sirip: 0 });
  K.ulang('r_peluncur_cincin', `${bubut([[0, -.03], [.315, -.03], [.315, .03], [0, .03]], 24)} | rot(90,0,0)`, [[0, -1.2, c[2]], [0, -.72, c[2]], [0, -.28, c[2]]], cat2);
  K.add('r_peluncur_as', `${silinder(.05, .66, 0, -.5, .95, 'x', 12)} | add(${kotak(.36, .5, .08, 0, -.6, .84)})`, cat2); K.add('r_peluncur_bidik', `${kotak(.07, .16, .14, -.4, -.62, 1.24, .01)} | add(${pipa([[-.3, -.55, 1.0], [-.4, -.6, 1.2]], .016)})`, HITAM);
  K.part('peluncur', [0, -.5, .95], { gerak: ['x', .1, -.7] });
  K.add('roda_putar', `torus(.11,.014,segs=16,rings=6) | rot(0,90,0) | move(-.36,-.3,.86) | add(${pipa([[-.3, -.3, .86], [-.36, -.3, .86]], .015)})`, BESI);
});

/* ---------- Land Mattress ---------- P 3,75 × L 1,80 × T 1,65. Ciri: kotak 32 pipa pendek (4 baris × 8) di kereta dua roda bertali tarik tunggal. */
aset('peluncur-roket-gandeng-44', { ...PR, nama: 'Peluncur roket gandeng 1944', acuan: 'Land Mattress (30 laras)', tahun: 1944, ukuran: [1.8, 3.75, 1.65], halus: 26 }, K => {
  const cat = CAT('#6a6b4b'), cat2 = CAT('#50523a'), R = .42;
  DUA.forEach(([s, n]) => { rodaTruk(K, 'w0' + n, s, s * .78, .55, R, .22, cat, { kembang: 12 }); K.add('spatbor' + n, prismaX(pita(deret(5, 175, 9).map(t => [.55 - .5 * Math.cos(t * RAD), R + .5 * Math.sin(t * RAD)]), .02), s * .78 - .14, s * .78 + .14), cat); });
  K.add('gandar', `${silinder(.05, 1.4, 0, .55, R, 'x', 12)} | add(${kotak(1.0, 1.1, .1, 0, .55, .62)})`, cat2);
  K.add('tiang_tarik', `${gab(DUA.map(([s]) => pipa([[s * .42, .1, .6], [s * .1, -2.0, .52]], .045)))} | add(${pipa([[0, -1.95, .52], [0, -2.4, .52]], .05)})`, cat); K.add('mata_tarik', 'torus(.08,.028,segs=16,rings=8) | move(0,-2.48,.52)', BESI);
  K.add('roda_kecil', `${pipa([[.12, -1.85, .5], [.12, -1.85, .16]], .03)} | add(${silinder(.14, .07, .17, -1.85, .14, 'x', 16)})`, HITAM);
  const T = kisiTitik(8, 4, .128, .128, 0, 1.3); pipaRoket(K, 'r_peluncur', T.filter((_, i) => i !== 27), { y0: -.5, y1: 1.1, r: .055, cat: cat2, hidung: CAT('#a89a62') }); pipaRoket(K, 'r_peluncur_a', [T[27]], { y0: -.5, y1: 1.1, r: .055, cat: cat2, isi: false });
  roketSiap(K, 'rudal', T[27][0], -.44, T[27][1], .04, 1.3, { hidung: CAT('#a89a62') });
  K.ulang('r_peluncur_pelat', kotak(1.1, .05, .58, 0, 0, 0, .01), [-.32, .3, .92].map(y => [0, y, 1.3]), cat); K.add('r_peluncur_as', `${silinder(.04, 1.2, 0, .6, .92, 'x', 12)} | add(${kotak(.9, .9, .06, 0, .5, .98)})`, cat2);
  K.add('dudukan', gab(DUA.map(([s]) => prismaX([[.35, .62], [.85, .62], [.68, .98], [.52, .98]], s * .58 - .03, s * .58 + .03))), cat); K.part('peluncur', [0, .6, .92], { gerak: ['x', 0, -.7] });
  K.add('engkol', `${pipa([[.62, .3, .78], [.78, .3, .78], [.78, .16, .7], [.88, .16, .7]], .016)}`, BESI); K.add('peti', kotak(.7, .3, .3, 0, -.25, .78, .02), cat);
});

/** Dua belas pipa besar 300 mm khas Smerch: baris atas 4, dua blok 2×2 di kiri-kanan bawah */
const titikDuaBelas = (z, r, c = .12) => { const d = r * 2.12; return [2, 1, 0].flatMap(j => [-1.5, -.5, .5, 1.5].map(i => [i * d + (j < 2 ? Math.sign(i) * c : 0), z + (j - 1) * d])); };

/* ---------- BM-27 Uragan ---------- P 9,63 × L 2,80 × T 3,23. Ciri: ZIL-135 delapan roda (jarak 1-2 dan 3-4 lebar, tengah rapat), kabin datar kaca lebar tiga daun, 16 pipa 220 mm (4 + 6 + 6). */
aset('peluncur-roket-berat-16-75', { ...PR, nama: 'Truk peluncur 16 roket berat 1975', acuan: 'BM-27 Uragan (ZIL-135LM)', tahun: 1975, ukuran: [2.8, 9.63, 3.23] }, K => {
  const h = HIJAU, cat = CAT(h), cat2 = CAT(gelap(h)), yd = -4.75, R = .66, zr = 1.18;
  sasis(K, { cat, cat2, yd, yb: 4.75, W: 2.8, R, WB: .44, as: [-3.1, -.75, .75, 3.1], zr, spat: 'lengkung' });
  kabinDatar(K, { cat, cat2, yd, d: 1.95, W: 2.72, z0: 1.05, z1: 2.55, zl: .98, miring: .1, zk: [1.72, 2.36], kacaDepan: [[-1.2, -.5], [-.42, .42], [.5, 1.2]], gril: 0, lampuZ: 1.12, pintuAkhir: .72 });
  K.add('mesin', `${prismaX([[-2.75, 1.2], [-2.75, 2.1], [-2.6, 2.25], [-1.4, 2.25], [-1.25, 2.1], [-1.25, 1.2]], -1.3, 1.3)} | bevel(sharp,.05)`, cat); kisi(K, 'mesin_kisi', 0, -2.0, 2.25, 1.9, .9, 'z', 8, cat2);
  DUA.forEach(([s, n]) => { petiSamping(K, 'peti' + n, s, s * 1.38, .1, 2.35, 1.22, 1.62, .4, cat, { sekat: 3 }); kisi(K, 'mesin_samping' + n, s * 1.31, -2.0, 1.75, .9, .5, 'x', 6, cat2); dongkrak(K, 'kaki' + n, s, s * 1.05, 4.4, 1.2, { cat: cat2 }); });
  K.add('geladak', kotak(2.6, 5.6, .06, 0, 1.75, zr + .05, .015), cat2);
  const T = [...kisiTitik(6, 2, .27, .27, 0, 2.6), ...kisiTitik(4, 1, .27, .27, 0, 2.6 + .405)];
  peluncurPipa(K, { titik: T, y0: -1.05, y1: 4.0, r: .125, yT: 2.4, zT: zr + .08, yp: 3.1, zp: 2.05, cat, cat2, roket: 13, pelat: 5, R0: .9, hidung: CAT('#70765c') });
});

/* ---------- BM-30 Smerch ---------- P 12,10 × L 3,05 × T 3,05. Ciri: MAZ-543M delapan roda besar, satu kabin sempit hanya di kiri depan, kabin awak kotak di belakangnya, 12 pipa 300 mm berulir panjang 7,6 m, dongkrak samping. */
aset('peluncur-roket-berat-12-87', { ...PR, nama: 'Truk peluncur 12 roket berat 1987', acuan: 'BM-30 Smerch (MAZ-543M)', tahun: 1987, ukuran: [3.05, 12.1, 3.05] }, K => {
  const h = '#566344', cat = CAT(h), cat2 = CAT(gelap(h)), yd = -5.95, R = .75, zr = 1.32;
  sasis(K, { cat, cat2, yd, yb: 5.75, W: 3.05, R, WB: .52, as: [-3.75, -1.55, 1.75, 3.95], zr, spat: 'rata' });
  kabinBelah(K, { cat, cat2, yd, d: 1.9, W: 3.05, z0: 1.15, z1: 2.75, satu: true });
  K.add('kabin_awak', `${kotak(1.0, 1.7, 1.35, 1.0, -3.15, 2.05, .05)}`, cat); K.add('awak_pintu', `${kotak(.02, .72, 1.05, 1.5, -3.2, 2.02, .01)}`, cat2); K.add('awak_kaca', kotak(.03, .4, .3, 1.51, -3.2, 2.35), KACA); K.add('awak_gagang', kotak(.05, .14, .03, 1.52, -2.92, 1.95), HITAM);
  petiSamping(K, 'peti_l', -1, -1.5, -.75, .95, 1.0, 1.5, .5, cat, { sekat: 2 }); petiSamping(K, 'peti_r', 1, 1.5, -.75, .95, 1.0, 1.5, .5, cat, { sekat: 2 });
  K.add('geladak', kotak(2.7, 7.9, .07, 0, 1.75, zr + .06, .015), cat2); DUA.forEach(([s, n]) => dongkrak(K, 'kaki' + n, s, s * 1.28, .55, 1.3, { cat: cat2, r: .09 }));
  peluncurPipa(K, { titik: titikDuaBelas(2.42, .165), y0: -2.2, y1: 5.6, r: .163, yT: 3.0, zT: zr + .1, yp: 4.3, zp: 1.72, cat, cat2, roket: 1, pelat: 5, R0: .95, naik: -.96, hidung: CAT('#70765c') });
  ruangKaca(K, { badan: /^(kabin_awak|awak_pintu)$/, ruang: [kotak(.88, 1.58, 1.23, 1.0, -3.15, 2.05)], kaca: /^awak_kaca$/, bingkai: cat2 }); isiSopir(K, { a: 'awak_', jok: [[1.0, -3.0, 1.62]], lantai: 1.435, w: .46 });
});

/* ---------- 9A52-4 (Tornado generasi baru di KamAZ) ---------- P 11,20 × L 2,50 × T 3,10. Ciri: kabin datar KamAZ delapan roda, satu paket enam pipa 300 mm berbingkai kotak, dongkrak belakang. */
aset('peluncur-roket-berat-6-07', { ...PR, nama: 'Truk peluncur 6 roket berat 2007', acuan: 'Tornado-S / 9A52-4 (KamAZ-6350)', tahun: 2007, ukuran: [2.5, 11.2, 3.1] }, K => {
  const h = '#5d684a', cat = CAT(h), cat2 = CAT(gelap(h)), yd = -5.35, R = .62, zr = 1.2;
  sasis(K, { cat, cat2, yd, yb: 5.3, W: 2.5, R, WB: .42, as: [-4.0, -2.1, 2.6, 3.95], zr, spat: 'rata' });
  kabinDatar(K, { cat, cat2, yd, d: 2.1, W: 2.5, z0: 1.05, z1: 2.95, miring: .16, kabinBelakang: true, pintuAkhir: .62 });
  DUA.forEach(([s, n]) => { petiSamping(K, 'peti' + n, s, s * 1.24, -1.2, 1.7, .7, 1.2, .5, cat, { sekat: 3 }); dongkrak(K, 'kaki' + n, s, s * 1.05, 5.0, 1.25, { cat: cat2, r: .09 }); });
  K.add('geladak', kotak(2.4, 7.9, .07, 0, 1.15, zr + .06, .015), cat2); K.add('sekat', `${kotak(2.3, .5, 1.2, 0, -2.75, 1.85, .05)}`, cat); kisi(K, 'sekat_kisi', 0, -2.75, 2.46, 1.7, .36, 'z', 6, cat2);
  peluncurPipa(K, { titik: kisiTitik(3, 2, .4, .4, 0, 2.62), y0: -2.35, y1: 5.55, r: .165, yT: 3.1, zT: zr + .1, yp: 4.3, zp: 1.86, cat, cat2, roket: 4, pelat: 7, R0: .85, hidung: CAT('#70765c') });
  K.add('r_peluncur_rel_atas', gab(DUA.flatMap(([s]) => [2.18, 3.05].map(z => kotak(.07, 7.4, .07, s * .66, 1.6, z)))), cat2);
});

/* ---------- TOS-1A ---------- P 6,95 (lambung) × L 3,46 × T 3,10. Ciri: lambung tank T-72 enam roda, di atasnya kotak besar 24 pipa 220 mm (8 × 3) berpelindung, tanpa meriam. Angka panjang 9,5 m yang sering dikutip adalah panjang tank asalnya bersama laras. */
aset('peluncur-roket-termobarik-01', { ...PR, nama: 'Peluncur roket berat di lambung tank', acuan: 'TOS-1A', tahun: 2001, ukuran: [3.5, 6.95, 3.1] }, K => {
  const h = '#59654a', cat = CAT(h), cat2 = CAT(gelap(h));
  lambungTankTimur(K, { cat, cat2, loreng: null });
  K.add('r_alas_meja', `${bubut([[0, 0], [1.12, 0], [1.12, .16], [1.0, .24], [0, .24]], 32)} | move(0,.05,1.42)`, cat2);
  K.add('r_alas_penopang', `${gab(DUA.map(([s]) => prismaX([[-.7, 1.6], [1.5, 1.6], [1.42, 2.02], [1.05, 2.02], [.2, 1.85], [-.7, 1.8]], s * 1.02 - .06, s * 1.02 + .06)))} | add(${kotak(2.0, 1.4, .2, 0, .4, 1.68, .03)})`, cat);
  K.add('r_alas_bidik', `${kotak(.32, .4, .36, 1.3, -.35, 1.85, .04)} | add(${kotak(.2, .5, .5, 1.12, -.1, 1.75, .03)})`, cat); K.add('r_alas_lensa', kotak(.2, .02, .18, 1.3, -.56, 1.88), KACA);
  const T = kisiTitik(8, 3, .285, .285, 0, 2.5); pipaRoket(K, 'r_peluncur', T.filter((_, i) => i !== 19), { y0: -1.75, y1: 1.75, r: .125, cat: cat2, hidung: CAT('#7a7f63') }); pipaRoket(K, 'r_peluncur_a', [T[19]], { y0: -1.75, y1: 1.75, r: .125, cat: cat2, isi: false });
  roketSiap(K, 'rudal', T[19][0], -1.7, T[19][1], .1, 3.1, { hidung: CAT('#7a7f63') });
  K.add('r_peluncur_bak', `${kotak(2.5, 3.1, 1.04, 0, 0, 2.5, .04)}`, cat); K.ulang('r_peluncur_rusuk', kotak(2.56, .08, 1.1, 0, 0, 0, .015), [-1.3, -.45, .45, 1.3].map(y => [0, y, 2.5]), cat2);
  K.add('r_peluncur_as', silinder(.12, 2.1, 0, 1.25, 1.9, 'x', 16), cat2); K.add('r_alas_dongkrak', gab(DUA.map(([s]) => pipa([[s * .5, -.3, 1.7], [s * .5, -.6, 2.05]], .07))), KROM);
  K.part('alas', [0, .05, 1.42], { gerak: ['y', -Math.PI, Math.PI] }); K.part('peluncur', [0, 1.25, 1.9], { induk: 'alas', gerak: ['x', 0, -1.0] });
});

/* ---------- RM-70 ---------- P 8,75 × L 2,50 × T 2,96. Ciri: Tatra 813 delapan roda berkabin lapis baja bersudut, 40 pipa di belakang, rak isi ulang 40 roket di tengah, bilah dorong. */
aset('peluncur-roket-lapis-baja-72', { ...PR, nama: 'Truk peluncur 40 roket berkabin lapis baja', acuan: 'RM-70 (Tatra 813)', tahun: 1972, ukuran: [2.5, 8.75, 2.96] }, K => {
  const h = '#636a48', cat = CAT(h), cat2 = CAT(gelap(h)), yd = -4.3, R = .62, zr = 1.18;
  sasis(K, { cat, cat2, yd, yb: 4.35, W: 2.5, R, WB: .42, as: [-2.95, -1.3, 1.25, 2.9], zr, spat: 'rata' });
  kabinDatar(K, { cat, cat2, yd, d: 2.75, W: 2.5, z0: .95, z1: 2.5, zl: .82, miring: .42, gaya: 'lapis', zk: [1.85, 2.28], kacaDepan: [[-.95, -.25], [.25, .95]], gril: [1.0, .3], kabinBelakang: true, pintuAkhir: .52, lampuZ: 1.1 });
  K.add('bilah_dorong', prismaX([[yd - .1, .55], [yd - .16, .75], [yd - .12, 1.0], [yd - .05, 1.0], [yd - .09, .75], [yd - .03, .55]], -1.15, 1.15), cat2);
  K.add('geladak', kotak(2.45, 5.7, .07, 0, 1.45, zr + .06, .015), cat2);
  K.add('rak_isi', `${gab([-1.15, .15].map(y => kotak(2.0, .07, 1.1, 0, y, 1.8, .02)))} | add(${gab(DUA.map(([s]) => kotak(.07, 1.4, .07, s * .98, -.5, 2.32)))})`, cat2);
  K.ulang('rak_roket', bubutY([[0, -1.3], [.058, -1.3], [.058, .1], [.05, .4], [.02, .7], [0, .72]], 0, 0, 0, 8), kisiTitik(8, 4, .22, .24, 0, 1.78).map(([x, z]) => [x, -.8, z]), CAT('#7a806a', .5, .2));
  peluncurPipa(K, { titik: kisiTitik(10, 4, .168, .168, 0, 2.56), y0: .75, y1: 3.75, r: .076, yT: 2.4, zT: zr + .1, yp: 3.0, zp: 1.88, cat, cat2, roket: 34, hidung: CAT('#70765c') });
});

/* ---------- M270 ---------- P 6,97 × L 2,97 × T 2,59. Ciri: kabin lapis baja bertiga di depan dengan tiga jendela berkisi, lambung rantai turunan kendaraan tempur infanteri, kotak peluncur persegi berisi dua pod × 6 roket. */
aset('peluncur-roket-rantai-83', { ...PR, nama: 'Peluncur roket beroda rantai 1983', acuan: 'M270 MLRS', tahun: 1983, ukuran: [2.97, 6.97, 2.59] }, K => {
  const h = HIJAU_NATO, cat = CAT(h), cat2 = CAT(gelap(h));
  lambungRantai(K, { cat, cat2, W: 2.97, wr: .53, hw: 1.42, R: .305, roda: [-2.0, -1.2, -.4, .4, 1.2, 2.0], gigi: [-2.75, .74, .29], pemalas: [2.75, .62, .27], rol: [[-1.3, .95, .09], [.3, .95, .09], [1.5, .95, .09]], pitch: .152,
    sisi: [[-3.3, .92], [-3.36, 1.06], [-3.2, 1.2], [3.35, 1.2], [3.42, 1.0], [3.35, .92]], bawah: [[-3.25, .72], [-2.7, .42], [2.9, .42], [3.3, .8], [3.3, 1.0], [-3.2, 1.0]] });
  const zk = [1.78, 2.2];
  kabin(K, 'kabin', { sisi: [[-3.3, 1.19], [-3.36, 1.45], [-2.9, 2.42], [-2.75, 2.48], [-1.5, 2.48], [-1.42, 2.38], [-1.42, 1.19]], hw: 1.36, ha: 1.26, zt: 1.7, cat, cat2, t: .08, kacaS: [[[-2.72, 1.8], [-2.55, 2.2], [-1.98, 2.2], [-1.98, 1.8]]], kacaD: [[-1.12, -.5], [-.36, .36], [.5, 1.12]], zd: zk, yKaca: [-3.6, -2.7],
    pintu: [[[-2.92, 1.3], [-2.92, 1.72], [-2.66, 2.32], [-1.82, 2.32], [-1.82, 1.3]]], kursi: [[.8, 'sopir'], [0, 'juru tembak'], [-.8, 'komandan']], ys: -2.02, zl: .86, hs: .36, setir: .8, layar: 0, yDasbor: -2.86 });
  K.ulang('kabin_kisi', kotak(.66, .05, .025, 0, 0, 0, 0, [30, 0, 0]), [-.81, 0, .81].flatMap(x => [1.86, 1.99, 2.12].map(z => [x, -3.37 + (z - 1.45) * .474, z])), cat2);
  DUA.forEach(([s, n]) => { lampuDepan(K, 'lampu' + n, s * 1.15, -3.32, 1.35, .09, cat2); K.ulang('kabin_gagang' + n, kotak(.03, .16, .035), [[s * 1.375, -2.0, 1.6]], HITAM); K.add('spion' + n, `${kotak(.14, .05, .3, s * 1.4, -2.98, 2.1, .015)} | add(${pipa([[s * 1.24, -2.85, 2.1], [s * 1.38, -2.96, 2.1]], .015)})`, HITAM); K.add('spatbor' + n, prismaX(pita([[-3.45, .78], [-3.4, 1.0], [-3.15, 1.1], [-2.8, 1.12]], .025), s * 1.22 - .26, s * 1.22 + .26), cat); });
  K.add('mesin', `${kotak(2.7, 1.0, .5, 0, -.85, 1.42, .04)}`, cat); kisi(K, 'mesin_kisi', .55, -.85, 1.68, 1.2, .7, 'z', 7, cat2); K.add('geladak', kotak(2.8, 3.4, .06, 0, 1.45, 1.22, .01), cat2);
  K.add('r_alas_meja', `${bubut([[0, 0], [.95, 0], [.95, .1], [0, .1]], 30)} | move(0,1.05,1.24)`, cat2);
  K.add('r_alas_dinding', gab(DUA.map(([s]) => prismaX([[-.1, 1.34], [2.95, 1.34], [2.95, 1.9], [2.6, 2.05], [-.1, 1.5]], s * 1.3 - .05, s * 1.3 + .05))), cat); K.add('r_alas_lantai', kotak(2.5, 2.9, .06, 0, 1.4, 1.38), cat2);
  DUA.forEach(([s, n]) => pod(K, 'r_peluncur_', 'pod' + n, s * .61, -.98, 3.1, 2.0, 1.1, .86, 3, 2, .155, cat, { rusuk: 3 }));
  K.add('r_peluncur_sangkar', `${kotak(2.42, 3.4, .08, 0, 1.1, 2.5, .015)} | add(${kotak(.1, 3.4, .9, 0, 1.1, 2.04)}) | add(${kotak(2.3, .2, .95, 0, 2.5, 2.04, .02)})`, cat2); K.add('r_peluncur_as', silinder(.1, 2.5, 0, 2.55, 1.78, 'x', 16), cat2);
  roketSiap(K, 'rudal', -.96, -.98, 2.0 + .21, .113, 3.7);
  K.part('alas', [0, 1.05, 1.24], { gerak: ['y', -Math.PI, Math.PI] }); K.part('peluncur', [0, 2.55, 1.78], { induk: 'alas', gerak: ['x', 0, -1.0] });
});

/* ---------- HIMARS ---------- P 7,00 × L 2,40 × T 3,20. Ciri: truk enam roda berkabin lapis baja bersudut dengan kaca kecil, satu pod 6 roket di belakang yang bisa berputar, roda depan jauh dari dua gandar belakang. */
const himars = (K, { h = '#8d8b67', isiPod = 'roket' } = {}) => {
  const cat = CAT(h), cat2 = CAT(gelap(h)), yd = -3.45, R = .59, zr = 1.12;
  sasis(K, { cat, cat2, yd, yb: 3.4, W: 2.4, R, WB: .4, as: [-2.4, 1.35, 2.62], zr, spat: 'rata' });
  kabinDatar(K, { cat, cat2, yd, d: 1.95, W: 2.4, z0: 1.05, z1: 2.95, zl: 1.18, miring: .2, gaya: 'lapis', zk: [2.0, 2.62], kacaDepan: [[-1.0, -.12], [.12, 1.0]], gril: [1.1, .3], lampuKotak: true, lampuZ: 1.12, kursi: [.62, -.62, 0], pintuAkhir: .85 });
  K.add('kabin_baut', gab(deret(-.95, .95, 7).map(x => silinder(.022, .03, x, yd - .005, 1.78, 'y', 6))), BESI);
  K.add('mesin', kotak(2.0, .5, .9, 0, -1.2, 1.75, .04), cat); kisi(K, 'mesin_kisi', 0, -1.2, 2.2, 1.4, .36, 'z', 6, cat2); K.add('knalpot', `${pipa([[-1.0, -1.2, 1.5], [-1.0, -1.2, 2.7], [-1.0, -1.05, 2.8]], .06)}`, BAJA_TUA);
  DUA.forEach(([s, n]) => petiSamping(K, 'peti' + n, s, s * 1.18, -1.35, .45, .68, 1.12, .5, cat, { sekat: 2 }));
  K.add('geladak', kotak(2.3, 4.2, .07, 0, 1.2, zr + .06, .015), cat2);
  dudukanPeluncur(K, { yT: 1.7, zT: zr + .1, yp: 2.75, zp: 1.78, w: 1.5, R0: .85, cat, cat2, dongkrakY: 1.2, dongkrakZ: 1.85 });
  if (isiPod === 'roket') { pod(K, 'r_peluncur_', 'pod', 0, -.75, 3.3, 2.38, 1.12, .84, 3, 2, .155, cat, { rusuk: 4 }); roketSiap(K, 'rudal', 0, -.75, 2.59, .113, 3.7); }
  else { K.add('r_peluncur_pod', kotak(1.12, 4.05, .84, 0, 1.275, 2.38, .03), cat); K.ulang('r_peluncur_pod_rusuk', kotak(1.18, .08, .9, 0, 0, 0, .015), deret(-.4, 3.0, 5).map(y => [0, y, 2.38]), cat); K.ulang('r_peluncur_pod_tutup', bubutY([[0, -.02], [.24, -.02], [.24, .04], [.2, .05], [.17, .02], [0, .02]], 0, 0, 0, 24), [[-.27, -.75, 2.38], [.27, -.75, 2.38]], CAT('#3b3f36')); [[-.27, 'rudal'], [.27, 'rudalb']].forEach(([x, id]) => roketSiap(K, id, x, -.75, 2.38, .215, 3.85, { bahan: CAT('#cfd0c6', .5), hidung: CAT('#5d6350') })); }
  K.add('r_peluncur_rangka', `${kotak(1.3, 3.0, .12, 0, 1.6, 1.88, .02)} | add(${gab(DUA.map(([s]) => prismaX([[2.35, 1.7], [3.1, 1.7], [3.1, 2.0], [2.35, 2.0]], s * .62 - .05, s * .62 + .05)))}) | add(${kotak(.2, 3.8, .14, 0, 1.3, 2.86, .02)})`, cat2);
};
export { himars };
aset('peluncur-roket-lincah-05', { ...PR, nama: 'Truk peluncur roket ringan 2005', acuan: 'M142 HIMARS', tahun: 2005, ukuran: [2.4, 7, 3.2] }, K => himars(K));

/* ---------- ASTROS II ---------- P 7,00 × L 2,90 × T 2,60. Ciri: truk lapis baja enam roda berhidung miring berkaca kecil, kotak peluncur persegi besar 32 roket tertutup rata di belakang. */
aset('peluncur-roket-kotak-83', { ...PR, nama: 'Truk peluncur 32 roket lapis baja 1983', acuan: 'ASTROS II AV-LMU (SS-30)', tahun: 1983, ukuran: [2.9, 7.6, 2.9] }, K => {
  const h = '#6c6f4a', cat = CAT(h), cat2 = CAT(gelap(h)), yd = -3.8, R = .62, zr = 1.15;
  sasis(K, { cat, cat2, yd, yb: 3.7, W: 2.75, R, WB: .42, as: [-1.75, 1.35, 2.7], zr, spat: 'rata' });
  kabinRendah(K, { cat, cat2, yd, d: 2.4, W: 2.75, z0: 1.05, z1: 2.55, zl: .92, kemiringan: .85, kacaDepan: [[-1.1, -.15], [.15, 1.1]], duaPintu: false, zk: [1.92, 2.34], loreng: ['#7c6b45'] });
  K.add('sekat', kotak(2.6, .55, 1.1, 0, -1.05, 1.75, .04), cat); kisi(K, 'sekat_kisi', 0, -1.05, 2.3, 1.8, .36, 'z', 6, cat2);
  K.add('geladak', kotak(2.6, 4.4, .07, 0, 1.45, zr + .06, .015), cat2); DUA.forEach(([s, n]) => { petiSamping(K, 'peti' + n, s, s * 1.36, -.85, .5, .72, 1.18, .5, cat, { sekat: 2 }); dongkrak(K, 'kaki' + n, s, s * 1.15, 3.45, 1.2, { cat: cat2 }); });
  dudukanPeluncur(K, { yT: 1.75, zT: zr + .1, yp: 2.7, zp: 1.7, w: 1.9, R0: .95, cat, cat2 });
  const T = kisiTitik(8, 4, .27, .27, 0, 2.38); K.add('r_peluncur_bak', kotak(2.3, 3.9, 1.16, 0, 1.45, 2.36, .03), cat); K.ulang('r_peluncur_rusuk', kotak(2.38, .08, 1.24, 0, 0, 0, .015), deret(-.2, 3.1, 4).map(y => [0, y, 2.36]), cat2);
  K.ulang('r_peluncur_lubang', bubutY([[0, -.03], [.105, -.03], [.105, .03], [.085, .03], [.08, -.005], [0, -.005]], 0, 0, 0, 14), T.map(([x, z]) => [x, -.5, z]), CAT('#3b3f36')); K.ulang('r_peluncur_nosel', silinder(.085, .05, 0, 0, 0, 'y', 10), T.map(([x, z]) => [x, 3.41, z]), HITAM);
  K.add('r_peluncur_alas', kotak(1.7, 3.0, .12, 0, 1.6, 1.74, .02), cat2); roketSiap(K, 'rudal', T[27][0], -.5, T[27][1], .064, 3.6);
});

/* ---------- K239 Chunmoo ---------- P 9,00 × L 2,50 × T 3,10. Ciri: truk delapan roda berkabin lapis baja empat pintu, dua pod 6 roket berjajar, dongkrak samping. */
aset('peluncur-roket-dua-pod-14', { ...PR, nama: 'Truk peluncur dua pod roket 2014', acuan: 'K239 Chunmoo', tahun: 2014, ukuran: [2.5, 9, 3.1] }, K => {
  const h = '#5a6749', cat = CAT(h), cat2 = CAT(gelap(h)), yd = -4.45, R = .6, zr = 1.15;
  sasis(K, { cat, cat2, yd, yb: 4.4, W: 2.5, R, WB: .42, as: [-3.15, -1.55, 2.0, 3.35], zr, spat: 'rata' });
  kabinDatar(K, { cat, cat2, yd, d: 2.55, W: 2.5, z0: 1.02, z1: 2.85, zl: 1.12, miring: .3, gaya: 'lapis', zk: [1.95, 2.52], kacaDepan: [[-1.05, -.1], [.1, 1.05]], gril: [1.2, .26], kabinBelakang: true, pintuAkhir: .52, lampuKotak: true, loreng: ['#6b5b40', '#39422f'], benih: 4 });
  K.add('mesin', kotak(2.3, .6, 1.1, 0, -1.55, 1.75, .04), cat); kisi(K, 'mesin_kisi', 0, -1.55, 2.3, 1.7, .4, 'z', 6, cat2);
  DUA.forEach(([s, n]) => { petiSamping(K, 'peti' + n, s, s * 1.24, -.75, 1.25, .7, 1.16, .5, cat, { sekat: 3 }); dongkrak(K, 'kaki' + n, s, s * 1.08, 4.1, 1.2, { cat: cat2 }); });
  K.add('geladak', kotak(2.4, 5.4, .07, 0, 1.7, zr + .06, .015), cat2);
  dudukanPeluncur(K, { yT: 2.3, zT: zr + .1, yp: 3.5, zp: 1.72, w: 1.5, R0: .95, cat, cat2 });
  DUA.forEach(([s, n]) => pod(K, 'r_peluncur_', 'pod' + n, s * .61, -1.1, 3.95, 2.38, 1.12, .86, 3, 2, .155, cat, { rusuk: 4, loreng: ['#6b5b40', '#39422f'], benih: 5 }));
  K.add('r_peluncur_rangka', `${kotak(2.3, 3.6, .12, 0, 2.0, 1.88, .02)} | add(${kotak(.1, 4.6, .9, 0, 1.4, 2.4)}) | add(${kotak(2.44, .3, .1, 0, 3.0, 2.86, .02)})`, cat2); roketSiap(K, 'rudal', .61, -1.1, 2.59, .119, 3.9); 
});

/* ---------- Pinaka ---------- P 10,60 × L 2,55 × T 3,10 (perkiraan dari Tatra 815 delapan roda). Ciri: dua pod bingkai terbuka × 6 pipa 214 mm, kabin datar Tatra tinggi, cat loreng cokelat-hijau. */
aset('peluncur-roket-dua-pod-98', { ...PR, nama: 'Truk peluncur 12 roket 1998', acuan: 'Pinaka (Tatra 815)', tahun: 1998, ukuran: [2.55, 10.6, 3.2] }, K => {
  const h = '#66693f', cat = CAT(h), cat2 = CAT(gelap(h)), yd = -5.1, R = .64, zr = 1.22;
  sasis(K, { cat, cat2, yd, yb: 5.15, W: 2.55, R, WB: .42, as: [-3.7, -2.05, 2.55, 4.0], zr, spat: 'rata' });
  kabinDatar(K, { cat, cat2, yd, d: 1.9, W: 2.5, z0: 1.1, z1: 2.9, miring: .06, zk: [1.95, 2.6], kacaDepan: [[-1.12, -.4], [-.35, .35], [.4, 1.12]], gril: [1.5, .26], pintuAkhir: .84, loreng: ['#6f5736'], benih: 2 });
  K.add('gardu', `${kotak(2.3, 1.5, 1.45, 0, -2.2, 2.0, .05)}`, cat); DUA.forEach(([s, n]) => { K.add('gardu_pintu' + n, kotak(.03, .7, 1.2, s * 1.155, -2.2, 1.95, .01), cat2); K.add('gardu_gagang' + n, kotak(.04, .14, .03, s * 1.18, -1.95, 1.95), HITAM); });
  DUA.forEach(([s, n]) => { petiSamping(K, 'peti' + n, s, s * 1.26, -1.0, 1.6, .75, 1.22, .5, cat, { sekat: 3 }); dongkrak(K, 'kaki' + n, s, s * 1.08, 4.85, 1.25, { cat: cat2, r: .09 }); dongkrak(K, 'kakib' + n, s, s * 1.12, -1.1, 1.25, { cat: cat2, r: .09 }); });
  K.add('geladak', kotak(2.45, 6.5, .07, 0, 1.75, zr + .06, .015), cat2);
  peluncurPipa(K, { titik: [-1, 1].flatMap(s => kisiTitik(2, 3, .33, .31, s * .52, 2.68)), y0: -1.2, y1: 4.0, r: .125, yT: 2.7, zT: zr + .1, yp: 3.6, zp: 1.85, cat, cat2, roket: 5, pelat: 5, R0: .95, hidung: CAT('#8a4a35') });
  K.add('r_peluncur_bingkai', gab(DUA.flatMap(([s]) => [2.2, 3.16].map(z => kotak(.06, 4.9, .06, s * .93, 1.4, z)))), cat2);
});

/* ---------- keluarga Tiongkok di sasis berat delapan roda ---------- */
const sasisNaga = (K, { h, LR, yd = -5.95, yb = 5.95, as = [-3.65, -1.5, 2.1, 4.3], benih = 3, kemiringan = .3, d = 2.2 }) => {
  const cat = CAT(h), cat2 = CAT(gelap(h)), R = .72, zr = 1.3;
  sasis(K, { cat, cat2, yd, yb, W: 3.05, R, WB: .5, as, zr, spat: 'rata' });
  kabinRendah(K, { cat, cat2, yd, d, W: 3.0, z0: 1.12, z1: 2.85, kemiringan, loreng: LR, benih });
  return { cat, cat2, zr };
};
/* PHL-03: P 12,00 × L 3,05 × T 3,20. Ciri: 12 pipa 300 mm dengan celah di tengah, kabin tunggal lebar berkaca tiga, ruang awak di belakang kabin. */
aset('peluncur-roket-berat-12-04', { ...PR, nama: 'Truk peluncur 12 roket berat 2004', acuan: 'PHL-03', tahun: 2004, ukuran: [3.05, 12, 3.2] }, K => {
  const LR = ['#7d7a4e', '#3a4331'], { cat, cat2, zr } = sasisNaga(K, { h: '#566447', LR });
  K.add('ruang_awak', kotak(2.9, 1.15, 1.45, 0, -3.1, 2.05, .05), cat); kisi(K, 'awak_kisi', 0, -3.1, 2.78, 2.0, .7, 'z', 7, cat2); DUA.forEach(([s, n]) => { K.add('awak_pintu' + n, kotak(.03, .8, 1.2, s * 1.455, -3.1, 2.02, .01), cat2); K.add('awak_kaca' + n, kotak(.03, .4, .3, s * 1.465, -3.1, 2.4), KACA); petiSamping(K, 'peti' + n, s, s * 1.5, -.55, 1.2, .95, 1.42, .5, cat, { sekat: 3 }); dongkrak(K, 'kaki' + n, s, s * 1.3, 3.2, 1.3, { cat: cat2, r: .095 }); });
  K.add('geladak', kotak(2.8, 8.3, .07, 0, 1.75, zr + .06, .015), cat2);
  peluncurPipa(K, { titik: titikDuaBelas(2.62, .165, .16), y0: -2.2, y1: 5.6, r: .163, yT: 3.0, zT: zr + .1, yp: 4.4, zp: 1.88, cat, cat2, roket: 2, pelat: 6, R0: .95, hidung: CAT('#70765c') });
  ruangKaca(K, { badan: /^(ruang_awak|awak_pintu[lr])$/, ruang: [kotak(2.78, 1.03, 1.33, 0, -3.1, 2.05)], kaca: /^awak_kaca[lr]$/, bingkai: cat2 }); isiSopir(K, { jok: [-.95, 0, .95].map(x => [x, -3.0, 1.62]), lantai: 1.385, w: .48 });
});
/* PHL-16 / PCL-191: P 12,20 × L 3,05 × T 3,40 (perkiraan foto). Ciri: dua kotak roket persegi panjang (4 roket 370 mm per kotak) rata tinggi di belakang kabin, bisa diganti dua rudal besar. */
aset('peluncur-roket-berat-pod-19', { ...PR, nama: 'Truk peluncur roket jarak jauh 2019', acuan: 'PHL-16 (PCL-191)', tahun: 2019, ukuran: [3.05, 12.2, 3.4] }, K => {
  const LR = ['#8a8456', '#46513a'], { cat, cat2, zr } = sasisNaga(K, { h: '#62704f', LR, yd: -6.05, yb: 6.0, kemiringan: .5, benih: 7 });
  K.add('mesin', kotak(2.9, .85, 1.3, 0, -3.35, 1.95, .05), cat); kisi(K, 'mesin_kisi', 0, -3.35, 2.6, 2.2, .55, 'z', 7, cat2);
  DUA.forEach(([s, n]) => { petiSamping(K, 'peti' + n, s, s * 1.5, -.55, 1.2, .95, 1.42, .5, cat, { sekat: 2 }); dongkrak(K, 'kaki' + n, s, s * 1.3, 3.2, 1.3, { cat: cat2, r: .095 }); dongkrak(K, 'kakib' + n, s, s * 1.3, -2.6, 1.3, { cat: cat2, r: .095 }); });
  K.add('geladak', kotak(2.8, 8.5, .07, 0, 1.75, zr + .06, .015), cat2);
  dudukanPeluncur(K, { yT: 3.0, zT: zr + .1, yp: 4.9, zp: 1.92, w: 1.9, R0: 1.0, cat, cat2 });
  DUA.forEach(([s, n]) => { pod(K, 'r_peluncur_', 'pod' + n, s * .66, -2.65, 5.7, 2.78, 1.16, 1.14, 2, 2, .23, cat, { rusuk: 7, persegi: true, loreng: LR, benih: 9 }); });
  K.add('r_peluncur_rangka', `${kotak(2.3, 5.4, .16, 0, 2.6, 2.13, .02)} | add(${kotak(.14, 7.6, .8, 0, 1.5, 2.75)})`, cat2); roketSiap(K, 'rudal', .37, -2.65, 3.05, .185, 7.7);
});
/* WM-80: P 9,60 × L 3,00 × T 3,20 (perkiraan). Ciri: 8 pipa 273 mm dalam dua kelompok 2×2 yang terpisah lebar, kabin datar. */
aset('peluncur-roket-berat-8-99', { ...PR, nama: 'Truk peluncur 8 roket berat 1999', acuan: 'WM-80', tahun: 1999, ukuran: [3, 9.9, 3.2] }, K => {
  const h = '#66714c', cat = CAT(h), cat2 = CAT(gelap(h)), yd = -4.9, R = .68, zr = 1.26;
  sasis(K, { cat, cat2, yd, yb: 4.9, W: 2.95, R, WB: .48, as: [-3.1, -1.25, 1.75, 3.6], zr, spat: 'rata' });
  kabinBelah(K, { cat, cat2, yd, d: 1.75, W: 2.95, z0: 1.12, z1: 2.7, condong: .1 });
  DUA.forEach(([s, n]) => { petiSamping(K, 'peti' + n, s, s * 1.46, -.5, 1.0, .95, 1.4, .5, cat, { sekat: 2 }); dongkrak(K, 'kaki' + n, s, s * 1.2, 4.6, 1.3, { cat: cat2, r: .09 }); });
  K.add('geladak', kotak(2.7, 7.3, .07, 0, 1.2, zr + .06, .015), cat2);
  peluncurPipa(K, { titik: [-1, 1].flatMap(s => kisiTitik(2, 2, .36, .36, s * .62, 2.58)), y0: -2.05, y1: 4.2, r: .15, yT: 2.5, zT: zr + .1, yp: 3.6, zp: 1.86, cat, cat2, roket: 3, pelat: 4, R0: .95, hidung: CAT('#70765c') });
});
/* WS-2: P 11,00 × L 3,00 × T 3,35 (perkiraan). Ciri: enam kotak persegi besar 400 mm (3 × 2), tiap kotak bertutup persegi, dongkrak empat titik. */
aset('peluncur-roket-berat-kotak-04', { ...PR, nama: 'Truk peluncur 6 roket kotak 2004', acuan: 'WS-2 Weishi', tahun: 2004, ukuran: [3, 11.4, 3.4] }, K => {
  const h = '#8a8760', LR = ['#5d6a48'], { cat, cat2, zr } = sasisNaga(K, { h, LR, yd: -5.65, yb: 5.6, as: [-3.35, -1.2, 1.95, 4.1], kemiringan: .18, benih: 5 });
  DUA.forEach(([s, n]) => { petiSamping(K, 'peti' + n, s, s * 1.5, -.25, 1.05, .95, 1.42, .5, cat, { sekat: 2 }); dongkrak(K, 'kaki' + n, s, s * 1.3, 3.0, 1.3, { cat: cat2, r: .095 }); });
  K.add('geladak', kotak(2.8, 8.9, .07, 0, 1.1, zr + .06, .015), cat2);
  dudukanPeluncur(K, { yT: 2.9, zT: zr + .1, yp: 4.6, zp: 1.9, w: 1.7, R0: 1.0, cat, cat2 });
  const T = kisiTitik(3, 2, .62, .62, 0, 2.72); K.ulang('r_peluncur_kotak', kotak(.56, 7.5, .56, 0, 0, 0, .03), T.map(([x, z]) => [x, 1.75, z]), cat); K.ulang('r_peluncur_pelat', kotak(1.96, .12, 1.34, 0, 0, 0, .02), deret(-1.6, 5.1, 6).map(y => [0, y, 2.72]), cat2);
  K.ulang('r_peluncur_tutup', `${kotak(.5, .06, .5, 0, 0, 0, .04)} | add(${kotak(.3, .04, .3, 0, -.03, 0, .03)})`, T.map(([x, z]) => [x, -2.03, z]), CAT('#4a4f3e')); K.ulang('r_peluncur_nosel', silinder(.2, .06, 0, 0, 0, 'y', 16), T.map(([x, z]) => [x, 5.51, z]), HITAM);
  K.add('r_peluncur_alas', kotak(1.7, 5.2, .16, 0, 2.6, 2.0, .02), cat2); roketSiap(K, 'rudal', T[4][0], -2.0, T[4][1], .2, 7.2);
});

/* ---------- R-Han 122 ---------- P 6,60 × L 2,35 × T 2,95 (perkiraan foto uji 2010-an). Ciri: truk ringan empat roda, dua blok pipa terbuka di kerangka besi, roket berhidung lancip, buatan sederhana. */
aset('peluncur-roket-nusantara-12', { ...PR, nama: 'Truk peluncur roket Nusantara 2012', acuan: 'R-Han 122 (truk peluncur Indonesia)', tahun: 2012, ukuran: [2.35, 6.6, 2.95] }, K => {
  const h = '#59653f', cat = CAT(h), cat2 = CAT(gelap(h)), yd = -3.25, R = .5, zr = .98;
  sasis(K, { cat, cat2, yd, yb: 3.25, W: 2.3, R, WB: .3, as: [-2.2, 1.7], ganda: [1], zr, spat: 'rata' });
  kabinDatar(K, { cat, cat2, yd, d: 1.75, W: 2.25, z0: .8, z1: 2.42, zl: .82, miring: .3, zk: [1.5, 2.16], kacaDepan: [[-1.0, 1.0]], gril: [1.3, .22], lampuZ: .92, setirX: -.5, pintuAkhir: .88, loreng: ['#7a6a42', '#33402b'], benih: 9 });
  K.add('geladak', `${kotak(2.25, 4.6, .08, 0, .95, zr + .08, .015)}`, cat2); K.add('pagar_bak', gab(DUA.map(([s]) => kotak(.05, 4.5, .28, s * 1.1, .95, zr + .25))), cat);
  DUA.forEach(([s, n]) => dongkrak(K, 'kaki' + n, s, s * .95, 3.0, 1.0, { cat: cat2 })); petiSamping(K, 'peti', -1, -1.12, -.9, .7, .5, .92, .4, cat, { sekat: 2 });
  K.taruh('ban_cadangan', [0, 0, 0], 0, L => L.add('ban', silinder(.46, .26, -.55, -1.1, 1.55, 'x', 24), KARET));
  peluncurPipa(K, { titik: [-1, 1].flatMap(s => kisiTitik(4, 4, .2, .2, s * .46, 2.4)), y0: -.55, y1: 2.6, r: .073, yT: 1.5, zT: zr + .12, yp: 2.0, zp: 1.72, cat, cat2, roket: 13, pelat: 3, R0: .7, hidung: CAT('#c8c9bd') });
  K.add('r_peluncur_rangka', gab(DUA.flatMap(([s]) => [2.0, 2.8].map(z => kotak(.05, 2.9, .05, s * .95, 1.05, z)))), cat2);
});

/* ---------- Teruel ---------- P 9,00 × L 2,50 × T 3,00. Ciri: truk Pegaso enam roda berkabin lapis baja kotak, dua blok 20 pipa 140 mm terpisah, pos awak kotak di tengah. */
aset('peluncur-roket-dua-blok-85', { ...PR, nama: 'Truk peluncur 40 roket 1985', acuan: 'Teruel MLRS (Pegaso 3055)', tahun: 1985, ukuran: [2.5, 9, 3] }, K => {
  const h = '#77784f', cat = CAT(h), cat2 = CAT(gelap(h)), yd = -4.4, R = .6, zr = 1.14;
  sasis(K, { cat, cat2, yd, yb: 4.35, W: 2.5, R, WB: .4, as: [-2.95, 1.75, 3.15], zr, spat: 'rata' });
  kabinDatar(K, { cat, cat2, yd, d: 1.95, W: 2.5, z0: 1.0, z1: 2.72, zl: 1.0, miring: .1, gaya: 'lapis', zk: [1.85, 2.38], kacaDepan: [[-1.05, -.2], [.2, 1.05]], gril: [1.6, .34], pintuAkhir: .82, loreng: ['#5a4a34'], benih: 6 });
  K.add('pos_awak', `${prismaX([[-2.35, 1.2], [-2.35, 2.5], [-2.2, 2.72], [-.95, 2.72], [-.8, 2.5], [-.8, 1.2]], -1.2, 1.2)} | bevel(sharp,.03)`, cat); DUA.forEach(([s, n]) => { K.add('pos_pintu' + n, kotak(.04, .75, 1.2, s * 1.2, -1.6, 1.95, .015), cat2); K.add('pos_kaca' + n, kotak(.03, .4, .24, s * 1.225, -1.6, 2.3), KACA); });
  petiSamping(K, 'peti_l', -1, -1.24, -.6, .9, .7, 1.15, .5, cat, { sekat: 2 }); tangkiSolar(K, 'tangki', 1, 1.24, .1, .85, .3, 1.2, cat2);
  K.add('geladak', kotak(2.4, 4.9, .07, 0, 1.85, zr + .06, .015), cat2); DUA.forEach(([s, n]) => dongkrak(K, 'kaki' + n, s, s * 1.08, 4.05, 1.2, { cat: cat2 }));
  peluncurPipa(K, { titik: [-1, 1].flatMap(s => kisiTitik(5, 4, .185, .185, s * .56, 2.55)), y0: .35, y1: 3.7, r: .084, yT: 2.3, zT: zr + .1, yp: 2.9, zp: 1.85, cat, cat2, roket: 17, pelat: 4, hidung: CAT('#6d7358') });
  ruangKaca(K, { badan: /^pos_(awak|pintu[lr])$/, ruang: [prismaX([[-2.28, 1.27], [-2.28, 2.48], [-2.17, 2.65], [-.98, 2.65], [-.87, 2.48], [-.87, 1.27]], -1.13, 1.13)], kaca: /^pos_kaca[lr]$/, bingkai: cat2 }); isiSopir(K, { jok: [-.75, 0, .75].map(x => [x, -1.45, 1.55]), lantai: 1.27, w: .46 });
});

/* ---------- LRSVM Morava ---------- P 7,20 × L 2,50 × T 2,95 (perkiraan). Ciri: truk pendek enam roda, dua modul campuran (pipa 122 mm di satu sisi, pipa 262/128 mm di sisi lain). */
aset('peluncur-roket-modular-11', { ...PR, nama: 'Truk peluncur roket modular 2011', acuan: 'LRSVM Morava', tahun: 2011, ukuran: [2.5, 7.4, 3] }, K => {
  const h = '#5b664c', cat = CAT(h), cat2 = CAT(gelap(h)), yd = -3.6, R = .58, zr = 1.1;
  sasis(K, { cat, cat2, yd, yb: 3.55, W: 2.5, R, WB: .38, as: [-2.45, 1.3, 2.6], zr, spat: 'rata' });
  kabinDatar(K, { cat, cat2, yd, d: 1.75, W: 2.5, z0: 1.0, z1: 2.8, miring: .34, gril: [1.4, .3], loreng: ['#7f7a59', '#3d4636'], benih: 8, sirene: true });
  K.add('geladak', kotak(2.4, 5.2, .07, 0, .95, zr + .06, .015), cat2); K.add('mesin', kotak(1.9, .45, .9, 0, -1.45, 1.65, .04), cat); DUA.forEach(([s, n]) => { petiSamping(K, 'peti' + n, s, s * 1.23, -1.5, .4, .66, 1.1, .5, cat, { sekat: 2 }); dongkrak(K, 'kaki' + n, s, s * 1.08, 3.3, 1.15, { cat: cat2 }); });
  peluncurPipa(K, { titik: kisiTitik(5, 4, .185, .185, .6, 2.45), y0: -.7, y1: 2.6, r: .078, yT: 1.75, zT: zr + .1, yp: 2.2, zp: 1.8, cat, cat2, roket: 17, pelat: 4, hidung: CAT('#6d7358'), R0: .8 });
  pod(K, 'r_peluncur_', 'podb', -.56, -.9, 2.75, 2.45, 1.0, .86, 2, 2, .19, cat, { rusuk: 3 }); K.add('r_peluncur_jembatan', kotak(2.1, 2.6, .12, .02, 1.1, 1.98, .02), cat2);
});

/* ---------- T34 Calliope ---------- P 5,90 × L 2,62 × T 3,75. Ciri: tank Sherman (tiga bogi pegas ulir, lambung depan miring, menara cor bundar) dengan rangka 60 pipa roket di atas menara, terhubung batang ke laras meriam. */
aset('peluncur-roket-atas-tank-44', { ...PR, nama: 'Tank berpeluncur 60 roket 1944', acuan: 'T34 Calliope di M4 Sherman', tahun: 1944, ukuran: [2.65, 5.9, 3.75], halus: 24 }, K => {
  const h = '#646746', cat = CAT(h), cat2 = CAT(gelap(h)), roda = [-1.72, -.98, -.27, .47, 1.18, 1.92];
  lambungRantai(K, { cat, cat2, W: 2.62, wr: .42, hw: 1.31, hb: .87, R: .255, roda, gigi: [-2.36, .74, .31], pemalas: [2.42, .66, .27], rol: [[-1.35, .87, .1], [.1, .87, .1], [1.55, .87, .1]], gaya: 'jari', ban: .2, pola: 'karet',
    sisi: [[-2.72, 1.05], [-1.55, 1.93], [1.2, 1.97], [2.72, 1.8], [2.85, 1.25], [2.75, 1.15], [-2.5, 1.02]], bawah: [[-2.6, .45], [-2.88, .68], [-2.9, .95], [-2.6, 1.18], [2.7, 1.2], [2.75, .7], [2.4, .42], [-2.2, .42]] });
  DUA.forEach(([s, n]) => { [-1.35, .1, 1.55].forEach((y, i) => K.add(`bogi${i}${n}`, `${prismaX([[y - .15, .4], [y + .15, .4], [y + .22, .56], [y + .1, .92], [y - .1, .92], [y - .22, .56]], s * .98 - .1, s * .98 + .1)} | bevel(sharp,.015)`, cat2)); lampuDepan(K, 'lampu' + n, s * .95, -2.35, 1.52, .085, cat2); K.add('spatbor' + n, prismaX(pita([[-2.95, .92], [-2.9, 1.08], [-2.7, 1.16], [-2.4, 1.17]], .025), s * 1.11 - .2, s * 1.11 + .2), cat); palkaKecil(K, 'palka' + (s < 0 ? 'd' : 's'), s * .5, -1.35, 1.93, .28, .25, cat2); });
  kisi(K, 'mesin_kisi', 0, 1.75, 1.92, 1.4, .8, 'z', 9, cat2); K.add('kotak_belakang', kotak(1.4, .3, .4, 0, 2.86, 1.5, .03), cat);
  K.add('r_menara_badan', A.loftTelur([[1.96, .92, .95, 1.15, 2.3], [2.1, 1.0, 1.02, 1.28, 2.3], [2.4, .95, .95, 1.25, 2.3], [2.62, .78, .78, 1.05, 2.3], [2.7, .5, .55, .75, 2.2]], -.15, 3, 30), cat);
  K.add('r_menara_kupola', `${bubut([[0, 0], [.32, 0], [.3, .13], [0, .15]], 22)} | move(-.35,.25,2.64)`, cat2);
  K.add('r_laras_topeng', `${prismaX(cr([[-1.0, 2.08], [-1.22, 2.15], [-1.28, 2.35], [-1.2, 2.55], [-1.0, 2.62]], 3), -.42, .42)} | bevel(sharp,.03)`, cat2); A.laras(K, 'r_laras_laras', [[.09, 0], [.075, .6], [.062, 1.95], [.07, 1.96], [.07, 2.05]], 0, -1.2, 2.33, cat2, .037);
  K.part('menara', [0, -.15, 1.96], { gerak: ['y', -Math.PI, Math.PI] }); K.part('laras', [0, -.95, 2.33], { induk: 'menara', gerak: ['x', .08, -.3] }); K.part('peluncur', [0, .05, 3.0], { induk: 'menara', gerak: ['x', .08, -.4] });
  const T = [...kisiTitik(18, 2, .138, .138, 0, 3.52), ...[-1, 1].flatMap(s => kisiTitik(6, 2, .138, .138, s * .83, 3.2))];
  pipaRoket(K, 'r_peluncur', T.filter((_, i) => i !== 26), { y0: -1.7, y1: .6, r: .06, cat: cat2, hidung: CAT('#8c8a6a'), seg: 10 }); pipaRoket(K, 'r_peluncur_a', [T[26]], { y0: -1.7, y1: .6, r: .06, cat: cat2, isi: false, seg: 10 }); roketSiap(K, 'rudal', T[26][0], -1.6, T[26][1], .05, 1.9);
  K.ulang('r_peluncur_bingkai', `${kotak(2.52, .05, .06, 0, 0, .43)} | add(${kotak(2.52, .05, .06, 0, 0, .14)}) | add(${kotak(.06, .05, .72, 1.25, 0, .1)}) | add(${kotak(.06, .05, .72, -1.25, 0, .1)})`, [-1.3, -.5, .3].map(y => [0, y, 3.17]), cat);
  K.add('r_menara_penyangga', gab(DUA.flatMap(([s]) => [pipa([[s * .7, .05, 2.45], [s * .95, .05, 3.05]], .045), pipa([[s * .5, .75, 2.5], [s * .95, .1, 3.02]], .03)])) + ` | add(${silinder(.045, 2.1, 0, .05, 3.02, 'x', 12)})`, cat2); K.add('r_peluncur_batang', pipa([[0, -1.25, 3.4], [0, -2.0, 2.5]], .03) + ` | add(torus(.1,.025,segs=16,rings=6) | rot(90,0,0) | move(0,-2.0,2.34))`, cat2);
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-rudal.mjs', ASET);
