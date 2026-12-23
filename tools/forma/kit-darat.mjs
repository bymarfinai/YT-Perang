// Kit darat generik seri Opa Jenderal (Forma), ukuran 1:1 dalam meter, TANPA lambang/nomor/merek/huruf.
// Frame Forma: x = lebar, y = panjang (DEPAN di -y), z = atas, roda/tanah di z = 0; di engine depan menghadap +z (motion/kit/forma.js).
// Bodi mobil: siluet SAMPING ∩ DENAH ∩ PENAMPANG (teknik kit-kendaraan). Garis panel = tempelan tipis di permukaan rata,
// BUKAN irisan padat bodi (irisan padat → tampak "selongsong disambung", lihat catatan P2 di SERAH-TERIMA).
// Bagian bergerak = node r_<id>_* (pivot = tengah bbox, atau lewat opsi `poros`, koordinat engine):
//   pikap: r_fl/r_fr/r_rl/r_rr (roda, sumbu x), r_bak (pintu bak belakang, poros PIKAP_POROS)
//   van: roda r_fl…r_rr, pintu kargo kanan r_pintu1 (depan, poros VAN_POROS) / r_pintu2 (belakang) · truk-30: roda r_fl…r_rr, r_bak (papan belakang, poros TRUK30_POROS); dudukan senapan di Forma (0, 1.3, 2.02)
//   senapan-mesin: r_ayun (seluruh senapan berayun di garpu; pivot = titik dudukan (0,0,0) → poros SENAPAN_POROS)
//   gudang-radar: r_antena (piringan radar berputar sumbu tegak)
// Pakai: node tools/forma/kit-darat.mjs [kunci…] → assets/forma/src/<kunci>.forma, lalu FORMA=… node tools/forma-build.mjs <kunci>
import fs from 'node:fs';
import { f, M, hex, pts2, P, multi, cr, rrect, wheel } from './kit-kendaraan.mjs';
const OUT = 'assets/forma/src';
const LONGGAR = { has: () => true };   // banyak tempelan tipis (lis, rusuk, kawat) → bangun tanpa --strict

/* ---------- helper umum ---------- */
const PT = (x, y, z) => `(${f(x)},${f(y)},${f(z)})`;
const pl = a => `[${a.map(p => PT(...p)).join(',')}]`;
const deret = (a, b, n) => Array.from({length: n}, (_, i) => n > 1 ? a + (b - a) * i / (n - 1) : (a + b) / 2);
const batang = (a, b, r) => `tube(${pl([a, b])}, r=${f(r)})`;
const banyak = (L, pre, arr, MAT) => arr.forEach((s, i) => L.push(`${pre}${i} = ${s} | ${MAT}`));
const LAMPU = c => M('skyglass', c, .2), MERAH = LAMPU([.9, .08, .05]), AMBER = LAMPU([1, .55, .12]), PUTIH = LAMPU([1, .97, .88]);
const RUBBER = M('rubber', [.035, .035, .038], .85), BLACK = M('black', [.025, .025, .028], .55), TRIM = M('trim', [.04, .04, .045], .45, .2),
  GLASS = M('glass', [.1, .13, .16], .05, .3), CHROME = M('chrome', [.86, .87, .9], .12, 1), PLATE = M('plate', [.88, .88, .84], .5);
const PAINT = (c, r = .38, m = .12) => M('paint', hex(c), r, m);
// bodi = siluet samping (y,z) ∩ denah (x,y) ∩ penampang (x,z) → node tersembunyi `${n}`
const bodi = (L, n, side, plan, sec, lebar = 1.6, panjang = 4) => {
  L.push(`${n}_side = extrude2d(${pts2(side)}, z0=${f(-lebar)}, z1=${f(lebar)}) | rot(90,0,90)`);
  L.push(`${n}_plan = extrude2d(${pts2(plan)}, z0=0, z1=3)`);
  L.push(`${n}_sec = extrude2d(${pts2(sec)}, z0=${f(-panjang)}, z1=${f(panjang)}) | rot(90,0,0)`);
  L.push(`${n} = ${n}_side | intersect(${n}_plan) | intersect(${n}_sec)`); };
// lubang tembus sumbu x (profil y,z) dan sumbu y (profil x,z; y dari ya ke yb)
const tembusX = (pts, w = 1.6) => `extrude2d(${pts2(pts)}, z0=${f(-w)}, z1=${f(w)}) | rot(90,0,90)`;
const tembusY = (pts, ya, yb) => `extrude2d(${pts2(pts)}, z0=${f(-yb)}, z1=${f(-ya)}) | rot(90,0,0)`;
// garis panel di dinding rata x = ±xs: tegak di y (z0..z1) dan mendatar di z (y0..y1); tebal t, menonjol tipis
const seamV = (xs, ys, z0, z1, t = .012) => multi(`box(0.012,${f(t)},${f(z1 - z0)})`, ys.flatMap(y => [[xs, y, (z0 + z1) / 2], [-xs, y, (z0 + z1) / 2]]));
const seamH = (xs, y0, y1, zs, t = .012) => multi(`box(0.012,${f(y1 - y0)},${f(t)})`, zs.flatMap(z => [[xs, (y0 + y1) / 2, z], [-xs, (y0 + y1) / 2, z]]));
// lampu bulat berbingkai krom menghadap -y (depan) di titik-titik ps
const lampuBulat = (L, n, ps, r, LENS) => { L.push(`${n} = ${multi(`cyl(${f(r)},0.04,segs=20,axis=y)`, ps)} | ${LENS}`);
  L.push(`${n}bezel = ${multi(`pipe(${f(r * 1.22)},${f(r * .96)},0.05,segs=20,axis=y)`, ps.map(([x, y, z]) => [x, y - .005, z]))} | ${CHROME}`); };
// roda jari baja 1930-an (ban + pelek + 10 jari + naf) → part r_<id>_* berputar sumbu x (id tanpa r_ untuk roda serep statis)
const rodaJari = (L, id, x, y, R, W, CAT, part = true) => { const n = part ? `r_${id}` : id;
  const t = [[R * .74, -W / 2], [R * .9, -W / 2], [R * .98, -W / 2 + W * .2], [R, 0], [R * .98, W / 2 - W * .2], [R * .9, W / 2], [R * .74, W / 2]];
  L.push(`${n}_ban = revolve(${pts2(t)}, segs=28) | rot(0,90,0) | move${P(x, y, R)} | ${RUBBER}`);
  L.push(`${n}_pelek = pipe(${f(R * .76)},${f(R * .68)},${f(W * .7)},segs=28,axis=x) | move${P(x, y, R)} | ${CAT}`);
  L.push(`${n}_jari = box(${f(W * .3)},0.045,${f(R * .56)}) | move(0,0,${f(R * .38)}) | radial(10, r=0, axis=x) | move${P(x, y, R)} | ${CAT}`);
  L.push(`${n}_naf = cyl(${f(R * .2)},${f(W * .95)},segs=16,axis=x) | move${P(x, y, R)} | add(cyl(${f(R * .1)},${f(W * 1.15)},segs=12,axis=x) | move${P(x, y, R)}) | ${BLACK}`); };
