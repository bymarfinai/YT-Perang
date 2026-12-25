// Halaman contoh "bongkar": aset alutsista yang punya resep isi (tools/forma/isi/resep/*.json) bisa diurai, dibelah samping, dan dipasang lagi di browser.
// Pakai: node tools/forma/isi/buat.mjs && node tools/forma/bongkar-contoh.mjs [--pilihan contoh|tank|roda|rudal|pesawat|heli|kapal|semua] [--kunci a,b] [--out dist/bongkar] [--tanpa-foto 1]
//   pilihan: contoh = 5 contoh pertama (bawaan), tank = 12 tank paling beragam (PILIHAN di isi/daftar-tank.mjs), roda = 12 kendaraan beroda, meriam gerak, dan kereta (PILIHAN_RODA di isi/daftar-roda.mjs), rudal = 12 peluncur, radar, meriam antiudara, gerbong, dan bunker (PILIHAN_RUDAL di isi/daftar-rudal.mjs), pesawat = 12 jet, pesawat baling-baling, pesawat besar, dan drone (PILIHAN_PESAWAT di isi/daftar-pesawat.mjs), heli = 4 helikopter (PILIHAN_HELI di isi/daftar-heli.mjs), kapal = 8 kapal dan kapal selam (PILIHAN_KAPAL di isi/daftar-kapal.mjs), semua = semuanya. --kunci menerima aset mana pun yang sudah punya resep.
//   → folder berisi index.html + berkas pendukung (tanpa CDN) dan foto.json; potret pemeriksaan t = 0/.35/.7/1 dan belah ada di dist/bongkar-cek/, bersama laporan tumpang tindih saat terurai.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { gzipSync } from 'node:zlib';
import { createRequire } from 'node:module';
import { DAFTAR, semuaBaris } from './isi/daftar.mjs';
import { PILIHAN } from './isi/daftar-tank.mjs';
import { PILIHAN_RODA } from './isi/daftar-roda.mjs';
import { PILIHAN_RUDAL } from './isi/daftar-rudal.mjs';
import { PILIHAN_PESAWAT } from './isi/daftar-pesawat.mjs';
import { PILIHAN_HELI } from './isi/daftar-heli.mjs';
import { PILIHAN_KAPAL } from './isi/daftar-kapal.mjs';
const bicara = [console.log, console.warn]; console.log = console.warn = () => {}; const { STOK } = await import('./stok-alutsista.mjs'); [console.log, console.warn] = bicara;

