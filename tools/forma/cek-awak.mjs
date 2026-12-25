// Cek awak: apakah kepala (dan helm) tentara di titik duduk/berdiri menembus atap, tiang, atau alat di benda itu.
// Pakai: node tools/forma/cek-awak.mjs <folder hasil gudang-aset.mjs> [kunci…] [--semua 1]
//   tiap titik: berapa cm bagian kepala yang keluar melewati permukaan terdekat dari tengah kepala (0 = aman), arah tembusnya (atas/samping/depan/belakang).
//   Titik berdiri di palka terbuka ikut diuji dengan palka di sikap diam. Diukur dengan kulit tertutup. Keluar 1 kalau ada yang tembus > 1 cm.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';
const a = process.argv.slice(2), semua = a.includes('--semua'), D = path.resolve(a[0]), pilih = a.slice(1).filter(x => !/^(--|1$)/.test(x));
const STOK = JSON.parse(fs.readFileSync(path.join(D, 'stok.json'), 'utf8')).filter(s => (!pilih.length || pilih.includes(s.kunci)) && ((s.titik.duduk || []).length + (s.titik.berdiri || []).length));
const srv = http.createServer((q, r) => { const p = path.join(D, decodeURIComponent(q.url.split('?')[0]).replace(/^\/$/, '/index.html')); if (!p.startsWith(D) || !fs.existsSync(p)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json' }[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r); }).listen(0, '127.0.0.1');
await new Promise(ok => srv.on('listening', ok));
const { chromium } = createRequire(import.meta.url)('playwright'), b = await chromium.launch(fs.existsSync('/opt/pw-browsers/chromium') ? { executablePath: '/opt/pw-browsers/chromium' } : {}), H = [];
await Promise.all([0, 1].map(async w => {
  const p = await b.newPage({ viewport: { width: 200, height: 300 } }); p.on('pageerror', e => console.log('ERR', e.message)); await p.route(/fonts\./, r => r.abort());
  await p.goto(`http://127.0.0.1:${srv.address().port}/`); await p.waitForFunction(() => window.__siap, null, { timeout: 90000 }); await p.evaluate(() => { window.__diam = 1; });
  for (let i = w; i < STOK.length; i += 2) {
    const k = STOK[i].kunci, r = await p.evaluate(async k => {
      window.__siap = 0; await __buka(k); __tutup(); const { aktor, awak, THREE, V3 } = __isi(), out = []; aktor.updateMatrixWorld(true);
      const T = [], bb = new THREE.Box3(), va = V3(), vb = V3(), vc = V3();   // segitiga dunia dari benda (tanpa awak), disaring per kepala
      aktor.traverse(m => { if (!m.isMesh || !m.visible) return; let o = m; while (o) { if (o === awak || !o.visible) return; o = o.parent; } T.push(m); });
      for (const g of awak.children) {
        const P = []; g.traverse(m => { if (!m.isMesh) return; const q = m.geometry.attributes.position; for (let i = 0; i < q.count; i++) P.push(V3().fromBufferAttribute(q, i).applyMatrix4(m.matrixWorld)); });
        const atas = Math.max(...P.map(v => v.y)), K = P.filter(v => v.y > atas - .36), c = V3(); if (g.rotation.x) continue; K.forEach(v => c.add(v)); c.multiplyScalar(1 / K.length); c.y = atas - .2;
        const kb = new THREE.Box3().setFromPoints(K).expandByScalar(.01), L = [];
        for (const m of T) for (let u = 0; u < (m.isInstancedMesh ? m.count : 1); u++) { if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); const W = new THREE.Matrix4(); if (m.isInstancedMesh) { m.getMatrixAt(u, W); W.premultiply(m.matrixWorld); } else W.copy(m.matrixWorld); if (!bb.copy(m.geometry.boundingBox).applyMatrix4(W).intersectsBox(kb)) continue; const q = m.geometry.attributes.position, ix = m.geometry.index, n = ix ? ix.count : q.count; for (let i = 0; i < n; i += 3) { const f = j => ix ? ix.getX(i + j) : i + j; va.fromBufferAttribute(q, f(0)).applyMatrix4(W); vb.fromBufferAttribute(q, f(1)).applyMatrix4(W); vc.fromBufferAttribute(q, f(2)).applyMatrix4(W); bb.setFromPoints([va, vb, vc]); if (bb.intersectsBox(kb)) L.push([va.clone(), vb.clone(), vc.clone(), m.name]); } }
        let parah = 0, kena = '', arah = ''; const ray = new THREE.Ray(), h = V3(), langkah = Math.max(1, Math.floor(K.length / 500));
        for (let i = 0; i < K.length; i += langkah) { const d = K[i].clone().sub(c), j = d.length(); if (j < .05) continue; ray.set(c, d.divideScalar(j)); for (const [x, y, z, n] of L) { if (!ray.intersectTriangle(x, y, z, false, h)) continue; const t = h.distanceTo(c), s = j - t; if (s > parah) { parah = s; kena = n; arah = Math.abs(d.y) > .7 ? (d.y > 0 ? 'atas' : 'bawah') : Math.abs(d.x) > Math.abs(d.z) ? 'samping' : d.z > 0 ? 'depan' : 'belakang'; } } }
        out.push([g.position.toArray().map(v => +v.toFixed(2)), Math.round(parah * 100), arah, kena, +(atas - g.position.y).toFixed(2)]);
      }
      return out;
    }, k); H.push([k, r]);
  }
}));
await b.close(); srv.close(); H.sort((x, y) => Math.max(0, ...y[1].map(v => v[1])) - Math.max(0, ...x[1].map(v => v[1])));
let n = 0; for (const [k, r] of H) { const j = r.filter(v => v[1] > 1); if (j.length) n++; if (j.length || semua) console.log((j.length ? '✘ ' : '  ') + k + '  ' + (semua ? r : j).map(v => `[${v[0]}] ${v[1]} cm ${v[2]} ${v[3].slice(0, 28)}`).join(' · ')); }
console.log(`${H.length} benda berawak, ${n} dengan kepala menembus; tinggi ujung helm di atas jok ${H[0]?.[1][0]?.[4]} m`); process.exit(n ? 1 : 0);
