/* ============ [kit] RAIH: tangan dan badan tentara stok mengikuti benda (seri Opa Jenderal) ============
   Dipasang sesudah kit tentara. Dipanggil SESUDAH A.pose(), tiap frame. Semua titik dan arah dalam koordinat DUNIA, x kiri badan = +x kalau orang menghadap +z.
     tekuk(A, maju, miring, putar)       badan atas membungkuk (radian), dibagi ke tiga ruas punggung
     nunduk(A, angguk, geleng)           kepala
     raih(A, 'Right' | 'Left', titik, {k, siku, jari, telapak, genggam})   telapak tangan sampai di titik; k 0..1 campuran; siku = arah siku; jari = arah jari; telapak = arah muka telapak; genggam 0..1
     pijak(A, 'Right' | 'Left', titik, {k, lutut})   telapak kaki di titik (anak tangga, bibir perahu)
   Kembalian raih/pijak = kurang jangkauan (meter); > 0,03 berarti orangnya perlu digeser. */
const RAIH = (() => { const JR = ['Index', 'Middle', 'Pinky', 'Ring', 'Thumb'], HD = s => [s + 'Hand', ...JR.flatMap(j => [1, 2, 3, 4].map(i => s + 'Hand' + j + i))], q0 = new THREE.Quaternion(), m0 = new THREE.Matrix4(), m1 = new THREE.Matrix4();
  const tb = A => A._tb || (A._tb = Object.fromEntries(A.root.children.filter(b => b.isBone).map(b => [b.name, b]))), v = a => Array.isArray(a) ? V3(...a) : a.clone();
  const putar = (A, L, pv, q) => { const B = tb(A), p = pv.clone(); for (const n of L) { const b = B[n]; if (b) { b.position.sub(p).applyQuaternion(q).add(p); b.quaternion.premultiply(q); } } };
  const lok = (A, w) => A.root.worldToLocal(v(w)), arah = (A, w) => v(w).applyQuaternion(A.root.getWorldQuaternion(new THREE.Quaternion()).invert()).normalize();
  const basis = (f, n, M) => { const x = new THREE.Vector3().crossVectors(f, n).normalize(), y = new THREE.Vector3().crossVectors(x, f).normalize(); return M.makeBasis(x, y, f.clone().normalize()); };
  /* dua ruas (bahu-siku-pergelangan atau panggul-lutut-tumit) */
  function dua(A, [a, b, c], L1, L2, T, kutub) { const B = tb(A), P = B[a].position.clone(), Q = B[b].position.clone(), R = B[c].position.clone(), l1 = P.distanceTo(Q), l2 = Q.distanceTo(R), d = T.clone().sub(P), D = d.length(), mx = (l1 + l2) * .997, dd = clamp(D, Math.abs(l1 - l2) * 1.05 + .01, mx); d.normalize();
    const kt_ = kutub || Q.clone().sub(P); kt_.addScaledVector(d, -kt_.dot(d)); if (kt_.lengthSq() < 1e-6) kt_.set(0, -1, 0).addScaledVector(d, d.y); kt_.normalize(); const ca = clamp((l1 * l1 + dd * dd - l2 * l2) / (2 * l1 * dd), -1, 1), sa = Math.sqrt(1 - ca * ca), E2 = P.clone().addScaledVector(d, l1 * ca).addScaledVector(kt_, l1 * sa), T2 = P.clone().addScaledVector(d, dd);
    putar(A, L1, P, q0.setFromUnitVectors(Q.sub(P).normalize(), E2.clone().sub(P).normalize())); const E3 = B[b].position.clone(); putar(A, L2, E3, q0.setFromUnitVectors(B[c].position.clone().sub(E3).normalize(), T2.clone().sub(E3).normalize())); return Math.max(0, D - mx); }
  function raih(A, s, titik, o = {}) { const B = tb(A), H = HD(s); A.root.updateMatrixWorld(true); const W = B[s + 'Hand'], fj = () => B[s + 'HandMiddle1'].position.clone().sub(W.position).normalize(), nt = f => { const p = B[s + 'HandPinky1'].position.clone().sub(B[s + 'HandIndex1'].position), n = s === 'Right' ? f.clone().cross(p) : p.cross(f); return n.normalize(); };
    const k = o.k ?? 1; if (k <= 0) return 0; let T = lok(A, titik), kr = 0; const ks = o.siku ? arah(A, o.siku) : null, hadap = () => { if (!o.jari && !o.telapak) return; const f = fj(), n = nt(f), F = o.jari ? arah(A, o.jari) : f.clone(), Nn = o.telapak ? arah(A, o.telapak) : n.clone(); Nn.addScaledVector(F, -Nn.dot(F)); if (Nn.lengthSq() < 1e-4) return; m0.copy(basis(F, Nn, m1)); const M = new THREE.Matrix4().copy(m0).multiply(basis(f, n, m1).clone().transpose()); const q = new THREE.Quaternion().setFromRotationMatrix(M); if (k < 1) q.slerp(new THREE.Quaternion(), 1 - k); putar(A, H, W.position, q); };
    const tl0 = () => { const f = fj(); return f.multiplyScalar(.085).addScaledVector(nt(fj()), .028); }; if (k < 1) T.lerpVectors(W.position.clone().add(tl0()), T, k);
    for (let i = 0; i < 2; i++) { hadap(); const w = T.clone().sub(tl0()); kr = dua(A, [s + 'Arm', s + 'ForeArm', s + 'Hand'], [s + 'Arm', s + 'ForeArm', ...H], [s + 'ForeArm', ...H], w, ks && ks.clone()); } hadap();
    if (o.genggam) { const f = fj(), n = nt(f), sb = f.clone().cross(n).normalize(); for (const j of JR) { if (j === 'Thumb') continue; for (let i = 1; i < 4; i++) putar(A, [1, 2, 3, 4].slice(i - 1).map(x => s + 'Hand' + j + x), B[s + 'Hand' + j + i].position, q0.setFromAxisAngle(sb, o.genggam * [.85, 1.1, .6][i - 1])); } }
    return kr; }
  function pijak(A, s, titik, o = {}) { A.root.updateMatrixWorld(true); const B = tb(A), L = [s + 'UpLeg', s + 'Leg', s + 'Foot', s + 'ToeBase', s + 'Toe_End'], T = lok(A, titik); T.y += .09; if (o.k != null && o.k < 1) T.lerpVectors(B[s + 'Foot'].position, T, o.k); return dua(A, L, L, L.slice(1), T, o.lutut ? arah(A, o.lutut) : null); }
  const ATAS = A => Object.keys(tb(A)).filter(n => !/Hips|Leg|Foot|Toe/.test(n));
  function tekuk(A, maju = 0, miring = 0, puter = 0) { const L = ATAS(A), q = new THREE.Quaternion().setFromEuler(new THREE.Euler(maju / 3, puter / 3, miring / 3, 'YXZ')); ['Spine', 'Spine1', 'Spine2'].forEach((r, i) => putar(A, L.filter(n => !(i > 0 && n === 'Spine') && !(i > 1 && n === 'Spine1')), tb(A)[r].position, q)); }
  function nunduk(A, x = 0, y = 0) { putar(A, ['Head', 'HeadTop_End'], tb(A).Neck.position, new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, 0, 'YXZ'))); }
  return {raih, pijak, tekuk, nunduk, putar, tb}; })();
const {raih, pijak, tekuk, nunduk} = RAIH;