const ROOT = path.resolve(import.meta.dirname, '../..'), opsi = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
const OUT = path.resolve(ROOT, opsi('out', 'dist/bongkar')), CEK = OUT + '-cek', RESEP = path.join(import.meta.dirname, 'isi/resep'), HANYA = opsi('kunci', null)?.split(','), PIL = opsi('pilihan', 'contoh');
const BARIS = semuaBaris(STOK), daftar = HANYA ? HANYA.filter(k => BARIS.some(d => d[0] === k)) : { contoh: DAFTAR.map(d => d[0]), tank: PILIHAN, roda: PILIHAN_RODA, rudal: PILIHAN_RUDAL, pesawat: PILIHAN_PESAWAT, heli: PILIHAN_HELI, kapal: PILIHAN_KAPAL, semua: [...DAFTAR.map(d => d[0]), ...PILIHAN, ...PILIHAN_RODA, ...PILIHAN_RUDAL, ...PILIHAN_PESAWAT, ...PILIHAN_HELI, ...PILIHAN_KAPAL] }[PIL], JENIS = { isiTank: 'Tank', isiPanser: 'Panser', isiJet: 'Pesawat jet', isiHeli: 'Helikopter', isiSelam: 'Kapal selam' };
for (const d of [OUT, CEK]) fs.mkdirSync(d, { recursive: true });
const glb = k => path.join(ROOT, 'assets/forma', k + '.glb'), pampat = (k, ke) => { const b = gzipSync(fs.readFileSync(glb(k)), { level: 9 }); fs.writeFileSync(path.join(OUT, ke), b); return b.length; };
const contoh = daftar.map(k => { const s = STOK.find(q => q.kunci === k), resep = JSON.parse(fs.readFileSync(path.join(RESEP, k + '.json'))); return { kunci: k, nama: s.nama, jenis: JENIS[BARIS.find(d => d[0] === k)[1].name] || s.kelompok, acuan: s.acuan, halus: s.halus, kotor: s.kotor, resep }; });
// pustaka komponen dipakai bersama: satu berkas untuk semua contoh
const pakai = [...new Set(contoh.flatMap(c => c.resep.isi.map(q => 'isi-' + q.k)))].sort(), potong = []; let awal = 0; const letak = {}; for (const k of pakai) { const b = gzipSync(fs.readFileSync(glb(k)), { level: 9 }); letak[k] = [awal, b.length]; awal += b.length; potong.push(b); } fs.writeFileSync(path.join(OUT, 'isi.bin'), Buffer.concat(potong));
for (const f of fs.readdirSync(OUT)) if (/^aset-.*\.bin$/.test(f)) fs.rmSync(path.join(OUT, f)); for (const c of contoh) pampat(c.kunci, `aset-${c.kunci}.bin`);
fs.writeFileSync(path.join(OUT, 'contoh.json'), JSON.stringify({ contoh, letak, kamus: JSON.parse(fs.readFileSync(path.join(RESEP, 'nama.json'))) }));
fs.copyFileSync(path.join(ROOT, 'engine/three.iife.min.js'), path.join(OUT, 'three.js')); fs.copyFileSync(path.join(ROOT, 'engine/three-gltf.iife.min.js'), path.join(OUT, 'three-gltf.js'));
const kit = fs.readFileSync(path.join(ROOT, 'motion/kit/forma.js'), 'utf8'); fs.writeFileSync(path.join(OUT, 'forma.js'), kit.slice(0, kit.indexOf('/* ============ [kit] HIAS FORMA')) + fs.readFileSync(path.join(ROOT, 'motion/kit/bongkar.js'), 'utf8'));

