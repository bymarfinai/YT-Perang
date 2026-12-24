// Kit alutsista: helikopter, bagian 9 = isi ruang lengkap (`<kunci>-dalam`) helikopter angkut tiga mesin China (kabin pasukan + kokpit + pintu landai).
// Luarnya di kit-alut-heli-8.mjs sudah berisi kursi awak, panel, sekat, lantai, dan bangku; berkas ini menambah lapisan dinding, rusuk, jaring bangku, pipa,
// tali terjun, rol muatan, alat selamat laut, dan rincian kokpit. Titik asal & koordinat = berkas luarnya.
// Fungsi `dinding` … `kokpit` disalin dari kit-alut-heli-7.mjs (di sana tidak diekspor). r_bukaa_* = menempel di dinding x negatif, r_ramp_* = menempel di pintu landai.
// Pakai: node tools/forma/kit-alut-heli-9.mjs [kunci…]
import { tulis, radio, pemadam, kotakAlat, ransel, lampuKabin } from './alat-perang.mjs';
import {
  RAKITAN, Heli, gab, ALU, HIJAU, KUNING, prismaX, kotak, silinder, bola, pipa, bubut, bubutY, deret, lengkung, DUA, CAT, M, hex,
  HITAM, KROM, KARET, BESI, LAMPU_MERAH,
} from './kit-alut-heli-alat.mjs';
import './kit-alut-heli-8.mjs';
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


/* ---------- barang laut ---------- */
/** rompi pelampung terlipat tergantung di kait; asal = kait */
const rompi = () => L => {
  L.add('gantungan', gab([pipa([[0, 0, .008], [0, 0, -.06]], .006), pipa([[-.12, 0, -.12], [0, 0, -.055], [.12, 0, -.12]], .006)]), KROM);
  L.add('badan', gab([-1, 1].map(s => `${kotak(.13, .07, .42, s * .085, 0, -.32, .03)}`)) + ` | add(${kotak(.24, .06, .1, 0, .005, -.14, .028)})`, CAT('#d06a2c', .75));
  L.add('sabuk', kotak(.32, .085, .03, 0, 0, -.4, .008), HITAM); L.add('gesper', kotak(.05, .012, .045, 0, -.047, -.4, .006), KROM);
};
/** kapsul rakit penolong di buaian; asal = lantai, sumbu y */
const rakit = () => L => {
  L.add('kapsul', `${silinder(.2, .78, 0, 0, .27, 'y', 24)} | bevel(sharp,.03)`, M('plastic', hex('#d8dad4'), .55)); L.ulang('pita', silinder(.206, .035, 0, 0, 0, 'y', 24), [[0, -.24, .27], [0, .24, .27]], HITAM); L.ulang('buaian', prismaX([[-.03, 0], [.03, 0], [.03, .16], [-.03, .16]], -.2, .2), [[0, -.24, 0], [0, .24, 0]], ALU);
};

