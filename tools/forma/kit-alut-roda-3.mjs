// Kit alutsista: truk angkut, truk khusus (tangki, bengkel, komando, jammer, jihandak, ponton), pengangkut tank, traktor meriam, kereta lapis baja.
// Meter ukuran asli · depan = −y · tapak z = 0 (kereta: z = 0 di kepala rel) · sisi l = x negatif, r = x positif · tanpa lambang/angka/tulisan.
// Alat keluarganya ada di kit-alut-roda.mjs dan kit-alut-roda-2.mjs.
// PART: roda fl fr rl rr / w0l… · pintu* (y) · tenda (disembunyikan lewat formaBuka) · pintubak (x) · menara (y) + laras (x) · tiang antena, lengan, ram: lihat DATA.gerak
import {
  kotak, silinder, bola, pipa, prismaX, prismaY, prismaZ, pita, loftZ, loftY, bubut, bubutY, bubutX, telur, deret, lingkar, DUA, f, P, cr, rrect, susut, potong,
  CAT, M, hex, KARET, BESI, BAJA_TUA, HITAM, SENJATA, KROM, KACA, LAMPU, LAMPU_MERAH, KAYU, GAGANG, KANVAS, KANVAS_TUA, KULIT, TALI, BENING, KREM, KREM2,
  senapanMesin, pegangan, jeriken, gulungan, alatSamping, kabelDerek, kait, antena, kursi, kemudi, papanJarum, pedal, tuas, petiPeluru, ransel, tulis, rantai, rodaTank, rodaGigi, radio, pemadam, kotakAlat, penampang,
} from './alat-perang.mjs';
import {
  buat, daftarkan, gabung, W, cermin, Badan, Kaca, segi, belang, pitaLoreng, roda, semuaRoda, tutup, asap, lampuKotak, lampuBulat, lampuBelakang, kisi, knalpot, spion, sekel, peti, rak, injakan, meriam, menara, menaraSegi, denahMenara,
  bidik, stasiun, cincinTembak, isiKabin, umum, spatbor, spatborKotak, badanKaca, pintuJendela, bangkuDua, bemper, lampuPasang, LARAS, tabungRudal, baling,
  mukaMiring,
} from './kit-alut-roda.mjs';
import { tenda, cr3 } from './kit-alut-roda-2.mjs';

export const ASET = {};
export const DATA = {};
const aset = buat(DATA, ASET);
const LAMA = 'Truk angkut lama', BARU = 'Truk angkut modern', KHUSUS = 'Truk khusus', ZENI = 'Zeni & jihandak', BERAT = 'Pengangkut berat & traktor', REL = 'Kereta lapis baja';

