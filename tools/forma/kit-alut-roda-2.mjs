// Kit alutsista: jip, mobil taktis, buggy, pikap bersenjata, motor, dan sepeda lapangan (kendaraan ringan beroda ban).
// Meter ukuran asli · depan = −y · tapak z = 0 · sisi l = x negatif, r = x positif · tanpa lambang/angka/tulisan.
// Alat keluarganya (Badan, Kaca, roda, isiKabin, menara, …) ada di kit-alut-roda.mjs. Truk: kit-alut-roda-3.mjs.
// PART: roda fl fr rl rr (motor: f r) · kaca (x, + = rebah ke kap) · pintu* (y) · setang (y) · senjata menara (y) + laras (x)
import {
  kotak, silinder, bola, pipa, prismaX, prismaY, prismaZ, pita, loftZ, loftY, bubut, bubutY, bubutX, telur, deret, lingkar, DUA, f, P, cr, rrect, susut, potong,
  CAT, M, hex, KARET, BESI, BAJA_TUA, HITAM, SENJATA, KROM, KACA, LAMPU, LAMPU_MERAH, KAYU, GAGANG, KANVAS, KANVAS_TUA, KULIT, TALI, BENING, KREM,
  senapanMesin, pegangan, jeriken, gulungan, alatSamping, kabelDerek, kait, antena, kursi, kemudi, papanJarum, pedal, tuas, petiPeluru, ransel, tulis, rantai, rodaTank, rodaGigi, radio, lengkung, pemadam, kotakAlat, penampang,
} from './alat-perang.mjs';
import {
  buat, daftarkan, gabung, W, cermin, Badan, Kaca, segi, belang, pitaLoreng, roda, semuaRoda, tutup, asap, lampuKotak, lampuBulat, lampuBelakang, kisi, knalpot, spion, sekel, peti, rak, injakan, meriam, menara, menaraSegi, denahMenara,
  bidik, stasiun, cincinTembak, isiKabin, umum, spatbor, spatborKotak, badanKaca, pintuJendela, bangkuDua, bemper, lampuPasang, LARAS, tabungRudal,
} from './kit-alut-roda.mjs';

export const ASET = {};
export const DATA = {};
const aset = buat(DATA, ASET);
const JIP = 'Jip & mobil lapangan', TAKTIS = 'Mobil taktis lapis baja ringan', PIKAP = 'Pikap & buggy bersenjata', MOTOR = 'Motor & sepeda lapangan';

/* ---------- ALAT KENDARAAN RINGAN ---------- */
/** kaca depan lipat (part r_kaca): engsel di (y,z); w lebar, h tinggi, miring derajat; ruas = jumlah kaca */
function kacaLipat(K, { y, z, w, h, miring = 10, cat, ruas = 2, tebal = .032, wiper = true }) {
  const T = b => `${b} | rot(${-miring},0,0) | move(0,${f(y)},${f(z)})`, g = .05, L = (w - g * (ruas + 1)) / ruas, xs = Array.from({ length: ruas }, (_, i) => -w / 2 + g + L / 2 + i * (L + g));
  K.add('r_kaca_bingkai', T(`${prismaY(rrect(w / 2, h / 2, .02, .06, 3).map(([a, b]) => [a, b + h / 2]), -tebal / 2, tebal / 2)}${xs.map(x => ` | cut(${kotak(L, .2, h - .11, x, 0, h / 2 + .01, .015)})`).join('')}`), cat);
  K.add('r_kaca_bening', T(gabung(xs.map(x => kotak(L + .008, .006, h - .1, x, 0, h / 2 + .01)))), BENING);
  if (wiper) K.add('r_kaca_wiper', T(gabung(xs.map(x => kotak(.012, .012, h * .55, x + L * .1, -tebal / 2 - .012, h * .42, 0, [0, 24, 0])))), HITAM);
  K.add('kaca_engsel', gabung(DUA.map(([s]) => kotak(.05, .07, .07, s * w * .42, y, z, .01))), BESI);
  K.poros('kaca', 0, y, z, ['x', 0, 1.65]);
}
/** bak badan terbuka: badan berongga yang atapnya dipotong; g = siluet Badan; buka = [y0,y1,lebar] bukaan atas */
function bakTerbuka(K, g, C, { tebal = .03, rongga, atas, lubang = [], ...o } = {}) {
  const H = new Badan(K, 'H', g);
  H.jadi('badan', C, { tebal, rongga, lubang: [...atas, ...lubang], bibir: null, ...o }); return H;
}
const rangka = (K, y0, y1, z, x = .34, h = .11) => K.add('rangka', `${gabung(DUA.map(([s]) => kotak(.07, y1 - y0, h, s * x, (y0 + y1) / 2, z)))} | add(${gabung([.12, .5, .88].map(t => kotak(2 * x, .07, h * .8, 0, y0 + (y1 - y0) * t, z)))})`, HITAM);
const serepBan = (K, n, [x, y, z], R, W, sb, cat) => { const T = sb === 'y' ? ' | rot(90,0,0)' : sb === 'x' ? ' | rot(0,90,0)' : ''; K.add(n, `${bubut([[R * .58, -W * .4], [R * .86, -W / 2], [R, -W * .3], [R, W * .3], [R * .86, W / 2], [R * .58, W * .4], [R * .58, -W * .4]], 26)}${T} | move${P(x, y, z)}`, KARET); K.add(`${n}_naf`, `${bubut([[0, -W * .25], [R * .6, -W * .25], [R * .6, W * .3], [R * .5, W * .1], [R * .2, W * .2], [0, W * .2]], 20)}${T} | move${P(x, y, z)}`, cat); };
/** tenda kanvas melengkung di atas bak/kabin: part r_tenda (bisa disembunyikan) */
export function tenda(K, { w, y0, y1, z0, z1, bahan = KANVAS, rusuk = 4, tutupDepan = true, tutupBelakang = false, lengkungan = .16, n = 'tenda', jendela = null, tali = true }) {
  const luar = d => [[-w / 2 + d, z0 - (d ? .1 : 0)], [-w / 2 + d, z1 - lengkungan - d * .3], ...cr([[-w / 2 + d, z1 - lengkungan - d * .3], [-w * .4 + d * .6, z1 - lengkungan * .3 - d], [0, z1 - d], [w * .4 - d * .6, z1 - lengkungan * .3 - d], [w / 2 - d, z1 - lengkungan - d * .3]], 3).slice(1), [w / 2 - d, z0 - (d ? .1 : 0)]];
  K.add(`r_${n}_kain`, `${prismaY(luar(0), y0, y1)} | cut(${prismaY(luar(.02), tutupDepan ? y0 + .02 : y0 - .1, tutupBelakang ? y1 - .02 : y1 + .1)})${jendela ? ` | cut(${jendela})` : ''}`, bahan);
  const jalur = luar(.012).slice(0).map(([x, z]) => [x, z]);
  deret(y0 + .06, y1 - .06, rusuk).forEach((y, i) => K.add(`r_${n}_rusuk${i}`, pipa(luar(-.006).map(([x, z]) => [x, y, z]), .014), bahan));
  if (tali) DUA.forEach(([s, sd]) => K.ulang(`r_${n}_tali_${sd}`, pipa([[0, 0, .1], [s * .012, 0, -.08]], .008), deret(y0 + .2, y1 - .2, rusuk + 1).map(y => [s * (w / 2 + .01), y, z0]), TALI));
  if (!tutupBelakang) K.add(`r_${n}_gulung`, `${silinder(.05, w * .8, 0, y1 - .02, z1 - .09, 'x', 12)}`, bahan);
  K.D.buka = [...new Set([...(K.D.buka || []), n])];
}
// jok sepasang + setir + dasbor ringkas untuk mobil terbuka
const jok2 = (K, x, y, z, lantai, o = {}) => DUA.map(([s]) => [s * x, y, z, (s > 0) === !!o.kanan ? 'sopir' : 'penumpang']);
// alur pelat bak: garis timbul di sisi
const alur = (H, n, s, y0, y1, zs, C, l = .028, t = .012) => zs.forEach((z, i) => H.pelat(`${n}${i}`, s, [y0, y1], [z - l / 2, z + l / 2], t, C, 0));

