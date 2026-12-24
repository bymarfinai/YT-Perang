// Kit alutsista: jet tempur dan serang generasi 3–4. Mesin keluarganya di kit-alut-jet.mjs (baca kepalanya untuk arti data).
// Pakai: node tools/forma/kit-alut-jet-2.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci>
import { jet as buat, tulis, Kulit, kotak, silinder, pipa, bola, bubutY, HITAM, BENING, KROM, LAMPU, CAT, DUA, M, hex } from './kit-alut-jet.mjs';
export const DATA = {};
const ASET = {}, jet = (k, i, S, c) => buat(k, i, S, c, DATA, ASET);
const G3 = 'Jet Perang Dingin 1960–1970', G4 = 'Jet tempur 1970–1990', GS = 'Jet serang', GL = 'Jet latih bersenjata';

/* Ciri: mulut udara di bawah dagu, kanopi gelembung satu lembar tanpa busur, sayap delta terpotong menyatu dengan badan lewat bilah depan, satu sirip, dua sirip perut, rudal di ujung sayap. P 15,0 × L 10,0 × T 5,1 */
{
  const Z = 1.85;
  jet('jet-tempur-ringan-78', ['Jet tempur ringan 1978', G4, 'F-16A/C', 1978, [10, 15, 5.1]], {
    cat: { atas: '#8d979e', bawah: '#a5aeb3', sirip: '#8d979e', bingkai: '#737d85' }, era: 'layar', tongkat: 'kanan', panjang: 14.7,
    badan: [[0, .012, .012, .012, Z], [.2, .05, .05, .05, Z], [.6, .125, .125, .12, Z], [1.15, .2, .2, .19, Z], [1.9, .36, .36, .34, Z], [2.9, .48, .46, .48, Z, 2.1], [4.1, .58, .5, .56, Z, 2.4], [5.5, .72, .62, .62, Z, 2.4, 2.8], [7.5, .8, .68, .68, Z, 2.4, 2.8], [9.9, .78, .66, .66, Z, 2.3, 2.6], [12.1, .66, .58, .6, Z, 2.1], [13.4, .54, .54, .54, Z]],
    radom: 1.6, panel: [6.1, 7.9, 9.6, 10.9, 12.2], pitot: [0, Z, .03, .62],
    kanopi: { st: [[2.45, .05, Z + .46], [2.95, .27, Z + .72], [3.7, .39, Z + .96], [4.6, .38, Z + .95], [5.65, .2, Z + .7]], depan: 2.45, kaca: '#c9b98a', kursi: [[4.25]] },
    mulut: [{ st: [[3.6, .5, .22, .42, 1.12, 2.4, 2.8], [4.9, .55, .34, .42, 1.16, 2.8], [6.7, .56, .44, .34, 1.32, 2.6], [8.9, .4, .3, .15, 1.45, 2.2]], tebal: .03, dalam: .9, miring: [-8, 0], geser: .1, warna: 'bawah', seg: 24 }],
    sayap: { st: [[.3, 3.9, 7.1, Z, .2], [.6, 4.7, 6.3, Z, .2], [.9, 5.7, 5.3, Z, .19], [1.15, 6.5, 4.5, Z, .18], [4.55, 8.95, 1.15, Z, .05]], gerakan: [1.25, 3.3, .75, 'flaperon'], garis: [[1.3, .1, 4.4, .12]], rusuk: [3.4] },
    ekor: { st: [[.62, 12.5, 2.15, Z - .08, .09], [2.75, 13.95, .85, Z - .3, .035]] },
    lain: [{ id: 'bahu', x: .66, st: [[10.9, .12, .12, .12, Z - .02], [12.1, .2, .13, .13, Z - .02], [13.85, .1, .06, .06, Z - .02]], seg: 14 }, { id: 'pangkal', st: [[8.6, .03, .03, .03, Z + .62], [10.1, .13, .22, .2, Z + .6], [13.8, .15, .3, .2, Z + .55], [14.25, .06, .12, .1, Z + .55]], seg: 14, warna: 'sirip' }],
    sirip: [{ st: [[Z + .6, 10.4, 3.6, 0, .19], [Z + 1, 11.25, 2.75, 0, .15], [Z + 3.2, 13.25, 1.15, 0, .05]], kemudi: [Z + .95, Z + 2.75, .7] }, { id: 'perut', x: .5, warna: 'bawah', st: [[.83, 11.75, .75, .2, .04], [Z - .42, 11.2, 1.4, 0, .05]] }],
    nosel: { s: 13.3, z: Z, R: .55, L: 1.35, R2: .4 },
    roda: { depan: [5.15, .23, .16, 1, 1.0], utama: [1.18, 8.45, .34, .2, 1, 1.35], miring: .55 },
    muatan: [['aim120', 4.62, { ujung: 1 }], ['aim9', 3.75, { ts: .16 }], ['tangki', 1.9, { R: .3, L: 5, ts: .24, s: 5.9 }], ['gbu12', 2.85, { ts: .22 }]],
    antena: [[7.6, .24]], antenab: [[9.8, .2]], lubang_meriam: [[.66, Z + .14, 5.3, .7, .09, -1]],
  });
}

