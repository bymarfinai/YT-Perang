// 011 — U-2 & UFO: sunlit spy-plane wings at dusk made half the 1950s–60s UFO reports.
//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
window.OPA_KELUAR=true;   // penutup: setelah narasi selesai Opa berjalan keluar frame (bukan hilang)
window.GERAK_CC=true;   // gerak tokoh CozyClay (assets/gerak, tools/cozyclay): jalan, diam, transisi gestur, aksi — harus DI DALAM //@@SET
const NOTXT=()=>{const g=new THREE.Group();g.userData.noFit=1;return g}; /* [uji] teks dibuang demi layar bersih */
CINE={light:{sun:1.5,hemi:.55,fill:.85,el:[8,22],exp:1.1},bloom:{amt:.5,th:.95},grade:{split:.5,warm:.55,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.4,cool:.35},flash:'#ffe2b0',noHookFlash:true};
ENVOPT={indoor:[[-100,0,10],[-100,40,11]],particles:'leaves',birds:4,wind:.9,clouds:false};
TOWN.forEach(o=>o.visible=false);
// ---- 1950s town (origin): street, houses, lamps ----
{makeGround({kind:'grass',amp:1.2,hill:16,pads:[[0,6,34],[120,0,58],[-100,0,12],[-100,40,13]],flatZ:[[0,6,-60,60]],tufts:1600,rocks:50,seed:11});
  const rd=mesh(new THREE.PlaneGeometry(120,6).rotateX(-Math.PI/2),M(rep(TX.road,30,2),'#55565a'),false,true);rd.position.set(0,.03,0);scene.add(rd);
  const sw=[];[-1,1].forEach(k=>sw.push(new THREE.BoxGeometry(120,.12,1.6).translate(0,.06,k*3.8)));scene.add(mesh(mergeGeos(sw),M(rep(TX.concrete,40,1),'#b5b0a4'),false,true))}
/* Forma kit houses (tools/forma/kit-fasad.mjs): real recessed windows, frames, sills, siding, porches */
const HOUSES=[];[[-14,'#fff4e0','fasad-amerika50'],[-4,'#e4f2ff','fasad-amerika50b'],[6,'#ffe6dc','fasad-amerika50'],[16,'#f2ffe0','fasad-amerika50c']].forEach(([x,c,k],i)=>{const h=formaActor(k,{seed:11+i,lit:.6,tint:c});h.position.set(x,0,-11.7);scene.add(h);HOUSES.push(h)});
[[-10,'#f2ffe8','fasad-amerika50c'],[0,'#fff0dc','fasad-amerika50b'],[10,'#efe8ff','fasad-amerika50']].forEach(([x,c,k],i)=>{const h=formaActor(k,{seed:21+i,lit:.6,tint:c});h.position.set(x,0,32);h.rotation.y=Math.PI;scene.add(h);HOUSES.push(h)});
const LAMPS=[-18,-6,6,18].map(x=>{const l=PK.streetLamp(4.4);l.position.set(x,0,4.6);l.rotation.y=Math.PI/2;scene.add(l);return l});
const lampL=LAMPS.map(l=>{const p=new THREE.PointLight('#ffd78a',0,12,1.4);p.position.copy(l.position).add(V(0,4,-.9));scene.add(p);return p});
scatter(PK.jungleTree(6,{leaf:'#4f7a3e',bark:'#5a4a3a'}),[[-20,0,-16,0,.9],[-9,0,-17,1,.8],[1,0,-18,2,.95],[11,0,-17,3,.85],[22,0,-15,4,.9],[-26,0,-8,5,.8],[27,0,-6,1,.8]]);
// sky objects: setting sun, the mystery glow
const sunDisc=new THREE.Mesh(new THREE.CircleGeometry(10,32),new THREE.MeshBasicMaterial({color:'#ffb35a',fog:false}));sunDisc.layers.set(L_FX);scene.add(sunDisc);
const G0=V(12,40,-80);const glowCore=new THREE.Mesh(new THREE.SphereGeometry(1.3,12,8),new THREE.MeshBasicMaterial({color:'#ffffff',fog:false,toneMapped:false}));
const radTex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');const gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.2,'rgba(255,236,170,.85)');gr.addColorStop(.5,'rgba(255,200,120,.25)');gr.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t})();
const glowHalo=new THREE.Sprite(new THREE.SpriteMaterial({map:radTex,transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending,toneMapped:false}));
[glowCore,glowHalo].forEach(m=>{m.layers.set(L_FX);scene.add(m)});
// ---- high altitude (y≈300): cloud deck, U-2, airliner ----
const HI=V(0,300,-200);{const cm=new THREE.MeshStandardMaterial({color:'#ffffff',roughness:1,flatShading:true});const cl=[];const r=rng(5);for(let i=0;i<60;i++){const g=new THREE.IcosahedronGeometry(1,1);g.scale(8+r()*10,2+r()*2,6+r()*8);g.translate(HI.x+(r()-.5)*260,HI.y-16+r()*2,HI.z+(r()-.5)*200);cl.push(g)}scene.add(mesh(mergeGeos(cl),cm,false,true))}
const spy=PK.u2();scene.add(spy);const liner=PK.airliner();scene.add(liner);
// ---- airbase (x=120): runway, hangar, parked U-2 ----
const AB=V(120,0,0);{const d=mesh(new THREE.PlaneGeometry(120,120).rotateX(-Math.PI/2),M(rep(TX.sand,20,20),'#cbb48c'),false,true);d.position.set(AB.x,.02,AB.z);scene.add(d);
  const rw=mesh(new THREE.PlaneGeometry(110,8).rotateX(-Math.PI/2),M(rep(TX.road,30,2),'#6a6a6c'),false,true);rw.position.set(AB.x,.04,AB.z+12);scene.add(rw);
  const dl=[];for(let i=-24;i<=24;i++)dl.push(new THREE.PlaneGeometry(2,.2).rotateX(-Math.PI/2).translate(AB.x+i*2.2,.05,AB.z+12));scene.add(mesh(mergeGeos(dl),new THREE.MeshBasicMaterial({color:'#efe9d6'}),false,false));
  const mm=new THREE.MeshStandardMaterial({color:'#a8805a',roughness:1,flatShading:true});const ms=[];const r=rng(14);for(let i=0;i<8;i++){const h=new THREE.CylinderGeometry(8+r()*8,12+r()*10,4+r()*6,7);h.translate(AB.x+(r()-.5)*160,2,AB.z-60-r()*40);ms.push(h)}scene.add(mesh(mergeGeos(ms),mm,false,true))}
