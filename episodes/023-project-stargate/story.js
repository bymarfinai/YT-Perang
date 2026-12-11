// STANDAR 001 + 819: semua tokoh 3D (versi C), termasuk Opa
// 023 — Project Stargate: two decades of US "psychic spies" (c. 1978–1995).
//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
window.OPA_KELUAR=true;   // penutup: setelah narasi selesai Opa berjalan keluar frame (bukan hilang)
window.GERAK_CC=true;   // gerak tokoh CozyClay (assets/gerak, tools/cozyclay): jalan, diam, transisi gestur, aksi — harus DI DALAM //@@SET
const NOTXT=()=>{const g=new THREE.Group();g.userData.noFit=1;return g}; /* teks dibuang demi layar bersih */
const boxPts=(...os)=>{const b=new THREE.Box3();os.forEach(o=>{o.updateMatrixWorld(true);b.expandByObject(o)});const o=[];for(const x of [b.min.x,b.max.x])for(const y of [b.min.y,b.max.y])for(const z of [b.min.z,b.max.z])o.push(V(x,y,z));return o};
const rectPts=(x0,x1,y0,y1,z0,z1)=>{const o=[];for(const x of [x0,x1])for(const y of [y0,y1])for(const z of [z0,z1])o.push(V(x,y,z));return o};
const STD=(c,r=.85,e)=>new THREE.MeshStandardMaterial({color:c,roughness:r,...(e?{emissive:e}:{})});
CINE={light:{sun:1.6,hemi:.5,fill:.85,el:[10,22],exp:1.1},bloom:{amt:.45,th:1},grade:{split:.5,warm:.5,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.6,cool:.4},flash:'#ffe2b0',noHookFlash:true};
ENVOPT={particles:'leaves',birds:3,wind:1,indoor:[[-40,0,9],[40,0,9],[-40,-40,9],[40,-40,9]],clouds:false,_cn:14};
TOWN.forEach(o=>o.visible=false);
makeGround({kind:'meadow',amp:1,hill:18,pads:[[0,0,24],[-40,0,12],[40,0,12],[70,-10,22],[-40,-40,12],[40,-40,12]],tufts:1200,rocks:40,seed:23});
// ---- kursi (dudukan .31 m = tinggi panggul tokoh 3D yang duduk) ----
const SEAT=.31;
const mkChair=(col,x,z,ry=0)=>{const g=new THREE.Group();g.name='chair';const w=STD(col,.8);g.add(mesh(new THREE.BoxGeometry(.46,.05,.42).translate(0,SEAT-.025,0),w));g.add(mesh(new THREE.BoxGeometry(.46,.55,.05).translate(0,SEAT+.27,-.22),w));
  [[-.2,-.18],[.2,-.18],[-.2,.18],[.2,.18]].forEach(([a,b])=>g.add(mesh(new THREE.BoxGeometry(.04,SEAT-.05,.04).translate(a,(SEAT-.05)/2,b),w)));g.position.set(x,0,z);g.rotation.y=ry;g.userData.noclip=1;scene.add(g);return g};
// ---- ruang sesi remote viewing (x=-40): redup, meja + lampu, kursi ----
const RM=V(-40,0,0);const room=makeRoom({pos:RM,w:11,d:9,h:4,wall:'#8a8f86',wains:'#3e3a34',floor:'#4e4640',window:false,lampI:10,lampCol:'#ffd8a0',kit:'mr-023-0'});
const DSC=.78,DT=.807*DSC;const dsk=PK.desk({wood:'#4a3426'});dsk.scale.setScalar(DSC);dsk.position.set(RM.x,0,RM.z-1);scene.add(dsk);
const VW=V(RM.x-.05,0,RM.z-1.66);const chairV=mkChair('#5a4030',VW.x,VW.z+.02);
const dl=new THREE.PointLight('#ffd89a',14,6,1.4);dl.position.set(RM.x-.5,1.5,RM.z-.8);scene.add(dl);
// kertas sketsa: garis tergambar sedikit demi sedikit (k = 0..1 per gambar)
const SK={
  sub:[[[50,330],[90,300],[330,300],[372,322],[330,346],[90,346],[50,330]],[[172,300],[182,250],[240,250],[252,300]],[[214,250],[214,212],[232,212]],[[30,392],[80,380],[130,396],[180,380],[230,396],[280,380],[330,396],[392,382]]],
  house:[[[40,240],[40,150],[110,88],[180,150],[180,240],[40,240]],[[95,240],[95,190],[125,190],[125,240]]],
  ship:[[[228,200],[396,200],[370,244],[252,244],[228,200]],[[312,200],[312,92]],[[312,102],[372,186],[312,186]]],
  mtn:[[[20,520],[120,338],[190,450],[282,296],[400,520]]],
  big:[[[20,500],[130,250],[210,400],[300,180],[400,500]]]};
const drawPaths=(g,paths,k)=>{const segs=[];paths.forEach(p=>{for(let i=1;i<p.length;i++)segs.push([p[i-1],p[i]])});const L=segs.map(([a,b])=>Math.hypot(b[0]-a[0],b[1]-a[1])),tot=L.reduce((a,b)=>a+b,0);let left=tot*k;
  g.beginPath();segs.forEach(([a,b],i)=>{if(left<=0)return;const f=Math.min(1,left/L[i]);g.moveTo(a[0],a[1]);g.lineTo(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f);left-=L[i]});g.stroke()};
const paper=cardMesh(420,560,.36,(g,s)=>{g.fillStyle='#f4efe2';g.fillRect(0,0,420,560);g.strokeStyle='#2a2a32';g.lineWidth=5;g.lineCap='round';g.lineJoin='round';
  g.fillStyle='#2a2a32';g.font='700 22px Poppins, Arial';g.fillText('SESI #'+(s.n||214),20,36);
  if(s.m==='sub')drawPaths(g,SK.sub,s.k||0);
  if(s.m==='three'){drawPaths(g,SK.house,s.k0||0);drawPaths(g,SK.ship,s.k1||0);drawPaths(g,SK.mtn,s.k2||0)}
  if(s.m==='big')drawPaths(g,SK.big,s.k??1);
  if(s.stamp){g.save();g.translate(210,300);g.rotate(-.3);g.strokeStyle='#c0302f';g.lineWidth=8;g.strokeRect(-170,-46,340,92);g.fillStyle='#c0302f';g.font='900 40px Poppins, Arial';g.textAlign='center';g.fillText('TIDAK BERGUNA',0,14);g.restore()}});
