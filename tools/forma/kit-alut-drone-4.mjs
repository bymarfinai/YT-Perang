// Kit alutsista: drone China bersayap (pengintai-tempur berbaling, jet, siluman, pendamping jet, induk drone).
// Lanjutannya (drone tabung, truk peluncur kawanan, robot serigala): kit-alut-drone-5.mjs. Drone helikopter kapal: kit-alut-heli-8.mjs.
// Pakai: node tools/forma/kit-alut-drone-4.mjs [kunci…]   · alat keluarga: kit-alut-besar.mjs + kit-alut-drone.mjs · catatan: qa/alutsista/kit-alut-drone-china.md
import { Tubuh, Sayap, Sirip, pendaftar, kaki, pilon, cermin, bilahAntena, sayapTerbang, garisSayapTerbang, ruangBom, naselProp, ANTARA, BAWAH, ATAS, GELAP, LOGAM, PUTIH, GARIS, PANAS, satukan, kurangi } from './kit-alut-besar.mjs';
import { dorong, mata, gantung, ekorV, roda1, duaBatang } from './kit-alut-drone.mjs';
import { badan, kotak, silinder, pipa, bubutY, prismaX, prismaY, prismaZ, sirip, sayap, deret, DUA, CAT, HITAM, KACA, tulis } from './alat-perang.mjs';
const ASET = {};
export const DATA = {};
const aset = pendaftar(ASET, DATA), lerp = (a, b, t) => a + (b - a) * t;
const DT = 'Drone tempur dan pengintai', DS = 'Drone jet dan siluman';
const TERANG = CAT('#c3c9ca', .53, .04), ABU = CAT('#a7b0b4', .55, .05), ABU2 = CAT('#8f989d', .58, .05), SEDANG = CAT('#929da4', .56, .06), TUA = CAT('#6d777d', .6, .06), KABUT = CAT('#7f8b92', .58, .06);
const BOM = CAT('#6c725c', .6), RUDAL = CAT('#d5d6cf', .5);

/* =====================================================================================================
   ALAT KELUARGA
   ===================================================================================================== */
/** pengintai-tempur berbaling pendorong dan berekor V. st = stasiun badan; g = roda { x, y, R, yh } */
function layang(K, { A = ABU, B = null, radom = null, st, seg = 26, sayapSt, flap, V, prop, g, matas, garis = [], sirip2 = null, ujung = 0, intake = null, rusuk }) {
  const T = new Tubuh(K, st, { seg }), y1 = st.at(-1)[0], W = new Sayap(sayapSt), b = sayapSt.at(-2)[0], xr = sayapSt[0][0];
  T.buat(A, { warna: radom ? [['radom', `${ANTARA(-50, radom[0])} | intersect(${ATAS(radom[1])})`, B]] : [] });
  T.cincin('garis', garis, { lebar: .018, luar: .004 });
  W.pasang(K, 'sayap', { bahan: A, flap: flap || [[xr + .4, b * .5, .74], [b * .53, b * .95, .74]], lebarGaris: .025, rusuk: rusuk || [b * .3] });
  if (ujung) DUA.forEach(([s, q]) => { const x = sayapSt.at(-1)[0], [, y, c, z] = W.di(x); K.add('ujung_' + q, sirip([[z - .02, y, c, s * (x - .01), .1], [z + ujung, y + ujung * .7, c * .55, s * (x + ujung * .22), .09]], 6), A); });
  if (V) ekorV(K, 'ekor', { bahan: A, ...V });
  if (sirip2) K.add('sirip_perut', `${sirip([[0, sirip2[0], sirip2[1], 0, .1], [sirip2[2], sirip2[0] + sirip2[2] * .7, sirip2[1] * .5, 0, .1]], 6)} | scale(1,1,-1) | move(0,0,${T.z(sirip2[0] + .3, 0, -1) + .06})`, A);
  if (prop) dorong(K, 'prop', 0, y1 + .06, st.at(-1)[4], prop[0], prop[1], A);
  if (intake) {
    const [yi, li, wi, hi] = intake, zi = T.z(yi + li * .4);
    K.add('mulut_udara', `${badan([[yi, wi, hi, .12, zi - .02, 2.6], [yi + li * .4, wi, hi, .12, zi - .02, 2.6], [yi + li, wi * .3, .04, .1, zi - .06]], { seg: 16, n: 3 })} | cut(${badan([[yi - .1, wi - .035, hi - .035, .05, zi + .02, 2.6], [yi + li * .3, wi - .035, hi - .035, .05, zi + .02, 2.6]], { seg: 16, n: 1 })})`, A);
    K.add('mulut_dalam', kotak(wi * 1.7, .02, hi * .9, 0, yi + li * .22, zi + hi * .45), HITAM);
  }
  if (matas) mata(K, 0, matas[0], T.z(matas[0], 0, -1) - matas[1] * .72, matas[1]);
  const zu = T.z(g.y, 0, -1), a = T.v(g.y)[1];
  roda1(K, 'utama', cermin([[g.x, g.y, g.R]]), g.R, g.R * .4);
  DUA.forEach(([s, q]) => K.add('utama_kaki_' + q, pipa([[s * a * .5, g.y - .12, zu + .12], [s * lerp(a * .6, g.x, .55), g.y - .06, lerp(zu, g.R, .45)], [s * (g.x - g.R * .24), g.y, g.R]], g.R * .14), LOGAM));
  kaki(K, 'hidung', [[0, g.yh]], T.z(g.yh, 0, -1) + .12, g.R * .8, g.R * .3, { kolom: [0], tiang: g.R * .14, penopang: [.45, T.z(g.yh, 0, -1) + .05] });
  return { T, W };
}
/** roda ringan jet kecil: utama [x, y, zAtas], hidung [y, zAtas]; ganda = roda hidung kembar; pintu = pelat roda */
function rodaJet(K, A, [x, y, z], [yh, zh], R, { ganda = false, pintu = true, penopang = false } = {}) {
  kaki(K, 'utama', cermin([[x, y]]), z, R, R * .6, { kolom: [0], tiang: R * .2, penopang: penopang ? [R * 1.9, z] : null });
  kaki(K, 'hidung', [[0, yh]], zh, R * .76, R * .42, { kolom: ganda ? [-R * .46, R * .46] : [0], tiang: R * .18, penopang: [R * 1.7, zh] });
  if (pintu) K.ulang('pintu_roda', kotak(.028, R * 3, R * 1.15), cermin([[ganda ? R * 1.05 : R * .62, yh, zh - R * .72], [x + R * .72, y, z - R * .75]]), A);
}
/** ruang senjata berpintu di perut sayap terbang/badan rata: bentuk dasar `dasar` (nama temp), daftar bay {x, w, y, L}. Mengembalikan pemotong; daun pintu = part bom<sisi><a|b> */
function ruangRata(K, dasar, naik, bays, Z, dalam, { bahan = ABU2, isi = null } = {}) {
  return bays.map(({ x, w, y, L }, i) => {
    const atas = Z + dalam, id = i ? 'r' : 'l';
    K.add('ruang_senjata_' + id, `${kotak(w - .004, L - .004, dalam + .4, x, y, atas - (dalam + .4) / 2)} | cut(${kotak(w - .07, L - .07, dalam + .5, x, y, atas - .05 - (dalam + .5) / 2)}) | intersect(_${dasar})`, CAT('#c9ccc0', .8));
    [[-1, 'a'], [1, 'b']].forEach(([d, h]) => {
      K.add(`r_bom${id}${h}_daun`, `_${dasar} | intersect(${kotak(w / 2 - .012, L - .03, 4, x + d * (w / 4 - .002), y, Z - 2)}) | cut(${naik})`, bahan);
      K.part(`bom${id}${h}`, [x + d * w / 2, y, Z - .3], ['z', 0, d * 1.4]);
    });
    if (isi) isi(x, y, atas, id);
    return kotak(w, L, 4, x, y, atas - 2);
  });
}
/** bom luncur ramping bersirip lipat, hidung ke −y */
const bomLuncur = (K, nama, T, R, L, bahan = BOM) => K.ulang(nama, `${badan([[-L / 2, .012, .012, .012, 0], [-L * .4, R * .75, R * .75, R * .75, 0], [-L * .28, R, R, R, 0], [L * .4, R, R, R, 0], [L / 2, R * .7, R * .7, R * .7, 0]], { seg: 12, n: 2 })} | add(${kotak(R * 4.4, L * .12, .014, 0, L * .4, 0, 0, [0, 45, 0])}) | add(${kotak(R * 4.4, L * .12, .014, 0, L * .4, 0, 0, [0, -45, 0])}) | add(${kotak(R * .9, L * .62, .02, 0, -L * .02, R * 1.02)})`, T, bahan);
/** corong udara samping badan berpenampang belah (atas landai ke rusuk tajam setinggi sayap, bawah miring ke dalam).
    x = dinding badan, Z = tinggi rusuk, w = lebar, h1/h0 = tinggi atas/bawah di dinding badan, sapu = condong muka atas ke belakang, kait = sapuan muka ke samping, ujung = sisa lebar di buritan */
