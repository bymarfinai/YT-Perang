// 005 — Project Azorian: Glomar Explorer, the claw "Clementine", and K-129.
//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
window.OPA_KELUAR=true;   // penutup: setelah narasi selesai Opa berjalan keluar frame (bukan hilang)
window.GERAK_CC=true;   // gerak tokoh CozyClay (assets/gerak, tools/cozyclay): jalan, diam, transisi gestur, aksi — harus DI DALAM //@@SET
const NOTXT=()=>{const g=new THREE.Group();g.userData.noFit=1;return g}; /* [uji] teks dibuang demi layar bersih */
CINE={light:{sun:1.6,hemi:.5,fill:.85,el:[10,22],exp:1.1},bloom:{amt:.45,th:1},grade:{split:.5,warm:.5,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.5,cool:.35},flash:'#ffe2b0',noHookFlash:true};
ENVOPT={indoor:[[-90,0,16]],particles:'marine',birds:3,wind:.8,clouds:false,_cn:12};
TOWN.forEach(o=>o.visible=false);
const SEA_Y=0,BED_Y=-60;
// ---- ocean surface (animated waves, seen from above and below) ----
const oceanG=new THREE.PlaneGeometry(600,600,90,90).rotateX(-Math.PI/2);const oceanBase=oceanG.attributes.position.array.slice();
const ocean=mesh(oceanG,new THREE.MeshStandardMaterial({color:'#2f6f9e',roughness:.62,metalness:.05,side:THREE.DoubleSide}),false,true);scene.add(ocean);
function waves(t,amp=1){const p=oceanG.attributes.position;for(let i=0;i<p.count;i++){const x=oceanBase[i*3],z=oceanBase[i*3+2];p.setY(i,(Math.sin(x*.08+t*1.1)*.35+Math.sin(z*.11+t*.8)*.3+Math.sin((x+z)*.21+t*1.7)*.12)*amp)}p.needsUpdate=true;oceanG.computeVertexNormals()}
const foamM=new THREE.MeshBasicMaterial({color:'#eef6f8',transparent:true,opacity:.7,depthWrite:false});
// ---- sea bed ----
const BED=new THREE.Group();scene.add(BED);
{const g=new THREE.PlaneGeometry(260,260,70,70).rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,Math.sin(x*.07)*1.2+Math.cos(z*.05)*1.6+Math.sin((x-z)*.15)*.4)}g.computeVertexNormals();
  const b=mesh(g,M(rep(TX.sand,40,40),'#6d7c86'),false,true);b.position.y=BED_Y;BED.add(b);
  const rocks=[],nods=[];const r=rng(505);for(let i=0;i<60;i++)rocks.push([(r()-.5)*120,BED_Y+.2,(r()-.5)*120,r()*6,.6+r()*2.2]);for(let i=0;i<260;i++)nods.push([(r()-.5)*60,BED_Y+.1,(r()-.5)*60,r()*6,.6+r()*.8]);
  const rk=new THREE.Group();rk.add(mesh(new THREE.DodecahedronGeometry(1,0),new THREE.MeshStandardMaterial({color:'#4e5862',roughness:1,flatShading:true})));scatter(rk,rocks,BED);
  const nd=new THREE.Group();nd.add(mesh(new THREE.IcosahedronGeometry(.18,0),new THREE.MeshStandardMaterial({color:'#2a2622',roughness:.9,flatShading:true})));scatter(nd,nods,BED)}
const SNOW=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute([...Array(900)].flatMap(()=>[(R()-.5)*60,BED_Y+R()*45,(R()-.5)*60]),3)),new THREE.PointsMaterial({color:'#cfe6ff',size:.12,transparent:true,opacity:.7,depthWrite:false}));SNOW.layers.set(L_FX);scene.add(SNOW);
const BUB=[...Array(40)].map(()=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.12,8,6),new THREE.MeshBasicMaterial({color:'#dff2ff',transparent:true,opacity:.6,depthWrite:false}));m.layers.set(L_FX);m.visible=false;scene.add(m);return m});
const SILT=[...Array(30)].map(()=>{const m=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshBasicMaterial({color:'#8a98a0',transparent:true,opacity:.4,depthWrite:false}));m.layers.set(L_FX);m.visible=false;scene.add(m);return m});
// ---- ships, submarine, claw, pipe ----
const ship=PK.drillShip();ship.position.set(0,-.6,0);scene.add(ship);
const watcher=PK.trawler();watcher.position.set(30,-.4,-26);watcher.rotation.y=2.5;scene.add(watcher);
const search2=PK.trawler({hull:'#4e5662'});search2.position.set(-40,-.4,20);scene.add(search2);
const sub=PK.submarine();scene.add(sub);
const subAft=new THREE.Group();scene.add(subAft); // the half that falls back
const clawG=PK.claw();scene.add(clawG);
const workL=new THREE.PointLight('#fff4dc',260,40,1.4);workL.position.set(0,-7,0);scene.add(workL);
const pipeM=new THREE.MeshStandardMaterial({color:'#8a8f96',roughness:.45,metalness:.1});
const pipe=new THREE.Group();for(let i=0;i<40;i++){const s=mesh(new THREE.CylinderGeometry(.35,.35,2.9,12),pipeM);s.position.y=i*3;pipe.add(s);const j=mesh(new THREE.CylinderGeometry(.48,.48,.3,12),new THREE.MeshStandardMaterial({color:'#5a5f66',roughness:.5}));j.position.y=i*3+1.4;pipe.add(j)}scene.add(pipe);
// moonpool: doors under the hull
const doors=[-1,1].map(k=>{const d=mesh(new THREE.BoxGeometry(10,.3,1.7),new THREE.MeshStandardMaterial({color:'#5a5f66',roughness:.6}));d.position.set(0,-2.7,k*.85);ship.add(d);return d});
// ---- press room (x=-90): floor, back drape, podium with mics ----
const PR=V(-90,0,0);{const fl=mesh(new THREE.PlaneGeometry(30,30).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#5a3a2a',roughness:.6}),false,true);fl.position.copy(PR).setY(.02);scene.add(fl);
  const c=document.createElement('canvas');c.width=256;c.height=64;const g=c.getContext('2d');for(let i=0;i<32;i++){g.fillStyle=i%2?'#1f3a6a':'#2a4a80';g.fillRect(i*8,0,8,64)}const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;
  const dr=mesh(new THREE.BoxGeometry(14,6,.2),new THREE.MeshStandardMaterial({map:tx,roughness:.9}));dr.position.set(PR.x,3,PR.z-3);dr.scale.set(.8,.82,1);scene.add(dr)}
const podium=new THREE.Group();{const w=new THREE.MeshStandardMaterial({map:rep(TX.wood,1,1),color:'#7a5536',roughness:.8});podium.add(mesh(prof([[-.6,0],[.6,0],[.5,1.2],[-.5,1.2]],.6,.03),w));
  addTo(podium,new THREE.BoxGeometry(1.3,.08,.75),w,0,1.22,0).rotation.x=-.2;const mm=new THREE.MeshStandardMaterial({color:'#222',roughness:.5});
  for(let i=0;i<5;i++){const a=(i-2)*.25;const st=addTo(podium,new THREE.CylinderGeometry(.012,.012,.45,6),mm,Math.sin(a)*.3,1.45,.15);st.rotation.z=-a*.6;addTo(podium,new THREE.CapsuleGeometry(.035,.08,4,8),mm,Math.sin(a)*.42,1.66,.18)}
  podium.position.set(PR.x,0,PR.z-1);podium.scale.set(1,.78,1);scene.add(podium)}
const pressLight=new THREE.PointLight('#fff1d6',60,20,1.4);pressLight.position.set(PR.x,4,PR.z+3);scene.add(pressLight);
/* Forma room kit: press hall with tall windows, panelling, crown; the drape is the backdrop on its back wall */
{const sh=formaActor('ruang-aula-pers',{seed:5});sh.position.set(PR.x,.025,PR.z+3.3);scene.add(sh);
 const F=(k,x,z,ry=0,y=0)=>{const a=formaActor('perabot-'+k,{seed:x*7+z});a.position.set(PR.x+x,y,PR.z+z);a.rotation.y=ry;scene.add(a);return a};
 for(let r=0;r<2;r++)for(let i=0;i<3;i++){F('kursi',-5.2+i*.7,1.6+r*1.1,Math.PI);F('kursi',3.8+i*.7,1.6+r*1.1,Math.PI)}
 F('meja-rapat',-4.3,-1.6);F('telepon',-4.9,-1.7,.3,.79);F('jam-dinding',4,-3.05,0,3.3);[-3,0,3].forEach(x=>F('lampu-gantung',x,1,0,4.6))}
const FLASH=[...Array(4)].map(()=>{const m=new THREE.Mesh(new THREE.CircleGeometry(.35,16),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));m.layers.set(L_FX);scene.add(m);return m});
// ---- wooden pier platform where Opa stands (in front of the ship) ----
const pier=new THREE.Group();{const w=new THREE.MeshStandardMaterial({map:rep(TX.wood,3,2),color:'#8a6a44',roughness:.9});pier.add(mesh(new THREE.BoxGeometry(6,.3,4).translate(0,.85,0),w));
  [[-2.8,-1.8],[2.8,-1.8],[-2.8,1.8],[2.8,1.8],[0,-1.8],[0,1.8]].forEach(([x,z])=>pier.add(mesh(new THREE.CylinderGeometry(.16,.16,3,8).translate(x,-.3,z),w)));
  [[-2.6,-1.6],[2.6,-1.6]].forEach(([x,z])=>pier.add(mesh(new THREE.CylinderGeometry(.12,.14,.4,10).translate(x,1.2,z),new THREE.MeshStandardMaterial({color:'#2b2e31'}))));
  const rope=mesh(new THREE.TorusGeometry(.35,.06,6,14).rotateX(Math.PI/2).translate(1.8,1.05,1.2),new THREE.MeshStandardMaterial({color:'#c9bc96',roughness:.9}));pier.add(rope);
  [[-2.3,-1.4,'drum',0],[-1.7,-1.55,'drum-merah',.6],[-2.05,-.9,'drum',1.2],[2.1,-1.35,'peti',.3],[2.55,-.6,'peti-kecil',-.4],[1.6,-1.6,'tali',0]].forEach(([x,z,k,r],i)=>barang(k,{parent:pier,pos:[x,1.0,z],ry:r,seed:600+i}));
  pier.position.set(.6,0,20);scene.add(pier)}
