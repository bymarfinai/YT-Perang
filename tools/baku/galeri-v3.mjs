#!/usr/bin/env node
/* Galeri Opa v3: semua klip mocap diputar di badan baru (assets/tokoh/opa-badan.glb, 21 tulang Mixamo) dengan data utuh assets/gerak/v3.
   Kepala = kepala engine (wajah 2D: ekspresi, bicara, kedip tetap jalan karena tokoh lama memutar klip yang sama di belakang layar).
   Penapak tanah dijalankan tiap frame: telapak & jari dekat tanah disejajarkan permukaan, badan diangkat bila sepatu tembus.
     node tools/cozyclay/galeri-mocap.mjs && node tools/baku/galeri-v3.mjs   → dist/opa-v3.html */
import fs from 'node:fs'; import path from 'node:path';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..'), rd = f => fs.readFileSync(path.join(ROOT, f));
const V3 = {}; for (const f of fs.readdirSync(path.join(ROOT, 'assets/gerak/v3'))) if (f.endsWith('.json')) { const j = JSON.parse(rd('assets/gerak/v3/' + f)); V3[j.nama] = j; }
let html = rd('dist/gerak-mocap.html').toString();
html = html.replace(/<title>[^<]*<\/title>/, '<title>Opa v3 gerak</title><meta name="claude:search" content="Galeri gerak 3D yang bisa diputar: Opa Jenderal dengan badan baru ber-rig 21 tulang memutar puluhan klip mocap (lari, tendang, bicara, kerja, perang). Pilih klip dan sudut kamera, tukar badan baru dan lama. Mirip penampil animasi karakter atau pustaka gerak.">');
const js = `<script>${rd('engine/three-gltf.iife.min.js')}</script><script>window.__V3=${JSON.stringify(V3)};window.__GLB3="${rd('assets/tokoh/opa-badan.glb').toString('base64')}";</script>
<script>(async()=>{const T=window.__T,sel=document.getElementById('v3'),bd=document.getElementById('bd'),lk=document.getElementById('look');
if(bd.value!=='1'){bd.value='1';bd.dispatchEvent(new Event('change'))}lk.value='host';lk.dispatchEvent(new Event('change'));await new Promise(r=>setTimeout(r,300));
const bin=Uint8Array.from(atob(__GLB3),c=>c.charCodeAt(0)).buffer,g=await new Promise((r,j)=>new T.GLTFLoader().parse(bin,'',r,j)),M=g.scene,sk=1.95/840;M.scale.setScalar(sk);__S.add(M);{const hl=new T.HemisphereLight('#fff8ec','#8a7a62',1.6),dl=new T.DirectionalLight('#ffffff',1.6);dl.position.set(-2,4,3);__S.add(hl,dl)}   // bahan galeri lama matcap (tak terpengaruh lampu)
const grad=new T.DataTexture(new Uint8Array([150,150,150,255,255,255,255,255]),2,1,T.RGBAFormat);grad.needsUpdate=true;grad.minFilter=grad.magFilter=T.NearestFilter;
const ink=new T.MeshBasicMaterial({color:'#1a1714',side:T.BackSide});ink.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <skinning_vertex>','#include <skinning_vertex>\\n transformed += normalize(objectNormal) * 2.6;')};
const W={Pita0:'#c0302f',Pita1:'#f2efe8',Pita2:'#2f7a4a',Pita3:'#e3bf55',Pita4:'#2c5aa0',Pita5:'#c0302f',Teropong:'#2a2a2e',Kaca:'#6b7b8c',Kulit:'#f6f3ec',Celana:'#283a63',Mantel:'#34497a',Emas:'#e3bf55',Merah:'#c0302f',Syal:'#f7f4ee',Sabuk:'#1f1a1c',Sepatu:'#2a2426',Sol:'#141112'},B={},bot=[];
M.traverse(o=>{if(o.isBone)B[o.name]=o;if(o.isSkinnedMesh&&!o.userData.ink){if(/^Kepala/.test(o.name)){o.visible=false;return}o.material=new T.MeshToonMaterial({color:new T.Color(W[o.material.name]||'#888'),gradientMap:grad});o.frustumCulled=false;o.castShadow=true;
 const h=new T.SkinnedMesh(o.geometry,ink);h.userData.ink=1;h.bind(o.skeleton,o.bindMatrix);h.frustumCulled=false;o.parent.add(h);if(/^Bot/.test(o.name))bot.push(o)}});
M.updateMatrixWorld(true);const rest={};for(const n in B)rest[n]={q:B[n].quaternion.clone(),w:B[n].getWorldQuaternion(new T.Quaternion())};const hip0=B.Hips.position.clone();
// kepala engine → tulang Head
const C0=__galeri.c3(),H=C0.head;H.parent.remove(H);__S.add(H);H.scale.setScalar(sk);H.position.set(0,0,0);H.rotation.set(0,0,0);H.updateMatrixWorld(true);
{const bb=new T.Box3().setFromObject(C0.tk||H),c=bb.getCenter(new T.Vector3());H.position.set(-c.x,686*sk-c.y,-c.z);H.updateMatrixWorld(true);B.Head.attach(H)}
const HL={p:H.position.clone(),q:H.quaternion.clone(),s:H.scale.clone()};
// tangan engine (sarung, jari yang bisa menggenggam) → tulang RightHand/LeftHand; arms[0] = kanan tokoh (−x)
const TG=C0.arms.map((A,i)=>{const h=A.hand,bn=B[(i?'Left':'Right')+'Hand'];h.parent.remove(h);__S.add(h);h.scale.setScalar(sk);h.rotation.set(0,0,0);h.position.copy(bn.getWorldPosition(new T.Vector3()));h.updateMatrixWorld(true);bn.attach(h);
 return{h,p:h.position.clone(),q:h.quaternion.clone(),s:h.scale.clone()}});
// klip tanpa data v3 (8 klip dasar CozyClay): salin pose tokoh lama (yang memutar klip itu di belakang layar) sendi per sendi
const PETA=[['Hips',C0.hip],['Spine1',C0.torso],['Neck',C0.neck],...C0.arms.flatMap((A,i)=>{const s=i?'Left':'Right';return[[s+'Shoulder',A.cl],[s+'Arm',A.sh],[s+'ForeArm',A.el],[s+'Hand',A.el]]}),
 ...C0.legs.flatMap((l,i)=>{const s=i?'Left':'Right';return[[s+'UpLeg',l.th],[s+'Leg',l.sh],[s+'Foot',l.ft]]})].filter(x=>x[1]);
const urutB=Object.keys(B).sort((a,b)=>{const d=o=>{let n=0;for(let x=B[o];x;x=x.parent)n++;return n};return d(a)-d(b)});
const wq=o=>o.getWorldQuaternion(new T.Quaternion()),wp=o=>o.getWorldPosition(new T.Vector3()),qa=new T.Quaternion(),qb=new T.Quaternion(),v=new T.Vector3();
window.__tanahOpa=window.__tanahOpa||{tinggi:(x,z)=>0,normal:(x,z)=>new T.Vector3(0,1,0)};   // medan: datar di galeri; episode bisa menggantinya
function pasang(){const k=window.__kini,c=k&&__V3[k.kl],baru=true,gg=__galeri.grup();M.visible=baru;H.visible=baru;
 gg.traverse(o=>{if(o.isMesh)o.visible=!baru});if(!baru)return;
 if(!c){salin(gg);tapak();return}
 let f=k.w*c.fps;const n=c.n;if(c.jenis==='sekali')f=Math.min(n-1,Math.max(0,f));else f=((f%n)+n)%n;const a=Math.floor(f),b2=c.jenis==='sekali'?Math.min(n-1,a+1):(a+1)%n,u=f-a;
 c.tulang.forEach((t,i)=>{const A=c.q[a],Bq=c.q[b2];qa.set(A[i*4],A[i*4+1],A[i*4+2],A[i*4+3]);qb.set(Bq[i*4],Bq[i*4+1],Bq[i*4+2],Bq[i*4+3]);B[t].quaternion.copy(qa).slerp(qb,u)});
 const pa=c.p[a],pb=c.p[b2];v.set(pa[0]+(pb[0]-pa[0])*u,pa[1]+(pb[1]-pa[1])*u,pa[2]+(pb[2]-pa[2])*u);
 gg.updateMatrixWorld(true);M.quaternion.copy(gg.getWorldQuaternion(new T.Quaternion()));const g0=gg.getWorldPosition(new T.Vector3());M.position.set(c.jenis==='siklus'?g0.x:0,0,c.jenis==='siklus'?g0.z:0);
 M.updateMatrixWorld(true);B.Hips.position.copy(B.Hips.parent.worldToLocal(M.localToWorld(v.clone())));M.updateMatrixWorld(true);
 tapak()}
function tapak(){
 // penapak: telapak & jari dekat tanah → sejajar permukaan; lalu angkat bila sepatu tembus
 const SOL=29.6*sk,TN=window.__tanahOpa;for(const s of['Left','Right'])for(const t of[s+'Foot',s+'ToeBase']){const bn=B[t],q=wq(bn),up=new T.Vector3(0,1,0).applyQuaternion(q.clone().multiply(rest[t].w.clone().invert())),ank=wp(B[s+'Foot']),ball=wp(B[s+'ToeBase']);
  const gy=TN.tinggi(ball.x,ball.z),h=(t.endsWith('Foot')?Math.min(ank.y-SOL,ball.y):ball.y)-gy,w=1-Math.min(1,Math.max(0,h/(40*sk)));if(w<=0)continue;
  const fix=new T.Quaternion().setFromUnitVectors(up.normalize(),TN.normal(ball.x,ball.z)),qn=new T.Quaternion().slerp(fix,w).multiply(q);bn.quaternion.copy(wq(bn.parent).invert().multiply(qn));bn.updateMatrixWorld(true)}
 M.updateMatrixWorld(true);let mn=1e9;for(const o of bot){o.skeleton.update();const P=o.geometry.attributes.position;for(let i=0;i<P.count;i+=3){o.getVertexPosition(i,v);o.localToWorld(v);mn=Math.min(mn,v.y-TN.tinggi(v.x,v.z))}}
 if(mn<0){const hp=wp(B.Hips);hp.y-=mn;B.Hips.position.copy(B.Hips.parent.worldToLocal(hp));M.updateMatrixWorld(true)}
 H.position.copy(HL.p);H.quaternion.copy(HL.q);H.scale.copy(HL.s);H.updateMatrixWorld(true);for(const t of TG){t.h.position.copy(t.p);t.h.quaternion.copy(t.q);t.h.scale.copy(t.s);t.h.updateMatrixWorld(true)}
 const k=window.__kini,cap=document.getElementById('cap');if(cap)cap.dataset.v3=k&&__V3[k.kl]?'Opa v3 · mocap utuh':'Opa v3 · pose disalin dari klip lama'}
function salin(gg){gg.updateMatrixWorld(true);const qg=gg.getWorldQuaternion(new T.Quaternion()),qgi=qg.clone().invert();M.quaternion.copy(qg);const g0=gg.getWorldPosition(new T.Vector3());M.position.set(g0.x,0,g0.z);M.updateMatrixWorld(true);
 const qM=M.getWorldQuaternion(new T.Quaternion()),map=new Map(PETA);
 for(const t of urutB){const bn=B[t],src=map.get(t),qw=src?wq(src).multiply(qgi).multiply(qM).multiply(rest[t].w):wq(bn.parent).multiply(rest[t].q);bn.quaternion.copy(wq(bn.parent).invert().multiply(qw));bn.updateMatrixWorld(true)}
 B.Hips.position.copy(B.Hips.parent.worldToLocal(C0.hip.getWorldPosition(new T.Vector3())));M.updateMatrixWorld(true)}
window.__sebelumRender=()=>{try{pasang()}catch(e){console.log('v3',e.message)}};   // dipanggil galeri tepat sebelum render (tanpa jeda satu frame)
})()</script><style>#cap::after{content:attr(data-v3);display:block;color:#f2c94c;font-size:13px}</style>`;
html = html.replace('</body>', js + '</body>');
const out = path.join(ROOT, 'dist/opa-v3.html'); fs.writeFileSync(out, html); console.log(out, (html.length / 1048576).toFixed(1) + ' MB', Object.keys(V3).length + ' klip v3');
