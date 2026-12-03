// 028 — Bushnell's Turtle (1775–76): the first combat submarine, hand-cranked by one man.
//@@SET
ENVOPT={particles:'dust',birds:4,wind:1,indoor:[[-40,0,9]],cloudN:14};
TOWN.forEach(o=>o.visible=false);
makeGround({kind:'meadow',amp:1,hill:16,pads:[[0,0,24],[-40,0,12]],tufts:900,rocks:60,seed:28});
// ---- New York harbour (SY=-200): British fleet, HMS Eagle (64 guns, ~48 m) ----
const SY=-200,SE=V(0,SY,0);const sea=makeSea({pos:SE,color:'#24465a'});
{const sh=mesh(new THREE.PlaneGeometry(260,50).rotateX(-Math.PI/2),M(rep(TX.grass,30,6),'#5a7a4a'),false,true);sh.position.set(SE.x,SE.y+1,SE.z-110);scene.add(sh)}
[...Array(7)].forEach((_,i)=>{const h=PK.dutchHouse?PK.dutchHouse():PK.suburbHouse();h.position.set(SE.x-40+i*12,SE.y+1,SE.z-100);scene.add(h)});
const EG=V(SE.x+10,SE.y+.4,SE.z-30);const eagle=PK.galleon({trim:'#c9a03a'});eagle.scale.setScalar(3);eagle.position.copy(EG);eagle.rotation.y=.35;scene.add(eagle);
const fleet=[[-40,-60,.2],[40,-70,-.3],[-88,-25,.5],[92,-30,-.1]].map(([dx,dz,ry])=>{const g=PK.galleon();g.scale.setScalar(2.4);g.position.set(SE.x+dx,SE.y+.4,SE.z+dz);g.rotation.y=ry;scene.add(g);return g});
const lanterns=[];[[EG.x-8,EG.y+12,EG.z],[EG.x+14,EG.y+10,EG.z+4],[EG.x,EG.y+30,EG.z-3]].forEach(p=>{const l=new THREE.PointLight('#ffc878',0,26,1.5);l.position.set(...p);scene.add(l);lanterns.push(l)});
const tur=PK.turtleSub();scene.add(tur);
// ---- underwater set (UY=-400): ship's keel above, murky water ----
const UY=-400,UW=V(0,UY,0);
{const surf=mesh(new THREE.PlaneGeometry(200,200).rotateX(Math.PI/2),new THREE.MeshBasicMaterial({color:'#3f6f86',side:THREE.DoubleSide,transparent:true,opacity:.92}),false,false);surf.position.set(0,UY+8,0);scene.add(surf);
 const bed=mesh(new THREE.PlaneGeometry(200,200).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:rep(TX.sand,20,20),color:'#3a4a3e',roughness:1}),false,true);bed.position.set(0,UY-8,0);scene.add(bed);
 const r=rng(8);const rocks=[];for(let i=0;i<40;i++)rocks.push(new THREE.IcosahedronGeometry(.6+r()*1.4,0).translate((r()-.5)*80,UY-7.6,(r()-.5)*60));scene.add(mesh(mergeGeos(rocks),new THREE.MeshStandardMaterial({color:'#2e3a32',flatShading:true})))}
