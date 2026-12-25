// Kit alutsista: pesawat baling-baling buatan China (latih dan angkut sayap ganda). Alat keluarga & kontrak part: kit-alut-baling.mjs.
// Pakai: node tools/forma/kit-alut-baling-7.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci> → node tools/forma/kit-alut-baling.mjs --padat <kunci…>
import { Bentuk, kulitBadan, sayapUtama, stabilo, siripTegak, ujungBulat, kokpit, kanopi, cowling, kipas, kakiUtama, rodaEkor, rongga, jendelaTembus, antenaKawat, pitot, lampuSayap, sumurRoda, tiangLicin, kawat, diSayap, daftar, DALAM, LOGAM, GELAP, KNALPOT, badan, kotak, pipa, prismaZ, deret, DUA, CAT, BESI, KANVAS, tulis } from './kit-alut-baling.mjs';
const ASET = {};
export const DATA = {};
const buat = daftar(ASET, DATA), ANG = 'Angkut, glider, dan amfibi', RINGAN = 'Pengintai ringan dan latih';

/* ---------- LATIH DASAR RODA HIDUNG 1960 ---------- CJ-6A. P 8,46 × L 10,22 × T 3,25. Ciri: roda hidung (bukan roda ekor), penutup mesin bundar berkisi, kanopi rumah kaca dua kursi, sayap tengah datar lalu bagian luar mendongak, sirip tegak bersudut dengan lidah panjang. */
buat('latih-roda-hidung-60', { nama: 'Pesawat latih dasar beroda hidung 1960', kelompok: RINGAN, acuan: 'Nanchang CJ-6A (Chujiao-6)', tahun: 1960, ukuran: [10.22, 8.46, 3.25] }, K => {
  const Z = 1.72, A = CAT('#5f6f52', .72), P = CAT('#a9b4b2', .72), M1 = CAT('#c9a23a', .65), G = CAT('#3f4a38', .75);
  const B = new Bentuk([[-1.62, .5, .52, .54, Z], [-1.0, .52, .56, .6, Z, 2.2], [-.3, .5, .56, .64, Z, 2.5], [1.6, .46, .54, .58, Z, 2.5], [3.0, .3, .42, .36, Z + .08, 2.3], [4.6, .13, .24, .18, Z + .2], [5.35, .04, .1, .08, Z + .27]], { seg: 26 });
  kokpit(K, B, { y: -.02, w: .36, z: Z - .02, depan: .7, belakang: .34, lantai: .38, peran: 'siswa' }); kokpit(K, B, { y: 1.35, w: .35, z: Z - .02, depan: .58, belakang: .36, lantai: .38, peran: 'instruktur' });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .45 }, panel: [-1.0, -.7, 2.2, 3.7], garis: [[18, -.7, 3.4], [-22, -.7, 3.4]] });
  // penutup mesin: bibir membulat, muka mesin tertutup kisi (ciri khas), dua pipa buang di perut
  cowling(K, 'mesin', 0, -2.45, Z, .57, .86, { mulut: .43, ekor: .55, bahan: A, bibir: M1, n: 9, baris: 1 }); K.ulang('kisi_mesin', kotak(.05, .015, .24, 0, -2.4, .29, .004), deret(0, 340, 18).map(() => [0, 0, Z]), GELAP, deret(0, 340, 18).map(a => [0, a, 0]));
  K.ulang('gas', pipa([[0, -1.75, -.44], [.04, -1.5, -.62], [.04, -1.3, -.66]], .055), [[.2, 0, Z], [-.24, 0, Z]], KNALPOT);
  kanopi(K, B, { st: [[-.98, .3, Z + .53, 2.6], [-.55, .4, Z + 1.02, 3], [.2, .43, Z + 1.13, 2.8], [1.6, .42, Z + 1.14, 2.8], [2.25, .34, Z + .94, 2.4], [2.8, .16, Z + .54]], bingkai: [-.55, .1, .72, 1.35, 1.95], rel: [[90, -.98, -.55], 46], ruas: [{ sampai: -.52 }, { sampai: .68, part: 'kanopi' }, { sampai: 2.8 }], geser: ['pz', 0, -.62], warna: A });
  const S = [[.3, -.98, 2.2, Z - .5, .15, .02, 0], [1.75, -.95, 2.12, Z - .5, .15, .02, 0], ...ujungBulat([[1.9, -.94, 2.1, Z - .485, .15, .02, 0], [4.8, -.52, 1.32, Z - .14, .11, .015, 0]], .31, .4, 4)];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, ail: [2.95, 4.7, .76], flap: [.5, 1.7, .8] });
  DUA.forEach(([s, n]) => { K.add('sambung_' + n, kotak(.025, 2.0, .02, s * 1.82, .06, Z - .33), G); kakiUtama(K, 'f' + n, { x: s * 1.42, y: .42, R: .25, W: .16, ya: .45, za: Z - .52, sisi: s, r: .05, pintu: [.3, .45, 1.05], pintuBahan: P }); });
  sumurRoda(K, S, .72, .42, .28); kakiUtama(K, 'd', { x: 0, y: -1.62, R: .2, W: .13, ya: -1.5, za: Z - .5, garpu: true, r: .045 }); K.add('sumur_depan', kotak(.26, .8, .03, 0, -1.02, Z - .605, .01), GELAP);
  stabilo(K, ujungBulat([[.06, 4.0, 1.25, Z + .3, .09, 0, 0], [1.75, 4.3, .92, Z + .3, .07, 0, 0]], .22, .45, 4), { atas: A, bawah: P, elev: [.2, 1.7, [4.72, 4.72]] });
  siripTegak(K, 'sirip', [[Z + .14, 3.1, 2.55], [Z + .42, 3.75, 1.92], [Z + .8, 4.2, 1.42], [Z + 1.35, 4.5, 1.02], [Z + 1.53, 4.66, .74]], { bahan: A, kemudi: { z0: Z + .16, z1: Z + 1.5, u: [5.02, 5.05] } });
  kipas(K, 'baling', 0, -2.62, Z, 1.2, 2, { lebar: .24, spinner: [.14, .28], bahan: LOGAM, catSpinner: M1 });
  lampuSayap(K, 5.05, .1, Z - .11); pitot(K, -4.3, -.62, Z - .24, .4); antenaKawat(K, [0, 2.95, Z + .46], [0, 4.7, Z + 1.5], .42);
});

