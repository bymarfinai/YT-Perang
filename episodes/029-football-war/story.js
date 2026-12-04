// 029 — Football War (Honduras vs El Salvador, 1969). Tone: light hook, respectful about the victims (no graphic violence).
// palet: hijau rumput · langit senja oranye · biru (El Salvador) / putih (Honduras) · navy-merah Opa
//@@SET
CINE={light:{sun:1.6,hemi:.5,fill:.85,el:[10,24],exp:1.1},bloom:{amt:.45,th:1},grade:{split:.5,warm:.55,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.5,cool:.3},flash:'#ffe2b0',noHookFlash:true};
DIRECT={antic:true,eye:1};
ENVOPT={particles:'leaves',birds:6,wind:1,indoor:[[-120,0,9]],clouds:false};
TOWN.forEach(o=>o.visible=false);
makeGround({kind:'grass',amp:1,hill:14,pads:[[0,-30,98],[160,0,48],[-120,0,16]],flatZ:[[8,6,115,205]],tufts:1400,rocks:30,seed:29});
const fitText=(g,txt,max,size,font='900')=>{g.font=`${font} ${size}px Poppins, Arial`;const w=g.measureText(txt).width;if(w>max)g.font=`${font} ${Math.floor(size*max/w)}px Poppins, Arial`};
// ================= STADIUM (pitch centre PC, long axis x) =================
const PC=V(0,0,-40);
{const c=document.createElement('canvas');c.width=1100;c.height=720;const g=c.getContext('2d');
 for(let i=0;i<14;i++){g.fillStyle=i%2?'#4f8a3a':'#5b9a43';g.fillRect(i*1100/14,0,1100/14+1,720)}
 const S=10,ox=25,oy=20;g.strokeStyle='rgba(255,255,255,.92)';g.lineWidth=4;const R=(x,y,w,h)=>g.strokeRect(ox+x*S,oy+y*S,w*S,h*S);
 R(0,0,105,68);g.beginPath();g.moveTo(ox+52.5*S,oy);g.lineTo(ox+52.5*S,oy+68*S);g.stroke();g.beginPath();g.arc(ox+52.5*S,oy+34*S,9.15*S,0,7);g.stroke();
 R(0,13.85,16.5,40.3);R(88.5,13.85,16.5,40.3);R(0,24.85,5.5,18.3);R(99.5,24.85,5.5,18.3);
 g.beginPath();g.arc(ox+11*S,oy+34*S,9.15*S,-.93,.93);g.stroke();g.beginPath();g.arc(ox+94*S,oy+34*S,9.15*S,Math.PI-.93,Math.PI+.93);g.stroke();
 g.fillStyle='#fff';[[52.5,34],[11,34],[94,34]].forEach(([x,y])=>{g.beginPath();g.arc(ox+x*S,oy+y*S,4,0,7);g.fill()});
 const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;
 const p=mesh(new THREE.PlaneGeometry(110,72).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:tx,roughness:.95}),false,true);p.position.set(PC.x,.04,PC.z);scene.add(p);
 const trk=mesh(new THREE.PlaneGeometry(132,100).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#a4623e',roughness:.95}),false,true);trk.position.set(PC.x,.02,PC.z);scene.add(trk)}
// goals with nets (net back panel bulges on a goal)
const netTex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=2.5;for(let i=0;i<=128;i+=16){g.beginPath();g.moveTo(i,0);g.lineTo(i,128);g.moveTo(0,i);g.lineTo(128,i);g.stroke()}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(9,4);return t})();
function goal(x,dir){const g=new THREE.Group(),w=new THREE.MeshStandardMaterial({color:'#f6f6f2',roughness:.35}),nm=new THREE.MeshStandardMaterial({map:netTex,transparent:true,alphaTest:.3,side:THREE.DoubleSide,roughness:.9});
  [-3.66,3.66].forEach(z=>{g.add(mesh(new THREE.CylinderGeometry(.06,.06,2.44,10).translate(0,1.22,z),w));g.add(mesh(new THREE.CylinderGeometry(.03,.03,2.6,6).rotateZ(dir*.75).translate(dir*.9,1.2,z),w))});
  g.add(mesh(new THREE.CylinderGeometry(.06,.06,7.44,10).rotateX(Math.PI/2).translate(0,2.44,0),w));
  const back=mesh(new THREE.PlaneGeometry(7.32,2.44).rotateY(Math.PI/2).translate(dir*1.8,1.22,0),nm,false,false);g.add(back);
  g.add(mesh(new THREE.PlaneGeometry(1.8,7.32).rotateX(-Math.PI/2).rotateY(0).translate(dir*.9,2.4,0),nm,false,false));
  [-3.66,3.66].forEach(z=>g.add(mesh(new THREE.PlaneGeometry(1.8,2.44).translate(dir*.9,1.22,z),nm,false,false)));
  g.position.set(PC.x+x,0,PC.z);g.userData.back=back;scene.add(g);return g}
const GL=goal(-52.5,-1),GR=goal(52.5,1);
// stands with an instanced crowd (shirts in mixed colours); crowdJump() bounces them on goals
const conc=new THREE.MeshStandardMaterial({map:rep(TX.plaster,10,1),color:'#bdb6a8',roughness:.9});
const SH=['#c0302f','#2f62b8','#f4f2ec','#e3bf55','#3a7a4a','#e88a2a','#7a4a8a','#2a2a2a','#f2f2f2','#2f62b8','#f4f2ec'];
function stand(cx,cz,len,rows,ry,seed){const g=new THREE.Group(),r=rng(seed),P=[];
  for(let i=0;i<rows;i++){const h=.9+i*.62;g.add(mesh(new THREE.BoxGeometry(len,h,1.4).translate(0,h/2,-i*1.4),conc));for(let x=-len/2+.4;x<len/2-.3;x+=.62)if(r()<.88)P.push([x+(r()-.5)*.12,h,-i*1.4-.2,r()*6.28])}
  g.add(mesh(new THREE.BoxGeometry(len,1.3,.25).translate(0,.65,.75),new THREE.MeshStandardMaterial({color:'#2f62b8',roughness:.7})));
  const body=new THREE.InstancedMesh(new THREE.BoxGeometry(.44,.52,.3).translate(0,.26,0),new THREE.MeshStandardMaterial({roughness:.9}),P.length),head=new THREE.InstancedMesh(new THREE.SphereGeometry(.15,8,6).translate(0,.68,0),new THREE.MeshStandardMaterial({color:'#efe7da',roughness:.8}),P.length);
  const m=new THREE.Matrix4(),col=new THREE.Color();P.forEach(([x,y,z],i)=>{m.makeTranslation(x,y,z);body.setMatrixAt(i,m);head.setMatrixAt(i,m);body.setColorAt(i,col.set(SH[(r()*SH.length)|0]))});
  [body,head].forEach(im=>{im.receiveShadow=true;g.add(im)});g.userData={body,head,P};g.position.set(cx,0,cz);g.rotation.y=ry;scene.add(g);return g}
