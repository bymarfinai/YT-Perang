// Kit udara generik seri Opa Jenderal (Forma), ukuran 1:1 dalam meter, TANPA lambang/nomor/merek/huruf.
// Frame Forma: x = lebar (bentang), y = panjang (HIDUNG di -y), z = atas; di engine depan menghadap +z (motion/kit/forma.js).
// Bagian bergerak = node r_<id>_* (pivot = tengah bbox, atau lewat opsi `poros`):
//   heli: r_rotor (putar sumbu z), r_ekor (sumbu x) · siluman: r_pintul / r_pintur (pintu bom) · tanker: r_boom
//   penumpang: r_prop1..4 (sumbu y; 3 bilah → WAJIB opsi poros = PENUMPANG_POROS) · bomluncur: r_siripl / r_siripr, r_vane
//   semua pesawat: roda pendarat = part r_roda*_ (berputar sumbu x) + r_kaki (sembunyikan keduanya saat terbang).
// Pakai: node tools/forma/kit-udara.mjs [kunci…] → assets/forma/src/<kunci>.forma, lalu FORMA=… node tools/forma-build.mjs <kunci>
import fs from 'node:fs';
import { f, M, hex, pts2, P, multi, cr } from './kit-kendaraan.mjs';
const OUT = 'assets/forma/src';
// Catatan warna: nilai Forma dibaca engine sebagai LINEAR, jadi hex tampil lebih terang dari aslinya (pencahayaan seri disetel untuk itu).
// Untuk benda yang harus benar-benar hitam pakai nilai linear langsung (mis. [.012,.012,.014]), bukan hex.
const LONGGAR = { has: () => true };   // banyak tempelan tipis (garis panel, bingkai) → bangun tanpa --strict, bagian cacat tetap dilaporkan

/* ---------- helper ----------
   badan(st): loft penampang superelips per stasiun [y, a (setengah lebar), b (setengah tinggi), zc, n (eksponen, 2 = elips)]
   → solid sepanjang y (hidung -y). Teknik sama dengan pesawat() di kit-militer: loft di z lalu rot(90,0,0) | scale(1,-1,1). */
const supEl = (a, b, zc, n = 2, N = 36) => Array.from({length: N}, (_, i) => { const t = i / N * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t);
  return [a * Math.sign(c) * Math.abs(c) ** (2 / n), zc + b * Math.sign(s) * Math.abs(s) ** (2 / n)]; });
const badan = (st, segs = 56) => `loft([${st.map(([y, a, b, zc, n]) => `(${f(y)}, ${pts2(supEl(Math.max(a, .01), Math.max(b, .01), zc, n || 2))})`).join(', ')}], segs=${segs}) | rot(90,0,0) | scale(1,-1,1)`;
// profil sayap NACA 4 digit simetris (panjang tali c, tebal relatif tk), titik [x sepanjang tali, y tebal]
const foil = (c, tk, N = 12) => { const up = []; for (let i = 0; i <= N; i++) { const x = (1 - Math.cos(Math.PI * i / N)) / 2, yt = 5 * tk * (.2969 * Math.sqrt(x) - .126 * x - .3516 * x * x + .2843 * x ** 3 - .1036 * x ** 4); up.push([x * c, yt * c]); }
  return up.concat(up.slice(1, -1).reverse().map(([x, y]) => [x, -y])); };
// sayap: daftar stasiun bentang [x, tali c, tepi depan y, z, tebal] → loft di sepanjang x
const sayap = (st, segs = 40) => `loft([${st.map(([x, c, le, z, tk]) => `(${f(x)}, ${pts2(foil(c, tk).map(([cx, cy]) => [-(z + cy), le + cx]))})`).join(', ')}], segs=${segs}) | rot(0,90,0)`;
const simetris = (fn, xs) => xs.flatMap(x => x === 0 ? [fn(0)] : [fn(-x), fn(x)]);
// sirip tegak: profil (y,z) diekstrusi setebal t di sumbu x
const sirip = (pts, t = .12) => `extrude2d(${pts2(pts)}, z0=${f(-t / 2)}, z1=${f(t / 2)}) | rot(90,0,90)`;
// penampang (x,z) diekstrusi sepanjang y dari y0 ke y1
const sepanjangY = (pts, y0, y1) => `extrude2d(${pts2(pts)}, z0=${f(-y1)}, z1=${f(-y0)}) | rot(90,0,0)`;
// denah (x,y) diekstrusi di z dari z0 ke z1
const denah = (pts, z0, z1) => `extrude2d(${pts2(pts)}, z0=${f(z0)}, z1=${f(z1)})`;
const cermin = pts => pts.concat(pts.slice().reverse().filter(([x]) => x > 1e-6).map(([x, y]) => [-x, y]));

/* ---------- helper DETAIL (bisa dihitung: garis panel, jendela, bingkai pintu/palka, roda, antena, lampu) ---------- */
const kulit = (st, d, segs = 56) => badan(st.map(([y, a, b, zc, n]) => [y, a + d, b + d, zc, n]), segs);
// garis sambungan panel melingkar di stasiun ys (lebar w): CINCIN berongga (kulit+d − kulit−t), hampir rata dengan kulit.
// (versi lama = irisan padat → cakram seukuran penampang, pinggirnya terbaca sebagai "selongsong disambung")
const cincin = (st, ys, w = .03, d = .005, t = .04) => `${kulit(st, d)} | cut(${kulit(st, -t)}) | intersect(${multi(`box(80,${f(w)},80)`, ys.map(y => [0, y, 0]))})`;
const gabungAdd = a => a.reduce((x, y) => `${x} | add(${y})`);
const kotak = ([x, y, z, sx, sy, sz]) => `box(${f(sx)},${f(sy)},${f(sz)}) | move${P(x, y, z)}`;
// potongan kulit di dalam kotak-kotak (jendela, kaca, panel), tiap kotak [x,y,z,sx,sy,sz]
const tempel = (st, kk, d = .012, t = .06) => `${kulit(st, d)} | cut(${kulit(st, -t)}) | intersect(${gabungAdd(kk.map(kotak))})`;
// bingkai pintu/palka: kulit ∩ kotak luar − kotak dalam (lebar bingkai g)
const bingkai = (st, [x, y, z, sx, sy, sz], g = .05, d = .014, t = .06) => `${kulit(st, d)} | cut(${kulit(st, -t)}) | intersect(${kotak([x, y, z, sx, sy, sz])}) | cut(${kotak([x, y, z, sx + 1, sy - 2 * g, sz - 2 * g])})`;
// roda pendarat: ban + velg bersumbu x di (x,y,zc) → part r_<id>_* (berputar). Kaki = part r_kaki_*. Saat terbang sembunyikan part roda*/kaki.
const roda = (L, id, x, y, zc, R, W, BAN, VELG) => {
  const t = [[R * .55, -W / 2], [R * .88, -W / 2], [R, -W / 2 + W * .25], [R, W / 2 - W * .25], [R * .88, W / 2], [R * .55, W / 2]];
  L.push(`r_${id}_ban = revolve(${pts2(t)}, segs=24) | rot(0,90,0) | move${P(x, y, zc)} | ${BAN}`);
  L.push(`r_${id}_velg = cyl(${f(R * .58)},${f(W * 1.04)},segs=20,axis=x) | move${P(x, y, zc)} | ${VELG}`); };
const LAMPU = c => M('skyglass', c, .2), MERAH = LAMPU([.9, .08, .05]), HIJAU = LAMPU([.1, .8, .2]), PUTIH = LAMPU([.95, .95, .88]);
const BAN = M('rubber', [.035, .035, .035], .85);

/* ---------- HELIKOPTER UTILITAS generik akhir 60-an (004) ----------
   Badan ~12,7 m, rotor utama Ø 14,6 m (2 bilah), kaki luncur (skid), pintu kabin samping terbuka,
   gugus pengeras suara (6 corong) di tiap pintu = part `spk` (bisa disembunyikan). Hijau zaitun polos. */