/* ---------- ALAT TRUK ---------- */
/** sasis truk: dua balok, roda (ganda = indeks gandar beroda kembar), gandar, tangki bahan bakar */
export function sasis(K, { yd, yb, z, xs = .42, ys, R, X, Wd, cat, ganda = [], gaya = 'lama', pr = .58, dz = .2, poros = true, X2 = X - Wd * 1.12, gigi = 20 }) {
  K.add('rangka', `${gabung(DUA.map(([s]) => kotak(.08, yb - yd, dz, s * xs, (yd + yb) / 2, z)))} | add(${gabung(deret(yd + .2, yb - .1, 5).map(y => kotak(2 * xs, .08, dz * .8, 0, y, z)))})`, HITAM);
  ys.forEach((y, i) => DUA.forEach(([s, sd]) => {
    const id = ys.length === 2 ? (i ? 'r' : 'f') + sd : `w${i}${sd}`;
    if (ganda.includes(i)) { roda(K, id, -s, s * X2, y, R, Wd, { cat, gaya, pr, gigi }); roda(K, id, -s, s * X, y, R, Wd, { cat, gaya, pr, gigi }); K.add(`r_${id}_naf_luar`, bubutX([[0, 0], [R * .2, 0], [R * .2, Wd * .5], [R * .13, Wd * .7], [0, Wd * .7]], s, s * (X - Wd * .2), y, R, 14), cat); }
    else roda(K, id, s, s * X, y, R, Wd, { cat, gaya, pr, gigi });
  }));
  K.ulang('gandar', `${silinder(.055, 2 * X - Wd, 0, 0, 0, 'x', 10)} | add(${bola(.17, .17, .17)})`, ys.map(y => [0, y, R]), HITAM);
  K.ulang('per', `${prismaX(pita([[-.55, .12], [-.28, .03], [0, 0], [.28, .03], [.55, .12]], .05), -.04, .04)} | add(${kotak(.1, .12, .18, 0, 0, .02)})`, ys.flatMap(y => DUA.map(([s]) => [s * xs, y, R + .06])), BESI);
  if (poros) K.add('poros_penggerak', gabung(ys.slice(1).map((y, i) => pipa([[0, i ? ys[i] : (yd + ys[0]) / 2 + 1.2, R + .1], [0, y, R + .02]], .035))), HITAM);
}
/** kabin truk bermoncong: kabin (H) + kap mesin (M). Mengembalikan {H, M} */
/** lempeng di sepanjang muka kabin (y0, miring dy dari zb ke zr): daun pintu dipotong dengan ini supaya tidak menutupi kaca depan */
export function kabinKap(K, C, C2, { yc, yr, z0, zb, zr, w, wr = w - .08, dy = .1, xm, yd, zh, zk = z0, lantai = z0 + .1, zd = lantai + .44, setirKanan = false, atap = null, pintu = true, ruas = 2, tebal = .035, bev = .1, jokX = .42, kisiSamping = true, jendelaBelakang = true, buka = {}, loreng = [], dasborCat = HITAM, mukaBebas = false }) {
  const s0 = yc + dy + .14, pj = [[Math.max(yc + dy * .6, yc) + .14, zb + .04], [yr - .14, zb + .04], [yr - .14, zr - .16], [s0 + .02, zr - .16]];
  const H = badanKaca(K, { sisi: [[yc, z0], [yc, zb], [yc + dy, zr - bev * .6], [yc + dy + bev, zr], [yr - bev * .6, zr], [yr, zr - bev * .6], [yr, z0]], tampang: [[w - .05, z0], [w, z0 + .08], [w, zb], [wr, zr - bev], [wr - bev, zr + .002]], denah: [[w, yc], [w, yr]] }, C, C2, { tebal, buka, loreng, rongga: kotak(9, yr - yc - .02, zr - lantai, 0, (yc + yr) / 2, (zr + lantai) / 2), bingkai: { bingkai: .03, menonjol: .01 } },
    J => { (ruas === 2 ? [[-wr + .07, -.025], [.025, wr - .07]] : [[-wr + .07, wr - .07]]).forEach(([a, b]) => J.depan(segi(a, b, zb + .06, zr - .15, .03), yc + dy + .3)); if (pintu) J.samping(pj, { part: 'pintu' }); if (jendelaBelakang) J.belakang(segi(-.36, .36, zb + .1, zr - .2, .04), yr - .3); });
  if (pintu) pintuJendela(H, 'pintu', [yc + .06, yr - .06], [lantai - .06, zr - .08], pj, C, { t: .014, ...(mukaBebas ? { buang: mukaMiring(yc, dy, z0, zb, zr) } : {}) });
  if (atap) H.tempel('atap_kanvas', `${kotak(9, yr - yc - dy + .1, .34, 0, (yc + yr) / 2 + dy / 2 + .04, zr)} | add(${kotak(9, .1, 2, 0, yr, zb + .9)})`, .02, atap);
  const Mk = new Badan(K, 'M', { sisi: [[yd, zk], [yd - .02, zh[0] - .1], [yd + .1, zh[0]], [yc + .03, zh[1]], [yc + .03, zk]], tampang: [[xm[1] - .03, zk], [xm[1], zk + .08], [xm[1], zh[0] - .12], [xm[1] - .1, zh[1] - .03], [xm[1] * .4, zh[1] + .002]], denah: [[xm[0], yd - .02], [xm[1], yc + .03]] });
  Mk.jadi('kap', C, { loreng }); Mk.tempel('kap_garis', `${kotak(.02, 9, 1, 0, 0, zh[1])}`, .012, C2);
  if (kisiSamping) DUA.forEach(([s, sd]) => K.ulang(`kap_kisi_${sd}`, kotak(.025, .035, (zh[0] - zk) * .5), deret(yd + (yc - yd) * .35, yc - .2, 8).map(y => [s * (Mk.x(y, (zh[0] + zk) / 2) + .008), y, (zh[0] + zk) / 2 + .04]), HITAM));
  const sx = setirKanan ? jokX : -jokX;
  isiKabin(K, { jok: [[sx, yr - .52, zd, 'sopir'], [-sx, yr - .52, zd, 'penumpang']], lantai, setir: [sx, yr - .92, zd + .34, .23], dasbor: { y: yc + dy * .4 + .22, z: zb - .04, w: w * 1.7, h: .2, d: .16, cat: dasborCat }, bahan: KULIT, sandar: .52, tuasDi: [0, yr - .8, lantai + .01], w: .5 });
  return { H, M: Mk };
}
/** kabin truk di atas mesin (muka datar) → H. depan(J,H) boleh menambah kaca */
export function kabinDatar(K, C, C2, { yd, yr, z0, zb, zr, w, wr = w - .08, dy = .16, dyb = .08, serong = .12, lantai, zd = lantai + .44, pj, arch = null, ruas = 2, jokX = .5, tebal = .05, setirKanan = false, loreng = [], zd0 = lantai - .1, buka = {}, bev = .1, yp = yr - .12, sudut = .14, mukaBebas = false, lubang = [] }) {
  const jp = pj || [[yd + dy + .12, zb + .04], [yp - .14, zb + .04], [yp - .14, zr - .2], [yd + dy + .3, zr - .2]];
  const H = badanKaca(K, { sisi: [[yd + dyb, z0], [yd, z0 + .2], [yd, zb], [yd + dy, zr - bev * .6], [yd + dy + bev, zr], [yr - bev * .6, zr], [yr, zr - bev * .6], [yr, z0]], tampang: [[w - .06, z0], [w, z0 + .1], [w, zb], [wr, zr - bev], [wr - bev, zr + .002]], denah: [[w - sudut, yd], [w, yd + serong], [w, yr]], arch: arch ? [arch] : [] }, C, C2, { tebal, loreng, buka, lubang, bibir: .018, rongga: kotak(9, yr - yd - .1, zr - lantai, 0, (yd + yr) / 2, (zr + lantai) / 2), bingkai: { bingkai: .035, menonjol: .012 } },
    J => { (ruas === 2 ? [[-w + sudut + .08, -.03], [.03, w - sudut - .08]] : [[-w + sudut + .08, w - sudut - .08]]).forEach(([a, b]) => J.depan(segi(a, b, zb + .06, zr - .2, .05), yd + dy + .3)); J.samping(jp, { part: 'pintu' }); });
  pintuJendela(H, 'pintu', [yd + .12, yp], [zd0, zr - .12], jp, C, { t: .016, ...(mukaBebas ? { buang: mukaMiring(yd, dy, z0, zb, zr) } : {}) });
  const sx = setirKanan ? jokX : -jokX;
  isiKabin(K, { jok: [[sx, yr - .56, zd, 'sopir'], [-sx, yr - .56, zd, 'penumpang']], lantai, setir: [sx, yr - .98, zd + .34, .23], dasbor: { y: yd + dy * .5 + .28, z: zb - .02, w: w * 1.7, h: .24, d: .2 }, bahan: KANVAS_TUA, sandar: .56, tuasDi: [0, yr - .8, lantai + .01], w: .5 });
  return H;
}
/** bak barang: lantai + dinding (kayu berpapan atau baja berusuk) + pintu bak part r_pintubak */
export function bakTruk(K, { y0, y1, x, z, h, cat, kayu = false, papan = 3, tiang = 5, lantai = null }) {
  const D = kayu ? KAYU : cat;
  K.add('bak_lantai', kotak(2 * x, y1 - y0, .06, 0, (y0 + y1) / 2, z), lantai || (kayu ? KAYU : cat)); K.add('bak_palang', gabung(deret(y0 + .15, y1 - .15, 6).map(y => kotak(2 * x - .1, .08, .1, 0, y, z - .08))), HITAM);
  const isi = kayu ? deret(0, 1, papan).map(t => [z + .03 + (h / papan) * .5 + t * (h - h / papan), h / papan - .02]) : [[z + .03 + h / 2, h]];
  DUA.forEach(([s, sd]) => { K.add(`bak_sisi_${sd}`, gabung(isi.map(([zz, t]) => kotak(.035, y1 - y0, t, s * (x - .02), (y0 + y1) / 2, zz, .006))), D); K.ulang(`bak_tiang_${sd}`, kotak(.03, .07, h + .04, 0, 0, 0, .006), deret(y0 + .06, y1 - .1, tiang).map(y => [s * (x + .012), y, z + .03 + h / 2]), kayu ? BESI : cat); K.add(`bak_bibir_${sd}`, kotak(.06, y1 - y0, .03, s * (x - .01), (y0 + y1) / 2, z + h + .04, .006), kayu ? BESI : cat); });
  K.add('bak_depan', gabung(isi.map(([zz, t]) => kotak(2 * x - .06, .035, t, 0, y0 + .02, zz, .006))), D);
  K.add('r_pintubak_daun', gabung(isi.map(([zz, t]) => kotak(2 * x - .08, .035, t, 0, y1 + .01, zz, .006))), D); K.ulang('r_pintubak_tulang', kotak(.06, .03, h), deret(-x * .7, x * .7, 4).map(q => [q, y1 + .035, z + .03 + h / 2]), kayu ? BESI : cat); K.poros('pintubak', 0, y1 + .01, z + .03, ['x', 0, -1.6]);
}
/** bangku lipat di bak + titik duduk */
export const bangkuBak = (K, { y0, y1, x, z, n, h = .46 }) => DUA.forEach(([s, sd]) => {
  K.add(`bangku_${sd}`, gabung([-.13, 0, .13].map(d => kotak(.11, y1 - y0 - .2, .03, s * (x - .24) + d, (y0 + y1) / 2, z + h - .02, .006))), KAYU); K.ulang(`bangku_kaki_${sd}`, kotak(.3, .04, h - .06), deret(y0 + .35, y1 - .35, 4).map(y => [s * (x - .24), y, z + h / 2]), BESI);
  deret(y0 + .45, y1 - .45, n).forEach((y, i) => K.duduk(s * (x - .24), y, z + h, `pasukan ${s < 0 ? 'kiri' : 'kanan'} ${i + 1}`, -s * Math.PI / 2, h));
});
export const serep = (K, n, [x, y, z], R, Wd, sb, cat) => { const T = sb === 'y' ? ' | rot(90,0,0)' : sb === 'x' ? ' | rot(0,90,0)' : ''; K.add(n, `${bubut([[R * .56, -Wd * .4], [R * .88, -Wd / 2], [R, -Wd * .3], [R, Wd * .3], [R * .88, Wd / 2], [R * .56, Wd * .4], [R * .56, -Wd * .4]], 26)}${T} | move${P(x, y, z)}`, KARET); K.add(`${n}_naf`, `${bubut([[0, -Wd * .2], [R * .58, -Wd * .2], [R * .58, Wd * .34], [R * .5, Wd * .12], [R * .22, Wd * .2], [0, Wd * .2]], 20)}${T} | move${P(x, y, z)}`, cat); };
export const tangkiBbm = (K, n, s, x, y, z, L, r, cat) => { K.add(n, `${silinder(r, L, s * x, y, z, 'y', 20)}`, cat); K.ulang(`${n}_sabuk`, silinder(r + .012, .05, 0, 0, 0, 'y', 20), [[s * x, y - L * .3, z], [s * x, y + L * .3, z]], HITAM); };
export const lampuPojok = (K, x, y, z, w = .08) => K.add('lampu_palang', kotak(2 * x + w + .06, .06, .1, 0, y - .06, z, .01), HITAM) || DUA.forEach(([s, sd]) => lampuBelakang(K, `lampu_belakang_${sd}`, s * x, y, z, { w, h: w * 1.8 }));
export const grilTegak = (K, H, n, zc, w, h, jml, cat, y = null) => { const yy = y ?? H.y(zc, -1); K.add('radiator', kotak(w, .03, h, 0, yy - .004, zc), HITAM); K.add('gril', gabung(deret(-w * .46, w * .46, jml).map(x => kotak(.035, .035, h, x, yy - .02, zc, .006))), cat); K.add('gril_bingkai', `${kotak(w + .08, .04, h + .08, 0, yy - .012, zc, .01)} | cut(${kotak(w, .2, h, 0, yy, zc)})`, cat); };
// tangga belakang / samping dari pipa
export const tangga = (K, n, x, y, z0, z1, w, jml, sb = 'y', a = '') => K.add(a + n, gabung([...[-1, 1].map(q => (sb === 'y' ? pipa([[x + q * w / 2, y, z0], [x + q * w / 2, y, z1]], .016) : pipa([[x, y + q * w / 2, z0], [x, y + q * w / 2, z1]], .016))), ...deret(z0 + .06, z1 - .12, jml).map(z => silinder(.013, w, x, y, z, sb === 'y' ? 'x' : 'y', 8))]), BESI);

