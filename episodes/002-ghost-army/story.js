//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
window.OPA_KELUAR=true;   // penutup: setelah narasi selesai Opa berjalan keluar frame (bukan hilang)
window.GERAK_CC=true;   // gerak tokoh CozyClay (assets/gerak, tools/cozyclay): jalan, diam, transisi gestur, aksi — harus DI DALAM //@@SET
const NOTXT=()=>{const g=new THREE.Group();g.userData.noFit=1;return g}; /* [uji] teks dibuang demi layar bersih */
// 002 — ported from the first-generation episode.html (tools/port-legacy.py + port-wrap.py), then restyled.
CINE={light:{sun:1.6,hemi:.5,fill:.85,el:[11,22],exp:1.1},bloom:{amt:.42,th:1},grade:{split:.5,warm:.55,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.5,cool:.35},flash:"#ffe2b0",noHookFlash:true};
ENVOPT={particles:"leaves",birds:6,wind:1,clouds:false};
TOWN[0].visible=false;makeGround({kind:"meadow",size:380,cx:20,cz:-10,amp:1.0,hill:13,pads:[[-20,0,54],[70,0,46],[-6,-44,24],[0,-118,50]],flatZ:[[0,8,-110,110]],tufts:1500,rocks:50,seed:2,padColor:"#6e8a44"});
/* Forma town houses replace the template's box houses (same footprint) */
{const tints=['#ffffff','#ffe6cc','#fff1d6','#f2e6e0','#e8f0e0'];houses.forEach((h,i)=>{const b=h.children[1].geometry.parameters,st=b.height<4.2?'ceko':'ceko2',W0=st==='ceko'?5.2:7.2;
  const f=formaActor('fasad-'+st,{seed:10+i,lit:.12,tint:tints[i%5]});f.position.copy(h.position);f.rotation.y=h.rotation.y;f.scale.setScalar(Math.min(1.12,b.width/W0));scene.add(f);h.visible=false})}
TOWN.forEach(o=>{if(o.isMesh&&o.material&&o.material.color&&o.material.color.getHexString()==='3d86b8')o.material.roughness=.62});
makeMist([{c:V(20,0,-70),r:[220,60],n:18,s:[30,60],y:[1,6],op:.18},{c:V(0,0,-40),r:[320,280],n:16,s:[60,120],y:[70,110],op:.3,drift:3}],{seed:2});


/* =====================================================================
   EPISODE 002 ASSETS — Ghost Army: inflatable tanks, sound truck, recon plane,
   bulldozer, compressor, inflatable cannon & plane (all generic, no insignia)
   ===================================================================== */
const CAMP=V(70,0,0);
function rubberize(root,tint){root.traverse(o=>{if(!o.isMesh)return;const one=m=>{const c=m.clone();c.metalness=0;c.roughness=.5;if(tint&&c.color)c.color.lerp(new THREE.Color(tint),.12);return c};o.material=Array.isArray(o.material)?o.material.map(one):one(o.material)})}
// inflation: k 0 = flat sheet of rubber on the ground, 1 = fully pumped (with a little overshoot wobble)
function setInflate(root,k,t=0){k=clamp(k);const e=smoother(k),wob=k>0&&k<1?Math.sin(k*Math.PI*3)*(1-k)*.12:0;
  const sy=Math.max(.035,lerp(.035,1,e)+wob),sx=1+(1-e)*.16;root.scale.set(sx,sy,sx+(1-e)*.1)}
function olive(c='#6f7046',r=.8,m=.05){return new THREE.MeshStandardMaterial({map:oliveTex,color:c,roughness:r,metalness:m})}

// --- inflatable tank clones (share the detailed tank model) ---
function cloneTank(){const r=tankRoot.clone(true);r.traverse(o=>{if(o.userData&&o.userData.c&&o.userData.draw)o.visible=false});rubberize(r,'#7c7f4c');scene.add(r);return r}
const flatTank=cloneTank(); flatTank.position.set(CAMP.x-8.8,0,-3.2);
const rowTanks=[];for(let i=0;i<6;i++){const r=cloneTank();r.position.set(84+(i%3)*8.5,0,-6+Math.floor(i/3)*10+(i%3)*.6);r.rotation.y=(i%2?.08:-.05);rowTanks.push(r)}

// --- inflatable field gun ---
const cannon=PK.fieldGun(olive('#767a4b',.55,0));cannon.position.set(CAMP.x+1,0,3.6);cannon.rotation.y=-.4;scene.add(cannon);

// --- generic WW2 single-engine plane (recon = grey, inflatable = olive) ---
function makePlane(c1,c2){return PK.plane({body:c1,trim:c2})}
const recon=makePlane('#8b938c','#5f6660');recon.scale.setScalar(1);scene.add(recon);
const rubberPlane=makePlane('#7a7e4d','#5a5c3a');rubberize(rubberPlane,'#7c7f4c');rubberPlane.position.set(CAMP.x+7,1.7,-4.5);rubberPlane.rotation.y=2.6;scene.add(rubberPlane);

// --- sound truck with loudspeaker horns ---
const truck=new THREE.Group();const speakerMouths=[];
{const m=olive('#6c6e45'),d=new THREE.MeshStandardMaterial({color:'#2a2826',roughness:.9}),st=new THREE.MeshStandardMaterial({color:'#3b3834',roughness:.6,metalness:.12}),glass=new THREE.MeshStandardMaterial({color:'#2c3548',roughness:.3,metalness:.2});
  addTo(truck,new THREE.BoxGeometry(6.4,.25,1.5),st,0,.78,0);
  addTo(truck,grime(prof([[1.55,.9],[2.9,.9],[3.05,1.55],[2.95,1.75],[1.55,1.85]],1.7,.05)),new THREE.MeshStandardMaterial({map:oliveTex,vertexColors:true,color:'#6c6e45',roughness:.8}));
  addTo(truck,new THREE.BoxGeometry(.06,.6,1.1),st,3.08,1.25,0);for(let i=0;i<6;i++)addTo(truck,new THREE.BoxGeometry(.05,.55,.04),d,3.1,1.25,-.45+i*.18);
  addTo(truck,grime(prof([[.2,.9],[1.6,.9],[1.6,1.9],[1.35,2.65],[.2,2.65]],2.1,.06)),new THREE.MeshStandardMaterial({map:oliveTex,vertexColors:true,color:'#6c6e45',roughness:.8}));
  addTo(truck,new THREE.BoxGeometry(.05,.55,1.7),glass,1.47,2.25,0).rotation.z=-.5;
  [-1,1].forEach(k=>{addTo(truck,new THREE.BoxGeometry(.75,.5,.05),glass,.85,2.15,k*1.06);
    const fd=addTo(truck,new THREE.CylinderGeometry(.62,.62,.42,16,1,true,-Math.PI/2,Math.PI).rotateX(Math.PI/2),m,2.35,.9,k*.95);fd.material=m.clone();fd.material.side=THREE.DoubleSide;
    const hl=addTo(truck,new THREE.CylinderGeometry(.13,.13,.12,12).rotateZ(Math.PI/2),glass,3.05,1.62,k*.6)});
  // cargo bed
  addTo(truck,new THREE.BoxGeometry(3.6,.12,2.2),st,-1.4,1.05,0);
  [-1,1].forEach(k=>{for(let i=0;i<3;i++)addTo(truck,new THREE.BoxGeometry(3.6,.12,.06),m,-1.4,1.25+i*.2,k*1.08)});
  addTo(truck,new THREE.BoxGeometry(.06,.6,2.2),m,-3.2,1.4,0);
  // amplifier racks + speaker mast
  addTo(truck,new THREE.BoxGeometry(1.0,.8,1.2),new THREE.MeshStandardMaterial({color:'#4a4a3a',roughness:.7}),-.6,1.5,0);
  for(let i=0;i<4;i++)addTo(truck,new THREE.CylinderGeometry(.07,.07,.04,10).rotateZ(Math.PI/2),new THREE.MeshStandardMaterial({color:'#d8c48a'}),-.08,1.35+(i%2)*.25,-.3+Math.floor(i/2)*.6);
  addTo(truck,new THREE.CylinderGeometry(.08,.08,1.8,8),st,-2.1,2.0,0);
  [[0,1],[Math.PI,1],[Math.PI/2,.85]].forEach(([a,s])=>{const hg=new THREE.Group();hg.position.set(-2.1,2.95,0);hg.rotation.y=a;truck.add(hg);
    const horn=mesh(new THREE.CylinderGeometry(.62*s,.16*s,1.4*s,20,1,true).rotateZ(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#5e6040',roughness:.6,metalness:.2,side:THREE.DoubleSide}));horn.position.x=.75*s;hg.add(horn);
    const dk=mesh(new THREE.CircleGeometry(.58*s,20).rotateY(Math.PI/2),new THREE.MeshBasicMaterial({color:'#141414'}),false,false);dk.position.x=1.38*s;dk.rotation.y=Math.PI;hg.add(dk);
    speakerMouths.push(hg)});
  [[2.35],[-1.0],[-2.1]].forEach(([x])=>[-1,1].forEach(k=>{const w=PK.wheel(.5,.32);w.position.set(x,.5,k*.92);truck.add(w)}));
  // bumper + winch, headlight guards, mirrors, running boards, fuel tank, spare wheel, jerrycans, tail lights, exhaust, tarp bows
  addTo(truck,new THREE.BoxGeometry(.18,.2,2.1),st,3.2,.72,0);addTo(truck,new THREE.CylinderGeometry(.14,.14,.7,14).rotateX(Math.PI/2),st,3.35,.92,0);
  [-1,1].forEach(k=>{addTo(truck,new THREE.TorusGeometry(.15,.015,5,12).rotateY(Math.PI/2),st,3.12,1.62,k*.6);
    truck.add(mesh(PK.rodGeo(V(1.55,2.15,k*1.08),V(1.65,2.35,k*1.35),.015),st));addTo(truck,new THREE.BoxGeometry(.04,.22,.16),glass,1.66,2.42,k*1.38);
    addTo(truck,new THREE.BoxGeometry(1.2,.05,.32),st,1.0,.62,k*1.0);addTo(truck,new THREE.BoxGeometry(.12,.12,.06),new THREE.MeshStandardMaterial({color:'#b3262c',roughness:.4}),-3.18,1.0,k*.85)});
  addTo(truck,new THREE.CylinderGeometry(.22,.22,.7,16).rotateZ(Math.PI/2),m,.6,.62,-1.0);
  {const sp=PK.wheel(.5,.32);sp.position.set(1.15,1.6,.0);sp.rotation.y=Math.PI/2;sp.scale.setScalar(.92);truck.add(sp)}
  [0,1,2].forEach(i=>{addTo(truck,new THREE.BoxGeometry(.35,.48,.16),m,-2.6+i*.4,1.6,1.16);addTo(truck,new THREE.BoxGeometry(.04,.4,.17),st,-2.6+i*.4,1.6,1.16).rotation.x=.6});
  addTo(truck,new THREE.CylinderGeometry(.04,.04,1.4,8),st,.15,1.6,-.95);
  [-2.9,-1.4,-.2].forEach(x=>{const b=new THREE.TorusGeometry(1.08,.03,5,20,Math.PI);b.rotateY(Math.PI/2);addTo(truck,b,st,x,1.3,0)});
  truck.position.set(CAMP.x-24,0,0);truck.rotation.y=0;scene.add(truck)}
// sound rings
const rings=[];for(let i=0;i<9;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(1,.06,6,40),new THREE.MeshBasicMaterial({color:'#fff6d6',transparent:true,opacity:0,depthWrite:false}));r.layers.set(L_FX);scene.add(r);rings.push(r)}

// --- bulldozer + fake track marks ---
const dozer=PK.dozer();scene.add(dozer);
const trackMarks=[-1.05,-.85,.85,1.05].map(z=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1,.34).rotateX(-Math.PI/2).translate(.5,0,0),new THREE.MeshBasicMaterial({color:'#5a4a35',transparent:true,opacity:.55,depthWrite:false}));m.userData.z=z;m.layers.set(L_FX);scene.add(m);return m});
const DOZ={x0:CAMP.x+10,x1:CAMP.x+28,z:9.5};

