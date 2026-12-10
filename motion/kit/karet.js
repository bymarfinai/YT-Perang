/* ============ [kit] DEKOI KARET TIUP (seri Opa Jenderal; 002 Ghost Army) ============
   "Balon tapi rapi": panel menggembung di antara jahitan (jahitan sedikit menjepit), alas rata menempel tanah,
   kain karet berbintik berkilap tipis + kerut + tambalan, lumpur tipis di bagian bawah. Diikat tali ke pasak kayu.
   Semua generik: tanpa lambang, nomor, atau tulisan.
   Butuh: THREE, C, V3, rng, kanvasTex, mStd, tambah, clamp, lerp, sstep, envLangit.
   userData tiap dekoi: {badan, laras?, baling?, tali}  — `badan` dipakai fungsi tiup() episode, `tali` boleh disembunyikan. */

/* rata-ratakan normal titik yang posisinya sama (tepi kotak, sambungan lathe) → permukaan mulus tanpa garis */
function lasNormal(g) { g.computeVertexNormals(); const p = g.attributes.position, n = g.attributes.normal, peta = new Map();
  const kunci = i => `${Math.round(p.getX(i) * 2e3)},${Math.round(p.getY(i) * 2e3)},${Math.round(p.getZ(i) * 2e3)}`;
  for (let i = 0; i < p.count; i++) { const k = kunci(i), a = peta.get(k) || [0, 0, 0]; a[0] += n.getX(i); a[1] += n.getY(i); a[2] += n.getZ(i); peta.set(k, a); }
  for (let i = 0; i < p.count; i++) { const a = peta.get(kunci(i)), L = Math.hypot(...a) || 1; n.setXYZ(i, a[0] / L, a[1] / L, a[2] / L); } n.needsUpdate = true; return g; }
/* kotak membulat beresolusi tinggi: n = segmen bidang datar per sumbu, m = segmen di tiap lengkung */
function kotakBantal(w, h, d, r, n = [14, 8, 10], m = 5) {
  const g = new THREE.BoxGeometry(w, h, d, n[0] + 2 * m, n[1] + 2 * m, n[2] + 2 * m), p = g.attributes.position, hf = [w / 2, h / 2, d / 2];
  r = Math.min(r, hf[0] - 1e-3, hf[1] - 1e-3, hf[2] - 1e-3);
  const peta = (u, Hh, k0) => { const k = Math.round((u + Hh) / (2 * Hh) * (k0 + 2 * m)); return k <= m ? -Hh + r * k / m : k >= k0 + m ? Hh - r * (k0 + 2 * m - k) / m : -Hh + r + (2 * Hh - 2 * r) * (k - m) / k0; };
  for (let i = 0; i < p.count; i++) { const q = [p.getX(i), p.getY(i), p.getZ(i)].map((u, j) => peta(u, hf[j], n[j])), c = q.map((u, j) => clamp(u, -hf[j] + r, hf[j] - r)), o = q.map((u, j) => u - c[j]), L = Math.hypot(...o);
    p.setXYZ(i, ...c.map((u, j) => u + (L > 1e-6 ? o[j] / L * r : 0))); }
  return lasNormal(g); }
/* ubah bentuk titik (sebelum gembung): fn(x,y,z) -> [x,y,z] */
const bentuk = (g, fn) => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setXYZ(i, ...fn(p.getX(i), p.getY(i), p.getZ(i))); return lasNormal(g); };
/* panel menggembung di antara jahitan. sumbu: 0/1/2 = jahitan tegak lurus sumbu itu; jarak 0 = tanpa jahitan.
   lantai: y alas rata (kontak tanah). Menulis warna titik (jahitan gelap, AO bawah, lumpur) + UV planar. */