paper.visible=false;scene.add(paper);
const env=cardMesh(420,300,.4,(g,s)=>{g.fillStyle='#d8c08a';g.fillRect(0,0,420,300);g.strokeStyle='#8a6a3a';g.lineWidth=6;g.beginPath();g.moveTo(0,0);g.lineTo(210,150);g.lineTo(420,0);g.stroke();g.fillStyle='#c0302f';g.beginPath();g.arc(210,150,26,0,7);g.fill();g.fillStyle='#2a2a32';g.font='800 30px Poppins, Arial';g.fillText('KOORDINAT: 37°N 55°E',30,270)});env.visible=false;env.scale.setScalar(.62);env.name='held-env';env.userData.held=1;scene.add(env);
// ember penampung bocor + tetesan dari langit-langit
const bucket=new THREE.Group();bucket.name='bucket';bucket.add(mesh(new THREE.CylinderGeometry(.17,.13,.3,16,1,true).translate(0,.15,0),new THREE.MeshStandardMaterial({color:'#8a9298',roughness:.4,metalness:.5,side:THREE.DoubleSide})));bucket.add(mesh(new THREE.CylinderGeometry(.13,.13,.01,16).translate(0,.01,0),STD('#6a7278',.5)));
bucket.add(mesh(new THREE.CylinderGeometry(.155,.155,.01,16).translate(0,.22,0),new THREE.MeshStandardMaterial({color:'#6a8aa0',roughness:.1,transparent:true,opacity:.8})));bucket.position.set(RM.x+1.25,0,RM.z-1.3);scene.add(bucket);
const stain=mesh(new THREE.CircleGeometry(.5,20).rotateX(Math.PI/2),new THREE.MeshBasicMaterial({color:'#6a5a40',transparent:true,opacity:.45,depthWrite:false}),false,false);stain.position.set(RM.x+1.25,3.98,RM.z-1.3);scene.add(stain);
// ---- lab Soviet (x=40): subjek berikat kepala berkabel ke mesin ----
const SO=V(40,0,0);makeRoom({pos:SO,w:11,d:9,h:4,wall:'#b9b4a0',wains:'#46423a',floor:'#5a5048',kit:'mr-023-1'});const sdesk=PK.desk({wood:'#3a2a1e'});sdesk.position.set(SO.x+2.4,0,SO.z-3.3);scene.add(sdesk);
const main=PK.mainframe?PK.mainframe():null;if(main){main.position.set(SO.x-3,0,SO.z-3.4);scene.add(main)}
const SJ=V(SO.x-.5,0,SO.z-1.5);const chairS=mkChair('#3a3a3e',SJ.x,SJ.z+.02);
const blinkL=[...Array(6)].map((_,i)=>{const m=mesh(new THREE.SphereGeometry(.035,8,6),new THREE.MeshBasicMaterial({color:i%2?'#ff5040':'#60ff80',toneMapped:false}),false,false);m.position.set(SO.x-3.6+i*.25,1.55,SO.z-1.33);scene.add(m);return m});
const wire=new THREE.Mesh(new THREE.BufferGeometry(),STD('#1c1a18',.6));wire.name='wire';wire.userData.noclip=1;scene.add(wire);
// ---- kantor evaluasi AS (x=-40, z=-40) ----
const OF=V(-40,0,-40);makeRoom({pos:OF,w:10,d:8,h:3.8,wall:'#9aa090',wains:'#4a4438',floor:'#5a4e44',window:true,kit:'mr-023-0'});
const odesk=PK.desk({wood:'#5a3e2a'});odesk.position.set(OF.x,0,OF.z-1.1);scene.add(odesk);const DT2=.807;
const STACKS=[[1.0,-.85],[.78,-.82],[-.62,-.85]].map(([x,z],i)=>{const g=new THREE.Group();g.name='stack';const h=.18+i*.06;g.add(mesh(new THREE.BoxGeometry(.24,h,.32).translate(0,h/2,0),STD('#efe9da',.9)));[.25,.55,.8].forEach(f=>g.add(mesh(new THREE.BoxGeometry(.245,.006,.325).translate(0,h*f,0),STD('#c9c0aa',.9))));g.position.set(OF.x+x,DT2,OF.z+z);g.rotation.y=(i-1)*.08;scene.add(g);return g});
const fileBox=new THREE.Group();fileBox.add(mesh(new THREE.BoxGeometry(.42,.28,.32).translate(0,.14,0),STD('#b8955e',.85)));fileBox.position.set(OF.x+1.6,0,OF.z-1.9);scene.add(fileBox);
// ---- ruang tamu (analogi kunci motor; x=40, z=-40), skala 1:1 ----
const LV=V(40,0,-40);makeRoom({pos:LV,w:9,d:8,h:3.6,wall:'#c9b89a',wains:'#6a4a32',floor:'#7a5a3a',window:true,kit:'mr-023-1'});
const sofa=new THREE.Group();sofa.name='sofa';{const sf=STD('#4a6a8a',.85),sf2=STD('#3c5a78',.85);sofa.add(mesh(new THREE.BoxGeometry(2.2,.22,.9).translate(0,.3,0),sf));sofa.add(mesh(new THREE.BoxGeometry(2.2,.5,.22).translate(0,.62,-.34),sf2));[-1,1].forEach(k=>sofa.add(mesh(new THREE.BoxGeometry(.22,.36,.9).translate(k*1.0,.55,0),sf2)));
  [-.7,0,.7].forEach(x=>sofa.add(mesh(new THREE.BoxGeometry(.66,.08,.62).translate(x,.45,.08),sf)));[[-1,-.36],[1,-.36],[-1,.36],[1,.36]].forEach(([x,z])=>sofa.add(mesh(new THREE.BoxGeometry(.06,.19,.06).translate(x*1.02,.095,z),STD('#2a2522',.6))))}
sofa.position.set(LV.x,0,LV.z-2.9);scene.add(sofa);
const rug=mesh(new THREE.BoxGeometry(2.8,.012,2.0),STD('#8a2a3a',.95));rug.position.set(LV.x,.04,LV.z-1.1);rug.userData.noclip=1;scene.add(rug);
const key=new THREE.Group();key.name='key';{const gm=new THREE.MeshStandardMaterial({color:'#e3bf55',roughness:.3,metalness:.6,emissive:'#3a2a05'});key.add(mesh(new THREE.TorusGeometry(.022,.007,8,16).rotateX(Math.PI/2),gm));key.add(mesh(new THREE.BoxGeometry(.075,.007,.014).translate(.055,0,0),gm));key.add(mesh(new THREE.BoxGeometry(.012,.007,.018).translate(.085,0,.014),gm));
  key.add(mesh(new THREE.BoxGeometry(.05,.016,.03).translate(-.045,0,0),STD('#1c1a18',.5)))}key.position.set(LV.x+.08,.05,LV.z-1.75);key.rotation.y=.5;key.scale.setScalar(2);scene.add(key);   /* di karpet, tepat di depan si "orang pintar" — penonton lihat, dia tidak */
const keyGlint=mesh(new THREE.SphereGeometry(.03,8,6),new THREE.MeshBasicMaterial({color:'#fff2a0',transparent:true,opacity:.0,toneMapped:false}),false,false);keyGlint.position.copy(key.position).add(V(.05,.02,0));scene.add(keyGlint);
const DK=V(LV.x-.45,0,LV.z-1.05);const stool=new THREE.Group();stool.name='stool';{const w=STD('#7a5434',.8);stool.add(mesh(new THREE.BoxGeometry(.34,.04,.26).translate(0,SEAT-.02,-.04),w));[[-.14,-.15],[.14,-.15],[-.14,.07],[.14,.07]].forEach(([a,b])=>stool.add(mesh(new THREE.BoxGeometry(.035,SEAT-.04,.035).translate(a,(SEAT-.04)/2,b),w)))}stool.position.set(DK.x,0,DK.z);stool.rotation.y=.25;scene.add(stool);
// motor bebek diparkir di ruang tamu (kunci kontaknya hilang); depan = +x lokal
const moto=new THREE.Group();moto.name='moto';{const red=STD('#c0302f',.45),blk=STD('#1c1a18',.6),chr=new THREE.MeshStandardMaterial({color:'#c8ccd2',roughness:.25,metalness:.7});
  [-.62,.62].forEach(x=>{moto.add(mesh(new THREE.TorusGeometry(.27,.065,10,24).translate(x,.33,0),blk));moto.add(mesh(new THREE.CylinderGeometry(.1,.1,.06,14).rotateX(Math.PI/2).translate(x,.33,0),chr))});
  moto.add(mesh(new THREE.BoxGeometry(.9,.22,.26).translate(-.12,.6,0),red));moto.add(mesh(new THREE.BoxGeometry(.55,.1,.28).translate(-.28,.78,0),blk));moto.add(mesh(new THREE.BoxGeometry(.3,.35,.22).translate(.33,.62,0).rotateZ(0),red));
  moto.add(mesh(new THREE.CylinderGeometry(.025,.025,.62,8).rotateZ(-.35).translate(.6,.62,0),chr));moto.add(mesh(new THREE.CylinderGeometry(.018,.018,.56,8).rotateX(Math.PI/2).translate(.5,.98,0),chr));
  moto.add(mesh(new THREE.SphereGeometry(.08,12,10).translate(.66,.88,0),new THREE.MeshStandardMaterial({color:'#fff4c0',emissive:'#5a4a10',roughness:.2})));moto.add(mesh(new THREE.BoxGeometry(.3,.06,.24).translate(-.66,.62,0),red));
  moto.add(mesh(new THREE.CylinderGeometry(.04,.05,.5,10).rotateZ(Math.PI/2).translate(-.42,.3,.17),chr));moto.add(mesh(new THREE.CylinderGeometry(.03,.03,.02,10).rotateZ(Math.PI/2).translate(.45,.9,.0),blk))}
moto.position.set(LV.x-1.75,0,LV.z-2.05);moto.rotation.y=-.12;scene.add(moto);
const bubble=new THREE.Group();bubble.name='bubble';bubble.userData.noclip=1;{const wm=new THREE.MeshBasicMaterial({color:'#fbf8f0'}),ink=new THREE.MeshBasicMaterial({color:'#1a1a1a',side:THREE.BackSide});
  const blob=(r,sx,sy,x,y)=>{const m=mesh(new THREE.SphereGeometry(r,20,14).scale(sx,sy,.35),wm,false,false);m.position.set(x,y,0);bubble.add(m);const o=mesh(new THREE.SphereGeometry(r*1.06,20,14).scale(sx,sy,.35),ink,false,false);o.position.set(x,y,-.004);bubble.add(o)};
  blob(.32,1,.72,.0,.0);blob(.15,1,1,-.22,.14);blob(.14,1,1,.24,.12);blob(.05,1,1,-.3,-.32);blob(.03,1,1,-.36,-.42);
  // ikon kunci 2D (gambar tinta) — kloning 3D kunci terbaca sebagai balok coklat
  const k2=cardMesh(260,140,.2,(g)=>{g.clearRect(0,0,260,140);g.lineJoin='round';g.lineCap='round';
    const P=()=>{g.beginPath();g.arc(62,70,38,0,Math.PI*2);g.moveTo(100,70);g.lineTo(232,70);g.moveTo(196,70);g.lineTo(196,102);g.moveTo(222,70);g.lineTo(222,96)};
    P();g.strokeStyle='#0b0b0b';g.lineWidth=34;g.stroke();P();g.strokeStyle='#ffc21a';g.lineWidth=20;g.stroke();
    g.beginPath();g.arc(62,70,14,0,Math.PI*2);g.fillStyle='#fbf8f0';g.fill();g.lineWidth=6;g.strokeStyle='#0b0b0b';g.stroke()});
  k2.position.set(-.04,-.1,.17);redraw(k2,{});k2.name='bkey';bubble.add(k2);
  const q=cardMesh(120,160,.16,(g)=>{g.clearRect(0,0,120,160);g.font='900 140px Poppins, Arial Black';g.textAlign='center';g.textBaseline='middle';g.lineWidth=14;g.strokeStyle='#0b0b0b';g.strokeText('?',60,86);g.fillStyle='#ffd21f';g.fillText('?',60,86)});q.position.set(.26,-.02,.19);redraw(q,{});q.name='bq';bubble.add(q)}
