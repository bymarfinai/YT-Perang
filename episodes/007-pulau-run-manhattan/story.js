// 007 — Pulau Run ditukar Manhattan (Treaty of Breda, 1667). Banda Sea, galleons, New Amsterdam → Manhattan.
//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
window.OPA_KELUAR=true;   // penutup: setelah narasi selesai Opa berjalan keluar frame (bukan hilang)
window.GERAK_CC=true;   // gerak tokoh CozyClay (assets/gerak, tools/cozyclay): jalan, diam, transisi gestur, aksi — harus DI DALAM //@@SET
const NOTXT=()=>{const g=new THREE.Group();g.userData.noFit=1;return g}; /* [uji] teks dibuang demi layar bersih */
CINE={light:{sun:1.6,hemi:.5,fill:.85,el:[10,24],exp:1.1},bloom:{amt:.45,th:1},grade:{split:.5,warm:.5,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.4,cool:.35},flash:'#ffe2b0',noHookFlash:true};
ENVOPT={particles:'leaves',birds:6,wind:1,clouds:false,_cn:18};
TOWN.forEach(o=>o.visible=false);
// ---- ocean ----
const oceanG=new THREE.PlaneGeometry(1600,900,120,70).rotateX(-Math.PI/2);oceanG.translate(300,0,0);const oceanBase=oceanG.attributes.position.array.slice();
const ocean=mesh(oceanG,new THREE.MeshStandardMaterial({color:'#2a8bb0',roughness:.62,metalness:.05}),false,true);scene.add(ocean);
function waves(t){const p=oceanG.attributes.position;for(let i=0;i<p.count;i++){const x=oceanBase[i*3],z=oceanBase[i*3+2];p.setY(i,Math.sin(x*.07+t*1.0)*.25+Math.sin(z*.09+t*.8)*.2)}p.needsUpdate=true;oceanG.computeVertexNormals()}
// ---- islands ----
function island(r,h,o={}){return isle({rx:r,rz:r*(o.rz??1),h,seed:o.seed||1,pads:o.pads,plat:o.plat,sq:o.sq,green:o.green})}
/* heightfield island: sandy shore ring, layered grass/forest colours, lumpy outline; pads = [[x,z,r,y]] flattened spots (local) */
function isle(o){const {rx,rz,h,seed=1}=o,sq=o.sq||2,plat=o.plat??.5,pads=o.pads||[],NX=Math.round(clamp(rx/1.3,40,110)),NZ=Math.round(clamp(rz/1.3,40,90));
  const g=new THREE.PlaneGeometry(rx*2.5,rz*2.5,NX,NZ).rotateX(-Math.PI/2),p=g.attributes.position,col=new Float32Array(p.count*3),c=new THREE.Color();
  const sand=new THREE.Color('#e6d39c'),wet=new THREE.Color('#bfa877'),gr=new THREE.Color(o.green||'#5f8f3e'),gr2=new THREE.Color('#3f6f32'),rock=new THREE.Color('#8a8272');
  const H=(x,z)=>{const a=Math.atan2(z/rz,x/rx),e=Math.pow(Math.pow(Math.abs(x/rx),sq)+Math.pow(Math.abs(z/rz),sq),1/sq)*(1+(fbm(Math.cos(a)*2+seed,Math.sin(a)*2+seed*.7,3)-.5)*.34);
    let y=h*(1-sstep(plat,1.0,e))+(fbm(x*.09+seed,z*.09-seed,3)-.5)*h*.35*(1-sstep(.7,1,e))-2.2*sstep(.92,1.25,e)+.9*(1-sstep(.86,1.02,e))*sstep(.7,.9,e)*0;
    for(const [px,pz,pr,py] of pads){const d=Math.hypot(x-px,z-pz),k=1-sstep(pr*.7,pr*1.35,d);y=lerp(y,py,k)}return y};
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),y=H(x,z);p.setY(i,y);const n=fbm(x*.21+3,z*.21+seed,2);
    if(y<.25)c.copy(wet);else if(y<.75)c.copy(sand).lerp(wet,clamp((.75-y)*1.2)*.3);else{c.copy(gr).lerp(gr2,clamp(n*1.3-.2));c.lerp(sand,clamp((1.2-y)/.45))}
    col[i*3]=c.r;col[i*3+1]=c.g;col[i*3+2]=c.b}
  g.setAttribute('color',new THREE.BufferAttribute(col,3));g.computeVertexNormals();const nr=g.attributes.normal;
  for(let i=0;i<p.count;i++){if(nr.getY(i)<.72&&p.getY(i)>.9){c.setRGB(col[i*3],col[i*3+1],col[i*3+2]).lerp(rock,.65);col[i*3]=c.r;col[i*3+1]=c.g;col[i*3+2]=c.b}}
  const m=mesh(g,new THREE.MeshStandardMaterial({map:rep(TX.grass,rx/3,rz/3),vertexColors:true,roughness:.95}),false,true);m.userData.noclip=1;
  const grp=new THREE.Group();grp.add(m);grp.userData.H=H;return grp}
const RUN=V(0,0,0);const runIs=island(15,4.6,{seed:3,pads:[[2,4,6.2,4]],plat:.42});runIs.position.copy(RUN);scene.add(runIs);
// ---- garis ukur panjang pulau (size): batang kuning ujung-ke-ujung tumbuh dari tengah di kata "tiga" ----
const DIM=new THREE.Group();DIM.position.set(0,6,13.5);scene.add(DIM);DIM.visible=false;{const yb=new THREE.MeshBasicMaterial({color:'#ffd21f',toneMapped:false,fog:false,depthTest:false}),bk=new THREE.MeshBasicMaterial({color:'#1b1519',toneMapped:false,fog:false,depthTest:false});
 const bar=new THREE.Group();bar.add(mesh(new THREE.BoxGeometry(1,.1,.55),yb));bar.add(mesh(new THREE.BoxGeometry(1,.05,1.05).translate(0,-.06,0),bk));bar.name='bar';DIM.add(bar);
 [-1,1].forEach(k=>{const e=new THREE.Group();e.add(mesh(new THREE.BoxGeometry(.55,.1,3.2),yb));e.add(mesh(new THREE.BoxGeometry(1.05,.05,3.7).translate(0,-.06,0),bk));e.name='e'+k;DIM.add(e)})
 DIM.traverse(m=>{if(m.isMesh)m.renderOrder=m.material===yb?11:10})}
{const r=rng(707),palms=[],trees=[];for(let i=0;i<26;i++){const a=r()*6.28,d=4+r()*8;if(Math.hypot(Math.cos(a)*d-2,Math.sin(a)*d-4)<7)continue;{const x=Math.cos(a)*d,z=Math.sin(a)*d;(i%2?palms:trees).push([x,runIs.userData.H(x,z)-.05,z,r()*6,.6+r()*.3])}}
  scatter(PK.palm(7),palms);scatter(PK.jungleTree(6,{leaf:'#3f8a46'}),trees)}
const volcano=new THREE.Group();{const g=new THREE.CylinderGeometry(4,26,30,32,8,true);const p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);const n=1+Math.sin(Math.atan2(p.getZ(i),p.getX(i))*7)*.05;p.setX(i,p.getX(i)*n);p.setZ(i,p.getZ(i)*n)}g.computeVertexNormals();
  volcano.add(mesh(g.translate(0,14,0),M(rep(TX.grass,8,8),'#4f7a3a'),false,true));volcano.add(mesh(new THREE.CircleGeometry(4,20).rotateX(-Math.PI/2).translate(0,29,0),new THREE.MeshStandardMaterial({color:'#3a2e2a'})));volcano.position.set(-70,-1,-70);scene.add(volcano)}