// ---- characters ----
const tycoon=char3D('suit',1.85),spoke=char3D('suit',1.85),scoutC=char3D('scout',1.8),rep1=char3D('reporter',1.75);[tycoon,spoke,scoutC,rep1].forEach(c=>scene.add(c));
const reps=twins(rep1,3);
// ---- effect cards ----
const sonarCard=new THREE.Group(); /* [uji] kartu tak terpakai */ const blueCard=new THREE.Group(); /* [uji] kartu tak terpakai */ const machineCard=new THREE.Group(); /* [uji] kartu tak terpakai */ const glomarCard=new THREE.Group(); /* [uji] kartu tak terpakai */ [sonarCard,blueCard,machineCard,glomarCard].forEach(c=>{c.visible=false;scene.add(c)});
makeMist([{c:V(0,0,-160),r:[260,50],n:22,s:[40,80],y:[1,8],op:.3},{c:V(0,0,-60),r:[380,300],n:20,s:[60,120],y:[70,110],op:.4,drift:3}],{seed:5});
const fxB=(c,o=1)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,toneMapped:false,side:THREE.DoubleSide});
// ---- sonar sweep laid on the sea (found) ----
const SON=new THREE.Group();SON.position.set(0,.45,6);scene.add(SON);SON.visible=false;
{[2.2,4.4,6.6].forEach(rr=>SON.add(new THREE.Mesh(new THREE.RingGeometry(rr-.06,rr+.06,64).rotateX(-Math.PI/2),fxB('#5aff96',.55))));
 const sw=new THREE.Mesh(new THREE.CircleGeometry(6.6,32,0,.7).rotateX(-Math.PI/2),fxB('#5aff96',.28));sw.name='sweep';SON.add(sw);
 const pg=new THREE.Mesh(new THREE.SphereGeometry(.35,16,12),fxB('#ffef5a'));pg.name='ping';pg.position.set(3.2,.2,-2.4);SON.add(pg);
 const pr=new THREE.Mesh(new THREE.RingGeometry(.5,.62,40).rotateX(-Math.PI/2),fxB('#ffef5a',.8));pr.name='pr';pr.position.copy(pg.position);SON.add(pr)}
SON.traverse(o=>{o.layers.set(L_FX);o.renderOrder=15});
// ---- press room: model of the "mining ship" on a display stand next to Hughes (tycoon) ----
const MODEL=new THREE.Group();MODEL.position.set(PR.x+.75,0,PR.z+.6);scene.add(MODEL);MODEL.visible=false;
{const w=new THREE.MeshStandardMaterial({map:rep(TX.wood,1,1),color:'#6a4a30',roughness:.7});MODEL.add(mesh(new THREE.BoxGeometry(1.3,.95,.6).translate(0,.475,0),w));
 MODEL.add(mesh(new THREE.BoxGeometry(1.25,.05,.55).translate(0,.97,0),new THREE.MeshStandardMaterial({color:'#2f5f9a',roughness:.4})));
 const sm=PK.drillShip();sm.scale.setScalar(1.15/38.8);sm.position.set(0,1.02,0);sm.name='mship';MODEL.add(sm)}
