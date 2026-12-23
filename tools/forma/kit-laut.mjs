// Kit laut generik seri Opa Jenderal (Forma), ukuran 1:1 dalam meter, TANPA lambang/nomor/merek/huruf.
// Frame Forma: x = lebar, y = panjang (HALUAN/DEPAN di -y), z = atas; di engine depan menghadap +z (motion/kit/forma.js).
// Kapal: lunas di z = 0, garis air di z = T (sarat) → engine menurunkan aset sejauh T (tercatat per aset di bawah).
// Bagian bergerak = node r_<id>_* (pivot = tengah bbox, atau lewat opsi `poros`, koordinat engine):
//   kapal-patroli: r_meriam (senapan kembar haluan), r_senapan (senapan buritan) · kapal-tambang: r_prop
//   capit: r_jaril1..5 / r_jarir1..5 (lengan, WAJIB poros = CAPIT_POROS, putar sumbu z engine)
//   torpedo: r_propa / r_propb (baling-baling kontra, sumbu panjang) · periskop: r_gagangl / r_gagangr (gagang lipat)
//   derek-pelabuhan: r_bum (bum naik, poros DEREK_POROS), r_troli (geser sumbu panjang), r_spreader (naik-turun)
//   kapal-roro: r_ramp (ramp buritan, poros RORO_POROS), r_prop
// Pakai: node tools/forma/kit-laut.mjs [kunci…] → assets/forma/src/<kunci>.forma, lalu FORMA=… node tools/forma-build.mjs <kunci>
import fs from 'node:fs';
import { f, M, hex, pts2, P, multi } from './kit-kendaraan.mjs';
const OUT = 'assets/forma/src';
// Catatan warna: nilai Forma dibaca engine sebagai LINEAR (hex tampil lebih terang); hitam pekat pakai nilai linear langsung.
const LONGGAR = { has: () => true };   // banyak tempelan tipis (rel, jendela, garis blok) → bangun tanpa --strict

/* ---------- helper umum ---------- */
const PT = (x, y, z) => `(${f(x)},${f(y)},${f(z)})`;
const pl = a => `[${a.map(p => PT(...p)).join(',')}]`;
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const gabungAdd = a => a.reduce((x, y) => `${x} | add(${y})`);
const kotak = ([x, y, z, sx, sy, sz]) => `box(${f(sx)},${f(sy)},${f(sz)}) | move${P(x, y, z)}`;
const deret = (a, b, n) => Array.from({length: n}, (_, i) => n > 1 ? a + (b - a) * i / (n - 1) : (a + b) / 2);
const LAMPU = c => M('skyglass', c, .2), MERAH = LAMPU([.9, .08, .05]), HIJAU = LAMPU([.1, .8, .2]), PUTIH = LAMPU([.95, .95, .88]);
// banyak tabung lepas (rangka/tali) sebagai node terpisah: tanpa boolean (cepat, tidak bocor)
const banyak = (L, pre, arr, MAT) => arr.forEach((s, i) => L.push(`${pre}${i} = ${s} | ${MAT}`));
const batang = (a, b, r) => `tube(${pl([a, b])}, r=${f(r)})`;
// jendela/lubang di dinding menghadap ±x (bidang x = xs) berderet sepanjang y; dan menghadap ±y berderet sepanjang x
const jendX = (xs, y0, y1, z, n, w = 1, h = .8, t = .08) => multi(`box(${f(t)},${f(w)},${f(h)})`, deret(y0, y1, n).map(y => [xs, y, z]));
const jendY = (ys, x0, x1, z, n, w = 1, h = .8, t = .08) => multi(`box(${f(w)},${f(t)},${f(h)})`, deret(x0, x1, n).map(x => [x, ys, z]));
const jendXX = (hx, y0, y1, z, n, w, h, t) => `${jendX(hx, y0, y1, z, n, w, h, t)} | add(${jendX(-hx, y0, y1, z, n, w, h, t)})`;
// pagar: tiang tiap ±step + rel atas & tengah, dari titik a ke b (tinggi h)
const pagar = (a, b, h = 1.1, step = 1.5, r = .03) => { const [x0, y0, z0] = a, [x1, y1, z1] = b, n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0, z1 - z0) / step)), ps = [];
  for (let i = 0; i <= n; i++) { const k = i / n; ps.push([x0 + (x1 - x0) * k, y0 + (y1 - y0) * k, z0 + (z1 - z0) * k + h / 2]); }
  return `${multi(`cyl(${f(r)},${f(h)},segs=8)`, ps)} | add(${batang([x0, y0, z0 + h], [x1, y1, z1 + h], r)}) | add(${batang([x0, y0, z0 + h * .5], [x1, y1, z1 + h * .5], r * .8)})`; };
// tangga tegak (2 ibu tangga + anak tangga), ax = arah lebar tangga
const tangga = (x, y, z0, z1, w = .5, ax = 'x', r = .03, step = .3) => { const dx = ax === 'x' ? w / 2 : 0, dy = ax === 'x' ? 0 : w / 2, rungs = [];
  for (let z = z0 + step; z < z1 - .05; z += step) rungs.push([x, y, z]);
  return `${batang([x - dx, y - dy, z0], [x - dx, y - dy, z1], r)} | add(${batang([x + dx, y + dy, z0], [x + dx, y + dy, z1], r)}) | add(${multi(`cyl(${f(r * .7)},${f(w)},segs=6,axis=${ax})`, rungs)})`; };
// tangga miring (anak tangga papan + 2 pegangan) dari a (bawah) ke b (atas), lebar w sepanjang x
const trap = (a, b, w = .8, n = 10) => { const st = []; for (let i = 0; i <= n; i++) { const k = i / n; st.push([a[0], a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]); }
  return `${multi(`box(${f(w)},0.24,0.04)`, st)} | add(${batang([a[0] - w / 2, a[1], a[2] + .9], [b[0] - w / 2, b[1], b[2] + .9], .025)}) | add(${batang([a[0] + w / 2, a[1], a[2] + .9], [b[0] + w / 2, b[1], b[2] + .9], .025)})`; };
// menara rangka kisi: 4 kaki meruncing (setengah sisi a0 → a1), n tingkat horizontal + silang X tiap muka → node lepas
const rangka = (L, pre, cx, cy, z0, z1, a0, a1, n, r, MAT) => { const S = [[-1, -1], [1, -1], [1, 1], [-1, 1]], c = (k, [sx, sy]) => { const h = a0 + (a1 - a0) * k / n; return [cx + sx * h, cy + sy * h, z0 + (z1 - z0) * k / n]; }, a = [];
  S.forEach(s => a.push(batang(c(0, s), c(n, s), r)));
  for (let k = 1; k <= n; k++) for (let j = 0; j < 4; j++) a.push(batang(c(k, S[j]), c(k, S[(j + 1) % 4]), r * .6));
  for (let k = 0; k < n; k++) for (let j = 0; j < 4; j++) a.push(batang(c(k, S[j]), c(k + 1, S[(j + 1) % 4]), r * .45), batang(c(k, S[(j + 1) % 4]), c(k + 1, S[j]), r * .45));
  banyak(L, pre, a, MAT); return a.length; };
// sekoci + dewi-dewi (davit) di sisi s (±1), titik (x,y,z) = dudukan
const sekoci = (L, nama, pos, MAT, TUTUP, BESI, pj = 7, lb = 2.4) => {
  L.push(`${nama} = ${multi(`sphere(1, segs=24) | scale(${f(lb / 2)},${f(pj / 2)},${f(lb * .32)}) | cut(box(${f(lb * 2)},${f(pj * 2)},${f(lb)}) | move(0,0,${f(lb * .5)}))`, pos.map(([x, y, z]) => [x, y, z]))} | ${MAT}`);
  L.push(`${nama}tutup = ${multi(`box(${f(lb * .8)},${f(pj * .85)},0.14) | bevel(vertical,0.3)`, pos.map(([x, y, z]) => [x, y, z + .05]))} | ${TUTUP}`);
  L.push(`${nama}davit = ${multi(`arc_tube(center=(0,0,0), rx=${f(lb * .55)}, rz=${f(lb * .9)}, start=-90, end=40, r=${f(lb * .035)})`, pos.flatMap(([x, y, z]) => [[x + Math.sign(x) * lb * .45, y - pj * .32, z + lb * .1], [x + Math.sign(x) * lb * .45, y + pj * .32, z + lb * .1]]))} | ${BESI}`); };

/* ---------- LAMBUNG kapal: loft garis air (waterline) di sumbu z ----------
   o: LP (panjang), B (lebar), D (tinggi geladak di tengah), T (sarat), e (panjang masuk haluan, fraksi), rake (kaki haluan mundur di lunas),
   g0 (lebar relatif di lunas: 0,3 = V tajam, 0,95 = datar), zb (tinggi bilga), tr (lebar transom relatif), flare (melebar ke atas),
   sheer(y) (naik/turun garis geladak relatif D), dk (tebal geladak). Hasil: node bottom (di bawah boot), boot (garis air), hull, deck.
   Mengembalikan fungsi bantu: hb(y, z) setengah lebar, dz(y) tinggi geladak, yb/ys(z) ujung haluan/buritan. */