const STANDS=[stand(0,-78,150,16,0,1),stand(-62,-40,76,14,Math.PI/2,2),stand(62,-40,76,14,-Math.PI/2,3),stand(0,22,150,10,Math.PI,4)];
const _cm=new THREE.Matrix4();function crowdJump(t,amp){STANDS.forEach(s=>{const {body,head,P}=s.userData;for(let i=0;i<P.length;i++){const [x,y,z,ph]=P[i];_cm.makeTranslation(x,y+Math.max(0,Math.sin(t*9+ph))*amp*.3,z);body.setMatrixAt(i,_cm);head.setMatrixAt(i,_cm)}body.instanceMatrix.needsUpdate=head.instanceMatrix.needsUpdate=true});crowdJump.on=amp>0}
// floodlight towers
const FL=[[-60,-80],[60,-80],[-60,0],[60,0]].map(([x,z])=>{const g=new THREE.Group(),st=new THREE.MeshStandardMaterial({color:'#7a7a78',roughness:.6,metalness:.4});
  g.add(mesh(new THREE.CylinderGeometry(.35,.7,30,8).translate(0,15,0),st));g.add(mesh(new THREE.BoxGeometry(6.4,4,.5).translate(0,31,-.2),st));
  const lm=new THREE.MeshStandardMaterial({color:'#fff8e0',emissive:'#fff2c8',emissiveIntensity:0});for(let i=0;i<3;i++)for(let j=0;j<4;j++)g.add(mesh(new THREE.BoxGeometry(1.2,.9,.12).translate(-2.25+j*1.5,29.8+i*1.1,.1),lm,false,false));
  g.position.set(x,0,z);g.lookAt(PC.x,0,PC.z);g.userData.lm=lm;scene.add(g);return g});
// scoreboard on the far stand (canvas, repainted per shot)
const sbc=document.createElement('canvas');sbc.width=1024;sbc.height=400;const sbg=sbc.getContext('2d'),sbt=new THREE.CanvasTexture(sbc);sbt.colorSpace=THREE.SRGBColorSpace;let sbKey='';
function sbPaint(L){const k=L.join('|');if(k===sbKey)return;sbKey=k;sbg.fillStyle='#14161a';sbg.fillRect(0,0,1024,400);sbg.strokeStyle='#e3bf55';sbg.lineWidth=10;sbg.strokeRect(10,10,1004,380);sbg.textAlign='center';
  sbg.fillStyle='#ffd21f';fitText(sbg,L[0],960,64);sbg.fillText(L[0],512,96);sbg.fillStyle='#f4f2ec';fitText(sbg,L[1],960,128);sbg.fillText(L[1],512,246);fitText(sbg,L[2]||'',960,52,'700');sbg.fillText(L[2]||'',512,345);sbt.needsUpdate=true}
const SB=new THREE.Group();{const fr=new THREE.MeshStandardMaterial({color:'#2a2a2c',roughness:.6});SB.add(mesh(new THREE.BoxGeometry(22,9,1.2).translate(0,0,-.65),fr));SB.add(mesh(new THREE.PlaneGeometry(20.6,8.1),new THREE.MeshBasicMaterial({map:sbt,toneMapped:false}),false,false));
  [-8,8].forEach(x=>SB.add(mesh(new THREE.BoxGeometry(.7,14,.7).translate(x,-10,-.9),fr)))}
SB.position.set(PC.x,17,PC.z-61);scene.add(SB);sbPaint(['1969','HONDURAS · EL SALVADOR','PRA-PIALA DUNIA']);
// the ball (1970-style black pentagons)
const ballTex=(()=>{const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d');g.fillStyle='#f6f4ee';g.fillRect(0,0,512,256);g.fillStyle='#1b1519';
  [[64,52],[192,52],[320,52],[448,52],[0,128],[128,128],[256,128],[384,128],[512,128],[64,204],[192,204],[320,204],[448,204]].forEach(([x,y])=>{g.beginPath();for(let k=0;k<5;k++){const a=k/5*Math.PI*2-Math.PI/2;g.lineTo(x+Math.cos(a)*24,y+Math.sin(a)*24*(1-.35*Math.abs(y-128)/128))}g.closePath();g.fill()});
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t})();
const makeBall=(r=.11)=>mesh(new THREE.SphereGeometry(r,24,16),new THREE.MeshStandardMaterial({map:ballTex,roughness:.45}));
const ball=makeBall();scene.add(ball);
// two generic piston fighters (no markings)
const PL=[PK.plane({body:'#6a6e5a',trim:'#c8c0a8'}),PK.plane({body:'#5e6a74',trim:'#c8c0a8'})];PL.forEach(p=>{p.visible=false;scene.add(p)});
// ================= HONDURAS FARMLAND (FA) =================
const FA=V(160,0,0);
{const rd=mesh(new THREE.PlaneGeometry(90,5).rotateX(-Math.PI/2),M(rep(TX.road,18,1),'#a8865a'),false,true);rd.position.set(FA.x,.04,FA.z+8);scene.add(rd)}
const corn=new THREE.Group();{const st=new THREE.MeshStandardMaterial({color:'#8aa04a',roughness:.85}),lf=new THREE.MeshStandardMaterial({color:'#6f9238',roughness:.85,side:THREE.DoubleSide}),tas=new THREE.MeshStandardMaterial({color:'#d8c27a',roughness:.9});
  corn.add(mesh(new THREE.CylinderGeometry(.025,.035,2.1,5).translate(0,1.05,0),st));for(let i=0;i<5;i++){const l=mesh(new THREE.PlaneGeometry(.12,.95).translate(0,.47,0),lf);l.position.y=.45+i*.32;l.rotation.set(.95,i*2.4,0);corn.add(l)}
  corn.add(mesh(new THREE.ConeGeometry(.06,.3,5).translate(0,2.25,0),tas));const cob=mesh(new THREE.CylinderGeometry(.035,.03,.22,6),new THREE.MeshStandardMaterial({color:'#c9b25a'}));cob.position.set(.05,1.2,0);cob.rotation.z=-.4;corn.add(cob);corn.userData.wind=2.3}
{const L=[],r=rng(291);for(let row=0;row<20;row++)for(let k=0;k<46;k++){const x=FA.x-30+k*1.25+(r()-.5)*.3,z=FA.z-22+row*1.05;if(Math.abs(x-FA.x)<2.6&&z>FA.z-7)continue;if(z>FA.z+3.6)continue;if(r()<.06)continue;L.push([x,0,z,r()*6,.85+r()*.3])}scatter(corn,L)}
const HOUSES=[[-14,-3,0,'adobe'],[13,-2,0,'adobe2'],[-22,15,Math.PI,'adobe2'],[4,15,Math.PI,'adobe'],[20,14,Math.PI,'adobe']].map(([dx,dz,ry,k],i)=>{const h=formaActor(k==='adobe'?'fasad-adobe':'fasad-adobe2',{seed:290+i,lit:.15});h.position.set(FA.x+dx,0,FA.z+dz);h.rotation.y=ry;scene.add(h);return h});
[[-30,-28],[26,-30],[40,6],[-38,10],[34,26],[-10,30],[8,-34]].forEach(([dx,dz],i)=>{const tr=i%2?PK.palm(8+i%3):PK.jungleTree(9+i%3);tr.position.set(FA.x+dx,0,FA.z+dz);scene.add(tr)});
const notice=new THREE.Group();{notice.add(mesh(new THREE.BoxGeometry(.12,2.1,.12).translate(0,1.05,0),new THREE.MeshStandardMaterial({map:rep(TX.wood,1,2),color:'#7a5a3a'})));
  const c=document.createElement('canvas');c.width=360;c.height=480;const g=c.getContext('2d');g.fillStyle='#efe6cc';g.fillRect(0,0,360,480);g.fillStyle='#1b1519';g.textAlign='center';g.font='900 40px Georgia, serif';g.fillText('PENGUMUMAN',180,64);g.fillRect(30,80,300,5);
  g.font='900 42px Georgia, serif';['TANAH INI','DIAMBIL','NEGARA'].forEach((s,i)=>g.fillText(s,180,160+i*58));for(let i=0;i<4;i++){g.fillStyle='#8a826e';g.fillRect(50,350+i*22,250,8)}g.strokeStyle='#c0302f';g.lineWidth=6;g.beginPath();g.arc(280,420,36,0,7);g.stroke();
  const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;const pp=mesh(new THREE.PlaneGeometry(.6,.8),new THREE.MeshStandardMaterial({map:tx,roughness:.9}),false,false);pp.position.set(0,1.45,.07);notice.add(pp);notice.userData.p=pp}