const neira=island(17,3.6,{seed:7,rz:.8,pads:[[1,-3,9,3]],plat:.45});neira.position.set(55,0,-40);scene.add(neira);
const VIL=[];[[-4,-3,.3],[2,-6,-.4],[6,-1,.8],[-2,3,1.2]].forEach(([x,z,r])=>{const h=PK.stiltHouse();h.position.set(55+x,3,-40+z);h.rotation.y=r;scene.add(h);VIL.push(h)});
// English fort on Run: palisade ring + flag + two cannons
const fort=new THREE.Group();{const w=new THREE.MeshStandardMaterial({color:'#5a4430',roughness:.95});const posts=[],tips=[],rails=[],rr=rng(41);for(let i=0;i<56;i++){const a=i/56*Math.PI*2;if(Math.abs(a-Math.PI*.5)<.22)continue;const hh=2.3+rr()*.5,R=4.5+(rr()-.5)*.12,x=Math.cos(a)*R,z=Math.sin(a)*R;
    posts.push(new THREE.CylinderGeometry(.16,.19,hh,7).rotateZ((rr()-.5)*.06).translate(x,hh/2,z));tips.push(new THREE.ConeGeometry(.17,.45,7).translate(x,hh+.22,z))}
  for(let i=0;i<28;i++){const a0=i/28*Math.PI*2,a1=(i+1)/28*Math.PI*2;if(Math.abs((a0+a1)/2-Math.PI*.5)<.25)continue;[.7,1.8].forEach(y=>rails.push(PK.rodGeo(V(Math.cos(a0)*4.25,y,Math.sin(a0)*4.25),V(Math.cos(a1)*4.25,y,Math.sin(a1)*4.25),.07,5)))}
  fort.add(mesh(mergeGeos(posts),M(rep(TX.wood,1,3),'#7a5e40')));fort.add(mesh(mergeGeos(tips),new THREE.MeshStandardMaterial({color:'#5e4630',roughness:.95})));fort.add(mesh(mergeGeos(rails),new THREE.MeshStandardMaterial({color:'#4e3a26',roughness:.95})));
  [-1,1].forEach(k=>fort.add(mesh(new THREE.CylinderGeometry(.22,.24,3.4,7).translate(k*.75,1.7,4.5),new THREE.MeshStandardMaterial({color:'#4e3a26'}))));
  [[-2.6,-1.8,'peti'],[-2.1,-2.5,'tong'],[2.8,-1.2,'karung'],[3.1,-.6,'karung'],[2.4,-2.2,'peti-kecil'],[-.6,-2.9,'tali']].forEach(([x,z,k],i)=>barang(k,{parent:fort,pos:[x,0,z],ry:i*.9,seed:400+i}));
  fort.add(mesh(new THREE.CylinderGeometry(.08,.08,7,6).translate(0,3.5,0),w));const fl=PK.flag('en',2.2,1.4);fl.position.set(0,6.4,0);fort.add(fl);fort.userData.flag=fl;
  [-1,1].forEach(k=>{const c=PK.oldCannon();c.position.set(k*2.5,0,3.2);c.rotation.y=-Math.PI/2+k*.3;fort.add(c)});fort.position.set(2,4,4);scene.add(fort)}
