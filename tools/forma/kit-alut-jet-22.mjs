// Kit alutsista gelombang 2: jet Prancis, Afrika Selatan, dan Swedia yang belum ada di -12. Mesin keluarganya di kit-alut-jet.mjs (baca kepalanya untuk arti data).
// Pakai: node tools/forma/kit-alut-jet-22.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci>
import { tulis, kotak, silinder, pipa, bola, HITAM, KROM, DUA } from './kit-alut-jet.mjs';
import { G1, G2, G3, G4, GS, GL, G45, PERAK, KACA_GELAP, KACA_CARI, moncong, kait } from './kit-alut-jet-10.mjs';
import { pabrik, salin } from './kit-alut-jet-20.mjs';
export const DATA = {};
const ASET = {}, jet = pabrik(DATA, ASET);
const batangIsi = (K, J, x, s0, s1, z) => { K.add('batang_isi', pipa([[x, s0, z - .3], [x, s0 - .5, z - .06], [x, s0 - 1, z], [x, s1, z]], .035), J.B.atas); K.add('batang_isi_ujung', silinder(.045, .16, x, s1 - .05, z, 'y', 10), KROM); };

/* Ciri: jet Prancis PERTAMA: tong pendek hidung bolong bersekat, sayap hampir lurus dengan TANGKI di ujung, sirip besar menyapu dengan ekor datar di tengahnya, perak. P 10,74 × L 13,16 × T 4,14 */
jet('jet-badai-gurun-52', ['Jet tong hidung bolong bertangki', G1, 'Dassault MD.450 Ouragan', 1952, [13.16, 10.74, 4.14]], {
  cat: { ...PERAK }, panjang: 10.6,
  badan: [[0, .42, .42, .42, 1.52], [.35, .54, .54, .54, 1.52], [1.4, .66, .68, .66, 1.54], [3, .74, .8, .74, 1.58], [4.8, .73, .78, .72, 1.62], [6.6, .62, .66, .6, 1.68], [8.2, .48, .52, .46, 1.76], [9.6, .38, .39, .37, 1.84]],
  hidung: { tebal: .035, sekat: .1 }, panel: [.33, 1.3, 5.5, 6.8, 8.2],
  kanopi: { st: [[1.55, .06, 2.24], [1.95, .3, 2.6], [2.55, .38, 2.8], [3.3, .36, 2.78], [4.4, .18, 2.46]], depan: 2.25, buka: 'geser', kursi: [[2.95]], jeruji: [1.0] },
  sayap: { st: [[.55, 3.55, 2.75, 1.3, .32], [6.05, 5.1, 1.35, 1.62, .13]], gerakan: [3.7, 5.95, .3, 'aileron'], garis: [[1.1, .78, 3.5, .77], [1.1, .12, 5.95, .13]], lampu: 0 },
  sirip: [{ st: [[2.1, 7.5, 2.9, 0, .22], [2.6, 8.4, 2.1, 0, .18], [3.95, 9.5, 1.2, 0, .09], [4.14, 9.75, .75, 0, .04]], kemudi: [2.45, 3.8, .44] }],
  ekor: { st: [[.08, 8.9, 1.4, 2.78, .12], [1.95, 9.9, .7, 2.78, .05], [2.1, 10.03, .45, 2.78, .03]], gerakan: [.2, 1.95, .32, 'elev'] },
  nosel: { s: 9.5, z: 1.84, R: .38, L: .35, R2: .34, kelopak: 0, warna: 'logam' },
  roda: { depan: [1.15, .27, .15, 1, 1.15], utama: [1.95, 5.1, .37, .2, 1], sisi: -1 },
  muatan: [['tangki', 6.3, { pusat: 1, ujung: 1, R: .27, L: 3.1, s: 4.2, w: '#aeb3b6', sirip: 0 }], ['hvar', 2.9, { ts: .1 }], ['hvar', 3.3, { ts: .1 }], ['mk82', 2.35, { ts: .14 }]], antena: [[5.8, .26]],
}, K => moncong(K, 'moncong', [[.3, .8, 1.06], [.4, .92, 1.16]]));