// spakbor lengkung: pita busur (y,z) di sekitar roda (pusat yc, R), dari sudut a0 ke a1 (derajat; 90 = atas, 180 = depan), lebar x0..x1
const spakbor = (yc, R, Ro, t, a0, a1, x0, x1, n = 14) => { const o = [], i = []; for (let k = 0; k <= n; k++) { const a = (a0 + (a1 - a0) * k / n) * Math.PI / 180; o.push([yc + Ro * Math.cos(a), R + Ro * Math.sin(a)]); i.push([yc + (Ro - t) * Math.cos(a), R + (Ro - t) * Math.sin(a)]); }
  return `extrude2d(${pts2(o.concat(i.reverse()))}, z0=${f(x0)}, z1=${f(x1)}) | rot(90,0,90)`; };

/* ---------- PIKAP generik awal 60-an (016) ----------
   P 5,34 × L 2,0 × T 1,76 m, wheelbase 3,2 m, ban Ø 0,74 m. Kabin terpisah dari bak "fleetside" (dinding bak rata dengan kabin).
   Detail: gril krom 5 bilah + 4 lampu bulat, bemper krom depan/belakang, kaca depan + 2 kaca samping + kaca belakang, garis pintu,
   lis krom samping, gagang pintu, 2 spion bulat, 2 wiper, lantai bak 6 lis, tutup tangki, lampu sein/belakang, pelat polos. */
export const PIKAP_POROS = { bak: [0, .76, -2.64] };
function pikap() {
  const L = [], C = PAINT('#6f9e98'), FA = -1.55, RA = 1.65, R = .37, W = 1.0;
  const side = [[-2.62, .36], [-2.67, .55], [-2.67, 1.0], [-2.6, 1.08], [-2.4, 1.12], [-.9, 1.16], [-.72, 1.2], [-.44, 1.7], [-.38, 1.74], [.42, 1.74], [.47, 1.68], [.5, 1.2], [.56, 1.16], [2.62, 1.14], [2.67, 1.08], [2.67, .42], [2.6, .36]];
  const sec = [[1, .3], [1, 1.16], [.94, 1.45], [.88, 1.7], [.8, 1.76], [-.8, 1.76], [-.88, 1.7], [-.94, 1.45], [-1, 1.16], [-1, .3]];
  bodi(L, '_B', side, rrect(W, 2.67, .2, .08, 4), sec);
  const arch = 'cyl(0.45,2.4,segs=36,axis=x)';
  L.push(`_arches = ${arch} | move(0,${FA},0.37) | add(${arch} | move(0,${RA},0.37))`);
  L.push(`_bed = box(1.8,1.98,1.2) | move(0,1.62,1.42)`);
  L.push(`_gate = box(2.2,0.12,0.42) | move(0,2.64,0.95)`);
  // jendela = lubang tembus di bodi, diisi kaca tepat di lubangnya (tanpa cangkang ganda → tidak belang/z-fight)
  L.push(`_win = ${tembusX([[-.6, 1.23], [-.37, 1.66], [.36, 1.66], [.41, 1.23]])} | add(${tembusY([[.82, 1.24], [.78, 1.66], [-.78, 1.66], [-.82, 1.24]], -3, -.2)}) | add(${tembusY([[.6, 1.32], [.58, 1.62], [-.58, 1.62], [-.6, 1.32]], .2, 3)})`);
  L.push(`body = _B | cut(_win) | cut(_arches) | cut(_bed) | cut(_gate) | ${C}`);
  L.push(`tubs = ${multi('cyl(0.43,0.04,segs=28,axis=x)', [[-.62, FA, .37], [.62, FA, .37], [-.62, RA, .37], [.62, RA, .37]])} | ${BLACK}`);
  L.push(`r_bak_pintu = _B | intersect(_gate) | ${C}`);
  L.push(`r_bak_lis = box(1.7,0.02,0.03) | move(0,2.675,1.05) | add(box(1.7,0.02,0.03) | move(0,2.675,0.85)) | ${CHROME}`);
  L.push(`glass = _B | intersect(_win) | ${GLASS}`);
  // bak: lantai + 6 lis, tutup atas dinding bak
  L.push(`bedfloor = box(1.78,1.96,0.05) | move(0,1.62,0.83) | ${C}`);
  L.push(`bedstrips = ${multi('box(0.05,1.94,0.02)', deret(-.7, .7, 6).map(x => [x, 1.62, .865]))} | ${CHROME}`);
  L.push(`bedcaps = ${multi('box(0.12,2.0,0.03)', [[-.95, 1.6, 1.155], [.95, 1.6, 1.155]])} | ${TRIM}`);
  // depan: gril (rangka krom, ceruk hitam, 5 bilah) + 4 lampu bulat + sein
  L.push(`grillframe = box(1.84,0.06,0.46) | bevel(sharp,0.02) | move(0,-2.685,0.8) | cut(box(1.7,0.3,0.34) | move(0,-2.685,0.8)) | ${CHROME}`);
  L.push(`grillback = box(1.7,0.03,0.34) | move(0,-2.665,0.8) | ${BLACK}`);
  L.push(`grillbars = ${multi('box(1.0,0.03,0.025)', deret(.68, .92, 5).map(z => [0, -2.69, z]))} | ${CHROME}`);
  lampuBulat(L, 'heads', [[-.76, -2.7, .82], [-.55, -2.7, .82], [.55, -2.7, .82], [.76, -2.7, .82]], .075, PUTIH);
  L.push(`signals = ${multi('box(0.16,0.04,0.05)', [[-.7, -2.68, .62], [.7, -2.68, .62]])} | ${AMBER}`);
  L.push(`bumpers = box(2.06,0.16,0.18) | bevel(sharp,0.05) | move(0,-2.73,0.5) | add(box(2.0,0.14,0.16) | bevel(sharp,0.05) | move(0,2.73,0.48)) | ${CHROME}`);
  L.push(`plates = box(0.31,0.02,0.15) | move(0,-2.82,0.5) | add(box(0.31,0.02,0.15) | move(0,2.81,0.66)) | ${PLATE}`);
  L.push(`tails = ${multi('box(0.08,0.04,0.24)', [[-.92, 2.685, .95], [.92, 2.685, .95]])} | ${MERAH}`);
  // sisi: garis pintu + celah kabin-bak, lis krom, gagang, spion, wiper, tutup tangki, lampu samping
  L.push(`seams = ${seamV(1.003, [-.7, .46, .54], .42, 1.15)} | add(${seamH(1.003, -.7, .46, [1.16])}) | ${TRIM}`);
  L.push(`sidestrip = ${multi('box(0.014,5.1,0.025)', [[-1.006, 0, 1.0], [1.006, 0, 1.0]])} | ${CHROME}`);
  L.push(`handles = ${multi('box(0.02,0.14,0.03)', [[-1.012, .28, 1.08], [1.012, .28, 1.08]])} | ${CHROME}`);
  L.push(`mirrors = ${multi('cyl(0.012,0.2,segs=8)', [[-1.02, -.6, 1.25], [1.02, -.6, 1.25]])} | add(${multi('cyl(0.07,0.03,segs=16,axis=y)', [[-1.06, -.6, 1.37], [1.06, -.6, 1.37]])}) | ${CHROME}`);
  L.push(`wipers = ${multi('box(0.5,0.02,0.02) | rot(0,-12,0)', [[-.35, -.8, 1.22], [.35, -.8, 1.22]])} | ${BLACK}`);
  L.push(`fuelcap = cyl(0.05,0.02,segs=16,axis=x) | move(1.01,1.0,0.98) | ${CHROME}`);
  L.push(`markers = ${multi('box(0.02,0.08,0.04)', [[-1.008, -2.3, .85], [1.008, -2.3, .85]])} | ${AMBER} `);
  L.push(`under = box(1.6,4.7,0.12) | move(0,0,0.3) | ${BLACK}`);
  const wo = {rubber: RUBBER, hub: M('chrome', [.8, .81, .82], .25, .9)};
  wheel(L, 'fl', -.83, FA, R, .21, wo); wheel(L, 'fr', .83, FA, R, .21, wo); wheel(L, 'rl', -.83, RA, R, .21, wo); wheel(L, 'rr', .83, RA, R, .21, wo);
  return L;
}

