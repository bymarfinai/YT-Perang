// Kit alutsista: ISI (interior) lima kendaraan rantai: tank pipih gurun, tank menara bundar (pengisi otomatis), tank pelat miring 1943,
// pengangkut kotak 1964, kendaraan tempur gurun 1988. Kontrak: berkas luar dibuat berongga oleh berongga(K, kunci), isi di `<kunci>-dalam`, titik asal sama.
// Pakai: node tools/forma/kit-alut-tank-6.mjs [kunci-dalam…] → FORMA=… node tools/forma-build.mjs <kunci-dalam>
// UJI=1 menambahkan boneka pembanding (kepala .46×.56, badan) di semua titik duduk/berdiri; hanya untuk memeriksa muat tidaknya, jangan disimpan.
// Berkas ini TIDAK boleh mengimpor kit-alut-tank(-2..-5): kit itulah yang mengimpor berongga() dari sini.
import * as A from './kit-alut-tank-alat.mjs';
import { kursi, tuas, tuasKemudi, pedal, kemudi, papanJarum, radio, periskop, lampuKabin, kabelDinding, pemadam, kotakAlat, petiPeluru, ransel, senapan, rakTegak, rakRebah, sungsang, rodaPutar, keranjang, mesinV, dindingApi, persneling, pelapis, susut, lengkung, KANAN } from './alat-perang.mjs';
const { Tank, DUA, deret, lingkar, f, P, hex, M, cr, rrect, kotak, silinder, bola, pipa, prismaX, prismaY, prismaZ, loftZ, loftTelur, bubut, bubutY, potong, tigaSisi, cermin, satukan, CAT, KARET, BESI, BAJA_TUA, HITAM, SENJATA, KROM, KACA, KULIT, KANVAS, KANVAS_TUA, KREM, KREM2, tulis } = A;
const ASET = {};
export const DATA = {}, ISI_TITIK = {};
const KIRI_X = (x = 0) => kotak(20, 40, 20, x - 10, 0, 0), ABU = CAT('#7b8078', .7, .1), KUNING = M('brass', hex('#b8934c'), .35, .8), HIJAU_LAYAR = CAT('#2f5a4c', .35, .1), GARIS_LAYAR = CAT('#a9d6b0', .5, 0);

/* =====================================================================================================
   RUANG: bentuk rongga tiap kendaraan. lambung(d)/menara(d) = ruang menyusut d; buka = wilayah kulit yang disembunyikan (atap + sisi kiri)
   ===================================================================================================== */
/** atap di atas zAtap + separuh kiri di atas zs */
const bukaan = (zAtap, zs) => `${kotak(8, 20, 3, 0, 0, zAtap + 1.5)} | add(${kotak(4, 20, 3, -2, 0, zs + 1.5)})`;
export const RUANG = {
  // Tank pipih gurun: lambung zt 1,60, menara yc −0,35 zr 1,62; ruang amunisi terpisah di buntut menara dengan dua pintu geser
  'tank-pipih-gurun-20': {
    kulit: { lambung: 'l', cangkang: 'm' }, zAtap: 1.535, zs: 1.2, cincin: [0, -.35, 1.62, 1.08, .08],
    lambung: d => satukan([prismaX(susut([[-3.76, 1.12], [-3.4, .53], [3.3, .53], [3.88, .95], [3.85, 1.64], [1.98, 1.645], [1.7, 1.545], [-1.95, 1.545]], d), -1.04 + d, 1.04 - d), tigaSisi(susut([[-2.9, 1.2], [-1.95, 1.545], [1.7, 1.545], [1.98, 1.645], [3.85, 1.64], [3.85, 1.2]], d), susut(cermin([[1.66, 1.2], [1.66, 1.42], [1.55, 1.545], [1.5, 1.8]]), d))]),
    lubang: [silinder(1.0, .6, 0, -.35, 1.6, 'z', 40)],
    menara: d => satukan([loftZ([[1.73 + d, cermin([[.5, -1.36], [1.2, -1.05], [1.36, -.25], [1.36, .6]]).map(([x, y]) => [x * (1 - d), y])], [2.3 - d, cermin([[.5, -1.24], [.94, -.95], [1.12, -.25], [1.18, .6]]).map(([x, y]) => [x * (1 - d), y])]]), silinder(1.0 - d, .3, 0, -.35, 1.66, 'z', 40)]),
    amunisi: d => loftZ([[1.73 + d, cermin([[1.36 - d, .67 + d], [1.3 - d, 1.95 - d]])], [2.3 - d, cermin([[1.18 - d, .67 + d], [1.12 - d, 1.95 - d]])]]),
    pintu: DUA.map(([s]) => kotak(.66, .4, .5, s * .6, .635, 2.02, .04)),
    lubangM: [kotak(.5, .9, .4, 0, -1.55, 1.98)],
    pindahA: /^(tutup_mesin|pembangkit|lampu|kabel|alat|las)/, pindahM: /^r_menara_(pipi|rak|gulung|antena1?$)/, tutup: ['palkas', 'palkap', 'kubahmg', 'pano'], rokKiri: true,
  },
  // Tank menara bundar: atap rendah 1,44; menara cor sangat tebal di muka
  'tank-bundar-73': {
    kulit: { lambung: 'l', cangkang: 'm' }, zAtap: 1.375, zs: 1.14, cincin: [0, -.5, 1.46, 1.02, .06],
    lambung: d => prismaX(susut([[-3.06, .9], [-2.86, .53], [2.76, .53], [3.2, .93], [3.15, 1.33], [1.78, 1.385], [-2.05, 1.385]], d), -1.0 + d, 1.0 - d),
    lubang: [silinder(.95, .5, 0, -.5, 1.44, 'z', 40)],
    menara: d => `${loftTelur([[1.52 + d, .96 - d, .88 - d, .94 - d, 2.2], [1.72, .99 - d, .92 - d, .98 - d, 2.3], [1.98, .88 - d, .78 - d, .9 - d, 2.2], [2.13 - d, .6 - d, .44 - d, .7 - d, 2.1]], -.5, 1, 32)} | add(${silinder(.95 - d, .3, 0, -.5, 1.46, 'z', 40)})`,
    lubangM: [silinder(.245, .8, .44, -.2, 2.2, 'z', 24), kotak(.42, 1.1, .36, 0, -1.55, 1.83)],
    kubah: [silinder(.245, .6, .44, -.2, 2.24, 'z', 24)],
    pindahA: /^(tutup_mesin|papan_air|peti|knalpot|lampu)/, pindahM: /^r_menara_(antena|tabung_selam|terpal|bak_menara_1)/, tutup: ['palkas', 'palkap'],
  },
  // Tank pelat miring 1943: dua kulit (bak bawah + lambung atas); sponson lebar di atas rantai
  'tank-sedang-miring-43': {
    kulit: { bak: 'b', lambung: 'l', cangkang: 'm' }, zAtap: 1.83, zs: 1.22, cincin: [0, -.38, 1.92, .9, .06],
    lambung: d => satukan([prismaX(susut([[-2.56, .6], [2.9, .6], [3.28, 1.45], [3.3, 1.7], [3.14, 1.85], [-1.9, 1.85], [-3.08, 1.1], [-2.88, .8]], d), -.93 + d, .93 - d), tigaSisi(susut([[-2.95, 1.18], [-1.9, 1.85], [3.14, 1.85], [3.3, 1.7], [3.25, 1.18]], d), susut(cermin([[1.52, 1.18], [1.54, 1.22], [1.18, 1.85], [1.18, 2.2]]), d))]),
    lubang: [silinder(.83, .5, 0, -.38, 1.9, 'z', 40)],
    menara: d => `${loftZ([[1.98 + d, cermin([[.66 - d, -1.26 + d], [.94 - d, -.9], [1.02 - d, .14], [.87 - d, .86 - d]])], [2.565 - d, cermin([[.54 - d, -1.14 + d], [.7 - d, -.84], [.74 - d, .12], [.64 - d, .7 - d]])]])} | add(${silinder(.83 - d, .4, 0, -.38, 1.88, 'z', 40)})`,
    lubangM: [kotak(.5, .7, .4, 0, -1.35, 2.28), silinder(.27, .7, -.34, .14, 2.6, 'z', 24)],
    pindahA: /^(tutup_mesin|lampu|kisi|antena|las|kabel|alat|peti)/, pindahM: /^r_menara_(kubah$|terpal|antena)/, tutup: ['palkas', 'palkak'],
  },
  // Pengangkut kotak: ruang T: palung di antara rantai + kotak penuh di atas spatbor; rampa belakang menutup lubang
  'pengangkut-kotak-64': {
    kulit: { lambung: 'l' }, zAtap: 1.78, zs: 1.08,
    lambung: d => satukan([prismaX(susut([[-2.32, .95], [-1.96, .47], [1.96, .47], [2.35, .73], [2.35, 1.79], [-1.6, 1.79]], d), -.85 + d, .85 - d), tigaSisi(susut([[-2.18, 1.09], [-1.6, 1.79], [2.35, 1.79], [2.35, 1.09]], d), susut(cermin([[1.19, 1.09], [1.19, 1.74], [1.14, 1.79], [1.14, 2.2]]), d))]),
    lubang: [kotak(1.68, .5, 1.02, 0, 2.4, 1.2, .04), prismaZ(rrect(.54, .48, .06, .06, 3).map(([x, y]) => [x, y + 1.15]), 1.6, 2.1), silinder(.33, .6, 0, .05, 1.85, 'z', 26), prismaZ(rrect(.24, .2, .06, .06, 3).map(([x, y]) => [x - .62, y - 1.12]), 1.6, 2.1)],
    pindahA: /^(papan_ombak|lampu|kabel|alat|antena|knalpot|kisi)/, tutup: ['palkas', 'palkat', 'kubahmg'],
  },
  // Kendaraan tempur gurun: menara dua orang di tengah, ruang pasukan di belakang, mesin di kanan depan
  'kendaraan-tempur-gurun-88': {
    kulit: { lambung: 'l', cangkang: 'm' }, x: .18, zAtap: 1.985, zs: 1.18, cincin: [.18, -.15, 2.07, .88, .06],
    lambung: d => satukan([prismaX(susut([[-3.05, 1.08], [-2.68, .48], [2.76, .48], [3.13, .88], [3.13, 1.99], [-1.47, 1.99]], d), -.94 + d, .94 - d), tigaSisi(susut([[-2.86, 1.19], [-1.47, 1.99], [3.13, 1.99], [3.13, 1.19]], d), susut(cermin([[1.46, 1.19], [1.46, 1.7], [1.35, 1.99], [1.35, 2.4]]), d))]),
    lubang: [silinder(.8, .5, .18, -.15, 2.05, 'z', 36), kotak(1.76, .5, 1.02, 0, 3.2, 1.38, .04), prismaZ(rrect(.6, .4, .06, .06, 3).map(([x, y]) => [x, y + 1.95]), 1.8, 2.3)],
    menara: d => `${loftZ([[2.12 + d, cermin([[.36, -.95 + d], [.88 - d, -.5], [.97 - d, .34], [.72 - d, .93 - d]]).map(([x, y]) => [x + .18, y - .15])], [2.66 - d, cermin([[.3, -.58 + d], [.64 - d, -.34], [.74 - d, .3], [.57 - d, .79 - d]]).map(([x, y]) => [x + .18, y - .15])]])} | add(${silinder(.8 - d, .4, .18, -.15, 2.02, 'z', 36)})`,
    lubangM: [kotak(.3, .8, .3, .18, -1.0, 2.39)],
    pindahA: /^(lampu|kabel|alat|antena|kisi)/, pindahM: /^r_menara_(antena$|asap0|rak)/, tutup: ['palkas', 'palkat', 'palkap', 'rudala'], rokKiri: true,
  },
};

