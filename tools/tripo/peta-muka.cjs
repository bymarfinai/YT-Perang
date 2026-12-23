#!/usr/bin/env node
/* Peta permukaan muka tokoh ber-rig: tinggi kulit (z, cm, pose istirahat) pada kisi x,y dilihat dari depan, tanpa helm/topi yang menutupinya,
   plus warna kulit. Dipakai engine/muka-tripo.js untuk menempelkan muka. Dibuat sekali per tokoh.
     node tools/tripo/peta-muka.cjs <tokoh.glb> <keluaran.json> [y bawah] [y atas] [setengah lebar]   (cm, tokoh 175 cm) */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), ROOT = path.resolve(__dirname, '../..');
const LUNCUR = require('fs').existsSync('/opt/pw-browsers/chromium') ? { executablePath: '/opt/pw-browsers/chromium' } : {};   // Chromium bawaan sesi cloud
const [, , GLB, OUT, Y0 = 126, Y1 = 153, LX = 16] = process.argv, rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
(async () => {
  const b = await chromium.launch(LUNCUR), p = await b.newPage(); p.on('pageerror', e => { console.error(e.message); process.exit(1); });
  await p.setContent('<body></body>'); for (const f of ['engine/three.iife.min.js', 'engine/three-gltf.iife.min.js', 'engine/gerak-lapis.js']) await p.addScriptTag({ content: rd(f) });
  const o = await p.evaluate(async ({ d, Y0, Y1, LX }) => {
    const T = THREE, g = await new Promise((r, j) => new T.GLTFLoader().parse(Uint8Array.from(atob(d), c => c.charCodeAt(0)).buffer, '', r, j)), M = YTGerakLapis.tokoh(T, g.scene), R = YTGerakLapis.rig(T, M), c = R.k * 100, sm = R.sm;
    const im = sm.material.map.image, W = 1024, cv = document.createElement('canvas'); cv.width = cv.height = W; const x2 = cv.getContext('2d'); x2.drawImage(im, 0, 0, W, W); const px = x2.getImageData(0, 0, W, W).data;
    // buang segitiga di luar kotak muka supaya cepat
    const ge = sm.geometry, ix = ge.index, uv = ge.attributes.uv, n = ge.attributes.position.count, P = [], v = new T.Vector3(); sm.skeleton.update();
    for (let i = 0; i < n; i++) { sm.getVertexPosition(i, v); v.applyMatrix4(sm.matrixWorld).multiplyScalar(c); P.push([v.x, v.y, v.z, uv.getX(i), uv.getY(i)]); }
    const NX = 41, NY = 34, dx = 2 * LX / (NX - 1), dy = (Y1 - Y0) / (NY - 1), z = Array(NX * NY).fill(null), w = [0, 0, 0, 0];
    for (let f = 0; f < ix.count; f += 3) { const [a, b, e] = [0, 1, 2].map(k => P[ix.getX(f + k)]); if (Math.max(a[2], b[2], e[2]) < 0) continue;
      const D = (b[1] - e[1]) * (a[0] - e[0]) + (e[0] - b[0]) * (a[1] - e[1]); if (Math.abs(D) < 1e-9) continue;
      const i0 = Math.max(0, Math.ceil((Math.min(a[0], b[0], e[0]) + LX) / dx)), i1 = Math.min(NX - 1, Math.floor((Math.max(a[0], b[0], e[0]) + LX) / dx)), j0 = Math.max(0, Math.ceil((Math.min(a[1], b[1], e[1]) - Y0) / dy)), j1 = Math.min(NY - 1, Math.floor((Math.max(a[1], b[1], e[1]) - Y0) / dy));
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const X = -LX + i * dx, Y = Y0 + j * dy, s = ((b[1] - e[1]) * (X - e[0]) + (e[0] - b[0]) * (Y - e[1])) / D, t = ((e[1] - a[1]) * (X - e[0]) + (a[0] - e[0]) * (Y - e[1])) / D, u = 1 - s - t; if (s < -1e-6 || t < -1e-6 || u < -1e-6) continue;
        const Z = s * a[2] + t * b[2] + u * e[2], U = s * a[3] + t * b[3] + u * e[3], Vv = s * a[4] + t * b[4] + u * e[4], q = (Math.min(W - 1, Math.max(0, Math.floor(Vv * W))) * W + Math.min(W - 1, Math.max(0, Math.floor(U * W)))) * 4, [r, h, l] = [px[q], px[q + 1], px[q + 2]];
        if (r < 120 || Math.max(r, h, l) - Math.min(r, h, l) > 45 || Z < 2) continue;   // kulit: terang & hampir netral
        const k = j * NX + i; if (z[k] === null || Z > z[k]) z[k] = +Z.toFixed(2); w[0] += r; w[1] += h; w[2] += l; w[3]++; } }
    const kep = R.rest.Head.pw.clone().multiplyScalar(c).toArray().map(x => +x.toFixed(2)); return { nx: NX, ny: NY, lx: LX, y0: Y0, y1: Y1, kulit: w.slice(0, 3).map(x => Math.round(x / w[3])), kepala: kep, z };
  }, { d: fs.readFileSync(GLB).toString('base64'), Y0: +Y0, Y1: +Y1, LX: +LX });
  fs.writeFileSync(OUT, JSON.stringify({ _: 'Peta muka ' + path.basename(GLB) + ' (tools/tripo/peta-muka.cjs)', ...o })); await b.close();
  console.log(OUT, 'kulit', o.kulit, 'titik', o.z.filter(x => x !== null).length, '/', o.z.length); for (let j = o.ny - 1; j >= 0; j -= 3) console.log((o.y0 + j * (o.y1 - o.y0) / (o.ny - 1)).toFixed(0).padStart(4), o.z.slice(j * o.nx, (j + 1) * o.nx).filter((_, i) => i % 4 === 0).map(x => x === null ? '  .  ' : x.toFixed(1).padStart(5)).join(''));
})();
