// Kit alutsista: pesawat tempur jet (semua generasi). Contoh acuan mutu: 'jet-tempur-ringan-78'.
// Pakai: node tools/forma/kit-alut-jet.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci>
import { Rakit, badan, cangkang, sayap, sirip, rudal, kakiRoda, kotak, silinder, bubutY, pipa, bola, DUA, CAT, HITAM, BENING, KANVAS, KROM, LAMPU, LAMPU_MERAH, M, hex, tulis } from './alat-perang.mjs';
const ASET = {};
export const DATA = {};

/* ---------- JET TEMPUR RINGAN 1978 ---------- P 15,0 × L 9,45 (10,0 dengan rudal) × T 5,1 m. Ciri: mulut udara di bawah dagu, kanopi gelembung satu lembar, sayap delta terpotong menyatu dengan badan, satu sirip tegak, dua sirip perut. */
DATA['jet-tempur-ringan-78'] = {
  nama: 'Jet tempur ringan 1978', kelompok: 'Jet tempur', acuan: 'F-16A/C', tahun: 1978, ukuran: [10, 15, 5.1], halus: 30, kotor: 0,
  poros: { kanopi: [0, 2.55, 2.35], elevl: [-.75, 1.75, -5.9], elevr: [.75, 1.75, -5.9], kemudi: [0, 3, -6.35] },
  gerak: { kanopi: ['x', 0, -.6], elevl: ['x', -.3, .3], elevr: ['x', -.3, .3], kemudi: ['y', -.35, .35] },
  titik: { duduk: [[0, 1.72, 3.3, 0, 'pilot', { lantai: .3, maju: .45 }]] },
};
ASET['jet-tempur-ringan-78'] = () => {
  const K = new Rakit('jet'), A = CAT('#8d979e', .62, .12), A2 = CAT('#737d85', .62, .12), R = CAT('#3b3f43', .6), Z = 1.85;
  // badan: hidung radar → bahu → pipa mesin
  const kulit = badan([[-6.35, .2, .2, .19, Z], [-5.6, .37, .36, .34, Z], [-4.6, .5, .46, .48, Z, 2.1], [-3.4, .58, .5, .56, Z, 2.4], [-2, .72, .62, .62, Z, 2.4, 2.8], [0, .8, .68, .68, Z, 2.4, 2.8], [2.4, .78, .66, .66, Z, 2.3, 2.6], [4.6, .66, .58, .6, Z, 2.1], [5.9, .54, .54, .54, Z]], { seg: 32 });
  K.temp('badan', kulit);
  K.temp('kokpit', badan([[-4.75, .1, .4, .5, Z + .45], [-4.3, .33, .5, .62, Z + .45, 3], [-2.7, .37, .5, .62, Z + .45, 3], [-2.1, .2, .4, .5, Z + .45]], { n: 2, seg: 20 }));
  K.add('badan', '_badan | cut(_kokpit)', A);
  K.add('radom', badan([[-7.5, .012, .012, .012, Z], [-7.3, .05, .05, .05, Z], [-6.9, .125, .125, .12, Z], [-6.35, .2, .2, .19, Z]], { seg: 32 }), R);
  K.add('pitot', silinder(.012, .7, 0, -7.8, Z, 'y', 8), R);
  // mulut udara di bawah dagu + bibir gelap menjorok
  const mulut = (d) => badan([[-3.75, .5 - d, .2 - d, .42 - d, 1.12, 2.6], [-2.6, .55 - d, .3 - d, .42 - d, 1.16, 2.8], [-.8, .56 - d, .4 - d, .32 - d, 1.32, 2.6], [1.2, .4 - d, .3 - d, .15, 1.45, 2.2]], { seg: 24 });
  K.add('mulut', `${mulut(0)} | cut(${kotak(1.4, .9, 1.4, 0, -3.95, 1.1, 0, [-10, 0, 0])}) | cut(${badan([[-4.2, .46, .17, .38, 1.12, 2.6], [-2.4, .47, .2, .36, 1.14, 2.6]], { n: 1, seg: 24 })})`, A2);
  K.add('mulut_dalam', kotak(.9, .04, .6, 0, -2.45, 1.1), HITAM);
  // kanopi gelembung (terbuka ke belakang) + bingkai
  const gel = d => [[-4.8 - d, .03, .03, .03, Z + .33], [-4.35, .28 + d, .3 + d, .1, Z + .36, 2.1], [-3.5, .39 + d, .56 + d, .1, Z + .4, 2.1], [-2.7, .38 + d, .53 + d, .1, Z + .42, 2.1], [-1.75 + d, .2 + d, .26 + d, .1, Z + .45, 2.1]];
  K.add('r_kanopi_kaca', `${cangkang(gel(0), .018, { seg: 24 })} | cut(${kotak(2, 5, .6, 0, -3, Z + .12)})`, M('clearglass', hex('#c9b98a'), .08));
  K.add('r_kanopi_bingkai', `${cangkang(gel(.012), .04, { seg: 24 })} | cut(${kotak(2, 5, .6, 0, -3, Z + .11)}) | cut(${kotak(2, 5, 2, 0, -3, Z + 1.47)})`, R);
  // kokpit: bak, kursi lontar, panel, tongkat
  K.add('kokpit_lantai', kotak(.62, 1.9, .04, 0, -3.45, Z - .42), HITAM);
  K.add('kursi', `${kotak(.44, .42, .12, 0, -3.25, Z - .19, .03)} | add(${kotak(.42, .12, .95, 0, -2.93, Z + .22, .03, [-16, 0, 0])}) | add(${kotak(.3, .14, .22, 0, -2.76, Z + .72, .03, [-16, 0, 0])})`, KANVAS);
  K.add('panel', `${kotak(.58, .16, .3, 0, -4.05, Z + .3, .04)} | add(${kotak(.3, .3, .1, 0, -4.12, Z + .47, .03)})`, HITAM);
  K.ulang('layar', kotak(.13, .012, .13), [[-.17, -3.965, Z + .3], [.17, -3.965, Z + .3], [0, -3.965, Z + .22]], M('glass', hex('#2f4a45'), .2));
  K.add('hud', kotak(.17, .01, .15, 0, -4.02, Z + .6, 0, [-25, 0, 0]), BENING);
  K.add('tongkat', `${silinder(.014, .16, .27, -3.62, Z - .02)} | add(${bola(.026, .026, .045, .27, -3.62, Z + .08)})`, HITAM);
  // sayap menyatu + rel rudal ujung sayap
  DUA.forEach(([s, n]) => {
    K.add('strake_' + n, sayap(s, [[.3, -3.6, 5.6, Z + .06, .03, 0], [.7, -2.6, 4.7, Z + .05, .03, 0], [1.05, -1.35, 3.6, Z + .03, .035, 0]]), A);
    K.add('sayap_' + n, sayap(s, [[.5, -1.5, 5.0, Z, .05, .006], [1.1, -1.05, 4.35, Z, .045, .006], [4.55, 1.45, 1.15, Z, .035, .004]]), A);
    K.add('flap_' + n, kotak(2.2, .02, .012, s * 2.2, 2.62, Z + .045), R);
    K.add('rel_' + n, `${silinder(.045, 2.3, s * 4.62, 1.6, Z, 'y', 10)}`, A2);
    rudal(K, 'aim_' + n, s * 4.78, .2, Z, .064, 2.85, { hidung: .3, bulat: true, bahan: CAT('#d4d5cf'), hidungBahan: HITAM, sirip: [[.35, .2, .06, .15, .1], [2.35, .45, .28, .22, .16]], gelang: [[.75, .05]] });
    K.add('tiang_' + n, `extrude2d([(-.9,0),(1.1,0),(.9,.32),(-.5,.32)], z0=-.04, z1=.04) | rot(90,0,90) | move(${s * 2.55},.6,${Z - .34})`, A2);
    K.add('tangki_' + n, badan([[-2.0, .012, .012, .012, 0], [-1.5, .17, .17, .17, 0], [-.6, .26, .26, .26, 0], [1.0, .26, .26, .26, 0], [2.0, .17, .17, .17, 0], [2.7, .02, .02, .02, 0]], { seg: 20 }) + ` | move(${s * 2.55},.5,${Z - .58})`, A2);
    // stabilo utuh, sirip perut, rem udara
    K.add('r_elev' + n + '_sayap', sayap(s, [[.62, 5.0, 2.15, Z - .08, .045, 0], [2.75, 6.45, .85, Z - .32, .035, 0]]), A);
    K.add('perut_' + n, sirip([[-.02, 3.7, 1.35, 0, .05], [.62, 4.15, .75, 0, .05]]) + ` | rot(180,0,0) | scale(1,-1,1) | rot(0,${-s * 15},0) | move(${s * .52},0,${Z - .4})`, A2);
    K.add('bahu_' + n, badan([[3.4, .12, .12, .12, 0], [4.6, .18, .13, .13, 0], [6.35, .1, .06, .06, 0]], { seg: 14 }) + ` | move(${s * .68},0,${Z - .02})`, A);
    K.add('lampu_' + n, bola(.03, .07, .03, s * 4.55, 1.35, Z + .05), n === 'l' ? LAMPU_MERAH : M('skyglass', hex('#2c9a57'), .3));
  });
  // sirip tegak + kemudi
  K.add('pangkal_sirip', badan([[1.1, .03, .03, .03, Z + .62], [2.6, .13, .22, .2, Z + .6], [6.3, .15, .3, .2, Z + .55], [6.75, .06, .12, .1, Z + .55]], { seg: 16 }), A);
  K.temp('sirip', sirip([[Z + .6, 2.9, 3.6, 0, .05], [Z + 1.0, 3.75, 2.75, 0, .05], [Z + 3.2, 5.75, 1.15, 0, .04]]));
  const kem = `extrude2d([(5.75,${Z + .95}),(8,${Z + .95}),(8,${Z + 2.75}),(6.42,${Z + 2.75})], z0=-1, z1=1) | rot(90,0,90)`;
  K.add('sirip', `_sirip | cut(${kem})`, A);
  K.add('r_kemudi_daun', `_sirip | intersect(${kem}) | scale(.96,1,1)`, A2);
  // pipa mesin berlapis kelopak
  K.add('nosel', bubutY([[.4, -5.8], [.54, -5.8], [.55, -6.2], [.5, -6.75], [.42, -7.1], [.39, -7.1], [.4, -6.4]], 0, 0, Z, 30), CAT('#4b4a48', .45, .5));
  K.ulang('kelopak', kotak(.02, 1.1, .012), Array.from({ length: 15 }, (_, i) => [0, 0, Z]), HITAM, Array.from({ length: 15 }, (_, i) => [0, i * 24, 0]));
  K.isi.at(-1).bentuk = kotak(.016, .95, .02, 0, 6.55, .51, 0, [-7, 0, 0]);
  K.add('api', silinder(.4, .03, 0, 6.35, Z, 'y', 24), HITAM);
  // garis panel tipis
  [-5.55, -1.7, .4, 2.6, 4.4].forEach((y, i) => K.add('panel_' + i, `_badan | scale(1.004,1,1.004) | move(0,0,${-Z * .004}) | intersect(${kotak(3, .018, 3, 0, y, Z)})`, A2));
  // roda
  kakiRoda(K, 'depan', 0, -2.35, 1.0, .23, .16, { sisi: 1 });
  DUA.forEach(([s, n]) => {
    kakiRoda(K, 'utama' + n, s * 1.05, .95, 1.3, .34, .2, { sisi: s });
    K.add('stut_' + n, pipa([[s * .5, .8, 1.35], [s * 1.02, .95, .62]], .05), CAT('#d6d8d4'));
    K.add('pintu_' + n, kotak(.03, 1.3, .5, s * .62, .9, .98, .01, [0, s * 24, 0]), A2);
  });
  K.add('lampu_daratan', silinder(.06, .03, 0, -2.45, .8, 'y', 12), LAMPU);
  K.add('antena', sirip([[Z + .66, .3, .3, 0, .06], [Z + .9, .42, .14, 0, .06]]), A2);
  return K.baris;
};

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-jet.mjs', ASET);
