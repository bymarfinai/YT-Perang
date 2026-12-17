// Kit benda kecil episode 029–038 (Sculta/Forma), ukuran 1:1 (meter), depan = -y, z = atas, TANPA lambang/huruf/nomor/merek.
//   barang-medali-salib-hitam / barang-medali-salib-perak (031): medali salib generik + pita polos, rebah di meja (tanpa lambang tengah).
//   barang-lembar-tts (032): lembar teka-teki silang 15 × 15 (kotak hitam simetris putar) + pensil. Huruf ditambah lewat lapisan hias bila perlu.
//   barang-tagihan (035): lembar tagihan bergaris di map kulit + cap cincin merah polos + pena celup.
//   barang-jeriken (029): jeriken baja 20 liter (tiga pegangan, sisi ber-rusuk X, tutup tuas).
//   barang-korek-api (029): kotak korek api, laci = part r_laci (geser sumbu z engine), + 1 batang di luar.
//   tiang-bendera (035): tiang kayu 12 m di umpak batu, bendera MERAH POLOS 3,6 × 2,4 m = part r_bendera.
//   barang-rangka-sayap (036): rangka sayap kayu 5 m (2 spar, 13 rusuk, kawat silang) di 2 kuda-kuda, ujung luar berlapis kain kotak-kotak.
//   anjing-jaga (038): anjing gembala generik berdiri, bahu 0,62 m. Part r_kepala (leher + kepala), r_ekor.
// Pakai: node tools/forma/kit-benda2.mjs [kunci…] → assets/forma/src/<kunci>.forma, lalu FORMA=… node tools/forma-build.mjs <kunci>
import fs from 'node:fs';
import { f, M, hex, pts2, multi } from './kit-kendaraan.mjs';
import { ruas, sapu } from './kit-hewan.mjs';
import { sayap, sirip, foil } from './kit-udara.mjs';
const OUT = 'assets/forma/src';
const PT = (x, y, z) => `(${f(x)},${f(y)},${f(z)})`;
const deret = (a, b, n) => Array.from({length: n}, (_, i) => n > 1 ? a + (b - a) * i / (n - 1) : (a + b) / 2);
const tb = (a, b, r) => `tube([${PT(...a)},${PT(...b)}], r=${f(r)})`;
const pt = (ps, r) => `tube([${ps.map(p => PT(...p)).join(',')}], r=${f(r)})`;
const gabung = a => a.reduce((x, y) => `${x} | add(${y})`);
const pelat = (p, z0, z1) => `extrude2d(${pts2(p)}, z0=${f(z0)}, z1=${f(z1)})`;
const empat = s => gabung([0, 90, 180, 270].map(a => `${s} | rot(0,0,${a})`));
const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const HITAM = M('black', [.02, .02, .022], .5, .2), BAJA = M('iron', [.12, .125, .13], .45, .6), KERTAS = M('paint', [.78, .74, .62], .92), TINTA = M('black', [.03, .03, .04], .8),
  PERAK = M('zinc', [.42, .43, .45], .5, .6), KUNING = M('brass', hex('#b08a3a'), .35, .8), KAYU = M('wood', hex('#8a6238'), .75), KULIT = M('leather', hex('#4a2c1a'), .7), MERAH = M('paint', hex('#a3231c'), .6);