bubble.visible=false;scene.add(bubble);
const incense=new THREE.Group();incense.add(mesh(new THREE.CylinderGeometry(.07,.05,.06,12).translate(0,.06,0),STD('#5a4030',.6)));incense.add(mesh(new THREE.CylinderGeometry(.004,.004,.2,5).translate(0,.16,0),STD('#3a2a1a',.6)));incense.visible=false;
// ---- barak kayu tua (markas, x=70) ----
const BX=V(70,0,-10);const bar=formaBarracks();bar.position.copy(BX);scene.add(bar);
// ---- ±$20 juta = 20 balok uang (100 ikat × $10.000) di atas palet, tersusun satu per satu ----
const PAL=new THREE.Group();PAL.position.set(BX.x-.55,0,BX.z+6.3);PAL.rotation.y=-.3;scene.add(PAL);PAL.visible=false;{const wd=new THREE.MeshStandardMaterial({map:rep(TX.wood,1,1),color:'#9a7a4e',roughness:.85});
 PAL.add(mesh(new THREE.BoxGeometry(1.25,.03,1.0).translate(0,.135,0),wd));[-.5,0,.5].forEach(x=>PAL.add(mesh(new THREE.BoxGeometry(.1,.12,1.0).translate(x,.06,0),wd)))}
const BLK=[...Array(20)].map((_,i)=>{const b=PK.cashBlock({solid:true}),L=i<12?0:1,j=i<12?i:i-12;b.position.set(-.47+(j%4)*.315,.15+L*.113,-.34+Math.floor(j/4)*.34);PAL.add(b);return b});
// hujan di luar barak + tetes bocor di dalam ruang sesi
const RAIN=[...Array(90)].map(()=>{const d=mesh(new THREE.BoxGeometry(.012,.5,.012),new THREE.MeshBasicMaterial({color:'#b8d0e0',transparent:true,opacity:.55}),false,false);d.visible=false;d.userData.noclip=1;scene.add(d);return d});
const DRIP=[...Array(4)].map(()=>{const d=mesh(new THREE.SphereGeometry(.035,8,6).scale(1,1.7,1),new THREE.MeshStandardMaterial({color:'#9ac0d8',roughness:.1,transparent:true,opacity:.85}),false,false);d.visible=false;d.userData.noclip=1;scene.add(d);return d});
// ---- laut dengan "kapal selam baru Soviet" (SY=-200) ----
const SY=-200;const sea=makeSea({pos:V(0,SY,0),color:'#24485e'});const sub=PK.submarine();sub.position.set(0,SY+.2,0);scene.add(sub);
// ---- tokoh (semua 3D) ----
const viewer=char3D('viewer',1.8);scene.add(viewer);const mon=char3D('officer',1.84);scene.add(mon);
const sci=char3D('soviet',1.84);scene.add(sci);const sci2=char3D('engineer',1.8);scene.add(sci2);const subj=char3D('worker',1.78);scene.add(subj);
const eva=[char3D('suit',1.84),char3D('scholar',1.8)];eva.forEach(c=>scene.add(c));
const DUKUN={coat:['#2f4a3a','#203428'],coatLen:560,hat:null,glasses:false,belt:'#c8a040',boots:['#2a2420','#141110'],pockets:false,scarf:null,strap:null};
const dukun=char3D(DUKUN,1.74);scene.add(dukun);const beard=mesh(new THREE.ConeGeometry(40,1,10).rotateX(Math.PI).translate(0,-.5,0),new THREE.MeshStandardMaterial({color:'#f2f0ea',roughness:.9}));beard.position.set(0,-170,58);beard.rotation.x=.18;beard.visible=false;dukun.userData.c3.hat.add(beard);
[viewer,mon,sci,sci2,subj,...eva,dukun].forEach(c=>{c.userData.c3.pose({t:0,st:{}});c.position.set(0,0,0);c.updateMatrixWorld(true);c.userData.ankY=c.userData.c3.legs[0].ft.getWorldPosition(V(0,0,0)).y;c.visible=false});
// ikat kepala berelektroda (anak dari kepala subjek, ikut gerak kepala)
const band=new THREE.Group();band.name='band';{const bm=STD('#2a2a30',.5),cm=STD('#c8ccd2',.3);band.add(mesh(new THREE.TorusGeometry(88,9,8,28).rotateX(Math.PI/2),bm));[-.9,-.3,.3,.9].forEach(a=>band.add(mesh(new THREE.SphereGeometry(16,10,8).translate(Math.sin(a)*88,8,Math.cos(a)*88),cm)))}band.position.y=-42;subj.userData.c3.hat.add(band);
// ---- benda pegangan (posisi dari handPos tiap frame) ----
const mkHeld=(name,build)=>{const g=new THREE.Group();g.name='held-'+name;build(g);g.userData.held=1;g.visible=false;scene.add(g);return g};
const pencil=mkHeld('pencil',g=>{g.add(mesh(new THREE.CylinderGeometry(.006,.006,.15,6).translate(0,.04,0),STD('#e8b830',.6)));g.add(mesh(new THREE.ConeGeometry(.006,.02,6).rotateX(Math.PI).translate(0,-.045,0),STD('#3a3030',.6)));g.rotation.set(.5,0,-.3)});
const clip=mkHeld('clip',g=>{g.add(mesh(new THREE.BoxGeometry(.24,.32,.012),STD('#8a6a44',.8)));g.add(mesh(new THREE.BoxGeometry(.21,.27,.004).translate(0,-.01,.008),STD('#f4efe2',.9)));g.add(mesh(new THREE.BoxGeometry(.08,.03,.02).translate(0,.15,.01),STD('#9aa0a6',.3)))});
const clip2=mkHeld('clip2',g=>{g.add(mesh(new THREE.BoxGeometry(.24,.32,.012),STD('#8a6a44',.8)));g.add(mesh(new THREE.BoxGeometry(.21,.27,.004).translate(0,-.01,.008),STD('#f4efe2',.9)))});
const folder=mkHeld('folder',g=>{g.add(mesh(new THREE.BoxGeometry(.3,.4,.025),STD('#a8322c',.7)));g.add(mesh(new THREE.BoxGeometry(.31,.05,.03).translate(0,.1,0),STD('#e8dcc0',.8)))});
const sheet=mkHeld('sheet',g=>{g.add(mesh(new THREE.BoxGeometry(.24,.32,.008),STD('#f6f2e8',.9)));[.08,.04,0,-.04,-.08].forEach(y=>g.add(mesh(new THREE.BoxGeometry(.17,.008,.002).translate(0,y,.005),STD('#6a6a72',.9))))});
const stamp=mkHeld('stamp',g=>{g.add(mesh(new THREE.CylinderGeometry(.025,.025,.1,10).translate(0,.06,0),STD('#5a3a24',.6)));g.add(mesh(new THREE.SphereGeometry(.035,10,8).translate(0,.12,0),STD('#5a3a24',.6)));g.add(mesh(new THREE.BoxGeometry(.11,.025,.07).translate(0,0,0),STD('#2a2a2a',.6)));g.add(mesh(new THREE.BoxGeometry(.1,.006,.06).translate(0,-.014,0),STD('#c0302f',.6)))});
const boxH=mkHeld('box',g=>{g.add(mesh(new THREE.BoxGeometry(.44,.28,.32),STD('#b8955e',.85)));g.add(mesh(new THREE.BoxGeometry(.46,.03,.34).translate(0,.14,0),STD('#a8854e',.85)))});
const cash=mkHeld('cash',g=>{const b=PK.cashBlock({solid:true});b.scale.setScalar(.55);g.add(b)});
const HELD=[pencil,env,clip,clip2,folder,sheet,stamp,boxH,cash];
const FX=fxPool(24);
Object.assign(Y,{y20:NOTXT(),y70:NOTXT(),sg:makeYear('STARGATE'),y95:NOTXT(),usd:NOTXT(),rv:NOTXT(),tS:NOTXT(),tP:NOTXT(),tK:NOTXT(),mirip:NOTXT()});
makeMist([{c:V(70,0,-120),r:[200,50],n:24,s:[30,60],y:[1,7],op:.3},{c:V(40,0,-60),r:[300,260],n:22,s:[60,120],y:[70,110],op:.45,drift:3}],{seed:23});
// ---- maket target di meja sesi: peta → sketsa "kebetulan mirip" vs pegunungan asli ----
const DM=V(RM.x+.08,DT,RM.z-1);
const tgt=new THREE.Group();tgt.position.copy(DM);scene.add(tgt);tgt.visible=false;
{const c=document.createElement('canvas');c.width=512;c.height=320;const g=c.getContext('2d');g.fillStyle='#3f6f8a';g.fillRect(0,0,512,320);g.fillStyle='#b8a878';g.beginPath();g.moveTo(0,40);g.bezierCurveTo(160,20,240,140,330,110);g.bezierCurveTo(420,80,470,180,512,160);g.lineTo(512,0);g.lineTo(0,0);g.fill();
 g.beginPath();g.moveTo(0,320);g.lineTo(0,250);g.bezierCurveTo(120,210,170,290,260,270);g.lineTo(260,320);g.fill();g.strokeStyle='rgba(40,40,50,.25)';g.lineWidth=1;for(let i=0;i<512;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i,320);g.stroke()}for(let j=0;j<320;j+=32){g.beginPath();g.moveTo(0,j);g.lineTo(512,j);g.stroke()}
 const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tgt.add(mesh(new THREE.BoxGeometry(.9,.012,.56).translate(0,.006,0),[0,1,2,3,4,5].map(i=>i===2?new THREE.MeshStandardMaterial({map:tx,roughness:.9}):new THREE.MeshStandardMaterial({color:'#6a5a44'}))))}
