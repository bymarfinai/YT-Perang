#!/usr/bin/env node
/* Pratinjau banding gerak: kiri = gerak lama (tracker + pose 2D di putC3), kanan = klip CozyClay (assets/gerak/<nama>.json).
   Lintasan akar sama persis, jadi yang beda hanya gerak tubuh. Jejak kaki (titik saat telapak menapak) + angka "luncur"
   menunjukkan seberapa jauh telapak bergeser selagi menapak.
     node tools/cozyclay/banding.mjs opa-masuk-tunjuk   → dist/gerak-banding-opa-masuk-tunjuk.html (satu file, offline) */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const nama = process.argv[2] || 'opa-masuk-tunjuk';
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const data = rd(`assets/gerak/${nama}.json`);

const html = `<!DOCTYPE html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Banding gerak · ${nama}</title>
<meta name="claude:search" content="Pratinjau banding animasi tokoh 3D kartun: dua panel vertikal berdampingan memutar adegan yang sama, kiri gerak lama dan kanan gerak hasil retarget. Bisa diputar, dijeda, digeser, diperlambat, dan menampilkan jejak kaki serta angka luncur telapak. Mirip pemutar before/after untuk animasi karakter.">
<style>
  :root{--bg:#1d1a17;--fg:#f3ead8;--mut:#b9ad97;--acc:#f2c94c}
  *{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font:15px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
  main{max-width:860px;margin:0 auto;padding:16px}
  h1{font-size:19px;margin:4px 0 2px}p.sub{margin:0 0 12px;color:var(--mut);font-size:14px}
  .duo{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  figure{margin:0;background:#000;border-radius:10px;overflow:hidden;position:relative}
  canvas{display:block;width:100%;aspect-ratio:9/16}
  figcaption{position:absolute;left:0;right:0;top:0;padding:8px 10px;background:linear-gradient(#000a,#0000);font-weight:600;font-size:14px}
  figcaption small{display:block;font-weight:400;color:var(--mut);font-size:12px}
  .luncur{position:absolute;left:8px;bottom:8px;background:#000b;border-radius:6px;padding:4px 8px;font-size:12px;font-variant-numeric:tabular-nums}
  .bar{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:12px 0}
  button{background:#3a342d;color:var(--fg);border:1px solid #5a5147;border-radius:8px;padding:8px 12px;font:inherit;min-height:40px;cursor:pointer}
  button[aria-pressed=true]{background:var(--acc);color:#1d1a17;border-color:var(--acc)}
  button:focus-visible,input:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
  input[type=range]{flex:1;min-width:180px;accent-color:var(--acc);height:40px}
  .t{font-variant-numeric:tabular-nums;color:var(--mut);min-width:92px;text-align:right}
  ul{color:var(--mut);font-size:13.5px;padding-left:18px;margin:6px 0}
</style></head><body><main>
<h1>Gerak Opa: lama vs CozyClay</h1>
<p class="sub">Adegan uji "Opa masuk lalu menunjuk". Lintasan dan waktu sama persis; yang beda hanya gerak tubuh.</p>
<div class="duo">
  <figure><canvas id="cA" aria-label="Gerak lama"></canvas><figcaption>Sebelum<small>tracker + pose 2D (engine sekarang)</small></figcaption><div class="luncur" id="lA"></div></figure>
  <figure><canvas id="cB" aria-label="Gerak CozyClay"></canvas><figcaption>Sesudah<small>klip CozyClay, di-retarget ke chars3d</small></figcaption><div class="luncur" id="lB"></div></figure>
</div>
<div class="bar">
  <button id="play" aria-pressed="true">⏸ Jeda</button>
  <input id="scrub" type="range" min="0" max="1000" value="0" aria-label="Geser waktu">
  <span class="t" id="tt">0.00 dtk</span>
</div>
<div class="bar">
  <button data-sp="1" aria-pressed="true">1×</button><button data-sp=".5" aria-pressed="false">0,5×</button><button data-sp=".25" aria-pressed="false">0,25×</button>
  <button id="jejak" aria-pressed="true">Jejak kaki</button>
</div>
<ul>
  <li><b>Jejak kaki</b>: titik muncul tiap frame telapak menapak tanah. Telapak yang diam = satu titik; yang meluncur = garis.</li>
  <li><b>Luncur</b>: total geser telapak selagi menapak (makin kecil makin baik).</li>
  <li>Efek layar (bloom, butiran, dll.) sengaja tidak dipakai di pratinjau ini.</li>
</ul>
</main>
<script>${rd('engine/three.iife.min.js')}</script>
<script>${rd('engine/chars.js')}</script>
<script>${rd('engine/chars3d.js')}</script>
<script>
const GERAK = ${data};
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const clipAt = YTChars3D.clip(GERAK);
const FPS = GERAK.fps, N = GERAK.f.length, DUR = N / FPS + .8;
const tPoint = (GERAK.tangan.handL.find(h=>h[1]==='point')||[1e9])[0]/FPS, tDown = (GERAK.tangan.handL.filter(h=>h[1]==='mitt').pop()||[1e9])[0]/FPS;
const camPos = new THREE.Vector3(-.1, 1.45, 6.9), camAt = new THREE.Vector3(-.35, .9, -.5);
function blink(t){return (t%3.3)<.11?1:0}
// --- pose lama: blend antisipasi seperti DIRECT.antic di story-template ---
function backOut(x){const c=1.70158;x=clamp(x,0,1);return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)}
function anticK(u){if(u<=0)return 0;if(u>=1)return 1;if(u<.22){const k=u/.22;return -.14*k*k*(3-2*k)}return -.14+1.14*backOut((u-.22)/.78)}
const REST={armL:[.12,.1],armR:[.25,.2]}, POINT={armL:[1.5,.1],armR:[.25,.2]};
function oldSt(t){let a=REST,b=REST,t0=0;if(t>=tDown){a=POINT;b=REST;t0=tDown}else if(t>=tPoint){a=REST;b=POINT;t0=tPoint}
  const k=anticK((t-t0)/.42),mix=(x,y)=>x.map((v,i)=>v+(y[i]-v)*k);
  return {expr:'smirk',armL:mix(a.armL,b.armL),armR:mix(a.armR,b.armR),handL:t>=tPoint&&t<tDown+.1?'point':'mitt',handR:'baton',blink:blink(t)}}

function makeView(canvas, mode){
  const R = new THREE.WebGLRenderer({canvas, antialias:true}); R.setPixelRatio(Math.min(2,devicePixelRatio)); R.outputColorSpace=THREE.SRGBColorSpace;
  const S = new THREE.Scene(); S.background = new THREE.Color('#e9dfca');
  const cam = new THREE.PerspectiveCamera(38, 9/16, .1, 60); cam.position.copy(camPos); cam.lookAt(camAt);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(30,30), new THREE.MeshBasicMaterial({color:'#cdbf9f'})); floor.rotation.x=-Math.PI/2; S.add(floor);
  const grid = new THREE.GridHelper(12, 24, '#b3a582', '#bfb190'); grid.position.y=.002; S.add(grid);
  // papan peta di kiri layar (sasaran tunjuk)
  const easel = new THREE.Group(); easel.position.set(-1.35,0,-1.05); easel.rotation.y=.55; S.add(easel);
  const wood = new THREE.MeshBasicMaterial({color:'#6b4f33'}); [[-.5],[.5]].forEach(([x])=>{const l=new THREE.Mesh(new THREE.BoxGeometry(.05,1.9,.05),wood);l.position.set(x,.95,0);easel.add(l)});
  const map = new THREE.Mesh(new THREE.BoxGeometry(1.15,.8,.03), new THREE.MeshBasicMaterial({color:'#d9c58f'})); map.position.set(0,1.45,.03); easel.add(map);
  const ink = new THREE.MeshBasicMaterial({color:'#7a3b2a'}); const arrow=new THREE.Mesh(new THREE.BoxGeometry(.5,.05,.01),ink); arrow.position.set(.05,1.45,.05); arrow.rotation.z=.4; easel.add(arrow);
  const g = new THREE.Group(), C = YTChars3D.make(THREE,'host',GERAK.tinggi,{hull:true}); g.add(C.root); S.add(g);
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(.32,24), new THREE.MeshBasicMaterial({color:'#000',transparent:true,opacity:.18,depthWrite:false})); shadow.rotation.x=-Math.PI/2; shadow.position.y=.004; S.add(shadow);
  const track = YTChars3D.tracker(.52*GERAK.tinggi/1.9);
  function pose(t){
    const K = clipAt(t), x=K.x, z=K.z, m = track(x,z,t), camY=Math.atan2(camPos.x-x,camPos.z-z);
    g.position.set(x,0,z); shadow.position.set(x,.004,z);
    let yaw;
    if(mode==='lama'){let d=m.dir-camY;d=Math.atan2(Math.sin(d),Math.cos(d));yaw=camY+clamp(d,-.62,.62)*Math.min(1,m.vv*1.4)}
    else yaw=K.yaw;
    g.rotation.y=yaw;
    const headYaw=clamp(Math.atan2(Math.sin(camY-yaw),Math.cos(camY-yaw))*.45,-.5,.5);
    if(mode==='lama') C.pose({t,ph:m.ph,vv:m.vv,q:m.q,ant:0,headYaw,st:oldSt(t)});
    else C.pose({t,ph:m.ph,vv:m.vv,q:0,ant:0,headYaw,clip:K,st:{expr:'smirk',handL:K.tangan.handL,handR:K.tangan.handR,blink:blink(t)}});
  }
  // jejak kaki: titik tumit & ujung jari tiap telapak (bukan pergelangan: pergelangan ikut bergerak saat telapak berguling)
  const v=new THREE.Vector3(), pts=[], steps=[]; let luncur=0;
  const SOL=[new THREE.Vector3(0,-26,-22),new THREE.Vector3(0,-26,50)];   // satuan kartu, di grup telapak (lihat chars3d: kotak sol)
  pose(-5);
  const lows=[];
  for(let f=0;f<N;f++){pose(f/FPS);g.updateMatrixWorld(true);lows.push(C.legs.map(l=>SOL.map(s=>l.ft.localToWorld(s.clone()))))}
  const yMin=Math.min(...lows.flat(2).map(p=>p.y)), prev={};
  lows.forEach((feet,f)=>feet.forEach((sol,i)=>sol.forEach((p,j)=>{const key=i+'-'+j,on=p.y<yMin+.012;
    if(on){if(j===0||!prev[i+'-0']){pts.push(p.x,.006,p.z,i);steps.push(f)}if(prev[key])luncur+=Math.hypot(p.x-prev[key].x,p.z-prev[key].z);prev[key]=p}else prev[key]=null})));
  const pg=new THREE.BufferGeometry(), pos=new Float32Array(pts.length/4*3), col=new Float32Array(pts.length/4*3);
  for(let k=0;k<pts.length/4;k++){pos.set([pts[4*k],pts[4*k+1],pts[4*k+2]],3*k);col.set(pts[4*k+3]?[.12,.35,.85]:[.85,.2,.15],3*k)}
  pg.setAttribute('position',new THREE.BufferAttribute(pos,3));pg.setAttribute('color',new THREE.BufferAttribute(col,3));
  const P=new THREE.Points(pg,new THREE.PointsMaterial({size:.035,vertexColors:true,depthWrite:false}));S.add(P);
  function resize(){const w=canvas.clientWidth,h=canvas.clientHeight;if(canvas.width!==Math.round(w*R.getPixelRatio()))R.setSize(w,h,false)}
  return {luncur, render(t,show){resize();pose(t);const fr=t*FPS;let c=0;while(c<steps.length&&steps[c]<=fr)c++;pg.setDrawRange(0,c);P.visible=show;R.render(S,cam)}};
}
const A=makeView(document.getElementById('cA'),'lama'), B=makeView(document.getElementById('cB'),'clip');
document.getElementById('lA').textContent='Luncur telapak: '+(A.luncur*100).toFixed(0)+' cm';
document.getElementById('lB').textContent='Luncur telapak: '+(B.luncur*100).toFixed(0)+' cm';
let t=0, playing=true, sp=1, show=true, last=performance.now();
const playB=document.getElementById('play'), scrub=document.getElementById('scrub'), tt=document.getElementById('tt');
playB.onclick=()=>{playing=!playing;playB.setAttribute('aria-pressed',playing);playB.textContent=playing?'⏸ Jeda':'▶ Putar'};
scrub.oninput=()=>{t=scrub.value/1000*DUR};
document.querySelectorAll('[data-sp]').forEach(b=>b.onclick=()=>{sp=+b.dataset.sp;document.querySelectorAll('[data-sp]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
const jb=document.getElementById('jejak');jb.onclick=()=>{show=!show;jb.setAttribute('aria-pressed',show)};
function loop(now){const dt=Math.min(.1,(now-last)/1000);last=now;if(playing){t+=dt*sp;if(t>DUR)t=0;scrub.value=Math.round(t/DUR*1000)}
  tt.textContent=t.toFixed(2)+' dtk';A.render(t,show);B.render(t,show);requestAnimationFrame(loop)}
requestAnimationFrame(loop);
window.__seek=x=>{playing=false;t=x;A.render(t,show);B.render(t,show)};
</script></body></html>`;
fs.mkdirSync(path.join(ROOT, 'dist'), { recursive: true });
const out = path.join(ROOT, 'dist', `gerak-banding-${nama}.html`);
fs.writeFileSync(out, html);
console.log(out, (html.length / 1024).toFixed(0) + ' KB');
