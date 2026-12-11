// 010 — Bat Bomb: incendiary bats that set their own test base on fire (Carlsbad, 1943).
//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
window.OPA_KELUAR=true;   // penutup: setelah narasi selesai Opa berjalan keluar frame (bukan hilang)
window.GERAK_CC=true;   // gerak tokoh CozyClay (assets/gerak, tools/cozyclay): jalan, diam, transisi gestur, aksi — harus DI DALAM //@@SET
const NOTXT=()=>{const g=new THREE.Group();g.userData.noFit=1;return g}; /* [uji] teks dibuang demi layar bersih */
CINE={light:{sun:1.6,hemi:.5,fill:.85,el:[10,24],exp:1.1},bloom:{amt:.45,th:1},grade:{split:.5,warm:.5,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.4,cool:.3},flash:'#ffe2b0',noHookFlash:true};
ENVOPT={indoor:[[-80,0,9]],particles:'dust',birds:3,wind:1.1,clouds:false};
TOWN.forEach(o=>o.visible=false);
// ---- Carlsbad test base (origin): desert, fuel tank, barracks, trucks, far mesas ----
{makeGround({kind:'desert',size:480,amp:1.4,hill:22,pads:[[0,2,28],[-80,0,12],[80,-20,42],[0,90,20],[-60,-60,18]],flatZ:[[3,4,-30,30]],tufts:900,rocks:120,seed:10});
  const rd=mesh(new THREE.PlaneGeometry(60,5).rotateX(-Math.PI/2),M(rep(TX.road,14,1),'#9a8f7c'),false,true);rd.position.set(0,.03,3);scene.add(rd);
  const mm=new THREE.MeshStandardMaterial({color:'#b0805a',roughness:1,flatShading:true});const ms=[];const r=rng(4);for(let i=0;i<12;i++){const h=new THREE.CylinderGeometry(10+r()*12,16+r()*14,6+r()*10,7);h.translate((r()-.5)*260,3,-90-r()*60);ms.push(h)}scene.add(mesh(mergeGeos(ms),mm,false,true));
  const sb=[];const r2=rng(8);for(let i=0;i<60;i++){const x=(r2()-.5)*80,z=(r2()-.5)*60;if(Math.abs(x)<20&&Math.abs(z)<16)continue;sb.push([x,0,z,r2()*6,.5+r2()*.6])}scatter(PK.wheatClump(),sb)}
const tank=PK.fuelTank({l:7,r:1.5});tank.position.set(-7,0,-3);scene.add(tank);
const barA=formaBarracks({l:12});barA.position.set(7,0,-6);scene.add(barA);
const barB=formaBarracks({l:10,color:'#bfa880'});barB.position.set(17,0,3);barB.rotation.y=-Math.PI/2;scene.add(barB);
const trk=PK.truck30s();trk.position.set(-15,0,7);trk.rotation.y=.6;scene.add(trk);
const crate=new THREE.Group();{const w=new THREE.MeshStandardMaterial({map:rep(TX.wood,1,1),color:'#a8865a',roughness:.85});crate.add(mesh(new THREE.BoxGeometry(1.4,.8,1).translate(0,.4,0),w));
  const sl=[];for(let i=0;i<4;i++)sl.push(new THREE.BoxGeometry(1.42,.06,.02).translate(0,.1+i*.2,.51));crate.add(mesh(mergeGeos(sl),new THREE.MeshStandardMaterial({color:'#7a5a36'}),false));
  const lid=mesh(new THREE.BoxGeometry(1.45,.06,1.05),w);lid.position.set(0,.83,-.5);lid.geometry.translate(0,0,.5);crate.add(lid);crate.userData.lid=lid;crate.position.set(0,0,1);scene.add(crate)}
const bench=new THREE.Group();{const w=new THREE.MeshStandardMaterial({color:'#6e5a44',roughness:.8});bench.add(mesh(new THREE.BoxGeometry(3,.1,1.2).translate(0,.9,0),w));[[-1.4,-.5],[1.4,-.5],[-1.4,.5],[1.4,.5]].forEach(([x,z])=>bench.add(mesh(new THREE.BoxGeometry(.08,.9,.08).translate(x,.45,z),w)));bench.position.set(-13,0,13);scene.add(bench)}
const can=PK.batCanister();can.position.set(-13,1.38,13);scene.add(can);
const benchL=new THREE.PointLight('#fff1d6',25,10,1.4);benchL.position.set(-12,3,15);scene.add(benchL);
const underL=new THREE.PointLight('#ffe7c2',0,9,1.3);underL.position.set(-6,.4,1);scene.add(underL);const eaveL=new THREE.PointLight('#ffe7c2',0,9,1.3);eaveL.position.set(8,2,-1.5);scene.add(eaveL);
// fire anchors + lights
const FIRES=[V(-7,3.4,-3),V(-4.5,1.2,-1.6),V(5,4.6,-6),V(9,3.8,-4.6)];
const fireL=FIRES.slice(0,3).map(p=>{const l=new THREE.PointLight('#ff8a3a',0,26,1.3);l.position.copy(p).add(V(0,1,2));scene.add(l);return l});
// ---- dentist's office (x=-80) ----
const DO=V(-80,0,0);{const fl=mesh(new THREE.PlaneGeometry(16,16).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:rep(TX.wood,6,6),color:'#b58a5c',roughness:.7}),false,true);fl.position.copy(DO).setY(.02);scene.add(fl);
  const wm=new THREE.MeshStandardMaterial({map:rep(TX.plaster,4,2),color:'#d9e4dc',roughness:.9});const w1=mesh(new THREE.BoxGeometry(16,5,.3),wm);w1.position.set(DO.x,2.5,DO.z-3);scene.add(w1);const w2=mesh(new THREE.BoxGeometry(.3,5,16),wm);w2.position.set(DO.x-5,2.5,DO.z+5);scene.add(w2);
  const win=mesh(new THREE.PlaneGeometry(2.4,1.8),new THREE.MeshBasicMaterial({color:'#bfe0ff'}),false,false);win.position.set(DO.x+2,2.6,DO.z-2.83);scene.add(win);
  const fr=[];[[0,.95,2.6,.1],[0,-.95,2.6,.1],[-1.25,0,.1,2],[1.25,0,.1,2],[0,0,.08,1.8],[0,0,2.4,.08]].forEach(([x,y,w,h])=>fr.push(new THREE.BoxGeometry(w,h,.1).translate(DO.x+2+x,2.6+y,DO.z-2.8)));scene.add(mesh(mergeGeos(fr),new THREE.MeshStandardMaterial({color:'#f4f1ea'}),false));
  const cab=new THREE.Group();const cm=new THREE.MeshStandardMaterial({color:'#e8e2d2',roughness:.5});cab.add(mesh(new THREE.BoxGeometry(1.6,1.6,.6).translate(0,.8,0),cm));for(let i=0;i<4;i++){cab.add(mesh(new THREE.BoxGeometry(1.5,.34,.04).translate(0,.25+i*.37,.31),new THREE.MeshStandardMaterial({color:'#d6cfbd'})));cab.add(mesh(new THREE.BoxGeometry(.3,.04,.06).translate(0,.3+i*.37,.35),new THREE.MeshStandardMaterial({color:'#b9bcc0',metalness:.2,roughness:.3})))}
  cab.position.set(DO.x-3.6,0,DO.z-2.4);scene.add(cab)}
const chair=PK.dentalChair();chair.position.set(DO.x+1.2,0,DO.z-1);chair.rotation.y=.5;scene.add(chair);
const desk=new THREE.Group();{const w=new THREE.MeshStandardMaterial({map:rep(TX.wood,1,1),color:'#6b4a30',roughness:.7});desk.add(mesh(new THREE.BoxGeometry(2,.08,1).translate(0,.85,0),w));desk.add(mesh(new THREE.BoxGeometry(.6,.8,.9).translate(-.65,.42,0),w));desk.add(mesh(new THREE.BoxGeometry(.06,.85,.9).translate(.95,.42,0),w));
  const pap=mesh(new THREE.BoxGeometry(.42,.005,.56),new THREE.MeshStandardMaterial({color:'#f6f2e6'}));pap.position.set(.2,.895,.05);pap.rotation.y=.2;desk.add(pap);const ink=mesh(new THREE.CylinderGeometry(.05,.06,.1,10).translate(-.4,.94,-.2),new THREE.MeshStandardMaterial({color:'#1e2a44'}));desk.add(ink);
  const pen=mesh(new THREE.CylinderGeometry(.01,.01,.2,6).rotateZ(1.2).translate(.45,.92,.1),new THREE.MeshStandardMaterial({color:'#2b2426'}));desk.add(pen);desk.position.set(DO.x-2.6,0,DO.z+.6);scene.add(desk)}