/** Jadikan benda luar berongga: kurangi rongga, pecah kulit jadi bukaa/bukam, pindahkan tempelan yang duduk di kulit itu. Panggil di akhir fn(K) kendaraan. */
export function berongga(K, kunci) {
  const R = RUANG[kunci], xm = R.x || 0;
  K.isi = K.isi.filter(q => !(q.nama && /(^|_)palka[a-z]+_dasar/.test(q.nama)));                       // piringan gelap di bawah palka tidak perlu lagi
  K.isi.forEach(q => {
    const j = q.kulit && R.kulit[q.kunciK];
    if (j === 'l' || j === 'b') { q.cuts.push(R.lambung(0), ...(j === 'l' ? R.lubang : [])); if (j === 'l') q.buka = { bukaa: R.buka || bukaan(R.zAtap, R.zs) }; }
    if (j === 'm') { q.cuts.push(R.menara(0), ...(R.amunisi ? [R.amunisi(0), ...R.pintu] : []), ...R.lubangM); q.buka = { bukam: KIRI_X(xm) }; }
    if (q.nama === 'r_menara_cincin') { const [x, y, z, r, t] = R.cincin; q.bentuk = `${bubut([[r - .06, -t / 2], [r, -t / 2], [r, t / 2], [r - .06, t / 2], [r - .06, -t / 2]], 36)} | move${P(x, y, z)}`; }
    if (q.nama === 'r_menara_kubah' && R.kubah) q.bentuk = potong(q.bentuk, R.kubah);
    if (R.rokKiri && q.nama === 'rok') q.nama = 'r_bukaa_rok';
  });
  const diAtap = p => p[2] > R.zAtap || (p[0] < -.12 && p[2] > R.zs), diKiri = p => p[0] < xm - .04, tetap = /^(r_|rantai|rol|lengan|seling|kait|spatbor)/;
  [...new Set(K.isi.filter(q => q.titik && !tetap.test(q.nama) && q.titik.some(diAtap)).map(q => q.nama))].forEach(n => K.pindah('bukaa', new RegExp(`^${n}$`), diAtap));
  K.isi.forEach(q => { if (q.nama && !q.titik && !q.kulit && !/^r_/.test(q.nama) && R.pindahA.test(q.nama)) q.nama = K.unik(`r_bukaa_${q.nama}`); });
  if (R.menara) {
    [...new Set(K.isi.filter(q => q.titik && /^r_menara_/.test(q.nama) && q.titik.some(diKiri)).map(q => q.nama))].forEach(n => K.pindah('bukam', new RegExp(`^${n}$`), diKiri));
    K.isi.forEach(q => { if (q.nama && !q.titik && !(q.kulit && R.kulit[q.kunciK]) && R.pindahM.test(q.nama)) { if (q.kulit) q.belang = false; q.nama = K.unik(q.nama.replace('r_menara_', 'r_bukam_')); } });
    K.poros.bukam = K.poros.menara; K.anak.bukam = 'menara';
  }
  K.poros.bukaa = [0, 0, 0]; K.bagianBuka = ['bukaa', ...(R.menara ? ['bukam'] : []), ...R.tutup];
  Object.assign(K.poros, R.porosIsi || {}); Object.assign(K.anak, R.anakIsi || {}); Object.assign(K.gerak, R.gerakIsi || {});
}

/* =====================================================================================================
   PERABOT TAMBAHAN (menghadap depan −y di titik asal, ditaruh lewat K.taruh)
   ===================================================================================================== */