const hg=PK.hangar({w:16,l:18,h:5});hg.position.set(AB.x,0,AB.z-8);scene.add(hg);
const parked=PK.u2();parked.position.set(AB.x,.82,AB.z-3);parked.rotation.y=-Math.PI/2;scene.add(parked);
const hgL=new THREE.SpotLight('#fff2d6',120,30,.6,.5,1.2);hgL.position.set(AB.x,9,AB.z+4);hgL.target.position.set(AB.x,.5,AB.z-4);scene.add(hgL,hgL.target);
// ---- Air Force office (x=-100) + press room (x=-100,z=40) ----
const OF=V(-100,0,0);{const fl=mesh(new THREE.PlaneGeometry(18,18).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:rep(TX.stone,8,8),color:'#9aa4a0',roughness:.8}),false,true);fl.position.copy(OF).setY(.02);scene.add(fl);
  const wm=new THREE.MeshStandardMaterial({map:rep(TX.plaster,4,2),color:'#c9d0c4',roughness:.9});const w1=mesh(new THREE.BoxGeometry(18,5,.3),wm);w1.position.set(OF.x,2.5,OF.z-3);w1.visible=false;scene.add(w1);const w2=mesh(new THREE.BoxGeometry(.3,5,18),wm);w2.position.set(OF.x-6,2.5,OF.z+6);w2.visible=false;scene.add(w2);
  const dw=new THREE.MeshStandardMaterial({map:rep(TX.wood,1,1),color:'#5a4030',roughness:.7});const dk=new THREE.Group();dk.add(mesh(new THREE.BoxGeometry(2.2,.08,1).translate(0,.85,0),dw));dk.add(mesh(new THREE.BoxGeometry(.7,.8,.9).translate(-.7,.42,0),dw));dk.add(mesh(new THREE.BoxGeometry(.7,.8,.9).translate(.7,.42,0),dw));
  const pp=[];for(let i=0;i<8;i++)pp.push(new THREE.BoxGeometry(.3,.004,.4).translate(-.3+i*.08,.9+i*.01,(i%2)*.05).rotateY(i*.1));dk.add(mesh(mergeGeos(pp),new THREE.MeshStandardMaterial({color:'#f4f0e4'}),false));
  dk.add(mesh(new THREE.BoxGeometry(.25,.12,.2).translate(.7,.95,-.2),new THREE.MeshStandardMaterial({color:'#1e1e20'})));dk.position.set(OF.x+1.5,0,OF.z+.8);scene.add(dk);
  const fc=new THREE.Group();const fm=new THREE.MeshStandardMaterial({color:'#6b746e',roughness:.5,metalness:.1});[0,1].forEach(i=>{fc.add(mesh(new THREE.BoxGeometry(.6,1.4,.6).translate(i*.65,.7,0),fm));for(let d=0;d<4;d++)fc.add(mesh(new THREE.BoxGeometry(.08,.04,.04).translate(i*.65,.3+d*.33,.32),new THREE.MeshStandardMaterial({color:'#c9cbcf',metalness:.2,roughness:.3})))});fc.position.set(OF.x-4.6,0,OF.z-2.4);scene.add(fc)}