const doL=new THREE.PointLight('#fff2d8',40,16,1.3);doL.position.set(DO.x,4,DO.z+3);scene.add(doL);
// ---- government building (x=80, z=-30) ----
const GB=V(80,0,-30);{const lw=mesh(new THREE.PlaneGeometry(80,60).rotateX(-Math.PI/2),M(rep(TX.grass,20,15),'#79a85a'),false,true);lw.position.set(GB.x,.04,GB.z+10);scene.add(lw);
  const fn=[];for(let i=-20;i<=20;i++)fn.push(new THREE.BoxGeometry(.06,1.4,.06).translate(GB.x+i*1,.7,GB.z+22));fn.push(new THREE.BoxGeometry(41,.06,.06).translate(GB.x,1.3,GB.z+22),new THREE.BoxGeometry(41,.06,.06).translate(GB.x,.4,GB.z+22));scene.add(mesh(mergeGeos(fn),new THREE.MeshStandardMaterial({color:'#2b2a2e',roughness:.5}),false));
  scatter(PK.jungleTree(6,{leaf:'#5f8f4a',bark:'#6b5a46'}),[[GB.x-16,0,GB.z+12,0,.8],[GB.x+16,0,GB.z+13,1,.85],[GB.x-12,0,GB.z+18,2,.7]])}
const gov=PK.classicBuilding();gov.position.copy(GB);scene.add(gov);
// ---- cave (z=90) ----
const CV=V(0,0,90);{const rm=new THREE.MeshStandardMaterial({color:'#8a6a4e',roughness:1,flatShading:true});const rs=[];const r=rng(12);
  for(let i=0;i<16;i++){const g=new THREE.IcosahedronGeometry(1,1);const a=(i/15-.5)*2.6;g.scale(5+r()*4,4+r()*5,4+r()*3);g.translate(CV.x+Math.sin(a)*12,1+Math.cos(a)*4+r()*3,CV.z-6-Math.abs(a)*3);rs.push(g)}
  const top=new THREE.IcosahedronGeometry(1,1);top.scale(12,4,6);top.translate(CV.x,9,CV.z-6);rs.push(top);scene.add(mesh(mergeGeos(rs),rm,true,true));
  const mouth=mesh(new THREE.CircleGeometry(4.2,24,0,Math.PI),new THREE.MeshBasicMaterial({color:'#0c0806'}),false,false);mouth.position.set(CV.x,0,CV.z-2.6);scene.add(mouth);
  scatter(PK.fern(),[[CV.x-5,0,CV.z+1,0,1],[CV.x+5.4,0,CV.z+.6,1,1.2],[CV.x-7,0,CV.z-1,2,1.1]])}
// ---- mock village for the Navy test (x=-60,z=-60) ----
const MV=V(-60,0,-60);const mockA=formaBarracks({l:8,color:'#c9b48a'});mockA.position.set(MV.x,0,MV.z);scene.add(mockA);const mockB=formaBarracks({l:6,color:'#b89d72'});mockB.position.set(MV.x+9,0,MV.z+4);mockB.rotation.y=.8;scene.add(mockB);
// ---- drop sky (x=-150, high) ----
const DS=V(-150,45,0);const bomber=PK.plane({body:'#8b938c'});bomber.scale.setScalar(1.6);scene.add(bomber);const bomberL=new THREE.PointLight('#ffd6b0',90,30,1.2);bomberL.position.set(2,-5,6);bomber.add(bomberL);const dropCan=PK.batCanister();scene.add(dropCan);
// ---- bats ----
const heroBat=PK.bat({bomb:true});heroBat.scale.setScalar(4);scene.add(heroBat);
const batSrc=PK.bat({bomb:true});const BATS=[...Array(34)].map(()=>{const b=batSrc.clone();b.scale.setScalar(2.2);scene.add(b);b.userData.wings=b.children.filter(c=>c.isGroup);return b});
const flapB=(b,a)=>b.userData.wings.forEach((w,i)=>w.rotation.x=(i?-1:1)*a);
const swA=PK.bat({});swA.userData.flap(.7);const swB=PK.bat({});swB.userData.flap(-.5);const swList=[];{const r=rng(77);for(let i=0;i<420;i++)swList.push([(r()-.5)*70,(r()-.5)*18,(r()-.5)*40,r()*6,2+r()*1.5])}
const swarmG=new THREE.Group();scene.add(swarmG);const swa=scatter(swA,swList,swarmG),swb=scatter(swB,swList,swarmG);
// FX pools: flames (additive) + smoke
const FLM=[...Array(70)].map(()=>{const m=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshBasicMaterial({color:'#ffb03a',transparent:true,opacity:.8,depthWrite:false,blending:THREE.AdditiveBlending}));m.layers.set(L_FX);m.visible=false;scene.add(m);return m});
const SMK=[...Array(60)].map(()=>{const m=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({color:'#3a3432',transparent:true,opacity:.5,depthWrite:false,roughness:1}));m.layers.set(L_FX);m.visible=false;scene.add(m);return m});
let _fN=0,_sN=0;function fire(p,t,s,seed=0){for(let i=0;i<8&&_fN<FLM.length;i++){const ph=((t*1.3+i/8+seed*.37)%1),m=FLM[_fN++];m.visible=true;m.position.set(p.x+Math.sin(i*2.3+seed)*.5*s,p.y+ph*2.2*s,p.z+Math.cos(i*1.7+seed)*.5*s);m.scale.setScalar((.75-ph*.6)*s);m.material.opacity=(1-ph)*.85;m.material.color.set(ph<.35?'#ffe27a':'#ff7a2a')}
  for(let i=0;i<6&&_sN<SMK.length;i++){const ph=((t*.45+i/6+seed*.21)%1),m=SMK[_sN++];m.visible=true;m.position.set(p.x+Math.sin(i*1.9+seed)*.8*s+ph*2*s,p.y+1.8*s+ph*7*s,p.z+Math.cos(i*2.1)*.6*s);m.scale.setScalar((.7+ph*2.2)*s);m.material.opacity=(1-ph)*.55}}
// ---- characters + cards ----
const dent=char3D('dentist',1.85),boss=char3D('officer',1.9),gi1=char3D('gi',1.8),adm=char3D('admiral',1.9);[dent,boss,gi1,adm].forEach(c=>scene.add(c));const gis=twins(gi1,3);
const letterCard=cardMesh(520,680,1.6,(g,s)=>{g.beginPath();g.roundRect(14,14,492,652,10);g.fillStyle='#fbf7ec';g.fill();g.lineWidth=7;g.strokeStyle='#1b1519';g.stroke();
  g.fillStyle='#1e2a44';g.font='italic 700 38px Georgia, serif';g.fillText('Yth. Presiden,',50,90);const n=Math.round((s.k||0)*9);g.lineWidth=5;g.strokeStyle='#1e2a44';for(let i=0;i<n;i++){g.beginPath();g.moveTo(50,140+i*44);for(let x=50;x<450-(i%3)*40;x+=18)g.lineTo(x,140+i*44+Math.sin(x*.3+i)*4);g.stroke()}
  if(n>5){g.save();g.translate(360,520);g.fillStyle='#3a2a24';g.beginPath();g.ellipse(0,0,22,14,0,0,7);g.fill();[-1,1].forEach(k=>{g.beginPath();g.moveTo(k*14,-4);g.lineTo(k*70,-30);g.lineTo(k*60,0);g.lineTo(k*45,-6);g.lineTo(k*30,8);g.closePath();g.fill()});g.restore()}
  if(n>7){g.font='italic 700 34px Georgia, serif';g.fillText('— drg.',300,620)}});
letterCard.visible=false;scene.add(letterCard);
const envCard=cardMesh(300,200,.6,(g)=>{g.fillStyle='#f4ecd8';g.fillRect(8,8,284,184);g.lineWidth=6;g.strokeStyle='#1b1519';g.strokeRect(8,8,284,184);g.beginPath();g.moveTo(8,8);g.lineTo(150,110);g.lineTo(292,8);g.stroke();g.fillStyle='#b3262c';g.beginPath();g.arc(150,110,18,0,7);g.fill()});redraw(envCard,{});envCard.visible=false;scene.add(envCard);
const planCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const stampCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const coolCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const iceCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const dogCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const folderCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const atomCard=new THREE.Group(); /* [uji] kartu tak terpakai */
makeMist([{c:V(0,0,-160),r:[260,50],n:22,s:[40,80],y:[1,8],op:.26},{c:V(0,0,-60),r:[380,300],n:20,s:[60,120],y:[70,110],op:.38,drift:3}],{seed:10});
const bmat=c=>new THREE.MeshStandardMaterial({color:c,roughness:.7});
// ---- planning table at the base: miniature wooden town → bats on the roofs → roofs on fire; then approval, cooling, the "ice tray" ----
const MT=new THREE.Group();MT.position.set(3.4,0,7.2);scene.add(MT);MT.visible=false;
{const w=new THREE.MeshStandardMaterial({map:rep(TX.wood,2,1),color:'#7a5536',roughness:.7});MT.add(mesh(new THREE.BoxGeometry(1.5,.06,.9).translate(0,.87,0),w));[[-.68,-.38],[.68,-.38],[-.68,.38],[.68,.38]].forEach(([x,z])=>MT.add(mesh(new THREE.BoxGeometry(.06,.84,.06).translate(x,.42,z),w)))}
const TOWNM=new THREE.Group();MT.add(TOWNM);const ROOFS=[];
{TOWNM.add(mesh(new THREE.BoxGeometry(1.3,.02,.75).translate(0,.91,0),bmat('#8a9a6a')));const r=rng(1010);for(let i=0;i<14;i++){const x=-.55+(i%5)*.27+(r()-.5)*.05,z=-.25+Math.floor(i/5)*.25;const h=mesh(new THREE.BoxGeometry(.13,.07,.1).translate(0,.955,0),bmat('#c9a46a'));h.position.set(x,0,z);TOWNM.add(h);
  const rf=mesh(new THREE.CylinderGeometry(.075,.075,.15,3).rotateZ(Math.PI/2).translate(0,1.02,0),bmat('#4a3a32'));rf.scale.set(1,.55,.8);rf.position.set(x,0,z);TOWNM.add(rf);ROOFS.push(V(x,1.05,z))}}
