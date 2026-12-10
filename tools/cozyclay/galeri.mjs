#!/usr/bin/env node
/* Galeri gerak CozyClay: tiap bagian diputar berdampingan, kiri = engine sekarang, kanan = window.GERAK_CC (pustaka assets/gerak).
   Fungsi tokoh (char3D, putC3, gesturCC, putKlip) DIAMBIL LANGSUNG dari engine/story-template.html → yang tampil = yang dipakai episode.
     node tools/cozyclay/galeri.mjs   → dist/gerak-galeri.html (satu file, offline) */
import fs from 'node:fs';
import path from 'node:path';
import { gerakLib } from '../lib.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const tpl = rd('engine/story-template.html');
const a = tpl.indexOf('function char3D('), b = tpl.indexOf('function showC(');
if (a < 0 || b < a) throw new Error('blok tokoh 3D tidak ditemukan di story-template.html');
const engineTokoh = tpl.slice(a, b);

const html = `<!DOCTYPE html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Galeri gerak tokoh: lama vs CozyClay</title>
<meta name="claude:search" content="Galeri animasi tokoh 3D kartun berdampingan: kiri gerak lama, kanan gerak hasil CozyClay. Empat bagian (jalan di berbagai kecepatan, diam bernapas, transisi gestur, Opa masuk dan keluar) bisa diputar, dijeda, digeser dan diperlambat, dengan jejak kaki dan angka luncur telapak.">
<style>
  /* VOICE: ruang review animator, tenang dan teknis. IDEA: meja banding dua monitor. PICTURE: dua panggung vertikal 9:16.
     COLOUR: arang hangat + kuning kapur (aksen tombol aktif). TYPE: system-ui. LAYOUT: tab bagian, dua panggung, bar kontrol, catatan. */
  :root{color-scheme:dark;--bg:#1b1916;--panel:#26231f;--fg:#f3ead8;--mut:#b8ad98;--acc:#f2c94c;--line:#3d3832}
  *{box-sizing:border-box;min-width:0}body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
  main{max-width:900px;margin:0 auto;padding:16px}
  h1{font-size:22px;line-height:1.15;margin:4px 0 4px}p.sub{margin:0 0 12px;color:var(--mut);font-size:15px}
  .tabs{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}
  button{background:var(--panel);color:var(--fg);border:1px solid var(--line);border-radius:8px;padding:8px 12px;font:inherit;font-size:15px;min-height:44px;cursor:pointer}
  button[aria-pressed=true]{background:var(--acc);color:#1b1916;border-color:var(--acc);font-weight:600}
  button:focus-visible,input:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
  .duo{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}
  figure{margin:0;background:#000;border-radius:10px;overflow:hidden;position:relative}
  canvas{display:block;width:100%;aspect-ratio:9/16}
  figcaption{position:absolute;inset:0 0 auto 0;padding:8px 10px;background:linear-gradient(#000b,#0000);font-weight:600;font-size:14px}
  figcaption small{display:block;font-weight:400;color:var(--mut);font-size:13px}
  .met{position:absolute;left:8px;bottom:8px;background:#000c;border-radius:6px;padding:4px 8px;font-size:13px;font-variant-numeric:tabular-nums}
  .bar{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:10px 0}
  input[type=range]{flex:1;min-width:160px;accent-color:var(--acc);height:44px}
  .t{font-variant-numeric:tabular-nums;color:var(--mut);min-width:84px;text-align:right}
  .note{background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:10px 14px;color:var(--mut);font-size:15px}
  .note b{color:var(--fg)}
  @media (prefers-reduced-motion:reduce){*{scroll-behavior:auto}}
</style></head><body><main>
<h1>Galeri gerak tokoh: lama vs CozyClay</h1>
<p class="sub">Kode tokoh sama persis dengan engine episode; kiri saklar mati, kanan <code>GERAK_CC</code> menyala.</p>
<div class="tabs" role="tablist" id="tabs"></div>
<div class="duo">
  <figure><canvas id="cA" aria-label="Gerak lama"></canvas><figcaption>Sebelum<small>engine sekarang</small></figcaption><div class="met" id="mA"></div></figure>
  <figure><canvas id="cB" aria-label="Gerak CozyClay"></canvas><figcaption>Sesudah<small>pustaka CozyClay</small></figcaption><div class="met" id="mB"></div></figure>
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
<div class="note" id="note"></div>
</main>
<script>${rd('engine/three.iife.min.js')}</script>
<script>${rd('engine/chars.js')}</script>
<script>${rd('engine/chars3d.js')}</script>
<script>window.GERAK_LIB=${gerakLib()};</script>
<script>
{
// ---- global minimal yang dipakai blok tokoh engine ----
var camera=null, LASTR={shot:{id:'galeri'}};
function blinkAt(t){return (t%3.3)<.11?1:0}
function shadowAt(){}
${engineTokoh}
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)), sm=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
// ---- bagian ----
const LOOKS=[['host',1.95],['officer',1.9],['engineer',1.85],['suit',1.85]];
// aksi: klip CozyClay (kanan) vs cara episode lama (kiri, fungsi lama(t) → {y, st})
// aksi: klip CozyClay (kanan) vs cara episode lama (kiri). seq = [[klip, t0], …] (klip terakhir yang t0-nya sudah lewat dipakai);
// lama(t) → {y, st} meniru cara episode sekarang; prop = perabot sederhana (kursi/meja) dalam satuan X Bot × skala tokoh
const ST0={armL:[.15,.12],armR:[.15,.12]};
const AKSI_GRUP=[
 {k:'aksi1',label:'Tiarap · jongkok',note:'<b>Tiarap</b> (003 "para jenderal tiarap", 006 penembak): lama = tokoh berdiri ditenggelamkan ke tanah. <b>Jongkok</b> (009 petak umpet): lama = badan diturunkan menembus lantai. <b>Intip</b> (022 mengintip lewat lubang): lama = berdiri tegak, mata 26 cm di atas lubang.',
  cast:[{l:'officer',h:1.9,seq:[['tiarap',1]],expr:'shock',lama:t=>{const d=Math.max(0,Math.min(1,(t-.8)*3));return{y:-d*1.6,st:{armL:[2.4,.4],armR:[2.4,.4],handL:'open',handR:'open'}}}},
   {l:'engineer',h:1.85,seq:[['jongkok',1]],expr:'focus',lama:t=>{const d=Math.max(0,Math.min(1,(t-1)*2));return{y:-.7*d}}},
   {l:'suit',h:1.85,seq:[['intip',1]],expr:'focus',lama:t=>({st:{armR:[1.2,.3],fwdR:1,handR:'open'}})}]},
 {k:'aksi2',label:'Duduk',note:'<b>Duduk</b> (010 menulis surat, 013 tawanan main, 016/022 di meja, 008 juru sandi): lama = berdiri di samping kursi/meja, pena bergerak sendiri. CozyClay: duduk ke kursi di belakangnya, lalu <b>menulis</b> / <b>mengetik</b>, lalu berdiri lagi (klip duduk diputar mundur).',
  cast:[{l:'scholar',h:1.85,seq:[['duduk',.8],['duduk-tulis',2.6],['duduk<',6.2]],expr:'focus',prop:'kursi+meja',lama:t=>({st:{armR:[.5,.9],fwdR:.6}})},
   {l:'officer',h:1.9,seq:[['duduk',1.1],['duduk-ketik',2.9],['duduk<',6.4]],expr:'focus',prop:'kursi+meja',lama:t=>({st:{armL:[.3,.6],armR:[.3,.6],fwdL:1.2,fwdR:1.2}})}]},
 {k:'aksi3',label:'Angkat · gali',note:'<b>Angkat</b> (001 balok, 016 kursi, 022 karung tanah): lama = barang melayang sendiri. <b>Pikul</b> (002 empat orang mengangkat tank tiup): lama = lengan diangkat, tank melayang. <b>Gali</b> (022 terowongan): lama = badan tegak, lengan memompa.',
  cast:[{l:'engineer',h:1.85,seq:[['angkat',1]],expr:'focus',prop:'kotak',lama:t=>({})},
   {l:'officer',h:1.9,seq:[['pikul',1]],expr:'focus',lama:t=>({st:{armL:[2.75,.2],armR:[2.75,.2]}})},
   {l:'suit',h:1.85,seq:[['gali',.6]],expr:'focus',lama:t=>({st:{armL:[.6+Math.sin(t*6)*.3,.8],armR:[.6+Math.sin(t*6)*.3,.8],fwdL:.6,fwdR:.6}})}]},
 {k:'aksi4',label:'Lempar · kaget · hormat',note:'<b>Lempar</b> (003 Opa melempar remot): lama = remot terbang dari tangan yang diam. <b>Loncat kaget</b> (018 peluru nyaris kena kaki): lama = badan memantul naik-turun 3×/dtk dengan kaki lurus. <b>Hormat</b> (006 mayor, 015 naik pangkat).',
  cast:[{l:'host',h:1.95,seq:[['lempar',1.2],['lempar',3.6]],expr:'smirk',lama:t=>({})},
   {l:'officer',h:1.9,seq:[['loncat-kaget',1.2],['loncat-kaget',4]],expr:'shock',lama:t=>({y:t>1.2&&t<3?Math.abs(Math.sin(9*t))*.35:0,st:{armL:[1.6,.3],armR:[1.6,.3]}})},
   {l:'engineer',h:1.85,seq:[['hormat',1.4]],expr:'neutral',lama:t=>({st:t>1.4?{armR:[1.4,2.2],handR:'open'}:{}})}]},
 {k:'aksi5',label:'Tepuk · tawa · bidik',note:'<b>Tepuk tangan</b> (019): lama = lengan naik ke samping berayun seperti jungkat-jungkit, telapak tak bertemu. <b>Tertawa</b> (014 jenderal): lama = kepal diam + senyum. <b>Teropong</b> (002/005/006 pengintai). <b>Berlutut membidik</b> (006 penembak Lewis): lama = berdiri di samping senapan rendah.',
  cast:[{l:'scholar',h:1.85,seq:[['tepuk',1]],expr:'happy',lama:t=>{const c=Math.sin(t*16)*.25;return{st:{armR:[1.7+c,1],armL:[1.7-c,1],fwdL:.5,fwdR:.5,handL:'open',handR:'open'}}}},
   {l:'officer',h:1.9,seq:[['tertawa',1]],expr:'happy',lama:t=>({st:{armL:[.3,.4],armR:[.3,.4],handL:'fist',handR:'fist'}})},
   {l:'engineer',h:1.85,seq:[['teropong',1]],expr:'focus',lama:t=>({st:{armL:[2.6,2.6],armR:[2.6,2.6]}})},
   {l:'suit',h:1.85,seq:[['berlutut-bidik',1]],expr:'focus',lama:t=>({st:{handR:'fist',armR:[.4,.3]}})}]}];
const SEC_AKSI=Object.fromEntries(AKSI_GRUP.map(G=>[G.k,{label:G.label,dur:7.4,cam:[0,1.6,G.cast.length>3?10.5:8.6],at:[0,.7,-.4],note:G.note,
  cast:()=>G.cast.map((a,i)=>({...a,lane:i})),
  pos:(c,t)=>({x:(c.lane-(G.cast.length-1)/2)*(G.cast.length>3?.95:1.05),z:-.5+(c.lane%2)*.35,st:{expr:c.expr||'neutral',...ST0}})}]));
const SEC={
 jalan:{label:'Jalan',dur:6.5,cam:[-.3,2.4,9.5],at:[-.3,.6,-1.2],
  note:'<b>Jalan</b>: empat tokoh berjalan menyerong ke arah kamera di empat kecepatan (0,5 / 0,8 / 1,1 / 1,5 m/s), berhenti, lalu jalan lagi. CozyClay: siklus jalan dengan fase dari jarak tempuh, jadi telapak menapak di kecepatan berapa pun; di atas ±1,3 m/s otomatis pindah ke siklus jalan cepat. Angka <b>luncur</b> = total geser telapak selagi menapak (makin kecil makin nancap); <b>menapak</b> = porsi waktu telapak benar-benar di lantai (terlalu kecil = kaki melayang). Titik di lantai = jejak tapak.',
  cast:()=>LOOKS.map(([l,h],i)=>({l,h,lane:i})),
  pos:(c,t)=>{const v=[.5,.8,1.1,1.5][c.lane],dx=-.5,dz=.866,W=[[.4,3.0],[4.1,5.5]],r=.45;
    const trap=(a,b)=>{if(t<=a)return 0;const L=b-a,u=Math.min(t,b)-a;return u<r?v*u*u/(2*r):u<=L-r?v*(u-r/2):v*(L-r)-v*(L-u)*(L-u)/(2*r)};
    const tot=W.reduce((s,[a,b])=>s+v*(b-a-r),0),d=W.reduce((s,[a,b])=>s+trap(a,b),0),ex=-1.2+c.lane*.95,ez=1.0;
    return {x:ex-dx*(tot-d),z:ez-dz*(tot-d),st:{expr:'neutral'}}}},
 diam:{label:'Diam',dur:8,cam:[0,1.35,5.2],at:[0,.95,-.3],
  note:'<b>Diam</b>: tokoh berdiri mendengarkan. Lama: ayunan sinus kecil. CozyClay: lapisan diam (napas 3,8 dtk, berat badan pindah kaki tiap 5,6 dtk, kepala bergeser), fase berbeda per tokoh supaya tidak bergerak serempak.',
  cast:()=>LOOKS.slice(1).map(([l,h],i)=>({l,h,lane:i})),
  pos:(c,t)=>({x:-1.25+c.lane*1.25,z:-.4+(c.lane%2)*.3,st:{expr:['neutral','focus','deadpan'][c.lane],armL:[.15,.12],armR:[.15,.12]}})},
 gestur:{label:'Gestur',dur:11.2,cam:[0,1.3,5.6],at:[0,1.05,-.2],
  note:'<b>Gestur</b>: pose ganti tiap 1,4 dtk (tunjuk, turun, buka tangan, kepal naik, dua tangan naik, tangan ke kepala). Pose akhir sama persis; CozyClay hanya mengubah perpindahannya: ancang-ancang, bahu dulu lalu siku menyusul, lewat sedikit, mengendap, badan ikut. Lama: pose langsung berganti.',
  cast:()=>[{l:'officer',h:1.9,lane:0},{l:'scholar',h:1.85,lane:1}],
  pos:(c,t)=>{const P=[{},{armL:[1.5,.1],handL:'point'},{},{armR:[1.4,.5],handR:'open'},{armR:[1.6,1.6],handR:'fist'},{armL:[2.6,.3],armR:[2.6,.3],handL:'open',handR:'open',expr:'shock'},{armL:[2.6,2.3]},{}];
    const k=Math.min(P.length-1,Math.floor(Math.max(0,t-.4+c.lane*.35)/1.4));return {x:c.lane?.75:-.75,z:0,st:{expr:'neutral',armL:[.15,.12],armR:[.15,.12],...P[k]}}}},
 opa:{label:'Opa masuk/keluar',dur:9.5,cam:[0,1.45,6.4],at:[-.2,1.0,-.4],
  note:'<b>Opa</b>: Lama: muncul dengan pop (skala), hilang mendadak. CozyClay: berjalan masuk menyerong dari kanan-belakang (wajah tetap terlihat), berhenti, badan berputar ke kamera, menunjuk, lalu berjalan keluar ke kiri-depan.',
  cast:()=>[{l:'host',h:1.95,lane:0,opa:1}],
  pos:(c,t)=>({x:.2,z:0,st:{expr:'smirk',handR:'baton',armR:[.25,.2],...(t>4.4&&t<6.6?{armL:[1.5,.1],handL:'point'}:{armL:[.12,.1]})}})}
};
Object.assign(SEC,SEC_AKSI);
function makeView(canvas,cc){
  const R=new THREE.WebGLRenderer({canvas,antialias:true});R.setPixelRatio(Math.min(2,devicePixelRatio));R.outputColorSpace=THREE.SRGBColorSpace;
  const S=new THREE.Scene();S.background=new THREE.Color('#e9dfca');
  const cam=new THREE.PerspectiveCamera(38,9/16,.1,80);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(40,40),new THREE.MeshBasicMaterial({color:'#cdbf9f'}));floor.rotation.x=-Math.PI/2;S.add(floor);
  const grid=new THREE.GridHelper(16,32,'#b3a582','#c2b494');grid.position.y=.002;S.add(grid);
  const pg=new THREE.BufferGeometry(),pts=new THREE.Points(pg,new THREE.PointsMaterial({size:.035,vertexColors:true,depthWrite:false}));S.add(pts);
  let cast=[],sec=null,trail=[],luncur=0,prev={},base={},run={},nF=0,nOn=0;
  const SOL=[new THREE.Vector3(0,-26,-22),new THREE.Vector3(0,-26,50)];
  function setSec(k){sec=SEC[k];cast.forEach(c=>S.remove(c.g));window.__c3n=0;cast.forEach(c=>(c.props||[]).forEach(m=>S.remove(m)));cast=sec.cast().map(c=>{const g=char3D(c.l,c.h);S.add(g);const props=[],sk=g.userData.c3.skala;
      const box=(w,h,d,at,col)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w*sk,h*sk,d*sk),new THREE.MeshBasicMaterial({color:col}));m.geometry.translate(0,h*sk/2,0);m.userData.at=at;S.add(m);props.push(m)};
      if(c.prop&&c.prop.includes('kursi')){box(.42,.42,.4,[0,0,-.42],'#7a5a3a');box(.42,.5,.05,[0,.42,-.62],'#6b4d31')}
      if(c.prop&&c.prop.includes('meja')){const T=posisiTangan(g,c.seq[1][0]),hy=(T.y-.035)/sk,mz=T.maju/sk,w=Math.max(.9,T.lebar/sk+.5);   // meja diukur dari tangan tokoh
        box(w,.04,.5,[0,hy-.04,mz],'#8a6a45');for(const sx of [-1,1])for(const dz of [-.2,.2])box(.05,hy-.04,.05,[sx*(w/2-.05),0,mz+dz],'#6b4d31')}
      if(c.prop==='kotak')box(.4,.3,.3,[0,0,.46],'#a8844f');
      return {...c,g,props}});
    cam.position.set(...sec.cam);cam.lookAt(...sec.at);trail=[];luncur=0;prev={};base={};run={};nF=0;nOn=0;pg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(30000),3));pg.setAttribute('color',new THREE.BufferAttribute(new Float32Array(30000),3));pg.setDrawRange(0,0)}
  function draw(t,seq){window.GERAK_CC=cc;camera=cam;
    cast.forEach(c=>{const P=sec.pos(c,t);
      if(c.seq){const cy=Math.atan2(cam.position.x-P.x,cam.position.z-P.z);
        if(c.props)c.props.forEach(m=>{const sk=c.g.userData.c3.skala,q=m.userData.at;m.position.set(P.x+(Math.sin(cy)*q[2]+Math.cos(cy)*q[0])*sk,q[1]*sk,P.z+(Math.cos(cy)*q[2]-Math.sin(cy)*q[0])*sk);m.rotation.y=cy});
        if(cc){let e=null;for(const q of c.seq)if(t>=q[1])e=q;if(!e)e=c.seq[0];putKlip(c.g,e[0],e[1],P.x,P.z,P.st,t,0)}
        else{const o=c.lama?c.lama(t):{};putC3(c.g,P.x,P.z,{...P.st,...(o.st||{})},t,o.y||0,true)}
        if(c.prop==='kotak'&&c.props[0]&&cc&&t>c.seq[0][1]+1.05){const b=c.props[0],C3=c.g.userData.c3;c.g.updateMatrixWorld(true);const a=C3.handPos(0),h=C3.handPos(1);b.position.set((a.x+h.x)/2,(a.y+h.y)/2-.15*C3.skala,(a.z+h.z)/2)}
        return}
      if(c.opa){if(cc)putKlip(c.g,t<6.6?'opa-masuk-kanan':'opa-keluar-kiri',t<6.6?.2:6.9,P.x,P.z,P.st,t);
        else{const on=t>.6&&t<7.6;c.g.visible=on;if(on){putC3(c.g,P.x,P.z,P.st,t,0,true);c.g.scale.setScalar(Math.max(.01,Math.min(1,(t-.6)/.25)))}}return}
      putC3(c.g,P.x,P.z,P.st,t,0,true)});
    if(seq&&sec===SEC.jalan){const pos=pg.attributes.position,col=pg.attributes.color;let n=pg.drawRange.count;
      // menapak = titik telapak terendah ≤ 6 mm di atas tinggi diamnya, bertahan ≥ 4 frame; luncur = geser datar titik itu selama menapak
      cast.forEach((c,i)=>{c.g.updateMatrixWorld(true);c.g.userData.c3.legs.forEach((l,j)=>{const P=SOL.map(s=>l.ft.localToWorld(s.clone())),key=i+'-'+j,lo=P[0].y<P[1].y?0:1,p=P[lo];
        if(base[key]==null)base[key]=Math.min(P[0].y,P[1].y);const on=p.y<base[key]+.006;run[key]=on?(run[key]||0)+1:0;nF++;
        if(run[key]>=4){nOn++;if(n<9990){pos.setXYZ(n,p.x,.006,p.z);col.setXYZ(n,j?.12:.85,j?.35:.2,j?.85:.15);n++}if(prev[key]&&prev[key].lo===lo)luncur+=Math.hypot(p.x-prev[key].x,p.z-prev[key].z);prev[key]={x:p.x,z:p.z,lo}}else prev[key]=null})});
      pg.setDrawRange(0,n);pos.needsUpdate=col.needsUpdate=true}
    const w=canvas.clientWidth,h=canvas.clientHeight;if(canvas.width!==Math.round(w*R.getPixelRatio()))R.setSize(w,h,false);R.render(S,cam)}
  return {setSec,draw,get luncur(){return luncur},get tapak(){return nF?nOn/nF:0},reset(){trail=[];luncur=0;prev={};run={};nF=0;nOn=0;pg.setDrawRange(0,0)},pts};
}
const A=makeView(document.getElementById('cA'),false),B=makeView(document.getElementById('cB'),true);
let cur='jalan',t=0,playing=true,sp=1,show=true,last=performance.now(),lastT=-1;
const tabs=document.getElementById('tabs');tabs.innerHTML=Object.entries(SEC).map(([k,s])=>'<button role="tab" data-k="'+k+'" aria-pressed="'+(k===cur)+'">'+s.label+'</button>').join('');
function pick(k){cur=k;t=0;lastT=-1;A.setSec(k);B.setSec(k);document.getElementById('note').innerHTML=SEC[k].note;tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));met()}
tabs.onclick=e=>{const k=e.target.dataset&&e.target.dataset.k;if(k)pick(k)};
function met(){const on=cur==='jalan';document.getElementById('mA').textContent=on?'Luncur saat menapak: '+(A.luncur*100).toFixed(0)+' cm · menapak '+Math.round(A.tapak*100)+'%':'';document.getElementById('mB').textContent=on?'Luncur saat menapak: '+(B.luncur*100).toFixed(0)+' cm · menapak '+Math.round(B.tapak*100)+'%':''}
const playB=document.getElementById('play'),scrub=document.getElementById('scrub'),tt=document.getElementById('tt');
playB.onclick=()=>{playing=!playing;playB.setAttribute('aria-pressed',playing);playB.textContent=playing?'⏸ Jeda':'▶ Putar'};
scrub.oninput=()=>{t=scrub.value/1000*SEC[cur].dur};
document.querySelectorAll('[data-sp]').forEach(b=>b.onclick=()=>{sp=+b.dataset.sp;document.querySelectorAll('[data-sp]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
const jb=document.getElementById('jejak');jb.onclick=()=>{show=!show;jb.setAttribute('aria-pressed',show)};
function step(dt){if(playing){t+=dt*sp;if(t>SEC[cur].dur){t=0}}
  const seq=t>lastT&&t-lastT<.2;if(!seq){A.reset();B.reset()}
  A.pts.visible=B.pts.visible=show;A.draw(t,seq);B.draw(t,seq);lastT=t;scrub.value=Math.round(t/SEC[cur].dur*1000);tt.textContent=t.toFixed(2)+' dtk';met()}
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;step(dt);requestAnimationFrame(loop)}
pick('jalan');requestAnimationFrame(loop);
window.__galeri={pick,seek(x){playing=false;t=x;step(0)},run(k,x){pick(k);playing=false;t=0;lastT=-1;for(let q=0;q<=x;q+=1/30){t=q;step(0)}return [A.luncur,B.luncur,A.tapak,B.tapak]}};
}
</script></body></html>`;
fs.mkdirSync(path.join(ROOT, 'dist'), { recursive: true });
const out = path.join(ROOT, 'dist', 'gerak-galeri.html');
fs.writeFileSync(out, html);
console.log(out, (html.length / 1024).toFixed(0) + ' KB');