/* Ciri: jet supersonik Eropa pertama: hidung bolong PIPIH LONJONG, badan panjang, sayap sapu 45° bergigi, punggung lurus, ekor datar rendah, loreng gurun. P 14,04 × L 10,52 × T 4,55 */
jet('jet-hidung-pipih-supersonik-57', ['Jet supersonik Eropa hidung pipih', G2, 'Dassault Super Mystère B2', 1957, [10.52, 14.04, 4.55]], {
  cat: { atas: '#b99a68', bawah: '#a9b4b9', sirip: '#b99a68', garis: '#7a6644', kilap: [.7, .08] }, kamo: { warna: ['#6d6b45', '#8a6a48'], n: [5, 4], r: [1.5, 1.2], lebar: 5, benih: 58 }, panjang: 13.6, seg: 26,
  badan: [[0, .5, .25, .27, 1.62, 2.3], [.4, .6, .37, .4, 1.63, 2.2], [1.6, .67, .56, .58, 1.68], [3.4, .72, .76, .68, 1.74], [5.6, .74, .8, .7, 1.78], [8, .7, .74, .66, 1.82], [10.4, .58, .6, .54, 1.88], [12.4, .48, .49, .48, 1.94]],
  hidung: { tebal: .03, dalam: .7, sekat: .05 }, panel: [.35, 1.7, 6.4, 7.8, 9.2, 10.6, 11.6], pitot: [0, 1.32, .5, .9],
  kanopi: { st: [[2.3, .06, 2.4], [2.75, .29, 2.74], [3.35, .38, 2.96], [4.1, .36, 2.94], [5.3, .18, 2.64]], depan: 3.05, buka: 'belakang', kursi: [[3.75]], jeruji: [1.0] },
  lain: [{ id: 'punuk', seg: 14, st: [[4.8, .16, .24, .2, 2.4], [6, .17, .26, .2, 2.44], [8.4, .14, .2, .2, 2.42], [10.4, .06, .1, .2, 2.36]] }],
  sayap: { st: [[.55, 4.6, 4.5, 1.52, .34], [2.9, 6.95, 2.95, 1.6, .2], [2.92, 6.75, 3.15, 1.6, .2], [4.9, 8.85, 1.75, 1.68, .09], [5.26, 9.3, 1.05, 1.69, .04]], gerakan: [3.1, 4.8, .4, 'aileron'], garis: [[1.1, .78, 2.8, .77], [1.1, .1, 4.8, .13]], rusuk: [], pagar: [[3.9, .0, .5, .1]] },
  sirip: [{ st: [[2.35, 9.2, 4.0, 0, .26], [2.8, 10.3, 2.9, 0, .2], [4.35, 12.1, 1.35, 0, .09], [4.55, 12.4, .85, 0, .04]], kemudi: [2.7, 4.2, .48] }],
  ekor: { st: [[.42, 11.0, 1.7, 2.0, .13], [2.1, 12.5, .85, 2.0, .05], [2.25, 12.7, .55, 2.0, .03]], sPoros: 12.2 },
  nosel: { s: 12.3, z: 1.94, R: .47, L: 1.3, R2: .4 },
  roda: { depan: [1.75, .27, .15, 1, 1.35], utama: [2.0, 6.8, .4, .2, 1] },
  muatan: [['tangki', 2.4, { R: .27, L: 3.9, ts: .2, w: '#a9b4b9' }], ['aim9b', 3.5, { ts: .14 }]], antena: [[7.6, .26]], antenab: [[4.6, .2]],
}, K => moncong(K, 'moncong', [[.34, 2.0, 1.22]]));

