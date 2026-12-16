// Kit kendaraan & alat transportasi lama (Sculta/Forma), ukuran 1:1 (meter), TANPA lambang/nomor/merek/huruf. Ikuti PANDUAN-ASET §3a.
// Frame Forma: x = lebar, y = panjang (DEPAN di -y), z = atas; engine: (x, z, -y).
//   sedan-30 (027): sedan 4 pintu generik 1930-an. P 4,55 × L 1,76 × T 1,72 m, sumbu roda 2,9 m, roda jari Ø 0,74 m. Roda r_fl/r_fr/r_rl/r_rr (sumbu x).
//   lokomotif-uap (027): lokomotif uap generik 4-6-0, P 12 m, z = 0 di KEPALA REL (sepur 1,435 m). Roda penggerak Ø 1,8 m.
//     Part: r_d0..r_d2 (gandar penggerak), r_b0/r_b1 (bogi depan), r_kopel (batang kopel), r_utama (batang penggerak, poros di kepala silang),
//     r_silang (kepala silang + batang torak). Gerakkan lewat lokoJalan(B, sudut) di motion/kit/forma.js (engkol 0,3 m, pin di bawah saat sudut 0).
//   tender-uap (027): tender 3 gandar 6,6 m (r_t0..r_t2), bak batu bara + tangki air. Gandeng di belakang lokomotif (jarak pusat 9,5 m).
//   derek-gantri (027): derek gantri rangka kisi, bentang 14 m, tinggi 9,6 m. r_troli (troli + tali + kait) geser sumbu x ±5 m.
//   menara-pemancar (026): menara rangka kisi 28 m + rumah pemancar + lampu puncak 'skyglass'.
// Pakai: node tools/forma/kit-kereta.mjs [kunci…] → assets/forma/src/<kunci>.forma, lalu FORMA=… node tools/forma-build.mjs <kunci>
import fs from 'node:fs';
import { f, M, hex, pts2, multi, rrect } from './kit-kendaraan.mjs';
import { bodi, tembusX, tembusY, seamV, lampuBulat, rodaJari, spakbor } from './kit-darat.mjs';
const OUT = 'assets/forma/src';
const PT = (x, y, z) => `(${f(x)},${f(y)},${f(z)})`;
const deret = (a, b, n) => Array.from({length: n}, (_, i) => n > 1 ? a + (b - a) * i / (n - 1) : (a + b) / 2);
const tb = (a, b, r) => `tube([${PT(...a)},${PT(...b)}], r=${f(r)})`;
const gabung = a => a.reduce((x, y) => `${x} | add(${y})`);
const lingkar = (n, r, fn, a0 = 0) => [...Array(n)].map((_, k) => { const a = a0 + k * 2 * Math.PI / n; return fn(r * Math.cos(a), r * Math.sin(a), a * 180 / Math.PI, k); });
const pelatYZ = (p, t) => `extrude2d(${pts2(p)}, z0=${f(-t / 2)}, z1=${f(t / 2)}) | rot(90,0,90)`;
const PAINT = (c, r = .4, m = .12) => M('paint', hex(c).map(v => Math.pow(v, 1.5)), r, m);
const BLACK = M('black', [.025, .025, .028], .5, .15), STEEL = M('iron', [.2, .21, .21], .4, .7), RUBBER = M('rubber', [.035, .035, .038], .85), CHROME = M('chrome', [.86, .87, .9], .12, 1),
  BRASS = M('brass', [.5, .36, .14], .35, 1), GLASS = M('glass', [.1, .13, .16], .05, .3), PUTIH = M('skyglass', [1, .95, .8], .2), MERAH = M('skyglass', [.9, .08, .05], .2),
  KULIT = M('leather', [.12, .07, .04], .7), KAYU = M('planks', hex('#7a5c3a'), .85);