// ---- claw machine on the pier (analogy): the prize is a tiny K-129 ----
const CM=new THREE.Group();CM.position.set(1.95,1.0,19.1);CM.rotation.y=-.35;scene.add(CM);CM.visible=false;
{const red=new THREE.MeshStandardMaterial({color:'#d8324e',roughness:.45}),dk=new THREE.MeshStandardMaterial({color:'#1b1519',roughness:.6}),gold=new THREE.MeshStandardMaterial({color:'#e8b840',metalness:.5,roughness:.35});
 CM.add(mesh(new THREE.BoxGeometry(.78,.82,.78).translate(0,.41,0),red));CM.add(mesh(new THREE.BoxGeometry(.8,.04,.8).translate(0,.84,0),gold));
 CM.add(mesh(new THREE.BoxGeometry(.78,.2,.78).translate(0,1.72,0),red));CM.add(mesh(new THREE.BoxGeometry(.8,.04,.8).translate(0,1.6,0),gold));
 [[-.37,-.37],[.37,-.37],[-.37,.37],[.37,.37]].forEach(([x,z])=>CM.add(mesh(new THREE.BoxGeometry(.04,.78,.04).translate(x,1.22,z),gold)));
 const gl=mesh(new THREE.BoxGeometry(.74,.76,.74).translate(0,1.22,0),new THREE.MeshStandardMaterial({color:'#bfe6ff',transparent:true,opacity:.14,roughness:.05,depthWrite:false}),false,false);CM.add(gl);
 CM.add(mesh(new THREE.BoxGeometry(.5,.06,.2).translate(0,.86,.33),dk));CM.add(mesh(new THREE.CylinderGeometry(.012,.012,.12,6).translate(-.1,.95,.33),dk));CM.add(mesh(new THREE.SphereGeometry(.035,10,8).translate(-.1,1.02,.33),new THREE.MeshStandardMaterial({color:'#e8222e'})));
 CM.add(mesh(new THREE.CylinderGeometry(.035,.035,.02,14).rotateX(Math.PI/2).translate(.1,.88,.42),new THREE.MeshStandardMaterial({color:'#f2c94c'})));
 const pc=['#f2c94c','#7ad17a','#a07ad1','#f28c4c','#5a9ad1','#e86a8a'],r=rng(55);for(let i=0;i<16;i++){const b=mesh(new THREE.SphereGeometry(.06+r()*.03,12,10),new THREE.MeshStandardMaterial({color:pc[i%6],roughness:.8}));b.position.set((r()-.5)*.6,.9+r()*.07,(r()-.5)*.6);if(Math.hypot(b.position.x+.05,b.position.z)<.16)continue;CM.add(b)}}
{const L=new THREE.PointLight('#fff2d0',6,1.6,1.2);L.position.set(0,1.5,.2);CM.add(L);const ml=mesh(new THREE.BoxGeometry(.6,.1,.02).translate(0,1.72,.4),new THREE.MeshBasicMaterial({color:'#ffd21f',toneMapped:false}));CM.add(ml)}
const cmClaw=PK.claw();cmClaw.scale.setScalar(.14/8);CM.add(cmClaw);
const cmWire=mesh(new THREE.CylinderGeometry(.004,.004,1,4).translate(0,-.5,0),new THREE.MeshStandardMaterial({color:'#2a2a2a'}));CM.add(cmWire);
const cmSub=PK.submarine();cmSub.scale.setScalar(.36/20.1);CM.add(cmSub);
Object.assign(Y,{q1:NOTXT(),q2:NOTXT(),k129:makeYear('K-129'),mine:NOTXT(),y68:NOTXT(),km:NOTXT(),t1:NOTXT(),t2:NOTXT(),cl:makeYear('CLEMENTINE'),y74:NOTXT(),usd:makeYear('$800 JUTA')});
//@@STORY
MUSIC_MODE='spy';PRESET_B='sea';
const PROPER=new Set(['cia','soviet','samudra','pasifik','howard','hughes','glomar','explorer','clementine','juli','amerika','k-129']);
const FIX={'hawerd':'Howard','hyuz':'Hughes','eksplorer':'Explorer','klementain':'Clementine'};
const t_hookEnd=A('tahun');
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "Si Ai Ei pernah bikin kapal tambang palsu..." → 'kapal' = clawG | flash-forward | whoosh,creak | P3([15,BED_Y+3,15],[14,BED_Y+2.8,14],sp) fov50 | clawG | 1.40s
// h2 | "buat nyolong kapal selam Soviet" → 'nyolong' = sub | cerita | clang,thud | P3([-7,BED_Y+1.5,6],[-6.5,BED_Y+1.8,5.5],sp) fov46 | sub | 2.84s
// h3 | "dari dasar laut." → Opa | opa | pop | P3([3.2,1.7,24.2],[2.9,1.7,23.8],sp) fov40 | Opa | -
// y68 | "Tahun 1968," → '1968' = BX([-6,0,-6],[6,5,6]) | cerita | timpani | P3([-30,9,40],[-24,8,34],sp) fov46 | BX([-6,0,-6],[6,5,6]) | 5.64s
// y68b | "kapal selam rudal Soviet" → 'kapal' = BX([-6,0,-6],[6,5,6]) | cerita | - | P3([-30,9,40],[-24,8,34],sp) fov46 | BX([-6,0,-6],[6,5,6]) | 7.72s
// sink | "Ka seratus dua puluh sembilan tenggelam di" → 'tenggelam' = sub | cerita | splash,creak | P3([12,-10,10],[11,-14,9],sp) fov46 | sub | 10.48s
// pac | "Samudra Pasifik." → 'pasifik' = BX([-20,-1,-20],[20,2,2… | cerita | - | P3([-60,40,60],[-50,36,50],sp) fov50 | BX([-20,-1,-20],[20,2,2… | 11.56s
// depth | "Kedalamannya hampir lima kilometer." → 'kilometer' = sub | cerita | timpani | P3([6,-8,6],[6,-48,6],sp) fov50 | sub | 13.56s
// search | "Soviet gagal menemukannya." → 'gagal' = search2 | cerita | beep | P3([-20,8,40],[-19,8.5,37],sp) fov42 | search2 | 14.84s
// found | "Amerika berhasil." → 'berhasil' = ship | cerita | beep,ping | P3([6,10,30],[5,9,28],sp) fov44 | ship | 16.76s
// problem | "Masalahnya, bagaimana mengangkatnya diam-diam?" → Opa | opa · glide | pop | P3([3.0,1.7,24.4],[2.7,1.7,24.0],sp) fov40 | Opa | -
// reveal | "Jawabannya:" → 'jawabannya' = ship | cerita | whoosh | P3([60,14,40],[48,10,32],sp) fov44 | ship | 20.28s
// tycoon | "miliarder Hawerd Hyuz pura-pura" → 'miliarder' = tycoon | cerita | pop | P3([PR.x+3.4,1.7,PR.z+5.8],[PR.x+3.0,1.7,PR.z+5… fov40 | tycoon | 21.32s
// mining | "membangun kapal penambang" → 'penambang' = BX([15,BED_Y-.5,11],[21… | cerita | - | P3([24,BED_Y+1.6,22],[23,BED_Y+1.5,21],sp) fov42 | BX([15,BED_Y-.5,11],[21… | 24.12s
// mining2 | "nodul mangan di dasar laut." → 'nodul' = BX([18,BED_Y-.5,11],[22… | glide | - | P3([17,BED_Y+.9,17],[17.3,BED_Y+.8,16.6],sp) fov36 | BX([18,BED_Y-.5,11],[22… | 24.64s
// title | "Namanya Hyuz Glomar Eksplorer." → 'glomar' = ship | cerita | timpani | P3([40,6,26],[34,5,22],sp) fov46 | ship | 27.48s
// pool | "Di perutnya tersembunyi" → 'perutnya' = clawG | cerita | creak | P3([8,-9,6],[7,-8,5],sp) fov46 | clawG | 29.00s
// clem | "capit raksasa bernama Klementain." → 'klementain' = clawG | glide | - | P3([5,-6,5],[4.4,-5.6,4.4],sp) fov46 | clawG | 31.48s
// y74 | "Juli 1974," → '1974' = ship | cerita | timpani | P3([-50,12,30],[-42,10,26],sp) fov46 | ship | 33.00s
// arrive | "kapal itu tiba di lokasi..." → 'tiba' = ship | cerita | - | P3([62,7,34],[56,6.5,30],sp) fov44 | ship | 35.56s
// watch | "sementara kapal Soviet" → 'soviet' = watcher | cerita | - | P3([21,3.6,-15],[21.6,3.6,-15.8],sp) fov38 | watcher | 37.88s
// watch2 | "mengawasi dari dekat." → 'dekat' = ship | cerita | click | V(31,5.2,-25.6) fov22 | ship | 39.16s
// pipe | "Pipa baja diturunkan berkilo-kilometer," → 'pipa' = clawG | cerita | creak | P3([10,-20,10],[9,-26,9],sp) fov48 | clawG | 39.72s
// grab | "capit mencengkeram bangkai kapal selam." → 'mencengkeram' = clawG | cerita | - | P3([-9,BED_Y+3,7],[-8,BED_Y+2.6,6],sp) fov46 | clawG | 42.80s
// lift | "Untungnya, bagian depannya terangkat." → 'terangkat' = clawG | cerita | - | P3([12,BED_Y+2,12],[12,c.y-3,12],sp) fov48 | clawG | 46.32s
// strain | "Sialnya... di tengah jalan" → 'tengah' = clawG | glide | creak | V(11,c.y-2.5,13) fov40 | clawG | 48.36s
// snap | "sebagian capit patah, dan" → 'patah' = clawG | cerita | - | V(-13,c.y-3,11) fov44 | clawG | 49.92s
// fall | "sebagian besar bangkai jatuh lagi ke dasar la…" → 'jatuh' = sub | cerita | thud | At(t) fov48 | sub | 52.04s
// machine1 | "Bayangkan main mesin capit boneka..." → Opa | opa | pop,beep,crank,click | P3([1.35,1.8,26.4],[1.3,1.8,25.8],sp) fov42 | Opa | -
// machine2 | "dengan taruhan perang dingin." → Opa | opa · glide | thud | P3([2.65,2.35,21.1],[2.55,2.3,20.8],sp) fov38 | Opa | -
// cost | "Biayanya sekitar delapan ratus juta dolar." → 'juta' = Y.usd | cerita | timpani | P3([-20,10,26],[-16,8,22],sp) fov46 | Y.usd | 59.64s
// press1 | "Saat wartawan bertanya, Si Ai Ei menjawab den…" → 'wartawan' = spoke | cerita | click | P3([PR.x+4.8,1.9,PR.z+7],[PR.x+4.4,1.9,PR.z+6.4… fov42 | spoke | 60.88s
// press2 | "kalimat yang kini terkenal:" → 'kalimat' = spoke | glide | - | P3([PR.x+.6,1.7,PR.z+2.6],[PR.x+.5,1.7,PR.z+2.2… fov36 | spoke | 63.32s
// quote1 | "kami tidak bisa membenarkan..." → 'kami' = spoke | cerita | thud,pop | P3([PR.x+.6,2.2,PR.z+5.8],[PR.x+.55,2.2,PR.z+5.… fov44 | spoke | 65.04s
// quote2 | "atau membantah." → 'membantah' = BX([PR.x-.3,2.2,PR.z-1]… | glide | thud,whoosh | P3([PR.x+.4,2.6,PR.z+4.0],[PR.x+.35,2.6,PR.z+3.… fov38 | BX([PR.x-.3,2.2,PR.z-1]… | 67.32s
// final1 | "Karena kadang," → Opa | opa | - | P3([3.0,1.7,24.4],[2.7,1.7,24.0],sp) fov40 | Opa | -
// final2 | "rahasia terbaik..." → Opa | opa · glide | - | P3([1.8,2.2,23.4],[1.7,2.2,23.1],sp) fov36 | Opa | -
// final3 | "disembunyikan di depan mata." → Opa | opa | - | HOSTCAM (Opa) | Opa | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[[0,'h1'],[A('buat'),'h2'],[A('dari',1),'h3'],
  [A('tahun'),'y68'],[A('kapal',3),'y68b'],[A('ka'),'sink'],[A('samudra'),'pac'],[A('kedalamannya'),'depth'],[A('soviet',3),'search'],[A('amerika'),'found'],
  [A('masalahnya'),'problem'],[A('jawabannya'),'reveal'],[A('miliarder'),'tycoon'],[A('membangun'),'mining'],[A('nodul'),'mining2'],[A('namanya'),'title'],
  [A('di',3),'pool'],[A('capit',1),'clem'],[A('juli'),'y74'],[A('kapal',5),'arrive'],[A('sementara'),'watch'],[A('mengawasi'),'watch2'],
  [A('pipa'),'pipe'],[A('capit',2),'grab'],[A('untungnya'),'lift'],[A('sialnya'),'strain'],[A('sebagian',1),'snap'],[A('sebagian',2),'fall'],
  [A('bayangkan'),'machine1'],[A('dengan',1),'machine2'],[A('biayanya'),'cost'],[A('saat'),'press1'],[A('kalimat'),'press2'],[A('kami'),'quote1'],[A('atau'),'quote2'],
  [A('karena'),'final1'],[A('rahasia'),'final2'],[A('disembunyikan'),'final3'],[END+5,'end']];
