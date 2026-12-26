// Kit episode 042 (Old 666, Bougainville 16 Juni 1943).
// Pakai: node tools/forma/kit-old666.mjs [kunci…] → assets/forma/src/<kunci>.forma, lalu forma-build → cek-kedip → tanam-tekstur.
// Acuan: Boeing B-17E (bentang 31,62 · panjang 22,50 · tinggi 5,85 m). Beda dari B-17G di stok: tanpa kubah dagu, hidung kaca berangka
// dengan senapan 12,7 mm tambahan, dua jendela pinggang tepat berhadapan. Perkiraan: letak persis senapan tambahan dan kamera di badan pesawat ini.
// Set jarak dekat (hidung, kokpit) memakai titik asal yang sama dengan pesawatnya, jadi bisa ditukar di tempat.
import {
  pabrikCerita, tulisCerita, gab, potong, pipaH, pasangAlat, pasangM2, sabuk, jamPanel, lubangPeluru, acak,
  KUNINGAN, SENJATA_GELAP, GARIS_JAM, gunung, lembar as permukaan, kelapa, pohonHutan, semakTropis, tanam, luwes,
  badan, cangkang, kotak, silinder, bubutY, bola, pipa, deret, CAT, M, hex, HITAM, KROM, BESI, KULIT, KANVAS, f,
} from './alat-cerita.mjs';
import {
  Bentuk, kulitBadan, sayapUtama, stabilo, siripTegak, ujungBulat, kanopi, cowling, nasel, runcing, kipas, kakiUtama, rodaEkor,
  hidungKaca, kubahBadan, antenaKawat, lampuSayap, pitot, kokpit, rongga, tempel, jendelaTembus, prismaY, prismaX, prismaZ,
  DALAM, KNALPOT, DUA, BENING, diSayap,
} from './kit-alut-baling.mjs';
import { BENTENG, pinggang, ujungKaca, ruangBom } from './kit-alut-baling-6.mjs';

export const ASET = {};
export const DATA = {};
const buat = pabrikCerita(ASET, DATA);

/* ---------- warna ---------- */
const ZAITUN = CAT('#4f5538', .82);
const PERUT = CAT('#868c8b', .78);
const HIJAU = CAT('#7f8b5e', .72);
const HIJAU_TUA = CAT('#5f6b47', .74);
const ALUMINIUM = CAT('#a9aeae', .45, .5);
const HITAM_KUSUT = CAT('#1d1f20', .8);
const LANTAI_KAYU = M('planks', hex('#9a7a4e'), .85);
const KERTAS = M('paper', hex('#d9cfae'), .9);
const KUNING = CAT('#c9a032', .6);
const MERAH = CAT('#9c2f24', .55);
const KABEL = CAT('#17191a', .6);
const Z = BENTENG.Z;
const badanBenteng = seg => new Bentuk(BENTENG.st(Z), { seg });

/* ================= 1. PESAWAT, TAMPAK LUAR ================= */
const JENDELA = { y: 5.1, d: 14, uk: [.85, .5], geser: 0 };
const zMesin = x => Z - .58 + x * .078;
const SAYAP = [[.9, -2.72, 5.0, Z - .5, .17, .02, 0], ...ujungBulat([[1.2, -2.7, 4.95, Z - .48, .17, .02, 0], [14.6, -.3, 2.25, Z + .58, .11, .02, 0]], 1.21, .4)];

function pesawatLuar(K) {
  const B = badanBenteng(26);
  K.lubang = [];
  // jendela hidung, ruang radio
  jendelaTembus(K, B, [-5.3], 16, .42, .3, { bingkai: ZAITUN });
  jendelaTembus(K, B, [1.75, 2.35], 32, .32, .3, { bingkai: ZAITUN, buka: true });
  rongga(K, B, -4.72, 8.6, .05);
  // hidung kaca berangka: 2 gelung + 8 rusuk
  hidungKaca(K, B, { sampai: -5.95, dalam: -4.9, bingkai: [-6.72, -6.38], rel: [90, 45, 135, 0, 180, -45, -135, -90], warna: ZAITUN, lantai: -.45 });
  pasangM2(K, 'mghidung', [0, -6.62, Z + .16], { dongak: 4 });
  for (const s of [-1, 1]) {
    kokpit(K, B, { y: -3.55, w: .82, z: Z + .3, depan: .85, belakang: .45, lantai: .42, dx: s * .42, tongkat: 'setir', lubang: s < 0, dinding: false, panel: s < 0, peran: s > 0 ? 'pilot' : 'kopilot' });
  }
  ruangBom(K, B, -1.5, 1.1, .62, { zA: Z + .55, rongga: true, bahan: PERUT, isi: false });
  kubahBadan(K, B, 'kubah1', -2.25, .58, { tinggi: .62, L: 1.0, dongak: 12, bahan: ZAITUN, benam: .06, tembus: true, jok: false, jarak: .48 });
  kubahBadan(K, B, 'kubah2', 3.55, .58, { bawah: true, tinggi: .72, L: .95, dongak: -20, bahan: PERUT, benam: .12, arah: 180, sumur: .3 });
  pinggang(K, B, JENDELA.y, JENDELA.d, JENDELA.uk, { bingkai: ZAITUN, geser: 0, tembus: true, buka: true });
  // jendela kamera foto di perut, di belakang kubah bola
  K.add('jendela_kamera', tempel(B, 4.45, -90, [.42, .42, .03], { tanam: .75 }), HITAM);
  K.add('jendela_kamera_bingkai', `${tempel(B, 4.45, -90, [.52, .52, .036], { tanam: .7 })} | cut(${tempel(B, 4.45, -90, [.42, .42, .2], { tanam: .5 })})`, PERUT);
  K.add('jendela_kamera_lensa', silinder(.1, .05, 0, 4.45, B.bawah(4.45) - .004, 'z', 24), M('glass', hex('#22303a'), .1, .3));
  kulitBadan(K, 'badan', B, {
    bahan: ZAITUN, bawah: { bahan: PERUT, k: .45 }, buka: { y0: -4.6, y1: 8.4, x: -.02, z: Z - .1 },
    panel: [-4.8, -2.9, -1.6, 1.2, 2.6, 4.6, 7.2, 9.0, 11.0, 12.8], garis: [[50, -2.8, 13], [-22, -5, 13]],
  });
  const dalam = badan(B.potong(-4.7, 8.58, -.045), { n: 1, seg: 26 });
  K.add('geladak', `${kotak(2.2, 3.12, .05, 0, -3.14, Z - .147)} | intersect(${dalam})`, DALAM.hijau);
  K.add('lantai', `${kotak(2.4, 7.4, .05, 0, 4.88, Z - .835)} | cut(${silinder(.485, .3, 0, 3.55, Z - .8, 'z', 22)}) | intersect(${dalam})`, DALAM.kayu);
  kanopi(K, B, {
    st: [[-4.55, .62, Z + 1.16, 2.8], [-4.1, .8, Z + 1.55, 3], [-3.4, .82, Z + 1.68, 2.8], [-2.85, .7, Z + 1.55, 2.5], [-2.5, .4, Z + 1.24]],
    bingkai: [-4.12, -3.75, -3.3, -2.9], rel: [90, 60, 32], warna: ZAITUN,
  });
  ujungKaca(K, B, 'mgekor', { L: .62, warna: ZAITUN, laras: 2, jarak: .1, tutup: .35 });
  K.add('r_bukaa_pintu_awak', tempel(B, 7.6, 172, [.72, .85, .02], { tanam: .75 }), CAT('#454b31', .8));
  // sayap, mesin, baling-baling
  sayapUtama(K, 'sayap', SAYAP, { atas: ZAITUN, bawah: PERUT, ail: [8.4, 14.2, .8], flap: [1.6, 8.2, .8] });
  for (const [x, yd, yb, luar] of [[3.2, -5.1, 1.7, 0], [6.7, -4.35, .3, 1]]) {
    const z = zMesin(x), X = [-x, x];
    nasel(K, 'nasel' + luar, X, [[yd + 1.0, .66, .68, .68, z], [yd + 1.9, .62, .62, .7, z], [yd + 3.4, .5, .5, .6, z - .02], [yb, .06, .08, .12, z + .1]], { bahan: ZAITUN, bawah: { bahan: PERUT, k: .3 }, panel: [yd + 1.7] });
    cowling(K, 'mesin' + luar, X, yd, z, .7, 1.1, { mulut: .5, ekor: .69, bahan: ZAITUN, n: 9, baris: 1, sirip: 16 });
    for (const [s, n] of DUA) {
      K.add('turbo_' + luar + n, `${silinder(.24, .05, s * x, yd + 2.7, z - .62, 'z', 18)} | add(${pipa([[s * x, yd + 1.3, z - .66], [s * x, yd + 2.6, z - .62]], .09)})`, KNALPOT);
    }
  }
  [-6.7, -3.2, 3.2, 6.7].forEach((x, i) => {
    const luar = Math.abs(x) > 5;
    kipas(K, 'baling' + (i + 1), x, (luar ? -4.35 : -5.1) - .2, zMesin(Math.abs(x)), 1.77, 3, { lebar: .32, spinner: [.17, .32] });
  });
  // roda
  for (const [s, n] of DUA) {
    kakiUtama(K, 'f' + n, { x: s * 3.2, y: -2.35, R: .71, W: .42, ya: -2.0, za: zMesin(3.2) - .4, sisi: s, r: .085 });
    K.add('sumur_' + n, kotak(.7, 1.5, .1, s * 3.2, -1.2, zMesin(3.2) - .62), HITAM);
  }
  rodaEkor(K, 0, 9.6, Z - .28, .33, .2, { zR: 1.75 });
  // ekor
  stabilo(K, runcing(.1, 3.4, 10.4, 6.55, 1.75, 11.9, { z: Z + .5, dih: 0, t0: .11, t1: .08, m: 0, r: .6 }), { atas: ZAITUN, bawah: PERUT, elev: [.55, 6.0, [13.0, 13.0]] });
  siripTegak(K, 'sirip', SIRIP, { bahan: ZAITUN, kemudi: { z0: Z + .62, z1: Z + 4.55, u: [13.25, 13.15] } });
  lampuSayap(K, 15.4, .5, Z + .66);
  pitot(K, 0, -5.7, Z - .92, .4);
  antenaKawat(K, [0, .2, Z + 1.22], [0, 12.2, Z + 4.52], .5);
  K.titik.duduk.push([.42, Z - .37, -2.42, 0, 'operator radio']);
  K.titik.berdiri = [[0, Z - .12, 2.25, 0, 'penembak punggung'], [.08, Z - .81, -5.1, Math.PI / 2, 'penembak pinggang kiri'], [-.08, Z - .81, -5.1, -Math.PI / 2, 'penembak pinggang kanan']];
  return B;
}
const SIRIP = [[Z + .5, 13.6, 1.0], [Z + 1.02, 5.6, 9.0], [Z + 1.15, 7.6, 7.0], [Z + 1.65, 9.2, 5.35], [Z + 2.8, 10.55, 3.9], [Z + 4.0, 11.5, 2.75], [Z + 4.5, 12.05, 2.0], [Z + 4.68, 12.6, 1.1]];
const SIKAP = [-.1163, .71, 2.35];
const PESAWAT = { kelompok: '042 Old 666', acuan: 'Boeing B-17E Flying Fortress', tahun: 1942, ukuran: [31.62, 22.5, 5.85], buka: ['bukaa'], sikap: SIKAP, lukis: { keluarga: 'udara', px: 2048 } };

buat('pengebom-pengintai-42', { ...PESAWAT, nama: 'Pengebom pengintai (Old 666)' }, K => { pesawatLuar(K); });

