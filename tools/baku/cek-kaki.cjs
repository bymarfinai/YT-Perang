// Cek kaki glTF lewat fungsi ENGINE (YTChars3D.kakiGLB) di galeri: prosedural vs Blender, close-up samping & 3/4.
//   node tools/baku/cek-kaki.cjs <folder-keluaran> [look] [glb]
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../..'), OUT = process.argv[2] || '.', LOOK = process.argv[3] || 'infantri', GLB = process.argv[4] || path.join(ROOT, 'assets/kaki/kaki-panjang.glb');
const KLIP = [['jongkok', .55], ['joging', .3], ['sprint', .3], ['merangkak', .5], ['tiarap', .6]], AZ = [['samping', 1.5708], ['serong', .75]];
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] }); const p = await b.newPage({ viewport: { width: 400, height: 400 } }); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + ROOT + '/dist/gerak-mocap.html'); await p.waitForTimeout(800); await p.selectOption('#bd', '1'); await p.selectOption('#look', LOOK);
  await p.addScriptTag({ path: ROOT + '/engine/three-gltf.iife.min.js' });
  const res = await p.evaluate(async ({ glb, KLIP, AZ }) => { const T = __T, R = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); R.outputColorSpace = T.SRGBColorSpace; R.setSize(300, 300);
    const bin = Uint8Array.from(atob(glb), c => c.charCodeAt(0)).buffer, g = await new Promise((res, rej) => new T.GLTFLoader().parse(bin, '', res, rej));
    const Lsk = T.SkeletonUtils || (window.THREE && THREE.SkeletonUtils); const C = __galeri.c3(); YTChars3D.kakiGLB(T, C, g, Lsk.clone); const out = [], ukur = [];
    for (const [klip, fr] of KLIP) { __galeri.pick(klip); const d = __galeri.total(), x = d * fr; for (let s = Math.max(0, x - .4); s <= x; s += 1 / 30) __galeri.seek(s);
      for (const mode of [0, 1]) { C.__kaki.nyala(mode); C.root.updateMatrixWorld(true);
        if (mode) { let ymin = 1e9; const v = new T.Vector3(); C.__kaki.kaki.forEach(k => k.r.traverse(o => { if (o.isSkinnedMesh && o.material.side !== T.BackSide) { const pa = o.geometry.attributes.position; for (let i = 0; i < pa.count; i += 3) { o.getVertexPosition(i, v); o.localToWorld(v); ymin = Math.min(ymin, v.y); } } })); ukur.push([klip, +ymin.toFixed(3)]); }
        const v = new T.Vector3(); C.hip.getWorldPosition(v); const bx = new T.Box3().setFromObject(C.root), h = bx.max.y - bx.min.y, yaw0 = new T.Euler().setFromQuaternion(C.hip.getWorldQuaternion(new T.Quaternion()), 'YXZ').y;
        for (const [, az] of AZ) { const cam = new T.PerspectiveCamera(24, 1, .01, 50), dk = Math.max(h, .9) * 1.6, ty = Math.min(v.y, .6) * .8, yaw = yaw0 + az; cam.position.set(v.x + Math.sin(yaw) * dk, ty + .1, v.z + Math.cos(yaw) * dk); cam.lookAt(v.x, ty, v.z); R.render(__S, cam); out.push([klip, mode, az, R.domElement.toDataURL('image/png')]); } } }
    return { out, ukur }; }, { glb: fs.readFileSync(GLB).toString('base64'), KLIP, AZ });
  res.out.forEach(([k, m, az, u]) => fs.writeFileSync(path.join(OUT, `${k}_${m ? 'blender' : 'prosedural'}_${az > 1 ? 'samping' : 'serong'}.png`), Buffer.from(u.split(',')[1], 'base64')));
  console.log('titik terendah kaki Blender (m, tanah=0):', JSON.stringify(res.ukur)); await b.close(); })();
