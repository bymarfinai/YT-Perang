// Kit alutsista: helikopter, bagian 7 = isi ruang lengkap (`<kunci>-dalam`) untuk lima wakil keluarga.
// Luarnya (kit 1, 5, 6) sudah berisi kursi awak, panel, sekat, lantai, dan bangku. Berkas di sini menambah lapisan dinding, rusuk, jaring bangku,
// pipa & kabel langit-langit, tali terjun, rol muatan, barang gantung, alat awak, dan rincian kokpit. Titik asal & koordinat = berkas luarnya.
// Bagian yang menempel di dinding sisi x negatif bernama r_bukaa_*, yang menempel di pintu landai bernama r_ramp_*: ikut hilang/bergerak bersama kulitnya.
import { tulis, radio, pemadam, petiPeluru, kotakAlat, ransel, lampuKabin } from './alat-perang.mjs';
import {
  RAKITAN, Heli, gab, tumpul, ALU, HIJAU, KUNING, prismaX, prismaZ, kotak, silinder, bola, pipa, bubut, bubutY, deret, lingkar, lengkung, DUA, CAT, M, hex, P,
  HITAM, BENING, KANVAS, KANVAS_TUA, KROM, KARET, BESI, SENJATA, LAMPU_MERAH,
} from './kit-alut-heli-alat.mjs';
import './kit-alut-heli.mjs';
import './kit-alut-heli-5.mjs';
import './kit-alut-heli-6.mjs';
const ASET = {};
export const DATA = {};
const JARING = M('canvas', hex('#9c3b2a'), .95), KRIM = M('canvas', hex('#cfc8ae'), .95), KERTAS = M('plaster', hex('#e6dcc0'), .8), JARUM = CAT('#a63822'), MERAH = CAT('#b0302a', .5);
const PILIH = { l: 'r_bukaa_', r: '' };

/** dalam(kunci, buat): D = rakitan isi, E = rakitan luarnya */
const dalam = (kunci, buat) => {
  const E = RAKITAN[kunci], D = new Heli(kunci);
  Object.assign(D, { lam: E.lam, ruang: null, D: E.D, B: E.B, G: E.G });
  buat(D, E);
  ASET[`${kunci}-dalam`] = () => D.baris;
};