/* Ciri: dua sirip tegak lurus di ujung balok ekor, mulut udara kotak miring di kedua sisi, kanopi gelembung tinggi, sayap besar polos, ekor datar bergerigi. P 19,43 × L 13,05 × T 5,63 */
{
  const Z = 2.3;
  jet('jet-unggul-udara-79', ['Jet tempur unggul udara', G4, 'F-15C', 1979, [13.05, 19.43, 5.63]], {
    cat: { atas: '#8b979f', bawah: '#8b979f', sirip: '#8b979f', radom: '#5d676e' }, era: 'jarum', panjang: 18.6,
    badan: [[0, .012, .012, .012, Z - .2], [.25, .09, .09, .09, Z - .2], [1.0, .3, .3, .28, Z - .18], [2.2, .5, .48, .5, Z - .1], [3.8, .62, .6, .66, Z - .02], [5.6, .68, .66, .72, Z], [7.4, .8, .66, .7, Z, 2.6], [10, .9, .56, .66, Z, 3], [14, .8, .42, .6, Z - .05, 3], [17.2, .35, .16, .3, Z - .15, 2.4]],
    radom: 1.5, panel: [2.4, 7.6, 9.3, 11.6, 13.8, 15.6], pitot: [0, Z - .2, .03, .3],
    kanopi: { st: [[2.75, .06, Z + .52], [3.3, .3, Z + .83], [4.0, .43, Z + 1.1], [4.9, .44, Z + 1.14], [5.8, .34, Z + .92], [6.6, .14, Z + .67]], depan: 3.75, kursi: [[4.75]], bingkai: [5.75] },
    mulut: [{ x: 1.32, st: [[5.7, .5, .6, .62, Z - .12, 7], [7.8, .56, .6, .64, Z - .14, 6], [10.5, .66, .56, .64, Z - .16, 5], [14, .66, .56, .6, Z - .14, 3.4, 3.4, -.2], [17.1, .6, .58, .58, Z - .14, 2.2, 2.2, -.52]], miring: [24, 0], geser: .32, dalam: 1.1, tebal: .03, panel: [9.4, 11.8, 14.6, 16.2], seg: 28 }],
    lain: [{ id: 'balok', x: 1.72, st: [[12.6, .1, .12, .2, Z - .05, 3], [14, .2, .17, .24, Z - .08, 3], [16.8, .17, .15, .2, Z - .08, 3], [18.5, .1, .09, .09, Z - .02, 3]], seg: 16 }],
    sayap: { st: [[1.0, 6.7, 7.4, Z + .22, .3], [1.75, 7.95, 6.4, Z + .22, .34], [6.0, 12.15, 2.35, Z + .1, .08], [6.52, 12.95, 1.5, Z + .09, .05]], garis: [[1.95, .78, 3.6, .74], [3.9, .74, 5.6, .7]], rusuk: [3.75] },
    ekor: { st: [[1.85, 15.75, 2.7, Z - .06, .14], [2.9, 16.6, 2.1, Z - .06, .1], [2.92, 16.15, 2.55, Z - .06, .1], [4.28, 17.75, 1.65, Z - .06, .05]], sPoros: 17.3 },
    sirip: [{ x: 1.72, st: [[Z + .02, 14.0, 3.2, 0, .18], [5.63, 17.2, 1.25, 0, .05]], kemudi: [Z + .75, Z + 2.2, .7], tudung: 5.45 }],
    nosel: { x: .78, s: 16.95, z: Z - .14, R: .58, L: 1.6, R2: .44, warna: '#6d665d' },
    roda: { depan: [5.3, .28, .18, 1, 1.5], utama: [1.37, 10.6, .44, .26, 1, 1.7] },
    muatan: [['aim7', 1.86, { badan: 1, s: 7.7, z: 1.5, tiang: 0 }], ['aim7', 1.86, { badan: 1, s: 11.7, z: 1.55, tiang: 0 }], ['aim9', 2.62, { ts: .22, s: 9.4 }], ['aim9', 3.24, { ts: .22, s: 9.9 }], ['tangki', 0, { R: .42, L: 6.6, s: 7.2, z: 1.0 }]],
    antena: [[8.6, .26]], antenab: [[4.4, .22]],
  });
}