function heli() {
  const L = [], OD = M('olive', hex('#4b5134'), .7, .15), DARK = M('black', [.04, .04, .04], .6), GLASS = M('glass', [.12, .16, .18], .05, .3),
    STEEL = M('iron', hex('#3a3a36'), .5, .5), GREY = M('zinc', hex('#6d706a'), .6, .3), HORN = M('trim', hex('#c9c6bb'), .55, .2);
  const st = [[-6.25, .22, .35, 1.35, 2], [-6.05, .7, .75, 1.42, 2.2], [-5.6, 1.0, .98, 1.5, 2.6], [-4.8, 1.2, 1.08, 1.56, 3], [-3.2, 1.25, 1.1, 1.6, 3.4],
    [-.6, 1.25, 1.1, 1.62, 3.4], [.6, 1.18, 1.05, 1.68, 3], [1.5, .8, .78, 1.92, 2.6], [2.6, .42, .45, 2.12, 2.2], [4.5, .3, .34, 2.2, 2], [6.4, .22, .27, 2.26, 2], [6.9, .18, .22, 2.28, 2]];
  L.push(`_F = ${badan(st)}`);
  L.push(`body = _F | ${OD}`);
  // kaca depan & atap (chin bubble), pintu kabin terbuka (bidang gelap ikut lekuk badan)
  L.push(`glass = _F | intersect(box(3,1.55,1.05) | move(0,-5.55,2.05) | add(box(1.5,1.0,0.7) | move(0,-5.8,0.95))) | scale(1.012,1.004,1.006) | ${GLASS}`);
  L.push(`frame = _F | intersect(box(0.07,1.6,3) | move(0,-5.5,1.6) | add(box(3,0.06,1.2) | move(0,-5.0,2.0))) | scale(1.02,1.008,1.01) | ${OD}`);
  L.push(`doors = _F | intersect(box(3,2.3,1.3) | move(0,-2.15,1.5)) | scale(1.006,1,1) | cut(box(2.2,2.5,1.5) | move(0,-2.15,1.5)) | ${DARK}`);
  L.push(`floor = box(2.36,2.3,0.06) | move(0,-2.15,0.86) | ${GREY}`);
  // rumah mesin + knalpot + tiang rotor
  L.push(`engine = box(1.3,3.4,0.75) | bevel(sharp,0.22) | move(0,-0.4,2.95) | ${OD}`);
  L.push(`intake = box(1.0,0.3,0.45) | bevel(sharp,0.08) | move(0,-2.15,2.95) | ${DARK}`);
  L.push(`exhaust = cyl(0.26,0.7,segs=16,axis=y) | move(0,1.55,2.95) | ${DARK}`);
  L.push(`mast = cyl(0.13,0.62,segs=16) | move(0,-1.3,3.32) | ${STEEL}`);
  // rotor utama (part, putar sumbu z): naf + 2 bilah 7,3 m
  L.push(`r_rotor_hub = cyl(0.28,0.22,segs=16) | move(0,-1.3,3.85) | add(box(0.12,1.1,0.12) | move(0,-1.3,4.05)) | ${STEEL}`);
  L.push(`r_rotor_bilah = box(0.53,14.6,0.07) | bevel(sharp,0.025) | move(0,-1.3,3.92) | ${DARK}`);
  // sirip ekor + stabilisator + rotor ekor (part sumbu x, di sisi kiri)
  L.push(`fin = ${sirip(cr([[5.9, 2.1], [6.5, 2.6], [7.0, 3.6], [7.35, 3.95], [7.6, 3.85], [7.25, 2.95], [7.05, 2.1]], 3), .16)} | ${OD}`);
  L.push(`stab = box(2.6,0.55,0.06) | bevel(sharp,0.02) | move(0,4.8,2.2) | ${OD}`);
  L.push(`r_ekor_hub = cyl(0.11,0.22,segs=12,axis=x) | move(-0.22,7.15,3.35) | ${STEEL}`);
  L.push(`r_ekor_bilah = box(0.05,0.24,2.6) | move(-0.34,7.15,3.35) | ${DARK}`);
  // kaki luncur: 2 pipa sepanjang y (ujung depan melengkung naik) + 2 palang lengkung
  [-1, 1].forEach(s => {
    L.push(`skid${s > 0 ? 'r' : 'l'} = tube(${'[' + cr([[-4.3, .55], [-3.9, .16], [-3.2, .07], [1.8, .07]], 4).map(([y, z]) => P(s * 1.32, y, z)).join(',') + ']'}, r=0.05) | ${STEEL}`); });
  [-2.6, .9].forEach((y, i) => L.push(`cross${i} = tube([${[[-1.32, .07], [-1.32, .3], [-1.05, .78], [1.05, .78], [1.32, .3], [1.32, .07]].map(([x, z]) => P(x, y, z)).join(',')}], r=0.055) | ${STEEL}`));
  // gugus pengeras suara: 2 × 3 corong di ambang pintu kiri & kanan (menghadap keluar)
  const horn = 'cone(0.07,0.24,0.42,segs=16) | rot(0,90,0)', corong = [];
  [-1, 1].forEach(s => { for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) corong.push([s * 1.18, -2.9 + i * .52, 1.15 + j * .48]); });
  L.push(`spk_horn = ${multi(horn, corong.filter(p => p[0] > 0))} | add(${multi(horn + ' | rot(0,0,180)', corong.filter(p => p[0] < 0))}) | ${HORN}`);
  L.push(`spk_rak = box(2.4,1.6,0.06) | move(0,-2.4,1.05) | add(box(0.06,1.6,1.0) | move(-1.0,-2.4,1.55)) | add(box(0.06,1.6,1.0) | move(1.0,-2.4,1.55)) | ${STEEL}`);
  // ---- DETAIL ----
  const SEAM = M('trim', hex('#3c4129'), .75, .1), VELG = STEEL;
  L.push(`seams = ${cincin(st, [-4.75, -3.3, -1.0, .75, 1.7, 3.3, 5.0], .03)} | ${SEAM}`);
  L.push(`doorwin = ${tempel(st, [[0, -4.35, 2.05, 4, .95, .62], [0, -4.4, 1.15, 4, .62, .34]], .01)} | ${GLASS}`);
  L.push(`doorframe = ${bingkai(st, [0, -4.35, 1.7, 4, 1.2, 1.75], .06)} | ${SEAM}`);
  L.push(`roofwin = ${tempel(st, [[-.42, -4.9, 2.62, .6, .9, .3], [.42, -4.9, 2.62, .6, .9, .3]], .01)} | ${M('glass', [.1, .2, .14], .05, .3)}`);
  [-1, 1].forEach(s2 => { const n = s2 > 0 ? 'r' : 'l', x = s2 * 1.31;
    L.push(`slide${n} = box(0.05,1.3,1.3) | bevel(sharp,0.02) | move(${f(x)},0.45,1.6) | ${OD}`);
    L.push(`slidewin${n} = box(0.06,0.55,0.5) | move(${f(x + s2 * .005)},0.45,1.92) | ${GLASS}`);
    L.push(`rail${n} = tube([${P(x - s2 * .03, -3.35, 2.42)},${P(x - s2 * .03, 1.15, 2.42)}], r=0.025) | add(tube([${P(x - s2 * .03, -3.35, .98)},${P(x - s2 * .03, 1.15, .98)}], r=0.025)) | ${STEEL}`); });
  const lv = []; for (let i = 0; i < 8; i++) [-1, 1].forEach(s2 => lv.push([s2 * .66, -1.75 + i * .3, 2.98]));
  L.push(`louvers = ${multi('box(0.03,0.07,0.36)', lv)} | ${DARK}`);
  L.push(`r_rotor_bar = box(2.5,0.05,0.05) | move(0,-1.3,4.16) | ${STEEL}`);
  L.push(`r_rotor_bobot = ${multi('cyl(0.07,0.32,segs=12,axis=x)', [[-1.3, -1.3, 4.16], [1.3, -1.3, 4.16]])} | ${STEEL}`);
  L.push(`r_rotor_grip = ${multi('box(0.2,0.5,0.16) | bevel(sharp,0.04)', [[0, -1.75, 3.93], [0, -.85, 3.93]])} | ${STEEL}`);
  L.push(`r_rotor_link = ${multi('cyl(0.02,0.45,segs=8)', [[.18, -1.6, 3.7], [-.18, -1.0, 3.7]])} | ${STEEL}`);
  L.push(`shaftcover = box(0.34,3.9,0.16) | bevel(sharp,0.06) | move(0,4.05,2.52) | ${OD}`);
  L.push(`bearings = ${multi('cyl(0.09,0.1,segs=12)', [2.4, 3.1, 3.8, 4.5, 5.2, 5.9].map(y => [0, y, 2.63]))} | ${STEEL}`);
  L.push(`gearbox = box(0.34,0.4,0.32) | bevel(sharp,0.06) | move(0,6.25,2.42) | add(box(0.3,0.36,0.3) | bevel(sharp,0.05) | move(-0.1,7.15,3.35)) | ${GREY}`);
  L.push(`stinger = tube([${P(0, 5.6, 1.98)},${P(0, 6.4, 1.3)},${P(0, 6.9, 1.32)}], r=0.03) | ${STEEL}`);
  L.push(`antennas = tube([${P(0, -3.4, 2.7)},${P(0, -2.6, 3.35)}], r=0.012) | add(box(0.03,0.4,0.28) | move(0,-1.0,0.42)) | add(tube([${P(-.25, 3.6, 1.95)},${P(-.25, 3.6, 1.72)},${P(.25, 3.6, 1.72)},${P(.25, 3.6, 1.95)}], r=0.012)) | ${DARK}`);
  L.push(`pitot = ${multi('cyl(0.015,0.55,segs=8,axis=y)', [[-.32, -5.55, 2.55], [.32, -5.55, 2.55]])} | ${STEEL}`);
  L.push(`beacon = sphere(0.085,segs=12) | move(0,1.0,3.36) | ${MERAH}`);
  L.push(`landlight = cyl(0.13,0.06,segs=16) | rot(-60,0,0) | move(0,-5.3,0.6) | ${PUTIH}`);
  L.push(`navl = sphere(0.05,segs=10) | move(-1.3,4.8,2.2) | ${MERAH}`);
  L.push(`navr = sphere(0.05,segs=10) | move(1.3,4.8,2.2) | ${HIJAU}`);
  L.push(`steps = ${multi('box(0.36,0.22,0.035)', [[-1.32, -2.6, .42], [1.32, -2.6, .42], [-1.32, .9, .42], [1.32, .9, .42]])} | ${STEEL}`);
  L.push(`bench = box(2.2,0.5,0.08) | move(0,-0.55,1.2) | add(box(2.2,0.08,0.6) | move(0,-0.3,1.5)) | ${M('canvas', hex('#5f5a45'), .9)}`);
  return L;
}