/* ---------- lapisan dinding & rangka ---------- */
/** selimut peredam di dinding + rusuk badan + balok langit-langit; ys = letak rusuk; belah = batas potong sisi kiri */
function dinding(D, E, { y: [a, b], z, langit, ys, bahan, t = .045, tebal = .018, tinggi = .05, balok = true, belah }) {
  const lam = E.lam, kulit = d => lam.loft(-t - d, a - .05, b + .05), batas = kotak(9, b - a, langit - z, 0, (a + b) / 2, (langit + z) / 2 + .001), bolong = gab(E.lubangKulit);
  D.temp('luar', `${lam.loft(-t + .004, a, b)} | intersect(${batas})`);
  D.temp('bolong', bolong);
  D.temp('selimut', `_luar | cut(${kulit(tebal)}) | cut(_bolong) | cut(${gab(ys.map(y => kotak(9, .05, 9, 0, y, 2)))})`);
  D.temp('rusuk', `_luar | cut(${kulit(tinggi)}) | cut(_bolong) | intersect(${gab(ys.map(y => kotak(9, .042, 9, 0, y, 2)))})`);
  const W = kotak(8, belah[1] - belah[0], 9, -4.35, (belah[0] + belah[1]) / 2, 2);
  [['pelapis', '_selimut', bahan], ['rusuk', '_rusuk', D.G]].forEach(([n, q, m]) => { D.add(`r_bukaa_${n}`, `${q} | intersect(${W})`, m); D.add(n, `${q} | cut(${W})`, m); });
  // jahitan mendatar selimut: kancing kain
  const diJendela = (s, y, zz) => E.jendela.some(j => j.jenis === 'x' && j.S.includes(s) && y > Math.min(...j.poli.map(p => p[0])) - .05 && y < Math.max(...j.poli.map(p => p[0])) + .05 && zz > Math.min(...j.poli.map(p => p[1])) - .05 && zz < Math.max(...j.poli.map(p => p[1])) + .05);
  const kancing = ys.slice(1).flatMap((y, i) => [z + .35, z + 1.15].flatMap(zz => DUA.flatMap(([s, n]) => [.28, .72].map(u => [n, s, ys[i] + (y - ys[i]) * u, zz]))));
  DUA.forEach(([s, n]) => D.ulang(`${PILIH[n]}kancing`, `${bubut([[0, 0], [.02, 0], [.014, .008], [0, .01]], 8)} | rot(0,${s * -90},0)`, kancing.filter(q => q[0] === n && !diJendela(q[1], q[2], q[3])).map(([, , y, zz]) => [s * (lam.x(y, zz, -t) - tebal), y, zz]), D.G));
  if (balok) ys.forEach(y => { const w = lam.x(y, langit - .03, -t - .01); D.add('balok_atap', `${kotak(2 * w, .05, .06, 0, y, langit - .028)}`, D.G); });
}
/** pipa minyak, kabel, dan tali terjun di langit-langit */
function atap(D, { y: [a, b], langit, x, klem, tali = .34, lampu = [], pipaX = [0, .05, .1] }) {
  DUA.forEach(([s, n]) => {
    pipaX.forEach((d, i) => D.add(`pipa_atap_${n}`, pipa([[s * (x - d), a, langit - .085], [s * (x - d), b, langit - .085]], [.018, .013, .016][i]), [ALU, HITAM, BESI][i]));
    D.ulang(`pipa_klem_${n}`, kotak(.17, .03, .05, 0, 0, 0, .008), klem.map(y => [s * (x - .05), y, langit - .083]), D.G);
    if (tali) {
      D.add(`tali_terjun_${n}`, pipa([[s * tali, a + .05, langit - .2], [s * tali, b - .05, langit - .2]], .009), KROM);
      D.ulang(`tali_gantungan_${n}`, `${pipa([[0, 0, 0], [0, 0, .17]], .01)} | add(${silinder(.022, .06, 0, 0, 0, 'y', 10)})`, klem.map(y => [s * tali, y, langit - .2]), BESI);
      D.ulang(`tali_kait_${n}`, `${pipa([[0, 0, .015], [.022, 0, -.02], [0, 0, -.06], [-.022, 0, -.02], [0, 0, .015]], .006)} | add(${kotak(.028, .008, .3, 0, 0, -.2)})`, [0, 1, 2].map(i => [s * tali, a + .3 + i * .07, langit - .2]), KUNING);
    }
  });
  lampu.forEach(y => D.taruh('lampu', [0, y, langit], 0, lampuKabin(), 1.1));
}
/** anyaman pita di bangku pasukan (menempel kanvas bangku luar): titik sama dengan bangku */
function jaring(D, E, titik, h = .44, w = .46, bahan = JARING) {
  const T = titik.map(([x, y, z, p]) => [Math.abs(p) === 90 ? E.rapat(x, y, z) : x, y, z]), put = titik.map(q => [0, 0, q[3]]);
  const tegak = [-.17, -.06, .06, .17].map(x => `${kotak(.032, .012, .56, x, .199, h + .32, 0, [-6, 0, 0])} | add(${kotak(.032, .4, .01, x, 0, h + .021)})`);
  const datar = [-.17, 0, .17].map(u => `${kotak(w - .02, .012, .032, 0, .1965 + u * .105, h + .32 + u, 0, [-6, 0, 0])}`).concat([-.1, .06].map(y => kotak(w - .02, .032, .01, 0, y, h + .023)));
  D.ulang('jaring_bangku', gab([...tegak, ...datar]), T, bahan, put);
  D.ulang('gesper_bangku', kotak(.07, .05, .02, 0, 0, 0, .006), titik.map(([, y, z, p], i) => { const a = (p * Math.PI) / 180, [x] = T[i]; return [x + .08 * Math.sin(a), y - .08 * Math.cos(a), z + h + .036]; }), KROM, put);
}
/** cincin ikat muatan di lantai */
const cincin = (D, titik) => {
  D.ulang('cincin_ikat', `${bubut([[0, 0], [.06, 0], [.055, .01], [0, .012]], 14)} | add(torus(0.032,0.007,segs=12,rings=5) | rot(28,0,0) | move(0,0,0.018))`, titik, BESI);
};
/** jalur rol muatan: dua rel + rol; T(y) → tinggi lantai */
function rol(D, nama, xs, y0, y1, n, z) {
  xs.forEach(x => {
    D.add(`${nama}_rel`, gab([-1, 1].map(s => kotak(.02, y1 - y0, .045, x + s * .1, (y0 + y1) / 2, z + .0225))), ALU);
    D.ulang(`${nama}_batang`, silinder(.02, .18, 0, 0, 0, 'x', 10), deret(y0 + .06, y1 - .06, n).map(y => [x, y, z + .036]), KROM);
  });
}

