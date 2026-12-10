// 030 — Operation Paperclip: the Moon rocket and the V-2's past. Tone: SERIOUS — Opa does not joke; no regime symbols; forced labour shown with dignity (no violence).
// palet: biru malam · putih roket · beton abu · lampu kuning redup · navy-merah Opa
//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
CINE={light:{sun:1.5,hemi:.5,fill:.85,el:[8,22],exp:1.05},bloom:{amt:.5,th:1},grade:{split:.55,warm:.45,grain:.06,ca:.003,con:.32},softFx:true,fog:{k:1.5,cool:.4},flash:'#ffe2b0',noHookFlash:true};
DIRECT={antic:true,eye:1};
ENVOPT={particles:'dust',birds:3,wind:1,indoor:[[-300,0,9],[-160,0,12]],clouds:false};
TOWN.forEach(o=>o.visible=false);
makeGround({kind:'grass',size:960,seg:320,amp:1,hill:12,pads:[[0,-10,80],[0,-300,120],[160,0,34],[160,-140,30],[-160,120,30],[-160,-160,40],[-300,0,16],[420,0,90]],tufts:1200,rocks:30,seed:30});
const fitText=(g,txt,max,size,font='900')=>{g.font=`${font} ${size}px Poppins, Arial`;const w=g.measureText(txt).width;if(w>max)g.font=`${font} ${Math.floor(size*max/w)}px Poppins, Arial`};
const paperTex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.fillStyle='#efe8d4';g.fillRect(0,0,w,h);draw(g);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t};
const conc=new THREE.MeshStandardMaterial({map:rep(TX.plaster,6,6),color:'#a8a49a',roughness:.95});
// ================= ROCKET GARDEN (Opa, origin): V-2 upright + Saturn V lying on stands =================
const v2G=PK.v2();v2G.position.set(-1.8,.6,1.8);scene.add(v2G);{const st=mesh(new THREE.CylinderGeometry(1.6,1.8,.6,24).translate(0,.3,0),conc);st.position.set(-1.8,0,1.8);scene.add(st)}
const satL=PK.saturnV();satL.rotation.z=-Math.PI/2;satL.position.set(-60,6.4,-70);satL.rotation.y=.25;scene.add(satL);
[-40,-14,14,40].forEach(x=>{const b=mesh(new THREE.BoxGeometry(2,1.4,12).translate(0,.7,0),conc);b.position.set(-60+(x+52)*Math.cos(.25),0,-70-(x+52)*Math.sin(.25));b.rotation.y=.25;scene.add(b)});
[[-12,-8],[10,-12],[-20,6],[18,4],[24,-20],[-26,-18]].forEach(([x,z],i)=>{const p=PK.palm(8+i%3);p.position.set(x,0,z);scene.add(p)});
const DT=V(3.65,0,7.9),HTOP=.795;const dsk=PK.desk();dsk.position.copy(DT);scene.add(dsk);
const bal=PK.balance();bal.scale.setScalar(.28);bal.position.set(DT.x+.32,HTOP,DT.z-.05);scene.add(bal);
const candleM=new THREE.MeshStandardMaterial({color:'#efe7d6',roughness:.6}),flameM=new THREE.MeshBasicMaterial({color:'#ffcf6a',toneMapped:false});
[[0,10],[1,5]].forEach(([k,n])=>{for(let i=0;i<n;i++){const a=i*2.4,r=.16+(i%3)*.12;const c=new THREE.Group();c.add(mesh(new THREE.CylinderGeometry(.045,.045,.3,8).translate(0,.15,0),candleM));const f=mesh(new THREE.SphereGeometry(.03,6,5).scale(1,1.8,1).translate(0,.35,0),flameM,false,false);f.layers.set(L_FX);c.add(f);c.position.set(Math.cos(a)*r,-1.18,Math.sin(a)*r);bal.userData.pans[k].add(c)}});
const satM=PK.saturnV();satM.scale.setScalar(.0055);satM.position.set(DT.x+.45,HTOP,DT.z-.1);scene.add(satM);
// fake shadow decal shaped like a V-2 (the past that flies along)
const v2SilTex=(()=>{const c=document.createElement('canvas');c.width=256;c.height=1024;const g=c.getContext('2d');const sx=256/4,sy=1024/14.6,X=x=>128+x*sx,Yy=y=>1024-(y+.3)*sy;
  const pr=[[0,.6],[1.2,.76],[4.2,.825],[8.2,.825],[10.9,.66],[12.1,.46],[13.7,.09],[14,0]];g.fillStyle='#000';g.beginPath();g.moveTo(X(0),Yy(0));pr.forEach(([y,r])=>g.lineTo(X(r),Yy(y)));pr.slice().reverse().forEach(([y,r])=>g.lineTo(X(-r),Yy(y)));g.closePath();g.fill();
  [1,-1].forEach(k=>{g.beginPath();g.moveTo(X(k*.6),Yy(3.3));[[.6,.15],[1.78,-.18],[1.78,.5],[1.15,2.1]].forEach(([x,y])=>g.lineTo(X(k*x),Yy(y)));g.closePath();g.fill()});
  const t=new THREE.CanvasTexture(c);return t})();
function v2ShadowMesh(len){const g=new THREE.PlaneGeometry(len*4/14.6,len).translate(0,len/2-len*.3/14.6,0);g.rotateX(-Math.PI/2);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:v2SilTex,color:'#241e1c',alphaTest:.5}));m.renderOrder=3;return m}
const sheet=mesh(new THREE.PlaneGeometry(.95,.62).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#efe8d4',roughness:.9}),false,true);sheet.position.set(DT.x+.4,HTOP+.002,DT.z-.08);sheet.visible=false;scene.add(sheet);
const shT=v2ShadowMesh(.5);shT.position.set(DT.x+.45,HTOP+.006,DT.z-.1);shT.rotation.y=1.05;scene.add(shT);
// ================= LAUNCH PAD (LP) =================
const LP=V(0,0,-300);
{const pad=mesh(new THREE.CylinderGeometry(40,42,1.2,40).translate(0,.6,0),conc);pad.position.copy(LP);scene.add(pad);
 const ml=mesh(new THREE.BoxGeometry(48,7,40).translate(0,4.7,0),new THREE.MeshStandardMaterial({color:'#5a5a56',roughness:.8}));ml.position.copy(LP);scene.add(ml)}
const SAT=PK.saturnV();SAT.position.set(LP.x,8.2+1.4,LP.z);scene.add(SAT);const SAT_Y=SAT.position.y;
const TWR=new THREE.Group();{const red=new THREE.MeshStandardMaterial({color:'#b8382a',roughness:.6,metalness:.2}),parts=[];
  [[-6,-6],[6,-6],[-6,6],[6,6]].forEach(([x,z])=>parts.push(new THREE.BoxGeometry(.6,120,.6).translate(x,60,z)));for(let y=0;y<120;y+=6){[[0,-6,12,.4,.4],[0,6,12,.4,.4]].forEach(([x,z,w])=>parts.push(new THREE.BoxGeometry(w,.4,.4).translate(x,y,z)));parts.push(new THREE.BoxGeometry(.4,.4,12).translate(-6,y,0),new THREE.BoxGeometry(.4,.4,12).translate(6,y,0))}
  TWR.add(mesh(mergeGeos(parts),red));[30,60,90].forEach(y=>TWR.add(mesh(new THREE.BoxGeometry(7,.6,1).translate(-9.5,y,0),red)));TWR.add(mesh(new THREE.BoxGeometry(9,6,9).translate(0,123,0),red))}
TWR.position.set(LP.x+16,8.2,LP.z);scene.add(TWR);
const FLM=SAT.userData.nozzles.map(([x,z])=>{const f=mesh(new THREE.ConeGeometry(1.9,16,14,1,true).translate(0,-8,0).rotateX(Math.PI),new THREE.MeshBasicMaterial({color:'#ffc36a',transparent:true,opacity:.95,toneMapped:false,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}),false,false);f.layers.set(L_FX);f.position.set(x,-1.4,z);f.visible=false;SAT.add(f);return f});
const padL=new THREE.PointLight('#ffb060',0,180,1.3);padL.position.set(LP.x,6,LP.z+10);scene.add(padL);
const shPad=v2ShadowMesh(40);shPad.position.set(LP.x+10,1.24,LP.z+21);shPad.rotation.y=Math.PI-.45;scene.add(shPad);
// ================= OFFICE (OF): desk with dossier, steel ruler, stamp, passport, drafting blueprint =================
const OF=V(-300,0,0);makeRoom({pos:OF,w:12,d:10,h:4.4,wall:'#cfc6b0',wains:'#4a3a2a',floor:'#5a4632',lampCol:'#ffe2b0',kit:'mr-030-0'});
const odesk=PK.desk();odesk.position.set(OF.x,0,OF.z-1.5);scene.add(odesk);const OT=V(OF.x,HTOP,OF.z-1.5);
const dossier=new THREE.Group();{const fo=paperTex(420,560,g=>{g.fillStyle='#c9a86a';g.fillRect(0,0,420,560);g.fillStyle='#1b1519';g.font='900 40px Georgia, serif';g.textAlign='center';g.fillText('BERKAS',210,80);g.fillRect(40,100,340,5);g.font='700 30px Georgia, serif';g.fillText('ILMUWAN ROKET',210,160);
  g.fillStyle='#efe8d4';g.fillRect(140,200,140,170);g.fillStyle='#8a826e';g.fillRect(170,225,80,80);g.fillRect(155,310,110,50);for(let i=0;i<4;i++)g.fillRect(60,400+i*30,300,10)});
  dossier.add(mesh(new THREE.BoxGeometry(.34,.02,.45),[0,1,2,3,4,5].map(i=>i===2?new THREE.MeshStandardMaterial({map:fo,roughness:.9}):new THREE.MeshStandardMaterial({color:'#b89658'}))))}
dossier.position.set(OT.x-.05,OT.y+.01,OT.z+.08);scene.add(dossier);
const stampP=(txt,col)=>{const c=document.createElement('canvas');c.width=512;c.height=200;const g=c.getContext('2d');g.strokeStyle=col;g.lineWidth=14;g.strokeRect(10,10,492,180);g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';fitText(g,txt,460,110);g.fillText(txt,256,104);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;
  const m=mesh(new THREE.PlaneGeometry(.26,.1).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,depthWrite:false}),false,false);m.rotation.y=.2;m.position.set(OT.x-.05,OT.y+.025,OT.z+.12);m.visible=false;scene.add(m);return m};
