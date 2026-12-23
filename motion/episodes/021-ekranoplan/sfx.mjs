// Resep SFX 021 Ekranoplan — efek di jeda VO, suasana per adegan (synth seri engine/sfx.js, tanpa kredit ElevenLabs).
export default kt => {
  const B = [0, kt('tahun') - .2, kt('panjangnya') - .2, kt('tapi') - .2, kt('benda', 1) - .2, kt('rahasianya') - .2, kt('bobotnya') - .2, kt('karena') - .2,
    kt('dari', 1) - .2, kt('untungnya') - .2, kt('sialnya') - .2, kt('bayangkan') - .2, kt('karena', 1) - .25];
  const END = kt('rendah') + 4.0;
  const EV = [
    /* 1 hook: deru jet mepet air */
    ['jet', .1, 4.2, .3], ['splash', kt('bukan') - .2, .8, .2],
    /* 2 foto: map & lup */
    ['paper', B[1] + .2, .5, .3], ['stamp', kt('cia') + .3, .3, .35], ['shutter', kt('foto') + .1, .3, .3],
    /* 3 ukur: garis ukur */
    ['zap', kt('sembilan') - .1, .3, .2], ['zap', kt('jumbo') + .1, .3, .2],
    /* 4 sayap */
    ['wind', B[3] + .1, 2.4, .2],
    /* 5 nama: pensil di papan gambar */
    ['pen', B[4] + .3, .8, .3], ['pen', kt('rostislav') - .2, .6, .25],
    /* 6 efek: deru + desis udara */
    ['jet', B[5] + .1, 3, .25], ['wind', kt('udara') - .1, 2.4, .3], ['hum', kt('bantalan') - .2, 1.6, .25],
    /* 7 bobot: timbangan & spidometer */
    ['clang', B[6] + .3, .4, .3], ['tick', kt('lima'), 1.4, .25], ['beep', kt('larinya') - .1, .3, .3],
    /* 8 radar: ping */
    ['ping', B[7] + .2, .6, .3], ['ping', kt('ditangkap') - .3, .6, .2],
    /* 9 km: deru lewat */
    ['jet', B[8] + .1, 3, .25], ['timpani', kt('monster', 1) + .1, .9, .25],
    /* 10 bingung: kartu */
    ['paper', kt('barat') - .1, .3, .3], ['paper', kt('barat') + .35, .3, .3], ['paper', kt('barat') + .8, .3, .3],
    /* 11 jatuh: berbelok, hantaman air */
    ['jet', B[10] + .1, 5.6, .3], ['splash', T_KENA_SFX(kt), 1.2, .35], ['crash', kt('jatuh') - .1, 1.6, .4], ['splash', kt('laut', 2) + .2, 1.6, .3], ['bubbles', kt('diangkat') - .2, 1.4, .3],
    /* 12 analogi: papan melesat */
    ['whistle', kt('melaju', 1) - .1, .8, .25], ['wind', kt('secepat'), .8, .2],
    /* 13 penutup */
    ['timpani', kt('rendah') + .3, 1, .3], ['pop', kt('rendah') + 1.0]];
  function T_KENA_SFX(kt) { return kt('jatuh') - 1.0; }
  const BEDS = [{sea: .7, wind: .3}, {room: .7, clock: .2}, {harbor: .7, gulls: .2}, {harbor: .6, wind: .3}, {room: .7, clock: .2}, {sea: .6, wind: .4},
    {room: .7, clock: .15}, {harbor: .6, wind: .3}, {sea: .6, wind: .4}, {room: .7, clock: .15}, {sea: .7, wind: .4}, {room: .7, clock: .15}, {room: .7, clock: .15}];
  return {END, B, EV, BEDS}; };