const ofL=new THREE.PointLight('#fff0d6',45,16,1.3);ofL.position.set(OF.x,4,OF.z+3);scene.add(ofL);
const PR=V(-100,0,40);{const fl=mesh(new THREE.PlaneGeometry(20,20).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#5a3a32',roughness:.7}),false,true);fl.position.copy(PR).setY(.02);scene.add(fl);
  const cu=[];for(let i=0;i<30;i++)cu.push(new THREE.CylinderGeometry(.25,.25,5,8).translate(PR.x-7.5+i*.5,2.5,PR.z-3));scene.add(mesh(mergeGeos(cu),new THREE.MeshStandardMaterial({color:'#2a3a5a',roughness:.9}),false));}
const pod=mesh(prof([[-.7,0],[.7,0],[.55,1.2],[-.55,1.2]],.6,.03),new THREE.MeshStandardMaterial({map:rep(TX.wood,1,1),color:'#6b4a30',roughness:.8}));pod.position.set(PR.x,0,PR.z-1);scene.add(pod);
{const mics=[];[-.25,0,.25].forEach((x,i)=>{mics.push(new THREE.CylinderGeometry(.012,.012,.45,6).rotateX(.5).translate(PR.x+x,1.35,PR.z-.85),new THREE.SphereGeometry(.05,8,6).scale(1,1.4,1).translate(PR.x+x,1.55,PR.z-.72))});scene.add(mesh(mergeGeos(mics),new THREE.MeshStandardMaterial({color:'#2b2b2e',roughness:.4}),false))}
const prL=new THREE.PointLight('#fff1d6',45,18,1.3);prL.position.set(PR.x,4,PR.z+3);scene.add(prL);
/* Forma room kit: the Blue Book office and the press room */
{const FA=(k,P,x,y,z,ry=0)=>{const a=formaActor(k,{seed:Math.round(Math.abs(P.x+x*7+z))});a.position.set(P.x+x,y,P.z+z);a.rotation.y=ry;scene.add(a);return a};
 FA('ruang-kantor-lebar',OF,0,.025,.65);FA('perabot-lemari-buku',OF,-5.1,0,-2.5);FA('perabot-lemari-buku',OF,-3.95,0,-2.5);FA('perabot-jam-dinding',OF,1.6,2.75,-2.82);
 FA('perabot-gantungan',OF,5.3,0,1.5);FA('perabot-lampu-gantung',OF,1.5,3.4,.8);FA('perabot-lampu-gantung',OF,-2.5,3.4,.8);FA('perabot-radio',OF,-5.3,0,.6,Math.PI/2);FA('perabot-kursi',OF,1.5,0,1.65,Math.PI);
 FA('ruang-aula-lebar',PR,0,.025,3.3);FA('perabot-jam-dinding',PR,5.5,3.4,-3.05);[-4,0,4].forEach(x=>FA('perabot-lampu-gantung',PR,x,4.8,1));for(let rr=0;rr<2;rr++)for(let i=0;i<4;i++){FA('perabot-kursi',PR,-6.6+i*.7,0,2.0+rr*1.1,Math.PI);FA('perabot-kursi',PR,4.4+i*.7,0,2.0+rr*1.1,Math.PI)}}
const flashB=new THREE.Mesh(new THREE.SphereGeometry(.3,8,6),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));flashB.layers.set(L_FX);scene.add(flashB);
// ---- characters + cards ----
const fA=char3D('farmer',1.8),fB=char3D('lady',1.75),fC=char3D('tourist',1.75),fD=char3D('suit',1.85),afo=char3D('officer',1.9),rep1=char3D('reporter',1.8),ph1=char3D('photog',1.8);[fA,fB,fC,fD,afo,rep1,ph1].forEach(c=>scene.add(c));const reps=twins(rep1,2);
const bubble=cardMesh(420,300,1.4,(g,s)=>{g.lineWidth=9;g.strokeStyle='#1b1519';g.fillStyle='#fbf4e4';g.beginPath();g.ellipse(210,130,190,110,0,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(120,220);g.lineTo(80,290);g.lineTo(170,232);g.closePath();g.fill();g.stroke();
  g.font='900 76px Poppins, Arial';g.textAlign='center';g.fillStyle='#d23a2a';g.fillText(s.txt||'UFO?!',210,158)});bubble.visible=false;scene.add(bubble);
const graphCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const boardCard=cardMesh(900,600,2.6,(g,s)=>{g.fillStyle='#7a5a3a';g.fillRect(0,0,900,600);g.fillStyle='#e9e2c8';g.fillRect(24,24,852,552);g.strokeStyle='#9ab0c0';g.lineWidth=2;for(let i=0;i<12;i++){g.beginPath();g.moveTo(24+i*72,24);g.lineTo(24+i*72,576);g.stroke();g.beginPath();g.moveTo(24,24+i*50);g.lineTo(876,24+i*50);g.stroke()}
  g.fillStyle='#b8c9a0';g.beginPath();g.moveTo(80,140);g.bezierCurveTo(260,60,600,90,820,160);g.lineTo(800,460);g.bezierCurveTo(600,520,300,520,90,430);g.closePath();g.fill();g.strokeStyle='#6a7a50';g.lineWidth=4;g.stroke();
  const pins=[[200,250],[310,330],[420,210],[520,300],[640,250],[720,360],[360,420],[580,410]];if(s.st!=='reports'){g.setLineDash([16,10]);g.strokeStyle='#2b5fa0';g.lineWidth=7;g.beginPath();g.moveTo(140,300);g.bezierCurveTo(300,180,520,380,780,280);g.stroke();g.beginPath();g.moveTo(160,440);g.bezierCurveTo(360,380,560,460,760,400);g.stroke();g.setLineDash([])}
  pins.forEach(([x,y],i)=>{g.fillStyle='#d23a2a';g.beginPath();g.arc(x,y,13,0,7);g.fill();g.strokeStyle='#1b1519';g.lineWidth=3;g.stroke();if(s.st==='sched'&&i<(s.n||0)){g.strokeStyle='#2e9a4a';g.lineWidth=8;g.beginPath();g.moveTo(x-12,y-30);g.lineTo(x-2,y-20);g.lineTo(x+18,y-46);g.stroke()}});
  if(s.st==='sched'){g.fillStyle='#fbf7ec';g.fillRect(600,40,250,120);g.strokeStyle='#1b1519';g.lineWidth=4;g.strokeRect(600,40,250,120);g.fillStyle='#1b1519';g.font='800 24px "Courier New", monospace';['JADWAL TERBANG','17:40  ✈','18:05  ✈','18:30  ✈'].forEach((l,i)=>g.fillText(l,615,70+i*27))}});
redraw(boardCard,{st:'reports'});boardCard.visible=false;scene.add(boardCard);
const hushCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const excuseCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const atticCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const studyCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const pieCard=new THREE.Group(); /* [uji] kartu tak terpakai */
makeMist([{c:V(0,0,-140),r:[260,50],n:22,s:[40,80],y:[1,8],op:.26},{c:V(0,0,-60),r:[380,300],n:20,s:[60,120],y:[70,110],op:.38,drift:3}],{seed:11});
const sm=c=>new THREE.MeshStandardMaterial({color:c,roughness:.6});
// ---- street explainers next to Opa: a report-count bar chart, a desk with the file (RAHASIA → DIAKUI), a 3D pie ----
const UB=[...Array(6)].map((_,i)=>{const m=mesh(new THREE.BoxGeometry(.28,1,.28).translate(0,.5,0),sm(i>=4?'#d23a2a':'#5a7aa0'));m.position.set(3.0+i*.36,0,7.0);scene.add(m);m.visible=false;return m});
const FD=PK.desk();FD.position.set(3.55,0,7.2);FD.rotation.y=-.25;scene.add(FD);FD.visible=false;
const fdoc=mesh(new THREE.PlaneGeometry(.3,.4).rotateX(-Math.PI/2),sm('#f4efe2'));fdoc.position.set(-.05,.805,.05);FD.add(fdoc);
const fstamp=new THREE.Group();{fstamp.add(mesh(new THREE.BoxGeometry(.16,.04,.09).translate(0,.02,0),sm('#2a2a2a')));fstamp.add(mesh(new THREE.CylinderGeometry(.025,.035,.12,10).translate(0,.1,0),sm('#6a3a20')));fstamp.add(mesh(new THREE.SphereGeometry(.045,12,10).translate(0,.19,0),sm('#6a3a20')))}FD.add(fstamp);
const fink=mesh(new THREE.PlaneGeometry(.18,.08).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#c0262c'}));fink.position.set(-.04,.808,.1);fink.rotation.y=.2;FD.add(fink);
const PIE=new THREE.Group();{const a=Math.PI*2*.55;const u=mesh(new THREE.CylinderGeometry(.34,.34,.07,40,1,false,0,a),sm('#d23a2a'));u.name='u2';PIE.add(u);PIE.add(mesh(new THREE.CylinderGeometry(.34,.34,.05,40,1,false,a,Math.PI*2-a),sm('#9aa0a8')))}
PIE.position.set(0,.86,0);FD.add(PIE);
// ---- attic analogy: a dormer on the house behind Opa with a wandering flashlight; then inside the attic ----
const DORM=new THREE.Group();{const w=sm('#f0d2c0');DORM.add(mesh(new THREE.BoxGeometry(1.0,.8,.9).translate(0,.4,0),w));const rf=mesh(new THREE.BoxGeometry(1.15,.06,1.05),sm('#5a4a44'));rf.position.set(0,.86,0);rf.rotation.x=.35;DORM.add(rf)}
const dwin=mesh(new THREE.PlaneGeometry(.6,.5),new THREE.MeshBasicMaterial({color:'#141a28',toneMapped:false}));dwin.position.set(0,.42,.46);DORM.add(dwin);
const dspot=mesh(new THREE.CircleGeometry(.16,20),new THREE.MeshBasicMaterial({color:'#fff6c8',transparent:true,opacity:1,toneMapped:false,depthWrite:false}),false,false);dspot.position.set(0,.42,.47);dspot.layers.set(L_FX);DORM.add(dspot);
DORM.position.set(6,3.75,-9.05);scene.add(DORM);DORM.visible=false;
const ATT=V(-60,20,80);const ATTIC=new THREE.Group();ATTIC.position.copy(ATT);scene.add(ATTIC);ATTIC.visible=false;
{const wd=new THREE.MeshStandardMaterial({map:rep(TX.wood,3,3),color:'#6a4a30',roughness:.8});ATTIC.add(mesh(new THREE.BoxGeometry(5,.1,5),wd));[-1,1].forEach(k=>{const p=mesh(new THREE.BoxGeometry(3.4,.08,5),wd);p.position.set(k*1.2,1.2,0);p.rotation.z=-k*.75;ATTIC.add(p)});ATTIC.add(mesh(new THREE.BoxGeometry(5,3,.1).translate(0,1.2,-2.4),wd));[-2.45,2.45].forEach(x=>ATTIC.add(mesh(new THREE.BoxGeometry(.1,3,5).translate(x,1.2,0),wd)));{const al=new THREE.PointLight('#ffd9a0',4,8,1.2);al.position.set(0,2.2,1.5);ATTIC.add(al)}
 const cb=sm('#b8915a'),r=rng(111);for(let i=0;i<11;i++){const s2=.3+r()*.25;const b=mesh(new THREE.BoxGeometry(s2,s2*.8,s2).translate(0,s2*.4,0),cb);b.position.set(-1.6+r()*3.2,.05+(i>7?.3:0),-1.9+r()*1.2);b.rotation.y=r();ATTIC.add(b)}}
const attL=new THREE.SpotLight('#fff0c0',30,8,.35,.5,1.2);scene.add(attL,attL.target);attL.visible=false;
const torchBeam=mesh(new THREE.ConeGeometry(.5,2.2,18,1,true).translate(0,-1.1,0),new THREE.MeshBasicMaterial({color:'#fff3c0',transparent:true,opacity:.12,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,toneMapped:false}),false,false);torchBeam.layers.set(L_FX);scene.add(torchBeam);torchBeam.visible=false;
const CA_OFF=['k9'];
// ---- penggaris ketinggian (k9): batang ukur kuning + garis level putus-putus ke tiap pesawat ----
const RUL=new THREE.Group();scene.add(RUL);RUL.visible=false;{const yb=new THREE.MeshBasicMaterial({color:'#ffd21f',toneMapped:false,fog:false,depthTest:false}),bk=new THREE.MeshBasicMaterial({color:'#1b1519',toneMapped:false,fog:false,depthTest:false});
 const bar=new THREE.Group();bar.add(mesh(new THREE.BoxGeometry(1.1,1,.2).translate(0,.5,0),yb));bar.add(mesh(new THREE.BoxGeometry(1.7,1.02,.1).translate(0,.5,-.15),bk));bar.name='bar';RUL.add(bar);
 for(let i=0;i<=18;i++){const tk=new THREE.Group();const w=i%9?1.2:2.6;tk.add(mesh(new THREE.BoxGeometry(w,.55,.2),yb));tk.add(mesh(new THREE.BoxGeometry(w+.5,1.05,.1).translate(0,0,-.15),bk));tk.position.set(-w/2,-68+i*(68/18),0);tk.name='tk'+i;RUL.add(tk)}
 [['lvS',0],['lvL',-34]].forEach(([n,y])=>{const g=new THREE.Group();for(let i=0;i<14;i++){g.add(mesh(new THREE.BoxGeometry(1.1,.55,.2).translate(-1-i*1.8,0,0),yb));g.add(mesh(new THREE.BoxGeometry(1.5,.95,.1).translate(-1-i*1.8,0,-.15),bk))}g.position.y=y;g.name=n;RUL.add(g)})}
Object.assign(Y,{ufoR:NOTXT(),secret:NOTXT(),ack:NOTXT(),pctU:NOTXT(),ex1:NOTXT(),ex2:NOTXT(),ex3:NOTXT(),ex4:NOTXT(),box:NOTXT(),y55:makeYear('1955'),k18:makeYear('18 KM'),k9:NOTXT(),y97:NOTXT()});
//@@STORY
MUSIC_MODE='eerie';PRESET_B='night';
const PROPER=new Set(['ufo','amerika','u-2','angkatan','udara','cia']);
const FIX={'yu':'U','tu':'2','ef':'F','si':'C','ai':'I','ei':'A'};
const t_hookEnd=A('tahun',2);
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "Separuh laporan Yu Ef O tahun 50 sampai" → 'laporan' = fA,fB | cerita | wail,static | O(Z,[-1,1.2,12],[-.4,1.1,11],[3,6,-20]) fov50 | fA,fB | 0.60s
// h3 | "60-an..." → Opa | opa | - | HOSTCAM() | Opa | -
// h2 | "ternyata pesawat mata-mata." → 'mata-mata' = spy | flash-forward | whoosh,jet | V(-9,2.6,11)) fov44 | spy | 5.12s
// y55 | "Tahun 1955," → '1955' = Y.y55 | cerita | timpani | O(AB,[-12,3,26],[-10,3.2,23],[0,4,-6]) fov48 | Y.y55 | 6.72s
// takeoff | "Amerika mulai menerbangkan" → 'menerbangkan' = spy | cerita | jet | O(AB,[-2,1.4,24],[-1,1.6,23],[0,1.6,12]) fov46 | spy | 9.76s
// takeoff2 | "pesawat rahasia Yu Tu." → 'rahasia' = spy | glide | - | O(AB,[9,1.3,22],[8,1.4,21],[0,1.6,12]) fov40 | spy | 10.76s
// alt | "Tingginya lebih dari delapan belas kilometer." → 'delapan' = spy | cerita | timpani | V(-14,-4,20)) fov50 | spy | 13.60s
// airliner | "Pesawat penumpang saat itu terbang di sekitar" → 'penumpang' = liner | cerita | - | V(-8,2,12)) fov44 | liner | 15.68s
// k9 | "sembilan kilometer." → 'sembilan' = liner,spy | cerita | pop | V(HI.x-20+t*5.5,HI.y-24,HI.z+66) fov58 | liner,spy | 17.68s
// sunset | "Jadi saat senja, matahari sudah tenggelam buat" → 'senja' = ()=>[[-6,0,-8],[6,8,0]] | cerita | wail | O(Z,[0,7,19],[0,6.6,18],[0,7.4,-40]) fov48 | ()=>[[-6,0,-8],[6,8,0]] | 19.64s
// ground | "orang di darat..." → 'orang' = fA,fC | cerita | - | O(Z,[-4,1.6,10],[-3.6,1.6,9.2],[0,2.2,2]) fov44 | fA,fC | 21.52s
// wing | "tapi sayap perak Yu Tu masih" → 'sayap' = spy | cerita | beep | V(-1.5,1.6,7.4)) fov40 | spy | 23.12s
// wing2 | "memantulkan cahaya." → 'cahaya' = spy | glide | - | V(-7,1.2,11)) fov42 | spy | 25.36s
// below | "Dari bawah, kelihatan seperti" → 'bawah' = ()=>[[G0.x-12,G0.y-12,G… | cerita | - | O(Z,[2,1.4,6],[2.2,1.3,5.6],[8,14,-40]) fov48 | ()=>[[G0.x-12,G0.y-12,G… | 26.40s
// glow | "benda bersinar yang melayang di langit gelap." → 'bersinar' = ()=>[[G0.x-4,G0.y-4,G0.… | cerita | wail | O(Z,[2,1.6,6],[2.1,1.6,5.8],[12,40,-80]) fov22 | ()=>[[G0.x-4,G0.y-4,G0.… | 28.12s
// pilot | "Pilot maskapai melapor." → 'pilot' = liner | cerita | static | V(9,1.2,9)) fov44 | liner | 30.32s
// warga | "Warga melapor." → 'warga' = fA,fB | cerita | squawk,pop | O(Z,[1,1.7,10],[.8,1.7,9.4],[0,2.0,3]) fov46 | fA,fB | 32.00s
// surge | "Laporan Yu Ef O melonjak." → 'melonjak' = UB | glide | timpani,tick,pop | O(Z,[3.9,1.7,12.6],[3.85,1.7,12.2],[3.9,1.2,7.0] fov40 | UB | 34.40s
// office | "Untungnya, Angkatan Udara bisa" → 'angkatan' = boardCard | cerita | - | O(OF,[4.4,2.4,8.8],[4,2.4,8.2],[-.4,1.5,-1]) fov46 | boardCard | 36.32s
// match | "mencocokkan laporan itu dengan" → 'mencocokkan' = boardCard | glide | type |  | boardCard | 37.44s
// sched | "jadwal terbang Yu Tu." → 'jadwal' = boardCard | glide | beep | O(OF,[.4,1.9,3.4],[.3,1.9,3.0],[0,2.2,-2.6]) fov44 | boardCard | 38.96s
// sial | "Sialnya..." → Opa | opa | whoosh |  | Opa | -
// hush | "mereka tidak boleh bilang." → 'bilang' = FD | glide | thud,clang,stamp | O(Z,[3.7,1.75,9.3],[3.65,1.72,9.1],[3.55,.95,7.2 fov40 | FD | 42.48s
// press | "Maka penjelasan resminya:" → 'penjelasan' = afo | cerita | click | O(PR,[2.6,1.6,6.4],[2.2,1.7,5.6],[0,1.6,-1]) fov44 | afo | 43.76s
// excuse | "kristal es, inversi suhu, fenomena alam." → Opa | opa | pop |  | Opa | -
// attic1 | "Bayangkan tetanggamu panik lihat" → Opa | opa · glide | pop |  | Opa | -
// attic2 | "lampu aneh di loteng..." → 'lampu' = ()=>[[5.2,2.9,-8.3],[6.… | cerita | wail,creak | P3([7.0,3.3,-1.2],[6.8,3.45,-2.0],sp) fov36 | ()=>[[5.2,2.9,-8.3],[6.… | 50.00s
// attic3 | "padahal itu kamu, lagi mencari kardus." → 'kamu' = ()=>[[ATT.x-1,ATT.y,ATT… | glide | creak,paper,thud | V(.5,1.4,3.9)) fov42 | ()=>[[ATT.x-1,ATT.y,ATT… | 52.12s
// study | "Rahasia ini baru diakui dalam studi Si Ai Ei" → 'diakui' = FD | cerita | thud,clang,stamp | O(Z,[3.7,1.75,9.3],[3.65,1.72,9.1],[3.55,.95,7.2 fov40 | FD | 55.44s
// y97 | "tahun 1997:" → '1997' = ()=>[[-8,0,-14],[8,8,-4… | cerita | timpani | O(Z,[-6,4,26],[-5,4.2,23],[0,6,-10]) fov48 | ()=>[[-8,0,-14],[8,8,-4… | 57.60s
// pie | "lebih dari separuh laporan Yu Ef O" → 'separuh' = PIE | cerita | pop | O(Z,[3.8,1.9,9.4],[3.75,1.85,9.15],[3.55,.95,7.2 fov40 | PIE | 60.56s
// recap | "akhir 50-an sampai 60-an," → 'akhir' = spy | cerita | - | V(-10,-3,14)) fov44 | spy | 62.04s
// reveal | "ternyata penerbangan pengintai." → 'pengintai' = ()=>[[AB.x-6,0,AB.z-6],… | cerita | jet,whoosh | O(AB,[5,2.2,12],[4,2.0,10],[0,1.4,-3]) fov44 | ()=>[[AB.x-6,0,AB.z-6],… | 65.40s
// final1 | "Karena kadang, alien paling meyakinkan..." → Opa | opa | - | HOSTCAM() | Opa | -
// final2 | "adalah rahasia negara." → Opa | opa | - | O(Z,[3.3,1.85,12.2],[3.25,1.85,12.0],[2.95,1.95, fov36 | Opa | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[[0,'h1'],[A('60-an',1),'h3'],[A('ternyata',1),'h2'],
  [A('tahun',2),'y55'],[A('amerika'),'takeoff'],[A('pesawat',2),'takeoff2'],[A('tingginya'),'alt'],[A('pesawat',3),'airliner'],[A('sembilan'),'k9'],[A('jadi'),'sunset'],[A('orang'),'ground'],[A('tapi'),'wing'],[A('memantulkan'),'wing2'],[A('dari',2),'below'],[A('benda'),'glow'],
  [A('pilot'),'pilot'],[A('warga'),'warga'],[A('laporan',2),'surge'],[A('untungnya'),'office'],[A('mencocokkan'),'match'],[A('jadwal'),'sched'],[A('sialnya'),'sial'],[A('mereka'),'hush'],[A('maka'),'press'],
  [A('kristal'),'excuse'],[A('bayangkan'),'attic1'],[A('lampu'),'attic2'],[A('padahal'),'attic3'],[A('rahasia',2),'study'],[A('tahun',3),'y97'],[A('lebih',2),'pie'],[A('akhir'),'recap'],[A('ternyata',2),'reveal'],
  [A('karena'),'final1'],[A('adalah'),'final2'],[END+5,'end']];
// [911] sub-shot → set asal
const BASE={takeoff2:'takeoff',wing2:'wing'},B=id=>BASE[id]||id;
const FLASH_FWD=['h2']; // hook = klimaks: 'UFO' itu ternyata U-2
const HOST_SHOTS=['h3','sial','excuse','attic1','final1','final2'];
const GLIDE={surge:0.8,match:0.8,sched:0.8,hush:0.8,attic1:0.8,attic3:0.8,takeoff2:.7,wing2:.6};
CAP_HIDE.push([A('tahun',2),A('1955',1,true)],[A('delapan'),A('kilometer',1,true)]);
const DIPS=[[A('tahun',2),'#0b0d14',.22],[A('tahun',3),'#000000',.22]];
const IRIS=[[A('bayangkan'),.5],[A('karena'),.5]];
const FLASHES=[[A('maka')+.4,.12,.4],[A('maka')+1.1,.12,.35]];
const IMPACTS=[[.05,.04],[A('ternyata',1),.06],[t_hookEnd,.04],[A('melonjak'),.06],[A('bilang'),.05],[A('kardus'),.06],[A('1997'),.05],[A('negara'),.05]];
function upos(t,sid){ // spy-plane + airliner pose per shot (used by rig AND update)
  spy.visible=true;liner.visible=false;spy.userData.gear.visible=false;spy.rotation.set(0,0,0);spy.userData.glint.material.opacity=0;
  if(['h2','alt','wing','recap','k9'].includes(sid)){const k=t;spy.position.set(HI.x-40+k*6,HI.y+(sid==='alt'?-8+(t-A('tingginya'))*2:0),HI.z);if(sid==='alt')spy.rotation.z=.12;
    if(sid!=='alt'){spy.userData.glint.position.set(-.3,.15,sid==='wing'?2.6:1.6);spy.userData.glint.scale.setScalar(.22+.06*Math.sin(t*5));spy.userData.glint.material.opacity=.8}}
  else if(sid==='takeoff'){const k=t-A('amerika');spy.position.set(AB.x-30+k*k*4,.82+Math.max(0,k-1.4)*1.6,AB.z+12);spy.rotation.z=Math.max(0,Math.min(.18,(k-1.2)*.2));spy.userData.gear.visible=true}
  else spy.visible=false;
  if(['airliner','k9','pilot'].includes(sid)){liner.visible=true;liner.position.set(HI.x-30+t*5,HI.y-34,HI.z+(sid==='k9'?0:10));liner.rotation.set(0,0,0);liner.userData.props.forEach(p=>p.rotation.x=t*40)}
}
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);upos(t,s.id);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'night',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],a[1],o.z+a[2]],[o.x+b[0],b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],l[1],o.z+l[2])};const Z=V(0,0,0);
  const HOSTCAM=()=>{O(Z,[3.9,1.8,14.4],[3.8,1.8,14.0],[3.5,2.0,8.4]);r.dof=.35;r.focus=V(2.7,1.6,9)};
  const SP=spy.position,LN=liner.position;
  switch(B(s.id)){
    case 'h1': O(Z,[-1,1.2,12],[-.4,1.1,11],[3,6,-20]);r.fov=50;r.creep=0;break;
    case 'h2': r.pos=SP.clone().add(V(-9,2.6,11));r.look=SP.clone().add(V(1,0,0));r.pb='golden';r.fov=44;r.creep=0;break;
    case 'y55': O(AB,[-12,3,26],[-10,3.2,23],[0,4,-6]);r.pb='golden';r.preset=.7;r.fov=48;r.creep=0;break;
    case 'takeoff': O(AB,[-2,1.4,24],[-1,1.6,23],[0,1.6,12]);r.look=SP.clone().add(V(0,.6,0));r.pb='golden';r.preset=.7;r.fov=46;r.creep=0;break;
    case 'alt': r.pos=SP.clone().add(V(-14,-4,20));r.look=SP.clone().add(V(2,-3,0));r.pb='golden';r.fov=50;r.creep=0;break;
    case 'airliner': r.pos=LN.clone().add(V(-8,2,12));r.look=LN.clone().add(V(1,0,0));r.pb='golden';r.preset=.8;r.fov=44;r.creep=0;break;
    case 'k9': r.pos=V(HI.x-20+t*5.5,HI.y-24,HI.z+66);r.look=V(HI.x-25+t*5.5,HI.y-27,HI.z);r.pb='golden';r.fov=58;r.creep=0;break;
    case 'sunset': O(Z,[0,7,19],[0,6.6,18],[0,7.4,-40]);r.pb='dusk';r.preset=lerp(.6,1,sp);r.fov=48;break;
    case 'ground': O(Z,[-4,1.6,10],[-3.6,1.6,9.2],[0,2.2,2]);r.preset=1;r.fov=44;break;
    case 'wing': r.pos=SP.clone().add(V(-1.5,1.6,7.4));r.look=SP.clone().add(V(-.3,0,2.4));r.pb='golden';r.fov=40;r.creep=.003;break;
    case 'below': O(Z,[2,1.4,6],[2.2,1.3,5.6],[8,14,-40]);r.fov=48;break;
    case 'glow': O(Z,[2,1.6,6],[2.1,1.6,5.8],[12,40,-80]);r.fov=22;r.creep=.004;break;
    case 'pilot': r.pos=LN.clone().add(V(9,1.2,9));r.look=LN.clone().add(V(3,.4,0));r.pb='dusk';r.fov=44;r.creep=0;break;
    case 'warga': O(Z,[1,1.7,10],[.8,1.7,9.4],[0,2.0,3]);r.fov=46;break;
    case 'surge': O(Z,[3.9,1.7,12.6],[3.85,1.7,12.2],[3.9,1.2,7.0]);r.fov=40;r.preset=.9;break;
    case 'hush': O(Z,[3.7,1.75,9.3],[3.65,1.72,9.1],[3.55,.95,7.2]);r.fov=40;r.preset=.9;break;
    case 'office': O(OF,[4.4,2.4,8.8],[4,2.4,8.2],[-.4,1.5,-1]);r.preset=.2;r.pb='golden';r.fov=46;break;
    case 'match': case 'sched': O(OF,[.4,1.9,3.4],[.3,1.9,3.0],[0,2.2,-2.6]);r.preset=.2;r.pb='golden';r.fov=44;r.creep=.003;break;
    case 'press': O(PR,[2.6,1.6,6.4],[2.2,1.7,5.6],[0,1.6,-1]);r.preset=.2;r.pb='golden';r.fov=44;break;
    case 'study': O(Z,[3.7,1.75,9.3],[3.65,1.72,9.1],[3.55,.95,7.2]);r.fov=40;r.preset=.9;break;
    case 'y97': O(Z,[-6,4,26],[-5,4.2,23],[0,6,-10]);r.fov=48;r.creep=0;break;
    case 'pie': O(Z,[3.8,1.9,9.4],[3.75,1.85,9.15],[3.55,.95,7.2]);r.fov=40;r.preset=.9;break;
    case 'recap': r.pos=SP.clone().add(V(-10,-3,14));r.look=SP.clone();r.pb='golden';r.fov=44;r.creep=0;break;
    case 'reveal': O(AB,[5,2.2,12],[4,2.0,10],[0,1.4,-3]);r.fov=44;r.creep=0;break;
    case 'sial': case 'excuse': case 'attic1': case 'final1': HOSTCAM();if(s.id==='attic1'){r.look=V(4.4,2.9,2);r.pos=V(3.3,1.7,15.2)}break;
    case 'attic2': r.pos=P3([7.0,3.3,-1.2],[6.8,3.45,-2.0],sp);r.look=V(6,3.7,-7.5);r.fov=36;r.preset=1;break;   /* the dormer window */
    case 'attic3': r.pos=ATT.clone().add(V(.5,1.4,3.9));r.look=ATT.clone().add(V(-.1,.95,-.8));r.fov=42;r.preset=.6;r.fill=1.6;break;   /* inside: it's you, looking for a box */
    case 'final2': O(Z,[3.3,1.85,12.2],[3.25,1.85,12.0],[2.95,1.95,9.0]);r.fov=36;r.creep=.004;break;
    default: O(Z,[3.6,1.9,14],[8,6,24],[1,3,0]);r.fov=46;r.creep=0;
  }
  switch(s.id){ // [911] sudut kamera sub-shot
    case 'h3': HOSTCAM();break;
    case 'takeoff2': O(AB,[9,1.3,22],[8,1.4,21],[0,1.6,12]);r.look=SP.clone().add(V(0,.6,0));r.fov=40;break;
    case 'wing2': r.pos=SP.clone().add(V(-7,1.2,11));r.look=SP.clone();r.fov=42;break;
  }
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}

