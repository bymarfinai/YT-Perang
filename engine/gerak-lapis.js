/* engine/gerak-lapis.js — gerak berlapis untuk tokoh ber-rig Mixamo (mis. hasil auto-rig Tripo).
   Lapisan, dipasang berurutan tiap frame:
     1. pindah  : klip mocap assets/gerak/v3 (rotasi lokal rangka Opa, assets/gerak/rangka-opa.json) → rig sasaran.
                  Arah tiap ruas tulang disamakan dengan sumber; proporsi sasaran dipertahankan.
     2. tanah   : telapak yang menapak diratakan dengan tanah, lalu pinggul digeser supaya kontak kaki sama dengan sumber (tidak melayang / tembus).
     3. senjata : benda dulu, tangan menyusul. Senapan ditaruh dari badan (popor di bahu / dada / pinggul, laras ke sasaran),
                  badan diserongkan & condong, kepala diarahkan (pipi ke popor), lalu dua lengan IK ke gagang.
                  Jadwal: tembak (hentakan + kilat), kokang (tangan kanan ke tuas, senapan tetap di bahu).
     4. tabrak  : titik lengan (siku, lengan bawah, pergelangan, telapak) yang masuk badan didorong keluar.
     5. ukur    : angka untuk gerbang mutu (lengan masuk badan, kaki tembus tanah, tangan↔gagang, senapan↔kepala).
   Semua ukuran tubuh dalam METER untuk tokoh setinggi 1,75 m; rig sasaran boleh berskala apa pun (dikonversi lewat R.k).
   Tanpa ketergantungan selain THREE. Global: YTGerakLapis (browser) / module.exports (node). */
