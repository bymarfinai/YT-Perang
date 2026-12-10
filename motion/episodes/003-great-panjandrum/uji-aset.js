/* ============ [uji] LEMBAR ASET 003 — The Great Panjandrum (Gerbang 1) ============
   Studio cyc + set pantai/meja dengan cahaya & efek layar episode. Badan Forma: panjandrum, panjandrum-3, tembok-atlantik,
   pondok-pantai, tribun (tools/forma/kit-sejarah.mjs); roket, api, asap, properti pantai & meja = Three.js.
   Pakai: motion/tools/siapkan.sh 003-great-panjandrum && motion/tools/uji-aset.sh 003-great-panjandrum */
const PU = {
  pj: buatPanjandrum('panjandrum', 9, STUDIO), pj3: buatPanjandrum('panjandrum-3', 24, STUDIO),
  tembok: formaAktor('tembok-atlantik', {induk: STUDIO, benih: 9, kotor: 1.4, halus: 14, skalaTex: 1.2, ry: Math.PI / 2}),
  kamera: buatKameraFilm(), gulung: buatGulungan()
};
STUDIO.add(PU.kamera, PU.gulung);
const SEMUA_PU = [PU.pj.akar, PU.pj3.akar, PU.tembok, PU.kamera, PU.gulung];
const LINEUP = ['turis1', 'turis2', 'turis3', 'insinyur', 'ilmuwan', 'juru', 'jenderal', 'laksamana'];
/* bingkai otomatis (studio): kamera ¾ dari az/el, jarak dari bola pembatas × k */
const BP = (ket, obj, o = {}) => { const b = Object.assign({ket, set: 'studio', pal: 'pantai', tampil: [obj], semua: SEMUA_PU, kam: [0, 5, 10], lihat: [0, 1, 0]}, o), siap0 = o.siap;
  b.siap = t => { if (siap0) siap0(t); obj.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(obj), c = bb.getCenter(V3()), r = bb.getBoundingSphere(new THREE.Sphere()).radius;
    const a = (o.az ?? 38) * DEG, e = (o.el ?? 20) * DEG, fh = 2 * Math.atan(Math.tan((o.fov || 40) * DEG / 2) * 9 / 16), d = r / Math.sin(fh / 2) * (o.k ?? .78);
    if (o.geser) c.add(V3(...o.geser));
    b.kam = [c.x + d * Math.cos(e) * Math.sin(a), c.y + d * Math.sin(e), c.z + d * Math.cos(e) * Math.cos(a)]; b.lihat = [c.x, c.y, c.z];
    b.bay = [c.x, c.y, c.z, Math.max(4, r * 1.3), Math.max(30, r * 4)]; };
  return b; };
/* bidikan di dunia (pantai): studio disembunyikan, langit nyala, set diatur tataDunia(nama) */
let this_ = null;
const bidik = (b, kam, lihat) => { b.kam = [kam[0], tinggi(kam[0], kam[2]) + kam[1], kam[2]]; b.lihat = [lihat[0], tinggi(lihat[0], lihat[2]) + lihat[1], lihat[2]]; b.bay = [b.lihat[0], b.lihat[1], b.lihat[2], 14, 60]; };
const BD = (ket, nama, kam, lihat, o = {}) => Object.assign({ket, set: 'studio', pal: PAL_ADEGAN[nama] || 'pantai', tampil: [DUNIA], semua: SEMUA_PU, kam, lihat, bay: o.bay || [lihat[0], lihat[1], lihat[2], 14, 60],
  siap(t) { this_ = this; STUDIO.visible = false; kubah.visible = true; tataDunia(nama); ASAP.p.visible = !!o.asap; if (o.tanpaTuris) SET_TURIS.visible = false; UL.uT.value = 20 + t; for (const k in TOKOH) TOKOH[k].root.visible = false; if (o.siap) o.siap(t);
    if (this.kam0 === undefined) this.kam0 = kam; if (!o.dinamis && kam[1] === 0) { const k0 = this.kam0; this.kam = [k0[0], tinggi(k0[0], k0[2]) + 1.7, k0[2]]; } }}, o.extra || {});