notice.position.set(FA.x+3.6,0,FA.z+4.6);scene.add(notice);
const cart=new THREE.Group();barang('gerobak',{parent:cart,seed:292});barang('karung',{parent:cart,pos:[0,.62,.1],seed:293});barang('karung-rebah',{parent:cart,pos:[.25,.66,-.2],ry:.6,seed:294});scene.add(cart);
// ================= OAS ROOM (RM) =================
const RM=V(-120,0,0);makeRoom({pos:RM,w:14,d:11,h:5,wall:'#d8d2c2',wains:'#4a3a2e',floor:'#5a4a3a',lampCol:'#fff2dc',kit:'mr-029-0'});
const mtab=formaActor('perabot-meja-rapat',{seed:295});mtab.position.set(RM.x,0,RM.z-1.6);scene.add(mtab);
const gav=PK.gavel();gav.scale.setScalar(.4);gav.position.set(RM.x-.2,.78,RM.z-.9);scene.add(gav);
const pdesk=PK.desk();pdesk.position.set(RM.x+4.3,0,RM.z-3.3);scene.add(pdesk);
const PH=[-.45,.5].map((dx,i)=>{const p=formaActor('perabot-telepon',{seed:296+i});p.position.set(RM.x+4.3+dx,.79,RM.z-3.25);p.rotation.y=i?-.35:.35;scene.add(p);return p});
const cordM=new THREE.MeshStandardMaterial({color:'#1b1519',roughness:.6});
const CORD=[0,1].map(i=>{const g=new THREE.Group(),m=mesh(new THREE.CylinderGeometry(.006,.006,.46,6).rotateZ(Math.PI/2).translate(i?-.23:.23,0,0),cordM,false,false);g.add(m);g.position.set(RM.x+4.3+(i?.5:-.45),.86,RM.z-3.2);scene.add(g);return g});
const scis=new THREE.Group();{const bl=new THREE.MeshStandardMaterial({color:'#c8ccd0',metalness:.8,roughness:.25}),hd=new THREE.MeshStandardMaterial({color:'#c0302f',roughness:.5});
  scis.userData.b=[-1,1].map(k=>{const g=new THREE.Group();g.add(mesh(new THREE.BoxGeometry(.2,.006,.022).translate(.1,0,0),bl,false,false));g.add(mesh(new THREE.TorusGeometry(.03,.008,6,14).rotateX(Math.PI/2).translate(-.05,0,0),hd,false,false));scis.add(g);return g})}
scis.position.set(RM.x+4.33,.92,RM.z-3.12);scis.rotation.y=Math.PI/2;scene.add(scis);
// ================= Opa's sideline display desk (DT): map maquette / gasoline-house analogy / ball =================
const DT=V(3.65,0,7.9),HTOP=.795;const dsk=PK.desk();dsk.position.copy(DT);scene.add(dsk);
const mapG=new THREE.Group();mapG.position.set(DT.x+.1,HTOP,DT.z+.02);scene.add(mapG);
{const c=document.createElement('canvas');c.width=900;c.height=560;const g=c.getContext('2d');g.fillStyle='#3a6f8a';g.fillRect(0,0,900,560);
  const blob=(pts,col)=>{g.fillStyle=col;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();g.strokeStyle='#1b1519';g.lineWidth=4;g.stroke()};
  blob([[0,120],[180,90],[300,60],[520,40],[700,70],[880,60],[900,140],[860,230],[760,300],[640,330],[560,300],[470,380],[420,360],[360,300],[260,250],[120,250],[0,240]],'#b9ad7a');   /* Honduras + neighbours north */
  blob([[180,250],[262,252],[360,300],[420,362],[400,430],[330,440],[240,400],[170,330]],'#d8b86a');   /* El Salvador on the Pacific */
  blob([[420,362],[470,382],[560,302],[640,332],[600,470],[470,520],[400,430]],'#a99e70');
  g.fillStyle='#1b1519';g.textAlign='center';g.font='900 54px Poppins, Arial';g.fillText('HONDURAS',560,190);g.font='900 34px Poppins, Arial';g.fillText('EL SALVADOR',290,355);g.font='italic 700 28px Georgia, serif';g.fillStyle='#d8eef8';g.fillText('Samudra Pasifik',230,520);g.fillText('Laut Karibia',720,30);
  const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;mapG.add(mesh(new THREE.BoxGeometry(1.2,.012,.75).translate(0,.006,0),[0,1,2,3,4,5].map(i=>i===2?new THREE.MeshStandardMaterial({map:tx,roughness:.85}):new THREE.MeshStandardMaterial({color:'#5a4a36'}))))}
const MIG=[[-.29,.06,.06,-.1],[-.22,.12,.18,-.04],[-.17,.02,.02,-.2],[-.3,.12,-.08,-.12],[-.12,.08,.26,-.14]].map(([x0,z0,x1,z1],i)=>{const c=new THREE.QuadraticBezierCurve3(V(x0,.02,z0),V((x0+x1)/2,.09,(z0+z1)/2),V(x1,.02,z1));
  const tube=mesh(new THREE.TubeGeometry(c,30,.006,6,false),new THREE.MeshBasicMaterial({color:'#ffd21f',toneMapped:false}),false,false);mapG.add(tube);
  const ppl=[0,1,2].map(k=>{const p=mesh(new THREE.CylinderGeometry(.008,.01,.035,6).translate(0,.017,0),new THREE.MeshStandardMaterial({color:'#2f62b8'}),false,false);mapG.add(p);return p});return {c,tube,ppl}});
