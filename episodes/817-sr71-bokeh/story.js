// 017 — SR-71 Blackbird: the spy plane that leaked fuel on purpose.
//@@SET
ENVOPT={particles:'dust',birds:3,wind:1,indoor:[[-60,-40,16]],cloudN:14};
TOWN.forEach(o=>o.visible=false);
// ---- terrain: high desert; runway band at z=-40; hangar at (-60,-40) ----
makeGround({kind:'desert',amp:1.2,hill:22,pads:[[0,0,24],[-60,-40,20]],flatZ:[[-40,16,-200,200]],tufts:700,rocks:160,seed:17});
const RZ=-40;{const rw=mesh(new THREE.PlaneGeometry(380,14).rotateX(-Math.PI/2),M(rep(TX.road,60,2),'#5a5a5e'),false,true);rw.position.set(0,.06,RZ);scene.add(rw);
  const ml=[];for(let i=0;i<40;i++)ml.push(new THREE.PlaneGeometry(4,.3).rotateX(-Math.PI/2).translate(-190+i*9.5,.07,RZ));scene.add(mesh(mergeGeos(ml),new THREE.MeshBasicMaterial({color:'#f0ece0'}),false,false));
  const el=[];for(let i=0;i<60;i++)[-1,1].forEach(k=>el.push(new THREE.SphereGeometry(.12,6,4).translate(-190+i*6.4,.15,RZ+k*7.4)));scene.add(mesh(mergeGeos(el),new THREE.MeshBasicMaterial({color:'#ffd27a'}),false,false))}
