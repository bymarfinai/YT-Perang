// 026 — Serangan Umum 1 Maret 1949: six hours that proved the Republic still existed. Tone: proud, respectful (no graphic violence).
//@@SET
ENVOPT={particles:'leaves',birds:8,wind:1,indoor:[[-90,0,9]],cloudN:14};
TOWN.forEach(o=>o.visible=false);
makeGround({kind:'grass',amp:1,hill:16,pads:[[0,0,24],[60,-10,40],[-40,0,18],[-90,0,12]],tufts:1400,rocks:30,seed:26});
// ---- Yogyakarta 1949 street (x=60): colonial blocks, a white monument, street lamps, trees ----
const YG=V(60,0,-10);
{const rd=mesh(new THREE.PlaneGeometry(12,90).rotateX(-Math.PI/2),M(rep(TX.road,3,18),'#6a6660'),false,true);rd.position.set(YG.x,.05,YG.z);scene.add(rd);
 const rd2=mesh(new THREE.PlaneGeometry(80,10).rotateX(-Math.PI/2),M(rep(TX.road,16,2),'#6a6660'),false,true);rd2.position.set(YG.x,.06,YG.z-14);scene.add(rd2)}
const blds=[[-14,-2,0],[14,-2,Math.PI],[-14,-30,0],[14,-30,Math.PI]].map(([dx,dz,ry])=>{const b=PK.classicBuilding({w:16});b.position.set(YG.x+dx,0,YG.z+dz);b.rotation.y=ry+Math.PI/2;scene.add(b);return b});
const tugu=new THREE.Group();{const wm=new THREE.MeshStandardMaterial({color:'#f2efe6',roughness:.7}),gm=new THREE.MeshStandardMaterial({color:'#d8b45a',roughness:.35,metalness:.6});
  tugu.add(mesh(new THREE.BoxGeometry(3,1.2,3).translate(0,.6,0),wm));tugu.add(mesh(new THREE.BoxGeometry(2.2,3,2.2).translate(0,2.7,0),wm));tugu.add(mesh(new THREE.CylinderGeometry(.6,1,7,8).translate(0,7.7,0),wm));
  for(let i=0;i<10;i++)tugu.add(mesh(new THREE.TorusGeometry(.55-i*.04,.08,6,12).rotateX(Math.PI/2).translate(0,11.4+i*.28,0),gm));tugu.add(mesh(new THREE.ConeGeometry(.25,1.2,10).translate(0,14.6,0),gm))}
