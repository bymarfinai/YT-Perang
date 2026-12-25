// Kit alutsista: jet buatan Prancis, Israel, Swedia, Italia, Kanada, Ceko, Jerman, dan Jepang (tambahan). Mesin keluarganya di kit-alut-jet.mjs (baca kepalanya untuk arti data).
// Pakai: node tools/forma/kit-alut-jet-12.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci>
import { jet as buat, tulis, Kulit, kakiRoda, kotak, silinder, pipa, bola, bubutY, HITAM, BENING, KROM, LAMPU, CAT, DUA, M, hex, f, pts2 } from './kit-alut-jet.mjs';
import { G1, G2, G3, G4, GS, GL, G45, G5, PERAK, KACA_GELAP, KACA_CARI, lonjong, lempengX, moncong, kait } from './kit-alut-jet-10.mjs';
export const DATA = {};
/** bubut dengan profil [jari-jari, jarak ke belakang dari titik awal] */
const bubutB = (p, ...r) => bubutY(p.map(([a, b]) => [a, -b]), ...r);
const ASET = {}, jet = (k, i, S, c) => buat(k, i, S, c, DATA, ASET);

/** resep keluarga delta tawon (Mirage III dan turunannya); o menimpa bagian */
const deltaTawon = (o = {}) => {
  const Z = 1.8, S = {
    cat: { atas: '#8f8a6a', bawah: '#a9b4b9', sirip: '#8f8a6a', radom: '#8f8a6a', kilap: [.7, .08], garis: '#5a5746' }, kamo: { warna: ['#5e6a50'], n: [5], r: [1.5], lebar: 4, benih: 14 }, panjang: 14.4,
    badan: [[0, .012, .012, .012, Z - .02], [.3, .07, .07, .07, Z - .02], [1.3, .24, .23, .24, Z - .01], [2.7, .41, .41, .45, Z], [4.4, .5, .52, .56, Z], [6.2, .58, .54, .58, Z], [8.6, .6, .55, .58, Z], [11, .56, .54, .55, Z], [13.2, .47, .47, .47, Z]],
    radom: 1.55, panel: [2.2, 6.6, 8.2, 9.8, 11.4, 12.6], pitot: [0, Z - .02, .03, .65],
    kanopi: { st: [[3.0, .05, Z + .43], [3.5, .26, Z + .72], [4.1, .33, Z + .89], [4.8, .31, Z + .88], [5.8, .15, Z + .62]], depan: 3.75, kursi: [[4.55]], jeruji: [1.05] },
    mulut: [{ x: .5, st: [[5.0, .3, .45, .45, Z - .03], [6.2, .36, .48, .5, Z - .03], [8.2, .26, .4, .44, Z], [9.8, .08, .2, .2, Z]], miring: [0, 14], geser: .08, tebal: .02, dalam: .8, kerucut: [.54, 4.8, .22, .75, Z - .03] }],
    lain: [{ id: 'punuk', st: [[5.5, .14, .3, .2, Z + .3], [7, .17, .3, .2, Z + .36], [10, .13, .2, .2, Z + .4], [12.4, .06, .1, .2, Z + .38]], seg: 12 }],
    sayap: { st: [[.5, 5.85, 6.55, Z - .3, .26], [4.11, 12.0, .65, Z - .3, .03]], gerakan: [.8, 3.8, .55, 'elev'], garis: [[1.0, .09, 3.8, .12], [2.3, .9, 2.32, .99]], rusuk: [2.3], pagar: [[2.75, .0, .06, .1]] },
    sirip: [{ st: [[Z + .45, 8.7, 4.4, 0, .2], [Z + .9, 9.9, 3.4, 0, .16], [4.5, 12.4, 1.1, 0, .05]], kemudi: [Z + .75, Z + 2.2, .6] }],
    nosel: { s: 13.1, z: Z, R: .48, L: 1.1, R2: .4 }, roda: { depan: [4.35, .23, .13, 1, 1.4], utama: [1.57, 9.1, .38, .18, 1] },
    muatan: [], antena: [[7.6, .24]], antenab: [[4.2, .2]],
  };
  return Object.assign(S, o);
};
/* hidung diperpanjang p m ke depan; R = jari-jari di s = 1,3 */
const hidungPanjang = (S, p, R, turun = 0) => { const Z = 1.8; S.badan.splice(0, 3, [-p, .012, .012, .012, Z - .02 - turun], [-p + .3, R * .36, R * .36, R * .36, Z - .02 - turun], [.35, R * .78, R * .78, R * .8, Z - .02 - turun * .7], [1.3, R, R, R * 1.04, Z - .01 - turun * .3]); S.radom = .2; S.geser = (S.geser || 0) + p / 2; return S; };

/* Ciri: delta polos berhidung RAMPING PANJANG tanpa radar, banyak bom di bawah badan, loreng gurun. Versi serang yang dibajak rancangannya menjadi Nesher. P 15,55 × L 8,22 × T 4,5 */
jet('jet-delta-serang-67', ['Jet delta serang gurun', G2, 'Mirage 5', 1967, [8.22, 15.55, 4.5]],
  hidungPanjang(deltaTawon({ cat: { atas: '#b99a68', bawah: '#a9b4b9', sirip: '#b99a68', radom: '#b99a68', kilap: [.7, .08], garis: '#7a6644' }, kamo: { warna: ['#6d6b45', '#8a6a48'], n: [5, 4], r: [1.4, 1.2], lebar: 4, benih: 67 }, pitot: [.0, 1.72, .03, .02], antenab: [[4.4, .2]],
    muatan: [['aim9b', 3.4, { ts: .14 }], ['tangki', 2.15, { R: .27, L: 4.4, s: 7.4, w: '#a9b4b9', ts: .2 }], ['mk82', .42, { badan: 1, s: 7.0, ts: .16 }]] }), 1.05, .2, .02),
  (K, J) => K.add('pitot_bawah', pipa([[0, .2, 1.68], [0, .0, 1.56], [0, -1.0, 1.54]], .016, 6), KROM));

