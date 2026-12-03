// 019 — The Thing: the Great Seal carving that bugged the US ambassador (1945–1952).
//@@SET
CINE={light:{sun:1.6,hemi:.55,fill:.8,el:[10,22],exp:1.08},bloom:{amt:.45,th:1},grade:{split:.5,warm:.5,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.6,cool:.4},flash:'#ffe2b0',noHookFlash:true};
ENVOPT={particles:'leaves',birds:4,wind:1,indoor:[[-40,0,9]],clouds:false};
TOWN.forEach(o=>o.visible=false);
makeGround({kind:'meadow',amp:1,hill:20,pads:[[0,0,24],[-40,0,12],[40,-10,30]],tufts:900,rocks:40,seed:19});
// ---- Spaso House study (x=-40): wood floor, papered walls, desk, seal on the back wall ----
const RM=V(-40,0,0);const room=makeRoom({pos:RM,w:13,d:11,h:4.6,wall:'#6f7684',wains:'#3a2618',floor:'#6e4c30',kit:'mr-019-0'});
{const wp=mesh(new THREE.PlaneGeometry(12.6,3.3),new THREE.MeshStandardMaterial({map:rep(TX.detail,8,3),color:'#3c4250',roughness:.9,transparent:true,opacity:.4}),false,false);wp.position.set(RM.x,2.9,RM.z-5.36);scene.add(wp)}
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
Object.assign(Y,{y45:makeYear('1945'),y52:makeYear('1952'),t7:makeYear('± 7 TAHUN'),thing:makeYear('"THE THING"'),lm:makeYear('MEMBRAN'),lr:makeYear('RONGGA'),la:makeYear('ANTENA'),nb:makeYear('TANPA BATERAI ✓'),ob:makeYear('OBROLANMU')});
// soft stratus + mist around the residence (exterior shots)
makeMist([{c:V(40,0,-60),r:[160,40],n:24,s:[30,60],y:[1,7],op:.32},{c:V(40,0,-24),r:[50,8],n:10,s:[8,16],y:[.3,2.5],op:.18},{c:V(0,0,-80),r:[360,280],n:24,s:[60,120],y:[70,110],op:.45,drift:3}],{seed:19});
// ---- X-RAY labels (dot + line + word) pointing at the bug's parts ----
const lblLine=()=>{const g=new THREE.Group(),m=new THREE.MeshBasicMaterial({color:'#ffd21f',toneMapped:false,depthTest:false});g.add(new THREE.Mesh(new THREE.CylinderGeometry(.0008,.0008,1,6).translate(0,.5,0),m));const d=new THREE.Mesh(new THREE.SphereGeometry(.0035,10,8),m);g.add(d);g.userData.dot=d;g.renderOrder=20;g.traverse(o=>{o.layers.set(L_FX);o.renderOrder=20});scene.add(g);g.visible=false;return g};
const LBL=[lblLine(),lblLine(),lblLine()];
function setLbl(g,from,to,k){g.visible=k>0;if(!g.visible)return;const d=to.clone().sub(from);g.position.copy(to);g.userData.dot.position.set(0,0,0);g.children[0].quaternion.setFromUnitVectors(V(0,1,0),d.clone().negate().normalize());g.children[0].scale.set(1,d.length()*k,1)}
// ---- EXPLAINER MAQUETTE on the ambassador's own desk: e-money card + reader → then the seal + listening van ----
dsk.updateMatrixWorld(true);const DTOP=new THREE.Box3().setFromObject(dsk).max.y,DM=V(RM.x+1.4,DTOP,RM.z-2.55);
const mk=new THREE.Group();mk.position.copy(DM);scene.add(mk);
{const mat=new THREE.MeshStandardMaterial({color:'#5a3a24',roughness:.6});mk.add(mesh(new THREE.BoxGeometry(1.0,.012,.6).translate(0,.006,0),mat));
 const lm=new THREE.MeshStandardMaterial({color:'#2e2a26',roughness:.5});mk.add(mesh(new THREE.BoxGeometry(.09,.012,.012).translate(.38,.03,-.22),lm))}