/* ---------- JET SILUMAN BERPANEL DATAR generik (009) ----------
   P 20 m, bentang 13,2 m, semua permukaan bidang datar bersudut (denah ∩ profil samping ∩ penampang segi banyak).
   Ekor V miring keluar, kanopi bersegi, kisi saluran udara, celah knalpot pipih. Pintu bom = r_pintul / r_pintur. */
function jetSiluman() {
  const L = [], SKIN = M('paint', [.016, .016, .018], .88, .08), PANEL = M('trim', hex('#2a2c30'), .8, .1), GLASS = M('glass', [.22, .19, .1], .08, .6),
    DARK = M('black', [.02, .02, .02], .7), GRILL = M('iron', hex('#3c3e42'), .5, .5);
  const plan = cermin([[0, -10], [6.6, 2.7], [5.7, 4.3], [3.3, 2.9], [2.1, 6.0], [0, 5.3]]);
  const prof = [[-10.4, .55], [-10, .62], [-6.5, 1.55], [-4.3, 2.35], [-2.2, 2.45], [1, 2.05], [6.3, 1.45], [6.6, .4], [-6.5, .3], [-10, .45]];
  const pen = [[-7, .3], [7, .3], [7, .62], [1.25, 2.6], [-1.25, 2.6], [-7, .62]];
  L.push(`_B = ${denah(plan, 0, 3)} | intersect(${sirip(prof, 16)}) | intersect(${sepanjangY(pen, -11, 7)})`);
  L.push(`body = _B | ${SKIN}`);
  // garis panel datar (sedikit menonjol, warna lebih terang) mengikuti tepi depan sayap
  L.push(`panelline = _B | intersect(${denah(cermin([[0, -9.2], [5.9, 2.25], [5.85, 2.55], [0, -8.75]]), 0, 3)}) | scale(1.002,1.002,1.004) | ${PANEL}`);
  L.push(`canopy = _B | intersect(box(2.0,3.0,1.0) | move(0,-5.6,2.3) | rot(0,0,0)) | scale(1.01,1.004,1.01) | ${GLASS}`);
  L.push(`canframe = _B | intersect(box(2.2,0.08,1.2) | move(0,-6.2,2.2) | add(box(2.2,0.08,1.2) | move(0,-5.0,2.3)) | add(box(0.08,3,1.2) | move(0,-5.6,2.3))) | scale(1.02,1.01,1.02) | ${SKIN}`);
  // kisi saluran udara di kiri-kanan atas, celah knalpot pipih di belakang
  L.push(`grill = ${multi('box(0.9,1.3,0.55) | rot(0,-35,0)', [[1.55, -2.6, 1.95]])} | add(box(0.9,1.3,0.55) | rot(0,35,0) | move(-3.1,0,0)) | ${GRILL}`);
  L.push(`exhaust = box(3.8,0.25,0.18) | move(0,5.55,1.35) | ${DARK}`);
  // ekor V: dua papan datar miring 40° keluar
  const ekor = cr([[3.6, 0], [5.2, 3.4], [6.3, 3.55], [7.1, 0]], 1);
  L.push(`tailL = ${sirip(ekor, .14)} | rot(0,-42,0) | move(-1.25,0,1.9) | ${SKIN}`);
  L.push(`tailR = ${sirip(ekor, .14)} | rot(0,42,0) | move(1.25,0,1.9) | ${SKIN}`);
  // pintu bom di perut (part): dua pelat, engsel di sisi luar
  L.push(`r_pintul_panel = box(0.95,3.6,0.05) | move(-0.5,0.3,0.28) | ${PANEL}`);
  L.push(`r_pintur_panel = box(0.95,3.6,0.05) | move(0.5,0.3,0.28) | ${PANEL}`);
  L.push(`bay = box(1.9,3.5,0.06) | move(0,0.3,0.32) | ${DARK}`);
  L.push(`pitot = ${multi('cone(0.025,0.006,1.2,segs=6) | rot(90,0,0)', [[.32, -10.2, .75], [-.32, -10.2, .75]])} | ${GRILL}`);
  // ---- DETAIL ----
  const VELG = M('zinc', hex('#6a6c70'), .5, .4);
  L.push(`seams = _B | scale(1.002,1.002,1.003) | cut(_B | scale(0.99,0.99,0.98)) | intersect(${multi('box(20,0.035,8)', [[0, -3.2, 0], [0, -.2, 0], [0, 2.4, 0]])}) | ${PANEL}`);
  const pintuGigi = (cx, cy, w, h, n = 4) => { const p = []; for (let i = 0; i <= n; i++) p.push([cx - w / 2 + w * i / n, cy - h / 2 - (i % 2 ? .14 : 0)]);
    for (let i = n; i >= 0; i--) p.push([cx - w / 2 + w * i / n, cy + h / 2 + (i % 2 ? .14 : 0)]); return p; };
  L.push(`geardoors = ${gabungAdd([[0, -5.6, .7, 1.6], [-2.1, 1.0, 1.0, 2.2], [2.1, 1.0, 1.0, 2.2]].map(([x, y, w, h]) => denah(pintuGigi(x, y, w, h), .284, .302)))} | ${PANEL}`);
  L.push(`vanes = ${multi('box(0.035,0.32,0.2)', Array.from({length: 11}, (_, i) => [-1.75 + i * .35, 5.55, 1.35]))} | ${GRILL}`);
  const slat = 'box(0.92,0.035,0.57) | add(box(0.92,0.035,0.57), at=[(0,0.22,0),(0,0.44,0),(0,0.66,0),(0,0.88,0),(0,1.1,0)]) | move(0,-0.55,0)';
  L.push(`slats = ${slat} | rot(0,-35,0) | move(1.55,-2.6,1.95) | add(${slat} | rot(0,35,0) | move(-1.55,-2.6,1.95)) | ${DARK}`);
  L.push(`navl = sphere(0.07,segs=10) | move(-6.35,2.75,0.45) | ${MERAH}`);
  L.push(`navr = sphere(0.07,segs=10) | move(6.35,2.75,0.45) | ${HIJAU}`);
  L.push(`pitot2 = ${multi('cone(0.022,0.006,0.9,segs=6) | rot(90,0,0)', [[.62, -9.2, .7], [-.62, -9.2, .7]])} | ${GRILL}`);
  roda(L, 'rodad', 0, -5.6, -.63, .32, .2, BAN, VELG);
  roda(L, 'rodal', -2.1, 1.0, -.55, .4, .26, BAN, VELG); roda(L, 'rodar', 2.1, 1.0, -.55, .4, .26, BAN, VELG);
  L.push(`r_kaki_strut = tube([${P(0, -5.45, -.63)},${P(0, -5.45, .3)}], r=0.07) | add(tube([${P(-2.1, 1.25, -.55)},${P(-2.1, 1.25, .3)}], r=0.09)) | add(tube([${P(2.1, 1.25, -.55)},${P(2.1, 1.25, .3)}], r=0.09)) | ${VELG}`);
  return L;
}

/* ---------- PESAWAT MATA-MATA SAYAP PANJANG generik 1955 (011) ----------
   P 19 m, bentang 31 m (sayap layang ramping), satu mesin jet di badan, kulit logam perak polos (memantulkan senja). */