function gembung(g, o = {}) {
  const {sumbu = 0, jarak = .8, fase = 0, amp = .05, sumbu2 = -1, jarak2 = 1, fase2 = 0, lantai = null, kerut = .012, uv = 2.2, gelap = .55, lumpur = .55, seed = 1} = o;
  g.computeBoundingBox(); const y0 = g.boundingBox.min.y, ht = g.boundingBox.max.y - y0, p = g.attributes.position, nr = g.attributes.normal, n = p.count;
  const col = new Float32Array(n * 3), uvA = new Float32Array(n * 2);
  const pan = (s, j, f) => { if (!j) return 1; const k = (((s - f) / j) % 1 + 1) % 1; return Math.pow(Math.sin(Math.PI * k), .45); };
  for (let i = 0; i < n; i++) { const v = [p.getX(i), p.getY(i), p.getZ(i)], nn = [nr.getX(i), nr.getY(i), nr.getZ(i)];
    let b = pan(v[sumbu], jarak, fase); if (sumbu2 >= 0) b = Math.min(b, pan(v[sumbu2], jarak2, fase2));
    const bawah = 1 - sstep(0, Math.min(.45, ht * .35), v[1] - y0);
    const kr = kerut * bawah * (.6 * Math.sin(v[0] * 23 + v[2] * 7 + seed) + .4 * Math.sin(v[0] * 9 - v[2] * 31 + seed * 2));
    const dd = (jarak ? amp * (b - .72) : 0) + kr; for (let j = 0; j < 3; j++) v[j] += nn[j] * dd;
    if (lantai !== null && v[1] < lantai) v[1] = lantai;
    p.setXYZ(i, ...v);
    const s = lerp(gelap, 1, Math.pow(b, .3)) * lerp(.6, 1, sstep(0, .55, v[1] - y0)), m = bawah * lumpur;
    col.set([s * lerp(1, .92, m), s * lerp(1, .84, m), s * lerp(1, .7, m)], i * 3);
    const atas = Math.abs(nn[1]) > .72; uvA.set(atas ? [v[0] / uv, v[2] / uv] : [(v[0] + v[2] * .7) / uv, v[1] / uv], i * 2); }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uvA, 2)); return lasNormal(g); }
/* tabung tiup sepanjang sumbu x. profil [[r, x], ...] mulai & akhir r = 0. Cincin jahitan tiap `jarak`. */
function tabungKaret(profil, {seg = 28, jarak = .45, amp = .03, uv = 2.2, gelap = .6, lumpur = 0} = {}) {
  const P = []; for (let i = 0; i < profil.length - 1; i++) { const [r0, x0] = profil[i], [r1, x1] = profil[i + 1], k = Math.max(1, Math.ceil(Math.abs(x1 - x0) / .04)); for (let j = 0; j < k; j++) P.push(new THREE.Vector2(lerp(r0, r1, j / k), lerp(x0, x1, j / k))); }
  P.push(new THREE.Vector2(...profil[profil.length - 1]));
  const g = new THREE.LatheGeometry(P, seg); g.rotateZ(-Math.PI / 2); lasNormal(g);
  return gembung(g, {sumbu: 0, jarak, amp, uv, gelap, kerut: 0, lumpur}); }
