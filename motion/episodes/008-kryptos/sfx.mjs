// Resep SFX 008 Kryptos — efek di jeda VO, suasana per adegan (synth seri engine/sfx.js, tanpa kredit ElevenLabs).
export default kt => {
  const B = [0, kt('tahun', 1) - .2, kt('namanya') - .2, kt('tahun', 2) - .2, kt('tapi') - .2, kt('ahli') - .2, kt('tahun', 3) - .2, kt('lalu', 1) - .2,
    kt('untungnya') - .2, kt('sialnya') - .2, kt('arsip', 2) - .2, kt('bayangkan') - .2, kt('lelangnya') - .2, kt('dan', 1) - .2, kt('karena') - .25];
  const END = kt('dibuang') + 4.0, tHB = kt('lalu') - .1;
  const EV = [
    /* 1 hook: dengung sandi, huruf menyala → kardus dibuka */
    ['eerie', 0, 3.6, .3], ['hum', .2, 3.4, .2], ['paper', tHB + .1, .6, .5], ['scrape', tHB + .3, .5, .3],
    /* 2 tahun: las + palu tembaga */
    ['zap', B[1] + .4, .5, .25], ['clang', kt('memasang'), .4, .3], ['zap', kt('tembaga') + .2, .5, .2], ['clang', kt('markas') + .1, .4, .25],
    /* 3 nama: huruf menyala per bagian */
    ['timpani', kt('kryptos') + .1, .9, .35], ['ping', kt('terbagi') + .1, .4, .3], ['ping', kt('terbagi') + .38, .4, .3], ['ping', kt('terbagi') + .66, .4, .3], ['ping', kt('terbagi') + .94, .4, .35],
    /* 4 pecah (meja): stempel ×3 */
    ['paper', B[3] + .15, .5, .4], ['stamp', kt('berhasil'), .8], ['stamp', kt('berhasil') + .28, .8], ['stamp', kt('berhasil') + .56, .8],
    /* 5 k4 */
    ['eerie', B[4] + .2, 4.2, .3], ['heartbeat', kt('sembilan'), 1.6, .3],
    /* 6 coba: kertas diremas, gumam */
    ['crowd', B[5] + .1, 4.6, .2], ['paper', kt('agen') + .1, .4, .4], ['paper', kt('ribuan'), .4, .4], ['paper', kt('mencoba'), .4, .4], ['thud', kt('gagal') + .2, .4, .35],
    /* 7 lelang */
    ['crowd', B[6] + .1, 3, .2], ['pen', kt('melelang') + .2, .4, .3],
    /* 8 arsip: rak, kardus dibuka */
    ['steps', B[7] + .1, 1.4, .3], ['scrape', kt('membuka'), .6, .35], ['paper', kt('membuka') + .4, .6, .45],
    /* 9 temu: kertas ditarik, denting temuan */
    ['paper', kt('teks') - .1, .8, .5], ['ping', kt('terselip') + .1, .6, .4],
    /* 10 sial: telepon berdering, kaget */
    ['beep', B[9] + .1, .9, .3], ['beep', B[9] + 1.2, .9, .3], ['timpani', kt('ketahuan'), .8, .35],
    /* 11 segel: lakban, stempel, lampu padam */
    ['tape', B[10] + .2, .8, .45], ['stamp', kt('disegel') + .05, .9], ['click', kt('disegel') + .4, .3], ['click', kt('disegel') + .75, .3], ['hum', kt('disegel') + .2, 1.6, .2],
    /* 12 analogi: pensil, laci ditarik */
    ['pen', B[11] + .3, 1.6, .35], ['tick', kt('begadang'), 1.4, .2], ['scrape', kt('kunci') - .1, .6, .4], ['ping', kt('guru') + .1, .5, .3],
    /* 13 laku: palu diketuk */
    ['crowd', B[12] + .1, 1.6, .25], ['thud', kt('laku'), .4, .7], ['cheer', kt('laku') + .3, 1.8, .3],
    /* 14 k5: malam */
    ['eerie', B[13] + .1, 3, .3], ['hum', B[13], 3, .2],
    /* 15 penutup */
    ['paper', B[14] + .2, .5, .35], ['ping', kt('dibuang') + .4, .5], ['pop', kt('dibuang') + 1.0]];
  const BEDS = [{night: .4, hum: .3}, {wind: .4, birds: .4, city: .2}, {wind: .4, birds: .3}, {room: .7, clock: .15}, {wind: .3, night: .2}, {wind: .4, birds: .3, crowd: .2},
    {room: .7, crowd: .3}, {room: .7, hum: .25}, {room: .7, hum: .25}, {room: .7, clock: .2}, {room: .7, hum: .2}, {room: .7, clock: .2}, {room: .7, crowd: .3}, {night: .6}, {room: .7, clock: .15}];
  return {END, B, EV, BEDS}; };