const stNo=stampP('TIDAK LOLOS','#c0302f'),stYes=stampP('LOLOS','#2a7a3a'),stClip=stampP('PAPERCLIP','#2a4a8a');stClip.position.z-=.1;
const clip=new THREE.Group();{const w=new THREE.MeshStandardMaterial({color:'#c8ccd0',metalness:.8,roughness:.25});const path=new THREE.CurvePath();const L=(a,b)=>path.add(new THREE.LineCurve3(V(...a),V(...b)));
  const pts=[[0,0,-.2],[0,0,.12],[.04,0,.16],[.08,0,.12],[.08,0,-.16],[.05,0,-.19],[.02,0,-.16],[.02,0,.06]];for(let i=0;i<pts.length-1;i++)L(pts[i],pts[i+1]);clip.add(mesh(new THREE.TubeGeometry(path,80,.006,6,false),w))}
clip.position.set(OT.x+.1,OT.y+.03,OT.z-.05);scene.add(clip);
// steel ruler that bends (vertex bend)
const rulerGeo=new THREE.BoxGeometry(.5,.004,.035,40,1,1),rBase=rulerGeo.attributes.position.array.slice();const ruler=mesh(rulerGeo,new THREE.MeshStandardMaterial({color:'#b8bcc0',metalness:.85,roughness:.25}),false,false);
{const c=document.createElement('canvas');c.width=512;c.height=36;const g=c.getContext('2d');g.fillStyle='#c4c8cc';g.fillRect(0,0,512,36);g.fillStyle='#1b1519';for(let i=0;i<=50;i++)g.fillRect(i*10.2,0,2,i%5?10:18);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;ruler.material.map=t}
ruler.position.set(OT.x-.1,OT.y+.03,OT.z+.32);scene.add(ruler);
function bendRuler(k){const p=rulerGeo.attributes.position;for(let i=0;i<p.count;i++){const x=rBase[i*3],y=rBase[i*3+1];const a=x/.25*k*1.1;const R=.25/(k*1.1+1e-4);p.setX(i,k<.01?x:Math.sin(a)*(R+y));p.setY(i,k<.01?y:R-Math.cos(a)*(R+y)+y*0)}p.needsUpdate=true;rulerGeo.computeVertexNormals()}
const passport=mesh(new THREE.BoxGeometry(.09,.012,.13),new THREE.MeshStandardMaterial({color:'#2a3a5a',roughness:.7}));scene.add(passport);
const blueprint=mesh(new THREE.PlaneGeometry(.7,.48).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:paperTex(700,480,g=>{g.fillStyle='#24476e';g.fillRect(0,0,700,480);g.strokeStyle='#d8e8f4';g.lineWidth=3;g.beginPath();g.moveTo(60,240);g.quadraticCurveTo(80,200,180,198);g.lineTo(520,198);g.quadraticCurveTo(620,205,660,240);g.quadraticCurveTo(620,275,520,282);g.lineTo(180,282);g.quadraticCurveTo(80,280,60,240);g.stroke();
  [[120,198,70,150],[120,282,70,330]].forEach(([x,y,x2,y2])=>{g.beginPath();g.moveTo(x+60,y);g.lineTo(x2,y2);g.lineTo(x2+30,y2);g.lineTo(x+120,y);g.stroke()});g.setLineDash([8,6]);g.beginPath();g.moveTo(40,240);g.lineTo(680,240);g.stroke();g.setLineDash([]);g.fillStyle='#d8e8f4';g.font='700 26px monospace';g.fillText('L = 14,0 m',300,400);g.fillText('Ø 1,65 m',300,440)}),roughness:.9}),false,false);
blueprint.position.set(OT.x-.05,OT.y+.006,OT.z+.05);scene.add(blueprint);
const v2m=PK.v2();v2m.scale.setScalar(.03);v2m.position.set(OT.x+.48,OT.y,OT.z-.15);scene.add(v2m);
const paper84=mesh(new THREE.PlaneGeometry(.42,.56).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:paperTex(420,560,g=>{g.fillStyle='#1b1519';g.font='900 54px Georgia, serif';g.textAlign='center';g.fillText('KABAR 1984',210,70);g.fillRect(20,90,380,6);g.font='900 34px Georgia, serif';g.fillText('MANAJER ROKET',210,150);g.fillText('DAN PABRIK V-2',210,192);
  g.fillStyle='#4a4640';g.fillRect(40,230,340,150);g.fillStyle='#8a826e';for(let i=0;i<5;i++)g.fillRect(40,400+i*28,340,10)}),roughness:.9}),false,false);paper84.position.set(OT.x+.25,OT.y+.008,OT.z+.12);paper84.rotation.y=-.15;scene.add(paper84);
// ================= TOWN 1945 (TW): ruins, rubble, smoke =================
const TW=V(160,0,0);
[[-12,-8,0],[10,-9,0],[-14,10,Math.PI],[12,11,Math.PI]].forEach(([dx,dz,ry],i)=>{const b=formaActor(i%2?'fasad-eropa':'fasad-eropa2',{seed:300+i,lit:0,tint:'#bdb4a4'});b.position.set(TW.x+dx,0,TW.z+dz);b.rotation.y=ry;b.scale.setScalar(.85);scene.add(b)});
{const rub=new THREE.MeshStandardMaterial({color:'#8a8278',roughness:1}),br=new THREE.MeshStandardMaterial({color:'#9a5a44',roughness:1}),R=rng(31),P=[];for(let i=0;i<70;i++){const g=new THREE.DodecahedronGeometry(.25+R()*.7,0);g.translate(TW.x+(R()-.5)*26,(R()*.3),TW.z+(R()-.5)*7);P.push(g)}scene.add(mesh(mergeGeos(P),rub));
 [[-5,-3,3,2.4],[6,2.5,2.6,1.8],[-8,3,2,3.2]].forEach(([x,z,w,h])=>{const m=mesh(new THREE.BoxGeometry(w,h,.4).translate(0,h/2,0),br);m.position.set(TW.x+x,0,TW.z+z);m.rotation.y=x*.2;scene.add(m)})}