/* ---------- barang ---------- */
const alatDengar = () => L => {   // asal = kait
  L.add('busur', pipa([[-.09, 0, -.12], [-.095, 0, -.07], [-.06, 0, -.02], [0, 0, -.002], [.06, 0, -.02], [.095, 0, -.07], [.09, 0, -.12]], .01), HITAM);
  L.ulang('kuping', `${bubut([[0, -.02], [.042, -.02], [.046, 0], [.036, .022], [0, .022]], 14)} | rot(0,90,0)`, [[-.088, 0, -.15], [.088, 0, -.15]], HITAM);
  L.add('mik', pipa([[.09, -.02, -.17], [.07, -.08, -.2], [.02, -.1, -.2]], .006), KROM);
  L.add('kabel', pipa(lengkung([[-.088, 0, -.19], [-.1, .01, -.3], [-.03, 0, -.36], [.03, .01, -.24], [.0, .02, -.02]], 3), .006), HITAM);
};
const tasObat = () => L => {   // asal = dasar, punggung di −y; polos
  L.add('badan', kotak(.36, .17, .26, 0, .085, .13, .035), JARING);
  L.add('tutup', kotak(.37, .18, .1, 0, .088, .225, .03), JARING);
  L.ulang('sabuk', kotak(.03, .012, .2), [[-.1, .176, .15], [.1, .176, .15]], KRIM);
  L.add('gagang', pipa([[-.06, .085, .27], [-.05, .085, .31], [.05, .085, .31], [.06, .085, .27]], .01), HITAM);
};
const papanPeta = (w = .28, d = .2) => L => {   // asal = dasar; kontur dan jalur tanpa tulisan
  L.add('papan', kotak(w, d, .012, 0, 0, .006, .003), CAT('#5d4a33', .8));
  L.add('kertas', kotak(w * .92, d * .9, .004, 0, 0, .014), KERTAS);
  L.add('jalur', pipa(lengkung([[-w * .4, -d * .25, .017], [-w * .1, d * .1, .017], [w * .12, -d * .05, .017], [w * .4, d * .28, .017]], 3), .003), JARUM);
  L.add('kontur', pipa(lengkung([[-w * .35, d * .3, .017], [-w * .05, d * .25, .017], [w * .2, d * .34, .017]], 3), .002), HITAM);
  L.add('jepit', kotak(.07, .02, .014, 0, -d * .46, .018), KROM);
};
/** papan sekering: baris kenop bulat menonjol; asal = tengah, muka ke +y */
const sekering = (w, h, nx, nz) => L => {
  L.add('papan', kotak(w, .03, h, 0, -.015, 0, .008), HITAM);
  L.ulang('kenop', silinder(.011, .024, 0, .01, 0, 'y', 8), deret(-w / 2 + .05, w / 2 - .05, nx).flatMap(x => deret(-h / 2 + .05, h / 2 - .05, nz).map(z => [x, 0, z])), KROM);
  L.add('garis', gab(deret(-h / 2 + .05, h / 2 - .05, nz).slice(1).map(z => kotak(w - .05, .006, .005, 0, .001, z - (h - .1) / (nz - 1) / 2))), KRIM);
};
const D_GELAP = CAT('#454a38', .8);
/** kipas kokpit kecil berkawat; asal = kaki, menghadap +y (belakang) */
const kipas = () => L => {
  L.add('kaki', `${bubut([[0, 0], [.04, 0], [.035, .015], [.012, .02], [.01, .07], [0, .07]], 12)}`, HITAM);
  L.add('rumah', silinder(.026, .06, 0, -.02, .12, 'y', 12), HITAM);
  L.ulang('bilah', kotak(.035, .006, .075, 0, .03, .042, 0, [0, 0, 24]), [0, 1, 2].map(() => [0, 0, .12]), KARET, [0, 120, 240].map(a => [0, a, 0]));
  L.add('kawat', `torus(0.092,0.005,segs=18,rings=5) | rot(90,0,0) | move(0,0.03,0.12) | add(torus(0.05,0.004,segs=14,rings=5) | rot(90,0,0) | move(0,0.045,0.12)) | add(${gab([0, 60, 120].map(a => pipa([[-.092 * Math.cos(a * Math.PI / 180), .03, .12 - .092 * Math.sin(a * Math.PI / 180)], [0, .05, .12], [.092 * Math.cos(a * Math.PI / 180), .03, .12 + .092 * Math.sin(a * Math.PI / 180)]], .004)))})`, KROM);
};
/** senapan mesin pintu di tiang ayun: asal = engsel di ambang, laras ke −y */
const senapanAmbang = () => L => {
  L.add('tiang', `${silinder(.024, .22, 0, 0, .1, 'z', 12)} | add(${kotak(.11, .09, .05, 0, 0, .225, .01)})`, BESI);
  L.add('badan', `${kotak(.075, .42, .1, 0, .08, .3, .012)} | add(${kotak(.06, .16, .03, 0, .02, .365)}) | add(${kotak(.03, .03, .05, 0, -.1, .37)})`, SENJATA);
  L.add('laras', bubutY([[0, .12], [.032, .12], [.032, .36], [.014, .38], [.014, .77], [.026, .78], [.026, .87], [.016, .88], [.016, .95], [0, .95]], 0, 0, .305, 12), SENJATA);
  L.add('gagang', gab([-1, 1].map(s => `${silinder(.014, .13, s * .05, .32, .3, 'z', 10)}`)) + ` | add(${kotak(.13, .03, .025, 0, .3, .36)}) | add(${kotak(.13, .03, .025, 0, .3, .24)})`, HITAM);
  L.add('pelurunya', `${kotak(.13, .22, .17, .115, .06, .2, .012)}`, D_GELAP);
  L.ulang('sabuk_peluru', 'cyl(0.007,0.07,segs=6,axis=y)', deret(0, 1, 5).map(u => [.1 - u * .06, .05, .29 + u * .035]), CAT('#b08d3e', .4, .5));
};
/** rincian kokpit dua kursi: kompas, papan samping, alat dengar, peta, sekering, pelindung silau */
function kokpit(D, E, { x, y, z, lantai, panel: [yp, z0, z1, w], sekat, pintu, langit, atas, mesin = 'jam' }) {
  const muat = ` | intersect(${D.lam.loft(-.05, Math.max(D.lam.y0 + .1, y - 1), y + 1)})`;   // tidak boleh menembus kulit
  D.add('kompas', `${bola(.042, .042, .045, 0, yp - .06, z1 + .09, 12)} | add(${silinder(.012, .06, 0, yp - .06, z1 + .04, 'z', 8)})`, HITAM);
  D.add('kompas_muka', silinder(.028, .006, 0, yp - .017, z1 + .09, 'y', 12), KERTAS);
  DUA.forEach(([s, n]) => {
    // konsol samping di antara kursi dan dinding, ikut kulit kalau di sisi yang dibuka
    const xw = Math.min(D.lam.x(y - .3, z + .02, -.06), D.lam.x(y + .3, z + .02, -.06)), xk = x + .36;
    if (xw - xk > .07) {
      const l = Math.min(.18, xw - xk), xc = s * (xk + l / 2);
      D.add(`konsol_samping_${n}`, kotak(l, .7, .05, xc, y - .1, z + .06, .01) + muat, HITAM);
      D.add(`konsol_kaki_${n}`, gab([-.36, .16].map(q => kotak(l * .6, .04, z - lantai + .05, xc, y + q, lantai + (z - lantai + .05) / 2))) + muat, D.D);
      D.ulang(`konsol_saklar_${n}`, silinder(.009, .035, 0, 0, .017, 'z', 6), deret(-.36, .16, 7).flatMap(q => (l > .1 ? [-.03, .03] : [0]).map(p => [xc + p, y + q, z + .084])), KROM);
      D.ulang(`konsol_lampu_${n}`, bola(.011, .011, .008), [-.4, .2].map(q => [xc, y + q, z + .087]), LAMPU_MERAH);
    }
    // alat dengar tergantung di belakang sandaran kepala
    D.taruh(`dengar_${n}`, [s * x, y + .42, z + .82], 0, alatDengar(), .95);
    D.add(`dengar_kait_${n}`, pipa([[s * x, y + .33, z + .8], [s * x, y + .43, z + .82]], .008), BESI);
    if (mesin === 'jam') D.taruh(`kipas_${n}`, [s * (w / 2 - .12), yp + .0, z1 + .035], s * 14, kipas());
    // pelindung matahari yang dilipat
    if (atas) {   // digantung di langit-langit, selalu di bawah kulit atap
      const yv = atas[0] - .42, zv = Math.min(atas[1], D.lam.z(yv - .08, x + .2, true) - .06, D.lam.z(yv - .08, x - .2, true) - .06);
      D.add(`pelindung_silau_${n}`, `${kotak(.4, .012, .14, s * x, yv, zv - .1, 0, [-58, 0, 0])} | add(${gab([-.15, .15].map(q => pipa([[s * x + q, yv + .055, zv - .068], [s * x + q, yv + .06, zv + .02]], .008)))})`, CAT('#3d5a46', .5));
    }
  });
  D.taruh('peta', [0, y + .08, z - .015], 0, papanPeta(.2, .16));
  if (atas) D.ulang('saklar_warna', kotak(.02, .05, .016, 0, 0, 0, .003), [-.12, .12].map(q => [q, atas[0] - .29, atas[1] - .01]), MERAH);
  // tuas daya di konsol tengah
  D.ulang('tuas_daya', `${pipa([[0, 0, 0], [0, -.03, .13]], .009)} | add(${bola(.022, .022, .026, 0, -.03, .14, 10)})`, [-.045, .045].map(q => [q, y - .42, z + .03]), KUNING);
  if (sekat !== undefined && pintu) {
    const [pw, ph, pz] = pintu;
    D.add('kusen', gab([-1, 1].map(s => kotak(.04, .05, ph, s * (pw / 2 + .02), sekat, pz + ph / 2)).concat([kotak(pw + .08, .05, .04, 0, sekat, pz + ph + .02)])), ALU);
    DUA.forEach(([s, n]) => D.taruh(`sekering_${n}`, [s * (pw / 2 + .27), sekat + .018, pz + 1.35], 0, sekering(.32, .5, 5, 6)));
  }
}