const MB=ROOFS.slice(0,8).map(()=>{const b=PK.bat();b.scale.setScalar(.09);MT.add(b);return b});
const MFIRE=ROOFS.map(p=>{const f=mesh(new THREE.ConeGeometry(.04,.12,8).translate(0,.06,0),new THREE.MeshBasicMaterial({color:'#ffb040',toneMapped:false}),false,false);f.position.copy(p);f.layers.set(L_FX);MT.add(f);return f});
const mFireL=new THREE.PointLight('#ff8a3a',0,2.5,1.4);mFireL.position.set(0,1.4,0);MT.add(mFireL);
const doc=mesh(new THREE.PlaneGeometry(.3,.4).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#f4efe2',roughness:.8}));doc.position.set(0,.905,0);MT.add(doc);
const stamp=new THREE.Group();{stamp.add(mesh(new THREE.BoxGeometry(.16,.04,.09).translate(0,.02,0),new THREE.MeshStandardMaterial({color:'#2a2a2a'})));stamp.add(mesh(new THREE.CylinderGeometry(.025,.035,.12,10).translate(0,.1,0),bmat('#6a3a20')));stamp.add(mesh(new THREE.SphereGeometry(.045,12,10).translate(0,.19,0),bmat('#6a3a20')))}MT.add(stamp);
const mInk=mesh(new THREE.PlaneGeometry(.17,.1).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#2f8a3a',transparent:true,opacity:.85}));mInk.position.set(.02,.907,.08);mInk.rotation.y=.15;MT.add(mInk);
const icebox=new THREE.Group();{const wm=new THREE.MeshStandardMaterial({color:'#e8eef2',roughness:.4});icebox.add(mesh(new THREE.BoxGeometry(.5,.04,.34).translate(0,.92,0),wm));[[-.25,0],[.25,0]].forEach(([x])=>icebox.add(mesh(new THREE.BoxGeometry(.03,.3,.34).translate(x,1.05,0),wm)));icebox.add(mesh(new THREE.BoxGeometry(.5,.3,.03).translate(0,1.05,-.17),wm));icebox.add(mesh(new THREE.BoxGeometry(.5,.3,.03).translate(0,1.05,.17),wm));
 const lid=mesh(new THREE.BoxGeometry(.52,.03,.36).translate(0,0,-.18),wm);lid.position.set(0,1.2,.17);lid.rotation.x=-1.9;icebox.add(lid);icebox.add(mesh(new THREE.BoxGeometry(.44,.25,.28).translate(0,1.05,0),new THREE.MeshBasicMaterial({color:'#bfe6ff',transparent:true,opacity:.35,depthWrite:false})))}
const IBATS=[-.12,0,.12].map(x=>{const b=PK.bat();b.scale.setScalar(.1);b.position.set(x,1.12,0);b.rotation.z=Math.PI/2;icebox.add(b);return b});MT.add(icebox);
const tray=new THREE.Group();{const tm=new THREE.MeshStandardMaterial({color:'#dfe6ea',roughness:.35});tray.add(mesh(new THREE.BoxGeometry(.66,.02,.3).translate(0,.91,0),tm));for(let i=0;i<=6;i++)tray.add(mesh(new THREE.BoxGeometry(.012,.05,.3).translate(-.33+i*.11,.94,0),tm));for(let j=0;j<=2;j++)tray.add(mesh(new THREE.BoxGeometry(.66,.05,.012).translate(0,.94,-.15+j*.15),tm));
 for(let i=0;i<6;i++)for(let j=0;j<2;j++){const b=PK.bat();b.scale.setScalar(.075);b.position.set(-.275+i*.11,.93,-.075+j*.15);b.rotation.y=Math.PI/2;b.name='tb';tray.add(b)}}tray.position.set(-.3,0,0);MT.add(tray);
const mCan=PK.batCanister();mCan.scale.setScalar(.17);mCan.position.set(.45,.99,0);MT.add(mCan);
// ---- the dog analogy 1:1 next to Opa: a trained dog, a thief tiptoeing by… and the dog chews the owner's sandal ----
const DOG=new THREE.Group();{const fur=new THREE.MeshStandardMaterial({color:'#d09a58',roughness:.6,emissive:'#3a2410'}),dk=bmat('#6a4424'),blk=new THREE.MeshStandardMaterial({color:'#141414',roughness:.4});
 DOG.add(mesh(new THREE.CapsuleGeometry(.15,.38,6,14).rotateZ(Math.PI/2).translate(0,.45,0),fur));const hd=new THREE.Group();hd.position.set(.33,.62,0);DOG.add(hd);hd.name='head';
 hd.add(mesh(new THREE.SphereGeometry(.13,16,12),fur));hd.add(mesh(new THREE.BoxGeometry(.13,.08,.1).translate(.12,-.03,0),fur));hd.add(mesh(new THREE.SphereGeometry(.025,8,6).translate(.19,-.0,0),blk));
 [-1,1].forEach(k=>{hd.add(mesh(new THREE.SphereGeometry(.022,8,6).translate(.08,.05,k*.06),blk));const e=mesh(new THREE.ConeGeometry(.05,.12,6).rotateX(Math.PI).translate(-.02,.02,k*.1),dk);e.rotation.x=k*.3;hd.add(e)});
 [[.2,.08],[.2,-.08],[-.2,.08],[-.2,-.08]].forEach(([x,z])=>DOG.add(mesh(new THREE.CylinderGeometry(.035,.03,.34,8).translate(x,.17,z),fur)));
 const tl=new THREE.Group();tl.position.set(-.33,.52,0);tl.add(mesh(new THREE.CylinderGeometry(.02,.012,.22,6).translate(0,.11,0).rotateZ(.7),fur));tl.name='tail';DOG.add(tl);
 const sd=new THREE.Group();sd.add(mesh(new THREE.BoxGeometry(.26,.02,.1),bmat('#2f6fb0')));sd.add(mesh(new THREE.TorusGeometry(.04,.008,6,12,Math.PI).translate(.03,.01,0),bmat('#e8e2d0')));sd.name='sandal';DOG.add(sd)}
scene.add(DOG);DOG.visible=false;const SANDAL0=V(3.15,.01,9.55);
// ---- admiral's desk: the X-Ray folder; then the atom ----
const ADESK=PK.desk();ADESK.position.set(13.15,0,8.0);ADESK.rotation.y=-.2;scene.add(ADESK);ADESK.visible=false;
{const fd=mesh(new THREE.BoxGeometry(.3,.02,.22),bmat('#d9b26a'));fd.position.set(.15,.81,.05);ADESK.add(fd)}
const ATOM=new THREE.Group();{ATOM.add(mesh(new THREE.SphereGeometry(.09,16,12),new THREE.MeshBasicMaterial({color:'#ffb040',toneMapped:false})));[0,1.05,2.1].forEach(a=>{const g=new THREE.Group();g.rotation.y=a;const o=mesh(new THREE.TorusGeometry(.3,.008,6,48),new THREE.MeshBasicMaterial({color:'#9fe8ff',toneMapped:false}));o.rotation.x=1.2;g.add(o);ATOM.add(g)})}
ATOM.position.set(13.15,2.05,8.0);ATOM.traverse(o=>o.layers.set(L_FX));scene.add(ATOM);ATOM.visible=false;
Object.assign(Y,{ok:NOTXT(),zz:NOTXT(),xr:makeYear('PROYEK X-RAY'),eff:NOTXT(),cx:NOTXT(),atm:NOTXT(),y42:makeYear('1942'),y43:NOTXT(),y44:NOTXT()});
//@@STORY
MUSIC_MODE='comic';PRESET_B='desert';
const PROPER=new Set(['amerika','lytle','adams','gedung','putih','jepang','carlsbad','new','mexico','angkatan','laut','proyek','x-ray']);
const FIX={'eks':'X','rei':'Ray','laitel':'Lytle','edems':'Adams','karlsbed':'Carlsbad','nyu':'New','meksiko':'Mexico'};
const t_hookEnd=A('tahun',1);
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "Amerika pernah membakar pangkalannya sendiri.…" → 'membakar' = BX([-6,0,-10],[6,7,2]) | flash-forward | whoosh,thud | O(Z,[-3,2.2,16],[1,2.8,14],[0,3.4,-4]) fov50 | BX([-6,0,-10],[6,7,2]) | 1.12s
// h2 | "pakai kelelawar." → Opa | opa | squawk,whoosh | O(Z,[1.4,2.2,14.2],[1.2,2.2,13.8],[1.9,2.0,7]) fov46 | Opa | -
// y42 | "Tahun 1942," → '1942' = Y.y42 | cerita | timpani | O(GB,[-12,3,34],[-10,3.2,31],[0,7,0]) fov48 | Y.y42 | 4.52s
// dentist | "seorang dokter gigi bernama Laitel Edems" → 'dokter' = chair | cerita | - | O(DO,[-1.6,1.6,4.6],[-1.4,1.6,4.2],[.4,1.4,-.6]) fov42 | chair | 6.60s
// letter | "menulis surat ke" → 'surat' = letterCard | glide | scrape | O(DO,[-2.2,1.85,3.8],[-2.2,1.85,3.5],[-2.2,1.8,. fov40 | letterCard | 8.92s
// gov | "Gedung Putih." → 'gedung' = gov | cerita | - | O(GB,[4,2.2,28],[3,2.6,25],[0,4.6,0]) fov46 | gov | 9.35s
// idea | "Idenya: tempelkan" → Opa | opa | pop | HOSTCAM() | Opa | -
// strap | "bom api kecil di" → 'api' = heroBat | cerita | click | O(DO,[-1.3,1.55,2.9],[-1.4,1.5,2.6],[-2.5,1.15,. fov36 | heroBat | 11.64s
// swarm | "jutaan kelelawar," → 'jutaan' = swarmG | cerita | squawk | O(Z,[0,1.5,18],[0,1.6,17],[0,20,-14]) fov56 | swarmG | 12.36s
// drop | "lalu lepaskan di atas" → 'lepaskan' = bomber | cerita | whoosh | - | bomber | 13.88s
// plan | "kota-kota Jepang yang banyak bangunan kayu." → 'kota-kota' = TOWNM | cerita | pop | O(Z,[3.45,2.3,9.8],[3.4,2.15,9.4],[3.4,.95,7.2]) fov40 | TOWNM | 14.76s
// roof | "Kelelawar akan bersembunyi di atap-atap..." → 'atap-atap' = TOWNM | cerita | squawk | O(Z,[3.75,1.75,8.75],[3.7,1.7,8.5],[3.4,.98,7.2] fov40 | TOWNM | 18.44s
// burnplan | "lalu terbakar." → 'terbakar' = TOWNM | glide | whoosh | O(Z,[3.1,1.65,8.6],[3.15,1.6,8.4],[3.4,.98,7.2]) fov38 | TOWNM | 19.56s
// odd | "Anehnya, idenya" → Opa | opa · glide | - | HOSTCAM() | Opa | -
// stamp | "disetujui." → 'disetujui' = stamp | cerita | thud,clang,stamp | O(Z,[3.55,1.75,8.6],[3.5,1.7,8.4],[3.4,.95,7.2]) fov40 | stamp | 21.72s
// cave | "Kelelawar ditangkap dari gua," → 'gua' = BX([CV.x-6,0,CV.z-6],[C… | cerita | squawk | O(CV,[-6,3,24],[-5,3.2,22],[0,4,-2]) fov48 | BX([CV.x-6,0,CV.z-6],[C… | 23.80s
// cool | "didinginkan supaya tidur, lalu" → 'didinginkan' = icebox | cerita | pop,hum | O(Z,[3.6,1.7,8.6],[3.55,1.66,8.4],[3.4,1.02,7.2] fov40 | icebox | 24.39s
// tray | "dimasukkan ke tabung bom bersusun seperti" → 'dimasukkan' = can | glide | creak | O(V(-13,0,13),[3.2,2.6,3.8],[2.8,2.4,3.4],[0,1.4 fov40 | can | 26.12s
// ice | "cetakan es batu." → 'cetakan' = BX([3.3,.9,7.05],[3.6,1… | cerita | tick | O(Z,[3.5,1.8,8.7],[3.45,1.75,8.45],[3.45,.95,7.2 fov40 | BX([3.3,.9,7.05],[3.6,1… | 28.20s
// y43 | "Mei 1943," → 'mei' = BX([-6,0,-8],[6,6,0]) | cerita | timpani | O(Z,[-10,4,26],[-8,4,23],[0,4.6,-4]) fov48 | BX([-6,0,-8],[6,6,0]) | 29.40s
// test | "uji coba di Karlsbed, Nyu Meksiko." → 'karlsbed' = boss | cerita | - | O(Z,[4.4,1.9,11.6],[4.1,1.9,11],[.4,1.3,1.6]) fov44 | boss | 32.20s
// loose | "Beberapa kelelawar bersenjata lepas." → 'lepas' = tank | glide | creak,squawk | O(Z,[2.6,1.3,7.4],[2.3,1.5,6.8],[0,1.9,1]) fov48 | tank | 35.16s
// fly | "Mereka terbang..." → 'terbang' = tank | cerita | whoosh | O(Z,[6,3,9],[4,3.4,8],[-5,2.6,-1]) fov48 | tank | 36.04s
// hide | "lalu bersembunyi di bawah" → 'bersembunyi' = tank | glide | - | O(Z,[-1,1.6,7],[-1.4,1.6,6.2],[-6,1.4,-2]) fov44 | tank | 37.00s
// tank | "tangki bahan bakar dan" → 'tangki' = tank | glide | pop | O(Z,[-3.6,1.1,4.6],[-3.9,1.05,4.2],[-7,.6,-2.2]) fov40 | tank | 37.92s
// barrack | "barak pangkalan." → 'barak' = BX([5,0,-6],[10,4,-1]) | cerita | pop | O(Z,[9.2,1.6,2.4],[9.0,1.7,2.0],[7,3,-3.6]) fov42 | BX([5,0,-6],[10,4,-1]) | 39.00s
// ignite | "Untungnya, ide itu terbukti bisa membakar." → 'terbukti' = tank | glide | thud,timpani | O(Z,[-1,1.8,9],[-.6,2,8],[-6,2.4,-2.4]) fov44 | tank | 41.44s
// sial | "Sialnya..." → Opa | opa · glide | whoosh | HOSTCAM() | Opa | -
// burn | "yang terbakar pangkalan sendiri." → 'terbakar' = BX([-6,0,-6],[6,6,2]) | cerita | thud,wail | O(Z,[0,3,20],[-1,3.6,18],[0,3,-3]) fov50 | BX([-6,0,-6],[6,6,2]) | 44.12s
// dog | "Bayangkan melatih anjing buat" → Opa | opa · glide | pop,dog |  | Opa | -
// thief | "menangkap maling..." → Opa | opa | - |  | Opa | -
// bite | "malah menggigit sandal sendiri." → Opa | opa · glide | squawk,dog,growl | O(Z,[3.5,1.6,14.0],[3.45,1.6,13.6],[3.4,1.2,8.4] fov40 | Opa | -
// navy | "Proyeknya diteruskan Angkatan Laut dengan nama" → 'angkatan' = adm | cerita | - | O(Z,[14.6,1.7,14.4],[14.4,1.7,14],[12.4,1.5,8.6] fov48 | adm | 51.24s
// xray | "Proyek Eks Rei, dan dalam" → 'eks' = Y.xr | glide | pop,paper | O(Z,[12.9,1.8,13.4],[12.85,1.8,13.0],[12.5,1.55, fov40 | Y.xr | 53.00s
// mock | "tes ternyata efektif. Tapi" → 'tes' = BX([MV.x-6,0,MV.z-6],[M… | cerita | thud,beep | O(MV,[10,3,18],[8,3.4,16],[2,2,0]) fov46 | BX([MV.x-6,0,MV.z-6],[M… | 54.20s
// y44 | "tahun 1944" → '1944' = BX([-6,0,-8],[6,6,0]) | cerita | timpani | O(Z,[0,3,22],[0,3.4,20],[0,5,-4]) fov48 | BX([-6,0,-8],[6,6,0]) | 56.60s
// cancel | "dibatalkan, kalah cepat dengan" → 'dibatalkan' = adm | glide | thud,clang |  | adm | 58.12s
// atom | "proyek lain: bom atom." → 'atom' = adm,ATOM | cerita | timpani,whoosh | O(Z,[13.2,1.9,14.8],[13.15,1.9,14.4],[12.5,1.5,8 fov48 | adm,ATOM | 61.00s
// final1 | "Karena kadang, ide paling gila..." → Opa | opa · glide | - | HOSTCAM() | Opa | -
// final2 | "justru hampir berhasil." → Opa | opa | - | O(Z,[3.3,1.85,12.2],[3.25,1.85,12.0],[2.95,1.95, fov36 | Opa | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[[0,'h1'],[A('pakai'),'h2'],
  [A('tahun',1),'y42'],[A('seorang'),'dentist'],[A('menulis'),'letter'],[A('gedung'),'gov'],[A('idenya',1),'idea'],[A('bom',1),'strap'],[A('jutaan'),'swarm'],[A('lalu',1),'drop'],
  [A('kota-kota'),'plan'],[A('kelelawar',3),'roof'],[A('lalu',2),'burnplan'],[A('anehnya'),'odd'],[A('disetujui'),'stamp'],[A('kelelawar',4),'cave'],[A('didinginkan'),'cool'],[A('dimasukkan'),'tray'],[A('cetakan'),'ice'],
  [A('mei'),'y43'],[A('uji'),'test'],[A('beberapa'),'loose'],[A('mereka'),'fly'],[A('lalu',4),'hide'],[A('tangki'),'tank'],[A('barak'),'barrack'],[A('untungnya'),'ignite'],[A('sialnya'),'sial'],[A('yang',2),'burn'],
  [A('bayangkan'),'dog'],[A('menangkap'),'thief'],[A('malah'),'bite'],[A('proyeknya'),'navy'],[A('proyek',1),'xray'],[A('tes'),'mock'],[A('tahun',2),'y44'],[A('dibatalkan'),'cancel'],[A('proyek',2),'atom'],
  [A('karena'),'final1'],[A('justru'),'final2'],[END+5,'end']];
const FLASH_FWD=['h1']; // hook = klimaks: pangkalan sendiri terbakar oleh kelelawar
const HOST_SHOTS=['h2','idea','odd','sial','dog','thief','bite','final1','final2'];
const GLIDE={letter:0.8,burnplan:0.8,odd:0.8,tray:0.8,loose:0.8,hide:0.8,tank:0.8,ignite:0.8,sial:0.8,dog:0.8,bite:0.8,xray:0.8,cancel:0.8,final1:0.8};
CAP_HIDE.push([A('tahun',1),A('1942',1,true)],[A('disetujui'),A('disetujui',1,true)],[A('proyek',1),A('rei',1,true)]);
const DIPS=[[A('tahun',1),'#0b0d14',.22],[A('mei'),'#0b0d14',.22],[A('tahun',2),'#000000',.22]];
const IRIS=[[A('bayangkan'),.5],[A('karena'),.5]];
const FLASHES=[[A('membakar',2)-.1,.25,.35]];
const IMPACTS=[[.05,.05],[A('pakai'),.05],[t_hookEnd,.04],[A('disetujui'),.07],[A('lepas'),.05],[A('membakar',2),.08],[A('sendiri',2),.06],[A('sandal'),.06],[A('dibatalkan'),.08],[A('atom'),.05]];
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'desert',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],a[1],o.z+a[2]],[o.x+b[0],b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],l[1],o.z+l[2])};const Z=V(0,0,0);
  const HOSTCAM=()=>{O(Z,[3.9,1.8,14.4],[3.8,1.8,14.0],[3.5,2.0,8.4]);r.dof=.35;r.focus=V(2.7,1.6,9)};
  switch(s.id){
    case 'h1': O(Z,[-3,2.2,16],[1,2.8,14],[0,3.4,-4]);r.pb='dusk';r.fov=50;r.creep=0;break;
    case 'h2': O(Z,[1.4,2.2,14.2],[1.2,2.2,13.8],[1.9,2.0,7]);r.pb='dusk';r.fov=46;r.dof=.6;r.focus=V(lerp(-1.2,1.6,p),2.9,lerp(2,10.4,p));break;
    case 'y42': O(GB,[-12,3,34],[-10,3.2,31],[0,7,0]);r.fov=48;r.creep=0;break;
    case 'dentist': O(DO,[-1.6,1.6,4.6],[-1.4,1.6,4.2],[.4,1.4,-.6]);r.preset=0;r.fov=42;break;
    case 'letter': O(DO,[-2.2,1.85,3.8],[-2.2,1.85,3.5],[-2.2,1.8,.9]);r.preset=0;r.fov=40;r.creep=.004;break;
    case 'gov': O(GB,[4,2.2,28],[3,2.6,25],[0,4.6,0]);r.fov=46;break;
    case 'idea': HOSTCAM();break;
    case 'strap': O(DO,[-1.3,1.55,2.9],[-1.4,1.5,2.6],[-2.5,1.15,.6]);r.preset=0;r.fov=36;r.creep=.005;r.dof=.6;r.focus=V(DO.x-2.5,1.1,.6);break;
    case 'swarm': O(Z,[0,1.5,18],[0,1.6,17],[0,20,-14]);r.pb='dusk';r.fov=56;r.creep=0;break;
    case 'drop': {const b=V(DS.x+(t-s.t0)*9,DS.y,DS.z);const tr=A('lepaskan')-.5,e=Math.max(0,t-tr);const cp=V(DS.x+(tr-s.t0)*9+e*6,DS.y-1.4-e*e*3,DS.z);r.pos=b.clone().add(V(-4,-5,18));r.look=b.clone().lerp(cp,.6);r.pb='dusk';r.fov=50;r.creep=0;break}
    case 'plan': O(Z,[3.45,2.3,9.8],[3.4,2.15,9.4],[3.4,.95,7.2]);r.fov=40;break;
    case 'roof': O(Z,[3.75,1.75,8.75],[3.7,1.7,8.5],[3.4,.98,7.2]);r.fov=40;r.creep=.003;break;
    case 'burnplan': O(Z,[3.1,1.65,8.6],[3.15,1.6,8.4],[3.4,.98,7.2]);r.fov=38;break;
    case 'odd': HOSTCAM();break;
    case 'stamp': O(Z,[3.55,1.75,8.6],[3.5,1.7,8.4],[3.4,.95,7.2]);r.fov=40;break;
    case 'cave': O(CV,[-6,3,24],[-5,3.2,22],[0,4,-2]);r.pb='dusk';r.preset=.6;r.fov=48;break;
    case 'cool': O(Z,[3.6,1.7,8.6],[3.55,1.66,8.4],[3.4,1.02,7.2]);r.fov=40;break;
    case 'tray': O(V(-13,0,13),[3.2,2.6,3.8],[2.8,2.4,3.4],[0,1.4,0]);r.fov=40;break;
    case 'ice': O(Z,[3.5,1.8,8.7],[3.45,1.75,8.45],[3.45,.95,7.2]);r.fov=40;break;
    case 'y43': O(Z,[-10,4,26],[-8,4,23],[0,4.6,-4]);r.fov=48;r.creep=0;break;
    case 'test': O(Z,[4.4,1.9,11.6],[4.1,1.9,11],[.4,1.3,1.6]);r.fov=44;break;
    case 'loose': O(Z,[2.6,1.3,7.4],[2.3,1.5,6.8],[0,1.9,1]);r.fov=48;r.creep=0;break;
    case 'fly': O(Z,[6,3,9],[4,3.4,8],[-5,2.6,-1]);r.fov=48;r.creep=0;break;
    case 'hide': O(Z,[-1,1.6,7],[-1.4,1.6,6.2],[-6,1.4,-2]);r.fov=44;break;
    case 'tank': O(Z,[-3.6,1.1,4.6],[-3.9,1.05,4.2],[-7,.6,-2.2]);r.fov=40;r.creep=.004;break;
    case 'barrack': O(Z,[9.2,1.6,2.4],[9.0,1.7,2.0],[7,3,-3.6]);r.fov=42;break;
    case 'ignite': O(Z,[-1,1.8,9],[-.6,2,8],[-6,2.4,-2.4]);r.pb='dusk';r.preset=lerp(.3,1,sp);r.fov=44;break;
    case 'sial': HOSTCAM();r.pb='dusk';break;
    case 'burn': O(Z,[0,3,20],[-1,3.6,18],[0,3,-3]);r.pb='dusk';r.fov=50;r.creep=0;r.roll=-3;break;
    case 'dog': case 'thief': case 'bite': O(Z,[3.5,1.6,14.0],[3.45,1.6,13.6],[3.4,1.2,8.4]);r.pb='dusk';r.fov=40;break;
    case 'navy': O(Z,[14.6,1.7,14.4],[14.4,1.7,14],[12.4,1.5,8.6]);r.fov=48;r.preset=.4;break;
    case 'xray': O(Z,[12.9,1.8,13.4],[12.85,1.8,13.0],[12.5,1.55,8.4]);r.fov=40;r.preset=.4;break;
    case 'mock': O(MV,[10,3,18],[8,3.4,16],[2,2,0]);r.fov=46;r.creep=0;break;
    case 'y44': O(Z,[0,3,22],[0,3.4,20],[0,5,-4]);r.preset=.4;r.fov=48;r.creep=0;break;
    case 'cancel': case 'atom': O(Z,[13.2,1.9,14.8],[13.15,1.9,14.4],[12.5,1.5,8.4]);r.fov=48;r.preset=.4;break;
    case 'final1': HOSTCAM();r.preset=.4;break;
    case 'final2': O(Z,[3.3,1.85,12.2],[3.25,1.85,12.0],[2.95,1.95,9.0]);r.fov=36;r.creep=.004;r.preset=.4;break;
    default: O(Z,[3.6,1.9,14],[8,6,24],[1,2,0]);r.preset=.4;r.fov=46;r.creep=0;
  }
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}