/* ---------- 187 lubang tembakan ---------- */
/** titik di permukaan badan, sayap, ekor + arah luarnya; jumlah tepat 187 */
function titikLubang(B) {
  const R = acak(666), L = [];
  const normal = (y, d) => { const a = B.titik(y, d, 0), b = B.titik(y, d, .1), v = b.map((q, i) => q - a[i]), n = Math.hypot(...v); return v.map(q => q / n); };
  const kecil = () => [.028, .034, .042][Math.floor(R() * 3)];
  // badan: berkelompok, bukan merata
  const pusat = [[-3.1, 20], [-1.4, 160], [2.6, 12], [4.2, 170], [6.6, 35], [8.4, 150], [10.6, 20], [11.8, 165], [7.5, -10], [0.6, 30]];
  while (L.length < 96) {
    const [y0, d0] = pusat[Math.floor(R() * pusat.length)];
    const y = y0 + (R() - .5) * 2.6, d = d0 + (R() - .5) * 60;
    const p = B.titik(y, d, .002);
    const diJendela = Math.abs(y - JENDELA.y) < .62 && Math.abs(p[2] - (Z + .28)) < .45;
    if (y < -5.6 || y > 13 || (y > -4.7 && y < -2.4 && Math.sin(d / 57.3) > .55) || diJendela) continue;
    L.push([p, normal(y, d), L.length % 24 === 0 ? .075 : kecil()]);
  }
  // sayap: atas dan bawah
  while (L.length < 151) {
    const s = R() < .5 ? -1 : 1, x = 1.8 + R() * 11.8, u = .2 + R() * .5;
    if ([3.2, 6.7].some(m => Math.abs(x - m) < .85)) continue;
    const [, y, z] = diSayap(SAYAP, x, u), q = SAYAP.find(a => a[0] >= x), atas = R() < .7 ? 1 : -1;
    const tebal = 5 * q[4] * q[2] * (.2969 * Math.sqrt(u) - .126 * u - .3516 * u * u + .2843 * u ** 3 - .1036 * u ** 4);
    L.push([[s * x, y, z + atas * (tebal + .004)], [0, 0, atas], L.length % 20 === 0 ? .08 : kecil()]);
  }
  // sirip tegak: kiri dan kanan
  while (L.length < 187) {
    const z = Z + 1.7 + R() * 2.4, i = SIRIP.findIndex(a => a[0] > z), a = SIRIP[i - 1], b = SIRIP[i], t = (z - a[0]) / (b[0] - a[0]);
    const y0 = a[1] + (b[1] - a[1]) * t, c = a[2] + (b[2] - a[2]) * t, u = .25 + R() * .3, s = R() < .5 ? -1 : 1;
    const tebal = 5 * .09 * c * (.2969 * Math.sqrt(u) - .126 * u - .3516 * u * u + .2843 * u ** 3 - .1036 * u ** 4);
    L.push([[s * (tebal + .003), y0 + c * u, z], [s, 0, 0], L.length % 17 === 0 ? .07 : kecil()]);
  }
  return L;
}
buat('pengebom-pengintai-42-lubang', { ...PESAWAT, nama: 'Old 666 sesudah mendarat, 187 lubang tembakan' }, K => {
  const B = pesawatLuar(K);
  lubangPeluru(K, 'lubang', titikLubang(B));
});

/* ================= 2. HIDUNG DARI DALAM (jarak dekat) ================= */
const DEK_HIDUNG = Z - .62;
/** dinding badan pesawat y0–y1 dilihat dari dalam: kulit luar, lapisan hijau, gading, senar memanjang */
function selongsong(K, B, y0, y1, { gading = [], senar = [], lubang = [], dalam = .05 } = {}) {
  const kulit = cangkang(B.potong(y0, y1), .02, { buka: [true, true], n: 1, seg: B.seg });
  const lapis = cangkang(B.potong(y0 + .005, y1 - .005, -.024), .012, { buka: [true, true], n: 1, seg: B.seg });
  K.add('kulit_luar', potong(kulit, lubang), ZAITUN);
  K.add('lapis_dalam', potong(lapis, lubang), HIJAU);
  gading.forEach(y => K.add('gading', potong(cangkang(B.potong(y - .02, y + .02, -.03), dalam, { buka: [true, true], n: 1, seg: B.seg }), lubang), HIJAU_TUA));
  gading.forEach(y => K.add('gading_bibir', potong(cangkang(B.potong(y + .016, y + .05, -.03 - dalam + .012), .012, { buka: [true, true], n: 1, seg: B.seg }), lubang), HIJAU_TUA));
  senar.forEach(d => K.add('senar', potong(pipaH(deret(y0 + .02, y1 - .02, 6).map(y => B.titik(y, d, -.045)), .014, 6), lubang), HIJAU_TUA));
}
/** kursi awak bertulang pipa: jok, sandaran, sabuk. menghadap −y */
function kursiPembidik() {
  const pipaRangka = gab([
    ...[-1, 1].map(s => pipaH([[s * .19, -.16, .0], [s * .19, -.17, .33], [s * .19, -.155, .36], [s * .19, -.12, .372], [s * .19, .14, .378], [s * .19, .18, .4], [s * .19, .2, .45], [s * .19, .285, .82]], .014, 10)),
    ...[-1, 1].map(s => pipaH([[s * .19, .16, .0], [s * .19, .17, .38]], .014, 8)),
    pipaH([[-.19, .285, .82], [-.185, .291, .85], [-.165, .296, .875], [-.13, .298, .885], [.13, .298, .885], [.165, .296, .875], [.185, .291, .85], [.19, .285, .82]], .014, 10),
    pipaH([[-.19, .165, .1], [.19, .165, .1]], .011, 8), pipaH([[-.19, -.165, .1], [.19, -.165, .1]], .011, 8),
  ]);
  const jahit = gab(deret(-.12, .12, 4).map(x => kotak(.006, .36, .006, x, -.005, .4595)));
  const jahit2 = gab(deret(-.12, .12, 4).map(x => kotak(.006, .006, .3, x, .19, .66, 0, [-14, 0, 0])));
  return [
    [pipaRangka, ALUMINIUM, 'rangka'],
    [gab([kotak(.4, .4, .03, 0, 0, .375, .01), kotak(.36, .02, .36, 0, .258, .66, .008, [-14, 0, 0])]), HIJAU_TUA, 'cangkang'],
    [gab([kotak(.38, .37, .075, 0, -.005, .42, .03), kotak(.36, .07, .37, 0, .225, .665, .03, [-14, 0, 0])]), KULIT, 'bantalan'],
    [gab([jahit, jahit2]), CAT('#2b1c14', .8), 'benang'],
    [gab([[-.11, 12], [.11, -12]].map(([x, a]) => kotak(.045, .008, .36, x, .185, .665, .002, [-14, 0, a / 4]))), KANVAS, 'sabuk_bahu'],
    [gab([kotak(.3, .045, .008, -.02, -.06, .464, .002, [0, 0, 24]), kotak(.26, .045, .008, .05, .04, .466, .002, [0, 0, -30])]), KANVAS, 'sabuk_pinggang'],
    [gab([kotak(.055, .06, .014, .03, -.03, .474, .004, [0, 0, 24]), kotak(.03, .035, .012, -.09, .09, .47, .003)]), KROM, 'gesper'],
  ];
}
/** kotak peluru 12,7 mm terbuka, isi terlihat */
const kotakPeluru = (w = .17, p = .34, t = .24) => [
  [`${kotak(w, p, t, 0, 0, t / 2, .008)} | cut(${kotak(w - .016, p - .016, t, 0, 0, t / 2 + .012, .004)})`, HIJAU_TUA, 'badan'],
  [gab([kotak(w + .01, .02, .03, 0, -p * .32, t * .5, .003), kotak(w + .01, .02, .03, 0, p * .32, t * .5, .003), kotak(w + .008, p + .008, .012, 0, 0, t - .008, .003)]).concat(` | cut(${kotak(w - .016, p - .016, t * 2, 0, 0, t, .004)})`), BESI, 'pengikat'],
];

