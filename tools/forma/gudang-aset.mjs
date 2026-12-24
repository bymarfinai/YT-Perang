// Halaman "Gudang aset perang": semua benda di stok-perang.mjs bisa diputar di browser dengan material asli seri (motion/kit/forma.js).
// Pakai: node tools/forma/gudang-aset.mjs [--orang data-tentara.json] [--foto-saja kunci,kunci] [--out dist/gudang-aset]
//   → folder berisi index.html, paket-*.bin (glb per kelompok), foto.json (potret tiap benda dibuat dari halaman itu sendiri). Benda yang belum ada glb-nya dilewati.
//   --orang: tentara beku pembanding ukuran (tools/tripo/beku-tentara.cjs).
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';
import { STOK } from './stok-perang.mjs';

const ROOT = path.resolve(import.meta.dirname, '../..');
const opsi = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
const OUT = path.resolve(ROOT, opsi('out', 'dist/gudang-aset'));
const ORANG = opsi('orang', null);
const HANYA = opsi('foto-saja', null)?.split(',');
const ada = STOK.filter(s => fs.existsSync(path.join(ROOT, 'assets/forma', s.kunci + '.glb')));
const lewat = STOK.filter(s => !ada.includes(s));
if (lewat.length) console.log('belum ada glb:', lewat.map(s => s.kunci).join(' '));

const CEK = path.join(OUT, '../gudang-cek');   // potret depan & belakang untuk diperiksa, tidak ikut halaman
for (const d of [OUT, CEK]) fs.mkdirSync(d, { recursive: true });
// glb digabung satu paket per kelompok; tiap benda mencatat [paket, awal, panjang]
[...new Set(ada.map(s => s.kelompok))].forEach((k, n) => { let awal = 0; const isi = ada.filter(s => s.kelompok === k).map(s => { const b = fs.readFileSync(path.join(ROOT, 'assets/forma', s.kunci + '.glb')); s.paket = ['paket-' + n + '.bin', awal, b.length]; awal += b.length; return b; }); fs.writeFileSync(path.join(OUT, 'paket-' + n + '.bin'), Buffer.concat(isi)); });
fs.copyFileSync(path.join(ROOT, 'engine/three.iife.min.js'), path.join(OUT, 'three.js'));
fs.copyFileSync(path.join(ROOT, 'engine/three-gltf.iife.min.js'), path.join(OUT, 'three-gltf.js'));
const kit = fs.readFileSync(path.join(ROOT, 'motion/kit/forma.js'), 'utf8');
fs.writeFileSync(path.join(OUT, 'forma.js'), kit.slice(0, kit.indexOf('/* ============ [kit] HIAS FORMA')));
if (ORANG) fs.copyFileSync(path.resolve(ROOT, ORANG), path.join(OUT, 'orang.json'));
fs.writeFileSync(path.join(OUT, 'stok.json'), '[\n' + ada.map(s => JSON.stringify(s)).join(',\n') + '\n]\n');

