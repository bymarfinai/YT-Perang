//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
window.OPA_KELUAR=true;   // penutup: setelah narasi selesai Opa berjalan keluar frame (bukan hilang)
window.GERAK_CC=true;   // gerak tokoh CozyClay (assets/gerak, tools/cozyclay): jalan, diam, transisi gestur, aksi — harus DI DALAM //@@SET
const NOTXT=()=>{const g=new THREE.Group();g.userData.noFit=1;return g}; /* [uji] teks dibuang demi layar bersih */
// 003 — ported from the first-generation episode.html (tools/port-legacy.py + port-wrap.py), then restyled.
CINE={light:{sun:1.6,hemi:.52,fill:.85,el:[12,24],exp:1.1},bloom:{amt:.42,th:1},grade:{split:.5,warm:.5,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.5,cool:.4},flash:"#ffe2b0",noHookFlash:true};
ENVOPT={particles:"leaves",birds:8,wind:1.2,clouds:false};

/* Forma town houses replace the template's box houses (same footprint) */
{const tints=['#ffffff','#ffe6cc','#fff1d6','#f2e6e0','#e8f0e0'];houses.forEach((h,i)=>{const b=h.children[1].geometry.parameters,st=b.height<4.2?'ceko':'ceko2',W0=st==='ceko'?5.2:7.2;
  const f=formaActor('fasad-'+st,{seed:10+i,lit:.12,tint:tints[i%5]});f.position.copy(h.position);f.rotation.y=h.rotation.y;f.scale.setScalar(Math.min(1.12,b.width/W0));scene.add(f);h.visible=false})}
TOWN.forEach(o=>{if(o.isMesh&&o.material&&o.material.color&&o.material.color.getHexString()==='3d86b8')o.material.roughness=.62});
/* set dressing (Forma kit): the trials camp behind Opa's spot — sandbag wall, crates, fuel drums, a rope coil */
[[-.6,-109.2,0],[.0,-109.25,.05],[.6,-109.2,-.05],[1.2,-109.25,0],[1.8,-109.2,.05],[-.3,-109.2,0,.14],[.3,-109.25,0,.14],[.9,-109.2,0,.14],[1.5,-109.25,0,.14]].forEach(([x,z,r,y=0],i)=>barang('karung-pasir',{pos:[x+3.2,y,z],ry:r,seed:900+i}));
barang('peti-tumpuk',{pos:[7.2,0,-107.8],ry:-.5,seed:911});barang('drum',{pos:[-1.2,0,-107.6],seed:912});barang('drum-merah',{pos:[-.6,0,-108.1],ry:.6,seed:913});barang('tali',{pos:[6.0,0,-106.2],seed:914});barang('peti-besar',{pos:[-3.4,0,-108.6],ry:.3,seed:915});
makeMist([{c:V(0,0,-190),r:[260,40],n:18,s:[30,60],y:[1,6],op:.2},{c:V(0,0,-120),r:[320,280],n:16,s:[60,120],y:[70,110],op:.3,drift:3}],{seed:3});


/* =====================================================================
   EPISODE 003 ASSETS — The Great Panjandrum on a holiday beach
   ===================================================================== */
