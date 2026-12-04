// 022 — Operation Gold: the Berlin tunnel the Soviets knew about from day one (1954–1956).
//@@SET
CINE={light:{sun:1.6,hemi:.5,fill:.85,el:[10,22],exp:1.1},bloom:{amt:.45,th:1},grade:{split:.5,warm:.5,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.6,cool:.4},flash:'#ffe2b0',noHookFlash:true};
ENVOPT={particles:'dust',birds:3,wind:1,indoor:[[-40,0,9],[40,0,9]],clouds:false};
TOWN.forEach(o=>o.visible=false);
makeGround({kind:'grass',amp:.8,hill:16,pads:[[0,0,24],[-40,0,12],[40,0,12]],tufts:900,rocks:30,seed:22});
// ---- underground diorama (UY=-120): earth slab cut open, West warehouse, border fence, East road with Soviet cables ----
const UY=-120,UD=V(0,UY,0);
{const earth=new THREE.MeshStandardMaterial({map:rep(TX.sand,12,3),color:'#7a5a3c',roughness:.95});const slab=mesh(new THREE.BoxGeometry(90,40,10),earth);slab.position.set(0,UY-20,-5);slab.userData.noclip=1;scene.add(slab);
  const strata=[];for(let i=0;i<5;i++)strata.push(new THREE.BoxGeometry(64,.12,.05).translate(0,UY-1.5-i*2.1,.01));{const sm=mesh(mergeGeos(strata),new THREE.MeshStandardMaterial({color:'#5a3e28'}),false,false);sm.userData.noclip=1;scene.add(sm)}
  const top=mesh(new THREE.BoxGeometry(64,.3,10),new THREE.MeshStandardMaterial({map:rep(TX.grass,12,2),color:'#6a8a4a'}));top.position.set(0,UY+.15,-5);top.userData.noclip=1;scene.add(top);
  const rd=mesh(new THREE.BoxGeometry(14,.32,10),new THREE.MeshStandardMaterial({map:rep(TX.road,4,2),color:'#5a5a5e'}));rd.position.set(22,UY+.18,-5);rd.userData.noclip=1;scene.add(rd)}