function corongSisi(K, A, x, Z, { y0, y1, w = .5, h0 = -.5, h1 = .34, sapu = .6, tebal = .05, kait = .4, ujung = .3, dalam = .25 }) {
  DUA.forEach(([s, q]) => {
    const T = (d, a, b) => prismaY([[-dalam, h1 - d], [0, h1 - d], [w - d * 1.6, .03 - d * .3], [w * .72 - d, h0 + d], [-dalam, h0 + d]].map(([u, v]) => [s * u, v]), a, b);
    const muka = prismaX([[y0 - 3, h0 - 1], [y0 - sapu * .5, h0 - 1], [y0 + sapu, h1 + 1], [y0 - 3, h1 + 1]], -4, 4), samping = prismaZ([[-1, y0 - 3], [w + 1, y0 - 3], [w + 1, y0 + kait * (1 + 1 / w)], [-1, y0 - kait / w]].map(([u, v]) => [s * u, v]), -4, 4);
    const buritan = prismaZ([[w * ujung, y1 + .5], [w * ujung, y1], [w + .1, y1 - (y1 - y0) * .42], [w + .1, y1 + .5]].map(([u, v]) => [s * u, v]), -4, 4);
    K.add('mulut_' + q, `${T(0, y0 - .8, y1)} | cut(${T(tebal, y0 - 1, y0 + sapu + kait + 1.1)}) | cut(${muka}) | cut(${samping}) | cut(${buritan}) | move(${s * x},0,${Z})`, A);
    K.add('mulut_dalam_' + q, `${T(tebal * .8, y0 + sapu + kait + .7, y0 + sapu + kait + .74)} | move(${s * x},0,${Z})`, HITAM);
  });
}
/** nosel jet bundar di ujung y */
const nosel = (K, x, y, z, R, { bahan = PANAS, L = R * 1.7, nama = 'buang' } = {}) => K.ulang(nama, bubutY([[0, L * .5], [R, L * .5], [R * .96, 0], [R * .84, -L * .5], [R * .74, -L * .5], [R * .72, L * .25], [0, L * .25]], 0, 0, 0, 24), [].concat(x).map(v => [v, y, z]), bahan);
/** punuk mesin di punggung berlubang di depan: st badan(); lubang [y, w, h, z, dalam] */
function punuk(K, A, st, [y, w, h, z, d], { nama = 'punuk', seg = 26, gigi = 0, bulat = false } = {}) {
  const hb = bulat ? h : .02, e = bulat ? 2 : 2.6;
  const g = gigi ? ` | cut(${prismaZ([[-3, y - 3], [3, y - 3], [3, y], [w, y], [0, y + gigi], [-w, y], [-3, y]], z - .3, 20)})` : '';
  K.add(nama, `${badan(st, { seg, n: 3 })}${g} | cut(${badan([[y - .6, w, h, hb, z, e], [y + d, w, h, hb, z, e]], { seg: 20, n: 1 })})`, A);
  K.add(nama + '_dalam', badan([[y + d - .06, w + .012, h + .012, hb, z, e], [y + d - .02, w + .012, h + .012, hb, z, e]], { seg: 20, n: 1 }), HITAM);
}
const kait = (K, y, z, L = 1.7) => { K.part('kait', [0, y, z], ['x', 0, -.5]); K.add('r_kait_batang', `${pipa([[0, y, z], [0, y + L, z + .12]], .04)} | add(${kotak(.18, .16, .1, 0, y + L + .05, z + .12, .02)})`, HITAM); };

/* =====================================================================================================
   PENGINTAI-TEMPUR BERBALING
   ===================================================================================================== */
