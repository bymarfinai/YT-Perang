/* ============ [uji] LEMBAR ASET 001 — adegan München konsep A (Gerbang 1) ============
   Peta Cekoslowakia di meja: garis potong putus-putus di dalam perbatasan, deret pion bunker di jalur perbatasan,
   gunting. Sesudah digunting: 3 potongan (utara, barat, selatan) bergeser ke sisi seberang membawa pion bunkernya.
   Tanpa bendera, simbol, atau lambang. */
[peta, bentengMini, MINI_LANDAK, MINI_TANK, MOTOR, ASPAL, POLISI].forEach(o => { o.visible = false; o.userData.sembunyi = 1; });
const P_LOK = ([lo, la]) => { const [u, v] = keUV([lo, la]); return [(u - .5) * PETA_W, (v - .5) * PETA_D]; };
const RANTAI_CS = GARIS_CS.slice(31).concat(GARIS_CS.slice(0, 13)).map(P_LOK);   // selatan → barat → utara
const DALAM_CS = (() => { let D = garisDalam(RANTAI_CS, P_LOK([15.2, 49.75]), .042);
  for (let k = 0; k < 3; k++) D = D.map((p, i) => i === 0 || i === D.length - 1 ? p : [(D[i - 1][0] + 2 * p[0] + D[i + 1][0]) / 4, (D[i - 1][1] + 2 * p[1] + D[i + 1][1]) / 4]); return D; })();
const BAGIAN = {selatan: [0, 5, [0, 1]], barat: [5, 8, [-1, 0]], utara: [8, RANTAI_CS.length - 1, [0, -1]]};   // [awal, akhir, arah geser (x,z)]
const poligon = (a, b) => RANTAI_CS.slice(a, b + 1).concat(DALAM_CS.slice(a, b + 1).reverse());
/* cetakan: peta lama + garis potong putus-putus */
const texPetaP = kanvasTex(1400, 1000, (x, w, h) => {});
const lukisPetaP = () => { const x = texPetaP.image.getContext('2d'), w = 1400, h = 1000; lukisPeta(x, w, h);
  x.save(); x.setLineDash([16, 12]); x.lineWidth = 3.2; x.strokeStyle = 'rgba(40,24,12,.85)'; x.beginPath();
  DALAM_CS.forEach(([X, Z], i) => { const u = (X / PETA_W + .5) * w, v = (Z / PETA_D + .5) * h; i ? x.lineTo(u, v) : x.moveTo(u, v); });
  [0, 5, 8, RANTAI_CS.length - 1].forEach(i => { x.moveTo((RANTAI_CS[i][0] / PETA_W + .5) * w, (RANTAI_CS[i][1] / PETA_D + .5) * h); x.lineTo((DALAM_CS[i][0] / PETA_W + .5) * w, (DALAM_CS[i][1] / PETA_D + .5) * h); });
  x.stroke(); x.restore(); texPetaP.needsUpdate = true; };
lukisPetaP();
const mCetak = mStd('#ffffff', .85, 0, {map: texPetaP}), mTepiK = mStd('#EFE6D2', .9);
const PETA_P = new THREE.Group(); PETA_P.position.copy(PETA_POS); SET_MEJA.add(PETA_P);
const TEBAL_K = .0012, segi = [[-PETA_W / 2, -PETA_D / 2], [PETA_W / 2, -PETA_D / 2], [PETA_W / 2, PETA_D / 2], [-PETA_W / 2, PETA_D / 2]];
const LEMBAR = lembarKertas(segi, [poligon(0, RANTAI_CS.length - 1)], PETA_W, PETA_D, TEBAL_K, mCetak, mTepiK); PETA_P.add(LEMBAR);
const POTONG_P = {}; for (const k in BAGIAN) { const [a, b] = BAGIAN[k], G = new THREE.Group(); PETA_P.add(G);
  G.add(lembarKertas(poligon(a, b), null, PETA_W, PETA_D, TEBAL_K, mCetak, mTepiK));
  const mid = RANTAI_CS.slice(a, b + 1).map((p, i) => [(p[0] + DALAM_CS[a + i][0]) / 2, (p[1] + DALAM_CS[a + i][1]) / 2]);
  sampelGaris(mid, .052).forEach(([x, z]) => { let j = a, dmin = 1e9; for (let i = a; i <= b; i++) { const d = Math.hypot(RANTAI_CS[i][0] - x, RANTAI_CS[i][1] - z); if (d < dmin) { dmin = d; j = i; } }
    const o = RANTAI_CS[j], n = DALAM_CS[j], pn = new THREE.Mesh(pionBunkerG, mPionBunker); pn.castShadow = pn.receiveShadow = true;
    pn.position.set(x, TEBAL_K, z); pn.rotation.y = Math.atan2(-(o[1] - n[1]), o[0] - n[0]); G.add(pn); });
  POTONG_P[k] = G; }
