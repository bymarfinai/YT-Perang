// Kit lingkungan (P7) seri Opa Jenderal (Forma) — bangunan & struktur keras untuk adegan lingkungan; ukuran 1:1 (meter),
// TANPA lambang/nomor/merek/huruf. Frame Forma: x = lebar, y = panjang (DEPAN di -y), z = atas; engine: (x, z, -y).
// Medan, vegetasi, air, api, langit = prosedural di engine (motion/kit/lingkungan.js), bukan di sini.
//   kincir-angin (006): r_roda_* (roda angin 18 bilah, berputar di sumbu y Forma = z engine; poros KINCIR_POROS)
//   rumah-ladang (006) · menara-kontrol (010) · hangar (010) · dermaga-kayu (018)
// Pakai: node tools/forma/kit-lingkungan.mjs [kunci…] → assets/forma/src/<kunci>.forma, lalu FORMA=… node tools/forma-build.mjs <kunci>
import fs from 'node:fs';
import { f, M, hex, pts2, multi } from './kit-kendaraan.mjs';
const OUT = 'assets/forma/src';

const PT = (x, y, z) => `(${f(x)},${f(y)},${f(z)})`;
const pl = a => `[${a.map(p => PT(...p)).join(',')}]`;
const deret = (a, b, n) => Array.from({length: n}, (_, i) => n > 1 ? a + (b - a) * i / (n - 1) : (a + b) / 2);
const batang = (a, b, r, segs = 8) => `tube(${pl([a, b])}, r=${f(r)})`;
const banyak = (L, pre, arr, MAT) => arr.forEach((s, i) => L.push(`${pre}${i} = ${s} | ${MAT}`));
// warna ditulis sesuai warna asli → diredam (pangkat 1,8) supaya tidak jadi putih di bawah matahari seri (catatan P5/P6)
const mt = (n, h, r = .8, m = 0) => M(n, hex(h).map(v => Math.pow(v, 1.8)), r, m);
const KACA = M('glass', [.1, .13, .16], .05, .3);
// papan berlapis (weatherboard): lis mendatar tipis di dinding rata x = ±xs (y0..y1) atau y = ±ys (x0..x1)
const lisX = (xs, y0, y1, zs, t = .025) => multi(`box(${f(t)},${f(y1 - y0)},0.03)`, zs.flatMap(z => [[xs, (y0 + y1) / 2, z], [-xs, (y0 + y1) / 2, z]]));
const lisY = (ys, x0, x1, zs, t = .025) => multi(`box(${f(x1 - x0)},${f(t)},0.03)`, zs.flatMap(z => [[(x0 + x1) / 2, ys, z], [(x0 + x1) / 2, -ys, z]]));

/* ---------- KINCIR ANGIN POMPA AIR (gaya Australia 1930-an) — 006 ----------
   Menara baja 4 kaki 9 m (meruncing 2,6 → 0,7 m), 6 tingkat palang datar + 48 palang silang, tangga 28 anak tangga, panggung atas + 8 tiang pagar.
   Kepala: kotak roda gigi, roda angin Ø 3,6 m = 18 bilah melengkung + 2 lingkar + 6 jari + naf (r_roda), ekor sirip berbingkai + 2 penopang,
   batang pompa, badan pompa + pipa ke tangki bundar bergelombang (12 lingkar) di panggung kayu 4 tiang, palung minum hewan. */
