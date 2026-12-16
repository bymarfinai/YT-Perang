/* ============ [uji] MERIAM REL RAKSASA + PELURU (027), BOM MESIU + BOR TANGAN (028) — tools/forma/kit-artileri.mjs ============
   GLB_UJI=motion/pustaka/glb-artileri2.txt UJI_JS=motion/pustaka/uji-artileri2.js motion/tools/uji-aset.sh 002-ghost-army forma */
{ const lama = SCENE.muat; SCENE.muat = () => Promise.all([lama(), formaSiap()]); }
const fb_ = (k, o = {}) => formaAktor(k, Object.assign({induk: STUDIO, kotor: .5, halus: 30}, ARTILERI_OPSI[k], o));
const GD = { rel: fb_('meriam-rel-raksasa', {benih: 271, s: .12}), peluru: fb_('peluru-raksasa', {benih: 272}), bom: fb_('barang-bom-mesiu', {benih: 281}), bor: fb_('barang-bor-tangan', {benih: 282}) };
const SEMUA_GD = Object.values(GD);
const naik = d => { const l = (GD.rel.userData.parts || {}).laras; if (l) l.rotation.x = -d * DEG; };
const GU = (ket, obj, kam, lihat, o = {}) => ({ket, set: 'studio', pal: o.pal || 'pagi', tampil: [obj], semua: SEMUA_GD, kam, lihat, fov: o.fov || 40,
  bay: [lihat[0], 0, lihat[2], o.bayR || 6, o.bayJ || 40], siap: t => { naik(o.el || 0); GD.rel.rotation.y = o.balik ? Math.PI : 0; }});
ujiPasang([
  GU('Meriam rel raksasa (027) ¾ depan — 47 m, dua jalur rel, laras 32,5 m (skala uji 0,12)', GD.rel, [-6.4, 3, -7.4], [0, .7, -.9], {balik: 1, bayR: 8}),
  GU('Meriam rel — laras naik 35°', GD.rel, [-5.2, 1.5, -4.2], [0, 1.3, -.8], {balik: 1, el: 35, bayR: 8}),
  GU('Dari belakang — panggung isi, baki + peluru, 2 derek, tangga', GD.rel, [-2.6, 1.7, -4.2], [0, .75, -1.5], {el: 10, bayR: 8}),
  GU('Samping dekat — bogi 5 gandar, gelagar berusuk, pipi + tutup trunnion', GD.rel, [-2.4, .6, -1.0], [-.3, .5, -.1], {balik: 1, bayR: 8, fov: 46}),
  GU('Dari atas — sumur sungsang, dek jalan + pagar, gubuk kendali', GD.rel, [-4, 5.4, -3.4], [0, .6, -.2], {el: 20, bayR: 8, fov: 46}),
  GU('Senja — siluet laras naik', GD.rel, [3.6, .5, -5.8], [0, 1.2, -1], {balik: 1, el: 38, pal: 'senja', bayR: 8}),
  GU('Peluru raksasa 0,8 m di troli (027)', GD.peluru, [-3.4, 2.2, -3.6], [0, .9, .2], {bayR: 5}),
  GU('Peluru — dari belakang', GD.peluru, [-3.0, 1.8, 4.0], [0, .9, -.2], {bayR: 5}),
  GU('Bom mesiu Turtle (028) — tong ek, jam pemicu, tali', GD.bom, [-1.2, .9, -1.3], [.1, .3, 0], {bayR: 2, bayJ: 12}),
  GU('Bom mesiu — sisi lain', GD.bom, [-1.3, .8, 1.2], [.1, .3, 0], {bayR: 2, bayJ: 12}),
  GU('Bor tangan Turtle (028) — mata ulir, selongsong, engkol', GD.bor, [-.9, .9, -1.2], [.05, .55, 0], {bayR: 2, bayJ: 12}),
  GU('Bor — mata ulir dekat', GD.bor, [-.28, 1.15, -.34], [0, 1.0, 0], {bayR: 1, bayJ: 6, fov: 44})
]);