function lambung(L, o, MAT) {
  const {LP, B, D, T, e = .3, rake = 0, g0 = .6, zb = 1, tr = .85, flare = 0, N = 30, segs = 64, sheer = () => 0, dk = .12, bt = .2, pre = ''} = o, HB = B / 2;
  const yb = z => -LP / 2 + rake * Math.pow(1 - Math.min(1, z / D), 1.6), ys = () => LP / 2;
  const gz = z => z < zb ? g0 + (1 - g0) * Math.sin(Math.PI / 2 * z / zb) : 1 + flare * (z - zb) / Math.max(1, D - zb);
  const bowf = t => { const tb = Math.min(1, t / e); return Math.pow(Math.sin(Math.PI / 2 * tb), .85); };
  const stf = t => t > .86 ? 1 - (1 - tr) * Math.pow((t - .86) / .14, 2) : 1;
  const hbT = (t, z) => Math.max(.02, HB * gz(z) * bowf(t) * stf(t));
  const wl = (z, k = 1) => { const y0 = yb(z), y1 = ys(z), s = []; for (let i = 0; i <= N; i++) { const t = i / N; s.push([hbT(t, z), y0 + (y1 - y0) * t]); }
    const xs = s[N][0], tran = [[xs * .5, y1], [0, y1], [-xs * .5, y1]], full = s.concat(tran, s.slice().reverse().map(([x, y]) => [-x, y]));
    return full.map(([x, y]) => [x * k, y * (1 + (k - 1) * .25)]); };
  const lof = (zs, k = 1) => `loft([${zs.map(z => `(${f(z)}, ${pts2(wl(z, k))})`).join(', ')}], segs=${segs})`;
  const maxS = Math.max(0, ...deret(-LP / 2, LP / 2, 41).map(sheer)), top = D + maxS + .05;
  const side = dz => { const p = [[-LP / 2 - 8, -5]]; deret(-LP / 2 - 3, LP / 2 + 3, 61).forEach(y => p.push([y, D + sheer(y) + dz])); p.push([LP / 2 + 8, -5]); return p; };
  const sideAt = (dz, g = 0) => `extrude2d(${pts2(side(dz))}, z0=${f(-B - g)}, z1=${f(B + g)}) | rot(90,0,90)`;
  const zsB = [0, .05, .15, .3, .5, .75, 1].map(k => k * (T - bt)).filter((z, i, a) => i === 0 || z > a[i - 1] + 1e-4);
  if (zb < T - bt && !zsB.some(z => Math.abs(z - zb) < .01)) { zsB.push(zb); zsB.sort((a, b) => a - b); }
  const zsT = deret(T + bt, top, Math.max(2, Math.ceil((top - T - bt) / (D / 4)) + 1));
  L.push(`${pre}bottom = ${lof(zsB)} | ${MAT.bottom}`);
  L.push(`${pre}boot = ${lof([T - bt, T, T + bt])} | ${MAT.boot}`);   // garis luar SAMA dengan lambung: versi 1,004× dulu menonjolkan tutup pita jadi "anak tangga" berkilau di garis air
  if (MAT.atas) {   // topsides dua warna: bawah (sampai zA) + atas
    const zA = MAT.zA, zs1 = deret(T + bt, zA, Math.max(2, Math.ceil((zA - T - bt) / 3) + 1)), zs2 = deret(zA, top, Math.max(2, Math.ceil((top - zA) / 4) + 1));
    L.push(`${pre}hull = ${lof(zs1)} | ${MAT.hull}`);
    L.push(`${pre}hullatas = ${lof(zs2)} | intersect(${sideAt(-dk)}) | ${MAT.atas}`);
    L.push(`${pre}deck = ${lof(zs2)} | intersect(${sideAt(0)} | cut(${sideAt(-dk, 1)})) | ${MAT.deck}`);
  } else {
    L.push(`${pre}hull = ${lof(zsT)} | intersect(${sideAt(-dk)}) | ${MAT.hull}`);
    L.push(`${pre}deck = ${lof(zsT)} | intersect(${sideAt(0)} | cut(${sideAt(-dk, 1)})) | ${MAT.deck}`);
  }
  const hb = (y, z) => { const y0 = yb(z), y1 = ys(z); return hbT(Math.min(1, Math.max(0, (y - y0) / (y1 - y0))), z); };
  return {hb, dz: y => D + sheer(y), yb, ys, HB, lof};
}
// garis sepanjang tepi lambung (rel gosok / pagar tepi) di ketinggian zf(y), offset keluar d
const tepi = (H, y0, y1, zf, d, n, s) => deret(y0, y1, n).map(y => [s * (H.hb(y, zf(y)) + d), y, zf(y)]);
const polyTube = (pts, r) => `tube(${pl(pts)}, r=${f(r)})`;

/* ---------- KAPAL PATROLI SUNGAI generik akhir 60-an (004) ----------
   P 9,8 × L 3,5 m, lambung fiberglass V, geladak z ≈ 1,3 m, sarat 0,55 m (engine menurunkan 0,55 m). Tanpa nomor/lambang.
   Detail: rumah kemudi (3 kaca depan + 2 kaca samping per sisi), kanopi kanvas di 4 tiang, bak senapan haluan (r_meriam),
   senapan buritan di pedestal (r_senapan), tiang radar + kubah + 2 antena cambuk, 4 corong pengeras suara, 2 palka mesin berkisi,
   2 nosel jet air, rel gosok, 4 bolder (cleat), 2 pelampung, lampu navigasi. */
function kapalPatroli() {
  const L = [], HULLC = M('paint', hex('#4f5a4c'), .6, .1), DECK = M('olive', hex('#5c6453'), .9), RED = M('paint', hex('#3a3f37'), .7),
    BOOT = M('black', [.02, .02, .022], .6), CAB = M('olive', hex('#56604f'), .7, .05), CANV = M('canvas', hex('#626049'), .95), GLASS = M('glass', [.1, .13, .16], .05, .3),
    GUN = M('iron', hex('#2c2e2c'), .45, .6), STEEL = M('zinc', hex('#5d625c'), .5, .4), RUB = M('rubber', [.03, .03, .03], .85), BUOY = M('paint', hex('#c4672e'), .7),
    HORN = M('trim', hex('#b9b6aa'), .55, .2), DARK = M('black', [.03, .03, .03], .6);
  const H = lambung(L, {LP: 9.8, B: 3.5, D: 1.3, T: .55, e: .42, rake: 1.1, g0: .28, zb: .75, tr: .9, flare: .06, sheer: y => .3 * smooth(-2, -4.9, y), dk: .06, bt: .06, segs: 48},
    {bottom: RED, boot: BOOT, hull: HULLC, deck: DECK});
  const D = 1.3;
  // rel gosok karet sepanjang tepi geladak (2 sisi)
  [-1, 1].forEach((s, i) => L.push(`rub${i} = ${polyTube(tepi(H, -4.75, 4.85, y => H.dz(y) - .12, .03, 18, s), .045)} | ${RUB}`));
  // rumah kemudi + kaca (3 depan, 2 per sisi) + atap
  const yc0 = -1.5, yc1 = .5, zc = D + .7;
  L.push(`cabin = box(1.9,${f(yc1 - yc0)},1.4) | bevel(vertical,0.12) | move(0,${f((yc0 + yc1) / 2)},${f(zc)}) | ${CAB}`);
  L.push(`cabwin = ${jendY(yc0 - .01, -.6, .6, zc + .3, 3, .5, .45, .06)} | add(${jendXX(.96, yc0 + .45, yc1 - .45, zc + .3, 2, .6, .45, .06)}) | ${GLASS}`);
  L.push(`cabwinframe = ${jendY(yc0 - .02, -.6, .6, zc + .3, 3, .58, .53, .03)} | cut(${jendY(yc0 - .02, -.6, .6, zc + .3, 3, .48, .43, .2)}) | ${STEEL}`);
  L.push(`cabroof = box(2.05,${f(yc1 - yc0 + .15)},0.08) | move(0,${f((yc0 + yc1) / 2)},${f(D + 1.44)}) | ${STEEL}`);
  L.push(`cabdoor = box(0.6,0.04,1.15) | move(0,${f(yc1 + .01)},${f(D + .6)}) | ${STEEL}`);
  // kanopi kanvas di belakang rumah kemudi pada 4 tiang + pegangan atap
  L.push(`canopy = box(2.3,2.5,0.06) | bevel(vertical,0.1) | move(0,${f(yc1 + 1.25)},${f(D + 1.95)}) | ${CANV}`);
  L.push(`canposts = ${multi('cyl(0.025,1.95,segs=8)', [[-1.05, yc1 + .15, D + .97], [1.05, yc1 + .15, D + .97], [-1.05, yc1 + 2.35, D + .97], [1.05, yc1 + 2.35, D + .97]])} | ${STEEL}`);
  L.push(`grabrail = ${batang([-.95, yc0 + .1, D + 1.55], [-.95, yc1 - .1, D + 1.55], .02)} | add(${batang([.95, yc0 + .1, D + 1.55], [.95, yc1 - .1, D + 1.55], .02)}) | ${STEEL}`);
  // tiang radar A + kubah + 2 antena cambuk + lampu tiang
  L.push(`radarmast = ${batang([-.7, yc1 - .2, D + 1.48], [0, yc1 - .2, D + 2.5], .035)} | add(${batang([.7, yc1 - .2, D + 1.48], [0, yc1 - .2, D + 2.5], .035)}) | ${STEEL}`);
  L.push(`radome = cyl(0.3,0.26,segs=24) | add(sphere(0.3,segs=24) | scale(1,1,0.35) | move(0,0,0.13)) | move(0,${f(yc1 - .2)},${f(D + 2.62)}) | ${HORN}`);
  L.push(`whips = ${batang([-.85, yc1 + .1, D + 1.5], [-1.1, yc1 + .6, D + 4.0], .012)} | add(${batang([.85, yc1 + .1, D + 1.5], [1.1, yc1 + .6, D + 4.0], .012)}) | ${DARK}`);
  L.push(`mastlight = sphere(0.06,segs=10) | move(0,${f(yc1 - .2)},${f(D + 2.85)}) | ${PUTIH}`);
  // 4 corong pengeras suara di batang atas kanopi (2 ke kiri, 2 ke kanan)
  const horn = 'cone(0.07,0.26,0.5,segs=18) | rot(0,90,0)';
  L.push(`spkbar = ${batang([-.9, yc1 + .7, D + 2.08], [.9, yc1 + .7, D + 2.08], .03)} | add(${batang([-.9, yc1 + 1.5, D + 2.08], [.9, yc1 + 1.5, D + 2.08], .03)}) | ${STEEL}`);
  L.push(`spk = ${multi(horn, [[.55, yc1 + .7, D + 2.3], [.55, yc1 + 1.5, D + 2.3]])} | add(${multi(horn + ' | rot(0,0,180)', [[-.55, yc1 + .7, D + 2.3], [-.55, yc1 + 1.5, D + 2.3]])}) | ${HORN}`);
  L.push(`spkmouth = ${multi('cyl(0.22,0.02,segs=18,axis=x)', [[.81, yc1 + .7, D + 2.3], [.81, yc1 + 1.5, D + 2.3], [-.81, yc1 + .7, D + 2.3], [-.81, yc1 + 1.5, D + 2.3]])} | ${DARK}`);
  // bak senapan haluan (pipe) + senapan mesin kembar = part r_meriam
  const yg = -3.0, zg = H.dz(yg);
  L.push(`guntub = pipe(0.62,0.55,0.85,segs=32) | move(0,${f(yg)},${f(zg + .42)}) | ${CAB}`);
  L.push(`guntubrim = torus(0.585,0.045,segs=32) | move(0,${f(yg)},${f(zg + .86)}) | ${STEEL}`);
  L.push(`r_meriam_cradle = box(0.36,0.5,0.28) | move(0,${f(yg)},${f(zg + 1.05)}) | add(cyl(0.06,0.5,segs=12) | move(0,${f(yg + .05)},${f(zg + .72)})) | ${GUN}`);
  L.push(`r_meriam_laras = ${multi('cyl(0.035,1.3,segs=10,axis=y)', [[-.1, yg - .75, zg + 1.1], [.1, yg - .75, zg + 1.1]])} | add(${multi('cyl(0.06,0.5,segs=12,axis=y)', [[-.1, yg - .25, zg + 1.1], [.1, yg - .25, zg + 1.1]])}) | ${GUN}`);
  L.push(`r_meriam_peluru = ${multi('box(0.14,0.3,0.2)', [[-.3, yg, zg + 1.0], [.3, yg, zg + 1.0]])} | add(box(0.5,0.05,0.35) | move(0,${f(yg + .25)},${f(zg + 1.25)})) | ${STEEL}`);
  // senapan buritan di pedestal + perisai = part r_senapan
  const ya = 3.9;
  L.push(`pedestal = cyl(0.08,0.85,segs=12) | move(0,${f(ya)},${f(D + .42)}) | ${STEEL}`);
  L.push(`r_senapan_badan = box(0.14,0.7,0.16) | move(0,${f(ya - .1)},${f(D + .95)}) | add(cyl(0.025,0.9,segs=10,axis=y) | move(0,${f(ya - .9)},${f(D + .97)})) | add(box(0.5,0.04,0.38) | move(0,${f(ya - .35)},${f(D + 1.0)})) | ${GUN}`);
  // 2 palka mesin berkisi (6 bilah tiap palka)
  [-.6, .6].forEach((x, i) => { L.push(`hatch${i} = box(0.9,1.5,0.1) | bevel(vertical,0.05) | move(${f(x)},2.75,${f(D + .05)}) | ${CAB}`);
    L.push(`louver${i} = ${multi('box(0.7,0.08,0.06) | rot(30,0,0)', deret(2.2, 3.3, 6).map(y => [x, y, D + .12]))} | ${STEEL}`); });
  // 2 nosel jet air di transom + bolder + pelampung + mata tunda
  L.push(`jets = ${multi('cyl(0.16,0.35,segs=18,axis=y)', [[-.55, 4.98, .38], [.55, 4.98, .38]])} | add(${multi('box(0.34,0.12,0.3) | bevel(vertical,0.08)', [[-.55, 5.18, .38], [.55, 5.18, .38]])}) | ${STEEL}`);
  L.push(`jetmouth = ${multi('cyl(0.12,0.02,segs=16,axis=y)', [[-.55, 5.16, .38], [.55, 5.16, .38]])} | ${DARK}`);
  L.push(`cleats = ${multi('box(0.08,0.28,0.06) | bevel(vertical,0.03)', [[-1.45, -2.2, H.dz(-2.2) + .03], [1.45, -2.2, H.dz(-2.2) + .03], [-1.55, 4.2, D + .03], [1.55, 4.2, D + .03]])} | ${STEEL}`);
  L.push(`buoys = ${multi('torus(0.26,0.06,segs=20) | rot(0,90,0)', [[-.98, yc0 + 1.0, zc - .05], [.98, yc0 + 1.0, zc - .05]])} | ${BUOY}`);
  L.push(`toweye = torus(0.06,0.018,segs=12) | rot(90,0,0) | move(0,-4.92,${f(H.dz(-4.9) - .2)}) | ${STEEL}`);
  L.push(`navl = sphere(0.045,segs=10) | move(-0.97,${f(yc0 + .1)},${f(D + 1.25)}) | ${MERAH}`);
  L.push(`navr = sphere(0.045,segs=10) | move(0.97,${f(yc0 + .1)},${f(D + 1.25)}) | ${HIJAU}`);
  return L;
}

