// Kit P8 "sisa" seri Opa Jenderal (Forma), ukuran 1:1 (meter), TANPA lambang/nomor/merek/huruf.
// Frame Forma: x = lebar, y = panjang (DEPAN di -y), z = atas; engine: (x, z, -y).
//   kapal-dazzle (020): kapal-kargo (kit-militer) dengan cat dazzle GEOMETRIS — lambung, bulwark, bangunan, cerobong dipotong
//     jadi pita miring 4 warna (bukan tekstur). Sarat 8,5 m seperti kapal-kargo (engine turunkan 8,5 m).
//   meriam-lapangan (015): r_laras (laras + buaian + pemulih + sungsang + rem moncong; elevasi = rotation.x negatif, poros MERIAM_POROS)
//   gudang-pelabuhan (016) · kursi-van (016) · map-rahasia, map-terbuka (012)
// Pakai: node tools/forma/kit-sisa.mjs [kunci…] → assets/forma/src/<kunci>.forma, lalu FORMA=… node tools/forma-build.mjs <kunci>
import fs from 'node:fs';
import { f, M, hex, pts2, multi } from './kit-kendaraan.mjs';
import { MILITER } from './kit-militer.mjs';
const OUT = 'assets/forma/src';
const PT = (x, y, z) => `(${f(x)},${f(y)},${f(z)})`;
const pl = a => `[${a.map(p => PT(...p)).join(',')}]`;
const deret = (a, b, n) => Array.from({length: n}, (_, i) => n > 1 ? a + (b - a) * i / (n - 1) : (a + b) / 2);
const batang = (a, b, r) => `tube(${pl([a, b])}, r=${f(r)})`;
const banyak = (L, pre, arr, MAT) => arr.forEach((s, i) => L.push(`${pre}${i} = ${s} | ${MAT}`));
const mt = (n, h, r = .8, m = 0) => M(n, hex(h).map(v => Math.pow(v, 1.8)), r, m);   // warna asli diredam (pangkat 1,8)
const KACA = M('glass', [.1, .13, .16], .05, .3);
const acak = s => { let a = (s * 2654435761) >>> 0 || 1; return () => { a ^= a << 13; a >>>= 0; a ^= a >>> 17; a ^= a << 5; a >>>= 0; return a / 4294967296; }; };

/* ---------- KAPAL DAZZLE (020) ----------
   4 ruas sepanjang kapal, tiap ruas pita miring (kemiringan bergantian ±) selebar 7 m, warna berputar: biru laut tua, putih kelabu,
   biru kelabu, hitam → ±26 bidang warna per sisi. Pita = prisma (y,z) tembus sumbu x → corak sama di kedua sisi. */
const klip = (poly, fn) => { const out = []; for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length], fa = fn(a), fb = fn(b); if (fa >= 0) out.push(a); if ((fa >= 0) !== (fb >= 0)) { const t = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } } return out; };
function kapalDazzle() {
  const L = MILITER['kapal-kargo'](), Z0 = -3, Z1 = 32, W = 7;
  const WARNA = [mt('paint', '#3a4a5c', .6, .2), mt('paint', '#d4d8d4', .6, .15), mt('paint', '#7c8c9a', .6, .2), mt('paint', '#22262a', .6, .2)];
  const ruas = [[-76, -40, 1.25], [-40, -4, -1.05], [-4, 32, 1.45], [32, 76, -1.15]], kelas = [[], [], [], []];
  ruas.forEach(([y0, y1, k], s) => { const rect = [[y0, Z0], [y1, Z0], [y1, Z1], [y0, Z1]], cs = rect.map(([y, z]) => y + k * z), c0 = Math.min(...cs), c1 = Math.max(...cs);
    for (let c = c0, j = 0; c < c1; c += W, j++) { const p = klip(klip(rect, ([y, z]) => y + k * z - c), ([y, z]) => c + W - (y + k * z)); if (p.length >= 3) kelas[(j + s * 2) % 4].push(p); } });
  const prisma = ps => ps.map(p => `extrude2d(${pts2(p)}, z0=-15, z1=15) | rot(90,0,90)`).reduce((a, b) => `${a} | add(${b})`);
  const out = []; [1, 2, 3].forEach(i => out.push(`_dz${i} = ${prisma(kelas[i])}`));
  L.forEach(line => { const m = line.match(/^(hull|bulwark|house|funnel) = /), j = line.lastIndexOf(' | mat(');
    if (!m || j < 0) { out.push(line); return; } const n = m[1], geo = line.slice(n.length + 3, j);
    out.push(`_${n} = ${geo}`, `${n}_d0 = _${n} | cut(_dz1) | cut(_dz2) | cut(_dz3) | ${WARNA[0]}`, ...[1, 2, 3].map(i => `${n}_d${i} = _${n} | intersect(_dz${i}) | ${WARNA[i]}`)); });
  // `_dz*` harus didefinisikan sebelum dipakai: pindahkan ke atas (setelah komentar)
  return [...out.filter(l => l.startsWith('_dz')), ...out.filter(l => !l.startsWith('_dz'))];
}

