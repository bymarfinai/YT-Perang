// Resep SFX 022 Terowongan Berlin — efek di jeda VO, suasana per adegan (synth seri engine/sfx.js, tanpa kredit ElevenLabs).
export default kt => {
  const B = [0, kt('tahun') - .2, kt('cia', 1) - .2, kt('kedoknya') - .2, kt('tanah', 1) - .2, kt('mei') - .2, kt('ratusan') - .2, kt('masalahnya') - .2,
    kt('soviet', 4) - .2, kt('untungnya') - .2, kt('sialnya') - .2, kt('bayangkan') - .2, kt('karena', 1) - .25];
  const END = kt('tanah', 2) + 4.0;
  const EV = [
    /* 1 hook: sekop menggali, lalu dengung merah */
    ['dig', .2, 1.0, .3], ['dig', 1.5, 1.0, .25], ['dig', 2.8, .9, .25], ['eerie', kt('padahal') - .2, 2.6, .25], ['timpani', kt('tahu') - .1, .9, .2],
    /* 2 berlin: angin di perbatasan, dengung kabel */
    ['wind', B[1] + .1, 3, .2], ['hum', kt('kabel') - .2, 1.6, .25],
    /* 3 rencana: map dicap, garis terowongan */
    ['paper', B[2] + .2, .5, .3], ['stamp', kt('rahasia') + .3, .3, .35], ['pen', kt('gali') - .1, 1.6, .3], ['zap', kt('tepat') + .2, .3, .2],
    /* 4 gudang: radar berputar, garis 450 m */
    ['ping', B[3] + .3, .6, .25], ['zap', kt('panjangnya'), .3, .25], ['whistle', kt('empat') - .1, .8, .15],
    /* 5 tanah: karung & truk malam */
    ['thud', B[4] + .5, .3, .3], ['thud', B[4] + 1.6, .3, .3], ['creak', kt('disembunyikan'), .6, .2],
    /* 6 sadap: denyut sinyal kabel */
    ['click', B[5] + .3, .2, .3], ['static', kt('sadapan') - .1, 1.2, .2], ['beep', kt('mulai') + .1, .3, .2],
    /* 7 rekam: pita & mesin tik */
    ['tape', B[6] + .2, 2.4, .3], ['type', kt('diterjemahkan') - .1, 1.6, .3],
    /* 8 blake: kursi, sorot lampu */
    ['creak', B[7] + .3, .5, .2], ['timpani', kt('george') - .1, .9, .25], ['heartbeat', kt('mata-mata') - .2, 1.6, .25],
    /* 9 diam: map & cap BOCOR */
    ['paper', B[8] + .1, .4, .3], ['stamp', kt('semuanya') + .1, .3, .4],
    /* 10 asli: kotak pita ditumpuk, telepon */
    ['thud', B[9] + .2, .2, .2], ['thud', B[9] + .4, .2, .2], ['thud', B[9] + .6, .2, .2], ['stamp', kt('asli') - .1, .3, .3],
    /* 11 tur: langkah sepatu bot, kilat kamera */
    ['steps', kt('menemukan') - .7, 2.6, .3], ['shutter', kt('wartawan') + .3, .3, .35], ['shutter', kt('untuk', 1) + .1, .3, .35], ['shutter', kt('tur') + .25, .3, .35], ['shutter', kt('tur') + .7, .3, .3],
    /* 12 analogi: ketukan dinding */
    ['creak', kt('mengintip') - .1, .5, .2], ['thud', kt('ternyata') - .1, .3, .2],
    /* 13 penutup */
    ['dig', kt('sekop') - .1, .7, .25], ['timpani', kt('tanah', 2) + .3, 1, .3], ['pop', kt('tanah', 2) + 1.0]];
  const BEDS = [{tunnel: .8, digging: .3}, {wind: .7, city: .2}, {room: .7, clock: .2}, {wind: .6, hum: .15}, {night: .7, wind: .25}, {tunnel: .7, hum: .3},
    {room: .6, typing: .3, hum: .15}, {room: .7, clock: .2}, {room: .7, clock: .15}, {room: .7, clock: .15}, {tunnel: .7, crowd: .25}, {room: .6, clock: .2}, {room: .7, clock: .15}];
  return {END, B, EV, BEDS}; };