/* ---------- MOBIL BOKS (van panel) kabin-depan generik 60-an (016) ----------
   P 4,32 × L 1,76 × T 1,98 m, wheelbase 2,5 m, ban Ø 0,68 m. Atap putih, badan mustard; bukan tiruan van bermerek (tanpa lambang, tanpa lekuk V).
   Detail: kaca depan terbelah 2, 2 kaca pintu kabin, pintu kargo ganda kanan (3 engsel, 2 gagang), pintu belakang ganda, lis karet samping,
   talang atap, 2 lampu bulat + 2 sein, 5 celah ventilasi depan, bemper krom, 2 spion, 2 wiper, lampu belakang tegak. */
export const VAN_POROS = { pintu1: [.885, .98, .6], pintu2: [.885, .98, -.5] };   // engine: buka pintu1 rotation.y = −1.7, pintu2 = +1.7
function van() {
  const L = [], C = PAINT('#c4963a'), WH = PAINT('#e4e0d4'), FA = -1.38, RA = 1.12, R = .34, W = .88;
  const side = cr([[-2.1, .34], [-2.16, .6], [-2.16, 1.0], [-2.12, 1.28], [-2.04, 1.62], [-1.94, 1.86], [-1.7, 1.96], [0, 1.975], [1.8, 1.97], [2.05, 1.9], [2.14, 1.7], [2.16, 1.0], [2.15, .55], [2.08, .34], [0, .33]], 3, true);
  const sec = cr([[0, .3], [.88, .3], [.88, 1.3], [.85, 1.72], [.76, 1.92], [.5, 1.98], [0, 1.99], [-.5, 1.98], [-.76, 1.92], [-.85, 1.72], [-.88, 1.3], [-.88, .3]], 2, true);
  bodi(L, '_V', side, rrect(W, 2.16, .32, .28, 5), sec);
  const arch = 'cyl(0.42,2.2,segs=36,axis=x)';
  L.push(`_arches = ${arch} | move(0,${FA},0.34) | add(${arch} | move(0,${RA},0.34))`);
  L.push(`_RZ = box(2,5,1) | move(0,0,2.12)`);
  const pane = s => [[s * .8, 1.17], [s * .76, 1.58], [s * .035, 1.58], [s * .035, 1.17]];
  L.push(`_win = ${tembusY(pane(1), -3, -1.95)} | add(${tembusY(pane(-1).reverse(), -3, -1.95)}) | add(${tembusX([[-1.93, 1.17], [-1.88, 1.58], [-1.2, 1.58], [-1.2, 1.17]])})`);
  // pintu kargo kanan BISA DIBUKA: lubang di bodi + ruang kargo gelap + 2 daun pintu r_pintu1 (depan) / r_pintu2 (belakang), engsel di tepi luar
  L.push(`_door = box(1.12,1.08,1.14) | move(0.44,-0.05,0.98)`);
  L.push(`body = _V | cut(_RZ) | cut(_win) | cut(_arches) | cut(_door) | ${C}`);
  L.push(`cargo = box(1.0,1.08,1.14) | move(0.38,-0.05,0.98) | cut(box(1.0,1.04,1.1) | move(0.42,-0.05,0.98)) | ${M('trim', [.07, .068, .062], .85)}`);
  L.push(`roof = _V | intersect(_RZ) | ${WH}`);
  L.push(`tubs = ${multi('cyl(0.4,0.04,segs=28,axis=x)', [[-.62, FA, .34], [.62, FA, .34], [-.62, RA, .34], [.62, RA, .34]])} | ${BLACK}`);
  L.push(`glass = _V | intersect(_win) | ${GLASS}`);
  // pintu: kabin (2 sisi), kargo ganda kanan, belakang ganda
  L.push(`seams = ${seamV(.884, [-1.13], .45, 1.62)} | add(${seamH(.884, -1.9, -1.13, [1.63])}) | ${TRIM}`);
  [[1, -.33, -.06, -.15], [2, .23, -.04, .05]].forEach(([i, y, ye, yg]) => {
    L.push(`r_pintu${i}_panel = box(0.02,0.54,1.13) | move(0.876,${f(y)},0.98) | ${C}`);
    L.push(`r_pintu${i}_tepi = box(0.012,0.012,1.13) | move(0.888,${f(ye)},0.98) | add(box(0.012,0.54,0.012) | move(0.888,${f(y)},1.54)) | add(box(0.012,0.54,0.012) | move(0.888,${f(y)},0.42)) | ${TRIM}`);
    L.push(`r_pintu${i}_gagang = box(0.02,0.12,0.03) | move(0.892,${f(yg)},1.0) | ${CHROME}`);
    L.push(`r_pintu${i}_lis = box(0.02,0.54,0.05) | move(0.893,${f(y)},0.95) | ${RUBBER}`); });
  L.push(`hinges = ${multi('cyl(0.02,0.1,segs=10)', [[.89, -.61, .6], [.89, -.61, 1.0], [.89, -.61, 1.4], [.89, .51, .6], [.89, .51, 1.0], [.89, .51, 1.4]])} | ${CHROME}`);
  L.push(`handles = ${multi('box(0.02,0.12,0.03)', [[-.892, -1.25, 1.12], [.892, -1.25, 1.12]])} | add(${multi('box(0.03,0.02,0.12)', [[-.08, 2.17, 1.1], [.08, 2.17, 1.1]])}) | ${CHROME}`);
  L.push(`reardoor = box(0.012,0.012,1.3) | move(0,2.162,1.0) | add(box(1.4,0.012,0.012) | move(0,2.162,1.66)) | ${TRIM}`);
  L.push(`rubstrip = box(0.02,3.7,0.05) | move(-0.89,0.1,0.95) | add(box(0.02,1.12,0.05) | move(0.89,-1.17,0.95)) | add(box(0.02,1.42,0.05) | move(0.89,1.24,0.95)) | ${RUBBER}`);
  L.push(`gutters = ${batang([-.85, -1.85, 1.7], [-.85, 1.95, 1.7], .012)} | add(${batang([.85, -1.85, 1.7], [.85, 1.95, 1.7], .012)}) | ${CHROME}`);
  // depan: lampu, sein, celah ventilasi, bemper; belakang: lampu tegak, bemper, pelat polos
  lampuBulat(L, 'heads', [[-.6, -2.175, .95], [.6, -2.175, .95]], .085, PUTIH);
  L.push(`signals = ${multi('cyl(0.035,0.03,segs=12,axis=y)', [[-.6, -2.165, 1.13], [.6, -2.165, 1.13]])} | ${AMBER}`);
  L.push(`vents = ${multi('box(0.5,0.02,0.025)', deret(.6, .8, 5).map(z => [0, -2.17, z]))} | ${BLACK}`);
  L.push(`bumpers = box(1.82,0.14,0.14) | bevel(sharp,0.04) | move(0,-2.2,0.42) | add(box(1.82,0.14,0.14) | bevel(sharp,0.04) | move(0,2.2,0.42)) | ${CHROME}`);
  L.push(`tails = ${multi('box(0.07,0.03,0.22)', [[-.78, 2.155, .72], [.78, 2.155, .72]])} | ${MERAH}`);
  L.push(`plates = box(0.31,0.02,0.15) | move(0,-2.21,0.6) | add(box(0.31,0.02,0.15) | move(0,2.165,0.62)) | ${PLATE}`);
  L.push(`mirrors = ${multi('cyl(0.012,0.25,segs=8,axis=x)', [[-.98, -1.95, 1.3], [.98, -1.95, 1.3]])} | add(${multi('box(0.1,0.03,0.14) | bevel(sharp,0.02)', [[-1.12, -1.95, 1.3], [1.12, -1.95, 1.3]])}) | ${BLACK}`);
  L.push(`wipers = ${multi('box(0.45,0.02,0.02) | rot(0,-15,0)', [[-.38, -2.12, 1.2], [.38, -2.12, 1.2]])} | ${BLACK}`);
  L.push(`under = box(1.5,3.9,0.12) | move(0,0,0.28) | ${BLACK}`);
  const wo = {rubber: RUBBER, hub: M('chrome', [.86, .86, .84], .3, .7)};
  wheel(L, 'fl', -.74, FA, R, .19, wo); wheel(L, 'fr', .74, FA, R, .19, wo); wheel(L, 'rl', -.74, RA, R, .19, wo); wheel(L, 'rr', .74, RA, R, .19, wo);
  return L;
}