tugu.position.set(YG.x,0,YG.z-14);scene.add(tugu);
const trees=[[-5,9],[5,7],[-4.5,-21],[4.5,-23],[-26,-14],[26,-12]].map(([dx,dz],i)=>{const tr=i%2?PK.jungleTree(9):PK.palm(8);tr.position.set(YG.x+dx,0,YG.z+dz);scene.add(tr);return tr});
const ylamps=[-4,4].map(dx=>{const l=PK.streetLamp(4.4);l.position.set(YG.x+dx,0,YG.z+2);scene.add(l);return l});
const siren=PK.sirenPole();siren.position.set(YG.x+8,0,YG.z-8);scene.add(siren);
const flagPole=mesh(new THREE.CylinderGeometry(.06,.08,8,8),new THREE.MeshStandardMaterial({color:'#d8d4c8'}));flagPole.position.set(YG.x-6,8,YG.z-28);scene.add(flagPole);
const merah=PK.flag('id',2.4,1.6);scene.add(merah);
const trucks=[0,1].map(i=>{const tk=PK.truck30s();tk.position.set(YG.x-2+i*4,0,YG.z+16-i*9);tk.rotation.y=Math.PI/2;scene.add(tk);return tk});
// ---- jungle edge outside town (x=-40) + transmitter hut ----
const JG=V(-40,0,0);[...Array(14)].forEach((_,i)=>{const r=rng(i+60);const tr=i%3?PK.jungleTree(8+r()*4):PK.palm(7+r()*3);tr.position.set(JG.x-18+r()*24,0,JG.z-14+r()*10);scene.add(tr)});
[...Array(16)].forEach((_,i)=>{const r=rng(i+90);const f=PK.fern();f.scale.setScalar(1.4);f.position.set(JG.x-14+r()*20,0,JG.z-4+r()*8);scene.add(f)});
const hut=PK.tent?PK.tent():null;if(hut){hut.position.set(JG.x+12.5,0,JG.z-7);scene.add(hut)}
const mast=mesh(new THREE.CylinderGeometry(.05,.08,12,6),new THREE.MeshStandardMaterial({color:'#5a5048'}));mast.position.set(JG.x+16,6,JG.z-9);scene.add(mast);
const radio=new THREE.Group();{const bm=new THREE.MeshStandardMaterial({color:'#3a3a34',roughness:.6});radio.add(mesh(new THREE.BoxGeometry(1,.6,.5).translate(0,1.1,0),bm));radio.add(mesh(new THREE.BoxGeometry(1.4,.08,.8).translate(0,.78,0),new THREE.MeshStandardMaterial({color:'#5a3e28'})));
  [[-.6,-.3],[.6,-.3],[-.6,.3],[.6,.3]].forEach(([x,z])=>radio.add(mesh(new THREE.BoxGeometry(.06,.78,.06).translate(x,.39,z),new THREE.MeshStandardMaterial({color:'#4a3420'}))));
  [-.25,0,.25].forEach(x=>radio.add(mesh(new THREE.CylinderGeometry(.05,.05,.05,10).rotateX(Math.PI/2).translate(x,1.15,.26),new THREE.MeshStandardMaterial({color:'#d8c27a',metalness:.5}))))}
radio.position.set(JG.x+9,0,JG.z-3);scene.add(radio);
// ---- UN Security Council style chamber (x=-90): horseshoe table, generic delegates ----
const UN=V(-90,0,0);makeRoom({pos:UN,w:14,d:11,h:5,wall:'#c6d2d6',wains:'#3e4a52',floor:'#3a4a5a',lampCol:'#eef4ff'});
const hs=mesh(new THREE.BoxGeometry(4.2,.12,1),new THREE.MeshStandardMaterial({color:'#6a5a44'}));hs.position.set(UN.x,.85,UN.z-2.2);scene.add(hs);
// ---- people ----
const tni=[...Array(6)].map((_,i)=>{const c=charCard(i%3===2?'farmer':'tni',1.76);scene.add(c);return c});
const nl=[charCard('dutch49',1.84),charCard('dutch49',1.82)];nl.forEach(c=>scene.add(c));const lead=[charCard('suit',1.8),charCard('suit',1.78)];lead.forEach(c=>scene.add(c));
const deleg=[charCard('suit',1.84),charCard('scholar',1.8),charCard('suit',1.82),charCard('engineer',1.8)];deleg.forEach(c=>scene.add(c));const opr=charCard('tech',1.78);scene.add(opr);
const FX=fxPool(40);
// ---- cards ----
const newsCard=cardMesh(600,760,2.4,(g,s)=>{g.fillStyle='#ece4cc';g.fillRect(0,0,600,760);g.fillStyle='#1b1519';g.font='900 46px Georgia, serif';g.textAlign='center';g.fillText('KABAR DUNIA',300,70);g.fillRect(30,90,540,6);
  g.font='900 52px Georgia, serif';g.fillText('"REPUBLIK',300,200);g.fillText('SUDAH TIDAK',300,270);g.fillText('ADA"',300,340);g.font='700 30px Georgia, serif';for(let i=0;i<6;i++){g.fillStyle='#8a826e';g.fillRect(60,420+i*44,480,14)}
  if(s.x){g.strokeStyle='#c0302f';g.lineWidth=22;g.beginPath();g.moveTo(60,140);g.lineTo(540,380);g.moveTo(540,140);g.lineTo(60,380);g.stroke()}});newsCard.visible=false;scene.add(newsCard);
