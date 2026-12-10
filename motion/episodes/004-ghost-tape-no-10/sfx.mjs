// Resep SFX 004 Ghost Tape No. 10 — efek di jeda VO, suasana per adegan (synth seri engine/sfx.js, tanpa kredit ElevenLabs).
export default kt => {
  const B = [0, kt('akhir') - .2, kt('musuhnya') - .2, kt('lalu') - .2, kt('dalam') - .2, kt('maka') - .2, kt('namanya') - .2, kt('malam') - .2,
    kt('untungnya') - .2, kt('sialnya') - .2, kt('bayangkan') - .2, kt('hasilnya') - .2, kt('rekamannya') - .25];
  const END = kt('cerita') + 4.0, tH = kt('helikopter'), tK = kt('kapal'), tP = kt('pengeras');
  const EV = [
    /* 1 hook: heli mendekat di atas sungai malam, gema seram dari corong */
    ['jet', .1, 4.2, .25], ['rumble', .1, 4.2, .35], ['eerie', .3, 3.6, .45], ['wail', 1.2, 2.2, .18],
    /* 2 meja: kertas peta */
    ['paper', B[1] + .15, .5, .5],
    /* 3 rimba: serangga, tutup lubang berderit */
    ['creak', kt('terowongan') - .2, .6], ['dig', kt('terowongan') + .3, .8, .3],
    /* 4 ide: ruang rekam, mesin tik, klik */
    ['type', B[3] + .2, 1.2, .25], ['ping', kt('ide') + .1, .35],
    /* 5 arwah: angin hampa, nada seram */
    ['eerie', B[4] + .2, 6.2, .4], ['wind', B[4], 6.6, .3], ['wail', kt('gentayangan'), 1.8, .2],
    /* 6 rekam: tombol pita, gulungan berputar, desis pita */
    ['click', B[5] + .1, .6], ['tape', B[5] + .2, 8.4, .5], ['static', kt('gema') - .1, .8, .25], ['eerie', kt('pulanglah') - .2, 2.4, .45],
    /* 7 nama: pukulan judul */
    ['timpani', kt('ghost') - .05], ['tape', B[6], 2.4, .4],
    /* 8 putar: heli → kapal → corong, gema berulang */
    ['jet', B[7] + .1, tK - B[7], .25], ['rumble', B[7], tK - B[7], .3], ['eerie', B[7] + .2, 6.2, .4],
    ['horn', tK + .05, .6, .25], ['waves', tK - .1, tP - tK + .2, .4], ['static', tP - .05, .7, .3], ['wail', tP + .3, 1.6, .25],
    /* 9 takut */
    ['heartbeat', B[8] + .2, 2.6, .5], ['wail', B[8] + .4, 1.6, .2],
    /* 10 sadar: tawa kecil */
    ['static', B[9] + .2, .5, .2], ['crowd', kt('rekaman') + .1, 1.0, .25],
    /* 11 analogi: TV menyala */
    ['click', B[10] + .1, .5], ['static', B[10] + .2, 2.6, .18], ['ping', kt('speakernya') + .3, .35],
    /* 12 hasil: stempel */
    ['paper', B[11] + .1, .6, .5], ['stamp', kt('terbukti') + .1, 1],
    /* 13 penutup: pita kecil berputar, nada seram pelan */
    ['click', B[12] + .25, .6], ['tape', B[12] + .3, 9, .3], ['eerie', kt('kadang'), 3.4, .25], ['ping', kt('cerita') + .4, .5], ['pop', kt('cerita') + 1.0]];
  const BEDS = [{night: .6, jungle: .35}, {room: .7, clock: .15}, {jungle: .7, birds: .35}, {room: .6, hum: .3}, {night: .5, wind: .35},
    {room: .6, hum: .25}, {room: .55, hum: .2}, {night: .65, jungle: .4}, {night: .6, jungle: .45}, {night: .55, jungle: .4},
    {room: .7}, {room: .7, clock: .15}, {room: .7, clock: .15}];
  return {END, B, EV, BEDS}; };
