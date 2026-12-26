/* ============ [kit] SERI — mesin episode Opa Jenderal (dari pola 003) ============
   Isi: DUNIA, meja perang studio + peta kertas + map berstempel, karakter seri (chars3d) + pose + tokoh(),
   alat kamera (geser/orbit/ikut), asap partikel, label 3D, teks judul berjadwal, dan gambar(t) bersama.
   Episode cukup menulis: PAL, PALET, ADEGAN (kt()), dunia + aset, BIDIKAN, KARAKTER, LABEL, JUDUL, lalu EP = {...}.
   Butuh dari template: THREE, C, V3, S, cam, REN, RT, rtBaru, lewat, pSalin, pTerang, pBlur, pSinar, AKHIR, blur2, matahari,
   pakaiPalet, ARAH_MATAHARI, kubah, UL, kanvas, kanvasTex, mStd, tambah, kotakHalus, titikLembut, R, rng, nz, sstep, seg, E, $, AMAN, label, KT. */
const DUNIA = new THREE.Group(); S.add(DUNIA);
let TANAH = (x, z) => 0;   // tinggi tanah untuk tokoh (episode menimpa, mis. TANAH = HUTAN.h)

/* ---------- [8] MEJA PERANG (studio seri, dari 007/003) ---------- */
const SET_MEJA = new THREE.Group(); S.add(SET_MEJA);
const glowM = (c, k = 3) => new THREE.MeshBasicMaterial({color: C(c).multiplyScalar(k), map: titikLembut, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false});
const envMeja = (() => { const c = kanvas(512, 256), x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#24180e'); g.addColorStop(.5, '#4a3420'); g.addColorStop(1, '#100a06'); x.fillStyle = g; x.fillRect(0, 0, 512, 256);
  x.fillStyle = '#fff4dc'; x.fillRect(70, 50, 60, 80); x.fillStyle = '#ffb565'; x.beginPath(); x.arc(330, 122, 12, 0, 7); x.fill();
  const t = new THREE.CanvasTexture(c); t.mapping = THREE.EquirectangularReflectionMapping; t.encoding = THREE.sRGBEncoding; return new THREE.PMREMGenerator(REN).fromEquirectangular(t).texture; })();
const mKuningan = mStd('#B88C3E', .3, .92, {envMap: envMeja, envMapIntensity: 1.5}), mEmas = mStd('#E6B44C', .22, 1, {envMap: envMeja, envMapIntensity: 1.8});
const texMeja = kanvasTex(1024, 512, (x, w, h) => { const r = rng(31); x.fillStyle = '#3c2414'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 1500; i++) { const y = r() * h; x.strokeStyle = `rgba(${r() < .5 ? '96,58,30' : '18,9,4'},${.06 + r() * .14})`; x.lineWidth = .5 + r() * 2; x.beginPath(); x.moveTo(0, y); for (let X = 0; X <= w; X += 64) x.lineTo(X, y + Math.sin(X * .008 + i) * 4); x.stroke(); }
  for (let k = 1; k < 4; k++) { x.fillStyle = 'rgba(0,0,0,.6)'; x.fillRect(0, k * 128, w, 2); } });
tambah(new THREE.BoxGeometry(2.6, .06, 1.5), mStd('#ffffff', .5, 0, {map: texMeja, bumpMap: texMeja, bumpScale: .002}), 0, -.03, .1, SET_MEJA);
{ const ruang = new THREE.Mesh(new THREE.BoxGeometry(9, 5, 9), mStd('#2A1E16', 1, 0, {side: THREE.BackSide})); ruang.position.set(0, 1.7, 0); ruang.receiveShadow = true; SET_MEJA.add(ruang);
  const jendela = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.9), new THREE.MeshBasicMaterial({color: C('#FFF0D6').multiplyScalar(1.25), fog: false})); jendela.position.set(-2.2, 1.6, -4.48); SET_MEJA.add(jendela);
  const rk = mStd('#1A120C'); [[0, 0, .08, 1.9], [0, 0, 1.3, .08]].forEach(([x, y, w, h]) => tambah(new THREE.BoxGeometry(w, h, .05), rk, -2.2 + x, 1.6 + y, -4.46, SET_MEJA)); }
const texSorot = kanvasTex(64, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(255,240,210,.9)'); g.addColorStop(1, 'rgba(255,240,210,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
[0, 1, 2].forEach(k => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.9 + k * .25, 6.2), new THREE.MeshBasicMaterial({map: texSorot, transparent: true, opacity: .05, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false}));
  m.geometry.translate(0, -3.1, 0); m.position.set(-2.2 + k * .2, 1.7, -4.4); m.rotation.set(-.85, -.55 + k * .12, 0); SET_MEJA.add(m); });
const NDM = 260, dmG = new THREE.BufferGeometry(), dmP = new Float32Array(NDM * 3), dmS = Array.from({length: NDM}, () => [R(), R(), R()]);
dmG.setAttribute('position', new THREE.BufferAttribute(dmP, 3));
{ const d = new THREE.Points(dmG, new THREE.PointsMaterial({color: C('#FFE6BE').multiplyScalar(1.3), size: .004, map: titikLembut, transparent: true, opacity: .55, depthWrite: false, blending: THREE.AdditiveBlending, fog: false})); d.frustumCulled = false; SET_MEJA.add(d); }
const LILIN = V3(.66, 0, -.2);
tambah(new THREE.CylinderGeometry(.026, .03, .17, 20), mStd('#E9DDC2', .6, 0, {emissive: C('#FF9A40'), emissiveIntensity: .08}), LILIN.x, .085, LILIN.z, SET_MEJA);
tambah(new THREE.CylinderGeometry(.06, .07, .012, 24), mKuningan, LILIN.x, .006, LILIN.z, SET_MEJA);
const nyalaLilin = new THREE.Mesh(new THREE.SphereGeometry(.007, 12, 8), new THREE.MeshBasicMaterial({color: C('#FFC070').multiplyScalar(9), fog: false})); nyalaLilin.position.set(LILIN.x, .2, LILIN.z); SET_MEJA.add(nyalaLilin);
const nyalaGlow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowM('#FF9C48', 1.6)); nyalaGlow.position.copy(nyalaLilin.position); nyalaGlow.scale.setScalar(.22); SET_MEJA.add(nyalaGlow);
const lampuLilin = new THREE.PointLight(C('#FFA850'), 1.4, 3, 2); lampuLilin.position.copy(nyalaLilin.position); SET_MEJA.add(lampuLilin);
tambah(new THREE.BoxGeometry(2.6, .74, .03), mStd('#2A1C12', .8), 0, -.43, .84, SET_MEJA);   /* panel depan meja: kaki tokoh tidak terlihat */
/* kompas kuningan + pena bulu + gelas teh: isi meja tetap, sama di semua episode (ciri seri) */
{ const k = new THREE.Group(); k.position.set(-.78, 0, -.12); SET_MEJA.add(k);
  tambah(new THREE.CylinderGeometry(.07, .072, .02, 32), mKuningan, 0, .01, 0, k); tambah(new THREE.CylinderGeometry(.062, .062, .004, 32), mStd('#E8DCC0', .7), 0, .021, 0, k);
  const j = tambah(new THREE.BoxGeometry(.006, .002, .1), mStd('#8A2018', .5), 0, .025, 0, k); j.rotation.y = .5;
  const gelas = tambah(new THREE.CylinderGeometry(.034, .028, .085, 24, 1, true), mStd('#C8D0D0', .08, .1, {transparent: true, opacity: .35, envMap: envMeja, side: THREE.DoubleSide}), .9, .043, -.3, SET_MEJA);
  tambah(new THREE.CylinderGeometry(.031, .027, .06, 24), mStd('#6A2E10', .2), .9, .031, -.3, SET_MEJA); tambah(new THREE.CylinderGeometry(.06, .06, .006, 28), mKuningan, .9, .003, -.3, SET_MEJA); }
