// 021 — Ekranoplan KM, the "Caspian Sea Monster" (1966–1980).
//@@SET
ENVOPT={particles:'dust',birds:4,wind:1,indoor:[[-40,0,9]],cloudN:14};
TOWN.forEach(o=>o.visible=false);
makeGround({kind:'sand',amp:.8,hill:14,pads:[[0,0,24],[-40,0,12]],tufts:400,rocks:80,seed:21});
// ---- Caspian Sea (SY=-200) with a shore strip for the size comparison ----
const SY=-200,SE=V(0,SY,0);const sea=makeSea({pos:SE,color:'#3a6a7e'});
{const sh=mesh(new THREE.PlaneGeometry(200,40).rotateX(-Math.PI/2),M(rep(TX.sand,30,6),'#c9b48a'),false,true);sh.position.set(SE.x,SE.y+.35,SE.z-60);scene.add(sh)}
const km=PK.ekranoplan({scale:.25});scene.add(km);                       // 23 m on screen
const kmSat=PK.ekranoplan({scale:.25});kmSat.position.set(SE.x+30,SE.y+.9,SE.z-50);kmSat.rotation.y=.4;scene.add(kmSat);
const jumbo=PK.airliner?PK.airliner():null;if(jumbo){jumbo.position.set(SE.x+30,SE.y+.4,SE.z-62);jumbo.rotation.y=.4;scene.add(jumbo)}
const FX=fxPool(70);
// ---- CIA photo room (x=-40) ----
const RM=V(-40,0,0);makeRoom({pos:RM,w:12,d:10,h:4.2,wall:'#b9c0b4',wains:'#4a5048',floor:'#5a5048',lampCol:'#fff4dc'});
const dsk=PK.desk({wood:'#4a3a2c'});dsk.scale.setScalar(1.3);dsk.position.set(RM.x,0,RM.z-1.6);scene.add(dsk);
const an=[charCard('suit',1.84),charCard('scholar',1.8),charCard('engineer',1.8)];an.forEach(c=>scene.add(c));
const photo=cardMesh(700,520,1.1,(g,s)=>{g.fillStyle='#9a9a94';g.fillRect(0,0,700,520);const r=rng(5);for(let i=0;i<3000;i++){const v=110+r()*90|0;g.fillStyle=`rgb(${v},${v},${v-4})`;g.fillRect(r()*700,r()*520,3,3)}
  g.fillStyle='#585856';g.fillRect(0,330,700,190);g.save();g.translate(360,230);g.rotate(-.3);g.fillStyle='#e8e8e2';g.fillRect(-190,-14,380,28);g.fillRect(-40,-70,70,140);g.fillRect(-200,-46,40,92);g.fillRect(120,-30,40,60);g.restore();
  g.strokeStyle='#c0302f';g.lineWidth=8;g.beginPath();g.ellipse(360,230,240,110,-.3,0,7);g.stroke();g.fillStyle='#c0302f';g.font='900 64px Poppins, Arial';g.fillText('???',40,90);g.fillStyle='#1b1519';g.font='800 30px Poppins, Arial';g.fillText('KASPIA · 1967',430,500)});
photo.visible=false;scene.add(photo);
// ---- cards ----
const geCard=cardMesh(660,700,2.3,(g,s)=>{cardPaper(g,660,700);g.textAlign='center';g.fillStyle='#1b1519';g.font='900 44px Poppins, Arial';g.fillText(s.short?'SAYAP PENDEK? CUKUP!':'EFEK DARAT',330,90);
  g.fillStyle='#3a6a7e';g.fillRect(40,520,580,140);g.fillStyle='#c9ccc8';g.strokeStyle='#1b1519';g.lineWidth=8;g.beginPath();g.moveTo(110,400);g.lineTo(560,380);g.lineTo(560,420);g.lineTo(110,440);g.closePath();g.fill();g.stroke();
  const k=s.k||0;g.strokeStyle='#2c5aa0';g.lineWidth=7;for(let i=0;i<5;i++){const x=150+i*90,y=470+((k*60+i*20)%40);g.beginPath();g.moveTo(x,y+30);g.lineTo(x,y-10);g.moveTo(x-14,y+4);g.lineTo(x,y-14);g.lineTo(x+14,y+4);g.stroke()}
  g.fillStyle='#2c5aa0';g.font='800 32px Poppins, Arial';g.fillText('bantalan udara',330,505);g.fillStyle='#1b1519';g.font='800 30px Poppins, Arial';g.fillText('± beberapa meter di atas air',330,330)});geCard.visible=false;scene.add(geCard);