/* Ciri: delta tawon dengan SIRIP DEPAN tetap di atas mulut udara, pantat gemuk mesin besar, corong pendingin di kaki sirip, hidung panjang berujung hitam, segitiga hitam-kuning di sayap (tanpa lambang). P 15,65 × L 8,22 × T 4,55 */
{
  const Z = 1.8, S = hidungPanjang(deltaTawon({ cat: { atas: '#8b8f86', bawah: '#a9b4b9', sirip: '#8b8f86', radom: '#33373a', kilap: [.7, .08], garis: '#4c504a' }, kamo: { warna: ['#66706f'], n: [5], r: [1.6], lebar: 4, benih: 76 }, pitot: null, era: 'layar',
    kanard: { st: [[.62, 5.5, 1.75, Z + .42, .09], [1.75, 6.75, .7, Z + .5, .04], [1.86, 6.95, .4, Z + .5, .02]] },
    muatan: [['python', 3.35, { ts: .16 }], ['tangki', 2.1, { R: .33, L: 4.9, s: 7.0, w: '#a9b4b9', ts: .2 }], ['gbu12', 0, { badan: 1, s: 7.4, ts: .16 }]] }), 1.15, .23, .05);
  S.badan = S.badan.map(q => q[0] >= 11 ? [q[0], q[1] + .06, q[2] + .06, q[3] + .06, q[4]] : q); S.badan[S.badan.length - 1][0] = 12.95; S.sirip[0].st[2] = [4.55, 12.4, 1.1, 0, .05];
  S.nosel = { s: 12.9, z: Z, R: .53, L: 1.0, R2: .44 };
  jet('jet-singa-muda-76', ['Jet delta sirip depan Israel', G3, 'IAI Kfir C.7', 1976, [8.22, 15.65, 4.55]], S, (K, J) => {
    K.add('corong_sirip', silinder(.13, .5, 0, 9.1, Z + .72, 'y', 14), J.B.atas); K.add('corong_sirip_lubang', silinder(.1, .02, 0, 8.845, Z + .72, 'y', 14), HITAM);
    K.ulang('corong_samping', kotak(.1, .34, .16, 0, 0, 0, .03), [[-.5, 10.9, Z + .42], [.5, 10.9, Z + .42]], J.B.logam);
  });
}

/* Ciri: delta serbabisa versi kapal induk: roda depan TINGGI menopang palang katapel sehingga hidung mendongak, kait besar, tangga lipat, abu-abu polos. P 15,27 × L 10,86 × T 5,34 */
jet('jet-delta-kapal-induk-04', ['Jet delta kapal induk', G45, 'Rafale M', 2004, [10.86, 15.27, 5.34]], {
  cat: { atas: '#7a848a', bawah: '#7a848a', sirip: '#7a848a', radom: '#6b757b' }, era: 'lebar', tongkat: 'kanan', panjang: 14.8,
  badan: [[0, .012, .012, .012, 2.24], [.2, .08, .08, .08, 2.24], [1.1, .33, .33, .32, 2.27], [2.5, .48, .52, .5, 2.31], [4.2, .58, .68, .6, 2.34], [6, .72, .76, .62, 2.35, 2.2], [9, .95, .62, .64, 2.29, 2.5], [12, .92, .52, .58, 2.24, 2.7], [13.7, .8, .46, .5, 2.22, 2.7]],
  radom: 1.35, panel: [1.95, 7, 8.6, 10.2, 11.6, 12.8], pitot: [0, 2.24, .03, .45],
  kanopi: { st: [[2.0, .07, 2.8], [2.45, .32, 3.14], [3.1, .42, 3.37], [3.9, .4, 3.37], [5.1, .22, 3.13]], depan: 2.75, buka: 'samping', kursi: [[3.6]] },
  mulut: [{ x: .72, st: [[4.7, .38, .42, .48, 1.8, 2.5], [6, .48, .5, .52, 1.78, 2.6], [8.5, .5, .5, .52, 1.8, 2.4], [11.6, .26, .32, .36, 1.95]], miring: [0, 16], geser: .1, tebal: .028, dalam: .8 }],
  kanard: { st: [[.72, 5.0, 2.2, 2.8, .12], [2.2, 6.6, .85, 2.82, .04], [2.4, 6.85, .45, 2.83, .02]], sPoros: 6.5 },
  sayap: { st: [[.75, 6.5, 7.0, 2.14, .34], [1.6, 7.95, 5.55, 2.12, .28], [5.17, 12.0, 1.4, 2.06, .06]], gerakan: [1.7, 4.9, .62, 'elev'], garis: [[1.7, .08, 5.0, .14]], rusuk: [3.3], lampu: 0 },
  sirip: [{ st: [[2.7, 9.0, 4.9, 0, .3], [3.15, 10.1, 3.85, 0, .24], [5.0, 12.9, 1.6, 0, .1], [5.34, 13.4, 1.0, 0, .05]], kemudi: [3.0, 4.8, .55] }],
  nosel: { x: .42, s: 13.55, z: 2.2, R: .41, L: 1.1, R2: .32 },
  roda: { depan: [4.4, .29, .15, 2, 1.8], utama: [1.35, 9.0, .39, .24, 1, 1.75], miring: .8 },
  muatan: [['mica', 5.23, { ujung: 1 }], ['tangki', 3.0, { R: .3, L: 4.4, ts: .24, s: 7.6, w: '#7a848a' }], ['mica', 4.1, { ts: .18 }], ['exocet', 0, { badan: 1, s: 7.0, ts: .16 }]],
  antena: [[7.2, .2]],
}, (K, J) => {
  K.add('batang_isi', pipa([[.26, 2.7, 2.74], [.28, 2.2, 2.98], [.28, 1.7, 3.06], [.28, .95, 3.06]], .035), J.B.atas); K.add('batang_isi_ujung', silinder(.045, .16, .28, .9, 3.06, 'y', 10), KROM); K.add('pencari', bola(.1, .13, .1, 0, 1.85, 2.72, 12), KACA_CARI);
  K.add('r_kakid_katapel', `${kotak(.07, .5, .07, 0, 4.1, .5, .015, [-18, 0, 0])} | add(${kotak(.34, .06, .05, 0, 3.86, .42, .01)})`, J.B.logam); kait(K, J, 12.4, 14.3, 1.64, 1.2);
});

