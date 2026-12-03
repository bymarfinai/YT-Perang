// 020 — Dazzle camouflage (1917): paint ships to confuse, not to hide.
//@@SET
ENVOPT={particles:'dust',birds:5,wind:1,indoor:[[-40,0,9]],cloudN:16};
TOWN.forEach(o=>o.visible=false);
makeGround({kind:'sand',amp:.8,hill:16,pads:[[0,0,24],[-40,0,12]],tufts:500,rocks:60,seed:20});
// ---- open Atlantic (SY = -200) ----
const SY=-200,SE=V(0,SY,0);const sea=makeSea({pos:SE,color:'#2b5574'});
const dz=PK.warship({kind:'dazzle',seed:3,scale:.3});scene.add(dz);         // hero dazzle steamer (36 m on screen scale .3)
const dz2=PK.warship({kind:'dazzle',seed:11,scale:.3});scene.add(dz2);
const dz3=PK.warship({kind:'dazzle',seed:27,scale:.3});scene.add(dz3);
const grey=PK.warship({kind:'dazzle',seed:5,scale:.3});scene.add(grey);
grey.traverse(m=>{if(m.isMesh&&m.material&&m.material.map&&m.material.map.isCanvasTexture&&m.material.map.image.width===1024){m.material=m.material.clone();m.material.map=null;m.material.color.set('#7f878e')}});
const scope=PK.periscope();scope.scale.setScalar(1.4);scene.add(scope);
const torp=PK.torpedo();torp.scale.setScalar(.8);scene.add(torp);
const FX=fxPool(60);
// ---- Wilkinson's studio (x=-40) ----
const RM=V(-40,0,0);makeRoom({pos:RM,w:12,d:10,h:4.4,wall:'#d9d2c2',wains:'#5a4a3a',floor:'#7a6048'});
const tbl=PK.desk({wood:'#6a4a30'});tbl.scale.setScalar(1.2);tbl.position.set(RM.x+.6,0,RM.z-2.2);scene.add(tbl);
const model=PK.warship({kind:'dazzle',seed:3,scale:.009});model.position.set(RM.x+.6,.98+7.5*.009,RM.z-2.2);model.rotation.y=.5;scene.add(model);
const easel=new THREE.Group();{const wm=new THREE.MeshStandardMaterial({color:'#7a5634',roughness:.7});[[-.4,0],[.4,0],[0,-.4]].forEach(([x,z])=>{const l=mesh(new THREE.BoxGeometry(.06,2.2,.06),wm);l.position.set(x,1.05,z);l.rotation.x=z?.25:-.12;easel.add(l)});
  const cv=mesh(new THREE.PlaneGeometry(1.2,.8),new THREE.MeshStandardMaterial({map:PK.dazzleTex(41),roughness:.8}));cv.position.set(0,1.5,.12);cv.rotation.x=-.12;easel.add(cv)}