/* ---------- MERIAM LAPANGAN generik PD2 (015) ----------
   Laras 2,6 m + rem moncong 2 sekat berlubang, buaian + silinder pemulih, sungsang + tuas, perisai 1,9 m bertepi lipat + 14 baut + jendela bidik,
   2 roda baja Ø 0,95 m (8 lubang peringan + ban 24 kembang), as, ekor kotak 3,1 m + sekop + mata tarik + 2 pegangan, landasan putar Ø 1,8 m
   (12 rusuk), roda tangan elevasi + arah (6 jari), teleskop bidik, kotak peralatan. Warna zaitun. */
export const MERIAM_POROS = { laras: [0, 1.05, .05] };
function meriamLapangan() {
  const L = [], CAT = mt('olive', '#5a6040', .7, .2), GELAP = mt('black', '#2a2c26', .6, .3), BAJA = mt('iron', '#4a4c48', .45, .6), KARET = M('rubber', [.03, .03, .03], .85), KUNING = M('brass', [.34, .23, .085], .4, 1);
  const zt = 1.05, yt = -.05;
  // laras (r_laras): tabung + jaket + rem moncong + buaian + pemulih + sungsang
  L.push(`r_laras_tabung = cyl(0.062,2.6,segs=24,axis=y) | move(0,${f(yt - 1.3)},${zt}) | cut(cyl(0.044,3,segs=20,axis=y) | move(0,${f(yt - 1.3)},${zt})) | ${CAT}`);
  L.push(`r_laras_jaket = cyl(0.085,0.9,segs=24,axis=y) | move(0,${f(yt + .05)},${zt}) | add(cone(0.085,0.068,0.3,segs=24) | rot(90,0,0) | move(0,${f(yt - .55)},${zt})) | ${CAT}`);
  L.push(`r_laras_rem = box(0.2,0.3,0.15) | bevel(vertical,0.03) | cut(cyl(0.046,1,segs=20,axis=y)) | cut(box(0.4,0.07,0.09) | move(0,-0.06,0)) | cut(box(0.4,0.07,0.09) | move(0,0.07,0)) | move(0,${f(yt - 2.72)},${zt}) | ${CAT}`);
  L.push(`r_laras_buaian = box(0.24,1.7,0.16) | bevel(vertical,0.04) | move(0,${f(yt - .25)},${f(zt - .14)}) | add(cyl(0.065,1.5,segs=20,axis=y) | move(0,${f(yt - .3)},${f(zt - .29)})) | ${CAT}`);
  L.push(`r_laras_pemulih_garis = ${multi('torus(0.068,0.008,segs=20) | rot(90,0,0)', deret(yt - .95, yt + .35, 5).map(y => [0, y, zt - .29]))} | ${GELAP}`);
  L.push(`r_laras_sungsang = box(0.26,0.32,0.24) | bevel(vertical,0.03) | move(0,${f(yt + .62)},${zt}) | add(cyl(0.02,0.32,segs=10,axis=x) | move(0.2,${f(yt + .66)},${f(zt + .05)})) | add(sphere(0.035,segs=10) | move(0.36,${f(yt + .66)},${f(zt + .05)})) | ${BAJA}`);
  L.push(`r_laras_trunnion = cyl(0.07,0.42,segs=16,axis=x) | move(0,${yt},${f(zt - .14)}) | ${BAJA}`);
  // perisai: pelat utama bertepi lipat atas + sayap samping miring + jendela bidik + 14 baut
  L.push(`perisai = box(1.9,0.025,1.05) | cut(box(0.36,0.2,0.36) | move(0,0,0.12)) | add(box(1.9,0.18,0.025) | rot(-35,0,0) | move(0,0.06,0.53)) | rot(-8,0,0) | move(0,-0.42,0.98) | ${CAT}`);
  L.push(`perisai_bidik = box(0.12,0.04,0.07) | move(-0.5,-0.43,1.2) | ${KACA}`);
  L.push(`perisai_baut = ${multi('cyl(0.014,0.02,segs=8,axis=y)', [...deret(-.88, .88, 6).map(x => [x, -.44, .5]), ...deret(-.88, .88, 6).map(x => [x, -.4, 1.42]), [-.93, -.42, .95], [.93, -.42, .95]])} | ${BAJA}`);
  L.push(`perisai_kaki = ${multi('box(0.06,0.4,0.06) | rot(30,0,0)', [[-.7, -.28, .6], [.7, -.28, .6]])} | ${CAT}`);
  // as + 2 roda baja + ban berkembang
  L.push(`as_roda = cyl(0.05,1.95,segs=16,axis=x) | move(0,0,0.475) | ${BAJA}`);
  [-1, 1].forEach((s, i) => { const x = s * .9;
    L.push(`roda${i} = cyl(0.39,0.16,segs=40,axis=x) | cut(${multi('cyl(0.06,0.4,segs=14,axis=x)', deret(0, 7, 8).map(k => [0, .23 * Math.cos(k * Math.PI / 4), .23 * Math.sin(k * Math.PI / 4)]))}) | add(cyl(0.1,0.24,segs=20,axis=x)) | move(${f(x)},0,0.475) | ${CAT}`);
    L.push(`ban${i} = torus(0.42,0.07,segs=48) | rot(0,90,0) | scale(1.3,1,1) | move(${f(x)},0,0.475) | ${KARET}`);
    L.push(`kembang${i} = ${deret(0, 23, 24).map(k => { const a = k * Math.PI / 12; return `box(0.17,0.045,0.02) | rot(${f(k * 15 - 90)},0,0) | move${PT(x, .487 * Math.cos(a), .475 + .487 * Math.sin(a))}`; }).reduce((a, b) => `${a} | add(${b})`)} | ${KARET}`); });
  // ekor kotak + sekop + mata tarik + pegangan
  L.push(`ekor = extrude2d(${pts2([[-.2, 0], [.2, 0], [.09, 3.1], [-.09, 3.1]])}, z0=0, z1=0.18) | rot(-8,0,0) | move(0,0.15,0.38) | ${CAT}`);
  L.push(`sekop = box(0.5,0.03,0.38) | rot(25,0,0) | move(0,3.18,0.06) | add(box(0.22,0.25,0.08) | move(0,3.05,0.2)) | ${CAT}`);
  L.push(`matatarik = torus(0.07,0.018,segs=16) | move(0,3.36,0.17) | ${BAJA}`);
  L.push(`pegangan = ${multi('cyl(0.02,0.5,segs=8,axis=x)', [[0, 2.5, .14], [0, 2.75, .12]])} | ${BAJA}`);
  // landasan putar di bawah roda: pelat bundar + 12 rusuk + tepi
  L.push(`landasan = cyl(0.9,0.04,segs=48) | move(0,0,0.02) | add(torus(0.9,0.025,segs=48) | move(0,0,0.04)) | add(${[...Array(12)].map((_, k) => `box(0.04,0.86,0.03) | rot(0,0,${k * 30}) | move${PT(.43 * -Math.sin(k * Math.PI / 6), .43 * Math.cos(k * Math.PI / 6), .055)}`).join(') | add(')}) | ${GELAP}`);
  // roda tangan elevasi (kiri) + arah (kanan), 6 jari; teleskop bidik; kotak peralatan
  [[-.32, .25, .85, 'x'], [.3, .3, .72, 'x']].forEach(([x, y, z], i) => L.push(`rodatangan${i} = torus(0.11,0.012,segs=24) | rot(0,90,0) | add(${[...Array(6)].map((_, k) => `box(0.01,0.22,0.012) | rot(${k * 30},0,0)`).join(') | add(')}) | add(sphere(0.02,segs=8) | move(0,0.09,0.06)) | move${PT(x, y, z)} | ${BAJA}`));
  L.push(`teleskop = cyl(0.03,0.36,segs=14,axis=y) | move(-0.38,0.02,1.24) | add(box(0.07,0.1,0.12) | move(-0.38,0.14,1.18)) | ${GELAP}`);
  L.push(`teleskop_lensa = cyl(0.026,0.005,segs=14,axis=y) | move(-0.38,-0.16,1.24) | ${KACA}`);
  L.push(`kotakalat = box(0.5,0.24,0.2) | bevel(vertical,0.02) | move(0,1.4,0.62) | ${CAT}`);
  L.push(`kotakalat_kunci = ${multi('box(0.05,0.02,0.04)', [[-.15, 1.27, .64], [.15, 1.27, .64]])} | ${KUNING}`);
  return L;
}

