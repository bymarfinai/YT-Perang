/* ============ [uji] STOK ASET PERANG BERTEKSTUR — tools/forma/stok-perang.mjs ============
   GLB_UJI="tank-sedang-44 tank-sedang-44-dalam ambulans-lapangan …" UJI_JS=motion/pustaka/uji-perang.js motion/tools/uji-aset.sh 002-ghost-army forma
   Yang diuji: tekstur di efek layar seri, menara berputar, interior tersambung (isi), tampilan potong (formaBuka), kaca bening, lampu senja/malam. */
{ const lama = SCENE.muat; SCENE.muat = () => Promise.all([lama(), formaSiap()]); }
const PR_OPSI = {
  'tank-sedang-44': {halus: 14, poros: {menara: [0, 2, .3], laras: [0, 2.36, 1.16], bukam: [0, 2, .3]}, anak: {laras: 'menara', bukam: 'menara', palkak: 'menara', palkap: 'menara'}, isi: 'tank-sedang-44-dalam', buka: ['bukaa', 'bukam', 'palkas', 'palkad', 'palkap']},
  'ambulans-lapangan': {halus: 14, poros: {pintul: [-.86, 1.5, -2.36], pintur: [.86, 1.5, -2.36]}, isi: 'ambulans-lapangan-dalam', buka: ['bukaa', 'bukab']},
  'truk-militer-kanvas': {halus: 14, poros: {bak: [0, 1.2, -3.32], pintul: [-1, 1.5, 1.215]}, isi: 'truk-militer-kanvas-dalam', buka: ['bukaa', 'bukab', 'bukac', 'pintul']},
  'gardu-ronda': {isi: 'gardu-ronda-dalam', buka: ['bukaa'], lampu: 1.4}, 'rumah-hancur-eropa': {isi: 'rumah-hancur-eropa-dalam', buka: ['bukaa', 'bukab']},
  'tenda-komando': {isi: 'tenda-komando-dalam', buka: ['bukaa'], lampu: 1.2}, 'api-unggun-kamp': {lampu: 2}};
const PR = {}; for (const [k, o] of Object.entries(PR_OPSI)) PR[k] = formaAktor(k, Object.assign({induk: STUDIO, kotor: .9, halus: 35, benih: 45}, o));
const PR_SEMUA = Object.values(PR);
const PU = (ket, k, kam, lihat, o = {}) => ({ket, set: 'studio', pal: o.pal || 'pagi', tampil: [PR[k]], semua: PR_SEMUA, kam, lihat, fov: o.fov || 40, bay: [lihat[0], 0, lihat[2], o.bayR || 7, o.bayJ || 40],
  siap: () => { const g = PR[k], p = g.userData.parts || {}; g.rotation.y = o.ry ?? Math.PI; formaBuka(g, PR_OPSI[k].buka || [], !!o.buka); if (p.menara) p.menara.rotation.y = o.menara || 0; if (p.laras) p.laras.rotation.x = -(o.laras || 0); }});
ujiPasang([
  PU('Tank sedang — cat, karat, lumpur; menara berputar 25°', 'tank-sedang-44', [-6.2, 2.6, -7.2], [0, 1.4, 0], {menara: .45, laras: .15}),
  PU('Tank — rantai dan roda dari dekat', 'tank-sedang-44', [-3.6, .9, -4.2], [-1, .8, -1.2], {fov: 44}),
  PU('Tank — kulit dibuka, isinya kelihatan', 'tank-sedang-44', [-4.6, 4.6, -4.2], [0, 1.4, 0], {buka: 1}),
  PU('Ambulans — kaca bening', 'ambulans-lapangan', [-4.8, 2.2, -5.6], [0, 1.3, 0]),
  PU('Ambulans — dinding dibuka', 'ambulans-lapangan', [-4.8, 3.6, 3.8], [0, 1.2, .4], {buka: 1}),
  PU('Truk kanvas, senja', 'truk-militer-kanvas', [-6, 2.2, -6.8], [0, 1.5, 0], {pal: 'senja'}),
  PU('Gardu ronda, senja — lampu menyala', 'gardu-ronda', [-3.2, 2.0, -4.4], [0, 1.5, 0], {pal: 'senja'}),
  PU('Rumah hancur', 'rumah-hancur-eropa', [-9, 4.2, -11], [0, 2.6, 0], {bayR: 10}),
  PU('Rumah hancur — dibuka', 'rumah-hancur-eropa', [-7, 6.4, -7.6], [0, 1.8, 0], {buka: 1, bayR: 10}),
  PU('Tenda komando — atap dibuka', 'tenda-komando', [-5, 4.6, -5.6], [0, .9, 0], {buka: 1}),
  PU('Api unggun, senja', 'api-unggun-kamp', [-2.6, 1.6, -3.0], [0, .45, 0], {pal: 'senja', bayR: 4, bayJ: 14})
]);
