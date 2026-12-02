// 005 — Project Azorian: Glomar Explorer, the claw "Clementine", and K-129.
//@@SET
ENVOPT={indoor:[[-90,0,16]],particles:'marine',birds:3,wind:.8,cloudN:12};
TOWN.forEach(o=>o.visible=false);
const SEA_Y=0,BED_Y=-60;
// ---- ocean surface (animated waves, seen from above and below) ----
const oceanG=new THREE.PlaneGeometry(600,600,90,90).rotateX(-Math.PI/2);const oceanBase=oceanG.attributes.position.array.slice();
const ocean=mesh(oceanG,new THREE.MeshStandardMaterial({color:'#2f6f9e',roughness:.25,metalness:.05,side:THREE.DoubleSide}),false,true);scene.add(ocean);
function waves(t,amp=1){const p=oceanG.attributes.position;for(let i=0;i<p.count;i++){const x=oceanBase[i*3],z=oceanBase[i*3+2];p.setY(i,(Math.sin(x*.08+t*1.1)*.35+Math.sin(z*.11+t*.8)*.3+Math.sin((x+z)*.21+t*1.7)*.12)*amp)}p.needsUpdate=true;oceanG.computeVertexNormals()}
const foamM=new THREE.MeshBasicMaterial({color:'#eef6f8',transparent:true,opacity:.7,depthWrite:false});
// ---- sea bed ----
const BED=new THREE.Group();scene.add(BED);
{const g=new THREE.PlaneGeometry(260,260,70,70).rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,Math.sin(x*.07)*1.2+Math.cos(z*.05)*1.6+Math.sin((x-z)*.15)*.4)}g.computeVertexNormals();
  const b=mesh(g,M(rep(TX.sand,40,40),'#6d7c86'),false,true);b.position.y=BED_Y;BED.add(b);
  const rocks=[],nods=[];const r=rng(505);for(let i=0;i<60;i++)rocks.push([(r()-.5)*120,BED_Y+.2,(r()-.5)*120,r()*6,.6+r()*2.2]);for(let i=0;i<260;i++)nods.push([(r()-.5)*60,BED_Y+.1,(r()-.5)*60,r()*6,.6+r()*.8]);
  const rk=new THREE.Group();rk.add(mesh(new THREE.DodecahedronGeometry(1,0),new THREE.MeshStandardMaterial({color:'#4e5862',roughness:1,flatShading:true})));scatter(rk,rocks,BED);
  const nd=new THREE.Group();nd.add(mesh(new THREE.IcosahedronGeometry(.18,0),new THREE.MeshStandardMaterial({color:'#2a2622',roughness:.9,flatShading:true})));scatter(nd,nods,BED)}