/* Ciri: jet serang kapal induk mungil: sayap menyapu tinggi di bahu, mulut udara tipis di sisi kokpit, ekor datar di tengah sirip, satu Exocet di bawah sayap kanan dan tangki di kiri. Penenggelam HMS Sheffield 1982. P 14,31 × L 9,6 × T 3,86 */
jet('jet-serang-exocet-78', ['Jet serang kapal induk Exocet', GS, 'Dassault Super Étendard', 1978, [9.6, 14.31, 3.86]], {
  cat: { atas: '#4f5c66', bawah: '#cfd2c9', sirip: '#4f5c66', radom: '#6b757b', garis: '#38434b' }, panjang: 14.1, geser: .1,
  badan: [[0, .012, .012, .012, 1.66], [.3, .13, .13, .13, 1.66], [1.2, .35, .36, .36, 1.68], [2.6, .5, .58, .54, 1.72], [4.6, .56, .68, .6, 1.76], [7, .6, .62, .58, 1.78, 2.2], [9.6, .54, .54, .52, 1.8], [12, .43, .43, .42, 1.84], [13.4, .38, .38, .38, 1.86]],
  radom: 1.1, panel: [1.7, 6.4, 7.8, 9.2, 10.6, 12], pitot: [0, 1.66, .025, .2],
  kanopi: { st: [[2.0, .06, 2.2], [2.45, .29, 2.54], [3.1, .37, 2.76], [3.9, .35, 2.76], [5.0, .19, 2.5]], depan: 2.75, kursi: [[3.6]], jeruji: [1.0] },
  mulut: [{ x: .6, st: [[3.7, .2, .4, .42, 1.72, 2.8], [4.8, .27, .44, .46, 1.72, 2.8], [6.8, .24, .4, .42, 1.74, 2.4], [8.8, .06, .2, .2, 1.78]], miring: [0, 14], geser: .06, tebal: .02, dalam: .7, sekat: [.53, 3.5, .35, 1.74, .7] }],
  sayap: { st: [[.45, 5.4, 4.6, 1.98, .36], [1.5, 6.6, 3.65, 1.94, .3], [4.45, 9.95, 1.7, 1.8, .11], [4.8, 10.4, 1.0, 1.78, .04]], gerakan: [2.6, 4.35, .4, 'aileron'], garis: [[.9, .78, 2.4, .76], [.9, .1, 4.4, .13], [3.6, .03, 3.62, .97]], rusuk: [], pagar: [[2.9, .0, .3, .1]] },
  sirip: [{ st: [[2.1, 9.4, 4.2, 0, .24], [2.55, 10.5, 3.1, 0, .19], [3.7, 12.3, 1.6, 0, .09], [3.86, 12.6, 1.0, 0, .04]], kemudi: [2.3, 3.55, .5] }],
  ekor: { st: [[.05, 11.5, 1.95, 2.62, .13], [1.6, 12.8, .95, 2.62, .05], [1.75, 13.0, .6, 2.62, .03]], sPoros: 12.6 },
  nosel: { s: 13.3, z: 1.86, R: .385, L: .6, R2: .33, kelopak: 0, warna: 'logam' },
  roda: { depan: [2.95, .27, .17, 1, 1.3], utama: [1.75, 7.7, .38, .22, 1], pintud: .7 },
  muatan: [['s530', 3.9, { ts: .2 }]], antena: [[6.8, .24]],
}, (K, J) => {
  const z = 1.44, x = 2.7, y = 5.6;   // satu rudal anti-kapal di kanan, satu tangki di kiri (beban khas 1982)
  K.add('r_exocet_badan', bubutB([[0, 0], [.07, .1], [.15, .42], [.175, .8], [.175, 4.5], [.14, 4.7], [0, 4.7]], x, y, z - .3, 18), M('cat_c9ccc6', hex('#c9ccc6'), .5, .1));
  K.add('r_exocet_sayap', `${kotak(1.0, .9, .02, x, y + 2.3, z - .3, .003, [0, 45, 0])} | add(${kotak(1.0, .9, .02, x, y + 2.3, z - .3, .003, [0, -45, 0])}) | add(${kotak(.76, .34, .02, x, y + 4.4, z - .3, .003, [0, 45, 0])}) | add(${kotak(.76, .34, .02, x, y + 4.4, z - .3, .003, [0, -45, 0])})`, M('cat_8d9396', hex('#8d9396'), .5, .2)); J.poros.exocet = [x, y, z - .3]; J.gerak.exocet = ['lepas'];
  K.add('tiang_exocet', kotak(.08, 1.7, .46, x, 7.7, 1.62, .02), J.B.bawah);
  K.add('r_tangkikiri_badan', bubutB([[0, 0], [.12, .25], [.25, .9], [.29, 1.8], [.27, 3.2], [.12, 4.2], [0, 4.5]], -x, 5.9, z - .3, 18), J.B.bawah); J.poros.tangkikiri = [-x, 5.9, z - .3]; J.gerak.tangkikiri = ['lepas']; K.add('tiang_tangki', kotak(.08, 1.7, .46, -x, 7.7, 1.62, .02), J.B.bawah);
  kait(K, J, 11.2, 13.6, 1.36, 1.0);
});

/* Ciri: delta tawon DIPERBESAR dua kali: dua mesin, dua kursi dengan kanopi pendek, hidung jarum dengan batang isi bahan bakar panjang, kubah radar bulat di perut, bom nuklir setengah terbenam. P 23,49 × L 11,84 × T 5,42 */
jet('jet-pengebom-delta-64', ['Pengebom delta nuklir Prancis', G2, 'Mirage IVA', 1964, [11.84, 23.49, 5.42]], {
  cat: { atas: '#6f7f6a', bawah: '#a9b4b9', sirip: '#6f7f6a', radom: '#6f7f6a', kilap: [.6, .15], garis: '#4c574a' }, kamo: { warna: ['#7d888c'], n: [7], r: [2.2], lebar: 6, benih: 4 }, panjang: 21.6, geser: .9, seg: 26,
  badan: [[0, .02, .02, .02, 2.2], [.5, .12, .12, .12, 2.2], [1.8, .32, .32, .32, 2.22], [3.4, .5, .56, .54, 2.26], [5.6, .62, .74, .68, 2.32], [8.4, .78, .74, .74, 2.36, 2.2], [11.6, 1.0, .7, .74, 2.38, 2.4], [15, 1.04, .68, .72, 2.38, 2.5], [18.4, 1.0, .62, .64, 2.38, 2.7], [19.9, .94, .54, .54, 2.38, 2.9]],
  radom: .3, panel: [2.6, 8.8, 10.8, 12.8, 14.8, 16.8, 18.4], pitot: [0, 2.2, .06, 1.9],
  kanopi: [{ st: [[3.6, .06, 2.86], [4.05, .31, 3.2], [4.7, .4, 3.4], [5.5, .39, 3.4]], depan: 4.4, kursi: [[5.1]], jeruji: [1.0] }, { st: [[5.56, .39, 3.4], [6.3, .38, 3.38], [7.6, .2, 3.14]], depan: 5.56, kursi: [[6.5]], jeruji: [], bingkai: [6.5], hud: 0, kaca: '#4c5358' }],
  mulut: [{ x: .8, st: [[6.8, .4, .62, .64, 2.28, 2.1], [8.6, .52, .68, .7, 2.28, 2.2], [12, .4, .58, .62, 2.32, 2.2], [15, .1, .28, .3, 2.36]], miring: [0, 14], geser: .1, tebal: .03, dalam: 1.0, kerucut: [.84, 6.5, .3, 1.0, 2.28] }],
  sayap: { st: [[.85, 8.6, 9.4, 2.0, .4], [5.6, 16.9, 1.5, 1.94, .06], [5.92, 17.5, .85, 1.93, .03]], gerakan: [1.3, 5.4, .75, 'elev'], garis: [[1.6, .08, 5.4, .13], [1.2, .78, 3.2, .74]], rusuk: [3.4] },
  sirip: [{ st: [[2.95, 13.0, 6.2, 0, .34], [3.4, 14.2, 5.0, 0, .27], [5.2, 18.0, 1.8, 0, .1], [5.42, 18.5, 1.1, 0, .05]], kemudi: [3.2, 4.9, .75] }],
  nosel: { x: .5, s: 19.7, z: 2.38, R: .48, L: 1.4, R2: .4 },
  roda: { depan: [5.4, .32, .16, 2, 1.75], utama: [1.8, 12.9, .38, .2, 2, 1.8, .8], pintu: 1.3 },
  muatan: [['tangki', 2.9, { R: .4, L: 6.2, ts: .22, s: 10.4, w: '#a9b4b9' }]], antena: [[10.8, .28]],
}, (K, J) => {
  K.add('kubah_perut', bola(.42, .7, .2, 0, 8.6, 1.64, 22), M('cat_e0e0da', hex('#e0e0da'), .55, .05));
  K.add('r_bom_badan', bubutB([[0, 0], [.2, .2], [.3, .7], [.32, 1.4], [.32, 3.9], [.22, 4.9], [.1, 5.2], [0, 5.2]], 0, 10.4, 1.56, 20), M('cat_e3e4de', hex('#e3e4de'), .5, .1)); K.add('r_bom_sirip', `${kotak(.9, .7, .025, 0, 15.1, 1.56, .004, [0, 45, 0])} | add(${kotak(.9, .7, .025, 0, 15.1, 1.56, .004, [0, -45, 0])})`, M('cat_8d9396', hex('#8d9396'), .5, .2)); J.poros.bom = [0, 13, 1.56]; J.gerak.bom = ['lepas'];
});