const BASE={y68b:'y68'},B=id=>BASE[id]||id;
const FLASH_FWD=['h1']; // hook = klimaks: capit Clementine mencengkeram K-129
const HOST_SHOTS=['h3','problem','machine1','machine2','final1','final2','final3'];
const GLIDE={problem:0.8,mining2:0.8,clem:0.8,strain:0.8,machine2:0.8,press2:0.8,quote2:0.8,final2:0.8};
CAP_HIDE.push([A('lima'),A('kilometer',1,true)],[A('hughes',2),A('explorer',1,true)],[A('clementine'),A('clementine',1,true)],[A('delapan'),A('dolar',1,true)]);
const DIPS=[[A('tahun'),'#000000',.2],[A('kedalamannya'),'#03101c',.3],[A('juli'),'#0b0d14',.3],[A('saat'),'#000000',.25]];
const IRIS=[[A('bayangkan'),.5],[A('karena'),.5]];
const FLASHES=[];
const K={grip:A('mencengkeram'),lift0:A('untungnya'),snap:A('patah'),fall:A('jatuh')};
const IMPACTS=[[.05,.05],[A('buat')+.3,.08],[A('dari',1),.05],[t_hookEnd,.04],[A('tenggelam'),.06],[A('glomar'),.06],[A('clementine'),.06],[K.grip,.08],[K.snap,.12],[A('dasar',3)+.4,.08],[A('membantah'),.06]];
// claw state: depth y of the claw's frame, grip 0..1, whether the sub hangs in it
function clawAt(t){
  if(t<t_hookEnd){const k=seg(t,0,A('buat'));if(t<A('buat'))return{y:lerp(BED_Y+14,BED_Y+4.2,smoother(k)),grip:0,hold:0};const k2=seg(t,A('buat'),A('dari',1)+.6);return{y:BED_Y+4.2+smoother(clamp((k2-.45)/.55))*6,grip:smoother(clamp(k2*2.2)),hold:k2>.45?1:0}}
  if(t<A('pipa'))return{y:-1.5,grip:0,hold:0,stowed:1};
  if(t<K.grip)return{y:lerp(-6,BED_Y+4.2,smoother(seg(t,A('pipa'),K.grip-.2))),grip:0,hold:0};
  if(t<K.lift0)return{y:BED_Y+4.2,grip:smoother(seg(t,K.grip,K.grip+1.2)),hold:t>K.grip+1?1:0};
  return{y:BED_Y+4.2+(t-K.lift0)*2.6,grip:1,hold:1,broken:t>K.snap}}
function aftAt(t){const c=clawAt(t);const k=clamp((t-K.snap)/2.6);return V(-5,lerp(c.y-4.0,BED_Y+1,smoother(k)),0)}
// ---- pengukur kedalaman (depth): angka di layar menghitung turun 0 → 4.900 M saat kamera menyelam ----
const dcnt=cardMesh(640,400,3.4,(g,s)=>{g.clearRect(0,0,640,400);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.font='900 74px Poppins, Arial Black, sans-serif';g.lineWidth=16;g.strokeStyle='#0b0b0b';g.strokeText('KEDALAMAN',320,70);g.fillStyle='#fbf4e4';g.fillText('KEDALAMAN',320,70);
 g.font='900 200px Poppins, Arial Black, sans-serif';g.lineWidth=30;g.strokeText(s.n,320,230);g.fillStyle='#ffd21f';g.fillText(s.n,320,230);g.font='900 86px Poppins, Arial Black, sans-serif';g.lineWidth=18;g.strokeText('METER',320,355);g.fillStyle='#ffd21f';g.fillText('METER',320,355)});dcnt.material.fog=false;dcnt.material.depthTest=false;scene.add(dcnt);dcnt.visible=false;