const reader=new THREE.Group();{const b=new THREE.MeshStandardMaterial({color:'#2b2d31',roughness:.45,metalness:.1});reader.add(mesh(new THREE.BoxGeometry(.13,.05,.17).translate(0,.025,0),b));reader.add(mesh(new THREE.BoxGeometry(.1,.004,.1).translate(0,.052,-.02),new THREE.MeshStandardMaterial({color:'#1a1a1a'})))}
const rdScr=mesh(new THREE.PlaneGeometry(.08,.03),new THREE.MeshBasicMaterial({color:'#2a3a2a',toneMapped:false}));rdScr.rotation.x=-Math.PI/2+.5;rdScr.position.set(0,.056,.06);reader.add(rdScr);reader.position.set(.18,.012,.02);mk.add(reader);
const ecard=new THREE.Group();{ecard.add(mesh(new THREE.BoxGeometry(.086,.003,.054),new THREE.MeshStandardMaterial({color:'#2c5aa0',roughness:.35})));ecard.add(mesh(new THREE.BoxGeometry(.014,.004,.011).translate(-.022,.001,-.006),new THREE.MeshStandardMaterial({color:'#e3bf55',roughness:.3,metalness:.6})))}mk.add(ecard);
const mSeal=PK.greatSeal();mSeal.scale.setScalar(.38);mSeal.position.set(-.12,.13,-.18);mk.add(mSeal);
const mVan=PK.truck30s({body:'#3c4a3a'});mVan.scale.setScalar(.05);mVan.position.set(.26,.012,.12);mVan.rotation.y=2.6;mk.add(mVan);
const mBeam=mesh(new THREE.CylinderGeometry(.004,.03,1,12,1,true).translate(0,.5,0),new THREE.MeshBasicMaterial({color:'#7dffaa',transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}),false,false);mBeam.layers.set(L_FX);mk.add(mBeam);
mk.visible=false;
const mkR=[0,1,2].map(()=>{const m=mesh(new THREE.TorusGeometry(.03,.0016,6,32),new THREE.MeshBasicMaterial({color:'#7dffaa',transparent:true,toneMapped:false,depthWrite:false}),false,false);m.layers.set(L_FX);mk.add(m);return m});
function pulse(pos,axis,col,t){mkR.forEach((m,i)=>{const ph=(t*1.3+i/3)%1;m.visible=true;m.position.copy(pos);m.quaternion.setFromUnitVectors(V(0,0,1),axis);m.scale.setScalar(.6+ph*3.2);m.material.opacity=(1-ph)*.9;m.material.color.set(col)})}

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
const DIPS=[[A('agustus'),'#0b0d14',.25],[A('untungnya'),'#0b0d14',.25]];
const IRIS=[[A('bayangkan'),.5],[A('dijuluki'),.5]];
const WHIPS=[[A('masalahnya'),1,.36]];
const FLASHES=[[A('menemukannya',2),.2,.25]];
const IMPACTS=[[.05,.04],[A('sadap',1),.06],[A('theremin'),.04],[A('gedung'),.05],[A('menemukannya',2),.08],[A('tahun',2),.05],[A('thing'),.07]];
const NIGHT=['h2','van','quiet'];
// Opa inside the study (no more empty meadow): per-shot spot p=[x,z] relative to RM, camera c→c1, look l (all RM-relative)
const HS={h3:{p:[.4,-4.4],c:[-.7,1.5,.3],c1:[-.45,1.5,-.35],l:[.85,2.2,-4.8],fov:44,roll:3},      /* Opa left third, the seal upper right */
  name:{p:[.4,-4.4],c:[2.7,1.6,-.3],c1:[2.4,1.65,-.8],l:[.85,2.2,-4.8],fov:42,roll:-2},
  sial:{p:[3.0,-3.9],c:[4.3,1.6,.6],c1:[4.0,1.6,.1],l:[2.3,2.0,-4.6],fov:44,roll:-3},
  final1:{p:[.4,-4.4],c:[-.1,1.65,.5],c1:[.1,1.7,-.1],l:[.95,2.2,-4.8],fov:42,roll:2},
  final2:{p:[.4,-4.4],c:[.75,1.85,-2.0],c1:[.7,1.85,-2.45],l:[.55,1.98,-4.4],fov:36,roll:0}};