/* Ciri: jet hidung bolong Prancis 1950-an: sayap menyapu TIPIS berujung runcing, sirip berekor datar di tengah, kanopi berpunggung, perak. Dipakai Israel di Krisis Suez. P 12,85 × L 11,12 × T 4,6 */
jet('jet-hidung-bolong-suez-55', ['Jet hidung bolong Suez', G1, 'Dassault Mystère IVA', 1955, [11.12, 12.85, 4.6]], {
  cat: { ...PERAK }, panjang: 12.8,
  badan: [[0, .4, .36, .36, 1.64, 2.2], [.4, .5, .46, .46, 1.65, 2.2], [1.6, .6, .6, .58, 1.68], [3.4, .66, .76, .68, 1.74], [5.6, .68, .74, .7, 1.78], [8, .6, .64, .6, 1.84], [10.4, .47, .5, .46, 1.94], [12.2, .38, .4, .38, 2.02]],
  hidung: { tebal: .03, sekat: .06 }, panel: [.4, 1.5, 5.6, 7, 8.4, 9.8, 11.2],
  kanopi: { st: [[2.1, .06, 2.32], [2.5, .29, 2.64], [3.1, .37, 2.86], [3.9, .35, 2.86], [5.2, .18, 2.6]], depan: 2.75, buka: 'geser', kursi: [[3.6]], jeruji: [1.0] },
  sayap: { st: [[.55, 4.2, 3.5, 1.42, .3], [5.2, 8.6, 1.5, 1.32, .11], [5.55, 9.0, .9, 1.31, .04]], gerakan: [3.3, 5.1, .36, 'aileron'], garis: [[1.0, .78, 3.2, .76], [1.0, .12, 5.1, .13]], rusuk: [2.6] },
  sirip: [{ st: [[2.3, 8.3, 4.0, 0, .28], [2.8, 9.6, 2.8, 0, .22], [4.35, 11.5, 1.35, 0, .1], [4.6, 11.85, .8, 0, .04]], kemudi: [2.75, 4.2, .42] }],
  ekor: { st: [[.06, 10.4, 1.7, 2.95, .13], [1.9, 11.7, .85, 2.95, .06], [2.05, 11.9, .55, 2.95, .03]], gerakan: [.16, 1.9, .32, 'elev'] },
  nosel: { s: 12.1, z: 2.02, R: .385, L: .45, R2: .33, kelopak: 0, warna: 'logam' },
  roda: { depan: [1.7, .25, .15, 1, 1.2], utama: [1.75, 5.7, .37, .19, 1] },
  muatan: [['tangki', 2.5, { R: .25, L: 3.2, ts: .16, w: '#aeb3b6' }], ['napalm', 3.6, { ts: .16, R: .2, L: 2.2 }]], antena: [[6.4, .24]],
}, K => moncong(K, 'moncong', [[.36, 1.2, 1.16]], HITAM, .035));

/* Ciri: "tong terbang": badan GEMUK bulat sekali, hidung bolong, kokpit duduk di atas tong, ekor kecil di ujung batang tipis. Jet Swedia pertama yang dipakai PBB di Kongo. P 10,23 × L 11 × T 3,75 */
jet('jet-tong-terbang-51', ['Jet tong terbang', G1, 'Saab J 29F Tunnan', 1951, [11, 10.23, 3.75]], {
  cat: { ...PERAK, sirip: '#b9bdbe' }, panjang: 10.2, seg: 28,
  badan: [[0, .42, .42, .42, 1.42], [.35, .56, .56, .56, 1.42], [1.2, .74, .74, .74, 1.42], [2.6, .84, .86, .86, 1.44], [4.4, .84, .88, .84, 1.48], [6.2, .7, .82, .66, 1.58], [7.4, .5, .66, .36, 1.74, 2.3], [8.6, .28, .42, .16, 1.96], [10.0, .07, .12, .1, 2.24]],
  hidung: { tebal: .04, dalam: .8 }, panel: [.4, 1.3, 4.6, 5.8],
  kanopi: { st: [[1.7, .06, 2.24], [2.1, .29, 2.56], [2.7, .37, 2.78], [3.5, .35, 2.78], [4.8, .18, 2.5]], depan: 2.4, buka: 'geser', kursi: [[3.2]], jeruji: [1.0] },
  lain: [{ id: 'punggung', st: [[4.2, .2, .3, .3, 2.24], [6, .22, .34, .4, 2.2], [8.2, .1, .22, .3, 2.24]], seg: 14 }],
  sayap: { st: [[.65, 3.2, 2.6, 1.98, .28], [5.2, 5.6, 1.35, 1.86, .12], [5.49, 5.9, .8, 1.85, .04]], gerakan: [3.2, 5.1, .32, 'aileron'], garis: [[1.1, .78, 3.1, .76], [1.1, .1, 5.1, .12]], rusuk: [2.6], pagar: [[3.9, .0, .8, .08]] },
  sirip: [{ st: [[2.2, 7.7, 2.3, 0, .2], [2.6, 8.4, 1.75, 0, .16], [3.55, 9.35, 1.05, 0, .08], [3.75, 9.6, .65, 0, .04]], kemudi: [2.5, 3.45, .4] }],
  ekor: { st: [[.05, 8.8, 1.3, 2.5, .11], [1.7, 9.45, .7, 2.5, .05], [1.85, 9.6, .45, 2.5, .03]], sPoros: 9.6 },
  nosel: { s: 7.0, z: 1.36, R: .42, L: .7, R2: .35, kelopak: 0, warna: 'logam' },
  roda: { depan: [1.5, .27, .15, 1, 1.0], utama: [.85, 4.4, .33, .17, 1, 1.0], miring: .3 },
  muatan: [['aim9b', 3.4, { ts: .13 }], ['tangki', 2.5, { R: .22, L: 2.6, ts: .16, w: '#aeb3b6' }]], antena: [[5.6, .24]],
}, K => moncong(K, 'moncong', [[.3, .45, .92], [.5, .6, .98]]));