/** layar kendali: bingkai, muka hijau, garis datar, deret tombol; muka ke +y */
const layar = (w = .34, h = .26) => L => {
  L.add('bingkai', `${kotak(w, .07, h, 0, -.02, 0, .015)} | cut(${kotak(w - .07, .05, h - .08, 0, .02, .015)})`, HITAM); L.add('muka', kotak(w - .07, .01, h - .08, 0, -.001, .015), HIJAU_LAYAR);
  L.add('garis', satukan([kotak(w * .5, .004, .006, 0, .006, .015), kotak(.006, .004, h * .4, 0, .006, .015), kotak(w * .3, .004, .006, -w * .12, .006, h * .2), kotak(w * .2, .004, .006, w * .16, .006, -h * .12)]), GARIS_LAYAR);
  L.ulang('tombol', kotak(.018, .012, .014, 0, .018, 0, .003), deret(-w * .38, w * .38, 7).map(x => [x, 0, -h / 2 + .022]), KROM);
};
/** gagang kendali penembak: kolom + dua gagang */
const gagangTembak = () => L => { L.add('kolom', `${kotak(.12, .1, .1, 0, 0, 0, .02)} | add(${silinder(.02, .34, 0, 0, 0, 'x', 12)})`, HITAM); L.ulang('gagang', `${pipa([[0, 0, -.04], [0, .02, .1]], .02)}`, [[-.16, 0, 0], [.16, 0, 0]], KARET); };
/** periskop bidik besar: badan, leher ke atap, bantalan dahi */
const bidikDalam = (t = .5) => L => { L.add('badan', `${kotak(.22, .2, .3, 0, 0, 0, .03)} | add(${silinder(.07, t, 0, -.02, t / 2, 'z', 18)})`, ABU); L.add('mata', satukan([silinder(.035, .1, -.045, .13, .04, 'y', 14), silinder(.035, .1, .045, .13, .04, 'y', 14)]), HITAM); L.add('dahi', silinder(.03, .22, 0, .15, .12, 'x', 12), KULIT); L.ulang('kenop', silinder(.02, .03, 0, 0, 0, 'x', 10), [[-.12, .04, -.06], [.12, .04, -.06], [.12, .04, .05]], KROM); };
/** bangku pasukan satu sisi: rangka, bantalan per orang, sandaran, sabuk; sepanjang y; muka ke +x */
const bangku = (ys, { d = .4, sandar = .42, h = .12, jarak = .58 } = {}) => L => {
  const y0 = Math.min(...ys) - jarak / 2, y1 = Math.max(...ys) + jarak / 2, ym = (y0 + y1) / 2; L.ulang('dudukan', `${prismaZ(rrect(d / 2, jarak * .47, .05, .05, 3), -.07, 0)} | bevel(sharp,0.015)`, ys.map(y => [0, y, 0]), KANVAS_TUA);
  L.ulang('sandaran', `${kotak(.05, jarak * .9, sandar, 0, 0, sandar / 2 + .06, .02)} | rot(0,-6,0)`, ys.map(y => [-d / 2 - .01, y, 0]), KANVAS_TUA); L.add('rangka', satukan([silinder(.016, y1 - y0, d / 2 - .02, ym, -.08, 'y', 10), silinder(.016, y1 - y0, -d / 2 + .02, ym, -.08, 'y', 10)]), BESI);
  L.ulang('kaki', pipa([[-d / 2 + .02, 0, -.08], [-d / 2 + .02, 0, -h], [d / 2 - .02, 0, -h], [d / 2 - .02, 0, -.08]], .014), deret(y0 + .06, y1 - .06, ys.length + 1).map(y => [0, y, 0]), BESI);
  L.ulang('sabuk', `${kotak(.012, .04, sandar * .9, 0, 0, sandar * .5 + .04)} | rot(0,-6,0)`, ys.flatMap(y => [[-d / 2 + .025, y - .12, 0], [-d / 2 + .025, y + .12, 0]]), KANVAS); L.ulang('gesper', kotak(.02, .06, .04, 0, 0, 0, .006), ys.map(y => [-d / 2 + .05, y, .06]), KROM);
};
/** turbin gas: kompresor bersirip, ruang bakar, kotak pembuangan, gearbox; sumbu y, buntut di +y */
const turbin = (L0 = 1.6) => L => {
  L.add('badan', `${bubutY([[0, -L0 * .5], [.2, -L0 * .5], [.24, -L0 * .3], [.34, -L0 * .22], [.34, L0 * .02], [.27, L0 * .08], [.27, L0 * .26], [.36, L0 * .3], [.36, L0 * .5], [0, L0 * .5]].map(([r, y]) => [r, y]), 0, 0, .42, 26)}`, ABU); L.ulang('gelang', bubutY([[.3, 0], [.365, 0], [.365, .03], [.3, .03], [.3, 0]], 0, 0, 0, 26), [-.2, -.08, .04, .16].map(y => [0, y * L0 + .02, .42]), BAJA_TUA); L.ulang('sirip', kotak(.02, .2, .05), lingkar(16, .3, (a, b) => [a, -L0 * .4, b + .42]), BESI, lingkar(16, 1, (a, b, t) => [0, -t * 180 / Math.PI + 90, 0]));
  L.add('gearbox', `${kotak(.86, .42, .62, 0, L0 * .5 + .2, .4, .05)} | add(${silinder(.2, 1.7, 0, L0 * .5 + .22, .34, 'x', 22)})`, CAT('#5f6a5c', .6, .2)); L.ulang('gearbox_baut', silinder(.016, .02, 0, 0, 0, 'y', 6), deret(-.36, .36, 5).flatMap(x => [[x, L0 * .5 - .02, .14], [x, L0 * .5 - .02, .66]]), KROM); L.add('pipa_minyak', satukan(DUA.map(([s]) => pipa(lengkung([[s * .3, -L0 * .3, .25], [s * .42, 0, .2], [s * .4, L0 * .4, .24]], 3), .022))), KUNING);
  L.add('dudukan', satukan([-.32, .28].map(y => `${kotak(.8, .08, .08, 0, y * L0, .06, .01)} | add(${kotak(.08, .06, .22, -.28, y * L0, .14)}) | add(${kotak(.08, .06, .22, .28, y * L0, .14)})`)), BESI);
};
/** kotak penyaring udara / tangki dengan pita */
const kotakPita = (w, d, h, bahan = ABU) => L => { L.add('badan', kotak(w, d, h, 0, 0, h / 2, .04), bahan); L.ulang('pita', kotak(w + .02, .04, h + .02, 0, 0, h / 2, .04), deret(-d * .3, d * .3, 2).map(y => [0, y, 0]), BESI); L.add('tutup', silinder(.05, .04, 0, d * .1, h + .015, 'z', 14), HITAM); };
/** sungsang meriam otomatis kecil: rumah, pegas, saluran peluru; asal = poros laras */
const sungsangKecil = () => L => { L.add('rumah', `${kotak(.17, .62, .2, 0, .2, 0, .02)} | add(${kotak(.12, .3, .14, 0, .62, 0, .02)})`, SENJATA); L.add('rusuk', satukan(deret(-.02, .42, 5).map(y => kotak(.19, .02, .22, 0, y, 0))), HITAM); L.ulang('hentak', silinder(.028, .5, 0, 0, 0, 'y', 12), [[-.11, .1, .08], [.11, .1, .08]], KROM); L.add('saluran', pipa(lengkung([[.08, .25, .04], [.24, .28, .02], [.3, .3, -.2], [.28, .32, -.5]], 3), .05), ABU); L.add('saluran_kiri', pipa(lengkung([[-.08, .25, -.04], [-.2, .3, -.1], [-.24, .34, -.5]], 3), .045), ABU); L.ulang('saluran_ruas', bubut([[.05, -.012], [.062, -.012], [.062, .012], [.05, .012], [.05, -.012]], 12), [[.29, .305, -.28], [.285, .315, -.4], [-.225, .33, -.34], [-.235, .335, -.44]], HITAM); };
/** perlengkapan sopir: kursi, kendali, pedal, panel, periskop */
const sopir = (K, { x, y, lt, h = .12, setir = 'tuas', maju = .56, panel, pz, tb = .06, jok = null }) => { if (jok) { K.add('sopir_kursi', `${kotak(.42, .4, .05, x, y, jok - .022, .02)} | add(${kotak(.4, .05, .34, 0, 0, .17, .02)} | rot(-14,0,0) | move${P(x, y + .19, jok)})`, KULIT); } else K.taruh('sopir_kursi', [x, y, lt + h], 0, kursi({ h, tb, rz: -.03 })); if (setir === 'tuas') K.taruh('sopir_tuas', [x, y - maju, lt], 0, tuasKemudi(.3, .46)); else K.taruh('sopir_setir', [x, y - maju, lt + .5], 0, kemudi(.17, -55, .36)); K.taruh('sopir_pedal', [x, y - maju - .22, lt], 0, pedal(3, .13)); K.taruh('sopir_gigi', [x + (panel?.[0] ?? 1) * .3, y - .15, lt], 0, tuas(.36)); if (panel) K.taruh('sopir_panel', [x + panel[1], panel[2], panel[3]], 0, papanJarum(.46, .2, [[-.14, .02, .06, -40], [0, .02, .06, 25], [.14, .02, .06, 70]], { sakelar: [[-.12, -.07], [-.06, -.07], [0, -.07]], lampu: [[.07, -.07], [.13, -.07]] })); if (pz) K.taruh('r_bukaa_sopir_periskop', [x, pz[0], pz[1]], 0, periskop(), .72); };