/* ---------- SEDAN 1930-an ---------- */
function sedan30() {
  const L = [], C = PAINT('#6a2520', .32, .2), FEND = M('black', [.03, .03, .032], .35, .2), FA = -1.45, RA = 1.45, R = .37, WB = .15;
  L.push(`rangka = ${multi('box(0.07,4.1,0.14)', [[-.4, .05, .52], [.4, .05, .52]])} | add(${multi('box(0.86,0.07,0.1)', [[0, -1.9, .52], [0, -.6, .52], [0, .8, .52], [0, 2.05, .52]])}) | ${STEEL}`);
  // radiator: cangkang membulat + 16 kisi krom + tutup
  L.push(`radiator = extrude2d(${pts2([[.3, .58], [.33, 1.2], [.26, 1.4], [0, 1.47], [-.26, 1.4], [-.33, 1.2], [-.3, .58]])}, z0=1.9, z1=2.06) | rot(90,0,0) | cut(extrude2d(${pts2([[.24, .66], [.27, 1.18], [.2, 1.33], [0, 1.39], [-.2, 1.33], [-.27, 1.18], [-.24, .66]])}, z0=2.0, z1=2.3) | rot(90,0,0)) | ${CHROME}`);
  L.push(`radiator_inti = box(0.5,0.04,0.74) | move(0,-1.98,1.0) | ${BLACK}`);
  L.push(`radiator_kisi = ${multi('box(0.012,0.03,0.7)', deret(-.21, .21, 12).map(x => [x, -2.02, 1.0]))} | ${CHROME}`);
  L.push(`radiator_tutup = cyl(0.035,0.06,segs=14) | move(0,-1.98,1.49) | add(sphere(0.03,segs=10) | move(0,-1.98,1.54)) | ${CHROME}`);
  // kap mesin membulat (melebar ke kabin) + 12 louver per sisi + engsel + lis
  L.push(`kap = extrude2d(${pts2([[.34, .62], [.36, 1.2], [.28, 1.39], [0, 1.45], [-.28, 1.39], [-.36, 1.2], [-.34, .62]])}, z0=0.8, z1=1.92) | rot(90,0,0) | ${C}`);
  L.push(`kap_louver = ${multi('box(0.02,0.035,0.3)', deret(-1.75, -.98, 12).flatMap(y => [[-.355, y, .95], [.355, y, .95]]))} | ${BLACK}`);
  L.push(`kap_engsel = ${tb([0, -1.92, 1.452], [0, -.8, 1.452], .012)} | add(${multi('box(0.02,0.04,0.05)', [[-.365, -1.2, 1.2], [.365, -1.2, 1.2]])}) | ${CHROME}`);
  // kabin: siluet samping ∩ denah ∩ penampang, jendela dipotong
  const side = [[-.86, .5], [-.86, 1.36], [-.7, 1.44], [-.5, 1.84], [-.36, 1.94], [0, 1.99], [.8, 1.99], [1.2, 1.93], [1.55, 1.72], [1.85, 1.38], [2.0, 1.05], [2.02, .5]];
  const sec = [[.84, .45], [.86, 1.0], [.84, 1.4], [.76, 1.82], [.62, 1.96], [.3, 2.0], [-.3, 2.0], [-.62, 1.96], [-.76, 1.82], [-.84, 1.4], [-.86, 1.0], [-.84, .45]];
  bodi(L, '_K', side, rrect(.86, 2.02, .06, .4, 5), sec, 1.2, 3);
  L.push(`_jendela = ${tembusX([[-.55, 1.46], [-.4, 1.82], [.22, 1.86], [.22, 1.46]], 1.2)} | add(${tembusX([[.34, 1.46], [.34, 1.86], [.9, 1.86], [1.22, 1.7], [1.3, 1.46]], 1.2)}) | add(${tembusY([[.68, 1.5], [.62, 1.86], [-.62, 1.86], [-.68, 1.5]], -3, -.25)}) | add(${tembusY([[.36, 1.5], [.33, 1.74], [-.33, 1.74], [-.36, 1.5]], 1.2, 3)})`);
  L.push(`_roda = ${multi('cyl(0.5,2.4,segs=32,axis=x)', [[0, RA, R]])}`);
  L.push(`kabin = _K | cut(_jendela) | cut(_roda) | ${C}`);
  L.push(`kaca = _K | intersect(_jendela) | scale(0.985,0.995,0.995) | ${GLASS}`);
  L.push(`atap_kain = box(1.0,1.5,0.02) | bevel(vertical,0.2) | move(0,0.55,1.995) | ${BLACK}`);
  L.push(`garis_pintu = ${seamV(.865, [-.78, .28, 1.3], .6, 1.44)} | ${BLACK}`);
  L.push(`lis_pinggang = ${multi('box(0.014,2.75,0.03)', [[-.868, .5, 1.42], [.868, .5, 1.42]])} | ${CHROME}`);
  L.push(`gagang = ${multi('box(0.03,0.12,0.025)', [[-.885, .14, 1.28], [.885, .14, 1.28], [-.885, .42, 1.28], [.885, .42, 1.28]])} | ${CHROME}`);
  L.push(`engsel = ${multi('box(0.025,0.04,0.07)', [-1, 1].flatMap(s => [[s * .875, -.78, .8], [s * .875, -.78, 1.25], [s * .875, 1.3, .8], [s * .875, 1.3, 1.25]]))} | ${C}`);
  L.push(`spion = ${multi('cyl(0.055,0.02,segs=16,axis=y)', [[-.98, -.72, 1.5], [.98, -.72, 1.5]])} | add(${multi('cyl(0.008,0.12,segs=6,axis=x)', [[-.92, -.72, 1.48], [.92, -.72, 1.48]])}) | ${CHROME}`);
  L.push(`wiper = ${multi('box(0.3,0.012,0.012) | rot(0,25,0)', [[-.3, -.62, 1.56], [.32, -.62, 1.56]])} | ${BLACK}`);
  // interior: 2 jok bangku + setir + dasbor
  L.push(`jok = ${multi('box(1.4,0.5,0.18) | bevel(vertical,0.05)', [[0, -.05, .95], [0, 1.0, .95]])} | add(${multi('box(1.4,0.14,0.55) | rot(-12,0,0)', [[0, .24, 1.25], [0, 1.3, 1.25]])}) | ${KULIT}`);
  L.push(`setir = torus(0.19,0.014,segs=24) | rot(-58,0,0) | move(-0.38,-0.38,1.42) | add(${tb([-.38, -.7, 1.1], [-.38, -.4, 1.4], .018)}) | ${BLACK}`);
  L.push(`dasbor = box(1.5,0.12,0.2) | move(0,-0.68,1.36) | ${KAYU}`);
  // spakbor mengalir + papan injak + celemek
  [-1, 1].forEach((s, i) => { const x0 = s < 0 ? -.9 : .42, x1 = s < 0 ? -.42 : .9;
    L.push(`spakbor_d${i} = ${spakbor(FA, R, R + .13, .035, 200, 0, x0, x1, 18)} | add(${pelatYZ([[FA + .5, R], [FA + .5, R + .035], [FA + .95, .47], [FA + .95, .435]], .48)} | move(${f((x0 + x1) / 2)},0,0)) | ${FEND}`);
    L.push(`spakbor_b${i} = ${spakbor(RA, R, R + .13, .035, 180, -25, s < 0 ? -.92 : .6, s < 0 ? -.6 : .92, 18)} | ${FEND}`);
    L.push(`papan${i} = box(0.3,${f(RA - FA - 1.42)},0.035) | move(${f(s * .75)},${f((FA + RA) / 2 + .23)},0.45) | ${FEND}`);
    L.push(`papan_karet${i} = ${multi('box(0.26,0.025,0.008)', deret(FA + 1.05, RA - .55, 10).map(y => [s * .75, y, .472]))} | ${RUBBER}`); });
  L.push(`celemek = box(1.5,0.04,0.2) | move(0,-2.0,0.56) | add(box(1.6,0.04,0.3) | move(0,2.03,0.6)) | ${FEND}`);
  // lampu depan peluru + palang, bemper 2 bilah + braket, lampu belakang, pelat kosong, bagasi + sabuk, knalpot, tangki
  L.push(`lampu_palang = ${tb([-.55, -1.98, .98], [.55, -1.98, .98], .016)} | ${CHROME}`);
  L.push(`lampu_rumah = ${multi('sphere(0.115,segs=24) | scale(1,1.5,1)', [[-.55, -1.95, 1.08], [.55, -1.95, 1.08]])} | ${CHROME}`);
  lampuBulat(L, 'lampu_lensa', [[-.55, -2.12, 1.08], [.55, -2.12, 1.08]], .095, PUTIH);
  L.push(`klakson = ${multi('cone(0.02,0.05,0.16,segs=12) | rot(90,0,0)', [[-.25, -2.02, .82], [.25, -2.02, .82]])} | ${CHROME}`);
  L.push(`bemper = ${multi('box(1.7,0.03,0.05) | bevel(vertical,0.012)', [[0, -2.25, .52], [0, -2.25, .61], [0, 2.3, .52], [0, 2.3, .61]])} | add(${multi('box(0.04,0.22,0.04)', [[-.4, -2.14, .56], [.4, -2.14, .56], [-.4, 2.19, .56], [.4, 2.19, .56]])}) | ${CHROME}`);
  L.push(`bagasi = box(0.95,0.34,0.5) | bevel(vertical,0.05) | move(0,2.12,0.95) | ${BLACK}`);
  L.push(`bagasi_sabuk = ${multi('box(0.04,0.36,0.52)', [[-.28, 2.12, .95], [.28, 2.12, .95]])} | ${KULIT}`);
  L.push(`lampu_belakang = ${multi('cyl(0.04,0.04,segs=12,axis=y)', [[-.72, 2.06, .82], [.72, 2.06, .82]])} | ${MERAH}`);
  L.push(`pelat = box(0.3,0.012,0.12) | move(0,2.3,0.82) | ${M('plate', [.85, .85, .8], .5)}`);
  L.push(`knalpot = ${tb([.3, -.2, .4], [.3, 2.25, .36], .025)} | add(cyl(0.07,0.6,segs=14,axis=y) | move(0.3,0.8,0.39)) | ${STEEL}`);
  L.push(`tangki = box(0.8,0.4,0.2) | bevel(vertical,0.06) | move(0,1.95,0.52) | ${BLACK}`);
  rodaJari(L, 'fl', -.72, FA, R, WB, C); rodaJari(L, 'fr', .72, FA, R, WB, C); rodaJari(L, 'rl', -.74, RA, R, WB, C); rodaJari(L, 'rr', .74, RA, R, WB, C);
  L.push(`gandar = ${multi('cyl(0.035,1.44,segs=10,axis=x)', [[0, FA, R], [0, RA, R]])} | add(cyl(0.13,0.26,segs=16,axis=x) | move(0,${RA},${R})) | add(${multi('box(0.05,0.9,0.03)', [[-.4, FA, .44], [.4, FA, .44], [-.4, RA, .44], [.4, RA, .44]])}) | ${STEEL}`);
  return L;
}

