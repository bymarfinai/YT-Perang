// Resep SFX 018 Project Habakkuk — efek di jeda VO, suasana per adegan (synth seri engine/sfx.js, tanpa kredit ElevenLabs).
export default kt => {
  const B = [0, kt('tahun') - .2, kt('jauh') - .2, kt('lalu') - .2, kt('pulau') - .2, kt('masalahnya') - .2, kt('maka') - .2, kt('lebih') - .2, kt('agustus') - .2,
    kt('lord') - .2, kt('balok', 1) - .2, kt('balok', 2) - .2, kt('untungnya') - .2, kt('sialnya') - .2, kt('bayangkan') - .2, kt('prototipe', 1) - .2, kt('karena') - .25];
  const END = kt('kenyataan') + 4.0;
  const EV = [
    /* 1 hook: ombak menghantam dinding es, klakson kapal */
    ['splash', .3, .8, .3], ['horn', kt('induk') + .2, 1.4, .25], ['creak', kt('es') + .3, 1, .2],
    /* 2 atlantik: torpedo, ledakan, kapal tenggelam */
    ['torpedo', kt('menenggelamkan') - 1.4, 1.4, .3], ['boom', kt('menenggelamkan') + .5, 1.6, .45], ['splash', kt('menenggelamkan') + .6, 1, .3], ['creak', kt('atlantik') + .2, 1.2, .25],
    /* 3 celah (meja): peta, baja */
    ['paper', B[2] + .1, .6, .3], ['clang', kt('baja') + .2, .3, .3], ['clang', kt('langka') + .1, .3, .25],
    /* 4 pyke: kantor */
    ['tick', B[3] + .1, 2.6, .15], ['pen', kt('ide') - .3, .8, .3],
    /* 5 pulau */
    ['horn', B[4] + .3, 1.8, .2], ['waves', kt('panjangnya'), 2, .3],
    /* 6 retak: palu, retak */
    ['thud', kt('retak') - .35, .3, .4], ['creak', kt('retak') - .2, .6, .35],
    /* 7 campur: serbuk dituang */
    ['scrape', kt('serbuk') - .1, 1, .25], ['bubbles', kt('kayu') + .1, .8, .2], ['pop', kt('namanya') - .05, .3, .3],
    /* 8 cair: tetes */
    ['pop', kt('lambat') + .2, .2, .2], ['pop', kt('mencair') + .3, .2, .2],
    /* 9 quebec: ruang rapat */
    ['crowd', B[8] + .1, 3.5, .15], ['steps', kt('konferensi') - .5, 1, .2],
    /* 10 tembak: balok ditaruh, pistol dikokang */
    ['thud', kt('menaruh') + .3, .3, .3], ['thud', kt('balok') + .2, .3, .3], ['click', kt('menembaknya') - .2, .3, .35],
    /* 11 pecah */
    ['gun', kt('pecah') - .35, .4, .5], ['crash', kt('pecah') - .3, 1, .4],
    /* 12 mantul */
    ['gun', kt('pelurunya') + .05, .4, .5], ['whistle', kt('pelurunya') + .15, .5, .3], ['clang', kt('memantul') + .3, .3, .3], ['crowd', kt('kaki') + .2, 1.2, .2],
    /* 13 danau */
    ['wind', B[12] + .1, 4, .25], ['dig', kt('dibangun') + .1, 1, .2],
    /* 14 batal: biaya, pesawat, stempel */
    ['tick', kt('biaya') + .1, 1.4, .2], ['jet', kt('pesawat', 1) + .2, 2.2, .25], ['stamp', kt('dibekukan') + .05, .9],
    /* 15 analogi: peluru memantul di rumah es */
    ['click', kt('rumah') + .2, .3, .25], ['gun', kt('peluru', 1) - .35, .3, .3], ['ping', kt('peluru', 1) - .05, .5, .35],
    /* 16 susut: es mencair */
    ['wind', B[15] + .1, 3.5, .2], ['bubbles', kt('mencair', 1) + .1, 1.2, .2],
    /* 17 penutup */
    ['paper', B[16] + .2, .5, .3], ['ping', kt('kenyataan') + .4, .5], ['pop', kt('kenyataan') + 1.0]];
  const BEDS = [{sea: .7, wind: .3}, {sea: .7, wind: .4}, {room: .7, clock: .15}, {room: .7, clock: .2}, {sea: .7, wind: .3}, {room: .7, clock: .15}, {room: .7, clock: .15}, {room: .7, clock: .15},
    {room: .7, crowd: .15}, {room: .7}, {room: .7}, {room: .7}, {wind: .7}, {room: .7, clock: .15}, {room: .7, clock: .15}, {wind: .6}, {room: .7, clock: .15}];
  return {END, B, EV, BEDS}; };
