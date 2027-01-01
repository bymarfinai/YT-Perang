#!/usr/bin/env node
/* Galeri gerak infantri Tripo (rig Mixamo) memakai engine/gerak-lapis.js: semua preset Tripo (assets/gerak/tripo) + gerak bersenjata
   (assets/gerak/senjata.json di atas klip dasar assets/gerak/v3), dengan pilihan lapisan aktif / mentah.
     node tools/tripo/galeri-tripo.mjs [--model <tokoh.glb>[,<tokoh lain.glb>]] [--senapan <senapan.glb>] [--out dist/gerak-tripo.html] [--tambahan = ikutkan tokoh engine/orang-tambahan.js] [--barang = barang di tangan, engine/barang-tangan.js] [--perang = ikutkan pasukan engine/pasukan-perang.js dan tokoh engine/orang-cerita.js (perlu --tambahan)]
   Label, kelompok & sikap senapan preset: tools/tripo/preset.json. Klip preset dibuat dengan tools/tripo/padat.mjs. */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const PRESET = process.env.YT_GERAK ? path.resolve(process.env.YT_GERAK) : path.join(ROOT, 'assets/gerak/tripo'), MODEL = arg('model', path.join(ROOT, 'assets/tokoh/infantri-tripo.glb')).split(','), SENAPAN = arg('senapan', path.join(ROOT, 'assets/tokoh/senapan-tripo.glb')), OUT = path.resolve(ROOT, arg('out', 'dist/gerak-tripo.html'));

const HANYA = arg('klip', '') && new Set(arg('klip', '').split(','));   // --klip: hanya gerak ini (dipakai studio-orang.mjs)
const V3 = {}, INFO = {};   // V3: hanya klip dasar gerak bersenjata
for (const f of fs.readdirSync(path.join(ROOT, 'assets/gerak/v3')).sort()) if (f.endsWith('.json')) { const j = JSON.parse(rd('assets/gerak/v3/' + f)); delete j.sumber; V3[j.nama] = j; }
const SJ = JSON.parse(rd('assets/gerak/senjata.json')), BERSENJATA = {};
for (const [n, v] of Object.entries(SJ)) { if (n === '_') continue; if (!V3[v.dasar]) { console.warn('lewati (klip dasar tidak ada di v3):', n, v.dasar); continue; } BERSENJATA[n] = v; INFO['⚔' + n] = { k: 'senjata', c: v.catatan || '' }; }
const CARA = { tembak: 'dibidik lalu ditembakkan', 'tembak-klip': 'dibidik lalu ditembakkan', sandang: 'menyilang di dada', peluk: 'dipeluk dua tangan', tenteng: 'ditenteng tangan kanan', punggung: 'disandang di punggung', tanah: 'tergeletak di samping' };
const PS = JSON.parse(rd('tools/tripo/preset.json')), KLIP = {};
{
  for (const [n, p] of Object.entries(PS.preset)) { const fl = path.join(ROOT, 'assets/gerak/arsip/racik-sebelum-sendi', n + '.json'), f = process.argv.includes('--gerak-lama') && fs.existsSync(fl) ? fl : path.join(PRESET, n + '.json'); if (!fs.existsSync(f)) { console.warn('klip preset tidak ada:', n); continue; }
    KLIP['tripo:' + n] = JSON.parse(fs.readFileSync(f, 'utf8')); INFO['tripo:' + n] = { k: 'tripo-' + p.k, c: (p.catatan || 'Preset Tripo “' + n + '”.') + (p.senjata ? ' Senapan: ' + CARA[Array.isArray(p.senjata) ? p.senjata.at(-1)[1] : p.senjata] + '.' : ''), l: p.nama };
    if (p.senjata) BERSENJATA['tripo:' + n] = { sikap: p.senjata, dasar: 'tripo:' + n }; }
  for (const [n, [dasar, asal]] of Object.entries(PS.bersenjata)) if (KLIP['tripo:' + dasar] && (SJ[asal] || typeof asal === 'object')) { const sj = SJ[asal] || asal; BERSENJATA[n] = { ...sj, dasar: 'tripo:' + dasar }; INFO['⚔' + n] = { k: 'tripo-senjata', c: 'Preset Tripo “' + dasar + '” + sikap senjata ' + (sj.catatan || asal) + '.', l: sj.nama }; }
}
if (HANYA) { for (const n of Object.keys(INFO)) if (!HANYA.has(n)) { delete INFO[n]; delete BERSENJATA[n.replace(/^⚔/, '')]; } const pakai = new Set([...HANYA, 'tripo:walk', ...Object.values(BERSENJATA).map(v => v.dasar)]); for (const n of HANYA) if (KLIP[n] && KLIP[n].pasangan) pakai.add(KLIP[n].pasangan); for (const n of Object.keys(KLIP)) if (!pakai.has(n)) delete KLIP[n]; for (const n of Object.keys(V3)) if (!pakai.has(n) && n !== 'jalan-gagah') delete V3[n]; }
const NAMA = { 'infantri-tripo': 'Infantri (cetakan)' };
// daftar karakter: tiap model apa adanya, lalu variasi cetakan (engine/ragam-tripo.js) dari model pertama
await import('../../engine/ragam-tripo.js'); await import('../../engine/orang-tripo.js'); const TAMBAH = process.argv.includes('--tambahan'); if (TAMBAH) await import('../../engine/orang-tambahan.js'); const PERANG = process.argv.includes('--perang'); if (PERANG) { await import('../../engine/barang-tangan.js'); await import('../../engine/pasukan-perang.js'); await import('../../engine/orang-cerita.js'); } const RESEP = globalThis.YTRagamTripo.RESEP;
const BARANG = process.argv.includes('--barang'), GB = {}; if (BARANG) { const { gzipSync } = await import('node:zlib'); await import('../../engine/barang-tangan.js'); const BT = globalThis.YTBarangTangan; for (const n of Object.keys(BT.BARANG)) if (!BT.BARANG[n].luar) GB[n] = gzipSync(fs.readFileSync(path.join(ROOT, BT.jalur(n))), { level: 9 }).toString('base64'); }
const TOKOH = [...MODEL.map((m, i) => ({ g: i, l: NAMA[path.basename(m, '.glb')] || path.basename(m, '.glb') })), ...Object.entries(RESEP).map(([r, v]) => ({ g: 0, r, l: v.nama }))];
const KEL = [['tripo-senjata', 'Tripo + senjata'], ...Object.entries(PS.kelompok).map(([k, v]) => ['tripo-' + k, 'Tripo: ' + v]), ['senjata', 'Bersenjata']];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const opsi = KEL.map(([k, judul]) => { const isi = Object.keys(INFO).filter(n => INFO[n].k === k); if (!isi.length) return '';
  return `<optgroup label="${esc(judul)} (${isi.length})">` + isi.map(n => `<option value="${esc(n)}">${esc(INFO[n].l || n.replace(/^⚔/, ''))}</option>`).join('') + '</optgroup>'; }).join('');