const dioL=new THREE.PointLight('#fff2d8',420,80,1.1);dioL.position.set(-6,UY+2,18);scene.add(dioL);{const dk=new THREE.PointLight('#ffd49a',260,70,1.2);dk.position.set(-20,UY+14,8);scene.add(dk)}
const whD=PK.hangar({w:10,l:8,h:4});whD.scale.setScalar(.8);whD.position.set(-22,UY+.3,-5);scene.add(whD);
const domeD=PK.radome();domeD.scale.setScalar(.35);domeD.position.set(-14.5,UY+.3,-3);scene.add(domeD);
const fenceD=PK.barbedFence(10);fenceD.rotation.y=Math.PI/2;fenceD.position.set(8,UY+.3,-5);scene.add(fenceD);
const CABY=UY-2.2;const cablesD=mesh(mergeGeos([-.5,0,.5].map(z=>new THREE.CylinderGeometry(.22,.22,10.8,10).rotateX(Math.PI/2).translate(22+z*1.6,CABY,-4.6))),new THREE.MeshStandardMaterial({color:'#2a2a2a',emissive:'#3a2a00',roughness:.5}));scene.add(cablesD);
const TUBY=UY-3.2;const tube=mesh(new THREE.CylinderGeometry(.9,.9,1,16).rotateZ(Math.PI/2).translate(.5,0,0),new THREE.MeshStandardMaterial({color:'#d8b878',emissive:'#5a4420',roughness:.7}),false,false);tube.position.set(-22,TUBY,.05);scene.add(tube);
const shaft=mesh(new THREE.CylinderGeometry(.9,.9,3.2,16),new THREE.MeshStandardMaterial({color:'#d8b878',emissive:'#5a4420'}),false,false);shaft.position.set(-22,UY-1.6,.05);scene.add(shaft);
// ---- tunnel interior (TY=-200) ----
const TY=-200;const tun=PK.tunnel({len:40});tun.position.set(0,TY,0);scene.add(tun);const tap=PK.cableTap();tap.position.set(21,TY-.3,0);scene.add(tap);
const tunL=new THREE.PointLight('#ffe2a8',30,20,1.3);tunL.position.set(12,TY+1.6,0);scene.add(tunL);const tunL2=new THREE.PointLight('#ffe2a8',22,20,1.3);tunL2.position.set(-6,TY+1.6,0);scene.add(tunL2);
// ---- West: radar-station cover warehouse (surface, x=60) + East street (x=100) ----
const WH=V(60,0,-20);const wh=PK.hangar({w:24,l:20,h:8});wh.position.copy(WH);scene.add(wh);const dome=PK.radome();dome.position.set(WH.x+8,0,WH.z+12);scene.add(dome);
const fence=PK.barbedFence(40);fence.rotation.y=Math.PI/2;fence.position.set(80,0,-10);scene.add(fence);
const sand=[];for(let i=0;i<24;i++)sand.push(new THREE.SphereGeometry(.45,8,6).scale(1,.55,.8).translate(WH.x-4+(i%6)*.8,.25+Math.floor(i/6)*.4,WH.z+4+(i%3)*.3));const sandM=mesh(mergeGeos(sand),new THREE.MeshStandardMaterial({color:'#b09a72',roughness:.95}));scene.add(sandM);
const ES=V(100,0,-10);{const rd=mesh(new THREE.PlaneGeometry(14,80).rotateX(-Math.PI/2),M(rep(TX.road,3,16),'#55575a'),false,true);rd.position.set(ES.x,.05,ES.z);scene.add(rd)}
const pit=mesh(new THREE.CylinderGeometry(1.6,1.6,.2,18),new THREE.MeshStandardMaterial({color:'#2a1e16'}),false,false);pit.position.set(ES.x,.06,ES.z+4);scene.add(pit);
const elamps=[0,1].map(i=>{const l=PK.searchlight();l.position.set(ES.x-4+i*8,0,ES.z+9);l.userData.head.rotation.z=-.5;l.userData.beam.scale.set(1,8,1);scene.add(l);return l});
// ---- offices (x=-40 London/CIA planning + recording; x=40 Soviet office) ----
const RM=V(-40,0,0);makeRoom({pos:RM,w:12,d:10,h:4.2,wall:'#c8c2b0',wains:'#4a3e34',floor:'#5e4a3a',kit:'mr-022-0'});
const tbl=new THREE.Group();tbl.add(mesh(new THREE.BoxGeometry(4,.1,2).translate(0,.85,0),new THREE.MeshStandardMaterial({color:'#4a3426'})));[[-1.8,-.8],[1.8,-.8],[-1.8,.8],[1.8,.8]].forEach(([x,z])=>tbl.add(mesh(new THREE.BoxGeometry(.1,.85,.1).translate(x,.42,z),new THREE.MeshStandardMaterial({color:'#3a2a1e'}))));tbl.position.set(RM.x,0,RM.z-1.5);scene.add(tbl);
const map=cardMesh(700,420,1.8,(g,s)=>{g.fillStyle='#e9e0c8';g.fillRect(0,0,700,420);g.strokeStyle='#8a7a5a';g.lineWidth=2;for(let i=0;i<14;i++){g.beginPath();g.moveTo(i*50,0);g.lineTo(i*50+30,420);g.stroke()}g.strokeStyle='#c0302f';g.lineWidth=8;g.setLineDash([18,12]);g.beginPath();g.moveTo(380,0);g.lineTo(360,420);g.stroke();g.setLineDash([]);
  g.fillStyle='#1b1519';g.font='900 34px Poppins, Arial';g.fillText('BARAT',120,60);g.fillText('TIMUR',520,60);g.strokeStyle='#2c5aa0';g.lineWidth=10;g.beginPath();g.moveTo(150,260);g.lineTo(150+(s.k||0)*330,260);g.stroke();g.fillStyle='#2a2a2a';g.fillRect(470,180,26,160)});