fs.writeFileSync(path.join(OUT, 'index.html'), `<!DOCTYPE html>
<html lang="id"><head><meta charset="utf-8"><title>Gudang aset perang</title>
<meta name="claude:search" content="Gudang aset perang seri animasi: ${ada.length} benda 3D (tank, meriam, parit, kamp, reruntuhan, benteng) yang bisa diputar dan diperbesar, dengan tentara di sampingnya sebagai pembanding ukuran. Klik foto benda untuk membukanya, geser untuk memutar, tekan tombol untuk menggerakkan menara, laras, pintu, dan roda.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Saira+Condensed:wght@600;700&family=Saira:wght@400;500;600&display=swap">
<style>
:root{color-scheme:light dark;--bg:light-dark(#d9cfae,#23251b);--ink:light-dark(#23251b,#efe8cf);--kartu:light-dark(#c9bd96,#32352699);--aksen:light-dark(#a3341f,#ff8a5c);--abu:light-dark(#56533f,#b9b496)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 Saira,system-ui,sans-serif;overflow-x:clip}
h1,h2,h3{font-family:'Saira Condensed',Saira,sans-serif;line-height:1.05;margin:0}
#panggung{position:relative;height:min(68vh,680px);background:#b9c4c9}canvas{width:100%;height:100%;display:block;touch-action:none;cursor:grab}canvas:active{cursor:grabbing}
#judul{position:absolute;left:clamp(16px,3vw,40px);top:18px;color:#1d1f16;pointer-events:none}#judul h1{font-size:clamp(30px,5vw,50px)}#judul p{margin:4px 0 0;font-weight:500}
#panggung.senja #judul,#panggung.senja #muat{color:#fff3dc}#muat{position:absolute;left:0;right:0;bottom:14px;text-align:center;color:#1d1f16;font-weight:500;pointer-events:none}
#alat{display:flex;flex-wrap:wrap;gap:10px;padding:12px clamp(16px,3vw,40px);background:#3b4029;color:#f3ecd3}
button{font:inherit;color:inherit;cursor:pointer}button:focus-visible{outline:3px solid var(--aksen);outline-offset:2px}
#alat button{min-height:44px;padding:8px 16px;border:1.5px solid #f3ecd366;border-radius:6px;background:none}#alat button[aria-pressed=true]{background:#f3ecd3;color:#2b2f1e}#alat button[disabled]{opacity:.4;cursor:default}
main{max-width:1320px;margin:auto;padding:28px clamp(16px,3vw,40px) 60px}section{margin-bottom:36px}h2{font-size:30px;margin-bottom:12px}h2 small{font:400 16px Saira,sans-serif;color:var(--abu);margin-left:8px}
.kisi{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
.kisi button{display:flex;flex-direction:column;padding:0;border:0;background:var(--kartu);border-radius:8px;overflow:hidden;text-align:left}.kisi button[aria-pressed=true]{outline:3px solid var(--aksen)}
.kisi img{display:block;width:100%;aspect-ratio:1;object-fit:cover}.kisi span{display:block;padding:7px 10px 9px;font-weight:500;font-size:15px;line-height:1.25}
@media(max-width:600px){.kisi{grid-template-columns:repeat(2,minmax(0,1fr))}#panggung{height:56vh}}
</style></head><body>
<div id="panggung"><canvas id="c" aria-label="Model 3D, geser untuk memutar"></canvas><div id="judul"><h1 id="nama">Gudang aset perang</h1><p id="ukuran">&nbsp;</p></div><div id="muat" role="status">Memuat…</div></div>
<div id="alat"><button id="gerak" aria-pressed="false">Gerakkan bagian</button><button id="orang" aria-pressed="true">Tentara pembanding</button><button id="putar" aria-pressed="false">Putar otomatis</button><button id="senja" aria-pressed="false">Cahaya senja</button></div>
<main id="daftar"></main>
<script src="three.js"></script><script src="three-gltf.js"></script>
<script>
var _L = window.GLTFLoader || THREE.GLTFLoader || (window.THREE_GLTF && THREE_GLTF.GLTFLoader);
if (!THREE.GLTFLoader) THREE = Object.assign({}, THREE, { GLTFLoader: _L });
var V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), DEG = Math.PI / 180, C = h => new THREE.Color(h);
var rng = s => { let a = s * 7919 + 13; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
var kanvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
var tekstur = c => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
</script><script src="forma.js"></script>
<script>{
const $ = i => document.getElementById(i), cv = $('c');
const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true });
R.setPixelRatio(Math.min(2, devicePixelRatio)); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.toneMapping = THREE.ACESFilmicToneMapping;
const S = new THREE.Scene(), langit = new THREE.HemisphereLight('#dfe9f2', '#8a7a62', 1.7), surya = new THREE.DirectionalLight('#fff1d8', 3.2), cam = new THREE.PerspectiveCamera(28, 1, .05, 900);
S.add(langit, surya, surya.target); surya.castShadow = true; surya.shadow.mapSize.set(2048, 2048); surya.shadow.bias = -.0004; surya.shadow.normalBias = .02;
const tanah = new THREE.Mesh(new THREE.CircleGeometry(400, 64), new THREE.MeshStandardMaterial({ color: '#9c8f75', roughness: 1 })); tanah.rotation.x = -Math.PI / 2; tanah.position.y = -.004; tanah.receiveShadow = true; S.add(tanah);
let STOK = [], kini = null, aktor = null, rad = 3, pusat = V3(0, 1, 0), az = -.62, el = .3, zum = 1, jalan = false, oto = false, t0 = 0, orang = null, giliran = 0;
const tersimpan = {};

function cahaya(senja) { S.background = C(senja ? '#c98f6b' : '#b9c4c9'); S.fog = new THREE.Fog(S.background, rad * 16, rad * 70); langit.color.set(senja ? '#9fa3c4' : '#dfe9f2'); langit.groundColor.set(senja ? '#5a4636' : '#8a7a62'); langit.intensity = 1.7;
  surya.color.set(senja ? '#ffb070' : '#fff1d8'); surya.intensity = senja ? 4.2 : 3.2; R.toneMappingExposure = senja ? 1.25 : 1.15; const a = senja ? [2.4, .8, 1.3] : [1.2, 2.6, 1.6]; surya.position.set(pusat.x + rad * a[0], rad * a[1], pusat.z + rad * a[2]); surya.target.position.copy(pusat);
  Object.assign(surya.shadow.camera, { left: -rad * 1.5, right: rad * 1.5, top: rad * 1.5, bottom: -rad * 1.5, near: .1, far: rad * 8 }); surya.shadow.camera.updateProjectionMatrix(); $('panggung').classList.toggle('senja', senja); }

async function muatOrang() { try { const d = await (await fetch('orang.json')).json(), g = new THREE.Group(); for (const m of d) { const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.Float32BufferAttribute(m.pos, 3)); if (m.uv) b.setAttribute('uv', new THREE.Float32BufferAttribute(m.uv, 2)); if (m.col) b.setAttribute('color', new THREE.Float32BufferAttribute(m.col, m.cs)); if (m.idx) b.setIndex(m.idx); m.gr.forEach(x => b.addGroup(x.start, x.count, x.materialIndex)); b.computeVertexNormals();
    const ms = m.mats.map(q => { const o = new THREE.MeshStandardMaterial({ color: q.w, roughness: q.r, vertexColors: q.vc, transparent: q.tr, alphaTest: q.at, side: q.ds }); if (q.tex) { const im = new Image(), t = new THREE.Texture(im); im.onload = () => { t.needsUpdate = true; }; im.src = q.tex; t.colorSpace = THREE.SRGBColorSpace; t.flipY = q.flip; t.wrapS = t.wrapT = THREE.RepeatWrapping; o.map = t; if (q.em) { o.emissiveMap = t; o.emissive.set('#fff'); o.emissiveIntensity = q.em * .6; } } return o; });
    const x = new THREE.Mesh(b, m.gr.length ? ms : ms[0]); x.castShadow = x.receiveShadow = true; g.add(x); }
  const bb = new THREE.Box3().setFromObject(g), s = 1.75 / (bb.max.y - bb.min.y); g.children.forEach(x => x.position.set(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -(bb.min.z + bb.max.z) / 2)); g.scale.setScalar(s); orang = new THREE.Group(); orang.add(g); S.add(orang); } catch (e) { $('orang').hidden = true; } }

function taruhOrang(s, bb) { if (!orang) return; orang.visible = $('orang').getAttribute('aria-pressed') === 'true';
  if (s.orang) { const [x, z, y = 1.4, ry = 0] = s.orang, k = new THREE.Raycaster(V3(x, y, z), V3(0, -1, 0)).intersectObject(aktor, true)[0]; orang.position.set(x, k ? k.point.y : 0, z); orang.rotation.y = ry; }
  else { orang.position.set(bb.min.x - .65, 0, Math.min(bb.max.z, (bb.min.z + bb.max.z) / 2 + 1)); orang.rotation.y = -.35; } }

async function buka(k) { const s = STOK.find(x => x.kunci === k); if (!s) return; const g = ++giliran; kini = s; $('muat').textContent = 'Memuat ' + s.nama + '…'; document.querySelectorAll('.kisi button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k));
  try { if (!GLB[k]) { const [n, awal, pj] = s.paket; tersimpan[n] = tersimpan[n] || fetch(n).then(r => { if (!r.ok) throw Error(r.status); return r.arrayBuffer(); }); const b = (await tersimpan[n].catch(e => { delete tersimpan[n]; throw e; })).slice(awal, awal + pj); GLB[k] = await new Promise((ok, gagal) => new THREE.GLTFLoader().parse(b, '', ok, gagal)); } } catch (e) { $('muat').textContent = 'Gagal memuat. Coba klik lagi.'; return; }
  if (g !== giliran) return; const a = formaAktor(k, { halus: s.halus, kotor: s.kotor, poros: s.poros, anak: s.anak }); await Promise.all(FORMA_ANTRE.splice(0)); if (g !== giliran) return;
  if (aktor) { S.remove(aktor); aktor.traverse(o => o.isMesh && o.geometry.dispose()); } aktor = a; S.add(a); a.updateMatrixWorld(true);
  const bb = new THREE.Box3().setFromObject(a), u = bb.getSize(V3()); pusat = bb.getCenter(V3()); rad = Math.max(1.1, u.length() / 2); taruhOrang(s, bb); if (!s.orang) { bb.expandByPoint(V3(bb.min.x - 1, 1.75, pusat.z)); pusat = bb.getCenter(V3()); rad = Math.max(1.1, bb.getSize(V3()).length() / 2); }
  $('nama').textContent = s.nama; const m = x => x.toFixed(x < 10 ? 1 : 0).replace('.', ','); $('ukuran').textContent = 'Lebar ' + m(u.x) + ' m, panjang ' + m(u.z) + ' m, tinggi ' + m(u.y) + ' m'; $('gerak').disabled = !Object.keys(s.gerak).length; if ($('gerak').disabled) { jalan = false; $('gerak').setAttribute('aria-pressed', false); }
  az = -.62; el = .3; zum = 1; t0 = performance.now(); cahaya($('senja').getAttribute('aria-pressed') === 'true'); $('muat').textContent = ''; window.__siap = k; }

function gerakkan(t) { if (!aktor || !kini) return; const P = aktor.userData.parts, q = .5 - .5 * Math.cos(t * 1.1); for (const [id, v] of Object.entries(kini.gerak)) { if (id === 'roda') { for (const k in P) if (/^[fr][lrc]\\d?$|^w\\d+[lr]?$/.test(k)) P[k].rotation.x = t * 2.4; continue; } const p = P[id]; if (!p) continue; if (v[0] === 'lepas') { p.visible = q < .02; continue; } const [s, a, b] = v, n = Math.abs(b) > 7 ? t * 14 : a + (b - a) * q; if (s[0] === 'p') { if (p.userData.asal === undefined) p.userData.asal = p.position[s[1]]; p.position[s[1]] = p.userData.asal + n; } else p.rotation[s] = n; } }
function lukis() { const w = cv.clientWidth, h = cv.clientHeight; if (cv.width !== Math.round(w * R.getPixelRatio()) || cv.height !== Math.round(h * R.getPixelRatio())) R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); const d = rad * 3.15 / zum * Math.max(1, 1.1 / cam.aspect); cam.position.set(pusat.x + d * Math.sin(az) * Math.cos(el), Math.max(.15, pusat.y + d * Math.sin(el)), pusat.z + d * Math.cos(az) * Math.cos(el)); cam.lookAt(pusat); R.render(S, cam); }
let lalu = 0; const putaran = n => { const dt = Math.min(.1, (n - lalu) / 1000); lalu = n; if (oto) az += dt * .4; if (jalan) gerakkan((n - t0) / 1000); if (!window.__diam) lukis(); requestAnimationFrame(putaran); };
window.__buka = buka; window.__foto = (a, e, z = 1, t) => { az = a; el = e; zum = z; if (t !== undefined) gerakkan(t); lukis(); return cv.toDataURL('image/jpeg', .85); };

const jari = new Map(); let jarak = 0; cv.onpointerdown = e => { jari.set(e.pointerId, e); cv.setPointerCapture(e.pointerId); }; cv.onpointerup = cv.onpointercancel = e => { jari.delete(e.pointerId); jarak = 0; };
cv.onpointermove = e => { const p = jari.get(e.pointerId); if (!p) return; if (jari.size === 1) { az -= (e.clientX - p.clientX) / 170; el = Math.max(-.02, Math.min(1.45, el + (e.clientY - p.clientY) / 220)); } jari.set(e.pointerId, e); if (jari.size === 2) { const [a, b] = [...jari.values()], j = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); if (jarak) zum = Math.max(.5, Math.min(7, zum * j / jarak)); jarak = j; } };
cv.addEventListener('wheel', e => { e.preventDefault(); zum = Math.max(.5, Math.min(7, zum * Math.exp(-e.deltaY / 700))); }, { passive: false });
const saklar = (id, f) => $(id).onclick = () => { const v = $(id).getAttribute('aria-pressed') !== 'true'; $(id).setAttribute('aria-pressed', v); f(v); };
saklar('gerak', v => { jalan = v; t0 = performance.now(); if (!v) gerakkan(0); }); saklar('orang', v => { if (orang) orang.visible = v; }); saklar('putar', v => { oto = v; }); saklar('senja', cahaya);

(async () => { STOK = await (await fetch('stok.json')).json(); const FOTO = await fetch('foto.json').then(r => r.json()).then(L => Object.fromEntries(L)).catch(() => ({})); const D = $('daftar'); for (const k of [...new Set(STOK.map(s => s.kelompok))]) { const isi = STOK.filter(s => s.kelompok === k), sec = document.createElement('section'), h = document.createElement('h2'), kc = document.createElement('small'), g = document.createElement('div'); h.textContent = k; kc.textContent = isi.length + ' benda'; h.append(kc); g.className = 'kisi';
    for (const s of isi) { const b = document.createElement('button'), im = new Image(), sp = document.createElement('span'); b.dataset.k = s.kunci; b.setAttribute('aria-pressed', false); im.alt = ''; if (FOTO[s.kunci]) im.src = FOTO[s.kunci]; sp.textContent = s.nama; b.append(im, sp); b.onclick = () => { buka(s.kunci); scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }; g.append(b); } sec.append(h, g); D.append(sec); }
  cahaya(false); requestAnimationFrame(putaran); await muatOrang(); const awal = window.claude?.hot?.data?.k; await buka(awal || STOK[0].kunci); window.claude?.hot?.snapshot?.(() => ({ k: kini && kini.kunci })); })();
}</script></body></html>
`);

