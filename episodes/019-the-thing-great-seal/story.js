// 019 — The Thing: the Great Seal carving that bugged the US ambassador (1945–1952).
//@@SET
ENVOPT={particles:'leaves',birds:4,wind:1,indoor:[[-40,0,9]],cloudN:10};
TOWN.forEach(o=>o.visible=false);
makeGround({kind:'meadow',amp:1,hill:20,pads:[[0,0,24],[-40,0,12],[40,-10,30]],tufts:900,rocks:40,seed:19});
// ---- Spaso House study (x=-40): wood floor, papered walls, desk, seal on the back wall ----
const RM=V(-40,0,0);const room=makeRoom({pos:RM,w:13,d:11,h:4.6,wall:'#5f7f7a',wains:'#3a2618',floor:'#6e4c30'});
{const wp=mesh(new THREE.PlaneGeometry(12.6,3.3),new THREE.MeshStandardMaterial({map:rep(TX.detail,8,3),color:'#2f4a46',roughness:.9,transparent:true,opacity:.45}),false,false);wp.position.set(RM.x,2.9,RM.z-5.36);scene.add(wp)}
const dsk=PK.desk({wood:'#5a3a22'});dsk.scale.setScalar(1.25);dsk.position.set(RM.x+1.4,0,RM.z-2.6);scene.add(dsk);
const chair=new THREE.Group();{const cm=new THREE.MeshStandardMaterial({color:'#6a2a24',roughness:.7});chair.add(mesh(new THREE.BoxGeometry(.7,.12,.7).translate(0,.55,0),cm));chair.add(mesh(new THREE.BoxGeometry(.7,.9,.1).translate(0,1,-.32),cm));[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]].forEach(([x,z])=>chair.add(mesh(new THREE.BoxGeometry(.06,.55,.06).translate(x,.27,z),new THREE.MeshStandardMaterial({color:'#3a2418'}))))}
chair.position.set(RM.x+1.4,0,RM.z-3.7);scene.add(chair);
const SEALW=V(RM.x+1.4,2.75,RM.z-5.3);const seal=PK.greatSeal();seal.scale.setScalar(1.7);seal.position.copy(SEALW);scene.add(seal);
const seal2=PK.greatSeal({showBug:1});seal2.scale.setScalar(2.4);scene.add(seal2);// the one on the inspection table (cut open)
const sealGlow=mesh(new THREE.SphereGeometry(.09,12,8),new THREE.MeshBasicMaterial({color:'#7dffaa',transparent:true,opacity:.0}),false,false);sealGlow.layers.set(L_FX);scene.add(sealGlow);
const chand=new THREE.Group();{const gm=new THREE.MeshStandardMaterial({color:'#d8b45a',roughness:.3,metalness:.6});chand.add(mesh(new THREE.TorusGeometry(.6,.04,6,20).rotateX(Math.PI/2),gm));for(let i=0;i<8;i++){const a=i/8*Math.PI*2;chand.add(mesh(new THREE.SphereGeometry(.07,8,6).translate(Math.cos(a)*.6,.1,Math.sin(a)*.6),new THREE.MeshStandardMaterial({color:'#fff4d0',emissive:'#ffdf9a',emissiveIntensity:.8})))}chand.add(mesh(new THREE.CylinderGeometry(.02,.02,1.2,6).translate(0,.6,0),gm))}
chand.position.set(RM.x+.5,3.4,RM.z-1);scene.add(chand);
const giftL=new THREE.PointLight('#fff0d8',14,6,1.4);giftL.position.set(RM.x+1.2,1.8,RM.z+3.4);scene.add(giftL);
// ---- Spaso House exterior + listening van across the street (x=40) ----
const EX=V(40,0,-10);const villa=PK.classicBuilding({w:22});villa.position.set(EX.x,0,EX.z-6);scene.add(villa);
{const rd=mesh(new THREE.PlaneGeometry(120,9).rotateX(-Math.PI/2),M(rep(TX.road,20,2),'#55575a'),false,true);rd.position.set(EX.x,.05,EX.z+8);scene.add(rd)}
const van=PK.truck30s?PK.truck30s():PK.radarVan();van.position.set(EX.x-10,0,EX.z+9.5);van.rotation.y=.3;scene.add(van);
const lamps=[-14,0,14].map(dx=>{const l=PK.streetLamp(4.6);l.position.set(EX.x+dx,0,EX.z+4);scene.add(l);return l});
const vBeam=mesh(new THREE.CylinderGeometry(.15,1.4,1,14,1,true).translate(0,.5,0),new THREE.MeshBasicMaterial({color:'#7dffaa',transparent:true,opacity:.0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}),false,false);vBeam.layers.set(L_FX);scene.add(vBeam);
const WIN=V(EX.x+3,6.2,EX.z+.2);
// ---- people ----
const kids=[0,1,2].map(()=>{const c=charCard('pioneer',1.3);scene.add(c);return c});
const amb=charCard('suit',1.85);scene.add(amb);const aide=charCard('admiral',1.85);scene.add(aide);
const sov=charCard('soviet',1.85);scene.add(sov);const tech=charCard('tech',1.82);scene.add(tech);const op=charCard('soviet',1.8);scene.add(op);
const FX=fxPool(30);
// ---- cards ----
const bugCard=cardMesh(640,700,2.3,(g,s)=>{cardPaper(g,640,700);g.fillStyle='#1b1519';g.font='900 44px Poppins, Arial';g.textAlign='center';g.fillText(s.name?'LEON THEREMIN':'TANPA BATERAI',320,90);
  g.lineWidth=9;g.strokeStyle='#1b1519';g.fillStyle='#c9ccd2';g.beginPath();g.roundRect(240,200,160,130,20);g.fill();g.stroke();g.fillStyle='#d9c27a';g.beginPath();g.ellipse(320,265,48,48,0,0,7);g.fill();g.stroke();
  g.beginPath();g.moveTo(320,330);g.lineTo(320,520);g.stroke();if(s.name){g.font='800 30px Poppins, Arial';g.fillText('membran · rongga · antena',320,600);return}
  const X=(x,y)=>{g.strokeStyle='#c0302f';g.lineWidth=14;g.beginPath();g.moveTo(x-50,y-50);g.lineTo(x+50,y+50);g.moveTo(x+50,y-50);g.lineTo(x-50,y+50);g.stroke()};
  g.fillStyle='#3a3a3a';g.fillRect(90,420,90,150);g.fillStyle='#e3bf55';g.fillRect(115,400,40,22);X(135,495);g.strokeStyle='#1b1519';g.lineWidth=8;g.beginPath();g.moveTo(450,470);g.bezierCurveTo(520,420,560,560,600,480);g.stroke();if((s.k||0)>.5)X(525,490)});