function hidungDalam(K, { pecah = false } = {}) {
  const B = badanBenteng(40);
  const kaca = -5.95, belakang = -4.62;
  // jendela samping
  const T = { lubang: [], isi: [], add(n, b, m) { this.isi.push([n, b, m]); } };
  jendelaTembus(T, B, [-5.3], 16, .42, .3, { bingkai: HIJAU_TUA });
  T.isi.forEach(([n, b, m]) => K.add(n, b, m));
  selongsong(K, B, kaca, belakang, { gading: [-5.88, -5.62, -4.98, -4.68], senar: [60, 90, 120, 40, 140, -2, 182, -20, 200], lubang: T.lubang });
  // --- kaca hidung + rangka
  const rusuk = [90, 45, 135, 0, 180, -45, -135, -90], gelung = [-6.72, -6.38], ujung = B.st[0][0];
  const kulitKaca = cangkang(B.potong(ujung, kaca), .014, { buka: [false, true], n: 2, seg: 40 });
  const lubangKaca = [], retakKaca = [];
  if (pecah) {
    // tiap lubang: pusat di permukaan kaca (y, sudut), jari-jari; retak merambat dari tepi lubangnya
    const R = acak(16);
    for (const [y0, d0, r, n] of [[-6.17, 66, .17, 13], [-6.2, 128, .12, 11], [-6.55, 72, .1, 10], [-6.14, 20, .09, 9]]) {
      const c = B.titik(y0, d0, 0), l = B.titik(y0, d0, .1), nr = l.map((q, i) => (q - c[i]) / .1);
      const rx = (Math.atan2(Math.hypot(nr[0], nr[1]), nr[2]) * 180) / Math.PI, rz = (Math.atan2(nr[0], -nr[1]) * 180) / Math.PI;
      const tepi = deret(0, 345, 24).map((a, i) => { const q = r * (i % 3 === 1 ? 1.15 + .35 * R() : .7 + .22 * R()); return `(${f(Math.cos(a / 57.3) * q)},${f(Math.sin(a / 57.3) * q)})`; });
      lubangKaca.push(`extrude2d([${tepi.join(',')}], z0=-.12, z1=.12) | rot(${f(rx)},0,${f(rz)}) | move(${c.map(f).join(',')})`);
      const jari = B.di(y0)[1] * 1.0;
      for (let k = 0; k < n; k++) {
        const a = (360 * (k + R() * .5)) / n / 57.3, akhir = r * 1.1 + .1 + .2 * R(), belok = (R() - .5) * .5;
        const L = deret(r * .85, akhir, 5).map((u, i) => [y0 + Math.cos(a + belok * i * .16) * u, d0 + (Math.sin(a + belok * i * .16) * u / jari) * 57.3]).filter(([y]) => y > ujung + .08 && y < kaca - .03).map(([y, d]) => B.titik(y, d, -.003));
        if (L.length > 1) retakKaca.push(pipaH(L, .0019, 4));
      }
    }
  }
  K.add('hidung_kaca', potong(kulitKaca, lubangKaca), BENING);
  if (pecah) {
    // pecahan masih menempel di tepi + retak rambat
    const R = acak(5);
    K.add('retak_garis', gab(retakKaca), M('paint', hex('#f2f7f7'), .3));
    const serpih = deret(0, 1, 26).map(() => [(R() - .5) * 1.0, -6.1 + R() * 1.2, DEK_HIDUNG + .036]);
    K.ulang('serpihan_kaca', 'extrude2d([(-.05,-.02),(.045,-.035),(.01,.05)], z0=0, z1=.006)', serpih, BENING, serpih.map(() => [R() * 14, R() * 14, R() * 360]));
  }
  [ujung + .05, ...gelung, kaca].forEach(y => {
    K.add('rangka_gelung', pipaH(deret(0, 360, 41).map(d => B.titik(y, d, -.004)), y === kaca ? .024 : .015, 8), HIJAU_TUA);
  });
  rusuk.forEach(d => K.add('rangka_rusuk', pipaH(deret(ujung + .05, kaca, 10).map(y => B.titik(y, d, -.004)), .0135, 8), HIJAU_TUA));
  K.ulang('rangka_baut', bola(.007, .007, .007, 0, 0, 0, 8), [...gelung, kaca].flatMap(y => deret(0, 345, 24).map(d => B.titik(y, d, -.022))), KROM);
  // --- lantai papan + tepi logam
  const muat = badan(B.potong(ujung + .3, belakang - .02, -.05), { n: 1, seg: 32 });
  deret(-.72, .72, 9).forEach((x, i) => K.add('papan_lantai', `${kotak(.172, 1.62, .03, x, -5.45, DEK_HIDUNG + .015, .004)} | intersect(${muat})`, LANTAI_KAYU));
  K.add('lantai_tepi', `${kotak(1.7, .05, .05, 0, -6.27, DEK_HIDUNG + .012, .008)} | intersect(${muat})`, ALUMINIUM);
  K.add('balok_lantai', gab(deret(-6.2, -4.7, 5).map(y => `${kotak(1.7, .04, .12, 0, y, DEK_HIDUNG - .06, .004)}`)).concat(` | intersect(${muat})`), HIJAU_TUA);
  // --- sekat belakang dengan lorong merangkak ke kokpit
  const sekat = badan(B.potong(-4.66, -4.63, -.035), { n: 1, seg: 40 });
  K.add('r_bukaa_sekat', potong(sekat, [kotak(.62, 1, .74, .0, -4.65, DEK_HIDUNG + .43, .1)]), HIJAU);
  K.add('r_bukaa_kusen', `${kotak(.7, .05, .82, 0, -4.665, DEK_HIDUNG + .43, .12)} | cut(${kotak(.61, 1, .73, 0, -4.65, DEK_HIDUNG + .43, .1)})`, HIJAU_TUA);
  // --- dudukan senapan: palang lengkung dari rusuk ke rusuk + garpu putar
  const p = [0, -6.36, Z + .27];
  K.add('palang_senapan', gab([
    pipaH([B.titik(-6.36, 158, -.02), [-.36, -6.33, p[2] - .12], [0, -6.33, p[2] - .16], [.36, -6.33, p[2] - .12], B.titik(-6.36, 22, -.02)], .021, 10),
    pipaH([[0, -6.33, p[2] - .16], [0, -6.2, DEK_HIDUNG + .2], [0, -6.16, DEK_HIDUNG + .02]], .017, 10),
    silinder(.05, .02, 0, -6.16, DEK_HIDUNG + .035, 'z', 18),
  ]), CAT('#565b52', .5, .35));
  K.add('r_mghidung_garpu', gab([silinder(.024, .1, p[0], p[1], p[2] - .115, 'z', 16), kotak(.12, .06, .02, p[0], p[1], p[2] - .068, .005), ...[-1, 1].map(s => kotak(.014, .055, .1, s * .053, p[1], p[2] - .02, .004)), silinder(.01, .15, p[0], p[1], p[2], 'x', 12)]), CAT('#4b4f49', .5, .4));
  pasangM2(K, 'mghidung', p, { dongak: 3, gerak: ['y', -.55, .55] });
  // sabuk peluru dari kotak di kiri ke senapan
  const kp = [-.5, -5.98, DEK_HIDUNG + .34];
  pasangAlat(K, 'kotak_peluru', kotakPeluru(), kp);
  K.add('kotak_peluru_kaki', gab([kotak(.2, .36, .02, kp[0], kp[1], kp[2] - .012, .004), ...[-1, 1].flatMap(a => [-1, 1].map(b => pipaH([[kp[0] + a * .08, kp[1] + b * .15, kp[2] - .02], [kp[0] + a * .1, kp[1] + b * .15, DEK_HIDUNG + .03]], .009, 6)))]), HIJAU_TUA);
  sabuk(K, 'sabuk', [[-.5, -5.99, kp[2] + .16], [-.5, -6.0, kp[2] + .34], [-.42, -6.08, p[2] - .02], [-.26, -6.17, p[2] - .06], [-.13, -6.22, p[2] - .01], [-.045, -6.235, p[2] + .022]]);
  K.ulang('isi_kotak', `cyl(.0102,.138,segs=10,axis=y)`, deret(-.06, .06, 6).flatMap(x => deret(-.09, .09, 2).map(y => [kp[0] + x, kp[1] + y, kp[2] + .19])), KUNINGAN);
  // kotak peluru cadangan
  pasangAlat(K, 'cadangan1', kotakPeluru(), [.62, -5.86, DEK_HIDUNG + .03], { rz: 8 });
  pasangAlat(K, 'cadangan2', kotakPeluru(), [.6, -5.5, DEK_HIDUNG + .03], { rz: -6 });
  K.add('cadangan_tutup', kotak(.185, .355, .02, .6, -5.5, DEK_HIDUNG + .28, .006, [0, 0, -6]), HIJAU_TUA);
  // selongsong kosong di lantai
  const R = acak(42), jatuh = deret(0, 1, 34).map(() => [(R() - .5) * .9, -6.05 + R() * .95, DEK_HIDUNG + .0402]);
  K.ulang('selongsong_lantai', bubutY([[0, -.05], [.0102, -.05], [.0102, -.046], [.0085, -.044], [.0102, -.038], [.0094, .026], [.0072, .036], [.0072, .05], [.005, .05], [.005, .0], [0, 0]], 0, 0, 0, 12), jatuh, KUNINGAN, jatuh.map(() => [0, 0, R() * 360]));
  // --- kursi penembak/pembidik
  pasangAlat(K, 'kursi', kursiPembidik(), [0, -5.42, DEK_HIDUNG + .03]);
  K.add('kursi_rel', gab([-1, 1].map(s => kotak(.03, .62, .018, s * .19, -5.42, DEK_HIDUNG + .036, .003))), ALUMINIUM);
  // --- alat bidik bom di kaki tegak, digeser ke kanan depan
  const b = [.3, -6.16, DEK_HIDUNG + .03];
  pasangAlat(K, 'bidik', [
    [gab([bubutY([[0, 0], [.1, 0], [.1, .02], [.05, .05], [.05, .2], [0, .2]], 0, 0, 0, 24).concat(' | rot(-90,0,0)'), kotak(.2, .17, .12, 0, 0, .26, .025), kotak(.13, .2, .13, 0, -.01, .38, .03)]), HITAM_KUSUT, 'badan'],
    [gab([silinder(.045, .1, .02, -.06, .47, 'z', 20), silinder(.03, .07, .02, -.02, .53, 'z', 20)]), HITAM_KUSUT, 'lensa'],
    [gab([silinder(.034, .03, .115, .02, .27, 'x', 18), silinder(.026, .03, .115, -.05, .3, 'x', 18), silinder(.03, .03, -.115, .0, .28, 'x', 18), silinder(.02, .035, .08, .06, .39, 'x', 14)]), KROM, 'kenop'],
    [gab([kotak(.07, .004, .035, -.03, .087, .28, .002), kotak(.03, .004, .06, .05, .092, .37, .002)]), GARIS_JAM, 'skala'],
  ], b, { rz: -8 });
  // --- panel jam kecil di kiri, di bawah rusuk
  const pj = [-.62, -5.62, Z + .3];
  K.add('panel_kiri', `${kotak(.36, .03, .44, 0, 0, 0, .03)} | rot(0,0,52) | move(${pj.join(',')})`, HITAM_KUSUT);
  {
    const c = Math.cos(52 / 57.3), s = Math.sin(52 / 57.3);
    [[-.09, .12, .055, 40], [.08, .12, .055, -60], [-.09, -.02, .055, 110], [.08, -.02, .055, -20], [0, -.145, .045, 70]].forEach(([a, h, r, j], i) => {
      const x = pj[0] + a * c - .022 * s, y = pj[1] + a * s + .022 * c;
      const T1 = q => `${q} | rot(0,0,52) | move${`(${f(x)},${f(y)},${f(pj[2] + h)})`}`;
      K.add('panel_kiri_bingkai', T1(`${silinder(r, .02, 0, 0, 0, 'y', 26)} | cut(${silinder(r * .86, .03, 0, .012, 0, 'y', 26)})`), CAT('#0f1011', .45));
      K.add('panel_kiri_angka', T1(gab(deret(-135, 135, 11).map(q => `${kotak(.003, .003, r * .2, 0, .0, r * .7)} | rot(0,${f(q)},0)`))), GARIS_JAM);
      K.add('panel_kiri_jarum', T1(`${kotak(.004, .004, r * .7, 0, .003, r * .25)} | rot(0,${j},0)`), GARIS_JAM);
    });
  }
  // --- meja navigator kanan + peta + lampu
  {
    const y = -5.02, z = Z - .02;
    K.add('meja_papan', `${kotak(.62, .66, .028, .62, y, z, .006)} | intersect(${muat})`, M('wood', hex('#9b6b3c'), .6));
    K.add('meja_kaki', gab([[.36, y - .29], [.36, y + .29]].map(([a, c]) => silinder(.014, z - DEK_HIDUNG - .03, a, c, (z + DEK_HIDUNG) / 2 + .01, 'z', 10))), ALUMINIUM);
    K.add('peta', kotak(.4, .5, .003, .56, y + .02, z + .0165, 0, [0, 0, 5]), KERTAS);
    K.add('peta_pantai', gab([pipaH([[.4, y + .24, z + .019], [.48, y + .12, z + .019], [.46, y, z + .019], [.55, y - .1, z + .019], [.53, y - .22, z + .019]], .0022, 5), pipaH([[.62, y + .24, z + .019], [.66, y + .06, z + .019], [.63, y - .2, z + .019]], .0014, 5)]), CAT('#5b4630', .8));
    K.add('pensil', silinder(.004, .16, .68, y - .12, z + .022, 'y', 6).concat(''), KUNING);
    K.add('lampu_meja', gab([pipaH([[.78, y + .3, z + .01], [.77, y + .3, z + .2], [.7, y + .22, z + .29], [.6, y + .14, z + .27]], .007, 8), bubutY([[0, 0], [.022, 0], [.045, .06], [.041, .06], [.018, .006], [0, .006]], 0, 0, 0, 18).concat(` | rot(62,0,-38) | move(.6,${f(y + .14)},${f(z + .27)})`)]), HITAM_KUSUT);
  }
  // --- pipa, kabel, tabung oksigen, alat pemadam
  K.add('pipa_kabel', gab([152, 146, 35].map((d, i) => pipaH(deret(-5.9, -4.66, 6).map(y => B.titik(y, d, -.1)), i === 1 ? .008 : .013, 8))), KABEL);
  K.add('klem_kabel', gab([-5.75, -5.3, -4.85].map(y => { const q = B.titik(y, 149, -.09); return kotak(.02, .03, .11, q[0], q[1], q[2], .004, [0, 28, 0]); })), KROM);
  K.add('oksigen', bubutY([[0, -.24], [.05, -.235], [.075, -.19], [.075, .19], [.05, .235], [.02, .245], [.02, .28], [0, .28]], -.74, -5.0, Z - .1, 22), KUNING);
  K.add('oksigen_pita', gab([-5.14, -4.87].map(y => `torus(.079,.006,segs=22,rings=6) | rot(90,0,0) | move(-.74,${y},${f(Z - .1)})`)), KROM);
  K.add('oksigen_selang', luwes([[-.74, -5.28, Z - .1], [-.72, -5.36, Z - .02], [-.6, -5.42, Z + .06], [-.5, -5.4, Z - .1], [-.42, -5.38, Z - .28]], .013), CAT('#4a4238', .8));
  K.add('pemadam', gab([silinder(.05, .3, -.62, -4.76, DEK_HIDUNG + .2, 'z', 18), silinder(.02, .06, -.62, -4.76, DEK_HIDUNG + .37, 'z', 12), kotak(.03, .1, .02, -.62, -4.78, DEK_HIDUNG + .41, .004)]), MERAH);
  K.titik.duduk.push([0, DEK_HIDUNG + .5, 5.42, 0, 'pembidik di senapan hidung']);
  K.titik.kamera = [[.02, Z + .42, 4.78, 0, Z + .12, 6.6], [-.34, Z + .5, 4.9, .1, Z, 6.4], [.45, Z + .45, 4.85, -.05, DEK_HIDUNG + .5, 5.6]];
}
const HIDUNG = { kelompok: '042 Old 666', acuan: 'Hidung B-17E, dilihat dari dalam', tahun: 1942, buka: ['bukaa'], halus: 32, lukis: { keluarga: 'udara', px: 2048, bagian: { papan_lantai: { pola: 'papan', skala: .25 }, meja_papan: { pola: 'kayu', skala: .3 }, peta: { pola: 'kertas' } } } };
buat('hidung-pengebom-42', { ...HIDUNG, nama: 'Hidung kaca pengebom dari dalam' }, K => hidungDalam(K));
buat('hidung-pengebom-42-pecah', { ...HIDUNG, nama: 'Hidung kaca pecah kena tembakan' }, K => hidungDalam(K, { pecah: true }));