const SHORE=-134,WALLZ=-104;
// ---- the Panjandrum: two 3 m steel-tread wooden wheels, explosive drum, cordite rockets ----
function makePanj(){
  const g=new THREE.Group(),R=1.5,rot=new THREE.Group();rot.position.y=R;g.add(rot);
  const wood=M(rep(TX.wood,1.2,.4),'#a57d4c'),steel=new THREE.MeshStandardMaterial({color:'#7a7d84',roughness:.5,metalness:.12}),
        drumM=new THREE.MeshStandardMaterial({map:oliveTex,color:'#b9bfa4',roughness:.6,metalness:.05}),
        rkM=new THREE.MeshStandardMaterial({color:'#b03a2e',roughness:.6}),cap=new THREE.MeshStandardMaterial({color:'#2b2626',roughness:.6});
  const flames=[],rockets=[],wheels=[];
  const wheel=(z,nR)=>{const w=new THREE.Group();w.position.z=z;rot.add(w);wheels.push(w);
    const band=mesh(new THREE.CylinderGeometry(R,R,.32,48,1,true).rotateX(Math.PI/2),steel.clone());band.material.side=THREE.DoubleSide;w.add(band);
    [-.16,.16].forEach(o=>addTo(w,new THREE.TorusGeometry(R,.05,6,48),steel,0,0,o));
    addTo(w,new THREE.TorusGeometry(R-.22,.09,8,40),M(null,'#8a6038'));
    for(let i=0;i<10;i++){const sp=addTo(w,new THREE.BoxGeometry(.13,2*R-.3,.13),wood);sp.rotation.z=i/10*Math.PI}
    addTo(w,new THREE.CylinderGeometry(.32,.32,.4,16).rotateX(Math.PI/2),steel);
    for(let i=0;i<nR;i++){const a=i/nR*Math.PI*2+.13,rr=R-.42,side=(i%2?1:-1)*.1;
      const rk=new THREE.Group();rk.position.set(Math.cos(a)*rr,Math.sin(a)*rr,side);rk.rotation.z=a;w.add(rk);
      addTo(rk,new THREE.CylinderGeometry(.075,.075,.7,10),rkM);addTo(rk,new THREE.ConeGeometry(.075,.16,10),cap,0,.43,0);
      const fl=mesh(new THREE.ConeGeometry(.09,.5,10,1,true),new THREE.MeshBasicMaterial({color:'#ffb347',transparent:true,opacity:.92,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}),false,false);
      fl.rotation.z=Math.PI;fl.position.y=-.6;fl.layers.set(L_FX);rk.add(fl);fl.userData.wheel=wheels.length-1;fl.userData.i=i;flames.push(fl);rockets.push(rk)}
  };
  wheel(-1.15,18);wheel(1.15,18);
  const third=new THREE.Group();rot.add(third);
  {const band=mesh(new THREE.CylinderGeometry(R,R,.2,40,1,true).rotateX(Math.PI/2),steel.clone());band.material.side=THREE.DoubleSide;third.add(band);for(let i=0;i<6;i++){const sp=addTo(third,new THREE.BoxGeometry(.1,2*R-.3,.1),wood);sp.rotation.z=i/6*Math.PI}}
  third.visible=false;
  const drumMesh=addTo(rot,new THREE.CylinderGeometry(.78,.78,2.0,28).rotateX(Math.PI/2),drumM.clone());
  // sinar-X (drum2): isi drum = ±2 ton bahan peledak dalam kaleng-kaleng yang tersusun melingkari poros
  const xr=new THREE.Group();xr.visible=false;rot.add(xr);{const em=new THREE.MeshStandardMaterial({color:'#e0602a',emissive:'#ff5a1a',emissiveIntensity:.0,roughness:.6}),lid=new THREE.MeshStandardMaterial({color:'#5a4a2a',roughness:.7});
   [[.32,7],[.6,13]].forEach(([rr,n])=>{for(let i=0;i<n;i++){const a=i/n*Math.PI*2+rr;[-.62,0,.62].forEach(z=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.52,10).rotateX(Math.PI/2),em);c.position.set(Math.cos(a)*rr,Math.sin(a)*rr,z);xr.add(c)})}});xr.userData.em=em}
  [-.95,0,.95].forEach(z=>addTo(rot,new THREE.TorusGeometry(.79,.05,6,28),steel,0,0,z));
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2;addTo(rot,new THREE.CylinderGeometry(.035,.035,.06,6).rotateX(Math.PI/2),steel,Math.cos(a)*.6,Math.sin(a)*.6,1.01)}
  addTo(rot,new THREE.CylinderGeometry(.12,.12,2.7,10).rotateX(Math.PI/2),steel);
  g.userData={rot,flames,rockets,third,wheels,R,drumMesh,xr};return g;
}
const panj=makePanj();scene.add(panj);
// smoke trail + sparks
const PUFF=90;const puffs=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.45,1),new THREE.MeshStandardMaterial({color:'#f4f1ec',emissive:'#6d6a66',roughness:1,transparent:true,opacity:.8,depthWrite:false}),PUFF);puffs.frustumCulled=false;puffs.layers.set(L_FX);scene.add(puffs);
const puffSeed=[...Array(PUFF)].map(()=>[R(),R(),R(),R()]);
// explosion
const boomBall=new THREE.Mesh(new THREE.IcosahedronGeometry(1,3),new THREE.MeshBasicMaterial({color:'#ffcf6a',transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));boomBall.layers.set(L_FX);scene.add(boomBall);
const debris=[];{const wood=M(rep(TX.wood,.4,.4),'#a57d4c'),st=new THREE.MeshStandardMaterial({color:'#4a4b50',roughness:.5,metalness:.5}),rk=new THREE.MeshStandardMaterial({color:'#7a2a24',roughness:.6});
  for(let i=0;i<26;i++){const geo=i%3==0?new THREE.BoxGeometry(.14,1.2,.14):i%3==1?new THREE.CylinderGeometry(.075,.075,.7,8):new THREE.BoxGeometry(.6,.08,.5);
    const d=mesh(geo,i%3==0?wood:i%3==1?rk:st);d.visible=false;scene.add(d);debris.push({m:d,v:V((R()-.5)*14,6+R()*9,(R()-.5)*14),w:V(R()*9,R()*9,R()*9)})}}
// landing craft
const craft=PK.landingCraft();craft.position.set(-2,-.2,SHORE-6.5);craft.rotation.y=-Math.PI/2;scene.add(craft);
// "Atlantic Wall" replica target (concrete, 3 m high, 2 m thick)
const wall=new THREE.Group();{const cm=M(rep(TX.concrete,6,1.2),'#d6d0c4'),cd=M(rep(TX.concrete,2,1),'#b9b2a4'),dk=new THREE.MeshStandardMaterial({color:'#4a463f',roughness:.9});
  wall.add(mesh(grime(new THREE.BoxGeometry(24,3,2).translate(0,1.5,0),0,1.2,'#8f8676'),new THREE.MeshStandardMaterial({map:rep(TX.concrete,6,1.2),vertexColors:true,color:'#ece6da',emissive:'#3a3630',roughness:.95})));
  addTo(wall,new THREE.BoxGeometry(24.3,.18,2.3),cd,0,3.09,0);
  const seams=[],holes=[];[-1,1].forEach(k=>{[.75,1.5,2.25].forEach(y=>seams.push(new THREE.BoxGeometry(24,.03,.02).translate(0,y,k*1.01)));for(let i=-11;i<=11;i+=2)seams.push(new THREE.BoxGeometry(.03,3,.02).translate(i,1.5,k*1.01));
    for(let i=-11.5;i<12;i+=1)for(const y of [.4,1.15,1.9,2.6])holes.push(new THREE.CylinderGeometry(.03,.03,.03,6).rotateX(Math.PI/2).translate(i,y,k*1.015))});
  wall.add(mesh(mergeGeos(seams),dk,false));wall.add(mesh(mergeGeos(holes),dk,false));
  for(let i=0;i<6;i++)addTo(wall,prof([[0,0],[1.2,0],[0,2.6]],.5,.04),cm,-10+i*4,0,0).rotation.y=-Math.PI/2,wall.children[wall.children.length-1].position.set(-10+i*4,0,1.0);
  const reb=[];for(let i=0;i<30;i++)reb.push(new THREE.CylinderGeometry(.02,.02,.35,5).translate(-11.5+i*.8,3.33,(i%3-1)*.6));wall.add(mesh(mergeGeos(reb),new THREE.MeshStandardMaterial({color:'#6b3f2a',roughness:.8}),false));
  for(let i=0;i<7;i++){const b=mesh(new THREE.DodecahedronGeometry(.25+R()*.2,0),cm);b.position.set(-11+R()*22,.15,-1.4-R()*.6);b.rotation.set(R()*3,R()*3,R()*3);wall.add(b)}
  for(let i=0;i<9;i++){const tt=addTo(wall,new THREE.ConeGeometry(.55,1.1,4),cm,-10+i*2.5,.55,-2.4);tt.rotation.y=Math.PI/4}
  wall.position.set(34,0,WALLZ-4);scene.add(wall)}
// dimension markers
const dimM=new THREE.MeshBasicMaterial({color:'#ffd21f'});const dims=new THREE.Group();
{const v=addTo(dims,new THREE.CylinderGeometry(.06,.06,3,8),dimM,0,1.5,0);[[0,0],[3,Math.PI]].forEach(([y,r])=>{const c=addTo(dims,new THREE.ConeGeometry(.2,.4,10),dimM,0,y===0?.2:2.8,0);c.rotation.z=r})}
dims.layers.set(L_FX);dims.traverse(o=>o.layers.set(L_FX));dims.position.set(21.4,0,WALLZ-2.6);scene.add(dims);
// garis ukur tebal dinding (wall3): panah kuning melintang di atas dinding, z −1…+1 (2 m)
const dimsT=new THREE.Group();{addTo(dimsT,new THREE.CylinderGeometry(.07,.07,1.6,8).rotateX(Math.PI/2),dimM,0,0,0);[-1,1].forEach(k=>{const c=addTo(dimsT,new THREE.ConeGeometry(.2,.4,10).rotateX(k*Math.PI/2),dimM,0,0,k*.8)});[-1,1].forEach(k=>addTo(dimsT,new THREE.BoxGeometry(.5,.06,.06),dimM,0,0,k*1.0))}
dimsT.traverse(o=>o.layers.set(L_FX));dimsT.position.set(33.6,3.45,WALLZ-4);scene.add(dimsT);dimsT.visible=false;
// beach dressing: huts, deck chairs, umbrellas, bunting
const beachSet=new THREE.Group();
{const cols=[['#d94a3a','#f4f1ea'],['#3d6fb0','#f4f1ea'],['#e9b949','#f4f1ea'],['#3aa05a','#f4f1ea'],['#e07a9a','#f4f1ea']];
  for(let i=0;i<7;i++){const x=-40+i*4.2;const [a,b]=cols[i%5];const h=PK.beachHut(a,b);h.position.set(x,0,-101.6);h.rotation.y=Math.PI;beachSet.add(h)}
  for(let i=0;i<8;i++){const x=-36+i*3.4+(R()-.5)*.6;if(x>-19)continue;const z=-112+(i%3)*2.6;const [a,b]=cols[i%5];
    const u=PK.umbrella(a,b);u.position.set(x,0,z);beachSet.add(u);const ch=PK.deckChair(cols[(i+2)%5][0],b);ch.position.set(x+.9,0,z+.7);ch.rotation.y=-.6+i*.3;beachSet.add(ch)}
  scene.add(beachSet)}
// pebble ridge for the generals to dive behind
const ridge=new THREE.Group();{const pm=new THREE.MeshStandardMaterial({color:'#9a948a',roughness:1,flatShading:true});for(let i=0;i<40;i++){const r=mesh(new THREE.IcosahedronGeometry(.35+R()*.35,0),pm);r.position.set(10+i*.32,.2+R()*.2,-108.4+(R()-.5)*.8);r.scale.y=.7;ridge.add(r)}ridge.position.z=4.4;scene.add(ridge)}
// steering cable (rebuilt each frame while visible)
const cableMat=new THREE.MeshStandardMaterial({color:'#2a2624',roughness:.6,metalness:.4});let cableMesh=null;
function setCable(pts){if(cableMesh){scene.remove(cableMesh);cableMesh.geometry.dispose()}cableMesh=mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),40,.04,6),cableMat,false,false);scene.add(cableMesh)}
const winch=PK.winch();winch.position.set(-6,0,-112);scene.add(winch);

// ---- 2D cards ----
const rcCard=cardMesh(520,440,2.0,(g,s)=>{cardPaper(g,520,440);const I='#1b1519',k=s.k||0;
  g.fillStyle='#e6cf98';g.fillRect(30,250,460,160);g.fillStyle='#3d86b8';g.beginPath();g.moveTo(290,250);g.quadraticCurveTo(380,230,490,250);g.lineTo(490,410);g.lineTo(340,410);g.closePath();g.fill();
  g.save();g.translate(150-k*30,300);g.rotate(-k*.6);g.beginPath();g.roundRect(-70,-30,140,46,12);g.fillStyle='#d94a3a';g.fill();g.lineWidth=6;g.strokeStyle=I;g.stroke();
  [-40,40].forEach(x=>{g.beginPath();g.arc(x,18,18,0,7);g.fillStyle='#2b2628';g.fill();g.stroke()});g.restore();
  const rx=lerp(230,420,k),ry=lerp(150,300,k)-Math.sin(k*Math.PI)*120;g.save();g.translate(rx,ry);g.rotate(k*6);g.beginPath();g.roundRect(-36,-26,72,52,8);g.fillStyle='#4a4245';g.fill();g.lineWidth=5;g.stroke();
  g.beginPath();g.moveTo(10,-26);g.lineTo(22,-70);g.stroke();g.beginPath();g.arc(-12,0,9,0,7);g.arc(14,0,9,0,7);g.fillStyle='#bdb7ad';g.fill();g.restore();
  if(k>.9){g.strokeStyle='#eef6f8';g.lineWidth=6;for(let i=0;i<5;i++){const a=-2.6+i*.55;g.beginPath();g.moveTo(420,300);g.lineTo(420+Math.cos(a)*50,300+Math.sin(a)*50);g.stroke()}}});