map.visible=false;scene.add(map);
const recs=[0,1,2,3].map(i=>{const r=PK.reelRecorder();r.scale.setScalar(1.0);r.position.set(RM.x-4.6+i*1.4,.9,RM.z-3.6);scene.add(r);return r});
const recDesk=mesh(new THREE.BoxGeometry(6,.9,.9),new THREE.MeshStandardMaterial({color:'#5a5a52'}));recDesk.position.set(RM.x-2.5,.45,RM.z-3.6);scene.add(recDesk);
const SO=V(40,0,0);makeRoom({pos:SO,w:12,d:10,h:4.2,wall:'#b8b49a',wains:'#3e3a2a',floor:'#5a4a38',kit:'mr-022-1'});const sdesk=PK.desk({wood:'#3a2a1e'});sdesk.scale.setScalar(1.3);sdesk.position.set(SO.x,0,SO.z-1.6);scene.add(sdesk);
const file=cardMesh(500,360,.7,(g,s)=>{g.fillStyle='#d8c89a';g.fillRect(0,0,500,360);g.strokeStyle='#1b1519';g.lineWidth=5;g.strokeRect(10,10,480,340);g.fillStyle='#c0302f';g.font='900 46px Poppins, Arial';g.fillText('СЕКРЕТНО',90,80);g.strokeStyle='#2c5aa0';g.lineWidth=8;g.beginPath();g.moveTo(60,240);g.lineTo(440,240);g.stroke();g.fillStyle='#1b1519';g.font='800 28px Poppins, Arial';g.fillText('terowongan · 450 m',120,310)});file.visible=false;scene.add(file);
// ---- people ----
const blake=charCard('suit',1.84);scene.add(blake);const cia=[charCard('suit',1.85),charCard('officer',1.84),charCard('scholar',1.8)];cia.forEach(c=>scene.add(c));
const tech=charCard('tech',1.82);scene.add(tech);const sov=charCard('soviet',1.86);scene.add(sov);const digs=[charCard('soviet',1.8),charCard('worker',1.8)];digs.forEach(c=>scene.add(c));
const press=[charCard('photog',1.8),charCard('reporter',1.8)];press.forEach(c=>scene.add(c));const wk=[charCard('worker',1.8),charCard('gi',1.82)];wk.forEach(c=>scene.add(c));
const FX=fxPool(40);
const spot=new THREE.SpotLight('#fff4d0',0,14,.3,.4,1.2);spot.position.set(RM.x-.6,4,RM.z+1);spot.target.position.set(RM.x-.6,1,RM.z-.6);scene.add(spot,spot.target);
// ---- cards ----
const peepCard=cardMesh(660,700,2.3,(g,s)=>{cardPaper(g,660,700);g.fillStyle='#c9b08a';g.fillRect(300,120,60,520);g.strokeStyle='#1b1519';g.lineWidth=8;g.strokeRect(300,120,60,520);g.fillStyle='#1b1519';g.beginPath();g.arc(330,360,18,0,7);g.fill();
  g.fillStyle='#f2ece1';g.beginPath();g.ellipse(200,360,70,80,0,0,7);g.fill();g.stroke();g.fillStyle='#1b1519';g.beginPath();g.arc(240,350,8,0,7);g.fill();
  g.fillStyle='#f2ece1';g.beginPath();g.ellipse(470,360,70,80,0,0,7);g.fill();g.stroke();g.fillStyle='#1b1519';if(s.knew){g.beginPath();g.arc(445,345,8,0,7);g.arc(490,345,8,0,7);g.fill();g.lineWidth=7;g.beginPath();g.arc(468,380,26,.2,Math.PI-.2);g.stroke();g.font='900 40px Poppins, Arial';g.textAlign='center';g.fillText('"udah tahu kok 😏"',330,90)}
  else{g.beginPath();g.arc(450,350,8,0,7);g.arc(492,350,8,0,7);g.fill();g.font='900 40px Poppins, Arial';g.textAlign='center';g.fillText('NGINTIP...',330,90)}});peepCard.visible=false;scene.add(peepCard);