/* ---------- TRUK ANGKUT LAMA ---------- */
// Ciri: kap panjang berpelindung gril, kabin terbuka beratap kanvas dengan cincin senapan mesin, bak baja berusuk busur, tiga gandar roda kembar.
aset('truk-angkut-42', { nama: 'Truk angkut roda enam Amerika 1942', kelompok: LAMA, acuan: 'GMC CCKW 353', tahun: 1942, ukuran: [2.24, 6.93, 2.79] }, K => {
  const C = W.zaitun, C2 = W.zaitun2, R = .46, ys = [-2.42, 1.3, 2.42];
  sasis(K, { yd: -3.1, yb: 3.3, z: .8, ys, R, X: .92, Wd: .2, cat: C2, ganda: [1, 2] });
  const { H, M: Mk } = kabinKap(K, C, C2, { mukaBebas: true, yc: -1.42, yr: -.32, z0: .84, zb: 1.52, zr: 2.3, w: .92, wr: .86, dy: .06, xm: [.42, .62], yd: -3.0, zh: [1.44, 1.56], zk: .82, lantai: .92, zd: 1.18, atap: KANVAS });
  grilTegak(K, Mk, 'gril', 1.08, .76, .5, 9, C2); K.add('bemper', kotak(1.9, .1, .22, 0, -3.26, .72, .02), C2); K.add('derek', silinder(.1, .5, 0, -3.18, .94, 'x', 14), BESI);
  DUA.forEach(([s, sd]) => {
    K.add(`spatbor_${sd}`, prismaX(pita(cr([[-3.06, .8], [-2.94, 1.02], [-2.6, 1.1], [-2.1, 1.08], [-1.8, .9], [-1.5, .7]], 3), .025), s > 0 ? .5 : -1.08, s > 0 ? 1.08 : -.5), C); K.add(`injakan_${sd}`, kotak(.28, .95, .03, s * .9, -.98, .68, .008), C2); lampuBulat(K, `lampu_${sd}`, s * .74, -3.0, 1.2, .1, C2, { kaki: .06, jaga: true });
    K.add(`bak_rusuk_${sd}`, gabung(deret(.0, 3.2, 5).map(y => kotak(.03, .06, .56, s * 1.09, y, 1.5, .006))), C2); spion(K, `spion_${sd}`, s, s * .92, -1.32, 1.56, { L: .22, w: .13, h: .2 });
  });
  tangkiBbm(K, 'tangki_bbm', 1, .78, .1, .72, .8, .2, C2); peti(K, 'peti_l', -.8, .1, .74, .3, .7, .36, C2);
  bakTruk(K, { y0: -.18, y1: 3.38, x: 1.08, z: 1.2, h: .56, cat: C }); bangkuBak(K, { y0: -.1, y1: 3.3, x: 1.06, z: 1.22, n: 6 });
  // busur bak tanpa terpal + terpal terlipat di depan
  deret(.05, 3.1, 4).forEach((y, i) => K.add(`busur${i}`, pipa(cr3([[-1.05, y, 1.78], [-1.05, y, 2.36], [-.8, y, 2.66], [0, y, 2.74], [.8, y, 2.66], [1.05, y, 2.36], [1.05, y, 1.78]], 3), .018), KAYU)); K.add('terpal_gulung', `${silinder(.11, 1.9, 0, -.02, 1.95, 'x', 12)}`, KANVAS);
  K.add('r_menara_cincin', `${bubut([[.4, 0], [.46, 0], [.46, .05], [.4, .05], [.4, 0]], 28)} | move(.36,-.78,2.42)`, HITAM); K.add('cincin_tiang', gabung([[.0, -1.2], [.72, -1.2], [.0, -.36], [.72, -.36]].map(([x, y]) => silinder(.02, .24, x, y, 2.33, 'z', 8))), BESI); senapanMesin(K, 'r_menara_mg', .36, -1.2, 2.78, { k: .9, tiang: .3 }); K.poros('menara', .36, -.78, 2.42, ['y', -3.14, 3.14]); lampuPojok(K, .86, 3.34, 1.06);
});
// Ciri: kabin baja sipil membulat, gril miring dengan bilah, spatbor membulat besar, bak kayu berpapan, dua gandar (belakang kembar).
aset('truk-jerman-40', { nama: 'Truk angkut Jerman 1940', kelompok: LAMA, acuan: 'Opel Blitz 3,6 ton', tahun: 1940, ukuran: [2.27, 6.02, 2.8] }, K => {
  const C = CAT('#5f6467'), C2 = CAT('#4e5356'), R = .45, ys = [-1.98, 1.62];
  sasis(K, { yd: -2.6, yb: 2.8, z: .72, ys, R, X: .92, Wd: .19, cat: C2, ganda: [1], gaya: 'lubang' });
  const { H, M: Mk } = kabinKap(K, C, C2, { mukaBebas: true, yc: -1.22, yr: -.1, z0: .74, zb: 1.42, zr: 2.14, w: .9, wr: .78, dy: .2, bev: .2, xm: [.32, .56], yd: -2.62, zh: [1.38, 1.46], zk: .76, lantai: .83, zd: 1.02 });
  grilTegak(K, Mk, 'gril', 1.04, .5, .52, 7, C2); K.add('gril_puncak', silinder(.05, .5, 0, -2.6, 1.34, 'x', 12), C2);
  DUA.forEach(([s, sd]) => { K.add(`spatbor_${sd}`, `${prismaX(pita(cr([[-2.62, .56], [-2.5, .84], [-2.24, 1.0], [-1.9, 1.02], [-1.56, .9], [-1.3, .66], [-1.1, .58]], 4), .035), s > 0 ? .42 : -1.06, s > 0 ? 1.06 : -.42)} | bevel(sharp,0.012)`, C); K.add(`injakan_${sd}`, kotak(.26, 1.05, .035, s * .92, -.62, .58, .01), C2); lampuBulat(K, `lampu_${sd}`, s * .6, -2.42, 1.16, .1, C2, { kaki: .12 }); spion(K, `spion_${sd}`, s, s * .88, -1.0, 1.5, { L: .2, w: .11, h: .16 }); K.add(`tongkat_${sd}`, `${silinder(.008, .42, s * 1.02, -2.4, 1.14, 'z', 6)} | add(${bola(.026, .026, .026, s * 1.02, -2.4, 1.36, 10)})`, BESI); });
  K.add('bemper', kotak(1.7, .05, .16, 0, -2.76, .6, .015), C2); K.add('bemper_kaki', gabung(DUA.map(([s]) => kotak(.06, .2, .1, s * .42, -2.68, .64))), HITAM); peti(K, 'peti_r', .8, .55, .74, .34, .9, .4, KAYU); serep(K, 'serep', [-.78, .62, .72], .42, .19, 'x', C2);
  bakTruk(K, { y0: .06, y1: 2.98, x: 1.1, z: 1.12, h: .5, cat: C, kayu: true, papan: 2, tiang: 4 }); bangkuBak(K, { y0: .1, y1: 2.9, x: 1.08, z: 1.14, n: 4 }); tenda(K, { w: 2.2, y0: .06, y1: 2.98, z0: 1.62, z1: 2.8, bahan: CAT('#7f7c68'), lengkungan: .3 }); lampuPojok(K, .9, 2.96, .98);
});
// Ciri: kabin kotak dari papan kayu, kap sempit berradiator persegi tegak, spatbor pelat tekuk sederhana, bak papan kayu, lampu bundar menonjol.
aset('truk-soviet-34', { nama: 'Truk angkut Soviet 1934', kelompok: LAMA, acuan: 'ZIS-5V', tahun: 1934, ukuran: [2.24, 6.06, 2.16] }, K => {
  const C = CAT('#69704a'), C2 = CAT('#5a613f'), R = .46, ys = [-1.96, 1.66];
  sasis(K, { yd: -2.6, yb: 2.9, z: .74, ys, R, X: .9, Wd: .19, cat: C2, ganda: [1] });
  const { H, M: Mk } = kabinKap(K, C, C2, { mukaBebas: true, yc: -1.2, yr: -.14, z0: .78, zb: 1.44, zr: 2.14, w: .82, wr: .8, dy: .02, bev: .05, xm: [.36, .46], yd: -2.5, zh: [1.4, 1.44], zk: .78, lantai: .86, zd: 1.02, jokX: .38 });
  grilTegak(K, Mk, 'gril', 1.1, .56, .54, 12, C2); DUA.forEach(([s, sd]) => K.ulang(`papan_${sd}`, kotak(.012, .012, .6), deret(-1.1, -.22, 6).map(y => [s * (.82 + .006), y, 1.12]), HITAM));
  DUA.forEach(([s, sd]) => { K.add(`spatbor_${sd}`, prismaX(pita([[-2.56, .72], [-2.4, 1.04], [-1.66, 1.04], [-1.32, .62], [-1.16, .58]], .025), s > 0 ? .4 : -1.02, s > 0 ? 1.02 : -.4), C); K.add(`injakan_${sd}`, kotak(.28, 1.0, .04, s * .88, -.66, .58, .006), KAYU); lampuBulat(K, `lampu_${sd}`, s * .62, -2.5, 1.22, .11, C2, { kaki: .12 }); });
  K.add('bemper', kotak(1.5, .06, .12, 0, -2.76, .7, .01), C2); K.add('bemper_kaki', gabung(DUA.map(([s]) => kotak(.06, .24, .1, s * .42, -2.66, .7))), HITAM); kait(K, 'kait_l', -.42, -2.8, .7, -1); kait(K, 'kait_r', .42, -2.8, .7, -1); K.add('engkol', pipa([[0, -2.55, .62], [0, -2.82, .62], [.16, -2.82, .62], [.16, -2.92, .62]], .014), BESI);
  bakTruk(K, { y0: .02, y1: 3.02, x: 1.08, z: 1.12, h: .62, cat: C, kayu: true, papan: 3, tiang: 4 }); bangkuBak(K, { y0: .06, y1: 2.96, x: 1.06, z: 1.14, n: 4 }); peti(K, 'peti_r', .78, .5, .76, .3, .8, .34, KAYU); serep(K, 'serep', [0, 2.55, .72], .4, .18, 'z', C2); K.taruh('muatan', [0, .4, 1.15], 0, kotakAlat()); lampuPojok(K, .7, 3.0, .92, .06);
});
// Ciri: badan perahu berhaluan tumpul dengan enam roda di lekukan, kaca depan lipat, ruang muat bertepi tinggi, baling-baling di terowongan buritan.
aset('truk-amfibi-42', { nama: 'Truk amfibi roda enam', kelompok: LAMA, acuan: 'GMC DUKW', tahun: 1942, ukuran: [2.5, 9.45, 2.69] }, K => {
  const C = W.zaitun, C2 = W.zaitun2, R = .5, ys = [-2.5, 1.5, 2.64];
  const H = new Badan(K, 'H', { sisi: [[-3.7, .72], [-4.35, 1.1], [-4.66, 1.56], [-4.55, 1.74], [-2.2, 1.78], [-1.9, 1.7], [4.3, 1.7], [4.6, 1.6], [4.66, 1.2], [4.3, .82], [-3.0, .6]], tampang: [[.7, .6], [1.12, .74], [1.2, 1.0], [1.2, 1.782]], denah: [[.6, -4.66], [1.0, -4.2], [1.2, -3.5], [1.2, 4.66]], arch: ys.map(y => ({ y, r: .62, z: R, xin: .7, tinggi: .56, gaya: 'trapesium' })) });
  H.jadi('lambung', C, { tebal: .04, bibir: .018, rongga: kotak(9, 5.3, 1.3, 0, .92, 1.5), lubang: [kotak(1.72, 5.0, 1.5, 0, .92, 1.95)] });
  semuaRoda(K, { x: 1.0, ys, R, Wd: .3, cat: C2, gaya: 'lama', suspensi: null, pr: .5 }); K.ulang('gandar', silinder(.06, 1.7, 0, 0, 0, 'x', 12), ys.map(y => [0, y, R]), HITAM);
  // ambang ruang muat, pelat geladak, papan gelombang
  const tepi = [[-.9, -1.64], [.9, -1.64], [.9, 3.46], [-.9, 3.46]]; K.add('ambang', `${prismaZ(tepi, 1.68, 2.0)} | cut(${kotak(1.74, 5.04, 1, 0, .91, 1.9)})`, C); K.ulang('ambang_tulang', kotak(.04, .05, .3), deret(-1.4, 3.2, 7).flatMap(y => [[.92, y, 1.84], [-.92, y, 1.84]]), C2);
  H.tempel('geladak_palka', kotak(1.2, .9, 2, 0, -3.1, 1.8), .025, C2); tutup(K, 'palkam', [0, -2.3, H.z(0, -2.3)], { p: .7, a: 1.0, cat: C2 }); K.add('papan_ombak', `${kotak(1.9, .04, .4, 0, -4.02, 1.92, .01, [-24, 0, 0])}`, C2); K.add('papan_ombak_tangkai', gabung(DUA.map(([s]) => pipa([[s * .7, -3.96, 1.9], [s * .7, -3.6, 1.76]], .018))), BESI);
  isiKabin(K, { jok: [[-.46, -1.0, 1.42, 'sopir'], [.46, -1.0, 1.42, 'komandan']], lantai: 1.0, setir: [-.46, -1.4, 1.74, .24], dasbor: { y: -1.52, z: 1.72, w: 1.7, h: .24, d: .12 }, sandar: .5, tuasDi: [0, -1.1, 1.01] }); K.add('lantai', kotak(1.7, 5.0, .04, 0, .92, .98), KAYU); K.add('lantai_papan', gabung(deret(-.7, .7, 7).map(x => kotak(.012, 4.9, .008, x, .92, 1.004))), HITAM);
  DUA.forEach(([s, sd]) => { K.add(`bangku_${sd}`, `${kotak(.36, 3.6, .05, s * .66, 1.6, 1.44, .01)}`, KAYU); K.ulang(`bangku_kaki_${sd}`, kotak(.3, .05, .42), deret(.0, 3.2, 4).map(y => [s * .66, y, 1.21]), BESI); deret(.2, 3.0, 5).forEach((y, i) => K.duduk(s * .66, y, 1.47, `pasukan ${s < 0 ? 'kiri' : 'kanan'} ${i + 1}`, -s * Math.PI / 2)); lampuBulat(K, `lampu_${sd}`, s * .72, -4.42, 1.86, .09, C2, { kaki: .08, jaga: true }); H.pelat(`lis_${sd}`, s, [-3.6, 4.4], [1.36, 1.42], .03, C2, 0); jeriken(K, `jeriken_${sd}`, s * 1.02, -1.0, 1.7, C2); K.ulang(`dadung_${sd}`, silinder(.1, .5, 0, 0, 0, 'y', 12), [[s * 1.28, .3, 1.24], [s * 1.28, 3.7, 1.24]], KANVAS_TUA); });
  const T = b => `${b} | rot(-8,0,0) | move(0,-1.68,2.0)`; K.add('r_kaca_bingkai', T(`${prismaY(rrect(.88, .32, .02, .06, 3).map(([a, b]) => [a, b + .32]), -.018, .018)} | cut(${kotak(.8, .2, .5, -.43, 0, .33, .015)}) | cut(${kotak(.8, .2, .5, .43, 0, .33, .015)})`), C); K.add('r_kaca_bening', T(`${kotak(.81, .006, .51, -.43, 0, .33)} | add(${kotak(.81, .006, .51, .43, 0, .33)})`), BENING); K.poros('kaca', 0, -1.68, 2.0, ['x', 0, 1.5]);
  tenda(K, { w: 1.86, y0: -1.6, y1: .1, z0: 2.0, z1: 2.68, tutupDepan: false, rusuk: 3, tali: false, lengkungan: .12 }); K.add('terpal_gulung', silinder(.12, 1.7, 0, 3.3, 2.1, 'x', 12), KANVAS); K.ulang('busur_dudukan', silinder(.03, .16, 0, 0, 0, 'z', 10), deret(.5, 3.2, 4).flatMap(y => [[.86, y, 2.04], [-.86, y, 2.04]]), BESI);
  baling(K, 'air', 0, 4.36, .74, .3); K.add('kemudi_air', kotak(.03, .3, .5, 0, 4.72, .76, .01), C2); K.add('air_dudukan', kotak(.1, .24, .3, 0, 4.36, 1.06, .02), HITAM); serep(K, 'serep', [0, 4.0, 1.86], .46, .26, 'z', C2); K.add('derek', `${silinder(.13, .6, 0, 4.5, 1.86, 'x', 16)} | add(${kotak(.08, .3, .3, -.34, 4.5, 1.8, .02)}) | add(${kotak(.08, .3, .3, .34, 4.5, 1.8, .02)})`, BESI); K.add('jangkar', `${gabung([pipa([[.7, 3.5, 1.76], [.7, 4.1, 1.78]], .022), pipa(cr3([[.5, 4.0, 1.78], [.56, 4.14, 1.78], [.7, 4.2, 1.78], [.84, 4.14, 1.78], [.9, 4.0, 1.78]], 3), .022)])}`, BESI); kait(K, 'kait', .4, -4.5, 1.2, -1); kait(K, 'kait_b', -.4, -4.5, 1.2, -1); lampuPojok(K, 1.0, 4.68, 1.4);
});
// Ciri: spatbor pelat datar, kap persegi berpelindung lampu, kabin beratap kanvas, corong udara di kanan, bak terpal di atas roda kembar.
function kabinReo(K, C, C2) {
  const r = kabinKap(K, C, C2, { mukaBebas: true, yc: -1.4, yr: -.3, z0: .9, zb: 1.66, zr: 2.36, w: .98, wr: .94, dy: .04, bev: .06, xm: [.48, .62], yd: -3.02, zh: [1.6, 1.66], zk: .9, lantai: .98, zd: 1.24, atap: KANVAS });
  grilTegak(K, r.M, 'gril', 1.22, .84, .52, 10, C2); K.add('bemper', kotak(2.3, .12, .26, 0, -3.28, .8, .02), C2); DUA.forEach(([s]) => kait(K, 'kait_depan', s * .5, -3.34, .8, -1));
  DUA.forEach(([s, sd]) => { K.add(`spatbor_${sd}`, prismaX(pita([[-3.12, 1.0], [-3.06, 1.2], [-1.86, 1.24], [-1.5, .8], [-1.3, .74]], .03), s > 0 ? .5 : -1.16, s > 0 ? 1.16 : -.5), C); K.add(`injakan_${sd}`, kotak(.3, .9, .035, s * .96, -.92, .72, .008), C2); lampuKotak(K, `lampu_${sd}`, s * .82, -3.04, 1.36, C2, { w: .3, h: .18 }); spion(K, `spion_${sd}`, s, s * .98, -1.3, 1.76, { L: .24, w: .16, h: .26 }); });
  K.add('saringan_udara', `${silinder(.13, .34, .78, -1.62, 1.6, 'z', 18)} | add(${silinder(.15, .05, .78, -1.62, 1.8, 'z', 18)})`, C2); knalpot(K, 'knalpot', [[-.62, -1.9, 1.3], [-.84, -1.7, 1.3], [-.84, -1.52, 1.5], [-.84, -1.5, 2.5]], .05); return r;
}
const sasisReo = (K, C2) => { sasis(K, { yd: -3.15, yb: 3.1, z: .86, ys: [-2.36, 1.32, 2.5], R: .52, X: .98, Wd: .24, cat: C2, ganda: [1, 2] }); tangkiBbm(K, 'tangki_bbm', 1, .82, .16, .78, .9, .22, C2); peti(K, 'peti_l', -.84, .2, .8, .32, .8, .4, C2); };
aset('truk-angkut-50', { nama: 'Truk angkut dua setengah ton', kelompok: LAMA, acuan: 'M35 (Reo)', tahun: 1950, ukuran: [2.44, 6.71, 2.95] }, K => {
  const C = W.zaitun, C2 = W.zaitun2; sasisReo(K, C2); kabinReo(K, C, C2); bakTruk(K, { y0: -.12, y1: 3.36, x: 1.18, z: 1.28, h: .56, cat: C }); bangkuBak(K, { y0: -.06, y1: 3.3, x: 1.16, z: 1.3, n: 6 }); tenda(K, { w: 2.36, y0: -.12, y1: 3.36, z0: 1.84, z1: 2.95, lengkungan: .24 });
  DUA.forEach(([s, sd]) => K.add(`pagar_${sd}`, gabung([0, .16].map(d => kotak(.03, 3.4, .1, s * 1.135, 1.62, 1.94 + d, .006))), KAYU)); DUA.forEach(([s, sd]) => K.add(`lidah_${sd}`, kotak(.5, .02, .5, s * .86, 3.2, .72), KARET)); lampuPojok(K, .96, 3.34, 1.1);
});
// Ciri: kap panjang bersegi dengan spatbor menyambung tinggi, kabin kotak kecil, ban serep di belakang kabin, enam roda tunggal besar.
export function kabinUral(K, C, C2) {
  const r = kabinKap(K, C, C2, { mukaBebas: true, yc: -1.72, yr: -.62, z0: 1.0, zb: 1.76, zr: 2.6, w: 1.0, wr: .94, dy: .08, bev: .08, xm: [.62, .74], yd: -3.42, zh: [1.72, 1.8], zk: 1.0, lantai: 1.12, zd: 1.48 });
  K.add('radiator', kotak(1.0, .03, .5, 0, -3.445, 1.38), HITAM); K.add('gril', gabung(deret(1.18, 1.58, 6).map(z => kotak(1.02, .035, .035, 0, -3.462, z, .006))), C2); K.add('gril_bingkai', `${kotak(1.12, .04, .62, 0, -3.45, 1.38, .02)} | cut(${kotak(1.0, .2, .5, 0, -3.45, 1.38)})`, C);
  DUA.forEach(([s, sd]) => { K.add(`spatbor_${sd}`, `${prismaX(pita([[-3.5, 1.1], [-3.44, 1.42], [-3.3, 1.5], [-1.9, 1.5], [-1.74, 1.36], [-1.72, 1.0]], .035), s > 0 ? .66 : -1.24, s > 0 ? 1.24 : -.66)} | add(${prismaX([[-3.5, 1.1], [-3.44, 1.42], [-3.3, 1.5], [-3.22, 1.5], [-3.3, 1.1]], s > 0 ? .7 : -1.24, s > 0 ? 1.24 : -.7)})`, C); K.add(`injakan_${sd}`, kotak(.3, .9, .035, s * 1.02, -1.16, .8, .008), C2); K.add(`lampu_${sd}`, silinder(.11, .04, s * .94, -3.49, 1.3, 'y', 18), LAMPU); K.add(`lampu_rumah_${sd}`, `${silinder(.135, .05, s * .94, -3.47, 1.3, 'y', 18)}`, HITAM); spion(K, `spion_${sd}`, s, s * 1.0, -1.6, 1.84, { L: .24, w: .16, h: .3 }); });
  K.add('bemper', kotak(2.34, .14, .24, 0, -3.62, .92, .03), C2); DUA.forEach(([s]) => kait(K, 'kait_depan', s * .5, -3.68, .92, -1)); return r;
}
export const sasisUral = (K, C2, yb = 3.6) => { sasis(K, { yd: -3.5, yb, z: .98, ys: [-2.6, 1.25, 2.65], R: .62, X: 1.02, Wd: .38, cat: C2, gaya: 'lama', dz: .22, pr: .5 }); tangkiBbm(K, 'tangki_bbm', -1, .92, .0, .86, 1.1, .28, C2); peti(K, 'peti_r', .92, .0, .9, .4, 1.0, .5, C2); serep(K, 'serep', [.28, -.4, 1.72], .6, .36, 'y', C2); K.add('serep_rangka', gabung([pipa([[-.5, -.26, 1.1], [-.5, -.26, 2.3], [1.0, -.26, 2.3], [1.0, -.26, 1.1]], .03), kotak(1.5, .4, .06, .25, -.4, 1.1)]), HITAM); };
aset('truk-soviet-77', { nama: 'Truk angkut roda enam Soviet', kelompok: BARU, acuan: 'Ural-4320', tahun: 1977, ukuran: [2.5, 7.37, 2.95] }, K => {
  const C = W.soviet, C2 = W.soviet2; sasisUral(K, C2); kabinUral(K, C, C2); bakTruk(K, { y0: -.12, y1: 3.72, x: 1.22, z: 1.42, h: .6, cat: C, kayu: false }); bangkuBak(K, { y0: -.06, y1: 3.66, x: 1.2, z: 1.44, n: 6, h: .4 }); tenda(K, { w: 2.44, y0: -.12, y1: 3.72, z0: 2.02, z1: 2.98, lengkungan: .16, bahan: CAT('#77785a') }); lampuPojok(K, 1.0, 3.72, 1.2); DUA.forEach(([s, sd]) => K.add(`lidah_${sd}`, kotak(.5, .02, .5, s * .96, 3.5, .9), KARET));
});
aset('truk-soviet-64', { nama: 'Truk ringan muka datar Soviet', kelompok: BARU, acuan: 'GAZ-66', tahun: 1964, ukuran: [2.32, 5.81, 2.52] }, K => {
  const C = W.soviet, C2 = W.soviet2, R = .55, ys = [-1.72, 1.58]; kabinGaz(K, C, C2); sasisGaz(K, C2);
  bakTruk(K, { y0: -.72, y1: 2.72, x: 1.12, z: 1.2, h: .6, cat: C }); bangkuBak(K, { y0: -.68, y1: 2.66, x: 1.1, z: 1.22, n: 5, h: .26 }); tenda(K, { w: 2.24, y0: -.72, y1: 2.72, z0: 1.8, z1: 2.62, lengkungan: .16, bahan: CAT('#77785a') }); lampuPojok(K, .9, 2.74, 1.04);
});
// Ciri GAZ-66: kabin pendek di atas roda depan, atap membulat, muka datar rata dengan gril lebar dan dua lampu bundar, roda besar.
export function kabinGaz(K, C, C2) {
  const H = kabinDatar(K, C, C2, { mukaBebas: true, yd: -2.76, yr: -.96, z0: .84, zb: 1.6, zr: 2.44, w: 1.06, wr: .92, dy: .18, dyb: .12, bev: .16, lantai: 1.02, zd: 1.32, jokX: .54, arch: { y: -1.72, r: .64, z: .55, xin: .7, tinggi: .62 }, tebal: .04 });
  K.add('radiator', kotak(1.1, .03, .26, 0, -2.765, 1.3), HITAM); K.add('gril', gabung(deret(1.2, 1.4, 4).map(z => kotak(1.12, .03, .03, 0, -2.78, z, .005))), C2); DUA.forEach(([s, sd]) => { lampuBulat(K, `lampu_${sd}`, s * .74, -2.78, 1.3, .1, C2, { jaga: true }); spion(K, `spion_${sd}`, s, s * 1.0, -2.6, 1.72, { L: .24, w: .15, h: .28 }); }); K.add('bemper', kotak(2.1, .12, .2, 0, -2.86, .8, .03), C2); K.add('terowongan', kotak(.46, 1.2, .5, 0, -1.72, 1.36, .06), CAT('#4a4c40')); return H;
}
export const sasisGaz = (K, C2) => { sasis(K, { yd: -2.6, yb: 2.66, z: .86, ys: [-1.72, 1.58], R: .55, X: .92, Wd: .32, cat: C2, gaya: 'lama', pr: .5 }); tangkiBbm(K, 'tangki_bbm', 1, .82, .06, .78, .8, .22, C2); tangkiBbm(K, 'tangki_bbm2', -1, .82, .06, .78, .8, .22, C2); };

