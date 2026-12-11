// 012 — Operation Northwoods: a signed 1962 plan for fake attacks, rejected and declassified in 1997.
//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
window.OPA_KELUAR=true;   // penutup: setelah narasi selesai Opa berjalan keluar frame (bukan hilang)
window.GERAK_CC=true;   // gerak tokoh CozyClay (assets/gerak, tools/cozyclay): jalan, diam, transisi gestur, aksi — harus DI DALAM //@@SET
const NOTXT=()=>{const g=new THREE.Group();g.userData.noFit=1;return g}; /* [uji] teks dibuang demi layar bersih */
CINE={light:{sun:1.5,hemi:.55,fill:.85,el:[10,24],exp:1.1},bloom:{amt:.4,th:1},grade:{split:.45,warm:.45,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.4,cool:.35},flash:'#ffe2b0',noHookFlash:true};
ENVOPT={indoor:[[-100,0,11],[100,0,9],[100,40,13]],particles:'leaves',birds:4,wind:.9,clouds:false};
TOWN.forEach(o=>o.visible=false);
// ---- HQ exterior (origin): lawn in front, five-sided HQ behind ----
{makeGround({kind:'grass',amp:1.1,hill:16,pads:[[0,4,26],[0,-82,52],[-100,0,13],[100,0,11],[100,40,15],[0,118,30]],seaZ:134,seaD:4,tufts:1500,rocks:50,seed:12});
  const pv=mesh(new THREE.PlaneGeometry(40,4).rotateX(-Math.PI/2),M(rep(TX.concrete,12,1),'#b5b0a4'),false,true);pv.position.set(0,.04,3);scene.add(pv);
  scatter(PK.jungleTree(6,{leaf:'#4f7a3e',bark:'#5a4a3a'}),[[-12,0,-4,0,.9],[-20,0,2,1,.8],[14,0,-5,2,.9],[22,0,1,3,.85],[-8,0,-12,4,.7],[9,0,-13,5,.75]])}
const hq=PK.pentagonBld({r:40,h:7});hq.position.set(0,0,-82);scene.add(hq);
const flagPole=new THREE.Group();flagPole.add(mesh(new THREE.CylinderGeometry(.06,.08,9,8).translate(0,4.5,0),new THREE.MeshStandardMaterial({color:'#c9cbcf',roughness:.3,metalness:.15})));flagPole.position.set(-6,0,-2);scene.add(flagPole);
// ---- war room (x=-100): map table, hanging lamp, toy fleets, pins ----
const WR=V(-100,0,0);{const fl=mesh(new THREE.PlaneGeometry(20,20).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#3a3632',roughness:.8}),false,true);fl.position.copy(WR).setY(.02);scene.add(fl);
  const wm=new THREE.MeshStandardMaterial({map:rep(TX.wood,6,2),color:'#5a4232',roughness:.8});const w1=mesh(new THREE.BoxGeometry(20,6,.3),wm);w1.position.set(WR.x,3,WR.z-5);w1.visible=false;scene.add(w1);const w2=mesh(new THREE.BoxGeometry(.3,6,20),wm);w2.position.set(WR.x-8,3,WR.z+5);w2.visible=false;scene.add(w2);
  const clk=mesh(new THREE.CircleGeometry(.5,24),new THREE.MeshStandardMaterial({color:'#f4f1ea'}));clk.position.set(WR.x+3,3.6,WR.z-4.84);clk.visible=false;scene.add(clk)}
const mapC=document.createElement('canvas');mapC.width=1024;mapC.height=660;{const g=mapC.getContext('2d');g.fillStyle='#3a6fa8';g.fillRect(0,0,1024,660);g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=2;for(let i=0;i<=16;i++){g.beginPath();g.moveTo(i*64,0);g.lineTo(i*64,660);g.stroke()}for(let i=0;i<=10;i++){g.beginPath();g.moveTo(0,i*66);g.lineTo(1024,i*66);g.stroke()}
  g.fillStyle='#d8c89a';g.strokeStyle='#5a4a2e';g.lineWidth=5;g.beginPath();g.moveTo(0,0);g.lineTo(520,0);g.lineTo(500,90);g.lineTo(420,120);g.lineTo(380,200);g.lineTo(372,260);g.lineTo(350,250);g.lineTo(300,170);g.lineTo(250,120);g.lineTo(120,110);g.lineTo(0,130);g.closePath();g.fill();g.stroke();
  g.beginPath();g.moveTo(240,420);g.bezierCurveTo(330,380,470,390,560,420);g.bezierCurveTo(640,440,720,450,790,480);g.lineTo(770,505);g.bezierCurveTo(680,490,600,470,520,460);g.bezierCurveTo(430,450,330,440,250,440);g.closePath();g.fill();g.stroke();
  [[500,250,14],[540,290,10],[580,320,8],[620,340,12],[900,520,26],[960,560,18]].forEach(([x,y,r])=>{g.beginPath();g.ellipse(x,y,r*1.6,r,0,0,7);g.fill();g.stroke()});
  g.font='800 30px Poppins, Arial';g.fillStyle='#5a4a2e';g.fillText('FLORIDA',230,60);g.fillText('KUBA',460,440);g.strokeStyle='#f4f1ea';g.lineWidth=3;g.beginPath();g.arc(900,110,50,0,7);g.stroke();g.beginPath();g.moveTo(900,50);g.lineTo(915,110);g.lineTo(900,170);g.lineTo(885,110);g.closePath();g.stroke();g.fillStyle='#f4f1ea';g.fillText('N',890,40)}
const mapTex=new THREE.CanvasTexture(mapC);mapTex.colorSpace=THREE.SRGBColorSpace;
const table=new THREE.Group();{const w=new THREE.MeshStandardMaterial({map:rep(TX.wood,2,1),color:'#4a3426',roughness:.7});table.add(mesh(new THREE.BoxGeometry(7.4,.16,4.9).translate(0,.86,0),w));[[-3.4,-2.1],[3.4,-2.1],[-3.4,2.1],[3.4,2.1]].forEach(([x,z])=>table.add(mesh(new THREE.BoxGeometry(.22,.86,.22).translate(x,.43,z),w)));
  const top=mesh(new THREE.PlaneGeometry(7,4.5).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:mapTex,roughness:.7}),false,true);top.position.y=.95;table.add(top);table.position.copy(WR);scene.add(table)}
