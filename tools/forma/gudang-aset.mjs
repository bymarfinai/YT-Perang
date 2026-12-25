// Halaman "Gudang aset perang": semua benda di stok-perang.mjs bisa diputar di browser dengan material asli seri (motion/kit/forma.js).
// Pakai: node tools/forma/gudang-aset.mjs [--orang data-tentara.json] [--foto-saja kunci,kunci] [--out dist/gudang-aset]
//   → folder berisi index.html, paket-*.bin (glb per kelompok), foto.json (potret tiap benda dibuat dari halaman itu sendiri). Benda yang belum ada glb-nya dilewati.
//   --stok alutsista [--kit kit-alut-jet,kit-alut-heli] [--judul 'Alutsista udara']: isi dari stok-alutsista.mjs, bisa dipilih per kit (berkas lanjutan -2, -3 … ikut); ada kolom cari.
//   --tanpa 'regex berkas kit': lewati kit yang masih dikerjakan.
//   --tanpa-foto 1: halaman saja, untuk cek-awak.mjs.
//   --orang, --duduk: tentara beku berdiri dan duduk, pembanding ukuran (tools/tripo/beku-tentara.cjs).
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { gzipSync } from 'node:zlib';
import { createRequire } from 'node:module';
import { STOK as STOK_PERANG } from './stok-perang.mjs';
import { STOK as STOK_ALUT, ASAL, gayaBulat } from './stok-alutsista.mjs';

const ROOT = path.resolve(import.meta.dirname, '../..');
const opsi = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
const ALUT = opsi('stok', 'perang') === 'alutsista', KIT = opsi('kit', null)?.split(','), JUDUL = opsi('judul', 'Gudang aset perang');
const TANPA = opsi('tanpa', null) && new RegExp(opsi('tanpa'));
const STOK = ALUT ? STOK_ALUT.filter(s => (!KIT || KIT.includes(ASAL[s.kunci].replace(/(-\d+)?\.mjs$/, ''))) && !(TANPA && TANPA.test(ASAL[s.kunci]))) : STOK_PERANG;
const OUT = path.resolve(ROOT, opsi('out', 'dist/gudang-aset'));
const ORANG = opsi('orang', null), DUDUK = opsi('duduk', null);
const HANYA = opsi('foto-saja', null)?.split(',');
const ada = STOK.filter(s => fs.existsSync(path.join(ROOT, 'assets/forma', s.kunci + '.glb')));
if (ALUT) for (const s of ada) if (s.titik.duduk) s.titik = { ...s.titik, duduk: s.titik.duduk.map(d => [...d.slice(0, 5), gayaBulat(d[5])]) };
const lewat = STOK.filter(s => !ada.includes(s));
if (opsi('lama')) { const lama = new Set(fs.readFileSync(path.resolve(ROOT, opsi('lama')), 'utf8').split(/\s+/)); for (const s of ada) if (!lama.has(s.kunci)) s.baru = 1; }   // --lama <berkas daftar kunci>: yang tidak ada di situ ditandai baru, bisa disaring
const BARU = ada.filter(s => s.baru).length;
if (lewat.length) console.log('belum ada glb:', lewat.map(s => s.kunci).join(' '));

const CEK = path.join(OUT, ALUT ? '../gudang-cek-alut' : '../gudang-cek');   // potret depan & belakang untuk diperiksa, tidak ikut halaman
for (const d of [OUT, CEK]) fs.mkdirSync(d, { recursive: true });
// glb dipampatkan (gzip) lalu digabung dalam paket ≤ 8 MB per kelompok; tiap benda mencatat [paket, awal, panjang]
const MAKS = 8e6;
function kemas(awalan, daftar, kunciDari, catat) {
  let n = 0, awal = 0, isi = [];
  const tutup = () => { if (isi.length) fs.writeFileSync(path.join(OUT, `${awalan}-${n++}.bin`), Buffer.concat(isi)); awal = 0; isi = []; };
  for (const k of new Set(daftar.map(s => s.kelompok))) {
    for (const s of daftar.filter(s => s.kelompok === k)) {
      const b = gzipSync(fs.readFileSync(path.join(ROOT, 'assets/forma', kunciDari(s) + '.glb')), { level: 9 });
      if (awal && awal + b.length > MAKS) tutup();
      s[catat] = [`${awalan}-${n}.bin`, awal, b.length]; awal += b.length; isi.push(b);
    }
    tutup();
  }
}
for (const q of fs.readdirSync(OUT)) if (/^(paket|isi)-\d+\.bin$/.test(q)) fs.rmSync(path.join(OUT, q));
kemas('paket', ada, s => s.kunci, 'paket');
kemas('isi', ada.filter(s => s.isi), s => s.isi, 'paketIsi');
fs.copyFileSync(path.join(ROOT, 'engine/three.iife.min.js'), path.join(OUT, 'three.js'));
fs.copyFileSync(path.join(ROOT, 'engine/three-gltf.iife.min.js'), path.join(OUT, 'three-gltf.js'));
const kit = fs.readFileSync(path.join(ROOT, 'motion/kit/forma.js'), 'utf8');
fs.writeFileSync(path.join(OUT, 'forma.js'), kit.slice(0, kit.indexOf('/* ============ [kit] HIAS FORMA')) + fs.readFileSync(path.join(ROOT, 'motion/kit/medan.js'), 'utf8'));
if (ORANG) fs.copyFileSync(path.resolve(ROOT, ORANG), path.join(OUT, 'orang.json'));
if (DUDUK) {   // hanya gaya duduk yang dipakai benda di halaman ini
  const d = JSON.parse(fs.readFileSync(path.resolve(ROOT, DUDUK), 'utf8')), pakai = new Set(['kursi', ...ada.flatMap(s => s.titik.duduk || []).map(d => typeof d[5] === 'string' ? d[5] : JSON.stringify(d[5]))]);
  const kurang = [...pakai].filter(k => k && !d.pose[k]); if (kurang.length) console.log('gaya duduk belum dibekukan:', kurang.join(' '));
  for (const k in d.pose) if (!pakai.has(k)) delete d.pose[k]; fs.writeFileSync(path.join(OUT, 'duduk.json'), JSON.stringify(d));
}
fs.writeFileSync(path.join(OUT, 'stok.json'), '[\n' + ada.map(s => JSON.stringify(s)).join(',\n') + '\n]\n');