/* ---------- ANGKUT SAYAP GANDA 1957 ---------- Y-5 (An-2 buatan China). P 12,4 × L 18,18 × T 4,1 (ekor di tanah). Ciri: pesawat angkut bersayap GANDA bermesin tunggal, sayap atas jauh lebih lebar, satu tiang berbentuk I per sisi, kaca kokpit menggembung ke samping, empat jendela bundar, pintu besar di kiri, roda tetap. Kabin berisi bangku lipat 10 penerjun. */
buat('angkut-sayap-ganda-57', { nama: 'Pesawat angkut sayap ganda 1957', kelompok: ANG, acuan: 'Shijiazhuang Y-5 (An-2 Colt)', tahun: 1957, ukuran: [18.18, 12.4, 4.1], buka: ['bukaa'] }, K => {
  const Z = 2.15, A = CAT('#66735a', .8), P = CAT('#9fb0b0', .78), G = CAT('#454f3f', .78), zl = Z - .9, y0 = -.62, y1 = 3.75, yp = 2.75;
  const B = new Bentuk([[-2.62, .6, .62, .62, Z], [-2.0, .72, .8, .84, Z, 2.4], [-1.3, .88, 1.0, 1.02, Z, 3], [-.6, .93, 1.06, 1.06, Z, 4], [3.5, .9, 1.04, 1.02, Z, 4], [4.7, .68, .86, .68, Z + .08, 3.4], [6.6, .34, .5, .26, Z + .3, 2.6], [8.0, .1, .22, .12, Z + .42]], { seg: 28 });
  for (const s of [-1, 1]) kokpit(K, B, { y: -1.0, w: .74, z: Z + .12, depan: .72, belakang: .36, lantai: .44, dx: s * .38, tongkat: 'setir', lubang: s < 0, pintu: .6, panel: s < 0, peran: s > 0 ? 'pilot' : 'kopilot' });
  rongga(K, B, y0, y1, .06); K.lubang ||= []; jendelaTembus(K, B, [.35, 1.25, 2.15, 3.05], 12, .42, .42, { bulat: 1, bingkai: G, buka: true, sisi: [[-1, 'r']] }); jendelaTembus(K, B, [.35, 1.25], 12, .42, .42, { bulat: 1, bingkai: G, sisi: [[1, 'l']] });
  K.lubang.push(kotak(1.2, 1.36, 1.5, 1.1, yp, zl + .8, .06));   // pintu muat kiri terbuka
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .55 }, buka: { y0: y0 + .1, y1: y1 - .1, x: -.02, z: zl + .3 }, panel: [-2.1, -.75, 4.2, 5.6], garis: [[30, 4, 7.6], [-20, 4, 7.6]] });
  const dl = badan(B.potong(y0 + .02, y1 - .02, -.055), { n: 1, seg: 28 }); K.add('lantai', `${kotak(1.9, y1 - y0 - .06, .05, 0, (y0 + y1) / 2, zl - .012)} | intersect(${dl})`, BESI);
  K.add('pintu_bingkai', [[-.71, .06], [.71, .06]].map(([d, w]) => `${badan(B.potong(yp + d - w / 2, yp + d + w / 2, .012), { n: 1, seg: 28 })} | intersect(${kotak(.6, 1, 1.56, 1.0, yp + d, zl + .8)})`).join(' | add(') + ')', G); K.add('ambang_pintu', kotak(.1, 1.4, .05, .92, yp, zl, .01), BESI); K.add('tangga', pipa([[.95, yp - .28, zl], [1.12, yp - .28, zl - .48], [1.12, yp + .28, zl - .48], [.95, yp + .28, zl]], .02), BESI);
  // bangku lipat
  const Yk = deret(-.1, 3.3, 5), Yi = [-.1, .75, 1.6]; K.add('bangku_kanan', kotak(.36, 3.9, .04, -.6, 1.6, zl + .44, .012), KANVAS); K.add('bangku_kiri', kotak(.36, 2.2, .04, .6, .75, zl + .44, .012), KANVAS); K.ulang('kaki_bangku', pipa([[0, -.2, 0], [0, -.2, .42], [0, .2, .42], [0, .2, 0]], .012), [...Yk.map(y => [-.46, y, zl + .01]), ...Yi.map(y => [.46, y, zl + .01])], BESI);
  // kaca kokpit menggembung ke samping + atap
  kanopi(K, B, { st: [[-2.02, .5, Z + .8, 2.8], [-1.6, .86, Z + 1.24, 3.4], [-1.1, 1.0, Z + 1.36, 3.4], [-.6, .98, Z + 1.36, 3.4]], bingkai: [-1.6, -1.1, -.62], rel: [[90, -2.02, -1.6], [118, -2.02, -1.6], [62, -2.02, -1.6], 30], warna: A }); K.add('atap_kokpit', badan([[-1.62, .66, .05, .06, Z + 1.27, 3], [-1.1, .8, .06, .06, Z + 1.36, 3], [-.4, .84, .06, .2, Z + 1.34, 3], [.6, .7, .04, .3, Z + 1.2, 3], [1.6, .4, .02, .2, Z + 1.05, 3]], { seg: 20 }), A);
  // mesin sembilan silinder
  cowling(K, 'mesin', 0, -3.75, Z, .68, 1.12, { mulut: .5, ekor: .64, bahan: A, n: 9, baris: 1, sirip: 14 }); K.add('gas', pipa([[-.44, -2.9, Z - .4], [-.68, -2.6, Z - .46], [-.72, -2.0, Z - .46]], .09), KNALPOT); K.add('pendingin_oli', kotak(.42, .7, .2, 0, -2.8, Z - .68, .07), G);
  kipas(K, 'baling', 0, -3.95, Z, 1.8, 4, { lebar: .26, spinner: [.17, .3], bahan: CAT('#33363a', .6), catSpinner: LOGAM, ujung: CAT('#c9a23a', .65) });
  // dua pasang sayap, satu tiang I per sisi
  const At = ujungBulat([[.004, -1.0, 2.4, Z + 1.24, .13, .03, 0], [8.4, -1.0, 2.4, Z + 1.54, .11, .025, 0]], .69, .5, 4), Bw = ujungBulat([[.8, -.7, 2.0, Z - .8, .13, .03, 0], [6.5, -.7, 2.0, Z - .52, .11, .025, 0]], .62, .5, 4);
  sayapUtama(K, 'sayapatas', At, { atas: A, bawah: P, ail: [5.2, 8.3, .76], flap: [1.0, 5.1, .78], rusuk: deret(1.4, 7.8, 5), rusukBahan: A }); sayapUtama(K, 'sayapbawah', Bw, { atas: A, bawah: P, flap: [1.1, 6.2, .78], rusuk: deret(2, 6.1, 4), rusukBahan: A });
  DUA.forEach(([s, n]) => { const p = u => diSayap(Bw, s * 5.0, u), q = u => diSayap(At, s * 5.35, u), a = p(.42), b = q(.4);
    K.add('tiang_' + n, `${tiangLicin(a, b, .26, .08)} | add(${prismaZ([[a[0] - .06, a[1] - .55], [a[0] + .06, a[1] - .55], [a[0] + .06, a[1] + .55], [a[0] - .06, a[1] + .55]], a[2] + .04, a[2] + .16)}) | add(${prismaZ([[b[0] - .06, b[1] - .6], [b[0] + .06, b[1] - .6], [b[0] + .06, b[1] + .6], [b[0] - .06, b[1] + .6]], b[2] - .2, b[2] - .08)})`, A);
    K.add('kawat_' + n, kawat([diSayap(Bw, s * 1.0, .2), q(.12)], [diSayap(Bw, s * 1.0, .6), q(.66)], [diSayap(At, s * .9, .2), p(.15)], [diSayap(At, s * .9, .6), p(.68)]), BESI);
    // roda tetap: tiang utama + dua penopang
    kakiUtama(K, 'f' + n, { x: s * 1.68, y: -1.45, R: .4, W: .26, xa: s * 1.0, ya: -1.3, za: Z - .72, sisi: s, r: .07 }); K.add('penopang_' + n, `${tiangLicin([s * 1.5, -1.45, .42], [s * .62, -1.95, Z - .72], .11, .05)} | add(${tiangLicin([s * 1.5, -1.45, .42], [s * .7, -.5, Z - .92], .11, .05)})`, A);
    K.add('tiang_ekor_' + n, tiangLicin([s * .24, 6.75, Z + .1], [s * 1.75, 6.95, Z + .66], .1, .04), A); });
  stabilo(K, ujungBulat([[.08, 6.2, 1.85, Z + .68, .09, 0, 0], [3.05, 6.4, 1.6, Z + .68, .07, 0, 0]], .55, .5, 4), { atas: A, bawah: P, elev: [.2, 3.4, [7.2, 7.2]] });
  siripTegak(K, 'sirip', [[Z + .3, 5.0, 3.05], [Z + .75, 5.95, 2.3], [Z + 1.3, 6.3, 1.98], [Z + 2.2, 6.55, 1.62], [Z + 2.75, 6.8, 1.2], [Z + 2.95, 7.05, .75]], { bahan: A, kemudi: { z0: Z + .34, z1: Z + 2.9, u: [7.3, 7.3] } });
  rodaEkor(K, 0, 6.7, Z + .06, .22, .14, { zR: 1.52 }); lampuSayap(K, 9.0, .3, Z + 1.57); pitot(K, -6.6, -1.05, Z + 1.43, .45); antenaKawat(K, [0, 2.2, Z + 1.0], [0, 7.2, Z + 2.9], .6);
  K.titik.duduk.push(...Yk.map(y => [-.56, zl + .47, -y, Math.PI / 2, 'penerjun']), ...Yi.map(y => [.56, zl + .47, -y, -Math.PI / 2, 'penerjun']));
  K.titik.berdiri = [[.1, zl + .02, -yp - .1, Math.PI / 2, 'penerjun di pintu']]; K.titik.kamera = [[0, zl + 1.5, -3.5, 0, zl + .8, 1.2], [0, zl + 1.5, .3, .1, zl + .75, -3.4]];
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-baling-7.mjs', ASET);