/* ---------- KAPAL TAMBANG LAUT DALAM generik 70-an (005) ----------
   P 189 × L 35 m, geladak z = 15, sarat 9,5 m (engine menurunkan 9,5 m). Lambung gelap, boot hitam, bawah merah, bangunan putih.
   Detail: bangunan haluan 4 tingkat + anjungan bersayap (jendela per tingkat), tiang radar 2 platform, menara bor kisi 10 tingkat
   di platform gimbal, 2 kaki dok (silinder bercincin + tangga), rak pipa 2 × 12 pipa, 2 derek geladak, bangunan buritan 3 tingkat,
   2 cerobong berujung hitam, helipad bercincin, 4 sekoci + davit, pagar tepi, lubang jangkar, kemudi + r_prop. */
function kapalTambang() {
  const L = [], LP = 189, D = 15, T = 9.5;
  const HULL = M('paint', hex('#3b434c'), .7, .2), BOOT = M('black', [.02, .02, .024], .6), RED = M('rust', hex('#7a2e22'), .8), DECK = M('zinc', hex('#6b6a62'), .85, .1),
    WHITE = M('olive', hex('#d6d3c9'), .75, .05), GLASS = M('glass', [.1, .13, .16], .05, .3), FUN = M('trim', hex('#3f4244'), .6, .2), BLK = M('black', [.02, .02, .02], .6),
    DERR = M('iron', hex('#c9bf9f'), .6, .3), STEEL = M('zinc', hex('#6f7377'), .55, .4), PIPE = M('rust', hex('#7d5a3e'), .8, .2), BOAT = M('paint', hex('#c4672e'), .7),
    CANV = M('canvas', hex('#d9d3c0'), .9), YEL = M('paint', hex('#c9a43c'), .6), BRASS = M('brass', hex('#a8864a'), .35, .8);
  const H = lambung(L, {LP, B: 35, D, T, e: .22, rake: 7, g0: .92, zb: 2.5, tr: .8, sheer: y => 3 * Math.pow(smooth(-60, -94.5, y), 1.3), dk: .3, bt: .45},
    {bottom: RED, boot: BOOT, hull: HULL, deck: DECK});
  const HB = 17.5;
  // pagar tepi geladak (dua sisi, bagian lurus)
  [-1, 1].forEach((s, i) => L.push(`rail${i} = ${pagar([s * (HB - .4), -52, D], [s * (HB - .4), 70, D], 1.1, 3, .05)} | ${STEEL}`));
  L.push(`railbow = ${polyTube(tepi(H, -92, -54, y => H.dz(y) + 1.1, -.4, 14, 1), .05)} | add(${polyTube(tepi(H, -92, -54, y => H.dz(y) + 1.1, -.4, 14, -1), .05)}) | ${STEEL}`);
  // bangunan haluan: 4 tingkat + anjungan bersayap
  const yF = -62, tiers = [[30, 20, 3.2], [28, 18, 3], [26, 15, 3], [22, 12, 3]]; let z = D;
  tiers.forEach(([w, d, h], i) => { const yc = yF + 2 + (20 - d) / 2;
    L.push(`fwd${i} = box(${w},${d},${h}) | bevel(vertical,0.6) | move(0,${f(yc)},${f(z + h / 2)}) | ${WHITE}`);
    L.push(`fwdwin${i} = ${jendXX(w / 2 + .02, yc - d / 2 + 1.5, yc + d / 2 - 1.5, z + h * .58, Math.floor(d / 2.2), 1.1, .9, .1)} | add(${jendY(yc - d / 2 - .02, -w / 2 + 2, w / 2 - 2, z + h * .58, Math.floor(w / 2.4), 1.1, .9, .1)}) | ${GLASS}`);
    L.push(`fwddeck${i} = box(${f(w + .6)},${f(d + .6)},0.25) | move(0,${f(yc)},${f(z + h + .12)}) | ${WHITE}`);
    z += h + .25; });
  const zB = z, yBr = yF + 8;
  L.push(`bridge = box(36,8,3) | bevel(vertical,0.5) | move(0,${f(yBr)},${f(zB + 1.5)}) | ${WHITE}`);
  L.push(`bridgewin = ${jendY(yBr - 4.02, -16, 16, zB + 1.9, 17, 1.5, 1.3, .1)} | add(${jendXX(18.02, yBr - 2.5, yBr + 2.5, zB + 1.9, 3, 1.4, 1.3, .1)}) | ${GLASS}`);
  L.push(`bridgeroof = box(37,9,0.35) | move(0,${f(yBr)},${f(zB + 3.2)}) | ${WHITE}`);
  L.push(`bridgerail = ${pagar([-17.5, yBr - 4.3, zB + 3.35], [17.5, yBr - 4.3, zB + 3.35], 1.0, 2.5, .04)} | ${STEEL}`);
  // tiang radar: tiang + 2 platform + batang radar + kubah + lampu
  const zM = zB + 3.4;
  L.push(`mast = cyl(0.45,14,segs=16) | move(0,${f(yBr + 1)},${f(zM + 7)}) | add(cyl(0.25,5,segs=12) | move(0,${f(yBr + 1)},${f(zM + 16.5)})) | ${WHITE}`);
  L.push(`mastplat = ${multi('cyl(1.8,0.2,segs=24)', [[0, yBr + 1, zM + 5], [0, yBr + 1, zM + 10.5]])} | add(${multi('box(8,0.5,0.4)', [[0, yBr + 1, zM + 12.5]])}) | ${STEEL}`);
  L.push(`radar = box(5.5,0.3,0.35) | move(0,${f(yBr + 1)},${f(zM + 11.4)}) | add(sphere(0.9,segs=20) | move(0,${f(yBr + 1)},${f(zM + 14.2)})) | ${WHITE}`);
  L.push(`masttop = sphere(0.25,segs=10) | move(0,${f(yBr + 1)},${f(zM + 19.1)}) | ${PUTIH}`);
  L.push(`navl = sphere(0.3,segs=10) | move(-18.2,${f(yBr)},${f(zB + 2.6)}) | ${MERAH}`);
  L.push(`navr = sphere(0.3,segs=10) | move(18.2,${f(yBr)},${f(zB + 2.6)}) | ${HIJAU}`);
  L.push(`fwdladder = ${trap([12.5, yF - .5, D], [12.5, yF + 3.5, D + 3.4], 1, 12)} | add(${trap([-12.5, yF - .5, D], [-12.5, yF + 3.5, D + 3.4], 1, 12)}) | ${STEEL}`);
  // platform gimbal + menara bor kisi 10 tingkat + blok mahkota
  const yD = 4;
  L.push(`gimbal = cyl(11,2.2,segs=48) | move(0,${f(yD)},${f(D + 1.1)}) | add(torus(11,0.5,segs=48) | move(0,${f(yD)},${f(D + 2.2)})) | ${STEEL}`);
  L.push(`gimbalbase = box(22,22,1.6) | bevel(vertical,1.2) | move(0,${f(yD)},${f(D + 3)}) | ${YEL}`);
  rangka(L, 'derrick', 0, yD, D + 3.8, D + 70, 8, 2.2, 10, .42, DERR);
  L.push(`crown = box(6,6,3) | move(0,${f(yD)},${f(D + 71.5)}) | add(box(3,3,2.5) | move(0,${f(yD)},${f(D + 74.2)})) | ${DERR}`);
  L.push(`derrickdeck = ${multi('box(17,17,0.3)', [[0, yD, D + 3.8 + 66.2 * .3]])} | cut(box(9,9,2) | move(0,${f(yD)},${f(D + 3.8 + 66.2 * .3)})) | ${STEEL}`);
  L.push(`derricklad = ${tangga(8.6 - (8 - 2.2) * .02, yD - 8.6, D + 3.8, D + 3.8 + 66.2 * .3, .6, 'x', .05, .4)} | ${STEEL}`);
  // 2 kaki dok: silinder + 4 cincin + tangga
  [-26, 34].forEach((y, i) => { L.push(`dockleg${i} = cyl(3.2,34,segs=40) | move(0,${f(y)},${f(D + 17)}) | add(cyl(2.2,4,segs=32) | move(0,${f(y)},${f(D + 36)})) | ${YEL}`);
    L.push(`docklegring${i} = ${multi('pipe(3.45,3.1,0.6,segs=40)', deret(D + 4, D + 31, 4).map(zz => [0, y, zz]))} | ${STEEL}`);
    L.push(`docklegladder${i} = ${tangga(3.45, y, D, D + 33, .6, 'y', .05, .4)} | ${STEEL}`); });
  // rak pipa: 2 rak × 12 pipa (3 lapis × 4) + tiang rak
  [-9.5, 9.5].forEach((x, i) => { const ps = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) ps.push([x - 2.4 + c * 1.6, 54, D + 1.2 + r * 1.35]);
    L.push(`pipes${i} = ${multi('pipe(0.6,0.45,27,segs=18,axis=y)', ps)} | ${PIPE}`);
    L.push(`pipeends${i} = ${multi('cyl(0.45,0.1,segs=18,axis=y)', ps.map(([a, b, c]) => [a, b - 13.4, c]))} | ${BLK}`);
    L.push(`rack${i} = ${multi('box(0.4,0.4,4.6)', [-12, -4, 4, 12].flatMap(d => [[x - 3.6, 54 + d, D + 2.3], [x + 3.6, 54 + d, D + 2.3]]))} | add(${multi('box(7.6,0.4,0.4)', [-12, -4, 4, 12].map(d => [x, 54 + d, D + .4]))}) | ${YEL}`); });
  // 2 derek geladak: tiang + kabin + bum (2 batang + 6 palang) + kait
  [[-12, -40, 1], [12, 30, -1]].forEach(([x, y, s], i) => { L.push(`crane${i} = cyl(1.4,6,segs=24) | move(${x},${y},${f(D + 3)}) | add(box(3.4,4,3) | bevel(vertical,0.5) | move(${x},${y},${f(D + 7.5)})) | ${YEL}`);
    L.push(`cranewin${i} = box(3.5,0.1,1.2) | move(${x},${f(y - 2.02)},${f(D + 8)}) | ${GLASS}`);
    const a = [x - .8, y, D + 7], b = [x + .8, y, D + 7], tip = [x + s * 6, y + 22 * (s > 0 ? 1 : -1), D + 18];
    const ab = [batang(a, tip, .3), batang(b, tip, .3)]; for (let k = 1; k <= 6; k++) { const q = k / 7, pa = a.map((v, j) => v + (tip[j] - v) * q), pb = b.map((v, j) => v + (tip[j] - v) * q); ab.push(batang(pa, pb, .15)); }
    banyak(L, `craneboom${i}_`, ab, YEL);
    L.push(`cranehook${i} = ${batang(tip, [tip[0], tip[1], D + 8], .04)} | add(box(0.8,0.8,1) | move(${f(tip[0])},${f(tip[1])},${f(D + 7.5)})) | ${STEEL}`); });
  // bangunan buritan 3 tingkat + jendela + 2 cerobong + helipad + 4 sekoci
  const yA = 78; z = D;
  [[30, 18, 3.4], [26, 15, 3.2], [20, 11, 3.2]].forEach(([w, d, h], i) => { const yc = yA + (18 - d) / 2;
    L.push(`aft${i} = box(${w},${d},${h}) | bevel(vertical,0.6) | move(0,${f(yc)},${f(z + h / 2)}) | ${WHITE}`);
    L.push(`aftwin${i} = ${jendXX(w / 2 + .02, yc - d / 2 + 1.5, yc + d / 2 - 1.5, z + h * .58, Math.floor(d / 2.2), 1.1, .9, .1)} | add(${jendY(yc - d / 2 - .02, -w / 2 + 2, w / 2 - 2, z + h * .58, Math.floor(w / 2.6), 1.1, .9, .1)}) | ${GLASS}`);
    L.push(`aftdeck${i} = box(${f(w + .6)},${f(d + .6)},0.25) | move(0,${f(yc)},${f(z + h + .12)}) | ${WHITE}`); z += h + .25; });
  [-5, 5].forEach((x, i) => { L.push(`funnel${i} = cyl(2.2,9,segs=32) | scale(0.75,1,1) | move(${x},${yA + 13},${f(z + 4.5)}) | ${WHITE}`);
    L.push(`funtop${i} = pipe(1.68,1.3,1.6,segs=32) | scale(1,1.33,1) | move(${x},${yA + 13},${f(z + 9.8)}) | ${BLK}`); });
  L.push(`helipad = cyl(11,0.4,segs=48) | move(0,${f(yA + 2)},${f(z + .8)}) | ${DECK}`);
  L.push(`helimark = pipe(7,6.4,0.06,segs=48) | move(0,${f(yA + 2)},${f(z + 1.02)}) | add(pipe(10.8,10.4,0.06,segs=48) | move(0,${f(yA + 2)},${f(z + 1.02)})) | ${CANV}`);
  L.push(`heliposts = ${multi('cyl(0.3,0.9,segs=10)', [[-8, yA - 6, z + .2], [8, yA - 6, z + .2], [-8, yA + 9, z + .2], [8, yA + 9, z + .2]])} | ${STEEL}`);
  L.push(`helinet = ${pagar([-11.2, yA - 5, z + 1], [-11.2, yA + 9, z + 1], .6, 2, .04)} | add(${pagar([11.2, yA - 5, z + 1], [11.2, yA + 9, z + 1], .6, 2, .04)}) | ${STEEL}`);
  sekoci(L, 'boats', [[-16.5, yA + 3, D + 4.6], [-16.5, yA + 11, D + 4.6], [16.5, yA + 3, D + 4.6], [16.5, yA + 11, D + 4.6]], BOAT, BOAT, STEEL, 7, 2.6);
  // lubang jangkar + jangkar, bolder tambat, kemudi + baling-baling (r_prop)
  L.push(`hawse = ${multi('cyl(0.9,0.6,segs=20,axis=x)', [[-10.5, -87, D + 1.2], [10.5, -87, D + 1.2]])} | ${BLK}`);
  L.push(`anchors = ${multi('box(0.5,1.2,2.6) | bevel(vertical,0.2)', [[-10.9, -87, D - .9], [10.9, -87, D - .9]])} | ${BLK}`);
  L.push(`bollards = ${multi('cyl(0.45,1.0,segs=14)', [[-14, -70, D + .5], [-14, -66, D + .5], [14, -70, D + .5], [14, -66, D + .5], [-14, 90, D + .5], [14, 90, D + .5]])} | ${STEEL}`);
  L.push(`rudder = box(0.9,6,8) | bevel(vertical,0.3) | move(0,${f(LP / 2 + 1)},5) | ${RED}`);
  L.push(`r_prop_hub = cyl(0.9,1.8,segs=20,axis=y) | move(0,${f(LP / 2 - 4)},4.2) | ${BRASS}`);
  L.push(`r_prop_blades = box(0.3,0.8,3.1) | move(0,0,1.7) | rot(0,18,0) | radial(4, r=0, axis=y) | move(0,${f(LP / 2 - 4)},4.2) | ${BRASS}`);
  return L;
}