const cancelCard=cardMesh(520,440,1.9,(g,s)=>{const I='#1b1519';g.beginPath();g.roundRect(14,14,492,412,18);g.fillStyle='#2f5f9a';g.fill();g.lineWidth=8;g.strokeStyle=I;g.stroke();
  g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=4;g.beginPath();g.arc(170,220,110,0,7);g.stroke();g.beginPath();g.arc(350,220,110,0,7);g.stroke();for(let i=0;i<8;i++){g.beginPath();g.moveTo(170,220);g.lineTo(170+Math.cos(i*.785)*110,220+Math.sin(i*.785)*110);g.stroke()}
  g.strokeRect(170,180,180,80);g.font='700 22px Poppins, Arial';g.fillStyle='rgba(255,255,255,.85)';g.fillText('PANJANDRUM · DMWD',150,395);
  const k=s.k||0;if(k>0){g.save();g.translate(260,220);g.rotate(-.18);g.scale(lerp(1.6,1,k),lerp(1.6,1,k));g.globalAlpha=k;g.lineWidth=12;g.strokeStyle='#e23b2e';g.strokeRect(-200,-52,400,104);g.fillStyle='#e23b2e';g.font='900 66px Poppins, Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('DIBATALKAN',0,4);g.restore()}});
[rcCard,cancelCard].forEach(c=>{c.visible=false;scene.add(c)});

// ---- characters ----
const engCard=char3D('engineer',1.85),photoCard=char3D('photog',1.8);
const touristA=char3D('tourist',1.75),touristB=char3D('lady',1.75);
const offCard=char3D('officer',1.85),admCard=char3D('admiral',1.85);
const crowdA=twins(touristA,5),crowdB=twins(touristB,4),brass=[...twins(offCard,3),...twins(admCard,2)];
[engCard,photoCard].forEach(c=>scene.add(c));
const CROWD=[...crowdA.map((m,i)=>({m,x:-18+i*3.1,z:-112.5+(i%2)*1.6})),...crowdB.map((m,i)=>({m,x:-16.5+i*3.4,z:-110.5+(i%2)*1.4}))];
const BRASS=brass.map((m,i)=>({m,x:11+i*2.4,z:-102.8}));


/* dust (no ink) */
const DUST=80;const dust=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.2,1),new THREE.MeshStandardMaterial({color:'#c1a785',roughness:1}),DUST);
dust.frustumCulled=false;dust.layers.set(L_FX);scene.add(dust);const dSeed=[...Array(DUST)].map(()=>[R(),R(),R(),R()]);

// ---- analogy 1:1 on the beach: an RC car… whose remote gets thrown into the sea ----
const RC=new THREE.Group();{const red=new THREE.MeshStandardMaterial({color:'#d94a3a',roughness:.4}),dk=new THREE.MeshStandardMaterial({color:'#1b1a1c',roughness:.8});RC.add(mesh(new THREE.BoxGeometry(.32,.08,.18).translate(0,.09,0),red));RC.add(mesh(new THREE.BoxGeometry(.14,.06,.14).translate(-.02,.16,0),new THREE.MeshStandardMaterial({color:'#9fd0f0',roughness:.1})));
 [[.1,.09],[.1,-.09],[-.1,.09],[-.1,-.09]].forEach(([x,z])=>RC.add(mesh(new THREE.CylinderGeometry(.05,.05,.04,14).rotateX(Math.PI/2).translate(x,.05,z),dk)));RC.add(mesh(new THREE.CylinderGeometry(.003,.003,.2,4).translate(-.12,.22,.05),dk))}
scene.add(RC);RC.visible=false;
const REM=new THREE.Group();{REM.add(mesh(new THREE.BoxGeometry(.12,.035,.08),new THREE.MeshStandardMaterial({color:'#5a5f66',roughness:.5})));REM.add(mesh(new THREE.CylinderGeometry(.003,.003,.15,4).translate(.04,.08,0),new THREE.MeshStandardMaterial({color:'#1b1a1c'})));[-.03,.02].forEach(x=>REM.add(mesh(new THREE.CylinderGeometry(.012,.012,.02,10).translate(x,.025,0),new THREE.MeshStandardMaterial({color:'#e8222e'}))))}
scene.add(REM);REM.visible=false;REM.userData.held=1;
Object.assign(Y,{cx:NOTXT(),rmt:NOTXT(),y43:makeYear('1943'),m3:NOTXT(),m2:NOTXT(),ton:NOTXT(),t1:NOTXT(),t2:makeYear('PANJANDRUM'),m3b:NOTXT(),y44:NOTXT()});
//@@STORY
MUSIC_MODE='comic';PRESET_B='golden';

const PROPER=new Set(['inggris','tembok','atlantik','januari','the','great','panjandrum','westward','ho!']);
const FIX={'de':'The','greit':'Great','westwod':'Westward','hou':'Ho!'};
const t_hookEnd=A('tahun',1);
// RULES: the first 3–5 s must hit hard; no single shot longer than ~3.2 s.
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "Senjata rahasia Inggris ini" → 'senjata' = CR | cerita | whoosh | V(-1.2,.45,pz+9.5) fov44 | CR | 0.00s
// h2 | "dibuat untuk menembus Tembok Atlantik..." → 'dibuat' = CR | cerita | - | V(px+9,1.4,pz+2) fov40 | CR | 1.60s
// h3 | "tapi malah mengejar" → 'tapi' = CR | cerita | - | P([-16,1.7,-105.6],[-16.4,1.75,-106.2],sp) fov46 | CR | 4.44s
// h3b | "penontonnya sendiri." → Opa | opa | pop | P([-3,1.5,-102.5],[-3.3,1.45,-103.2],sp) fov42 | Opa | -
// y1943 | "Tahun 1943." → '1943' = Y.y43 | cerita | - | P([-34,10,-92],[-26,8,-94],sp) fov46 | Y.y43 | 7.68s
// wall1 | "Inggris butuh cara menjebol tembok beton" → 'menjebol' = WB | cerita | - | P([28,1.2,-121],[29,1.4,-120],sp) fov46 | WB | 11.16s
// wall2 | "setinggi tiga meter," → 'setinggi' = BX([19,0,WALLZ-4],[24,3… | cerita | pop | V(19.4,1.6,WALLZ+3.6) fov40 | BX([19,0,WALLZ-4],[24,3… | 12.36s
// wall3 | "setebal dua meter." → 'setebal' = WB | cerita | pop | P([36,9,-100],[37,10,-99],sp) fov40 | WB | 13.60s
// reveal | "Jawabannya: dua roda raksasa," → 'roda' = CR | cerita | clang | P([5.5,1.2,SHORE+9.5],[4.8,1.3,SHORE+8.6],sp) fov42 | CR | 16.48s
// reveal2 | "masing-masing tiga meter," → 'masing-masing' = CR | glide | - | P([6.5,1.6,SHORE+1.4],[6.0,1.6,SHORE+1.2],sp) fov44 | CR | 17.52s
// drum | "dengan drum berisi hampir" → 'drum' = CR | cerita | - | P([-2.6,2.0,SHORE+9.5],[-2.4,1.9,SHORE+8.8],sp) fov42 | CR | 19.28s
// drum2 | "dua ton bahan peledak di tengahnya." → 'peledak' = CR | glide | timpani | P([.4,3.2,SHORE+8.4],[.2,3.0,SHORE+7.8],sp) fov40 | CR | 21.08s
// rockets | "Penggeraknya? Roket." → 'roket' = CR | glide | whoosh | V(2.8,2.6,SHORE+3.4) fov36 | CR | 23.20s
// title | "Namanya: De Greit Panjandrum." → 'panjandrum' = Y.t2 | cerita | timpani | P([7,1.3,SHORE+12],[6.2,1.6,SHORE+11],sp) fov48 | Y.t2 | 25.36s
// secret | "Uji coba pertama digelar diam-diam... di" → 'diam-diam' = CR | glide | pop | P([-6.6,1.6,SHORE+6.6],[-6.2,1.55,SHORE+6.1],g) fov38 | CR | 27.76s
// beach | "pantai wisata Westwod Hou," → 'pantai' = BX([-16,0,-118],[0,2,-1… | cerita | whoosh | P([-30,4.5,-96],[-22,4,-95],sp) fov46 | BX([-16,0,-118],[0,2,-1… | 28.80s
// crowd | "yang lagi ramai turis." → 'turis' = BX([-14.3,.2,-112.3],[-… | glide | - | P([-10,1.5,-104],[-10.6,1.45,-104.6],sp) fov40 | BX([-14.3,.2,-112.3],[-… | 31.28s
// ignite | "Roket dinyalakan." → 'dinyalakan' = CR | cerita | scrape | P([-8.4,1.2,SHORE+6.0],[-8.0,1.2,SHORE+5.5],sp) fov40 | CR | 32.40s
// speed | "Untungnya, roda itu melaju kencang." → 'melaju' = CR | glide | - | V(px+8,1.6,pz+1.5) fov42 | CR | 34.68s
// fail | "Sialnya, roket di satu sisi mati..." → 'mati' = CR | cerita | - | V(px-6,1.2,pz+5) fov38 | CR | 37.68s
// veer | "dan rodanya berbelok." → 'berbelok' = CR | glide | whoosh | P([-12,2.2,-103],[-12.5,2.4,-103.5],sp) fov46 | CR | 39.08s
// mods1 | "Roket ditambah, roda" → 'ditambah' = CR | cerita | pop | P([3.8,2.2,SHORE+7.4],[3.4,2.2,SHORE+6.9],g) fov40 | CR | 40.32s
// mods2 | "ketiga dipasang," → 'ketiga' = CR | glide | clang | P([-7.8,2.6,SHORE+6.6],[-7.5,2.8,SHORE+6.1],g) fov42 | CR | 41.28s
// mods3 | "kabel kemudi diikat." → 'kemudi' = BX([-8,0,-126],[0,3,-11… | cerita | clang | P([4,2.2,-111],[3.6,2.2,-111.6],g) fov44 | BX([-8,0,-126],[0,3,-11… | 42.77s
// snap | "Kabelnya putus, melecut ke seluruh pantai." → 'putus' = CR | glide | - | P([-10,1.4,-107.5],[-9.7,1.35,-108.1],sp) fov46 | CR | 44.48s
// rc1 | "Bayangkan mobil remot..." → Opa | opa | engineProp,beep,pop | P([4.6,1.75,-100.4],[4.2,1.7,-100.9],sp) fov40 | Opa | -
// rc2 | "yang remotnya kamu lempar ke laut." → Opa | opa · glide | whoosh,splash,engineProp | P([3.4,1.7,-99.6],[3.3,1.75,-100.2],sp) fov46 | Opa | -
// demo1 | "Januari 1944, demo terakhir" → 'demo' = BX([14,0,-105],[18,2.4,… | cerita | - | P([20,1.8,-113],[19,1.7,-112],sp) fov44 | BX([14,0,-105],[18,2.4,… | 52.60s
// demo2 | "di depan para petinggi militer." → 'petinggi' = CR | cerita | - | V(px+7,1.6,pz+5) fov42 | CR | 54.00s
// loose | "Roket lepas," → 'lepas' = CR | glide | - | V(px-5.5,1.0,pz+3.5) fov40 | CR | 55.44s
// turn | "roda berbalik ke arah kamera," → 'berbalik' = CR | cerita | - | V(21.5,1.9,-106.2) fov44 | CR | 56.44s
// duck | "para jenderal tiarap..." → 'tiarap' = BX([13,0,-105],[17,1.8,… | glide | thud | P([16,1.3,-97.8],[15.6,1.2,-98.5],sp) fov44 | BX([13,0,-105],[17,1.8,… | 58.56s
// boom | "lalu Panjandrum hancur berkeping-keping." | cerita | - | D(T_BOOM-T_DEMO) fov48 | - | -
// cancel | "Proyeknya langsung dibatalkan." → Opa | opa · glide | stamp,thud,whoosh | P([4.4,1.8,-100.6],[4.1,1.78,-101.1],sp) fov40 | Opa | -
// final1 | "Karena senjata paling berbahaya..." → Opa | opa | - | P([5.2,1.7,-99.8],[4.8,1.7,-100.4],sp) fov38 | Opa | -
// final2 | "kadang buat" → Opa | opa · glide | - | P([4.6,1.7,-100.6],[6.4,2.4,-97.6],sp) fov40 | Opa | -
// final3 | "pemiliknya sendiri." → Opa | opa | pop | P([5.0,1.85,-99.9],[5.6,2.1,-99.0],sp) fov40 | Opa | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[
  [0,'h1'],[A('dibuat'),'h2'],[A('tapi',1),'h3'],[A('penontonnya'),'h3b'],
  [A('tahun',1),'y1943'],[A('inggris',2),'wall1'],[A('setinggi'),'wall2'],[A('setebal'),'wall3'],
  [A('jawabannya'),'reveal'],[A('masing-masing'),'reveal2'],[A('dengan'),'drum'],[A('dua',3),'drum2'],[A('penggeraknya'),'rockets'],[A('namanya'),'title'],
  [A('uji'),'secret'],[A('pantai'),'beach'],[A('yang',1),'crowd'],
  [A('roket',2),'ignite'],[A('untungnya'),'speed'],[A('sialnya'),'fail'],[A('dan',1),'veer'],
  [A('roket',4),'mods1'],[A('ketiga'),'mods2'],[A('kabel'),'mods3'],[A('kabelnya'),'snap'],
  [A('bayangkan'),'rc1'],[A('yang',2),'rc2'],
  [A('januari'),'demo1'],[A('di',4),'demo2'],[A('roket',5),'loose'],[A('roda',4),'turn'],[A('para',2),'duck'],[A('lalu'),'boom'],
  [A('proyeknya'),'cancel'],[A('karena'),'final1'],[A('kadang'),'final2'],[A('pemiliknya'),'final3'],[END+5,'end']];
