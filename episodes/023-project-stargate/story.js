// 023 — Project Stargate: two decades of US "psychic spies" (c. 1978–1995).
//@@SET
ENVOPT={particles:'leaves',birds:3,wind:1,indoor:[[-40,0,9],[40,0,9]],cloudN:14};
TOWN.forEach(o=>o.visible=false);
makeGround({kind:'meadow',amp:1,hill:18,pads:[[0,0,24],[-40,0,12],[40,0,12],[70,-10,22]],tufts:1200,rocks:40,seed:23});
// ---- viewing room (x=-40): dim, desk + lamp, viewer + monitor ----
const RM=V(-40,0,0);const room=makeRoom({pos:RM,w:11,d:9,h:4,wall:'#8a8f86',wains:'#3e3a34',floor:'#4e4640',window:false,lampI:10,lampCol:'#ffd8a0'});
const dsk=PK.desk({wood:'#4a3426'});dsk.scale.setScalar(1.3);dsk.position.set(RM.x,0,RM.z-1);scene.add(dsk);
const dl=new THREE.PointLight('#ffd89a',16,6,1.4);dl.position.set(RM.x-.6,1.9,RM.z-1.2);scene.add(dl);
const paper=cardMesh(420,560,.42,(g,s)=>{g.fillStyle='#f4efe2';g.fillRect(0,0,420,560);g.strokeStyle='#2a2a32';g.lineWidth=4;g.lineCap='round';const k=s.k||0,w=s.what||0;
  g.fillStyle='#2a2a32';g.font='700 22px Poppins, Arial';g.fillText('SESI #'+(214+w),20,36);g.beginPath();
  if(w===0){g.moveTo(60,420);g.lineTo(60,250);g.lineTo(200,170);g.lineTo(340,250);g.lineTo(340,420);g.moveTo(170,420);g.lineTo(170,330);g.lineTo(230,330);g.lineTo(230,420)}
  else if(w===1){g.moveTo(40,330);g.quadraticCurveTo(210,430,380,330);g.moveTo(120,330);g.lineTo(150,250);g.lineTo(260,250);g.lineTo(280,330);g.moveTo(200,250);g.lineTo(200,160)}
  else{g.moveTo(20,430);g.lineTo(130,220);g.lineTo(200,330);g.lineTo(290,150);g.lineTo(400,430)}
  g.setLineDash([2000]);g.lineDashOffset=2000*(1-k);g.stroke();g.setLineDash([]);if(s.stamp){g.save();g.translate(210,300);g.rotate(-.3);g.strokeStyle='#c0302f';g.lineWidth=8;g.strokeRect(-170,-46,340,92);g.fillStyle='#c0302f';g.font='900 40px Poppins, Arial';g.textAlign='center';g.fillText('TIDAK BERGUNA',0,14);g.restore()}});