export const KINCIR_POROS = { roda: [0, 9.75, .85] };
function kincirAngin() {
  const L = [], BAJA = mt('iron', '#6e6a62', .55, .45), GALV = mt('zinc', '#9a9c96', .45, .5), BILAH = mt('zinc', '#a8aaa2', .4, .45),
    KAYU = mt('wood', '#6a5440', .85), SENG = mt('zinc', '#8e928c', .5, .45), BETON = mt('concrete', '#9c968a', .9), AIR = mt('paint', '#3a4a4e', .15);
  const H = 9, lv = 6, S = [[-1, -1], [1, -1], [1, 1], [-1, 1]], c = (k, [sx, sy]) => { const a = 1.3 - .95 * k / lv; return [sx * a, sy * a, H * k / lv]; }, tb = [];
  S.forEach(s => tb.push(batang(c(0, s), c(lv, s), .05)));
  for (let k = 1; k <= lv; k++) for (let j = 0; j < 4; j++) tb.push(batang(c(k, S[j]), c(k, S[(j + 1) % 4]), .025));
  for (let k = 0; k < lv; k++) for (let j = 0; j < 4; j++) { tb.push(batang(c(k, S[j]), c(k + 1, S[(j + 1) % 4]), .012)); tb.push(batang(c(k + 1, S[j]), c(k, S[(j + 1) % 4]), .012)); }
  banyak(L, 'menara', tb, BAJA);
  L.push(`kaki = ${multi('box(0.5,0.5,0.4)', S.map(([sx, sy]) => [sx * 1.3, sy * 1.3, .1]))} | ${BETON}`);
  // tangga di sisi -y: 2 rel + 28 anak tangga mengikuti kemiringan muka
  const tg = k => { const a = 1.3 - .95 * k, y = -(a + .08); return y; };
  L.push(`tangga_rel = ${batang([-.2, tg(0), 0], [-.2, tg(1), H], .018)} | add(${batang([.2, tg(0), 0], [.2, tg(1), H], .018)}) | ${GALV}`);
  L.push(`tangga_anak = ${multi('cyl(0.012,0.4,segs=6,axis=x)', deret(.35, H - .2, 28).map(z => [0, tg(z / H), z]))} | ${GALV}`);
  // panggung atas + pagar
  L.push(`panggung = box(1.7,1.7,0.05) | cut(box(0.5,0.5,0.2)) | move(0,0,${f(H)}) | ${KAYU}`);
  L.push(`pagar = ${multi('cyl(0.015,0.75,segs=6)', [[-.8, -.8], [0, -.8], [.8, -.8], [.8, 0], [.8, .8], [0, .8], [-.8, .8], [-.8, 0]].map(([x, y]) => [x, y, H + .4]))} | add(box(1.62,1.62,0.03) | cut(box(1.58,1.58,0.1)) | move(0,0,${f(H + .76)})) | ${GALV}`);
  // kepala: meja putar + kotak roda gigi + poros
  const zc = H + .75, yw = -.85;
  L.push(`mejaputar = cyl(0.3,0.15,segs=24) | move(0,0,${f(H + .12)}) | ${BAJA}`);
  L.push(`kotakgigi = box(0.46,1.0,0.5) | bevel(all,0.06) | move(0,-0.1,${f(zc)}) | add(cyl(0.25,0.08,segs=20) | move(0,-0.1,${f(zc + .28)})) | ${GALV}`);
  L.push(`poros = cyl(0.05,0.5,segs=12,axis=y) | move(0,-0.7,${f(zc)}) | ${BAJA}`);
  // roda angin (r_roda): 18 bilah, 2 lingkar, 6 jari, naf
  const R0 = .75, R1 = 1.8, Rm = (R0 + R1) / 2, bl = [];
  for (let i = 0; i < 18; i++) { const a = i * 20; bl.push(`box(0.42,0.012,${f(R1 - R0)}) | bevel(vertical,0.05) | rot(0,0,28) | rot(0,${f(90 - a)},0) | move${PT(Rm * Math.cos(a * Math.PI / 180), yw, zc + Rm * Math.sin(a * Math.PI / 180))}`); }
  for (let k = 0; k < 18; k += 6) L.push(`r_roda_bilah${k / 6} = ${bl.slice(k, k + 6).join(' | add(') + ')'.repeat(5)} | ${BILAH}`);
  L.push(`r_roda_lingkar = torus(${f(R0)},0.025,segs=48) | add(torus(${f(R1)},0.03,segs=64)) | add(torus(${f(R1 - .35)},0.018,segs=64)) | rot(90,0,0) | move(0,${f(yw + .02)},${f(zc)}) | ${BAJA}`);
  L.push(`r_roda_jari = ${[0, 60, 120, 180, 240, 300].map(a => `box(0.04,0.04,${f(R1)}) | rot(0,${f(90 - a)},0) | move${PT(R1 / 2 * Math.cos(a * Math.PI / 180), yw + .03, zc + R1 / 2 * Math.sin(a * Math.PI / 180))}`).join(' | add(') + ')'.repeat(5)} | ${BAJA}`);
  L.push(`r_roda_naf = cyl(0.16,0.3,segs=20,axis=y) | move(0,${f(yw)},${f(zc)}) | add(cone(0.16,0.04,0.18,segs=20) | rot(90,0,0) | move(0,${f(yw - .24)},${f(zc)})) | ${GALV}`);
  // ekor sirip: lengan + bilah berbingkai + 2 penopang
  L.push(`ekor_lengan = ${batang([0, .3, zc], [0, 2.9, zc + .1], .04)} | add(${batang([0, .3, zc - .2], [0, 2.0, zc + .05], .02)}) | add(${batang([0, .3, zc + .2], [0, 2.0, zc + .15], .02)}) | ${BAJA}`);
  L.push(`ekor_sirip = box(0.02,1.7,1.05) | move(0,3.55,${f(zc + .15)}) | ${SENG}`);
  L.push(`ekor_bingkai = box(0.04,1.74,1.09) | cut(box(0.1,1.64,0.99)) | add(box(0.04,0.04,1.05) | move(0,0,0)) | add(box(0.04,1.7,0.04)) | move(0,3.55,${f(zc + .15)}) | ${BAJA}`);
  // batang pompa + badan pompa + pipa ke tangki
  L.push(`batangpompa = cyl(0.025,${f(H - .3)},segs=8) | move(0,0,${f((H - .3) / 2 + .3)}) | ${GALV}`);
  L.push(`badanpompa = cyl(0.12,1.0,segs=16) | move(0,0,0.5) | add(cyl(0.16,0.08,segs=16) | move(0,0,1.0)) | ${BAJA}`);
  L.push(`pipa = ${batang([.1, 0, .7], [3.5, .5, .7], .04)} | add(${batang([3.5, .5, .7], [3.5, .5, 3.6], .04)}) | add(${batang([3.5, .5, 3.6], [3.9, .5, 3.6], .04)}) | ${GALV}`);
  // tangki air bundar di panggung kayu
  const tx = 5, ty = .5, tz = 1.6;
  L.push(`tiangtangki = ${multi('box(0.2,0.2,1.6)', [[-1.1, -1.1], [1.1, -1.1], [1.1, 1.1], [-1.1, 1.1]].map(([x, y]) => [tx + x, ty + y, .8]))} | add(${multi('box(2.6,0.15,0.2)', [[tx, ty - 1.1, tz - .1], [tx, ty + 1.1, tz - .1]])}) | add(${multi('box(0.15,2.6,0.2)', [[tx - 1.1, ty, tz - .1], [tx + 1.1, ty, tz - .1]])}) | add(box(2.8,2.8,0.08) | move(${tx},${ty},${tz})) | ${KAYU}`);
  L.push(`tangki = cyl(1.4,1.8,segs=40) | move(${tx},${ty},${f(tz + .94)}) | add(cone(1.45,0.2,0.4,segs=40) | move(${tx},${ty},${f(tz + 2.04)})) | ${SENG}`);
  L.push(`tangki_gelombang = ${multi('torus(1.405,0.022,segs=40)', deret(tz + .15, tz + 1.75, 12).map(z => [tx, ty, z]))} | ${SENG}`);
  // palung minum hewan
  L.push(`palung = box(3.2,0.7,0.5) | cut(box(3.1,0.6,0.5) | move(0,0,0.08)) | move(-2.8,1.4,0.25) | ${SENG}`);
  L.push(`palung_air = box(3.08,0.58,0.02) | move(-2.8,1.4,0.4) | ${AIR}`);
  L.push(`palung_kaki = ${multi('box(0.1,0.7,0.12)', deret(-4.2, -1.4, 4).map(x => [x, 1.4, .04]))} | ${KAYU}`);
  return L;
}