const GOLDEN=[];
const HOST_SHOTS=['h3b','rc1','rc2','cancel','final1','final2','final3'];
const GLIDE={reveal2:0.8,drum2:0.8,rockets:0.8,secret:0.8,crowd:0.8,speed:0.8,veer:0.8,mods2:0.8,snap:0.8,rc2:0.8,loose:0.8,duck:0.8,cancel:0.8,final2:0.8};
// test run (story) and the final demo, as seconds since launch
CAP_HIDE.push([A('1943'),A('1943',1,true)],[A('tiga',1),A('meter',1,true)],[A('tiga',2),A('meter',3,true)],[A('de'),A('panjandrum',1,true)]);
const T_RUN=A('roket',2)+.35,T_FAIL=A('mati')+.1,T_DEMO=A('januari')+.4,T_LOOSE=A('lepas'),T_TURN=A('berbalik'),T_BOOM=A('hancur')-.05;
const K={y43:A('1943'),y44:A('1944'),snap:A('putus'),rc:A('lempar')};
function runA(tt){ // straight up the beach, then the right-hand rockets die and it veers toward the crowd
  const v=3.6,tf=T_FAIL-T_RUN;let x=-2,z=SHORE,psi=0,d=0,lean=0;
  if(tt<=0)return{x,z,psi,d,lean,on:0};
  const a=Math.min(tt,tf);z+=v*a;d+=v*a;
  if(tt>tf){const b=tt-tf;const w=-.7;psi=w*b;const vv=v*.85;x+=vv*(Math.cos(w*b)-1)/w*0+vv*(1-Math.cos(w*b))/w;z+=vv*Math.sin(w*b)/w;d+=vv*b;lean=-.22*Math.min(1,b*2)}
  return{x,z,psi,d,lean,on:1}}
function runD(tt){ // the January 1944 demo: up the beach, rockets break loose, turns toward the camera, back to sea, boom
  const v=3.2;let x=6,z=SHORE,psi=0,d=0,lean=0;if(tt<=0)return{x,z,psi,d,lean,on:0};
  const t1=T_LOOSE-T_DEMO,t2=T_TURN-T_DEMO;const a=Math.min(tt,t2);z+=v*a;d+=v*a;
  if(tt>t1)lean=Math.sin((tt-t1)*9)*.12;
  if(tt>t2){const b=tt-t2,w=.62;psi=w*b;x+=v*(1-Math.cos(w*b))/w;z+=v*Math.sin(w*b)/w;d+=v*b;lean+=.2}
  return{x,z,psi,d,lean,on:1}}
