// Kit armada generik (Sculta/Forma), ukuran 1:1 (meter), depan = -y, z = atas, TANPA lambang/bendera/huruf/nomor.
//   kapal-perang-1896 (035): kapal penjelajah uap generik akhir abad 19, P 92 × L 13 m, geladak z = 7,5, sarat 5 m (engine menurunkan 5 m).
//     Lambung hitam, bangunan putih, cerobong + tiang kuning gading. Part r_meriam1 (haluan) / r_meriam2 (buritan) → putar sumbu y engine (ARMADA_OPSI).
//   kapal-selam-whiskey (034): kapal selam diesel generik 50-an, P 76 × L 6,3 m, garis air z = 4,5. Part r_prop1 / r_prop2 (putar sumbu z engine).
//   jet-ekor-t (037): jet penumpang 2 mesin belakang berekor T generik 70-an, P 36,4 m, bentang 28,5 m. Roda = part r_roda*, kaki = r_kaki.
//   tangga-pesawat (037): tangga penumpang beroda, bordes 2,3 m (pas pintu jet-ekor-t), bordes di sisi -y.
//   motor-mini (033/034): motor mini generik P 1,3 m. Part r_rodad / r_rodab (putar sumbu x), r_setang (belok).
// Pakai: node tools/forma/kit-armada.mjs [kunci…] → assets/forma/src/<kunci>.forma, lalu FORMA=… node tools/forma-build.mjs <kunci>
import fs from 'node:fs';
import { f, M, hex, pts2, multi, cr } from './kit-kendaraan.mjs';
import { lambung, tepi, polyTube, pagar, tangga, sekoci, smooth } from './kit-laut.mjs';
import { badan, sayap, sirip, supEl, kulit, cincin, tempel, bingkai, roda } from './kit-udara.mjs';
const OUT = 'assets/forma/src';
const PT = (x, y, z) => `(${f(x)},${f(y)},${f(z)})`;
const deret = (a, b, n) => Array.from({length: n}, (_, i) => n > 1 ? a + (b - a) * i / (n - 1) : (a + b) / 2);
const tb = (a, b, r) => `tube([${PT(...a)},${PT(...b)}], r=${f(r)})`;
const gabung = a => a.reduce((x, y) => `${x} | add(${y})`);
const sisi = fn => gabung([-1, 1].map(fn));
const HITAM = M('black', [.02, .02, .023], .55, .1), BAN = M('rubber', [.03, .03, .03], .85), KACA = M('glass', [.1, .13, .16], .05, .3);
const LAMPU = c => M('skyglass', c, .2), MERAH = LAMPU([.9, .08, .05]), HIJAU = LAMPU([.1, .8, .2]), TERANG = LAMPU([.95, .95, .85]);