const b64 = p => fs.readFileSync(p).toString('base64');

const html = `<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Galeri gerak infantri Tripo</title>
<meta name="claude:search" content="Galeri 3D yang bisa diputar: prajurit kartun dengan rig standar memutar ratusan gerak (jalan, lari, menembak, membidik, kerja, emosi, sepak bola). Pilih gerak, bandingkan lapisan penyempurnaan dengan gerak mentah, putar kamera, dan lihat angka mutu seperti lengan masuk badan atau tangan ke gagang senapan.">
<style>
:root{color-scheme:light}*{box-sizing:border-box;min-width:0}body{margin:0;font:16px/1.5 system-ui,sans-serif;background:#efe7d6;color:#2a2622}
header{padding:14px 18px 4px}h1{font-size:20px;margin:0 0 4px}p{margin:4px 0;max-width:75ch}
.bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:8px 18px}
label{font-size:14px;color:#5a5047}select,button{font:inherit;font-size:16px;padding:6px 12px;border:1px solid #b9ab92;border-radius:8px;background:#fffaf0;color:#2a2622;min-height:44px}
button[aria-pressed=true]{background:#2a2622;color:#fffaf0}button:focus-visible,select:focus-visible{outline:3px solid #1240e0;outline-offset:2px}
#v{display:block;width:100%;height:min(66vh,640px);touch-action:none;cursor:grab}
#info{padding:6px 18px 2px;font-size:15px}#ukur{padding:0 18px 14px;font:14px/1.6 ui-monospace,monospace;color:#3d362f}
.ok{color:#1f6b35}.buruk{color:#a3221a;font-weight:600}
</style></head><body>
<header><h1>Galeri gerak infantri Tripo</h1>
<p>Model dan rig dari Tripo (standar Mixamo). Geraknya dari preset Tripo dan pustaka mocap kita, dirapikan berlapis lewat <code>engine/gerak-lapis.js</code>: kontak kaki, senapan dan tangan, dan lengan tidak masuk badan. Seret untuk memutar kamera.</p></header>
<div class="bar">
<label for="tk">Karakter</label><select id="tk">${TOKOH.map((x, i) => `<option value="${i}">${esc(x.l)}</option>`).join('')}</select>
<label for="k">Gerak</label><select id="k">${opsi}</select>
<label for="ly">Lapisan</label><select id="ly"><option value="1">Disempurnakan</option><option value="0">Mentah (hanya dipindah)</option></select>
${BARANG ? '<label for="bg">Barang</label><select id="bg"></select>' : ''}<button id="p" aria-pressed="true">⏸ Jeda</button>
<label for="sp">Kecepatan</label><select id="sp"><option value="1">1×</option><option value="0.5">0,5×</option><option value="0.25">0,25×</option></select>
<button id="tl" aria-pressed="false">Tulang</button></div>
<div class="bar"><label for="mk">Muka</label><select id="mk"><option value="bulat">Mata bulat (dipakai)</option><option value="seri">Gaya seri</option><option value="3d">Muka 3D</option><option value="">Polos</option></select>
<label for="ek">Ekspresi</label><select id="ek"><option value="">Ikut gerak</option>${[['neutral', 'Biasa'], ['smirk', 'Senyum miring'], ['grin', 'Senyum lebar'], ['tawa', 'Tertawa'], ['deadpan', 'Datar'], ['stern', 'Serius'], ['tegang', 'Tegang'], ['teriak', 'Teriak'], ['shock', 'Kaget'], ['takut', 'Takut'], ['worried', 'Cemas'], ['sad', 'Sedih'], ['tangis', 'Menangis'], ['sakit', 'Kesakitan'], ['dizzy', 'Pusing']].map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select>
<button id="bc" aria-pressed="false">Bicara</button><button id="dk" aria-pressed="false">Dekatkan muka</button></div>
<div id="info" aria-live="polite"></div><div id="ukur"></div>
<canvas id="v" aria-label="Pratinjau 3D tokoh"></canvas>
<script>${rd('engine/three.iife.min.js')}</script><script>${rd('engine/three-gltf.iife.min.js')}</script>
<script>${rd('engine/gerak-lapis.js')}</script><script>${rd('engine/sendi-halus.js')}</script><script>${rd('engine/sendi-bantu.js')}</script><script>${rd('engine/chars.js')}</script><script>${rd('engine/muka-tripo.js')}</script><script>${rd('engine/opa-tripo.js')}</script><script>${rd('engine/ragam-tripo.js')}</script><script>${rd('engine/orang-tripo.js')}</script>${TAMBAH ? `<script>${rd('engine/orang-tambahan.js')}</script>` : ''}${BARANG ? `<script>${rd('engine/barang-tangan.js')};window.__B=${JSON.stringify(GB)}</script>` : ''}${PERANG ? `<script>${rd('engine/pasukan-perang.js')}</script><script>${rd('engine/orang-cerita.js')}</script>` : ''}
<script>window.__D={V3:${JSON.stringify(V3)},SJ:${JSON.stringify(BERSENJATA)},INFO:${JSON.stringify(INFO)},RANGKA:${rd('assets/gerak/rangka-opa.json')},RANGKAT:${rd('assets/gerak/rangka-tripo.json')}};
window.__T=${JSON.stringify(TOKOH)};window.__G=${JSON.stringify(MODEL.map(b64))};window.__K=${JSON.stringify(KLIP)};window.__P=${JSON.stringify(MODEL.map(m => { const f = m.replace(/\.glb$/, '.muka.json'); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null; }))};window.__E=${JSON.stringify(PS.muka)};window.__S=${SENAPAN ? '"' + b64(SENAPAN) + '"' : 'null'};</script>
<script>
(()=>{const T=THREE,GL=YTGerakLapis,cv=document.getElementById('v');
const Rn=new T.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:true});Rn.outputColorSpace=T.SRGBColorSpace;Rn.setPixelRatio(Math.min(2,devicePixelRatio));
let giliran=0;const tk=document.getElementById('tk');
let buangLama=null;async function mulai(ke,awal){const TK=typeof ke==='object'?{g:0,r:ke}:__T[ke],no=TK.g,rg=TK.r;const gl=++giliran,D={...__D,V3:JSON.parse(JSON.stringify(__D.V3))};window.__siap=0;
const S=new T.Scene();S.background=new T.Color((window.__latar||['#e9dfc9'])[0]);S.add(new T.HemisphereLight('#fff8ec','#8a7a62',1.7));const dl=new T.DirectionalLight('#fff',1.7);dl.position.set(-2,4,3);S.add(dl);
const lt=new T.Mesh(new T.PlaneGeometry(60,60),new T.MeshLambertMaterial({color:(window.__latar||[0,'#d6c7a6'])[1]}));lt.rotation.x=-Math.PI/2;S.add(lt);
const muat=b=>new Promise((r,j)=>new T.GLTFLoader().parse(Uint8Array.from(atob(b),c=>c.charCodeAt(0)).buffer,'',r,j));
const g=await muat(__G[no]),M=GL.tokoh(T,g.scene);S.add(M);M.traverse(o=>{if(o.isMesh){o.frustumCulled=false;o.material.side=T.DoubleSide}});   // mesh Tripo: sebagian sisi (mis. panel samping tas) normalnya terbalik, jadi dirender dua sisi
const MX=new T.AnimationMixer(M),KL={},san=x=>T.PropertyBinding.sanitizeNodeName(x);
const V=rg?YTRagamTripo.terap(T,M,rg):null,R=GL.rig(T,M,V?{tinggi:V.tinggi}:{}),k=R.k,AL=GL.alihkan(R,GL.sumber(T,D.RANGKAT));
// klip preset padat (tools/tripo/padat.mjs) → AnimationClip; rig yang bukan cetakan diterjemahkan dulu (alihkan)
const bukaKlip=async n=>{const p=__K[n],b=await new Response(new Blob([Uint8Array.from(atob(p.d),c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(),N=p.n,B=p.tulang.length,q=new Int16Array(b,0,B*N*4),h=new Float32Array(b.slice(B*N*8)),tm=Float32Array.from({length:N},(_,i)=>i/p.fps);
 let q4=p.tulang.map((_,b)=>{const v=new Float32Array(N*4);for(let i=0;i<4;i++){let x=0;for(let t=0;t<N;t++){x=(x+q[b*N*4+i*N+t])<<16>>16;v[t*4+i]=x/32767}}for(let t=0;t<N;t++){const o=t*4,l=Math.hypot(v[o],v[o+1],v[o+2],v[o+3]);for(let i=0;i<4;i++)v[o+i]/=l}return v});
 return()=>{let tl=p.tulang,hh=h,qq=q4;if(!AL.sama){const r=AL.klip(p.tulang,N,(f,b)=>q4[b].subarray(f*4,f*4+4),h);tl=r.tulang.map(x=>R.B[x].name);qq=r.tulang.map(x=>r.q[x]);hh=r.pinggul}
  const tr=tl.map((nm,b)=>new T.QuaternionKeyframeTrack(san(nm)+'.quaternion',tm,qq[b]));tr.push(new T.VectorKeyframeTrack(san(R.B.Hips.name)+'.position',tm,hh));const a=MX.clipAction(new T.AnimationClip(n,(N-1)/p.fps,tr));a._jenis=p.jenis;a._kakiTetap=p.kakiTetap;a._tangga=p.tangga;a._benda=p.benda;a._tangan=p.tangan;a._manusia=p.manusia;a._pasangan=p.pasangan;a._rendah=p.rendah;a._jok=p.jok;a._jokMaks=p.jokMaks;q4=null;return a}};
for(const n of Object.keys(__K)){const f=await bukaKlip(n);let a=null;Object.defineProperty(KL,n,{get:()=>a||(a=f())})}if(gl!==giliran)return;
const SR=GL.sumber(T,D.RANGKA),PD=GL.pemindah(R,SR,{acuan:D.V3['jalan-gagah']});
// senapan: pembungkus SN (origin gagang, +y laras, +z atas), isi GLB Tripo (panjang 1 satuan = 1,12 m)
const SN=new T.Group();S.add(SN);let TS=null;
if(__S){const gs=await muat(__S);TS=new T.Group();TS.scale.setScalar(1.12/k);gs.scene.rotation.x=Math.PI/2;gs.scene.position.set(0,.25,-.08);TS.add(gs.scene);SN.add(TS)}
else{const m=new T.Mesh(new T.BoxGeometry(.04/k,1.12/k,.06/k),new T.MeshLambertMaterial({color:'#6b4a2b'}));m.position.y=.28/k;SN.add(m)}
const kilat=new T.Mesh(new T.SphereGeometry(.05/k,10,8),new T.MeshBasicMaterial({color:'#ffd36a'}));kilat.scale.set(.8,1.8,.8);kilat.position.set(0,.9/k,.02/k);SN.add(kilat);
// barang di tangan: pilihan ke-n milik tokoh ini; barang laras mengisi pembungkus SN dan juga dibawa di gerak biasa
let BR=null,laras=null;const bgs=document.getElementById('bg'),bukaB=async n=>{const c=window.__Bc=window.__Bc||{};if(!c[n])c[n]=await new Response(new Blob([Uint8Array.from(atob(__B[n]),c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();return(await new Promise((a,b)=>new T.GLTFLoader().parse(c[n].slice(0),'',a,b))).scene};
const kamKalung=[];const pasangBarang=async v=>{kamKalung.length=0;M.traverse(o=>{if(/^(kamera|tali)$/.test(o.name))kamKalung.push(o)});if(BR)BR.lepas();if(laras)SN.remove(laras);BR=laras=null;R.senapan=null;if(TS)TS.visible=true;for(const o of kamKalung)o.visible=true;if(!v||!window.__B)return;const BT=YTBarangTangan,[id,ke]=v.split('#'),b=BT.berkas(id,+ke),gl={};for(const n of b)gl[n]=BT.BARANG[n].luar?new T.Group():await bukaB(n);
 BR=BT.pasang(T,R,gl,id,+ke);if(b.includes('kamera'))for(const o of kamKalung)o.visible=false;const l=BR.laras();if(l){if(BT.BARANG[l.userData.barang].luar)laras=null;else{laras=l;l.position.set(0,0,0);l.quaternion.set(0,Math.SQRT1_2,Math.SQRT1_2,0);SN.add(l);l.visible=true;if(TS)TS.visible=false;R.senapan=BR.ukuran}BR.adaLaras=1}};
if(bgs){const id=rg&&typeof rg==='string'?rg:'',L=YTBarangTangan.MILIK[id]||[];const nmB=x=>x.map(n=>YTBarangTangan.BARANG[n].nama).join(' + '),ada=new Set(L.map(nmB)),op=(v,x)=>'<option value="'+v+'">'+nmB(x)+'</option>',lain=[];for(const[q,v]of Object.entries(YTBarangTangan.MILIK))v.forEach((x,i)=>{if(!ada.has(nmB(x))){ada.add(nmB(x));lain.push([nmB(x),op(q+'#'+i,x)])}});bgs.innerHTML='<option value="">Tangan kosong</option>'+L.map((x,i)=>op(id+'#'+i,x)).join('')+'<optgroup label="Barang lain">'+lain.sort((a,b)=>a[0]<b[0]?-1:1).map(x=>x[1]).join('')+'</optgroup>';bgs.value=L.length?id+'#0':'';await pasangBarang(bgs.value);bgs.onchange=()=>pasangBarang(bgs.value).then(()=>{for(const n in KL){const a=KL[n];if(a)a._sn=null}});window.__barang=v=>{bgs.value=v;return pasangBarang(v)};window.__BR=()=>BR}
const sk=new T.SkeletonHelper(M);sk.material.depthTest=false;sk.visible=false;S.add(sk);
// klip racikan tangga (tools/tripo/racik-gerak.cjs): anak tangga seukuran yang dipakai klip, supaya pijakannya bisa dilihat
let TG=null;const gambarTangga=g=>{if(TG){S.remove(TG);TG=null}if(!g)return;TG=new T.Group();const mt=new T.MeshLambertMaterial({color:'#a08260'}),mt2=new T.MeshLambertMaterial({color:'#8a6d4f'}),L=g.lebar||1,kotak=(y0,y1,z0,z1,m)=>{const b=new T.Mesh(new T.BoxGeometry(L/k,(y1-y0)/k,(z1-z0)/k),m);b.position.set(0,(y0+y1)/2/k,(z0+z1)/2/k);TG.add(b)};
 for(let j=1;j<=g.n;j++){const y=g.arah==='naik'?j*g.h:(g.n-j)*g.h,z0=(j-1)*g.d,z1=j===g.n?z0+1.6:j*g.d;if(y>0)kotak(0,y,z0,z1,j%2?mt:mt2)}if(g.arah!=='naik')kotak(0,g.n*g.h,-1.6,0,mt2);S.add(TG)};
// benda klip racikan (tools/tripo/racik/alat.js): kotak/silinder/bola diam (p, q) atau bergerak (f = [x,y,z,qx,qy,qz,qw] per frame 30/dtk); meter
let BD=null;const gambarBenda=L=>{if(BD){S.remove(BD);BD=null}if(!L||!L.length)return;BD=new T.Group();BD.userData.L=L;for(const b of L){const u=b.u||[.1,.1,.1],g=b.bentuk==='silinder'?new T.CylinderGeometry(u[0]/k,u[0]/k,u[1]/k,20):b.bentuk==='bola'?new T.SphereGeometry(u[0]/k,16,12):new T.BoxGeometry(u[0]/k,u[1]/k,u[2]/k),me=new T.Mesh(g,new T.MeshLambertMaterial({color:b.w||'#9a7b55',transparent:!!b.tembus,opacity:b.tembus||1}));if(b.p)me.position.fromArray(b.p).divideScalar(k);if(b.q)me.quaternion.fromArray(b.q);BD.add(me)}S.add(BD)},
 geraBenda=t=>{if(!BD)return;const L=BD.userData.L;L.forEach((b,i)=>{if(!b.f)return;const f=b.f[Math.min(b.f.length-1,Math.max(0,Math.round(t*30)))],me=BD.children[i];me.position.set(f[0]/k,f[1]/k,f[2]/k);me.quaternion.set(f[3],f[4],f[5],f[6])})};
// tokoh pasangan (gerak dua orang atau lebih): satu cetakan per pasangan, memutar klipnya di waktu yang sama, titik asal dunia sama. meta 'pasangan' = nama klip atau daftar nama klip
const PS=[];let antre2=Promise.resolve(),mau2=[];/* dipanggil berurutan: dua panggilan bersamaan dulu membuat tokoh pasangan ganda */const pasangPasangan=n=>{mau2=n?[].concat(n):[];const L=mau2;return antre2=antre2.then(()=>pasang2(L)).catch(e=>console.error(e))},pasang2=async L=>{for(const s of PS){s.M.visible=false;s.MX.stopAllAction()}
 for(let i=0;i<L.length;i++){const n=L[i];if(!__K[n])continue;let s=PS[i];if(!s){const g=await muat(__G[0]),M=GL.tokoh(T,g.scene);M.traverse(o=>{if(o.isMesh){o.frustumCulled=false;o.material=o.material.clone();o.material.side=T.DoubleSide;if(o.material.color)o.material.color.multiplyScalar(.82-.06*i)}});S.add(M);M.visible=false;/* baru kelihatan sesudah geraknya dimuat; uji menunggu __pasangan() */s=PS[i]={M,MX:new T.AnimationMixer(M),KL:{}};if(!i)window.__M2=M}
 if(!s.KL[n]){const p=__K[n],b=await new Response(new Blob([Uint8Array.from(atob(p.d),c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(),N=p.n,NB=p.tulang.length,q=new Int16Array(b,0,NB*N*4),h=new Float32Array(b.slice(NB*N*8)),tm=Float32Array.from({length:N},(_,i)=>i/p.fps),nmT={};s.M.traverse(o=>{if(o.isBone)nmT[GL.nm(o.name)]=o.name});
  const tr=p.tulang.map((nm,bi)=>{const v=new Float32Array(N*4);for(let i=0;i<4;i++){let x=0;for(let t=0;t<N;t++){x=(x+q[bi*N*4+i*N+t])<<16>>16;v[t*4+i]=x/32767}}for(let t=0;t<N;t++){const o=t*4,l=Math.hypot(v[o],v[o+1],v[o+2],v[o+3]);for(let i=0;i<4;i++)v[o+i]/=l}return new T.QuaternionKeyframeTrack(san(nmT[GL.nm(nm)]||nm)+'.quaternion',tm,v)});
  tr.push(new T.VectorKeyframeTrack(san(nmT[GL.nm(p.pinggul)]||p.pinggul)+'.position',tm,h));s.KL[n]=s.MX.clipAction(new T.AnimationClip(n,(N-1)/p.fps,tr))}
 s.M.visible=true;s.M._n=n;s.KL[n].play()}},geraPasangan=t=>{for(const s of PS)if(s.M.visible){s.MX.setTime(Math.min(t,s.KL[s.M._n].getClip().duration-1e-5));s.M.updateMatrixWorld(true)}};
window.__pasanganSemua=()=>mau2.length&&mau2.every((n,i)=>PS[i]&&PS[i].M.visible&&PS[i].M._n===n)?mau2.map((n,i)=>PS[i].M):null;window.__pasangan=()=>{const a=__pasanganSemua();return a?a[0]:null};
let kl='',c=null,j=null,dur=1,t=0,jalan=true,sp=1,LY=1,maks={};
const pilih=n=>{kl=n;henti();const sj0=D.SJ[n.replace(/^⚔/,'')],a=KL[sj0?sj0.dasar:n];
 gambarTangga(a&&a._tangga);gambarBenda(a&&a._benda);pasangPasangan(a&&a._pasangan);if(a){c={jenis:a._jenis,tripo:a};a.play();dur=a.getClip().duration;j=sj0?GL.jadwal(sj0.sikap,dur,{}):null;t=0;maks={};document.getElementById('info').innerHTML='<b>'+(D.INFO[n].l||n.replace(/^⚔/,''))+'</b> · '+dur.toFixed(1)+' dtk · '+(c.jenis==='siklus'?'berulang':'sekali main')+'<br>'+D.INFO[n].c;return}
 const sj=D.SJ[n.replace(/^⚔/,'')];c=D.V3[sj?sj.dasar:n];dur=(c.jenis==='sekali'?c.n-1:c.n)/c.fps;j=sj?GL.jadwal(sj.sikap,dur,{laju:sj.laju&&sj.laju>1?sj.laju:undefined}):null;t=0;maks={};
 const i=D.INFO[n];document.getElementById('info').innerHTML='<b>'+n.replace(/^⚔/,'')+'</b> · '+dur.toFixed(1)+' dtk'+(sj?' · dasar: '+sj.dasar+' + sikap senjata':'')+(i&&i.c?'<br>'+i.c.replace(/</g,'&lt;'):'')};
const ks=document.getElementById('k');ks.onchange=()=>pilih(ks.value);
document.getElementById('ly').onchange=e=>{LY=+e.target.value;maks={}};document.getElementById('sp').onchange=e=>sp=+e.target.value;
const pb=document.getElementById('p');pb.onclick=()=>{jalan=!jalan;pb.setAttribute('aria-pressed',jalan);pb.textContent=jalan?'⏸ Jeda':'▶ Putar'};
const tl=document.getElementById('tl');tl.onclick=()=>{sk.visible=!sk.visible;tl.setAttribute('aria-pressed',sk.visible)};
let hasil=null;const KO=V?V.pasang(R,__P[no]):null,_t=V&&V.turun?M.position.y=-V.turun:0,KN={};window.__KO=KO;
let F=null,bicara=false,dekat=false;const mk=document.getElementById('mk'),ek=document.getElementById('ek'),pasangMuka=()=>{if(F)F.lepas();F=mk.value&&__P[no]?YTMukaTripo.pasang(T,R,__P[no],{gaya:mk.value}):null};pasangMuka();mk.onchange=pasangMuka;
const bc=document.getElementById('bc'),dk=document.getElementById('dk');bc.onclick=()=>{bicara=!bicara;bc.setAttribute('aria-pressed',bicara)};dk.onclick=()=>{dekat=!dekat;dk.setAttribute('aria-pressed',dekat);window.__fokus=dekat?'Head':null;window.__zd=dekat?1.9:null};bc.setAttribute('aria-pressed',false);dk.setAttribute('aria-pressed',!!window.__fokus);dekat=!!window.__fokus;
const ucap=x=>Math.max(0,Math.sin(x*13)*.6+Math.sin(x*21.7)*.45)*(Math.sin(x*1.9)>-.5?1:0),muka=x=>{if(!F)return;const n=kl.replace(/^⚔/,''),d=D.SJ[n]&&D.SJ[n].dasar||kl,jm=D.SJ[n]&&D.SJ[n].muka,oto=jm||__E[String(d).replace('tripo:','')]||(j?'stern':'neutral'),rt=V&&V.resep.raut;F.pose(jm&&!ek.value?(c.jenis==='sekali'?Math.min(x%(dur+1),dur):x%dur):x,{expr:ek.value||(oto==='neutral'&&rt||oto),talk:bicara?ucap(x):0})};
// AnimationMixer hanya menulis tulang yang nilainya berubah sejak tulisan terakhirnya. Tulang yang sudah dikoreksi lapisan harus
// dikembalikan dulu ke pose klip, kalau tidak koreksinya menumpuk (paling terlihat saat dijeda).
let polos=null;const henti=()=>{MX.stopAllAction();polos=null;for(const n in R.B){R.B[n].quaternion.copy(R.rest[n].l);R.B[n].position.copy(R.rest[n].p)}},/* pose klip lama tidak boleh terbawa ke klip berikutnya */tlg=Object.values(R.B),pulih=()=>{if(polos)tlg.forEach((b,i)=>{b.position.copy(polos[i][0]);b.quaternion.copy(polos[i][1])})},simpan=()=>{polos=tlg.map(b=>[b.position.clone(),b.quaternion.clone()])};
const KP={};function pose(tt){let r=dasar(tt);if(LY){let kp=KP[kl];if(!kp){kp=KP[kl]=GL.siapkanKepala(R,x=>dasar(x).bebas,dur,{siklus:c.jenis==='siklus'});r=dasar(tt)}kp(r.tc,r.bebas);M.updateMatrixWorld(true)}
 if(KO&&!window.__tanpaKain){const penuh=x=>{const q=dasar(x);if(LY)KP[kl](q.tc,q.bebas);M.updateMatrixWorld(true);return j?SN:null};let kk=KN[kl+LY];if(!kk){let lepas=false;kk=KN[kl+LY]=KO.siapkan(x=>{const s=penuh(x);if(!j&&!lepas)lepas=KO.kenaTeropong();return s},dur,{siklus:c.jenis==='siklus'});kk.lepas=lepas;r=dasar(tt);if(LY)KP[kl](r.tc,r.bebas)}KO.tanpaTeropong=kk.lepas;kk(r.tc,j?SN:null)}   // teropong dilepas di klip yang tangannya menyentuh dada
 if(LY&&c.tripo&&c.tripo._tangan){GL.tanganKe(R,c.tripo._tangan,r.tc,c.tripo._manusia?{jepit:.04}:{});M.updateMatrixWorld(true)}   // lapisan kain bisa menggeser lengan: tangan ke titik benda lagi
 geraBenda(r.tc);geraPasangan(r.tc);const s=r.s,u=GL.ukur(R,{senjata:s,sn:SN,bebas:r.bebas});u.kokang=!!(s&&s.kokang>=0);u.bidik=s?s.bidik||0:0;u.t=+r.tc.toFixed(2);if(KO&&window.__ukurKain)Object.assign(u,KO.ukur());hasil=u;return u}
function dasar(tt){R.tanganIkut=!!(LY&&c.tripo&&c.tripo._manusia);let baku=null;const sekali=c.jenis==='sekali',tc=sekali?Math.min(tt%(dur+1),dur):tt%dur;
 if(c.tripo){let D1=dur;const pasang=x=>{pulih();MX.setTime(Math.min(x,D1-1e-5));simpan();M.updateMatrixWorld(true)};
  if(LY&&!c.tripo._kal&&!c.tripo._kakiTetap){const ac=KL['tripo:walk'];if(ac&&ac!==c.tripo&&!ac._kal){henti();ac.play();D1=ac.getClip().duration;ac._kal=GL.siapkanKlip(R,pasang,D1);D1=dur;henti();c.tripo.play()}c.tripo._kal=GL.siapkanKlip(R,pasang,dur,{siklus:c.jenis==='siklus',acuan:ac&&ac!==c.tripo?ac._kal:null})}
  if(LY&&c.tripo._rendah&&!c.tripo._ak)c.tripo._ak=GL.siapkanAngkat(R,x=>{pasang(x);M.updateMatrixWorld(true)},dur,{siklus:c.jenis==='siklus',sela:.004/R.k});
  if(LY&&c.tripo._jok&&!c.tripo._ak){const j=c.tripo._jok;const ak=GL.siapkanAngkat(R,x=>{pasang(x);M.updateMatrixWorld(true)},dur,{siklus:c.jenis==='siklus',sela:.004/R.k,kotak:[...j,j[4]-.12].map(v=>v/R.k)});const mx=(c.tripo._jokMaks||.07)/R.k;c.tripo._ak=x=>Math.min(ak(x),mx)}   // paling tinggi 7 cm (meta.jokMaks bisa menaikkan per klip): lebih dari itu biasanya mantel atau barang gantung, bukan badan
  const badan=x=>{pasang(x);if(LY&&c.tripo._kal)GL.terapKlip(R,c.tripo._kal,x);if(LY&&c.tripo._ak){const a=c.tripo._ak(x);if(a>0)GL.turunkan(R,-a)}if(LY&&c.tripo._tangan)GL.tanganKe(R,c.tripo._tangan,x,{ingat:1});M.updateMatrixWorld(true)},sj1=j&&D.SJ[kl.replace(/^⚔/,'')],sk1=sj1&&sj1.sikap;
  if(sk1==='peluk'||sk1==='tenteng'){const g=c.tripo._sn=c.tripo._sn||{};if(!g[LY])g[LY]=GL.siapkanSenjata(R,SN,sk1,badan,dur,{siklus:c.jenis==='siklus'});badan(tc);baku=g[LY](tc)}else badan(tc)}else PD.terap(c,tc,{tanah:!!LY});let s=null;SN.visible=!!j;kilat.visible=false;
 if(j){const st=j.pada(tc);st.t=tc;st.baku=baku;s=GL.senjata(R,SN,st);kilat.visible=!!(s&&s.kilat)&&!laras}
 const bw=BR&&!j&&LY&&YTBarangTangan.cocok(kl,...bgs.value.split('#'));if(BR){BR.tampil(bw);if(bw&&BR.adaLaras){SN.visible=true;s=GL.senjata(R,SN,{t:tc,bobot:{sandang:1}})}else if(bw)BR.terap(tc)}
 const bebas=s?s.bebas||[]:bw&&!BR.adaLaras?BR.bebas:['Left','Right'];if(LY)GL.tabrak(R,{sisi:bebas});M.updateMatrixWorld(true);return{s,tc,bebas}}
const fmt=(n,v,bat,lbl)=>'<span class="'+(v>bat?'buruk':'ok')+'">'+lbl+' '+v+' cm</span>';
function tulisUkur(u){for(const x of ['lenganMasuk','kakiTembus'])maks[x]=Math.max(maks[x]||0,u[x]);if(u.genggam)maks.genggam=Math.max(maks.genggam||0,...u.genggam);if(u.senapanKepala!=null)maks.kepala=Math.min(maks.kepala??99,u.senapanKepala);
 document.getElementById('ukur').innerHTML='Angka mutu (terburuk sejauh diputar): '+[fmt(0,+(maks.lenganMasuk||0).toFixed(1),1.5,'lengan masuk badan'),fmt(0,+(maks.kakiTembus||0).toFixed(1),1.5,'kaki tembus tanah'),maks.genggam!=null?fmt(0,+maks.genggam.toFixed(1),3,'tangan ke gagang'):'',maks.kepala!=null?'<span class="'+(maks.kepala<12?'buruk':'ok')+'">senapan ke pusat kepala '+maks.kepala.toFixed(1)+' cm</span>':''].filter(Boolean).join(' · ')}
let az=.6,el=.12,drag=null;cv.onpointerdown=e=>{drag=[e.clientX,e.clientY,az,el];cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(!drag)return;az=drag[2]-(e.clientX-drag[0])/150;el=Math.max(-.2,Math.min(1.2,drag[3]+(e.clientY-drag[1])/200))};cv.onpointerup=()=>drag=null;
const cam=new T.PerspectiveCamera(30,1,.01,200),clk=new T.Clock(),hp=new T.Vector3();
/* kulit dengan tulang bantu (sendi-bantu) disesuaikan ke pose sekarang; juga dipanggil alat uji sesudah __set */
const bantuKini=window.__bantuKini=()=>{for(const g of S.children)if(g.userData.bantu||(()=>{let a=0;g.traverse(o=>{if(o.isSkinnedMesh)a=1});return a})())YTSendiBantu.lapisi(T,g,window.__bantu!==0,kl)};
const loop=()=>{if(gl!==giliran)return;const dt=Math.min(.1,clk.getDelta());if(jalan)t+=dt*sp;const u=pose(t);muka(t);tulisUkur(u);
 const w=cv.clientWidth,h=cv.clientHeight;if(cv.width!==Math.round(w*Rn.getPixelRatio()))Rn.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();
 R.B.Hips.getWorldPosition(hp);const d=(window.__zd||4.8)/k*Math.max(1,1/cam.aspect),cy=(window.__zy||.92)/k+(TG||BD?hp.y-.77/k:0);cam.position.set(hp.x+Math.sin(az)*Math.cos(el)*d,cy+Math.sin(el)*d,hp.z+Math.cos(az)*Math.cos(el)*d);if(window.__fokus){const f=R.B[window.__fokus].getWorldPosition(new T.Vector3());cam.position.add(f.clone().sub(new T.Vector3(hp.x,cy,hp.z)));cam.lookAt(f)}else cam.lookAt(hp.x,cy,hp.z);bantuKini();Rn.render(S,cam);requestAnimationFrame(loop)};
if(buangLama)buangLama();buangLama=()=>S.traverse(o=>{if(!o.isMesh)return;o.geometry.dispose();for(const m of [].concat(o.material)){for(const q in m)if(m[q]&&m[q].isTexture)m[q].dispose();m.dispose()}});   // tokoh lama dilepas dari memori kartu grafis
pilih(ks.value=awal);
window.__daftar=Object.keys(D.INFO);window.__pilih=n=>{ks.value=n;pilih(n)};window.__putar=a=>{az=a};window.__set=(tt,a)=>{jalan=false;t=tt;if(a!==undefined)az=a;return pose(tt)};window.__lapis=v=>{LY=v;document.getElementById('ly').value=v};
window.__sendi=()=>{const o={};for(const n of ['LeftHand','RightHand','LeftFoot','RightFoot','Head','LeftForeArm','RightForeArm'])o[n]=R.B[n].getWorldPosition(new T.Vector3()).multiplyScalar(k);return o};window.__M=M;window.__muka=(gy,ex,x,bcr)=>{mk.value=gy;ek.value=ex||'';pasangMuka();bicara=!!bcr;muka(x||0)};window.__SN=SN;window.__R=R;window.__SR=SR;window.__sol=(()=>{const sm=R.sm,g=sm.geometry,si=g.attributes.skinIndex,sw=g.attributes.skinWeight,nb=sm.skeleton.bones.map(b=>GL.nm(b.name)),ids=[];
 for(let i=0;i<g.attributes.position.count;i++){let w=0;for(let c=0;c<4;c++)if(/Foot|Toe/.test(nb[si.getComponent(i,c)]))w+=sw.getComponent(i,c);if(w>.5)ids.push(i)}
 const v=new T.Vector3(),pk=ids.filter((_,i)=>i%3===0);return()=>{sm.skeleton.update();let m=1e9;for(const i of pk){sm.getVertexPosition(i,v);v.applyMatrix4(sm.matrixWorld);if(v.y<m)m=v.y}return m*k*100}})();window.__dur=()=>dur;window.__sekali=()=>c.jenis==='sekali';window.__F=()=>F;window.__siap=1;loop()}
tk.onchange=()=>mulai(+tk.value,document.getElementById('k').value);window.__resep=o=>mulai(o,document.getElementById('k').value);window.__tokoh=n=>{tk.value=n;return mulai(n,document.getElementById('k').value)};mulai(...(window.__awal||[0,__D.INFO['⚔angkat-bidik-tembak']?'⚔angkat-bidik-tembak':Object.keys(__D.INFO)[0]]))})();   // galeri --klip tanpa klip bawaan: mulai dari klip pertama
</script></body></html>`;
fs.mkdirSync(path.dirname(OUT), { recursive: true }); fs.writeFileSync(OUT, html);
console.log(OUT, (html.length / 1048576).toFixed(1) + ' MB', Object.keys(V3).length + ' klip dasar +', Object.keys(KLIP).length, 'preset Tripo +', Object.keys(BERSENJATA).length, 'bersenjata');