/* ---------- TRUK ANGKUT MODERN ---------- */
// Ciri: kabin kotak muka tegak bersudut serong, gril lebar bergaris mendatar, bemper baja bersegi, tiga gandar tunggal, bak terpal tinggi.
export function kabinKamaz(K, C, C2) {
  const H = kabinDatar(K, C, C2, { mukaBebas: true, yd: -3.84, yr: -1.9, z0: 1.06, zb: 1.98, zr: 2.94, w: 1.2, wr: 1.1, dy: .16, dyb: .1, bev: .12, lantai: 1.42, zd: 1.8, jokX: .58, arch: { y: -2.62, r: .74, z: .62, xin: .84, tinggi: .72 } });
  K.add('radiator', kotak(1.7, .03, .5, 0, -3.845, 1.56), HITAM); K.add('gril', gabung(deret(1.36, 1.76, 6).map(z => kotak(1.72, .035, .04, 0, -3.862, z, .006))), C2); K.add('bemper', `${prismaX([[-3.98, .84], [-4.0, 1.12], [-3.8, 1.16], [-3.7, .8]], -1.22, 1.22)} | bevel(sharp,0.02)`, C2); DUA.forEach(([s, sd]) => { K.add(`lampu_${sd}`, kotak(.28, .04, .15, s * .94, -4.0, 1.0, .012), LAMPU); spion(K, `spion_${sd}`, s, s * 1.14, -3.64, 2.1, { L: .24, w: .18, h: .42 }); injakan(K, `injak_${sd}`, s, s * 1.16, -3.4, [.76]); }); K.add('wiper', gabung([-.5, .1].map(x => kotak(.5, .014, .014, x, -3.87, 2.06, 0, [0, -8, 0]))), HITAM); return H;
}
export const sasisKamaz = (K, C2, yb = 3.7) => { sasis(K, { yd: -3.7, yb, z: 1.02, ys: [-2.62, 1.2, 2.55], R: .62, X: 1.02, Wd: .4, cat: C2, gaya: 'modern', dz: .24, pr: .52 }); K.add('tangki_bbm', kotak(.46, 1.2, .56, -.96, -.3, .9, .08), C2); K.ulang('tangki_sabuk', kotak(.48, .05, .58, 0, 0, 0, .08), [[-.96, -.6, .9], [-.96, 0, .9]], HITAM); peti(K, 'peti_r', .96, -.3, .92, .44, 1.2, .5, C2); };
aset('truk-rusia-95', { nama: 'Truk angkut muka datar Rusia', kelompok: BARU, acuan: 'KamAZ-5350', tahun: 1995, ukuran: [2.5, 7.85, 3.25] }, K => {
  const C = CAT('#5c6547'), C2 = CAT('#4d563b'); sasisKamaz(K, C2); kabinKamaz(K, C, C2); bakTruk(K, { y0: -1.42, y1: 3.8, x: 1.22, z: 1.46, h: .56, cat: C }); bangkuBak(K, { y0: -1.36, y1: 3.74, x: 1.2, z: 1.48, n: 7 }); tenda(K, { w: 2.44, y0: -1.42, y1: 3.8, z0: 2.02, z1: 3.25, lengkungan: .16, bahan: CAT('#6d6f52'), rusuk: 5 }); serep(K, 'serep', [0, -1.66, 1.9], .58, .36, 'y', C2); lampuPojok(K, 1.0, 3.8, 1.24);
});
// Ciri: kabin lapis baja serba bidang datar bersudut, kaca kecil miring, empat gandar (2 + 2), rak muat berkontainer.
aset('truk-jerman-05', { nama: 'Truk taktis roda delapan Jerman', kelompok: BARU, acuan: 'MAN HX77 8×8', tahun: 2005, ukuran: [2.5, 10.0, 3.1] }, K => {
  const C = W.nato, C2 = W.nato2, R = .64;
  sasis(K, { yd: -4.8, yb: 4.8, z: 1.04, ys: [-3.7, -2.0, 2.2, 3.65], R, X: 1.04, Wd: .4, cat: C2, gaya: 'modern', dz: .28, pr: .52 });
  const H = kabinDatar(K, C, C2, { mukaBebas: true, yd: -4.92, yr: -3.0, z0: 1.1, zb: 1.96, zr: 2.94, w: 1.22, wr: 1.04, dy: .34, dyb: .14, bev: .06, lantai: 1.44, zd: 1.8, jokX: .56, sudut: .26, serong: .3, arch: { y: -3.7, r: .76, z: R, xin: .84, tinggi: .74, gaya: 'trapesium' } });
  kisi(K, 'gril', 0, -4.93, 1.62, 1.2, .42, C2, { bidang: 'depan', bilah: 6 }); K.add('bemper', `${prismaX([[-5.0, .86], [-5.02, 1.2], [-4.8, 1.26], [-4.66, .8]], -1.18, 1.18)} | bevel(sharp,0.03)`, C2); K.add('spatbor_tengah', gabung(DUA.map(([s]) => prismaX(pita([[-2.86, 1.0], [-2.66, 1.4], [-1.36, 1.4], [-1.16, 1.0]], .03), s > 0 ? .84 : -1.24, s > 0 ? 1.24 : -.84))), HITAM);
  DUA.forEach(([s, sd]) => { lampuKotak(K, `lampu_${sd}`, s * .92, -5.02, 1.04, C2, { w: .3, h: .16, jaga: false }); spion(K, `spion_${sd}`, s, s * 1.14, -4.66, 2.1, { L: .22, w: .18, h: .42 }); injakan(K, `injak_${sd}`, s, s * 1.18, -4.46, [.78]); K.add(`spatbor_belakang_${sd}`, prismaX(pita([[1.36, 1.0], [1.54, 1.4], [4.3, 1.4], [4.5, 1.0]], .03), s > 0 ? .84 : -1.24, s > 0 ? 1.24 : -.84), HITAM); });
  K.add('mesin_tutup', `${kotak(1.7, 1.1, .9, 0, -2.36, 1.66, .04)}`, C2); kisi(K, 'mesin_kisi', 0, -2.36, 2.13, 1.4, .8, C2, { bilah: 7 }); knalpot(K, 'knalpot', [[1.0, -2.5, 1.5], [1.08, -2.5, 1.7], [1.08, -2.5, 3.0]], .07); serep(K, 'serep', [-.2, -1.5, 1.94], .6, .38, 'y', C2); K.add('tangki_bbm', kotak(.46, 1.8, .6, -.96, -.1, .9, .08), C2); peti(K, 'peti_r', .96, -.1, .92, .46, 1.8, .56, C2);
  // rak muat berpengait + kontainer bergelombang
  K.add('rak_muat', `${kotak(2.42, 5.9, .16, 0, 1.9, 1.42, .02)} | add(${kotak(2.2, .12, 1.6, 0, -1.0, 2.2, .02)}) | add(${kotak(.2, .5, .2, 0, -1.12, 2.96, .04)})`, HITAM); K.add('kontainer', `${kotak(2.42, 5.5, 1.55, 0, 2.05, 2.28, .02)}`, C); DUA.forEach(([s, sd]) => K.ulang(`kontainer_alur_${sd}`, kotak(.03, .12, 1.4, 0, 0, 0, .01), deret(-.5, 4.6, 16).map(y => [s * 1.215, y, 2.28]), C2)); K.ulang('kontainer_siku', kotak(.18, .18, .14, 0, 0, 0, .02), [[-1.14, -.62, 3.0], [1.14, -.62, 3.0], [-1.14, 4.72, 3.0], [1.14, 4.72, 3.0], [-1.14, -.62, 1.56], [1.14, -.62, 1.56], [-1.14, 4.72, 1.56], [1.14, 4.72, 1.56]], HITAM); K.ulang('kontainer_pintu', kotak(1.12, .03, 1.4, 0, 0, 0, .01), [[-.58, 4.81, 2.28], [.58, 4.81, 2.28]], C2); K.ulang('kontainer_batang', silinder(.018, 1.44, 0, 0, 0, 'z', 8), [[-.8, 4.84, 2.28], [-.3, 4.84, 2.28], [.3, 4.84, 2.28], [.8, 4.84, 2.28]], BESI); lampuPojok(K, 1.0, 4.86, 1.16);
});
// Ciri: kabin rendah lebar bermuka datar berkaca besar, mesin di belakang kabin, bak rendah panjang, derek lipat di buntut, delapan roda.
aset('truk-berat-82', { nama: 'Truk berat serba medan Amerika', kelompok: BARU, acuan: 'Oshkosh HEMTT M977', tahun: 1982, ukuran: [2.44, 10.17, 2.59] }, K => {
  const C = W.nato, C2 = W.nato2, lr = [], R = .66;
  sasis(K, { yd: -4.6, yb: 4.8, z: 1.02, ys: [-3.05, -1.5, 2.25, 3.8], R, X: 1.0, Wd: .42, cat: C2, gaya: 'modern', dz: .28, pr: .5 });
  const H = kabinDatar(K, C, C2, { mukaBebas: true, yd: -5.0, yr: -3.46, z0: .78, zb: 1.6, zr: 2.58, w: 1.2, wr: 1.12, dy: .1, dyb: .24, bev: .08, lantai: 1.0, jokX: .56, sudut: .2, serong: .16, zd0: .92 });
  grilTegak(K, null, 'gril', 1.18, 1.3, .34, 14, C2, -5.0); DUA.forEach(([s, sd]) => { lampuBulat(K, `lampu_${sd}`, s * .88, -4.98, 1.18, .1, C2); spion(K, `spion_${sd}`, s, s * 1.16, -4.8, 1.8, { L: .24, w: .18, h: .4 }); injakan(K, `injak_${sd}`, s, s * 1.12, -4.36, [.62]); K.add(`spatbor_depan_${sd}`, prismaX(pita([[-3.84, 1.06], [-3.66, 1.42], [-.88, 1.42], [-.7, 1.06]], .03), s > 0 ? .76 : -1.22, s > 0 ? 1.22 : -.76), C); }); K.add('bemper', `${kotak(2.36, .16, .3, 0, -4.96, .8, .04)}`, C2); DUA.forEach(([s]) => sekel(K, 'sekel', s * .6, -5.02, .78, -1));
  K.add('rumah_mesin', `${kotak(1.5, 1.9, .92, 0, -2.3, 1.72, .06)}`, C); kisi(K, 'kisi_mesin', 0, -2.3, 2.2, 1.2, 1.5, C2, { bilah: 9 }); kisi(K, 'kisi_mesin_l', -.765, -2.3, 1.8, 1.4, .5, C2, { bidang: 'samping', s: -1, bilah: 8 }); kisi(K, 'kisi_mesin_r', .765, -2.3, 1.8, 1.4, .5, C2, { bidang: 'samping', s: 1, bilah: 8 }); knalpot(K, 'knalpot', [[.9, -2.0, 1.46], [1.0, -1.5, 1.5], [1.0, -1.36, 1.7], [1.0, -1.36, 2.56]], .07, { peredam: [1.0, -1.36, 2.1, .6, .12, 'z'] }); serep(K, 'serep', [-.35, -1.0, 1.9], .62, .4, 'y', C2); K.add('serep_rangka', kotak(1.7, .1, 1.2, 0, -.72, 1.8, .02), HITAM);
  bakTruk(K, { y0: -.6, y1: 4.3, x: 1.2, z: 1.46, h: .5, cat: C, tiang: 6 }); [[-.5, .4], [.5, .4], [-.5, 1.7], [.5, 1.7]].forEach(([x, y], i) => { K.add(`peti_muatan${i}`, kotak(.9, 1.1, .7, x, y, 1.86, .02), i % 3 ? KAYU : W.zaitun2); K.add(`peti_lis${i}`, gabung([-.4, .4].map(d => kotak(.93, .08, .73, x, y + d, 1.865, .005))), i % 3 ? KAYU : W.zaitun); }); K.add('peti_tali', gabung([.2, 1.9].map(y => pipa([[-1.1, y, 1.96], [-.9, y, 2.25], [.9, y, 2.25], [1.1, y, 1.96]], .018))), TALI);
  // derek lipat di buntut
  K.add('r_derek_tiang', `${silinder(.2, .5, .0, 4.62, 1.5, 'z', 18)} | add(${kotak(.4, .4, .9, 0, 4.62, 2.0, .04)})`, C2); K.add('r_derek_lengan', `${kotak(.22, 2.6, .24, 0, 3.42, 2.42, .03)} | add(${kotak(.16, 1.6, .16, 0, 2.4, 2.42, .02)}) | add(${pipa([[0, 4.5, 1.9], [0, 3.6, 2.32]], .055)})`, C); K.add('r_derek_kait', `${pipa([[0, 1.62, 2.4], [0, 1.62, 2.28]], .012)} | add(${kotak(.12, .1, .12, 0, 1.62, 2.26, .02)})`, BESI); K.poros('derek', 0, 4.62, 1.4, ['y', -3.14, 3.14]); K.D.catatan = 'derek diputar sesudah muatan dikeluarkan'; lampuPojok(K, 1.0, 4.84, 1.1); K.add('bemper_belakang', kotak(2.2, .12, .24, 0, 4.9, .9, .03), C2);
});
// Ciri: kap besar miring turun ke depan menyatu dengan spatbor lebar, kabin bersudut dengan kaca tegak, enam roda besar berjarak rata, bak tinggi terpal.
aset('truk-marinir-01', { nama: 'Truk serba medan marinir', kelompok: BARU, acuan: 'Oshkosh MTVR MK23', tahun: 2001, ukuran: [2.5, 8.0, 3.2] }, K => {
  const C = W.gurun, C2 = W.gurun2, R = .66;
  sasis(K, { yd: -3.8, yb: 3.8, z: 1.06, ys: [-2.62, 1.12, 2.62], R, X: 1.03, Wd: .42, cat: C2, gaya: 'modern', dz: .26, pr: .5 });
  const { H, M: Mk } = kabinKap(K, C, C2, { mukaBebas: true, yc: -1.66, yr: -.36, z0: 1.1, zb: 1.92, zr: 2.78, w: 1.12, wr: 1.02, dy: .14, bev: .08, xm: [.84, .92], yd: -3.62, zh: [1.52, 1.94], zk: 1.1, lantai: 1.3, zd: 1.66, kisiSamping: false, jokX: .5 });
  K.add('radiator', kotak(1.0, .03, .3, 0, -3.645, 1.3), HITAM); K.add('gril', gabung(deret(-.44, .44, 8).map(x => kotak(.05, .035, .3, x, -3.66, 1.3, .006))), C2); K.add('bemper', kotak(2.3, .16, .34, 0, -3.84, .98, .04), C2); DUA.forEach(([s]) => sekel(K, 'sekel', s * .56, -3.92, .96, -1));
  DUA.forEach(([s, sd]) => { K.add(`spatbor_${sd}`, `${prismaX([[-3.66, 1.16], [-3.62, 1.44], [-3.2, 1.56], [-1.9, 1.72], [-1.7, 1.66], [-1.7, 1.1], [-1.9, 1.2], [-2.1, 1.44], [-3.14, 1.44], [-3.36, 1.16]], s > 0 ? .8 : -1.24, s > 0 ? 1.24 : -.8)} | bevel(sharp,0.02)`, C); lampuKotak(K, `lampu_${sd}`, s * .98, -3.66, 1.3, C2, { w: .3, h: .18, jaga: false }); spion(K, `spion_${sd}`, s, s * 1.1, -1.52, 2.0, { L: .24, w: .18, h: .4 }); K.add(`injakan_${sd}`, kotak(.3, 1.1, .04, s * 1.06, -1.0, .86, .01), C2); K.add(`spatbor_belakang_${sd}`, prismaX(pita([[.26, 1.06], [.44, 1.42], [3.3, 1.42], [3.5, 1.06]], .03), s > 0 ? .8 : -1.24, s > 0 ? 1.24 : -.8), HITAM); });
  K.add('tangki_bbm', kotak(.44, 1.0, .56, -.98, -.28, .94, .08), C2); peti(K, 'peti_r', .98, -.28, .96, .42, 1.0, .5, C2); knalpot(K, 'knalpot', [[.9, -.3, 1.3], [1.0, -.2, 1.5], [1.0, -.2, 2.9]], .06); serep(K, 'serep', [-.2, -.08, 2.0], .62, .4, 'y', C2);
  bakTruk(K, { y0: .28, y1: 3.86, x: 1.22, z: 1.52, h: .56, cat: C }); bangkuBak(K, { y0: .34, y1: 3.8, x: 1.2, z: 1.54, n: 6 }); tenda(K, { w: 2.44, y0: .28, y1: 3.86, z0: 2.08, z1: 3.2, lengkungan: .16, bahan: CAT('#a49a7c') }); lampuPojok(K, 1.0, 3.88, 1.28);
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-roda-3.mjs', ASET); else daftarkan(ASET);