/* Ciri: jet kapal induk dengan HIDUNG KAMERA bersegi berkaca di sisi dan bawah, batang isi bahan bakar menjulur lurus dari ujung hidung, sayap sapu bahu, tangki kembar. P 14,5 × L 9,6 × T 4,26 */
jet('jet-kamera-kapal-induk-62', ['Jet pengintai kamera kapal induk', G2, 'Dassault Étendard IVP', 1962, [9.6, 14.5, 4.26]], {
  cat: { atas: '#4f5c66', bawah: '#cfd2c9', sirip: '#4f5c66', radom: '#4f5c66', garis: '#38434b' }, panjang: 14.0, geser: .15,
  badan: [[0, .09, .1, .1, 1.72], [.25, .19, .2, .24, 1.72, 3], [1.0, .32, .34, .4, 1.74, 3.2], [2.0, .42, .48, .5, 1.8, 2.6], [3.2, .5, .64, .56, 1.86], [4.8, .54, .7, .6, 1.9], [7, .56, .62, .58, 1.92, 2.2], [9.6, .5, .54, .52, 1.94], [12, .41, .42, .42, 1.98], [13.2, .37, .37, .37, 2.0]],
  panel: [1.75, 6.4, 7.8, 9.2, 10.6, 12],
  kanopi: { st: [[2.1, .06, 2.38], [2.5, .29, 2.72], [3.1, .37, 2.94], [3.9, .35, 2.94], [5.0, .19, 2.68]], depan: 2.8, kursi: [[3.6]], jeruji: [1.0] },
  mulut: [{ x: .56, st: [[3.9, .18, .38, .4, 1.86, 2.8], [4.8, .24, .42, .44, 1.86, 2.8], [6.8, .2, .38, .4, 1.88, 2.4], [8.8, .05, .18, .18, 1.92]], miring: [0, 14], geser: .06, tebal: .02, dalam: .7 }],
  sayap: { st: [[.42, 5.2, 4.3, 1.78, .32], [1.5, 6.5, 3.35, 1.76, .27], [4.45, 9.9, 1.55, 1.68, .1], [4.8, 10.35, .9, 1.67, .04]], gerakan: [2.6, 4.35, .4, 'aileron'], garis: [[.9, .78, 2.4, .76], [.9, .1, 4.4, .13], [3.6, .03, 3.62, .97]], rusuk: [], pagar: [[2.9, .0, .3, .1]] },
  sirip: [{ st: [[2.25, 9.0, 4.3, 0, .24], [2.75, 10.2, 3.1, 0, .19], [4.08, 12.0, 1.6, 0, .09], [4.26, 12.3, 1.0, 0, .04]], kemudi: [2.6, 3.9, .48] }],
  ekor: { st: [[.05, 11.3, 1.95, 3.0, .13], [1.6, 12.6, .95, 3.0, .05], [1.75, 12.8, .6, 3.0, .03]], sPoros: 12.4 },
  nosel: { s: 13.1, z: 2.0, R: .37, L: .7, R2: .33, kelopak: 0, warna: 'logam' },
  roda: { depan: [2.9, .27, .15, 1, 1.45], utama: [1.7, 7.5, .38, .2, 1] },
  muatan: [['tangki', 2.35, { R: .29, L: 4.5, ts: .24, w: '#cfd2c9', s: 5.9 }]], antena: [[6.8, .24]],
}, (K, J) => {
  K.add('batang_hidung', `${pipa([[0, .25, 1.9], [0, -.05, 1.94], [0, -.35, 1.94]], .035)} | add(${silinder(.05, .14, 0, -.4, 1.94, 'y', 10)})`, KROM);
  DUA.forEach(([s, n]) => { K.add('kaca_kamera' + n, kotak(.03, .42, .26, s * .315, 1.0, 1.72, .01), KACA_GELAP); K.add('kaca_kamera_dua' + n, kotak(.03, .26, .2, s * .225, .42, 1.72, .01, [0, 0, s * 10]), KACA_GELAP); });
  K.add('kaca_kamera_bawah', kotak(.26, .4, .03, 0, 1.1, 1.335, .01), KACA_GELAP); kait(K, J, 10.8, 13.0, 1.5, 1.05);
});