/** palung di pelat dasar untuk jok sopir tank rendah (badan luar punya cekungan yang sama; lihat sumurSopir) */
const palung = (x, y, jok) => prismaZ(rrect(.235, .4, .09, .09, 4).map(([p, q]) => [p + x, q + y - .14]), jok - .1, jok + .4);

/** daftar satu isi: titik = {duduk, berdiri, kamera} koordinat ENGINE (dipakai juga oleh berkas luar) */
const D = (kunci, warna, titik, fn) => {
  ISI_TITIK[kunci] = titik; DATA[`${kunci}-dalam`] = { nama: `Isi ${kunci.replace(/-/g, ' ')}`, kelompok: 'Isi kendaraan', halus: 24, kotor: .4, poros: {}, anak: {}, gerak: {}, titik };
  ASET[`${kunci}-dalam`] = () => { const K = new Tank(kunci, warna); fn(K, RUANG[kunci]);
    if (process.env.UJI) [...titik.duduk.map(t => [t, 1]), ...(titik.berdiri || []).map(t => [t, 0])].forEach(([[x, y, z], d]) => { const a = d ? y + 1.2 : y + 1.75, W = CAT('#c84a3a'); K.add('uji', bola(.23, .28, .25, x, -z, a - .25), CAT('#e8b48a')); K.add('uji', d ? bola(.27, .16, .32, x, -z, y + .36) : bola(.27, .17, .5, x, -z, y + .8), W); if (!d) K.add('uji', kotak(.26, .2, .6, x, -z, y + .3), W); });
    return K.baris; };
};

/* ---------- 1. ISI TANK PIPIH GURUN ----------
   Awak 4: sopir setengah rebah di tengah depan, penembak & komandan bertumpuk di kanan, pengisi duduk di kiri; peluru besar di buntut menara di balik pintu geser (part pintuamol/r). */
Object.assign(RUANG['tank-pipih-gurun-20'], { porosIsi: { pintuamol: [0, 1.62, .35], pintuamor: [0, 1.62, .35] }, anakIsi: { pintuamol: 'menara', pintuamor: 'menara' }, gerakIsi: { pintuamol: ['px', 0, .62], pintuamor: ['px', -.62, 0] } });
D('tank-pipih-gurun-20', ['#b7a47d', '#a1906c'], {
  duduk: [[.5, .9, .82, 0, 'penembak'], [.52, 1.08, .1, 0, 'komandan'], [-.6, 1.0, -.1, 40, 'pengisi']], berdiri: [[-.48, 1.34, -.15, 0, 'pengisi (palka terbuka)']],
  kamera: [[-.85, 2.1, -.42, .35, 1.6, .9], [-.78, 2.12, .35, -.25, 1.98, -1.0]],
}, (K, R) => {
  const LT = .545, yc = -.35, KR = .66; pelapis(K, 'lapis', d => R.lambung(d), [...R.lubang, kotak(5, 5, 4, 0, 3.92, 1), palung(0, -2.35, .4935), silinder(.262, .8, 0, -2.35, 1.4, 'z', 24)], { bukaa: bukaan(R.zAtap, R.zs) }, KREM); pelapis(K, 'lapis', d => R.menara(d), [...R.lubangM, ...R.pintu, kotak(4, 6, 1, 0, 0, 1.25), silinder(.29, 1, -.48, .1, 2.3, 'z', 20), silinder(.29, 1, .5, .15, 2.3, 'z', 20)], { bukam: KIRI_X() }, KREM, 'r_menara_'); pelapis(K, 'lapis_amunisi', d => R.amunisi(d), R.pintu, { bukam: KIRI_X() }, CAT('#8d9086', .6, .2), 'r_menara_');
  K.add('lantai', `${kotak(2.0, 4.6, .025, 0, -1.0, LT)} | cut(${palung(0, -2.35, .4935)})`, ABU);
  sopir(K, { x: 0, y: -2.35, lt: LT, jok: .4935, setir: 'kemudi', maju: .62, panel: [1, .0, -2.98, 1.14], pz: [-2.62, 1.36] }); DUA.forEach(([s, q]) => K.taruh('tangki_depan_' + q, [s * .74, -2.2, LT + .02], 0, kotakPita(.52, 1.1, .66))); K.taruh('sopir_layar', [.36, -2.62, 1.12], -14, layar(.26, .2)); K.taruh('pemadam_a', [-.38, -1.55, LT], 0, pemadam());
  // sponson: baterai, kotak alat, ransel, radio cadangan
  K.taruh('radio_sponson', [1.36, -1.3, 1.215], 90, radio({ dua: false })); K.taruh('alat', [-1.35, -1.3, 1.215], 90, kotakAlat()); [-.6, -.2, .2, .6].forEach((y, i) => K.taruh('peti_' + i, [1.36, y, 1.215], 0, petiPeluru(i === 1))); [-.55, .1].forEach((y, i) => K.taruh('ransel_' + i, [-1.34, y, 1.215], 90, ransel(false))); K.ulang('baterai', `${kotak(.3, .24, .22, 0, 0, .11, .015)} | add(${silinder(.02, .03, -.09, 0, .23, 'z', 8)}) | add(${silinder(.02, .03, .09, 0, .23, 'z', 8)})`, [[-1.34, .72, 1.215], [-1.34, 1.02, 1.215], [1.34, 1.0, 1.215]], HITAM);
  // dinding api + turbin + saringan udara
  K.taruh('api', [0, 1.42, .54], 0, dindingApi(2.02, 1.0, { poli: [[-1.02, 0], [1.02, 0], [1.02, .67], [1.64, .67], [1.64, .87], [1.52, 1.0], [-1.52, 1.0], [-1.64, .87], [-1.64, .67], [-1.02, .67]] })); K.taruh('turbin', [0, 2.42, .56], 0, turbin(1.5)); DUA.forEach(([s, q]) => K.taruh('saringan_' + q, [s * 1.3, 2.4, 1.215], 0, kotakPita(.6, 1.2, .34))); K.add('saluran_udara', satukan(DUA.map(([s]) => pipa(lengkung([[s * 1.05, 2.1, 1.4], [s * .7, 1.95, 1.35], [s * .28, 1.85, 1.1]], 3), .09))), HITAM); K.add('corong_buang', `${loftZ([[1.05, rrect(.4, .1, .03, .03, 2).map(([a, b]) => [a, b + 3.66])], [1.6, rrect(.9, .12, .03, .03, 2).map(([a, b]) => [a, b + 3.66])]])}`, BAJA_TUA);
  // menara
  K.taruh('r_menara_keranjang', [0, yc, KR], 0, keranjang(.95, 1.62 - KR)); K.taruh('r_laras_meriam', [0, yc - 1.0, 1.98], 0, sungsang(.92, 1)); K.taruh('r_menara_kursi_penembak', [.5, -.82, .9], 0, kursi({ h: .9 - KR, w: .4, d: .36, sandar: .28 })); K.taruh('r_menara_kursi_komandan', [.52, -.1, 1.08], 0, kursi({ h: 1.08 - KR, w: .4, d: .36, sandar: .34 })); K.taruh('r_menara_kursi_pengisi', [-.6, .1, 1.0], -40, kursi({ h: 1.0 - KR, w: .36, d: .34, sandar: 0 }));
  K.taruh('r_menara_bidik', [.5, -1.24, 1.86], 0, bidikDalam(.4)); K.taruh('r_menara_gagang', [.5, -1.18, 1.44], 0, gagangTembak()); K.taruh('r_menara_layar_a', [.92, -.95, 1.84], -38, layar(.32, .24)); K.taruh('r_menara_layar_b', [1.08, -.45, 1.84], -78, layar(.34, .26)); K.taruh('r_menara_layar_c', [1.12, -.02, 1.86], -92, layar(.3, .24)); K.taruh('r_menara_layar_d', [.84, .52, 1.66], 180, layar(.3, .22));
  K.taruh('r_menara_radio', [-1.12, -.35, 1.78], -90, radio({ dua: true })); K.taruh('r_menara_lampu', [-.1, .1, 2.29], 0, lampuKabin()); K.add('r_menara_rel_kepala', pipa([[-.9, -.5, 2.22], [-.9, .4, 2.22]], .015), BESI); K.taruh('r_menara_pemadam', [-1.08, -.72, 1.76], -70, pemadam()); K.add('r_menara_kabel_putar', `${silinder(.13, .1, 0, yc, .6, 'z', 20)}`, HITAM);
  // peluru besar: pangkal menghadap awak, tersusun sarang lebah; dua pintu geser
  DUA.forEach(([s, q], i) => { K.taruh('r_menara_amunisi_' + q, [s * .585, 1.32, 1.76], 180, rakRebah(6, 3, .066, 1.0)); K.part('pintuamo' + q, [0, yc, 1.62], null, () => { K.add('daun', `${kotak(.72, .03, .54, s * .6, .585, 2.02, .02)}`, KREM2); K.ulang('rusuk', kotak(.03, .02, .46), [-.22, 0, .22].map(x => [s * .6 + x, .565, 2.02]), KREM2); K.add('gagang', pipa([[s * .32, .57, 1.95], [s * .32, .52, 1.95], [s * .32, .52, 2.1], [s * .32, .57, 2.1]], .013), BESI); }); }); K.add('r_menara_rel_pintu', satukan([kotak(2.1, .05, .025, 0, .59, 2.297), kotak(2.4, .05, .025, 0, .59, 1.748)]), BESI); K.add('r_menara_tombol_lutut', `${kotak(.12, .05, .16, -.98, .46, 1.9, .015)} | add(${silinder(.03, .03, -.98, .42, 1.93, 'y', 12)})`, HITAM);
  K.taruh('r_menara_peluru_siap', [-.25, -.95, KR], 0, rakTegak(2, 1, .062, .9));
});

