// Resep SFX 020 Dazzle — efek di jeda VO, suasana per adegan (synth seri engine/sfx.js, tanpa kredit ElevenLabs).
export default kt => {
  const B = [0, kt('tahun') - .2, kt('=di') - .2, kt('laut') - .2, kt('lalu') - .2, kt('lambung') - .2, kt('dari') - .2, kt('padahal') - .2,
    kt('salah', 1) - .2, kt('untungnya') - .2, kt('sialnya') - .2, kt('bayangkan') - .2, kt('karena') - .25];
  const END = kt('membingungkan') + 4.0;
  const EV = [
    /* 1 hook: kapal membelah ombak */
    ['horn', .3, 1.4, .25], ['splash', kt('belang-belang') + .2, .8, .2],
    /* 2 buru: periskop naik, ping sonar */
    ['crank', B[1] + .3, 1.4, .25], ['ping', kt('selam') + .1, .6, .2], ['ping', kt('inggris') + .4, .6, .2],
    /* 3 delapan: kapal tenggelam di peta */
    ['pop', kt('hampir') - .2, .2, .25], ['pop', kt('delapan') + .1, .2, .25], ['boom', kt('tenggelam') + .1, 1.2, .3], ['stamp', kt('sehari') + .3, .3, .3],
    /* 4 terbuka: angin & camar */
    ['gull', B[3] + .3, 1.2, .2], ['wind', kt('bersembunyi'), 1.2, .2],
    /* 5 studio: kuas & kertas */
    ['scrape', kt('pelukis') + .1, .6, .2], ['paper', kt('ide') + .2, .4, .25], ['pop', kt('bingung') + .1, .3, .3],
    /* 6 cat: sapuan kuas, kartu pola */
    ['scrape', kt('dicat', 1) + .1, 1.2, .25], ['paper', kt('garis') + .1, .3, .25], ['paper', kt('kotak') + .1, .3, .25], ['paper', kt('lengkungan') + .2, .3, .25],
    /* 7 periskop: air beriak, periskop naik */
    ['bubbles', B[6] + .1, 1.0, .25], ['crank', kt('periskop') + .3, .8, .2], ['click', kt('haluan') - .1, .2, .3],
    /* 8 bidik: pena di kertas, torpedo meluncur */
    ['pen', kt('dibidik') + .1, .6, .25], ['tick', kt('posisi'), 1.2, .2], ['torpedo', kt('depan') - .1, 1.2, .3],
    /* 9 lewat */
    ['torpedo', B[8] + .1, 1.6, .3], ['whistle', kt('lewat') + .1, .6, .2],
    /* 10 armada: klakson kapal, cap disetujui */
    ['stamp', kt('disetujui') + .3, .3, .35], ['horn', kt('dazzle') + .3, 1.2, .25], ['horn', kt('meniru') + .3, 1.0, .2],
    /* 11 debat: map dibuka, cap */
    ['paper', B[10] + .2, .5, .3], ['stamp', kt('berdebat') + .3, .3, .35], ['pop', kt('efeknya') + .2, .2, .25],
    /* 12 zebra */
    ['growl', kt('singa') + .2, 1.0, .25], ['pop', kt('ekor') + .3, .2, .25],
    /* 13 penutup */
    ['timpani', kt('membingungkan') + .3, 1, .3], ['pop', kt('membingungkan') + 1.0]];
  const BEDS = [{sea: .7, wind: .2}, {sea: .7, wind: .3}, {room: .7, clock: .2}, {sea: .6, wind: .4, gulls: .2}, {room: .7, clock: .2}, {room: .7, clock: .15},
    {sea: .7, wind: .2}, {room: .7, clock: .2}, {sea: .7, wind: .3}, {sea: .6, gulls: .2, wind: .2}, {room: .7, clock: .15}, {room: .7, clock: .15}, {room: .7, clock: .15}];
  return {END, B, EV, BEDS}; };
