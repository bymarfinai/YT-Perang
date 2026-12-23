// Resep SFX 017 SR-71 Blackbird — efek di jeda VO, suasana per adegan (synth seri engine/sfx.js, tanpa kredit ElevenLabs).
export default kt => {
  const B = [0, kt('tahun') - .2, kt('terbang') - .2, kt('masalahnya') - .2, kt('logam') - .2, kt('solusinya') - .2, kt('darat') - .4, kt('baru') - .2,
    kt('bahan', 1) - .2, kt('jadi', 1) - .2, kt('lalu') - .2, kt('untungnya') - .2, kt('sialnya') - .2, kt('bayangkan') - .2, kt('karena') - .25];
  const END = kt('rencana') + 4.0;
  const EV = [
    /* 1 hook: tetes bensin di landasan */
    ['pop', .2, .2, .25], ['pop', .9, .2, .2], ['splash', 1.6, .4, .15], ['pop', 2.6, .2, .2], ['timpani', kt('disengaja') + .5, 1, .25],
    /* 2 latar: hangar, cetak biru */
    ['clang', B[1] + .2, .4, .2], ['paper', kt('membangun') + .1, .6, .25], ['drill', kt('blackbird') + .3, .7, .15],
    /* 3 cepat: lewat kencang */
    ['jet', B[2] + .1, 4.5, .35], ['boom', kt('suara') + .2, .9, .3],
    /* 4 panas: kulit memanas */
    ['wind', B[3] + .1, 5, .25], ['hum', kt('memanaskan'), 3, .2],
    /* 5 muai: batang memanjang */
    ['creak', kt('memuai') + .1, 1, .3], ['click', kt('sentimeter') + .5, .3, .3],
    /* 6 solusi: panel longgar */
    ['clang', kt('panel-panelnya') + .2, .3, .25], ['clang', kt('longgar') + .2, .3, .25],
    /* 7 netes */
    ['pop', B[6] + .4, .2, .3], ['pop', kt('celah') + .2, .2, .25], ['splash', kt('menetes') + .3, .5, .25], ['pop', kt('landasan', 1) + .5, .2, .25],
    /* 8 rapat: panel merapat */
    ['scrape', kt('merapat') + .05, .6, .3], ['click', kt('sempurna') + .4, .3, .35],
    /* 9 bbm: korek padam */
    ['click', kt('khusus') + .8, .3, .3], ['zap', kt('sulit') - .1, .4, .2], ['steam', kt('terbakar') + .3, .8, .2],
    /* 10 lepas landas */
    ['jet', kt('lepas') - .1, 3, .45], ['rumble', kt('lepas') + .5, 1.8, .3],
    /* 11 tanker */
    ['wind', B[10] + .1, 3.3, .2], ['clang', kt('tanker') + .3, .4, .25],
    /* 12 rudal */
    ['whistle', kt('kecepatan', 2) + .3, 1.2, .2], ['whistle', kt('rudal') + .1, 1.4, .25], ['flak', kt('kena') + .3, .6, .2], ['jet', kt('cukup') - .1, 1.5, .4],
    /* 13 pensiun: hangar sunyi */
    ['creak', B[12] + .3, 1, .2], ['clang', kt('pensiun') + .3, .5, .25],
    /* 14 analogi: celana */
    ['paper', kt('celana') + .1, .6, .3], ['steps', kt('maraton') + .2, .8, .2],
    /* 15 penutup */
    ['paper', B[14] + .2, .5, .3], ['ping', kt('rencana') + .4, .5], ['pop', kt('rencana') + 1.0]];
  const BEDS = [{wind: .5}, {room: .5, hum: .4}, {wind: .7}, {wind: .7}, {room: .7, clock: .15}, {room: .7, clock: .15}, {wind: .5}, {room: .7, clock: .15},
    {room: .7, clock: .15}, {wind: .5}, {wind: .7}, {wind: .7}, {room: .5, hum: .4}, {room: .7, clock: .15}, {room: .7, clock: .15}];
  return {END, B, EV, BEDS}; };
