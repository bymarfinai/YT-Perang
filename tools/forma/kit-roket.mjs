// Kit roket generik (Sculta/Forma), ukuran 1:1 (meter), berdiri tegak (z = atas), TANPA lambang/bendera/huruf/nomor.
//   roket-v2 (030): roket balistik PD2 generik 14 m Ø 1,65 m di meja luncur; corak uji hitam-putih per kuadran.
//   roket-saturnus (030): roket bulan 3 tingkat 110 m Ø 10,1 m. Part r_tahap1 (tingkat 1 + 5 mesin + 4 sirip), r_tahap2, sisanya diam (pisah = geser part).
//   roket-komando (038): roket 3 tingkat generik 21 m Ø 1,8 m, hidung berantena (roket pemancar perintah).
//   silo-roket (038): silo beton POTONGAN (separuh depan dibuka supaya isi terlihat), tinggi 27 m, Ø dalam 4,6 m, 4 lantai servis, tangga.
//     r_tutup = tutup silo (geser sumbu y +6 m untuk membuka). Roket komando ditaruh di (0, 1.2, 0) koordinat engine.
// Pakai: node tools/forma/kit-roket.mjs [kunci…] → assets/forma/src/<kunci>.forma, lalu FORMA=… node tools/forma-build.mjs <kunci>
import fs from 'node:fs';
import { f, M, hex, pts2, multi } from './kit-kendaraan.mjs';
const OUT = 'assets/forma/src';
const PT = (x, y, z) => `(${f(x)},${f(y)},${f(z)})`;
const deret = (a, b, n) => Array.from({length: n}, (_, i) => n > 1 ? a + (b - a) * i / (n - 1) : (a + b) / 2);
const tb = (a, b, r) => `tube([${PT(...a)},${PT(...b)}], r=${f(r)})`;
const gabung = a => a.reduce((x, y) => `${x} | add(${y})`);
const lingkar = (n, r, fn, a0 = 0) => [...Array(n)].map((_, k) => { const a = a0 + k * 2 * Math.PI / n; return fn(r * Math.cos(a), r * Math.sin(a), a * 180 / Math.PI, k); });
const putar = (pr, zs = 48) => `revolve(${pts2(pr)}, segs=${zs})`;                       // profil [r, z] diputar di sumbu z
const pelatXZ = (p, t) => `extrude2d(${pts2(p)}, z0=${f(-t / 2)}, z1=${f(t / 2)}) | rot(90,0,0)`;   // profil (x,z) setebal t di sumbu y
const empat = s => gabung([0, 90, 180, 270].map(a => `${s} | rot(0,0,${a})`));
const kuadran = (R, z0, z1, a) => `box(${f(R * 2)},${f(R * 2)},${f(z1 - z0)}) | move(${f(R)},${f(R)},${f((z0 + z1) / 2)}) | rot(0,0,${a})`;
const PUTIH = M('paint', [.86, .86, .83], .45, .1), HITAM = M('black', [.025, .025, .028], .5, .15), BAJA = M('iron', [.2, .21, .21], .4, .7), ZINC = M('zinc', [.45, .47, .48], .4, .6),
  BETON = M('concrete', [.5, .5, .48], .9), KUNING = M('paint', [.75, .55, .08], .6, .1), MERAHL = M('skyglass', [.9, .08, .05], .2), HIJAU = M('olive', hex('#4a5540').map(v => v ** 1.6), .6, .2);
const mesin = (r, h) => putar([[0, 0], [r, 0], [r * .92, h * .25], [r * .7, h * .55], [r * .42, h * .82], [r * .38, h], [0, h]], 32);

