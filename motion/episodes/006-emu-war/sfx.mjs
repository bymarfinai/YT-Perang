// Resep SFX 006 Emu War — efek di jeda VO, suasana per adegan (synth seri engine/sfx.js, tanpa kredit ElevenLabs).
export default kt => {
  const B = [0, kt('tahun') - .2, kt('sekitar') - .2, kt('pemerintah') - .2, kt('pertempuran') - .2, kt('pertempuran', 1) - .2, kt('mereka', 1) - .2, kt('untungnya') - .2,
    kt('sialnya') - .2, kt('meredith', 1) - .2, kt('bayangkan') - .2, kt('desember') - .2, kt('laporan') - .2, kt('karena') - .25];
  const END = kt('berperang') + 4.0, tK = kt('kabur'), tM = kt('macet');
  const tembak = (a, b, k = .45) => { const o = []; for (let t = a; t < b; t += .62) o.push(['gun', t, .5, k]); return o; };
  const EV = [
    /* 1 hook: derap kawanan emu di gandum */
    ['steps', 0, 3.3, .45], ['rumble', .1, 3.2, .3], ['wind', 0, 3.4, .25],
    /* 2 meja */
    ['paper', B[1] + .15, .5, .5], ['pen', kt('australia', 1), .5, .35],
    /* 3 serbu: ladang, petani marah */
    ['steps', B[2], 3.6, .3], ['growl', kt('petani') - .3, .5, .2],
    /* 4 kirim: truk, senapan dikokang, peti amunisi */
    ['rumble', B[3], 1.2, .25], ['click', kt('mayor') - .1, .3], ['clang', kt('lewis'), .4, .3], ['crank', kt('lewis') + .4, .4, .3], ['thud', kt('peluru') + .1, .4, .4],
    /* 5 tempur1: tembakan jauh, emu kabur */
    ...tembak(kt('emu', 1) - .2, tK + .6, .4), ['steps', tK, 1.6, .4],
    /* 6 tempur2: tembakan dekat lalu macet */
    ...tembak(kt('dekat') + .1, tM - .05, .5), ['click', tM + .05, .3], ['click', tM + .3, .25], ['clang', tM + .55, .3, .3],
    /* 7 truk: mesin, jalan bergelombang, tembakan */
    ['rumble', B[6], 5.2, .35], ['thud', kt('bergelombang'), .4, .35], ['thud', kt('bergelombang') + .5, .4, .3], ...tembak(kt('menembak'), kt('bergelombang') + .8, .35), ['steps', kt('emu', 2) - .2, 1.4, .35],
    /* 8 aman: tawa lega */
    ['crowd', kt('terluka'), .9, .2],
    /* 9 menang: selongsong berdenting */
    ['scrape', B[8] + .1, 1.2, .3], ['pop', kt('ribuan'), .3, .2], ['steps', kt('emu', 3) - .1, 1.6, .25],
    /* 10 puji */
    ['timpani', kt('kalau') - .1, 1, .45], ['steps', kt('selincah') - .9, 2.5, .3],
    /* 11 analogi: ayam + sirene mainan */
    ['squawk', kt('ayam') + .1, .5, .35], ['siren', kt('pakai'), 1.6, .25], ['squawk', kt('pemadam') + .2, .5, .4], ['squawk', kt('kebakaran') + .3, .4, .35],
    /* 12 tarik: truk menjauh */
    ['rumble', B[11] + .1, 3.6, .3], ['wind', B[11], 3.8, .3],
    /* 13 laporan: kertas + stempel */
    ['paper', B[12] + .2, .6, .5], ['stamp', kt('ekor') + .05, 1],
    /* 14 penutup */
    ['paper', B[13] + .2, .5, .35], ['ping', kt('berperang') + .4, .5], ['pop', kt('berperang') + 1.0]];
  const BEDS = [{wind: .6, birds: .3}, {room: .7, clock: .15}, {wind: .55, birds: .35}, {wind: .5, birds: .3}, {wind: .55}, {wind: .5}, {wind: .6, engine: .3},
    {wind: .5, birds: .3}, {wind: .55}, {wind: .5, birds: .3}, {room: .7}, {wind: .65}, {room: .7, clock: .15}, {room: .7, clock: .15}];
  return {END, B, EV, BEDS}; };