// story-state: which run is shown at time t (the hook flashes forward to the veer)
const H2=A('dibuat'),H3=A('tapi',1);
function panjAt(t){
  if(t<H2)return{...runA(lerp(.6,2.2,seg(t,0,H2))),run:'A',fire:1};
  if(t<H3)return{...runA(lerp(1.6,3.2,seg(t,H2,H3))),run:'A',fire:1};
  if(t<t_hookEnd)return{...runA(lerp(T_FAIL-T_RUN+.6,T_FAIL-T_RUN+3.6,seg(t,H3,t_hookEnd))),run:'A',fire:1,failed:1};
  if(t<T_RUN)return{x:-2,z:SHORE+1,psi:0,d:0,lean:0,on:1,fire:0,idle:1};
  if(t<A('roket',4))return{...runA(t-T_RUN),run:'A',fire:1,failed:t>T_FAIL};
  if(t<T_DEMO)return{x:-2,z:SHORE+1,psi:0,d:0,lean:0,on:1,fire:0,idle:1,mods:1};
  const r=runD(t-T_DEMO);return{...r,run:'D',fire:1,loose:t>T_LOOSE,boom:t>T_BOOM,mods:1};
}
const IMPACTS=[[.05,.05],[H2,.06],[H3+.2,.08],[A('penontonnya'),.05],[t_hookEnd,.04],[K.y43+.2,.05],[A('setinggi')+.1,.04],[A('setebal')+.1,.04],
  [A('jawabannya'),.05],[A('roket',1)+.1,.05],[A('namanya')+.2,.07],[T_RUN,.08],[T_FAIL,.06],[K.snap,.08],[K.y44+.2,.05],[T_LOOSE,.07],[T_TURN,.06],[T_BOOM,.22],[T_BOOM+.15,.12],[A('dibatalkan'),.06]];
function simTime(t){return t}
const choreo=t=>({xr:0,y:0,stuck:0,spin:0,hx:0,hy:0,hroll:0,pitch:0});

function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),g=smoother(clamp(lt/1.0)),sp=smoother(p);
  let r={fov:38,roll:0,dof:0,focus:null,preset:0,creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const P=(a,b,k)=>V(lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k));
  const q=panjAt(t),px=q.x,pz=q.z;
  switch(s.id){
    case 'h1': r.pos=V(-1.2,.45,pz+9.5);r.look=V(px,1.4,pz);r.fov=44;r.creep=.004;break;
    case 'h2': r.pos=V(px+9,1.4,pz+2);r.look=V(px,1.4,pz+1.5);r.fov=40;r.roll=-5;break;
    case 'h3': r.pos=P([-16,1.7,-105.6],[-16.4,1.75,-106.2],sp);r.look=V(px,1.2,pz);r.fov=46;r.roll=4;break;
    case 'h3b': r.pos=P([-3,1.5,-102.5],[-3.3,1.45,-103.2],sp);r.look=V(-5.2,1.6,-107.6);r.fov=42;r.dof=.6;r.focus=V(-5.4,1.4,-107.4);break;
    case 'y1943': r.pos=P([-34,10,-92],[-26,8,-94],sp);r.look=P([-6,1,-120],[-2,1,-122],sp);r.fov=46;r.creep=0;break;
    case 'wall1': r.pos=P([28,1.2,-121],[29,1.4,-120],sp);r.look=V(34,1.6,WALLZ-4);r.fov=46;break;
    case 'wall2': r.pos=V(19.4,1.6,WALLZ+3.6);r.look=V(21.6,1.7,WALLZ-2.6);r.fov=40;r.creep=.004;break;
    case 'wall3': r.pos=P([36,9,-100],[37,10,-99],sp);r.look=V(34,1.5,WALLZ-4);r.fov=40;r.roll=3;break;
    case 'reveal': r.pos=P([5.5,1.2,SHORE+9.5],[4.8,1.3,SHORE+8.6],sp);r.look=V(-2,1.6,SHORE+1);r.fov=42;break;
    case 'reveal2': r.pos=P([6.5,1.6,SHORE+1.4],[6.0,1.6,SHORE+1.2],sp);r.look=V(-1,1.6,SHORE+1);r.fov=44;break;
    case 'drum2': r.pos=P([.4,3.2,SHORE+8.4],[.2,3.0,SHORE+7.8],sp);r.look=V(-2,2.0,SHORE+1);r.fov=40;r.dof=.4;r.focus=V(-2,1.6,SHORE+1.6);r.creep=.004;break;
    case 'drum': r.pos=P([-2.6,2.0,SHORE+9.5],[-2.4,1.9,SHORE+8.8],sp);r.look=V(-2,1.6,SHORE+1);r.fov=42;r.dof=.4;r.focus=V(-2,1.5,SHORE+1.8);break;
    case 'rockets': r.pos=V(2.8,2.6,SHORE+3.4);r.look=V(-.8,2.2,SHORE+1);r.fov=36;r.dof=.6;r.focus=V(-.8,2.4,SHORE+1);r.roll=6;break;
    case 'title': r.pos=P([7,1.3,SHORE+12],[6.2,1.6,SHORE+11],sp);r.look=V(-1,3.8,SHORE+1);r.fov=48;break;
    case 'secret': r.pos=P([-6.6,1.6,SHORE+6.6],[-6.2,1.55,SHORE+6.1],g);r.look=V(-3.6,1.5,SHORE+2.6);r.fov=38;r.dof=.7;r.focus=V(-4.4,1.4,SHORE+3.2);break;
    case 'beach': r.pos=P([-30,4.5,-96],[-22,4,-95],sp);r.look=V(-8,1,-112);r.fov=46;r.creep=0;break;
    case 'crowd': r.pos=P([-10,1.5,-104],[-10.6,1.45,-104.6],sp);r.look=V(-14,1.4,-112);r.fov=40;r.dof=.5;r.focus=V(-13,1.3,-111);break;
    case 'ignite': r.pos=P([-8.4,1.2,SHORE+6.0],[-8.0,1.2,SHORE+5.5],sp);r.look=V(-2,1.5,SHORE+1);r.fov=40;r.creep=.005;break;
    case 'speed': r.pos=V(px+8,1.6,pz+1.5);r.look=V(px,1.4,pz+1);r.fov=42;break;
    case 'fail': r.pos=V(px-6,1.2,pz+5);r.look=V(px,1.6,pz);r.fov=38;r.roll=-5;break;
    case 'veer': r.pos=P([-12,2.2,-103],[-12.5,2.4,-103.5],sp);r.look=V(px,1.4,pz);r.fov=46;break;
    case 'mods1': r.pos=P([3.8,2.2,SHORE+7.4],[3.4,2.2,SHORE+6.9],g);r.look=V(-2,1.7,SHORE+1);r.fov=40;break;
    case 'mods2': r.pos=P([-7.8,2.6,SHORE+6.6],[-7.5,2.8,SHORE+6.1],g);r.look=V(-2,1.4,SHORE+1);r.fov=42;r.roll=4;break;
    case 'mods3': r.pos=P([4,2.2,-111],[3.6,2.2,-111.6],g);r.look=V(-4,1.0,-122);r.fov=44;break;
    case 'snap': r.pos=P([-10,1.4,-107.5],[-9.7,1.35,-108.1],sp);r.look=V(-4,1.0,-120);r.fov=46;r.roll=-5;break;
    case 'rc1': r.pos=P([4.6,1.75,-100.4],[4.2,1.7,-100.9],sp);r.look=V(1.2,1.9,-106);r.fov=40;r.dof=.5;r.focus=V(2.6,1.4,-104.6);break;
    case 'rc2': r.pos=P([3.4,1.7,-99.6],[3.3,1.75,-100.2],sp);r.look=V(1.5,2.0,-106);r.fov=46;r.dof=.3;r.focus=V(2.2,1.4,-104.6);break;
    case 'demo1': r.pos=P([20,1.8,-113],[19,1.7,-112],sp);r.look=V(16,1.5,-103);r.fov=44;break;
    case 'demo2': r.pos=V(px+7,1.6,pz+5);r.look=V(px,1.5,pz+1);r.fov=42;break;
    case 'loose': r.pos=V(px-8.5,1.6,pz+7.5);r.look=V(px,1.6,pz);r.fov=40;r.roll=6;break;
    case 'turn': r.pos=V(21.5,1.9,-106.2);r.look=V(px,1.4,pz);r.fov=44;r.creep=.006;break;
    case 'duck': r.pos=P([16,1.3,-97.8],[15.6,1.2,-98.5],sp);r.look=V(15,.9,-103.5);r.fov=44;r.roll=-6;break;
    case 'boom': {const b0=runD(T_BOOM-T_DEMO);r.pos=P([11,3,-99],[9.5,4.5,-96],sp);r.look=V(b0.x,2,b0.z);r.fov=48;r.creep=0}break;
    case 'cancel': r.pos=P([4.4,1.8,-100.6],[4.1,1.78,-101.1],sp);r.look=V(1.6,1.7,-106);r.fov=40;r.dof=.5;r.focus=V(2.6,1.5,-104.6);break;
    case 'final1': r.pos=P([5.2,1.7,-99.8],[4.8,1.7,-100.4],sp);r.look=V(2.6,1.6,-104.6);r.fov=38;r.dof=.7;r.focus=V(2.6,1.5,-104.6);break;
    case 'final3': r.pos=P([5.0,1.85,-99.9],[5.6,2.1,-99.0],sp);r.look=V(2.5,1.7,-104.8);r.fov=40;r.creep=0;break;
    case 'final2': r.pos=P([4.6,1.7,-100.6],[6.4,2.4,-97.6],sp);r.look=V(2.2,1.6,-105.4);r.fov=40;r.creep=0;break;
    default: r.pos=V(6.4,2.4,-97.6);r.look=V(2.2,1.6,-105.4);
  }
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}