/* ---------- 2. ISI TANK MENARA BUNDAR ----------
   Awak 3 tanpa pengisi: piringan pengisi otomatis berputar di lantai (part karusel, 22 slot: peluru di bawah, isian di atas), lift & rantai pendorong di belakang meriam (part angkat). */
Object.assign(RUANG['tank-bundar-73'], { porosIsi: { karusel: [0, .56, .5], angkat: [0, .86, -.0] }, anakIsi: { angkat: 'menara' }, gerakIsi: { karusel: ['y', -6.28, 6.28], angkat: ['py', 0, .95] } });
D('tank-bundar-73', ['#5b6440', '#4b5434'], {
  duduk: [[-.46, .86, .62, 0, 'penembak'], [.46, .9, .26, 0, 'komandan']], berdiri: [[.44, 1.4, .2, 0, 'komandan (palka terbuka)']],
  kamera: [[.42, 1.86, -.02, -.3, 1.25, 1.0], [-.36, 1.9, .02, .25, .8, .85]],
}, (K, R) => {
  const LT = .54, yc = -.5, ISIAN = CAT('#a8865a', .7, .1), PEL = CAT('#5b6048', .6, .2); pelapis(K, 'lapis', d => R.lambung(d), [...R.lubang, kotak(5, 5, 4, 0, 3.6, 1), palung(0, -1.853, .425), silinder(.262, .8, 0, -1.853, 1.3, 'z', 24)], { bukaa: bukaan(R.zAtap, R.zs) }, KREM); pelapis(K, 'lapis', d => R.menara(d), [...R.lubangM, kotak(4, 6, 1, 0, 0, 1.02), silinder(.25, 1, -.44, -.28, 2.2, 'z', 20)], { bukam: KIRI_X() }, KREM, 'r_menara_');
  K.add('lantai', `${kotak(1.94, 3.8, .02, 0, -.95, LT)} | cut(${palung(0, -1.853, .425)})`, ABU);
  K.part('karusel', [0, yc, .56], null, () => {
    K.add('piring', `${bubut([[.2, 0], [.95, 0], [.95, .015], [.3, .015], [.3, .2], [.2, .2], [.2, 0]], 36)} | move${P(0, yc, .555)}`, KREM2); K.add('bibir', `${bubut([[.93, 0], [.955, 0], [.955, .1], [.93, .1], [.93, 0]], 36)} | move${P(0, yc, .555)}`, BESI); const N = 22, put = lingkar(N, 1, (a, b, t) => [0, 0, t * 180 / Math.PI]), at = (r, z) => lingkar(N, r, (a, b) => [a, yc + b, z]);
    K.ulang('peluru', `${bubut([[0, -.29], [.045, -.29], [.06, -.24], [.06, .08], [.045, .2], [0, .33]], 12)} | rot(0,-90,0)`, at(.62, .63), PEL, put); K.ulang('isian', `${bubut([[0, -.22], [.062, -.22], [.062, .22], [0, .22]], 12)} | rot(0,90,0)`, at(.7, .735), ISIAN, put); K.ulang('pangkal', silinder(.066, .035, 0, 0, 0, 'x', 14), at(.93, .735), KUNING, put); K.ulang('sekat', kotak(.62, .012, .19, 0, 0, 0), lingkar(N, .62, (a, b) => [a, yc + b, .665], Math.PI / N), BESI, lingkar(N, 1, (a, b, t) => [0, 0, t * 180 / Math.PI], Math.PI / N));
    K.add('poros', `${silinder(.18, .26, 0, yc, .68, 'z', 22)} | add(${silinder(.24, .03, 0, yc, .8, 'z', 22)})`, ABU);
  });
  // lantai penutup setengah: bagian kanan & belakang tertutup, kiri depan terbuka supaya piringan terlihat
  K.add('r_menara_lantai', `${prismaZ([[0, 0], ...deret(-78, 128, 16).map(a => [.93 * Math.cos(a * Math.PI / 180), .93 * Math.sin(a * Math.PI / 180)])].map(([x, y]) => [x, y + yc]), .815, .835)} | cut(${kotak(.36, 1.1, .2, 0, .15, .82)})`, ABU); K.ulang('r_menara_lantai_tiang', silinder(.016, .62, 0, 0, 1.13, 'z', 10), [[.88, yc + .15, 0], [.5, yc + .75, 0], [-.5, yc + .75, 0], [.5, yc - .75, 0]], KREM2);
  K.taruh('r_laras_meriam', [0, yc - 1.03, 1.83], 0, sungsang(.82, -1)); K.taruh('r_menara_kursi_penembak', [-.46, -.62, .86], 0, kursi({ w: .38, d: .34, sandar: .28, kaki: [-.2, -.02, .56] })); K.taruh('r_menara_kursi_komandan', [.46, -.26, .9], 0, kursi({ w: .38, d: .34, sandar: .28, kaki: [.2, -.02, .52] }));
  // lift: dua rel tegak + baki berisi satu peluru; pendorong rantai di dinding belakang menara
  K.ulang('r_menara_rel_angkat', kotak(.03, .05, 1.02), DUA.map(([s]) => [s * .15, .3, 1.34]), BESI); K.part('angkat', [0, 0, .86], null, () => { K.add('baki', `${bubutY([[.075, -.46], [.09, -.46], [.09, .46], [.075, .46], [.075, -.46]], 0, 0, .95, 16)} | cut(${kotak(.4, 2, .2, 0, 0, 1.06)}) | add(${kotak(.32, .05, .05, 0, .24, .87)})`, KREM2); K.add('peluru', bubutY([[0, -.44], [.06, -.44], [.06, .1], [.045, .3], [0, .42]], 0, -.0, .955, 14), PEL); K.add('rantai', `${kotak(.03, .02, .1, .13, .28, .84)}`, BESI); });
  K.add('r_menara_pendorong', `${kotak(.2, .16, .34, .02, .36, 1.88, .03)} | add(${silinder(.12, .1, .02, .36, 1.72, 'x', 20)}) | add(${silinder(.04, .14, .02, .24, 1.83, 'y', 12)})`, ABU);
  K.taruh('r_menara_bidik', [-.46, -1.12, 1.68], 0, bidikDalam(.34)); K.taruh('r_menara_gagang', [-.46, -1.04, 1.36], 0, gagangTembak()); K.taruh('r_menara_kotak_komandan', [.72, -.72, 1.6], -35, papanJarum(.3, .22, [[-.07, .03, .05, -30], [.07, .03, .05, 40]], { sakelar: [[-.09, -.07], [-.03, -.07]], lampu: [[.04, -.07], [.09, -.07]] })); K.taruh('r_menara_radio', [.82, .02, 1.5], 100, radio({ dua: false }), .85); K.taruh('r_menara_lampu', [.05, -.35, 2.11], 0, lampuKabin(), .85); K.taruh('r_menara_putar', [-.78, -.84, 1.62], 42, rodaPutar(), .9); K.add('r_menara_panel_pengisi', `${kotak(.2, .08, .26, .64, .26, 1.7, .015, [0, 0, -30])}`, HITAM); K.ulang('r_menara_panel_pengisi_tombol', bola(.012, .012, .012), deret(0, 5, 6).map(i => [.585 + (i % 3) * .042, .205 - (i % 3) * .024, 1.64 + Math.floor(i / 3) * .08]), CAT('#c2402c'));
  // sopir di tengah depan, tangki bahan bakar & amunisi di kiri-kanannya
  sopir(K, { x: 0, y: -1.853, lt: LT, jok: .425, maju: .5, panel: [1, .0, -2.72, .98], pz: [-2.3, 1.33] }); DUA.forEach(([s, q]) => K.taruh('tangki_depan_' + q, [s * .69, -2.05, LT + .01], 0, kotakPita(.52, .8, .56))); K.taruh('jam_arah', [.36, -2.4, .95], -20, papanJarum(.16, .16, [[0, 0, .06, 20]]));
  K.taruh('rak_tangki', [0, .78, LT + .01], 0, rakTegak(11, 2, .062, .56)); K.taruh('pemadam', [.88, .55, LT], 0, pemadam()); K.taruh('kabel', [.985, -1.1, 1.2], 0, kabelDinding([[0, -.5, 0], [0, 1.6, 0]], .012));
  // ruang mesin: V12 melintang, roda gigi akhir, radiator, tangki belakang
  K.taruh('api', [0, 1.06, .535], 0, dindingApi(1.96, .84)); K.taruh('mesin', [-.05, 1.82, .545], 90, mesinV({ L: 1.35, w: .82, h: .74 })); K.add('gigi_akhir', satukan(DUA.map(([s]) => `${silinder(.26, .26, s * .82, 2.7, .84, 'x', 22)} | add(${silinder(.12, .34, s * .66, 2.7, .84, 'x', 16)})`)), ABU); K.add('poros_akhir', silinder(.07, 1.3, 0, 2.7, .84, 'x', 14), BESI); K.add('radiator', `${kotak(1.6, .7, .1, 0, 2.55, 1.24, .02)}`, HITAM); K.ulang('radiator_sirip', kotak(.012, .66, .014), deret(-.76, .76, 22).map(x => [x, 2.55, 1.294]), BESI); K.add('kipas', `${silinder(.24, .14, .55, 2.98, .92, 'y', 24)}`, BAJA_TUA);
});