/* kain karet: cat semprot tidak rata, butir halus, kerut, tambalan */
const texKaretTiup = (warna, seed) => kanvasTex(1024, 1024, (x, w, h) => { const r = rng(seed); x.fillStyle = warna; x.fillRect(0, 0, w, h);
  for (let k = 0; k < 170; k++) { const a = r() * w, b = r() * h, s = 60 + r() * 200, g = x.createRadialGradient(a, b, 0, a, b, s), t = r() < .5;
    g.addColorStop(0, t ? 'rgba(190,190,140,.07)' : 'rgba(18,22,8,.1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(a - s, b - s, 2 * s, 2 * s); }
  for (let k = 0; k < 30000; k++) { x.fillStyle = `rgba(${r() < .5 ? '16,18,8' : '200,200,160'},${r() * .08})`; x.fillRect(r() * w, r() * h, 1.6, 1.6); }
  x.lineCap = 'round'; for (let k = 0; k < 300; k++) { const a = r() * w, b = r() * h, L = 10 + r() * 46, s = r() * 6.28; x.strokeStyle = `rgba(12,14,6,${.03 + r() * .05})`; x.lineWidth = 1 + r() * 1.2;
    x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + Math.cos(s) * L * .5 + (r() - .5) * 12, b + Math.sin(s) * L * .5 + (r() - .5) * 12, a + Math.cos(s) * L, b + Math.sin(s) * L); x.stroke(); }
  for (let k = 0; k < 3; k++) { const a = r() * w, b = r() * h, s = 60 + r() * 70, q = s * .4; x.save(); x.translate(a, b); x.rotate(r() * 6.28); x.beginPath();
    x.moveTo(-s / 2 + 8, -q); x.lineTo(s / 2 - 8, -q); x.quadraticCurveTo(s / 2, -q, s / 2, -q + 8); x.lineTo(s / 2, q - 8); x.quadraticCurveTo(s / 2, q, s / 2 - 8, q); x.lineTo(-s / 2 + 8, q); x.quadraticCurveTo(-s / 2, q, -s / 2, q - 8); x.lineTo(-s / 2, -q + 8); x.quadraticCurveTo(-s / 2, -q, -s / 2 + 8, -q);
    x.fillStyle = 'rgba(0,0,0,.07)'; x.fill(); x.strokeStyle = 'rgba(210,210,170,.08)'; x.lineWidth = 2; x.stroke(); x.restore(); } }, [1, 1]);
const mKaretTiup = (warna, seed, o = {}) => { const t = texKaretTiup(warna, seed); return new THREE.MeshStandardMaterial(Object.assign({vertexColors: true, map: t, bumpMap: t, bumpScale: .004, roughness: .5, metalness: 0, envMap: envLangit, envMapIntensity: .6}, o)); };
const KARET = {badan: '#5C653A', rantai: '#34362B', roda: '#4C5432', kaca: '#2C3640', tali: '#9A8A66', pasak: '#6E5438'};
const mTali = mStd(KARET.tali, .92), mPasak = mStd(KARET.pasak, .85), mPentil = mStd('#8E8A7E', .35, .7);
/* tali dari titik di badan ke pasak di tanah (y lokal 0), dengan cincin tambat di badan */
function ikatTali(par, titik, tanah) { const a = V3(...titik), b = V3(tanah[0], .14, tanah[1]), m = a.clone().lerp(b, .5); m.y -= .04 * a.distanceTo(b);
  tambah(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, m, b), 20, .016, 6), mTali, 0, 0, 0, par);
  const ar = Math.atan2(tanah[1] - a.z, tanah[0] - a.x), ps = tambah(new THREE.CylinderGeometry(.04, .018, .55, 8), mPasak, tanah[0], .12, tanah[1], par);
  ps.rotation.set(.3 * Math.sin(ar), 0, -.3 * Math.cos(ar));
  const cn = tambah(new THREE.TorusGeometry(.045, .012, 6, 14), mPentil, ...titik, par); cn.quaternion.setFromUnitVectors(V3(0, 0, 1), b.clone().sub(a).normalize()); }
const tabungAntara = (geoFn, a, b, mat, par) => { const A = V3(...a), B = V3(...b), d = B.clone().sub(A), L = d.length(), m = tambah(geoFn(L), mat, ...a, par);
  m.quaternion.setFromUnitVectors(V3(1, 0, 0), d.normalize()); return m; };