const RL=(a)=>V(RM.x+a[0],a[1],RM.z+a[2]);
const BUG=()=>{seal.updateMatrixWorld(true);return seal.userData.bug.getWorldPosition(V(0,0,0))};
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'day',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};
  const IN=()=>{r.preset=.45;r.pb='golden';r.fill=1.3};
  switch(s.id){
    case 'h1': O(SEALW,[1.8,-.6,3.4],[.3,-.15,1.4],[0,0,0]);IN();r.fov=CAM.crash(t,s.t0,52,38,.3);r.creep=0;r.roll=-6+lt*3;r.focus=SEALW.clone();r.fstop=1.8;r.pos.add(CAM.shake(t,.02,1.4,2));break;
    case 'h2': {const vp=van.position;r.pos=V(vp.x-3.2,.45,vp.z+3.4).add(CAM.shake(t,.03,1,4));r.look=WIN.clone();r.fov=46;r.pb='night';r.fill=1.6;r.creep=0;r.focus=vp.clone().add(V(0,2,0));r.fstop=2.8;r.roll=4;break}
    case 'y45': {const k=CAM.keys(t,[[s.t0-.3,[EX.x-26,1.2,EX.z+30],[EX.x-6,4,EX.z-4],50,-3],[s.t1+.3,[EX.x-12,9,EX.z+38],[EX.x,6.5,EX.z-6],44,0]]);r.pos=k.pos;r.look=k.look;r.fov=k.fov;r.roll=k.roll}r.pb='golden';r.fov*=1;r.creep=0;r.noBokeh=1;break;   /* low → crane up to the whole residence */
    case 'gift': O(RM,[.9,1.0,10.6],[.6,1.05,9.6],[.25,1.35,.4]);IN();r.fill=1.5;r.fov=48;r.focus=V(RM.x+.6,1.2,RM.z+.8);break;
    case 'close': O(V(RM.x+.9,1.0,RM.z+1.45),[.7,.25,1.9],[.45,.15,1.35],[0,0,0]);IN();r.fov=36;r.creep=0;r.dof=.3;r.focus=V(RM.x+.9,1.0,RM.z+1.45);break;
    case 'harr': O(RM,[-1.2,1.25,4.6],[-.9,1.3,4.1],[1.4,1.55,.4]);IN();r.fill=1.5;r.fov=38;r.focus=V(RM.x+1.6,1.6,RM.z+.4);r.fstop=2;break;
    case 'hang': O(SEALW,[-1.6,-.9,6.6],[-1,-.8,5.4],[0,-.4,0]);IN();r.fov=42;r.creep=0;break;
    case 'xray': O(SEALW,[.5,0,2.6],[.2,0,1.8],[0,0,0]);IN();r.fov=34;r.creep=0;r.dof=.3;r.focus=SEALW.clone();break;
    case 'nobat': {const B=BUG(),d=lerp(1.0,.75,sp);r.pos=B.clone().add(V(.1*d,.03,d));r.look=B.clone().add(V(0,-.03,0));r.fov=32;IN();r.focus=B;r.fstop=5;r.roll=lerp(2,0,sp)}break;   /* x-ray push onto the bug */
    case 'game1': {const L=DM.clone().add(V(0,.03,0));r.pos=CAM.iso(L,lerp(28,20,sp),30,lerp(.95,.7,sp));r.look=L;r.fov=9;IN();r.focus=L;r.fstop=2.8}break;   /* maquette on the ambassador's desk */
    case 'game2': {const k=smoother(seg(t,A('isi')+.15,s.t1+.1)),L=DM.clone().add(V(0,.03,0)).lerp(DM.clone().add(V(.55,.85,-1.4)),k);r.pos=CAM.iso(L,lerp(20,26,k),lerp(30,12,k),lerp(.75,3.8,k));r.look=L;r.fov=9;IN();r.focus=DM.clone();r.fstop=2.8}break;   /* pull back: Opa behind the desk, the seal on the wall */
    case 'name': case 'sial': case 'final1': case 'final2': case 'h3': {const h=HS[s.id];r.pos=P3(RL(h.c).toArray(),RL(h.c1).toArray(),sp);r.look=RL(h.l);r.fov=h.fov;r.roll=h.roll;IN();r.creep=.0012;r.focus=RL([h.p[0],1.6,h.p[1]]);r.fstop=2.2}break;
    case 'quiet': O(SEALW,[2.4,-1.6,5],[1.8,-1.5,4.2],[0,-.1,0]);r.pb='night';r.preset=.3;r.fill=1.3;r.fov=42;r.focus=SEALW.clone();break;
    case 'van': O(EX,[-24,.7,16],[-21,.9,14],[-9,2.4,8]);r.pb='night';r.fill=1.6;r.fov=44;r.creep=0;r.roll=-3;break;
    case 'talk': O(RM,[2.4,1.5,4.8],[2,1.5,4.2],[1.2,1.6,-2]);IN();r.fill=1.5;r.fov=46;r.focus=V(RM.x+.4,1.6,RM.z-2.2);break;
    case 'sweep': O(RM,[-3.4,1.2,6.6],[-2.6,1.2,6],[.2,1.4,-1.2]);IN();r.fill=1.5;r.fov=50;break;
    case 'y52': O(RM,[0,2.4,7.6],[0,2.6,6.8],[1,2.2,-3]);IN();r.fov=48;r.creep=0;break;
    case 'found': O(V(RM.x+1.4,1.05,RM.z-2.6),[1.8,1.1,2.4],[1.2,.9,1.7],[.2,.1,0]);IN();r.fill=1.5;r.fov=38;r.creep=0;r.focus=V(RM.x+1.4,1.1,RM.z-2.6);r.fstop=2;break;
    case 'seven': O(SEALW,[-2.4,-1.2,6],[2.4,-1.1,6],[0,-.4,0]);IN();r.fov=44;r.creep=0;break;
    case 'thing': O(SEALW,[.5,-.5,3.4],[0,-.2,2.3],[0,.1,0]);IN();r.fill=1.4;r.fov=40;r.creep=0;r.focus=SEALW.clone();r.fstop=1.8;break;
    default: hostCam(r,O,false);
  }
  r.pos.add(CAM.hand(t,r.pos,r.look,.003,s.i));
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
  const xr=['h1','xray','quiet','talk','thing','name','nobat'].includes(sid);seal.userData.bug.visible=xr;seal.userData.bug.scale.setScalar(sid==='nobat'?2.6:1);   /* explainer: bug drawn 2.6x so its parts read */
  seal.children.forEach(c=>{if(c!==seal.userData.bug&&c.material){c.material.transparent=xr;c.material.opacity=xr?(sid==='thing'?.75:sid==='nobat'?.13:.42):1;c.material.depthWrite=sid!=='nobat'}});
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
  bugCard.visible=cardEm.visible=false;
  {const on=sid==='nobat',B=BUG(),bug=seal.userData.bug,P=[[.011,0,.012],[.016,-.004,0],[0,-.075,0]].map(([x,y,z])=>bug.localToWorld(V(x,y,z))),T=[V(-.015,.09,.12),V(.075,.045,.12),V(.06,-.085,.12)].map(o=>B.clone().add(o)),T0=[A('tanpa',1),A('baterai'),A('tanpa',2)];
   [Y.lm,Y.lr,Y.la].forEach((y,i)=>{pop3D(y,t,T0[i],T[i].toArray(),.0155,0,on);setLbl(LBL[i],T[i].clone().add(V(0,-.01,0)),P[i],on?smoother(seg(t,T0[i],T0[i]+.3)):0)})}
  {const on=['game1','game2'].includes(sid);mk.visible=on;if(on){const g2=sid==='game2';ecard.visible=reader.visible=!g2;mSeal.visible=mVan.visible=mBeam.visible=g2;
    const tap=A('dibaca',1);const k=smoother(seg(t,A('bayangkan')+.3,tap));ecard.position.set(lerp(-.2,.17,k),lerp(.09,.07,k),lerp(.12,.0,k));ecard.rotation.set(lerp(.5,0,k),0,lerp(-.3,0,k));
    const ok=!g2&&t>tap;rdScr.material.color.set(ok?'#5dff8a':'#2a3a2a');mkR.forEach(m=>m.visible=false);if(ok)pulse(V(.18,.09,.02),V(0,1,0),'#7dffaa',t);pop3D(Y.nb,t,A('tanpa',3),DM.clone().add(V(0,.22,.0)).toArray(),.07,0,!g2&&t>A('tanpa',3));
    if(g2){const a=mVan.position.clone().add(V(0,.06,0)),b=mSeal.position.clone();const d=b.clone().sub(a);mBeam.position.copy(a);mBeam.scale.set(1,d.length(),1);mBeam.quaternion.setFromUnitVectors(V(0,1,0),d.clone().normalize());mBeam.material.opacity=.35+.15*Math.sin(t*12);
      pulse(V(-.12,.13,-.15),V(0,.3,1).normalize(),'#ffd21f',t);pop3D(Y.ob,t,A('isi'),DM.clone().add(V(-.1,.34,-.05)).toArray(),.065,0,t>A('isi'))}else Y.ob.visible=false}else{Y.nb.visible=false;Y.ob.visible=false}}
  // Opa
  const ST={h3:'hook',sial:'sad',game1:'point',game2:'shock',final1:'open',final2:'wink',name:'point',nobat:'point'};
  {const h=HS[sid],gOpa=sid==='game2'&&t>A('isi');const hp=h?[RM.x+h.p[0],RM.z+h.p[1],0]:(gOpa?[RM.x+2.15,RM.z-3.95,0]:null);
   hostDo(t,gOpa?{t0:A('isi')}:shS,!!hp,gOpa?'shock':(ST[sid]||'point'),['final2'].includes(sid),hp||undefined)}
  // 3D text
  pop3D(Y.y45,t,A('1945'),[EX.x,13,EX.z-4],2.4,0,sid==='y45');
  pop3D(Y.y52,t,A('1952'),[RM.x+1,3.6,RM.z-3.5],.9,0,sid==='y52');
  pop3D(Y.t7,t,A('tujuh'),[SEALW.x,SEALW.y+1.15,SEALW.z+.6],.55,0,sid==='seven');
  pop3D(Y.thing,t,A('thing'),[SEALW.x,SEALW.y-.5,SEALW.z+.6],.26,0,sid==='thing');
