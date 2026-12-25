// Pustaka komponen dalam, bagian 4: ruang kereta uap (tahap roda). Kontrak & warna: lihat kit-isi.mjs. Bentuk umum saja, bukan gambar teknis.
import { P, deret, lingkar, kotak, silinder, bola, pipa, bubut, bubutY, KROM, HITAM } from './alat-perang.mjs';
import { isi, ISI as SEMUA, BLOK, BLOK2, ALU, BAJA, GELAP, TEMBAGA, MERAH2, flensa } from './kit-isi.mjs';
export const ISI = {}; const daftar = (k, d, fn) => { isi(k, d, fn); ISI[k] = SEMUA[k]; };
daftar('ketel-uap', { nama: 'Ketel uap', ulur: null }, K => { // tabung besar tidur 5,6 m: tungku di belakang (+y), ruang asap di depan (−y), kubah uap di atas
  K.add('tabung', bubutY([[0, -2.0], [.74, -2.0], [.74, 1.5], [0, 1.5]], 0, 0, .98, 32), BLOK); K.add('depan', bubutY([[0, -2.8], [.62, -2.8], [.7, -2.72], [.7, -2.0], [0, -2.0]], 0, 0, .98, 32), GELAP);
  K.ulang('gelang', bubutY([[.735, -.03], [.765, -.03], [.765, .03], [.735, .03], [.735, -.03]], 0, 0, 0, 32), deret(-1.8, 1.3, 5).map(y => [0, y, .98]), KROM);
  K.add('pintu', bubutY([[0, -2.88], [.4, -2.86], [.5, -2.8], [0, -2.8]], 0, 0, .98, 28), BLOK2); K.add('engkol', `${silinder(.02, .5, 0, -2.9, .98, 'x', 8)} | add(${silinder(.05, .06, 0, -2.9, .98, 'y', 12)})`, KROM);
  K.add('kubah', `${bubut([[0, 0], [.3, 0], [.3, .2], [.22, .32], [0, .36]], 24)} | move${P(0, -.4, 1.66)}`, TEMBAGA); K.add('kubah2', `${bubut([[0, 0], [.22, 0], [.22, .14], [.16, .22], [0, .25]], 20)} | move${P(0, .8, 1.68)}`, BLOK2);
  K.add('tungku', `${kotak(1.36, 1.3, 1.5, 0, 2.15, .86, .06)}`, BAJA); K.ulang('paku', bola(.022, .022, .022, 0, 0, 0), [-.69, .69].flatMap(x => deret(1.62, 2.68, 5).flatMap(y => [.35, .75, 1.15, 1.5].map(z => [x, y, z]))), KROM);
  K.add('mulut', `${kotak(.5, .04, .36, 0, 2.82, .56, .02)}`, HITAM); K.add('bara', kotak(.4, .02, .24, 0, 2.845, .55, .01), MERAH2); K.add('daun', kotak(.05, .3, .36, .27, 2.96, .56, .01), GELAP);
  K.ulang('jarum', `${silinder(.085, .05, 0, 0, 0, 'y', 18)}`, [[-.3, 2.84, 1.3], [0, 2.84, 1.38], [.3, 2.84, 1.3]], ALU); K.add('gagang', `${pipa([[-.5, 2.84, 1.0], [-.2, 2.98, 1.08], [.36, 2.98, 1.08]], .02)}`, KROM);
  for (const [s, n] of [[-1, 'a'], [1, 'b']]) { K.add('pipa' + n, pipa([[s * .2, -.4, 1.86], [s * .5, -1.0, 1.72], [s * .78, -1.6, 1.3], [s * .8, -2.3, .7], [s * .72, -2.5, .2]], .055), TEMBAGA); }
  K.ulang('kaki', kotak(.9, .12, .3, 0, 0, .15, .01), [[0, -1.6, 0], [0, .4, 0]], GELAP); flensa(K, 'flensa', 1.5, .98, .78, .05); });