// ================= HARBOR (HB) at night: quay + troop ship + gangway =================
const HB=V(-160,0,120);
{const q=mesh(new THREE.BoxGeometry(40,1.6,10).translate(0,.8,0),conc);q.position.set(HB.x,0,HB.z);scene.add(q);const sea=mesh(new THREE.PlaneGeometry(200,120).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#1e3a4e',roughness:.35,metalness:.1}),false,true);sea.position.set(HB.x,.4,HB.z-60);scene.add(sea)}
const ship=PK.cargoShip({kind:'troop',hull:'#4a525c',l:44});ship.position.set(HB.x,.4,HB.z-12);scene.add(ship);
const gang=mesh(new THREE.BoxGeometry(1.2,.12,9),new THREE.MeshStandardMaterial({map:rep(TX.wood,1,4),color:'#7a5a3a'}));gang.position.set(HB.x+4,3.6,HB.z-6.5);gang.rotation.x=-.42;scene.add(gang);
[-12,0,12].forEach(x=>{const l=PK.streetLamp(5);l.position.set(HB.x+x,1.6,HB.z+3);scene.add(l)});
// ================= TEST STAND in pines (PN) =================
const PN=V(160,0,-140);
const pine=new THREE.Group();{pine.add(mesh(new THREE.CylinderGeometry(.18,.28,5,6).translate(0,2.5,0),new THREE.MeshStandardMaterial({color:'#6a4a36'})));const pm=new THREE.MeshStandardMaterial({color:'#2f4a34',roughness:.9});[[2.6,3,3],[2.1,3,5],[1.5,2.6,6.8],[.9,2.2,8.4]].forEach(([r,h,y])=>pine.add(mesh(new THREE.ConeGeometry(r,h,8).translate(0,y,0),pm)));pine.userData.wind=9}
{const L=[],R=rng(32);for(let i=0;i<120;i++){const a=R()*6.28,d=14+R()*40;L.push([PN.x+Math.cos(a)*d,0,PN.z+Math.sin(a)*d,R()*6,.9+R()*.6])}scatter(pine,L)}
const v2T=PK.v2();v2T.position.set(PN.x,1.2,PN.z);scene.add(v2T);const v2Ty=1.2;
{const st=new THREE.Group(),sm=new THREE.MeshStandardMaterial({color:'#5a5a52',roughness:.7});st.add(mesh(new THREE.CylinderGeometry(2.2,2.4,1.2,4).translate(0,.6,0),sm));for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4;st.add(mesh(new THREE.BoxGeometry(.25,9,.25).translate(Math.cos(a)*2.2,4.5,Math.sin(a)*2.2),new THREE.MeshStandardMaterial({color:'#6a6a60'})))}st.position.set(PN.x,0,PN.z);scene.add(st)}
const v2F=mesh(new THREE.ConeGeometry(.55,6,12,1,true).translate(0,-3,0).rotateX(Math.PI),new THREE.MeshBasicMaterial({color:'#ffc36a',transparent:true,opacity:.95,toneMapped:false,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}),false,false);v2F.layers.set(L_FX);v2F.visible=false;v2T.add(v2F);
// ================= UNDERGROUND FACTORY TUNNEL (TN): dim arch, rails, V-2s on cradles =================
const TN=V(-160,0,-160);
{const arch=mesh(new THREE.CylinderGeometry(6.5,6.5,70,28,1,true,0,Math.PI).rotateZ(Math.PI/2),new THREE.MeshStandardMaterial({map:rep(TX.plaster,10,4),color:'#77736a',roughness:.95,side:THREE.BackSide}));arch.position.set(TN.x,1.5,TN.z);scene.add(arch);
 const fl=mesh(new THREE.PlaneGeometry(70,13).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#5a554c',roughness:1}),false,true);fl.position.set(TN.x,.06,TN.z);scene.add(fl);
 [-1.2,1.2].forEach(z=>{const r=mesh(new THREE.BoxGeometry(70,.12,.12).translate(0,.12,0),new THREE.MeshStandardMaterial({color:'#4a4642',metalness:.5}));r.position.set(TN.x,0,TN.z+z);scene.add(r)});
 for(let i=0;i<8;i++){const l=new THREE.PointLight('#ffd48a',6,16,1.6);l.position.set(TN.x-30+i*8.5,7.2,TN.z);scene.add(l);const b=mesh(new THREE.SphereGeometry(.18,8,6),new THREE.MeshBasicMaterial({color:'#ffe2a0',toneMapped:false}),false,false);b.position.copy(l.position);scene.add(b)}}
[-18,-4,10].forEach((x,i)=>{const r=PK.v2({light:'#8a8a82',dark:'#3a3a36'});r.rotation.z=-Math.PI/2;r.position.set(TN.x+x-7,1.6,TN.z-3.2+i*.1);scene.add(r);[-3,3].forEach(dx=>{const c=mesh(new THREE.BoxGeometry(.5,.8,2).translate(0,.4,0),new THREE.MeshStandardMaterial({color:'#4a3a2a'}));c.position.set(TN.x+x+dx,0,TN.z-3.2);scene.add(c)})});
// ================= MOON (MN) =================
const MN=V(420,0,0);
{const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');g.fillStyle='#8f8d88';g.fillRect(0,0,512,512);const R=rng(33);for(let i=0;i<90;i++){const x=R()*512,y=R()*512,r=4+R()*30;g.fillStyle='rgba(60,58,55,.35)';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle='rgba(200,198,190,.4)';g.lineWidth=2;g.beginPath();g.arc(x-1,y-1,r,3.6,5.6);g.stroke()}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(6,6);const m=mesh(new THREE.CircleGeometry(90,48).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:t,roughness:1}),false,true);m.position.set(MN.x,.3,MN.z);scene.add(m)}
const LM=new THREE.Group();{const gold=new THREE.MeshStandardMaterial({color:'#d8a83a',metalness:.6,roughness:.35}),sil=new THREE.MeshStandardMaterial({color:'#c8c8c0',metalness:.5,roughness:.4});LM.add(mesh(new THREE.CylinderGeometry(2.1,2.1,1.6,8).translate(0,2.2,0),gold));LM.add(mesh(new THREE.BoxGeometry(2.6,2.2,2.6).translate(0,4.1,0),sil));LM.add(mesh(new THREE.BoxGeometry(1,.6,.2).translate(0,4.3,1.32),new THREE.MeshStandardMaterial({color:'#1b1b1e'})));
  for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4;LM.add(mesh(rodGeoS(V(Math.cos(a)*1.6,2,Math.sin(a)*1.6),V(Math.cos(a)*3.4,.1,Math.sin(a)*3.4),.08),sil));LM.add(mesh(new THREE.CylinderGeometry(.45,.5,.12,12).translate(Math.cos(a)*3.4,.1,Math.sin(a)*3.4),sil))}}
function rodGeoS(a,b,r){const d=b.clone().sub(a),L=d.length(),g=new THREE.CylinderGeometry(r,r,L,6);g.translate(0,L/2,0);g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()));g.translate(a.x,a.y,a.z);return g}
LM.position.set(MN.x,.3,MN.z-4);scene.add(LM);
const earth=mesh(new THREE.SphereGeometry(14,32,20),new THREE.MeshBasicMaterial({color:'#4a7ab8',toneMapped:false,fog:false}),false,false);earth.position.set(MN.x-60,90,MN.z-260);scene.add(earth);
// ================= people, 3D text =================
const sci=[...Array(8)].map(()=>{const c=char3D('scholar',1.8);scene.add(c);return c});
const gi=char3D('gi',1.84),sov=char3D('soviet',1.84),rud=char3D('suit',1.8),astro=[char3D('astro',1.85),char3D('astro',1.85)];[gi,sov,rud,...astro].forEach(c=>scene.add(c));
const work=[...Array(6)].map(()=>{const c=char3D('worker',1.76);scene.add(c);return c});
const FX=fxPool(60);
Object.assign(Y,{y45:makeYear('1945'),n1500:makeYear('1.500+'),y69:makeYear('1969'),x2:makeYear('2×')}) /* [930] layar bersih: 7 teks -> 4 */;
makeMist([{c:V(TW.x,0,TW.z-30),r:[60,20],n:16,s:[14,30],y:[1,8],op:.35},{c:V(LP.x,0,LP.z-80),r:[160,40],n:14,s:[30,60],y:[2,12],op:.25}],{seed:30});
//@@STORY
MUSIC_MODE='eerie';PRESET_B='dusk';
const PROPER=new Set(['bulan','amerika','soviet','jerman','operasi','werner','fon','braun','fau-dua','london','nazi','saturnus','lima','artur','rudolf','pepeklip']);
const FIX={'pepeklip':'Paperclip','werner':'Wernher','fon':'von','artur':'Arthur','rudolf':'Rudolph','fau-dua':'V-2'};
const t_hookEnd=A('pernah');
/* EXPOSURE SHEET (DIRECT) — id | Aksi | Suara | Kamera | Subjek (titik terang) | Momen puncak
   h1      | Saturnus V menyala di landasan malam, mulai naik | gemuruh + dentum + desis | rendah, tilt naik | api mesin | penyalaan (0,3 s)
   h2      | ilmuwan menggambar cetak biru V-2 di bawah lampu | pena + jam | close-up meja | cetak biru | "dirancang"
   h3      | Opa muncul, serius | pop | hostCam | Opa | "musuh"
   y45     | kota reruntuhan 1945, asap | angin + timpani | crane pelan | angka 1945 | "1945"
   grab    | perwira AS & Soviet menarik lengan seorang ilmuwan | langkah + kertas + pop | samping | ilmuwan | "otak"
   q       | Opa bertanya (telapak terbuka) | pop | hostCam | Opa | "lakuin"
   ship    | barisan ilmuwan naik tangga kapal malam, "1.500+" | klakson kapal + langkah | dari dermaga | barisan | "seribu"
   clip    | penjepit kertas raksasa menjepit berkas, cap PAPERCLIP | klik + cap | close-up meja | penjepit | "Paperclip"
   vb      | V-2 di menara uji, ilmuwan di sampingnya, lalu V-2 menyala naik | angin → gemuruh | rendah | V-2 | "nyerang"
   factory | terowongan redup, pekerja paksa memikul bagian roket | dengung + langkah berat | dolly pelan | pekerja | "tahanan" (tenang)
   rule    | berkas syarat + penggaris baja di meja | kertas | top-down miring | syarat | "Nazi"
   fail    | cap TIDAK LOLOS | cap | close-up | cap merah | "lolos"
   bend    | penggaris baja melengkung, cap LOLOS | derit logam + cap | close-up | penggaris | "dibengkokin"
   arch    | Saturnus V di landasan siang, ilmuwan kecil di kaki | angin + timpani | crane naik | roket | "Saturnus"
   moon    | pendarat di Bulan, dua astronot | statik radio + beep | wide rendah | pendarat | "1969"
   debt    | Opa serius: utang belum lunas → "kok bisa?" | detak jantung | hostCam | Opa | "lunas"
   y84     | koran 1984 di meja | mesin tik + timpani | top-down | koran | "1984"
   rudolph | manajer proyek tua di meja, berkas pabrik | kertas | samping | wajah | "pabrik"
   passport| paspor didorong ke seberang meja, cap | geser + cap + langkah pergi | close-up | paspor | "kewarganegaraan"
   scale1  | timbangan dengan lilin: kiri jauh lebih berat | pop + derit | XCAM | timbangan | "meninggal"
   scale2  | timbangan miring penuh, "2×" | dentum + timpani | close-up | lilin | "dua kali"
   final1  | Saturnus V naik ke langit pagi | gemuruh | rendah, tilt | roket | "Bulan"
   final2  | model Saturnus V di meja, bayangannya berbentuk V-2 | angin | XCAM rendah | bayangan | "masa lalunya"
   final3  | LOOP: landasan malam, bayangan V-2 raksasa di landasan | gemuruh pelan | = frame pertama hook | bayangan | akhir = awal */
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "Roket yang bawa manusia ke Bulan..." → 'roket' = SAT | flash-forward | wind |  | SAT | 0.00s
// h2 | "dirancang sama" → 'dirancang' = blueprint | cerita | pen,tick | P3([OT.x+.55,1.25,OT.z+.75],[OT.x+.45,1.2,OT.z+… fov36 | blueprint | 2.60s
// h3 | "mantan ilmuwan musuh." → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// y45 | "Pernah dulu, tahun 1945," → '1945' = Y.y45 | cerita | timpani,wind | O(TW,[-6,6,24],[-4,5,20],[0,4,-6]) fov46 | Y.y45 | 6.21s
// ruins | "perang baru selesai." → 'selesai' = ()=>[[TW.x-8,0,TW.z-8],… | glide | - | O(TW,[3,4.4,16],[2.4,4.2,14.6],[-4,3,-4]) fov48 | ()=>[[TW.x-8,0,TW.z-8],… | 8.34s
// grab | "Amerika sama Soviet langsung rebutan" → 'rebutan' = sci[1],gi,sov | cerita | steps,paper | O(TW,[.3,1.6,6.4],[.2,1.6,5.6],[0,1.5,0]) fov40 | sci[1],gi,sov | 10.78s
// grab2 | "satu hal: otak." → 'otak' = sci[1] | glide | - | O(TW,[.9,1.7,4.2],[.8,1.7,3.7],[0,1.55,0]) fov36 | sci[1] | 12.14s
// q | "Tau gak apa yang Amerika lakuin?" → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// ship | "Diam-diam, lebih dari seribu lima ratus" → 'seribu' = Y.n1500 | cerita | horn,steps,timpani | O(HB,[14,2.6,6],[12.5,2.8,5],[3,3.5,-7]) fov44 | Y.n1500 | 16.41s
// ship2 | "ilmuwan Jerman diboyong ke Amerika." → 'diboyong' = sci | glide | - | O(HB,[7.5,2.4,2],[7,2.5,1.4],[4,3,-5]) fov40 | sci | 18.32s
// clip | "Namanya Operasi Pepeklip." → 'pepeklip' = clip | cerita | - |  | clip | 20.71s
// vb | "Yang paling terkenal, Werner fon Braun," → 'braun' = sci[2] | cerita | wind | O(PN,[6.5,1.6,9.5],[5.8,1.7,8.6],[0,up?4+(v2T.po fov44 | sci[2] | 23.57s
// vb2 | "perancang roket Fau-dua yang" → 'roket' = v2T | glide | - | O(PN,[6.5,1.6,9.5],[5.8,1.7,8.6],[0,up?4+(v2T.po fov44 | v2T | 24.61s
// v2l | "dulu nyerang London." → 'nyerang' = v2T | cerita | - | O(PN,[6.5,1.6,9.5],[5.8,1.7,8.6],[0,up?4+(v2T.po fov44 | v2T | 25.98s
// factory | "Masalahnya, Fau-dua dibikin di pabrik" → 'dibikin' = work | cerita | hum,drill,steps | O(TN,[16,1.7,3.2],[12,1.7,3],[-10,1.8,-2]) fov44 | work | 28.31s
// tunnel | "bawah tanah..." → 'bawah' = ()=>[[TN.x-12,0,TN.z-4]… | glide | - | O(TN,[-6,3,6],[-5,3,5],[6,2,-2]) fov50 | ()=>[[TN.x-12,0,TN.z-4]… | 29.38s
// factory2 | "pakai tahanan kamp kerja paksa." → 'tahanan' = work | cerita | clang | O(TN,[2.6,1.5,4.2],[2.2,1.55,3.8],[-1,1.4,-1.5]) fov40 | work | 31.04s
// rule | "Aturannya, orang yang aktif" → 'aturannya' = dossier | cerita | paper |  | dossier | 32.85s
// nazi | "di Nazi gak boleh masuk." → Opa | opa | - | Cam(r,O,false) | Opa | -
// fail | "Tapi kalau aturan itu dipakai," → 'aturan' = ruler,dossier | cerita | - |  | ruler,dossier | 37.08s
// fail2 | "fon Braun gak lolos." → 'lolos' = stNo | glide | - | V(OT.x-.05,OT.y+.02,OT.z+.12) fov14 | stNo | 39.23s
// bend | "Ya udah... aturannya dibengkokin." → 'dibengkokin' = ruler | cerita | creak |  | ruler | 41.59s
// arch | "Belakangan, fon Braun jadi" → 'braun' = sci[3] | cerita | wind,timpani | O(LP,[-30,2,40],[-26,6,36],[0,40+sp*30,0]) fov50 | sci[3] | 43.56s
// arch2 | "arsitek utama roket Saturnus Lima." → 'saturnus' = SAT | glide | - | O(LP,[-30,2,40],[-26,6,36],[0,40+sp*30,0]) fov50 | SAT | 45.38s
// moon | "Tahun 1969," → '1969' = Y.y69 | cerita | static,beep,timpani | O(MN,[9,1.4,10],[8,1.5,9],[0,2.8,-4]) fov44 | Y.y69 | 46.89s
// moon2 | "manusia mendarat di Bulan." → 'mendarat' = astro | glide | beep | O(MN,[4.5,1.5,3],[4.2,1.5,2.6],[2.6,1.4,-1]) fov40 | astro | 48.76s
// debt | "Tapi... utang masa lalunya belum lunas." → Opa | opa | heartbeat | HOSTCAM (Opa) | Opa | -
// y84 | "Kok bisa? Tahun 1984," → '1984' = paper84 | cerita | pop,timpani,type |  | paper84 | 54.53s
// rudolph | "ketahuan Artur Rudolf," → 'rudolf' = rud | cerita | paper | P3([OF.x+1.6,1.55,OF.z+1.6],[OF.x+1.3,1.55,OF.z… fov40 | rud | 56.80s
// rud2 | "manajer proyek Saturnus Lima," → 'manajer' = paper84 | glide | - | V(OT.x+.22,OT.y+.02,OT.z+.12) fov14 | paper84 | 57.34s
// rud3 | "dulu ngurus pabrik Fau-dua itu." → 'pabrik' = work | cerita | - | O(TN,[16,1.7,3.2],[12,1.7,3],[-10,1.8,-2]) fov44 | work | 59.85s
// passport | "Daripada diadili, dia" → 'daripada' = passport | cerita | scrape |  | passport | 61.27s
// pass2 | "lepas kewarganegaraan Amerika." → 'kewarganegaraan' = passport | cerita | - | A('daripada')-.3)/1.4)),L=V(OT.x+lerp(-.3,.25,k) fov16 | passport | 62.97s
// scale1 | "Dan yang meninggal saat bikin Fau-dua..." → Opa | opa | pop,creak | XC() | Opa | -
// scale2 | "dua kali lebih banyak dari yang kena Fau-dua." → 'banyak' = bal | cerita | - | V(DT.x+.32,1.05,DT.z-.05) fov34 | bal | 68.28s
// final1 | "Roketnya sampai ke Bulan." → 'roketnya' = SAT | cerita | - | O(LP,[-50,1.5,80],[-48,1.5,78],[0,40+(SAT.positi fov48 | SAT | 70.36s
// final2 | "Tapi masa lalunya..." → 'masa' = satM,shT | cerita | wind | P3([DT.x+.15,1.62,DT.z+1.5],[DT.x+.2,1.55,DT.z+… fov38 | satM,shT | 72.48s
// final3 | "ikut terbang." | cerita | rumble,wind | O(LP,[40,16,72],[38,15,68],[10,9,22]) fov48 | - | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[[0,'h1'],[A('dirancang'),'h2'],[A('mantan'),'h3'],[A('pernah'),'y45'],[A('perang',1),'ruins'],[A('amerika',1),'grab'],[A('satu',1),'grab2'],[A('tau'),'q'],
  [A('diam-diam'),'ship'],[A('ilmuwan',2),'ship2'],[A('namanya'),'clip'],[A('yang',3),'vb'],[A('perancang'),'vb2'],[A('dulu',2),'v2l'],
  [A('masalahnya'),'factory'],[A('bawah'),'tunnel'],[A('pakai'),'factory2'],[A('aturannya',1),'rule'],[A('di',2),'nazi'],[A('tapi',1),'fail'],[A('fon',2),'fail2'],[A('ya'),'bend'],
  [A('belakangan'),'arch'],[A('arsitek'),'arch2'],[A('tahun',2),'moon'],[A('manusia',2),'moon2'],[A('tapi',2),'debt'],[A('kok'),'y84'],
  [A('ketahuan'),'rudolph'],[A('manajer'),'rud2'],[A('dulu',3),'rud3'],[A('daripada'),'passport'],[A('lepas'),'pass2'],[A('dan',1),'scale1'],[A('dua',1),'scale2'],[A('roketnya'),'final1'],[A('tapi',3),'final2'],[A('ikut'),'final3'],[END+5,'end']];