const SNOW=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute([...Array(900)].flatMap(()=>[(R()-.5)*60,BED_Y+R()*45,(R()-.5)*60]),3)),new THREE.PointsMaterial({color:'#cfe6ff',size:.12,transparent:true,opacity:.7,depthWrite:false}));SNOW.layers.set(L_FX);scene.add(SNOW);
const BUB=[...Array(40)].map(()=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.12,8,6),new THREE.MeshBasicMaterial({color:'#dff2ff',transparent:true,opacity:.6,depthWrite:false}));m.layers.set(L_FX);m.visible=false;scene.add(m);return m});
const SILT=[...Array(30)].map(()=>{const m=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshBasicMaterial({color:'#8a98a0',transparent:true,opacity:.4,depthWrite:false}));m.layers.set(L_FX);m.visible=false;scene.add(m);return m});
// ---- ships, submarine, claw, pipe ----
const ship=PK.drillShip();ship.position.set(0,-.6,0);scene.add(ship);
const watcher=PK.trawler();watcher.position.set(30,-.4,-26);watcher.rotation.y=2.5;scene.add(watcher);
const search2=PK.trawler({hull:'#4e5662'});search2.position.set(-40,-.4,20);scene.add(search2);
const sub=PK.submarine();scene.add(sub);
const subAft=new THREE.Group();scene.add(subAft); // the half that falls back
const clawG=PK.claw();scene.add(clawG);
const workL=new THREE.PointLight('#fff4dc',260,40,1.4);workL.position.set(0,-7,0);scene.add(workL);
const pipeM=new THREE.MeshStandardMaterial({color:'#8a8f96',roughness:.45,metalness:.1});
const pipe=new THREE.Group();for(let i=0;i<40;i++){const s=mesh(new THREE.CylinderGeometry(.35,.35,2.9,12),pipeM);s.position.y=i*3;pipe.add(s);const j=mesh(new THREE.CylinderGeometry(.48,.48,.3,12),new THREE.MeshStandardMaterial({color:'#5a5f66',roughness:.5}));j.position.y=i*3+1.4;pipe.add(j)}scene.add(pipe);
// moonpool: doors under the hull
const doors=[-1,1].map(k=>{const d=mesh(new THREE.BoxGeometry(10,.3,1.7),new THREE.MeshStandardMaterial({color:'#5a5f66',roughness:.6}));d.position.set(0,-2.7,k*.85);ship.add(d);return d});
// ---- press room (x=-90): floor, back drape, podium with mics ----
const PR=V(-90,0,0);{const fl=mesh(new THREE.PlaneGeometry(30,30).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#5a3a2a',roughness:.6}),false,true);fl.position.copy(PR).setY(.02);scene.add(fl);
  const c=document.createElement('canvas');c.width=256;c.height=64;const g=c.getContext('2d');for(let i=0;i<32;i++){g.fillStyle=i%2?'#1f3a6a':'#2a4a80';g.fillRect(i*8,0,8,64)}const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;
  const dr=mesh(new THREE.BoxGeometry(14,6,.2),new THREE.MeshStandardMaterial({map:tx,roughness:.9}));dr.position.set(PR.x,3,PR.z-3);scene.add(dr)}
const podium=new THREE.Group();{const w=new THREE.MeshStandardMaterial({map:rep(TX.wood,1,1),color:'#7a5536',roughness:.8});podium.add(mesh(prof([[-.6,0],[.6,0],[.5,1.2],[-.5,1.2]],.6,.03),w));
  addTo(podium,new THREE.BoxGeometry(1.3,.08,.75),w,0,1.22,0).rotation.x=-.2;const mm=new THREE.MeshStandardMaterial({color:'#222',roughness:.5});
  for(let i=0;i<5;i++){const a=(i-2)*.25;const st=addTo(podium,new THREE.CylinderGeometry(.012,.012,.45,6),mm,Math.sin(a)*.3,1.45,.15);st.rotation.z=-a*.6;addTo(podium,new THREE.CapsuleGeometry(.035,.08,4,8),mm,Math.sin(a)*.42,1.66,.18)}
  podium.position.set(PR.x,0,PR.z-1);podium.scale.set(1,.78,1);scene.add(podium)}
const pressLight=new THREE.PointLight('#fff1d6',60,20,1.4);pressLight.position.set(PR.x,4,PR.z+3);scene.add(pressLight);
const FLASH=[...Array(4)].map(()=>{const m=new THREE.Mesh(new THREE.CircleGeometry(.35,16),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));m.layers.set(L_FX);scene.add(m);return m});
// ---- wooden pier platform where Opa stands (in front of the ship) ----
const pier=new THREE.Group();{const w=new THREE.MeshStandardMaterial({map:rep(TX.wood,3,2),color:'#8a6a44',roughness:.9});pier.add(mesh(new THREE.BoxGeometry(6,.3,4).translate(0,.85,0),w));
  [[-2.8,-1.8],[2.8,-1.8],[-2.8,1.8],[2.8,1.8],[0,-1.8],[0,1.8]].forEach(([x,z])=>pier.add(mesh(new THREE.CylinderGeometry(.16,.16,3,8).translate(x,-.3,z),w)));
  [[-2.6,-1.6],[2.6,-1.6]].forEach(([x,z])=>pier.add(mesh(new THREE.CylinderGeometry(.12,.14,.4,10).translate(x,1.2,z),new THREE.MeshStandardMaterial({color:'#2b2e31'}))));
  const rope=mesh(new THREE.TorusGeometry(.35,.06,6,14).rotateX(Math.PI/2).translate(1.8,1.05,1.2),new THREE.MeshStandardMaterial({color:'#c9bc96',roughness:.9}));pier.add(rope);
  pier.position.set(.6,0,20);scene.add(pier)}
// ---- characters ----
const tycoon=charCard('suit',1.85),spoke=charCard('suit',1.85),scoutC=charCard('scout',1.8),rep1=charCard('reporter',1.75);[tycoon,spoke,scoutC,rep1].forEach(c=>scene.add(c));
const reps=twins(rep1,3);
// ---- effect cards ----
const sonarCard=cardMesh(420,420,1.6,(g,s)=>{const k=s.k||0;g.beginPath();g.arc(210,210,196,0,7);g.fillStyle='#0b2a1e';g.fill();g.lineWidth=10;g.strokeStyle='#1b1519';g.stroke();
  g.strokeStyle='rgba(90,255,150,.35)';g.lineWidth=3;[60,120,180].forEach(r=>{g.beginPath();g.arc(210,210,r,0,7);g.stroke()});g.beginPath();g.moveTo(14,210);g.lineTo(406,210);g.moveTo(210,14);g.lineTo(210,406);g.stroke();
  const a=k*Math.PI*4;g.save();g.translate(210,210);g.rotate(a);const gr=g.createLinearGradient(0,0,190,0);gr.addColorStop(0,'rgba(90,255,150,.0)');gr.addColorStop(1,'rgba(90,255,150,.7)');g.fillStyle=gr;g.beginPath();g.moveTo(0,0);g.arc(0,0,190,-.5,0);g.closePath();g.fill();g.restore();
  if(k>.35){g.fillStyle='#ffef5a';g.beginPath();g.arc(282,150,12+Math.sin(k*30)*3,0,7);g.fill()}});
