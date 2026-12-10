/* ============ [uji] PUSTAKA P8 "sisa" — kapal dazzle (020), meriam lapangan (015), pelabuhan + gudang + kursi van (016),
   map dokumen rahasia (012) ============
   Forma tools/forma/kit-sisa.mjs + adegan LING.pelabuhan() (motion/kit/lingkungan.js) + aset pustaka lama (derek, roro, van, pikap, barang).
   Cahaya + efek layar 002 (efek tidak diubah).
   GLB_UJI=motion/pustaka/glb-sisa.txt UJI_JS=motion/pustaka/uji-sisa.js motion/tools/uji-aset.sh 002-ghost-army forma lingkungan */
{ const lama = SCENE.muat; SCENE.muat = () => Promise.all([lama(), formaSiap()]); }
const PL = LING.pelabuhan(), PG = PL.grup, YL = PL.lantai; S.add(PG);
const fa = (k, o = {}) => formaAktor(k, Object.assign({induk: PG, kotor: .4, halus: 14}, o));
/* pelabuhan: 2 gudang (sisi pintu menghadap laut), 3 derek di rel, roro + kapal dazzle tertambat, 1 dazzle berlayar di luar pemecah ombak */
const P_GUDANG = [-70, 5].map((x, i) => fa('gudang-pelabuhan', {pos: [x, YL, PL.gudangZ], ry: Math.PI / 2, benih: 101 + i, kotor: .9}));
const P_DEREK = [-150, 0, 130].map((x, i) => fa('derek-pelabuhan', {pos: [x, YL, PL.derekZ], benih: 104 + i, kotor: .5, poros: {bum: [0, 45, 15]}}));
const P_RORO = fa('kapal-roro', {pos: [90, -9.5, 17.5], ry: Math.PI / 2, benih: 107, kotor: .3, poros: {ramp: [7.5, 12, -100.4]}});
const P_DZ = fa('kapal-dazzle', {pos: [-130, -8.5, 10.6], ry: -Math.PI / 2, benih: 108, kotor: 3});
const P_DZ2 = fa('kapal-dazzle', {pos: [-200, -8.5, 470], ry: -2.3, benih: 109, kotor: 2});
/* halaman: 2 baris van + pikap, tumpukan kursi van dicopot, palet & peti di depan gudang */
const P_VAN = [];
[0, 1].forEach(b => [0, 1, 2, 3, 4, 5].forEach(k => P_VAN.push(fa(b && k === 5 ? 'pikap' : 'van', {pos: [48 + k * 3.4, YL, -62 - b * 9], ry: b ? 0 : Math.PI, benih: 110 + b * 6 + k, kotor: .5, halus: 30}))));
const KS = [[42, 0, -56.6, .15, 0], [43.6, 0, -56.4, -.1, 0], [45.2, 0, -56.7, .25, 0], [40.2, 0, -57.4, 1.65, 0], [41.4, .12, -54.4, -.5, 1]];
const P_KURSI = KS.map(([x, y, z, ry, rebah], i) => { const o = fa('kursi-van', {pos: [x, YL + y, z], ry, benih: 120 + i, kotor: .6, halus: 30}); if (rebah) o.rotation.x = -1.35; return o; });
const P_BARANG = [['barang-palet', -60, -52, .1], ['barang-peti-tumpuk', -63, -52.5, .3], ['barang-peti-besar', -56, -51.5, -.2], ['barang-drum', -52, -52, 0], ['barang-karung', 12, -52, .4], ['barang-peti', 15, -52.4, -.3], ['barang-palet', 18, -52, 0]]
  .map(([k, x, z, ry], i) => fa(k, {pos: [x, YL, z], ry, benih: 130 + i, kotor: .6, halus: 30}));
/* studio */
const fs_ = (k, o = {}) => formaAktor(k, Object.assign({induk: STUDIO, kotor: .2, halus: 30}, o));
const BD = {
  dazzle: fs_('kapal-dazzle', {s: .1, benih: 141, kotor: 3, halus: 14}),
  meriam: fs_('meriam-lapangan', {benih: 142, kotor: .5, poros: {laras: [0, 1.05, .05]}}),
  kursi: fs_('kursi-van', {s: 2, benih: 143, kotor: .1}),
  map: fs_('map-rahasia', {s: 5, benih: 144, kotor: 0}),
  mapBuka: fs_('map-terbuka', {s: 5, benih: 145, kotor: 0})
};
const SEMUA_BD = Object.values(BD).concat([PG]);
const pp = (o, id) => o.userData.parts[id];
const elevasi = d => { const l = pp(BD.meriam, 'laras'); if (l) l.rotation.x = -d * DEG; };
const BU = (ket, obj, o = {}) => { const b = Object.assign({ket, set: 'studio', pal: 'siang', tampil: [obj], semua: SEMUA_BD, kam: [0, 5, 10], lihat: [0, 1, 0]}, o), siap0 = o.siap;
  b.siap = t => { elevasi(0); if (siap0) siap0(t); obj.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(obj), c = bb.getCenter(V3()), r = bb.getBoundingSphere(new THREE.Sphere()).radius;
    const a = (o.az ?? 38) * DEG, e = (o.el ?? 20) * DEG, fh = 2 * Math.atan(Math.tan((o.fov || 40) * DEG / 2) * 9 / 16), d = r / Math.sin(fh / 2) * (o.k ?? .78);
    if (o.geser) c.add(V3(...o.geser));
    b.kam = [c.x + d * Math.cos(e) * Math.sin(a), c.y + d * Math.sin(e), c.z + d * Math.cos(e) * Math.cos(a)]; b.lihat = [c.x, c.y, c.z];
    if (o.kamTetap) { b.kam = o.kamTetap[0]; b.lihat = o.kamTetap[1]; }
    const rb = r * Math.min(1.3, (o.k ?? .78) * 1.8);
    b.bay = [c.x, c.y, c.z, Math.max(4, rb), Math.max(30, r * 4)]; };
  return b; };