/* ================= 3. KOKPIT DARI DEKAT ================= */
/** Ruang kemudi dua kursi. hancur = panel jebol, pedal pilot kiri hilang, kaca retak (tanpa korban) */
function kokpitDekat(K, { hancur = false } = {}) {
  const B = badanBenteng(40), DEK = Z - .12, YP = -4.28;
  const muat = badan(B.potong(-5.2, -2.35, -.05), { n: 1, seg: 40 });
  // kulit: bukaan kaca di atas bahu
  const atap = kotak(3, 3.2, 1.4, 0, -3.2, Z + 1.32);
  selongsong(K, B, -5.0, -2.4, { gading: [-4.75, -3.0, -2.5], senar: [-12, 192, 14, 166], lubang: [atap] });
  K.add('hidung_atas', `${cangkang(B.potong(-5.9, -4.4), .02, { buka: [true, true], n: 1, seg: 40 })} | intersect(${kotak(3, 1.5, 1.2, 0, -5.15, Z + 1.0)})`, ZAITUN);
  K.add('ambang', gab([-1, 1].map(s => pipaH(deret(-4.55, -2.42, 7).map(y => { const a = B.zDi(y, .9) > Z + .62 ? .9 : B.di(y)[1] * .82; return [s * a, y, Z + .64]; }), .03, 8))), HIJAU_TUA);
  // --- kaca depan dua keping + kaca samping + atap
  const zb = Z + .98, za = Z + 1.52;
  const keping = [
    [[-.03, -4.42, zb], [-.7, -4.2, zb - .03], [-.62, -4.0, za], [-.03, -4.14, za + .03]],
    [[-.74, -4.16, zb - .03], [-.93, -3.45, zb - .12], [-.77, -3.4, za + .02], [-.65, -3.96, za]],
    [[-.935, -3.4, zb - .12], [-.95, -2.8, zb - .12], [-.79, -2.85, za], [-.775, -3.35, za + .02]],
  ];
  const lembar = (p, t) => `sheet([[${[p[0], p[1]].map(q => `(${q.map(f).join(',')})`).join(',')}],[${[p[3], p[2]].map(q => `(${q.map(f).join(',')})`).join(',')}]], t=${t})`;
  const cermin = p => p.map(([x, y, z]) => [-x, y, z]).reverse();
  const sisir = p => [p[1], p[0], p[3], p[2]];
  for (const p of keping) {
    for (const q of [p, sisir(p.map(([x, y, z]) => [-x, y, z]))]) {
      K.add('kaca_depan', lembar(q, .008), BENING);
      const c = [0, 1, 2].map(i => q.reduce((a, b) => a + b[i], 0) / 4), masuk = q.map(v => v.map((w, i) => w + (c[i] - w) * .012));
      K.add('kaca_rangka', gab([0, 1, 2, 3].map(i => pipaH([masuk[i], masuk[(i + 1) % 4]], .024, 8))), HIJAU_TUA);
    }
  }
  K.add('r_bukaa_atap', `sheet([${[[-4.1, .5, 0], [-3.7, .72, .07], [-3.2, .76, .08], [-2.7, .7, .02]].map(([y, w, h]) => `[${deret(-1, 1, 7).map(u => `(${f(u * w)},${y},${f(za + .03 + h * (1 - u * u * .8))})`).join(',')}]`).join(',')}], t=.02)`, ZAITUN);
  K.add('tiang_tengah', pipaH([[0, -4.42, zb], [0, -4.14, za + .03]], .03, 8), HIJAU_TUA);
  // --- panel jam utama
  const wp = .74, z0 = Z + .28, z1 = Z + .86;
  const muka = prismaY([[-wp, z0], [wp, z0], [wp, z1 - .12], [.56, z1], [-.56, z1], [-wp, z1 - .12]], YP - .02, YP + .01);
  const lubangPanel = [];
  if (hancur) {
    const R = acak(77);
    for (const [x, z, r] of [[-.44, Z + .62, .15], [-.17, Z + .46, .09], [.12, Z + .7, .06]]) {
      const p = deret(0, 342, 20).map((a, i) => { const q = r * (i % 2 ? .62 + .2 * R() : 1 + .4 * R()); return [x + Math.cos(a / 57.3) * q, z + Math.sin(a / 57.3) * q]; });
      lubangPanel.push(prismaY(p, YP - .2, YP + .2));
    }
  }
  K.add('panel', potong(muka, lubangPanel), CAT('#34383a', .72));
  K.add('panel_tepi', pipaH([[-wp, YP + .012, z0], [wp, YP + .012, z0], [wp, YP + .012, z1 - .12], [.56, YP + .012, z1], [-.56, YP + .012, z1], [-wp, YP + .012, z1 - .12], [-wp, YP + .012, z0]], .009, 6), HIJAU_TUA);
  K.add('panel_belakang', kotak(1.44, .02, .5, 0, YP - .17, Z + .56), HITAM);
  // sekat depan di balik panel: menutup sela ke hidung
  K.add('sekat_depan', badan(B.potong(YP - .24, YP - .21, -.03), { n: 1, seg: 40 }), HIJAU);
  K.add('panel_sayap', gab([-1, 1].map(s => prismaY([[s * wp, z0], [s * 1.02, z0 + .05], [s * .99, z1 - .1], [s * wp, z1 - .12]], YP - .04, YP - .02))), HIJAU_TUA);
  K.add('panel_kaki', kotak(1.5, .02, .42, 0, YP - .1, DEK + .2), HIJAU_TUA);
  K.add('tudung', prismaX([[YP - .14, z1 + .0], [YP + .13, z1 + .02], [YP + .13, z1 + .045], [YP - .14, z1 + .05]], -.6, .6), CAT('#15171a', .92));
  K.add('panel_sekrup', gab(deret(-.68, .68, 9).map(x => silinder(.007, .006, x, YP + .012, z0 + .02, 'y', 8))), KROM);
  const jam = [
    // pilot kiri: enam jam utama + dua kecil
    [-.63, .5, .062, 40], [-.49, .5, .062, -30], [-.35, .5, .062, 95], [-.63, .36, .062, 10], [-.49, .36, .062, 0], [-.35, .36, .062, -75], [-.57, .63, .05, 120], [-.44, .64, .05, 60],
    // tengah: mesin 1–4
    [-.21, .5, .052, 20], [-.1, .5, .052, 35], [.01, .5, .052, 28], [.12, .5, .052, 31], [-.21, .37, .052, 15], [-.1, .37, .052, 22], [.01, .37, .052, 18], [.12, .37, .052, 25],
    [-.27, .66, .058, -40], [-.13, .67, .058, 65], [.01, .67, .058, 80], [.15, .67, .058, -15],
    // kopilot kanan
    [.27, .5, .062, 50], [.41, .5, .062, 70], [.55, .5, .062, 15], [.27, .36, .062, 100], [.41, .36, .062, 0], [.55, .36, .062, -20], [.33, .64, .05, 33], [.46, .64, .05, -66],
    [.66, .43, .036, 44], [-.24, .775, .036, 12], [-.12, .78, .036, 90], [.0, .78, .036, -60], [.12, .775, .036, 30],
  ].map(([x, h, r, a]) => [x, YP + .014, Z + h, r, a]);
  const kena = ([x, , z]) => hancur && [[-.44, Z + .62, .16], [-.17, Z + .46, .1], [.12, Z + .7, .06], [-.5, Z + .3, .06]].some(([a, b, r]) => Math.hypot(x - a, z - b) < r + .035);
  jamPanel(K, 'jam', jam.filter(q => !kena(q)));
  K.add('panel_sakelar', gab(deret(-.3, .3, 13).map(x => `${silinder(.005, .03, x, YP + .026, Z + .245 + .0, 'y', 8)}`)), KROM);
  K.add('panel_bawah', kotak(.72, .03, .07, 0, YP + .0, Z + .245, .01), HITAM_KUSUT);
  K.add('panel_lampu', gab([-.3, -.02, .27].map(x => silinder(.008, .012, x, YP + .016, Z + .605, 'y', 12))), M('skyglass', hex('#d9512c'), .3));
  if (hancur) {
    const R = acak(9);
    // bibir logam tercabik, kabel terburai, jam lepas tergantung
    for (const [x, z, r] of [[-.44, Z + .62, .15], [-.17, Z + .46, .09], [.12, Z + .7, .06]]) {
      const sobek = deret(0, 338, 17).filter(() => R() < .72).map(a => {
        const q = r * (.9 + .16 * R()), l = r * (.12 + .13 * R()), t = r * (.16 + .26 * R());
        return `extrude2d([(${f(-l)},0),(${f(l)},0),(${f(l * .3)},${f(t)}),(${f(-l * .45)},${f(t * .7)})], z0=-.002, z1=.002) | rot(${f(38 + 60 * R())},0,0) | rot(0,${f(-a + 90)},0) | move(${f(x + Math.cos(a / 57.3) * q)},${f(YP + .011)},${f(z + Math.sin(a / 57.3) * q)})`;
      });
      K.add('panel_sobek', gab(sobek), CAT('#6f7577', .45, .6));
      K.add('panel_jelaga', `${prismaY(deret(0, 340, 18).map(a => { const q = r * (1.3 + .5 * R()); return [x + Math.cos(a / 57.3) * q, z + Math.sin(a / 57.3) * q]; }), YP + .008, YP + .0125)} | cut(${prismaY(deret(0, 330, 12).map(a => [x + Math.cos(a / 57.3) * r, z + Math.sin(a / 57.3) * r]), YP - .1, YP + .1)})`, CAT('#0a0a0a', .97));
    }
    const kabel = (x, z, i) => luwes([[x, YP - .1, z], [x + .03 * (R() - .5), YP + .06, z - .02], [x + .1 * (R() - .5), YP + .12, z - .1 - .08 * R()], [x + .16 * (R() - .5), YP + .09 + .05 * R(), z - .18 - .14 * R()]], .0035 + .002 * (i % 2), .02);
    [MERAH, KUNING, KABEL].forEach((m, k) => K.add('kabel_putus', gab(deret(0, 4, 5).map(i => kabel([-.44, -.17, -.5][i % 3] + .05 * (R() - .5), Z + [.6, .46, .64][i % 3], i + k))), m));
    jamPanel(K, 'jam_lepas', [[-.36, YP + .13, Z + .36, .05, 150], [-.6, YP + .1, Z + .47, .05, -120]], { rx: -38 });
    K.ulang('puing', 'extrude2d([(-.03,-.015),(.028,-.02),(.012,.03)], z0=0, z1=.004)', deret(0, 1, 40).map(() => [-.75 + 1.1 * R(), -4.1 + .9 * R(), DEK + .035]), CAT('#9aa0a2', .4, .5), deret(0, 1, 40).map(() => [20 * R(), 20 * R(), 360 * R()]));
    K.ulang('puing_kaca', 'extrude2d([(-.02,-.02),(.03,-.01),(.005,.03)], z0=0, z1=.004)', deret(0, 1, 40).map(() => [-.8 + 1.4 * R(), -4.1 + 1.1 * R(), DEK + .034]), BENING, deret(0, 1, 40).map(() => [14 * R(), 14 * R(), 360 * R()]));
    // kaca depan kiri: dua lubang + retak bintang
    const titikKaca = (u, v) => { const [a, b, c, d] = keping[0]; return [0, 1, 2].map(i => (a[i] * (1 - u) + b[i] * u) * (1 - v) + (d[i] * (1 - u) + c[i] * u) * v + (i === 1 ? .012 : 0)); };
    const retak = [];
    for (const [u, v] of [[.42, .45], [.74, .62]]) {
      for (let k = 0; k < 12; k++) {
        const a = (360 * (k + .6 * R())) / 12 / 57.3, p = .16 + .2 * R();
        const L = deret(.03, p, 4).map((q, i) => [u + Math.cos(a) * q, v + (Math.sin(a) + i * .05 * (R() - .5)) * q * 1.3]).filter(([a1, b1]) => a1 > .03 && a1 < .97 && b1 > .04 && b1 < .96).map(q => titikKaca(...q));
        if (L.length > 1) retak.push(pipaH(L, .0017, 4));
      }
      const c = titikKaca(u, v);
      K.add('lubang_kaca', `cyl(.016,.03,segs=11,axis=y) | move(${f(c[0])},${f(c[1])},${f(c[2])})`, HITAM);
    }
    K.add('retak_garis', gab(retak), M('paint', hex('#f2f7f7'), .3));
  }
  // --- konsol gas di tengah
  K.add('konsol', prismaX([[YP + .0, DEK], [YP + .0, Z + .22], [YP + .16, Z + .27], [YP + .46, Z + .15], [YP + .5, Z + .02], [YP + .42, DEK]], -.15, .15), HIJAU_TUA);
  K.add('konsol_muka', prismaX([[YP + .15, Z + .277], [YP + .465, Z + .157], [YP + .458, Z + .148], [YP + .15, Z + .262]], -.135, .135), HITAM_KUSUT);
  const tuas = (id, xs, y, z, h, warna, miring = 0) => {
    K.add(`r_${id}_tangkai`, gab(xs.map(x => pipaH([[x, y, z], [x, y - .01 + miring, z + h]], .0065, 8))), KROM);
    K.add(`r_${id}_gagang`, gab([silinder(.013, Math.abs(xs.at(-1) - xs[0]) + .04, (xs[0] + xs.at(-1)) / 2, y - .01 + miring, z + h, 'x', 14)]), warna);
    K.poros[id] = [0, z, -y]; K.gerak[id] = ['x', -.5, .5];
  };
  tuas('gas1', [-.09, -.045, 0, .045, .09], YP + .2, Z + .24, .12, HITAM_KUSUT, .0);
  tuas('gas2', [-.075, -.025, .025, .075], YP + .3, Z + .2, .085, MERAH, .02);
  tuas('gas3', [-.075, -.025, .025, .075], YP + .4, Z + .16, .06, KUNING, .02);
  K.ulang('konsol_celah', kotak(.006, .09, .004, 0, 0, 0), [-.09, -.045, 0, .045, .09].flatMap(x => [[x, YP + .2, Z + .259], [x, YP + .31, Z + .218]]), HITAM, Array(10).fill([-21, 0, 0]));
  K.add('roda_trim', `torus(.085,.012,segs=26,rings=8) | rot(0,90,0) | move(-.168,${f(YP + .33)},${f(Z + .02)}) | add(${silinder(.016, .03, -.165, YP + .33, Z + .02, 'x', 14)}) | add(${kotak(.008, .16, .014, -.168, YP + .33, Z + .02)}) | add(${kotak(.008, .014, .16, -.168, YP + .33, Z + .02)})`, HITAM_KUSUT);
  // --- lantai, kursi, setir, pedal
  K.add('lantai', `${kotak(2.2, 2.6, .035, 0, -3.6, DEK + .012)} | intersect(${muat})`, ALUMINIUM);
  K.add('lantai_tapak', gab([-1, 1].flatMap(s => deret(-.16, .16, 6).map(x => kotak(.02, .62, .006, s * .43 + x, -4.12, DEK + .033, .002)))), CAT('#747a78', .5, .4));
  for (const [s, id] of [[-1, 'setirl'], [1, 'setirr']]) {
    const x = s * .43, y = -3.88, z = Z + .42;
    // kolom kemudi (maju-mundur) dan roda separuh khas pengebom ini
    K.add(`r_kolom_${id}`, gab([pipaH([[x, -4.02, DEK + .03], [x, -3.99, Z + .2], [x, -3.95, z]], .026, 12), silinder(.05, .05, x, -4.02, DEK + .05, 'z', 18), silinder(.036, .1, x, y - .035, z, 'y', 16)]), HITAM_KUSUT);
    const lengkung = deret(-222, 42, 23).map(a => [x + Math.cos(a / 57.3) * .165, y, z + Math.sin(a / 57.3) * .135]);
    K.add(`r_${id}_roda`, gab([pipaH([[x - .105, y, z + .13], ...lengkung, [x + .105, y, z + .13]], .0145, 10), pipaH([[x - .16, y, z - .03], [x - .06, y, z], [x + .06, y, z], [x + .16, y, z - .03]], .012, 8)]), HITAM_KUSUT);
    K.add(`r_${id}_pusat`, `${silinder(.045, .03, x, y + .014, z, 'y', 22)}`, CAT('#33373a', .5));
    K.add(`r_${id}_tombol`, gab([silinder(.009, .02, x - .125, y + .012, z + .125, 'y', 10), silinder(.009, .02, x + .125, y + .012, z + .125, 'y', 10)]), MERAH);
    K.poros[id] = [x, z, -y]; K.gerak[id] = ['z', -1.2, 1.2]; K.anak[id] = 'kolom';
  }
  K.poros.kolom = [0, DEK + .05, 4.02]; K.gerak.kolom = ['x', -.2, .25];
  // pedal: pilot kiri kehilangan pedalnya pada versi hancur
  [[-.55, 'pedal1'], [-.31, 'pedal2'], [.31, 'pedal3'], [.55, 'pedal4']].forEach(([x, id]) => {
    const y = -4.16, hilang = hancur && x < 0;
    K.add('pedal_dudukan', gab([kotak(.03, .1, .06, x, y - .02, DEK + .055, .006), silinder(.012, .1, x, y, DEK + .08, 'x', 12)]), HIJAU_TUA);
    if (hilang) {
      K.add('pedal_patah', gab([pipaH([[x, y, DEK + .08], [x + .01, y - .02, DEK + .14], [x + .035, y + .02, DEK + .175]], .009, 8), `cone(.011,.002,.03,segs=7) | rot(40,30,0) | move(${f(x + .037)},${f(y + .024)},${f(DEK + .17)})`]), CAT('#8f9496', .4, .6));
      return;
    }
    K.add(`r_${id}_lengan`, gab([-1, 1].map(s => pipaH([[x + s * .045, y, DEK + .08], [x + s * .045, y - .05, DEK + .3]], .008, 8))), ALUMINIUM);
    K.add(`r_${id}_tapak`, gab([kotak(.125, .02, .15, x, y - .035, DEK + .27, .008, [-14, 0, 0]), ...deret(-.05, .05, 5).map(h => kotak(.115, .01, .009, x, y - .02 + h * -.25, DEK + .27 + h, .002, [-14, 0, 0]))]), CAT('#4a4e50', .5, .5));
    K.poros[id] = [x, DEK + .08, -y]; K.gerak[id] = ['x', -.35, .2];
  });
  if (hancur) {
    K.add('pedal_lepas', `${kotak(.125, .02, .15, 0, 0, 0, .008)} | rot(80,20,40) | move(-.2,-3.75,${f(DEK + .06)})`, CAT('#4a4e50', .5, .5));
    K.add('lantai_jebol', gab([[-.55, -4.1, .1], [-.3, -4.02, .06]].map(([x, y, r]) => `extrude2d([${deret(0, 330, 12).map((a, i) => `(${f(x + Math.cos(a / 57.3) * r * (i % 2 ? .7 : 1.2))},${f(y + Math.sin(a / 57.3) * r * (i % 2 ? .7 : 1.2))})`).join(',')}], z0=${f(DEK + .029)}, z1=${f(DEK + .0335)})`)), HITAM);
  }
  for (const [s, n] of [[-1, 'l'], [1, 'r']]) {
    const x = s * .43, y = -3.36, z = DEK + .03;
    pasangAlat(K, 'kursi_' + n, kursiPembidik(), [x, y, z]);
    K.add('perisai_' + n, kotak(.52, .012, .62, x, y + .34, Z + .55, .06, [-8, 0, 0]), HIJAU_TUA);
    K.titik.duduk.push([x, z + .46, -y, 0, s < 0 ? 'pilot' : 'kopilot']);
  }
  // --- dinding samping: konsol, selang oksigen, kompas di tengah atas
  for (const s of [-1, 1]) {
    K.add('konsol_samping', `${kotak(.2, .9, .22, s * .87, -3.7, Z + .2, .02)} | intersect(${muat})`, HIJAU_TUA);
    K.add('konsol_samping_muka', gab(deret(-4.0, -3.45, 5).map(y => silinder(.022, .02, s * .8, y, Z + .318, 'z', 14))), HITAM_KUSUT);
    K.add('selang', luwes([[s * .86, -3.3, Z + .3], [s * .84, -3.2, Z + .42], [s * .72, -3.12, Z + .36], [s * .68, -3.1, Z + .12]], .014), CAT('#4a4238', .8));
  }
  K.add('kompas', gab([bola(.045, .045, .045, 0, -4.24, Z + 1.0, 18), kotak(.05, .05, .05, 0, -4.27, Z + .94, .01)]), HITAM_KUSUT);
  K.add('kompas_muka', silinder(.032, .006, 0, -4.198, Z + 1.0, 'y', 20), GARIS_JAM);
  K.titik.kamera = [[-.02, Z + 1.12, 2.75, -.12, Z + .52, 4.3], [-.78, Z + .95, 3.05, -.35, Z + .45, 4.2], [-.43, Z + .75, 3.0, -.43, DEK + .15, 4.2]];
}
const KOKPIT = { kelompok: '042 Old 666', acuan: 'Kokpit B-17E', tahun: 1942, buka: ['bukaa'], halus: 32, lukis: { keluarga: 'udara', px: 2048 } };
buat('kokpit-pengebom-42', { ...KOKPIT, nama: 'Kokpit pengebom' }, K => kokpitDekat(K));
buat('kokpit-pengebom-42-hancur', { ...KOKPIT, nama: 'Kokpit sesudah kena tembakan' }, K => kokpitDekat(K, { hancur: true }));