/* ---------- MEDALI ---------- */
function medali(jenis) {
  const L = [], R = .022, T = .003, hitam = jenis === 'hitam';
  const lengan = (k, z0, z1, w0 = .13, w1 = .46, r0 = .1) => pelat([[-w0 * k, r0], [-w1 * k, .93 + .07 * k], [-w1 * k * .5, .86 + .07 * k], [0, .9 + .07 * k], [w1 * k * .5, .86 + .07 * k], [w1 * k, .93 + .07 * k], [w0 * k, r0]].map(([x, y]) => [x * R, y * R]), z0, z1);
  L.push(`salib = ${empat(lengan(1, 0, T))} | add(cyl(${f(R * .22)},${T},segs=20) | move(0,0,${T / 2})) | ${PERAK}`);
  if (hitam) L.push(`salib_isi = ${empat(lengan(.78, T, T + .0006, .1, .46, .2))} | add(box(${f(R * .3)},${f(R * .3)},0.0006) | move(0,0,${f(T + .0003)})) | ${HITAM}`);
  else { L.push(`salib_cakram = cyl(${f(R * .36)},0.0012,segs=28) | move(0,0,${f(T + .0006)}) | ${KUNING}`);
    L.push(`salib_cincin = torus(${f(R * .36)},0.0009,segs=28) | move(0,0,${f(T + .0012)}) | add(torus(${f(R * .2)},0.0006,segs=20) | move(0,0,${f(T + .0012)})) | ${PERAK}`);
    L.push(`salib_alur = ${empat(`box(0.0008,${f(R * .5)},0.0006) | move(0,${f(R * .62)},${f(T + .0003)})`)} | ${BAJA}`); }
  // gelang gantung + pita terlipat (dua lapis) dengan garis polos
  L.push(`gelang = torus(0.004,0.0009,segs=16) | move(0,${f(R + .003)},${f(T / 2)}) | add(torus(0.0025,0.0008,segs=12) | rot(0,90,0) | move(0,${f(R + .0075)},${f(T / 2)})) | ${PERAK}`);
  const y0 = R + .008, PL = .048, PW = .03, WA = hitam ? [M('canvas', [.03, .03, .035], .85), M('canvas', [.7, .7, .66], .85), M('canvas', [.7, .7, .66], .85)] : [M('canvas', hex('#b05a6a'), .85), M('canvas', [.6, .6, .58], .85), M('canvas', [.6, .6, .58], .85)];
  L.push(`pita = box(${PW},${PL},0.0012) | move(0,${f(y0 + PL / 2)},0.0006) | add(box(${PW},0.004,0.003) | move(0,${f(y0 + PL)},0.0015)) | ${WA[0]}`);
  L.push(`pita_garis = ${multi(`box(0.004,${f(PL - .001)},0.0004)`, [[-.0095, y0 + PL / 2, .0014], [.0095, y0 + PL / 2, .0014]])} | ${WA[1]}`);
  L.push(`pita_tengah = ${multi(`box(0.0015,${f(PL - .001)},0.0004)`, [[0, y0 + PL / 2, .0014]])} | ${WA[2]}`);
  L.push(`pita_peniti = box(${f(PW + .004)},0.003,0.002) | move(0,${f(y0 + PL + .001)},0.003) | ${PERAK}`);
  return L;
}