function subRest(){sub.position.set(0,BED_Y+1.0,0);sub.rotation.set(.08,.3,.12)}
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),g=smoother(clamp(lt/1.0)),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:0,pb:'sea',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const c=clawAt(t),deep=y=>{r.preset=1;r.pb='deep'};
  switch(B(s.id)){
    case 'h1': deep();r.pos=P3([15,BED_Y+3,15],[14,BED_Y+2.8,14],sp);r.look=V(0,c.y-1,0);r.fov=50;r.creep=.004;break;
    case 'h2': deep();r.pos=P3([-7,BED_Y+1.5,6],[-6.5,BED_Y+1.8,5.5],sp);r.look=V(0,BED_Y+3+c.y*0-(BED_Y)*0,0);r.look=V(0,c.y-2.5,0);r.fov=46;r.roll=-5;break;
    case 'h3': r.pos=P3([3.2,1.7,24.2],[2.9,1.7,23.8],sp);r.look=V(.6,1.7,20);r.fov=40;r.dof=.5;r.focus=V(.6,1.5,20);r.pb='dusk';r.preset=.6;break;
    case 'y68': r.pos=P3([-30,9,40],[-24,8,34],sp);r.look=V(0,2,0);r.fov=46;r.pb='storm';r.preset=1;r.creep=0;break;
    case 'sink': deep();r.pos=P3([12,-10,10],[11,-14,9],sp);r.look=V(0,lerp(-6,-22,seg(t,s.t0,s.t1)),0);r.fov=46;break;
    case 'pac': r.pos=P3([-60,40,60],[-50,36,50],sp);r.look=V(0,0,0);r.fov=50;r.preset=0;r.creep=0;break;
    case 'depth': deep();r.pos=P3([6,-8,6],[6,-48,6],sp);r.look=P3([0,-14,0],[0,BED_Y,0],sp);r.fov=50;r.creep=0;break;
    case 'search': r.pos=P3([-20,8,40],[-19,8.5,37],sp);r.look=V(-36,2,20);r.fov=42;r.pb='night';r.preset=1;break;
    case 'found': r.pos=P3([6,10,30],[5,9,28],sp);r.look=V(.5,0,5);r.fov=44;r.pb='dusk';r.preset=.6;break;
    case 'problem': r.pos=P3([3.0,1.7,24.4],[2.7,1.7,24.0],sp);r.look=V(.4,1.6,20);r.fov=40;r.pb='dusk';r.preset=.6;break;
    case 'reveal': r.pos=P3([60,14,40],[48,10,32],sp);r.look=V(0,6,0);r.fov=44;break;
    case 'tycoon': r.pos=P3([PR.x+3.4,1.7,PR.z+5.8],[PR.x+3.0,1.7,PR.z+5.3],sp);r.look=V(PR.x+.2,1.6,PR.z+.6);r.fov=40;r.dof=.4;r.focus=V(PR.x-.6,1.4,PR.z+.6);break;
    case 'mining': deep();r.pos=P3([24,BED_Y+1.6,22],[23,BED_Y+1.5,21],sp);r.look=V(18,BED_Y+.2,14);r.fov=42;break;
    case 'mining2': deep();r.pos=P3([17,BED_Y+.9,17],[17.3,BED_Y+.8,16.6],sp);r.look=V(20,BED_Y+.1,13);r.fov=36;r.dof=.5;r.focus=V(20,BED_Y+.2,13);break;
    case 'title': r.pos=P3([40,6,26],[34,5,22],sp);r.look=V(0,9,0);r.fov=46;break;
    case 'pool': r.pos=P3([8,-9,6],[7,-8,5],sp);r.look=V(0,-3,0);r.fov=46;r.preset=1;r.pb='deep';break;
    case 'clem': r.pos=P3([5,-6,5],[4.4,-5.6,4.4],sp);r.look=V(0,-3.2,0);r.fov=46;r.preset=1;r.pb='deep';r.roll=4;break;
    case 'y74': r.pos=P3([-50,12,30],[-42,10,26],sp);r.look=V(0,6,0);r.fov=46;r.pb='dusk';r.preset=.8;break;
    case 'arrive': r.pos=P3([62,7,34],[56,6.5,30],sp);r.look=V(0,6,0);r.fov=44;break;
    case 'watch': r.pos=P3([21,3.6,-15],[21.6,3.6,-15.8],sp);r.look=V(30,3.4,-25.2);r.fov=38;r.dof=.4;r.focus=V(30,4.6,-25.4);break;
    case 'watch2': r.pos=V(31,5.2,-25.6);r.look=V(0,6,0);r.fov=22;r.creep=.005;break;
    case 'pipe': deep();r.pos=P3([10,-20,10],[9,-26,9],sp);r.look=V(0,c.y-2,0);r.fov=48;break;
    case 'grab': deep();r.pos=P3([-9,BED_Y+3,7],[-8,BED_Y+2.6,6],sp);r.look=V(0,BED_Y+2.5,0);r.fov=46;r.creep=.004;break;
    case 'lift': deep();r.pos=P3([12,BED_Y+2,12],[12,c.y-3,12],sp);r.look=V(0,c.y-3,0);r.fov=48;break;
    case 'strain': deep();r.pos=V(11,c.y-2.5,13);r.look=V(-2,c.y-3,0);r.fov=40;r.roll=-6;r.creep=.005;break;
    case 'snap': deep();r.pos=V(-13,c.y-3,11);r.look=V(-3,c.y-4,0);r.fov=44;r.roll=5;break;
    case 'fall': {deep();const a=aftAt(t);r.pos=V(a.x+9,Math.max(BED_Y+3,a.y+5),a.z+12);r.look=a;r.fov=48;}break;
    case 'machine1': r.pos=P3([1.35,1.8,26.4],[1.3,1.8,25.8],sp);r.look=V(1.3,1.7,19.6);r.fov=42;r.pb='dusk';r.preset=.6;break;
    case 'machine2': r.pos=P3([2.65,2.35,21.1],[2.55,2.3,20.8],sp);r.look=V(1.95,2.15,19.1);r.fov=38;r.creep=.002;r.pb='dusk';r.preset=.6;break;
    case 'cost': r.pos=P3([-20,10,26],[-16,8,22],sp);r.look=V(0,7,0);r.fov=46;r.pb='dusk';r.preset=.8;break;
    case 'press1': r.pos=P3([PR.x+4.8,1.9,PR.z+7],[PR.x+4.4,1.9,PR.z+6.4],sp);r.look=V(PR.x,1.6,PR.z-1);r.fov=42;break;
    case 'press2': r.pos=P3([PR.x+.6,1.7,PR.z+2.6],[PR.x+.5,1.7,PR.z+2.2],sp);r.look=V(PR.x,1.7,PR.z-1.2);r.fov=36;r.dof=.5;r.focus=V(PR.x,1.6,PR.z-1.3);break;
    case 'quote1': r.pos=P3([PR.x+.6,2.2,PR.z+5.8],[PR.x+.55,2.2,PR.z+5.4],sp);r.look=V(PR.x+.1,2.3,PR.z-.6);r.fov=44;break;
    case 'quote2': r.pos=P3([PR.x+.4,2.6,PR.z+4.0],[PR.x+.35,2.6,PR.z+3.7],sp);r.look=V(PR.x+.2,2.8,PR.z-.6);r.fov=38;r.creep=.005;break;
    case 'final1': r.pos=P3([3.0,1.7,24.4],[2.7,1.7,24.0],sp);r.look=V(.4,1.6,20);r.fov=40;r.pb='dusk';r.preset=.8;r.dof=.5;r.focus=V(.6,1.5,20);break;
    case 'final2': r.pos=P3([1.8,2.2,23.4],[1.7,2.2,23.1],sp);r.look=V(.6,2.2,20);r.fov=36;r.pb='dusk';r.preset=.8;r.creep=.004;break;
    default: r.pos=P3([3.0,2.2,24.4],[5.5,3.4,28],sp);r.look=V(.6,2.2,20);r.fov=44;r.pb='dusk';r.preset=.9;r.creep=0;
  }
  if(s.id==='y68b'){r.pos=P3([-14,4,20],[-12,3.6,17],sp);r.look=V(0,1,0);r.fov=44}
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}

