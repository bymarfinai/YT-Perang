#!/usr/bin/env node
/* Galeri gerak tokoh ber-rig Mixamo (mis. infantri hasil Tripo) memakai engine/gerak-lapis.js:
   semua klip assets/gerak/v3 + gerak bersenjata assets/gerak/senjata.json, dengan pilihan lapisan aktif / mentah.
     node tools/tripo/galeri-tripo.mjs --model <tokoh.glb> [--senapan <senapan.glb>] [--out dist/gerak-tripo.html]
   GLB tokoh & senapan dibaca dari luar repo (hasil Tripo belum masuk aset). */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const KLIP = (arg('klip', '') || '').split(',').filter(Boolean), MODEL = arg('model'), SENAPAN = arg('senapan'), OUT = path.resolve(ROOT, arg('out', 'dist/gerak-tripo.html'));
if (!MODEL) { console.error('pakai: --model <tokoh.glb> [--senapan <senapan.glb>]'); process.exit(1); }

const V3 = {}, INFO = {};
for (const f of fs.readdirSync(path.join(ROOT, 'assets/gerak/v3')).sort()) {
  if (!f.endsWith('.json')) continue; const j = JSON.parse(rd('assets/gerak/v3/' + f)); delete j.sumber; V3[j.nama] = j;
  let s = {}; try { s = JSON.parse(rd('assets/gerak/src/mocap/' + f)); } catch {}
  INFO[j.nama] = { k: s.kelompok || 'lain', c: s.catatan || '' };
}
const SJ = JSON.parse(rd('assets/gerak/senjata.json')), BERSENJATA = {};
for (const [n, v] of Object.entries(SJ)) { if (n === '_') continue; if (!V3[v.dasar]) { console.warn('lewati (klip dasar tidak ada di v3):', n, v.dasar); continue; } BERSENJATA[n] = v; INFO['⚔' + n] = { k: 'senjata', c: v.catatan || '' }; }
for (const f of KLIP) INFO['tripo:' + path.basename(f, '.glb')] = { k: 'tripo', c: 'Gerak asli Tripo untuk rig ini (tanpa pindah gerak, tanpa lapisan).' };
for (const f of KLIP) { const b = 'tripo:' + path.basename(f, '.glb'); if (!/walk/.test(b)) continue;
  for (const asal of ['patroli', 'jalan-sandang']) if (SJ[asal]) { const n = 'tripo-' + asal; BERSENJATA[n] = { ...SJ[asal], dasar: b }; INFO['⚔' + n] = { k: 'tripo', c: 'Jalan asli Tripo + lapisan senjata (sikap seperti ' + asal + ').' }; } }
