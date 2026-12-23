// Resep SFX 013 Peta Kabur di Papan Permainan — efek di jeda VO, suasana per adegan (synth seri engine/sfx.js, tanpa kredit ElevenLabs).
export default kt => {
  const B = [0, kt('perang') - .2, kt('dinas') - .2, kt('masalahnya') - .2, kt('solusinya') - .2, kt('dan', 1) - .2, kt('maka') - .2, kt('papannya') - .6,
    kt('paket') - .2, kt('penandanya') - .2, kt('untungnya') - .2, kt('sialnya') - .2, kt('bayangkan') - .2, kt('rahasia', 1) - .2, kt('karena') - .25];
  const END = kt('sungguhan') + 4.0;
  const EV = [
    /* 1 hook: barak, kantong rahasia terbuka */
    ['creak', 1.0, .6, .3], ['paper', 2.0, .5, .3], ['eerie', .2, 3.8, .15],
    /* 2 kamp: angin salju, anjing jauh */
    ['wind', B[1], 4.2, .35], ['dog', kt('jerman') + .3, .6, .15],
    /* 3 mi9: telepon, mesin tik */
    ['type', B[2] + .2, 1.2, .25], ['click', kt('kabur', 1) + .2, .3, .3],
    /* 4 masalah (meja): kertas berisik, robek, tetes air */
    ['paper', kt('berisik') - .05, .7, .5], ['scrape', kt('robek') - .05, .5, .45], ['splash', kt('basah') + .1, .4, .3],
    /* 5 solusi: kain berkibar */
    ['wind', B[4] + .1, 2.5, .15], ['ping', kt('sutra') + .2, .5, .25],
    /* 6 pabrik: mesin cetak berdetak */
    ['crank', B[5] + .1, 4.6, .3], ['clang', kt('waddingtons') + .5, .3, .2],
    /* 7 edisi */
    ['timpani', kt('edisi') - .1, 1, .3],
    /* 8 isi: kantong dibuka, barang keluar */
    ['creak', kt('tersembunyi') - .1, .5, .3], ['click', kt('peta', 3) + .1, .3, .35], ['click', kt('kompas') + .1, .3, .35], ['scrape', kt('gergaji') + .1, .4, .3], ['paper', kt('uang') + .1, .4, .35],
    /* 9 kirim: paket digeser */
    ['scrape', kt('dikirim') - .1, 1.2, .3], ['stamp', kt('palsu') + .3, .7, .6],
    /* 10 tanda: ping titik merah */
    ['ping', kt('titik') + .1, .5, .4],
    /* 11 untung: dadu, tawa */
    ['click', kt('bermain') + .1, .25, .4], ['click', kt('bermain') + .3, .25, .3], ['crowd', B[10], 3, .12],
    /* 12 sial: kantong dibuka diam-diam */
    ['creak', kt('mainannya') - .2, .5, .3], ['heartbeat', kt('peralatan') - .2, 1.2, .25],
    /* 13 analogi: kue, kunci */
    ['pop', kt('kue') + .1], ['clang', kt('kunci') + .2, .3, .25],
    /* 14 rahasia: stempel */
    ['stamp', kt('dijaga') + .02, .9],
    /* 15 penutup */
    ['paper', B[14] + .2, .5, .3], ['ping', kt('sungguhan') + .4, .5], ['pop', kt('sungguhan') + 1.0]];
  const BEDS = [{room: .6, fire: .3, wind: .15}, {wind: .7, night: .3}, {room: .7, clock: .15}, {room: .7, clock: .15}, {room: .7, clock: .15}, {room: .5, hum: .3}, {room: .7, clock: .15}, {room: .7, clock: .15},
    {room: .7, clock: .15}, {room: .7, clock: .15}, {room: .6, fire: .3, wind: .15}, {room: .6, fire: .3, wind: .15}, {room: .7, clock: .15}, {room: .7, clock: .15}, {room: .7, clock: .15}];
  return {END, B, EV, BEDS}; };