// Narasi → Layar (STANDAR 001)
const BX=(a,b)=>()=>[a,b];
const SUBJ={
  h1:{say:'membakar',at:BX([-6,0,-10],[6,7,2])}, y42:{say:'1942',at:subjBox(Y.y42)}, dentist:{say:'dokter',at:subjBox(chair)}, letter:{say:'surat',at:subjBox(letterCard)}, gov:{say:'gedung',at:subjBox(gov)},
  strap:{say:'api',at:subjBox(heroBat)}, swarm:{say:'jutaan',at:subjBox(swarmG)}, drop:{say:'lepaskan',at:subjBox(bomber)}, plan:{say:'kota-kota',at:subjBox(TOWNM)}, roof:{say:'atap-atap',at:subjBox(TOWNM)}, burnplan:{say:'terbakar',at:subjBox(TOWNM)},
  stamp:{say:'disetujui',at:subjBox(stamp)}, cave:{say:'gua',at:BX([CV.x-6,0,CV.z-6],[CV.x+6,8,CV.z+2])}, cool:{say:'didinginkan',at:subjBox(icebox)}, tray:{say:'dimasukkan',at:subjBox(can)}, ice:{say:'cetakan',at:BX([3.3,.9,7.05],[3.6,1.05,7.35])},
  y43:{say:'mei',at:BX([-6,0,-8],[6,6,0])}, test:{say:'karlsbed',at:subjBox(boss)}, loose:{say:'lepas',at:subjBox(tank)}, fly:{say:'terbang',at:subjBox(tank)}, hide:{say:'bersembunyi',n:2,at:subjBox(tank)}, tank:{say:'tangki',at:subjBox(tank)},
  barrack:{say:'barak',at:BX([5,0,-6],[10,4,-1])}, ignite:{say:'terbukti',at:subjBox(tank)}, burn:{say:'terbakar',n:2,at:BX([-6,0,-6],[6,6,2])}, navy:{say:'angkatan',at:subjBox(adm)}, xray:{say:'eks',at:subjBox(Y.xr)},
  mock:{say:'tes',at:BX([MV.x-6,0,MV.z-6],[MV.x+6,6,MV.z+6])}, y44:{say:'1944',at:BX([-6,0,-8],[6,6,0])}, cancel:{say:'dibatalkan',at:subjBox(adm)}, atom:{say:'atom',at:subjBox(adm,ATOM)},
};
// QA_OK — ditinjau 6 Des 2026 (contact sheet + frame CAM): temuan qa-clip ini sengaja/positif palsu.
//   PROP/CHAR = kotak-batas grup yang bertumpuk (deret kendaraan, bangunan latar, benda di dalam tenda/ruang, benda parkir di y −200)
//   CAM = kamera di dalam kotak-batas grup besar (interior sengaja: tenda, kabin, terowongan; atau grup latar), frame dicek bersih
//   EDGE = figuran di tepi frame pada shot rapat, bukan subjek
const QA_OK={'*':["PROP Group@0,0,1 × bat@0,0,1", "PROP Group@17,0,3 × desk@13,0,8", "PROP Group@7,0,-6 × bat@0,4,-8", "PROP Group@7,0,-6 × bat@1,4,-8", "PROP Group@7,0,-6 × bat@6,3,-3", "PROP Group@7,0,-6 × bat@6,3,-4", "PROP Group@7,0,-6 × bat@7,3,-4", "PROP Group@7,0,-6 × bat@8,3,-4", "PROP Mesh@0,0,0 × bat@-0,2,89", "PROP Mesh@0,0,0 × bat@-1,2,89", "PROP Mesh@0,0,0 × bat@2,2,89", "PROP bat@-0,5,93 × bat@-0,4,93", "PROP bat@-1,5,-1 × bat@-2,5,-0", "PROP bat@-10,1,-3 × bat@-10,1,-3", "PROP bat@-2,2,-3 × bat@-3,2,-1", "PROP bat@-2,4,-2 × bat@-1,4,-3", "PROP bat@-2,5,-1 × bat@-2,5,-1", "PROP bat@-2,5,-2 × bat@-1,5,-3", "PROP bat@-2,5,-2 × bat@-2,5,-3", "PROP bat@-3,5,-1 × bat@-2,5,-1", "PROP bat@-3,5,-1 × bat@-3,5,-1", "PROP bat@-3,5,-2 × bat@-2,6,-3", "PROP bat@-3,6,-2 × bat@-2,6,-3", "PROP bat@-3,6,-2 × bat@-3,5,-2", "PROP bat@-4,2,-5 × bat@-6,2,-5", "PROP bat@-4,5,-2 × bat@-4,4,-2", "PROP bat@-4,5,-2 × bat@-5,4,-1", "PROP bat@-6,1,-2 × bat@-6,1,-2", "PROP bat@-6,1,-2 × bat@-7,1,-3", "PROP bat@-6,1,-3 × bat@-6,1,-3", "PROP bat@-7,1,-3 × bat@-7,1,-3", "PROP bat@-8,1,-3 × bat@-8,1,-4", "PROP bat@0,4,92 × bat@0,4,91", "PROP bat@0,7,98 × bat@-0,7,98", "PROP bat@6,3,-4 × bat@6,3,-4", "PROP bat@8,3,-4 × bat@8,3,-4", "PROP fuelTank@-7,0,-3 × bat@-10,1,-3", "PROP fuelTank@-7,0,-3 × bat@-10,1,-4", "PROP fuelTank@-7,0,-3 × bat@-2,2,-3", "PROP fuelTank@-7,0,-3 × bat@-3,2,-1", "PROP fuelTank@-7,0,-3 × bat@-3,2,-2", "PROP fuelTank@-7,0,-3 × bat@-3,2,-3", "PROP fuelTank@-7,0,-3 × bat@-3,3,-2", "PROP fuelTank@-7,0,-3 × bat@-4,1,-3", "PROP fuelTank@-7,0,-3 × bat@-4,2,-1", "PROP fuelTank@-7,0,-3 × bat@-4,2,-2", "PROP fuelTank@-7,0,-3 × bat@-4,2,-3", "PROP fuelTank@-7,0,-3 × bat@-4,2,-5", "PROP fuelTank@-7,0,-3 × bat@-4,3,-2", "PROP fuelTank@-7,0,-3 × bat@-4,3,-3", "PROP fuelTank@-7,0,-3 × bat@-5,1,-3", "PROP fuelTank@-7,0,-3 × bat@-5,1,-4", "PROP fuelTank@-7,0,-3 × bat@-5,2,-2", "PROP fuelTank@-7,0,-3 × bat@-5,2,-3", "PROP fuelTank@-7,0,-3 × bat@-5,3,-2", "PROP fuelTank@-7,0,-3 × bat@-6,1,-2", "PROP fuelTank@-7,0,-3 × bat@-6,1,-3", "PROP fuelTank@-7,0,-3 × bat@-6,2,-2", "PROP fuelTank@-7,0,-3 × bat@-6,2,-3", "PROP fuelTank@-7,0,-3 × bat@-7,1,-2", "PROP fuelTank@-7,0,-3 × bat@-7,1,-3", "PROP fuelTank@-7,0,-3 × bat@-8,1,-2", "PROP fuelTank@-7,0,-3 × bat@-8,1,-3", "PROP fuelTank@-7,0,-3 × bat@-8,1,-4", "PROP fuelTank@-7,0,-3 × bat@-9,1,-3", "PROP fuelTank@-7,0,-3 × bat@-9,1,-4"],
  loose:["EDGE char:gi"]};