/* ---------- DRONE EKOR V 2009 ---------- 9,05 × 14 × 2,77 m. Ciri: badan ramping berpunuk antena di hidung, sayap lurus tipis tanpa ujung tegak, ekor V ke atas + satu sirip perut, dua rudal. */
aset('drone-ekor-v-09', { nama: 'Drone ekor V Tiongkok 2009', kelompok: DT, acuan: 'Wing Loong I (GJ-1)', tahun: 2009, ukuran: [14, 9.05, 2.77] }, K => {
  const Z = 1.32, A = CAT('#b3bcbc', .54, .04); const { T, W } = layang(K, { A, B: CAT('#d3d6d1', .5), radom: [-2.35, Z + .06], st: [[-4.55, .04, .04, .04, Z + .02], [-4.42, .22, .26, .2, Z + .02], [-3.95, .4, .52, .36, Z + .02], [-3.2, .46, .64, .42, Z], [-2.3, .45, .5, .42, Z], [-.4, .42, .42, .42, Z], [2.4, .36, .36, .36, Z + .02], [3.7, .24, .25, .24, Z + .08], [4.05, .17, .17, .17, Z + .1]], sayapSt: [[.25, -.7, 1.25, Z - .04, .13, .02], [2.0, -.6, 1.05, Z, .13, .02], [6.7, -.1, .46, Z + .18, .12, .015], [7, 0, .3, Z + .19, .08, 0]], V: { x: .16, y: 2.6, z: Z + .22, c0: 1.0, c1: .58, L: 1.72, sapu: .5, miring: 40 }, sirip2: [2.8, .75, .5], prop: [.84, 3], g: { x: 1.15, y: .55, R: .24, yh: -2.9 }, matas: [-3.55, .23], garis: [-2.0, .5, 2.4], intake: [1.7, 1.3, .2, .2] });
  gantung(K, W, [1.75], { R: .085, L: 1.55 }); bilahAntena(K, 'antena', T, [-.6], { h: .2 });
});
/* ---------- DRONE EKOR V BERAT 2015 ---------- 11 × 21 × 3,6 m. Ciri: hidung bulat besar menerus ke badan tebal, sayap panjang lurus berujung sayap kecil, ekor V lebar tanpa sirip perut, rak bom ganda di tiga gantungan. */
aset('drone-ekor-v-15', { nama: 'Drone ekor V berat Tiongkok 2015', kelompok: DT, acuan: 'CH-5 (tinggi perkiraan)', tahun: 2015, ukuran: [21, 11, 3.6] }, K => {
  const Z = 1.72, A = CAT('#8fa0ab', .56, .05); const { T, W } = layang(K, { A, B: CAT('#cfd4d2', .5), radom: [-3.2, Z + .12], st: [[-5.5, .05, .05, .05, Z + .05], [-5.32, .36, .4, .3, Z + .06], [-4.7, .62, .74, .54, Z + .04], [-3.8, .7, .86, .62, Z], [-2.4, .66, .74, .62, Z], [-.4, .6, .56, .6, Z], [2.4, .48, .46, .5, Z + .02], [4.3, .32, .32, .32, Z + .1], [4.95, .22, .22, .22, Z + .12]], sayapSt: [[.4, -.95, 1.75, Z + .22, .13, .02], [3, -.75, 1.45, Z + .3, .13, .02], [10.0, .05, .62, Z + .55, .12, .015], [10.4, .16, .42, Z + .56, .08, 0]], ujung: .42, V: { x: .22, y: 3.05, z: Z + .28, c0: 1.45, c1: .8, L: 2.5, sapu: .6, miring: 46 }, prop: [1.2, 3], g: { x: 1.55, y: .75, R: .32, yh: -3.6 }, matas: [-4.35, .3], garis: [-2.8, -.6, 1.4, 3.3], intake: [2.2, 1.7, .26, .26] });
  [1.9, 2.9, 3.9].forEach((x, i) => { gantung(K, W, [x - .16, x + .16], { nama: 'rudal' + i, R: .085, L: 1.75, turun: .4, u: .35 }); K.ulang('rak' + i, kotak(.5, .9, .07, 0, 0, 0, .02), cermin([[x, W.y(x, .35), W.z(x, .35, -1) - .23]]), ABU2); });
  bilahAntena(K, 'antena', T, [-1.6, .2], { h: .24 });
});
/* ---------- DRONE KANARD 2008 ---------- 6,2 × 8 × 1,6 m (angka terbitan 5,5–7 m panjang). Ciri: sayap utama di belakang bersapu, sirip tegak besar di kedua ujung sayap sebagai kemudi (tanpa ekor), sayap kecil di depan, baling pendorong. */
aset('drone-kanard-08', { nama: 'Drone bersayap depan 2008', kelompok: DT, acuan: 'CH-3A', tahun: 2008, ukuran: [8, 6.2, 1.75] }, K => {
  const Z = .92, A = CAT('#a9b4b6', .55, .05), T = new Tubuh(K, [[-3.05, .03, .03, .03, Z - .02], [-2.92, .2, .16, .16, Z - .02, 2.2], [-2.3, .34, .3, .28, Z, 2.4], [-1.2, .4, .38, .32, Z, 2.4], [.4, .42, .42, .32, Z, 2.3], [1.8, .34, .36, .3, Z + .02], [2.5, .2, .22, .2, Z + .06]], { seg: 24 }); T.buat(A); T.cincin('garis', [-2.1, -.7, 1.2], { lebar: .016, luar: .004 });
  const W = new Sayap([[.25, -.15, 1.95, Z - .06, .11, .01], [1.0, .65, 1.15, Z - .05, .12, .012], [3.8, 1.75, .56, Z + .05, .11, .01], [3.98, 1.86, .4, Z + .06, .08, 0]]); W.pasang(K, 'sayap', { bahan: A, flap: [[1.1, 2.3, .74], [2.45, 3.7, .74]], lebarGaris: .018, rusuk: [1.05], ujungLampu: false });
  new Sayap([[.28, -2.1, .5, Z + .1, .11, .01], [1.3, -1.85, .28, Z + .14, .1, 0], [1.36, -1.82, .2, Z + .14, .08, 0]]).pasang(K, 'kanard', { bahan: A, kemudi: { id: 'kanard', x0: .36, x1: 1.26, u: .55 } });
  DUA.forEach(([s, q]) => { const S = new Sirip([[Z - .22, 1.95, .42, s * 3.97, .09], [Z + .02, 1.7, .72, s * 3.97, .09], [Z + .78, 2.12, .34, s * 4.0, .08]]); S.pasang(K, 'sirip_' + q, { bahan: A, kemudi: { z0: Z + .1, z1: Z + .68, u: .66, part: true, id: 'kemudi' + q } }); });
  dorong(K, 'prop', 0, 2.56, Z + .06, .62, 3, A); K.add('punuk', badan([[-.2, .05, .04, .1, Z + .38], [.3, .2, .2, .1, Z + .38], [1.4, .2, .17, .1, Z + .34], [2.2, .05, .04, .1, Z + .24]], { seg: 14, n: 2 }), A); K.add('mulut_dalam', kotak(.24, .02, .1, 0, .05, Z + .47), HITAM);
  mata(K, 0, -2.35, Z - .4, .16); gantung(K, W, [1.45], { R: .075, L: 1.35, turun: .28, u: .35 }); roda1(K, 'utama', cermin([[.85, .85, .19]]), .19, .08); DUA.forEach(([s, q]) => K.add('utama_kaki_' + q, pipa([[s * .22, .75, Z - .26], [s * .6, .8, .42], [s * .8, .85, .19]], .028), LOGAM)); kaki(K, 'hidung', [[0, -1.65]], Z - .2, .16, .07, { kolom: [0], tiang: .028 });
});
/* ---------- DRONE EKOR V BERAT 2024 ---------- 12 × 24,8 × 4 m. Ciri: turboprop di ekor dengan mulut udara di punggung, badan langsing panjang bermuka tegas, sayap sangat panjang berujung tegak, ekor V + sirip perut, delapan gantungan (bom luncur + rudal). */
aset('drone-ekor-v-24', { nama: 'Drone ekor V jarak jauh Tiongkok 2024', kelompok: DT, acuan: 'CH-9 (tinggi perkiraan)', tahun: 2024, ukuran: [24.8, 12, 4] }, K => {
  const Z = 1.9, A = CAT('#97a2a7', .55, .05); const { T, W } = layang(K, { A, B: CAT('#c4cac9', .5), radom: [-3.1, Z + .1], st: [[-6.0, .05, .05, .05, Z - .08], [-5.8, .36, .32, .3, Z - .06, 2.2], [-5.0, .64, .72, .54, Z, 2.3], [-4.0, .7, .92, .62, Z, 2.3], [-2.6, .68, .76, .64, Z, 2.5], [-.4, .62, .62, .62, Z, 2.5], [2.6, .52, .56, .5, Z + .04, 2.3], [4.8, .36, .4, .34, Z + .12], [5.55, .24, .24, .24, Z + .16]], sayapSt: [[.4, -1.0, 1.9, Z - .16, .13, .02], [3.2, -.8, 1.55, Z - .06, .13, .02], [11.9, .15, .62, Z + .28, .12, .015], [12.28, .28, .42, Z + .29, .08, 0]], ujung: .6, V: { x: .24, y: 3.4, z: Z + .32, c0: 1.6, c1: .85, L: 2.6, sapu: .8, miring: 42 }, sirip2: [3.7, 1.2, .8], prop: [1.3, 4], g: { x: 1.75, y: .85, R: .36, yh: -3.9 }, matas: [-4.75, .3], garis: [-2.9, -.8, 1.3, 3.5], intake: [1.9, 2.2, .3, .3] });
  gantung(K, W, [2.6, 4.4], { nama: 'bom', R: .16, L: 2.5, turun: .46, bahan: BOM }); gantung(K, W, [3.5, 5.3], { R: .09, L: 1.8, turun: .36 }); bilahAntena(K, 'antena', T, [-1.6, .6], { h: .26 });
});
/* ---------- DRONE ANTARBENUA 2022 ---------- 12,2 × 24 × 4,3 m. Ciri: kakak terbesar keluarga berpunggung tinggi: kepala antena besar, sayap 24 m dengan ujung tegak, ekor V tinggi + dua sirip perut, sembilan gantungan termasuk rudal udara-ke-udara. */
aset('drone-antarbenua-22', { nama: 'Drone jelajah antarbenua 2022', kelompok: DT, acuan: 'Wing Loong 3', tahun: 2022, ukuran: [24, 12.2, 4.3] }, K => {
  const Z = 1.92, A = CAT('#b9c1c3', .53, .04); const { T, W } = layang(K, { A, B: CAT('#d8dad5', .5), radom: [-3.3, Z + .15], st: [[-6.1, .05, .05, .05, Z], [-5.9, .38, .44, .32, Z], [-5.1, .64, .96, .54, Z], [-4.1, .72, 1.12, .6, Z], [-2.6, .7, .98, .6, Z], [0, .64, .8, .58, Z], [3.0, .5, .68, .5, Z], [4.9, .32, .4, .34, Z + .1], [5.6, .24, .24, .24, Z + .16]], sayapSt: [[.4, -1.1, 1.95, Z - .12, .13, .02], [3.2, -.85, 1.6, Z, .13, .02], [11.5, .15, .66, Z + .36, .12, .015], [11.86, .28, .46, Z + .37, .08, 0]], ujung: .62, V: { x: .25, y: 3.4, z: Z + .4, c0: 1.65, c1: .9, L: 2.68, sapu: .9, miring: 38 }, prop: [1.35, 4], g: { x: 1.75, y: .9, R: .36, yh: -4.1 }, matas: [-5.0, .3], garis: [-3.0, -.4, 2.0, 3.9], intake: [1.4, 2.4, .3, .32] });
  DUA.forEach(([s, q]) => K.add('sirip_perut_' + q, `${sirip([[0, 3.7, 1.1, 0, .1], [.85, 4.25, .55, 0, .1]], 6)} | scale(1,1,-1) | rot(0,${s * -30},0) | move(${s * .26},0,${Z - .28})`, A));
  gantung(K, W, [2.5, 3.4], { nama: 'bom', R: .15, L: 2.3, turun: .44, bahan: CAT('#8a8f86', .6) }); gantung(K, W, [4.3], { R: .09, L: 1.8, turun: .36 }); gantung(K, W, [5.4], { nama: 'rudal_udara', R: .075, L: 2.9, turun: .34, bahan: RUDAL }); bilahAntena(K, 'antena', T, [-1.2], { h: .26 });
});
/* ---------- DRONE DUA MESIN DUA BATANG 2017 ---------- 10 × 20 × 3,3 m. Ciri: kapsul badan di tengah, dua mesin berbaling DI DEPAN batang ekor, dua sirip tegak dihubungkan stabilo tinggi, sayap lurus panjang, empat gantungan. */
aset('drone-dua-mesin-17', { nama: 'Drone dua mesin berekor kembar 2017', kelompok: DT, acuan: 'TB-001', tahun: 2017, ukuran: [20, 10, 3.3] }, K => {
  const A = CAT('#aeb7ba', .54, .05), Z = 1.6, xb = 2.05, zb = Z + .3, T = new Tubuh(K, [[-5, .05, .05, .05, Z], [-4.84, .34, .34, .3, Z], [-4.2, .56, .62, .48, Z], [-3.2, .62, .7, .52, Z], [-1.6, .6, .56, .52, Z], [.6, .52, .46, .5, Z], [1.9, .3, .3, .3, Z + .06], [2.5, .06, .08, .06, Z + .12]], { seg: 26 });
  T.buat(A, { warna: [['radom', `${ANTARA(-20, -2.6)} | intersect(${ATAS(Z + .12)})`, CAT('#d3d6d1', .5)]] }); T.cincin('garis', [-2.3, -.9, .7], { lebar: .018, luar: .004 });
  const W = new Sayap([[.35, -1.15, 1.6, zb - .04, .13, .02], [2.6, -1.0, 1.4, zb, .13, .02], [9.6, -.2, .62, zb + .24, .12, .015], [10, -.08, .4, zb + .25, .08, 0]]); W.pasang(K, 'sayap', { bahan: A, flap: [[.7, 1.75, .74], [2.4, 5.6, .74], [5.9, 9.3, .74]], lebarGaris: .025, rusuk: [3.0] });
  naselProp(K, { l: [-xb, -2.55, zb], r: [xb, -2.55, zb] }, { R: .3, L: 3.0, Rp: .95, bilah: 3, bahan: A, lebar: .2, naik: 0, spinner: [.16, .42], garis: [.3], seg: 18 });
  DUA.forEach(([s, q]) => { K.add('batang_' + q, badan([[-.9, .02, .02, .02, zb], [-.2, .2, .2, .2, zb], [3.8, .15, .15, .15, zb + .06], [4.85, .02, .02, .02, zb + .1]], { seg: 14, n: 2, xc: s * xb }), A); new Sirip([[zb - .3, 3.95, .55, s * xb, .09], [zb, 3.5, 1.15, s * xb, .09], [3.24, 4.15, .7, s * xb, .08], [3.3, 4.25, .5, s * xb, .07]]).pasang(K, 'sirip_' + q, { bahan: A, kemudi: { z0: zb + .15, z1: 3.1, u: .7, part: true, id: 'kemudi' + q } }); });
  new Sayap([[.02, 4.12, .72, 2.92, .1, 0], [xb + .02, 4.12, .72, 2.92, .1, 0]]).pasang(K, 'stabilo', { bahan: A, kemudi: { id: 'elev', x0: .1, x1: 1.85, u: .68 } });
  mata(K, 0, -4.05, T.z(-4.05, 0, -1) - .2, .27); gantung(K, W, [1.25], { nama: 'bom', R: .15, L: 2.2, turun: .42, bahan: BOM }); gantung(K, W, [3.2, 4.1], { R: .085, L: 1.7, turun: .34 });
  roda1(K, 'utama', cermin([[xb, .2, .3]]), .3, .13); DUA.forEach(([s, q]) => K.add('utama_kaki_' + q, `${silinder(.05, zb - .5, s * (xb - .12), .2, (zb + .4) / 2, 'z', 12)} | add(${pipa([[s * (xb - .12), .2, .32], [s * xb, .2, .3]], .035)})`, LOGAM)); kaki(K, 'hidung', [[0, -3.3]], 1.2, .24, .1, { kolom: [0], tiang: .045, penopang: [.5, 1.15] }); bilahAntena(K, 'antena', T, [-1.4], { h: .22 });
});
/* ---------- DRONE PENGINTAI BATANG KEMBAR 2006 ---------- 9 × 19 × 2,6 m. Ciri: kepala bulat menyatu ke kapsul gemuk, sayap ramping agak bersapu, dua batang ekor dengan sirip condong ke luar (tidak tersambung), baling pendorong, tanpa senjata. */
aset('drone-dua-batang-06', { nama: 'Drone pengintai batang kembar 2006', kelompok: DT, acuan: 'BZK-005 (tinggi perkiraan)', tahun: 2006, ukuran: [19, 9.2, 2.65] }, K => {
  const A = CAT('#c5cbca', .53, .04), xb = 1.35, zb = 1.5; const { T } = duaBatang(K, { A, y0: -4.55, y1: 1.05, R: .5, ta: .5, tb: .48, Z: 1.28, gem: 1.3, st: [[-4.55, .05, .05, .05, 1.36], [-4.38, .34, .34, .32, 1.36], [-3.7, .54, .62, .5, 1.34], [-2.8, .56, .66, .52, 1.3], [-1.6, .54, .48, .5, 1.26], [0, .5, .42, .44, 1.28], [.7, .34, .32, .3, 1.32], [1.05, .22, .22, .22, 1.34]], sayapSt: [[.1, -1.0, 1.5, zb, .14, .02], [1.5, -.8, 1.25, zb + .02, .14, .02], [9.0, .75, .5, zb + .3, .12, .015], [9.5, .9, .3, zb + .32, .08, 0]], xb, yb0: -1.0, yb1: 4.45, zb: zb - .02, rb: .13, prop: [.92, 3], ekor: () => DUA.forEach(([s, q]) => { K.add('sirip_' + q, `${sirip([[-.42, 3.95, .42, 0, .09], [0, 3.35, 1.0, 0, .09], [1.18, 4.0, .5, 0, .09], [1.26, 4.1, .34, 0, .08]], 7)} | rot(0,${s * 24},0) | move(${s * xb},0,${zb})`, A); K.add('sirip_garis_' + q, `${pipa([[0, 4.08, .1], [0, 4.33, 1.08]], .012)} | rot(0,${s * 24},0) | move(${s * (xb + .035)},0,${zb})`, GARIS); }), roda: { x: 1.1, y: .15, R: .24, yh: -2.9 }, matas: [-3.35, .27], garis: [-2.2, -.4] });
  bilahAntena(K, 'antena', T, [-1.9], { h: .22 });
});