bugCard.visible=false;scene.add(bugCard);
const cardEm=cardMesh(640,700,2.3,(g,s)=>{cardPaper(g,640,700);g.lineWidth=9;g.strokeStyle='#1b1519';g.fillStyle='#2c5aa0';g.beginPath();g.roundRect(120,180,300,190,24);g.fill();g.stroke();g.fillStyle='#e3bf55';g.fillRect(160,240,60,46);
  g.fillStyle='#fff';g.font='900 34px Poppins, Arial';g.fillText('e-money',250,330);g.strokeStyle='#2f7a4a';for(let i=1;i<=3;i++){g.beginPath();g.arc(430,275,30+i*34,-.7,.7);g.stroke()}
  g.fillStyle='#1b1519';g.font='900 44px Poppins, Arial';g.textAlign='center';g.fillText(s.chat?'... yang dibaca: OBROLANMU':'TANPA BATERAI ✓',320,110);
  if(s.chat){[[170,470,'rahasia negara...'],[420,560,'jangan bilang siapa-siapa']].forEach(([x,y,tx])=>{g.fillStyle='#fbf4e4';g.strokeStyle='#1b1519';g.lineWidth=6;g.beginPath();g.roundRect(x-150,y-40,300,74,30);g.fill();g.stroke();g.fillStyle='#1b1519';g.font='700 24px Poppins, Arial';g.fillText(tx,x,y+6)})}});