/* ---------- CAPIT RAKSASA penggenggam (005) ----------
   ±54 × 16 × 19 m. Rangka punggung (2 balok kotak + 7 palang + silang), 4 kaki pecah (breakout), soket pipa + kuk gimbal di atas,
   5 pasang lengan lengkung = part r_jaril1..5 / r_jarir1..5 (engsel di balok atas, WAJIB poros CAPIT_POROS, putar sumbu z engine)
   masing-masing dengan silinder hidrolik. Kuning tua kusam. */
const CAPIT_Y = [-21, -10.5, 0, 10.5, 21];
export const CAPIT_POROS = Object.fromEntries(CAPIT_Y.flatMap((y, i) => [['jaril' + (i + 1), [-5, 15.5, -y]], ['jarir' + (i + 1), [5, 15.5, -y]]]));
function capit() {
  const L = [], FRAME = M('paint', hex('#8e7a43'), .7, .15), ARM = M('paint', hex('#7f6c3a'), .7, .2), STEEL = M('zinc', hex('#5f6266'), .5, .5),
    CHROME = M('chrome', hex('#b5b8ba'), .3, .8), BLK = M('black', [.03, .03, .03], .6);
  L.push(`beams = ${multi('box(1.8,54,2.6) | bevel(vertical,0.3)', [[-5, 0, 16.5], [5, 0, 16.5]])} | ${FRAME}`);
  L.push(`crossbeams = ${multi('box(8.2,1.4,1.8)', deret(-26, 26, 7).map(y => [0, y, 16.5]))} | ${FRAME}`);
  banyak(L, 'brace', deret(-26, 26, 7).slice(0, 6).flatMap((y, i, a) => { const y2 = y + 52 / 6; return [batang([-4.2, y, 17.4], [4.2, y2, 17.4], .22), batang([4.2, y, 17.4], [-4.2, y2, 17.4], .22)]; }), FRAME);
  L.push(`legs = ${multi('box(1.4,1.4,15)', [[-6.2, -25, 8], [6.2, -25, 8], [-6.2, 25, 8], [6.2, 25, 8]])} | add(${multi('box(2.6,2.6,0.6)', [[-6.2, -25, .3], [6.2, -25, .3], [-6.2, 25, .3], [6.2, 25, .3]])}) | ${FRAME}`);
  L.push(`legbrace = ${batang([-6.2, -25, 2], [-6.2, -14, 15.2], .3)} | add(${batang([6.2, -25, 2], [6.2, -14, 15.2], .3)}) | add(${batang([-6.2, 25, 2], [-6.2, 14, 15.2], .3)}) | add(${batang([6.2, 25, 2], [6.2, 14, 15.2], .3)}) | ${FRAME}`);
  L.push(`socket = cyl(1.4,3.5,segs=28) | move(0,0,19.5) | add(cyl(0.7,4,segs=20) | move(0,0,23)) | ${STEEL}`);
  L.push(`yoke = box(5,1.2,2.4) | move(0,0,18.6) | add(${multi('cyl(0.5,1.6,segs=16,axis=y)', [[-2.2, 0, 18.6], [2.2, 0, 18.6]])}) | ${FRAME}`);
  L.push(`hosereel = ${multi('cyl(1.0,0.8,segs=24,axis=x)', [[-2.6, -8, 18.4], [2.6, -8, 18.4]])} | ${BLK}`);
  L.push(`rivets = ${multi('sphere(0.12,segs=8)', deret(-26, 26, 14).flatMap(y => [[-5.92, y, 17.4], [5.92, y, 17.4], [-5.92, y, 15.6], [5.92, y, 15.6]]))} | ${STEEL}`);
  CAPIT_Y.forEach((y, i) => [-1, 1].forEach(s => { const id = (s < 0 ? 'jaril' : 'jarir') + (i + 1), x0 = s * 5;
    // lengan lengkung: busur elips dari engsel atas, keluar lalu melengkung ke bawah-dalam
    // busur: x = cx + rx·cos a, z = cz + rz·sin a; kiri 95°→300° (keluar, turun, lalu menekuk ke dalam di bawah rangka), kanan cermin
    const cx = x0 - s * .3, ar = s < 0 ? `start=95, end=300` : `start=-120, end=85`, ae = (s < 0 ? 300 : -120) * Math.PI / 180;
    L.push(`r_${id}_lengan = arc_tube(center=(${f(cx)},${f(y)},8.2), rx=7.5, rz=7.4, ${ar}, r=0.55) | ${ARM}`);
    L.push(`r_${id}_jari = box(1.0,1.5,2.4) | bevel(vertical,0.3) | rot(0,${s < 0 ? 60 : -60},0) | move(${f(cx + 7.5 * Math.cos(ae) + s * .6)},${f(y)},${f(8.2 + 7.4 * Math.sin(ae) - .2)}) | ${ARM}`);
    L.push(`r_${id}_gigi = ${multi(`cone(0.3,0.05,0.9,segs=10) | rot(0,${s < 0 ? 90 : -90},0)`, [[cx + 7.5 * Math.cos(ae) - s * .6, y - .45, 8.2 + 7.4 * Math.sin(ae) - .9], [cx + 7.5 * Math.cos(ae) - s * .6, y + .45, 8.2 + 7.4 * Math.sin(ae) - .9]])} | ${STEEL}`);
    L.push(`r_${id}_engsel = cyl(0.7,1.9,segs=20,axis=y) | move(${f(x0)},${f(y)},15.5) | ${STEEL}`);
    L.push(`r_${id}_hidrolik = ${batang([x0 + s * .9, y + .5, 17.6], [x0 + s * 6.6, y + .5, 11.5], .32)} | ${STEEL}`);
    L.push(`r_${id}_batang = ${batang([x0 + s * 4.2, y + .5, 14.5], [x0 + s * 7.3, y + .5, 10.8], .17)} | ${CHROME}`); }));
  return L;
}

