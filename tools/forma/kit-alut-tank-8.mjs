// Kit alutsista: ISI (interior) dua kendaraan rantai Tiongkok: tank menara tanpa awak 2025 (kapsul tiga awak, perkiraan) dan kendaraan tempur selancar amfibi 2005 (kabin pasukan).
// Kontrak sama dengan kit-alut-tank-6.mjs: berkas luar (kit-alut-tank-7.mjs) dibuat berongga oleh berongga(K, kunci), isi di `<kunci>-dalam`, titik asal sama.
// Pakai: node tools/forma/kit-alut-tank-8.mjs [kunci-dalam…]. UJI=1 menambahkan boneka pembanding di titik duduk/berdiri (hanya untuk memeriksa).
import * as A from './kit-alut-tank-alat.mjs';
import { kursi, tuas, tuasKemudi, pedal, kemudi, papanJarum, radio, periskop, lampuKabin, kabelDinding, pemadam, kotakAlat, petiPeluru, ransel, senapan, rakTegak, rakRebah, sungsang, rodaPutar, keranjang, mesinV, dindingApi, persneling, pelapis, susut, lengkung, KANAN } from './alat-perang.mjs';
const { Tank, DUA, deret, lingkar, f, P, hex, M, cr, rrect, kotak, silinder, bola, pipa, prismaX, prismaY, prismaZ, loftZ, loftTelur, bubut, bubutY, potong, tigaSisi, cermin, satukan, CAT, KARET, BESI, BAJA_TUA, HITAM, SENJATA, KROM, KACA, KULIT, KANVAS, KANVAS_TUA, KREM, KREM2, tulis } = A;
import { RUANG, berongga, bukaan } from './kit-alut-tank-6.mjs';
const ASET = {};
export const DATA = {}, ISI_TITIK = {};
export { berongga };
const KIRI_X = (x = 0) => kotak(20, 40, 20, x - 10, 0, 0), ABU = CAT('#7b8078', .7, .1), KUNING = M('brass', hex('#b8934c'), .35, .8), HIJAU_LAYAR = CAT('#2f5a4c', .35, .1), GARIS_LAYAR = CAT('#a9d6b0', .5, 0);
/* ---------- perabot kecil (salinan dari kit-alut-tank-6, di sana tidak diekspor) ---------- */
const layar = (w = .34, h = .26) => L => {
  L.add('bingkai', `${kotak(w, .07, h, 0, -.02, 0, .015)} | cut(${kotak(w - .07, .05, h - .08, 0, .02, .015)})`, HITAM); L.add('muka', kotak(w - .07, .01, h - .08, 0, -.001, .015), HIJAU_LAYAR);
  L.add('garis', satukan([kotak(w * .5, .004, .006, 0, .006, .015), kotak(.006, .004, h * .4, 0, .006, .015), kotak(w * .3, .004, .006, -w * .12, .006, h * .2), kotak(w * .2, .004, .006, w * .16, .006, -h * .12)]), GARIS_LAYAR);
  L.ulang('tombol', kotak(.018, .012, .014, 0, .018, 0, .003), deret(-w * .38, w * .38, 7).map(x => [x, 0, -h / 2 + .022]), KROM);
};
const gagangTembak = () => L => { L.add('kolom', `${kotak(.12, .1, .1, 0, 0, 0, .02)} | add(${silinder(.02, .34, 0, 0, 0, 'x', 12)})`, HITAM); L.ulang('gagang', `${pipa([[0, 0, -.04], [0, .02, .1]], .02)}`, [[-.16, 0, 0], [.16, 0, 0]], KARET); };
const bidikDalam = (t = .5) => L => { L.add('badan', `${kotak(.22, .2, .3, 0, 0, 0, .03)} | add(${silinder(.07, t, 0, -.02, t / 2, 'z', 18)})`, ABU); L.add('mata', satukan([silinder(.035, .1, -.045, .13, .04, 'y', 14), silinder(.035, .1, .045, .13, .04, 'y', 14)]), HITAM); L.add('dahi', silinder(.03, .22, 0, .15, .12, 'x', 12), KULIT); L.ulang('kenop', silinder(.02, .03, 0, 0, 0, 'x', 10), [[-.12, .04, -.06], [.12, .04, -.06], [.12, .04, .05]], KROM); };
const bangku = (ys, { d = .4, sandar = .42, h = .12, jarak = .58 } = {}) => L => {
  const y0 = Math.min(...ys) - jarak / 2, y1 = Math.max(...ys) + jarak / 2, ym = (y0 + y1) / 2; L.ulang('dudukan', `${prismaZ(rrect(d / 2, jarak * .47, .05, .05, 3), -.07, 0)} | bevel(sharp,0.015)`, ys.map(y => [0, y, 0]), KANVAS_TUA);
  L.ulang('sandaran', `${kotak(.05, jarak * .9, sandar, 0, 0, sandar / 2 + .06, .02)} | rot(0,-6,0)`, ys.map(y => [-d / 2 - .01, y, 0]), KANVAS_TUA); L.add('rangka', satukan([silinder(.016, y1 - y0, d / 2 - .02, ym, -.08, 'y', 10), silinder(.016, y1 - y0, -d / 2 + .02, ym, -.08, 'y', 10)]), BESI);
  L.ulang('kaki', pipa([[-d / 2 + .02, 0, -.08], [-d / 2 + .02, 0, -h], [d / 2 - .02, 0, -h], [d / 2 - .02, 0, -.08]], .014), deret(y0 + .06, y1 - .06, ys.length + 1).map(y => [0, y, 0]), BESI);
  L.ulang('sabuk', `${kotak(.012, .04, sandar * .9, 0, 0, sandar * .5 + .04)} | rot(0,-6,0)`, ys.flatMap(y => [[-d / 2 + .025, y - .12, 0], [-d / 2 + .025, y + .12, 0]]), KANVAS); L.ulang('gesper', kotak(.02, .06, .04, 0, 0, 0, .006), ys.map(y => [-d / 2 + .05, y, .06]), KROM);
};
const kotakPita = (w, d, h, bahan = ABU) => L => { L.add('badan', kotak(w, d, h, 0, 0, h / 2, .04), bahan); L.ulang('pita', kotak(w + .02, .04, h + .02, 0, 0, h / 2, .04), deret(-d * .3, d * .3, 2).map(y => [0, y, 0]), BESI); L.add('tutup', silinder(.05, .04, 0, d * .1, h + .015, 'z', 14), HITAM); };
const sungsangKecil = () => L => { L.add('rumah', `${kotak(.17, .62, .2, 0, .2, 0, .02)} | add(${kotak(.12, .3, .14, 0, .62, 0, .02)})`, SENJATA); L.add('rusuk', satukan(deret(-.02, .42, 5).map(y => kotak(.19, .02, .22, 0, y, 0))), HITAM); L.ulang('hentak', silinder(.028, .5, 0, 0, 0, 'y', 12), [[-.11, .1, .08], [.11, .1, .08]], KROM); L.add('saluran', pipa(lengkung([[.08, .25, .04], [.24, .28, .02], [.3, .3, -.2], [.28, .32, -.5]], 3), .05), ABU); L.add('saluran_kiri', pipa(lengkung([[-.08, .25, -.04], [-.2, .3, -.1], [-.24, .34, -.5]], 3), .045), ABU); L.ulang('saluran_ruas', bubut([[.05, -.012], [.062, -.012], [.062, .012], [.05, .012], [.05, -.012]], 12), [[.29, .305, -.28], [.285, .315, -.4], [-.225, .33, -.34], [-.235, .335, -.44]], HITAM); };
const D = (kunci, warna, titik, fn) => {
  ISI_TITIK[kunci] = titik; DATA[`${kunci}-dalam`] = { nama: `Isi ${kunci.replace(/-/g, ' ')}`, kelompok: 'Isi kendaraan', halus: 24, kotor: .4, poros: {}, anak: {}, gerak: {}, titik };
  ASET[`${kunci}-dalam`] = () => { const K = new Tank(kunci, warna); fn(K, RUANG[kunci]);
    if (process.env.UJI) [...titik.duduk.map(t => [t, 1]), ...(titik.berdiri || []).map(t => [t, 0])].forEach(([[x, y, z], d]) => { const a = d ? y + 1.2 : y + 1.75, W = CAT('#c84a3a'); K.add('uji', bola(.23, .28, .25, x, -z, a - .25), CAT('#e8b48a')); K.add('uji', d ? bola(.27, .16, .32, x, -z, y + .36) : bola(.27, .17, .5, x, -z, y + .8), W); if (!d) K.add('uji', kotak(.26, .2, .6, x, -z, y + .3), W); });
    return K.baris; };
};