/* ============================================================
   ISI TIAP HELIKOPTER
   ============================================================ */

/* ---------- CH-47 ---------- lorong panjang, bangku jaring merah di dua dinding, rol muatan di lantai, tali terjun, senapan di pintu depan. */
dalam('heli-angkut-rotor-ganda-06', (D, E) => {
  const z = .84, langit = 2.96, Y = deret(-3.4, 4.0, 13), ys = deret(Y[0] - .308, 4.0 + .308, 14), bk = Y.flatMap(y => [[.98, y, z, -90], [-.98, y, z, 90]]).filter(q => q[0] > 0 || q[1] > -3.7);
  dinding(D, E, { y: [-4.98, 4.42], z, langit, ys: [-4.93, -3.86, ...ys.slice(0, 13), 4.38], bahan: CAT('#59604a', .95), belah: [-6.75, 4.4] });
  atap(D, { y: [-4.9, 7.0], langit, x: .92, klem: [-4.6, -3.2, -1.8, -.4, 1.0, 2.4, 3.8, 5.6], lampu: [-4.3, -1.7, .9, 3.5, 5.6] });
  jaring(D, E, bk);
  rol(D, 'rol', [-.3, .3], -3.5, 4.36, 27, z);
  cincin(D, deret(-3.5, 4.0, 7).flatMap(y => [[-.56, y, z], [.56, y, z]]));
  D.ulang('lantai_strip', kotak(.06, 7.8, .006), [[0, .45, z + .003]], KUNING);
  // pintu landai: rol lanjutan, bibir karet, dua silinder pengangkat
  const n = Math.hypot(2.55, .84), T = u => [4.45 + 2.55 * u, .84 + .84 * u], ux = (Math.atan2(.84, 2.55) * 180) / Math.PI;
  D.ulang('r_ramp_rol', silinder(.02, .18, 0, 0, 0, 'x', 10), deret(.08, .9, 11).flatMap(u => [-.3, .3].map(x => [x, T(u)[0] - .03, T(u)[1] + .05])), KROM);
  D.ulang('r_ramp_rel', kotak(.02, n * .92, .05, 0, 0, 0, 0, [ux, 0, 0]), [-.4, -.2, .2, .4].map(x => [x, T(.49)[0] - .025, T(.49)[1] + .035]), ALU);
  D.ulang('r_ramp_cincin', 'torus(0.035,0.008,segs=12,rings=5)', [.2, .5, .8].flatMap(u => [-.7, .7].map(x => [x, T(u)[0], T(u)[1] + .035])), BESI);
  DUA.forEach(([s, m]) => {
    D.add(`silinder_landai_${m}`, `${pipa([[s * .95, 4.5, 2.35], [s * .95, 5.35, 1.75]], .035)}`, D.G);
    D.add(`silinder_krom_${m}`, `${pipa([[s * .95, 5.35, 1.75], [s * .95, 5.75, 1.47]], .02)} | add(${bola(.035, .035, .035, s * .95, 5.75, 1.47, 10)})`, KROM);
    // lampu terjun merah/hijau di samping mulut belakang
    D.add(`lampu_terjun_${m}`, kotak(.1, .05, .2, s * .88, 4.42, 2.5, .01), HITAM);
    D.add(`lampu_merah_${m}`, silinder(.032, .02, s * .88, 4.388, 2.55, 'y', 14), LAMPU_MERAH);
    D.add(`lampu_hijau_${m}`, silinder(.032, .02, s * .88, 4.388, 2.45, 'y', 14), HIJAU);
  });
  // ruang awak depan: senapan pintu kiri-depan, rak radio, pemadam, tas obat, peti alat
  D.taruh('senapan_pintu', [-.98, -4.2, 1.6], -90, senapanAmbang());
  D.add('senapan_lengan', pipa([[-.98, -4.2, 1.6], [-1.0, -3.92, 1.45], [-1.02, -3.84, 1.3]], .022), BESI);
  D.taruh('radio', [.95, -4.45, 1.28], 90, radio());
  D.add('radio_rak', `${kotak(.32, .62, .03, .96, -4.45, 1.265, .006)} | add(${gab([-.24, .24].map(q => pipa([[.82, -4.45 + q, 1.25], [1.1, -4.45 + q, .95]], .013)))})`, ALU);
  D.taruh('pemadam', [.66, -4.93, 1.0], 0, pemadam());
  D.taruh('obat', [-.76, -4.98, 1.75], 0, tasObat());
  D.taruh('peluru', [-.62, -4.62, z], 90, petiPeluru(true)); D.taruh('peluru_b', [-.62, -4.42, z], 90, petiPeluru());
  D.taruh('alat', [.86, -4.0, z], 90, kotakAlat());
  // barang pasukan di bawah bangku dan muatan terikat di tengah belakang kokpit
  D.taruh('ransel_a', [.84, -1.55, z], 90, ransel(false), .8); D.taruh('ransel_b', [.84, 2.15, z], 90, ransel(false), .8); D.taruh('ransel_c', [-.84, .3, z], -90, ransel(false), .8);
  kokpit(D, E, { x: .6, y: -5.95, z: 1.28, lantai: z, panel: [-6.7, 1.2, 1.7, 1.75], sekat: -5.02, pintu: [.85, 1.75, .84], langit, atas: [-5.85, 2.84], mesin: 'layar' });
});

