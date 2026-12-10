// Resep SFX 016 Chicken Tax — efek di jeda VO, suasana per adegan (synth seri engine/sfx.js, tanpa kredit ElevenLabs).
export default kt => {
  const B = [0, kt('awal') - .2, kt('peternak') - .2, kt('amerika', 3) - .2, kt('untuk') - .2, kt('sasaran') - .2, kt('belakangan') - .2, kt('namanya') - .2,
    kt('untungnya') - .2, kt('sialnya') - .2, kt('supaya') - .2, kt('begitu') - .2, kt('ujungnya') - .2, kt('bayangkan') - .2, kt('karena') - .25];
  const END = kt('pemicunya') + 4.0;
  const EV = [
    /* 1 hook: ayam berkokok, kapal & pikap turun ramp */
    ['squawk', .3, .5, .25], ['horn', kt('pikap') - .2, 1.4, .2], ['clang', kt('pikap') + .4, .4, .3], ['crank', kt('impor'), 2.5, .15],
    /* 2 latar (meja): ayam beku berjatuhan */
    ['pop', kt('ayam', 1) - .1, .3, .3], ['paper', kt('membanjiri') - .1, .8, .3], ['pop', kt('eropa') + .1, .3, .3],
    /* 3 protes: kokok, sorak */
    ['crowd', B[2] + .1, 3.6, .2], ['squawk', kt('protes') + .5, .4, .25],
    /* 4 balas: kantor, pena */
    ['tick', B[3] + .1, 6, .15], ['pen', kt('memasang') + .05, 1.2, .4], ['stamp', kt('persen', 1) + .2, .9],
    /* 5 barang: tiga barang muncul */
    ['thud', kt('tepung') + .1, .3, .35], ['ping', kt('brendi') + .1, .3, .2], ['thud', kt('truk') + .1, .3, .35],
    /* 6 sasaran: bidik */
    ['ping', kt('pikap', 1) + .1, .5, .35], ['ping', kt('boks') + .1, .5, .35],
    /* 7 cabut: stempel */
    ['stamp', kt('dicabut') + .02, .9], ['timpani', kt('bertahan') - .1, 1, .25],
    /* 8 nama */
    ['squawk', kt('chicken') + .3, .4, .25], ['pop', TAm(7) + .1, .3, .3],
    /* 9 untung: pikap bermunculan */
    ['pop', kt('pasar') + .1, .2, .3], ['pop', kt('pasar') + .5, .2, .3], ['pop', kt('pasar') + .9, .2, .3], ['cheer', kt('milik') + .2, 1.5, .15],
    /* 10 rakit: pabrik */
    ['crank', B[9] + .3, 6, .25], ['clang', kt('kursi') + .2, .4, .3], ['drill', kt('jendela') + .2, .8, .2],
    /* 11 pajak */
    ['paper', kt('penumpang') - .1, .4, .3], ['ping', kt('koma') + .2, .5, .35],
    /* 12 copot: penghancur */
    ['gull', B[11] + .2, 1.2, .2], ['creak', kt('dicopot') - .1, .5, .35], ['crash', kt('dihancurkan') + .4, 1.2, .4], ['rumble', kt('dihancurkan') + .3, 1.2, .3],
    /* 13 denda: uang ditumpuk */
    ['paper', kt('membayar') + .1, 1.6, .3], ['stamp', kt('menyelesaikan') + .1, .9],
    /* 14 analogi: tali ditarik, dibuang */
    ['scrape', kt('membuang') + .1, .6, .3], ['thud', kt('talinya') + .5, .3, .25],
    /* 15 penutup */
    ['paper', B[14] + .2, .5, .3], ['squawk', kt('panjang') + .3, .4, .15], ['ping', kt('pemicunya') + .4, .5], ['pop', kt('pemicunya') + 1.0]];
  function TAm(i) { return B[i]; }
  const BEDS = [{harbor: .7, gulls: .3}, {room: .7, clock: .15}, {birds: .6, wind: .3}, {room: .7, clock: .2}, {room: .7, clock: .15}, {harbor: .7, gulls: .3}, {room: .7, clock: .15}, {harbor: .7, gulls: .3},
    {room: .7, clock: .15}, {room: .5, hum: .4}, {room: .7, clock: .15}, {harbor: .7, gulls: .3}, {room: .7, clock: .15}, {room: .7, clock: .15}, {room: .7, clock: .15}];
  return {END, B, EV, BEDS}; };
