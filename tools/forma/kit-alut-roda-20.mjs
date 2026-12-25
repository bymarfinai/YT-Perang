// Kit alutsista gelombang 2: mobil lapis baja lama yang belum ada di kit-alut-roda-10.
// Meter ukuran asli · depan = −y · tapak z = 0 · sisi l = x negatif · tanpa lambang/angka/tulisan. Alat: kit-alut-roda.mjs dan kit-alut-roda-10.mjs.
// Pakai: node tools/forma/kit-alut-roda-20.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci>. Catatan: qa/alutsista/kit-alut-roda-gelombang-2.md
import { kotak, silinder, bola, bubut, pipa, prismaX, prismaY, prismaZ, DUA, P, CAT, BESI, HITAM, SENJATA, KAYU, KULIT, KANVAS, gulungan, jeriken, senapanMesin, tulis } from './alat-perang.mjs';
import { buat, daftarkan, gabung, W, belang, menara, menaraSegi, meriam, tutup, LARAS } from './kit-alut-roda.mjs';
import { laps, terbuka, tong, kabin, mgTiang, kecil, MG, MGAIR } from './kit-alut-roda-10.mjs';
export const ASET = {};
export const DATA = {};
const aset = buat(DATA, ASET);
const LAMA = 'Mobil lapis baja lama';
const INGG = [CAT('#6f6a4a'), CAT('#5d593d')], HIJAU = [CAT('#5f6b48'), CAT('#505b3b')], JP = [CAT('#7d7a4e'), CAT('#6b6841')];