/* ---------- KAPAL PERANG UAP 1896 ---------- */
function kapalPerang() {
  const L = [], D = 7.5, T = 5;
  const LAMB = M('black', [.03, .03, .033], .5, .15), BAWAH = M('paint', hex('#7a3226'), .7), PUTIH = M('plaster', [.82, .82, .78], .6), GADING = M('paint', hex('#c9a45c'), .55, .1),
    KAYU = M('planks', hex('#b89b6c'), .85), BAJA = M('iron', [.12, .125, .13], .45, .6), KUNING = M('brass', hex('#b08a3a'), .35, .8), KANVAS = M('canvas', hex('#cfc8b0'), .95), KAYUG = M('wood', hex('#6b4526'), .7);
  const H = lambung(L, {LP: 92, B: 13, D, T, e: .34, rake: -2.2, g0: .5, zb: 2.6, tr: .5, flare: 0, sheer: y => .9 * smooth(-22, -46, y) + .3 * smooth(30, 46, y), dk: .15, bt: .22, segs: 72},
    {bottom: BAWAH, boot: BAWAH, hull: LAMB, deck: KAYU});
  // garis putih + rel gosok + pagar tepi
  [-1, 1].forEach((s, i) => { L.push(`garis${i} = ${polyTube(tepi(H, -45.2, 45.6, y => H.dz(y) - .55, .02, 40, s), .09)} | ${PUTIH}`);
    const pp = tepi(H, -43, 44.5, y => H.dz(y), -.25, 24, s);
    L.push(`pagar${i} = ${gabung(pp.slice(1).map((p, k) => pagar(pp[k], p, 1.05, 2, .028)))} | ${BAJA}`); });
  // jendela bulat 2 baris + lubang jangkar + jangkar
  const lub = (z, n, y0, y1) => [-1, 1].flatMap(s => deret(y0, y1, n).map(y => [s * (H.hb(y, z) + .01), y, z]));
  L.push(`jendela = ${multi('cyl(0.2,0.1,segs=14,axis=x)', lub(D - 1.5, 26, -34, 38))} | ${KUNING}`);
  L.push(`jendela_kaca = ${multi('cyl(0.13,0.14,segs=12,axis=x)', lub(D - 1.5, 26, -34, 38))} | ${KACA}`);
  [-1, 1].forEach((s, i) => { const y = -40.5, z = D - .4, x = s * (H.hb(y, z) + .05);
    L.push(`jangkar${i} = cyl(0.32,0.2,segs=14,axis=x) | move${PT(x, y, z + .4)} | add(${tb([x + s * .12, y, z + .3], [x + s * .12, y + .2, z - 1.9], .09)}) | add(${tb([x + s * .12, y - .9, z - 1.5], [x + s * .12, y + .2, z - 1.95], .08)}) | add(${tb([x + s * .12, y + 1.2, z - 1.5], [x + s * .12, y + .2, z - 1.95], .08)}) | ${BAJA}`); });
  L.push(`ram = cone(0.5,0.1,1.6,segs=12) | rot(90,0,0) | move(0,-48.4,${f(T - 1.2)}) | ${BAWAH}`);
  // rumah geladak tengah (kasemat) + geladak sekoci + anjungan
  L.push(`rumah = box(8.6,44,2.5) | bevel(vertical,1.2) | move(0,0,${f(D + 1.25)}) | ${PUTIH}`);
  L.push(`rumah_atap = box(10.4,45,0.16) | bevel(vertical,1.4) | move(0,0,${f(D + 2.58)}) | ${KAYU}`);
  L.push(`rumah_pintu = ${multi('box(0.08,0.8,1.9)', [-1, 1].flatMap(s => deret(-18, 18, 7).map(y => [s * 4.31, y, D + 1.0])))} | ${KAYUG}`);
  L.push(`rumah_jendela = ${multi('cyl(0.2,0.1,segs=12,axis=x)', [-1, 1].flatMap(s => deret(-20.5, 20.5, 14).map(y => [s * 4.31, y, D + 1.7])))} | ${KUNING}`);
  const ZB = D + 2.66;
  [-1, 1].forEach((s, i) => L.push(`rumah_pagar${i} = ${pagar([s * 5, -21.5, ZB], [s * 5, 21.5, ZB], 1.0, 2.2, .025)} | ${BAJA}`));
  L.push(`anjungan = box(5.2,4.6,2.3) | bevel(vertical,0.4) | move(0,-17,${f(ZB + 1.15)}) | ${PUTIH}`);
  L.push(`anjungan_sayap = box(13,2.2,0.14) | move(0,-17.8,${f(ZB + 2.37)}) | add(box(6,5.4,0.14) | move(0,-17,${f(ZB + 2.37)})) | ${KAYU}`);
  L.push(`anjungan_tiang = ${multi('cyl(0.07,2.3,segs=8)', [[-6.2, -17.8, ZB + 1.15], [6.2, -17.8, ZB + 1.15], [-6.2, -18.7, ZB + 1.15], [6.2, -18.7, ZB + 1.15]])} | ${BAJA}`);
  L.push(`anjungan_pagar = ${pagar([-6.4, -18.85, ZB + 2.44], [6.4, -18.85, ZB + 2.44], 1.0, 1.4, .025)} | add(${pagar([-6.4, -16.75, ZB + 2.44], [-3, -16.75, ZB + 2.44], 1.0, 1.4, .025)}) | add(${pagar([3, -16.75, ZB + 2.44], [6.4, -16.75, ZB + 2.44], 1.0, 1.4, .025)}) | ${BAJA}`);
  L.push(`anjungan_kanvas = box(12.6,0.05,0.8) | move(0,-18.9,${f(ZB + 2.9)}) | ${KANVAS}`);
  L.push(`kemudi_rumah = box(3,2.6,2.2) | bevel(vertical,0.5) | move(0,-17,${f(ZB + 3.54)}) | ${KAYUG}`);
  L.push(`kemudi_kaca = ${multi('box(0.5,0.08,0.7)', deret(-1, 1, 4).map(x => [x, -18.31, ZB + 3.8]))} | add(${multi('box(0.08,0.5,0.7)', [-1, 1].flatMap(s => [-17.5, -16.6].map(y => [s * 1.51, y, ZB + 3.8])))}) | ${KACA}`);
  L.push(`kemudi_atap = box(3.5,3.1,0.12) | bevel(vertical,0.6) | move(0,-17,${f(ZB + 4.7)}) | ${KANVAS}`);
  L.push(`sorot = ${multi('cyl(0.42,0.5,segs=18,axis=y)', [[-5.6, -18.2, ZB + 3.6], [5.6, -18.2, ZB + 3.6]])} | add(${multi('cyl(0.07,1.0,segs=8)', [[-5.6, -18.2, ZB + 2.9], [5.6, -18.2, ZB + 2.9]])}) | ${BAJA}`);
  L.push(`sorot_lensa = ${multi('cyl(0.36,0.06,segs=18,axis=y)', [[-5.6, -18.47, ZB + 3.6], [5.6, -18.47, ZB + 3.6]])} | ${LAMPU([.3, .35, .42])}`);
  // 2 cerobong (pita hitam di puncak, 2 gelang, pipa uap) + 8 ventilator berkepala corong
  [-7, 5].forEach((y, i) => { L.push(`cerobong${i} = cyl(1.45,10.5,segs=40) | scale(1,1.15,1) | move(0,${y},${f(ZB + 5.25)}) | ${GADING}`);
    L.push(`cerobong_pita${i} = cyl(1.47,1.5,segs=40) | scale(1,1.15,1) | move(0,${y},${f(ZB + 9.9)}) | ${LAMB}`);
    L.push(`cerobong_gelang${i} = ${multi('torus(1.47,0.06,segs=40) | scale(1,1.15,1)', [[0, y, ZB + 3], [0, y, ZB + 6.2], [0, y, ZB + 10.6]])} | ${BAJA}`);
    L.push(`cerobong_dasar${i} = cyl(1.9,0.7,segs=32) | scale(1,1.15,1) | move(0,${y},${f(ZB + .35)}) | ${PUTIH}`);
    L.push(`cerobong_pipa${i} = cyl(0.14,10.2,segs=10) | move(0,${f(y + 1.85)},${f(ZB + 5.3)}) | ${BAJA}`);
    L.push(`cerobong_lubang${i} = cyl(1.3,0.06,segs=32) | scale(1,1.15,1) | move(0,${y},${f(ZB + 10.5)}) | ${HITAM}`); });
  const vent = [[-2.6, -12], [2.6, -12], [-2.9, -2], [2.9, -2], [-2.9, 10.5], [2.9, 10.5], [-2.4, 16], [2.4, 16]];
  L.push(`ventilator = ${multi('cyl(0.42,3.4,segs=16)', vent.map(([x, y]) => [x, y, ZB + 1.7]))} | add(${multi('sphere(0.72,segs=18) | cut(box(2,1,2) | move(0,-0.75,0))', vent.map(([x, y]) => [x, y, ZB + 3.6]))}) | ${GADING}`);
  L.push(`ventilator_mulut = ${multi('cyl(0.62,0.04,segs=18,axis=y)', vent.map(([x, y]) => [x, y - .24, ZB + 3.6]))} | ${MERAH.replace('skyglass', 'paint')}`);
  // 2 tiang: puncak tempur, andang, tali-temali (laberang, tali haluan/buritan)
  [[-25, H.dz(-25), 30], [24, D, 28]].forEach(([y, z0, hh], i) => { const zt = z0 + hh;
    L.push(`tiang${i} = cone(0.34,0.16,${hh},segs=16) | move(0,${y},${f(z0 + hh / 2)}) | ${GADING}`);
    L.push(`tiang_puncak${i} = cyl(1.5,0.14,segs=24) | move(0,${y},${f(z0 + 13)}) | add(pipe(1.5,1.44,1.0,segs=24) | move(0,${y},${f(z0 + 13.5)})) | ${PUTIH}`);
    L.push(`tiang_andang${i} = ${tb([-6.5, y, z0 + 19], [6.5, y, z0 + 19], .1)} | add(${tb([-3.6, y, z0 + 24.5], [3.6, y, z0 + 24.5], .07)}) | ${GADING}`);
    L.push(`tiang_tali${i} = ${gabung([-1, 1].flatMap(s => [-1.6, 0, 1.6].map(dy => tb([s * .2, y, z0 + 12.9], [s * H.hb(y + dy, z0) * .97, y + dy + 1.2, z0 + .2], .035))))} | add(${gabung([-1, 1].map(s => tb([s * .1, y, z0 + 24.3], [s * 1.5, y, z0 + 13.2], .025)))}) | ${BAJA}`);
    L.push(`tiang_puncak_lampu${i} = sphere(0.1,segs=10) | move(0,${f(y - .3)},${f(z0 + 16)}) | ${TERANG}`);
    L.push(`tiang_kepala${i} = sphere(0.2,segs=12) | move(0,${y},${f(zt)}) | ${KUNING}`); });
  L.push(`tali_panjang = ${tb([0, -45.5, H.dz(-45.5) + .2], [0, -25, H.dz(-25) + 24.4], .03)} | add(${tb([0, -25, H.dz(-25) + 29.6], [0, 24, D + 27.6], .025)}) | add(${tb([0, 24, D + 24.4], [0, 45.5, H.dz(45.5) + .2], .03)}) | add(${tb([0, -25, H.dz(-25) + 19], [0, -8, ZB + 10.2], .025)}) | ${BAJA}`);
  L.push(`gaf = ${tb([0, 24.2, D + 15], [0, 30.5, D + 19], .08)} | ${GADING}`);
  L.push(`tiang_bendera = cyl(0.06,5,segs=8) | rot(-12,0,0) | move(0,46.3,${f(H.dz(46) + 2.4)}) | add(cyl(0.05,3.2,segs=8) | rot(10,0,0) | move(0,-45.9,${f(H.dz(-45.5) + 1.6)})) | ${GADING}`);
  // meriam utama haluan + buritan: tumpuan (diam) + perisai + laras = part r_meriam1 / r_meriam2
  [[-33, -1, 1], [34, 1, 2]].forEach(([y, a, n]) => { const z = H.dz(y);
    L.push(`meriam_tumpu${n} = cyl(1.9,0.5,segs=28) | move(0,${y},${f(z + .25)}) | add(cyl(0.9,0.9,segs=20) | move(0,${y},${f(z + .95)})) | ${BAJA}`);
    L.push(`r_meriam${n}_perisai = pipe(2.0,1.9,2.1,segs=36) | cut(box(5,3,3) | move(0,${f(-a * 1.7)},0)) | move(0,${y},${f(z + 1.9)}) | add(cyl(1.95,0.1,segs=36) | cut(box(5,3,3) | move(0,${f(-a * 1.7)},0)) | move(0,${y},${f(z + 2.95)})) | ${PUTIH}`);
    L.push(`r_meriam${n}_laras = cone(0.42,0.24,8.5,segs=20) | rot(${a < 0 ? 90 : -90},0,0) | move(0,${f(y + a * 4.6)},${f(z + 2.0)}) | add(cyl(0.5,2.2,segs=20,axis=y) | move(0,${f(y + a * .2)},${f(z + 2.0)})) | add(torus(0.3,0.06,segs=16) | rot(90,0,0) | move(0,${f(y + a * 8.8)},${f(z + 2.0)})) | ${BAJA}`);
    L.push(`r_meriam${n}_mulut = cyl(0.14,0.06,segs=12,axis=y) | move(0,${f(y + a * 8.86)},${f(z + 2.0)}) | ${HITAM}`); });
  // 5 meriam samping per sisi (perisai + laras keluar) + 4 meriam kecil di anjungan/buritan
  const ms = deret(-14, 16, 5);
  L.push(`meriam_samping = ${gabung([-1, 1].flatMap(s => ms.map(y => `${tb([s * 4.6, y, D + 1.35], [s * 8.6, y, D + 1.45], .17)} | add(cyl(0.26,1.4,segs=14,axis=x) | move(${f(s * 5.2)},${y},${f(D + 1.35)}))`)))} | ${BAJA}`);
  L.push(`meriam_samping_perisai = ${gabung([-1, 1].flatMap(s => ms.map(y => `box(0.14,2.4,1.7) | move(${f(s * 5.6)},${y},${f(D + 1.25)}) | add(box(1.0,2.4,0.12) | move(${f(s * 5.1)},${y},${f(D + 2.1)}))`)))} | ${PUTIH}`);
  const mk = [[-5.2, -19.6, ZB + 2.44], [5.2, -19.6, ZB + 2.44], [-3.6, 20, ZB], [3.6, 20, ZB], [-3.2, 40, H.dz(40)], [3.2, 40, H.dz(40)]];
  L.push(`meriam_kecil = ${gabung(mk.map(([x, y, z]) => `cone(0.22,0.1,1.0,segs=12) | move${PT(x, y, z + .5)} | add(${tb([x, y, z + 1.15], [x + Math.sign(x) * 1.5, y - .3, z + 1.3], .055)}) | add(box(0.3,0.5,0.26) | move${PT(x, y, z + 1.15)})`))} | ${BAJA}`);
  // 6 sekoci di geladak sekoci + palka, jendela atap, kapstan, bolder, rantai jangkar
  sekoci(L, 'sekoci', [[-4.3, -9, ZB + 1.6], [4.3, -9, ZB + 1.6], [-4.3, 0, ZB + 1.6], [4.3, 0, ZB + 1.6], [-4.3, 12, ZB + 1.6], [4.3, 12, ZB + 1.6]], PUTIH, KANVAS, BAJA, 7.5, 2.2);
  L.push(`sekoci_ganjal = ${multi('box(2.0,0.3,0.9)', [-9, 0, 12].flatMap(y => [-1, 1].flatMap(s => [[s * 4.3, y - 2, ZB + .5], [s * 4.3, y + 2, ZB + .5]])))} | ${KAYUG}`);
  L.push(`palka = ${multi('box(2.6,3,0.5) | bevel(vertical,0.2)', [[0, -38, H.dz(-38) + .25], [0, 29, D + .25], [0, 40.5, H.dz(40.5) + .25]])} | add(${multi('box(1.8,2.6,0.7)', [[0, 18.5, ZB + .35], [0, -1, ZB + .35]])}) | ${KAYUG}`);
  L.push(`palka_kaca = ${multi('box(1.5,2.2,0.08) | rot(0,24,0)', [[-.45, 18.5, ZB + .78], [-.45, -1, ZB + .78]])} | add(${multi('box(1.5,2.2,0.08) | rot(0,-24,0)', [[.45, 18.5, ZB + .78], [.45, -1, ZB + .78]])}) | ${KACA}`);
  L.push(`kapstan = cone(0.6,0.4,0.9,segs=18) | move(0,-41.5,${f(H.dz(-41.5) + .45)}) | add(cyl(0.7,0.14,segs=18) | move(0,-41.5,${f(H.dz(-41.5) + .97)})) | add(${gabung([-1, 1].map(s => tb([0, -41.5, H.dz(-41.5) + .1], [s * (H.hb(-40.5, D) - .2), -40.5, H.dz(-40.5) + .15], .09)))}) | ${BAJA}`);
  L.push(`bolder = ${multi('cyl(0.16,0.5,segs=10)', [-36, -30, 28, 37, 43].flatMap(y => [-1, 1].flatMap(s => [[s * (H.hb(y, D) - .7), y - .35, H.dz(y) + .25], [s * (H.hb(y, D) - .7), y + .35, H.dz(y) + .25]])))} | ${BAJA}`);
  L.push(`tangga_naik = ${tangga(0, -14.6, D, ZB, .9, 'x', .035, .32)} | add(${tangga(0, 22.55, D, ZB, .9, 'x', .035, .32)}) | add(${tangga(0, -24.6, H.dz(-25) + .3, H.dz(-25) + 13, .5, 'x', .025, .4)}) | add(${tangga(0, 24.4, D + .3, D + 13, .5, 'x', .025, .4)}) | ${BAJA}`);
  L.push(`lampu_sisi = sphere(0.12,segs=10) | move(-6.5,-17.8,${f(ZB + 2.0)}) | ${MERAH}`);
  L.push(`lampu_sisi2 = sphere(0.12,segs=10) | move(6.5,-17.8,${f(ZB + 2.0)}) | ${HIJAU}`);
  // galeri buritan + kemudi + 2 baling-baling
  L.push(`galeri = ${polyTube([...tepi(H, 40, 46, () => D - 2.2, .45, 6, 1), ...tepi(H, 40, 46, () => D - 2.2, .45, 6, -1).reverse()], .07)} | add(${polyTube([...tepi(H, 40, 46, () => D - 1.3, .45, 6, 1), ...tepi(H, 40, 46, () => D - 1.3, .45, 6, -1).reverse()], .04)}) | ${KUNING}`);
  L.push(`kemudi = ${sirip([[42, .3], [46.2, .3], [46.2, T - .4], [43.2, T - .2]], .3)} | ${BAWAH}`);
  L.push(`baling = ${gabung([-1, 1].map(s => `cyl(0.16,7,segs=10,axis=y) | move(${s * 2.6},39,1.6) | add(box(2.4,0.1,0.6) | rot(0,0,25) | radial(3, r=0, axis=y) | move(${s * 2.6},42.3,1.6))`))} | ${KUNING}`);
  return L;
}