const ANA=new THREE.Group();scene.add(ANA);
const miniH=formaActor('fasad-adobe',{seed:299});miniH.scale.setScalar(.07);miniH.position.set(DT.x+.32,HTOP,DT.z-.08);ANA.add(miniH);
[[.06,.12],[.1,-.2],[.5,.16],[.58,-.18]].forEach(([dx,dz],i)=>barang('jerigen',{parent:ANA,pos:[DT.x+dx,HTOP,DT.z+dz],ry:i*.9,s:.16,seed:300+i}));
const match=new THREE.Group();{match.add(mesh(new THREE.BoxGeometry(.014,.32,.014).translate(0,.16,0),new THREE.MeshStandardMaterial({color:'#e8d2a0',roughness:.8})));match.add(mesh(new THREE.SphereGeometry(.017,10,8).scale(1,1.4,1).translate(0,.33,0),new THREE.MeshStandardMaterial({color:'#8a1f22',roughness:.7})))}
const flame=mesh(new THREE.ConeGeometry(.032,.12,10).translate(0,.06,0),new THREE.MeshBasicMaterial({color:'#ffb43a',transparent:true,opacity:.9,toneMapped:false,blending:THREE.AdditiveBlending,depthWrite:false}),false,false);flame.layers.set(L_FX);flame.position.y=.34;match.add(flame);
const fL=new THREE.PointLight('#ffb050',0,3,1.6);fL.position.y=.4;match.add(fL);ANA.add(match);
const ball2=makeBall(.11);scene.add(ball2);
// ================= people, 3D text, counter =================
const tA=[...Array(6)].map(()=>{const c=charCard('fbA',1.8);scene.add(c);return c}),tB=[...Array(6)].map(()=>{const c=charCard('fbB',1.8);scene.add(c);return c});
const farmers=[...Array(5)].map((_,i)=>{const c=charCard(i===4?'lady':'farmer',1.76);scene.add(c);return c}),troops=[...Array(5)].map(()=>{const c=charCard('gi',1.8);scene.add(c);return c});
const deleg=[...Array(4)].map((_,i)=>{const c=charCard(i===1?'scholar':'suit',1.8);scene.add(c);return c}),offi=charCard('officer',1.82);scene.add(offi);
const FX=fxPool(40);
Object.assign(Y,{y69:makeYear('1969'),jam:makeYear('100 JAM'),hn:makeYear('HONDURAS'),sv:makeYear('EL SALVADOR'),wc:makeYear('PIALA DUNIA 1970'),p300:makeYear('± 300.000'),s32:makeYear('3 – 2'),korek:makeYear('KOREKNYA?'),gol0:makeYear('0 GOL'),eq:makeYear('BOLA = KOREK')});
function makeCounter(){const grp=new THREE.Group(),c=document.createElement('canvas');c.width=1024;c.height=360;const g=c.getContext('2d'),tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;let last='';
  grp.userData.set=txt=>{if(txt===last)return;last=txt;g.clearRect(0,0,1024,360);fitText(g,txt,930,280);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=26;g.strokeStyle='#0b0b0b';g.strokeText(txt,512,190);g.fillStyle='#ffffff';g.fillText(txt,512,190);tex.needsUpdate=true};
  const N=14,w=5.2,h=w*360/1024;for(let i=0;i<N;i++){const front=i===N-1;const col=front?'#ffd21f':new THREE.Color('#c48a00').lerp(new THREE.Color('#6b4300'),1-i/N);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,color:col,transparent:true,alphaTest:.4,toneMapped:false,fog:false,side:THREE.DoubleSide}));m.position.z=i*.028;m.layers.set(L_CARD);grp.add(m)}
  grp.visible=false;scene.add(grp);return grp}
const CNT=makeCounter();CNT.userData.set('JAM 0');
makeMist([{c:V(0,0,-160),r:[220,40],n:18,s:[30,60],y:[2,10],op:.22},{c:V(FA.x,0,FA.z-70),r:[120,40],n:14,s:[30,50],y:[1,7],op:.3}],{seed:29});
//@@STORY
MUSIC_MODE='march';PRESET_B='golden';
const PROPER=new Set(['honduras','el','salvador','meksiko','amerika','piala','dunia']);
const FIX={};
const t_hookEnd=A('pernah',2);
/* EXPOSURE SHEET (DIRECT) — id | Aksi | Suara | Kamera | Subjek (titik terang) | Momen puncak
   h1     | striker ancang-ancang → tendang bola melambung, pesawat melintas langit | sorak + tendangan + whoosh + mesin baling | rendah di bola → tilt ikut bola | bola | tendangan (0,5 s)
   h2     | dua pesawat menyambar rendah di atas tribun, penonton kaget | mesin baling + sorak berubah ricuh | wide dari tribun dekat | pesawat | lintasan terendah
   h3     | Opa pop-in, gestur hook, "100 JAM" muncul | pop + timpani | hostCam + kartu | Opa | "seratus"
   y69    | stadion senja, papan skor, angka 1969 | timpani + bed penonton | crane tinggi meluncur | angka 1969 | "1969"
   teams  | dua tim berbaris, label negara muncul | langkah + pop ×2 | dolly-in rendah | barisan | nama negara
   ticket | teks PIALA DUNIA 1970 di atas lapangan | sorak + pop | low angle | teks | "tiket"
   q      | Opa bertanya (telapak terbuka) lalu "bukan" (jari menolak) | pop + swish | hostCam | Opa | "bukan"
   map    | maket peta: panah migrasi + orang-orang kecil berjalan, "± 300.000" | pena + timpani | iso di meja | panah | "ratusan ribu"
   farm   | petani mencangkul jagung di depan rumah adobe | cangkul + burung | dolly rendah | petani | ayunan cangkul
   law    | petugas memaku pengumuman di tiang | palu ×2 + kertas | close-up miring | kertas | "aturan"
   evict  | gerobak + keluarga berjalan pergi | derit roda + langkah pelan | belakang, rendah | gerobak | "pulang"
   heat   | tribun berguncang, dua pemain saling tatap | gemuruh penonton + detak jantung | dari lapangan ke tribun | penonton | "panas"
   meet   | dua kapten berhadapan, bola di titik tengah | peluit | samping | bola | "lapangan"
   match3 | sundulan/tendangan → gol, jaring menggembung, kiper melompat | tendangan + jaring + sorak | belakang gawang | jaring | "menang"
   cut    | dua telepon tersambung kabel, gunting memotong | dering + gunting | close-up meja | kabel | "diputus"
   war1   | pesawat menyambar ke arah kamera di atas ladang | mesin baling + whoosh | rendah di jagung, tilt | pesawat | lewat atas kamera
   war2   | tentara berjalan di jalan desa, penghitung JAM mulai | langkah barisan + tik | dolly samping | penghitung | "nyerbu"
   lucky  | Opa menunjuk penghitung yang terus naik | pop + tik | hostCam + kartu | Opa | "untungnya"
   oas    | delegasi rapat, ketua mengetuk palu, penghitung berhenti 100 | palu + beep | wide ruang rapat | palu | "gencatan"
   sial   | keluarga mengungsi di jalan senja | angin + langkah + derit | statis rendah | keluarga | "korban" (tenang)
   sial2  | wide desa kosong, "± 300.000" | angin | crane tinggi | angka | "ratusan ribu"
   game1  | rumah mini + jeriken bensin di meja, Opa menjelaskan | pop + cairan | XCAM | rumah | "bensin"
   game2  | korek diangkat, digesek, menyala | gesekan + whoosh api | close-up | api | "korek"
   game3  | Opa menunjuk korek, "KOREKNYA?" | pop | XCAM | korek | "disalahin"
   wc70   | stadion malam 1970, papan skor KALAH ×3 | sorak pelan + timpani | crane naik ke papan | papan skor | "kalah"
   zero   | pemain biru tertunduk, "0 GOL" | timpani rendah | rendah | angka | "gol"
   final1 | Opa di pinggir lapangan senja | swish | hostCam | Opa | "bola"
   final2 | bola diletakkan di samping korek, "BOLA = KOREK" | pop | XCAM | bola | "bolanya"
   final3 | LOOP: bola di titik tengah (komposisi = frame pertama hook), Opa wink | tendangan pelan + sorak | rendah di bola | bola | akhir = awal */