/* ---------- TRUK RINGAN generik awal 1930-an (006) ----------
   P 5,4 × L 1,9 × T 2,2 m, wheelbase 3,3 m, roda jari baja Ø 0,84 m. Kabin tertutup, kap berlouver, spakbor lengkung hitam, papan injak,
   bak kayu bertiang. Detail: radiator 14 kisi + tutup, 2 lampu ember di palang, 8 louver kap per sisi, kaca depan terbelah, pintu + gagang,
   kemudi, bak: 8 papan lantai, 6 tiang + 2 rel per sisi, papan belakang = r_bak, roda serep, klakson, tiang dudukan senapan (Forma (0,1.3,2.02)). */
export const TRUK30_POROS = { bak: [0, 1.12, -2.75] };
function truk30() {
  const L = [], C = PAINT('#4b5640', .6, .05), FEND = M('black', [.03, .03, .03], .5, .1), WOOD = M('planks', hex('#8a6c48'), .85), STEEL = M('iron', hex('#3c3f3c'), .5, .5),
    BRASS = M('brass', hex('#a8864a'), .35, .8), FA = -1.55, RA = 1.75, R = .42, WB = .16;
  L.push(`rails = ${multi('box(0.08,5.0,0.18)', [[-.42, .1, .7], [.42, .1, .7]])} | add(${multi('box(0.92,0.08,0.12)', [[0, -2.2, .7], [0, 0, .7], [0, 2.4, .7]])}) | ${STEEL}`);
  // radiator + kisi + tutup + engkol
  L.push(`radiator = box(0.74,0.12,0.88) | bevel(vertical,0.06) | move(0,-2.42,1.14) | cut(box(0.6,0.3,0.72) | move(0,-2.5,1.12)) | ${C}`);
  L.push(`core = box(0.6,0.04,0.72) | move(0,-2.4,1.12) | ${BLACK}`);
  L.push(`slats = ${multi('box(0.018,0.03,0.7)', deret(-.27, .27, 14).map(x => [x, -2.43, 1.12]))} | ${STEEL}`);
  L.push(`radcap = cyl(0.05,0.08,segs=14) | move(0,-2.42,1.62) | ${BRASS}`);
  L.push(`crank = cyl(0.02,0.25,segs=8,axis=y) | move(0,-2.55,0.72) | ${STEEL}`);
  // kap mesin (atap membulat) + 8 louver per sisi + engsel tengah
  L.push(`hood = extrude2d(${pts2([[.36, .85], [.36, 1.32], [.3, 1.44], [0, 1.49], [-.3, 1.44], [-.36, 1.32], [-.36, .85]])}, z0=1.05, z1=2.36) | rot(90,0,0) | ${C}`);
  L.push(`louvers = ${multi('box(0.02,0.045,0.26)', deret(-2.15, -1.3, 8).flatMap(y => [[-.365, y, 1.12], [.365, y, 1.12]]))} | ${BLACK}`);
  L.push(`hoodhinge = ${batang([0, -2.36, 1.49], [0, -1.05, 1.49], .012)} | ${STEEL}`);
  // spakbor depan & belakang (pita lengkung) + papan injak + apron
  [-1, 1].forEach((s, i) => { const x0 = s < 0 ? -.86 : .44, x1 = s < 0 ? -.44 : .86;
    L.push(`fenderf${i} = ${spakbor(FA, R, R + .16, .04, 175, 15, x0, x1)} | ${FEND}`);
    L.push(`fenderr${i} = ${spakbor(RA, R, R + .14, .04, 165, 15, s < 0 ? -1.0 : .56, s < 0 ? -.56 : 1.0)} | ${FEND}`);
    L.push(`board${i} = box(${f(x1 - x0)},${f(RA - FA - 1.08)},0.04) | move(${f((x0 + x1) / 2)},${f((FA + RA) / 2 - .04)},0.6) | ${FEND}`);
    L.push(`boardstrips${i} = ${multi(`box(${f(x1 - x0 - .04)},0.03,0.01)`, deret(FA + .6, RA - .7, 9).map(y => [(x0 + x1) / 2, y, .625]))} | ${RUBBER}`); });
  L.push(`apron = box(1.72,0.04,0.3) | move(0,-1.05,0.76) | ${FEND}`);
  // lampu ember di palang + klakson
  L.push(`lampbar = ${batang([-.62, -2.2, 1.06], [.62, -2.2, 1.06], .02)} | ${STEEL}`);
  L.push(`lamps = ${multi('sphere(0.11,segs=20) | scale(1,0.85,1)', [[-.62, -2.2, 1.2], [.62, -2.2, 1.2]])} | ${BLACK}`);
  lampuBulat(L, 'lens', [[-.62, -2.3, 1.2], [.62, -2.3, 1.2]], .085, PUTIH);
  L.push(`horn = cone(0.02,0.06,0.18,segs=12) | rot(90,0,0) | move(-0.5,-2.05,1.02) | ${BRASS}`);
  // kabin: kotak + atap melengkung, lubang kaca (depan terbelah, samping, belakang)
  L.push(`cab = box(1.6,1.17,1.2) | bevel(vertical,0.06) | move(0,-0.47,1.5) | cut(box(0.62,0.4,0.54) | move(-0.33,-1.05,1.82)) | cut(box(0.62,0.4,0.54) | move(0.33,-1.05,1.82)) | cut(box(2,0.66,0.42) | move(0,-0.55,1.8)) | cut(box(0.8,0.4,0.3) | move(0,0.12,1.82)) | ${C}`);
  L.push(`cabroof = extrude2d(${pts2([[.84, 0], [.84, .05], [.5, .13], [0, .16], [-.5, .13], [-.84, .05], [-.84, 0]])}, z0=-0.17, z1=1.12) | rot(90,0,0) | move(0,0,2.1) | ${C}`);
  L.push(`cabglass = ${multi('box(0.62,0.02,0.54)', [[-.33, -1.0, 1.82], [.33, -1.0, 1.82]])} | add(${multi('box(0.02,0.66,0.42)', [[-.77, -.55, 1.8], [.77, -.55, 1.8]])}) | add(box(0.8,0.02,0.3) | move(0,0.08,1.82)) | ${GLASS}`);
  L.push(`doorseams = ${seamV(.803, [-.98, -.12], .95, 2.0)} | add(${seamH(.803, -.98, -.12, [.96])}) | ${TRIM}`);
  L.push(`handles = ${multi('box(0.03,0.1,0.025)', [[-.82, -.25, 1.45], [.82, -.25, 1.45]])} | ${BRASS}`);
  L.push(`seat = box(1.3,0.45,0.18) | move(0,-0.25,1.2) | add(box(1.3,0.12,0.5) | move(0,-0.02,1.45)) | ${M('canvas', hex('#3f3a30'), .95)}`);
  L.push(`steer = torus(0.2,0.015,segs=24) | rot(-55,0,0) | move(-0.35,-0.78,1.55) | add(${batang([-.35, -.95, 1.15], [-.35, -.8, 1.5], .02)}) | ${BLACK}`);
  L.push(`visor = box(1.62,0.18,0.03) | move(0,-1.14,2.08) | ${C}`);
  // bak kayu: lantai + 8 alur papan, 6 tiang + 2 rel per sisi, papan depan, papan belakang = r_bak
  L.push(`bedfloor = box(1.9,2.6,0.08) | move(0,1.45,1.06) | ${WOOD}`);
  L.push(`bedgrooves = ${multi('box(0.015,2.58,0.01)', deret(-.84, .84, 8).map(x => [x, 1.45, 1.105]))} | ${BLACK}`);
  L.push(`stakes = ${multi('box(0.06,0.06,0.62)', deret(.22, 2.68, 6).flatMap(y => [[-.92, y, 1.41], [.92, y, 1.41]]))} | ${WOOD}`);
  L.push(`siderails = ${multi('box(0.04,2.56,0.1)', [[-.935, 1.45, 1.28], [.935, 1.45, 1.28], [-.935, 1.45, 1.6], [.935, 1.45, 1.6]])} | ${WOOD}`);
  L.push(`headboard = box(1.9,0.05,0.62) | move(0,0.17,1.41) | ${WOOD}`);
  L.push(`r_bak_papan = box(1.9,0.05,0.5) | move(0,2.75,1.36) | add(${multi('box(1.9,0.055,0.01)', [[0, 2.75, 1.24], [0, 2.75, 1.48]])}) | ${WOOD}`);
  L.push(`tail = sphere(0.04,segs=10) | move(-0.85,2.79,1.0) | ${MERAH}`);
  // tiang dudukan senapan di tengah bak
  L.push(`pintle = cyl(0.04,0.92,segs=12) | move(0,1.3,1.56) | add(cyl(0.12,0.02,segs=16) | move(0,1.3,1.11)) | add(cyl(0.055,0.06,segs=12) | move(0,1.3,1.99)) | ${STEEL}`);
  // roda: 4 roda jari (part) + roda serep di sisi kanan kabin
  rodaJari(L, 'fl', -.78, FA, R, WB, C); rodaJari(L, 'fr', .78, FA, R, WB, C); rodaJari(L, 'rl', -.78, RA, R, WB, C); rodaJari(L, 'rr', .78, RA, R, WB, C);
  L.push(`spare_b = revolve(${pts2([[R * .74, -WB / 2], [R * .9, -WB / 2], [R, 0], [R * .9, WB / 2], [R * .74, WB / 2]])}, segs=28) | rot(0,90,0) | move(0.95,-0.62,1.0) | ${RUBBER}`);
  L.push(`spare_p = pipe(${f(R * .76)},${f(R * .6)},${f(WB * .7)},segs=28,axis=x) | move(0.95,-0.62,1.0) | ${C}`);
  L.push(`axles = ${multi('cyl(0.04,1.5,segs=10,axis=x)', [[0, FA, R], [0, RA, R]])} | add(cyl(0.16,0.3,segs=16,axis=x) | move(0,${RA},${R})) | ${STEEL}`);
  return L;
}