/* ---------- KAPAL SELAM DIESEL 50-AN ---------- */
function kapalSelam() {
  const L = [], ABU = M('paint', [.075, .085, .09], .55, .25), BAWAH = M('paint', hex('#5a2620'), .7), GELAP = M('black', [.015, .016, .018], .6), BAJA = M('iron', [.12, .125, .13], .45, .6),
    KUNING = M('brass', hex('#a8842f'), .35, .8), DEK = M('planks', [.1, .1, .095], .9), ZINC = M('zinc', [.3, .32, .33], .45, .5);
  const st = [[-38, .12, 1.7, 4.4], [-36.6, .8, 2.5, 3.8], [-33, 1.9, 2.95, 3.35], [-27, 2.75, 3.1, 3.2], [-16, 3.15, 3.15, 3.15], [10, 3.15, 3.15, 3.15], [22, 2.7, 2.8, 3.25], [30, 1.75, 1.95, 3.45], [35, .85, 1.0, 3.6], [38, .12, .25, 3.7]];
  L.push(`_H = ${badan(st, 64)}`);
  L.push(`lambung = _H | cut(box(8,80,4) | move(0,0,1.5)) | ${ABU}`);
  L.push(`lambung_bawah = _H | intersect(box(8,80,4) | move(0,0,1.5)) | ${BAWAH}`);
  // selubung geladak (casing) + lubang limber + papan jalan
  const cs = [[-37.6, .15, .5, 6.1, 4], [-34, .9, .6, 6.15, 4], [-26, 1.5, .62, 6.2, 4], [-8, 1.7, .62, 6.2, 4], [16, 1.6, .62, 6.2, 4], [28, 1.0, .5, 5.75, 4], [35, .35, .3, 4.9, 4]];
  L.push(`selubung = ${badan(cs, 40)} | ${ABU}`);
  L.push(`limber = ${tempel(cs, deret(-33, 30, 46).map(y => [0, y, 6.02 - .45 * smooth(18, 34, y), 5, .55, .16]), .012, .08)} | ${GELAP}`);
  L.push(`limber2 = ${tempel(st, deret(-28, 20, 30).map(y => [0, y, 5.2, 8, .9, .12]), .012, .08)} | ${GELAP}`);
  L.push(`jalan = box(1.5,56,0.05) | move(0,-5,6.83) | ${DEK}`);
  L.push(`sambungan = ${cincin(st, [-30, -24, -18, -12, -6, 0, 6, 12, 18, 24, 29], .05)} | ${ZINC}`);
  // layar (sail) + kaca anjungan + tiang-tiang
  const plan = supEl(.95, 4.4, 0, 2.5, 40).map(([x, y]) => [x, y - 4]);
  L.push(`layar = extrude2d(${pts2(plan)}, z0=6.7, z1=11.1) | ${ABU}`);
  L.push(`layar_pijak = extrude2d(${pts2(plan.map(([x, y]) => [x * 1.25, (y + 4) * 1.04 - 4]))}, z0=6.7, z1=7.0) | ${ABU}`);
  L.push(`layar_kokpit = box(1.1,2.4,0.3) | move(0,-6,11.0) | ${GELAP}`);
  L.push(`layar_kaca = ${gabung([-1, 1].flatMap(s => [-.4, .2].map((d, k) => `box(0.12,0.4,0.34) | move(${f(s * (.52 + k * .22))},${f(-7.7 + k * .55)},10.2)`)))} | add(box(0.5,0.12,0.34) | move(0,-8.33,10.2)) | ${KACA}`);
  L.push(`layar_pagar = ${pagar([-.6, -7, 11.1], [-.6, -4.8, 11.1], .7, 1.1, .02)} | add(${pagar([.6, -7, 11.1], [.6, -4.8, 11.1], .7, 1.1, .02)}) | ${BAJA}`);
  L.push(`layar_tangga = ${tangga(.9, -2.5, 6.9, 11.0, .4, 'y', .02, .35)} | ${BAJA}`);
  L.push(`tiang = cyl(0.11,4.2,segs=12) | move(0,-5.0,13.1) | add(cyl(0.09,3.4,segs=12) | move(0,-4.2,12.7)) | add(cyl(0.3,2.6,segs=16) | scale(1,1.7,1) | move(0,-2.4,12.3)) | add(cyl(0.07,2.2,segs=10) | move(0,-1.2,12.1)) | ${ZINC}`);
  L.push(`tiang_kepala = box(0.24,0.3,0.34) | move(0,-5.0,15.3) | add(box(1.3,0.1,0.34) | move(0,-1.2,13.3)) | add(cyl(0.34,0.5,segs=14) | scale(1,1.7,1) | move(0,-2.4,13.7)) | ${GELAP}`);
  L.push(`cambuk = ${tb([.5, -1.4, 11.1], [.8, -.6, 15.5], .015)} | ${GELAP}`);
  // sirip haluan + sirip buritan + kemudi + pelindung
  L.push(`sirip_haluan = ${sayap([[-4.7, 1.2, -32.2, 4.9, .14], [-2.2, 1.9, -32.6, 4.9, .14], [2.2, 1.9, -32.6, 4.9, .14], [4.7, 1.2, -32.2, 4.9, .14]], 20)} | ${ABU}`);
  L.push(`sirip_buritan = ${sayap([[-3.9, 1.5, 33.3, 3.6, .12], [-1, 2.8, 32.4, 3.6, .12], [1, 2.8, 32.4, 3.6, .12], [3.9, 1.5, 33.3, 3.6, .12]], 20)} | ${BAWAH}`);
  L.push(`kemudi = ${sirip([[34.6, .6], [37.4, .4], [37.6, 3.3], [35.2, 3.3]], .16)} | add(${sirip([[35.2, 3.9], [37.6, 3.9], [37.2, 5.6], [35.9, 5.6]], .14)}) | ${BAWAH}`);
  [-1, 1].forEach((s, i) => { const x = s * 1.75, n = i + 1;
    L.push(`poros${i} = ${tb([s * 1.3, 27, 2.5], [x, 34, 2.2], .13)} | add(${tb([x, 32.6, 2.2], [s * .7, 32.6, 3.3], .09)}) | add(${tb([x, 32.6, 2.2], [s * 2.6, 32.6, 3.5], .09)}) | ${BAWAH}`);
    L.push(`r_prop${n}_naf = cone(0.26,0.06,0.9,segs=14) | rot(-90,0,0) | move(${x},34.4,2.2) | ${KUNING}`);
    L.push(`r_prop${n}_bilah = box(0.12,0.5,0.95) | rot(0,0,35) | move(0,0,0.55) | radial(4, r=0, axis=y) | move(${x},34.25,2.2) | ${KUNING}`); });
  // tabung torpedo (4 haluan + 2 buritan), kubah sonar, palka, bolder, tali pengaman, pelampung penolong, lampu
  L.push(`tabung = ${tempel(st, [-1, 1].flatMap(s => [2.6, 4.2].map(z => [s * 1.2, -35.2, z, 1.6, 1.5, .95])).concat([-1, 1].map(s => [s * .8, 34.4, 3.9, 1.2, 1.4, .7])), .015, .08)} | ${GELAP}`);
  L.push(`sonar = sphere(1,segs=20) | scale(0.6,1.5,0.45) | move(0,-33.5,6.85) | ${GELAP}`);
  L.push(`palka = ${multi('cyl(0.42,0.16,segs=18)', [[0, -22, 6.88], [0, 14, 6.88], [0, 25, 6.5]])} | add(${multi('torus(0.3,0.03,segs=14)', [[0, -22, 6.98], [0, 14, 6.98], [0, 25, 6.6]])}) | ${BAJA}`);
  L.push(`bolder = ${multi('cyl(0.09,0.3,segs=8)', [-30, -14, 8, 22].flatMap(y => [[-1.0, y, 6.95], [1.0, y, 6.95], [-1.0, y + .5, 6.95], [1.0, y + .5, 6.95]]))} | ${BAJA}`);
  L.push(`tali = ${polyTube([[0, -37.4, 6.7], [0, -34, 7.9], [0, -8.4, 10.9]], .02)} | add(${polyTube([[0, .4, 10.9], [0, 27, 7.6], [0, 34.5, 5.3]], .02)}) | add(${gabung([-1, 1].map(s => polyTube(deret(-30, 26, 12).map(y => [s * 1.25, y, 7.35 - .5 * smooth(18, 30, y)]), .018)))}) | add(${multi('cyl(0.02,0.55,segs=6)', [-1, 1].flatMap(s => deret(-30, 26, 12).map(y => [s * 1.25, y, 7.08 - .5 * smooth(18, 30, y)])))}) | ${BAJA}`);
  L.push(`pelampung = cyl(0.5,0.2,segs=18) | move(0,-28,6.9) | add(cyl(0.5,0.2,segs=18) | move(0,20,6.85)) | ${M('paint', hex('#b7472a'), .6)}`);
  L.push(`lampu_l = sphere(0.07,segs=8) | move(-0.98,-5,10.6) | ${MERAH}`);
  L.push(`lampu_r = sphere(0.07,segs=8) | move(0.98,-5,10.6) | ${HIJAU}`);
  L.push(`jangkar = ${tempel(st, [[2.2, -30.5, 3.9, 2, 1.6, 1.3]], .02, .08)} | ${BAJA}`);
  return L;
}