/* Ciri: delta Prancis DUA KURSI untuk serangan rendah: kanopi dua tutup, loreng hijau-abu gelap, rudal jelajah besar di perut dan dua tangki raksasa di sayap. P 14,55 × L 9,13 × T 5,15 */
{
  const [S, c] = salin('jet-delta-84'), g = q => q.map(([s, ...r]) => [s > 2.2 ? s + .25 : s, ...r]);
  S.cat = { atas: '#5f6a5a', bawah: '#6b7278', sirip: '#5f6a5a', radom: '#33373a', garis: '#3d443a', kilap: [.7, .08] }; S.kamo = { warna: ['#454d50'], n: [6], r: [1.7], lebar: 5, benih: 88 }; S.panjang = 14.3; S.era = 'layar'; S.badan = g(S.badan).map(q => q[0] > 3 && q[0] < 7 ? [q[0], q[1], q[2] + .05, ...q.slice(3)] : q);
  S.kanopi = [{ st: [[2.35, .06, 2.48], [2.8, .29, 2.78], [3.35, .37, 3.0], [4.05, .37, 3.06]], depan: 2.95, kursi: [[3.65]], jeruji: [1.1], maks: .6 }, { st: [[4.12, .37, 3.07], [4.7, .37, 3.14], [5.4, .32, 3.04], [6.3, .16, 2.76]], depan: 4.12, kursi: [[5.05, .08]], hud: 0, maks: .6 }];
  S.lain[0].st = [[5.9, .18, .34, .2, 2.44], [7, .2, .34, .2, 2.46], [9.2, .16, .25, .2, 2.44], [12.6, .07, .12, .2, 2.42]]; S.mulut[0].st = S.mulut[0].st.map(([s, ...r]) => [s + .35, ...r]); S.mulut[0].kerucut[1] += .35; S.sayap2.st = S.sayap2.st.map(([x, s, ...r]) => [x, s + .35, ...r]);
  S.nosel.s = 13.25; S.pitot = [0, 1.95, .03, .55]; S.muatan = [['magic', 3.5, { ts: .14 }], ['tangki', 2.35, { R: .36, L: 5.4, ts: .2, s: 6.8, w: '#6b7278' }], ['exocet', 0, { badan: 1, ts: .18, s: 5.8, R: .19, w: '#c9ccc6' }]];
  jet('jet-delta-dua-awak-88', ['Jet delta serang dua awak', G4, 'Mirage 2000N/D', 1988, [9.13, 14.55, 5.15]], S, c);
}

/* Ciri: delta serbabisa DUA KURSI berundak dengan punggung menaik mulus sampai sirip, sirip depan dekat, enam bom pintar, abu-abu. P 15,27 × L 10,9 × T 5,34 */
jet('jet-delta-serbabisa-tandem-04', ['Jet delta serbabisa dua awak', G45, 'Rafale B', 2004, [10.9, 15.27, 5.34]], {
  cat: { atas: '#7a848a', bawah: '#7a848a', sirip: '#7a848a', radom: '#6b757b' }, era: 'lebar', tongkat: 'kanan', panjang: 14.8,
  badan: [[0, .012, .012, .012, 2.1], [.2, .08, .08, .08, 2.1], [1.1, .33, .33, .32, 2.14], [2.5, .48, .54, .5, 2.2], [4.2, .58, .76, .6, 2.26], [6, .72, .92, .62, 2.3, 2.1], [8, .92, .8, .64, 2.28, 2.2], [10, .95, .62, .64, 2.26, 2.5], [12, .92, .52, .58, 2.24, 2.7], [13.7, .8, .46, .5, 2.22, 2.7]],
  radom: 1.35, panel: [1.95, 7.6, 8.8, 10.2, 11.6, 12.8], pitot: [0, 2.1, .03, .45],
  kanopi: { st: [[2.0, .07, 2.7], [2.45, .32, 3.04], [3.1, .42, 3.28], [4.4, .43, 3.46], [5.3, .38, 3.42], [6.6, .2, 3.18]], depan: 2.75, buka: 'samping', maks: .5, kursi: [[3.5], [4.95, .14]], bingkai: [4.2] },
  mulut: [{ x: .72, st: [[4.9, .38, .42, .48, 1.72, 2.5], [6, .48, .5, .52, 1.72, 2.6], [8.5, .5, .5, .52, 1.78, 2.4], [11.6, .26, .32, .36, 1.95]], miring: [0, 16], geser: .1, tebal: .028, dalam: .8, dua: 0 }],
  kanard: { st: [[.72, 5.3, 2.0, 2.74, .12], [2.2, 6.75, .8, 2.78, .04], [2.4, 7.0, .42, 2.79, .02]], sPoros: 6.6 },
  sayap: { st: [[.75, 6.5, 7.0, 2.12, .34], [1.6, 7.95, 5.55, 2.11, .28], [5.17, 12.0, 1.4, 2.06, .06]], gerakan: [1.7, 4.9, .62, 'elev'], garis: [[1.7, .08, 5.0, .14]], rusuk: [3.3], lampu: 0 },
  sirip: [{ st: [[2.75, 8.8, 5.1, 0, .3], [3.2, 10.0, 3.95, 0, .24], [5.0, 12.9, 1.6, 0, .1], [5.34, 13.4, 1.0, 0, .05]], kemudi: [3.0, 4.8, .55] }],
  nosel: { x: .42, s: 13.55, z: 2.2, R: .41, L: 1.1, R2: .32 },
  roda: { depan: [4.4, .27, .16, 2, 1.7], utama: [1.35, 9.0, .39, .24, 1, 1.75], miring: .8 },
  muatan: [['mica', 5.25, { ujung: 1 }], ['gbu12', 3.3, { ts: .24, n: 3 }], ['tangki', 0, { badan: 1, R: .36, L: 5, ts: .14, s: 6.6, w: '#7a848a' }]], antena: [[8.0, .2]],
}, (K, J) => { K.add('batang_isi', pipa([[.26, 2.7, 2.62], [.28, 2.2, 2.86], [.28, 1.7, 2.94], [.28, .95, 2.94]], .035), J.B.atas); K.add('batang_isi_ujung', silinder(.045, .16, .28, .9, 2.94, 'y', 10), KROM); K.add('pencari_kaki', silinder(.05, .1, 0, 1.85, 2.5, 'z', 10), J.B.atas); K.add('pencari_bola', bola(.1, .1, .1, 0, 1.83, 2.6, 12), KACA_CARI); });