/* ---------- LEMBAR TTS ---------- */
function lembarTts() {
  const L = [], N = 15, S = .01, G = N * S, y0 = -.04, r = rng(32);
  L.push(`kertas = box(0.21,0.29,0.0006) | move(0,0,0.0003) | ${KERTAS}`);
  const hit = new Set(); for (let i = 0; i < N; i++) for (let j = 0; j <= i; j++) if ((i + j) % 2 === 0 ? r() < .22 : r() < .1) { hit.add(i * N + j); hit.add((N - 1 - i) * N + (N - 1 - j)); hit.add(j * N + i); hit.add((N - 1 - j) * N + (N - 1 - i)); }
  const sel = [...hit].map(k => [(k % N + .5) * S - G / 2, y0 + (Math.floor(k / N) + .5) * S - G / 2, .0008]);
  L.push(`kotak_putih = box(${G},${G},0.0003) | move(0,${y0},0.00075) | ${M('paint', [.86, .84, .76], .92)}`);
  L.push(`kotak_hitam = ${multi(`box(${S},${S},0.0003)`, sel)} | ${TINTA}`);
  L.push(`garis = ${multi(`box(0.0005,${f(G + .0005)},0.0003)`, deret(-G / 2, G / 2, N + 1).map(x => [x, y0, .00095]))} | add(${multi(`box(${f(G + .0005)},0.0005,0.0003)`, deret(-G / 2, G / 2, N + 1).map(y => [0, y0 + y, .00095]))}) | ${TINTA}`);
  // judul (pita gelap) + 2 kolom petunjuk (garis teks abu) + tepi koran sobek kecil
  L.push(`judul = box(0.15,0.012,0.0003) | move(0,${f(y0 - G / 2 - .018)},0.00075) | ${TINTA}`);
  const teks = [-1, 1].flatMap(s => deret(0, 1, 9).map((k, i) => [s * .04, y0 + G / 2 + .012 + k * .05, .00075, .055 + .012 * ((i * 7) % 3)]));
  L.push(`petunjuk = ${gabung(teks.map(([x, y, z, w]) => `box(${f(w)},0.0022,0.0003) | move${PT(x - (.07 - w) / 2, y, z)}`))} | ${M('paint', [.3, .3, .3], .9)}`);
  L.push(`isian = ${multi('box(0.004,0.0055,0.0003) | rot(0,0,12)', [[-.065, y0 - .065, .0011], [-.055, y0 - .065, .0011], [-.045, y0 - .065, .0011], [.005, y0 - .035, .0011], [.005, y0 - .025, .0011], [.035, y0 + .015, .0011], [.045, y0 + .015, .0011], [.055, y0 + .015, .0011]])} | ${M('paint', [.12, .14, .3], .8)}`);
  // pensil segi enam
  L.push(`pensil = cyl(0.0036,0.15,segs=6,axis=y) | move(0.125,0.0,0.0036) | ${M('paint', hex('#c79a1e'), .5)}`);
  L.push(`pensil_ujung = cone(0.0036,0.0012,0.012,segs=6) | rot(90,0,0) | move(0.125,-0.081,0.0036) | ${KAYU}`);
  L.push(`pensil_grafit = cone(0.0012,0.0002,0.004,segs=6) | rot(90,0,0) | move(0.125,-0.089,0.0036) | ${TINTA}`);
  L.push(`pensil_gelang = cyl(0.0038,0.01,segs=12,axis=y) | move(0.125,0.08,0.0036) | ${KUNING}`);
  L.push(`pensil_hapus = cyl(0.0034,0.008,segs=12,axis=y) | move(0.125,0.089,0.0036) | ${M('rubber', hex('#b0584e'), .9)}`);
  return L;
}

/* ---------- TAGIHAN ---------- */
function tagihan() {
  const L = [], Z = .004;
  L.push(`map = box(0.27,0.37,0.004) | bevel(vertical,0.008) | move(0,0,0.002) | ${KULIT}`);
  L.push(`map_sudut = ${multi('box(0.03,0.03,0.0012) | rot(0,0,45)', [[-.125, -.175, Z], [.125, -.175, Z], [-.125, .175, Z], [.125, .175, Z]])} | intersect(box(0.27,0.37,0.02)) | ${KUNING}`);
  L.push(`kertas = box(0.21,0.31,0.0008) | rot(0,0,-3) | move(0,0,${f(Z + .0004)}) | ${KERTAS}`);
  const K = s => `${s} | rot(0,0,-3)`, zt = Z + .001;
  L.push(`kepala = ${K(`box(0.17,0.014,0.0003) | move(0,-0.125,${zt})`)} | add(${K(`box(0.09,0.004,0.0003) | move(-0.04,-0.105,${zt})`)}) | ${TINTA}`);
  L.push(`garis = ${K(multi('box(0.18,0.0006,0.0003)', deret(-.08, .08, 11).map(y => [0, y, zt])))} | add(${K(multi('box(0.0006,0.16,0.0003)', [[-.06, 0, zt], [.04, 0, zt]]))}) | ${M('paint', [.25, .3, .45], .9)}`);
  L.push(`teks = ${K(gabung(deret(-.072, .056, 9).flatMap((y, i) => [`box(${f(.05 + .01 * ((i * 5) % 4))},0.003,0.0003) | move(${f(-.01 + .005 * ((i * 5) % 4) - .02)},${f(y)},${zt})`, `box(0.025,0.003,0.0003) | move(0.065,${f(y)},${zt})`])))} | ${TINTA}`);
  L.push(`total = ${K(`box(0.07,0.02,0.0003) | cut(box(0.064,0.014,0.01)) | move(0.055,0.105,${zt})`)} | add(${K(`box(0.04,0.006,0.0003) | move(0.055,0.105,${zt})`)}) | ${TINTA}`);
  L.push(`cap = ${K(`cyl(0.026,0.0003,segs=32) | cut(cyl(0.022,0.01,segs=32)) | add(cyl(0.016,0.0003,segs=24) | cut(cyl(0.0145,0.01,segs=24))) | add(box(0.03,0.004,0.0003) | rot(0,0,20)) | move(-0.05,0.11,${zt})`)} | ${MERAH}`);
  // pena celup + botol tinta
  L.push(`pena = cone(0.004,0.0025,0.15,segs=10) | rot(90,0,25) | move(0.16,0.02,0.006) | ${KAYU}`);
  L.push(`pena_mata = cone(0.003,0.0004,0.03,segs=6) | scale(1,1,0.4) | rot(90,0,25) | move(${f(.16 + Math.sin(25 * Math.PI / 180) * .09)},${f(.02 - Math.cos(25 * Math.PI / 180) * .09)},0.006) | ${KUNING}`);
  L.push(`tinta_botol = box(0.045,0.045,0.04) | bevel(vertical,0.008) | move(0.17,-0.14,0.02) | add(cyl(0.012,0.012,segs=16) | move(0.17,-0.14,0.046)) | ${M('glass', [.05, .06, .1], .1, .2)}`);
  L.push(`tinta_tutup = cyl(0.014,0.008,segs=16) | move(0.17,-0.14,0.056) | ${HITAM}`);
  return L;
}