// [930] sub-shot → set asal
const BASE={ruins:'y45',grab2:'grab',ship2:'ship',vb2:'vb',v2l:'vb',tunnel:'factory',fail2:'fail',arch2:'arch',moon2:'moon',rud2:'y84',rud3:'factory',pass2:'passport'},B=id=>BASE[id]||id;
const HOST_SHOTS=['h3','q','nazi','debt','scale1'];
const FLASH_FWD=['h1']; // hook = klimaks: Saturnus V meluncur ke Bulan (1969), lalu mundur ke 1945
const GLIDE={ruins:.7,grab2:.6,ship2:.8,vb2:.7,tunnel:.7,fail2:.6,arch2:.8,moon2:.7,rud2:.6};
CAP_HIDE.push([A('tahun',1),A('1945',1,true)],[A('tahun',2),A('1969',1,true)],[A('tahun',3),A('1984',1,true)]);
const DIPS=[[A('pernah'),'#0b0d14',.25],[A('tahun',2),'#0b0d14',.25],[A('tahun',3),'#0b0d14',.25]];
const IRIS=[[A('dan',1),.5]];
const FLASHES=[];
const T_IGN=.3,T_LIFT=1.0,T_OTAK=A('otak'),T_CLIP=A('pepeklip'),T_V2=A('nyerang'),T_NO=A('lolos'),T_BEND=A('dibengkokin'),T_PASS=A('kewarganegaraan'),T_X2=A('dua',1),T_UP=A('roketnya');
const IMPACTS=[[T_IGN,.06],[A('1945'),.04],[T_OTAK,.04],[T_CLIP,.04],[T_V2,.05],[T_NO,.05],[T_BEND,.05],[A('1969'),.04],[A('1984'),.04],[T_PASS,.04],[T_X2,.05],[T_UP+.3,.05]];
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'dusk',creep:.002,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};
  const XC=()=>{r.pos=P3([3.05,1.8,12.9],[3.05,1.78,12.5],sp);r.look=V(3.05,1.55,8.2);r.fov=40;r.focus=V(DT.x+.3,1,DT.z);r.fstop=2.4};
  const satH=()=>SAT.position.y-SAT_Y;
  switch(B(s.id)){
    case 'h1': case 'final3': {const fin=s.id==='final3';if(fin)O(LP,[40,16,72],[38,15,68],[10,9,22]);else O(LP,[30,2.5,62],[29,2.7,60],[0,40+satH()*.9,0]);r.pb='night';r.fill=1.8;r.fov=48;r.creep=0;r.roll=-3;if(!fin&&t>T_IGN)r.pos.add(CAM.shake(t,.12*clamp((t-T_IGN)/.5),1.6,7));r.eye=fin?V(LP.x+20,9,LP.z+10):V(LP.x,10+satH(),LP.z);if(fin)r.focus=V(LP.x+20,8,LP.z+12)}break;
    case 'h2': r.pos=P3([OT.x+.55,1.25,OT.z+.75],[OT.x+.45,1.2,OT.z+.62],sp);r.look=V(OT.x,.86,OT.z+.05);r.preset=.4;r.pb='night';r.fill=1.6;r.fov=36;r.focus=V(OT.x,.82,OT.z+.05);r.fstop=2.4;r.eye=r.focus;break;
    case 'y45': O(TW,[-6,6,24],[-4,5,20],[0,4,-6]);r.pb='storm';r.fill=1.5;r.fov=46;r.creep=0;break;
    case 'grab': O(TW,[.3,1.6,6.4],[.2,1.6,5.6],[0,1.5,0]);r.pb='storm';r.fill=1.5;r.fov=40;r.focus=V(TW.x,1.6,TW.z);break;
    case 'ship': O(HB,[14,2.6,6],[12.5,2.8,5],[3,3.5,-7]);r.pb='night';r.fill=1.8;r.fov=44;break;
    case 'clip': case 'rule': case 'fail': case 'bend': case 'y84': case 'passport': {const z={clip:[.1,.03,-.05],rule:[-.05,.02,.2],fail:[-.05,.02,.12],bend:[-.1,.02,.3],y84:[.22,.02,.12],passport:[.05,.02,.2]}[B(s.id)];const L=V(OT.x+z[0],OT.y+z[1],OT.z+z[2]);
      r.pos=CAM.iso(L,lerp(-14,-6,sp),lerp(58,52,sp),s.id==='y84'?.75:.55,14);r.look=L;r.fov=14;r.preset=.5;r.pb='golden';r.fill=1.5;r.focus=L;r.fstop=3.2;r.eye=L}break;
    case 'vb': {const up=t>T_V2;O(PN,[6.5,1.6,9.5],[5.8,1.7,8.6],[0,up?4+(v2T.position.y-v2Ty)*.8:5,0]);r.pb='day';r.fov=44;r.creep=0;r.eye=V(PN.x,up?v2T.position.y:6,PN.z);if(up)r.pos.add(CAM.shake(t,.05,1,6))}break;
    case 'factory': O(TN,[16,1.7,3.2],[12,1.7,3],[-10,1.8,-2]);r.preset=.3;r.pb='night';r.fill=1.3;r.fov=44;r.creep=0;break;
    case 'factory2': O(TN,[2.6,1.5,4.2],[2.2,1.55,3.8],[-1,1.4,-1.5]);r.preset=.3;r.pb='night';r.fill=1.3;r.fov=40;r.focus=V(TN.x-1,1.4,TN.z-1);break;
    case 'arch': O(LP,[-30,2,40],[-26,6,36],[0,40+sp*30,0]);r.pb='day';r.fov=50;r.creep=0;r.eye=V(LP.x,60,LP.z);break;
    case 'moon': O(MN,[9,1.4,10],[8,1.5,9],[0,2.8,-4]);r.pb='night';r.fill=2;r.fov=44;r.eye=V(MN.x,3,MN.z-4);break;
    case 'rudolph': r.pos=P3([OF.x+1.6,1.55,OF.z+1.6],[OF.x+1.3,1.55,OF.z+1.2],sp);r.look=V(OF.x,1.3,OF.z-2.1);r.preset=.5;r.pb='golden';r.fill=1.5;r.fov=40;r.focus=V(OF.x,1.6,OF.z-2.2);break;
    case 'scale2': {const L=V(DT.x+.32,1.05,DT.z-.05);r.pos=P3([DT.x+.3,1.3,DT.z+2.3],[DT.x+.3,1.28,DT.z+2.0],sp);r.look=L;r.fov=34;r.focus=L;r.fstop=2.4;r.eye=L;r.pb='dusk'}break;
    case 'final1': O(LP,[-50,1.5,80],[-48,1.5,78],[0,40+(SAT.position.y-SAT_Y)*.9,0]);r.pb='golden';r.fov=48;r.creep=0;r.pos.add(CAM.shake(t,.05,1.2,6));r.eye=V(LP.x,SAT.position.y,LP.z);break;
    case 'final2': r.pos=P3([DT.x+.15,1.62,DT.z+1.5],[DT.x+.2,1.55,DT.z+1.3],sp);r.look=V(DT.x+.42,HTOP+.1,DT.z-.12);r.fov=38;r.focus=V(DT.x+.42,HTOP,DT.z-.1);r.fstop=2.8;r.eye=V(DT.x+.45,HTOP,DT.z-.1);r.pb='dusk';break;
    case 'scale1': XC();r.pb='golden';r.eye=V(DT.x+.32,1.1,DT.z);break;
    default: hostCam(r,O,false);r.pb='golden';
  }
  switch(s.id){ // [930] sudut kamera sub-shot
    case 'ruins': O(TW,[3,4.4,16],[2.4,4.2,14.6],[-4,3,-4]);r.pb='storm';r.fill=1.5;r.fov=48;r.creep=0;break;
    case 'grab2': O(TW,[.9,1.7,4.2],[.8,1.7,3.7],[0,1.55,0]);r.pb='storm';r.fill=1.5;r.fov=36;break;
    case 'ship2': O(HB,[1.5,2.6,6.5],[2,2.7,5.6],[4.3,3,-5]);r.pb='night';r.fill=1.8;r.fov=40;break;
    case 'vb': O(PN,[6.6,1.7,8.6],[6.3,1.7,8.0],[3.4,1.5,3.2]);r.pb='day';r.fov=38;r.creep=0;break;
    case 'tunnel': O(TN,[-6,3,6],[-5,3,5],[6,2,-2]);r.preset=.3;r.pb='night';r.fill=1.3;r.fov=50;r.creep=0;break;
    case 'nazi': hostCam(r,O,false);r.pb='golden';break;
    case 'fail2': {const L=V(OT.x-.05,OT.y+.02,OT.z+.12);r.pos=CAM.iso(L,lerp(4,10,sp),58,.4,14);r.look=L;r.fov=14;r.preset=.5;r.pb='golden';r.fill=1.5;r.noBokeh=1}break;
    case 'arch': r.pos=P3([LP.x-6,9.8,LP.z+25],[LP.x-6.4,9.8,LP.z+24.5],sp);r.look=V(LP.x-9,9.6,LP.z+21);r.pb='day';r.fov=40;r.creep=0;break;
    case 'passport': case 'pass2': {const k=smoother(clamp((t-A('daripada')-.3)/1.4)),L=V(OT.x+lerp(-.3,.25,k),OT.y+.01,OT.z+lerp(.35,.1,k));r.pos=CAM.iso(L,s.id==='pass2'?lerp(20,28,sp):lerp(-10,-4,sp),s.id==='pass2'?40:56,s.id==='pass2'?.45:.36,14);r.look=L;r.fov=16;r.noBokeh=1}break;
    case 'final2': r.fov=50;break;
    case 'moon2': O(MN,[4.5,1.5,3],[4.2,1.5,2.6],[2.6,1.4,-1]);r.pb='night';r.fill=2;r.fov=40;break;
    case 'rud2': {const L=V(OT.x+.22,OT.y+.02,OT.z+.12);r.pos=CAM.iso(L,lerp(6,14,sp),58,.5,14);r.look=L;r.fov=14;r.preset=.5;r.pb='golden';r.fill=1.5}break;
  }
  if(['y84','rud2','passport','rule','fail','bend','clip'].includes(s.id))r.noBokeh=1;
  r.pos.add(CAM.hand(t,r.pos,r.look,.003,s.i));
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}