/* ---------- TORPEDO Perang Dunia I generik (020) ----------
   P 5,6 m, Ø 0,45 m, sumbu di z = 0,23 (tergeletak). Hulu ledak perunggu, badan tabung udara baja, ekor hitam.
   Detail: pistol hidung, 6 cincin sambungan, 4 sirip ekor + 2 kemudi arah + 2 kemudi selam, bingkai pelindung,
   2 baling-baling kontra 4 bilah = r_propa / r_propb (sumbu panjang), stud pemandu, katup isi, 2 mata angkat. */
function torpedo() {
  const L = [], ZC = .23, WAR = M('brass', hex('#8f7448'), .45, .7), BODY = M('zinc', hex('#7d8186'), .45, .5), TAIL = M('black', [.025, .025, .028], .55),
    STEEL = M('chrome', hex('#a9acae'), .35, .8), DARK = M('black', [.02, .02, .02], .6);
  const rev = (pts, MAT, nama) => L.push(`${nama} = revolve(${pts2(pts)}, segs=40) | rot(-90,0,0) | move(0,0,${ZC}) | ${MAT}`);
  rev([[0, -2.8], [.05, -2.79], [.12, -2.73], [.18, -2.6], [.212, -2.42], [.225, -2.2], [.225, -1.55], [0, -1.55]], WAR, 'warhead');
  rev([[0, -1.55], [.225, -1.55], [.225, 1.55], [0, 1.55]], BODY, 'airflask');
  rev([[0, 1.55], [.225, 1.55], [.225, 1.85], [.205, 2.05], [.16, 2.3], [.1, 2.5], [.065, 2.6], [0, 2.6]], TAIL, 'afterbody');
  L.push(`pistol = cyl(0.035,0.12,segs=12,axis=y) | move(0,-2.84,${ZC}) | add(${multi('box(0.008,0.008,0.06)', [[.03, -2.88, ZC], [-.03, -2.88, ZC]])}) | ${STEEL}`);
  L.push(`bands = ${multi('pipe(0.232,0.215,0.035,segs=40,axis=y)', [-1.55, -.7, .2, 1.0, 1.55, 1.85].map(y => [0, y, ZC]))} | ${STEEL}`);
  L.push(`stud = box(0.06,0.3,0.05) | bevel(vertical,0.02) | move(0,-0.4,${f(ZC + .245)}) | ${STEEL}`);
  L.push(`valve = cyl(0.03,0.05,segs=12) | move(0,0.6,${f(ZC + .235)}) | add(cyl(0.02,0.04,segs=10) | move(0.08,1.2,${f(ZC + .228)})) | ${STEEL}`);
  L.push(`lugs = ${multi('torus(0.035,0.01,segs=12) | rot(90,0,0)', [[0, -1.2, ZC + .25], [0, 1.2, ZC + .25]])} | ${STEEL}`);
  // sirip ekor (atas, bawah, kiri, kanan) + kemudi di belakangnya + bingkai pelindung
  const finV = 'box(0.012,0.42,0.2) | bevel(sharp,0.004)', finH = 'box(0.2,0.42,0.012) | bevel(sharp,0.004)';
  L.push(`fins = ${multi(finV, [[0, 2.32, ZC + .22], [0, 2.32, ZC - .22]])} | add(${multi(finH, [[.22, 2.32, ZC], [-.22, 2.32, ZC]])}) | ${TAIL}`);
  L.push(`rudders = ${multi('box(0.012,0.12,0.16)', [[0, 2.6, ZC + .24], [0, 2.6, ZC - .24]])} | add(${multi('box(0.16,0.12,0.012)', [[.24, 2.6, ZC], [-.24, 2.6, ZC]])}) | ${STEEL}`);
  L.push(`guard = ${batang([0, 2.53, ZC + .32], [0, 2.86, ZC + .32], .007)} | add(${batang([0, 2.53, ZC - .32], [0, 2.86, ZC - .32], .007)}) | add(${batang([.32, 2.53, ZC], [.32, 2.86, ZC], .007)}) | add(${batang([-.32, 2.53, ZC], [-.32, 2.86, ZC], .007)}) | ${STEEL}`);
  L.push(`shaft = cyl(0.025,0.4,segs=12,axis=y) | move(0,2.75,${ZC}) | ${STEEL}`);
  [['propa', 2.68, 22], ['propb', 2.83, -22]].forEach(([id, y, a]) => {
    L.push(`r_${id}_naf = cyl(0.045,0.06,segs=14,axis=y) | move(0,${y},${ZC}) | ${WAR}`);
    L.push(`r_${id}_bilah = box(0.012,0.05,0.13) | move(0,0,0.1) | rot(0,${a},0) | radial(4, r=0, axis=y) | move(0,${y},${ZC}) | ${WAR}`); });
  L.push(`tailcap = sphere(0.03,segs=10) | move(0,2.9,${ZC}) | ${DARK}`);
  return L;
}

/* ---------- PERISKOP kapal selam generik PD1 (020) ----------
   Tabung tegak 6,5 m (z = 0 dasar), kepala meruncing dengan jendela prisma, kotak lensa okuler + 2 karet mata,
   2 gagang lipat = r_gagangl / r_gagangr, cincin putar, kelenjar penyekat (gland) berbaut 8, skala arah. */
function periskop() {
  const L = [], TUBE = M('zinc', hex('#5d6266'), .45, .55), BRASS = M('brass', hex('#9c7d48'), .35, .8), BLK = M('black', [.02, .02, .02], .6),
    GLASS = M('glass', [.1, .13, .16], .05, .3), RUB = M('rubber', [.03, .03, .03], .85), WHITE = M('trim', hex('#d4cfc2'), .5, .2);
  L.push(`tube = cyl(0.1,5.2,segs=28) | move(0,0,3.6) | ${TUBE}`);
  L.push(`head = revolve(${pts2([[.1, 6.2], [.085, 6.5], [.06, 6.75], [.045, 6.85], [0, 6.86]])}, segs=28) | ${TUBE}`);
  L.push(`prism = box(0.07,0.02,0.09) | move(0,-0.068,6.6) | rot(0,0,0) | ${GLASS}`);
  L.push(`prismframe = box(0.1,0.02,0.12) | move(0,-0.062,6.6) | cut(box(0.07,0.1,0.09) | move(0,-0.062,6.6)) | ${BLK}`);
  L.push(`lowertube = cyl(0.13,1.5,segs=28) | move(0,0,0.79) | ${TUBE}`);
  L.push(`housing = box(0.36,0.3,0.42) | bevel(vertical,0.06) | move(0,-0.1,1.05) | ${TUBE}`);
  L.push(`eyepiece = ${multi('cyl(0.035,0.14,segs=16,axis=y)', [[-.07, -.31, 1.12], [.07, -.31, 1.12]])} | ${BRASS}`);
  L.push(`eyecups = ${multi('pipe(0.045,0.03,0.05,segs=16,axis=y)', [[-.07, -.4, 1.12], [.07, -.4, 1.12]])} | ${RUB}`);
  L.push(`focus = cyl(0.05,0.04,segs=16,axis=x) | move(0.2,-0.1,1.18) | ${BRASS}`);
  [-1, 1].forEach(s => { const id = s < 0 ? 'gagangl' : 'gagangr';
    L.push(`r_${id}_lengan = ${batang([s * .18, -.1, 1.0], [s * .42, -.1, 1.0], .022)} | add(${batang([s * .42, -.1, 1.0], [s * .42, -.28, 1.0], .022)}) | ${BRASS}`);
    L.push(`r_${id}_genggam = cyl(0.03,0.2,segs=14,axis=y) | move(${f(s * .42)},-0.38,1.0) | ${RUB}`); });
  L.push(`trainring = torus(0.15,0.025,segs=28) | move(0,0,1.62) | add(${multi('sphere(0.02,segs=8)', Array.from({length: 12}, (_, i) => [Math.cos(i * Math.PI / 6) * .15, Math.sin(i * Math.PI / 6) * .15, 1.65]))}) | ${BRASS}`);
  L.push(`gland = cyl(0.24,0.12,segs=32) | move(0,0,2.3) | add(cyl(0.17,0.2,segs=28) | move(0,0,2.45)) | ${TUBE}`);
  L.push(`bolts = ${multi('cyl(0.018,0.05,segs=8)', Array.from({length: 8}, (_, i) => [Math.cos(i * Math.PI / 4) * .2, Math.sin(i * Math.PI / 4) * .2, 2.38]))} | ${BRASS}`);
  L.push(`scale = pipe(0.135,0.128,0.05,segs=36) | move(0,0,1.45) | ${WHITE}`);
  L.push(`ticks = ${multi('box(0.008,0.01,0.03)', Array.from({length: 24}, (_, i) => [Math.cos(i * Math.PI / 12) * .137, Math.sin(i * Math.PI / 12) * .137, 1.45]))} | ${BLK}`);
  L.push(`base = cyl(0.2,0.08,segs=28) | move(0,0,0.04) | ${TUBE}`);
  return L;
}

/* ---------- KAPAL INDUK ES raksasa (rancangan 1943, generik) (018) ----------
   P 600 × L 92 m, geladak terbang z = 60, sarat 45 m (engine menurunkan 45 m). Lambung balok es-bubur kayu (warna beton pucat).
   Detail: garis blok berselang (5 lapis per sisi), 13 nasel motor per sisi (pylon + baling-baling 4 bilah), pulau di sisi kanan
   (2 tingkat + anjungan berjendela + tiang), 10 menara meriam penangkis udara laras kembar, garis landasan putus-putus + garis tepi,
   2 bingkai lift pesawat, kemudi besar. Tanpa huruf/nomor. */
