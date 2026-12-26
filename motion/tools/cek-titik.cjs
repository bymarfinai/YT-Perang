#!/usr/bin/env node
/* Cek titik rusak (NaN/Inf) yang di layar jadi KOTAK HITAM melebar.
   Kartu grafis berbeda-beda untuk operasi yang tidak ditetapkan GLSL (pow dari angka minus, akar minus, normalisasi nol):
   di mesin render bisa kelihatan baik, di perangkat penonton jadi hitam. Alat ini memaksa semua operasi itu menghasilkan NaN,
   lalu menghitung titik rusak di gambar mentah sebelum efek layar, dan mencatat bahan mana sumbernya.
   Pakai (dari root repo, sesudah ep-rakit):  NODE_PATH=$(npm root -g) node motion/tools/cek-titik.cjs <EP> [--langkah .25] [--kerja 4] [--dari 0 --sampai 99] [--longgar]
   Warna minus besar juga dihitung rusak: angkanya sah, tapi efek layar melebarkannya jadi kotak hitam (047, daun di tepi layar).
   Lulus = 0 temuan. */
const {chromium} = require('playwright'), path = require('path');
const A = process.argv.slice(2), EP = A[0], opsi = (n, d) => { const i = A.indexOf('--' + n); return i < 0 ? d : +A[i + 1]; };
const ketat = !A.includes('--longgar'), KERJA = opsi('kerja', 4), LK = opsi('langkah', .25);
const PASANG = () => {
  const T = ['float', 'vec2', 'vec3', 'vec4'], N = 'uintBitsToFloat(0x7fc00000u)', satu = (n, syarat) => T.map(t => t === 'float' ? `float ${n}(float a){return (${syarat('a')})?${N}:${n.slice(2)}(a);}` : `${t} ${n}(${t} a){return ${t}(${[...'xyzw'].slice(0, +t[3]).map(k => `${n}(a.${k})`).join(',')});}`).join('');
  const FN = `float k_pow(float a,float b){return (a<0.||(a==0.&&b<=0.))?${N}:pow(a,b);}` + [2, 3, 4].map(n => `vec${n} k_pow(vec${n} a,vec${n} b){return vec${n}(${[...'xyzw'].slice(0, n).map(k => `k_pow(a.${k},b.${k})`).join(',')});}`).join('')
    + satu('k_sqrt', a => a + '<0.') + satu('k_log', a => a + '<=0.') + satu('k_log2', a => a + '<=0.') + satu('k_inversesqrt', a => a + '<=0.') + satu('k_acos', a => `abs(${a})>1.`) + satu('k_asin', a => `abs(${a})>1.`)
    + [2, 3, 4].map(n => `vec${n} k_normalize(vec${n} a){return dot(a,a)<=0.?vec${n}(${N}):normalize(a);}`).join('') + '\n';
  const asli = WebGL2RenderingContext.prototype.shaderSource;
  WebGL2RenderingContext.prototype.shaderSource = function (sh, src) {
    if (/#version 300 es/.test(src)) { const i = src.lastIndexOf('precision highp int;'), j = i < 0 ? src.indexOf('\n') + 1 : i + 20; src = src.slice(0, j) + '\n' + FN + src.slice(j).replace(/\b(pow|sqrt|log2|log|inversesqrt|acos|asin|normalize)(\s*\()/g, 'k_$1$2'); }
    return asli.call(this, sh, src); };
};
(async () => {
  const b = await chromium.launch({args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--allow-file-access-from-files']}), T = [];
  const kerja = async k => { const p = await b.newPage({viewport: {width: 540, height: 960}}); p.on('pageerror', e => console.log('GALAT', e.message.slice(0, 200))); p.on('console', m => /THREE.WebGLProgram|ERROR:/.test(m.text()) && console.log('SHADER', m.text().slice(0, 600)));
    if (ketat) await p.addInitScript(PASANG); await p.goto('file://' + path.resolve('output/mf', EP, 'index.html') + '?clean=1'); await p.waitForFunction(() => window.MF && window.MF.ready, null, {timeout: 60000});
    await p.evaluate(() => { const w = 270, h = 480; REN.setSize(w, h, false); [[RT, 1], [R2, 2], [B4a, 4], [B4b, 4], [B8a, 8], [B8b, 8], [RSIN, 4], [RRAY, 4], [RTS, 4], [RTSb, 4]].forEach(([t, k]) => t.setSize(w / k | 0, h / k | 0)); matahari.shadow.mapSize.set(1024, 1024); if (matahari.shadow.map) { matahari.shadow.map.dispose(); matahari.shadow.map = null; }
      window.__hitung = () => { const gl = REN.getContext(), w = RT.width, h = RT.height, B = window.__B = window.__B || new Float32Array(w * h * 4); gl.bindFramebuffer(gl.FRAMEBUFFER, REN.properties.get(RT).__webglFramebuffer); gl.readPixels(0, 0, w, h, gl.RGBA, gl.FLOAT, B); let n = 0, q = null; for (let i = 0; i < B.length; i += 4) if (!(isFinite(B[i]) && isFinite(B[i + 1]) && isFinite(B[i + 2]) && Math.min(B[i], B[i + 1], B[i + 2]) > -.5)) { n++; q = q || [Math.round((i / 4 % w) / w * 1080), Math.round((1 - (i / 4 / w | 0) / h) * 1920)]; } return [n, q]; };
      window.__cari = t => { SCENE.frame(t); const g = () => { REN.setRenderTarget(RT); REN.render(S, cam); return __hitung()[0]; }, M = []; S.traverse(o => { if ((o.isMesh || o.isPoints || o.isLine) && o.layers.test(cam.layers)) M.push(o); }); const n0 = g(), hasil = [];
        const sisa = M.slice(); for (let r = 0; r < 4 && hasil.length < 4; r++) { let L = sisa.slice(); if (!g()) break; const uji = Q => { sisa.forEach(o => o.layers.disableAll()); Q.forEach(o => o.layers.enable(0)); const n = g(); sisa.forEach(o => o.layers.enable(0)); return n; }; while (L.length > 1) { const a = L.slice(0, L.length >> 1); L = uji(a) ? a : L.slice(L.length >> 1); } if (!uji(L)) break; const o = L[0]; let nm = [], x = o; while (x && nm.length < 5) { if (x.name) nm.push(x.name); x = x.parent; } hasil.push((nm.join(' < ') || '(tanpa nama)') + ' · ' + o.material.type + ' · ' + String(o.material.fragmentShader || '').slice(0, 60).replace(/\s+/g, ' ')); o.layers.disableAll(); sisa.splice(sisa.indexOf(o), 1); } M.forEach(o => o.layers.enable(0)); return hasil; }; });
    const dur = await p.evaluate(() => SCENE.dur), a = opsi('dari', .02), z = Math.min(dur - .02, opsi('sampai', 1e9)); let c = 0; const lihat = new Set();
    for (let i = k; a + i * LK <= z; i += KERJA) { const t = +(a + i * LK).toFixed(2), [n, q, nm] = await p.evaluate(t => { SCENE.frame(t); const r = __hitung(); return [...r, ADEGAN[adegan(t)][1]]; }, t); c++; if (n) { let s = null; if (!lihat.has(nm)) { lihat.add(nm); s = await p.evaluate(t => __cari(t), t); } T.push({t, nm, n, q, s}); } }
    await p.close(); return c; };
  const n = (await Promise.all([...Array(KERJA).keys()].map(kerja))).reduce((a, b) => a + b, 0); T.sort((a, b) => a.t - b.t);
  console.log(`${EP}: ${n} frame dicek (${ketat ? 'ketat' : 'longgar'}), ${T.length} frame bertitik rusak`); T.forEach(x => console.log(`  ${x.t.toFixed(2).padStart(6)}  ${x.nm.padEnd(9)} ${String(x.n).padStart(6)} titik, mis. ${x.q}` + (x.s ? '\n          sumber: ' + x.s.join('\n                  ') : '')));
  await b.close(); process.exitCode = T.length ? 1 : 0; })();