fs.writeFileSync(path.join(OUT, 'index.html'), `<!DOCTYPE html>
<html lang="id"><head><meta charset="utf-8"><title>${JUDUL}</title>
<meta name="claude:search" content="${JUDUL} untuk seri animasi: ${ada.length} benda 3D (${[...new Set(ada.map(s => s.kelompok))].slice(0, 8).join(', ').toLowerCase()}) yang bisa diputar dan diperbesar, dengan tentara di sampingnya sebagai pembanding ukuran. Klik foto benda untuk membukanya, geser untuk memutar, tekan tombol untuk membuka bagian dalam, masuk ke ruangnya, atau menggerakkan menara, laras, pintu, dan roda.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Saira+Condensed:wght@600;700&family=Saira:wght@400;500;600&display=swap">
<style>
:root{color-scheme:light dark;--bg:light-dark(#d9cfae,#23251b);--ink:light-dark(#23251b,#efe8cf);--kartu:light-dark(#c9bd96,#32352699);--aksen:light-dark(#a3341f,#ff8a5c);--abu:light-dark(#56533f,#b9b496)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 Saira,system-ui,sans-serif;overflow-x:clip}
h1,h2,h3{font-family:'Saira Condensed',Saira,sans-serif;line-height:1.05;margin:0}
#panggung{position:relative;height:min(68vh,680px);background:#b9c4c9}canvas{width:100%;height:100%;display:block;touch-action:none;cursor:grab}canvas:active{cursor:grabbing}
#judul{position:absolute;left:clamp(16px,3vw,40px);top:18px;color:#1d1f16;pointer-events:none}#judul h1{font-size:clamp(30px,5vw,50px)}#judul p{margin:4px 0 0;font-weight:500}
#panggung.ruang #judul{left:0;top:0;padding:10px 18px 12px clamp(16px,3vw,40px);background:#23251b;color:#f3ecd3}#panggung.ruang #judul p{display:none}#panggung.ruang #judul h1{font-size:26px}#panggung.senja #judul,#panggung.senja #muat{color:#fff3dc}#muat{position:absolute;left:0;right:0;bottom:14px;text-align:center;color:#1d1f16;font-weight:500;pointer-events:none}
#alat{display:flex;flex-wrap:wrap;gap:10px;padding:12px clamp(16px,3vw,40px);background:#3b4029;color:#f3ecd3}
button{font:inherit;color:inherit;cursor:pointer}button:focus-visible{outline:3px solid var(--aksen);outline-offset:2px}
#alat button{min-height:44px;padding:8px 16px;border:1.5px solid #f3ecd366;border-radius:6px;background:none}#alat button[aria-pressed=true]{background:#f3ecd3;color:#2b2f1e}#alat button[disabled]{opacity:.4;cursor:default}#alat button[hidden]{display:none}
main{max-width:1320px;margin:auto;padding:28px clamp(16px,3vw,40px) 60px}section{margin-bottom:36px}h2{font-size:30px;margin-bottom:12px}h2 small{font:400 16px Saira,sans-serif;color:var(--abu);margin-left:8px}
.kisi{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
.kisi button{display:flex;flex-direction:column;padding:0;border:0;background:var(--kartu);border-radius:8px;overflow:hidden;text-align:left}.kisi button[aria-pressed=true]{outline:3px solid var(--aksen)}
.kisi img{display:block;width:100%;aspect-ratio:1;object-fit:cover}.kisi span{display:block;padding:7px 10px 9px;font-weight:500;font-size:15px;line-height:1.25}
#cari{display:flex;flex-wrap:wrap;align-items:center;gap:10px;max-width:1320px;margin:auto;padding:22px clamp(16px,3vw,40px) 0}#cari label{font-weight:600}#cari input{font:inherit;font-size:16px;min-height:44px;flex:1 1 220px;max-width:420px;padding:8px 14px;border:1.5px solid var(--abu);border-radius:6px;background:var(--bg);color:var(--ink)}#cari button{font:inherit;min-height:44px;padding:8px 16px;border:1.5px solid var(--abu);border-radius:6px;background:none;color:var(--ink);cursor:pointer}#cari button[aria-pressed=true]{background:var(--ink);color:var(--bg)}#cari button:focus-visible,#cari input:focus-visible{outline:3px solid var(--aksen);outline-offset:2px}#temu{color:var(--abu)}
#loncat{display:flex;flex-wrap:wrap;gap:6px 18px;max-width:1320px;margin:auto;padding:12px clamp(16px,3vw,40px) 0}#loncat a{color:var(--ink);padding:6px 0}.kisi small{display:block;font-weight:400;font-size:13px;color:var(--abu)}section[hidden],.kisi button[hidden]{display:none}section{scroll-margin-top:12px}
@media(max-width:600px){#loncat{flex-wrap:nowrap;overflow-x:auto;white-space:nowrap}#loncat a{flex:none}.kisi{grid-template-columns:repeat(2,minmax(0,1fr))}#panggung{height:56vh}}
</style></head><body>
<div id="panggung"><canvas id="c" aria-label="Model 3D, geser untuk memutar"></canvas><div id="judul"><h1 id="nama">${JUDUL}</h1><p id="ukuran">&nbsp;</p></div><div id="muat" role="status">Memuat…</div></div>
<div id="alat"><button id="dalam" aria-pressed="false">Buka bagian dalam</button><button id="masuk">Masuk ke dalam</button><button id="gerak" aria-pressed="false">Gerakkan bagian</button><button id="orang" aria-pressed="true">Tentara pembanding</button><button id="putar" aria-pressed="false">Putar otomatis</button><button id="senja" aria-pressed="false">Cahaya senja</button><button id="lambung" aria-pressed="false" hidden>Lihat lambung bawah</button></div>${ALUT ? `<div id="cari"><label for="q">Cari benda</label><input id="q" type="search" autocomplete="off" placeholder="mis. Leopard, 1944, drone">${BARU ? `<button id="baru" type="button" aria-pressed="false">Hanya yang baru (${BARU})</button>` : ''}<span id="temu" role="status">${ada.length} benda</span></div><nav id="loncat" aria-label="Kelompok"></nav>` : ''}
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
const S = new THREE.Scene(), langit = new THREE.HemisphereLight('#dfe9f2', '#8a7a62', 1.7), surya = new THREE.DirectionalLight('#fff1d8', 3.2), cam = new THREE.PerspectiveCamera(28, 1, .05, 6000);
S.add(langit, surya, surya.target); surya.castShadow = true; surya.shadow.mapSize.set(2048, 2048); surya.shadow.bias = -.0004; surya.shadow.normalBias = .02;
const tanah = new THREE.Mesh(new THREE.CircleGeometry(4000, 64), new THREE.MeshStandardMaterial({ color: '#9c8f75', roughness: 1 })); tanah.rotation.x = -Math.PI / 2; tanah.position.y = -.004; tanah.receiveShadow = true; S.add(tanah);
let STOK = [], kini = null, aktor = null, rad = 3, pusat = V3(0, 1, 0), az = -.62, el = .3, zum = 1, jalan = false, oto = false, t0 = 0, orang = null, giliran = 0;
const tersimpan = {}; let jauhMin = .5, kecilKini = null, mauOrang = true;   // benda genggam: tentara baru muncul kalau diminta, kamera mundur supaya keduanya terlihat

function cahaya(senja) { S.background = C(senja ? '#c98f6b' : '#b9c4c9'); S.fog = new THREE.Fog(S.background, rad * 16, rad * 70); langit.color.set(senja ? '#9fa3c4' : '#dfe9f2'); langit.groundColor.set(senja ? '#5a4636' : '#8a7a62'); langit.intensity = 1.7;
  surya.color.set(senja ? '#ffb070' : '#fff1d8'); surya.intensity = senja ? 4.2 : 3.2; R.toneMappingExposure = senja ? 1.25 : 1.15; const a = senja ? [2.4, .8, 1.3] : [1.2, 2.6, 1.6]; surya.position.set(pusat.x + rad * a[0], rad * a[1], pusat.z + rad * a[2]); surya.target.position.copy(pusat);
  Object.assign(surya.shadow.camera, { left: -rad * 1.5, right: rad * 1.5, top: rad * 1.5, bottom: -rad * 1.5, near: .1, far: rad * 8 }); surya.shadow.camera.updateProjectionMatrix(); $('panggung').classList.toggle('senja', senja); const laut = kini && kini.draf && $('lambung').getAttribute('aria-pressed') !== 'true'; tanah.position.y = laut ? kini.draf : -.004; tanah.material.color.set(laut ? '#4b7080' : '#9c8f75'); tanah.material.roughness = laut ? .45 : 1; if (orang && kini && kini.draf) orang.position.y = laut ? kini.draf : 0; }

async function bekukan(berkas) { const d = await (await fetch(berkas)).json(); return bentuk(d); }
// duduk.json: satu orang, banyak gaya duduk; posisi titik saja yang berbeda, bahan & tekstur dipakai bersama
async function bekuDuduk(berkas) { const d = await (await fetch(berkas)).json(), H = {}; let ms0 = null; for (const k in d.pose) { const g = bentuk(d.mesh.map((m, i) => ({ ...m, pos: Array.from(new Int16Array(Uint8Array.from(atob(d.pose[k][i]), c => c.charCodeAt(0)).buffer), v => v / 1e4) })), ms0); ms0 = ms0 || g.children.map(x => x.material); H[k] = g; } return H; }
function bentuk(d, siap) { const g = new THREE.Group(); for (const [im, m] of d.entries()) { const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.Float32BufferAttribute(m.pos, 3)); if (m.uv) b.setAttribute('uv', new THREE.Float32BufferAttribute(m.uv, 2)); if (m.col) b.setAttribute('color', new THREE.Float32BufferAttribute(m.col, m.cs)); if (m.idx) b.setIndex(m.idx); m.gr.forEach(x => b.addGroup(x.start, x.count, x.materialIndex)); b.computeVertexNormals();
    const ms = siap ? [].concat(siap[im]) : m.mats.map(q => { const o = new THREE.MeshStandardMaterial({ color: q.w, roughness: q.r, vertexColors: q.vc, transparent: q.tr, alphaTest: q.at, side: q.ds }); if (q.tex) { const im = new Image(), t = new THREE.Texture(im); im.onload = () => { t.needsUpdate = true; }; im.src = q.tex; t.colorSpace = THREE.SRGBColorSpace; t.flipY = q.flip; t.wrapS = t.wrapT = THREE.RepeatWrapping; o.map = t; if (q.em) { o.emissiveMap = t; o.emissive.set('#fff'); o.emissiveIntensity = q.em * .6; } } return o; });
    const x = new THREE.Mesh(b, m.gr.length ? ms : ms[0]); x.castShadow = x.receiveShadow = true; g.add(x); } return g; }
let duduk = null, awakPola = null;
async function muatOrang() { try { const g = await bekukan('orang.json'), bb = new THREE.Box3().setFromObject(g), s = 1.75 / (bb.max.y - bb.min.y); g.children.forEach(x => x.position.set(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -(bb.min.z + bb.max.z) / 2)); g.scale.setScalar(s); orang = new THREE.Group(); orang.add(g); S.add(orang);
    awakPola = g.clone(); awakPola.remove(awakPola.children[awakPola.children.length - 1]); awakPola.children.forEach(x => x.position.set(0, -.011, 0));   // berdiri di dalam: tanpa senapan
    duduk = await bekuDuduk('duduk.json'); for (const k in duduk) { duduk[k].children.forEach(x => x.position.y = -.011 - .42 / s); duduk[k].scale.setScalar(s); } } catch (e) { if (!orang) $('orang').hidden = true; } }

// kotak batas dari titik sebenarnya: pesawat yang parkir miring tidak terukur kebesaran
function kotakPas(a) { const bb = new THREE.Box3(), v = V3(); a.updateMatrixWorld(true); a.traverse(m => { if (!m.isMesh) return; const P = m.geometry.attributes.position, M = new THREE.Matrix4(); if (m.isInstancedMesh) { m.geometry.computeBoundingBox(); const k = new THREE.Box3(); for (let j = 0; j < m.count; j++) { m.getMatrixAt(j, M); bb.union(k.copy(m.geometry.boundingBox).applyMatrix4(M.premultiply(m.matrixWorld))); } return; } for (let i = 0; i < P.count; i++) bb.expandByPoint(v.fromBufferAttribute(P, i).applyMatrix4(m.matrixWorld)); }); return bb; }
const mungil = bb => bb.max.y - bb.min.y < 1.25 && Math.max(bb.max.x - bb.min.x, bb.max.z - bb.min.z) < 1.7;
function taruhOrang(s, bb) { if (!orang) return; orang.visible = $('orang').getAttribute('aria-pressed') === 'true';
  if (s.orang) { const [x, z, y = 1.4, ry = 0] = s.orang, k = new THREE.Raycaster(V3(x, y, z), V3(0, -1, 0)).intersectObject(aktor, true)[0]; orang.position.set(x, k ? k.point.y : 0, z); orang.rotation.y = ry; }
  else if (mungil(bb)) { orang.position.set(bb.min.x - .2, 0, bb.min.z - .45); orang.rotation.y = -.35; }   // benda genggam: orang di belakang, benda memenuhi layar
  else if (bb.max.y < 1.5) { orang.position.set(bb.max.x + .55, 0, Math.max(bb.min.z + .4, (bb.min.z + bb.max.z) / 2 - 1)); orang.rotation.y = -.5; }   // benda rendah: di sisi jauh supaya tidak menutupi
  else { orang.position.set(bb.min.x - .65, 0, Math.min(bb.max.z, (bb.min.z + bb.max.z) / 2 + 1)); orang.rotation.y = -.35; } }

async function ambil([n, awal, pj]) { tersimpan[n] = tersimpan[n] || fetch(n).then(r => { if (!r.ok) throw Error(r.status); return r.arrayBuffer(); }); const b = (await tersimpan[n].catch(e => { delete tersimpan[n]; throw e; })).slice(awal, awal + pj), glb = await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); return new Promise((ok, gagal) => new THREE.GLTFLoader().parse(glb, '', ok, gagal)); }
// bagian dalam: kulit dibuka, awak ditaruh di titik duduk/berdiri; masuk = kamera di dalam ruang
let terbuka = false, dimana = -1, awak = null, lihat = { az: 0, el: 0 };
function pasangAwak(s) { awak = new THREE.Group(); const T = s.titik || {}; for (const [L, pola] of [[T.duduk, duduk], [T.berdiri, awakPola]]) if (L && pola) for (const [x, y, z, ry = 0, , gaya] of L) { if (L === T.duduk && (T.berdiri || []).some(b => Math.hypot(b[0] - x, b[2] - z) < .45 && Math.abs(b[1] - y) < 1.2)) continue; const o = (L === T.duduk ? (duduk[typeof gaya === 'string' ? gaya : gaya ? JSON.stringify(gaya) : 'kursi'] || duduk[JSON.stringify(gaya)] || duduk.kursi) : pola).clone(); o.position.set(x, y, z); o.rotation.y = ry; awak.add(o); } if (awakPola) for (const [x, y, z, ry = 0] of T.rebah || []) { const w = new THREE.Group(), o = awakPola.clone(); o.rotation.x = -Math.PI / 2; o.position.set(0, .22, .87); w.add(o); w.position.set(x, y, z); w.rotation.y = ry; awak.add(w); } aktor.add(awak); awak.visible = false; }
function aturDalam(v) { terbuka = v; langit.intensity = dimana < 0 ? 1.7 : 3.6; $('panggung').classList.toggle('ruang', dimana >= 0); if (!v) dimana = -1; $('dalam').setAttribute('aria-pressed', v); formaBuka(aktor, kini.buka || [], v && dimana < 0); awak.visible = (v || (kini.buka || []).length === 0 && dimana >= 0) && dimana < 0 && $('orang').getAttribute('aria-pressed') === 'true'; $('masuk').textContent = dimana < 0 ? 'Masuk ke dalam' : dimana + 1 < kini.titik.kamera.length ? 'Sudut lain' : 'Keluar'; if (orang) orang.visible = dimana < 0 && $('orang').getAttribute('aria-pressed') === 'true'; }
function masuk(n) { const K = kini.titik.kamera; dimana = n < K.length ? n : -1; if (dimana >= 0) { jalan = false; $('gerak').setAttribute('aria-pressed', false); netral(); const [a, b, c, d, e, f] = K[dimana], v = V3(d - a, e - b, f - c); lihat = { az: Math.atan2(v.x, v.z), el: Math.asin(v.y / v.length()) }; } aturDalam(terbuka); }
async function buka(k) { const s = STOK.find(x => x.kunci === k); if (!s) return; const g = ++giliran; kini = s; $('muat').textContent = 'Memuat ' + s.nama + '…'; document.querySelectorAll('.kisi button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k));
  try { if (!GLB[k]) GLB[k] = await ambil(s.paket); if (s.isi && !GLB[s.isi]) GLB[s.isi] = await ambil(s.paketIsi); } catch (e) { $('muat').textContent = 'Gagal memuat. Coba klik lagi.'; return; }
  if (g !== giliran) return; const a = formaAktor(k, { halus: s.halus, kotor: s.kotor, poros: s.poros, anak: s.anak, isi: s.isi, jalan: true }); await Promise.all(FORMA_ANTRE.splice(0)); if (g !== giliran) return;
  if (aktor) { S.remove(aktor); aktor.traverse(o => o.isMesh && o.geometry.dispose()); } aktor = a; S.add(a); if (s.sikap) { const [q, y, z] = s.sikap, c = Math.cos(q), n = Math.sin(q); a.rotation.x = q; a.position.set(0, y - y * c + z * n, z - y * n - z * c); } a.updateMatrixWorld(true); const huni = (s.titik.duduk || []).length + (s.titik.berdiri || []).length > 0, ada = !!(s.isi || s.buka.length || huni); $('dalam').hidden = !ada; $('dalam').textContent = s.buka.length ? 'Buka bagian dalam' : huni ? 'Isi dengan awak' : 'Buka bagian dalam'; if (!s.buka.length && !huni) $('dalam').hidden = true; $('masuk').hidden = !(s.titik.kamera || []).length;
  const bb = kotakPas(a), u = bb.getSize(V3()); pusat = bb.getCenter(V3()); const kcl = mungil(bb); rad = Math.max(kcl ? .06 : 1.1, u.length() / 2 * (kcl ? 1 + .45 * u.y / u.length() : 1)); jauhMin = kcl ? .12 : .5; kecilKini = kcl && { pusat: pusat.clone(), rad }; $('orang').setAttribute('aria-pressed', kcl ? false : mauOrang); taruhOrang(s, bb); if (!s.orang && !kcl) { bb.expandByPoint(V3(bb.min.x - 1, 1.75, pusat.z)); pusat = bb.getCenter(V3()); rad = Math.max(1.1, bb.getSize(V3()).length() / 2); }
  $('nama').textContent = s.nama; const m = x => x.toFixed(x < 10 ? 1 : 0).replace('.', ','); $('ukuran').textContent = 'Lebar ' + m(u.x) + ' m, panjang ' + m(u.z) + ' m, tinggi ' + m(u.y) + ' m' + (s.acuan ? '. Bentuk mengikuti ' + s.acuan : ''); $('lambung').hidden = !s.draf; $('gerak').disabled = !Object.keys(s.gerak).length; if ($('gerak').disabled) { jalan = false; $('gerak').setAttribute('aria-pressed', false); }
  pasangAwak(s); dimana = -1; aturDalam(terbuka && ada); az = -.62; el = .3; zum = 1; t0 = performance.now(); cahaya($('senja').getAttribute('aria-pressed') === 'true'); $('muat').textContent = ''; window.__siap = k; }

function gerakkan(t) { if (!aktor || !kini) return; const P = aktor.userData.parts, q = .5 - .5 * Math.cos(t * 1.1); for (const [id, v] of Object.entries(kini.gerak)) { if (id === 'roda') { for (const k in P) if (/^[fr][lrc]\\d?$|^w\\d+[lr]?$/.test(k)) { const p = P[k]; if (!p.userData.R) { p.rotation.x = 0; aktor.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(p); p.userData.R = (b.max.y - b.min.y) / 2 || .4; } p.rotation.x = t / p.userData.R; } for (const T of Object.values(aktor.userData.trek || {})) poseTrek(T, t, []); continue; } const p = P[id]; if (!p) continue; if (v[0] === 'lepas') { p.visible = q < .02; continue; } const [s, a, b] = v, n = Math.abs(b) > 7 && s[0] !== 'p' ? t * 14 : a + (b - a) * q; if (s[0] === 'p') { if (p.userData.asal === undefined) p.userData.asal = p.position[s[1]]; p.position[s[1]] = p.userData.asal + n; } else p.rotation[s] = n; } }
function netral() { if (!aktor) return; const P = aktor.userData.parts; for (const [id, v] of Object.entries(kini.gerak)) { const p = P[id]; if (id === 'roda' || !p) continue; if (v[0] === 'lepas') p.visible = true; else if (v[0][0] === 'p') { if (p.userData.asal !== undefined) p.position[v[0][1]] = p.userData.asal; } else p.rotation[v[0]] = 0; } }
function lukis() { const w = cv.clientWidth, h = cv.clientHeight; if (cv.width !== Math.round(w * R.getPixelRatio()) || cv.height !== Math.round(h * R.getPixelRatio())) R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); if (dimana >= 0) { const [x, y, z] = kini.titik.kamera[dimana]; cam.fov = Math.min(80, 62 / Math.min(1, cam.aspect) ** .4); cam.near = .02; cam.updateProjectionMatrix(); cam.position.set(x, y, z).applyMatrix4(aktor.matrixWorld); cam.lookAt(V3(x + Math.sin(lihat.az) * Math.cos(lihat.el), y + Math.sin(lihat.el), z + Math.cos(lihat.az) * Math.cos(lihat.el)).applyMatrix4(aktor.matrixWorld)); R.render(S, cam); return; } cam.fov = 28; cam.near = Math.max(.005, rad / 60); cam.updateProjectionMatrix(); const d = rad * 3.15 / zum * Math.max(1, 1.1 / cam.aspect); cam.position.set(pusat.x + d * Math.sin(az) * Math.cos(el), Math.max(Math.min(.15, rad * .3), pusat.y + d * Math.sin(el)), pusat.z + d * Math.cos(az) * Math.cos(el)); cam.lookAt(pusat); R.render(S, cam); }
let lalu = 0; const putaran = n => { const dt = Math.min(.1, (n - lalu) / 1000); lalu = n; if (oto) az += dt * .4; if (jalan) gerakkan((n - t0) / 1000); if (!window.__diam) lukis(); requestAnimationFrame(putaran); };
window.__buka = buka; window.__dalam = v => { dimana = -1; aturDalam(v); }; window.__masuk = masuk; window.__netral = netral; window.__isi = () => ({ aktor, awak, kini, orang, mungil: jauhMin < .5, V3, THREE });
window.__tutup = () => { formaBuka(aktor, kini.buka || [], false); awak.visible = true; }; window.__kam = ([x, y, z, a, b, c]) => { langit.intensity = 3.6; cam.fov = 50; cam.near = .02; cam.updateProjectionMatrix(); cam.position.set(x, y, z); cam.lookAt(a, b, c); R.render(S, cam); return cv.toDataURL('image/jpeg', .85); }; window.__foto = (a, e, z = 1, t) => { az = a; el = e; zum = z; if (t !== undefined) gerakkan(t); lukis(); return cv.toDataURL('image/jpeg', .85); };

const jari = new Map(); let jarak = 0; cv.onpointerdown = e => { jari.set(e.pointerId, e); cv.setPointerCapture(e.pointerId); }; cv.onpointerup = cv.onpointercancel = e => { jari.delete(e.pointerId); jarak = 0; };
cv.onpointermove = e => { const p = jari.get(e.pointerId); if (!p) return; if (jari.size === 1 && dimana >= 0) { lihat.az += (e.clientX - p.clientX) / 260; lihat.el = Math.max(-1.3, Math.min(1.3, lihat.el + (e.clientY - p.clientY) / 260)); } else if (jari.size === 1) { az -= (e.clientX - p.clientX) / 170; el = Math.max(-.02, Math.min(1.45, el + (e.clientY - p.clientY) / 220)); } jari.set(e.pointerId, e); if (jari.size === 2) { const [a, b] = [...jari.values()], j = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); if (jarak) zum = Math.max(jauhMin, Math.min(7, zum * j / jarak)); jarak = j; } };
cv.addEventListener('wheel', e => { e.preventDefault(); zum = Math.max(jauhMin, Math.min(7, zum * Math.exp(-e.deltaY / 700))); }, { passive: false });
const saklar = (id, f) => $(id).onclick = () => { const v = $(id).getAttribute('aria-pressed') !== 'true'; $(id).setAttribute('aria-pressed', v); f(v); };
saklar('gerak', v => { jalan = v; t0 = performance.now(); if (!v) netral(); }); saklar('orang', v => { if (!kecilKini) mauOrang = v; else { pusat = v ? V3(kecilKini.pusat.x, 1.05, kecilKini.pusat.z - .2) : kecilKini.pusat.clone(); rad = v ? 1.5 : kecilKini.rad; zum = 1; cahaya($('senja').getAttribute('aria-pressed') === 'true'); } aturDalam(terbuka); }); $('dalam').onclick = () => { dimana = -1; aturDalam(!terbuka); }; $('masuk').onclick = () => masuk(dimana + 1); saklar('putar', v => { oto = v; }); saklar('senja', cahaya); saklar('lambung', () => cahaya($('senja').getAttribute('aria-pressed') === 'true'));

(async () => { STOK = await (await fetch('stok.json')).json(); const FOTO = await fetch('foto.json').then(r => r.json()).then(L => Object.fromEntries(L)).catch(() => ({})); const D = $('daftar'); for (const k of [...new Set(STOK.map(s => s.kelompok))]) { const isi = STOK.filter(s => s.kelompok === k), sec = document.createElement('section'), h = document.createElement('h2'), kc = document.createElement('small'), g = document.createElement('div'); h.textContent = k; kc.textContent = isi.length + ' benda'; h.append(kc); g.className = 'kisi';
    for (const s of isi) { const b = document.createElement('button'), im = new Image(), sp = document.createElement('span'); b.dataset.k = s.kunci; if (s.baru) b.dataset.baru = 1; b.setAttribute('aria-pressed', false); im.alt = ''; if (FOTO[s.kunci]) im.src = FOTO[s.kunci]; sp.textContent = s.nama; if (s.acuan) { const kc = document.createElement('small'); kc.textContent = s.acuan; sp.append(kc); } b.dataset.cari = (s.nama + ' ' + (s.acuan || '') + ' ' + (s.tahun || '') + ' ' + s.kelompok).toLowerCase(); im.loading = 'lazy'; b.append(im, sp); b.onclick = () => { buka(s.kunci); scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }; g.append(b); } sec.append(h, g); D.append(sec); if ($('loncat')) { const a = document.createElement('a'); sec.id = 'kel-' + D.children.length; a.href = '#' + sec.id; a.textContent = k; $('loncat').append(a); } }
  if ($('q')) { const saring = () => { const kata = $('q').value.toLowerCase().split(/\\s+/).filter(Boolean), baru = $('baru')?.getAttribute('aria-pressed') === 'true'; let n = 0; for (const sec of D.children) { let ada = 0; for (const b of sec.querySelectorAll('.kisi button')) { b.hidden = (baru && !b.dataset.baru) || !kata.every(w => b.dataset.cari.includes(w)); if (!b.hidden) ada++; } sec.hidden = !ada; n += ada; const h = sec.querySelector('h2 small'); if (h) h.textContent = ada + ' benda'; const a = document.querySelector('#loncat a[href="#' + sec.id + '"]'); if (a) a.hidden = !ada; } $('temu').textContent = n ? n + ' benda' : 'Tidak ada yang cocok'; }; $('q').oninput = saring; if ($('baru')) $('baru').onclick = () => { $('baru').setAttribute('aria-pressed', $('baru').getAttribute('aria-pressed') !== 'true'); saring(); }; }
  cahaya(false); requestAnimationFrame(putaran); await muatOrang(); const awal = window.claude?.hot?.data?.k; await buka(awal || STOK[0].kunci); window.claude?.hot?.snapshot?.(() => ({ k: kini && kini.kunci })); })();
}</script></body></html>
`);

