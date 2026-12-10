/* ============ [kit] BULDOSER RANTAI 1940-an (generik, baja dicat zaitun, tanpa lambang/nomor) ============
   Rantai: sepatu baja bergigi beredar di lintasan roda gigi (belakang) + roda pemandu (depan), 5 roda jalan, 2 rol atas.
   Mesin: kap berkisi samping, radiator bergril + pelindung, tutup radiator, knalpot tegak bertopi, saringan udara.
   Operator: kursi terbuka, tuas kopling, spatbor. Bilah melengkung berpelat ujung, mata pisau aus mengilap,
   rusuk belakang, lengan dorong ke rangka rantai, 2 silinder hidrolik. Depan = +x, tanah y = 0.
   Butuh kit kendaraan (kotakHalus, rodaLathe, texCat, keling) + THREE, C, V3, M4, rng, kanvasTex, mStd, tambah, gabungV, lerp, envLangit.
   Rantai bergerak: jalanRantaiB(G, gulir) — gulir dalam meter (maju = positif). */
const lintasRantaiB = (xa, xb, R, yc) => { const lurus = xb - xa, busur = Math.PI * R, kel = 2 * lurus + 2 * busur;
  return {kel, titik(s) { s = ((s % kel) + kel) % kel;
    if (s < lurus) return [xa + s, yc - R, Math.PI];
    if (s < lurus + busur) { const a = -Math.PI / 2 + (s - lurus) / R; return [xb + R * Math.cos(a), yc + R * Math.sin(a), a - Math.PI / 2]; }
    if (s < 2 * lurus + busur) return [xb - (s - lurus - busur), yc + R, 0];
    const a = Math.PI / 2 + (s - 2 * lurus - busur) / R; return [xa + R * Math.cos(a), yc + R * Math.sin(a), a - Math.PI / 2]; }}; };
const RANTAI_B = {xa: -1.55, xb: 1.35, R: .42, yc: .46, n: 66, z: .98};
RANTAI_B.lintas = lintasRantaiB(RANTAI_B.xa, RANTAI_B.xb, RANTAI_B.R, RANTAI_B.yc);
const jalanRantaiB = (G, gulir) => { const im = G.userData.rantai, L = RANTAI_B.lintas, o = new THREE.Object3D(), p = L.kel / RANTAI_B.n;
  for (let s = 0; s < 2; s++) for (let i = 0; i < RANTAI_B.n; i++) { const [x, y, a] = L.titik(i * p - gulir); o.position.set(x, y, (s ? 1 : -1) * RANTAI_B.z); o.rotation.set(0, 0, a); o.updateMatrix(); im.setMatrixAt(s * RANTAI_B.n + i, o.matrix); }
  im.instanceMatrix.needsUpdate = true; (G.userData.putar || []).forEach(([r, k]) => { r.rotation.z = -gulir / k; }); };
const texBilah = kanvasTex(512, 512, (x, w, h) => { const r = rng(73); x.fillStyle = '#5B5A3B'; x.fillRect(0, 0, w, h);
  for (let k = 0; k < 900; k++) { const yy = r() * h, a = r() * w * .45, L = 30 + r() * 200; x.strokeStyle = `rgba(${r() < .55 ? '150,146,130' : '60,40,24'},${.08 + r() * .25})`; x.lineWidth = .6 + r() * 2.2; x.beginPath(); x.moveTo(a, yy); x.lineTo(a + L, yy + (r() - .5) * 4); x.stroke(); }
  const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(150,146,132,.85)'); g.addColorStop(.12, 'rgba(110,100,84,.5)'); g.addColorStop(.35, 'rgba(70,50,30,.25)'); g.addColorStop(.6, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
  for (let k = 0; k < 160; k++) { x.fillStyle = `rgba(110,58,26,${r() * .22})`; const s = 3 + r() * 16; x.beginPath(); x.arc(r() * w * .7, r() * h, s, 0, 7); x.fill(); } }, [1, 1]);