// --- air compressor + hose to the flat tank ---
const compressor=PK.compressor();compressor.position.set(CAMP.x-11,0,.6);scene.add(compressor);
const hose=mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(CAMP.x-10.5,.55,.6),V(CAMP.x-9.6,.05,.4),V(CAMP.x-8.4,.05,-.6),V(CAMP.x-7.4,.25,-1.6)]),30,.06,8),new THREE.MeshStandardMaterial({color:'#1e1c1b',roughness:.9}));scene.add(hose);

// --- gold medal (generic design) ---
const medal=new THREE.Group();
{const gold=new THREE.MeshStandardMaterial({color:'#e3bf55',roughness:.28,metalness:.85});
  addTo(medal,new THREE.CylinderGeometry(.62,.62,.09,40).rotateX(Math.PI/2),gold);
  addTo(medal,new THREE.TorusGeometry(.6,.05,8,40),gold);
  const st=new THREE.Shape();for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,r=i%2?.17:.4;i?st.lineTo(Math.cos(a)*r,Math.sin(a)*r):st.moveTo(Math.cos(a)*r,Math.sin(a)*r)}st.closePath();
  const sg=new THREE.ExtrudeGeometry(st,{depth:.04,bevelEnabled:true,bevelThickness:.02,bevelSize:.02,bevelSegments:1});[.05,-.09].forEach(z=>addTo(medal,sg,gold,0,0,z));
  medal.visible=false;scene.add(medal)}

// --- 2D effect cards ---
const easel=new THREE.Group(),reel=new THREE.Group(),theater=new THREE.Group();
const photo=cardMesh(460,460,2.0,(g,s)=>{const I='#1b1519';g.save();g.translate(230,230);g.rotate(-.05);g.translate(-230,-230);
  g.fillStyle='#f4f1ea';g.fillRect(20,20,420,420);g.lineWidth=7;g.strokeStyle=I;g.strokeRect(20,20,420,420);
  g.fillStyle='#7d8a6a';g.fillRect(44,44,372,330);g.fillStyle='#6d7a5c';for(let i=0;i<9;i++)g.fillRect(44,44+i*37,372,14);
  const T=[[110,110,1],[250,100,1],[150,230,0],[300,220,0],[200,320,0]];
  T.forEach(([x,y,trk])=>{if(trk){g.fillStyle='rgba(60,50,35,.55)';g.fillRect(x-80,y-14,60,7);g.fillRect(x-80,y+7,60,7)}g.fillStyle='#3e4030';g.fillRect(x-22,y-16,44,32);g.fillStyle='#2a2b20';g.beginPath();g.arc(x,y,9,0,7);g.fill();g.fillRect(x,y-2,26,4)});
  g.fillStyle='#1b1519';g.font='700 20px Poppins, Arial';g.fillText('FOTO UDARA',50,412);
  const k=s.k||0;if(k>0){g.lineWidth=9;g.strokeStyle='#e23b2e';[[150,230],[300,220],[200,320]].forEach(([x,y],i)=>{const kk=clamp(k*3-i);if(kk>0){g.beginPath();g.arc(x,y,40,-1.4,-1.4+kk*6.3);g.stroke()}});
    if(k>.9){g.fillStyle='#e23b2e';g.font='900 40px Poppins, Arial';g.fillText('?!',380,120)}}g.restore()});
