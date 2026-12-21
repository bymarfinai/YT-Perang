// Uji retarget BVH CMU utuh ke rangka Opa v3 (nama tulang Mixamo) + kepala Opa dari engine; render frame PNG.
//   node tools/baku/retarget-bvh.cjs assets/tokoh/opa-badan.glb <file.bvh> <frameAwal@30fps> <jumlah> <prefix-png> [azimut]
// BVH mentah CMU tidak disimpan di repo (unduh dari mirror cmu-mocap). Butuh dist/gerak-mocap.html (node tools/cozyclay/galeri-mocap.mjs).
// argumen ke-7 '1' = kamera dekat kaki; LAMA=1 = perilaku lama (arah tulang telapak disamakan, tanpa penapak) untuk perbandingan.
// node retarget.cjs <glb> <bvh> <frameAwal30> <jumlah30> <out-prefix> [az]
const { chromium } = require('playwright'); const fs = require('fs'); const [GLB, BVH, F0, FN, OUT, AZ = '1.5708', DK = ''] = process.argv.slice(2);
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] }); const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => { if (!/GL Driver/.test(m.text())) console.log(m.text()); });
  await p.goto('file:///home/user/YT-Perang/dist/gerak-mocap.html'); await p.waitForTimeout(800); await p.addScriptTag({ path: '/home/user/YT-Perang/engine/three-gltf.iife.min.js' });
  await p.selectOption('#bd', '1'); await p.selectOption('#look', 'host'); await p.waitForTimeout(600);
  const res = await p.evaluate(async ({ glb, bvh, F0, FN, AZ, DEKAT, LAMA }) => { const T = __T, R = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); R.outputColorSpace = T.SRGBColorSpace; R.setPixelRatio(1.5); R.setSize(260, 400);
    // --- BVH ---
    const tok = bvh.split(/\s+/).filter(Boolean); let i = 0; const J = [];
    const parse = par => { const kind = tok[i++]; const name = kind === 'End' ? (tok[i++], par.name + '_end') : tok[i++]; i++; const j = { name, par, off: null, ch: [], kids: [] }; J.push(j); if (par) par.kids.push(j);
      while (tok[i] !== '}') { const t = tok[i++]; if (t === 'OFFSET') j.off = new T.Vector3(+tok[i++], +tok[i++], +tok[i++]); else if (t === 'CHANNELS') { const n = +tok[i++]; for (let k = 0; k < n; k++) j.ch.push(tok[i++]); } else if (t === 'JOINT' || t === 'End') { i--; parse(j); } } i++; return j; };
    i = tok.indexOf('ROOT'); const root = parse(null); i = tok.indexOf('Frames:') + 1; const nF = +tok[i++]; i += 2; const dt = +tok[i++]; const data = []; for (let f = 0; f < nF; f++) { const row = []; for (const j of J) for (const c of j.ch) row.push(+tok[i++]); data.push(row); }
    const AX = { X: new T.Vector3(1, 0, 0), Y: new T.Vector3(0, 1, 0), Z: new T.Vector3(0, 0, 1) };
    const pose = f => { const row = data[f]; let k = 0; const W = {}; const walk = (j, pq, pp) => { let q = new T.Quaternion(), tr = new T.Vector3();
        for (const c of j.ch) { const v = row[k++]; if (c.endsWith('position')) tr.setComponent('XYZ'.indexOf(c[0]), v); else q.multiply(new T.Quaternion().setFromAxisAngle(AX[c[0]], v * Math.PI / 180)); }
        const wq = pq.clone().multiply(q), wp = j.par ? pp.clone().add(j.off.clone().applyQuaternion(pq)) : tr.clone().add(j.off); W[j.name] = { q: wq, p: wp }; for (const c of j.kids) walk(c, wq, wp); };
      walk(root, new T.Quaternion(), new T.Vector3()); return W; };
    const restB = {}; const walkR = (j, pp) => { const wp = j.par ? pp.clone().add(j.off) : j.off.clone(); restB[j.name] = wp; j.kids.forEach(c => walkR(c, wp)); }; walkR(root, new T.Vector3());
    const hadap = restB['LeftToeBase'] && restB['LeftToeBase'].z - restB['LeftFoot'].z < 0 ? Math.PI : 0, Ry = new T.Quaternion().setFromAxisAngle(AX.Y, hadap), Ryi = Ry.clone().invert();
    // --- target ---
    const bin = Uint8Array.from(atob(glb), c => c.charCodeAt(0)).buffer, g = await new Promise((res, rej) => new T.GLTFLoader().parse(bin, '', res, rej));
    const S = new T.Scene(); S.background = new T.Color('#e9dfc9'); const fl = new T.Mesh(new T.PlaneGeometry(40, 40), new T.MeshBasicMaterial({ color: '#d2c3a3' })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    const grid = new T.GridHelper(40, 80, '#b9a986', '#c6b794'); grid.position.y = .002; S.add(grid);
    S.add(new T.HemisphereLight('#fff8ec', '#8a7a62', 1.6)); const dl = new T.DirectionalLight('#ffffff', 1.6); dl.position.set(-2, 4, 3); S.add(dl);
    const grad = new T.DataTexture(new Uint8Array([150, 150, 150, 255, 255, 255, 255, 255]), 2, 1, T.RGBAFormat); grad.needsUpdate = true; grad.minFilter = grad.magFilter = T.NearestFilter;
    const ink = new T.MeshBasicMaterial({ color: '#1a1714', side: T.BackSide }); ink.onBeforeCompile = sh => { sh.vertexShader = sh.vertexShader.replace('#include <skinning_vertex>', '#include <skinning_vertex>\n transformed += normalize(objectNormal) * 2.6;'); };
    const W = { Kulit: '#f6f3ec', Celana: '#283a63', Mantel: '#34497a', Emas: '#e3bf55', Merah: '#c0302f', Syal: '#f7f4ee', Sabuk: '#1f1a1c', Sepatu: '#2a2426', Sol: '#141112' };
    const sk = 1.88 / 840, M = g.scene; M.scale.setScalar(sk); S.add(M); const bones = {};
    M.traverse(o => { if (o.isBone) bones[o.name] = o; if (o.isSkinnedMesh && !o.userData.ink) { if (/^Kepala/.test(o.name)) { o.visible = false; return; } o.material = new T.MeshToonMaterial({ color: new T.Color(W[o.material.name] || '#888'), gradientMap: grad }); o.frustumCulled = false;
      const h = new T.SkinnedMesh(o.geometry, ink); h.userData.ink = 1; h.bind(o.skeleton, o.bindMatrix); h.frustumCulled = false; o.parent.add(h); } });
    M.updateMatrixWorld(true);
    const C0 = __galeri.c3(), H = C0.head; H.parent.remove(H); S.add(H); H.scale.setScalar(sk); H.position.set(0, 0, 0); H.rotation.set(0, 0, 0); H.updateMatrixWorld(true);
    { const bb = new T.Box3().setFromObject(C0.tk || H), c = bb.getCenter(new T.Vector3()); H.position.set(-c.x, 686 * sk - c.y, -c.z); H.updateMatrixWorld(true); bones.Head.attach(H); }
    const MAP = { Hips: 'Hips', Spine: 'Spine', Spine1: 'Spine1', Neck: 'Neck', Head: 'Head' }; for (const s of ['Left', 'Right']) for (const n of ['Shoulder', 'Arm', 'ForeArm', 'Hand', 'UpLeg', 'Leg', 'Foot', 'ToeBase']) MAP[s + n] = s + n;
    const ANAK = { Hips: 'Spine', Spine: 'Spine1', Spine1: 'Neck', Neck: 'Head' }; for (const s of ['Left', 'Right']) Object.assign(ANAK, { [s + 'Shoulder']: s + 'Arm', [s + 'Arm']: s + 'ForeArm', [s + 'ForeArm']: s + 'Hand', [s + 'UpLeg']: s + 'Leg', [s + 'Leg']: s + 'Foot', [s + 'Foot']: s + 'ToeBase' });
    const wp = o => o.getWorldPosition(new T.Vector3()), wq = o => o.getWorldQuaternion(new T.Quaternion());
    const rest = {}; for (const t in MAP) { const bn = bones[t], bj = MAP[t]; if (!bn || !restB[bj]) continue; let qa = new T.Quaternion();
      if (ANAK[t] && bones[ANAK[t]] && restB[ANAK[t]] && (LAMA || !/Foot|ToeBase/.test(t))) {   // telapak: dua pose istirahat sama-sama menapak rata → jangan samakan arah tulang (CMU 14° vs Opa 42° ke bawah)
 const dt = wp(bones[ANAK[t]]).sub(wp(bn)).normalize(), db = restB[ANAK[t]].clone().sub(restB[bj]).applyQuaternion(Ry).normalize(); qa.setFromUnitVectors(dt, db); }
      rest[t] = { qa, qw: wq(bn) }; }
    const hipT = wp(bones.Hips).y, hipB = restB.Hips.y - Math.min(...Object.values(restB).map(v => v.y)), skB = hipT / hipB;
    let y0 = 1e9; for (let f = 0; f < nF; f += 8) { const Wf = pose(f); for (const n in Wf) y0 = Math.min(y0, Wf[n].p.y); }   // lantai klip = titik terendah sepanjang klip
    const urut = Object.keys(MAP).sort((a, b) => { const d = o => { let n = 0; for (let x = bones[o]; x; x = x.parent) n++; return n; }; return d(a) - d(b); });
    const out = []; const step = Math.round(1 / 30 / dt) || 4; let p0 = null;
    for (let k = 0; k < FN; k++) { const f = Math.min(nF - 1, (F0 + k) * step), Wb = pose(f);
      for (const t of urut) { const r = rest[t]; if (!r) continue; const bn = bones[t], qb = Ry.clone().multiply(Wb[MAP[t]].q).multiply(Ryi), qwt = qb.multiply(r.qa).multiply(r.qw);
        const pq = wq(bn.parent); bn.quaternion.copy(pq.invert().multiply(qwt)); bn.updateMatrixWorld(true); }
      const hp = Wb.Hips.p.clone().applyQuaternion(Ry); const pw = new T.Vector3(hp.x * skB * sk / sk, (hp.y - y0) * skB, hp.z * skB); if (!p0) p0 = pw.clone();
      const target = new T.Vector3(pw.x - p0.x, pw.y, pw.z - p0.z); bones.Hips.parent.updateMatrixWorld(true); const loc = bones.Hips.parent.worldToLocal(target.clone()); bones.Hips.position.copy(loc); M.updateMatrixWorld(true);
      // penapak: telapak & jari yang dekat tanah diputar sejajar permukaan (normal tanah; tanah datar → rata), lalu badan diangkat bila ada yang tembus
      if (!LAMA) { const N = window.__normalTanah || new T.Vector3(0, 1, 0), tinggiTanah = () => 0, SOL = 29.6 * sk;
      for (const s of ['Left', 'Right']) for (const t of [s + 'Foot', s + 'ToeBase']) { const bn = bones[t]; if (!bn) continue;
        const q = wq(bn), up = new T.Vector3(0, 1, 0).applyQuaternion(q.clone().multiply(rest[t].qw.clone().invert())), ank = wp(bones[s + 'Foot']), ball = wp(bones[s + 'ToeBase']);
        const h = (t.endsWith('Foot') ? Math.min(ank.y - SOL, ball.y) : ball.y) - tinggiTanah(), w = 1 - Math.min(1, Math.max(0, h / (40 * sk)));
        if (w <= 0) continue; const fix = new T.Quaternion().setFromUnitVectors(up.normalize(), N), qn = new T.Quaternion().slerp(fix, w).multiply(q);
        bn.quaternion.copy(wq(bn.parent).invert().multiply(qn)); bn.updateMatrixWorld(true); }
      M.updateMatrixWorld(true); { let mn = 1e9; const v = new T.Vector3(); M.traverse(o => { if (o.isSkinnedMesh && o.visible && /^Bot/.test(o.name)) { o.skeleton.update(); const pa = o.geometry.attributes.position; for (let i = 0; i < pa.count; i += 2) { o.getVertexPosition(i, v); o.localToWorld(v); mn = Math.min(mn, v.y); } } });
        if (mn < 0) { const hp2 = wp(bones.Hips); hp2.y -= mn; bones.Hips.position.copy(bones.Hips.parent.worldToLocal(hp2)); M.updateMatrixWorld(true); } } }
      const hw = wp(bones.Hips); const cam = new T.PerspectiveCamera(30, 260 / 400, .01, 60), az = +AZ; if (DEKAT) { cam.position.set(hw.x + Math.sin(az) * 2.2, .18, hw.z + Math.cos(az) * 2.2); cam.lookAt(hw.x, .14, hw.z); } else { cam.position.set(hw.x + Math.sin(az) * 5.2, .95, hw.z + Math.cos(az) * 5.2); cam.lookAt(hw.x, .85, hw.z); }
      grid.position.set(Math.round(hw.x * 2) / 2, .002, Math.round(hw.z * 2) / 2); R.render(S, cam); out.push(R.domElement.toDataURL()); }
    return { out, hadap, skB, nF, dt }; }, { glb: fs.readFileSync(GLB).toString('base64'), bvh: fs.readFileSync(BVH, 'utf8'), F0: +F0, FN: +FN, AZ, DEKAT: !!DK, LAMA: !!process.env.LAMA });
  res.out.forEach((u, k) => fs.writeFileSync(`${OUT}_${String(k).padStart(2, '0')}.png`, Buffer.from(u.split(',')[1], 'base64'))); console.log(JSON.stringify({ hadap: res.hadap, skB: res.skB, nF: res.nF, dt: res.dt })); await b.close(); })();