const radarCard=cardMesh(640,640,2.2,(g,s)=>{g.fillStyle='#08140c';g.fillRect(0,0,640,640);g.strokeStyle='#2f9a5a';g.lineWidth=3;[100,180,260].forEach(r=>{g.beginPath();g.arc(320,330,r,0,7);g.stroke()});
  const a=s.a||0;g.strokeStyle='#7dffaa';g.lineWidth=6;g.beginPath();g.moveTo(320,330);g.lineTo(320+Math.cos(a)*260,330+Math.sin(a)*260);g.stroke();g.fillStyle='#ffd21f';g.font='900 40px Poppins, Arial';g.textAlign='center';g.fillText('RADAR: KOSONG?',320,70);
  g.fillStyle='rgba(125,255,170,.25)';g.fillRect(40,560,560,40);g.fillStyle='#7dffaa';g.font='800 26px Poppins, Arial';g.fillText('terbang di bawah horizon radar',320,590)});radarCard.visible=false;scene.add(radarCard);
const surfCard=cardMesh(660,700,2.3,(g,s)=>{cardPaper(g,660,700);g.textAlign='center';g.fillStyle='#2f7a4a';g.fillRect(60,380,540,200);g.strokeStyle='#f4f1ea';g.lineWidth=5;g.strokeRect(80,400,500,160);g.beginPath();g.moveTo(330,400);g.lineTo(330,560);g.stroke();
  g.save();g.translate(330,380);g.rotate(-.05);g.fillStyle='#e3bf55';g.strokeStyle='#1b1519';g.lineWidth=8;g.beginPath();g.ellipse(0,0,260,44,0,0,7);g.fill();g.stroke();g.restore();
  g.fillStyle='#1b1519';g.font='900 42px Poppins, Arial';g.fillText(s.fast?'... SECEPAT PESAWAT ✈️':'PAPAN SELANCAR = LAPANGAN',330,110);if(s.fast){g.strokeStyle='#1b1519';g.lineWidth=6;for(let i=0;i<4;i++){g.beginPath();g.moveTo(40,300+i*20);g.lineTo(140,300+i*20);g.stroke()}}});surfCard.visible=false;scene.add(surfCard);
Object.assign(Y,{y67:makeYear('1967'),m92:makeYear('92 M'),ekr:makeYear('EKRANOPLAN'),t544:makeYear('544 TON'),mon:makeYear('MONSTER LAUT KASPIA'),y80:makeYear('1980')});
//@@STORY
MUSIC_MODE='spy';PRESET_B='sea';
const PROPER=new Set(['soviet','cia','laut','kaspia','rostislav','alekseyev','km','monster','barat']);
const FIX={'aleksiyef':'Alekseyev','aleksiyef.':'Alekseyev.','si':'C','ai':'I','ei':'A','ka':'K','em':'M'};
const t_hookEnd=A('tahun',1);
const S=[[0,'h1'],[A('bukan',1),'h2'],[A('pesawat',1),'h3'],
  [A('tahun',1),'sat'],[A('di',1),'room'],[A('panjangnya'),'len'],[A('tapi'),'wing'],[A('benda',2),'name'],[A('rancangan'),'design'],
  [A('rahasianya'),'secret'],[A('saat',1),'skim'],[A('udara'),'cushion'],[A('bobotnya'),'ton'],[A('larinya'),'fast'],[A('karena',1),'radar'],
  [A('huruf'),'km'],[A('monster',2),'monster'],[A('untungnya'),'confused'],[A('sialnya'),'sial'],[A('tahun',2),'turn'],[A('monster',3),'crash'],
  [A('bayangkan'),'game1'],[A('melaju',2),'game2'],[A('karena',2),'final1'],[A('justru'),'final2'],[END+5,'end']];