const folder=cardMesh(500,420,1.7,(g,s)=>{const I='#1b1519',o=s.open||0;
  g.beginPath();g.moveTo(30,80);g.lineTo(180,80);g.lineTo(210,50);g.lineTo(470,50);g.lineTo(470,390);g.lineTo(30,390);g.closePath();g.fillStyle='#d8b878';g.fill();g.lineWidth=8;g.strokeStyle=I;g.stroke();
  if(o>0){g.fillStyle='#f6efdc';g.fillRect(60,90-o*40,380,280);g.lineWidth=5;g.strokeRect(60,90-o*40,380,280);g.fillStyle='rgba(27,21,25,.45)';for(let i=0;i<8;i++)g.fillRect(90,130-o*40+i*28,300-(i%3)*50,8)}
  g.save();g.translate(250,250+o*90);g.rotate(o*.25);g.beginPath();g.rect(-220,-120,440,240);g.fillStyle='#e2c487';g.fill();g.lineWidth=8;g.strokeStyle=I;g.stroke();
  g.rotate(-.12);g.lineWidth=10;g.strokeStyle='#c4302b';g.strokeRect(-150,-46,300,92);g.fillStyle='#c4302b';g.font='900 64px Poppins, Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('RAHASIA',0,4);g.restore()});
[easel,reel,theater,photo,folder].forEach(c=>{c.visible=false;scene.add(c)});
/* ---- the old paper cards become physical props (their canvases are reused as textures on real objects) ---- */
const paperMat=card=>new THREE.MeshStandardMaterial({map:card.userData.tex,transparent:true,alphaTest:.05,roughness:.85,side:THREE.DoubleSide});
// easel: wooden A-frame with the canvas being painted
const EASEL=new THREE.Group();{const w=new THREE.MeshStandardMaterial({map:rep(TX.wood,.4,1),color:'#8a6038',roughness:.8});
  [[-.42,.2],[.42,.2]].forEach(([x,z])=>EASEL.add(mesh(PK.rodGeo(V(x,0,z),V(x*.25,1.95,-.02),.03,6),w)));EASEL.add(mesh(PK.rodGeo(V(0,0,-.55),V(0,1.85,-.06),.03,6),w));
  EASEL.add(mesh(new THREE.BoxGeometry(1.0,.05,.12).translate(0,.95,-.06),w));
  const pc=document.createElement('canvas');pc.width=300;pc.height=230;const pt=new THREE.CanvasTexture(pc);pt.colorSpace=THREE.SRGBColorSpace;
  EASEL.userData.paint=k=>{const g=pc.getContext('2d');g.fillStyle='#f6efdc';g.fillRect(0,0,300,230);g.fillStyle='#9cc7e8';g.fillRect(4,4,292,120);g.fillStyle='#86b35c';g.fillRect(4,124,292,102);
    g.save();g.beginPath();g.rect(4,4,292*k,222);g.clip();g.fillStyle='#6f7046';g.beginPath();g.roundRect(50,120,200,50,12);g.fill();g.beginPath();g.roundRect(100,90,100,40,14);g.fill();g.fillRect(190,102,90,10);g.fillStyle='#2b2a28';g.beginPath();g.roundRect(40,160,220,28,14);g.fill();g.restore();pt.needsUpdate=true};
  const cv=mesh(new THREE.BoxGeometry(.98,.76,.03),[0,1,2,3].map(()=>new THREE.MeshStandardMaterial({color:'#e8e0cc'})).concat([new THREE.MeshStandardMaterial({map:pt,roughness:.9}),new THREE.MeshStandardMaterial({color:'#d8d0bc'})]));
  cv.position.set(0,1.36,-.04);cv.rotation.x=-.12;EASEL.add(cv);EASEL.visible=false;scene.add(EASEL)}
// reel recorder: the real 3D tape machine on a crate
const REEL=PK.reelRecorder();REEL.scale.setScalar(.7);REEL.visible=false;scene.add(REEL);const REELB=barang('peti',{seed:21});REELB.visible=false;
// theatre: a mini stage maquette (proscenium, velvet curtains, footlights, a rubber tank on stage, audience of helmets)
const STAGE=new THREE.Group();{STAGE.add(PK.desk());const gold=new THREE.MeshStandardMaterial({color:'#e3bf55',roughness:.35,metalness:.15}),vel=new THREE.MeshStandardMaterial({color:'#9a1f28',roughness:.8,side:THREE.DoubleSide}),blk=new THREE.MeshStandardMaterial({color:'#2a1d2a',roughness:.9});
  STAGE.add(mesh(new THREE.BoxGeometry(.9,.08,.5).translate(0,.86,-.05),M(rep(TX.wood,1,.5),'#8a6038')));STAGE.add(mesh(new THREE.BoxGeometry(.9,.55,.02).translate(0,1.16,-.3),blk));
  STAGE.add(mesh(new THREE.BoxGeometry(.98,.08,.06).translate(0,1.46,.2),gold));[-1,1].forEach(k=>{STAGE.add(mesh(new THREE.BoxGeometry(.06,.6,.06).translate(k*.46,1.16,.2),gold));
    const cg=new THREE.PlaneGeometry(.22,.56,14,1),cp=cg.attributes.position;for(let i=0;i<cp.count;i++)cp.setZ(i,Math.sin(cp.getX(i)*60)*.012);cg.computeVertexNormals();const c=mesh(cg,vel);c.position.set(k*.34,1.17,.16);c.rotation.y=k*.15;STAGE.add(c)});
  const tk=tankRoot.clone(true);tk.traverse(o=>{if(o.userData&&o.userData.c&&o.userData.draw)o.visible=false});rubberize(tk,'#7c7f4c');tk.scale.setScalar(.065);tk.position.set(-.18,.9,-.08);tk.visible=true;STAGE.add(tk);STAGE.userData.tk=tk;
  const fl=[];for(let i=0;i<7;i++)fl.push(mesh(new THREE.SphereGeometry(.012,8,6).translate(-.36+i*.12,.92,.17),new THREE.MeshStandardMaterial({color:'#fff2c8',emissive:'#ffd27a',emissiveIntensity:1.5})));fl.forEach(m=>STAGE.add(m));
  const L=new THREE.PointLight('#ffe2b0',3,1.6,1.2);L.position.set(0,1.35,.3);STAGE.add(L);
  const hm=new THREE.MeshStandardMaterial({color:'#727a6c',roughness:.7}),sk=new THREE.MeshStandardMaterial({color:'#f2ece1',roughness:.6});for(let i=0;i<7;i++){const x=-.36+i*.12,z=.33+(i%2)*.05;STAGE.add(mesh(new THREE.SphereGeometry(.035,10,8).translate(x,.86,z),sk));STAGE.add(mesh(new THREE.SphereGeometry(.04,10,6,0,Math.PI*2,0,Math.PI/2).translate(x,.875,z),hm))}
  STAGE.visible=false;scene.add(STAGE)}
// aerial photo: a glossy print lying on a field table, red circles drawn on it
const PHOTO=new THREE.Group();{const d=PK.desk();PHOTO.add(d);const pm=mesh(new THREE.PlaneGeometry(.5,.5).rotateX(-Math.PI/2),paperMat(photo));pm.position.set(0,.83,0);pm.rotation.y=.08;PHOTO.add(pm);PHOTO.visible=false;scene.add(PHOTO)}
// classified folder on the desk (opens; the RAHASIA stamp is printed on it)
const FOLD=new THREE.Group();{const d=PK.desk();FOLD.add(d);const fm=mesh(new THREE.PlaneGeometry(.5,.42).rotateX(-Math.PI/2),paperMat(folder));fm.position.set(0,.83,0);fm.rotation.y=Math.PI+.1;FOLD.add(fm);FOLD.visible=false;scene.add(FOLD)}


// --- GI cards: shared textures so a whole squad costs one canvas ---
const giCard=char3D('gi',1.8),liftCard=char3D('gi',1.8),artistCard=char3D('artist',1.8),techCard=char3D('tech',1.8),scoutCard=char3D('scout',1.85);
const squad=twins(giCard,9),lifters=twins(liftCard,4);
// ---- rasio 1.100 : 40.000 (ops/divisi/n40k): 11 orang asli di depan (1 figur = 100 orang) vs 400 figur "dua divisi" yang mengisi padang ----
const armySrc=char3D('gi',1.8);redraw(armySrc,{expr:'stern',armL:[.15,.1],armR:[.15,.1]});armySrc.visible=false;const realSrc=char3D('gi',1.8);redraw(realSrc,{expr:'smirk',armL:[.15,.1],armR:[1.6,1.2],handR:'point'});realSrc.visible=false;const realSq=twins(realSrc,11);const ARMY=crowd3D(armySrc,400);ARMY.forEach(m=>m.visible=false);
[artistCard,techCard,scoutCard].forEach(c=>scene.add(c));
// binocular POV overlay
const binoc=document.createElement('canvas');binoc.className='ov';binoc.style.cssText='position:absolute;inset:0;width:100%;height:100%;opacity:0;pointer-events:none';frame.insertBefore(binoc,document.getElementById('cap'));
function drawBinoc(){const w=binoc.width=frame.clientWidth,h=binoc.height=frame.clientHeight,g=binoc.getContext('2d');g.fillStyle='#050505';g.fillRect(0,0,w,h);g.globalCompositeOperation='destination-out';
  const r=w*.36;[[w*.31,h*.42],[w*.69,h*.42]].forEach(([x,y])=>{const gr=g.createRadialGradient(x,y,r*.82,x,y,r);gr.addColorStop(0,'#000');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill()});g.globalCompositeOperation='source-over'}
drawBinoc();addEventListener('resize',drawBinoc);


/* dust (no ink) */
const DUST=80;const dust=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.2,1),new THREE.MeshStandardMaterial({color:'#c1a785',roughness:1}),DUST);
dust.frustumCulled=false;dust.layers.set(L_FX);scene.add(dust);const dSeed=[...Array(DUST)].map(()=>[R(),R(),R(),R()]);

Object.assign(Y,{y44:makeYear('1944'),n11:NOTXT(),title:makeYear('GHOST ARMY'),km:NOTXT(),n40:NOTXT(),y96:NOTXT(),y22:NOTXT()});
//@@STORY
MUSIC_MODE='march';PRESET_B='golden';