/* ---- TANK TIUP (tank sedang generik ±6 m) ---- */
const buatTankTiup = ({tali = true, seed = 1} = {}) => { const G = new THREE.Group(), badan = new THREE.Group(), T = new THREE.Group(); G.add(badan, T);
  const mB = mKaretTiup(KARET.badan, 40 + seed), mR = mKaretTiup(KARET.rantai, 60 + seed, {roughness: .62}), mW = mKaretTiup(KARET.roda, 70 + seed);
  /* rantai: tabung panjang bertapak (jahitan rapat), roda jalan menggembung di sisi luar */
  const rg = kotakBantal(6.1, 1.2, .64, .52, [34, 6, 4], 6); rg.translate(0, .6, 0); gembung(rg, {sumbu: 0, jarak: .27, amp: .035, lantai: .03, gelap: .42, uv: 1.6, seed});
  const rodaG = (() => { const g = new THREE.SphereGeometry(.4, 28, 16); g.scale(1, 1, .3); lasNormal(g); return gembung(g, {jarak: 0, kerut: 0, gelap: 1, lumpur: .3}); })();
  const hubG = (() => { const g = new THREE.SphereGeometry(.16, 28, 14); g.scale(1, 1, .5); lasNormal(g); return gembung(g, {jarak: 0, kerut: 0, gelap: 1, lumpur: 0}); })();
  [-1, 1].forEach(s => { tambah(rg, mR, 0, 0, s * 1.06, badan);
    for (let k = 0; k < 5; k++) { const x = -2.0 + k * 1.0; tambah(rodaG, mW, x, .62, s * 1.4, badan); tambah(hubG, mR, x, .62, s * 1.535, badan); }
    tambah(rodaG, mW, 2.72, .82, s * 1.36, badan).scale.setScalar(.78); tambah(rodaG, mW, -2.72, .82, s * 1.36, badan).scale.setScalar(.78); });
  /* lambung bawah + atas (pelat depan miring) */
  const lb = kotakBantal(5.0, .8, 1.5, .3, [16, 4, 6]); lb.translate(0, .95, 0); gembung(lb, {sumbu: 0, jarak: .95, amp: .05, seed}); tambah(lb, mB, 0, 0, 0, badan);
  const la = bentuk(kotakBantal(5.5, .86, 2.85, .36, [22, 6, 12]), (x, y, z) => [x, y - Math.max(0, x - .9) * .34 * (y + .43) / .86 - Math.max(0, -x - 2.1) * .3 * (y + .43) / .86, z]);
  la.translate(0, 1.66, 0); gembung(la, {sumbu: 0, jarak: .92, fase: .2, amp: .06, seed}); tambah(la, mB, 0, 0, 0, badan);
  /* kubah: kotak bantal yang menyempit ke atas, jahitan melintang */
  const kb = bentuk(kotakBantal(2.75, 1.0, 2.3, .5, [12, 6, 10]), (x, y, z) => { const k = lerp(1, .8, (y + .5) / 1.0); return [x * k, y, z * k]; });
  kb.translate(-.35, 2.57, 0); gembung(kb, {sumbu: 0, jarak: .75, fase: .1, amp: .055, seed}); tambah(kb, mB, 0, 0, 0, badan);
  const ct = kotakBantal(.7, .32, .7, .15, [4, 2, 4]); ct.translate(-.95, 3.15, .45); gembung(ct, {jarak: 0, kerut: 0}); tambah(ct, mB, 0, 0, 0, badan);
  const ms = kotakBantal(.45, .66, 1.0, .2, [2, 4, 6]); ms.translate(1.12, 2.52, 0); gembung(ms, {sumbu: 2, jarak: .5, amp: .03}); tambah(ms, mB, 0, 0, 0, badan);
  const laras = new THREE.Group(); laras.position.set(1.28, 2.52, 0); badan.add(laras);
  tambah(tabungKaret([[0, 0], [.18, .02], [.16, .3], [.125, .9], [.12, 2.55], [.165, 2.62], [.165, 2.95], [0, 2.98]], {jarak: .42, amp: .02}), mB, 0, 0, 0, laras);
  const dk = kotakBantal(1.0, .16, 1.7, .07, [6, 2, 8]); dk.translate(-2.2, 2.1, 0); gembung(dk, {sumbu: 2, jarak: .58, amp: .03}); tambah(dk, mB, 0, 0, 0, badan);
  tambah(new THREE.CylinderGeometry(.055, .055, .2, 14), mPentil, -2.85, 1.45, .55, badan).rotation.z = Math.PI / 2;   // pentil tiup di buritan
  tambah(new THREE.CylinderGeometry(.075, .075, .05, 14), mPentil, -2.96, 1.45, .55, badan).rotation.z = Math.PI / 2;
  if (tali) [[2.2, 1.95, 1.32, 3.6, 2.5], [2.2, 1.95, -1.32, 3.6, -2.5], [-2.4, 1.95, 1.32, -3.7, 2.5], [-2.4, 1.95, -1.32, -3.7, -2.5], [0, 1.7, 1.45, .1, 3.0], [0, 1.7, -1.45, .1, -3.0]]
    .forEach(([x, y, z, a, b]) => ikatTali(T, [x, y, z], [a, b]));
  T.visible = tali; G.userData = {badan, laras, tali: T}; return G; };