/* ---------- RUMAH LADANG (wisma 1930-an) — 006 ----------
   Badan 12 × 9 m, dinding papan berlapis (14 lis per sisi), atap perisai seng (ribs 2 × 40 + 2 × 30 terpangkas di jurai), beranda keliling 3 sisi
   (atap miring seng + 14 tiang kayu + 13 ventilasi pagar), 8 jendela sorong berbingkai + palang (2 daun), pintu depan + 3 anak tangga,
   cerobong bata berkepala, tangki air hujan bergelombang (10 lingkar), talang + pipa turun. */
function rumahLadang() {
  const L = [], DIND = mt('siding', '#c8b89a', .8), LIS = mt('trim', '#b8a888', .8), ATAP = mt('zinc', '#8a8e88', .55, .45), RIB = mt('zinc', '#7c807a', .55, .45),
    KAYU = mt('wood', '#5e4a38', .85), LANTAI = mt('planks', '#7a644a', .85), BATA = mt('brick', '#8a4a36', .9), PINTU = mt('paint', '#4e5a4a', .6), BINGKAI = mt('trim', '#e2dccc', .6);
  const X = 6, Y = 4.5, Hd = 3.2, z0 = .6;
  L.push(`fondasi = box(${2 * X + .1},${2 * Y + .1},${z0}) | move(0,0,${f(z0 / 2)}) | ${KAYU}`);
  L.push(`dinding = box(${2 * X},${2 * Y},${Hd}) | move(0,0,${f(z0 + Hd / 2)}) | ${DIND}`);
  const zs = deret(z0 + .2, z0 + Hd - .1, 14);
  L.push(`lis = ${lisX(X + .012, -Y, Y, zs)} | add(${lisY(Y + .012, -X, X, zs)}) | ${LIS}`);
  // atap perisai: gable-x ∩ gable-y
  const zt = z0 + Hd, ov = .4, hR = 2.6, A = X + ov, B = Y + ov;
  const hip = (a, b, h, dz = 0) => `extrude2d(${pts2([[-a, 0], [a, 0], [0, h]])}, z0=${f(-b)}, z1=${f(b)}) | rot(90,0,0) | intersect(extrude2d(${pts2([[-b, 0], [b, 0], [0, h * b / a * a / b]])}, z0=${f(-a)}, z1=${f(a)}) | rot(90,0,90)) | move(0,0,${f(zt + dz)})`;
  L.push(`atap = extrude2d(${pts2([[-A, 0], [A, 0], [A - B, hR], [-(A - B), hR]])}, z0=${f(-B)}, z1=${f(B)}) | rot(90,0,0) | intersect(extrude2d(${pts2([[-B, 0], [B, 0], [0, hR]])}, z0=${f(-A - 1)}, z1=${f(A + 1)}) | rot(90,0,90)) | move(0,0,${f(zt)}) | ${ATAP}`);
  const sl = Math.atan2(hR, B) * 180 / Math.PI, sx = Math.atan2(hR, B) * 180 / Math.PI;
  const kulit = `extrude2d(${pts2([[-A - .05, -.05], [A + .05, -.05], [A - B, hR + .06], [-(A - B), hR + .06]])}, z0=${f(-B - .05)}, z1=${f(B + .05)}) | rot(90,0,0) | intersect(extrude2d(${pts2([[-B - .05, -.05], [B + .05, -.05], [0, hR + .06]])}, z0=${f(-A - 1)}, z1=${f(A + 1)}) | rot(90,0,90)) | move(0,0,${f(zt)})`;
  L.push(`atap_rib = ${multi(`box(0.05,${f(Math.hypot(B, hR) + .2)},0.05) | rot(${f(-sl)},0,0)`, deret(-A + .2, A - .2, 40).map(x => [x, -B / 2, zt + hR / 2 + .02]))} | add(${multi(`box(0.05,${f(Math.hypot(B, hR) + .2)},0.05) | rot(${f(sl)},0,0)`, deret(-A + .2, A - .2, 40).map(x => [x, B / 2, zt + hR / 2 + .02]))}) | add(${multi(`box(${f(Math.hypot(B, hR) + .2)},0.05,0.05) | rot(0,${f(sx)},0)`, deret(-B + .2, B - .2, 30).map(y => [A - B / 2, y, zt + hR / 2 + .02]))}) | add(${multi(`box(${f(Math.hypot(B, hR) + .2)},0.05,0.05) | rot(0,${f(-sx)},0)`, deret(-B + .2, B - .2, 30).map(y => [-(A - B / 2), y, zt + hR / 2 + .02]))}) | intersect(${kulit}) | ${RIB}`);
  L.push(`bubungan = cyl(0.08,${f(2 * (A - B) + .1)},segs=10,axis=x) | move(0,0,${f(zt + hR + .02)}) | ${RIB}`);
  // beranda: depan (-y) + 2 sisi; lantai papan, atap miring, 14 tiang, pagar
  const vb = 2.4, zv = z0 + Hd - .25;
  L.push(`beranda_lantai = box(${f(2 * X + 2 * vb)},${f(vb)},0.12) | move(0,${f(-Y - vb / 2)},${f(z0 - .06)}) | add(box(${vb},${2 * Y},0.12) | move(${f(X + vb / 2)},0,${f(z0 - .06)})) | add(box(${vb},${2 * Y},0.12) | move(${f(-X - vb / 2)},0,${f(z0 - .06)})) | ${LANTAI}`);
  L.push(`beranda_papan = ${multi(`box(0.012,${f(vb)},0.01)`, deret(-X - vb + .1, X + vb - .1, 70).map(x => [x, -Y - vb / 2, z0 + .005]))} | ${KAYU}`);
  const sv = Math.atan2(.7, vb) * 180 / Math.PI;
  L.push(`beranda_atap = box(${f(2 * X + 2 * vb + .3)},${f(vb + .4)},0.06) | rot(${f(sv)},0,0) | move(0,${f(-Y - vb / 2)},${f(zv)}) | add(box(${f(vb + .4)},${f(2 * Y + .2)},0.06) | rot(0,${f(sv)},0) | move(${f(X + vb / 2)},0,${f(zv)})) | add(box(${f(vb + .4)},${f(2 * Y + .2)},0.06) | rot(0,${f(-sv)},0) | move(${f(-X - vb / 2)},0,${f(zv)})) | ${ATAP}`);
  const tiang = deret(-X - vb + .15, X + vb - .15, 8).map(x => [x, -Y - vb + .15]).concat(deret(-Y + 1.2, Y - .15, 3).flatMap(y => [[X + vb - .15, y], [-X - vb + .15, y]]));
  L.push(`tiang = ${multi(`box(0.12,0.12,${f(Hd - .55)})`, tiang.map(([x, y]) => [x, y, z0 + (Hd - .55) / 2]))} | ${KAYU}`);
  L.push(`pagar_beranda = ${multi(`box(${f((2 * X + 2 * vb) / 7 - .2)},0.06,0.06)`, deret(-X - vb + .15, X + vb - .15, 8).slice(0, 7).filter((_, i) => i !== 3).map(x => [x + (2 * X + 2 * vb - .3) / 14, -Y - vb + .15, z0 + .9]))} | add(${multi('box(0.03,0.03,0.85)', deret(-X - vb + .3, X + vb - .3, 60).filter(x => Math.abs(x) > 1.2).map(x => [x, -Y - vb + .15, z0 + .45]))}) | ${KAYU}`);
  // pintu depan + 3 anak tangga
  L.push(`pintu = box(1.0,0.06,2.1) | move(0,${f(-Y - .02)},${f(z0 + 1.05)}) | ${PINTU}`);
  L.push(`pintu_bingkai = box(1.2,0.08,2.25) | cut(box(1.0,0.2,2.1) | move(0,0,-0.075)) | move(0,${f(-Y - .03)},${f(z0 + 1.12)}) | ${BINGKAI}`);
  L.push(`anaktangga = ${multi('box(1.6,0.3,0.2)', [0, 1, 2].map(k => [0, -Y - vb - .15 - k * .3, z0 - .2 - k * .2]))} | ${KAYU}`);
  // 8 jendela sorong (2 daun) berbingkai
  const jd = [[-3.4, -1], [3.4, -1], [-3.4, 1], [3.4, 1], [0, 1]].map(([x, s]) => ['y', x, s]).concat([[-2, 1], [2, 1], [-2, -1]].map(([y, s]) => ['x', y, s]));
  const jx = [], jb = [];
  jd.forEach(([ax, u, s]) => { const p = ax === 'y' ? [u, s * (Y + .01)] : [s * (X + .01), u], zc = z0 + 1.7;
    if (ax === 'y') { jx.push(`box(1.0,0.04,1.4) | move${PT(p[0], p[1], zc)}`); jb.push(`box(1.2,0.08,1.6) | cut(box(1.0,0.2,1.4)) | add(box(1.0,0.06,0.05)) | add(box(0.04,0.06,1.4)) | move${PT(p[0], p[1] + s * .02, zc)}`); }
    else { jx.push(`box(0.04,1.0,1.4) | move${PT(p[0], p[1], zc)}`); jb.push(`box(0.08,1.2,1.6) | cut(box(0.2,1.0,1.4)) | add(box(0.06,1.0,0.05)) | add(box(0.06,0.04,1.4)) | move${PT(p[0] + s * .02, p[1], zc)}`); } });
  banyak(L, 'jendela', jx, KACA); banyak(L, 'jendela_bingkai', jb, BINGKAI);
  // cerobong bata di sisi +x belakang
  L.push(`cerobong = box(0.9,0.7,${f(Hd + hR + 1.2)}) | move(${f(X + .45)},2.2,${f(z0 + (Hd + hR + 1.2) / 2 - .3)}) | add(box(1.05,0.85,0.15) | move(${f(X + .45)},2.2,${f(z0 + Hd + hR + .85)})) | ${BATA}`);
  L.push(`cerobong_lis = ${multi('box(0.92,0.72,0.012)', deret(z0 + .2, z0 + Hd + hR + .6, 26).map(z => [X + .45, 2.2, z]))} | ${mt('mortar', '#9a9286', .9)}`);
  // tangki air hujan + talang + pipa
  L.push(`tangki = cyl(1.0,2.0,segs=32) | move(${f(-X - 1.4)},3.2,1.6) | add(cone(1.05,0.15,0.3,segs=32) | move(${f(-X - 1.4)},3.2,2.75)) | ${ATAP}`);
  L.push(`tangki_gel = ${multi('torus(1.005,0.02,segs=32)', deret(.75, 2.45, 10).map(z => [-X - 1.4, 3.2, z]))} | add(box(2.3,2.3,0.6) | move(${f(-X - 1.4)},3.2,0.3)) | ${RIB}`);
  L.push(`talang = box(0.15,${f(2 * B)},0.12) | move(${f(-A + .05)},0,${f(zt - .05)}) | add(box(0.15,${f(2 * B)},0.12) | move(${f(A - .05)},0,${f(zt - .05)})) | add(${batang([-A + .05, 3.2, zt - .1], [-X - 1.4, 3.2, 2.9], .045)}) | ${RIB}`);
  return L;
}