if (opsi('tanpa-foto')) { console.log(OUT, ada.length + ' benda, tanpa potret'); process.exit(0); }
// potret tiap benda dari halaman itu sendiri
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.jpg': 'image/jpeg', '.glb': 'model/gltf-binary' };
const srv = http.createServer((q, r) => { const p = path.join(OUT, decodeURIComponent(q.url.split('?')[0]).replace(/^\/$/, '/index.html')); if (!p.startsWith(OUT) || !fs.existsSync(p)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r); }).listen(0, '127.0.0.1');
await new Promise(ok => srv.on('listening', ok));
const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch(fs.existsSync('/opt/pw-browsers/chromium') ? { executablePath: '/opt/pw-browsers/chromium' } : {});
const mau = ada.filter(s => HANYA ? HANYA.includes(s.kunci) : !fs.existsSync(path.join(CEK, s.kunci + '-a.jpg')) || fs.statSync(path.join(CEK, s.kunci + '-a.jpg')).mtimeMs < Math.max(...[s.kunci, s.isi].filter(Boolean).map(k => fs.statSync(path.join(ROOT, 'assets/forma', k + '.glb')).mtimeMs)));
await Promise.all([0, 1].map(async w => {
  const p = await b.newPage({ viewport: { width: 480, height: 900 } });
  p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => m.type() === 'warning' && /GLB|part/.test(m.text()) && console.log(m.text()));
  await p.route(/fonts\./, r => r.abort()); await p.goto(`http://127.0.0.1:${srv.address().port}/`);
  await p.waitForFunction(() => window.__siap, null, { timeout: 90000 });
  await p.evaluate(() => { window.__diam = 1; document.getElementById('panggung').style.cssText += ';width:480px;height:480px'; });
  for (let i = w; i < mau.length; i += 2) {
    const s = mau[i]; await p.evaluate(k => { window.__siap = 0; return __buka(k); }, s.kunci);
    const f = await p.evaluate(kecil => { const { orang, mungil } = __isi(); if (orang && mungil) orang.visible = false; const L = [__foto(-.62, .3, mungil ? 1.05 : kecil ? 1.3 : 1)]; if (orang) orang.visible = !mungil; if (kecil) { const c = document.createElement('canvas'); c.width = c.height = 260; c.getContext('2d').drawImage(document.getElementById('c'), 0, 0, 260, 260); L[0] = c.toDataURL('image/jpeg', .82); } L.push(__foto(2.5, .4, 1, 2.86)); return L; }, ALUT);   // foto kedua: sisi belakang, bagian gerak di ujung geraknya
    fs.writeFileSync(path.join(CEK, s.kunci + '-a.jpg'), Buffer.from(f[0].split(',')[1], 'base64'));
    fs.writeFileSync(path.join(CEK, s.kunci + '-b.jpg'), Buffer.from(f[1].split(',')[1], 'base64'));
    if (s.isi || s.buka.length || (s.titik.duduk || []).length) { const g = await p.evaluate(n => { __dalam(true); __netral(); const L = [__foto(-.62, .42, 1.15), __foto(-2.4, .5, 1.15)]; for (let i = 0; i < n; i++) { __masuk(i); L.push(__foto(0, 0)); } __dalam(false); return L; }, (s.titik.kamera || []).length); g.forEach((x, i) => fs.writeFileSync(path.join(CEK, s.kunci + '-d' + i + '.jpg'), Buffer.from(x.split(',')[1], 'base64'))); }
  }
}));
await b.close(); srv.close();
fs.writeFileSync(path.join(OUT, 'foto.json'), '[\n' + ada.map(s => JSON.stringify([s.kunci, 'data:image/jpeg;base64,' + fs.readFileSync(path.join(CEK, s.kunci + '-a.jpg')).toString('base64')])).join(',\n') + '\n]\n');
console.log(OUT, ada.length + ' benda, ' + mau.length + ' dipotret');