/* ================= 4. KAMERA FOTO UDARA DI PERUT PESAWAT ================= */
// Acuan: kamera udara K-17 (kerucut lensa 6 inci, magasin rol film di atas). Lantai pesawat di z = .62, lubang perut di z = 0.
buat('kamera-foto-udara-42', { nama: 'Kamera foto di perut pesawat', kelompok: '042 Old 666', acuan: 'Kamera udara Fairchild K-17', tahun: 1942, halus: 32, buka: [], lukis: { keluarga: 'udara', px: 2048, bagian: { lantai: { pola: 'papan', skala: .25 } } } }, K => {
  const zl = .62;
  const lubangLantai = kotak(.74, .74, 1, 0, 0, zl, .04);
  // potongan lantai dan perut pesawat
  deret(-.72, .72, 9).forEach(x => K.add('lantai', `${kotak(.172, 1.7, .03, x, 0, zl - .015, .004)} | cut(${lubangLantai})`, LANTAI_KAYU));
  K.add('bingkai_lantai', `${kotak(.86, .86, .03, 0, 0, zl + .002, .03)} | cut(${kotak(.735, .735, 1, 0, 0, zl, .04)})`, ALUMINIUM);
  K.ulang('baut_lantai', silinder(.011, .012, 0, 0, 0, 'z', 10), deret(-.36, .36, 6).flatMap(a => [[a, -.4, zl + .02], [a, .4, zl + .02], [-.4, a, zl + .02], [.4, a, zl + .02]]), KROM);
  K.add('balok', gab([-.6, .6].map(y => kotak(1.5, .05, .2, 0, y, zl - .13, .005)).concat([-.44, .44].map(x => kotak(.04, 1.15, .16, x, 0, zl - .11, .005)))), HIJAU_TUA);
  const perut = `${silinder(1.35, 1.7, 0, 0, 1.35, 'y', 64)} | cut(${silinder(1.33, 1.8, 0, 0, 1.35, 'y', 64)}) | intersect(${kotak(1.7, 1.7, .5, 0, 0, .2)})`;
  K.add('kulit_perut', `${perut} | cut(${kotak(.62, .62, 1, 0, 0, 0, .05)})`, PERUT);
  K.add('bingkai_perut', `${kotak(.7, .7, .03, 0, 0, .042, .05)} | cut(${kotak(.61, .61, 1, 0, 0, 0, .05)})`, ALUMINIUM);
  // pintu geser perut (r_pintu_, bergeser ke kanan)
  K.add('r_pintu_daun', kotak(.64, .64, .014, .66, 0, .085, .04), PERUT);
  K.add('r_pintu_rusuk', gab([-.2, 0, .2].map(y => kotak(.6, .02, .02, .66, y, .1, .003))), HIJAU_TUA);
  K.poros.pintu = [.66, .085, 0]; K.gerak.pintu = ['px', -.66, 0];
  // rangka gantung dengan peredam getar
  const zr = zl + .16;
  K.add('rangka_gantung', gab([`${kotak(.56, .56, .035, 0, 0, zr, .06)} | cut(${kotak(.47, .47, 1, 0, 0, zr, .05)})`, ...[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => pipaH([[a * .25, b * .25, zr], [a * .33, b * .33, zr], [a * .37, b * .37, zl + .02]], .014, 10))]), CAT('#4c524f', .5, .35));
  K.ulang('peredam', bubutY([[0, -.03], [.03, -.03], [.034, -.015], [.024, 0], [.034, .015], [.03, .03], [0, .03]], 0, 0, 0, 20).concat(' | rot(90,0,0)'), [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [a * .245, b * .245, zr + .035]), M('rubber', hex('#1c1c1b'), .9));
  // badan kamera: kerucut lensa ke bawah, kotak badan, magasin
  K.add('kerucut', `${bubutY([[0, -.0], [.105, 0], [.112, .02], [.112, .05], [.125, .07], [.175, .3], [.18, .32], [0, .32]], 0, 0, 0, 40)} | rot(-90,0,0) | move(0,0,${f(zr - .3)})`, HITAM_KUSUT);
  K.add('kerucut_sirip', gab(deret(0, 315, 8).map(a => `${kotak(.008, .012, .2, 0, .15, 0, 0, [14, 0, 0])} | rot(0,0,${a}) | move(0,0,${f(zr - .12)})`)), HITAM_KUSUT);
  K.add('cincin_lensa', `torus(.103,.01,segs=40,rings=10) | move(0,0,${f(zr - .3)})`, KROM);
  K.add('lensa', `sphere(.095,segs=30) | scale(1,1,.3) | move(0,0,${f(zr - .285)})`, M('glass', hex('#1b2a3a'), .05, .3));
  K.add('badan', gab([kotak(.44, .42, .15, 0, 0, zr + .115, .018), kotak(.36, .36, .06, 0, 0, zr + .02, .02)]), HITAM_KUSUT);
  K.add('badan_pelat', gab([kotak(.3, .006, .09, 0, .212, zr + .115, .003), kotak(.006, .26, .09, -.223, 0, zr + .115, .003)]), CAT('#2f3335', .5, .3));
  // magasin film: dua drum lonjong + jendela penghitung
  const zm = zr + .2;
  K.add('magasin', `extrude2d([${[...deret(-90, 90, 13).map(a => [.13 + Math.cos(a / 57.3) * .115, .12 + Math.sin(a / 57.3) * .115]), ...deret(90, 270, 13).map(a => [-.13 + Math.cos(a / 57.3) * .115, .12 + Math.sin(a / 57.3) * .115])].map(([a, b]) => `(${f(a)},${f(b)})`).join(',')}], z0=-.17, z1=.17) | rot(90,0,0) | move(0,0,${f(zm)})`, HITAM_KUSUT);
  K.add('magasin_tepi', gab([-.17, .17].map(y => pipaH([...deret(-90, 90, 11).map(a => [.13 + Math.cos(a / 57.3) * .115, y, zm + .12 + Math.sin(a / 57.3) * .115]), ...deret(90, 270, 11).map(a => [-.13 + Math.cos(a / 57.3) * .115, y, zm + .12 + Math.sin(a / 57.3) * .115]), [.13, y, zm + .005]], .006, 6))), CAT('#4c524f', .5, .35));
  for (const [x, id] of [[-.13, 'rol1'], [.13, 'rol2']]) {
    K.add(`r_${id}_kenop`, gab([silinder(.052, .02, x, .182, zm + .12, 'y', 28), silinder(.03, .03, x, .2, zm + .12, 'y', 20), kotak(.085, .012, .016, x, .217, zm + .12, .004)]), CAT('#7f8585', .4, .6));
    K.poros[id] = [x, zm + .12, -.2]; K.gerak[id] = ['z', 0, 99];
  }
  K.add('penghitung', gab([kotak(.07, .012, .04, 0, .178, zm + .17, .004)]), KROM);
  K.add('penghitung_muka', gab([-.02, 0, .02].map(x => kotak(.015, .004, .024, x, .186, zm + .17, .001))), GARIS_JAM);
  K.add('gagang', gab([-1, 1].map(s => pipaH([[s * .24, -.12, zr + .1], [s * .3, -.12, zr + .12], [s * .315, -.1, zr + .14], [s * .315, .1, zr + .14], [s * .3, .12, zr + .12], [s * .24, .12, zr + .1]], .012, 10))), CAT('#5a5f5e', .45, .5));
  // motor penggerak + kabel ke kotak pengatur selang foto
  K.add('motor', gab([silinder(.045, .13, -.16, -.26, zr + .13, 'x', 22), kotak(.07, .05, .07, -.06, -.24, zr + .13, .01)]), CAT('#5a5f5e', .45, .5));
  K.add('kabel', gab([luwes([[-.22, -.27, zr + .13], [-.34, -.32, zr + .16], [-.48, -.42, zr + .04], [-.57, -.5, zl + .05], [-.6, -.56, zl + .1]], .009), luwes([[-.22, -.25, zr + .1], [-.36, -.26, zr + .04], [-.5, -.4, zl + .02], [-.58, -.55, zl + .06]], .007)]), KABEL);
  K.add('pengatur', kotak(.2, .16, .17, -.64, -.58, zl + .087, .012), HITAM_KUSUT);
  jamPanel(K, 'jam_selang', [[-.685, -.498, zl + .115, .034, 60], [-.595, -.498, zl + .115, .034, -45]]);
  K.add('pengatur_lampu', silinder(.008, .012, -.64, -.497, zl + .045, 'y', 12), M('skyglass', hex('#e0a23a'), .3));
  K.titik.kamera = [[.75, 1.65, 1.0, 0, .85, 0], [0, -.5, .6, 0, .5, 0], [-.9, 1.4, .8, -.05, .85, 0]];
});