/* ---------- SENAPAN MESIN ringan generik 1920–30-an (006) ----------
   ±1,3 m. Titik dudukan di (0,0,0) (pasang di atas tiang truk30 / tripod). Semua bagian senapan = r_ayun_* (berayun di garpu).
   Detail: selubung pendingin 12 rusuk, moncong, magasin piring 24 rusuk + naf, rumah peluru, popor kayu, pegangan pistol + pelatuk,
   pisir depan & belakang, tuas kokang, garpu + pen. Bukan tiruan senapan bermerek (tanpa tulisan/lambang). */
export const SENAPAN_POROS = { ayun: [0, 0, 0] };
function senapanMesin() {
  const L = [], GUN = M('iron', hex('#2a2c2e'), .45, .6), SHROUD = M('zinc', hex('#5c6064'), .4, .6), WOOD = M('wood', hex('#6e4e30'), .7), ZG = .13;
  L.push(`socket = cyl(0.035,0.1,segs=12) | move(0,0,-0.05) | ${GUN}`);
  L.push(`r_ayun_garpu = ${multi('box(0.025,0.07,0.14)', [[-.06, 0, .07], [.06, 0, .07]])} | add(box(0.15,0.07,0.025) | move(0,0,0.01)) | add(cyl(0.015,0.16,segs=10,axis=x) | move(0,0,${ZG})) | ${GUN}`);
  L.push(`r_ayun_rumah = box(0.08,0.36,0.1) | bevel(vertical,0.01) | move(0,0.06,${ZG}) | ${GUN}`);
  L.push(`r_ayun_selubung = cyl(0.058,0.62,segs=24,axis=y) | move(0,-0.42,${ZG}) | ${SHROUD}`);
  L.push(`r_ayun_rusuk = box(0.008,0.6,0.022) | move(0,0,0.062) | radial(12, r=0, axis=y) | move(0,-0.42,${ZG}) | ${SHROUD}`);
  L.push(`r_ayun_moncong = cone(0.058,0.03,0.1,segs=20) | rot(90,0,0) | move(0,-0.78,${ZG}) | add(cyl(0.012,0.1,segs=10,axis=y) | move(0,-0.86,${ZG})) | ${GUN}`);
  L.push(`r_ayun_magasin = cyl(0.135,0.05,segs=36) | move(0,0.03,${f(ZG + .085)}) | add(cyl(0.035,0.07,segs=14) | move(0,0.03,${f(ZG + .09)})) | ${GUN}`);
  L.push(`r_ayun_magrusuk = box(0.1,0.012,0.012) | move(0.075,0,0) | radial(24, r=0, axis=z) | move(0,0.03,${f(ZG + .112)}) | ${SHROUD}`);
  L.push(`r_ayun_popor = extrude2d(${pts2([[.22, .1], [.62, .05], [.65, .12], [.64, .19], [.22, .17]])}, z0=-0.025, z1=0.025) | rot(90,0,90) | move(0,0,${f(ZG - .14)}) | ${WOOD}`);
  L.push(`r_ayun_pistol = box(0.035,0.05,0.13) | rot(-18,0,0) | move(0,0.2,${f(ZG - .11)}) | ${WOOD}`);
  L.push(`r_ayun_pelatuk = torus(0.03,0.006,segs=12) | rot(0,90,0) | move(0,0.14,${f(ZG - .08)}) | ${GUN}`);
  L.push(`r_ayun_pisir = box(0.008,0.01,0.05) | move(0,-0.74,${f(ZG + .075)}) | add(box(0.03,0.012,0.04) | move(0,0.2,${f(ZG + .07)})) | ${GUN}`);
  L.push(`r_ayun_kokang = cyl(0.012,0.06,segs=8,axis=x) | move(0.07,0.1,${ZG}) | ${GUN}`);
  return L;
}