Object.assign(Y,{y54:makeYear('1954'),m450:makeYear('± 450 M'),y55:makeYear('MEI 1955'),y56:makeYear('APRIL 1956'),radar:makeYear('"STASIUN RADAR"'),peek:makeYear('NGINTIP...'),knew:makeYear('DIA UDAH TAHU!')});
makeMist([{c:V(80,0,-140),r:[200,50],n:24,s:[30,60],y:[1,7],op:.3},{c:V(80,0,-60),r:[260,240],n:22,s:[60,120],y:[70,110],op:.45,drift:3}],{seed:22});
// ---- analogy maquette on the CIA planning table: two rooms, a hole in the wall, the neighbour already knows ----
const PT=V(RM.x,.9,RM.z-1.5),peep=new THREE.Group();peep.position.copy(PT);scene.add(peep);peep.visible=false;
{const wd=new THREE.MeshStandardMaterial({map:rep(TX.wood,2,1),color:'#8a6a48',roughness:.8}),pl=new THREE.MeshStandardMaterial({map:rep(TX.plaster,1,1),color:'#d9cdb2',roughness:.9}),pl2=new THREE.MeshStandardMaterial({map:rep(TX.plaster,1,1),color:'#b7c2c9',roughness:.9});
 peep.add(mesh(new THREE.BoxGeometry(1.0,.03,.56).translate(0,.015,0),wd));peep.add(mesh(new THREE.BoxGeometry(.5,.28,.02).translate(-.25,.17,-.27),pl));peep.add(mesh(new THREE.BoxGeometry(.5,.28,.02).translate(.25,.17,-.27),pl2));
 /* dividing wall with a peephole at y .17 */[[0,.03,.25,.31,.02],[0,.03,.25,-.09,.31]].forEach(()=>{});
 const wall=(y0,y1,z0,z1)=>peep.add(mesh(new THREE.BoxGeometry(.025,y1-y0,z1-z0).translate(0,(y0+y1)/2,(z0+z1)/2),pl));wall(.03,.155,-.26,.28);wall(.185,.31,-.26,.28);wall(.155,.185,-.26,-.015);wall(.155,.185,.015,.28);
 peep.add(mesh(new THREE.BoxGeometry(.1,.06,.06).translate(-.35,.06,-.15),wd));peep.add(mesh(new THREE.BoxGeometry(.14,.05,.09).translate(.32,.055,-.12),new THREE.MeshStandardMaterial({color:'#6a2a24'})))}
const peeper=charCard('suit',1.8),neigh=charCard('soviet',1.8);[peeper,neigh].forEach(c=>{c.scale.setScalar(.1);scene.add(c);c.visible=false});
const eyeLine=mesh(new THREE.CylinderGeometry(.002,.012,1,8,1,true).translate(0,.5,0),new THREE.MeshBasicMaterial({color:'#ffd21f',transparent:true,opacity:.6,toneMapped:false,depthWrite:false,side:THREE.DoubleSide}),false,false);eyeLine.layers.set(L_FX);scene.add(eyeLine);eyeLine.visible=false;
//@@STORY
MUSIC_MODE='spy';PRESET_B='day';
const PROPER=new Set(['cia','soviet','berlin','timur','barat','inggris','mei','george','blake','april']);
const FIX={'jorj':'George','bleik':'Blake','bleik.':'Blake.','bleik,':'Blake,','si':'C','ai':'I','ei':'A'};
const t_hookEnd=A('tahun');
const S=[[0,'h1'],[A('menyadap'),'h2'],[A('sejak'),'h3'],
  [A('tahun'),'y54'],[A('di',1),'cable'],[A('dinas'),'plan'],[A('gali'),'dig'],[A('kedoknya'),'cover'],[A('panjangnya'),'len'],[A('tanah',2),'soil'],
  [A('mei'),'tap'],[A('ratusan'),'rec'],[A('masalahnya'),'prob'],[A('duduk'),'blake'],[A('dia',1),'spy'],[A('tahu',2),'know'],
  [A('untungnya'),'luck'],[A('sialnya'),'sial'],[A('april'),'found'],[A('mengundang'),'tour'],
  [A('bayangkan'),'game1'],[A('ternyata'),'game2'],[A('karena',2),'final1'],[A('bocor'),'final2'],[END+5,'end']];