const hull=PK.galleon();hull.scale.setScalar(3);hull.position.set(0,UY+8.6,0);hull.rotation.y=Math.PI/2;scene.add(hull);hull.updateMatrixWorld(true);const KEELY=(()=>{let m=1e9;hull.traverse(o=>{if(o.isMesh){const b=new THREE.Box3().setFromObject(o),c=b.getCenter(V(0,0,0));if(Math.abs(c.x)<3&&Math.abs(c.z)<6)m=Math.min(m,b.min.y)}});return m<1e8?m:UY+6.5})();
const uwL=new THREE.PointLight('#9ad0e0',220,40,1.2);uwL.position.set(2,UY+4,6);scene.add(uwL);
const tur2=PK.turtleSub();scene.add(tur2);const TURY=KEELY-tur2.userData.drillTop-.02;
// ---- Saybrook workshop (x=-40) ----
const RM=V(-40,0,0);makeRoom({pos:RM,w:12,d:10,h:4.6,wall:'#a8906a',wains:'#5a4430',floor:'#6a5034'});
const tur3=PK.turtleSub();tur3.position.set(RM.x+.6,0,RM.z-1.6);scene.add(tur3);
const bench=PK.desk({wood:'#6a4a30'});bench.scale.setScalar(1.2);bench.position.set(RM.x-3,0,RM.z-3);scene.add(bench);
const modernSub=PK.submarine();scene.add(modernSub);
// ---- people ----
const bush=charCard('scholar',1.8);scene.add(bush);const lee=charCard('colonial',1.82);scene.add(lee);const brits=[charCard('english17',1.84),charCard('english17',1.8)];brits.forEach(c=>scene.add(c));
const FX=fxPool(60);
// ---- cards ----
const ideaCard=cardMesh(660,700,2.3,(g,s)=>{cardPaper(g,660,700);g.fillStyle='#9ab8cc';g.fillRect(40,260,580,380);g.fillStyle='#6b4a2e';g.strokeStyle='#1b1519';g.lineWidth=8;g.beginPath();g.moveTo(80,250);g.lineTo(580,250);g.lineTo(520,330);g.lineTo(140,330);g.closePath();g.fill();g.stroke();
  g.fillStyle='#ece2c8';g.fillRect(320,110,12,140);g.beginPath();g.moveTo(332,120);g.lineTo(450,180);g.lineTo(332,230);g.fill();const k=s.k||0;g.fillStyle='#7a5634';g.beginPath();g.ellipse(160+k*170,520-k*130,46,60,0,0,7);g.fill();g.stroke();
  g.fillStyle='#1b1519';g.font='900 40px Poppins, Arial';g.textAlign='center';g.fillText('MENYELAM KE BAWAH KAPAL',330,80);if(s.steps){g.font='900 30px Poppins, Arial';['1 MENEMPEL','2 MENGEBOR','3 BOM WAKTU'].forEach((tx,i)=>{g.globalAlpha=(s.k||0)*3>i?1:.25;g.fillText(tx,330,440+i*60)});g.globalAlpha=1}});ideaCard.visible=false;scene.add(ideaCard);
const airCard=cardMesh(620,700,2.3,(g,s)=>{cardPaper(g,620,700);g.textAlign='center';g.fillStyle='#fbf4e4';g.strokeStyle='#1b1519';g.lineWidth=10;g.beginPath();g.arc(310,380,190,0,7);g.fill();g.stroke();const a=(s.k||0)*Math.PI-Math.PI/2;
  g.fillStyle='rgba(44,90,160,.3)';g.beginPath();g.moveTo(310,380);g.arc(310,380,180,-Math.PI/2,a);g.fill();g.lineWidth=12;g.beginPath();g.moveTo(310,380);g.lineTo(310+Math.cos(a)*160,380+Math.sin(a)*160);g.stroke();g.fillStyle='#1b1519';g.font='900 44px Poppins, Arial';g.fillText('UDARA ± 30 MENIT 🫧',310,110)});airCard.visible=false;scene.add(airCard);