const PROPER=new Set(['amerika','ghost','army','medali','emas','kongres']);
const FIX={};
const t_hookEnd=A('tahun',1);
// RULES: the first 3–5 s must hit hard; no single shot longer than ~3.2 s.
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "Tank ini kelihatannya" → 'tank' = tankRoot | cerita | whoosh | P([4.2,.35,3.0],[3.4,.3,2.4],sp) fov46 | tankRoot | 0.00s
// h2 | "seberat puluhan ton..." → 'puluhan' = tankRoot | cerita | thud,clang | P([1.4,.5,4.6],[1.2,.6,4.2],sp) fov40 | tankRoot | 1.52s
// h3 | "tapi empat orang bisa" → 'empat' = tankRoot,lifters | cerita | pop | P([10.2,1.6,6.0],[9.4,1.6,5.4],sp) fov46 | tankRoot,lifters | 3.68s
// h3b | "mengangkatnya." → Opa | opa | - | P([9.0,1.3,8.4],[8.6,1.3,7.8],sp) fov44 | Opa | -
// y1944 | "Tahun 1944." → '1944' = Y.y44 | cerita | - | P([-24,12,22],[-17,10,19],sp) fov46 | Y.y44 | 6.16s
// unit | "Amerika membentuk unit rahasia." → 'unit' = BX([C-17,0,0],[C-13,2.4… | cerita | - | P([C-14,1.6,9],[C-11,1.5,8.2],sp) fov40 | BX([C-17,0,0],[C-13,2.4… | 9.52s
// n1100 | "Seribu seratus orang," → 'seribu' = squad | glide | - | P([C-15.5,2.4,10.5],[C-15.3,2.6,10.1],sp) fov44 | squad | 10.72s
// artist | "isinya pelukis," → 'pelukis' = artistCard | glide | pop | P([C-4.6,1.6,12.8],[C-4.2,1.55,12.3],g) fov36 | artistCard | 12.64s
// easel | "desainer," → 'desainer' = EASEL | cerita | pop | V(C-4.6,1.9,11.2) fov34 | EASEL | 13.48s
// tech | "dan ahli suara." → 'suara' = REEL | glide | pop,whoosh | P([C-1.2,1.6,13.4],[C-1.4,1.6,12.9],g) fov36 | REEL | 14.64s
// title | "Julukannya: Ghost Army." → 'ghost' = Y.title | glide | timpani | P([C-16,3.0,11],[C-16.4,3.6,12],sp) fov44 | Y.title | 16.40s
// karet | "Senjata mereka? Karet." → 'karet' = flatTank | cerita | thud | P([C-6.0,.5,1.8],[C-6.4,.42,1.3],sp) fov42 | flatTank | 18.56s
// tankK | "Tank karet," → 'tank' = flatTank | glide | pop | V(C-11,3.6,4.8) fov44 | flatTank | 19.28s
// meriamK | "meriam karet," → 'meriam' = cannon | cerita | pop | P([C+5.2,1.2,8.6],[C+4.6,1.1,8.0],g) fov40 | cannon | 20.08s
// pesawatK | "sampai pesawat karet." → 'pesawat' = rubberPlane | glide | pop | P([C+12,2.0,3.5],[C+11.2,2.2,2.8],g) fov42 | rubberPlane | 21.44s
// pompa | "Tinggal dipompa... jadi." → 'dipompa' = compressor | cerita | - | P([C-13.6,1.4,6.4],[C-13.2,1.6,5.8],sp) fov42 | compressor | 22.72s
// truck | "Lalu truk pengeras suara." → 'truk' = truck | glide | whoosh | P([C-16.6,.7,6.3],[C-17.2,.8,5.5],sp) fov42 | truck | 24.80s
// blast | "Suara tank dan pasukan diputar," → 'diputar' = truck | cerita | thud | P([C-21.6,3.3,3.9],[C-21.9,3.2,3.4],sp) fov38 | truck | 27.36s
// km24 | "terdengar sampai dua puluh empat kilometer ja…" → 'kilometer' = truck | cerita | timpani | P([C-40,9,24],[C-44,14,30],sp) fov46 | truck | 29.68s
// scout | "Untungnya, dari jauh" → 'jauh' = scoutCard | cerita | whoosh | P([C+50,1.8,-3.0],[C+49.6,1.8,-3.4],g) fov36 | scoutCard | 32.08s
// pov | "semuanya terlihat asli." → 'asli' = rowTanks | cerita | - | V(C+47,1.9,-6.4) | rowTanks | 33.60s
// plane | "Sialnya... dari foto udara," → 'udara' = recon | cerita | whoosh | V(C+12,1.0,12) fov48 | recon | 35.76s
// photo | "tank karet nggak punya jejak rantai." → 'jejak' = PHOTO | cerita | pop | P([C+13.2,1.75,7.7],[C+13.1,1.65,7.5],sp) fov36 | PHOTO | 37.36s
// dozer1 | "Solusinya? Buldoser" → 'buldoser' = dozer | glide | thud | P([C+17,1.0,15.5],[C+18.5,1.1,15.0],sp) fov40 | dozer | 39.36s
// dozer2 | "lewat, bikin jejak palsu." → 'palsu' = dozer | cerita | - | P([C+8,6.5,16],[C+11,7.0,16.5],sp) fov42 | dozer | 40.96s
// theater1 | "Bayangkan panggung teater..." → Opa | opa | pop | P([5.4,1.9,9.4],[5.0,1.8,8.8],sp) fov40 | Opa | -
// theater2 | "tapi penontonnya pasukan musuh." → Opa | opa · glide | - | P([2.15,1.42,4.15],[2.0,1.36,3.9],sp) fov34 | Opa | -
// ops | "Dalam salah satu operasinya, seribu seratus o…" → 'operasinya' = rowTanks | cerita | - | P([C+6,2.0,22],[C+10,2.6,21],sp) fov42 | rowTanks | 46.28s
// divisi | "menyamar jadi dua divisi." → 'divisi' = rowTanks | glide | whoosh | P([C+4,8,24],[C+8,18,28],sp) fov46 | rowTanks | 49.36s
// n40k | "Sekitar empat puluh ribu tentara." → 'ribu' = rowTanks | cerita | whoosh | P([C+10,4,22],[C+10.5,4.4,21.4],sp) fov46 | rowTanks | 51.28s
// secret1 | "Ironisnya, kisah ini dirahasiakan" → Opa | opa | - | P([3.2,1.8,-10.8],[3.0,1.75,-10.3],sp) fov38 | Opa | -
// secret2 | "lebih dari lima puluh tahun..." → 'lima' = FOLD | glide | - | P([4.25,1.75,-8.45],[4.15,1.65,-8.2],sp) fov36 | FOLD | 55.28s
// open | "baru dibuka" → 'dibuka' = FOLD | glide | pop | V(4.1,1.6,-7.95) fov34 | FOLD | 56.64s
// y1996 | "tahun 1996." → '1996' = FOLD | cerita | - | P([3.8,1.4,-11.4],[3.4,1.5,-10.6],sp) fov42 | FOLD | 57.52s
// y2022 | "Tahun 2022," → '2022' = medal | cerita | - | P([5.6,1.2,10],[5.2,1.3,9.4],sp) fov44 | medal | 60.08s
// medal | "mereka akhirnya dapat Medali Emas Kongres." → Opa | opa · glide | clang,whoosh | P([3.8,1.9,7.4],[3.4,1.9,6.8],sp) fov40 | Opa | -
// final1 | "Karena kadang, senjata paling ampuh..." → Opa | opa | - | P([7.4,1.8,9.0],[6.8,1.75,8.2],sp) fov40 | Opa | -
// final2 | "cuma butuh pompa" → Opa | opa · glide | - | P([5.0,1.75,6.8],[4.7,1.7,6.3],sp) fov36 | Opa | -
// final3 | "dan imajinasi." → Opa | opa | - | P([5.6,1.9,8.4],[7.8,2.4,11.2],sp) fov40 | Opa | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[
  [0,'h1'],[A('seberat'),'h2'],[A('tapi',1),'h3'],[A('mengangkatnya'),'h3b'],
  [A('tahun',1),'y1944'],[A('amerika'),'unit'],[A('seribu',1),'n1100'],[A('isinya'),'artist'],[A('desainer'),'easel'],[A('dan',1),'tech'],[A('julukannya'),'title'],
  [A('senjata'),'karet'],[A('tank',2),'tankK'],[A('meriam'),'meriamK'],[A('sampai',1),'pesawatK'],[A('tinggal'),'pompa'],
  [A('lalu'),'truck'],[A('suara',3),'blast'],[A('terdengar'),'km24'],
  [A('untungnya'),'scout'],[A('semuanya'),'pov'],[A('sialnya'),'plane'],[A('tank',4),'photo'],
  [A('solusinya'),'dozer1'],[A('lewat'),'dozer2'],[A('bayangkan'),'theater1'],[A('tapi',2),'theater2'],
  [A('dalam'),'ops'],[A('menyamar'),'divisi'],[A('sekitar'),'n40k'],
  [A('ironisnya'),'secret1'],[A('lebih'),'secret2'],[A('baru'),'open'],[A('tahun',3),'y1996'],
  [A('tahun',4),'y2022'],[A('mereka',2),'medal'],
  [A('karena'),'final1'],[A('cuma'),'final2'],[A('dan',3),'final3'],[END+5,'end']];