/* Ciri: delta tawon Afrika Selatan: HIDUNG RADAR PANJANG menunduk, sirip depan TETAP BESAR, tanpa pagar, batang isi panjang di sisi kanan, dua nada abu-abu kebiruan. P 15,55 × L 8,22 × T 4,5 */
{
  const Z = 1.8;
  jet('jet-delta-cita-93', ['Jet delta sirip depan Afrika Selatan', G4, 'Atlas Cheetah C', 1993, [8.22, 15.55, 4.5]], {
    cat: { atas: '#8794a0', bawah: '#a9b6be', sirip: '#8794a0', radom: '#4a5259', garis: '#56616b', kilap: [.62, .1] }, kamo: { warna: ['#6d7b88'], n: [5], r: [1.6], lebar: 4, benih: 93 }, era: 'layar', panjang: 15.4, geser: .0,
    badan: [[0, .012, .012, .012, Z - .16], [.3, .13, .13, .13, Z - .15], [1.4, .33, .33, .33, Z - .1], [2.6, .4, .4, .42, Z - .04], [3.9, .43, .43, .47, Z], [5.6, .52, .56, .56, Z], [7.4, .6, .58, .58, Z], [9.8, .62, .57, .58, Z], [12.2, .58, .56, .56, Z], [14.0, .5, .5, .5, Z]],
    radom: 1.7, panel: [2.6, 7.8, 9.4, 11, 12.6, 13.6], pitot: [0, Z - .16, .025, .15],
    kanopi: { st: [[4.2, .05, Z + .45], [4.7, .27, Z + .76], [5.3, .35, Z + .96], [6.0, .33, Z + .95], [7.0, .16, Z + .68]], depan: 4.95, kursi: [[5.75]], jeruji: [Math.PI / 2 - .01] },
    mulut: [{ x: .5, st: [[6.2, .3, .45, .45, Z - .03], [7.4, .36, .48, .5, Z - .03], [9.4, .26, .4, .44, Z], [11.0, .08, .2, .2, Z]], miring: [0, 14], geser: .08, tebal: .02, dalam: .8, kerucut: [.54, 6.0, .22, .75, Z - .03] }],
    lain: [{ id: 'punuk', st: [[6.7, .15, .34, .2, Z + .32], [8.2, .18, .34, .2, Z + .4], [11.2, .13, .22, .2, Z + .42], [13.4, .06, .1, .2, Z + .4]], seg: 12 }],
    kanard: { st: [[.62, 6.5, 2.1, Z + .4, .1], [1.95, 8.0, .85, Z + .52, .04], [2.08, 8.25, .5, Z + .53, .02]], sPoros: 6.5, mati: 1 },
    sayap: { st: [[.5, 7.1, 6.5, Z - .3, .26], [2.6, 10.25, 3.4, Z - .3, .14], [2.62, 10.05, 3.6, Z - .3, .14], [4.11, 13.05, .75, Z - .3, .03]], gerakan: [.8, 3.8, .55, 'elev'], garis: [[1.0, .09, 2.5, .12]], rusuk: [] },
    sirip: [{ st: [[Z + .45, 9.9, 4.3, 0, .2], [Z + .9, 11.1, 3.3, 0, .16], [4.5, 13.5, 1.1, 0, .05]], kemudi: [Z + .75, Z + 2.2, .6] }],
    nosel: { s: 13.9, z: Z, R: .5, L: 1.3, R2: .4 }, roda: { depan: [5.4, .23, .13, 1, 1.4], utama: [1.57, 10.3, .38, .18, 1] },
    muatan: [['python', 3.4, { ts: .16 }], ['tangki', 2.15, { R: .3, L: 4.6, s: 8.4, w: '#a9b6be', ts: .2 }], ['mk82sn', .42, { badan: 1, s: 8.6, ts: .16 }]], antena: [[9.4, .22]], antenab: [[4.6, .2]],
  }, (K, J) => batangIsi(K, J, .5, 6.2, 2.9, Z + .62));
}