(function (root, f) { if (typeof module === 'object' && module.exports) module.exports = f(); else root.YTGerakLapis = f(); })(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const nm = s => String(s).replace(/^mixamorig:?/, '');
  const jepit = (x, a, b) => Math.min(b, Math.max(a, x));
  const sst = (a, b, x) => { const t = jepit((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const ANAK = { Hips: 'Spine', Spine: 'Spine1', LeftUpLeg: 'LeftLeg', LeftLeg: 'LeftFoot', LeftFoot: 'LeftToeBase', RightUpLeg: 'RightLeg', RightLeg: 'RightFoot', RightFoot: 'RightToeBase',
    LeftShoulder: 'LeftArm', LeftArm: 'LeftForeArm', LeftForeArm: 'LeftHand', RightShoulder: 'RightArm', RightArm: 'RightForeArm', RightForeArm: 'RightHand', Neck: 'Head' };
  const RANTAI = [['LeftShoulder', 'LeftArm'], ['RightShoulder', 'RightArm'], ['LeftArm', 'LeftForeArm'], ['RightArm', 'RightForeArm'], ['LeftForeArm', 'LeftHand'], ['RightForeArm', 'RightHand'],
    ['LeftUpLeg', 'LeftLeg'], ['RightUpLeg', 'RightLeg'], ['LeftLeg', 'LeftFoot'], ['RightLeg', 'RightFoot'], ['LeftFoot', 'LeftToeBase'], ['RightFoot', 'RightToeBase']];
  const KAKI = ['LeftFoot', 'RightFoot', 'LeftToeBase', 'RightToeBase'];

  /* ---------- alat dasar ---------- */
  function alat(THREE) {
    const V = () => new THREE.Vector3(), Q = () => new THREE.Quaternion();
    const P = o => o.getWorldPosition(V()), wq = o => o.getWorldQuaternion(Q());
    const setW = (b, qw) => { b.quaternion.copy(wq(b.parent).invert().multiply(qw)); b.updateMatrixWorld(true); };
    const putarW = (b, qd) => setW(b, qd.clone().multiply(wq(b)));   // putar tulang di ruang dunia (qd dikalikan dari kiri)
    const putarSumbu = (b, ax, a) => { if (a) putarW(b, Q().setFromAxisAngle(ax, a)); };
    const arahkan = (b, anak, ke) => { const o = P(b), d0 = P(anak).sub(o), d1 = ke.clone().sub(o); if (d0.lengthSq() < 1e-12 || d1.lengthSq() < 1e-12) return; putarW(b, Q().setFromUnitVectors(d0.normalize(), d1.normalize())); };
    const dalam = o => { let n = 0; for (let x = o; x; x = x.parent) n++; return n; };
    return { V, Q, P, wq, setW, putarW, putarSumbu, arahkan, dalam };
  }

  /* ---------- 1. rig sasaran: ukur sekali, dalam pose istirahat (pose bind) ---------- */
  function rig(THREE, model, o = {}) {
    const A = alat(THREE), { V, Q, P, wq } = A;
    model.updateMatrixWorld(true);
    const B = {}; let sm = null;
    model.traverse(x => { if (x.isBone && !B[nm(x.name)]) B[nm(x.name)] = x; if (x.isSkinnedMesh && !sm) sm = x; });
    for (const n of ['Hips', 'Spine', 'Spine1', 'Neck', 'Head', 'LeftArm', 'LeftForeArm', 'LeftHand', 'RightArm', 'RightForeArm', 'RightHand', 'LeftUpLeg', 'RightUpLeg', 'LeftLeg', 'RightLeg', 'LeftFoot', 'RightFoot'])
      if (!B[n]) throw new Error('gerak-lapis: tulang ' + n + ' tidak ada di rig');
    const mqi = wq(model).invert(), mi = model.matrixWorld.clone().invert();
    const rest = {}; for (const n in B) rest[n] = { l: B[n].quaternion.clone(), p: B[n].position.clone(), w: mqi.clone().multiply(wq(B[n])), pw: P(B[n]).applyMatrix4(mi) };
    const box = new THREE.Box3().setFromObject(model), H = o.tinggi || (box.max.y - box.min.y), k = 1.75 / H;   // k: satuan model → meter (tokoh 1,75 m)
    const urut = Object.keys(B).sort((a, b) => A.dalam(B[a]) - A.dalam(B[b]));
    const ruas = s => [P(B[s + 'Arm']).distanceTo(P(B[s + 'ForeArm'])), P(B[s + 'ForeArm']).distanceTo(P(B[s + 'Hand']))];
    const R = { THREE, A, model, B, sm, rest, H, k, urut, lengan: { Left: ruas('Left'), Right: ruas('Right') }, kakiIstirahat: Math.min(...KAKI.filter(n => B[n]).map(n => rest[n].pw.y)) };
    R.dada = B.Spine2 || B.Spine1;
    R.torso = ukurTorso(R);
    R.kepala = basisKepala(R);
    return R;
  }

  // penampang badan (elips per pita tinggi) dari verteks yang terutama ikut tulang punggung, di ruang istirahat
  function ukurTorso(R) {
    const { THREE, B, sm, rest, model } = R, PITA = 10;
    const y0 = rest.Hips.pw.y, y1 = Math.max(rest.LeftArm.pw.y, rest.RightArm.pw.y), cx = rest.Hips.pw.x;
    const pita = Array.from({ length: PITA }, () => ({ x: [], zf: [], zb: [] }));
    if (sm) {
      const g = sm.geometry, pos = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, bones = sm.skeleton.bones.map(b => nm(b.name));
      const ke = new THREE.Matrix4().copy(model.matrixWorld).invert().multiply(sm.bindMatrix), v = new THREE.Vector3(), PUNGGUNG = new Set(['Spine', 'Spine1', 'Spine2', 'Hips']);
      const zc0 = rest.Hips.pw.z;
      for (let i = 0; i < pos.count; i++) {
        let best = -1, wb = 0; for (let c = 0; c < 4; c++) { const w = sw.getComponent(i, c); if (w > wb) { wb = w; best = si.getComponent(i, c); } }
        if (wb < .5 || !PUNGGUNG.has(bones[best])) continue;
        v.fromBufferAttribute(pos, i).applyMatrix4(ke); if (v.y < y0 || v.y > y1) continue;
        const b = pita[Math.min(PITA - 1, Math.floor((v.y - y0) / (y1 - y0) * PITA))]; b.x.push(Math.abs(v.x - cx)); (v.z >= zc0 ? b.zf : b.zb).push(v.z - zc0);
      }
    }
    const pc = (a, p, d) => { if (!a.length) return d; const s = a.slice().sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(s.length * p))]; };
    const dw = .14 / R.k;   // cadangan kalau mesh tidak terbaca: badan 28 cm lebar
    return { y0, y1, cx, z0: rest.Hips.pw.z, pita: pita.map(b => ({ a: pc(b.x, .9, dw), zf: pc(b.zf, .9, .1 / R.k), zb: -pc(b.zb.map(z => -z), .75, .1 / R.k) })) };
  }

  // sumbu kepala di pose istirahat: atas = Head→HeadTop_End (atau Neck→Head), muka = +z model
  function basisKepala(R) {
    const { THREE, B, rest } = R;
    const atas = (B.HeadTop_End ? rest.HeadTop_End.pw.clone().sub(rest.Head.pw) : rest.Head.pw.clone().sub(rest.Neck.pw)).normalize();
    const muka = new THREE.Vector3(0, 0, 1).addScaledVector(atas, -atas.z).normalize(), x = new THREE.Vector3().crossVectors(atas, muka);
    const qb = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, atas, muka));
    return { lokal: rest.Head.w.clone().invert().multiply(qb) };   // basis kepala di ruang lokal tulang Head
  }

  /* ---------- sumber: rangka Opa dari assets/gerak/rangka-opa.json ---------- */
  function sumber(THREE, data) {
    const A = alat(THREE), akar = new THREE.Group(), B = {};
    for (const t of data.tulang) { const b = new THREE.Object3D(); b.name = t.n; b.position.fromArray(t.t); b.quaternion.fromArray(t.q); B[t.n] = b; }
    for (const t of data.tulang) (t.induk ? B[t.induk] : akar).add(B[t.n]);
    akar.updateMatrixWorld(true);
    const rest = {}; for (const n in B) rest[n] = { l: B[n].quaternion.clone(), w: A.wq(B[n]), pw: A.P(B[n]) };
    return { THREE, A, akar, B, rest, hip0: rest.Hips.pw.y, kaki0: Math.min(...KAKI.map(n => rest[n].pw.y)) };
  }

  /* ---------- pemindah klip ---------- */
  function pemindah(R, S) {
    const { THREE, B, rest, model } = R, A = R.A, { V, Q, P, wq } = A;
    const kor = {};
    for (const n in B) { kor[n] = Q(); const c = ANAK[n]; if (c && S.B[n] && S.B[c] && B[c]) { const ds = S.rest[c].pw.clone().sub(S.rest[n].pw).normalize(), dt = rest[c].pw.clone().sub(rest[n].pw).normalize(); kor[n].setFromUnitVectors(dt, ds); } }
    if (B.LeftHand) kor.LeftHand = kor.LeftForeArm; if (B.RightHand) kor.RightHand = kor.RightForeArm;
    const skalaY = (rest.Hips.pw.y - R.kakiIstirahat) / (S.hip0 - S.kaki0), qa = Q(), qb = Q();
    // pose sumber pada waktu t (detik)
    function poseSumber(c, t) {
      const n = c.n, sekali = c.jenis === 'sekali';
      let f = t * c.fps; f = sekali ? jepit(f, 0, n - 1) : ((f % n) + n) % n;
      const a = Math.floor(f), b = sekali ? Math.min(n - 1, a + 1) : (a + 1) % n, u = f - a, qA = c.q[a], qB = c.q[b];
      c.tulang.forEach((tn, k) => { const bn = S.B[tn]; if (!bn) return; qa.set(qA[k * 4], qA[k * 4 + 1], qA[k * 4 + 2], qA[k * 4 + 3]); qb.set(qB[k * 4], qB[k * 4 + 1], qB[k * 4 + 2], qB[k * 4 + 3]); bn.quaternion.copy(qa).slerp(qb, u); });
      const pa = c.p[a], pb = c.p[b]; let x = pa[0] + (pb[0] - pa[0]) * u, y = pa[1] + (pb[1] - pa[1]) * u, z = pa[2] + (pb[2] - pa[2]) * u;
      if (!sekali) { const g0 = c.p[0], g1 = c.p[n - 1], s = f / Math.max(1, n - 1); x -= g0[0] + (g1[0] - g0[0]) * s; z -= g0[2] + (g1[2] - g0[2]) * s; }   // siklus: di tempat
      else { x -= c.p[0][0]; z -= c.p[0][2]; }
      S.B.Hips.position.set(x, y, z); S.akar.updateMatrixWorld(true);
    }
    // pasang pose sumber ke rig sasaran
    function terap(c, t, o = {}) {
      poseSumber(c, t);
      const qM = wq(model), skala = skalaY;
      for (const n of R.urut) {
        const b = B[n];
        if (S.B[n]) { const w = A.wq(S.B[n]).multiply(S.rest[n].w.clone().invert()).multiply(kor[n]).multiply(rest[n].w); A.setW(b, qM.clone().multiply(w)); }
        else { b.quaternion.copy(rest[n].l); b.updateMatrixWorld(true); }
      }
      for (const [n, c2] of RANTAI) { if (!B[n] || !B[c2] || !S.B[n] || !S.B[c2]) continue; const ke = A.P(S.B[c2]).sub(A.P(S.B[n])).normalize().applyQuaternion(qM); A.arahkan(B[n], B[c2], A.P(B[n]).add(ke)); }
      // pinggul: posisi sumber diskalakan ke tinggi kaki-pinggul sasaran
      const hs = S.B.Hips.position, lok = new THREE.Vector3(rest.Hips.pw.x + hs.x * skala, R.kakiIstirahat + (hs.y - S.kaki0) * skala, rest.Hips.pw.z + hs.z * skala);
      B.Hips.position.copy(B.Hips.parent.worldToLocal(model.localToWorld(lok))); model.updateMatrixWorld(true);
      if (o.tanah !== false) { tanah(R, S, skala); telapak(R); tanah(R, S, skala); }
    }
    return { terap, poseSumber, kor };
  }

  /* ---------- 2. tanah: kontak kaki mengikuti sumber ---------- */
  function tanah(R, S, skala) {
    const { B, model } = R, mi = model.matrixWorld.clone().invert();
    const sRendah = Math.min(...KAKI.map(n => R.A.P(S.B[n]).y)) - S.kaki0;   // tinggi kaki terendah sumber di atas pijakan istirahat (px)
    const tRendah = Math.min(...KAKI.filter(n => B[n]).map(n => R.A.P(B[n]).applyMatrix4(mi).y)) - R.kakiIstirahat;
    const geser = sRendah * skala - tRendah; if (Math.abs(geser) < 1e-6) return;
    const h = R.A.P(B.Hips).applyMatrix4(mi); h.y += geser; B.Hips.position.copy(B.Hips.parent.worldToLocal(model.localToWorld(h))); model.updateMatrixWorld(true);
  }

  /* ---------- 2a. pijak: untuk klip asli rig (tanpa sumber), kaki terendah diletakkan tepat di tanah ---------- */
  function pijak(R) {
    const { B, model } = R, mi = model.matrixWorld.clone().invert();
    const geser = R.kakiIstirahat - Math.min(...KAKI.filter(n => B[n]).map(n => R.A.P(B[n]).applyMatrix4(mi).y)); if (Math.abs(geser) < 1e-6) return;
    const h = R.A.P(B.Hips).applyMatrix4(mi); h.y += geser; B.Hips.position.copy(B.Hips.parent.worldToLocal(model.localToWorld(h))); model.updateMatrixWorld(true);
  }

  /* ---------- 2b. telapak: saat kaki dekat tanah, telapak rata (tak miring ke samping, tak menukik) ---------- */
  // tanahnya datar, jadi telapak yang menapak harus sejajar tanah seperti di pose istirahat; arah hadap (yaw) dari gerak tetap.
  // Guling (miring samping) diratakan sejak kaki turun; angguk (tumit/jinjit) hanya saat dua ujung telapak dekat tanah.
  function telapak(R, o = {}) {
    const { THREE, B, A, rest, model, k } = R, mi = model.matrixWorld.clone().invert(), UP = new THREE.Vector3(0, 1, 0), hasil = {};
    for (const s of ['Left', 'Right']) {
      const f = B[s + 'Foot'], t = B[s + 'ToeBase']; if (!f || !t) continue;
      const tinggi = n => A.P(B[n]).applyMatrix4(mi).y - rest[n].pw.y, ha = tinggi(s + 'Foot'), ht = tinggi(s + 'ToeBase');
      const betis = A.P(B[s + 'Leg']).sub(A.P(f)).normalize(), tegak = sst(Math.cos(70 * Math.PI / 180), Math.cos(50 * Math.PI / 180), betis.y);   // betis rebah (berbaring, bangun) → telapak tidak dipaksa rata
      const wr = (1 - sst(.06 / k, .16 / k, Math.min(ha, ht))) * tegak, wp = (1 - sst(.035 / k, .10 / k, Math.max(ha, ht))) * tegak;
            // atas-telapak: sumbu dunia "atas" saat istirahat, dinyatakan di ruang lokal tulang kaki
      const qM = A.wq(model), atasL = UP.clone().applyQuaternion(qM.clone().multiply(rest[s + 'Foot'].w).invert());
      const fr = rest[s + 'ToeBase'].pw.clone().sub(rest[s + 'Foot'].pw).normalize(), er = Math.asin(jepit(fr.y, -1, 1));
      if (wr > 1e-3) { const d = A.P(t).sub(A.P(f)).normalize(), uc = atasL.clone().applyQuaternion(A.wq(f));
        const a = uc.clone().addScaledVector(d, -uc.dot(d)), b = UP.clone().addScaledVector(d, -UP.dot(d));
        if (a.lengthSq() > 1e-8 && b.lengthSq() > 1e-8) { a.normalize(); b.normalize(); const sd = Math.sign(d.dot(new THREE.Vector3().crossVectors(a, b))); A.putarSumbu(f, d, sd * Math.acos(jepit(a.dot(b), -1, 1)) * wr); } }
      if (wp > 1e-3) { const d = A.P(t).sub(A.P(f)).normalize(), ec = Math.asin(jepit(d.y, -1, 1)), sb = new THREE.Vector3().crossVectors(d, UP);
        if (sb.lengthSq() > 1e-8) A.putarSumbu(f, sb.normalize(), (er - ec) * wp);
        t.quaternion.slerp(rest[s + 'ToeBase'].l, wp); t.updateMatrixWorld(true); }
    }
    return hasil;
  }
  // kemiringan telapak (derajat): guling = miring ke samping, angguk = selisih tukik dari pose istirahat; plus tinggi terendah ujung telapak (cm)
  function miring(R, s) {
    const { THREE, B, A, rest, model, k } = R, mi = model.matrixWorld.clone().invert(), UP = new THREE.Vector3(0, 1, 0), f = B[s + 'Foot'], t = B[s + 'ToeBase'];
    const atasL = UP.clone().applyQuaternion(A.wq(model).multiply(rest[s + 'Foot'].w).invert()), uc = atasL.applyQuaternion(A.wq(f));
    const d = A.P(t).sub(A.P(f)).normalize(), a = uc.clone().addScaledVector(d, -uc.dot(d)), b = UP.clone().addScaledVector(d, -UP.dot(d));
    const guling = a.lengthSq() > 1e-8 && b.lengthSq() > 1e-8 ? Math.acos(jepit(a.normalize().dot(b.normalize()), -1, 1)) * 180 / Math.PI : 0;
    const fr = rest[s + 'ToeBase'].pw.clone().sub(rest[s + 'Foot'].pw).normalize(), angguk = Math.abs(Math.asin(jepit(d.y, -1, 1)) - Math.asin(jepit(fr.y, -1, 1))) * 180 / Math.PI;
    const y = n => (A.P(B[n]).applyMatrix4(mi).y - rest[n].pw.y) * k * 100;
    const tegak = A.P(B[s + 'Leg']).sub(A.P(f)).normalize().y > Math.cos(55 * Math.PI / 180);
    return { tegak, guling, angguk, rendah: Math.min(y(s + 'Foot'), y(s + 'ToeBase')), tinggi: Math.max(y(s + 'Foot'), y(s + 'ToeBase')) };
  }

  /* ---------- IK dua ruas ---------- */
  function ik(R, sisi, target, kutub) {
    const { B, A } = R, a = B[sisi + 'Arm'], f = B[sisi + 'ForeArm'], h = B[sisi + 'Hand'];
    const S0 = A.P(a), l1 = A.P(f).distanceTo(S0), l2 = A.P(h).distanceTo(A.P(f));
    const d = target.clone().sub(S0), jarak = jepit(d.length(), Math.abs(l1 - l2) + 1e-5, (l1 + l2) * .999), dn = d.normalize();
    const ca = jepit((l1 * l1 + jarak * jarak - l2 * l2) / (2 * l1 * jarak), -1, 1), sa = Math.sqrt(1 - ca * ca);
    const pp = kutub.clone().addScaledVector(dn, -kutub.dot(dn)); if (pp.lengthSq() < 1e-10) pp.set(0, -1, 0); pp.normalize();
    const siku = S0.clone().addScaledVector(dn, ca * l1).addScaledVector(pp, sa * l1);
    A.arahkan(a, f, siku); A.arahkan(f, h, S0.clone().addScaledVector(dn, jarak));
  }
  // arah telapak (normal sisi dalam telapak) dari tulang jari: jari tengah = arah jari, telunjuk−kelingking = melintang ke ibu jari
  function normalTelapak(R, sisi) {
    const { A, B } = R, h = A.P(B[sisi + 'Hand']), f = A.P(B[sisi + 'HandMiddle1']).sub(h).normalize(), a = A.P(B[sisi + 'HandIndex1']).sub(A.P(B[sisi + 'HandPinky1'])).normalize();
    return new R.THREE.Vector3().crossVectors(f, a).multiplyScalar(sisi === 'Left' ? 1 : -1).normalize();
  }
  // arahkan jari ke `arah`, lalu putar tangan pada sumbu jari supaya telapak menghadap `telapak` (kalau diberikan)
  const arahTangan = (R, sisi, arah, telapak) => {
    const { A, B } = R, h = B[sisi + 'Hand'], m = B[sisi + 'HandMiddle1']; if (!m) return; A.arahkan(h, m, A.P(h).add(arah));
    if (!telapak || !B[sisi + 'HandIndex1'] || !B[sisi + 'HandPinky1']) return;
    const f = A.P(m).sub(A.P(h)).normalize(), n = normalTelapak(R, sisi), a = n.addScaledVector(f, -n.dot(f)), b = telapak.clone().addScaledVector(f, -telapak.dot(f));
    if (a.lengthSq() < 1e-8 || b.lengthSq() < 1e-8) return; a.normalize(); b.normalize();
    A.putarSumbu(h, f, Math.sign(f.dot(new R.THREE.Vector3().crossVectors(a, b)) || 1) * Math.acos(jepit(a.dot(b), -1, 1)));
  };

  /* ---------- rangka badan saat ini ---------- */
  function bingkai(R) {
    const { THREE, B, A } = R, UP = new THREE.Vector3(0, 1, 0);
    const kiri = A.P(B.LeftUpLeg).sub(A.P(B.RightUpLeg)); kiri.y = 0; if (kiri.lengthSq() < 1e-10) kiri.set(1, 0, 0); kiri.normalize();
    const maju = new THREE.Vector3().crossVectors(kiri, UP).normalize();
    return { UP, kiri, kanan: kiri.clone().negate(), maju };
  }

  /* ---------- 3. senjata ---------- */
  // jangkar: 'bahu' = sendi bahu kanan, 'dada' = tulang dada, 'pinggul' = tulang Hips. Ofset & arah: [kiri, atas, maju] (meter / arah di bingkai badan)
  const SIKAP = {
    bidik: { jangkar: 'bahu', popor: [.035, .01, .04], arah: [0, 0, 1], serong: -40, condong: 7, kepala: [18, 24, 1] },
    tembak: null,
    siaga: { jangkar: 'bahu', popor: [.03, -.03, .06], arah: [.3, -.62, .72], serong: -25, condong: 5, kepala: [0, 18, .85] },
    sandang: { jangkar: 'dada', pegang: [-.07, -.16, .17], arah: [.8, .5, .45], serong: 0, condong: 3, kepala: [0, 12, .85] },
    pinggul: { jangkar: 'pinggul', popor: [-.13, .1, .02], arah: [0, .05, 1], serong: -25, condong: 4, kepala: [0, 10, .85] }
  };
  SIKAP.tembak = SIKAP.bidik; SIKAP['tembak-pinggul'] = SIKAP.pinggul;
  // senapan: objek pembungkus (origin = gagang pelatuk, +y laras, +z atas, +x kanan); ukuran dalam meter
  const SENAPAN = { popor: .30, depan: .20, depanBawah: .025, tuas: [.056, .09, .056], moncong: .84 };

  /* jadwal dari daftar sikap [[pecahan, nama], ...] (seperti assets/gerak/senjata.json) → fungsi t → {bobot, tembak, kokang} */
  function jadwal(sikap, durasi, o = {}) {
    const daftar = Array.isArray(sikap) ? sikap : [[0, sikap]], silang = o.silang || .35, laju = o.laju || .55;
    const seg = daftar.map(([f, n], i) => ({ n, a: f * durasi, b: i + 1 < daftar.length ? daftar[i + 1][0] * durasi : Infinity }));
    const tembak = [], kokang = [];
    for (const s of seg) if (/^tembak/.test(s.n)) { const sel = 1 / laju, akhir = Math.min(s.b, durasi) - .3; for (let t = s.a + silang + .25; t < akhir; t += sel) { tembak.push(t); if (sel >= 1.3 && t + .35 + .8 < Math.min(s.b, durasi) + .1) kokang.push(t + .35); } }
    function pada(t) {
      const bobot = {};
      seg.forEach((s, i) => { let w = 1; if (i > 0) w *= sst(s.a - silang / 2, s.a + silang / 2, t); if (s.b < Infinity) w *= 1 - sst(s.b - silang / 2, s.b + silang / 2, t); if (w > 1e-4) bobot[s.n] = (bobot[s.n] || 0) + w; });
      return { bobot, tembak, kokang };
    }
    return { pada, tembak, kokang };
  }

  function senjata(R, sn, st, o = {}) {
    const { THREE, B, A, k } = R, F = bingkai(R), { UP, kiri, kanan, maju } = F, U = SENAPAN, m = x => x / k;
    const t = st.t || 0, bobot = st.bobot || { bidik: 1 }; let tot = 0; for (const n in bobot) tot += bobot[n];
    const pk = []; for (const n in bobot) if (SIKAP[n]) pk.push([SIKAP[n], bobot[n] / (tot || 1)]);
    if (!pk.length) return null;
    const camp = f => pk.reduce((s, [p, w]) => s + f(p) * w, 0), wBidik = (bobot.bidik || 0) + (bobot.tembak || 0);
    let r = 0; for (const ts of st.tembak || []) if (t >= ts && t - ts < .5) r = Math.max(r, Math.exp(-(t - ts) / .09));
    let ku = -1; for (const k0 of st.kokang || []) if (t >= k0 && t < k0 + .8) ku = (t - k0) / .8;
    // badan: serong, condong, mundur kena hentakan
    const sr = camp(p => p.serong) * Math.PI / 180, cd = (camp(p => p.condong) - 4 * r) * Math.PI / 180;
    for (const n of ['Spine', 'Spine1', 'Spine2']) if (B[n]) { A.putarSumbu(B[n], UP, sr / 3); A.putarSumbu(B[n], kiri, cd / 3); }
    // kepala: pose tujuan (tegak, miring ke kanan & menunduk), dibagi leher-kepala
    { const kr = camp(p => p.kepala[0]), kp = camp(p => p.kepala[1]), kw = camp(p => p.kepala[2]);
      const tt = UP.clone().addScaledVector(maju, Math.tan(kp * Math.PI / 180)).addScaledVector(kanan, Math.tan(kr * Math.PI / 180)).normalize();
      const ft = maju.clone().addScaledVector(tt, -maju.dot(tt)).normalize(), xt = new THREE.Vector3().crossVectors(tt, ft);
      const Qt = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(xt, tt, ft)).multiply(R.kepala.lokal.clone().invert());
      const d1 = Qt.clone().multiply(A.wq(B.Head).invert()); A.putarW(B.Neck, new THREE.Quaternion().slerp(d1, .5 * kw));
      const d2 = Qt.clone().multiply(A.wq(B.Head).invert()); A.putarW(B.Head, new THREE.Quaternion().slerp(d2, kw)); }
    // letak senapan tiap sikap → dicampur
    const bf = (v, ...a) => { const out = v.clone(); out.addScaledVector(kiri, m(a[0])).addScaledVector(UP, m(a[1])).addScaledVector(maju, m(a[2])); return out; };
    const arahB = a => kiri.clone().multiplyScalar(a[0]).addScaledVector(UP, a[1]).addScaledVector(maju, a[2]).normalize();
    const gagang = new THREE.Vector3(), arah = new THREE.Vector3();
    for (const [p, w] of pk) {
      const d = arahB(p.arah), j = p.jangkar === 'bahu' ? A.P(B.RightArm) : p.jangkar === 'dada' ? A.P(R.dada) : A.P(B.Hips);
      const g = p.pegang ? bf(j, ...p.pegang) : bf(j, ...p.popor).addScaledVector(d, m(U.popor));
      gagang.addScaledVector(g, w); arah.addScaledVector(d, w);
    }
    arah.normalize(); gagang.addScaledVector(arah, -m(.03) * r); arah.addScaledVector(UP, .09 * r).normalize();
    const x = new THREE.Vector3().crossVectors(arah, UP); if (x.lengthSq() < 1e-8) x.copy(kanan); x.normalize(); const z = new THREE.Vector3().crossVectors(x, arah).normalize();
    sn.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, arah, z)); if (sn.parent) sn.quaternion.premultiply(A.wq(sn.parent).invert());
    const L = (a, b, c) => sn.localToWorld(new THREE.Vector3(m(a), m(b), m(c)));
    const taruh = g => { sn.position.copy(sn.parent ? sn.parent.worldToLocal(g.clone()) : g); sn.updateMatrixWorld(true); };
    const arahKiri = () => x.clone().multiplyScalar(.4).addScaledVector(arah, .85).addScaledVector(z, .15).normalize();   // jari kiri: ke depan, sedikit menyilang ke kanan bawah laras
    const telapakKiri = () => z.clone().addScaledVector(x, .25).normalize();   // telapak kiri menghadap ke atas, menyangga popor depan
    const pergelanganKiri = () => L(0, U.depan, -U.depanBawah).addScaledVector(arahKiri(), -m(.06)).addScaledVector(z, -m(.02));
    taruh(gagang);
    // tangan (IK), lalu jaga badan: kalau lengan / senapan masuk badan, senapan didorong maju dan tangan diraih ulang
    const pasangTangan = () => {
    const gR = L(0, 0, 0), gF = L(0, U.depan, -U.depanBawah);
    const dR = x.clone().multiplyScalar(-.6).addScaledVector(arah, .5).addScaledVector(z, -.6).normalize(), dF = arahKiri();
    let tR = gR.clone(), hR = dR.clone();
    if (ku >= 0) { const tuas = L(...U.tuas), angkat = sst(.15, .35, ku) - sst(.7, .85, ku), tarik = sst(.35, .5, ku) - sst(.55, .7, ku);
      tuas.addScaledVector(z, m(.034) * angkat).addScaledVector(arah, -m(.09) * tarik); const pergi = sst(0, .15, ku) * (1 - sst(.85, 1, ku));
      tR = gR.clone().lerp(tuas, pergi); hR = dR.clone().lerp(x.clone().multiplyScalar(-.3).addScaledVector(z, -.9).normalize(), pergi).normalize(); }
    ik(R, 'Right', tR.clone().addScaledVector(hR, -m(.06)), kanan.clone().multiplyScalar(.25).addScaledVector(UP, -1).addScaledVector(maju, -.1)); arahTangan(R, 'Right', hR, x.clone().negate().lerp(z.clone().negate(), ku >= 0 ? sst(0, .15, ku) * (1 - sst(.85, 1, ku)) : 0).normalize());
    ik(R, 'Left', pergelanganKiri(), kiri.clone().multiplyScalar(.3).addScaledVector(UP, -1)); arahTangan(R, 'Left', dF, telapakKiri());
    return [tR, gF]; };
    // penyelesai: jangkauan kedua lengan + senapan/lengan tidak masuk badan, diulang sampai semua terpenuhi
    const rr = .042 / k, jang = s => (R.lengan[s][0] + R.lengan[s][1]) * .97; let tuju = null;
    for (let i = 0; i < 14; i++) {
      let ubah = false;
      for (const [s2, titik] of [['Left', pergelanganKiri], ['Right', () => L(0, 0, 0).addScaledVector(x.clone().multiplyScalar(-.6).addScaledVector(arah, .5).addScaledVector(z, -.6).normalize(), -m(.06))]]) {
        const S0 = A.P(B[s2 + 'Arm']), w = titik(), dd = w.distanceTo(S0), j2 = jang(s2); if (dd > j2) { gagang.addScaledVector(S0.clone().sub(w).normalize(), dd - j2); taruh(gagang); ubah = true; } }
      tuju = pasangTangan();
      const M = keIstirahat(R); let d = 0, dorong = maju.clone();
      for (const s2 of ['Left', 'Right']) { const E = A.P(B[s2 + 'ForeArm']), W = A.P(B[s2 + 'Hand']);
        for (const [pt, r0] of [[E, rr], [E.clone().lerp(W, .5), rr * .9], [W, rr * .9]]) { const c = cekBadan(R, pt, r0, M); if (c && c.dalam > d) { d = c.dalam; dorong = c.keluar.clone().sub(pt); dorong.y = 0; dorong.normalize().multiplyScalar(.6).addScaledVector(maju, .4).normalize(); } } }
      for (const u of [0, .25, .5, .75]) { const pt = L(0, U.depan * u, 0), c = cekBadan(R, pt, .02 / k, M); if (c && c.dalam > d) { d = c.dalam; dorong = c.keluar.clone().sub(pt).normalize(); } }
      if (d < .004 / k && !ubah) break;
      if (d >= .004 / k) { gagang.addScaledVector(dorong, d + .012 / k); taruh(gagang); }
    }
    tuju = pasangTangan();
    const kilat = (st.tembak || []).some(ts => t >= ts && t < ts + .06);
    return { kilat, hentak: r, kokang: ku, tujuanTangan: tuju, bidik: wBidik };
  }

  /* ---------- 4. tabrak: lengan tidak boleh masuk badan ---------- */
  function keIstirahat(R) {   // matriks dunia → ruang istirahat model, mengikuti tulang dada (tekuk & putar badan)
    const { THREE, model, rest, A } = R, d = R.dada, nmD = nm(d.name);
    const restM = new THREE.Matrix4().compose(rest[nmD].pw, rest[nmD].w, new THREE.Vector3(1, 1, 1));
    const kini = new THREE.Matrix4().copy(model.matrixWorld).invert().multiply(d.matrixWorld);
    const sk = new THREE.Vector3(); kini.decompose(new THREE.Vector3(), new THREE.Quaternion(), sk); kini.scale(new THREE.Vector3(1 / sk.x, 1 / sk.y, 1 / sk.z));
    const keRest = restM.clone().multiply(kini.clone().invert()).multiply(new THREE.Matrix4().copy(model.matrixWorld).invert());
    const keDunia = new THREE.Matrix4().copy(model.matrixWorld).multiply(kini).multiply(restM.clone().invert());
    return { keRest, keDunia };
  }
  // seberapa dalam titik (dunia) masuk penampang badan; kembalikan {dalam (satuan model), keluar: titik terdorong}
  function cekBadan(R, p, rRuas, M) {
    const T = R.torso, q = p.clone().applyMatrix4(M.keRest);
    if (q.y < T.y0 || q.y > T.y1 + rRuas) return null;
    const b = T.pita[Math.min(T.pita.length - 1, Math.max(0, Math.floor((Math.min(q.y, T.y1 - 1e-6) - T.y0) / (T.y1 - T.y0) * T.pita.length)))];
    const a = b.a + rRuas, zc = T.z0 + (b.zf + b.zb) / 2, bz = (b.zf - b.zb) / 2 + rRuas, dx = q.x - T.cx, dz = q.z - zc, s = (dx / a) ** 2 + (dz / bz) ** 2;
    if (s >= 1) return null;
    const f = 1 / Math.sqrt(Math.max(s, 1e-6)), keluar = new R.THREE.Vector3(T.cx + dx * f, q.y, zc + dz * f);
    return { dalam: keluar.distanceTo(q), keluar: keluar.applyMatrix4(M.keDunia) };
  }
  function tabrak(R, o = {}) {
    const { A, B, k } = R, rr = (o.jariLengan || .042) / k, hasil = { sebelum: 0, sesudah: 0 };
    for (const s of o.sisi || ['Left', 'Right']) {
      for (let it = 0; it < 3; it++) {
        const M = keIstirahat(R), E = A.P(B[s + 'ForeArm']), W = A.P(B[s + 'Hand']), Hm = B[s + 'HandMiddle1'] ? A.P(B[s + 'HandMiddle1']) : W.clone();
        const ce = cekBadan(R, E, rr, M), pts = [E.clone().lerp(W, .5), W, W.clone().lerp(Hm, .6)].map(p => [p, cekBadan(R, p, rr * .9, M)]);
        const dl = Math.max(ce ? ce.dalam : 0, ...pts.map(x => x[1] ? x[1].dalam : 0)); if (it === 0) hasil.sebelum = Math.max(hasil.sebelum, dl);
        if (dl < 1e-4) break;
        if (ce) A.arahkan(B[s + 'Arm'], B[s + 'ForeArm'], ce.keluar);
        const M2 = keIstirahat(R), W2 = A.P(B[s + 'Hand']); let dorong = null, maks = 0;
        for (const p of [A.P(B[s + 'ForeArm']).lerp(W2, .5), W2, W2.clone().lerp(B[s + 'HandMiddle1'] ? A.P(B[s + 'HandMiddle1']) : W2, .6)]) { const c = cekBadan(R, p, rr * .9, M2); if (c && c.dalam > maks) { maks = c.dalam; dorong = c.keluar.clone().sub(p); } }
        if (dorong) { const sik = A.P(B[s + 'ForeArm']), bahu = A.P(B[s + 'Arm']); ik(R, s, W2.clone().add(dorong).addScaledVector(dorong.clone().normalize(), rr * .15), sik.sub(bahu)); }
      }
    }
    hasil.sesudah = ukurLengan(R, rr);
    return hasil;
  }
  function ukurLengan(R, rr) {
    const { A, B } = R, M = keIstirahat(R); let d = 0;
    for (const s of ['Left', 'Right']) { const E = A.P(B[s + 'ForeArm']), W = A.P(B[s + 'Hand']), Hm = B[s + 'HandMiddle1'] ? A.P(B[s + 'HandMiddle1']) : W;
      for (const [p, r] of [[E, rr], [E.clone().lerp(W, .5), rr * .9], [W, rr * .9], [W.clone().lerp(Hm, .6), rr * .9]]) { const c = cekBadan(R, p, r, M); if (c) d = Math.max(d, c.dalam); } }
    return d;
  }

  /* ---------- 5. ukur ---------- */
  function ukur(R, o = {}) {
    const { A, B, k, model } = R, mi = model.matrixWorld.clone().invert(), cm = x => +(x * k * 100).toFixed(1);
    const out = { lenganMasuk: cm(ukurLengan(R, (o.jariLengan || .042) / k)), kakiTembus: cm(Math.max(0, -(Math.min(...KAKI.filter(n => B[n]).map(n => A.P(B[n]).applyMatrix4(mi).y)) - R.kakiIstirahat + .02 / k))) };
    { // kaki tumpuan = ujung telapak paling dekat tanah di frame ini (tidak bergantung pada geseran pinggul)
      const ms = ['Left', 'Right'].filter(s => B[s + 'ToeBase']).map(s => miring(R, s)), dasar = Math.min(...ms.map(x => x.rendah));
      let g = 0, a = 0; for (const x of ms.filter(x => x.tegak)) { if (x.rendah < 2.5 && x.rendah - dasar < 2.5) g = Math.max(g, x.guling); if (x.tinggi < 2.5) a = Math.max(a, x.angguk); }
      out.telapakMiring = +g.toFixed(1); out.telapakAngguk = +a.toFixed(1); }
    if (o.senjata) { const s = o.senjata, tg = s.tujuanTangan;
      out.genggam = [cm(A.P(B.RightHand).distanceTo(tg[0].clone().addScaledVector(A.P(B.RightHand).sub(tg[0]).normalize(), 0)) - .06 / k), cm(A.P(B.LeftHand).distanceTo(tg[1]) - .06 / k)].map(x => Math.max(0, x));
      if (o.sn && B.LeftHandIndex1) { // telapak menghadap senapan: sudut normal telapak vs arah dari tengah telapak ke sumbu senapan
        const o0 = o.sn.localToWorld(new R.THREE.Vector3()), ax = o.sn.localToWorld(new R.THREE.Vector3(0, 1, 0)).sub(o0).normalize();
        // kanan: tengah telapak tepat di pergelangan popor (di sumbu), jadi diukur terhadap sisi kanan popor: telapak harus menghadap ke kiri senapan
        const kiriSn = o.sn.localToWorld(new R.THREE.Vector3(-1, 0, 0)).sub(o0).normalize(), sd = (u, v) => +(Math.acos(jepit(u.dot(v), -1, 1)) * 180 / Math.PI).toFixed(0);
        const cL = A.P(B.LeftHand).lerp(A.P(B.LeftHandMiddle1), .6), dL = o0.clone().addScaledVector(ax, cL.clone().sub(o0).dot(ax)).sub(cL).normalize();
        out.telapakHadap = [sd(normalTelapak(R, 'Right'), kiriSn), sd(normalTelapak(R, 'Left'), dL)]; }
      if (o.sn) { const a = o.sn.localToWorld(new R.THREE.Vector3(0, -SENAPAN.popor / k, 0)), b = o.sn.localToWorld(new R.THREE.Vector3(0, SENAPAN.moncong / k, 0)), ab = b.clone().sub(a);
        const hc = B.HeadTop_End ? A.P(B.Head).lerp(A.P(B.HeadTop_End), .45) : A.P(B.Head), u = jepit(hc.clone().sub(a).dot(ab) / ab.lengthSq(), 0, 1); out.senapanKepala = cm(hc.distanceTo(a.addScaledVector(ab, u))); } }
    return out;
  }

  return { rig, sumber, pemindah, tanah, pijak, telapak, normalTelapak, senjata, jadwal, tabrak, ukur, ik, bingkai, SIKAP, SENAPAN, nm };
});