paper.visible=false;scene.add(paper);
const env=cardMesh(420,300,.4,(g,s)=>{g.fillStyle='#d8c08a';g.fillRect(0,0,420,300);g.strokeStyle='#8a6a3a';g.lineWidth=6;g.beginPath();g.moveTo(0,0);g.lineTo(210,150);g.lineTo(420,0);g.stroke();g.fillStyle='#c0302f';g.beginPath();g.arc(210,150,26,0,7);g.fill();g.fillStyle='#2a2a32';g.font='800 30px Poppins, Arial';g.fillText('KOORDINAT: 37°N 55°E',30,270)});env.visible=false;scene.add(env);
// ---- Soviet lab rumour (x=40) ----
const SO=V(40,0,0);makeRoom({pos:SO,w:11,d:9,h:4,wall:'#b9b4a0',wains:'#46423a',floor:'#5a5048'});const sdesk=PK.desk({wood:'#3a2a1e'});sdesk.scale.setScalar(1.3);sdesk.position.set(SO.x,0,SO.z-1.4);scene.add(sdesk);
const main=PK.mainframe?PK.mainframe():null;if(main){main.position.set(SO.x-3,0,SO.z-3.4);scene.add(main)}
// ---- old wooden barracks HQ (x=70) ----
const BX=V(70,0,-10);const bar=PK.barracks();bar.position.copy(BX);scene.add(bar);
const DRIP=[...Array(24)].map(()=>{const d=mesh(new THREE.SphereGeometry(.05,6,4).scale(1,1.8,1),new THREE.MeshStandardMaterial({color:'#9ac0d8',roughness:.1,transparent:true,opacity:.8}),false,false);d.visible=false;scene.add(d);return d});
// ---- sea with the "new Soviet submarine" (SY=-200) ----
const SY=-200;const sea=makeSea({pos:V(0,SY,0),color:'#24485e'});const sub=PK.submarine();sub.position.set(0,SY+.2,0);scene.add(sub);
// ---- people ----
const viewer=charCard('viewer',1.8);scene.add(viewer);const mon=charCard('officer',1.84);scene.add(mon);const sci=charCard('soviet',1.84);scene.add(sci);const sci2=charCard('engineer',1.8);scene.add(sci2);
const eva=[charCard('suit',1.84),charCard('scholar',1.8)];eva.forEach(c=>scene.add(c));
const FX=fxPool(24);
// ---- cards ----
const rvCard=cardMesh(660,700,2.3,(g,s)=>{cardPaper(g,660,700);g.textAlign='center';g.fillStyle='#1b1519';g.font='900 44px Poppins, Arial';g.fillText(s.t||'REMOTE VIEWING',330,90);
  g.fillStyle='#f2ece1';g.strokeStyle='#1b1519';g.lineWidth=8;g.beginPath();g.ellipse(150,380,80,92,0,0,7);g.fill();g.stroke();g.fillStyle='#1b1519';g.beginPath();g.moveTo(120,370);g.lineTo(140,370);g.moveTo(160,370);g.lineTo(180,370);g.stroke();
  const k=s.k||0;g.strokeStyle='#7a3ac0';g.lineWidth=6;for(let i=0;i<3;i++){const r=40+((k*120+i*45)%140);g.globalAlpha=1-r/180;g.beginPath();g.arc(240,330,r,-.6,.4);g.stroke()}g.globalAlpha=1;
  if(s.icons){[['🏠',470,250],['🚢',540,380],['⛰️',460,510]].forEach(([e,x,y])=>{g.font='70px serif';g.fillText(e,x,y)})}else{g.fillStyle='#2c5aa0';g.fillRect(450,300,150,110);g.fillStyle='#fff';g.font='800 26px Poppins, Arial';g.fillText('TARGET',525,365)}
  g.fillStyle='#1b1519';g.font='800 30px Poppins, Arial';g.fillText(s.sub||'melihat tempat jauh... pakai pikiran',330,640)});rvCard.visible=false;scene.add(rvCard);
const tgtCard=cardMesh(660,700,2.3,(g,s)=>{cardPaper(g,660,700);g.textAlign='center';g.fillStyle='#1b1519';g.font='900 42px Poppins, Arial';g.fillText(s.cmp?'KEBETULAN MIRIP?':'TARGET',330,90);
  if(s.cmp){g.strokeStyle='#1b1519';g.lineWidth=6;g.strokeRect(60,160,250,250);g.strokeRect(350,160,250,250);g.beginPath();g.moveTo(90,380);g.lineTo(185,200);g.lineTo(280,380);g.stroke();g.fillStyle='#6a8a5a';g.beginPath();g.moveTo(380,390);g.lineTo(475,190);g.lineTo(570,390);g.fill();g.fillStyle='#1b1519';g.font='800 28px Poppins, Arial';g.fillText('gambar',185,450);g.fillText('asli',475,450);g.font='900 60px Poppins, Arial';g.fillText('🤔',330,600)}
  else{[['SANDERA',200],['PANGKALAN',330],['KAPAL SELAM',460]].forEach(([tx,y],i)=>{const on=(s.k||0)*3>i;g.globalAlpha=on?1:.2;g.fillStyle='#fbf4e4';g.strokeStyle='#1b1519';g.lineWidth=6;g.beginPath();g.roundRect(120,y-50,420,90,20);g.fill();g.stroke();g.fillStyle='#1b1519';g.font='900 40px Poppins, Arial';g.fillText('🎯 '+tx,330,y+12)});g.globalAlpha=1}});tgtCard.visible=false;scene.add(tgtCard);
const keyCard=cardMesh(660,700,2.3,(g,s)=>{cardPaper(g,660,700);g.textAlign='center';g.fillStyle='#1b1519';g.font='900 44px Poppins, Arial';g.fillText(s.y20?'20 TAHUN KEMUDIAN...':'CARI KUNCI MOTOR 🔮',330,90);
  g.fillStyle='#e3bf55';g.strokeStyle='#1b1519';g.lineWidth=8;g.beginPath();g.arc(250,360,70,0,7);g.fill();g.stroke();g.fillRect(310,345,200,30);g.strokeRect(310,345,200,30);g.fillRect(450,375,24,40);g.fillRect(490,375,20,30);
  g.font='900 110px Poppins, Arial';g.fillStyle=s.y20?'#c0302f':'#7a3ac0';g.fillText(s.y20?'❓':'✨',330,600)});keyCard.visible=false;scene.add(keyCard);