const pinM=new THREE.MeshStandardMaterial({color:'#d8382c',roughness:.4}),PINS=[[-.28,-.15],[.08,-.17],[.25,.15]].map(([x,z])=>{const g=new THREE.Group();g.add(mesh(new THREE.CylinderGeometry(.003,.003,.07,6).translate(0,.035,0),new THREE.MeshStandardMaterial({color:'#bbb'})));g.add(mesh(new THREE.SphereGeometry(.012,10,8).translate(0,.072,0),pinM));g.position.set(x,.012,z);tgt.add(g);return g});
{const hm=new THREE.MeshStandardMaterial({color:'#cdb894'}),rf=new THREE.MeshStandardMaterial({color:'#8a3a2a'});tgt.add(mesh(new THREE.BoxGeometry(.05,.035,.04).translate(-.28,.03,-.08),hm));tgt.add(mesh(new THREE.ConeGeometry(.04,.03,4).rotateY(Math.PI/4).translate(-.28,.062,-.08),rf));
 [0,1].forEach(i=>tgt.add(mesh(new THREE.BoxGeometry(.05,.025,.035).translate(.05+i*.06,.024,-.1),new THREE.MeshStandardMaterial({color:'#8a9088'}))))}
const mSub=PK.submarine();{const b=new THREE.Box3().setFromObject(mSub);const L=b.max.x-b.min.x||1;mSub.scale.setScalar(.14/L)}mSub.position.set(.25,.014,.22);tgt.add(mSub);
const peaks=new THREE.Group();peaks.add(mesh(new THREE.ConeGeometry(.09,.16,5).translate(-.05,.08,0),new THREE.MeshStandardMaterial({color:'#7a8a6a',flatShading:true})));peaks.add(mesh(new THREE.ConeGeometry(.07,.12,5).translate(.08,.06,.02),new THREE.MeshStandardMaterial({color:'#6a7a5a',flatShading:true})));peaks.position.set(DM.x+.18,DT,DM.z+.05);scene.add(peaks);peaks.visible=false;
const yrs=cardMesh(640,360,3.4,(g,s)=>{g.clearRect(0,0,640,360);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.font='900 220px Poppins, Arial Black, sans-serif';g.lineWidth=30;g.strokeStyle='#0b0b0b';g.strokeText(s.n,320,140);g.fillStyle='#ffd21f';g.fillText(s.n,320,140);
  g.font='900 70px Poppins, Arial Black, sans-serif';g.lineWidth=16;g.strokeText('TAHUN',320,305);g.fillStyle='#ffffff';g.fillText('TAHUN',320,305)});yrs.visible=false;scene.add(yrs);
// duduk: tokoh 3D di kursi (paha mendatar, betis tegak, telapak di lantai)
function sitC(c,x,z,st,t,face){putC3(c,x,z,{...st,face:face??0},t,0,true);const C=c.userData.c3;
  C.legs.forEach((l,i)=>{l.th.rotation.set(-1.5,0,(i?-1:1)*.05);l.sh.rotation.x=1.5;l.ft.rotation.x=0});c.updateMatrixWorld(true);
  const fy=C.legs[0].ft.getWorldPosition(V(0,0,0)).y;c.position.y-=fy-c.userData.ankY;
  C.coatM.forEach(mm=>{const pa=mm.geometry.attributes.position,a=pa.array;for(let i=0;i<a.length;i+=3){const y=a[i+1];if(y>=0)continue;a[i+1]=y*.06;a[i+2]+=-y*.78}pa.needsUpdate=true;mm.geometry.computeBoundingSphere()});c.updateMatrixWorld(true)}