function animMeja(t) { const fl = 1 + .12 * nz(t * 9, 4) + .06 * Math.sin(t * 23); nyalaLilin.scale.set(1, 2.3 * fl, 1); lampuLilin.intensity = 1.3 * fl; nyalaGlow.quaternion.copy(cam.quaternion); nyalaGlow.scale.setScalar(.2 * fl);
  for (let i = 0; i < NDM; i++) { const [a, b, c] = dmS[i]; dmP[i * 3] = -1.9 + ((a * 2.3 + t * .012 * (b - .5)) % 1 + 1) % 1 * 2.4; dmP[i * 3 + 1] = .05 + ((b + t * .01) % 1) * 1.5; dmP[i * 3 + 2] = -2.6 + c * 3.2 + Math.sin(t * .3 + i) * .03; }
  dmG.attributes.position.needsUpdate = true; }

/* ---------- peta kertas di meja: lukis(x, w, h) dipanggil lagi di SCENE.muat sesudah font siap (petaSiap) ---------- */
const PETA_W = .84, PETA_D = .6, PETA_POS = V3(0, 0, .36), PETA_PX = [1400, 1000], _LUKIS = [];
const kertasG = (w = PETA_W, d = PETA_D) => { const g = new THREE.PlaneGeometry(w, d, 30, 20); g.rotateX(-Math.PI / 2); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i) / (w / 2), z = p.getZ(i) / (d / 2); p.setY(i, .0032 + .012 * Math.pow(Math.max(Math.abs(x) - .75, 0) / .25, 2) + .006 * Math.pow(Math.max(Math.abs(z) - .7, 0) / .3, 2) + .0015 * Math.sin(x * 5 + z * 3)); }
  g.computeVertexNormals(); return g; };
function kertasMeja(lukis, o = {}) { const w = o.px?.[0] || PETA_PX[0], h = o.px?.[1] || PETA_PX[1], tex = kanvasTex(w, h, lukis);
  const m = new THREE.Mesh(kertasG(o.w || PETA_W, o.d || PETA_D), mStd('#ffffff', .85, 0, {map: tex})); m.receiveShadow = true; m.position.copy(o.pos || PETA_POS); SET_MEJA.add(m);
  _LUKIS.push(() => { lukis(tex.image.getContext('2d'), w, h); tex.needsUpdate = true; }); return m; }
const petaSiap = () => _LUKIS.forEach(f => f());
/* tekstur kanvas yang memakai font: dilukis ulang di petaSiap (sesudah font termuat) */
const kanvasTexF = (w, h, fn, ulang) => { const t = kanvasTex(w, h, fn, ulang); _LUKIS.push(() => { fn(t.image.getContext('2d'), w, h); t.needsUpdate = true; }); return t; };
/* kertas tua + laut + kisi: dasar semua peta seri. bb = [lo0, lo1, la0, la1] → keUV */
const proyeksiPeta = bb => ([lo, la]) => [(lo - bb[0]) / (bb[1] - bb[0]), 1 - (la - bb[2]) / (bb[3] - bb[2])];
const haluskan = (G, k = 2) => { for (let n = 0; n < k; n++) { const H2 = [G[0]]; for (let i = 0; i < G.length - 1; i++) { const [a0, b0] = G[i], [a1, b1] = G[i + 1]; H2.push([a0 * .75 + a1 * .25, b0 * .75 + b1 * .25], [a0 * .25 + a1 * .75, b0 * .25 + b1 * .75]); } H2.push(G[G.length - 1]); G = H2; } return G; };
function lukisKertas(x, w, h, o = {}) { const r = rng(o.benih || 15); x.fillStyle = o.kertas || '#D9C49A'; x.fillRect(0, 0, w, h);
  for (let k = 0; k < 7000; k++) { x.fillStyle = `rgba(${r() < .6 ? '120,90,50' : '255,245,220'},${r() * .06})`; x.fillRect(r() * w, r() * h, 2 + r() * 14, 2 + r() * 14); }
  if (o.laut !== false) { x.fillStyle = o.laut || 'rgba(70,104,118,.34)'; x.fillRect(0, 0, w, h); }
  x.strokeStyle = 'rgba(70,45,25,.18)'; x.lineWidth = 1.5; for (let k = 1; k < 14; k++) { x.beginPath(); x.moveTo(k * w / 14, 0); x.lineTo(k * w / 14, h); x.stroke(); } for (let k = 1; k < 5; k++) { x.beginPath(); x.moveTo(0, k * h / 5); x.lineTo(w, k * h / 5); x.stroke(); } }
function lukisDarat(x, w, h, G, keUV, o = {}) { const P = haluskan(G, o.halus ?? 2); x.beginPath(); P.forEach((p, i) => { const [u, v] = keUV(p); i ? x.lineTo(u * w, v * h) : x.moveTo(u * w, v * h); }); x.closePath();
  x.fillStyle = o.isi || 'rgba(214,186,124,.97)'; x.fill(); x.strokeStyle = o.garis || '#4a2e18'; x.lineWidth = o.tebal || 4; x.stroke();
  if (o.riak !== false) { x.strokeStyle = 'rgba(74,46,24,.22)'; x.lineWidth = 1.5; [7, 14].forEach(d => { x.save(); x.beginPath(); P.forEach((p, i) => { const [u, v] = keUV(p); i ? x.lineTo(u * w, v * h) : x.moveTo(u * w, v * h); }); x.closePath(); x.lineWidth = d * 2; x.strokeStyle = `rgba(74,46,24,${.1 - d * .004})`; x.stroke(); x.restore(); }); } }
function lukisTeks(x, teks, X, Y, o = {}) { x.save(); x.translate(X, Y); x.rotate(o.miring || 0); x.fillStyle = o.warna || '#3a2412'; x.textAlign = o.rata || 'center';
  x.font = `${o.gaya || ''} 400 ${o.ukuran || 60}px "Gloock"`; x.fillText(teks, 0, 0); x.restore(); }