/* =====================================================================================================
   PENGINTAI JET
   ===================================================================================================== */
/* ---------- DRONE SAYAP SAMBUNG 2011 ---------- 14,3 × 24,9 × 5,4 m. Ciri: dua pasang sayap bersambung seperti belah ketupat (depan bersapu ke belakang, belakang bersapu ke depan dari pangkal ekor), mulut udara di punggung, kepala antena besar, dua sirip tegak. */
aset('drone-sayap-sambung-11', { nama: 'Drone pengintai sayap bersambung 2011', kelompok: DS, acuan: 'WZ-7', tahun: 2011, ukuran: [24.9, 14.33, 5.4] }, K => {
  const A = CAT('#aab4b8', .54, .05), B = CAT('#8d989e', .57, .05), Z = 2.05, T = new Tubuh(K, [[-7.15, .05, .05, .05, Z], [-6.9, .42, .46, .36, Z + .02], [-6.0, .76, 1.0, .64, Z], [-4.8, .84, 1.18, .74, Z], [-3.3, .8, .94, .74, Z], [-1.5, .78, .8, .72, Z], [2.0, .78, .82, .7, Z], [4.6, .62, .74, .52, Z + .12], [6.6, .4, .46, .36, Z + .28]], { seg: 30 });
  T.buat(A, { warna: [['radom', `${ANTARA(-30, -3.5)} | intersect(${ATAS(Z + .1)})`, CAT('#cfd3d1', .5)]] }); T.cincin('garis', [-3.4, -1.0, 1.6, 4.0], { lebar: .022, luar: .005 });
  const W = new Sayap([[.5, -2.5, 1.7, Z - .42, .12, .015], [8.4, .9, 1.05, Z + .02, .12, .015], [12.1, 2.5, .6, Z + .22, .11, .01], [12.42, 2.7, .38, Z + .23, .08, 0]]); W.pasang(K, 'sayap', { bahan: A, flap: [[1.4, 4.6, .76], [5.0, 7.7, .76], [8.8, 11.8, .74]], lebarGaris: .028, rusuk: [4.8, 8.4] });
  const zq = W.di(8.3)[3]; new Sayap([[.55, 5.2, 1.35, Z + .92, .11, .01], [4.4, 3.6, 1.0, (Z + .92 + zq) / 2 + .02, .11, .01], [8.35, 1.75, .7, zq + .03, .11, 0]]).pasang(K, 'sayap_belakang', { bahan: A, flap: [[1.3, 3.9, .72], [4.6, 7.6, .72]], lebarGaris: .025, rusuk: [4.4] });
  K.ulang('sambungan', badan([[-.9, .03, .03, .03, 0], [-.4, .1, .09, .09, 0], [.9, .1, .09, .09, 0], [1.6, .03, .03, .03, 0]], { seg: 12, n: 2 }), cermin([[8.35, 1.55, zq + .01]]), A);
  punuk(K, A, [[-.6, .5, .5, .3, Z + .72, 2.4], [.4, .64, .66, .4, Z + .72, 2.3], [2.8, .62, .6, .4, Z + .7, 2.2], [5.2, .5, .42, .4, Z + .62], [6.75, .34, .32, .32, Z + .5]], [-.6, .44, .42, Z + .76, 1.1]); nosel(K, 0, 6.85, Z + .5, .33);
  DUA.forEach(([s, q]) => new Sirip([[Z + .4, 4.1, 2.2, s * .5, .09], [Z + 1.0, 4.6, 1.85, s * .62, .09], [5.25, 6.0, 1.0, s * 1.1, .08], [5.4, 6.2, .7, s * 1.14, .06]]).pasang(K, 'sirip_' + q, { bahan: A, kemudi: { z0: Z + 1.2, z1: 5.05, u: .72, part: true, id: 'kemudi' + q } }));
  mata(K, 0, -5.6, T.z(-5.6, 0, -1) - .14, .28); K.add('perut', badan([[-3.8, .08, .05, .05, Z - .72], [-3.0, .4, .1, .16, Z - .68, 2.6], [-.8, .4, .1, .16, Z - .68, 2.6], [.2, .08, .05, .05, Z - .68]], { seg: 16, n: 2 }), B);
  rodaJet(K, A, [1.3, .9, Z - .35], [-4.6, Z - .5], .38, { ganda: true }); bilahAntena(K, 'antena', T, [-2.6], { h: .26 });
});
/* ---------- DRONE JET EKOR V 2016 ---------- 9 × 20 × 3,66 m. Ciri: badan jet pendek bermuka tebal, sayap panjang ramping agak bersapu, satu mesin jet di punggung dengan mulut udara di atas, ekor V, roda lipat. */
aset('drone-jet-ekor-v-16', { nama: 'Drone jet bersayap panjang 2016', kelompok: DS, acuan: 'WZ-10 / Wing Loong 10 (Cloud Shadow)', tahun: 2016, ukuran: [20, 9, 3.66] }, K => {
  const A = CAT('#96a3aa', .55, .06), B = CAT('#7b878e', .58, .05), Z = 1.6, T = new Tubuh(K, [[-4.5, .05, .05, .05, Z], [-4.32, .3, .28, .24, Z, 1.8], [-3.6, .6, .62, .46, Z, 1.9], [-2.6, .72, .74, .54, Z, 2.1], [-1.2, .74, .62, .56, Z, 2.3], [1.4, .7, .6, .54, Z, 2.3], [3.0, .5, .5, .4, Z + .1], [4.1, .36, .36, .3, Z + .2]], { seg: 28 });
  T.buat(A, { warna: [['perut', BAWAH(Z - .2), B]] }); T.cincin('garis', [-2.4, .2, 2.4], { lebar: .02, luar: .005 });
  const W = new Sayap([[.4, -1.1, 1.75, Z - .1, .12, .015], [2.0, -.6, 1.25, Z - .04, .12, .015], [9.65, 1.15, .5, Z + .3, .11, .01], [9.98, 1.28, .32, Z + .31, .08, 0]]); W.pasang(K, 'sayap', { bahan: A, flap: [[.95, 3.8, .75], [4.1, 6.6, .74], [6.8, 9.4, .74]], lebarGaris: .026, rusuk: [2.4] });
  punuk(K, A, [[-1.4, .42, .34, .3, Z + .52, 2.6], [-.4, .54, .54, .3, Z + .5, 2.4], [1.6, .5, .5, .3, Z + .46, 2.2], [3.4, .38, .34, .3, Z + .36], [4.2, .3, .28, .28, Z + .3]], [-1.4, .36, .27, Z + .56, .9]); nosel(K, 0, 4.25, Z + .3, .29);
  ekorV(K, 'ekor', { x: .32, y: 2.35, z: Z + .35, c0: 1.5, c1: .8, L: 2.1, sapu: .95, miring: 37, bahan: A }); mata(K, 0, -3.35, T.z(-3.35, 0, -1) - .12, .22); gantung(K, W, [2.4, 3.3], { R: .09, L: 1.75, turun: .34 });
  rodaJet(K, A, [1.15, .7, Z - .2], [-2.7, Z - .35], .31); bilahAntena(K, 'antena', T, [-1.9], { h: .2 });
});
/* ---------- DRONE BADAN KEMBAR 2015 ---------- 15 × 45 × 5,6 m (angka terbitan 35–50 m, semua perkiraan). Ciri: dua badan panjang sejajar berkepala besar, sayap depan pendek menghubungkan kedua hidung, sayap utama raksasa di belakang, satu mesin jet di punggung tengah di antara dua sirip tegak besar. */
aset('drone-badan-kembar-15', { nama: 'Drone radar berbadan kembar 2015', kelompok: DS, acuan: 'WZ-9 (ukuran perkiraan)', tahun: 2015, ukuran: [45, 15, 5.6] }, K => {
  const A = CAT('#9fabb1', .55, .05), B = CAT('#c9cfce', .52), Z = 2.0, xb = 3.0, st = [[-7.5, .06, .06, .06, Z], [-7.25, .4, .4, .4, Z + .02], [-6.3, .64, .74, .62, Z + .04], [-4.8, .7, .8, .68, Z + .04], [-3.2, .62, .62, .6, Z + .02], [2.5, .55, .56, .54, Z], [5.6, .36, .4, .34, Z + .14], [7.0, .1, .14, .1, Z + .3]];
  K.temp('b0', badan(st, { seg: 26, n: 3 })); const T0 = [[-xb, 0, 0], [xb, 0, 0]]; K.ulang('badan', `_b0 | cut(${ANTARA(-30, -4.4)})`, T0, A); K.ulang('kepala', `_b0 | intersect(${ANTARA(-30, -4.4)})`, T0, B);
  K.ulang('garis', satukan([-2.9, -.4, 2.6, 4.8].map(y => { const T = new Tubuh(K, st, { seg: 26 }); return `(${T.kulit(y - .012, y + .012, .005, .03)})`; })), T0, GARIS); K.ulang('panel_radar', badan([[-2.6, .03, .1, .1, Z], [-2.4, .6, .34, .34, Z, 3], [1.9, .57, .3, .3, Z, 3], [2.1, .03, .1, .1, Z]], { seg: 16, n: 1 }), T0, CAT('#8b979d', .58));
  new Sayap([[0, -5.9, 1.15, Z + .16, .11, .01], [5.4, -5.75, .8, Z + .2, .11, .01], [5.6, -5.68, .55, Z + .2, .08, 0]]).pasang(K, 'sayap_depan', { bahan: A, flap: [[.2, 2.2, .7], [3.8, 5.2, .7]], lebarGaris: .028, ujungLampu: false });
  const W = new Sayap([[0, 1.5, 2.6, Z + .3, .13, .015], [3.2, 1.5, 2.6, Z + .3, .13, .015], [21.8, 3.0, .8, Z + .95, .12, .012], [22.48, 3.15, .5, Z + .97, .08, 0]]); W.pasang(K, 'sayap', { bahan: A, flap: [[.2, 2.2, .76], [3.9, 9.6, .76], [10, 15.6, .76], [16, 21.4, .74]], lebarGaris: .035, rusuk: [3.9, 12.8] });
  punuk(K, A, [[1.0, .62, .62, .5, Z + 1.05, 2.3], [2.2, .8, .8, .7, Z + 1.05, 2.1], [4.2, .76, .76, .7, Z + 1.05, 2.1], [6.2, .5, .5, .5, Z + 1.05]], [1.0, .54, .54, Z + 1.05, .7], { nama: 'nasel', bulat: true }); nosel(K, 0, 6.35, Z + 1.05, .47); K.add('pilon_nasel', sirip([[Z + .3, 1.9, 2.3, 0, .18], [Z + .42, 2.1, 2.6, 0, .16]], 6), A);
  DUA.forEach(([s, q]) => new Sirip([[Z + .2, 4.2, 2.9, s * xb, .09], [Z + 1.0, 4.9, 2.3, s * xb, .09], [5.42, 6.05, 1.35, s * xb, .08], [5.6, 6.3, .95, s * xb, .06]]).pasang(K, 'sirip_' + q, { bahan: A, kemudi: { z0: Z + 1.0, z1: 5.2, u: .72, part: true, id: 'kemudi' + q }, rusuk: [Z + 2] }));
  kaki(K, 'utama', cermin([[xb, 1.6]]), Z - .3, .46, .28, { kolom: [-.24, .24], tiang: .1, penopang: [.9, Z - .3] }); kaki(K, 'hidung', cermin([[xb, -4.6]]), Z - .4, .36, .2, { kolom: [0], tiang: .08, penopang: [.8, Z - .45] }); K.ulang('pintu_roda', kotak(.03, 1.3, .5), cermin([[xb + .42, 1.6, 1.25], [xb + .32, -4.6, 1.15]]), A);
});
/* ---------- DRONE ROKET 2019 ---------- 11,5 × 6,7 × 2,2 m. Ciri: seperti belati pipih hitam-abu tanpa mulut udara, sayap delta tipis berujung turun, dua sirip tegak pendek di ujung sayap, dua nosel roket besar + dua kecil, dijatuhkan dari pengebom. */
aset('drone-roket-19', { nama: 'Drone pengintai bertenaga roket 2019', kelompok: DS, acuan: 'WZ-8', tahun: 2019, ukuran: [6.7, 11.5, 2.2] }, K => {
  const A = CAT('#6b7378', .55, .1), B = CAT('#3b4044', .6, .08), Z = 1.12, T = new Tubuh(K, [[-5.6, .03, .03, .03, Z - .12], [-5.2, .16, .13, .08, Z - .11, 1.7], [-3.6, .52, .4, .2, Z - .06, 1.7, 3], [-1.6, .82, .62, .3, Z, 1.8, 3.4], [1.0, 1.0, .72, .36, Z, 2, 3.8], [3.6, 1.0, .66, .36, Z, 2.2, 3.8], [5.15, .84, .52, .34, Z, 2.6, 3.4]], { seg: 28 });
  T.buat(A, { warna: [['hidung', ANTARA(-20, -4.7), B], ['perut', BAWAH(Z - .16), B]] }); T.cincin('garis', [-3.4, -1.3, 1.2, 3.4], { lebar: .022, luar: .005 });
  const W = new Sayap([[.5, -2.6, 7.7, Z - .1, .035, 0], [1.1, -.6, 5.6, Z - .1, .045, 0], [2.75, 2.5, 2.2, Z - .1, .05, 0]]); W.pasang(K, 'sayap', { bahan: A, flap: [[1.15, 2.6, .8]], lebarGaris: .03, tepi: B, tepiU: .04, ujungLampu: false }); new Sayap([[2.74, 2.5, 2.2, Z - .1, .05, 0], [3.32, 3.75, .95, Z - .46, .05, 0], [3.35, 3.9, .7, Z - .47, .04, 0]]).pasang(K, 'ujung', { bahan: A });
  DUA.forEach(([s, q]) => new Sirip([[Z - .12, 2.75, 2.1, s * 2.05, .05], [2.14, 4.05, .85, s * 2.2, .05], [2.2, 4.2, .6, s * 2.21, .04]]).pasang(K, 'sirip_' + q, { bahan: A, kemudi: { z0: Z + .12, z1: 2.05, u: .72, part: true, id: 'kemudi' + q }, tepi: B }));
  K.ulang('roket', bubutY([[0, .1], [.14, .1], [.13, -.05], [.33, -.62], [.3, -.62], [.09, -.02], [0, -.02]], 0, 0, 0, 24), cermin([[.4, 5.2, Z + .06]]), PANAS); K.ulang('roket_kecil', bubutY([[0, .1], [.05, .1], [.11, -.24], [.09, -.24], [.03, .02], [0, .02]], 0, 0, 0, 16), cermin([[.4, 5.16, Z + .4]]), PANAS); K.add('pelat_buritan', T.padat(5.13, 5.16, .04), B);
  K.add('jendela_optik', `${T.kulit(-3.2, -2.2, .008, .02)} | intersect(${kotak(.4, .7, 1, 0, -2.7, Z - .5)})`, KACA); K.ulang('gantungan', kotak(.09, .3, .09, 0, 0, 0, .02), [[0, -.4, T.z(-.4) + .02], [0, 1.9, T.z(1.9) + .02]], LOGAM);
  rodaJet(K, B, [1.35, 2.3, Z - .15], [-2.6, Z - .15], .24, { ganda: true });
});