/* Ciri: sayap segitiga murni tanpa ekor datar, dua mulut udara setengah lingkaran berkerucut di sisi badan, sirip kecil di samping mulut udara, satu sirip tegak besar. P 14,36 × L 9,13 × T 5,2 */
{
  const Z = 2.0;
  jet('jet-delta-84', ['Jet delta tanpa ekor', G4, 'Mirage 2000C', 1984, [9.13, 14.36, 5.2]], {
    cat: { atas: '#7f97a8', bawah: '#a9b4b9', sirip: '#7f97a8', radom: '#33373a' }, kamo: { warna: ['#5d7284'], n: [5], r: [1.7], lebar: 5, benih: 5 }, panjang: 14.2,
    badan: [[0, .012, .012, .012, Z - .05], [.25, .06, .06, .06, Z - .05], [1.0, .23, .22, .22, Z - .04], [2.0, .41, .4, .42, Z - .02], [3.3, .52, .52, .56, Z], [4.8, .6, .6, .62, Z], [6.4, .72, .62, .64, Z, 2.3], [8.6, .78, .62, .64, Z, 2.3], [11, .68, .58, .6, Z], [13.1, .52, .52, .52, Z]],
    radom: 1.7, panel: [2.2, 6.2, 7.8, 9.5, 11.4, 12.6], pitot: [0, Z - .05, .03, .75], era: 'jarum',
    kanopi: { st: [[2.5, .06, Z + .47], [3.0, .29, Z + .76], [3.6, .37, Z + .95], [4.3, .36, Z + .95], [5.3, .16, Z + .66]], depan: 3.2, kursi: [[4.0]], jeruji: [1.1] },
    mulut: [{ x: .56, st: [[4.75, .36, .5, .5, Z - .05], [6, .42, .53, .54, Z - .05], [7.6, .34, .46, .5, Z - .02], [9.2, .12, .2, .25, Z]], miring: [0, 14], geser: .1, tebal: .022, dalam: .9, kerucut: [.62, 4.5, .27, .85, Z - .05] }],
    lain: [{ id: 'punuk', st: [[5.0, .16, .3, .2, Z + .35], [6.5, .2, .34, .2, Z + .42], [9, .16, .25, .2, Z + .42], [12.4, .07, .12, .2, Z + .4]], seg: 14 }],
    sayap: { st: [[.62, 5.9, 6.6, Z - .3, .3], [4.565, 12.0, .75, Z - .3, .035]], gerakan: [.8, 4.3, .62, 'elev'], garis: [[1.0, .09, 4.3, .12], [2.5, .905, 2.52, .99]], rusuk: [2.5] },
    sayap2: { st: [[.9, 5.2, .75, Z + .22, .05], [1.28, 5.7, .25, Z + .3, .02]], satu: 1 },
    sirip: [{ st: [[Z + .5, 8.9, 4.0, 0, .22], [Z + 1.0, 10.0, 3.15, 0, .17], [5.2, 12.45, 1.15, 0, .06]], kemudi: [Z + .85, Z + 2.75, .65], tudung: 5.0, warnaTudung: 'radom' }],
    nosel: { s: 13.0, z: Z, R: .53, L: 1.15, R2: .42 },
    roda: { depan: [3.6, .22, .13, 2, 1.55], utama: [1.7, 8.85, .37, .2, 1] },
    muatan: [['magic', 3.4, { ts: .14 }], ['s530', 2.3, { ts: .2 }], ['tangki', 0, { R: .37, L: 5.4, s: 5.4, ts: .1 }]],
    antena: [[8.2, .22]], antenab: [[4.2, .2]],
  });
}

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-jet-2.mjs', ASET);