/* ---------- LOKOMOTIF UAP 4-6-0 ---------- */
const DR = .9, ENG = .3, DY = [-1.3, .6, 2.5], BY = [-5.1, -4.05], XR = .79, KY = -1.75;   // jari roda penggerak, engkol, y gandar, x roda, y kepala silang
export const LOKO_OPSI = { poros: { utama: [0, DR, -KY] } };
const rodaBesi = (L, id, y, R, C, pin) => { [-1, 1].forEach((s, i) => { const x = s * XR, n = `r_${id}_${i}`;
  L.push(`${n}ban = pipe(${R},${f(R * .89)},0.14,segs=44,axis=x) | add(pipe(${f(R + .035)},${f(R * .89)},0.03,segs=44,axis=x) | move(${f(-s * .055)},0,0)) | move${PT(x, y, R)} | ${STEEL}`);
  L.push(`${n}pelek = pipe(${f(R * .89)},${f(R * .8)},0.11,segs=44,axis=x) | move${PT(x, y, R)} | ${C}`);
  L.push(`${n}jari = box(0.05,0.065,${f(R * .64)}) | move(0,0,${f(R * .48)}) | radial(${pin ? 14 : 8}, r=0, axis=x) | move${PT(x, y, R)} | ${C}`);
  L.push(`${n}naf = cyl(${f(R * .2)},0.2,segs=20,axis=x) | add(cyl(${f(R * .09)},0.26,segs=12,axis=x)) | move${PT(x, y, R)} | ${C}`);
  if (pin) { L.push(`${n}berat = pipe(${f(R * .8)},${f(R * .42)},0.1,segs=44,axis=x) | intersect(box(1,${f(R * 1.15)},${f(R * .5)}) | move(0,0,${f(R * .62)})) | move${PT(x, y, R)} | ${C}`);
    L.push(`${n}pin = cyl(0.055,0.26,segs=14,axis=x) | move${PT(x + s * .13, y, R - ENG)} | add(cyl(${f(R * .16)},0.05,segs=16,axis=x) | move${PT(x + s * .08, y, R - ENG)}) | ${STEEL}`); } });
  L.push(`r_${id}_gandar = cyl(0.09,${f(XR * 2)},segs=12,axis=x) | move${PT(0, y, R)} | ${STEEL}`); };