/* ---------- JERIKEN 20 L ---------- */
function jeriken() {
  const L = [], W = .345, Dp = .165, Hh = .40, CAT = M('olive', hex('#4d5638').map(v => v ** 1.3), .6, .3);
  L.push(`badan = box(${W},${Dp},${Hh}) | bevel(vertical,0.03) | move(0,0,${Hh / 2}) | ${CAT}`);
  L.push(`bahu = ${sirip([[-W / 2 + .0, Hh], [-W / 2 + .03, Hh + .05], [.02, Hh + .065], [W / 2 - .09, Hh + .05], [W / 2 - .01, Hh]].map(([x, z]) => [x, z]), Dp - .02)} | rot(0,0,90) | ${CAT}`);
  // rusuk X + bingkai tekan di dua sisi lebar + sambungan las keliling
  [-1, 1].forEach((s, i) => { const y = s * (Dp / 2 + .001);
    L.push(`rusuk${i} = ${gabung([32, -32].map(a => `box(0.36,0.008,0.022) | rot(0,${a},0) | move(0,${f(y)},${f(Hh * .5)})`))} | intersect(box(${W - .07},0.4,${Hh - .08}) | move(0,0,${Hh / 2})) | add(box(${W - .05},0.008,${Hh - .06}) | cut(box(${W - .08},0.1,${Hh - .09})) | move(0,${f(y)},${Hh / 2})) | ${CAT}`); });
  L.push(`las = box(${W + .012},0.008,${Hh - .04}) | bevel(vertical,0.003) | move(0,0,${Hh / 2}) | add(box(${W - .05},0.008,0.012) | move(0,0,0.004)) | ${CAT}`);
  // 3 pegangan + corong + tutup tuas
  L.push(`pegangan = ${gabung([-.05, 0, .05].map(y => pt([[-.135, y, Hh + .03], [-.12, y, Hh + .085], [.02, y, Hh + .095], [.05, y, Hh + .066]], .011)))} | ${CAT}`);
  L.push(`corong = cyl(0.026,0.05,segs=20) | rot(0,-28,0) | move(${f(W / 2 - .055)},0,${f(Hh + .055)}) | ${CAT}`);
  L.push(`tutup = cyl(0.031,0.014,segs=20) | rot(0,-28,0) | move(${f(W / 2 - .042)},0,${f(Hh + .08)}) | add(box(0.075,0.022,0.008) | rot(0,-28,0) | move(${f(W / 2 - .05)},0,${f(Hh + .094)})) | add(cyl(0.006,0.05,segs=8,axis=y) | move(${f(W / 2 - .085)},0,${f(Hh + .072)})) | ${BAJA}`);
  L.push(`pin = cyl(0.004,0.03,segs=8,axis=y) | move(${f(W / 2 - .012)},0,${f(Hh + .098)}) | ${PERAK}`);
  return L;
}