const KEL = [['tripo', 'Tripo asli'], ['senjata', 'Bersenjata'], ['perang', 'Aksi perang'], ['lokomosi', 'Lokomosi'], ['kerja', 'Kerja'], ['kerumunan', 'Kerumunan & emosi'], ['bola', 'Sepak bola'], ['lain', 'Lain']];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const opsi = KEL.map(([k, judul]) => { const isi = Object.keys(INFO).filter(n => INFO[n].k === k); if (!isi.length) return '';
  return `<optgroup label="${esc(judul)} (${isi.length})">` + isi.map(n => `<option value="${esc(n)}">${esc(n.replace(/^⚔/, ''))}</option>`).join('') + '</optgroup>'; }).join('');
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
<p>Model dan rig dari Tripo (standar Mixamo). Gerak dari pustaka mocap kita, dipindah ke rig ini lewat <code>engine/gerak-lapis.js</code>, lalu dirapikan berlapis: kontak kaki, senapan dan tangan, dan lengan tidak masuk badan. Seret untuk memutar kamera.</p></header>
<div class="bar">
<label for="k">Gerak</label><select id="k">${opsi}</select>
<label for="ly">Lapisan</label><select id="ly"><option value="1">Disempurnakan</option><option value="0">Mentah (hanya dipindah)</option></select>
<button id="p" aria-pressed="true">⏸ Jeda</button>
<label for="sp">Kecepatan</label><select id="sp"><option value="1">1×</option><option value="0.5">0,5×</option><option value="0.25">0,25×</option></select>
<button id="tl" aria-pressed="false">Tulang</button></div>
<div id="info" aria-live="polite"></div><div id="ukur"></div>
<canvas id="v" aria-label="Pratinjau 3D tokoh"></canvas>
<script>${rd('engine/three.iife.min.js')}</script><script>${rd('engine/three-gltf.iife.min.js')}</script>
<script>${rd('engine/gerak-lapis.js')}</script>
<script>window.__D={V3:${JSON.stringify(V3)},SJ:${JSON.stringify(BERSENJATA)},INFO:${JSON.stringify(INFO)},RANGKA:${rd('assets/gerak/rangka-opa.json')}};
window.__G="${b64(MODEL)}";window.__K=${JSON.stringify(Object.fromEntries(KLIP.map(f => ['tripo:' + path.basename(f, '.glb'), b64(f)])))};window.__S=${SENAPAN ? '"' + b64(SENAPAN) + '"' : 'null'};</script>
<script>
(async()=>{const T=THREE,GL=YTGerakLapis,D=__D,cv=document.getElementById('v');
const Rn=new T.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:true});Rn.outputColorSpace=T.SRGBColorSpace;Rn.setPixelRatio(Math.min(2,devicePixelRatio));
const S=new T.Scene();S.background=new T.Color('#e9dfc9');S.add(new T.HemisphereLight('#fff8ec','#8a7a62',1.7));const dl=new T.DirectionalLight('#fff',1.7);dl.position.set(-2,4,3);S.add(dl);
const lt=new T.Mesh(new T.PlaneGeometry(60,60),new T.MeshLambertMaterial({color:'#d6c7a6'}));lt.rotation.x=-Math.PI/2;S.add(lt);
const muat=b=>new Promise((r,j)=>new T.GLTFLoader().parse(Uint8Array.from(atob(b),c=>c.charCodeAt(0)).buffer,'',r,j));
const g=await muat(__G),M=g.scene;S.add(M);M.traverse(o=>{if(o.isMesh){o.frustumCulled=false;o.material.side=T.DoubleSide}});   // mesh Tripo: sebagian sisi (mis. panel samping tas) normalnya terbalik, jadi dirender dua sisi
const MX=new T.AnimationMixer(M),KL={};for(const [n,b] of Object.entries(__K)){const g2=await muat(b);KL[n]=MX.clipAction(g2.animations[0])}
const R=GL.rig(T,M),SR=GL.sumber(T,D.RANGKA),PD=GL.pemindah(R,SR,{acuan:D.V3['jalan-gagah']}),k=R.k;
// senapan: pembungkus SN (origin gagang, +y laras, +z atas), isi GLB Tripo (panjang 1 satuan = 1,12 m)
const SN=new T.Group();S.add(SN);let TS=null;
if(__S){const gs=await muat(__S);TS=new T.Group();TS.scale.setScalar(1.12/k);gs.scene.rotation.x=Math.PI/2;gs.scene.position.set(0,.25,-.08);TS.add(gs.scene);SN.add(TS)}
else{const m=new T.Mesh(new T.BoxGeometry(.04/k,1.12/k,.06/k),new T.MeshLambertMaterial({color:'#6b4a2b'}));m.position.y=.28/k;SN.add(m)}
const kilat=new T.Mesh(new T.SphereGeometry(.05/k,10,8),new T.MeshBasicMaterial({color:'#ffd36a'}));kilat.scale.set(.8,1.8,.8);kilat.position.set(0,.9/k,.02/k);SN.add(kilat);
const sk=new T.SkeletonHelper(M);sk.material.depthTest=false;sk.visible=false;S.add(sk);
let kl='',c=null,j=null,dur=1,t=0,jalan=true,sp=1,LY=1,maks={};
const pilih=n=>{kl=n;MX.stopAllAction();const sj0=D.SJ[n.replace(/^⚔/,'')];if(sj0&&KL[sj0.dasar]){const a=KL[sj0.dasar];c={jenis:'siklus',tripo:a};a.play();dur=a.getClip().duration;j=GL.jadwal(sj0.sikap,dur,{});t=0;maks={};document.getElementById('info').innerHTML='<b>'+n.replace(/^⚔/,'')+'</b> · '+dur.toFixed(1)+' dtk<br>'+D.INFO[n].c;return}if(KL[n]){c={jenis:'siklus',tripo:KL[n]};KL[n].play();dur=KL[n].getClip().duration;j=null;t=0;maks={};document.getElementById('info').innerHTML='<b>'+n+'</b> · '+dur.toFixed(1)+' dtk<br>'+D.INFO[n].c;return}
 const sj=D.SJ[n.replace(/^⚔/,'')];c=D.V3[sj?sj.dasar:n];dur=(c.jenis==='sekali'?c.n-1:c.n)/c.fps;j=sj?GL.jadwal(sj.sikap,dur,{laju:sj.laju&&sj.laju>1?sj.laju:undefined}):null;t=0;maks={};
 const i=D.INFO[n];document.getElementById('info').innerHTML='<b>'+n.replace(/^⚔/,'')+'</b> · '+dur.toFixed(1)+' dtk'+(sj?' · dasar: '+sj.dasar+' + sikap senjata':'')+(i&&i.c?'<br>'+i.c.replace(/</g,'&lt;'):'')};