/* ---------- MENARA KONTROL lapangan udara kayu 1940-an — 010 ----------
   2 lantai papan berlapis 5 × 5 m (lis 2 × 4 × 16), kabin kaca 4,4 × 4,4 m (4 sisi × 3 panel + tiang sudut), atap datar berkanopi,
   balkon keliling kabin (28 tiang pagar + 2 rel), tangga luar 2 bordes (2 × 10 anak tangga + rel), 8 jendela lantai bawah,
   pintu, tiang kantong angin + kerucut, lampu suar berputar, anemometer 3 mangkuk, antena. */
function menaraKontrol() {
  const L = [], DIND = mt('siding', '#c2b8a0', .85), LIS = mt('trim', '#aea48c', .85), KAYU = mt('wood', '#6a5644', .85), ATAP = mt('black', '#2e2c2a', .7),
    BINGKAI = mt('trim', '#e6e0d0', .6), BESI = mt('iron', '#4a4a48', .5, .4), KANTONG = mt('canvas', '#c86a32', .8), PINTU = mt('paint', '#4a5a48', .6), SUAR = M('skyglass', [1, .78, .35], .2);
  const X = 2.5, Hs = 3, zk = 2 * Hs + .3;
  L.push(`dasar = box(5.2,5.2,0.3) | move(0,0,0.15) | ${mt('concrete', '#9a948a', .9)}`);
  L.push(`badan = box(${2 * X},${2 * X},${2 * Hs}) | move(0,0,${f(.3 + Hs)}) | ${DIND}`);
  const zs = [...deret(.5, Hs + .2, 16), ...deret(Hs + .5, 2 * Hs + .2, 16)];
  L.push(`lis = ${lisX(X + .012, -X, X, zs)} | add(${lisY(X + .012, -X, X, zs)}) | ${LIS}`);
  L.push(`lantai2 = box(${2 * X + .3},${2 * X + .3},0.15) | move(0,0,${f(.3 + Hs)}) | ${KAYU}`);
  // 8 jendela (2 per sisi lantai 2) + 2 di lantai 1 + pintu
  const jw = [], jb = [];
  [[0, -1], [0, 1], [1, 0], [-1, 0]].forEach(([sx, sy]) => [-1.1, 1.1].forEach(u => { const x = sx ? sx * (X + .01) : u, y = sy ? sy * (X + .01) : u, zc = .3 + Hs + 1.6;
    jw.push(`box(${sx ? .04 : .9},${sx ? .9 : .04},1.1) | move${PT(x, y, zc)}`);
    jb.push(`box(${sx ? .08 : 1.05},${sx ? 1.05 : .08},1.25) | cut(box(${sx ? .2 : .9},${sx ? .9 : .2},1.1)) | add(box(${sx ? .06 : .9},${sx ? .9 : .06},0.04)) | move${PT(x + sx * .02, y + sy * .02, zc)}`); }));
  jw.push(`box(0.9,0.04,1.1) | move${PT(1.2, -X - .01, 1.9)}`); jb.push(`box(1.05,0.08,1.25) | cut(box(0.9,0.2,1.1)) | move${PT(1.2, -X - .03, 1.9)}`);
  banyak(L, 'jendela', jw, KACA); banyak(L, 'jendela_bingkai', jb, BINGKAI);
  L.push(`pintu = box(1.0,0.06,2.1) | move(-1.0,${f(-X - .02)},1.35) | ${PINTU}`);
  L.push(`pintu_bingkai = box(1.2,0.08,2.25) | cut(box(1.0,0.2,2.1) | move(0,0,-0.075)) | move(-1.0,${f(-X - .03)},1.42) | ${BINGKAI}`);
  // kabin kaca: ambang bawah + 3 panel per sisi + tiang sudut + atap kanopi
  const K = 2.2, hk = 2.2;
  L.push(`kabin_ambang = box(${2 * K},${2 * K},0.9) | move(0,0,${f(zk + .45)}) | ${DIND}`);
  L.push(`kabin_kaca = box(${2 * K - .1},${2 * K - .1},${hk}) | move(0,0,${f(zk + .9 + hk / 2)}) | ${KACA}`);
  const mul = deret(-K, K, 4);
  L.push(`kabin_tiang = ${multi(`box(0.1,0.1,${hk})`, mul.flatMap(u => [[u, -K, 0], [u, K, 0], [-K, u, 0], [K, u, 0]]).map(([x, y]) => [x, y, zk + .9 + hk / 2]))} | add(${multi(`box(${2 * K + .1},0.1,0.1)`, [[0, -K, zk + .95], [0, K, zk + .95], [0, -K, zk + .9 + hk], [0, K, zk + .9 + hk]])}) | add(${multi(`box(0.1,${2 * K + .1},0.1)`, [[-K, 0, zk + .95], [K, 0, zk + .95], [-K, 0, zk + .9 + hk], [K, 0, zk + .9 + hk]])}) | ${BINGKAI}`);
  const za = zk + .9 + hk;
  L.push(`kabin_atap = box(${2 * K + 1.2},${2 * K + 1.2},0.18) | move(0,0,${f(za + .09)}) | add(box(${2 * K + .4},${2 * K + .4},0.3) | move(0,0,${f(za + .33)})) | ${ATAP}`);
  // balkon keliling kabin
  const Bx = X + .6;
  L.push(`balkon = box(${2 * Bx},${2 * Bx},0.15) | move(0,0,${f(zk)}) | ${KAYU}`);
  const pg = deret(-Bx + .05, Bx - .05, 8), pt = pg.flatMap(u => [[u, -Bx + .05], [u, Bx - .05]]).concat(pg.slice(1, -1).flatMap(u => [[-Bx + .05, u], [Bx - .05, u]]));
  L.push(`balkon_tiang = ${multi('box(0.08,0.08,1.0)', pt.map(([x, y]) => [x, y, zk + .55]))} | add(${multi(`box(${2 * Bx},0.07,0.07)`, [[0, -Bx + .05, zk + 1.05], [0, Bx - .05, zk + 1.05], [0, -Bx + .05, zk + .55], [0, Bx - .05, zk + .55]])}) | add(${multi(`box(0.07,${2 * Bx},0.07)`, [[-Bx + .05, 0, zk + 1.05], [Bx - .05, 0, zk + 1.05], [-Bx + .05, 0, zk + .55], [Bx - .05, 0, zk + .55]])}) | ${KAYU}`);
  L.push(`balkon_siku = ${multi('box(0.1,0.6,0.1) | rot(45,0,0)', deret(-X + .4, X - .4, 4).flatMap(x => [[x, -X - .3, zk - .3], [x, X + .3, zk - .3]]).map(([x, y, z]) => [x, y, z]))} | ${KAYU}`);
  // tangga luar sisi +x: 2 bordes, 2 × 10 anak tangga + rel
  const sx = X + .55, tr = (z0, z1, y0, y1, n) => deret(0, 1, n).map(u => [sx, y0 + (y1 - y0) * u, z0 + (z1 - z0) * u]);
  const t1 = tr(.3, Hs + .3, X - .4, -X + 1.2, 10), t2 = tr(Hs + .3, zk, -X + 1.2, X - .4, 10);
  L.push(`tangga_anak = ${multi('box(0.9,0.28,0.05)', [...t1, ...t2])} | ${KAYU}`);
  L.push(`tangga_bordes = box(1.0,1.2,0.12) | move(${f(sx)},${f(-X + .7)},${f(Hs + .3)}) | add(box(1.0,1.0,0.12) | move(${f(sx)},${f(X - .2)},${f(zk)})) | ${KAYU}`);
  L.push(`tangga_rel = ${batang([sx + .45, X - .4, 1.3], [sx + .45, -X + 1.2, Hs + 1.3], .025)} | add(${batang([sx + .45, -X + 1.2, Hs + 1.3], [sx + .45, X - .4, zk + 1], .025)}) | add(${multi('box(0.04,0.04,1.0)', [...t1, ...t2].filter((_, i) => i % 3 === 0).map(([x, y, z]) => [x + .45, y, z + .5]))}) | ${KAYU}`);
  L.push(`tangga_kaki = ${multi(`box(0.12,0.12,${f(Hs)})`, [[sx + .4, -X + .2, .3 + Hs / 2], [sx + .4, -X + 1.2, .3 + Hs / 2]])} | ${KAYU}`);
  // atap: tiang kantong angin + kerucut, suar, anemometer, antena
  const zr = za + .48;
  L.push(`tiang_angin = cyl(0.04,3.0,segs=8) | move(1.6,1.6,${f(zr + 1.5)}) | add(torus(0.22,0.02,segs=16) | rot(0,90,0) | move(1.6,1.82,${f(zr + 2.9)})) | ${BESI}`);
  L.push(`kantong_angin = cone(0.22,0.09,1.3,segs=16) | rot(-90,0,0) | rot(0,0,0) | move(1.6,2.5,${f(zr + 2.85)}) | ${KANTONG}`);
  L.push(`kantong_garis = ${multi('torus(0.18,0.012,segs=16) | rot(90,0,0)', [[1.6, 2.2, zr + 2.86], [1.6, 2.6, zr + 2.85]])} | ${BINGKAI}`);
  L.push(`suar = cyl(0.22,0.35,segs=20) | move(0,0,${f(zr + .3)}) | ${SUAR}`);
  L.push(`suar_rumah = cyl(0.26,0.06,segs=20) | move(0,0,${f(zr + .1)}) | add(cone(0.26,0.06,0.2,segs=20) | move(0,0,${f(zr + .58)})) | add(${multi('box(0.03,0.03,0.35)', [0, 90, 180, 270].map(a => [.24 * Math.cos(a * Math.PI / 180), .24 * Math.sin(a * Math.PI / 180), zr + .3]))}) | ${BESI}`);
  L.push(`anemometer = cyl(0.025,1.4,segs=8) | move(-1.6,1.6,${f(zr + .7)}) | add(${multi('cyl(0.01,0.4,segs=6,axis=x)', [[-1.4, 1.6, zr + 1.4]])}) | add(${multi('cyl(0.01,0.4,segs=6,axis=y)', [[-1.6, 1.8, zr + 1.4]])}) | ${BESI}`);
  L.push(`anemo_mangkuk = ${multi('sphere(0.06,segs=10) | cut(box(0.2,0.2,0.2) | move(0.1,0,0))', [[-1.2, 1.6, zr + 1.4], [-1.6, 2.0, zr + 1.4], [-1.95, 1.4, zr + 1.4]])} | ${BESI}`);
  L.push(`antena = cyl(0.015,2.4,segs=6) | move(-1.6,-1.6,${f(zr + 1.2)}) | add(cyl(0.01,0.8,segs=6,axis=x) | move(-1.6,-1.6,${f(zr + 2.2)})) | ${BESI}`);
  return L;
}

