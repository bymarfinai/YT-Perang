// 016 — The Chicken Tax: a 1963 poultry spat that still taxes imported pickups at 25%.
//@@SET
CINE={light:{sun:1.6,hemi:.5,fill:.85,el:[10,24],exp:1.1},bloom:{amt:.4,th:1},grade:{split:.5,warm:.5,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.4,cool:.3},flash:'#ffe2b0',noHookFlash:true};
ENVOPT={particles:'leaves',birds:6,wind:1,indoor:[[-80,40,14]],clouds:false};
TOWN.forEach(o=>o.visible=false);
// ---- terrain: green countryside (Opa), Europe plaza (-80,0), Washington/Detroit (80,·), factory (-80,40) ----
makeGround({kind:'grass',amp:1.3,hill:16,pads:[[0,0,24],[-80,0,26],[80,0,24],[80,44,24],[-80,40,16]],flatZ:[[22,4,-120,120]],tufts:1600,rocks:40,seed:16});
{const rd=mesh(new THREE.PlaneGeometry(240,7).rotateX(-Math.PI/2),M(rep(TX.road,40,1),'#6a6a6a'),false,true);rd.position.set(0,.05,22);scene.add(rd)}
scatter(PK.jungleTree(8,{leaf:'#5a8a3a'}),[[-16,0,-22,0,.9],[14,0,-26,1,1],[-30,0,-8,2,.8],[30,0,-14,3,.9],[-8,0,-40,4,.8],[40,0,-34,5,1]]);
scatter(PK.wheatClump(),[...Array(30)].map((_,i)=>[-14+(i%10)*1.6,0,-10-Math.floor(i/10)*1.4,i,1]));
const barn=PK.homestead();barn.position.set(-6,0,-16);barn.rotation.y=.3;scene.add(barn);
const PUFF=[...Array(40)].map(()=>{const m=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({color:'#e8e0d0',transparent:true,opacity:.6,depthWrite:false,roughness:1}));m.layers.set(L_FX);m.visible=false;scene.add(m);return m});
let _pN=0;function puff(p,s,op,col){if(_pN>=PUFF.length)return;const m=PUFF[_pN++];m.visible=true;m.position.copy(p);m.scale.setScalar(s);m.material.opacity=op;m.material.color.set(col||'#e8e0d0')}
// ---- Europe plaza (-80,0) ----
const EU=V(-80,0,0);{const fl=mesh(new THREE.PlaneGeometry(40,26).rotateX(-Math.PI/2),M(rep(TX.stone,12,8),'#b8ab98'),false,true);fl.position.set(EU.x,.04,EU.z-2);scene.add(fl)}
[[-9,-9,'#b56a4e'],[-5.6,-9,'#8a5a4a'],[-2.2,-9,'#c98a5a'],[1.2,-9,'#a8604e'],[4.6,-9,'#b87a5a'],[8,-9,'#946a52']].forEach(([x,z,c],i)=>{const h=formaActor('fasad-belanda-kecil',{seed:160+i,lit:.2,tint:c.replace('#','#').length?['#ffd8c8','#ffe8c0','#f0d0c8','#ffffff','#e8c8b8','#ffe0d0'][i]:null});h.position.set(EU.x+x,0,EU.z+z);h.scale.setScalar(.62);scene.add(h)});
const stall=new THREE.Group();{const w=new THREE.MeshStandardMaterial({map:rep(TX.wood,2,1),color:'#8a6a46',roughness:.8});stall.add(mesh(new THREE.BoxGeometry(3.2,.9,1.2).translate(0,.45,0),w));
  const aw=mesh(new THREE.BoxGeometry(3.6,.06,1.8),new THREE.MeshStandardMaterial({map:PK.stripeTex('#d23a2a','#f4efe4',10),roughness:.8}));aw.position.set(0,2.4,.2);aw.rotation.x=.2;stall.add(aw);
  [[-1.55,-.5],[1.55,-.5],[-1.55,.5],[1.55,.5]].forEach(([x,z])=>stall.add(mesh(new THREE.CylinderGeometry(.04,.04,2.4,6).translate(x,1.2,z),w)))}