/* ---------- GUDANG PELABUHAN 1960-an (016) ----------
   60 × 24 m, dinding 8 m seng bergelombang (rusuk), atap pelana landai + 2 × 10 jalur genteng kaca (pelat pucat), sisi dermaga (−x):
   8 pintu geser 5 × 5,5 m (12 rusuk datar) + rel, kanopi 4 m + 13 siku; 2 × 20 jendela tinggi, 6 pipa turun + talang, ujung: pintu orang,
   4 jendela, kisi ventilasi, papan nama POLOS (tanpa tulisan). */
function gudangPelabuhan() {
  const L = [], SENG = mt('zinc', '#8a9090', .55, .4), RUSUK = mt('zinc', '#7a8080', .55, .4), ATAP = mt('zinc', '#6a6e6c', .6, .35), CAT = mt('paint', '#4e6a7a', .6, .2), BETON = mt('concrete', '#9a968c', .9),
    BAJA = mt('iron', '#3e4244', .5, .4), PUCAT = mt('plate', '#b8c0c0', .35, .1), PAPAN = mt('paint', '#d0ccbc', .6);
  const X = 12, Y = 30, Hd = 8, hR = 3;
  L.push(`lantai = box(${2 * X + 1},${2 * Y + 1},0.6) | move(0,0,0.3) | ${BETON}`);
  L.push(`dinding = box(${2 * X},${2 * Y},${Hd}) | move(0,0,${f(.6 + Hd / 2)}) | ${SENG}`);
  L.push(`pelana = extrude2d(${pts2([[-X, 0], [X, 0], [0, hR]])}, z0=${-Y}, z1=${Y}) | rot(90,0,0) | move(0,0,${f(.6 + Hd)}) | ${SENG}`);
  const sl = Math.atan2(hR, X) * 180 / Math.PI, Lr = Math.hypot(X + .8, hR + .07);
  L.push(`atap = box(${f(Lr)},${2 * Y + 1.2},0.15) | rot(0,${f(-sl)},0) | move(${f(-(X + .8) / 2 + .02)},0,${f(.6 + Hd + hR / 2 + .05)}) | add(box(${f(Lr)},${2 * Y + 1.2},0.15) | rot(0,${f(sl)},0) | move(${f((X + .8) / 2 - .02)},0,${f(.6 + Hd + hR / 2 + .05)})) | ${ATAP}`);
  [-1, 1].forEach((s, i) => L.push(`atap_kaca${i} = ${multi(`box(${f(Lr * .5)},1.2,0.04) | rot(0,${f(-s * sl)},0)`, deret(-Y + 3, Y - 3, 10).map(y => [s * (X + .8) / 4, y, .6 + Hd + hR * .75 + .14]))} | ${PUCAT}`));
  L.push(`rusuk = ${multi(`box(0.08,0.1,${Hd - .2})`, deret(-Y + .3, Y - .3, 110).filter((_, k) => k % 1 === 0).map(y => [X + .04, y, .6 + Hd / 2]))} | add(${multi(`box(0.1,0.08,${Hd - .2})`, deret(-X + .3, X - .3, 44).flatMap(x => [[x, -Y - .04, .6 + Hd / 2], [x, Y + .04, .6 + Hd / 2]]))}) | ${RUSUK}`);
  // sisi dermaga (−x): 8 pintu geser + rusuk + rel; kanopi + 13 siku
  const yd = deret(-Y + 4, Y - 4, 8);
  L.push(`pintu = ${multi('box(0.15,5,5.5)', yd.map(y => [-X - .1, y, .6 + 2.75]))} | ${CAT}`);
  L.push(`pintu_rusuk = ${multi('box(0.17,4.9,0.05)', yd.flatMap(y => deret(1.0, 5.8, 12).map(z => [-X - .12, y, z])))} | ${BAJA}`);
  L.push(`pintu_rel = box(0.2,${2 * Y},0.18) | move(${f(-X - .15)},0,6.5) | ${BAJA}`);
  L.push(`kanopi = box(4,${2 * Y},0.18) | rot(0,-4,0) | move(${f(-X - 2)},0,7.4) | ${ATAP}`);
  L.push(`kanopi_siku = ${multi('box(3.6,0.12,0.14) | rot(0,28,0)', deret(-Y + .5, Y - .5, 13).map(y => [-X - 1.6, y, 6.6]))} | ${BAJA}`);
  // 2 × 20 jendela tinggi + bingkai
  [-1, 1].forEach((s, i) => { const ys = deret(-Y + 2, Y - 2, 20);
    L.push(`jendela${i} = ${multi('box(0.06,1.6,1.0)', ys.map(y => [s * (X + .06), y, 7.6]))} | ${KACA}`);
    L.push(`jendela_bingkai${i} = ${multi('box(0.08,1.75,0.07)', ys.flatMap(y => [[s * (X + .08), y, 7.07], [s * (X + .08), y, 8.13]]))} | add(${multi('box(0.08,0.06,1.0)', ys.flatMap(y => [[s * (X + .08), y - .84, 7.6], [s * (X + .08), y + .84, 7.6], [s * (X + .08), y, 7.6]]))}) | ${PAPAN}`); });
  // talang + 6 pipa turun
  L.push(`talang = ${multi(`box(0.25,${2 * Y + 1},0.2)`, [[-X - .85, 0, .6 + Hd - .1], [X + .85, 0, .6 + Hd - .1]])} | add(${multi(`cyl(0.08,${Hd},segs=10)`, [-1, 1].flatMap(s => [-Y + .5, 0, Y - .5].map(y => [s * (X + .85), y, .6 + Hd / 2])))}) | ${BAJA}`);
  // ujung (−y): pintu orang, 4 jendela, kisi ventilasi, papan nama polos
  L.push(`pintu_orang = box(1.0,0.1,2.1) | move(6,${f(-Y - .05)},1.65) | ${CAT}`);
  L.push(`ujung_jendela = ${multi('box(1.4,0.06,1.1)', [[-6, -Y - .04, 3], [-2, -Y - .04, 3], [2, -Y - .04, 3], [6, -Y - .04, 4.5]])} | ${KACA}`);
  L.push(`kisi = box(2.4,0.1,1.2) | move(0,${f(-Y - .05)},${f(.6 + Hd + 1.3)}) | add(${multi('box(2.3,0.14,0.05) | rot(30,0,0)', deret(.6 + Hd + .85, .6 + Hd + 1.75, 6).map(z => [0, -Y - .08, z]))}) | ${BAJA}`);
  L.push(`papan_nama = box(8,0.08,1.0) | move(0,${f(-Y - .08)},${f(.6 + Hd - .7)}) | ${PAPAN}`);
  L.push(`papan_bingkai = box(8.2,0.06,1.2) | cut(box(8,0.3,1.0)) | move(0,${f(-Y - .1)},${f(.6 + Hd - .7)}) | ${CAT}`);
  return L;
}

