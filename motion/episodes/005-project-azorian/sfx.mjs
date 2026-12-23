// Resep SFX 005 Project Azorian — efek di jeda VO, suasana per adegan (synth seri engine/sfx.js, tanpa kredit ElevenLabs).
export default kt => {
  const B = [0, kt('nyolong') - .15, kt('tahun') - .2, kt('kedalamannya') - .2, kt('jawabannya') - .2, kt('nodul') - .2, kt('namanya') - .2, kt('perutnya') - .35,
    kt('juli') - .2, kt('pipa') - .2, kt('untungnya') - .2, kt('bayangkan') - .2, kt('biayanya') - .2, kt('saat') - .2, kt('karena') - .25];
  const END = kt('mata') + 4.0, tJ = kt('kedalamannya') - .3, tC = kt('mencengkeram'), tP = kt('patah');
  const EV = [
    /* 1 hook: kapal di laut senja, mesin berdengung, lalu turun ke dasar laut */
    ['horn', .2, 1.4, .3], ['rumble', 0, 3.2, .3], ['gull', .6, .8, .15],
    ['underwater', B[1] - .1, 2.6, .5], ['creak', B[1] + .3, 1.2, .35], ['clang', B[1] + 1.6, .6, .25],
    /* 2 meja: kertas peta */
    ['paper', B[2] + .15, .5, .5], ['pen', kt('tenggelam') + .1, .5, .4],
    /* 3 dalam: bangkai jatuh, menghantam dasar, sonar */
    ['bubbles', tJ, 2.4, .5], ['boom', tJ + 2.3, 1.4, .4], ['rumble', tJ + 2.3, 1.6, .4],
    ['ping', kt('soviet', 2) - .1, .6], ['ping', kt('soviet', 2) + 2.3, .5], ['ping', kt('soviet', 2) + 4.7, .45], ['click', kt('amerika') - .1, .4],
    /* 4 ide: kantor, telepon, kertas */
    ['paper', B[4] + .3, .6, .4], ['tick', B[4], 4.3, .15],
    /* 5 nodul: dasar laut sunyi */
    ['underwater', B[5], 1.9, .4],
    /* 6 nama: pukulan judul, ombak */
    ['timpani', kt('glomar') - .1], ['horn', B[6] + .5, 1.2, .25],
    /* 7 perut: logam berderit, percik las */
    ['creak', B[7] + .2, 1.6, .4], ['clang', kt('capit') - .1, .6, .3], ['zap', B[7] + .5, .3, .15], ['zap', B[7] + 1.9, .3, .12], ['timpani', kt('clementine') - .05, 1, .6],
    /* 8 tiba: laut mendung, kapal pengawas */
    ['horn', kt('kapal', 3) + .1, 1.4, .3], ['horn', kt('mengawasi') + .2, .9, .2],
    /* 9 angkat: pipa turun, capit menjepit */
    ['crank', B[9] + .2, 2.2, .35], ['creak', kt('berkilo') + .2, 1.4, .35], ['clang', tC + .5, .8, .45], ['thud', tC + .9, .6, .5],
    /* 10 patah: naik, lalu logam patah + jatuh */
    ['crank', B[10] + .1, 3.6, .3], ['creak', kt('sialnya') + .4, 1.2, .4], ['crash', tP - .05, 1.2, .5], ['boom', tP + .2, 1.2, .35], ['bubbles', tP + .3, 2.6, .45], ['rumble', kt('jatuh'), 1.6, .4],
    /* 11 analogi: mesin capit boneka */
    ['click', kt('main') - .2, .3], ['crank', kt('main'), 1.0, .2], ['pop', kt('boneka') + .3], ['thud', kt('dingin') - .05, .3, .3],
    /* 12 biaya: uang */
    ['paper', B[12] + .2, .6, .5], ['stamp', kt('dolar') + .1, .6],
    /* 13 bantah: aula pers, rana kamera */
    ['crowd', B[13], 2.4, .3], ['shutter', kt('wartawan') + .1], ['shutter', kt('bertanya') + .2], ['shutter', kt('cia', 1) + .1], ['shutter', kt('terkenal') + .2],
    ['timpani', kt('kami') - .1, 1, .5], ['shutter', kt('membantah') + .2],
    /* 14 penutup: stempel rahasia */
    ['paper', B[14] + .2, .5, .4], ['stamp', kt('disembunyikan') + .1, 1], ['ping', kt('mata') + .4, .5], ['pop', kt('mata') + 1.0]];
  const BEDS = [{sea: .6, wind: .3}, {underwater: .7}, {room: .7, clock: .15}, {underwater: .75}, {room: .65, clock: .2}, {underwater: .7},
    {sea: .65, gulls: .25}, {engine: .4, hum: .4}, {sea: .6, wind: .4}, {underwater: .75}, {underwater: .75}, {room: .7}, {room: .7, clock: .15},
    {room: .55, crowd: .3}, {room: .7, clock: .15}];
  return {END, B, EV, BEDS}; };