/* Ciri: jet serang ringan mungil mirip Sabre kecil: hidung berbibir menonjol di atas mulut udara dengan jendela kamera, sayap rendah menyapu, ekor datar rendah. P 10,3 × L 8,56 × T 4 */
jet('jet-serang-ringan-nato-58', ['Jet serang ringan', GS, 'Fiat G.91R', 1958, [8.56, 10.3, 4.0]], {
  cat: { atas: '#5e6a50', bawah: '#a9b4b9', sirip: '#5e6a50', garis: '#434d38', kilap: [.7, .08] }, kamo: { warna: ['#6b7478'], n: [5], r: [1.4], lebar: 4, benih: 91 }, panjang: 10.2,
  badan: [[0, .34, .5, .24, 1.42, 2.3], [.3, .42, .52, .36, 1.42, 2.2], [1.4, .5, .56, .52, 1.44], [3, .54, .66, .58, 1.5], [5, .54, .62, .56, 1.56], [7.2, .46, .5, .46, 1.68], [9.4, .32, .34, .32, 1.86]],
  hidung: { tebal: .03 }, panel: [.35, 1.3, 4.6, 5.8, 7, 8.2],
  kanopi: { st: [[1.5, .06, 1.98], [1.9, .28, 2.3], [2.5, .37, 2.52], [3.3, .35, 2.54], [4.6, .18, 2.3]], depan: 2.15, kursi: [[3.0]], jeruji: [1.0] },
  sayap: { st: [[.45, 3.4, 2.7, 1.22, .28], [4.0, 6.1, 1.4, 1.34, .11], [4.26, 6.4, .85, 1.35, .04]], gerakan: [2.5, 3.95, .34, 'aileron'], garis: [[.8, .78, 2.4, .76], [.8, .12, 3.9, .13]], rusuk: [2.2], pagar: [[2.6, .0, .5, .08], [3.3, .0, .4, .07]] },
  sirip: [{ st: [[2.05, 6.3, 3.3, 0, .24], [2.5, 7.4, 2.35, 0, .19], [3.8, 9.0, 1.1, 0, .08], [4.0, 9.3, .7, 0, .04]], kemudi: [2.45, 3.7, .38] }, { id: 'perut', st: [[1.1, 7.4, .9, 0, .04], [1.4, 7.0, 1.7, 0, .06]] }],
  ekor: { st: [[.2, 8.0, 1.4, 2.0, .11], [1.6, 8.9, .75, 2.05, .05], [1.74, 9.05, .5, 2.05, .03]], sPoros: 8.8 },
  nosel: { s: 9.3, z: 1.86, R: .325, L: .5, R2: .28, kelopak: 0, warna: 'logam' },
  roda: { depan: [1.4, .24, .16, 1, 1.1], utama: [1.45, 4.9, .34, .2, 1] },
  muatan: [['tangki', 2.05, { R: .23, L: 2.8, ts: .16, w: '#a9b4b9' }], ['hvar', 3.0, { ts: .1 }]], antena: [[5.4, .22]],
}, K => { K.add('jendela_kamera', kotak(.16, .03, .1, 0, -.015, 1.8, .01), KACA_GELAP); K.ulang('kamera_samping', kotak(.03, .2, .15, 0, 0, 0, .01), [[-.425, .5, 1.62], [.425, .5, 1.62]], KACA_GELAP); moncong(K, 'moncong', [[.49, 1.5, 1.24], [.5, 1.5, 1.38]]); });

/* Ciri: jet latih modern Italia: hidung bulat, mulut udara di bawah bilah pangkal BUNDAR, dua kursi berundak, SATU sirip dan ekor datar bergigi, putih-merah tanpa lambang. P 11,49 × L 9,72 × T 4,76 */
jet('jet-latih-lanjut-15', ['Jet latih lanjut modern', GL, 'Leonardo M-346', 2015, [9.72, 11.49, 4.76]], {
  cat: { atas: '#e0e1dc', bawah: '#e0e1dc', sirip: '#b6503c', radom: '#5f686c', garis: '#9b9f9c' }, era: 'lebar', panjang: 11.4,
  badan: [[0, .012, .012, .012, 1.74], [.25, .16, .16, .15, 1.74], [.95, .33, .34, .33, 1.76], [2, .45, .52, .48, 1.8], [3.6, .54, .72, .56, 1.9], [5.4, .74, .7, .56, 1.94, 2.3], [7.6, .84, .56, .54, 1.96, 2.6], [9.4, .8, .46, .48, 1.94, 2.9], [10.3, .72, .4, .42, 1.94, 3.1]],
  radom: .85, panel: [1.4, 6.0, 7.2, 8.4, 9.5], pitot: [0, 1.74, .02, .1],
  kanopi: { st: [[1.45, .07, 2.18], [1.85, .32, 2.52], [2.5, .41, 2.8], [3.55, .42, 3.04], [4.5, .36, 3.02], [5.5, .18, 2.7]], depan: 2.1, buka: 'samping', kursi: [[2.8], [4.05, .22]], bingkai: [3.4], jeruji: [1.0] },
  mulut: [{ x: .82, st: [[4.3, .32, .34, .4, 1.62, 2.3], [5.2, .37, .38, .44, 1.62, 2.4], [7.4, .36, .36, .42, 1.7, 2.4], [9.2, .22, .24, .3, 1.84, 2.4]], miring: [16, 12], geser: .14, tebal: .022, dalam: .7, dua: 1, belah: -1 }],
  sayap: { st: [[.45, 3.5, 5.8, 2.14, .12], [.95, 3.75, 5.4, 2.14, .16], [1.2, 5.2, 3.7, 2.12, .22], [2.9, 6.5, 2.4, 2.04, .13], [2.92, 6.34, 2.56, 2.04, .13], [4.6, 7.6, 1.25, 1.97, .06], [4.8, 7.85, .85, 1.96, .03]], gerakan: [3.2, 4.55, .34, 'aileron'], garis: [[1.4, .74, 3.1, .74]], rusuk: [3.16], lampu: 0 },
  ekor: { st: [[.75, 8.9, 2.0, 1.92, .13], [2.6, 10.3, .95, 1.84, .05], [2.75, 10.45, .6, 1.84, .03]], sPoros: 10.1 },
  sirip: [{ st: [[2.36, 6.9, 3.5, 0, .22], [2.8, 7.9, 2.5, 0, .18], [4.55, 9.55, 1.15, 0, .08], [4.76, 9.85, .7, 0, .04]], kemudi: [2.8, 4.4, .42] }],
  nosel: { x: .4, s: 10.1, z: 1.94, R: .33, L: .95, R2: .26 },
  roda: { depan: [2.4, .25, .14, 1, 1.35], utama: [1.3, 6.4, .35, .19, 1, 1.45], miring: .55 },
  muatan: [['aim9', 4.65, { ts: .14 }], ['tangki', 2.1, { R: .25, L: 3.2, ts: .2, w: '#e0e1dc' }]], antena: [[6.4, .22]],
}, K => { K.add('batang_isi', pipa([[.3, 2.0, 2.2], [.34, 1.5, 2.36], [.34, .7, 2.38]], .028), M('cat_5f686c', hex('#5f686c'), .5, .2)); });

