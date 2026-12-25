// Kit alutsista gelombang 2: kendaraan taktis dan antiranjau roda empat (bagian 2), termasuk Maung generasi ketiga dan ILSV milik TNI.
// Meter ukuran asli · depan = −y · tapak z = 0 · tanpa lambang/angka/tulisan. Alat: kit-alut-roda.mjs, -10, -21, dan -23.
// Pakai: node tools/forma/kit-alut-roda-24.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci>. Catatan: qa/alutsista/kit-alut-roda-gelombang-2.md
import { kotak, silinder, bubut, pipa, prismaX, prismaY, prismaZ, pita, deret, DUA, P, CAT, BESI, HITAM, SENJATA, KACA, BENING, KARET, KANVAS, KULIT, gulungan, jeriken, tulis } from './alat-perang.mjs';
import { buat, daftarkan, gabung, W, belang, stasiun, cincinTembak, menaraSegi, asap, rak, peti, kisi, spatborKotak, tutup, bemper, LARAS } from './kit-alut-roda.mjs';
import { cr3 } from './kit-alut-roda-2.mjs';
import { serep } from './kit-alut-roda-3.mjs';
import { laps, kabin, bangku, mgTiang } from './kit-alut-roda-10.mjs';
import { loreng, rodaM, duaPalka } from './kit-alut-roda-21.mjs';
import { buritan, asapDua, pitaSpat, segiSpat, penembak } from './kit-alut-roda-23.mjs';
export const ASET = {};
export const DATA = {};
const aset = buat(DATA, ASET);
const RANJAU = 'Kendaraan antiranjau', APC = 'Panser angkut pasukan', TAKTIS = 'Mobil taktis lapis baja ringan', JIP = 'Jip & mobil lapangan';
const GUR = [CAT('#b7a37c'), CAT('#a08c66')], AFR = [CAT('#8f7e55'), CAT('#7b6c47')], UKR = [CAT('#5f6b46'), CAT('#4f5a39')], TNI = [CAT('#56623f'), CAT('#465134')], RUS = [CAT('#566048'), CAT('#475039')], HIT = [CAT('#4b5157'), CAT('#3d4348')], CEK = [CAT('#5a634e'), CAT('#4a523f')];