const HOST_SHOTS=['h3','prob','sial','game1','game2','final1','final2'];
const GLIDE={spy:0.8};
CAP_HIDE.push([A('tahun'),A('1954',1,true)],[A('empat'),A('meter',1,true)],[A('mei'),A('1955',1,true)],[A('april'),A('1956',1,true)]);
const DIPS=[[A('tahun'),'#0b0d14',.25],[A('dia',1),'#5a0f0c',.25]];
const IRIS=[[A('bayangkan'),.5],[A('karena',2),.5]];
const FLASHES=[[A('mengundang')+.4,.12,.3],[A('mengundang')+1.3,.12,.3],[A('wartawan')+.5,.12,.3]];   /* press camera flashes, warm and short */
const IMPACTS=[[.05,.05],[A('awal',1),.05],[A('dua'),.05],[A('blake',1),.04],[A('soviet',4),.06],[A('menemukan'),.06],[A('bocor'),.05]];
const digK=t=>clamp((t-A('gali'))/2.8);
// Opa stands ON the cut-away Berlin diorama: the tunnel runs under his feet
const OP=V(WH.x+15,0,WH.z+22);   /* Opa in the yard of the fake 'radar station' that hid the tunnel */
const HS={h3:{c:[3.4,1.5,6.6],c1:[3.1,1.5,6.0],l:[-1.6,2.1,-6],fov:44,roll:3},sial:{c:[-3.6,1.6,6.2],c1:[-3.3,1.6,5.7],l:[1.6,2.1,-6],fov:44,roll:-3},
  final1:{c:[2.6,1.65,6.6],c1:[2.3,1.7,6.0],l:[-1.3,2.1,-6],fov:42,roll:2},final2:{c:[1.0,1.85,3.2],c1:[.9,1.85,2.7],l:[.1,1.95,0],fov:36,roll:0}};   /* low, from the front: Opa on top, the tunnel tube in the cut below him */