/* Ciri: pencegat delta RAKSASA putih berhidung hitam, sayap delta tinggi bergigi, dua mulut udara miring di sisi, dua mesin besar, roda berkaki PANJANG. Proyek yang dibatalkan dan dihancurkan 1959. P 23,71 × L 15,24 × T 6,25 */
jet('jet-panah-kanada-58', ['Purwarupa pencegat delta putih', G2, 'Avro Canada CF-105 Arrow Mk.1', 1958, [15.24, 23.71, 6.25]], {
  cat: { atas: '#e6e7e2', bawah: '#e6e7e2', sirip: '#e6e7e2', radom: '#2f3336', garis: '#9ba09d', kilap: [.45, .12] }, panjang: 22.8, geser: .3, seg: 26,
  badan: [[0, .012, .012, .012, 2.7], [.4, .14, .14, .14, 2.7], [2, .42, .42, .42, 2.72], [3.8, .6, .7, .62, 2.76], [6.4, .8, .92, .74, 2.82, 2.4], [9, 1.24, .92, .8, 2.86, 2.7], [13, 1.42, .84, .84, 2.88, 3], [18, 1.42, .74, .8, 2.9, 3], [21.4, 1.3, .62, .66, 2.92, 3.2]],
  radom: 1.7, panel: [2.8, 8.6, 10.6, 12.8, 15, 17.2, 19.4], pitot: [0, 2.7, .04, .9],
  kanopi: [{ st: [[3.4, .06, 3.42], [3.9, .32, 3.78], [4.6, .42, 4.0], [5.5, .42, 4.06]], depan: 4.3, buka: 'samping', kursi: [[5.0]], jeruji: [Math.PI / 2 - .01, .8] }, { st: [[5.56, .42, 4.06], [6.6, .4, 4.06], [8.4, .22, 3.86]], depan: 5.56, buka: 'samping', kursi: [[6.7, .02]], hud: 0, kaca: '#4c5358' }],
  mulut: [{ x: 1.1, st: [[6.2, .42, .68, .66, 2.78, 6], [7.8, .5, .74, .74, 2.78, 6], [11, .54, .72, .74, 2.82, 5], [15, .34, .56, .6, 2.86, 4]], miring: [0, 20], geser: .12, tebal: .03, dalam: 1.2, sekat: [.8, 5.5, .9, 2.8, 1.3, .14] }],
  sayap: { st: [[.9, 8.5, 11.4, 3.56, .42], [4.1, 13.4, 7.0, 3.36, .26], [4.12, 12.9, 7.5, 3.36, .26], [7.2, 18.0, 2.9, 3.16, .08], [7.62, 18.7, 1.8, 3.13, .03]], gerakan: [1.6, 4.0, .9, 'elev'], garis: [[4.4, .84, 7.0, .72], [1.6, .06, 7.0, .1]], rusuk: [4.14, 5.6] },
  sirip: [{ st: [[3.5, 14.2, 6.4, 0, .34], [4.1, 15.5, 5.2, 0, .28], [6.0, 19.4, 2.4, 0, .1], [6.25, 19.9, 1.6, 0, .05]], kemudi: [3.8, 5.8, .8] }],
  nosel: { x: .68, s: 21.2, z: 2.92, R: .6, L: 1.3, R2: .52, kelopak: 0, warna: 'logam' },
  roda: { depan: [6.8, .34, .17, 2, 2.1], utama: [3.3, 13.6, .38, .24, 1, 3.3, .8], pintu: 1.6, miring: .3 },
  antena: [[10.4, .3]],
});

/* Ciri: jet latih mungil Ceko yang juga dipakai AURI: sayap lurus tengah, mulut udara lubang di pangkal sayap, ekor T bersirip pendek, dua kursi berundak, roda pendek. P 10,81 × L 10,29 × T 3,13 */
jet('jet-latih-lumba-61', ['Jet latih ekor T', GL, 'Aero L-29 Delfín (dipakai AURI)', 1961, [10.29, 10.81, 3.13]], {
  cat: { ...PERAK }, panjang: 10.75,
  badan: [[0, .03, .03, .03, 1.02], [.2, .16, .16, .16, 1.02], [1, .38, .4, .38, 1.06], [2.4, .52, .62, .52, 1.14], [4.2, .58, .74, .56, 1.2], [6, .52, .62, .52, 1.24], [8, .4, .46, .4, 1.3], [9.9, .28, .3, .28, 1.36]],
  panel: [.6, 1.4, 5.6, 6.8, 8.0, 9.0], radom: .3,
  kanopi: [{ st: [[1.5, .06, 1.66], [1.9, .3, 1.98], [2.5, .38, 2.2], [3.3, .38, 2.28]], depan: 2.15, buka: 'samping', kursi: [[2.85]], jeruji: [1.0] }, { st: [[3.36, .38, 2.29], [4.1, .38, 2.36], [5.2, .2, 2.04]], depan: 3.36, buka: 'geser', maks: .6, kursi: [[4.1, .1]], hud: 0 }],
  sayap: { st: [[.42, 3.55, 2.5, 1.0, .32], [.95, 4.0, 2.1, 1.0, .28], [4.9, 4.45, 1.15, 1.16, .12], [5.145, 4.7, .75, 1.17, .05]], gerakan: [2.9, 4.85, .28, 'aileron'], garis: [[1.0, .77, 2.8, .76], [1.0, .14, 4.8, .14]], rusuk: [2.86] },
  mulut: [{ x: .62, st: [[3.5, .2, .16, .16, 1.12, 2.4], [4.4, .26, .22, .22, 1.12, 2.4], [6, .16, .18, .18, 1.16], [7, .03, .06, .06, 1.2]], miring: [0, 16], geser: .05, tebal: .016, dalam: .4 }],
  sirip: [{ st: [[1.5, 7.9, 2.5, 0, .2], [2.9, 9.3, 1.45, 0, .13], [3.05, 9.4, 1.35, 0, .12]], kemudi: [1.7, 2.8, .4] }],
  ekor: { st: [[.05, 9.3, 1.15, 3.06, .1], [1.55, 9.7, .7, 3.06, .06], [1.72, 9.85, .45, 3.06, .03]], gerakan: [.14, 1.55, .34, 'elev'] },
  nosel: { s: 9.8, z: 1.36, R: .285, L: .4, R2: .25, kelopak: 0, warna: 'logam' },
  roda: { depan: [1.5, .22, .14, 1, .8], utama: [1.75, 5.0, .29, .17, 1], pintud: .4 },
  muatan: [['tangki', 2.6, { R: .18, L: 2.1, ts: .1, w: '#aeb3b6' }]], antena: [[6.4, .22]],
});