//@@STORY
MUSIC_MODE='eerie';PRESET_B='day';
const PROPER=new Set(['amerika','soviet','stargate']);
const FIX={'stargeit':'Stargate','stargeit.':'Stargate.','rimot':'remote','viwing':'viewing','viwing.':'viewing.'};
const t_hookEnd=A('tahun',2);
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "Amerika pernah membayar paranormal..." → 'paranormal' = viewer | flash-forward | eerie,heartbeat | O(VW,[.95,1.55,1.8],[.85,1.5,1.55],[.03,.98,.3]) fov38 | viewer | 1.52s
// h2 | "untuk memata-matai Soviet." → 'memata-matai' = paper | cerita | pen,thud | O(P0,[.05,.42,.36],[.04,.36,.3],[0,0,-.02]) fov36 | paper | 3.20s
// h3 | "Selama dua puluh tahun." → Opa | opa | pop |  | Opa | -
// y70 | "Tahun 70-an, beredar kabar" → 'kabar' = sci,subj | cerita | timpani,radio | FIT(rectPts(SO.x-2.6,SO.x+1.0,0,1.95,SO.z-1.9,S… fov46 | sci,subj | 8.36s
// y70b | "Soviet meneliti kekuatan pikiran." → 'pikiran' = subj | glide | zap | O(SJ,[.75,1.35,1.95],[.62,1.35,1.65],[-.25,1.02, fov40 | subj | 10.32s
// race | "Amerika tak mau ketinggalan." → 'ketinggalan' = mon,eva[0] | cerita | paper,zap | O(OF,[.25,1.55,3.2],[.22,1.55,2.8],[.2,1.2,-.5]) fov42 | mon,eva[0] | 12.16s
// name | "Maka dimulailah program rahasia yang" → 'program' = bar | cerita | steps | O(BX,[-8.2,1.5,11.2],[-6.8,1.45,10],[-4.4,1.6,4. fov46 | bar | 14.16s
// name2 | "belakangan bernama Stargeit." → 'stargate' = Y.sg | glide | - | O(BX,[-6,1.4,12],[-5,1.4,10.5],[0,4,0]) fov46 | Y.sg | -
// concept | "Konsepnya disebut rimot viwing." → Opa | opa | pop |  | Opa | -
// sit | "Seseorang duduk diam di ruangan," → 'duduk' = viewer | cerita | creak,tick | FIT(rectPts(RM.x-1.35,RM.x+.4,0,1.9,RM.z-1.9,RM… | viewer | 20.60s
// env | "diberi koordinat atau amplop tertutup," → 'amplop' = env | glide | paper | A('amplop')-.1,A('tertutup')+.25)),c0=CAM.fit(re fov38 | env | 23.12s
// mind | "lalu mencoba melihat lokasi yang jauh..." → 'melihat' = viewer | cerita | eerie,heartbeat | O(VW,[.6,1.3,1.75],[.45,1.3,1.45],[0,1.12,0]) fov38 | viewer | 25.04s
// mind2 | "dengan pikirannya." → 'pikirannya' = viewer | glide | - | O(VW,[.25,1.25,1.2],[.2,1.25,1.05],[0,1.13,0]) fov36 | viewer | 27.36s
// draw | "Dia menggambar apa yang muncul di kepala:" → 'menggambar' = viewer,paper | cerita | pen | O(VW,[.95,1.62,1.9],[.85,1.6,1.7],[.05,.98,.4]) fov40 | viewer,paper | 28.68s
// draw2 | "bangunan, kapal, pegunungan." → 'kapal' = paper | glide | pen | O(P0,[.02,.4,.3],[.02,.34,.26],[0,0,-.02]) fov36 | paper | 31.92s
// targets | "Para mata-mata pikiran ini diminta mencari" → 'mencari' = tgt | cerita | pop | V(-.04,.05,0)) fov9 | tgt | 35.24s
// targets2 | "sandera, pangkalan rahasia, sampai" → 'pangkalan' = tgt | glide | pop | V(-.04,.05,0)) fov9 | tgt | 36.37s
// sub | "kapal selam baru Soviet." → 'selam' = sub | cerita | ping,underwater | O(subP(t),[-16,.7,16],[-11,.6,12],[0,1.8,0]) fov44 | sub | 38.40s
// hq | "Markasnya? Barak kayu tua yang" → 'barak' = bar | cerita | creak | O(BX,[14,1.4,19],[10.5,1.3,15.5],[0,3,0]) fov46 | bar | 40.64s
// hq2 | "atapnya bocor." → 'bocor' = bucket,viewer | cerita | splash,click | FIT(rectPts(VW.x-.35,RM.x+1.5,0,1.55,RM.z-1.9,R… | bucket,viewer | 42.32s
// luck | "Untungnya, sesekali ada gambar yang kebetulan" → Opa | opa | pop | FIT(rectPts(DM.x-.5,OPD.x+.4,DT-.2,2.1,DM.z-.3,… | Opa | -
// luck2 | "mirip target." → 'mirip' = peaks,paper | glide | - | O(DM,[.15,.85,1.0],[.15,.8,.9],[.05,.02,0]) fov38 | peaks,paper | 46.08s
// sial | "Sialnya..." → Opa | opa | whoosh |  | Opa | -
// eval | "tahun 1995 hasilnya" → 'hasilnya' = eva | cerita | timpani,paper | O(OF,[0,1.75,2.6],[0,1.72,2.2],[.15,1.25,-1.4]) fov44 | eva | 50.40s
// eval2 | "dievaluasi ulang." → 'ulang' = eva[1] | glide | paper | O(OF,[.05,1.62,.45],[0,1.6,.3],[-.15,1.42,-1.85] fov38 | eva[1] | 51.52s
// verdict | "Kesimpulannya: tidak satu pun" → 'tidak' = paper | cerita | - | O(V(OF.x+.2,DT2,OF.z-1.05),[0,.62,.46],[0,.56,.4 fov36 | paper | 53.12s
// verdict2 | "laporan yang benar-benar berguna untuk" → 'berguna' = eva[0] | cerita | stamp | O(OF,[-.15,1.6,1.35],[-.1,1.55,1.15],[.48,1.0,-1 fov40 | eva[0] | 55.28s
// verdict3 | "operasi intelijen." → 'intelijen' = paper | glide | - | O(V(OF.x+.2,DT2,OF.z-1.05),[.1,.55,.42],[.08,.5, fov36 | paper | 56.52s
// closed | "Program sekitar dua puluh juta" → 'juta' = PAL | cerita | - | O(BX,[-2.6,1.55,9.4],[-2.2,1.45,8.8],[-.75,.35,6 fov44 | PAL | 58.64s
// closed2 | "dolar itu pun ditutup." → 'ditutup' = mon | glide | thud,steps | O(BX,[-5.2,1.6,12.2],[-4.8,1.6,11.4],[-3.9,1.15, fov42 | mon | 59.72s
// game1 | "Bayangkan bayar orang pintar buat cari" → Opa | opa | pop | FIT(rectPts(DK.x-.35,OPL.x+.35,.1,2.05,DK.z-.3,… | Opa | -
// game1b | "kunci motor... dua puluh tahun," → Opa | opa · glide | - | FIT(rectPts(moto.position.x-1.0,DK.x+.75,0,2.35… | Opa | -
// game2 | "kuncinya belum ketemu." → Opa | opa | squawk,whoosh | HOSTCAM (Opa) | Opa | -
// final1 | "Karena kadang," → Opa | opa | - |  | Opa | -
// final1b | "senjata rahasia paling aneh..." → Opa | opa · glide | - |  | Opa | -
// final2 | "lahir dari takut ketinggalan." → Opa | opa | - | P3(OL(h.c).toArray(),OL(h.c1).toArray(),sp) | Opa | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[[0,'h1'],[A('untuk'),'h2'],[A('selama'),'h3'],
  [A('tahun',2),'y70'],[A('soviet',2),'y70b'],[A('amerika',2),'race'],[A('maka'),'name'],[A('belakangan'),'name2'],[A('konsepnya'),'concept'],[A('seseorang'),'sit'],[A('diberi'),'env'],[A('lalu'),'mind'],[A('dengan'),'mind2'],
  [A('dia'),'draw'],[A('bangunan'),'draw2'],[A('para'),'targets'],[A('sandera'),'targets2'],[A('kapal',2),'sub'],[A('markasnya'),'hq'],[A('atapnya'),'hq2'],[A('untungnya'),'luck'],[A('mirip'),'luck2'],
  [A('sialnya'),'sial'],[A('tahun',3),'eval'],[A('dievaluasi'),'eval2'],[A('kesimpulannya'),'verdict'],[A('laporan'),'verdict2'],[A('operasi'),'verdict3'],[A('program',2),'closed'],[A('dolar'),'closed2'],
  [A('bayangkan'),'game1'],[A('kunci'),'game1b'],[A('kuncinya'),'game2'],[A('karena'),'final1'],[A('senjata'),'final1b'],[A('lahir'),'final2'],[END+5,'end']];
// sub-shot → set asal
const BASE={y70b:'y70',name2:'name',env:'sit',mind2:'mind',draw2:'draw',targets2:'targets',luck2:'luck',eval2:'eval',verdict2:'eval',verdict3:'verdict',closed2:'closed',game1b:'game1',final1b:'final1'},B=id=>BASE[id]||id;
const HOST_SHOTS=['h3','concept','luck','sial','game1','game1b','game2','final1','final1b','final2'];
const FLASH_FWD=['h1']; // hook = klimaks: si "mata-mata pikiran" sedang menggambar target
const GLIDE={y70b:.6,name2:.8,env:.6,mind2:.6,draw2:.5,targets2:.6,luck2:.6,eval2:.6,verdict3:.5,closed2:.7,game1b:.6,final1b:.7};
const DIPS=[[A('tahun',2),'#0b0d14',.25],[A('sialnya'),'#000000',.2]];
const IRIS=[[A('bayangkan'),.5],[A('karena'),.5]];
const FLASHES=[];
const IMPACTS=[[.05,.04],[A('soviet',1),.05],[A('tahun',1),.05],[A('stargate'),.05],[A('bocor'),.05],[A('berguna'),.07],[A('ditutup'),.06]];
const subP=t=>V(-6+t*.6,SY+.2,0);
// Opa di markas: barak kayu tua (muka depan z≈-6.6)
const OP=V(68.5,0,-2.4);
const HS={h3:{c:[3.2,1.5,6.4],c1:[2.9,1.5,5.8],l:[-1.5,2.2,-6],fov:44,roll:3},concept:{c:[-3.4,1.6,6.2],c1:[-3.1,1.6,5.6],l:[1.6,2.2,-6],fov:44,roll:-3},
  sial:{c:[3.0,1.6,6.2],c1:[2.7,1.6,5.7],l:[-1.4,2.2,-6],fov:42,roll:-3},final1:{c:[-2.6,1.65,6.4],c1:[-2.3,1.7,5.8],l:[1.3,2.2,-6],fov:42,roll:2},final1b:{c:[-1.6,1.7,4.8],c1:[-1.3,1.75,4.3],l:[.8,2.0,-6],fov:40,roll:1},final2:{c:[1.0,1.85,3.2],c1:[.9,1.85,2.7],l:[.1,1.95,0],fov:36,roll:0}};