const OL=a=>V(OP.x+a[0],OP.y+a[1],OP.z+a[2]);
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'day',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};
  const T=V(0,TY,0),IN=()=>{r.preset=.45;r.pb='golden';r.fill=1.4};
  switch(s.id){
    case 'h1': r.pos=V(-16+lt*7,TY+1.15,0);r.look=V(22,TY+1.3,0);r.fov=50;r.preset=.3;r.pb='night';r.creep=0;r.roll=Math.sin(lt*6)*1.5;break;
    case 'h2': case 'know': O(SO,[1.6,1.5,3.4],[1.2,1.5,2.8],[0,1.2,-1.4]);IN();r.fov=40;break;
    case 'y54': O(V(80,0,-10),[-30,26,40],[-24,22,34],[0,2,-10]);r.fov=50;r.creep=0;break;
    case 'cable': O(UD,[31,2.6,15],[27,1.4,11],[21,-2.2,-4.6]);r.fill=1.3;r.fov=44;r.creep=0;r.focus=V(22,CABY,-4.6);r.fstop=2.8;break;
    case 'plan': O(RM,[-.2,1.5,8],[-.2,1.55,7],[-.2,1.2,-1.4]);IN();r.fov=48;r.focus=V(RM.x,1,RM.z-1.5);break;
    case 'dig': O(UD,[-31,4.5,22],[-27,3.2,18.5],[-18,-1.6,-4]);r.fill=1.3;r.fov=46;r.roll=-3;r.creep=0;r.focus=V(-22,TUBY,0);r.fstop=2.8;break;
    case 'len': {const k=sp;r.pos=V(-26+k*44,UY+3.4,21);r.look=V(-20+k*42,UY-2.4,-4);r.fill=1.3;r.fov=46;r.roll=3;r.creep=0;r.noBokeh=1}break;
    case 'cover': O(WH,[-26,6,40],[-20,5,34],[2,4,0]);r.fov=46;r.creep=0;break;
    case 'soil': O(WH,[-12,2.4,16],[-10,2.2,13],[-2,1,4]);r.fov=44;break;
    case 'tap': O(T,[11,1.2,.4],[13,1.2,.3],[22,1.8,0]);r.preset=.3;r.pb='night';r.fov=44;r.creep=0;break;
    case 'rec': case 'luck': O(RM,[-1.6,1.25,4.8],[-1.9,1.3,4.1],[-2.8,1.3,-2.8]);IN();r.fov=48;r.focus=V(RM.x-2.4,1.4,RM.z-2.6);break;
    case 'blake': O(RM,[.6,1.3,7.4],[.3,1.35,6.6],[-.3,1.45,-1.2]);IN();r.fov=50;r.roll=3;break;
    case 'spy': O(RM,[.2,1.5,2.4],[0,1.55,1.8],[-.6,1.75,-.2]);IN();r.fov=36;r.creep=0;r.roll=-4;r.focus=V(RM.x-.6,1.7,RM.z-.2);r.fstop=1.8;break;
    case 'found': O(ES,[7,1.3,13],[5.5,1.2,10.5],[0,1.3,3]);r.pos.add(CAM.shake(t,.03,1,3));r.pb='night';r.fill=1.9;r.fov=46;r.creep=0;break;
    case 'tour': O(T,[10,1.2,.8],[13,1.2,.6],[22,1.3,0]);r.preset=.4;r.pb='night';r.fov=46;break;
    case 'h3': case 'sial': case 'final1': case 'final2': {const h=HS[s.id];r.pos=P3(OL(h.c).toArray(),OL(h.c1).toArray(),sp);r.look=OL(h.l);r.fov=h.fov;r.roll=h.roll;r.creep=.0012;r.focus=OP.clone().add(V(0,1.6,0));r.fstop=2.4}break;
    case 'prob': O(RM,[2.4,1.6,3.2],[2.1,1.6,2.6],[-.4,1.5,-2.2]);IN();r.fov=44;r.roll=-2;r.focus=V(RM.x+.4,1.5,RM.z-3.1);r.fstop=2.2;break;   /* Opa at the planning table */
    case 'game1': {const L=PT.clone().add(V(0,.12,0));r.pos=CAM.iso(L,lerp(-30,-22,sp),30,lerp(1.4,1.1,sp));r.look=L;r.fov=9;IN();r.focus=L;r.fstop=2.8}break;
    case 'game2': {const k=smoother(seg(t,A('membiarkan')-.4,s.t1+.1)),L=PT.clone().add(V(.1,.12,0)).lerp(PT.clone().add(V(.3,.6,-.9)),k);r.pos=CAM.iso(L,lerp(-22,-8,k),lerp(30,14,k),lerp(1.0,3.0,k));r.look=L;r.fov=9;IN();r.focus=PT.clone();r.fstop=2.8}break;
    default: hostCam(r,O,['game1','game2'].includes(s.id));
  }
  r.pos.add(CAM.hand(t,r.pos,r.look,.003,s.i));
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.steps(w,5,.3,.7,1);S.tape(w,2,.8);S.radio(w+.4,.8,.5)}],[A('menyadap'),(S,w)=>{S.paper(w,.5);S.whoosh(w)}],[A('awal',1),(S,w)=>S.thud(w,.7)],[A('sejak'),(S,w)=>S.pop(w+.2)],
  [A('tahun'),(S,w)=>{S.timpani(w);S.wind(w,2.4,.6)}],[A('dua'),(S,w)=>S.clang(w,380,.3)],[A('kabel',1),(S,w)=>S.hum(w,2,.8)],[A('dinas'),(S,w)=>{S.paper(w,.5);S.pen(w+.6,.8)}],
  [A('gali'),(S,w)=>{S.dig(w,4,.9);S.rumble(w,2.6,.6)}],[A('kedoknya'),(S,w)=>{S.ping(w,.6);S.pop(w+.3)}],[A('panjangnya'),(S,w)=>S.thud(w,.7)],[A('tanah',2),(S,w)=>{S.dig(w,3,.6);S.steps(w+.3,4,.45,.5)}],
  [A('mei'),(S,w)=>{S.timpani(w);S.clang(w+.4,700,.3);S.static(w+.7,.6)}],[A('ratusan'),(S,w)=>{S.tape(w,3,1);S.type(w+.5,10)}],[A('masalahnya'),(S,w)=>S.whoosh(w)],
  [A('duduk'),(S,w)=>{S.creak(w,.5);S.heartbeat(w+.4,2,.6)}],[A('dia',1),(S,w)=>{S.thud(w,.8);S.eerie(w,2,.7)}],[A('tahu',2),(S,w)=>S.paper(w,.4)],[A('diam'),(S,w)=>S.pop(w)],
  [A('untungnya'),(S,w)=>S.tape(w,1.6,.7)],[A('sialnya'),(S,w)=>S.whoosh(w)],[A('april'),(S,w)=>{S.timpani(w);S.dig(w+.4,4,.8);S.siren(w+.2,3,.4)}],[A('menemukan'),(S,w)=>S.crash(w,.6)],
  [A('mengundang'),(S,w)=>{S.shutter(w+.4);S.shutter(w+1.3);S.crowd(w,2,.6)}],[A('wartawan'),(S,w)=>S.shutter(w+.5)],
  [A('bayangkan'),(S,w)=>S.pop(w)],[A('ternyata'),(S,w)=>S.pop(w)],[A('karena',2)-.15,(S,w)=>S.whoosh(w)],[A('bocor'),(S,w)=>S.dig(w+.3,1,.8)],
];
function ambience(t){const s=shotAt(t).id;const tun=['h1','tap','tour'].includes(s),off=['h2','know','plan','rec','luck','blake','spy'].includes(s);
  return{engine:0,strain:0,beds:{tunnel:tun?.6:0,hum:['tap','cable'].includes(s)?.4:0,room:off?.45:0,clock:off?.3:0,typing:['rec','luck'].includes(s)?.5:0,wind:['y54','cover','soil'].includes(s)?.3:0,birds:['y54','cover'].includes(s)?.5:0,city:s==='found'?.4:0,night:s==='found'?.5:0,digging:['dig','len','soil'].includes(s)?.6:0}}}