/* ================= Swedia ================= */
/* Ciri: jet dua awak ANGGUN: badan licin runcing, dua mulut kecil di sisi, sayap sapu 39° rendah berpagar satu, sirip besar menyatu punggung, hijau tua polos dengan perut abu. P 14,94 × L 13 × T 4,65 */
jet('jet-anggun-dua-awak-58', ['Jet tempur dua awak Swedia', G2, 'Saab J 32B Lansen', 1958, [13, 14.94, 4.65]], {
  cat: { atas: '#4c5a4b', bawah: '#8f9da3', sirip: '#4c5a4b', radom: '#2c3132', garis: '#2f3a30' }, kamo: { warna: ['#3f4f5e'], n: [5], r: [1.8], lebar: 6, benih: 32 }, panjang: 14.6, geser: .05,
  badan: [[0, .012, .012, .012, 1.8], [.35, .17, .17, .17, 1.8], [1.5, .46, .46, .46, 1.84], [3.2, .62, .68, .62, 1.9], [5.4, .72, .84, .7, 1.96], [7.8, .72, .78, .68, 1.98], [10.2, .6, .62, .58, 2.0], [12.4, .46, .48, .46, 2.04], [13.6, .41, .42, .41, 2.06]],
  radom: 1.5, panel: [2.2, 7.4, 8.8, 10.2, 11.6, 12.8], pitot: [0, 1.8, .03, .3],
  kanopi: { st: [[2.6, .06, 2.46], [3.0, .31, 2.8], [3.7, .41, 3.04], [5.0, .41, 3.1], [6.0, .34, 2.98], [7.2, .16, 2.68]], depan: 3.35, buka: 'belakang', maks: .5, kursi: [[4.1], [5.5, .04]], bingkai: [4.8], jeruji: [1.0] },
  mulut: [{ x: .72, st: [[4.7, .22, .38, .4, 1.9, 2.4], [5.6, .28, .42, .44, 1.9, 2.4], [7.6, .18, .34, .36, 1.94], [9.4, .04, .12, .12, 1.98]], miring: [0, 16], geser: .08, tebal: .022, dalam: .6 }],
  sayap: { st: [[.55, 5.5, 4.1, 1.5, .4], [2.0, 6.6, 3.4, 1.54, .32], [6.1, 9.7, 1.75, 1.7, .12], [6.5, 10.1, 1.1, 1.72, .05]], gerakan: [3.9, 6.0, .4, 'aileron'], garis: [[1.1, .76, 3.7, .75], [1.1, .1, 6.0, .13]], pagar: [[3.8, .0, .7, .13]] },
  sirip: [{ st: [[2.45, 10.0, 3.9, 0, .26], [2.95, 11.2, 2.8, 0, .2], [4.42, 12.9, 1.45, 0, .09], [4.65, 13.2, .9, 0, .04]], kemudi: [2.8, 4.3, .48] }],
  ekor: { st: [[.36, 12.0, 1.8, 2.02, .13], [2.35, 13.6, .9, 2.02, .05], [2.5, 13.8, .55, 2.02, .03]], sPoros: 13.3 },
  nosel: { s: 13.5, z: 2.06, R: .41, L: .95, R2: .35 },
  roda: { depan: [2.6, .27, .15, 1, 1.4], utama: [2.1, 7.6, .43, .22, 1] },
  muatan: [['aim9b', 4.4, { ts: .16, L: 2.9 }], ['aim9b', 2.95, { ts: .16, L: 2.9 }], ['tangki', 0, { badan: 1, R: .3, L: 3.6, s: 5.4, ts: .1, w: '#8f9da3' }]], antena: [[8.6, .26]],
}, K => moncong(K, 'moncong', [[.26, 1.75, 1.46], [.36, 1.9, 1.54]]));