const S=[[0,'h1'],[A('abis'),'h2'],[A('eh'),'h3'],[A('pernah',2),'y69'],[A('honduras',1),'teams'],[A('rebutan'),'ticket'],[A('tau'),'q'],
  [A('udah',1),'map'],[A('garap'),'farm'],[A('terus',1),'law'],[A('tanahnya'),'evict'],[A('suasananya'),'heat'],[A('nah'),'meet'],[A('pertandingan'),'match3'],[A('hari'),'cut'],
  [A('gak',2),'war1'],[A('tentara'),'war2'],[A('untungnya'),'lucky'],[A('empat'),'oas'],[A('sialnya'),'sial'],[A('ratusan',2),'sial2'],
  [A('bayangin'),'game1'],[A('terus',2),'game2'],[A('yang',3),'game3'],[A('terus',3),'wc70'],[A('kalah'),'zero'],[A('perangnya',2),'final1'],[A('padahal'),'final2'],[A('cuma',2),'final3'],[END+5,'end']];
const HOST_SHOTS=['h3','q','lucky','game1','game3','final1','final2','final3'];
const GLIDE={};
CAP_HIDE.push([A('seratus'),A('jam',1,true)],[A('tahun',1),A('1969',1,true)],[A('ratusan',2),A('ribu',2,true)]);
const DIPS=[[A('pernah',2),'#0b0d14',.25],[A('terus',3),'#0b0d14',.25]];
const IRIS=[[A('bayangin'),.5],[A('perangnya',2),.5]];
const FLASHES=[];
const T_KICK=.5,T_GOAL=A('menang'),T_CUT=A('diputus'),T_WAR=A('nyerbu'),T_CF=A('gencatan'),T_LIT=A('korek',1);
const IMPACTS=[[T_KICK,.05],[A('seratus'),.05],[A('1969'),.04],[A('aturan'),.05],[T_GOAL,.06],[T_CUT,.05],[T_WAR,.05],[T_CF,.06],[T_LIT,.04],[A('gol'),.05],[A('bolanya'),.04]];
const ballHook=t=>{const u=Math.max(0,t-T_KICK);return V(PC.x+.05*u,.11+16*u-5*u*u,PC.z-22*u)};
const NIGHTY=['wc70','zero'];
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'golden',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};
  const XC=()=>{r.pos=P3([3.05,1.8,12.9],[3.05,1.78,12.5],sp);r.look=V(3.05,1.55,8.2);r.fov=40;r.focus=V(DT.x+.3,1,DT.z);r.fstop=2.4};
  switch(s.id){
    case 'h1': {O(PC,[.6,.32,5.6],[.5,.36,5.3],[0,.3,0]);const b=ballHook(Math.min(t,2.6));if(t>T_KICK)r.look.lerp(b,smoother(clamp((t-T_KICK)/.5)));r.fov=46;r.creep=0;r.roll=-3;r.focus=t<T_KICK?V(PC.x,.2,PC.z):b;r.eye=r.focus}break;
    case 'h2': r.pos=P3([-22,15,24],[-18,14,21],sp);r.look=V(0,9,-62);r.pos.add(CAM.shake(t,.05,1.1,5));r.fov=50;r.creep=0;r.roll=4;break;
    case 'y69': r.pos=P3([-26,18,26],[-19,15.5,22],sp);r.look=V(0,6,-64);r.fov=48;r.creep=0;break;
    case 'teams': O(PC,[-8.5,1.6,7.5],[-7.6,1.6,6.6],[0,1.3,0]);r.fov=42;r.focus=V(PC.x,1.3,PC.z);break;
    case 'ticket': O(PC,[3,.9,9],[2,1.1,7.8],[0,5.2,-4]);r.fov=48;r.creep=0;r.eye=V(PC.x,6,PC.z-4);break;
    case 'map': {const L=V(DT.x+.1,HTOP+.02,DT.z+.02);r.pos=CAM.iso(L,lerp(-18,-8,sp),lerp(42,36,sp),lerp(1.15,.98,sp));r.look=L;r.fov=9;r.focus=L;r.fstop=2.8;r.eye=V(DT.x+.05,HTOP,DT.z)}break;
    case 'farm': O(FA,[-7,1.5,9],[-6,1.55,7.6],[-1,1.3,-3]);r.pb='day';r.fov=44;break;
    case 'law': O(FA,[6.5,1.6,7.8],[5.9,1.6,7.0],[3.6,1.45,4.6]);r.pb='day';r.fov=38;r.roll=-3;r.focus=V(FA.x+3.6,1.45,FA.z+4.6);r.eye=r.focus;break;
    case 'evict': O(FA,[-6,1.5,13.2],[-5.4,1.5,12.6],[4,1.2,7.6]);r.pb='golden';r.fov=42;r.creep=.001;break;
    case 'heat': r.pos=P3([8,1.6,-12],[7,2.1,-13],sp);r.look=V(6,6.5,-90);r.pb='dusk';r.fill=1.3;r.fov=40;r.creep=0;r.roll=-4;break;
    case 'meet': O(PC,[.4,1.3,5.2],[.3,1.35,4.4],[0,1.1,0]);r.pb='dusk';r.fill=1.3;r.fov=40;r.focus=V(PC.x,.5,PC.z);break;
    case 'match3': r.pos=P3([57.5,1.7,-31.5],[56.8,1.7,-32.3],sp);r.look=V(47,1.1,-39.6);r.pb='golden';r.fov=44;r.creep=0;r.focus=V(PC.x+52.4,1.2,PC.z);r.eye=t<T_GOAL-.6?V(PC.x+45,1,PC.z+.6):V(PC.x+52.6,1.3,PC.z-.6);break;
    case 'cut': O(RM,[4.95,1.3,-1.7],[4.7,1.25,-2.25],[4.3,.88,-3.25]);r.preset=.55;r.fill=1.5;r.fov=40;r.focus=V(RM.x+4.33,.9,RM.z-3.15);r.fstop=4;r.fill=1.8;r.eye=r.focus;break;
    case 'war1': O(FA,[0,1.15,11],[0,1.2,10.4],[0,6,-12]);r.pb='day';r.fov=50;r.creep=0;r.pos.add(CAM.shake(t,.03,1,4));{const k=seg(t,s.t0,s.t1);r.eye=PL[0].position.clone()}break;
    case 'war2': O(FA,[-9,1.5,13.5],[-8.2,1.55,13],[0,2,6]);r.pb='day';r.fov=44;break;
    case 'oas': O(RM,[0,2.4,5],[0,2.3,4.4],[0,1.2,-1.8]);r.preset=.55;r.fill=1.5;r.fov=44;r.focus=V(RM.x-.2,1,RM.z-1);r.eye=t>T_CF-.4?V(RM.x-.2,.95,RM.z-.9):V(RM.x,3.2,RM.z-5);break;
    case 'sial': O(FA,[16,1.3,10.6],[15.5,1.35,10.2],[0,1.4,8]);r.pb='dusk';r.fill=1.3;r.fov=40;r.creep=.0008;break;
    case 'sial2': O(FA,[12,6,22],[9,6.5,20],[-3,1.5,6]);r.pb='dusk';r.fill=1.3;r.fov=46;r.creep=0;break;
    case 'game1': case 'game3': case 'final2': XC();r.pb=s.id==='final2'?'dusk':'golden';break;
    case 'game2': r.pos=P3([DT.x+.05,1.3,DT.z+1.35],[DT.x+.02,1.24,DT.z+1.15],sp);r.look=V(DT.x+.05,.95,DT.z+.05);r.fov=36;r.focus=V(DT.x+.1,1,DT.z+.15);r.fstop=2.8;r.eye=r.focus;r.pb='golden';r.fill=1.4;break;
    case 'wc70': r.pos=P3([0,1.8,-20],[0,2.5,-26],sp);r.look=V(0,15,-101);r.pb='night';r.fill=1.6;r.fov=44;r.creep=0;r.eye=V(0,17,-101);break;
    case 'zero': O(PC,[-4,1.4,9],[-3.4,1.45,8],[0,1.3,1.5]);r.pb='night';r.fill=1.7;r.fov=42;r.focus=V(PC.x,1.3,PC.z+1.5);break;
    case 'final3': O(PC,[.3,.3,4.2],[.3,.3,4.15],[0,.25,0]);r.fov=46;r.creep=0;r.roll=-3;r.pb='dusk';r.fill=1.3;r.focus=V(PC.x,.2,PC.z);break;
    default: hostCam(r,O,['h3','lucky'].includes(s.id));r.pb=s.id==='final1'?'dusk':'golden';
  }
  r.pos.add(CAM.hand(t,r.pos,r.look,.003,s.i));
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.crowd(w,2.4,.9);S.steps(w+.05,2,.2,.5)}],[T_KICK,(S,w)=>{S.thud(w,.5);S.whoosh(w+.05)}],[1.15,(S,w)=>S.engineProp(w,2.2,.9)],[A('abis'),(S,w)=>{S.whoosh(w);S.crowd(w+.2,1.4,1)}],
  [A('eh'),(S,w)=>S.pop(w)],[A('seratus'),(S,w)=>S.timpani(w)],[A('1969'),(S,w)=>S.timpani(w)],[A('honduras',1),(S,w)=>{S.steps(w,6,.3,.5);S.pop(w+.1)}],[A('el',1),(S,w)=>S.pop(w)],
  [A('tiket'),(S,w)=>{S.pop(w);S.cheer(w+.1,1.2,.5)}],[A('tau'),(S,w)=>S.pop(w)],[A('bukan')-.05,(S,w)=>S.whoosh(w)],
  [A('udah',1)+.2,(S,w)=>S.pen(w,.8)],[A('ratusan',1),(S,w)=>S.timpani(w)],[A('garap'),(S,w)=>{S.dig(w,3,.7);S.dig(w+1,2,.6)}],
  [A('aturan')-.25,(S,w)=>S.thud(w,.5)],[A('aturan'),(S,w)=>{S.thud(w,.7);S.paper(w+.1,.5)}],[A('tanahnya'),(S,w)=>{S.creak(w,1.4);S.steps(w+.1,5,.45,.4)}],
  [A('suasananya'),(S,w)=>{S.crowd(w,1.8,1);S.heartbeat(w,1.6,.6)}],[A('lapangan'),(S,w)=>{S.beep(w,2600,.6);S.beep(w+.18,2600,.5)}],
  [T_GOAL-.55,(S,w)=>S.thud(w,.5)],[T_GOAL-.08,(S,w)=>S.whoosh(w)],[T_GOAL,(S,w)=>{S.thud(w,.35);S.cheer(w+.05,2.2,1)}],[A('tiga-dua'),(S,w)=>S.pop(w)],
  [A('hari'),(S,w)=>{S.beep(w,1400,.4);S.beep(w+.25,1400,.4)}],[T_CUT-.12,(S,w)=>S.click(w,.8)],[T_CUT,(S,w)=>{S.click(w);S.clang(w,3200,.25)}],
  [A('gak',2),(S,w)=>{S.engineProp(w,2.6,1);S.whoosh(w+1.6)}],[A('tentara'),(S,w)=>{S.steps(w,10,.3,.6,1);S.rumble(w,2.2,.3)}],[T_WAR,(S,w)=>S.tick(w,8,.5)],
  [A('untungnya'),(S,w)=>{S.pop(w);S.tick(w+.4,6,.4)}],[A('empat'),(S,w)=>{S.paper(w,.4);S.tick(w+.2,4,.4)}],[T_CF-.3,(S,w)=>S.whoosh(w)],[T_CF,(S,w)=>{S.thud(w,.8);S.clang(w,900,.3);S.beep(w+.25,880,.6)}],
  [A('sialnya'),(S,w)=>{S.wind(w,3,.5);S.creak(w+.6,1.2);S.steps(w+.3,6,.55,.35)}],[A('ratusan',2),(S,w)=>S.timpani(w)],
  [A('bayangin'),(S,w)=>S.pop(w)],[A('bensin'),(S,w)=>S.splash(w,.25)],[A('nyalain')-.3,(S,w)=>S.whoosh(w)],[T_LIT-.08,(S,w)=>S.scrape(w,.35)],[T_LIT+.05,(S,w)=>S.whoosh(w)],
  [A('disalahin'),(S,w)=>S.pop(w)],[A('terus',3),(S,w)=>{S.timpani(w);S.crowd(w+.2,2.4,.45)}],[A('kalah'),(S,w)=>S.wail(w,1.6,.35)],[A('gol'),(S,w)=>S.thud(w,.6)],
  [A('perangnya',2)-.15,(S,w)=>S.whoosh(w)],[A('bolanya'),(S,w)=>S.pop(w)],[A('cuma',2),(S,w)=>{S.pop(w+.1);S.crowd(w+.2,1.6,.6)}],
];
const STADIUM=['h1','h2','y69','teams','ticket','heat','meet','match3','wc70','zero','final3'],FARM=['farm','law','evict','war1','war2','sial','sial2'];
function ambience(t){const s=shotAt(t).id;
  return{engine:['war1','h2'].includes(s)?.3:0,strain:0,beds:{crowd:STADIUM.includes(s)?(['h1','h2','heat','match3'].includes(s)?.75:.45):(['q','h3','lucky','final1','game1','game3','final2'].includes(s)?.25:0),birds:['farm','law','evict'].includes(s)?.6:0,wind:['sial','sial2'].includes(s)?.55:.15,room:['oas','cut'].includes(s)?.4:0,night:NIGHTY.includes(s)?.3:0}}}
