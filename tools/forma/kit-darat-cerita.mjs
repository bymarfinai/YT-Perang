#!/usr/bin/env node
// Kit batch DARAT episode 066–076: lubang perlindungan bersalju, bangunan pos lembah. Kunci dinamai menurut bendanya, dipakai bersama.
// Alat: alat-cerita.mjs + kelas Kapal (bisa menyalin dengan skala). Pakai: node tools/forma/kit-darat-cerita.mjs [kunci…]
// Depan −y, tanah z = 0, meter ukuran asli. Tanpa tulisan, lambang, angka, atau bendera.
import { pabrikCerita, tulisCerita, gab, pipaH, luwes, acak, gunung, lembar, kotak, silinder, bola, pipa, deret, lingkar, CAT, M, hex, HITAM, BESI, f, P } from './alat-cerita.mjs';
import { Kapal } from './kit-alut-laut.mjs';
export const DATA = {}, ASET = {};
const buat = pabrikCerita(ASET, DATA);
const P2 = L => `[${L.map(([a, b]) => `(${f(a)},${f(b)})`).join(',')}]`;
const kelompok = L => `[${L.join(',')}]`;                       // banyak keping jadi satu bagian, tanpa digabung
const jepit = (x, a, b) => Math.min(b, Math.max(a, x));
const mulus = (a, b, x) => { const t = jepit((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

/* ================= ALAT BERSAMA ================= */
/** kayu gelondong sepanjang L di sumbu z (tengah di 0): sedikit bengkok, meruncing, permukaan tidak bulat sempurna */
const gelondong = (L, r, benih = 1, { tirus = .14, seg = 18, n = 6 } = {}) => {
  const R = acak(benih * 57), bx = (R() - .5) * .05 * L, by = (R() - .5) * .05 * L, a0 = R() * 6;
  return `loft([${deret(0, 1, n).map(t => {
    const q = r * (1 + tirus * (.5 - t)), k = 4 * t * (1 - t);
    return `(${f((t - .5) * L)},${P2(lingkar(seg, 1, (c, s, a) => { const w = q * (1 + .055 * Math.sin(a * 3 + a0 + t * 2) + .035 * Math.sin(a * 5 + a0 * 2 - t * 5)); return [c * w + bx * k, s * w + by * k]; }))})`;
  }).join(',')}])`;
};
/** potongan kayu terang di kedua ujung gelondong */
const ujungKayu = (L, r, tirus = .14) => gab([-1, 1].map(s => silinder(r * (1 - s * tirus / 2) * .9, .02, 0, 0, s * L / 2, 'z', 18)));
/** karung pasir terisi, terletak di z = 0, panjang di x */
const karungPasir = (p = .62, l = .36, t = .17) => `${bola(p * .57, l * .66, t * .78, 0, 0, t / 2)} | intersect(${kotak(p * .96, l, t, 0, 0, t / 2, .05)}) | add(${bola(.04, .075, .04, p * .5, 0, t * .5)})`;
const KARUNG = M('sack', hex('#a3916b'), .96), KARUNG_TUA = M('sack', hex('#8a7a5a'), .96);
/** susun karung di sepanjang garis (x0,y0)→(x1,y1), n lapis mulai z; → [titik, putar] */
const susunKarung = ([x0, y0], [x1, y1], z, lapis, R, { jarak = .56, tebal = .155 } = {}) => {
  const L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI, T = [], S = [];
  for (let i = 0; i < lapis; i++) {
    const n = Math.max(1, Math.round(L / jarak) - (i % 2)), mulai = (L - (n - 1) * L / Math.max(1, Math.round(L / jarak))) / 2;
    for (let k = 0; k < n; k++) { const d = (mulai + k * L / Math.max(1, Math.round(L / jarak))) / L; T.push([x0 + (x1 - x0) * d + (R() - .5) * .04, y0 + (y1 - y0) * d + (R() - .5) * .04, z + i * tebal]); S.push([(R() - .5) * 5, (R() - .5) * 5, a + (R() - .5) * 13]); }
  }
  return [T, S];
};

/* ================= 1. LUBANG PERLINDUNGAN BERSALJU (066) ================= */
// Lubang 2,4 × 1,75 m, dalam 1,15 m. Atap gelondong menutup dua pertiga depan; celah tembak 2,2 × 0,4 m di −y; bagian belakang terbuka untuk masuk dan mengangkat tangan.
// r_atap = atap + ranting + salju di atasnya (sembunyikan untuk kamera dari atas). Tanah adegan perlu berlubang di kotak 2,9 × 2,3 m; salju asetnya menyambung sampai jari-jari ±3,7 m.
const SALJU = M('plaster', hex('#e9edf1'), .92), TANAH_BEKU = M('soil', hex('#4a3c2e'), .96), KULIT_POHON = M('wood', hex('#5b4a3a'), .95), KULIT_TUA = M('wood', hex('#4a3c30'), .95), POTONGAN = M('wood', hex('#b9935f'), .85), JARUM = M('leather', hex('#35482f'), .92), JARUM_KERING = M('leather', hex('#6a5a38'), .92);
const LB = { hx: 1.2, hy: .875, dasar: -1.15 };
/** titik di tepi persegi bersudut bulat, jarak keluar d dari dinding lubang */
const tepiLubang = (u, d) => {
  const a = u * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), e = 2 / (d > 1.2 ? 2.3 : 7 - 3.9 * jepit(d, 0, 1.2));
  return [(LB.hx + d) * Math.sign(c) * Math.abs(c) ** e, (LB.hy + d) * Math.sign(s) * Math.abs(s) ** e];
};
const tinggiSalju = (x, y) => {
  const d = Math.max(0, Math.hypot(Math.max(Math.abs(x) - LB.hx, 0), Math.max(Math.abs(y) - LB.hy, 0)));
  const depan = mulus(.9, -.6, y);                                                     // gundukan galian lebih tinggi di depan dan samping
  const gunduk = (.05 + .2 * depan) * Math.exp(-(((d - .5) / .62) ** 2)), pudar = 1 - mulus(1.5, 2.45, d);
  // timbunan di sisi kiri dan kanan setinggi tepi atap: dari luar cuma celah depan dan bagian belakang yang terbuka
  const ax = Math.abs(x), sisi = .74 * mulus(1.42, 1.66, ax) * (1 - mulus(1.72, 2.95, ax)) * mulus(-1.75, -1.0, y) * (1 - mulus(.45, 1.25, y));
  return (Math.max(gunduk, sisi) + .07 * gunung(x * .8, y * .8, 3, 4) + .025 * gunung(x * 3.4, y * 3.4, 2, 9)) * pudar - .05 * mulus(2.0, 2.5, d);
};
/** satu ranting cemara 1 m ke +x: tulang + jumbai menyirip */
const rantingCemara = (w = .24, dz = 0) => `sheet([${deret(0, 1, 21).map((u, i) => { const b = w * (i === 0 ? .2 : (1 - u) ** .7 * .9 + .05) * (i % 2 ? 1 : .32), z = dz - .14 * u * u; return `[${[[u, -b, z - b * .3], [u + .03, 0, z + .014], [u, b, z - b * .3]].map(q => P(...q)).join(',')}]`; }).join(',')}], t=.014)`;
buat('lubang-perlindungan-salju-44', { nama: 'Lubang perlindungan bersalju beratap gelondong', kelompok: '066 Lanzerath Ridge', acuan: 'Lubang perlindungan peleton pengintai di tepi hutan, Belgia, Desember 1944 (bentuk umum)', tahun: 1944, ukuran: [7.4, 6.8, 2.5], halus: 24, kelas: Kapal, longgar: true, buka: ['atap'], lukis: { besar: true, px: 2048, lumpur: 0, lepas: 'atap', bagian: {
  salju: { pola: 'medan', skala: 1.4, warna2: '#cfd9e2' }, r_atap_salju: { pola: 'medan', skala: .7, warna2: '#d3dce4' }, salju_celah: { pola: 'medan', skala: .4, warna2: '#d3dce4' }, jejak_sepatu: { pola: 'medan', skala: .35, warna2: '#9fadba' }, r_atap_ranting: { pola: 'tajuk', skala: .16, warna2: '#54694a' }, alas_ranting: { pola: 'tajuk', skala: .16, warna2: '#6d6a40' } } } }, K => {
  const R = acak(66), dMax = 2.5;
  // salju di sekeliling, berhenti sebelum bibir lubang; bibirnya tanah galian
  const batas = u => .2 + .09 * gunung(Math.cos(u * 6.283) * 3, Math.sin(u * 6.283) * 3, 2, 3);
  K.add('salju', lembar(97, 24, (u, v) => { const b = batas(u), d = b + (dMax - b) * v ** 1.25, [x, y] = tepiLubang(u % 1, d); return [x, y, tinggiSalju(x, y) + .045 * mulus(0, .1, v) - .03 * (1 - mulus(0, .04, v))]; }, .06), SALJU);
  // bibir, dinding, dan lantai lubang: satu lembar tanah beku
  K.add('tanah', lembar(97, 26, (u, v) => {
    if (v < .28) { const d = .42 * (1 - v / .28), [x, y] = tepiLubang(u % 1, d); return [x, y, tinggiSalju(x, y) + .02 * gunung(x * 5, y * 5, 2, 7) - .03 * mulus(.25, .42, d)]; }
    const [bx, by] = tepiLubang(u % 1, 0), z0 = tinggiSalju(bx, by);
    if (v < .8) { const t = (v - .28) / .52, k = 1 - .1 * t - .06 * gunung(u * 40, t * 5, 3, 5) * Math.sin(t * Math.PI); return [bx * k, by * k, z0 + (LB.dasar - z0) * t]; }
    const t = (v - .8) / .2, k = .9 * (1 - t) + .015; return [bx * k, by * k, LB.dasar + .035 * gunung(bx * k * 3, by * k * 3, 2, 2) * Math.min(1, t * 5) - .02 * t];
  }, .05), TANAH_BEKU);
  // tanah galian berserak di atas salju, bongkah dan batu
  const bongkah = deret(0, 1, 120).map(() => { const d = .12 + 1.5 * R() ** 2, [x, y] = tepiLubang(R(), d); return [x, y, tinggiSalju(x, y) + .035]; });
  K.ulangSkala('tanah_bongkah', `icosphere(.055,subdiv=1) | deform("noise",amount=.025,scale=16,octaves=2,seed=5) | scale(1.4,1,.7)`, bongkah, TANAH_BEKU, bongkah.map(() => [R() * 40, R() * 40, R() * 360]), bongkah.map(() => { const q = .4 + 1.4 * R() ** 2; return [q, q, q]; }));
  // akar putus di dinding galian
  K.add('akar', kelompok(deret(0, 1, 22).map(() => { const u = R(), z = -.12 - .55 * R(), [x, y] = tepiLubang(u, 0), l = .1 + .2 * R(), n = Math.hypot(x, y), v = [-x / n, -y / n], g = (R() - .5) * .16; return pipaH([[x * .98, y * .98, z], [x * .94 + v[0] * l * .5 + g, y * .94 + v[1] * l * .5, z - .04], [x * .93 + v[0] * l + g * 1.6, y * .93 + v[1] * l, z - .1 - .12 * R()]], .005 + .007 * R(), 5); })), KULIT_TUA);
  // alas ranting cemara dan jerami di lantai supaya tidak berlumpur
  const alas = deret(0, 1, 34).map(() => [(R() - .5) * 1.5, (R() - .5) * .95, LB.dasar + .07 + .03 * R()]);
  K.ulangSkala('alas_ranting', rantingCemara(.2), alas, JARUM_KERING, alas.map(() => [0, -4 + 8 * R(), R() * 360]), alas.map(() => { const q = .45 + .3 * R(); return [q, q, q]; }));

  // ambang celah tembak: dua gelondong melintang di atas gundukan depan
  const yA = -1.13, log = (nama, L, r, benih, [x, y, z], rot, bahan = KULIT_POHON) => { K.add(nama, `${gelondong(L, r, benih)} | rot(${rot.map(f).join(',')}) | move${P(x, y, z)}`, bahan); K.add(nama.replace(/(gelondong|tiang)/, 'potongan'), `${ujungKayu(L, r)} | rot(${rot.map(f).join(',')}) | move${P(x, y, z)}`, POTONGAN); };
  log('ambang_gelondong', 3.2, .115, 3, [.05, yA, .2], [0, 90, 1.5]);
  log('ambang_gelondong', 2.9, .095, 4, [-.1, yA + .2, .1], [0, 90, -2], KULIT_TUA);
  // tiang penyangga dan balok depan-belakang
  [[-1.32, yA + .02], [1.32, yA - .02]].forEach(([x, y], i) => log('tiang', .95, .085, 8 + i, [x, y, .2], [0, 2 - 4 * i, 0], KULIT_TUA));
  [[-1.36, .52], [1.36, .52]].forEach(([x, y], i) => log('tiang', 1.0, .085, 12 + i, [x, y, .16], [3, 0, 0], KULIT_TUA));
  log('balok_gelondong', 3.5, .11, 21, [0, yA + .02, .7], [0, 90, .8]);
  log('balok_gelondong', 3.4, .1, 22, [.05, .52, .7], [0, 90, -1]);

  // dinding samping: gelondong bertumpuk dari tanah sampai atap, ditimbun salju dari luar
  [-1, 1].forEach((s, j) => [.06, .26, .455, .64].forEach((z, i) => log('sisi_gelondong', 1.75 + .12 * R(), .1, 70 + i + j * 5, [s * (1.47 + .012 * (i % 2)), -.3 + (R() - .5) * .08, z], [90, 0, (R() - .5) * 2], i % 2 ? KULIT_TUA : KULIT_POHON)));

  // atap: 14 gelondong dari depan ke belakang, panjang dan tebalnya tidak sama
  const n = 14;
  deret(-1.56, 1.56, n).forEach((x, i) => { const L = 2.05 + .3 * R(), r = .108 + .014 * R(); log('r_atap_gelondong', L, r, 30 + i, [x, -.32 + (R() - .5) * .12, 0.9 + .012 * R()], [90 + (R() - .5) * 1.2, 0, (R() - .5) * 1.6], i % 3 ? KULIT_POHON : KULIT_TUA); });
  // tanah penutup, ranting penyamar di tepi, lalu salju tebal bertepi bulat
  const tepiAtap = (u, k) => { const a = u * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), w = 1 + .05 * gunung(c * 2.4, s * 2.4, 3, 8); return [1.62 * k * w * Math.sign(c) * Math.abs(c) ** .5, -.32 + .98 * k * w * Math.sign(s) * Math.abs(s) ** .5]; };
  K.add('r_atap_tanah', lembar(73, 10, (u, v) => { const [x, y] = tepiAtap(u % 1, 1.0 * (1 - v) + .02); return [x, y, .99 + .12 * mulus(0, .3, v) + .02 * gunung(x * 4, y * 4, 2, 3)]; }, .05), TANAH_BEKU);
  K.add('r_atap_salju', lembar(73, 16, (u, v) => { const k = (1.045 + .03 * gunung(Math.cos(u * 6.283) * 5, Math.sin(u * 6.283) * 5, 2, 12)) * (1 - v) + .01, [x, y] = tepiAtap(u % 1, k); return [x, y, (.945 + .31 * mulus(0, .34, v) ** .6) + .05 * gunung(x * 1.7, y * 1.7, 3, 6) * mulus(0, .3, v)]; }, .06), SALJU);
  const rt = deret(0, 1, 130).map((_, i) => { const u = (i + R()) / 130, [x, y] = tepiAtap(u, .84 + .1 * R()); return [[x, y, 1.05 + .07 * R()], [0, 14 + 20 * R(), Math.atan2(y + .32, x * .62) * 57.3 + (R() - .5) * 50], .4 + .32 * R()]; });
  K.ulangSkala('r_atap_ranting', rantingCemara(.19), rt.map(q => q[0]), JARUM, rt.map(q => q[1]), rt.map(q => [q[2], q[2], q[2]]));
  // salju yang tertinggal di ambang dan balok, tetes es di balok depan
  K.add('salju_celah', kelompok([[-1.0, .5], [-.28, .34], [.62, .52], [1.2, .22]].map(([x, w], i) => `icosphere(1,subdiv=2) | deform("noise",amount=.16,scale=1.8,octaves=2,seed=${i + 2}) | scale(${w},.115,.075) | move(${f(x)},${f(yA - .02)},.295)`)), SALJU);
  const es = deret(-1.5, 1.5, 19).filter(() => R() < .75).map(x => [x + (R() - .5) * .1, yA - .07, .64]);
  K.ulangSkala('r_atap_es', 'cone(.012,.0015,.16,segs=7) | rot(180,0,0) | move(0,0,-.07)', es, M('plaster', hex('#dbe6ee'), .25), es.map(() => [0, 0, 0]), es.map(() => [1, 1, .4 + R()]));

  // pijakan masuk di belakang, ditahan papan
  K.add('tanah_pijakan', `${kotak(.72, .42, .5, .55, .7, LB.dasar + .24, .05)} | deform("noise",amount=.02,scale=6,octaves=2,seed=3)`, TANAH_BEKU);
  log('pijakan_gelondong', .8, .05, 61, [.55, .48, LB.dasar + .46], [0, 90, 0]);
  // jejak sepatu di salju menuju lubang
  const jj = deret(0, 1, 9).map((t, i) => { const y = 1.35 + 2.0 * t, x = .55 + .5 * t * t + (i % 2 ? .11 : -.11); return [x, y, tinggiSalju(x, y) + .077]; });
  K.ulang('jejak_sepatu', `${bola(.055, .15, .012)} | add(${bola(.045, .05, .012, 0, .13, 0)})`, jj, M('plaster', hex('#b4c0cb'), .95), jj.map(() => [0, 0, 12 + (R() - .5) * 12]));
  // barang di dalam: peti kayu terbuka, selimut gulung, sekop lapangan
  K.add('peti', `${kotak(.46, .24, .24, -.78, .52, LB.dasar + .17, .006)} | cut(${kotak(.42, .2, .24, -.78, .52, LB.dasar + .2)})`, M('planks', hex('#8a6d45'), .85));
  K.add('peti_bilah', gab([-.16, .16].flatMap(x => [-1, 1].map(s => kotak(.04, .012, .24, -.78 + x, .52 + s * .124, LB.dasar + .17)))), M('planks', hex('#755a38'), .85));
  K.add('selimut_gulung', `${silinder(.085, .6, .62, -.62, LB.dasar + .17, 'x', 20)} | deform("noise",amount=.012,scale=9,octaves=2,seed=4)`, M('cloth', hex('#5a5a42'), .96));
  K.add('selimut_tali', gab([-.16, .16].map(x => `torus(.09,.007,segs=20,rings=6) | rot(0,90,0) | move(${f(.62 + x)},-.62,${f(LB.dasar + .17)})`)), M('sack', hex('#b3a27c'), .95));
  K.add('sekop_gagang', `${pipa([[1.72, .95, .92], [1.62, 1.0, .1]], .018)} | add(${pipa([[1.66, .94, .93], [1.78, .96, .93]], .017)})`, M('wood', hex('#8b6a44'), .8));
  K.add('sekop_daun', `sheet([[(1.53,1.0,.13),(1.62,1.02,.12),(1.71,1.0,.13)],[(1.53,1.0,-.02),(1.62,1.025,-.03),(1.71,1.0,-.02)],[(1.59,1.0,-.15),(1.615,1.01,-.16),(1.64,1.0,-.15)]], t=.006)`, M('iron', hex('#4c4f45'), .6));
  K.part('atap', [0, .52, .8], ['x', 0, 1.2]);
  K.titik.berdiri = [[-.5, LB.dasar + .07, .35, 0, 'penembak di celah'], [.45, LB.dasar + .07, .3, 0, 'pengisi peluru'], [0, LB.dasar + .07, -.55, Math.PI, 'mengangkat tangan di bagian terbuka']];
  K.titik.senapan = [[0, .32, 1.13, 0, 'tumpuan laras di ambang']];
  K.titik.kamera = [[.3, .52, -.55, 0, .45, 8], [2.6, 1.5, 3.6, 0, .4, 0], [0, 3.4, -4.6, 0, .3, 0]];
});

/* ================= 2. BANGUNAN POS LEMBAH (076) ================= */
// Dinding batu kali tanpa plester, diikat balok kayu mendatar setiap ±0,9 m, atap rata dari tanah di atas gelagar kayu (cara bangun khas lembah itu), lalu tambalan tentara:
// karung pasir di atap dan jendela, pintu tripleks, serambi beratap papan, cerobong, antena. 9 × 6 m, tinggi atap 2,95 m.
const BATU = ['#8d8778', '#7b766b', '#9a917d', '#6e6a62'].map(w => M('stone', hex(w), .95)), LUMPUR = M('plaster', hex('#8f7c60'), .96), KAYU_TUA = M('wood', hex('#6d543a'), .92), KAYU_LAPUK = M('planks', hex('#8b7a62'), .92), TRIPLEKS = M('oak', hex('#b48d5a'), .8), TANAH_ATAP = M('soil', hex('#8a775a'), .97), GELAP = M('black', hex('#15130f'), .95);
/** batu kali pipih di bidang tegak (u, z): w × h, keluar t; sudut acak */
const batuKali = (u, z, w, h, t, R) => {
  const a = w / 2 - .008, b = h / 2 - .008, j = () => .72 + .28 * R(), p = [[a, -b * .45 * j()], [a * .97 * j() ** .3, b * .5 * j()], [a * .6 * j(), b], [-a * .55 * j(), b * (.93 + .07 * R())], [-a, b * .5 * j()], [-a * .98, -b * .45 * j()], [-a * .6 * j(), -b], [a * .62 * j(), -b * (.93 + .07 * R())]];
  const q = (k, dx = 0, dy = 0) => P2(p.map(([x, y]) => [x * k + dx, y * k + dy]));
  return `loft([(-.04,${q(1)}),(${f(t * .55)},${q(1)}),(${f(t)},${q(.8, (R() - .5) * .02, (R() - .5) * .012)})]) | move(${f(u)},${f(z)},0)`;
};
const POS = { W: 9, D: 6, T: .5, H: 2.7, balok: [.88, 1.78, 2.62] };
/** dinding: [nama, panjang, putar z, pusat x, pusat y, bukaan [[u, lebar, z0, z1, jenis]…]]; u dilihat dari luar, kiri ke kanan */
const DINDING = [
  ['depan', 9, 0, 0, -3, [[-1.1, 1.05, 0, 2.05, 'pintu'], [-3.1, .8, .94, 1.72, 'jendela'], [1.55, .8, .94, 1.72, 'karung'], [3.3, .55, .94, 1.72, 'celah']]],
  ['kanan', 6, 90, 4.5, 0, [[-.4, .9, .94, 1.72, 'papan']]],
  ['belakang', 9, 180, 0, 3, [[2.6, .9, 0, 1.95, 'pintu'], [-1.4, .7, .94, 1.72, 'jendela']]],
  ['kiri', 6, -90, -4.5, 0, [[1.3, .7, .94, 1.72, 'karung']]],
];
buat('pos-batu-kayu-lembah', { nama: 'Bangunan pos dari batu dan kayu', kelompok: '076 Pos Keating', acuan: 'Rumah batu berikat balok kayu di lembah Kamdesh yang dipakai sebagai pos, 2009 (bentuk dan ukuran perkiraan)', tahun: 2009, ukuran: [10.6, 9.4, 6.6], halus: 24, kelas: Kapal, longgar: true, buka: ['bukaa'], lukis: { besar: true, px: 2048, lumpur: .5, lepas: 'pintu', bagian: { r_bukaa_tanah: { pola: 'medan', skala: 1.6, warna2: '#6f5f47' }, lantai: { pola: 'medan', skala: 1.2, warna2: '#5f513e' }, r_bukaa_terpal: { pola: 'kain' }, kaca: { pola: 'polos' } } } }, K => {
  const R = acak(76), { W, D, T, H } = POS;
  const keDunia = (rz, cx, cy) => ` | rot(90,0,0) | rot(0,0,${rz}) | move(${f(cx)},${f(cy)},0)`, titikDi = (rz, cx, cy, u, keluar, z) => { const a = rz * Math.PI / 180; return [cx + Math.cos(a) * u + Math.sin(a) * keluar, cy + Math.sin(a) * u - Math.cos(a) * keluar, z]; };
  // inti dinding (adukan tanah) dengan bukaan tembus
  const lubang = DINDING.flatMap(([, , rz, cx, cy, B]) => B.map(([u, w, z0, z1]) => { const [x, y] = titikDi(rz, cx, cy, u, -T / 2, 0); return `cut(${kotak(w, T * 3, z1 - z0 + (z0 ? 0 : .1), 0, 0, (z0 + z1) / 2 - (z0 ? 0 : .05))} | rot(0,0,${rz}) | move(${f(x)},${f(y)},0))`; }));
  K.add('dinding_inti', `${kotak(W, D, H, 0, 0, H / 2)} | cut(${kotak(W - 2 * T, D - 2 * T, H + 1, 0, 0, H / 2 + .2)}) | ${lubang.join(' | ')}`, LUMPUR);
  K.add('lantai', kotak(W - 2 * T + .1, D - 2 * T + .1, .08, 0, 0, .02), TANAH_ATAP);
  // batu disusun per lapis di antara balok pengikat, melewati bukaan dan ambang atasnya
  const lapis = [[0, .84, 4], [.94, 1.72, 4], [1.84, 2.56, 4]].flatMap(([a, b, n]) => deret(0, 1, n).map((_, i) => [a + (b - a) * i / n, a + (b - a) * (i + 1) / n]));
  DINDING.forEach(([nama, L, rz, cx, cy, B]) => {
    const warna = BATU.map(() => []), tepi = L / 2 + .05;
    lapis.forEach(([z0, z1]) => {
      const sela = B.map(([u, w, a, b]) => (z0 < b + (a ? 0 : .1) && z1 > a ? [u - w / 2 - .09, u + w / 2 + .09] : null)).filter(Boolean).sort((p, q) => p[0] - q[0]);
      let x = -tepi; const ruas = []; sela.forEach(([p, q]) => { ruas.push([x, p]); x = q; }); ruas.push([x, tepi]);
      ruas.forEach(([a, b]) => { let p = a; while (b - p > .06) { let w = .24 + .34 * R(); if (b - p - w < .2) w = b - p > .62 ? (b - p) / 2 : b - p; const h = z1 - z0; if (w > .3 && R() < .18) { const k = .45 + .1 * R(); [[z0, h * k], [z0 + h * k, h * (1 - k)]].forEach(([z, hh]) => warna[Math.floor(R() * 4)].push(batuKali(p + w / 2, z + hh / 2, w, hh, .045 + .035 * R(), R))); } else warna[Math.floor(R() * 4)].push(batuKali(p + w / 2, (z0 + z1) / 2, w, h, .045 + .045 * R(), R)); p += w; } });
    });
    warna.forEach((A, i) => K.add(`batu_${nama}${i}`, `${kelompok(A)}${keDunia(rz, cx, cy)}`, BATU[i]));
  });
  // balok pengikat mendatar, ujungnya bersilang di sudut; ujung balok lintang menembus dinding
  const balokDi = (nama, rz, cx, cy, u, w, z, t = .1, l = .13, keluar = .02, bahan = KAYU_TUA) => { const [x, y] = titikDi(rz, cx, cy, u, keluar - l / 2 + .05, 0); K.add(nama, `${kotak(w, l, t, 0, 0, 0, .012)} | rot(0,0,${rz}) | move(${f(x)},${f(y)},${f(z)})`, bahan); };
  DINDING.forEach(([, L, rz, cx, cy, B], d) => {
    POS.balok.forEach((z, i) => {
      const sela = B.filter(([, , a, b]) => z > a && z < b + .02).map(([u, w]) => [u - w / 2 - .06, u + w / 2 + .06]).sort((p, q) => p[0] - q[0]); let x = -L / 2 - .28; const ruas = []; sela.forEach(([p, q]) => { ruas.push([x, p]); x = q; }); ruas.push([x, L / 2 + .28]);
      ruas.forEach(([a, b]) => balokDi('balok_ikat', rz, cx, cy, (a + b) / 2, b - a, z + (d % 2 ? .05 : 0), .1, .15, .07));
      const nk = Math.round(L / 1.15), U = deret(-L / 2 + .55, L / 2 - .55, nk).filter(u => !B.some(([bu, w, , b]) => Math.abs(u - bu) < w / 2 + .15 && z < b + .15));
      if (i < 2) K.ulang('balok_lintang', kotak(.1, .34, .1, 0, 0, 0, .012), U.map(u => titikDi(rz, cx, cy, u + (R() - .5) * .1, .06, z + (d % 2 ? .05 : 0) - .1)), KAYU_LAPUK, U.map(() => [0, 0, rz]));
    });
    // kusen, ambang atas dan bawah
    B.forEach(([u, w, a, b, jenis]) => {
      [-1, 1].forEach(s => { const [x, y] = titikDi(rz, cx, cy, u + s * (w / 2 + .02), -.06, 0); K.add('kusen', `${kotak(.09, .3, b - a, 0, 0, (a + b) / 2, .008)} | rot(0,0,${rz}) | move(${f(x)},${f(y)},0)`, KAYU_TUA); });
      balokDi('ambang_atas', rz, cx, cy, u, w + .56, b + .055, .12, .4, .07); if (a) balokDi('ambang_bawah', rz, cx, cy, u, w + .3, a - .03, .09, .4, .1);
      const di = (bentuk, keluar, z = 0) => { const [x, y] = titikDi(rz, cx, cy, u, keluar, z); return `${bentuk} | rot(0,0,${rz}) | move(${f(x)},${f(y)},${f(z)})`; };
      if (jenis === 'jendela' || jenis === 'celah') {
        K.add('kaca', di(kotak(w, .01, b - a, 0, 0, 0), -.24, (a + b) / 2), M('glass', hex('#2a3236'), .2)); K.add('jendela_kisi', di(gab([kotak(.045, .05, b - a), kotak(w, .05, .045), ...[-1, 1].map(s => kotak(w, .05, .05, 0, 0, s * (b - a - .05) / 2)), ...[-1, 1].map(s => kotak(.05, .05, b - a, s * (w - .05) / 2))]), -.22, (a + b) / 2), KAYU_LAPUK);
        const n = jenis === 'celah' ? 3 : 1, T1 = deret(0, 1, n).map((_, i) => titikDi(rz, cx, cy, u + (R() - .5) * .04, -.02, a + .015 + i * .15)); K.ulang('karung_jendela', karungPasir(w * .98, .34, .165), T1, KARUNG, T1.map(() => [0, 0, rz + (R() - .5) * 5]));
      }
      if (jenis === 'karung') { K.add('gelap_jendela', di(kotak(w, .02, b - a), -.3, (a + b) / 2), GELAP); const T1 = deret(0, 1, 5).flatMap((_, i) => (i % 2 ? [-.21, .21] : [0]).map(q => titikDi(rz, cx, cy, u + q * w / .8 * 1.05, -.03, a + .01 + i * .15))); K.ulang('karung_jendela', karungPasir(.5, .36, .165), T1, KARUNG_TUA, T1.map(() => [0, 0, rz + (R() - .5) * 8])); }
      if (jenis === 'papan') { K.add('gelap_jendela', di(kotak(w, .02, b - a), -.3, (a + b) / 2), GELAP); K.add('papan_tutup', di(gab(deret(0, 1, 4).map((_, i) => kotak(w + .3, .025, .17, .02 * (i % 2 ? 1 : -1), 0, -.28 + i * .19, .004, [0, (R() - .5) * 7, 0]))), .115, (a + b) / 2), KAYU_LAPUK); }
    });
  });
  // batu besar di kaki dinding dan talus kecil
  const kaki = deret(0, 1, 46).map(() => { const [, L, rz, cx, cy, B] = DINDING[Math.floor(R() * 4)], u = (R() - .5) * L; return B.some(([bu, w, a]) => !a && Math.abs(u - bu) < w) ? null : titikDi(rz, cx, cy, u, .14 + .3 * R() ** 2, .03); }).filter(Boolean);
  K.ulangSkala('batu_kaki', `icosphere(.16,subdiv=1) | deform("noise",amount=.06,scale=5,octaves=2,seed=8) | scale(1.2,1,.7)`, kaki, BATU[1], kaki.map(() => [R() * 30, R() * 30, R() * 360]), kaki.map(() => { const q = .45 + .8 * R() ** 2; return [q, q, q]; }));

  // pintu tripleks depan terbuka ke luar, pintu belakang papan tertutup
  { const [u, w, , b] = DINDING[0][5][0], x = u - w / 2 + .02, y = -3.06; const L = w - .04;
    K.add('r_pintu_daun', `${kotak(L, .025, b - .06, L / 2, 0, b / 2 + .01, .004)} | move(${f(x)},${f(y)},0)`, TRIPLEKS);
    K.add('r_pintu_rangka', gab([.12, 1.0, b - .1].map(z => kotak(L, .045, .09, x + L / 2, y - .034, z, .004)).concat([[.06], [L - .06]].map(([q]) => kotak(.09, .045, b - .16, x + q, y - .036, b / 2, .004)), [`${kotak(1.12, .04, .085)} | rot(0,-42,0) | move(${f(x + L / 2)},${f(y - .033)},.56)`])), KAYU_LAPUK);
    K.add('r_pintu_pegangan', gab([pipa([[x + L - .1, y - .06, .98], [x + L - .1, y - .12, 1.0], [x + L - .1, y - .12, 1.14], [x + L - .1, y - .06, 1.16]], .009), ...[.3, 1.7].map(z => kotak(.2, .012, .035, x + .1, y - .062, z))]), BESI); K.part('pintu', [x, y, 0], ['y', -1.9, 0]); }
  { const [u, w, , b] = DINDING[2][5][0], c = -u; K.add('pintu_belakang', gab(deret(0, 1, 5).map((_, i) => kotak(w / 5 - .008, .035, b - .04, c - w / 2 + (i + .5) * w / 5, 2.98, b / 2, .003))), KAYU_LAPUK); K.add('pintu_belakang_palang', gab([.35, 1.0, 1.65].map(z => kotak(w - .05, .03, .11, c, 3.012, z, .004))), KAYU_TUA); K.add('pintu_belakang_besi', gab([pipa([[c + .32, 3.03, 1.12], [c + .32, 3.08, 1.14], [c + .32, 3.08, 1.24], [c + .32, 3.03, 1.26]], .009), kotak(.18, .02, .05, c + .33, 3.035, .92)]), BESI); }
  // undakan batu di dua pintu
  K.add('undakan', gab([[-1.1, -3.45, 1.5, .5], [-2.6, 3.4, 1.3, .45]].map(([x, y, w, d], i) => `${kotak(w, d, .13, x, y, .045, .03)} | deform("noise",amount=.015,scale=4,octaves=2,seed=${i + 2})`)), BATU[2]);

  // ----- atap: gelagar bulat menonjol, anyaman ranting, tanah padat; bagian r_bukaa (disembunyikan untuk melihat isi) -----
  const gx = deret(-4.2, 4.2, 15); gx.forEach((x, i) => { K.add('r_bukaa_gelagar', `${gelondong(6.9 + .3 * R(), .085, 90 + i, { seg: 10, n: 4 })} | rot(90,0,${f((R() - .5) * 1.5)}) | move(${f(x)},${f((R() - .5) * .1)},2.77)`, i % 2 ? KAYU_TUA : KAYU_LAPUK); });
  K.add('r_bukaa_ranting', kelompok(deret(-3.18, 3.18, 60).map(y => { const a = -4.72 - .22 * R(), b = 4.72 + .22 * R(); return pipaH([[a, y, 2.87], [0, y + (R() - .5) * .05, 2.875], [b, y + (R() - .5) * .06, 2.87]], .02 + .006 * R(), 5); })), M('wood', hex('#7d6a4d'), .95));
  K.add('r_bukaa_tanah', `${lembar(60, 42, (u, v) => { const x = (u - .5) * 9.5, y = (v - .5) * 6.5, e = Math.min(4.75 - Math.abs(x), 3.25 - Math.abs(y)); return [x + .05 * gunung(y * 2, 1, 2, 3) * (e < .1), y + .05 * gunung(x * 2, 5, 2, 3) * (e < .1), 2.96 + .13 * mulus(0, .3, e) + .035 * gunung(x * .7, y * .7, 3, 5)]; }, .13)}`, TANAH_ATAP);
  // karung pasir di atap: tembok U di sudut depan kanan (pos jaga), deretan rendah di depan
  const zA = 3.06, kr = [susunKarung([1.5, -2.85], [4.4, -2.85], zA, 4, R), susunKarung([4.4, -2.5], [4.4, .1], zA, 4, R), susunKarung([1.5, -2.45], [1.5, -.3], zA, 3, R), susunKarung([-4.3, -2.85], [-1.6, -2.85], zA, 1, R)];
  [KARUNG, KARUNG_TUA].forEach((m, i) => { const T1 = kr.flatMap(q => q[0]), S1 = kr.flatMap(q => q[1]), I = T1.map((_, k) => k).filter(k => ((k * 7) % 5 < 2) === !!i); K.ulang('r_bukaa_karung' + i, karungPasir(), I.map(k => T1[k]), m, I.map(k => S1[k])); });
  // peneduh terpal di pos jaga atap
  const tp = [[1.7, -2.5, 4.95], [4.2, -2.5, 4.95], [1.7, -.1, 4.75], [4.2, -.1, 4.75]]; K.add('r_bukaa_tiang', gab(tp.map(([x, y, z]) => silinder(.035, z - 3.0, x, y, (z + 3.0) / 2, 'z', 10))), KAYU_LAPUK);
  K.add('r_bukaa_terpal', lembar(19, 15, (u, v) => { const x = 1.45 + 3.0 * u, y = -2.75 + 2.9 * v; return [x, y, 5.0 - .2 * v - .2 * Math.sin(u * Math.PI) * Math.sin(v * Math.PI) - .1 * (Math.abs(u - .5) > .49) - .08 * Math.sin(u * 25) * (v > .93 || v < .05)]; }, .012), M('canvas', hex('#9c8a66'), .95));
  // cerobong seng, antena cambuk, kabel, gulungan kawat, peti di atap
  K.add('r_bukaa_cerobong', gab([silinder(.075, 1.1, -2.9, 1.3, 3.5, 'z', 18), `cone(.16,.02,.12,segs=18) | move(-2.9,1.3,4.17)`, ...[0, 120, 240].map(a => silinder(.008, .14, -2.9 + .07 * Math.cos(a / 57.3), 1.3 + .07 * Math.sin(a / 57.3), 4.08)), silinder(.14, .03, -2.9, 1.3, 3.1, 'z', 18)]), M('zinc', hex('#8b8d8a'), .6));
  K.add('r_bukaa_antena', gab([silinder(.035, 1.0, -.2, 1.9, 3.5), pipa([[-.2, 1.9, 4.0], [-.18, 1.9, 5.4], [-.1, 1.9, 6.5]], .012), kotak(.12, .12, .1, -.2, 1.9, 4.0, .015), ...[0, 120, 240].map(a => pipa([[-.2, 1.9, 3.9], [-.2 + 1.1 * Math.cos(a / 57.3), 1.9 + .9 * Math.sin(a / 57.3), 3.08]], .006))]), CAT('#3f4238', .7));
  K.add('r_bukaa_kabel', gab([luwes([[-.2, 1.85, 3.95], [-1.4, .4, 3.14], [-1.2, -2.6, 3.13], [-1.15, -3.3, 3.0], [-1.7, -3.18, 2.45]], .012), luwes([[-.15, 1.95, 3.95], [.8, 2.4, 3.13], [.9, 3.3, 3.02], [1.0, 3.17, 2.0], [1.35, 3.15, 1.85]], .01)]), GELAP);
  K.add('r_bukaa_peti', gab([kotak(.95, .45, .36, -3.5, -1.4, 3.27, .012, [0, 0, 12]), kotak(.95, .45, .34, -3.45, -1.38, 3.62, .012, [0, 0, 5])]), M('planks', hex('#6d6a4c'), .85)); K.add('r_bukaa_peti_tali', gab([-.3, .3].map(q => `${kotak(.03, .47, .73, q, 0, 0)} | rot(0,0,8) | move(-3.48,-1.39,3.45)`)), KAYU_LAPUK);

  // ----- serambi depan kiri: tiang kayu, atap papan, karung setinggi pinggang -----
  const sx = [-4.35, -2.1, .2], sy = -5.0; sx.forEach((x, i) => K.add('serambi_tiang', `${gelondong(2.45, .07, 120 + i, { seg: 10, n: 4 })} | move(${f(x)},${sy},1.22)`, KAYU_TUA)); K.add('serambi_balok', `${gelondong(4.95, .075, 131, { seg: 10 })} | rot(0,90,0) | move(-2.08,${sy},2.47)`, KAYU_TUA);
  K.add('serambi_kasau', kelompok(deret(-4.3, .15, 6).map(x => `${kotak(.07, 2.35, .09, x, -4.12, 2.6, .006, [-4.5, 0, 0])}`).map((q, i) => q.replace(/move\([^)]*\)$/, `move(${f(deret(-4.3, .15, 6)[i])},-4.12,2.585)`))), KAYU_LAPUK);
  K.add('serambi_papan', kelompok(deret(-5.22, -3.1, 12).map((y, i) => `${kotak(4.9 + .25 * R(), .185, .022, 0, 0, 0, .003)} | rot(-4.5,0,${f((R() - .5) * 1.6)}) | move(${f(-2.08 + (R() - .5) * .12)},${f(y)},${f(2.65 + (y + 4.12) * .0787 + (i % 2) * .014)})`)), KAYU_LAPUK);
  const ks = [susunKarung([-4.35, -4.95], [-2.2, -4.95], 0, 6, R), susunKarung([-4.4, -4.55], [-4.4, -3.4], 0, 5, R)]; [KARUNG, KARUNG_TUA].forEach((m, i) => { const T1 = ks.flatMap(q => q[0]), S1 = ks.flatMap(q => q[1]), I = T1.map((_, k) => k).filter(k => ((k * 3) % 5 < 2) === !!i); K.ulang('karung_serambi' + i, karungPasir(), I.map(k => T1[k]), m, I.map(k => S1[k])); });
  K.ulang('serambi_karung_atap', karungPasir(), [[-3.9, -4.7, 2.64], [-2.4, -4.9, 2.63], [-.7, -4.6, 2.65], [-3.1, -3.7, 2.72]], KARUNG, [[-4, 0, 10], [-4, 0, -6], [-4, 0, 80], [-4, 0, 20]]);
  // bangku, jeriken, peti di serambi dan sisi kanan
  K.add('bangku', gab([kotak(1.5, .3, .045, -3.0, -3.45, .46, .005), ...[-.6, .6].map(x => kotak(.045, .28, .44, -3.0 + x, -3.45, .22, .005)), kotak(1.2, .04, .08, -3.0, -3.45, .2)]), KAYU_LAPUK);
  const jeriken = `${kotak(.34, .165, .44, 0, 0, .22, .03)} | cut(${kotak(.2, .2, .05, .02, 0, .42)}) | add(${gab([-.05, 0, .05].map(y => pipa([[-.1, y, .4], [-.08, y, .455], [.1, y, .455], [.12, y, .4]], .011)))}) | add(${silinder(.028, .06, -.14, 0, .46, 'z', 14)})`;
  K.ulang('jeriken', jeriken, [[.85, -3.45, 0], [1.25, -3.42, 0], [5.0, 1.5, 0]], CAT('#5d6046', .75), [[0, 0, 82], [0, 0, 96], [0, 0, 5]]);
  K.add('tong', `${silinder(.29, .88, 5.05, 2.35, .44, 'z', 30)} | add(${gab([.3, .58, .87, .02].map(z => `torus(.29,.014,segs=30,rings=6) | move(5.05,2.35,${z})`))}) | cut(${silinder(.265, .04, 5.05, 2.35, .885, 'z', 30)})`, M('iron', hex('#6a5442'), .8));
  // tumpukan kayu bakar dan tangga ke atap di sisi kiri dan belakang
  const kb = deret(0, 1, 30).map((_, i) => { const b = Math.floor(i / 8); return [-4.95 + .02 * R(), -.2 + (i % 8) * .19 + (b % 2) * .09, .1 + b * .165]; }); K.ulang('kayu_bakar', `${gelondong(.6, .085, 150, { seg: 9, n: 2, tirus: 0 })} | rot(0,90,0)`, kb, KAYU_TUA, kb.map(() => [R() * 360, 0, (R() - .5) * 8])); K.ulang('kayu_bakar_potongan', `${ujungKayu(.6, .085, 0)} | rot(0,90,0)`, kb, POTONGAN, kb.map(() => [0, 0, 0]));
  { const a = [.3, 4.05, .02], b = [.3, 3.32, 3.75], n = 10; K.add('tangga_atap', gab([...[-.24, .24].map(s => pipa([[a[0] + s, a[1], a[2]], [b[0] + s, b[1], b[2]]], .035)), ...deret(.07, .95, n).map(t => silinder(.022, .52, a[0], a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, 'x', 9))]), KAYU_LAPUK); }

  // ----- isi sederhana: tiang tengah, dua ranjang lipat, rak papan, peti amunisi, lampu -----
  [[-1.5, 0], [1.5, 0]].forEach(([x, y], i) => K.add('isi_tiang', `${gelondong(2.62, .1, 170 + i, { seg: 12, n: 4 })} | move(${x},${y},1.34)`, KAYU_TUA)); K.add('isi_balok', `${gelondong(7.9, .1, 175, { seg: 12 })} | rot(0,90,0) | move(0,0,2.6)`, KAYU_TUA);
  [[3.1, 1.95], [3.1, .75]].forEach(([x, y]) => { K.add('isi_ranjang_kain', `${kotak(1.9, .68, .035, x, y, .42, .012)}`, M('canvas', hex('#77745a'), .95)); K.add('isi_ranjang_rangka', gab([...[-.34, .34].map(s => silinder(.016, 1.94, x, y + s, .42, 'x', 10)), ...[-.8, 0, .8].flatMap(q => [pipa([[x + q, y - .32, .05], [x + q, y + .32, .4]], .013), pipa([[x + q, y + .32, .05], [x + q, y - .32, .4]], .013)])]), CAT('#8b8d86', .5, .4)); K.add('isi_selimut', `${kotak(.7, .62, .09, x + .5, y, .47, .035)} | deform("noise",amount=.02,scale=6,octaves=2,seed=7)`, M('cloth', hex('#5f6450'), .96)); });
  K.add('isi_rak', gab([...[.5, 1.0, 1.5].map(z => kotak(1.7, .34, .03, -2.6, 2.3, z, .003)), ...[-.82, .82].map(s => kotak(.05, .34, 1.7, -2.6 + s, 2.3, .85, .004))]), TRIPLEKS); const pa = [[-3.1, 2.3, .515], [-2.72, 2.32, .515], [-2.2, 2.3, 1.015], [-3.0, 2.3, 1.015], [-2.0, 2.28, .515]]; K.ulang('isi_kotak_peluru', `${kotak(.15, .28, .18, 0, 0, .09, .006)} | add(${kotak(.156, .286, .025, 0, 0, .175, .004)}) | add(${pipa([[0, -.06, .185], [0, -.05, .21], [0, .05, .21], [0, .06, .185]], .005)})`, pa, CAT('#4d5338', .7));
  K.add('isi_meja', gab([kotak(1.5, .7, .04, -3.0, -1.9, .76, .004), ...[-.68, .68].flatMap(a => [-.3, .3].map(b => kotak(.05, .05, .74, -3.0 + a, -1.9 + b, .37)))]), TRIPLEKS);
  K.titik.berdiri = [[-1.1, 0, 3.75, 0, 'di undakan pintu depan'], [-1.1, .06, 2.1, 0, 'menengok dari dalam pintu'], [3, 3.1, 1.6, 0, 'penjaga di atap'], [-3.2, 0, 4.3, 0, 'berlindung di serambi']];
  K.titik.kamera = [[6.5, 1.7, 9, -.6, 1.6, 0], [-1.2, 1.5, -1.6, -1.1, 1.3, 8], [-8, 7, 9, 0, 1.6, 0]];
});
if (import.meta.url === `file://${process.argv[1]}`) tulisCerita('kit-darat-cerita.mjs', ASET);