easel.position.set(RM.x-2.4,0,RM.z-1.6);easel.rotation.y=.5;scene.add(easel);
const artist=charCard('artist',1.85);scene.add(artist);const sch=[charCard('scholar',1.82),charCard('engineer',1.8)];sch.forEach(c=>scene.add(c));const capt=charCard('admiral',1.85);scene.add(capt);
// ---- cards ----
const scopeCard=cardMesh(700,700,2.4,(g,s)=>{g.fillStyle='#0b0d10';g.fillRect(0,0,700,700);g.save();g.beginPath();g.arc(350,350,300,0,7);g.clip();g.fillStyle='#9ab6c8';g.fillRect(0,0,700,350);g.fillStyle='#2b5574';g.fillRect(0,350,700,350);
  const k=s.k||0;g.save();g.translate(350+(k-.5)*80,345);g.scale(s.flip?-1:1,1);const sc=['#f2f0ea','#1c1f26','#5f7fa6'];g.fillStyle='#1c1f26';g.beginPath();g.moveTo(-200,0);g.lineTo(200,0);g.lineTo(180,-40);g.lineTo(-190,-40);g.closePath();g.fill();
  for(let i=0;i<9;i++){g.fillStyle=sc[i%3];g.beginPath();g.moveTo(-200+i*45,0);g.lineTo(-170+i*45,0);g.lineTo(-140+i*45-(i%2)*60,-40);g.lineTo(-170+i*45-(i%2)*60,-40);g.closePath();g.fill()}
  g.fillStyle=sc[0];g.fillRect(-40,-90,80,50);g.fillStyle=sc[1];g.fillRect(-20,-130,30,45);g.restore();
  g.strokeStyle='#111';g.lineWidth=3;g.beginPath();g.moveTo(50,350);g.lineTo(650,350);g.moveTo(350,50);g.lineTo(350,650);g.stroke();for(let i=-5;i<=5;i++){g.beginPath();g.moveTo(350+i*50,340);g.lineTo(350+i*50,360);g.stroke()}g.restore();
  g.strokeStyle='#1b1519';g.lineWidth=14;g.beginPath();g.arc(350,350,300,0,7);g.stroke();
  if(s.q){g.fillStyle='#ffd21f';g.font='900 90px Poppins, Arial';g.textAlign='center';g.fillText('?',170,250);g.fillText('?',530,250);g.font='900 34px Poppins, Arial';g.fillText(s.q===2?'CEPAT? ARAH?':'HALUAN? BURITAN?',350,610)}});
scopeCard.visible=false;scene.add(scopeCard);
const ideaCard=cardMesh(640,700,2.3,(g,s)=>{cardPaper(g,640,700);g.textAlign='center';g.fillStyle='#1b1519';g.font='900 46px Poppins, Arial';g.fillText('SEMBUNYI',320,150);g.fillText('BIKIN BINGUNG',320,470);
  g.strokeStyle='#c0302f';g.lineWidth=16;g.beginPath();g.moveTo(140,110);g.lineTo(500,170);g.stroke();g.font='900 120px Poppins, Arial';g.fillText('✗',320,300);g.fillStyle='#2f7a4a';g.fillText('✓',320,630)});ideaCard.visible=false;scene.add(ideaCard);
const aimCard=cardMesh(640,700,2.3,(g,s)=>{cardPaper(g,640,700);g.textAlign='center';g.fillStyle='#1b1519';g.font='900 40px Poppins, Arial';g.fillText('BIDIK KE DEPAN KAPAL',320,90);
  g.fillStyle='#5f7fa6';g.fillRect(140,230,200,40);g.setLineDash([16,14]);g.strokeStyle='#1b1519';g.lineWidth=6;g.beginPath();g.moveTo(340,250);g.lineTo(520,250);g.stroke();g.setLineDash([]);g.fillStyle='#c0302f';g.beginPath();g.arc(520,250,18,0,7);g.fill();
  const k=s.k||0;g.strokeStyle='#c0302f';g.lineWidth=8;g.beginPath();g.moveTo(320,640);g.lineTo(320+(s.miss?260:200)*k,640-390*k);g.stroke();if(s.miss&&k>=1){g.fillStyle='#c0302f';g.font='900 50px Poppins, Arial';g.fillText('LEWAT!',430,470)}});aimCard.visible=false;scene.add(aimCard);