// Narasi → Layar (STANDAR 001)
const BX=(a,b)=>()=>[a,b];
const SUBJ={
  h1:{say:'kapal',at:subjBox(clawG)}, h2:{say:'nyolong',at:subjBox(sub)}, y68:{say:'1968',at:BX([-6,0,-6],[6,5,6])}, y68b:{say:'kapal',n:3,at:BX([-6,0,-6],[6,5,6])}, sink:{say:'tenggelam',at:subjBox(sub)},
  pac:{say:'pasifik',at:BX([-20,-1,-20],[20,2,20])}, depth:{say:'kilometer',at:subjBox(sub)}, search:{say:'gagal',at:subjBox(search2)}, found:{say:'berhasil',at:subjBox(ship)}, reveal:{say:'jawabannya',at:subjBox(ship)},
  tycoon:{say:'miliarder',at:subjBox(tycoon)}, mining:{say:'penambang',at:BX([15,BED_Y-.5,11],[21,BED_Y+1,17])}, mining2:{say:'nodul',at:BX([18,BED_Y-.5,11],[22,BED_Y+.8,15])}, title:{say:'glomar',at:subjBox(ship)},
  pool:{say:'perutnya',at:subjBox(clawG)}, clem:{say:'klementain',at:subjBox(clawG)}, y74:{say:'1974',at:subjBox(ship)}, arrive:{say:'tiba',at:subjBox(ship)}, watch:{say:'soviet',n:4,at:subjBox(watcher)}, watch2:{say:'dekat',at:subjBox(ship)},
  pipe:{say:'pipa',at:subjBox(clawG)}, grab:{say:'mencengkeram',at:subjBox(clawG)}, lift:{say:'terangkat',at:subjBox(clawG)}, strain:{say:'tengah',at:subjBox(clawG)}, snap:{say:'patah',at:subjBox(clawG)}, fall:{say:'jatuh',at:subjBox(sub)},
  cost:{say:'juta',at:subjBox(Y.usd)}, press1:{say:'wartawan',at:subjBox(spoke)}, press2:{say:'kalimat',at:subjBox(spoke)}, quote1:{say:'kami',at:subjBox(spoke)}, quote2:{say:'membantah',at:BX([PR.x-.3,2.2,PR.z-1],[PR.x+.7,3.2,PR.z-.2])},
};
// QA_OK — ditinjau 6 Des 2026 (contact sheet + frame CAM): temuan qa-clip ini sengaja/positif palsu.
//   PROP/CHAR = kotak-batas grup yang bertumpuk (deret kendaraan, bangunan latar, benda di dalam tenda/ruang, benda parkir di y −200)
//   CAM = kamera di dalam kotak-batas grup besar (interior sengaja: tenda, kabin, terowongan; atau grup latar), frame dicek bersih
//   EDGE = figuran di tepi frame pada shot rapat, bukan subjek
const QA_OK={'*':["CAM  in trawler@30,-0,-26", "CHAR char:scout menembus trawler@30,-0,-26", "PROP Group@-5,-46,0 × claw@0,-42,0", "PROP claw@0,-2,0 × Group@0,1,0", "PROP claw@0,-29,0 × Group@0,-26,0", "PROP claw@0,-42,0 × Group@0,-40,0", "PROP claw@0,-47,0 × Group@0,-44,0", "PROP claw@0,-51,0 × Group@0,-48,0", "PROP claw@0,-53,0 × Group@0,-50,0", "PROP claw@0,-56,0 × Group@0,-53,0", "PROP drillShip@0,-0,0 × Group@0,1,0", "PROP drillShip@0,-0,0 × claw@0,-2,0", "PROP drillShip@0,-1,0 × Group@0,1,0", "PROP drillShip@0,-1,0 × claw@0,-2,0", "PROP submarine@0,-51,0 × claw@0,-47,0", "PROP submarine@0,-57,0 × claw@0,-53,0", "PROP submarine@0,-59,0 × claw@0,-56,0", "PROP submarine@4,-46,0 × Group@-5,-46,0", "PROP submarine@4,-46,0 × claw@0,-42,0"]};
// LIGHT_FIX — cahaya terbaca per shot (tools/qa-light.mjs --fix): key = lampu lembut dari kamera, exp = pengali eksposur
const LIGHT_FIX={depth:{key:0.8,exp:1},mining:{key:3.6,exp:1.3},mining2:{key:6,exp:1.6},strain:{key:0.8,exp:1},quote2:{key:2.8,exp:1.2},snap:{key:1.4,exp:1}};
// LIGHT_OK — dicek mata 6 Des 2026: mining2 = dasar laut biru, bongkah mangan kecil tapi terbaca
const LIGHT_OK=['mining2'];
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.whoosh(w);S.creak(w+.3,1)}],[A('buat')+.3,(S,w)=>{S.clang(w,180,1);S.thud(w,.8)}],[A('dari',1),(S,w)=>S.pop(w)],[t_hookEnd-.05,(S,w)=>S.whoosh(w)],
  [A('1968'),(S,w)=>S.timpani(w)],[A('tenggelam'),(S,w)=>{S.splash(w);S.creak(w+.2,1.2)}],[A('lima'),(S,w)=>S.timpani(w)],[A('soviet',3),(S,w)=>S.beep(w,700)],
  [A('amerika')+.2,(S,w)=>{S.beep(w,1400);S.beep(w+.5,1400)}],[A('masalahnya'),(S,w)=>S.pop(w)],[A('jawabannya'),(S,w)=>S.whoosh(w)],[A('miliarder'),(S,w)=>S.pop(w)],
  [A('glomar'),(S,w)=>S.timpani(w)],[A('di',3),(S,w)=>S.creak(w,1)],[A('clementine'),(S,w)=>S.timpani(w)],[A('1974'),(S,w)=>S.timpani(w)],[A('mengawasi'),(S,w)=>S.click(w)],
  [A('pipa'),(S,w)=>S.creak(w,1.4)],[K.grip,(S,w)=>{S.clang(w,220,1);S.thud(w,.6)}],[K.lift0,(S,w)=>S.creak(w,1.6)],[A('sialnya'),(S,w)=>S.creak(w,1)],
  [K.snap,(S,w)=>{S.clang(w,900,1);S.clang(w+.05,600,.8);S.thud(w,1)}],[A('dasar',3)+.4,(S,w)=>S.thud(w,1.2)],[A('bayangkan'),(S,w)=>S.pop(w)],[A('biayanya'),(S,w)=>S.timpani(w)],
  [A('saat'),(S,w)=>{S.click(w);S.click(w+.3);S.click(w+.7)}],[A('kami'),(S,w)=>S.thud(w,.6)],[A('membantah'),(S,w)=>S.thud(w,.8)],[A('karena')-.15,(S,w)=>S.whoosh(w)],
  /*explainer-sfx*/...[[A('amerika'),(S,w)=>{S.ping(w+.1);S.ping(w+.9,.6)}],[A('miliarder')+.2,(S,w)=>S.pop(w,.6)],[A('bayangkan')+.1,(S,w)=>{S.beep(w,900,.4);S.crank(w+.1,5,.45)}],[A('mesin')+.3,(S,w)=>S.click(w)],[A('dengan',1)-.6,(S,w)=>S.crank(w,4,.4)],[A('dingin')-.15,(S,w)=>S.thud(w,.45)],[A('kami'),(S,w)=>S.pop(w,.6)],[A('atau'),(S,w)=>S.pop(w,.6)]].filter(e=>e[0]>.3),
];
/* ambience beds per location (camera position → set) */
function ambBeds(t){let p;try{p=rig(t).pos}catch(e){return {sea:.5,wind:.3,gulls:.2}}if(!p)return {sea:.5,wind:.3,gulls:.2};if(p.y>40)return {wind:.5};const R=[[PR,15,{room:.4,crowd:.25}]];for(const [c,r,b] of R){const dx=p.x-c.x,dz=p.z-c.z;if(dx*dx+dz*dz<r*r)return b}return {sea:.5,wind:.3,gulls:.2}}
function ambience(t){const a=ambience0(t)||{};return{...a,beds:{...ambBeds(t),...(a.beds||{})}}}
function ambience0(t){const sid=shotAt(t).id;return{engine:['lift','strain','pipe','arrive','reveal'].includes(sid)?.22:0,strain:['lift','strain'].includes(sid)?1:0}}
//@@UPDATE
  const bid=B(sid);
  const shS=shotAt(t),ltS=t-shS.t0;
  const underwater=camera.position.y<SEA_Y-.5;workL.visible=['pool','clem','pipe'].includes(bid);
  if(ship.userData.cs!==underwater){ship.userData.cs=underwater;ship.traverse(o=>{if(o.isMesh)o.castShadow=!underwater})}
  waves(t,['y68','pac','search'].includes(bid)?2.2:1);ocean.visible=true;
  BED.visible=SNOW.visible=underwater||bid.startsWith('mining');
  SNOW.position.y=-(t*.3)%3;
  // submarine: hook/grab = resting on the bed; y68/sink = on the surface → sinking; lift = carried; fall = aft part drops
  const c=clawAt(t);
  sub.visible=true;subAft.visible=false;
  if(bid==='y68'){sub.position.set(0,-.5+Math.sin(t*1.3)*.2,0);sub.rotation.set(0,.3,Math.sin(t*.9)*.08)}
  else if(bid==='sink'){const k=seg(t,shS.t0,shS.t1);sub.position.set(0,lerp(-4,-24,k),0);sub.rotation.set(0,.3,lerp(0,-.5,k))}
  else if(c.hold){sub.position.set(0,c.y-4.0,0);sub.rotation.set(0,.0,0);if(c.broken){const k=clamp((t-K.snap)/2.2);sub.position.y=c.y-4.0;}}
  else subRest();
  if(['pac','reveal','tycoon','title','arrive','y74','watch','watch2','press1','press2','quote1','quote2','cost','machine1','machine2','final1','final2','final3','problem','found','h3','search','mining','mining2'].includes(bid))sub.visible=false;
  // broken: the aft half (a scaled copy) falls away
  if(c.broken&&['snap','fall'].includes(bid)){const k=clamp((t-K.snap)/2.6);subAft.visible=true;if(!subAft.children.length){const cp=sub.clone();cp.position.set(0,0,0);cp.rotation.set(0,0,0);cp.scale.set(.55,1,1);cp.visible=true;subAft.add(cp)}
    subAft.position.copy(aftAt(t));subAft.rotation.set(k*.5,0,k*1.1);sub.scale.set(.5,1,1);sub.position.x=4}else sub.scale.set(1,1,1);
  // claw + pipe
  clawG.visible=!['pac','reveal','tycoon','title','y74','arrive','watch','watch2','press1','press2','quote1','quote2','cost','machine1','machine2','final1','final2','final3','problem','found','h3','search','y68','sink','depth','mining'].includes(bid);
  clawG.position.set(0,c.y,0);clawG.rotation.set(0,0,0);clawG.userData.setGrip(c.grip);
  if(c.broken)clawG.userData.fingers.forEach(({arm},i)=>{if(i%4<2)arm.rotation.x+=clamp((t-K.snap)*3)*(i<4?1:-1)*.9});
  pipe.visible=clawG.visible;pipe.position.set(0,c.y+2.8,0);
  doors.forEach((d,i)=>d.position.z=(i?1:-1)*(['pool','clem'].includes(bid)?2.6:.85));
  // bubbles / silt
  BUB.forEach((b,i)=>{b.visible=['sink','lift','strain'].includes(bid);if(!b.visible)return;const ph=(t*.4+i/40)%1;const o=bid==='sink'?sub.position:V(0,c.y-3,0);b.position.set(o.x+Math.sin(i*7)*4,o.y+ph*10,o.z+Math.cos(i*5)*2);b.scale.setScalar(.6+ph)});
  SILT.forEach((m,i)=>{const on=(['h2','grab'].includes(bid))||(bid==='fall'&&t>K.fall+.8);m.visible=on;if(!on)return;const t0=bid==='fall'?K.fall+.8:(bid==='h2'?A('buat'):K.grip);const k=clamp((t-t0)/2.5);
    const a=i/30*Math.PI*2;m.position.set((bid==='fall'?-5:0)+Math.cos(a)*(2+k*7),BED_Y+.6+k*2*(i%3)/2,Math.sin(a)*(2+k*7));m.scale.setScalar(.4+k*1.1);m.material.opacity=.22*(1-k)});
  // ships
  ship.position.y=-.6+Math.sin(t*.9)*.12;ship.rotation.z=Math.sin(t*.7)*.01;watcher.position.y=-.4+Math.sin(t*1.2+1)*.15;search2.position.y=-.4+Math.sin(t*1.1)*.15;
  if(bid==='search'){search2.position.x=-40+ltS*1.6;search2.userData.light.rotation.y=Math.sin(t*1.5)*.7}
  ship.visible=!['y68','sink','search','pac','mining','tycoon','press1','press2','quote1','quote2'].includes(bid)||bid==='pac';
  if(bid==='y68'||bid==='pac')ship.visible=false;
  // flashes in the press room
  FLASH.forEach((f,i)=>{const on=['press1','press2'].includes(bid);f.visible=on;if(!on)return;const ph=(t*1.7+i*.37)%1;f.material.opacity=ph<.12?(1-ph/.12):0;f.position.set(PR.x-2.5+i*1.6,1.6+(i%2)*.3,PR.z+3.2);f.lookAt(camera.position)});
  // characters
  [tycoon,spoke,scoutC,rep1,...reps].forEach(c=>c.visible=false);
  const put=(c,x,z,st,y=0)=>{c.visible=true;c.position.set(x,y,z);billboardY(c);shadowAt(x,z);if(st)redraw(c,{...st,blink:st.blink??blinkAt(t+x)})};
  if(bid==='tycoon')put(tycoon,PR.x-.6,PR.z+.6,{expr:'smirk',armL:[1.4,.4],handL:'point',talk:speaking(t)?+(.3+.6*Math.abs(Math.sin(t*13))).toFixed(1):0});
  if(bid==='watch'){scoutC.visible=true;scoutC.position.set(30.4,2.2,-25.0);billboardY(scoutC);redraw(scoutC,{expr:'stern',armL:[2.6,2.6],armR:[2.6,2.6],blink:false})}
  if(['press1','press2','quote1','quote2'].includes(bid)){put(spoke,PR.x,PR.z-1.78,{expr:bid.startsWith('quote')?'deadpan':'stern',talk:speaking(t)?+(.3+.6*Math.abs(Math.sin(t*13))).toFixed(1):0,armL:[.4,.3],armR:[.4,.3]});
    if(bid==='press1'){[[-3.2,2.4],[-1.8,3.4],[1.8,3.4],[3.2,2.4]].forEach(([x,z],i)=>{const c=i?reps[i-1]:rep1;if(c){put(c,PR.x+x,PR.z+z,i?null:{expr:'grin',armR:[2.2,.6],handR:'camera'})}})}}
  // effect cards
  sonarCard.visible=blueCard.visible=machineCard.visible=glomarCard.visible=false;
  {const on=bid==='found';SON.visible=on;if(on){const k=seg(t,shS.t0,shS.t1);SON.scale.setScalar(Math.max(.01,backOut(clamp((t-shS.t0)/.4))));SON.getObjectByName('sweep').rotation.y=-k*Math.PI*4;const pk=clamp((t-shS.t0-.6)/.3);const pg=SON.getObjectByName('ping'),pr=SON.getObjectByName('pr');pg.visible=pr.visible=pk>0;pg.scale.setScalar(Math.max(.01,backOut(pk)*(1+.15*Math.sin(t*12))));const ph=(t*1.2)%1;pr.scale.setScalar(1+ph*3);pr.material.opacity=.8*(1-ph)}
   pop3D(Y.k129,t,shS.t0+.7,[3.2,3.4,3.6],1.8,0,on)}
  {const on=bid==='tycoon';MODEL.visible=on;if(on){const k=clamp((t-shS.t0-.2)/.3);MODEL.scale.setScalar(Math.max(.01,backOut(k)));MODEL.getObjectByName('mship').rotation.y=(t-shS.t0)*.5}pop3D(Y.mine,t,A('pura-pura'),[PR.x+.75,1.75,PR.z+.6],.16,0,on)}
  {const on=bid==='machine1'||bid==='machine2';CM.visible=on;if(on){const t0=A('bayangkan')+.2,tg=A('mesin')+.3,tl=A('dengan',1),td=A('dingin')-.6;
     const dn=smoother(seg(t,t0,tg)),up=smoother(seg(t,tg+.15,tl)),cy=1.5-.42*dn+.32*up,g=smoother(seg(t,tg-.1,tg+.15));
     cmClaw.position.set(-.05+.05*Math.sin(t*2)*(1-dn),cy,0);cmClaw.userData.setGrip(t>td?0:g);cmWire.position.set(cmClaw.position.x,1.6,0);cmWire.scale.y=Math.max(.01,1.6-cy-.06);
     const fall=smoother(seg(t,td,td+.45));const held=t>tg&&t<td;cmSub.position.set(t<tg?-.05:cmClaw.position.x,t<tg?.93:(held?cy-.13:lerp(cy-.13,.93,fall*fall)),0);cmSub.rotation.z=t>=td?-fall*.5:0;
     CM.scale.setScalar(Math.max(.01,backOut(clamp((t-A('bayangkan'))/.3))))}}if(sonarCard.visible){sonarCard.position.set(.2,2.3,19.4);billboardY(sonarCard);popCard(sonarCard,t,shS.t0);redraw(sonarCard,{k:+seg(t,shS.t0,shS.t1).toFixed(2)})}
  if(0){blueCard.position.set(PR.x+1.0,1.9,PR.z-.2);billboardY(blueCard);popCard(blueCard,t,A('pura-pura'))}
  if(0){machineCard.position.set(1.6,1.9,19.2);billboardY(machineCard);popCard(machineCard,t,A('bayangkan'));redraw(machineCard,{k:+seg(t,A('bayangkan'),A('dingin')).toFixed(2)})}
  pop3D(Y.q1,t,A('kami'),[PR.x+.1,3.6,PR.z-1.3],.42,0,bid==='quote1'||bid==='quote2');pop3D(Y.q2,t,A('atau'),[PR.x+.1,3.05,PR.z-1.3],.42,0,bid==='quote1'||bid==='quote2');
  if(0){glomarCard.position.set(PR.x+.2,2.9,PR.z-.6);billboardY(glomarCard);popCard(glomarCard,t,A('kami'));redraw(glomarCard,{k:+clamp((t-A('atau'))/.4).toFixed(2)})}
  // Opa Jenderal on the deck of the ship at dusk (z≈20: on a small pier platform in front)
  const showH=HOST_SHOTS.includes(sid);host.visible=showH;hostShadow.visible=showH;
  if(showH){let hp=[.6,20],st={expr:'smirk'};
    if(bid==='h3')st={expr:'grin',armL:[1.5,.1],handL:'point',armR:[.25,.2],handR:'baton',look:-.5};
    if(bid==='problem')st={expr:'worried',armL:[2.4,2.4],handL:'mitt',armR:[.25,.2],handR:'baton'};
    if(bid==='machine1')st={expr:'grin',armR:[1.4,.5],handR:'open',armL:[.25,.2],handL:'baton'};
    if(bid==='machine2')st={expr:'smirk',armR:[1.8,.1],handR:'point',armL:[.25,.2],handL:'baton'};
    if(bid==='final1')st={expr:'smirk',armL:[1.45,.1],handL:'point',armR:[.25,.2],handR:'baton'};
    if(bid==='final2')st={expr:'deadpan',armR:[.25,.2],handR:'baton'};
    if(bid==='final3')st={expr:'wink',armR:[1.6,1.6],handR:'fist',armL:[.2,.2]};
    const cont=['machine2','final2','final3'].includes(bid);const pop=cont?1:backOut((t-shS.t0)/.3);
    host.scale.setScalar(Math.max(.05,pop));host.position.set(hp[0],1.0,hp[1]);hostShadow.position.set(hp[0]+.12,1.08,hp[1]);hostShadow.scale.set(1.1*pop,.42*pop,1);
    const talk=speaking(t)?+(.25+.75*Math.abs(Math.sin(t*15.7))).toFixed(1):0;
    redraw(host,{...st,talk,blink:blinkAt(t+1.7),bob:Math.round(Math.sin(t*3)*3),wind:+(Math.sin(t*1.7)*.8).toFixed(2)});billboardY(host)}
  pier.visible=showH||bid==='found';
  // 3D text
  pop3D(Y.y68,t,A('1968'),[-6,8,12],2.6,0,bid==='y68');
  dcnt.visible=bid==='depth';if(dcnt.visible){const k=smoother(seg(t,shS.t0+.1,A('kilometer')+.15)),n=Math.round(4900*k/50)*50;camera.updateMatrixWorld();dcnt.position.copy(camera.position).addScaledVector(V(0,.46,.5).unproject(camera).sub(camera.position).normalize(),9);dcnt.quaternion.copy(camera.quaternion);redraw(dcnt,{n:n.toLocaleString('id-ID')});dcnt.scale.setScalar(.62*(1+.12*Math.max(0,1-Math.abs(t-A('lima'))/.25)))}
  pop3D(Y.t1,t,A('glomar'),[6,18,8],4.2,0,bid==='title');pop3D(Y.t2,t,A('explorer'),[6,13,8],4.2,0,bid==='title');
  pop3D(Y.cl,t,A('clementine'),[0,-1.2,0],.9,0,bid==='clem');
  pop3D(Y.y74,t,A('1974'),[0,15,0],2.0,0,bid==='y74');
  pop3D(Y.usd,t,A('delapan'),[0,14,0],1.6,0,bid==='cost');