const GOLDEN=['secret1','secret2','open','y1996'];
const HOST_SHOTS=['h3b','theater1','theater2','secret1','medal','final1','final2','final3'];
const GLIDE={n1100:0.8,artist:0.8,tech:0.8,title:0.8,tankK:0.8,pesawatK:0.8,truck:0.8,dozer1:0.8,theater2:0.8,divisi:0.8,secret2:0.8,open:0.8,medal:0.8,final2:0.8};
CAP_HIDE.push([A('1944'),A('1944',1,true)],[A('ghost'),A('army',1,true)]);
const K={lift0:A('empat'),lift1:A('mengangkatnya')+.2,inflate0:A('tinggal'),inflate1:A('jadi',1)+.15,
  plane0:A('sialnya')-.1,plane1:A('tank',4),deflate:A('imajinasi')-.1,
  y44:A('1944'),n11:A('seribu',1),n40:A('empat',3),y96:A('1996'),y22:A('2022'),dz0:A('buldoser'),dz1:A('palsu')+.4};
const IMPACTS=[[.05,.06],[A('seberat'),.1],[A('ton'),.12],[K.lift1-.1,.05],[t_hookEnd,.04],[K.y44+.2,.05],[A('army')+.1,.08],[A('karet',1),.05],[K.inflate1,.07],
  [A('terdengar')+.1,.05],[A('sialnya'),.04],[A('tank',4)+.2,.05],[A('buldoser'),.06],[A('menyamar'),.05],[K.n40+.2,.07],[K.y96+.2,.05],[K.y22+.2,.05],[K.deflate+.6,.06]];
function simTime(t){return t}

// hero tank (village) — looks real in the hook, gets lifted by four men; deflates at the very end
function heroState(t){let y=0,xr=-2.8,inflate=1,spin=0;
  if(t<A('seberat')){xr=lerp(-9,-4.2,smoother(seg(t,0,A('seberat'))));spin=xr+9}
  else if(t<K.lift0){xr=lerp(-4.2,-2.8,smoother(seg(t,A('seberat'),A('tapi',1))));spin=xr+9}
  else{xr=-2.8;spin=6.2;const k=smoother(seg(t,K.lift0,K.lift1));y=k*1.62+(k>=1?Math.sin(t*4)*.04:0)}
  if(t>=t_hookEnd){y=0;xr=-2.8;spin=6.2}
  if(t>=K.deflate)inflate=1-seg(t,K.deflate,K.deflate+1.4);
  return{xr,y,inflate,spin}}
const choreo=t=>({xr:-2.8,y:0,stuck:0,spin:0,hx:0,hy:0,hroll:0,pitch:0});

function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),g=smoother(clamp(lt/1.0)),sp=smoother(p);
  let r={fov:38,roll:0,dof:0,focus:null,preset:0,creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const P=(a,b,k)=>V(lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k));
  const hs=heroState(t),hx=hs.xr+2.8,C=CAMP.x;
  switch(s.id){
    case 'h1': r.pos=P([4.2,.35,3.0],[3.4,.3,2.4],sp);r.look=V(hx-1,1.3,0);r.fov=46;r.creep=.004;break;
    case 'h2': r.pos=P([1.4,.5,4.6],[1.2,.6,4.2],sp);r.look=V(hx+.6,1.0,0);r.fov=40;r.roll=-5;break;
    case 'h3': r.pos=P([10.2,1.6,6.0],[9.4,1.6,5.4],sp);r.look=V(0,1.9,0);r.fov=46;r.creep=.002;break;
    case 'h3b': r.pos=P([9.0,1.3,8.4],[8.6,1.3,7.8],sp);r.look=V(4.4,1.9,3.0);r.fov=44;r.dof=.5;r.focus=V(5.6,1.4,4.6);break;
    case 'y1944': r.pos=P([-24,12,22],[-17,10,19],sp);r.look=P([-6,1.6,-3],[-3,2.2,-4],sp);r.fov=46;r.creep=0;break;
    case 'unit': r.pos=P([C-14,1.6,9],[C-11,1.5,8.2],sp);r.look=V(C-15,1.3,1.5);r.fov=40;break;
    case 'n1100': r.pos=P([C-15.5,2.4,10.5],[C-15.3,2.6,10.1],sp);r.look=V(C-15,2.6,1.5);r.fov=44;break;
    case 'artist': r.pos=P([C-4.6,1.6,12.8],[C-4.2,1.55,12.3],g);r.look=V(C-5.6,1.4,9);r.fov=36;r.dof=.8;r.focus=V(C-6.2,1.4,9);break;
    case 'easel': r.pos=V(C-4.6,1.9,11.2);r.look=V(C-4.6,1.75,9);r.fov=34;r.dof=.8;r.focus=V(C-4.6,1.7,9);r.creep=.006;break;
    case 'tech': r.pos=P([C-1.2,1.6,13.4],[C-1.4,1.6,12.9],g);r.look=V(C-2.2,1.5,10.2);r.fov=36;r.dof=.8;r.focus=V(C-2.3,1.4,10);break;
    case 'title': r.pos=P([C-16,3.0,11],[C-16.4,3.6,12],sp);r.look=V(C-13,4.6,3);r.fov=44;r.preset=.35;break;
    case 'karet': r.pos=P([C-6.0,.5,1.8],[C-6.4,.42,1.3],sp);r.look=V(C-7.6,.1,-3.2);r.fov=42;r.dof=.6;r.focus=V(C-7.4,.1,-3.2);break;
    case 'tankK': r.pos=V(C-11,3.6,4.8);r.look=V(C-7.4,0,-3.2);r.fov=44;r.roll=4;break;
    case 'meriamK': r.pos=P([C+5.2,1.2,8.6],[C+4.6,1.1,8.0],g);r.look=V(C+1.4,.7,3.6);r.fov=40;r.roll=-3;break;
    case 'pesawatK': r.pos=P([C+12,2.0,3.5],[C+11.2,2.2,2.8],g);r.look=V(C+7,1.2,-4.5);r.fov=42;break;
    case 'pompa': r.pos=P([C-13.6,1.4,6.4],[C-13.2,1.6,5.8],sp);r.look=V(C-8.6,.9,-2.2);r.fov=42;r.creep=.003;break;
    case 'truck': r.pos=P([C-16.6,.7,6.3],[C-17.2,.8,5.5],sp);r.look=V(C-24.4,1.8,-.3);r.fov=42;break;
    case 'blast': r.pos=P([C-21.6,3.3,3.9],[C-21.9,3.2,3.4],sp);r.look=V(C-24.8,3.0,-.5);r.fov=38;r.roll=5;r.creep=.004;break;
    case 'km24': r.pos=P([C-40,9,24],[C-44,14,30],sp);r.look=V(C-24,2,0);r.fov=46;r.creep=0;break;
    case 'scout': r.pos=P([C+50,1.8,-3.0],[C+49.6,1.8,-3.4],g);r.look=V(C+47.2,1.6,-6.2);r.fov=36;r.dof=.8;r.focus=V(C+47,1.7,-6.4);break;
    case 'pov': r.pos=V(C+47,1.9,-6.4);r.look=V(C+20,1.3,-1);r.fov=lerp(26,22,sp);r.creep=0;break;
    case 'plane': {const pf=seg(t,K.plane0,K.plane1+.4);r.pos=V(C+12,1.0,12);r.look=V(lerp(C-30,C+60,pf),lerp(26,30,pf),lerp(-40,46,pf));}r.fov=48;r.creep=0;break;
    case 'photo': r.pos=P([C+13.2,1.75,7.7],[C+13.1,1.65,7.5],sp);r.look=V(C+13,.83,6.6);r.fov=36;r.focus=V(C+13,.83,6.6);r.fstop=1.8;break;
    case 'dozer1': {const dx=lerp(DOZ.x0,DOZ.x1,seg(t,K.dz0-.6,K.dz1));r.pos=P([C+17,1.0,15.5],[C+18.5,1.1,15.0],sp);r.look=V(dx,1.1,DOZ.z);}r.fov=40;break;
    case 'dozer2': r.pos=P([C+8,6.5,16],[C+11,7.0,16.5],sp);r.look=V(lerp(DOZ.x0,DOZ.x1,seg(t,K.dz0-.6,K.dz1))-4,0,DOZ.z);r.fov=42;r.roll=-3;break;
    case 'theater1': r.pos=P([5.4,1.9,9.4],[5.0,1.8,8.8],sp);r.look=V(2.2,1.3,3.4);r.fov=40;r.focus=V(3.0,1.2,3.8);break;
    case 'theater2': r.pos=P([2.15,1.42,4.15],[2.0,1.36,3.9],sp);r.look=V(1.4,1.1,2.6);r.fov=34;r.focus=V(1.4,1.1,2.6);r.fstop=1.6;break;
    case 'ops': r.pos=P([C+6,2.0,22],[C+10,2.6,21],sp);r.look=V(C+21,1.2,0);r.fov=42;break;
    case 'divisi': r.pos=P([C+4,8,24],[C+8,18,28],sp);r.look=V(C+21,0,0);r.fov=46;r.creep=0;break;
    case 'n40k': {const k=smoother(sp);r.pos=P([C+19,5.5,27],[C+21,17,40],k);r.look=P([C+18,.8,6],[C+24,0,-14],k);r.fov=46;r.creep=0;r.noBokeh=1}break;
    case 'secret1': r.pos=P([3.2,1.8,-10.8],[3.0,1.75,-10.3],sp);r.look=V(2.2,1.6,-7.6);r.fov=38;r.dof=.7;r.focus=V(2.2,1.5,-7.6);break;
    case 'secret2': r.pos=P([4.25,1.75,-8.45],[4.15,1.65,-8.2],sp);r.look=V(4.0,.84,-7.2);r.fov=36;r.focus=V(4.0,.84,-7.2);r.fstop=1.8;r.creep=.004;break;
    case 'open': r.pos=V(4.1,1.6,-7.95);r.look=V(4.0,.84,-7.2);r.fov=34;r.focus=V(4.0,.84,-7.2);r.fstop=1.8;break;
    case 'y1996': r.pos=P([3.8,1.4,-11.4],[3.4,1.5,-10.6],sp);r.look=V(1.0,3.0,-4);r.fov=42;break;
    case 'y2022': r.pos=P([5.6,1.2,10],[5.2,1.3,9.4],sp);r.look=V(.4,3.4,0);r.fov=44;break;
    case 'medal': r.pos=P([3.8,1.9,7.4],[3.4,1.9,6.8],sp);r.look=V(.8,2.4,1.4);r.fov=40;r.dof=.5;r.focus=V(.8,2.6,1.4);break;
    case 'final1': r.fill=1.3;r.pos=P([7.4,1.8,9.0],[6.8,1.75,8.2],sp);r.look=V(1.2,1.6,1.2);r.fov=40;break;
    case 'final2': r.fill=1.3;r.pos=P([5.0,1.75,6.8],[4.7,1.7,6.3],sp);r.look=V(2.6,1.6,2.8);r.fov=36;r.dof=.7;r.focus=V(3.0,1.4,3.2);break;
    case 'final3': r.fill=1.3;r.pos=P([5.6,1.9,8.4],[7.8,2.4,11.2],sp);r.look=V(1.2,1.4,1.2);r.fov=40;r.creep=0;break;
    default: r.pos=V(7.8,2.4,11.2);r.look=V(1.2,1.4,1.2);
  }
  if(GOLDEN.includes(s.id))r.preset=1;
  if(s.id==='artist'){r.pos=P([C-4.3,1.3,13.4],[C-4.1,1.3,13.0],g);r.look=V(C-6.1,1.0,9.0);r.fov=38;r.dof=.6;r.focus=V(C-6.4,1.0,9)}
  if(s.id==='y1996'){r.pos=P([5.6,1.9,-9.8],[5.2,1.8,-9.3],sp);r.look=V(4.0,.84,-7.2);r.fov=40;r.dof=0;r.roll=0}
  if(s.id==='y2022'){r.pos=P([2.9,2.6,5.6],[2.6,2.5,5.0],sp);r.look=V(.8,2.4,1.4);r.fov=40;r.roll=0}
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}



