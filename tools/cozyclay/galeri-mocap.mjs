#!/usr/bin/env node
/* Galeri pustaka gerak mocap (arsip: assets/gerak/arsip/mocap/*.json): satu panggung, pilih klip → diputar di tokoh kartun lewat putKlip engine.
   Fungsi tokoh DIAMBIL LANGSUNG dari engine/story-template.html → yang tampil = yang dipakai episode.
     node tools/cozyclay/galeri-mocap.mjs   → dist/gerak-mocap.html (satu file, offline)
   GALERI_LIB / GALERI_SRC: folder lain untuk uji coba. */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const DLIB = process.env.GALERI_LIB || path.join(ROOT, 'assets/gerak/arsip/mocap'), DSRC = process.env.GALERI_SRC || path.join(ROOT, 'assets/gerak/src/mocap');
const tpl = rd('engine/story-template.html');
const a = tpl.indexOf('function char3D('), b = tpl.indexOf('function showC(');
if (a < 0 || b < a) throw new Error('blok tokoh 3D tidak ditemukan di story-template.html');
const lib = {}, info = {};
for (const f of fs.readdirSync(DLIB).sort()) { if (!f.endsWith('.json')) continue; const n = f.slice(0, -5), d = JSON.parse(fs.readFileSync(path.join(DLIB, f), 'utf8'));
  let s = {}; try { s = JSON.parse(fs.readFileSync(path.join(DSRC, f), 'utf8')); } catch {}
  info[n] = { m: d.jenis === 'siklus' && d.arah && d.panjang > .3 ? d.panjang : 0, k: s.kelompok || 'lain', c: s.catatan || '', s: (s.sumber || d.sumber || '').replace(/^.*klip /, 'CMU '), j: d.jenis, d: +((d.f.length - (d.jenis === 'sekali' ? 1 : 0)) / (d.fps || 24)).toFixed(4) };
  delete d.sumber; delete d.kolom_; lib[n] = d; }
// klip dasar (jalan, diam) ikut dimuat: engine memakainya sebagai lapisan diam & syarat jalur gerak; tidak tampil di rak
const DBASE = path.join(ROOT, 'assets/gerak'), dasar = {}, TAMPIL = ['tiarap', 'jongkok', 'duduk', 'hormat', 'angkat', 'gali', 'lempar', 'tertawa'];
for (const f of fs.readdirSync(DBASE)) if (f.endsWith('.json') && ['jalan', 'jalan-cepat', 'lari', 'diam', ...TAMPIL].includes(f.slice(0, -5))) { const n = f.slice(0, -5), d = JSON.parse(fs.readFileSync(path.join(DBASE, f), 'utf8')); delete d.sumber; dasar[n] = d;
  if (TAMPIL.includes(n)) info[n] = { m: 0, k: 'dasar', c: 'Klip dasar (CozyClay), ditampilkan untuk membandingkan badan lama dan baru.', s: 'CozyClay', j: d.jenis, d: +((d.f.length - (d.jenis === 'sekali' ? 1 : 0)) / (d.fps || 24)).toFixed(4) }; }