const bikeCard=cardMesh(660,700,2.3,(g,s)=>{cardPaper(g,660,700);g.textAlign='center';g.fillStyle=s.water?'#9ab8cc':'#c9a06a';g.fillRect(150,170,360,460);g.strokeStyle='#1b1519';g.lineWidth=8;g.strokeRect(150,170,360,460);
  g.beginPath();g.arc(260,520,50,0,7);g.arc(400,520,50,0,7);g.stroke();g.beginPath();g.moveTo(260,520);g.lineTo(330,420);g.lineTo(400,520);g.moveTo(330,420);g.lineTo(330,360);g.stroke();g.fillStyle='#f2ece1';g.beginPath();g.arc(330,300,40,0,7);g.fill();g.stroke();
  if(s.water){g.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<8;i++){g.beginPath();g.arc(190+(i*53)%300,220+(i*71)%300,10+i%3*5,0,7);g.fill()}}g.fillStyle='#1b1519';g.font='900 40px Poppins, Arial';g.fillText(s.water?'... DI BAWAH AIR + NYETIR':'SEPEDA STATIS DI LEMARI',330,110)});bikeCard.visible=false;scene.add(bikeCard);
Object.assign(Y,{y75:makeYear('1775'),tname:makeYear('TURTLE'),y76:makeYear('SEPTEMBER 1776'),eag:makeYear('HMS EAGLE')});
//@@STORY
MUSIC_MODE='comic';PRESET_B='sea';
const PROPER=new Set(['amerika','inggris','new','york','yale','david','bushnell','turtle','september','sersan','ezra','lee','hms','eagle']);
const FIX={'nyu':'New','yeil':'Yale','defid':'David','busnel':'Bushnell','tertel':'Turtle','tertel.':'Turtle.','tertel,':'Turtle,','li':'Lee','ha':'H','em':'M','es':'S','igel':'Eagle','igel.':'Eagle.'};
const t_hookEnd=A('tahun',1);
const S=[[0,'h1'],[A('digerakkan'),'h2'],[A('engkol',1),'h3'],
  [A('tahun',1),'y75'],[A('armada'),'fleet'],[A('mahasiswa'),'bush'],[A('kapal',2),'idea'],[A('hasilnya'),'name'],[A('tong'),'shape'],
  [A('untuk',1),'dive'],[A('untuk',2),'crank'],[A('udaranya'),'air'],[A('rencananya'),'plan'],[A('september'),'y76'],[A('menuju'),'eagle'],
  [A('untungnya'),'under'],[A('sialnya'),'drill'],[A('udara',1),'retreat'],[A('bomnya'),'boom'],
  [A('bayangkan'),'game1'],[A('menyetir',2),'game2'],[A('gagal'),'legacy'],[A('karena'),'final1'],[A('memulai'),'final2'],[END+5,'end']];