// LIGHT_FIX — cahaya terbaca per shot (tools/qa-light.mjs --fix): key = lampu lembut dari kamera, exp = pengali eksposur
const LIGHT_FIX={cave:{key:1.4,exp:1},cancel:{key:0.8,exp:1}};
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.whoosh(w);S.thud(w+.3,.8)}],[A('pakai'),(S,w)=>{S.squawk(w);S.whoosh(w+.2)}],[t_hookEnd-.05,(S,w)=>S.whoosh(w)],[A('1942'),(S,w)=>S.timpani(w)],[A('menulis'),(S,w)=>S.scrape(w,.6)],
  [A('idenya',1),(S,w)=>S.pop(w)],[A('bom',1),(S,w)=>S.click(w)],[A('jutaan'),(S,w)=>{S.squawk(w);S.squawk(w+.15);S.squawk(w+.3)}],[A('lepaskan'),(S,w)=>S.whoosh(w)],[A('kota-kota'),(S,w)=>S.pop(w)],
  [A('terbakar',1),(S,w)=>S.whoosh(w)],[A('disetujui'),(S,w)=>{S.thud(w,.9);S.clang(w,700,.3)}],[A('gua'),(S,w)=>S.squawk(w)],[A('tidur'),(S,w)=>S.pop(w)],[A('bersusun'),(S,w)=>S.creak(w,.5)],
  [A('1943'),(S,w)=>S.timpani(w)],[A('lepas'),(S,w)=>{S.creak(w-.3,.4);S.squawk(w);S.squawk(w+.2)}],[A('terbang'),(S,w)=>S.whoosh(w)],[A('tangki'),(S,w)=>S.pop(w)],[A('barak'),(S,w)=>S.pop(w)],
  [A('membakar',2)-.1,(S,w)=>{S.thud(w,1);S.timpani(w+.05)}],[A('sialnya'),(S,w)=>S.whoosh(w)],[A('terbakar',2),(S,w)=>{S.thud(w,.8);S.wail(w+.2,1.6,.4)}],[A('bayangkan'),(S,w)=>S.pop(w)],[A('menggigit'),(S,w)=>S.squawk(w)],
  [A('eks',1),(S,w)=>S.pop(w)],[A('efektif'),(S,w)=>{S.thud(w,.7);S.beep(w+.1,1500)}],[A('1944'),(S,w)=>S.timpani(w)],[A('dibatalkan'),(S,w)=>{S.thud(w,1);S.clang(w,300,.6)}],[A('atom'),(S,w)=>S.timpani(w)],[A('karena')-.15,(S,w)=>S.whoosh(w)],
  /*explainer-sfx*/...[[A('kota-kota')+.1,(S,w)=>S.pop(w,.6)],[A('kelelawar',3),(S,w)=>{S.squawk(w,.5);S.squawk(w+.3,.4)}],[A('disetujui'),(S,w)=>S.stamp(w)],[A('tidur'),(S,w)=>S.hum(w,1.6,.3)],[A('es'),(S,w)=>S.tick(w,6,.4)],[A('bayangkan')+.5,(S,w)=>S.dog(w)],[A('malah'),(S,w)=>{S.dog(w,.8);S.growl(w+.4)}],[A('proyek',1),(S,w)=>S.paper(w)],[A('dibatalkan'),(S,w)=>S.stamp(w)]].filter(e=>e[0]>.3),
];
/* ambience beds per location (camera position → set) */
function ambBeds(t){let p;try{p=rig(t).pos}catch(e){return {wind:.45,birds:.2}}if(!p)return {wind:.45,birds:.2};if(p.y>25)return {wind:.6};const R=[[DO,9,{room:.4,clock:.3}],[GB,40,{city:.3,birds:.3}],[CV,30,{tunnel:.5,wind:.2}],[MV,25,{wind:.4,birds:.15}]];for(const [c,r,b] of R){const dx=p.x-c.x,dz=p.z-c.z;if(dx*dx+dz*dz<r*r)return b}return {wind:.45,birds:.2}}
function ambience(t){const a=ambience0(t)||{};return{...a,beds:{...ambBeds(t),...(a.beds||{})}}}
function ambience0(t){return{engine:0,strain:0}}
//@@UPDATE
  const shS=shotAt(t),ltS=t-shS.t0;
  _fN=0;_sN=0;FLM.forEach(m=>m.visible=false);SMK.forEach(m=>m.visible=false);
  // fires: hook, ignition, burning base
  const ig=A('membakar',2)-.1;const burning=sid==='h1'||sid==='h2'||(t>=ig&&['ignite','sial','burn','dog','thief','bite'].includes(sid));const fk=sid==='ignite'?clamp((t-ig)/1.2):1;
  fireL.forEach((l,i)=>l.intensity=burning?(60+Math.sin(t*17+i)*14)*fk:0);
  if(burning)FIRES.forEach((p,i)=>fire(p,t,(i<2?1.4:1.2)*fk,i));
  if(sid==='mock'&&t>A('efektif')-.2){fire(V(MV.x,3.6,MV.z),t,1.1,1);fire(V(MV.x+9,3.2,MV.z+4),t,1,2)}
  underL.intensity=['tank','hide','ignite'].includes(sid)?25:0;eaveL.intensity=sid==='barrack'?25:0;
  // crate lid
  crate.userData.lid.rotation.x=sid==='loose'?-Math.min(1.9,(t-shS.t0)*3):sid==='test'?0:-1.9;
  // canister
  can.userData.open(sid==='tray'?smoother(seg(t,shS.t0+.3,shS.t0+1.4)):0);
  // hero bat
  heroBat.visible=['h2','strap'].includes(sid);if(heroBat.visible){if(sid==='h2'){const k=seg(t,shS.t0,shS.t1);heroBat.position.set(lerp(-1.2,1.6,k),lerp(3.2,2.7,k),lerp(2,10.4,k));heroBat.rotation.set(0,-Math.PI/2-.25,Math.sin(t*3)*.1);heroBat.scale.setScalar(4)}
    else{heroBat.position.set(DO.x-2.45,1.2,DO.z+.75);heroBat.rotation.set(0,-2.0,0);heroBat.scale.setScalar(1.15)}heroBat.userData.flap(sid==='h2'?Math.sin(t*22)*.7:.35+Math.sin(t*5)*.1)}
  // bats per shot
  BATS.forEach(b=>b.visible=false);
  const flyB=(i,b,p,yaw)=>{b.visible=true;b.scale.setScalar(['h1','burn','sial','ignite','drop'].includes(sid)?2.2:1.4);b.userData.wings.forEach(w=>w.scale.set(1,1,1));b.position.copy(p);b.rotation.set(0,yaw,Math.sin(t*4+i)*.15);flapB(b,Math.sin(t*20+i*1.7)*.8)};
  const hang=(i,b,p)=>{b.visible=true;b.scale.setScalar(2.2);b.position.copy(p);b.rotation.set(0,i,-Math.PI/2+.1);flapB(b,.15);b.userData.wings.forEach(w=>w.scale.set(.7,1,.28));b.position.y+=Math.sin(t*2+i)*.02};
  if(['h1','burn','ignite','sial'].includes(sid)){BATS.forEach((b,i)=>{const r=rng(i+3);const ri=r(),a=t*(.6+ri*.6)+i;const c=FIRES[i%3];if(sid==='ignite'&&t<ig){hang(i,b,V(-7+(r()-.5)*6,.55,-3+(r()-.5)*1.6));return}flyB(i,b,V(c.x+Math.cos(a)*(3+ri*4),c.y+1+Math.sin(a*1.3)*2,c.z+Math.sin(a)*(3+ri*4)),-a)})}
  if(sid==='drop'||sid==='cave'||sid==='loose'||sid==='fly'){BATS.forEach((b,i)=>{const r=rng(i+11);const ri=r(),rj=r();let p;
    if(sid==='drop'){const o=dropCan.position;const k=clamp((t-A('lepaskan'))*1.2);if(k<=0)return;p=V(o.x+(ri-.5)*14*k,o.y-(rj*6*k),o.z+(r()-.5)*14*k)}
    else if(sid==='cave'){const ph=((t*.35+ri)%1);p=V(CV.x+(rj-.5)*5+Math.sin(ph*6+i)*ph*6,1.8+ph*9,CV.z-2+ph*16)}
    else if(sid==='loose'){const k=clamp((t-A('lepas')+.4)*.8-ri*.4);if(k<=0)return;p=V((rj-.5)*1.4+Math.sin(i+t)*k*4,1+k*5+ri*2,1+(r()-.5)*k*6)}
    else{const k=seg(t,shS.t0,shS.t1);p=V(lerp(1,-6,k)+(ri-.5)*5,lerp(5,2.5,k)+rj*2,lerp(-.5,-2,k)+(r()-.5)*3)}
    flyB(i,b,p,sid==='cave'?Math.PI/2+(ri-.5):-Math.PI/2+ri)})}
  if(sid==='hide'){BATS.forEach((b,i)=>{const r=rng(i+21);const k=clamp(seg(t,shS.t0,shS.t1)*1.4-r()*.4);const a=V(-1+(r()-.5)*4,3.5+r()*2,-1.5+(r()-.5)*2),bb=V(-7+(r()-.5)*6,.55,-3+(r()-.5)*1.6);if(k>=1)hang(i,b,bb);else flyB(i,b,a.lerp(bb,k),Math.PI*.8)})}
  if(sid==='tank'){BATS.forEach((b,i)=>{const r=rng(i+21);if(i<22)hang(i,b,V(-7+(r()-.5)*6,.55,-3+(r()-.5)*1.6))})}
  if(sid==='barrack'){BATS.forEach((b,i)=>{const r=rng(i+41);if(i<20)hang(i,b,V(7+(r()-.5)*11,3.1,-6+2.25+r()*.3))})}
  // swarm (jutaan) — alternating flap frames
  swarmG.visible=sid==='swarm';if(swarmG.visible){const f=Math.floor(t*14)%2;swa.visible=!!f;swb.visible=!f;swarmG.position.set(-20+ltS*6,24,-20)}
  // drop sky
  bomber.visible=dropCan.visible=sid==='drop';if(bomber.visible){const k=t-shS.t0;bomber.position.set(DS.x+k*9,DS.y,DS.z);bomber.rotation.set(0,0,0);const tr=A('lepaskan')-.5;const e=Math.max(0,t-tr);
    dropCan.position.set(DS.x+(tr-shS.t0)*9+e*6,DS.y-1.4-e*e*3,DS.z);dropCan.rotation.z=-e*.4;dropCan.userData.open(clamp((t-A('lepaskan'))*2))}
  // characters
  [dent,boss,gi1,...gis,adm].forEach(c=>c.visible=false);
  const put=(c,x,z,st)=>{c.visible=true;c.position.set(x,0,z);billboardY(c);shadowAt(x,z);if(st)redraw(c,{...st,blink:st.blink??blinkAt(t+x)})};
  if(sid==='dentist')put(dent,DO.x-.6,DO.z+.6,{expr:'grin',armR:[1.6,.4],handR:'point',armL:[1.2,.6],handL:'open',talk:0});
  if(sid==='letter')put(dent,DO.x-3.3,DO.z+1.2,{expr:'smirk',armR:[1.2,.9],handR:'fist',look:1});
  if(sid==='test'){put(boss,1.8,2.6,{expr:'stern',armR:[1.6,.5],handR:'point',look:-1});put(gi1,-1.2,2.2,{expr:'worried',armL:[1.4,1.4]})}
  if(sid==='loose'||sid==='fly')put(gi1,-1.6,1.8,{expr:'shock',armL:[2.6,.3],armR:[2.6,.3],handL:'open',handR:'open'});
  if(sid==='burn'){[[-2,6],[2.4,7],[5,5.4],[-4.6,5]].forEach(([x,z],i)=>{const c=i?gis[i-1]:gi1;const run=Math.sin(t*9+i)*.3;put(c,x+Math.sin(t*1.5+i)*1.5,z,i?null:{expr:'shock',armL:[2.6,.3],armR:[2.6,.3],handL:'open',handR:'open'})});put(boss,1,4,{expr:'shock',armL:[2.8,.2],armR:[2.8,.2]})}
  if(sid==='cave'){put(gi1,CV.x-3,CV.z+5,{expr:'worried',armL:[2.4,1.4],armR:[2.4,1.4],handL:'open',handR:'open'})}
  if(['navy','xray','cancel','atom'].includes(sid))put(adm,11.9,8.9,{expr:sid==='cancel'?'stern':'smirk',armR:[1.5,.5],handR:'point',look:1,talk:speaking(t)?+(.3+.6*Math.abs(Math.sin(t*13))).toFixed(1):0});
  // cards
  const show=(card,on,pos,t0,base=1,st)=>{card.visible=on;if(!on)return;card.position.copy(pos);billboardY(card);popCard(card,t,t0,base);if(st)redraw(card,st)};
  show(letterCard,sid==='letter',V(DO.x-2.2,1.0,DO.z+.9),shS.t0,1,{k:+seg(t,shS.t0,A('putih')).toFixed(2)});
  envCard.visible=sid==='gov';if(envCard.visible){const k=seg(t,shS.t0,shS.t1);envCard.position.set(GB.x+lerp(-6,0,k),lerp(4,3,k),GB.z+lerp(20,9,k));envCard.rotation.set(0,0,Math.sin(t*6)*.2);envCard.scale.setScalar(1+Math.sin(t*9)*.05)}
  const CP=V(3.3,1.0,7.6);
  {const st=['plan','roof','burnplan','stamp','cool','ice'].includes(sid);MT.visible=st;if(st){const tw=['plan','roof','burnplan'].includes(sid);TOWNM.visible=tw;MB.forEach((b,i)=>{const k=sid==='plan'?0:smoother(clamp((t-A('kelelawar',3)-i*.08)/.5));b.visible=tw&&k>0;if(b.visible){const p=ROOFS[i];b.position.set(p.x+(1-k)*.4,p.y+(1-k)*.5+.01,p.z+(1-k)*.2);b.rotation.y=t*2*(1-k)}});
     MFIRE.forEach((f,i)=>{const k=clamp((t-A('terbakar')-i*.05)/.3);f.visible=sid==='burnplan'&&k>0;if(f.visible)f.scale.set(1,Math.max(.01,k*(1+.3*Math.sin(t*18+i*2))),1)});mFireL.intensity=sid==='burnplan'?2.5*clamp((t-A('terbakar'))/.4):0;
     doc.visible=stamp.visible=sid==='stamp';const sk=smoother(seg(t,A('disetujui')-.35,A('disetujui'))),su=smoother(seg(t,A('disetujui')+.25,A('disetujui')+.6));stamp.position.set(.02,lerp(1.25,.91,sk)+su*.3,.08);mInk.visible=sid==='stamp'&&t>A('disetujui');
     icebox.visible=sid==='cool';IBATS.forEach((b,i)=>b.position.y=1.12+Math.sin(t*2+i)*.005);tray.visible=mCan.visible=sid==='ice';tray.children.forEach((b,i)=>{if(b.name==='tb')b.visible=t>A('es')-.3+i*.02})}
   pop3D(Y.ok,t,A('disetujui'),MT.localToWorld(V(0,1.3,0)).toArray(),.09,0,sid==='stamp');pop3D(Y.zz,t,A('tidur'),MT.localToWorld(V(.1,1.4,0)).toArray(),.08,0,sid==='cool')}
  {const on=['dog','thief','bite'].includes(sid);DOG.visible=on;if(on){const bk=smoother(seg(t,A('malah')-.1,A('malah')+.5));DOG.position.set(lerp(3.75,3.35,bk),0,lerp(8.6,9.35,bk));DOG.rotation.y=lerp(.3,2.2,bk);const hd=DOG.getObjectByName('head');hd.rotation.set(bk*Math.sin(t*16)*.35,0,-bk*.35);DOG.getObjectByName('tail').rotation.x=Math.sin(t*(sid==='dog'?8:14))*.6;
     const sd=DOG.getObjectByName('sandal');if(bk>.5){hd.add(sd);sd.position.set(.2,-.06,0);sd.rotation.set(0,0,.3)}else{DOG.add(sd);sd.position.copy(DOG.worldToLocal(SANDAL0.clone()));sd.rotation.set(0,-DOG.rotation.y+.5,0)}
     const th=sid!=='dog';boss.visible=false;if(th){const k=seg(t,A('menangkap'),shS.t1+1.5);put(gi1,lerp(4.3,5.6,k),6.9,{expr:'smirk',armL:[2.3,1.2],armR:[2.3,1.2],handL:'open',handR:'open',bob:Math.round(Math.sin(t*10)*3)})}}}
  planCard.visible=stampCard.visible=coolCard.visible=iceCard.visible=false;
  dogCard.visible=false;
  folderCard.visible=atomCard.visible=false;
  {const on=['xray','cancel','atom'].includes(sid);ADESK.visible=on;if(on){ATOM.visible=sid==='atom';if(ATOM.visible){ATOM.scale.setScalar(Math.max(.01,backOut(clamp((t-shS.t0)/.35))));ATOM.children.forEach((o,i)=>{if(i)o.rotation.z=t*(1.5+i*.4)})}}
   const D=V(13.15,0,8.0);pop3D(Y.xr,t,A('proyek',1),[D.x,1.55,D.z],.13,0,sid==='xray');pop3D(Y.eff,t,A('efektif'),[D.x,1.3,D.z],.11,0,sid==='xray'&&t>A('efektif')-.05);pop3D(Y.cx,t,A('dibatalkan'),[D.x,1.5,D.z],.15,0,sid==='cancel');pop3D(Y.atm,t,A('atom'),[D.x,2.55,D.z],.13,0,sid==='atom')}
  if(sid==='mock'){folderCard.visible=false}
  // Opa
  const showH=HOST_SHOTS.includes(sid);host.visible=showH;hostShadow.visible=showH;
  if(showH){let hp=[2.7,9.0],st={expr:'smirk'};
    if(sid==='idea')st={expr:'grin',armR:[2.4,1.6],handR:'open',armL:[.25,.2],handL:'baton'};
    if(sid==='odd')st={expr:'shock',armL:[2.4,.4],handL:'open',armR:[.25,.2],handR:'baton'};
    if(sid==='sial')st={expr:'deadpan',armR:[.25,.2],handR:'baton'};
    if(sid==='dog')st={expr:'smirk',armL:[1.5,.1],handL:'point',armR:[.25,.2],handR:'baton',look:-1};
    if(sid==='thief')st={expr:'grin',armL:[1.5,.1],handL:'point',armR:[.25,.2],handR:'baton',look:-1};
    if(sid==='bite')st={expr:'shock',armL:[2.4,.4],handL:'open',armR:[.25,.2],handR:'baton',look:-1};
    if(sid==='final1')st={expr:'smirk',armR:[1.4,.5],handR:'open',armL:[.25,.2],handL:'baton'};
    if(sid==='final2')st={expr:'wink',armR:[1.6,1.6],handR:'fist',armL:[.2,.2]};
    const cont=['thief','bite','final2'].includes(sid);const pop=cont?1:backOut((t-shS.t0)/.3);
    host.scale.setScalar(Math.max(.05,pop));host.position.set(hp[0],0,hp[1]);hostShadow.position.set(hp[0]+.12,.08,hp[1]);hostShadow.scale.set(1.1*pop,.42*pop,1);
    const talk=speaking(t)?+(.25+.75*Math.abs(Math.sin(t*15.7))).toFixed(1):0;
    redraw(host,{...st,talk,blink:blinkAt(t+1.7),bob:Math.round(Math.sin(t*3)*3),wind:+(Math.sin(t*1.7)*.8).toFixed(2)});billboardY(host)}
  // 3D text
  pop3D(Y.y42,t,A('1942'),[GB.x,13,GB.z],2.4,0,sid==='y42');
  pop3D(Y.y43,t,A('mei'),[0,7,-6],1.8,0,sid==='y43');
  pop3D(Y.y44,t,A('1944'),[0,7.4,-6],2.2,0,sid==='y44');