/* =====================================================================================================
   RUANG
   ===================================================================================================== */
const Y1 = .1, Z1 = 1.76, skala = (p, d, y = 0) => cermin(p.map(([a, b]) => [a * (1 - d), b * (1 - d) + y]));
RUANG['tank-menara-tanpa-awak-25'] = {
  kulit: { lambung: 'l', cangkang: 'm' }, zAtap: 1.68, zs: 1.12, cincin: [0, Y1, Z1, 1.0, .07],
  lambung: d => satukan([prismaX(susut([[-3.42, 1.06], [-2.98, .485], [2.92, .485], [3.4, .96], [3.35, 1.54], [2.0, 1.68], [-2.68, 1.68], [-2.96, 1.55]], d), -.99 + d, .99 - d), tigaSisi(susut([[-2.8, 1.17], [-2.68, 1.68], [2.0, 1.68], [3.35, 1.54], [3.3, 1.17]], d), susut(cermin([[1.5, 1.17], [1.5, 1.32], [1.32, 1.68], [1.3, 2.2]]), d))]),
  lubang: [silinder(.92, .5, 0, Y1, 1.74, 'z', 40), ...[-.62, 0, .62].map(x => prismaZ(rrect(.23, .25, .06, .06, 3).map(([p, q]) => [p + x, q - 2.0]), 1.5, 2.1))],
  menara: d => `${loftZ([[Z1 + .1 + d, skala([[.3, -1.3], [.65, -1.2], [1.1, -.28], [1.14, .85], [.8, 1.6]], d, Y1)], [Z1 + .3, skala([[.3, -1.45], [.62, -1.35], [1.26, -.32], [1.3, .9], [.92, 1.76]], d, Y1)], [Z1 + .56 - d, skala([[.26, -.9], [.52, -.8], [.96, -.2], [.98, .8], [.75, 1.5]], d, Y1)]])} | add(${silinder(.92 - d, .4, 0, Y1, Z1, 'z', 40)})`,
  lubangM: [], pindahA: /^(pelat_mukal|kemas_baterai|kisi0_(bingkai|dasar)|kisi1_(bingkai|dasar)$)/, pindahM: /^r_menara_(bidik|panel_isi|asapl)/, tutup: ['palkas', 'palkak', 'palkap', 'rws', 'aktifl'], rokKiri: true,
  porosIsi: { karusel: [0, .56, -Y1], angkat: [0, .9, -.75] }, anakIsi: { angkat: 'menara' }, gerakIsi: { karusel: ['y', -6.28, 6.28], angkat: ['py', 0, .95] },
};
const Y2 = -.2, Z2 = 1.98;
RUANG['kendaraan-tempur-selancar-05'] = {
  kulit: { lambung: 'l', cangkang: 'm' }, zAtap: 1.9, zs: 1.12, cincin: [0, Y2, Z2 + .02, .9, .06],
  lambung: d => satukan([prismaX(susut([[-3.55, 1.4], [-3.0, .57], [3.4, .57], [3.66, .8], [3.66, 2.13], [1.12, 2.13], [.92, 1.91], [-2.5, 1.91], [-3.36, 1.68]], d), -1.0 + d, 1.0 - d), tigaSisi(susut([[-2.95, 1.13], [-2.95, 1.78], [-2.5, 1.91], [.92, 1.91], [1.12, 2.13], [3.66, 2.13], [3.66, 1.13]], d), susut(cermin([[1.5, 1.13], [1.5, 1.58], [1.35, 1.94], [1.31, 2.6]]), d))]),
  lubang: [silinder(.82, .5, 0, Y2, 1.98, 'z', 36), kotak(.76, .5, 1.04, 0, 3.75, 1.42, .04), ...DUA.map(([s]) => prismaZ(rrect(.36, .74, .06, .06, 3).map(([p, q]) => [p + s * .52, q + 2.3]), 2.0, 2.5)), prismaZ(rrect(.24, .21, .06, .06, 3).map(([p, q]) => [p - .72, q - 1.95]), 1.8, 2.3)],
  menara: d => `${loftZ([[Z2 + .1 + d, skala([[.3, -.94], [.72, -.7], [.92, -.05], [.88, .6], [.6, .9]], d, Y2)], [Z2 + .2, skala([[.3, -.98], [.74, -.72], [.95, -.05], [.9, .62], [.61, .94]], d, Y2)], [Z2 + .6 - d, skala([[.26, -.56], [.56, -.42], [.71, 0], [.68, .5], [.48, .82]], d, Y2)]])} | add(${silinder(.82 - d, .4, 0, Y2, Z2, 'z', 36)})`,
  lubangM: [...DUA.map(([s]) => silinder(.225, .5, s * .36, Y2 + .24, Z2 + .64, 'z', 22))], pindahA: /^(sisi_apungl|knalpot|kisi)/, pindahM: /^r_menara_(bidik|asapl|asap0)/, tutup: ['palkas', 'palkatl', 'palkatr', 'palkap', 'palkak', 'rudal', 'pano'],
};