//@@UPDATE
  const shS=shotAt(t),ltS=t-shS.t0;FX.reset();
  // diorama tunnel growth (West shaft → under the border → under the cables)
  const k=['dig','len'].includes(sid)?digK(t):(['cable','y54'].includes(sid)?0:1);tube.scale.set(.001+k*44,1,1);
  cablesD.material.emissive.set(sid==='cable'||(['dig','len'].includes(sid)&&k>=1)?'#6a4a00':'#000000');
  // tunnel lamps flicker
  tun.userData.lamps.forEach((l,i)=>l.material.emissiveIntensity=.8+Math.sin(t*9+i)*.15);tunL.intensity=30+Math.sin(t*13)*3;
  // surface soil heap grows
  sandM.scale.set(1,sid==='soil'?.6+clamp((t-shS.t0)/3)*.6:1,1);
  // recorders spin
  recs.forEach((r,i)=>{if(r.userData.reels)r.userData.reels.forEach(q=>q.rotation.z-=.25+i*.02)});
  // people
  [blake,...cia,tech,sov,...digs,...press,...wk].forEach(c=>c.visible=false);map.visible=false;file.visible=false;spot.intensity=0;
  if(['plan','blake','spy'].includes(sid)){map.visible=true;map.position.set(RM.x,.91,RM.z-1.5);map.rotation.set(-Math.PI/2,0,0);redraw(map,{k:sid==='plan'?+clamp((t-A('gali'))/1.5).toFixed(2):1});
    if(sid!=='spy')putC(cia[0],RM.x+1.3,RM.z-.4,{expr:'focus',armR:[1.6,.4],handR:'point',look:-1},t);putC(cia[1],RM.x-1.7,RM.z-2.7,{expr:'proud',look:1},t);putC(cia[2],RM.x+.9,RM.z-2.8,{expr:'grin',look:-1},t);
    putC(blake,RM.x-.6,RM.z-.2,{expr:sid==='spy'?'smirk':'deadpan',look:1,glasses:1},t);if(sid!=='plan'){spot.intensity=sid==='spy'?60:30}}
  if(['soil'].includes(sid)){wk.forEach((c,i)=>putC(c,WH.x-6+i*3.4+Math.sin(t*2+i)*.6,WH.z+7,{expr:'deadpan',armR:[2.6,1.4],handR:'fist',armL:[2.6,1.4],handL:'fist',look:i?-1:1},t))}
  if(['rec','luck'].includes(sid)){putC(tech,RM.x-2.4,RM.z-2.6,{expr:sid==='luck'?'grin':'focus',armR:[1.4,.4],handR:'fist',look:-1},t);putC(cia[2],RM.x-4,RM.z-2.4,{expr:'focus',look:1},t)}
  if(['h2','know'].includes(sid)){file.visible=true;file.position.set(SO.x,1.03,SO.z-1.6);file.rotation.set(-Math.PI/2+.3,0,0);redraw(file,{});putC(sov,SO.x+.3,SO.z-2.5,{expr:'smirk',armR:sid==='know'?[2.4,1.7]:[1.4,.4],handR:sid==='know'?'point':'open',look:-1},t)}
  if(sid==='found'){digs.forEach((c,i)=>putC(c,ES.x-1.4+i*2.8,ES.z+4.4,{expr:'deadpan',armR:[2.8,1.2+Math.sin(t*6+i)*.4],handR:'fist',look:i?-1:1},t));for(let j=0;j<8;j++){const q=(t*1.3+j/8)%1;FX.puff(pit.position.clone().add(V(Math.sin(j)*1.2,.3+q*1.5,Math.cos(j)*1.2)),.3+q*.5,.5*(1-q),'#6a5038')}}
  elamps.forEach(l=>l.visible=false);
  if(sid==='tour'){putC(press[0],15.5,0,{expr:'grin',armR:[1.6,.5],handR:'fist',look:1},t,TY+.4);putC(press[1],17.4,.1,{expr:'shock',armL:[2.4,.4],handL:'open',look:1},t,TY+.4);putC(digs[0],19.4,0,{expr:'smirk',armR:[2,.6],handR:'open',look:-1},t,TY+.4)}
  // cards
  peepCard.visible=false;
  {const on=['game1','game2'].includes(sid),g2=sid==='game2';peep.visible=peeper.visible=neigh.visible=eyeLine.visible=on;if(on){map.visible=false;
     peeper.position.copy(PT).add(V(-.07,.03,0));billboardY(peeper);redraw(peeper,{expr:'focus',armR:[1.2,.4],handR:'open',look:1,blink:blinkAt(t)});
     neigh.position.copy(PT).add(V(.2,.03,.05));billboardY(neigh);redraw(neigh,{expr:g2?'smirk':'neutral',armR:g2?[2.6,1.6]:[.3,.2],handR:g2?'open':'fist',look:-1,blink:blinkAt(t+.7)});
     const a=PT.clone().add(V(-.04,.17,0)),b=PT.clone().add(V(.2,.15,.05));const d=b.clone().sub(a);eyeLine.position.copy(a);eyeLine.quaternion.setFromUnitVectors(V(0,1,0),d.clone().normalize());eyeLine.scale.set(1,d.length()*smoother(seg(t,A('mengintip'),A('lewat'))),1);
     pop3D(Y.peek,t,A('mengintip'),PT.clone().add(V(-.25,.42,.05)).toArray(),.06,0,!g2);pop3D(Y.knew,t,A('tahu',3),PT.clone().add(V(.12,.42,.05)).toArray(),.07,0,g2&&t>A('tahu',3))}else{Y.peek.visible=Y.knew.visible=false}}
  const ST={h3:'hook',prob:'worried',sial:'sad',game1:'point',game2:'shock',final1:'open',final2:'wink'};
  {const h=HS[sid],g2O=sid==='game2'&&t>A('membiarkan')-.4;const hp=h?[OP.x,OP.z,0]:(sid==='prob'?[RM.x+.4,RM.z-3.1,0]:(g2O?[RM.x+.55,RM.z-3.0,0]:null));
   hostDo(t,g2O?{t0:A('membiarkan')-.4}:shS,!!hp,g2O?'shock':(ST[sid]||'point'),['final2'].includes(sid),hp||undefined)}
  // 3D text
  pop3D(Y.y54,t,A('1954'),[80,14,-10],6,0,sid==='y54');
  pop3D(Y.m450,t,A('empat'),[0,UY+4.5,-4],3.2,0,sid==='len');
  pop3D(Y.radar,t,A('radar'),[WH.x,12,WH.z+6],5,0,sid==='cover');
  pop3D(Y.y55,t,A('1955'),[16,TY+1.35,0],.22,0,sid==='tap');
  pop3D(Y.y56,t,A('1956'),[ES.x,6,ES.z],3,0,sid==='found');