const OL=a=>V(OP.x+a[0],a[1],OP.z+a[2]);
const OPL=V(LV.x+.62,0,LV.z-.95);   // Opa di ruang tamu (analogi)
const OPD=V(RM.x+.95,0,RM.z-.35);    // Opa di samping meja sesi (untungnya)
const P0=V(RM.x-.03,DT+.004,RM.z-1.13),ED=V(RM.x-.2,DT+.004,RM.z-.84);   // kertas sketsa di meja, di bawah tangan kanan penampil
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'day',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};
  const DIM=()=>{r.preset=.3;r.pb='night';r.fill=1.5},IN=()=>{r.preset=.5;r.pb='golden';r.fill=1.5};
  const FIT=(pts,lk,d0,d1,fov,fill)=>{r.pos=CAM.fit(pts,lk,d0.clone().lerp(d1,sp),fov,fill);r.look=lk;r.fov=fov;r.creep=0};
  switch(s.id){
    case 'h1': O(VW,[.95,1.55,1.8],[.85,1.5,1.55],[.03,.98,.3]);DIM();r.fov=38;r.creep=0;r.roll=-3+lt*1.5;break;
    case 'h2': O(P0,[.05,.42,.36],[.04,.36,.3],[0,0,-.02]);DIM();r.fov=36;r.creep=0;break;
    case 'y70': FIT(rectPts(SO.x-2.6,SO.x+1.0,0,1.95,SO.z-1.9,SO.z-.8),V(SO.x-.8,1.0,SO.z-1.4),V(.25,.2,1),V(.2,.18,1),44,.92);IN();r.fov=46;r.roll=-2;break;
    case 'y70b': O(SJ,[.75,1.35,1.95],[.62,1.35,1.65],[-.25,1.02,-.25]);IN();r.fov=40;break;
    case 'race': O(OF,[.25,1.55,3.2],[.22,1.55,2.8],[.2,1.2,-.5]);IN();r.fov=42;r.roll=2;break;
    case 'name': O(BX,[-8.2,1.5,11.2],[-6.8,1.45,10],[-4.4,1.6,4.6]);r.fill=1.5;r.fov=46;r.creep=0;break;
    case 'name2': O(BX,[-6,1.4,12],[-5,1.4,10.5],[0,4,0]);r.fill=1.5;r.fov=46;r.creep=0;break;
    case 'sit': FIT(rectPts(RM.x-1.35,RM.x+.4,0,1.9,RM.z-1.9,RM.z-.3),V(RM.x-.45,.95,RM.z-1.0),V(.42,.32,1),V(.36,.3,1),42,.86);DIM();break;
    case 'env': {const k=smoother(seg(t,A('amplop')-.1,A('tertutup')+.25)),c0=CAM.fit(rectPts(RM.x-1.3,RM.x+.15,.55,1.75,RM.z-1.0,RM.z-.3),V(RM.x-.55,1.05,RM.z-.75),V(.45,.35,1),38,.9),c1=CAM.fit(rectPts(ED.x-.2,ED.x+.2,DT,DT+.04,ED.z-.16,ED.z+.16),ED,V(.25,1,.75),38,.8);r.pos=P3(c0.toArray(),c1.toArray(),k);r.look=V(RM.x-.55,1.05,RM.z-.75).lerp(ED,k);r.fov=38;r.creep=0;DIM()}break;
    case 'mind': O(VW,[.6,1.3,1.75],[.45,1.3,1.45],[0,1.12,0]);DIM();r.fov=38;break;
    case 'mind2': O(VW,[.25,1.25,1.2],[.2,1.25,1.05],[0,1.13,0]);DIM();r.fov=36;break;
    case 'draw': O(VW,[.95,1.62,1.9],[.85,1.6,1.7],[.05,.98,.4]);DIM();r.fov=40;r.creep=0;break;
    case 'draw2': O(P0,[.02,.4,.3],[.02,.34,.26],[0,0,-.02]);DIM();r.fov=36;r.creep=0;break;
    case 'targets': {const L=DM.clone().add(V(-.04,.05,0));r.pos=CAM.iso(L,lerp(24,16,sp),42,lerp(1.75,1.55,sp));r.look=L;r.fov=9;DIM();r.fill=1.6;r.focus=L;r.fstop=2.8}break;
    case 'targets2': {const L=DM.clone().add(V(-.04,.05,0));r.pos=CAM.iso(L,lerp(-8,-14,sp),50,1.3);r.look=L;r.fov=9;DIM();r.fill=1.6;r.focus=L}break;
    case 'sub': O(subP(t),[-16,.7,16],[-11,.6,12],[0,1.8,0]);r.pos.add(CAM.shake(t,.04,1.1,5));r.pb='sea';r.preset=.5;r.fill=1.8;r.fov=44;r.creep=0;break;
    case 'hq': O(BX,[14,1.4,19],[10.5,1.3,15.5],[0,3,0]);r.pb='storm';r.fill=1.5;r.fov=46;r.creep=0;break;
    case 'hq2': FIT(rectPts(VW.x-.35,RM.x+1.5,0,1.55,RM.z-1.9,RM.z-1.05),V((VW.x+RM.x+1.5)/2,.85,RM.z-1.4),V(.15,.25,1),V(.12,.22,1),44,.9);DIM();break;
    case 'luck': FIT(rectPts(DM.x-.5,OPD.x+.4,DT-.2,2.1,DM.z-.3,OPD.z+.3),V((DM.x+OPD.x)/2,1.05,(DM.z+OPD.z)/2),V(-.1,.3,1),V(-.06,.28,1),42,.88);DIM();break;
    case 'luck2': O(DM,[.15,.85,1.0],[.15,.8,.9],[.05,.02,0]);DIM();r.fov=38;r.creep=0;break;
    case 'eval': O(OF,[0,1.75,2.6],[0,1.72,2.2],[.15,1.25,-1.4]);IN();r.fov=44;break;
    case 'eval2': O(OF,[.05,1.62,.45],[0,1.6,.3],[-.15,1.42,-1.85]);IN();r.fov=38;break;
    case 'verdict': O(V(OF.x+.2,DT2,OF.z-1.05),[0,.62,.46],[0,.56,.4],[0,0,-.02]);IN();r.fov=36;r.creep=0;break;
    case 'verdict2': O(OF,[-.15,1.6,1.35],[-.1,1.55,1.15],[.48,1.0,-1.5]);IN();r.fov=40;break;
    case 'verdict3': O(V(OF.x+.2,DT2,OF.z-1.05),[.1,.55,.42],[.08,.5,.36],[0,0,-.02]);IN();r.fov=36;r.creep=0;break;
    case 'closed': O(BX,[-2.6,1.55,9.4],[-2.2,1.45,8.8],[-.75,.35,6.3]);r.pb='golden';r.fill=1.5;r.fov=44;r.creep=0;break;
    case 'closed2': O(BX,[-5.2,1.6,12.2],[-4.8,1.6,11.4],[-3.9,1.15,5.4]);r.pb='golden';r.fill=1.5;r.fov=42;break;
    case 'game1': FIT(rectPts(DK.x-.35,OPL.x+.35,.1,2.05,DK.z-.3,OPL.z+.2),V((DK.x+OPL.x)/2,1.05,(DK.z+OPL.z)/2),V(.08,.12,1),V(.05,.1,1),40,.96);IN();break;
    case 'game1b': FIT(rectPts(moto.position.x-1.0,DK.x+.75,0,2.35,moto.position.z-.3,DK.z+.3),V(DK.x-.65,1.1,DK.z-.5),V(.12,.16,1),V(.08,.14,1),42,.95);IN();break;
    case 'game2': {const k=smoother(seg(t,A('belum')-.2,s.t1+.1)),K=key.position.clone(),L0=V(LV.x+.3,.9,LV.z-1.3);const W0=rectPts(DK.x-.45,OPL.x+.45,0,2.35,key.position.z-.1,OPL.z+.3),C0=CAM.fit(W0,L0,V(0,.3,1),42,.88);r.look=L0.clone().lerp(K,k);r.pos=C0.clone();IN();r.fov=lerp(46,9,k);   // zoom lensa (bukan dolly) supaya kamera tidak menembus dukun/Opa
r.creep=0}break;
    case 'h3': case 'concept': case 'sial': case 'final1': case 'final1b': case 'final2': {const h=HS[s.id];r.pos=P3(OL(h.c).toArray(),OL(h.c1).toArray(),sp);r.look=OL(h.l);r.fov=h.fov;r.roll=h.roll;r.pb=s.id==='sial'?'storm':'day';r.creep=.0012;r.focus=OP.clone().add(V(0,1.6,0));r.fstop=2.2}break;
    default: hostCam(r,O,false);
  }
  r.pos.add(CAM.hand(t,r.pos,r.look,.003,s.i));
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}

