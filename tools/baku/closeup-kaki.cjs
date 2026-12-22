// Close-up bot/pergelangan: kaki lama (prosedural) vs kaki glTF, pose & kamera sama. Penjaga tanah engine aktif.
//   node tools/baku/closeup-kaki.cjs <folder> [look] [glb] [glbBanding]   → <folder>/closeup_<pose>.png (baris: samping, serong, depan)
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../..'), OUT = process.argv[2] || '.', LOOK = process.argv[3] || 'infantri';
const GLB = process.argv[4] || path.join(ROOT, 'assets/kaki/kaki-panjang.glb'), GLB2 = process.argv[5];
const POSE = [['berdiri', 'menunggu', .3], ['jongkok', 'jongkok', .55], ['joging', 'joging', .3], ['sprint', 'sprint', .3], ['merangkak', 'merangkak', .5]];
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] }); const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + ROOT + '/dist/gerak-mocap.html'); await p.waitForTimeout(800); await p.selectOption('#bd', '1'); await p.selectOption('#look', LOOK);
  await p.addScriptTag({ path: ROOT + '/engine/three-gltf.iife.min.js' });
  const res = await p.evaluate(async ({ glbs, POSE }) => { const T = __T, R = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); R.outputColorSpace = T.SRGBColorSpace; R.setSize(320, 320);
    const muat = async b64 => { const bin = Uint8Array.from(atob(b64), c => c.charCodeAt(0)).buffer; return new Promise((res, rej) => new T.GLTFLoader().parse(bin, '', res, rej)); };
    const G = []; for (const x of glbs) G.push(await muat(x)); const out = [];
    for (const [nama, klip, fr] of POSE) { if (!__galeri.names.includes(klip)) continue; const baris = [];
      for (let mi = 0; mi <= G.length; mi++) { const C = __galeri.c3(); if (C.__kaki) { C.__kaki.kaki.forEach(k => k.r.removeFromParent()); C.__kaki.nyala(false); delete C.__kaki; if (C.__tanahUlang) C.__tanahUlang(); }
        if (mi) YTChars3D.kakiGLB(T, C, G[mi - 1], T.SkeletonUtils.clone);
        __galeri.pick(klip); const x = __galeri.total() * fr; for (let s = Math.max(0, x - .4); s <= x + 1e-6; s += 1 / 30) __galeri.seek(s); C.root.updateMatrixWorld(true);
        const l = C.legs[0], a = new T.Vector3(); l.ft.getWorldPosition(a); const yaw = new T.Euler().setFromQuaternion(C.hip.getWorldQuaternion(new T.Quaternion()), 'YXZ').y;
        const kol = []; for (const az of [-Math.PI / 2, -.8, .25]) { const cam = new T.PerspectiveCamera(22, 1, .01, 50), d = .95, ty = Math.max(a.y, .05) + .02;
          cam.position.set(a.x + Math.sin(yaw + az) * d, ty + .12, a.z + Math.cos(yaw + az) * d); cam.lookAt(a.x, ty - .01, a.z); R.render(__S, cam); kol.push(R.domElement.toDataURL('image/png')); }
        baris.push(kol); }
      out.push([nama, baris]); }
    return out; }, { glbs: [GLB, GLB2].filter(Boolean).map(f => fs.readFileSync(f).toString('base64')), POSE });
  for (const [nama, baris] of res) baris.forEach((kol, mi) => kol.forEach((u, ki) => fs.writeFileSync(path.join(OUT, `cu_${nama}_${mi}_${ki}.png`), Buffer.from(u.split(',')[1], 'base64'))));
  console.log(res.map(r => r[0]).join(' ')); await b.close(); })();