const HOST_SHOTS=['h3','idea','air','plan','game1','game2','final1','final2'];
const GLIDE={shape:0.8};
CAP_HIDE.push([A('tahun',1),A('1775',1,true)],[A('september'),A('1776',1,true)]);
const DIPS=[[A('tahun',1),'#ffffff',.22],[A('sialnya'),'#000000',.15],[A('bayangkan'),'#ffffff',.18]];
const FLASHES=[[A('mentok'),.12,.4],[A('meledak')+.1,.25,.5]];
const IMPACTS=[[.05,.04],[A('tangan'),.05],[A('turtle',1),.05],[A('mentok'),.08],[A('meledak'),.1]];
const UWS=['h1','under','drill'];
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'sea',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};
  const T2=V(0,TURY+.2,0);
  switch(s.id){
    case 'h1': O(V(-4+clamp(t/2.4)*4,T2.y,0),[-4.2,-.7,5],[-3,-.5,4],[0,1,0]);r.fill=1.6;r.pb='sea';r.preset=.55;r.fov=44;r.creep=0;r.roll=-5+lt*3;break;
    case 'under': O(T2,[4.4,-.6,4.8],[3.3,-.4,3.8],[0,1.2,0]);r.fill=1.6;r.focus=T2.clone().add(V(0,1,0));r.fstop=2.4;r.pb='sea';r.preset=.55;r.fov=44;break;
    case 'drill': O(T2,[1.7,1.1,2.4],[1.35,1.2,1.9],[.1,1.85,-.05]);r.fill=1.6;r.focus=T2.clone().add(V(.2,1.9,-.1));r.fstop=2;r.pb='sea';r.preset=.55;r.fov=38;r.creep=0;r.roll=Math.sin(t*30)*.5;break;
    case 'h2': case 'crank': O(V(RM.x+.6,1.35,RM.z-1.6),[4.6,.6,3.6],[4,.5,3.1],[.6,0,0]);r.preset=.5;r.pb='golden';r.fov=36;r.creep=0;break;
    case 'y75': O(EG,[-60,10,70],[-50,9,60],[0,6,-20]);r.pb='dusk';r.fov=48;r.creep=0;break;
    case 'fleet': O(EG,[40,14,60],[30,12,54],[-10,6,-20]);r.pb='dusk';r.fov=50;r.creep=0;break;
    case 'bush': O(RM,[2.6,1.8,5],[2.2,1.8,4.4],[-.4,1.3,-1.6]);r.preset=.5;r.pb='golden';r.fov=44;break;
    case 'name': O(V(RM.x+.6,1.4,RM.z-1.6),[-3.6,.9,6],[3.6,.9,6],[0,.3,0]);r.preset=.5;r.pb='golden';r.fov=40;r.creep=0;break;
    case 'shape': O(V(RM.x+.6,1.4,RM.z-1.6),[0,3.4,5.4],[0,3,4.8],[0,0,0]);r.preset=.5;r.pb='golden';r.fov=40;r.creep=0;break;
    case 'dive': case 'retreat': case 'y76': O(V(SE.x-30+(s.id==='retreat'?(t-s.t0)*1.2:0),SE.y-.4,SE.z+6),s.id==='dive'?[-4.5,.6,6]:[-8,1.4,10],s.id==='dive'?[-3.5,.4,4.6]:[-6,1.2,8],s.id==='dive'?[0,.4,0]:[0,.4,0]);r.pb=s.id==='retreat'?'golden':'night';r.fill=1.8;r.fov=42;r.creep=0;r.roll=s.id==='dive'?-4:0;break;
    case 'eagle': O(EG,[-40,1.4,40],[-34,1.3,34],[0,14,0]);r.pb='night';r.fill=1.8;r.fov=48;r.roll=3;r.creep=0;break;
    case 'boom': O(EG,[-50,6,50],[-46,6,46],[-14,4,14]);r.pb='golden';r.fov=48;r.creep=0;break;
    case 'legacy': O(V(SE.x-30,SE.y,SE.z+20),[6,1,16],[2,.9,14],[0,1.6,0]);r.pb='golden';r.fill=1.6;r.fov=44;r.creep=0;break;
    case 'final2': O(V(0,0,0),[3.3,1.85,12.2],[3.25,1.85,12.0],[2.95,1.95,9.0]);r.pb='day';r.fov=36;r.creep=.004;break;
    default: hostCam(r,O,['idea','air','plan','game1','game2'].includes(s.id));r.pb='day';
  }
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.underwater(w,2.6,1);S.crank(w+.2,10,.6);S.bubbles(w+.4,10,.8)}],[A('digerakkan'),(S,w)=>{S.crank(w,10,1);S.creak(w+.5,.6)}],[A('tangan'),(S,w)=>S.pop(w)],
  [A('tahun',1),(S,w)=>{S.timpani(w);S.waves(w,3,.6)}],[A('armada'),(S,w)=>{S.creak(w,1);S.gull(w+.6,.6)}],[A('mahasiswa'),(S,w)=>{S.dig(w+.2,2,.4);S.clang(w+.8,600,.25)}],[A('ide'),(S,w)=>S.pop(w)],
  [A('turtle',1),(S,w)=>{S.timpani(w);S.creak(w+.3,.5)}],[A('tong'),(S,w)=>S.thud(w,.6)],[A('menyelam'),(S,w)=>{S.splash(w,.6);S.bubbles(w+.2,12,.8)}],[A('tangki'),(S,w)=>S.underwater(w,1.6,.6)],
  [A('maju'),(S,w)=>S.crank(w,12,.9)],[A('udaranya'),(S,w)=>{S.tick(w,5,.6);S.heartbeat(w+.4,2,.4)}],[A('rencananya'),(S,w)=>{S.pop(w+.3);S.pop(w+1.2);S.pop(w+2.1)}],
  [A('september'),(S,w)=>{S.timpani(w);S.waves(w,3,.7)}],[A('menuju'),(S,w)=>{S.creak(w,1);S.bubbles(w+.6,6,.5)}],[A('untungnya'),(S,w)=>{S.underwater(w,2,.8);S.heartbeat(w+.3,3,.5)}],
  [A('sialnya'),(S,w)=>S.drill(w,1.4,1)],[A('mentok'),(S,w)=>{S.clang(w,1100,1);S.screech(w+.05,.4,.7)}],[A('menancap'),(S,w)=>S.drill(w,.8,.8)],[A('udara',1),(S,w)=>{S.bubbles(w,8,.6);S.crank(w+.6,8,.6)}],
  [A('bomnya'),(S,w)=>S.tick(w,3,.6)],[A('meledak'),(S,w)=>{S.boom(w,1,.3);S.splashBig(w+.2,1)}],[A('bayangkan'),(S,w)=>S.pop(w)],[A('menyetir',2),(S,w)=>S.bubbles(w,6,.6)],
  [A('gagal'),(S,w)=>{S.horn(w+.8,1.4,.5)}],[A('karena')-.15,(S,w)=>S.whoosh(w)],[A('memulai'),(S,w)=>S.pop(w+.2)],
];
function ambience(t){const s=shotAt(t).id;const uw=UWS.includes(s),harbor=['y75','fleet','dive','retreat','y76','eagle','boom','legacy'].includes(s),ws=['h2','crank','bush','name','shape'].includes(s);
  return{engine:0,strain:0,beds:{underwater:uw?.7:(s==='dive'?.3:0),sea:harbor?.5:0,harbor:harbor?.3:0,gulls:['fleet','retreat','legacy'].includes(s)?.6:0,night:['y76','eagle'].includes(s)?.5:0,room:ws?.4:0,clock:ws?.25:0,wind:harbor?.2:.1}}}