Object.assign(Y,{y20:makeYear('20 TAHUN'),y70:makeYear('70-AN'),sg:makeYear('STARGATE'),y95:makeYear('1995'),usd:makeYear('± $20 JUTA')});
//@@STORY
MUSIC_MODE='eerie';PRESET_B='day';
const PROPER=new Set(['amerika','soviet','stargate']);
const FIX={'stargeit':'Stargate','stargeit.':'Stargate.','rimot':'remote','viwing':'viewing','viwing.':'viewing.'};
const t_hookEnd=A('tahun',2);
const S=[[0,'h1'],[A('untuk'),'h2'],[A('selama'),'h3'],
  [A('tahun',2),'y70'],[A('amerika',2),'race'],[A('maka'),'name'],[A('konsepnya'),'concept'],[A('seseorang'),'sit'],[A('diberi'),'env'],[A('lalu'),'mind'],
  [A('dia'),'draw'],[A('para'),'targets'],[A('kapal',2),'sub'],[A('markasnya'),'hq'],[A('untungnya'),'luck'],
  [A('sialnya'),'sial'],[A('tahun',3),'eval'],[A('kesimpulannya'),'verdict'],[A('program',2),'closed'],
  [A('bayangkan'),'game1'],[A('kuncinya'),'game2'],[A('karena'),'final1'],[A('lahir'),'final2'],[END+5,'end']];