/* Ciri: PENGEBOM JET pertama di dunia: hidung KACA penuh menyatu badan, sayap lurus di bahu dengan dua mesin jet menggantung, tanpa kanopi menonjol, periskop di atas kokpit. P 12,64 × L 14,41 × T 4,29 */
jet('jet-pengebom-pertama-44', ['Pengebom jet pertama', G1, 'Arado Ar 234B', 1944, [14.41, 12.64, 4.29]], {
  cat: { atas: '#5d6650', bawah: '#a3b1b3', sirip: '#5d6650', radom: '#39464c', kilap: [.75, .05], garis: '#424a38' }, kamo: { warna: ['#474f3e'], n: [6], r: [1.7], lebar: 7, benih: 34 }, panjang: 12.6, seg: 24,
  badan: [[0, .1, .1, .1, 1.5], [.2, .3, .3, .3, 1.5], [.8, .5, .46, .5, 1.52], [1.7, .6, .5, .6, 1.56], [3.4, .62, .66, .62, 1.62], [6, .6, .66, .6, 1.68], [8.6, .44, .52, .44, 1.78], [10.8, .24, .32, .24, 1.92], [12.5, .05, .08, .08, 2.06]],
  radom: 1.62, panel: [2.0, 3.6, 5.2, 7, 8.6, 10.2],
  kanopi: { st: [[.02, .08, 1.54], [.25, .33, 1.82], [.8, .5, 2.2], [1.35, .56, 2.44], [1.8, .54, 2.48], [2.35, .4, 2.36]], depan: 1.0, maks: .5, kursi: [[1.55, 0]], bingkai: [.35, .7, 1.3], jeruji: [.55, 1.05, Math.PI / 2 - .001], hud: 0 },
  sayap: { st: [[.5, 4.5, 2.5, 2.1, .36], [3.0, 4.75, 2.05, 2.16, .28], [6.8, 5.2, 1.25, 2.26, .12], [7.205, 5.5, .75, 2.27, .05]], gerakan: [3.7, 6.7, .26, 'aileron'], garis: [[.8, .75, 3.5, .75], [.8, .12, 6.7, .13]], rusuk: [3.6] },
  lain: [{ id: 'mesin', x: 2.55, seg: 22, st: [[3.3, .3, .3, .3, 1.7], [3.55, .38, .38, .38, 1.7], [4.6, .42, .46, .44, 1.7], [6, .4, .46, .42, 1.7], [7.0, .29, .3, .3, 1.7]], panel: [3.9, 5.0, 6.1] }],
  sirip: [{ st: [[2.1, 9.9, 2.5, 0, .22], [2.8, 10.6, 1.9, 0, .17], [4.05, 11.3, 1.25, 0, .09], [4.29, 11.55, .8, 0, .04]], kemudi: [2.3, 3.95, .55] }],
  ekor: { st: [[.05, 10.3, 1.5, 2.16, .14], [2.3, 10.8, .85, 2.22, .06], [2.5, 11.0, .5, 2.22, .03]], gerakan: [.25, 2.3, .36, 'elev'] },
  nosel: { x: 2.55, s: 6.95, z: 1.7, R: .28, L: .5, R2: .2, kelopak: 0, warna: 'logam', inti: 1 },
  roda: { depan: [2.7, .27, .18, 1, 1.1], utama: [.62, 6.4, .42, .24, 1, 1.15], miring: .32, pintu: 1.0 },
  muatan: [['fab500', 0, { badan: 1, s: 4.1, ts: .02, L: 2.4 }]], antena: [[3.6, .2]],
}, (K, J) => { DUA.forEach(([s, n]) => { K.add('mulut_mesin' + n, silinder(.29, .04, s * 2.55, 3.29, 1.7, 'y', 20), HITAM); K.add('hidung_mesin' + n, bubutB([[0, .0], [.09, .1], [.12, .28], [0, .28]], s * 2.55, 3.05, 1.7, 14), J.B.logam); }); K.add('periskop', pipa([[0, 2.0, 2.28], [0, 1.98, 2.52], [0, 1.86, 2.56]], .028), HITAM); });