const zebraCard=cardMesh(660,700,2.3,(g,s)=>{cardPaper(g,660,700);g.save();g.translate(330,380);g.fillStyle='#f4f1ea';g.strokeStyle='#1b1519';g.lineWidth=8;g.beginPath();g.ellipse(0,0,170,80,0,0,7);g.fill();g.stroke();
  g.beginPath();g.ellipse(180,-70,55,32,-.6,0,7);g.fill();g.stroke();[-120,-60,60,120].forEach(x=>{g.fillRect(x-12,60,24,110);g.strokeRect(x-12,60,24,110)});g.beginPath();g.moveTo(-170,-10);g.lineTo(-230,40);g.stroke();
  g.save();g.beginPath();g.ellipse(0,0,166,76,0,0,7);g.ellipse(180,-70,52,29,-.6,0,7);g.clip();g.fillStyle='#1b1519';for(let i=-8;i<=10;i++){g.beginPath();g.moveTo(i*24,-110);g.quadraticCurveTo(i*24+(i%2?30:-30),0,i*24+6,110);g.lineTo(i*24+18,110);g.quadraticCurveTo(i*24+12+(i%2?30:-30),0,i*24+12,-110);g.closePath();g.fill()}g.restore();g.restore();
  g.fillStyle='#1b1519';g.font='900 42px Poppins, Arial';g.textAlign='center';g.fillText(s.q?'🦁 kepala? ekor??':'ZEBRA = DAZZLE',330,110)});zebraCard.visible=false;scene.add(zebraCard);
Object.assign(Y,{y17:makeYear('1917'),p8:makeYear('± 8 KAPAL / HARI'),k2k:makeYear('2.000+ KAPAL')});
//@@STORY
MUSIC_MODE='march';PRESET_B='sea';
const PROPER=new Set(['perang','dunia','pertama','jerman','inggris','norman','wilkinson','amerika']);
const FIX={'wilkinsen':'Wilkinson','dezel':'dazzle','dezel.':'dazzle.'};
const t_hookEnd=A('tahun');
const S=[[0,'h1'],[A('supaya'),'h2'],[A('salah',1),'h3'],
  [A('tahun'),'y17'],[A('selam'),'hunt'],[A('puncaknya'),'sink'],[A('laut',1),'open'],
  [A('lalu'),'artist'],[A('jangan'),'idea'],[A('lambung'),'paint'],[A('kontras'),'hero'],
  [A('dari'),'scope1'],[A('kecepatan'),'scope2'],[A('padahal'),'aim'],[A('salah',2),'miss'],
  [A('untungnya'),'fleet'],[A('amerika'),'usa'],[A('sialnya'),'sial'],[A('para'),'debate'],
  [A('bayangkan'),'game1'],[A('singa'),'game2'],[A('karena'),'final1'],[A('membingungkan'),'final2'],[END+5,'end']];