//@@UPDATE
  const shS=shotAt(t),ltS=t-shS.t0;FX.reset();
  const harbor=['y75','fleet','dive','retreat','y76','eagle','boom','legacy'].includes(sid);sea.visible=harbor;if(harbor)sea.userData.waves(t,.3);
  lanterns.forEach(l=>l.intensity=['y76','eagle'].includes(sid)?60:0);
  [eagle,...fleet].forEach((g,i)=>{g.rotation.z=Math.sin(t*.6+i)*.02});
  // harbour Turtle: dives in 'dive', approaches at night, surfaces at dawn
  tur.visible=['dive','retreat','y76'].includes(sid);if(tur.visible){const base=V(SE.x-30,SE.y,SE.z+6);let y=SE.y-.6;if(sid==='dive')y=SE.y-.6-clamp((t-A('menyelam'))/2.2)*1.05;if(sid==='retreat')base.x+= (t-shS.t0)*1.2;
    tur.position.set(base.x,y,base.z);tur.userData.screwF.rotation.x=t*14;tur.rotation.y=sid==='y76'?.4:0;if(sid==='dive'&&t>A('menyelam'))for(let j=0;j<10;j++){const q=(t*1.6+j/10)%1;FX.puff(tur.position.clone().add(V(Math.sin(j)*.6,1.6+q*1.4,Math.cos(j)*.6)),.12+q*.25,.8*(1-q),'#e8f6ff')}}
  // underwater Turtle under the keel
  tur2.visible=UWS.includes(sid);if(tur2.visible){const k=sid==='h1'?clamp(t/2.4):1;tur2.position.set(-4+k*4,TURY-(1-k)*1.2-.12+Math.sin(t*1.3)*.08,0);tur2.userData.screwF.rotation.x=t*16;tur2.userData.screwV.rotation.y=t*10;
    const drilling=sid==='drill';tur2.userData.drill.rotation.y=drilling?t*30:0;tur2.userData.drill.position.y=tur2.userData.drillY+(drilling?Math.sin(t*20)*.03:0);
    for(let j=0;j<8;j++){const q=(t*1.2+j/8)%1;FX.puff(tur2.position.clone().add(V(-.2-q*.3,1.9+q*4,Math.sin(j*3)*.6)),.06+q*.14,.7*(1-q),'#dff4ff')}
    if(drilling&&t>A('mentok')-.05)for(let j=0;j<10;j++){const q=((t*3)+j/10)%1;FX.puff(tur2.position.clone().add(V(.2+Math.sin(j*2)*q*.6,tur2.userData.drillTop+q*.3,Math.cos(j*2)*q*.6)),.022,(1-q),'#ffe27a','#ffb02a')}}
  tur3.visible=['h2','crank','bush','name','shape'].includes(sid);if(tur3.visible){tur3.userData.screwF.rotation.x=['h2','crank'].includes(sid)?t*12:0;tur3.rotation.y=sid==='name'?(t-shS.t0)*.4:(sid==='shape'?(t-shS.t0)*.8:0)}
  // explosion in the river
  if(sid==='boom'){const T0=A('meledak');if(t>T0)for(let j=0;j<22;j++){const q=((t-T0)*.5+j/22)%1;FX.puff(EG.clone().add(V(-22+Math.sin(j)*3,q*16,22+Math.cos(j)*3)),1.2+q*4,.85*(1-q),j%4?'#f2f8fa':'#ffb04a',j%4?null:'#a04000')}}
  modernSub.visible=sid==='legacy';if(modernSub.visible){modernSub.position.set(SE.x-26,SE.y+.1,SE.z+12);tur.visible=true;tur.position.set(SE.x-33,SE.y-.4,SE.z+18);tur.rotation.y=0}
  // people
  [bush,lee,...brits].forEach(c=>c.visible=false);
  if(sid==='bush'){putC(bush,RM.x-1.4,RM.z-1,{expr:'focus',armR:[1.8,.6],handR:'point',look:1},t)}
  if(sid==='y76'){putC(lee,tur.position.x,tur.position.z,{expr:'worried',armR:[2.6,1.4],handR:'fist',look:1},t,tur.position.y+tur.userData.hullTop-1.25)}
  
  // cards
  showC(ideaCard,['idea','plan'].includes(sid),HC,t,shS.t0+.1,.8,{steps:sid==='plan'?1:0,k:+clamp((t-shS.t0)/2.4).toFixed(2)});
  showC(airCard,sid==='air',HC,t,shS.t0+.1,.8,{k:+clamp((t-shS.t0)/2.4).toFixed(2)});
  showC(bikeCard,['game1','game2'].includes(sid),HC,t,A('bayangkan'),.8,{water:sid==='game2'?1:0});
  const ST={h3:'hook',idea:'point',air:'worried',plan:'point',game1:'point',game2:'shock',final1:'open',final2:'wink'};
  hostDo(t,shS,HOST_SHOTS.includes(sid),ST[sid]||'point',['game2','final2'].includes(sid));
  // 3D text
  pop3D(Y.y75,t,A('1775'),[EG.x,EG.y+40,EG.z-20],10,0,sid==='y75');
  pop3D(Y.tname,t,A('turtle',1),[RM.x+.6,3.6,RM.z-1.6],1.2,0,sid==='name');
  pop3D(Y.y76,t,A('september'),[tur.position.x-2.6,SE.y+2.7,tur.position.z+3.6],1.2,0,sid==='y76');
  pop3D(Y.eag,t,A('menuju'),[EG.x-16,EG.y+20,EG.z+16],3.6,-.78,sid==='eagle');
