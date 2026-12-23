// Resep SFX 023 Project Stargate — efek di jeda VO, suasana per adegan (synth seri engine/sfx.js, tanpa kredit ElevenLabs).
export default kt => {
  const B = [0, kt('tahun', 1) - .2, kt('konsepnya') - .2, kt('menggambar') - .3, kt('para', 1) - .2, kt('markasnya') - .2,
    kt('untungnya') - .2, kt('sialnya') - .2, kt('program', 1) - .2, kt('bayangkan') - .2, kt('karena') - .25];
  const END = kt('ketinggalan', 1) + 4.0;
  const TB = kt('atapnya') - .4, tetes = [];
  for (let s = TB + .3; s < B[6] - .3; s += .7) tetes.push(['click', s, .12, .14]);
  const EV = [
    /* 1 hook: dengung aneh, jendela pikiran terbuka */
    ['eerie', .2, 2.6, .25], ['zap', kt('paranormal') - .1, .3, .15], ['timpani', kt('soviet') - .1, .9, .2],
    /* 2 kabar: laporan, map dicap */
    ['paper', B[1] + .2, .5, .3], ['paper', kt('maka') - .1, .4, .3], ['stamp', kt('rahasia') + .2, .3, .35],
    /* 3 konsep: amplop, dengung pikiran */
    ['eerie', kt('remote') - .1, 2.2, .2], ['paper', kt('amplop') - .1, .4, .3], ['whistle', kt('jauh') - .1, .8, .12],
    /* 4 gambar: pensil menggores */
    ['pen', kt('menggambar') + .1, 2.2, .3], ['pen', kt('bangunan') - .1, 1.4, .25],
    /* 5 misi: kartu target, ping sonar kapal selam */
    ['paper', B[4] + .2, .4, .3], ['paper', kt('sandera') - .1, .3, .25], ['ping', kt('selam', 1) - .1, .7, .25],
    /* 6 markas: hujan, guntur, tetes bocor ke ember */
    ['rumble', B[5] + .2, 2.0, .25], ['creak', kt('barak') - .1, .6, .2], ...tetes,
    /* 7 untung: sketsa vs foto */
    ['paper', B[6] + .2, .4, .3], ['beep', kt('mirip') + .1, .3, .15],
    /* 8 eval: tumpukan laporan, cap TIDAK BERGUNA */
    ['paper', B[7] + .3, .5, .3], ['type', kt('dievaluasi') - .1, 1.2, .25], ['stamp', kt('tidak') - .1, .3, .45],
    /* 9 dolar: uang ditumpuk, map ditutup */
    ['thud', kt('juta') - .2, .2, .2], ['thud', kt('juta'), .2, .2], ['thud', kt('juta') + .2, .2, .2], ['stamp', kt('ditutup') + .1, .3, .35],
    /* 10 analogi: kunci motor, kalender berputar */
    ['click', kt('kunci') - .1, .2, .3], ['tick', kt('dua', 2) - .1, 1.8, .25], ['creak', kt('belum') - .1, .5, .15],
    /* 11 penutup */
    ['eerie', kt('senjata') - .2, 2.0, .2], ['timpani', kt('ketinggalan', 1) + .3, 1, .3], ['pop', kt('ketinggalan', 1) + 1.0]];
  const BEDS = [{room: .6, hum: .25}, {room: .7, clock: .2}, {room: .6, hum: .2}, {room: .6, clock: .2}, {room: .7, radio: .12},
    {rain: .8, storm: .25}, {room: .6, rain: .25}, {room: .7, typing: .2}, {room: .7, clock: .15}, {room: .6, clock: .25}, {room: .7, hum: .15}];
  return {END, B, EV, BEDS}; };