/* transitions (CINE): dark dips, iris into the analogy / closing line, warm short flashes only */
const DIPS=[[A("ironisnya"),"#0b0d14",.3],[A("tahun",4),"#0b0d14",.3],[A("julukannya"),"#2a1d3a",.25]];
const IRIS=[[A("bayangkan"),.5],[A("karena"),.5]];
const FLASHES=[];

// Narasi → Layar (STANDAR 001)
const BX=(a,b)=>()=>[a,b],C=CAMP.x;
const SUBJ={
  h1:{say:'tank',at:subjBox(tankRoot)}, h2:{say:'puluhan',at:subjBox(tankRoot)}, h3:{say:'empat',at:subjBox(tankRoot,...lifters)}, y1944:{say:'1944',at:subjBox(Y.y44)},
  unit:{say:'unit',at:BX([C-17,0,0],[C-13,2.4,3])}, n1100:{say:'seribu',at:subjBox(...squad)}, artist:{say:'pelukis',at:subjBox(artistCard)}, easel:{say:'desainer',at:subjBox(EASEL)}, tech:{say:'suara',at:subjBox(REEL)},
  title:{say:'ghost',at:subjBox(Y.title)}, karet:{say:'karet',at:subjBox(flatTank)}, tankK:{say:'tank',n:2,at:subjBox(flatTank)}, meriamK:{say:'meriam',at:subjBox(cannon)}, pesawatK:{say:'pesawat',at:subjBox(rubberPlane)},
  pompa:{say:'dipompa',at:subjBox(compressor)}, truck:{say:'truk',at:subjBox(truck)}, blast:{say:'diputar',at:subjBox(truck)}, km24:{say:'kilometer',at:subjBox(truck)},
  scout:{say:'jauh',at:subjBox(scoutCard)}, pov:{say:'asli',at:subjBox(...rowTanks)}, plane:{say:'udara',at:subjBox(recon)}, photo:{say:'jejak',at:subjBox(PHOTO)},
  dozer1:{say:'buldoser',at:subjBox(dozer)}, dozer2:{say:'palsu',at:subjBox(dozer)}, ops:{say:'operasinya',at:subjBox(...rowTanks,...realSq)}, divisi:{say:'divisi',at:subjBox(...rowTanks)}, n40k:{say:'ribu',at:()=>[[C+1,0,-48],[C+53,2,15]]},
  secret2:{say:'lima',at:subjBox(FOLD)}, open:{say:'dibuka',at:subjBox(FOLD)}, y1996:{say:'1996',at:subjBox(FOLD)}, y2022:{say:'2022',at:subjBox(medal)},
};
// QA_OK — ditinjau 6 Des 2026 (contact sheet + frame CAM): temuan qa-clip ini sengaja/positif palsu.
//   PROP/CHAR = kotak-batas grup yang bertumpuk (deret kendaraan, bangunan latar, benda di dalam tenda/ruang, benda parkir di y −200)
//   CAM = kamera di dalam kotak-batas grup besar (interior sengaja: tenda, kabin, terowongan; atau grup latar), frame dicek bersih
//   EDGE = figuran di tepi frame pada shot rapat, bukan subjek
const QA_OK={'*':["CAM  in Group@79,0,22", "PROP Group@-1,0,-50 × Mesh@-6,-0,-46", "PROP Group@-12,0,-9 × Group@-15,0,-10", "PROP Group@-20,0,-31 × Mesh@-6,-0,-46", "PROP Group@-29,0,-15 × Group@-29,0,-19", "PROP Group@-43,0,-49 × Group@-43,0,-48", "PROP Group@-47,0,27 × Group@-45,0,27", "PROP Group@-51,0,18 × Group@-51,0,21", "PROP Group@-55,0,-22 × Group@-55,0,-25", "PROP Group@-64,0,-18 × Group@-63,0,-16", "PROP Group@-64,0,21 × Group@-63,0,24", "PROP Group@-67,0,-53 × Group@-66,0,-53", "PROP Group@-70,0,-27 × Group@-72,0,-27", "PROP Group@1,0,20 × Group@2,0,18", "PROP Group@11,0,-31 × Mesh@-6,-0,-46", "PROP Group@15,0,-47 × Mesh@-6,-0,-46", "PROP Group@18,0,-19 × Group@17,0,-21", "PROP Group@19,0,-30 × Mesh@-6,-0,-46", "PROP Group@35,0,-38 × Group@37,0,-38", "PROP Group@61,0,-3 × Mesh@0,0,0"]};
// LIGHT_FIX — cahaya terbaca per shot (tools/qa-light.mjs --fix): key = lampu lembut dari kamera, exp = pengali eksposur
const LIGHT_FIX={h2:{key:0.8,exp:1},dozer2:{key:2.8,exp:1},y1996:{key:0.8,exp:1},km24:{key:0.8,exp:1}};
//@@SFX

