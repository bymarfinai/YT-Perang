/* Alat bersama resep gerak racikan (tools/tripo/racik-gerak.cjs). Dijalankan di halaman galeri sebelum resep lain: window.__RK.
   Isi: kalibrasi telapak rata dari kulit sol, ambil pose klip Tripo, campur pose, IK tungkai dan lengan ke titik dunia, langkah di tanah
   (datar atau miring) dengan tumit terangkat dan berguling di bola kaki, titik kunci halus (Hermite), dan panggang ke data klip.
   Satuan meter, tokoh menghadap +z, kiri = +x. Pola resep:
     const K = __RK.siap();                         // kalibrasi (pose idle)
     return K.panggang(DUR, t => { K.terap(K.pose('tripo:idle', t)); K.pinggul([x,y,z], yaw); K.kaki('Left', P, {yaw}); ... }, meta);
   Semua klip racikan kakinya diletakkan sendiri: data membawa kakiTetap, jadi lapisan kaki galeri (lantai datar) tidak dipasang lagi. */
window.__RK = (() => {
  const T = THREE, V = (x, y, z) => new T.Vector3(x, y, z), K = {};
  const sst = K.sst = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a || 1e-9))); return u * u * u * (u * (u * 6 - 15) + 10); };
  K.mix = (a, b, u) => a + (b - a) * u; K.V = V; K.clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  K.bez = (p, u) => { const w = 1 - u; return p[0].clone().multiplyScalar(w * w * w).addScaledVector(p[1], 3 * w * w * u).addScaledVector(p[2], 3 * w * u * u).addScaledVector(p[3], u * u * u); };
  const rotX = K.rotX = a => new T.Quaternion().setFromAxisAngle(V(1, 0, 0), a), rotY = K.rotY = a => new T.Quaternion().setFromAxisAngle(V(0, 1, 0), a), rotZ = K.rotZ = a => new T.Quaternion().setFromAxisAngle(V(0, 0, 1), a);
  // titik kunci [t, v1, v2, ...]: Hermite dengan kemiringan nol di titik balik (tidak melampaui), kolom i
  K.hermite = (Kc, i, t) => { if (t <= Kc[0][0]) return Kc[0][i]; if (t >= Kc.at(-1)[0]) return Kc.at(-1)[i]; let j = 0; while (j < Kc.length - 2 && t > Kc[j + 1][0]) j++; const a = Kc[j], b = Kc[j + 1], dt = b[0] - a[0], u = (t - a[0]) / (dt || 1);
    const tg = q => { if (q === 0 || q === Kc.length - 1) return 0; const p = Kc[q - 1], n = Kc[q + 1], s1 = Kc[q][i] - p[i], s2 = n[i] - Kc[q][i]; return s1 * s2 <= 0 ? 0 : (n[i] - p[i]) / (n[0] - p[0]); };
    const m0 = tg(j) * dt, m1 = tg(j + 1) * dt, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * a[i] + (u3 - 2 * u2 + u) * m0 + (-2 * u3 + 3 * u2) * b[i] + (u3 - u2) * m1; };
  K.kunci = (Kc, t) => Kc[0].slice(1).map((_, i) => K.hermite(Kc, i + 1, t));
  let R, A, B, k;
  const m = x => x.clone().multiplyScalar(k), dunia = K.dunia = x => (x.isVector3 ? x.clone() : V(...x)).divideScalar(k);
  K.P = n => m(A.P(B[n]));                                    // posisi dunia tulang (meter)
  K.wq = n => A.wq(B[n]);
  K.segar = () => R.model.updateMatrixWorld(true);
  K.ambil = () => { const q = {}; for (const b in B) q[b] = B[b].quaternion.clone(); q._h = B.Hips.position.clone(); return q; };
  // pose klip di waktu t (disimpan per 1/60 dtk, jadi aman dipanggil tiap frame dari dua klip berganti-ganti)
  const _ps = {}; K.pose = (klip, t) => { const d = K.dur(klip), tt = Math.max(0, Math.min(t, d - 1e-4)), kn = klip + '@' + Math.round(tt * 60); if (_ps[kn]) return _ps[kn];
    if (K._kl !== klip) { __lapis(0); __pilih(klip); K._kl = klip; } __set(Math.round(tt * 60) / 60); K.segar(); return _ps[kn] = K.ambil(); };
  K.siklus = (klip, t) => { const d = K.dur(klip); return K.pose(klip, ((t % d) + d) % d); };
  const _du = {}; K.dur = klip => _du[klip] ?? (K._kl = klip, __lapis(0), __pilih(klip), _du[klip] = __dur());
  K.terap = (p, saring) => { for (const b in B) if (p[b] && (!saring || saring(b))) B[b].quaternion.copy(p[b]); K.segar(); };
  K.campur = (a, b, w, saring) => { const o = {}; for (const n in B) o[n] = !saring || saring(n) ? a[n].clone().slerp(b[n], typeof w === 'function' ? w(n) : w) : a[n].clone(); o._h = a._h.clone().lerp(b._h, typeof w === 'function' ? 0 : w); return o; };
  K.ATAS = /^(Spine|Spine1|Spine2|Neck|Head|LeftShoulder|LeftArm|LeftForeArm|LeftHand|RightShoulder|RightArm|RightForeArm|RightHand)$/;
  K.LENGAN = /Shoulder|Arm|Hand/; K.TUNGKAI = /UpLeg|Leg|Foot|Toe/;
  K.putar = (n, sumbu, a) => { A.putarSumbu(B[n], sumbu.isVector3 ? sumbu : V(...sumbu), a); K.segar(); };
  // pinggul: posisi dunia (meter) + putar hadap (yaw) + condong maju (pitch, + = membungkuk) dan miring (roll), di atas sikap pinggul kalibrasi
  K.pinggul = (p, yaw = 0, pitch = 0, roll = 0, qDasar) => { const P = p.isVector3 ? p : V(...p); B.Hips.position.copy(B.Hips.parent.worldToLocal(dunia(P)));
    const q = rotY(yaw).multiply(rotX(pitch)).multiply(rotZ(roll)).multiply(qDasar || K.qPinggul); A.setW(B.Hips, q); K.segar(); };
  K.siap = () => {
    R = __R; A = R.A; B = R.B; k = R.k; K.B = B; K.R = R;
    K.terap(K.pose('tripo:idle', 0)); K.diam = K.ambil(); K.qPinggul = A.wq(B.Hips).clone();
    const qKaki = K.qKaki = { Left: A.wq(B.LeftFoot), Right: A.wq(B.RightFoot) }, qJari = K.qJari = { Left: A.wq(B.LeftToeBase), Right: A.wq(B.RightToeBase) };
    K.pinggulDiam = K.P('Hips').y; const ball = K.ball = {}, ujung = K.ujung = {}, tinggiSol = {}, panjang = K.panjang = {}, lengan = K.lengan = {};
    const sm = R.sm, gm = sm.geometry, nb = sm.skeleton.bones.map(b => YTGerakLapis.nm(b.name)), idSol = { Left: [], Right: [] };
    for (let i = 0; i < gm.attributes.position.count; i += 2) for (const s of ['Left', 'Right']) { let w = 0; for (let c = 0; c < 4; c++) { const n = nb[gm.attributes.skinIndex.getComponent(i, c)]; if (n.startsWith(s) && /Foot|Toe/.test(n)) w += gm.attributes.skinWeight.getComponent(i, c); } if (w > .5) idSol[s].push(i); }
    const vv = new T.Vector3(), solRel = s => { sm.skeleton.update(); const f = K.P(s + 'Foot'); return idSol[s].map(i => { sm.getVertexPosition(i, vv); return vv.clone().applyMatrix4(sm.matrixWorld).multiplyScalar(k).sub(f); }); };
    K.solRel = solRel;
    for (const s of ['Left', 'Right']) {
      // telapak rata: ukur kulit sol, miringkan sampai tumit dan ujung sama tinggi (3 kali), dan luruskan ke depan (+z)
      for (let u = 0; u < 3; u++) { const L = solRel(s), f = K.P(s + 'Foot'), zb = K.P(s + 'ToeBase').z - f.z, hl = L.filter(p => p.z < -.02), tl = L.filter(p => p.z > zb + .015);
        const yh = Math.min(...hl.map(p => p.y)), yt = Math.min(...tl.map(p => p.y)), zh = hl.reduce((a, p) => a + p.z, 0) / hl.length, zt = tl.reduce((a, p) => a + p.z, 0) / tl.length, dl = Math.atan2(yt - yh, zt - zh);
        qKaki[s] = rotX(dl).multiply(qKaki[s]); qJari[s] = rotX(dl).multiply(qJari[s]); A.setW(B[s + 'Foot'], qKaki[s]); A.setW(B[s + 'ToeBase'], qJari[s]); K.segar(); }
      const f = K.P(s + 'Foot'); ball[s] = K.P(s + 'ToeBase').sub(f); ujung[s] = K.P(s + 'Toe_End').sub(f); tinggiSol[s] = -Math.min(...solRel(s).map(p => p.y)) + .003;
      const L = solRel(s); K.tumitZ = Math.min(K.tumitZ ?? 9, ...L.map(p => p.z)); K.ujungZ = Math.max(K.ujungZ ?? -9, ...L.map(p => p.z));
      const a = K.P(s + 'UpLeg'), l = K.P(s + 'Leg'); panjang[s] = [a.distanceTo(l), l.distanceTo(f)];
      const ar = K.P(s + 'Arm'), fa = K.P(s + 'ForeArm'), h = K.P(s + 'Hand'); lengan[s] = [ar.distanceTo(fa), fa.distanceTo(h)];
    }
    K.a0 = (tinggiSol.Left + tinggiSol.Right) / 2; K.a0s = { ...tinggiSol };   // per kaki: sol kiri dan kanan tidak sama tebal di kulit             // tinggi pergelangan kaki di atas lantai saat telapak rata
    K.lebarKaki = Math.abs(K.P('LeftFoot').x - K.P('RightFoot').x) / 2;
    K.tanah = () => 0;                                          // resep boleh mengganti: tinggi tanah (m) di (x, z)
    return K;
  };
  // telapak rata di tanah pada (x, z) hadap yaw: titik pergelangan + sudut tukik tanah di arah telapak
  //   tanah tidak rata (tepi lereng, anak tangga): garis sol diletakkan di atas semua titik tanah di bawahnya (tidak memotong tepi yang cembung)
  K.tapak = (s, x, z, yaw = 0, y) => { const f = V(Math.sin(yaw), 0, Math.cos(yaw)), S = [], N = 7; for (let i = 0; i < N; i++) { const u = K.tumitZ + .01 + (K.ujungZ - K.tumitZ - .02) * i / (N - 1); S.push([u, K.tanah(x + f.x * u, z + f.z * u)]); }
    const mu = S.reduce((a, q) => a + q[0], 0) / N, mh = S.reduce((a, q) => a + q[1], 0) / N; const m = S.reduce((a, q) => a + (q[0] - mu) * (q[1] - mh), 0) / S.reduce((a, q) => a + (q[0] - mu) ** 2, 0);
    const c = Math.max(...S.map(q => q[1] - q[0] * m));
    const mir = -Math.atan(m), yy = y != null ? y : c + (K.a0s[s] ?? K.a0) / Math.cos(mir); return { p: V(x, yy, z), yaw, a: mir }; };
  // putar telapak di sendi bola kaki (tumit terangkat / mendarat dengan bola kaki): pergelangan P0 hadap yaw, tukik a
  K.putarBola = (s, P0, yaw, a, a0 = 0) => { const qb = rotY(yaw).multiply(rotX(a0)), C = P0.clone().add(V(0, K.ball[s].y, K.ball[s].z).applyQuaternion(qb)), q = rotY(yaw).multiply(rotX(a)).multiply(rotY(-yaw)); return C.clone().add(P0.clone().sub(C).applyQuaternion(q)); };
  K.putarTumit = (s, P0, yaw, a, a0 = 0) => { const C = P0.clone().add(V(0, -K.a0 + .02, K.tumitZ + .03).applyQuaternion(rotY(yaw).multiply(rotX(a0)))), q = rotY(yaw).multiply(rotX(a)).multiply(rotY(-yaw)); return C.clone().add(P0.clone().sub(C).applyQuaternion(q)); };
  // IK tungkai: pergelangan ke P (meter), telapak hadap yaw, tukik a (+ = ujung turun), jari j (default = a), guling g; lutut ke arah 'lutut' (vektor dunia) atau ke depan telapak
  K.kaki = (s, P, o = {}) => { const a = B[s + 'UpLeg'], l = B[s + 'Leg'], f = B[s + 'Foot'], S0 = A.P(a), ke = dunia(P), [l1, l2] = K.panjang[s].map(x => x / k), v = ke.clone().sub(S0), D = v.length(), j = Math.min(Math.max(D, Math.abs(l1 - l2) + 1e-4), (l1 + l2) * .9995), dn = v.normalize();
    const yaw = o.yaw || 0, kt = (o.lutut ? (o.lutut.isVector3 ? o.lutut.clone() : V(...o.lutut)) : V(Math.sin(yaw), 0, Math.cos(yaw)).add(V((s === 'Left' ? 1 : -1) * .12, .25, 0).applyQuaternion(rotY(yaw)))); kt.addScaledVector(dn, -kt.dot(dn)).normalize();
    const ca = Math.min(1, Math.max(-1, (l1 * l1 + j * j - l2 * l2) / (2 * l1 * j))), lt = S0.clone().addScaledVector(dn, ca * l1).addScaledVector(kt, Math.sqrt(1 - ca * ca) * l1);
    A.arahkan(a, l, lt); A.arahkan(l, f, S0.clone().addScaledVector(dn, j));
    const qy = rotY(yaw), qa = qy.clone().multiply(rotX(o.a || 0)).multiply(rotZ(o.g || 0));
    A.setW(f, (o.qKaki ? o.qKaki.clone() : qa.clone().multiply(K.qKaki[s]))); A.setW(B[s + 'ToeBase'], qy.clone().multiply(rotX(o.j != null ? o.j : (o.a || 0))).multiply(rotZ(o.g || 0)).multiply(K.qJari[s]));
    if (o.E && (o.wE == null || o.wE > 0)) { K.segar(); const E = dunia(o.E), U = A.P(B[s + 'Toe_End']), O = A.P(B[s + 'ToeBase']), lj = U.distanceTo(O), w = (o.wE == null ? 1 : o.wE) * Math.max(0, 1 - Math.max(0, E.distanceTo(O) * k - lj * k) / .012);
      if (w > 0) A.arahkan(B[s + 'ToeBase'], B[s + 'Toe_End'], O.clone().add(U.clone().sub(O).normalize().lerp(E.clone().sub(O).normalize(), w).normalize().multiplyScalar(lj))); }
    K.segar(); return Math.max(0, D * k - (l1 + l2) * k * .985); };
  // IK lengan: pergelangan tangan ke P (meter); siku ke arah 'siku' (vektor dunia, default ke bawah-luar-belakang); q = putaran dunia telapak tangan (opsional)
  K.tangan = (s, P, o = {}) => { const a = B[s + 'Arm'], l = B[s + 'ForeArm'], h = B[s + 'Hand'], S0 = A.P(a), ke = dunia(P), [l1, l2] = K.lengan[s].map(x => x / k), v = ke.clone().sub(S0), D = v.length(), j = Math.min(Math.max(D, Math.abs(l1 - l2) + 1e-4), (l1 + l2) * .9995), dn = v.normalize();
    const sg = s === 'Left' ? 1 : -1, kt = o.siku ? (o.siku.isVector3 ? o.siku.clone() : V(...o.siku)) : V(sg * .5, -1, -.35); kt.addScaledVector(dn, -kt.dot(dn)).normalize();
    const qh = o.q ? o.q.clone() : null, ca = Math.min(1, Math.max(-1, (l1 * l1 + j * j - l2 * l2) / (2 * l1 * j))), lt = S0.clone().addScaledVector(dn, ca * l1).addScaledVector(kt, Math.sqrt(1 - ca * ca) * l1);
    const w = o.w == null ? 1 : o.w; if (w < 1) { const qa = a.quaternion.clone(), ql = l.quaternion.clone(); A.arahkan(a, l, lt); A.arahkan(l, h, S0.clone().addScaledVector(dn, j)); a.quaternion.copy(qa.slerp(a.quaternion, w)); K.segar(); l.quaternion.copy(ql.slerp(l.quaternion, w)); }
    else { A.arahkan(a, l, lt); A.arahkan(l, h, S0.clone().addScaledVector(dn, j)); }
    if (qh) { K.segar(); const q0 = A.wq(h).clone(); A.setW(h, w < 1 ? q0.slerp(qh, w) : qh); }
    K.segar(); return Math.max(0, D * k - (l1 + l2) * k * .995); };
  // arahkan telapak tangan: jari (Middle1) ke arah 'jari', punggung tangan ke arah 'punggung' (vektor dunia) → putaran dunia untuk K.tangan({q})
  K.arahTangan = (s, jari, punggung) => { const h = B[s + 'Hand'], q0 = A.wq(h), Pj = A.P(B[s + 'HandMiddle1']).sub(A.P(h)).normalize(), Pp = A.P(B[s + 'HandPinky1']).sub(A.P(B[s + 'HandIndex1'])).normalize(), n0 = (s === 'Right' ? Pj.clone().cross(Pp) : Pp.clone().cross(Pj)).normalize();
    const f = (jari.isVector3 ? jari.clone() : V(...jari)).normalize(), nb = (punggung.isVector3 ? punggung.clone() : V(...punggung)); nb.addScaledVector(f, -nb.dot(f)).normalize().negate();   // n0 = normal telapak (sisi dalam), jadi punggung dibalik
    const M0 = new T.Matrix4().makeBasis(Pj, n0, Pj.clone().cross(n0)), M1 = new T.Matrix4().makeBasis(f, nb, f.clone().cross(nb)), d = new T.Quaternion().setFromRotationMatrix(M1).multiply(new T.Quaternion().setFromRotationMatrix(M0).invert());
    return d.multiply(q0); };
  // genggam: tekuk jari (0 = lurus, 1 = kepal), ibu jari ikut separuh
  K.genggam = (s, w = 1, ibu = .6, jari = {}) => { for (const n in B) { const mm = n.match(new RegExp('^' + s + 'Hand(Index|Middle|Ring|Pinky|Thumb)([123])$')); if (!mm) continue; const ib = mm[1] === 'Thumb';   // jari: {Index: .1} = tekuk per jari (mis. telunjuk lurus untuk menunjuk)   // jari menekuk ke telapak: sumbu x lokal negatif; ibu jari: sumbu y (kiri −, kanan +) — diukur di cetakan
    const a = ib ? ibu * (mm[2] === '1' ? .35 : .6) * (s === 'Left' ? -1 : 1) : -(jari[mm[1]] ?? w) * (mm[2] === '1' ? 1.0 : mm[2] === '2' ? 1.25 : .9); B[n].quaternion.copy(R.rest[n].l).multiply(new T.Quaternion().setFromAxisAngle(ib ? V(0, 1, 0) : V(1, 0, 0), a)); } K.segar(); };
  // langkah kaki di tanah: rencana per kaki = [{t0, t1, ke: {x, z, yaw}, tinggi}] (urut waktu) + awal {x, z, yaw}. Hasil: fungsi t → {p, yaw, a, j, E, tapak}
  //   jenis 'maju' (tumit dulu), 'mundur' (bola kaki dulu), 'samping'/'putar' (telapak hampir rata)
  K.langkah = (s, awal, L, o = {}) => { const uL = .18, uD = .80, tp = c => K.tapak(s, c.x, c.z, c.yaw || 0), jariDi = Q => Q.p.clone().add(K.ujung[s].clone().applyQuaternion(rotY(Q.yaw).multiply(rotX(Q.a || 0))));
    return t => { let cur = awal; for (const x of L) if (t >= x.t1) cur = x.ke;
      const x = L.find(x => t >= x.t0 && t < x.t1);
      if (!x) { const A0 = tp(cur), nx = L.find(x => x.t0 > t), pra = nx ? (nx.pra ?? o.pra ?? .16) : 0;   // tumit kaki tumpu mulai terangkat sebelum diayun
        if (nx && pra > 0 && (nx.jenis || 'maju') !== 'samping' && t > nx.t0 - pra) { const a = (nx.angkat ?? .22) * sst(nx.t0 - pra, nx.t0, t); return { p: K.putarBola(s, A0.p, A0.yaw, a, A0.a), yaw: A0.yaw, a: A0.a + a, j: A0.a, E: jariDi(A0), tapak: 1 }; }
        return { p: A0.p, yaw: A0.yaw, a: A0.a, tapak: 1 }; }
      const i = L.indexOf(x), P0 = tp(i ? L[i - 1].ke : awal), A1 = tp(x.ke), u = (t - x.t0) / (x.t1 - x.t0), jn = x.jenis || 'maju', h = x.tinggi ?? .07, yawU = K.mix(P0.yaw, A1.yaw, sst(.15, .85, u));
      if (jn === 'samping') { const v = sst(0, 1, u), p = P0.p.clone().lerp(A1.p, v); p.y += Math.sin(Math.PI * u) * h; return { p, yaw: yawU, a: K.mix(P0.a, A1.a, v) + Math.sin(Math.PI * u) * .08, tapak: 0 }; }
      const a0 = x.pra === 0 ? 0 : (x.angkat ?? .22), aL = a0 + (x.dorong ?? .16), bola = jn === 'mundur' || x.darat === 'bola', aD = bola ? .22 : -(x.tumit ?? .2);
      const Pd = bola ? K.putarBola(s, A1.p, A1.yaw, aD, A1.a) : K.putarTumit(s, A1.p, A1.yaw, aD, A1.a);
      if (u < uL) { const a = a0 + (aL - a0) * sst(0, 1, u / uL); return { p: K.putarBola(s, P0.p, P0.yaw, a, P0.a), yaw: P0.yaw, a: P0.a + a, j: P0.a, E: jariDi(P0), tapak: 0 }; }
      if (u > uD) { const v = (u - uD) / (1 - uD), a = aD * (1 - sst(0, 1, v)); return bola ? { p: K.putarBola(s, A1.p, A1.yaw, a, A1.a), yaw: A1.yaw, a: A1.a + a, j: A1.a, E: jariDi(A1), wE: sst(0, .6, v), tapak: 0 } : { p: K.putarTumit(s, A1.p, A1.yaw, a, A1.a), yaw: A1.yaw, a: A1.a + a, tapak: 0 }; }
      const P1 = K.putarBola(s, P0.p, P0.yaw, aL, P0.a), v = (u - uL) / (uD - uL), top = Math.max(P1.y, Pd.y) + h;
      const C = [P1, V(K.mix(P1.x, Pd.x, .1), top, K.mix(P1.z, Pd.z, .1)), V(K.mix(P1.x, Pd.x, .8), top - h * .3, K.mix(P1.z, Pd.z, .8)), Pd];
      const a = K.mix(P0.a + aL, A1.a + aD, sst(.1, .75, v)), js = K.mix(P0.a, a, sst(0, .4, v));
      return { p: K.bez(C, sst(0, 1, v) * .6 + v * .4), yaw: yawU, a, j: bola ? K.mix(js, A1.a, sst(.7, 1, v)) : js, tapak: 0 }; }; };
  // waktu kaki terangkat (toe-off) di tripo:walk, untuk menyelaraskan ayunan lengan dengan kaki yang terayun
  K.lepasWalk = () => { if (K._lw) return K._lw; const d = K.dur('tripo:walk'), N = Math.round(d * 30), y = { Left: [], Right: [] }, o = { dur: d };
    for (let i = 0; i < N; i++) { K.terap(K.pose('tripo:walk', i / 30)); for (const s of ['Left', 'Right']) y[s].push(K.P(s + 'Foot').y); }
    for (const s of ['Left', 'Right']) { const mn = Math.min(...y[s]); for (let i = 0; i < N; i++) if (y[s][i] < mn + .02 && y[s][(i + 1) % N] >= mn + .02) { o[s] = (i + 1) / 30; break; } } return K._lw = o; };
  // waktu walk yang sepadan dengan langkah: kaki s mulai terayun di t0, satu langkah Ts detik (balik = ayunan lengan dibalik, untuk jalan mundur)
  // (klip tripo:walk berisi dua siklus = empat langkah; yang dipakai satu siklus mulai kaki kanan terangkat, jadi satu langkah = seperempat klip)
  K.tauWalk = (s, u, balik) => { const w = K.lepasWalk(), h = w.dur / 4, a = w.Right + (s === 'Right' ? 0 : h); return (((balik ? a + h - u * h : a + u * h) % w.dur) + w.dur) % w.dur; };
  // pose lari: f = fase siklus (0 = kaki kanan terangkat, 0,5 = kaki kiri). tripo:run berisi dua siklus dan ujungnya tidak bertemu: dipakai satu siklus saja
  K.lari = f => { const d = K.dur('tripo:run') / 2; return K.pose('tripo:run', .1 + ((((f + .25) % 1) + 1) % 1) * d); };
  // jalan umum: c = {DUR, meta, kaki: {Left: f(t), Right: f(t)} (dari K.langkah), pinggul: t → [x, y, z, yaw, pitch, roll], atas: t → {klip, tau, w, wl}, geser: t → [x, z] (dibuang, untuk klip berulang di tempat), sesudah(t)}
  K.jalan = c => K.rekam(c.DUR, (t, turun) => { const g = c.geser ? c.geser(t) : [0, 0], G = V(g[0], 0, g[1]), a = c.atas(t), P = K.siklus(a.klip || 'tripo:walk', a.tau);
    K.terap(K.campur(K.diam, P, n => K.LENGAN.test(n) ? a.w * (a.wl ?? .75) : a.w, n => K.ATAS.test(n)));
    const h = c.pinggul(t); K.pinggul(V(h[0], h[1] - turun, h[2]).sub(G), h[3] || 0, h[4] || 0, h[5] || 0); if (c.sesudah) c.sesudah(t, G);
    let s = 0; for (const sd of ['Left', 'Right']) { const ft = c.kaki[sd](t); ft.p = ft.p.clone().sub(G); if (ft.E) ft.E = ft.E.clone().sub(G); s = Math.max(s, K.pijak(sd, ft, c.lutut ? { lutut: c.lutut(sd, t) } : {})); }
    if (c.akhir) c.akhir(t, G); return c.benda ? { sisa: s, benda: c.benda(t, G) } : s; }, c.meta);
  // jalan berencana (klip berulang, dipanggang di tempat; dipakai gerak berdua dan gerak dengan benda): langkah bergantian dengan asal digeser (ox, oz) dan fase (detik)
  K.rencanaJalan = ({ Ts, d, ox = 0, oz = 0, fase = 0, tinggi = .06 }) => {
    const lb = K.lebarKaki * .95, ay = .72, v = d / Ts, L = { Left: [], Right: [] }, awal = {}, pos = (s, k) => ({ x: ox + (s === 'Left' ? 1 : -1) * lb, z: oz + k * d - v * fase, yaw: 0 });
    for (let k = -4; k <= 8; k++) { const s = k % 2 === 0 ? 'Right' : 'Left'; if (!(s in awal)) awal[s] = pos(s, k - 1); L[s].push({ t0: k * Ts - fase, t1: k * Ts - fase + ay * Ts, ke: pos(s, k), jenis: 'maju', tinggi }); }
    const kaki = { Left: K.langkah('Left', awal.Left, L.Left), Right: K.langkah('Right', awal.Right, L.Right) }, tg = K.tengah(kaki, Ts);
    return { kaki, v, ay, pinggulDi: t => { const c = tg(t); return K.V(c[0] + .012 * Math.sin(Math.PI * (t + fase - ay * Ts) / Ts), K.pinggulDiam - .025 - .012 * (.5 + .5 * Math.cos(2 * Math.PI * (t + fase - ay * Ts) / Ts)), c[1] + .03); } }; };
  K.jalanRencana = (R0, { Ts, fase = 0, condong = .04, wl = .5, sesudah, meta = {} }) => K.jalan({ DUR: 2 * Ts, kaki: R0.kaki, meta: { jenis: 'siklus', laju: [0, 0, +(R0.v * 2 * Ts).toFixed(4)], ...meta }, geser: t => [0, R0.v * t],
    pinggul: t => { const h = R0.pinggulDi(t); return [h.x, h.y, h.z, 0, condong]; },
    atas: t => { const u = (t + fase) / Ts, k = Math.floor(u), s = ((k % 2) + 2) % 2 === 0 ? 'Right' : 'Left'; return { tau: K.tauWalk(s, u - k), w: .5, wl }; }, sesudah });

  // titik tengah kedua telapak (x, z), dirata-rata selebar satu langkah Ts: lintasan pinggul yang mulus untuk jalan berencana
  K.tengah = (kaki, Ts, maju = 0) => { const c = {}; return t => { const kn = Math.round(t * 60); if (c[kn]) return c[kn]; let x = 0, z = 0; const N = 12;
    for (let i = 0; i < N; i++) { const u = t + (i / (N - 1) - .5) * Ts, a = kaki.Left(u).p, b = kaki.Right(u).p; x += (a.x + b.x) / 2; z += (a.z + b.z) / 2; } return c[kn] = [x / N, z / N + maju]; }; };
  // deret langkah lurus ke +z: P = panjang tiap langkah (0 = merapat ke kaki satunya), kanan dulu. Hasil {kaki, DUR, tengah, mulai, akhir}
  K.deret = ({ P, Ts, A0 = .4, z0 = 0, ayun = .72, tinggi = .07, akhir = .6, mulai = 'Right', lebar, opsi = {} }) => { const lb = lebar ?? K.lebarKaki * .95, L = { Left: [], Right: [] };
    const awal = { Right: { x: -lb, z: z0, yaw: 0 }, Left: { x: lb, z: z0, yaw: 0 } }, cur = { Right: { ...awal.Right }, Left: { ...awal.Left } };
    P.forEach((d, i) => { const s = (i % 2 === 0) === (mulai === 'Right') ? 'Right' : 'Left', o2 = s === 'Right' ? 'Left' : 'Right', t0 = A0 + i * Ts, ke = { x: cur[s].x, z: d ? cur[o2].z + d : cur[o2].z, yaw: 0 }; L[s].push({ t0, t1: t0 + ayun * Ts, ke, tinggi: d ? tinggi : tinggi * .6, ...opsi }); cur[s] = ke; });
    const kaki = { Left: K.langkah('Left', awal.Left, L.Left), Right: K.langkah('Right', awal.Right, L.Right) };
    return { kaki, L, DUR: A0 + P.length * Ts + akhir, tengah: K.tengah(kaki, Ts), sisi: i => (i % 2 === 0) === (mulai === 'Right') ? 'Right' : 'Left' }; };
  // pasang satu telapak dari hasil K.langkah
  K.pijak = (s, ft, o = {}) => K.kaki(s, ft.p, { yaw: ft.yaw, a: ft.a, j: ft.j, E: ft.E, wE: ft.wE, ...o });
  // rekam: f(t, turun) memasang pose (pinggul diturunkan 'turun' meter) dan mengembalikan kekurangan tungkai terpanjang (m).
  // Tiga putaran: pinggul diturunkan seperlunya supaya tungkai sampai, dihaluskan di waktu (melingkar kalau siklus). Lalu dipanggang.
  K.rekam = (DUR, f, meta = {}, o = {}) => { const NF = Math.round(DUR * 30) + 1, sik = meta.jenis === 'siklus', ix = i => sik ? ((i % (NF - 1)) + NF - 1) % (NF - 1) : Math.min(NF - 1, Math.max(0, i)); let turun = new Float32Array(NF); const diag = [];
    for (let i = 0; i < NF; i += 3) { const r = f(i / 30, 0), d = (r && typeof r === 'object' ? r.sisa : r) || 0; if (d > .03) diag.push([+(i / 30).toFixed(2), +(d * 100).toFixed(0)]); }
    for (let u = 0; u < (o.putaran ?? 3); u++) { const butuh = new Float32Array(NF); for (let i = 0; i < NF; i++) { const r = f(i / 30, turun[i]); butuh[i] = turun[i] + ((r && typeof r === 'object' ? r.sisa : r) || 0) * 1.15; } const L = 6;
      const mx = Float32Array.from(butuh, (_, i) => { let v = 0; for (let j = -L; j <= L; j++) v = Math.max(v, butuh[ix(i + j)]); return v; });
      turun = Float32Array.from(mx, (_, i) => { let s = 0, w = 0; for (let j = -L; j <= L; j++) { const g = Math.exp(-(j * j) / 18); s += g * mx[ix(i + j)]; w += g; } return Math.max(s / w, butuh[i]); }); }
    const r = K.panggang(DUR, (t, i) => { const x = f(t, turun[i]); return x && typeof x === 'object' ? x : { sisa: x }; }, meta); r.turunMaks = +(Math.max(...turun) * 100).toFixed(1); r.diag = diag; return r; };
  // panggang: fungsi pose(t, i) dipanggil per frame (30/dtk). Mengembalikan data klip (semua tulang klip walk) + benda (opsional: pose() boleh mengembalikan {benda: [[x,y,z,qx,qy,qz,qw], ...]})
  K.panggang = (DUR, pose, meta = {}) => {
    const FPS = 30, NF = Math.round(DUR * FPS) + 1; if (K._kl !== 'tripo:walk') { __pilih('tripo:walk'); K._kl = 'tripo:walk'; } const nama = __K['tripo:walk'].tulang, tl = nama.map(x => B[YTGerakLapis.nm(x)]);
    const q = new Float32Array(nama.length * NF * 4), hp = new Float32Array(NF * 3), bd = []; let sisa = 0;
    const erat = window.__erat = { Left: [], Right: [] }, tg = { Left: [], Right: [] }, ada = { Left: false, Right: false };   // meta.tangan: titik pergelangan per frame untuk tangan yang memegang benda (K.pg = {Right: w} di resep)
    for (let i = 0; i < NF; i++) { K.pg = K.erat = null; let r = pose(i / FPS, i) || {}; if (typeof r === 'number') r = { sisa: r }; if (r.sisa) sisa = Math.max(sisa, r.sisa); if (r.benda) bd.push(r.benda.map(b => b.map(x => +x.toFixed(4))));
      for (const s of ['Left', 'Right']) { const w = K.pg && K.pg[s] || 0; if (w > 0) ada[s] = true; erat[s].push(Math.min(w, K.erat && K.erat[s] != null ? K.erat[s] : 1)); const h = K.P(s + 'Hand'), j = K.P(s + 'HandMiddle1').sub(h).normalize(), n = YTGerakLapis.normalTelapak(R, s); tg[s].push([h.x, h.y, h.z, j.x, j.y, j.z, n.x, n.y, n.z, w].map(x => +x.toFixed(4))); }
      tl.forEach((b, j) => { const o = (j * NF + i) * 4, x = b.quaternion; if (i) { const p = (j * NF + i - 1) * 4; if (q[p] * x.x + q[p + 1] * x.y + q[p + 2] * x.z + q[p + 3] * x.w < 0) { q.set([-x.x, -x.y, -x.z, -x.w], o); return; } } q.set([x.x, x.y, x.z, x.w], o); });
      hp.set([B.Hips.position.x, B.Hips.position.y, B.Hips.position.z], i * 3); }
    // jari kaki: laju putar dibatasi 10°/frame (maju lalu mundur) supaya jari yang dilepas dari lantai tidak meloncat
    for (const nmJ of ['LeftToeBase', 'RightToeBase']) { const j = tl.indexOf(B[nmJ]), MX = 10 * Math.PI / 180, ambilQ = i => new T.Quaternion().fromArray(q, (j * NF + i) * 4);
      for (const ar of [1, -1]) for (let i = ar > 0 ? 1 : NF - 2; ar > 0 ? i < NF : i >= 0; i += ar) { const a = ambilQ(i - ar), b = ambilQ(i); if (a.dot(b) < 0) b.set(-b.x, -b.y, -b.z, -b.w); a.rotateTowards(b, MX); a.toArray(q, (j * NF + i) * 4); } }
    const out = { n: NF, fps: FPS, tulang: nama, pinggul: nama[0], q: Array.from(q), h: Array.from(hp), dur: +DUR.toFixed(3), sisa: +(sisa * 100).toFixed(2), meta: { ...meta } };
    if (ada.Left || ada.Right) out.meta.tangan = { ...(ada.Left ? { Left: tg.Left } : {}), ...(ada.Right ? { Right: tg.Right } : {}) };
    if (bd.length && meta.benda) out.meta.benda = meta.benda.map((b, j) => b.gerak ? { ...b, f: bd.map(x => x[j]) } : b);
    return out; };
  // titik kulit terendah (m) dari bagian badan yang tulangnya cocok dengan regex (mis. /Spine|Hips|Neck|Head/): untuk meletakkan badan di tanah
  K.terendah = (re, saring) => { const sm = R.sm, g = sm.geometry, kn = String(re); if (!K._td) K._td = {}; if (!K._td[kn]) { const nb = sm.skeleton.bones.map(b => YTGerakLapis.nm(b.name)), L = []; for (let i = 0; i < g.attributes.position.count; i += 4) { let w = 0; for (let c = 0; c < 4; c++) if (re.test(nb[g.attributes.skinIndex.getComponent(i, c)])) w += g.attributes.skinWeight.getComponent(i, c); if (w > .5) L.push(i); } K._td[kn] = L; }
    sm.skeleton.update(); const v = new T.Vector3(), w = new T.Vector3(); let mn = 9; for (const i of K._td[kn]) { sm.getVertexPosition(i, v); v.applyMatrix4(sm.matrixWorld); if (saring && !saring(w.copy(v).multiplyScalar(k))) continue; if (v.y < mn) mn = v.y; } return mn * k; };   // saring(P meter): hanya titik yang lolos
  // titik kulit tertinggi (m) dari tulang yang cocok re; saring(P meter) seperti K.terendah. Untuk tangan di bawah benda
  K.tertinggi = (re, saring) => { K.terendah(re, () => false); const sm = R.sm, v = new T.Vector3(), w = new T.Vector3(); let mx = -9; sm.skeleton.update(); for (const i of K._td[String(re)]) { sm.getVertexPosition(i, v); v.applyMatrix4(sm.matrixWorld); if (saring && !saring(w.copy(v).multiplyScalar(k))) continue; if (v.y > mx) mx = v.y; } return mx * k; };
  // titik kulit terjauh ke arah 'arah' (vektor dunia) dari tulang yang cocok re, di SEMUA kulit tokoh (sarung tangan, mantel ikut); hasil: nilai v·arah (m) dan titiknya
  K.terjauh = (re, arah, saring) => { const kn = 'J' + String(re); if (!K._tj) K._tj = {}; if (!K._tj[kn]) { const L = []; R.model.traverse(m => { if (!m.isSkinnedMesh) return; const g = m.geometry, nb = m.skeleton.bones.map(b => YTGerakLapis.nm(b.name)), ix = [];
      for (let i = 0; i < g.attributes.position.count; i += 2) { let w = 0; for (let c = 0; c < 4; c++) if (re.test(nb[g.attributes.skinIndex.getComponent(i, c)])) w += g.attributes.skinWeight.getComponent(i, c); if (w > .5) ix.push(i); } if (ix.length) L.push([m, ix]); }); K._tj[kn] = L; }
    const v = new T.Vector3(), u = arah.clone().normalize(); let mx = -9, P = null; for (const [m, ix] of K._tj[kn]) { m.skeleton.update(); for (const i of ix) { m.getVertexPosition(i, v); v.applyMatrix4(m.matrixWorld).multiplyScalar(k); if (saring && !saring(v)) continue; const d = v.dot(u); if (d > mx) { mx = d; P = v.clone(); } } } return { d: mx, P }; };
  // jejak satu titik (lutut, tangan): daftar pindah [{t0, t1, ke: V, tinggi}] dari awal; busur naik di tengah
  K.jejak = (awal, L) => t => { let cur = awal; for (const x of L) if (t >= x.t1) cur = x.ke; const x = L.find(x => t >= x.t0 && t < x.t1); if (!x) return { p: cur.clone(), u: -1 };
    const i = L.indexOf(x), P0 = i ? L[i - 1].ke : awal, u = (t - x.t0) / (x.t1 - x.t0), p = P0.clone().lerp(x.ke, sst(0, 1, u)); p.y += Math.sin(Math.PI * u) * (x.tinggi ?? .05); return { p, u }; };
  // pindah asal: seluruh pose diputar yaw (radian) mengelilingi titik C (meter, di lantai) — untuk tokoh pasangan yang memakai resep yang sama dari sisi seberang
  K.putarAsal = (yaw, C) => { const q = rotY(yaw), P = K.P('Hips').sub(C).applyQuaternion(q).add(C); B.Hips.position.copy(B.Hips.parent.worldToLocal(dunia(P))); A.setW(B.Hips, q.multiply(A.wq(B.Hips))); K.segar(); };
  // balik waktu hasil panggang (mis. turun tangga tegak = naik diputar mundur)
  K.balik = r => { if (window.__erat) for (const s in __erat) __erat[s].reverse(); const N = r.n, nb = r.tulang.length, q = r.q.slice(), h = r.h.slice(); for (let b = 0; b < nb; b++) for (let i = 0; i < N; i++) for (let c = 0; c < 4; c++) q[(b * N + i) * 4 + c] = r.q[(b * N + N - 1 - i) * 4 + c];
    for (let i = 0; i < N; i++) for (let c = 0; c < 3; c++) h[i * 3 + c] = r.h[(N - 1 - i) * 3 + c]; const o = { ...r, q, h, meta: { ...r.meta } }; if (o.meta.tangan) { o.meta.tangan = { ...o.meta.tangan }; for (const s in o.meta.tangan) o.meta.tangan[s] = o.meta.tangan[s].slice().reverse(); } if (o.meta.benda) o.meta.benda = o.meta.benda.map(b => b.f ? { ...b, f: b.f.slice().reverse() } : b); return o; };
  return K;
})();