const diam = (c, x, z, y, pose, face) => pasang(TOKOH[c], y, [[0, x, z]], [[0, pose]], 3, {face});
const POSE_T = {expr: 'smirk', armL: [.12, .1], armR: [.12, .1], fwdL: 0, fwdR: 0}, POSE_TUNJUK = {expr: 'worried', armL: [.12, .1], armR: [1.6, .4], handR: 'point', fwdL: 0, fwdR: .3};
const nyalaSemua = () => 1, satuSisiMati = r => r.sisi < 0 ? 0 : 1;
const poseLaju = t => ({x: .5 * Math.sin(t * .3), z: 1 + t * 2.2, yaw: .05, guling: (1 + t * 2.2) / PJ_R});
ujiPasang([
  BP('Panjandrum (2 roda, 18 roket) ¾', PU.pj.akar, {az: 38, el: 14, siap: t => { pasangPJ(PU.pj, {x: 0, z: 0, nyala: () => 0}); PU.pj.akar.position.y = 0; }}),
  BP('Detail: ban baja bersirip, jari-jari kayu, roket dijepit', PU.pj.akar, {az: 62, el: 8, k: .42, geser: [1.1, .2, .7], fov: 34, siap: () => { pasangPJ(PU.pj, {x: 0, z: 0, nyala: () => 0}); PU.pj.akar.position.y = 0; }}),
  BP('Panjandrum 3 roda, 72 roket (versi lanjut)', PU.pj3.akar, {az: 30, el: 14, siap: () => { pasangPJ(PU.pj3, {x: 0, z: 0, nyala: () => 0}); PU.pj3.akar.position.y = 0; }}),
  BP('Roket menyala (api Three.js, studio)', PU.pj.akar, {az: 140, el: 10, k: .7, siap: t => { pasangPJ(PU.pj, {x: 0, z: 0, guling: t * 2, t, nyala: nyalaSemua}); PU.pj.akar.position.y = 0; }}),
  BD('Pantai: Panjandrum melaju, asap roket', 'nyala', [0, 0, 0], [0, 0, 0], {dinamis: 1, asap: 1, tanpaTuris: 1, siap: t => { const T = 2.6, ps = poseLaju(T); pasangPJ(PJ2, Object.assign({t: T, nyala: nyalaSemua}, ps)); isiAsap(ASAP, PJ2, poseLaju, T, nyalaSemua);
    bidik(this_, [ps.x - 9, 1.6, ps.z + 6.5], [ps.x + .5, 1.6, ps.z - 1]); }}),
  BD('Pantai: roket satu sisi mati → berbelok', 'nyala', [0, 0, 0], [0, 0, 0], {dinamis: 1, asap: 1, tanpaTuris: 1, siap: t => { const pb = T => Object.assign(poseLaju(T), {yaw: -.55 * sstep(2, 3, T), x: -1.2 * sstep(2, 3.2, T)}), T = 3.1, ps = pb(T);
    pasangPJ(PJ2, Object.assign({t: T, nyala: satuSisiMati}, ps)); isiAsap(ASAP, PJ2, pb, T, satuSisiMati); bidik(this_, [ps.x - 5, 1.8, ps.z + 10], [ps.x + .5, 1.4, ps.z - 1.5]); }}),
  BD('Westward Ho! 1943: pasir, punggung kerikil, pondok, turis', 'westward', [3, 0, -1], [-13, 3.0, 19], {bay: [-9, 1, 12, 20, 80], siap: () => { pasangPJ(PJ2, {x: 0, z: -2, nyala: () => 0});
    diam('turis1', -8.4, 8.8, tinggi(-8.4, 8.8), POSE_T); diam('turis2', -4.6, 9.2, tinggi(-4.6, 9.2), POSE_TUNJUK); diam('turis3', -6.4, 9.9, tinggi(-6.4, 9.9), POSE_T); }}),
  BD('Pondok pantai (Forma) + kursi lipat + penahan angin', 'westward', [-6, 0, 12], [-14, 4.4, 24.4], {bay: [-12, 2, 18, 12, 50], siap: () => { pasangPJ(PJ2, {x: 0, z: -40, nyala: () => 0}); diam('turis2', 8.2, 9.2, tinggi(8.2, 9.2), POSE_T); }}),
  BD('Tembok Atlantik (beton 3 m × 2 m) + rintangan', 'tembok', [-7, 0, 9.5], [0, 2.6, 20], {bay: [0, 1, 18, 16, 60], siap: () => { diam('jenderal', -1.8, 17.6, tinggi(-1.8, 17.6), POSE_T); }}),
  BD('Versi lanjut: kabel kemudi ke gulungan', 'kabel', [-9, 2.4, 13], [0, 1.2, 1.5], {bay: [0, 1, 0, 12, 50], siap: () => { pasangPJ(PJ3, {x: 0, z: 3, nyala: () => 0}); diam('insinyur', -4.6, -.2, tinggi(-4.6, -.2), POSE_T);
    [-1, 1].forEach((s, i) => { const a = [s * 1.0, 1.54 + tinggi(0, 3), 3], b = [s * 4, .6 + tinggi(s * 4, -1), -1]; aturKabel(KABEL[i], [a, [lerp(a[0], b[0], .5), lerp(a[1], b[1], .5) - .15, lerp(a[2], b[2], .5)], b]); }); }}),
  BD('Demo Jan 1944: tribun petinggi + kamera film', 'demo', [-3, 0, 2], [10, 1.6, 8.5], {bay: [8, 1, 8, 12, 50], siap: () => { pasangPJ(PJ3, {x: 0, z: -3, nyala: () => 0}); TRIBUN.updateMatrixWorld(true);
    [['laksamana', -1.2, 1], ['jenderal', 0, 2], ['ilmuwan', 1.2, 1]].forEach(([k, lx, ti]) => { const p = TRIBUN.localToWorld(V3(lx, (ti + 1) * .45 + .04, -ti * .8 + .1)); diam(k, p.x, p.z, p.y, POSE_T, -Math.PI / 2); });
    diam('juru', 6.6, 7.2, tinggi(6.6, 7.2), POSE_T, Math.PI + .35); KAMERA_FILM.position.y = tinggi(6, 6.5); }}),
  BP('Kamera film 35 mm + tripod kayu', PU.kamera, {az: 40, el: 12, k: .9}),
  {ket: 'Tokoh: turis ×3, insinyur, ilmuwan, juru kamera, jenderal, laksamana', set: 'studio', pal: 'pantai', tampil: [], semua: SEMUA_PU, kam: [0, 1.9, 10.5], lihat: [0, .9, 0], fov: 40, bay: [0, 1, 0, 5, 30],
    siap: () => { LINEUP.forEach((k, i) => { const c = TOKOH[k], baris = i < 4 ? 0 : 1; STUDIO.add(c.root); pasang(c, 0, [[0, ((i % 4) - 1.5) * .78 + baris * .39, .8 - baris * 1.6]], [[0, POSE_T]], 3, {face: 0}); }); }},
  {ket: 'Meja: peta Selat Inggris + Panjandrum mini', set: 'meja', pal: 'meja', tampil: [peta, MINI_PJ.akar], semua: MEJA_ISI, kam: [.12, .62, 1.08], lihat: [-.05, 0, .36],
    siap: () => { MINI_PJ.akar.position.copy(diPeta(-3.6, 50.85, 0)); MINI_PJ.akar.rotation.y = .4; }},
  {ket: 'Peta Selat Inggris tampak atas (cek keterbacaan)', set: 'meja', pal: 'meja', tampil: [peta], semua: MEJA_ISI, kam: [0, .98, .62], lihat: [0, 0, .35], fov: 40},
  {ket: 'Meja: mobil remot + remotnya', set: 'meja', pal: 'meja', tampil: [peta, MOBIL, REMOT], semua: MEJA_ISI, kam: [.25, .32, 1.15], lihat: [.02, .04, .66],
    siap: () => { MOBIL.position.set(-.1, 0, .66); MOBIL.rotation.y = .9; REMOT.position.set(.16, 0, .7); REMOT.rotation.y = -.3; }},
  {ket: 'Meja: map proyek berstempel DIBATALKAN', set: 'meja', pal: 'meja', tampil: [peta, MAP], semua: MEJA_ISI, kam: [.05, .62, .9], lihat: [0, 0, .5],
    siap: () => { MAP.position.set(0, .001, .5); MAP.rotation.y = .08; }}
]);
{ const m0 = SCENE.muat; SCENE.muat = () => Promise.resolve(m0 && m0()); }
