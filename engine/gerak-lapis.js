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
  // minimum lembut: seperti Math.min tapi mulus saat titik terendah berpindah (tumit → jari, kaki kiri → kanan), jadi pinggul tidak tersentak
  const minLembut = (a, tau) => { const m = Math.min(...a); return m - tau * Math.log(a.reduce((s, x) => s + Math.exp(-(x - m) / tau), 0)); };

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
  /* Bungkus GLB tokoh supaya menghadap +z dengan kiri = +x (syarat seluruh modul). Rig Tripo tidak selalu menghadap depan.
     → Group untuk rig(); g.userData.putar = derajat koreksinya */
  function tokoh(THREE, isi) {
    const g = new THREE.Group(); g.add(isi); g.updateMatrixWorld(true); const B = {}; isi.traverse(x => { if (x.isBone) B[nm(x.name)] = x; });
    const P = n => B[n].getWorldPosition(new THREE.Vector3()), k = P('LeftArm').sub(P('RightArm')).normalize().add(P('LeftUpLeg').sub(P('RightUpLeg')).normalize()), sudut = Math.atan2(k.z, k.x);
    if (Math.abs(sudut) > 3 * Math.PI / 180) { const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), sudut); isi.quaternion.premultiply(q); isi.position.applyQuaternion(q); }
    g.userData.putar = Math.abs(sudut) > 3 * Math.PI / 180 ? sudut * 180 / Math.PI : 0; g.updateMatrixWorld(true); return g;
  }
  function rig(THREE, model, o = {}) {
    const A = alat(THREE), { V, Q, P, wq } = A;
    model.updateMatrixWorld(true);
    const B = {}; let sm = null;
    model.traverse(x => { if (x.isBone && !B[nm(x.name)]) B[nm(x.name)] = x; if (x.isSkinnedMesh && !sm) sm = x; });
    for (const n of ['Hips', 'Spine', 'Spine1', 'Neck', 'Head', 'LeftArm', 'LeftForeArm', 'LeftHand', 'RightArm', 'RightForeArm', 'RightHand', 'LeftUpLeg', 'RightUpLeg', 'LeftLeg', 'RightLeg', 'LeftFoot', 'RightFoot'])
      if (!B[n]) throw new Error('gerak-lapis: tulang ' + n + ' tidak ada di rig');
    const jariPalsu = perbaikiJari(THREE, A, model, B);
    const mqi = wq(model).invert(), mi = model.matrixWorld.clone().invert();
    const rest = {}; for (const n in B) rest[n] = { l: B[n].quaternion.clone(), p: B[n].position.clone(), w: mqi.clone().multiply(wq(B[n])), pw: P(B[n]).applyMatrix4(mi) };
    const box = new THREE.Box3().setFromObject(model), H = o.tinggi || (box.max.y - box.min.y), k = 1.75 / H;   // k: satuan model → meter (tokoh 1,75 m)
    const urut = Object.keys(B).sort((a, b) => A.dalam(B[a]) - A.dalam(B[b]));
    const ruas = s => [P(B[s + 'Arm']).distanceTo(P(B[s + 'ForeArm'])), P(B[s + 'ForeArm']).distanceTo(P(B[s + 'Hand']))];
    const R = { THREE, A, model, B, sm, rest, H, k, urut, lengan: { Left: ruas('Left'), Right: ruas('Right') }, kakiIstirahat: Math.min(...KAKI.filter(n => B[n]).map(n => rest[n].pw.y)) };
    R.jariPalsu = jariPalsu; R.dada = B.Spine2 || B.Spine1;
    R.torso = ukurTorso(R);
    // dada tebal (di atas 21,7 cm dari sumbu badan): penghindar senapan mendorong lebih ke depan daripada ke samping, supaya lengan kanan tidak tertarik lurus menyilang dada (hanya sikap siaga: saat menembak, gagang jadi di luar jangkauan)
    R.dadaTebal = .6 * jepit((Math.max(...R.torso.pita.slice(2, 6).map(p => p.zf)) * k * 100 - 21.7) / 1.3, 0, 1);
    R.kepala = basisKepala(R);
    R.sol = titikSol(R); R.badan = titikBadan(R); R._kk = sm ? null : []; ukurKaki(R);
    return R;
  }

  /* Rig otomatis kadang menumpuk semua tulang jari satu tangan di pergelangan, jadi arah jari & telapaknya tidak terbaca.
     Tulang jari itu diganti penanda (bukan tulang kulit) hasil cermin tangan sebelahnya; tulang aslinya dibiarkan diam di pose istirahat. */
  function perbaikiJari(THREE, A, model, B) {
    const P = o => model.worldToLocal(A.P(o)), JARI = ['Thumb1', 'Index1', 'Middle1', 'Ring1', 'Pinky1'], cermin = v => { v.x = -v.x; return v; }, hasil = [];
    const rusak = s => { const h = B[s + 'Hand'], m = B[s + 'HandMiddle1'], f = B[s + 'ForeArm']; return !m || P(m).distanceTo(P(h)) < .15 * P(h).distanceTo(P(f)); };
    for (const [s, l] of [['Left', 'Right'], ['Right', 'Left']]) { if (!rusak(s) || rusak(l)) continue;
      const h = B[s + 'Hand'], ph = P(h), lh = P(B[l + 'Hand']), arah = (x, h) => h.clone().sub(P(B[x + 'ForeArm'])).normalize(), q = new THREE.Quaternion().setFromUnitVectors(cermin(arah(l, lh)), arah(s, ph));
      for (const n in B) if (n.startsWith(s + 'Hand') && n !== s + 'Hand') delete B[n];
      for (const j of JARI) { const a = B[l + 'Hand' + j]; if (!a) continue; const o = new THREE.Object3D(); o.name = 'penanda' + s + 'Hand' + j;
        o.position.copy(h.worldToLocal(model.localToWorld(cermin(P(a).sub(lh)).applyQuaternion(q).add(ph)))); h.add(o); B[s + 'Hand' + j] = o; }
      hasil.push(s); }
    model.updateMatrixWorld(true); return hasil;
  }

  // penampang badan (elips per pita tinggi) dari verteks yang terutama ikut tulang punggung, di ruang istirahat
  function ukurTorso(R) {
    const { THREE, B, sm, rest, model } = R, PITA = 10;
    const y0 = rest.Hips.pw.y, y1 = Math.max(rest.LeftArm.pw.y, rest.RightArm.pw.y), cx = rest.Hips.pw.x;
    const pita = Array.from({ length: PITA }, () => ({ x: [], zf: [], zb: [] }));
    if (sm) {
      const g = sm.geometry, pos = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, bones = sm.skeleton.bones.map(b => nm(b.name));
      sm.skeleton.update(); const ke = new THREE.Matrix4().copy(model.matrixWorld).invert().multiply(sm.matrixWorld), v = new THREE.Vector3(), PUNGGUNG = new Set(['Spine', 'Spine1', 'Spine2', 'Hips']);
      const zc0 = rest.Hips.pw.z;
      for (let i = 0; i < pos.count; i++) {
        let best = -1, wb = 0; for (let c = 0; c < 4; c++) { const w = sw.getComponent(i, c); if (w > wb) { wb = w; best = si.getComponent(i, c); } }
        if (wb < .5 || !PUNGGUNG.has(bones[best])) continue;
        sm.getVertexPosition(i, v); v.applyMatrix4(ke); if (v.y < y0 || v.y > y1) continue;
        const b = pita[Math.min(PITA - 1, Math.floor((v.y - y0) / (y1 - y0) * PITA))]; b.x.push(Math.abs(v.x - cx)); (v.z >= zc0 ? b.zf : b.zb).push(v.z - zc0);
      }
    }
    const pc = (a, p, d) => { if (!a.length) return d; const s = a.slice().sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(s.length * p))]; };
    const dw = .14 / R.k;   // cadangan kalau mesh tidak terbaca: badan 28 cm lebar
    return { y0, y1, cx, z0: rest.Hips.pw.z, pita: pita.map(b => ({ a: pc(b.x, .9, dw), zf: pc(b.zf, .9, .1 / R.k), zb: -pc(b.zb.map(z => -z), .75, .1 / R.k) })) };
  }

  // titik sol sepatu: verteks telapak/jari yang paling bawah di pose istirahat; dipakai memastikan sol (bukan cuma tulang) tidak tembus tanah
  function titikSol(R) {
    const { THREE, sm, model, k } = R; if (!sm) return null;
    const g = sm.geometry, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, bones = sm.skeleton.bones.map(b => nm(b.name)), v = new THREE.Vector3(), id = [];
    const ke = () => new THREE.Matrix4().copy(model.matrixWorld).invert().multiply(sm.matrixWorld);
    sm.skeleton.update(); let M = ke(), lantai = Infinity;
    for (let i = 0; i < g.attributes.position.count; i++) { let w = 0; for (let c = 0; c < 4; c++) if (/Foot|Toe/.test(bones[si.getComponent(i, c)])) w += sw.getComponent(i, c); if (w < .5) continue;
      sm.getVertexPosition(i, v); const y = v.applyMatrix4(M).y; id.push([i, y]); lantai = Math.min(lantai, y); }
    const pilih = id.filter(x => x[1] < lantai + .03 / k).map(x => x[0]);
    return { lantai, terendah() { sm.skeleton.update(); M = ke(); let m = Infinity; for (const i of pilih) { sm.getVertexPosition(i, v); m = Math.min(m, v.applyMatrix4(M).y); } return m - lantai; } };   // tinggi sol terendah di atas lantai (satuan model)
  }

  // sampel kulit seluruh badan (±600 titik), untuk gerak yang badannya sendiri menyentuh tanah (berguling, sit-up, jatuh)
  function titikBadan(R) {
    const { THREE, sm, model } = R; if (!sm || !R.sol) return null;
    const n = sm.geometry.attributes.position.count, sela = Math.max(1, Math.floor(n / 600)), v = new THREE.Vector3(), M = new THREE.Matrix4();
    return { terendah() { sm.skeleton.update(); M.copy(model.matrixWorld).invert().multiply(sm.matrixWorld); let m = Infinity; for (let i = 0; i < n; i += sela) { sm.getVertexPosition(i, v); m = Math.min(m, v.applyMatrix4(M).y); } return m - R.sol.lantai; } };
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
  /* Terjemahkan klip rotasi lokal dari rangka cetakan S (sumber(THREE, rangka-tripo.json)) ke rig R yang bernama tulang sama.
     Putaran dunia tiap tulang terhadap pose istirahatnya dipindah; beda pose istirahat (arah ruas, telapak tangan & kaki) dikoreksi sekali di awal.
     → { sama: rangka identik (klip bisa dipakai langsung), klip(tulang[], n, q(frame, tulang) → [x,y,z,w], pinggul[n*3]) → { tulang, q: Float32Array per tulang, pinggul } } */
  function alihkan(R, S) {
    const { THREE, B, rest } = R, Qn = () => new THREE.Quaternion(), V = () => new THREE.Vector3(), ada = n => B[n] && S.B[n];
    const nama = S.urut || (S.urut = Object.keys(S.B)), beda = Math.max(...nama.filter(ada).map(n => rest[n].l.angleTo(S.rest[n].l))) * 180 / Math.PI;
    const alas = (d, u) => { const z = d.clone().normalize(), y = u.clone().addScaledVector(z, -u.dot(z)).normalize(), x = V().crossVectors(y, z); return Qn().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); };
    const K = {}, arah = (r, a, b) => r[b].pw.clone().sub(r[a].pw);
    for (const n of nama) if (ada(n)) { K[n] = Qn(); const c = ANAK[n]; if (c && ada(c)) K[n].setFromUnitVectors(arah(rest, n, c).normalize(), arah(S.rest, n, c).normalize()); }
    for (const s of ['Left', 'Right']) {
      const up = V().set(0, 1, 0), f = s + 'Foot', t = s + 'ToeBase'; if (ada(f) && ada(t)) K[t] = K[f] = alas(arah(S.rest, f, t), up).multiply(alas(arah(rest, f, t), up).invert());
      const h = s + 'Hand', m = h + 'Middle1', i = h + 'Index1', p = h + 'Pinky1';
      if ([h, m, i, p].every(ada)) { const k = alas(arah(S.rest, h, m), arah(S.rest, p, i)).multiply(alas(arah(rest, h, m), arah(rest, p, i)).invert()); for (const n of nama) if (n.startsWith(h) && ada(n)) K[n] = k; } }
    const tinggi = (r, kaki) => r.Hips.pw.y - kaki, skala = tinggi(rest, R.kakiIstirahat) / tinggi(S.rest, S.kaki0);
    const induk = {}; for (const n in B) induk[n] = B[n].parent && B[n].parent.isBone ? nm(B[n].parent.name) : null;
    const akar = Qn(); { const p = B.Hips.parent; if (p) akar.copy(R.A.wq(R.model).invert().multiply(R.A.wq(p))); }
    const urut = R.urut.filter(n => ada(n)), tetap = {}; for (const n of urut) tetap[n] = [S.rest[n].w.clone().invert(), K[n].clone().multiply(rest[n].w)];
    function klip(tulang, N, q, pinggul) {
      const ix = {}; tulang.forEach((t, i) => { ix[nm(t)] = i; }); const out = {}, W = {}, Ws = {}; for (const n of urut) out[n] = new Float32Array(N * 4);
      const hp = new Float32Array(N * 3), ia = akar.clone().invert(), v = V();
      for (let f = 0; f < N; f++) {
        for (const n of nama) { const l = ix[n] == null ? S.rest[n].l : Qn().fromArray(q(f, ix[n])).normalize(), pr = S.B[n].parent && S.B[S.B[n].parent.name] ? Ws[S.B[n].parent.name] : null; Ws[n] = pr ? pr.clone().multiply(l) : l.clone(); }
        for (const n in B) if (!out[n]) W[n] = null;
        for (const n of R.urut) { const pr = induk[n] && W[induk[n]] || akar; if (!out[n]) { W[n] = pr.clone().multiply(rest[n].l); continue; }
          W[n] = Ws[n].clone().multiply(tetap[n][0]).multiply(tetap[n][1]); const l = pr.clone().invert().multiply(W[n]).normalize(), o = out[n]; if (f && l.x * o[f * 4 - 4] + l.y * o[f * 4 - 3] + l.z * o[f * 4 - 2] + l.w * o[f * 4 - 1] < 0) l.set(-l.x, -l.y, -l.z, -l.w); l.toArray(o, f * 4); }
        v.fromArray(pinggul, f * 3).sub(S.rest.Hips.pw).multiplyScalar(skala).applyQuaternion(ia).add(rest.Hips.p).toArray(hp, f * 3);
      }
      return { tulang: urut, q: out, pinggul: hp };
    }
    return { sama: beda < 1, beda, skala, klip };
  }
  function pemindah(R, S, opsi = {}) {   // opsi.acuan: klip berjalan biasa, sumber kalibrasi telapak untuk klip yang jarang menapak
    const { THREE, B, rest, model } = R, A = R.A, { V, Q, P, wq } = A;
    const kor = {};
    for (const n in B) { kor[n] = Q(); const c = ANAK[n]; if (c && S.B[n] && S.B[c] && B[c]) { const ds = S.rest[c].pw.clone().sub(S.rest[n].pw).normalize(), dt = rest[c].pw.clone().sub(rest[n].pw).normalize(); kor[n].setFromUnitVectors(dt, ds); } }
    // telapak: samakan rangka penuh (arah tumit→jari DAN arah atas), bukan hanya arah — kalau tidak, telapak sasaran membawa guling tetap
    for (const sd of ['Left', 'Right']) { const n = sd + 'Foot', c = sd + 'ToeBase'; if (!B[n] || !B[c] || !S.B[n] || !S.B[c]) continue;
      const bs = (a, b) => { const d = b.clone().sub(a).normalize(), up = new THREE.Vector3(0, 1, 0).addScaledVector(d, -d.y).normalize(), x = new THREE.Vector3().crossVectors(up, d);
        return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, up, d)); };
      kor[n] = bs(S.rest[n].pw, S.rest[c].pw).multiply(bs(rest[n].pw, rest[c].pw).invert()); }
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
    // Geseran pinggul (satuan model) yang menapakkan kaki, dihitung sekali untuk seluruh klip lalu dihaluskan ±σ:
    // menempelkan kaki ke tanah frame demi frame membuat pinggul tersentak setiap kaki berganti.
    const SIGMA = .05;
    function geserHalus(c) {
      const N = c.n, siklus = c.jenis !== 'sekali', y = () => R.A.P(B.Hips).applyMatrix4(model.matrixWorld.clone().invert()).y, g = [];
      for (let i = 0; i < N; i++) { terap(c, i / c.fps, { tanah: false }); const y0 = y(); terap(c, i / c.fps, { perFrame: true }); g.push(y() - y0); }
      const L = Math.ceil(3 * SIGMA * c.fps);
      return g.map((_, i) => { let a = 0, b = 0; for (let j = -L; j <= L; j++) { const q = i + j, x = siklus ? ((q % N) + N) % N : jepit(q, 0, N - 1), w = Math.exp(-.5 * (j / c.fps / SIGMA) ** 2); a += w * g[x]; b += w; } return a / b; });
    }
    // sol atau badan masih tembus tanah di suatu frame → pinggul diangkat secukupnya, dilebarkan lalu dihaluskan supaya tidak menyentak
    function angkatSol(c) {
      if (!R.sol) return; const N = c.n, siklus = c.jenis !== 'sekali', x = q => siklus ? ((q % N) + N) % N : jepit(q, 0, N - 1), L = Math.ceil(2 * SIGMA * c.fps), d = [];
      for (let i = 0; i < N; i++) { terap(c, i / c.fps); d.push(Math.max(0, -R.sol.terendah(), -R.badan.terendah())); }
      const lebar = d.map((_, i) => { let m = 0; for (let j = -L; j <= L; j++) m = Math.max(m, d[x(i + j)]); return m; });
      c._geser = c._geser.map((g, i) => { let a = 0, b = 0; for (let j = -L; j <= L; j++) { const w = Math.exp(-.5 * (j / c.fps / SIGMA) ** 2); a += w * lebar[x(i + j)]; b += w; } return g + a / b; });
    }
    function geserPada(c, t) {
      const N = c.n, sekali = c.jenis === 'sekali'; let f = t * c.fps; f = sekali ? jepit(f, 0, N - 1) : ((f % N) + N) % N;
      const a = Math.floor(f), b = sekali ? Math.min(N - 1, a + 1) : (a + 1) % N; return c._geser[a] + (c._geser[b] - c._geser[a]) * (f - a);
    }
    // pasang pose sumber ke rig sasaran
    function terap(c, t, o = {}) {
      if (o.tanah !== false && o.kalibrasi !== false && !o.perFrame && !c._geser) {   // sekali per klip, disimpan di klip
        const ukurKlip = c2 => kalibrasiTelapak(R, t2 => terap(c2, t2, { kalibrasi: false }), (c2.jenis === 'sekali' ? c2.n - 1 : c2.n) / c2.fps);
        const kal = ukurKlip(c);
        if (opsi.acuan && ['Left', 'Right'].some(sd => kal[sd].n < 6)) { if (!opsi.acuan._kal) opsi.acuan._kal = ukurKlip(opsi.acuan);
          for (const sd of ['Left', 'Right']) if (kal[sd].n < 6) kal[sd] = { ...opsi.acuan._kal[sd], acuan: true }; }
        c._kal = kal;
        c._geser = geserHalus(c); angkatSol(c);
      }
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
      if (o.tanah === false) return;
      if (o.kalibrasi === false) return void tanah(R, S, skala);
      if (o.perFrame) { const tr = c._kal.lantai; tanah(R, S, skala, tr); terapKalibrasi(R, c._kal); tanah(R, S, skala, tr); telapak(R); tanah(R, S, skala, tr); return; }
      turunkan(R, -geserPada(c, t)); terapKalibrasi(R, c._kal); telapak(R);
    }
    return { terap, poseSumber, kor };
  }

  /* ---------- 2. tanah: kontak kaki mengikuti sumber ---------- */
  function tanah(R, S, skala, turun = 0) {
    const { B, model } = R, mi = model.matrixWorld.clone().invert();
    const tS = .01 / R.k / skala, tT = .01 / R.k, sRendah = minLembut(KAKI.map(n => R.A.P(S.B[n]).y), tS) - minLembut(KAKI.map(n => S.rest[n].pw.y), tS);   // tinggi kaki terendah sumber di atas pijakan istirahat (px)
    const tRendah = minLembut(KAKI.filter(n => B[n]).map(n => R.A.P(B[n]).applyMatrix4(mi).y), tT) - minLembut(KAKI.filter(n => B[n]).map(n => R.rest[n].pw.y), tT);
    const geser = sRendah * skala - tRendah - turun; if (Math.abs(geser) < 1e-6) return;
    const h = R.A.P(B.Hips).applyMatrix4(mi); h.y += geser; B.Hips.position.copy(B.Hips.parent.worldToLocal(model.localToWorld(h))); model.updateMatrixWorld(true);
  }

  /* ---------- 2a. pijak: untuk klip asli rig (tanpa sumber), kaki terendah diletakkan tepat di tanah ---------- */
  function pijak(R) {
    const { B, model } = R, mi = model.matrixWorld.clone().invert();
    const tau = .01 / R.k, kaki0 = minLembut(KAKI.filter(n => B[n]).map(n => R.rest[n].pw.y), tau);
    const geser = kaki0 - minLembut(KAKI.filter(n => B[n]).map(n => R.A.P(B[n]).applyMatrix4(mi).y), tau); if (Math.abs(geser) < 1e-6) return;
    const h = R.A.P(B.Hips).applyMatrix4(mi); h.y += geser; B.Hips.position.copy(B.Hips.parent.worldToLocal(model.localToWorld(h))); model.updateMatrixWorld(true);
  }

  // turunkan pinggul dengan jarak tetap (kalibrasi.lantai): dipakai klip asli rig, supaya naik-turun pinggul tetap semulus klipnya
  function turunkan(R, y) {
    const { B, model } = R, h = R.A.P(B.Hips).applyMatrix4(model.matrixWorld.clone().invert()); h.y -= y;
    B.Hips.position.copy(B.Hips.parent.worldToLocal(model.localToWorld(h))); model.updateMatrixWorld(true);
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
      let wr = (1 - sst(.05 / k, .20 / k, Math.min(ha, ht))) * tegak, wp = (1 - sst(.03 / k, .30 / k, Math.max(ha, ht))) * tegak;   // dilepas pelan sepanjang ayunan, bukan mendadak saat tumit naik
      if (o.rekam) { o.rekam[s] = [wr, wp]; continue; }
      if (o.bobot) [wr, wp] = o.bobot[s];   // bobot per klip yang sudah dihaluskan (siapkanKlip)
      // Kesalahan TETAP sudah dibetulkan kalibrasi; di sini hanya sisa kecil saat dekat tanah. Koreksinya lunak & berbatas
      // (b·tanh(x/b)): sudut kecil dihapus penuh, sudut besar (tumit/jinjit sungguhan) hanya digeser ≤ b, dan lajunya tak pernah
      // melebihi laju gerak aslinya, jadi tidak ada sentakan saat kaki menapak atau lepas.
      const u = uraiTelapak(R, s); if (!u.datar) continue;
      const lunak = (x, b) => b * Math.tanh(x / b), G = 30 * Math.PI / 180, T = 12 * Math.PI / 180, J = 25 * Math.PI / 180;
      const wg = wr * (1 - sst(30, 60, Math.abs(u.tukik) * 180 / Math.PI));   // telapak menukik tajam: guling tak terdefinisi baik
      if (o.rekamSisa) { o.rekamSisa[s] = (u.guling - lunak(u.guling, G)) * wg; continue; }
      A.putarSumbu(f, u.depan, lunak(u.guling, G) * wg + (o.sisa ? o.sisa[s] || 0 : 0));   // sisa: bagian di atas batas lunak, sudah diratakan di waktu (siapkanKlip)
      if (R.catat) R.catat({ sisi: s, tumit: ha * k * 100, jari: ht * k * 100, wr, wg, wp, tukik: u.tukik * 180 / Math.PI, guling: u.guling * 180 / Math.PI });   // opsional: pemeriksaan
      if (wp > 1e-3) { A.putarSumbu(f, uraiTelapak(R, s).samping.clone().normalize(), lunak(u.tukik, T) * wp); { const sj = t.quaternion.angleTo(rest[s + 'ToeBase'].l); if (sj > 1e-4) t.quaternion.slerp(rest[s + 'ToeBase'].l, wp * lunak(sj, J) / sj); } t.updateMatrixWorld(true); }
    }
    return hasil;
  }

  // uraian telapak dengan sumbu anatomis: depan = arah tumit→jari saat istirahat (didatarkan), samping = atas × depan.
  // guling = sudut sumbu samping terhadap datar, diukur pada sumbu depan; tukik = sudut sumbu depan terhadap datar.
  function uraiTelapak(R, s) {
    const { THREE, B, A, rest, model } = R, qM = A.wq(model), UP = new THREE.Vector3(0, 1, 0);
    const qR = qM.clone().multiply(rest[s + 'Foot'].w), qC = A.wq(B[s + 'Foot']), keLokal = qR.clone().invert();
    const d0 = rest[s + 'ToeBase'].pw.clone().sub(rest[s + 'Foot'].pw).applyQuaternion(qM); d0.y = 0; d0.normalize();
    const s0 = new THREE.Vector3().crossVectors(UP, d0).normalize();
    const depan = d0.clone().applyQuaternion(keLokal).applyQuaternion(qC), samping = s0.clone().applyQuaternion(keLokal).applyQuaternion(qC);
    const tukik = Math.asin(jepit(depan.y, -1, 1)), datar = new THREE.Vector3().crossVectors(UP, depan);
    if (datar.lengthSq() < 1e-4) return { depan, samping, datar: null, guling: 0, tukik };   // telapak tegak lurus: guling tak terdefinisi (sumbu tetap ada)
    datar.normalize(); const sp = samping.clone().addScaledVector(depan, -samping.dot(depan)).normalize();
    const guling = Math.atan2(depan.dot(new THREE.Vector3().crossVectors(sp, datar)), jepit(sp.dot(datar), -1, 1));
    return { depan, samping, datar, guling, tukik };
  }
  // kemiringan telapak (derajat): guling = sisa putaran di luar arah hadap & tukik, angguk = |tukik|; plus tinggi ujung telapak (cm)
  function miring(R, s) {
    const { B, A, rest, model, k } = R, mi = model.matrixWorld.clone().invert(), u = uraiTelapak(R, s), f = B[s + 'Foot'];
    const y = n => (A.P(B[n]).applyMatrix4(mi).y - rest[n].pw.y) * k * 100;
    const tegak = A.P(B[s + 'Leg']).sub(A.P(f)).normalize().y > Math.cos(55 * Math.PI / 180);
    return { tegak: tegak && !!u.datar, guling: u && Math.abs(u.tukik) < 25 * Math.PI / 180 ? Math.abs(u.guling) * 180 / Math.PI : 0, angguk: u ? Math.abs(u.tukik) * 180 / Math.PI : 0, rendah: Math.min(y(s + 'Foot'), y(s + 'ToeBase')), tinggi: Math.max(y(s + 'Foot'), y(s + 'ToeBase')) };
  }

  /* ---------- 2c. kalibrasi telapak per klip ----------
     Guling/tukik telapak yang SAMA sepanjang klip (sisa beda pose istirahat sumber vs rig) dibetulkan dengan rotasi tetap
     di ruang lokal tulang kaki. Rotasi lokal tetap tidak mengubah kecepatan putar sama sekali, jadi tak mungkin menimbulkan kedip;
     lapisan telapak tinggal merapikan sisa kecil saat menapak. pasang(t) = pose klip pada t (dengan pijakan tanah, tanpa telapak). */
  function kalibrasiTelapak(R, pasang, durasi, o = {}) {
    const { B, A, rest, model, k } = R, langkah = o.langkah || 1 / 24, contoh = [];
    for (let t = 0; t <= durasi + 1e-6; t += langkah) {
      pasang(t); const mi = model.matrixWorld.clone().invert();
      for (const s of ['Left', 'Right']) { if (!B[s + 'ToeBase']) continue;
        const y = n => A.P(B[n]).applyMatrix4(mi).y - rest[n].pw.y;
        const u = uraiTelapak(R, s); contoh.push({ s, p: A.P(B[s + 'Foot']), yF: y(s + 'Foot'), yT: y(s + 'ToeBase'), betis: A.P(B[s + 'Leg']).sub(A.P(B[s + 'Foot'])).normalize().y, u: u.datar ? u : null }); }
    }
    // lantai: titik kaki terendah sepanjang klip (di atas pijakan istirahat). Klip sumber sering menaruh kaki sedikit melayang;
    // diturunkan dengan geseran tetap, jadi kaki benar-benar menapak tetapi lompatan tetap lompatan.
    const lantai = contoh.length ? Math.min(...contoh.map(c => Math.min(c.yF, c.yT))) : 0;
    const kumpul = { Left: { g: [], a: [] }, Right: { g: [], a: [] } };
    for (const c of contoh) { if (!c.u || c.betis < Math.cos(40 * Math.PI / 180) || Math.max(c.yF, c.yT) - lantai > .04 / k || Math.abs(c.u.tukik) > 30 * Math.PI / 180) continue;
      kumpul[c.s].g.push(c.u.guling); kumpul[c.s].a.push(c.u.tukik); }
    const median = a => { const b = a.slice().sort((x, y) => x - y); return b[Math.floor(b.length / 2)]; }, out = { lantai };
    for (const s in kumpul) out[s] = kumpul[s].g.length >= 3 ? { guling: median(kumpul[s].g), tukik: median(kumpul[s].a), n: kumpul[s].g.length } : { guling: 0, tukik: 0, n: kumpul[s].g.length };
    // klip yang kakinya nyaris tak pernah rata (mis. golf): kalau telapak diam di tempat selama sebagian besar klip tapi miring jauh, itu salah pose, bukan jinjit
    for (const s in kumpul) { if (out[s].n >= 6) continue; const L = contoh.filter(c => c.s === s), D = L.filter((c, i) => c.u && c.betis > Math.cos(40 * Math.PI / 180) && i && c.p.distanceTo(L[i - 1].p) < .05 * langkah / k); if (D.length < .4 * L.length) continue;
      const g = median(D.map(c => c.u.guling)), a = median(D.map(c => c.u.tukik)); if (Math.abs(g) < 25 * Math.PI / 180 && Math.abs(a) < 15 * Math.PI / 180) continue; out[s] = { guling: g, tukik: a, n: D.length }; out.diam = true; }
    return out;
  }
  function terapKalibrasi(R, kal) {
    if (!kal) return;
    for (const s of ['Left', 'Right']) { const c = kal[s]; if (!c || (!c.guling && !c.tukik)) continue;
      let u = uraiTelapak(R, s); R.A.putarSumbu(R.B[s + 'Foot'], u.depan, c.guling);
      u = uraiTelapak(R, s); R.A.putarSumbu(R.B[s + 'Foot'], u.samping.clone().normalize(), c.tukik); }   // sumbu samping telapak (tetap di ruang lokal kaki), bukan sumbu datar dunia
  }
  /* ---------- 2d. klip yang sudah ada di rig ini (mis. preset Tripo) ----------
     pasang(t) menaruh pose klip apa adanya. siapkanKlip dihitung sekali per klip: kalibrasi telapak, jarak ke lantai,
     dan angkatan halus supaya sol sepatu maupun badan tidak tembus tanah. terapKlip memakainya setelah pasang(t). */
  function siapkanKlip(R, pasang, durasi, o = {}) {
    const kal = kalibrasiTelapak(R, pasang, durasi), fps = o.fps || 24, siklus = o.siklus !== false, SIGMA = .05;
    if (o.acuan) for (const sd of ['Left', 'Right']) if (kal[sd].n < 6) kal[sd] = { ...o.acuan[sd], acuan: true };
    if (!R.sol) return kal;
    if (kal.diam) { let m = Infinity; for (let i = 0; i <= 48; i++) { pasang(i * durasi / 48); turunkan(R, kal.lantai); terapKalibrasi(R, kal); m = Math.min(m, R.sol.terendah()); } if (m > 0) kal.lantai += m; }   // sepatu sudah rata: tubuh diturunkan sampai solnya menyentuh tanah
    const N = Math.max(2, Math.round(durasi * fps) + (siklus ? 0 : 1)), x = q => siklus ? ((q % N) + N) % N : jepit(q, 0, N - 1), L = Math.ceil(2 * SIGMA * fps), d = [], waktu = i => i * durasi / (siklus ? N : N - 1);
    const halus = a => a.map((_, i) => { let s = 0, b = 0; for (let q = -L; q <= L; q++) { const w = Math.exp(-.5 * (q / fps / SIGMA) ** 2); s += w * a[x(i + q)]; b += w; } return s / b; });
    const pada = (a, t) => { const f = siklus ? ((t / durasi * N) % N + N) % N : jepit(t / durasi * (N - 1), 0, N - 1), i = Math.floor(f); return a[i] + (a[x(i + 1)] - a[i]) * (f - i); };
    // bobot koreksi telapak dihaluskan di waktu: kaki yang cepat menapak atau lepas tidak membuat koreksinya menyala mendadak
    const rek = []; for (let i = 0; i < N; i++) { const r = {}; pasang(waktu(i)); turunkan(R, kal.lantai); terapKalibrasi(R, kal); telapak(R, { rekam: r }); rek.push(r); }
    const bw = {}; for (const sd of ['Left', 'Right']) if (rek[0][sd]) bw[sd] = [0, 1].map(j => halus(rek.map(r => r[sd][j])));
    kal.bobotPada = t => Object.fromEntries(Object.entries(bw).map(([sd, a]) => [sd, a.map(v => pada(v, t))]));
    // sepatu yang miring jauh dan lama (mis. golf): sisa di atas batas lunak dihapus juga, dengan perataan lebih lebar supaya tidak menyentak
    const ss = []; for (let i = 0; i < N; i++) { const r = {}, t = waktu(i); pasang(t); turunkan(R, kal.lantai); terapKalibrasi(R, kal); telapak(R, { bobot: kal.bobotPada(t), rekamSisa: r }); ss.push(r); }
    const sg = {}; for (const sd of ['Left', 'Right']) if (bw[sd]) sg[sd] = halus(halus(ss.map(r => r[sd] || 0))); kal.sisaPada = t => Object.fromEntries(Object.entries(sg).map(([sd, a]) => [sd, pada(a, t)]));
    for (let i = 0; i < N; i++) { const t = waktu(i); pasang(t); terapKlip(R, kal, t); d.push(Math.max(0, -R.sol.terendah(), -R.badan.terendah())); }
    const lebar = d.map((_, i) => { let m = 0; for (let q = -L; q <= L; q++) m = Math.max(m, d[x(i + q)]); return m; });
    kal.angkat = halus(lebar); kal.angkatPada = t => pada(kal.angkat, t);
    return kal;
  }
  // klip racikan rendah (merangkak, merayap): tokoh lain yang lebih tebal dari cetakan diangkat secukupnya supaya badannya tidak masuk tanah.
  // Dipakai juga untuk duduk di jok/pelana (meta.jok): tokoh yang lebih tebal diangkat supaya pantat dan pahanya tidak ambles ke dudukan.
  // pasang(t) memasang pose klip; hasilnya fungsi t → tinggi angkat (satuan model), dilebarkan lalu dihaluskan seperti angkatSol.
  function siapkanAngkat(R, pasang, durasi, o = {}) {
    if (!R.badan) return () => 0; const SG = .05, fps = 30, siklus = !!o.siklus, N = Math.max(2, Math.round(durasi * fps) + (siklus ? 0 : 1)), x = q => siklus ? ((q % N) + N) % N : jepit(q, 0, N - 1), L = Math.ceil(2 * SG * fps), waktu = i => i * durasi / (siklus ? N : N - 1), d = [];
    // o.kotak = [x0, x1, z0, z1, y, bawah] (satuan dunia = meter / R.k, seperti benda klip); kulit di bawah 'bawah' (betis yang menggantung di tepi jok) tidak dihitung: hanya kulit di atas kotak itu yang diukur, terhadap tinggi y (jok, pelana, bangku), bukan lantai
    const { model, THREE } = R, v = new THREE.Vector3(), M = new THREE.Matrix4(), ms = [], kt = o.kotak; model.traverse(m => { if (m.isMesh && m.visible && !m.userData.asal) ms.push(m); });   // semua kulit yang kelihatan, termasuk jubah dan kain
    const rendah = () => { model.updateMatrixWorld(true); const inv = model.matrixWorld.clone().invert(); let mn = Infinity; for (const m of ms) { if (m.isSkinnedMesh) m.skeleton.update(); kt ? M.copy(m.matrixWorld) : M.copy(inv).multiply(m.matrixWorld); const n = m.geometry.attributes.position.count; for (let i = 0; i < n; i += 3) { m.isSkinnedMesh ? m.getVertexPosition(i, v) : v.fromBufferAttribute(m.geometry.attributes.position, i); v.applyMatrix4(M); if (kt && (v.x < kt[0] || v.x > kt[1] || v.z < kt[2] || v.z > kt[3] || v.y < kt[5])) continue; mn = Math.min(mn, v.y); } } return mn - (kt ? kt[4] : R.sol ? R.sol.lantai : 0); };
    for (let i = 0; i < N; i++) { pasang(waktu(i)); d.push(Math.max(0, -rendah() + (o.sela || 0))); }
    if (Math.max(...d) <= 0) return () => 0;
    const lebar = d.map((_, i) => { let m = 0; for (let q = -L; q <= L; q++) m = Math.max(m, d[x(i + q)]); return m; });
    const h = lebar.map((_, i) => { let a = 0, b = 0; for (let q = -L; q <= L; q++) { const w = Math.exp(-.5 * (q / fps / SG) ** 2); a += w * lebar[x(i + q)]; b += w; } return a / b; });
    return t => { const f = siklus ? ((t / durasi * N) % N + N) % N : jepit(t / durasi * (N - 1), 0, N - 1), i = Math.floor(f); return h[i] + (h[x(i + 1)] - h[i]) * (f - i); };
  }
  function terapKlip(R, kal, t) { turunkan(R, kal.lantai - (kal.angkatPada ? kal.angkatPada(t) : 0)); terapKalibrasi(R, kal); telapak(R, kal.bobotPada ? { bobot: kal.bobotPada(t), sisa: kal.sisaPada && kal.sisaPada(t) } : {}); }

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
  /* ---------- 2d. tanah tidak rata ----------
     Dipanggil paling akhir (sesudah klip, senapan, tangan). Klipnya tetap dihitung di tanah datar; di sini tiap kaki digeser setinggi tanah di bawahnya,
     pinggul turun mengikuti kaki tumpuan yang lebih rendah, dan telapak dimiringkan mengikuti permukaan.
     tinggi(x, z) → y dunia; o.y0 = tinggi dunia tempat pose datar berpijak (bawaan: letak model). o.ikut = benda lepas (senapan) yang digeser bersama badan.
     → geseran pinggul (satuan dunia) */
  function pijakMedan(R, tinggi, o = {}) {
    const { THREE, B, A, model } = R, S = model.matrixWorld.getMaxScaleOnAxis(), m = x => x / R.k * S, y0 = o.y0 !== undefined ? o.y0 : A.P(model).y, UP = new THREE.Vector3(0, 1, 0), D = {};
    for (const s of ['Left', 'Right']) { const f = A.P(B[s + 'Foot']), t = B[s + 'ToeBase'] ? A.P(B[s + 'ToeBase']) : f.clone(), dp = t.clone().sub(f); dp.y = 0; const L = dp.length() || 1; dp.divideScalar(L); const sp = new THREE.Vector3().crossVectors(UP, dp);
      // bidang tanah di bawah sol: tumit, bola kaki, ujung jari, kiri-kanan
      const pt = [[-m(.07), 0], [L * .5, -m(.045)], [L * .5, m(.045)], [L + m(.03), 0], [L + m(.09), 0]].map(([u, v]) => { const x = f.x + dp.x * u + sp.x * v, z = f.z + dp.z * u + sp.z * v; return [u, v, tinggi(x, z) - y0]; });
      const n = pt.length, mu = pt.reduce((a, p) => a + p[0], 0) / n, mh = pt.reduce((a, p) => a + p[2], 0) / n, suu = pt.reduce((a, p) => a + (p[0] - mu) ** 2, 0), a = jepit(pt.reduce((q, p) => q + (p[0] - mu) * p[2], 0) / suu, -.6, .6), b = jepit((pt[2][2] - pt[1][2]) / (pt[2][1] - pt[1][1]), -.5, .5);
      const h0 = mh - a * mu, angkat = Math.max(...pt.map(p => p[2] - (h0 + a * p[0] + b * p[1]))), rendah = Math.min(f.y - m(R.rest[s + 'Foot'].pw.y * R.k), t.y - m((R.rest[s + 'ToeBase'] || R.rest[s + 'Foot']).pw.y * R.k)) - y0;
      D[s] = { f, q: A.wq(B[s + 'Foot']), lutut: A.P(B[s + 'Leg']), dy: h0 + angkat, w: 1 - sst(m(.04), m(.24), rendah), n: dp.clone().multiplyScalar(-a).addScaledVector(sp, -b).add(UP).normalize() }; }
    // kaki yang sedang terayun tidak menarik pinggul turun ke lubang di bawahnya
    const e = s => { const l = D[s === 'Left' ? 'Right' : 'Left']; return D[s].dy + (1 - D[s].w) * Math.max(0, l.dy - D[s].dy); }, geser = minLembut([e('Left'), e('Right')], m(.03)) + m(.03) * Math.log(2) * (1 - Math.min(1, Math.abs(e('Left') - e('Right')) / m(.06)));
    const h = B.Hips; h.position.copy(h.parent.worldToLocal(A.P(h).add(new THREE.Vector3(0, geser, 0)))); model.updateMatrixWorld(true);
    for (const x of o.ikut || []) { if (!x.parent) continue; x.position.copy(x.parent.worldToLocal(x.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, geser, 0)))); x.updateMatrixWorld(true); }
    for (const s of ['Left', 'Right']) { const d = D[s], a = B[s + 'UpLeg'], l = B[s + 'Leg'], f = B[s + 'Foot'], S0 = A.P(a), ke = d.f.clone(), pg = d.f.y - y0; ke.y += d.dy; ke.addScaledVector(new THREE.Vector3(d.n.x, 0, d.n.z), Math.min(pg, m(.16)) * d.w);   // pergelangan ada di atas sol: ikut condong bersama telapak
      const l1 = A.P(l).distanceTo(S0), l2 = A.P(f).distanceTo(A.P(l)), v = ke.clone().sub(S0), j = jepit(v.length(), Math.abs(l1 - l2) + 1e-5, (l1 + l2) * .9995), dn = v.normalize();
      const kt = d.lutut.clone(); kt.y += geser; kt.sub(S0); kt.addScaledVector(dn, -kt.dot(dn)); if (kt.lengthSq() < 1e-8 * S0.lengthSq()) kt.copy(bingkai(R).maju); const mj = bingkai(R).maju; kt.normalize().addScaledVector(mj, .15); kt.addScaledVector(dn, -kt.dot(dn)).normalize();
      const ca = jepit((l1 * l1 + j * j - l2 * l2) / (2 * l1 * j), -1, 1), lt = S0.clone().addScaledVector(dn, ca * l1).addScaledVector(kt, Math.sqrt(1 - ca * ca) * l1); A.arahkan(a, l, lt); A.arahkan(l, f, S0.clone().addScaledVector(dn, j));
      A.setW(f, new THREE.Quaternion().slerp(new THREE.Quaternion().setFromUnitVectors(UP, d.n), .25 + .75 * d.w).multiply(d.q)); }
    model.updateMatrixWorld(true); return geser;
  }

  /* ---------- 2e. duduk di jok setinggi apa pun ----------
     Dipanggil sesudah klip duduk (tripo:sit). Badan atas tetap dari klip; kaki ditata ulang supaya telapak pas di lantai kendaraan.
     o = nama di DUDUK atau { lantai, maju, buka, dongak, lutut, pinggul } dalam meter (tokoh 1,75 m):
       lantai = jarak permukaan jok ke lantai di bawah telapak · maju = pergelangan di depan pinggul · buka = pergelangan dari garis tengah
       dongak = telapak mendongak (radian, tumit yang menapak) · lutut = [ke luar, ke atas, ke depan] arah tekuk
     jok = tinggi dunia permukaan jok (bawaan: 0,42 m di atas alas model, sesuai klip)
     tangan = [ke samping, di atas jok, di depan pinggul] letak pergelangan kiri-kanan (setir, setang); tanpa ini tangan tetap di paha; tanganLeft / tanganRight = letak sendiri untuk satu tangan
     Hasil: kurang[sisi] = jangkauan yang kurang (0 = sampai). */
  const DUDUK = {
    kursi: { lantai: .42, maju: .4, buka: .1, dongak: 0, lutut: [.05, .6, 1] },
    rendah: { lantai: .3, maju: .5, buka: .11, dongak: 0, lutut: [.1, 1, .5] },
    lesehan: { lantai: .2, maju: .6, buka: .12, dongak: .25, lutut: [.12, 1, .2] },
    selonjor: { lantai: .05, maju: .57, buka: .13, dongak: .5, lutut: [.15, 1, 0] },
    motor: { lantai: .455, maju: -.06, buka: .27, dongak: 0, lutut: [.6, 0, 1], tangan: [.36, .3, .15] },
    bonceng: { lantai: .42, maju: .12, buka: .3, dongak: 0, lutut: [.8, .2, 1] },
  };
  function duduk(R, o = 'kursi', jok) {
    const { THREE, B, A, model } = R; o = Object.assign({}, DUDUK.kursi, typeof o === 'string' ? DUDUK[o] : o); model.updateMatrixWorld(true);
    const S = model.matrixWorld.getMaxScaleOnAxis(), m = x => x / R.k * S, F = bingkai(R), UP = new THREE.Vector3(0, 1, 0), mj = F.maju.clone(); mj.y = 0; mj.normalize(); const kn = new THREE.Vector3().crossVectors(mj, UP), y0 = jok !== undefined ? jok : A.P(model).y + m(.42), pg = A.P(B.Hips), pas = {};
    for (const s of ['Left', 'Right']) { const sd = s === 'Left' ? -1 : 1, a = B[s + 'UpLeg'], l = B[s + 'Leg'], f = B[s + 'Foot'], t = B[s + 'ToeBase'], S0 = A.P(a), rf = R.rest[s + 'Foot'], alas = R.sol ? R.sol.lantai : 0;
      // tinggi pergelangan di atas tumit waktu telapak mendongak: tumit (7 cm di belakang pergelangan) yang menyentuh lantai
      const hA = (rf.pw.y - alas) * S, tm = m(.06), hm = hA * Math.cos(o.dongak) + tm * Math.sin(o.dongak);
      const ke = new THREE.Vector3(pg.x, y0 - m(o.lantai) + hm, pg.z).addScaledVector(mj, m(o.maju)).addScaledVector(kn, sd * m(o.buka));
      const l1 = A.P(l).distanceTo(S0), l2 = A.P(f).distanceTo(A.P(l)), v = ke.clone().sub(S0), j = jepit(v.length(), Math.abs(l1 - l2) + 1e-5, (l1 + l2) * .995), dn = v.clone().normalize(); pas[s] = v.length() - j;
      const kt = kn.clone().multiplyScalar(sd * o.lutut[0]).addScaledVector(UP, o.lutut[1]).addScaledVector(mj, o.lutut[2]); kt.addScaledVector(dn, -kt.dot(dn)).normalize();
      const ca = jepit((l1 * l1 + j * j - l2 * l2) / (2 * l1 * j), -1, 1), lt = S0.clone().addScaledVector(dn, ca * l1).addScaledVector(kt, Math.sqrt(1 - ca * ca) * l1);
      A.arahkan(a, l, lt); A.arahkan(l, f, S0.clone().addScaledVector(dn, j));
      // telapak: rangka istirahat (menapak rata), diputar ke arah hadap lalu mendongak
      const d0 = (R.rest[s + 'ToeBase'] || rf).pw.clone().sub(rf.pw); d0.y = 0; d0.normalize().applyQuaternion(A.wq(model)); const luar = sd * Math.min(.9, .12 + (o.lutut[0] > .5 ? .25 : 0)), arah = mj.clone().multiplyScalar(Math.cos(luar)).addScaledVector(kn, Math.sin(luar)), kiri = new THREE.Vector3().crossVectors(UP, arah);
      A.setW(f, new THREE.Quaternion().setFromAxisAngle(kiri, -o.dongak).multiply(new THREE.Quaternion().setFromUnitVectors(d0, arah)).multiply(A.wq(model)).multiply(rf.w)); }
    if (o.tangan) for (const s of ['Left', 'Right']) { const sd = s === 'Left' ? -1 : 1, tg = o['tangan' + s] || o.tangan, ke = new THREE.Vector3(pg.x, y0 + m(tg[1]), pg.z).addScaledVector(mj, m(tg[2])).addScaledVector(kn, sd * m(tg[0])), b = A.P(B[s + 'Arm']);
      pas['tangan' + s] = Math.max(0, ke.distanceTo(b) - (R.lengan[s][0] + R.lengan[s][1]) * S); ik(R, s, ke, kn.clone().multiplyScalar(sd * .8).addScaledVector(UP, -1).addScaledVector(mj, -.3)); }
    model.updateMatrixWorld(true); if (!o.tangan) tabrak(R, { sisi: ['Left', 'Right'] }); return pas;
  }

  // arah telapak (normal sisi dalam telapak) dari tulang jari: jari tengah = arah jari, telunjuk−kelingking = melintang ke ibu jari
  function normalTelapak(R, sisi) {
    const { A, B } = R, h = A.P(B[sisi + 'Hand']), f = A.P(B[sisi + 'HandMiddle1']).sub(h).normalize(), a = A.P(B[sisi + 'HandIndex1']).sub(A.P(B[sisi + 'HandPinky1'])).normalize();
    return new R.THREE.Vector3().crossVectors(f, a).multiplyScalar(sisi === 'Left' ? 1 : -1).normalize();
  }
  /* ---------- 2e2. tangan ke titik benda (klip racikan) ----------
     Klip racikan yang memegang benda membawa meta.tangan = { Left|Right: per frame (30/dtk) [x, y, z, jx, jy, jz, nx, ny, nz, w] }: pergelangan (meter, bingkai
     yang sama dengan meta.benda), arah jari dan arah telapak (vektor satuan), bobot. Klip menyimpan putaran tulang cetakan, jadi tokoh yang lengannya lebih
     panjang menekan benda lebih dalam; di sini tiap tokoh meraih titik pergelangan yang sama dengan IK lengannya sendiri, lalu tangan diarahkan lagi. */
  // o.ingat: arah siku dari klip disimpan (ruang dada); o.jepit: sesudah lapisan lain mendorong lengan, siku tidak boleh menyimpang lebih dari sudut ini (radian) dari arah klipnya, supaya lengan tidak menekuk terbalik
  function tanganKe(R, T, t, o = {}) {
    const { THREE, A, B, model } = R; if (!T) return; model.updateMatrixWorld(true); const pa = model.parent, V3 = (x, y, z) => new THREE.Vector3(x, y, z);
    for (const s of ['Left', 'Right']) { const L = T[s]; if (!L || !L.length || !B[s + 'Hand']) continue; const f = L[Math.min(L.length - 1, Math.max(0, Math.round(t * 30)))], w = f[9]; if (!(w > 0)) continue;
      const tg = V3(f[0], f[1], f[2]).divideScalar(R.k), dj = V3(f[3], f[4], f[5]), dn = V3(f[6], f[7], f[8]); if (pa) { pa.localToWorld(tg); dj.transformDirection(pa.matrixWorld); dn.transformDirection(pa.matrixWorld); }
      const h = A.P(B[s + 'Hand']), a = A.P(B[s + 'Arm']), e = A.P(B[s + 'ForeArm']), tuju = h.clone().lerp(tg, w), kutub = e.clone().sub(a.clone().add(tuju).multiplyScalar(.5)), qd = A.wq(R.dada), dn2 = tuju.clone().sub(a).normalize(), pol = R._arahSiku || (R._arahSiku = {});
      if (o.ingat) pol[s] = e.clone().sub(a).addScaledVector(h.clone().sub(a).normalize(), -e.clone().sub(a).dot(h.clone().sub(a).normalize())).normalize().applyQuaternion(qd.clone().invert());
      if (o.jepit && pol[s]) { const p0 = pol[s].clone().applyQuaternion(qd), p1 = kutub.clone(); for (const p of [p0, p1]) p.addScaledVector(dn2, -p.dot(dn2)).normalize(); const b = Math.min(o.jepit, p0.angleTo(p1)) * (p0.clone().cross(p1).dot(dn2) < 0 ? -1 : 1);
        // badan lebih besar daripada cetakan: siku boleh keluar lebih jauh, tapi hanya secukupnya sampai tidak masuk badan (sisa 1,2 cm), paling jauh o.maks (radian)
        const l1 = a.distanceTo(e), l2 = e.distanceTo(h), dd = Math.min(tuju.distanceTo(a), (l1 + l2) * .999), g1 = (l1 * l1 - l2 * l2 + dd * dd) / (2 * dd), hh = Math.sqrt(Math.max(0, l1 * l1 - g1 * g1)), M = keIstirahat(R), rr = .042 / R.k, W = a.clone().addScaledVector(dn2, dd), bt = .012 / R.k, mx = o.maks || .08;
        const arah = x => p0.clone().applyAxisAngle(dn2, x), E = x => a.clone().addScaledVector(dn2, g1).addScaledVector(arah(x), hh), dalam = x => { const q = E(x), c = cekBadan(R, q, rr, M), c2 = cekBadan(R, q.lerp(W, .5), rr * .9, M); return Math.max(c ? c.dalam : 0, c2 ? c2.dalam : 0); };
        const ii = L.indexOf(f); let cepat = 0; for (let i = Math.max(1, ii - 2); i <= Math.min(L.length - 1, ii + 3); i++) cepat = Math.max(cepat, 30 * Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1], L[i][2] - L[i - 1][2])); const tenang = Math.max(0, Math.min(1, (1.5 - cepat) / .9));   // tangan yang sedang berpindah cepat tidak digeser: koreksinya akan terlihat sebagai kedutan
        let x = b; if (R.torso && tenang > 0 && dalam(b) > bt) { const ar = dalam(b + .06) < dalam(b - .06) ? 1 : -1; let m = dalam(b), lo = b, hi = null; for (let i = 1; i <= 15; i++) { const y = b + ar * mx * i / 15, q = dalam(y); if (q <= bt) { hi = y; break; } if (q < m) { m = q; x = y; } lo = y; } if (hi !== null) { for (let i = 0; i < 8; i++) { const y = (lo + hi) / 2; if (dalam(y) > bt) lo = y; else hi = y; } x = hi; } }
        { const s = Math.max(0, Math.min(1, (dalam(b) * R.k - .0145) / .008)); x = b + (x - b) * s * s * (3 - 2 * s) * tenang; }   // masuk sedikit dibiarkan, makin dalam makin penuh: siku tidak menyentak di ambangnya
        kutub.copy(arah(x)); const longgar = 1 - (f[10] ?? w) / w;   // tangan yang tidak memegang erat ikut keluar sebesar sisa yang masih masuk badan
        if (longgar > .01 && R.torso) { const q = E(x), c = cekBadan(R, q, rr, M), q2 = q.clone().lerp(W, .5), c2 = cekBadan(R, q2, rr * .9, M), c3 = cekBadan(R, W, rr * .9, M); let D0 = null, d0 = bt; for (const [C, P0] of [[c, q], [c2, q2], [c3, W]]) if (C && C.dalam > d0) { d0 = C.dalam; D0 = C.keluar.clone().sub(P0); }
          if (D0) tuju.addScaledVector(D0, tenang * longgar * 1.9 * (1 - bt / d0)); } }
      const j0 = A.P(B[s + 'HandMiddle1']).sub(h).normalize(), n0 = normalTelapak(R, s);
      ik(R, s, tuju, kutub); model.updateMatrixWorld(true);
      arahTangan(R, s, j0.lerp(dj, w).normalize(), n0.lerp(dn, w).normalize()); model.updateMatrixWorld(true); }
  }
  /* ---------- 2f. berdiri memegang alat ----------
     Dipanggil sesudah klip berdiri. Tubuh dan kaki tetap dari klip; kedua tangan ditaruh di alatnya (roda kemudi, tuas, tombol, tali).
     o.tangan = [ke samping, di atas lantai, di depan pijakan] letak pergelangan kiri-kanan dalam meter (tokoh 1,75 m); tanganLeft / tanganRight = letak sendiri untuk satu tangan, null = tangan itu dibiarkan dari klip
     Hasil: jangkauan yang kurang (0 = sampai). */
  function pegang(R, o) {
    const { THREE, B, A, model } = R; model.updateMatrixWorld(true); const S = model.matrixWorld.getMaxScaleOnAxis(), m = x => x / R.k * S, UP = new THREE.Vector3(0, 1, 0), q = A.wq(model), mj = new THREE.Vector3(0, 0, 1).applyQuaternion(q), kn = new THREE.Vector3().crossVectors(mj, UP), p0 = A.P(model), pas = {};
    for (const s of ['Left', 'Right']) { const sd = s === 'Left' ? -1 : 1, tg = o['tangan' + s] !== undefined ? o['tangan' + s] : o.tangan; if (!tg) continue;
      const ke = p0.clone().addScaledVector(UP, m(tg[1])).addScaledVector(mj, m(tg[2])).addScaledVector(kn, sd * m(tg[0])), b = A.P(B[s + 'Arm']); pas['tangan' + s] = Math.max(0, ke.distanceTo(b) - (R.lengan[s][0] + R.lengan[s][1]) * S);
      ik(R, s, ke, kn.clone().multiplyScalar(sd * .8).addScaledVector(UP, -1).addScaledVector(mj, -.3)); }
    model.updateMatrixWorld(true); return pas;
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
    peluk: { jangkar: 'dada', pegang: [-.1, .03, .22], arah: [.93, .2, .3], serong: 0, condong: 0, kepala: [0, 0, 0], ikut: 'dada' },   // ikut putaran dada; badan & kepala tetap pose klip
    pinggul: { jangkar: 'pinggul', popor: [-.13, .1, .02], arah: [0, .05, 1], serong: -25, condong: 4, kepala: [0, 10, .85] }
  };
  SIKAP['tembak-klip'] = { ...SIKAP.bidik, serong: -8, condong: 2 };   // klip yang badannya sudah menyerong sendiri
  SIKAP.tembak = SIKAP.bidik; SIKAP['tembak-pinggul'] = SIKAP.pinggul;
  // senapan: objek pembungkus (origin = gagang pelatuk, +y laras, +z atas, +x kanan); ukuran dalam meter
  const SENAPAN = { popor: .30, depan: .20, depanBawah: .025, tuas: [.056, .09, .056], moncong: .84 };
  const ukuranSenapan = R => R.senapan || SENAPAN;   // R.senapan: ukuran senjata lain (engine/barang-tangan.js)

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
    for (const n in st.bobot || {}) if (BAWA[n]) return bawa(R, sn, n, st);
    const { THREE, B, A, k } = R, F = st.bobot && Object.keys(st.bobot).every(n => SIKAP[n] && SIKAP[n].ikut) ? bingkaiDada(R) : bingkai(R), { UP, kiri, kanan, maju } = F, U = ukuranSenapan(R), m = x => x / k;
    const t = st.t || 0, bobot = st.bobot || { bidik: 1 }; let tot = 0; for (const n in bobot) tot += bobot[n];
    const pk = []; for (const n in bobot) if (SIKAP[n]) pk.push([SIKAP[n], bobot[n] / (tot || 1)]);
    if (!pk.length) return null;
    const camp = f => pk.reduce((s, [p, w]) => s + f(p) * w, 0), wBidik = (bobot.bidik || 0) + (bobot.tembak || 0) + (bobot['tembak-klip'] || 0);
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
    const taruh = (g, tetap) => { if (!tetap) { atasTanah(R, g, arah); x.crossVectors(arah, UP).normalize(); z.crossVectors(x, arah).normalize(); sn.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, arah, z)); if (sn.parent) sn.quaternion.premultiply(A.wq(sn.parent).invert()); }
      sn.position.copy(sn.parent ? sn.parent.worldToLocal(g.clone()) : g); sn.updateMatrixWorld(true); };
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
    if (st.baku) { const b = st.baku; gagang.copy(b.p); arah.set(0, 1, 0).applyQuaternion(b.q); x.set(1, 0, 0).applyQuaternion(b.q); z.set(0, 0, 1).applyQuaternion(b.q); sn.quaternion.copy(b.q); if (sn.parent) sn.quaternion.premultiply(A.wq(sn.parent).invert()); taruh(gagang, true); const tj = pasangTangan(); sikuLuar(R); return { kilat: false, hentak: 0, kokang: -1, tujuanTangan: tj, bidik: 0 }; }
    const rr = .042 / k, jang = s => (R.lengan[s][0] + R.lengan[s][1]) * .97, dl = R.dadaTebal * (bobot.siaga || 0) / (tot || 1); let tuju = null;
    for (let i = 0; i < 14; i++) {
      let ubah = false;
      for (const [s2, titik] of [['Left', pergelanganKiri], ['Right', () => L(0, 0, 0).addScaledVector(x.clone().multiplyScalar(-.6).addScaledVector(arah, .5).addScaledVector(z, -.6).normalize(), -m(.06))]]) {
        const S0 = A.P(B[s2 + 'Arm']), w = titik(), dd = w.distanceTo(S0), j2 = jang(s2); if (dd > j2) { gagang.addScaledVector(S0.clone().sub(w).normalize(), dd - j2); taruh(gagang); ubah = true; } }
      tuju = pasangTangan();
      const M = keIstirahat(R); let d = 0, dorong = maju.clone();
      for (const s2 of ['Left', 'Right']) { const E = A.P(B[s2 + 'ForeArm']), W = A.P(B[s2 + 'Hand']);
        for (const [pt, r0] of [[E, rr], [E.clone().lerp(W, .5), rr * .9], [W, rr * .9]]) { const c = cekBadan(R, pt, r0, M); if (c && c.dalam > d) { d = c.dalam; dorong = c.keluar.clone().sub(pt); if (!F.dada) dorong.y = 0; dorong.normalize().multiplyScalar(.6 * (1 - dl)).addScaledVector(maju, .4 + .6 * dl).normalize(); } } }
      for (const u of [0, .25, .5, .75]) { const pt = L(0, U.depan * u, 0), c = cekBadan(R, pt, .02 / k, M); if (c && c.dalam > d) { d = c.dalam; dorong = c.keluar.clone().sub(pt).normalize().lerp(maju, dl).normalize(); } }
      { const c = senapanKena(R, sn, M); if (c.dalam > d + .01 / k) { d = c.dalam - .01 / k; dorong = c.arah.clone().lerp(maju, dl).normalize(); } }
      if (d < .004 / k && !ubah) break;
      if (d >= .004 / k) { gagang.addScaledVector(dorong, d + .012 / k); taruh(gagang); }
    }
    // sisa yang tidak selesai di atas (dada lebar, lengan pendek): laras yang terlalu dekat kepala digeser menjauh, tidak berlaku saat membidik karena pipi memang menempel ke popor
    if (wBidik < tot) { const hc = B.HeadTop_End ? A.P(B.Head).lerp(A.P(B.HeadTop_End), .45) : A.P(B.Head), a = L(0, -U.popor, 0), ab = L(0, U.moncong, 0).sub(a), v = a.clone().addScaledVector(ab, jepit(hc.clone().sub(a).dot(ab) / ab.lengthSq(), 0, 1)).sub(hc), l = v.length(), kurang = m(.184) - l;
      if (kurang > 0) { gagang.addScaledVector(v, kurang * (1 - wBidik / (tot || 1)) / l); taruh(gagang); } }
    tuju = pasangTangan(); sikuLuar(R);
    const kilat = (st.tembak || []).some(ts => t >= ts && t < ts + .06);
    return { kilat, hentak: r, kokang: ku, tujuanTangan: tuju, bidik: wBidik };
  }

  // cara membawa selain dua tangan di depan. Pose klip dipertahankan; senapan yang menyesuaikan.
  //   tenteng = digenggam tangan kanan saja; punggung = disandang di belakang tas; tanah = tergeletak di samping kanan
  const BAWA = { tenteng: 1, punggung: 1, tanah: 1 };
  function bingkaiDada(R) {
    const { THREE, A } = R, q = A.wq(R.dada).multiply(R.rest[nm(R.dada.name)].w.clone().invert()), v = (x, y, z) => new THREE.Vector3(x, y, z).applyQuaternion(q);
    return { UP: v(0, 1, 0), kiri: v(1, 0, 0), kanan: v(-1, 0, 0), maju: v(0, 0, 1), dada: true };
  }
  // bagian senapan yang paling dalam masuk badan / kaki / (opsional) kepala, dan arah keluarnya
  function senapanKena(R, sn, M, rKepala) {
    const { THREE, A, B, k } = R, out = { dalam: 0, arah: new THREE.Vector3(0, 0, 1) }, catat = (d, a) => { if (d > out.dalam && a.lengthSq() > 1e-12) { out.dalam = d; out.arah = a.normalize(); } };
    const ruas = RUAS_KAKI.map(([a, b, r]) => [A.P(B[a]), A.P(B[b]), r / k]);
    if (rKepala) { const a = A.P(B.Head), b = B.HeadTop_End ? A.P(B.HeadTop_End) : a.clone(); ruas.push([a.clone().lerp(b, .3), a.clone().lerp(b, .6), rKepala / k]); }
    for (let y = -.27; y <= ukuranSenapan(R).moncong; y += .06) { const p = sn.localToWorld(new THREE.Vector3(0, y / k, 0)), c = cekBadan(R, p, 0, M); if (c) catat(c.dalam, c.keluar.clone().sub(p));
      for (const [a, b, r] of ruas) { const ab = b.clone().sub(a), u = jepit(p.clone().sub(a).dot(ab) / Math.max(ab.lengthSq(), 1e-9), 0, 1), v = p.clone().sub(a.clone().addScaledVector(ab, u)), l = v.length(); if (l < r) catat(r - l, v); } }
    return out;
  }
  /* Jalur senapan satu klip: penghindar badan/tanah dijalankan per frame, hasilnya disimpan relatif ke tulang dada lalu dihaluskan di waktu,
     supaya senapan tidak tersentak saat penghindarnya menyala. pose(t) memasang badan (tanpa senjata). → t → {p, q} dunia untuk st.baku */
  function siapkanSenjata(R, sn, sikap, pose, durasi, o = {}) {
    const { THREE, A } = R, fps = o.fps || 30, siklus = !!o.siklus, SG = o.sigma || .07, N = Math.max(2, Math.round(durasi * fps) + (siklus ? 0 : 1)), x = i => siklus ? ((i % N) + N) % N : jepit(i, 0, N - 1), W = Math.ceil(2.5 * SG * fps), P = [], Q = [];
    for (let i = 0; i < N; i++) { pose(i * durasi / (siklus ? N : N - 1)); senjata(R, sn, { t: 0, bobot: { [sikap]: 1 } }); sn.updateMatrixWorld(true);
      const qi = A.wq(R.dada).invert(); P.push(sn.getWorldPosition(new THREE.Vector3()).sub(A.P(R.dada)).applyQuaternion(qi)); const q = qi.multiply(sn.getWorldQuaternion(new THREE.Quaternion())); if (i && q.dot(Q[i - 1]) < 0) q.set(-q.x, -q.y, -q.z, -q.w); Q.push(q); }
    const Ph = [], Qh = []; for (let i = 0; i < N; i++) { const p = new THREE.Vector3(), q = [0, 0, 0, 0]; let b = 0;
      for (let d = -W; d <= W; d++) { const w = Math.exp(-.5 * (d / fps / SG) ** 2), a = Q[x(i + d)], s = a.dot(Q[i]) < 0 ? -w : w; p.addScaledVector(P[x(i + d)], w); q[0] += a.x * s; q[1] += a.y * s; q[2] += a.z * s; q[3] += a.w * s; b += w; }
      Ph.push(p.multiplyScalar(1 / b)); Qh.push(new THREE.Quaternion(...q).normalize()); }
    // titik pergelangan (ruang senapan, meter) yang harus terjangkau supaya tangan benar-benar memegang
    const F1 = new THREE.Vector3(-.6, .5, -.6).normalize().multiplyScalar(-.06), F2 = new THREE.Vector3(.4, .85, .15).normalize().multiplyScalar(-.06).add(new THREE.Vector3(0, ukuranSenapan(R).depan, -ukuranSenapan(R).depanBawah - .02)), pegang = sikap === 'tenteng' ? [['Right', F1]] : [['Right', F1], ['Left', F2]];
    const jangkau = (p, q) => { for (let u = 0; u < 8; u++) for (const [sd, f] of pegang) { const w = f.clone().multiplyScalar(1 / R.k).applyQuaternion(q).add(p), v = A.P(R.B[sd + 'Arm']).sub(w), l = v.length(), mx = (R.lengan[sd][0] + R.lengan[sd][1]) * .985; if (l > mx) p.addScaledVector(v, (l - mx) / l); } return p; };
    const lepas = (sikap === 'peluk' ? new THREE.Vector3(0, .15, 1) : new THREE.Vector3(-.8, .1, .6)).normalize();   // arah keluar tetap di bingkai dada: tidak bolak-balik saat terjepit paha & perut
    // penghalusan bisa membuat senapan menyentuh badan lagi: ukur sisanya, dorong keluar dengan geseran yang juga halus, ulangi
    for (let u = 0; u < (o.ulang ?? 16); u++) { const D = []; let ada = 0;
      for (let i = 0; i < N; i++) { pose(i * durasi / (siklus ? N : N - 1)); const qd = A.wq(R.dada), q = qd.clone().multiply(Qh[i]), p = jangkau(Ph[i].clone().applyQuaternion(qd).add(A.P(R.dada)), q); sn.quaternion.copy(q); if (sn.parent) sn.quaternion.premultiply(A.wq(sn.parent).invert()); sn.position.copy(sn.parent ? sn.parent.worldToLocal(p) : p); sn.updateMatrixWorld(true);
        const c = senapanKena(R, sn, keIstirahat(R), .2), d = Math.max(0, c.dalam - .008 / R.k); if (d) ada = 1;
        const bias = lepas.clone().applyQuaternion(qd.clone().multiply(R.rest[nm(R.dada.name)].w.clone().invert())), ar = c.arah.clone().addScaledVector(bias, 1.2).normalize(); D.push([d / Math.max(.45, ar.dot(c.arah)), ar.applyQuaternion(qd.clone().invert())]); }
      if (!ada) break;
      for (let i = 0; i < N; i++) { const v = new THREE.Vector3(); let b = 0, mk = 0; for (let d = -2 * W; d <= 2 * W; d++) { const e = D[x(i + d)]; if (!e[0]) continue; const w = Math.exp(-.5 * (d / fps / (1.4 * SG)) ** 2); v.addScaledVector(e[1], e[0] * w); b += w; mk = Math.max(mk, w); } if (b) Ph[i].addScaledVector(v, mk / b); } }
    return t => { const f = siklus ? ((t / durasi * N) % N + N) % N : jepit(t / durasi * (N - 1), 0, N - 1), i = Math.floor(f), j = x(i + 1), qd = A.wq(R.dada);
      const q = qd.clone().multiply(Qh[i].clone().slerp(Qh[j], f - i)), p = jangkau(Ph[i].clone().lerp(Ph[j], f - i).applyQuaternion(qd).add(A.P(R.dada)), q);
      const y0 = (R.lantaiDunia || 0) + .045 / R.k, up = new THREE.Vector3(0, 1, 0).applyQuaternion(q), rendah = Math.min(p.y - up.y * ukuranSenapan(R).popor / R.k, p.y + up.y * ukuranSenapan(R).moncong / R.k); if (rendah < y0) p.y += y0 - rendah;
      return { p, q }; };
  }
  const RUAS_KAKI = [['LeftUpLeg', 'LeftLeg', .075], ['LeftLeg', 'LeftFoot', .06], ['RightUpLeg', 'RightLeg', .075], ['RightLeg', 'RightFoot', .06]];
  // popor & moncong tidak boleh di bawah tanah: gagang diangkat secukupnya, lalu kemiringan laras dibatasi (g dan arah diubah di tempat)
  function atasTanah(R, g, arah, rebah) {
    const m = x => x / R.k, y0 = R.lantaiDunia || 0, tb = m(.055), pp = m(ukuranSenapan(R).popor), mc = m(ukuranSenapan(R).moncong);
    if (g.y < y0 + m(.07)) g.y = y0 + m(.07);
    const h = g.y - y0, lo = Math.max(-1, (tb - h) / mc), hi = Math.min(1, (h - tb) / pp); let y = jepit(arah.y, lo, hi);
    if (rebah && y > lo) y += (lo - y) * (1 - sst(m(.26), m(.6), h));   // tangan sudah di dekat tanah: moncong ikut rebah
    if (y === arah.y) return;
    const d = Math.hypot(arah.x, arah.z), r = Math.sqrt(Math.max(0, 1 - y * y)); if (d < 1e-6) arah.set(r, y, 0); else arah.set(arah.x * r / d, y, arah.z * r / d);
  }
  function bawa(R, sn, cara, st) {
    const { THREE, B, A, k } = R, m = x => x / k, V = (x, y, z) => new THREE.Vector3(x, y, z), U = ukuranSenapan(R);
    const pasang = (g, q) => { sn.quaternion.copy(q); if (sn.parent) sn.quaternion.premultiply(A.wq(sn.parent).invert()); sn.position.copy(sn.parent ? sn.parent.worldToLocal(g.clone()) : g); sn.updateMatrixWorld(true); };
    const dasar = (arah, atas) => { const x = V(0, 0, 0).crossVectors(arah, atas).normalize(), z = V(0, 0, 0).crossVectors(x, arah).normalize(); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, arah, z)); };
    const hasil = { kilat: false, hentak: 0, kokang: -1, bidik: 0, cara, tujuanTangan: null, bebas: ['Left', 'Right'] };
    if (cara === 'punggung') { const F = bingkaiDada(R), a = F.kiri.clone().multiplyScalar(.5).addScaledVector(F.UP, .87).normalize();
      const g = A.P(R.dada).addScaledVector(F.maju, -m(.315)).addScaledVector(F.UP, m(-.02)).addScaledVector(a, -m(.28)); pasang(g, dasar(a, F.kanan.clone().multiplyScalar(.87).addScaledVector(F.UP, .5))); return hasil; }
    if (cara === 'tanah') { const F = bingkai(R), g = A.P(B.Hips).addScaledVector(F.kanan, m(.42)).addScaledVector(F.maju, -m(.1)); g.y = (R.lantaiDunia || 0) + m(.05); pasang(g, dasar(F.maju.clone().addScaledVector(F.kiri, -.25).normalize(), F.kanan)); return hasil; }
    // letak senapan dari tangan kanan klip: hubungan jari-telapak-senapan sama dengan genggaman di senjata()
    tabrak(R, { sisi: ['Left', 'Right'] });
    const h = A.P(B.RightHand), f = A.P(B.RightHandMiddle1).sub(h).normalize(), n = normalTelapak(R, 'Right'), alas = (f, n) => { const b = n.clone().addScaledVector(f, -n.dot(f)).normalize(); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(f, b, V(0, 0, 0).crossVectors(f, b))); };
    const q = alas(f, n).multiply(alas(V(-.6, .5, -.6).normalize(), V(-1, 0, 0)).invert()), g = h.clone().addScaledVector(f, m(.06)), arah = V(0, 1, 0).applyQuaternion(q), awal = arah.clone();
    const letak = () => { atasTanah(R, g, arah, cara === 'tenteng'); pasang(g, new THREE.Quaternion().setFromUnitVectors(awal, arah).multiply(q)); };
    if (st.baku) { g.copy(st.baku.p); q.copy(st.baku.q); pasang(g, q); }
    else { letak(); const M = keIstirahat(R); for (let i = 0; i < 10; i++) { const c = senapanKena(R, sn, M, .2); if (c.dalam < m(.004)) break; g.addScaledVector(c.arah, c.dalam); letak(); }
      q.premultiply(new THREE.Quaternion().setFromUnitVectors(awal, arah)); }
    const L = (a, b, c) => sn.localToWorld(V(m(a), m(b), m(c))), sb = v => v.applyQuaternion(q).normalize(), siku = s => A.P(B[s + 'ForeArm']).sub(A.P(B[s + 'Arm']).lerp(A.P(B[s + 'Hand']), .5));
    const fR = sb(V(-.6, .5, -.6)); ik(R, 'Right', g.clone().addScaledVector(fR, -m(.06)), siku('Right')); arahTangan(R, 'Right', fR, sb(V(-1, 0, 0)));
    hasil.tujuanTangan = [g, null]; hasil.bebas = ['Left'];
    return hasil;
  }

  /* ---------- 4. tabrak: lengan tidak boleh masuk badan ---------- */
  function keIstirahat(R, tulang) {   // matriks dunia → ruang istirahat model, mengikuti tulang dada (tekuk & putar badan) atau tulang lain
    const { THREE, model, rest, A } = R, d = tulang || R.dada, nmD = nm(d.name);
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
    // garis luar disambung lurus antar pita: tanpa ini lengan meloncat saat sikunya melewati batas pita
    const n = T.pita.length, f0 = jepit((q.y - T.y0) / (T.y1 - T.y0) * n - .5, 0, n - 1), i0 = Math.min(n - 2, Math.floor(f0)), p0 = T.pita[i0], p1 = T.pita[i0 + 1], c0 = f0 - i0, b = { a: p0.a + (p1.a - p0.a) * c0, zf: p0.zf + (p1.zf - p0.zf) * c0, zb: p0.zb + (p1.zb - p0.zb) * c0 };
    const a = b.a + rRuas, zc = T.z0 + (b.zf + b.zb) / 2, bz = (b.zf - b.zb) / 2 + rRuas, dx = q.x - T.cx, dz = q.z - zc, s = (dx / a) ** 2 + (dz / bz) ** 2;
    if (s >= 1) return null;
    const f = 1 / Math.sqrt(Math.max(s, 1e-6)), keluar = new R.THREE.Vector3(T.cx + dx * f, q.y, zc + dz * f);
    return { dalam: keluar.distanceTo(q), keluar: keluar.applyMatrix4(M.keDunia) };
  }
  function tabrak(R, o = {}) {
    const { A, B, k } = R, rr = (o.jariLengan || .042) / k, hasil = { sebelum: 0, sesudah: 0 };
    for (const s of o.sisi || ['Left', 'Right']) {
      for (let it = 0; it < 10; it++) {
        const M = keIstirahat(R), E = A.P(B[s + 'ForeArm']), W = A.P(B[s + 'Hand']), Hm = B[s + 'HandMiddle1'] ? A.P(B[s + 'HandMiddle1']) : W.clone();
        const ce = cekBadan(R, E, rr, M), pts = [E.clone().lerp(W, .5), W, W.clone().lerp(Hm, .6)].map(p => [p, cekBadan(R, p, rr * .9, M)]);
        const dl = Math.max(ce ? ce.dalam : 0, ...pts.map(x => x[1] ? x[1].dalam : 0)); if (it === 0) hasil.sebelum = Math.max(hasil.sebelum, dl);
        if (dl < (it < 3 ? 1e-4 : .004 / k)) break;   // sesudah 3 putaran cukup sampai sisa 4 mm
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

  /* ---------- 4b. tangan tidak boleh masuk kepala, helm, atau topi ----------
     Garis luar kepala + topi diukur dari mesh (tulang Head dan benda yang menempel padanya) per pita tinggi, di ruang istirahat. */
  function ukurKepala(R) {
    if (R._kpl) return R._kpl; const { THREE, sm, B, rest, k } = R, g = sm.geometry, ix = g.index, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, TL = sm.skeleton.bones.map(b => nm(b.name)), M = keIstirahat(R, B.Head).keRest, cm = x => x / (k * 100), T = [], v = new THREE.Vector3();
    const kepala = i => { let w = 0; for (let c = 0; c < 4; c++) if (/^Head/.test(TL[si.getComponent(i, c)])) w += sw.getComponent(i, c); return w > .9; }; sm.skeleton.update();
    for (let f = 0; f < ix.count; f += 3) { const q = [0, 1, 2].map(c => ix.getX(f + c)); if (q.every(kepala)) T.push(q.map(i => sm.getVertexPosition(i, new THREE.Vector3()).applyMatrix4(sm.matrixWorld).applyMatrix4(M))); }
    B.Head.updateWorldMatrix(true, true); B.Head.traverse(o => { if (!o.isMesh) return; for (let p = o; p && p !== B.Head; p = p.parent) if (p.name === 'muka') return; const a = o.geometry.attributes.position, id = o.geometry.index, n = id ? id.count : a.count;
      for (let f = 0; f < n; f += 3) T.push([0, 1, 2].map(c => v.fromBufferAttribute(a, id ? id.getX(f + c) : f + c).clone().applyMatrix4(o.matrixWorld).applyMatrix4(M))); });
    const N = 30, cx = rest.Head.pw.x; let y0 = 1e9, y1 = -1e9, z0 = 1e9, z1 = -1e9; for (const t of T) for (const p of t) { y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y); z0 = Math.min(z0, p.z); z1 = Math.max(z1, p.z); }
    const zc = (z0 + z1) / 2, a = Array(N).fill(0), zf = Array(N).fill(0), zb = Array(N).fill(0), lk = cm(1.2);
    for (const [p, q, r] of T) { const m = Math.min(16, Math.max(1, Math.ceil(Math.max(p.distanceTo(q), q.distanceTo(r), r.distanceTo(p)) / lk))); for (let i = 0; i <= m; i++) for (let j = 0; j <= m - i; j++) { v.set(0, 0, 0).addScaledVector(p, i / m).addScaledVector(q, j / m).addScaledVector(r, 1 - (i + j) / m); const b = Math.min(N - 1, Math.floor((v.y - y0) / (y1 - y0) * N)); a[b] = Math.max(a[b], Math.abs(v.x - cx)); zf[b] = Math.max(zf[b], v.z - zc); zb[b] = Math.max(zb[b], zc - v.z); } }
    const dy = (y1 - y0) / N, asli = [a, zf, zb].map(x => x.slice()), landai = x => x.map((r, i) => { for (let j = i + 1; j < N; j++) r = Math.max(r, x[j] - 1.6 * (j - i) * dy); return r; });   // celah tipis di bawah pinggiran topi dianggap terisi, supaya tangan tidak terjepit di situ
    return (R._kpl = { N, y0, dy, cx, zc, asli, isi: [a, zf, zb].map(landai) });
  }
  // jarak bertanda titik (ruang istirahat) ke garis luar kepala: negatif = di dalam; keluar = arah & titik terdekat di permukaan
  function cekKepala(K, q, bentuk) {
    const [a, zf, zb] = bentuk, dx = q.x - K.cx, dz = q.z - K.zc, L = Math.hypot(dx, dz) || 1e-9, c = dx / L, s = dz / L, rad = i => { const x = a[i] || 1e-9, z = (s > 0 ? zf : zb)[i] || 1e-9; return 1 / Math.hypot(c / x, s / z); };
    let d0 = 1e9, pr = 0, py = 0, dalam = false, r0 = 0, ya = K.y0; const uji = (r1, y1, r2, y2) => { const ex = r2 - r1, ey = y2 - y1, u = jepit(((L - r1) * ex + (q.y - y1) * ey) / (ex * ex + ey * ey || 1), 0, 1), hx = r1 + ex * u, hy = y1 + ey * u, d = Math.hypot(L - hx, q.y - hy); if (d < d0) { d0 = d; pr = hx; py = hy; } if (q.y >= Math.min(y1, y2) && q.y < Math.max(y1, y2) && L < r1 + ex * (q.y - y1) / (ey || 1e-9)) dalam = true; };
    for (let i = 0; i < K.N; i++) { const r = rad(i), y = K.y0 + (i + .5) * K.dy; uji(r0, ya, r, y); r0 = r; ya = y; } uji(r0, ya, 0, K.y0 + K.N * K.dy);
    return { d: dalam ? -d0 : d0, x: K.cx + pr * c, y: py, z: K.zc + pr * s };
  }
  const titikTangan = R => R._tgn || (R._tgn = Object.fromEntries(['Left', 'Right'].map(s => { const { sm, THREE } = R, g = sm.geometry, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, TL = sm.skeleton.bones.map(b => nm(b.name)), id = [], pilih = [], v = new THREE.Vector3(), P = new Map();
    for (let i = 0; i < g.attributes.position.count; i++) { let w = 0; for (let c = 0; c < 4; c++) if (TL[si.getComponent(i, c)].startsWith(s + 'Hand')) w += sw.getComponent(i, c); if (w > .6) { id.push(i); P.set(i, v.fromBufferAttribute(g.attributes.position, i).clone()); } }
    const jr = new Map(id.map(i => [i, 1e9])); let t = id[0]; while (t !== undefined && pilih.length < 48) { pilih.push(t); let m = -1, n; for (const i of id) { const d = Math.min(jr.get(i), P.get(i).distanceToSquared(P.get(t))); jr.set(i, d); if (d > m) { m = d; n = i; } } if (m <= 0) break; t = n; } return [s, pilih]; })));   // 48 titik kulit tangan yang tersebar rata
  function titikDunia(R, s) { const { sm, THREE } = R, T = titikTangan(R)[s], C = R._tdn || (R._tdn = {}), o = C[s] || (C[s] = T.map(() => new THREE.Vector3())); sm.skeleton.update(); T.forEach((i, e) => sm.getVertexPosition(i, o[e]).applyMatrix4(sm.matrixWorld)); return o; }
  function masukKepala(R, s, bentuk, sela = 0, TT = titikDunia(R, s)) {   // tembusan terdalam tangan & lengan bawah; dorong = vektor dunia untuk mengeluarkannya
    const K = ukurKepala(R), M = keIstirahat(R, R.B.Head), { sm, THREE, A, B, k } = R, v = new THREE.Vector3(); let d0 = 0, dorong = null; const cek = (p, r) => { const q = p.clone().applyMatrix4(M.keRest), c = cekKepala(K, q, bentuk), d = c.d - r; if (d < d0) { d0 = d; const h = new THREE.Vector3(c.x, c.y, c.z), n = h.clone().sub(q).multiplyScalar(c.d < 0 ? 1 : -1).normalize(); dorong = h.addScaledVector(n, r).applyMatrix4(M.keDunia).sub(p); } };
    for (const p of TT) cek(p, sela); const E = A.P(B[s + 'ForeArm']), W = A.P(B[s + 'Hand']); for (const u of [.55, .85]) cek(E.clone().lerp(W, u), .03 / k + sela); return { dalam: -d0, dorong };
  }
  function geserTangan(R, s, dunia) { const { A, B, model } = R, h = B[s + 'Hand'], q = A.wq(h), sik = A.P(B[s + 'ForeArm']), bahu = A.P(B[s + 'Arm']); ik(R, s, A.P(h).add(dunia), sik.sub(bahu)); if (!R.tanganIkut) h.quaternion.copy(A.wq(h.parent).invert().multiply(q)); h.updateMatrixWorld(true); }   // arah telapak dunia dipertahankan; R.tanganIkut (klip yang sudah lewat batas sendi manusia): telapak ikut lengan bawah, pergelangannya tidak patah
  function putarSiku(R, s) {   // siku yang masuk badan diputar keluar pada sumbu bahu-pergelangan; tangan & arah telapak tetap di tempat
    const { A, B, k } = R, h = B[s + 'Hand'], rr = .042 / k; for (let it = 0; it < 4; it++) { const c = cekBadan(R, A.P(B[s + 'ForeArm']), rr, keIstirahat(R)); if (!c || c.dalam < .002 / k) return; const q = A.wq(h), E = A.P(B[s + 'ForeArm']); ik(R, s, A.P(h), c.keluar.clone().add(c.keluar.clone().sub(E).multiplyScalar(.5)).sub(A.P(B[s + 'Arm']))); h.quaternion.copy(A.wq(h.parent).invert().multiply(q)); h.updateMatrixWorld(true); } }
  // siku yang masih masuk badan sesudah senapan dipegang: diputar keluar sebesar kelebihannya di atas 8 mm (mulai dari nol, jadi tidak menyentak); tangan tetap di gagang
  function sikuLuar(R) {
    const { A, B, k } = R, rr = .042 / k, bebas = .008 / k;
    for (const s of ['Left', 'Right']) for (let it = 0; it < 12; it++) { const E = A.P(B[s + 'ForeArm']), c = cekBadan(R, E, rr, keIstirahat(R)); if (!c || c.dalam < bebas + .0005 / k) break;
      const h = B[s + 'Hand'], q = A.wq(h), W = A.P(h), S = A.P(B[s + 'Arm']); ik(R, s, W, E.addScaledVector(c.keluar.clone().sub(E).normalize(), (c.dalam - bebas) * 2.2).sub(S)); h.quaternion.copy(A.wq(h.parent).invert().multiply(q)); h.updateMatrixWorld(true); }
  }
  /* tangan tidak boleh masuk kaki: tiap ruas kaki = sumbu tulang + jari-jari kulit (9 titik, diukur dari mesh). R.tebalKaki (cm) = tebal kain di atas paha, mis. mantel. */
  function ukurKaki(R) {
    if (R._kk) return R._kk; const { THREE, sm, rest, model, k } = R, g = sm.geometry, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, TL = sm.skeleton.bones.map(b => nm(b.name)), v = new THREE.Vector3(), L = [], ke = new THREE.Matrix4().copy(model.matrixWorld).invert().multiply(sm.matrixWorld); sm.skeleton.update();   // dipanggil rig() saat pose istirahat
    for (const s of ['Left', 'Right']) for (const [a, b] of [['UpLeg', 'Leg'], ['Leg', 'Foot']]) { const p0 = rest[s + a].pw, d = rest[s + b].pw.clone().sub(p0), l2 = d.lengthSq(), rb = Array.from({ length: 9 }, () => []);
      for (let i = 0; i < g.attributes.position.count; i++) { let w = 0; for (let c = 0; c < 4; c++) if (TL[si.getComponent(i, c)] === s + a) w += sw.getComponent(i, c); if (w < .5) continue; sm.getVertexPosition(i, v).applyMatrix4(ke); const u = v.clone().sub(p0).dot(d) / l2; if (u < -.05 || u > 1.05) continue; rb[Math.round(jepit(u, 0, 1) * 8)].push(v.distanceTo(p0.clone().addScaledVector(d, jepit(u, 0, 1)))); }
      const rr = rb.map(x => { x.sort((m, n) => m - n); return x.length ? x[Math.floor((x.length - 1) * .75)] : 0; }); for (let i = 0; i < 9; i++) if (!rr[i]) rr[i] = rr[i - 1] || rr[i + 1] || .07 / k; L.push({ a: s + a, b: s + b, rr, paha: a === 'UpLeg' }); }
    return (R._kk = L);
  }
  function masukKaki(R, s, sela = 0, TT = titikDunia(R, s)) {
    const { THREE, A, B, k } = R, q = new THREE.Vector3(), L = ukurKaki(R).map(x => { const a = A.P(B[x.a]), d = A.P(B[x.b]).sub(a); return { ...x, A0: a, d, l2: d.lengthSq(), t: sela + (x.paha ? (R.tebalKaki || 0) / (k * 100) : 0) }; }); let dalam = 0, dorong = null;
    for (const v of TT) { for (const x of L) { q.copy(v).sub(x.A0); const u = q.dot(x.d) / x.l2; if (u < 0 || u > 1) continue; const y = u * 8, e = Math.min(7, Math.floor(y)), r = x.rr[e] + (x.rr[e + 1] - x.rr[e]) * (y - e) + x.t, n = q.addScaledVector(x.d, -u), l = n.length() || 1e-9; if (r - l > dalam) { dalam = r - l; dorong = n.clone().multiplyScalar((r - l) / l);
        if (x.paha) { const dn = x.d.clone().normalize(), dt = 1 - dn.y * dn.y;   // paha mendatar (duduk, jongkok): tangan dinaikkan ke atas paha, bukan didorong ke bawah atau ke sela paha
          if (dt > .3) { const h = n.clone().multiplyScalar(1 / l), at = new THREE.Vector3(0, 1, 0).addScaledVector(dn, -dn.y).normalize(); h.addScaledVector(at, 1.6 * sst(.3, .8, dt)).normalize(); const c = n.dot(h); dorong = h.multiplyScalar(-c + Math.sqrt(Math.max(0, c * c + r * r - l * l))); } } } } }
    return { dalam, dorong };
  }
  // tangan yang digeser tidak boleh pindah masalah ke badan atau tanah: tembusan terdalam dari ketiganya
  function masukSemua(R, s, bentuk, sela) {
    const { A, B, k, THREE } = R, TT = titikDunia(R, s), m = masukKepala(R, s, bentuk, sela, TT), rr = .042 / k, Mb = keIstirahat(R), E = A.P(B[s + 'ForeArm']), W = A.P(B[s + 'Hand']), H = B[s + 'HandMiddle1'] ? A.P(B[s + 'HandMiddle1']) : W.clone();
    for (const [p, r] of [[E, rr * 1.12], [E.clone().lerp(W, .5), rr], [W, rr], [W.clone().lerp(H, .6), rr]]) { const c = cekBadan(R, p, r, Mb); if (c && c.dalam > .002 / k && c.dalam > m.dalam) { m.dalam = c.dalam; m.dorong = c.keluar.clone().sub(p); m.siku = p === E; } }
    let y = 1e9; const L = (R.lantaiDunia || 0) + .002 / k; for (const p of TT) y = Math.min(y, p.y); if (L - y > m.dalam) { m.dalam = L - y; m.dorong = new THREE.Vector3(0, L - y, 0); m.siku = false; }
    const q = masukKaki(R, s, sela, TT); if (q.dalam > m.dalam && q.dalam > .004 / k) { m.dalam = q.dalam; m.dorong = q.dorong; m.siku = false; }
    return m;
  }
  /* Koreksi dihitung per klip lalu dihaluskan di waktu. pose(t) memasang pose lengkap tanpa koreksi ini dan mengembalikan daftar tangan bebas. */
  function siapkanKepala(R, pose, durasi, o = {}) {
    const { THREE, B, k } = R, F = 30, N = Math.max(2, Math.round(durasi * F)), sela = .006 / k, J = { Left: null, Right: null }, kos = () => Array.from({ length: N + 1 }, () => new THREE.Vector3()), wk = i => Math.min(i / F, durasi - 1e-4), K = ukurKepala(R);
    const keDunia = w => { const q = R.A.wq(B.Head).multiply(R.rest.Head.w.clone().invert()); return w.clone().applyQuaternion(q); }, keKepala = w => { const q = R.A.wq(B.Head).multiply(R.rest.Head.w.clone().invert()).invert(); return w.clone().applyQuaternion(q); };
    for (const s of ['Left', 'Right']) { const kena = []; for (let i = 0; i <= N; i += .5) { const b = pose(wk(i)); if (b.includes(s) && (masukKepala(R, s, K.isi, sela).dalam > 0 || masukKaki(R, s).dalam > .012 / k)) kena.push(i); } if (!kena.length) continue;
      const G = kos();
      // putaran terakhir memeriksa di antara frame: ayunan cepat bisa menyerempet hanya sesaat
      for (let u = 0; u < 9; u++) { const S = kos(), sisa = [], tengah = u === 8; let ada = 0, lalu = new THREE.Vector3();
        if (tengah) { for (let i = 0; i < N; i++) { const b = pose(wk(i + .5)); if (!b.includes(s)) continue; const g = G[i].clone().lerp(G[i + 1], .5); if (g.lengthSq()) geserTangan(R, s, keDunia(g)); let m = masukSemua(R, s, K.isi, sela); if (m.dalam < .015 / k) continue; const W2 = R.A.P(B[s + 'Hand']); for (let it = 0; it < 14 && m.dorong; it++) { geserTangan(R, s, m.dorong); m = masukSemua(R, s, K.isi, sela); } const d = keKepala(R.A.P(B[s + 'Hand']).sub(W2)); for (const e of [i - 1, i, i + 1, i + 2]) if (S[e] && S[e].lengthSq() < d.lengthSq()) S[e].copy(d); ada = 1; } }
        else for (let i = 0; i <= N; i++) { const b = pose(wk(i)); if (!b.includes(s)) { lalu.set(0, 0, 0); continue; } const W0 = R.A.P(B[s + 'Hand']); if (G[i].lengthSq()) geserTangan(R, s, keDunia(G[i])); const W1 = R.A.P(B[s + 'Hand']); let m = masukSemua(R, s, K.isi, sela); if (!G[i].lengthSq() && m.dalam < .012 / k && !masukKepala(R, s, K.isi, sela).dorong) m = {}; if (!m.dorong) { lalu.multiplyScalar(.8); continue; }
          if (u === 0 && lalu.lengthSq()) { geserTangan(R, s, keDunia(lalu)); m = masukSemua(R, s, K.isi, sela); }   // mulai dari sisi yang sama dengan frame sebelumnya, supaya tangan tidak berpindah sisi
          for (let it = 0; it < 14 && m.dorong; it++) { const d = m.dorong.clone(); if (u === 0) d.add(keDunia(new THREE.Vector3(0, 0, d.length() * .35))); geserTangan(R, s, d); m = masukSemua(R, s, K.isi, sela); }
          sisa[i] = m.dalam || 0; S[i].copy(keKepala(R.A.P(B[s + 'Hand']).sub(W1))); lalu.copy(S[i]); if (S[i].length() * k > .003) ada = 1; }
        // frame yang buntu (tangan terjepit dua paha, dll.) dicoba lagi dari penyelesaian frame sesudahnya
        if (u === 0) for (let i = N - 1; i >= 0; i--) { if (!(sisa[i] > .01 / k) || sisa[i + 1] > .01 / k || !S[i + 1].lengthSq()) continue; const b = pose(wk(i)); if (!b.includes(s)) continue; const W1 = R.A.P(B[s + 'Hand']); geserTangan(R, s, keDunia(S[i + 1])); let m = masukSemua(R, s, K.isi, sela); for (let it = 0; it < 14 && m.dorong; it++) { geserTangan(R, s, m.dorong); m = masukSemua(R, s, K.isi, sela); } if ((m.dalam || 0) < sisa[i]) { S[i].copy(keKepala(R.A.P(B[s + 'Hand']).sub(W1))); sisa[i] = m.dalam || 0; } }
        if (!ada) { if (u < 7) u = 7; continue; } const r = 5, bobot = j => Math.exp(-j * j / 8), H = kos(), id = i => o.siklus ? ((i % N) + N) % N : Math.max(0, Math.min(N, i));
        for (let i = 0; i <= N; i++) { let w = 0; for (let j = -r; j <= r; j++) { const b = bobot(j); w += b; H[i].addScaledVector(S[id(i + j)], b); } H[i].multiplyScalar(1.15 / w); } for (let i = 0; i <= N; i++) G[i].add(H[i]); }
      J[s] = G; }
    return (t, bebas) => { const x = jepit(t * F, 0, N), i = Math.min(N - 1, Math.floor(x)); for (const s of bebas) if (J[s]) { const d = J[s][i].clone().lerp(J[s][i + 1], x - i); if (d.lengthSq() * k * k > 1e-8) { geserTangan(R, s, keDunia(d)); putarSiku(R, s); } } };
  }

  /* ---------- 5. ukur ---------- */
  function ukur(R, o = {}) {
    const { A, B, k, model } = R, mi = model.matrixWorld.clone().invert(), cm = x => +(x * k * 100).toFixed(1);
    const out = { lenganMasuk: cm(ukurLengan(R, (o.jariLengan || .042) / k)), kakiTembus: cm(Math.max(0, -(Math.min(...KAKI.filter(n => B[n]).map(n => A.P(B[n]).applyMatrix4(mi).y)) - R.kakiIstirahat + .02 / k))) };
    { // kaki tumpuan = ujung telapak paling dekat tanah di frame ini (tidak bergantung pada geseran pinggul)
      const ms = ['Left', 'Right'].filter(s => B[s + 'ToeBase']).map(s => miring(R, s)), dasar = Math.min(...ms.map(x => x.rendah));
      // angguk hanya dihitung bila tumit & jari sama-sama menapak (gulir tumit-jari yang alami tidak dihitung)
      let g = 0, a = 0; for (const x of ms.filter(x => x.tegak)) { if (x.rendah < 2.5 && x.rendah - dasar < 2.5) g = Math.max(g, x.guling); if (x.tinggi < 1.2) a = Math.max(a, x.angguk); }
      out.telapakMiring = +g.toFixed(1); out.telapakAngguk = +a.toFixed(1); }
    out.tanganKaki = cm(Math.max(0, ...(o.bebas || ['Left', 'Right']).map(s => masukKaki(R, s).dalam)));
    out.tanganKepala = cm(Math.max(...['Left', 'Right'].map(s => (o.bebas || ['Left', 'Right']).includes(s) ? masukKepala(R, s, ukurKepala(R).asli).dalam : 0)));
    if (o.senjata) { const s = o.senjata, tg = s.tujuanTangan;
      if (tg) out.genggam = [cm(A.P(B.RightHand).distanceTo(tg[0].clone().addScaledVector(A.P(B.RightHand).sub(tg[0]).normalize(), 0)) - .06 / k), tg[1] ? cm(A.P(B.LeftHand).distanceTo(tg[1]) - .06 / k) : 0].map(x => Math.max(0, x));
      if (o.sn && tg && tg[1] && B.LeftHandIndex1) { // telapak menghadap senapan: sudut normal telapak vs arah dari tengah telapak ke sumbu senapan
        const o0 = o.sn.localToWorld(new R.THREE.Vector3()), ax = o.sn.localToWorld(new R.THREE.Vector3(0, 1, 0)).sub(o0).normalize();
        // kanan: tengah telapak tepat di pergelangan popor (di sumbu), jadi diukur terhadap sisi kanan popor: telapak harus menghadap ke kiri senapan
        const kiriSn = o.sn.localToWorld(new R.THREE.Vector3(-1, 0, 0)).sub(o0).normalize(), sd = (u, v) => +(Math.acos(jepit(u.dot(v), -1, 1)) * 180 / Math.PI).toFixed(0);
        const cL = A.P(B.LeftHand).lerp(A.P(B.LeftHandMiddle1), .6), dL = o0.clone().addScaledVector(ax, cL.clone().sub(o0).dot(ax)).sub(cL).normalize();
        out.telapakHadap = [sd(normalTelapak(R, 'Right'), kiriSn), sd(normalTelapak(R, 'Left'), dL)]; }
      if (o.sn) { const a = o.sn.localToWorld(new R.THREE.Vector3(0, -ukuranSenapan(R).popor / k, 0)), b = o.sn.localToWorld(new R.THREE.Vector3(0, ukuranSenapan(R).moncong / k, 0)), ab = b.clone().sub(a);
        const hc = B.HeadTop_End ? A.P(B.Head).lerp(A.P(B.HeadTop_End), .45) : A.P(B.Head), u = jepit(hc.clone().sub(a).dot(ab) / ab.lengthSq(), 0, 1); out.senapanKepala = cm(hc.distanceTo(a.addScaledVector(ab, u))); } }
    if (o.senjata && o.sn) { // garis tengah senapan: kedalaman masuk badan/kaki dan titik terendahnya terhadap tanah (cm)
      let rendah = 1e9; for (const y of [-.27, ukuranSenapan(R).moncong]) rendah = Math.min(rendah, o.sn.localToWorld(new R.THREE.Vector3(0, y / k, 0)).y - (R.lantaiDunia || 0));
      out.senapanMasuk = cm(senapanKena(R, o.sn, keIstirahat(R)).dalam); out.senapanTanah = cm(rendah); }
    return out;
  }

  return { tokoh, rig, sumber, alihkan, pemindah, tanah, pijak, turunkan, telapak, siapkanKlip, terapKlip, siapkanAngkat, siapkanSenjata, kalibrasiTelapak, terapKalibrasi, uraiTelapak, normalTelapak, senjata, jadwal, tabrak, siapkanKepala, ukur, ik, tanganKe, pijakMedan, duduk, pegang, DUDUK, bingkai, bingkaiDada, cekBadan, masukKaki, keIstirahat, SIKAP, SENAPAN, nm };
});