cardEm.visible=false;scene.add(cardEm);
Object.assign(Y,{y45:makeYear('1945'),y52:makeYear('1952'),t7:makeYear('± 7 TAHUN'),thing:makeYear('"THE THING"')});
//@@STORY
MUSIC_MODE='spy';PRESET_B='day';
const PROPER=new Set(['soviet','amerika','agustus','moskow','duta','besar','averell','harriman','leon','theremin','the','thing']);
const FIX={'everel':'Averell','herimen':'Harriman','teremin':'Theremin','de':'The','thing':'Thing','thing.':'Thing.'};
const t_hookEnd=A('agustus');
const S=[[0,'h1'],[A('hadiah'),'h2'],[A('isinya'),'h3'],
  [A('agustus'),'y45'],[A('di',1),'gift'],[A('elang'),'close'],[A('kepada'),'harr'],[A('ukiran',2),'hang'],
  [A('masalahnya'),'xray'],[A('rancangan'),'name'],[A('tanpa',1),'nobat'],[A('diam'),'quiet'],[A('sampai',1),'van'],[A('barulah'),'talk'],
  [A('karena',1),'sweep'],[A('untungnya'),'y52'],[A('menemukannya',2)-.3,'found'],
  [A('sialnya'),'sial'],[A('tergantung'),'seven'],[A('bayangkan'),'game1'],[A('cara'),'game2'],[A('dijuluki'),'thing'],[A('karena',2),'final1'],[A('adalah'),'final2'],[END+5,'end']];