const blueCard=cardMesh(520,400,1.6,(g)=>{g.beginPath();g.roundRect(14,14,492,372,16);g.fillStyle='#2f5f9a';g.fill();g.lineWidth=8;g.strokeStyle='#1b1519';g.stroke();g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=4;
  g.beginPath();g.moveTo(60,250);g.lineTo(460,250);g.lineTo(430,300);g.lineTo(80,300);g.closePath();g.stroke();g.strokeRect(220,120,40,130);g.beginPath();g.moveTo(240,120);g.lineTo(240,60);g.stroke();
  g.font='700 26px Poppins, Arial';g.fillStyle='rgba(255,255,255,.9)';g.fillText('DEEP SEA MINING VESSEL',90,355);g.fillText('"NODUL MANGAN"',150,95)});
const machineCard=cardMesh(440,600,2.2,(g,s)=>{const k=s.k||0;g.beginPath();g.roundRect(14,14,412,572,22);g.fillStyle='#e23b5a';g.fill();g.lineWidth=8;g.strokeStyle='#1b1519';g.stroke();
  g.fillStyle='#bfe6ff';g.fillRect(44,70,352,330);g.strokeRect(44,70,352,330);[[110,370,'#f2c94c'],[170,380,'#7ad17a'],[300,372,'#a07ad1'],[350,380,'#f28c4c']].forEach(([x,y,c])=>{g.beginPath();g.arc(x,y,30,0,7);g.fillStyle=c;g.fill();g.lineWidth=5;g.stroke()});
  const cy=lerp(110,300,Math.sin(Math.min(1,k*2)*Math.PI/2))-(k>.5?(k-.5)*2*190:0);g.lineWidth=5;g.beginPath();g.moveTo(230,70);g.lineTo(230,cy);g.stroke();
  g.beginPath();g.moveTo(205,cy+30);g.lineTo(230,cy);g.lineTo(255,cy+30);g.stroke();
  if(k>.5&&k<.8){g.beginPath();g.arc(240,cy+50,30,0,7);g.fillStyle='#5a7ad1';g.fill();g.stroke()}else if(k>=.8){const fy=Math.min(370,cy+50+(k-.8)*5*300);g.beginPath();g.arc(240,fy,30,0,7);g.fillStyle='#5a7ad1';g.fill();g.stroke()}
  g.fillStyle='#1b1519';g.fillRect(44,430,352,120);g.fillStyle='#f2c94c';g.beginPath();g.arc(330,490,30,0,7);g.fill();g.fillStyle='#e8e2d0';g.fillRect(90,470,120,40)});
const glomarCard=cardMesh(640,360,1.5,(g,s)=>{const k=s.k||0;cardPaper(g,640,360,'#f3e8cc');g.fillStyle='#1b1519';g.textAlign='center';g.font='900 44px Poppins, Arial';g.fillText('KAMI TIDAK BISA',320,120);g.fillText('MEMBENARKAN...',320,175);
  if(k>0){g.globalAlpha=Math.min(1,k*2);g.fillStyle='#b3262c';g.fillText('...ATAU MEMBANTAH',320,250);g.globalAlpha=1}g.font='700 22px Poppins, Arial';g.fillStyle='rgba(27,21,25,.6)';g.fillText('— jawaban resmi, 1975',320,310)});
[sonarCard,blueCard,machineCard,glomarCard].forEach(c=>{c.visible=false;scene.add(c)});
Object.assign(Y,{y68:makeYear('1968'),km:makeYear('5 KM'),t1:makeYear('GLOMAR'),t2:makeYear('EXPLORER'),cl:makeYear('CLEMENTINE'),y74:makeYear('1974'),usd:makeYear('$800 JUTA')});
//@@STORY
MUSIC_MODE='spy';PRESET_B='sea';
const PROPER=new Set(['cia','soviet','samudra','pasifik','howard','hughes','glomar','explorer','clementine','juli','amerika','k-129']);
const FIX={'hawerd':'Howard','hyuz':'Hughes','eksplorer':'Explorer','klementain':'Clementine'};
const t_hookEnd=A('tahun');
const S=[[0,'h1'],[A('buat'),'h2'],[A('dari',1),'h3'],
  [A('tahun'),'y68'],[A('k-129'),'sink'],[A('samudra'),'pac'],[A('kedalamannya'),'depth'],[A('soviet',3),'search'],[A('amerika'),'found'],
  [A('masalahnya'),'problem'],[A('jawabannya'),'reveal'],[A('miliarder'),'tycoon'],[A('membangun'),'mining'],[A('nodul'),'mining2'],[A('namanya'),'title'],
  [A('di',3),'pool'],[A('capit',1),'clem'],[A('juli'),'y74'],[A('kapal',5),'arrive'],[A('sementara'),'watch'],[A('mengawasi'),'watch2'],
  [A('pipa'),'pipe'],[A('capit',2),'grab'],[A('untungnya'),'lift'],[A('sialnya'),'strain'],[A('sebagian',1),'snap'],[A('sebagian',2),'fall'],
  [A('bayangkan'),'machine1'],[A('dengan',1),'machine2'],[A('biayanya'),'cost'],[A('saat'),'press1'],[A('kalimat'),'press2'],[A('kami'),'quote1'],[A('atau'),'quote2'],
  [A('karena'),'final1'],[A('rahasia'),'final2'],[A('disembunyikan'),'final3'],[END+5,'end']];