/* =====================================================================================================
   SAYAP TERBANG SILUMAN
   ===================================================================================================== */
/** sayap terbang tempur (GJ-11/GJ-21): lipat = x engsel lipatan sayap atau 0 */
function siluman11(K, { dek = false, xl = 0 }) {
  const A = dek ? CAT('#a3adb2', .55, .05) : CAT('#7d888e', .58, .06), B = dek ? CAT('#87929a', .58, .05) : CAT('#667076', .6, .06), Z = 1.62, le = x => -5.9 + x * 1.28;
  const st = [[0, le(0), 11.6, Z, .115], [1.1, le(1.1), 9.2, Z, .125], [2.9, le(2.9), 5.0, Z, .13, .003], [3.7, le(3.7), 4.55, Z, .115, .004], [6.75, le(6.75), 2.05, Z + .05, .1, .006], [7.2, le(7.2) + .15, 1.05, Z + .06, .08]];
  const W = new Sayap(st), dalam = xl ? [...st.filter(s => s[0] < xl), W.di(xl).slice()] : st; K.temp('sy', sayapTerbang(dalam));
  const naik = sayapTerbang(dalam.map(([x, y, c, z, t, m]) => [x, y, c, z + .07, t, m || 0]));
  const lubang = ruangRata(K, 'sy', naik, [{ x: -1.15, w: 1.0, y: .5, L: 3.4 }, { x: 1.15, w: 1.0, y: .5, L: 3.4 }], Z, .12, { bahan: B, isi: (x, y, z, q) => bomLuncur(K, 'bom_' + q, [[x, y, z - .32]], .15, 2.7, CAT('#9aa19b', .55)) });
  K.add('sayap', kurangi('_sy', lubang), A); garisSayapTerbang(K, st, { flap: xl ? [[3.0, xl - .12, .74], [xl + .15, 6.7, .7]] : [[3.0, 4.75, .74], [4.95, 6.7, .7]], rusuk: [2.95], tepi: [.028, B] }); if (xl) K.isi = K.isi.filter(q => !/^(sayap_garis|sayap_tepi)/.test(q.nama || ''));
  if (xl) {
    const luar = [W.di(xl + .015).slice(), ...st.filter(s => s[0] > xl + .05)]; new Sayap(luar).pasang(K, 'luar', { bahan: A, part: 'lipat', flap: [[xl + .15, 6.7, .7]], lebarGaris: .035, tepi: B, tepiU: .04, ujungLampu: true });
    DUA.forEach(([s, q]) => { K.part('lipat' + q, [s * xl, W.y(xl, .4), W.z(xl, .4) + .01], ['z', 0, s * 2.05]); K.add('engsel_' + q, silinder(.05, W.di(xl)[2] * .62, s * xl, W.y(xl, .47), W.z(xl, .4) - .02, 'y', 10), LOGAM); });
    K.temp('stb', sayapTerbang(new Sayap(dalam).gemuk(.008))); DUA.forEach(([s, q]) => { K.add('sayap_garis_' + q, `_stb | intersect(${W.pita(s, 3.0, xl - .12, .74, null, .05)})`, GARIS); K.add('sayap_tepi_' + q, `_stb | intersect(${W.pita(s, .001, xl - .02, -.1, .028)})`, B); });
  }
  punuk(K, A, [[-3.55, .5, .3, .3, Z + .3, 2.4], [-2.4, .95, .78, .3, Z + .3, 2.2], [-.2, 1.05, .82, .3, Z + .28, 2.2], [2.4, .86, .5, .3, Z + .2, 2.2], [4.7, .62, .1, .2, Z + .12]], [-3.4, .66, .4, Z + .5, 1.5], { gigi: .55 });
  K.add('buang', kotak(1.05, 1.0, .04, 0, 4.7, Z + .19, 0, [-8, 0, 0]), PANAS); K.add('buang_bibir', `${prismaZ([[-.6, 4.15], [.6, 4.15], [.52, 5.25], [0, 5.6], [-.52, 5.25]], Z + .05, Z + .2)} | cut(${kotak(1.0, 1.4, .2, 0, 4.8, Z + .25)})`, B);
  mata(K, 0, -4.35, Z - .42, .17, { dudukan: false }); K.add('sensor', prismaZ([[-.16, -5.25], [.16, -5.25], [.24, -4.85], [-.24, -4.85]], Z - .24, Z - .12), KACA);
  rodaJet(K, A, [2.15, 1.7, Z], [-3.3, Z - .1], dek ? .4 : .37, { ganda: true, penopang: dek });
  if (dek) { kait(K, 3.4, Z - .55, 1.9); K.add('batang_katapel', `${pipa([[0, -3.45, .5], [0, -4.05, .16]], .035)} | add(${kotak(.26, .1, .06, 0, -4.08, .14, .015)})`, HITAM); }
}
/* ---------- DRONE SILUMAN TEMPUR 2019 ---------- 11,6 × 14,4 × 2,7 m. Ciri: sayap terbang tajam seperti mata panah dengan tepi belakang bergerigi W, punuk bermulut udara bergigi di hidung, nosel tersembunyi, dua ruang bom di perut. */
aset('drone-siluman-tempur-19', { nama: 'Drone siluman tempur Tiongkok 2019', kelompok: DS, acuan: 'GJ-11', tahun: 2019, ukuran: [14.4, 11.6, 2.7] }, K => siluman11(K, {}));
/* ---------- DRONE SILUMAN KAPAL SERBU 2025 ---------- 11,6 × 14,4 × 2,7 m. Ciri: saudara laut: warna abu terang, sayap luar melipat ke atas, kait pendaratan di ekor, batang katapel di roda hidung kembar, kaki roda kekar. */
aset('drone-siluman-dek-25', { nama: 'Drone siluman kapal serbu 2025', kelompok: DS, acuan: 'GJ-21 (ukuran perkiraan, dari GJ-11)', tahun: 2025, ukuran: [14.4, 11.6, 2.7] }, K => siluman11(K, { dek: true, xl: 4.35 }));
/* ---------- DRONE SILUMAN LEBAR 2024 ---------- 10 × 26 × 2,9 m. Ciri: badan tengah belah ketupat dengan sayap luar sangat panjang dan ramping, tanpa ekor, mulut udara di punggung depan, tepi belakang W lebar, warna abu gelap dua nada. */
aset('drone-siluman-lebar-24', { nama: 'Drone siluman sayap lebar 2024', kelompok: DS, acuan: 'CH-7 (tinggi perkiraan)', tahun: 2024, ukuran: [26, 10, 2.9] }, K => {
  const A = CAT('#8b959a', .57, .06), B = CAT('#707a80', .6, .06), Z = 1.75, le = x => (x < 2.6 ? -4.95 + x * 1.15 : -1.96 + (x - 2.6) * .56);
  const st = [[0, le(0), 9.8, Z, .15], [1.2, le(1.2), 7.3, Z, .155], [2.6, le(2.6), 3.6, Z, .16, .004], [4.0, le(4), 2.35, Z + .04, .14, .01], [12.5, le(12.5), 1.15, Z + .38, .12, .012], [13, le(13) + .1, .6, Z + .4, .08]]; K.temp('sy', sayapTerbang(st));
  const lubang = ruangRata(K, 'sy', sayapTerbang(st.map(([x, y, c, z, t, m]) => [x, y, c, z + .07, t, m || 0])), [{ x: 0, w: 1.3, y: .7, L: 3.0 }], Z, .1, { bahan: B, isi: (x, y, z) => bomLuncur(K, 'bom', [[-.3, y, z - .34], [.3, y, z - .34]], .13, 2.4, CAT('#9aa19b', .55)) });
  K.add('sayap', kurangi('_sy', lubang), A); garisSayapTerbang(K, st, { flap: [[3.0, 5.6, .72], [5.9, 9.0, .72], [9.3, 12.3, .7]], rusuk: [2.65, 5.75], tepi: [.03, B] });
  punuk(K, A, [[-3.2, .5, .28, .3, Z + .4, 2.4], [-2.1, .92, .74, .3, Z + .4, 2.2], [-.2, 1.0, .76, .3, Z + .36, 2.2], [2.2, .76, .42, .3, Z + .26], [3.9, .5, .08, .2, Z + .14]], [-3.05, .6, .36, Z + .62, 1.3], { gigi: .4 }); K.add('buang', kotak(.85, .7, .04, 0, 3.95, Z + .17, 0, [-7, 0, 0]), PANAS);
  mata(K, 0, -3.35, Z - .5, .2, { dudukan: false }); rodaJet(K, A, [1.75, 1.2, Z], [-2.6, Z - .1], .34, { ganda: true }); K.ulang('antena', silinder(.16, .03, 0, 0, 0, 'z', 16), [[0, .5, Z + 1.13]], B);
});