const SFX_EVENTS=[
  [0,(S,w)=>S.whoosh(w)],[A('seberat'),(S,w)=>S.thud(w,.9)],[A('ton'),(S,w)=>{S.thud(w,1);S.clang(w,200,.8)}],
  [K.lift0,(S,w)=>S.whoosh(w)],[A('tapi',1)+.05,(S,w)=>S.pop(w)],[K.lift1-.1,(S,w)=>S.pop(w)],
  [t_hookEnd-.05,(S,w)=>S.whoosh(w)],[K.y44,(S,w)=>S.timpani(w)],[K.n11,(S,w)=>S.pop(w)],[A('isinya'),(S,w)=>S.pop(w)],[A('desainer'),(S,w)=>S.pop(w)],[A('dan',1),(S,w)=>S.pop(w)],
  [A('julukannya')-.1,(S,w)=>S.whoosh(w)],[A('ghost'),(S,w)=>S.timpani(w)],
  [A('karet',1),(S,w)=>S.thud(w,.4)],[A('tank',2),(S,w)=>S.pop(w)],[A('meriam'),(S,w)=>S.pop(w)],[A('pesawat'),(S,w)=>S.pop(w)],
  [K.inflate0+.25,(S,w)=>S.scrape(w,K.inflate1-K.inflate0-.25)],[K.inflate1,(S,w)=>S.pop(w)],
  [A('lalu'),(S,w)=>S.whoosh(w)],[A('suara',3),(S,w)=>S.thud(w,.6)],[A('terdengar'),(S,w)=>S.timpani(w)],
  [A('untungnya'),(S,w)=>S.whoosh(w)],[A('sialnya'),(S,w)=>S.whoosh(w)],[A('tank',4),(S,w)=>S.pop(w)],
  [A('buldoser'),(S,w)=>S.thud(w,.5)],[A('bayangkan'),(S,w)=>S.pop(w)],[A('menyamar'),(S,w)=>S.whoosh(w)],[K.n40,(S,w)=>S.timpani(w)],
  [A('ironisnya')-.2,(S,w)=>S.whoosh(w)],[A('baru'),(S,w)=>S.pop(w)],[K.y96,(S,w)=>S.timpani(w)],[K.y22,(S,w)=>S.timpani(w)],[A('dapat'),(S,w)=>S.clang(w,880,.6)],
  [A('karena')-.15,(S,w)=>S.whoosh(w)],[K.deflate,(S,w)=>S.scrape(w,1.4)],[K.deflate+1.3,(S,w)=>S.pop(w)],
];
// engine rumble level (0..1) and "strain" (0..1) at timeline time t
function ambience0(t){const sid=shotAt(t).id;const truckOn=['truck','blast','km24'].includes(sid),eng=['h1','h2'].includes(sid);
  return{engine:eng?.34:(truckOn?(sid==='truck'?.18:.28):(sid.startsWith('dozer')?.3:(sid==='plane'?.22:0))),strain:sid==='blast'||sid==='km24'?1:0}}