// Narasi → Layar (STANDAR 001)
const SUBJ={
  h1:{say:'paranormal',at:subjBox(viewer)}, h2:{say:'memata-matai',at:subjBox(paper)}, y70:{say:'kabar',at:subjBox(sci,subj)}, y70b:{say:'pikiran',at:subjBox(subj)}, race:{say:'ketinggalan',at:subjBox(mon,eva[0])},
  name:{say:'program',at:subjBox(bar)}, name2:{say:'stargate',at:subjBox(Y.sg)}, sit:{say:'duduk',at:subjBox(viewer)}, env:{say:'amplop',at:subjBox(env)}, mind:{say:'melihat',at:subjBox(viewer)}, mind2:{say:'pikirannya',at:subjBox(viewer)},
  draw:{say:'menggambar',at:subjBox(viewer,paper)}, draw2:{say:'kapal',at:subjBox(paper)}, targets:{say:'mencari',at:subjBox(tgt)}, targets2:{say:'pangkalan',at:subjBox(tgt)}, sub:{say:'selam',at:subjBox(sub)},
  hq:{say:'barak',at:subjBox(bar)}, hq2:{say:'bocor',at:subjBox(bucket,viewer)}, eval:{say:'hasilnya',at:subjBox(...eva)}, eval2:{say:'ulang',at:subjBox(eva[1])},
  verdict:{say:'tidak',at:subjBox(paper)}, verdict2:{say:'berguna',at:subjBox(eva[0])}, verdict3:{say:'intelijen',at:subjBox(paper)}, closed:{say:'juta',at:subjBox(PAL)}, closed2:{say:'ditutup',at:subjBox(mon)}, luck2:{say:'mirip',at:subjBox(peaks,paper)},
};
// QA_OK — temuan qa-clip yang sengaja/positif palsu (diisi setelah ditinjau)
const QA_OK={'*':[]};
// LIGHT_FIX — cahaya terbaca per shot (tools/qa-light.mjs --fix): key = lampu lembut dari kamera, exp = pengali eksposur
const LIGHT_FIX={verdict:{exp:0.6},h2:{exp:0.85},draw2:{exp:0.85}};
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.eerie(w,3,1);S.heartbeat(w+.3,3,.6)}],[A('untuk'),(S,w)=>S.pen(w,1.4,.9)],[A('soviet',1),(S,w)=>S.thud(w,.6)],[A('selama'),(S,w)=>S.pop(w)],
  [A('tahun',2),(S,w)=>{S.timpani(w);S.radio(w+.3,1,.5)}],[A('pikiran',1),(S,w)=>S.zap(w)],[A('amerika',2),(S,w)=>{S.paper(w+.2,.4)}],
  [A('maka'),(S,w)=>S.steps(w,4,.35,.6,1)],[A('stargate'),(S,w)=>{S.timpani(w);S.eerie(w,2,.6)}],[A('konsepnya'),(S,w)=>S.pop(w)],[A('seseorang'),(S,w)=>{S.creak(w,.5);S.tick(w+.4,4,.4)}],[A('amplop'),(S,w)=>S.paper(w,.5)],
  [A('lalu'),(S,w)=>{S.eerie(w,2.6,.8);S.heartbeat(w,3,.4)}],[A('dia'),(S,w)=>S.pen(w,2.2,1)],[A('bangunan'),(S,w)=>S.pen(w,2,.8)],[A('para'),(S,w)=>{S.pop(w)}],[A('sandera'),(S,w)=>{S.pop(w);S.pop(w+.5);S.pop(w+1.1)}],[A('selam'),(S,w)=>{S.ping(w);S.underwater(w,2,.5)}],
  [A('markasnya'),(S,w)=>S.creak(w,.8)],[A('bocor'),(S,w)=>{S.splash(w,.25);S.click(w+.3,.5);S.click(w+.8,.5)}],[A('untungnya'),(S,w)=>S.pop(w)],
  [A('sialnya'),(S,w)=>S.whoosh(w)],[A('tahun',3),(S,w)=>{S.timpani(w);S.paper(w+.4,.5)}],[A('dievaluasi'),(S,w)=>S.paper(w,.5)],[A('berguna'),(S,w)=>S.stamp(w)],[A('ditutup'),(S,w)=>{S.thud(w,.5);S.steps(w+.2,4,.4,.5,1)}],
  [A('bayangkan'),(S,w)=>S.pop(w)],[A('kuncinya'),(S,w)=>S.squawk(w,.5)],[A('karena')-.15,(S,w)=>S.whoosh(w)],[A('ketinggalan'),(S,w)=>S.zap(w)],
];
function ambience(t){const s=B(shotAt(t).id);const vr=['h1','h2','sit','mind','draw','targets','hq2'].includes(s),off=['y70','race','eval','verdict'].includes(s);
  return{engine:0,strain:0,beds:{room:vr||off?.45:0,clock:vr?.5:(off?.25:0),hum:vr||s==='y70'?.25:0,rain:s==='hq'?.6:(s==='hq2'?.3:0),wind:['name','hq','closed'].includes(s)?.3:0,birds:s==='name'?.5:0,sea:s==='sub'?.5:0,storm:s==='sub'?.3:0}}}