/* ---------- KOTAK KOREK API ---------- */
function korekApi() {
  const L = [], W = .053, Dp = .036, Hh = .016, t = .0008, G = .018;   // G = laci tertarik keluar ke -y
  L.push(`selongsong = box(${W},${Dp},${Hh}) | cut(box(${W - 2 * t},${Dp + .01},${Hh - 2 * t})) | rot(0,0,90) | move(0,0,${Hh / 2}) | ${M('paint', hex('#c9a228'), .7)}`);
  L.push(`selongsong_pita = box(${f(Dp * .5)},${f(W * .7)},0.0002) | move(0,0,${f(Hh + .0001)}) | ${MERAH}`);
  L.push(`selongsong_gesek = ${multi(`box(0.0003,${f(W - .004)},${f(Hh - .004)})`, [[-Dp / 2 - .0001, 0, Hh / 2], [Dp / 2 + .0001, 0, Hh / 2]])} | ${M('black', [.06, .035, .03], .95)}`);
  const lw = Dp - 2 * t - .0006, lh = Hh - 2 * t - .0006;
  L.push(`r_laci_baki = box(${f(lw)},${f(W - .001)},${f(lh)}) | cut(box(${f(lw - .0012)},${f(W - .0022)},${f(lh)}) | move(0,0,0.0008)) | move(0,${f(-G)},${Hh / 2}) | ${M('paint', [.55, .5, .4], .9)}`);
  const r = rng(7), bt = []; for (let i = 0; i < 14; i++) bt.push([(-.5 + (i % 7 + .5) / 7) * (lw - .004), -G + (r() - .5) * .002, t + .0022 + Math.floor(i / 7) * .0026]);
  L.push(`r_laci_batang = ${multi(`box(0.0021,${f(W - .01)},0.0021)`, bt)} | ${M('wood', hex('#d8c08a'), .85)}`);
  L.push(`r_laci_kepala = ${multi('sphere(1,segs=10) | scale(0.0019,0.0026,0.0019)', bt.map(([x, y, z]) => [x, y - (W - .01) / 2, z]))} | ${MERAH}`);
  L.push(`batang_luar = box(0.0021,0.045,0.0021) | rot(0,0,38) | move(0.05,-0.01,0.00105) | ${M('wood', hex('#d8c08a'), .85)}`);
  L.push(`batang_luar_kepala = sphere(1,segs=10) | scale(0.0019,0.0026,0.0019) | rot(0,0,38) | move(${f(.05 + Math.sin(38 * Math.PI / 180) * .0225)},${f(-.01 - Math.cos(38 * Math.PI / 180) * .0225)},0.00105) | ${MERAH}`);
  return L;
}