function ambience(t){const a=ambience0(t)||{};return{...a,beds:{...{wind:.35,birds:.4},...(a.beds||{})}}}
//@@UPDATE


  const ts=t,C=CAMP.x;
  shadows.forEach(m=>{m.userData.used=false;m.visible=false});
  // hero tank (village)
  const hs=heroState(t);
  const heroOn=['h1','h2','h3','h3b','theater1','theater2','y2022','medal','final1','final2','final3'].includes(sid);
  tankRoot.visible=heroOn;tankRoot.position.set(hs.xr,hs.y,0);tankRoot.rotation.set(0,0,0);setInflate(tankRoot,hs.inflate);
  updateTracks(hs.spin);spinParts.forEach(([o,r])=>o.rotation.y=-hs.spin/r);
  tankBody.position.y=(sid==='h1'||sid==='h2')?.02*Math.abs(Math.sin(t*11)):0;
  // four lifters under the hero tank
  const liftOn=sid==='h3'||sid==='h3b';lifters.forEach((m,i)=>{m.visible=liftOn;if(!liftOn)return;const x=hs.xr+(i%2?4.6:1.0),z=i<2?2.4:-2.4;   /* 3D: badan di samping lambung, bukan di dalamnya */m.position.set(x,0,z);billboardY(m);shadowAt(x,z)});
  if(liftOn){const up=seg(t,K.lift0-.2,K.lift0+.3);redraw(liftCard,{expr:t>K.lift1?'grin':'smirk',armL:[lerp(.3,2.75,up),.15],armR:[lerp(.3,2.75,up),.15],handL:'open',handR:'open',blink:blinkAt(t),bob:Math.round(Math.sin(t*6)*3)})}
  // camp: flat/inflating tank, row tanks, cannon, rubber plane, compressor
  const camp=!['h1','h2','h3','h3b','y1944','theater1','theater2','secret1','secret2','open','y1996','y2022','medal','final1','final2','final3'].includes(sid);
  [flatTank,...rowTanks,cannon,rubberPlane,compressor,hose,truck,dozer].forEach(o=>o.visible=camp);
  setInflate(flatTank,t<K.inflate0?0:seg(t,K.inflate0+.25,K.inflate1));
  setInflate(cannon,sid==='meriamK'?.06:1);cannon.scale.y=sid==='meriamK'?.06:1;
  rubberPlane.scale.set(1,sid==='pesawatK'?.06:1,1);rubberPlane.position.y=sid==='pesawatK'?.06:1.7;
  // squad lineup
  {const on=['ops','divisi','n40k'].includes(sid);realSq.forEach((m,i)=>{m.visible=on;if(!on)return;const n4=sid==='n40k',x=C+(n4?15.4:10.4)+(i%6)*1.05+(Math.floor(i/6))*.5,z=(n4?16:13.6)-Math.floor(i/6)*1.3;m.position.set(x,0,z);billboardY(m)});
   const ao=sid==='n40k';ARMY.forEach((m,i)=>{const c=i%25,r=Math.floor(i/25),t0=A('empat',3)-.25+r*.07;m.visible=ao&&t>=t0;if(!m.visible)return;const x=C+1+c*2.1+(r%2)*1.05,z=6-r*3.4;if(rowTanks.some(tk=>Math.abs(x-tk.position.x)<4.4&&Math.abs(z-tk.position.z)<3.0)){m.visible=false;return}   /* 3D: jangan berdiri di dalam tank */m.position.set(x,(1-smoother(seg(t,t0,t0+.25)))*-1.9,z);billboardY(m)})}
  const sqOn=['unit','n1100'].includes(sid);squad.forEach((m,i)=>{m.visible=sqOn;if(!sqOn)return;const x=C-19+(i%5)*1.5+(Math.floor(i/5)%2)*.75,z=Math.floor(i/5)*-1.6+2.2;m.position.set(x,0,z);billboardY(m);shadowAt(x,z)});
  if(sqOn)redraw(giCard,{expr:'smirk',armL:[.15,.1],armR:[.15,.1],blink:blinkAt(t),bob:Math.round(Math.sin(t*2.6)*2)});
  // artist + easel, tech + reel
  artistCard.visible=EASEL.visible=['artist','easel'].includes(sid);easel.visible=false;
  if(artistCard.visible){artistCard.position.set(C-6.4,0,9);billboardY(artistCard);shadowAt(C-6.4,9);redraw(artistCard,{expr:'smirk',armR:[1.4,.7],handR:'brush',armL:[.2,.3],blink:blinkAt(t),bob:Math.round(Math.sin(t*3)*2)});
    EASEL.position.set(C-4.6,0,9);EASEL.rotation.y=.25;{const k=+clamp((t-A('isinya'))/1.6).toFixed(2);if(EASEL.userData.k!==k){EASEL.userData.k=k;EASEL.userData.paint(k)}}}
  techCard.visible=REEL.visible=REELB.visible=sid==='tech';reel.visible=false;
  if(techCard.visible){techCard.position.set(C-2.6,0,10);billboardY(techCard);shadowAt(C-2.6,10);redraw(techCard,{expr:'grin',armL:[.6,2.0],armR:[.3,.3],blink:blinkAt(t),bob:Math.round(Math.sin(t*8)*3)});
    REELB.position.set(C-1.75,0,10.7);REEL.position.set(C-1.75,.5,10.7);REEL.rotation.y=-.4;REEL.userData.reels.forEach(r=>r.rotation.y=-t*4)}
  // compressor GI (pumping)
  if(sid==='pompa'){const m=squad[0];m.visible=true;m.position.set(C-11.9,0,1.7);billboardY(m);shadowAt(C-11.9,1.7);
    const pm=Math.sin(t*12);redraw(giCard,{expr:t>K.inflate1?'grin':'stern',armL:[1.0+pm*.35,.6],armR:[1.0+pm*.35,.6],blink:blinkAt(t),bob:Math.round(pm*6)})}
  // sound truck + rings
  const ringOn=['blast','km24'].includes(sid);
  rings.forEach((r,i)=>{r.visible=ringOn;if(!ringOn)return;const hg=speakerMouths[i%3],ph=((t*.9+i/9)%1);hg.updateMatrixWorld();const p0=V(1.45,0,0).applyMatrix4(hg.matrixWorld);
    const dir=V(1,0,0).applyQuaternion(hg.getWorldQuaternion(tmpQ));const sc=sid==='km24'?(1+ph*14):(.6+ph*3.2);r.position.copy(p0).addScaledVector(dir,ph*(sid==='km24'?18:3));
    r.quaternion.setFromUnitVectors(V(0,0,1),dir);r.scale.setScalar(sc);r.material.opacity=(1-ph)*.75});
  speakerMouths.forEach((h,i)=>{h.scale.setScalar(ringOn?1+Math.abs(Math.sin(t*22+i))*.05:1)});
  // scout + binocular POV
  scoutCard.visible=sid==='scout';
  if(scoutCard.visible){scoutCard.position.set(C+47,0,-6.4);billboardY(scoutCard);shadowAt(C+47,-6.4);redraw(scoutCard,{expr:t>A('semuanya')-.3?'shock':'stern',armL:[.5,2.3],armR:[.5,2.3],blink:blinkAt(t)})}
  binoc.style.opacity=sid==='pov'?1:0;
  // recon plane flyover
  const pf=seg(t,K.plane0,K.plane1+.4);recon.visible=sid==='plane'||sid==='photo';
  recon.position.set(lerp(C-30,C+60,pf),lerp(26,30,pf),lerp(-40,46,pf));recon.lookAt(recon.position.clone().add(V(90,4,86)));recon.rotateY(-Math.PI/2);recon.rotateX(Math.sin(t*1.3)*.08);
  recon.userData.prop.rotation.x=t*60;
  photo.visible=false;PHOTO.visible=sid==='photo';if(PHOTO.visible){PHOTO.position.set(C+13,0,6.6);redraw(photo,{k:+clamp((t-A('nggak',1))/1.0).toFixed(2)})}
  // bulldozer making fake track marks
  const dk=seg(t,K.dz0-.6,K.dz1);const dx=lerp(DOZ.x0,DOZ.x1,dk);dozer.position.set(dx,0,DOZ.z);dozer.rotation.y=0;dozer.userData.track(dx);
  trackMarks.forEach(m=>{m.visible=camp&&dk>0;m.position.set(DOZ.x0-1.4,.035,DOZ.z+m.userData.z);m.scale.x=Math.max(.001,dx-DOZ.x0)});
  dozer.position.y=Math.abs(Math.sin(t*9))*.02;
  // theater card + Opa
  theater.visible=false;STAGE.visible=sid==='theater1'||sid==='theater2';if(STAGE.visible){const k=clamp((t-A('bayangkan'))/.3);STAGE.position.set(1.4,0,2.6);STAGE.rotation.y=.3;STAGE.scale.setScalar(Math.max(.01,backOut(k)));STAGE.userData.tk.position.x=-.18+Math.sin(t*.8)*.05}
  // secret folder / 1996
  folder.visible=['secret2','open','secret1','y1996'].includes(sid);
  FOLD.visible=folder.visible;folder.visible=false;if(FOLD.visible){FOLD.position.set(4.0,0,-7.2);FOLD.rotation.y=-.2;redraw(folder,{open:+clamp((t-A('baru'))/.6).toFixed(2)})}
  // medal + cheering squad
  medal.visible=sid==='medal'||sid==='y2022';
  if(medal.visible){const k=smoother(seg(t,A('2022')-.2,A('2022')+.6));medal.position.set(.8,lerp(.6,2.6,k),1.4);medal.rotation.set(0,t*2.2,0);medal.scale.setScalar(lerp(.2,1.1,k))}
  if(sid==='medal'){squad.slice(0,4).forEach((m,i)=>{m.visible=true;const x=-1.6+i*1.3,z=2.3;m.position.set(x,0,z);billboardY(m);shadowAt(x,z)});
    redraw(giCard,{expr:'grin',armL:[2.5+Math.sin(t*9)*.25,.3],armR:[2.5-Math.sin(t*9)*.25,.3],handL:'open',handR:'open',blink:blinkAt(t),bob:Math.round(Math.abs(Math.sin(t*9))*-12)})}

  // Opa Jenderal (host)
  const showH=HOST_SHOTS.includes(sid);host.visible=showH;hostShadow.visible=showH;
  if(showH){
    let hp=[7.6,2.6],st={expr:'smirk'};
    if(sid==='h3b'){hp=[5.6,4.6];st={expr:'grin',armL:[1.25,.3],handL:'point',armR:[.25,.2],handR:'baton'}}
    if(sid==='theater1'){hp=[3.6,4.6];st={expr:'grin',armL:[1.35,.55],handL:'open',armR:[.25,.2],handR:'baton'}}
    if(sid==='theater2'){hp=[3.4,4.2];st={expr:'smirk',armL:[1.5,.1],handL:'point',armR:[.25,.2],handR:'baton'}}
    if(sid==='secret1'){hp=[2.2,-7.6];st={expr:'deadpan',armL:[2.2,2.4],handL:'point',armR:[.25,.2],handR:'baton'}}
    if(sid==='medal'){hp=[2.4,3.4];st={expr:'grin',armR:[2.0,1.9],handR:'open',armL:[.25,.2]}}
    if(sid==='final1'){hp=[3.4,3.4];st={expr:'smirk',armL:[1.45,.1],handL:'point',armR:[.25,.2],handR:'baton'}}
    if(sid==='final2'){hp=[3.4,3.4];st={expr:'grin',armL:[1.2,.5],handL:'open',armR:[.25,.2],handR:'baton'}}
    if(sid==='final3'){hp=[3.4,3.4];st={expr:t>K.deflate+.3?'wink':'shock',armR:t>K.deflate+.3?[1.6,1.6]:[.3,.3],handR:t>K.deflate+.3?'fist':'baton',armL:[.2,.2]}}
    const sh0=shotAt(t),cont=['theater2','final2','final3'].includes(sid);
    const k=clamp((t-sh0.t0)/.3),c1=1.70158,pop=cont?1:1+(c1+1)*Math.pow(k-1,3)+c1*Math.pow(k-1,2);
    host.scale.setScalar(Math.max(.05,pop));host.position.set(hp[0],0,hp[1]);hostShadow.position.set(hp[0]+.12,.04,hp[1]);hostShadow.scale.set(1.1*pop,.42*pop,1);
    const talk=speaking(t)?+(.25+.75*Math.abs(Math.sin(t*15.7))).toFixed(1):0;
    redraw(host,{...st,talk,blink:blinkAt(t+1.7),bob:Math.round(Math.sin(t*3)*3),wind:+(Math.sin(t*1.7)*.8).toFixed(2)});billboardY(host);
  }
  // big numbers / title
  const numFx=(obj,t0,pos,sc,yaw=0)=>{const k=smoother(seg(t,t0-.05,t0+.45));if(k<=0){obj.visible=false;return}obj.position.set(pos[0],pos[1],pos[2]);obj.scale.setScalar(sc);obj.lookAt(camera.position);obj.rotateY(yaw);fitFrame(obj);
    obj.scale.multiplyScalar(lerp(.3,1,k)+Math.sin(Math.PI*k)*.12);obj.position.y-=(1-k)*2.4};
  Y.y44.visible=sid==='y1944';if(Y.y44.visible)numFx(Y.y44,K.y44,[-12,7.6,6],.7,0);
  Y.n11.visible=sid==='n1100';if(Y.n11.visible)numFx(Y.n11,K.n11,[C-15,3.6,1.0],.62,0);
  Y.title.visible=sid==='title';if(Y.title.visible)numFx(Y.title,A('ghost'),[C-13,5.0,3],.8,.06);
  Y.km.visible=sid==='km24';if(Y.km.visible)numFx(Y.km,A('dua',1),[C-24,7.5,2],1.4,0);
  Y.n40.visible=sid==='n40k';if(Y.n40.visible)numFx(Y.n40,K.n40,[C+19,4.4,2],1.0,-.15);
  Y.y96.visible=sid==='y1996';if(Y.y96.visible)numFx(Y.y96,K.y96,[1.0,3.4,-4],.62,-.3);
  Y.y22.visible=sid==='y2022';if(Y.y22.visible)numFx(Y.y22,K.y22,[.4,3.9,0],.62,.2);