/* ---- MERIAM TIUP (meriam tarik generik, ±6 m dengan kaki) ---- */
const buatMeriamTiup = ({tali = true, seed = 2} = {}) => { const G = new THREE.Group(), badan = new THREE.Group(), T = new THREE.Group(); G.add(badan, T);
  const mB = mKaretTiup(KARET.badan, 80 + seed), mR = mKaretTiup(KARET.rantai, 90 + seed, {roughness: .62});
  const banG = (() => { const g = new THREE.TorusGeometry(.5, .22, 20, 44); lasNormal(g); return gembung(g, {sumbu: 1, jarak: .2, amp: .02, gelap: .5, kerut: 0, lumpur: .4}); })();
  const hubG = (() => { const g = new THREE.SphereGeometry(.36, 28, 14); g.scale(1, 1, .42); lasNormal(g); return gembung(g, {jarak: 0, kerut: 0, lumpur: .2}); })();
  [-1, 1].forEach(s => { tambah(banG, mR, 0, .72, s * 1.0, badan); tambah(hubG, mB, 0, .72, s * 1.13, badan); });
  tambah(tabungKaret([[0, -1.12], [.12, -1.1], [.12, 1.1], [0, 1.12]], {jarak: .5, amp: .012}), mB, 0, .72, 0, badan).rotation.y = Math.PI / 2;
  const kr = kotakBantal(1.6, .5, .72, .22, [8, 3, 4]); kr.translate(-.1, 1.1, 0); gembung(kr, {sumbu: 0, jarak: .55, amp: .035}); tambah(kr, mB, 0, 0, 0, badan);
  const pr = bentuk(kotakBantal(.16, 1.5, 2.3, .07, [2, 10, 16]), (x, y, z) => [x, y - Math.max(0, Math.abs(z) - .75) * .55 * (y + .7) / 1.4, z]);
  pr.translate(.55, 1.35, 0); gembung(pr, {sumbu: 2, jarak: .6, amp: .04, lumpur: .2}); tambah(pr, mB, 0, 0, 0, badan).rotation.z = .08;
  const laras = new THREE.Group(); laras.position.set(.15, 1.3, 0); laras.rotation.z = .2; badan.add(laras);
  tambah(tabungKaret([[0, -.5], [.24, -.48], [.24, .55], [.16, .9], [.135, 3.0], [.19, 3.06], [.19, 3.42], [0, 3.45]], {jarak: .45, amp: .02}), mB, 0, 0, 0, laras);
  tambah(tabungKaret([[0, -.3], [.1, -.28], [.1, 1.4], [0, 1.42]], {jarak: .4, amp: .012}), mB, .2, -.24, 0, laras);
  [-1, 1].forEach(s => { tabungAntara(L => tabungKaret([[0, 0], [.14, .02], [.12, L - .05], [0, L]], {jarak: .5, amp: .015, lumpur: .3}), [-.3, .85, s * .28], [-3.2, .2, s * 1.15], mB, badan);
    const sp = kotakBantal(.14, .36, .5, .06, [2, 3, 4]); sp.translate(-3.3, .28, s * 1.18); gembung(sp, {jarak: 0, kerut: .006, lumpur: .6}); tambah(sp, mB, 0, 0, 0, badan); });
  tambah(new THREE.CylinderGeometry(.05, .05, .18, 12), mPentil, -.95, 1.15, .37, badan).rotation.x = Math.PI / 2;
  if (tali) [[.5, 1.95, 1.1, .2, 2.7], [.5, 1.95, -1.1, .2, -2.7], [-2.2, .45, .9, -2.6, 2.2], [-2.2, .45, -.9, -2.6, -2.2]].forEach(([x, y, z, a, b]) => ikatTali(T, [x, y, z], [a, b]));
  T.visible = tali; G.userData = {badan, laras, tali: T}; return G; };