/* ---------- V-2 ---------- */
function roketV2() {
  const L = [], Z0 = 1.6, R = .825;
  const pr = [[0, 0], [.55, 0], [.66, .6], [.78, 1.6], [R, 3.2], [R, 7.4], [.78, 9.6], [.6, 11.2], [.36, 12.7], [.14, 13.6], [0, 14]];
  L.push(`_badan = ${putar(pr, 56)} | move(0,0,${Z0})`);
  L.push(`badan = _badan | ${PUTIH}`);
  L.push(`corak = _badan | intersect(${kuadran(1, Z0, Z0 + 3.3, 0)} | add(${kuadran(1, Z0, Z0 + 3.3, 180)}) | add(${kuadran(1, Z0 + 6.6, Z0 + 10, 90)}) | add(${kuadran(1, Z0 + 6.6, Z0 + 10, 270)}) | add(${kuadran(1, Z0 + 12.2, Z0 + 14.1, 0)}) | add(${kuadran(1, Z0 + 12.2, Z0 + 14.1, 180)})) | scale(1.003,1.003,1) | ${HITAM}`);
  L.push(`gelang = ${multi(`torus(${R + .004},0.014,segs=56)`, [3.2, 5.3, 7.4].map(z => [0, 0, Z0 + z]))} | ${ZINC}`);
  // 4 sirip + kemudi sirip + 4 baling grafit di semburan
  L.push(`sirip = ${empat(`${pelatXZ([[.6, .0], [1.78, -.05], [1.78, .9], [.82, 3.9], [.7, 3.9]], .09)} | move(0,0,${Z0})`)} | ${PUTIH}`);
  L.push(`sirip_kemudi = ${empat(`box(0.22,0.07,0.6) | move(1.72,0,${f(Z0 + .45)})`)} | ${HITAM}`);
  L.push(`sirip_tepi = ${empat(`${tb([1.8, 0, Z0 - .05], [1.8, 0, Z0 + .9], .03)}`)} | ${ZINC}`);
  L.push(`nosel = ${mesin(.5, .9)} | move(0,0,${f(Z0 - .55)}) | ${BAJA}`);
  L.push(`baling = ${empat(`box(0.28,0.03,0.34) | move(0.3,0,${f(Z0 - .5)})`)} | ${HITAM}`);
  L.push(`lubang_servis = ${multi('box(0.42,0.03,0.5) | bevel(vertical,0.05)', [[0, -R - .005, Z0 + 4.6], [0, R + .005, Z0 + 4.6]])} | add(${multi('box(0.03,0.34,0.4)', [[-R - .005, 0, Z0 + 8.2], [R + .005, 0, Z0 + 8.2]])}) | ${ZINC}`);
  L.push(`pipa = ${tb([.6, .6, Z0 + 3.3], [.56, .56, Z0 + 7.3], .03)} | ${ZINC}`);
  L.push(`ujung = cone(0.14,0.01,0.5,segs=16) | move(0,0,${f(Z0 + 14.1)}) | ${BAJA}`);
  // meja luncur: cincin + 4 kaki berjack + kerucut pembelok + kabel
  L.push(`meja = torus(1.05,0.09,segs=40) | move(0,0,${f(Z0 - .08)}) | add(torus(1.45,0.06,segs=40) | move(0,0,0.5)) | ${BAJA}`);
  L.push(`meja_kaki = ${gabung(lingkar(4, 1, (x, y) => tb([x * 1.05, y * 1.05, Z0 - .1], [x * 1.75, y * 1.75, .1], .07), Math.PI / 4))} | add(${multi('cyl(0.22,0.08,segs=16)', lingkar(4, 1.75, (x, y) => [x, y, .04], Math.PI / 4))}) | ${BAJA}`);
  L.push(`meja_silang = ${gabung(lingkar(4, 1, (x, y, a, k) => { const b = (k + 1) * Math.PI / 2 + Math.PI / 4; return tb([x * 1.05, y * 1.05, Z0 - .1], [1.45 * Math.cos(b), 1.45 * Math.sin(b), .5], .035); }, Math.PI / 4))} | ${BAJA}`);
  L.push(`pembelok = cone(0.9,0.05,0.8,segs=24) | move(0,0,0.4) | ${HITAM}`);
  L.push(`tiang_kabel = cyl(0.05,6,segs=10) | move(2.3,0,3) | add(${tb([2.3, 0, 6], [.84, 0, Z0 + 4.2], .03)}) | add(cyl(0.3,0.06,segs=14) | move(2.3,0,0.03)) | ${BAJA}`);
  return L;
}