const HOST_SHOTS=['h3','idea','aim','sial','game1','game2','final1','final2'];
const GLIDE={};
CAP_HIDE.push([A('tahun'),A('1917',1,true)],[A('hampir'),A('sehari',1,true)],[A('dua'),A('ribu',1,true)]);
const DIPS=[[A('tahun'),'#ffffff',.22],[A('lalu'),'#ffffff',.16],[A('bayangkan'),'#ffffff',.18]];
const FLASHES=[[A('tenggelam')+.2,.25,.3]];
const IMPACTS=[[.05,.05],[A('arahnya'),.05],[A('tenggelam'),.07],[A('bingung',1),.05],[A('lewat'),.06],[A('dazzle'),.04]];
const dzP=t=>V(SE.x-10+t*.9,SE.y+.2,SE.z),greyP=t=>V(SE.x+8+t*.4,SE.y+.2,SE.z-6),dz3P=t=>dzP(t).add(V(14,0,-48)),scopeP=t=>{const g=greyP(t);return V(g.x-22,SE.y-1.6+clamp((t-A('selam'))/1.2)*1.4,g.z+18)};
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'sea',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};
  const D=dzP(t),G=greyP(t);
  switch(s.id){
    case 'h1': O(D,[-16,1.2,22],[-9,1.0,16],[-3,.2,6]);r.fov=42;r.creep=0;r.roll=-4+lt*3;break;
    case 'h2': case 'scope1': case 'scope2': O(V(0,0,0),[3.3,1.9,13.6],[3.3,1.9,13.0],[3.3,2.0,8.4]);r.creep=.0012;r.pb='day';break;
    case 'y17': O(G,[26,1.1,30],[20,1.3,25],[0,4,0]);r.pb='golden';r.fill=1.6;r.fov=44;r.roll=3;r.noBokeh=1;r.creep=0;break;
    case 'hunt': O(scopeP(t),[-3,.6,5],[-2.2,.7,4],[8,1.8,-6]);r.pos.add(CAM.shake(t,.03,1,3));r.fill=1.4;r.fov=40;r.focus=scopeP(t);r.fstop=2.8;r.creep=0;break;
    case 'sink': O(G,[16,.7,18],[12,.9,14],[0,3.2,0]);r.pos.add(CAM.shake(t,.06,1.1,7));r.pb='storm';r.fill=1.5;r.fov=44;r.roll=-6;r.creep=0;break;
    case 'open': O(G,[-10,26,34],[-6,30,38],[0,0,0]);r.fov=50;r.creep=0;break;
    case 'artist': O(RM,[1.6,1.8,5.4],[1.2,1.8,4.6],[-1.4,1.4,-1.6]);r.preset=.5;r.pb='golden';r.fov=44;break;
    case 'paint': O(V(RM.x+.6,1.05,RM.z-2.2),[.9,.5,1.5],[.5,.35,1.1],[0,0,0]);r.preset=.5;r.pb='golden';r.fill=1.5;r.fov=36;r.creep=0;r.focus=V(RM.x+.6,1.05,RM.z-2.2);r.fstop=1.8;break;
    case 'hero': O(D,[30,1.2,12],[4,1.0,18],[0,3.4,0]);r.fill=1.4;r.fov=44;r.roll=-3;r.creep=0;break;
    case 'miss': {const _d=dzP(t),_k=(t-A('salah',2))/2.6,T=V(_d.x-27,SE.y+.05,_d.z+16-_k*32);r.pos=V(T.x-2.2,SE.y+1.1,T.z+7).add(CAM.shake(t,.05,1.4,6));r.look=T.clone().lerp(V(_d.x,SE.y+3,_d.z),.55);r.fov=42;r.roll=4;r.creep=0;r.pb='sea';r.preset=.3;r.focus=T.clone();r.fstop=2.8;break}
    case 'fleet': O(D,[34,14,40],[24,11,32],[0,1,-14]);r.fov=48;r.creep=0;break;
    case 'usa': O(dz3P(t),[14,3,-16],[10,2.6,-13],[0,3,0]);r.fov=44;break;
    case 'debate': O(RM,[-.6,1.8,5.6],[-.4,1.8,4.8],[.4,1.4,-1.8]);r.preset=.5;r.pb='golden';r.fov=44;break;
    case 'final2': O(V(0,0,0),[3.3,1.85,12.2],[3.25,1.85,12.0],[2.95,1.95,9.0]);r.pb='day';r.fov=36;r.creep=.004;break;
    default: hostCam(r,O,['idea','aim','game1','game2'].includes(s.id));r.pb='day';
  }
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.torpedo(w,1.8);S.whoosh(w+.9)}],[A('supaya'),(S,w)=>{S.ping(w);S.click(w+.4)}],[A('arahnya'),(S,w)=>S.splash(w,.6)],[A('salah',1)+.3,(S,w)=>S.pop(w)],
  [A('tahun'),(S,w)=>{S.timpani(w);S.horn(w+.5,1.6,.7)}],[A('selam'),(S,w)=>{S.underwater(w,2,.6);S.ping(w+.6,.6)}],[A('puncaknya'),(S,w)=>S.creak(w,1)],[A('tenggelam'),(S,w)=>{S.boom(w,.9,.4);S.splashBig(w+.4,.7)}],[A('sehari'),(S,w)=>S.thud(w,.7)],
  [A('laut',1),(S,w)=>S.wind(w,2.4,.8)],[A('lalu'),(S,w)=>{S.paper(w,.4);S.pen(w+.4,1)}],[A('jangan'),(S,w)=>S.pop(w)],[A('bingung',1),(S,w)=>S.pop(w)],
  [A('lambung'),(S,w)=>{S.pen(w,.8,.7);S.paper(w+.9,.3)}],[A('kontras'),(S,w)=>{S.horn(w,1.4,.8);S.waves(w,3,.6)}],[A('dari'),(S,w)=>S.ping(w,.7)],[A('kecepatan'),(S,w)=>S.click(w)],
  [A('padahal'),(S,w)=>S.pop(w)],[A('salah',2),(S,w)=>{S.torpedo(w,1.6,.9);S.whoosh(w+.8)}],[A('lewat'),(S,w)=>{S.splash(w,.5);S.pop(w+.3)}],
  [A('untungnya'),(S,w)=>{S.timpani(w);S.horn(w+.3,1.2,.6);S.horn(w+.9,1.2,.5)}],[A('ribu'),(S,w)=>S.thud(w,.7)],[A('amerika'),(S,w)=>S.horn(w,1.4,.7)],
  [A('sialnya'),(S,w)=>S.whoosh(w)],[A('berdebat'),(S,w)=>S.crowd(w,1.8,.6)],[A('bayangkan'),(S,w)=>S.pop(w)],[A('singa'),(S,w)=>S.growl(w,.8)],[A('karena')-.15,(S,w)=>S.whoosh(w)],[A('membingungkan'),(S,w)=>S.pop(w)],
];
function ambience(t){const s=shotAt(t).id;const atSea=['h1','y17','hunt','sink','open','hero','miss','fleet','usa'].includes(s),inRoom=['artist','paint','debate'].includes(s);
  return{engine:['hero','fleet','usa','y17'].includes(s)?.12:0,strain:0,beds:{sea:atSea?.6:0,gulls:['hero','fleet','usa','y17'].includes(s)?.8:0,wind:atSea?.25:(inRoom?0:.12),storm:s==='sink'?.5:0,underwater:['h1','hunt'].includes(s)?.5:0,room:inRoom?.45:0,clock:inRoom?.25:0,birds:inRoom?0:(atSea?0:.4)}}}