/* =====================================================================================================
   ISI TANK MENARA TANPA AWAK: tiga awak berjajar di kapsul hidung, sekat lapis baja, piringan pengisi otomatis di bawah menara kosong, mesin hibrida di belakang.
   Tata letak di balik sekat adalah perkiraan: belum ada gambar resmi bagian dalamnya.
   ===================================================================================================== */
D('tank-menara-tanpa-awak-25', ['#6b7650', '#59633f'], {
  duduk: [['sopir', -.62], ['komandan', 0], ['penembak', .62]].map(([n, x]) => [x, .57, 1.98, 0, n, { lantai: .12, maju: .5 }]), berdiri: [],
  kamera: [[.31, 1.38, 2.52, -.25, 1.0, 1.5], [.93, 1.58, 1.56, -.45, 1.0, 2.9]],
}, (K, R) => {
  const LT = .497, YS = -1.98, PUTIH = CAT('#c9cdbf', .7, .05), PEL = CAT('#5b6048', .6, .2); pelapis(K, 'lapis', d => R.lambung(d), [...R.lubang, kotak(5, 5, 4, 0, 1.12, 1)], { bukaa: bukaan(R.zAtap, R.zs) }, PUTIH); pelapis(K, 'lapis', d => R.menara(d), [kotak(.42, .9, .42, 0, Y1 - 1.62, Z1 + .32)], { bukam: KIRI_X() }, CAT('#8d9086', .6, .2), 'r_menara_');
  K.add('lantai', kotak(1.96, 1.6, .02, 0, -2.17, LT), ABU); K.add('lantai_belakang', kotak(1.96, 4.2, .02, 0, .78, LT), ABU);
  // sekat kapsul: pelat tebal berusuk, pintu darurat kecil, kabel tembus
  K.add('sekat', `${prismaY(cermin([[.985, .49], [.985, 1.175], [1.49, 1.175], [1.49, 1.31], [1.32, 1.665]]), -1.44, -1.36)}`, PUTIH); K.ulang('sekat_rusuk', kotak(.05, .04, 1.1, 0, 0, 0, .01), [-.93, -.31, .31, .93].map(x => [x, -1.455, 1.1]), KREM2); K.ulang('sekat_baut', silinder(.018, .02, 0, 0, 0, 'y', 6), deret(-.9, .9, 9).flatMap(x => [[x, -1.447, .56], [x, -1.447, 1.62]]), KROM);
  // tiga stasiun kerja yang sama: jok rebah, sandaran kepala, sabuk, setir tanduk, pedal, tiga layar
  [-.62, 0, .62].forEach((x, i) => {
    K.add(`jok${i}`, `${kotak(.42, .42, .07, x, YS + .02, .535, .03)} | add(${kotak(.42, .09, .56, 0, 0, .28, .035)} | rot(-10,0,0) | move${P(x, YS + .24, .56)}) | add(${kotak(.26, .07, .16, x, YS + .4, 1.2, .03)})`, KULIT); K.add(`jok_rangka${i}`, satukan([...DUA.map(([s]) => pipa([[x + s * .2, YS + .3, .52], [x + s * .2, YS + .4, 1.1]], .016)), pipa([[x - .06, YS + .42, 1.08], [x - .06, YS + .43, 1.24]], .012), pipa([[x + .06, YS + .42, 1.08], [x + .06, YS + .43, 1.24]], .012)]), BESI);
    K.ulang(`sabuk${i}`, `${kotak(.045, .012, .5, 0, 0, .25)} | rot(-10,0,0)`, DUA.map(([s]) => [x + s * .11, YS + .183, .58]), KANVAS);
    K.taruh(`layar${i}`, [x, -2.76, 1.12], 0, layar(.36, .26)); DUA.forEach(([s], j) => K.taruh(`layar_sisi${i}${j}`, [x + s * .245, -2.7, 1.13], s * -38, layar(.17, .22))); K.add(`meja${i}`, `${kotak(.5, .2, .04, x, -2.74, .95, .012)} | add(${kotak(.06, .06, .44, x, -2.82, .74)})`, HITAM); K.ulang(`tombol${i}`, silinder(.011, .012, 0, 0, 0, 'z', 8), deret(-.2, .2, 9).map(u => [x + u, -2.67, .975]), i % 2 ? KROM : CAT('#c2402c'));
    K.taruh(`kendali${i}`, [x, -2.5, .92], 0, gagangTembak(), .72); K.add(`kendali_lengan${i}`, pipa([[x, -2.5, .9], [x, -2.72, .93]], .018), HITAM); K.taruh(`r_bukaa_periskop${i}`, [x, -2.42, 1.6], 0, periskop(), .62);
  });
  K.taruh('pedal', [-.62, -2.66, LT], 0, pedal(2, .15)); K.ulang('tatakan_kaki', `${kotak(.34, .2, .03, 0, 0, 0, .01)} | rot(-28,0,0)`, [[0, -2.68, .56], [.62, -2.68, .56]], BESI);
  // layar lebar pemandangan luar melengkung di atas layar kerja, lampu, pendingin, radio, perlengkapan
  K.add('r_bukaa_layar_lebar', `${kotak(1.7, .04, .15, 0, -2.79, 1.47, .012, [18, 0, 0])}`, HITAM); K.ulang('r_bukaa_layar_lebar_muka', `${kotak(.5, .008, .11, 0, 0, 0)} | rot(18,0,0)`, [-.55, 0, .55].map(x => [x, -2.766, 1.465]), HIJAU_LAYAR);
  [-.31, .31].forEach((x, i) => K.taruh(`r_bukaa_lampu${i}`, [x, -1.75, 1.655], 0, lampuKabin(), .8)); K.taruh('radio', [1.24, -1.8, 1.19], -90, radio({ dua: true }), .8); K.taruh('radio_kiri', [-1.24, -2.3, 1.19], 90, radio({ dua: false }), .8); K.taruh('pemadam', [-1.22, -1.62, 1.18], 0, pemadam(), .75); K.taruh('ransel', [1.24, -2.3, 1.19], -90, ransel(true), .8); K.taruh('alat', [-1.26, -1.95, 1.19], 90, kotakAlat(), .8);
  DUA.forEach(([s], i) => { K.add(`pendingin${i}`, `${pipa(lengkung([[s * .31, -1.47, 1.45], [s * .31, -1.5, .9], [s * .31, -1.56, .62]], 3), .035)}`, HITAM); }); K.taruh('kabel', [.97, -2.0, .82], 0, kabelDinding([[0, -.6, 0], [0, .5, 0]], .012));
  // piringan pengisi otomatis: 20 peluru 105 mm berdiri melingkar, lift di belakang laras
  K.part('karusel', [0, Y1, .56], null, () => { const N = 20, at = (r, z, g = 0) => lingkar(N, r, (a, b) => [a, Y1 + b, z], g);
    K.add('piring', `${bubut([[.2, 0], [.92, 0], [.92, .06], [.88, .06], [.88, .02], [.28, .02], [.28, .5], [.2, .5], [.2, 0]], 36)} | move${P(0, Y1, .53)}`, KREM2); K.ulang('peluru', bubut([[0, 0], [.07, 0], [.07, .02], [.062, .03], [.06, .5], [.052, .53], [.05, .6], [.036, .74], [0, .84]], 12), at(.76, .56), PEL); K.ulang('pangkal', silinder(.071, .02, 0, 0, 0, 'z', 14), at(.76, .565), KUNING); K.add('ring_atas', `${bubut([[.66, 0], [.86, 0], [.86, .02], [.66, .02], [.66, 0]], 36)} | cut(${satukan(at(.76, .01).map(([a, b]) => silinder(.073, .1, a, b - Y1, .01, 'z', 12)))}) | move${P(0, Y1, .98)}`, BESI); K.ulang('jari', kotak(.42, .03, .02), lingkar(5, .47, (a, b) => [a, Y1 + b, .99]), BESI, lingkar(5, 1, (a, b, t) => [0, 0, t * 180 / Math.PI])); });
  K.ulang('r_menara_rel_angkat', kotak(.035, .05, 1.2), DUA.map(([s]) => [s * .12, .95, 1.55]), BESI); K.part('angkat', [0, .75, .9], null, () => K.add('baki', `${kotak(.26, .08, .05, 0, .92, .62)} | add(${bubut([[.075, 0], [.092, 0], [.092, .2], [.075, .2], [.075, 0]], 18)} | cut(${kotak(.4, .1, 1, 0, -.09, 0)}) | move(0,0.84,0.6))`, KREM2));
  K.taruh('r_laras_meriam', [0, Y1 - .85, Z1 + .3], 0, sungsang(.8, -1), .8); K.add('r_menara_pendorong', `${kotak(.2, .5, .16, 0, 1.38, Z1 + .3, .03)} | add(${silinder(.045, .3, 0, 1.0, Z1 + .3, 'y', 14)})`, ABU);
  K.add('r_menara_dasar', `${prismaZ(cermin([[.5, Y1 + .9], [1.0, Y1 + .7], [.84, Y1 + 1.52]]), Z1 + .105, Z1 + .135)}`, KREM2);
  DUA.forEach(([s], i) => { K.taruh(`r_menara_elektronik${i}`, [s * .92, Y1 + .42, Z1 + .15], s * -90, radio({ dua: true }), .8); K.add(`r_menara_kotak${i}`, `${kotak(.4, .42, .28, s * .6, Y1 + 1.25, Z1 + .27, .02)}`, HITAM); K.ulang(`r_menara_kotak_sirip${i}`, kotak(.36, .012, .24), deret(-.16, .16, 6).map(u => [s * .6, Y1 + 1.25 + u, Z1 + .3]), BESI); }); K.add('r_menara_kabel', satukan(DUA.map(([s]) => pipa(lengkung([[s * .8, Y1 + 1.0, Z1 + .2], [s * .86, Y1 + .8, Z1 + .16], [s * .9, Y1 + .66, Z1 + .2]], 3), .018))), HITAM);
  // ruang tenaga: mesin diesel + generator, motor listrik, kemasan baterai di sponson
  K.taruh('api', [0, 1.28, LT], 0, dindingApi(1.94, 1.13)); K.taruh('mesin', [0, 1.92, LT + .02], 0, mesinV({ L: .95, w: .82, h: .82 })); K.add('generator', `${silinder(.3, .3, 0, 2.6, .92, 'y', 26)} | add(${silinder(.34, .06, 0, 2.5, .92, 'y', 26)})`, ABU); K.add('motor_listrik', satukan(DUA.map(([s]) => `${silinder(.24, .34, s * .72, 2.86, .8, 'x', 22)} | add(${silinder(.1, .5, s * .7, 2.86, .8, 'x', 14)})`)), CAT('#5f6a5c', .6, .2)); K.ulang('motor_sirip', bubut([[.235, -.01], [.262, -.01], [.262, .01], [.235, .01], [.235, -.01]], 22) + ' | rot(0,90,0)', DUA.flatMap(([s]) => [.6, .68, .76, .84].map(x => [s * x, 2.86, .8])), BESI);
  K.ulang('baterai', `${kotak(.34, .42, .3, 0, 0, .15, .02)} | add(${kotak(.3, .38, .03, 0, 0, .31, .01)})`, DUA.flatMap(([s]) => [1.6, 2.08, 2.56].map(y => [s * 1.24, y, 1.18])), CAT('#3f4a55', .6, .2)); K.add('kabel_daya', satukan(DUA.map(([s]) => pipa([[s * 1.06, 1.6, 1.25], [s * 1.03, 2.5, 1.25], [s * .9, 2.72, 1.05]], .024))), CAT('#c9772e', .6, .1)); DUA.forEach(([s], i) => K.taruh(`tangki${i}`, [s * 1.24, .1, 1.18], 0, kotakPita(.36, 1.5, .34)));
});