/* ---------- ROKET BULAN 3 TINGKAT ---------- */
function roketSaturnus() {
  const L = [], R1 = 5.05, R3 = 3.3, RS = 1.95, Z1 = 2.5;   // Z1 = dasar tingkat 1 (di atas lonceng mesin)
  const rusuk = (R, z0, z1, n) => gabung(lingkar(n, R, (x, y, a) => `box(0.1,0.16,${f(z1 - z0)}) | rot(0,0,${f(a)}) | move${PT(x, y, (z0 + z1) / 2)}`));
  const pita = (id, R, z0, z1, MAT, part) => L.push(`${part}${id} = cyl(${R},${f(z1 - z0)},segs=64) | move(0,0,${f((z0 + z1) / 2)}) | ${MAT}`);
  // tingkat 1 (42 m): tangki + rusuk antar-tangki + corak hitam + 5 mesin + 4 sirip + 4 selubung
  const A = Z1, B = A + 42;
  L.push(`_t1 = cyl(${R1},42,segs=72) | move(0,0,${f(A + 21)})`);
  L.push(`r_tahap1_badan = _t1 | ${PUTIH}`);
  L.push(`r_tahap1_corak = _t1 | intersect(${kuadran(6, A, A + 9, 45)} | add(${kuadran(6, A, A + 9, 225)}) | add(cyl(6,2.4,segs=24) | move(0,0,${f(A + 19)})) | add(${kuadran(6, B - 8, B, 135)}) | add(${kuadran(6, B - 8, B, 315)})) | scale(1.002,1.002,1) | ${HITAM}`);
  L.push(`r_tahap1_rusuk = ${rusuk(R1 + .03, A + 15, A + 20.5, 72)} | add(${rusuk(R1 + .03, A + 34, A + 37.5, 72)}) | add(${rusuk(R1 + .03, A, A + 3, 72)}) | ${PUTIH}`);
  L.push(`r_tahap1_gelang = ${multi(`torus(${R1 + .02},0.07,segs=72)`, [A + 3, A + 15, A + 20.5, A + 34, A + 37.5, B].map(z => [0, 0, z]))} | ${ZINC}`);
  L.push(`r_tahap1_pipa = ${gabung(lingkar(4, R1 + .22, (x, y) => `box(0.36,0.36,17) | move${PT(x, y, A + 25)}`, Math.PI / 8))} | ${PUTIH}`);
  L.push(`r_tahap1_mesin = ${gabung([[0, 0], ...lingkar(4, 3.2, (x, y) => [x, y], Math.PI / 4)].map(([x, y]) => `${mesin(1.85, 3.6)} | move${PT(x, y, A - 2.5)}`))} | ${BAJA}`);
  L.push(`r_tahap1_mesin_leher = ${multi('cyl(0.9,1.4,segs=20)', [[0, 0, A + .5], ...lingkar(4, 3.2, (x, y) => [x, y, A + .5], Math.PI / 4)])} | add(cyl(${R1 - .2},0.3,segs=48) | move(0,0,${f(A + .15)})) | ${HITAM}`);
  L.push(`r_tahap1_selubung = ${gabung(lingkar(4, 1, (x, y, a) => `cone(1.9,0.5,7,segs=24) | scale(1,0.75,1) | rot(0,0,${f(a)}) | move${PT(x * (R1 + .35), y * (R1 + .35), A + 3.4)}`, Math.PI / 4))} | ${PUTIH}`);
  L.push(`r_tahap1_sirip = ${gabung(lingkar(4, 1, (x, y, a) => `${pelatXZ([[R1 + .6, A - .1], [R1 + 3.6, A - .1], [R1 + 3.0, A + 1.6], [R1 + .9, A + 5.2]], .18)} | rot(0,0,${f(a)})`, Math.PI / 4))} | ${ZINC}`);
  // antartingkat 1-2 (berusuk) → ikut tahap1
  pita('_antar', R1, B, B + 5.5, PUTIH, 'r_tahap1');
  L.push(`r_tahap1_antar_rusuk = ${rusuk(R1 + .03, B + .1, B + 5.4, 72)} | ${PUTIH}`);
  L.push(`r_tahap1_antar_motor = ${gabung(lingkar(8, R1 + .2, (x, y) => `cyl(0.22,1.6,segs=10) | move${PT(x, y, B + 1.2)}`))} | ${HITAM}`);
  // tingkat 2 (25 m) + 5 mesin di dalam antartingkat + corak + kerucut penyambung ke tingkat 3
  const C = B + 5.5, D = C + 19.5;
  L.push(`_t2 = cyl(${R1},19.5,segs=72) | move(0,0,${f(C + 9.75)})`);
  L.push(`r_tahap2_badan = _t2 | ${PUTIH}`);
  L.push(`r_tahap2_corak = _t2 | intersect(cyl(6,1.6,segs=24) | move(0,0,${f(C + .8)}) | add(${kuadran(6, D - 4.5, D, 45)}) | add(${kuadran(6, D - 4.5, D, 225)})) | scale(1.002,1.002,1) | ${HITAM}`);
  L.push(`r_tahap2_rusuk = ${rusuk(R1 + .03, D - 2.6, D, 72)} | ${PUTIH}`);
  L.push(`r_tahap2_gelang = ${multi(`torus(${R1 + .02},0.07,segs=72)`, [C, C + 6.5, C + 13, D].map(z => [0, 0, z]))} | ${ZINC}`);
  L.push(`r_tahap2_pipa = box(0.4,0.4,15) | move(0,${f(R1 + .2)},${f(C + 9)}) | ${PUTIH}`);
  L.push(`r_tahap2_mesin = ${gabung([[0, 0], ...lingkar(4, 2.9, (x, y) => [x, y], Math.PI / 4)].map(([x, y]) => `${mesin(1.0, 2.6)} | move${PT(x, y, C - 2.9)}`))} | ${BAJA}`);
  L.push(`r_tahap2_kerucut = cone(${R1},${R3},5.8,segs=72) | move(0,0,${f(D + 2.9)}) | ${PUTIH}`);
  L.push(`r_tahap2_kerucut_rusuk = ${gabung(lingkar(36, 1, (x, y, a) => `box(0.08,0.12,6.1) | rot(0,${f(-Math.atan2(R1 - R3, 5.8) * 180 / Math.PI)},0) | move(${f((R1 + R3) / 2 + .04)},0,${f(D + 2.9)}) | rot(0,0,${f(a)})`))} | ${PUTIH}`);
  // tingkat 3 (12 m) + unit instrumen + adaptor kerucut + modul servis + kapsul + menara penyelamat
  const E = D + 5.8, F = E + 12, G = F + .9, H = G + 8.5, I = H + 4.2, J = I + 3.4;
  L.push(`_t3 = cyl(${R3},12,segs=64) | move(0,0,${f(E + 6)})`);
  L.push(`t3_badan = _t3 | ${PUTIH}`);
  L.push(`t3_corak = _t3 | intersect(${kuadran(4, E, E + 3, 0)} | add(${kuadran(4, E, E + 3, 180)}) | add(cyl(4,1,segs=24) | move(0,0,${f(F - .5)}))) | scale(1.003,1.003,1) | ${HITAM}`);
  L.push(`t3_gelang = ${multi(`torus(${R3 + .02},0.05,segs=64)`, [E, E + 3, F, G].map(z => [0, 0, z]))} | ${ZINC}`);
  L.push(`t3_mesin = ${mesin(1.0, 2.4)} | move(0,0,${f(E - 2.6)}) | ${BAJA}`);
  L.push(`instrumen = cyl(${R3},0.9,segs=64) | move(0,0,${f(F + .45)}) | ${HITAM}`);
  L.push(`adaptor = cone(${R3},${RS},8.5,segs=64) | move(0,0,${f(G + 4.25)}) | ${PUTIH}`);
  L.push(`adaptor_garis = ${gabung([0, 90, 180, 270].map(a => `box(0.06,0.1,8.8) | rot(0,${f(-Math.atan2(R3 - RS, 8.5) * 180 / Math.PI)},0) | move(${f((R3 + RS) / 2 + .03)},0,${f(G + 4.25)}) | rot(0,0,${a})`))} | ${ZINC}`);
  L.push(`servis = cyl(${RS},4.2,segs=48) | move(0,0,${f(H + 2.1)}) | ${ZINC}`);
  L.push(`servis_panel = ${gabung(lingkar(4, RS + .01, (x, y, a) => `box(0.04,1.3,2.6) | rot(0,0,${f(a)}) | move${PT(x, y, H + 2.2)}`, Math.PI / 4))} | ${PUTIH}`);
  L.push(`servis_pendorong = ${gabung(lingkar(4, RS + .12, (x, y, a) => `box(0.22,0.5,0.5) | rot(0,0,${f(a)}) | move${PT(x, y, H + 3.1)}`))} | ${BAJA}`);
  L.push(`servis_mesin = ${mesin(1.1, 1.6)} | move(0,0,${f(H - 1.4)}) | ${BAJA}`);
  L.push(`kapsul = cone(${RS},0.5,3.4,segs=48) | move(0,0,${f(I + 1.7)}) | ${PUTIH}`);
  L.push(`kapsul_jendela = ${gabung(lingkar(4, 1.3, (x, y, a) => `box(0.1,0.34,0.3) | rot(0,0,${f(a)}) | move${PT(x, y, I + 1.5)}`, Math.PI / 4))} | ${HITAM}`);
  L.push(`menara = ${gabung(lingkar(4, 1, (x, y) => tb([x * .5, y * .5, J], [x * .32, y * .32, J + 3.2], .05), Math.PI / 4))} | add(${gabung([J + .8, J + 1.6, J + 2.4].flatMap(z => lingkar(4, 1, (x, y, a, k) => { const b = (k + 1) * Math.PI / 2 + Math.PI / 4, s = .5 - (z - J) * .056; return tb([x * s, y * s, z], [s * Math.cos(b), s * Math.sin(b), z + .8], .03); }, Math.PI / 4)))}) | ${BAJA}`);
  L.push(`menara_motor = cyl(0.33,4.6,segs=24) | move(0,0,${f(J + 5.5)}) | add(cone(0.33,0.04,1.4,segs=24) | move(0,0,${f(J + 8.5)})) | add(cone(0.5,0.33,0.5,segs=24) | move(0,0,${f(J + 3.2)})) | ${PUTIH}`);
  L.push(`menara_nosel = ${gabung(lingkar(4, .36, (x, y, a) => `cone(0.16,0.08,0.5,segs=12) | rot(0,${f(150)},0) | rot(0,0,${f(a)}) | move${PT(x, y, J + 3.6)}`))} | ${BAJA}`);
  return L;
}