stall.position.set(EU.x,0,EU.z-1.4);scene.add(stall);
const flagDE=PK.flag('de',1.4,.9),flagFR=PK.flag('fr',1.4,.9),flagUS=PK.flag('us',2,1.3),flagUS2=PK.flag('us',2,1.3);
[[flagDE,EU.x-5,5,EU.z-6],[flagFR,EU.x+5,5,EU.z-6]].forEach(([f,x,y,z])=>{f.position.set(x,y,z);scene.add(f);const p=mesh(new THREE.CylinderGeometry(.05,.06,5.4,8),M(null,'#4a4a4a'));p.position.set(x-.05,2.7,z);scene.add(p)});
const vwPick=PK.pickup60s({color:'#6a9ab0',color2:'#efe9da'});vwPick.position.set(EU.x+1.25,0,EU.z+2.8);vwPick.rotation.y=-Math.PI/2+.35;scene.add(vwPick);
const vwBus=PK.kombi({color:'#c9a24a'});vwBus.scale.setScalar(.95);vwBus.position.set(EU.x-1.25,0,EU.z+2.2);vwBus.rotation.y=-Math.PI/2-.3;scene.add(vwBus);
// ---- Washington (80,0): white building + flag + podium ----
const WA=V(80,0,0);const capitol=PK.classicBuilding({w:24});capitol.position.set(WA.x,0,WA.z-12);scene.add(capitol);
flagUS.position.set(WA.x+6,6.2,WA.z-4);scene.add(flagUS);{const p=mesh(new THREE.CylinderGeometry(.06,.07,7,8),M(null,'#d8d8d8'));p.position.set(WA.x+5.95,3.5,WA.z-4);scene.add(p)}
const desk=new THREE.Group();{const w=new THREE.MeshStandardMaterial({map:rep(TX.wood,2,1),color:'#5a3a24',roughness:.6});desk.add(mesh(new THREE.BoxGeometry(2.4,.08,1.1).translate(0,.85,0),w));desk.add(mesh(new THREE.BoxGeometry(2.3,.8,.06).translate(0,.42,-.5),w));[-1.1,1.1].forEach(x=>desk.add(mesh(new THREE.BoxGeometry(.1,.82,1).translate(x,.41,0),w)));
  const pen=mesh(new THREE.CylinderGeometry(.012,.012,.18,6).rotateZ(1.2),M(null,'#1b1519'));pen.position.set(.3,.9,.1);desk.add(pen);const pap=mesh(new THREE.PlaneGeometry(.3,.4).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#f4efe4'}));pap.position.set(.1,.895,.1);desk.add(pap)}
desk.position.set(WA.x,0,WA.z);scene.add(desk);
// ---- Detroit lot (80,44): rows of pickups + factory ----
const DT=V(80,0,44);const fac=PK.hangar({w:26,l:16,h:8});fac.position.set(DT.x,0,DT.z-28);scene.add(fac);
{const lot=mesh(new THREE.PlaneGeometry(36,22).rotateX(-Math.PI/2),M(rep(TX.concrete,10,6),'#9a968c'),false,true);lot.position.set(DT.x,.05,DT.z);scene.add(lot)}
const PCOL=['#b22234','#2b5fa0','#2e7a4a','#e8e4da','#1b1519','#c97a2a'];const lotPicks=[];for(let i=0;i<12;i++){const p=PK.pickupUS({color:PCOL[i%6],color2:'#e8e4da'});p.position.set(DT.x-12+(i%6)*4.6,0,DT.z-3+Math.floor(i/6)*5.5);p.rotation.y=Math.PI/2;scene.add(p);lotPicks.push(p)}
flagUS2.position.set(DT.x+14,6.2,DT.z-6);scene.add(flagUS2);{const p=mesh(new THREE.CylinderGeometry(.06,.07,7,8),M(null,'#d8d8d8'));p.position.set(DT.x+13.95,3.5,DT.z-6);scene.add(p)}
// ---- Turkish assembly hall (-80,40): Transit-style van with seats ----
const TK=V(-80,0,40);const hall=PK.hangar({w:16,l:18,h:6});hall.position.set(TK.x,0,TK.z-4);scene.add(hall);
{const fl=mesh(new THREE.PlaneGeometry(16,20).rotateX(-Math.PI/2),M(rep(TX.concrete,8,8),'#b0aca2'),false,true);fl.position.set(TK.x,.05,TK.z-3);scene.add(fl)}
const tVan=PK.compactVan({color:'#e8e8ea'});tVan.position.set(TK.x,0,TK.z);tVan.rotation.y=.5;scene.add(tVan);
const tkL=new THREE.SpotLight('#fff2d6',140,22,.6,.5,1.2);tkL.position.set(TK.x+2,7,TK.z+5);tkL.target.position.set(TK.x,1,TK.z);scene.add(tkL,tkL.target);
// ---- Baltimore port (separate level y=-200) ----
const SY=-200,PT=V(0,SY,0),QY=SY+2;
const oceanG=new THREE.PlaneGeometry(420,420,60,60).rotateX(-Math.PI/2);const oB=oceanG.attributes.position.array.slice();
const ocean=mesh(oceanG,new THREE.MeshStandardMaterial({color:'#2f5f7e',roughness:.62,metalness:.06}),false,true);ocean.position.set(0,SY,60);scene.add(ocean);
function waves(t){const p=oceanG.attributes.position;for(let i=0;i<p.count;i++){const x=oB[i*3],z=oB[i*3+2];p.setY(i,Math.sin(x*.08+t*1.1)*.22+Math.sin(z*.11+t*.8)*.2)}p.needsUpdate=true;oceanG.computeVertexNormals()}
const quay=mesh(new THREE.BoxGeometry(160,6,60),M(rep(TX.concrete,40,16),'#a8a49a'));quay.position.set(0,QY-3,-24);scene.add(quay);
{const edge=mesh(new THREE.BoxGeometry(160,.3,.5),M(null,'#d8c040'));edge.position.set(0,QY+.15,5.8);scene.add(edge)}
const roro=PK.cargoShip({kind:'roro',hull:'#2a3a5a',house:'#e8e4da',l:60});roro.position.set(PT.x+4,SY,PT.z+12);scene.add(roro);
const crane=PK.portCrane();crane.position.set(PT.x-18,QY,PT.z+2);scene.add(crane);const crane2=PK.portCrane();crane2.position.set(PT.x+34,QY,PT.z+2);scene.add(crane2);
const CC=['#2b5fa0','#b22234','#2e7a4a','#c97a2a','#6a3a8a','#3a8a8a'];for(let i=0;i<18;i++){const c=PK.container(CC[i%6]);c.position.set(PT.x-30+(i%6)*3.1,QY+Math.floor(i/6)*2.6,PT.z-14-Math.floor(i/12)*2.6);c.rotation.y=Math.PI/2;scene.add(c)}
const pVan=PK.compactVan({color:'#e8e8ea'});pVan.position.set(PT.x+1,QY,PT.z+1);pVan.rotation.y=-Math.PI/2+.4;scene.add(pVan);
const hookPick=PK.pickup60s({color:'#b22234',color2:'#e8e4da'});hookPick.position.set(PT.x-6,QY,PT.z-2);hookPick.rotation.y=.5;scene.add(hookPick);
const shred=new THREE.Group();{const m=new THREE.MeshStandardMaterial({color:'#e0b030',roughness:.6,metalness:.2});shred.add(mesh(new THREE.BoxGeometry(2.2,1.6,1.6).translate(0,.8,0),m));shred.add(mesh(new THREE.BoxGeometry(2.4,.2,1.8).translate(0,1.7,0),M(null,'#2a2b2e')));const ch=mesh(new THREE.BoxGeometry(1.6,.1,1.2),M(null,'#1b1519'));ch.position.y=1.81;shred.add(ch)}
shred.position.set(PT.x+5.6,QY,PT.z-3);scene.add(shred);
const SEATS=[0,1].map(()=>{const g=new THREE.Group();const sm=new THREE.MeshStandardMaterial({color:'#3a3c44',roughness:.9});g.add(mesh(new THREE.BoxGeometry(.5,.18,1.5),sm));g.add(mesh(new THREE.BoxGeometry(.14,.6,1.5).translate(-.25,.35,0),sm));scene.add(g);return g});
const portL=new THREE.PointLight('#fff1d6',60,30,1.2);portL.position.set(PT.x+2,QY+8,PT.z+8);scene.add(portL);
// ---- characters + cards ----
const chickDraw=(g,s)=>YTChars.drawChicken(g,s);
// 3D chickens (PK.chicken / PK.frozenChicken, 1:1 geometry, scaled per shot to read on screen)
const CHK=[...Array(4)].map((_,i)=>{const c=PK.chicken({breed:i%2?'red':'white'});scene.add(c);return c}),FRZ=[...Array(10)].map(()=>{const c=PK.frozenChicken();scene.add(c);return c});
const farm=[charCard('farmer',1.8),charCard('farmer',1.85),charCard('digger',1.8)];farm.forEach(c=>scene.add(c));
const lbj=charCard('suit',1.95);scene.add(lbj);const aide=charCard('suit',1.85);scene.add(aide);
const workers=[charCard('engineer',1.8),charCard('tech',1.82),charCard('engineer',1.78)];workers.forEach(c=>scene.add(c));
const signs=[0,1].map(i=>{const c=cardMesh(360,300,.75,(g)=>{g.fillStyle='#f4efe4';g.fillRect(0,0,360,300);g.lineWidth=10;g.strokeStyle='#1b1519';g.strokeRect(5,5,350,290);g.fillStyle='#d23a2a';g.font='900 56px Poppins, Arial';g.textAlign='center';g.fillText(i?'NEIN!':'NON!',180,120);g.fillStyle='#1b1519';g.font='800 38px Poppins, Arial';g.fillText(i?'AYAM 🇺🇸':'POULET 🇺🇸',180,200);g.fillText('✗',180,265)});redraw(c,{});scene.add(c);return c});
const euCard=cardMesh(620,640,2.1,(g,s)=>{cardPaper(g,620,640);g.lineWidth=9;g.strokeStyle='#1b1519';g.save();g.translate(310,350);g.scale(.62,.62);g.translate(-280,-560);YTChars.drawChicken(g,{frozen:1});g.restore();
  g.fillStyle='#2b4aa0';g.beginPath();g.roundRect(150,60,320,90,18);g.fill();g.stroke();g.fillStyle='#ffd21f';g.font='900 44px Poppins, Arial';g.textAlign='center';g.fillText('EROPA',310,122);
  if(s.up){g.fillStyle='#d23a2a';g.font='900 70px Poppins, Arial';g.fillText('TARIF ↑',310,600)}});euCard.visible=false;scene.add(euCard);
const listCard=cardMesh(620,720,2.3,(g,s)=>{cardPaper(g,620,720);g.lineWidth=9;g.strokeStyle='#1b1519';g.fillStyle='#1b1519';g.font='900 46px Poppins, Arial';g.textAlign='center';g.fillText('TARIF 25%',310,90);g.lineWidth=4;g.beginPath();g.moveTo(80,118);g.lineTo(540,118);g.stroke();
  const items=['Tepung kentang','Brendi','Truk ringan'],n=s.n||0;g.textAlign='left';items.forEach((it,i)=>{const y=210+i*130;g.font=i===2?'900 50px Poppins, Arial':'700 44px Poppins, Arial';g.fillStyle=i<n?'#1b1519':'#c8bfa8';g.fillText(it,120,y);
    if(i<n){g.fillStyle=i===2?'#d23a2a':'#2e9a4a';g.font='900 52px Poppins, Arial';g.fillText('✔',60,y)}if(s.strike&&i<2){g.strokeStyle='#d23a2a';g.lineWidth=10;g.beginPath();g.moveTo(110,y-14);g.lineTo(110+g.measureText(it).width+30,y-14);g.stroke()}});
  if(n>=3){g.save();g.translate(310,640);g.fillStyle='#ffd21f';g.beginPath();g.roundRect(-170,-50,340,90,20);g.fill();g.lineWidth=8;g.strokeStyle='#1b1519';g.stroke();g.fillStyle='#1b1519';g.font='900 40px Poppins, Arial';g.textAlign='center';g.fillText(s.strike?'MASIH BERLAKU':'PIKAP!',0,10);g.restore()}});
listCard.visible=false;scene.add(listCard);
const rateCard=cardMesh(620,640,2.1,(g,s)=>{cardPaper(g,620,640);g.lineWidth=9;g.strokeStyle='#1b1519';g.textAlign='center';
  const col=(x,lab,pct,c,on)=>{g.fillStyle=on?c:'#d8d0c0';g.beginPath();g.roundRect(x-120,140,240,300,24);g.fill();g.stroke();g.fillStyle='#1b1519';g.font='900 36px Poppins, Arial';g.fillText(lab,x,110);g.fillStyle='#fff';g.font='900 84px Poppins, Arial';g.fillText(pct,x,320)};
  col(170,'TRUK','25%','#d23a2a',1);col(450,'PENUMPANG','2,5%','#2e9a4a',s.p);if(s.p){g.fillStyle='#1b1519';g.font='900 50px Poppins, Arial';g.fillText('→ 🚐 ✔',310,560)}});rateCard.visible=false;scene.add(rateCard);
const shoeCard=cardMesh(620,640,2.1,(g,s)=>{cardPaper(g,620,640);g.lineWidth=10;g.strokeStyle='#1b1519';g.fillStyle='#8a4a2a';g.beginPath();g.moveTo(110,430);g.lineTo(140,280);g.quadraticCurveTo(260,250,330,330);g.lineTo(520,390);g.quadraticCurveTo(560,420,530,450);g.lineTo(110,450);g.closePath();g.fill();g.stroke();g.fillStyle='#2b2628';g.fillRect(100,450,440,30);g.strokeRect(100,450,440,30);
  if(!s.cut){g.strokeStyle='#f4efe4';g.lineWidth=7;for(let i=0;i<4;i++){g.beginPath();g.moveTo(170+i*36,300+i*12);g.lineTo(210+i*36,330+i*12);g.stroke()}g.beginPath();g.moveTo(300,340);g.quadraticCurveTo(360,250,320,200);g.moveTo(300,340);g.quadraticCurveTo(250,240,300,190);g.stroke()}
  else{g.strokeStyle='#f4efe4';g.lineWidth=7;g.beginPath();g.moveTo(420,560);g.quadraticCurveTo(470,520,520,570);g.stroke();g.fillStyle='#d23a2a';g.font='900 46px Poppins, Arial';g.textAlign='center';g.fillText('BUANG TALI',310,150);g.fillText('= LOLOS PAJAK?!',310,205)}
  g.fillStyle='#1b1519';g.font='900 40px Poppins, Arial';g.textAlign='center';if(!s.cut)g.fillText('BELI SEPATU',310,120)});shoeCard.visible=false;scene.add(shoeCard);
makeMist([{c:V(0,0,-140),r:[260,50],n:22,s:[40,80],y:[1,8],op:.26},{c:V(0,0,-60),r:[380,300],n:20,s:[60,120],y:[70,110],op:.36,drift:3}],{seed:16});
const m6=c=>new THREE.MeshStandardMaterial({color:c,roughness:.55});
// ---- display stand next to Opa: frozen chicken + tariff arrow; the tariff list as objects; truck vs van; the shoe ----
const DST=new THREE.Group();DST.position.set(3.5,0,8.0);DST.rotation.y=-.3;scene.add(DST);DST.visible=false;
{const w=new THREE.MeshStandardMaterial({map:rep(TX.wood,1,1),color:'#7a5a3a',roughness:.8});DST.add(mesh(new THREE.BoxGeometry(.9,1.2,.6).translate(0,.6,0),w));DST.add(mesh(new THREE.BoxGeometry(.95,.04,.65).translate(0,1.22,0),m6('#e8e2d0')))}
const T0Y=1.24;const fch=PK.frozenChicken();fch.scale.setScalar(1.8);fch.position.set(-.12,T0Y,0);DST.add(fch);
const UPA=new THREE.Group();{const m=new THREE.MeshStandardMaterial({color:'#d23a2a',roughness:.4});UPA.add(mesh(new THREE.BoxGeometry(.06,.3,.06).translate(0,.15,0),m));UPA.add(mesh(new THREE.ConeGeometry(.1,.16,4).translate(0,.38,0),m))}UPA.position.set(.28,T0Y,0);UPA.scale.setScalar(1.5);DST.add(UPA);
const sackT=new THREE.Group();{const pts=[[0,0],[.08,.005],[.1,.05],[.095,.13],[.07,.18],[.03,.2],[0,.21]].map(([x,y])=>new THREE.Vector2(x,y));sackT.add(mesh(new THREE.LatheGeometry(pts,14),m6('#d8c8a0')))}sackT.position.set(-.32,T0Y,0);DST.add(sackT);
const bottle=new THREE.Group();{const pts=[[0,0],[.045,0],[.045,.14],[.02,.19],[.015,.25],[0,.25]].map(([x,y])=>new THREE.Vector2(x,y));bottle.add(mesh(new THREE.LatheGeometry(pts,16),new THREE.MeshStandardMaterial({color:'#7a3a18',roughness:.15,transparent:true,opacity:.85})))}bottle.position.set(-.1,T0Y,0);DST.add(bottle);
const mPick=PK.pickupUS();mPick.scale.setScalar(.1);mPick.position.set(.18,T0Y,0);DST.add(mPick);
const mVan=PK.compactVan();mVan.scale.setScalar(.1);mVan.position.set(.24,T0Y,.0);DST.add(mVan);
const MSEAT=[0,1].map(i=>{const g=new THREE.Group();g.add(mesh(new THREE.BoxGeometry(.035,.01,.08),m6('#3a3a44')));g.add(mesh(new THREE.BoxGeometry(.01,.05,.08).translate(-.017,.025,0),m6('#3a3a44')));DST.add(g);return g});
const SHOE=new THREE.Group();{SHOE.add(mesh(new THREE.BoxGeometry(.34,.04,.13).translate(0,.02,0),m6('#2a2420')));const up=mesh(new THREE.SphereGeometry(.12,20,14,0,Math.PI*2,0,Math.PI/2),m6('#8a4a2a'));up.scale.set(1.45,.9,.6);up.position.set(-.02,.04,0);SHOE.add(up);
 const lc=new THREE.Group();lc.name='laces';for(let i=0;i<4;i++){const l=mesh(new THREE.BoxGeometry(.008,.006,.09),m6('#f4f1ea'));l.position.set(.06-i*.035,.135-i*.003,0);l.rotation.y=(i%2?.5:-.5);lc.add(l)}const bw=mesh(new THREE.TorusGeometry(.03,.005,6,14),m6('#f4f1ea'));bw.position.set(.09,.14,0);lc.add(bw);SHOE.add(lc)}
SHOE.position.set(0,T0Y,0);SHOE.rotation.y=.4;SHOE.scale.setScalar(1.6);DST.add(SHOE);
Object.assign(Y,{tarU:makeYear('TARIF ↑'),t25:makeYear('25%'),t25b:makeYear('2,5%'),btn:makeYear('TETAP BERTAHAN'),tali:makeYear('TALINYA DIBUANG'),p25:makeYear('25%'),y60:makeYear('60-AN'),y63:makeYear('1963'),ct:makeYear('CHICKEN TAX'),fine:makeYear('$365 JUTA'),p25b:makeYear('25%')});
//@@STORY
MUSIC_MODE='comic';PRESET_B='day';
const PROPER=new Set(['amerika','eropa','jerman','prancis','presiden','lyndon','johnson','volkswagen','chicken','tax','detroit','ford','transit','connect','turki','baltimore','desember']);
const FIX={'ciken':'Chicken','teks':'Tax','ditroit':'Detroit','boltimor':'Baltimore','lindon':'Lyndon','jonson':'Johnson','trensit':'Transit','konek':'Connect','cicken':'Chicken','taks':'Tax','folkswagen':'Volkswagen','baltimor':'Baltimore'};
const t_hookEnd=A('awal');
const S=[[0,'h1'],[A('pikap',1),'h2'],
  [A('awal'),'y60'],[A('peternak'),'protest'],[A('lalu',1),'eu'],[A('amerika',4),'y63'],[A('presiden'),'lbj'],[A('tepung'),'list'],[A('sasaran'),'vw'],
  [A('belakangan'),'lift'],[A('tapi'),'stay'],[A('namanya'),'name'],[A('untungnya'),'detroit'],[A('sialnya'),'sial'],[A('ford',1),'transit'],[A('supaya'),'loophole'],
  [A('begitu'),'port'],[A('kursinya'),'rip'],[A('ujungnya'),'fine'],[A('untuk',2),'settle'],[A('bayangkan'),'game1'],[A('lalu',2),'game2'],[A('karena'),'final1'],[A('umurnya'),'final2'],[END+5,'end']];
const HOST_SHOTS=['eu','lift','sial','loophole','settle','game1','game2','final1','final2'];
const GLIDE={name:0.8,game1:0.8};
CAP_HIDE.push([A('dua',1),A('persen',1,true)],[A('tahun',1),A('60-an',1,true)],[A('desember'),A('1963',1,true)],[A('chicken'),A('tax',1,true)],[A('tiga'),A('dolar',1,true)]);
const DIPS=[[A('awal'),'#0b0d14',.2],[A('begitu'),'#0b0d14',.16]];
const IRIS=[[A('bayangkan'),.5],[A('karena'),.5]];
const FLASHES=[];
const IMPACTS=[[.05,.06],[A('dua',1),.09],[A('membalas'),.05],[A('ringan'),.07],[A('chicken'),.06],[A('repot'),.04],[A('dihancurkan'),.08],[A('dolar'),.06]];
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'day',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};const Z=V(0,0,0);
  const XCAM=()=>{r.pos=P3([3.05,1.8,12.9],[3.03,1.8,12.4],sp);r.look=V(3.05,1.55,8.2);r.fov=44;r.dof=.3;r.focus=V(3.3,1.5,8.2)};
  const HOSTCAM=(card)=>{O(Z,[card?3.9:3.2,1.8,14.4],[card?3.8:3.15,1.8,14.0],[card?3.5:2.85,card?2.2:2.0,8.4]);r.dof=.35;r.focus=V(2.7,1.6,9)};
  const HP=hookPick.position;
  switch(s.id){
    case 'h1': {const k=lt/1.4;r.pos=V(PT.x-3.6+k*.6,QY+1.4,PT.z+4.2-k*.5);r.look=V(PT.x-5.4,QY+1.1,PT.z-1.4);r.fov=40;r.creep=0;r.roll=4-k*4;break}
    case 'h2': r.pos=P3([HP.x+5.4,QY+2.2,HP.z+6.4],[HP.x+6.6,QY+3.4,HP.z+8.6],sp);r.look=V(HP.x,QY+1.8,HP.z);r.fov=44;r.creep=0;break;
    case 'y60': O(EU,[6,5,16],[4.6,4,13],[0,2.6,-3]);r.fov=48;r.creep=0;break;
    case 'protest': O(EU,[.4,1.7,6.4],[.3,1.7,5.6],[0,1.3,0]);r.fov=44;break;
    case 'y63': O(WA,[-9,1.6,7],[-7.5,2,5.8],[0,7.2,-8]);r.fov=54;r.creep=0;break;
    case 'lbj': O(WA,[.6,1.7,4.6],[.5,1.65,4.0],[0,1.3,0]);r.fov=42;r.creep=.003;break;
    case 'list': O(Z,[3.75,1.85,10.6],[3.72,1.83,10.3],[3.5,1.45,8.0]);r.creep=.0012;r.fov=40;break;
    case 'vw': O(EU,[-.6,1.7,11.4],[.4,1.75,10.6],[0,1.1,2.5]);r.fov=44;break;
    case 'stay': O(DT,[-6,1.6,9],[-6.6,1.7,8.2],[-12,1.3,-3]);r.fov=42;r.creep=.002;break;
    case 'name': O(DT,[0,1.5,14],[0,1.7,12.8],[0,3.9,0]);r.fov=46;r.creep=0;break;
    case 'detroit': O(DT,[18,9,20],[14,8,16],[0,1,-2]);r.fov=46;r.creep=0;break;
    case 'transit': O(TK,[5.4,2.5,10.2],[4.5,2.4,9.2],[0,1.0,0]);r.fov=42;r.preset=.35;break;
    case 'port': O(PT,[44,11,5],[38,9.5,4],[0,2,2]);r.pb='sea';r.fov=46;r.creep=0;break;
    case 'rip': r.pos=P3([PT.x+3.6,QY+1.8,PT.z+5.2],[PT.x+3.4,QY+1.8,PT.z+4.6],sp);r.look=V(PT.x+4.4,QY+1.1,PT.z-1.6);r.pb='sea';r.fov=44;break;
    case 'fine': r.pos=P3([PT.x+5.2,QY+1.7,PT.z+8.4],[PT.x+4.6,QY+1.9,PT.z+7.6],sp);r.look=V(PT.x+.6,QY+2.5,PT.z-2);r.pb='sea';r.fov=46;r.creep=0;break;
    case 'final2': O(Z,[3.3,1.85,12.2],[3.25,1.85,12.0],[2.95,1.95,9.0]);r.fov=36;r.creep=.004;break;
    default: if(['eu','lift','loophole','game1','game2'].includes(s.id))XCAM();else HOSTCAM(false);
  }
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.whoosh(w);S.squawk(w+.3)}],[A('pikap',1),(S,w)=>S.whoosh(w)],[A('dua',1),(S,w)=>{S.thud(w,1);S.clang(w+.05,300,.5)}],[A('sampai',1),(S,w)=>S.timpani(w)],
  [A('60-an'),(S,w)=>S.timpani(w)],[A('membanjiri'),(S,w)=>{S.pop(w);S.pop(w+.15);S.pop(w+.3);S.pop(w+.45)}],[A('protes'),(S,w)=>{S.squawk(w);S.squawk(w+.25)}],[A('menaikkan'),(S,w)=>S.clang(w,500,.3)],
  [A('1963'),(S,w)=>S.timpani(w)],[A('memasang'),(S,w)=>S.scrape(w,.3)],[A('tepung'),(S,w)=>S.click(w)],[A('brendi'),(S,w)=>S.click(w)],[A('truk'),(S,w)=>{S.thud(w,.8);S.clang(w+.1,400,.3)}],
  [A('volkswagen'),(S,w)=>S.pop(w)],[A('dicabut'),(S,w)=>S.scrape(w,.3)],[A('sekarang'),(S,w)=>S.thud(w,.7)],[A('chicken'),(S,w)=>{S.timpani(w);S.squawk(w+.2)}],[A('detroit'),(S,w)=>S.beep(w,1200,.2)],
  [A('sialnya'),(S,w)=>S.whoosh(w)],[A('kursi'),(S,w)=>S.creak(w,.4)],[A('dua',3),(S,w)=>S.pop(w)],[A('baltimore'),(S,w)=>S.splash(w)],[A('dicopot'),(S,w)=>S.creak(w,.4)],[A('dihancurkan'),(S,w)=>{S.static(w,.9);S.scrape(w+.1,.6)}],
  [A('juta'),(S,w)=>S.clang(w,900,.3)],[A('bayangkan'),(S,w)=>S.pop(w)],[A('membuang'),(S,w)=>S.scrape(w,.2)],[A('karena')-.15,(S,w)=>S.whoosh(w)],
  /*explainer-sfx*/...[[A('menaikkan'),(S,w)=>S.whoosh(w)],[A('tepung'),(S,w)=>S.thud(w,.35)],[A('brendi'),(S,w)=>S.clang(w,1800,.25)],[A('truk'),(S,w)=>S.pop(w)],[A('dicabut'),(S,w)=>{S.thud(w+.4,.4);S.clang(w+.5,1600,.2)}],[A('penumpang'),(S,w)=>S.pop(w,.6)],[A('bayangkan')+.1,(S,w)=>S.pop(w,.6)],[A('membuang'),(S,w)=>S.whoosh(w)]].filter(e=>e[0]>.3),
];
/* ambience beds per location (camera position → set) */
function ambBeds(t){let p;try{p=rig(t).pos}catch(e){return {wind:.3,birds:.3}}if(!p)return {wind:.3,birds:.3};if(p.y>50)return {wind:.5};const R=[[EU,25,{city:.3,birds:.25}],[WA,20,{city:.35}],[DT,20,{city:.3,hum:.3}],[TK,14,{room:.35,hum:.3}]];for(const [c,r,b] of R){const dx=p.x-c.x,dz=p.z-c.z;if(dx*dx+dz*dz<r*r)return b}return {wind:.3,birds:.3}}
function ambience(t){const a=ambience0(t)||{};return{...a,beds:{...ambBeds(t),...(a.beds||{})}}}
function ambience0(t){return{engine:0,strain:0}}
//@@UPDATE
  const shS=shotAt(t),ltS=t-shS.t0;
  _pN=0;PUFF.forEach(m=>m.visible=false);
  [flagDE,flagFR,flagUS,flagUS2].forEach((f,i)=>f.userData.wave(t+i));
  const atPort=['h1','h2','port','rip','fine'].includes(sid);ocean.visible=atPort;if(atPort)waves(t);
  // the van: seats in, then out at the port
  const ripped=t>A('dicopot');pVan.userData.setCargo(ripped&&sid!=='port');tVan.userData.setCargo(false);
  SEATS.forEach((sg,i)=>{sg.visible=sid==='rip'&&t>A('dicopot');if(!sg.visible)return;const k=clamp((t-A('dicopot')-i*.4)/1.2);const a=V(PT.x+1-1.2,QY+.8,PT.z+1+i*.2),b=V(PT.x+5.6,QY+2.2,PT.z-3);const pp=a.clone().lerp(b,k);pp.y+=Math.sin(k*Math.PI)*1.2;if(t>A('dihancurkan')+i*.3)pp.y=lerp(QY+2.2,QY+1.2,clamp((t-A('dihancurkan')-i*.3)/.6));sg.position.copy(pp);sg.rotation.set(k*1.5,0,k*.6)});
  if(sid==='rip'&&t>A('dihancurkan')){for(let j=0;j<8;j++){const q=((t*2+j/8)%1);puff(V(PT.x+5.6+Math.sin(j*2.3)*q*1.2,QY+2+q*2,PT.z-3+Math.cos(j*2.3)*q),.25+q*.5,.6*(1-q),j%2?'#3a3c44':'#d8d0c0')}}
  // chickens
  CHK.forEach(c=>c.visible=false);FRZ.forEach(c=>c.visible=false);
  const C=(i,pos,st,sc=1,yaw=0)=>{if(st.frozen){const c=FRZ[i];c.visible=true;c.position.copy(pos);c.scale.setScalar(sc*1.5);const air=pos.y-(sid==='h1'?QY:0)>.25?1:0;c.rotation.set(air*Math.sin(t*4+i)*.7,i*1.3+.4,air*Math.cos(t*3+i)*.5);return}
    const c=CHK[i];c.visible=true;c.position.copy(pos);c.scale.setScalar(sc*1.2);c.rotation.set(0,yaw,0);c.userData.pose({running:!!st.running,run:st.run,angry:st.expr==='angry',talk:st.talk,t:st.t})};
  if(sid==='h1'){for(let i=0;i<6;i++){const k=clamp((t-i*.12)/1.1);C(i,V(PT.x-6+(i%3-1)*.7,QY+3.2-k*2.1+(i>2?.3:0),PT.z-1.4+(i>2?-.6:0)),{frozen:1},1.2)}}
  if(sid==='y60'){for(let i=0;i<10;i++){const r=rng(i+3);const k=clamp((t-shS.t0-i*.18)/1.2);C(i,V(EU.x-3+r()*6,lerp(6,0,k*k)+(k>=1?.95+Math.floor(i/4)*.3:0)*0,EU.z-1+r()*2.4),{frozen:1},1)}}
  if(sid==='protest'){for(let i=0;i<4;i++)C(i,V(EU.x-1.6+i*1.1+Math.sin(t*3+i)*.3,0,EU.z+1.1+Math.cos(t*2+i)*.3),{running:1,run:(t*2.4+i*.3)%1,expr:'angry'},.9,Math.atan2(.6*Math.sin(t*2+i),.9*Math.cos(t*3+i)))}
  if(sid==='name'){C(0,V(DT.x-.8,0,DT.z+5.4),{expr:'angry',talk:1,t},1.5,-Math.PI/2+.7);C(1,V(DT.x+.9,0,DT.z+6.2),{frozen:1},2.4)}
  vwPick.visible=vwBus.visible=sid!=='protest';
  // cars
  hookPick.visible=['h1','h2'].includes(sid);
  // characters
  [...farm,lbj,aide,...workers].forEach(c=>c.visible=false);signs.forEach(c=>c.visible=false);
  const put=(c,x,z,st,y)=>{c.visible=true;c.position.set(x,y??0,z);billboardY(c);shadowAt(x,z);if(st)redraw(c,{...st,blink:st.blink??blinkAt(t+x)})};
  if(sid==='protest'){put(farm[0],EU.x-1.2,EU.z-.2,{expr:'angry',armR:[2.8,1.6],handR:'fist'});put(farm[1],EU.x+.3,EU.z-.8,{expr:'angry',armL:[2.6,1.6],handL:'fist',armR:[2.6,1.6],handR:'fist'});put(farm[2],EU.x+1.6,EU.z-.3,{expr:'angry',armL:[2.8,1.6],handL:'open'});
    signs.forEach((sg,i)=>{sg.visible=true;sg.position.set(EU.x+[-1.4,1.8][i],2.2+Math.sin(t*6+i)*.08,EU.z+[-.1,-.2][i]);billboardY(sg)})}
  if(sid==='lbj'){put(lbj,WA.x,WA.z-.7,{expr:t>A('memasang')?'smirk':'stern',armR:[t>A('memasang')?.9:.3,.4],handR:'brush'});put(aide,WA.x+1.3,WA.z-1.2,{expr:'deadpan'})}
  if(sid==='y63')put(lbj,WA.x,WA.z-.7,{expr:'stern'});
  if(sid==='detroit'){put(workers[0],DT.x-2,DT.z+6,{expr:'grin',armR:[2.6,1.6],handR:'fist'});put(workers[1],DT.x+1.6,DT.z+6.6,{expr:'grin',armL:[2.4,1.6],handL:'open'})}
  if(sid==='transit'){put(workers[0],TK.x-1.6,TK.z+1.2,{expr:'focus',armR:[1.4,.4],handR:'open'});put(workers[1],TK.x+1.8,TK.z-.4,{expr:'grin'})}
  if(sid==='rip'){put(workers[0],PT.x+2.2,PT.z+.2,{expr:'deadpan',armL:[1.6,.8],armR:[1.6,.8]},QY);put(workers[2],PT.x+3.6,PT.z-1.2,{expr:'grin',armR:[2.4,1.6],handR:'fist'},QY)}
  if(sid==='h2'){put(workers[1],hookPick.position.x+1.8,PT.z-3.2,{expr:'shock',armL:[2.4,.4],handL:'open'},QY)}
  // cards
  const show=(card,on,pos,t0,base=1,st)=>{card.visible=on;if(!on)return;card.position.copy(pos);billboardY(card);popCard(card,t,t0,base);if(st)redraw(card,st)};
  const HC=V(3.7,1.9,7.4),CPc=V(3.3,1.0,7.6);
  euCard.visible=false;
  {const eu=sid==='eu',ls=sid==='list'||sid==='lift',lp=sid==='loophole',sh=['game1','game2'].includes(sid);DST.visible=eu||ls||lp||sh;if(DST.visible){DST.scale.setScalar(Math.max(.01,backOut(clamp((t-(sh?A('bayangkan'):shS.t0+.1))/.3))));
     fch.visible=eu;UPA.visible=eu&&t>A('menaikkan');if(UPA.visible)UPA.scale.set(1.5,1.5*Math.max(.01,backOut(clamp((t-A('menaikkan'))/.35))),1.5);
     const gone=sid==='lift'?smoother(seg(t,A('dicabut'),A('dicabut')+.6)):0;sackT.visible=ls&&(sid==='lift'||t>A('tepung'));bottle.visible=ls&&(sid==='lift'||t>A('brendi'));sackT.position.y=bottle.position.y=T0Y-gone*.6;sackT.rotation.z=gone*.8;bottle.rotation.z=-gone*1.2;
     mPick.visible=(ls&&(sid==='lift'||t>A('truk')))||lp;mPick.position.set(lp?-.22:.2,T0Y,0);mVan.visible=lp&&t>A('penumpang')-.2;MSEAT.forEach((g,i)=>{g.visible=mVan.visible;g.position.set(.12+i*.1,T0Y+.09,.0)});
     SHOE.visible=sh;if(sh){const lc=SHOE.getObjectByName('laces'),k=sid==='game2'?smoother(seg(t,A('membuang'),A('membuang')+.6)):0;lc.position.set(k*.3,k*.25-k*k*.5,k*.15);lc.rotation.z=k*2}}
   const P=a=>DST.localToWorld(V(...a)).toArray();pop3D(Y.tarU,t,A('menaikkan'),P([.1,1.95,0]),.14,-.35,eu);pop3D(Y.t25,t,A('truk'),P([lp?-.22:.2,1.7,0]),.13,-.35,(ls&&t>A('truk'))||lp);pop3D(Y.t25b,t,A('dua',3),P([.24,1.7,0]),.13,-.35,lp&&t>A('dua',3)-.1);pop3D(Y.btn,t,A('bertahan'),P([0,1.95,0]),.13,-.35,sid==='lift'&&t>A('bertahan')-.2);pop3D(Y.tali,t,A('talinya'),P([0,1.85,0]),.13,-.35,sid==='game2')}
  const ln=t>A('truk')?3:t>A('brendi')?2:t>A('tepung')?1:0;
  listCard.visible=rateCard.visible=shoeCard.visible=false;
  // Opa
  const showH=HOST_SHOTS.includes(sid);host.visible=showH;hostShadow.visible=showH;
  if(showH){let hp=[2.7,9.0],st={expr:'smirk'};
    if(['eu','lift','loophole','game1'].includes(sid))st={expr:'smirk',armL:[1.5,.1],handL:'point',armR:[.25,.2],handR:'baton',look:-1};
    if(sid==='sial')st={expr:'deadpan',armR:[.25,.2],handR:'baton'};
    if(sid==='settle')st={expr:'shock',armL:[2.4,.4],handL:'open',armR:[.25,.2],handR:'baton'};
    if(sid==='game2')st={expr:'shock',armL:[2.4,.4],handL:'open',armR:[.25,.2],handR:'baton',look:-1};
    if(sid==='final1')st={expr:'smirk',armR:[1.4,.5],handR:'open',armL:[.25,.2],handL:'baton'};
    if(sid==='final2')st={expr:'wink',armR:[1.6,1.6],handR:'fist',armL:[.2,.2]};
    const cont=['game2','final2'].includes(sid);const pop=cont?1:backOut((t-shS.t0)/.3);
    host.scale.setScalar(Math.max(.05,pop));host.position.set(hp[0],0,hp[1]);hostShadow.position.set(hp[0]+.12,.08,hp[1]);hostShadow.scale.set(1.1*pop,.42*pop,1);
    const talk=speaking(t)?+(.25+.75*Math.abs(Math.sin(t*15.7))).toFixed(1):0;
    redraw(host,{...st,talk,blink:blinkAt(t+1.7),bob:Math.round(Math.sin(t*3)*3),wind:+(Math.sin(t*1.7)*.8).toFixed(2)});billboardY(host)}
  // 3D text
  pop3D(Y.p25,t,A('dua',1),[hookPick.position.x,QY+4.2,hookPick.position.z],1.6,0,sid==='h2');
  pop3D(Y.y60,t,A('60-an'),[EU.x,6.4,EU.z-4],1.6,0,sid==='y60');
  pop3D(Y.y63,t,A('1963'),[WA.x,9.6,WA.z-6],2.2,0,sid==='y63');
  pop3D(Y.p25b,t,shS.t0+.3,[DT.x-12,3.2,DT.z-3],.9,0,sid==='stay');
  pop3D(Y.ct,t,A('chicken'),[DT.x,5.6,DT.z],1.3,0,sid==='name');
  pop3D(Y.fine,t,A('tiga'),[PT.x+.4,QY+4.4,PT.z-1.4],1.5,0,sid==='fine');