/* ---------- 3. ISI TANK PELAT MIRING 1943 ----------
   Awak 5: sopir kiri & operator radio kanan dengan persneling di antaranya, penembak-komandan di kiri menara, pengisi berdiri di kanan; peluru rebah di sponson, mesin V12 di belakang. */
D('tank-sedang-miring-43', ['#b19a66', '#99855a'], {
  duduk: [[-.52, .68, 1.46, 0, 'sopir'], [.52, .68, 1.46, 0, 'operator radio'], [-.42, 1.3, .62, 0, 'penembak'], [-.36, 1.42, .0, 0, 'komandan']], berdiri: [[.42, .77, .3, 0, 'pengisi']],
  kamera: [[.5, 2.4, -.3, -.2, 1.9, 1.0], [.15, 1.62, .35, -.1, 1.2, 2.2]],
}, (K, R) => {
  const LT = .61, yc = -.38, KR = .77; pelapis(K, 'lapis', d => R.lambung(d), [...R.lubang, kotak(5, 5, 4, 0, 3.5, 1), ...DUA.map(([s]) => prismaZ(rrect(.27, .22, .06, .06, 3).map(([x, y]) => [x + s * .62, y - 1.55]), 1.6, 2.1))], { bukaa: bukaan(R.zAtap, R.zs) }, KREM); pelapis(K, 'lapis', d => R.menara(d), [...R.lubangM, kotak(4, 6, 1, 0, 0, 1.48)], { bukam: KIRI_X() }, KREM, 'r_menara_');
  K.add('lantai', kotak(1.8, 3.4, .025, 0, -.78, LT - .003), ABU); K.taruh('gigi', [0, -2.05, LT], 0, persneling(.5, .84, .5)); K.add('poros_gerak', `${silinder(.05, 2.5, 0, -.35, .69, 'y', 14)} | add(${silinder(.08, .1, 0, -1.55, .69, 'y', 14)})`, BESI); K.add('gigi_samping', satukan(DUA.map(([s]) => `${silinder(.2, .3, s * .72, -2.6, .92, 'x', 20)} | add(${silinder(.07, .9, s * .4, -2.6, .92, 'x', 14)})`)), ABU); K.ulang('batang_puntir', silinder(.025, 1.8, 0, 0, 0, 'x', 8), deret(-1.2, .7, 5).map(y => [0, y, .635]), BESI);
  sopir(K, { x: -.52, y: -1.46, lt: LT, h: .07, maju: .52, panel: [1, .0, -2.34, 1.16], pz: [-1.78, 1.83] }); K.taruh('operator_kursi', [.52, -1.46, LT + .07], 0, kursi({ h: .07, tb: .06, rz: -.03 })); K.taruh('radio', [.0, -1.62, 1.14], 0, radio({ dua: true }), .95); K.taruh('r_bukaa_operator_periskop', [.62, -1.8, 1.82], 0, periskop(), .72);
  K.add('mg_dalam', `${kotak(.08, .34, .11, .62, -1.98, 1.56, .012)} | add(${pipa([[.62, -1.84, 1.52], [.62, -1.8, 1.44]], .016)}) | add(${kotak(.11, .18, .13, .74, -1.96, 1.5, .01)})`, SENJATA); K.taruh('peti_mg', [.78, -1.0, LT + .01], 0, petiPeluru(true)); K.taruh('peti_mg_b', [.6, -1.0, LT + .01], 0, petiPeluru());
  // sponson: rak peluru rebah berlapis, kotak alat, ransel
  DUA.forEach(([s, q]) => { K.taruh('rak_a_' + q, [s * 1.2, -.62, 1.195], 0, rakRebah(4, 3, .047, .86)); K.taruh('rak_b_' + q, [s * 1.2, .38, 1.195], 0, rakRebah(4, 3, .047, .86)); K.taruh('rak_tegak_' + q, [s * .74, .74, LT + .01], 0, rakTegak(3, 2, .047, .84)); }); K.taruh('alat', [-1.2, -1.32, 1.195], 90, kotakAlat()); K.taruh('ransel', [1.22, -1.35, 1.195], 90, ransel(true)); K.taruh('pemadam', [-.86, -.95, LT], 90, pemadam());
  // mesin, radiator, kipas, tangki
  K.taruh('api', [0, 1.02, .605], 0, dindingApi(1.84, 1.24, { poli: [[-.925, 0], [.925, 0], [.925, .58], [1.5, .58], [1.52, .62], [1.17, 1.235], [-1.17, 1.235], [-1.52, .62], [-1.5, .58], [-.925, .58]] })); K.taruh('mesin', [0, 1.85, .625], 0, mesinV({ L: 1.32, w: .9, h: .92 })); DUA.forEach(([s, q]) => { K.add('radiator' + q, `${kotak(.1, 1.0, .5, s * 1.06, 2.15, 1.48, .02)} | add(${kotak(.14, 1.04, .05, s * 1.06, 2.15, 1.74, .015)})`, HITAM); K.ulang('radiator_sirip' + q, kotak(.012, .02, .46), deret(1.72, 2.58, 14).map(y => [s * 1.005, y, 1.47]), BESI); K.add('kipas_rumah' + q, bubut([[.2, -.12], [.28, -.12], [.28, .12], [.2, .12], [.2, -.12]], 24) + ` | move${P(s * .72, 2.15, 1.68)}`, BAJA_TUA); K.ulang('kipas_daun' + q, `${kotak(.19, .07, .01, .1, 0, 0)} | rot(25,0,0)`, Array(6).fill([s * .72, 2.15, 1.68]), BESI, deret(0, 300, 6).map(a => [0, 0, a])); }); K.taruh('tangki_belakang', [0, 2.86, .72], 0, kotakPita(1.4, .36, .8));
  // menara
  K.taruh('r_menara_keranjang', [0, yc, KR], 0, keranjang(.78, 1.93 - KR)); K.taruh('r_laras_meriam', [0, yc - .8, 2.28], 0, sungsang(.8, -1)); K.taruh('r_menara_kursi_penembak', [-.42, -.62, 1.3], 0, kursi({ h: 1.3 - KR, w: .36, d: .34, sandar: .26 })); K.taruh('r_menara_kursi_komandan', [-.36, .0, 1.42], 0, kursi({ h: 1.42 - KR, w: .36, d: .32, sandar: .3 })); K.taruh('r_menara_kursi_pengisi', [.52, .2, 1.16], 0, kursi({ h: 1.16 - KR, w: .3, d: .28, sandar: 0 })); K.taruh('r_menara_putar', [-.56, -1.0, 1.8], 12, rodaPutar()); K.add('r_menara_mesin_putar', `${kotak(.34, .3, .24, 0, -.95, KR + .14, .04)} | add(${silinder(.05, .5, .1, -.95, KR + .4, 'z', 12)})`, ABU);
  K.taruh('r_menara_lampu', [.2, -.1, 2.55], 0, lampuKabin(), .9); K.taruh('r_menara_rak', [.52, -.86, KR], 20, rakTegak(3, 1, .047, .84)); K.taruh('r_menara_periskop', [.38, -.58, 2.555], 0, periskop(), .75); K.add('r_menara_kantong', `${kotak(.26, .1, .22, .72, .42, 2.16, .04, [0, 0, -14])}`, KANVAS); K.add('r_menara_tangki_udara', silinder(.06, .5, -.2, .66, 2.12, 'x', 16), ABU);
});