// ships
const dutchShips=[PK.galleon({flag:'nl'}),PK.galleon({flag:'nl'}),PK.galleon({flag:'nl',trim:'#d9b45a'})];dutchShips.forEach(s=>scene.add(s));
const engShip=PK.galleon({flag:'en',trim:'#d8d0c0'});scene.add(engShip);
const engShips2=[PK.galleon({flag:'en'}),PK.galleon({flag:'en'})];engShips2.forEach(s=>scene.add(s));
const SMOKE=[...Array(40)].map(()=>{const m=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({color:'#e8e4dc',transparent:true,opacity:.6,depthWrite:false,roughness:1}));m.layers.set(L_FX);m.visible=false;scene.add(m);return m});
let _sm=0;function smoke(p,s,op=.55){if(_sm>=SMOKE.length)return;const m=SMOKE[_sm++];m.visible=true;m.position.copy(p);m.scale.setScalar(s);m.material.opacity=op}
// giant nutmeg + balance with gold bars (a "showcase" on a plinth at x=-200)
const SHOW=V(-200,0,0);{const fl=mesh(new THREE.CircleGeometry(30,40).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#2b2228',roughness:.6}),false,true);fl.position.copy(SHOW).setY(.6);scene.add(fl);
  const pl=mesh(new THREE.CylinderGeometry(1.6,1.8,1.0,24),new THREE.MeshStandardMaterial({color:'#5e4a3a',roughness:.55}));pl.position.copy(SHOW).setY(1.1);scene.add(pl)}
const showLight=new THREE.SpotLight('#fff2d8',125,30,.55,.5,1.2);showLight.position.set(SHOW.x+3,12,SHOW.z+6);showLight.target.position.set(SHOW.x,2,SHOW.z);scene.add(showLight,showLight.target);
const nut=PK.nutmeg();nut.position.set(SHOW.x,3.4,SHOW.z);scene.add(nut);
const bal=PK.balance();bal.position.set(SHOW.x+6,.6,SHOW.z);bal.scale.setScalar(1.3);scene.add(bal);
const goldM=new THREE.MeshStandardMaterial({color:'#e3bf55',roughness:.25,metalness:.6});const gold=new THREE.Group();[[0,0],[.5,0],[.25,.22]].forEach(([x,y])=>gold.add(mesh(prof([[-.22,0],[.22,0],[.16,.2],[-.16,.2]],.7,.02).translate(x-.25,y,0),goldM)));bal.userData.pans[0].add(gold);gold.position.y=-1.18;
const smallNut=PK.nutmeg();smallNut.scale.setScalar(.35);smallNut.position.y=-.85;bal.userData.pans[1].add(smallNut);
// ---- New Amsterdam (x=300) → Manhattan ----
const NA=V(300,0,0);const naLand=isle({rx:47,rz:32,h:1.9,seed:11,sq:5,plat:.86,green:'#6f9a4a'});naLand.position.set(NA.x,0,NA.z-12);scene.add(naLand);
const naShore=mesh(new THREE.BoxGeometry(92,1.4,2),M(rep(TX.stone,30,1),'#9a8f80'));naShore.position.set(NA.x,1.2,NA.z+18.6);scene.add(naShore);
const NAH=new THREE.Group();scene.add(NAH);const cols=['#b56a4e','#9a5a40','#c98a5a','#8a4a38','#b87a5a'];
for(let i=0;i<9;i++){const h=formaActor('fasad-belanda-kecil',{seed:70+i,lit:.25,tint:['#ffd8c8','#ffe8c0','#f0d0c8','#ffffff','#e8c8b8'][i%5]});h.position.set(NA.x-20+i*4.2,1.9,NA.z+8);h.scale.setScalar(.66);NAH.add(h)}
for(let i=0;i<6;i++){const h=formaActor('fasad-belanda-kecil',{seed:80+i,lit:.25,tint:['#ffd8c8','#ffe8c0','#f0d0c8','#ffffff','#e8c8b8'][(i+2)%5]});h.position.set(NA.x-14+i*4.6,1.9,NA.z-6);h.rotation.y=Math.PI;h.scale.setScalar(.64);NAH.add(h)}
const mill=PK.windmill();mill.position.set(NA.x+24,1.9,NA.z+2);NAH.add(mill);
const naFort=new THREE.Group();{const st=M(rep(TX.stone,8,1),'#a89c88');[[0,-8,16,1],[0,8,16,1],[-8,0,1,16],[8,0,1,16]].forEach(([x,z,w,d])=>naFort.add(mesh(new THREE.BoxGeometry(w,2.4,d).translate(x,1.2,z),st)));
  [[-8,-8],[8,-8],[-8,8],[8,8]].forEach(([x,z])=>naFort.add(mesh(new THREE.CylinderGeometry(2,2.2,2.8,5).translate(x,1.4,z),st)));naFort.add(mesh(new THREE.CylinderGeometry(.08,.08,8,6).translate(0,4,0),new THREE.MeshStandardMaterial({color:'#5a4a3a'})));
  const fN=PK.flag('nl',2.4,1.5),fE=PK.flag('en',2.4,1.5);fN.position.set(0,7.3,0);fE.position.set(0,7.3,0);naFort.add(fN,fE);naFort.userData={fN,fE};naFort.position.set(NA.x+10,1.9,NA.z+8);NAH.add(naFort)}
const SKY=new THREE.Group();scene.add(SKY);   /* Manhattan today: Forma tower kit (gedung) on a street grid */
{const r=rng(77),rows=[['loft','prewar','loft','prewar','loft','prewar'],['prewar','prewar2','slab','prewar2','prewar','slab'],['prewar2','deco','kaca','deco','kaca','prewar2'],['kaca','deco','prewar2','kaca','deco','kaca']];
  const st=mesh(new THREE.PlaneGeometry(96,62).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#3b3d42',roughness:.9}),false,true);st.position.set(NA.x,1.93,NA.z-13);st.userData.noclip=1;SKY.add(st);
  rows.forEach((row,j)=>row.forEach((k,i)=>{const sl=k==='slab';gedung(k,{pos:[NA.x-37+i*14.8+(r()-.5)*1.5,1.9,NA.z+6-j*13.5],ry:sl?Math.PI/2:(r()<.3?Math.PI/2:0),s:.3+r()*.07+(j>1?.03:0),seed:i+j*6,lit:.42,night:1,hue:['#ffffff','#f4e8da','#e4e9ee','#f6ded0','#ece4d4'][Math.floor(r()*5)],parent:SKY})}))}
/* street in front of the skyline: lamps on both sidewalks (warm pools on the asphalt) + yellow taxis in two lanes */
const TAXI=[];{const pc=document.createElement('canvas');pc.width=pc.height=128;const cx=pc.getContext('2d'),gr=cx.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,200,120,.9)');gr.addColorStop(.5,'rgba(255,170,90,.35)');gr.addColorStop(1,'rgba(255,150,80,0)');cx.fillStyle=gr;cx.fillRect(0,0,128,128);
  const pm=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(pc),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
  for(let i=0;i<8;i++)for(const sd of [0,1]){const x=NA.x-44+i*12.6+sd*6.3,z=NA.z+(sd?16.1:10.7);kota('lampu',{pos:[x,1.9,z],ry:sd?Math.PI:0,s:.33,night:1,parent:SKY});
    const pool=mesh(new THREE.PlaneGeometry(4,4).rotateX(-Math.PI/2),pm,false,false);pool.position.set(x,1.96,z+(sd?-.66:.66));pool.userData.noclip=1;SKY.add(pool)}
  {const mk=(w,c)=>new THREE.MeshStandardMaterial({color:c,roughness:.7}),ye=mk(0,'#d9a521'),wh=mk(0,'#d8d6cf');   /* road markings: double yellow centre line, dashed white lane lines */
    [-.07,.07].forEach(dz=>{const l=mesh(new THREE.PlaneGeometry(96,.05).rotateX(-Math.PI/2),ye,false,true);l.position.set(NA.x,1.94,NA.z+13.45+dz);l.userData.noclip=1;SKY.add(l)});
    for(let i=0;i<32;i++)for(const z of [11.8,15.1]){const d=mesh(new THREE.PlaneGeometry(1,.05).rotateX(-Math.PI/2),wh,false,true);d.position.set(NA.x-46+i*3,1.94,NA.z+z);d.userData.noclip=1;SKY.add(d)}}
  const r=rng(31);for(let i=0;i<9;i++){const dir=i%2?-1:1;TAXI.push({g:kendaraan('taksi',{pos:[0,1.94,0],ry:dir*Math.PI/2,s:.33,night:1,parent:SKY}),dir,x0:r()*92,v:2.2+r()*1.6,z:NA.z+(dir>0?12.6:14.3)})}}
// ---- hook diorama (x=600): two miniature islands swapping places ----
const DIO=V(600,0,0);const dioMan=new THREE.Group(),dioRun=new THREE.Group();scene.add(dioMan,dioRun);
{const base=mesh(new THREE.CylinderGeometry(6,6.6,1.6,24),M(rep(TX.stone,6,1),'#8a8f96'));base.position.y=.2;dioMan.add(base);const dk=['prewar','deco','loft','kaca','prewar2','deco','slab','kaca','prewar'];dk.forEach((k,i)=>gedung(k,{pos:[(i%3-1)*3.1,1,(Math.floor(i/3)-1)*2.9],ry:k==='slab'?Math.PI/2:0,s:.058+(i===4?.012:0),seed:40+i,lit:.12,hue:['#ffffff','#f4e8da','#e4e9ee'][i%3],parent:dioMan}))
  const ri=island(4,1.3,{seed:5,plat:.5});dioRun.add(ri);const pl=PK.palm(3);pl.position.set(.5,1.2,0);dioRun.add(pl);const pl2=PK.palm(2.6);pl2.position.set(-1.2,1.2,.8);dioRun.add(pl2)}
const stageDeck=new THREE.Group();{const w=new THREE.MeshStandardMaterial({map:rep(TX.wood,4,2),color:'#8a6a44',roughness:.9});stageDeck.add(mesh(new THREE.BoxGeometry(9,.6,5).translate(0,.7,0),w));
  for(let i=0;i<6;i++)stageDeck.add(mesh(new THREE.CylinderGeometry(.15,.15,3,8).translate(-4+i*1.6,-.6,(i%2?2.2:-2.2)),w));stageDeck.position.set(DIO.x+.6,0,15);scene.add(stageDeck)}
const dioFlags=[];[[dioRun,'nl',[.5,2.2,-1.5]],[dioMan,'en',[0,1,-3.2]]].forEach(([isl,k,[x,y,z]])=>{const pole=mesh(new THREE.CylinderGeometry(.05,.05,4,6).translate(x,y+2,z),new THREE.MeshStandardMaterial({color:'#5a4a3a'}));isl.add(pole);const f=PK.flag(k,1.6,1);f.position.set(x,y+3.5,z);isl.add(f);dioFlags.push([pole,f])});
// ---- people + cards ----
const merchant=char3D('dutch17',1.9),captain=char3D('english17',1.9);[merchant,captain].forEach(c=>scene.add(c));
const treatyCard=cardMesh(440,580,1.8,(g,s)=>{const k=s.k||0;g.beginPath();g.roundRect(24,20,392,540,14);g.fillStyle='#efe2c0';g.fill();g.lineWidth=8;g.strokeStyle='#1b1519';g.stroke();
  g.fillStyle='#1b1519';g.textAlign='center';g.font='900 36px Poppins, Arial';g.fillText('PERJANJIAN',220,96);g.fillText('BREDA',220,140);g.font='700 22px Poppins, Arial';g.fillText('31 JULI 1667',220,176);
  g.fillStyle='rgba(27,21,25,.45)';for(let i=0;i<7;i++)g.fillRect(64,210+i*26,312-(i%3)*40,8);
  g.font='800 24px Poppins, Arial';g.fillStyle='#21468b';g.fillText('RUN → BELANDA',220,430);g.fillStyle='#c8102e';g.fillText('MANHATTAN → INGGRIS',220,466);
  if(k>0){g.globalAlpha=Math.min(1,k*2);g.beginPath();g.arc(330,510,34,0,7);g.fillStyle='#b3262c';g.fill();g.lineWidth=6;g.strokeStyle='#1b1519';g.stroke();g.globalAlpha=1}});
const priceCard=new THREE.Group(); /* [uji] kartu tak terpakai */ const stockCard=new THREE.Group(); /* [uji] kartu tak terpakai */ [treatyCard,priceCard,stockCard].forEach(c=>{c.visible=false;scene.add(c)});
makeMist([{c:V(0,0,-160),r:[300,50],n:22,s:[40,80],y:[1,8],op:.28},{c:V(200,0,-60),r:[600,300],n:22,s:[60,120],y:[70,110],op:.4,drift:3}],{seed:7});
const DK=DIO.clone().add(V(.6,1.0,15));   /* top of the stage deck */
// ---- treaty: a signing desk on the deck, the treaty on it, a wax seal comes down ----
/* set dressing (Forma kit): spice cargo on the stage deck + the New Amsterdam quay */
[[-3.4,-1.7,'peti-rempah',.3],[-3.9,-.5,'karung',0],[-3.5,-.15,'karung',1],[3.65,-1.75,'tong',0],[3.05,-1.95,'tong',1],[3.7,1.55,'tali',0]].forEach(([x,z,k,r],i)=>barang(k,{pos:DK.clone().add(V(x,0,z)).toArray(),ry:r,seed:300+i}));
[[-17,'tong'],[-16.2,'tong'],[-12,'peti-tumpuk'],[-4,'karung'],[-3.4,'karung'],[3,'peti'],[8.5,'tong'],[15,'peti-rempah'],[19,'tali']].forEach(([x,k],i)=>barang(k,{pos:[NA.x+x,1.9,NA.z+14.2+(i%2)*.6],ry:i*.7,seed:320+i,parent:NAH}));
/* night smuggling shots: ship's lantern + cool moon fill so the deck reads (was nearly black) */
const smugL=new THREE.PointLight('#ffb862',38,16,1.3);smugL.position.set(-17.5,4.2,17.5);scene.add(smugL);const smugM=new THREE.PointLight('#9fb6ff',22,40,1.1);smugM.position.set(-26,12,26);scene.add(smugM);
const TD=PK.desk();TD.position.copy(DK).add(V(1.55,0,.6));TD.rotation.y=-.3;scene.add(TD);TD.visible=false;
const tPaper=new THREE.Mesh(new THREE.PlaneGeometry(.34,.45).rotateX(-Math.PI/2),treatyCard.material);tPaper.position.set(0,.81,.02);TD.add(tPaper);
const seal=new THREE.Group();{const b=new THREE.MeshStandardMaterial({color:'#6a3a20',roughness:.6});seal.add(mesh(new THREE.CylinderGeometry(.035,.045,.05,16).translate(0,.025,0),new THREE.MeshStandardMaterial({color:'#c9a03a',metalness:.6,roughness:.3})));seal.add(mesh(new THREE.CylinderGeometry(.02,.03,.16,10).translate(0,.13,0),b));seal.add(mesh(new THREE.SphereGeometry(.035,12,10).translate(0,.23,0),b))}TD.add(seal);
const wax=mesh(new THREE.CylinderGeometry(.04,.04,.006,20),new THREE.MeshStandardMaterial({color:'#b3262c',roughness:.4}));wax.position.set(.1,.815,.16);TD.add(wax);
// ---- analogy: a growing startup chart vs one sack of spice, on the deck ----
const STKB=[...Array(7)].map((_,i)=>{const m=mesh(new THREE.BoxGeometry(.16,1,.16).translate(0,.5,0),new THREE.MeshStandardMaterial({color:'#2fa05a',roughness:.5}));m.position.copy(DK).add(V(.95+i*.21,0,-.6));scene.add(m);m.visible=false;return m});
const sack=new THREE.Group();{const pts=[[0,0],[.2,.01],[.27,.12],[.26,.35],[.2,.5],[.08,.56],[.06,.62],[.1,.68],[0,.7]].map(([x,y])=>new THREE.Vector2(x,y));sack.add(mesh(new THREE.LatheGeometry(pts,18),new THREE.MeshStandardMaterial({map:rep(TX.sand,2,2),color:'#b08a5a',roughness:1})));
 sack.add(mesh(new THREE.TorusGeometry(.07,.012,6,14).rotateX(Math.PI/2).translate(0,.6,0),new THREE.MeshStandardMaterial({color:'#6a5030'})));for(let i=0;i<5;i++){const n=PK.nutmeg();n.scale.setScalar(.05);n.position.set(.3+Math.cos(i*1.3)*.1,.04,.15+Math.sin(i*1.3)*.1);sack.add(n)}}
sack.position.copy(DK).add(V(.6,0,.05));scene.add(sack);sack.visible=false;
const sap=new THREE.Group();{sap.add(mesh(new THREE.CylinderGeometry(.35,.25,.5,14).translate(0,.25,0),new THREE.MeshStandardMaterial({color:'#a05a3a',roughness:.8})));sap.add(mesh(new THREE.CylinderGeometry(.03,.04,1.0,6).translate(0,1.0,0),new THREE.MeshStandardMaterial({color:'#5a4a2a'})));
  /* nutmeg seedling: glossy elliptic leaves on short petioles, alternate up the stem; soil + burlap wrap on the pot rim */
  const lf=new THREE.Shape();lf.moveTo(0,0);lf.quadraticCurveTo(.13,.18,0,.42);lf.quadraticCurveTo(-.13,.18,0,0);const lg=new THREE.ShapeGeometry(lf,8);{const p=lg.attributes.position;for(let j=0;j<p.count;j++)p.setZ(j,-Math.abs(p.getX(j))*.5)}lg.computeVertexNormals();
  const lm=new THREE.MeshStandardMaterial({color:'#2f6a2c',roughness:.35,side:THREE.DoubleSide}),lm2=new THREE.MeshStandardMaterial({color:'#4f8a3c',roughness:.4,side:THREE.DoubleSide});
  for(let i=0;i<11;i++){const y=.62+i*.085,a=i*2.4,l=mesh(lg,i%3?lm:lm2);l.position.set(Math.cos(a)*.03,y,Math.sin(a)*.03);l.rotation.set(-1.05+i*.03,a,0,'YXZ');l.scale.setScalar(.75+((i*7)%5)*.08-i*.02);sap.add(l)}
  sap.add(mesh(new THREE.CylinderGeometry(.33,.33,.04,14).translate(0,.48,0),new THREE.MeshStandardMaterial({color:'#3a2a1e',roughness:1})));sap.add(mesh(new THREE.TorusGeometry(.34,.04,6,16).rotateX(Math.PI/2).translate(0,.5,0),new THREE.MeshStandardMaterial({color:'#9a8058',roughness:1})));scene.add(sap)}
Object.assign(Y,{breda:NOTXT(),crash:NOTXT(),stk:NOTXT(),pala:NOTXT(),abad:makeYear('ABAD 17'),run:makeYear('PULAU RUN'),km:NOTXT(),y64:NOTXT(),na:makeYear('NIEUW AMSTERDAM'),y67:NOTXT()});
//@@STORY
MUSIC_MODE='march';PRESET_B='golden';
const PROPER=new Set(['belanda','new','york','maluku','banda','voc','inggris','pulau','run','nieuw','amsterdam','breda','manhattan','perjanjian','kepulauan']);
const FIX={'fe':'V','se':'C','nyu':'New','niu':'Nieuw','menhetten':'Manhattan'};
const t_hookEnd=A('abad');
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "Belanda pernah menukar Nyu York..." → 'menukar' = dioMan | flash-forward | whoosh | O(DIO,[-4,3,30],[-2,4,20],[-6,5,0]) fov44 | dioMan | 0.84s
// h2 | "demi satu pulau kecil" → 'kecil' = dioRun | cerita | whoosh,thud | V(DIO.x+lerp(8,-8,w),Math.sin(Math.PI*w)*3,DIO.z fov42 | dioRun | 3.04s
// h3 | "di Maluku." → Opa | opa | pop | O(DIO,[3.2,1.7,19],[2.9,1.7,18.6],[.6,1.8,15]) fov40 | Opa | -
// spice | "Abad ke-17, pala lebih" → 'pala' = nut | cerita | timpani | O(SHOW,[5,4.6,8.5],[4.4,4.4,7.6],[0,3.8,0]) fov36 | nut | 5.68s
// gold | "berharga dari emas." → 'emas' = bal | glide | clang | O(SHOW,[10.5,3.6,8.5],[10,3.5,7.8],[6,3.0,0]) fov40 | bal | 7.28s
// banda1 | "Dan pala hanya tumbuh di" → 'tumbuh' = BX([-40,0,-60],[20,20,1… | cerita | - | P3([60,40,90],[50,36,80],sp) fov50 | BX([-40,0,-60],[20,20,1… | 9.12s
// banda2 | "Kepulauan Banda." → 'banda' = BX([-60,0,-70],[-20,25,… | glide | whoosh | P3([30,6,50],[26,6,46],sp) fov46 | BX([-60,0,-70],[-20,25,… | 10.08s
// voc1 | "Belanda lewat Fe O Se ingin" → 'fe' = dutchShips[0] | cerita | timpani | P3([60,4,40],[55,4,36],sp) fov44 | dutchShips[0] | 11.68s
// voc2 | "menguasai semuanya." → 'menguasai' = merchant | cerita | - | V(16,4.5,16) fov30 | merchant | 12.68s
// eng1 | "Masalahnya, Inggris" → 'inggris' = engShip | cerita | pop | P3([-30,3,34],[-27,3,31],sp) fov44 | engShip | 15.16s
// eng2 | "memegang satu pulau mungil:" → 'memegang' = captain | glide | - | P3([10,6.5,17],[9,6.4,16],sp) fov42 | captain | 15.52s
// run | "Pulau Run." → 'run' = Y.run | cerita | timpani | P3([-30,24,40],[-24,20,34],sp) fov46 | Y.run | 17.60s
// size | "Panjangnya cuma sekitar tiga kilometer." → 'kilometer' = runIs | cerita | pop | V(0,70,1) fov44 | runIs | 19.76s
// battle | "Perebutannya berdarah." → 'berdarah' = engShip | cerita | thud | P3([-6,3,30],[-4,3.4,28],sp) fov44 | engShip | 21.44s
// dark1 | "Penduduk asli Banda menjadi" → 'penduduk' = VIL | cerita | wail | P3([70,8,-16],[66,7,-20],sp) fov44 | VIL | 22.32s
// dark2 | "korban kekerasan Fe O Se yang brutal." → 'kekerasan' = VIL | glide | - | P3([60,5,-28],[59,5,-30],sp) fov38 | VIL | 24.24s
// dark3 | "Sejarah kelam yang tidak boleh dilupakan." → Opa | opa | - | P3([61.5,5.7,-26],[61.2,5.7,-26.4],sp) fov40 | Opa | -
// world | "Di belahan dunia lain," → 'dunia' = naLand | cerita | whoosh | P3([NA.x-60,40,80],[NA.x-50,35,70],sp) fov48 | naLand | 29.52s
// na1 | "tahun 1664," → '1664' = naLand | glide | timpani | O(NA,[-30,14,46],[-26,12,42],[0,6,0]) fov46 | naLand | 30.56s
// capture | "Inggris merebut koloni Belanda bernama" → 'merebut' = naFort | cerita | thud | O(NA,[-12,5,52],[-9,5.2,48],[14,5,14]) fov44 | naFort | 32.64s
// na2 | "Niu Amsterdam." → 'amsterdam' = Y.na | cerita | - | O(NA,[14,4,28],[13,4.2,26],[10,8,8]) fov42 | Y.na | 34.64s
// y67 | "Lalu tahun 1667," → '1667' = NAH | cerita | timpani | O(NA,[0,18,60],[0,16,54],[0,8,0]) fov46 | NAH | 36.24s
// treaty | "Perjanjian Breda." → 'breda' = TD | cerita | thud,stamp | ToWorld(V(0,.82,0)) fov40 | TD | 38.56s
// keep1 | "Masing-masing mempertahankan yang sudah dipeg…" → 'mempertahankan' = dioMan,dioRun | glide | - | O(DIO,[0,12,24],[0,11,22],[0,2,0]) fov46 | dioMan,dioRun | 39.84s
// keep2 | "Belanda dapat Run," → 'run' = dioRun | cerita | pop | O(DIO,[15,5,13],[14,5,12],[8,2.5,0]) fov40 | dioRun | 42.32s
// keep3 | "Inggris dapat Menhetten." → 'menhetten' = dioMan | cerita | - | O(DIO,[-22,12,24],[-20,11,22],[-8,6,0]) fov40 | dioMan | 43.68s
// mono | "Untungnya bagi Belanda, monopoli pala aman." → 'monopoli' = merchant | cerita | clang | P3([16,4.5,16],[16.6,4.5,15.4],sp) fov30 | merchant | 45.92s
// smug1 | "Sialnya... bibit pala diselundupkan," → 'bibit' = sap | cerita | click | P3([-25,5.5,27],[-24,5.4,26],sp) fov38 | sap | 48.64s
// smug2 | "ditanam di koloni lain," → 'ditanam' = sap | cerita | - | P3([-6,6.2,12],[-6.4,6,11.4],sp) fov38 | sap | 50.29s
// crash | "dan harganya runtuh." → 'runtuh' = bal | cerita | thud,creak,clang | O(SHOW,[11.5,3.6,8.5],[10.8,3.4,7.8],[6,2.4,0]) fov44 | bal | 52.40s
// stock1 | "Bayangkan menukar saham perusahaan rintisan..." → Opa | opa · glide | pop,tick | O(DIO,[1.45,1.9,21.8],[1.45,1.9,21.2],[1.45,1.6, fov46 | Opa | -
// stock2 | "demi satu karung bumbu dapur." → Opa | opa | - | O(DIO,[2.2,1.8,19.6],[2.1,1.8,19.2],[1.65,1.45,1 fov40 | Opa | -
// today1 | "Hari ini, Menhetten jadi" → 'menhetten' = SKY | cerita | whoosh | O(NA,[-40,10,60],[-34,12,54],[0,20,0]) fov48 | SKY | 58.76s
// today2 | "pusat keuangan dunia." → 'keuangan' = SKY | cerita | - | O(NA,[-1.2,2.15,17.1],[-1.8,2.25,16.9],[-26,10.5,8.5]) fov54 (trotoar) | SKY | 59.92s
// quiet | "Run? Tetap pulau sunyi penghasil pala." → 'sunyi' = runIs | cerita | pop,whoosh | P3([14,8,24],[12,8.4,22],sp) fov44 | runIs | 62.32s
// final1 | "Karena kadang, harga" → Opa | opa | - | O(DIO,[2.8,1.8,19.8],[2.6,1.8,19.4],[.6,1.7,15]) fov40 | Opa | -
// final2 | "sesuatu..." → Opa | opa · glide | - | O(DIO,[1.6,1.8,18.2],[1.5,1.8,17.9],[.6,1.8,15]) fov36 | Opa | -
// final3 | "tergantung zamannya." → Opa | opa | - | HOSTCAM (Opa) | Opa | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[[0,'h1'],[A('demi',1),'h2'],[A('di',1),'h3'],
  [A('abad'),'spice'],[A('berharga'),'gold'],[A('dan',1),'banda1'],[A('kepulauan'),'banda2'],[A('belanda',2),'voc1'],[A('menguasai'),'voc2'],
  [A('masalahnya'),'eng1'],[A('memegang'),'eng2'],[A('pulau',3),'run'],[A('panjangnya'),'size'],[A('perebutannya'),'battle'],
  [A('penduduk'),'dark1'],[A('korban'),'dark2'],[A('sejarah'),'dark3'],
  [A('di',3),'world'],[A('tahun',1),'na1'],[A('inggris',2),'capture'],[A('nieuw'),'na2'],[A('lalu'),'y67'],[A('perjanjian'),'treaty'],
  [A('masing-masing'),'keep1'],[A('belanda',4),'keep2'],[A('inggris',3),'keep3'],[A('untungnya'),'mono'],
  [A('sialnya'),'smug1'],[A('ditanam'),'smug2'],[A('dan',2),'crash'],[A('bayangkan'),'stock1'],[A('demi',2),'stock2'],
  [A('hari'),'today1'],[A('pusat'),'today2'],[A('run',3),'quiet'],[A('karena'),'final1'],[A('sesuatu'),'final2'],[A('tergantung'),'final3'],[END+5,'end']];
