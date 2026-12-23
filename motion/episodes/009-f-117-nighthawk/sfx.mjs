// Resep SFX 009 F-117 Nighthawk — efek di jeda VO, suasana per adegan (synth seri engine/sfx.js, tanpa kredit ElevenLabs).
export default kt => {
  const B = [0, kt('tahun') - .2, kt('rumus') - .2, kt('solusinya') - .2, kt('hasilnya') - .2, kt('desain') - .2, kt('komputer', 2) - .2, kt('untungnya') - .2,
    kt('sialnya') - .2, kt('komandannya') - .2, kt('bayangkan') - .2, kt('pilotnya') - .2, kt('karena', 3) - .25];
  const END = kt('kesabaran') + 4.0, tL = kt('ditembak') - .5, tH = kt('rudal') + .05;
  const EV = [
    /* 1 hook: angin gurun, dengung mesin jet diam */
    ['wind', 0, 4.8, .3], ['hum', .2, 4.5, .2], ['eerie', 1.0, 3.5, .15],
    /* 2 meja */
    ['paper', B[1] + .15, .5, .5], ['pen', kt('misi') + .1, .5, .3],
    /* 3 rumus: kapur, pita komputer berputar */
    ['pen', B[2] + .2, 1.2, .35], ['tape', kt('masalahnya'), 2.6, .3], ['beep', kt('lemah') + .1, .4, .25], ['beep', kt('menghitung', 1) + .2, .4, .2],
    /* 4 solusi: denyut radar + pantulan */
    ['ping', kt('bidang-bidang'), .5, .25], ['static', kt('gelombang') - .2, 1.6, .15], ['ping', kt('gelombang'), .5, .3], ['ping', kt('memantul') + .1, .4, .3], ['ping', kt('arah') + .1, .4, .3], ['zap', kt('kembali'), .4, .2],
    /* 5 hasil: mesin jet keluar hangar */
    ['jet', B[4], 3, .35], ['timpani', kt('nighthawk') + .1, 1, .4],
    /* 6 berlian (meja) */
    ['paper', B[5] + .15, .5, .4], ['stamp', kt('harapan') - .05, .9], ['pop', kt('aneh') + .1, .3, .2],
    /* 7 stabil: jet terbang, bip koreksi */
    ['jet', B[6], 3.6, .4], ['beep', kt('stabil'), .3, .2], ['beep', kt('setiap', 1), .3, .2], ['beep', kt('detik') + .1, .3, .2],
    /* 8 kelereng (meja): sapuan radar */
    ['ping', B[7] + .3, .5, .25], ['ping', B[7] + 1.5, .5, .25], ['ping', kt('kelereng') + .1, .4, .35],
    /* 9 serbia: malam, jet lewat, rudal meluncur, ledakan */
    ['jet', B[8] + .3, 3.4, .25], ['siren', kt('satu') - .2, 1.4, .15], ['whistle', tL, tH - tL, .3], ['rumble', tL, 1.6, .5], ['boom', tH, 1.6, .9], ['crash', tH + .2, 1, .4],
    /* 10 komandan: saklar, radar berdenyut sebentar-sebentar, pintu bom */
    ['click', kt('menyalakan') + .05, .3], ['ping', kt('menyalakan') + .15, .3, .3], ['click', kt('sebentar-sebentar'), .3], ['ping', kt('sebentar-sebentar') + .1, .3, .3], ['ping', kt('sebentar-sebentar') + .7, .3, .3],
    ['creak', kt('pintu') - .1, .8, .35], ['beep', kt('terbuka'), .8, .35], ['heartbeat', kt('tepat'), 1.6, .3],
    /* 11 analogi: bersin */
    ['tick', B[10] + .2, 1.6, .2], ['creak', kt('ketahuan'), .4, .3], ['pop', kt('bersin') + .05, .4, .5], ['thud', kt('bersin') + .1, .3, .35],
    /* 12 selamat: angin parasut → dua jet */
    ['wind', B[11], 1.6, .4], ['jet', kt('dan') - .1, 2.6, .4], ['cheer', kt('legenda') - .1, 1.2, .15],
    /* 13 penutup */
    ['paper', B[12] + .2, .5, .35], ['ping', kt('kesabaran') + .4, .5], ['pop', kt('kesabaran') + 1.0]];
  const BEDS = [{wind: .5, night: .2}, {room: .7, clock: .15}, {room: .7, hum: .3}, {wind: .5}, {wind: .4, engine: .2}, {room: .7, clock: .15}, {wind: .6},
    {room: .7, radio: .15}, {night: .7, wind: .3}, {night: .7, hum: .2}, {room: .7, clock: .15}, {wind: .5, night: .3}, {room: .7, clock: .15}];
  return {END, B, EV, BEDS}; };