const PK = (ket, kam, lihat, o = {}) => ({ket, pal: PL.pal, tampil: [PG], semua: SEMUA_BD, kam, lihat, fov: o.fov || 40, bay: o.bay || [lihat[0], 0, lihat[2], 90, 300],
  siap: t => { STUDIO.visible = false; kubah.visible = true; if (o.siap) o.siap(t); }});
const MC = PL.mercu;
ujiPasang([
  PK('Pelabuhan 1960–70-an (016) — dermaga beton, 3 derek, 2 gudang, kapal roro + kapal dazzle tertambat', [-250, 85, 240], [-10, 0, -20], {fov: 42, bay: [-20, 0, -10, 220, 600]}),
  PK('Muka dermaga — bantalan karet tiap 8 m, bolder tiap 15 m, tangga tertanam, tepi kuning-hitam', [-18, 4.2, 15], [-52, 1.4, 0], {fov: 44, bay: [-40, 0, -2, 30, 120]}),
  PK('Derek peti kemas di rel + kapal roro', [205, 24, 95], [80, 22, -5], {fov: 44, bay: [60, 0, 0, 110, 300]}),
  PK('Gudang pelabuhan 60 × 24 m — 8 pintu geser, kanopi 13 siku, 40 jendela tinggi, genteng kaca', [-25, 11, -22], [-72, 6, -64], {fov: 44, bay: [-70, 0, -64, 50, 160]}),
  PK('Halaman — rel kereta berbantalan, tiang lampu, palet & peti di depan gudang', [-38, 7, -30], [-60, 3, -54], {fov: 44, bay: [-56, 0, -50, 24, 90]}),
  PK('Van & pikap generik berbaris, kursi van dicopot ditumpuk (016)', [31, 5.2, -41], [46, 1.4, -60], {fov: 44, bay: [46, 0, -60, 20, 70]}),
  PK('Kapal kargo dicat dazzle tertambat (020)', [-215, 9, 68], [-128, 4, 8], {fov: 42, bay: [-130, 0, 10, 90, 260]}),
  PK('Kapal dazzle berlayar di luar pemecah ombak — mercusuar 16 m', [-95, 8, 395], [-200, 5, 470], {fov: 42, bay: [-200, 0, 470, 100, 300]}),
  PK('Mercusuar — galeri 16 tiang, kubah kaca, pemecah ombak batu', [MC.x - 26, 9, MC.z + 30], [MC.x, 9, MC.z], {fov: 40, bay: [MC.x, 0, MC.z, 30, 120]}),
  BU('Kapal dazzle (020) — 4 ruas pita miring, 4 warna, geometris (bukan tekstur)', BD.dazzle, {az: 90, el: 6, k: .62}),
  BU('Kapal dazzle — corak memotong lambung, bulwark, bangunan, cerobong', BD.dazzle, {az: 215, el: 22, k: .7}),
  BU('Meriam lapangan generik PD2 (015) — perisai 14 baut, roda baja 8 lubang, ekor kotak + sekop', BD.meriam, {az: 38, el: 18}),
  BU('Meriam — laras naik 25°: rem moncong 2 sekat, pemulih, sungsang + tuas', BD.meriam, {az: 125, el: 16, siap: () => elevasi(25)}),
  BU('Meriam dari belakang — roda tangan elevasi & arah, teleskop bidik, landasan 12 rusuk', BD.meriam, {az: 200, el: 26, k: .55, geser: [0, .1, .3]}),
  BU('Kursi van baris belakang (016) — 3 bantal berjahit, 3 sandaran kepala, rel + kait kunci', BD.kursi, {az: 32, el: 18}),
  BU('Kursi van — 3 sabuk + gesper, tuas lipat, 4 kaki', BD.kursi, {az: 160, el: 30, k: .7}),
  BU('Map dokumen rahasia (012) — tali angka-8 + 2 ring, kotak cap kosong, 12 lembar', BD.map, {az: 10, el: 62, k: .62}),
  BU('Map terbuka — foto dijepit klip, 28 baris ketikan, 5 sensor hitam, staples', BD.mapBuka, {az: 0, el: 64, k: .6}),
  BU('Map terbuka — dekat: baris ketikan + sensor + sudut terlipat', BD.mapBuka, {az: 20, el: 48, k: .32, geser: [.6, 0, -.1]})
]);