function jetIntai() {
  const L = [], SKIN = M('zinc', hex('#8f959a'), .55, .35), DARK = M('black', [.04, .04, .04], .6), GLASS = M('glass', [.1, .13, .16], .05, .3),
    TRIM = M('trim', hex('#7d8388'), .45, .6);
  const st = [[-9.5, .05, .05, 1.2], [-9.1, .35, .38, 1.2], [-8, .6, .62, 1.22], [-6, .74, .78, 1.25], [-3, .8, .85, 1.25], [0, .78, .82, 1.25], [3, .65, .7, 1.27], [6, .45, .5, 1.3], [8.6, .32, .36, 1.32], [9.3, .28, .3, 1.32]];
  L.push(`_F = ${badan(st)}`);
  L.push(`body = _F | ${SKIN}`);
  L.push(`canopy = sphere(1) | scale(0.48,1.3,0.5) | cut(box(2,3,2) | move(0,0,-1)) | move(0,-6.7,1.92) | ${GLASS}`);
  L.push(`intake = ${multi('sphere(1) | scale(0.34,0.9,0.42) | cut(box(2,2,2) | move(0,1,0))', [[-.72, -4.0, 1.35], [.72, -4.0, 1.35]])} | ${SKIN}`);
  L.push(`intakemouth = ${multi('cyl(0.24,0.04,segs=16,axis=y)', [[-.74, -4.02, 1.35], [.74, -4.02, 1.35]])} | ${DARK}`);
  L.push(`nozzle = cyl(0.27,0.5,segs=20,axis=y) | move(0,9.45,1.32) | ${DARK}`);
  const ws = [0, 2, 5, 8, 11, 13.5, 15.5].map(x => { const k = x / 15.5; return [x, 3.1 - 1.9 * k, -1.0 + .55 * k, 1.05 + .35 * k, .13 - .03 * k]; });
  L.push(`wing = ${sayap(ws.slice().reverse().map(([x, ...r]) => [-x, ...r]).concat(ws.slice(1)), 48)} | ${SKIN}`);
  L.push(`skids = ${multi('box(0.12,0.5,0.25) | bevel(sharp,0.04)', [[-15.3, .2, .95], [15.3, .2, .95]])} | ${TRIM}`);
  const ts = [0, 1.6, 3.1].map(x => [x, 1.6 - .5 * x / 3.1, 7.4 + .2 * x / 3.1, 1.45, .1]);
  L.push(`tailplane = ${sayap(ts.slice().reverse().map(([x, ...r]) => [-x, ...r]).concat(ts.slice(1)), 24)} | ${SKIN}`);
  L.push(`fin = ${sirip(cr([[6.4, 1.7], [7.6, 2.6], [8.6, 4.0], [9.3, 4.15], [9.5, 3.8], [9.4, 1.6]], 3), .16)} | ${SKIN}`);
  // ---- DETAIL ----
  const SEAM = M('trim', hex('#6f757a'), .5, .4);
  L.push(`seams = ${cincin(st, [-8.4, -7.5, -4.9, -2.2, .9, 3.8, 6.8], .025)} | ${SEAM}`);
  L.push(`qbay = ${bingkai(st, [0, -8.0, 1.85, 4, 1.6, .5], .04)} | ${SEAM}`);
  L.push(`canframe = sphere(1) | scale(0.5,1.32,0.52) | cut(box(2,3,2) | move(0,0,-1)) | intersect(${multi('box(1.2,0.05,1.2)', [[0, -.75, .5], [0, 0, .5], [0, .75, .5]])} | add(box(0.05,3,1.2) | move(0,0,0.5))) | move(0,-6.7,1.92) | ${TRIM}`);
  const hinge = sg => ws.map(([x, c, le, z, tk]) => P(sg * x, le + .72 * c, z + .3 * tk * c + .012));
  L.push(`hinges = tube([${hinge(-1).reverse().join(',')},${hinge(1).slice(1).join(',')}], r=0.014) | ${SEAM}`);
  const potong = []; [4.5, 10].forEach(x => { const k = x / 15.5, c = 3.1 - 1.9 * k, le = -1 + .55 * k, z = 1.05 + .35 * k, tk = .13 - .03 * k;
    [-1, 1].forEach(sg => potong.push(`tube([${P(sg * x, le + .72 * c, z + .3 * tk * c + .012)},${P(sg * x, le + c, z + .012)}], r=0.012)`)); });
  L.push(`flapcuts = ${gabungAdd(potong)} | ${SEAM}`);
  [-.2, .2].forEach((x, i) => roda(L, 'rodad' + i, x, -3.4, .05, .32, .16, BAN, TRIM));
  [-.12, .12].forEach((x, i) => roda(L, 'rodab' + i, x, 6.6, -.07, .2, .1, BAN, TRIM));
  L.push(`r_kaki_strut = box(0.18,0.5,0.4) | move(0,-3.4,0.3) | add(tube([${P(0, 6.6, -.07)},${P(0, 6.5, .85)}], r=0.05)) | ${DARK}`);
  L.push(`r_kaki_pogo = tube([${P(-7.5, .2, 1.2)},${P(-7.5, .2, -.07)}], r=0.04) | add(tube([${P(7.5, .2, 1.2)},${P(7.5, .2, -.07)}], r=0.04)) | ${TRIM}`);
  roda(L, 'rodapl', -7.5, .2, -.07, .2, .1, BAN, TRIM); roda(L, 'rodapr', 7.5, .2, -.07, .2, .1, BAN, TRIM);
  L.push(`antennas = box(0.03,0.45,0.35) | rot(-15,0,0) | move(0,2.5,1.95) | add(box(0.03,0.3,0.25) | move(0,-1.5,0.35)) | ${DARK}`);
  L.push(`beacon = sphere(0.07,segs=10) | move(0,0.5,2.08) | ${MERAH}`);
  L.push(`navl = sphere(0.06,segs=10) | move(-15.45,0.3,1.42) | ${MERAH}`);
  L.push(`navr = sphere(0.06,segs=10) | move(15.45,0.3,1.42) | ${HIJAU}`);
  L.push(`scoop = box(0.3,0.9,0.22) | bevel(sharp,0.08) | move(0,-3.8,2.08) | ${SKIN}`);
  L.push(`probe = cyl(0.02,1.0,segs=8,axis=y) | move(0,-10.0,1.2) | ${TRIM}`);
  return L;
}

/* ---------- JET HITAM SUPERSONIK generik 60-an (017) ----------
   P 32,7 m, bentang 16,9 m: badan pipih bertepi tajam (chine), sayap delta, dua nasel mesin besar berkerucut kejut,
   dua sirip miring ke dalam. Hitam doff polos. */