/* ---------- 4. ISI PENGANGKUT KOTAK ----------
   Sopir kiri depan, mesin kanan depan di balik sekat, komandan berdiri di tengah, delapan prajurit berhadapan di dua bangku lipat. Atap asli hanya 1,2 m dari lantai: dudukan dibuat rendah. */
D('pengangkut-kotak-64', ['#5c6442', '#4d5437'], {
  duduk: [[-.62, .56, 1.0, 0, 'sopir'], ...[.62, 1.2, 1.78].map(y => [-.6, .62, -y, 90, 'prajurit']), ...[.62, 1.2, 1.78].map(y => [.6, .62, -y, -90, 'prajurit'])], berdiri: [[0, .93, -.06, 0, 'komandan (palka)'], [0, .81, -1.15, 180, 'prajurit (palka belakang)']],
  kamera: [[0, 1.5, -2.9, 0, 1.05, 1.0], [.35, 1.6, .15, -.3, 1.0, -2.2]],
}, (K, R) => {
  const LT = .48, YS = [.62, 1.2, 1.78]; pelapis(K, 'lapis', d => R.lambung(d), R.lubang, { bukaa: bukaan(R.zAtap, R.zs) }, CAT('#a9b39a', .75, .05)); K.add('lantai', kotak(1.66, 3.6, .025, 0, .3, LT + .002), ABU); K.ulang('lantai_alur', kotak(.12, .025, .01), deret(-.1, 2.0, 8).flatMap(y => [-.3, 0, .3].map(x => [x, y, LT + .017])), BESI);
  // sekat mesin (kanan depan) + mesin V
  K.add('sekat', `${kotak(.03, 1.55, 1.26, -.12, -1.0, 1.13)} | add(${kotak(1.28, .03, .68, .53, -.23, 1.43)}) | add(${kotak(.95, .03, .6, .36, -.23, .79)})`, KREM2); K.add('sekat_pintu', `${kotak(.62, .03, .5, .5, -.205, 1.38, .02)} | add(${pipa([[.28, -.19, 1.32], [.28, -.15, 1.32], [.28, -.15, 1.44], [.28, -.19, 1.44]], .012)})`, ABU); K.add('sekat_kisi', satukan(deret(1.22, 1.54, 6).map(z => kotak(.5, .035, .018, .5, -.19, z))), HITAM);
  K.taruh('mesin', [.38, -1.05, LT + .02], 0, mesinV({ L: .95, w: .66, h: .78 })); K.add('persneling_depan', `${kotak(1.5, .3, .32, 0, -1.92, .74, .04)} | add(${silinder(.12, 1.66, 0, -1.92, .76, 'x', 18)})`, ABU); K.add('radiator', `${kotak(.6, .5, .1, .72, -.9, 1.7, .02)}`, HITAM); K.taruh('api_pemadam', [-.2, -.42, LT + .02], 90, pemadam());
  sopir(K, { x: -.62, y: -.98, lt: LT, h: .08, maju: .46, panel: [1, .0, -1.68, 1.36], pz: [-1.42, 1.77] });
  // bangku lipat berhadapan
  K.taruh('bangku_kiri', [-.59, 0, .62], 0, bangku(YS, { h: .13, sandar: .4, d: .36 })); K.taruh('bangku_kanan', [.59, 0, .62], 180, bangku(YS.map(y => -y), { h: .13, sandar: .4, d: .36 }));
  K.add('panggung_komandan', `${kotak(.44, .44, .03, 0, .1, .912, .01)} | add(${silinder(.05, .42, 0, .1, .7, 'z', 14)}) | add(${bubut([[0, 0], [.16, 0], [.16, .02], [0, .02]], 18)} | move(0,0.1,0.495))`, BESI);
  // sponson: peti peluru, ransel, radio, senapan di klem, kotak medis, botol
  K.taruh('radio', [-1.02, .02, 1.105], -90, radio({ dua: true }), .9); [.5, .72].forEach((y, i) => K.taruh('peti_kanan' + i, [1.04, y - .4, 1.105], 0, petiPeluru(i === 1))); [.85, 1.35, 1.9].forEach((y, i) => { K.taruh('ransel_kiri' + i, [-1.03, y, 1.105], 90, ransel(i === 1)); K.taruh('ransel_kanan' + i, [1.03, y, 1.105], -90, ransel(i !== 1)); });
  DUA.forEach(([s]) => K.ulang(s < 0 ? 'r_bukaa_senapan' : 'senapan', satukan([kotak(.035, .5, .06, 0, 0, 0, .01), silinder(.012, .46, 0, -.44, .01, 'y', 8), kotak(.03, .05, .14, 0, .04, -.08, .006), kotak(.034, .24, .1, 0, .34, -.02, .015)]), [.85, 1.75].map(y => [s * 1.155, y, 1.62]), SENJATA)); K.add('r_bukaa_lampu', satukan([kotak(.22, .08, .05, 0, .82 - .35, 1.76, .01), kotak(.22, .08, .05, 0, 1.95, 1.76, .01)]), KREM); K.add('r_bukaa_pegangan', satukan(DUA.map(([s]) => pipa([[s * .58, .55, 1.78], [s * .58, .58, 1.71], [s * .58, 2.1, 1.71], [s * .58, 2.13, 1.78]], .013))), BESI); K.taruh('kabel', [1.185, 0, 1.5], 0, kabelDinding([[0, -.2, 0], [0, 2.2, 0]], .012)); K.taruh('alat', [.55, 2.12, LT + .015], 90, kotakAlat()); K.add('tangki', `${kotak(.3, .7, .56, -1.0, -.7, 1.4, .05)}`, ABU);
});