const HOST_SHOTS=['h3','secret','cushion','radar','sial','game1','game2','final1','final2'];
const GLIDE={final1:0.8};
CAP_HIDE.push([A('tahun',1),A('1967',1,true)],[A('sembilan'),A('meter',1,true)],[A('lima'),A('ton',1,true)],[A('monster',2),A('kaspia',2,true)],[A('tahun',2),A('1980',1,true)]);
const DIPS=[[A('tahun',1),'#ffffff',.22],[A('bayangkan'),'#ffffff',.18]];
const FLASHES=[[A('monster',3)+.5,.3,.35]];
const IMPACTS=[[.05,.05],[A('pesawat',1),.06],[A('raksasa'),.04],[A('ton'),.06],[A('radar'),.04],[A('jatuh'),.09]];
const kmP=(t,id)=>{const sp=id==='fast'||id==='h1'?28:16;const x=SE.x-60+((t*sp)%160);let y=SE.y+1.6,yaw=0,roll=0;
  if(id==='turn'){roll=-clamp((t-A('berbelok')+.6)/1.2)*.35;yaw=clamp((t-A('berbelok')+.6)/1.2)*.25}
  if(id==='crash'){const k=clamp((t-A('monster',3))/2.2);roll=-.35-k*.5;y=SE.y+1.6-k*k*3.2;yaw=.25+k*.4}
  return{p:V(x,y,SE.z),yaw,roll}};
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'sea',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};
  const K=kmP(t,s.id).p;
  switch(s.id){
    case 'h1': O(K,[-62,1.8,30],[-46,1.4,24],[4,3,0]);r.pos.add(CAM.shake(t,.08,1.3,6));r.fill=1.4;r.fov=46;r.creep=0;r.roll=4-lt*2;break;
    case 'h2': O(K,[34,.6,5],[16,.6,3],[0,2.2,0]);r.pos.add(CAM.shake(t,.1,1.6,7));r.fill=1.4;r.fov=50;r.roll=-5;r.creep=0;break;
    case 'sat': O(kmSat.position,[0,60,1],[0,52,1],[0,0,0]);r.pb='day';r.fov=36;r.creep=0;break;
    case 'room': case 'confused': O(RM,[.6,1.2,8.2],[.3,1.25,7.2],[.1,1.6,-1.4]);r.preset=.45;r.pb='golden';r.fill=1.5;r.fov=48;r.roll=s.id==='confused'?-5:0;break;
    case 'len': O(kmSat.position,[10,6,34],[4,6.6,30],[-2,2,-6]);r.pb='day';r.fov=48;r.creep=0;break;
    case 'wing': O(K,[14,1,36],[6,.9,31],[0,2.2,0]);r.fill=1.4;r.fov=42;r.focus=K.clone();r.fstop=2.8;break;
    case 'name': O(K,[40,1.2,40],[26,1.1,44],[0,2.6,0]);r.fill=1.3;r.fov=44;r.roll=3;r.creep=0;break;
    case 'design': O(kmSat.position,[-6,1.8,14],[-5,1.8,12],[-1,1.6,4]);r.pb='day';r.fov=42;break;
    case 'skim': O(K,[6,.5,44],[-4,.5,38],[0,2.2,0]);r.pos.add(CAM.shake(t,.05,1.2,5));r.fill=1.4;r.fov=40;r.creep=0;r.roll=Math.sin(t*20)*.4;break;
    case 'ton': O(K,[-16,12,24],[-10,10,21],[0,1,0]);r.fov=46;r.creep=0;break;
    case 'fast': O(K,[-34,2,12],[-46,2.2,14],[0,1,0]);r.fov=48;r.creep=0;r.roll=Math.sin(t*30)*.6;break;
    case 'km': O(K,[3.5,.6,5],[3.6,.6,4.2],[3.5,.5,0]);r.fov=36;r.creep=0;break;
    case 'monster': O(K,[16,12,32],[22,13,36],[0,1,0]);r.pb='golden';r.fov=48;r.creep=0;break;
    case 'turn': O(K,[-22,4,18],[-16,3.6,16],[0,1,0]);r.pb='golden';r.fov=44;r.creep=0;break;
    case 'crash': O(K,[-24,4,22],[-27,4.4,25],[2,.4,0]);r.pb='storm';r.fov=48;r.creep=0;break;
    case 'final2': O(V(0,0,0),[3.3,1.85,12.2],[3.25,1.85,12.0],[2.95,1.95,9.0]);r.pb='day';r.fov=36;r.creep=.004;break;
    default: hostCam(r,O,['secret','cushion','radar','game1','game2'].includes(s.id));r.pb='day';
  }
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.jet(w,2.4,1);S.splash(w+.4,.6);S.rumble(w,2.6,.8)}],[A('bukan',1),(S,w)=>{S.jet(w,1.4);S.whoosh(w+.3)}],[A('pesawat',1),(S,w)=>S.pop(w+.3)],
  [A('tahun',1),(S,w)=>{S.timpani(w);S.radio(w+.3,.8,.6)}],[A('satelit'),(S,w)=>S.shutter(w)],[A('di',1),(S,w)=>{S.paper(w,.5);S.hum(w,2,.5)}],[A('raksasa'),(S,w)=>S.thud(w,.7)],
  [A('panjangnya'),(S,w)=>S.pop(w)],[A('jumbo'),(S,w)=>S.jet(w,1.2,.5)],[A('pendek'),(S,w)=>S.squawk(w,.5)],[A('ekranoplan'),(S,w)=>{S.timpani(w);S.horn(w+.2,1.2,.5)}],
  [A('rahasianya'),(S,w)=>S.pop(w)],[A('saat',1),(S,w)=>{S.jet(w,2.2,.8);S.waves(w,2.4,.8)}],[A('bantalan'),(S,w)=>S.whoosh(w)],[A('bobotnya'),(S,w)=>S.rumble(w,1.6,.8)],[A('ton'),(S,w)=>S.thud(w,1)],
  [A('larinya'),(S,w)=>{S.jet(w,1.8,1.1);S.whoosh(w+.6)}],[A('radar'),(S,w)=>{S.ping(w,.7);S.beep(w+.6,900,.4)}],[A('huruf'),(S,w)=>S.shutter(w)],[A('monster',2),(S,w)=>{S.timpani(w);S.growl(w+.3,.7)}],
  [A('untungnya'),(S,w)=>{S.paper(w,.4);S.crowd(w+.3,1.4,.4)}],[A('sialnya'),(S,w)=>S.whoosh(w)],[A('berbelok'),(S,w)=>{S.jet(w,1.6,.8);S.creak(w+.5,.6)}],
  [A('monster',3),(S,w)=>{S.crash(w+.4,1);S.splashBig(w+.6,1);S.boom(w+.8,.6,.4)}],[A('diangkat'),(S,w)=>{S.bubbles(w,10,.7);S.underwater(w,2,.6)}],
  [A('bayangkan'),(S,w)=>S.pop(w)],[A('melaju',2),(S,w)=>{S.whoosh(w);S.jet(w+.2,1,.5)}],[A('karena',2)-.15,(S,w)=>S.whoosh(w)],[A('rendah'),(S,w)=>S.pop(w)],
];
function ambience(t){const s=shotAt(t).id;const atSea=!['room','confused','secret','cushion','radar','sial','game1','game2','final1','final2','h3'].includes(s);const flying=['h1','h2','wing','name','skim','ton','fast','km','monster','turn'].includes(s);
  return{engine:flying?.3:0,strain:flying?1:0,beds:{sea:atSea?.55:0,wind:atSea?.35:.12,gulls:['sat','len','design'].includes(s)?.7:0,room:['room','confused'].includes(s)?.5:0,typing:['room','confused'].includes(s)?.4:0,storm:s==='crash'?.5:0}}}