function jetHitam() {
  const L = [], SKIN = M('black', [.011, .011, .013], .9, .05), DARK = M('black', [.02, .02, .02], .6), GLASS = M('glass', [.1, .12, .14], .05, .4),
    TI = M('iron', hex('#3e3f42'), .6, .5);
  // badan: tabung elips ramping + chine = pelat lensa tipis di kiri-kanan (dari hidung melebar, menyatu ke sayap)
  const st = [[-16.3, .05, .05, 1.7], [-15, .4, .38, 1.72], [-12, .78, .66, 1.75], [-8, 1.0, .82, 1.75], [-4, 1.05, .88, 1.72], [0, 1.0, .88, 1.7],
    [5, .92, .8, 1.68], [10, .75, .62, 1.68], [14, .5, .42, 1.68], [15.6, .3, .26, 1.68]];
  L.push(`_F = ${badan(st, 64)}`);
  L.push(`body = _F | ${SKIN}`);
  const chine = cermin(cr([[0, -16.1], [.55, -14.8], [1.4, -11.5], [2.3, -7.5], [3.2, -4.5], [3.6, -2.5], [3.6, 2], [0, 2]], 4));
  L.push(`chine = ${denah(chine, 1.62, 1.8)} | bevel(sharp,0.08) | ${SKIN}`);
  // sayap delta tipis
  const plan = cermin([[0, -6], [3.8, -4.5], [8.45, 9.5], [8.2, 11.2], [0, 11.2]]);
  L.push(`wing = ${denah(plan, 1.36, 1.6)} | bevel(sharp,0.1) | ${SKIN}`);
  // nasel mesin: tabung + kerucut kejut di depan + nosel belakang
  [-1, 1].forEach(s => { const x = s * 4.2, n = s > 0 ? 'r' : 'l';
    L.push(`nacelle${n} = ${badan([[-4.2, .7, .7, 1.66], [-3, .88, .88, 1.66], [2, .95, .95, 1.66], [9, .9, .9, 1.66], [12.6, .82, .82, 1.66]], 40)} | move(${f(x)},0,0) | ${SKIN}`);
    L.push(`spike${n} = cone(0.6,0.02,3.2,segs=24) | rot(90,0,0) | move(${f(x)},-4.0,1.66) | ${TI}`);
    L.push(`inlet${n} = cyl(0.66,0.05,segs=24,axis=y) | move(${f(x)},-4.18,1.66) | ${DARK}`);
    L.push(`nozzle${n} = cyl(0.72,0.6,segs=24,axis=y) | move(${f(x)},12.85,1.66) | ${DARK}`);
    L.push(`fin${n} = ${sirip(cr([[7.4, 0], [9.6, 2.2], [11.3, 3.2], [12.6, 3.25], [12.4, 0]], 2), .14)} | rot(0,${s * -15},0) | move(${f(x)},0,2.35) | ${SKIN}`); });
  // ---- DETAIL ----
  const SEAM = M('trim', [.03, .03, .035], .7, .2), VELG = M('zinc', hex('#5a5c60'), .5, .4);
  const NS = [[-4.2, .7, .7, 1.66], [-3, .88, .88, 1.66], [2, .95, .95, 1.66], [9, .9, .9, 1.66], [12.6, .82, .82, 1.66]];
  L.push(`canopy1 = _F | intersect(box(1.1,1.7,1.0) | move(0,-11.1,2.4)) | scale(1.03,1.003,1.02) | ${GLASS}`);
  L.push(`canopy2 = _F | intersect(box(0.9,1.1,1.0) | move(0,-9.1,2.45)) | scale(1.03,1.003,1.02) | ${GLASS}`);
  L.push(`canbars = _F | intersect(${multi('box(1.2,0.06,1.0)', [[0, -11.95, 2.4], [0, -10.25, 2.4], [0, -9.65, 2.45], [0, -8.55, 2.45]])} | add(box(0.06,3.6,1.0) | move(0,-10.1,2.4))) | scale(1.04,1.004,1.025) | ${SEAM}`);
  L.push(`seams = ${cincin(st, [-13.5, -7, -1, 5, 10.5], .03, .01)} | ${SEAM}`);
  const kor = []; [-1, 1].forEach(sg => { for (let i = 0; i < 8; i++) kor.push([sg * (1.2 + i * .25), 4.2, 1.615]); });
  L.push(`corrug = ${multi('box(0.05,6.0,0.04)', kor)} | ${SEAM}`);
  [-1, 1].forEach(sg => { const x = sg * 4.2, n = sg > 0 ? 'r' : 'l';
    L.push(`nacseam${n} = ${cincin(NS, [-2.4, 1, 4.5, 8, 11], .035, .01)} | move(${f(x)},0,0) | ${SEAM}`);
    L.push(`louver${n} = ${multi('box(0.06,0.42,0.12)', [0, 1, 2, 3, 4, 5, 6, 7].map(i => [x + sg * .6, -1.6 + i * .55, 2.33]))} | ${DARK}`);
    L.push(`petal${n} = box(0.16,0.55,0.04) | move(0,0,0.76) | radial(16, r=0, axis=y) | move(${f(x)},13.0,1.66) | ${TI}`); });
  L.push(`refuel = box(0.5,0.7,0.03) | move(0,-3.0,2.61) | ${SEAM}`);
  L.push(`probe = cone(0.05,0.01,1.4,segs=10) | rot(90,0,0) | move(0,-16.25,1.7) | ${TI}`);
  [-.24, .24].forEach((x, i) => roda(L, 'rodad' + i, x, -8.6, -1.1, .4, .2, BAN, VELG));
  [-1, 1].forEach(sg => [0, 1, 2].forEach(i => roda(L, `roda${sg > 0 ? 'r' : 'l'}${i}`, sg * (2.25 + i * .34), 3.2, -1.05, .46, .26, BAN, VELG)));
  L.push(`r_kaki_strut = tube([${P(0, -8.6, -1.1)},${P(0, -8.5, 1.1)}], r=0.08) | add(tube([${P(-2.59, 3.2, -1.05)},${P(-2.6, 3.0, 1.4)}], r=0.11)) | add(tube([${P(2.59, 3.2, -1.05)},${P(2.6, 3.0, 1.4)}], r=0.11)) | ${VELG}`);
  L.push(`navl = sphere(0.07,segs=10) | move(-8.3,10.4,1.48) | ${MERAH}`);
  L.push(`navr = sphere(0.07,segs=10) | move(8.3,10.4,1.48) | ${HIJAU}`);
  return L;
}

/* ---------- PESAWAT TANKER JET 4 mesin generik (017) ----------
   P 41,5 m, bentang 39,9 m, sayap menyapu 35°, mesin bergantung di pylon, boom isi bahan bakar di ekor = r_boom. Abu polos. */
function jetTanker() {
  const L = [], SKIN = M('paint', hex('#9da3a6'), .45, .35), BELLY = M('zinc', hex('#8a9093'), .5, .35), DARK = M('black', [.04, .04, .04], .6),
    GLASS = M('glass', [.1, .13, .16], .05, .3), TRIM = M('trim', hex('#55595c'), .5, .3);
  const st = [[-20.8, .05, .05, 3.1], [-20.2, .9, .9, 3.0], [-18.8, 1.6, 1.65, 3.05], [-16.5, 1.95, 2.0, 3.1], [-10, 2.0, 2.05, 3.1], [8, 2.0, 2.05, 3.1], [13, 1.75, 1.75, 3.3],
    [17, 1.15, 1.1, 3.75], [20, .55, .55, 4.1], [20.8, .2, .25, 4.2]];
  L.push(`_F = ${badan(st, 64)}`);
  L.push(`body = _F | cut(box(5,50,3) | move(0,0,0.637)) | ${SKIN}`);
  L.push(`belly = _F | intersect(box(5,50,3) | move(0,0,0.637)) | ${BELLY}`);
  L.push(`windscreen = _F | intersect(box(3,1.2,0.65) | move(0,-18.7,4.0)) | scale(1.01,1.003,1.01) | ${GLASS}`);
  L.push(`windows = ${multi('box(4.2,0.22,0.3)', Array.from({length: 22}, (_, i) => [0, -15.5 + i * 1.1, 3.55]))} | intersect(_F | scale(1.005,1,1.002) | cut(_F | scale(0.95,1,0.98))) | ${DARK}`);
  const sw = Math.tan(35 * Math.PI / 180);
  const ws = [0, 2.2, 6, 10, 14, 17.5, 19.95].map(x => { const k = x / 19.95, c = 8.2 - 5.8 * Math.min(1, k * 1.25) - .4 * k; return [x, c, -4.2 + Math.max(0, x - 2) * sw, 1.6 + x * Math.tan(6 * Math.PI / 180), .12]; });
  L.push(`wing = ${sayap(ws.slice().reverse().map(([x, ...r]) => [-x, ...r]).concat(ws.slice(1)), 56)} | ${SKIN}`);
  [-14.5, -7.8, 7.8, 14.5].forEach((x, i) => { const y = -6.5 + (Math.abs(x) - 2) * sw, z = 1.6 + Math.abs(x) * Math.tan(6 * Math.PI / 180);
    L.push(`eng${i} = ${badan([[y - 2.6, .72, .72, z - 1.35], [y - 2.2, .95, .95, z - 1.35], [y + 1.5, .9, .9, z - 1.35], [y + 2.6, .62, .62, z - 1.35]], 32)} | move(${f(x)},0,0) | ${BELLY}`);
    L.push(`inlet${i} = cyl(0.7,0.05,segs=24,axis=y) | move(${f(x)},${f(y - 2.62)},${f(z - 1.35)}) | ${DARK}`);
    L.push(`pylon${i} = box(0.25,3.0,0.9) | bevel(sharp,0.08) | move(${f(x)},${f(y - .4)},${f(z - .7)}) | ${SKIN}`); });
  const ts = [0, 2, 4.5, 6.6].map(x => [x, 4.4 - 2.4 * x / 6.6, 13.8 + x * Math.tan(35 * Math.PI / 180), 4.0, .1]);
  L.push(`tailplane = ${sayap(ts.slice().reverse().map(([x, ...r]) => [-x, ...r]).concat(ts.slice(1)), 32)} | ${SKIN}`);
  L.push(`fin = ${sirip(cr([[12.5, 4.5], [15.5, 6.5], [18.2, 10.6], [19.8, 12.0], [21.2, 12.0], [20.9, 4.4]], 3), .35)} | ${SKIN}`);
  // boom isi bahan bakar (part, engsel di ujung atas): tabung miring + sirip kecil V
  L.push(`r_boom_tabung = tube([${P(0, 18.2, 2.9)},${P(0, 26.5, -1.4)}], r=0.22) | ${TRIM}`);
  // ---- DETAIL ----
  const SEAM = M('trim', hex('#7f8588'), .5, .3), VELG = M('zinc', hex('#8e9295'), .45, .5);
  L.push(`seams = ${cincin(st, [-17.2, -13, -8, -3, 2, 7, 11.5, 15], .035)} | ${SEAM}`);
  L.push(`wsbars = ${tempel(st, [-1.05, -.42, 0, .42, 1.05].map(x => [x, -18.7, 4.0, .07, 1.3, .7]), .02)} | ${SEAM}`);
  L.push(`eyebrow = ${tempel(st, [[-.75, -18.2, 4.55, .5, .5, .22], [.75, -18.2, 4.55, .5, .5, .22]])} | ${GLASS}`);
  L.push(`crewdoor = ${bingkai(st, [-1.8, -16.6, 3.4, 1.0, .95, 1.9], .05)} | ${SEAM}`);
  L.push(`cargodoor = ${bingkai(st, [-1.8, -12.6, 4.1, 1.2, 3.4, 2.1], .06)} | ${SEAM}`);
  L.push(`overwing = ${bingkai(st, [1.8, 1.0, 3.5, 1.2, .6, .9], .04)} | ${SEAM}`);
  [-14.5, -7.8, 7.8, 14.5].forEach((x, i) => { const y = -6.5 + (Math.abs(x) - 2) * sw, z = 1.6 + Math.abs(x) * Math.tan(6 * Math.PI / 180) - 1.35;
    L.push(`fan${i} = cone(0.22,0.02,0.4,segs=16) | rot(90,0,0) | move(${f(x)},${f(y - 2.63)},${f(z)}) | add(box(0.1,0.02,0.56) | rot(0,0,25) | move(0,0,0.36) | radial(18, r=0, axis=y) | move(${f(x)},${f(y - 2.66)},${f(z)})) | ${TRIM}`);
    L.push(`exh${i} = cone(0.55,0.12,0.8,segs=20) | rot(-90,0,0) | move(${f(x)},${f(y + 2.55)},${f(z)}) | ${DARK}`); });
  const ft = []; [4.5, 8, 11.5, 15].forEach(xa => { const k = xa / 19.95, c = 8.2 - 5.8 * Math.min(1, k * 1.25) - .4 * k, le = -4.2 + Math.max(0, xa - 2) * sw, z = 1.6 + xa * Math.tan(6 * Math.PI / 180);
    [-1, 1].forEach(sg => ft.push([sg * xa, le + c - .3, z - .18])); });
  L.push(`flaptracks = ${multi('sphere(1,segs=14) | scale(0.17,1.5,0.24)', ft)} | ${SKIN}`);
  L.push(`r_boom_rudv = box(2.6,0.7,0.05) | rot(0,30,0) | move(-1.1,21.2,1.25) | add(box(2.6,0.7,0.05) | rot(0,-30,0) | move(1.1,21.2,1.25)) | ${TRIM}`);
  L.push(`r_boom_nozzle = cyl(0.12,0.9,segs=12,axis=y) | rot(-27,0,0) | move(0,26.9,-1.6) | ${DARK}`);
  L.push(`boomwin = ${tempel(st, [[0, 17.4, 2.75, 1.2, .9, .35]])} | ${GLASS}`);
  [-.3, .3].forEach((x, i) => roda(L, 'rodad' + i, x, -15.5, .5, .5, .3, BAN, VELG));
  [-1, 1].forEach(sg => [[2.4, .3], [3.2, .3], [2.4, 1.7], [3.2, 1.7]].forEach(([xa, ya], i) => roda(L, `roda${sg > 0 ? 'r' : 'l'}${i}`, sg * xa, ya, .56, .56, .34, BAN, VELG)));
  L.push(`r_kaki_strut = tube([${P(0, -15.5, .5)},${P(0, -15.4, 1.4)}], r=0.1) | add(tube([${P(-2.8, 1.0, .56)},${P(-2.8, 1.0, 1.9)}], r=0.14)) | add(tube([${P(2.8, 1.0, .56)},${P(2.8, 1.0, 1.9)}], r=0.14)) | add(box(1.1,1.6,0.12) | move(-2.8,1.0,0.56)) | add(box(1.1,1.6,0.12) | move(2.8,1.0,0.56)) | ${VELG}`);
  L.push(`antennas = ${multi('box(0.04,0.5,0.4) | rot(-20,0,0)', [[0, -12, 5.3], [0, -2, 5.3], [0, 8, 5.3]])} | add(box(0.04,0.5,0.35) | move(0,-6,0.95)) | ${DARK}`);
  L.push(`beacontop = sphere(0.12,segs=12) | move(0,-5,5.18) | ${MERAH}`);
  L.push(`beaconbot = sphere(0.12,segs=12) | move(0,4,1.02) | ${MERAH}`);
  L.push(`navl = sphere(0.1,segs=10) | move(-19.95,9.0,3.7) | ${MERAH}`);
  L.push(`navr = sphere(0.1,segs=10) | move(19.95,9.0,3.7) | ${HIJAU}`);
  L.push(`taillight = sphere(0.09,segs=10) | move(0,20.85,4.2) | ${PUTIH}`);
  return L;
}