function kapalEs() {
  const L = [], LP = 600, B = 92, D = 60, T = 45, HB = B / 2;
  const ICE = M('concrete', hex('#a6a397'), .9), DECKC = M('concrete', hex('#7f7c73'), .95), BOOT = M('black', [.03, .03, .032], .7), UNDER = M('concrete', hex('#7d8c8f'), .9),
    GROOVE = M('trim', hex('#4a4842'), .95), WHITE = M('trim', hex('#d8d4c8'), .7), GREY = M('zinc', hex('#6d706a'), .6, .3), GLASS = M('glass', [.1, .13, .16], .05, .3),
    GUN = M('iron', hex('#3c3f3c'), .5, .5), BRASS = M('brass', hex('#8f7448'), .45, .7);
  const H = lambung(L, {LP, B, D, T, e: .18, rake: 14, g0: .97, zb: 6, tr: .92, sheer: y => -6 * Math.pow(smooth(-270, -300, y), 1.5), dk: .8, bt: .8, segs: 64},
    {bottom: UNDER, boot: BOOT, hull: ICE, deck: DECKC});
  // garis blok: 5 lapis horizontal + sambungan tegak berselang (bata raksasa 12 m)
  const zs = [47.5, 50, 52.5, 55, 57.5];
  [-1, 1].forEach((s, i) => { L.push(`hgroove${i} = ${multi('box(0.5,420,0.7)', zs.map(z => [s * (HB + .1), 10, z]))} | ${GROOVE}`);
    const vs = []; zs.concat([60]).slice(0, 5).forEach((z, r) => { for (let y = -200 + (r % 2) * 6; y <= 220; y += 12) vs.push([s * (HB + .1), y, z + 1.25]); });
    L.push(`vgroove${i} = ${multi('box(0.5,0.7,2.5)', vs)} | ${GROOVE}`); });
  // nasel motor samping: 13 per sisi di bawah garis air
  [-1, 1].forEach((s, i) => { const ys = deret(-190, 210, 13);
    L.push(`nacelle${i} = ${multi('cyl(2.6,14,segs=24,axis=y) | add(cone(2.6,0.8,5,segs=24) | rot(90,0,0) | move(0,9.5,0)) | add(sphere(2.6,segs=24) | scale(1,1.2,1) | move(0,-7,0))', ys.map(y => [s * (HB + 4.5), y, T - 7]))} | ${GREY}`);
    L.push(`pylon${i} = ${multi('box(4,8,1.2)', ys.map(y => [s * (HB + 2), y, T - 7]))} | ${GREY}`);
    L.push(`nprop${i} = ${multi('box(0.5,0.6,3.4) | move(0,0,1.8) | rot(0,20,0) | radial(4, r=0, axis=y)', ys.map(y => [s * (HB + 4.5), y + 12.4, T - 7]))} | ${BRASS}`); });
  // pulau (sisi kanan): 2 tingkat + anjungan + tiang + jendela
  const xI = HB - 9, yI = 60;
  L.push(`island = box(12,60,10) | bevel(vertical,1.5) | move(${xI},${yI},${D + 5}) | add(box(10,40,8) | bevel(vertical,1.2) | move(${xI},${yI - 4},${D + 14})) | ${ICE}`);
  L.push(`islbridge = box(12,22,4) | bevel(vertical,1) | move(${xI},${yI - 12},${D + 20}) | ${WHITE}`);
  L.push(`islwin = ${jendXX(6.02, yI - 22, yI - 2, D + 20.4, 10, 1.4, 1.4, .15)} | add(${jendY(yI - 23.05, -4.5, 4.5, D + 20.4, 5, 1.4, 1.4, .15)}) | move(${xI},0,0) | ${GLASS}`);
  L.push(`islwin2 = ${jendX(xI - 6.02, yI - 26, yI + 26, D + 6, 14, 1.2, 1.2, .15)} | add(${jendX(xI - 5.02, yI - 20, yI + 12, D + 14.5, 9, 1.2, 1.2, .15)}) | ${GLASS}`);
  L.push(`islmast = cyl(0.8,22,segs=16) | move(${xI},${yI},${D + 33}) | add(box(10,0.8,0.8) | move(${xI},${yI},${D + 38})) | add(box(6,0.6,0.6) | move(${xI},${yI},${D + 42})) | ${GREY}`);
  // menara penangkis udara: 5 per sisi (kubah + laras kembar)
  const aa = [-1, 1].flatMap(s => deret(-220, 220, 5).filter(y => !(s > 0 && Math.abs(y - yI) < 45)).map(y => [s * (HB - 5), y, D]));
  L.push(`aabase = ${multi('cyl(3.2,1.6,segs=24)', aa.map(([x, y, z]) => [x, y, z + .8]))} | add(${multi('sphere(2.6,segs=24) | scale(1,1,0.6)', aa.map(([x, y, z]) => [x, y, z + 1.6]))}) | ${GUN}`);
  L.push(`aabarrels = ${multi('cyl(0.22,7,segs=10,axis=y) | rot(-25,0,0)', aa.flatMap(([x, y, z]) => [[x - .7, y - 3, z + 3.4], [x + .7, y - 3, z + 3.4]]))} | ${GUN}`);
  // garis landasan (tanpa huruf): putus-putus tengah + 2 garis tepi + 2 bingkai lift
  L.push(`runway = ${multi('box(1.2,10,0.12)', deret(-260, 250, 26).map(y => [-6, y, D + .06]))} | add(${multi('box(0.8,500,0.12)', [[-38, -5, D + .06], [26, -5, D + .06]])}) | ${WHITE}`);
  [[-6, -120], [-6, 150]].forEach(([x, y], i) => L.push(`lift${i} = box(24,24,0.14) | move(${x},${y},${f(D + .07)}) | cut(box(23,23,1) | move(${x},${y},${f(D + .07)})) | ${GROOVE}`));
  L.push(`edgeposts = ${multi('box(0.4,0.4,1.4)', [-1, 1].flatMap(s => deret(-240, 280, 27).map(y => [s * (HB - .5), y, D + .7])))} | ${GREY}`);
  L.push(`rudder = box(5,30,30) | bevel(vertical,2) | move(0,${f(LP / 2 + 16)},22) | ${UNDER}`);
  return L;
}

/* ---------- PROTOTIPE KAPAL ES di danau (1943, generik) (018) ----------
   ±18 × 9 m. Balok es-bubur kayu terapung (garis air z = 2,2; engine menurunkan 2,2 m) + rumah kayu di atasnya.
   Detail: papan dinding tegak + list (bisa dihitung), atap pelana bergenteng sirap + bubungan, 2 pintu ujung, 3 jendela per sisi,
   pipa pendingin 4 jalur di dinding, rumah mesin pendingin + kipas, 2 cerobong ventilasi, tangga ke air, 4 bolder, rel gosok kayu. */
function prototipeEs() {
  const L = [], ICE = M('concrete', hex('#b8bdb7'), .8), FROST = M('trim', hex('#d9dedb'), .9), WOOD = M('planks', hex('#7f6447'), .85), DOOR = M('door', hex('#6a5038'), .8),
    ROOF = M('shingle', hex('#55524a'), .9), TRIM = M('wood', hex('#5b4632'), .85), PIPE = M('zinc', hex('#8a8e90'), .45, .5), GLASS = M('glass', [.1, .13, .16], .05, .3),
    BLK = M('black', [.03, .03, .03], .6), STEEL = M('iron', hex('#4a4e52'), .5, .5);
  L.push(`block = box(9,18,3.2) | bevel(vertical,0.6) | move(0,0,1.6) | ${ICE}`);
  L.push(`blocklines = ${multi('box(9.06,0.12,0.12)', deret(-7.5, 7.5, 6).map(y => [0, y, 3.2]))} | add(${multi('box(0.1,18.06,0.1)', [[-4.53, 0, 1.2], [4.53, 0, 1.2], [-4.53, 0, 2.4], [4.53, 0, 2.4]])}) | ${FROST}`);
  L.push(`rubrail = ${multi('box(0.25,17,0.3)', [[-4.62, 0, 2.9], [4.62, 0, 2.9]])} | ${TRIM}`);
  // rumah kayu: dinding + papan tegak + list sudut + atap pelana
  const z0 = 3.2, h = 3.2;
  L.push(`house = box(7.6,16,${h}) | move(0,0,${f(z0 + h / 2)}) | ${WOOD}`);
  L.push(`battens = ${multi(`box(0.06,0.08,${h})`, deret(-7.8, 7.8, 40).flatMap(y => [[-3.83, y, z0 + h / 2], [3.83, y, z0 + h / 2]]))} | add(${multi(`box(0.08,0.06,${h})`, deret(-3.6, 3.6, 18).flatMap(x => [[x, -8.03, z0 + h / 2], [x, 8.03, z0 + h / 2]]))}) | ${TRIM}`);
  L.push(`corners = ${multi(`box(0.2,0.2,${h + .1})`, [[-3.85, -8.05, z0 + h / 2], [3.85, -8.05, z0 + h / 2], [-3.85, 8.05, z0 + h / 2], [3.85, 8.05, z0 + h / 2]])} | add(${multi('box(7.9,0.18,0.2)', [[0, -8.06, z0 + h], [0, 8.06, z0 + h]])}) | ${TRIM}`);
  const zr = z0 + h, rh = 2.2, gab = `extrude2d(${pts2([[-4.3, 0], [4.3, 0], [0, rh]])}, z0=-8.4, z1=8.4) | rot(90,0,0)`;
  L.push(`gable = extrude2d(${pts2([[-3.8, 0], [3.8, 0], [0, rh - .25]])}, z0=-8, z1=8) | rot(90,0,0) | move(0,0,${f(zr)}) | ${WOOD}`);
  L.push(`roof = ${gab} | cut(extrude2d(${pts2([[-4.0, -.01], [4.0, -.01], [0, rh - .2]])}, z0=-9, z1=9) | rot(90,0,0)) | move(0,0,${f(zr)}) | ${ROOF}`);
  L.push(`ridge = cyl(0.12,16.9,segs=12,axis=y) | move(0,0,${f(zr + rh - .02)}) | ${TRIM}`);
  L.push(`doors = ${multi('box(1.4,0.1,2.3)', [[0, -8.06, z0 + 1.15], [0, 8.06, z0 + 1.15]])} | ${DOOR}`);
  L.push(`doorframes = ${multi('box(1.7,0.12,2.5)', [[0, -8.07, z0 + 1.25], [0, 8.07, z0 + 1.25]])} | cut(${multi('box(1.4,1,2.3)', [[0, -8.07, z0 + 1.15], [0, 8.07, z0 + 1.15]])}) | ${TRIM}`);
  L.push(`handles = ${multi('cyl(0.03,0.12,segs=8,axis=y)', [[.5, -8.14, z0 + 1.1], [.5, 8.14, z0 + 1.1]])} | ${STEEL}`);
  L.push(`windows = ${jendXX(3.84, -5, 5, z0 + 2.1, 3, .9, .7, .06)} | ${GLASS}`);
  L.push(`winframes = ${jendXX(3.86, -5, 5, z0 + 2.1, 3, 1.1, .9, .05)} | cut(${jendXX(3.86, -5, 5, z0 + 2.1, 3, .9, .7, .3)}) | add(${jendXX(3.88, -5, 5, z0 + 2.1, 3, .05, .7, .04)}) | ${TRIM}`);
  // pipa pendingin 4 jalur di dinding kiri, rumah mesin + kipas di ujung belakang, 2 cerobong ventilasi
  L.push(`coolpipes = ${multi('cyl(0.06,15,segs=10,axis=y)', [.6, 1.0, 1.4, 1.8].map(z => [-3.98, 0, z0 + z]))} | add(${multi('cyl(0.07,0.2,segs=10,axis=x)', deret(-7, 7, 8).map(y => [-3.9, y, z0 + 1.2]))}) | ${PIPE}`);
  L.push(`machine = box(2.4,1.8,2.2) | bevel(vertical,0.2) | move(-2.2,9.0,${f(z0 + 1.1)}) | ${STEEL}`);
  L.push(`fan = cyl(0.65,0.12,segs=24,axis=y) | move(-2.2,9.93,${f(z0 + 1.3)}) | ${BLK}`);
  L.push(`fanblades = box(0.12,0.04,1.1) | rot(0,0,0) | radial(5, r=0, axis=y) | move(-2.2,10.0,${f(z0 + 1.3)}) | add(torus(0.62,0.04,segs=24) | rot(90,0,0) | move(-2.2,10.0,${f(z0 + 1.3)})) | ${PIPE}`);
  L.push(`stacks = ${multi('cyl(0.18,1.8,segs=14)', [[0, -4, zr + rh + .3], [0, 4, zr + rh + .3]])} | add(${multi('cone(0.35,0.05,0.3,segs=14)', [[0, -4, zr + rh + 1.35], [0, 4, zr + rh + 1.35]])}) | ${PIPE}`);
  L.push(`ladder = ${tangga(4.62, 5, .3, 3.2, .5, 'y', .03, .3)} | ${STEEL}`);
  L.push(`bollards = ${multi('cyl(0.14,0.4,segs=12)', [[-4.1, -8.3, 3.4], [4.1, -8.3, 3.4], [-4.1, 8.3, 3.4], [4.1, 8.3, 3.4]])} | ${STEEL}`);
  return L;
}

