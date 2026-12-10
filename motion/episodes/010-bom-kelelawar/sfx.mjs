// Resep SFX 010 Bom Kelelawar — efek di jeda VO, suasana per adegan (synth seri engine/sfx.js, tanpa kredit ElevenLabs).
export default kt => {
  const B = [0, kt('tahun') - .2, kt('idenya') - .2, kt('kelelawar', 2) - .2, kt('anehnya') - .2, kt('kelelawar', 3) - .2, kt('didinginkan') - .2, kt('mei') - .2,
    kt('beberapa') - .2, kt('untungnya') - .2, kt('sialnya') - .2, kt('bayangkan') - .2, kt('proyeknya') - .2, kt('tapi') - .2, kt('karena') - .25];
  const END = kt('berhasil') + 4.0;
  const EV = [
    /* 1 hook: api berderak, kepak kawanan, sirene jauh */
    ['crash', .1, 1.2, .25], ['siren', .6, 3.4, .12], ['scrape', 1.2, 1.4, .15], ['rumble', 2.4, 1.8, .3],
    /* 2 ruang praktik: jam, pena menulis */
    ['tick', B[1] + .1, 2.2, .2], ['pen', kt('menulis') + .05, 1.4, .35], ['paper', kt('putih') + .2, .5, .3],
    /* 3 ide (meja): kepak kelelawar, bom kecil diklik */
    ['scrape', B[2] + .2, .8, .2], ['click', kt('bom') + .05, .3, .35], ['paper', kt('lepaskan') + .1, .4, .3],
    /* 4 atap: kepak mendarat, api kecil menyala */
    ['scrape', B[3] + .3, 1.2, .2], ['pop', kt('terbakar') - .05, .3, .3], ['crash', kt('terbakar') + .2, .8, .2],
    /* 5 setuju: stempel */
    ['paper', B[4] + .1, .4, .35], ['stamp', kt('disetujui') + .02, .9],
    /* 6 gua: angin senja, kawanan keluar */
    ['wind', B[5], 1.9, .4], ['scrape', B[5] + .2, 1.6, .3], ['eerie', B[5] + .3, 1.4, .12],
    /* 7 tabung: desis dingin, logam tabung, baki */
    ['steam', kt('didinginkan') + .05, 1.2, .25], ['creak', kt('dimasukkan') - .1, .6, .3], ['clang', kt('tabung') + .1, .4, .3], ['click', kt('cetakan') + .1, .3, .3], ['click', kt('batu') + .2, .3, .3],
    /* 8 uji: pangkalan, baling-baling */
    ['hum', B[7] + .1, 3.6, .15], ['timpani', kt('carlsbad') + .1, .8, .3],
    /* 9 lepas: kaget, kepak, terbang */
    ['crash', kt('lepas', 1) - .1, .4, .2], ['scrape', kt('lepas', 1), 1.2, .3], ['wind', kt('terbang'), 1.2, .3], ['scrape', kt('tangki') - .2, .6, .2], ['scrape', kt('barak') - .2, .6, .2],
    /* 10 untung: api menyala */
    ['pop', kt('terbukti') - .05, .3, .35], ['rumble', kt('membakar') - .2, 1.6, .35],
    /* 11 sial: pangkalan terbakar, sirene */
    ['boom', B[10] + .3, 1.4, .5], ['siren', kt('yang', 1) - .1, 2.6, .25], ['crash', kt('sendiri', 1) + .1, 1, .3],
    /* 12 analogi (meja): anjing menggonggong, gigit sandal */
    ['dog', kt('anjing') + .1, .5, .35], ['dog', kt('maling') + .1, .5, .3], ['scrape', kt('menggigit') + .05, .5, .3], ['pop', kt('sendiri', 2) + .2, .3, .2],
    /* 13 xray: map, stempel EFEKTIF, kota mini terbakar */
    ['paper', B[12] + .2, .5, .35], ['crash', kt('tes') + .1, .8, .2], ['stamp', kt('efektif') + .02, .9],
    /* 14 batal: stempel DIBATALKAN, map lain didorong */
    ['stamp', kt('dibatalkan') + .02, .9], ['paper', kt('kalah') - .2, .6, .4], ['stamp', kt('atom') + .02, .8], ['timpani', kt('atom') + .3, 1, .35],
    /* 15 penutup */
    ['paper', B[14] + .2, .5, .3], ['ping', kt('berhasil') + .4, .5], ['pop', kt('berhasil') + 1.0]];
  const BEDS = [{fire: .6, wind: .3}, {room: .7, clock: .2}, {room: .7, clock: .15}, {room: .7, clock: .15}, {room: .7, clock: .15}, {wind: .6, birds: .1},
    {room: .6, hum: .25}, {wind: .5, engine: .15}, {wind: .5}, {wind: .4, fire: .4}, {fire: .7, wind: .3}, {room: .7, clock: .15}, {room: .7, clock: .15}, {room: .7, clock: .15}, {room: .7, clock: .15}];
  return {END, B, EV, BEDS}; };