/* ---------- HANGAR lengkung kayu 1940-an — 010 ----------
   Bentang 30 m × panjang 36 m, atap lengkung (busur) + 13 rusuk lengkung, dinding samping 4,5 m (lis papan 2 × 14), 2 × 12 jendela tinggi,
   muka depan: 6 daun pintu geser (bingkai + palang silang X), rel atas + balok kepala, jendela kipas 7 panel di tympanum, pintu orang,
   muka belakang tertutup papan, 2 ventilator bubungan, talang. */
function hangar() {
  const L = [], DIND = mt('siding', '#9e9480', .85), ATAP = mt('zinc', '#6e6e68', .6, .35), RUSUK = mt('zinc', '#5e5e58', .6, .35), KAYU = mt('wood', '#5a4836', .85),
    PINTU = mt('paint', '#6a6e5e', .7), PALANG = mt('trim', '#8a8c7c', .7), BESI = mt('iron', '#3e3e3c', .5, .4), BETON = mt('concrete', '#9a948a', .9);
  const Xw = 15, Y = 18, Hw = 4.5, Rb = 17, zc = Hw - Math.sqrt(Rb * Rb - Xw * Xw), arc = (r, n = 40) => { const a0 = Math.acos(Xw / Rb), out = []; for (let i = 0; i <= n; i++) { const a = a0 + (Math.PI - 2 * a0) * i / n; out.push([r * Math.cos(a), zc + r * Math.sin(a)]); } return out; };
  const atasZ = zc + Rb;
  L.push(`lantai = box(31,37,0.3) | move(0,0,0.15) | ${BETON}`);
  // muka pintu di +y (= arah −z di engine, menghadap apron); badan berongga supaya jet bisa keluar-masuk
  const dw = 4.6, dh = 7.0, yd = Y + .15, BUKA = `box(${f(4 * dw)},1.2,${dh}) | move(0,${Y},${f(.3 + dh / 2)})`;
  L.push(`dinding = box(${2 * Xw},${2 * Y},${Hw}) | cut(box(${f(2 * Xw - .4)},${f(2 * Y - .4)},${f(Hw + 2)})) | move(0,0,${f(.3 + Hw / 2)}) | cut(${BUKA}) | ${DIND}`);
  L.push(`lis = ${lisX(Xw + .012, -Y, Y, deret(.6, Hw + .1, 14))} | ${mt('trim', '#8e8470', .85)}`);
  // atap busur: pita lengkung diekstrusi di y
  const luar = arc(Rb + .25), dalam = arc(Rb).reverse();
  L.push(`atap = extrude2d(${pts2([...luar, ...dalam].map(([x, z]) => [x, z]))}, z0=${f(-Y - .4)}, z1=${f(Y + .4)}) | rot(90,0,0) | move(0,0,0.3) | ${ATAP}`);
  const GB = pts2([[-Xw, Hw], ...arc(Rb).map(([x, z]) => [x, z])].concat([[Xw, Hw]]));
  const GBP = pts2([[-2 * dw, Hw], [-2 * dw, dh], [2 * dw, dh], [2 * dw, Hw], ...arc(Rb)]);   // tympanum depan berlekuk pintu
  L.push(`gable = extrude2d(${GBP}, z0=${f(-Y)}, z1=${f(-Y + .25)}) | add(extrude2d(${GB}, z0=${f(Y - .25)}, z1=${f(Y)})) | rot(90,0,0) | move(0,0,0.3) | ${DIND}`);
  // 13 rusuk lengkung
  const rus = arc(Rb + .3, 36).map(([x, z]) => [x, 0, z + .3]);
  deret(-Y, Y, 13).forEach((y, i) => L.push(`rusuk${i} = tube(${pl(rus.map(([x, , z]) => [x, y, z]))}, r=0.09) | ${RUSUK}`));
  L.push(`talang = box(0.25,${f(2 * Y + .8)},0.2) | move(${f(-Xw - .1)},0,${f(Hw + .35)}) | add(box(0.25,${f(2 * Y + .8)},0.2) | move(${f(Xw + .1)},0,${f(Hw + .35)})) | ${BESI}`);
  // 2 × 12 jendela tinggi berbingkai
  [-1, 1].forEach((s, k) => { const ys = deret(-Y + 2, Y - 2, 12);
    L.push(`jendela${k} = ${multi('box(0.06,1.6,1.0)', ys.map(y => [s * (Xw + .02), y, 3.6]))} | ${KACA}`);
    L.push(`jendela_bingkai${k} = ${multi('box(0.08,1.75,0.08)', ys.flatMap(y => [[s * (Xw + .04), y, 3.06], [s * (Xw + .04), y, 4.14]]))} | add(${multi('box(0.08,0.07,1.0)', ys.flatMap(y => [[s * (Xw + .04), y - .84, 3.6], [s * (Xw + .04), y + .84, 3.6], [s * (Xw + .04), y, 3.6]]))}) | ${PALANG}`); });
  // 6 daun pintu geser di 3 rel bertingkat (r_daun0..5): daun 1–4 bisa ditumpuk ke daun 0 / 5 → bukaan 4 daun (18,4 m)
  const lapis = [.12, .26, .40, .40, .26, .12];
  deret(-2.5 * dw, 2.5 * dw, 6).forEach((x, i) => { const y = yd + lapis[i];
    L.push(`r_daun${i}_panel = box(${f(dw - .05)},0.12,${dh}) | move(${f(x)},${f(y)},${f(.3 + dh / 2)}) | ${PINTU}`);
    const dg = Math.atan2(dh - .3, dw - .3) * 180 / Math.PI, dl = Math.hypot(dw - .3, dh - .3);
    L.push(`r_daun${i}_rangka = box(${f(dw - .05)},0.06,${dh}) | cut(box(${f(dw - .35)},0.2,${f(dh - .3)})) | add(box(${f(dw - .1)},0.06,0.15) | move(0,0,0)) | add(box(${f(dl)},0.05,0.13) | rot(0,${f(-dg)},0)) | add(box(${f(dl)},0.05,0.13) | rot(0,${f(dg)},0)) | move(${f(x)},${f(y + .08)},${f(.3 + dh / 2)}) | ${PALANG}`); });
  L.push(`rel = box(${f(6 * dw + 1)},0.5,0.25) | move(0,${f(yd + .26)},${f(.3 + dh + .15)}) | add(box(${f(6 * dw + 1)},0.45,0.08) | move(0,${f(yd + .26)},0.34)) | ${BESI}`);
  L.push(`balok_kepala = box(${2 * Xw},0.4,0.8) | move(0,${f(Y + .15)},${f(.3 + dh + .65)}) | ${KAYU}`);
  // jendela kipas 7 panel di tympanum depan
  const zf = .3 + dh + 1.1, fw = 2.3;
  L.push(`kipas = ${multi(`box(${f(fw - .1)},0.08,2.0)`, deret(-3 * fw, 3 * fw, 7).map(x => [x, Y + .05, zf + 1.0 + (1 - Math.abs(x) / (3.6 * fw)) * 1.2]))} | ${KACA}`);
  L.push(`kipas_bingkai = ${multi(`box(${f(fw)},0.1,2.15) | cut(box(${f(fw - .15)},0.3,2.0))`, deret(-3 * fw, 3 * fw, 7).map(x => [x, Y + .07, zf + 1.0 + (1 - Math.abs(x) / (3.6 * fw)) * 1.2]))} | ${PALANG}`);
  // pintu orang di sisi + ventilator bubungan
  L.push(`pintu_orang = box(0.08,1.0,2.1) | move(${f(Xw + .03)},${f(Y - 3)},1.35) | ${PINTU}`);
  L.push(`ventilator = ${multi('cyl(0.5,1.2,segs=16)', [[0, -8, atasZ + .9], [0, 8, atasZ + .9]])} | add(${multi('cone(0.9,0.1,0.5,segs=16)', [[0, -8, atasZ + 1.7], [0, 8, atasZ + 1.7]])}) | ${RUSUK}`);
  return L;
}