/* Ciri: SAYAP TERBANG kayu bermesin jet: hampir seluruhnya sayap menyapu tanpa ekor, dua mesin terbenam di kiri-kanan kokpit dengan mulut di tepi depan, ekor runcing seperti kelelawar. P 7,47 × L 16,76 × T 2,81 */
jet('jet-sayap-kelelawar-44', ['Purwarupa sayap terbang jet', G1, 'Horten Ho 229 V3 (nyaris selesai 1945)', 1945, [16.76, 7.47, 2.81]], {
  cat: { atas: '#5d6650', bawah: '#a3b1b3', sirip: '#5d6650', kilap: [.75, .05], garis: '#424a38' }, kamo: { warna: ['#474f3e'], n: [7], r: [1.6], lebar: 8, benih: 229 }, panjang: 7.4, seg: 26, lampuekor: 0,
  badan: [[0, .05, .05, .05, 1.95], [.2, .26, .2, .24, 1.95], [.8, .6, .42, .48, 1.95, 2.3], [1.8, .95, .52, .56, 1.97, 2.4], [3, 1.1, .5, .54, 1.99, 2.5], [4.4, 1.0, .4, .42, 2.01, 2.4], [5.8, .6, .24, .26, 2.03], [7.4, .04, .03, .04, 2.05]],
  panel: [.5, 3.8, 4.8], kanopi: { st: [[1.0, .06, 2.31], [1.35, .28, 2.59], [1.9, .38, 2.83], [2.6, .37, 2.83], [3.7, .16, 2.51]], depan: 1.6, buka: 'geser', kursi: [[2.25, .03]], jeruji: [1.0] },
  lain: [{ id: 'mesin', x: .82, seg: 20, st: [[1.05, .3, .3, .28, 2.01], [1.5, .4, .4, .38, 2.03], [3, .4, .42, .38, 2.07], [4.4, .34, .36, .34, 2.11], [5.2, .26, .27, .27, 2.15]], panel: [2.2, 3.6] }],
  sayap: { st: [[.6, .8, 6.1, 1.97, .62], [1.4, 1.55, 4.6, 2.01, .5], [2.4, 2.45, 3.3, 2.07, .38], [7.9, 6.0, 1.15, 2.39, .1], [8.38, 6.45, .6, 2.42, .04]], gerakan: [4.8, 7.8, .3, 'elevon'], garis: [[2.6, .78, 4.6, .74], [2.6, .13, 7.8, .14]], rusuk: [2.44, 4.75] },
  nosel: { x: .82, s: 5.1, z: 2.15, R: .26, L: .35, R2: .2, kelopak: 0, warna: 'logam' },
  roda: { depan: [1.05, .42, .2, 1, 1.7], utama: [1.05, 3.6, .37, .2, 1, 1.8], pintu: .9 },
}, (K, J) => { DUA.forEach(([s, n]) => { K.add('mulut_mesin' + n, silinder(.285, .04, s * .82, 1.04, 2.015, 'y', 20), HITAM); K.add('hidung_mesin' + n, bubutB([[0, 0], [.08, .08], [.11, .24], [0, .24]], s * .82, .84, 2.015, 14), J.B.logam); }); K.add('pelat_tahan_panas', kotak(1.0, 1.1, .03, 0, 5.7, 2.31, .01), J.B.logam); K.ulang('moncong', silinder(.03, .5, 0, 0, 0, 'y', 8), [[-1.32, 1.45, 1.95], [1.32, 1.45, 1.95], [-1.32, 1.6, 2.13], [1.32, 1.6, 2.13]], HITAM); });

/* Ciri: BOM BERSAYAP BERAWAK 1945: badan cerutu mungil berhidung bom, sayap kayu pendek, dua sirip di ujung ekor datar, tiga corong roket di buntut, duduk di KERETA DORONG. P 6,07 × L 5,12 × T 1,16 (di sini 1,29 supaya helm tokoh kita muat; di atas kereta 1,86) */
jet('pesawat-roket-bunuh-diri-45', ['Pesawat roket bunuh diri 1945', G1, 'Yokosuka MXY-7 Ohka 11 (tinggi termasuk kereta dorong)', 1945, [5.12, 6.07, 1.86]], {
  cat: { atas: '#8f9a93', bawah: '#8f9a93', sirip: '#8f9a93', radom: '#5f6a63', kilap: [.6, .1], garis: '#5c655f' }, panjang: 6.05, seg: 22, lampuekor: 0,
  badan: [[0, .03, .03, .03, .86], [.12, .13, .13, .13, .86], [.5, .24, .24, .24, .86], [1.2, .29, .3, .3, .86], [2.4, .32, .32, .35, .87], [3.4, .34, .33, .39, .87], [4.0, .31, .32, .33, .88], [5.0, .27, .28, .28, .89], [5.75, .24, .25, .25, .9]],
  radom: 1.15, panel: [2.0, 4.8], pelat: [],
  kanopi: { st: [[2.1, .05, 1.18], [2.45, .24, 1.56], [2.85, .31, 1.78], [3.6, .31, 1.86], [4.8, .1, 1.26]], depan: 2.65, buka: 'geser', kursi: [[3.3, 0]], bingkai: [3.1, 3.75], hud: 0, era: 'polos' },
  sayap: { st: [[.22, 2.3, 1.45, .84, .17], [2.4, 2.75, .7, .98, .07], [2.56, 2.88, .45, .99, .03]], gerakan: [1.4, 2.35, .24, 'aileron'], garis: [[.4, .75, 1.3, .75]], lampu: 0 },
  ekor: { st: [[.05, 5.1, .75, 1.14, .08], [1.06, 5.1, .75, 1.14, .08]], gerakan: [.1, .98, .34, 'elev'] },
  sirip: [{ x: 1.06, st: [[.84, 5.25, .55, 0, .03], [1.14, 5.02, .92, 0, .06], [1.42, 5.1, .8, 0, .05], [1.56, 5.25, .5, 0, .03]], kemudi: [.95, 1.45, .36] }],
}, (K, J) => {
  K.ulang('corong_roket', silinder(.085, .1, 0, 5.78, 0, 'y', 16), [[-.1, 0, .82], [.1, 0, .82], [0, 0, .99]], J.B.logam); K.ulang('corong_roket_lubang', silinder(.065, .02, 0, 5.835, 0, 'y', 16), [[-.1, 0, .82], [.1, 0, .82], [0, 0, .99]], HITAM);
  const kayu = M('cat_6b563c', hex('#6b563c'), .85, 0), besi = M('cat_3f4540', hex('#3f4540'), .6, .5);
  K.add('kereta_rangka', `${kotak(.08, 3.3, .1, -.3, 2.95, .3, .01)} | add(${kotak(.08, 3.3, .1, .3, 2.95, .3, .01)}) | add(${kotak(.68, .1, .1, 0, 1.4, .3, .01)}) | add(${kotak(.68, .1, .1, 0, 2.9, .3, .01)}) | add(${kotak(.68, .1, .1, 0, 4.5, .3, .01)})`, besi);
  K.ulang('kereta_ganjal', `${kotak(.64, .14, .28, 0, 0, .49, .02)} | cut(${silinder(.3, .4, 0, 0, .86, 'y', 24)})`, [[0, 1.5, 0], [0, 4.4, 0]], kayu); K.ulang('kereta_tiang', kotak(.07, .1, .1, 0, 0, .34), [[-.27, 1.5, 0], [.27, 1.5, 0], [-.27, 4.4, 0], [.27, 4.4, 0]], besi);
  K.ulang('kereta_poros', silinder(.025, .86, 0, 0, .17, 'x', 10), [[0, 1.6, 0], [0, 4.3, 0]], besi); K.ulang('kereta_as', kotak(.06, .08, .14, 0, 0, .22), [[-.3, 1.6, 0], [.3, 1.6, 0], [-.3, 4.3, 0], [.3, 4.3, 0]], besi); K.ulang('kereta_roda', silinder(.17, .08, 0, 0, .17, 'x', 20), [[-.42, 1.6, 0], [.42, 1.6, 0], [-.42, 4.3, 0], [.42, 4.3, 0]], HITAM);
  K.add('kereta_gandar', pipa([[0, 1.36, .3], [0, .6, .22], [0, .0, .18]], .025), besi);
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-jet-12.mjs', ASET);