/* =====================================================================================================
   DRONE TEMPUR DAN PENDAMPING
   ===================================================================================================== */
/* ---------- DRONE PENDAMPING 2022 ---------- 10 × 7 × 2,9 m (perkiraan). Ciri: hidung landak berkaca sensor di dagu, badan bersegi dengan mulut udara di kedua sisi, dua nosel kecil, sayap trapesium rendah, ekor V, ruang perut berisi drone tabung. */
aset('drone-pendamping-22', { nama: 'Drone pendamping jet Tiongkok 2022', kelompok: DS, acuan: 'FH-97A (ukuran perkiraan)', tahun: 2022, ukuran: [7, 10, 2.9] }, K => {
  const A = CAT('#8d989e', .55, .07), B = CAT('#6d777e', .58, .07), Z = 1.42, T = new Tubuh(K, [[-5, .04, .03, .03, Z - .06], [-4.8, .26, .15, .13, Z - .05, 1.4], [-3.6, .62, .42, .32, Z, 1.35, 1.5], [-2.2, .82, .54, .44, Z, 1.45, 1.8], [.5, .9, .54, .5, Z, 1.6, 2.4], [3.0, .86, .46, .46, Z, 1.8, 2.4], [4.5, .62, .34, .3, Z + .06, 2.2, 2.6]], { seg: 28 }); ruangBom(K, T, -1.5, .9, .42, .55, { bahan: B });
  T.buat(A, { warna: [['hidung', ANTARA(-20, -4.1), B]] }); T.cincin('garis', [-3.2, 1.7, 3.4], { lebar: .02, luar: .005 });
  K.ulang('tabung', silinder(.075, 2.0, 0, 0, 0, 'y', 14), deret(-.27, .27, 4).flatMap(x => [[x, -.3, Z - .34], [x, -.3, Z - .15]]), CAT('#5f665c', .6)); K.ulang('tabung_tutup', silinder(.066, .03, 0, 0, 0, 'y', 14), deret(-.27, .27, 4).flatMap(x => [[x, -1.31, Z - .34], [x, -1.31, Z - .15]]), HITAM);
  corongSisi(K, A, .72, Z - .02, { y0: -1.9, y1: 3.4, w: .44, h0: -.42, h1: .26, sapu: .35, kait: .3 });
  const W = new Sayap([[.8, -.7, 2.7, Z - .16, .055, .003], [3.3, 1.3, 1.05, Z - .1, .05, .003], [3.5, 1.5, .7, Z - .1, .04, 0]]); W.pasang(K, 'sayap', { bahan: A, flap: [[1.25, 3.15, .75]], lebarGaris: .022, tepi: B }); ekorV(K, 'ekor', { x: .55, y: 2.75, z: Z + .22, c0: 1.7, c1: .8, L: 1.52, sapu: 1.05, miring: 38, t: .055, bahan: A });
  nosel(K, [-.27, .27], 4.62, Z + .05, .22); K.add('sensor', `${prismaZ([[-.14, -3.95], [.14, -3.95], [.2, -3.55], [-.2, -3.55]], Z - .42, Z - .2)} | bevel(sharp,.03)`, KACA); rodaJet(K, A, [1.05, 1.7, Z - .2], [-2.7, Z - .35], .28);
});
/** Badan drone pendamping 2025 bermulut punggung. o: sayapSt, V, mulut = y mulut, bay */
function pendamping12(K, { A, B, sayapSt, flap, V, mulut, bay = false, st, Z, sensor = false, mulutW = .42 }) {
  const T = new Tubuh(K, st, { seg: 30 }), y1 = st.at(-1)[0]; if (bay) ruangBom(K, T, -1.3, 1.5, .46, .52, { bahan: B }); T.buat(A, { warna: [['radom', ANTARA(-20, st[0][0] + 1.05), B]] }); T.cincin('garis', [st[0][0] + 2.0, 1.9, 3.4], { lebar: .02, luar: .005 });
  if (bay) { K.ulang('rudal', `${badan([[-1.2, .01, .01, .01, 0], [-1.0, .06, .06, .06, 0], [-.7, .085, .085, .085, 0], [1.2, .085, .085, .085, 0]], { seg: 12, n: 2 })} | add(${kotak(.34, .2, .012, 0, 1.05, 0, 0, [0, 45, 0])}) | add(${kotak(.34, .2, .012, 0, 1.05, 0, 0, [0, -45, 0])})`, [[-.2, .1, Z - .22], [.2, .1, Z - .22]], RUDAL); }
  const W = new Sayap(sayapSt); W.pasang(K, 'sayap', { bahan: A, flap, lebarGaris: .022, tepi: B }); ekorV(K, 'ekor', { t: .055, bahan: A, ...V });
  const zm = T.z(mulut + 1), h = .36; punuk(K, A, [[mulut, mulutW, h, .25, zm - .1, 2.4], [mulut + .9, mulutW + .1, h + .06, .25, zm - .1, 2.4], [mulut + 2.4, mulutW + .04, h * .62, .25, zm - .12, 2.4], [y1 - .5, mulutW * .7, .06, .2, T.z(y1 - .5) - .04]], [mulut, mulutW - .05, h - .06, zm - .02, .8], { gigi: .24 });
  nosel(K, 0, y1 + .08, st.at(-1)[4], .33); mata(K, 0, st[0][0] + 1.75, T.z(st[0][0] + 1.75, 0, -1) - .02, .12, { dudukan: false }); if (sensor) K.add('sensor', `${prismaZ([[-.13, st[0][0] + 1.0], [.13, st[0][0] + 1.0], [.22, st[0][0] + 1.4], [-.22, st[0][0] + 1.4]], Z - .4, Z - .12)} | bevel(sharp,.03)`, KACA);
  return { T, W };
}
/* ---------- DRONE PENDAMPING SAYAP SAPU 2025 ---------- 9,8 × 7,4 × 2,9 m (perkiraan). Ciri: mulut udara tunggal di punggung depan, sayap bersapu biasa, dua sirip ekor condong ke luar, ruang senjata di perut (dua rudal), kaca sensor di bawah hidung. */
aset('drone-pendamping-sapu-25', { nama: 'Drone pendamping jet sayap sapu 2025', kelompok: DS, acuan: 'GJ-12 tipe berruang senjata (ukuran perkiraan)', tahun: 2025, ukuran: [7.4, 9.8, 2.85] }, K => {
  const Z = 1.4, A = CAT('#98a3a9', .55, .06), B = CAT('#76828a', .58, .06); pendamping12(K, { A, B, Z, st: [[-4.9, .04, .03, .03, Z - .06], [-4.6, .26, .15, .12, Z - .05, 1.35], [-3.4, .68, .42, .32, Z, 1.3, 1.5], [-1.8, .9, .52, .46, Z, 1.35, 1.8], [.8, .96, .52, .5, Z, 1.45, 2.4], [3.2, .8, .46, .44, Z + .02, 1.6, 2.2], [4.6, .44, .36, .34, Z + .06]], sayapSt: [[.6, -.95, 2.75, Z - .02, .055, .003], [3.45, 1.3, 1.1, Z, .05, .003], [3.7, 1.55, .7, Z, .04, 0]], flap: [[1.05, 3.3, .75]], V: { x: .5, y: 2.9, z: Z + .28, c0: 1.6, c1: .75, L: 1.45, sapu: 1.0, miring: 33 }, mulut: -1.9, bay: true, sensor: true });
  rodaJet(K, A, [1.1, 1.95, Z - .15], [-2.7, Z - .3], .28);
});
/* ---------- DRONE PENDAMPING SAYAP LAMBDA 2025 ---------- 9,8 × 8 × 2,8 m (perkiraan). Ciri: sayap lambda (tepi belakang patah), mulut udara punggung jauh lebih ke belakang, sirip ekor condong rendah, tanpa ruang senjata: senjata digantung di sayap. */
aset('drone-pendamping-lambda-25', { nama: 'Drone pendamping jet sayap lambda 2025', kelompok: DS, acuan: 'GJ-12 tipe sayap lambda (ukuran perkiraan)', tahun: 2025, ukuran: [8, 9.8, 2.75] }, K => {
  const Z = 1.4, A = CAT('#7c888f', .57, .06), B = CAT('#626d74', .6, .06), { W } = pendamping12(K, { A, B, Z, st: [[-4.9, .05, .03, .03, Z - .04], [-4.65, .32, .15, .12, Z - .04, 1.35], [-3.5, .74, .42, .3, Z, 1.25, 1.35], [-1.8, .92, .56, .4, Z, 1.3, 1.45], [.8, 1.0, .58, .44, Z, 1.35, 1.6], [3.2, .8, .48, .4, Z + .02, 1.5, 1.8], [4.6, .44, .36, .34, Z + .06]], sayapSt: [[.55, -1.7, 4.4, Z - .02, .045, .002], [1.7, -.45, 2.05, Z, .055, .003], [3.75, 1.2, .95, Z + .02, .05, .003], [4.0, 1.45, .55, Z + .02, .04, 0]], flap: [[1.75, 3.6, .74]], V: { x: .5, y: 2.95, z: Z + .26, c0: 1.55, c1: .7, L: 1.5, sapu: 1.05, miring: 42 }, mulut: -.55, mulutW: .4, sensor: true });
  gantung(K, W, [2.35], { R: .085, L: 2.3, u: .4, turun: .28, bahan: RUDAL }); rodaJet(K, A, [1.15, 1.95, Z - .15], [-2.7, Z - .25], .28);
});
/** Drone tempur tanpa ekor seukuran jet (parade 2025). lipat = x engsel */
function tempur25(K, { A, B, st, Z, W0, flap, corong, noselR, lipat = 0, bayY, roda: g, sondeY = null }) {
  const T = new Tubuh(K, st, { seg: 32 }), y1 = st.at(-1)[0]; ruangBom(K, T, bayY[0], bayY[1], .62, .7, { bahan: B }); T.buat(A, { warna: [['radom', ANTARA(-30, st[0][0] + 1.9), B]] }); T.cincin('garis', [st[0][0] + 3.6, (bayY[1] + y1) / 2 + .2, y1 - 1.4], { lebar: .025, luar: .005 });
  K.ulang('rudal', `${badan([[-1.55, .01, .01, .01, 0], [-1.3, .07, .07, .07, 0], [-.9, .1, .1, .1, 0], [1.55, .1, .1, .1, 0]], { seg: 12, n: 2 })} | add(${kotak(.42, .26, .014, 0, 1.38, 0, 0, [0, 45, 0])}) | add(${kotak(.42, .26, .014, 0, 1.38, 0, 0, [0, -45, 0])})`, [-.36, 0, .36].map(x => [x, (bayY[0] + bayY[1]) / 2, T.z(0, 0, -1) + .34]), RUDAL);
  const W = new Sayap(W0); if (lipat) { new Sayap([...W0.filter(s => s[0] < lipat), W.di(lipat).slice()]).pasang(K, 'sayap', { bahan: A, flap: flap[0], lebarGaris: .03, tepi: B, tepiU: .03, ujungLampu: false }); new Sayap([W.di(lipat + .02).slice(), ...W0.filter(s => s[0] > lipat + .05)]).pasang(K, 'luar', { bahan: A, part: 'lipat', flap: flap[1], lebarGaris: .03, tepi: B, tepiU: .03 }); DUA.forEach(([s, q]) => { K.part('lipat' + q, [s * lipat, W.y(lipat, .4), W.z(lipat, .4)], ['z', 0, s * 2.0]); K.add('engsel_' + q, silinder(.05, W.di(lipat)[2] * .55, s * lipat, W.y(lipat, .45), W.z(lipat, .4) - .02, 'y', 10), LOGAM); }); } else W.pasang(K, 'sayap', { bahan: A, flap: flap.flat(), lebarGaris: .03, tepi: B, tepiU: .03 });
  corongSisi(K, A, ...corong); nosel(K, 0, y1 + .2, st.at(-1)[4], noselR, { L: noselR * 2 }); K.add('sensor', `${prismaZ([[-.18, st[0][0] + 1.5], [.18, st[0][0] + 1.5], [.3, st[0][0] + 2.1], [-.3, st[0][0] + 2.1]], T.z(st[0][0] + 1.8, 0, -1) - .14, Z)} | bevel(sharp,.04) | cut(${T.padat()})`, KACA); if (sondeY) K.add('sonde', pipa([[0, st[0][0] + .06, st[0][4]], [0, sondeY, st[0][4]]], .022), GELAP);
  rodaJet(K, A, g[0], g[1], g[2], { ganda: true, penopang: true }); K.ulang('antena', silinder(.14, .02, 0, 0, 0, 'z', 16), [[0, -.6, T.z(-.6) + .004]], B); return { T, W };
}
/* ---------- DRONE TEMPUR SAYAP BELAH KETUPAT 2025 ---------- 16,2 × 10 × 2,9 m (perkiraan dari citra satelit). Ciri: seukuran jet tempur, tanpa kokpit dan tanpa sirip apa pun, sayap belah ketupat, mulut udara bergembung di kedua sisi, hidung pipih, satu nosel, ruang rudal di perut. */
aset('drone-tempur-ketupat-25', { nama: 'Drone tempur sayap belah ketupat 2025', kelompok: DS, acuan: 'Drone unggul udara parade 2025 tipe A (ukuran perkiraan)', tahun: 2025, ukuran: [10, 16.2, 2.9] }, K => {
  const Z = 1.95, A = CAT('#7f8b92', .57, .07), B = CAT('#646f76', .6, .07); tempur25(K, { A, B, Z, st: [[-8.1, .05, .04, .04, Z - .14], [-7.6, .42, .16, .14, Z - .12, 1.35], [-5.6, 1.02, .52, .4, Z - .04, 1.3, 1.4], [-3.4, 1.4, .84, .6, Z, 1.35, 1.6], [-.4, 1.62, .94, .74, Z, 1.4, 2.4], [3, 1.6, .84, .74, Z, 1.5, 2.4], [6.2, 1.14, .66, .6, Z + .04, 1.7, 2.2], [7.4, .72, .6, .56, Z + .06]], W0: [[1.3, -2.15, 8.5, Z + .02, .045, .001], [3.2, .55, 4.65, Z + .02, .045, .002], [4.75, 2.75, 1.6, Z + .02, .042, .002], [5.0, 3.15, 1.0, Z + .02, .035, 0]], flap: [[[2.0, 3.1, .86], [3.3, 4.6, .74]]], corong: [1.26, Z, { y0: -3.3, y1: 4.6, w: .66, h0: -.62, h1: .4, sapu: .3, kait: .25, dalam: .4 }], noselR: .55, bayY: [-1.9, 1.7], roda: [[1.6, 2.6, Z - .3], [-4.3, Z - .35], .42], sondeY: -8.1 });
  K.ulang('gembung', badan([[-.95, .02, .06, .06, 0], [-.35, .15, .3, .34, 0], [.5, .06, .3, .34, 0]], { seg: 14, n: 3 }), cermin([[1.28, -3.1, Z - .1]]), A);
});
/* ---------- DRONE TEMPUR SAYAP LAMBDA 2025 ---------- 14,7 × 10,3 × 2,9 m (perkiraan). Ciri: sayap lambda yang bisa dilipat untuk kapal, mulut udara kotak miring di sisi, hidung lebih runcing, kait pendaratan, tanpa sirip tegak. */
aset('drone-tempur-lambda-25', { nama: 'Drone tempur sayap lambda 2025', kelompok: DS, acuan: 'Drone unggul udara parade 2025 tipe B (ukuran perkiraan)', tahun: 2025, ukuran: [10.3, 14.7, 2.85] }, K => {
  const Z = 1.9, A = CAT('#9ba6ab', .55, .06), B = CAT('#7a868d', .58, .06); tempur25(K, { A, B, Z, st: [[-7.35, .04, .04, .04, Z - .12], [-6.8, .36, .22, .18, Z - .1, 1.4], [-5.0, .92, .6, .44, Z - .02, 1.3, 1.45], [-3.0, 1.24, .86, .6, Z, 1.35, 1.7], [-.2, 1.44, .92, .72, Z, 1.4, 2.4], [3, 1.42, .8, .72, Z, 1.5, 2.4], [5.6, 1.04, .64, .58, Z + .04, 1.7, 2.2], [6.6, .68, .58, .54, Z + .06]], W0: [[.9, -1.9, 7.4, Z + .06, .045, .001], [2.3, .25, 3.35, Z + .06, .05, .002], [4.85, 3.1, 1.45, Z + .06, .045, .003], [5.15, 3.5, .85, Z + .06, .035, 0]], lipat: 2.75, flap: [[[1.35, 2.2, .86]], [[2.95, 4.75, .74]]], corong: [1.12, Z + .02, { y0: -2.7, y1: 4.2, w: .62, h0: -.62, h1: .42, sapu: .75, kait: .6, dalam: .35 }], noselR: .52, bayY: [-1.5, 1.9], roda: [[1.45, 2.5, Z - .3], [-3.9, Z - .35], .42] });
  kait(K, 4.0, Z - .72, 2.0);
});
/* ---------- INDUK DRONE 2025 ---------- 16,35 × 25 × 5 m. Ciri: pesawat angkut kecil tanpa kokpit: sayap lurus tinggi berujung tegak, satu mesin jet di atas punggung belakang, ekor H (dua sirip di ujung stabilo), delapan gantungan, modul sarang berisi puluhan drone kecil di perut. */
aset('drone-induk-25', { nama: 'Induk pembawa kawanan drone 2025', kelompok: DS, acuan: 'Jiu Tian / Jiutian SS-UAV (tinggi perkiraan)', tahun: 2025, ukuran: [25, 16.35, 4.9] }, K => {
  const A = CAT('#a9b3b6', .54, .05), B = CAT('#87929a', .57, .05), Z = 2.15, T = new Tubuh(K, [[-8.1, .06, .06, .06, Z - .1], [-7.8, .55, .5, .5, Z - .08], [-6.8, .95, .92, .86, Z, 2.4], [-5.2, 1.1, 1.12, 1.0, Z, 2.8], [-3, 1.1, 1.14, 1.05, Z, 3.4], [2.8, 1.1, 1.12, 1.05, Z, 3.4], [5.4, .8, .92, .6, Z + .2, 2.6], [7.4, .4, .5, .3, Z + .56]], { seg: 32 });
  const by = [-2.5, 2.1], bz = [Z - 1.12, Z - .22]; T.lubang.push(kotak(4, by[1] - by[0], bz[1] - bz[0], 0, (by[0] + by[1]) / 2, (bz[0] + bz[1]) / 2)); T.pintu2.push([by[0], by[1], kotak(4, by[1] - by[0], bz[1] - bz[0], 0, (by[0] + by[1]) / 2, (bz[0] + bz[1]) / 2)]);
  T.buat(A, { warna: [['radom', ANTARA(-30, -6.9), B]] }); T.cincin('garis', [-5.6, -3.4, 3.2, 5.2], { lebar: .025, luar: .005 });
  // modul sarang: rangka + sel berisi drone kecil; dua daun samping berengsel di atas
  const yc = (by[0] + by[1]) / 2, Ly = by[1] - by[0]; K.add('sarang', `${kotak(1.7, Ly - .03, .86, 0, yc, Z - .67, .02)} | cut(${satukan([-1, 1].flatMap(s => deret(by[0] + .33, by[1] - .33, 7).flatMap(y => [Z - .88, Z - .47].map(z => kotak(.72, .5, .34, s * .6, y, z)))))})`, CAT('#c5c8bf', .75));
  const bd = badan([[-.2, .02, .02, .02, 0], [-.14, .05, .06, .06, 0], [.14, .05, .06, .06, 0], [.2, .03, .03, .03, 0]], { seg: 10, n: 1 }); const sel = DUA.flatMap(([s]) => deret(by[0] + .33, by[1] - .33, 7).flatMap(y => [Z - .92, Z - .51].map(z => [s * .62, y, z])));
  K.ulang('drone_kecil', `${bd} | add(${kotak(.56, .06, .015, 0, -.04, .06)}) | add(${kotak(.24, .05, .012, 0, .16, .03)})`, sel, CAT('#5c645c', .6));
  DUA.forEach(([s, q]) => { K.add(`r_sarang${q}_daun`, `${kotak(.05, Ly - .04, .9, s * 1.075, yc, Z - .67, .012)}`, B); K.ulang(`r_sarang${q}_rusuk`, kotak(.03, .05, .84), deret(by[0] + .5, by[1] - .5, 5).map(y => [s * 1.11, y, Z - .67]), A); K.part('sarang' + q, [s * 1.08, yc, Z - .22], ['z', 0, s * 1.75]); });
  const W = new Sayap([[.6, -1.75, 2.65, Z + 1.02, .14, .02], [3.4, -1.5, 2.3, Z + 1.06, .14, .02], [11.8, -.25, 1.0, Z + 1.2, .12, .015], [12.25, -.1, .7, Z + 1.21, .09, 0]]); W.pasang(K, 'sayap', { bahan: A, flap: [[1.4, 5.6, .74], [6.0, 8.6, .74], [8.9, 11.6, .72]], lebarGaris: .035, rusuk: [3.4, 7.4] }); DUA.forEach(([s, q]) => K.add('ujung_' + q, sirip([[Z + 1.2, -.1, .7, s * 12.24, .1], [Z + 1.75, .35, .36, s * 12.4, .09]], 6), A)); K.add('punggung', badan([[-2.6, .3, .06, .3, Z + 1.0], [-1.6, .95, .24, .3, Z + 1.0, 2.8], [.8, .95, .24, .3, Z + 1.0, 2.8], [2.2, .3, .06, .3, Z + .9]], { seg: 20, n: 3 }), A);
  punuk(K, A, [[1.9, .56, .56, .54, Z + 1.75], [2.8, .72, .72, .7, Z + 1.75], [5.0, .7, .7, .68, Z + 1.75], [7.0, .46, .46, .46, Z + 1.75]], [1.9, .49, .49, Z + 1.75, .7], { nama: 'nasel', bulat: true }); nosel(K, 0, 7.1, Z + 1.75, .44); K.add('pilon_nasel', sirip([[Z + .8, 2.7, 3.9, 0, .12], [Z + 1.12, 2.8, 3.6, 0, .12]], 6), A);
  new Sayap([[.05, 6.35, 1.35, Z + .72, .1, 0], [3.2, 6.65, 1.0, Z + .78, .1, 0]]).pasang(K, 'stabilo', { bahan: A, kemudi: { id: 'elev', x0: .5, x1: 3.0, u: .7 } }); DUA.forEach(([s, q]) => new Sirip([[Z + .3, 6.95, .8, s * 3.2, .09], [Z + .78, 6.45, 1.35, s * 3.2, .09], [Z + 2.55, 7.2, .8, s * 3.2, .08], [Z + 2.72, 7.4, .55, s * 3.2, .06]]).pasang(K, 'sirip_' + q, { bahan: A, kemudi: { z0: Z + .95, z1: Z + 2.45, u: .7, part: true, id: 'kemudi' + q } }));
  gantung(K, W, [2.5, 3.6], { nama: 'bom', R: .19, L: 2.9, turun: .5, bahan: BOM }); gantung(K, W, [4.8, 6.0], { R: .1, L: 2.6, turun: .4, bahan: RUDAL }); mata(K, 0, -6.6, T.z(-6.6, 0, -1) - .16, .3);
  DUA.forEach(([s, q]) => K.add('gondola_' + q, badan([[2.0, .06, .06, .06, Z - .7], [2.5, .3, .34, .3, Z - .7, 2.6], [4.2, .3, .34, .3, Z - .7, 2.6], [5.0, .06, .06, .06, Z - .55]], { seg: 16, n: 2, xc: s * 1.05 }), A)); kaki(K, 'utama', cermin([[1.35, 3.0]]), Z - .5, .44, .28, { kolom: [0], tiang: .1 }); kaki(K, 'hidung', [[0, -5.6]], Z - .75, .34, .2, { kolom: [-.2, .2], tiang: .08, penopang: [.8, Z - .8] }); bilahAntena(K, 'antena', T, [-4.4, -3.6], { h: .3 });
});
if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-drone-4.mjs', ASET);