/* ---------- Mi-17 ---------- kabin biru-hijau berjendela bundar, bangku lipat di dua dinding, tali terjun, derek pintu, kipas kokpit, tempat juru mesin di ambang. */
dalam('heli-angkut-jendela-bundar-77', (D, E) => {
  const z = .64, langit = 2.58, Y = [-1.5, -.98, -.46, .06, .58, 1.1, 1.62, 2.14, 2.66], bk = Y.flatMap(y => [[.88, y, z, -90], [-.88, y, z, 90]]).filter(q => !(q[0] > 0 && q[1] < -1.6));
  dinding(D, E, { y: [-2.97, 3.34], z, langit, ys: [-2.9, -1.76, ...Y.slice(1).map(y => y - .26), 2.92, 3.3], bahan: CAT('#8fa39f', .95), belah: [-4.35, 3.3] });
  atap(D, { y: [-2.9, 3.3], langit, x: .72, klem: [-2.6, -1.5, -.4, .7, 1.8, 2.9], tali: .28, lampu: [-2.2, .1, 2.4] });
  jaring(D, E, bk, .44, .46, CAT('#5f6d4a', .95));
  cincin(D, deret(-2.4, 2.8, 6).flatMap(y => [[-.5, y, z], [.5, y, z]]));
  D.ulang('lantai_alur', kotak(.03, 5.6, .008), [-.3, -.15, 0, .15, .3].map(x => [x, .1, z + .004]), ALU);
  // derek kecil di atas pintu kiri-depan (x positif) + pegangan pintu
  D.add('derek_lengan', `${pipa([[.88, -2.9, 1.0], [.88, -2.9, 1.98], [1.34, -2.56, 2.02]], .032)} | add(${silinder(.05, .12, .88, -2.9, 1.05, 'z', 14)}) | add(${pipa([[.88, -2.9, 1.7], [1.1, -2.735, 1.98]], .018)})`, KUNING);
  D.add('derek_gulung', silinder(.07, .16, .8, -2.86, 1.5, 'y', 16), BESI);
  D.add('derek_kait', pipa([[1.32, -2.57, 2.01], [1.32, -2.57, 1.82], [1.34, -2.57, 1.77], [1.31, -2.57, 1.73], [1.28, -2.57, 1.78]], .009), KROM);
  D.taruh('senapan_pintu', [1.02, -2.3, 1.24], 90, senapanAmbang());
  D.add('senapan_palang', pipa([[1.12, -2.8, 1.24], [1.12, -1.85, 1.24]], .024), BESI);
  // dinding belakang: pemadam, tas obat, rak alat, selimut gulung, pintu perawatan
  D.taruh('pemadam', [.74, 3.27, 1.35], 180, pemadam());
  D.taruh('obat', [-.72, 3.34, 1.6], 180, tasObat());
  D.add('pintu_rawat', `${kotak(.72, .02, 1.3, 0, 3.335, 1.5, .01)}`, D.B);
  D.add('pintu_rawat_rangka', gab([-1, 1].map(s => kotak(.035, .03, 1.36, s * .37, 3.33, 1.5)).concat([-1, 1].map(s => kotak(.76, .03, .035, 0, 3.33, 1.5 + s * .67)))), ALU);
  D.ulang('pintu_rawat_kunci', `${silinder(.02, .03, 0, 0, 0, 'y', 10)} | add(${kotak(.09, .015, .02, 0, -.018, 0)})`, [[.27, 3.31, 1.25], [.27, 3.31, 1.75]], KROM);
  D.taruh('alat', [.0, 3.12, z], 0, kotakAlat());
  // radio di sekat depan, kaleng peluru dekat pintu
  D.taruh('radio', [-.78, -2.78, 1.3], 0, radio());
  D.add('radio_rak', `${kotak(.62, .3, .03, -.78, -2.8, 1.285, .006)} | add(${gab([-.22, .22].map(q => pipa([[-.78 + q, -2.67, 1.27], [-.78 + q, -2.96, 1.0]], .013)))})`, ALU);
  D.taruh('peluru', [.62, -2.72, z], 0, petiPeluru(true)); D.taruh('peluru_b', [.42, -2.72, z], 0, petiPeluru());
  D.taruh('ransel_a', [-.66, -.72, z], -90, ransel(false), .8); D.taruh('ransel_b', [.66, 1.36, z], 90, ransel(false), .8); D.taruh('ransel_c', [-.66, 1.9, z], -90, ransel(false), .8);
  // kursi juru mesin di ambang pintu kokpit
  D.add('kursi_mesin', prismaZ(tumpul([[-.2, -3.37], [.2, -3.37], [.2, -3.03], [-.2, -3.03]], .05), .44 + z, .5 + z), CAT('#4a4334', .9));
  D.add('kursi_mesin_kaki', gab([[-.17, -.14], [.17, -.14], [-.17, .14], [.17, .14]].map(([p, q]) => pipa([[p, q - 3.2, z + .44], [p * 1.05, q - 3.2, z + .005]], .013))), ALU);
  E.duduk(0, -3.2, z + .5, 0, 'juru mesin', .5);
  kokpit(D, E, { x: .52, y: -3.72, z: 1.06, lantai: z, panel: [-4.5, 1.0, 1.42, 1.5], sekat: -3.0, pintu: [.8, 1.75, .64], langit, atas: [-3.7, 2.44] });
});