const HOST_SHOTS=['h3','sial','game1','game2','final1','final2'];
const GLIDE={harr:0.8,nobat:0.8};
CAP_HIDE.push([A('the'),A('thing',1,true)],[A('agustus'),A('1945',1,true)],[A('tahun',1),A('1952',1,true)],[A('sekitar'),A('tahun',2,true)]);
const DIPS=[[A('agustus'),'#ffffff',.22],[A('untungnya'),'#ffffff',.16],[A('bayangkan'),'#ffffff',.18]];
const FLASHES=[[A('sampai',1)+.3,.25,.25],[A('menemukannya',2),.3,.35]];
const IMPACTS=[[.05,.04],[A('sadap',1),.06],[A('theremin'),.04],[A('gedung'),.05],[A('menemukannya',2),.08],[A('tahun',2),.05],[A('thing'),.07]];
const NIGHT=['h2','van','quiet'];
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'day',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};
  const IN=()=>{r.preset=.45;r.pb='golden';r.fill=1.3};
  switch(s.id){
    case 'h1': O(SEALW,[1.8,-.6,3.4],[.3,-.15,1.4],[0,0,0]);IN();r.fov=CAM.crash(t,s.t0,52,38,.3);r.creep=0;r.roll=-6+lt*3;r.focus=SEALW.clone();r.fstop=1.8;r.pos.add(CAM.shake(t,.02,1.4,2));break;
    case 'h2': {const vp=van.position;r.pos=V(vp.x-3.2,.45,vp.z+3.4).add(CAM.shake(t,.03,1,4));r.look=WIN.clone();r.fov=46;r.pb='night';r.fill=1.6;r.creep=0;r.focus=vp.clone().add(V(0,2,0));r.fstop=2.8;r.roll=4;break}
    case 'y45': O(EX,[-10,.8,34],[-5,1.2,28],[0,7,-6]);r.pb='golden';r.fill=1.5;r.fov=46;r.creep=0;r.noBokeh=1;break;
    case 'gift': O(RM,[.9,1.0,10.6],[.6,1.05,9.6],[.25,1.35,.4]);IN();r.fill=1.5;r.fov=48;r.focus=V(RM.x+.6,1.2,RM.z+.8);break;
    case 'close': O(V(RM.x+.9,1.0,RM.z+1.45),[.7,.25,1.9],[.45,.15,1.35],[0,0,0]);IN();r.fov=36;r.creep=0;r.dof=.3;r.focus=V(RM.x+.9,1.0,RM.z+1.45);break;
    case 'harr': O(RM,[-1.2,1.25,4.6],[-.9,1.3,4.1],[1.4,1.55,.4]);IN();r.fill=1.5;r.fov=38;r.focus=V(RM.x+1.6,1.6,RM.z+.4);r.fstop=2;break;
    case 'hang': O(SEALW,[-1.6,-.9,6.6],[-1,-.8,5.4],[0,-.4,0]);IN();r.fov=42;r.creep=0;break;
    case 'xray': O(SEALW,[.5,0,2.6],[.2,0,1.8],[0,0,0]);IN();r.fov=34;r.creep=0;r.dof=.3;r.focus=SEALW.clone();break;
    case 'name': case 'nobat': case 'game1': case 'game2': case 'sial': case 'final1': hostCam(r,O,['name','nobat','game1','game2'].includes(s.id));break;
    case 'quiet': O(SEALW,[2.4,-1.6,5],[1.8,-1.5,4.2],[0,-.1,0]);r.pb='night';r.preset=.3;r.fill=1.3;r.fov=42;r.focus=SEALW.clone();break;
    case 'van': O(EX,[-24,.7,16],[-21,.9,14],[-9,2.4,8]);r.pb='night';r.fill=1.6;r.fov=44;r.creep=0;r.roll=-3;break;
    case 'talk': O(RM,[2.4,1.5,4.8],[2,1.5,4.2],[1.2,1.6,-2]);IN();r.fill=1.5;r.fov=46;r.focus=V(RM.x+.4,1.6,RM.z-2.2);break;
    case 'sweep': O(RM,[-3.4,1.2,6.6],[-2.6,1.2,6],[.2,1.4,-1.2]);IN();r.fill=1.5;r.fov=50;break;
    case 'y52': O(RM,[0,2.4,7.6],[0,2.6,6.8],[1,2.2,-3]);IN();r.fov=48;r.creep=0;break;
    case 'found': O(V(RM.x+1.4,1.05,RM.z-2.6),[1.8,1.1,2.4],[1.2,.9,1.7],[.2,.1,0]);IN();r.fill=1.5;r.fov=38;r.creep=0;r.focus=V(RM.x+1.4,1.1,RM.z-2.6);r.fstop=2;break;
    case 'seven': O(SEALW,[-2.4,-1.2,6],[2.4,-1.1,6],[0,-.4,0]);IN();r.fov=44;r.creep=0;break;
    case 'thing': O(SEALW,[.5,-.5,3.4],[0,-.2,2.3],[0,.1,0]);IN();r.fill=1.4;r.fov=40;r.creep=0;r.focus=SEALW.clone();r.fstop=1.8;break;
    case 'final2': O(V(0,0,0),[3.3,1.85,12.2],[3.25,1.85,12.0],[2.95,1.95,9.0]);r.fov=36;r.creep=.004;break;
    default: hostCam(r,O,false);
  }
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.radio(w,1.2);S.zap(w+.6);S.heartbeat(w+.2,2,.6)}],[A('hadiah'),(S,w)=>{S.hum(w,1.6,.8);S.whoosh(w)}],[A('sadap',1),(S,w)=>S.thud(w,.8)],[A('isinya'),(S,w)=>S.pop(w)],
  [A('agustus'),(S,w)=>S.timpani(w)],[A('di',1),(S,w)=>{S.steps(w,4,.35,.6,1);S.crowd(w,2,.5)}],[A('elang'),(S,w)=>S.creak(w,.5)],[A('persahabatan'),(S,w)=>S.cheer(w,1.4,.5)],
  [A('ukiran',2),(S,w)=>{S.thud(w+.4,.4);S.clang(w+.45,900,.15)}],[A('masalahnya'),(S,w)=>{S.zap(w);S.eerie(w,2.4,.8)}],[A('rancangan'),(S,w)=>S.pop(w)],[A('tanpa',1),(S,w)=>S.pop(w)],[A('kabel'),(S,w)=>S.pop(w)],
  [A('diam'),(S,w)=>S.tick(w,3,.5)],[A('sampai',1),(S,w)=>{S.radio(w,1);S.hum(w+.4,2,1.2)}],[A('radio'),(S,w)=>S.zap(w)],[A('barulah'),(S,w)=>{S.radio(w+.3,.8,.6);S.static(w+1.2,.6)}],
  [A('karena',1),(S,w)=>{S.steps(w,5,.4,.5,1);S.beep(w+1,900,.4)}],[A('menemukannya',1),(S,w)=>S.beep(w,600,.5)],[A('untungnya'),(S,w)=>S.timpani(w)],[A('khusus'),(S,w)=>{S.beep(w,1400);S.beep(w+.2,1600);S.beep(w+.4,1900)}],
  [A('menemukannya',2)-.25,(S,w)=>{S.screech(w,.4,.6);S.crash(w+.25,.6);S.clang(w+.35,1200,.4)}],[A('sialnya'),(S,w)=>S.whoosh(w)],[A('tujuh'),(S,w)=>S.tick(w,4,.8)],
  [A('bayangkan'),(S,w)=>S.pop(w)],[A('dibaca',1),(S,w)=>S.beep(w,2200,.5)],[A('obrolanmu'),(S,w)=>S.pop(w)],[A('dijuluki'),(S,w)=>{S.timpani(w);S.eerie(w,2,.6)}],[A('karena',2)-.15,(S,w)=>S.whoosh(w)],[A('mendengar'),(S,w)=>S.zap(w)],
];
function ambience(t){const s=shotAt(t).id;const night=NIGHT.includes(s),inRoom=['h1','gift','close','harr','hang','xray','talk','sweep','y52','found','seven','thing','quiet'].includes(s);
  return{engine:0,strain:0,beds:{room:inRoom?.5:0,clock:inRoom?.35:0,city:['h2','van','y45'].includes(s)?.5:0,night:night&&!inRoom?.6:0,hum:['h2','van','quiet'].includes(s)?.35:0,radio:['xray','quiet','talk'].includes(s)?.25:0,birds:s==='y45'?.6:0,wind:s==='y45'?.2:0}}}
