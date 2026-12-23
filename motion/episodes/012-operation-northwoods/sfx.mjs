// Resep SFX 012 Operation Northwoods — efek di jeda VO, suasana per adegan (synth seri engine/sfx.js, tanpa kredit ElevenLabs). Tanpa bunyi ledakan/teror.
export default kt => {
  const B = [0, kt('tahun') - .2, kt('sebagian') - .2, kt('tapi') - .2, kt('maka') - .2, kt('isinya') - .2, kt('mulai') - .2, kt('maret') - .2,
    kt('untungnya') - .2, kt('sialnya') - .2, kt('tersimpan') - .2, kt('beberapa') - .2, kt('bayangkan') - .2, kt('tahun', 2) - .2, kt('karena') - .25];
  const END = kt('resmi') + 4.0;
  const EV = [
    /* 1 hook: ruang perang, dengung lampu, map */
    ['hum', .1, 4, .15], ['eerie', .3, 3.6, .18], ['paper', 1.3, .5, .3],
    /* 2 kuba (meja): peta digeser */
    ['scrape', B[1] + .1, .8, .25], ['pen', kt('soviet') - .1, .9, .25],
    /* 3 serbu: gebrak meja */
    ['thud', kt('menyerbu') - .05, .35, .5], ['crowd', B[2] + .1, 2.6, .1],
    /* 4 alasan */
    ['heartbeat', kt('alasan') - .1, 1, .2],
    /* 5 susun: mesin tik */
    ['type', kt('menyusun') - .1, 2.6, .4], ['click', kt('rahasia') - .05, .3, .35], ['timpani', kt('northwoods') - .1, 1, .35],
    /* 6 daftar (meja): stabilo */
    ['pen', kt('isinya') + .2, .6, .3], ['pen', kt('daftar') + .1, .6, .3], ['pen', kt('ide') + .1, .6, .3],
    /* 7 ide (meja): bidak diletakkan */
    ['click', kt('pangkalan') - .05, .3, .4], ['click', kt('kapal') - .05, .3, .4], ['click', kt('kota') - .05, .3, .4], ['pen', kt('disalahkan') - .2, .7, .3],
    /* 8 serah: map diserahkan */
    ['steps', B[7] + .1, 1.4, .25], ['paper', kt('diserahkan') + .2, .5, .4], ['tick', B[7], 4.5, .12],
    /* 9 tolak: map didorong balik */
    ['scrape', kt('menolaknya') + .1, .7, .35],
    /* 10 sial (meja): stempel + pena */
    ['stamp', kt('nyata') + .02, .9], ['pen', kt('ditandatangani'), 1.1, .3],
    /* 11 arsip: dengung lampu panjang, langkah */
    ['hum', B[10], 2.2, .2], ['steps', B[10] + .2, 1.6, .18],
    /* 12 pindah: langkah keluar, pintu */
    ['steps', B[11] + .3, 2.8, .3], ['creak', kt('jabatan') + .1, .6, .3],
    /* 13 analogi (meja): pena tanda tangan */
    ['paper', B[12] + .1, .5, .3], ['pen', kt('tanda') - .1, 1.1, .35],
    /* 14 buka: kardus dibuka, kamera pers */
    ['scrape', kt('dibuka') - .2, .6, .35], ['shutter', kt('publik') - .1, .3, .4], ['shutter', kt('publik') + .3, .3, .35],
    /* 15 penutup */
    ['paper', B[14] + .2, .5, .3], ['eerie', kt('liar') + .1, 1.2, .15], ['ping', kt('resmi') + .4, .5], ['pop', kt('resmi') + 1.0]];
  const BEDS = [{room: .7, hum: .2}, {room: .7, clock: .15}, {room: .6, hum: .2}, {room: .6, hum: .2}, {room: .6, typing: .3}, {room: .7, clock: .15}, {room: .7, clock: .15},
    {room: .7, clock: .2}, {room: .7, clock: .2}, {room: .7, clock: .15}, {room: .5, hum: .3}, {room: .6, hum: .2}, {room: .7, clock: .15}, {room: .5, hum: .3}, {room: .7, clock: .15}];
  return {END, B, EV, BEDS}; };