// Narasi → Layar (STANDAR 001)
const SUBJ={
  h1:{say:'laporan',at:subjBox(fA,fB)}, h2:{say:'mata-mata',at:subjBox(spy)}, y55:{say:'1955',at:subjBox(Y.y55)}, takeoff:{say:'menerbangkan',at:subjBox(spy)}, takeoff2:{say:'rahasia',at:subjBox(spy)},
  alt:{say:'delapan',at:subjBox(spy)}, airliner:{say:'penumpang',at:subjBox(liner)}, k9:{say:'sembilan',at:subjBox(liner,spy)}, sunset:{say:'senja',at:()=>[[-6,0,-8],[6,8,0]]}, ground:{say:'orang',at:subjBox(fA,fC)},
  wing:{say:'sayap',at:subjBox(spy)}, wing2:{say:'cahaya',at:subjBox(spy)}, below:{say:'bawah',at:()=>[[G0.x-12,G0.y-12,G0.z-6],[G0.x+12,G0.y+12,G0.z+6]]}, glow:{say:'bersinar',at:()=>[[G0.x-4,G0.y-4,G0.z-4],[G0.x+4,G0.y+4,G0.z+4]]},
  pilot:{say:'pilot',at:subjBox(liner)}, warga:{say:'warga',at:subjBox(fA,fB)}, surge:{say:'melonjak',at:subjBox(...UB)}, office:{say:'angkatan',at:subjBox(boardCard)}, match:{say:'mencocokkan',at:subjBox(boardCard)}, sched:{say:'jadwal',at:subjBox(boardCard)},
  hush:{say:'bilang',at:subjBox(FD)}, press:{say:'penjelasan',at:subjBox(afo)}, attic2:{say:'lampu',at:()=>[[5.2,2.9,-8.3],[6.8,4.5,-6.7]]}, attic3:{say:'kamu',at:()=>[[ATT.x-1,ATT.y,ATT.z-1.5],[ATT.x+1,ATT.y+2,ATT.z+.5]]},
  study:{say:'diakui',at:subjBox(FD)}, y97:{say:'1997',at:()=>[[-8,0,-14],[8,8,-4]]}, pie:{say:'separuh',n:2,at:subjBox(PIE)}, recap:{say:'akhir',at:subjBox(spy)}, reveal:{say:'pengintai',at:()=>[[AB.x-6,0,AB.z-6],[AB.x+6,5,AB.z+2]]},
};
// QA_OK — ditinjau 6 Des 2026 (contact sheet + frame CAM): temuan qa-clip ini sengaja/positif palsu.
//   PROP/CHAR = kotak-batas grup yang bertumpuk (deret kendaraan, bangunan latar, benda di dalam tenda/ruang, benda parkir di y −200)
//   CAM = kamera di dalam kotak-batas grup besar (interior sengaja: tenda, kabin, terowongan; atau grup latar), frame dicek bersih
//   EDGE = figuran di tepi frame pada shot rapat, bukan subjek
const QA_OK={'*':["PROP Group@-105,0,-2 × Group@-104,0,-3", "PROP Group@-105,0,-2 × Group@-105,0,-3", "PROP Group@6,0,-12 × Group@6,4,-9"],
  below:["EDGE char:tourist"],
  ground:["EDGE char:lady", "EDGE char:tourist"],
  warga:["EDGE char:farmer", "EDGE char:suit"]};