/* ---------- 5. ISI KENDARAAN TEMPUR GURUN ----------
   Ruang pasukan dengan rampa terbuka: tiga orang per sisi berhadapan, rak rudal & peti peluru di sponson; menara dua orang bersisian dengan sungsang 25 mm di tengah; sopir kiri depan, mesin kanan depan. */
D('kendaraan-tempur-gurun-88', ['#b7a47d', '#a1906c'], {
  duduk: [[-.6, .74, 1.42, 0, 'sopir'], [-.2, 1.4, .1, 0, 'penembak'], [.56, 1.4, .1, 0, 'komandan'], ...[1.2, 1.85, 2.5].map(y => [-.7, .78, -y, 90, 'prajurit']), ...[1.2, 1.85, 2.5].map(y => [.7, .78, -y, -90, 'prajurit'])], berdiri: [[0, .8, -1.95, 180, 'prajurit (palka belakang)']],
  kamera: [[0, 1.75, -4.0, 0, 1.2, .5], [.45, 1.8, -.75, -.3, 1.1, -3.0], [.18, 2.5, -.3, .18, 1.95, 1.0]],
}, (K, R) => {
  const LT = .49, YS = [1.2, 1.85, 2.5], X = .18, yc = -.15, KR = .98; pelapis(K, 'lapis', d => R.lambung(d), [...R.lubang, prismaZ(rrect(.25, .21, .06, .06, 3).map(([x, y]) => [x - .62, y - 1.98]), 1.4, 2.2)], { bukaa: bukaan(R.zAtap, R.zs) }, KREM); pelapis(K, 'lapis', d => R.menara(d), [...R.lubangM, kotak(5, 6, 1, 0, 0, 1.62), ...DUA.map(([s]) => silinder(.27, 1, X + s * .36, .1, 2.7, 'z', 20))], { bukam: KIRI_X(X) }, KREM, 'r_menara_');
  K.add('lantai', kotak(1.84, 5.1, .025, 0, .2, LT + .002), ABU); K.ulang('lantai_alur', kotak(.12, .025, .01), deret(.85, 2.7, 8).flatMap(y => [-.3, 0, .3].map(x => [x, y, LT + .017])), BESI);
  // mesin kanan depan di balik sekat
  K.add('sekat', `${kotak(.03, 1.1, 1.36, -.02, -1.62, 1.19)} | add(${kotak(1.44, .03, .76, .72, -1.08, 1.59)}) | add(${kotak(.92, .03, .7, .46, -1.08, .85)})`, KREM2); K.add('sekat_kisi', satukan(deret(1.35, 1.75, 6).map(z => kotak(.6, .04, .02, .7, -1.06, z))), HITAM); K.taruh('mesin', [.46, -1.72, LT + .02], 0, mesinV({ L: .98, w: .72, h: .82 })); K.add('persneling_depan', `${kotak(1.6, .34, .36, 0, -2.5, .84, .04)} | add(${silinder(.13, 1.8, 0, -2.5, .86, 'x', 18)})`, ABU); K.taruh('saringan', [1.18, -1.5, 1.2], 0, kotakPita(.4, .6, .4));
  sopir(K, { x: -.6, y: -1.42, lt: LT, h: .25, setir: 'kemudi', maju: .58, panel: [1, .0, -2.28, 1.3], pz: [-1.74, 1.85] }); K.taruh('pemadam_sopir', [-.88, -.95, LT], 90, pemadam());
  // menara
  K.taruh('r_menara_keranjang', [X, yc, KR], 0, keranjang(.76, 2.05 - KR)); K.taruh('r_laras_meriam', [X, yc - .67, 2.393], 0, sungsangKecil()); DUA.forEach(([s], i) => { K.taruh(i ? 'r_menara_kursi_komandan' : 'r_menara_kursi_penembak', [X + s * .38, -.1, 1.4], 0, kursi({ h: 1.4 - KR, w: .34, d: .36, sandar: .32 })); K.taruh(i ? 'r_menara_layar_kom' : 'r_menara_layar_pen', [X + s * .46, -.72, 1.98], s * -8, layar(.28, .2)); K.taruh(i ? 'r_menara_gagang_kom' : 'r_menara_gagang_pen', [X + s * .4, -.62, 1.72], 0, gagangTembak(), .8); }); K.taruh('r_menara_bidik', [X - .36, -.62, 2.3], 0, bidikDalam(.3), .85); K.taruh('r_menara_radio', [X, .56, 2.2], 180, radio({ dua: false }), .8); K.taruh('r_menara_lampu', [X, .15, 2.645], 0, lampuKabin(), .8);
  K.ulang('r_menara_kotak_peluru', `${kotak(.2, .44, .42, 0, 0, .21, .015)} | add(${kotak(.215, .455, .03, 0, 0, .4, .008)})`, [[X + .28, .3, KR + .01], [X - .24, .3, KR + .01]], CAT('#565d42'));
  // ruang pasukan
  K.taruh('bangku_kiri', [-.68, 0, .78], 0, bangku(YS, { h: .27, sandar: .42, jarak: .64 })); K.taruh('bangku_kanan', [.68, 0, .78], 180, bangku(YS.map(y => -y), { h: .27, sandar: .42, jarak: .64 }));
  K.add('rak_rudal', `${kotak(.4, 1.5, .02, 1.2, 1.45, 1.215)} | add(${kotak(.4, .03, .5, 1.2, .78, 1.45)}) | add(${kotak(.4, .03, .5, 1.2, 2.1, 1.45)})`, BESI); K.ulang('rudal', `${bubutY([[0, 0], [.075, 0], [.075, .04], [.068, .05], [.068, 1.16], [.075, 1.17], [.075, 1.21], [0, 1.21]], 0, .6, 0, 16)}`, [[1.1, 1.45, 1.31], [1.27, 1.45, 1.31], [1.1, 1.45, 1.47], [1.27, 1.45, 1.47]], CAT('#6d6b4c')); [2.3, 2.62].forEach((y, i) => K.taruh('ransel_kanan' + i, [1.2, y, 1.205], -90, ransel(i > 0)));
  [.4, .62, .84, 1.06].forEach((y, i) => K.taruh('peti_kiri' + i, [-1.18, y, 1.205], 0, petiPeluru(i === 2))); [1.45, 1.95, 2.45].forEach((y, i) => K.taruh('ransel_kiri' + i, [-1.2, y, 1.205], 90, ransel(i !== 1))); K.taruh('alat', [-1.2, -.3, 1.205], 90, kotakAlat()); K.taruh('radio_pasukan', [-1.22, .06, 1.205], -90, radio({ dua: false }));
  K.ulang('senapan', satukan([kotak(.035, .5, .06, 0, 0, 0, .01), silinder(.012, .46, 0, -.44, .01, 'y', 8), kotak(.03, .05, .14, 0, .04, -.08, .006), kotak(.034, .24, .1, 0, .34, -.02, .015)]), [[1.38, 1.3, 1.8], [1.38, 2.5, 1.8]], SENJATA); K.add('r_bukaa_lampu', satukan([kotak(.22, .08, .05, 0, .95, 1.965, .01), kotak(.22, .08, .05, 0, 2.7, 1.965, .01)]), KREM); K.add('r_bukaa_pegangan', satukan(DUA.map(([s]) => pipa([[s * .7, .95, 1.98], [s * .7, .98, 1.9], [s * .7, 2.75, 1.9], [s * .7, 2.78, 1.98]], .013))), BESI); K.taruh('kabel', [1.42, 0, 1.62], 0, kabelDinding([[0, .7, 0], [0, 3.0, 0]], .012)); K.taruh('pemadam_belakang', [.86, 2.98, LT], 90, pemadam());
});
export { bukaan };
if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-tank-6.mjs', ASET);
