// Resep SFX 019 The Thing — efek di jeda VO, suasana per adegan (synth seri engine/sfx.js, tanpa kredit ElevenLabs).
export default kt => {
  const B = [0, kt('agustus') - .2, kt('rombongan') - .2, kt('ukiran', 1) - .2, kt('masalahnya') - .2, kt('alat', 2) - .2, kt('barulah') - .2, kt('karena') - .2,
    kt('untungnya') - .2, kt('sialnya') - .2, kt('bayangkan') - .2, kt('alat', 3) - .2, kt('karena', 1) - .25];
  const END = kt('mendengar') + 4.0;
  const EV = [
    /* 1 hook: jam berdetak, sinar-X berdengung */
    ['tick', .2, 3.4, .2], ['hum', kt('isinya') - .1, 1.6, .3], ['eerie', kt('sadap') + .2, 1, .2],
    /* 2 latar: jalan Moskow */
    ['steps', B[1] + .3, 2, .2], ['horn', kt('selesai') + .2, .8, .15],
    /* 3 serah: tepuk tangan pelajar */
    ['crowd', B[2] + .1, 2.4, .15], ['cheer', kt('persahabatan') + .3, 1.2, .2],
    /* 4 gantung: paku diketuk */
    ['thud', kt('digantung') + .1, .3, .3], ['thud', kt('digantung') + .45, .3, .3],
    /* 5 dalam: sinar-X, coret */
    ['hum', kt('dalamnya'), 1.6, .25], ['zap', kt('baterai') + .3, .3, .25], ['zap', kt('kabel') + .3, .3, .25],
    /* 6 pancar: gelombang radio */
    ['static', kt('menembakkan'), 2.4, .25], ['radio', kt('gelombang') + .1, 1.6, .2],
    /* 7 pantul: suara memantul */
    ['radio', B[6] + .3, 2.4, .2], ['beep', kt('ruangan') + .2, .4, .25],
    /* 8 periksa: detektor diam */
    ['static', B[7] + .2, 3.4, .12], ['click', kt('tidak', 1) + .3, .3, .3],
    /* 9 temu: peralatan khusus berbunyi */
    ['beep', kt('peralatan') + .2, .3, .3], ['beep', kt('khusus') + .3, .3, .3], ['beep', kt('menemukannya', 1) - .1, .6, .4], ['creak', kt('ukiran', 2) + .3, .8, .3],
    /* 10 tujuh: garis waktu */
    ['tick', B[9] + .1, 4.6, .2], ['pop', kt('tujuh') + .1, .3, .3],
    /* 11 analogi: kartu ditempel */
    ['beep', kt('kartu') + .5, .3, .35], ['static', kt('isi', 1), 1, .15],
    /* 12 nama */
    ['timpani', kt('thing') + .2, 1, .3],
    /* 13 penutup */
    ['paper', B[12] + .2, .5, .3], ['ping', kt('mendengar') + .4, .5], ['pop', kt('mendengar') + 1.0]];
  const BEDS = [{room: .7, clock: .2}, {city: .7}, {room: .7, crowd: .15}, {room: .7, clock: .2}, {room: .7, clock: .15}, {night: .6, radio: .2}, {room: .6, radio: .2},
    {room: .7, clock: .2}, {room: .7, clock: .2}, {room: .7, clock: .15}, {room: .7, clock: .15}, {room: .7, clock: .15}, {room: .7, clock: .15}];
  return {END, B, EV, BEDS}; };
