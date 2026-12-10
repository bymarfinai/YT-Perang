/* ============ [uji] PUSTAKA LINGKUNGAN — P7 (hutan rimba 004, dasar laut 005, ladang gandum 006, pangkalan gurun 010,
   langit stratosfer 011, danau bersalju 018) ============
   Adegan prosedural motion/kit/lingkungan.js + bangunan Forma (tools/forma/kit-lingkungan.mjs) + aset pustaka lama, dengan
   cahaya + efek layar 002 (efek tidak diubah). Tiap bidikan menyembunyikan studio dan memakai palet lingkungannya.
   GLB_UJI=motion/pustaka/glb-lingkungan.txt UJI_JS=motion/pustaka/uji-lingkungan.js motion/tools/uji-aset.sh 002-ghost-army forma lingkungan */
{ const lama = SCENE.muat; SCENE.muat = () => Promise.all([lama(), formaSiap()]); }
const LH = LING.hutan(), LL = LING.laut(), LG = LING.ladang(), LR = LING.gurun(), LD = LING.danau(), LS = LING.strato();
const LSEMUA = [LH, LL, LG, LR, LD, LS].map(e => e.grup); LSEMUA.forEach(g => S.add(g));
const fa = (k, g, o = {}) => formaAktor(k, Object.assign({induk: g, kotor: .4, halus: 14}, o));
/* hutan: heli di atas kanopi */
const L_HELI = fa('heli', LH.grup, {pos: [10, 44, 30], ry: 2.2, benih: 11, kotor: .7});
/* dasar laut: bangkai kapal selam miring + terbenam, capit turun */
const L_KS = fa('kapal-selam', LL.grup, {pos: [0, -1.6, 0], benih: 31, kotor: 1.4}); L_KS.rotation.set(.03, .12, .22);
const L_CAPIT = fa('capit', LL.grup, {pos: [2, 13, -4], s: .9, benih: 32, kotor: .6});
/* ladang: rumah + kincir di halaman, emu menyerbu gandum */
const HL = LG.halaman, L_RUMAH = fa('rumah-ladang', LG.grup, {pos: [HL.x + 4, LG.h(HL.x + 4, HL.z + 6) - .1, HL.z + 6], ry: -2.0, benih: 61, kotor: .5});
const L_KINCIR = fa('kincir-angin', LG.grup, {pos: [HL.x - 14, LG.h(HL.x - 14, HL.z - 8), HL.z - 8], ry: -2.4, benih: 62, kotor: .3, poros: {roda: [0, 9.75, .85]}});
const L_EMU = [[-2.5, 16, -.3], [-.8, 18.5, .2], [1.6, 17.2, -.1], [3.4, 20, .3], [-3.6, 21.5, 0], [.4, 22.6, .15], [2.6, 24, -.2], [-1.8, 25.5, .1]].map(([x, z, ry], i) => fa('emu', LG.grup, {pos: [LG.F.x + x, LG.h(LG.F.x + x, LG.F.z + z) - .05, LG.F.z + z], ry: Math.PI + ry, benih: 70 + i, kotor: 0, halus: 50}));
/* gurun: hangar + menara + 6 barak + 3 api */
const L_HANGAR = fa('hangar', LR.grup, {pos: [-45, 0, 22], benih: 81, kotor: .8});
const L_MENARA = fa('menara-kontrol', LR.grup, {pos: [-12, 0, 70], ry: -.6, benih: 82, kotor: .6, lampu: 3});
const L_BARAK = [[25, -32], [25, -6], [25, 20], [62, -32], [62, -6], [62, 20]].map(([x, z], i) => fa('fasad-barak-kayu', LR.grup, {pos: [x, LR.h(x, z), z], ry: (i % 2) * Math.PI, benih: 90 + i, kotor: .8}));
const L_API = [LR.api(25, -6, 1.2, 1), LR.api(62, 20, 1, 2), LR.api(-38, 10, 1.4, 3)];
/* danau: dermaga + prototipe kapal es tertambat */
const DM = LD.dermaga, L_DERMAGA = fa('dermaga-kayu', LD.grup, {pos: [DM.x, 0, DM.z], ry: DM.ry, benih: 51, kotor: .5, lampu: 1.2});
const L_PROTO = fa('prototipe-es', LD.grup, {pos: [DM.ujung.x + Math.cos(DM.ry) * 9, .1, DM.ujung.z - Math.sin(DM.ry) * 9], ry: DM.ry, benih: 52, kotor: .3});
/* stratosfer: pesawat intai */
const L_U2 = fa('jet-intai', LS.grup, {pos: [0, 0, 0], ry: Math.PI / 2, benih: 41, kotor: .1});

const putarKincir = t => { const p = L_KINCIR.userData.parts.roda; if (p) p.rotation.z = t * 1.4; };
const LK = (ket, env, kam, lihat, o = {}) => ({ket, pal: env.pal, tampil: [env.grup], semua: LSEMUA, kam, lihat, fov: o.fov || 40, fokus: o.fokus, bay: o.bay || [lihat[0], lihat[1], lihat[2], 90, 300],
  siap: t => { STUDIO.visible = false; kubah.visible = env.langit !== false; LING.apiM.uniforms.uT.value = 3 + t; if (o.siap) o.siap(t); }});
