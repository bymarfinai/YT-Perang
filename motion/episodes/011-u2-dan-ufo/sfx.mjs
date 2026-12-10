// Resep SFX 011 U-2 dan UFO — efek di jeda VO, suasana per adegan (synth seri engine/sfx.js, tanpa kredit ElevenLabs).
export default kt => {
  const B = [0, kt('tahun', 1) - .2, kt('tingginya') - .2, kt('jadi') - .2, kt('dari', 1) - .2, kt('pilot') - .2, kt('warga') - .2, kt('laporan', 1) - .2,
    kt('untungnya') - .2, kt('sialnya') - .2, kt('maka') - .2, kt('bayangkan') - .2, kt('rahasia', 1) - .2, kt('lebih', 1) - .2, kt('karena') - .25];
  const END = kt('negara') + 4.0, T_ROL = B[1] + .6, T_LO = T_ROL + 3;
  const EV = [
    /* 1 hook: jangkrik senja, dengung misterius, jet tipis di atas */
    ['eerie', .2, 3.8, .22], ['hum', 1.2, 3, .12], ['jet', kt('ternyata') - .2, 2.4, .3],
    /* 2 terbang: mesin jet bergulir, roda pogo jatuh */
    ['jet', T_ROL - .3, 5, .45], ['clang', T_LO + .15, .4, .35], ['thud', T_LO + .5, .3, .3], ['clang', T_LO + .8, .3, .2],
    /* 3 tinggi (meja): penggaris berderit naik */
    ['scrape', kt('delapan') - .1, .9, .25], ['click', kt('kilometer') + .1, .3, .3], ['scrape', kt('sembilan') - .1, .9, .25], ['click', kt('kilometer', 1) + .1, .3, .3],
    /* 4 senja: angin tipis ketinggian, kilau */
    ['wind', B[3], 7, .25], ['ping', kt('memantulkan') + .1, .6, .3],
    /* 5 bawah: kilau melayang */
    ['eerie', B[4] + .1, 3.6, .2], ['ping', kt('bersinar') + .1, .6, .25],
    /* 6 pilot: kabin, radio */
    ['hum', B[5], 1.8, .3], ['radio', kt('melapor') - .1, .8, .3], ['static', kt('melapor') + .4, .4, .2],
    /* 7 warga: telepon engkol */
    ['crank', B[6] + .05, .5, .35], ['beep', kt('melapor', 1) + .1, .4, .2],
    /* 8 laporan (meja): kertas bertumpuk */
    ['paper', B[7] + .1, .5, .4], ['paper', kt('ufo', 2) + .1, .4, .35], ['paper', kt('melonjak') + .1, .5, .4],
    /* 9 untung (meja): pena, benang ditarik */
    ['pen', kt('mencocokkan'), 1.4, .3], ['click', kt('jadwal') + .1, .3, .3], ['ping', kt('u-2', 3) + .2, .5, .3],
    /* 10 sial: stempel RAHASIA */
    ['stamp', kt('boleh') + .02, .9], ['heartbeat', kt('bilang'), 1, .2],
    /* 11 resmi: ruang pers, kilat kamera */
    ['crowd', B[10], 4.6, .12], ['shutter', kt('resminya') + .1, .3, .4], ['shutter', kt('kristal') + .3, .3, .4], ['shutter', kt('inversi') + .4, .3, .4], ['shutter', kt('fenomena') + .3, .3, .4],
    /* 12 analogi (meja): langkah di loteng, kardus */
    ['steps', kt('loteng') - .1, .8, .3], ['creak', kt('padahal') - .1, .5, .3], ['thud', kt('kardus') + .1, .3, .35],
    /* 13 cia (meja): map, stempel DIAKUI */
    ['paper', B[12] + .2, .5, .35], ['stamp', kt('diakui') + .02, .9], ['type', kt('1997') + .2, 1.4, .25],
    /* 14 separuh: U-2 di senja */
    ['wind', B[13], 6, .25], ['timpani', kt('pengintai') + .1, 1, .35],
    /* 15 penutup */
    ['paper', B[14] + .2, .5, .3], ['eerie', kt('alien') + .1, 1.2, .15], ['ping', kt('negara') + .4, .5], ['pop', kt('negara') + 1.0]];
  const BEDS = [{wind: .3, night: .4}, {wind: .5, engine: .2}, {room: .7, clock: .15}, {wind: .4}, {night: .5, wind: .2}, {engine: .4, hum: .2}, {night: .5}, {room: .7, clock: .15},
    {room: .7, clock: .15}, {room: .7, clock: .15}, {room: .6, crowd: .15}, {room: .7, clock: .15}, {room: .7, clock: .15}, {wind: .4}, {room: .7, clock: .15}];
  return {END, B, EV, BEDS}; };
