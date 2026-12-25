// 951 — [UJI KONSEP] Benteng Terakhir: tower defense, satu gelombang (60 dtk).
// Prototipe seri interaktif: komen = pilih menara + slot, like = koin, subs = prajurit di tembok, share = buka senjata era berikutnya.
// Musuh = 'Pasukan Kabut' fiktif (tanpa lambang). VO belum ada: voice.mp3 hening, words.json = timing ESTIMASI.
//@@SET
window.HOST3D=true;
CINE={light:{sun:1.4,hemi:.55,fill:.7,el:[14,24],exp:1.05},bloom:{amt:.4,th:1},grade:{split:.45,warm:.45,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.4,cool:.5},flash:'#ffe2b0',noHookFlash:true};
ENVOPT={particles:'ash',pN:60,birds:3,wind:.8,clouds:false};
TOWN.forEach(o=>o.visible=false);
makeGround({kind:'meadow',amp:1.2,hill:26,pads:[[0,-20,56]],tufts:260,rocks:40,seed:951});
// ---- jalur musuh: dari kabut di ujung lembah, berkelok ke gerbang ----
const PATH=new THREE.CatmullRomCurve3([V(-8,0,-64),V(-2,0,-50),V(12,0,-38),V(10,0,-24),V(-6,0,-16),V(-10,0,-4),V(-2,0,4),V(4,0,9),V(0,0,13.2)]);
const PLEN=PATH.getLength();
{const N=240,pos=[],idx=[],uv=[];for(let i=0;i<=N;i++){const u=i/N,p=PATH.getPointAt(u),tg=PATH.getTangentAt(u),nx=V(-tg.z,0,tg.x).normalize();const w=1.7+.25*Math.sin(u*31);
   [-1,1].forEach(k=>{pos.push(p.x+nx.x*w*k,.12,p.z+nx.z*w*k);uv.push(k<0?0:1,u*PLEN/3)})}
 for(let i=0;i<N;i++){const a=i*2;idx.push(a,a+2,a+1,a+1,a+2,a+3)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 const road=mesh(g,new THREE.MeshStandardMaterial({map:rep(TX.sand,1,1),color:'#9a7a56',roughness:1,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2}),false,true);road.userData.noclip=1;scene.add(road)}
makeMist([{c:V(-6,0,-60),r:[34,10],n:26,s:[8,18],y:[.4,6],op:.55,drift:1.2},{c:V(0,0,-80),r:[120,30],n:20,s:[30,60],y:[2,20],op:.5}],{seed:951});
// ---- benteng: tembok batu + gerbang kayu + dua menara ujung ----
const GZ=15.5,WT=5;const stoneM=new THREE.MeshStandardMaterial({map:rep(TX.stone,6,1.5),color:'#a89c88',roughness:.95});
[[-9,18],[9,18]].forEach(([x,w])=>{const b=mesh(new THREE.BoxGeometry(14.6,WT,2.2),stoneM);b.position.set(x>0?x+.3:x-.3,WT/2,GZ+1.1);scene.add(b)});
{const top=mesh(new THREE.BoxGeometry(3.6,1.4,2.2),stoneM);top.position.set(0,WT-.7,GZ+1.1);scene.add(top);
 for(let x=-16;x<=16;x+=1.2){if(Math.abs(x)<1.3)continue;const m=mesh(new THREE.BoxGeometry(.7,.7,.5),stoneM);m.position.set(x,WT+.35,GZ+.2);scene.add(m)}
 [-16.6,16.6].forEach(x=>{const k=mesh(new THREE.CylinderGeometry(2.4,2.7,8,14),stoneM);k.position.set(x,4,GZ+1.1);scene.add(k);const r=mesh(new THREE.ConeGeometry(3,2.6,14),new THREE.MeshStandardMaterial({map:rep(TX.roof,2,1),color:'#7a3a2a',roughness:.8}));r.position.set(x,9.3,GZ+1.1);scene.add(r)})}
const gateD=[-1,1].map(k=>{const g=new THREE.Group();g.add(mesh(new THREE.BoxGeometry(1.6,3.5,.2).translate(-k*.8,1.75,0),new THREE.MeshStandardMaterial({map:rep(TX.wood,1,2),color:'#6a4628',roughness:.8})));
  [.8,2.6].forEach(y=>g.add(mesh(new THREE.BoxGeometry(1.6,.14,.24).translate(-k*.8,y,0),new THREE.MeshStandardMaterial({color:'#2a2622',metalness:.5,roughness:.5}))));g.position.set(k*1.6,0,GZ);scene.add(g);return g});
// ---- slot menara A–D (bantalan batu) ----
const SLOT={A:V(-13,0,-1),B:V(5,0,-17),C:V(-12,0,-26),D:V(7.5,0,4)};
const padGlow={};Object.entries(SLOT).forEach(([k,p])=>{const pd=mesh(new THREE.CylinderGeometry(1.9,2.1,.35,20),stoneM);pd.position.set(p.x,.17,p.z);scene.add(pd);
  const ring=mesh(new THREE.TorusGeometry(2.05,.07,8,40).rotateX(Math.PI/2),new THREE.MeshBasicMaterial({color:'#ffd21f',transparent:true,opacity:0,toneMapped:false}),false,false);ring.position.set(p.x,.4,p.z);ring.layers.set(L_FX);scene.add(ring);padGlow[k]=ring});
const towA=PK.watchtower({h:5});towA.position.copy(SLOT.A).setY(.34);scene.add(towA);
const towC=PK.watchtower({h:5});towC.position.copy(SLOT.C).setY(.34);scene.add(towC);
const cann=PK.oldCannon();cann.scale.setScalar(1.15);cann.position.copy(SLOT.B).setY(.34);scene.add(cann);   // x lokal = moncong
const cbase=mesh(new THREE.CylinderGeometry(1.6,1.8,.5,16),new THREE.MeshStandardMaterial({map:rep(TX.wood,2,1),color:'#6a4a2e'}));cbase.position.copy(SLOT.B).setY(.5);scene.add(cbase);
// ---- pasukan: musuh (instanced), prajurit penonton di tembok, Opa ----
const enSrc=char3D('kabut',1.8);redraw(enSrc,{expr:'stern',armL:[.2,.1],armR:[.5,.9],handR:'fist'});enSrc.visible=false;
const NE=26,EN=crowd3D(enSrc,NE);
const heavySrc=char3D('kabut',2.3,{dim:.6});redraw(heavySrc,{expr:'stern',armL:[.15,.1],armR:[.15,.1]});heavySrc.visible=false;const HV=crowd3D(heavySrc,7);
const gSrc=char3D('gi',1.78);redraw(gSrc,{expr:'stern',armL:[.15,.1],armR:[1.2,1.4],handR:'fist'});gSrc.visible=false;const GAR=crowd3D(gSrc,12);
const opa=char3D('host',1.95);scene.add(opa);
// ---- proyektil & efek ----
const balls=[...Array(4)].map(()=>{const b=mesh(new THREE.SphereGeometry(.22,12,10),new THREE.MeshStandardMaterial({color:'#2a2826',metalness:.6,roughness:.4}));b.visible=false;scene.add(b);return b});
const arrowsM=[...Array(10)].map(()=>{const g=new THREE.Group();g.add(mesh(new THREE.CylinderGeometry(.02,.02,.9,5).rotateZ(Math.PI/2),new THREE.MeshStandardMaterial({color:'#6a4a2e'})));g.add(mesh(new THREE.ConeGeometry(.05,.14,6).rotateZ(-Math.PI/2).translate(.5,0,0),new THREE.MeshStandardMaterial({color:'#8a8a8a',metalness:.6})));g.visible=false;scene.add(g);return g});
const FXP=fxPool(40);
const flashL=new THREE.PointLight('#ffb35a',0,18,1.6);scene.add(flashL);
// ---- HUD ----
const HUD=document.createElement('div');HUD.id='tdhud';HUD.innerHTML=`<style>#tdhud{position:absolute;inset:0;pointer-events:none;font-family:Poppins,sans-serif;color:#f6f0e0;z-index:6}
#tdhud .top{position:absolute;top:3.6%;left:4.5%;right:4.5%;display:flex;justify-content:space-between;align-items:flex-start;gap:2cqw}
#tdhud .wave{background:rgba(20,16,12,.72);border:.35cqw solid #ffd21f;border-radius:2cqw;padding:1.2cqw 2.4cqw;font-weight:900;font-size:4.4cqw;color:#ffd21f;letter-spacing:.04em}
#tdhud .res{display:flex;flex-direction:column;gap:1cqw;align-items:flex-end}
#tdhud .r{background:rgba(20,16,12,.72);border-radius:1.6cqw;padding:.8cqw 2cqw;font-weight:700;font-size:3.3cqw;display:flex;gap:1.6cqw}
#tdhud .r b{color:#ffd21f}
#tdhud .hp{width:30cqw;height:2.4cqw;border-radius:1.2cqw;background:#3a2a22;overflow:hidden;margin-top:.6cqw}#tdhud .hp i{display:block;height:100%;background:linear-gradient(90deg,#d9452e,#f2b33a)}
#tdhud .panel{position:absolute;left:8%;right:8%;top:24%;background:rgba(18,15,12,.86);border:.35cqw solid #ffd21f;border-radius:3cqw;padding:3.4cqw 4cqw;display:flex;flex-direction:column;gap:1.8cqw;opacity:0}
#tdhud .panel h3{margin:0;font-weight:900;font-size:5.4cqw;color:#ffd21f}
#tdhud .row{display:flex;justify-content:space-between;font-size:3.9cqw;font-weight:700}#tdhud .row span{color:#cfc4ae;font-weight:500}
#tdhud .ban{position:absolute;left:0;right:0;top:30%;text-align:center;font-weight:900;font-size:8cqw;color:#ffd21f;text-shadow:0 .7cqw 0 #000;opacity:0}
#tdhud .fact{position:absolute;left:8%;right:8%;top:20%;background:rgba(18,15,12,.82);border-radius:3cqw;padding:2.4cqw 3.4cqw;display:flex;gap:3cqw;align-items:center;opacity:0}
#tdhud .fact b{font-weight:900;font-size:9cqw;color:#ffd21f}#tdhud .fact span{font-size:3.7cqw;line-height:1.3}
#tdhud .lbl{position:absolute;width:8cqw;height:8cqw;margin:-4cqw 0 0 -4cqw;border-radius:50%;background:#ffd21f;color:#111;font-weight:900;font-size:4.8cqw;display:flex;align-items:center;justify-content:center;box-shadow:0 .5cqw 0 #8a6a00}
#tdhud .chips{position:absolute;top:71%;left:0;right:0;display:flex;justify-content:center;gap:4cqw;opacity:0}
#tdhud .chip{background:#ffd21f;color:#111;border-radius:2.4cqw;padding:2.2cqw 3.6cqw;font-weight:900;font-size:5cqw;box-shadow:0 .7cqw 0 #8a6a00}
</style><div class="top"><div class="wave" id="tdW">GELOMBANG 7</div><div class="res"><div class="r">KOIN <b id="tdK">420</b></div><div class="r">PRAJURIT <b id="tdP">12</b></div><div class="r" style="flex-direction:column;gap:.4cqw">GERBANG <b id="tdH">100%</b><div class="hp"><i id="tdHb" style="width:100%"></i></div></div></div></div>
<div class="panel" id="tdRep"><h3>LAPORAN BENTENG</h3><div class="row"><span>Like kemarin</span>+420 koin</div><div class="row"><span>Subscriber baru</span>+12 prajurit</div><div class="row"><span>Komen terbanyak</span>MERIAM di slot B</div><div class="row"><span>Share</span>era berikutnya 64%</div></div>
<div class="fact" id="tdF"><b>1453</b><span>Meriam raksasa dipakai menjebol tembok Konstantinopel.</span></div>
<div class="ban" id="tdB">GELOMBANG 7<br>SELAMAT!</div>
<div class="lbl" id="tdLA">A</div><div class="lbl" id="tdLB">B</div><div class="lbl" id="tdLC">C</div><div class="lbl" id="tdLD">D</div>
<div class="chips" id="tdCh"><div class="chip">D MERIAM</div><div class="chip">D PANAH API</div></div>`;
frame.style.containerType='inline-size';frame.appendChild(HUD);
const $=id=>HUD.querySelector('#'+id);

//@@STORY
MUSIC_MODE='march';PRESET_B='golden';
const PROPER=new Set(['konstantinopel']);const FIX={};
const t_hookEnd=A('laporan');
const TB={rep:A('laporan'),pil:A('pilihan'),mer:A('meriam'),fire:A('tembak'),fact:A('meriam',2),row:A('satu'),tapi:A('tapi'),pan:A('panah'),gate:A('gerbang'),h70:A('tujuh',2),h50:A('lima'),praj:A('prajurit',2),wv:A('tujuh',3),sel:A('selamat'),h40:A('gerbang',2),nx:A('tapi',2),del:A('delapan'),slotD:A('slot',3),kom:A('komen',2),nasib:A('nasib')};
const S=[[0,'hook'],[TB.rep,'report'],[TB.pil,'build'],[TB.fire,'fire'],[TB.fact,'fact'],[TB.row,'row'],[TB.tapi,'keep'],[TB.pan,'arrows'],[TB.gate,'gate'],[TB.praj,'wall'],[TB.wv,'clear'],[TB.nx,'next'],[TB.slotD,'slotd'],[TB.kom,'choose'],[END+5,'end']];
const HOST_SHOTS=[],FLASH_FWD=[],GLIDE={},IRIS=[],WHIPS=[];
const DIPS=[[TB.rep,'#0b0d14',.25]],FLASHES=[],IMPACTS=[[TB.row+.15,.06],[TB.gate,.05]];
// ---- simulasi gelombang (dihitung sekali; posisi = fungsi murni dari t) ----
const VEL=3,SPAWN=i=>-8+i*1.2,KILL=new Array(NE).fill(1e9),AT_GATE=new Array(NE).fill(1e9);
const uAt=(i,t)=>{const tt=Math.min(t,KILL[i]);return clamp((tt-SPAWN(i))*VEL/PLEN,-1,1)};
const enPos=(i,t)=>{const u=uAt(i,t);if(u<0)return null;const p=PATH.getPointAt(u),tg=PATH.getTangentAt(u),nx=V(-tg.z,0,tg.x).normalize();return p.addScaledVector(nx,((i*37)%7-3)*.32)};
const SHOTS=[],ARR=[];
{const near=(t,src,R,n,mu=2)=>{const c=[];for(let i=0;i<NE;i++){if(KILL[i]<=t)continue;const p=enPos(i,t);if(!p||uAt(i,t)>mu)continue;const d=p.distanceTo(src);if(d<R)c.push([uAt(i,t),i,p])}c.sort((a,b)=>b[0]-a[0]);return c.slice(0,n)};
 const cannT=[TB.fire+.15,TB.fire+2.6,TB.fact+3.2,TB.row-.55,TB.tapi+.6,TB.gate+.4,TB.h50+.3];
 const arrT=[];for(let t=TB.pan+.2;t<TB.wv;t+=.55)arrT.push(t);
 const ev=[...cannT.map(t=>['c',t]),...arrT.map((t,j)=>['a',t,j%2?SLOT.C:SLOT.A])].sort((a,b)=>a[1]-b[1]);
 for(const e of ev){if(e[0]==='c'){const hitT=e[1]+.7,lead=near(hitT,SLOT.B,40,1,.85)[0];if(!lead)continue;const tgt=lead[2];const vict=[];for(let i=0;i<NE;i++){if(KILL[i]<=hitT)continue;const p=enPos(i,hitT);if(p&&p.distanceTo(tgt)<(e[1]===TB.row-.55?3.6:2.4))vict.push(i)}vict.forEach(i=>KILL[i]=hitT);SHOTS.push({t:e[1],hit:hitT,p:tgt.clone()})}
   else{const hitT=e[1]+.45,c=near(hitT,e[2],24,1,.8)[0];if(!c)continue;KILL[c[1]]=hitT;ARR.push({t:e[1],hit:hitT,src:e[2].clone().add(V(0,5.6,0)),p:c[2].clone().add(V(0,1.2,0))})}}
 for(let i=0;i<NE;i++){const tg=SPAWN(i)+PLEN/VEL;if(tg<KILL[i]){AT_GATE[i]=tg;KILL[i]=Math.max(Math.min(KILL[i],TB.wv+.2),TB.praj+.6+((i*0.37)%1.6))}}}
// HP gerbang: mengikuti narasi (100 → 70 → 50 → 40)
const hpAt=t=>t<TB.gate?100:t<TB.h70?lerp(100,70,seg(t,TB.gate,TB.h70)):t<TB.h50?lerp(70,50,seg(t,TB.h70,TB.h50)):t<TB.h40?lerp(50,40,seg(t,TB.h50,TB.praj+.5)):40;
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:.55,pb:'golden',creep:0,pos:V(0,0,0),look:V(0,0,0)};
  const O=(a,b,l,f)=>{r.pos=P3(a,b,sp);r.look=V(...l);if(f)r.fov=f};
  switch(s.id){
    case 'hook': O([-1,1.4,-44],[-2,1.6,-41],[-6,1.6,-56],44);r.pos.add(CAM.shake(t,.015,1,2));r.focus=V(-6,1.5,-54);r.fstop=2.8;break;
    case 'report': O([2,44,GZ+26],[1,40,GZ+22],[0,0,-22],46);break;
    case 'build': O([SLOT.B.x+7,4,SLOT.B.z+8],[SLOT.B.x+5,3.4,SLOT.B.z+6],[SLOT.B.x,1,SLOT.B.z],40);r.focus=SLOT.B.clone();break;
    case 'fire': {const b=SLOT.B;r.pos=V(b.x+5,6.5,b.z+8);r.look=V(b.x-4,0,b.z-14);r.fov=50;if(lt<.4)r.pos.add(CAM.shake(t,.06,1,6))}break;
    case 'fact': {const a=lerp(.6,2.2,sp),b=SLOT.B;r.pos=V(b.x+Math.cos(a)*6,2.8,b.z+Math.sin(a)*6);r.look=V(b.x,1.2,b.z);r.fov=40;r.focus=b.clone()}break;
    case 'row': {const sh=SHOTS.find(x=>Math.abs(x.t-(TB.row-.55))<.01)||SHOTS[0];const q=sh?sh.p:V(0,0,-20);r.pos=V(q.x+9,3,q.z+9);r.look=V(q.x,1,q.z);r.fov=40;if(t>sh.hit&&t<sh.hit+.5)r.pos.add(CAM.shake(t,.08,1,8))}break;
    case 'keep': O([-2,30,GZ+14],[-1,28,GZ+10],[-2,0,-26],46);break;
    case 'arrows': O([SLOT.A.x+5,8,SLOT.A.z+9],[SLOT.A.x+6,7,SLOT.A.z+7],[-6,1,-10],46);break;
    case 'gate': O([10,9,GZ-15],[9,8.5,GZ-13],[0,1.5,GZ-1],46);if(t>TB.gate&&t<TB.h50+.6)r.pos.add(CAM.shake(t,.035,1,4));break;
    case 'wall': O([-5,6.4,GZ-5],[-4,6.2,GZ-4.2],[1,5.4,GZ+.6],44);break;
    case 'clear': O([0,26,GZ+20],[0,32,GZ+26],[0,0,-18],46);break;
    case 'next': O([-4,3,-34],[-4,3.2,-38],[-6,2.2,-58],38);r.focus=V(-6,2,-56);break;
    case 'slotd': O([SLOT.D.x+5,4.5,SLOT.D.z+6],[SLOT.D.x+3.5,3.6,SLOT.D.z+4.5],[SLOT.D.x,.6,SLOT.D.z],40);break;
    case 'choose': O([2,40,GZ+24],[2,44,GZ+28],[0,0,-20],46);break;
    default: O([0,30,40],[0,30,40],[0,0,0],40);
  }
  r.pos.add(CAM.hand(t,r.pos,r.look,.003,s.i));
  return {...r,shot:s};
}
const SUBJ={};const QA_OK={'*':[]};
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.wind(w,5,.6);S.steps(w,10,.45,.6,1);S.rumble(w,4,.5)}],[TB.rep,(S,w)=>S.paper(w)],[TB.mer,(S,w)=>{S.thud(w,.8);S.clang(w+.4,500,.3)}],
  [TB.praj,(S,w)=>S.cheer(w,1.8,.7)],[TB.sel,(S,w)=>{S.cheer(w,2.4,.9);S.horn&&S.horn(w,1)}],[TB.del,(S,w)=>{S.rumble(w,3,.8);S.steps(w,8,.6,.7,1)}],[TB.kom,(S,w)=>S.pop(w)],
];
// tembakan meriam & panah
SHOTS.forEach(sh=>SFX_EVENTS.push([sh.t,(S,w)=>S.bigGun(w)],[sh.hit,(S,w)=>{S.boom(w,.8);S.crowd(w,.6,.3)}]));
ARR.forEach((a,j)=>j%2||SFX_EVENTS.push([a.t,(S,w)=>S.whistle(w,.35,.25)]));
[TB.gate,TB.h70,TB.h50].forEach(t=>SFX_EVENTS.push([t,(S,w)=>{S.thud(w,1.2);S.crash(w+.1,.5)}]));
function ambience(t){return{engine:0,strain:0,beds:{wind:.3,crowd:t>TB.gate&&t<TB.wv?.4:.1}}}
//@@UPDATE
  const shS=shotAt(t);hostDo(t,shS,false,'point',false);FXP.reset();
  // musuh berjalan menyusuri jalur (badan memantul), tumbang saat kena, hilang setelahnya
  for(let i=0;i<NE;i++){const o=EN[i],K=KILL[i];const p=enPos(i,t);if(!p||t>K+1.1){o.visible=false;continue}o.visible=true;
    const tg=PATH.getTangentAt(Math.max(0,uAt(i,t)));const atG=t>AT_GATE[i];
    o.position.set(p.x,Math.abs(Math.sin(t*6+i))*.08*(t<K&&!atG?1:0),p.z);if(atG&&t<K)o.position.z=GZ-1.3-((i*13)%5)*.15,o.position.x=((i*29)%9-4)*.55;
    o.rotation.set(0,Math.atan2(tg.x,tg.z),0);if(atG)o.rotation.y=0;
    if(atG&&t<K)o.rotation.x=-Math.max(0,Math.sin(t*7+i))*.25;   // memukul gerbang
    if(t>K){const f=smoother(clamp((t-K)/.35));o.rotation.x=-f*1.45;o.position.y=-f*.1}
    o.updateMatrixWorld()}
  // musuh berzirah (gelombang 8) diam di kabut
  HV.forEach((o,j)=>{o.visible=sid==='next'||sid==='hook'&&false;o.position.set(-9+j*1.6,0,-58+Math.abs(j-3)*1.2);o.rotation.set(0,0,0);o.updateMatrixWorld()});
  // meriam: muncul saat dibangun (slot B), membidik musuh terdepan, mundur saat menembak
  {const bk=smoother(seg(t,TB.mer-.3,TB.mer+1.1));cann.visible=bk>.02;cbase.visible=cann.visible;cann.scale.setScalar(1.15*backOut(bk));
   if(bk>0&&bk<1)FXP.puff(SLOT.B.clone().add(V(0,.6,0)),1.4*(1-bk)+.4,.5*(1-bk),'#d8ccb4');
   let aim=V(0,0,-20);for(let i=0;i<NE;i++){if(KILL[i]<=t)continue;const p=enPos(i,t);if(p){aim=p;break}}
   cann.rotation.y=Math.atan2(-(aim.z-SLOT.B.z),aim.x-SLOT.B.x);
   let rc=0;SHOTS.forEach(sh=>{const a=t-sh.t;if(a>0&&a<.5)rc=Math.max(rc,Math.exp(-a*8))});cann.position.set(SLOT.B.x-Math.cos(cann.rotation.y)*rc*.5,.34,SLOT.B.z+Math.sin(cann.rotation.y)*rc*.5)}
  // bola meriam (lintasan melengkung) + ledakan
  {let bi=0;flashL.intensity=0;SHOTS.forEach(sh=>{const a=t-sh.t,dur=sh.hit-sh.t;const mz=SLOT.B.clone().add(V(0,1.3,0));
     if(a>0&&a<.25){FXP.puff(mz.clone().add(V(Math.cos(cann.rotation.y)*1.6,0,-Math.sin(cann.rotation.y)*1.6)),.9+a*3,.7*(1-a/.25),'#f2e2c8');flashL.position.copy(mz);flashL.intensity=60*(1-a/.25)}
     if(a>0&&a<dur&&bi<balls.length){const b=balls[bi++],k=a/dur;b.visible=true;b.position.copy(mz).lerp(sh.p.clone().add(V(0,.4,0)),k);b.position.y+=Math.sin(k*Math.PI)*4}
     const h=t-sh.hit;if(h>0&&h<1.2){for(let j=0;j<4;j++)FXP.puff(sh.p.clone().add(V((j-1.5)*.7,.5+h*1.4+j*.2,(j%2)*.6)),1.2+h*2.4,(1-h/1.2)*.75,j<2&&h<.3?'#ffb35a':'#8a8276',j<2&&h<.25?1:0);if(h<.2){flashL.position.copy(sh.p).add(V(0,1.5,0));flashL.intensity=90*(1-h/.2)}}});
   for(;bi<balls.length;bi++)balls[bi].visible=false}
  // panah dari menara A & C
  {let ai=0;ARR.forEach(a=>{const k=(t-a.t)/(a.hit-a.t);if(k>0&&k<1&&ai<arrowsM.length){const g=arrowsM[ai++];g.visible=true;const p=a.src.clone().lerp(a.p,k);p.y+=Math.sin(k*Math.PI)*1.6;g.position.copy(p);const d=a.p.clone().sub(a.src);g.rotation.set(0,Math.atan2(-d.z,d.x),Math.cos(k*Math.PI)*.5)}});for(;ai<arrowsM.length;ai++)arrowsM[ai].visible=false}
  // gerbang bergetar saat dipukul
  gateD.forEach((g,k)=>{g.rotation.y=(t>TB.gate&&t<TB.wv?Math.sin(t*19+k)*.02:0)*(k?1:-1)});
  // prajurit penonton (subs) naik ke tembok + Opa memberi komando
  GAR.forEach((o,j)=>{const on=t>TB.praj-.4;o.visible=on;if(!on)return;const k=smoother(seg(t,TB.praj-.4+j*.06,TB.praj+.5+j*.06));o.position.set(-8.2+j*1.5,WT-2.2*(1-k),GZ+.9);o.rotation.set(0,Math.PI,0);if(t>TB.praj+.6)o.rotation.x=Math.sin(t*6+j)*.08;o.updateMatrixWorld()});
  {const on=['gate','wall','clear','choose','report'].includes(sid);opa.visible=on;if(on)putC(opa,1.8,GZ+.9,{expr:sid==='wall'?'stern':'smirk',armR:sid==='wall'?[2.4,1.4]:[.3,.2],handR:sid==='wall'?'baton':'baton',armL:[.2,.1],look:-1},t,WT)}
  // slot D menyala (masih kosong); slot B menyala saat dibangun
  padGlow.D.material.opacity=['slotd','choose'].includes(sid)?.6+.35*Math.sin(t*6):0;padGlow.B.material.opacity=sid==='build'?.5+.3*Math.sin(t*6):0;
  // HUD
  {const hp=Math.round(hpAt(t));$('tdH').textContent=hp+'%';$('tdHb').style.width=hp+'%';$('tdP').textContent=t>TB.praj?12:0;$('tdK').textContent=t>TB.mer+.4?120:420;
   $('tdW').textContent=t>TB.nx+.6?'GELOMBANG 8':'GELOMBANG 7';
   const fade=(el,a,b)=>{el.style.opacity=clamp((t-a)/.35)*clamp((b-t)/.35)};fade($('tdRep'),TB.rep+.2,TB.pil-.1);fade($('tdF'),TB.fact+.3,TB.row-.3);fade($('tdB'),TB.sel-.2,TB.h40+1.6);
   $('tdCh').style.opacity=clamp((t-TB.kom-.2)/.4);
   camera.updateMatrixWorld();const W=frame.clientWidth,H=frame.clientHeight;['A','B','C','D'].forEach(k=>{const el=$('tdL'+k),show=['choose','keep'].includes(sid)||(k==='D'&&sid==='slotd')||(k==='B'&&sid==='build');
     const p=SLOT[k].clone().add(V(0,k==='A'||k==='C'?7.2:2.6,0)).project(camera);el.style.display=show&&p.z<1&&Math.abs(p.x)<1&&Math.abs(p.y)<1?'flex':'none';el.style.left=(p.x*.5+.5)*W+'px';el.style.top=(-p.y*.5+.5)*H+'px'})}