/* ---------- JIP & MOBIL LAPANGAN ---------- */
// Ciri: badan bak bersegi berpelat alur, hidung menurun dengan ban serep di atasnya, empat pintu rendah, kap kanvas terlipat, roda kecil rapat.
aset('jip-jerman-40', { nama: 'Mobil lapangan Jerman 1940', kelompok: JIP, acuan: 'VW Typ 82 Kübelwagen', tahun: 1940, ukuran: [1.6, 3.74, 1.65] }, K => {
  const C = CAT('#a18a5c'), C2 = CAT('#8b7750'), R = .345, ys = [-1.2, 1.2];
  const H = bakTerbuka(K, { sisi: [[-1.5, .4], [-1.74, .58], [-1.66, .78], [-1.0, .98], [-.62, 1.04], [1.02, 1.04], [1.32, .98], [1.72, .74], [1.78, .54], [1.5, .38]], tampang: [[.56, .38], [.66, .5], [.68, 1.042]], denah: [[.38, -1.74], [.5, -1.0], [.66, -.62], [.66, .8], [.56, 1.25], [.48, 1.78]] }, C,
    { rongga: kotak(9, 1.6, 1.2, 0, .22, 1.02), atas: [kotak(1.24, 1.5, 1, 0, .22, 1.3)], lubang: DUA.flatMap(([s]) => [[-.34, .24], [.36, .92]].map(([a, b]) => prismaX(segi(a, b, .9, 1.3, .06), s > 0 ? .5 : -1, s > 0 ? 1 : -.5))) });
  rangka(K, -1.5, 1.5, .37, .24, .08);
  DUA.forEach(([s, sd]) => {
    ys.forEach((y, i) => { roda(K, (i ? 'r' : 'f') + sd, s, s * .68, y, R, .16, { cat: C2, gaya: 'mobil', pr: .66, gigi: 18 }); });
    spatbor(K, `spatbor_depan_${sd}`, s, -1.2, R, .44, [.4, .8], C, { a0: 20, a1: 160 }); spatbor(K, `spatbor_belakang_${sd}`, s, 1.2, R, .44, [.46, .8], C, { a0: 15, a1: 165 });
    H.pintu(`pintua${sd}`, s, [-.36, .28], [.5, .9], C2, { engsel: 'belakang', t: .016 }); H.pintu(`pintub${sd}`, s, [.33, .92], [.5, .9], C2, { engsel: 'depan', t: .016 });
    [[-.28, .2], [.41, .84]].forEach(([a, b], i) => [.6, .7, .8].forEach(z => K.add(`r_pintu${'ab'[i]}${sd}_alur`, `${H.t(-.03)} | intersect(${prismaX([[a, z - .014], [b, z - .014], [b, z + .014], [a, z + .014]], s > 0 ? .3 : -1, s > 0 ? 1 : -.3)}) | cut(${H.t(-.01)})`, C2)));
    alur(H, `alur_depan_${sd}`, s, -.95, -.45, [.62, .74, .86], C2); lampuBulat(K, `lampu_${sd}`, s * .52, -1.42, .94, .085, C2, { kaki: .16 }); lampuBelakang(K, `lampu_belakang_${sd}`, s * .4, 1.76, .72, { w: .06, h: .1 });
    K.add(`rumah_kaca_${sd}`, kotak(.03, .1, .16, s * .62, -.6, 1.08, .006), C2);
  });
  serepBan(K, 'serep', [0, -1.18, 1.06], .33, .15, 'z', C2);
  K.add('kap_mesin', `${kotak(.7, .012, .4, 0, 0, 0)} | rot(-59,0,0) | move(0,1.53,.875)`, C2); K.ulang('kap_celah', kotak(.018, .02, .14, 0, 0, 0, 0, [-59, 0, 0]), deret(-.24, .24, 7).map(x => [x, 1.5, .9]), HITAM);
  isiKabin(K, { jok: [[-.32, .02, .66, 'sopir'], [.32, .02, .66, 'penumpang']], lantai: .42, setir: [-.32, -.36, .96, .2], dasbor: { y: -.52, z: .92, w: 1.16, h: .16, d: .1 }, w: .44, sandar: .42, tuasDi: [0, -.16, .43] });
  K.add('bangku', `${kotak(1.12, .42, .1, 0, .74, .63, .035)} | add(${kotak(1.12, .08, .4, 0, .95, .86, .03, [-10, 0, 0])})`, KANVAS_TUA); K.duduk(-.3, .72, .68, 'penumpang belakang kiri'); K.duduk(.3, .72, .68, 'penumpang belakang kanan');
  K.add('tenda_lipat', `${gabung([[1.16, 1.1, .075], [1.24, 1.14, .06], [1.18, 1.22, .055]].map(([y, z, r]) => silinder(r, 1.3, 0, y, z, 'x', 12)))}`, KANVAS); K.add('tenda_rangka', pipa([[-.66, .9, 1.02], [-.68, 1.14, 1.2], [.68, 1.14, 1.2], [.66, .9, 1.02]], .014), BESI);
  kacaLipat(K, { y: -.6, z: 1.06, w: 1.26, h: .5, miring: 12, cat: C2, ruas: 1 });
  K.taruh('senapan_kaleng', [.6, .3, .44], 90, petiPeluru(false)); K.add('bemper', pipa([[-.6, -1.62, .56], [-.55, -1.78, .52], [.55, -1.78, .52], [.6, -1.62, .56]], .025), C2); jeriken(K, 'jeriken', .72, -.62, .5, C2);
});
// Ciri: bak mandi bulat tanpa pintu, lambung perahu, baling-baling lipat di buntut, dayung di sisi, ban serep di hidung.
aset('jip-amfibi-jerman-42', { nama: 'Mobil amfibi Jerman 1942', kelompok: JIP, acuan: 'VW Typ 166 Schwimmwagen', tahun: 1942, ukuran: [1.48, 3.83, 1.62] }, K => {
  const C = CAT('#a18a5c'), C2 = CAT('#8b7750'), R = .36, ys = [-1.02, .98];
  // lambung bulat: penampang membesar dari haluan ke tengah
  const st = [[-1.86, .3, .82, .2, .14], [-1.7, .42, .84, .3, .24], [-1.3, .54, .92, .4, .38], [-.7, .62, .98, .44, .48], [.0, .66, .96, .44, .5], [.9, .64, .94, .46, .5], [1.4, .58, .9, .44, .42], [1.68, .46, .86, .34, .3], [1.78, .34, .84, .24, .2]];
  const badan = d => loftY(st.map(([y, a, zc, , tb]) => [y + (y < -1.8 ? d : y > 1.7 ? -d : 0), penampang(Math.max(a - d, .05), Math.max(.12 - d, .02), Math.max(tb - d, .03), zc, 5, 2.6, 24)]));
  K.temp('bd', badan(0));
  K.add('badan', `_bd | cut(${badan(.03)} | intersect(${kotak(3, 1.75, 2, 0, .3, 1.3)})) | cut(${prismaZ(rrect(.56, .82, .2, .2, 4).map(([x, y]) => [x, y + .3]), .9, 1.6)})`, C);
  K.add('bibir', pipa([...rrect(.57, .83, .2, .2, 4).map(([x, y]) => [x, y + .3, 1.075]), [rrect(.57, .83, .2, .2, 4)[0][0], rrect(.57, .83, .2, .2, 4)[0][1] + .3, 1.075]], .022), C2);
  K.add('haluan_rusuk', `_bd | scale(1.012,1.004,1.02) | intersect(${gabung([-.24, 0, .24].map(x => kotak(.03, .9, 2, x, -1.35, 1.4)))}) | cut(_bd)`, C2);
  DUA.forEach(([s, sd]) => {
    ys.forEach((y, i) => roda(K, (i ? 'r' : 'f') + sd, s, s * .64, y, R, .18, { cat: C2, gaya: 'mobil', pr: .6, gigi: 18 }));
    ys.forEach((y, i) => K.add(`ruang_roda_${sd}${i}`, `${silinder(.4, .02, s * .5, y, R + .03, 'x', 24)}`, HITAM));
    ys.forEach((y, i) => spatbor(K, `spatbor_${i ? 'belakang' : 'depan'}_${sd}`, s, y, R + .02, .43, [.42, .74], C, { a0: i ? 5 : 15, a1: i ? 165 : 175 }));
    K.add(`pijakan_${sd}`, `${kotak(.14, 1.1, .03, s * .66, -.02, .62, .01)}`, C2);
    lampuBulat(K, `lampu_${sd}`, s * .4, -1.34, 1.16, .075, C2, { kaki: .12 }); lampuBelakang(K, `lampu_belakang_${sd}`, s * .3, 1.72, 1.0, { w: .05, h: .09 });
  });
  serepBan(K, 'serep', [0, -1.36, 1.12], .33, .15, 'z', C2);
  // dayung, kapak, baling-baling lipat (part air) + pelindung
  K.add('dayung', `${pipa([[.7, -.62, .84], [.72, .5, .86]], .018)} | add(${kotak(.02, .36, .16, .722, .62, .86, .01)})`, KAYU); K.ulang('dayung_klem', kotak(.05, .04, .07), [[.68, -.4, .845], [.68, .3, .855]], BESI);
  K.add('buritan_tiang', `${kotak(.08, .14, .62, 0, 1.82, .72, .02)} | add(${pipa([[-.26, 1.72, 1.0], [-.26, 1.98, .62], [.26, 1.98, .62], [.26, 1.72, 1.0]], .018)})`, C2);
  K.add('r_air_bilah', `${gabung([0, 1, 2].map(i => `${kotak(.09, .015, .17, 0, 0, .1, 0, [0, 0, 32])} | rot(0,${i * 120},0)`))} | add(${bola(.045, .07, .045)}) | move(0,1.92,.5)`, BESI); K.poros('air', 0, 1.92, .5, ['z', 0, 6.28]);
  K.add('knalpot', `${bubut([[0, -.22], [.05, -.22], [.065, -.16], [.065, .16], [.05, .22], [0, .22]], 14)} | rot(0,90,0) | move(0,1.5,1.12) | add(${pipa([[.2, 1.5, 1.12], [.34, 1.5, 1.12], [.36, 1.52, 1.02]], .022)})`, BAJA_TUA);
  isiKabin(K, { jok: [[-.3, -.02, .7, 'sopir'], [.3, -.02, .7, 'penumpang']], lantai: .5, setir: [-.3, -.34, 1.0, .19], dasbor: { y: -.5, z: .96, w: .98, h: .14, d: .1 }, w: .42, sandar: .4, tuasDi: [0, -.2, .51], lantaiKotak: [.7, 1.4, .02, 0, .28, .49] });
  K.add('bangku', `${kotak(1.0, .4, .1, 0, .72, .67, .035)} | add(${kotak(.96, .08, .34, 0, .92, .88, .03, [-10, 0, 0])})`, KANVAS_TUA); K.duduk(-.27, .7, .72, 'penumpang belakang kiri'); K.duduk(.27, .7, .72, 'penumpang belakang kanan');
  K.add('tenda_lipat', `${silinder(.075, 1.06, 0, 1.2, 1.12, 'x', 12)} | add(${silinder(.06, 1.0, 0, 1.3, 1.1, 'x', 12)})`, KANVAS);
  kacaLipat(K, { y: -.54, z: 1.07, w: 1.12, h: .48, miring: 14, cat: C2, ruas: 1 });
});
// Ciri: lebih besar dari jip, kap datar, gril berbatang tegak, derek di bemper, bak barang berbangku kayu, ban besar berkembang.
aset('mobil-angkut-senjata-42', { nama: 'Mobil angkut senjata Amerika', kelompok: JIP, acuan: 'Dodge WC-52', tahun: 1942, ukuran: [2.1, 4.47, 2.07] }, K => {
  const C = W.zaitun, C2 = W.zaitun2, R = .42, ys = [-1.18, 1.32];
  rangka(K, -2.0, 2.05, .58, .38, .13); semuaRoda(K, { x: .82, ys, R, Wd: .24, cat: C2, gaya: 'lama', suspensi: 'daun', pr: .56 });
  const M1 = new Badan(K, 'M', { sisi: [[-1.72, .62], [-1.76, 1.2], [-1.66, 1.28], [-.5, 1.32], [-.5, .62]], tampang: [[.44, .62], [.5, 1.1], [.44, 1.27], [.3, 1.322]], denah: [[.42, -1.76], [.5, -.9], [.58, -.5]] }); M1.jadi('kap', C);
  K.add('gril', gabung([...deret(-.36, .36, 9).map(x => pipa([[x, -1.8, .7], [x, -1.83, .95], [x, -1.8, 1.2]], .014)), pipa([[-.42, -1.8, .72], [.42, -1.8, .72]], .018), pipa([[-.42, -1.81, 1.18], [.42, -1.81, 1.18]], .018)]), C2); K.add('radiator', kotak(.76, .03, .5, 0, -1.76, .94), HITAM);
  const T = bakTerbuka(K, { sisi: [[-.5, .62], [-.5, 1.3], [-.36, 1.36], [-.2, 1.1], [.42, 1.06], [.5, 1.3], [2.1, 1.3], [2.12, .72], [.4, .66]], tampang: [[.8, .62], [.82, 1.362]], denah: [[.72, -.5], [.82, -.3], [.82, 2.12]], arch: [{ y: 1.32, r: .5, z: R, xin: .62, tinggi: .5, gaya: 'trapesium' }] }, C, { tebal: .03, rongga: kotak(9, 2.5, 1.2, 0, .84, 1.36), atas: [kotak(1.54, 2.46, 1, 0, .84, 1.6)] });
  DUA.forEach(([s, sd]) => {
    K.add(`spatbor_${sd}`, prismaX(pita(cr([[-1.8, .72], [-1.72, .94], [-1.5, 1.04], [-.86, 1.04], [-.66, .9], [-.48, .64]], 3), .025), s > 0 ? .46 : -1.02, s > 0 ? 1.02 : -.46), C); K.add(`injakan_${sd}`, kotak(.22, .8, .03, s * .92, -.08, .62, .008), C2);
    K.add(`spatbor_belakang_${sd}`, kotak(.24, 1.1, .025, s * .93, 1.32, .98, .006), C); lampuBulat(K, `lampu_${sd}`, s * .68, -1.56, 1.18, .1, C2, { kaki: .08, jaga: true }); lampuBelakang(K, `lampu_belakang_${sd}`, s * .62, 2.13, .86, { w: .07, h: .12 });
    K.add(`bangku_${sd}`, `${gabung([.0, .11, .22].map(d => kotak(.09, 1.42, .03, s * (.7 - d), 1.34, 1.16, .006)))} | add(${gabung([.75, 1.9].map(y => pipa([[s * .5, y, .68], [s * .5, y, 1.14]], .016)))})`, KAYU); [.95, 1.65].forEach((y, i) => K.duduk(s * .6, y, 1.18, `pasukan ${s < 0 ? 'kiri' : 'kanan'} ${i + 1}`, -s * Math.PI / 2));
    K.add(`pagar_${sd}`, pipa([[s * .82, .52, 1.3], [s * .82, .52, 1.52], [s * .82, 2.06, 1.52], [s * .82, 2.06, 1.3]], .016), C2); jeriken(K, `jeriken_${sd}`, s * .92, .1, .64, C2);
  });
  bemper(K, 'bemper', -2.0, .66, 1.7, .2, C2); K.add('derek', `${silinder(.09, .5, 0, -1.92, .86, 'x', 16)} | add(${kotak(.1, .22, .26, -.3, -1.92, .86, .02)}) | add(${kotak(.08, .22, .24, .28, -1.92, .86, .02)})`, BESI); K.add('bemper_belakang', kotak(1.6, .08, .12, 0, 2.2, .66, .02), C2);
  isiKabin(K, { jok: [[-.4, .08, 1.02, 'sopir'], [.4, .08, 1.02, 'penumpang']], lantai: .68, setir: [-.4, -.24, 1.36, .21], dasbor: { y: -.4, z: 1.24, w: 1.4, h: .18, d: .08 }, sandar: .44, tuasDi: [0, -.1, .69] });
  kacaLipat(K, { y: -.48, z: 1.32, w: 1.5, h: .6, miring: 8, cat: C, ruas: 2 }); K.add('tenda_lipat', silinder(.07, 1.5, 0, .5, 1.42, 'x', 12), KANVAS); serepBan(K, 'serep', [-1.0, .52, 1.12], .4, .2, 'x', C2);
  K.D.titik.duduk.sort(() => 0); K.isi = K.isi.filter(q => !/^jeriken_l/.test(q.nama || ''));
});
// Ciri: badan aluminium datar bermuka gril kotak, warna merah muda gurun, tanpa pintu dan tanpa atap, penuh jeriken, senapan mesin kembar, tabung asap.
aset('jip-patroli-gurun-68', { nama: 'Jip patroli gurun merah muda', kelompok: JIP, acuan: 'Land Rover 109 "Pink Panther"', tahun: 1968, ukuran: [1.75, 4.75, 1.95] }, K => {
  const C = W.pink, C2 = CAT('#a8867a'), R = .42, ys = [-1.38, 1.38];
  rangka(K, -2.1, 2.2, .56, .36, .13); semuaRoda(K, { x: .7, ys, R, Wd: .22, cat: C2, gaya: 'lama', suspensi: 'daun', pr: .52 });
  const H = bakTerbuka(K, { sisi: [[-2.0, .62], [-2.02, 1.16], [-1.94, 1.2], [-.62, 1.24], [-.5, 1.28], [-.44, .92], [.3, .92], [.38, 1.2], [2.2, 1.2], [2.22, .66]], tampang: [[.76, .62], [.82, .78], [.82, 1.05], [.76, 1.282]], denah: [[.78, -2.02], [.82, -1.9], [.82, 2.22]], arch: ys.map(y => ({ y, r: .54, z: R, xin: .54, tinggi: .5, gaya: 'trapesium' })) }, C, { tebal: .03, rongga: kotak(9, 2.72, 1.2, 0, .86, 1.28), atas: [kotak(1.5, 2.68, 1, 0, .86, 1.5)] });
  H.tempel('kap', kotak(1.0, 1.3, 2, 0, -1.28, 1.5), .02, C2); K.add('radiator', kotak(.86, .03, .4, 0, -2.03, .94), HITAM); K.add('gril', gabung([...deret(.78, 1.1, 6).map(z => kotak(.84, .014, .02, 0, -2.055, z)), ...deret(-.36, .36, 7).map(x => kotak(.016, .014, .36, x, -2.055, .94))]), C2);
  DUA.forEach(([s, sd]) => {
    lampuBulat(K, `lampu_${sd}`, s * .6, -2.06, .96, .09, C2); lampuBelakang(K, `lampu_belakang_${sd}`, s * .68, 2.23, .86, { w: .07, h: .12 }); asap(K, `asap_${sd}`, s * .66, -2.1, .72, s, { jumlah: 3, r: .03, L: .14, ruang: .08, cat: C2 }); asap(K, `asap_belakang_${sd}`, s * .74, 2.26, 1.14, s, { jumlah: 2, r: .03, L: .14, arah: 140, cat: C2 });
    K.add(`senapan_sarung_${sd}`, `${kotak(.07, .8, .14, s * .8, -1.2, 1.28, .03)}`, KULIT); K.ulang(`jeriken_sisi_${sd}`, kotak(.16, .34, .44, 0, 0, 0, .04), [.62, 1.0].map(y => [s * .62, y, .98]), C2); K.add(`jaring_${sd}`, silinder(.09, .9, s * .84, 1.25, 1.3, 'y', 12), KANVAS);
  });
  K.add('bemper', kotak(1.6, .1, .16, 0, -2.16, .66, .02), C2); serepBan(K, 'serep', [0, -1.3, 1.36], .4, .2, 'z', C2);
  isiKabin(K, { jok: [[.42, .02, .96, 'sopir'], [-.42, .02, .96, 'komandan']], lantai: .66, setir: [.42, -.32, 1.3, .2], dasbor: { y: -.5, z: 1.2, w: 1.4, h: .16, d: .08 }, sandar: .4, tuasDi: [0, -.2, .67] });
  // jok penembak belakang + senapan mesin kembar di tiang
  K.taruh('jok_belakang', [0, 1.7, 1.02], 0, kursi({ h: .34, w: .44, d: .4, sandar: .34, bahan: KANVAS_TUA })); K.duduk(0, 1.7, 1.02, 'penembak');
  K.add('r_menara_tiang', `${silinder(.05, .62, 0, .72, .98, 'z', 14)} | add(${pipa([[-.16, .72, 1.34], [-.16, .72, 1.28], [.16, .72, 1.28], [.16, .72, 1.34]], .02)})`, BESI); K.poros('menara', 0, .72, .7, ['y', -3.14, 3.14]);
  const mg = x => `${kotak(.07, .5, .11, x, .72, 1.46, .012)} | add(${bubutY([[0, 0], [.026, 0], [.026, .42], [.014, .43], [.014, .52], [.024, .6], [0, .6]], x, .48, 1.47, 12)}) | add(${kotak(.03, .16, .1, x, 1.04, 1.43, .01)})`; K.add('r_laras_senapan', `${mg(-.12)} | add(${mg(.12)}) | add(${kotak(.3, .1, .05, 0, .72, 1.38)})`, SENJATA); K.add('r_laras_peluru', `${kotak(.14, .24, .18, -.28, .74, 1.42, .012)} | add(${kotak(.14, .24, .18, .28, .74, 1.42, .012)})`, W.zaitun2); K.poros('laras', 0, .72, 1.38, ['x', -.6, .2], 'menara');
  K.add('senapan_depan_tiang', silinder(.018, .3, -.5, -.42, 1.42, 'z', 10), BESI); K.add('senapan_depan', `${kotak(.05, .4, .09, -.5, -.42, 1.6, .012)} | add(${bubutY([[0, 0], [.018, 0], [.014, .5], [.024, .52], [0, .56]], -.5, -.6, 1.61, 10)})`, SENJATA);
  gulungan(K, 'gulung_a', .1, 2.05, 1.32, 1.1, .11, KANVAS); K.taruh('muatan', [.36, 1.2, .7], 0, petiPeluru(false)); K.taruh('muatan', [-.36, 1.25, .7], 0, petiPeluru(false)); antena(K, 'antena', .74, .42, 1.18, 1.8); K.add('kompas', `${silinder(.05, .02, 0, -.56, 1.29, 'z', 16)} | add(${silinder(.006, .06, 0, -.56, 1.33, 'z', 6)})`, KROM);
});
// Ciri: kotak tinggi berhidung datar, gril celah tegak, empat pintu berkaca, atap kanvas menyambung ke belakang, ban serep di pintu belakang.
aset('jip-soviet-72', { nama: 'Jip Soviet beratap kanvas', kelompok: JIP, acuan: 'UAZ-469', tahun: 1972, ukuran: [1.79, 4.03, 2.02] }, K => {
  const C = W.soviet, C2 = W.soviet2, R = .39, ys = [-1.2, 1.18], pa = segi(-.36, .22, 1.22, 1.66, .05), pb = segi(.34, .86, 1.22, 1.66, .05);
  const H = badanKaca(K, { sisi: [[-1.86, .5], [-1.9, 1.06], [-1.8, 1.12], [-.72, 1.18], [-.48, 1.78], [-.4, 1.84], [1.74, 1.84], [1.86, 1.76], [1.9, 1.12], [1.88, .56]], tampang: [[.74, .5], [.82, .62], [.82, 1.12], [.7, 1.842]], denah: [[.74, -1.9], [.82, -1.7], [.82, 1.9]], arch: ys.map(y => ({ y, r: .47, z: R, xin: .56, tinggi: .46 })) }, C, C2, { tebal: .03, rongga: kotak(9, 2.44, 1.8, 0, .64, 1.4), lubang: [] },
    J => J.depan(segi(-.62, -.03, 1.28, 1.72), -.3).depan(segi(.03, .62, 1.28, 1.72), -.3).samping(pa, { part: 'pintua' }).samping(pb, { part: 'pintub' }).samping(segi(1.02, 1.6, 1.24, 1.64, .06)).belakang(segi(-.5, .5, 1.3, 1.64), 1.6));
  // atap kanvas membungkus dari kaca depan sampai buntut
  H.tempel('kanvas', `${kotak(3, 2.36, .34, 0, .76, 1.87)} | add(${kotak(3, .98, .8, 0, 1.44, 1.56)}) | cut(${prismaX(segi(1.02, 1.6, 1.24, 1.64, .06), -3, 3)}) | cut(${prismaY(segi(-.5, .5, 1.3, 1.64), 1.5, 3)})`, .022, KANVAS); K.ulang('kanvas_rusuk', kotak(1.3, .03, .02, 0, 0, 0), [[0, .28, 1.868], [0, .94, 1.868], [0, 1.6, 1.868]], KANVAS_TUA);
  rangka(K, -1.8, 1.8, .48, .36, .12); semuaRoda(K, { x: .73, ys, R, Wd: .22, cat: C2, gaya: 'lama', suspensi: 'daun', pr: .54 });
  pintuJendela(H, 'pintua', [-.46, .28], [.62, 1.74], pa, C); pintuJendela(H, 'pintub', [.3, .92], [.62, 1.74], pb, C);
  isiKabin(K, { jok: [[-.38, .02, .82, 'sopir'], [.38, .02, .82, 'penumpang']], lantai: .56, setir: [-.38, -.34, 1.16, .2], dasbor: { y: -.52, z: 1.1, w: 1.36, h: .2, d: .12 }, sandar: .46, tuasDi: [0, -.14, .57], lantaiKotak: [1.1, 2.3, .02, 0, .66, .55] });
  K.add('bangku', `${kotak(1.2, .42, .1, 0, .94, .79, .035)} | add(${kotak(1.2, .08, .46, 0, 1.18, 1.04, .03, [-10, 0, 0])})`, KULIT); K.duduk(-.34, .92, .84, 'penumpang belakang kiri'); K.duduk(.34, .92, .84, 'penumpang belakang kanan');
  K.add('radiator', kotak(.62, .03, .3, 0, -1.9, .88), HITAM); K.add('gril', gabung(deret(-.27, .27, 9).map(x => kotak(.03, .02, .3, x, -1.92, .88, .004))), C2);
  DUA.forEach(([s, sd]) => { lampuBulat(K, `lampu_${sd}`, s * .54, -1.92, .9, .095, C2); K.add(`lampu_sein_${sd}`, silinder(.035, .03, s * .54, -1.91, .7, 'y', 12), LAMPU); lampuBelakang(K, `lampu_belakang_${sd}`, s * .72, 1.9, .84, { w: .07, h: .16 }); spion(K, `spion_${sd}`, s, s * .78, -.56, 1.2, { L: .18, w: .12, h: .18, naik: .06 }); H.pelat(`garis_${sd}`, s, [-1.7, 1.8], [1.05, 1.08], .012, C2, 0); });
  H.tempel('kap', kotak(1.0, 1.0, 2, 0, -1.28, 1.4), .016, C); K.add('bemper', kotak(1.66, .09, .13, 0, -2.0, .6, .02), C2); K.add('bemper_belakang', kotak(1.5, .08, .12, 0, 1.98, .58, .02), C2); serepBan(K, 'serep', [.28, 2.02, 1.02], .37, .2, 'y', C2); jeriken(K, 'jeriken', -.42, 2.0, .7, C2, 90);
});
/* ---------- HUMVEE ---------- */
// Ciri keluarga: sangat lebar dan rendah, roda besar di pojok-pojok, kap miring datar satu lembar, gril celah tegak, kaca depan dua bidang tegak.
function humvee(K, C, C2, { gaya = 'polos', atas = 1.86 }) {
  const R = .47, ys = [-1.62, 1.66], baja = gaya !== 'polos', zk = 1.24;
  const pa = segi(-.62, .02, 1.3, 1.68, .04), pb = segi(.2, .82, 1.3, 1.68, .04);
  const sisi = baja ? [[-2.1, .56], [-2.26, .76], [-2.24, 1.04], [-.96, zk], [-.74, atas - .08], [-.62, atas], [1.0, atas], [2.24, 1.36], [2.3, 1.28], [2.3, .78], [2.1, .56]] : [[-2.1, .56], [-2.26, .76], [-2.24, 1.04], [-.96, zk], [-.74, atas - .08], [-.62, atas], [.98, atas], [1.04, atas - .06], [1.06, .56]];
  const H = badanKaca(K, { sisi, tampang: [[.6, .56], [1.02, .62], [1.06, 1.1], [1.02, 1.26], [.88, atas + .002]], denah: [[.92, -2.26], [1.06, -2.0], [1.06, 2.32]], arch: (baja ? ys : [ys[0]]).map(y => ({ y, r: .58, z: R, xin: .66, tinggi: .56, gaya: 'trapesium' })) }, C, C2, { tebal: baja ? .06 : .035, bibir: .018, rongga: kotak(9, 1.84, 1.5, 0, .1, 1.2), lubang: baja ? [silinder(.38, 1, 0, .22, atas)] : [], bingkai: { bingkai: baja ? .05 : .03 } },
    J => J.depan(segi(-.8, -.04, 1.32, 1.72), -.4).depan(segi(.04, .8, 1.32, 1.72), -.4).samping(pa, { part: 'pintua' }).samping(pb, { part: 'pintub' }));
  rangka(K, -2.1, 2.2, .6, .4, .14); semuaRoda(K, { x: .9, ys, R, Wd: .32, cat: C2 });
  pintuJendela(H, 'pintua', [-.74, .08], [.66, 1.78], pa, C, { t: baja ? .05 : .02 }); pintuJendela(H, 'pintub', [.12, .92], [.66, 1.78], pb, C, { t: baja ? .05 : .02 });
  isiKabin(K, { jok: [[-.6, -.22, .78, 'sopir'], [.6, -.22, .78, 'komandan'], [-.6, .64, .78, 'penumpang belakang kiri'], [.6, .64, .78, 'penumpang belakang kanan']], lantai: .56, setir: [-.6, -.6, 1.12, .2], dasbor: { y: -.82, z: 1.1, w: 1.8, h: .2, d: .1 }, sandar: .5 });
  K.add('terowongan', `${kotak(.5, 1.8, .42, 0, .08, .82, .05)}`, CAT('#3c3f38')); K.taruh('radio', [0, -.4, 1.03], 0, radio({ dua: false }));
  H.tempel('kap', kotak(1.3, 1.1, 2, 0, -1.6, 1.3), .02, C2); kisi(K, 'kisi_kap', 0, -1.35, H.z(0, -1.35) + .03, .7, .34, C2, { bilah: 5 });
  K.add('radiator', kotak(.86, .03, .3, 0, H.y(.92, -1) - .004, .9), HITAM); K.add('gril', gabung(deret(-.4, .4, 8).map(x => kotak(.05, .03, .3, x, H.y(.92, -1) - .014, .9, .006))), C);
  bemper(K, 'bemper', -2.34, .62, 1.5, .16, C2); K.add('bemper_belakang', kotak(1.7, .1, .14, 0, 2.36, .66, .02), C2);
  DUA.forEach(([s, sd]) => { lampuBulat(K, `lampu_${sd}`, s * .66, H.y(.92, -1) - .02, .92, .09, C2); K.add(`lampu_sein_${sd}`, kotak(.08, .03, .05, s * .86, H.y(.92, -1) - .005, .92), LAMPU); lampuBelakang(K, `lampu_belakang_${sd}`, s * .92, (baja ? 2.3 : 2.24) + .02, .96, { w: .08, h: .14 }); spion(K, `spion_${sd}`, s, s * 1.0, -.8, 1.2, { L: .26 }); });
  return H;
}
aset('jip-lapang-85', { nama: 'Mobil lapangan lebar 1985', kelompok: JIP, acuan: 'HMMWV M998', tahun: 1985, ukuran: [2.16, 4.57, 1.83] }, K => {
  const C = W.nato, C2 = W.nato2, H = humvee(K, C, C2, { gaya: 'polos' });
  // atap kanvas kabin + bak terbuka berbangku
  H.tempel('kanvas', kotak(3, 1.66, .16, 0, .18, 1.84), .02, KANVAS); K.add('bak', `${kotak(2.08, 1.2, .74, 0, 1.66, .98, .01)} | cut(${kotak(1.98, 1.1, .7, 0, 1.66, 1.12)}) | cut(${prismaX([[1.08, 0], [1.22, 1.02], [2.1, 1.02], [2.24, 0]], .66, 3)}) | cut(${prismaX([[1.08, 0], [1.22, 1.02], [2.1, 1.02], [2.24, 0]], -3, -.66)})`, C); K.add('bak_lantai', kotak(1.96, 1.08, .03, 0, 1.66, 1.05), C2); K.add('bak_dasar', kotak(1.3, 1.1, .3, 0, 1.66, .78), HITAM);
  K.add('r_pintubak_daun', `${kotak(1.9, .04, .5, 0, 2.285, 1.08, .01)} | add(${gabung([-.6, 0, .6].map(x => kotak(.05, .03, .44, x, 2.31, 1.08)))})`, C); K.poros('pintubak', 0, 2.285, .84, ['x', 0, -1.6]);
  DUA.forEach(([s, sd]) => { K.add(`bak_pagar_${sd}`, pipa([[s * 1.0, 1.12, 1.35], [s * 1.0, 1.12, 1.58], [s * 1.0, 2.2, 1.58], [s * 1.0, 2.2, 1.35]], .016), C2); K.add(`bangku_${sd}`, `${kotak(.34, 1.0, .05, s * .8, 1.66, 1.42, .012)} | add(${kotak(.03, .9, .34, s * .66, 1.66, 1.24)})`, KAYU); K.duduk(s * .8, 1.66, 1.45, `pasukan ${s < 0 ? 'kiri' : 'kanan'}`, -s * Math.PI / 2); });
  gulungan(K, 'gulung', 0, 1.66, 1.2, .7, .12, KANVAS); antena(K, 'antena', .96, 1.12, 1.34, 1.7);
});
aset('jip-lapis-baja-05', { nama: 'Mobil lapangan lapis baja bermenara', kelompok: TAKTIS, acuan: 'HMMWV M1151 dengan GPK', tahun: 2005, ukuran: [2.3, 4.99, 2.5] }, K => {
  const C = CAT('#b0a079'), C2 = CAT('#9a8b67'), H = humvee(K, C, C2, { gaya: 'baja', atas: 1.92 }); cincinTembak(K, 0, .22, 1.91, C2, { r: .42, tinggi: .5, k: .95 }); K.berdiri(0, .22, 1.04, 'penembak');
  H.tempel('bagasi', kotak(1.5, .9, 3, 0, 1.75, 1.5), .02, C2); K.add('bagasi_gagang', pipa([[-.12, 2.2, 1.43], [-.12, 2.26, 1.44], [.12, 2.26, 1.44], [.12, 2.2, 1.43]], .012), BESI); antena(K, 'antena_a', -.84, 1.1, 1.8, 1.8); antena(K, 'antena_b', .84, 1.1, 1.8, 1.8);
  DUA.forEach(([s, sd]) => { K.ulang(`baut_${sd}`, silinder(.016, .02, 0, 0, 0, 'x', 6), [[-.7, .74], [.02, .74], [.18, .74], [.86, .74], [-.7, 1.2], [.02, 1.2], [.18, 1.2], [.86, 1.2]].map(([y, z]) => [s * (H.x(y, z) + .054), y, z]), BESI); });
  rak(K, 'rak_belakang', 0, 2.52, .74, 1.6, .3, .3, { isi: 'gulung' });
});
aset('jip-rudal-85', { nama: 'Mobil lapangan peluncur rudal', kelompok: TAKTIS, acuan: 'HMMWV M1121 TOW', tahun: 1985, ukuran: [2.16, 4.66, 2.7] }, K => {
  const C = W.nato, C2 = W.nato2, z = 1.85, H = humvee(K, C, C2, { gaya: 'baja', atas: 1.86 }); K.berdiri(0, .22, .98, 'penembak'); H.tempel('bagasi', kotak(1.5, .9, 3, 0, 1.75, 1.5), .02, C2);
  K.add('r_menara_cincin', `${bubut([[.4, 0], [.5, 0], [.5, .08], [.4, .08], [.4, 0]], 30)} | move(0,.22,${f(z)})`, HITAM); K.add('r_menara_tiang', `${silinder(.09, .34, 0, -.2, z + .22, 'z', 16)} | add(${kotak(.5, .2, .06, 0, -.2, z + .06, .015)}) | add(${kotak(.34, .2, .16, 0, -.2, z + .42, .03)})`, C2); K.poros('menara', 0, .22, z, ['y', -3.14, 3.14]);
  // tabung rudal, pembidik kotak, klem
  K.add('r_laras_tabung', bubutY([[0, 0], [.09, 0], [.095, .02], [.095, .1], [.08, .12], [.08, 1.1], [.12, 1.12], [.12, 1.7], [.1, 1.72], [.1, 2.0], [.085, 2.0], [.085, 1.9], [0, 1.9]], 0, .98, z + .66, 22), C); K.add('r_laras_gelang', gabung([.3, .74, 1.3].map(d => `${silinder(.105 + (d > 1.2 ? .025 : 0), .04, 0, .98 - d, z + .66, 'y', 20)}`)), HITAM);
  K.add('r_laras_bidik', `${kotak(.26, .5, .3, .28, -.16, z + .62, .03)} | cut(${silinder(.09, .1, .28, -.42, z + .66, 'y', 16)})`, C2); K.add('r_laras_lensa', silinder(.088, .02, .28, -.375, z + .66, 'y', 16), KACA); K.add('r_laras_okuler', `${silinder(.03, .16, .28, .14, z + .68, 'y', 12)} | add(${pipa([[.1, .1, z + .5], [.1, .3, z + .46], [.4, .3, z + .46], [.4, .1, z + .5]], .016)})`, HITAM); K.poros('laras', 0, -.2, z + .5, ['x', -.35, .25], 'menara');
  K.ulang('tabung_cadangan', `${silinder(.09, 1.2, 0, 0, 0, 'y', 16)} | add(${silinder(.1, .06, 0, -.5, 0, 'y', 16)}) | add(${silinder(.1, .06, 0, .5, 0, 'y', 16)})`, [[-.3, 1.62, 1.8], [.3, 1.62, 1.8]], C2, [[-23, 0, 0], [-23, 0, 0]]); K.add('tabung_rak', gabung([1.25, 2.0].map(y => kotak(1.0, .05, .16, 0, y, 1.86 - (y - 1.0) * .425))), HITAM); antena(K, 'antena', -.84, 1.1, 1.74, 1.8);
});
/* ---------- MOBIL TAKTIS LAPIS BAJA RINGAN ---------- */
// Ciri: jip lapis baja tinggi kotak, bemper tanduk depan, empat pintu berkaca, papan injak panjang, kubah senapan di atap.
aset('mobil-taktis-indonesia-14', { nama: 'Mobil taktis lapis baja Indonesia', kelompok: TAKTIS, acuan: 'Pindad Komodo 4×4', tahun: 2014, ukuran: [2.25, 5.65, 2.4] }, K => {
  const C = W.hutan, C2 = W.hutan2, lr = pitaLoreng('indo', [-2.9, 2.9]), R = .5, ys = [-1.7, 1.65], pa = segi(-.68, .04, 1.5, 1.98, .05), pb = segi(.28, .9, 1.5, 1.98, .05);
  const H = badanKaca(K, { sisi: [[-2.3, .66], [-2.5, .84], [-2.48, 1.3], [-1.12, 1.44], [-.84, 2.12], [-.7, 2.2], [2.4, 2.2], [2.5, 2.08], [2.56, 1.3], [2.52, .72]], tampang: [[.7, .66], [1.0, .76], [1.04, 1.4], [.9, 2.202]], denah: [[.86, -2.5], [1.0, -2.2], [1.04, -1.0], [1.04, 2.56]], arch: ys.map(y => ({ y, r: .6, z: R, xin: .68, tinggi: .58, gaya: 'trapesium' })) }, C, C2, { loreng: lr, tebal: .05, rongga: kotak(9, 3.2, 1.7, 0, .78, 1.5), lubang: [silinder(.34, 1, 0, .3, 2.2)] },
    J => J.depan(segi(-.84, -.04, 1.56, 2.04), -.5).depan(segi(.04, .84, 1.56, 2.04), -.5).samping(pa, { part: 'pintua' }).samping(pb, { part: 'pintub' }).samping(segi(1.3, 2.1, 1.56, 1.94, .05)).belakang(segi(-.36, .36, 1.56, 1.96), 2.0, 'pintuc'));
  rangka(K, -2.3, 2.4, .64, .4, .15); semuaRoda(K, { x: .92, ys, R, Wd: .32, cat: C2 }); pintuJendela(H, 'pintua', [-.82, .12], [.82, 2.08], pa, C2); pintuJendela(H, 'pintub', [.18, 1.0], [.82, 2.08], pb, C2); H.belakang('pintuc', [-.56, .56], [.84, 2.08], C2, { engsel: 'kanan', jendela: kotak(.72, 3, .4, 0, 2.5, 1.76) });
  isiKabin(K, { jok: [[.5, -.3, 1.06, 'sopir'], [-.5, -.3, 1.06, 'komandan'], [.5, .6, 1.06, 'pasukan kanan'], [-.5, .6, 1.06, 'pasukan kiri']], lantai: .72, setir: [.5, -.7, 1.4], dasbor: { y: -.96, z: 1.34, w: 1.7 }, lantaiKotak: [1.3, 3.1, .02, 0, .78, .71] }); bangkuDua(K, { x: .74, y0: 1.2, y1: 2.3, z: 1.12, lantai: .72, n: 1, sandar: .3, lebar: .34 });
  K.add('radiator', kotak(.9, .03, .32, 0, H.y(1.08, -1) - .004, 1.06), HITAM); K.add('gril', gabung(deret(.94, 1.18, 4).map(z => kotak(.96, .03, .035, 0, H.y(1.08, -1) - .016, z, .006))), C2); lampuPasang(K, .66, H.y(1.08, -1) - .02, 1.08, C2, .95); H.tempel('kap', kotak(1.2, 1.0, 2, 0, -1.84, 1.5), .02, C2);
  K.add('bemper', `${kotak(1.9, .18, .24, 0, -2.6, .74, .04)}`, C2); K.add('tanduk', gabung([pipa([[-.5, -2.62, .8], [-.5, -2.76, 1.0], [-.5, -2.66, 1.3], [.5, -2.66, 1.3], [.5, -2.76, 1.0], [.5, -2.62, .8]], .028), pipa([[-.5, -2.74, 1.06], [.5, -2.74, 1.06]], .022)]), HITAM);
  DUA.forEach(([s, sd]) => { K.add(`papan_injak_${sd}`, `${kotak(.2, 1.7, .04, s * 1.08, .1, .62, .01)} | add(${gabung([-.5, .1, .7].map(y => pipa([[s * .9, y, .72], [s * 1.08, y, .6]], .018)))})`, HITAM); lampuBelakang(K, `lampu_belakang_${sd}`, s * .86, 2.56, 1.16); spion(K, `spion_${sd}`, s, s * .96, -.94, 1.5); asap(K, `asap_${sd}`, s * .82, -.5, 2.22, s, { jumlah: 2 }); });
  serepBan(K, 'serep', [-.42, 2.72, 1.34], .46, .26, 'y', C2); K.isi = K.isi.filter(q => !/^serep/.test(q.nama || '')); rak(K, 'rak_atap', 0, 1.75, 2.2, 1.4, 1.1, .2, { isi: 'gulung' });
  cincinTembak(K, 0, .3, 2.19, C2, { r: .38, tinggi: .44, k: .9 }); K.berdiri(0, .3, .85, 'penembak'); antena(K, 'antena', -.84, 2.3, 2.18, 1.8);
});
// Ciri: badan mobil serba guna lebar, kaca depan dua bidang, kap panjang datar berhidung tegak, atap dengan dua palka dan senapan, pintu tiga.
aset('mobil-taktis-rusia-06', { nama: 'Mobil taktis lapis baja Rusia', kelompok: TAKTIS, acuan: 'GAZ-2330 Tigr', tahun: 2006, ukuran: [2.4, 5.7, 2.4] }, K => {
  const C = CAT('#5c6547'), C2 = CAT('#4d563b'), R = .54, ys = [-1.72, 1.62], pa = [[-.62, 1.46], [.1, 1.46], [.1, 1.9], [-.44, 1.9]];
  const H = badanKaca(K, { sisi: [[-2.44, .7], [-2.62, .86], [-2.62, 1.3], [-2.5, 1.38], [-1.02, 1.44], [-.66, 2.02], [-.52, 2.1], [2.44, 2.1], [2.56, 1.98], [2.62, 1.3], [2.56, .74]], tampang: [[.72, .7], [1.06, .8], [1.1, 1.38], [.92, 2.102]], denah: [[.94, -2.62], [1.06, -2.4], [1.1, -1.0], [1.1, 2.62]], arch: ys.map(y => ({ y, r: .66, z: R, xin: .7, tinggi: .6, gaya: 'trapesium' })) }, C, C2, { tebal: .05, rongga: kotak(9, 3.2, 1.6, 0, .92, 1.44) },
    J => J.depan(segi(-.84, -.04, 1.52, 1.94), -.4).depan(segi(.04, .84, 1.52, 1.94), -.4).samping(pa, { part: 'pintu' }).samping(segi(.42, 1.0, 1.5, 1.88, .05)).samping(segi(1.4, 1.98, 1.5, 1.88, .05)).belakang(segi(-.62, -.08, 1.5, 1.86), 2.0, 'pintubl').belakang(segi(.08, .62, 1.5, 1.86), 2.0, 'pintubr'));
  rangka(K, -2.4, 2.4, .68, .42, .16); semuaRoda(K, { x: .97, ys, R, Wd: .34, cat: C2 }); pintuJendela(H, 'pintu', [-.8, .22], [.86, 2.0], pa, C2); H.belakang('pintubl', [-.8, -.02], [.86, 1.98], C2, { engsel: 'kiri', jendela: kotak(.54, 3, .36, -.35, 2.5, 1.68) }); H.belakang('pintubr', [.02, .8], [.86, 1.98], C2, { engsel: 'kanan', jendela: kotak(.54, 3, .36, .35, 2.5, 1.68) });
  isiKabin(K, { jok: [[-.52, -.12, 1.0, 'sopir'], [.52, -.12, 1.0, 'komandan']], lantai: .74, setir: [-.52, -.52, 1.32], dasbor: { y: -.8, z: 1.3, w: 1.8 }, lantaiKotak: [1.3, 3.1, .02, 0, .92, .73] }); bangkuDua(K, { x: .74, y0: .6, y1: 2.35, z: 1.04, lantai: .74, n: 3, sandar: .34, lebar: .36 });
  K.add('radiator', kotak(1.0, .03, .3, 0, -2.625, 1.06), HITAM); K.add('gril', gabung(deret(-.44, .44, 10).map(x => kotak(.045, .03, .3, x, -2.64, 1.06, .006))), C2); lampuPasang(K, .74, -2.64, 1.08, C2, 1); H.tempel('kap', kotak(1.3, 1.1, 2, 0, -1.8, 1.4), .02, C2); bemper(K, 'bemper', -2.72, .78, 2.0, .24, C2); bemper(K, 'bemper_belakang', 2.68, .72, 1.8, .16, C2, 1);
  DUA.forEach(([s, sd]) => { K.add(`papan_injak_${sd}`, `${kotak(.2, 1.7, .04, s * 1.1, 0, .64, .01)} | add(${gabung([-.6, 0, .6].map(y => pipa([[s * .9, y, .76], [s * 1.1, y, .62]], .018)))})`, HITAM); lampuBelakang(K, `lampu_belakang_${sd}`, s * .94, 2.62, 1.14); spion(K, `spion_${sd}`, s, s * 1.0, -.84, 1.46); });
  tutup(K, 'palkaa', [0, .42, 2.1], { p: .7, a: 1.0, arah: 'belakang', cat: C2, buka: 1.7 }); tutup(K, 'palkab', [0, .5, 2.1], { p: .7, a: 1.0, arah: 'depan', cat: C2, buka: 1.7 }); senapanMesin(K, 'r_menara_mg', 0, -.42, 2.44, { k: .95, tiang: .34 }); K.poros('menara', 0, -.42, 2.1, ['y', -1, 1]); jeriken(K, 'jeriken', -.3, 2.0, 2.1, C2); antena(K, 'antena', .84, 2.3, 2.08, 1.8);
});
// Ciri: jip terbuka tinggi dengan rangka pipa pengaman, pintu pipa, bemper baja, ban serep dan jeriken di buntut, senapan di atas rangka.
aset('jip-indonesia-20', { nama: 'Jip taktis terbuka Indonesia', kelompok: JIP, acuan: 'Pindad Maung', tahun: 2020, ukuran: [2.0, 4.95, 1.9] }, K => {
  const C = W.hutan, C2 = W.hutan2, lr = pitaLoreng('indo', [-2.5, 2.5]), R = .42, ys = [-1.55, 1.5];
  const H = bakTerbuka(K, { sisi: [[-2.0, .56], [-2.2, .74], [-2.18, 1.08], [-1.98, 1.18], [-.74, 1.24], [-.66, .84], [.06, .8], [.16, 1.12], [2.08, 1.14], [2.16, .66], [1.9, .54]], tampang: [[.7, .54], [.88, .66], [.9, 1.04], [.78, 1.242]], denah: [[.74, -2.2], [.88, -1.9], [.9, 2.16]], arch: ys.map(y => ({ y, r: .52, z: R, xin: .58, tinggi: .5, gaya: 'trapesium' })) }, C, { loreng: lr, tebal: .03, rongga: kotak(9, 2.72, 1.2, 0, .68, 1.18), atas: [kotak(1.56, 2.7, 1, 0, .68, 1.5)] });
  rangka(K, -2.0, 2.1, .54, .38, .13); semuaRoda(K, { x: .8, ys, R, Wd: .28, cat: HITAM, gaya: 'lubang', pr: .58 });
  isiKabin(K, { jok: [[.44, -.14, .88, 'sopir'], [-.44, -.14, .88, 'komandan'], [.44, .82, .92, 'pasukan kanan'], [-.44, .82, .92, 'pasukan kiri']], lantai: .6, setir: [.44, -.52, 1.2, .2], dasbor: { y: -.72, z: 1.16, w: 1.56, h: .2, d: .1 }, sandar: .56, bahan: HITAM, tuasDi: [0, -.2, .61] });
  // rangka pengaman
  const zA = 1.86; K.add('rangka_pengaman', gabung([...[-.66, .3, 1.5].map((y, i) => pipa([[-.82, y + (i ? 0 : -.08), 1.12], [-.74, y + (i ? 0 : .16), zA - .06], [-.66, y + (i ? 0 : .18), zA], [.66, y + (i ? 0 : .18), zA], [.74, y + (i ? 0 : .16), zA - .06], [.82, y + (i ? 0 : -.08), 1.12]], .026)), ...DUA.flatMap(([s]) => [pipa([[s * .66, -.48, zA], [s * .66, 1.5, zA]], .026), pipa([[s * .74, 1.5, zA - .06], [s * .8, 2.0, 1.14]], .022)])]), HITAM);
  K.add('kaca_depan', `${kotak(1.46, .012, .56, 0, 0, .3)} | rot(-19,0,0) | move(0,-.72,1.22)`, BENING); K.add('kaca_palang', `${kotak(1.5, .03, .04, 0, 0, .02)} | add(${kotak(.03, .03, .56, 0, 0, .3)}) | rot(-19,0,0) | move(0,-.725,1.22)`, HITAM);
  K.add('atap_kanvas', `${kotak(1.36, 1.0, .02, 0, .2, zA + .03, .005)}`, KANVAS);
  DUA.forEach(([s, sd]) => {
    [['a', -.6, .06], ['b', .42, 1.02]].forEach(([p, a, b]) => { if (p === 'a') { K.add(`r_pintu${p}${sd}_pipa`, `${pipa([[s * .9, a, .84], [s * .92, a, 1.2], [s * .92, b, 1.14], [s * .9, b, .84], [s * .9, a, .84]], .018)} | add(${pipa([[s * .9, a, .86], [s * .92, b, 1.12]], .014)})`, HITAM); K.poros(`pintu${p}${sd}`, s * .9, a, 1.0, ['y', 0, -s * 1.5]); } });
    lampuBulat(K, `lampu_${sd}`, s * .62, H.y(.94, -1) - .03, .96, .095, C2); lampuBelakang(K, `lampu_belakang_${sd}`, s * .8, 2.14, .94, { w: .07, h: .14 }); spion(K, `spion_${sd}`, s, s * .78, -.7, 1.22, { L: .2, w: .13, h: .18, naik: .06 }); K.add(`papan_injak_${sd}`, kotak(.16, 1.7, .04, s * .92, -.02, .54, .01), HITAM);
  });
  K.add('radiator', kotak(.7, .03, .26, 0, H.y(.92, -1) - .004, .92), HITAM); K.add('gril', gabung(deret(-.3, .3, 6).map(x => kotak(.07, .03, .26, x, H.y(.92, -1) - .016, .92, .006))), C2); H.tempel('kap', kotak(1.1, .9, 2, 0, -1.4, 1.4), .02, C2);
  K.add('bemper', `${kotak(1.7, .16, .18, 0, -2.3, .66, .03)}`, HITAM); K.add('bemper_pipa', pipa([[-.42, -2.32, .74], [-.38, -2.36, 1.02], [.38, -2.36, 1.02], [.42, -2.32, .74]], .026), HITAM); K.add('derek', silinder(.07, .34, 0, -2.36, .82, 'x', 14), BESI);
  serepBan(K, 'serep', [.24, 2.34, 1.12], .41, .26, 'y', HITAM); K.add('serep_lengan', kotak(.12, .16, .12, .24, 2.18, 1.04), HITAM); jeriken(K, 'jeriken', -.5, 2.27, .72, C2, 90); K.add('jeriken_rak', kotak(.4, .22, .05, -.5, 2.27, .7), HITAM);
  K.add('r_menara_dudukan', `${bubut([[.3, 0], [.37, 0], [.37, .05], [.3, .05], [.3, 0]], 26)} | move(0,1.06,${f(zA + .02)})`, HITAM); senapanMesin(K, 'r_menara_mg', 0, .74, zA + .38, { k: .9, tiang: .32 }); K.poros('menara', 0, 1.06, zA, ['y', -3.14, 3.14]); K.add('menara_palang', gabung([-.34, .34].map(x => pipa([[x, .3, zA], [x, 1.5, zA]], .022))), HITAM); K.berdiri(0, 1.16, .92, 'penembak'); K.add('pijakan_penembak', `${kotak(.4, .4, .3, 0, 1.16, .77, .02)}`, HITAM);
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-roda-2.mjs', ASET); else daftarkan(ASET);
