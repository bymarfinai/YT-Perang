// Cek tekukan rig Opa v3: 7 pose ekstrem (lengan ke atas, siku, jongkok, duduk, puntir, tendang, ngangkang), polos & berpakaian, close-up sendi.
//   node tools/baku/cek-rig.cjs assets/tokoh/opa-badan.glb <folder>
// node rigcek.cjs <glb> <outdir>  → <pose>_<polos|baju>_<az>.png
const { chromium } = require('playwright'); const fs = require('fs'); const [GLB, OUT] = process.argv.slice(2);
const FOKUS = {'lengan-atas':'LeftArm','lengan-depan':'LeftForeArm','jongkok':'LeftLeg','duduk':'LeftUpLeg','puntir':'Spine1','tendang':'LeftUpLeg','ngangkang':'Hips'};
const POSE = {
  'lengan-atas': [['LeftArm', 'z', 2.7], ['RightArm', 'z', -1.6]],
  'lengan-depan': [['LeftArm', 'x', -1.5], ['RightArm', 'x', -1.5], ['LeftForeArm', 'x', -1.9], ['RightForeArm', 'x', -1.9]],
  'jongkok': [['Spine', 'x', .35], ['LeftUpLeg', 'x', -2.0], ['RightUpLeg', 'x', -2.0], ['LeftLeg', 'x', 2.35], ['RightLeg', 'x', 2.35], ['LeftFoot', 'x', -.35], ['RightFoot', 'x', -.35]],
  'duduk': [['LeftUpLeg', 'x', -1.57], ['RightUpLeg', 'x', -1.57], ['LeftLeg', 'x', 1.57], ['RightLeg', 'x', 1.57]],
  'puntir': [['Spine', 'x', .5], ['Spine1', 'y', .7], ['Neck', 'y', .4], ['LeftArm', 'z', .5]],
  'tendang': [['LeftUpLeg', 'x', -1.6], ['RightUpLeg', 'x', .3], ['Spine', 'x', -.2]],
  'ngangkang': [['LeftUpLeg', 'z', .9], ['RightUpLeg', 'z', -.9]] };
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] }); const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file:///home/user/YT-Perang/dist/gerak-mocap.html'); await p.waitForTimeout(500); await p.addScriptTag({ path: '/home/user/YT-Perang/engine/three-gltf.iife.min.js' });
  const res = await p.evaluate(async ({ glb, POSE, FOKUS }) => { const T = __T, R = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); R.outputColorSpace = T.SRGBColorSpace; R.setSize(300, 360);
    const bin = Uint8Array.from(atob(glb), c => c.charCodeAt(0)).buffer, g = await new Promise((r, j) => new T.GLTFLoader().parse(bin, '', r, j)), M = g.scene, sk = 1.88 / 840; M.scale.setScalar(sk);
    const S = new T.Scene(); S.background = new T.Color('#e9dfc9'); S.add(M, new T.HemisphereLight('#fff8ec', '#8a7a62', 1.6)); const dl = new T.DirectionalLight('#fff', 1.6); dl.position.set(-2, 4, 3); S.add(dl);
    const grad = new T.DataTexture(new Uint8Array([150, 150, 150, 255, 255, 255, 255, 255]), 2, 1, T.RGBAFormat); grad.needsUpdate = true; grad.minFilter = grad.magFilter = T.NearestFilter;
    const ink = new T.MeshBasicMaterial({ color: '#1a1714', side: T.BackSide }); ink.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <skinning_vertex>', '#include <skinning_vertex>\n transformed += normalize(objectNormal) * 2.6;'); };
    const W = { Pita0: '#c0302f', Pita1: '#f2efe8', Pita2: '#2f7a4a', Pita3: '#e3bf55', Pita4: '#2c5aa0', Pita5: '#c0302f', Teropong: '#2a2a2e', Kaca: '#6b7b8c', Kulit: '#f6f3ec', Celana: '#283a63', Mantel: '#34497a', Emas: '#e3bf55', Merah: '#c0302f', Syal: '#f7f4ee', Sabuk: '#1f1a1c', Sepatu: '#2a2426', Sol: '#141112' };
    const B = {}, parts = []; M.traverse(o => { if (o.isBone) B[o.name] = o; if (o.isSkinnedMesh && !o.userData.ink) { o.material = new T.MeshToonMaterial({ color: new T.Color(W[o.material.name] || '#888'), gradientMap: grad }); o.frustumCulled = false;
      const h = new T.SkinnedMesh(o.geometry, ink); h.userData.ink = 1; h.bind(o.skeleton, o.bindMatrix); h.frustumCulled = false; o.parent.add(h); parts.push([o, h]); } });
    M.updateMatrixWorld(true); const rest = {}; for (const n in B) rest[n] = B[n].quaternion.clone();
    const urut = Object.keys(B).sort((a, b) => { const d = o => { let n = 0; for (let x = B[o]; x; x = x.parent) n++; return n; }; return d(a) - d(b); });
    const AX = { x: new T.Vector3(1, 0, 0), y: new T.Vector3(0, 1, 0), z: new T.Vector3(0, 0, 1) }, out = [];
    for (const nama in POSE) { for (const n in B) B[n].quaternion.copy(rest[n]); M.updateMatrixWorld(true);
      const map = {}; for (const [bn, ax, a] of POSE[nama]) (map[bn] = map[bn] || []).push([ax, a]);
      for (const bn of urut) if (map[bn]) { const o = B[bn]; for (const [ax, a] of map[bn]) { const qd = new T.Quaternion().setFromAxisAngle(AX[ax], a), qw = o.getWorldQuaternion(new T.Quaternion()), qp = o.parent.getWorldQuaternion(new T.Quaternion()).invert();
        o.quaternion.copy(qp.multiply(qd).multiply(qw)); o.updateMatrixWorld(true); } }
      M.updateMatrixWorld(true); const bx = new T.Box3(); parts.forEach(([o]) => { o.visible = true; }); const c = B[FOKUS[nama]].getWorldPosition(new T.Vector3());
      for (const baju of [0, 1]) { parts.forEach(([o, h]) => { const v = baju || /^Badan/.test(o.name); o.visible = v; h.visible = v; });
        for (const az of [.6, 1.5708]) { const cam = new T.PerspectiveCamera(30, 300 / 360, .01, 50); cam.position.set(c.x + Math.sin(az) * 1.5, c.y + .1, c.z + Math.cos(az) * 1.5); cam.lookAt(c); R.render(S, cam);
          out.push([`${nama}_${baju ? 'baju' : 'polos'}_${az > 1 ? 'samping' : 'serong'}`, R.domElement.toDataURL()]); } } }
    return out; }, { glb: fs.readFileSync(GLB).toString('base64'), POSE, FOKUS });
  res.forEach(([n, u]) => fs.writeFileSync(`${OUT}/${n}.png`, Buffer.from(u.split(',')[1], 'base64'))); console.log(res.length); await b.close(); })();