/* ---------- DEREK PETI KEMAS pelabuhan generik 70-an (016) ----------
   Tinggi ±78 m, kaki rel berjarak 30 m (sumbu y) × 18 m (sumbu x), bum menjorok ke laut (-y) 50 m dari kaki laut.
   Part: r_bum (bagian bum di atas air, engsel di kaki laut, poros DEREK_POROS), r_troli (troli + kabin operator, geser sepanjang y),
   r_spreader (penjepit peti kemas + 4 tali, naik-turun). Detail: 4 kaki + balok ambang + silang, 4 bogie × 4 roda, rumah mesin berkisi,
   rangka A + tali depan/belakang, tangga 1 kaki + 2 platform berpagar, 6 lampu sorot. Merah-oranye + putih, tanpa tulisan. */
export const DEREK_POROS = { bum: [0, 45, 15] };
function derekPelabuhan() {
  const L = [], RED = M('paint', hex('#b5462e'), .6, .2), WHITE = M('trim', hex('#d6d2c6'), .65, .1), STEEL = M('zinc', hex('#5f6266'), .5, .5), BLK = M('black', [.03, .03, .03], .6),
    GLASS = M('glass', [.1, .13, .16], .05, .3), YEL = M('paint', hex('#c9a43c'), .6), CABLE = M('iron', hex('#2e3032'), .5, .6);
  const LX = 9, LY = 15, ZB = 45;
  L.push(`legs = ${multi('box(1.8,1.8,42) | bevel(vertical,0.3)', [[-LX, -LY, 21.6], [LX, -LY, 21.6], [-LX, LY, 21.6], [LX, LY, 21.6]])} | ${RED}`);
  L.push(`sills = ${multi('box(1.6,31.8,2.4)', [[-LX, 0, 12], [LX, 0, 12]])} | add(${multi('box(19.8,1.6,2.4)', [[0, -LY, 42.3], [0, LY, 42.3]])}) | add(${multi('box(1.6,31.8,2)', [[-LX, 0, 42.3], [LX, 0, 42.3]])}) | ${RED}`);
  banyak(L, 'brace', [batang([-LX, LY, 13.2], [LX, LY, 41], .4), batang([LX, LY, 13.2], [-LX, LY, 41], .4), batang([-LX, -LY, 13.2], [-LX, LY, 41], .35), batang([LX, -LY, 13.2], [LX, LY, 41], .35)], RED);
  // bogie: 4 sudut × 4 roda di rel
  [[-LX, -LY], [LX, -LY], [-LX, LY], [LX, LY]].forEach(([x, y], i) => {
    L.push(`bogie${i} = box(2.2,6,1.4) | bevel(vertical,0.3) | move(${x},${y},1.4) | add(box(1.6,2.4,1) | move(${x},${y},2.4)) | ${STEEL}`);
    L.push(`wheels${i} = ${multi('cyl(0.45,0.5,segs=18,axis=x)', deret(y - 2.2, y + 2.2, 4).map(yy => [x, yy, .45]))} | ${BLK}`); });
  L.push(`rails = ${multi('box(0.3,60,0.2)', [[-LX, 0, .1], [LX, 0, .1]])} | ${STEEL}`);
  // bum tetap (darat) + bum laut = r_bum, 2 gelagar kotak + palang
  L.push(`girders = ${multi('box(1.4,51,3.2)', [[-4, 9.5, ZB], [4, 9.5, ZB]])} | add(${multi('box(9.4,1,1)', deret(-14, 34, 7).map(y => [0, y, ZB - 1.1]))}) | ${WHITE}`);
  L.push(`r_bum_gelagar = ${multi('box(1.4,50,2.8)', [[-4, -40, ZB]])} | add(box(1.4,50,2.8) | move(4,-40,${ZB})) | add(${multi('box(9.4,1,1)', deret(-62, -18, 6).map(y => [0, y, ZB - 1]))}) | ${WHITE}`);
  L.push(`r_bum_engsel = ${multi('cyl(0.9,1.8,segs=18,axis=x)', [[-4, -LY, ZB], [4, -LY, ZB]])} | ${STEEL}`);
  L.push(`r_bum_lampu = ${multi('box(0.8,0.5,0.6)', deret(-60, -24, 3).flatMap(y => [[-4.9, y, ZB - 1.9], [4.9, y, ZB - 1.9]]))} | ${STEEL}`);
  L.push(`r_bum_kaca = ${multi('box(0.6,0.1,0.45)', deret(-60, -24, 3).flatMap(y => [[-4.9, y - .26, ZB - 1.9], [4.9, y - .26, ZB - 1.9]]))} | ${PUTIH}`);
  // rangka A di atas kaki + tali depan (ke ujung bum) + tali belakang
  const apex = [0, -6, 78];
  banyak(L, 'aframe', [batang([-LX, -LY, 43.3], apex, .55), batang([LX, -LY, 43.3], apex, .55), batang([-LX, LY, 43.3], [0, apex[1] + 2, apex[2] - 1], .55), batang([LX, LY, 43.3], [0, apex[1] + 2, apex[2] - 1], .55), batang([-LX, -6, 60], [LX, -6, 60], .4)], RED);
  L.push(`apexhead = box(3,4,3) | move(0,-5,79) | ${RED}`);
  banyak(L, 'stay', [batang([-1, -6, 78], [-4, -45, ZB + 1.6], .12), batang([1, -6, 78], [4, -45, ZB + 1.6], .12), batang([-1, -4, 78], [-4, 34, ZB + 1.6], .12), batang([1, -4, 78], [4, 34, ZB + 1.6], .12)], CABLE);
  // rumah mesin di belakang (kisi 12 bilah per sisi) + pintu + pagar atap
  L.push(`machinery = box(12,13,6) | bevel(vertical,0.4) | move(0,27,${ZB + 4.6}) | ${WHITE}`);
  L.push(`mlouvers = ${multi('box(0.1,0.6,3)', deret(22, 32, 12).flatMap(y => [[-6.04, y, ZB + 4.6], [6.04, y, ZB + 4.6]]))} | ${STEEL}`);
  L.push(`mdoor = box(0.1,1.2,2.2) | move(-6.04,21,${ZB + 2.8}) | ${STEEL}`);
  L.push(`mrail = ${pagar([-6, 20.5, ZB + 7.6], [6, 20.5, ZB + 7.6], 1, 1.5, .05)} | add(${pagar([-6, 33.5, ZB + 7.6], [6, 33.5, ZB + 7.6], 1, 1.5, .05)}) | ${STEEL}`);
  // troli + kabin operator (r_troli) dan spreader + tali (r_spreader)
  const yT = -38;
  L.push(`r_troli_rangka = box(7,6,1.8) | move(0,${yT},${ZB + 2.4}) | add(${multi('cyl(0.4,0.4,segs=14,axis=x)', [[-4, yT - 2.2, ZB + 1.8], [4, yT - 2.2, ZB + 1.8], [-4, yT + 2.2, ZB + 1.8], [4, yT + 2.2, ZB + 1.8]])}) | ${YEL}`);
  L.push(`r_troli_kabin = box(2.6,3,2.4) | bevel(vertical,0.3) | move(-2.2,${yT},${ZB - 3.3}) | add(box(0.4,0.4,2) | move(-2.2,${yT},${ZB - 1.3})) | ${WHITE}`);
  L.push(`r_troli_kaca = box(2.4,0.1,1.6) | move(-2.2,${yT - 1.52},${ZB - 3.2}) | add(box(2.2,2.6,0.1) | move(-2.2,${yT},${ZB - 4.52})) | ${GLASS}`);
  const zS = 22;
  L.push(`r_spreader_rangka = box(2.5,12.2,0.8) | move(0,${yT},${zS}) | add(box(2.2,2.4,1.3) | move(0,${yT},${zS + .9})) | ${YEL}`);
  L.push(`r_spreader_pin = ${multi('box(0.2,0.2,0.4)', [[-1.1, yT - 5.9, zS - .55], [1.1, yT - 5.9, zS - .55], [-1.1, yT + 5.9, zS - .55], [1.1, yT + 5.9, zS - .55]])} | ${STEEL}`);
  banyak(L, 'r_spreader_tali', [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy]) => batang([sx * .9, yT + sy * 1, zS + 1.5], [sx * 1.2, yT + sy * 1.4, ZB + 1.3], .05)), CABLE);
  // tangga di kaki laut kiri + platform berpagar (ambang & puncak kaki)
  L.push(`legladder = ${tangga(-LX - 1.25, -LY, 1, 42, .6, 'y', .05, .4)} | ${STEEL}`);
  L.push(`platforms = ${multi('box(4,4,0.25)', [[-LX - 2, -LY, 13.4], [-LX - 2, -LY, 43.5]])} | ${STEEL}`);
  L.push(`platrails = ${pagar([-LX - 3.9, -LY - 2, 13.5], [-LX - 3.9, -LY + 2, 13.5], 1.1, 1, .04)} | add(${pagar([-LX - 3.9, -LY - 2, 43.6], [-LX - 3.9, -LY + 2, 43.6], 1.1, 1, .04)}) | ${STEEL}`);
  L.push(`beacon = sphere(0.4,segs=12) | move(0,-5,80.8) | ${MERAH}`);
  return L;
}

/* ---------- KAPAL PENGANGKUT MOBIL (roro) generik 80-an (016) ----------
   P 200 × L 32 m, puncak z = 36, sarat 9,5 m (engine menurunkan 9,5 m). Lambung bawah biru tua, atas putih, haluan membulat.
   Detail: haluan bulat (bulbous) di bawah air, anjungan 22 jendela + sayap, 3 tingkat akomodasi berjendela bulat, 2 pita dek,
   10 kisi ventilasi per sisi, pintu ramp samping berbingkai, ramp buritan serong = r_ramp (poros RORO_POROS), cerobong berujung hitam,
   tiang radar + tiang buritan, sekoci jatuh bebas di landasan miring, pagar geladak atas, lubang jangkar, kemudi + r_prop. */