const RW=V(50,0,RZ);
const tower=PK.watchtower();tower.position.set(30,0,RZ-20);tower.scale.setScalar(1.4);scene.add(tower);
const fuelT=PK.fuelTank();fuelT.position.set(RW.x-8,0,RW.z-12);scene.add(fuelT);
const fuelT2=PK.fuelTank();fuelT2.position.set(RW.x-14,0,RW.z-13);scene.add(fuelT2);
// ---- hangar (-60,-40) with a second Blackbird (development + retirement) ----
const HG=V(-60,0,RZ);const hg=PK.hangar({w:30,l:28,h:10});hg.position.set(HG.x,0,HG.z-6);scene.add(hg);
{const fl=mesh(new THREE.PlaneGeometry(30,30).rotateX(-Math.PI/2),M(rep(TX.concrete,10,10),'#9a968c'),false,true);fl.position.set(HG.x,.07,HG.z-4);scene.add(fl)}
const bbH=PK.sr71();bbH.position.set(HG.x,1.72,HG.z-4);bbH.rotation.y=-.35;scene.add(bbH);
const hgL=new THREE.SpotLight('#fff2d6',260,40,.7,.5,1.2);hgL.position.set(HG.x+4,9,HG.z+8);hgL.target.position.set(HG.x,1,HG.z-4);scene.add(hgL,hgL.target);
const rope=mesh(new THREE.PlaneGeometry(10,.06),new THREE.MeshBasicMaterial({color:'#c8102e'}),false,false);rope.position.set(HG.x,.8,HG.z+4.5);scene.add(rope);
// ---- the hero Blackbird (runway + sky) ----
const bb=PK.sr71();scene.add(bb);
const DRIP=[...Array(30)].map(()=>{const d=mesh(new THREE.SphereGeometry(.05,6,4).scale(1,1.8,1),new THREE.MeshStandardMaterial({color:'#e8c080',roughness:.1,metalness:.1,transparent:true,opacity:.85}),false,false);d.visible=false;scene.add(d);return d});
const PUD=[0,1,2,3,4].map(()=>{const p=mesh(new THREE.CircleGeometry(.45,16).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#2a2622',roughness:.05,metalness:.3,transparent:true,opacity:.7,depthWrite:false}),false,false);scene.add(p);return p});
const PUFF=[...Array(50)].map(()=>{const m=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({color:'#f0ece6',transparent:true,opacity:.6,depthWrite:false,roughness:1}));m.layers.set(L_FX);m.visible=false;scene.add(m);return m});
let _pN=0;function puff(p,s,op,col){if(_pN>=PUFF.length)return;const m=PUFF[_pN++];m.visible=true;m.position.copy(p);m.scale.setScalar(s);m.material.opacity=op;m.material.color.set(col||'#f0ece6')}
// ---- high sky (y≈300) with a cloud deck below ----
const SKY=V(0,300,0);{const cm=new THREE.MeshStandardMaterial({color:'#ffffff',roughness:1,flatShading:true});const cl=[];const r=rng(71);for(let i=0;i<70;i++){const g=new THREE.IcosahedronGeometry(1,1);g.scale(10+r()*14,2+r()*3,8+r()*12);g.translate((r()-.5)*400,SKY.y-60+r()*8,(r()-.5)*400);cl.push(g)}scene.add(mesh(mergeGeos(cl),cm,false,true))}
const tanker=PK.jetTanker();scene.add(tanker);
const MISS=[0,1,2,3].map(()=>{const m=PK.samMissile();m.scale.setScalar(1.3);scene.add(m);return m});
const bbL=new THREE.PointLight('#fff1d6',90,40,1.2);bbL.position.set(4,8,8);bb.add(bbL);
const pilot=charCard('pilot',1.85);scene.add(pilot);const crew=[charCard('tech',1.8),charCard('engineer',1.82)];crew.forEach(c=>scene.add(c));
// ---- cards ----
const panelCard=cardMesh(640,640,2.2,(g,s)=>{cardPaper(g,640,640);g.lineWidth=8;g.strokeStyle='#1b1519';const gap=s.hot?2:26;g.fillStyle=s.hot?'#7a3a2a':'#2a2e36';
  for(let i=0;i<4;i++){const x=80+i*(110+gap);g.fillRect(x,230,110,150);g.strokeRect(x,230,110,150)}
  if(!s.hot){g.fillStyle='#e8c080';for(let i=0;i<3;i++){const x=80+110+gap/2+i*(110+gap);g.beginPath();g.ellipse(x,420+((s.k||0)*80+i*25)%80,9,14,0,0,7);g.fill()}}
  g.fillStyle='#1b1519';g.font='900 46px Poppins, Arial';g.textAlign='center';g.fillText(s.hot?'PANAS = RAPAT':'DINGIN = CELAH',320,140);g.font='900 80px Poppins, Arial';g.fillText(s.hot?'🔥':'💧',320,560)});
panelCard.visible=false;scene.add(panelCard);
const jpCard=cardMesh(620,700,2.3,(g,s)=>{cardPaper(g,620,700);g.lineWidth=9;g.strokeStyle='#1b1519';g.fillStyle='#3a4a5a';g.beginPath();g.roundRect(170,300,280,330,20);g.fill();g.stroke();g.fillStyle='#ffd21f';g.font='900 64px Poppins, Arial';g.textAlign='center';g.fillText('JP-7',310,480);
  const k=s.k||0;g.save();g.translate(310,150+k*150);g.rotate(.4);g.fillStyle='#e8c080';g.fillRect(-8,-80,16,120);g.fillStyle='#d23a2a';g.beginPath();g.ellipse(0,-90,14,20,0,0,7);g.fill();if(k<.95){g.fillStyle='#ffb02a';g.beginPath();g.moveTo(-14,-100);g.quadraticCurveTo(0,-160,14,-100);g.fill()}g.restore();
  if(k>=1){g.fillStyle='#1b1519';g.font='900 46px Poppins, Arial';g.fillText('...pssst. padam.',310,120)}});jpCard.visible=false;scene.add(jpCard);
const pantsCard=cardMesh(620,640,2.1,(g,s)=>{cardPaper(g,620,640);g.lineWidth=10;g.strokeStyle='#1b1519';const w=s.fit?1:1.45;g.save();g.translate(310,330);g.scale(w,1);g.fillStyle='#3a5a8a';g.beginPath();g.moveTo(-110,-170);g.lineTo(110,-170);g.lineTo(130,200);g.lineTo(20,200);g.lineTo(0,-40);g.lineTo(-20,200);g.lineTo(-130,200);g.closePath();g.fill();g.restore();g.save();g.translate(310,330);g.scale(w,1);g.beginPath();g.moveTo(-110,-170);g.lineTo(110,-170);g.lineTo(130,200);g.lineTo(20,200);g.lineTo(0,-40);g.lineTo(-20,200);g.lineTo(-130,200);g.closePath();g.restore();g.stroke();
  g.fillStyle='#1b1519';g.font='900 42px Poppins, Arial';g.textAlign='center';g.fillText(s.fit?'🏃 42 KM → PAS!':'KEBESARAN?',310,100)});pantsCard.visible=false;scene.add(pantsCard);
Object.assign(Y,{y60:makeYear('60-AN'),bird:makeYear('BLACKBIRD'),m3:makeYear('MACH 3+'),km:makeYear('24 KM'),deg:makeYear('± 300°C'),cm:makeYear('+ BEBERAPA CM'),n4k:makeYear('4.000+'),zero:makeYear('0 KENA')});
//@@STORY
MUSIC_MODE='march';PRESET_B='desert';
const PROPER=new Set(['lockheed','sr-71','blackbird','jp-7']);
const FIX={'blekberd':'Blackbird','lokhid':'Lockheed'};
const t_hookEnd=A('tahun',1);
const S=[[0,'h1'],[A('dan',1),'h2'],
  [A('tahun',1),'y60'],[A('terbang'),'mach'],[A('di',2),'alt'],[A('masalahnya'),'prob'],[A('memanaskan'),'heat'],[A('logam'),'expand'],
  [A('solusinya'),'sol'],[A('darat')-.25,'gaps'],[A('baru'),'seal'],[A('bahan',2),'jp7'],[A('jadi',2),'takeoff'],[A('lalu'),'refuel'],
  [A('untungnya'),'speed'],[A('lebih',2),'sam'],[A('cara'),'ngebut'],[A('sialnya'),'sial'],[A('akhir'),'retire'],
  [A('bayangkan'),'game1'],[A('tapi'),'game2'],[A('karena'),'final1'],[A('justru'),'final2'],[END+5,'end']];
const HOST_SHOTS=['prob','sol','sial','game1','game2','final1','final2'];
const GLIDE={};
CAP_HIDE.push([A('tahun',1),A('60-an',1,true)],[A('tiga'),A('suara',1,true)],[A('dua'),A('kilometer',1,true)],[A('empat',2),A('ribu',1,true)]);
const DIPS=[[A('tahun',1),'#ffffff',.2],[A('terbang'),'#ffffff',.16],[A('bayangkan'),'#ffffff',.18]];
const FLASHES=[];
const IMPACTS=[[.05,.05],[A('disengaja'),.06],[A('blackbird'),.05],[A('suara'),.06],[A('derajat'),.05],[A('longgar'),.05],[A('terbakar'),.04],[A('kena'),.07],[A('ngebut'),.08],[A('pensiun'),.04]];
// ---- poses (computed from t; used by both rig and update) ----
const takeA=A('jadi',2),ngA=A('cara');
function bbPose(t,id){ // returns {pos, yaw, pitch, mode}
  if(['h1','h2','gaps'].includes(id))return{pos:V(RW.x,1.72,RW.z),yaw:0,pitch:0,mode:'ground'};
  if(id==='takeoff'){const k=Math.max(0,t-takeA);const x=RW.x-30+k*k*5.2;const lift=Math.max(0,k-1.8);return{pos:V(x,1.72+lift*lift*1.6,RW.z),yaw:0,pitch:Math.min(.22,lift*.18),mode:'take'}}
  const boost=0;
  return{pos:V(SKY.x-60+t*10+boost,SKY.y+Math.sin(t*.4)*.6,SKY.z),yaw:0,pitch:0,mode:'sky'};
}
function tkPos(t){const p=bbPose(t,'refuel').pos;return p.clone().add(V(17.4,5.1,0))}
function missPos(i,t){const sh=shotAt(t);const k=t-sh.t0-i*.45;const P=bbPose(t,'sam').pos;const start=V(P.x-60-i*5,P.y-48,P.z+(i-1.5)*8);
  const reach=Math.min(1,Math.max(0,k)/3.2);const pos=start.clone().lerp(P.clone().add(V(-30-i*8,-8-i*3,(i-1.5)*6)),reach*(2-reach));if(k>2.6)pos.y-=(k-2.6)*(k-2.6)*6;
  const dir=P.clone().sub(pos).normalize();if(k>2.6)dir.y-=.6;return{pos,dir:dir.normalize(),k}}
// kamera dramatis (pakai CAM.* dari engine)
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'desert',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};const Z=V(0,0,0);
  const HOSTCAM=(card)=>{O(Z,[card?3.9:3.2,1.8,14.4],[card?3.8:3.15,1.8,14.0],[card?3.5:2.85,card?2.2:2.0,8.4]);r.focus=V(2.7,1.6,9)};
  const P=bbPose(t,s.id).pos;const B=(a,b,l,fov)=>{r.pos=P3([P.x+a[0],P.y+a[1],P.z+a[2]],[P.x+b[0],P.y+b[1],P.z+b[2]],sp);r.look=V(P.x+l[0],P.y+l[1],P.z+l[2]);if(fov)r.fov=fov};
  switch(s.id){
    case 'h1': B([4.6,-1.05,6.4],[3.6,-1.1,5.2],[0,-.5,0],40);r.creep=0;r.dof=.3;r.focus=P.clone().add(V(0,-1.2,1.5));break;
    case 'h2': B([16,1.6,16],[19,3.2,20],[-1,.4,0],44);r.creep=0;break;
    case 'y60': O(HG,[9,2.4,14],[7,2.6,11],[0,2,-4]);r.preset=.45;r.fov=46;r.creep=0;break;
    case 'mach': B([-18,3,10],[-6,2.5,10],[2,0,0],46);r.pb='golden';r.creep=0;r.roll=-6+p*6;break;
    case 'alt': B([10,14,22],[12,16,26],[0,-2,0],48);r.pb='golden';r.creep=0;break;
    case 'heat': B([7,2,9],[5.5,1.6,7.5],[0,0,0],40);r.pb='golden';r.creep=.003;break;
    case 'expand': B([0,7,44],[0,6.5,40],[0,.5,0],40);r.pb='golden';r.creep=0;break;
    case 'gaps': B([-2.4,-.5,6.4],[-3,-.6,5.4],[-1.4,-.9,0],36);r.creep=0;r.dof=.3;r.focus=P.clone().add(V(-1,-1.2,1.8));break;
    case 'seal': { // follow cam dari bawah-belakang + getaran
      r.pos=P.clone().add(V(-13+lt*.5,-2.6,5)).add(CAM.shake(t,.07,1.2,3));r.look=P.clone().add(V(4,.3,0));r.fov=40;r.pb='golden';r.creep=0;r.focus=P;r.fstop=2.8;r.roll=-4;break}
    case 'jp7': O(Z,[3.3,1.9,13.6],[3.3,1.9,13.0],[3.3,2.0,8.4]);r.fov=CAM.crash(t,s.t0,50,40,.25);r.creep=.0012;break;
    case 'takeoff': { // kamera di landasan, pesawat menderu lewat di atas
      r.pos=V(RW.x+30,.55,RW.z+3.2);const d=r.pos.distanceTo(P);r.pos.add(CAM.shake(t,.18*clamp(1-d/45),2.2,5));r.look=P.clone().add(V(0,.6,0));r.fov=44;r.creep=0;r.focus=P;r.fstop=4;break}
    case 'refuel': {const T=tkPos(t);r.pos=P3([P.x-26,P.y-6,P.z+9],[P.x-22,P.y-5,P.z+8],sp);r.look=P.clone().lerp(T,.45);r.focus=P.clone().add(V(3,0,0));r.fstop=4;r.fov=46;r.pb='golden';r.creep=0;break}
    case 'speed': B([14,1.5,-9],[10,1,-8],[0,0,0],44);r.pb='golden';r.roll=5;break;
    case 'sam': B([-52,-32,30],[-48,-29,28],[-22,-12,0],50);r.pb='golden';r.creep=0;break;
    case 'ngebut': B([-14,.6,6],[-26,.8,9],[0,0,0],42);r.pb='golden';r.creep=0;r.roll=Math.sin(t*30)*.6;break;
    case 'retire': O(HG,[0,2.2,15],[0,2.3,13],[0,1.8,-4]);r.preset=.45;r.fov=44;break;
    case 'final2': O(Z,[3.3,1.85,12.2],[3.25,1.85,12.0],[2.95,1.95,9.0]);r.fov=36;r.creep=.004;break;
    default: HOSTCAM(['sol','prob','game1','game2'].includes(s.id));
  }
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.splash(w+.2);S.click(w+.6);S.click(w+1.1)}],[A('dan',1),(S,w)=>{S.jet(w,2);S.whoosh(w)}],[A('tahun',1),(S,w)=>S.timpani(w)],[A('blackbird'),(S,w)=>S.clang(w,500,.3)],
  [A('terbang'),(S,w)=>{S.jet(w,2.5);S.whoosh(w+.3)}],[A('suara'),(S,w)=>S.thud(w,1)],[A('kilometer'),(S,w)=>S.beep(w,1400,.2)],[A('masalahnya'),(S,w)=>S.whoosh(w)],[A('memanaskan'),(S,w)=>S.static(w,1.2)],
  [A('memuai'),(S,w)=>S.creak(w,.6)],[A('longgar'),(S,w)=>S.clang(w,700,.2)],[A('menetes'),(S,w)=>{S.splash(w);S.click(w+.3)}],[A('sempurna'),(S,w)=>S.clang(w,900,.3)],[A('terbakar'),(S,w)=>S.pop(w)],
  [A('jadi',2),(S,w)=>{S.jet(w,3);S.whoosh(w+1.4)}],[A('tanker'),(S,w)=>S.clang(w,400,.3)],[A('senjata'),(S,w)=>S.timpani(w)],[A('rudal'),(S,w)=>{S.whoosh(w);S.whoosh(w+.4)}],[A('kena'),(S,w)=>S.thud(w,.8)],
  [A('ngebut'),(S,w)=>{S.jet(w,1.8);S.whoosh(w)}],[A('sialnya'),(S,w)=>S.whoosh(w)],[A('pensiun'),(S,w)=>S.thud(w,.6)],[A('bayangkan'),(S,w)=>S.pop(w)],[A('maraton'),(S,w)=>S.pop(w)],[A('karena')-.15,(S,w)=>S.whoosh(w)],
];
function ambience(t){const s=shotAt(t).id;return{engine:['mach','alt','heat','expand','seal','takeoff','refuel','speed','sam','ngebut'].includes(s)?.35:0,strain:0}}
//@@UPDATE
  const shS=shotAt(t),ltS=t-shS.t0;
  _pN=0;PUFF.forEach(m=>m.visible=false);
  // hero Blackbird
  const BP=bbPose(t,sid);const inBB=!HOST_SHOTS.includes(sid)&&!['y60','retire','jp7'].includes(sid);bb.visible=inBB;
  if(inBB){bb.position.copy(BP.pos);bb.rotation.set(0,BP.yaw,BP.pitch);bb.userData.gear.visible=BP.mode!=='sky'&&!(BP.mode==='take'&&BP.pitch>.15);
    const hot=['heat','expand','seal','ngebut'].includes(sid)?1:(['speed','sam','mach','alt'].includes(sid)?.45:0);bb.userData.heat.material.opacity=hot*(.2+Math.sin(t*6)*.04);
    bb.userData.flames.forEach((f,i)=>{f.visible=['takeoff','ngebut','mach','speed'].includes(sid);if(f.visible){const k=sid==='ngebut'?1.6:1;f.scale.set(k*(1+Math.sin(t*40+i)*.12),1,1)}});
    if(sid==='expand'){const k=clamp((t-A('memanjang'))/1.2);bb.scale.set(1+k*.06,1,1)}else bb.scale.set(1,1,1);
    if(sid==='takeoff'&&BP.pos.y<3){for(let j=0;j<6;j++){const q=(t*3+j/6)%1;puff(BP.pos.clone().add(V(-9-q*8,-1.4+q*.8,(j%2?2.6:-2.6)+(Math.sin(j)*q))),.6+q*1.8,.45*(1-q),'#c8beb0')}}}
  // fuel drips on the ramp
  const dripOn=['h1','h2','gaps'].includes(sid);DRIP.forEach((d,i)=>{d.visible=false;if(!dripOn)return;const [dx,dz]=bb.userData.drips[i%5];const k=((t*1.4+i*.173)%1);d.visible=true;d.position.set(bb.position.x+dx,bb.position.y-.35-k*1.3,bb.position.z+dz);});
  PUD.forEach((p,i)=>{p.visible=dripOn;if(!dripOn)return;const [dx,dz]=bb.userData.drips[i];p.position.set(bb.position.x+dx,.08,bb.position.z+dz);p.scale.setScalar(.8+Math.min(1.4,(t-shS.t0)*.15)+i*.1)});
  // hangar Blackbird visible in y60 / retire
  bbH.visible=true;
  // tanker
  tanker.visible=sid==='refuel';if(tanker.visible){tanker.position.copy(tkPos(t));tanker.scale.setScalar(1);tanker.userData.boom.rotation.z=.55+Math.sin(t*1.3)*.015}
  // SAMs: chase from below, fall short and tumble
  MISS.forEach((m,i)=>{m.visible=sid==='sam';if(!m.visible)return;const mp=missPos(i,t),pos=mp.pos,dir=mp.dir;
    m.position.copy(pos);m.quaternion.setFromUnitVectors(V(1,0,0),dir);
    for(let j=0;j<4;j++)puff(pos.clone().sub(dir.clone().multiplyScalar(2+j*2.2)),.6+j*.5,.4-j*.08,'#e8e4dc')});
  // people
  [pilot,...crew].forEach(c=>c.visible=false);
  const put=(c,x,z,st,y)=>{c.visible=true;c.position.set(x,y??0,z);billboardY(c);shadowAt(x,z);if(st)redraw(c,{...st,blink:st.blink??blinkAt(t+x)})};
  if(sid==='h2'){put(crew[0],RW.x-6,RW.z+5,{expr:'shock',armL:[2.2,.4],handL:'open',look:1});put(pilot,RW.x+5,RW.z+5.2,{expr:'smirk',armR:[2.6,1.6],handR:'open',look:-1})}
  if(sid==='gaps'){put(crew[1],RW.x-3.4,RW.z+3.6,{expr:'deadpan',armR:[1.5,.4],handR:'point',look:1})}
  if(sid==='y60'){put(crew[0],HG.x+4.6,HG.z+2,{expr:'focus',armR:[1.5,.4],handR:'point',look:-1});put(crew[1],HG.x-4.4,HG.z+2.6,{expr:'grin'})}
  if(sid==='retire'){put(pilot,HG.x+2.6,HG.z+5.4,{expr:'sad',armR:[2.6,.4],handR:'open',look:-1})}
  // cards
  const show=(card,on,pos,t0,base=1,st)=>{card.visible=on;if(!on)return;card.position.copy(pos);billboardY(card);popCard(card,t,t0,base);if(st)redraw(card,st)};
  const HC=V(3.7,1.9,7.4),CPc=V(3.3,1.0,7.6);
  if(sid==='sol')show(panelCard,true,HC,shS.t0+.1,.8,{hot:0,k:+((t*.8)%1).toFixed(2)});else if(sid==='prob')show(panelCard,true,HC,shS.t0+.1,.8,{hot:1});else panelCard.visible=false;
  show(jpCard,sid==='jp7',CPc,shS.t0,1,{k:+clamp((t-A('sulit'))/1.2).toFixed(2)});
  if(['game1','game2'].includes(sid))show(pantsCard,true,HC,A('bayangkan'),.8,{fit:sid==='game2'?1:0});else pantsCard.visible=false;
  // Opa
  const showH=HOST_SHOTS.includes(sid);host.visible=showH;hostShadow.visible=showH;
  if(showH){let hp=[2.7,9.0],st={expr:'smirk'};
    if(['prob','sol','game1'].includes(sid))st={expr:sid==='prob'?'worried':'smirk',armL:[1.5,.1],handL:'point',armR:[.25,.2],handR:'baton',look:-1};
    if(sid==='sial')st={expr:'sad',armR:[.25,.2],handR:'baton'};
    if(sid==='game2')st={expr:'shock',armL:[2.4,.4],handL:'open',armR:[.25,.2],handR:'baton',look:-1};
    if(sid==='final1')st={expr:'smirk',armR:[1.4,.5],handR:'open',armL:[.25,.2],handL:'baton'};
    if(sid==='final2')st={expr:'wink',armR:[1.6,1.6],handR:'fist',armL:[.2,.2]};
    const cont=['game2','final2'].includes(sid);const pop=cont?1:backOut((t-shS.t0)/.3);
    host.scale.setScalar(Math.max(.05,pop));host.position.set(hp[0],0,hp[1]);hostShadow.position.set(hp[0]+.12,.08,hp[1]);hostShadow.scale.set(1.1*pop,.42*pop,1);
    const talk=speaking(t)?+(.25+.75*Math.abs(Math.sin(t*15.7))).toFixed(1):0;
    redraw(host,{...st,talk,blink:blinkAt(t+1.7),bob:Math.round(Math.sin(t*3)*3),wind:+(Math.sin(t*1.7)*.8).toFixed(2)});billboardY(host)}
  // 3D text
  const bp=bb.position;
  pop3D(Y.y60,t,A('60-an'),[HG.x,8,HG.z-4],1.5,0,sid==='y60');
  pop3D(Y.bird,t,A('blackbird'),[HG.x,6.2,HG.z-4],1.1,0,sid==='y60');
  pop3D(Y.m3,t,A('tiga'),[bp.x+2,bp.y+4.2,bp.z],1.6,0,sid==='mach');
  pop3D(Y.km,t,A('dua'),[bp.x,bp.y+5,bp.z+4],1.8,0,sid==='alt');
  pop3D(Y.deg,t,A('ratusan'),[bp.x+1,bp.y+2.2,bp.z+.5],.7,0,sid==='heat');
  pop3D(Y.cm,t,A('memanjang'),[bp.x,bp.y+7.5,bp.z],2.2,0,sid==='expand');
  pop3D(Y.n4k,t,A('empat',2),[bp.x-18,bp.y+2,bp.z+6],3.2,0,sid==='sam'&&t<A('kena')-.25);
  pop3D(Y.zero,t,A('kena'),[bp.x-18,bp.y-7.5,bp.z+6],2.4,0,sid==='sam');