/* ---------- TANGKI BBM tegak pangkalan 1940-an (010) ----------
   Ø 9 m × tinggi dinding 7,2 m di cincin beton, atap kerucut. Cat aluminium. Detail: 3 sambungan pelat melingkar + sambungan tegak
   berselang (12 per lapis), tangga melingkar 34 anak tangga + pegangan + 9 tiang, pagar atap 24 tiang + 2 rel, 2 ventilasi jamur,
   manhole dinding (12 baut) + manhole atap, 2 pipa isi/keluar dengan 4 flens + 2 katup roda, papan indikator level. */
function tangkiBbm() {
  const L = [], SIL = M('paint', hex('#b3b6b6'), .45, .35), SEAM = M('zinc', hex('#8f9393'), .5, .4), CONC = M('concrete', hex('#a29e94'), .9),
    STEEL = M('iron', hex('#4e5254'), .5, .5), RED = M('paint', hex('#9a3b2c'), .6), R = 4.5, H = 7.2, Z0 = .4;
  L.push(`ring = cyl(4.95,0.4,segs=64) | move(0,0,0.2) | ${CONC}`);
  L.push(`shell = cyl(${R},${H},segs=72) | move(0,0,${f(Z0 + H / 2)}) | ${SIL}`);
  L.push(`roof = cone(4.6,0.45,1.0,segs=72) | move(0,0,${f(Z0 + H + .5)}) | ${SIL}`);
  L.push(`hseams = ${multi(`pipe(${f(R + .02)},${f(R - .02)},0.05,segs=72)`, [1, 2, 3].map(k => [0, 0, Z0 + k * H / 4]))} | ${SEAM}`);
  const vs = []; for (let c = 0; c < 4; c++) for (let k = 0; k < 12; k++) { const a = (k / 12 + (c % 2) / 24) * 2 * Math.PI; vs.push([(R + .01) * Math.cos(a), (R + .01) * Math.sin(a), Z0 + (c + .5) * H / 4]); }
  L.push(`vseams = ${multi(`box(0.04,0.04,${f(H / 4 - .06)})`, vs)} | ${SEAM}`);
  // tangga melingkar: 34 anak tangga, pegangan luar, tiang tiap 4 anak tangga
  const n = 34, a0 = 200, a1 = 470, st = [], hr = [], posts = [];
  for (let i = 0; i <= n; i++) { const k = i / n, a = (a0 + (a1 - a0) * k) * Math.PI / 180, z = Z0 + .2 + (H - .2) * k;
    st.push(`box(0.9,0.28,0.05) | rot(0,0,${f(a * 180 / Math.PI)}) | move(${f((R + .5) * Math.cos(a))},${f((R + .5) * Math.sin(a))},${f(z)})`);
    hr.push([(R + .95) * Math.cos(a), (R + .95) * Math.sin(a), z + .95]); if (i % 4 === 0) posts.push([(R + .95) * Math.cos(a), (R + .95) * Math.sin(a), z + .48]); }
  banyak(L, 'step', st, STEEL);
  L.push(`handrail = tube(${pl(hr)}, r=0.025) | add(${multi('cyl(0.022,0.95,segs=8)', posts)}) | ${STEEL}`);
  // pagar atap + ventilasi + manhole
  const rp = Array.from({length: 24}, (_, i) => { const a = i / 24 * 2 * Math.PI; return [4.3 * Math.cos(a), 4.3 * Math.sin(a), Z0 + H + .55]; });
  L.push(`roofrail = ${multi('cyl(0.022,1.0,segs=8)', rp)} | add(torus(4.3,0.025,segs=72) | move(0,0,${f(Z0 + H + 1.05)})) | add(torus(4.3,0.02,segs=72) | move(0,0,${f(Z0 + H + .6)})) | ${STEEL}`);
  L.push(`vents = ${multi('cyl(0.14,0.6,segs=14)', [[1.8, 1.2, Z0 + H + .9], [-1.6, -1.5, Z0 + H + .9]])} | add(${multi('sphere(0.3,segs=16) | scale(1,1,0.5)', [[1.8, 1.2, Z0 + H + 1.25], [-1.6, -1.5, Z0 + H + 1.25]])}) | ${SEAM}`);
  L.push(`manhole = cyl(0.36,0.12,segs=28,axis=x) | move(${f(-R - .04)},0,1.3) | add(cyl(0.32,0.2,segs=24) | move(1.2,-2.0,${f(Z0 + H + .82)})) | ${SEAM}`);
  L.push(`mhbolts = ${multi('sphere(0.035,segs=8)', Array.from({length: 12}, (_, i) => { const a = i / 12 * 2 * Math.PI; return [-R - .11, .3 * Math.cos(a), 1.3 + .3 * Math.sin(a)]; }))} | ${STEEL}`);
  // pipa isi/keluar: flens + katup roda
  [-1.1, 1.1].forEach((y, i) => { L.push(`pipe${i} = cyl(0.15,3.2,segs=18,axis=x) | move(${f(R + 1.5)},${y},0.95) | ${RED}`);
    L.push(`flange${i} = ${multi('cyl(0.24,0.06,segs=18,axis=x)', [[R + .08, y, .95], [R + 2.6, y, .95]])} | ${STEEL}`);
    L.push(`valve${i} = box(0.42,0.36,0.36) | bevel(vertical,0.06) | move(${f(R + 1.4)},${y},0.95) | add(cyl(0.03,0.4,segs=8) | move(${f(R + 1.4)},${y},1.33)) | add(torus(0.18,0.02,segs=20) | move(${f(R + 1.4)},${y},1.55)) | ${RED}`); });
  L.push(`gauge = box(0.08,0.3,6.2) | move(${f(-(R + .06) * Math.cos(.5))},${f((R + .06) * Math.sin(.5))},${f(Z0 + 3.6)}) | add(box(0.1,0.18,0.12) | move(${f(-(R + .1) * Math.cos(.5))},${f((R + .1) * Math.sin(.5))},${f(Z0 + 4.4)})) | ${STEEL}`);
  return L;
}