/* ---------- KURSI VAN baris belakang (016, "kursi dicopot") ----------
   Bangku 3 penumpang 1,26 m: dudukan + sandaran masing-masing 3 bantal (2 jahitan alur), 3 sandaran kepala × 2 tiang krom, 3 sabuk pengaman
   (tali + 3 gesper + 3 lidah), rangka: 2 rel lantai + 4 kaki + 4 kait kunci, tuas lipat, penutup plastik samping. */
function kursiVan() {
  const L = [], KAIN = mt('canvas', '#525862', .95), ALUR = mt('felt', '#2a2c30', .95), PLASTIK = mt('black', '#1e1f22', .5), KROM = M('chrome', [.86, .87, .9], .12, 1), BAJA = mt('iron', '#3a3c3e', .5, .5), SABUK = mt('canvas', '#26282c', .8), MERAH = mt('paint', '#a02a20', .5);
  const W = 1.26, zs = .36, sb = -12;
  L.push(`dudukan = box(${W},0.52,0.13) | bevel(sharp,0.035,segs=2) | move(0,0,${zs}) | ${KAIN}`);
  L.push(`dudukan_alur = ${multi('box(0.012,0.5,0.01)', [[-W / 6, 0, zs + .066], [W / 6, 0, zs + .066]])} | ${ALUR}`);
  L.push(`dudukan_depan = box(${W},0.05,0.1) | bevel(sharp,0.02) | move(0,-0.26,${f(zs - .02)}) | ${KAIN}`);
  const sb_ = `rot(${sb},0,0) | move(0,0.27,${f(zs + .36)})`;
  L.push(`sandaran = box(${W},0.12,0.62) | bevel(sharp,0.035,segs=2) | ${sb_} | ${KAIN}`);
  L.push(`sandaran_alur = ${multi('box(0.012,0.01,0.6)', [[-W / 6, -.062, 0], [W / 6, -.062, 0]])} | ${sb_} | ${ALUR}`);
  L.push(`sandaran_belakang = box(${W + .01},0.02,0.6) | move(0,0.065,0) | ${sb_} | ${PLASTIK}`);
  // sandaran kepala + tiang
  [-W / 3, 0, W / 3].forEach((x, i) => { L.push(`kepala${i} = box(0.26,0.1,0.17) | bevel(sharp,0.04,segs=2) | move(${f(x)},0,0.43) | ${sb_} | ${KAIN}`);
    L.push(`kepala_tiang${i} = ${multi('cyl(0.007,0.16,segs=8)', [[x - .07, 0, .33], [x + .07, 0, .33]])} | ${sb_} | ${KROM}`); });
  // 3 sabuk: tali menyilang sandaran, gesper di celah, lidah
  [-W / 3, 0, W / 3].forEach((x, i) => { L.push(`sabuk${i} = box(0.045,0.006,0.58) | rot(0,${i === 1 ? 0 : 18},0) | move(${f(x + .04)},-0.066,0.02) | ${sb_} | ${SABUK}`);
    L.push(`gesper${i} = box(0.04,0.03,0.07) | bevel(sharp,0.008) | move(${f(x - .1)},0.2,${f(zs + .09)}) | add(box(0.025,0.006,0.02) | move(${f(x - .1)},0.184,${f(zs + .115)})) | ${PLASTIK}`);
    L.push(`gesper_tombol${i} = box(0.022,0.004,0.016) | move(${f(x - .1)},0.183,${f(zs + .1)}) | ${MERAH}`);
    L.push(`lidah${i} = box(0.03,0.004,0.05) | move(${f(x + .08)},0.17,${f(zs + .1)}) | ${KROM}`); });
  // rangka: 2 rel lantai, 4 kaki, 4 kait, tuas lipat, penutup samping
  L.push(`rel = ${multi('box(0.04,0.7,0.025)', [[-.5, 0, .0125], [.5, 0, .0125]])} | ${BAJA}`);
  L.push(`kaki = ${multi('box(0.035,0.035,0.27)', [[-.5, -.2, .155], [.5, -.2, .155], [-.5, .2, .155], [.5, .2, .155]])} | add(${multi(`box(${W - .1},0.03,0.03)`, [[0, -.2, .29], [0, .2, .29]])}) | ${BAJA}`);
  L.push(`kait = ${multi('box(0.05,0.06,0.04) | bevel(sharp,0.01)', [[-.5, -.28, .03], [.5, -.28, .03], [-.5, .28, .03], [.5, .28, .03]])} | ${PLASTIK}`);
  L.push(`tuas = ${batang([.6, .2, zs + .05], [.66, .26, zs + .02], .008)} | add(box(0.04,0.08,0.02) | move(0.66,0.29,${f(zs + .02)})) | ${PLASTIK}`);
  L.push(`penutup = ${multi('box(0.02,0.48,0.16) | bevel(sharp,0.01)', [[-W / 2 - .01, 0, zs - .07], [W / 2 + .01, 0, zs - .07]])} | ${PLASTIK}`);
  return L;
}