/* Ciri: jet latih mungil gempal SAYAP TINGGI menukik dengan EKOR T, dua orang berdampingan dalam gelembung kaca besar, dua tabung mesin di ketiak sayap. P 10,5 × L 9,5 × T 2,7 */
jet('jet-latih-gempal-ekor-t-67', ['Jet latih gempal sayap tinggi', GL, 'Saab 105 (Sk 60)', 1967, [9.5, 10.5, 2.7]], {
  cat: { atas: '#5d6b58', bawah: '#8f9da3', sirip: '#5d6b58', garis: '#3c4738' }, kamo: { warna: ['#45524a'], n: [5], r: [1.3], lebar: 4, benih: 60 }, panjang: 10.4, belah: 0,
  badan: [[0, .08, .08, .08, .98], [.2, .28, .26, .26, .98], [.8, .52, .46, .44, 1.0], [1.8, .7, .64, .54, 1.04, 2.2], [3.4, .74, .72, .58, 1.08, 2.2], [5.2, .6, .62, .52, 1.14], [7, .38, .44, .36, 1.26], [8.8, .2, .28, .2, 1.4], [10.2, .06, .12, .08, 1.5]],
  panel: [.7, 4.6, 5.8, 7, 8.2],
  kanopi: { e: 3.2, st: [[1.1, .34, 1.52], [1.6, .6, 1.92], [2.3, .7, 2.2], [3.1, .67, 2.2], [3.9, .44, 1.92]], depan: 1.65, buka: 'belakang', maks: .7, kursi: [[2.5, 0, -.33], [2.5, 0, .33]], jeruji: [Math.PI / 2 - .01], bingkai: [] },
  mulut: [{ x: .82, st: [[3.2, .26, .3, .3, 1.2], [3.9, .33, .37, .37, 1.18], [5.8, .33, .36, .36, 1.18], [7.0, .25, .27, .27, 1.2]], miring: [0, 10], geser: .04, tebal: .022, dalam: .5 }],
  sayap: { st: [[.5, 3.35, 2.35, 1.74, .28], [4.35, 4.25, 1.3, 1.42, .13], [4.75, 4.5, .85, 1.39, .05]], gerakan: [2.6, 4.25, .3, 'aileron'], garis: [[1.0, .77, 2.5, .76], [1.0, .13, 4.3, .13]], pagar: [[2.5, .0, .5, .09]] },
  sirip: [{ st: [[1.55, 7.8, 2.2, 0, .18], [1.9, 8.4, 1.6, 0, .15], [2.62, 9.0, 1.15, 0, .11]], kemudi: [1.65, 2.5, .36] }],
  ekor: { st: [[.05, 9.0, 1.1, 2.64, .1], [1.55, 9.45, .65, 2.64, .05], [1.7, 9.6, .4, 2.64, .03]], gerakan: [.14, 1.55, .3, 'elev'] },
  nosel: { x: .82, s: 6.9, z: 1.2, R: .25, L: .3, R2: .22, kelopak: 0, warna: 'logam' },
  roda: { depan: [1.05, .2, .12, 1, .85], utama: [1.0, 4.6, .29, .17, 1, 1.1], miring: .4 },
  muatan: [['ub32', 2.2, { ts: .14, R: .16, L: 1.5 }]], antena: [[5.4, .22]],
});