/* ---------- PESAWAT PENUMPANG 4 baling-baling generik 1950-an (011) ----------
   P 32 m, bentang 35,8 m, badan perak beratap putih + garis jendela biru polos (tanpa nama/logo). Baling-baling = r_prop1..4. */
function pesawatPenumpang() {
  const L = [], SKIN = M('chrome', hex('#c2c6ca'), .3, .8), ROOF = M('paint', hex('#eef0ee'), .4, .1), STRIPE = M('trim', hex('#2d4f7c'), .4, .2),
    DARK = M('black', [.04, .04, .04], .6), GLASS = M('glass', [.1, .13, .16], .05, .3);
  const st = [[-16, .05, .05, 3.0], [-15.4, .8, .85, 3.0], [-14, 1.45, 1.55, 3.05], [-11.5, 1.75, 1.85, 3.1], [5, 1.75, 1.85, 3.1], [10, 1.45, 1.5, 3.3],
    [13.5, .8, .85, 3.7], [15.6, .3, .35, 4.0], [16, .15, .2, 4.05]];
  L.push(`_F = ${badan(st, 64)}`);
  L.push(`body = _F | cut(box(5,50,3) | move(0,0,5.57)) | ${SKIN}`);
  L.push(`roof = _F | intersect(box(5,50,3) | move(0,0,5.57)) | ${ROOF}`);
  L.push(`stripe = _F | intersect(box(5,26,0.55) | move(0,-1.5,3.45)) | scale(1.006,1,1) | ${STRIPE}`);
  L.push(`windows = ${multi('box(0.46,0.42,4.0) | bevel(vertical,0.13,segs=3) | rot(0,90,0)', Array.from({length: 13}, (_, i) => [0, -9.5 + i * 1.35, 3.95]))} | intersect(_F | scale(1.006,1,1.002) | cut(_F | scale(0.95,1,0.98))) | ${DARK}`);
  L.push(`windscreen = _F | intersect(box(3,1.3,0.6) | move(0,-14.5,3.8)) | scale(1.01,1.003,1.01) | ${GLASS}`);
  const ws = [0, 3, 7, 11, 15, 17.9].map(x => { const k = x / 17.9; return [x, 5.2 - 3.2 * k, -3.2 + 1.0 * k, 2.1 + x * Math.tan(5 * Math.PI / 180), .15 - .04 * k]; });
  L.push(`wing = ${sayap(ws.slice().reverse().map(([x, ...r]) => [-x, ...r]).concat(ws.slice(1)), 48)} | ${SKIN}`);
  [-11.2, -5.3, 5.3, 11.2].forEach((x, i) => { const z = 2.1 + Math.abs(x) * Math.tan(5 * Math.PI / 180) + .05;
    L.push(`nacelle${i} = ${badan([[-5.8, .2, .2, z], [-5.4, .6, .65, z], [-4.6, .72, .76, z - .05], [-1, .66, .7, z - .15], [1.8, .3, .35, z - .1]], 32)} | move(${f(x)},0,0) | ${SKIN}`);
    L.push(`r_prop${i + 1}_spinner = cone(0.3,0.02,0.6,segs=16) | rot(90,0,0) | move(${f(x)},-6.05,${f(z)}) | ${DARK}`);
    L.push(`r_prop${i + 1}_bilah = box(0.26,0.06,1.9) | bevel(sharp,0.03) | move(0,0,0.95) | radial(3, r=0, axis=y) | move(${f(x)},-5.85,${f(z)}) | ${DARK}`); });
  const ts = [0, 2.5, 5.9].map(x => [x, 3.6 - 1.8 * x / 5.9, 11.2 + .6 * x / 5.9, 4.0, .1]);
  L.push(`tailplane = ${sayap(ts.slice().reverse().map(([x, ...r]) => [-x, ...r]).concat(ts.slice(1)), 24)} | ${SKIN}`);
  L.push(`fin = ${sirip(cr([[9.6, 4.6], [12.4, 6.0], [14.2, 8.6], [15.5, 9.1], [16.1, 8.6], [16.0, 4.0]], 3), .3)} | ${SKIN}`);
  // ---- DETAIL ----
  const SEAM = M('trim', hex('#8f9498'), .4, .6), VELG = M('zinc', hex('#9a9ea2'), .4, .6), BOOT = M('rubber', [.03, .03, .03], .8);
  L.push(`seams = ${cincin(st, [-13.2, -10, -4, 2, 7.5, 12], .03)} | ${SEAM}`);
  L.push(`wsbars = ${tempel(st, [-.9, -.3, .3, .9].map(x => [x, -14.5, 3.8, .07, 1.4, .65]), .02)} | ${SEAM}`);
  L.push(`paxdoor = ${bingkai(st, [-1.6, 9.2, 3.1, 1, .85, 1.75], .05)} | ${SEAM}`);
  L.push(`crewdoor = ${bingkai(st, [1.6, -12.5, 3.2, 1, .7, 1.45], .05)} | ${SEAM}`);
  L.push(`cargodoor = ${bingkai(st, [-1.6, -7.5, 1.95, 1, 1.1, .8], .04)} | add(${bingkai(st, [-1.6, 4.5, 1.95, 1, 1.1, .8], .04)}) | ${SEAM}`);
  [-11.2, -5.3, 5.3, 11.2].forEach((x, i) => { const z = 2.1 + Math.abs(x) * Math.tan(5 * Math.PI / 180) + .05;
    L.push(`stacks${i} = ${multi('cyl(0.07,0.35,segs=10,axis=y)', [[x - .62, -3.2, z - .2], [x + .62, -3.2, z - .2]])} | ${DARK}`);
    L.push(`cowl${i} = ${cincin([[-5.8, .2, .2, z], [-5.4, .6, .65, z], [-4.6, .72, .76, z - .05], [-1, .66, .7, z - .15], [1.8, .3, .35, z - .1]], [-4.3, -3.6], .03, .01)} | move(${f(x)},0,0) | ${SEAM}`); });
  const lew = (arr, sg) => arr.map(([x, c, lea, z]) => P(sg * x, lea + .04, z));
  L.push(`boots = tube([${lew(ws, -1).reverse().join(',')},${lew(ws, 1).slice(1).join(',')}], r=0.075) | add(tube([${lew(ts, -1).reverse().join(',')},${lew(ts, 1).slice(1).join(',')}], r=0.05)) | ${BOOT}`);
  [-.25, .25].forEach((x, i) => roda(L, 'rodad' + i, x, -12.0, .45, .45, .26, BAN, VELG));
  [-1, 1].forEach(sg => [-.35, .35].forEach((dx, i) => roda(L, `roda${sg > 0 ? 'r' : 'l'}${i}`, sg * 5.3 + dx, -1.4, .62, .62, .3, BAN, VELG)));
  L.push(`r_kaki_strut = tube([${P(0, -12.0, .45)},${P(0, -11.9, 1.4)}], r=0.08) | add(tube([${P(-5.3, -1.4, .62)},${P(-5.3, -1.6, 2.1)}], r=0.13)) | add(tube([${P(5.3, -1.4, .62)},${P(5.3, -1.6, 2.1)}], r=0.13)) | ${VELG}`);
  L.push(`wire = tube([${P(0, -11, 4.93)},${P(0, 14.0, 7.8)}], r=0.012) | ${DARK}`);
  L.push(`beacon = sphere(0.1,segs=10) | move(0,0,4.97) | ${MERAH}`);
  L.push(`navl = sphere(0.09,segs=10) | move(-17.9,-1.5,3.67) | ${MERAH}`);
  L.push(`navr = sphere(0.09,segs=10) | move(17.9,-1.5,3.67) | ${HIJAU}`);
  L.push(`taillight = sphere(0.08,segs=10) | move(0,16.05,4.05) | ${PUTIH}`);
  return L;
}