//@@UPDATE
  const shS=shotAt(t),ltS=t-shS.t0;FX.reset();
  const atSea=['h1','y17','hunt','sink','open','hero','miss','fleet','usa'].includes(sid);sea.visible=atSea;if(atSea)sea.userData.waves(t,sid==='sink'?1.1:.32);
  const bob=(o,ph)=>{o.rotation.z=Math.sin(t*.7+ph)*.025;o.rotation.x=Math.sin(t*.5+ph)*.02};
  // hero dazzle ship steams along +x; grey ship for the pre-dazzle beats
  dz.visible=['h1','hero','miss','fleet'].includes(sid);dz.position.copy(dzP(t));bob(dz,0);
  dz2.visible=sid==='fleet';dz2.position.set(dz.position.x-18,SE.y+.2,SE.z-26);dz2.rotation.y=.1;bob(dz2,1);
  dz3.visible=['fleet','usa'].includes(sid);dz3.position.copy(dz3P(t));dz3.rotation.y=-.12;bob(dz3,2);
  grey.visible=['y17','hunt','sink','open'].includes(sid);grey.position.copy(greyP(t)).add(V(0,-(sid==='sink'?clamp((t-A('tenggelam'))/3)*4:0),0));bob(grey,3);if(sid==='sink'){grey.rotation.z=-clamp((t-A('tenggelam')+.4)/2.6)*.22;grey.rotation.x=clamp((t-A('tenggelam'))/2.6)*.1}
  if(sid==='sink'){const T0=A('tenggelam');if(t>T0)for(let j=0;j<10;j++){const q=((t-T0)*.6+j/10)%1;FX.puff(grey.position.clone().add(V(-2+Math.sin(j*2)*3,3+q*7,Math.cos(j)*1.5)),1+q*2.4,.5*(1-q),j%3?'#3a3634':'#ff9a3a',j%3?null:'#7a2a00')}}
  // smoke from the funnels
  [[dz,dz.visible],[grey,grey.visible&&sid!=='sink'],[dz3,dz3.visible]].forEach(([o,on])=>{if(!on)return;const a=o.userData.smokeAt.clone().multiplyScalar(o.userData.inner.scale.x).add(o.position);for(let j=0;j<6;j++){const q=(t*.5+j/6)%1;FX.puff(a.clone().add(V(-q*5,q*2.2,q*.6)),.4+q*1.4,.35*(1-q),'#4a4644')}});
  // periscope + torpedo
  scope.visible=['hunt'].includes(sid);if(scope.visible){scope.position.copy(scopeP(t));for(let j=0;j<3;j++){const q=(t*1.4+j/3)%1;FX.puff(scope.position.clone().add(V(-.3-q*1.4,1.5,0)),.12+q*.3,.5*(1-q),'#e8f0f4')}}
  torp.visible=['h1','miss'].includes(sid);if(torp.visible){const k=sid==='h1'?t/2.2:(t-A('salah',2))/2.6;const z0=dz.position.z+16;torp.position.set(dz.position.x-27+(sid==='h1'?6:0),SE.y+.05,z0-k*32);torp.rotation.y=Math.PI/2;torp.userData.prop.rotation.x=t*40;
    for(let j=0;j<14;j++){const q=(t*2+j/14)%1;FX.puff(torp.position.clone().add(V(Math.sin(j*3)*.3,.25+q*.2,2.5+q*9)),.25+q*.7,.75*(1-q),'#f4fbff')}}
  // studio people
  [artist,...sch,capt].forEach(c=>c.visible=false);
  if(sid==='artist'){putC(artist,RM.x-1.6,RM.z-.8,{expr:'focus',armR:[2.2,1.1],handR:'point',look:-1},t);putC(capt,RM.x+1.8,RM.z-.4,{expr:'deadpan',look:-1},t)}
  if(sid==='paint'){}
  if(sid==='debate'){putC(sch[0],RM.x-.6,RM.z-1,{expr:'angry',talk:speaking(t)?1:0,armR:[2.3,1],handR:'point',look:1},t);putC(sch[1],RM.x+1.4,RM.z-1,{expr:'smug',armL:[2,.6],handL:'open',look:-1},t)}
  // cards
  const CP=V(3.3,1.0,7.6);
  showC(scopeCard,['h2','scope1','scope2'].includes(sid),CP,t,shS.t0,1,{k:+(((t*.15)%1)).toFixed(2),flip:sid==='scope2'?(Math.floor(t*1.6)%2):0,q:sid==='scope1'?1:sid==='scope2'?2:0});
  showC(ideaCard,sid==='idea',HC,t,shS.t0+.1,.8,{});
  showC(aimCard,sid==='aim',HC,t,shS.t0+.1,.8,{k:+clamp((t-shS.t0-.3)/1.4).toFixed(2)});
  showC(zebraCard,['game1','game2'].includes(sid),HC,t,A('bayangkan'),.8,{q:sid==='game2'?1:0});
  const ST={h3:'hook',idea:'point',aim:'point',sial:'sad',game1:'point',game2:'shock',final1:'open',final2:'wink'};
  hostDo(t,shS,HOST_SHOTS.includes(sid),ST[sid]||'point',['game2','final2'].includes(sid));
  // 3D text
  pop3D(Y.y17,t,A('1917'),[grey.position.x,SE.y+12,grey.position.z],3.4,0,sid==='y17');
  pop3D(Y.p8,t,A('hampir'),[grey.position.x,SE.y+10,grey.position.z],2.6,0,sid==='sink');
  pop3D(Y.k2k,t,A('dua'),[dz.position.x,SE.y+16,dz.position.z-10],5,0,sid==='fleet');