// gerak bersenjata: klip dasar + sikap senjata (assets/gerak/senjata.json)
const SJ = JSON.parse(rd('assets/gerak/senjata.json'));
for (const [n, v] of Object.entries(SJ)) { if (n === '_' || !info[v.dasar]) { if (n !== '_') console.warn('senjata: klip dasar tidak ada', n, v.dasar); continue; } info[n] = { ...info[v.dasar], k: 'senjata', c: v.catatan || '', s: 'klip dasar ' + v.dasar + ' + sikap senjata', b: v.dasar, sk: v.sikap, lj: v.laju }; }
const KEL = [['senjata', 'Bersenjata'], ['lokomosi', 'Lokomosi'], ['perang', 'Aksi perang'], ['bola', 'Sepak bola'], ['kerja', 'Kerja'], ['kerumunan', 'Kerumunan & emosi'], ['dasar', 'Klip dasar'], ['lain', 'Lain']].filter(([k]) => Object.values(info).some(i => i.k === k));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const html = `<!DOCTYPE html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Pustaka gerak mocap: ${Object.keys(lib).length} klip</title>
<meta name="claude:search" content="Galeri pustaka gerak tokoh kartun hasil retarget mocap CMU: lokomosi, aksi perang, sepak bola, kerja, kerumunan dan emosi. Pilih klip, tokoh, sudut kamera dan kecepatan.">
<style>
  /* VOICE: ruang review animator, tenang dan teknis. IDEA: rak klip di samping satu panggung. PICTURE: panggung lantai berpetak.
     COLOUR: arang hangat + kuning kapur (aksen pilihan aktif). TYPE: system-ui. LAYOUT: panggung kiri, rak klip kanan (bertumpuk di ponsel). */
  :root{color-scheme:dark;--bg:#1b1916;--panel:#26231f;--fg:#f3ead8;--mut:#b8ad98;--acc:#f2c94c;--line:#3d3832}
  *{box-sizing:border-box;min-width:0}body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
  main{max-width:1080px;margin:0 auto;padding:16px}
  h1{font-size:22px;line-height:1.15;margin:4px 0 4px;text-wrap:balance}p.sub{margin:0 0 14px;color:var(--mut);font-size:15px;max-width:70ch}
  .tata{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,4fr);gap:16px;align-items:start}
  @media (max-width:760px){.tata{grid-template-columns:minmax(0,1fr)}}
  .kiri{position:sticky;top:8px}@media (max-width:760px){.kiri{position:static}}
  figure{margin:0;background:#000;border-radius:10px;overflow:hidden;position:relative}
  canvas{display:block;width:100%;aspect-ratio:1/1}
  figcaption{position:absolute;inset:0 0 auto 0;padding:8px 12px;background:linear-gradient(#000b,#0000);font-weight:600}
  figcaption small{display:block;font-weight:400;color:#e6dcc8;font-size:13px}
  button{background:var(--panel);color:var(--fg);border:1px solid var(--line);border-radius:8px;padding:6px 12px;font:inherit;font-size:15px;min-height:40px;cursor:pointer}
  button:hover{border-color:var(--mut)}
  button[aria-pressed=true]{background:var(--acc);color:#1b1916;border-color:var(--acc);font-weight:600}
  button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
  .bar{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:10px 0}
  .bar label{color:var(--mut);font-size:14px}
  select{background:var(--panel);color:var(--fg);border:1px solid var(--line);border-radius:8px;padding:6px 10px;font:inherit;font-size:15px;min-height:40px}
  input[type=range]{flex:1;min-width:140px;accent-color:var(--acc);height:40px}
  .t{font-variant-numeric:tabular-nums;color:var(--mut);min-width:96px;text-align:right;font-size:14px}
  .note{background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:10px 14px;color:var(--mut);font-size:15px}
  .note b{color:var(--fg)}.note code{color:var(--fg);font-size:13.5px;overflow-wrap:anywhere}
  h2{font-size:15px;margin:16px 0 8px;color:var(--mut);font-weight:600;letter-spacing:.02em}h2:first-child{margin-top:0}
  .rak{display:flex;flex-wrap:wrap;gap:6px}
  .rak button small{color:var(--mut);font-size:12px;margin-left:6px;font-variant-numeric:tabular-nums}.rak button[aria-pressed=true] small{color:#4a3f1c}
</style></head><body><main>
<h1>Pustaka gerak mocap + badan baru</h1>
<p class="sub">${Object.keys(lib).length} klip hasil retarget mocap CMU ke rig tokoh kita, diputar dengan kode tokoh yang sama persis dengan engine episode. Pilih klip di rak; ganti tokoh untuk melihat proporsi lain. Pada mode <b>Banding</b>, kiri = badan lama (mantel satu tabung kaku, sepatu balok), kanan = badan baru (pinggang menekuk, sepatu membulat).</p>
<div class="tata">
<div class="kiri">
  <figure><canvas id="c" aria-label="Panggung klip"></canvas><figcaption id="cap"></figcaption></figure>
  <div class="bar"><button id="play" aria-pressed="true">⏸ Jeda</button><input id="scrub" type="range" min="0" max="1000" value="0" aria-label="Geser waktu"><span class="t" id="tt"></span></div>
  <div class="bar">
    <button data-sp="1" aria-pressed="true">1×</button><button data-sp=".5" aria-pressed="false">0,5×</button><button data-sp=".25" aria-pressed="false">0,25×</button>
    <label for="look">Tokoh</label><select id="look"><option value="infantri">Infanteri (bercelana)</option><option value="gerilya">Gerilya (bercelana)</option><option value="fbA">Pemain bola putih</option><option value="fbB">Pemain bola biru</option><option value="kiper">Kiper</option><option value="wasit">Wasit</option><option value="engineer">Insinyur</option><option value="officer">Perwira</option><option value="suit">Jas</option><option value="scholar">Cendekia</option><option value="host">Opa</option></select>
    <label for="bd">Badan</label><select id="bd"><option value="2">Banding: lama | baru</option><option value="1">Baru</option><option value="0">Lama</option></select>
    <label for="az">Kamera</label><select id="az"><option value="0.75">Serong</option><option value="0">Depan</option><option value="1.5708">Samping</option><option value="3.14159">Belakang</option></select>
    <label for="pg">Pegang</label><select id="pg"><option value="0">Tangan kosong</option><option value="1">Tongkat (1 tangan)</option><option value="2">Senapan (2 tangan)</option></select>
    <label for="sk">Sikap</label><select id="sk"><option value="siaga">Siaga</option><option value="sandang">Sandang</option><option value="bidik">Bidik</option><option value="tembak">Tembak</option><option value="pinggul">Bidik pinggul</option><option value="tembak-pinggul">Tembak pinggul</option><option value="bebas">Bebas: ikut tangan klip (bisa tembus)</option></select>
    <label for="jr">Jarak</label><select id="jr"><option value="0">Seluruh badan</option><option value="1">Dekat wajah</option><option value="2">Dekat tangan</option></select>
  </div>
  <div class="note" id="note"></div>
</div>
<div>${KEL.map(([k, l]) => `<h2>${l}</h2><div class="rak">${Object.entries(info).filter(([, i]) => i.k === k).map(([n, i]) => `<button data-k="${esc(n)}" aria-pressed="false">${esc(n)}<small>${i.d.toFixed(1)} dtk</small></button>`).join('')}</div>`).join('')}</div>
</div>
</main>
<script>${rd('engine/three.iife.min.js')}</script>
<script>${rd('engine/chars.js')}</script>
<script>${rd('engine/chars3d.js')}</script>
<script>window.GERAK_LIB=${JSON.stringify({ ...dasar, ...lib })};window.GERAK_CC=true;const INFO=${JSON.stringify(info)};</script>
<script>
{
var camera=null, LASTR={shot:{id:'galeri'}};
function blinkAt(t){return (t%3.3)<.11?1:0}
function shadowAt(){}
${tpl.slice(a, b)}
const canvas=document.getElementById('c'),R=new THREE.WebGLRenderer({canvas,antialias:true});R.setPixelRatio(Math.min(2,devicePixelRatio));R.outputColorSpace=THREE.SRGBColorSpace;
const S=new THREE.Scene();window.__S=S;window.__T=THREE;S.background=new THREE.Color('#e9dfca');const cam=new THREE.PerspectiveCamera(38,1,.1,80);camera=cam;
const floor=new THREE.Mesh(new THREE.PlaneGeometry(80,80),new THREE.MeshBasicMaterial({color:'#cdbf9f'}));floor.rotation.x=-Math.PI/2;S.add(floor);
const grid=new THREE.GridHelper(40,80,'#a8996f','#bfb18d');grid.position.y=.002;S.add(grid);
const G={};let jr=0,hx=0,hy=1.5,hz=0,g=null,cur=null,t=0,T=0,playing=true,sp=1,last=performance.now(),az=.75,look='infantri',cx=0,cz=0,bd=2;
const JEDA=.9;                                   // klip 'sekali': tahan pose akhir sebentar lalu ulang
function total(){const i=INFO[cur];return i.j==='sekali'?i.d+JEDA:i.d*Math.max(1,Math.round(4/i.d))}
function tokoh(l,v2){const k=l+v2,o=G[k]||(G[k]=char3D(l,l==='host'?1.95:1.88,{v2:!!v2}));if(!o.parent)S.add(o);return o}
function pick(k){cur=k;t=0;T=0;cx=cz=0;document.querySelectorAll('.rak button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));const i=INFO[k];
  document.getElementById('cap').innerHTML=k+'<small>'+({sekali:'sekali jalan, pose akhir ditahan',siklus:'siklus berulang',diam:'berulang di tempat'}[i.j]||i.j)+' · '+i.d.toFixed(1)+' dtk</small>';
  document.getElementById('note').innerHTML=(i.c?'<b>'+i.c.replace(/</g,'&lt;')+'</b><br>':'')+'Pakai di episode: <code>'+(i.b?'pegang(tokoh,0,senapan,{titik,titik2}); ':'')+(i.j==='siklus'?'put(tokoh,x,z,{siklus:\\''+(i.b||k)+'\\''+(i.b?',sikap:\\''+(Array.isArray(i.sk)?i.sk.map(x=>x[1]).join(' → '):i.sk)+'\\'':'')+'})':'putKlip(tokoh,\\''+(i.b||k)+'\\',t0,x,z,'+(i.b?'{sikap:\\''+(Array.isArray(i.sk)?i.sk.map(x=>x[1]).join(' → '):i.sk)+'\\'}':'st')+',t)')+'</code><br>Sumber: '+i.s}
let pg=0,pgA=0,sk='siaga';const BENDA={};
function benda(n){if(BENDA[n])return BENDA[n];const o=new THREE.Group(),m=(geo,c,y,z=0)=>{const x=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:c}));x.position.set(0,y,z);o.add(x);return x};
  if(n===1){m(new THREE.CylinderGeometry(.013,.013,.95,10),0x4a3524,.18);m(new THREE.SphereGeometry(.02,10,8),0xd8b25a,.655)}
  else{m(new THREE.BoxGeometry(.034,.15,.07),0x5a3d26,-.16,-.014);m(new THREE.BoxGeometry(.03,.115,.04),0x5a3d26,-.032,-.006);m(new THREE.BoxGeometry(.032,.3,.042),0x5a3d26,.15);m(new THREE.CylinderGeometry(.0105,.0105,.6,8),0x2a2a2e,.32,.014);m(new THREE.BoxGeometry(.028,.1,.04),0x2a2a2e,.02,.016);m(new THREE.BoxGeometry(.007,.018,.026),0x2a2a2e,.6,.032);const f=m(new THREE.SphereGeometry(.045,8,6),0xffd36a,.67,.014);f.scale.set(.7,1.6,.7);o.userData.api=f}
  S.add(o);return BENDA[n]=o}
function pasang(){const c=tokoh(look,1).userData.c3;Object.values(BENDA).forEach(o=>o.visible=false);Object.values(G).forEach(o=>{const k=o.userData.c3;if(k.lepas){k.lepas(0);k.lepas(1)}});if(!pgA||bd===0)return;const o=benda(pgA);o.visible=true;
  if(pgA===1)c.pegang(0,o,{r:6,titik:[0,.22,0]});else c.pegang(0,o,{r:8,r2:9,titik:[0,0,0],titik2:[0,.225,0],popor:[0,-.235,0],atas:[0,0,1]})}
function sikapKini(i){if(!i.b)return pg===2?{sikap:sk}:{};let v=i.sk;if(Array.isArray(v)){const u=(i.j==='sekali'?Math.min(t,i.d):T%i.d)/i.d;let h=v[0][1];for(const [f,n] of v)if(u>=f)h=n;v=h}return {sikap:v,...(i.lj?{laju:i.lj}:{})}}
function draw(){const i=INFO[cur],kl=i.b||cur,SS=sikapKini(i);window.__kini={kl,w:i.j==='sekali'?Math.min(t,i.d):T,j:i.j,m:!!i.m};pgA=i.b?2:pg;Object.values(G).forEach(o=>o.visible=false);pasang();
  const L=bd===2?[[tokoh(look,0),-.85],[tokoh(look,1),.85]]:[[tokoh(look,bd),0]];
  for(const [o,ox] of L){g=o;
  // siklus maju: tokoh benar-benar berjalan lewat putC3 + st.siklus (fase dari jarak tempuh), pada kecepatan asli klip
  if(i.m){const c3=g.userData.c3,D=GERAK_LIB[kl],A=c3.akar&&c3.akar(D),V=A&&A.L>.02?[A.T[0]/i.d,A.T[1]/i.d]:[D.arah[0]*c3.skala/i.d,D.arah[1]*c3.skala/i.d];putC3(g,ox*Math.cos(az)+V[0]*T,V[1]*T-ox*Math.sin(az),{siklus:kl,face:0,...(ox>=0?SS:{})},T,0,true)}
  else putKlip(g,kl,0,ox*Math.cos(az),-ox*Math.sin(az),{face:0,...(ox>=0?SS:{})},i.j==='sekali'?Math.min(t,i.d):T,0,0);}
  if(BENDA[2]){const c=tokoh(look,1).userData.c3;BENDA[2].userData.api.visible=pgA===2&&String(SS.sikap||'').startsWith('tembak')&&c.tembakFase<.05}
  const p={x:L.reduce((a,[o])=>a+o.position.x,0)/L.length,z:L.reduce((a,[o])=>a+o.position.z,0)/L.length},k=.12;cx+=(p.x-cx)*k;cz+=(p.z-cz)*k;if(T<.05){cx=p.x;cz=p.z}
  floor.position.set(cx,0,cz);grid.position.set(Math.round(cx*2)/2,.002,Math.round(cz*2)/2);   // lantai ikut tokoh (digeser per kotak) → siklus maju bisa jalan terus tanpa diulang dari awal
  if(jr){const o=L[L.length-1][0],hp=new THREE.Vector3();o.updateMatrixWorld(true);const tg=jr===2,dy=tg?0:.12,dk=tg?.62:2.1;(tg?o.userData.c3.arms[0].hand:o.userData.c3.head).getWorldPosition(hp);hx+=(hp.x-hx)*.25;hy+=(hp.y+dy-hy)*.25;hz+=(hp.z-hz)*.25;if(T<.05){hx=hp.x;hy=hp.y+dy;hz=hp.z}
    cam.position.set(hx+Math.sin(az)*dk,hy+.05,hz+Math.cos(az)*dk);cam.lookAt(hx,hy,hz)}   // dekat wajah: kamera mengikuti kepala tokoh berbadan baru
  else{const d=bd===2?6.2:5.2;cam.position.set(cx+Math.sin(az)*d,1.35,cz+Math.cos(az)*d);cam.lookAt(cx,.62,cz);}
  const w=canvas.clientWidth,h=canvas.clientHeight;if(canvas.width!==Math.round(w*R.getPixelRatio()))R.setSize(w,h,false);if(window.__sebelumRender)window.__sebelumRender();if(!window.__tanpaRender)R.render(S,cam)}
const playB=document.getElementById('play'),scrub=document.getElementById('scrub'),tt=document.getElementById('tt');
playB.onclick=()=>{playing=!playing;playB.setAttribute('aria-pressed',playing);playB.textContent=playing?'⏸ Jeda':'▶ Putar'};
scrub.oninput=()=>{t=T=scrub.value/1000*total()};
document.querySelectorAll('[data-sp]').forEach(b=>b.onclick=()=>{sp=+b.dataset.sp;document.querySelectorAll('[data-sp]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
document.getElementById('look').onchange=e=>{look=e.target.value};document.getElementById('az').onchange=e=>{az=+e.target.value};document.getElementById('bd').onchange=e=>{bd=+e.target.value};document.getElementById('jr').onchange=e=>{jr=+e.target.value};document.getElementById('pg').onchange=e=>{pg=+e.target.value};document.getElementById('sk').onchange=e=>{sk=e.target.value;if(sk&&pg!==2){pg=2;document.getElementById('pg').value='2'}};
document.querySelectorAll('.rak').forEach(r=>r.onclick=e=>{const b=e.target.closest('button');if(b)pick(b.dataset.k)});
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;if(playing){t+=dt*sp;T+=dt*sp;if(t>total()){t=INFO[cur].j==='sekali'?0:t-total();if(INFO[cur].j==='sekali')T=0}}draw();scrub.value=Math.round(t/total()*1000);tt.textContent=Math.min(t,INFO[cur].d).toFixed(2)+' / '+INFO[cur].d.toFixed(2)+' dtk';requestAnimationFrame(loop)}
pick(Object.keys(INFO)[0]);requestAnimationFrame(loop);
window.__galeri={c3(){return tokoh(look,1).userData.c3},grup(){return tokoh(look,1)},benda(){return pgA&&BENDA[pgA]&&BENDA[pgA].visible?BENDA[pgA]:null},badan(v){bd=v},tembusBenda(){return tokoh(look,1).userData.c3.tembusBenda()},sikap(v){sk=v;pg=v?2:pg},pegang(){return tokoh(look,1).userData.c3.ukurPegang()},pick,seek(x){playing=false;t=T=x;draw()},names:Object.keys(INFO),info:INFO,total,wajah(){return g.userData.c3.faceCv.toDataURL()},tembus(){return g.userData.c3.tembus()},condong(){const c=g.userData.c3,v=new THREE.Vector3(0,0,1);g.updateMatrixWorld(true);return v.transformDirection(c.head.matrixWorld).y},ukur(){const c=g.userData.c3,v=new THREE.Vector3(),o=[];g.updateMatrixWorld(true);for(const n of [c.arms[0].hand,c.arms[1].hand,c.arms[0].el,c.arms[1].el,c.legs[0].sh,c.legs[1].sh,c.legs[0].ft,c.legs[1].ft,c.head]){if(!n)continue;n.getWorldPosition(v);o.push(v.x,v.y,v.z)}return o}};
}
</script></body></html>`;
fs.mkdirSync(path.join(ROOT, 'dist'), { recursive: true });
const out = path.join(ROOT, 'dist', 'gerak-mocap.html');
fs.writeFileSync(out, html);
console.log(out, (html.length / 1024).toFixed(0) + ' KB', Object.keys(lib).length + ' klip');