/* ---------- MAP DOKUMEN RAHASIA (012) ---------- 0,235 × 0,31 m, karton manila, TANPA tulisan/lambang.
   map-rahasia (tertutup): 2 sampul + tab, 12 lembar kertas mengintip di tepi, bingkai tepi merah, kotak cap kosong (garis merah),
   tali + 2 ring pengikat (angka-8), klip kertas di tepi atas.
   map-terbuka: sampul kiri + foto berbingkai dijepit klip, tumpukan 8 lembar di kanan, halaman atas: 28 baris ketikan (balok kata) +
   5 sensor hitam + 1 staples + sudut terlipat. */
const MAPC = () => ({ MANILA: mt('cardboard', '#c8a86c', .85), KERTAS: mt('paper', '#e8e4d8', .9), MERAH: mt('paint', '#a8322a', .7), TALI: mt('rope', '#8a2a22', .9), KROM: M('chrome', [.8, .8, .82], .2, 1), TINTA: mt('black', '#2a2a2c', .8), FOTO: mt('paint', '#6a6a66', .5) });
function mapRahasia() { const L = [], C = MAPC(), w = .235, h = .31, t = .0007;
  L.push(`sampul_bawah = box(${w},${h},${t}) | move(0,0,${f(t / 2)}) | ${C.MANILA}`);
  L.push(`kertas = ${multi(`box(${w - .01},${h - .012},0.0003)`, deret(0, 11, 12).map(k => [.003 + (k % 3) * .0015, .002 - (k % 4) * .0012, t + .0002 + k * .00032]))} | ${C.KERTAS}`);
  const zt = t + .0045;
  L.push(`sampul_atas = box(${w},${h},${t}) | move(0,0,${f(zt)}) | add(box(0.08,0.022,${t}) | move(0.05,${f(-h / 2 - .011)},${f(zt)})) | ${C.MANILA}`);
  L.push(`bingkai_merah = box(${w - .008},${h - .008},0.0003) | cut(box(${w - .02},${h - .02},0.01)) | move(0,0,${f(zt + .0005)}) | ${C.MERAH}`);
  L.push(`kotak_cap = box(0.1,0.045,0.0003) | cut(box(0.094,0.039,0.01)) | rot(0,0,-8) | move(-0.02,-0.06,${f(zt + .0005)}) | ${C.MERAH}`);
  L.push(`ring = ${multi('cyl(0.011,0.0012,segs=20) | cut(cyl(0.003,0.01,segs=10))', [[.0, .08, zt + .0008], [.0, .03, zt + .0008]])} | ${C.MERAH}`);
  const ang = []; for (let k = 0; k <= 48; k++) { const a = k / 48 * Math.PI * 2; ang.push([.013 * Math.sin(a) * Math.cos(a) * 2, .055 + .029 * Math.sin(a), zt + .002 + .0013 * Math.cos(a)]); }
  L.push(`tali_8 = tube(${pl(ang)}, r=0.0008) | ${C.TALI}`);
  L.push(`tali_ujung = ${batang([0, .03, zt + .0018], [.03, -.04, zt + .0012], .0008)} | add(${batang([.03, -.04, zt + .0012], [.02, -.1, zt + .001], .0008)}) | ${C.TALI}`);
  L.push(`klip = torus(0.008,0.0006,segs=16) | scale(1,2.2,1) | add(torus(0.005,0.0006,segs=16) | scale(1,2.4,1) | move(0,0.002,0)) | move(0.08,0.15,${f(zt + .0012)}) | ${C.KROM}`);
  return L; }
