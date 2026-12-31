/* ============ [kit] ISYARAT DAN CATATAN (seri Opa Jenderal; 067 USS William D. Porter) ============
   Kilau lampu isyarat, kedip sandi, lingkaran bidik, dan papan tulis dengan pensil yang mengikuti hurufnya. Disalin dari 067 (31 Des 2026), belum dinilai user.
   Pakai: penanda KIT isyarat sesudah kit langit dan laut. Semua dihitung dari waktu, tanpa acak.
   Butuh: THREE, C, V3, cam, mkb (bahan berkabut), tambah, kanvas, tekstur, FONT.sub.
     kilauLampu(induk)   → {mesh, atur(titik, terang 0..1, ukuran)}: cahaya lampu isyarat yang menyilaukan lensa, dari dekat (ukuran 1) sampai kapal di cakrawala (80)
     kedipSandi(u, sandi, laju)   → 0..1: lampu berkedip menurut deret '1110100…', laju ketukan per detik
     lingkaranBidik(induk, tebal)   → {grup, pasang(besar)}: lingkaran bidik dan garis silang di depan lensa, sekelilingnya hitam; besar .40 = lebar layar 9:16, 1.22 = lingkarannya di luar layar (mulai dari sini untuk mata yang menempel ke bidikan)
     papanTulis(induk, baris)   → {papan, pensil, tulis(jumlah huruf), ujung(goresan 0..1, w), pasangPensil(ujung, genggaman)}: papan berjepit, kertas bergaris, huruf muncul satu-satu; baris [[teks, x, y, ukuran]] di kertas 512 × 640 */
function kilauLampu(induk) {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'varying vec2 vU;void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 vU;void main(){float r=length(vU),e=max(0.,1.-r);gl_FragColor=vec4(vec3(1.,.93,.78)*(pow(e,3.)*.9+2.4*smoothstep(.16,.04,r)),1.);}'}));
  mesh.name = 'silau'; mesh.renderOrder = 12; induk.add(mesh);
  return {mesh, atur(p, k, g) { mesh.visible = k > .01; mesh.position.copy(p); mesh.quaternion.copy(cam.quaternion); mesh.scale.setScalar(Math.max(.001, g * k)); }};
}
function kedipSandi(u, sandi = '1110100011101011100010100011101110100010', laju = 9) {
  const n = sandi.length, i = Math.floor(u * laju), h = j => +sandi[((j % n) + n) % n], k = Math.max(0, Math.min(1, (u * laju - i) * 4)); return h(i - 1) + (h(i) - h(i - 1)) * k;
}
function lingkaranBidik(induk, tebal = 1) {
  const grup = new THREE.Group(), m = new THREE.MeshBasicMaterial({color: C('#0B0E10'), fog: false, depthTest: false, transparent: true}), T = (g, x, y) => { const q = new THREE.Mesh(g, m); q.position.set(x, y, 0); q.renderOrder = 60; grup.add(q); };
  T(new THREE.TorusGeometry(1, .04 * tebal, 8, 96), 0, 0); T(new THREE.BoxGeometry(2, .02 * tebal, .01), 0, 0); T(new THREE.BoxGeometry(.02 * tebal, 2, .01), 0, 0);
  for (let i = -8; i <= 8; i++) if (i) T(new THREE.BoxGeometry(.018 * tebal, i % 4 ? .07 : .15, .01), i * .11, 0);
  T(new THREE.RingGeometry(1, 6, 96), 0, 0); grup.name = 'bidik'; induk.add(grup);
  return {grup, pasang(besar = .40) { grup.visible = true; const d = Math.max(1, cam.near * 1.15); cam.getWorldDirection(grup.position).multiplyScalar(d).add(cam.position); grup.quaternion.copy(cam.quaternion); grup.scale.setScalar(Math.tan(cam.fov * Math.PI / 360) * besar * d); }};
}
function papanTulis(induk, baris) {
  const cv = kanvas(512, 640), x = cv.getContext('2d'), tx = tekstur(cv), papan = new THREE.Group(), awal = [140, 236]; let ada = -1, uj = awal;
  induk.add(papan); tambah(new THREE.BoxGeometry(.25, .32, .012), mkb('#6b4a2c', .7), 0, 0, -.008, papan); tambah(new THREE.PlaneGeometry(.225, .28), mkb('#ffffff', .95, 0, {map: tx}), 0, -.006, .001, papan).receiveShadow = true; tambah(new THREE.BoxGeometry(.09, .025, .014), mkb('#9aa0a2', .35, .8), 0, .148, .004, papan);
  const pensil = tambah(new THREE.CylinderGeometry(.0046, .0046, .160, 8), mkb('#c99a2e', .6), 0, 0, 0, induk);
  return {papan, pensil,
    tulis(n) { n = Math.floor(n); if (n === ada) return; ada = n; x.fillStyle = '#efe8d2'; x.fillRect(0, 0, 512, 640); x.strokeStyle = 'rgba(70,90,120,.35)'; x.lineWidth = 2; for (let y = 130; y < 620; y += 65) { x.beginPath(); x.moveTo(30, y); x.lineTo(482, y); x.stroke(); } x.fillStyle = '#23262b';
      let s = n; uj = awal; baris.forEach(([k, bx, by, u]) => { const p = k.slice(0, Math.max(0, s)); s -= k.length; x.font = `700 ${u}px '${FONT.sub}'`; x.fillText(p, bx, by); if (p) uj = [bx + x.measureText(p).width + 4, by]; }); tx.needsUpdate = true; },
    ujung(gores = 0, w = 0) { return papan.localToWorld(V3((uj[0] / 512 - .5) * .225 + .004, (.5 - (uj[1] - 24 - 26 * gores * Math.sin(w * 34)) / 640) * .28 - .006, .003)); },
    pasangPensil(a, G) { const L = a.distanceTo(G), d = G.clone().sub(a).normalize(), pj = Math.max(.8, Math.min(1.6, L * 1.02 / .160)); pensil.scale.set(1, pj, 1); pensil.position.copy(induk.worldToLocal(a.clone().addScaledVector(d, .080 * pj))); pensil.quaternion.setFromUnitVectors(V3(0, 1, 0), d.applyQuaternion(induk.getWorldQuaternion(new THREE.Quaternion()).invert())); }};
}