/* ---------- Z-18 ---------- kabin pasukan luas berjalan tegak: bangku jaring biru-abu di dua dinding, rol muatan, tali terjun, pintu landai berol, rakit penolong & rompi pelampung (tugas laut), derek pintu, papan juru muat. */
dalam('heli-angkut-tiga-mesin-14', (D, E) => {
  const z = .84, langit = 3.1, Y = [-1.55, -1.0, -.45, .1, .65, 1.2, 1.75, 2.3, 2.85], bk = Y.flatMap(y => [[1.0, y, z, -90], [-1.0, y, z, 90]]);
  dinding(D, E, { y: [-3.82, 3.3], z, langit, ys: [-3.76, -2.95, -2.12, ...Y.map(y => y - .262).slice(1), 3.13], bahan: CAT('#8d989a', .95), belah: [-3.8, 3.25] });
  atap(D, { y: [-3.75, 4.3], langit, x: .86, klem: [-3.4, -2.2, -1.0, .2, 1.4, 2.6, 3.9], tali: .32, lampu: [-3.0, -.7, 1.6, 3.7] });
  jaring(D, E, bk, .44, .46, CAT('#4f6272', .95)); rol(D, 'rol', [-.28, .28], -2.0, 3.28, 20, z); cincin(D, deret(-3.3, 2.9, 7).flatMap(y => [[-.56, y, z], [.56, y, z]])); D.ulang('lantai_strip', kotak(.05, 6.6, .006), [[0, -.1, z + .003]], KUNING);
  // pintu landai: rol, rel, cincin ikat; silinder pengangkat; lampu terjun; bibir karet
  const y0 = 3.35, z0 = .8, y1 = 5.9, z1 = 1.66, n = Math.hypot(y1 - y0, z1 - z0), T = u => [y0 + (y1 - y0) * u, z0 + (z1 - z0) * u], ux = (Math.atan2(z1 - z0, y1 - y0) * 180) / Math.PI;
  D.ulang('r_ramp_rol', silinder(.02, .18, 0, 0, 0, 'x', 10), deret(.08, .9, 11).flatMap(u => [-.28, .28].map(x => [x, T(u)[0] - .03, T(u)[1] + .05])), KROM); D.ulang('r_ramp_rel', kotak(.02, n * .9, .05, 0, 0, 0, 0, [ux, 0, 0]), [-.38, -.18, .18, .38].map(x => [x, T(.49)[0] - .025, T(.49)[1] + .035]), ALU);
  D.ulang('r_ramp_cincin', 'torus(0.035,0.008,segs=12,rings=5)', [.15, .4, .65].flatMap(u => [-.52, .52].map(x => [x, T(u)[0], T(u)[1] + .035])), BESI); D.add('r_ramp_bibir', kotak(1.7, .05, .05, 0, T(.965)[0], T(.965)[1] + .03, .012, [ux, 0, 0]), HITAM);
  DUA.forEach(([s, m]) => {
    D.add(`silinder_landai_${m}`, pipa([[s * .9, 3.45, 2.42], [s * .88, 4.25, 1.85]], .035), D.G); D.add(`silinder_krom_${m}`, `${pipa([[s * .88, 4.25, 1.85], [s * .86, 4.68, 1.54]], .02)} | add(${bola(.035, .035, .035, s * .86, 4.68, 1.54, 10)}) | add(${bola(.05, .05, .05, s * .9, 3.45, 2.42, 10)})`, KROM);
    D.add(`lampu_terjun_${m}`, `${kotak(.1, .05, .2, s * .84, 3.38, 2.72, .01)} | add(${pipa([[s * .84, 3.38, 2.8], [s * .84, 3.38, 3.06]], .012)})`, HITAM); D.add(`lampu_merah_${m}`, silinder(.032, .02, s * .84, 3.348, 2.77, 'y', 14), LAMPU_MERAH); D.add(`lampu_hijau_${m}`, silinder(.032, .02, s * .84, 3.348, 2.67, 'y', 14), HIJAU);
  });
  // papan juru muat di tiang belakang kanan pilot + kabel saklar
  D.add('papan_muat', `${kotak(.05, .26, .34, 1.17, 3.18, 2.06, .012)}`, HITAM); D.ulang('papan_muat_saklar', silinder(.012, .03, 0, 0, 0, 'x', 8), deret(3.1, 3.26, 3).flatMap(y => [1.96, 2.06, 2.16].map(q => [1.14, y, q])), KROM); D.add('papan_muat_kabel', pipa(lengkung([[1.16, 3.16, 1.89], [1.12, 3.1, 1.6], [1.1, 3.18, 1.45], [1.14, 3.22, 1.9]], 3), .009), HITAM);
  // derek di atas pintu kiri pilot: lengan, gulungan, kait
  D.add('derek_lengan', `${pipa([[1.02, -3.68, .86], [1.02, -3.68, 2.62], [1.2, -3.1, 2.68]], .034)} | add(${pipa([[1.02, -3.68, 2.3], [1.12, -3.36, 2.65]], .018)})`, KUNING); D.add('derek_gulung', `${silinder(.085, .16, .92, -3.62, 1.75, 'y', 18)} | add(${silinder(.1, .015, .92, -3.55, 1.75, 'y', 18)}) | add(${silinder(.1, .015, .92, -3.69, 1.75, 'y', 18)})`, BESI); D.add('derek_kait', pipa([[1.19, -3.12, 2.66], [1.19, -3.12, 2.42], [1.21, -3.12, 2.37], [1.18, -3.12, 2.33], [1.15, -3.12, 2.38]], .009), KROM);
  // sekat depan: radio di rak, pemadam, tas obat; ruang di seberang pintu: rakit penolong + peti alat
  D.taruh('radio', [-.86, -3.62, 1.7], 0, radio()); D.add('radio_rak', `${kotak(.62, .32, .03, -.86, -3.66, 1.685, .006)} | add(${gab([-.22, .22].map(q => pipa([[-.86 + q, -3.54, 1.67], [-.86 + q, -3.82, 1.4]], .013)))})`, ALU); D.taruh('pemadam', [.62, -3.8, 1.35], 0, pemadam());
  D.taruh('rakit', [-.64, -2.78, z], 0, rakit()); D.taruh('alat', [-.66, -2.08, z], 90, kotakAlat());
  D.add('r_bukaa_palang_rompi', pipa([[-1.16, -3.45, 2.5], [-1.16, -2.0, 2.5]], .014), KROM); [-3.2, -2.75, -2.3].forEach((y, i) => D.taruh(`r_bukaa_rompi${i}`, [-1.1, y, 2.49], 90, rompi())); 
  // barang pasukan di bawah bangku
  [[.7, -1.28, 90], [.7, 1.48, 90], [-.7, .38, -90], [-.7, 2.58, -90]].forEach(([x, y, a], i) => D.taruh(`ransel_${i}`, [x, y, z], a, ransel(false), .8)); D.taruh('obat', [-.66, -3.83, 1.0], 0, tasObat());
  kokpit(D, E, { x: .56, y: -4.62, z: 1.28, lantai: z, panel: [-5.45, 1.22, 1.72, 1.7], sekat: -3.85, pintu: [.85, 1.85, z], langit, atas: [-4.5, 2.9], mesin: 'layar' });
});
if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-heli-9.mjs', ASET);