const FLASH_FWD=['h1']; // hook = klimaks: Manhattan ditukar dengan Pulau Run
const HOST_SHOTS=['h3','dark3','stock1','stock2','final1','final2','final3'];
const GLIDE={banda2:.8,eng2:.6,na1:.7,gold:0.8,dark2:0.8,keep1:0.8,stock1:0.8,final2:0.8};
CAP_HIDE.push([A('abad'),A('ke-17',1,true)],[A('pulau',3),A('run',1,true)],[A('nieuw'),A('amsterdam',1,true)]);
const DIPS=[[A('penduduk'),'#000000',.3],[A('di',3),'#0b0d14',.3],[A('hari'),'#0b0d14',.3]];
const IRIS=[[A('bayangkan'),.5],[A('karena'),.5]];
const FLASHES=[];
const IMPACTS=[[.05,.04],[A('demi',1)+.4,.06],[A('di',1),.05],[t_hookEnd,.04],[A('emas'),.05],[A('run',1),.06],[A('berdarah'),.08],[A('merebut'),.07],[A('breda'),.05],[A('runtuh'),.07],[A('zamannya'),.04]];
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),g=smoother(clamp(lt/1.0)),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:0,pb:'golden',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],a[1],o.z+a[2]],[o.x+b[0],b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],l[1],o.z+l[2])};
  switch(s.id){
    case 'h1': O(DIO,[-4,3,30],[-2,4,20],[-6,5,0]);r.fov=44;r.creep=.004;break;
    case 'h2': {const w=smoother(seg(t,s.t0+.2,s.t1-.1)),R=V(DIO.x+lerp(8,-8,w),Math.sin(Math.PI*w)*3,DIO.z);r.pos=V(DIO.x+lerp(4,-4,w)*.5,R.y+4.5,DIO.z+15);r.look=R.clone().add(V(0,1.2,0));r.fov=42}break;break;
    case 'h3': O(DIO,[3.2,1.7,19],[2.9,1.7,18.6],[.6,1.8,15]);r.fov=40;r.dof=.5;r.focus=V(DIO.x+.6,1.5,15);break;
    case 'spice': O(SHOW,[5,4.6,8.5],[4.4,4.4,7.6],[0,3.8,0]);r.fov=36;r.preset=1;r.pb='night';r.dof=.4;r.focus=V(SHOW.x,3.4,0);r.creep=.004;break;
    case 'gold': O(SHOW,[10.5,3.6,8.5],[10,3.5,7.8],[6,3.0,0]);r.fov=40;r.preset=1;r.pb='night';break;
    case 'banda1': r.pos=P3([60,40,90],[50,36,80],sp);r.look=V(-10,4,-20);r.fov=50;r.creep=0;break;
    case 'banda2': r.pos=P3([30,6,50],[26,6,46],sp);r.look=V(-40,12,-50);r.fov=46;break;
    case 'voc1': r.pos=P3([60,4,40],[55,4,36],sp);r.look=V(30,6,12);r.fov=44;break;
    case 'voc2': r.pos=V(16,4.5,16);r.look=V(25.6,3.2,5.2);r.fov=30;break;
    case 'eng1': r.pos=P3([-30,3,34],[-27,3,31],sp);r.look=V(-14,6,16);r.fov=44;break;
    case 'eng2': r.pos=P3([10,6.5,17],[9,6.4,16],sp);r.look=V(2,7,4);r.fov=42;break;
    case 'run': r.pos=P3([-30,24,40],[-24,20,34],sp);r.look=V(0,3,0);r.fov=46;r.creep=0;break;
    case 'size': r.pos=V(0,lerp(96,88,sp),1);r.look=V(0,0,0);r.fov=44;r.creep=0;break;
    case 'battle': r.pos=P3([-6,3,30],[-4,3.4,28],sp);r.look=V(-14,4,16);r.fov=44;r.roll=-4;break;
    case 'dark1': r.pos=P3([70,8,-16],[66,7,-20],sp);r.look=V(55,4,-40);r.fov=44;r.preset=1;r.pb='night';break;
    case 'dark2': r.pos=P3([60,5,-28],[59,5,-30],sp);r.look=V(55,5,-40);r.fov=38;r.preset=1;r.pb='night';break;
    case 'dark3': r.pos=P3([61.5,5.7,-26],[61.2,5.7,-26.4],sp);r.look=V(58.6,5.6,-30.4);r.fov=40;r.preset=1;r.pb='night';r.dof=.5;r.focus=V(58.6,5.4,-30.4);break;
    case 'world': r.pos=P3([NA.x-60,40,80],[NA.x-50,35,70],sp);r.look=V(NA.x,4,0);r.fov=48;r.preset=.3;r.creep=0;break;
    case 'na1': O(NA,[-30,14,46],[-26,12,42],[0,6,0]);r.fov=46;r.preset=.3;break;
    case 'capture': O(NA,[-12,5,52],[-9,5.2,48],[14,5,14]);r.fov=44;r.preset=.3;break;
    case 'na2': O(NA,[14,4,28],[13,4.2,26],[10,8,8]);r.fov=42;r.preset=.3;break;
    case 'y67': O(NA,[0,18,60],[0,16,54],[0,8,0]);r.fov=46;r.preset=.6;break;
    case 'treaty': {const L=TD.localToWorld(V(0,.82,0));r.pos=L.clone().add(V(lerp(.45,.35,sp),lerp(1.05,.9,sp),lerp(1.1,.9,sp)));r.look=L;r.fov=40;r.creep=0}break;   /* down onto the treaty as the seal lands */
    case 'keep1': O(DIO,[0,12,24],[0,11,22],[0,2,0]);r.fov=46;break;
    case 'keep2': O(DIO,[15,5,13],[14,5,12],[8,2.5,0]);r.fov=40;break;
    case 'keep3': O(DIO,[-22,12,24],[-20,11,22],[-8,6,0]);r.fov=40;break;
    case 'mono': r.pos=P3([16,4.5,16],[16.6,4.5,15.4],sp);r.look=V(25.6,3.2,5.2);r.fov=30;r.fov=38;break;
    case 'smug1': r.pos=P3([-25,5.5,27],[-24,5.4,26],sp);r.look=V(-16,3,16);r.fov=38;r.preset=1;r.pb='night';break;
    case 'smug2': r.pos=P3([-6,6.2,12],[-6.4,6,11.4],sp);r.look=V(-6,4.6,6);r.fov=38;r.preset=.6;break;
    case 'crash': O(SHOW,[11.5,3.6,8.5],[10.8,3.4,7.8],[6,2.4,0]);r.fov=44;r.preset=1;r.pb='night';break;   /* back to the nutmeg-vs-gold balance: now gold wins */
    case 'stock1': O(DIO,[1.45,1.9,21.8],[1.45,1.9,21.2],[1.45,1.6,14.8]);r.fov=46;break;
    case 'stock2': O(DIO,[2.2,1.8,19.6],[2.1,1.8,19.2],[1.65,1.45,15]);r.fov=40;r.creep=.003;break;
    case 'today1': O(NA,[-40,10,60],[-34,12,54],[0,20,0]);r.fov=48;r.preset=1;r.pb='dusk';r.creep=0;break;
    case 'today2': O(NA,[-1.2,2.15,17.1],[-1.8,2.25,16.9],[-26,10.5,8.5]);r.fov=54;r.preset=1;r.pb='dusk';r.creep=0;break;   /* kerb-level: taxi sweeps by below, towers climb above */
    case 'quiet': r.pos=P3([14,8,24],[12,8.4,22],sp);r.look=V(0,5,0);r.fov=44;r.preset=1;r.pb='golden';break;
    case 'final1': O(DIO,[2.8,1.8,19.8],[2.6,1.8,19.4],[.6,1.7,15]);r.fov=40;r.preset=1;r.dof=.5;r.focus=V(DIO.x+.6,1.5,15);break;
    case 'final2': O(DIO,[1.6,1.8,18.2],[1.5,1.8,17.9],[.6,1.8,15]);r.fov=36;r.preset=1;r.creep=.004;break;
    default: O(DIO,[2.8,2,19.8],[6,5,26],[0,2,8]);r.fov=44;r.preset=1;r.creep=0;
  }
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}