// LIGHT_FIX — cahaya terbaca per shot (tools/qa-light.mjs --fix): key = lampu lembut dari kamera, exp = pengali eksposur
const LIGHT_FIX={ground:{key:0.8,exp:1},surge:{key:0.8,exp:1},attic2:{key:2.8,exp:1},attic3:{key:0.8,exp:1},y97:{key:0.8,exp:1}};
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.wail(w,2.2,.25);S.static(w+.4,.6)}],[A('ternyata',1),(S,w)=>{S.whoosh(w);S.jet(w+.1,1.6,.6)}],[t_hookEnd-.05,(S,w)=>S.whoosh(w)],[A('1955'),(S,w)=>S.timpani(w)],[A('amerika'),(S,w)=>S.jet(w,2.4)],
  [A('delapan'),(S,w)=>S.timpani(w)],[A('sembilan'),(S,w)=>S.pop(w)],[A('senja'),(S,w)=>S.wail(w,2,.2)],[A('perak'),(S,w)=>{S.beep(w,2200,.15);S.beep(w+.2,2600,.15)}],[A('bersinar'),(S,w)=>S.wail(w,1.6,.3)],
  [A('maskapai'),(S,w)=>S.static(w,.8)],[A('warga'),(S,w)=>{S.squawk(w);S.pop(w+.4)}],[A('melonjak'),(S,w)=>S.timpani(w)],[A('mencocokkan'),(S,w)=>S.type(w,10)],[A('jadwal'),(S,w)=>{S.beep(w,1200);S.beep(w+.3,1500)}],
  [A('sialnya'),(S,w)=>S.whoosh(w)],[A('bilang'),(S,w)=>{S.thud(w,.9);S.clang(w,600,.3)}],[A('maka')+.4,(S,w)=>S.click(w)],[A('maka')+1.1,(S,w)=>S.click(w)],[A('es'),(S,w)=>S.pop(w)],[A('suhu'),(S,w)=>S.pop(w)],[A('alam'),(S,w)=>S.pop(w)],
  [A('bayangkan'),(S,w)=>S.pop(w)],[A('loteng'),(S,w)=>S.wail(w,1,.25)],[A('kardus'),(S,w)=>S.creak(w,.4)],[A('diakui'),(S,w)=>{S.thud(w,.8);S.clang(w,800,.3)}],[A('1997'),(S,w)=>S.timpani(w)],[A('separuh',2),(S,w)=>S.pop(w)],
  [A('pengintai'),(S,w)=>S.jet(w,1.6)],[A('karena')-.15,(S,w)=>S.whoosh(w)],
  /*explainer-sfx*/...[[A('laporan',2),(S,w)=>S.tick(w,6,.5)],[A('melonjak'),(S,w)=>S.pop(w)],[A('bilang'),(S,w)=>S.stamp(w)],[A('kristal'),(S,w)=>S.pop(w,.6)],[A('inversi'),(S,w)=>S.pop(w,.6)],[A('fenomena'),(S,w)=>S.pop(w,.6)],[A('lampu'),(S,w)=>S.creak(w,1)],[A('kardus')-.3,(S,w)=>{S.paper(w,.8);S.thud(w+.4,.3)}],[A('diakui'),(S,w)=>S.stamp(w)],[A('lebih',2),(S,w)=>S.pop(w)]].filter(e=>e[0]>.3),
];
/* ambience beds per location (camera position → set) */
function ambBeds(t){let p;try{p=rig(t).pos}catch(e){return {night:.3,birds:.15,wind:.2}}if(!p)return {night:.3,birds:.15,wind:.2};if(p.y>60)return {wind:.6};const R=[[OF,10,{room:.35,typing:.35,radio:.15}],[PR,11,{room:.3,crowd:.3}],[ATT,6,{room:.3,clock:.25}],[AB,60,{wind:.45}]];for(const [c,r,b] of R){const dx=p.x-c.x,dz=p.z-c.z;if(dx*dx+dz*dz<r*r)return b}return {night:.3,birds:.15,wind:.2}}
function ambience(t){const a=ambience0(t)||{};return{...a,beds:{...ambBeds(t),...(a.beds||{})}}}
function ambience0(t){return{engine:0,strain:0}}
//@@UPDATE
  const bid=B(sid);
  const shS=shotAt(t),ltS=t-shS.t0;upos(t,bid);
  // night lights in town
  const nightT=['h1','ground','below','glow','warga','sial','excuse','attic1','attic2','attic3','final1','final2','surge','hush','study','pie','y97'].includes(bid);
  lampL.forEach(l=>l.intensity=nightT?22:bid==='sunset'?8*seg(t,shS.t0,shS.t1):0);LAMPS.forEach(l=>l.userData.bulb.visible=nightT||bid==='sunset');
  HOUSES.forEach(h=>h.userData.night(nightT||bid==='sunset'?1:0));
  // sun disc: only on the sunset shot (sinking)
  sunDisc.visible=bid==='sunset';if(sunDisc.visible){const k=seg(t,shS.t0,shS.t1);sunDisc.position.set(-6,30-k*16,-150);sunDisc.lookAt(camera.position)}
  // mystery glow
  const gOn=['h1','below','glow','ground','warga'].includes(bid)||(bid==='pilot');glowCore.visible=glowHalo.visible=gOn;
  if(gOn){const gp=bid==='pilot'?liner.position.clone().add(V(40,14,-30)):G0.clone().add(V(Math.sin(t*.4)*3+t*.3,Math.sin(t*.7)*1.2,0));glowCore.position.copy(gp);glowHalo.position.copy(gp);const pul=1+Math.sin(t*3)*.12;glowHalo.scale.setScalar((bid==='glow'?1.6:1)*pul*16);glowCore.scale.setScalar(bid==='glow'?1.3:1)}
  // press flashes
  flashB.visible=false;if(bid==='press'){[A('maka')+.4,A('maka')+1.1].forEach((f,i)=>{if(t>f&&t<f+.12){flashB.visible=true;flashB.position.set(PR.x-1.4+i*2.6,1.7,PR.z+3);flashB.scale.setScalar(2)}})}
  // characters
  [fA,fB,fC,fD,afo,rep1,ph1,...reps].forEach(c=>c.visible=false);
  const put=(c,x,z,st)=>{c.visible=true;c.position.set(x,0,z);billboardY(c);shadowAt(x,z);if(st)redraw(c,{...st,blink:st.blink??blinkAt(t+x)})};
  const UP={armR:[2.9,.3],handR:'point',armL:[.6,.4]};
  if(bid==='h1'){put(fA,-.6,5.2,{expr:'shock',...UP});put(fB,1.2,6.2,{expr:'worried',armL:[2.4,1.4],handL:'open'})}
  if(bid==='ground'){put(fA,-1,3.4,{expr:'worried'});put(fC,1.4,4.0,{expr:'neutral'});put(fB,-2.6,4.6,{expr:'neutral'})}
  if(bid==='below'||bid==='glow')put(fC,3.6,2.4,{expr:'shock',...UP});
  if(bid==='warga'){put(fA,-1.6,4.4,{expr:'shock',...UP});put(fB,.4,4.8,{expr:'shock',armL:[2.6,.3],armR:[2.6,.3],handL:'open',handR:'open'});put(fC,2.2,4.2,{expr:'worried',...UP});put(fD,-.6,6.4,{expr:'shock',armR:[1.4,1.6],handR:'fist'})}
  if(['office','match','sched','hush'].includes(bid)&&bid!=='hush')put(afo,OF.x+(bid==='office'?1.6:1.4),OF.z+(bid==='office'?2.2:.4),{expr:bid==='sched'?'grin':'stern',armR:[1.6,.5],handR:'point',look:-1});
  if(bid==='press'){put(afo,PR.x,PR.z-1.6,{expr:'smirk',armR:[1.4,.6],handR:'open',talk:speaking(t)?+(.3+.6*Math.abs(Math.sin(t*13))).toFixed(1):0});[[-1.8,3],[0,3.6],[2,3.2]].forEach(([x,z],i)=>put(i===1?ph1:i?reps[0]:rep1,PR.x+x,PR.z+z))}
  // cards
  const show=(card,on,pos,t0,base=1,st)=>{card.visible=on;if(!on)return;card.position.copy(pos);billboardY(card);popCard(card,t,t0,base);if(st)redraw(card,st)};
  const CP=V(3.3,1.0,7.6);
  show(bubble,bid==='pilot'||bid==='warga',bid==='pilot'?liner.position.clone().add(V(4,.9,.6)):V(.4,2.6,4.2),shS.t0+.15,bid==='pilot'?1.4:.9,{txt:bid==='pilot'?'UFO?!':'LIHAT!!'});
  graphCard.visible=false;
  UB.forEach((b,i)=>{b.visible=bid==='surge';if(b.visible){const k=clamp((t-shS.t0-.1-i*.12)/.35);b.scale.y=Math.max(.01,backOut(k)*(i<4?.35+i*.12:(i===4?1.2:2.1)*(t>A('melonjak')?1:.4)))}});pop3D(Y.ufoR,t,shS.t0+.1,[3.9,2.75,7.0],.18,0,bid==='surge');
  {const on=['hush','study','pie'].includes(bid);FD.visible=on;if(on){fdoc.visible=fstamp.visible=bid!=='pie';PIE.visible=bid==='pie';const ts=bid==='hush'?A('bilang'):A('diakui');const sk=smoother(seg(t,ts-.35,ts)),su=smoother(seg(t,ts+.25,ts+.6));fstamp.position.set(-.04,lerp(1.25,.81,sk)+su*.3,.1);fink.visible=bid!=='pie'&&t>ts;fink.material.color.set(bid==='study'?'#2e9a4a':'#c0262c');
     if(bid==='pie'){const k=smoother(seg(t,shS.t0,shS.t0+.8));PIE.scale.setScalar(Math.max(.01,backOut(k)));PIE.rotation.y=t*.4;PIE.getObjectByName('u2').position.y=.03*smoother(seg(t,A('lebih',2)+.3,A('lebih',2)+.7))}}
   pop3D(Y.secret,t,A('bilang'),FD.localToWorld(V(0,1.25,0)).toArray(),.11,-.25,bid==='hush');pop3D(Y.ack,t,A('diakui'),FD.localToWorld(V(0,1.25,0)).toArray(),.1,-.25,bid==='study');pop3D(Y.pctU,t,A('lebih',2)+.3,FD.localToWorld(V(0,1.3,0)).toArray(),.1,-.25,bid==='pie')}
  {const on=bid==='excuse';[[Y.ex1,A('kristal'),2.75],[Y.ex2,A('inversi'),2.4],[Y.ex3,A('fenomena'),2.05],[Y.ex4,A('fenomena')+.7,1.72]].forEach(([y,t0,h])=>pop3D(y,t,t0,[3.75,h,7.6],.2,0,on))}
  {const on=['attic1','attic2'].includes(bid);DORM.visible=on||bid==='attic3';if(DORM.visible){dspot.position.set(Math.sin(t*2.3)*.2,.42+Math.sin(t*3.1)*.12,.47);dspot.visible=on;dwin.material.color.set(on?'#3a3a2a':'#141a28')}
   const in3=bid==='attic3';ATTIC.visible=attL.visible=torchBeam.visible=in3;if(in3){const tp=ATT.clone().add(V(.35,1.45,-.2)),a=Math.sin(t*1.6)*.6;attL.position.copy(tp);attL.target.position.copy(ATT).add(V(-.4+Math.sin(t*1.6)*.8,.3,-1.8));torchBeam.position.copy(tp);torchBeam.lookAt(attL.target.position);torchBeam.rotateX(Math.PI/2);
     fC.visible=true;fC.position.copy(ATT).add(V(.3,.05,-.1));billboardY(fC);redraw(fC,{expr:'worried',armR:[1.4,.6],handR:'fist',armL:[.4,.3],look:-1,blink:blinkAt(t)})}
   pop3D(Y.box,t,A('kardus')-.2,ATT.clone().add(V(-.2,2.0,-.6)).toArray(),.11,0,in3)}
  show(boardCard,['office','match','sched'].includes(bid),V(OF.x,1.0,OF.z-2.8),-9,1,{st:bid==='office'?'reports':bid==='match'?'match':'sched',n:bid==='sched'?Math.floor((t-shS.t0)*6):0});boardCard.rotation.y=0;
  hushCard.visible=excuseCard.visible=atticCard.visible=studyCard.visible=pieCard.visible=false;
  // Opa
  const showH=HOST_SHOTS.includes(sid);host.visible=showH;hostShadow.visible=showH;
  if(showH){let hp=[2.7,9.0],st={expr:'smirk'};
    if(bid==='sial')st={expr:'deadpan',armR:[.25,.2],handR:'baton'};
    if(bid==='excuse')st={expr:'smirk',armL:[1.5,.1],handL:'point',armR:[.25,.2],handR:'baton',look:-1};
    if(bid==='attic1')st={expr:'grin',armL:[1.5,.1],handL:'point',armR:[.25,.2],handR:'baton',look:-1};
    if(bid==='attic2')st={expr:'worried',armL:[2.4,.4],handL:'open',armR:[.25,.2],handR:'baton',look:-1};
    if(bid==='attic3')st={expr:'grin',armR:[2.4,1.6],handR:'open',armL:[.25,.2],handL:'baton'};
    if(bid==='final1')st={expr:'smirk',armR:[1.4,.5],handR:'open',armL:[.25,.2],handL:'baton'};
    if(bid==='final2')st={expr:'wink',armR:[1.6,1.6],handR:'fist',armL:[.2,.2]};
    const cont=['attic2','attic3','final2'].includes(bid);const pop=cont?1:backOut((t-shS.t0)/.3);
    host.scale.setScalar(Math.max(.05,pop));host.position.set(hp[0],0,hp[1]);hostShadow.position.set(hp[0]+.12,.08,hp[1]);hostShadow.scale.set(1.1*pop,.42*pop,1);
    const talk=speaking(t)?+(.25+.75*Math.abs(Math.sin(t*15.7))).toFixed(1):0;
    redraw(host,{...st,talk,blink:blinkAt(t+1.7),bob:Math.round(Math.sin(t*3)*3),wind:+(Math.sin(t*1.7)*.8).toFixed(2)});billboardY(host)}
  // 3D text
  pop3D(Y.y55,t,A('1955'),[AB.x,8,AB.z+6],2.0,0,bid==='y55');
  pop3D(Y.k18,t,bid==='k9'?A('sembilan'):A('delapan'),bid==='k9'?[HI.x-25+t*5.5+3.5,spy.position.y-4.6,HI.z+3]:[spy.position.x+1,spy.position.y+3.2,spy.position.z],bid==='k9'?2.4:1.4,0,bid==='alt'||bid==='k9');
  RUL.visible=bid==='k9';if(RUL.visible){const lx=HI.x-25+t*5.5+11;RUL.position.set(lx,HI.y,HI.z+2);const g=smoother(seg(t,A('sembilan')-.1,A('sembilan')+.5));
    const bar=RUL.getObjectByName('bar');bar.position.y=-68;bar.scale.y=Math.max(.001,68*g);for(let i=0;i<=18;i++)RUL.getObjectByName('tk'+i).visible=g*68>=i*68/18-.01;RUL.traverse(m=>{if(m.isMesh){m.renderOrder=m.material.color.r>.5?11:10}});
    [['lvS',spy.position.x,A('sembilan')],['lvL',liner.position.x,A('sembilan')+.35]].forEach(([n,px,t0])=>{const L=RUL.getObjectByName(n),k=smoother(seg(t,t0,t0+.4)),len=Math.max(0,lx-px-4);L.children.forEach((m,i)=>m.visible=(Math.floor(i/2)*1.8+1)<len*k)})}
  pop3D(Y.k9,t,A('sembilan')+.35,[HI.x-25+t*5.5+3.5,liner.position.y+5,HI.z+3],2.4,0,bid==='k9');
  pop3D(Y.y97,t,A('1997'),[0,10,-12],2.2,0,bid==='y97');