/* ---------- GUDANG STASIUN RADAR berkubah generik 50-an (022) ----------
   Gudang 16 × 30 m tinggi dinding 7 m + atap pelana, menara 6 × 6 m dengan kubah radar Ø 6,4 m. Dinding seng bergelombang (rusuk tegak).
   Detail: ±170 rusuk dinding, 76 rusuk atap, 2 pintu gulung (15 bilah) + 2 pintu orang, 20 jendela tinggi berbingkai, dok muat + 2 bantalan,
   talang + 4 pipa turun, 3 ventilasi atap, kubah dengan 3 meridian + 2 lingkar panel, menara antena kisi 6 tingkat + 4 batang yagi,
   piringan radar = r_antena (berputar). Tanpa tulisan. */
function gudangRadar() {
  const L = [], WALL = M('zinc', hex('#8a8f86'), .6, .3), RIB = M('zinc', hex('#7a7f77'), .6, .3), ROOF = M('zinc', hex('#5e615b'), .65, .3), CONC = M('concrete', hex('#a29e94'), .9),
    DOME = M('trim', hex('#dcd8cc'), .55, .1), STEEL = M('iron', hex('#4a4e52'), .5, .5), DOOR = M('paint', hex('#5b6b5a'), .6, .2), GLASSW = GLASS, HX = 8, HY = 15, HW = 7;
  L.push(`plinth = box(16.4,30.4,0.5) | move(0,0,0.25) | ${CONC}`);
  L.push(`walls = box(16,30,${HW}) | move(0,0,${f(.5 + HW / 2)}) | ${WALL}`);
  L.push(`gables = extrude2d(${pts2([[-HX, 0], [HX, 0], [0, 2.3]])}, z0=${-HY}, z1=${HY}) | rot(90,0,0) | move(0,0,${f(.5 + HW)}) | ${WALL}`);
  const zr = .5 + HW, slope = Math.atan2(2.5, HX + .6) * 180 / Math.PI;
  L.push(`roof = extrude2d(${pts2([[-HX - .6, -.1], [HX + .6, -.1], [0, 2.5]])}, z0=-15.6, z1=15.6) | rot(90,0,0) | cut(extrude2d(${pts2([[-HX - .4, -.32], [HX + .4, -.32], [0, 2.28]])}, z0=-16, z1=16) | rot(90,0,0)) | move(0,0,${f(zr)}) | ${ROOF}`);
  L.push(`roofribs = ${multi(`box(${f(Math.hypot(HX + .6, 2.5))},0.08,0.05) | rot(0,${f(slope)},0)`, deret(-15.2, 15.2, 38).map(y => [(HX + .6) / 2, y, zr + 1.2 + .04]))} | add(${multi(`box(${f(Math.hypot(HX + .6, 2.5))},0.08,0.05) | rot(0,${f(-slope)},0)`, deret(-15.2, 15.2, 38).map(y => [-(HX + .6) / 2, y, zr + 1.2 + .04]))}) | ${RIB}`);
  L.push(`ridge = cyl(0.14,31,segs=12,axis=y) | move(0,0,${f(zr + 2.46)}) | ${ROOF}`);
  L.push(`ribs = ${multi(`box(0.06,0.1,${f(HW - .1)})`, deret(-14.7, 14.7, 50).flatMap(y => [[-HX - .03, y, .5 + HW / 2], [HX + .03, y, .5 + HW / 2]]))} | add(${multi(`box(0.1,0.06,${f(HW - .1)})`, deret(-7.7, 7.7, 27).flatMap(x => [[x, -HY - .03, .5 + HW / 2], [x, HY + .03, .5 + HW / 2]]))}) | ${RIB}`);
  // 2 pintu gulung + bingkai + bilah, 2 pintu orang, dok muat
  [-6, 4].forEach((y, i) => { L.push(`rolldoor${i} = box(0.12,4.6,4.6) | move(${f(HX + .1)},${y},2.8) | ${DOOR}`);
    L.push(`rollslats${i} = ${multi('box(0.14,4.56,0.025)', deret(.8, 4.8, 15).map(z => [HX + .12, y, z]))} | add(box(0.3,5.0,0.5) | move(${f(HX + .15)},${y},5.35)) | ${STEEL}`); });
  L.push(`doors = ${multi('box(0.1,1.0,2.1)', [[HX + .06, 10.5, 1.55], [-HX - .06, -10, 1.55]])} | ${DOOR}`);
  L.push(`doorknobs = ${multi('sphere(0.04,segs=8)', [[HX + .14, 10.85, 1.5], [-HX - .14, -10.35, 1.5]])} | ${STEEL}`);
  L.push(`dock = box(2.4,14,1.1) | move(${f(HX + 1.2)},-1,0.55) | ${CONC}`);
  L.push(`dockbumpers = ${multi('box(0.2,0.4,0.5)', [[HX + 2.45, -6, .6], [HX + 2.45, 4, .6]])} | ${RUBBER}`);
  // 20 jendela tinggi (10 per sisi) + bingkai + palang tengah
  [-1, 1].forEach((s, i) => { const ys = deret(-13, 13, 10).filter(y => s < 0 || (Math.abs(y + 6) > 3 && Math.abs(y - 4) > 3));
    L.push(`win${i} = ${multi('box(0.08,1.6,0.9)', ys.map(y => [s * (HX + .05), y, 6.3]))} | ${GLASSW}`);
    L.push(`winframe${i} = ${multi('box(0.1,1.8,0.08)', ys.flatMap(y => [[s * (HX + .07), y, 5.82], [s * (HX + .07), y, 6.78]]))} | add(${multi('box(0.1,0.06,0.9)', ys.flatMap(y => [[s * (HX + .07), y - .87, 6.3], [s * (HX + .07), y + .87, 6.3], [s * (HX + .07), y, 6.3]]))}) | ${STEEL}`); });
  // talang + 4 pipa turun + 3 ventilasi atap
  L.push(`gutters = ${multi('box(0.2,30.6,0.18)', [[-HX - .65, 0, zr - .05], [HX + .65, 0, zr - .05]])} | add(${multi(`cyl(0.07,${f(zr)},segs=10)`, [[-HX - .65, -14.8, zr / 2], [HX + .65, -14.8, zr / 2], [-HX - .65, 14.8, zr / 2], [HX + .65, 14.8, zr / 2]])}) | ${STEEL}`);
  L.push(`roofvents = ${multi('cyl(0.3,0.8,segs=14)', [[0, -10, zr + 2.7], [0, -2, zr + 2.7], [0, 6, zr + 2.7]])} | add(${multi('cone(0.55,0.05,0.4,segs=14)', [[0, -10, zr + 3.3], [0, -2, zr + 3.3], [0, 6, zr + 3.3]])}) | ${STEEL}`);
  // menara + kubah radar di ujung belakang
  const yT = 11, zT = .5 + HW + 5.5;
  L.push(`tower = box(6,6,5.5) | move(0,${yT},${f(.5 + HW + 2.75)}) | ${CONC}`);
  L.push(`towerwin = ${multi('box(1.2,0.08,0.8)', [[-1.6, yT - 3.02, zT - 2], [1.6, yT - 3.02, zT - 2]])} | add(${multi('box(0.08,1.2,0.8)', [[-3.02, yT, zT - 2], [3.02, yT, zT - 2]])}) | ${GLASSW}`);
  L.push(`drum = cyl(3.3,1.2,segs=48) | move(0,${yT},${f(zT + .6)}) | ${CONC}`);
  L.push(`dome = sphere(3.2,segs=48) | cut(box(8,8,4) | move(0,0,-2)) | move(0,${yT},${f(zT + 1.2)}) | ${DOME}`);
  L.push(`domeribs = torus(3.22,0.04,segs=48) | rot(90,0,0) | add(torus(3.22,0.04,segs=48) | rot(90,0,60)) | add(torus(3.22,0.04,segs=48) | rot(90,0,120)) | cut(box(8,8,4) | move(0,0,-2)) | add(torus(2.79,0.04,segs=48) | move(0,0,1.6)) | add(torus(1.6,0.04,segs=40) | move(0,0,2.77)) | move(0,${yT},${f(zT + 1.2)}) | ${RIB}`);
  L.push(`towerrail = ${multi('cyl(0.03,1.0,segs=8)', deret(-2.9, 2.9, 7).flatMap(d => [[d, yT - 2.9, zT + .5], [d, yT + 2.9, zT + .5]]))} | ${STEEL}`);
  // menara antena kisi + 4 yagi + piringan radar berputar (r_antena) di depan gudang
  const ax = -12, ay = -10, h = 14, lv = 6, S = [[-1, -1], [1, -1], [1, 1], [-1, 1]], c = (k, [sx, sy]) => { const a = 1.1 - .7 * k / lv; return [ax + sx * a, ay + sy * a, h * k / lv]; }, tb = [];
  S.forEach(s => tb.push(batang(c(0, s), c(lv, s), .07)));
  for (let k = 1; k <= lv; k++) for (let j = 0; j < 4; j++) tb.push(batang(c(k, S[j]), c(k, S[(j + 1) % 4]), .04));
  for (let k = 0; k < lv; k++) for (let j = 0; j < 4; j++) tb.push(batang(c(k, S[j]), c(k + 1, S[(j + 1) % 4]), .03));
  banyak(L, 'mast', tb, STEEL);
  L.push(`yagi = ${multi('box(0.04,2.4,0.04)', [[ax, ay, h - 1], [ax, ay, h - 2.2]])} | add(${multi('box(1.2,0.03,0.03)', deret(-1.1, 1.1, 6).flatMap(y => [[ax, ay + y, h - 1], [ax, ay + y, h - 2.2]]))}) | ${STEEL}`);
  L.push(`r_antena_piring = sphere(1.6,segs=32) | scale(1,0.35,1) | cut(box(4,4,4) | move(0,2,0)) | move(${ax},${f(ay - .3)},${f(h + 1.4)}) | ${DOME}`);
  L.push(`r_antena_lengan = cyl(0.08,1.2,segs=10) | move(${ax},${ay},${f(h + .6)}) | add(cyl(0.04,0.9,segs=8,axis=y) | move(${ax},${f(ay - .7)},${f(h + 1.4)})) | ${STEEL}`);
  return L;
}