/* =====================================================================================================
   ISI KENDARAAN TEMPUR SELANCAR: sopir kiri depan, mesin kanan depan, menara dua orang, enam prajurit berhadapan, dua pompa jet air di pojok belakang.
   ===================================================================================================== */
D('kendaraan-tempur-selancar-05', ['#66777b', '#536367'], {
  duduk: [[-.72, .8, 1.88, 0, 'sopir', { lantai: .24, maju: .5 }], [-.36, 1.46, .0, 0, 'penembak', { lantai: .42, maju: .4 }], [.36, 1.46, .0, 0, 'komandan', { lantai: .42, maju: .4 }], ...[1.42, 2.02, 2.62].map(y => [-.92, .96, -y, 90, 'prajurit', { lantai: .36, maju: .3 }]), ...[1.42, 2.02, 2.62].map(y => [.92, .96, -y, -90, 'prajurit', { lantai: .36, maju: .3 }])], berdiri: [],
  kamera: [[0, 1.85, -3.35, 0, 1.2, .2], [.1, 1.75, -1.15, -.2, 1.15, -3.4]],
}, (K, R) => {
  const LT = .585, YS = [1.42, 2.02, 2.62], KR = 1.0; pelapis(K, 'lapis', d => R.lambung(d), R.lubang, { bukaa: bukaan(R.zAtap, R.zs) }, CAT('#aab7b4', .75, .05)); pelapis(K, 'lapis', d => R.menara(d), [...R.lubangM, kotak(.34, .7, .36, 0, Y2 - 1.1, Z2 + .36)], { bukam: KIRI_X() }, CAT('#aab7b4', .75, .05), 'r_menara_');
  K.add('lantai', kotak(1.98, 6.2, .025, 0, .3, LT), ABU); K.ulang('lantai_alur', kotak(.12, .025, .012), deret(1.2, 3.4, 9).flatMap(y => [-.3, 0, .3].map(x => [x, y, LT + .016])), BESI);
  // mesin kanan depan di balik sekat
  K.add('sekat', `${kotak(.03, 1.9, 1.28, -.2, -2.05, 1.25)} | add(${kotak(1.6, .03, .76, .6, -1.12, 1.51)}) | add(${kotak(1.17, .03, .56, .39, -1.12, .87)})`, KREM2); K.add('sekat_kisi', satukan(deret(1.35, 1.7, 6).map(z => kotak(.6, .04, .02, .55, -1.1, z))), HITAM); K.taruh('mesin', [.42, -1.95, LT + .02], 0, mesinV({ L: 1.15, w: .82, h: .92 })); K.add('roda_gigi_depan', `${kotak(1.5, .36, .36, 0, -2.88, .92, .05)} | add(${silinder(.14, 1.9, 0, -2.88, .9, 'x', 18)})`, ABU); K.taruh('saringan', [1.24, -1.7, 1.15], 0, kotakPita(.4, .7, .42));
  // sopir
  K.taruh('sopir_kursi', [-.72, -1.88, .8], 0, kursi({ h: .8 - LT, rz: -.03 })); K.taruh('sopir_setir', [-.72, -2.44, LT + .58], 0, kemudi(.17, -50, .4)); K.taruh('sopir_pedal', [-.72, -2.62, LT], 0, pedal(2, .15)); K.taruh('sopir_panel', [-.72, -2.74, 1.5], 0, papanJarum(.5, .24, [[-.15, .02, .06, -40], [0, .02, .06, 25], [.15, .02, .06, 70]], { sakelar: [[-.12, -.08], [-.06, -.08], [0, -.08]], lampu: [[.07, -.08], [.13, -.08]] })); K.taruh('r_bukaa_sopir_periskop', [-.72, -2.28, 1.86], 0, periskop(), .72); K.taruh('sopir_tuas_papan', [-.36, -2.2, LT], 0, tuas(.42)); K.taruh('pemadam_sopir', [-1.24, -1.5, 1.15], 0, pemadam(), .8);
  // keranjang menara
  K.taruh('r_menara_keranjang', [0, Y2, KR], 0, keranjang(.74, 1.92 - KR)); K.taruh('r_laras_meriam', [0, Y2 - .5, Z2 + .34], 0, sungsangKecil(), .85); DUA.forEach(([s], i) => { const n = i ? 'kom' : 'pen'; K.taruh(`r_menara_kursi_${n}`, [s * .36, 0, 1.46], 0, kursi({ h: 1.46 - KR, w: .32, d: .34, sandar: .3 })); K.taruh(`r_menara_layar_${n}`, [s * .5, Y2 - .5, 2.13], s * -14, layar(.26, .2)); K.taruh(`r_menara_gagang_${n}`, [s * .38, Y2 - .32, 1.82], 0, gagangTembak(), .72); }); K.taruh('r_menara_lampu', [0, Y2 + .55, Z2 + .575], 0, lampuKabin(), .7); K.ulang('r_menara_kotak_peluru', `${kotak(.2, .4, .4, 0, 0, .2, .015)} | add(${kotak(.215, .415, .03, 0, 0, .38, .008)})`, [[-.13, .28, KR + .01], [.13, .28, KR + .01]], CAT('#565d42'));
  // ruang pasukan: bangku berhadapan, sandaran di dinding, helm & ransel di jaring, senapan di klem, peti peluru di bawah bangku
  K.taruh('bangku_kiri', [-.94, 0, .96], 0, bangku(YS, { h: .36, sandar: .42, jarak: .58 })); K.taruh('bangku_kanan', [.94, 0, .96], 180, bangku(YS.map(y => -y), { h: .36, sandar: .42, jarak: .58 })); YS.forEach((y, i) => DUA.forEach(([s], j) => K.taruh(`peti${i}${j}`, [s * .87, y, LT + .015], 90, petiPeluru(i === 1), .72)));
  K.ulang('sandaran_dinding', kotak(.12, 1.8, .06, 0, 0, 0, .02), DUA.map(([s]) => [s * 1.34, 2.02, 1.18]), KREM2); K.ulang('senapan', satukan([kotak(.035, .5, .06, 0, 0, 0, .01), silinder(.012, .46, 0, -.44, .01, 'y', 8), kotak(.03, .05, .14, 0, .04, -.08, .006), kotak(.034, .24, .1, 0, .34, -.02, .015)]), DUA.flatMap(([s]) => [[s * 1.38, 1.65, 1.72], [s * 1.38, 2.65, 1.72]]), SENJATA); K.ulang('klem', kotak(.04, .03, .1), DUA.flatMap(([s]) => [1.45, 1.85, 2.45, 2.85].map(y => [s * 1.41, y, 1.72])), BESI);
  DUA.forEach(([s], j) => { K.taruh(`ransel${j}`, [s * 1.22, .85, 1.15], s * -90, ransel(!j)); K.taruh(`ransel_b${j}`, [s * 1.22, .35, 1.15], s * -90, ransel(!!j)); });
  K.add('r_bukaa_lampu', satukan(YS.slice(0, 2).map(y => kotak(.09, .24, .05, 0, y + .3, 2.105, .01))), KREM); K.add('r_bukaa_pegangan', satukan(DUA.map(([s]) => pipa([[s * .93, 1.2, 2.13], [s * .93, 1.23, 2.05], [s * .93, 3.1, 2.05], [s * .93, 3.13, 2.13]], .013))), BESI);
  // pompa jet air kiri-kanan: rumah siput, pipa isap ke lantai, poros
  DUA.forEach(([s], j) => { K.add(`pompa${j}`, `${silinder(.27, .5, s * 1.12, 3.36, 1.43, 'y', 24)} | add(${bubutY([[.2, 0], [.31, 0], [.31, .06], [.2, .06], [.2, 0]], s * 1.12, 3.12, 1.43, 24)})`, CAT('#5f6f74', .6, .2)); K.ulang(`pompa_baut${j}`, silinder(.016, .03, 0, 0, 0, 'y', 6), lingkar(10, .285, (a, b) => [s * 1.12 + a, 3.1, 1.43 + b]), KROM); K.add(`pompa_isap${j}`, `${loftZ([[.6, rrect(.16, .24, .04, .04, 3).map(([a, b]) => [a + s * .78, b + 3.32])], [1.2, rrect(.14, .18, .05, .05, 3).map(([a, b]) => [a + s * .92, b + 3.36])]])}`, CAT('#5f6f74', .6, .2)); });
  K.taruh('radio', [-1.22, -.2, 1.15], 90, radio({ dua: true }), .9); K.taruh('kotak_alat', [1.22, -.3, 1.15], -90, kotakAlat()); K.taruh('kabel', [1.47, 0, 1.45], 0, kabelDinding([[0, -.9, 0], [0, 3.0, 0]], .012)); K.taruh('pemadam', [.62, 3.4, LT + .01], 180, pemadam(), .9);
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-tank-8.mjs', ASET);