/* ---------- TIANG BENDERA ---------- */
function tiangBendera() {
  const L = [], HT = 12, PUTIH = M('plaster', [.8, .8, .76], .6), BATU = M('stone', hex('#9a917e'), .9);
  L.push(`umpak = box(1.6,1.6,0.35) | move(0,0,0.175) | add(box(1.1,1.1,0.35) | bevel(vertical,0.05) | move(0,0,0.525)) | add(cyl(0.3,0.3,segs=20) | move(0,0,0.85)) | ${BATU}`);
  L.push(`tiang = cone(0.11,0.055,${HT},segs=20) | move(0,0,${f(1 + HT / 2)}) | ${PUTIH}`);
  L.push(`tiang_gelang = ${multi('torus(0.115,0.02,segs=20)', [[0, 0, 1.05], [0, 0, 2.4]])} | add(torus(0.07,0.015,segs=16) | move(0,0,${f(HT + .6)})) | ${KUNING}`);
  L.push(`tiang_bola = sphere(0.11,segs=16) | move(0,0,${f(HT + 1.1)}) | add(cyl(0.09,0.05,segs=16) | move(0,0,${f(HT + .98)})) | ${KUNING}`);
  L.push(`tali = ${tb([.1, 0, 2.2], [.085, 0, HT + .8], .008)} | add(${tb([-.1, 0, 2.2], [-.085, 0, HT + .8], .008)}) | ${M('canvas', [.7, .66, .52], .9)}`);
  L.push(`tambat = box(0.3,0.04,0.05) | move(0,0,2.2) | ${BAJA}`);
  L.push(`katrol = cyl(0.05,0.03,segs=12,axis=y) | move(0.08,0,${f(HT + .82)}) | ${BAJA}`);
  // bendera merah polos 3,6 × 2,4 m bergelombang
  const FW = 3.6, n = 32, a = k => .11 * k * Math.sin(k * 9.5), tebal = .012;
  const atas = deret(0, 1, n).map(k => [.1 + k * FW, a(k) + tebal / 2]), bawah = deret(0, 1, n).map(k => [.1 + k * FW, a(k) - tebal / 2]).reverse();
  L.push(`r_bendera_kain = ${pelat(atas.concat(bawah), HT - 1.75, HT + .65)} | ${M('canvas', hex('#b3221a'), .85)}`);
  L.push(`r_bendera_kelim = box(0.05,0.02,2.42) | move(0.1,0,${f(HT - .55)}) | ${M('canvas', [.75, .72, .62], .9)}`);
  return L;
}

/* ---------- RANGKA SAYAP KAYU ---------- */
function rangkaSayap() {
  const L = [], SP = 5, C = 1.25, TK = .14, Z0 = .95, LE = -C * .35, PINUS = M('wood', hex('#c4a06a'), .8), KAIN = M('canvas', [.6, .66, .74], .9), KAINB = M('canvas', [.22, .3, .5], .9);
  const xs = deret(0, SP, 13), prof = foil(C, TK).map(([cx, cy]) => [LE + cx, Z0 + cy]);
  const lub = [[.16, .16, .07], [.36, .2, .09], [.58, .16, .07]].map(([k, w, h]) => `box(0.2,${f(w * C)},${f(h * C * 1.0)}) | bevel(vertical,0.01) | move(0,${f(LE + k * C)},${Z0})`);
  L.push(`rusuk = ${gabung(xs.map(x => `${sirip(prof, .012)} | cut(${gabung(lub)}) | move(${f(x)},0,0)`))} | ${PINUS}`);
  L.push(`spar = box(${SP + .1},0.03,${f(TK * C * .82)}) | move(${SP / 2},${f(LE + .28 * C)},${Z0}) | add(box(${SP + .1},0.025,${f(TK * C * .5)}) | move(${SP / 2},${f(LE + .68 * C)},${Z0})) | ${PINUS}`);
  L.push(`tepi = ${tb([-.05, LE + .012, Z0], [SP + .05, LE + .012, Z0], .014)} | add(box(${SP + .1},0.04,0.008) | move(${SP / 2},${f(LE + C - .02)},${Z0})) | add(box(0.03,${f(C * .96)},0.02) | move(${f(SP + .02)},${f(LE + C / 2)},${Z0})) | ${PINUS}`);
  L.push(`kawat = ${gabung(xs.slice(0, -1).filter((_, i) => i < 8).map((x, i) => { const y1 = LE + .28 * C + .02, y2 = LE + .68 * C - .02, x2 = xs[i + 1]; return i % 2 ? tb([x, y1, Z0], [x2, y2, Z0], .003) : tb([x, y2, Z0], [x2, y1, Z0], .003); }))} | ${BAJA}`);
  L.push(`paku = ${multi('cyl(0.006,0.004,segs=8)', xs.flatMap(x => [[x, LE + .28 * C, Z0 + TK * C * .43], [x, LE + .68 * C, Z0 + TK * C * .27]]))} | ${BAJA}`);
  // ujung luar berlapis kain kotak-kotak (seprai) + kotak-kotak gelap
  const xk = xs[8], kulitS = d => sayap([[xk, C + d, LE - d / 2, Z0, TK * 1.04], [SP + .03, C + d, LE - d / 2, Z0, TK * 1.04]], 24);
  L.push(`kain = ${kulitS(.012)} | ${KAIN}`);
  L.push(`kain_kotak = ${kulitS(.016)} | intersect(${gabung(deret(xk + .09, SP - .08, 6).map(x => `box(0.09,3,1) | move(${f(x)},0,${Z0})`))}) | intersect(${gabung(deret(LE + .08, LE + C - .1, 6).map(y => `box(9,0.1,1) | move(0,${f(y)},${Z0})`))}) | ${KAINB}`);
  // 2 kuda-kuda + botol lem + gergaji kecil
  [.9, 3.3].forEach((x, i) => L.push(`kuda${i} = box(0.07,1.5,0.06) | move(${x},${f(LE + C / 2)},${f(Z0 - TK * C / 2 - .045)}) | add(${gabung([-1, 1].flatMap(sy => [-1, 1].map(sx => tb([x + sx * .02, LE + C / 2 + sy * .6, Z0 - TK * C / 2 - .07], [x + sx * .3, LE + C / 2 + sy * .68, 0], .025))))}) | add(${gabung([-1, 1].map(sy => tb([x - .2, LE + C / 2 + sy * .655, .32], [x + .2, LE + C / 2 + sy * .655, .32], .018)))}) | ${KAYU}`));
  L.push(`lem = cyl(0.045,0.1,segs=14) | move(4.3,${f(LE + C + .35)},0.05) | ${M('zinc', [.4, .41, .42], .5, .6)}`);
  L.push(`kuas = cyl(0.008,0.16,segs=8) | rot(0,25,0) | move(4.32,${f(LE + C + .35)},0.15) | ${KAYU}`);
  return L;
}