/* ---------- JET PENUMPANG EKOR-T ---------- */
function jetEkorT() {
  const L = [], PUTIH = M('paint', [.84, .84, .82], .4, .15), PERUT = M('zinc', hex('#9aa0a3'), .4, .5), BIRU = M('paint', hex('#28507a'), .5, .15), GELAP = M('black', [.03, .03, .035], .5),
    SEAM = M('trim', hex('#8b9093'), .5, .3), VELG = M('zinc', hex('#8e9295'), .45, .5), TRIM = M('trim', hex('#55595c'), .5, .3);
  const st = [[-18.2, .05, .05, 2.45], [-17.7, .62, .6, 2.55], [-16.6, 1.22, 1.25, 2.75], [-14.8, 1.6, 1.62, 2.88], [-12.5, 1.67, 1.67, 2.9], [8.5, 1.67, 1.67, 2.9], [12, 1.5, 1.5, 3.08], [15, 1.05, 1.08, 3.45], [17.4, .5, .58, 3.85], [18.2, .14, .2, 4.0]];
  L.push(`_F = ${badan(st, 64)}`);
  L.push(`badan = _F | cut(box(5,40,3) | move(0,0,0.95)) | ${PUTIH}`);
  L.push(`perut = _F | intersect(box(5,40,3) | move(0,0,0.95)) | ${PERUT}`);
  L.push(`garis = ${tempel(st, [[0, -1.2, 3.42, 5, 31, .62]], .008, .05)} | ${BIRU}`);
  L.push(`jendela = ${tempel(st, deret(-12.6, 7.4, 27).map(y => [0, y, 3.46, 5, .26, .34]), .016, .06)} | ${GELAP}`);
  L.push(`kaca_depan = ${tempel(st, [[0, -16.45, 3.55, 3.2, 1.0, .6]], .014, .06)} | ${KACA}`);
  L.push(`kaca_bilah = ${tempel(st, [-.95, -.38, .38, .95].map(x => [x, -16.45, 3.55, .07, 1.1, .66]), .022, .06)} | ${SEAM}`);
  L.push(`hidung = _F | intersect(box(3,1.5,3) | move(0,-18.05,2.5)) | scale(1.004,1,1.004) | ${GELAP}`);
  L.push(`sambungan = ${cincin(st, [-15.6, -12, -8, -4, 0, 4, 8, 11.5, 14.5], .03)} | ${SEAM}`);
  L.push(`pintu_depan = ${bingkai(st, [-1.5, -13.9, 3.2, 1.2, .9, 1.85], .05)} | ${SEAM}`);
  L.push(`pintu_servis = ${bingkai(st, [1.5, -13.7, 3.1, 1.2, .7, 1.4], .05)} | ${SEAM}`);
  L.push(`pintu_darurat = ${bingkai(st, [-1.5, -1.5, 3.45, 1.2, .55, .95], .04)} | add(${bingkai(st, [1.5, -1.5, 3.45, 1.2, .55, .95], .04)}) | ${SEAM}`);
  L.push(`bagasi = ${bingkai(st, [1.5, -9, 1.75, 1.4, 1.3, .9], .04)} | add(${bingkai(st, [1.5, 5.5, 1.75, 1.4, 1.3, .9], .04)}) | ${SEAM}`);
  // sayap rendah menyapu 24°, dihedral 3°
  const sw = Math.tan(24 * Math.PI / 180), dh = Math.tan(3 * Math.PI / 180);
  const ws = [0, 1.6, 4.5, 8, 11.5, 14.25].map(x => [x, 5.6 - 4.0 * Math.pow(x / 14.25, .8), -4.2 + x * sw, 1.75 + x * dh, .115]);
  L.push(`sayap = ${sayap(ws.slice().reverse().map(([x, ...r]) => [-x, ...r]).concat(ws.slice(1)), 56)} | ${PERUT}`);
  L.push(`sayap_akar = sphere(1,segs=20) | scale(1.75,4.2,0.75) | move(0,-1.2,1.75) | ${PERUT}`);
  const ft = [3.5, 6.5, 9.5].flatMap(xa => { const c = 5.6 - 4.0 * Math.pow(xa / 14.25, .8); return [-1, 1].map(s => [s * xa, -4.2 + xa * sw + c - .3, 1.62 + xa * dh]); });
  L.push(`rel_flap = ${multi('sphere(1,segs=12) | scale(0.13,1.1,0.18)', ft)} | ${PERUT}`);
  L.push(`sayap_pagar = ${multi('box(0.05,1.6,0.3)', [[-6.2, -.5, 2.25], [6.2, -.5, 2.25]])} | ${PERUT}`);
  // 2 mesin di badan belakang + pilon
  [-1, 1].forEach((s, i) => { const x = s * 2.62, z = 3.55;
    L.push(`mesin${i} = ${badan([[6.4, .6, .6, z], [6.8, .8, .8, z], [9.5, .82, .82, z], [11.4, .68, .68, z], [12.0, .5, .5, z]], 36)} | move(${x},0,0) | ${PERUT}`);
    L.push(`mesin_bibir${i} = torus(0.6,0.09,segs=28) | rot(90,0,0) | move(${x},6.42,${z}) | ${SEAM}`);
    L.push(`mesin_mulut${i} = cyl(0.58,0.06,segs=24,axis=y) | move(${x},6.5,${z}) | ${GELAP}`);
    L.push(`mesin_kipas${i} = cone(0.2,0.02,0.4,segs=14) | rot(90,0,0) | move(${x},6.35,${z}) | ${TRIM}`);
    L.push(`mesin_buang${i} = cone(0.46,0.3,0.7,segs=20) | rot(-90,0,0) | move(${x},12.2,${z}) | ${GELAP}`);
    L.push(`pilon${i} = box(1.1,3.2,0.3) | bevel(vertical,0.1) | move(${f(s * 1.75)},9.3,${z}) | ${PUTIH}`); });
  // ekor T
  L.push(`ekor = ${sirip(cr([[9.2, 4.3], [12.6, 5.0], [16.0, 9.2], [19.6, 9.2], [19.9, 8.6], [18.2, 4.0]], 3), .34)} | ${PUTIH}`);
  L.push(`ekor_pita = ${sirip([[14.2, 7.0], [18.9, 7.0], [19.3, 8.1], [15.1, 8.1]], .36)} | ${BIRU}`);
  L.push(`ekor_kemudi = ${sirip([[17.6, 4.4], [17.75, 4.4], [19.0, 8.9], [18.85, 8.9]], .37)} | ${SEAM}`);
  const ts = [0, 1.5, 3.6, 5.6].map(x => [x, 3.5 - 2.0 * x / 5.6, 16.0 + x * Math.tan(30 * Math.PI / 180), 9.25, .1]);
  L.push(`ekor_datar = ${sayap(ts.slice().reverse().map(([x, ...r]) => [-x, ...r]).concat(ts.slice(1)), 32)} | ${PUTIH}`);
  L.push(`ekor_peluru = sphere(1,segs=16) | scale(0.32,2.4,0.34) | move(0,18.0,9.3) | ${PUTIH}`);
  // roda + kaki + pintu roda
  [-.24, .24].forEach((x, i) => roda(L, 'rodad' + i, x, -15.2, .4, .4, .2, BAN, VELG));
  [-1, 1].forEach(s => [-.32, .32].forEach((dx, i) => roda(L, `roda${s > 0 ? 'r' : 'l'}${i}`, s * 2.5 + dx, 1.6, .52, .52, .3, BAN, VELG)));
  L.push(`r_kaki_strut = ${tb([0, -15.2, .4], [0, -15.1, 1.5], .08)} | add(${tb([-2.5, 1.6, .52], [-2.5, 1.5, 1.9], .12)}) | add(${tb([2.5, 1.6, .52], [2.5, 1.5, 1.9], .12)}) | add(${tb([-2.5, 1.6, .9], [-1.5, 1.2, 1.7], .05)}) | add(${tb([2.5, 1.6, .9], [1.5, 1.2, 1.7], .05)}) | add(cyl(0.05,0.8,segs=8,axis=x) | move(0,-15.2,0.4)) | add(cyl(0.07,1.0,segs=8,axis=x) | move(-2.5,1.6,0.52)) | add(cyl(0.07,1.0,segs=8,axis=x) | move(2.5,1.6,0.52)) | ${VELG}`);
  L.push(`r_kaki_pintu = ${multi('box(0.04,1.1,0.8)', [[-.42, -15.2, 1.1], [.42, -15.2, 1.1]])} | add(${multi('box(0.04,1.4,0.7) | rot(0,20,0)', [[-3.2, 1.6, 1.5]])}) | add(${multi('box(0.04,1.4,0.7) | rot(0,-20,0)', [[3.2, 1.6, 1.5]])}) | ${PERUT}`);
  L.push(`antena = ${multi('box(0.04,0.5,0.4) | rot(-20,0,0)', [[0, -10, 4.72], [0, 2, 4.72]])} | add(box(0.04,0.4,0.3) | move(0,-6,1.1)) | ${GELAP}`);
  L.push(`suar = sphere(0.1,segs=10) | move(0,-3,4.62) | add(sphere(0.1,segs=10) | move(0,3,1.2)) | ${MERAH}`);
  L.push(`lampu_l = sphere(0.09,segs=8) | move(-14.25,${f(-4.2 + 14.25 * sw + .8)},${f(1.78 + 14.25 * dh)}) | ${MERAH}`);
  L.push(`lampu_r = sphere(0.09,segs=8) | move(14.25,${f(-4.2 + 14.25 * sw + .8)},${f(1.78 + 14.25 * dh)}) | ${HIJAU}`);
  L.push(`lampu_ekor = sphere(0.09,segs=8) | move(0,20.4,9.3) | ${TERANG}`);
  return L;
}