const MP=(u,v)=>V(WR.x+(u-.5)*7,.96,WR.z+(v-.5)*4.5);
/* Forma room kit: war room (pilasters, panelling, tall windows) + archive hall */
{const FA=(k,P,x,y,z,ry=0)=>{const a=formaActor(k,{seed:Math.round(Math.abs(P.x+x*7+z))});a.position.set(P.x+x,y,P.z+z);a.rotation.y=ry;scene.add(a);return a};
 FA('ruang-ruang-perang',WR,0,.025,1.15);FA('perabot-peta-dinding',WR,-3.2,2.3,-4.83);FA('perabot-peta-dinding',WR,3.2,2.3,-4.83);FA('perabot-jam-dinding',WR,0,3.3,-4.83);
 FA('perabot-arsip',WR,-7.4,0,-4.4);FA('perabot-arsip',WR,-6.85,0,-4.4);FA('perabot-arsip',WR,7.4,0,-4.4);[-2.5,0,2.5].forEach(x=>FA('perabot-lampu-gantung',WR,x,4.4,0));
 [[-2.6,-2.9,0],[0,-2.9,0],[2.6,-2.9,0],[-4.2,0,Math.PI/2],[4.2,0,-Math.PI/2]].forEach(([x,z,ry])=>FA('perabot-kursi',WR,x,0,z,ry));
}
const lampG=new THREE.Group();lampG.add(mesh(new THREE.ConeGeometry(1.2,.7,16,1,true).translate(0,0,0),new THREE.MeshStandardMaterial({color:'#2d4a3a',roughness:.5,side:THREE.DoubleSide})));lampG.add(mesh(new THREE.CylinderGeometry(.015,.015,2.4,4).translate(0,1.5,0),new THREE.MeshStandardMaterial({color:'#222'})));lampG.position.set(WR.x,4.6,WR.z);lampG.scale.setScalar(.7);scene.add(lampG);
const wrL=new THREE.SpotLight('#fff0c8',90,10,.9,.5,1.2);wrL.position.set(WR.x,3.2,WR.z);wrL.target.position.copy(WR);scene.add(wrL,wrL.target);const wrFill=new THREE.PointLight('#c9d6ff',12,20,1.3);wrFill.position.set(WR.x+4,3,WR.z+6);scene.add(wrFill);
const redFleet=[0,1,2].map(i=>{const b=PK.patrolBoat({hull:'#a83232'});b.scale.setScalar(.035);scene.add(b);const st=mesh(new THREE.CylinderGeometry(.01,.01,.22,4),new THREE.MeshStandardMaterial({color:'#222'}));st.position.y=8;b.add(st);return b});
const blueShip=PK.patrolBoat({hull:'#8a9196'});blueShip.scale.setScalar(.04);scene.add(blueShip);
const PIN=(col)=>{const g=new THREE.Group();g.add(mesh(new THREE.CylinderGeometry(.012,.012,.3,6).translate(0,.15,0),new THREE.MeshStandardMaterial({color:'#c9cbcf',metalness:.15,roughness:.3})));g.add(mesh(new THREE.SphereGeometry(.06,10,8).translate(0,.32,0),new THREE.MeshStandardMaterial({color:col,roughness:.4})));scene.add(g);return g};
const cityPins=[[.36,.28],[.33,.18],[.42,.12],[.28,.08]].map(([u,v])=>{const p=PIN('#d23a2a');p.position.copy(MP(u,v));return p});
const cubaPin=PIN('#2b5fa0');cubaPin.position.copy(MP(.47,.66));const gitPin=PIN('#f2c94c');gitPin.position.copy(MP(.74,.73));
const pof=new THREE.Mesh(new THREE.IcosahedronGeometry(.18,1),new THREE.MeshStandardMaterial({color:'#e8e2d6',transparent:true,opacity:.8,roughness:1}));pof.layers.set(L_FX);scene.add(pof);
// ---- office (x=100): desk, chair, lamp, phone, blinds, door ----
const OFOLD=new THREE.Group();scene.add(OFOLD);OFOLD.visible=false;   /* old flat office, replaced by the Forma room kit below */
const OF=V(100,0,0);{const fl=mesh(new THREE.PlaneGeometry(16,16).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#6b2e2a',roughness:.8}),false,true);fl.position.copy(OF).setY(.02);OFOLD.add(fl);
  const wm=new THREE.MeshStandardMaterial({map:rep(TX.plaster,4,2),color:'#d8d2bf',roughness:.9});const w1=mesh(new THREE.BoxGeometry(16,5,.3),wm);w1.position.set(OF.x,2.5,OF.z-3);OFOLD.add(w1);const w2=mesh(new THREE.BoxGeometry(.3,5,16),wm);w2.position.set(OF.x+5,2.5,OF.z+5);OFOLD.add(w2);
  const bl=[];for(let i=0;i<14;i++)bl.push(new THREE.BoxGeometry(2.2,.08,.04).translate(OF.x-2.5,1.6+i*.13,OF.z-2.82));OFOLD.add(mesh(mergeGeos(bl),new THREE.MeshStandardMaterial({color:'#efe9d6'}),false));
  const wg=mesh(new THREE.PlaneGeometry(2.2,1.9),new THREE.MeshBasicMaterial({color:'#9cc7ea'}),false,false);wg.position.set(OF.x-2.5,2.5,OF.z-2.84);OFOLD.add(wg);
  const df=[];[[0,.98],[0,-.98],[-.62,0],[.62,0]].forEach(([x,y],i)=>df.push(new THREE.BoxGeometry(i<2?1.4:.14,i<2?.14:2.1,.14).translate(OF.x+5-.1,1.05+y,OF.z+1.5+x).rotateY(0)));
  const door=mesh(new THREE.BoxGeometry(.08,2.1,1.2),new THREE.MeshStandardMaterial({map:rep(TX.wood,1,2),color:'#6b4a30'}));door.position.set(OF.x+4.82,1.05,OF.z+1.5);OFOLD.add(door)}
const odesk=new THREE.Group();{const w=new THREE.MeshStandardMaterial({map:rep(TX.wood,1,1),color:'#4a3022',roughness:.6});odesk.add(mesh(new THREE.BoxGeometry(2.6,.1,1.2).translate(0,.88,0),w));odesk.add(mesh(new THREE.BoxGeometry(2.5,.8,.08).translate(0,.45,.55),w));[-1,1].forEach(k=>odesk.add(mesh(new THREE.BoxGeometry(.8,.8,1.1).translate(k*.85,.43,0),w)));
  odesk.add(mesh(new THREE.BoxGeometry(.5,.004,.36).translate(-.4,.94,.1),new THREE.MeshStandardMaterial({color:'#2e7a4a'})));const ph=new THREE.Group();ph.add(mesh(new THREE.BoxGeometry(.26,.1,.22).translate(0,.99,0),new THREE.MeshStandardMaterial({color:'#1e1e20',roughness:.4})));ph.add(mesh(new THREE.CylinderGeometry(.035,.035,.28,8).rotateZ(Math.PI/2).translate(0,1.08,0),new THREE.MeshStandardMaterial({color:'#1e1e20',roughness:.4})));ph.position.set(.8,0,-.2);odesk.add(ph);
  odesk.add(mesh(new THREE.CylinderGeometry(.1,.12,.04,12).translate(-.9,.95,-.3),new THREE.MeshStandardMaterial({color:'#c9a03a',metalness:.15,roughness:.3})));odesk.add(mesh(new THREE.CylinderGeometry(.015,.015,.4,6).translate(-.9,1.15,-.3),new THREE.MeshStandardMaterial({color:'#c9a03a',metalness:.15,roughness:.3})));
  odesk.add(mesh(new THREE.ConeGeometry(.18,.2,14,1,true).translate(-.9,1.38,-.3),new THREE.MeshStandardMaterial({color:'#2e6a4a',side:THREE.DoubleSide})));odesk.add(mesh(new THREE.BoxGeometry(.5,.12,.08).translate(.1,.98,.4).rotateX(-.3),new THREE.MeshStandardMaterial({color:'#c9a03a',metalness:.15,roughness:.3})));
  const ch=new THREE.Group();const lm=new THREE.MeshStandardMaterial({color:'#5a2a22',roughness:.5});ch.add(mesh(new THREE.BoxGeometry(.7,.14,.7).translate(0,.55,0),lm));ch.add(mesh(new THREE.BoxGeometry(.7,1,.14).translate(0,1.1,-.32),lm));ch.add(mesh(new THREE.CylinderGeometry(.05,.05,.5,8).translate(0,.25,0),new THREE.MeshStandardMaterial({color:'#333'})));ch.position.set(0,0,-.9);odesk.add(ch);
  odesk.position.set(OF.x,0,OF.z-.6);scene.add(odesk)}
const ofL=new THREE.PointLight('#fff0d0',40,14,1.3);ofL.position.set(OF.x,4,OF.z+3);scene.add(ofL);
/* Forma room kit: panelled office with recessed window, crown moulding, beams, door, furniture */
{const sh=formaActor('ruang-kantor12',{seed:12});sh.position.set(OF.x,.012,OF.z+.15);scene.add(sh);
 const xf=mesh(new THREE.PlaneGeometry(16,16).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:rep(TX.wood,10,10),color:'#a07a52',roughness:.75}),false,true);xf.position.set(OF.x,.006,OF.z+5);scene.add(xf);
 const F=(k,x,z,ry=0,y=0)=>{const a=formaActor('perabot-'+k,{seed:x*7+z});a.position.set(OF.x+x,y,OF.z+z);a.rotation.y=ry;scene.add(a);return a};
 F('lemari-buku',-4.1,-2.55);F('lemari-buku',-2.95,-2.55);F('arsip',3.9,-2.45);F('arsip',3.35,-2.45);F('radio',3.62,-2.45,0,1.3);F('peta-dinding',1.4,-2.82,0,2.15);F('jam-dinding',-.2,-2.82,0,2.6);
 F('karpet',0,-.3);F('lampu-gantung',0,-.4,0,3.4);F('gantungan',4.1,.6);F('kursi',1.6,.55,Math.PI*.85);F('kursi',-1.5,.6,-Math.PI*.85);
 const lampL=new THREE.PointLight('#ffd9a0',8,7,1.5);lampL.position.set(OF.x,2.4,OF.z-.4);scene.add(lampL);const winL=new THREE.SpotLight('#dfe9ff',30,12,.6,.6,1.2);winL.position.set(OF.x-2.5,2.6,OF.z-4.5);winL.target.position.set(OF.x-1,0,OF.z+.5);scene.add(winL,winL.target)}