const geserPotongan = k => { for (const n in BAGIAN) { const [, , [dx, dz]] = BAGIAN[n], G = POTONG_P[n]; G.position.set(dx * .04 * k, (TEBAL_K + .0003) * sstep(0, .15, k), dz * .04 * k); G.rotation.y = (n === 'utara' ? -.03 : n === 'selatan' ? .025 : .02) * k; } };
const GUNTING = buatGunting(); SET_MEJA.add(GUNTING);
const taruhGunting = (i, buka, mundur = 0) => { const a = DALAM_CS[i], b = DALAM_CS[i + 1], arah = Math.atan2(-(b[1] - a[1]), b[0] - a[0]);
  const nx = -Math.sin(arah), nz = -Math.cos(arah), ke = (P_LOK([15.2, 49.75])[0] - a[0]) * nx + (P_LOK([15.2, 49.75])[1] - a[1]) * nz > 0 ? .046 : -.046;
  GUNTING.position.set(PETA_POS.x + a[0] - Math.cos(arah) * mundur + nx * ke, TEBAL_K + .0004, PETA_POS.z + a[1] + Math.sin(arah) * mundur + nz * ke); GUNTING.rotation.y = arah; GUNTING.userData.buka(buka); };
{ const m0 = SCENE.muat; SCENE.muat = () => Promise.resolve(m0 && m0()).then(lukisPetaP); }
const pionDi = (k, i) => POTONG_P[k].children.filter(o => o.geometry === pionBunkerG)[i];
const dunia3 = o => { o.updateMatrixWorld(true); return o.getWorldPosition(V3()).toArray(); };
const M = (ket, kam, lihat, siap, o = {}) => Object.assign({ket, set: 'meja', pal: 'meja', tampil: [PETA_P, GUNTING], kam, lihat, siap, pasca: {tilt: .6}}, o);
ujiPasang([
  M('München — peta + garis potong + pion bunker', [.3, .66, 1.1], [-.17, 0, .3], () => { geserPotongan(0); taruhGunting(13, .32, .03); }),
  M('München — sesudah digunting: potongan bergeser ke seberang', [.3, .66, 1.1], [-.17, 0, .3], () => { geserPotongan(1); taruhGunting(2, .1, -.12); }),
  M('München — tampak atas (cek keterbacaan)', [-.17, .98, .6], [-.17, 0, .29], () => { geserPotongan(1); taruhGunting(2, .1, -.12); }, {fov: 40}),
  M('Pion bunker — detail di tepi potongan', null, null, null, {fov: 36}),
  M('Gunting — detail', null, null, null, {fov: 36}),
]);
/* bidikan detail: kamera dihitung dari posisi benda sesudah tata letak */
{ const b3 = UJI_BIDIK[3], b4 = UJI_BIDIK[4];
  b3.siap = () => { geserPotongan(1); taruhGunting(2, .1, -.12); const p = V3(...dunia3(pionDi('utara', 3))); b3.lihat = [p.x, p.y + .006, p.z]; b3.kam = [p.x + .07, p.y + .06, p.z + .1]; };
  b4.siap = () => { geserPotongan(0); taruhGunting(13, .32, .03); const p = GUNTING.position; b4.lihat = [p.x, p.y, p.z]; b4.kam = [p.x + .13, p.y + .1, p.z + .16]; };
  b3.kam = b4.kam = [0, 1, 1]; b3.lihat = b4.lihat = [0, 0, 0]; }