// Ciri: mobil sedan mewah 1914 berkotak baja terbuka tanpa atap, kap panjang berlapis pelat tegak, senapan mesin berperisai lengkung di tengah, ban serep di sisi.
aset('mobil-lapis-baja-belgia-14', { nama: 'Mobil lapis baja terbuka Belgia 1914', kelompok: LAMA, acuan: 'Minerva', tahun: 1914, ukuran: [1.75, 4.9, 2.0] }, K => {
  const [C, C2] = [CAT('#7b8078'), CAT('#666b64')];
  terbuka(K, C, C2, {
    sisi: [[-2.02, .62], [-2.1, 1.2], [-.78, 1.3], [-.62, 1.52], [1.5, 1.52], [2.0, 1.25], [2.12, .66]], tampang: [[.6, .62], [.74, .76], [.76, 1.2], [.7, 1.523]], denah: [[.38, -2.1], [.44, -.95], [.76, -.6], [.76, 1.4], [.42, 2.12]],
    dalam: [.62, -.45, 1.35, .72, 1.75], rangka: [-2.3, 2.25, .56], roda: { x: .72, ys: [-1.55, 1.5], R: .43, Wd: .13, gaya: 'jari', pr: .78, jari: 12, kembang: false, z: .411 },
    spat: [[-1.55, .52, .42, .82, { a0: 25, a1: 165, ekor: [[-.92, .56]] }], [1.5, .52, .7, .84, { a0: 5, a1: 155, muka: [.95, .56] }]], injak: [-.92, .95, .78, .24, .5, KAYU], radiator: [.92, .5, .46, 9],
    lampu: [.5, -2.0, 1.12, .13, .1], ekor: [.4, .95], serep: [.82, .1, .92, .42, .14], kapKisi: [-1.9, -1.1, 1.0, .26, 8], keling: [[-.5, 1.4, .82, 12], [-.5, 1.4, 1.44, 12]], celah: [[-.28, -.7, 1.4, .3], [.28, -.7, 1.4, .3]], kait: [.34, -2.34, .58, 2.3, .6],
  });
  K.add('lantai', kotak(1.2, 1.78, .03, 0, .45, .735), KAYU);
  kabin(K, { x: .33, y: .1, z: .98, lantai: .75, dz: .3, setir: 1, w: .42 });
  K.add('tiang_mg', silinder(.04, .8, 0, .62, 1.14, 'z', 12), BESI);
  mgTiang(K, 'mga', 0, .62, 1.53, { t: .1, bahan: C });
  K.berdiri(0, 1.08, .75, 'penembak');
});
// Ciri: sangat kecil, dua kubah setengah bola di atap untuk kepala sopir dan komandan, menara silinder kecil di belakangnya, roda jari-jari tipis.
aset('mobil-lapis-baja-soviet-33', { nama: 'Mobil lapis baja mungil Soviet 1933', kelompok: LAMA, acuan: 'FAI', tahun: 1933, ukuran: [1.73, 3.69, 2.07] }, K => {
  const [C, C2] = [W.soviet, W.soviet2];
  laps(K, C, C2, {
    sisi: [[-1.52, .52], [-1.58, 1.02], [-.62, 1.1], [-.46, 1.42], [.95, 1.42], [1.25, 1.1], [1.62, 1.0], [1.66, .56]], tampang: [[.5, .52], [.62, .64], [.66, 1.05], [.54, 1.423]], denah: [[.3, -1.58], [.36, -.85], [.66, -.5], [.66, 1.0], [.46, 1.66]],
    rangka: [-1.7, 1.6, .48, .3, .1], roda: { x: .72, ys: [-1.25, 1.2], R: .37, Wd: .13, gaya: 'jari', pr: .74, jari: 14, gigi: 22 }, spat: [[-1.25, .46, .36, .8, { a0: 25, a1: 165, ekor: [[-.7, .5]] }], [1.2, .46, .62, .8, { a0: 5, a1: 160, muka: [.7, .5] }]],
    injak: [-.7, .7, .75, .22, .44], radiator: [.8, .36, .4, 7], pintu: [[-.36, .16, .62, 1.3]], celah: [[-.24, -.56, 1.26, .26]], mgBola: [[.24, -.6, 1.22, .4]], intip: [[-.1, 1.28, .18]], lampu: [.42, -1.46, .92, .1, .08], ekor: [.4, .8], kait: [.26, -1.72, .5, 1.66, .56],
    kapKisi: [-1.45, -.85, .84, .24, 7], serep: [.74, .46, .84, .35, .13], keling: [[-.4, .95, .74, 9], [-.4, .9, 1.36, 8]],
  });
  DUA.forEach(([s, sd]) => {
    K.add(`kubah_${sd}`, `${bola(.21, .23, .2, s * .27, -.14, 1.42, 18)}`, C);
    K.add(`kubah_celah_${sd}`, kotak(.2, .04, .035, s * .27, -.36, 1.5), HITAM);
  });
  tong(K, C, C2, { y: .5, z: 1.42, prof: [[.42, 0], [.42, .42], [.36, .5]], seg: 26, keling: 14, senjata: [{ y: -.38, z: .24, ruas: MG, mantel: { w: .28, h: .24, d: .14, gaya: 'bulat' } }], celah: [[90, .34, .425], [-90, .34, .425], [180, .34, .425]], palka: [0, .22, .46] });
});
// Ciri: sangat besar dan berat seperti tank beroda, badan segi miring dengan spatbor kotak penuh berpeti sepanjang sisi, menara tiga orang bermeriam 75 mm.
aset('mobil-lapis-baja-inggris-berat-43', { nama: 'Mobil lapis baja berat Inggris 1943', kelompok: LAMA, acuan: 'AEC Mk III', tahun: 1943, ukuran: [2.7, 5.61, 2.69] }, K => {
  const [C, C2] = INGG;
  laps(K, C, C2, {
    sisi: [[-2.2, .72], [-2.62, 1.12], [-2.4, 1.42], [-1.45, 1.58], [-1.2, 1.86], [.8, 1.86], [2.5, 1.72], [2.68, 1.4], [2.5, .74]], tampang: [[.62, .72], [.82, .95], [.86, 1.5], [.82, 1.863]], denah: [[.7, -2.62], [.86, -1.6], [.86, 2.5], [.74, 2.68]],
    roda: { x: 1.06, ys: [-1.72, 1.78], R: .62, Wd: .36, suspensi: 'daun' }, rangka: [-2.4, 2.4, .72],
    pita: [[[[-2.5, 1.18], [-2.3, 1.4], [-1.16, 1.4], [-.98, 1.16]], .8, 1.33, 0], [[[1.02, 1.16], [1.2, 1.4], [2.44, 1.4], [2.62, 1.18]], .8, 1.33, 0]],
    peti: [[1.08, .02, 1.1, .46, 1.9, .54], [1.08, .02, 1.58, .4, 1.5, .34]], celah: [[-.36, -1.34, 1.74, .36], [.36, -1.34, 1.74, .36]], lampu: [.66, -2.52, 1.3, .1, .02, true], ekor: [.6, 1.3], kait: [.42, -2.56, .95, 2.56, .92],
    kisi: [[-.4, 1.75, .6, 1.1, 9], [.4, 1.75, .6, 1.1, 9]], palka: [['palkas', [0, -.82, 1.86], { p: .5, a: .6 }]], antena: [[-.7, 2.4, 1.72, 1.8]], alat: [-1, 1.7, 1.6], bemper: [-2.68, .9, 2.0, .18],
  });
  K.add('rel_pasir', gabung([.0, .16].map(d => kotak(.5, .04, 1.1, .36 + d * .01, 2.7 + d * .3, 1.24, .01))), C2);
  menaraSegi(K, {
    y: .05, z: 1.86, h: .7, C, C2, cincin: .8, panel: null, dasar: [.86, .86, 1.05, { hd: .66, cf: .3, hb: .74, cb: .3 }], atas: [.74, .7, .96, { hd: .66, cf: .26, hb: .74, cb: .26 }],
    senjata: { y: -.7, z: .34, maju: .2, ruas: [[.13, 0], [.13, .22], [.075, .3], [.06, 1.8], [.085, 1.82], [.09, 2.0], [.07, 2.04]], kal: .075, mantel: { w: .7, h: .44, d: .24 }, koaks: [.24, .02], naik: .27 },
    palka: [[-.32, .3, { bundar: false, p: .44, a: .46 }], [.32, .3, { bundar: false, p: .44, a: .46 }]], bidikan: [[-.4, -.34, .15, .15, .13, { mata: 1 }], [.4, -.34, .15, .15, .13, { mata: 1 }]], asapan: [.86, -.2, .4, { jumlah: 2, r: .05 }], rakBelakang: [1.1, .3, .3], antenaDi: [[.5, .8, 1.6]],
  });
});
// Ciri: moncong truk pendek gemuk, badan kotak tinggi pendek, menara bundar terbuka kecil bersenapan ringan, senapan antitank di muka, empat roda besar rapat.
aset('mobil-pengintai-kanada-42', { nama: 'Mobil pengintai bermenara Kanada 1942', kelompok: LAMA, acuan: 'Otter Light Reconnaissance Car', tahun: 1942, ukuran: [2.16, 4.5, 2.44] }, K => {
  const [C, C2] = [W.zaitun, W.zaitun2];
  laps(K, C, C2, {
    sisi: [[-1.95, .74], [-2.1, 1.1], [-2.02, 1.44], [-1.02, 1.6], [-.86, 1.98], [1.5, 1.98], [2.05, 1.5], [2.1, .78]], tampang: [[.72, .72], [.98, .92], [1.0, 1.4], [.82, 1.983]], denah: [[.62, -2.1], [.68, -1.1], [1.0, -.82], [1.0, 1.6], [.86, 2.1]],
    rangka: [-2.05, 2.1, .7], roda: { x: .88, ys: [-1.3, 1.28], R: .5, Wd: .3 }, arch: [[1.28, .58, .68]], spat: [[-1.3, .6, .6, 1.06, { a0: 10, a1: 165, ekor: [[-.68, .74]] }]], radiator: [1.16, .74, .44, 9], pintu: [[-.6, .16, .86, 1.72]],
    celah: [[-.4, -.94, 1.8, .4], [.4, -.94, 1.8, .4]], mgBola: [[.0, -.96, 1.76, .7]], intip: [[.6, 1.7]], lampu: [.82, -1.9, 1.32, .1, .1, true], ekor: [.8, 1.1], kait: [.44, -2.16, .78, 2.12, .8], keling: [[-.75, 1.4, 1.02, 11]], injak: [-.72, .62, .96, .24, .66], peti: [[.86, .42, .62, .2, .6, .1]], alat: [1, .4, 1.36], antena: [[-.6, 1.4, 1.95, 1.8]], bemper: [-2.2, .74, 1.7, .16], kapKisi: [-1.8, -1.15, 1.24, .26, 6],
  });
  menara(K, { y0: .2, tingkat: [[1.98, [[.3, -.42], [.56, -.16], [.56, .54], [.3, .8]]], [2.42, [[.26, -.32], [.46, -.12], [.46, .48], [.26, .68]]]], cat: C, cincin: .56, lubang: [prismaZ([[-.2, -.24], [.2, -.24], [.4, -.08], [.4, .44], [.2, .62], [-.2, .62], [-.4, .44], [-.4, -.08]], 2.05, 3)] });
  meriam(K, { y: -.2, z: 2.24, maju: .12, ruas: MG, kal: .008, cat: C, cat2: C2, bahan: SENJATA, mantel: { w: .22, h: .2, d: .14 }, naik: .5 });
});
// Ciri: kap truk lurus panjang, enam roda dengan roda belakang kembar, menara segi bulat bermeriam 20 mm, senapan mesin di muka, badan kaku berpaku.
aset('mobil-lapis-baja-swedia-37', { nama: 'Mobil lapis baja roda enam Swedia 1937', kelompok: LAMA, acuan: 'Landsverk L-180 (juga dipakai Belanda)', tahun: 1937, ukuran: [2.24, 5.86, 2.28] }, K => {
  const [C, C2] = HIJAU;
  laps(K, C, C2, {
    sisi: [[-2.62, .66], [-2.76, 1.22], [-1.42, 1.4], [-1.1, 1.74], [.95, 1.74], [2.6, 1.42], [2.82, 1.2], [2.7, .68]], tampang: [[.68, .66], [.86, .82], [.92, 1.24], [.72, 1.743]], denah: [[.42, -2.76], [.52, -1.62], [.92, -1.12], [.92, 2.3], [.7, 2.82]],
    loreng: [[belang(5, -2.7, 2.8, .5, 1.9, 4, .6), CAT('#7a5f3c')], [belang(9, -2.7, 2.8, .5, 1.9, 3, .5), CAT('#8f875b')]], rangka: [-2.7, 2.6, .6], roda: { x: .97, ys: [-1.9, .98, 2.0], R: .46, Wd: .26 },
    pita: [[[[-2.6, .84], [-2.46, 1.04], [-1.4, 1.06], [-1.18, .78], [-1.0, .62]], .52, 1.1, 0], [[[.36, .66], [.54, 1.06], [2.42, 1.06], [2.62, .72]], .86, 1.12, 0]], radiator: [1.0, .62, .48, 9], pintu: [[-.72, -.06, .82, 1.6]], celah: [[-.36, -1.26, 1.58, .34]], mgBola: [[.36, -1.32, 1.52, .5]], intip: [[.2, 1.56]],
    lampu: [.78, -2.44, 1.2, .1, .08], ekor: [.6, 1.0], kait: [.4, -2.8, .72, 2.78, .74], keling: [[-.95, 2.3, 1.04, 16], [-.9, .85, 1.66, 9]], kapKisi: [-2.5, -1.7, 1.06, .28, 9], kisi: [[0, 1.8, .8, .8, 7]], alat: [1, 1.5, 1.3], peti: [[.98, .1, .8, .22, .6, .26]], antena: [[.6, 2.0, 1.55, 1.9]], palka: [['palkas', [-.36, -.62, 1.74], { p: .4, a: .44 }]],
  });
  tong(K, C, C2, { y: .1, z: 1.74, prof: [[.7, 0], [.68, .06], [.58, .44], [.5, .5]], seg: 12, keling: 16, senjata: [{ y: -.58, z: .24, maju: .16, ruas: LARAS.otomatis(.02, 1.2), kal: .02, mantel: { w: .46, h: .3, d: .22 }, koaks: [.16, 0], naik: .8 }], celah: [[90, .3, .61], [-90, .3, .61], [180, .3, .61]], palka: [0, .26, .5] });
});
// Ciri: badan persegi tinggi di atas truk, menara silinder berkubah kecil di atasnya, senapan mesin kedua menghadap belakang, roda jari-jari baja, dua pintu besar.
aset('mobil-lapis-baja-jepang-kota-32', { nama: 'Mobil lapis baja patroli kota Jepang 1932', kelompok: LAMA, acuan: 'Type 92 Osaka (ukuran perkiraan)', tahun: 1932, ukuran: [1.85, 5.0, 2.65] }, K => {
  const [C, C2] = JP;
  laps(K, C, C2, {
    sisi: [[-2.2, .66], [-2.24, 1.32], [-1.12, 1.42], [-1.0, 1.88], [1.95, 1.9], [2.2, 1.62], [2.22, .72]], tampang: [[.68, .66], [.8, .78], [.8, 1.6], [.7, 1.903]], denah: [[.36, -2.24], [.44, -1.2], [.8, -1.02], [.8, 2.1], [.74, 2.22]],
    loreng: [[belang(6, -2.2, 2.2, .5, 2.0, 4, .5), CAT('#5a6640')], [belang(2, -2.2, 2.2, .5, 2.0, 3, .5), CAT('#6b5237')]], rangka: [-2.4, 2.35, .6], roda: { x: .8, ys: [-1.72, 1.4], R: .45, Wd: .22, gaya: 'lubang' }, spat: [[-1.72, .57, .42, .94, { a0: 20, a1: 165, ekor: [[-1.08, .6]] }], [1.4, .57, .74, .94, { a0: 5, a1: 165 }]],
    injak: [-1.1, .8, .82, .24, .56, KAYU], radiator: [1.0, .46, .54, 9], pintu: [[-.88, -.2, .82, 1.76], [.1, .72, .82, 1.76]], celah: [[-.34, -1.06, 1.7, .3], [.34, -1.06, 1.7, .3]], intip: [[-.54, 1.58, .2], [1.4, 1.6, .2]], lampu: [.56, -2.12, 1.16, .12, .1], ekor: [.66, 1.0], kait: [.36, -2.34, .64, 2.32, .68], keling: [[-.95, 2.0, .8, 14], [-.95, 1.9, 1.82, 14]], kapKisi: [-2.05, -1.35, 1.08, .3, 7], serep: [.86, 1.84, 1.06, .42, .15],
  });
  K.add('mg_belakang_bola', bola(.11, .1, .11, .3, 2.2, 1.45, 14), C2);
  K.add('mg_belakang', silinder(.026, .42, .3, 2.44, 1.45, 'y', 12), SENJATA);
  tong(K, C, C2, {
    y: .25, z: 1.9, prof: [[.6, 0], [.6, .4], [.52, .46]], seg: 28, keling: 18, senjata: [{ y: -.54, z: .22, ruas: MGAIR, mantel: { w: .3, h: .28, d: .16 } }], celah: [[90, .3, .605], [-90, .3, .605], [180, .3, .605]],
    lain: (x, y, z, n) => { K.add(`${n}kubah`, `${bubut([[0, 0], [.28, 0], [.28, .16], [.2, .25], [0, .28]], 22)} | move${P(x, y + .06, z + .46)}`, C2); K.add(`${n}kubah_celah`, gabung([kotak(.2, .02, .04, x, y + .06 - .277, z + .56), kotak(.02, .2, .04, x - .277, y + .06, z + .56), kotak(.02, .2, .04, x + .277, y + .06, z + .56)]), HITAM); },
  });
});
if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-roda-20.mjs', ASET); else daftarkan(ASET);