//@@UPDATE
  const shS=shotAt(t),ltS=t-shS.t0;FX.reset();
  const atSea=!['room','confused','secret','cushion','radar','sial','game1','game2','final1','final2','h3'].includes(sid);sea.visible=atSea;if(atSea)sea.userData.waves(t,sid==='crash'?.8:.35);
  const flying=['h1','h2','wing','name','skim','ton','fast','km','monster','turn','crash'].includes(sid);km.visible=flying;
  if(flying){const P=kmP(t,sid);km.position.copy(P.p);km.rotation.set(P.roll,P.yaw,0);
    const sc=km.userData.inner.scale.x;const back=sid==='crash'?0:1;for(let j=0;j<22;j++){const q=(t*1.8+j/22)%1;const side=(j%2?1:-1);FX.puff(km.position.clone().add(V(-q*14-2,-1.3+q*.9,side*(1.6+q*4))),.35+q*1.6,.55*(1-q)*back,'#f2f8fa')}
    for(let j=0;j<8;j++){const q=(t*3+j/8)%1;FX.puff(km.position.clone().add(V(28*sc-q*6,1+q*.4,(j%2?1:-1)*1.3)),.2+q*.6,.25*(1-q),'#c8c4bc')}
    if(sid==='crash'){const T0=A('monster',3)+.4;if(t>T0)for(let j=0;j<16;j++){const q=((t-T0)*.7+j/16)%1;FX.puff(km.position.clone().add(V(Math.sin(j*2.1)*4,q*6,Math.cos(j*1.7)*4)),1+q*3,.7*(1-q),'#ffffff')}}}
  kmSat.visible=['sat','len','design'].includes(sid);if(jumbo)jumbo.visible=sid==='len';
  // people / photo
  an.forEach(c=>c.visible=false);photo.visible=false;
  if(['room','confused'].includes(sid)){photo.visible=true;photo.position.set(RM.x,1.05,RM.z-1.6);photo.rotation.set(-Math.PI/2+.35,0,0);photo.scale.setScalar(1.1);redraw(photo,{});
    putC(an[0],RM.x-1.2,RM.z-.6,{expr:sid==='confused'?'dizzy':'shock',armL:[2.4,.4],handL:'open',look:1},t);putC(an[1],RM.x+1.3,RM.z-.5,{expr:'focus',armR:[1.6,.3],handR:'point',look:-1},t);if(sid==='confused')putC(an[2],RM.x+.1,RM.z-3,{expr:'worried',armR:[2.6,1.6],handR:'open'},t)}
  if(sid==='design'){putC(an[2],kmSat.position.x-4,kmSat.position.z+8,{expr:'proud',armR:[1.8,.6],handR:'point',look:1},t,SE.y+.35)}
  // cards
  showC(geCard,['secret','cushion'].includes(sid),HC,t,shS.t0+.1,.8,{short:sid==='cushion'?1:0,k:+((t*.8)%1).toFixed(2)});
  showC(radarCard,sid==='radar',HC,t,shS.t0+.1,.8,{a:+(t*3%6.283).toFixed(2)});
  showC(surfCard,['game1','game2'].includes(sid),HC,t,A('bayangkan'),.8,{fast:sid==='game2'?1:0});
  const ST={h3:'hook',secret:'point',cushion:'point',radar:'worried',sial:'sad',game1:'point',game2:'shock',final1:'open',final2:'wink'};
  hostDo(t,shS,HOST_SHOTS.includes(sid),ST[sid]||'point',['cushion','game2','final2'].includes(sid));
  // 3D text
  const kp=km.position;
  pop3D(Y.y67,t,A('1967'),[kmSat.position.x,kmSat.position.y+12,kmSat.position.z],7,0,sid==='sat');
  pop3D(Y.m92,t,A('sembilan'),[kmSat.position.x,kmSat.position.y+9,kmSat.position.z],2.6,0,sid==='len');
  pop3D(Y.ekr,t,A('ekranoplan'),[kp.x,kp.y+6,kp.z],2.6,0,sid==='name');
  pop3D(Y.t544,t,A('lima'),[kp.x,kp.y+6.5,kp.z],2.6,0,sid==='ton');
  pop3D(Y.mon,t,A('monster',2),[kp.x,kp.y+8,kp.z],3.6,0,sid==='monster');
  pop3D(Y.y80,t,A('1980'),[kp.x,kp.y+6,kp.z],2.4,0,sid==='turn');