// ---- archive (x=100,z=40) ----
const AR=V(100,0,40);{const fl=mesh(new THREE.PlaneGeometry(24,24).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#7a766e',roughness:.8}),false,true);fl.position.copy(AR).setY(.02);scene.add(fl)}
{const FA=(k,P,x,y,z,ry=0)=>{const a=formaActor(k,{seed:Math.round(Math.abs(P.x+x*7+z))});a.position.set(P.x+x,y,P.z+z);a.rotation.y=ry;scene.add(a);return a};FA('ruang-arsip-besar',AR,0,.025,-2.4);[-6,0,6].forEach(x=>FA('perabot-lampu-gantung',AR,x,5.2,-2))}
for(let r=0;r<4;r++)for(let c=0;c<2;c++){const s=PK.archiveShelf({w:4.4,levels:5});s.position.set(AR.x-3+c*6,0,AR.z-8+r*2.4);scene.add(s)}
const arBox=new THREE.Group();{const bx=mesh(new THREE.BoxGeometry(.6,.4,.45).translate(0,.2,0),new THREE.MeshStandardMaterial({color:'#c9b08a',roughness:.85}));arBox.add(bx);const lid=mesh(new THREE.BoxGeometry(.62,.05,.47),new THREE.MeshStandardMaterial({color:'#b89a72'}));lid.geometry.translate(0,0,.23);lid.position.set(0,.42,-.23);arBox.add(lid);arBox.userData.lid=lid;
  const lab=mesh(new THREE.PlaneGeometry(.3,.12),new THREE.MeshBasicMaterial({color:'#f4f0e4'}),false);lab.position.set(0,.25,.231);arBox.add(lab);arBox.position.set(AR.x+.4,1.0,AR.z+2.6);scene.add(arBox)}
{const t=new THREE.Group();const w=new THREE.MeshStandardMaterial({color:'#5a4a3a'});t.add(mesh(new THREE.BoxGeometry(2,.08,1).translate(0,.95,0),w));[[-.9,-.4],[.9,-.4],[-.9,.4],[.9,.4]].forEach(([x,z])=>t.add(mesh(new THREE.BoxGeometry(.06,.95,.06).translate(x,.47,z),w)));t.position.set(AR.x+.4,0,AR.z+2.6);scene.add(t)}
const arL=new THREE.PointLight('#fff0d0',40,18,1.4);arL.position.set(AR.x,4,AR.z+4);scene.add(arL);
const PAPERS=[...Array(16)].map(()=>{const m=mesh(new THREE.PlaneGeometry(.3,.4),new THREE.MeshStandardMaterial({color:'#f6f2e6',side:THREE.DoubleSide,roughness:.9}),false);m.visible=false;scene.add(m);return m});
// ---- naval base on the bay (z=120): sea, beach, fence, tower, barracks, palms ----
const GB=V(0,0,120);{const sea=mesh(new THREE.PlaneGeometry(300,120).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#2f7aa8',roughness:.2,metalness:.05}),false,true);sea.position.set(GB.x,.01,GB.z+70);scene.add(sea);
  const bch=mesh(new THREE.PlaneGeometry(300,30).rotateX(-Math.PI/2),M(rep(TX.sand,40,4),'#e3cf9e'),false,true);bch.position.set(GB.x,.03,GB.z+5);scene.add(bch)}
const tw=PK.watchtower({h:6});tw.position.set(GB.x+8,0,GB.z+4);scene.add(tw);
[-14,6].forEach(x=>{const f=PK.barbedFence(20);f.position.set(GB.x+x,0,GB.z+8);scene.add(f)});
const bar1=formaBarracks({l:10,color:'#e8e2d2'});bar1.position.set(GB.x-6,0,GB.z-4);scene.add(bar1);const bar2=formaBarracks({l:8,color:'#ddd6c4'});bar2.position.set(GB.x+10,0,GB.z-6);scene.add(bar2);
scatter(PK.palm(7),[[GB.x-16,0,GB.z+12,0,1],[GB.x-2,0,GB.z+13,1,.9],[GB.x+18,0,GB.z+11,2,1.1],[GB.x+24,0,GB.z+2,3,.9]]);
// ---- characters + cards ----
const gen1=char3D('officer',1.95),gen2=char3D('officer',1.9),gen3=char3D('tanker',1.9),sec=char3D('suit',1.9),gi1=char3D('gi',1.8);[gen1,gen2,gen3,sec,gi1].forEach(c=>scene.add(c));
const docCard=cardMesh(540,700,2.1,(g,s)=>{g.beginPath();g.roundRect(14,14,512,672,10);g.fillStyle='#f7f2e4';g.fill();g.lineWidth=7;g.strokeStyle='#1b1519';g.stroke();const n=Math.round((s.k??1)*12);
  for(let i=0;i<n;i++){g.fillStyle='rgba(27,21,25,.55)';g.fillRect(60,120+i*38,i%4===3?220:380+(i%3)*24,12)}g.fillStyle='#1b1519';g.font='800 28px "Courier New", monospace';g.fillText('MEMO — 1962',60,80);
  if(s.sig){g.strokeStyle='#1e2a6a';g.lineWidth=5;[[90,600],[300,620]].forEach(([x,y],i)=>{const k=Math.min(1,s.sig*2-i);if(k<=0)return;g.beginPath();for(let j=0;j<=20*k;j++){const xx=x+j*7,yy=y+Math.sin(j*1.3+i)*12-j*.6;j?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.stroke()})}
  const st=s.stamp||0;if(st>0){g.save();g.translate(270,330);g.rotate(-.2);g.scale(1+(1-st)*1.4,1+(1-st)*1.4);g.globalAlpha=Math.min(1,st*1.5);g.lineWidth=12;g.strokeStyle=s.col||'#c0262c';g.strokeRect(-215,-56,430,112);g.fillStyle=s.col||'#c0262c';g.font='900 70px Poppins, Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(s.txt||'TOP SECRET',0,6);g.restore()}});
docCard.visible=false;scene.add(docCard);
const listCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const blameCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const calCard=cardMesh(480,560,1.8,(g,s)=>{const m=['JAN','FEB','MAR','APR','MEI','JUN','JUL','AGU','SEP','OKT','NOV','DES'][s.m||0];cardPaper(g,480,560);g.fillStyle='#c0262c';g.fillRect(14,14,452,120);g.strokeStyle='#1b1519';g.lineWidth=8;g.strokeRect(14,14,452,120);g.font='900 80px Poppins, Arial';g.fillStyle='#fff';g.textAlign='center';g.fillText(m,240,105);
  g.fillStyle='rgba(27,21,25,.6)';for(let r=0;r<5;r++)for(let c=0;c<7;c++)g.fillRect(50+c*56,170+r*70,30,30);g.font='800 40px Poppins, Arial';g.fillStyle='#1b1519';g.fillText('1962',240,535)});calCard.visible=false;scene.add(calCard);
const sickCard=cardMesh(640,640,2.2,(g,s)=>{cardPaper(g,640,640);g.lineWidth=9;g.strokeStyle='#1b1519';if(s.st!=='sign'){g.fillStyle='#8a5a3a';g.fillRect(80,380,480,120);g.strokeRect(80,380,480,120);g.fillStyle='#e8eef4';g.fillRect(100,330,440,70);g.strokeRect(100,330,440,70);
    g.fillStyle='#fbf4e4';g.beginPath();g.arc(160,320,48,0,7);g.fill();g.stroke();g.fillStyle='#1b1519';g.beginPath();g.arc(148,310,6,0,7);g.arc(174,310,6,0,7);g.fill();g.save();g.translate(196,334);g.rotate(-.3);g.fillStyle='#fff';g.fillRect(0,-6,70,12);g.strokeRect(0,-6,70,12);g.fillStyle='#d23a2a';g.fillRect(52,-4,16,8);g.restore();
    g.font='900 44px Poppins, Arial';g.fillStyle='#3d6fb0';g.fillText('uhuk.. uhuk..',260,250);g.fillStyle='#1b1519';g.font='800 30px Poppins, Arial';g.fillText('(pura-pura)',330,580)}
  else{g.fillStyle='#fbf7ec';g.fillRect(140,80,360,440);g.strokeRect(140,80,360,440);g.font='800 30px Poppins, Arial';g.fillStyle='#1b1519';g.fillText('SURAT IZIN SAKIT',170,140);g.fillStyle='rgba(27,21,25,.45)';for(let i=0;i<5;i++)g.fillRect(170,180+i*40,280-(i%2)*60,12);
    g.font='italic 700 30px Georgia, serif';g.fillStyle='#1b1519';g.fillText('Hormat saya,',170,420);const k=s.k||0;g.strokeStyle='#1e2a6a';g.lineWidth=5;g.beginPath();for(let j=0;j<=24*k;j++){const xx=190+j*9,yy=470+Math.sin(j*1.1)*14;j?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.stroke();
    g.font='900 40px Poppins, Arial';g.fillStyle='#d23a2a';g.fillText('= SI ANAK',300,590)}});sickCard.visible=false;scene.add(sickCard);
makeMist([{c:V(0,0,-140),r:[260,50],n:22,s:[40,80],y:[1,8],op:.26},{c:V(0,0,-60),r:[380,300],n:20,s:[60,120],y:[70,110],op:.36,drift:3}],{seed:12});
// ---- the memo as a real sheet of paper (war-room table, then the office desk) ----
const docPaper=new THREE.Mesh(new THREE.PlaneGeometry(.3,.39).rotateX(-Math.PI/2),docCard.material);scene.add(docPaper);docPaper.visible=false;
const paperAt=(on,pos,st,yaw=0)=>{if(!on)return;docPaper.visible=true;docPaper.position.copy(pos);docPaper.rotation.y=yaw;redraw(docCard,st)};
// ---- blame arrow on the map table ----
const blameArrow=new THREE.Group();{const m=new THREE.MeshStandardMaterial({color:'#c0262c',roughness:.4});blameArrow.add(mesh(new THREE.BoxGeometry(1.2,.03,.1).translate(.6,0,0),m));blameArrow.add(mesh(new THREE.ConeGeometry(.16,.32,4).rotateZ(-Math.PI/2).translate(1.32,0,0),m))}scene.add(blameArrow);blameArrow.visible=false;
// ---- archive: a desk calendar flipping months ----
const calStand=new THREE.Group();{const w=new THREE.MeshStandardMaterial({map:rep(TX.wood,1,1),color:'#6a4a30',roughness:.7});calStand.add(mesh(new THREE.BoxGeometry(.6,.95,.45).translate(0,.475,0),w));const pg=new THREE.Mesh(new THREE.PlaneGeometry(.3,.35),calCard.material);pg.position.set(0,1.13,.04);pg.rotation.x=-.25;calStand.add(pg);calStand.add(mesh(new THREE.BoxGeometry(.3,.35,.02).translate(0,.17,-.02).rotateX(.25).translate(0,.95,-.06),new THREE.MeshStandardMaterial({color:'#2a2a2a'})))}
calStand.position.set(AR.x+.4,0,AR.z+3.45);scene.add(calStand);calStand.visible=false;
// ---- analogy 1:1 next to Opa: a side table, the sick note, a pen; the signature is yours ----
const ST=PK.desk();ST.position.set(3.7,0,8.0);ST.rotation.y=-.45;scene.add(ST);ST.visible=false;
const sickPaper=new THREE.Mesh(new THREE.PlaneGeometry(.36,.36).rotateX(-Math.PI/2),sickCard.material);sickPaper.position.set(-.05,.807,.06);ST.add(sickPaper);
const pen=mesh(new THREE.CylinderGeometry(.006,.006,.15,8).rotateZ(Math.PI/2).rotateY(.5),new THREE.MeshStandardMaterial({color:'#1e2a6a',roughness:.3}));ST.add(pen);
const therm=mesh(new THREE.CylinderGeometry(.005,.005,.13,6).rotateZ(Math.PI/2).rotateY(-.4),new THREE.MeshStandardMaterial({color:'#e8eef2',roughness:.2}));therm.position.set(.2,.81,-.05);ST.add(therm);
const folderMini=cardMesh(300,220,.5,(g)=>{g.fillStyle='#d9b26a';g.fillRect(8,20,284,192);g.lineWidth=6;g.strokeStyle='#1b1519';g.strokeRect(8,20,284,192);g.fillStyle='#c0262c';g.font='900 34px Poppins, Arial';g.fillText('TOP SECRET',30,130)});redraw(folderMini,{});folderMini.visible=false;scene.add(folderMini);
const pofCard=cardMesh(300,200,.6,(g)=>{g.fillStyle='#fbf4e4';g.beginPath();[[60,100,50],[140,70,60],[220,100,50],[150,130,50]].forEach(([x,y,r])=>{g.moveTo(x+r,y);g.arc(x,y,r,0,7)});g.fill();g.lineWidth=7;g.strokeStyle='#1b1519';g.stroke();g.font='900 54px Poppins, Arial';g.fillStyle='#d23a2a';g.textAlign='center';g.fillText('POF!',150,118)});redraw(pofCard,{});pofCard.visible=false;scene.add(pofCard);
Object.assign(Y,{i1:NOTXT(),i2:NOTXT(),i3:NOTXT(),blm:NOTXT(),sick:NOTXT(),you:NOTXT(),y62:makeYear('1962'),nw:makeYear('NORTHWOODS'),m62:NOTXT(),y97:makeYear('1997')});
//@@STORY
MUSIC_MODE='spy';PRESET_B='dusk';
const PROPER=new Set(['pentagon','kuba','fidel','castro','soviet','amerika','kepala','staf','gabungan','operasi','northwoods','guantanamo','maret','menteri','pertahanan','presiden','kennedy']);
const FIX={'nortwuds':'Northwoods','kenedi':'Kennedy'};
const t_hookEnd=A('tahun',1);
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "Pentagon pernah merancang serangan palsu..." → 'pentagon' = hq | flash-forward | whoosh,timpani | O(Z,[-16,16,-2],[-9,11,-14],[0,4,-82]) fov48 | hq | 0.12s
// h2 | "ke rakyatnya" → 'rakyatnya' = MAPB | cerita | scrape,thud | TOP(.5,.45,2.6,1.6) fov46 | MAPB | 2.85s
// h3 | "sendiri." → Opa | opa | - | HOSTCAM (Opa) | Opa | -
// y62 | "Tahun 1962," → '1962' = Y.y62 | cerita | timpani | O(WR,[0,3.6,6.4],[0,3.4,5.6],[0,1.8,-.8]) fov48 | Y.y62 | 4.69s
// cuba | "Kuba dipimpin Fidel Castro" → 'castro' = cubaPin | glide | pop | TOP(.5,.66,2.4,.4,.5) fov40 | cubaPin | 7.73s
// soviet | "dan makin dekat dengan Soviet." → 'soviet' = redFleet | cerita | scrape | TOP(.72,.72,2.2,1.4,.6) fov46 | redFleet | 9.37s
// brass | "Sebagian petinggi militer Amerika ingin menye…" → 'petinggi' = gen1,gen2 | cerita | thud | O(WR,[3.6,2.6,7.4],[3.2,2.5,6.8],[.8,1.4,-1]) fov52 | gen1,gen2 | 10.53s
// reason | "Tapi mereka butuh alasan." → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// jcs | "Maka para Kepala Staf Gabungan menyusun" → 'kepala' = gen1,gen2 | cerita | type | O(WR,[-2.8,2.1,5.8],[-2.6,2.1,5.4],[.6,1.3,-1.4] fov52 | gen1,gen2 | 15.61s
// doc | "dokumen rahasia:" → 'dokumen' = docPaper | glide | thud,clang,stamp |  | docPaper | 17.17s
// op | "Operasi Nortwuds." → 'nortwuds' = Y.nw | glide | - | O(WR,[.5,1.95,3.15],[.45,1.9,2.95],[.2,.97,1.7]) fov40 | Y.nw | 19.09s
// list | "Isinya daftar ide untuk membuat seolah-olah" → 'daftar' = MAPB | cerita | pop |  | MAPB | 20.69s
// flip | "Kuba menyerang lebih dulu." → 'menyerang' = MAPB | glide | - |  | MAPB | 23.25s
// gitmo | "Mulai dari serangan pura-pura di pangkalan Gu…" → 'guantanamo' = tw | cerita | wail,pop | O(GB,[-10,3,26],[-8,3.4,23],[4,4,2]) fov46 | tw | 26.37s
// ship | "kapal yang sengaja diledakkan," → 'diledakkan' = blueShip | cerita | thud,pop | TOP(.6,.6,1.3,.5,.3) fov40 | blueShip | 28.29s
// city | "sampai aksi teror palsu di kota-kota Amerika.…" → 'teror' = cityPins | glide | click,pop | TOP(.36,.2,2.4,.6,.4) fov46 | cityPins | 29.81s
// blame | "lalu Kuba yang disalahkan." → 'disalahkan' = MAPB | cerita | squawk,whoosh | O(WR,[.2,2.0,5.8],[.2,2.0,5.4],[.2,1.8,2.0]) fov40 | MAPB | 32.77s
// m62 | "Maret 1962," → 'maret' = hq | cerita | timpani | O(Z,[-6,6,-6],[-4,5.6,-10],[0,8,-60]) fov46 | hq | 33.73s
// handoff | "rencana ini diserahkan ke Menteri Pertahanan." → 'diserahkan' = folderMini | cerita | scrape | O(OF,[2.6,1.7,5],[2.3,1.7,4.6],[0,1.4,.2]) fov44 | folderMini | 36.53s
// reject | "Untungnya, Presiden Kenedi menolaknya." → 'kenedi' = DESK | cerita | thud,clang,stamp | O(OF,[.75,1.75,.95],[.7,1.7,.8],[.5,.95,-.28]) fov40 | DESK | 39.49s
// sial | "Sialnya..." → Opa | opa | whoosh | HOSTCAM (Opa) | Opa | -
// real | "dokumen itu nyata, ditandatangani," → 'nyata' = DESK | cerita | scrape,pen | O(OF,[.8,1.7,1.0],[.75,1.65,.82],[.5,.95,-.28]) fov40 | DESK | 42.53s
// archive | "dan tersimpan rapi selama puluhan tahun." → 'tersimpan' = ()=>[[AR.x-4,0,AR.z-14]… | cerita | creak | O(AR,[-4,2.4,6],[-1,2.2,6],[1,1.6,-4]) fov46 | ()=>[[AR.x-4,0,AR.z-14]… | 44.37s
// months | "Beberapa bulan kemudian," → 'bulan' = calStand | glide | pop,paper | O(AR,[.55,1.6,5.6],[.5,1.55,5.3],[.4,1.1,3.45]) fov40 | calStand | 47.01s
// fired | "ketuanya dipindahkan dari jabatan." → 'ketuanya' = gen1 | cerita | creak | O(OF,[1.6,1.7,6.8],[2.4,1.7,6.4],[lerp(1.4,3.6,s fov44 | gen1 | 47.97s
// sick1 | "Bayangkan menyusun rencana pura-pura sakit..." → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// sick2 | "tapi suratnya kamu tanda tangani sendiri." → Opa | opa | scrape | ToWorld(V(-.05,.81,.06)) fov40 | Opa | -
// y97 | "Tahun 1997," → '1997' = Y.y97 | cerita | timpani | O(AR,[-6,3,12],[-5,3.2,10],[0,4,-4]) fov48 | Y.y97 | 55.41s
// public | "dokumen ini dibuka ke publik." → 'publik' = arBox | glide | creak,whoosh | O(AR,[2.4,2.0,6.4],[2.0,2.0,5.8],[.4,1.6,2.6]) fov44 | arBox | 58.69s
// final1 | "Karena kadang, teori konspirasi" → Opa | opa | - | HOSTCAM (Opa) | Opa | -
// final2 | "paling liar... pernah benar-benar" → Opa | opa · glide | - | HOSTCAM (Opa) | Opa | -
// final3 | "ditulis di atas kertas resmi." → Opa | opa | - | O(Z,[3.3,1.85,12.2],[3.25,1.85,12.0],[2.95,1.95, fov36 | Opa | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[[0,'h1'],[A('ke',1),'h2'],[A('sendiri',1),'h3'],
  [A('tahun',1),'y62'],[A('kuba',1),'cuba'],[A('dan',1),'soviet'],[A('sebagian'),'brass'],[A('tapi',1),'reason'],[A('maka'),'jcs'],[A('dokumen',1),'doc'],[A('operasi'),'op'],
  [A('isinya'),'list'],[A('kuba',2),'flip'],[A('mulai'),'gitmo'],[A('kapal'),'ship'],[A('sampai'),'city'],[A('lalu'),'blame'],[A('maret'),'m62'],[A('rencana',1),'handoff'],[A('untungnya'),'reject'],
  [A('sialnya'),'sial'],[A('dokumen',2),'real'],[A('dan',2),'archive'],[A('beberapa'),'months'],[A('ketuanya'),'fired'],[A('bayangkan'),'sick1'],[A('tapi',2),'sick2'],[A('tahun',3),'y97'],[A('dokumen',3),'public'],
  [A('karena'),'final1'],[A('paling'),'final2'],[A('ditulis'),'final3'],[END+5,'end']];
const FLASH_FWD=['h1']; // hook = klimaks: Pentagon merancang serangan palsu
const HOST_SHOTS=['h3','reason','sial','sick1','sick2','final1','final2','final3'];
const GLIDE={cuba:0.8,doc:0.8,op:0.8,flip:0.8,city:0.8,months:0.8,public:0.8,final2:0.8};
CAP_HIDE.push([A('tahun',1),A('1962',1,true)],[A('northwoods'),A('northwoods',1,true)],[A('tahun',3),A('1997',1,true)]);
const DIPS=[[A('tahun',1),'#0b0d14',.22],[A('maret'),'#0b0d14',.2],[A('tahun',3),'#000000',.22]];
const IRIS=[[A('bayangkan'),.5],[A('karena'),.5]];
const FLASHES=[];
const IMPACTS=[[.05,.05],[A('palsu',1),.06],[t_hookEnd,.04],[A('northwoods'),.06],[A('diledakkan'),.07],[A('menolaknya'),.08],[A('nyata'),.05],[A('dipindahkan'),.05],[A('1997'),.05],[A('resmi'),.05]];
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'dusk',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],a[1],o.z+a[2]],[o.x+b[0],b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],l[1],o.z+l[2])};const Z=V(0,0,0);
  const HOSTCAM=(card)=>{O(Z,[card?3.9:3.2,1.8,14.4],[card?3.8:3.15,1.8,14.0],[card?3.5:2.85,card?2.2:2.0,8.4]);r.dof=.35;r.focus=V(2.7,1.6,9)};
  const CARD=()=>{O(Z,[3.3,1.9,13.6],[3.3,1.9,13.2],[3.3,2.0,8.4]);r.fov=38};
  const TOP=(u,v,h,du=0,dv=.3)=>{const a=MP(u,v);r.pos=P3([a.x+du,h,a.z+dv+h*.55],[a.x+du*.8,h*.85,a.z+dv+h*.5],sp);r.look=a.clone();r.preset=.15;r.pb='night'};
  switch(s.id){
    case 'h1': O(Z,[-16,16,-2],[-9,11,-14],[0,4,-82]);r.fov=48;r.creep=0;break;
    case 'h2': TOP(.5,.45,2.6,1.6);r.fov=46;r.roll=-6;break;
    case 'y62': O(WR,[0,3.6,6.4],[0,3.4,5.6],[0,1.8,-.8]);r.preset=.15;r.pb='night';r.fov=48;r.creep=0;break;
    case 'cuba': TOP(.5,.66,2.4,.4,.5);r.fov=40;r.creep=.004;break;
    case 'soviet': TOP(.72,.72,2.2,1.4,.6);r.fov=46;break;
    case 'brass': O(WR,[3.6,2.6,7.4],[3.2,2.5,6.8],[.8,1.4,-1]);r.preset=.15;r.pb='night';r.fov=52;break;
    case 'jcs': O(WR,[-2.8,2.1,5.8],[-2.6,2.1,5.4],[.6,1.3,-1.4]);r.preset=.15;r.pb='night';r.fov=52;break;
    case 'doc': case 'op': O(WR,[.5,1.95,3.15],[.45,1.9,2.95],[.2,.97,1.7]);r.preset=.15;r.pb='night';r.fov=40;r.creep=.003;break;
    case 'list': case 'flip': case 'blame': O(WR,[.2,2.0,5.8],[.2,2.0,5.4],[.2,1.8,2.0]);r.preset=.15;r.pb='night';r.fov=40;break;
    case 'gitmo': O(GB,[-10,3,26],[-8,3.4,23],[4,4,2]);r.pb='golden';r.preset=.6;r.fov=46;r.creep=0;break;
    case 'ship': TOP(.6,.6,1.3,.5,.3);r.fov=40;break;
    case 'city': TOP(.36,.2,2.4,.6,.4);r.fov=46;break;
    case 'm62': O(Z,[-6,6,-6],[-4,5.6,-10],[0,8,-60]);r.preset=.3;r.fov=46;r.creep=0;break;
    case 'handoff': O(OF,[2.6,1.7,5],[2.3,1.7,4.6],[0,1.4,.2]);r.preset=.2;r.pb='golden';r.fov=44;break;
    case 'reject': O(OF,[.75,1.75,.95],[.7,1.7,.8],[.5,.95,-.28]);r.preset=.2;r.pb='golden';r.fov=40;r.creep=.003;break;
    case 'real': O(OF,[.8,1.7,1.0],[.75,1.65,.82],[.5,.95,-.28]);r.preset=.2;r.pb='golden';r.fov=40;break;
    case 'archive': O(AR,[-4,2.4,6],[-1,2.2,6],[1,1.6,-4]);r.preset=.2;r.pb='golden';r.fov=46;r.creep=0;break;
    case 'months': O(AR,[.55,1.6,5.6],[.5,1.55,5.3],[.4,1.1,3.45]);r.preset=.2;r.pb='golden';r.fov=40;break;
    case 'fired': O(OF,[1.6,1.7,6.8],[2.4,1.7,6.4],[lerp(1.4,3.6,sp),1.5,1.4]);r.preset=.2;r.pb='golden';r.fov=44;break;
    case 'y97': O(AR,[-6,3,12],[-5,3.2,10],[0,4,-4]);r.preset=.2;r.pb='golden';r.fov=48;r.creep=0;break;
    case 'public': O(AR,[2.4,2.0,6.4],[2.0,2.0,5.8],[.4,1.6,2.6]);r.preset=.2;r.pb='golden';r.fov=44;break;
    case 'final3': O(Z,[3.3,1.85,12.2],[3.25,1.85,12.0],[2.95,1.95,9.0]);r.fov=36;r.creep=.004;break;
    case 'sick2': {const L=ST.localToWorld(V(-.05,.81,.06));r.pos=L.clone().add(V(.25,.75,.7));r.look=L;r.fov=40;r.creep=0}break;
    default: HOSTCAM(['sick1','sick2'].includes(s.id));
  }
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}

// Narasi → Layar (STANDAR 001)
const MAPB=()=>{const a=MP(.1,.1),b=MP(.9,.9);return [[a.x,.9,a.z],[b.x,1.1,b.z]]},DESK=()=>[[OF.x+.25,.9,OF.z-.5],[OF.x+.75,1.05,OF.z-.05]];
const SUBJ={
  h1:{say:'pentagon',at:subjBox(hq)}, h2:{say:'rakyatnya',at:MAPB}, y62:{say:'1962',at:subjBox(Y.y62)}, cuba:{say:'castro',at:subjBox(cubaPin)}, soviet:{say:'soviet',at:subjBox(...redFleet)},
  brass:{say:'petinggi',at:subjBox(gen1,gen2)}, jcs:{say:'kepala',at:subjBox(gen1,gen2)}, doc:{say:'dokumen',at:subjBox(docPaper)}, op:{say:'nortwuds',at:subjBox(Y.nw)},
  list:{say:'daftar',at:MAPB}, flip:{say:'menyerang',at:MAPB}, gitmo:{say:'guantanamo',at:subjBox(tw)}, ship:{say:'diledakkan',at:subjBox(blueShip)}, city:{say:'teror',at:subjBox(...cityPins)},
  blame:{say:'disalahkan',at:MAPB}, m62:{say:'maret',at:subjBox(hq)}, handoff:{say:'diserahkan',at:subjBox(folderMini)}, reject:{say:'kenedi',at:DESK}, real:{say:'nyata',at:DESK},
  archive:{say:'tersimpan',at:()=>[[AR.x-4,0,AR.z-14],[AR.x+4,3,AR.z-4]]}, months:{say:'bulan',at:subjBox(calStand)}, fired:{say:'ketuanya',at:subjBox(gen1)}, y97:{say:'1997',at:subjBox(Y.y97)}, public:{say:'publik',at:subjBox(arBox)},
};
// QA_OK — ditinjau 6 Des 2026 (contact sheet + frame CAM): temuan qa-clip ini sengaja/positif palsu.
//   PROP/CHAR = kotak-batas grup yang bertumpuk (deret kendaraan, bangunan latar, benda di dalam tenda/ruang, benda parkir di y −200)
//   CAM = kamera di dalam kotak-batas grup besar (interior sengaja: tenda, kabin, terowongan; atau grup latar), frame dicek bersih
//   EDGE = figuran di tepi frame pada shot rapat, bukan subjek
const QA_OK={'*':["PROP Group@-100,0,0 × Group@-102,1,1"],
  jcs:["EDGE char:officer"]};
// LIGHT_FIX — cahaya terbaca per shot (tools/qa-light.mjs --fix): key = lampu lembut dari kamera, exp = pengali eksposur
const LIGHT_FIX={h1:{key:1.4,exp:1},doc:{exp:0.7},ship:{exp:0.6},reject:{exp:0.9},real:{exp:0.9}};
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.whoosh(w);S.timpani(w+.6)}],[A('ke',1),(S,w)=>{S.scrape(w,.5);S.thud(w+.4,.6)}],[t_hookEnd-.05,(S,w)=>S.whoosh(w)],[A('1962',1),(S,w)=>S.timpani(w)],[A('kuba',1),(S,w)=>S.pop(w)],
  [A('soviet'),(S,w)=>S.scrape(w,.8)],[A('menyerbu'),(S,w)=>S.thud(w,.6)],[A('tapi',1),(S,w)=>S.pop(w)],[A('menyusun',1),(S,w)=>S.type(w,14)],[A('rahasia'),(S,w)=>{S.thud(w,.9);S.clang(w,500,.3)}],[A('northwoods'),(S,w)=>S.timpani(w)],
  [A('daftar'),(S,w)=>{S.pop(w);S.pop(w+.4);S.pop(w+.8)}],[A('guantanamo'),(S,w)=>S.wail(w,1.4,.25)],[A('diledakkan'),(S,w)=>{S.thud(w,.8);S.pop(w+.05)}],[A('teror'),(S,w)=>{S.click(w);S.click(w+.2);S.click(w+.4)}],
  [A('disalahkan'),(S,w)=>S.squawk(w)],[A('1962',2),(S,w)=>S.timpani(w)],[A('diserahkan'),(S,w)=>S.scrape(w,.4)],[A('menolaknya'),(S,w)=>{S.thud(w,1);S.clang(w,300,.6)}],[A('sialnya'),(S,w)=>S.whoosh(w)],
  [A('ditandatangani'),(S,w)=>S.scrape(w,.5)],[A('tersimpan'),(S,w)=>S.creak(w,.6)],[A('bulan'),(S,w)=>{S.pop(w);S.pop(w+.2);S.pop(w+.4)}],[A('dipindahkan'),(S,w)=>S.creak(w,.5)],[A('bayangkan'),(S,w)=>S.pop(w)],
  [A('tangani'),(S,w)=>S.scrape(w,.4)],[A('1997'),(S,w)=>S.timpani(w)],[A('dibuka'),(S,w)=>{S.creak(w,.4);S.whoosh(w+.2)}],[A('karena')-.15,(S,w)=>S.whoosh(w)],
  /*explainer-sfx*/...[[A('rahasia'),(S,w)=>S.stamp(w)],[A('mulai'),(S,w)=>S.pop(w,.6)],[A('kapal'),(S,w)=>S.pop(w,.6)],[A('teror'),(S,w)=>S.pop(w,.6)],[A('disalahkan')-.6,(S,w)=>S.whoosh(w)],[A('menolaknya'),(S,w)=>S.stamp(w)],[A('ditandatangani')-.1,(S,w)=>S.pen(w,.9,.7)],[A('beberapa'),(S,w)=>S.paper(w,.6)],[A('tanda'),(S,w)=>S.pen(w,1.2,.6)]].filter(e=>e[0]>.3),
];
/* ambience beds per location (camera position → set) */
function ambBeds(t){let p;try{p=rig(t).pos}catch(e){return {city:.3,birds:.25,wind:.2}}if(!p)return {city:.3,birds:.25,wind:.2};if(p.y>40)return {wind:.5};const R=[[WR,11,{room:.35,hum:.25,radio:.15}],[OF,9,{room:.35,clock:.3}],[AR,13,{room:.4}],[GB,60,{sea:.45,gulls:.3,wind:.25}]];for(const [c,r,b] of R){const dx=p.x-c.x,dz=p.z-c.z;if(dx*dx+dz*dz<r*r)return b}return {city:.3,birds:.25,wind:.2}}
function ambience(t){const a=ambience0(t)||{};return{...a,beds:{...ambBeds(t),...(a.beds||{})}}}
function ambience0(t){return{engine:0,strain:0}}
//@@UPDATE
  const shS=shotAt(t),ltS=t-shS.t0;
  hq.userData.lights.visible=['h1','reason','sial','sick1','sick2','final1','final2','final3'].includes(sid);
  // toy fleets on the map
  redFleet.forEach((b,i)=>{const k=sid==='soviet'?smoother(seg(t,shS.t0,shS.t1)):['brass','y62','cuba'].includes(sid)?(sid==='brass'?1:0):1;const a=MP(.95-i*.04,.95-i*.03),bb=MP(.6+i*.05,.78+i*.02);b.position.copy(a.lerp(bb,k));b.position.y=.97;b.rotation.set(0,Math.PI*.8,0);b.visible=!['h2'].includes(sid)||true});
  {const tip=sid==='ship'?clamp((t-A('diledakkan'))*3):0;blueShip.position.copy(MP(.58,.58));blueShip.position.y=.97+tip*.05;blueShip.rotation.set(tip*1.2,.4,tip*.6)}
  pof.visible=false;pofCard.visible=sid==='ship'&&t>A('diledakkan');if(pofCard.visible){pofCard.position.copy(MP(.58,.58)).add(V(0,.15,0));billboardY(pofCard);popCard(pofCard,t,A('diledakkan'),1)}
  cityPins.forEach((p,i)=>{const k=sid==='city'?backOut((t-A('aksi')-i*.25)/.25):['blame','list','flip'].includes(sid)?1:0;p.visible=k>0.01;p.scale.setScalar(Math.max(.01,k))});
  cubaPin.visible=!['h2'].includes(sid);cubaPin.scale.setScalar(sid==='cuba'?backOut((t-shS.t0-.2)/.3):1);gitPin.visible=['list','flip','gitmo','ship','city','blame'].includes(sid);
  lampG.visible=!['h2','cuba','soviet','city','ship','y62','op','doc'].includes(sid);
  // searchlight sweep
  tw.userData.light.rotation.y=Math.sin(t*.9)*.9;
  // archive box + papers
  const open=['public','archive'].includes(sid)&&sid==='public';arBox.userData.lid.rotation.x=open?-Math.min(1.8,(t-shS.t0)*3):0;
  PAPERS.forEach((m,i)=>{m.visible=sid==='public';if(!m.visible)return;const r=rng(i+5);const k=clamp((t-shS.t0-.3)*.8-r()*.3);m.position.set(arBox.position.x+(r()-.5)*k*4,1.3+k*(1.5+r()*1.5)-k*k*.8,arBox.position.z+(r()-.2)*k*3);m.rotation.set(t*(1+r()),t*(.5+r()),r()*3)});
  // characters
  [gen1,gen2,gen3,sec,gi1].forEach(c=>c.visible=false);
  const put=(c,x,z,st)=>{c.visible=true;c.position.set(x,0,z);billboardY(c);shadowAt(x,z);if(st)redraw(c,{...st,blink:st.blink??blinkAt(t+x)})};
  if(sid==='brass'){put(gen1,WR.x-1.2,WR.z-2.8,{expr:'stern',armR:[1.4,.8],handR:'point'});put(gen2,WR.x+1.6,WR.z-2.9,{expr:'smirk',armL:[1.2,.6]});put(gen3,WR.x+3.9,WR.z-.6,{expr:'stern',armR:[1.6,.4],handR:'fist'})}
  if(sid==='jcs'){put(gen1,WR.x-1.0,WR.z-2.8,{expr:'smirk',armR:[1.2,.9],handR:'fist'});put(gen2,WR.x+1.4,WR.z-2.9,{expr:'stern'});put(gen3,WR.x+3.9,WR.z-.6,{expr:'smirk',armL:[1.4,1.2]})}
  if(sid==='gitmo')put(gi1,GB.x-2,GB.z+4,{expr:'neutral',armR:[.6,.5]});
  if(sid==='handoff'){put(gen1,OF.x+1.4,OF.z+1.4,{expr:'smirk',armL:[1.4,.4],handL:'open',look:-1});put(sec,OF.x-.4,OF.z+1.2,{expr:'neutral',armR:[1.4,.4],handR:'open',look:1})}
  if(sid==='fired'){const k=seg(t,shS.t0,shS.t1);put(gen1,OF.x+lerp(1.2,3.8,k),OF.z+1.4,{expr:'sad',armL:[1.0,1.6],armR:[1.0,1.6],handL:'fist',handR:'fist'})}
  // cards
  const show=(card,on,pos,t0,base=1,st)=>{card.visible=on;if(!on)return;card.position.copy(pos);billboardY(card);popCard(card,t,t0,base);if(st)redraw(card,st)};
  const TC=V(WR.x+.2,1.05,WR.z+2.0);
  docPaper.visible=false;paperAt(['doc','op'].includes(sid),V(WR.x+.2,.966,WR.z+1.7),{k:+seg(t,A('dokumen',1),A('rahasia')).toFixed(2),stamp:+clamp((t-A('rahasia'))/.25).toFixed(2),txt:'TOP SECRET'});
  if(['real','reject'].includes(sid))paperAt(true,V(OF.x+.5,.946,OF.z-.28),sid==='reject'?{k:1,stamp:+clamp((t-A('menolaknya'))/.25).toFixed(2),txt:'DITOLAK',col:'#c0262c'}:{k:1,sig:+seg(t,A('ditandatangani')-.1,A('ditandatangani')+.8).toFixed(2),stamp:0});
  listCard.visible=false;{const on=['list','flip','blame'].includes(sid);[[Y.i1,A('mulai'),2.75],[Y.i2,A('kapal'),2.35],[Y.i3,A('teror'),1.95]].forEach(([y,t0,h])=>pop3D(y,t,Math.min(t0,shS.t0+.2),[WR.x+.2,h,WR.z+.4],.3,0,on&&sid!=='blame'))}
  blameCard.visible=false;{const on=sid==='blame';blameArrow.visible=on;if(on){const k=smoother(seg(t,shS.t0,shS.t0+.5));blameArrow.position.copy(MP(.25,.62)).add(V(0,.03,0));blameArrow.rotation.y=.72;blameArrow.scale.set(Math.max(.01,k)*1.45,1,1.6)}pop3D(Y.blm,t,shS.t0+.4,[WR.x+.2,2.45,WR.z+.4],.32,0,on)}
  calCard.visible=false;calStand.visible=sid==='months';if(calStand.visible)redraw(calCard,{m:Math.min(11,2+Math.floor((t-shS.t0)*6))});
  {const on=['sick1','sick2'].includes(sid);ST.visible=on;sickCard.visible=false;if(on){ST.scale.setScalar(Math.max(.01,backOut(clamp((t-A('bayangkan'))/.3))));const k=seg(t,A('tanda'),A('sendiri',2)+.3);redraw(sickCard,{st:'sign',k:+k.toFixed(2)});pen.position.set(-.05+.12*k,.815,.12+Math.sin(t*20)*.01*(k>0&&k<1?1:0))}
   pop3D(Y.sick,t,A('bayangkan')+.3,ST.localToWorld(V(0,1.45,0)).toArray(),.2,-.45,sid==='sick1');pop3D(Y.you,t,A('sendiri',2),ST.localToWorld(V(-.05,1.05,.06)).toArray(),.05,-.45,sid==='sick2')}
  if(0)sickCard.visible=false;
  folderMini.visible=sid==='handoff';if(folderMini.visible){folderMini.position.set(OF.x+.5,1.3+Math.sin(t*3)*.02,OF.z+1.3);billboardY(folderMini)}
  // Opa
  const showH=HOST_SHOTS.includes(sid);host.visible=showH;hostShadow.visible=showH;
  if(showH){let hp=[2.7,9.0],st={expr:'smirk'};
    if(sid==='reason')st={expr:'smirk',armR:[2.4,1.6],handR:'open',armL:[.25,.2],handL:'baton'};
    if(sid==='sial')st={expr:'deadpan',armR:[.25,.2],handR:'baton'};
    if(sid==='sick1')st={expr:'grin',armL:[1.5,.1],handL:'point',armR:[.25,.2],handR:'baton',look:-1};
    if(sid==='sick2')st={expr:'shock',armL:[2.4,.4],handL:'open',armR:[.25,.2],handR:'baton',look:-1};
    if(sid==='final1')st={expr:'smirk',armR:[1.4,.5],handR:'open',armL:[.25,.2],handL:'baton'};
    if(sid==='final2')st={expr:'deadpan',armL:[1.5,.1],handL:'point',armR:[.25,.2],handR:'baton'};
    if(sid==='final3')st={expr:'wink',armR:[1.6,1.6],handR:'fist',armL:[.2,.2]};
    const cont=['sick2','final2','final3'].includes(sid);const pop=cont?1:backOut((t-shS.t0)/.3);
    host.scale.setScalar(Math.max(.05,pop));host.position.set(hp[0],0,hp[1]);hostShadow.position.set(hp[0]+.12,.08,hp[1]);hostShadow.scale.set(1.1*pop,.42*pop,1);
    const talk=speaking(t)?+(.25+.75*Math.abs(Math.sin(t*15.7))).toFixed(1):0;
    redraw(host,{...st,talk,blink:blinkAt(t+1.7),bob:Math.round(Math.sin(t*3)*3),wind:+(Math.sin(t*1.7)*.8).toFixed(2)});billboardY(host)}
  // 3D text
  pop3D(Y.y62,t,A('1962',1),[WR.x,2.6,WR.z-1.6],.9,0,sid==='y62');
  pop3D(Y.nw,t,A('nortwuds'),[WR.x+.2,1.25,WR.z+1.55],.22,0,sid==='op');
  pop3D(Y.m62,t,A('maret'),[0,9,-30],2.0,0,sid==='m62');
  pop3D(Y.y97,t,A('1997'),[AR.x,4.6,AR.z-4],1.4,0,sid==='y97');