/* ================= 5. LANDASAN KARANG PASIFIK ================= */
// Dipakai untuk landasan pencegat (dilihat dari atas) dan landasan tempat Old 666 mendarat. Landasan 760 × 45 m, arah y. Khayalan: tata letak umum, bukan salinan denah asli.
const LUAR = { x: 260, y: 470 };
buat('landasan-karang-pasifik', { nama: 'Landasan karang di pulau Pasifik', kelompok: '042 Old 666', acuan: 'Lapangan udara Kepulauan Solomon 1943', tahun: 1943, halus: 0, buka: [], longgar: true, lukis: { besar: true, px: 2048, lumpur: 0, bagian: {
  tanah: { pola: 'medan', skala: 38, warna2: '#7a7348' }, rumput: { pola: 'medan', skala: 16, warna2: '#5d6236' }, landasan: { pola: 'medan', skala: 22, warna2: '#9c8f6e', jejak: 'y' }, jalur: { pola: 'medan', skala: 14, warna2: '#8d7f5d', jejak: 'y' }, kanopi: { pola: 'tajuk', skala: 9, warna2: '#3f5c2a' }, tanggul: { pola: 'medan', skala: 3, warna2: '#6f6b43' }, daun: { pola: 'tajuk', skala: .8 }, tajuk: { pola: 'tajuk', skala: .9 } } } }, K => {
  const datar = (x, y) => .35 * gunung(x / 60, y / 60, 3, 4) * Math.min(1, Math.max(0, Math.max(-78 - x, x - 150) / 20));
  K.add('rumput', permukaan(70, 110, (u, v) => { const x = (u - .5) * 2 * LUAR.x, y = (v - .5) * 2 * LUAR.y; return [x, y, datar(x, y) - .02]; }, .4), M('soil', hex('#4b5a2c'), .95));
  // landasan: tepi tidak rata, sedikit cembung
  const tepi = (y, s) => 23.5 + 1.8 * gunung(y / 17, s * 9, 3, 12);
  K.add('landasan', permukaan(16, 150, (u, v) => { const y = -380 + 760 * v, x = (u < .5 ? -1 : 1) * tepi(y, u < .5 ? -1 : 1) * Math.abs(u * 2 - 1); return [x, y, .1 + .16 * (1 - (x / 25) ** 2)]; }, .3), M('soil', hex('#b5a988'), .92));
  // jalur gerak sejajar + penghubung + petak parkir
  const jalur = (L, w, z) => permukaan(6, L.length, (u, v) => { const i = Math.round(v * (L.length - 1)), a = L[Math.max(0, i - 1)], b = L[Math.min(L.length - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [(b[1] - a[1]) / d, -(b[0] - a[0]) / d], q = (u - .5) * w * (1 + .12 * gunung(i * .7, 3, 2, 8)); return [L[i][0] + n[0] * q, L[i][1] + n[1] * q, z]; }, .25);
  const belok = pts => { const H = []; pts.forEach((p, i) => { if (!i) return; const a = pts[i - 1], n = Math.max(2, Math.round(Math.hypot(p[0] - a[0], p[1] - a[1]) / 9)); for (let k = 0; k < n; k++) H.push([a[0] + (p[0] - a[0]) * k / n, a[1] + (p[1] - a[1]) * k / n]); }); H.push(pts.at(-1)); for (let r = 0; r < 4; r++) for (let i = 1; i < H.length - 1; i++) H[i] = [(H[i - 1][0] + 2 * H[i][0] + H[i + 1][0]) / 4, (H[i - 1][1] + 2 * H[i][1] + H[i + 1][1]) / 4]; return H; };
  K.add('jalur', jalur(belok([[20, 340], [58, 330], [78, 290], [82, 0], [78, -290], [58, -335], [20, -345]]), 16, .14), M('soil', hex('#a89a76'), .92));
  [-190, -20, 160].forEach(y => K.add('jalur', jalur(belok([[20, y], [80, y + 14]]), 14, .16), M('soil', hex('#a89a76'), .92)));
  const petak = [[112, 230], [114, 130], [112, 40], [113, -60], [112, -150], [114, -250]];
  petak.forEach(([x, y]) => {
    K.add('jalur', jalur(belok([[84, y], [x + 6, y]]), 13, .18), M('soil', hex('#a89a76'), .92));
    // tanggul pelindung U: gundukan tanah
    K.add('tanggul', `tube([(${x - 6},${y - 15},.3),(${x + 12},${y - 15},.5),(${x + 19},${y - 9},.6),(${x + 20},${y + 9},.6),(${x + 12},${y + 15},.5),(${x - 6},${y + 15},.3)], r=2.4, segs=10) | intersect(box(80,80,12) | move(${x},${y},6))`, M('soil', hex('#8a7a52'), .95));
  });
  // hutan mengelilingi: kanopi bergelombang, tepi dalamnya berkelok
  const kanopi = (x0, x1, y0, y1, s, dalam) => permukaan(Math.round((x1 - x0) / 6), Math.round((y1 - y0) / 7), (u, v) => {
    let x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * v;
    if (dalam === 'x1') x += u ** 3 * 17 * gunung(y / 38, s, 3, s);
    if (dalam === 'x0') x += (1 - u) ** 3 * 17 * gunung(y / 38, s, 3, s);
    if (dalam === 'y0') y += (1 - v) ** 3 * 14 * gunung(x / 34, s, 3, s);
    if (dalam === 'y1') y += v ** 3 * 14 * gunung(x / 34, s, 3, s);
    const e = { x1: (1 - u) * (x1 - x0), x0: u * (x1 - x0), y0: v * (y1 - y0), y1: (1 - v) * (y1 - y0) }[dalam], t = Math.sqrt(Math.min(1, e / 11));
    return [x, y, t * (12 + 4 * gunung(x / 10, y / 10, 3, s + 3) + 4 * gunung(x / 45, y / 45, 2, s)) - .3];
  }, .5);
  const KANOPI = M('paint', hex('#2f4a22'), .92);
  K.add('kanopi_kiri', kanopi(-LUAR.x, -80, -LUAR.y, LUAR.y, 21, 'x1'), KANOPI);
  K.add('kanopi_kanan', kanopi(152, LUAR.x, -LUAR.y, LUAR.y, 22, 'x0'), KANOPI);
  K.add('kanopi_utara', kanopi(-92, 162, 402, LUAR.y, 23, 'y0'), KANOPI);
  K.add('kanopi_selatan', kanopi(-92, 162, -LUAR.y, -404, 24, 'y1'), KANOPI);
  // pohon dan kelapa di tepi hutan supaya garisnya tidak seperti tembok
  const RP = acak(31), tepian = n => deret(0, 1, n).map((_, i) => {
    const y = (RP() - .5) * 2 * (LUAR.y - 30), kiri = i % 2;
    return kiri ? [-80 + 17 * gunung(y / 38, 21, 3, 21) + 1 + RP() * 9, y, 0, RP() * 360, 1] : [152 + 17 * gunung(y / 38, 22, 3, 22) - 1 - RP() * 9, y, 0, RP() * 360, 1];
  });
  // letak pohon untuk adegan dan potret (koordinat engine [x, y, z, putar, skala]): dipasang sebagai salinan ringan
  const eng = L => L.map(([x, y, z, r, k = 1]) => [+x.toFixed(1), +z.toFixed(2), +(-y).toFixed(1), Math.round(r), k]);
  K.titik.tanam = { 'pohon-kelapa-pasifik': eng(tepian(130)), 'pohon-hutan-pasifik': eng(tepian(56)) };
  // gubuk, menara, tangki, tenda
  const gubuk = [
    [gab([kotak(6, 9, .3, 0, 0, .75, .03), ...[-1, 1].flatMap(a => [-1, 0, 1].map(b => silinder(.1, .8, a * 2.6, b * 4, .4, 'z', 8))), `${kotak(5.6, 8.6, 2.3, 0, 0, 2)} | cut(${kotak(5.3, 8.3, 3, 0, 0, 2.2)}) | cut(${kotak(1.2, 1, 2, 0, -4.3, 1.9)}) | cut(${kotak(8, 1.2, .8, 0, -2, 2.4)}) | cut(${kotak(8, 1.2, .8, 0, 2, 2.4)})`]), M('planks', hex('#8c7350'), .9), 'dinding'],
    [gab([-1, 1].map(s => kotak(3.9, 10, .2, s * 1.75, 0, 3.85, .03, [0, s * 30, 0]))), M('sack', hex('#a08a57'), .97), 'atap'],
  ];
  tanam(K, 'gubuk', gubuk, [[-52, 60, 0, 90], [-52, 78, 0, 84], [-53, 96, 0, 92], [-54, -40, 0, 88], [-50, -120, 0, 95], [132, 100, 0, 0], [134, -10, 0, 8], [133, -200, 0, -5]]);
  K.add('menara_kaki', gab([...[-1, 1].flatMap(a => [-1, 1].map(b => pipa([[-44 + a * 1.9, 10 + b * 1.9, 0], [-44 + a * 1.3, 10 + b * 1.3, 8]], .11))), ...[2, 4, 6].flatMap(z => [0, 90].map(r => `${kotak(3.4, .09, .09, 0, 1.6, z)} | add(${kotak(3.4, .09, .09, 0, -1.6, z)}) | rot(0,0,${r}) | move(-44,10,0)`))]), M('wood', hex('#7a6446'), .9));
  K.add('menara_pos', `${kotak(3.6, 3.6, 2.3, -44, 10, 9.2)} | cut(${kotak(3.3, 3.3, 3, -44, 10, 9.5)}) | cut(${kotak(6, 2.9, .9, -44, 10, 9.7)}) | cut(${kotak(2.9, 6, .9, -44, 10, 9.7)})`, M('planks', hex('#8c7350'), .9));
  K.add('menara_atap', `cone(3.2,.1,1.3,segs=4) | rot(0,0,45) | move(-44,10,${f(11)})`, M('sack', hex('#a08a57'), .97));
  const R = acak(12);
  K.ulang('drum', silinder(.3, .9, 0, 0, .45, 'z', 14), deret(0, 1, 60).map((_, i) => [-46 - (i % 10) * .75 + R() * .1, -70 - Math.floor(i / 10) * .8, 0]), CAT('#5a5c46', .7, .2));
  K.add('kawah_tambal', gab([[-6, 120, 4], [9, -60, 5], [-12, -210, 3.5], [4, 260, 4.5]].map(([x, y, r]) => `cyl(${r},.02,segs=22) | move(${x},${y},.275)`)), M('soil', hex('#8f8260'), .95));
  K.titik.kamera = [[0, 260, 520, 0, 0, 40], [-14, 3, 372, 0, 1, 200], [60, 40, 420, 0, 0, 200]];
});

/* ================= 6. PANTAI BOUGAINVILLE ================= */
// Teluk Empress Augusta: pantai sempit berpasir gelap, hutan lebat sampai tepi air, muara sungai, rawa, gunung berapi di pedalaman.
// Bentuk garis pantainya perkiraan dari gambaran umum, bukan salinan peta. Laut di −y, daratan ke +y, 2.400 × 1.700 m.
const garisPantai = x => -330 + 70 * Math.sin(x / 520 + .6) + 46 * gunung(x / 260, 2, 3, 61) + 90 * Math.exp(-(((x - 620) / 170) ** 2)) - 110 * Math.exp(-(((x + 560) / 130) ** 2));
const sungai = y => 230 + 95 * Math.sin(y / 170) + 40 * Math.sin(y / 73 + 1);
const tinggiDarat = (x, y) => {
  const d = Math.max(0, y - 120), bukit = (d / 850) ** 1.7 * (150 + 95 * gunung(x / 260, y / 260, 4, 71));
  const g = Math.hypot(x + 420, y - 760), kerucut = 330 * Math.exp(-(((g / 250) ** 1.25))) - 46 * Math.exp(-((g / 34) ** 2));
  return bukit + kerucut;
};
buat('pantai-bougainville-udara', { nama: 'Garis pantai Bougainville dari udara', kelompok: '042 Old 666', acuan: 'Teluk Empress Augusta, Bougainville', tahun: 1943, halus: 0, longgar: true, buka: ['laut'], lukis: { besar: true, px: 2048, lumpur: 0, bagian: {
  kanopi: { pola: 'tajuk', skala: 22, warna2: '#3d5a28' }, pasir: { pola: 'medan', skala: 40, warna2: '#6f6550' }, dangkal: { pola: 'medan', skala: 60, warna2: '#2f6f74' }, sungai: { pola: 'medan', skala: 50, warna2: '#46523a' }, buih: { pola: 'medan', skala: 14, warna2: '#c9d6d4' }, laut: { pola: 'medan', skala: 130, warna2: '#17434f' } } } }, K => {
  const HUTAN = M('paint', hex('#2f4a22'), .92), X0 = -1200, X1 = 1200, Y1 = 900;
  // hutan: dua hamparan yang dipisah sungai, mengikuti garis pantai dan memudar ke gunung
  const hamparan = (sisi, s) => permukaan(74, 86, (u, v) => {
    const v2 = v ** 1.25, xp = u, yk = y => (sisi < 0 ? [X0, sungai(y) - 16 - 6 * gunung(y / 30, 1, 2, 9)] : [sungai(y) + 16 + 6 * gunung(y / 30, 5, 2, 9), X1]);
    let y = -300 + (Y1 + 300) * v2;
    let [a, b] = yk(y), x = a + (b - a) * xp;
    y = garisPantai(x) + 36 + 8 * gunung(x / 40, 3, 2, 14) + (Y1 - garisPantai(x) - 36) * v2;
    [a, b] = yk(y); x = a + (b - a) * xp;
    const tepi = Math.min(1, v * 26) * Math.min(1, (sisi < 0 ? 1 - u : u) * 30);
    return [x, y, tinggiDarat(x, y) + Math.sqrt(tepi) * (17 + 13 * gunung(x / 34, y / 34, 3, s)) + .2];
  }, 1.2);
  K.add('kanopi_barat', hamparan(-1, 81), HUTAN);
  K.add('kanopi_timur', hamparan(1, 82), HUTAN);
  // pasir, air dangkal, buih ombak, laut
  const pita = (d0, d1, z0, z1, g0 = 0, g1 = 0, s = 0, n = 5) => permukaan(200, n, (u, v) => { const x = X0 + (X1 - X0) * u, a = d0 + g0 * gunung(x / 45, 1, 3, s), b = d1 + g1 * gunung(x / 45, 4, 3, s + 1); return [x, garisPantai(x) + a + (b - a) * v, z0 + (z1 - z0) * v]; }, .6);
  K.add('pasir', pita(-16, 60, -2.2, 2.4, 3, 4, 31), M('soil', hex('#8a7d62'), .95));
  K.add('sungai', permukaan(8, 90, (u, v) => { const ys = garisPantai(sungai(garisPantai(230))) - 3 - 9 * Math.cos((u - .5) * 3.1), y = ys + (Y1 - ys) * v; const w = 26 + 3 * Math.exp(-v * 30) + 3 * gunung(v * 26, u > .5 ? 2 : 7, 2, 5); return [sungai(y) + (u - .5) * 2 * w, y, 2.7 * Math.min(1, v * 30) - .6 + Math.max(0, tinggiDarat(sungai(y), y)) * 1.02 + v * 4]; }, .6), M('soil', hex('#55603f'), .3));
  K.add('dangkal', pita(-105, -9, -3.6, -1.6, 26, 2, 41), M('soil', hex('#3f8583'), .3));
  K.add('buih', pita(-19, -10, .1, .4, 7, 3, 51, 3), M('paint', hex('#e8eeea'), .8));
  K.add('buih', pita(-46, -40, -.3, -.2, 9, 11, 57, 3), M('paint', hex('#d8e4e0'), .8));
  K.add('r_laut_air', permukaan(60, 24, (u, v) => { const x = X0 + (X1 - X0) * u, y0 = -800, y1 = garisPantai(x) - 70 + 24 * gunung(x / 45, 1, 3, 41); return [x, y0 + (y1 - y0) * v, -5]; }, .6), M('soil', hex('#1d5361'), .28));
  K.titik.kamera = [[0, 1500, 600, 0, 0, 40], [-900, 420, 900, 100, 0, 0]];
});

/** pantai tempat kapal pendarat merapat: 130 m lebar, dilihat dari permukaan */
buat('pantai-pendaratan-pasifik', { nama: 'Pantai pendaratan', kelompok: '042 Old 666', acuan: 'Pantai Tanjung Torokina, Bougainville, November 1943', tahun: 1943, halus: 24, longgar: true, buka: [], lukis: { besar: true, px: 2048, lumpur: 0, bagian: {
  pasir: { pola: 'medan', skala: 5, warna2: '#7a6d50' }, basah: { pola: 'medan', skala: 6, warna2: '#4b4433' }, lantai: { pola: 'medan', skala: 3, warna2: '#3c4526' }, daun: { pola: 'tajuk', skala: .5 }, tajuk: { pola: 'tajuk', skala: .55, warna2: '#64853f' }, kanopi: { pola: 'tajuk', skala: .9, warna2: '#26401b' }, log: { pola: 'kayu', skala: 2 } } } }, K => {
  const tepi = x => 2.6 * gunung(x / 17, 2, 3, 5), h = (x, y) => { const d = y - tepi(x); return d < 0 ? d * .075 : d < 11 ? d * .15 : 1.65 + (d - 11) * .035; };
  const lapis = (d0, d1, nv, dz = 0, w = 66) => permukaan(80, nv, (u, v) => { const x = (u - .5) * 2 * w, y = tepi(x) + d0 + (d1 - d0) * v; return [x, y, h(x, y) + dz + .07 * gunung(x / 1.7, y / 1.7, 3, 6) + .1 * gunung(x / 6, y / 6, 2, 7)]; }, .12);
  K.add('basah', lapis(-16, 3.6, 14), M('soil', hex('#5f553f'), .55));
  K.add('pasir', lapis(3.2, 19, 14, .015), M('soil', hex('#93866a'), .95));
  K.add('lantai_hutan', lapis(18, 48, 12, .02), M('soil', hex('#4a4a2c'), .95));
  const R = acak(88), di = (n, a, b, k0 = .85, k1 = 1.25) => deret(0, 1, n).map((_, i) => { const x = -62 + (124 * (i + R() * .9)) / n, y = tepi(x) + a + (b - a) * R(); return [+x.toFixed(2), +(h(x, y) - .12).toFixed(2), +(-y).toFixed(2), Math.round(R() * 360), +(k0 + (k1 - k0) * R()).toFixed(2)]; });
  // letak pohon untuk adegan dan potret (koordinat engine [x, y, z, putar, skala])
  K.titik.tanam = { 'pohon-kelapa-pasifik': [...di(9, 15, 21), ...di(16, 19, 30)], 'pohon-hutan-pasifik': [...di(9, 22, 28), ...di(18, 28, 42, 1, 1.4), ...di(14, 23, 38, .7, .95)], 'semak-pasifik': [...di(30, 17, 22, .8, 1.1), ...di(34, 21, 28, 1.3, 1.9)] };
  // dinding hutan di belakang
  K.add('kanopi', permukaan(60, 16, (u, v) => { const x = (u - .5) * 140, y = 36 + 22 * v; return [x, y + 2 * gunung(x / 6, v * 5, 3, 3), 1 + 15 * Math.sqrt(Math.min(1, v * 2.4)) + 2.6 * gunung(x / 6, v * 6, 3, 9)]; }, .4), M('paint', hex('#1d3015'), .95));
  // kayu hanyut dan batu
  [[-21, 6.5, 18, 5.2, .22], [13, 5.2, -24, 6.4, .26], [34, 7.6, 8, 4.2, .18], [-46, 6.2, -12, 5.6, .24]].forEach(([x, d, a, p, r]) => {
    const y = tepi(x) + d, c = Math.cos(a / 57.3), s = Math.sin(a / 57.3), z = h(x, y) + r * .55;
    K.add('log_hanyut', `loft([${deret(0, 1, 7).map(t => `(${f(t * p)},[${deret(0, 324, 10).map(q => { const k = r * (1 - .45 * t) * (1 + .12 * gunung(q / 50, t * 6, 2, x)); return `(${f(Math.cos(q / 57.3) * k)},${f(Math.sin(q / 57.3) * k)})`; }).join(',')}])`).join(',')}]) | rot(0,88,${a}) | move(${f(x - c * p / 2)},${f(y - s * p / 2)},${f(z)})`, M('wood', hex('#8f8470'), .95));
    K.add('log_dahan', gab([.35, .6, .8].map((t, i) => pipaH([[x + c * p * (t - .5), y + s * p * (t - .5), z], [x + c * p * (t - .4), y + s * p * (t - .4) + (i % 2 ? .4 : -.35), z + .5 + .2 * i]], .05, 6))), M('wood', hex('#8f8470'), .95));
  });
  const batu = deret(0, 1, 26).map(() => { const x = -60 + 120 * R(), y = tepi(x) - 4 + 9 * R(); return [x, y, h(x, y)]; });
  K.ulang('batu', `icosphere(.42,subdiv=2) | deform("noise",amount=.14,scale=2.2,octaves=3,seed=4) | scale(1,.8,.6)`, batu, M('stone', hex('#5a564d'), .9), batu.map(() => [0, 0, R() * 360]));
  K.titik.kamera = [[-6, 2.2, 22, 4, 4, -12], [30, 12, 34, 0, 3, -8]];
});

/* ================= 7. LEMBAR FOTO UDARA ================= */
// Gambarnya potret aset pantai di atas (hitam-putih), jadi sama dengan pantainya. Lihat tools/forma/gambar/042-*.jpg.
const LEMBAR_FOTO = 6, FOTO = .235;
buat('foto-udara-pantai', { nama: 'Enam foto udara pantai', kelompok: '042 Old 666', acuan: 'Cetakan kontak foto udara 9 × 9 inci', tahun: 1943, halus: 24, buka: [], lukis: { px: 2048, uk: 1, bagian: Object.fromEntries(deret(1, LEMBAR_FOTO, LEMBAR_FOTO).map(i => [`r_foto${i}_gambar${i}`, { pola: 'foto', berkas: `tools/forma/gambar/042-pantai-${i}.jpg`, sumbu: ['x', 'y'], kotak: [-1, -1, 1, 1].map((t, j) => +(t * (FOTO / 2 - .006) + (j % 2 ? .5 - Math.floor((i - 1) / 3) : (i - 1) % 3 - 1) * .25).toFixed(4)) }])) } }, K => {
  deret(1, LEMBAR_FOTO, LEMBAR_FOTO).forEach(i => {
    const kol = (i - 1) % 3, bar = Math.floor((i - 1) / 3), at = [[(kol - 1) * .25, (.5 - bar) * .25, 0]], id = `r_foto${i}_`;
    // kertas agak melengkung di sudut
    K.ulang(`${id}kertas`, permukaan(9, 9, (u, v) => { const a = (u - .5) * 2, b = (v - .5) * 2; return [a * FOTO / 2, b * FOTO / 2, .0008 + .004 * Math.max(0, a * b * (i % 2 ? 1 : -1)) ** 2]; }, .0006), at, M('paper', hex('#e6e1d2'), .5));
    K.ulang(`${id}gambar${i}`, permukaan(9, 9, (u, v) => { const a = (u - .5) * 2 * .95, b = (v - .5) * 2 * .95; return [a * FOTO / 2, b * FOTO / 2,   .0026 + .004 * Math.max(0, a * b * (i % 2 ? 1 : -1)) ** 2]; }, .0004), at, M('paper', hex('#8a8a88'), .32));
    K.poros[`foto${i}`] = [at[0][0], 0, -at[0][1]]; K.gerak[`foto${i}`] = ['y', -.5, .5];
  });
});

/* ================= 8. TUMBUHAN PASIFIK (ditanam sebagai salinan) ================= */
const TANAMAN = { besar: true, px: 2048, lumpur: 0, bagian: { batang: { pola: 'kayu', skala: 1.5 }, daun: { pola: 'cat' }, tajuk: { pola: 'tajuk', skala: .55 } } };
const isiTanaman = L => K => L.forEach(([b, m, n]) => K.add(n, b, m));
buat('pohon-kelapa-pasifik', { nama: 'Pohon kelapa', kelompok: '042 Old 666', acuan: 'Kelapa (Cocos nucifera)', tahun: 1943, halus: 24, longgar: true, buka: [], lukis: TANAMAN }, isiTanaman(kelapa(4, 11)));
buat('pohon-hutan-pasifik', { nama: 'Pohon hutan tropis', kelompok: '042 Old 666', acuan: 'Pohon hutan pantai Bougainville (umum)', tahun: 1943, halus: 24, longgar: true, buka: [], lukis: TANAMAN }, K => pohonHutan(K, 5, 17, 5.2));
buat('semak-pasifik', { nama: 'Semak pantai tropis', kelompok: '042 Old 666', acuan: 'Semak pantai tropis (umum)', tahun: 1943, halus: 24, longgar: true, buka: [], lukis: TANAMAN }, K => semakTropis(K, 2, 1.5));

/* ================= 9. PITA FOTO PANTAI (naskah urgensi: kosong lalu terisi) ================= */
// Delapan foto bersambung (potret pantai-bougainville-udara lurus dari atas, dijadikan hitam-putih). r_foto1–8 muncul satu per satu; alasnya kertas dengan garis pantai pensil.
const PITA_N = 8, PF = .17, PL = PF + .006, pitaX = i => (i - (PITA_N + 1) / 2) * PL;
buat('pita-foto-pantai-43', { nama: 'Pita foto garis pantai', kelompok: '042 Old 666', acuan: 'Lembar susun foto pemetaan (dibuat sendiri)', tahun: 1943, halus: 24, buka: [], lukis: { px: 2048, lepas: 1, uk: 1, bagian: Object.fromEntries(deret(1, PITA_N, PITA_N).map(i => [`r_foto${i}_gambar${i}`, { pola: 'foto', berkas: `tools/forma/gambar/042-pita-${i}.jpg`, sumbu: ['x', 'y'], kotak: [pitaX(i) - PF / 2, -PF / 2, pitaX(i) + PF / 2, PF / 2].map(q => +q.toFixed(4)) }])) } }, K => {
  const W = PITA_N * PL + .05, D = PF + .07; K.add('alas', kotak(W, D, .0016, 0, 0, .0008, .0004), M('paper', hex('#e4dcc3'), .95));
  const TP = CAT('#8d8a78', .95), PS = CAT('#3a3a38', .9); K.add('bingkai', gab(deret(1, PITA_N, PITA_N).flatMap(i => [-1, 1].flatMap(s => [kotak(PF, .0008, .0004, pitaX(i), s * PF / 2, .0019), kotak(.0008, PF, .0004, pitaX(i) + s * PF / 2, 0, .0019)]))), TP);
  // pantai pensil: garis yang sama dengan pantai di foto (skala 260 m = satu foto, tengah foto z = 250)
  const xs = deret(-1030, 1030, 140).map(x => [x, garisPantai(x)]).map(([x, y]) => [(x / 260) * PL, ((y + 250) / 260) * PF, .0021]).filter(q => Math.abs(q[1]) < PF / 2 - .003); K.add('garis_pantai', pipa(xs, .0009), PS);
  K.ulang('pin', gab([silinder(.0012, .012, 0, 0, .006, 'z', 10), bola(.004, .004, .004, 0, 0, .013, 16)]), [-1, 1].flatMap(s => [-1, 1].map(t => [s * (W / 2 - .01), t * (D / 2 - .01), 0])), CAT('#b2362a', .4));
  deret(1, PITA_N, PITA_N).forEach(i => { const at = [[pitaX(i), 0, 0]], id = `r_foto${i}_`; K.ulang(id + 'kertas', kotak(PF, PF, .0007, 0, 0, .0031, .0002), at, M('paper', hex('#e6e1d2'), .5)); K.ulang(`${id}gambar${i}`, kotak(PF - .006, PF - .006, .0006, 0, 0, .0037, .0001), at, M('paper', hex('#8a8a88'), .32)); K.poros[`foto${i}`] = [pitaX(i), .003, 0]; K.gerak[`foto${i}`] = ['y', -.5, .5]; });
});
if (import.meta.url === `file://${process.argv[1]}`) tulisCerita('kit-old666.mjs', ASET);