export const RORO_POROS = { ramp: [7.5, 12, -100.4] };
function kapalRoro() {
  const L = [], LP = 200, D = 36, T = 9.5;
  const NAVY = M('paint', hex('#2f3b4c'), .6, .15), WHITE = M('olive', hex('#dcd9d0'), .7, .05), BOOT = M('black', [.02, .02, .024], .6), RED = M('rust', hex('#7a2e22'), .8),
    DECK = M('zinc', hex('#6f6d66'), .85, .1), GLASS = M('glass', [.1, .13, .16], .05, .3), BLK = M('black', [.02, .02, .02], .6), STEEL = M('zinc', hex('#6f7377'), .55, .4),
    GREY = M('trim', hex('#9a9890'), .6, .2), BOAT = M('paint', hex('#c4672e'), .7), BRASS = M('brass', hex('#a8864a'), .35, .8);
  const H = lambung(L, {LP, B: 32, D, T, e: .2, rake: 3, g0: .95, zb: 2.5, tr: .9, flare: .015, sheer: y => -5 * Math.pow(smooth(-82, -100, y), 1.6), dk: .3, bt: .45, segs: 64},
    {bottom: RED, boot: BOOT, hull: NAVY, deck: DECK, atas: WHITE, zA: 14});
  const HB = 16;
  // bukaan dek mobil di buritan (di balik r_ramp): lambung dilubangi + ruang dek gelap, lantai bergaris kuning, lampu langit-langit
  const LUBANG = 'box(12,24,7.6) | move(7.5,92,16.2)';   // lantai dek z 12,4 = permukaan atas ramp di engsel
  L.forEach((s, i) => { if (/^(hull|hullatas) = /.test(s)) { const k = s.lastIndexOf(' | '); L[i] = s.slice(0, k) + ` | cut(${LUBANG})` + s.slice(k); } });
  L.push(`cardeck = box(12.4,21,8) | move(7.5,90.5,16.2) | cut(box(12,21,7.6) | move(7.5,91,16.2)) | ${M('zinc', hex('#3c3b37'), .9, .1)}`);
  L.push(`cardeckline = ${multi('box(0.25,20,0.02)', [4.5, 7.5, 10.5].map(x => [x, 90.5, 12.41]))} | ${M('paint', hex('#c9a63a'), .7)}`);
  L.push(`cardecklamp = ${multi('box(1.6,0.4,0.08)', [83, 88, 93, 98].flatMap(y => [[4.5, y, 19.96], [10.5, y, 19.96]]))} | ${PUTIH}`);
  L.push(`bulb = sphere(1,segs=32) | scale(3.6,13,4.4) | move(0,${f(-LP / 2 + 1.5)},4.6) | ${RED}`);
  // 2 pita dek di sisi putih + 10 kisi ventilasi per sisi
  [-1, 1].forEach((s, i) => { L.push(`bands${i} = ${multi('box(0.2,150,0.35)', [[s * (H.hb(0, 20) + .05), 5, 20], [s * (H.hb(0, 27) + .05), 5, 27]])} | ${GREY}`);
    L.push(`vents${i} = ${multi('box(0.2,4,2.4) | bevel(vertical,0.2)', deret(-55, 80, 10).map(y => [s * (H.hb(0, 31) + .05), y, 31]))} | ${STEEL}`);
    L.push(`ventslats${i} = ${multi('box(0.24,3.6,0.12)', deret(-55, 80, 10).flatMap(y => [30.2, 30.6, 31, 31.4, 31.8].map(z => [s * (H.hb(0, 31) + .1), y, z])))} | ${BLK}`); });
  // pintu ramp samping (kanan) berbingkai + engsel
  L.push(`sidedoor = box(0.24,16,6.4) | move(${f(H.hb(20, 17) + .05)},20,17) | cut(box(1,15.4,5.8) | move(${f(H.hb(20, 17) + .05)},20,17)) | ${GREY}`);
  L.push(`sidehinge = ${multi('cyl(0.25,1.2,segs=12,axis=y)', deret(13, 27, 4).map(y => [H.hb(20, 14) + .2, y, 14]))} | ${STEEL}`);
  // anjungan + sayap + jendela (22) di puncak depan
  const yBr = -72, zT = D;
  L.push(`bridge = box(34,8,3.4) | bevel(vertical,0.4) | move(0,${yBr},${f(zT + 1.7)}) | ${WHITE}`);
  L.push(`bridgewin = ${jendY(yBr - 4.02, -15.5, 15.5, zT + 2.1, 22, 1.2, 1.3, .1)} | add(${jendXX(17.02, yBr - 2.5, yBr + 2.5, zT + 2.1, 3, 1.2, 1.3, .1)}) | ${GLASS}`);
  L.push(`bridgeroof = box(35,9,0.3) | move(0,${yBr},${f(zT + 3.55)}) | ${WHITE}`);
  L.push(`navl = sphere(0.3,segs=10) | move(-17.3,${yBr},${f(zT + 2.8)}) | ${MERAH}`);
  L.push(`navr = sphere(0.3,segs=10) | move(17.3,${yBr},${f(zT + 2.8)}) | ${HIJAU}`);
  // akomodasi di bawah anjungan: 3 deret jendela bulat per sisi (10 per deret)
  [-1, 1].forEach((s, i) => { const xs = s * (H.hb(-70, 30) + .03), pts = []; [29.5, 32, 34.5].forEach(z => deret(-80, -62, 10).forEach(y => pts.push([s * (H.hb(y, z) + .03), y, z])));
    L.push(`ports${i} = ${multi('cyl(0.32,0.12,segs=14,axis=x)', pts)} | ${GLASS}`);
    L.push(`portrims${i} = ${multi('pipe(0.42,0.32,0.08,segs=14,axis=x)', pts.map(([x, y, z]) => [x + s * .03, y, z]))} | ${STEEL}`); });
  L.push(`fwdwin = ${jendY(-LP / 2 + 13.2, -8, 8, 33, 8, 1.1, 1, .12)} | ${GLASS}`);
  // tiang radar di atap anjungan + tiang buritan
  L.push(`mast = cyl(0.4,9,segs=14) | move(0,${yBr + 1},${f(zT + 8)}) | add(box(7,0.4,0.4) | move(0,${yBr + 1},${f(zT + 9)})) | add(box(5,0.3,0.3) | move(0,${yBr + 1},${f(zT + 11)})) | ${WHITE}`);
  L.push(`radome = sphere(0.9,segs=18) | move(0,${yBr + 1},${f(zT + 13)}) | ${WHITE}`);
  L.push(`aftmast = cyl(0.3,7,segs=12) | move(0,${f(LP / 2 - 6)},${f(zT + 3.5)}) | ${WHITE}`);
  // cerobong (oval) + ujung hitam di belakang atas
  L.push(`funnel = cyl(4,9,segs=32) | scale(1.2,1,1) | move(0,72,${f(zT + 4.5)}) | ${WHITE}`);
  L.push(`funtop = pipe(4.82,4.2,1.8,segs=32) | scale(1,0.835,1) | move(0,72,${f(zT + 9.9)}) | ${BLK}`);
  L.push(`exhaust = ${multi('cyl(0.5,2.4,segs=14)', [[-1.4, 72, zT + 11.2], [1.4, 72, zT + 11.2]])} | ${BLK}`);
  // pagar geladak atas (lurus) + sekoci jatuh bebas di landasan miring buritan
  [-1, 1].forEach((s, i) => L.push(`toprail${i} = ${pagar([s * (HB - .5), -64, D], [s * (HB - .5), 96, D], 1.1, 3, .05)} | ${STEEL}`));
  L.push(`lbramp = box(4,10,0.4) | rot(-35,0,0) | move(-9,${f(LP / 2 - 3)},${f(D + 3)}) | add(${multi('box(0.3,10,1.2) | rot(-35,0,0)', [[-10.9, LP / 2 - 3, D + 3.5], [-7.1, LP / 2 - 3, D + 3.5]])}) | ${STEEL}`);
  L.push(`lifeboat = sphere(1,segs=24) | scale(1.6,4.8,1.7) | rot(-35,0,0) | move(-9,${f(LP / 2 - 3.2)},${f(D + 4.8)}) | ${BOAT}`);
  L.push(`lbwin = ${multi('box(0.1,0.4,0.3) | rot(-35,0,0)', deret(-2, 2, 4).flatMap(d => [[-10.55, LP / 2 - 3.2 + d * .82, D + 4.9 - d * .57], [-7.45, LP / 2 - 3.2 + d * .82, D + 4.9 - d * .57]]))} | ${GLASS}`);
  // ramp buritan serong (kanan) = r_ramp, posisi tersimpan tegak, berusuk 6
  L.push(`r_ramp_pelat = box(13,0.8,22) | move(7.5,${f(LP / 2 + .4)},23) | ${GREY}`);
  L.push(`r_ramp_rusuk = ${multi('box(0.4,0.6,22)', deret(1.5, 13.5, 6).map(x => [x, LP / 2 + 1, 23]))} | ${STEEL}`);
  L.push(`r_ramp_engsel = ${multi('cyl(0.45,1.6,segs=14,axis=x)', deret(2, 13, 4).map(x => [x, LP / 2 + .4, 12]))} | ${STEEL}`);
  // lubang jangkar, bolder, kemudi + baling-baling
  L.push(`hawse = ${multi('cyl(0.9,0.6,segs=20,axis=x)', [[-7.5, -92, 26], [7.5, -92, 26]])} | ${BLK}`);
  L.push(`anchors = ${multi('box(0.6,1.4,2.8) | bevel(vertical,0.2)', [[-H.hb(-92, 24) - .2, -92, 24], [H.hb(-92, 24) + .2, -92, 24]])} | ${BLK}`);
  L.push(`mooring = ${multi('box(0.2,3,1.6) | bevel(vertical,0.5)', [[-15.95, -60, 16], [15.95, -60, 16], [-15.95, 80, 16], [15.95, 80, 16]])} | ${BLK}`);
  L.push(`rudder = box(1,7,9) | bevel(vertical,0.3) | move(0,${f(LP / 2 + 1.5)},5.5) | ${RED}`);
  L.push(`r_prop_hub = cyl(1,2,segs=20,axis=y) | move(0,${f(LP / 2 - 3.5)},4.6) | ${BRASS}`);
  L.push(`r_prop_blades = box(0.3,0.9,3.4) | move(0,0,1.9) | rot(0,18,0) | radial(5, r=0, axis=y) | move(0,${f(LP / 2 - 3.5)},4.6) | ${BRASS}`);
  return L;
}

export { lambung, tepi, polyTube, pagar, tangga, sekoci, smooth };
export const LAUT = { 'kapal-patroli': kapalPatroli, 'kapal-tambang': kapalTambang, capit, torpedo, periskop, 'kapal-es': kapalEs, 'prototipe-es': prototipeEs, 'derek-pelabuhan': derekPelabuhan, 'kapal-roro': kapalRoro };

if (import.meta.url === `file://${process.argv[1]}`) {
  fs.mkdirSync(OUT, { recursive: true });
  const only = process.argv.slice(2);
  for (const [k, fn] of Object.entries(LAUT)) if (!only.length || only.includes(k))
    fs.writeFileSync(`${OUT}/${k}.forma`, `# Kit laut YT-Perang — "${k}" (dibuat oleh tools/forma/kit-laut.mjs; edit generatornya, bukan file ini)\n` + (LONGGAR.has(k) ? '# forma: no-strict\n' : '') + fn().join('\n') + '\n');
  console.log('✔', Object.keys(LAUT).length, 'aset →', OUT);
}