/* ---------- TANGGA PENUMPANG BERODA ---------- */
function tanggaPesawat() {
  const L = [], PUTIH = M('paint', [.8, .8, .77], .5, .1), BIRU = M('paint', hex('#28507a'), .5, .15), BAJA = M('iron', [.14, .145, .15], .45, .6), PIJAK = M('zinc', [.3, .31, .32], .6, .5), VELG = M('zinc', hex('#8e9295'), .45, .5),
    KUNING = M('paint', hex('#c79a1e'), .6);
  const HB = 2.3, N = 12, y0 = -1.3, y1 = 3.2, W = 1.4, dz = HB / (N + 1), dy = (y1 - y0) / N;
  L.push(`bordes = box(${W},1.3,0.08) | move(0,${f(y0 - .65)},${f(HB - .04)}) | ${PIJAK}`);
  L.push(`anak = ${multi(`box(${W},${f(dy + .02)},0.05)`, [...Array(N)].map((_, i) => [0, y0 + dy * (i + .5), HB - dz * (i + 1)]))} | ${PIJAK}`);
  L.push(`anak_tegak = ${multi(`box(${W},0.02,${f(dz)})`, [...Array(N)].map((_, i) => [0, y0 + dy * i, HB - dz * (i + .5)]))} | ${BAJA}`);
  // panel samping (profil miring) + pita + pegangan
  const prof = [[y0 - 1.3, HB - .25], [y0 - 1.3, HB + 1.0], [y0, HB + 1.0], [y1, dz + 1.0], [y1, .25], [y1 - .5, .25], [y0, HB - .7]];
  [-1, 1].forEach((s, i) => { L.push(`panel${i} = ${sirip(prof, .05)} | move(${f(s * (W / 2 + .03))},0,0) | ${PUTIH}`);
    L.push(`pita${i} = ${sirip([[y0 - 1.3, HB + .35], [y0 - 1.3, HB + .6], [y0, HB + .6], [y1, dz + .6], [y1, dz + .35], [y0, HB + .35]], .07)} | move(${f(s * (W / 2 + .03))},0,0) | ${BIRU}`);
    L.push(`pegangan${i} = ${polyTube([[s * (W / 2 + .03), y0 - 1.3, HB + 1.05], [s * (W / 2 + .03), y0, HB + 1.05], [s * (W / 2 + .03), y1, dz + 1.05], [s * (W / 2 + .03), y1 + .15, .9]], .03)} | ${BAJA}`); });
  L.push(`bordes_bemper = box(${W + .2},0.1,0.14) | move(0,${f(y0 - 1.36)},${f(HB - .05)}) | ${BAN}`);
  // sasis + penyangga + 4 roda + batang tarik + kaki penstabil
  L.push(`sasis = box(1.9,4.6,0.14) | move(0,1.0,0.42) | add(${gabung([-1, 1].flatMap(s => [tb([s * .8, y0 - .9, HB - .1], [s * .8, -1.1, .45], .05), tb([s * .8, y0 - .9, HB - .1], [s * .8, .4, .45], .04), tb([s * .8, .5, HB - dz * 5], [s * .8, 1.2, .45], .04)]))}) | add(${tb([-.8, y0 - .6, 1.4], [.8, y0 - .6, 1.4], .035)}) | ${BAJA}`);
  [[-.95, -.9, 'fl'], [.95, -.9, 'fr'], [-.95, 2.8, 'rl'], [.95, 2.8, 'rr']].forEach(([x, y, id]) => roda(L, 'roda' + id, x, y, .26, .26, .16, BAN, VELG));
  L.push(`poros = ${multi('cyl(0.04,2.0,segs=8,axis=x)', [[0, -.9, .26], [0, 2.8, .26]])} | ${BAJA}`);
  L.push(`tarik = ${tb([0, 3.3, .4], [0, 4.7, .3], .04)} | add(torus(0.09,0.025,segs=12) | move(0,4.8,0.3)) | ${KUNING}`);
  L.push(`penstabil = ${multi('cyl(0.04,0.42,segs=8)', [[-.9, -1.25, .21], [.9, -1.25, .21]])} | add(${multi('cyl(0.14,0.04,segs=12)', [[-.9, -1.25, .02], [.9, -1.25, .02]])}) | ${KUNING}`);
  return L;
}

