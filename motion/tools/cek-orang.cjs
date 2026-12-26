#!/usr/bin/env node
/* Hitung orang yang BENAR-BENAR kelihatan per adegan (tidak tertutup, tidak di luar layar), supaya adegan tidak sepi.
   Tiap orang disembunyikan bergantian, lalu dihitung berapa titik gambar yang berubah. Tokoh = benda ber-rig (tentara() dan TOKOH_V2).
   Pakai (dari root repo, sesudah ep-rakit):  NODE_PATH=$(npm root -g) node motion/tools/cek-orang.cjs <EP> [--kerja 4]
   "dekat" = tinggi >= 20% layar, "sedang" 7-20%, "jauh" < 7%. Orang yang nyaris tidak kelihatan tidak dihitung.
   SENDIRI / KOSONG bukan galat: cocokkan dengan kolom "siapa sedang apa" di papan cerita (SERAH-TERIMA §4d no. 15). */
const {chromium} = require('playwright'), path = require('path');
const A = process.argv.slice(2), EP = A[0], i = A.indexOf('--kerja'), KERJA = i < 0 ? 4 : +A[i + 1];
(async () => {
  const b = await chromium.launch({args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--allow-file-access-from-files']}), H = [];
  const kerja = async k => { const p = await b.newPage({viewport: {width: 540, height: 960}}); p.on('pageerror', e => console.log('GALAT', e.message.slice(0, 200)));
    await p.goto('file://' + path.resolve('output/mf', EP, 'index.html') + '?clean=1'); await p.waitForFunction(() => window.MF && window.MF.ready, null, {timeout: 90000});
    const n = await p.evaluate(() => { const w = 270, h = 480; REN.setSize(w, h, false); [[RT, 1], [R2, 2], [B4a, 4], [B4b, 4], [B8a, 8], [B8b, 8], [RSIN, 4], [RRAY, 4], [RTS, 4], [RTSb, 4]].forEach(([t, k]) => t.setSize(w / k | 0, h / k | 0)); matahari.shadow.mapSize.set(512, 512); if (matahari.shadow.map) { matahari.shadow.map.dispose(); matahari.shadow.map = null; }
      const T = new THREE.WebGLRenderTarget(w, h), B0 = new Uint8Array(w * h * 4), B1 = new Uint8Array(w * h * 4);
      window.__orang = t => { SCENE.frame(t); const R = new Map(); S.traverse(o => { if (!o.isSkinnedMesh) return; for (let q = o; q; q = q.parent) if (!q.visible) return; const r = o.skeleton.bones[0]; let a = o.parent; if (!R.has(o.skeleton.uuid)) R.set(o.skeleton.uuid, {m: [], s: o.skeleton}); R.get(o.skeleton.uuid).m.push(o); });
        const au = REN.shadowMap.autoUpdate; REN.shadowMap.autoUpdate = false; const g = B => { REN.setRenderTarget(T); REN.clear(); REN.render(S, cam); REN.readRenderTargetPixels(T, 0, 0, w, h, B); }; g(B0); const out = [], v = new THREE.Vector3();
        R.forEach(o => { let y0 = 9, y1 = -9, luar = true; o.s.bones.forEach(c => { c.getWorldPosition(v).project(cam); if (v.z < 1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.1) luar = false; if (v.z < 1) { y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); } }); if (luar) return;
          o.m.forEach(m => m.layers.disableAll()); g(B1); o.m.forEach(m => m.layers.enable(0)); let n = 0; for (let i = 0; i < B0.length; i += 4) if (Math.abs(B0[i] - B1[i]) + Math.abs(B0[i + 1] - B1[i + 1]) + Math.abs(B0[i + 2] - B1[i + 2]) > 12) n++;
          const tg = (y1 - y0) / 2 * 1.12, layak = Math.max(6, .12 * .3 * (tg * h) ** 2); if (n >= Math.min(layak, 60)) out.push(+tg.toFixed(3)); });
        REN.setRenderTarget(null); REN.shadowMap.autoUpdate = au; return out; };
      return ADEGAN.length; });
    for (let a = k; a < n; a += KERJA) { const [nm, t0, t1] = await p.evaluate(a => [ADEGAN[a][1], ADEGAN[a][0], ADEGAN[a + 1] ? ADEGAN[a + 1][0] : TOTAL], a); let best = [], sum = [];
      for (const u of [.12, .35, .6, .88]) { const r = await p.evaluate(t => __orang(t), t0 + (t1 - t0) * u); sum.push(r.length); if (r.length >= best.length) best = r; } H.push({a, nm, t0, dur: t1 - t0, sum, best}); }
    await p.close(); };
  await Promise.all([...Array(KERJA).keys()].map(kerja)); H.sort((x, y) => x.a - y.a);
  console.log(`${EP}: orang terlihat di 12/35/60/88% tiap adegan`); H.forEach(x => { const m = Math.max(...x.sum), d = x.best.filter(v => v >= .2).length, s = x.best.filter(v => v >= .07 && v < .2).length; console.log(`  ${x.t0.toFixed(1).padStart(5)}  ${x.nm.padEnd(10)} ${x.sum.map(v => String(v).padStart(2)).join(' ')}   terbanyak ${String(m).padStart(2)} (dekat ${d}, sedang ${s}, jauh ${m - d - s})${m === 0 ? '  KOSONG' : m === 1 ? '  SENDIRI' : ''}`); });
  await b.close(); })();