/* ---------- ROKET KOMANDO 3 TINGKAT ---------- */
function roketKomando() {
  const L = [], R = .9, Z0 = 1.2;
  L.push(`t1 = cyl(${R},8.5,segs=48) | move(0,0,${f(Z0 + 4.25)}) | ${HIJAU}`);
  L.push(`t1_rok = cone(${R + .12},${R},1.2,segs=48) | move(0,0,${f(Z0 + .6)}) | ${HIJAU}`);
  L.push(`nosel = ${gabung(lingkar(4, .42, (x, y) => `${mesin(.32, 1.1)} | move${PT(x, y, Z0 - 1.0)}`, Math.PI / 4))} | ${BAJA}`);
  L.push(`dasar = cyl(${R + .1},0.12,segs=40) | move(0,0,${f(Z0 - .02)}) | ${HITAM}`);
  L.push(`kisi = ${gabung(lingkar(12, R - .03, (x, y, a, k) => { const b = (k + 1) * Math.PI / 6; return `${tb([x, y, Z0 + 8.5], [(R - .03) * Math.cos(b), (R - .03) * Math.sin(b), Z0 + 9.4], .03)} | add(${tb([(R - .03) * Math.cos(b), (R - .03) * Math.sin(b), Z0 + 8.5], [x, y, Z0 + 9.4], .03)})`; }))} | ${BAJA}`);
  L.push(`t2 = cyl(${R},5.2,segs=48) | move(0,0,${f(Z0 + 12)}) | ${HIJAU}`);
  L.push(`t2_nosel = ${mesin(.5, .9)} | move(0,0,${f(Z0 + 8.55)}) | ${BAJA}`);
  L.push(`t3 = cone(${R},0.72,2.6,segs=48) | move(0,0,${f(Z0 + 15.9)}) | ${HIJAU}`);
  L.push(`hidung = ${putar([[0, 0], [.72, 0], [.66, 1.0], [.5, 2.0], [.28, 2.8], [.08, 3.3], [0, 3.4]], 40)} | move(0,0,${f(Z0 + 17.2)}) | ${M('paint', [.62, .64, .6], .5, .1)}`);
  L.push(`gelang = ${multi(`torus(${R + .005},0.022,segs=48)`, [1.2, 4.6, 8.5, 9.4, 12, 14.6].map(z => [0, 0, Z0 + z]))} | add(torus(0.725,0.02,segs=40) | move(0,0,${f(Z0 + 17.2)})) | ${HITAM}`);
  L.push(`kanal = ${multi('box(0.16,0.1,12.5) | bevel(vertical,0.03)', [[0, R + .03, Z0 + 7.2], [0, -R - .03, Z0 + 7.2]])} | ${HITAM}`);
  // antena perintah: 4 bilah di hidung + 4 batang di tingkat 3
  L.push(`antena = ${empat(`box(0.5,0.02,0.16) | move(0.78,0,${f(Z0 + 18.6)})`)} | add(${empat(`${tb([.8, 0, Z0 + 16.4], [1.35, 0, Z0 + 17.3], .018)}`)}) | ${ZINC}`);
  L.push(`sirip = ${empat(`${pelatXZ([[R + .1, Z0 + .1], [R + .9, Z0 + .1], [R + .7, Z0 + .8], [R + .05, Z0 + 1.7]], .06)}`)} | ${HIJAU}`);
  L.push(`tanda_lampu = sphere(0.05,segs=10) | move(0,0,${f(Z0 + 20.63)}) | ${MERAHL}`);
  return L;
}