const buatBuldoser = ({seed = 5} = {}) => { const G = new THREE.Group();
  const tC = texCat('#5A5A3A', 30 + seed, 1.1), mCat = new THREE.MeshStandardMaterial({map: tC, bumpMap: tC, bumpScale: .004, roughness: .72, metalness: .25, envMap: envLangit, envMapIntensity: .35});
  const mHt = mStd('#191916', .8, .2), mAus = mStd('#8E8C84', .4, .85, {envMap: envLangit, envMapIntensity: .7}), mKrom = mStd('#B8BAB6', .18, .95, {envMap: envLangit, envMapIntensity: 1.1});
  const mKisi = mStd('#4E4E33', .7, .25), mJelaga = mStd('#262420', .9, .2), mKulit = mStd('#2E2820', .7), mRodaB = new THREE.MeshStandardMaterial({vertexColors: true, roughness: .7, metalness: .45, envMap: envLangit, envMapIntensity: .3});
  const mBilah = new THREE.MeshStandardMaterial({map: texBilah, bumpMap: texBilah, bumpScale: .006, roughness: .6, metalness: .45, envMap: envLangit, envMapIntensity: .5, side: THREE.DoubleSide});
  const K = (w, h, d, r, mat, x, y, z) => tambah(kotakHalus(w, h, d, r), mat, x, y, z, G);
  const {xa, xb, R, yc, z: zr} = RANTAI_B;
  /* rantai: pelat + gigi (grouser), sambungan gelap */
  const sepatuG = gabungV([[kotakHalus(.15, .032, .52, .008, 1), M4(), '#4A463E'], [new THREE.BoxGeometry(.03, .05, .5), M4().makeTranslation(0, .035, 0), '#6C685E'],
    [new THREE.CylinderGeometry(.018, .018, .46, 8).rotateX(Math.PI / 2), M4().makeTranslation(.066, -.008, 0), '#2A2824']]);
  const rantai = new THREE.InstancedMesh(sepatuG, new THREE.MeshStandardMaterial({vertexColors: true, roughness: .62, metalness: .5, envMap: envLangit, envMapIntensity: .3}), RANTAI_B.n * 2);
  rantai.castShadow = rantai.receiveShadow = true; G.add(rantai);
  const putar = [];
  const rodaJ = rodaLathe({r: .19, w: .2, ban: .04, baut: 6, warnaBan: '#3A3934', warnaVelg: '#4C4B33'}), gigiR = rodaLathe({r: R - .05, w: .16, ban: .03, baut: 8, warnaBan: '#3E3D30', warnaVelg: '#4C4B33'});
  [-1, 1].forEach(s => { const z = s * zr;
    K(xb - xa - .2, .3, .2, .05, mCat, (xa + xb) / 2, yc - .02, z - s * .02);   // rangka rantai
    for (let k = 0; k < 5; k++) { const m = tambah(rodaJ, mRodaB, lerp(xa + .2, xb - .2, k / 4), yc - R + .19 + .04, z, G); m.rotation.x = Math.PI / 2; }
    [-.4, .5].forEach(x => { const m = tambah(rodaJ, mRodaB, x, yc + R - .13, z, G); m.rotation.x = Math.PI / 2; m.scale.set(.55, 1, .55); });
    const gp = new THREE.Group(); gp.position.set(xa, yc, z); G.add(gp); tambah(gigiR, mRodaB, 0, 0, 0, gp).rotation.x = Math.PI / 2;
    for (let k = 0; k < 11; k++) { const a = k / 11 * Math.PI * 2; const t = tambah(new THREE.BoxGeometry(.09, .07, .1), mAus, Math.cos(a) * (R - .02), Math.sin(a) * (R - .02), 0, gp); t.rotation.z = a; }
    const pd = new THREE.Group(); pd.position.set(xb, yc, z); G.add(pd); tambah(rodaLathe({r: R - .04, w: .2, ban: .05, baut: 6, warnaBan: '#3E3D30', warnaVelg: '#4C4B33'}), mRodaB, 0, 0, 0, pd).rotation.x = Math.PI / 2;
    putar.push([gp, R - .02], [pd, R - .04]);
    K(1.5, .04, .58, .015, mCat, xa + .35, yc + R + .2, z);   // spatbor belakang
    K(.04, .28, .58, .015, mCat, xa - .38, yc + R + .07, z); });
  /* sasis, kap mesin, radiator */
  K(3.1, .42, 1.22, .05, mCat, -.15, .78, 0);
  K(1.95, .78, 1.08, .09, mCat, .72, 1.38, 0);
  [-1, 1].forEach(s => { K(1.2, .4, .02, .01, mHt, .7, 1.36, s * .545);
    for (let k = 0; k < 8; k++) { const b = tambah(new THREE.BoxGeometry(.12, .36, .012), mKisi, .2 + k * .145, 1.36, s * .556, G); b.rotation.y = s * .55; b.castShadow = false; } });
  K(.26, 1.1, 1.18, .05, mCat, 1.8, 1.32, 0);
  K(.04, .82, .9, .01, mHt, 1.94, 1.34, 0);
  for (let k = 0; k < 13; k++) K(.03, .8, .025, .006, mAus, 1.965, 1.34, -.42 + k * .07);
  for (let k = 0; k < 4; k++) K(.04, .04, 1.12, .012, mCat, 2.0, .98 + k * .24, 0);
  tambah(new THREE.CylinderGeometry(.07, .08, .08, 16), mAus, 1.72, 1.91, 0, G);
  /* knalpot bertopi + saringan udara */
  tambah(new THREE.CylinderGeometry(.065, .075, 1.0, 16), mJelaga, 1.25, 2.2, -.26, G);
  const topi = tambah(new THREE.CylinderGeometry(.08, .08, .015, 16), mJelaga, 1.3, 2.71, -.26, G); topi.rotation.z = -.5;
  tambah(new THREE.CylinderGeometry(.1, .1, .36, 18), mCat, 1.4, 1.95, .27, G); tambah(new THREE.SphereGeometry(.12, 16, 10, 0, 6.283, 0, 1.4), mKrom, 1.4, 2.13, .27, G).scale.y = .6;
  /* kursi operator terbuka, tangki, tuas, lantai */
  K(.75, .06, 1.9, .02, mCat, -.72, 1.17, 0);
  K(.7, .86, 1.5, .08, mCat, -1.42, 1.5, 0);
  K(.48, .12, .86, .05, mKulit, -.82, 1.33, 0);
  const sb = K(.12, .5, .86, .05, mKulit, -1.08, 1.6, 0); sb.rotation.z = .2;
  [[-.38, -.22], [-.38, -.08], [-.38, .08], [-.38, .22]].forEach(([x, z], i) => { const tv = tambah(new THREE.CylinderGeometry(.012, .016, .62, 8), mHt, x, 1.48, z, G); tv.rotation.z = -.25 - i * .05;
    tambah(new THREE.SphereGeometry(.028, 10, 8), mHt, x - .08 - i * .01, 1.78, z, G); });
  tambah(new THREE.CylinderGeometry(.03, .03, .12, 10), mAus, -1.42, 1.98, .45, G);
  /* bilah: profil melengkung diekstrusi selebar 3,2 m */
  const Rb = .9, cx = 3.22, cy = .66, prof = (rr, a) => [cx - rr * Math.cos(a), cy + rr * Math.sin(a)];
  const sh = new THREE.Shape(), N = 24; for (let k = 0; k <= N; k++) { const [x, y] = prof(Rb, lerp(-.75, .55, k / N)); k ? sh.lineTo(x, y) : sh.moveTo(x, y); }
  for (let k = N; k >= 0; k--) { const [x, y] = prof(Rb + .06, lerp(-.75, .55, k / N)); sh.lineTo(x, y); }
  const blG = new THREE.ExtrudeGeometry(sh, {depth: 3.2, bevelEnabled: false, curveSegments: 4}); blG.translate(0, 0, -1.6);
  tambah(blG, mBilah, 0, 0, 0, G);
  const ujung = new THREE.Shape(); for (let k = 0; k <= N; k++) { const [x, y] = prof(Rb, lerp(-.75, .55, k / N)); k ? ujung.lineTo(x, y) : ujung.moveTo(x, y); }
  ujung.lineTo(2.2, 1.12); ujung.lineTo(2.2, .14); ujung.lineTo(...prof(Rb, -.75));
  [-1, 1].forEach(s => tambah(new THREE.ExtrudeGeometry(ujung, {depth: .04, bevelEnabled: false}), mCat, 0, 0, s > 0 ? 1.602 : -1.642, G));
    for (let k = 0; k < 5; k++) K(.1, .95, .05, .015, mCat, 2.27, .62, -1.3 + k * .65);
  K(.08, .09, 3.28, .03, mCat, 2.27, 1.21, 0);
  /* lengan dorong + silinder hidrolik */
  const balok = (a, b, w, h, mat) => { const A = V3(...a), B = V3(...b), d = B.clone().sub(A), L = d.length(), m = tambah(kotakHalus(L, h, w, .03), mat, ...A.clone().lerp(B, .5).toArray(), G);
    m.quaternion.setFromUnitVectors(V3(1, 0, 0), d.normalize()); return m; };
  [-1, 1].forEach(s => { balok([2.25, .42, s * 1.28], [-.45, .5, s * 1.28], .14, .2, mCat); tambah(new THREE.CylinderGeometry(.1, .1, .12, 14).rotateX(Math.PI / 2), mHt, -.45, .5, s * 1.3, G);
    const a = V3(1.75, 1.72, s * .62), b = V3(2.3, 1.02, s * .62), d = b.clone().sub(a), L = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V3(0, 1, 0), d.clone().normalize());
    const t1 = tambah(new THREE.CylinderGeometry(.075, .075, L * .58, 14), mCat, ...a.clone().addScaledVector(d, .29).toArray(), G); t1.quaternion.copy(q);
    const t2 = tambah(new THREE.CylinderGeometry(.035, .035, L * .5, 10), mKrom, ...a.clone().addScaledVector(d, .74).toArray(), G); t2.quaternion.copy(q);
    tambah(new THREE.SphereGeometry(.06, 10, 8), mHt, ...b.toArray(), G); });
  /* baut di tepi kap & radiator */
  const tt = []; for (let k = 0; k < 9; k++) [-1, 1].forEach(s => tt.push([-.2 + k * .23, 1.76, s * .5]));
  for (let k = 0; k < 6; k++) [-1, 1].forEach(s => tt.push([1.94, .86 + k * .18, s * .56, 0, -Math.PI / 2]));
  keling(tt, .016, mAus, G);
  G.userData = {rantai, putar}; jalanRantaiB(G, 0); return G; };