const ks=document.getElementById('k');ks.onchange=()=>pilih(ks.value);
document.getElementById('ly').onchange=e=>{LY=+e.target.value;maks={}};document.getElementById('sp').onchange=e=>sp=+e.target.value;
const pb=document.getElementById('p');pb.onclick=()=>{jalan=!jalan;pb.setAttribute('aria-pressed',jalan);pb.textContent=jalan?'⏸ Jeda':'▶ Putar'};
const tl=document.getElementById('tl');tl.onclick=()=>{sk.visible=!sk.visible;tl.setAttribute('aria-pressed',sk.visible)};
let hasil=null;
// AnimationMixer hanya menulis tulang yang nilainya berubah sejak tulisan terakhirnya. Tulang yang sudah dikoreksi lapisan harus
// dikembalikan dulu ke pose klip, kalau tidak koreksinya menumpuk (paling terlihat saat dijeda).
let polos=null;const tlg=Object.values(R.B),pulih=()=>{if(polos)tlg.forEach((b,i)=>{b.position.copy(polos[i][0]);b.quaternion.copy(polos[i][1])})},simpan=()=>{polos=tlg.map(b=>[b.position.clone(),b.quaternion.clone()])};
function pose(tt){const sekali=c.jenis==='sekali',tc=sekali?Math.min(tt%(dur+1),dur):tt%dur;
 if(c.tripo){const pasang=x=>{pulih();MX.setTime(x);simpan();const h=R.B.Hips;h.position.x=R.rest.Hips.p.x;h.position.z=R.rest.Hips.p.z;M.updateMatrixWorld(true)};if(LY&&!c.tripo._kal)c.tripo._kal=GL.kalibrasiTelapak(R,pasang,dur);pasang(tc);if(LY){GL.turunkan(R,c.tripo._kal.lantai);GL.terapKalibrasi(R,c.tripo._kal);GL.telapak(R)}}else PD.terap(c,tc,{tanah:!!LY});let s=null;SN.visible=!!j;kilat.visible=false;
 if(j){const st=j.pada(tc);st.t=tc;s=GL.senjata(R,SN,st);kilat.visible=!!(s&&s.kilat)}
 const tb=LY?GL.tabrak(R,{sisi:j?[]:['Left','Right']}):null;M.updateMatrixWorld(true);
 const u=GL.ukur(R,{senjata:s,sn:SN});u.kokang=!!(s&&s.kokang>=0);u.t=+tc.toFixed(2);hasil=u;return u}
