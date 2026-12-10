// Resep SFX 014 Project Pigeon — efek di jeda VO, suasana per adegan (synth seri engine/sfx.js, tanpa kredit ElevenLabs).
export default kt => {
  const B = [0, kt('tahun') - .2, kt('psikolog') - .2, kt('setiap') - .2, kt('merpati', 2) - .2, kt('isinya') - .2, kt('kalau') - .2, kt('namanya') - .2,
    kt('untungnya') - .2, kt('sialnya') - .2, kt('tahun', 1) - .2, kt('bayangkan') - .2, kt('proyeknya') - .2, kt('hidung', 1) - .2, kt('karena', 1) - .25];
  const END = kt('cepat') + 4.0;
  const EV = [
    /* 1 hook: bom luncur mendesis di udara, lalu kepakan merpati */
    ['whistle', .2, 2.4, .25], ['squawk', kt('merpati') + .4, .4, .2],
    /* 2 meleset (meja): bom jatuh berantakan */
    ['thud', kt('bom') + .1, .3, .25], ['thud', kt('meleset') + .2, .3, .3], ['thud', kt('sasaran') + .3, .3, .25],
    /* 3 skinner: lab, mesin, klik */
    ['click', kt('melatih') + .1, .2, .3], ['tick', kt('target') + .1, .6, .2],
    /* 4 biji: patuk + biji berjatuhan */
    ['click', kt('patukan') + .1, .2, .4], ['click', kt('tepat') + .1, .2, .35], ['pop', kt('biji') + .05, .3, .35],
    /* 5 pelican */
    ['clang', kt('hidung') + .1, .4, .3], ['hum', B[4] + .3, 3, .12],
    /* 6 tiga: layar menyala */
    ['beep', kt('tiga') + .1, .2, .25], ['beep', kt('layar', 1) + .1, .2, .25],
    /* 7 sepakat: lampu vote, sirip berbelok */
    ['beep', kt('dua') + .05, .2, .35], ['beep', kt('dua') + .3, .2, .35], ['zap', kt('tiga', 1) + .05, .2, .2], ['crank', kt('sirip') + .05, .7, .3],
    /* 8 nama: desis luncur */
    ['whistle', B[7] + .1, 2.2, .22], ['timpani', kt('proyek') - .1, 1, .25],
    /* 9 uji: meja guncang bising */
    ['rumble', B[8] + .2, 6, .3], ['click', kt('mematuk', 1) + .1, .2, .35],
    /* 10 tawa: para jenderal tertawa */
    ['crowd', kt('tertawa') - .1, 2.5, .25], ['squawk', kt('tertawa') + 1.0, .4, .15],
    /* 11 henti: stempel */
    ['stamp', kt('dihentikan') + .02, .9],
    /* 12 analogi: layar sentuh */
    ['pop', kt('game') + .1, .3, .3], ['click', kt('sentuh') + .1, .2, .35], ['click', kt('burung') + .15, .2, .35], ['boom', kt('perang', 1) + .2, 1.2, .15],
    /* 13 orcon: stempel, tabung menyala */
    ['stamp', kt('dibatalkan') + .02, .9], ['hum', kt('elektronik') + .1, 1.5, .2],
    /* 14 museum */
    ['steps', B[13] + .2, 2, .2], ['eerie', kt('museum') - .2, 2.5, .12],
    /* 15 penutup */
    ['paper', B[14] + .2, .5, .3], ['squawk', kt('ditertawakan') + .5, .4, .2], ['ping', kt('cepat') + .4, .5], ['pop', kt('cepat') + 1.0]];
  const BEDS = [{wind: .6, sea: .3}, {room: .7, clock: .15}, {room: .6, hum: .3}, {room: .6, hum: .3}, {room: .6, hum: .3}, {room: .6, hum: .3}, {room: .7, clock: .15}, {wind: .7, sea: .3},
    {room: .5, hum: .4}, {room: .7, clock: .2}, {room: .7, clock: .15}, {room: .7, clock: .15}, {room: .7, clock: .15}, {room: .6, hum: .15}, {room: .7, clock: .15}];
  return {END, B, EV, BEDS}; };
