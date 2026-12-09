// 015 — Wojtek, the bear who enlisted in the Polish II Corps.
// [UJI 915] Salinan 015 dengan standar pacing 001: 42 shot (±1,8 dtk), Opa pop-in di akhir hook, 10 glide. JANGAN di-commit.
//@@SET
CINE={light:{sun:1.6,hemi:.5,fill:.85,el:[10,24],exp:1.1},bloom:{amt:.4,th:1},grade:{split:.5,warm:.55,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.4,cool:.3},flash:'#ffe2b0',noHookFlash:true};
ENVOPT={particles:'dust',birds:4,wind:1,indoor:[[0,-200,60]],clouds:false};
TOWN.forEach(o=>o.visible=false);
// ---- terrain: dry Persian plain (camp + Opa) and a rocky Cassino hill to the east ----
const CA=V(90,0,0),HILL=[90,-58];
makeGround({kind:'desert',amp:1.1,hill:14,pads:[[0,0,26],[-34,0,22],[90,0,22],[-34,48,14]],dips:[[HILL[0],HILL[1],46,-24],[120,-20,30,-10]],tufts:900,rocks:140,pebbles:1,seed:15});
// camp tents (Iran 1942) around the camp spot and behind Opa
const CP=V(-34,0,0);
[[-44,-10,.3],[-30,-14,-.2],[-20,-8,.5],[-48,4,1.4],[-14,-22,.1],[-38,-26,-.4],[-8,-16,.3],[10,-18,-.2],[-2,-30,.6],[18,-28,.2]].forEach(([x,z,r],i)=>{const t=PK.tent({color:i%3?'#7a7650':'#8a7e5a'});t.position.set(x,_gY(x,z),z);t.rotation.y=r;scene.add(t)});
const fpole=mesh(new THREE.CylinderGeometry(.06,.07,7,8),M(null,'#5a4a3a'));fpole.position.set(CP.x+6,3.5,CP.z-4);scene.add(fpole);
const plFlag=PK.flag('pl',2,1.25);plFlag.position.set(CP.x+6.05,6.3,CP.z-4);scene.add(plFlag);
const plFlag2=PK.flag('pl',1.6,1);plFlag2.position.set(CA.x-6,4.5,CA.z-3);scene.add(plFlag2);{const p2=fpole.clone();p2.position.set(CA.x-6.05,2.6,CA.z-3);p2.scale.y=.75;scene.add(p2)}
scatter(PK.palm(7),[[-60,0,-30,0,1],[-56,0,-36,1,.85],[26,0,-40,2,.9],[-70,0,10,3,1]]);
const truck=PK.truck30s({body:'#6a6a4a'});truck.position.set(CP.x-8,0,CP.z+4);truck.rotation.y=.8;scene.add(truck);
const crates=new THREE.Group();[[0,0,0],[.8,0,.1],[.4,.34,0],[-.9,0,-.3],[1.7,0,-.1],[1.2,.34,0]].forEach(([x,y,z],i)=>{const c=PK.ammoCrate();c.position.set(x,y,z);c.rotation.y=(i%2)*.1;crates.add(c)});crates.position.set(CA.x+1.6,0,CA.z+.6);scene.add(crates);
/* set dressing (Forma kit) around the supply dump: jerrycans, fuel drums, a sandbag wall, sacks */
[[3.4,.2,'jerigen',.3],[3.75,.35,'jerigen',-.2],[4.1,.15,'jerigen',.6],[-2.2,-1.1,'drum-olive',0],[-2.75,-.8,'drum-olive',.7],[-1.9,1.6,'karung',.4],[-1.4,1.9,'karung',-.3]].forEach(([x,z,k,r],i)=>barang(k,{pos:[CA.x+1.6+x,0,CA.z+.6+z],ry:r,seed:150+i}));
for(let i=0;i<6;i++)barang('karung-pasir',{pos:[CA.x-1.2+i*.62,i>2?.14:0,CA.z-2.9+(i>2?.02:0)].map((v,j)=>j===0&&i>2?CA.x-1.2+(i-3)*.62+.31:v),ry:(i%2)*.06,seed:160+i});
const crates2=crates.clone();crates2.position.set(CA.x-3.2,0,CA.z-2.2);crates2.rotation.y=.6;scene.add(crates2);
// ---- Monte Cassino: ruined abbey on the hill + guns ----
const abbey=PK.abbeyRuins({ruined:true,seed:9});abbey.scale.setScalar(.75);abbey.position.set(HILL[0],_gY(HILL[0],HILL[1])-.5,HILL[1]);abbey.rotation.y=.25;scene.add(abbey);
const guns=[[CA.x-7,CA.z-5,.4],[CA.x+8,CA.z-7,-.3]].map(([x,z,r])=>{const g=PK.gun25pdr();g.position.set(x,_gY(x,z),z);g.rotation.y=Math.PI/2+r;scene.add(g);return g});
const holeM=new THREE.MeshBasicMaterial({color:'#3a3026',transparent:true,opacity:.55,depthWrite:false});[[CA.x+5,CA.z-14,2.4],[CA.x-12,CA.z-18,3],[CA.x+14,CA.z+4,2]].forEach(([x,z,r])=>{const h=mesh(new THREE.CircleGeometry(r,20).rotateX(-Math.PI/2),holeM,false,false);h.position.set(x,_gY(x,z)+.06,z);scene.add(h)});
const PUFF=[...Array(70)].map(()=>{const m=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({color:'#b8a888',transparent:true,opacity:.6,depthWrite:false,roughness:1}));m.layers.set(L_FX);m.visible=false;scene.add(m);return m});
let _pN=0;function puff(p,s,op,col){if(_pN>=PUFF.length)return;const m=PUFF[_pN++];m.visible=true;m.position.copy(p);m.scale.setScalar(s);m.material.opacity=op;m.material.color.set(col||'#b8a888')}
const FL=[0,1,2].map(()=>{const f=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),new THREE.MeshBasicMaterial({color:'#ffcf6a',transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));f.layers.set(L_FX);scene.add(f);return f});
const gunL=new THREE.PointLight('#ffb050',0,30,1.5);scene.add(gunL);
const heldCrate=PK.ammoCrate();scene.add(heldCrate);
// ---- the troop ship (separate sea level, y=-200) ----
const SY=-200,SE=V(0,SY,0);
const oceanG=new THREE.PlaneGeometry(420,420,70,70).rotateX(-Math.PI/2);const oB=oceanG.attributes.position.array.slice();
const ocean=mesh(oceanG,new THREE.MeshStandardMaterial({color:'#2f6f9e',roughness:.62,metalness:.06}),false,true);ocean.position.y=SY;scene.add(ocean);
function waves(t){const p=oceanG.attributes.position;for(let i=0;i<p.count;i++){const x=oB[i*3],z=oB[i*3+2];p.setY(i,Math.sin(x*.08+t*1.1)*.35+Math.sin(z*.11+t*.8)*.3+Math.sin((x+z)*.21+t*1.7)*.12)}p.needsUpdate=true;oceanG.computeVertexNormals()}
const ship=PK.cargoShip({kind:'troop',hull:'#5a6470',l:44});ship.position.set(SE.x,SY,SE.z);scene.add(ship);
const ship2=PK.cargoShip({kind:'troop',hull:'#4a525c',l:38});ship2.position.set(SE.x-70,SY,SE.z-90);ship2.rotation.y=.2;scene.add(ship2);
const DK=V(SE.x+6,SY+3.05,SE.z); // deck spot
const wake=mesh(new THREE.PlaneGeometry(60,7).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#e8f4f8',transparent:true,opacity:.35,depthWrite:false}),false,false);wake.position.set(SE.x-50,SY+.4,SE.z);scene.add(wake);
const signCard=cardMesh(520,360,1.0,(g)=>{cardPaper(g,520,360);g.lineWidth=10;g.strokeStyle='#1b1519';g.strokeRect(14,14,492,332);g.fillStyle='#d23a2a';g.font='900 62px Poppins, Arial';g.textAlign='center';g.fillText('DILARANG',260,120);g.fillStyle='#1b1519';g.font='800 44px Poppins, Arial';g.fillText('BAWA HEWAN',260,190);
  g.save();g.translate(260,280);g.lineWidth=9;g.strokeStyle='#d23a2a';g.beginPath();g.arc(0,0,55,0,7);g.moveTo(-39,-39);g.lineTo(39,39);g.stroke();g.fillStyle='#5e3720';g.beginPath();g.arc(0,6,22,0,7);g.arc(-16,-14,9,0,7);g.arc(16,-14,9,0,7);g.fill();g.restore()});redraw(signCard,{});scene.add(signCard);
// ---- Edinburgh zoo enclosure (x=-34,z=48) ----
const ZO=V(-34,0,48);{const gr=mesh(new THREE.CircleGeometry(13,40).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:rep(TX.grass,5,5),color:'#7fa05a',roughness:.95}),false,true);gr.position.set(ZO.x,_gY(ZO.x,ZO.z)+.04,ZO.z);scene.add(gr);
  const rk=[];const r=rng(5);for(let i=0;i<26;i++){const a=-2.6+i*.11;const s=new THREE.IcosahedronGeometry(1.2+r()*1.6,0);s.scale(1,1.3+r(),1);s.translate(ZO.x+Math.cos(a)*9,1+r()*1.5,ZO.z+Math.sin(a)*9);rk.push(s)}scene.add(mesh(mergeGeos(rk),new THREE.MeshStandardMaterial({map:rep(TX.stone,3,3),color:'#9a948a',roughness:.95,flatShading:true})));
  const rail=[];for(let i=0;i<24;i++){rail.push(new THREE.CylinderGeometry(.04,.04,1.2,6).translate(ZO.x-6+i*.5,.6,ZO.z+5))}rail.push(new THREE.BoxGeometry(12,.06,.06).translate(ZO.x,1.2,ZO.z+5),new THREE.BoxGeometry(12,.06,.06).translate(ZO.x,.6,ZO.z+5));scene.add(mesh(mergeGeos(rail),new THREE.MeshStandardMaterial({color:'#2a2b2e',roughness:.5,metalness:.3})));
  const pool=mesh(new THREE.CircleGeometry(2.4,28).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#4a8ab0',roughness:.1}),false,false);pool.position.set(ZO.x+3.4,_gY(ZO.x,ZO.z)+.08,ZO.z-1);scene.add(pool)}
scatter(PK.jungleTree(8,{leaf:'#4e7a3a'}),[[ZO.x-11,0,ZO.z-6,0,.9],[ZO.x+11,0,ZO.z-7,1,1],[ZO.x-14,0,ZO.z+2,2,.8],[ZO.x+15,0,ZO.z+1,3,.85]]);
const zooSign=cardMesh(520,220,.7,(g)=>{g.fillStyle='#2e4a2a';g.fillRect(0,0,520,220);g.lineWidth=8;g.strokeStyle='#e8dcb0';g.strokeRect(10,10,500,200);g.fillStyle='#f4ecd0';g.textAlign='center';g.font='900 54px Georgia, serif';g.fillText('WOJTEK',260,95);g.font='italic 30px Georgia, serif';g.fillText('Edinburgh Zoo',260,155)});redraw(zooSign,{});scene.add(zooSign);
// ---- characters + cards ----
const bearDraw=(g,s)=>YTChars.drawBear(g,s);
// Wojtek in 3D (PK.bear, 1:1 Syrian brown bear rig); the ID card, emblem and office card keep the 2D drawing
const _sh=PK.shell25();_sh.scale.setScalar(1.5);const bear=PK.bearSoft({ammoCrate:PK.ammoCrate(),shell:_sh});scene.add(bear);
const cub=PK.bearSoft({cub:1});scene.add(cub);
// upright, human-like actions (carrying, waving, drinking) stay on the 2D kit card: a real bear rig reads wrong standing like a person
const bearC=cardMesh(560,840,1.9,bearDraw);scene.add(bearC);const cubC=cardMesh(560,840,1.5,bearDraw);scene.add(cubC);
// Polyfork low-poly brown bear (CC BY 4.0, credit in meta.json) for the natural four-legged shots, recoloured to a sandy Syrian brown bear
const PF_PAL=[['#503A2B','#9e7449'],['#342820','#86603c'],['#191816','#4e3824'],['#B99A70','#c9a476'],['#2B211B','#6e5034']];
const pfBear=glbActor('bear',{palette:PF_PAL,scale:.78});scene.add(pfBear);const pfCub=glbActor('bear',{palette:PF_PAL,scale:.3});scene.add(pfCub);
// bone poses on top of the Idle clip (bear model faces +z; Hips pitch −1.2 = standing on the hind legs)
const PF_UP={Hips:[-1.2,0,0],LeftHindUpLeg:[1.2,0,0],RightHindUpLeg:[1.2,0,0],Neck:[.5,0,0],Head:[.45,0,0]};
const PF_SIT={Hips:[-.75,0,0],LeftHindUpLeg:[-.6,0,-.2],RightHindUpLeg:[-.6,0,.2],LeftHindLeg:[.9,0,0],RightHindLeg:[.9,0,0],Neck:[.25,0,0],Head:[.3,0,0],LeftFrontUpLeg:[.6,0,0],RightFrontUpLeg:[.6,0,0]};
const addRot=(...ds)=>{const o={};ds.forEach(d=>Object.entries(d).forEach(([k,v])=>{o[k]=(o[k]||[0,0,0]).map((x,i)=>x+v[i])}));return o};
const crate3=PK.ammoCrate();scene.add(crate3);const shell3=PK.shell25();shell3.scale.setScalar(1.5);scene.add(shell3);
const bottle3=new THREE.Group();bottle3.add(mesh(new THREE.CylinderGeometry(.035,.035,.16,12).translate(0,.08,0),new THREE.MeshStandardMaterial({color:'#eef4f6',roughness:.15,transparent:true,opacity:.85})));bottle3.add(mesh(new THREE.CylinderGeometry(.026,.026,.05,12).translate(0,.18,0),new THREE.MeshStandardMaterial({color:'#e8d8a0',roughness:.6})));scene.add(bottle3);
const pfCap=new THREE.Group();pfCap.add(mesh(new THREE.SphereGeometry(1,20,10,0,Math.PI*2,0,Math.PI/2).scale(.17,.08,.16),new THREE.MeshStandardMaterial({color:'#6d7448',roughness:.75})));pfCap.add(mesh(new THREE.SphereGeometry(.02,8,6),new THREE.MeshStandardMaterial({color:'#d8b440',roughness:.4})).translateZ(.13).translateY(.05));scene.add(pfCap);
function pfAct(A,pos,yaw,st,sc=1){const t=st.t||0;A.visible=true;A.position.copy(pos);A.rotation.y=yaw+Math.PI/2;A.scale.setScalar(sc);const P=st.pose||'stand',ph=(st.run||0)*Math.PI*2;
  if(P==='walk'){A.userData.play('Walk',t);A.userData.pose({});}
  else{A.userData.play('Idle',t);let R=P==='sit'?PF_SIT:PF_UP;
    if(P==='stand'&&st.step)R=addRot(R,{LeftHindUpLeg:[Math.sin(ph)*.25,0,0],RightHindUpLeg:[-Math.sin(ph)*.25,0,0]});
    if(st.carry==='shell')R=addRot(R,{LeftFrontUpLeg:[-.25,0,.25],RightFrontUpLeg:[-.1,0,-.35]});
    if(st.carry==='bottle')R=addRot(R,{LeftFrontUpLeg:[-1.1,0,.2],RightFrontUpLeg:[-1.1,0,-.2],Head:[-.35,0,0]});
    if(st.wave)R=addRot(R,{RightFrontUpLeg:[-1.6+Math.sin(t*9)*.15,0,.3],RightFrontLeg:[.4,0,0]});
    const ex=st.expr||'happy';R=addRot(R,{Jaw:[ex==='shock'?.45:ex==='happy'?.18:st.talk?(.5+.5*Math.sin(t*20))*.3:0,0,0]});
    A.userData.pose(R,P==='sit'?-.44:0)}
  shadowAt(pos.x,pos.z,1.2*sc);return A}
crate3.userData.noclip=1;shell3.userData.noclip=1;bottle3.userData.noclip=1; /* dibawa beruang: sengaja menempel */
function pfProps(A,st,cap){crate3.visible=shell3.visible=bottle3.visible=false;pfCap.visible=false;if(!A.userData.ready)return;const l=A.userData.world('LeftFrontFoot'),r=A.userData.world('RightFrontFoot'),mid=l.clone().add(r).multiplyScalar(.5),fw=V(Math.cos(A.rotation.y-Math.PI/2),0,-Math.sin(A.rotation.y-Math.PI/2));
  if(st.carry==='crate'){crate3.visible=true;crate3.position.copy(mid).add(fw.clone().multiplyScalar(.05)).add(V(0,-.2,0));crate3.rotation.y=A.rotation.y}
  if(st.carry==='shell'){shell3.visible=true;shell3.position.copy(mid).add(V(0,-.35,0));shell3.rotation.set(0,A.rotation.y,-.15)}
  if(st.carry==='bottle'){bottle3.visible=true;bottle3.position.copy(mid.clone().lerp(A.userData.world('Jaw'),.75));bottle3.rotation.set(0,A.rotation.y,0);bottle3.rotateZ(1.0)}
  if(cap){pfCap.visible=true;const h=A.userData.bones.Head;h.add(pfCap);pfCap.position.set(0,.2,.02);pfCap.rotation.set(0,0,0);pfCap.scale.setScalar(1/(.78*A.scale.x))}}


const faceCam=(o,off=.55)=>Math.atan2(camera.position.x-o.position.x,camera.position.z-o.position.z)-Math.PI/2+off;
const sol=['gi','gi','gi','officer','gi'].map((l,i)=>{const c=charCard(l,[1.85,1.8,1.9,1.95,1.82][i]);scene.add(c);return c});
const boy=charCard('farmer',1.25);scene.add(boy);
const vis=[charCard('tourist',1.8),charCard('lady',1.75)];vis.forEach(c=>scene.add(c));
const docCard=cardMesh(620,700,2.2,(g,s)=>{g.fillStyle='#e8dcb8';g.fillRect(0,0,620,700);g.lineWidth=10;g.strokeStyle='#1b1519';g.strokeRect(8,8,604,684);
  g.fillStyle='#7a2a22';g.fillRect(8,8,604,80);g.fillStyle='#f4ecd0';g.font='900 40px Poppins, Arial';g.textAlign='center';g.fillText('KARTU PRAJURIT',310,62);
  g.save();g.translate(150,210);g.fillStyle='#d8ccaa';g.fillRect(-100,-100,200,200);g.strokeRect(-100,-100,200,200);g.beginPath();g.rect(-100,-100,200,200);g.clip();g.translate(-150,-110);g.scale(.55,.55);YTChars.drawBear(g,{expr:'proud',cap:1,look:1});g.restore();
  g.textAlign='left';g.fillStyle='#1b1519';g.font='900 50px Poppins, Arial';g.fillText('WOJTEK',280,170);g.font='600 28px Poppins, Arial';g.fillText('2nd Polish Corps',280,215);
  const rows=[['Pangkat','Prajurit'],['Nomor','·····'],['Jatah','Makan ✔']];const n=s.n||0;g.font='700 34px Poppins, Arial';
  rows.forEach(([k,v],i)=>{const y=400+i*80;g.fillStyle='#6a5e48';g.fillText(k,60,y);if(i<n){g.fillStyle='#1b1519';g.fillText(v,300,y)}g.strokeStyle='#b8aa88';g.lineWidth=3;g.beginPath();g.moveTo(60,y+20);g.lineTo(560,y+20);g.stroke()});
  if(s.stamp){g.save();g.translate(450,600);g.rotate(-.25);g.strokeStyle='#c8102e';g.lineWidth=8;g.strokeRect(-130,-48,260,96);g.fillStyle='#c8102e';g.font='900 50px Poppins, Arial';g.textAlign='center';g.fillText('RESMI',0,18);g.restore()}});
docCard.visible=false;scene.add(docCard);
const embCard=cardMesh(640,640,1.9,(g,s)=>{cardPaper(g,640,640);g.save();g.translate(320,320);g.fillStyle='#e8e2d0';g.beginPath();g.arc(0,0,250,0,7);g.fill();g.lineWidth=14;g.strokeStyle='#1b1519';g.stroke();g.lineWidth=8;g.strokeStyle='#c8102e';g.beginPath();g.arc(0,0,228,0,7);g.stroke();
  g.beginPath();g.arc(0,0,200,0,7);g.clip();g.translate(-145,-212);g.scale(.5,.5);YTChars.drawBear(g,{pose:'walk',carry:'shell',expr:'proud',run:.2,cap:1});g.restore();
  g.fillStyle='#1b1519';g.font='900 34px Poppins, Arial';g.textAlign='center';g.fillText('22 KOMPI ARTILERI',320,620)});redraw(embCard,{});embCard.visible=false;scene.add(embCard);
const officeCard=cardMesh(620,640,2.1,(g,s)=>{cardPaper(g,620,640);g.lineWidth=9;g.strokeStyle='#1b1519';
  g.fillStyle='#8a6a46';g.fillRect(60,440,500,30);g.strokeRect(60,440,500,30);g.fillRect(90,470,24,120);g.fillRect(506,470,24,120);
  g.fillStyle='#2b2d33';g.fillRect(340,300,170,120);g.strokeRect(340,300,170,120);g.fillStyle='#7fc8ea';g.fillRect(354,314,142,92);g.fillStyle='#2b2d33';g.fillRect(410,420,30,20);
  if(s.bear){g.save();g.translate(220,470);g.scale(.48,.48);g.translate(-280,-812);YTChars.drawBear(g,{pose:'sit',expr:'happy',look:1});g.restore();g.fillStyle='#f2b134';g.beginPath();g.roundRect(120,380,70,60,10);g.fill();g.stroke();g.fillStyle='#1b1519';g.font='900 22px Poppins, Arial';g.textAlign='center';g.fillText('MADU',155,418);
    g.fillStyle='#d23a2a';g.font='900 56px Poppins, Arial';g.fillText('200 KG',310,130)}
  else{g.save();g.translate(220,470);g.fillStyle='#9aa0b0';g.beginPath();g.arc(0,-150,46,0,7);g.fill();g.stroke();g.fillRect(-55,-100,110,110);g.strokeRect(-55,-100,110,110);g.restore();g.fillStyle='#1b1519';g.font='900 44px Poppins, Arial';g.textAlign='center';g.fillText('RAJIN ⭐',310,130)}});
officeCard.visible=false;scene.add(officeCard);
makeMist([{c:V(0,0,-140),r:[260,50],n:22,s:[40,80],y:[1,8],op:.26},{c:V(0,0,-60),r:[380,300],n:20,s:[60,120],y:[70,110],op:.36,drift:3}],{seed:15});
// ---- next to Opa: enlistment papers on a crate (stamp), the company badge; the office desk whose hardest worker is a bear ----
const ES=new THREE.Group();ES.position.set(3.65,0,7.7);ES.rotation.y=-.35;scene.add(ES);ES.visible=false;
{const w=new THREE.MeshStandardMaterial({map:rep(TX.wood,1,1),color:'#6a5a3a',roughness:.85});ES.add(mesh(new THREE.BoxGeometry(.7,.6,.55).translate(0,.3,0),w));ES.add(mesh(new THREE.BoxGeometry(.6,.6,.5).translate(.02,.9,0),w));ES.add(mesh(new THREE.BoxGeometry(.5,.3,.42).translate(-.02,1.35,0),w))}
const enlist=new THREE.Mesh(new THREE.PlaneGeometry(.34,.38),docCard.material);enlist.position.set(0,1.72,0);enlist.rotation.x=-.3;ES.add(enlist);
const badge=new THREE.Group();{badge.add(mesh(new THREE.CylinderGeometry(.24,.24,.03,40).rotateX(Math.PI/2),new THREE.MeshStandardMaterial({color:'#c9a03a',metalness:.6,roughness:.3})));const f=new THREE.Mesh(new THREE.CircleGeometry(.21,40),embCard.material);f.position.z=.017;badge.add(f)}badge.position.set(0,1.78,0);ES.add(badge);
const OFD=PK.desk();OFD.position.set(3.55,0,7.75);OFD.rotation.y=-.25;scene.add(OFD);OFD.visible=false;
{const pp=new THREE.MeshStandardMaterial({color:'#f4efe2',roughness:.8});for(let i=0;i<6;i++){const p=mesh(new THREE.BoxGeometry(.22,.012,.3),pp);p.position.set(-.3+(i%2)*.04,.81+i*.013,.05);OFD.add(p)}
 const jar=new THREE.Group();jar.add(mesh(new THREE.CylinderGeometry(.06,.06,.12,16).translate(0,.06,0),new THREE.MeshStandardMaterial({color:'#e8a830',transparent:true,opacity:.85,roughness:.2})));jar.add(mesh(new THREE.CylinderGeometry(.065,.065,.025,16).translate(0,.13,0),new THREE.MeshStandardMaterial({color:'#c0402a'})));jar.position.set(.25,.8,.05);OFD.add(jar)}
const OBEAR=PK.bear();OBEAR.scale.setScalar(.85);scene.add(OBEAR);OBEAR.visible=false;
Object.assign(Y,{rsm:makeYear('RESMI: PRAJURIT'),kom:makeYear('22 KOMPI ARTILERI'),kg:makeYear('200 KG + MADU'),y42:makeYear('1942'),y44:makeYear('1944'),m44:makeYear('MEI 1944'),kg:makeYear('± 45 KG'),kop:makeYear('KOPRAL'),wj:makeYear('WOJTEK')});
//@@STORY
MUSIC_MODE='march';PRESET_B='desert';
const PROPER=new Set(['iran','polandia','soviet','wojtek','italia','mei','monte','cassino','edinburgh']);
const FIX={'edinbra':'Edinburgh','voytek.':'Wojtek.','voytek':'Wojtek','kasino.':'Cassino.','kasino':'Cassino','edinbra.':'Edinburgh.'};
const t_hookEnd=A('tahun',1);
const S=[[0,'h1'],[A('peti',1),'h1b'],[A('perang',1),'h1c'],[A('padahal'),'h2'],[A('beruang',1),'h3'],
  [A('tahun',1),'y42'],[A('iran'),'camp'],[A('baru'),'camp2'],[A('membeli'),'buy'],[A('seorang'),'buy2'],[A('namanya'),'name'],[A('dia',2),'drink'],[A('tidur'),'sleep'],[A('bergulat'),'play'],
  [A('masalahnya'),'ship'],[A('pasukan',1),'ship2'],[A('berlayar'),'ship3'],[A('dan',2),'ban'],[A('dilarang'),'ban2'],
  [A('solusinya'),'sol'],[A('didaftarkan'),'sol2'],[A('lengkap'),'doc'],[A('jatah'),'doc2'],
  [A('mei'),'y44b'],[A('pertempuran'),'battle'],[A('tengah'),'carry'],[A('wojtek',3),'carry2'],[A('seberat'),'kg'],[A('dan',4),'nodrop'],
  [A('untungnya'),'promo'],[A('gambar'),'emblem'],[A('lambang'),'emblem2'],
  [A('sialnya'),'sial'],[A('banyak'),'exile'],[A('pulang'),'exile2'],[A('wojtek',4),'zoo'],[A('kebun'),'zoo2'],
  [A('bayangkan'),'game1'],[A('paling',1),'game1b'],[A('ternyata'),'game2'],[A('kilo',2),'game3'],[A('karena'),'final1'],[A('tidak'),'final2'],[END+5,'end']];
// [UJI 915] sub-shot → set asal (UPDATE memakai id set asal untuk tokoh/benda)
const BASE={h1b:'h1',h1c:'h1',camp2:'camp',buy2:'buy',drink:'name',sleep:'play',ship2:'ship',ship3:'ship',ban2:'ban',sol2:'sol',doc2:'doc',battle:'y44b',carry2:'carry',emblem2:'emblem',exile2:'exile',zoo2:'zoo',game1b:'game1',game3:'game2'};
const HOST_SHOTS=['h3','sol','sial','game1','game2','final1','final2'];
const GLIDE={camp2:.8,drink:.8,ship2:.9,sol2:.8,doc2:.8,carry2:.8,emblem2:.8,zoo2:.8,game1b:.8};
CAP_HIDE.push([A('tahun',1),A('1942',1,true)],[A('tahun',2),A('1944',1,true)],[A('mei'),A('1944',2,true)],[A('empat'),A('kilo',1,true)],[A('kopral'),A('kopral',1,true)],[A('namanya'),A('wojtek',1,true)]);
const DIPS=[[A('tahun',1),'#0b0d14',.22],[A('mei'),'#0b0d14',.2]];
const IRIS=[[A('bayangkan'),.5],[A('karena'),.5]];
const FLASHES=[];
const IMPACTS=[[.05,.08],[.9,.06],[2.2,.07],[A('beruang',1),.06],[A('kapal'),.04],[A('tentara',3),.05],[A('cassino'),.06],[A('dentuman'),.08],[A('jatuh'),.05],[A('kopral'),.06],[A('edinburgh'),.03]];
const BOOMS=[.05,.9,2.2,3.3,A('beruang',1)-.1,A('cassino')-.2,A('dentuman'),A('artileri',2)+.3,A('wojtek',3)+.4,A('peti',2),A('empat')+.2,A('kilo',1)+.3,A('konon')];
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'desert',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};const Z=V(0,0,0);
  const XCAM=()=>{r.pos=P3([3.25,1.8,12.6],[3.22,1.8,12.1],sp);r.look=V(3.1,1.6,8.2);r.fov=44;r.dof=.3;r.focus=V(3.3,1.5,8.2)};
  const HOSTCAM=(card)=>{O(Z,[card?3.9:3.2,1.8,14.4],[card?3.8:3.15,1.8,14.0],[card?3.5:2.85,card?2.2:2.0,8.4]);r.dof=.35;r.focus=V(2.7,1.6,9)};
  const shake=a=>{let m=0;for(const b of BOOMS){const e=t-b;if(e>=0&&e<.5)m=Math.max(m,(1-e/.5)*a)}r.pos.x+=Math.sin(t*61)*m;r.pos.y+=Math.sin(t*47)*m*.6;r.roll+=Math.sin(t*37)*m*8};
  switch(s.id){
    case 'h1': {const c=carryPos(t);r.pos=c.clone().add(V(3.4-lt*.35,.9+lt*.05,4.6-lt*.2));r.look=c.clone().add(V(-1.2,1.5,-4));r.fov=46;r.creep=.002;shake(.1);break}
    case 'h2': {const c=carryPos(t);r.pos=P3([c.x+.7,1.5,c.z+2.2],[c.x+.55,1.5,c.z+1.7],sp);r.look=c.clone().add(V(0,1.35,0));r.fov=38;r.creep=0;shake(.05);break}
    case 'y42': O(CP,[14,6,22],[11,5,18],[0,3,-6]);r.fov=48;r.creep=0;break;
    case 'camp': O(CP,[4,1.7,8],[3.4,1.7,7],[-.6,1.4,0]);r.fov=44;break;
    case 'buy': O(CP,[.6,.95,3.5],[.55,.95,3.1],[.2,.75,.4]);r.fov=40;r.creep=.003;break;
    case 'name': O(CP,[.35,1.1,4.2],[.3,1.1,3.8],[.3,.95,0]);r.fov=40;r.creep=.003;break;
    case 'play': O(CP,[.55,.95,3.3],[.5,.95,2.9],[.3,.65,.2]);r.fov=42;break;
    case 'ship': O(SE,[26,9,30],[20,7,24],[0,4,0]);r.preset=.9;r.pb='sea';r.fov=46;r.creep=0;break;
    case 'ban': {r.pos=P3([DK.x+3.2,DK.y+1.7,DK.z+3.6],[DK.x+2.8,DK.y+1.7,DK.z+3.2],sp);r.look=V(DK.x-.3,DK.y+1.3,DK.z);r.pb='sea';r.fov=42;break}
    case 'doc': O(Z,[3.85,2.0,9.4],[3.82,1.98,9.2],[3.7,1.7,7.75]);r.creep=.0012;r.fov=40;r.noBokeh=1;break;
    case 'y44b': O(CA,[26,19,30],[22,19,26],[0,28,-58]);r.fov=38;r.creep=0;r.pb='storm';r.preset=.8;break;
    case 'carry': {const c=bearPos(t);r.pos=P3([c.x+2.2,1.4,c.z+3.6],[c.x+2,1.45,c.z+3.2],sp);r.look=c.clone().add(V(-.4,1.2,0));r.fov=42;r.pb='storm';r.preset=.8;shake(.06);break}
    case 'kg': {const c=bearPos(t);r.pos=P3([c.x+1.3,1.6,c.z+3.4],[c.x+1.1,1.65,c.z+3.0],sp);r.look=c.clone().add(V(0,1.3,0));r.fov=38;r.pb='storm';r.preset=.8;shake(.05);break}
    case 'nodrop': O(CA,[-.2,1.6,5.4],[.2,1.65,4.8],[1.4,1.0,0]);r.fov=44;r.pb='golden';shake(.04);break;
    case 'promo': O(CA,[.6,1.6,5.4],[.5,1.6,4.8],[.2,1.5,0]);r.fov=42;r.pb='golden';r.creep=.003;break;
    case 'emblem': O(Z,[3.85,1.95,9.5],[3.82,1.92,9.25],[3.7,1.75,7.75]);r.creep=.0012;r.fov=40;break;
    case 'exile': O(CP,[5,1.8,9],[4.2,1.8,8],[-.6,1.6,-1]);r.pb='dusk';r.preset=.7;r.fov=44;break;
    case 'zoo': O(ZO,[.6,2.2,9.4],[.5,2.1,8.8],[-.3,1.0,1.2]);r.pb='day';r.fov=42;break;
    case 'final2': O(Z,[3.3,1.85,12.2],[3.25,1.85,12.0],[2.95,1.95,9.0]);r.fov=36;r.creep=.004;break;
    case 'h1b': {const c=carryPos(t);r.pos=P3([c.x+1.25,.45,c.z+1.7],[c.x+1.0,.5,c.z+1.35],sp);r.look=c.clone().add(V(0,1.0,0));r.fov=34;r.roll=-4;r.creep=.004;shake(.08);break}
    case 'h1c': {const c=carryPos(t);r.pos=P3([c.x+8,3,c.z+9],[c.x+7,2.6,c.z+8],sp);r.look=c.clone().add(V(-6,3,-10));r.fov=50;r.creep=0;shake(.12);break}
    case 'camp2': O(CP,[-1.6,1.55,4.3],[-1.3,1.55,3.9],[.2,1.5,-.6]);r.fov=38;r.creep=.003;break;
    case 'buy2': O(CP,[-2.3,1.0,3.0],[-2.0,1.0,2.7],[-.3,1.05,.2]);r.fov=38;r.roll=3;r.creep=.004;break;
    case 'drink': O(CP,[.95,.45,1.65],[.8,.45,1.4],[.2,.55,0]);r.fov=34;r.dof=.3;r.focus=V(CP.x+.2,.5,CP.z);break;
    case 'sleep': O(CP,[-1.1,.75,2.5],[-.95,.72,2.2],[.3,.4,.3]);r.fov=38;r.roll=-3;r.creep=.004;break;
    case 'ship2': O(SE,[10,1.5,14],[8,1.8,12],[0,6,0]);r.pb='sea';r.preset=.9;r.fov=46;r.roll=4;break;
    case 'ship3': O(SE,[-14,5,18],[-8,5,18],[2,3,0]);r.pb='sea';r.preset=.9;r.fov=44;r.creep=0;break;
    case 'ban2': {r.pos=P3([DK.x-.7,DK.y+1.5,DK.z+1.5],[DK.x-.55,DK.y+1.5,DK.z+1.2],sp);r.look=V(DK.x+.1,DK.y+1.4,DK.z-1.4);r.pb='sea';r.fov=36;r.creep=.004;break}
    case 'sol2': {r.pos=P3([3.38,2.1,8.7],[3.42,2.05,8.48],sp);r.look=V(3.65,1.7,7.7);r.fov=34;r.noBokeh=1;break}
    case 'doc2': {r.pos=P3([3.35,2.3,8.6],[3.38,2.25,8.42],sp);r.look=V(3.65,1.72,7.7);r.fov=34;r.noBokeh=1;r.roll=-3;break}
    case 'battle': O(CA,[-10,3,14],[-8,3.2,12],[0,8,-50]);r.fov=46;r.pb='storm';r.preset=.8;r.creep=0;shake(.08);break;
    case 'carry2': {const c=bearPos(t);r.pos=P3([c.x-1.8,.6,c.z+2.6],[c.x-1.6,.65,c.z+2.3],sp);r.look=c.clone().add(V(0,1.3,0));r.fov=36;r.pb='storm';r.preset=.8;shake(.05);break}
    case 'emblem2': O(Z,[3.62,1.85,8.9],[3.64,1.83,8.7],[3.7,1.8,7.75]);r.fov=32;r.creep=.003;break;
    case 'exile2': O(CP,[.3,1.6,4.2],[.3,1.6,3.8],[.3,1.5,-.8]);r.pb='dusk';r.preset=.7;r.fov=36;r.creep=.003;break;
    case 'zoo2': O(ZO,[2.2,1.2,6.5],[2.0,1.2,6.0],[-.4,.8,1.4]);r.pb='day';r.fov=38;break;
    case 'game1b': {r.pos=P3([5.2,1.9,10.6],[5.0,1.85,10.3],sp);r.look=V(3.55,.75,7.75);r.fov=42;r.dof=0;break}
    case 'game3': {r.pos=P3([4.7,1.55,9.8],[4.5,1.5,9.45],sp);r.look=V(3.4,1.1,7.4);r.fov=40;r.dof=0;r.creep=.004;break}
    default: if(['sol','game1','game2'].includes(s.id))XCAM();else HOSTCAM(false);
  }
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}
function carryPos(t){return V(CA.x-2+t*.5,_gY(CA.x,CA.z),CA.z+1.5-t*.1)}
function bearPos(t){const a=A('tengah');return V(CA.x-3+(t-a)*.55,0,CA.z+2.2-(t-a)*.12)}