// Narasi → Layar (STANDAR 001)
const BX=(a,b)=>()=>[a,b];
const SUBJ={
  h1:{say:'menukar',at:subjBox(dioMan)}, h2:{say:'kecil',at:subjBox(dioRun)}, spice:{say:'pala',at:subjBox(nut)}, gold:{say:'emas',at:subjBox(bal)},
  banda1:{say:'tumbuh',at:BX([-40,0,-60],[20,20,10])}, banda2:{say:'banda',at:BX([-60,0,-70],[-20,25,-30])}, voc1:{say:'fe',at:subjBox(dutchShips[0])}, voc2:{say:'menguasai',at:subjBox(merchant)},
  eng1:{say:'inggris',at:subjBox(engShip)}, eng2:{say:'memegang',at:subjBox(captain)}, run:{say:'run',at:subjBox(Y.run)}, size:{say:'kilometer',at:subjBox(runIs)}, battle:{say:'berdarah',at:subjBox(engShip)},
  dark1:{say:'penduduk',at:subjBox(...VIL)}, dark2:{say:'kekerasan',at:subjBox(...VIL)}, world:{say:'dunia',at:subjBox(naLand)}, na1:{say:'1664',at:subjBox(naLand)}, capture:{say:'merebut',at:subjBox(naFort)},
  na2:{say:'amsterdam',at:subjBox(Y.na)}, y67:{say:'1667',at:subjBox(NAH)}, treaty:{say:'breda',at:subjBox(TD)}, keep1:{say:'mempertahankan',at:subjBox(dioMan,dioRun)}, keep2:{say:'run',n:2,at:subjBox(dioRun)},
  keep3:{say:'menhetten',at:subjBox(dioMan)}, mono:{say:'monopoli',at:subjBox(merchant)}, smug1:{say:'bibit',at:subjBox(sap)}, smug2:{say:'ditanam',at:subjBox(sap)}, crash:{say:'runtuh',at:subjBox(bal)},
  today1:{say:'menhetten',n:2,at:subjBox(SKY)}, today2:{say:'keuangan',at:subjBox(SKY)}, quiet:{say:'sunyi',at:subjBox(runIs)},
};
// QA_OK — ditinjau 6 Des 2026 (contact sheet + frame CAM): temuan qa-clip ini sengaja/positif palsu.
//   PROP/CHAR = kotak-batas grup yang bertumpuk (deret kendaraan, bangunan latar, benda di dalam tenda/ruang, benda parkir di y −200)
//   CAM = kamera di dalam kotak-batas grup besar (interior sengaja: tenda, kabin, terowongan; atau grup latar), frame dicek bersih
//   EDGE = figuran di tepi frame pada shot rapat, bukan subjek
const QA_OK={'*':["PROP galleon@24,-0,4 × galleon@33,-0,16", "PROP Group@0,6,14 × galleon@-14,-0,16", "CAM  in galleon@-14,-0,16", "CHAR char:dutch17 menembus galleon@24,-0,4", "CHAR char:english17 menembus Group@2,4,4", "CHAR char:english17 menembus galleon@-14,-0,16", "PROP Group@0,0,0 × Group@0,0,0", "PROP Group@0,0,0 × Group@2,4,4", "PROP Group@598,3,0 × Group@602,3,0", "PROP Group@601,3,0 × Group@599,3,0", "PROP galleon@-14,-0,16 × Group@-16,2,16", "PROP galleon@24,-0,4 × galleon@33,-0,11", "PROP galleon@27,-0,6 × galleon@36,-0,13", "PROP galleon@33,-0,11 × galleon@42,-1,18", "PROP galleon@36,-0,13 × galleon@45,-0,20"]};
// LIGHT_FIX — cahaya terbaca per shot (tools/qa-light.mjs --fix): key = lampu lembut dari kamera, exp = pengali eksposur
const LIGHT_FIX={today1:{key:0.8,exp:1},today2:{key:0.8,exp:1},eng2:{key:1.4,exp:1}};
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>S.whoosh(w)],[A('demi',1)+.4,(S,w)=>{S.whoosh(w);S.thud(w+.3,.6)}],[A('di',1),(S,w)=>S.pop(w)],[t_hookEnd-.05,(S,w)=>S.whoosh(w)],[A('ke-17'),(S,w)=>S.timpani(w)],
  [A('emas'),(S,w)=>S.clang(w,1200,.5)],[A('banda',1),(S,w)=>S.whoosh(w)],[A('fe',1),(S,w)=>S.timpani(w)],[A('inggris',1),(S,w)=>S.pop(w)],[A('run',1),(S,w)=>S.timpani(w)],[A('tiga'),(S,w)=>S.pop(w)],
  [A('berdarah')-.3,(S,w)=>{S.thud(w,1);S.thud(w+.4,.8)}],[A('penduduk'),(S,w)=>S.wail(w,1.6,.25)],[A('di',3),(S,w)=>S.whoosh(w)],[A('1664'),(S,w)=>S.timpani(w)],[A('merebut'),(S,w)=>{S.thud(w,1);S.thud(w+.5,.8)}],
  [A('1667'),(S,w)=>S.timpani(w)],[A('breda'),(S,w)=>S.thud(w,.6)],[A('run',2),(S,w)=>S.pop(w)],[A('manhattan',1),(S,w)=>S.pop(w)],[A('aman'),(S,w)=>S.clang(w,1400,.4)],
  [A('diselundupkan'),(S,w)=>S.click(w)],[A('runtuh'),(S,w)=>S.thud(w,.9)],[A('bayangkan'),(S,w)=>S.pop(w)],[A('hari'),(S,w)=>S.whoosh(w)],[A('run',3),(S,w)=>S.pop(w)],[A('karena')-.15,(S,w)=>S.whoosh(w)],
  /*explainer-sfx*/...[[A('perjanjian')+.9,(S,w)=>S.stamp(w)],[A('runtuh')-.4,(S,w)=>{S.creak(w,1);S.clang(w+.6,520,.4)}],[A('saham'),(S,w)=>S.tick(w,7,.5)],[A('karung'),(S,w)=>S.thud(w,.5)]].filter(e=>e[0]>.3),
];
/* ambience beds per location (camera position → set) */
function ambBeds(t){let p;try{p=rig(t).pos}catch(e){return {sea:.4,birds:.3,wind:.25}}if(!p)return {sea:.4,birds:.3,wind:.25};if(p.y>60)return {wind:.5,sea:.2};const R=[[SHOW,25,{room:.3}],[NA,60,{harbor:.35,gulls:.3,birds:.2}],[DIO,40,{sea:.35,wind:.25,gulls:.2}]];for(const [c,r,b] of R){const dx=p.x-c.x,dz=p.z-c.z;if(dx*dx+dz*dz<r*r)return b}return {sea:.4,birds:.3,wind:.25}}
function ambience(t){const a=ambience0(t)||{};return{...a,beds:{...ambBeds(t),...(a.beds||{})}}}
function ambience0(t){return{engine:0,strain:0}}
//@@UPDATE
  const shS=shotAt(t),ltS=t-shS.t0;_sm=0;SMOKE.forEach(m=>m.visible=false);
  waves(t);
  // ships: Dutch fleet sailing in, English ship off Run
  dutchShips.forEach((s2,i)=>{const k=sid==='voc1'?seg(t,shS.t0,shS.t1):1;s2.position.set(30+i*9-k*6,-.4+Math.sin(t+i)*.12,8+i*7-k*4+(i&&['voc2','mono'].includes(sid)?5:0));s2.rotation.set(0,Math.PI*.8,Math.sin(t*.8+i)*.03);s2.userData.flags.forEach(f=>f.userData.wave(t+i))});
  engShip.visible=sid!=='quiet';engShip.position.set(-14,-.4+Math.sin(t*1.1)*.12,16);engShip.rotation.set(0,.4,Math.sin(t*.7)*.03);engShip.userData.flags.forEach(f=>f.userData.wave(t));
  engShips2.forEach((s2,i)=>{s2.position.set(NA.x+26+i*12,-.4,NA.z+34+i*6);s2.rotation.set(0,Math.PI*.6,Math.sin(t*.8+i)*.03);s2.userData.flags.forEach(f=>f.userData.wave(t+i));s2.visible=['capture','na1','na2','world'].includes(sid)});
  fort.userData.flag.userData.wave(t);naFort.userData.fN.userData.wave(t);naFort.userData.fE.userData.wave(t);
  const naEng=t>A('merebut')+.4;naFort.userData.fN.visible=!naEng;naFort.userData.fE.visible=naEng;
  if(sid==='battle'){for(let i=0;i<12;i++){const ph=(t*.8+i/12)%1;smoke(V(-14+(i%3)*1.4,2+ph*3,16+(i%4)*.6-1),.6+ph*1.6,.5*(1-ph))}for(let i=0;i<8;i++){const ph=(t*.8+i/8)%1;smoke(V(26+(i%3)*2,2+ph*3,14),.6+ph*1.6,.5*(1-ph))}}
  if(sid==='capture'){for(let i=0;i<14;i++){const ph=(t*.8+i/14)%1;smoke(V(NA.x+16+(i%2)*10,2+ph*3,NA.z+38),.8+ph*2,.5*(1-ph))}}
  if(['dark1','dark2','dark3'].includes(sid)){for(let i=0;i<16;i++){const ph=(t*.3+i/16)%1;const h=VIL[i%4].position;smoke(V(h.x+Math.sin(i)*1.5,h.y+3+ph*8,h.z),1+ph*2.4,.4*(1-ph))}}
  {const on=['smug1','smug2'].includes(sid);smugL.visible=smugM.visible=on}
  {const ev=['today1','today2'].includes(sid)?1:0;if(SKY.userData.ev!==ev){SKY.userData.ev=ev;SKY.children.forEach(b=>b.userData.night?.(ev))}}
  // giant nutmeg spin + balance tips toward the nutmeg
  nut.rotation.y=t*.6;
  // New Amsterdam → Manhattan
  const modern=['today1','today2'].includes(sid);NAH.visible=!modern;SKY.visible=modern;
  if(modern){TAXI.forEach((c,i)=>{let u=((c.x0+c.v*t)%92+92)%92;if(sid==='today2'&&i===1)u=46+lerp(2.4,10.5,seg(t,shS.t0,shS.t1));   /* today2: one taxi sweeps past the kerb camera */
    c.g.position.set(NA.x+c.dir*(u-46),1.94,c.z);kendaraan.roll(c.g,u/.33)});const k=sid==='today1'?smoother(seg(t,shS.t0,shS.t0+1.6)):1;SKY.children.forEach((b,i)=>{const s0=b.userData.s0;if(s0)b.scale.set(s0,s0*Math.max(.01,clamp(k*1.4-i*.01)),s0)})}
  mill.userData.hub.rotation.z=t*.8;
  // diorama swap: hook (Manhattan → Run) and keep (status quo)
  const sw=(()=>{if(sid==='h1')return 0;if(sid==='h2')return smoother(seg(t,shS.t0+.2,shS.t1-.1));if(['keep1','keep2','keep3'].includes(sid))return sid==='keep1'?1-smoother(seg(t,shS.t0+.2,shS.t1)):0;return 1})();
  dioMan.position.set(DIO.x+lerp(-8,8,sw),Math.sin(Math.PI*sw)*3,DIO.z);dioRun.position.set(DIO.x+lerp(8,-8,sw),Math.sin(Math.PI*sw)*3,DIO.z);
  dioFlags.forEach(([p2,f],i)=>{const on=['keep2','keep3','quiet'].includes(sid)||t>A('belanda',4);p2.visible=f.visible=on;f.userData.wave(t)});
  // smuggled sapling
  sap.visible=['smug1','smug2'].includes(sid);if(sid==='smug1')sap.position.set(-16,2.4,16);if(sid==='smug2')sap.position.set(-6,4,6);
  // people
  [merchant,captain].forEach(c=>c.visible=false);
  if(['voc2','mono'].includes(sid)){merchant.visible=true;merchant.position.copy(dutchShips[0].localToWorld(V(-1.2,3.02,0)));billboardY(merchant);redraw(merchant,{expr:sid==='mono'?'grin':'smirk',armL:[1.6,.5],handL:sid==='mono'?'open':'point',blink:blinkAt(t)})}
  if(sid==='eng2'){captain.visible=true;captain.position.set(5.6,4.03,7.4);billboardY(captain);redraw(captain,{expr:'stern',armR:[2.4,2.2],handR:'open',blink:blinkAt(t)})}
  if(false&&sid==='smug1'){captain.visible=true;captain.position.set(-16.8,2.3,16.6);   /* 3D: posisi lama ada di dalam lambung kapal (tak terlihat juga di versi 2D) */billboardY(captain);redraw(captain,{expr:'smirk',armL:[1.2,1.6],armR:[1.2,1.6],look:-1})}
  // cards on the diorama stage
  {const on=sid==='treaty';TD.visible=on;if(on){if(!tPaper.userData.d){redraw(treatyCard,{k:1});tPaper.userData.d=1}const k=smoother(seg(t,shS.t0+.5,shS.t0+.9)),u=smoother(seg(t,shS.t0+1.2,shS.t0+1.6));seal.position.set(.1,lerp(1.15,.815,k)+u*.25,.16);wax.visible=k>=1}pop3D(Y.breda,t,shS.t0+.95,TD.localToWorld(V(0,1.12,0)).toArray(),.07,-.3,on)}
  {const on=sid==='crash';bal.userData.setTilt(on?lerp(-.22,.3,smoother(seg(t,shS.t0+.2,shS.t1))):(sid==='gold'?lerp(0,-.22,smoother(seg(t,shS.t0+.2,shS.t0+1.2))):0));pop3D(Y.crash,t,A('runtuh'),[SHOW.x+6,5.2,SHOW.z],.9,0,on)}
  {const on=sid==='stock1'||sid==='stock2';STKB.forEach((b,i)=>{b.visible=on;if(on){const k=clamp((t-A('saham')-i*.12)/.5);b.scale.y=Math.max(.01,backOut(k)*(.12+Math.pow(i/6,2.4)*1.6))}});sack.visible=on&&t>A('karung')-.2;if(sack.visible)sack.scale.setScalar(Math.max(.01,backOut(clamp((t-A('karung')+.2)/.3))));
   pop3D(Y.stk,t,A('saham'),DK.clone().add(V(1.6,1.95,-.6)).toArray(),.16,0,on);pop3D(Y.pala,t,A('karung'),DK.clone().add(V(.6,.95,.05)).toArray(),.11,0,on)}
  treatyCard.visible=false;if(0){treatyCard.position.set(DIO.x+.9,1.0,15.2);billboardY(treatyCard);popCard(treatyCard,t,shS.t0);redraw(treatyCard,{k:+clamp((t-shS.t0-.6)/.4).toFixed(2)})}
  priceCard.visible=false;if(0){priceCard.position.set(DIO.x+.9,1.0,15.2);billboardY(priceCard);popCard(priceCard,t,shS.t0);redraw(priceCard,{k:+seg(t,shS.t0,shS.t1).toFixed(2)})}
  stockCard.visible=false;if(0){stockCard.position.set(DIO.x+2.4,1.0,14.2);billboardY(stockCard);popCard(stockCard,t,A('bayangkan'));redraw(stockCard,{k:+seg(t,A('bayangkan'),A('hari')).toFixed(2)})}
  const stage=['h3','treaty','crash','stock1','stock2','final1','final2','final3'].includes(sid);stageDeck.visible=stage||['keep1','keep2','keep3','h1','h2'].includes(sid);
  // Opa
  const showH=HOST_SHOTS.includes(sid);host.visible=showH;hostShadow.visible=showH;
  if(showH){let hp=[DIO.x+.6,15],hy=1.0,st={expr:'smirk'};
    if(sid==='h3')st={expr:'grin',armL:[1.5,.1],handL:'point',armR:[.25,.2],handR:'baton',look:-.5};
    if(sid==='dark3'){hp=[58.6,-30.4];hy=3.9;st={expr:'sad',armR:[.25,.2],handR:'baton'}}
    if(sid==='stock1')st={expr:'grin',armR:[1.4,.5],handR:'open',armL:[.25,.2],handL:'baton'};
    if(sid==='stock2')st={expr:'deadpan',armR:[1.8,.1],handR:'point',armL:[.25,.2],handL:'baton'};
    if(sid==='final1')st={expr:'smirk',armL:[1.45,.1],handL:'point',armR:[.25,.2],handR:'baton'};
    if(sid==='final2')st={expr:'deadpan',armR:[.25,.2],handR:'baton'};
    if(sid==='final3')st={expr:'wink',armR:[1.6,1.6],handR:'fist',armL:[.2,.2]};
    const cont=['stock2','final2','final3'].includes(sid);const pop=cont?1:backOut((t-shS.t0)/.3);
    host.scale.setScalar(Math.max(.05,pop));host.position.set(hp[0],hy,hp[1]);hostShadow.position.set(hp[0]+.12,hy+.08,hp[1]);hostShadow.scale.set(1.1*pop,.42*pop,1);
    const talk=speaking(t)?+(.25+.75*Math.abs(Math.sin(t*15.7))).toFixed(1):0;
    redraw(host,{...st,talk,blink:blinkAt(t+1.7),bob:Math.round(Math.sin(t*3)*3),wind:+(Math.sin(t*1.7)*.8).toFixed(2)});billboardY(host)}
  // 3D text
  pop3D(Y.abad,t,A('abad'),[SHOW.x,6.4,0],1.0,0,sid==='spice');
  pop3D(Y.run,t,A('pulau',3),[0,12,0],2.4,0,sid==='run');
  DIM.visible=sid==='size';if(DIM.visible){const k=smoother(seg(t,A('tiga')-.15,A('kilometer')+.1)),L=14.2*k;DIM.getObjectByName('bar').scale.x=Math.max(.001,2*L);DIM.getObjectByName('e-1').position.x=-L;DIM.getObjectByName('e1').position.x=L;DIM.getObjectByName('e-1').visible=DIM.getObjectByName('e1').visible=k>.02}
  pop3D(Y.km,t,A('tiga'),[0,18,0],2.6,0,sid==='size');
  pop3D(Y.y64,t,A('1664'),[NA.x,18,NA.z],2.6,0,sid==='na1');
  pop3D(Y.na,t,A('nieuw'),[NA.x+10,14,NA.z+8],1.4,0,sid==='na2');
  pop3D(Y.y67,t,A('1667'),[NA.x,20,NA.z],3,0,sid==='y67');