// Narasi → Layar (STANDAR 001)
const SUBJ={
  h1:{say:'roket',at:subjBox(SAT)}, h2:{say:'dirancang',at:subjBox(blueprint)}, y45:{say:'1945',at:subjBox(Y.y45)}, ruins:{say:'selesai',at:()=>[[TW.x-8,0,TW.z-8],[TW.x+8,8,TW.z+2]]},
  grab:{say:'rebutan',at:subjBox(sci[1],gi,sov)}, grab2:{say:'otak',at:subjBox(sci[1])}, ship:{say:'seribu',at:subjBox(Y.n1500)}, ship2:{say:'diboyong',at:subjBox(...sci)},
  clip:{say:'pepeklip',at:subjBox(clip)}, vb:{say:'braun',at:subjBox(sci[2])}, vb2:{say:'roket',n:2,at:subjBox(v2T)}, v2l:{say:'nyerang',at:subjBox(v2T)},
  factory:{say:'dibikin',at:subjBox(...work)}, tunnel:{say:'bawah',at:()=>[[TN.x-12,0,TN.z-4],[TN.x+8,5,TN.z+4]]}, factory2:{say:'tahanan',at:subjBox(...work)},
  rule:{say:'aturannya',at:subjBox(dossier)}, fail:{say:'aturan',at:subjBox(ruler,dossier)}, fail2:{say:'lolos',at:subjBox(stNo)}, bend:{say:'dibengkokin',at:subjBox(ruler)},
  arch:{say:'braun',n:3,at:subjBox(sci[3])}, arch2:{say:'saturnus',at:subjBox(SAT)}, moon:{say:'1969',at:subjBox(Y.y69)}, moon2:{say:'mendarat',at:subjBox(...astro)},
  y84:{say:'1984',at:subjBox(paper84)}, rudolph:{say:'rudolf',at:subjBox(rud)}, rud2:{say:'manajer',at:subjBox(paper84)}, rud3:{say:'pabrik',n:2,at:subjBox(...work)},
  passport:{say:'daripada',at:subjBox(passport)}, pass2:{say:'kewarganegaraan',at:subjBox(passport)}, scale2:{say:'banyak',at:subjBox(bal)}, final1:{say:'roketnya',at:subjBox(SAT)}, final2:{say:'masa',n:2,at:subjBox(satM,shT)},
};
// QA_OK — ditinjau 6 Des 2026 (contact sheet + frame CAM): temuan qa-clip ini sengaja/positif palsu.
//   PROP/CHAR = kotak-batas grup yang bertumpuk (deret kendaraan, bangunan latar, benda di dalam tenda/ruang, benda parkir di y −200)
//   CAM = kamera di dalam kotak-batas grup besar (interior sengaja: tenda, kabin, terowongan; atau grup latar), frame dicek bersih
//   EDGE = figuran di tepi frame pada shot rapat, bukan subjek
const QA_OK={'*':["CAM  in Mesh@-160,2,-160", "CHAR char:gi menembus Mesh@0,0,0", "CHAR char:scholar menembus Mesh@0,0,0", "CHAR char:soviet menembus Mesh@0,0,0", "PROP Mesh@-160,2,-160 × v2@-157,2,-163", "PROP Mesh@-160,2,-160 × v2@-171,2,-163", "PROP Mesh@-160,2,-160 × v2@-185,2,-163", "PROP Mesh@0,0,0 × Mesh@155,0,-3", "PROP saturnV@0,10,-300 × Group@16,8,-300", "PROP saturnV@0,27,-300 × Group@16,8,-300", "PROP v2@-171,2,-163 × v2@-157,2,-163", "PROP v2@-185,2,-163 × v2@-171,2,-163", "PROP v2@160,1,-140 × Group@160,0,-140"],
  factory2:["EDGE char:worker"],
  grab:["EDGE char:soviet"],
  grab2:["EDGE char:gi", "EDGE char:soviet"],
  h2:["EDGE char:scholar"],
  ship2:["EDGE char:scholar"]};