function lokomotif() {
  const L = [], H = PAINT('#1c2420', .35, .3), MR = PAINT('#7c1e18', .45, .15), ZB = 2.45, RB = .8;
  // rangka + balok penyangga + penyangga (buffer) + kait + pijakan depan
  L.push(`rangka = ${multi('box(0.07,11.2,0.62)', [[-.6, .15, 1.05], [.6, .15, 1.05]])} | add(${multi('box(1.2,0.08,0.5)', [-4.6, -2.3, -.3, 1.6, 3.6].map(y => [0, y, 1.05]))}) | ${MR}`);
  L.push(`rangka_lubang = ${multi('cyl(0.13,0.02,segs=14,axis=x)', [-.35, 1.55, 3.4].flatMap(y => [[-.64, y, 1.12], [.64, y, 1.12]]))} | ${BLACK}`);
  [[-5.75, -1], [5.95, 1]].forEach(([y, d], j) => { L.push(`balok${j} = box(2.7,0.16,0.48) | move(0,${y},1.08) | ${MR}`);
    L.push(`penyangga${j} = ${multi('cyl(0.1,0.42,segs=16,axis=y)', [[-.88, y + d * .28, 1.08], [.88, y + d * .28, 1.08]])} | add(${multi('cyl(0.22,0.05,segs=24,axis=y)', [[-.88, y + d * .5, 1.08], [.88, y + d * .5, 1.08]])}) | ${STEEL}`);
    L.push(`kait${j} = box(0.08,0.3,0.14) | move(0,${f(y + d * .2)},1.0) | add(torus(0.08,0.022,segs=14) | rot(0,90,0) | move(0,${f(y + d * .42)},0.95)) | ${STEEL}`);
    L.push(`selang${j} = ${tb([.4, y + d * .08, .9], [.44, y + d * .3, .62], .03)} | ${RUBBER}`); });
  L.push(`pijakan_depan = box(2.5,0.9,0.05) | move(0,-5.25,1.36) | ${BLACK}`);
  // ketel + kotak asap + pintu + cerobong + kubah + gelang + katup
  L.push(`ketel = cyl(${RB},7.6,segs=48,axis=y) | move(0,-0.1,${ZB}) | ${H}`);
  L.push(`kotak_asap = cyl(${RB + .035},1.5,segs=48,axis=y) | move(0,-4.6,${ZB}) | add(box(1.1,1.3,0.7) | move(0,-4.6,1.65)) | ${BLACK}`);
  L.push(`pintu_asap = sphere(0.7,segs=40) | scale(1,0.22,1) | move(0,-5.36,${ZB}) | ${BLACK}`);
  L.push(`pintu_cincin = torus(0.74,0.03,segs=40) | rot(90,0,0) | move(0,-5.36,${ZB}) | add(${multi('box(0.9,0.03,0.05)', [[-.25, -5.5, ZB + .3], [-.25, -5.5, ZB - .3]])}) | add(cyl(0.035,0.1,segs=10,axis=y) | move(0,-5.55,${ZB})) | add(torus(0.11,0.014,segs=20) | rot(90,0,0) | move(0,-5.6,${ZB})) | ${STEEL}`);
  L.push(`cerobong = cone(0.27,0.21,0.7,segs=28) | move(0,-4.7,${f(ZB + RB + .3)}) | add(cyl(0.3,0.1,segs=28) | move(0,-4.7,${f(ZB + RB + .68)})) | add(cone(0.36,0.27,0.14,segs=28) | move(0,-4.7,${f(ZB + RB - .04)})) | ${BLACK}`);
  L.push(`cerobong_bibir = torus(0.3,0.03,segs=28) | move(0,-4.7,${f(ZB + RB + .73)}) | ${BRASS}`);
  L.push(`kubah_uap = cyl(0.34,0.5,segs=32) | move(0,-1.6,${f(ZB + RB + .1)}) | add(sphere(0.34,segs=32) | scale(1,1,0.7) | move(0,-1.6,${f(ZB + RB + .35)})) | ${BRASS}`);
  L.push(`kubah_pasir = cyl(0.3,0.4,segs=28) | move(0,0.7,${f(ZB + RB + .05)}) | add(sphere(0.3,segs=28) | scale(1,1,0.6) | move(0,0.7,${f(ZB + RB + .25)})) | ${H}`);
  L.push(`pipa_pasir = ${gabung([-1, 1].map(s => tb([s * .28, .7, ZB + RB], [s * .86, .5, 1.9], .022)))} | ${STEEL}`);
  L.push(`gelang = ${multi(`torus(${RB + .006},0.018,segs=48) | rot(90,0,0)`, [-3.3, -2.3, -.8, .2, 1.4, 2.6].map(y => [0, y, ZB]))} | ${BRASS}`);
  L.push(`katup = ${multi('cyl(0.045,0.3,segs=12)', [[-.12, 2.5, ZB + RB + .12], [.12, 2.5, ZB + RB + .12]])} | add(box(0.4,0.26,0.1) | move(0,2.5,${f(ZB + RB)})) | ${BRASS}`);
  L.push(`peluit = cyl(0.03,0.26,segs=10) | move(0.3,3.2,${f(ZB + RB + .1)}) | add(cyl(0.045,0.1,segs=12) | move(0.3,3.2,${f(ZB + RB + .25)})) | ${BRASS}`);
  // pegangan sepanjang ketel + tiang, pipa samping, pompa
  [-1, 1].forEach((s, i) => { L.push(`pegangan${i} = ${tb([s * .9, -5.2, ZB + .35], [s * .9, 3.5, ZB + .35], .018)} | add(${multi('cyl(0.014,0.12,segs=8,axis=x)', deret(-4.8, 3.2, 8).map(y => [s * .84, y, ZB + .35]))}) | ${STEEL}`);
    L.push(`pipa${i} = ${tb([s * .86, -3.6, ZB - .3], [s * .86, 3.4, ZB - .3], .03)} | add(${tb([s * .86, -3.6, ZB - .3], [s * 1.0, -3.1, 1.5], .03)}) | ${BRASS}`);
    // papan jalan + tepi + penyangga
    L.push(`papan${i} = box(0.5,9.2,0.05) | move(${f(s * 1.1)},-0.9,1.9) | add(box(0.04,9.2,0.16) | move(${f(s * 1.34)},-0.9,1.84)) | ${BLACK}`);
    L.push(`papan_siku${i} = ${multi('box(0.5,0.05,0.3)', [-4.6, -2.3, -.3, 1.6, 3.4].map(y => [s * .86, y, 1.72]))} | ${MR}`);
    // silinder uap + peti katup + pipa uap + rel luncur
    L.push(`silinder${i} = cyl(0.34,0.95,segs=28,axis=y) | move(${f(s * 1.02)},-3.0,${DR}) | add(box(0.5,0.8,0.36) | bevel(vertical,0.06) | move(${f(s * 1.0)},-3.0,1.4)) | ${H}`);
    L.push(`silinder_tutup${i} = ${multi('cyl(0.36,0.05,segs=28,axis=y)', [[s * 1.02, -3.5, DR], [s * 1.02, -2.5, DR]])} | add(cyl(0.08,0.14,segs=12,axis=y) | move(${f(s * 1.02)},-3.58,${DR})) | ${STEEL}`);
    L.push(`pipa_uap${i} = ${tb([s * .98, -3.2, 1.55], [s * .62, -4.3, ZB - .2], .09)} | ${BLACK}`);
    L.push(`luncur${i} = ${multi('box(0.09,1.5,0.05)', [[s * 1.02, -1.75, DR + .16], [s * 1.02, -1.75, DR - .16]])} | add(box(0.1,0.08,0.5) | move(${f(s * 1.02)},-1.02,${DR})) | add(box(0.5,0.08,0.3) | move(${f(s * .8)},-1.02,${f(DR + .2)})) | ${STEEL}`);
    // bagian gerak: kepala silang + batang torak, batang penggerak, batang kopel
    L.push(`r_silang_blok${i} = box(0.13,0.26,0.26) | move(${f(s * 1.02)},${KY},${DR}) | add(cyl(0.04,1.3,segs=10,axis=y) | move(${f(s * 1.02)},${f(KY - .7)},${DR})) | ${STEEL}`);
    L.push(`r_utama_batang${i} = ${pelatYZ([[KY, DR + .06], [KY, DR - .06], [DY[1], DR - ENG - .05], [DY[1], DR - ENG + .05]], .05)} | add(cyl(0.09,0.07,segs=16,axis=x) | move(0,${KY},${DR})) | add(cyl(0.11,0.07,segs=16,axis=x) | move(0,${DY[1]},${f(DR - ENG)})) | move(${f(s * 1.02)},0,0) | ${STEEL}`);
    L.push(`r_kopel_batang${i} = box(0.05,${f(DY[2] - DY[0])},0.11) | move(0,${DY[1]},0) | add(${multi('cyl(0.1,0.06,segs=16,axis=x)', DY.map(y => [0, y, 0]))}) | move(${f(s * .94)},0,${f(DR - ENG)}) | ${STEEL}`); });
  // kotak api + lampu
  L.push(`kotak_api = box(1.4,2.0,1.5) | bevel(vertical,0.1) | move(0,3.1,1.75) | ${H}`);
  L.push(`lampu_rumah = ${multi('cyl(0.13,0.2,segs=20,axis=y)', [[-.95, -5.6, 1.56], [.95, -5.6, 1.56], [0, -5.2, ZB + RB + .14]])} | ${BLACK}`);
  lampuBulat(L, 'lampu_lensa', [[-.95, -5.71, 1.56], [.95, -5.71, 1.56], [0, -5.31, ZB + RB + .14]], .1, PUTIH);
  // kabin: dinding + jendela samping + 2 jendela bundar depan + atap lengkung + pegangan + tangga
  L.push(`kabin = box(2.7,2.2,2.05) | bevel(vertical,0.06) | cut(box(2.5,2.1,1.95) | move(0,0.12,0)) | cut(box(3,1.0,0.62) | move(0,-0.25,0.45)) | cut(box(1.6,1.0,1.5) | move(0,1.0,-0.1)) | cut(${multi('cyl(0.24,0.6,segs=24,axis=y)', [[-.82, -1.1, .55], [.82, -1.1, .55]])}) | move(0,4.75,2.95) | ${H}`);
  L.push(`kabin_kaca = ${multi('box(0.02,1.0,0.62)', [[-1.33, 4.5, 3.4], [1.33, 4.5, 3.4]])} | add(${multi('cyl(0.24,0.02,segs=24,axis=y)', [[-.82, 3.68, 3.5], [.82, 3.68, 3.5]])}) | ${GLASS}`);
  L.push(`kabin_bingkai = ${multi('box(0.04,1.08,0.05)', [-1, 1].flatMap(s => [[s * 1.36, 4.5, 3.72], [s * 1.36, 4.5, 3.08]]))} | add(${multi('box(0.04,0.05,0.66)', [-1, 1].flatMap(s => [[s * 1.36, 4.0, 3.4], [s * 1.36, 4.5, 3.4], [s * 1.36, 5.0, 3.4]]))}) | add(${multi('torus(0.25,0.02,segs=24) | rot(90,0,0)', [[-.82, 3.64, 3.5], [.82, 3.64, 3.5]])}) | ${BRASS}`);
  L.push(`kabin_atap = extrude2d(${pts2([[1.5, 0], [1.5, .05], [1.0, .2], [0, .28], [-1.0, .2], [-1.5, .05], [-1.5, 0]])}, z0=-6.2, z1=-3.5) | rot(90,0,0) | move(0,0,3.98) | ${BLACK}`);
  L.push(`kabin_ventilasi = box(0.7,0.9,0.08) | move(0,4.7,4.3) | ${BLACK}`);
  L.push(`kabin_lantai = box(2.6,2.3,0.08) | move(0,4.8,1.9) | ${KAYU}`);
  L.push(`kabin_pegangan = ${multi('cyl(0.018,1.3,segs=8)', [[-1.38, 5.82, 2.9], [1.38, 5.82, 2.9]])} | ${BRASS}`);
  L.push(`tangga = ${multi('box(0.5,0.3,0.04)', [-1, 1].flatMap(s => [[s * 1.2, 5.6, 1.45], [s * 1.2, 5.6, 1.0], [s * 1.2, 5.6, .55]]))} | add(${multi('box(0.04,0.04,1.4)', [-1, 1].flatMap(s => [[s * 1.42, 5.45, 1.2], [s * 1.42, 5.75, 1.2]]))}) | ${BLACK}`);
  L.push(`abu = box(1.2,1.6,0.4) | move(0,3.2,0.75) | ${BLACK}`);
  // rem + per daun di atas tiap gandar penggerak
  L.push(`per = ${multi('box(0.08,1.0,0.05) | add(box(0.08,0.7,0.04) | move(0,0,-0.045)) | add(box(0.08,0.4,0.04) | move(0,0,-0.085))', DY.flatMap(y => [[-.6, y, 1.5], [.6, y, 1.5]]))} | ${STEEL}`);
  L.push(`rem = ${multi('box(0.1,0.12,0.5)', DY.flatMap(y => [[-XR, y + DR + .08, DR], [XR, y + DR + .08, DR]]))} | ${BLACK}`);
  // roda
  DY.forEach((y, k) => rodaBesi(L, `d${k}`, y, DR, MR, true));
  BY.forEach((y, k) => rodaBesi(L, `b${k}`, y, .45, MR, false));
  L.push(`bogi = box(1.3,1.9,0.14) | move(0,${f((BY[0] + BY[1]) / 2)},0.62) | add(${multi('box(0.1,1.9,0.3)', [[-.93, (BY[0] + BY[1]) / 2, .5], [.93, (BY[0] + BY[1]) / 2, .5]])}) | add(cyl(0.2,0.4,segs=16) | move(0,${f((BY[0] + BY[1]) / 2)},0.85)) | ${MR}`);
  return L;
}