const HOST_SHOTS=['h3','concept','targets','luck','sial','game1','game2','final1','final2'];
const GLIDE={env:0.8,sial:0.8,final1:0.8};
CAP_HIDE.push([A('dua',1),A('tahun',1,true)],[A('tahun',2),A('70-an',1,true)],[A('tahun',3),A('1995',1,true)],[A('dua',2),A('dolar',1,true)]);
const DIPS=[[A('tahun',2),'#ffffff',.22],[A('sialnya'),'#000000',.2],[A('bayangkan'),'#ffffff',.18]];
const FLASHES=[];
const IMPACTS=[[.05,.04],[A('soviet',1),.05],[A('tahun',1),.05],[A('stargate'),.05],[A('bocor'),.05],[A('berguna'),.07],[A('ditutup'),.06]];
const subP=t=>V(-6+t*.6,SY+.2,0);
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'day',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};
  const DIM=()=>{r.preset=.3;r.pb='night'},P0=V(RM.x-.55,1.05,RM.z-.75);
  switch(s.id){
    case 'h1': O(RM,[-.8,1.6,1.8],[-.5,1.6,1.3],[-.4,1.5,-1.6]);DIM();r.fov=34;r.creep=0;r.roll=-4+lt*2;break;
    case 'h2': case 'draw': O(P0,[0,1.0,.6],[0,.9,.5],[0,0,-.04]);DIM();r.fov=36;r.creep=0;break;
    case 'y70': O(SO,[.6,1.2,6.4],[.3,1.25,5.6],[.1,1.7,-1.6]);r.preset=.5;r.pb='golden';r.fill=1.5;r.fov=48;r.roll=-3;break;
    case 'race': O(SO,[.2,1.15,6],[.2,1.2,5.2],[.2,1.5,-.8]);r.pos.add(CAM.shake(t,.025,1,3));r.preset=.5;r.pb='golden';r.fill=1.5;r.fov=48;r.roll=4;break;
    case 'name': case 'hq': case 'closed': O(BX,s.id==='hq'?[16,1.2,20]:[-16,1.4,22],s.id==='hq'?[11,1.1,16]:[-12,1.3,18],[0,3,0]);r.pb=s.id==='hq'?'storm':(s.id==='closed'?'golden':'day');r.fill=1.5;r.roll=s.id==='closed'?-3:0;r.fov=46;r.creep=0;break;
    case 'sit': O(RM,[2.6,1.7,4.4],[2.2,1.7,3.8],[-.2,1.2,-1]);DIM();r.fov=42;break;
    case 'env': O(V(RM.x+.5,1.05,RM.z-.55),[.1,.6,.45],[.05,.5,.35],[0,0,0]);DIM();r.fov=34;r.creep=0;break;
    case 'mind': O(RM,[-1.6,1.6,2],[-1.2,1.6,1.6],[-.4,1.6,-1.6]);DIM();r.fov=36;break;
    case 'sub': O(subP(t),[-16,.7,16],[-11,.6,12],[0,1.8,0]);r.pos.add(CAM.shake(t,.04,1.1,5));r.pb='sea';r.preset=.5;r.fill=1.8;r.fov=44;r.creep=0;break;
    case 'verdict': O(V(SO.x,1.05,SO.z-1.2),[0,1.0,.6],[0,.9,.5],[0,0,-.04]);r.preset=.5;r.pb='golden';r.fill=1.4;r.fov=36;r.creep=0;break;
    case 'eval': O(SO,[0,1.5,6.2],[0,1.5,5.4],[0,1.3,-1.6]);r.preset=.5;r.pb='golden';r.fill=1.5;r.fov=48;r.focus=V(SO.x,1.05,SO.z-1.2);break;
    case 'final2': O(V(0,0,0),[3.3,1.85,12.2],[3.25,1.85,12.0],[2.95,1.95,9.0]);r.fov=36;r.creep=.004;break;
    default: hostCam(r,O,['concept','targets','luck','game1','game2'].includes(s.id));
  }
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.eerie(w,3,1);S.heartbeat(w+.3,3,.6)}],[A('untuk'),(S,w)=>S.pen(w,1.4,.9)],[A('soviet',1),(S,w)=>S.thud(w,.6)],[A('selama'),(S,w)=>S.pop(w)],
  [A('tahun',2),(S,w)=>{S.timpani(w);S.radio(w+.3,1,.5)}],[A('pikiran',1),(S,w)=>S.zap(w)],[A('amerika',2),(S,w)=>{S.steps(w,4,.35,.6,1);S.paper(w+.6,.4)}],
  [A('stargate'),(S,w)=>{S.timpani(w);S.eerie(w,2,.6)}],[A('konsepnya'),(S,w)=>S.pop(w)],[A('seseorang'),(S,w)=>{S.creak(w,.5);S.tick(w+.4,4,.4)}],[A('amplop'),(S,w)=>S.paper(w,.5)],
  [A('lalu'),(S,w)=>{S.eerie(w,2.6,.8);S.heartbeat(w,3,.4)}],[A('dia'),(S,w)=>S.pen(w,2.2,1)],[A('para'),(S,w)=>{S.pop(w);S.pop(w+.7);S.pop(w+1.4)}],[A('selam'),(S,w)=>{S.ping(w);S.underwater(w,2,.5)}],
  [A('markasnya'),(S,w)=>S.creak(w,.8)],[A('bocor'),(S,w)=>{S.splash(w,.25);S.click(w+.3,.5);S.click(w+.8,.5)}],[A('untungnya'),(S,w)=>S.pop(w)],
  [A('sialnya'),(S,w)=>S.whoosh(w)],[A('tahun',3),(S,w)=>{S.timpani(w);S.paper(w+.4,.5)}],[A('berguna'),(S,w)=>S.stamp(w)],[A('ditutup'),(S,w)=>{S.crash(w,.4);S.click(w+.4)}],
  [A('bayangkan'),(S,w)=>S.pop(w)],[A('kuncinya'),(S,w)=>S.squawk(w,.5)],[A('karena')-.15,(S,w)=>S.whoosh(w)],[A('ketinggalan'),(S,w)=>S.zap(w)],
];
function ambience(t){const s=shotAt(t).id;const vr=['h1','h2','sit','env','mind','draw'].includes(s),off=['y70','race','eval','verdict'].includes(s);
  return{engine:0,strain:0,beds:{room:vr||off?.45:0,clock:vr?.5:(off?.25:0),hum:vr?.25:0,rain:s==='hq'?.6:0,wind:['name','hq','closed'].includes(s)?.3:0,birds:s==='name'?.5:0,sea:s==='sub'?.5:0,storm:s==='sub'?.3:0}}}
