/* ============ [uji] PERTAHANAN UDARA (ep 024) — tools/forma/kit-artileri.mjs, opsi + sorotNyala di motion/kit/forma.js ============
   Cahaya + efek layar 002 (efek tidak diubah).
   GLB_UJI=motion/pustaka/glb-artileri.txt UJI_JS=motion/pustaka/uji-artileri.js motion/tools/uji-aset.sh 002-ghost-army forma */
{ const lama = SCENE.muat; SCENE.muat = () => Promise.all([lama(), formaSiap()]); }
const fa_ = (k, o = {}) => formaAktor(k, Object.assign({induk: STUDIO, kotor: .5, halus: 30}, ARTILERI_OPSI[k], o));
const AD = { meriam: fa_('meriam-antipesawat', {benih: 241}), sorot: fa_('lampu-sorot', {benih: 242}) };
const SEMUA_AD = Object.values(AD);
const ap = (o, id) => (o.userData.parts || {})[id];
const atur = (el = 0, az = 0, dongak = 0, k = 0, azS = 0) => { const l = ap(AD.meriam, 'laras'), p = ap(AD.meriam, 'putar'), h = ap(AD.sorot, 'kepala'), q = ap(AD.sorot, 'putar');
  if (l) l.rotation.x = -el * DEG; if (p) p.rotation.y = az * DEG; if (h) h.rotation.x = -dongak * DEG; if (q) q.rotation.y = azS * DEG; sorotNyala(AD.sorot, k); };
const AU = (ket, obj, kam, lihat, o = {}) => ({ket, set: 'studio', pal: o.pal || 'pagi', tampil: [obj], semua: SEMUA_AD, kam, lihat, fov: o.fov || 40,
  bay: [lihat[0], 0, lihat[2], o.bayR || 6, 40], siap: t => { atur(...(o.atur || [])); }});
const MA = AD.meriam, LS = AD.sorot;
ujiPasang([
  AU('Meriam antipesawat (024) ¾ depan — dudukan silang 4 kaki, lantai awak, laras 4,4 m', MA, [-5.6, 3.2, -6.4], [0, 1.3, -.8], {atur: [0, 180]}),
  AU('Meriam — laras naik 50°: buaian, pemulih, 2 silinder rem, penyeimbang', MA, [-6.2, 2.6, -4.2], [0, 2.4, -.6], {atur: [50, 180]}),
  AU('Meriam dari belakang — sungsang + tuas, baki isi, 2 kursi + roda tangan, penyetel sumbu', MA, [-3.2, 3.0, -4.6], [0, 1.5, -.2], {atur: [20], fov: 44}),
  AU('Meriam dekat — pipi berlubang, tutup trunnion 6 baut, penerima data, teleskop', MA, [-2.6, 2.3, -1.5], [0, 1.75, .3], {atur: [35, 180], fov: 44, bayR: 4}),
  AU('Meriam berputar 60° + elevasi 45° (senja)', MA, [6.5, 2.2, 5.2], [0, 2.3, 0], {atur: [45, 60], pal: 'senja'}),
  AU('Lampu sorot (024) ¾ depan — drum Ø 1,56 m, kaca berjeruji, garpu, kereta 4 roda', LS, [-3.6, 2.6, -4.6], [0, 1.4, 0], {atur: [0, 0, 0, 0, 180]}),
  AU('Lampu sorot ¾ belakang — kubah + pintu servis, cerobong, batang tarik, kotak alat', LS, [-3.4, 2.8, -4.6], [0, 1.4, 0], {atur: [0, 0, 25, 0], fov: 44}),
  AU('Lampu sorot samping — roda tangan dongak, bantalan, per daun, dongkrak', LS, [-5.2, 1.7, -.4], [0, 1.4, 0], {atur: [0, 0, 40, 0, 180]}),
  AU('Senja, lensa PADAM (blackout)', LS, [3.4, 1.9, 5.2], [0, 2.4, 0], {atur: [0, 0, 55, 0], pal: 'senja'}),
  AU('Senja, lensa MENYALA + berkas cahaya, dongak 55°', LS, [3.4, 1.9, 5.2], [0, 2.4, 0], {atur: [0, 0, 55, 1], pal: 'senja'}),
  AU('Berkas menyapu langit — dongak 65°, putar 40°', LS, [7, 1.6, 12], [0, 7, 0], {atur: [0, 0, 65, 1, 40], pal: 'senja', fov: 50, bayR: 10}),
  AU('Lensa dekat — bingkai 12 pengunci, 7 bilah jeruji, lensa menyala separuh', LS, [1.5, 2.2, 2.6], [0, 2.0, .5], {atur: [0, 0, 0, .35], pal: 'senja', fov: 44, bayR: 4})
]);