const HOST_SHOTS=['h3','problem','machine1','machine2','final1','final2','final3'];
const GLIDE={problem:0.8,mining2:0.8,clem:0.8,strain:0.8,machine2:0.8,press2:0.8,quote2:0.8,final2:0.8};
CAP_HIDE.push([A('1968'),A('1968',1,true)],[A('lima'),A('kilometer',1,true)],[A('hughes',2),A('explorer',1,true)],[A('clementine'),A('clementine',1,true)],[A('juli'),A('1974',1,true)],[A('delapan'),A('dolar',1,true)],[A('kami'),A('membantah',1,true)]);
const DIPS=[[A('tahun'),'#000000',.2],[A('kedalamannya'),'#03101c',.3],[A('juli'),'#ffffff',.3],[A('saat'),'#000000',.25]];
const FLASHES=[];
const K={grip:A('mencengkeram'),lift0:A('untungnya'),snap:A('patah'),fall:A('jatuh')};
const IMPACTS=[[.05,.05],[A('buat')+.3,.08],[A('dari',1),.05],[t_hookEnd,.04],[A('tenggelam'),.06],[A('glomar'),.06],[A('clementine'),.06],[K.grip,.08],[K.snap,.12],[A('dasar',3)+.4,.08],[A('membantah'),.06]];
// claw state: depth y of the claw's frame, grip 0..1, whether the sub hangs in it
function clawAt(t){
  if(t<t_hookEnd){const k=seg(t,0,A('buat'));if(t<A('buat'))return{y:lerp(BED_Y+14,BED_Y+4.2,smoother(k)),grip:0,hold:0};const k2=seg(t,A('buat'),A('dari',1)+.6);return{y:BED_Y+4.2+smoother(clamp((k2-.45)/.55))*6,grip:smoother(clamp(k2*2.2)),hold:k2>.45?1:0}}
  if(t<A('pipa'))return{y:-1.5,grip:0,hold:0,stowed:1};
  if(t<K.grip)return{y:lerp(-6,BED_Y+4.2,smoother(seg(t,A('pipa'),K.grip-.2))),grip:0,hold:0};
  if(t<K.lift0)return{y:BED_Y+4.2,grip:smoother(seg(t,K.grip,K.grip+1.2)),hold:t>K.grip+1?1:0};
  return{y:BED_Y+4.2+(t-K.lift0)*2.6,grip:1,hold:1,broken:t>K.snap}}