/* ---------- UH-60 ---------- kabin rendah: dua baris bangku pasukan berhadapan + dua senapan jendela, selimut peredam berkotak, tali serbu di langit-langit, tandu lipat di belakang. */
dalam('heli-angkut-serbaguna-79', (D, E) => {
  const z = .6, langit = 2.3, X = [-.72, -.24, .24, .72], bk = [...X.map(x => [x, 1.4, z, 0]), ...X.map(x => [x, -.05, z, 180])];
  dinding(D, E, { y: [-1.95, 1.77], z, langit, ys: [-1.9, -1.33, .62, 1.18, 1.73], bahan: CAT('#4c5145', .95), belah: [-3.55, 1.78], balok: false });
  D.ulang('balok_atap', kotak(1.9, .05, .05, 0, 0, 0, .01), [-1.33, -.35, .62, 1.55].map(y => [0, y, langit - .024]), D.G);
  D.ulang('pelapis_atap', `${kotak(.86, .8, .03, 0, 0, 0, .015)}`, [-.86, .13, 1.08].flatMap(y => [-.45, .45].map(x => [x, y, langit - .022])), CAT('#4c5145', .95));
  atap(D, { y: [-1.85, 1.7], langit, x: .82, klem: [-1.6, -.6, .4, 1.4], tali: 0, lampu: [-.35, 1.05], pipaX: [0, .05, .1] });
  jaring(D, E, bk, .44, .46, CAT('#6b5f45', .95));
  cincin(D, [-1.5, -.65, .68, 1.0].flatMap(y => [[-.9, y, z], [-.3, y, z], [.3, y, z], [.9, y, z]]));
  // batang tali serbu melintang di atas kedua pintu
  DUA.forEach(([s, n]) => {
    D.add(`tali_serbu_${n}`, `${pipa([[s * .98, -1.0, 2.2], [s * .98, .3, 2.2]], .022)} | add(${kotak(.05, .06, .14, s * .98, -1.0, 2.25)}) | add(${kotak(.05, .06, .14, s * .98, .3, 2.25)})`, BESI);
    D.ulang(`tali_cincin_${n}`, 'torus(0.04,0.009,segs=14,rings=5) | rot(90,0,0)', [-.7, -.35, 0].map(y => [s * .98, y, 2.155]), KUNING);
    // senapan jendela di belakang kursi pilot + kursi penembak menghadap keluar
    D.taruh(`${PILIH[n]}senapan_jendela`, [s * .93, -1.64, 1.12], s * 90, senapanAmbang(), .85);
    D.add(`${PILIH[n]}senapan_ambang`, kotak(.08, .4, .05, s * .99, -1.64, 1.11, .01), BESI);
    D.taruh(`peluru_${n}`, [s * .5, -1.78, z], 0, petiPeluru(s < 0));
  });
  [-1, 1].forEach(s => {
    D.ulang(`kursi_penembak`, `${kotak(.36, .36, .05, 0, 0, .44, .02)} | add(${kotak(.36, .04, .4, 0, .19, .68, .02, [-6, 0, 0])})`, [[s * .36, -1.35, z]], KANVAS_TUA, [[0, 0, s * 90]]);
    D.ulang(`kursi_penembak_kaki`, gab([[-.15, -.14], [.15, -.14], [-.15, .14], [.15, .14]].map(([p, q]) => pipa([[p, q, .42], [p, q, .005]], .014))), [[s * .36, -1.35, z]], ALU, [[0, 0, s * 90]]);
    E.duduk(s * .36, -1.35, z + .465, (s * Math.PI) / 2, s > 0 ? 'penembak kiri' : 'penembak kanan', .46);
  });
  // dinding belakang: tandu lipat, tas obat, pemadam; radio di belakang konsol
  D.add('tandu_kain', kotak(.13, .06, 1.5, -.98, 1.735, 1.43, .02), KANVAS);
  D.add('tandu_batang', gab([-.055, .055].map(q => silinder(.017, 1.6, -.98 + q, 1.7, 1.43, 'z', 10))), KROM);
  D.taruh('pemadam', [.99, 1.7, 1.25], 180, pemadam()); D.taruh('obat', [0, 1.78, 1.78], 180, tasObat());
  D.taruh('radio', [0, -1.86, 1.02], 0, radio({ tangan: false }), .8);
  D.add('radio_rak', `${kotak(.5, .28, .42, 0, -1.86, .81, .015)}`, D.B);
  D.taruh('ransel_a', [-.72, 1.32, z], 0, ransel(false), .75); D.taruh('ransel_b', [.24, 1.32, z], 0, ransel(false), .75); D.taruh('ransel_c', [.72, .02, z], 180, ransel(false), .75);
  kokpit(D, E, { x: .46, y: -2.5, z: .98, lantai: z, panel: [-3.12, 1.0, 1.42, 1.6], sekat: -2.0, langit, atas: [-2.35, 2.18], mesin: 'polos' });
});