const relayCard=cardMesh(660,700,2.3,(g,s)=>{cardPaper(g,660,700);g.fillStyle='#9ab8cc';g.fillRect(40,140,580,500);g.fillStyle='#d8cc9a';[[470,520,90,40],[330,440,120,50],[150,300,140,70],[520,210,70,90]].forEach(([x,y,w,h])=>{g.beginPath();g.ellipse(x,y,w,h,0,0,7);g.fill()});
  const P=[[480,520,'YOGYA'],[340,430,'SUMATRA'],[170,300,'INDIA'],[520,190,'PBB']];const k=s.k||0;g.strokeStyle='#c0302f';g.lineWidth=8;g.setLineDash([16,10]);g.beginPath();g.moveTo(P[0][0],P[0][1]);for(let i=1;i<P.length;i++){if(k*3>=i-1){const f=Math.min(1,k*3-(i-1));g.lineTo(P[i-1][0]+(P[i][0]-P[i-1][0])*f,P[i-1][1]+(P[i][1]-P[i-1][1])*f)}}g.stroke();g.setLineDash([]);
  P.forEach(([x,y,n])=>{g.fillStyle='#1b1519';g.beginPath();g.arc(x,y,12,0,7);g.fill();g.font='900 26px Poppins, Arial';g.textAlign='center';g.fillText(n,x,y-22)});g.font='900 44px Poppins, Arial';g.fillText('📻 ESTAFET RADIO',330,100)});relayCard.visible=false;scene.add(relayCard);
const shopCard=cardMesh(660,700,2.3,(g,s)=>{cardPaper(g,660,700);g.textAlign='center';g.fillStyle='#8a5a3a';g.fillRect(150,260,360,300);g.fillStyle='#c0302f';g.fillRect(130,220,400,60);g.fillStyle=s.open?'#ffe9a8':'#3a3a3a';g.fillRect(220,360,220,200);
  g.fillStyle='#1b1519';g.font='900 44px Poppins, Arial';g.fillText(s.open?'BUKA! RAMAI! 📸':'"TOKONYA BANGKRUT"',330,120);if(s.open){for(let i=0;i<5;i++){g.fillStyle='#f2ece1';g.strokeStyle='#1b1519';g.lineWidth=5;g.beginPath();g.arc(110+i*110,630,30,0,7);g.fill();g.stroke()}}});shopCard.visible=false;scene.add(shopCard);
Object.assign(Y,{y48:makeYear('DESEMBER 1948'),ada:makeYear('TNI MASIH ADA'),y49:makeYear('1 MARET 1949 · 06.00'),j6:makeYear('± 6 JAM')});
//@@STORY
MUSIC_MODE='march';PRESET_B='golden';
const PROPER=new Set(['yogyakarta','belanda','desember','republik','indonesia','dewan','keamanan','pbb','tni','maret']);
const FIX={'pe':'P','be':'B','te':'T','en':'N'};
const t_hookEnd=A('desember');
const S=[[0,'h1'],[A('tapi',1),'h2'],[A('membungkam'),'h3'],
  [A('desember'),'y48'],[A('para'),'caught'],[A('belanda',3),'prop'],[A('padahal'),'un'],[A('butuh'),'need'],[A('bukan'),'plan'],
  [A('maret'),'y49'],[A('itulah'),'signal'],[A('pasukan',1),'attack'],[A('kaget'),'shock'],[A('selama'),'hold'],[A('siang'),'retreat'],
  [A('untungnya'),'radio'],[A('berpindah'),'relay'],[A('sialnya'),'sial'],[A('bayangkan'),'game1'],[A('lalu',2),'game2'],[A('perundingan'),'talks'],[A('karena'),'final1'],[A('membuktikan',2),'final2'],[END+5,'end']];