/* ---------- TENDER 3 GANDAR ---------- */
function tender() {
  const L = [], H = PAINT('#1c2420', .35, .3), MR = PAINT('#7c1e18', .45, .15), TY = [-2.1, 0, 2.1], R = .5;
  L.push(`rangka = ${multi('box(0.08,6.4,0.5)', [[-.98, 0, .95], [.98, 0, .95]])} | add(${multi('box(1.9,0.08,0.4)', [-3.1, -1, 1, 3.1].map(y => [0, y, .95]))}) | ${MR}`);
  L.push(`kotak_gandar = ${multi('box(0.16,0.34,0.36)', TY.flatMap(y => [[-1.0, y, .52], [1.0, y, .52]]))} | ${BLACK}`);
  L.push(`per = ${multi('box(0.08,1.1,0.05) | add(box(0.08,0.8,0.04) | move(0,0,-0.045)) | add(box(0.08,0.5,0.04) | move(0,0,-0.085))', TY.flatMap(y => [[-1.04, y, .82], [1.04, y, .82]]))} | ${STEEL}`);
  // bak: tangki + bibir melebar + bak batu bara (potong) + batu bara
  L.push(`bak = box(2.8,6.3,1.6) | bevel(vertical,0.1) | cut(box(2.2,3.4,1.2) | move(0,-1.2,0.6)) | move(0,0,2.0) | ${H}`);
  L.push(`bak_bibir = ${multi('box(0.06,6.3,0.3) | rot(0,-18,0)', [[1.43, 0, 2.9]])} | add(box(0.06,6.3,0.3) | rot(0,18,0) | move(-1.43,0,2.9)) | add(box(2.8,0.06,0.3) | move(0,3.15,2.9)) | ${H}`);
  L.push(`bak_lis = ${multi('box(0.025,6.32,0.05)', [[-1.405, 0, 1.3], [1.405, 0, 1.3], [-1.405, 0, 2.72], [1.405, 0, 2.72]])} | ${BRASS}`);
  L.push(`bak_paku = ${multi('sphere(0.022,segs=6)', deret(-3, 3, 25).flatMap(y => [[-1.405, y, 1.42], [1.405, y, 1.42], [-1.405, y, 2.6], [1.405, y, 2.6]]))} | ${STEEL}`);
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const bara = []; for (let k = 0; k < 46; k++) { const x = (rnd() - .5) * 2, y = -1.2 + (rnd() - .5) * 3.1, h = .32 * (1 - Math.abs(x) * .6); bara.push(`box(${f(.22 + rnd() * .2)},${f(.22 + rnd() * .2)},${f(.18 + rnd() * .16)}) | rot(${f(rnd() * 50)},${f(rnd() * 50)},${f(rnd() * 90)}) | move${PT(x, y, 2.72 + h * rnd() + .05)}`); }
  L.push(`batubara = box(2.18,3.38,0.5) | move(0,-1.2,2.5) | add(${bara.join(') | add(')}) | ${M('black', [.02, .02, .022], .6, .3)}`);
  L.push(`sekat = box(2.3,0.06,0.9) | move(0,-2.95,2.55) | cut(box(0.7,0.2,0.5) | move(0,-2.95,2.3)) | ${H}`);
  L.push(`sekop = ${tb([.2, -3.0, 2.2], [.5, -3.4, 1.95], .02)} | add(box(0.22,0.28,0.02) | rot(30,0,0) | move(0.12,-2.9,2.26)) | ${STEEL}`);
  // lubang isi air + tutup, tangga belakang, pegangan, kotak alat, lantai depan
  L.push(`lubang_air = cyl(0.3,0.16,segs=24) | move(0,2.2,2.86) | add(cyl(0.33,0.04,segs=24) | move(0,2.2,2.96)) | add(box(0.1,0.3,0.03) | move(0,2.2,2.99)) | ${BLACK}`);
  L.push(`tangga = ${multi('cyl(0.016,0.4,segs=8,axis=x)', deret(1.35, 2.75, 5).map(z => [.8, 3.2, z]))} | add(${multi('cyl(0.018,1.8,segs=8)', [[.6, 3.2, 2.05], [1.0, 3.2, 2.05]])}) | ${STEEL}`);
  L.push(`pegangan = ${multi('cyl(0.018,1.2,segs=8)', [[-1.44, -3.1, 2.0], [1.44, -3.1, 2.0]])} | ${BRASS}`);
  L.push(`kotak_alat = ${multi('box(0.5,0.7,0.4) | bevel(vertical,0.03)', [[-1.0, -2.75, 1.42], [1.0, -2.75, 1.42]])} | ${H}`);
  L.push(`lantai = box(2.7,0.7,0.06) | move(0,-3.2,1.22) | ${KAYU}`);
  L.push(`tangga_naik = ${multi('box(0.5,0.3,0.04)', [-1, 1].flatMap(s => [[s * 1.2, -3.0, 1.0], [s * 1.2, -3.0, .55]]))} | ${BLACK}`);
  [[-3.25, -1], [3.25, 1]].forEach(([y, d], j) => { L.push(`balok${j} = box(2.7,0.16,0.48) | move(0,${y},1.0) | ${MR}`);
    if (d > 0) L.push(`penyangga = ${multi('cyl(0.1,0.42,segs=16,axis=y)', [[-.88, y + .28, 1.08], [.88, y + .28, 1.08]])} | add(${multi('cyl(0.22,0.05,segs=24,axis=y)', [[-.88, y + .5, 1.08], [.88, y + .5, 1.08]])}) | ${STEEL}`);
    L.push(`kait${j} = box(0.08,0.3,0.14) | move(0,${f(y + d * .2)},1.0) | add(torus(0.08,0.022,segs=14) | rot(0,90,0) | move(0,${f(y + d * .42)},0.95)) | ${STEEL}`); });
  L.push(`lampu_belakang = cyl(0.07,0.1,segs=14,axis=y) | move(-0.9,3.36,1.5) | ${MERAH}`);
  TY.forEach((y, k) => rodaBesi(L, `t${k}`, y, R, MR, false));
  return L;
}