fs.writeFileSync(path.join(OUT, 'index.html'), `<!DOCTYPE html>
<html lang="id"><head><meta charset="utf-8"><title>Bongkar alutsista</title>
<link rel="icon" href="data:,"><meta name="viewport" content="width=device-width,initial-scale=1">
<style>
:root{color-scheme:light dark;--bg:light-dark(#d9cfae,#23251b);--ink:light-dark(#23251b,#efe8cf);--kartu:light-dark(#c9bd96,#32352699);--aksen:light-dark(#a3341f,#ff8a5c);--abu:light-dark(#56533f,#b9b496)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 Saira,system-ui,sans-serif;overflow-x:clip}
h1,h2{font-family:'Saira Condensed',Saira,'Arial Narrow',system-ui,sans-serif;line-height:1.05;margin:0}
#panggung{position:relative;height:min(70vh,720px);background:#b9c4c9;overflow:hidden}canvas{width:100%;height:100%;display:block;touch-action:none;cursor:grab}canvas:active{cursor:grabbing}
#judul{position:absolute;left:clamp(16px,3vw,40px);top:16px;right:16px;color:#1d1f16;pointer-events:none}#judul h1{font-size:clamp(26px,4.4vw,46px)}#judul p{margin:4px 0 0;font-weight:500}
#muat{position:absolute;inset:auto 0 45%;text-align:center;color:#1d1f16;font-weight:600;pointer-events:none}
#kartu{position:absolute;left:clamp(12px,3vw,40px);bottom:14px;max-width:min(360px,calc(100% - 24px));padding:10px 14px 11px;border-radius:8px;background:#23251bf2;color:#f3ecd3;pointer-events:none}#kartu[hidden]{display:none}#kartu b{display:block;font-size:18px;line-height:1.25}#kartu span{font-size:15px;line-height:1.4}
#label{position:absolute;inset:0;pointer-events:none;overflow:hidden}#label i{position:absolute;left:0;top:0;font:600 13px/1.2 Saira,system-ui,sans-serif;white-space:nowrap;padding:3px 7px;border-radius:4px;background:#f3ecd3ee;color:#23251b}#label i[hidden]{display:none}
#alat{background:#3b4029;color:#f3ecd3;padding:12px clamp(16px,3vw,40px) 14px}#geser{display:grid;grid-template-columns:auto 1fr 3.2em;align-items:center;gap:14px;max-width:900px;font-weight:600}#geser output{text-align:right;font-variant-numeric:tabular-nums}
input[type=range]{width:100%;height:44px;margin:0;background:none;accent-color:#e9a13b;cursor:pointer}
#tombol{display:flex;flex-wrap:wrap;gap:10px;margin-top:8px}button{font:inherit;color:inherit;cursor:pointer}button:focus-visible,input:focus-visible{outline:3px solid #ffb35c;outline-offset:2px}
#tombol button{min-height:44px;padding:8px 16px;border:1.5px solid #f3ecd366;border-radius:6px;background:none}#tombol button[aria-pressed=true]{background:#f3ecd3;color:#2b2f1e}
#pesan{margin:10px 0 0;min-height:1.5em;font-size:15px;color:#ddd5b5}
main{max-width:1320px;margin:auto;padding:26px clamp(16px,3vw,40px) 60px}section{margin-bottom:34px}h2{font-size:28px;margin-bottom:12px}
.kisi{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px}.kisi button{display:flex;flex-direction:column;padding:0;border:0;background:var(--kartu);border-radius:8px;overflow:hidden;text-align:left}.kisi button[aria-pressed=true]{outline:3px solid var(--aksen)}
.kisi img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;background:#b9ab8c}.kisi span{display:block;padding:8px 11px 10px;font-weight:600;line-height:1.25}.kisi small{display:block;font-weight:400;font-size:14px;color:var(--abu);margin-top:2px}
#bagian{display:flex;flex-wrap:wrap;gap:8px}#bagian button{min-height:44px;padding:6px 14px;border:1.5px solid var(--abu);border-radius:6px;background:none}#bagian button[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}
@media(max-width:600px){#panggung{height:56vh;min-height:340px}.kisi{grid-template-columns:repeat(2,minmax(0,1fr))}#tombol button{flex:1 1 44%;padding:8px 10px}#label i{font-size:12px;padding:2px 5px}#geser{gap:10px}}
</style></head><body>
<div id="panggung"><canvas id="c" aria-label="Model 3D. Geser untuk memutar, cubit untuk memperbesar, sentuh bagian untuk melihat namanya"></canvas><div id="label" aria-hidden="true"></div><div id="judul"><h1 id="nama">Bongkar alutsista</h1><p id="acuan">&nbsp;</p></div><div id="muat" role="status">Memuat…</div><div id="kartu" role="status" hidden><b></b><span></span></div></div>
<div id="alat"><div id="geser"><label for="t">Bongkar</label><input id="t" type="range" min="0" max="1000" value="0" step="1"><output id="persen" for="t">0%</output></div>
<div id="tombol"><button id="putar" aria-pressed="false">Putar bongkar-pasang</button><button id="belah" aria-pressed="false">Belah samping</button><button id="namai" aria-pressed="false">Tampilkan nama</button><button id="ulang">Kembalikan kamera</button></div><p id="pesan" role="status"></p></div>
<main><section><h2>Pilih benda</h2><div class="kisi" id="daftar"></div></section><section><h2>Bagian yang bisa dilihat</h2><div id="bagian"></div></section></main>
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
const $ = i => document.getElementById(i), cv = $('c'), pelan = matchMedia('(prefers-reduced-motion:reduce)').matches;
const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true }); R.setPixelRatio(Math.min(2, devicePixelRatio)); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.15;
const S = new THREE.Scene(), langit = new THREE.HemisphereLight('#dfe9f2', '#a89a80', 2.1), surya = new THREE.DirectionalLight('#fff1d8', 3), cam = new THREE.PerspectiveCamera(28, 1, .05, 6000); S.background = C('#b9c4c9'); S.add(langit, surya, surya.target);
surya.castShadow = true; surya.shadow.mapSize.set(2048, 2048); surya.shadow.bias = -.0004; surya.shadow.normalBias = .03;
const tanah = new THREE.Mesh(new THREE.CircleGeometry(4000, 64), new THREE.MeshStandardMaterial({ color: '#9c8f75', roughness: 1 })); tanah.rotation.x = -Math.PI / 2; tanah.position.y = -.004; tanah.receiveShadow = true; S.add(tanah);
let D, BK = null, kini = null, giliran = 0, t = 0, k = 0, kTuju = 0, main = false, mulai = 0, az = -.62, el = .28, zum = 1, geserX = 0, geserY = 0, kotor = true, pilih = null, sedot = 0; const AKTOR = new Map(), LAY = V3();
const jepit = (x, a, b) => Math.min(b, Math.max(a, x)), licin = x => { x = jepit(x, 0, 1); return x * x * (3 - 2 * x); };

const urai = async b => new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(), baca = async b => { const g = await urai(b); return new Promise((ok, gagal) => new THREE.GLTFLoader().parse(g, '', ok, gagal)); };
const ambil = async u => { const r = await fetch(u); if (!r.ok) throw Error(u + ' ' + r.status); return r.arrayBuffer(); }; let isiBin = null;
async function muat(c) { isiBin = isiBin || ambil('isi.bin'); const [b, a] = await Promise.all([isiBin.catch(e => { isiBin = null; throw e; }), GLB[c.kunci] ? null : ambil('aset-' + c.kunci + '.bin')]); if (a) GLB[c.kunci] = await baca(a); for (const q of bongkarPerlu(c.resep)) if (!GLB[q]) { const [o, n] = D.letak[q]; GLB[q] = await baca(b.slice(o, o + n)); } }

function bidik() { const w = cv.clientWidth, h = cv.clientHeight, pr = R.getPixelRatio(); if (cv.width !== Math.round(w * pr) || cv.height !== Math.round(h * pr)) R.setSize(w, h, false); cam.aspect = w / h; const bb = BK.kotak(t, k), p = bb.getCenter(V3()), rad = bb.getSize(V3()).length() / 2, e = jepit(el + .34 * licin((t - .55) / .45), -.02, 1.5);
  surya.position.set(p.x - rad, rad * 2.6, p.z + rad * 1.5); surya.target.position.copy(p); Object.assign(surya.shadow.camera, { left: -rad * 1.25, right: rad * 1.25, top: rad * 1.25, bottom: -rad * 1.25, near: .02, far: rad * 8 }); surya.shadow.camera.updateProjectionMatrix();
  const ar = V3(Math.sin(az) * Math.cos(e), Math.sin(e), Math.cos(az) * Math.cos(e)); cam.position.copy(p).add(ar); cam.lookAt(p); cam.updateMatrixWorld(true); const kn = V3().setFromMatrixColumn(cam.matrixWorld, 0), at = V3().setFromMatrixColumn(cam.matrixWorld, 1), kv = Math.tan(14 * DEG) * (cam.aspect < 1.2 ? .74 : .84), kh = Math.tan(14 * DEG) * cam.aspect * .94, M = [-1e9, -1e9, -1e9, -1e9];
  // jarak dan geseran kamera paling dekat yang memuat semua bagian (dari sudut kotak tiap bagian, bukan kotak besar, supaya pas)
  const B = new THREE.Box3(), q = V3(); for (const i of BK.item) { B.copy(BK.kotak(t, k, x => x === i)); for (let n = 0; n < 8; n++) { q.set(n & 1 ? B.max.x : B.min.x, n & 2 ? B.max.y : B.min.y, n & 4 ? B.max.z : B.min.z).sub(p); const a = q.dot(ar), x = q.dot(kn) / kh, y = q.dot(at) / kv; [x, -x, y, -y].forEach((v, m) => { M[m] = Math.max(M[m], v + a); }); } } let d = Math.max((M[0] + M[1]) / 2, (M[2] + M[3]) / 2); const ox = (M[0] - M[1]) / 2 * kh, oy = (M[2] - M[3]) / 2 * kv;
  d /= zum; const T = p.clone().addScaledVector(kn, ox + geserX * rad).addScaledVector(at, oy + geserY * rad + d * kv * .07); cam.near = Math.max(.02, d / 200, (d - rad * 1.3) * .6); cam.far = d * 12 + 400; cam.position.copy(T).addScaledVector(ar, d); cam.position.y = Math.max(.08, cam.position.y); cam.lookAt(T); cam.updateProjectionMatrix(); cam.updateMatrixWorld(true); }
// separuh kiri yang sudah bergeser disembunyikan kalau justru menghalangi pandangan ke potongannya
function gambar() { if (!BK) return; BK.kiri(Math.sin(az) > -.3); BK.pose(t, k); bidik(); R.render(S, cam); namai(); }

const kolam = []; function namai() { const nyala = $('namai').getAttribute('aria-pressed') === 'true' && BK, w = cv.clientWidth, h = cv.clientHeight, L = [], batas = Math.max(78, $('judul').offsetTop + $('judul').offsetHeight + 4); let n = 0;
  if (nyala && t > .3) { const ada = new Set(), U = BK.item.filter(i => !i.u.ikut).map(i => { const b = BK.kotak(t, k, q => q === i), c = b.getCenter(LAY.clone()), s = b.getSize(V3()); c.y = b.max.y; return { i, c, u: s.length() }; }).sort((a, b) => (b.i.komponen - a.i.komponen) || b.u - a.u);
    for (const { i, c } of U) { if (ada.has(i.nama)) continue; c.project(cam); if (Math.abs(c.x) > .97 || Math.abs(c.y) > .95) continue; const l = i.nama.length * (w < 600 ? 6.4 : 7.2) + 16, x = jepit((c.x * .5 + .5) * w - l / 2, 4, w - l - 4), y = (.5 - c.y * .5) * h - 24; if (y < batas || L.some(q => x < q[0] + q[2] + 4 && x + l + 4 > q[0] && Math.abs(y - q[1]) < 24)) continue; L.push([x, y, l]); ada.add(i.nama); const e = kolam[n] || (kolam[n] = $('label').appendChild(document.createElement('i'))); n++; e.hidden = false; e.textContent = i.nama; e.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)'; } }
  for (; n < kolam.length; n++) kolam[n].hidden = true; }

const tulisT = () => { $('t').value = Math.round(t * 1000); $('persen').textContent = Math.round(t * 100) + '%'; };
function pesan() { $('pesan').textContent = kTuju ? 'Dilihat dari kiri, belahan yang menutupi disembunyikan. Putar ke sisi kanan untuk melihat kedua belahan.' : main ? '' : t > .02 ? 'Sentuh satu bagian untuk melihat namanya.' : 'Geser "Bongkar" untuk mengurai, geser gambar untuk memutar.'; }
function tunjuk(q) { pilih = q ? q.id : null; BK && BK.sorot(pilih); $('kartu').hidden = !q; if (q) { $('kartu').firstChild.textContent = q.nama; $('kartu').lastChild.textContent = q.info || ''; } for (const b of $('bagian').children) b.setAttribute('aria-pressed', !!q && b.dataset.n === q.nama); kotor = true; }
function belah(v) { if (v) { hentikan(); if (t > 0) { t = 0; tulisT(); } if (Math.sin(az) > -.3) { az = -.95; } geserX = geserY = 0; } kTuju = v ? 1 : 0; if (pelan) k = kTuju; $('belah').setAttribute('aria-pressed', v); pesan(); kotor = true; }
function hentikan() { main = false; $('putar').setAttribute('aria-pressed', false); $('putar').textContent = 'Putar bongkar-pasang'; pesan(); }
const LAMA = [8.5, 1.4, 6, 1.1], JML = LAMA.reduce((a, b) => a + b), kurva = s => { s %= JML; if (s < LAMA[0]) return s / LAMA[0]; s -= LAMA[0]; if (s < LAMA[1]) return 1; s -= LAMA[1]; return s < LAMA[2] ? 1 - s / LAMA[2] : 0; };

async function buka(kunci) { const c = D.contoh.find(q => q.kunci === kunci); if (!c) return; const g = ++giliran; hentikan(); kini = c; $('muat').textContent = 'Memuat ' + c.nama + '…'; for (const b of $('daftar').children) b.setAttribute('aria-pressed', b.dataset.k === kunci);
  try { if (!AKTOR.has(kunci)) { await muat(c); if (g !== giliran) return; $('muat').textContent = 'Memasang isi…'; await new Promise(o => setTimeout(o, 30)); AKTOR.set(kunci, bongkarAktor(kunci, c.resep, { halus: c.halus, kotor: c.kotor, kamus: D.kamus })); await Promise.all(FORMA_ANTRE.splice(0)); } } catch (e) { if (g === giliran) $('muat').textContent = 'Gagal memuat. Coba klik lagi.'; return; }
  if (g !== giliran) return; if (BK) { BK.sorot(null); S.remove(BK.grup); } BK = AKTOR.get(kunci); S.add(BK.grup); t = k = kTuju = 0; $('belah').setAttribute('aria-pressed', false); az = -.62; el = .28; zum = 1; geserX = geserY = 0; tulisT(); $('nama').textContent = c.nama; $('acuan').textContent = c.acuan ? 'Bentuk mengikuti ' + c.acuan : '';
  const B = $('bagian'), N = new Map(); for (const i of BK.item) if (!N.has(i.nama)) N.set(i.nama, i); B.replaceChildren(...[...N.values()].map(i => { const b = document.createElement('button'); b.textContent = i.nama; b.dataset.n = i.nama; b.setAttribute('aria-pressed', false); b.onclick = () => { if (b.getAttribute('aria-pressed') === 'true') return tunjuk(null); hentikan(); if (t < .02 && !kTuju) { t = .7; tulisT(); } tunjuk(i); scrollTo({ top: 0, behavior: pelan ? 'auto' : 'smooth' }); }; return b; }));
  tunjuk(null); pesan(); $('muat').textContent = ''; kotor = true; window.__siap = kunci; }

let lalu = 0; const putaran = n => { const dt = Math.min(.1, (n - lalu) / 1000); lalu = n; if (main) { sedot += dt; t = kurva(sedot); tulisT(); kotor = true; } if (k !== kTuju) { k = kTuju > k ? Math.min(kTuju, k + dt / 1.5) : Math.max(kTuju, k - dt / 1.2); kotor = true; } if (kotor && !window.__diam) { kotor = false; gambar(); } requestAnimationFrame(putaran); };
new ResizeObserver(() => { kotor = true; }).observe($('panggung'));
$('t').oninput = () => { hentikan(); if (kTuju) belah(false); t = $('t').value / 1000; tulisT(); pesan(); kotor = true; };
$('putar').onclick = () => { if (main) return hentikan(); if (kTuju) belah(false); sedot = t < .999 ? t * LAMA[0] : LAMA[0] + LAMA[1]; main = true; $('putar').setAttribute('aria-pressed', true); $('putar').textContent = 'Berhenti'; pesan(); };
$('belah').onclick = () => belah(!kTuju); $('namai').onclick = () => { const v = $('namai').getAttribute('aria-pressed') !== 'true'; $('namai').setAttribute('aria-pressed', v); if (v && t < .3) { if (kTuju) belah(false); hentikan(); t = .7; tulisT(); } kotor = true; }; $('ulang').onclick = () => { az = kTuju ? -.95 : -.62; el = .28; zum = 1; geserX = geserY = 0; kotor = true; };

const rc = new THREE.Raycaster(), cari = e => { const b = cv.getBoundingClientRect(); rc.setFromCamera(new THREE.Vector2((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2), cam); return BK && BK.kena(rc); };
const jari = new Map(); let jarak = 0, tengah = null, tekan = null, terakhir = 0;
cv.onpointerdown = e => { jari.set(e.pointerId, e); cv.setPointerCapture(e.pointerId); tekan = jari.size === 1 ? [e.clientX, e.clientY] : null; };
cv.onpointerup = e => { jari.delete(e.pointerId); jarak = 0; tengah = null; if (tekan && Math.hypot(e.clientX - tekan[0], e.clientY - tekan[1]) < 7) tunjuk(cari(e)); tekan = null; }; cv.onpointercancel = e => { jari.delete(e.pointerId); jarak = 0; tengah = tekan = null; };
cv.onpointermove = e => { const p = jari.get(e.pointerId); if (!p) { if (e.pointerType === 'mouse' && !main && performance.now() - terakhir > 110) { terakhir = performance.now(); const q = cari(e); if ((q ? q.id : null) !== pilih) tunjuk(q); } return; }
  const dx = e.clientX - p.clientX, dy = e.clientY - p.clientY; if (jari.size === 1) { if (e.shiftKey || e.buttons === 2) { geserX -= dx / cv.clientHeight; geserY += dy / cv.clientHeight; } else { az -= dx / 170; el = jepit(el + dy / 220, -.05, 1.45); } } jari.set(e.pointerId, e);
  if (jari.size === 2) { const [a, b] = [...jari.values()], j = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), m = [(a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2]; if (jarak) zum = jepit(zum * j / jarak, .5, 9); if (tengah) { geserX -= (m[0] - tengah[0]) / cv.clientHeight / zum; geserY += (m[1] - tengah[1]) / cv.clientHeight / zum; } jarak = j; tengah = m; } kotor = true; };
cv.oncontextmenu = e => e.preventDefault(); cv.addEventListener('wheel', e => { e.preventDefault(); zum = jepit(zum * Math.exp(-e.deltaY / 700), .5, 9); kotor = true; }, { passive: false });

window.__buka = buka; window.__bk = () => BK; window.__foto = (a, b, c, d, z = 1) => { t = a; k = kTuju = b; az = c; el = d; zum = z; geserX = geserY = 0; tulisT(); gambar(); return cv.toDataURL('image/jpeg', .86); };
/** pasangan bagian yang kotaknya saling masuk saat terurai: [a, b, bagian volume kotak yang lebih kecil] */
window.__tindih = a => { const I = BK.item.filter(i => !i.u.ikut), K = I.map(i => { const b = BK.kotak(a, 0, q => q === i); return [b.min.toArray(), b.max.toArray()]; }), H = []; for (let i = 0; i < I.length; i++) for (let j = i + 1; j < I.length; j++) { const p = [0, 1, 2].map(c => Math.min(K[i][1][c], K[j][1][c]) - Math.max(K[i][0][c], K[j][0][c])); if (Math.min(...p) < .02) continue; const v = q => [0, 1, 2].reduce((s, c) => s * (q[1][c] - q[0][c]), 1); H.push([I[i].id, I[j].id, +(p[0] * p[1] * p[2] / Math.min(v(K[i]), v(K[j]))).toFixed(2)]); } return H; };

(async () => { try { D = await (await fetch('contoh.json')).json(); } catch (e) { $('muat').textContent = 'Gagal memuat daftar. Muat ulang halaman.'; return; } const FOTO = await fetch('foto.json').then(r => r.ok ? r.json() : {}).catch(() => ({}));
  for (const c of D.contoh) { const b = document.createElement('button'), im = new Image(), sp = document.createElement('span'), sm = document.createElement('small'); b.dataset.k = c.kunci; b.setAttribute('aria-pressed', false); im.alt = ''; if (FOTO[c.kunci]) im.src = FOTO[c.kunci]; sp.textContent = c.nama; sm.textContent = c.jenis + (c.acuan ? ', ' + c.acuan : ''); sp.append(sm); b.append(im, sp); b.onclick = () => { buka(c.kunci); scrollTo({ top: 0, behavior: pelan ? 'auto' : 'smooth' }); }; $('daftar').append(b); }
  requestAnimationFrame(putaran); buka(D.contoh[0].kunci); })();
}</script></body></html>
`);
if (!fs.existsSync(path.join(OUT, 'foto.json'))) fs.writeFileSync(path.join(OUT, 'foto.json'), '{}');
const kb = f => (fs.statSync(path.join(OUT, f)).size / 1024).toFixed(0); console.log(OUT, contoh.length + ' benda,', pakai.length + ' komponen dalam satu berkas isi.bin ' + kb('isi.bin') + ' KB;', contoh.map(c => c.kunci + ' ' + kb(`aset-${c.kunci}.bin`) + ' KB').join(', '));
if (opsi('tanpa-foto')) process.exit(0);

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json' }, srv = http.createServer((q, r) => { const p = path.join(OUT, decodeURIComponent(q.url.split('?')[0]).replace(/^\/$/, '/index.html')); if (!p.startsWith(OUT) || !fs.existsSync(p)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r); }).listen(0, '127.0.0.1'); await new Promise(ok => srv.on('listening', ok));
const { chromium } = createRequire(import.meta.url)('playwright'), b = await chromium.launch(fs.existsSync('/opt/pw-browsers/chromium') ? { executablePath: '/opt/pw-browsers/chromium' } : {}), p = await b.newPage({ viewport: { width: 1000, height: 1100 } });
p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => ['warning', 'error'].includes(m.type()) && !/GPU stall|GL Driver/.test(m.text()) && console.log('·', m.text().slice(0, 200)));
await p.goto(`http://127.0.0.1:${srv.address().port}/`); await p.waitForFunction(() => window.__siap, null, { timeout: 90000 }); await p.evaluate(() => { window.__diam = 1; document.getElementById('panggung').style.cssText += ';width:1000px;height:750px'; });
const FOTO = {}, tulis = (n, x) => fs.writeFileSync(path.join(CEK, n), Buffer.from(x.split(',')[1], 'base64'));
for (const c of contoh) { await p.evaluate(k => { window.__siap = 0; return __buka(k); }, c.kunci); for (const [n, ...q] of [['0', 0, 0, -.62, .28], ['35', .35, 0, -.62, .28], ['70', .7, 0, -.62, .28], ['100', 1, 0, -.62, .28], ['belah', 0, 1, -.95, .22], ['belah-dua', 0, 1, .75, .3]]) tulis(`${c.kunci}-${n}.jpg`, await p.evaluate(q => __foto(...q), q));
  FOTO[c.kunci] = await p.evaluate(() => { __foto(.62, 0, -.62, .3, 1.06); const c = document.createElement('canvas'); c.width = 400; c.height = 300; c.getContext('2d').drawImage(document.getElementById('c'), 0, 0, 400, 300); return c.toDataURL('image/jpeg', .84); });
  const [a, z] = await p.evaluate(() => [__tindih(.7), __tindih(1)]), besar = a.filter(q => q[2] > .35); console.log(z.length ? '✘' : '✔', c.kunci, 'berjajar (t = 1):', z.length ? z.map(q => q.join(' ')).join('; ') : 'tidak ada yang bertumpuk', '| melayang (t = .7):', besar.length ? besar.map(q => q.join(' ')).join('; ') : 'renggang'); }
fs.writeFileSync(path.join(OUT, 'foto.json'), JSON.stringify(FOTO)); await b.close(); srv.close();