const fmt=(n,v,bat,lbl)=>'<span class="'+(v>bat?'buruk':'ok')+'">'+lbl+' '+v+' cm</span>';
function tulisUkur(u){for(const x of ['lenganMasuk','kakiTembus'])maks[x]=Math.max(maks[x]||0,u[x]);if(u.genggam)maks.genggam=Math.max(maks.genggam||0,...u.genggam);if(u.senapanKepala!=null)maks.kepala=Math.min(maks.kepala??99,u.senapanKepala);
 document.getElementById('ukur').innerHTML='Angka mutu (terburuk sejauh diputar): '+[fmt(0,+(maks.lenganMasuk||0).toFixed(1),1.5,'lengan masuk badan'),fmt(0,+(maks.kakiTembus||0).toFixed(1),1.5,'kaki tembus tanah'),maks.genggam!=null?fmt(0,+maks.genggam.toFixed(1),3,'tangan ke gagang'):'',maks.kepala!=null?'<span class="'+(maks.kepala<12?'buruk':'ok')+'">senapan ke pusat kepala '+maks.kepala.toFixed(1)+' cm</span>':''].filter(Boolean).join(' · ')}
let az=.6,el=.12,drag=null;cv.onpointerdown=e=>{drag=[e.clientX,e.clientY,az,el];cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(!drag)return;az=drag[2]-(e.clientX-drag[0])/150;el=Math.max(-.2,Math.min(1.2,drag[3]+(e.clientY-drag[1])/200))};cv.onpointerup=()=>drag=null;
const cam=new T.PerspectiveCamera(30,1,.01,200),clk=new T.Clock(),hp=new T.Vector3();
const loop=()=>{const dt=Math.min(.1,clk.getDelta());if(jalan)t+=dt*sp;const u=pose(t);tulisUkur(u);
 const w=cv.clientWidth,h=cv.clientHeight;if(cv.width!==Math.round(w*Rn.getPixelRatio()))Rn.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();
 R.B.Hips.getWorldPosition(hp);const d=(window.__zd||4.8)/k*Math.max(1,1/cam.aspect),cy=(window.__zy||.92)/k;cam.position.set(hp.x+Math.sin(az)*Math.cos(el)*d,cy+Math.sin(el)*d,hp.z+Math.cos(az)*Math.cos(el)*d);if(window.__fokus){const f=R.B[window.__fokus].getWorldPosition(new T.Vector3());cam.position.add(f.clone().sub(new T.Vector3(hp.x,cy,hp.z)));cam.lookAt(f)}else cam.lookAt(hp.x,cy,hp.z);Rn.render(S,cam);requestAnimationFrame(loop)};
pilih(ks.value='⚔angkat-bidik-tembak');
window.__daftar=Object.keys(D.INFO);window.__pilih=n=>{ks.value=n;pilih(n)};window.__set=(tt,a)=>{jalan=false;t=tt;if(a!==undefined)az=a;return pose(tt)};window.__lapis=v=>{LY=v;document.getElementById('ly').value=v};
window.__sendi=()=>{const o={};for(const n of ['LeftHand','RightHand','LeftFoot','RightFoot','Head','LeftForeArm','RightForeArm'])o[n]=R.B[n].getWorldPosition(new T.Vector3()).multiplyScalar(k);return o};window.__M=M;window.__R=R;window.__SR=SR;window.__sol=(()=>{const sm=R.sm,g=sm.geometry,si=g.attributes.skinIndex,sw=g.attributes.skinWeight,nb=sm.skeleton.bones.map(b=>GL.nm(b.name)),ids=[];
 for(let i=0;i<g.attributes.position.count;i++){let w=0;for(let c=0;c<4;c++)if(/Foot|Toe/.test(nb[si.getComponent(i,c)]))w+=sw.getComponent(i,c);if(w>.5)ids.push(i)}
 const v=new T.Vector3(),pk=ids.filter((_,i)=>i%3===0);return()=>{sm.skeleton.update();let m=1e9;for(const i of pk){sm.getVertexPosition(i,v);v.applyMatrix4(sm.matrixWorld);if(v.y<m)m=v.y}return m*k*100}})();window.__dur=()=>dur;window.__sekali=()=>c.jenis==='sekali';window.__siap=1;loop()})();
</script></body></html>`;
fs.mkdirSync(path.dirname(OUT), { recursive: true }); fs.writeFileSync(OUT, html);
console.log(OUT, (html.length / 1048576).toFixed(1) + ' MB', Object.keys(V3).length + ' klip +', Object.keys(BERSENJATA).length, 'bersenjata');