/* ---------- PAGAR PERBATASAN kawat berduri 50-an (022) ----------
   Segmen 20 m (y −10…10) bisa disambung; bidang pagar di x = 0, lengan miring ke +x. Detail: 6 tiang beton dengan lengan miring,
   9 kawat datar + 3 kawat di lengan dengan duri tiap 0,4 m, 2 tiang skor ujung, gulungan kawat spiral di kaki sisi +x + 11 patok,
   papan peringatan polos (tanpa tulisan). */
function pagarPerbatasan() {
  const L = [], CONC = M('concrete', hex('#9c988e'), .9), WIRE = M('iron', hex('#4a4744'), .6, .5), WHITE = M('trim', hex('#d8d4c8'), .6), RED = M('paint', hex('#9a3b2c'), .6);
  const ys = deret(-10, 10, 6), arm = 35 * Math.PI / 180, top = 2.3;
  L.push(`posts = ${multi('box(0.15,0.15,2.45)', ys.map(y => [0, y, 1.2]))} | add(${multi('box(0.15,0.12,0.12)', ys.map(y => [0, y, .05]))}) | ${CONC}`);
  L.push(`arms = ${multi(`box(0.1,0.1,0.7) | rot(0,${f(35)},0)`, ys.map(y => [.7 * Math.sin(arm) / 2, y, top + .7 * Math.cos(arm) / 2]))} | ${CONC}`);
  L.push(`braces = ${batang([0, -10, 1.8], [0, -8.6, 0], .05)} | add(${batang([0, 10, 1.8], [0, 8.6, 0], .05)}) | ${CONC}`);
  const zs = deret(.25, 2.2, 9), ar = deret(.22, .64, 3), strands = zs.map(z => [0, z]).concat(ar.map(d => [d * Math.sin(arm), top + d * Math.cos(arm)]));
  strands.forEach(([x, z], i) => L.push(`wire${i} = ${batang([x + .08, -10, z], [x + .08, 10, z], .007)} | ${WIRE}`));
  strands.forEach(([x, z], i) => L.push(`barbs${i} = ${multi('box(0.05,0.01,0.01) | rot(0,0,45)', deret(-9.8, 9.8, 50).map(y => [x + .08, y, z]))} | ${WIRE}`));
  // gulungan kawat spiral (concertina) di kaki sisi +x + patok
  const hel = []; for (let t = 0; t <= 80 * 2 * Math.PI; t += Math.PI / 6) { const y = -10 + 20 * t / (80 * 2 * Math.PI); hel.push([.9 + .42 * Math.cos(t), y, .45 + .42 * Math.sin(t)]); }
  for (let i = 0, k = 0; i < hel.length - 1; i += 239, k++) L.push(`coil${k} = tube(${pl(hel.slice(i, i + 240))}, r=0.006) | ${WIRE}`);   // tube maks 256 titik
  L.push(`pickets = ${multi('box(0.04,0.04,0.7)', deret(-10, 10, 11).map(y => [1.4, y, .3]))} | ${WIRE}`);
  L.push(`sign = box(0.02,0.6,0.42) | move(-0.09,2,1.4) | ${WHITE}`);
  L.push(`signborder = box(0.022,0.6,0.42) | move(-0.092,2,1.4) | cut(box(0.1,0.52,0.34) | move(-0.092,2,1.4)) | ${RED}`);
  return L;
}

export { bodi, tembusX, tembusY, seamV, seamH, lampuBulat, rodaJari, spakbor };
export const DARAT = { pikap, van, 'truk-30': truk30, 'senapan-mesin': senapanMesin, 'tangki-bbm': tangkiBbm, 'gudang-radar': gudangRadar, 'pagar-perbatasan': pagarPerbatasan };

if (import.meta.url === `file://${process.argv[1]}`) {
  fs.mkdirSync(OUT, { recursive: true });
  const only = process.argv.slice(2);
  for (const [k, fn] of Object.entries(DARAT)) if (!only.length || only.includes(k))
    fs.writeFileSync(`${OUT}/${k}.forma`, `# Kit darat YT-Perang — "${k}" (dibuat oleh tools/forma/kit-darat.mjs; edit generatornya, bukan file ini)\n` + (LONGGAR.has(k) ? '# forma: no-strict\n' : '') + fn().join('\n') + '\n');
  console.log('✔', Object.keys(DARAT).length, 'aset →', OUT);
}
