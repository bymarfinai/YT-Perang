// Resep SFX 002 Ghost Army — efek di jeda VO, suasana per adegan (synth seri engine/sfx.js).
export default kt => {
  const B = [0, kt('tahun') - .2, kt('senjata') - .25, kt('lalu') - .25, kt('untungnya') - .25, kt('solusinya') - .25, kt('bayangkan') - .25, kt('dalam') - .25, kt('ironisnya') - .25, kt('tahun', 3) - .25, kt('karena') - .25];
  const END = kt('imajinasi') + 3.4, tp = kt('pompa') - .35, tq = kt('imajinasi') + .5;
  const EV = [
    ['wind', .3, 3, .3], ['creak', kt('ton') + .3, .8], ['thud', kt('mengangkatnya') + .45, .35],
    ['paper', B[1] + .1, .5, .5], ['stamp', kt('1944') + .55, .6], ['stamp', kt('rahasia') + .55, .7], ['tick', kt('seribu') - .1, 6, .35], ['eerie', kt('ghost') - .4, 2.2, .45],
    /* pompa: tiap dekoi mendesis saat kebagian giliran (potongan kamera per objek), lalu semuanya penuh */
    ['steam', kt('tank', 1), .5, .35], ['steam', kt('meriam'), .45, .3], ['steam', kt('pesawat'), .45, .3],
    ['crank', kt('tinggal') - .4, 4, .35], ['steam', kt('dipompa') + .1, 1.0, .55], ['thud', kt('jadi') + .15, .4],
    ['click', B[3] + .1, .5], ['radio', kt('suara', 1) + .2, .6, .3], ['rumble', kt('suara', 2) + .1, 3.2, .4], ['steps', kt('pasukan') + .2, 6, .4, .5], ['wind', kt('terdengar'), 3, .4],
    ['jet', kt('asli') - .1, 1.6, .35], ['shutter', kt('foto') - .2, .7],
    ['dig', kt('buldoser') + .3, 3, .35], ['scrape', kt('lewat'), 1.4], ['crank', kt('palsu') - .6, 5, .3],   /* rantai buldoser saat kamera turun ke tanah */
    ['scrape', kt('panggung') - .1, .9], ['crowd', kt('penontonnya'), 1.8, .3],
    ['tick', kt('menyamar') - .1, 10, .35], ['steps', kt('divisi'), 8, .3, .45],
    ['eerie', B[8] + .1, 2.5, .3], ['paper', kt('dibuka') - .1, .7, .6], ['stamp', kt('1996') - .05, .8],
    ['ping', B[9] + .4, .5], ['ping', kt('kongres') + .6, .35], ['cheer', kt('kongres') + .3, 1.2, .25],
    ...[0, 1, 2, 3].map(i => ['steam', tp + i * (tq - tp) / 4 + .1, .35, .25]), ['thud', kt('imajinasi') + .6, .3], ['boom', kt('imajinasi') + 1.3, .3, 1]];
  const BEDS = [{wind: .45, birds: .45}, {room: .7, clock: .15}, {wind: .35, birds: .5}, {night: .6, wind: .3}, {wind: .45, birds: .3}, {engine: .55, wind: .3}, {room: .6}, {room: .7}, {room: .6, clock: .3}, {room: .6}, {room: .7}];
  return {END, B, EV, BEDS}; };