/* ---------- ANJING JAGA ---------- */
function anjingJaga() {
  const L = [], COKL = M('paint', hex('#a5763f'), .95), GELAP = M('black', [.03, .028, .026], .9), KREM = M('paint', hex('#c9a878'), .95), MATA = M('glass', [.05, .03, .02], .1, .2), KALUNG = M('leather', hex('#5a2f1c'), .7);
  const ZT = .5;
  const TS = [[0, .02, .03, 0, .02], [.035, .075, .1, 0, .0], [.12, .112, .152, 0, -.015], [.32, .125, .168, 0, -.022], [.62, .11, .135, 0, .005], [.85, .1, .12, 0, .012], [.96, .07, .085, 0, .018], [1, .02, .03, 0, .02]];
  L.push(`badan = ${ruas([0, -.33, ZT + .01], [0, .42, ZT], TS, 18, 32)} | ${COKL}`);
  L.push(`pelana = ${ruas([0, -.33, ZT + .01], [0, .42, ZT], TS.map(([k, rx, ry, ox, oy]) => [k, rx + .006, ry + .006, ox, oy]), 18, 32)} | cut(box(1,2,1) | move(0,0,${f(ZT - .45)})) | cut(box(1,0.24,1) | move(0,-0.33,${ZT})) | ${GELAP}`);
  // kaki depan (bahu → siku → pergelangan → telapak) dan belakang (pinggul → lutut → sendi tumit → telapak)
  [-1, 1].forEach((s, i) => { const x = s * .085;
    L.push(`kaki_d${i} = ${ruas([x, -.22, ZT - .02], [x, -.2, .27], [[0, .052, .075], [1, .034, .042]], 12, 10)} | add(${ruas([x, -.2, .28], [x, -.215, .05], [[0, .033, .04], [.8, .025, .028], [1, .026, .03]], 12, 10)}) | add(sphere(1,segs=12) | scale(0.03,0.045,0.022) | move(${f(x)},-0.238,0.022)) | ${KREM}`);
    const xh = s * .092;
    L.push(`kaki_b${i} = ${ruas([xh * .9, .33, ZT - .01], [xh, .27, .27], [[0, .06, .095], [1, .034, .04]], 12, 10)} | add(${ruas([xh, .27, .28], [xh, .405, .15], [[0, .034, .038], [1, .022, .024]], 12, 10)}) | add(${ruas([xh, .405, .155], [xh, .375, .04], [[0, .022, .024], [1, .02, .021]], 12, 10)}) | add(sphere(1,segs=12) | scale(0.03,0.045,0.022) | move(${f(xh)},0.355,0.022)) | ${COKL}`); });
  // leher + kepala + moncong + telinga + mata = part r_kepala
  L.push(`r_kepala_leher = ${ruas([0, -.2, ZT + .03], [0, -.44, .765], [[0, .085, .125], [.35, .08, .11], [.7, .064, .08], [1, .056, .066]], 14, 16)} | ${COKL}`);
  L.push(`r_kepala_tengkorak = sphere(1,segs=20) | scale(0.064,0.085,0.066) | move(0,-0.475,0.795) | ${COKL}`);
  L.push(`r_kepala_moncong = ${ruas([0, -.52, .782], [0, -.675, .752], [[0, .042, .044], [.5, .031, .033], [1, .023, .024]], 12, 10)} | add(${ruas([0, -.5, .752], [0, -.655, .73], [[0, .03, .018], [1, .018, .012]], 10, 8)}) | ${GELAP}`);
  L.push(`r_kepala_hidung = sphere(1,segs=10) | scale(0.016,0.014,0.013) | move(0,-0.682,0.756) | ${M('black', [.01, .01, .01], .3, .2)}`);
  L.push(`r_kepala_telinga = ${gabung([-1, 1].map(s => `cone(0.034,0.004,0.1,segs=8) | scale(1,0.35,1) | rot(-8,${s * 10},0) | move(${f(s * .042)},-0.445,0.895)`))} | ${GELAP}`);
  L.push(`r_kepala_mata = ${multi('sphere(0.0085,segs=8)', [[-.036, -.535, .812], [.036, -.535, .812]])} | ${MATA}`);
  L.push(`r_kepala_kalung = torus(0.076,0.011,segs=20) | scale(1,1,1.25) | rot(42,0,0) | move(0,-0.36,0.68) | ${KALUNG}`);
  L.push(`r_kepala_gesper = box(0.03,0.012,0.03) | rot(42,0,0) | move(0,-0.415,0.615) | ${KUNING}`);
  // ekor menjuntai = part r_ekor
  L.push(`r_ekor_bulu = ${sapu([[0, .4, ZT + .02], [0, .47, .42], [0, .54, .28], [0, .6, .15], [0, .66, .1]], .034, .04, .3)} | ${GELAP}`);
  return L;
}

export const BENDA2 = { 'barang-medali-salib-hitam': () => medali('hitam'), 'barang-medali-salib-perak': () => medali('perak'), 'barang-lembar-tts': lembarTts, 'barang-tagihan': tagihan,
  'barang-jeriken': jeriken, 'barang-korek-api': korekApi, 'tiang-bendera': tiangBendera, 'barang-rangka-sayap': rangkaSayap, 'anjing-jaga': anjingJaga };
if (import.meta.url === `file://${process.argv[1]}`) {
  fs.mkdirSync(OUT, { recursive: true }); const only = process.argv.slice(2);
  for (const [k, fn] of Object.entries(BENDA2)) if (!only.length || only.includes(k))
    fs.writeFileSync(`${OUT}/${k}.forma`, `# Kit benda 029–038 YT-Perang — "${k}" (dibuat oleh tools/forma/kit-benda2.mjs; edit generatornya, bukan file ini)\n# forma: no-strict\n` + fn().join('\n') + '\n');
  console.log('✔', Object.keys(BENDA2).length, 'aset →', OUT);
}