// LIGHT_FIX — cahaya terbaca per shot (tools/qa-light.mjs --fix): key = lampu lembut dari kamera, exp = pengali eksposur
const LIGHT_FIX={ship2:{key:2,exp:1},factory:{key:3.6,exp:1.3},tunnel:{key:3.6,exp:1.3},factory2:{key:2,exp:1},rud3:{key:3.6,exp:1.3},final2:{key:0.8,exp:1},fail2:{exp:0.35},rud2:{exp:0.45}};
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>S.wind(w,1,.4)],[T_IGN,(S,w)=>{S.boom(w);S.rumble(w,3.4,1);S.steam(w+.1,2,.7)}],[T_LIFT,(S,w)=>S.rumble(w,2,.8)],
  [A('dirancang'),(S,w)=>{S.pen(w,.9);S.tick(w+.2,4,.3)}],[A('mantan'),(S,w)=>S.pop(w)],[A('1945'),(S,w)=>{S.timpani(w);S.wind(w,3,.6)}],
  [A('amerika',1),(S,w)=>{S.steps(w,4,.35,.6,1);S.paper(w+.6,.4)}],[A('soviet'),(S,w)=>S.steps(w,3,.35,.6,1)],[T_OTAK,(S,w)=>S.pop(w)],[A('tau'),(S,w)=>S.pop(w)],
  [A('diam-diam'),(S,w)=>{S.horn(w,1.6,.6);S.steps(w+.4,10,.4,.5,1)}],[A('seribu'),(S,w)=>S.timpani(w)],[T_CLIP-.15,(S,w)=>S.click(w,.8)],[T_CLIP,(S,w)=>{S.click(w);S.stamp(w+.25)}],
  [A('yang',3),(S,w)=>S.wind(w,3,.4)],[T_V2-.2,(S,w)=>S.steam(w,.6,.6)],[T_V2,(S,w)=>{S.rumble(w,2.6,.8);S.whoosh(w+.3)}],
  [A('masalahnya'),(S,w)=>{S.hum(w,5.5,.4);S.drill(w+.6,1.2,.25);S.steps(w+.2,8,.6,.35,1)}],[A('pakai'),(S,w)=>S.clang(w+.4,300,.25)],
  [A('aturannya',1),(S,w)=>S.paper(w,.5)],[T_NO-.2,(S,w)=>S.whoosh(w)],[T_NO,(S,w)=>S.stamp(w)],[A('ya'),(S,w)=>S.creak(w+.3,1.4)],[T_BEND,(S,w)=>{S.creak(w,.8);S.stamp(w+.45)}],
  [A('belakangan'),(S,w)=>{S.wind(w,3,.5);S.timpani(w+1.8)}],[A('tahun',2),(S,w)=>{S.static(w,1.2,.5);S.beep(w+.3,1600,.5)}],[A('1969'),(S,w)=>S.timpani(w)],[A('mendarat'),(S,w)=>S.beep(w,1400,.4)],
  [A('tapi',2),(S,w)=>S.heartbeat(w,3,.6)],[A('kok'),(S,w)=>S.pop(w)],[A('1984'),(S,w)=>{S.timpani(w);S.type(w+.3,8)}],[A('ketahuan'),(S,w)=>S.paper(w+.3,.5)],
  [A('daripada'),(S,w)=>S.scrape(w+.2,.35)],[T_PASS,(S,w)=>{S.stamp(w);S.steps(w+.6,4,.45,.4,1)}],
  [A('dan',1),(S,w)=>S.pop(w)],[A('meninggal'),(S,w)=>S.creak(w,1.2)],[T_X2,(S,w)=>{S.thud(w,.7);S.timpani(w+.05)}],
  [T_UP,(S,w)=>S.rumble(w,2,.9)],[A('tapi',3),(S,w)=>S.wind(w,2,.5)],[A('ikut'),(S,w)=>{S.rumble(w,1.6,.4);S.wind(w,1.6,.6)}],
];
function ambience(t){const s=shotAt(t).id;const off=['h2','clip','rule','fail','bend','y84','rudolph','passport'].includes(s);
  return{engine:0,strain:0,beds:{room:off?.4:0,clock:off?.25:0,wind:['y45','grab','vb','arch','final1','final2','final3','debt','h3','q','scale1','scale2'].includes(s)?.45:.1,harbor:s==='ship'?.6:0,sea:s==='ship'?.3:0,tunnel:['factory','factory2'].includes(s)?.6:0,hum:['factory','factory2'].includes(s)?.3:0,night:['h1','final3','ship','moon'].includes(s)?.35:0,radio:s==='moon'?.25:0}}}