const HOST_SHOTS=['h3','prop','need','relay','game1','game2','final1','final2'];
const GLIDE={};
CAP_HIDE.push([A('desember'),A('1948',1,true)],[A('masih'),A('ada',2,true)],[A('maret'),A('pagi',1,true)],[A('sekitar'),A('jam',3,true)]);
const DIPS=[[A('desember'),'#ffffff',.22],[A('maret'),'#ffffff',.2],[A('bayangkan'),'#ffffff',.18]];
const FLASHES=[];
const IMPACTS=[[.05,.04],[A('menyerbu',1),.05],[A('ditangkap'),.04],[A('habis'),.04],[A('berbunyi'),.05],[A('arah'),.05],[A('kaget'),.06],[A('runtuh'),.05]];
const NIGHTISH=['plan','signal'];
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'golden',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};
  switch(s.id){
    case 'h1': case 'attack': O(YG,[3,1.1,30],[2,1.2,25],[0,2.2,0]);r.pos.add(CAM.shake(t,.05,1.2,5));r.fill=1.4;r.pb='golden';r.fov=44;r.creep=0;r.roll=s.id==='h1'?-4+lt*2:0;break;
    case 'h2': case 'radio': O(JG,[5,2.2,5],[5.6,2.3,4],[10.5,3.4,-5]);r.pb=s.id==='h2'?'dusk':'day';r.fov=46;r.creep=0;break;
    case 'y48': O(YG,[-7,1.4,34],[-5,1.6,30],[0,6,-12]);r.pb='storm';r.fill=1.6;r.noBokeh=1;r.fov=46;r.creep=0;break;
    case 'caught': O(YG,[4,1.0,12],[3.4,1.05,10.6],[-1,1.8,2]);r.pb='storm';r.fill=1.6;r.roll=-4;r.fov=42;break;
    case 'un': case 'sial': case 'talks': {const v={un:[[-3.6,1.1,3.4],[-3,1.15,2.8],[.2,1.6,-3]],sial:[[.9,1.3,1.6],[.7,1.35,1.2],[0,1.65,-3]],talks:[[3.4,1.2,3.6],[2.9,1.25,3],[-.3,1.6,-3]]}[s.id];O(UN,...v);r.preset=.55;r.pb='golden';r.fill=1.5;r.fov=s.id==='sial'?36:46;r.roll=s.id==='un'?3:(s.id==='talks'?-3:0);r.focus=V(UN.x+(s.id==='sial'?0:(s.id==='un'?-1.15:1.15)),1.6,UN.z-3);r.fstop=s.id==='sial'?1.8:2.4;break}break;
    case 'plan': O(JG,[9,1.1,7.4],[9,1.15,6.4],[9,1.5,-2.4]);r.preset=.4;r.pb='night';r.fill=1.8;r.fov=48;r.focus=V(JG.x+9,1.4,JG.z-2.4);break;
    case 'y49': O(YG,[-4,3,30],[-2,3.4,26],[0,6,-14]);r.pb='golden';r.fov=48;r.creep=0;break;
    case 'signal': O(JG,[1.2,.9,12.5],[.6,1,10.5],[0,1.8,0]);r.pb='golden';r.fill=1.5;r.fov=48;r.roll=-3;break;
    case 'shock': O(YG,[4,1.7,0],[3.4,1.7,-1.2],[-1,1.6,-8]);r.pb='golden';r.fov=40;r.creep=0;break;
    case 'hold': O(YG,[0,2.2,-17],[-1,2.6,-19],[-6,6.5,-28]);r.pb='day';r.fov=46;r.creep=0;break;
    case 'retreat': O(YG,[8,1,6],[7.6,1.1,3],[5.5,1.8,-26]);r.pos.add(CAM.shake(t,.04,1.2,4));r.pb='golden';r.fill=1.5;r.roll=4;r.fov=46;break;
    case 'final2': O(V(0,0,0),[3.3,1.85,12.2],[3.25,1.85,12.0],[2.95,1.95,9.0]);r.pb='golden';r.fov=36;r.creep=.004;break;
    default: hostCam(r,O,['prop','relay','game1','game2'].includes(s.id));r.pb='golden';
  }
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.siren(w,2.4,.9);S.steps(w+.3,8,.2,.8,1);S.crowd(w+.4,1.8,.8)}],[A('tapi',1),(S,w)=>{S.morse(w,'-.-- --- --.',820,.06,.7);S.radio(w+.2,1,.5)}],[A('membungkam'),(S,w)=>S.pop(w+.3)],
  [A('desember'),(S,w)=>{S.timpani(w);S.engineProp(w,2.4,.8);S.steps(w+.6,6,.3,.6,1)}],[A('ditangkap'),(S,w)=>{S.clang(w,240,.4);S.thud(w+.2,.6)}],[A('belanda',3),(S,w)=>{S.paper(w,.5);S.stamp(w+1)}],
  [A('padahal'),(S,w)=>{S.crowd(w,2,.4);S.click(w+1)}],[A('butuh'),(S,w)=>S.heartbeat(w,2,.5)],[A('bukan'),(S,w)=>{S.paper(w,.5);S.pen(w+.6,.8)}],[A('masih'),(S,w)=>S.timpani(w)],
  [A('maret'),(S,w)=>S.timpani(w)],[A('sirene'),(S,w)=>S.siren(w,3.2,1)],[A('itulah'),(S,w)=>{S.steps(w,6,.25,.7);S.whoosh(w+.4)}],
  [A('pasukan',1),(S,w)=>{S.steps(w,10,.18,.9,1);S.cheer(w+.4,2,.7)}],[A('kaget'),(S,w)=>{S.thud(w,.7);S.squawk(w+.2,.5)}],[A('dikuasai'),(S,w)=>{S.cheer(w,2.4,.9);S.wind(w,2,.4)}],
  [A('siang'),(S,w)=>S.steps(w,8,.3,.6)],[A('untungnya'),(S,w)=>{S.morse(w,'... . .-. .- -. --.',820,.055,.8);S.radio(w+1.6,.8,.5)}],[A('berpindah'),(S,w)=>{S.radio(w,.8,.4);S.beep(w+1,1000,.4);S.beep(w+1.8,1100,.4)}],
  [A('sialnya'),(S,w)=>{S.crowd(w,2,.5);S.paper(w+.5,.4)}],[A('runtuh'),(S,w)=>S.crash(w,.5)],[A('bayangkan'),(S,w)=>S.pop(w)],[A('ramai'),(S,w)=>{S.cheer(w,1.4,.5);S.shutter(w+.4)}],
  [A('perundingan'),(S,w)=>{S.paper(w,.5);S.stamp(w+1.2)}],[A('karena')-.15,(S,w)=>S.whoosh(w)],[A('membuktikan',2),(S,w)=>S.timpani(w+.3)],
];
function ambience(t){const s=shotAt(t).id;const town=['h1','y48','caught','y49','attack','shock','hold','retreat'].includes(s),jungle=['h2','radio','plan','signal'].includes(s),un=['un','sial','talks'].includes(s);
  return{engine:['y48'].includes(s)?.25:0,strain:0,beds:{city:town?.3:0,birds:town&&!['h1','attack'].includes(s)?.6:0,jungle:jungle?.7:0,night:s==='plan'?.6:0,crowd:un?.35:(['attack','hold'].includes(s)?.3:0),room:un?.35:0,radio:['h2','radio'].includes(s)?.35:0,wind:.15}}}