function lukisTitik(x, X, Y, o = {}) { x.fillStyle = o.warna || '#7a1e12'; x.beginPath(); x.arc(X, Y, o.r || 10, 0, 7); x.fill(); if (o.cincin) { x.strokeStyle = o.warna || '#7a1e12'; x.lineWidth = 3; x.beginPath(); x.arc(X, Y, o.r * 2.2 || 22, 0, 7); x.stroke(); } }
function lukisVinyet(x, w, h) { const g = x.createRadialGradient(w / 2, h / 2, h * .3, w / 2, h / 2, w * .62); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(90,55,20,.55)'); x.fillStyle = g; x.fillRect(0, 0, w, h); }
const diPetaUV = (u, v, y = 0, P = PETA_POS, w = PETA_W, d = PETA_D) => V3(P.x + (u - .5) * w, y, P.z + (v - .5) * d);

/* ---------- map proyek manila + stempel (teks bebas) ---------- */
function mapProyek(judul, stempel = 'DIBATALKAN', o = {}) { const G = new THREE.Group(); SET_MEJA.add(G);
  const lukisMap = (x, w, h) => { const r = rng(44); x.fillStyle = '#C8A86A'; x.fillRect(0, 0, w, h); for (let k = 0; k < 3000; k++) { x.fillStyle = `rgba(${r() < .5 ? '90,60,20' : '255,240,200'},${r() * .05})`; x.fillRect(r() * w, r() * h, 2 + r() * 10, 2 + r() * 10); }
    x.fillStyle = '#efe6d0'; x.fillRect(w * .08, h * .1, w * .62, h * .14); x.fillStyle = '#2a2018'; x.font = '400 38px "Courier New",monospace'; x.textAlign = 'left'; x.fillText(judul, w * .1, h * .19);
    x.strokeStyle = 'rgba(60,40,20,.35)'; x.lineWidth = 2; for (let k = 0; k < 6; k++) { x.beginPath(); x.moveTo(w * .1, h * (.4 + k * .08)); x.lineTo(w * (.5 + (k % 3) * .12), h * (.4 + k * .08)); x.stroke(); } };
  const lukisCap = (x, w, h) => { const r = rng(45); x.clearRect(0, 0, w, h); x.save(); x.translate(w / 2, h / 2); x.strokeStyle = o.warnaCap || 'rgba(176,32,24,.88)'; x.lineWidth = 10; x.strokeRect(-300, -88, 600, 176); x.lineWidth = 3; x.strokeRect(-284, -72, 568, 144);
    x.fillStyle = o.warnaCap || 'rgba(176,32,24,.9)'; x.font = `800 ${Math.min(98, 540 / (stempel.length * .6)) | 0}px "Schibsted Grotesk",sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(stempel, 0, 6);
    x.globalCompositeOperation = 'destination-out'; for (let k = 0; k < 1100; k++) { x.fillStyle = `rgba(0,0,0,${r() * .5})`; x.fillRect(-310 + r() * 620, -95 + r() * 190, 2 + r() * 6, 2 + r() * 5); } x.restore(); };
  const tM = kanvasTex(768, 576, lukisMap), tC = kanvasTex(640, 200, lukisCap); _LUKIS.push(() => { lukisMap(tM.image.getContext('2d'), 768, 576); tM.needsUpdate = true; lukisCap(tC.image.getContext('2d'), 640, 200); tC.needsUpdate = true; });
  const mS = mStd('#B89858', .85);
  tambah(new THREE.BoxGeometry(.32, .004, .24), [mS, mS, mStd('#ffffff', .8, 0, {map: tM}), mS, mS, mS], 0, .006, 0, G);
  tambah(new THREE.BoxGeometry(.31, .006, .235), mStd('#efe8d8', .9), .004, .002, .003, G); tambah(new THREE.BoxGeometry(.09, .003, .025), mS, -.08, .005, -.13, G);
  const cap = new THREE.Mesh(new THREE.PlaneGeometry(.3, .094), new THREE.MeshStandardMaterial({map: tC, transparent: true, roughness: .9, depthWrite: false})); cap.rotation.x = -Math.PI / 2; cap.renderOrder = 2; cap.position.set(.01, .0095, .025); cap.rotation.z = .18; G.add(cap);
  G.userData.cap = u => { cap.visible = u > 0; cap.scale.setScalar(1.7 - .7 * E.out(clamp(u))); cap.material.opacity = clamp(u); }; G.userData.cap(0); return G; }

/* ---------- karakter seri (engine chars3d + aturan motion-shorts-3d) ---------- */
const YC = window.YTChars, TOKOH = {};
const VAR = (b, o) => Object.assign({}, YC.LOOKS[b], o);
function buatTokoh(D) { for (const k in D) { const [look, h, dim, induk] = D[k], c = YTChars3D.make(THREE, look, h, {hull: true, dim}), tint = C('#FFE6CC').multiplyScalar(dim * (h > 1 ? .7 : .8));
    c.root.traverse(m => { if (!m.material || Array.isArray(m.material)) return; const mt = m.material;
      if (mt.map) { mt.map.encoding = THREE.sRGBEncoding; mt.map.needsUpdate = true; }
      if (mt.matcap) { mt.matcap.encoding = THREE.sRGBEncoding; mt.matcap.needsUpdate = true; }
      if (mt.isMeshBasicMaterial && mt.map) mt.color.copy(tint);
      else if (mt.color && !mt.userData.lin) { mt.color.convertSRGBToLinear(); mt.userData.lin = 1; }   /* r128: hex chars3d = sRGB → linear, kalau tidak warna baju terangkat pucat */
      mt.needsUpdate = true; });
    c.root.visible = false; c.h = h; c.seed = (Object.keys(TOKOH).length + 1) * 2.39 % 11.2; (induk || SET_MEJA).add(c.root); TOKOH[k] = c; } return TOKOH; }
const backOut = k => { k = Math.min(1, Math.max(0, k)); const c1 = 1.70158; return 1 + (c1 + 1) * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };
const anticK = u => { if (u <= 0) return 0; if (u >= 1) return 1; if (u < .22) { const k = u / .22; return -.14 * k * k * (3 - 2 * k); } return -.14 + 1.14 * backOut((u - .22) / .78); };
const POSE_KEYS = ['expr', 'armL', 'armR', 'handL', 'handR', 'look', 'fwdL', 'fwdR'];
const lerpPose = (a, b, k) => { const o = Object.assign({}, b); for (const key of POSE_KEYS) { const va = a[key], vb = b[key];
  if (Array.isArray(va) && Array.isArray(vb) && va.length === vb.length) o[key] = vb.map((x, i) => va[i] + (x - va[i]) * k);
  else if (typeof va === 'number' && typeof vb === 'number') o[key] = va + (vb - va) * k; else if (va !== undefined && k < .3) o[key] = va; } return o; };
const HOSTST = {point: {expr: 'smirk', armL: [1.5, .1], handL: 'point', armR: [.25, .2], handR: 'baton', fwdL: 0, fwdR: 0}, stern: {expr: 'stern', armL: [.12, .1], armR: [.25, .2], handR: 'baton', fwdL: 0, fwdR: 0},
  worried: {expr: 'worried', armL: [1.5, .1], handL: 'point', armR: [.25, .2], handR: 'baton', fwdL: 0, fwdR: 0}, open: {expr: 'smirk', armR: [1.4, .5], handR: 'open', armL: [.25, .2], handL: 'baton', fwdL: 0, fwdR: 0},
  hook: {expr: 'smirk', armR: [2.6, 1.6], handR: 'point', armL: [.25, .2], handL: 'baton', fwdL: 0, fwdR: 0}, wink: {expr: 'wink', armR: [1.6, 1.6], handR: 'fist', armL: [.2, .2], fwdL: 0, fwdR: 0},
  jalan: {expr: 'smirk', armL: [.12, .1], armR: [.25, .2], handR: 'baton', fwdL: 0, fwdR: 0}, kaget: {expr: 'shock', armL: [1.2, .6], armR: [1.2, .6], fwdL: 0, fwdR: 0},
  senang: {expr: 'happy', armR: [1.4, .5], handR: 'open', armL: [.25, .2], handL: 'baton', fwdL: 0, fwdR: 0}};
const PANIK = {expr: 'shock', armL: [2.7, .5], armR: [2.7, .5], fwdL: 0, fwdR: 0}, BERDIRI = {expr: 'smirk', armL: [.12, .1], armR: [.12, .1], fwdL: 0, fwdR: 0},
  TUNJUK = {expr: 'happy', armL: [.12, .1], armR: [1.6, .4], handR: 'point', fwdL: 0, fwdR: .3}, KAGET = {expr: 'shock', armL: [1.2, .6], armR: [1.2, .6], fwdL: 0, fwdR: 0},
  CEMAS = {expr: 'worried', armL: [.3, .2], armR: [.3, .2], fwdL: 0, fwdR: 0}, TIARAP = {expr: 'shock', armL: [2.9, .25], armR: [2.9, .25], fwdL: 0, fwdR: 0},
  TEPUK = {expr: 'happy', armL: [1.1, .1], armR: [1.1, .1], fwdL: .5, fwdR: .5}, RAHASIA = {expr: 'smirk', armL: [.12, .1], armR: [2.2, .05], handR: 'point', fwdL: 0, fwdR: .2},
  TEGAS = {expr: 'stern', armL: [.12, .1], armR: [.12, .1], fwdL: 0, fwdR: 0}, SENANG = {expr: 'happy', armL: [.3, .2], armR: [.3, .2], fwdL: 0, fwdR: 0},
  ANGKAT = {expr: 'happy', armL: [2.5, .4], armR: [2.5, .4], fwdL: 0, fwdR: 0}, BAWA = {expr: 'smirk', armL: [.9, .1], armR: [.9, .1], fwdL: .8, fwdR: .8},
  TELEPON = {expr: 'stern', armL: [.12, .1], armR: [2.4, 2.2], handR: 'fist', fwdL: 0, fwdR: 0}, BINGUNG = {expr: 'worried', armL: [.4, .3], armR: [2.6, 2.0], handR: 'open', fwdL: 0, fwdR: 0};
/* ---------- gerak CozyClay (assets/gerak, tools/cozyclay; opt-in per episode: window.GERAK_CC = true) ----------
   jalan/diam: siklus klip (fase dari jarak tempuh) · gestur: pose akhir TETAP pose episode, hanya perpindahannya memakai profil waktu
   CozyClay (bahu dulu, siku menyusul, badan ikut) · aksi badan penuh: klipTokoh(). Tanpa flag → perilaku lama persis. */
const CC = () => !!window.GERAK_CC && !!(window.GERAK_LIB || {}).jalan;
const _gS = (a, k) => { const x = Math.max(0, Math.min(1, k)) * (a.length - 1), i = Math.min(a.length - 2, Math.floor(x)); return a[i] + (a[i + 1] - a[i]) * (x - i); };
const _gPick = (tg, from, hd, both) => both && tg[0] > 2 ? 'g-dua-naik' : tg[0] < from[0] - .3 ? 'g-turun' : hd === 'point' ? 'g-tunjuk' : tg[0] > 1.2 && tg[1] > 1.2 ? (hd === 'fist' ? 'g-kepal' : 'g-kepala') : 'g-buka';
/* profil gestur hasil panggang kasar (rasio sudut: loncat −0,66→0,45 dalam 1 frame; g-dua-naik siku ±38 karena pembagi ≈ 0; g-turun bahu 0,47→−0,6→0,37).
   Dipakai sebagai kurva WAKTU saja: dibatasi −0,1…1,15, dibuat selalu maju (regresi isotonik / pool-adjacent-violators) → tidak ada lengan
   naik-turun dua kali karena data rusak, tempo aslinya (cepat di awal / lambat) tetap; lalu perubahan ≤ 0,14 per sampel, 2× rata-rata 3 titik, ujung 0 → 1. */
const _gHalus = a => { const w = a.map(x => Math.max(-.1, Math.min(1.15, x))), B = [];
  for (const x of w) { B.push([x, 1]); while (B.length > 1 && B[B.length - 2][0] > B[B.length - 1][0]) { const q = B.pop(), r = B.pop(); B.push([(r[0] * r[1] + q[0] * q[1]) / (r[1] + q[1]), r[1] + q[1]]); } }
  let v = []; for (const [m, n] of B) for (let i = 0; i < n; i++) v.push(m); v[0] = 0; v[v.length - 1] = 1;
  for (let i = 1; i < v.length; i++) v[i] = v[i - 1] + Math.max(-.14, Math.min(.14, v[i] - v[i - 1]));
  for (let r = 0; r < 2; r++) v = v.map((x, i) => i === 0 || i === v.length - 1 ? x : (v[i - 1] + 2 * x + v[i + 1]) / 4);
  const e = v[v.length - 1]; return v.map((x, i) => x + (1 - e) * i / (v.length - 1)); };
const _gProf = P => P.__h || (P.__h = {bahu: _gHalus(P.profil.bahu), siku: _gHalus(P.profil.siku), badan: P.profil.badan, besar: P.profil.besar});
const gesturCC = (A, B, dt) => { const L = window.GERAK_LIB, T = (p, s) => { const a = p['arm' + s] || [.12, .1]; return [a[0], a[1], p['fwd' + s] || 0]; }, tor = [0, 0, 0], o = Object.assign({}, B);
  const lomp = s => Math.max(...T(B, s).map((v, i) => Math.abs(v - T(A, s)[i]))) > .3, jL = lomp('L'), jR = lomp('R'), k0 = anticK(Math.min(1, dt / .42));
  for (const s of ['L', 'R']) { const fr = T(A, s), tg = T(B, s), hA = A['hand' + s], hB = B['hand' + s]; let v, h;
    const P = (s === 'L' ? jL : jR) ? L[_gPick(tg, fr, hB || 'mitt', jL && jR)] : null;
    if (P && P.profil) { const H = _gProf(P), besar = H.besar || 1, mag = Math.abs(tg[0] - fr[0]) + .5 * Math.abs(tg[1] - fr[1]), amp = Math.min(1.2, mag / besar);
      const dur = (P.f.length - 1) / 24 * Math.max(.75, Math.min(1.25, Math.sqrt(mag / besar))), k = dt / dur, pb = _gS(H.bahu, k), pe = _gS(H.siku, k);
      v = [fr[0] + (tg[0] - fr[0]) * pb, fr[1] + (tg[1] - fr[1]) * pe, fr[2] + (tg[2] - fr[2]) * pb]; h = pb < .5 ? hA : hB;
      if (k < 1 && !(s === 'R' && jL)) { const sg = s === 'L' ? 1 : -1, b = P.profil.badan; tor[0] += _gS(b[0], k) * amp; tor[1] += sg * _gS(b[1], k) * amp; tor[2] += sg * _gS(b[2], k) * amp; } }
    else { v = fr.map((x, i) => x + (tg[i] - x) * k0); h = k0 < .3 ? hA : hB; }
    o['arm' + s] = [v[0], v[1]]; o['fwd' + s] = v[2]; if (h !== undefined) o['hand' + s] = h; else delete o['hand' + s]; }
  if (k0 < .3 && A.expr) o.expr = A.expr; return {pose: o, tor}; };
const poseAt = (J, t) => { let i = -1; for (let k = 0; k < J.length; k++) if (t >= J[k][0]) i = k; if (i <= 0) return {pose: J[0][1], since: i < 0 ? 0 : t - J[0][0]};
  if (CC()) { const A = i > 1 ? poseAt(J.slice(0, i), J[i][0]).pose : J[0][1];   /* mulai dari pose SAAT ITU (transisi sebelumnya bisa belum selesai) → tidak meloncat */
    const g = gesturCC(A, J[i][1], t - J[i][0]); return {pose: g.pose, since: t - J[i][0], tor: g.tor}; }
  const u = (t - J[i][0]) / .42; return {pose: u >= 1 ? J[i][1] : lerpPose(J[i - 1][1], J[i][1], anticK(u)), since: t - J[i][0]}; };
/* jalur: P = [[t, x, z], …] atau fungsi t → [x, z] (lintasan yang dihitung episode; fase langkah dari jarak tempuh yang diintegrasi).
   Mode lama (tanpa GERAK_CC) memperlakukan lintasan fungsi seperti dulu: tanpa langkah. */
/* panjang langkah (m dunia) tokoh c di kecepatan v: campuran jalan / jalan cepat / lari persis seperti chars3d → fase bersama */
const _sm = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
const langkahCC = (c, v) => { const L = window.GERAK_LIB, sk = c.skala, vXB = v / sk, cF = L['jalan-cepat'] ? _sm((vXB - 1.25) / .4) : 0, cL = L.lari ? _sm((vXB - 3.1) / .5) : 0;
  let p = L.jalan.panjang * (1 - cF) + (cF ? L['jalan-cepat'].panjang * cF : 0); if (cL) p = p * (1 - cL) + L.lari.panjang * cL; return Math.max(p * sk, v / 2.1); };   /* irama ≤ 2,1 siklus/dtk: kaki tokoh pendek → lari tidak kesetanan */
/* fase langkah (siklus) = ∫ jarak / langkah(v) dari u0 sampai t, grid .04 dtk tetap (dari u0) → fase konsisten antar frame; pos(u) → [x, z].
   Tiap "lari" gerak (sampai tokoh berhenti) panjang langkahnya disetel sedikit (±25%) supaya fase saat berhenti jatuh di posisi kaki sejajar
   (fase .08 / .60 klip jalan) → tokoh tidak membeku di tengah langkah lalu kakinya ditarik rapat mendadak. Lari yang belum selesai diintip ke depan. */
const _LEWAT = [.08, .60], _jepret = x => { const n = Math.floor(x); let b = x, e = 9; for (const o of [_LEWAT[0] - 1, _LEWAT[1] - 1, ..._LEWAT, _LEWAT[0] + 1]) { const y = n + o; if (Math.abs(y - x) < e) { e = Math.abs(y - x); b = y; } } return b; };
const faseCC = (pos, u0, t, sf) => { const H = .04, eps = 1e-4, ZONA = 1.2; let C = 0, p = pos(u0), u = u0, R = [], henti = false;
  /* grid tetap dari u0 (bukan dari t) → total lari sama persis di tiap frame. Koreksi ke fase kaki-sejajar disebar ke langkah 1,2 dtk
     terakhir sebelum berhenti (sebanding jarak) → lari panjang tidak bergeser fase saat titik berhentinya baru terlihat. */
  const tutup = upTo => { let raw = 0, z = 0, zD = 0, dn = 0; const uE = R.length ? R[R.length - 1][0] : 0;
    for (const [uu, df] of R) { raw += df; const inZ = uu > uE - ZONA, part = uu + H <= upTo ? 1 : uu < upTo ? (upTo - uu) / H : 0; dn += df * part; if (inZ) { z += df; zD += df * part; } }
    const D = raw < .15 ? 0 : _jepret(C + raw) - (C + raw); return {akhir: C + raw + D, kini: C + dn + (z > 1e-9 ? D * zD / z : 0)}; };
  while (u < t + 12) { const un = u + H, q = pos(un), d = Math.hypot(q[0] - p[0], q[1] - p[1]);
    if (d > eps) R.push([u, d / sf(d / H)]);
    else if (u >= t) { henti = true; break; }                /* lari yang sedang berjalan berhenti di depan (intip) */
    else if (R.length) { C = tutup(1e9).akhir; R = []; }      /* lari selesai sebelum t → fase berhenti di posisi kaki sejajar */
    p = q; u = un; if (u >= t && !R.length) break; }
  if (!R.length) return C;
  if (henti) return tutup(t).kini;
  let dn = 0; for (const [uu, df] of R) dn += df * (uu + H <= t ? 1 : uu < t ? (t - uu) / H : 0); return C + dn; };   /* belum berhenti dalam 12 dtk: tanpa koreksi */
/* kecepatan untuk campuran jalan ↔ diam: rata-rata ±0,2 dtk → mulai & berhenti melangkah memudar ±0,4 dtk, bukan sekejap */
const spRata = pos => t => { const a = pos(t - .2), b = pos(t + .2); return Math.hypot(b[0] - a[0], b[1] - a[1]) / .4; };
const jalurF = (f, t, h, sf) => { const [x, z] = f(t), a = f(t - .03), b = f(t + .03), sp = Math.hypot(b[0] - a[0], b[1] - a[1]) / .06, spB = spRata(f)(t);
  let dist = 0, u0 = Math.max(0, t - 12), p = f(u0); for (let u = u0 + .04; u < t; u += .04) { const q = f(u); dist += Math.hypot(q[0] - p[0], q[1] - p[1]); p = q; } dist += Math.hypot(x - p[0], z - p[1]);
  const cc = CC(), sk = h / 1.9; return {x, z, ph: cc ? Math.PI * dist / (.52 * sk) : 0, vv: cc ? Math.min(1, sp / (1.15 * sk)) : 0, q: 0, dir: sp > 1e-3 ? Math.atan2(b[0] - a[0], b[1] - a[1]) : 0, sp: cc ? spB : 0, dist,
    fase: cc && sf ? faseCC(f, 0, t, sf) : undefined}; };
const jalur = (P, t, h, sf) => { if (typeof P === 'function') return jalurF(P, t, h, sf); const ez = k => k * k * (3 - 2 * k), pos = tt => { if (tt <= P[0][0]) return [P[0][1], P[0][2], 0];
    let d = 0; for (let i = 0; i < P.length - 1; i++) { const [t0, x0, z0] = P[i], [t1, x1, z1] = P[i + 1], L = Math.hypot(x1 - x0, z1 - z0);
      if (tt < t1) { const k = ez((tt - t0) / (t1 - t0)); return [x0 + (x1 - x0) * k, z0 + (z1 - z0) * k, d + L * k]; } d += L; }
    const q = P[P.length - 1]; return [q[1], q[2], d]; };
  const [x, z, dist] = pos(t), a = pos(t - .03), b = pos(t + .03), sp = Math.hypot(b[0] - a[0], b[1] - a[1]) / .06, sk = h / 1.9;
  let dir = 0, stop = -9; for (let i = 0; i < P.length - 1; i++) { const dx = P[i + 1][1] - P[i][1], dz = P[i + 1][2] - P[i][2]; if (Math.hypot(dx, dz) > 1e-5) { if (t >= P[i][0]) dir = Math.atan2(dx, dz); if (t >= P[i + 1][0]) stop = P[i + 1][0]; } }
  const tau = t - stop, q = tau > 0 && tau < 1.2 ? Math.exp(-5 * tau) * Math.cos(13 * tau) : 0;
  const tA = P[0][0], tZ = P[P.length - 1][0], gerakP = P.some(q => q[1] !== P[0][1] || q[2] !== P[0][2]);
  return {x, z, ph: Math.PI * dist / (.52 * sk), vv: Math.min(1, sp / (1.15 * sk)), q, dir, sp: sf ? spRata(pos)(t) : sp, dist,
    fase: sf && gerakP ? faseCC(u => pos(u), tA, Math.max(tA, t), sf) : sf ? 0 : undefined}; };
const kedip = t => { const per = 1.4, k = t % per, i = Math.floor(t / per), off = ((Math.sin(i * 12.9898) * 43758.5453 % 1) + 1) % 1 * .9; return Math.abs(k - off) < .035; };
const bicara = t => KT.some(k => t >= k.t0 && t <= (k.t1 || k.t0 + .3)) ? +(.25 + .75 * Math.abs(Math.sin(t * 15.7))).toFixed(1) : 0;
const pasang = (c, y, P, J, t, o = {}) => { const m = jalur(P, t, c.h, CC() && c.skala ? v => langkahCC(c, v) : null), camY = Math.atan2(cam.position.x - m.x, cam.position.z - m.z);
  const face = o.face !== undefined ? o.face : camY + (o.belok || 0); let d = m.dir - face; d = Math.atan2(Math.sin(d), Math.cos(d));
  const yaw = face + (CC() ? .62 * Math.tanh(d / .62) : Math.max(-.62, Math.min(.62, d))) * (CC() ? _sm(m.sp / (1.15 * c.h / 1.9) * 1.4) : Math.min(1, m.vv * 1.4));   /* GERAK_CC: bobot dari kecepatan rata → badan berbalik ke kamera tanpa sentakan di akhir langkah */
  const {pose, since, tor} = poseAt(J, t); let wind = Math.sin(t * 1.7) * .8; if (since < 2.2) wind += 1.7 * Math.exp(-since * 2.8) * Math.sin(since * 10 + .5);
  c.root.visible = true; c.root.position.set(m.x, y, m.z); c.root.rotation.y = yaw;
  c.pose({t, ph: m.ph, vv: m.vv, q: m.q, ant: o.ant ? o.ant(t) : 0, jongkok: o.jongkok ? o.jongkok(t) : 0, condong: (o.condong || 0) * m.vv, headYaw: Math.max(-.5, Math.min(.5, Math.atan2(Math.sin(camY - yaw), Math.cos(camY - yaw)) * .45)) + (o.lirik ? o.lirik(t) : 0),
    st: Object.assign({blink: kedip(t + m.x * 7), talk: o.talk ? bicara(t) : 0, wind: +wind.toFixed(2)}, pose),
    gerak: CC() ? {v: o.melayang ? 0 : m.sp, jarak: m.dist, fase: m.fase, seed: c.seed || 0} : null, torsoAdd: tor || null, simpanK: o.simpanK});
  c.root.updateMatrixWorld(true); return m; };
/* aksi badan penuh dari klip CozyClay (duduk, duduk-tulis, angkat, gali, tiarap, …) di titik pijak (x, z), mulai t0.
   'sekali' ditahan di pose akhir, 'diam'/'siklus' diulang; nama berakhiran '<' diputar mundur ('duduk<' = berdiri).
   Kembali false kalau GERAK_CC mati / klip tidak ada / di luar rentang → pemanggil memakai tokoh() biasa. Kursi ±0,42·skala di belakang titik pijak. */
const klipTokoh = (k, nama0, t0, x, z, J, t, o = {}) => { if (!CC()) return false; const c = TOKOH[k], rev = nama0.endsWith('<'), nama = rev ? nama0.slice(0, -1) : nama0, D = window.GERAK_LIB[nama];
  if (!D || !c.skala) return false; const F = c._kf && c._kf.n === nama ? c._kf.f : (c._kf = {n: nama, f: YTChars3D.clip(D)}).f, dur = (D.f.length - 1) / (D.fps || 24), tt0 = t - t0;
  if (rev ? tt0 > dur : tt0 < 0) return false; const tt = rev ? dur - Math.max(0, tt0) : tt0;
  const camY = Math.atan2(cam.position.x - x, cam.position.z - z), face = o.face !== undefined ? o.face : camY;
  const K = F(D.jenis === 'sekali' || rev ? Math.min(tt, dur) : (tt % dur + dur) % dur), sk = c.skala, cs = Math.cos(face), sn = Math.sin(face);
  const wx = x + (K.x * cs + K.z * sn) * sk, wz = z + (-K.x * sn + K.z * cs) * sk, yaw = face + K.yaw;
  c.root.rotation.order = 'YXZ'; c.root.rotation.set(0, yaw, 0); c.root.visible = true; c.root.position.set(wx, o.y !== undefined ? o.y : TANAH(wx, wz), wz);
  const {pose} = poseAt(J, t), st = Object.assign({blink: kedip(t + x * 7), talk: o.talk ? bicara(t) : 0, wind: +(Math.sin(t * 1.7) * .8).toFixed(2)}, pose);
  if (o.lengan !== 'pose') { if (K.tangan.handL) st.handL = K.tangan.handL; if (K.tangan.handR) st.handR = K.tangan.handR; }
  c.pose({t, ph: 0, vv: 0, q: 0, ant: 0, jongkok: 0, condong: 0, headYaw: Math.max(-.5, Math.min(.5, Math.atan2(Math.sin(camY - yaw), Math.cos(camY - yaw)) * .45)), clip: K, st, clipDari: o.dariK, clipW: o.dariK && o.masuk ? _sm(tt0 / o.masuk) : 1, lenganKlip: o.lengan === 'pose' ? false : o.lenganMasuk ? _sm(tt0 / o.lenganMasuk) : true});
  c.root.updateMatrixWorld(true); return true; };
/* tinggi & jarak tangan (m, ruang tokoh) di frame pertama klip → untuk menaruh meja/mesin tik/peti di depan tokoh yang duduk */
const posisiTangan = (k, nama) => { const c = TOKOH[k], D = (window.GERAK_LIB || {})[nama]; if (!D || !c.skala) return null; const r = c.root, p0 = r.position.clone(), q0 = r.quaternion.clone(), v0 = r.visible;
  r.position.set(0, 0, 0); r.rotation.set(0, 0, 0); c.pose({t: 0, ph: 0, vv: 0, q: 0, ant: 0, clip: YTChars3D.clip(D)(0), st: {}}); r.updateMatrixWorld(true);
  const a = r.worldToLocal(c.handPos(0)), b = r.worldToLocal(c.handPos(1)); r.position.copy(p0); r.quaternion.copy(q0); r.visible = v0; c._kf = null;
  return {y: (a.y + b.y) / 2, maju: (a.z + b.z) / 2, lebar: Math.abs(a.x - b.x)}; };
/* tokoh di dunia: tinggi dari TANAH (atau o.y), tiarap bertahap opsional */
const _mulai = (f, a, b) => { if (!(f(b) > 0)) return null; if (f(a) > 0) return a; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (f(m) > 0) b = m; else a = m; } return b; };
const tokoh = (k, P, J, t, o = {}) => { const c = TOKOH[k];
  /* GERAK_CC: tiarap = klip CozyClay 'tiarap' (jongkok → jatuh ke depan → telungkup) dari titik & arah tokoh saat mulai */
  if (o.tiarap && CC()) { const ts = _mulai(o.tiarap, 0, t + 3);
    if (ts !== null) { const A = .45, P0 = P;   /* lintasan berjalan/lari: melambat .45 dtk lalu berhenti tepat saat mulai tiarap → klip mulai dari diam */
      if (typeof P0 === 'function') P = u => { const r = u - ts + A; return P0(r <= 0 ? u : r < A ? ts - A + r - r * r / (2 * A) : ts - A / 2); };
      if (t >= ts) { const sK = {}, m0 = pasang(c, 0, P, J, ts, Object.assign({}, o, {simpanK: sK})), p = c.root.position, yaw = c.root.rotation.y, x = p.x, z = p.z;
        if (klipTokoh(k, 'tiarap', ts, x, z, J, t, {face: yaw, y: o.y !== undefined ? o.y : TANAH(x, z), lenganMasuk: .35, dariK: sK.K, masuk: .3})) return m0; } } }
  c.root.rotation.order = 'YXZ'; const kt2 = o.tiarap ? o.tiarap(t) : 0, a = clamp(kt2 / .35), b = E.io(clamp((kt2 - .35) / .65));
  const o2 = kt2 > 0 ? Object.assign({}, o, {jongkok: () => .85 * a * (1 - b) + (o.jongkok ? o.jongkok(t) : 0)}) : o;
  const m = pasang(c, 0, P, J, t, o2); const p = c.root.position, yaw = c.root.rotation.y;
  const y = o.y !== undefined ? o.y : TANAH(p.x, p.z); c.root.rotation.x = 1.45 * b; p.x += Math.sin(yaw) * .45 * b; p.z += Math.cos(yaw) * .45 * b; p.y = y + .1 * b; c.root.updateMatrixWorld(true); return m; };
const kabur = (x, z, dx, dz, tLari, v = 3.4) => { if (CC()) v *= .8; const L = Math.hypot(dx, dz), T = L / v;
  /* GERAK_CC: lintasan fungsi — percepat .8 dtk, lari rata, melambat .8 dtk → langkah lari menyambung (tanpa puncak 1,5× smoothstep) */
  if (CC()) { const A = .8; return u => { const r = u - tLari, s = r <= 0 ? 0 : r < A ? v * r * r / (2 * A) : r < T ? v * (r - A / 2) : r < T + A ? L - v * (T + A - r) ** 2 / (2 * A) : L; return [x + dx * s / L, z + dz * s / L]; }; }
  return [[0, x, z], [tLari, x, z], [tLari + T, x + dx, z + dz]]; };
/* Opa di meja: masuk dari sisi (dari = -1 kiri / 1 kanan) lalu berdiri di x, bicara */
/* ease kecepatan rata (trapesium): naik & turun r bagian, tengah konstan → langkah jalan stabil tanpa puncak kecepatan */
const rata = (k, r = .25) => { k = Math.max(0, Math.min(1, k)); return k < r ? k * k / (2 * r * (1 - r)) : k > 1 - r ? 1 - (1 - k) * (1 - k) / (2 * r * (1 - r)) : (k - r / 2) / (1 - r); };
const opaMeja = (t, t0, J, o = {}) => { const dari = o.dari ?? -1, x = o.x ?? (dari < 0 ? -.34 : .42), z = o.z ?? -.95;
  /* GERAK_CC: kecepatan rata (naik/turun 25%) dalam 1,7 dtk → langkah tenang (puncak ±1 m/s), tidak memuncak ke jalan cepat/lari kecil seperti smoothstep */
  const tr = rata;
  const P = o.diam ? [[0, x, z]] : CC() ? u => [lerp(dari * 1.6, x, tr((u - t0) / 1.7)), z] : [[t0, dari * 1.6, z], [t0 + 1.4, x, z]];
  return pasang(TOKOH.opa, -.8, P, o.diam ? J : [[0, HOSTST.jalan]].concat(J), t, {talk: 1, belok: o.belok ?? (dari < 0 ? .25 : -.2)}); };

/* ---------- alat kamera ---------- */
const TA = i => ADEGAN[i][0], AK = i => i + 1 < ADEGAN.length ? ADEGAN[i + 1][0] : TOTAL, IX = n => ADEGAN.findIndex(a => a[1] === n);
const TAn = n => TA(IX(n)), AKn = n => AK(IX(n));
const antara = (t, a, b) => E.io(clamp((t - a) / (b - a)));
const L3 = (A, B, k) => A.map((v, i) => v + (B[i] - v) * k);
const geser = (a, b, pA, pB, sA, sB, fov = 40) => t => { const k = antara(t, a, b); return {p: L3(pA, pB, k), s: L3(sA, sB, k), fov}; };
/* orbit: kamera memutar pusat c sejauh r, sudut a0→a1 (rad, 0 = +z), tinggi h0→h1 */
const orbit = (a, b, c, r, a0, a1, h0, h1, fov = 40, lihatY = 0) => t => { const k = antara(t, a, b), u = lerp(a0, a1, k), hh = lerp(h0, h1, k);
  return {p: [c[0] + Math.sin(u) * r, c[1] + hh, c[2] + Math.cos(u) * r], s: [c[0], c[1] + lihatY, c[2]], fov}; };
/* ikut objek: posFn(t) → [x,y,z]; kamera di offset off (dunia), lihat ke objek + lihat */
const ikut = (posFn, off, lihat = [0, 0, 0], fov = 40) => t => { const p = posFn(t); return {p: [p[0] + off[0], p[1] + off[1], p[2] + off[2]], s: [p[0] + lihat[0], p[1] + lihat[1], p[2] + lihat[2]], fov}; };
const tetap = (p, s, fov = 40) => () => ({p, s, fov});
/* bidikan meja baku */
const mejaLebar = (a, b, fov = 44) => geser(a, b, [.12, .98, 2.5], [.06, .92, 2.3], [-.22, .3, -.2], [-.2, .28, -.1], fov);
const mejaPeta = (a, b, s = [0, 0, .5], fov = 44) => geser(a, b, [s[0] + .05, .86, s[2] + .62], [s[0] + .04, .76, s[2] + .52], s, s, fov);
const mejaDekat = (a, b, s, fov = 40) => geser(a, b, [s[0] + .3, s[1] + .32, s[2] + .78], [s[0] + .22, s[1] + .28, s[2] + .68], s, s, fov);
const bidikanDari = B => t => { let i = 0; while (i < B.length - 1 && t >= B[i + 1][0]) i++; return B[i][1](t); };

/* ---------- asap partikel (titik bertekstur, shader) ---------- */
const texAsap = kanvasTex(128, 128, (x, w, h) => { const r = rng(3); for (let k = 0; k < 18; k++) { const g = x.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.save(); x.translate(32 + r() * 64, 32 + r() * 64); x.scale(18 + r() * 26, 18 + r() * 26); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 1, 0, 7); x.fill(); x.restore(); } });
const buatAsap = (n, induk, o = {}) => { const g = new THREE.BufferGeometry(), P = new Float32Array(n * 3), A = new Float32Array(n * 2);
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('ua', new THREE.BufferAttribute(A, 2));
  const m = new THREE.ShaderMaterial({transparent: true, depthWrite: false, blending: o.aditif ? THREE.AdditiveBlending : THREE.NormalBlending, uniforms: {map: {value: texAsap}, uWarna: {value: C(o.warna || '#D8D4CC').multiplyScalar(o.aditif ? 1.3 : 1)}, uSkala: {value: H * .5}},
    vertexShader: 'attribute vec2 ua;varying float vA;uniform float uSkala;void main(){vA=ua.y;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=ua.x*uSkala/max(-mv.z,.1);gl_Position=projectionMatrix*mv;}',
    fragmentShader: 'uniform sampler2D map;uniform vec3 uWarna;varying float vA;void main(){vec4 c=texture2D(map,gl_PointCoord);gl_FragColor=vec4(uWarna,c.a*vA);}'});
  const p = new THREE.Points(g, m); p.frustumCulled = false; induk.add(p); const S0 = Array.from({length: n}, () => [R(), R(), R(), R()]); return {p, g, P, A, S0, n}; };
/* pancaran asap kontinu: sumber(tb, i) → [x,y,z] atau null (mati). o: umur, naik, sebar, ukuran, alfa, angin [ax, az] */
function semburAsap(A, t, sumber, o = {}) { const hidup = o.umur || 3, an = o.angin || [0, 0];
  for (let i = 0; i < A.n; i++) { const [a, b, c, d] = A.S0[i], umur = (t + a * hidup) % hidup, tb = t - umur, src = tb < 0 ? null : sumber(tb, i);
    if (!src) { A.A[i * 2 + 1] = 0; A.P.set([0, -999, 0], i * 3); continue; } const u = umur / hidup, sb = (o.sebar || 1) * (.3 + u * 1.6);
    A.P.set([src[0] + (b - .5) * sb + an[0] * umur, src[1] + (o.naik ?? 1.2) * umur * (.6 + d * .6), src[2] + (c - .5) * sb + an[1] * umur], i * 3);
    A.A[i * 2] = (o.ukuran || 1.5) * (.4 + u * 1.8) * (.6 + d * .8); A.A[i * 2 + 1] = (o.alfa ?? .5) * (1 - u) * Math.min(1, u * 10); }
  A.g.attributes.position.needsUpdate = A.g.attributes.ua.needsUpdate = true; }

/* ---------- teks: label 3D + judul berjadwal ---------- */
const proyeksiDunia = (x, y, z) => { const v = V3(x, y, z).project(cam); return [(v.x * .5 + .5) * W, (-v.y * .5 + .5) * H]; };
const LBL = o => label(Object.assign({warna: PAL.label, font: `'${FONT.sub}'`, ukuran: 54, tebal: 800}, o));
const LABEL = [];   // {L, a, b, di: () => [x,y,z]}
function aturLabel(t) { LABEL.forEach(o => { if (t > o.a - .1 && t < o.b + .4) { const [x, y] = proyeksiDunia(...o.di(t)); o.L.atur(t, o.a, o.b, x, y); } else o.L.atur(t, o.a, o.b); }); }
const JUDUL = [];   // {id:'#tJudul', a, b (null = sampai akhir), y (px), sel: 1 (selubung gelap di belakang), o: {opsi wIn}}
function pasangJudul(tl) { JUDUL.forEach(j => { wIn(tl, $(j.id), j.a, Object.assign({st: .1, b: 16, d: .9}, j.o || {})); if (j.b != null) wOut(tl, $(j.id), j.b); }); }
function aturJudul(t) { let aJ = 0, yJ = AMAN.atas - 40; JUDUL.forEach(j => { $(j.id).style.top = (typeof j.y === 'function' ? j.y() : j.y) + 'px';
  if (!j.sel) return; const k = seg(t, j.a, j.a + .5) * (j.b == null ? 1 : 1 - seg(t, j.b, j.b + .5)); if (k > aJ) { aJ = k; yJ = (typeof j.y === 'function' ? j.y() : j.y) - 100; } });
  Object.assign($('#vJudul').style, {top: yJ + 'px', opacity: aJ}); }
let subY = H * .72;

/* ---------- gambar(t) bersama: EP = {meja: Set, pal(nama), dunia(t, nama), bayang(BK, nama) → [tx,ty,tz,r,jarak], pasca(nama), subY(nama, diMeja), dekat(nama)} ---------- */
function atasBayangan(tx, ty, tz, r, jarak) { const sc = matahari.shadow.camera; if (sc.right !== r || sc.far !== jarak * 2.5) { Object.assign(sc, {left: -r, right: r, top: r, bottom: -r, near: Math.max(.05, jarak * .05), far: jarak * 2.5}); sc.updateProjectionMatrix(); }
  matahari.target.position.set(tx, ty, tz); matahari.position.copy(ARAH_MATAHARI).multiplyScalar(jarak).add(matahari.target.position); }
let BIDIK = () => ({p: [0, 1, 5], s: [0, 1, 0], fov: 40}), EP = {};
/* pengaman kotak hitam: satu titik rusak (NaN/Inf) di gambar mentah ditahan di sini, supaya tidak disebarkan pengabur cahaya. Titik yang sehat tidak berubah.
   Sumbernya tetap wajib dibetulkan: motion/tools/cek-titik.cjs */
{ const R = 'bool rusak(vec3 c){return any(equal(floatBitsToUint(c)&uvec3(0x7f800000u),uvec3(0x7f800000u)));}\n', awal = s => s.replace('void main(){', R + 'void main(){');
  pSalin.fragmentShader = awal(pSalin.fragmentShader).replace('gl_FragColor=texture2D(t,vUv);', 'vec4 c=texture2D(t,vUv);if(rusak(c.rgb))c=vec4(0.,0.,0.,1.);gl_FragColor=c;');
  const a = AKHIR.fragmentShader, b = awal(a).replace('texture2D(tS,vUv-o).b);', 'texture2D(tS,vUv-o).b);if(rusak(c))c=texture2D(tT,vUv).rgb;'); if (b.includes('if(rusak(c))')) AKHIR.fragmentShader = b; else console.warn('pengaman titik rusak tidak terpasang'); }
function gambar(t) {
  const ai = adegan(t), nama = ADEGAN[ai][1], diMeja = EP.meja.has(nama);
  pakaiPalet(diMeja ? 'meja' : EP.pal(nama));
  DUNIA.visible = !diMeja; SET_MEJA.visible = diMeja; kubah.visible = !diMeja && !(EP.tanpaLangit && EP.tanpaLangit(nama));
  UL.uT.value = t;
  const BK = BIDIK(t);
  cam.up.set(0, 1, 0); cam.fov = BK.fov || (diMeja ? 44 : 40); const dk = diMeja ? [.01, 40] : (EP.dekat ? EP.dekat(nama, BK) : [.1, 4000]); cam.near = dk[0]; cam.far = dk[1];
  { const p = BK.p, s = BK.s, j = diMeja ? .002 : (BK.goyang ?? .01);
    cam.position.set(p[0] + nz(t * .4, 1) * j, p[1] + nz(t * .5, 2) * j * .7, p[2] + nz(t * .4, 3) * j); if (!diMeja && !BK.bebas) cam.position.y = Math.max(cam.position.y, TANAH(cam.position.x, cam.position.z) + .15); cam.updateProjectionMatrix(); cam.lookAt(...s); if (BK.miring) cam.rotateZ(BK.miring); }
  cam.updateMatrixWorld();
  if (!diMeja) EP.dunia(t, nama, BK);
  if (diMeja) { animMeja(t); if (EP.mejaAdegan) EP.mejaAdegan(t, nama); atasBayangan(0, 0, .15, 1.1, 8); }
  else atasBayangan(...(EP.bayang ? EP.bayang(BK, nama) : [BK.s[0], BK.s[1], BK.s[2], 24, 70]));
  if (window.KARAKTER) KARAKTER(t, nama);
  aturLabel(t);
  REN.setRenderTarget(RT); REN.render(S, cam);
  pSalin.uniforms.t.value = RT.texture; lewat(pSalin, R2);
  pTerang.uniforms.t.value = R2.texture; pTerang.uniforms.th.value = 1.0; lewat(pTerang, B4a); blur2(B4a, B4b, 1.2); blur2(B4a, B4b, 2.4);
  pSalin.uniforms.t.value = B4a.texture; lewat(pSalin, B8a); blur2(B8a, B8b, 1.6); blur2(B8a, B8b, 3.2);
  const arahK = V3(); cam.getWorldDirection(arahK); let ry = 0;
  if (!diMeja && kubah.visible) { const [sx, sy] = proyeksiDunia(...ARAH_MATAHARI.clone().multiplyScalar(2000).add(cam.position).toArray()); ry = .5 * sstep(.2, .7, arahK.dot(ARAH_MATAHARI));
    if (ry > 0) { pTerang.uniforms.t.value = R2.texture; pTerang.uniforms.th.value = .5; lewat(pTerang, RSIN); pSinar.uniforms.t.value = RSIN.texture; pSinar.uniforms.sp.value.set(sx / W, 1 - sy / H); lewat(pSinar, RRAY); } }
  pSalin.uniforms.t.value = R2.texture; lewat(pSalin, RTS); blur2(RTS, RTSb, 1.5); blur2(RTS, RTSb, 2.5);
  const fokus = proyeksiDunia(...BK.s)[1], U = AKHIR.uniforms, P = Object.assign({tilt: diMeja ? .6 : .4, ex: diMeja ? 1.0 : 1.08, bl: .5, sat: .98, vig: .5, hangat: .4}, EP.pasca ? EP.pasca(nama) : {});
  U.tS.value = RT.texture; U.tB1.value = B4a.texture; U.tB2.value = B8a.texture; U.tR.value = RRAY.texture; U.tT.value = RTS.texture;
  U.ry.value = ry; U.fok.value = 1 - clamp(fokus, 0, H) / H; U.tilt.value = P.tilt; U.ex.value = P.ex; U.bl.value = P.bl; U.sat.value = P.sat; U.vig.value = P.vig; U.hangat.value = P.hangat;
  let g = 1 - sstep(0, .35, t); g = Math.max(g, sstep(TOTAL - .7, TOTAL, t)); BATAS.forEach(b => { g = Math.max(g, .93 * (t < b ? sstep(b - .14, b, t) : 1 - sstep(b, b + .2, t))); });
  U.gelap.value = g; lewat(AKHIR, null);
  aturJudul(t);
  subY = EP.subY ? EP.subY(nama, diMeja) : diMeja ? H * .76 : H * .72;
  Object.assign($('#vSub').style, {top: (subY - 280) + 'px', opacity: t > .4 ? 1 : 0});
}
let BATAS = [];
/* panggil sesudah ADEGAN, BIDIKAN, EP siap */
function seriSiap(namaBab) { BATAS = ADEGAN.slice(1).filter(a => !(EP.sambung && EP.sambung.has(a[1]))).map(a => a[0]);   /* EP.sambung: adegan yang dipotong langsung, tanpa kedip gelap (aksi yang menyambung, akhir gerak lambat) */
  S.traverse(o => { if (o.material) [].concat(o.material).forEach(kabutkan); });
  window.BAB = ADEGAN.map(([t, n]) => [t, namaBab[n] || n]); }