/* ---------- MOTOR MINI ---------- */
function motorMini() {
  const L = [], CAT = M('paint', hex('#a02a1e'), .4, .2), KROM = M('chrome', [.5, .51, .53], .32, 1), BAJA = M('iron', [.1, .1, .105], .45, .6), JOK = M('leather', [.03, .028, .025], .7), MESIN = M('zinc', [.42, .43, .44], .45, .7);
  const R = .2, yf = -.46, yb = .44;
  const rd = (id, y) => { L.push(`r_${id}_ban = torus(0.15,0.055,segs=28) | rot(0,90,0) | move(0,${y},${R}) | ${BAN}`);
    L.push(`r_${id}_velg = pipe(0.115,0.09,0.09,segs=24,axis=x) | move(0,${y},${R}) | add(cyl(0.04,0.13,segs=12,axis=x) | move(0,${y},${R})) | ${KROM}`);
    L.push(`r_${id}_jari = box(0.012,0.012,0.2) | radial(8, r=0, axis=x) | move(0,${y},${R}) | ${KROM}`); };
  rd('rodad', yf); rd('rodab', yb);
  // rangka pipa + lengan ayun + peredam
  L.push(`rangka = ${polyTube([[0, -.3, .62], [0, -.12, .5], [0, .1, .47], [0, .42, .52]], .022)} | add(${polyTube([[0, -.3, .58], [0, -.2, .26], [0, .12, .22], [0, .2, .46]], .02)}) | add(${gabung([-1, 1].map(s => tb([s * .06, .1, .24], [s * .07, yb, R], .016)))}) | ${CAT}`);
  L.push(`peredam = ${gabung([-1, 1].map(s => `${tb([s * .09, .34, .5], [s * .09, yb - .02, R + .02], .012)} | add(${tb([s * .09, .35, .47], [s * .09, .41, .3], .024)})`))} | ${KROM}`);
  // tangki, jok, mesin, knalpot, rantai
  L.push(`tangki = sphere(1,segs=20) | scale(0.11,0.19,0.085) | move(0,-.1,.6) | ${CAT}`);
  L.push(`tangki_tutup = cyl(0.025,0.02,segs=12) | move(0,-.12,.69) | ${KROM}`);
  L.push(`jok = box(0.2,0.42,0.07) | bevel(vertical,0.06) | move(0,.28,.6) | ${JOK}`);
  L.push(`mesin = box(0.16,0.2,0.14) | bevel(vertical,0.03) | move(0,.02,.3) | add(cyl(0.065,0.14,segs=14) | rot(-30,0,0) | move(0,-.06,.41)) | add(cyl(0.07,0.2,segs=16,axis=x) | move(0,.08,.28)) | ${MESIN}`);
  L.push(`mesin_sirip = ${multi('box(0.15,0.13,0.008) | rot(-30,0,0)', [.37, .395, .42, .445].map(z => [0, -.04 - (z - .37) * .55, z]))} | ${BAJA}`);
  L.push(`knalpot = ${polyTube([[.08, -.08, .36], [.12, -.02, .24], [.12, .15, .2], [.13, .5, .3]], .018)} | add(${tb([.13, .3, .245], [.13, .56, .32], .034)}) | ${KROM}`);
  L.push(`rantai = ${tb([-.085, .08, .3], [-.085, yb, R + .05], .008)} | add(${tb([-.085, .08, .25], [-.085, yb, R - .05], .008)}) | add(cyl(0.055,0.01,segs=14,axis=x) | move(-0.085,${yb},${R})) | ${BAJA}`);
  L.push(`pijakan = cyl(0.012,0.36,segs=8,axis=x) | move(0,.1,.21) | add(${tb([-.1, .12, .2], [-.16, .2, .02], .01)}) | ${BAJA}`);
  // spakbor + lampu belakang
  L.push(`spakbor = pipe(0.25,0.238,0.1,segs=28,axis=x) | cut(box(0.3,0.8,0.5) | move(0,0,-0.15)) | cut(box(0.3,0.4,0.6) | move(0,-0.3,0)) | move(0,${yf},${R}) | add(pipe(0.25,0.238,0.11,segs=28,axis=x) | cut(box(0.3,0.8,0.5) | move(0,0,-0.17)) | cut(box(0.3,0.4,0.6) | move(0,-0.33,0)) | move(0,${yb},${R})) | ${CAT}`);
  L.push(`lampu_belakang = box(0.06,0.03,0.04) | move(0,.5,.56) | ${MERAH}`);
  // garpu + setang + lampu = part r_setang
  L.push(`r_setang_garpu = ${gabung([-1, 1].map(s => tb([s * .075, yf, R], [s * .075, -.31, .72], .016)))} | add(${tb([-.085, -.33, .56], [.085, -.33, .56], .014)}) | add(${tb([0, -.3, .52], [0, -.31, .74], .024)}) | ${KROM}`);
  L.push(`r_setang_batang = ${polyTube([[-.27, -.22, .86], [-.14, -.27, .86], [-.06, -.31, .73], [.06, -.31, .73], [.14, -.27, .86], [.27, -.22, .86]], .012)} | ${KROM}`);
  L.push(`r_setang_grip = ${multi('cyl(0.017,0.1,segs=10,axis=x)', [[-.25, -.225, .86], [.25, -.225, .86]])} | ${BAN}`);
  L.push(`r_setang_lampu = sphere(1,segs=16) | scale(0.06,0.055,0.06) | move(0,-.4,.64) | ${KROM}`);
  L.push(`r_setang_lensa = cyl(0.05,0.02,segs=16,axis=y) | move(0,-.452,.64) | ${TERANG.replace('0.95,0.95,0.85', '0.5,0.5,0.42')}`);
  return L;
}

export const ARMADA = { 'kapal-perang-1896': kapalPerang, 'kapal-selam-whiskey': kapalSelam, 'jet-ekor-t': jetEkorT, 'tangga-pesawat': tanggaPesawat, 'motor-mini': motorMini };
if (import.meta.url === `file://${process.argv[1]}`) {
  fs.mkdirSync(OUT, { recursive: true }); const only = process.argv.slice(2);
  for (const [k, fn] of Object.entries(ARMADA)) if (!only.length || only.includes(k))
    fs.writeFileSync(`${OUT}/${k}.forma`, `# Kit armada YT-Perang — "${k}" (dibuat oleh tools/forma/kit-armada.mjs; edit generatornya, bukan file ini)\n# forma: no-strict\n` + fn().join('\n') + '\n');
  console.log('✔', Object.keys(ARMADA).length, 'aset →', OUT);
}