//@@UPDATE
  const shS=shotAt(t),ltS=t-shS.t0;FX.reset();
  const PEOPLE=[...tA,...tB,...farmers,...troops,...deleg,offi];PEOPLE.forEach(c=>c.visible=false);
  const camYaw=p=>Math.atan2(camera.position.x-p[0],camera.position.z-p[2]);
  const night=NIGHTY.includes(sid);FL.forEach(f=>f.userData.lm.emissiveIntensity=night?2.4:(['heat','meet'].includes(sid)?1:0));
  if(night)sbPaint(['PIALA DUNIA 1970','GOL: 0','KALAH · KALAH · KALAH']);else if(sid==='match3'&&t>T_GOAL)sbPaint(['MEKSIKO · LAGA KETIGA','3 – 2','EL SALVADOR · HONDURAS']);else if(['heat','meet','match3'].includes(sid))sbPaint(['MEKSIKO · LAGA KETIGA','2 – 2','EL SALVADOR · HONDURAS']);else sbPaint(['1969','HONDURAS · EL SALVADOR','PRA-PIALA DUNIA']);
  {const amp={h1:.35,h2:.25,heat:.7,match3:t>T_GOAL?1:.2,final3:.2}[sid]||0;if(amp||crowdJump.on)crowdJump(t,amp)}
  // ball
  ball.visible=['h1','meet','match3','final3'].includes(sid);
  if(sid==='h1')ball.position.copy(ballHook(t));else if(['meet','final3'].includes(sid))ball.position.set(PC.x,.11,PC.z);
  if(ball.visible)ball.rotation.set(t*(sid==='h1'&&t>T_KICK?14:0),0,0);
  // planes: hook (sky over the stadium), war1 (over the corn, toward the camera)
  PL.forEach((pl,i)=>{pl.visible=false;pl.userData.prop&&(pl.userData.prop.rotation.x=t*60)});
  if(sid==='h1'&&t>1.05){const k=seg(t,1.05,2.25);PL.forEach((pl,i)=>{pl.visible=true;pl.position.set(lerp(-42,40,k)-i*8,13.5+i*2.2,PC.z-20-i*4);pl.rotation.set(-.3,0,-.05)})}
  if(sid==='h2'){const k=seg(t,shS.t0-.2,shS.t1+.3);PL.forEach((pl,i)=>{pl.visible=true;pl.position.set(lerp(-60,60,k)-i*9,13+i*2.5,PC.z-26-i*4);pl.rotation.set(-.35+Math.sin(t*3)*.05,0,-.06)})}
  if(sid==='war1'){const k=seg(t,shS.t0,shS.t1+.4);PL.forEach((pl,i)=>{pl.visible=true;pl.position.set(FA.x-4+i*7,lerp(32,9,k)+i*2,lerp(FA.z-140,FA.z+18,k)-i*8);pl.rotation.set(0,-Math.PI/2,(i?.2:-.15)+Math.sin(t*2+i)*.05)})}
  // hook / stadium people
  if(sid==='h1'||sid==='final3'){if(sid==='h1'){const ki=t>=T_KICK;putC(tB[0],PC.x-.55,PC.z+.7,{expr:ki?'grin':'stern',armL:ki?[1.6,.4]:[.9,.6],armR:ki?[.4,.8]:[1.8,1.2],handR:'fist',step:ki?.9:-.8,look:-1},t)}
    putC(tA[1],PC.x-6+((t*3)%8),PC.z-4,{expr:'stern',step:Math.sin(t*10)*.8,armR:[.8,.9],armL:[.8,.9]},t);putC(tB[2],PC.x+5-((t*2.6)%8),PC.z-6,{expr:'grin',step:Math.sin(t*10+1)*.8,armR:[.8,.9],armL:[.8,.9]},t)}
  if(['teams','ticket'].includes(sid)){tA.forEach((c,i)=>putC(c,PC.x-6.2+i*1.02,PC.z,{expr:i%2?'stern':'smirk',look:1},t));tB.forEach((c,i)=>putC(c,PC.x+1.1+i*1.02,PC.z,{expr:i%2?'grin':'smirk',look:-1},t))}
  pop3D(Y.hn,t,A('honduras',1),[PC.x-3.4,2.9,PC.z],.9,0,sid==='teams');pop3D(Y.sv,t,A('el',1),[PC.x+3.6,2.9,PC.z],1.1,0,sid==='teams');
  pop3D(Y.wc,t,A('tiket'),[PC.x,6,PC.z-4],2.6,0,sid==='ticket');
  if(sid==='heat'){putC(tA[0],6.2,-17.5,{expr:'stern',look:1,armL:[.5,.3],armR:[.5,.3]},t);putC(tB[0],7.5,-18.2,{expr:'stern',look:-1,armL:[.5,.3],armR:[.5,.3]},t)}
  if(sid==='meet'){putC(tA[0],PC.x-.8,PC.z,{expr:'stern',look:1,armR:[.4,.3]},t);putC(tB[0],PC.x+.8,PC.z,{expr:'stern',look:-1,armR:[.4,.3]},t);[1,2,3].forEach(i=>{putC(tA[i],PC.x-3-i*1.6,PC.z-1.5+i*.9,{expr:'stern',look:1},t);putC(tB[i],PC.x+3+i*1.6,PC.z-1.2+i*.8,{expr:'stern',look:-1},t)})}
  if(sid==='match3'){const tk=T_GOAL-.55,run=clamp((t-shS.t0)/(tk-shS.t0));const kicked=t>=tk,scored=t>=T_GOAL;
    putC(tB[1],PC.x+lerp(38,44.4,smoother(run)),PC.z+lerp(2.2,.7,run),{expr:scored?'grin':'stern',step:kicked?.9:Math.sin(t*12)*.8,armR:scored?[2.7,1.5]:[1.1,.8],armL:scored?[2.7,1.5]:[1.1,.8],handR:'fist',handL:'fist',look:1},t);
    putC(tA[5],PC.x+51.4,PC.z+(t>tk+.15?-.9:-.2),{expr:scored?'shock':'stern',armL:t>tk+.15?[2.9,.3]:[1,.6],armR:t>tk+.15?[2.9,.3]:[1,.6],handL:'open',handR:'open',look:1},t,t>tk+.15&&t<T_GOAL+.4?.35:0);
    putC(tA[1],PC.x+47.5,PC.z+2.8,{expr:scored?'sad':'stern',look:1,step:Math.sin(t*9)*.6},t);if(scored){putC(tB[2],PC.x+41,PC.z+3.5,{expr:'grin',armR:[2.8,1.6],armL:[2.8,1.6],handR:'fist',handL:'fist'},t)}
    if(t<tk)ball.position.set(PC.x+lerp(38.6,45,smoother(run)),.11,PC.z+lerp(2.4,.4,run));else if(t<T_GOAL){const u=(t-tk)/(T_GOAL-tk);ball.position.set(PC.x+lerp(45,53,u),.11+Math.sin(u*Math.PI*.55)*1.5,PC.z+lerp(.4,-.6,u))}else ball.position.set(PC.x+53.2-Math.min(.4,(t-T_GOAL)*.6),Math.max(.11,1.2-(t-T_GOAL)*2.4),PC.z-.6);
    const bl=t>T_GOAL?Math.exp(-(t-T_GOAL)*3)*Math.sin((t-T_GOAL)*16)*.35+.25*Math.exp(-(t-T_GOAL)*2):0;GR.userData.back.position.x=bl;
    pop3D(Y.s32,t,A('tiga-dua'),[PC.x+52.4,4.4,PC.z],1.8,0,t>A('tiga-dua')-.2)}else{GR.userData.back.position.x=0;Y.s32.visible=false}
  if(sid==='wc70'){[0,1,2].forEach(i=>putC(tB[i],PC.x-1.6+i*1.6,PC.z+16+i*.4,{expr:'sad',look:i-1},t))}
  if(sid==='zero'){tB.forEach((c,i)=>putC(c,PC.x-3.2+i*1.3,PC.z+1.5+(i%2)*.6,{expr:'sad',look:i%2?1:-1,armL:[.15,.1],armR:[.15,.1]},t))}
  pop3D(Y.gol0,t,A('gol'),[PC.x,3.8,PC.z+1.5],1.5,0,sid==='zero');
  // farmland
  {const k=sid==='evict'?seg(t,shS.t0,shS.t1+1):(['sial','sial2'].includes(sid)?.4+seg(t,A('sialnya'),A('bayangin'))*.7:0);cart.visible=['evict','sial','sial2'].includes(sid);cart.position.set(FA.x+lerp(-1,10,k)*(sid==='evict'?1:-1)+(sid==='evict'?0:6),0,FA.z+8);cart.rotation.y=sid==='evict'?0:Math.PI;cart.rotation.z=Math.sin(t*7)*.015}
  if(sid==='farm'){[[-3.2,-1.2],[-1.3,-2.6],[1.6,-1.8],[3.4,-3.4]].forEach(([x,z],i)=>putC(farmers[i],FA.x+x,FA.z+z,{expr:i%2?'neutral':'smirk',armR:[1.3+Math.max(0,Math.sin(t*3.2+i*1.3))*1.1,.9],armL:[1.1+Math.max(0,Math.sin(t*3.2+i*1.3))*.9,.9],handR:'fist',handL:'fist',look:i%2?1:-1},t));putC(farmers[4],FA.x-12.4,FA.z-.2,{expr:'smirk',look:1},t)}
  if(sid==='law'){const hit=t>=A('aturan');putC(offi,FA.x+4.45,FA.z+5.1,{expr:'stern',armR:hit?[1.4,.4]:[2.7,1.5],handR:'fist',look:-1},t);[0,1].forEach(i=>putC(farmers[i],FA.x+1.4-i*1.2,FA.z+6.4+i*.6,{expr:'worried',look:1},t));notice.userData.p.scale.setScalar(Math.max(.01,backOut((t-A('aturan')+.15)/.3)))}else notice.userData.p.scale.setScalar(1);
  if(sid==='evict'){const k=seg(t,shS.t0,shS.t1+1);[0,1,2,4].forEach((fi,i)=>putC(farmers[fi],FA.x+lerp(-2.4,8.6,k)-i*1.4,FA.z+7.2+(i%2)*1.6,{expr:'sad',step:Math.sin(t*6+i)*.6,look:1},t))}
  if(['sial','sial2'].includes(sid)){const k=seg(t,A('sialnya'),A('bayangin'));[0,1,2,3,4].forEach(i=>putC(farmers[i],FA.x+lerp(6,-6,k)-i*1.6+(i>2?3:0),FA.z+7+(i%2)*1.5,{expr:'sad',step:Math.sin(t*5+i)*.5,look:-1},t))}
  if(sid==='war2'){troops.forEach((c,i)=>putC(c,FA.x-6+((t-shS.t0)*1.4)+i*1.5,FA.z+6.8+(i%2)*1.3,{expr:'stern',step:Math.sin(t*6+i)*.7,armL:[.3,.2],armR:[.3,.2],look:1},t))}
  // counter: hours from the invasion to the ceasefire
  {const on=['war2','lucky','oas'].includes(sid)&&t>T_WAR-.2,h=Math.round(clamp((t-T_WAR)/(T_CF-T_WAR))*100);CNT.userData.set(t>=T_CF?'100 JAM':`JAM ${h}`);
    const P={war2:[FA.x-1,5.6,FA.z+7],lucky:[HC.x+.2,HC.y+.6,HC.z-.2],oas:[RM.x,3.4,RM.z-5.2]}[sid];pop3D(CNT,t,sid==='war2'?T_WAR:shS.t0,P||[0,0,0],sid==='war2'?2:(sid==='oas'?1.4:.7),0,on)}
  // OAS room: chairman bangs the gavel on the ceasefire
  if(['oas','cut'].includes(sid)){[[-1.6,-.4],[0,-.5],[1.6,-.4],[-.2,-3]].forEach(([x,z],i)=>{if(sid==='cut'&&i)return;const bang=i===0&&t>=T_CF;putC(deleg[i],RM.x+x,RM.z+z-(sid==='cut'?0:0),{expr:i===0?(bang?'stern':'focus'):(i===1?'worried':'stern'),armR:i===0?(t<T_CF-.35?[1.2,.6]:(bang?[1.1,.4]:[2.6,1.5])):[.3,.2],handR:'fist',look:x<0?1:-1},t)})}
  if(sid==='cut')deleg[0].visible=false;
  {const a=t<T_CF-.35?0:(t<T_CF?-1.1:-.0);gav.userData.head.rotation.z=a}
  {const cutK=smoother(clamp((t-T_CUT)/.5));scis.visible=sid==='cut';const close=smoother(clamp((t-(T_CUT-.25))/.25));scis.userData.b[0].rotation.y=.35*(1-close);scis.userData.b[1].rotation.y=-.35*(1-close);
   CORD.forEach((c,i)=>{c.rotation.z=(i?-1:1)*-cutK*.9;c.rotation.y=cutK*(i?.3:-.3)})}
  // display desk contents
  mapG.visible=sid==='map';if(mapG.visible)MIG.forEach((m,i)=>{const k=smoother(clamp((t-A('udah',1)-.2-i*.25)/1.2));m.tube.geometry.setDrawRange(0,Math.floor(k*30)*6*6);m.ppl.forEach((p,j)=>{const u=((t*.25+j/3+i*.13)%1)*k;p.position.copy(m.c.getPoint(u));p.visible=k>.3})});
  {const m=sid==='map',P=m?[DT.x+.05,HTOP+.32,DT.z-.05]:[FA.x-2,5,FA.z+7];pop3D(Y.p300,t,m?A('ratusan',1):A('ratusan',2),P,m?.32:2.6,0,m||sid==='sial2')}
  ANA.visible=['game1','game2','game3','final2'].includes(sid);
  {const up=smoother(clamp((t-A('terus',2)-.1)/.6)),lit=t>=T_LIT&&ANA.visible;match.position.set(DT.x-.05+up*.02,HTOP+.01+up*.04,DT.z+.24-up*.06);match.rotation.set(0,0,lerp(Math.PI/2,.35,up));
   flame.visible=lit;fL.intensity=lit?2.2+Math.sin(t*31)*.5+Math.sin(t*17)*.3:0;if(lit){const f=1+Math.sin(t*29)*.12+Math.sin(t*13)*.08;flame.scale.set(f,f*(1+Math.sin(t*23)*.15),f)}}
  ball2.visible=sid==='final2'&&t>A('bolanya')-.4;if(ball2.visible){const k=backOut((t-A('bolanya')+.4)/.4);ball2.position.set(DT.x-.28,HTOP+.11+Math.max(0,1-k)*.25,DT.z+.12);ball2.scale.setScalar(Math.max(.01,k))}
  pop3D(Y.korek,t,A('disalahin'),[DT.x+.62,1.98,DT.z],.48,0,sid==='game3');
  pop3D(Y.eq,t,A('bolanya')+.2,[DT.x+.62,1.98,DT.z],.5,0,sid==='final2');
  // Opa
  const ST={h3:'hook',lucky:'point',game1:'open',game3:'point',final1:'open',final2:'point',final3:'wink',
    q:t<A('bukan')?{expr:'smirk',armR:[1.4,.5],handR:'open',armL:[.25,.2],handL:'baton',look:-1}:{expr:'stern',armR:[2.3,1.3],handR:'point',armL:[.25,.2],handL:'baton',look:-1}};
  hostDo(t,shS,HOST_SHOTS.includes(sid),ST[sid]||'point',false,sid==='final3'?[PC.x+1.5,PC.z-1.4]:undefined);
  pop3D(Y.jam,t,A('seratus'),[HC.x,HC.y+1.1,HC.z],.8,0,sid==='h3');
  // 3D text
  pop3D(Y.y69,t,A('1969'),[PC.x,13,PC.z-16],7,0,sid==='y69');
  if(['sial','sial2','evict'].includes(sid))HOUSES.forEach(h=>h.userData.night(.2));