//@@UPDATE
  const shS=shotAt(t),ltS=t-shS.t0;FX.reset();
  // red-white raised in 'hold' (and on the pole during the hook)
  const up=sid==='hold'?clamp((t-shS.t0)/2):(sid==='h1'?1:0);merah.visible=['hold','h1','retreat'].includes(sid);merah.position.set(YG.x-6+.06,4.4+up*3.4,YG.z-28);merah.userData.wave(t);
  trucks.forEach(k=>k.visible=sid==='y48');
  if(['h2','radio'].includes(sid))ringFx(t,V(JG.x+16,12,JG.z-9),V(0,1,0),3,.8,'#ffd21f',4);
  // people
  [...tni,...nl,...lead,...deleg,opr].forEach(c=>c.visible=false);
  if(['h1','attack'].includes(sid)){tni.forEach((c,i)=>{const run=((t*.9+i*.17)%1);putC(c,YG.x-4+(i%3)*3.2+Math.sin(i)*.6,YG.z+18-run*14-(i>2?3:0),{expr:i%3===2?'angry':'proud',armR:[2.6,1.6],handR:'fist',look:1},t)})}
  if(sid==='y48'){nl.forEach((c,i)=>putC(c,YG.x-3+i*5,YG.z+8,{expr:'stern',look:i?-1:1},t))}
  if(sid==='caught'){putC(nl[0],YG.x+.6,YG.z+2.6,{expr:'stern',armR:[1.6,.4],handR:'point',look:-1},t);lead.forEach((c,i)=>putC(c,YG.x-1-i*1.2,YG.z+2+i*.4,{expr:'deadpan',look:1},t))}
  if(['un','sial','talks'].includes(sid)){deleg.forEach((c,i)=>{if(i>2||(sid==='sial'&&i!==1))return;putC(c,UN.x-1.15+i*1.15,UN.z-3,{expr:sid==='sial'&&i===1?'shock':(sid==='talks'?'grin':'focus'),look:i%2?-1:1},t)})}
  if(sid==='plan'){tni.slice(0,3).forEach((c,i)=>putC(c,JG.x+7.8+i*1.2,JG.z-2.4,{expr:'focus',armR:i===1?[1.6,.4]:[.3,.2],handR:i===1?'point':'fist',look:i===2?-1:1},t))}
  if(sid==='signal'){tni.forEach((c,i)=>putC(c,JG.x-3.4+i*1.3,JG.z+1+(i%2)*.6,{expr:'proud',armR:[2.6,1.6],handR:'fist',look:1},t))}
  if(sid==='shock'){nl.forEach((c,i)=>putC(c,YG.x-1.6+i*1.5,YG.z-7.5,{expr:'shock',armL:[2.4,.4],handL:'open',look:i?-1:1},t))}
  if(sid==='hold'){tni.slice(0,4).forEach((c,i)=>putC(c,YG.x-8+i*1.5,YG.z-25,{expr:'proud',armR:i===1?[2.8,1.6]:[.3,.2],handR:'fist',look:1},t))}
  if(sid==='retreat'){tni.forEach((c,i)=>{const run=((t*.5+i*.15)%1);putC(c,YG.x+4+(i%3)*1.6,YG.z-10-run*14,{expr:'deadpan',look:-1},t)})}
  if(['h2','radio'].includes(sid)){putC(opr,JG.x+9.8,JG.z-2.2,{expr:'focus',armR:[1.4,.4],handR:'fist',look:-1},t)}
  // cards
  showC(newsCard,['prop','game1'].includes(sid)&&sid==='prop',HC,t,shS.t0+.1,.8,{});
  showC(relayCard,sid==='relay',HC,t,shS.t0+.1,.8,{k:+clamp((t-shS.t0)/2.6).toFixed(2)});
  showC(shopCard,['game1','game2'].includes(sid),HC,t,A('bayangkan'),.8,{open:sid==='game2'?1:0});
  const ST={h3:'proud',prop:'worried',need:'stern',relay:'point',game1:'point',game2:'proud',final1:'open',final2:'wink'};
  hostDo(t,shS,HOST_SHOTS.includes(sid),ST[sid]||'point',['game2','final2'].includes(sid));
  // 3D text
  pop3D(Y.y48,t,A('1948'),[YG.x,13,YG.z-6],5,0,sid==='y48');
  pop3D(Y.ada,t,A('masih'),[JG.x+8.6,3.2,JG.z-4],1.2,0,sid==='plan');
  pop3D(Y.y49,t,A('maret'),[YG.x,15,YG.z-14],6.5,0,sid==='y49');
  pop3D(Y.j6,t,A('enam',3),[YG.x-4,9.6,YG.z-27],1.6,0,sid==='hold');