// potret tiap benda dari halaman itu sendiri
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.jpg': 'image/jpeg', '.glb': 'model/gltf-binary' };
const srv = http.createServer((q, r) => { const p = path.join(OUT, decodeURIComponent(q.url.split('?')[0]).replace(/^\/$/, '/index.html')); if (!p.startsWith(OUT) || !fs.existsSync(p)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r); }).listen(0, '127.0.0.1');
await new Promise(ok => srv.on('listening', ok));
const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch(fs.existsSync('/opt/pw-browsers/chromium') ? { executablePath: '/opt/pw-browsers/chromium' } : {});
const mau = ada.filter(s => HANYA ? HANYA.includes(s.kunci) : !fs.existsSync(path.join(CEK, s.kunci + '-a.jpg')) || fs.statSync(path.join(CEK, s.kunci + '-a.jpg')).mtimeMs < fs.statSync(path.join(ROOT, 'assets/forma', s.kunci + '.glb')).mtimeMs);
await Promise.all([0, 1].map(async w => {
  const p = await b.newPage({ viewport: { width: 480, height: 900 } });
  p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => m.type() === 'warning' && /GLB|part/.test(m.text()) && console.log(m.text()));
  await p.route(/fonts\./, r => r.abort()); await p.goto(`http://127.0.0.1:${srv.address().port}/`);
  await p.waitForFunction(() => window.__siap, null, { timeout: 90000 });
  await p.evaluate(() => { window.__diam = 1; document.getElementById('panggung').style.cssText += ';width:480px;height:480px'; });
  for (let i = w; i < mau.length; i += 2) {
    const s = mau[i]; await p.evaluate(k => { window.__siap = 0; return __buka(k); }, s.kunci);
    const f = await p.evaluate(() => [__foto(-.62, .3), __foto(2.5, .4, 1, 2.86)]);   // foto kedua: sisi belakang, bagian gerak di ujung geraknya
    fs.writeFileSync(path.join(CEK, s.kunci + '-a.jpg'), Buffer.from(f[0].split(',')[1], 'base64'));
    fs.writeFileSync(path.join(CEK, s.kunci + '-b.jpg'), Buffer.from(f[1].split(',')[1], 'base64'));
  }
}));
await b.close(); srv.close();
fs.writeFileSync(path.join(OUT, 'foto.json'), '[\n' + ada.map(s => JSON.stringify([s.kunci, 'data:image/jpeg;base64,' + fs.readFileSync(path.join(CEK, s.kunci + '-a.jpg')).toString('base64')])).join(',\n') + '\n]\n');
console.log(OUT, ada.length + ' benda, ' + mau.length + ' dipotret');