//@@UPDATE
  const shS=shotAt(t),ltS=t-shS.t0;FX.reset();
  sea.visible=sid==='sub';if(sea.visible)sea.userData.waves(t,.6);sub.visible=sid==='sub';if(sub.visible)sub.position.copy(subP(t));
  // paper drawing / envelope on the desk
  const onDesk=['h1','h2','sit','env','mind','draw'].includes(sid);paper.visible=['h2','draw','sit','mind'].includes(sid);env.visible=['env','sit','mind'].includes(sid);
  if(paper.visible){paper.position.set(RM.x-.55,1.05,RM.z-.75);paper.rotation.set(-Math.PI/2,0,0);paper.scale.setScalar(1);const w=sid==='draw'?Math.min(2,Math.floor((t-shS.t0)/1.1)):1;redraw(paper,{k:sid==='h2'||sid==='draw'?+clamp(((t-shS.t0)%1.1)/1).toFixed(2):0,what:w})}
  if(env.visible){env.position.set(RM.x+.5,1.05,RM.z-.55);env.rotation.set(-Math.PI/2,0,.3);redraw(env,{})}
  dl.intensity=onDesk?16+Math.sin(t*7)*1.5:16;
  if(['h1','mind'].includes(sid))ringFx(t,V(RM.x-.4,1.7,RM.z-1.3),V(0,.3,1).normalize(),3,.9,'#a87ad8',2.2);
  // barracks: rain drips through the roof in 'hq'; lights off in 'closed'
  DRIP.forEach((d,i)=>{d.visible=sid==='hq';if(!d.visible)return;const q=(t*1.3+i*.137)%1;d.position.set(BX.x-4+(i%6)*1.6,3.6-q*3.4,BX.z+3-(i%4)*1.2)});
  // people
  [viewer,mon,sci,sci2,...eva].forEach(c=>c.visible=false);
  if(['h1','sit','mind'].includes(sid)){putC(viewer,RM.x-.4,RM.z-1.9,{expr:sid==='sit'?'focus':'dizzy',armR:[1.4,.5],handR:'fist',look:1},t);if(sid==='sit')putC(mon,RM.x+2,RM.z-.2,{expr:'deadpan',look:-1},t)}
  if(['y70'].includes(sid)){putC(sci,SO.x-1,SO.z-1,{expr:'smirk',armR:[2.4,1.4],handR:'point',look:1},t);putC(sci2,SO.x+1.2,SO.z-2.4,{expr:'focus',look:-1},t)}
  if(sid==='race'){putC(eva[0],SO.x-.8,SO.z-.6,{expr:'shock',armL:[2.4,.4],handL:'open',look:1},t);putC(mon,SO.x+1.2,SO.z-1,{expr:'stern',armR:[1.6,.4],handR:'fist',look:-1},t)}
  if(['eval','verdict'].includes(sid)){eva.forEach((c,i)=>sid==='eval'&&putC(c,SO.x-1+i*2,SO.z-2.4,{expr:sid==='verdict'?(i?'smug':'deadpan'):'focus',look:i?-1:1},t));paper.visible=true;paper.position.set(SO.x,1.05,SO.z-1.2);paper.rotation.set(-Math.PI/2,0,0);redraw(paper,{k:1,what:2,stamp:sid==='verdict'&&t>A('berguna')?1:0})}
  if(sid==='closed'){putC(mon,BX.x-2,BX.z+6,{expr:'sad',armR:[2.6,.4],handR:'open',look:1},t)}
  // cards
  showC(rvCard,['concept'].includes(sid),HC,t,shS.t0+.1,.8,{k:+((t*.7)%1).toFixed(2)});
  showC(tgtCard,['targets','luck'].includes(sid),HC,t,shS.t0+.1,.8,{cmp:sid==='luck'?1:0,k:+clamp((t-shS.t0)/2.2).toFixed(2)});
  showC(keyCard,['game1','game2'].includes(sid),HC,t,A('bayangkan'),.8,{y20:sid==='game2'?1:0});
  const ST={h3:'hook',concept:'point',targets:'point',luck:'open',sial:'sad',game1:'point',game2:'shock',final1:'open',final2:'wink'};
  hostDo(t,shS,HOST_SHOTS.includes(sid),ST[sid]||'point',['luck','game2','final2'].includes(sid));
  // 3D text
  pop3D(Y.y20,t,A('dua',1),[0,4.6,0],1.4,0,sid==='h3');
  pop3D(Y.y70,t,A('70-an'),[SO.x,3.2,SO.z-3],1.1,0,sid==='y70');
  pop3D(Y.sg,t,A('stargate'),[BX.x,8.5,BX.z],3.4,0,sid==='name');
  pop3D(Y.y95,t,A('1995'),[SO.x,3.1,SO.z-3],1,0,sid==='eval');
  pop3D(Y.usd,t,A('dua',2),[BX.x,8,BX.z],3,0,sid==='closed');