// Narasi → Layar (STANDAR 001): kata narasi tiap shot + benda yang wajib tampil besar & utuh saat kata itu diucapkan.
const _bp=subjBox;
const SUBJ={
  h1:{say:'prajurit',at:_bp(pfBear)}, h1b:{say:'peti',at:_bp(crate3)}, h1c:{say:'perang',at:_bp(pfBear,crate3)}, h2:{say:'padahal',at:_bp(pfBear)},
  y42:{say:'1942',at:_bp(Y.y42)}, camp:{say:'tentara',at:_bp(sol[0],sol[1],sol[2])}, camp2:{say:'baru',at:_bp(sol[1])},
  buy:{say:'membeli',at:_bp(pfCub)}, buy2:{say:'seorang',at:_bp(boy)}, name:{say:'namanya',at:_bp(pfCub)}, drink:{say:'dia',n:2,at:_bp(pfCub)},
  sleep:{say:'tidur',at:_bp(pfCub)}, play:{say:'bergulat',at:_bp(pfCub)},
  ship:{say:'masalahnya',at:_bp(ship)}, ship2:{say:'pasukan',at:_bp(ship)}, ship3:{say:'berlayar',at:_bp(ship)},
  ban:{say:'peliharaan',at:_bp(pfBear)}, ban2:{say:'dilarang',at:_bp(signCard)},
  sol2:{say:'didaftarkan',at:_bp(enlist)}, doc:{say:'lengkap',at:_bp(enlist)}, doc2:{say:'jatah',at:_bp(enlist)},
  y44b:{say:'1944',n:2,at:_bp(Y.m44)}, battle:{say:'pertempuran',at:_bp(abbey)},
  carry:{say:'tengah',at:_bp(pfBear)}, carry2:{say:'wojtek',n:3,at:_bp(pfBear)}, kg:{say:'seberat',at:_bp(shell3)}, nodrop:{say:'jatuh',at:_bp(crate3)},
  promo:{say:'kopral',at:_bp(pfBear)}, emblem:{say:'gambar',at:_bp(badge)}, emblem2:{say:'lambang',at:_bp(badge)},
  exile:{say:'banyak',at:_bp(sol[0],sol[1],sol[2])}, exile2:{say:'pulang',at:_bp(sol[1])},
  zoo:{say:'wojtek',n:4,at:_bp(pfBear)}, zoo2:{say:'kebun',at:_bp(pfBear)},
  game1b:{say:'paling',at:_bp(OFD)}, game3:{say:'kilo',n:2,at:_bp(OBEAR)},
};
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.thud(w,1);S.gun(w+.05);S.whoosh(w+.1)}],[.9,(S,w)=>S.thud(w,.8)],[2.2,(S,w)=>S.thud(w,1)],[3.3,(S,w)=>S.thud(w,.7)],[A('beruang',1)-.1,(S,w)=>{S.thud(w,.6);S.growl?S.growl(w+.2):S.squawk(w+.2)}],
  [t_hookEnd-.05,(S,w)=>S.whoosh(w)],[A('1942'),(S,w)=>S.timpani(w)],[A('membeli'),(S,w)=>S.pop(w)],[A('wojtek',1),(S,w)=>S.pop(w)],[A('susu'),(S,w)=>S.pop(w+.2)],[A('bergulat'),(S,w)=>{S.thud(w,.6);S.thud(w+.4,.5)}],
  [A('1944',1),(S,w)=>{S.timpani(w);S.horn?S.horn(w+.4):S.thud(w+.4,.6)}],[A('dilarang'),(S,w)=>S.clang(w,400,.3)],[A('didaftarkan'),(S,w)=>S.pop(w)],[A('prajurit',2),(S,w)=>S.click(w)],[A('nomor'),(S,w)=>S.click(w)],[A('makan'),(S,w)=>{S.click(w);S.thud(w+.4,.7)}],
  [A('1944',2),(S,w)=>{S.timpani(w);S.thud(w+.3,.8)}],[A('dentuman'),(S,w)=>S.thud(w,1)],[A('artileri',2)+.3,(S,w)=>S.thud(w,.8)],[A('wojtek',3)+.4,(S,w)=>S.thud(w,.7)],[A('kilo',1),(S,w)=>S.thud(w,1)],[A('jatuh'),(S,w)=>S.pop(w)],
  [A('kopral'),(S,w)=>{S.timpani(w);S.pop(w+.2)}],[A('lambang'),(S,w)=>S.clang(w,700,.3)],[A('sialnya'),(S,w)=>S.whoosh(w)],[A('edinburgh'),(S,w)=>S.beep(w,900,.2)],[A('bayangkan'),(S,w)=>S.pop(w)],[A('madu'),(S,w)=>S.pop(w)],[A('karena')-.15,(S,w)=>S.whoosh(w)],
  /*explainer-sfx*/...[[A('resmi'),(S,w)=>S.stamp(w)],[A('lambang'),(S,w)=>S.clang(w,900,.35)],[A('bayangkan')+.1,(S,w)=>{S.paper(w,.5);S.type(w+.4,6)}],[A('ternyata'),(S,w)=>S.growl(w+.2,.7)],[A('madu'),(S,w)=>S.pop(w,.6)]].filter(e=>e[0]>.3),
];
/* ambience beds per location (camera position → set) */
function ambBeds(t){let p;try{p=rig(t).pos}catch(e){return {wind:.4,birds:.2}}if(!p)return {wind:.4,birds:.2};if(p.y>80)return {wind:.5};const R=[[ZO,20,{birds:.4,crowd:.25}],[CA,30,{wind:.35,crowd:.2}],[CP,25,{wind:.3,birds:.25,crowd:.2}]];for(const [c,r,b] of R){const dx=p.x-c.x,dz=p.z-c.z;if(dx*dx+dz*dz<r*r)return b}return {wind:.4,birds:.2}}
function ambience(t){const a=ambience0(t)||{};return{...a,beds:{...ambBeds(t),...(a.beds||{})}}}
function ambience0(t){return{engine:0,strain:0}}
//@@UPDATE
  const bid=BASE[sid]||sid;
  const shS=shotAt(t),ltS=t-shS.t0;
  _pN=0;PUFF.forEach(m=>m.visible=false);FL.forEach(f=>f.visible=false);gunL.intensity=0;
  plFlag.userData.wave(t);plFlag2.userData.wave(t+1);
  // ocean only when at sea
  const atSea=['ship','ban'].includes(bid);ocean.visible=ship.visible=ship2.visible=wake.visible=atSea;if(atSea){waves(t);ship.position.y=SY+Math.sin(t*.9)*.25;ship.rotation.z=Math.sin(t*.7)*.015;wake.material.opacity=.3+Math.sin(t*3)*.05}
  // artillery at Cassino: booms = dust columns + muzzle flash
  const battle=['h1','h2','carry','kg','nodrop'].includes(bid)||bid==='y44b';
  if(battle){BOOMS.forEach((b,i)=>{const e=t-b;if(e<0||e>3)return;const r=rng(i*13+3);const far=V(CA.x-20+r()*40,0,CA.z-14-r()*26);far.y=_gY(far.x,far.z);
      for(let j=0;j<9;j++){const a=j*.7;puff(far.clone().add(V(Math.cos(a)*e*1.4,.6+e*1.6+j*.25,Math.sin(a)*e*1.4)),1.1+e*1.3,Math.max(0,.7-e*.22),j%3?'#9a8a6a':'#4a4440')}
      if(e<.25){const f=FL[i%3];f.visible=true;f.position.copy(far).add(V(0,1.5,0));f.scale.setScalar(2.5+e*14);f.material.opacity=1-e*4;gunL.position.copy(far).add(V(0,3,0));gunL.intensity=Math.max(gunL.intensity,(1-e*4)*220)}});
    guns.forEach((g,i)=>{const k=((t+i*1.3)%2.6);g.position.x+=0;if(k<.2){puff(g.position.clone().add(V(-2.2,1.2,0).applyAxisAngle(V(0,1,0),g.rotation.y-Math.PI/2)),.8+k*4,.6-k*2,'#d8ccb0')}})}
  for(let i=0;i<8&&battle;i++){const k=(t*.35+i/8)%1;puff(V(CA.x-24+i*6,_gY(CA.x,CA.z-20)+2+k*9,CA.z-20-i*2),2+k*3,.25*(1-k),'#8a8074')}
  // the carried crate (hook: crate only, no bear yet)
  heldCrate.visible=false;if(heldCrate.visible){const c=carryPos(t);heldCrate.position.copy(c).add(V(0,1.05+Math.abs(Math.sin(t*5))*.06,0));heldCrate.rotation.set(Math.sin(t*5)*.04,-.2,Math.sin(t*2.5)*.05)}
  // Wojtek
  bear.visible=false;cub.visible=false;bearC.visible=false;cubC.visible=false;pfBear.visible=false;pfCub.visible=false;crate3.visible=shell3.visible=bottle3.visible=false;
  const B=(pos,st,sc=1,yaw)=>{if(true){pfBear.position.copy(pos);pfAct(pfBear,pos,yaw??faceCam(pfBear,.45),{...st,t},sc);pfProps(pfBear,st,st.cap);return}if(false){bearC.visible=true;bearC.position.copy(pos).add(V(0,Math.abs(Math.sin(t*5))*.04,0));bearC.scale.setScalar(sc);billboardY(bearC);shadowAt(pos.x,pos.z);redraw(bearC,{blink:blinkAt(t+.5),...st,step:undefined,run:undefined});return}bear.visible=true;bear.position.copy(pos);bear.scale.setScalar(sc*.86);bear.rotation.y=yaw??faceCam(bear,.45);shadowAt(pos.x,pos.z,1.3);bear.userData.pose({blink:blinkAt(t+.5)>.5,t,...st})};
  if(bid==='h2'||bid==='h1')B(carryPos(t),{pose:'stand',carry:'crate',expr:'happy',step:1,run:(t*.8)%1});
  if(bid==='carry'||bid==='kg')B(bearPos(t),{pose:'stand',carry:bid==='kg'?'shell':'crate',expr:bid==='kg'?'proud':'happy',cap:1,step:1,run:(t*.8)%1});
  if(bid==='nodrop')B(V(CA.x+.6+ltS*.4,0,CA.z+1.2),{pose:'stand',carry:'crate',expr:'proud',cap:1,step:1,run:(t*.7)%1});
  if(bid==='promo')B(V(CA.x+.2,0,CA.z),{pose:'stand',expr:'proud',cap:1,wave:t>A('kopral')?1:0});
  if(bid==='ban')B(V(DK.x-.6,DK.y,DK.z+.6),{pose:'stand',expr:'shock',look:1},.85);
  if(bid==='zoo')B(V(ZO.x-.4,_gY(ZO.x,ZO.z),ZO.z+1.4),{pose:t>A('hidup')?'sit':'walk',run:(t*.55)%1,expr:t>A('edinburgh')?'sleepy':'happy'});
  const CUB=(pos,st)=>{if(true){pfCub.position.copy(pos);pfAct(pfCub,pos,faceCam(pfCub,.7),{...st,t,pose:st.pose==='walk'?'walk':'sit'});if(st.carry==='bottle')pfProps(pfCub,st);return}if(false){cubC.visible=true;cubC.position.copy(pos);billboardY(cubC);shadowAt(pos.x,pos.z);redraw(cubC,{cub:1,blink:blinkAt(t),...st});return}cub.visible=true;cub.position.copy(pos);cub.rotation.y=faceCam(cub,.7);shadowAt(pos.x,pos.z,.5);cub.userData.pose({blink:blinkAt(t)>.5,t,...st})};
  if(bid==='buy')CUB(V(CP.x+.3,0,CP.z+.6),{pose:'sit',expr:t>A('bocah')?'happy':'shock',look:-1});
  if(bid==='name')CUB(V(CP.x+.2,0,CP.z),{pose:'sit',carry:'bottle',expr:'happy'});
  if(bid==='play')CUB(V(CP.x+.35+Math.sin(t*4)*.15,0,CP.z+.3),{pose:t>A('bergulat')?'walk':'sit',run:(t*2)%1,expr:t>A('bergulat')?'happy':'sleepy',blink:t<A('bergulat')?1:blinkAt(t)});
  // characters
  [...sol,boy,...vis].forEach(c=>c.visible=false);
  const put=(c,x,z,st,y)=>{c.visible=true;c.position.set(x,y??0,z);billboardY(c);shadowAt(x,z);if(st)redraw(c,{...st,blink:st.blink??blinkAt(t+x)})};
  if(bid==='camp'){put(sol[0],CP.x-1.4,CP.z-.4,{expr:'deadpan',armL:[.2,.2]});put(sol[1],CP.x+.4,CP.z-1.2,{expr:'sad',armR:[.2,.2]});put(sol[2],CP.x+1.8,CP.z-.2,{expr:'deadpan'})}
  if(bid==='buy'){put(boy,CP.x-.45,CP.z+.3,{expr:'grin',armR:[1.4,.4],handR:'open',look:1});put(sol[0],CP.x+1.0,CP.z-.3,{expr:t>A('anak')?'grin':'smirk',armL:[1.5,.4],handL:'open',look:-1});put(sol[1],CP.x+1.6,CP.z-1.4,{expr:'grin'})}
  if(bid==='name'){put(sol[0],CP.x+.85,CP.z-.8,{expr:'grin',armL:[1.4,.3],handL:'open',look:-1})}
  if(bid==='play'){put(sol[2],CP.x-.45,CP.z-.2,{expr:t>A('bergulat')?'shock':'grin',armL:[t>A('bergulat')?2.2:.3,.6],armR:[t>A('bergulat')?2.2:.3,.6],look:1});put(sol[0],CP.x+1.0,CP.z-1.2,{expr:'grin',armR:[2.4,1.6],handR:'fist'})}
  if(bid==='ban'){put(sol[3],DK.x+1.0,DK.z+.2,{expr:'angry',armR:[1.6,.3],handR:'point',look:-1},DK.y);signCard.visible=true;signCard.position.set(DK.x+.1,DK.y+1.4,DK.z-1.4);billboardY(signCard)}else signCard.visible=false;
  if(bid==='nodrop'){put(sol[0],CA.x-2.4,CA.z-.6,{expr:'shock',armL:[2.2,.4],handL:'open',look:1});put(sol[4],CA.x-1.2,CA.z-1.6,{expr:'grin',armR:[2.4,1.6],handR:'fist',look:1})}
  if(bid==='promo'){put(sol[3],CA.x-1.4,CA.z-.4,{expr:'grin',armR:[1.6,.4],handR:'open',look:1});put(sol[2],CA.x+1.8,CA.z-.8,{expr:'grin',armL:[2.6,1.6],handL:'fist'})}
  if(bid==='exile'){put(sol[0],CP.x-1.2,CP.z,{expr:'sad'});put(sol[1],CP.x+.3,CP.z-.8,{expr:'sad'});put(sol[2],CP.x+1.6,CP.z-.2,{expr:'sad'});put(sol[4],CP.x+2.6,CP.z-1.4,{expr:'deadpan'})}
  if(bid==='zoo'){const gy=_gY(ZO.x,ZO.z);put(vis[0],ZO.x+1.5,ZO.z+6.0,{expr:'grin',armL:[1.5,.4],handL:'point',look:-1},gy);put(vis[1],ZO.x-.9,ZO.z+6.1,{expr:'grin'},gy);zooSign.visible=true;zooSign.position.set(ZO.x+3.6,gy+1.2,ZO.z+5.1);zooSign.rotation.y=-.2}else zooSign.visible=false;
  // cards
  const show=(card,on,pos,t0,base=1,st)=>{card.visible=on;if(!on)return;card.position.copy(pos);billboardY(card);popCard(card,t,t0,base);if(st)redraw(card,st)};
  const HC=V(3.7,1.9,7.4),CPc=V(3.3,1.0,7.6);
  const dn=t>A('makan')?3:t>A('nomor')?2:t>A('prajurit',2)?1:0;
  docCard.visible=embCard.visible=officeCard.visible=false;
  {const dc=bid==='sol'||bid==='doc',em=bid==='emblem';ES.visible=dc||em;if(ES.visible){ES.scale.setScalar(Math.max(.01,backOut(clamp((t-(bid==='sol'?A('wojtek',2):bid==='doc'?A('lengkap'):bid==='emblem'?A('gambar'):shS.t0))/.3))));enlist.visible=dc;badge.visible=em;if(dc)redraw(docCard,bid==='sol'?{n:0,stamp:t>A('resmi')?1:0}:{n:dn,stamp:1});if(em)badge.rotation.y=Math.sin(t*1.2)*.25}
   pop3D(Y.rsm,t,A('resmi'),ES.localToWorld(V(0,2.15,0)).toArray(),.11,-.35,false);/* stempel RESMI di kartu sudah cukup (layar bersih) */pop3D(Y.kom,t,A('lambang'),ES.localToWorld(V(0,2.15,0)).toArray(),.1,-.35,em)}
  {const on=['game1','game2'].includes(bid);OFD.visible=on;OBEAR.visible=on&&bid==='game2';if(on){OFD.scale.setScalar(Math.max(.01,backOut(clamp((t-A('bayangkan'))/.3))));if(OBEAR.visible){const k=smoother(seg(t,A('ternyata'),A('ternyata')+.5));OBEAR.position.copy(OFD.localToWorld(V(-.2,0,-.55)));OBEAR.position.y=-.4+k*.4;OBEAR.rotation.y=OFD.rotation.y;OBEAR.userData.pose({pose:'sit',expr:'happy'})}}
   pop3D(Y.kg,t,A('dua',1),OFD.localToWorld(V(0,2.25,0)).toArray(),.12,-.4,bid==='game2')}
  // Opa
  const showH=HOST_SHOTS.includes(bid);host.visible=showH;hostShadow.visible=showH;
  if(showH){let hp=[2.7,9.0],st={expr:'smirk'};
    if(bid==='h3')st={expr:'wink',armL:[1.5,.1],handL:'point',armR:[.25,.2],handR:'baton',look:-1};
    if(bid==='sol')st={expr:'grin',armL:[1.5,.1],handL:'point',armR:[.25,.2],handR:'baton',look:-1};
    if(bid==='sial')st={expr:'sad',armR:[.25,.2],handR:'baton'};
    if(bid==='game1')st={expr:'smirk',armL:[1.5,.1],handL:'point',armR:[.25,.2],handR:'baton',look:-1};
    if(bid==='game2')st={expr:'shock',armL:[2.4,.4],handL:'open',armR:[.25,.2],handR:'baton',look:-1};
    if(bid==='final1')st={expr:'smirk',armR:[1.4,.5],handR:'open',armL:[.25,.2],handL:'baton'};
    if(bid==='final2')st={expr:'wink',armR:[1.6,1.6],handR:'fist',armL:[.2,.2]};
    const cont=['game2','final2'].includes(bid)||!!BASE[sid];const pop=cont?1:backOut((t-shS.t0)/.3);
    host.scale.setScalar(Math.max(.05,pop));host.position.set(hp[0],0,hp[1]);hostShadow.position.set(hp[0]+.12,.08,hp[1]);hostShadow.scale.set(1.1*pop,.42*pop,1);
    const talk=speaking(t)?+(.25+.75*Math.abs(Math.sin(t*15.7))).toFixed(1):0;
    redraw(host,{...st,talk,blink:blinkAt(t+1.7),bob:Math.round(Math.sin(t*3)*3),wind:+(Math.sin(t*1.7)*.8).toFixed(2)});billboardY(host)}
  // 3D text
  pop3D(Y.y42,t,A('1942'),[CP.x,8,CP.z-8],2.2,0,bid==='y42');
  pop3D(Y.wj,t,A('wojtek',1),[CP.x+.2,1.75,CP.z],.5,0,bid==='name');
  pop3D(Y.y44,t,A('1944',1),[SE.x,SY+16,SE.z],2.6,0,bid==='ship');
  pop3D(Y.m44,t,A('1944',2),[CA.x+17,28,CA.z+1],1.5,0,bid==='y44b');
  pop3D(Y.kg,t,A('empat'),[bearPos(t).x-.2,2.55,bearPos(t).z],.42,0,bid==='kg');
  pop3D(Y.kop,t,A('kopral'),[CA.x+.2,2.7,CA.z],.6,0,bid==='promo');