function mapTerbuka() { const L = [], C = MAPC(), w = .235, h = .31, t = .0007, q = acak(12);
  L.push(`sampul_kiri = box(${w},${h},${t}) | move(${f(-w / 2 - .004)},0,${f(t / 2)}) | ${C.MANILA}`);
  L.push(`sampul_kanan = box(${w},${h},${t}) | move(${f(w / 2 + .004)},0,${f(t / 2)}) | add(box(0.08,0.022,${t}) | move(${f(w / 2 + .06)},${f(-h / 2 - .011)},${f(t / 2)})) | ${C.MANILA}`);
  L.push(`lipatan = box(0.008,${h},${t * .6}) | move(0,0,${f(t * .3)}) | ${C.MANILA}`);
  // foto berbingkai + klip di sampul kiri
  L.push(`foto_tepi = box(0.13,0.1,0.0004) | rot(0,0,4) | move(${f(-w / 2)},0.06,${f(t + .0003)}) | ${C.KERTAS}`);
  L.push(`foto = box(0.116,0.086,0.0003) | rot(0,0,4) | move(${f(-w / 2)},0.06,${f(t + .0007)}) | ${C.FOTO}`);
  L.push(`foto_isi = ${multi('box(0.03,0.04,0.0002)', [[-w / 2 - .02, .055, t + .0009], [-w / 2 + .025, .062, t + .0009]])} | ${C.TINTA}`);
  L.push(`klip = torus(0.008,0.0006,segs=16) | scale(1,2.2,1) | add(torus(0.005,0.0006,segs=16) | scale(1,2.4,1) | move(0,0.002,0)) | move(${f(-w / 2 + .03)},0.11,${f(t + .0012)}) | ${C.KROM}`);
  L.push(`kertas_kiri = ${multi(`box(${w - .02},${h - .02},0.0003)`, [[-w / 2, -.005, t + .0002]])} | ${C.KERTAS}`);
  // tumpukan 8 lembar kanan + halaman atas berketik
  const zx = t + .0002, x0 = w / 2 + .004;
  L.push(`tumpukan = ${multi(`box(${w - .012},${h - .014},0.0003)`, deret(0, 7, 8).map(k => [x0 + (k % 3 - 1) * .0012, (k % 2) * .001, zx + k * .00033]))} | ${C.KERTAS}`);
  const zt = zx + 8 * .00033 + .0001, baris = [], sensor = [];
  for (let r = 0; r < 28; r++) { const y = h / 2 - .035 - r * .0085; let x = x0 - w / 2 + .022; const akhir = x0 + w / 2 - .022 - (r % 7 === 6 ? .08 : 0);
    while (x < akhir) { const lw = .008 + q() * .022; if (x + lw > akhir) break; baris.push([x + lw / 2, y, zt, lw]); x += lw + .004; } }
  [3, 8, 9, 15, 22].forEach((r, k) => sensor.push([x0 - .02 + k * .008, h / 2 - .035 - r * .0085, zt + .0002, .07 + (k % 2) * .05]));
  for (let i = 0, k = 0; i < baris.length; i += 120, k++) L.push(`ketik${k} = ${baris.slice(i, i + 120).map(([x, y, z, lw]) => `box(${f(lw)},0.0026,0.0001) | move${PT(x, y, z)}`).reduce((a, b) => `${a} | add(${b})`)} | ${C.TINTA}`);
  L.push(`sensor = ${sensor.map(([x, y, z, lw]) => `box(${f(lw)},0.0062,0.0002) | move${PT(x, y, z)}`).reduce((a, b) => `${a} | add(${b})`)} | ${C.TINTA}`);
  L.push(`staples = box(0.012,0.0012,0.0006) | rot(0,0,40) | move(${f(x0 - w / 2 + .012)},${f(h / 2 - .012)},${f(zt + .0003)}) | ${C.KROM}`);
  L.push(`sudut_lipat = extrude2d(${pts2([[0, 0], [.03, 0], [0, .03]])}, z0=0, z1=0.0003) | rot(0,0,180) | move(${f(x0 + w / 2 - .006)},${f(-h / 2 + .007)},${f(zt + .0004)}) | ${C.KERTAS}`);
  L.push(`kotak_cap = box(0.08,0.035,0.0003) | cut(box(0.074,0.029,0.01)) | rot(0,0,-6) | move(${f(x0 + .05)},${f(-h / 2 + .04)},${f(zt + .0002)}) | ${C.MERAH}`);
  return L; }

export const SISA = { 'kapal-dazzle': kapalDazzle, 'meriam-lapangan': meriamLapangan, 'gudang-pelabuhan': gudangPelabuhan, 'kursi-van': kursiVan, 'map-rahasia': mapRahasia, 'map-terbuka': mapTerbuka };

if (import.meta.url === `file://${process.argv[1]}`) {
  fs.mkdirSync(OUT, { recursive: true });
  const only = process.argv.slice(2);
  for (const [k, fn] of Object.entries(SISA)) if (!only.length || only.includes(k))
    fs.writeFileSync(`${OUT}/${k}.forma`, `# Kit P8 sisa YT-Perang — "${k}" (dibuat oleh tools/forma/kit-sisa.mjs; edit generatornya, bukan file ini)\n# forma: no-strict\n` + fn().join('\n') + '\n');
  console.log('✔', Object.keys(SISA).length, 'aset →', OUT);
}