/* ---------- Mi-24 ---------- ruang pasukan sempit: bangku punggung-beradu di tengah menghadap pintu, dudukan senapan di tiap jendela; dua kokpit bertingkat biru-hijau. */
dalam('heli-serang-angkut-76', (D, E) => {
  const z = .64, langit = 2.4, B = deret(-.55, 1.55, 4), bk = [...B.map(y => [.2, y, z, 90]), ...B.map(y => [-.2, y, z, -90])], TOSCA = CAT('#6f8f8b', .8);
  dinding(D, E, { y: [-1.08, 1.91], z, langit, ys: [-1.04, .26, .82, 1.35, 1.87], bahan: CAT('#7d9691', .95), belah: [-4.6, 1.9], tebal: .014, tinggi: .035, balok: false });
  D.ulang('balok_atap', kotak(1.1, .04, .045, 0, 0, 0, .008), [-1.0, -.3, .4, 1.1, 1.8].map(y => [0, y, langit - .02]), D.G);
  jaring(D, E, bk, .4, .46, CAT('#4b5a44', .95));
  D.add('sandaran_tengah', gab([kotak(.05, 2.7, .05, 0, .5, 1.72, .01), ...[-.82, .5, 1.82].map(y => silinder(.02, 1.76, 0, y, 1.52, 'z', 10))]), ALU);
  D.taruh('lampu', [.0, -.02, langit], 0, lampuKabin(), .9); D.taruh('lampu_b', [.0, 1.2, langit], 0, lampuKabin(), .9);
  DUA.forEach(([s, n]) => {
    D.ulang(`${PILIH[n]}dudukan_senapan`, `${silinder(.022, .1, 0, 0, .05, 'z', 10)} | add(${pipa([[-.035, 0, .16], [-.035, 0, .1], [.035, 0, .1], [.035, 0, .16]], .01)}) | add(${kotak(.09, .07, .02, 0, 0, 0)})`, [.54, 1.1, 1.58].map(y => [s * (D.lam.x(y, 1.38, -.045) - .05), y, 1.36]), BESI);
    D.add(`pipa_atap_${n}`, pipa([[s * .5, -1.05, langit - .07], [s * .5, 1.88, langit - .07]], .014), BESI);
    D.ulang(`tali_pegangan_${n}`, pipa(lengkung([[0, -.05, 0], [0, -.03, -.13], [0, .03, -.13], [0, .05, 0]], 2), .009), B.map(y => [s * .34, y, langit - .01]), KRIM);
  });
  D.taruh('pemadam', [.42, -1.05, 1.1], 0, pemadam(), .9); D.taruh('obat', [-.36, -1.07, 1.5], 0, tasObat(), .85);
  D.taruh('peluru', [.0, 1.76, z], 90, petiPeluru()); D.taruh('peluru_b', [.0, -.96, z], 90, petiPeluru(true));
  D.ulang('lantai_alur', kotak(.02, 2.9, .008), [-.5, -.42, .42, .5].map(x => [x, .41, z + .004]), ALU);
  // kokpit depan (penembak): teropong bidik di kanan, tuas senjata, konsol samping; kokpit belakang (pilot): kaca bidik, konsol, kipas
  [['a', -3.75, 1.05, .92, -4.3, 1.55], ['b', -1.85, 1.55, 1.0, -2.5, 2.1]].forEach(([k, y, zz, lt, yp, za], i) => {
    DUA.forEach(([s, n]) => {
      D.add(`${k}_konsol_${n}`, `${kotak(.1, .8, .06, s * .35, y - .12, zz + .1, .01)}`, HITAM);
      D.ulang(`${k}_saklar_${n}`, silinder(.009, .035, 0, 0, .017, 'z', 6), deret(-.44, .2, 8).map(q => [s * .35, y + q, zz + .128]), KROM);
      D.ulang(`${k}_lampu_${n}`, bola(.01, .01, .008), [-.48, .24].map(q => [s * .35, y + q, zz + .132]), LAMPU_MERAH);
    });
    D.add(`${k}_pelindung`, `${prismaX(tumpul([[yp - .2, za + .03], [yp + .1, za + .045], [yp + .1, za + .06], [yp - .2, za + .055]], .005), -.27, .27)}`, HITAM);
    D.taruh(`${k}_kipas`, [i ? .2 : -.2, yp - .02, za + .05], i ? 14 : -14, kipas(), .85);
    D.taruh(`${k}_dengar`, [0, y + .42, zz + .84], 0, alatDengar(), .9);
    D.add(`${k}_pelat`, kotak(.62, .03, 1.0, 0, y + .52, zz + .42, .02, [-7, 0, 0]), TOSCA);
  });
  D.add('bidik_tabung', `${silinder(.05, .5, .19, -4.16, 1.3, 'z', 14)} | add(${silinder(.045, .2, .19, -4.08, 1.6, 'y', 14)}) | add(${kotak(.14, .14, .12, .19, -4.16, 1.6, .015)})`, HITAM);
  D.add('bidik_karet', bubutY([[0, -.02], [.04, -.02], [.05, -.05], [.062, -.05], [.05, 0], [0, 0]], .19, -3.98, 1.6, 14), KARET);
  D.add('kaca_bidik_dudukan', `${kotak(.13, .16, .07, 0, -2.52, 2.19, .012)} | add(${silinder(.035, .04, 0, -2.5, 2.24, 'z', 14)})`, HITAM);
  D.add('kaca_bidik', kotak(.13, .008, .15, 0, -2.5, 2.33, 0, [-38, 0, 0]), BENING);
});

