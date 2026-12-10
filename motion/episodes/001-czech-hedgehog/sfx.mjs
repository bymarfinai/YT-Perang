// Resep SFX 001 Czech Hedgehog — efek di jeda VO, suasana per adegan (synth seri engine/sfx.js).
export default kt => {
  const B = [0, kt('cekoslowakia') - .2, kt('negara') - .2, kt('=dan') - .25, kt('dia') - .2, kt('lalu', 2) - .2, kt('sialnya') - .2, kt('bayangkan') - .2, kt('terangkat') - .4, kt('ironisnya') - .2, kt('tapi', 1) - .2, kt('karena') - .25];
  const END = kt('bergerak') + 3.4, P = kt('pantai') - .2, K = kt('sampai') - .15;
  const EV = [
    ['wind', .2, 4, .5], ['creak', 1.2, 1.0], ['clang', kt('tanah') + .4, 260, .35],
    ['paper', B[1] + .1, .6, .5], ['stamp', kt('1935') + .5, .5],
    ['rumble', B[2], 3, .3], ['stamp', kt('tank') + .3, .6],
    ['clang', kt('satu', 0) + .05, 520, .55], ['clang', kt('satu', 1) + .05, 610, .5], ['clang', kt('satu', 2) + .05, 470, .5], ['scrape', kt('silangkan') - .1, 1.0],
    ['zap', kt('selesai') - .05, .55], ['static', kt('selesai'), .5], ['steam', kt('selesai') + .35, .6, .35],
    ['rumble', B[5], 3.5, .6], ['scrape', kt('mendorongnya') + .6, 1.2], ['crank', kt('mendorongnya') + .5, 4, .35],
    ['scrape', kt('bergeser', 0) + .3, .8], ['clang', kt('perut') + .55, 300, .6], ['creak', kt('perut') + .6, 1.0],
    ['thud', kt('nyangkut') + .3, .35], ['hum', kt('rodanya') - .1, 1.4, .4],
    ['creak', kt('terangkat') + .3, 1.2], ['crank', kt('rantainya'), 6, .4], ['boom', kt('empuk') + .45, .5, 1],
    /* München di meja: Opa masuk, gunting menyusuri garis (tiap katupan = satu gunting), potongan peta bergeser, Opa keluar */
    ['steps', B[9] + .15, 4, .42, .5, 1], ['stamp', kt('1938') + .6, .6],
    ...Array.from({length: Math.floor((kt('diserahkan') - .15 - kt('perjanjian') + .1) * 8.5 / Math.PI)}, (_, k) => kt('perjanjian') - .1 + (k + 1) * Math.PI / 8.5).flatMap(t => [['click', t, 1], ['paper', t, .14, .45]]),
    ['paper', kt('diserahkan'), 1.1, .75], ['scrape', kt('diserahkan') + .05, .8], ['steps', kt('tembakan') - .7, 4, .42, .5, 1], ['eerie', kt('tanpa') - .4, 2.5, .3],
    ['wind', B[10], 2, .4], ['waves', P, 3, .5], ['gull', kt('normandia') + .4, .4], ['siren', kt('2022') + .3, 2.5, .2],
    ['clang', kt('bebas') + .25, 900, .2], ['boom', kt('bergerak') + .75, .35, 1]];
  const BEDS = (t, s) => s === 10 ? (t < P ? {wind: .7} : t < K ? {sea: .8, gulls: .3, wind: .3} : {city: .6, wind: .25}) :
    [{wind: .5, birds: .15}, {room: .7, clock: .2}, {wind: .6, birds: .25}, {room: .7}, {room: .6, hum: .25}, {wind: .45, engine: .5}, {wind: .4, engine: .55}, {room: .7}, {engine: .5, wind: .4}, {room: .7, clock: .2}, {}, {room: .7}][s];
  return {END, B, EV, BEDS}; };
