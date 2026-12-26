#!/usr/bin/env node
/* Cek halaman pratinjau hasil bangun-pub.py seperti dibuka penonton (layar HP): tidak ada galat, tombol putar jalan,
   tidak ada program shader baru di tengah video (itu yang bikin macet), dan video tidak putus sesudah kata terakhir (jeda 3–5 dtk).
   Pakai:  NODE_PATH=$(npm root -g) node motion/tools/cek-pub.cjs <folder pub berisi index.html> */
const {chromium} = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
(async () => { const D = path.resolve(process.argv[2]), MIME = {'.html': 'text/html', '.js': 'text/javascript', '.mp3': 'audio/mpeg'};
  const s = http.createServer((q, r) => { const f = path.join(D, path.normalize(decodeURIComponent(q.url.split('?')[0])).replace(/^\/$/, '/index.html')); if (!f.startsWith(D) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, {'content-type': MIME[path.extname(f)] || 'application/octet-stream'}); fs.createReadStream(f).pipe(r); }); await new Promise(r => s.listen(0, '127.0.0.1', r));
  const b = await chromium.launch({args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required']}), p = await b.newPage({viewport: {width: 390, height: 800}}), E = [];
  p.on('pageerror', e => E.push(e.message.slice(0, 200))); p.on('console', m => m.type() === 'error' && !/favicon|404/.test(m.text()) && E.push(m.text().slice(0, 300)));
  await p.goto(`http://127.0.0.1:${s.address().port}/`); await p.waitForSelector('#tapPutar', {timeout: 60000}); await p.waitForFunction(() => !document.getElementById('tapPutar').disabled, null, {timeout: 240000});
  const [n0, n1] = await p.evaluate(() => { const n = () => REN.info.programs.length, a = n(); for (let t = .5; t < SCENE.dur; t += 2.3) SCENE.frame(t); const g = REN.getContext(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4)); return [a, n()]; }); // readPixels: habiskan antrean gambar uji dulu, supaya klik tidak menunggu di mesin tanpa GPU
  await p.click('#tapPutar', {timeout: 90000}); // tunggu sampai jamnya benar-benar maju (maks. 60 dtk): mesin tanpa GPU lambat, bukan berarti tombolnya rusak
  const jam = () => p.evaluate(() => document.getElementById('mfTime').textContent), maju = w => parseFloat(w.replace(/^0:/, '')) > .5; let w = await jam(); for (const T = Date.now(); !maju(w) && Date.now() - T < 60000;) { await p.waitForTimeout(500); w = await jam(); } const jalan = maju(w);
  const jeda = await p.evaluate(() => { const K = window.KATA || []; return K.length ? SCENE.dur - K[K.length - 1].t1 : null; }), akhir = jeda === null || (jeda >= 2.95 && jeda <= 5.05);
  const ok = !E.length && n1 === n0 && jalan && akhir; console.log(`${ok ? 'LULUS' : 'GAGAL'}: program shader ${n0}, baru saat main ${n1 - n0} (harus 0), putar ${jalan ? 'jalan' : 'TIDAK jalan'} (${w}), jeda sesudah kata terakhir ${jeda === null ? 'tanpa VO' : jeda.toFixed(1) + ' dtk' + (akhir ? '' : ' (harus 3–5)')}, galat ${E.length ? E.join(' | ') : 'tidak ada'}`);
  await b.close(); s.close(); process.exitCode = ok ? 0 : 1; })();