//@@UPDATE
  const bid=B(sid);
  const shS=shotAt(t),ltS=t-shS.t0;FX.reset();
  const hold=(o,c,side,off)=>{o.visible=true;o.position.copy(handPos(c,side,V(0,0,0)));if(off)o.position.add(off)};
  const mid=(o,c,off)=>{const a=handPos(c,0,V(0,0,0)),b=handPos(c,1,V(0,0,0));o.visible=true;o.position.copy(a.add(b).multiplyScalar(.5));if(off)o.position.add(off)};
  HELD.forEach(o=>o.visible=false);[viewer,mon,sci,sci2,subj,...eva,dukun].forEach(c=>c.visible=false);
  sea.visible=bid==='sub';if(sea.visible)sea.userData.waves(t,.6);sub.visible=bid==='sub';if(sub.visible)sub.position.copy(subP(t));
  const inRM=['h1','h2','sit','mind','draw','targets','hq2','luck'].includes(bid);
  dl.intensity=inRM?14+Math.sin(t*7)*1.2:0;
  // ---- ruang sesi: penampil duduk di kursi ----
  paper.visible=false;env.visible=false;tgt.visible=false;peaks.visible=false;
  if(['h1','h2','sit','mind','draw','hq2'].includes(bid)){
    const writing=['h1','h2','draw'].includes(bid),wob=writing?Math.sin(t*9)*.07:0,wob2=writing?Math.sin(t*6.3)*.05:0;
    let st={expr:'neutral'};
    if(writing)st={expr:'sleepy',armR:[.22+wob2,-.55],fwdR:1.15+wob,handR:'fist',armL:bid==='h1'?[2.2,1.6]:[.2,-.5],fwdL:bid==='h1'?.1:.95};
    if(sid==='sit')st={expr:'neutral',armR:[.2,-.5],fwdR:.95,armL:[.2,-.5],fwdL:.95};
    if(sid==='env')st={expr:'neutral',armR:[.2,-.5],fwdR:.95,armL:[.2,-.5],fwdL:.95,look:.4};
    if(bid==='mind')st={expr:'sleepy',armL:[2.2,1.6],fwdL:.1,armR:[2.2,1.6],fwdR:.1};
    if(bid==='hq2')st={expr:t>A('bocor')?'worried':'neutral',armR:[.2,-.5],fwdR:.95,armL:[.2,-.5],fwdL:.95,look:.9};
    sitC(viewer,VW.x,VW.z,st,t,0);
    if(writing){hold(pencil,viewer,1,V(0,.01,.02));paper.visible=true;paper.position.copy(P0);paper.rotation.set(-Math.PI/2,0,.12);
      if(bid==='draw'){const k0=clamp((t-A('menggambar'))/(A('bangunan')+.5-A('menggambar')));redraw(paper,{n:215,m:'three',k0:+(k0*.9).toFixed(2)})}
      else redraw(paper,{n:214,m:'sub',k:+clamp((t-(bid==='h1'?0:A('untuk')-1.2))/2.6).toFixed(2)})}
    if(sid==='draw2'){const T=[A('bangunan'),A('kapal',1),A('pegunungan')];redraw(paper,{n:215,m:'three',k0:+clamp(.9+(t-T[0])/.5*.1).toFixed(2),k1:+clamp((t-T[1]+.1)/.55).toFixed(2),k2:+clamp((t-T[2]+.1)/.6).toFixed(2)})}
    if(['sit','env','mind'].includes(bid)){const ge=sid==='env'?smoother(seg(t,A('amplop')-.5,A('amplop')+.2)):1;
      // pengawas berdiri di samping meja, papan klip di tangan kiri; amplop diletakkan di meja
      const mx=RM.x-1.0,mz=RM.z-.5;putC(mon,mx,mz,{expr:'deadpan',armL:[.25,-.9],fwdL:.6,handL:'mitt',...(sid==='env'?{armR:[.3,-.4],fwdR:.5+ge*.9}:{}),look:.8},t);hold(clip,mon,0,V(0,.06,.05));
      if(sid==='env'||bid==='mind'){g2=sid==='env'?smoother(seg(t,A('amplop')-.45,A('amplop')+.05)):1;env.visible=true;
        if(g2<=0){hold(env,mon,1,V(0,0,.03));env.rotation.set(-.3,0,0)}else{const hp=handPos(mon,1,V(0,0,0));env.position.copy(hp.lerp(ED,g2));env.rotation.set(lerp(-.3,-Math.PI/2,g2),0,.25*g2)}redraw(env,{})}}
  }
  if(bid==='mind')ringFx(t,V(VW.x,1.2,VW.z+.1),V(0,.15,1).normalize(),2,.45,'#a87ad8',.7);
  // bocor: tetes dari noda langit-langit ke ember
  DRIP.forEach((d,i)=>{d.visible=bid==='hq2';if(!d.visible)return;const q=(t*1.15+i*.25)%1;d.position.set(bucket.position.x+(i%2?.03:-.02),3.95-q*3.72,bucket.position.z+(i%2?-.02:.02))});
  stain.visible=bid==='hq2';
  // hujan di depan barak
  RAIN.forEach((d,i)=>{d.visible=bid==='hq';if(!d.visible)return;const q=(t*1.6+i*.0731)%1,a=i*2.399;d.position.set(BX.x-11+((i*7.13)%22),6-q*6.2,BX.z+3+((i*3.7)%11))});
  // ---- lab Soviet ----
  if(bid==='y70'){
    sitC(subj,SJ.x,SJ.z,{expr:'sleepy',armL:[.2,-.45],fwdL:.35,armR:[.2,-.45],fwdR:.35},t,0);
    putC(sci,SO.x+.65,SO.z-1.05,{expr:'focus',armL:[.3,-.9],fwdL:.85,armR:[.28,-1.0],fwdR:.95,look:-.6},t);mid(clip2,sci,V(0,.02,.06));
    putC(sci2,SO.x-2.2,SO.z-1.05,{expr:'smirk',armR:[.25,-.7],fwdR:1.05+Math.sin(t*3)*.08,look:.5},t);
    const hp=band.getWorldPosition(V(0,0,0)).add(V(0,.06,0)),mp=V(SO.x-2.4,1.0,SO.z-1.5);wire.visible=true;wire.geometry.dispose();
    wire.geometry=new THREE.TubeGeometry(new THREE.CatmullRomCurve3([hp,hp.clone().add(V(-.12,.02,-.28)),V(SJ.x-.5,.95,SJ.z-.55),V(SJ.x-1.3,.7,SJ.z-.8),mp]),24,.012,6);
    blinkL.forEach((m,i)=>m.visible=Math.sin(t*6+i*1.7)>-.2);
  }else{wire.visible=false;blinkL.forEach(m=>m.visible=true)}
  // ---- kantor AS ----
  if(bid==='race'){const sh=t>A('ketinggalan')-.2;
    putC(mon,OF.x-.35,OF.z-.35,{expr:sh?'shock':'worried',armL:[.3,-.9],fwdL:.85,armR:[.3,-.9],fwdR:.85,look:.4},t);mid(folder,mon,V(0,.04,.08));
    putC(eva[0],OF.x+.75,OF.z-.65,{expr:'stern',armL:[.25,-1.6],fwdL:.55,armR:[.25,-1.6],fwdR:.65,look:-.5},t)}
  if(bid==='eval'){
    putC(eva[1],OF.x-.2,OF.z-1.85,{expr:sid==='eval2'?'deadpan':'focus',armL:[.3,-.9],fwdL:.85,armR:[.3,-.9],fwdR:.85,look:.3},t);mid(sheet,eva[1],V(0,.04,.07));
    const up=sid==='verdict2'?smoother(seg(t,A('laporan'),A('berguna')-.35))*(1-smoother(seg(t,A('berguna')-.2,A('berguna')))):0;
    putC(eva[0],OF.x+.55,OF.z-1.85,sid==='verdict2'?{expr:t>A('berguna')?'smirk':'stern',armR:[.3,-.55-up*.3],fwdR:.95+up*.55,armL:[.25,-1.4],fwdL:.6,look:-.3}:{expr:'stern',armL:[.25,-1.6],fwdL:.55,armR:[.25,-1.6],fwdR:.65,look:-.3},t);
    if(sid==='verdict2'){hold(stamp,eva[0],1,V(0,-.03,0));paper.visible=true;paper.position.set(OF.x+.5,DT2+.004,OF.z-1.35);paper.rotation.set(-Math.PI/2,0,-.1);redraw(paper,{n:216,m:'big',stamp:t>A('berguna')?1:0})}}
  if(bid==='verdict'){paper.visible=true;paper.position.set(OF.x+.2,DT2+.004,OF.z-1.05);paper.rotation.set(-Math.PI/2,0,0);redraw(paper,{n:216,m:'big',stamp:sid==='verdict3'?1:0})}
  // ---- barak: program dimulai (kotak dibawa masuk) / ditutup (kotak dibawa keluar) ----
  if(bid==='name'){const k=clamp((t-A('maka')+.2)/2.6);putC(mon,lerp(BX.x-7.5,BX.x-3.2,k),BX.z+5.2-k*.6,{expr:'neutral',armL:[.3,-.9],fwdL:.85,armR:[.3,-.9],fwdR:.85},t);mid(boxH,mon,V(0,.02,.12))}
  if(sid==='closed2'){const k=clamp((t-A('dolar'))/1.9);putC(mon,lerp(BX.x-2.6,BX.x-5.2,k),lerp(BX.z+4.4,BX.z+6.6,k),{expr:'sad',armL:[.3,-.9],fwdL:.85,armR:[.3,-.9],fwdR:.85},t);mid(boxH,mon,V(0,.02,.12))}
  PAL.visible=bid==='closed';if(PAL.visible)BLK.forEach((b,i)=>{const t0=A('dua',2)+i*.045;b.visible=t>=t0;b.position.y=(i<12?.15:.263)+Math.max(0,1-(t-t0)/.12)*.5});
  // ---- maket target di meja sesi ----
  if(bid==='targets'){tgt.visible=true;const T0=[A('sandera'),A('pangkalan'),A('kapal',2)];PINS.forEach((p,i)=>{const k=clamp((t-T0[i])/.25);p.visible=k>0;p.position.y=.012+(1-backOut(k))*.12})}
  if(bid==='luck'){tgt.visible=true;peaks.visible=true;PINS.forEach(p=>{p.visible=true;p.position.y=.012});paper.visible=true;paper.position.set(DM.x-.12,DT+.004,DM.z+.18);paper.rotation.set(-Math.PI/2,0,.2);redraw(paper,{n:217,m:'big'})}
  // ---- ruang tamu: "orang pintar" mencari kunci motor ----
  const inLV=['game1','game2'].includes(bid);keyGlint.visible=inLV;if(inLV)keyGlint.material.opacity=.35+.35*Math.sin(t*5);
  if(inLV){const TP=A('bayar')+.45,med=!(sid==='game1'&&t<A('cari')-.1);
    sitC(dukun,DK.x,DK.z,med?{expr:'sleepy',armL:[2.2,1.6],fwdL:.1,armR:[2.2,1.6],fwdR:.1}:{expr:t>TP?'grin':'smirk',armR:[.3,-.6],fwdR:t>TP-.3?1.05:.5,armL:[.2,-.5],fwdL:.6},t,.25);
    // jenggot memanjang selama "dua puluh tahun"
    const yk=clamp((t-A('dua',3))/(A('kuncinya')-A('dua',3)));beard.visible=yk>0;beard.scale.set(1,Math.max(.01,yk)*260,1);
    bubble.visible=t>A('cari')-.1&&t<A('ketemu')+.4&&bid!=='game2';if(bubble.visible){const hp=dukun.userData.c3.hat.getWorldPosition(V(0,0,0)),pk=backOut(clamp((t-A('cari')+.1)/.35));bubble.position.copy(hp).add(V(.38,.32,.05));bubble.scale.setScalar(Math.max(.05,pk)*1.3);bubble.lookAt(camera.position);const bk=bubble.getObjectByName('bkey');bk.rotation.z=-.15+Math.sin(t*3)*.12;bubble.getObjectByName('bq').visible=Math.sin(t*4)>-.6}
    const yn=bid==='game2'?Math.max(1,Math.min(20,Math.floor(1+19*clamp((t-A('dua',3))/(A('kuncinya')-A('dua',3)))))):(sid==='game1b'?Math.max(1,Math.min(20,Math.floor(1+19*clamp((t-A('dua',3))/(A('kuncinya')-A('dua',3)))))):0);
    yrs.visible=yn>0&&t>A('dua',3);if(yrs.visible){camera.updateMatrixWorld();const dd=2.2,hf=2*dd*Math.tan(THREE.MathUtils.degToRad(camera.fov)/2);yrs.position.copy(camera.position).addScaledVector(V(-.05,.52,.5).unproject(camera).sub(camera.position).normalize(),dd);billboardY(yrs);redraw(yrs,{n:String(yn)});yrs.scale.setScalar(hf*.22/3.4)}
  }else yrs.visible=false;
  // ---- Opa ----
  const ST={h3:'hook',concept:'point',luck:'open',sial:'sad',final1:'open',final2:'wink'};
  const FOLD={expr:'deadpan',armL:[.25,-1.6],fwdL:.55,armR:[.25,-1.6],fwdR:.65,look:-.4};
  {let hp=null,st=ST[bid]||'point',cont=false,shot=shS;
   if(HS[sid]||HS[bid])hp=[OP.x,OP.z,0];
   if(bid==='luck')hp=[OPD.x,OPD.z,0];
   if(inLV){hp=[OPL.x,OPL.z,0];st=sid==='game1'?(t<A('bayar')+.45?{expr:'smirk',armL:[.3,-.55],fwdL:t>A('bayar')-.2?1.15:.6,armR:[.25,.2],handR:'baton',look:-1}:FOLD):(sid==='game1b'?FOLD:'shock');cont=sid!=='game1'}
   if(sid==='final1b'){st='open';cont=true}
   if(sid==='luck2')cont=true;
   hostDo(t,shot,!!hp&&sid!=='luck2',st,cont||['final2'].includes(bid),hp||undefined)}
  // segepok uang: dari tangan Opa ke tangan si orang pintar
  if(sid==='game1'&&t<A('cari')-.1){const TP=A('bayar')+.45;if(t<TP&&window.__H3)hold(cash,window.__H3,0,V(0,.02,.04));else hold(cash,dukun,1,V(0,.02,.04))}
  // 3D text
  pop3D(Y.sg,t,A('stargate'),[BX.x-2.5,5.0,BX.z+3.5],.62,0,sid==='name2');
  ['y20','y70','y95','usd','rv','tS','tP','tK','mirip'].forEach(k=>Y[k].visible=false);