/* ---------- DEREK GANTRI rangka kisi ---------- */
function derekGantri() {
  const L = [], K = PAINT('#5f6a52', .6, .2), SP = 14, HT = 8.6, KY = 2.2;   // bentang x, tinggi gelagar, setengah jarak kaki (y)
  const kisi = (a, b, n, r, zig = 1) => { const o = []; for (let k = 0; k < n; k++) { const t0 = k / n, t1 = (k + 1) / n, p = t => a.map((v, i) => v + (b[i] - v) * t); o.push([p(t0), p(t1)]); } return o; };
  [-1, 1].forEach((s, i) => { const x = s * SP / 2;
    // kaki A: 2 kolom miring + 4 palang + silang
    const bawah = [[x, -KY, .7], [x, KY, .7]], atas = [[x, -.9, HT], [x, .9, HT]];
    L.push(`kaki${i} = ${gabung([0, 1].map(k => `box(0.3,0.3,${f(Math.hypot(HT - .7, KY - .9))}) | rot(${f((k ? 1 : -1) * Math.atan2(KY - .9, HT - .7) * 180 / Math.PI)},0,0) | move${PT(x, (k ? 1 : -1) * (KY + .9) / 2, (HT + .7) / 2)}`))} | ${K}`);
    const lv = [0, .25, .5, .75, 1].map(t => [.7 + (HT - .7) * t, KY - (KY - .9) * t]);
    L.push(`kaki_palang${i} = ${gabung(lv.slice(0, 4).map(([z, h]) => `box(0.16,${f(h * 2)},0.16) | move${PT(x, 0, z)}`))} | ${K}`);
    L.push(`kaki_silang${i} = ${gabung(lv.slice(0, 4).flatMap(([z, h], k) => { const [z1, h1] = lv[k + 1]; return [tb([x, -h, z], [x, h1, z1], .05), tb([x, h, z], [x, -h1, z1], .05)]; }))} | ${K}`);
    // balok bawah + 2 bogi × 2 roda + rel pendek
    L.push(`sepatu${i} = box(0.5,${f(KY * 2 + 1.2)},0.4) | bevel(vertical,0.08) | move(${x},0,0.72) | ${K}`);
    L.push(`bogi${i} = ${multi('box(0.6,1.3,0.3) | bevel(vertical,0.06)', [[x, -KY, .46], [x, KY, .46]])} | ${BLACK}`);
    L.push(`roda${i} = ${multi('cyl(0.28,0.14,segs=24,axis=x) | add(cyl(0.32,0.03,segs=24,axis=x) | move(-0.07,0,0))', [-KY - .38, -KY + .38, KY - .38, KY + .38].map(y => [x, y, .43]))} | ${STEEL}`);
    L.push(`rel${i} = box(0.08,${f(KY * 2 + 6)},0.15) | move(${x},0,0.075) | add(${multi('box(0.9,0.22,0.1)', deret(-KY - 2.7, KY + 2.7, 14).map(y => [x, y, .0]))}) | ${STEEL}`);
    L.push(`penahan${i} = ${multi('box(0.3,0.2,0.4)', [[x, -KY - 2.85, .3], [x, KY + 2.85, .3]])} | ${BLACK}`); });
  // 2 gelagar kisi (tali atas + bawah + tegak + diagonal), jarak y ±0,9
  [-1, 1].forEach((s, i) => { const y = s * .9, n = 10, x0 = -SP / 2 - .8, x1 = SP / 2 + .8, dx = (x1 - x0) / n;
    L.push(`gelagar${i} = box(${f(x1 - x0)},0.22,0.22) | move(0,${y},${HT + .1}) | add(box(${f(x1 - x0)},0.22,0.22) | move(0,${y},${HT + 1.3})) | ${K}`);
    L.push(`gelagar_tegak${i} = ${multi('box(0.12,0.14,1.2)', deret(x0, x1, n + 1).map(x => [x, y, HT + .7]))} | ${K}`);
    L.push(`gelagar_diag${i} = ${gabung([...Array(n)].map((_, k) => tb([x0 + k * dx, y, HT + (k % 2 ? 1.3 : .1)], [x0 + (k + 1) * dx, y, HT + (k % 2 ? .1 : 1.3)], .045)))} | ${K}`);
    L.push(`rel_troli${i} = box(${f(x1 - x0 - .4)},0.07,0.1) | move(0,${y},${HT + 1.46}) | ${STEEL}`);
    // jalan inspeksi + pagar di luar gelagar
    L.push(`jalan${i} = box(${f(x1 - x0)},0.6,0.05) | move(0,${f(s * 1.35)},${HT + 1.2}) | ${BLACK}`);
    L.push(`pagar${i} = ${multi('cyl(0.022,1.0,segs=8)', deret(x0 + .1, x1 - .1, 12).map(x => [x, s * 1.62, HT + 1.72]))} | add(${multi(`cyl(0.02,${f(x1 - x0)},segs=8,axis=x)`, [[0, s * 1.62, HT + 2.2], [0, s * 1.62, HT + 1.75]])}) | ${STEEL}`); });
  L.push(`pengikat = ${multi('box(0.14,1.8,0.14)', deret(-SP / 2 - .8, SP / 2 + .8, 6).flatMap(x => [[x, 0, HT + .1]]))} | add(${multi('box(0.3,2.2,1.5)', [[-SP / 2 - .9, 0, HT + .7], [SP / 2 + .9, 0, HT + .7]])}) | ${K}`);
  // kabin operator menggantung + jendela + tangga berkurung di kaki kiri
  L.push(`kabin = box(1.6,1.7,1.9) | bevel(vertical,0.06) | cut(box(1.3,2,0.8) | move(0.05,0,0.3)) | cut(box(2,1.4,0.8) | move(0,0,0.3)) | move(${f(-SP / 2 + 1.7)},0,${f(HT - 1.05)}) | ${K}`);
  L.push(`kabin_kaca = box(1.5,1.6,0.8) | move(${f(-SP / 2 + 1.7)},0,${f(HT - .75)}) | ${GLASS}`);
  L.push(`kabin_atap = box(1.8,1.9,0.06) | move(${f(-SP / 2 + 1.7)},0,${f(HT - .08)}) | ${BLACK}`);
  L.push(`tangga = ${multi('cyl(0.02,0.5,segs=8,axis=y)', deret(1.2, HT + 1.1, 26).map(z => [-SP / 2 - .32, 1.4 - (z - .7) / (HT - .7) * 1.3 + .9, z]))} | ${STEEL}`);
  L.push(`tangga_tiang = ${gabung([-.25, .25].map(d => tb([-SP / 2 - .32, KY + .1 + d, 1.0], [-SP / 2 - .32, 1.0 + d, HT + 1.2], .025)))} | ${STEEL}`);
  // troli + drum + motor + tali + blok kait (r_troli)
  L.push(`r_troli_rangka = box(1.8,2.1,0.18) | move(0,0,${HT + 1.62}) | add(${multi('cyl(0.14,0.1,segs=16,axis=y)', [[-.7, -.9, HT + 1.6], [.7, -.9, HT + 1.6], [-.7, .9, HT + 1.6], [.7, .9, HT + 1.6]])}) | ${K}`);
  L.push(`r_troli_drum = cyl(0.3,1.1,segs=24,axis=y) | move(0,0,${HT + 2.0}) | add(${multi('cyl(0.38,0.04,segs=24,axis=y)', [[0, -.55, HT + 2.0], [0, .55, HT + 2.0]])}) | ${STEEL}`);
  L.push(`r_troli_motor = box(0.6,0.7,0.5) | bevel(vertical,0.05) | move(0.55,0.5,${HT + 1.95}) | add(box(0.4,0.4,0.4) | move(-0.6,-0.5,${HT + 1.9})) | ${BLACK}`);
  L.push(`r_troli_tali = ${multi('cyl(0.018,4.4,segs=8)', [[-.12, -.2, HT - .6], [.12, -.2, HT - .6], [-.12, .2, HT - .6], [.12, .2, HT - .6]])} | ${STEEL}`);
  L.push(`r_troli_blok = box(0.4,0.6,0.5) | bevel(vertical,0.06) | move(0,0,${HT - 3.0}) | add(cyl(0.22,0.5,segs=20,axis=y) | move(0,0,${HT - 2.9})) | ${PAINT('#b08a1c', .5, .2)}`);
  L.push(`r_troli_kait = torus(0.16,0.045,segs=20) | rot(0,90,0) | cut(box(0.3,0.3,0.2) | move(0,0.12,0.1)) | move(0,0,${HT - 3.5}) | add(cyl(0.05,0.2,segs=10) | move(0,0,${HT - 3.3})) | ${STEEL}`);
  return L;
}

