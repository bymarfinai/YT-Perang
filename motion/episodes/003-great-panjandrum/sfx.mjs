// Resep SFX 003 The Great Panjandrum — efek di jeda VO, suasana per adegan (synth seri engine/sfx.js, tanpa kredit ElevenLabs).
export default kt => {
  const B = [0, kt('tahun') - .2, kt('inggris', 1) - .2, kt('jawabannya') - .2, kt('namanya') - .2, kt('uji') - .2,
    kt('roket', 1) - .2, kt('roket', 3) - .2, kt('bayangkan') - .2, kt('januari') - .2, kt('proyeknya') - .2, kt('karena') - .25];
  const END = kt('sendiri', 1) + 3.2, tN = kt('dinyalakan'), tM = kt('mati'), tP = kt('putus'), tL = kt('lepas'), tH = kt('hancur');
  const EV = [
    /* 1 hook: roket menderu, roda berguling, turis menjerit */
    ['jet', .1, 2.4, .45], ['jet', 2.3, 2.4, .45], ['jet', 4.5, 3.0, .4], ['rumble', .2, 7, .45], ['crowd', 4.9, 2.4, .55], ['whoosh', 4.7],
    /* 2 meja 1943 */
    ['paper', B[1] + .15, .5, .5], ['ping', kt('1943') + .35, .4],
    /* 3 tembok: beton berat, label */
    ['thud', kt('beton') + .2, .7], ['click', kt('setinggi') + .1, .5], ['click', kt('setebal') + .1, .5],
    /* 4 rancangan: baja, drum, roket menyala */
    ['clang', kt('roda') + .2, 300, .45], ['click', kt('masing-masing') + .1, .5], ['thud', kt('drum') + .15, .5], ['click', kt('drum') + .1, .4], ['creak', kt('peledak'), .7],
    ['whoosh', kt('roket') - .1], ['steam', kt('roket') + .05, 1.0, .7], ['jet', kt('roket') + .2, .9, .35],
    /* 5 nama: pukulan judul, api menyala di latar */
    ['timpani', kt('the') - .05], ['steam', B[4] + .1, 2.2, .35],
    /* 6 Westward Ho!: pantai wisata ramai */
    ['gull', B[5] + .6, .6], ['gull', kt('westward') + .2, .5], ['gull', kt('turis') + .4, .6],
    /* 7 nyala: sulut, melaju, satu sisi padam, berbelok, turis bubar */
    ['click', tN - .15, .6], ['steam', tN, 1.2, .8], ['jet', tN + .2, 2.2, .6], ['jet', tN + 2.2, 2.4, .6], ['jet', tN + 4.4, 3.0, .45], ['rumble', tN + .6, 7, .55],
    ['pop', tM - .3], ['steam', tM - .2, .9, .5], ['screech', kt('berbelok') - .3, .6, .4], ['crowd', kt('berbelok'), 2.2, .6],
    /* 8 kabel: dikerek, melaju, putus, melecut, orang tiarap */
    ['crank', kt('kabel') - .1, 6, .45], ['steam', kt('diikat') - .1, 1, .6], ['jet', kt('diikat') + .2, 2.4, .55], ['jet', tP + .5, 2.6, .5], ['rumble', kt('diikat') + .4, 4, .5],
    ['clang', tP - .02, 900, .6], ['zap', tP + .02, .35], ['whoosh', tP + .3], ['whoosh', tP + .75], ['whoosh', tP + 1.15], ['crowd', tP + .6, 1.8, .5],
    /* 9 meja: mobil remot, remot dilempar, nyemplung */
    ['drill', B[8] + .2, 2.6, .22], ['whoosh', kt('lempar') - .05], ['splash', kt('laut') + .3, .45],
    /* 10 demo 1944: dingin, roket lepas, kamera, tiarap, hancur */
    ['wind', B[9] + .1, 3, .4], ['click', kt('demo') + .3, .4], ['steam', tL - 1.1, 1.2, .7], ['jet', tL - .8, 2.6, .6], ['rumble', tL - .5, 5.4, .6],
    ['pop', tL + .05], ['whistle', tL + .1, 1.6, .5], ['whistle', tL + .45, 1.3, .4], ['pop', tL + .5], ['whistle', tL + .9, 1.8, .45], ['jet', tL + 1.8, 2.6, .55],
    ['shutter', kt('kamera') - .4, .6], ['crowd', kt('jenderal') - .1, 1.6, .55], ['thud', kt('tiarap') + .2, .45], ['thud', kt('tiarap') + .45, .35],
    ['boom', tH + .02, 1.2], ['crash', tH + .1, .8], ['thud', tH + .9, .5], ['thud', tH + 1.3, .4], ['clang', tH + 1.1, 200, .35], ['thud', tH + 1.7, .35],
    /* 11 dibatalkan */
    ['paper', B[10] + .15, .6, .6], ['stamp', kt('dibatalkan') + .05, 1],
    /* 12 penutup: Panjandrum mini menyala lalu berbalik ke Opa, kedip */
    ['steam', B[11] + .25, 1.4, .25], ['jet', B[11] + .5, 1.8, .15], ['whoosh', kt('kadang') - .1], ['steam', kt('kadang'), 1.4, .25], ['ping', kt('sendiri', 1) + .35, .5], ['pop', kt('sendiri', 1) + .95]];
  const BEDS = [{sea: .55, gulls: .3, fire: .35, wind: .2}, {room: .7, clock: .15}, {wind: .55, sea: .35}, {sea: .35, wind: .2, birds: .25}, {sea: .3, fire: .4},
    {sea: .55, gulls: .45, crowd: .3}, {sea: .5, gulls: .25, crowd: .25, fire: .3}, {sea: .5, gulls: .2, fire: .3}, {room: .65}, {wind: .6, sea: .45},
    {room: .7}, {room: .7, clock: .15}];
  return {END, B, EV, BEDS}; };