//@@UPDATE
  const shS=shotAt(t),ltS=t-shS.t0;FX.reset();
  // seal on the wall: cut-away x-ray in hook / xray / quiet / thing / talk
  const xr=['h1','xray','quiet','talk','thing'].includes(sid);seal.userData.bug.visible=xr;
  seal.children.forEach(c=>{if(c!==seal.userData.bug&&c.material){c.material.transparent=xr;c.material.opacity=xr?(sid==='thing'?.75:.42):1}});
  const lit=['h1','quiet','talk','thing'].includes(sid)&&(sid!=='h1'||t>.6);sealGlow.position.copy(SEALW).add(V(0,0,.1));sealGlow.material.opacity=lit?.55+Math.sin(t*14)*.2:0;sealGlow.scale.setScalar(lit?1.4+Math.sin(t*9)*.3:1);
  if(lit)ringFx(t,SEALW.clone().add(V(0,0,.2)),V(0,0,1),3,1.4,'#7dffaa',2.4);
  // the inspection table copy
  seal2.visible=['found','gift','close'].includes(sid);if(['gift','close'].includes(sid)){seal2.userData.bug.visible=false;seal2.position.set(RM.x+.9,1.0,RM.z+1.45);seal2.rotation.set(-.1,.15,0);seal2.scale.setScalar(1.4)}else if(seal2.visible){seal2.userData.bug.visible=true;seal2.position.set(RM.x+1.4,1.09,RM.z-2.6);seal2.rotation.set(-Math.PI/2+.25,0,0);const k=clamp((t-A('menemukannya',2)+.3)/.6);seal2.userData.bug.position.set(0,0,.02+k*.18);seal2.userData.bug.scale.setScalar(1+k*.8)}
  // exterior van beam
  const beamOn=['h2','van'].includes(sid)&&(sid==='h2'||t>A('menembakkan')-.2);vBeam.visible=beamOn;
  if(beamOn){const a=van.position.clone().add(V(0,2.6,0)),b=WIN;const d=b.clone().sub(a);vBeam.position.copy(a);vBeam.scale.set(1,d.length(),1);vBeam.quaternion.setFromUnitVectors(V(0,1,0),d.clone().normalize());vBeam.material.opacity=.14+Math.sin(t*20)*.05;ringFx(t,a,d.clone().normalize(),4,1.6,'#7dffaa',d.length()*.95)}
  room.userData.lamp.intensity=['quiet'].includes(sid)?8:40;chand.visible=true;
  // people
  [...kids,amb,aide,sov,tech,op].forEach(c=>c.visible=false);
  if(sid==='gift'){putC(amb,RM.x+1.8,RM.z+.4,{expr:'grin',armR:[1.4,.4],handR:'open',look:-1},t);kids.forEach((k,i)=>putC(k,RM.x-.4+i*.6,RM.z+.9+(i%2)*.3,{expr:i===1?'proud':'grin',armR:[1.9,.5],handR:'open',look:1},t));putC(sov,RM.x-1.3,RM.z+.2,{expr:'smirk',look:1},t)}
  if(sid==='close'){}
  if(sid==='harr'){putC(amb,RM.x+1.6,RM.z+.4,{expr:'proud',armR:[2.2,.6],handR:'open',armL:[1.2,.3],handL:'open',look:-1},t);putC(kids[1],RM.x+.6,RM.z+1,{expr:'grin',armR:[1.9,.5],handR:'open',look:1},t)}
  if(sid==='talk'){putC(amb,RM.x+.4,RM.z-2.2,{expr:'focus',talk:speaking(t)?1:0,armR:[1.4,.4],handR:'open',look:1},t);putC(aide,RM.x+3.4,RM.z-2.4,{expr:'deadpan',look:-1},t);ringFx(t,V(RM.x+1.4,1.7,RM.z-2),V(0,.35,-1).normalize(),3,1.2,'#ffd21f',3)}
  if(sid==='sweep'){const k=Math.sin(t*2.2);putC(tech,RM.x+k*1.2,RM.z-1,{expr:'focus',armR:[1.6,.5],handR:'fist',look:k>0?1:-1},t);putC(amb,RM.x-3,RM.z+.6,{expr:'deadpan'},t)}
  if(sid==='y52'){putC(tech,RM.x+2.6,RM.z-1.6,{expr:'focus',armR:[2.2,1.4],handR:'point',look:-1},t)}
  if(sid==='found'){putC(tech,RM.x+.5,RM.z-4.1,{expr:'shock',armL:[2.4,.4],handL:'open',look:-1},t)}
  if(sid==='van'){putC(op,van.position.x+2.2,van.position.z+1.4,{expr:'smirk',tech:1,armR:[1.5,.4],handR:'fist',look:1},t)}
  if(sid==='seven'){const who=Math.floor((t-shS.t0)/1.1)%3;const c=[amb,aide,sov][who];putC(c,RM.x-1.1,RM.z-3.3,{expr:who===2?'smirk':'deadpan',look:-1},t)}
  // cards
  const CPc=V(3.6,1.9,7.2);
  showC(bugCard,['name','nobat'].includes(sid),CPc,t,shS.t0+.05,.8,{name:sid==='name'?1:0,k:+clamp((t-A('kabel')+.2)/.4).toFixed(2)});
  showC(cardEm,['game1','game2'].includes(sid),CPc,t,A('bayangkan'),.8,{chat:sid==='game2'?1:0});
  // Opa
  const ST={h3:'hook',sial:'sad',game1:'point',game2:'shock',final1:'open',final2:'wink',name:'point',nobat:'point'};
  const hOn=HOST_SHOTS.includes(sid)||['name','nobat'].includes(sid);hostDo(t,shS,hOn,ST[sid]||'point',['game2','final2','nobat'].includes(sid));
  // 3D text
  pop3D(Y.y45,t,A('1945'),[EX.x,13,EX.z-4],2.4,0,sid==='y45');
  pop3D(Y.y52,t,A('1952'),[RM.x+1,3.6,RM.z-3.5],.9,0,sid==='y52');
  pop3D(Y.t7,t,A('tujuh'),[SEALW.x,SEALW.y+1.15,SEALW.z+.6],.55,0,sid==='seven');
  pop3D(Y.thing,t,A('thing'),[SEALW.x,SEALW.y-.5,SEALW.z+.6],.26,0,sid==='thing');