/* ---------- BOM LUNCUR berhidung kaca generik 1943 (014) ----------
   P 3,8 m: badan tabung, hidung kerucut ber-jendela 3 lensa (kokpit merpati), sayap silang di tengah, ekor silang.
   Sirip kemudi = r_siripl / r_siripr. Zaitun polos, pita logam. */
function bomLuncur() {
  const L = [], OD = M('olive', hex('#565c3c'), .65, .2), STEEL = M('iron', hex('#56585a'), .45, .6), GLASS = M('glass', [.15, .2, .22], .05, .3),
    DARK = M('black', [.04, .04, .04], .6);
  const st = [[-1.95, .05, .05, 0], [-1.85, .22, .22, 0], [-1.55, .38, .38, 0], [-1.1, .45, .45, 0], [1.2, .45, .45, 0], [1.75, .32, .32, 0], [1.95, .18, .18, 0]];
  L.push(`_F = ${badan(st, 40)} | move(0,0,0.6)`);
  L.push(`body = _F | cut(box(2,1.0,2) | move(0,-1.55,0.6)) | ${OD}`);
  L.push(`nose = _F | intersect(box(2,1.0,2) | move(0,-1.55,0.6)) | ${STEEL}`);
  L.push(`lens = ${multi('cyl(0.085,0.04,segs=20,axis=y)', [[0, -1.88, .72], [-.11, -1.86, .55], [.11, -1.86, .55]])} | ${GLASS}`);
  L.push(`bands = ${multi('cyl(0.462,0.06,segs=40,axis=y)', [[0, -1.05, .6], [0, 0, .6], [0, 1.05, .6]])} | ${STEEL}`);
  // sayap silang (2 bilah datar menyilang 90°, diputar 45° supaya membentuk X)
  const wplan = cermin([[0, -.35], [1.25, .25], [1.25, .55], [0, .55]]);
  L.push(`wings = ${denah(wplan, -.025, .025)} | add(${denah(wplan, -.025, .025)} | rot(0,90,0)) | rot(0,45,0) | move(0,0,0.6) | ${OD}`);
  const tplan = cermin([[0, 1.15], [.72, 1.55], [.72, 1.85], [0, 1.85]]);
  L.push(`tail = ${denah(tplan, -.02, .02)} | add(${denah(tplan, -.02, .02)} | rot(0,90,0)) | move(0,0,0.6) | ${OD}`);
  L.push(`r_siripl_flap = box(0.5,0.18,0.03) | move(-0.55,1.95,0.6) | ${STEEL}`);
  L.push(`r_siripr_flap = box(0.5,0.18,0.03) | move(0.55,1.95,0.6) | ${STEEL}`);
  L.push(`lug = box(0.12,0.3,0.12) | move(0,-0.2,1.1) | ${DARK}`);
  // ---- DETAIL ----
  const RIVET = M('iron', hex('#6b6d6f'), .4, .7), kul = d => `${kulit(st, d, 40)} | move(0,0,0.6)`;
  L.push(`hatch = ${kul(.008)} | intersect(box(0.3,0.55,0.32) | move(0.42,-0.45,0.6) | add(box(0.3,0.55,0.32) | move(-0.42,-0.45,0.6))) | cut(box(2,0.47,0.24) | move(0,-0.45,0.6)) | ${DARK}`);
  const sc = []; [-1, 1].forEach(sg => [-.7, -.2].forEach(y => [-.12, .12].forEach(dz => sc.push([sg * Math.sqrt(.458 ** 2 - dz * dz), y, .6 + dz]))));
  L.push(`screws = ${multi('sphere(0.014,segs=8)', sc)} | ${RIVET}`);
  const riv = []; [-1.05, 0, 1.05].forEach(y => { for (let k = 0; k < 16; k++) { const a = k / 16 * 2 * Math.PI; riv.push([.466 * Math.cos(a), y, .6 + .466 * Math.sin(a)]); } });
  for (let k = 0; k < 12; k++) { const a = k / 12 * 2 * Math.PI; riv.push([.452 * Math.cos(a), -1.12, .6 + .452 * Math.sin(a)]); }
  L.push(`rivets = ${multi('sphere(0.013,segs=6)', riv)} | ${RIVET}`);
  L.push(`hoods = ${multi('pipe(0.105,0.085,0.07,axis=y)', [[0, -1.9, .72], [-.11, -1.88, .55], [.11, -1.88, .55]])} | ${STEEL}`);
  L.push(`r_vane_hub = cone(0.06,0.02,0.12,segs=12) | rot(-90,0,0) | move(0,1.95,0.6) | add(box(0.03,0.01,0.12) | move(0,0,0.07) | radial(4, r=0, axis=y) | move(0,2.02,0.6)) | ${STEEL}`);
  return L;
}

/* ---------- EKRANOPLAN generik raksasa 60-an (021) ----------
   P 92 m, bentang 37,6 m, tinggi ~22 m. Lambung kapal terbang panjang (dasar ber-step), sayap pendek dengan pelampung ujung,
   ekor T raksasa, 8 mesin jet di sayap depan pendek dekat hidung + 2 di pangkal sirip. Abu polos, TANPA huruf/nomor. */