//@@UPDATE
  const bid=B(sid);
  const shS=shotAt(t),ltS=t-shS.t0;FX.reset();
  [...sci,gi,sov,rud,...astro,...work].forEach(c=>c.visible=false);
  // launch pad: hook ignition + lift, final1 ascent; final3 rocket back on the pad at night with the V-2 shadow
  {const hook=bid==='h1',up=bid==='final1';let y=SAT_Y;if(hook&&t>T_LIFT)y+=Math.pow(t-T_LIFT,2)*4;if(up)y+=Math.pow(t-shS.t0+1.2,2)*4;SAT.position.y=y;
   const fire=(hook&&t>T_IGN)||up;FLM.forEach((f,i)=>{f.visible=fire;if(fire){const k=hook?clamp((t-T_IGN)/.5):1;f.scale.set(k*(1+Math.sin(t*40+i)*.08),k*(1.1+Math.sin(t*23+i)*.15),k*(1+Math.sin(t*37+i)*.08))}});
   padL.intensity=fire?(900+Math.sin(t*31)*200)*(hook?clamp((t-T_IGN)/.4):1):(bid==='final3'?1400:0);padL.color.set(bid==='final3'?'#e4ecff':'#ffb060');padL.position.set(LP.x+(bid==='final3'?30:0),bid==='final3'?20:6,LP.z+(bid==='final3'?40:10));
   if(fire)for(let i=0;i<22;i++){const a=i*2.39,ph=(t*.6+i*.13)%1,d=8+ph*42;FX.puff(V(LP.x+Math.cos(a)*d,8+ph*6+Math.sin(i)*2,LP.z+Math.sin(a)*d*.6),5+ph*9,.55*(1-ph),'#e8e2d8')}
   shPad.visible=bid==='final3';TWR.visible=true}
  // office desk props
  {const deskIds=['h2','clip','rule','fail','bend','y84','rudolph','passport'];const on=deskIds.includes(bid);
   blueprint.visible=bid==='h2';v2m.visible=bid==='h2';dossier.visible=on&&bid!=='h2'&&bid!=='y84';paper84.visible=['y84','rudolph'].includes(bid);
   {const k=backOut((t-T_CLIP+.25)/.35);clip.visible=['clip','rule','fail','bend'].includes(bid)&&t>T_CLIP-.25;clip.position.set(OT.x+.1,OT.y+.03+Math.max(0,1-k)*.2,OT.z-.05);stClip.visible=bid==='clip'&&t>T_CLIP+.25}
   stNo.visible=['fail','bend'].includes(bid)&&t>T_NO&&t<T_BEND+.45;stYes.visible=bid==='bend'&&t>T_BEND+.45;
   ruler.visible=['rule','fail','bend'].includes(bid);bendRuler(bid==='bend'?smoother(clamp((t-T_BEND+.5)/.9))*1.2:0);
   passport.visible=bid==='passport';if(passport.visible){const k=smoother(clamp((t-A('daripada')-.3)/1.4));passport.position.set(OT.x+lerp(-.3,.25,k),OT.y+.008,OT.z+lerp(.35,.1,k));passport.rotation.y=k*.6}
   if(bid==='h2')putC(sci[0],OT.x-.15,OT.z-.75,{expr:'focus',armR:[1.6,1.2],handR:'point',look:1},t);
   if(bid==='rudolph')putC(rud,OT.x+.1,OT.z-.75,{expr:t>A('pabrik')?'worried':'deadpan',look:1},t)}
  // town 1945: the tug for brains
  if(['y45','grab'].includes(bid)){const k=bid==='grab'?Math.sin(t*5)*.25:0;putC(sci[1],TW.x+k,TW.z,{expr:'shock',armL:[.75,.9],armR:[.75,.9],handL:'open',handR:'open',step:Math.sin(t*7)*.4,look:k>0?1:-1},t);
    putC(gi,TW.x-.98+k,TW.z+.15,{expr:'stern',armR:[.9,.7],armL:[.6,.9],handR:'fist',handL:'fist',step:Math.sin(t*7+1)*.6,look:1},t);putC(sov,TW.x+.98+k,TW.z+.15,{expr:'stern',armL:[.9,.7],armR:[.6,.9],handL:'fist',handR:'fist',step:Math.sin(t*7+2)*.6,look:-1},t);
    for(let i=0;i<6;i++){const ph=(t*.3+i*.17)%1;FX.puff(V(TW.x-8+i*3.2,1+ph*8,TW.z-6+Math.sin(i)*3),1.5+ph*3,.35*(1-ph),'#5a5650')}}
  pop3D(Y.y45,t,A('1945'),[TW.x,6.5,TW.z-4],4,0,sid==='y45');
  // harbor: scientists board at night
  if(bid==='ship'){sci.forEach((c,i)=>{const u=((t-shS.t0)*.18+i*.13)%1.1;const on=u<1;if(!on)return;const x=HB.x+4,z=HB.z-2-u*9,y=1.6+Math.max(0,(-(z-(HB.z-2))))*.45;putC(c,x+(i%2)*.3,z,{expr:i%3?'deadpan':'worried',step:Math.sin(t*6+i)*.5,look:-1},t,Math.min(y,5.4))})}
  pop3D(Y.n1500,t,A('seribu'),[HB.x+4,7.5,HB.z-6],2.6,0,bid==='ship');
  // test stand: V-2 lifts off on "nyerang"
  {const up=bid==='vb'&&t>T_V2;v2T.position.y=v2Ty+(up?Math.pow(t-T_V2,2)*6:0);v2F.visible=up;if(up){v2F.scale.set(1+Math.sin(t*40)*.1,1+Math.sin(t*23)*.15,1);for(let i=0;i<10;i++){const ph=(t*.8+i*.1)%1;FX.puff(V(PN.x+Math.sin(i*2.4)*ph*8,1+ph*2,PN.z+Math.cos(i*2.4)*ph*6),2+ph*4,.5*(1-ph),'#e8e2d8')}}
   if(bid==='vb')putC(sci[2],PN.x+3.4,PN.z+3.2,{expr:t>T_V2?'smirk':'focus',armR:t>T_V2?[2.2,1.2]:[.3,.2],handR:'point',look:-1},t)}
  // underground factory: forced labour, shown quietly
  if(['factory','factory2'].includes(bid)){work.forEach((c,i)=>{const x=TN.x-14+i*4.6+((t*.25)%1)*.0,z=TN.z+1.6+(i%2)*1.3;putC(c,bid==='factory2'?TN.x-2.6+i*1.3:x,bid==='factory2'?TN.z-.4+(i%2)*.7:z,{expr:i%2?'sad':'worried',step:Math.sin(t*3+i)*.35,armL:[2.5,1.6],armR:[2.5,1.6],handL:'open',handR:'open',look:i%2?1:-1},t)});
    for(let i=0;i<8;i++){const ph=(t*.15+i*.125)%1;FX.puff(V(TN.x-28+i*8,4+ph*2.5,TN.z+Math.sin(i)*2),2+ph*2,.18*(1-ph),'#8a8478')}}
  // Saturn V on the pad by day: the chief designer at its foot
  if(bid==='arch')putC(sci[3],LP.x-9,LP.z+21,{expr:'smirk',look:1},t,8.2);
  
  // moon
  if(bid==='moon'){putC(astro[0],MN.x+2.6,MN.z-1,{expr:'grin',armR:[1.4,.3],handR:'open',look:-1,bob:Math.round(Math.abs(Math.sin(t*2.4))*-10)},t,.3+Math.abs(Math.sin(t*2.4))*.25);putC(astro[1],MN.x-3,MN.z,{expr:'smirk',look:1},t,.3)}
  pop3D(Y.y69,t,A('1969'),[MN.x,7,MN.z-6],4,0,bid==='moon');
  
  // balance: many candles left (made), fewer right (hit) — tilts toward the makers
  {const on=['scale1','scale2'].includes(bid);bal.visible=on||bid==='debt';bal.userData.setTilt(on?-lerp(0,.32,smoother(clamp((t-A('dan',1)-.4)/1.6)))-(bid==='scale2'?.06*Math.exp(-Math.max(0,t-T_X2)*4)*Math.sin(Math.max(0,t-T_X2)*20):0):0)}
  pop3D(Y.x2,t,T_X2,[DT.x+.32,1.55,DT.z],.42,0,bid==='scale2');
  satM.visible=shT.visible=sheet.visible=bid==='final2';if(bid==='final2'){shT.scale.setScalar(Math.max(.01,smoother(clamp((t-A('masa',2)+.2)/.9))))}
  // Opa (serious: no jokes, no wink)
  const ST={nazi:'stern',h3:'stern',q:{expr:'stern',armR:[1.4,.5],handR:'open',armL:[.25,.2],handL:'baton',look:-1},debt:t<A('kok')?'worried':{expr:'stern',armR:[1.5,.4],handR:'point',armL:[.25,.2],handL:'baton',look:-1},scale1:'point',final2:'sad'};
  hostDo(t,shS,HOST_SHOTS.includes(sid),ST[sid]||'stern',false);