/* ---------- MENARA PEMANCAR RADIO rangka kisi + rumah pemancar ---------- */
function menaraPemancar() {
  const L = [], K = PAINT('#8a8f8a', .6, .3), HT = 28, B = 2.2, T = .35, n = 8;
  const w = z => B + (T - B) * z / HT, lv = deret(0.4, HT, n + 1);
  const sudut = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
  L.push(`kaki = ${gabung(sudut.map(([a, b]) => tb([a * w(.4), b * w(.4), .4], [a * T, b * T, HT], .07)))} | ${K}`);
  L.push(`gelang = ${gabung(lv.flatMap(z => sudut.map(([a, b], k) => { const [c, d] = sudut[(k + 1) % 4]; return tb([a * w(z), b * w(z), z], [c * w(z), d * w(z), z], .04); })))} | ${K}`);
  L.push(`silang = ${gabung(lv.slice(0, n).flatMap((z, j) => sudut.flatMap(([a, b], k) => { const [c, d] = sudut[(k + 1) % 4], z1 = lv[j + 1]; return [tb([a * w(z), b * w(z), z], [c * w(z1), d * w(z1), z1], .028), tb([c * w(z), d * w(z), z], [a * w(z1), b * w(z1), z1], .028)]; })))} | ${K}`);
  L.push(`pondasi = ${multi('box(0.8,0.8,0.5) | bevel(vertical,0.06)', sudut.map(([a, b]) => [a * w(.4), b * w(.4), .25]))} | ${M('concrete', [.5, .5, .48], .9)}`);
  L.push(`puncak = cyl(0.04,3.2,segs=10) | move(0,0,${HT + 1.6}) | add(box(0.9,0.9,0.06) | move(0,0,${HT})) | add(${multi('cyl(0.015,1.6,segs=6,axis=x)', [[0, 0, HT + 1.4], [0, 0, HT + 2.2]])}) | add(${multi('cyl(0.015,1.6,segs=6,axis=y)', [[0, 0, HT + 1.8], [0, 0, HT + 2.6]])}) | ${STEEL}`);
  L.push(`lampu_puncak = sphere(0.14,segs=16) | move(0,0,${HT + 3.3}) | ${MERAH}`);
  L.push(`isolator = ${multi('cyl(0.07,0.16,segs=12)', lv.filter((_, k) => k % 2).map(z => [w(z) + .08, 0, z]))} | ${M('plaster', [.85, .84, .8], .5)}`);
  L.push(`tangga = ${multi('cyl(0.014,0.4,segs=6,axis=x)', deret(.8, HT - .4, 70).map(z => [0, -w(z) - .03, z]))} | ${STEEL}`);
  L.push(`tangga_tiang = ${gabung([-.2, .2].map(d => tb([d, -w(.6) - .03, .6], [d, -T - .03, HT], .02)))} | ${STEEL}`);
  L.push(`platform = box(1.5,1.5,0.05) | cut(box(0.5,0.5,0.3)) | move(0,0,${f(lv[6])}) | add(${multi('cyl(0.018,0.9,segs=6)', sudut.map(([a, b]) => [a * .72, b * .72, lv[6] + .45]))}) | add(${gabung(sudut.map(([a, b], k) => { const [c, d] = sudut[(k + 1) % 4]; return tb([a * .72, b * .72, lv[6] + .9], [c * .72, d * .72, lv[6] + .9], .016); }))}) | ${STEEL}`);
  // rumah pemancar 4 × 3 m: plester, pintu, 2 jendela, atap genteng pelana, kabel umpan ke menara
  const hx = 5.2;
  L.push(`rumah = box(4,3,2.6) | cut(box(0.9,0.5,2.0) | move(-0.9,-1.5,-0.3)) | cut(box(0.9,0.5,0.9) | move(0.9,-1.5,0.25)) | cut(box(0.5,0.9,0.9) | move(2,0.2,0.25)) | move(${hx},0,1.3) | ${M('plaster', [.82, .78, .68], .85)}`);
  L.push(`rumah_kaki = box(4.1,3.1,0.35) | move(${hx},0,0.175) | ${M('stone', [.42, .4, .37], .9)}`);
  L.push(`rumah_pintu = box(0.86,0.06,1.96) | move(${hx - .9},-1.36,1.0) | ${M('door', hex('#3c4a3a'), .7)}`);
  L.push(`rumah_gagang = sphere(0.035,segs=10) | move(${hx - .6},-1.41,1.05) | ${BRASS}`);
  L.push(`rumah_kaca = box(0.86,0.04,0.86) | move(${hx + .9},-1.3,1.55) | add(box(0.04,0.86,0.86) | move(${hx + 1.8},0.2,1.55)) | ${GLASS}`);
  L.push(`rumah_kusen = box(0.98,0.08,0.06) | move(${hx + .9},-1.5,1.08) | add(box(0.05,0.05,0.9) | move(${hx + .9},-1.47,1.55)) | add(box(0.9,0.05,0.05) | move(${hx + .9},-1.47,1.55)) | add(box(1.0,0.1,0.08) | move(${hx - .9},-1.5,2.02)) | ${KAYU}`);
  L.push(`rumah_atap = extrude2d(${pts2([[-1.9, 0], [0, 1.1], [1.9, 0], [1.9, -.08], [-1.9, -.08]])}, z0=-2.3, z1=2.3) | rot(90,0,90) | move(${hx},0,2.68) | ${M('tiles', hex('#8a4a32'), .85)}`);
  L.push(`rumah_dinding_atap = extrude2d(${pts2([[-1.5, 0], [0, .87], [1.5, 0]])}, z0=-2, z1=2) | rot(90,0,90) | move(${hx},0,2.6) | ${M('plaster', [.82, .78, .68], .85)}`);
  L.push(`kabel = ${tb([hx - 2, 0, 2.3], [w(6), 0, 6], .025)} | add(cyl(0.06,0.2,segs=10,axis=x) | move(${hx - 2.05},0,2.3)) | ${BLACK}`);
  L.push(`tiang_bumi = cyl(0.03,0.6,segs=8) | move(${hx - 2.3},1.2,0.3) | add(${tb([hx - 2.3, 1.2, .5], [hx - 2, 1.2, 1.2], .012)}) | ${BRASS}`);
  return L;
}

export const KERETA = { 'sedan-30': sedan30, 'lokomotif-uap': lokomotif, 'tender-uap': tender, 'derek-gantri': derekGantri, 'menara-pemancar': menaraPemancar };

if (import.meta.url === `file://${process.argv[1]}`) {
  fs.mkdirSync(OUT, { recursive: true });
  const only = process.argv.slice(2);
  for (const [k, fn] of Object.entries(KERETA)) if (!only.length || only.includes(k))
    fs.writeFileSync(`${OUT}/${k}.forma`, `# Kit kendaraan lama YT-Perang — "${k}" (dibuat oleh tools/forma/kit-kereta.mjs; edit generatornya, bukan file ini)\n# forma: no-strict\n` + fn().join('\n') + '\n');
  console.log('✔', Object.keys(KERETA).length, 'aset →', OUT);
}