/* ---------- DERMAGA KAYU danau — 018 ----------
   Jembatan 2,4 × 24 m + ujung T 7 × 3 m: 20 tiang pancang bulat berpasangan, balok kepala, 2 balok induk, ±160 papan lantai bercelah,
   4 tiang tambat (bollard) + 2 cincin, tangga ke air 6 anak tangga, 2 tiang lampu + kap, ban pelindung 4. */
function dermagaKayu() {
  const L = [], TIANG = mt('wood', '#4e3e30', .9), BALOK = mt('oak', '#5e4a38', .85), PAPAN = mt('planks', '#7a6450', .85), BESI = mt('iron', '#3a3a38', .5, .45), KARET = M('rubber', [.03, .03, .03], .85);
  const w = 2.4, Ln = 24, zd = 1.1;
  const yp = deret(0, Ln - 3, 8), tiang = yp.flatMap(y => [[-w / 2 + .15, y], [w / 2 - .15, y]]).concat([[-3.3, Ln - .3], [3.3, Ln - .3], [-3.3, Ln + 2.4], [3.3, Ln + 2.4]]);
  L.push(`tiang = ${multi(`cyl(0.14,${f(zd + 2)},segs=12)`, tiang.map(([x, y]) => [x, y, zd - 1]))} | ${TIANG}`);
  L.push(`balok_kepala = ${multi(`box(${f(w + .2)},0.2,0.2)`, yp.map(y => [0, y, zd - .25]))} | add(${multi('box(7,0.2,0.2)', [[0, Ln - .3, zd - .25], [0, Ln + 2.4, zd - .25]])}) | ${BALOK}`);
  L.push(`balok_induk = ${multi(`box(0.18,${Ln},0.22)`, [[-w / 2 + .15, Ln / 2 - 1.5, zd - .1], [w / 2 - .15, Ln / 2 - 1.5, zd - .1]])} | add(${multi('box(0.18,3.2,0.22)', [[-3.3, Ln + 1.05, zd - .1], [3.3, Ln + 1.05, zd - .1], [-1.2, Ln + 1.05, zd - .1], [1.2, Ln + 1.05, zd - .1]])}) | ${BALOK}`);
  const pj = deret(-1.4, Ln - .5, 140), pt = deret(Ln - .3, Ln + 2.5, 18);
  L.push(`papan_a = ${multi(`box(${w},0.15,0.05)`, pj.slice(0, 70).map(y => [0, y, zd + .03]))} | ${PAPAN}`);
  L.push(`papan_b = ${multi(`box(${w},0.15,0.05)`, pj.slice(70).map(y => [0, y, zd + .03]))} | ${PAPAN}`);
  L.push(`papan_t = ${multi('box(7,0.15,0.05)', pt.map(y => [0, y, zd + .03]))} | ${PAPAN}`);
  L.push(`bollard = ${multi('cyl(0.12,0.45,segs=14)', [[-3.2, Ln - .1, zd + .28], [3.2, Ln - .1, zd + .28], [-3.2, Ln + 2.3, zd + .28], [3.2, Ln + 2.3, zd + .28]])} | add(${multi('cyl(0.16,0.05,segs=14)', [[-3.2, Ln - .1, zd + .52], [3.2, Ln - .1, zd + .52], [-3.2, Ln + 2.3, zd + .52], [3.2, Ln + 2.3, zd + .52]])}) | ${BESI}`);
  L.push(`cincin = ${multi('torus(0.1,0.015,segs=12) | rot(0,90,0)', [[-1.3, 8, zd - .05], [1.3, 16, zd - .05]])} | ${BESI}`);
  L.push(`tangga = ${multi('box(0.08,0.06,2.2)', [[-.35, Ln + 2.65, zd - .9], [.35, Ln + 2.65, zd - .9]])} | add(${multi('cyl(0.025,0.7,segs=6,axis=x)', deret(zd - 1.8, zd - .2, 6).map(z => [0, Ln + 2.65, z]))}) | ${BESI}`);
  L.push(`lampu_tiang = ${multi('cyl(0.05,2.6,segs=10)', [[-3.2, Ln + 1.1, zd + 1.3], [3.2, Ln + 1.1, zd + 1.3]])} | add(${multi('cone(0.25,0.05,0.2,segs=14)', [[-3.2, Ln + 1.1, zd + 2.65], [3.2, Ln + 1.1, zd + 2.65]])}) | ${BESI}`);
  L.push(`lampu = ${multi('sphere(0.09,segs=12)', [[-3.2, Ln + 1.1, zd + 2.5], [3.2, Ln + 1.1, zd + 2.5]])} | ${M('skyglass', [1, .85, .55], .2)}`);
  L.push(`ban = ${multi('torus(0.28,0.1,segs=16) | rot(0,90,0)', [[-3.55, Ln, zd - .2], [3.55, Ln, zd - .2], [-3.55, Ln + 1.9, zd - .2], [3.55, Ln + 1.9, zd - .2]])} | ${KARET}`);
  return L;
}

export const LINGKUNGAN = { 'kincir-angin': kincirAngin, 'rumah-ladang': rumahLadang, 'menara-kontrol': menaraKontrol, hangar, 'dermaga-kayu': dermagaKayu };

if (import.meta.url === `file://${process.argv[1]}`) {
  fs.mkdirSync(OUT, { recursive: true });
  const only = process.argv.slice(2);
  for (const [k, fn] of Object.entries(LINGKUNGAN)) if (!only.length || only.includes(k))
    fs.writeFileSync(`${OUT}/${k}.forma`, `# Kit lingkungan YT-Perang — "${k}" (dibuat oleh tools/forma/kit-lingkungan.mjs; edit generatornya, bukan file ini)\n# forma: no-strict\n` + fn().join('\n') + '\n');
  console.log('✔', Object.keys(LINGKUNGAN).length, 'aset →', OUT);
}