/* transitions (CINE): dark dips, iris into the analogy / closing line, warm short flashes only */
const DIPS=[[t_hookEnd,"#0b0d14",.25],[A("januari"),"#0b0d14",.3],[A("proyeknya"),"#000000",.25]];
const IRIS=[[A("bayangkan"),.5],[A("karena"),.5]];
const FLASHES=[[T_BOOM,.18,.45]];

// Narasi → Layar (STANDAR 001)
const BX=(a,b)=>()=>[a,b],CR=subjBox(panj),WB=BX([30,0,WALLZ-6],[38,3.2,WALLZ-2]);
const SUBJ={
  h1:{say:'senjata',at:CR}, h2:{say:'dibuat',at:CR}, h3:{say:'tapi',at:CR}, y1943:{say:'1943',at:subjBox(Y.y43)}, wall1:{say:'menjebol',at:WB}, wall2:{say:'setinggi',at:BX([19,0,WALLZ-4],[24,3.2,WALLZ-1])}, wall3:{say:'setebal',at:WB},
  reveal:{say:'roda',at:CR}, reveal2:{say:'masing-masing',at:CR}, drum:{say:'drum',at:CR}, drum2:{say:'peledak',at:CR}, rockets:{say:'roket',at:CR}, title:{say:'panjandrum',at:subjBox(Y.t2)},
  secret:{say:'diam-diam',at:CR}, beach:{say:'pantai',at:BX([-16,0,-118],[0,2,-106])}, crowd:{say:'turis',at:BX([-14.3,.2,-112.3],[-11.7,1.7,-109.7])}, ignite:{say:'dinyalakan',at:CR}, speed:{say:'melaju',at:CR},
  fail:{say:'mati',at:CR}, veer:{say:'berbelok',at:CR}, mods1:{say:'ditambah',at:CR}, mods2:{say:'ketiga',at:CR}, mods3:{say:'kemudi',at:BX([-8,0,-126],[0,3,-118])}, snap:{say:'putus',at:CR},
  demo1:{say:'demo',at:BX([14,0,-105],[18,2.4,-101])}, demo2:{say:'petinggi',at:CR}, loose:{say:'lepas',at:CR}, turn:{say:'berbalik',at:CR}, duck:{say:'tiarap',at:BX([13,0,-105],[17,1.8,-102])},
  boom:{say:'hancur',at:()=>{const b=runD(T_BOOM-T_DEMO);return [[b.x-3,0,b.z-3],[b.x+3,4,b.z+3]]}},
};
// QA_OK — ditinjau 6 Des 2026 (contact sheet + frame CAM): temuan qa-clip ini sengaja/positif palsu.
//   PROP/CHAR = kotak-batas grup yang bertumpuk (deret kendaraan, bangunan latar, benda di dalam tenda/ruang, benda parkir di y −200)
//   CAM = kamera di dalam kotak-batas grup besar (interior sengaja: tenda, kabin, terowongan; atau grup latar), frame dicek bersih
//   EDGE = figuran di tepi frame pada shot rapat, bukan subjek
const QA_OK={'*':["PROP Group@-1,0,-50 × Mesh@-6,-0,-46", "PROP Group@-12,0,-9 × Group@-15,0,-10", "PROP Group@-2,0,-133 × Mesh@0,0,0", "PROP Group@-2,0,-133 × landingCraft@-2,-0,-141", "PROP Group@-20,0,-31 × Mesh@-6,-0,-46", "PROP Group@-29,0,-15 × Group@-29,0,-19", "PROP Group@-3,0,-109 × Group@-4,0,-111", "PROP Group@-47,0,27 × Group@-45,0,27", "PROP Group@-51,0,18 × Group@-51,0,21", "PROP Group@-64,0,21 × Group@-63,0,24", "PROP Group@73,0,49 × Group@71,0,49"],
  ignite:["EDGE char:engineer"],
  reveal2:["EDGE char:engineer"],
  turn:["EDGE char:photog"]};
// LIGHT_FIX — cahaya terbaca per shot (tools/qa-light.mjs --fix): key = lampu lembut dari kamera, exp = pengali eksposur
const LIGHT_FIX={snap:{key:0.8,exp:1},wall1:{key:0.8,exp:1}};
//@@SFX

const SFX_EVENTS=[
  [46.95,(S,w)=>{S.engineProp(w,1.4,.25);S.beep(w,1400,.25)}],[48.4,(S,w)=>{S.whoosh(w);S.splash(w+1.0,.5);S.engineProp(w+.1,1.5,.35)}],[63.12,(S,w)=>S.stamp(w)],
  [0,(S,w)=>S.whoosh(w)],[H2,(S,w)=>S.whoosh(w)],[H3,(S,w)=>{S.thud(w,.7);S.whoosh(w+.1)}],[A('penontonnya'),(S,w)=>S.pop(w)],
  [t_hookEnd-.05,(S,w)=>S.whoosh(w)],[K.y43,(S,w)=>S.timpani(w)],[A('tiga',1),(S,w)=>S.pop(w)],[A('dua',1),(S,w)=>S.pop(w)],
  [A('jawabannya'),(S,w)=>S.clang(w,300,1)],[A('ton'),(S,w)=>S.timpani(w)],[A('roket',1),(S,w)=>S.whoosh(w)],[A('panjandrum',1),(S,w)=>S.timpani(w)],
  [A('uji'),(S,w)=>S.pop(w)],[A('pantai'),(S,w)=>S.whoosh(w)],
  [A('dinyalakan'),(S,w)=>S.scrape(w,1.2)],[T_RUN,(S,w)=>S.thud(w,.8)],[T_FAIL,(S,w)=>S.thud(w,.5)],[A('dan',1),(S,w)=>S.whoosh(w)],
  [A('roket',4),(S,w)=>S.pop(w)],[A('ketiga'),(S,w)=>S.clang(w,420)],[A('kabel'),(S,w)=>S.clang(w,520,.6)],[K.snap,(S,w)=>{S.clang(w,900,.8);S.whoosh(w)}],
  [A('bayangkan'),(S,w)=>S.pop(w)],[K.rc,(S,w)=>S.whoosh(w)],[K.y44,(S,w)=>S.timpani(w)],
  [T_LOOSE,(S,w)=>S.whoosh(w)],[T_TURN,(S,w)=>S.whoosh(w)],[A('tiarap'),(S,w)=>S.thud(w,.5)],
  [T_BOOM,(S,w)=>{S.thud(w,1.4);S.thud(w+.08,1.2);S.timpani(w+.05);S.clang(w,160,1)}],[A('dibatalkan'),(S,w)=>S.thud(w,.6)],
  [A('karena')-.15,(S,w)=>S.whoosh(w)],[A('sendiri',2),(S,w)=>S.pop(w)],
];
// engine rumble level (0..1) and "strain" (0..1) at timeline time t
function ambience(t){const a=ambience0(t);return{...a,beds:{sea:.45,gulls:.28,wind:.35}}}
function ambience0(t){const q=panjAt(t);const burning=q.fire&&!q.idle&&!q.boom;return{engine:burning?.42:0,strain:burning?1:0}}

