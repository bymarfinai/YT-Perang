/* ============ [8] MEJA PERANG (studio seri, dari 007) ============ */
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
const sorot = [0, 1, 2].map(k => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.9 + k * .25, 6.2), new THREE.MeshBasicMaterial({map: texSorot, transparent: true, opacity: .05, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false}));
  m.geometry.translate(0, -3.1, 0); m.position.set(-2.2 + k * .2, 1.7, -4.4); m.lookAt(-2.2 + ARAH_MATAHARI.x, 1.7 - 3, -4.4 + 3); m.rotation.set(-.85, -.55 + k * .12, 0); SET_MEJA.add(m); return m; });
const NDM = 260, dmG = new THREE.BufferGeometry(), dmP = new Float32Array(NDM * 3), dmS = Array.from({length: NDM}, () => [R(), R(), R()]);
dmG.setAttribute('position', new THREE.BufferAttribute(dmP, 3));
const debuM = new THREE.Points(dmG, new THREE.PointsMaterial({color: C('#FFE6BE').multiplyScalar(1.3), size: .004, map: titikLembut, transparent: true, opacity: .55, depthWrite: false, blending: THREE.AdditiveBlending, fog: false})); debuM.frustumCulled = false; SET_MEJA.add(debuM);
/* lilin */
const LILIN = V3(.66, 0, -.2);
tambah(new THREE.CylinderGeometry(.026, .03, .17, 20), mStd('#E9DDC2', .6, 0, {emissive: C('#FF9A40'), emissiveIntensity: .08}), LILIN.x, .085, LILIN.z, SET_MEJA);
tambah(new THREE.CylinderGeometry(.06, .07, .012, 24), mKuningan, LILIN.x, .006, LILIN.z, SET_MEJA);
const nyala = new THREE.Mesh(new THREE.SphereGeometry(.007, 12, 8), new THREE.MeshBasicMaterial({color: C('#FFC070').multiplyScalar(9), fog: false})); nyala.position.set(LILIN.x, .2, LILIN.z); SET_MEJA.add(nyala);
const nyalaGlow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowM('#FF9C48', 1.6)); nyalaGlow.position.copy(nyala.position); nyalaGlow.scale.setScalar(.22); SET_MEJA.add(nyalaGlow);
const lampuLilin = new THREE.PointLight(C('#FFA850'), 1.4, 3, 2); lampuLilin.position.copy(nyala.position); SET_MEJA.add(lampuLilin);
const mejaPanel = tambah(new THREE.BoxGeometry(2.6, .74, .03), mStd('#2A1C12', .8), 0, -.43, .84, SET_MEJA);   /* panel depan meja: kaki tokoh tidak terlihat */
function animMeja(t) { const fl = 1 + .12 * nz(t * 9, 4) + .06 * Math.sin(t * 23); nyala.scale.set(1, 2.3 * fl, 1); lampuLilin.intensity = 1.3 * fl; nyalaGlow.quaternion.copy(cam.quaternion); nyalaGlow.scale.setScalar(.2 * fl);
  for (let i = 0; i < NDM; i++) { const [a, b, c] = dmS[i]; dmP[i * 3] = -1.9 + ((a * 2.3 + t * .012 * (b - .5)) % 1 + 1) % 1 * 2.4; dmP[i * 3 + 1] = .05 + ((b + t * .01) % 1) * 1.5; dmP[i * 3 + 2] = -2.6 + c * 3.2 + Math.sin(t * .3 + i) * .03; }
  dmG.attributes.position.needsUpdate = true; }