/* Ciri: jet ringan Swedia DUA KURSI: badan disambung di belakang kokpit, kanopi dua kaca memanjang, sirip depan di atas mulut udara kotak, delta berpangkal ganda, abu-abu dengan tepi terang. P 14,8 × L 8,4 × T 4,5 */
jet('jet-delta-ringan-tandem-98', ['Jet delta ringan dua awak', G45, 'JAS 39D Gripen', 1998, [8.4, 14.8, 4.5]], {
  cat: { atas: '#8b969b', bawah: '#a2abaf', sirip: '#8b969b', radom: '#c4c8c4' }, era: 'lebar', panjang: 14.4, geser: .1,
  badan: [[0, .012, .012, .012, 1.8], [.25, .1, .1, .1, 1.8], [1.2, .32, .32, .32, 1.83], [2.6, .45, .5, .48, 1.88], [4.3, .52, .74, .55, 1.92], [6.2, .6, .74, .57, 1.94], [8.6, .66, .6, .57, 1.94, 2.2], [11.6, .57, .53, .53, 1.94], [13.2, .5, .5, .5, 1.94]],
  radom: 1.45, panel: [2.0, 7.2, 8.6, 10, 11.4, 12.4], pitot: [0, 1.8, .03, .55],
  kanopi: { st: [[2.0, .07, 2.34], [2.45, .32, 2.7], [3.15, .4, 2.94], [4.4, .41, 3.06], [5.4, .36, 2.98], [6.6, .18, 2.7]], depan: 2.75, buka: 'samping', maks: .5, kursi: [[3.5], [4.95, .1]], bingkai: [4.2] },
  mulut: [{ x: .7, st: [[5.0, .28, .42, .42, 1.88, 6], [6, .34, .44, .46, 1.86, 5], [8.6, .28, .4, .42, 1.88, 3.4], [10.8, .1, .22, .26, 1.9, 2.4]], miring: [0, 12], geser: .08, tebal: .024, dalam: .8, sekat: [.52, 4.8, .4, 1.88, .8] }],
  kanard: { st: [[.85, 5.3, 1.95, 2.24, .11], [2.25, 6.8, .75, 2.34, .04], [2.42, 7.05, .4, 2.35, .02]], sPoros: 6.6 },
  sayap: { st: [[.62, 6.9, 5.5, 1.85, .26], [1.55, 8.1, 4.2, 1.83, .22], [3.95, 11.0, 1.35, 1.78, .06]], gerakan: [1.65, 3.8, .52, 'elev'], garis: [[1.65, .08, 3.8, .14]], rusuk: [2.7], lampu: 0 },
  sirip: [{ st: [[2.4, 9.2, 4.0, 0, .26], [2.85, 10.3, 3.0, 0, .2], [4.25, 12.45, 1.4, 0, .09], [4.5, 12.85, .85, 0, .04]], kemudi: [2.75, 4.1, .5] }],
  nosel: { s: 13.0, z: 1.94, R: .5, L: 1.2, R2: .4 },
  roda: { depan: [2.7, .22, .13, 2, 1.4], utama: [1.25, 8.6, .33, .2, 1, 1.5], miring: .7 },
  muatan: [['aim9', 4.05, { ujung: 1 }], ['aim120', 3.2, { ts: .2 }], ['maverick', 2.3, { ts: .24 }]], antena: [[7.6, .2]],
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-jet-22.mjs', ASET);