function ekranoplan() {
  const L = [], SKIN = M('paint', hex('#767c82'), .6, .25), HULL = M('zinc', hex('#4f5458'), .65, .3), DARK = M('black', [.04, .04, .04], .6),
    GLASS = M('glass', [.1, .13, .16], .05, .3), TRIM = M('trim', hex('#6d7378'), .5, .3);
  const st = [[-46, .3, .6, 5.5, 2], [-44, 2.0, 2.6, 5.8, 2.4], [-40, 3.2, 3.6, 6.0, 2.8], [-32, 3.6, 4.0, 6.0, 3], [-10, 3.6, 4.1, 6.0, 3], [10, 3.5, 4.1, 6.0, 3],
    [24, 3.0, 3.6, 6.4, 2.8], [34, 2.2, 2.8, 7.2, 2.4], [42, 1.3, 1.9, 8.0, 2.2], [46, .7, 1.2, 8.4, 2]];
  L.push(`_F = ${badan(st, 64)}`);
  L.push(`body = _F | cut(box(10,100,4) | move(0,0,1.6)) | ${SKIN}`);
  L.push(`hull = _F | intersect(box(10,100,4) | move(0,0,1.6)) | cut(box(10,6,1.2) | move(0,4,2.0)) | ${HULL}`);
  L.push(`windscreen = _F | intersect(box(8,2.2,1.4) | move(0,-41.2,9.0)) | scale(1.01,1.003,1.01) | ${GLASS}`);
  L.push(`portholes = ${multi('sphere(0.32,segs=12)', [-34, -30, -26, -22, -18].flatMap(y => [[-3.55, y, 7.2], [3.55, y, 7.2]]))} | ${DARK}`);
  // sayap utama pendek, rendah, dengan pelampung/pelat ujung
  const ws = [0, 4, 9, 14, 18.8].map(x => [x, 24 - 8 * x / 18.8, -6 + 5 * x / 18.8, 3.2 + x * .03, .14]);
  L.push(`wing = ${sayap(ws.slice().reverse().map(([x, ...r]) => [-x, ...r]).concat(ws.slice(1)), 40)} | ${SKIN}`);
  L.push(`floats = ${multi('box(1.2,14,3.6) | bevel(sharp,0.5)', [[-18.9, 4.5, 2.6], [18.9, 4.5, 2.6]])} | ${HULL}`);
  // sayap depan pendek (canard) dengan 4 mesin jet per sisi di atasnya
  const cs = [0, 6, 13].map(x => [x, 7.5 - 2.5 * x / 13, -36.5, 8.3, .12]);
  L.push(`canard = ${sayap(cs.slice().reverse().map(([x, ...r]) => [-x, ...r]).concat(cs.slice(1)), 24)} | ${SKIN}`);
  const mesin = [4.9, 7.2, 9.5, 11.8].flatMap(x => [[-x, -33, 10.1], [x, -33, 10.1]]);
  L.push(`engines = ${multi(`${badan([[-3.6, .9, .9, 0], [-3.1, 1.1, 1.1, 0], [3.0, 1.05, 1.05, 0], [3.8, .75, .75, 0]], 24)}`, mesin)} | ${TRIM}`);
  L.push(`inlets = ${multi('cyl(0.88,0.06,segs=20,axis=y)', mesin.map(([x, y, z]) => [x, y - 3.63, z]))} | ${DARK}`);
  // ekor T: sirip besar + stabilisator di puncak + 2 mesin di pangkal
  L.push(`fin = ${sirip(cr([[24, 8.5], [30, 12], [37, 19.5], [41, 21.6], [45.5, 21.6], [46.2, 8.5]], 3), .9)} | ${SKIN}`);
  const ts = [0, 6, 12, 18.8].map(x => [x, 8.5 - 3.5 * x / 18.8, 37 + 2.5 * x / 18.8, 21.2, .1]);
  L.push(`tailplane = ${sayap(ts.slice().reverse().map(([x, ...r]) => [-x, ...r]).concat(ts.slice(1)), 32)} | ${SKIN}`);
  L.push(`tailengines = ${multi(`${badan([[-3, .8, .8, 0], [2.8, .8, .8, 0]], 24)}`, [[-2.4, 30, 11.6], [2.4, 30, 11.6]])} | ${TRIM}`);
  // ---- DETAIL ----
  const SEAM = M('trim', hex('#5f656a'), .5, .3), RAIL = M('iron', hex('#4a4e52'), .5, .5);
  L.push(`seams = ${cincin(st, [-38, -28, -18, -8, 2, 12, 22, 32], .06, .02)} | ${SEAM}`);
  L.push(`wsbars = ${tempel(st, [-2.4, -1.2, 0, 1.2, 2.4].map(x => [x, -41.2, 9.0, .12, 2.4, 1.5]), .03)} | ${SEAM}`);
  L.push(`sidewin = ${tempel(st, [-39.5, -38.2, -36.9, -35.6].map(y => [0, y, 8.9, 10, .8, .7]), .02)} | ${GLASS}`);
  L.push(`portholes2 = ${multi('sphere(0.32,segs=12)', [-14, -10, -6, -2, 2, 6, 10, 14].flatMap(y => [[-3.55, y, 7.2], [3.55, y, 7.2]]))} | ${DARK}`);
  L.push(`sprayrail = ${tempel(st, [[0, -6, 3.0, 10, 76, .18]], .05)} | ${HULL}`);
  L.push(`entrydoor = ${bingkai(st, [-3.5, -30.5, 7.0, 2, 1.4, 2.4], .1)} | ${SEAM}`);
  L.push(`hatches = ${gabungAdd([-26, -12, 4].map(y => bingkai(st, [0, y, 10.0, 1.6, 1.4, .8], .1)))} | ${SEAM}`);
  L.push(`radome = sphere(1,segs=24) | scale(1.2,1.6,0.7) | move(0,-36,9.85) | ${TRIM}`);
  const posts = []; for (let y = -30; y <= 0; y += 3) [-1, 1].forEach(sg => posts.push([sg * .9, y, 10.45]));
  L.push(`railposts = ${multi('cyl(0.04,0.8,segs=8)', posts)} | add(tube([${P(-.9, -30, 10.85)},${P(-.9, 0, 10.85)}], r=0.04)) | add(tube([${P(.9, -30, 10.85)},${P(.9, 0, 10.85)}], r=0.04)) | ${RAIL}`);
  L.push(`fans = ${multi('cone(0.3,0.02,0.5,segs=16) | rot(90,0,0) | add(box(0.14,0.03,0.6) | rot(0,0,25) | move(0,0,0.5) | radial(16, r=0, axis=y))', mesin.map(([x, y, z]) => [x, y - 3.68, z]))} | ${TRIM}`);
  L.push(`struts = tube([${P(-12, -33.5, 8.2)},${P(-3.2, -32, 4.6)}], r=0.18) | add(tube([${P(12, -33.5, 8.2)},${P(3.2, -32, 4.6)}], r=0.18)) | ${SKIN}`);
  L.push(`tailinlets = ${multi('cyl(0.72,0.05,segs=20,axis=y)', [[-2.4, 26.95, 11.6], [2.4, 26.95, 11.6]])} | ${DARK}`);
  L.push(`rudder = box(0.96,0.1,12) | rot(-12,0,0) | move(0,43.2,15) | ${SEAM}`);
  L.push(`masts = ${multi('box(0.06,0.4,1.4)', [[0, -20, 10.7], [0, -6, 10.7]])} | ${DARK}`);
  L.push(`navl = sphere(0.18,segs=10) | move(-18.9,-2.5,3.6) | ${MERAH}`);
  L.push(`navr = sphere(0.18,segs=10) | move(18.9,-2.5,3.6) | ${HIJAU}`);
  L.push(`beacon = sphere(0.2,segs=10) | move(0,45,21.9) | ${MERAH}`);
  L.push(`taillight = sphere(0.18,segs=10) | move(0,46.3,8.5) | ${PUTIH}`);
  return L;
}

export const PENUMPANG_POROS = Object.fromEntries([-11.2, -5.3, 5.3, 11.2].map((x, i) => ['prop' + (i + 1), [x, +(2.1 + Math.abs(x) * Math.tan(5 * Math.PI / 180) + .05).toFixed(3), 5.85]]));   // koordinat engine (y atas, +z depan)
export { badan, sayap, sirip, sepanjangY, foil, supEl, kulit, cincin, tempel, bingkai, roda };
export const UDARA = { heli, 'jet-siluman': jetSiluman, 'jet-intai': jetIntai, 'jet-hitam': jetHitam, 'jet-tanker': jetTanker, 'pesawat-penumpang': pesawatPenumpang, 'bom-luncur': bomLuncur, ekranoplan };

if (import.meta.url === `file://${process.argv[1]}`) {
  fs.mkdirSync(OUT, { recursive: true });
  const only = process.argv.slice(2);
  for (const [k, fn] of Object.entries(UDARA)) if (!only.length || only.includes(k))
    fs.writeFileSync(`${OUT}/${k}.forma`, `# Kit udara YT-Perang — "${k}" (dibuat oleh tools/forma/kit-udara.mjs; edit generatornya, bukan file ini)\n` + (LONGGAR.has(k) ? '# forma: no-strict\n' : '') + fn().join('\n') + '\n');
  console.log('✔', Object.keys(UDARA).length, 'aset →', OUT);
}