function aftAt(t){const c=clawAt(t);const k=clamp((t-K.snap)/2.6);return V(-5,lerp(c.y-4.0,BED_Y+1,smoother(k)),0)}
function subRest(){sub.position.set(0,BED_Y+1.0,0);sub.rotation.set(.08,.3,.12)}
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),g=smoother(clamp(lt/1.0)),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:0,pb:'sea',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const c=clawAt(t),deep=y=>{r.preset=1;r.pb='deep'};
  switch(s.id){
    case 'h1': deep();r.pos=P3([15,BED_Y+3,15],[14,BED_Y+2.8,14],sp);r.look=V(0,c.y-1,0);r.fov=50;r.creep=.004;break;
    case 'h2': deep();r.pos=P3([-7,BED_Y+1.5,6],[-6.5,BED_Y+1.8,5.5],sp);r.look=V(0,BED_Y+3+c.y*0-(BED_Y)*0,0);r.look=V(0,c.y-2.5,0);r.fov=46;r.roll=-5;break;
    case 'h3': r.pos=P3([3.2,1.7,24.2],[2.9,1.7,23.8],sp);r.look=V(.6,1.7,20);r.fov=40;r.dof=.5;r.focus=V(.6,1.5,20);r.pb='dusk';r.preset=.6;break;
    case 'y68': r.pos=P3([-30,9,40],[-24,8,34],sp);r.look=V(0,2,0);r.fov=46;r.pb='storm';r.preset=1;r.creep=0;break;
    case 'sink': deep();r.pos=P3([12,-10,10],[11,-14,9],sp);r.look=V(0,lerp(-6,-22,seg(t,s.t0,s.t1)),0);r.fov=46;break;
    case 'pac': r.pos=P3([-60,40,60],[-50,36,50],sp);r.look=V(0,0,0);r.fov=50;r.preset=0;r.creep=0;break;
    case 'depth': deep();r.pos=P3([6,-8,6],[6,-48,6],sp);r.look=P3([0,-14,0],[0,BED_Y,0],sp);r.fov=50;r.creep=0;break;
    case 'search': r.pos=P3([-20,8,40],[-19,8.5,37],sp);r.look=V(-36,2,20);r.fov=42;r.pb='night';r.preset=1;break;
    case 'found': r.pos=P3([2,2.0,24.6],[1.8,2.0,24.0],sp);r.look=V(.3,2.1,19.6);r.fov=44;r.pb='dusk';r.preset=.6;break;
    case 'problem': r.pos=P3([3.0,1.7,24.4],[2.7,1.7,24.0],sp);r.look=V(.4,1.6,20);r.fov=40;r.pb='dusk';r.preset=.6;break;
    case 'reveal': r.pos=P3([60,14,40],[48,10,32],sp);r.look=V(0,6,0);r.fov=44;break;
    case 'tycoon': r.pos=P3([PR.x+2.6,1.7,PR.z+4.2],[PR.x+2.2,1.7,PR.z+3.8],sp);r.look=V(PR.x+.2,1.6,PR.z+.6);r.fov=40;r.dof=.4;r.focus=V(PR.x-.6,1.4,PR.z+.6);break;
    case 'mining': deep();r.pos=P3([24,BED_Y+1.6,22],[23,BED_Y+1.5,21],sp);r.look=V(18,BED_Y+.2,14);r.fov=42;break;
    case 'mining2': deep();r.pos=P3([17,BED_Y+.9,17],[17.3,BED_Y+.8,16.6],sp);r.look=V(20,BED_Y+.1,13);r.fov=36;r.dof=.5;r.focus=V(20,BED_Y+.2,13);break;
    case 'title': r.pos=P3([40,6,26],[34,5,22],sp);r.look=V(0,9,0);r.fov=46;break;
    case 'pool': r.pos=P3([8,-9,6],[7,-8,5],sp);r.look=V(0,-3,0);r.fov=46;r.preset=1;r.pb='deep';break;
    case 'clem': r.pos=P3([5,-6,5],[4.4,-5.6,4.4],sp);r.look=V(0,-3.2,0);r.fov=46;r.preset=1;r.pb='deep';r.roll=4;break;
    case 'y74': r.pos=P3([-50,12,30],[-42,10,26],sp);r.look=V(0,6,0);r.fov=46;r.pb='dusk';r.preset=.8;break;
    case 'arrive': r.pos=P3([62,7,34],[56,6.5,30],sp);r.look=V(0,6,0);r.fov=44;break;
    case 'watch': r.pos=P3([21,3.6,-15],[21.6,3.6,-15.8],sp);r.look=V(30,3.4,-25.2);r.fov=38;r.dof=.4;r.focus=V(30,4.6,-25.4);break;
    case 'watch2': r.pos=V(31,5.2,-25.6);r.look=V(0,6,0);r.fov=22;r.creep=.005;break;
    case 'pipe': deep();r.pos=P3([10,-20,10],[9,-26,9],sp);r.look=V(0,c.y-2,0);r.fov=48;break;
    case 'grab': deep();r.pos=P3([-9,BED_Y+3,7],[-8,BED_Y+2.6,6],sp);r.look=V(0,BED_Y+2.5,0);r.fov=46;r.creep=.004;break;
    case 'lift': deep();r.pos=P3([12,BED_Y+2,12],[12,c.y-3,12],sp);r.look=V(0,c.y-3,0);r.fov=48;break;
    case 'strain': deep();r.pos=V(11,c.y-2.5,13);r.look=V(-2,c.y-3,0);r.fov=40;r.roll=-6;r.creep=.005;break;
    case 'snap': deep();r.pos=V(-13,c.y-3,11);r.look=V(-3,c.y-4,0);r.fov=44;r.roll=5;break;
    case 'fall': {deep();const a=aftAt(t);r.pos=V(a.x+9,Math.max(BED_Y+3,a.y+5),a.z+12);r.look=a;r.fov=48;}break;
    case 'machine1': r.pos=P3([3.0,1.7,24.4],[2.7,1.7,24.0],sp);r.look=V(1.0,1.8,19.4);r.fov=42;r.pb='dusk';r.preset=.6;break;
    case 'machine2': r.pos=P3([2.4,2.1,23.6],[2.3,2.1,23.3],sp);r.look=V(1.6,2.0,19.2);r.fov=38;r.pb='dusk';r.preset=.6;break;
    case 'cost': r.pos=P3([-20,10,26],[-16,8,22],sp);r.look=V(0,7,0);r.fov=46;r.pb='dusk';r.preset=.8;break;
    case 'press1': r.pos=P3([PR.x+4.8,1.9,PR.z+7],[PR.x+4.4,1.9,PR.z+6.4],sp);r.look=V(PR.x,1.6,PR.z-1);r.fov=42;break;
    case 'press2': r.pos=P3([PR.x+.6,1.7,PR.z+2.6],[PR.x+.5,1.7,PR.z+2.2],sp);r.look=V(PR.x,1.7,PR.z-1.2);r.fov=36;r.dof=.5;r.focus=V(PR.x,1.6,PR.z-1.3);break;
    case 'quote1': r.pos=P3([PR.x+.6,2.2,PR.z+5.8],[PR.x+.55,2.2,PR.z+5.4],sp);r.look=V(PR.x+.1,2.3,PR.z-.6);r.fov=44;break;
    case 'quote2': r.pos=P3([PR.x+.4,2.6,PR.z+4.0],[PR.x+.35,2.6,PR.z+3.7],sp);r.look=V(PR.x+.2,2.8,PR.z-.6);r.fov=38;r.creep=.005;break;
    case 'final1': r.pos=P3([3.0,1.7,24.4],[2.7,1.7,24.0],sp);r.look=V(.4,1.6,20);r.fov=40;r.pb='dusk';r.preset=.8;r.dof=.5;r.focus=V(.6,1.5,20);break;
    case 'final2': r.pos=P3([1.8,2.2,23.4],[1.7,2.2,23.1],sp);r.look=V(.6,2.2,20);r.fov=36;r.pb='dusk';r.preset=.8;r.creep=.004;break;
    default: r.pos=P3([3.0,2.2,24.4],[5.5,3.4,28],sp);r.look=V(.6,2.2,20);r.fov=44;r.pb='dusk';r.preset=.9;r.creep=0;
  }
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.whoosh(w);S.creak(w+.3,1)}],[A('buat')+.3,(S,w)=>{S.clang(w,180,1);S.thud(w,.8)}],[A('dari',1),(S,w)=>S.pop(w)],[t_hookEnd-.05,(S,w)=>S.whoosh(w)],
  [A('1968'),(S,w)=>S.timpani(w)],[A('tenggelam'),(S,w)=>{S.splash(w);S.creak(w+.2,1.2)}],[A('lima'),(S,w)=>S.timpani(w)],[A('soviet',3),(S,w)=>S.beep(w,700)],
  [A('amerika')+.2,(S,w)=>{S.beep(w,1400);S.beep(w+.5,1400)}],[A('masalahnya'),(S,w)=>S.pop(w)],[A('jawabannya'),(S,w)=>S.whoosh(w)],[A('miliarder'),(S,w)=>S.pop(w)],
  [A('glomar'),(S,w)=>S.timpani(w)],[A('di',3),(S,w)=>S.creak(w,1)],[A('clementine'),(S,w)=>S.timpani(w)],[A('1974'),(S,w)=>S.timpani(w)],[A('mengawasi'),(S,w)=>S.click(w)],
  [A('pipa'),(S,w)=>S.creak(w,1.4)],[K.grip,(S,w)=>{S.clang(w,220,1);S.thud(w,.6)}],[K.lift0,(S,w)=>S.creak(w,1.6)],[A('sialnya'),(S,w)=>S.creak(w,1)],
  [K.snap,(S,w)=>{S.clang(w,900,1);S.clang(w+.05,600,.8);S.thud(w,1)}],[A('dasar',3)+.4,(S,w)=>S.thud(w,1.2)],[A('bayangkan'),(S,w)=>S.pop(w)],[A('biayanya'),(S,w)=>S.timpani(w)],
  [A('saat'),(S,w)=>{S.click(w);S.click(w+.3);S.click(w+.7)}],[A('kami'),(S,w)=>S.thud(w,.6)],[A('membantah'),(S,w)=>S.thud(w,.8)],[A('karena')-.15,(S,w)=>S.whoosh(w)],
];
function ambience(t){const sid=shotAt(t).id;return{engine:['lift','strain','pipe','arrive','reveal'].includes(sid)?.22:0,strain:['lift','strain'].includes(sid)?1:0}}
//@@UPDATE
  const shS=shotAt(t),ltS=t-shS.t0;
  const underwater=camera.position.y<SEA_Y-.5;workL.visible=['pool','clem','pipe'].includes(sid);
  if(ship.userData.cs!==underwater){ship.userData.cs=underwater;ship.traverse(o=>{if(o.isMesh)o.castShadow=!underwater})}
  waves(t,['y68','pac','search'].includes(sid)?2.2:1);ocean.visible=true;
  BED.visible=SNOW.visible=underwater||sid.startsWith('mining');
  SNOW.position.y=-(t*.3)%3;
  // submarine: hook/grab = resting on the bed; y68/sink = on the surface → sinking; lift = carried; fall = aft part drops
  const c=clawAt(t);
  sub.visible=true;subAft.visible=false;
  if(sid==='y68'){sub.position.set(0,-.5+Math.sin(t*1.3)*.2,0);sub.rotation.set(0,.3,Math.sin(t*.9)*.08)}
  else if(sid==='sink'){const k=seg(t,shS.t0,shS.t1);sub.position.set(0,lerp(-4,-24,k),0);sub.rotation.set(0,.3,lerp(0,-.5,k))}
  else if(c.hold){sub.position.set(0,c.y-4.0,0);sub.rotation.set(0,.0,0);if(c.broken){const k=clamp((t-K.snap)/2.2);sub.position.y=c.y-4.0;}}
  else subRest();
  if(['pac','reveal','tycoon','title','arrive','y74','watch','watch2','press1','press2','quote1','quote2','cost','machine1','machine2','final1','final2','final3','problem','found','h3','search','mining','mining2'].includes(sid))sub.visible=false;
  // broken: the aft half (a scaled copy) falls away
  if(c.broken&&['snap','fall'].includes(sid)){const k=clamp((t-K.snap)/2.6);subAft.visible=true;if(!subAft.children.length){const cp=sub.clone();cp.position.set(0,0,0);cp.rotation.set(0,0,0);cp.scale.set(.55,1,1);cp.visible=true;subAft.add(cp)}
    subAft.position.copy(aftAt(t));subAft.rotation.set(k*.5,0,k*1.1);sub.scale.set(.5,1,1);sub.position.x=4}else sub.scale.set(1,1,1);
  // claw + pipe
  clawG.visible=!['pac','reveal','tycoon','title','y74','arrive','watch','watch2','press1','press2','quote1','quote2','cost','machine1','machine2','final1','final2','final3','problem','found','h3','search','y68','sink','depth','mining'].includes(sid);
  clawG.position.set(0,c.y,0);clawG.rotation.set(0,0,0);clawG.userData.setGrip(c.grip);
  if(c.broken)clawG.userData.fingers.forEach(({arm},i)=>{if(i%4<2)arm.rotation.x+=clamp((t-K.snap)*3)*(i<4?1:-1)*.9});
  pipe.visible=clawG.visible;pipe.position.set(0,c.y+2.8,0);
  doors.forEach((d,i)=>d.position.z=(i?1:-1)*(['pool','clem'].includes(sid)?2.6:.85));
  // bubbles / silt
  BUB.forEach((b,i)=>{b.visible=['sink','lift','strain'].includes(sid);if(!b.visible)return;const ph=(t*.4+i/40)%1;const o=sid==='sink'?sub.position:V(0,c.y-3,0);b.position.set(o.x+Math.sin(i*7)*4,o.y+ph*10,o.z+Math.cos(i*5)*2);b.scale.setScalar(.6+ph)});
  SILT.forEach((m,i)=>{const on=(['h2','grab'].includes(sid))||(sid==='fall'&&t>K.fall+.8);m.visible=on;if(!on)return;const t0=sid==='fall'?K.fall+.8:(sid==='h2'?A('buat'):K.grip);const k=clamp((t-t0)/2.5);
    const a=i/30*Math.PI*2;m.position.set((sid==='fall'?-5:0)+Math.cos(a)*(2+k*7),BED_Y+.6+k*2*(i%3)/2,Math.sin(a)*(2+k*7));m.scale.setScalar(.4+k*1.1);m.material.opacity=.22*(1-k)});
  // ships
  ship.position.y=-.6+Math.sin(t*.9)*.12;ship.rotation.z=Math.sin(t*.7)*.01;watcher.position.y=-.4+Math.sin(t*1.2+1)*.15;search2.position.y=-.4+Math.sin(t*1.1)*.15;
  if(sid==='search'){search2.position.x=-40+ltS*1.6;search2.userData.light.rotation.y=Math.sin(t*1.5)*.7}
  ship.visible=!['y68','sink','search','pac','mining','tycoon','press1','press2','quote1','quote2'].includes(sid)||sid==='pac';
  if(sid==='y68'||sid==='pac')ship.visible=false;
  // flashes in the press room
  FLASH.forEach((f,i)=>{const on=['press1','press2'].includes(sid);f.visible=on;if(!on)return;const ph=(t*1.7+i*.37)%1;f.material.opacity=ph<.12?(1-ph/.12):0;f.position.set(PR.x-2.5+i*1.6,1.6+(i%2)*.3,PR.z+3.2);f.lookAt(camera.position)});
  // characters
  [tycoon,spoke,scoutC,rep1,...reps].forEach(c=>c.visible=false);
  const put=(c,x,z,st,y=0)=>{c.visible=true;c.position.set(x,y,z);billboardY(c);shadowAt(x,z);if(st)redraw(c,{...st,blink:st.blink??blinkAt(t+x)})};
  if(sid==='tycoon')put(tycoon,PR.x-.6,PR.z+.6,{expr:'smirk',armL:[1.4,.4],handL:'point',talk:speaking(t)?+(.3+.6*Math.abs(Math.sin(t*13))).toFixed(1):0});
  if(sid==='watch'){scoutC.visible=true;scoutC.position.set(30.4,2.2,-25.0);billboardY(scoutC);redraw(scoutC,{expr:'stern',armL:[2.6,2.6],armR:[2.6,2.6],blink:false})}
  if(['press1','press2','quote1','quote2'].includes(sid)){put(spoke,PR.x,PR.z-1.5,{expr:sid.startsWith('quote')?'deadpan':'stern',talk:speaking(t)?+(.3+.6*Math.abs(Math.sin(t*13))).toFixed(1):0,armL:[.4,.3],armR:[.4,.3]});
    if(sid==='press1'){[[-3.2,2.4],[-1.8,3.4],[1.8,3.4],[3.2,2.4]].forEach(([x,z],i)=>{const c=i?reps[i-1]:rep1;if(c){put(c,PR.x+x,PR.z+z,i?null:{expr:'grin',armR:[2.2,.6],handR:'camera'})}})}}
  // effect cards
  sonarCard.visible=sid==='found';if(sonarCard.visible){sonarCard.position.set(.2,2.3,19.4);billboardY(sonarCard);popCard(sonarCard,t,shS.t0);redraw(sonarCard,{k:+seg(t,shS.t0,shS.t1).toFixed(2)})}
  blueCard.visible=sid==='tycoon';if(blueCard.visible){blueCard.position.set(PR.x+1.0,1.9,PR.z-.2);billboardY(blueCard);popCard(blueCard,t,A('pura-pura'))}
  machineCard.visible=sid==='machine1'||sid==='machine2';if(machineCard.visible){machineCard.position.set(1.6,1.9,19.2);billboardY(machineCard);popCard(machineCard,t,A('bayangkan'));redraw(machineCard,{k:+seg(t,A('bayangkan'),A('dingin')).toFixed(2)})}
  glomarCard.visible=sid==='quote1'||sid==='quote2';if(glomarCard.visible){glomarCard.position.set(PR.x+.2,2.9,PR.z-.6);billboardY(glomarCard);popCard(glomarCard,t,A('kami'));redraw(glomarCard,{k:+clamp((t-A('atau'))/.4).toFixed(2)})}
  // Opa Jenderal on the deck of the ship at dusk (z≈20: on a small pier platform in front)
  const showH=HOST_SHOTS.includes(sid);host.visible=showH;hostShadow.visible=showH;
  if(showH){let hp=[.6,20],st={expr:'smirk'};
    if(sid==='h3')st={expr:'grin',armL:[1.5,.1],handL:'point',armR:[.25,.2],handR:'baton',look:-.5};
    if(sid==='problem')st={expr:'worried',armL:[2.4,2.4],handL:'mitt',armR:[.25,.2],handR:'baton'};
    if(sid==='machine1')st={expr:'grin',armR:[1.4,.5],handR:'open',armL:[.25,.2],handL:'baton'};
    if(sid==='machine2')st={expr:'smirk',armR:[1.8,.1],handR:'point',armL:[.25,.2],handL:'baton'};
    if(sid==='final1')st={expr:'smirk',armL:[1.45,.1],handL:'point',armR:[.25,.2],handR:'baton'};
    if(sid==='final2')st={expr:'deadpan',armR:[.25,.2],handR:'baton'};
    if(sid==='final3')st={expr:'wink',armR:[1.6,1.6],handR:'fist',armL:[.2,.2]};
    const cont=['machine2','final2','final3'].includes(sid);const pop=cont?1:backOut((t-shS.t0)/.3);
    host.scale.setScalar(Math.max(.05,pop));host.position.set(hp[0],1.0,hp[1]);hostShadow.position.set(hp[0]+.12,1.08,hp[1]);hostShadow.scale.set(1.1*pop,.42*pop,1);
    const talk=speaking(t)?+(.25+.75*Math.abs(Math.sin(t*15.7))).toFixed(1):0;
    redraw(host,{...st,talk,blink:blinkAt(t+1.7),bob:Math.round(Math.sin(t*3)*3),wind:+(Math.sin(t*1.7)*.8).toFixed(2)});billboardY(host)}
  pier.visible=showH||sid==='found';
  // 3D text
  pop3D(Y.y68,t,A('1968'),[-6,8,12],2.6,0,sid==='y68');
  pop3D(Y.km,t,A('lima'),[0,-26,0],3,0,sid==='depth');
  pop3D(Y.t1,t,A('glomar'),[6,18,8],4.2,0,sid==='title');pop3D(Y.t2,t,A('explorer'),[6,13,8],4.2,0,sid==='title');
  pop3D(Y.cl,t,A('clementine'),[0,-1.2,0],.9,0,sid==='clem');
  pop3D(Y.y74,t,A('1974'),[0,15,0],2.0,0,sid==='y74');
  pop3D(Y.usd,t,A('delapan'),[0,14,0],1.6,0,sid==='cost');