//@@UPDATE


  const ts=t;
  shadows.forEach(m=>{m.userData.used=false;m.visible=false});
  tankRoot.visible=false;
  // ---- the Panjandrum ----
  const q=panjAt(t),U=panj.userData;
  const panjOn=!['wall1','wall2','wall3','beach','rc1','rc2','demo1','cancel','final1','final2','final3','y1943','crowd','h3b'].includes(sid)&&!q.boom;
  panj.visible=panjOn||sid==='crowd'&&false;
  panj.position.set(q.x,0,q.z);panj.rotation.set(0,q.psi-Math.PI/2,0);panj.rotateX(q.lean);
  U.rot.rotation.z=-(q.d||0)/U.R;U.third.visible=!!q.mods&&t>A('ketiga');
  const nOn=(q.mods&&t>=A('roket',4))?1:.5; // more rockets after the mods (others shown unlit before)
  U.rockets.forEach((rk,i)=>{rk.visible=nOn>.9||i%2===0||sid==='mods1'&&t>A('roket',4)+(i/U.rockets.length)*1.2;
    if(q.loose&&q.run==='D'){const k=(i*7)%U.rockets.length,lo=clamp((t-T_LOOSE)*2.2-k*.06);if(lo>0&&i%3===0){rk.position.y+=0;rk.visible=lo<1}}});
  U.flames.forEach((f,i)=>{const w=f.userData.wheel;let on=q.fire&&!(q.failed&&w===1)&&!q.idle;if(sid==='ignite')on=t>A('dinyalakan');
    f.visible=!!(on&&f.parent.visible);if(on)f.scale.set(1+Math.sin(t*40+i)*.2,1+Math.abs(Math.sin(t*33+i*1.7))*.5,1+Math.sin(t*40+i)*.2)});
  // smoke puffs trail behind the burning wheel
  for(let i=0;i<PUFF;i++){const [a,b,c,d]=puffSeed[i];const ph=(t*1.2+a)%1;let sc=0;
    if(panj.visible&&q.fire&&!q.idle){sc=(.4+ph*1.6)*(1-ph*.6);}
    const back=V(-Math.sin(q.psi),0,-Math.cos(q.psi));const side=(b-.5)*2.6;
    tmpM.compose(V(q.x+back.x*ph*7+Math.cos(q.psi)*side,1.2+ph*2.4*d+Math.sin(a*9)*.3,q.z+back.z*ph*7-Math.sin(q.psi)*side),tmpQ.identity(),V(sc,sc,sc));puffs.setMatrixAt(i,tmpM)}
  puffs.instanceMatrix.needsUpdate=true;
  // explosion
  const bt=t-T_BOOM,bp=runD(T_BOOM-T_DEMO);
  boomBall.visible=bt>0&&bt<1.2;if(boomBall.visible){boomBall.position.set(bp.x,1.6,bp.z);boomBall.scale.setScalar(.5+bt*9);boomBall.material.opacity=Math.max(0,1-bt/1.1)}
  debris.forEach((dd,i)=>{dd.m.visible=bt>0&&bt<3.5&&sid==='boom';if(!dd.m.visible)return;const tt=Math.min(bt,3);const y=1.6+dd.v.y*tt-4.9*tt*tt;dd.m.position.set(bp.x+dd.v.x*tt,Math.max(.1,y),bp.z+dd.v.z*tt);dd.m.rotation.set(dd.w.x*tt,dd.w.y*tt,dd.w.z*tt)});
  if(sid==='boom'&&bt>0){for(let i=0;i<PUFF;i++){const [a,b,c,d]=puffSeed[i];const k=clamp(bt/2.2);const dir=V(a-.5,b*.8+.1,c-.5).normalize();const sc=(.6+k*2.4)*(1-k*.3);
    tmpM.compose(V(bp.x+dir.x*k*9,1+dir.y*k*9,bp.z+dir.z*k*9),tmpQ.identity(),V(sc,sc,sc));puffs.setMatrixAt(i,tmpM)}puffs.instanceMatrix.needsUpdate=true}
  // dimension markers on the wall
  dimsT.visible=sid==='wall3'&&t>A('dua',1)-.15;if(dimsT.visible)dimsT.scale.set(1,1,Math.max(.01,smoother(seg(t,A('dua',1)-.15,A('meter',2)))));
  dims.visible=sid==='wall2'||sid==='reveal2';if(sid==='reveal2')dims.position.set(.4,0,SHORE+1);else dims.position.set(21.4,0,WALLZ-2.6);
  // steering cables (mods3 / snap)
  const cabOn=['mods3','snap'].includes(sid);winch.visible=cabOn||sid==='mods2';
  if(cabOn){const hub=V(-2,1.5,SHORE+1.0),wv=V(-6,1.03,-112);let pts=[];
    for(let i=0;i<=8;i++){const k=i/8;const p=hub.clone().lerp(wv,k);p.y=lerp(hub.y,wv.y,k)-Math.sin(Math.PI*k)*.35;pts.push(p)}
    if(sid==='snap'&&t>K.snap){const w=(t-K.snap);pts=pts.map((p,i)=>{const k=i/8;const amp=Math.max(0,1.8-w)*Math.sin(k*9-w*14)*k*1.4;return V(p.x+amp,Math.max(.05,p.y+amp*.6-w*.8*k),p.z)})}
    setCable(pts);cableMesh.visible=true}else if(cableMesh)cableMesh.visible=false;
  landingCraftBob:{craft.position.y=-.2+Math.sin(t*1.3)*.08;craft.rotation.z=Math.sin(t*.9)*.02}

  // ---- people ----
  const crowdOn=['h3','h3b','beach','crowd','veer','fail','snap'].includes(sid);
  const panic=['h3','h3b','veer','snap'].includes(sid);
  CROWD.forEach((c,i)=>{c.m.visible=crowdOn;if(!crowdOn)return;let x=c.x,z=c.z;if(panic){const k=clamp((t-shotAt(t).t0)*.9);x-=k*5*(1+(i%3)*.3);z+=k*2.2*((i%2)?1:-.4)}c.m.position.set(x,0,z);billboardY(c.m);shadowAt(x,z)});
  if(crowdOn){const w=panic?Math.sin(t*14):0;
    redraw(touristA,panic?{expr:'shock',armL:[2.6+w*.3,.3],armR:[2.6-w*.3,.3],handL:'open',handR:'open',step:+(w*.9).toFixed(2),bob:Math.round(Math.abs(w)*-10),blink:false}:{expr:'grin',armR:[2.4+Math.sin(t*6)*.3,.4],handR:'open',blink:blinkAt(t)});
    redraw(touristB,panic?{expr:'shock',armL:[2.3-w*.3,.5],armR:[2.3+w*.3,.5],handL:'open',handR:'open',step:+(-w*.9).toFixed(2),bob:Math.round(Math.abs(w)*-10),blink:false}:{expr:'smirk',armL:[.5,1.6],blink:blinkAt(t+.7)})}
  const brassOn=['demo1','demo2','turn','duck'].includes(sid);
  BRASS.forEach((c,i)=>{c.m.visible=brassOn;if(!brassOn)return;if(sid==='duck'){putKlip(c.m,'tiarap',A('tiarap')-1.35+i*.08,c.x,c.z,(c.m.userData.twinOf||c.m).userData.lastSt,t);return}c.m.position.set(c.x,0,c.z);billboardY(c.m)});   // tiarap = klip CozyClay (bukan tenggelam ke tanah)
  if(brassOn){const pan=sid==='turn'||sid==='duck';redraw(offCard,pan?{expr:'shock',armL:[2.6,.3],armR:[2.6,.3],handL:'open',handR:'open'}:{expr:'stern',armL:[.5,2.3],armR:[.5,2.3],blink:blinkAt(t)});
    redraw(admCard,pan?{expr:'shock',armL:[2.4,.4],armR:[2.4,.4],handL:'open',handR:'open'}:{expr:'smirk',armL:[.15,.1],armR:[.3,.2],blink:blinkAt(t+.4)})}
  // engineers
  const engOn=['reveal','reveal2','secret','ignite','mods1','mods2'].includes(sid);engCard.visible=engOn;
  if(engOn){const x=sid==='ignite'?-5.6:-4.4,z=sid==='ignite'?SHORE+2.2:SHORE+3.2;engCard.position.set(x,0,z);billboardY(engCard);shadowAt(x,z);
    const st=sid==='secret'?{expr:'smirk',armL:[2.2,2.4],handL:'point'}:sid==='ignite'?{expr:t>A('dinyalakan')?'shock':'stern',armR:[1.4,.2],handR:'fist'}:sid==='mods1'?{expr:'grin',armR:[1.5,.3],handR:'point'}:{expr:'smirk',armL:[.6,1.2],armR:[.4,.4]};
    redraw(engCard,{...st,blink:blinkAt(t+.3),bob:Math.round(Math.sin(t*3)*2)})}
  // cameraman
  const phOn=['turn','demo2','duck'].includes(sid);photoCard.visible=phOn;
  if(phOn){const run=sid==='turn'?clamp((t-A('kamera')-.2)*1.2):sid==='duck'?1:0;const x=16.5+run*5,z=-110.3;photoCard.position.set(x,0,z);billboardY(photoCard);shadowAt(x,z);
    const w=Math.sin(t*16);redraw(photoCard,run>0?{expr:'shock',armL:[2.6,.3],armR:[1.0,1.4],handR:'camera',step:+(w*.9).toFixed(2),bob:Math.round(Math.abs(w)*-10)}:{expr:'stern',armR:[1.0,1.4],handR:'camera',armL:[.8,1.6],blink:blinkAt(t)})}
  // analogy + cancel cards
  {const on=sid==='rc1'||sid==='rc2';RC.visible=REM.visible=on;if(on){const tb=48.4,k=clamp((t-tb)/1.0);
     if(t<tb){const a=(t-46.9)*2.2;RC.position.set(1.4+Math.cos(a)*.6,0,-105.2+Math.sin(a)*.35);RC.rotation.set(0,-a-Math.PI/2,0);REM.position.set(2.25,1.25,-104.4);REM.rotation.set(-.4,0,0)}
     else{const u=t-tb;RC.position.set(1.4+Math.sin(u*7)*.7+u*.3,Math.abs(Math.sin(u*9))*.12,-105.2+Math.cos(u*5)*.4);RC.rotation.set(Math.sin(u*11)*.5,u*9,Math.sin(u*7)*.6);
       REM.visible=k<1;REM.position.set(lerp(2.25,-3,k),1.25+Math.sin(k*Math.PI)*3.2-k*1.25,lerp(-104.4,-136,k));REM.rotation.set(k*14,k*9,0)}}
}
  rcCard.visible=false;if(0){const k=clamp((t-A('bayangkan'))/.25),c1=1.70158,e=1+(c1+1)*Math.pow(k-1,3)+c1*Math.pow(k-1,2);rcCard.scale.setScalar(Math.max(.01,e));rcCard.position.set(.6,1.6,-106.4);billboardY(rcCard);redraw(rcCard,{k:+clamp((t-K.rc+.2)/.9).toFixed(2)})}
  cancelCard.visible=false;if(0){cancelCard.position.set(.6,1.4,-106.6);billboardY(cancelCard);redraw(cancelCard,{k:+clamp((t-A('dibatalkan'))/.3).toFixed(2)})}

  // ---- Opa Jenderal ----
  const showH=HOST_SHOTS.includes(sid);host.visible=showH;hostShadow.visible=showH;
  if(showH){let hp=[2.6,-104.6],st={expr:'smirk'};
    if(sid==='h3b'){hp=[-5.4,-107.4];st={expr:t>A('sendiri')?'grin':'shock',armL:[t>A('sendiri')?1.2:2.6,.3],handL:t>A('sendiri')?'point':'open',armR:[2.6,.3],handR:'open'}}
    if(sid==='rc1')st={expr:'grin',armL:[1.35,.55],handL:'open',armR:[.25,.2],handR:'baton'};
    if(sid==='rc2'){hp=[2.9,-104.2];st={expr:'smirk',armL:[1.5,.1],handL:'point',armR:[.25,.2],handR:'baton'}}
    if(sid==='cancel')st={expr:'deadpan',armR:[.25,.2],handR:'baton',look:Math.sin(t*5)};
    if(sid==='final1')st={expr:'smirk',armL:[1.45,.1],handL:'point',armR:[.25,.2],handR:'baton'};
    if(sid==='final3')st={expr:'wink',armR:[1.6,1.6],handR:'fist',armL:[.2,.2]};
    if(sid==='final2')st={expr:t>A('sendiri')?'wink':'grin',armR:t>A('sendiri')?[1.6,1.6]:[.25,.2],handR:t>A('sendiri')?'fist':'baton',armL:[.2,.2]};
    const sh0=shotAt(t),cont=['rc2','final2','final3'].includes(sid);const k=clamp((t-sh0.t0)/.3),c1=1.70158,pop=cont?1:1+(c1+1)*Math.pow(k-1,3)+c1*Math.pow(k-1,2);
    host.scale.setScalar(Math.max(.05,pop));host.position.set(hp[0],0,hp[1]);hostShadow.position.set(hp[0]+.12,.08,hp[1]);hostShadow.scale.set(1.1*pop,.42*pop,1);
    const talk=speaking(t)?+(.25+.75*Math.abs(Math.sin(t*15.7))).toFixed(1):0;
    redraw(host,{...st,talk,blink:blinkAt(t+1.7),bob:Math.round(Math.sin(t*3)*3),wind:+(Math.sin(t*1.7)*.8).toFixed(2)});billboardY(host)}
  if((sid==='rc1'||sid==='rc2')&&t<48.4&&window.__H3&&window.__H3.visible){window.__H3.updateMatrixWorld(true);REM.position.copy(handPos(window.__H3,0)).add(V(0,.03,0))}   // remote di telapak tangan Opa 3D
  // ---- big numbers / title ----
  const numFx=(obj,t0,pos,sc,yaw=0)=>{const k=smoother(seg(t,t0-.05,t0+.45));if(k<=0){obj.visible=false;return}obj.position.set(pos[0],pos[1],pos[2]);obj.scale.setScalar(sc);obj.lookAt(camera.position);obj.rotateY(yaw);fitFrame(obj);
    obj.scale.multiplyScalar(lerp(.3,1,k)+Math.sin(Math.PI*k)*.12);obj.position.y-=(1-k)*2.4};
  Y.rmt.visible=sid==='rc2'&&t>48.5;if(Y.rmt.visible)numFx(Y.rmt,48.5,[1.2,2.9,-106.4],.32,0);
  Y.cx.visible=sid==='cancel'&&t>A('dibatalkan')-.05;if(Y.cx.visible)numFx(Y.cx,A('dibatalkan'),[.6,2.3,-106.6],.42,0);
  Y.y43.visible=sid==='y1943';if(Y.y43.visible)numFx(Y.y43,K.y43,[-18,6,-106],.75,0);
  Y.m3.visible=sid==='wall2';if(Y.m3.visible)numFx(Y.m3,A('tiga',1),[21.4,3.8,WALLZ-2.6],.32,0);
  Y.m2.visible=sid==='wall3';if(Y.m2.visible)numFx(Y.m2,A('dua',1),[34,5.4,WALLZ-4],.6,0);
  {const u=panj.userData,on=sid==='drum2',k=on?smoother(seg(t,A('dua',3)-.1,A('ton')+.15)):0;u.xr.visible=k>0;const dm=u.drumMesh.material;dm.transparent=k>0;dm.opacity=1-.78*k;dm.depthWrite=k<.5;u.xr.userData.em.emissiveIntensity=.4+.9*k*(.75+.25*Math.sin(t*14))}
  Y.ton.visible=sid==='drum2';if(Y.ton.visible)numFx(Y.ton,A('ton'),[-2.1,3.5,SHORE+1.6],.3,0);
  Y.t1.visible=Y.t2.visible=sid==='title';if(Y.t1.visible){numFx(Y.t1,A('greit'),[-1.4,5.9,SHORE+1],1.0,.06);numFx(Y.t2,A('panjandrum',1),[-1.2,4.5,SHORE+1],1.12,.06)}
  Y.m3b.visible=sid==='reveal2';if(Y.m3b.visible)numFx(Y.m3b,A('tiga',2),[.6,3.6,SHORE+1],.5,0);
  Y.y44.visible=sid==='demo1';if(Y.y44.visible)numFx(Y.y44,K.y44,[16,3.3,-105],.42,0);