const P = LH.contoh, DU = DM.ujung, F = LG.F, DS_ = V3(DU.x - DM.x, 0, DU.z - DM.z).normalize();
ujiPasang([
  LK('Hutan rimba (004) — sungai berkelok, kanopi bertingkat, kabut lembah', LH, [80, 95, 175], [5, 4, 0], {bay: [0, 10, 40, 140, 400]}),
  LK('Hutan — heli di atas kanopi; pohon raksasa, palem, bambu', LH, [48, 52, 66], [10, 40, 30], {fov: 38, bay: [10, 20, 30, 80, 300]}),
  LK('Di bawah kanopi — banir 5 sirip, liana, pisang 8 daun, pakis 10 pelepah', LH, [P.x + 9, P.y + 4, P.z - 11], [P.x - 1, P.y + 4, P.z + 2], {fov: 46, bay: [P.x, P.y, P.z, 30, 120]}),
  LK('Hutan — palem 14 pelepah bercincin, rumpun bambu 16 batang beruas', LH, [P.x + 2, P.y + 4, P.z - 14], [P.x + 7, P.y + 6, P.z + 2], {fov: 44, bay: [P.x + 5, P.y, P.z, 30, 120]}),
  LK('Dasar laut 4.900 m (005) — bangkai kapal selam, 3 lampu sorot', LL, [34, 14, 40], [0, 2, 0], {fov: 42, bay: [0, 0, 0, 60, 200]}),
  LK('Dasar laut — riak sedimen, bintil mangan, spons kaca, puing pelat', LL, [22, 2.6, 30], [12, .2, 18], {fov: 44, bay: [8, 0, 16, 20, 80]}),
  LK('Capit raksasa turun ke bangkai (005)', LL, [52, 16, 58], [0, 15, 0], {fov: 44, bay: [0, 10, 0, 60, 200]}),
  LK('Ladang gandum (006) — pagar kawat 4 utas, kincir angin, rumah ladang, kayu putih', LG, [-30, 16, -60], [55, 4, 40], {fov: 40, bay: [40, 0, 20, 110, 400], siap: putarKincir}),
  LK('Gandum dekat — bulir 2 × 8, janggut, batang', LG, [F.x + 1.2, LG.h(F.x, F.z) + 1.05, F.z - 1.2], [F.x - .5, LG.h(F.x, F.z) + .85, F.z + 1.5], {fov: 36, bay: [F.x, 0, F.z, 6, 30]}),
  LK('Emu menyerbu ladang gandum (006)', LG, [F.x + 5, 2.0, F.z + 7], [F.x - .5, 1.1, F.z + 20], {fov: 40, bay: [F.x, 0, F.z + 18, 16, 60]}),
  LK('Kincir angin — 18 bilah, ekor sirip, tangki 12 lingkar, palung', LG, [HL.x - 30, 7, HL.z - 30], [HL.x - 14, 6, HL.z - 8], {fov: 40, bay: [HL.x - 10, 0, HL.z - 6, 26, 100], siap: putarKincir}),
  LK('Rumah ladang — beranda 14 tiang, atap perisai seng, cerobong, tangki hujan', LG, [HL.x - 12, 5, HL.z + 26], [HL.x + 4, 3, HL.z + 6], {fov: 40, bay: [HL.x + 4, 0, HL.z + 6, 22, 100], siap: putarKincir}),
  LK('Pangkalan gurun terbakar (010) — senja, landasan, hangar, menara, barak', LR, [150, 55, 190], [0, 4, 10], {fov: 40, bay: [0, 0, 10, 150, 500]}),
  LK('Barak terbakar — lidah api, asap condong angin, cahaya api', LR, [60, 6, 32], [28, 6, -6], {fov: 42, bay: [28, 0, -6, 40, 160]}),
  LK('Menara kontrol + hangar lengkung (010)', LR, [38, 9, 138], [-30, 8, 42], {fov: 42, bay: [-55, 0, 45, 60, 200]}),
  LK('Gurun — semak kreosot, yucca 26 daun + 8 kuntum, mesa di cakrawala', LR, [LR.contoh.x - 9, 2.0, LR.contoh.z + 8], [LR.contoh.x + 2, 1.0, LR.contoh.z - 2], {fov: 44, bay: [185, 0, -170, 20, 80]}),
  LK('Danau bersalju Kanada (018) — pegunungan, hutan cemara, dermaga', LD, [-10, 16, 30], [-60, 40, -700], {fov: 42, bay: [DM.x, 0, DM.z + 40, 120, 400]}),
  LK('Dermaga kayu + prototipe kapal es tertambat', LD, [DM.x + DS_.x * 12 - Math.cos(DM.ry) * 36, 9, DM.z + DS_.z * 12 + Math.sin(DM.ry) * 36], [DU.x + Math.cos(DM.ry) * 3, 2, DU.z - Math.sin(DM.ry) * 3], {fov: 42, bay: [DU.x, 0, DU.z, 40, 150]}),
  LK('Cemara bersalju + es retak + salju turun', LD, [DM.x + 22, 3, DM.z + 4], [DM.x + 45, 6, DM.z - 18], {fov: 44, bay: [DM.x + 40, 0, DM.z - 14, 30, 120]}),
  LK('Stratosfer senja 21 km (011) — lengkung bumi, awan, pita senja', LS, [26, 7, 46], [0, -2, -60], {fov: 44, bay: [0, 0, 0, 20, 80]}),
  LK('Pesawat intai di tepi angkasa', LS, [-14, 4, 22], [0, 0, 0], {fov: 40, bay: [0, 0, 0, 20, 80]})
]);