/* ---- PESAWAT TIUP (pesawat baling-baling generik bersayap rendah, bentang ±11 m) ---- */
const buatPesawatTiup = ({tali = true, seed = 3} = {}) => { const G = new THREE.Group(), badan = new THREE.Group(), T = new THREE.Group(); G.add(badan, T);
  const mB = mKaretTiup(KARET.badan, 100 + seed), mR = mKaretTiup(KARET.rantai, 110 + seed, {roughness: .6}), mK = mKaretTiup(KARET.kaca, 120 + seed, {roughness: .3, envMapIntensity: 1.1});
  const tubuh = new THREE.Group(); tubuh.position.set(0, 1.75, 0); tubuh.rotation.z = .15; badan.add(tubuh);   // ekor turun (roda ekor)
  tambah(tabungKaret([[0, -4.45], [.18, -4.35], [.3, -3.7], [.48, -2.3], [.66, -.7], [.76, .8], [.78, 2.4], [.7, 3.2], [.6, 3.6], [0, 3.62]], {jarak: .7, amp: .035, seg: 32}), mB, 0, 0, 0, tubuh);
  tambah(tabungKaret([[0, 3.3], [.79, 3.32], [.82, 3.7], [.7, 3.95], [0, 3.97]], {jarak: 0, amp: 0, seg: 32}), mB, 0, 0, 0, tubuh);
  tambah(tabungKaret([[0, 3.92], [.26, 3.95], [.2, 4.3], [0, 4.45]], {jarak: 0, amp: 0}), mR, 0, 0, 0, tubuh);
  const baling = new THREE.Group(); baling.position.set(4.05, 0, 0); tubuh.add(baling);
  const bilahG = bentuk(kotakBantal(.08, 1.5, .26, .035, [2, 8, 2], 3), (x, y, z) => [x + z * .25 * (1 - y / 1.5), y + .78, z * lerp(1, .6, Math.abs(y) / .75)]);
  gembung(bilahG, {jarak: 0, kerut: 0, lumpur: 0});
  for (let k = 0; k < 3; k++) tambah(bilahG, mR, 0, 0, 0, baling).rotation.x = k * 2.094;
  const kanopi = new THREE.SphereGeometry(.52, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2); kanopi.scale(1.75, .85, .82); lasNormal(kanopi); gembung(kanopi, {sumbu: 0, jarak: .45, amp: .02, kerut: 0, lumpur: 0, gelap: .7});
  tambah(kanopi, mK, .2, .62, 0, tubuh);
  const sayapG = (rentang, akar, tebal, jarak) => { const g = bentuk(kotakBantal(akar, tebal, rentang, tebal * .45, [8, 3, 40], 4), (x, y, z) => { const u = Math.abs(z) / (rentang / 2); return [x * lerp(1, .52, u) - u * .35 * akar * .5, y * lerp(1, .6, u) + u * rentang * .04, z]; });
    return gembung(g, {sumbu: 2, jarak, amp: .055, gelap: .5, kerut: 0, lumpur: 0}); };
  tambah(sayapG(11.2, 2.1, .28, .78), mB, .9, -.42, 0, tubuh);
  tambah(sayapG(3.9, 1.0, .17, .55), mB, -3.85, .2, 0, tubuh);
  const sirip = bentuk(kotakBantal(1.4, 1.5, .17, .07, [8, 8, 2], 4), (x, y, z) => { const u = (y + .75) / 1.5; return [x * lerp(1, .55, u) - u * .55, y, z * lerp(1, .7, u)]; });
  gembung(sirip, {sumbu: 1, jarak: .5, amp: .025, kerut: 0, lumpur: 0}); tambah(sirip, mB, -3.95, .85, 0, tubuh);
  const rodaPG = (() => { const g = new THREE.TorusGeometry(.3, .15, 16, 32); lasNormal(g); return gembung(g, {jarak: 0, kerut: 0, gelap: .7, lumpur: .5}); })();
  [-1, 1].forEach(s => { const rd = tambah(rodaPG, mR, 1.35, .45, s * 1.55, badan); rd.rotation.y = 0;
    tabungAntara(L => tabungKaret([[0, 0], [.09, .02], [.08, L], [0, L + .01]], {jarak: 0, amp: 0}), [1.35, 1.35, s * 1.55], [1.35, .48, s * 1.55], mB, badan); });
  tambah(rodaPG, mR, -3.95, .23, 0, badan).scale.setScalar(.5);
  tabungAntara(L => tabungKaret([[0, 0], [.06, .02], [.05, L], [0, L + .01]], {jarak: 0, amp: 0}), [-3.95, 1.15, 0], [-3.95, .26, 0], mB, badan);
  tambah(new THREE.CylinderGeometry(.05, .05, .18, 12), mPentil, -2.2, 1.42, .45, badan).rotation.x = Math.PI / 2;
  if (tali) [[.6, 1.65, 5.4, .6, 6.6], [.6, 1.65, -5.4, .6, -6.6], [-4.2, 2.1, 0, -5.5, 0], [3.2, 1.5, 0, 4.6, 0]].forEach(([x, y, z, a, b]) => ikatTali(T, [x, y, z], [a, b]));
  T.visible = tali; G.userData = {badan, baling, tali: T}; return G; };