// Ciri: mungil jangkung di atas sasis truk tinggi: perut V kecil, moncong sempit pendek, badan kotak berjendela besar, palka atap berderet.
aset('kendaraan-antiranjau-afrika-94', { nama: 'Kendaraan antiranjau mungil Afrika Selatan 1994', kelompok: RANJAU, acuan: 'Mamba Mk 2', tahun: 1994, ukuran: [2.2, 5.46, 2.49] }, K => {
  const [C, C2] = AFR, ys = [-1.7, 1.45], zR = 2.46;
  const H = laps(K, C, C2, {
    sisi: [[-2.4, .96], [-2.56, 1.12], [-2.52, 1.58], [-1.42, 1.74], [-1.12, 2.32], [-.96, zR], [2.4, zR], [2.62, 2.28], [2.64, 1.14], [2.3, .88]], tampang: [[.22, .88], [.86, 1.28], [.98, 1.5], [.88, zR + .003]], denah: [[.58, -2.56], [.64, -1.6], [.98, -1.2], [.98, 2.64]], rangka: [-2.45, 2.45, .8, .36, .16], roda: { x: .92, ys, R: .56, Wd: .32, gaya: 'lama', suspensi: 'daun' },
    kacaDepan: [[-.38, .64, 2.04, .42, -1.28], [.38, .64, 2.04, .42, -1.28]], kacaSisi: [[-.62, .54, 2.02, .4], [.3, .7, 2.02, .4], [1.2, .7, 2.02, .4], [2.0, .5, 2.02, .4]], pintu: [], radiator: [1.34, .8, .34, 7], lampu: [.76, -2.42, 1.2, .1, .1], ekor: [.86, 1.5], spion: [.9, -1.2, 1.78], antena: [[-.7, 2.3, zR - .02, 1.8]], palka: [['palkas', [-.4, -.55, zR], { p: .5, a: .5 }], ['palkak', [.4, -.55, zR], { p: .5, a: .5 }], ['palkaa', [-.4, .4, zR], { p: .6, a: .54, arah: 'kiri' }], ['palkab', [.4, .4, zR], { p: .6, a: .54, arah: 'kanan' }], ['palkac', [-.4, 1.5, zR], { p: .6, a: .54, arah: 'kiri' }], ['palkad', [.4, 1.5, zR], { p: .6, a: .54, arah: 'kanan' }]], kisi: [[0, -2.0, .6, .4, 5]],
  });
  pitaSpat(K, 'spatbor', segiSpat(-1.7, .56), .6, 1.08, C); pitaSpat(K, 'spatbor_belakang', segiSpat(1.45, .56), .74, 1.08, C); buritan(H, C2, .5, 1.28, 2.32, 'satu'); bemper(K, 'bemper', -2.64, .84, 1.8, .22, C2); K.add('tangga', gabung([.6, .88].map(z => silinder(.018, .8, 0, 2.74, z, 'x', 8)).concat(DUA.map(([s]) => pipa([[s * .4, 2.62, 1.2], [s * .4, 2.74, .54]], .018)))), BESI); serep(K, 'serep', [-1.0, .0, 1.12], .44, .2, 'x', C2);
});
// Ciri: bentuk aneh tidak simetris: kabin kaca sopir sendirian di kiri depan, mesin terbuka bergril di kanannya, bak V terbuka di belakang berisi dua deret kursi saling membelakangi berpalang.
aset('kendaraan-antiranjau-afrika-78', { nama: 'Kendaraan antiranjau kabin tunggal Afrika Selatan 1978', kelompok: RANJAU, acuan: 'Buffel (sasis Unimog)', tahun: 1978, ukuran: [2.05, 5.1, 2.95] }, K => {
  const [C, C2] = AFR, ys = [-1.55, 1.35];
  laps(K, C, C2, {
    sisi: [[-.7, .92], [-.72, 1.96], [-.6, 2.02], [2.3, 2.02], [2.42, 1.94], [2.42, .96], [2.2, .9]], tampang: [[.16, .9], [.86, 1.42], [.9, 1.6], [.86, 2.023]], denah: [[.84, -.72], [.9, -.6], [.9, 2.42]], jadi: { tebal: .04, rongga: kotak(9, 2.96, 1.4, 0, .85, 2.0), lubang: [kotak(1.62, 2.96, .8, 0, .85, 2.1)] },
    rangka: [-2.4, 2.4, .82, .36, .16], roda: { x: .86, ys, R: .55, Wd: .32, gaya: 'lama', suspensi: 'daun', gigi: 16 }, ekor: [.7, 1.3], kait: [.4, -2.5, .86, 2.42, .86], keling: [[-.55, 2.3, 1.92, 14]],
  });
  K.add('lantai', kotak(1.1, 2.9, .04, 0, .85, 1.34), HITAM); K.add('kursi_tiang', kotak(.06, 2.7, .7, 0, .85, 1.95, .01), C2);
  DUA.forEach(([s, sd]) => { deret(-.32, 2.02, 5).forEach((y, i) => { K.add(`kursi_${sd}${i}`, `${kotak(.36, .42, .07, s * .28, y, 1.62, .02)} | add(${kotak(.06, .4, .44, s * .08, y, 1.88, .02)})`, KANVAS); if (i % 2 === 0) K.duduk(s * .28, y, 1.66, `pasukan ${s < 0 ? 'kiri' : 'kanan'} ${i / 2 + 1}`, -s * Math.PI / 2 + Math.PI, .3); }); K.add(`palang_${sd}`, gabung([...[-.6, .4, 1.4, 2.3].map(y => pipa([[s * .84, y, 1.98], [s * .8, y, 2.9]], .024)), pipa([[s * .8, -.62, 2.92], [s * .8, 2.32, 2.92]], .026)]), C2); });
  K.add('palang_silang', gabung([-.6, .4, 1.4, 2.3].map(y => pipa([[-.8, y, 2.92], [.8, y, 2.92]], .022))), C2);
  K.add('kabin', `${prismaX([[-1.95, 1.06], [-1.95, 1.7], [-1.72, 2.36], [-.8, 2.4], [-.8, 1.06]], -.98, -.12)} | bevel(sharp,0.03) | cut(${prismaX([[-1.88, 1.14], [-1.88, 1.68], [-1.68, 2.3], [-.86, 2.34], [-.86, 1.14]], -.92, -.18)}) | cut(${kotak(.66, .9, .5, -.55, -1.95, 1.98)}) | cut(${prismaX([[-1.62, 1.76], [-1.48, 2.22], [-.98, 2.22], [-.98, 1.76]], -1.2, .1)})`, C);
  K.add('kabin_kaca', `${prismaX([[-1.93, 1.72], [-1.75, 2.24], [-1.73, 2.24], [-1.91, 1.72]], -.86, -.24)} | add(${kotak(.012, .62, .46, -.95, -1.28, 1.99)}) | add(${kotak(.012, .62, .46, -.15, -1.28, 1.99)})`, BENING); kabin(K, { x: .55, y: -1.2, z: 1.26, lantai: 1.1, dz: .34, siapa: ['sopir'], w: .42 });
  K.add('mesin', `${prismaX([[-2.42, 1.0], [-2.42, 1.62], [-2.2, 1.7], [-.82, 1.74], [-.82, 1.0]], -.04, .86)} | bevel(sharp,0.03)`, C2); K.add('moncong', `${kotak(.86, .5, .62, -.55, -2.18, 1.3, .04)}`, C); kisi(K, 'gril', .41, -2.44, 1.34, .7, .46, C2, { bidang: 'depan', bilah: 8 }); kisi(K, 'kisi_mesin', .41, -1.5, 1.74, .6, .8, C2, { bilah: 7 }); K.add('knalpot', pipa([[.82, -.9, 1.5], [.98, -.86, 1.6], [.98, -.82, 2.7]], .045), HITAM); serep(K, 'serep', [.42, -1.9, 1.98], .46, .24, 'x', C2);
  DUA.forEach(([s, sd]) => K.add(`lampu_${sd}`, `${silinder(.1, .08, s * .72, -2.45, 1.12, 'y', 18)}`, CAT('#efe6c4'))); pitaSpat(K, 'spatbor', segiSpat(-1.55, .55), .6, 1.02, C); pitaSpat(K, 'spatbor_belakang', segiSpat(1.35, .55), .6, 1.02, C); bemper(K, 'bemper', -2.5, .84, 1.8, .22, C2);
});
// Ciri: bersegi seperti kristal: kap panjang berlipat, kaca depan sangat miring menyatu ke atap, jendela sisi segitiga terpotong, spatbor bersudut besar menonjol.
aset('mobil-taktis-israel-06', { nama: 'Mobil taktis bersegi kristal Israel 2006', kelompok: TAKTIS, acuan: 'Plasan SandCat (tinggi dengan kubah)', tahun: 2006, ukuran: [2.32, 5.94, 2.54] }, K => {
  const [C, C2] = [CAT('#a59c80'), CAT('#8d856a')], ys = [-1.95, 1.7], zR = 2.12;
  const H = laps(K, C, C2, {
    sumur: [0, .3, zR], sisi: [[-2.65, .72], [-2.9, .94], [-2.86, 1.3], [-2.55, 1.48], [-1.55, 1.62], [-.55, zR - .04], [-.35, zR], [1.7, zR], [2.6, 1.9], [2.86, 1.42], [2.86, .9], [2.6, .72]], tampang: [[.5, .72], [.92, .94], [1.04, 1.16], [1.06, 1.5], [.78, zR + .003]], denah: [[.78, -2.9], [1.06, -2.3], [1.06, 2.3], [.92, 2.86]],
    arch: ys.map(y => [y, .62, .66]), roda: rodaM(.99, ys, .52, .32), kacaDepan: [[-.4, .68, 1.86, .34, -1.0], [.4, .68, 1.86, .34, -1.0]], radiator: [1.1, .9, .24, 6], lampu: [.74, -2.86, 1.12, .1, 0], ekor: [.86, 1.24], spion: [.96, -1.1, 1.6], antena: [[-.6, 1.6, zR - .02, 1.8]], pintu: [[-.72, .3, .9, 1.98], [.42, 1.2, .9, 1.98]], kisi: [], injak: [-.9, .95, 1.02, .2, .7],
  });
  DUA.forEach(([s, sd]) => { H.tempel(`kaca_a_${sd}`, prismaX([[-.62, 1.52], [-.12, 1.92], [.2, 1.92], [.2, 1.52]], s > 0 ? .4 : -3, s > 0 ? 3 : -.4), .035, KACA); H.tempel(`kaca_b_${sd}`, prismaX([[.54, 1.52], [.54, 1.92], [.96, 1.92], [1.1, 1.52]], s > 0 ? .4 : -3, s > 0 ? 3 : -.4), .035, KACA); H.tempel(`kaca_c_${sd}`, prismaX([[1.4, 1.52], [1.34, 1.88], [1.8, 1.84], [2.2, 1.52]], s > 0 ? .4 : -3, s > 0 ? 3 : -.4), .035, KACA);
    [[-1.95, 'a'], [1.7, 'b']].forEach(([y, q]) => K.add(`spatbor_${q}_${sd}`, `${prismaX([[y - .86, .8], [y - .62, 1.24], [y + .5, 1.3], [y + .84, .8]], s > 0 ? .94 : -1.16, s > 0 ? 1.16 : -.94)} | cut(${prismaX([[y - .66, .5], [y - .5, 1.12], [y + .46, 1.16], [y + .66, .5]], s > 0 ? .9 : -1.3, s > 0 ? 1.3 : -.9)})`, C)); });
  bemper(K, 'bemper', -2.88, .8, 1.7, .2, C2); buritan(H, C2, .5, .96, 1.9, 'satu'); penembak(K, C2, .1, zR, { tinggi: .34 });
});
// Ciri: jip pikap Indonesia beratap terbuka: gril tujuh celah tegak diapit lampu bulat, kap datar panjang, rangka pelindung hitam, bangku belakang, ban serep di pintu belakang.
aset('mobil-lapangan-indonesia-23', { nama: 'Mobil lapangan atap terbuka Indonesia 2023', kelompok: JIP, acuan: 'Pindad Maung MV3 Tangguh', tahun: 2023, ukuran: [2.0, 4.98, 1.82] }, K => {
  const [C, C2] = TNI, ys = [-1.5, 1.45], PIPA = CAT('#23262a');
  laps(K, C, C2, {
    sisi: [[-2.12, .56], [-2.3, .72], [-2.3, 1.16], [-2.2, 1.22], [-.92, 1.28], [-.78, 1.3], [2.2, 1.3], [2.3, 1.2], [2.32, .64], [2.2, .56]], tampang: [[.74, .56], [.88, .68], [.92, .9], [.9, 1.303]], denah: [[.84, -2.3], [.92, -1.9], [.92, 2.32]], arch: ys.map(y => [y, .52, .6]), loreng: loreng(-2.3, 2.3, 1.5, ['#7c6a47', '#343a2c'], [3, 7]),
    jadi: { tebal: .05, rongga: kotak(1.68, 2.76, .7, 0, .72, .98), lubang: [kotak(1.62, 2.76, .5, 0, .72, 1.3)] }, rangka: [-2.1, 2.2, .52, .4], roda: { x: .85, ys, R: .43, Wd: .29, gaya: 'mobil', suspensi: 'lengan', pr: .56 }, ekor: [.8, 1.04], kait: [.5, -2.34, .66, 2.32, .66], spion: [.9, -.62, 1.34], injak: [-.85, .85, .93, .16, .5], pintu: [[-.6, .2, .66, 1.24], [.3, .92, .66, 1.24]],
  });
  K.add('lantai', kotak(1.6, 2.7, .04, 0, .72, .65), HITAM); K.add('gril', `${kotak(1.0, .05, .34, 0, -2.31, .96, .03)}`, C2); K.ulang('gril_celah', kotak(.05, .03, .26, 0, 0, 0, .015), deret(-.36, .36, 7).map(x => [x, -2.335, .96]), HITAM);
  DUA.forEach(([s, sd]) => { K.add(`lampu_${sd}`, silinder(.115, .05, s * .66, -2.31, .97, 'y', 22), CAT('#efe6c4')); K.add(`lampu_bingkai_${sd}`, `${silinder(.14, .06, s * .66, -2.3, .97, 'y', 22)} | cut(${silinder(.115, .2, s * .66, -2.3, .97, 'y', 22)})`, PIPA); K.add(`spatbor_${sd}`, `${prismaX(pita([[-2.24, .74], [-2.02, 1.02], [-1.0, 1.02], [-.82, .62]], .05), s > 0 ? .86 : -1.0, s > 0 ? 1.0 : -.86)}`, PIPA); K.add(`spatbor_belakang_${sd}`, `${prismaX(pita([[.78, .62], [.96, 1.02], [1.96, 1.02], [2.16, .66]], .05), s > 0 ? .86 : -1.0, s > 0 ? 1.0 : -.86)}`, PIPA); });
  K.add('kaca_bingkai', `${kotak(1.62, .05, .54, 0, 0, .27, .03)} | cut(${kotak(1.46, .3, .4, 0, 0, .28, .03)}) | rot(-22,0,0) | move(0,-.86,1.28)`, C2); K.add('kaca', `${kotak(1.47, .012, .41, 0, 0, .28)} | rot(-22,0,0) | move(0,-.86,1.28)`, BENING);
  K.add('pelindung', gabung([.5, 1.14, 1.98].map((y, i) => pipa(cr3([[-.8, y, 1.24], [-.78, y, 1.66], [-.68, y, 1.79], [.68, y, 1.79], [.78, y, 1.66], [.8, y, 1.24]], 3), .032)).concat(DUA.map(([s]) => pipa([[s * .7, .5, 1.79], [s * .7, 1.98, 1.79]], .028)), DUA.map(([s]) => pipa([[s * .7, .5, 1.78], [s * .74, -.62, 1.74]], .024)))), PIPA);
  kabin(K, { x: .42, y: .18, z: .86, lantai: .67, dz: .3, setir: 1, w: .44, siapa: ['sopir', 'komandan'] }); K.add('dasbor', kotak(1.6, .2, .26, 0, -.6, 1.12, .04), HITAM); [[-.42, 'penumpang kiri'], [.42, 'penumpang kanan']].forEach(([x, n], i) => { K.add(`jok_belakang${i}`, `${kotak(.5, .46, .12, x, .82, .82, .04)} | add(${kotak(.5, .12, .46, x, 1.08, 1.06, .04, [-8, 0, 0])})`, HITAM); K.duduk(x, .82, .88, n, 0, .2); });
  serep(K, 'serep', [0, 2.44, 1.04], .42, .24, 'y', C2); K.add('bemper', `${kotak(1.76, .16, .2, 0, -2.38, .68, .04)}`, PIPA); K.add('derek', kotak(.4, .12, .12, 0, -2.44, .72, .02), BESI); rak(K, 'rak_barang', 0, 1.72, .7, 1.5, .5, .3, { isi: 'barang' }); jeriken(K, 'jeriken', -.7, 2.38, .74, C2, 90);
});
// Ciri: jip tempur kabin ganda beratap baja dengan kubah senapan, muka tegak bersudut bergril jala, bak belakang pendek berpalang, gardan tinggi dan knalpot cerobong.
aset('mobil-tempur-kabin-ganda-indonesia-14', { nama: 'Mobil tempur kabin ganda Indonesia 2014', kelompok: TAKTIS, acuan: 'J-Forces ILSV (tinggi atap)', tahun: 2014, ukuran: [1.93, 5.42, 2.07] }, K => {
  const [C, C2] = TNI, ys = [-1.62, 1.5], zR = 2.06;
  const H = laps(K, C, C2, {
    sumur: [0, .3, zR], sisi: [[-2.4, .66], [-2.52, .82], [-2.5, 1.34], [-2.36, 1.42], [-1.1, 1.48], [-.72, 1.98], [-.6, zR], [1.05, zR], [1.16, 1.96], [1.22, 1.4], [2.52, 1.38], [2.56, .8], [2.4, .66]], tampang: [[.72, .66], [.86, .8], [.9, 1.36], [.78, zR + .003]], denah: [[.84, -2.52], [.9, -2.1], [.9, 2.56]], loreng: loreng(-2.5, 2.5, 2.1, ['#7c6a47', '#2f352a'], [5, 11]),
    arch: ys.map(y => [y, .55, .58]), rangka: [-2.4, 2.4, .62, .38], roda: { x: .82, ys, R: .45, Wd: .28, gaya: 'mobil', suspensi: 'daun', pr: .56 }, kacaDepan: [[-.36, .6, 1.74, .34, -.9], [.36, .6, 1.74, .34, -.9]], kacaSisi: [[-.3, .52, 1.72, .32], [.66, .52, 1.72, .32]], pintu: [[-.62, .2, .82, 1.96], [.28, 1.04, .82, 1.96]], radiator: [1.06, .92, .32, 8], lampu: [.68, -2.5, 1.1, .1, 0, true], ekor: [.78, 1.1], kait: [.42, -2.52, .74, 2.5, .74], spion: [.84, -.84, 1.5], antena: [[-.66, 1.0, 2.02, 1.8]], injak: [-.8, 1.0, .9, .18, .62], kisi: [[0, -1.8, .7, .5, 6]],
  });
  bemper(K, 'bemper', -2.56, .76, 1.7, .22, HITAM); K.add('moncong_gelung', gabung([pipa([[-.6, -2.62, .8], [-.6, -2.62, 1.36], [.6, -2.62, 1.36], [.6, -2.62, .8]], .03), pipa([[-.6, -2.62, 1.1], [.6, -2.62, 1.1]], .024)]), HITAM); penembak(K, C2, .1, zR, { r: .42, tinggi: .36 }); K.add('snorkel', pipa([[.88, -1.3, 1.3], [.94, -1.0, 1.44], [.86, -.72, 1.96], [.86, -.72, 2.14]], .035), HITAM);
  K.add('bak_palang', gabung([pipa([[-.82, 1.44, 1.36], [-.8, 1.44, 1.86], [-.68, 1.44, 1.97], [.68, 1.44, 1.97], [.8, 1.44, 1.86], [.82, 1.44, 1.36]], .03), ...DUA.map(([s]) => pipa([[s * .78, 1.42, 1.82], [s * .82, 2.44, 1.4]], .026))]), HITAM); rak(K, 'rak_bak', 0, 1.98, 1.36, 1.6, .9, .24, { isi: 'barang' }); serep(K, 'serep', [.2, 1.62, 1.8], .4, .22, 'y', C2);
});
// Ciri: kotak besar lapis baja di atas truk pikap berat: gril sipil lebar tegak, kabin tinggi berjendela besar dengan bingkai baut, tiga jendela belakang, kubah senapan segi.
aset('mobil-taktis-kanada-18', { nama: 'Mobil lapis baja sasis pikap Kanada 2018', kelompok: TAKTIS, acuan: 'Roshel Senator (tinggi dengan kubah)', tahun: 2018, ukuran: [2.4, 5.6, 2.75] }, K => {
  const [C, C2] = CEK, ys = [-1.7, 1.6], zR = 2.3;
  const H = laps(K, C, C2, {
    sumur: [0, .2, zR], sisi: [[-2.55, .66], [-2.7, .84], [-2.7, 1.44], [-2.55, 1.56], [-1.3, 1.66], [-.82, 2.2], [-.66, zR], [2.5, zR], [2.64, 2.16], [2.66, .84], [2.5, .66]], tampang: [[.94, .66], [1.06, .8], [1.1, 1.5], [.94, zR + .003]], denah: [[1.0, -2.7], [1.1, -2.3], [1.1, 2.66]], arch: ys.map(y => [y, .58, .7]), rangka: [-2.5, 2.5, .6, .42], roda: { x: 1.0, ys, R: .47, Wd: .3, gaya: 'mobil', suspensi: 'daun', pr: .6 },
    kacaDepan: [[-.46, .78, 1.94, .4, -1.02], [.46, .78, 1.94, .4, -1.02]], kacaSisi: [[-.36, .56, 1.92, .4], [.6, .5, 1.92, .36], [1.4, .5, 1.92, .36], [2.14, .44, 1.92, .36]], pintu: [[-.72, .06, .86, 2.2], [.24, .96, .86, 2.2]], ekor: [.98, 1.2], spion: [1.02, -1.0, 1.7], antena: [[-.8, 2.2, zR - .02, 1.8]], injak: [-1.0, 1.0, 1.08, .22, .56], celah: [], kisi: [],
  });
  K.add('gril', kotak(1.3, .05, .5, 0, -2.71, 1.16, .04), HITAM); K.ulang('gril_bilah', kotak(1.26, .03, .05, 0, 0, 0, .01), [1.0, 1.16, 1.32].map(z => [0, -2.74, z]), CAT('#8b9094')); DUA.forEach(([s, sd]) => K.add(`lampu_${sd}`, `${kotak(.26, .06, .34, s * .84, -2.7, 1.18, .03)}`, CAT('#efe6c4'))); bemper(K, 'bemper', -2.72, .74, 2.1, .26, C2); buritan(H, C2, .6, .92, 2.16); penembak(K, C2, 0, zR, { tinggi: .44 });
});
// Ciri: lapis baja di atas pikap besar: kap panjang miring, kabin rendah berjendela pipih, bak belakang tertutup menyatu melandai, spatbor lebar.
aset('mobil-taktis-ukraina-17', { nama: 'Mobil taktis pikap lapis baja Ukraina 2017', kelompok: TAKTIS, acuan: 'Novator (sasis F-550) (tinggi atap)', tahun: 2017, ukuran: [2.35, 6.5, 2.3] }, K => {
  const [C, C2] = UKR, ys = [-2.05, 1.6], zR = 2.28;
  const H = laps(K, C, C2, {
    sisi: [[-2.9, .74], [-3.08, .92], [-3.06, 1.42], [-2.85, 1.54], [-1.55, 1.7], [-.95, 2.18], [-.75, zR], [1.35, zR], [2.75, 2.0], [3.08, 1.7], [3.12, .94], [2.9, .74]], tampang: [[.7, .74], [.98, .9], [1.06, 1.16], [1.06, 1.6], [.86, zR + .003]], denah: [[.94, -3.08], [1.06, -2.6], [1.06, 3.12]], loreng: loreng(-3, 3, 2.4, ['#9a8b5c', '#2f3a2e'], [6, 2]), arch: ys.map(y => [y, .62, .68]), rangka: [-2.8, 2.9, .68, .4], roda: { x: .98, ys, R: .52, Wd: .32, gaya: 'mobil', suspensi: 'daun', pr: .56 },
    kacaDepan: [[-.44, .72, 1.98, .32, -1.2], [.44, .72, 1.98, .32, -1.2]], kacaSisi: [[-.42, .56, 1.96, .28], [.6, .56, 1.96, .28], [1.6, .4, 1.9, .22]], pintu: [[-.84, .1, .96, 2.16], [.18, 1.1, .96, 2.16]], radiator: [1.2, 1.2, .34, 6], lampu: [.86, -3.06, 1.2, .1, 0], ekor: [.94, 1.3], spion: [.96, -1.12, 1.74], antena: [[-.7, 1.2, zR - .02, 1.8]], injak: [-1.2, .9, 1.04, .2, .68], palka: [['palkas', [0, .3, zR], { p: .6, a: .6 }]], kisi: [[0, -2.3, .9, .5, 6]],
  });
  pitaSpat(K, 'spatbor', segiSpat(-2.05, .52, 1.2), .94, 1.17, C); pitaSpat(K, 'spatbor_belakang', segiSpat(1.6, .52, 1.2), .94, 1.17, C); bemper(K, 'bemper', -3.1, .82, 2.1, .28, HITAM); K.add('mg_tiang', silinder(.03, .24, 0, -.1, zR + .12, 'z', 10), BESI); K.add('mg', `${kotak(.08, .5, .11, 0, -.06, zR + .28, .01)} | add(${silinder(.018, .7, 0, -.62, zR + .29, 'y', 10)})`, SENJATA); buritan(H, C2, .5, .96, 1.62, 'satu');
});
// Ciri: sempit dan jangkung: hidung tumpul pendek, badan bersudut dengan pinggang menonjol, jendela segi enam kecil, pintu belakang, perut V.
aset('kendaraan-antiranjau-ukraina-14', { nama: 'Kendaraan antiranjau ramping Ukraina 2014', kelompok: RANJAU, acuan: 'Kozak-2 (tinggi atap)', tahun: 2014, ukuran: [1.95, 5.475, 2.3] }, K => {
  const [C, C2] = [CAT('#6b7159'), CAT('#595f48')], ys = [-1.68, 1.5], zR = 2.28;
  const H = laps(K, C, C2, {
    sisi: [[-2.4, .7], [-2.6, .9], [-2.58, 1.38], [-1.78, 1.56], [-1.2, 2.16], [-1.0, zR], [2.3, zR], [2.58, 2.0], [2.64, .94], [2.4, .7]], tampang: [[.3, .7], [.78, .98], [.93, 1.3], [.94, 1.42], [.72, zR + .003]], denah: [[.7, -2.6], [.94, -1.7], [.94, 2.3], [.84, 2.64]], arch: ys.map(y => [y, .56, .56]), roda: rodaM(.82, ys, .48, .28),
    kacaDepan: [[-.32, .54, 1.9, .36, -1.45], [.32, .54, 1.9, .36, -1.45]], pintu: [[-1.0, -.2, .96, 2.12], [-.1, .66, .96, 2.12, { sisi: 1 }]], radiator: [1.14, .8, .26, 5], lampu: [.64, -2.56, 1.08, .09, .02], ekor: [.74, 1.3], kait: [.38, -2.5, .8, 2.6, .8], spion: [.84, -1.36, 1.66], antena: [[-.56, 2.1, zR - .02, 1.8]], palka: duaPalka(zR, 1.2, { x: .32, p: .6, a: .46 }), injak: [-1.05, .7, .9, .16, .66],
  });
  DUA.forEach(([s, sd]) => [-.62, .4, 1.2, 1.95].forEach((y, i) => { H.tempel(`kaca${i}_${sd}`, prismaX([[y - .24, 1.8], [y - .14, 1.66], [y + .14, 1.66], [y + .24, 1.8], [y + .14, 1.96], [y - .14, 1.96]], s > 0 ? .4 : -3, s > 0 ? 3 : -.4), .035, KACA); H.tempel(`tembak${i}_${sd}`, `${silinder(.06, 9, 0, y, 1.56, 'x', 14)}`, .035, C2); }));
  bemper(K, 'bemper', -2.6, .8, 1.6, .2, C2); buritan(H, C2, .4, .98, 2.04, 'satu'); K.add('mg_tiang', silinder(.03, .24, 0, -.3, zR + .12, 'z', 10), BESI); K.add('mg', `${kotak(.08, .5, .11, 0, -.26, zR + .28, .01)} | add(${silinder(.018, .7, 0, -.82, zR + .29, 'y', 10)})`, SENJATA); tutup(K, 'palkag', [0, .3, zR], { bundar: true, p: .6, a: .3, cat: C2 });
});
// Ciri: truk lapis baja kabin di depan roda: muka datar tegak dengan kaca dua bidang besar, badan kotak panjang tinggi, kisi mesin di samping, roda truk besar.
aset('panser-angkut-ukraina-15', { nama: 'Truk lapis baja muka datar Ukraina 2015', kelompok: APC, acuan: 'Varta (sasis MAZ) (tinggi atap)', tahun: 2015, ukuran: [2.55, 6.9, 2.8] }, K => {
  const [C, C2] = UKR, ys = [-1.85, 1.95], zR = 2.78;
  const H = laps(K, C, C2, {
    sumur: [0, .2, zR], sisi: [[-3.1, .86], [-3.3, 1.04], [-3.32, 1.72], [-2.98, 2.62], [-2.8, zR], [3.1, zR], [3.34, 2.6], [3.34, 1.0], [3.1, .84]], tampang: [[.5, .84], [1.04, 1.16], [1.18, 1.46], [1.18, 1.8], [1.0, zR + .003]], denah: [[1.0, -3.32], [1.18, -2.9], [1.18, 3.34]], loreng: loreng(-3.3, 3.3, 2.8, ['#8b8055', '#2f3a2e'], [3, 7]),
    arch: ys.map(y => [y, .72, .74]), rangka: [-3.1, 3.1, .84, .4, .16], roda: { x: 1.07, ys, R: .62, Wd: .36, gaya: 'modern', suspensi: 'daun' }, kacaDepan: [[-.5, .82, 2.22, .5, -3.14], [.5, .82, 2.22, .5, -3.14]], kacaSisi: [[-2.36, .56, 2.2, .44], [-.5, .4, 2.24, .28], [.5, .4, 2.24, .28], [1.5, .4, 2.24, .28], [2.5, .4, 2.24, .28]], pintu: [[-2.76, -1.96, 1.2, 2.64], [-.95, -.05, 1.2, 2.64, { sisi: 1 }]], radiator: [1.36, 1.2, .4, 7], lampu: [.9, -3.34, 1.2, .1, 0], ekor: [1.04, 1.4], spion: [1.1, -2.8, 1.9], antena: [[-.8, 2.8, zR - .02, 1.9]], palka: duaPalka(zR, 1.9, { x: .44, p: .8 }), injak: [-2.0, .0, 1.14, .2, .96],
  });
  H.pelat('kisi_l', -1, [-1.1, -.2], [1.3, 1.9], .03, C2); kisi(K, 'kisi_mesin', -(H.x(-.65, 1.6) + .035), -.65, 1.6, .7, .42, C2, { bidang: 'samping', s: -1, bilah: 7 }); bemper(K, 'bemper', -3.34, .86, 2.3, .3, C2); buritan(H, C2, .9, 1.1, 2.6); penembak(K, C2, 0, zR); 
});
// Ciri: panser roda empat bermoncong truk bersudut dengan menara nirawak bermeriam 30 mm yang besar di atap, lampu segi, sisi berpintu lebar dan jendela tebal.
aset('kendaraan-antiranjau-rusia-19', { nama: 'Kendaraan antiranjau bermeriam 30 mm Rusia 2019', kelompok: RANJAU, acuan: 'K-4386 Typhoon-VDV', tahun: 2019, ukuran: [2.54, 6.0, 2.85] }, K => {
  const [C, C2] = RUS, ys = [-1.85, 1.75], zR = 2.2;
  const H = laps(K, C, C2, {
    sisi: [[-2.65, .76], [-2.9, .96], [-2.88, 1.36], [-2.6, 1.52], [-1.55, 1.64], [-1.12, 2.06], [-.95, zR], [2.65, zR], [2.9, 2.04], [2.92, .98], [2.65, .76]], tampang: [[.38, .76], [.98, 1.04], [1.16, 1.24], [1.18, 1.52], [.96, zR + .003]], denah: [[.98, -2.9], [1.18, -2.4], [1.18, 2.92]], arch: ys.map(y => [y, .68, .72]), roda: rodaM(1.08, ys, .61, .37),
    kacaDepan: [[-.46, .76, 1.88, .32, -1.34], [.46, .76, 1.88, .32, -1.34]], kacaSisi: [[-.62, .6, 1.84, .3], [.55, .5, 1.84, .28], [2.1, .4, 1.84, .24]], pintu: [[-1.04, -.12, 1.0, 2.08], [.12, 1.0, 1.0, 2.08]], radiator: [1.2, 1.1, .24, 6], ekor: [1.02, 1.4], kait: [.5, -2.8, .88, 2.88, .9], spion: [1.06, -1.3, 1.7], antena: [[-.8, 2.5, zR - .02, 1.9], [.8, 2.5, zR - .02, 1.9]], palka: [['palkas', [-.46, -.55, zR], { p: .5, a: .5 }]], kisi: [[0, -2.1, 1.0, .5, 6]], injak: [-1.1, .95, 1.14, .16, .78],
  });
  DUA.forEach(([s, sd]) => K.add(`lampu_${sd}`, prismaY([[s * .66, 1.22], [s * 1.0, 1.22], [s * 1.0, 1.4], [s * .74, 1.4]].slice()[s > 0 ? 'slice' : 'reverse'](), -2.92, -2.86), CAT('#efe6c4'))); bemper(K, 'bemper', -2.9, .86, 2.0, .22, C2); buritan(H, C2, .5, 1.04, 2.0, 'satu'); asapDua(K, .9, 1.7, zR);
  menaraSegi(K, { y: .55, z: zR, h: .3, C, C2, cincin: .62, panel: null, dasar: [.66, .7, .72, { hd: .6, cf: .36, hb: .8, cb: .2 }], atas: [.5, .5, .6, { hd: .6, cf: .26, hb: .8, cb: .16 }], senjata: { x: .1, y: -.2, z: .4, maju: .3, ruas: LARAS.otomatis(.026, 1.95), kal: .03, mantel: { w: .3, h: .3, d: .9 }, koaks: [.22, .02], bahan: SENJATA, naik: 1.0 }, bidikan: [[-.32, -.16, .26, .28, .36]] });
});
// Ciri: jip lapis baja besar beratap tinggi dengan pilar miring, moncong pendek menekuk, dua pintu per sisi berjendela trapesium, stasiun senapan dan rak.
aset('mobil-taktis-rusia-20', { nama: 'Mobil taktis moncong menekuk Rusia 2020', kelompok: TAKTIS, acuan: 'VPK Atlet (tinggi atap)', tahun: 2020, ukuran: [2.6, 5.7, 2.6] }, K => {
  const [C, C2] = RUS, ys = [-1.75, 1.55], zR = 2.58;
  const H = laps(K, C, C2, {
    sisi: [[-2.45, .8], [-2.72, 1.0], [-2.7, 1.5], [-2.4, 1.7], [-1.5, 1.84], [-1.05, 2.46], [-.88, zR], [2.35, zR], [2.68, 2.3], [2.76, 1.6], [2.76, 1.0], [2.5, .8]], tampang: [[.4, .8], [1.0, 1.1], [1.2, 1.34], [1.22, 1.72], [.98, zR + .003]], denah: [[1.0, -2.72], [1.22, -2.1], [1.22, 2.76]], loreng: loreng(-2.7, 2.7, 2.6, ['#8b8060', '#33392f'], [4, 8]), arch: ys.map(y => [y, .66, .76]), roda: rodaM(1.11, ys, .59, .37),
    kacaDepan: [[-.48, .78, 2.18, .44, -1.28], [.48, .78, 2.18, .44, -1.28]], pintu: [[-.98, -.02, 1.1, 2.46], [.1, 1.02, 1.1, 2.46]], radiator: [1.28, 1.1, .3, 5], lampu: [.9, -2.72, 1.22, .11, 0], ekor: [1.06, 1.5], kait: [.5, -2.64, .92, 2.72, .92], spion: [1.12, -1.3, 1.92], antena: [[-.8, 2.2, zR - .02, 1.9]], palka: [['palkas', [-.44, -.5, zR], { p: .5, a: .5 }], ['palkaa', [0, 1.7, zR], { p: .7, a: .9 }]], kisi: [[0, -2.0, .9, .5, 6]], injak: [-1.0, .95, 1.18, .18, .84],
  });
  DUA.forEach(([s, sd]) => [[[-.86, 1.92], [-.6, 2.34], [-.12, 2.34], [-.12, 1.92]], [[.2, 1.92], [.2, 2.34], [.86, 2.34], [.94, 1.92]], [[1.3, 1.92], [1.36, 2.34], [2.0, 2.3], [2.2, 1.92]]].forEach((p, i) => H.tempel(`kaca${i}_${sd}`, prismaX(p, s > 0 ? .4 : -3, s > 0 ? 3 : -.4), .035, KACA)));
  bemper(K, 'bemper', -2.74, .92, 2.2, .26, C2); buritan(H, C2, .5, 1.1, 2.3, 'satu'); stasiun(K, .1, .4, zR, C2, { k: .95 }); asapDua(K, .92, -.7, zR, { jumlah: 3 });
});
if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-roda-24.mjs', ASET); else daftarkan(ASET);