/* ---------- V-22 ---------- ruang muat bundar kecil: bangku jaring di dua dinding, rol lantai, kokpit layar, tali terjun, lampu terjun di mulut belakang. */
dalam('heli-rotor-miring-07', (D, E) => {
  const z = .76, langit = 2.78, Y = deret(-2.7, 3.4, 11), ys = [-4.38, -3.25, ...Y.map(y => y - .305), 3.7], bk = Y.flatMap(y => [[.86, y, z, -90], [-.86, y, z, 90]]);
  dinding(D, E, { y: [-4.39, 3.8], z, langit, ys, bahan: CAT('#6b716c', .95), belah: [-6.0, 3.8] });
  atap(D, { y: [-4.3, 6.0], langit, x: .8, klem: [-4.0, -2.7, -1.4, -.1, 1.2, 2.5, 3.6, 5.2], tali: .3, lampu: [-3.6, -1.1, 1.4, 3.3] });
  jaring(D, E, bk, .44, .46, CAT('#8a7a52', .95));
  rol(D, 'rol', [-.26, .26], -3.0, 3.74, 23, z);
  cincin(D, deret(-3.0, 3.4, 6).flatMap(y => [[-.48, y, z], [.48, y, z]]));
  const T = u => [3.85 + 2.35 * u, .76 + .79 * u], ux = (Math.atan2(.79, 2.35) * 180) / Math.PI, n = Math.hypot(2.35, .79);
  D.ulang('r_ramp_rol', silinder(.02, .18, 0, 0, 0, 'x', 10), deret(.08, .9, 10).flatMap(u => [-.26, .26].map(x => [x, T(u)[0] - .03, T(u)[1] + .05])), KROM);
  D.ulang('r_ramp_rel', kotak(.02, n * .92, .05, 0, 0, 0, 0, [ux, 0, 0]), [-.36, -.16, .16, .36].map(x => [x, T(.49)[0] - .025, T(.49)[1] + .035]), ALU);
  D.ulang('r_ramp_cincin', 'torus(0.035,0.008,segs=12,rings=5)', [.25, .7].flatMap(u => [-.6, .6].map(x => [x, T(u)[0], T(u)[1] + .035])), BESI);
  DUA.forEach(([s, m]) => {
    D.add(`silinder_landai_${m}`, pipa([[s * .76, 3.9, 2.2], [s * .76, 4.7, 1.62]], .032), D.G);
    D.add(`silinder_krom_${m}`, `${pipa([[s * .76, 4.7, 1.62], [s * .76, 5.05, 1.37]], .018)} | add(${bola(.032, .032, .032, s * .76, 5.05, 1.37, 10)})`, KROM);
    D.add(`lampu_terjun_${m}`, kotak(.1, .05, .2, s * .74, 3.86, 2.38, .01), HITAM);
    D.add(`lampu_merah_${m}`, silinder(.032, .02, s * .74, 3.828, 2.43, 'y', 14), LAMPU_MERAH);
    D.add(`lampu_hijau_${m}`, silinder(.032, .02, s * .74, 3.828, 2.33, 'y', 14), HIJAU);
  });
  D.taruh('radio', [.86, -3.75, 1.2], 90, radio(), .9);
  D.add('radio_rak', `${kotak(.3, .58, .03, .86, -3.75, 1.185, .006)} | add(${gab([-.22, .22].map(q => pipa([[.73, -3.75 + q, 1.17], [.98, -3.75 + q, 1.0]], .013)))})`, ALU);
  D.taruh('pemadam', [.62, -4.33, .95], 0, pemadam()); D.taruh('obat', [-.66, -4.38, 1.6], 0, tasObat());
  D.taruh('alat', [.7, -3.2, z], 90, kotakAlat());
  D.taruh('ransel_a', [.7, -.26, z], 90, ransel(false), .8); D.taruh('ransel_b', [-.7, 1.57, z], -90, ransel(false), .8); D.taruh('ransel_c', [.7, 2.79, z], 90, ransel(false), .8);
  kokpit(D, E, { x: .5, y: -4.95, z: 1.2, lantai: z, panel: [-5.8, 1.1, 1.52, 1.45], sekat: -4.42, pintu: [.75, 1.65, .76], langit, atas: [-4.85, 2.64], mesin: 'layar' });
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-heli-7.mjs', ASET);