/* ---------- SILO POTONGAN ---------- */
function siloRoket() {
  const L = [], RI = 2.3, RO = 3.1, HT = 25;
  L.push(`dinding = cyl(${RO},${HT},segs=64) | cut(cyl(${RI},${HT + 1},segs=48)) | cut(box(8,4,${HT + 2}) | move(0,-2,0)) | move(0,0,${HT / 2}) | ${BETON}`);
  L.push(`lantai = cyl(${RO},0.6,segs=64) | move(0,0,-0.3) | add(box(9,9,0.3) | move(0,0,-0.75)) | ${BETON}`);
  L.push(`pelapis = cyl(${RI + .02},${HT},segs=48) | cut(cyl(${RI - .04},${HT + 1},segs=48)) | cut(box(8,4,${HT + 2}) | move(0,-2,0)) | move(0,0,${HT / 2}) | ${ZINC}`);
  L.push(`gelang = ${gabung(deret(2.5, 22.5, 6).map(z => `torus(${RI - .05},0.07,segs=48) | cut(box(8,4,1) | move(0,-2,0)) | move(0,0,${f(z)})`))} | ${BAJA}`);
  // 4 lantai servis setengah lingkaran berlubang + pagar
  deret(4, 19, 4).forEach((z, k) => { L.push(`servis${k} = cyl(${RI - .05},0.08,segs=48) | cut(cyl(1.25,1,segs=32)) | cut(box(8,4,1) | move(0,-2,0)) | move(0,0,${f(z)}) | ${KUNING}`);
    L.push(`servis_pagar${k} = ${gabung(deret(15, 165, 7).map(a => `cyl(0.025,1.0,segs=6) | move${PT(1.3 * Math.cos(a * Math.PI / 180), 1.3 * Math.sin(a * Math.PI / 180), z + .5)}`))} | add(torus(1.3,0.022,segs=32) | cut(box(8,4,1) | move(0,-2,0)) | move(0,0,${f(z + 1)})) | ${BAJA}`); });
  L.push(`tangga = ${multi('cyl(0.02,0.5,segs=6,axis=x)', deret(.4, HT - .4, 62).map(z => [1.6, 1.55, z]))} | add(${tb([1.36, 1.55, 0], [1.36, 1.55, HT], .028)}) | add(${tb([1.84, 1.55, 0], [1.84, 1.55, HT], .028)}) | ${BAJA}`);
  L.push(`pipa = ${gabung([-1.9, -1.6].map(x => tb([x, 1.2, 0], [x, 1.2, HT - 1], .09)))} | add(${multi('box(0.6,0.3,0.5)', deret(3, 21, 5).map(z => [-1.75, 1.35, z]))}) | ${HITAM}`);
  L.push(`dudukan = cyl(1.3,0.5,segs=32) | move(0,0,0.25) | add(torus(1.15,0.08,segs=32) | move(0,0,0.9)) | add(${gabung(lingkar(4, 1.15, (x, y) => `cyl(0.07,0.5,segs=8) | move${PT(x, y, .7)}`, Math.PI / 4))}) | ${BAJA}`);
  L.push(`lampu = ${multi('sphere(0.09,segs=10)', deret(4, 19, 4).map(z => [0, RI - .25, z + 2.2]))} | ${MERAHL}`);
  // kerah atas + rel tutup + tutup geser (r_tutup) + palka + ventilasi + 2 tiang sensor
  L.push(`kerah = cyl(${RO + .5},1.0,segs=64) | cut(cyl(${RI},2,segs=48)) | cut(box(9,4.2,3) | move(0,-2.1,0)) | move(0,0,${HT + .5}) | ${BETON}`);
  L.push(`rel_tutup = ${multi('box(0.2,10,0.2)', [[-2.7, 4.2, HT + 1.1], [2.7, 4.2, HT + 1.1]])} | add(${multi('box(0.3,0.3,26.2)', [[-2.7, 9, HT - 12], [2.7, 9, HT - 12]])}) | ${BAJA}`);
  L.push(`r_tutup_pelat = cyl(${RO + .2},0.7,segs=64) | cut(box(9,4.4,2) | move(0,-2.2,0)) | move(0,0,${HT + 1.55}) | ${HIJAU}`);
  L.push(`r_tutup_rusuk = ${multi('box(0.2,3.0,0.14)', deret(-2.4, 2.4, 5).map(x => [x, 1.6, HT + 1.96]))} | add(${multi('cyl(0.2,0.14,segs=12,axis=x)', [[-2.7, .6, HT + 1.25], [2.7, .6, HT + 1.25], [-2.7, 2.6, HT + 1.25], [2.7, 2.6, HT + 1.25]])}) | ${BAJA}`);
  L.push(`sensor = ${gabung([-1, 1].map(s => `cyl(0.06,5,segs=8) | move(${s * 3.2},0.5,${HT + 3.5})`))} | add(${multi('cyl(0.35,0.12,segs=16)', [[-3.2, .5, HT + 6], [3.2, .5, HT + 6]])}) | add(${multi('cyl(0.02,1.2,segs=6)', [[-3.2, .5, HT + 6.6], [3.2, .5, HT + 6.6]])}) | ${ZINC}`);
  L.push(`ventilasi = ${multi('cyl(0.25,0.9,segs=14)', [[-1.5, 3.2, HT + 1.45], [1.5, 3.2, HT + 1.45]])} | add(${multi('cone(0.4,0.1,0.3,segs=14)', [[-1.5, 3.2, HT + 2.0], [1.5, 3.2, HT + 2.0]])}) | ${BAJA}`);
  return L;
}

export const ROKET = { 'roket-v2': roketV2, 'roket-saturnus': roketSaturnus, 'roket-komando': roketKomando, 'silo-roket': siloRoket };
if (import.meta.url === `file://${process.argv[1]}`) {
  fs.mkdirSync(OUT, { recursive: true }); const only = process.argv.slice(2);
  for (const [k, fn] of Object.entries(ROKET)) if (!only.length || only.includes(k))
    fs.writeFileSync(`${OUT}/${k}.forma`, `# Kit roket YT-Perang — "${k}" (dibuat oleh tools/forma/kit-roket.mjs; edit generatornya, bukan file ini)\n# forma: no-strict\n` + fn().join('\n') + '\n');
  console.log('✔', Object.keys(ROKET).length, 'aset →', OUT);
}
