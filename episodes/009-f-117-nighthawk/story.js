// 009 — F-117 Nighthawk: a stealth jet built from flat panels because 1970s computers couldn't do curves.
//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
window.OPA_KELUAR=true;   // penutup: setelah narasi selesai Opa berjalan keluar frame (bukan hilang)
window.GERAK_CC=true;   // gerak tokoh CozyClay (assets/gerak, tools/cozyclay): jalan, diam, transisi gestur, aksi — harus DI DALAM //@@SET
const NOTXT=()=>{const g=new THREE.Group();g.userData.noFit=1;return g}; /* [uji] teks dibuang demi layar bersih */
CINE={light:{sun:1.6,hemi:.5,fill:.85,el:[10,24],exp:1.1},bloom:{amt:.45,th:1},grade:{split:.5,warm:.5,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.4,cool:.3},flash:'#ffe2b0',noHookFlash:true};
ENVOPT={indoor:[[-80,0,12]],particles:'dust',birds:0,wind:.9,clouds:false,_cn:10};
TOWN.forEach(o=>o.visible=false);
// ---- airbase (origin): desert, runway, hardened shelter, parked jet ----
{makeGround({kind:'desert',amp:1.4,hill:20,pads:[[0,0,26],[-80,0,14],[80,0,34],[0,-100,46]],flatZ:[[16,9,-90,90]],tufts:900,rocks:110,seed:9});
  const rw=mesh(new THREE.PlaneGeometry(160,14).rotateX(-Math.PI/2),M(rep(TX.road,40,4),'#56575a'),false,true);rw.position.set(0,.03,16);scene.add(rw);
  const ap=mesh(new THREE.PlaneGeometry(18,10).rotateX(-Math.PI/2),M(rep(TX.concrete,6,4),'#8d8a84'),false,true);ap.position.set(0,.025,4);scene.add(ap);
  const dash=[];for(let i=-38;i<=38;i++)dash.push(new THREE.PlaneGeometry(2,.25).rotateX(-Math.PI/2).translate(i*2.2,.04,16));scene.add(mesh(mergeGeos(dash),new THREE.MeshBasicMaterial({color:'#efe9d6'}),false,false));
  const el=[];for(let i=-30;i<=30;i++)[-1,1].forEach(k=>el.push(new THREE.SphereGeometry(.12,6,4).translate(i*2.6,.12,16+k*7.2)));const elm=mesh(mergeGeos(el),new THREE.MeshBasicMaterial({color:'#ffd27a'}),false,false);elm.layers.set(L_FX);scene.add(elm);
  [[-22,-10],[22,-12]].forEach(([x,z])=>{const s=PK.shelter({r:6,l:14});s.position.set(x,0,z);scene.add(s)})}
const shel=PK.shelter();shel.position.set(0,0,-8);scene.add(shel);
const jetP=PK.stealthJet();jetP.position.set(0,.98,3);jetP.rotation.y=-Math.PI/2;scene.add(jetP);
const apL=new THREE.SpotLight('#ffe7bf',160,30,.6,.5,1.2);apL.position.set(6,9,12);apL.target.position.set(0,0,3);scene.add(apL,apL.target);
const moon=new THREE.Mesh(new THREE.CircleGeometry(9,32),new THREE.MeshBasicMaterial({color:'#f4efd8',fog:false}));moon.layers.set(L_FX);scene.add(moon);
const moonGlow=new THREE.Mesh(new THREE.CircleGeometry(16,32),new THREE.MeshBasicMaterial({color:'#c9d6ff',transparent:true,opacity:.18,fog:false,depthWrite:false}));moonGlow.layers.set(L_FX);scene.add(moonGlow);
// flying jet (shared by every air shot)
const jetF=PK.stealthJet();jetF.userData.gear.visible=false;scene.add(jetF);
const jetL=new THREE.PointLight('#c8d6ff',70,28,1.2);jetL.position.set(2,6,4);jetF.add(jetL);
// ---- 1970s computer lab (x=-80) ----
const LB=V(-80,0,0);{const fl=mesh(new THREE.PlaneGeometry(22,22).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:rep(TX.stone,8,8),color:'#d6d0c0',roughness:.8}),false,true);fl.position.copy(LB).setY(.02);scene.add(fl);
  const wm=new THREE.MeshStandardMaterial({color:'#c4cbb8',roughness:.9});const w1=mesh(new THREE.BoxGeometry(22,6,.3),wm);w1.position.set(LB.x,3,LB.z-3);scene.add(w1);const w2=mesh(new THREE.BoxGeometry(.3,6,22),wm);w2.position.set(LB.x-7,3,LB.z+6);scene.add(w2);dressWall(w1,{style:'lab',win:3});dressWall(w2,{style:'lab',win:2});
  const ceil=[];for(let i=0;i<4;i++)ceil.push(new THREE.BoxGeometry(3,.06,.5).translate(LB.x-4+i*3,5.6,LB.z+1));const cl=mesh(mergeGeos(ceil),new THREE.MeshBasicMaterial({color:'#f6f6ea'}),false,false);cl.layers.set(L_FX);scene.add(cl)}
const mf=PK.mainframe(5);mf.position.set(LB.x,0,LB.z-2.4);scene.add(mf);
const lbLight=new THREE.PointLight('#fff2d8',60,22,1.3);lbLight.position.set(LB.x,4.6,LB.z+3);scene.add(lbLight);
const blackboard=cardMesh(900,560,2.4,(g)=>{g.fillStyle='#23372c';g.fillRect(0,0,900,560);g.lineWidth=20;g.strokeStyle='#6b4a2e';g.strokeRect(0,0,900,560);g.fillStyle='rgba(245,245,235,.92)';g.font='italic 700 64px Georgia, serif';
  g.fillText('σ = 4π A² / λ²',70,140);g.font='italic 600 48px Georgia, serif';g.fillText('E = ∮ J · e^(ikr) dS',70,250);g.fillText('Δφ = 2k·d·cos θ',70,350);g.strokeStyle='rgba(245,245,235,.85)';g.lineWidth=5;
  g.beginPath();g.moveTo(560,470);g.lineTo(700,420);g.lineTo(840,470);g.stroke();g.beginPath();g.moveTo(620,330);g.lineTo(700,430);g.lineTo(820,320);g.stroke();g.font='700 40px Poppins, Arial';g.fillText('✓',720,300)});
redraw(blackboard,{});blackboard.position.set(LB.x-6.8,.9,LB.z+2.4);blackboard.rotation.y=Math.PI/2;scene.add(blackboard);
// ---- display hall + radar demo (x=80) ----
const DH=V(80,0,0);{const fl=mesh(new THREE.PlaneGeometry(60,60).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#2b2e35',roughness:.55}),false,true);fl.position.copy(DH).setY(.02);scene.add(fl);
  const grid=[];for(let i=-10;i<=10;i++){grid.push(new THREE.PlaneGeometry(40,.04).rotateX(-Math.PI/2).translate(DH.x,.03,DH.z+i*2));grid.push(new THREE.PlaneGeometry(.04,40).rotateX(-Math.PI/2).translate(DH.x+i*2,.03,DH.z))}
  const gm=mesh(mergeGeos(grid),new THREE.MeshBasicMaterial({color:'#3f6a8a',transparent:true,opacity:.5}),false,false);gm.layers.set(L_FX);scene.add(gm);
  const ped=mesh(new THREE.CylinderGeometry(3,3.3,.5,8),new THREE.MeshStandardMaterial({color:'#4a4e58',roughness:.4,flatShading:true}));ped.position.set(DH.x,.25,DH.z);scene.add(ped)}
const jetD=PK.stealthJet();jetD.userData.gear.visible=false;jetD.position.set(DH.x,1.6,DH.z);scene.add(jetD);
const dhL=[[-6,10,6],[6,10,-6],[0,12,8]].map(([x,y,z])=>{const l=new THREE.SpotLight('#dfe8ff',35,30,.45,.5,1.2);l.position.set(DH.x+x,y,DH.z+z);l.target.position.set(DH.x,1.4,DH.z);scene.add(l,l.target);return l});
const van=PK.radarVan();van.position.set(DH.x-16,0,DH.z+10);van.rotation.y=-.55;scene.add(van);
const vanL=new THREE.PointLight('#ffe2b8',40,14,1.3);vanL.position.set(DH.x-12,5,DH.z+14);scene.add(vanL);
const facetGlow=new THREE.Mesh(new THREE.PlaneGeometry(2.2,1.4),new THREE.MeshBasicMaterial({color:'#7fe8ff',transparent:true,opacity:.0,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));facetGlow.layers.set(L_FX);scene.add(facetGlow);
// ---- Serbia, 1999 (z=-100): hills, trees, SAM site ----
const SB=V(0,0,-100);{const hm=new THREE.MeshStandardMaterial({color:'#3f5a3a',roughness:1,flatShading:true});const hs=[];const r=rng(9);for(let i=0;i<14;i++){const h=new THREE.IcosahedronGeometry(1,1);h.scale(14+r()*14,4+r()*7,12+r()*10);h.translate(SB.x+(r()-.5)*150,-1,SB.z-30-r()*60);hs.push(h)}scene.add(mesh(mergeGeos(hs),hm,false,true));
  const fl=mesh(new THREE.PlaneGeometry(90,60).rotateX(-Math.PI/2),M(rep(TX.grass,20,14),'#4b6a3e'),false,true);fl.position.set(SB.x,.03,SB.z);scene.add(fl);
  const tl=[];const r2=rng(31);for(let i=0;i<34;i++){const x=(r2()-.5)*70,z=(r2()-.5)*40;if(Math.abs(x)<12&&Math.abs(z)<10||z>2)continue;tl.push([SB.x+x,0,SB.z+z,r2()*6,.6+r2()*.5])}scatter(PK.jungleTree(7,{leaf:'#2f4a2e',bark:'#4a3a2e'}),tl)}
const sam=PK.samLauncher();sam.position.set(SB.x,0,SB.z);sam.userData.yaw.rotation.y=.5;sam.userData.elev.rotation.z=.75;scene.add(sam);
const van2=PK.radarVan();van2.position.set(SB.x+9,0,SB.z-3);van2.rotation.y=.4;scene.add(van2);
const vanLamp=new THREE.Mesh(new THREE.SphereGeometry(.14,8,6),new THREE.MeshBasicMaterial({color:'#ff3b30'}));vanLamp.layers.set(L_FX);vanLamp.position.set(SB.x+9.6,3.0,SB.z-1.9);scene.add(vanLamp);
const sbLight=new THREE.PointLight('#ffd9a0',30,14,1.4);sbLight.position.set(SB.x+5,3,SB.z+3);scene.add(sbLight);
const mfly=PK.samMissile();mfly.visible=false;scene.add(mfly);
// FX pools
const flash=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),new THREE.MeshBasicMaterial({color:'#ffcf6a',transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));flash.layers.set(L_FX);scene.add(flash);
const PUFF=[...Array(70)].map(()=>{const m=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({color:'#d8d4cc',transparent:true,opacity:.5,depthWrite:false,roughness:1}));m.layers.set(L_FX);m.visible=false;scene.add(m);return m});
let _pN=0;function puff(p,s,op=.45,col='#d8d4cc'){if(_pN>=PUFF.length)return;const m=PUFF[_pN++];m.visible=true;m.position.copy(p);m.scale.setScalar(s);m.material.opacity=op;m.material.color.set(col);m.material.emissive?.set(col==='#ff9a3a'?'#ff7a1a':'#000')}
// ---- characters + cards ----
const eng=char3D('engineer',1.85),cmdr=char3D('officer',1.9),pilotC=char3D('pilot',1.8);[eng,cmdr,pilotC].forEach(c=>scene.add(c));
const chute=PK.parachute();scene.add(chute);
const curveCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const scopeCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const gemCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const hideCard=new THREE.Group(); /* [uji] kartu tak terpakai */
makeMist([{c:V(0,0,-160),r:[260,50],n:22,s:[40,80],y:[1,8],op:.26},{c:V(0,0,-60),r:[380,300],n:20,s:[60,120],y:[70,110],op:.38,drift:3}],{seed:9});
// ---- curved vs flat: a smooth sphere the 70s computer chokes on, and a faceted one it can solve ----
function makePair(){const g=new THREE.Group();const sm=mesh(new THREE.SphereGeometry(.26,40,28),new THREE.MeshStandardMaterial({color:'#c94a4a',roughness:.25,metalness:.1}));sm.position.x=-.36;g.add(sm);
 const ring=mesh(new THREE.TorusGeometry(.36,.018,8,40,4.4),new THREE.MeshBasicMaterial({color:'#ffd21f',toneMapped:false}),false,false);ring.position.copy(sm.position);ring.name='spin';g.add(ring);
 const fc=mesh(new THREE.IcosahedronGeometry(.27,0),new THREE.MeshStandardMaterial({color:'#3a3d44',roughness:.5,metalness:.35,flatShading:true}));fc.position.x=.36;fc.name='fc';g.add(fc);return g}
const pairA=makePair();pairA.position.set(3.85,1.85,7.4);scene.add(pairA);pairA.visible=false;
const pairB=makePair();pairB.position.set(LB.x+.3,1.75,LB.z+.2);scene.add(pairB);pairB.visible=false;
// ---- "hopeless diamond": a faceted gem that wobbles and sinks ----
const gem=mesh(new THREE.OctahedronGeometry(.42,0),new THREE.MeshStandardMaterial({color:'#bfe6ff',roughness:.08,metalness:.25,flatShading:true,transparent:true,opacity:.9}));gem.scale.set(1.35,1,.8);gem.position.set(3.75,2.0,7.6);scene.add(gem);gem.visible=false;
// ---- radar console at the airbase: the jet is a marble-sized blip; a real marble on the bezel ----
const rcC=document.createElement('canvas');rcC.width=rcC.height=256;const rcG=rcC.getContext('2d'),rcT=new THREE.CanvasTexture(rcC);rcT.colorSpace=THREE.SRGBColorSpace;
function drawScope(a,blip){const g=rcG;g.fillStyle='#03140a';g.fillRect(0,0,256,256);g.strokeStyle='rgba(80,220,140,.35)';g.lineWidth=2;[40,80,118].forEach(r=>{g.beginPath();g.arc(128,128,r,0,7);g.stroke()});g.beginPath();g.moveTo(128,8);g.lineTo(128,248);g.moveTo(8,128);g.lineTo(248,128);g.stroke();
  const gr=g.createConicGradient?g.createConicGradient(a-1.2,128,128):null;if(gr){gr.addColorStop(0,'rgba(90,255,150,0)');gr.addColorStop(.19,'rgba(90,255,150,.45)');gr.addColorStop(.2,'rgba(90,255,150,0)');g.fillStyle=gr;g.beginPath();g.arc(128,128,120,0,7);g.fill()}
  g.strokeStyle='#8affb8';g.lineWidth=3;g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.cos(a)*120,128+Math.sin(a)*120);g.stroke();if(blip>0){g.fillStyle=`rgba(255,240,120,${blip})`;g.beginPath();g.arc(176,70,4,0,7);g.fill()}rcT.needsUpdate=true}
const rcon=new THREE.Group();{const bm=new THREE.MeshStandardMaterial({color:'#3a4038',roughness:.6});rcon.add(mesh(new THREE.BoxGeometry(.8,1.0,.6).translate(0,.5,0),bm));rcon.add(mesh(new THREE.BoxGeometry(.7,.55,.1).translate(0,1.25,-.15).rotateX(-.25),bm));
 const scr=new THREE.Mesh(new THREE.CircleGeometry(.22,40),new THREE.MeshBasicMaterial({map:rcT,toneMapped:false}));scr.position.set(0,1.3,-.07);scr.rotation.x=-.25;rcon.add(scr);rcon.userData.scr=scr;
 const gl=new THREE.PointLight('#5dff9a',3,3,1.6);gl.position.set(0,1.3,.3);rcon.add(gl);
 rcon.add(mesh(new THREE.BoxGeometry(.7,.04,.18).translate(0,1.02,.2),bm))}
rcon.position.set(3.5,0,9.6);scene.add(rcon);rcon.visible=false;
const marble=mesh(new THREE.SphereGeometry(.016,20,14),new THREE.MeshStandardMaterial({color:'#5ab0ff',roughness:.05,metalness:.1,transparent:true,opacity:.85}));marble.position.set(.17,1.06,.2);rcon.add(marble);
// ---- hide-and-seek 1:1 at the airbase: someone hides behind oil drums… and sneezes ----
const drums=new THREE.Group();{const cs=['#7a2a24','#4a5a3a','#7a2a24'];[[0,0,0],[.62,0,.1],[.3,0,-.5]].forEach(([x,y,z],i)=>{const d=mesh(new THREE.CylinderGeometry(.29,.29,.9,18).translate(0,.45,0),new THREE.MeshStandardMaterial({color:cs[i],roughness:.5,metalness:.3}));d.position.set(x,y,z);drums.add(d);[.12,.78].forEach(h=>drums.add(mesh(new THREE.TorusGeometry(.295,.012,6,24).rotateX(Math.PI/2).translate(x,h,z),new THREE.MeshStandardMaterial({color:'#2a2a2a'}))))})}
drums.position.set(3.7,0,7.3);scene.add(drums);drums.visible=false;
Object.assign(Y,{lk:NOTXT(),dt:NOTXT(),gemT:NOTXT(),mrb:NOTXT(),hachi:NOTXT(),y70:makeYear('70-AN'),f117:makeYear('F-117'),y99:makeYear('1999'),e60:NOTXT()});
//@@STORY
window.QA_TEMBUS_OK=['pilot×parachute']; /* pilot menggantung di tali parasut: lengan memegang tali (sengaja) */
MUSIC_MODE='spy';PRESET_B='night';
const PROPER=new Set(['lockheed','f-117','nighthawk','serbia']);
const FIX={'ef':'F','lokhid':'Lockheed','naithok':'Nighthawk'};
const t_hookEnd=A('tahun',1);
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "Pesawat siluman ini bentuknya kotak-kotak..." → 'pesawat' = jetF | flash-forward | jet,whoosh | V(0,1.4,26) fov46 | jetF | 0.12s
// h2 | "karena komputernya nggak kuat" → 'komputernya' = mf | cerita | type,beep | O(LB,[2.6,1.5,4.2],[2.2,1.5,3.8],[0,1.4,-2]) fov40 | mf | 2.76s
// h3 | "menghitung lengkungan." → Opa | opa | pop,beep | O(Z,[3.5,1.8,14.2],[3.45,1.8,13.8],[3.3,1.9,8.4] fov40 | Opa | -
// y70 | "Tahun 70-an, Lokhid punya misi:" → '70-an' = Y.y70 | cerita | timpani | O(Z,[-12,5,26],[-9,4.6,23],[0,3.4,-2]) fov48 | Y.y70 | 5.20s
// mission | "pesawat yang hampir tak terlihat radar." → 'hampir' = ()=>[[DH.x-19,0,DH.z+5]… | cerita | beep | O(DH,[-9,2.2,22],[-8,2.4,21],[-16,3,10]) fov44 | ()=>[[DH.x-19,0,DH.z+5]… | 8.04s
// formula | "Rumus pantulan radarnya sudah ada." → 'rumus' = blackboard | cerita | scrape | O(LB,[-2,1.8,5],[-2.4,1.8,4.6],[-6.6,1.8,2.4]) fov42 | blackboard | 9.60s
// weak | "Masalahnya, komputer zaman itu terlalu lemah …" → 'lemah' = mf | cerita | beep,thud | O(LB,[3.6,2.6,6],[3.2,2.4,5.4],[0,1.4,-1.6]) fov46 | mf | 13.88s
// curved | "menghitung permukaan melengkung." → 'permukaan' = pairB | glide | - | O(LB,[.6,1.9,6.0],[.55,1.9,5.6],[.3,1.9,1.4]) fov38 | pairB | 15.04s
// sol | "Solusinya? Pesawat dibuat dari" → Opa | opa | pop | O(Z,[3.9,1.8,14.2],[3.8,1.8,13.8],[3.3,1.9,8.4]) fov40 | Opa | -
// flat | "bidang-bidang datar." → 'datar' = jetD | cerita | clang | - | jetD | 19.12s
// panel | "Setiap panel dimiringkan, supaya" → 'panel' = jetD | glide | - | O(DH,[5.2,4.4,5.4],[4.8,4.2,5.0],[.8,1.9,.5]) fov36 | jetD | 20.04s
// bounce | "gelombang radar memantul ke arah lain," → 'memantul' = jetD | cerita | beep | O(DH,[7,4.4,13],[6.4,4.6,12.4],[-2.4,2.8,2.4]) fov50 | jetD | 22.36s
// notback | "tidak kembali ke penerimanya." → 'kembali' = van | cerita | static | O(DH,[-12.7,1.75,13.6],[-12.75,1.72,13.3],[-13.4 fov40 | van | 24.07s
// name | "Hasilnya Ef seratus tujuh belas Naithok." → 'naithok' = Y.f117 | cerita | timpani,jet | O(Z,[7,1.4,15],[6,1.6,13],[0,2.4,3]) fov46 | Y.f117 | 27.48s
// gem | "Desain awalnya dijuluki berlian tanpa harapan," → 'berlian' = gem | cerita | pop,whoosh | O(Z,[3.9,1.8,14.2],[3.8,1.8,13.9],[3.6,2.1,8.4]) fov40 | gem | 29.72s
// weird | "karena bentuknya terlalu aneh untuk terbang." → 'aneh' = jetF | cerita | wail |  | jetF | 32.52s
// fbw | "Komputer kendali harus menjaganya tetap" → 'kendali' = jetF | cerita | - |  | jetF | 34.12s
// stable | "stabil setiap detik." → 'stabil' = jetF | glide | jet | - | jetF | 35.72s
// scope | "Untungnya, di layar radar dia" → 'layar' = rcon | cerita | ping | O(Z,[4.3,1.9,13],[4.2,1.88,12.6],[3.5,1.25,9.6]) fov44 | rcon | 38.20s
// marble | "cuma sebesar kelereng." → 'kelereng' = rcon | glide | beep,click | ToWorld(V(.08,1.17,.05)) fov38 | rcon | 39.56s
// sial | "Sialnya..." → Opa | opa · glide | whoosh | O(Z,[3.4,1.8,13.2],[3.3,1.8,12.9],[3.0,1.9,8.4]) fov38 | Opa | -
// y99 | "tahun 1999 di Serbia," → '1999' = Y.y99 | cerita | timpani | O(SB,[-6,9,22],[-5,8.4,19],[0,9,-12]) fov50 | Y.y99 | 41.88s
// launch | "satu Ef seratus tujuh belas ditembak jatuh ru…" → 'satu' = mfly | cerita | whoosh,jet,thud,timpani | O(SB,[6,1.2,12],[5.6,1.4,11],[0,7,-2]) fov56 | mfly | 44.44s
// old | "tua era 60-an." → 'tua' = sam | cerita | clang | O(SB,[3.4,2.2,5.6],[3.0,2.4,5.0],[0,2.6,0]) fov40 | sam | 47.08s
// cmd | "Komandannya menyalakan radar hanya" → 'komandannya' = cmdr | glide | click | O(SB,[10.4,1.8,6.4],[10.1,1.8,6.0],[7.9,1.6,.6]) fov40 | cmdr | 48.60s
// blink | "sebentar-sebentar," → 'sebentar-sebentar' = van2 | glide | beep | O(SB,[13,2.4,7.6],[12.6,2.5,7.2],[8.6,2.4,-1.4]) fov40 | van2 | 50.28s
// bay | "tepat saat pintu bom pesawat itu terbuka." → 'pintu' = jetF | cerita | creak,beep | V(-6,-12,18)) fov44 | jetF | 52.00s
// hide | "Bayangkan main petak umpet..." → Opa | opa | pop |  | Opa | -
// sneeze | "ketahuan karena bersin sekali." → Opa | opa · glide | squawk | O(Z,[3.5,1.8,14.0],[3.45,1.8,13.7],[3.35,1.7,8.4 fov40 | Opa | -
// chute | "Pilotnya selamat, dan Ef seratus tujuh belas" → 'pilotnya' = chute | cerita | whoosh | - | chute | 57.76s
// legend | "tetap jadi legenda." → 'legenda' = jetD | cerita | whoosh | O(DH,[9,2.4,10],[8,2.6,9],[0,1.8,0]) fov44 | jetD | 60.92s
// final1 | "Karena kadang, teknologi paling canggih..." → Opa | opa | - | O(Z,[3.6,1.8,14.4],[3.5,1.8,14.0],[3.0,1.9,8.4]) fov42 | Opa | -
// final2 | "kalah oleh kesabaran." → Opa | opa | - | O(Z,[3.3,1.85,12.0],[3.25,1.85,11.8],[2.95,1.95, fov36 | Opa | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[[0,'h1'],[A('karena',1),'h2'],[A('menghitung',1),'h3'],
  [A('tahun',1),'y70'],[A('pesawat',2),'mission'],[A('rumus'),'formula'],[A('masalahnya'),'weak'],[A('menghitung',2),'curved'],[A('solusinya'),'sol'],[A('bidang-bidang'),'flat'],
  [A('setiap',1),'panel'],[A('gelombang'),'bounce'],[A('tidak'),'notback'],[A('hasilnya'),'name'],[A('desain'),'gem'],[A('karena',2),'weird'],[A('komputer',2),'fbw'],[A('stabil'),'stable'],
  [A('untungnya'),'scope'],[A('cuma'),'marble'],[A('sialnya'),'sial'],[A('tahun',2),'y99'],[A('satu'),'launch'],[A('tua'),'old'],[A('komandannya'),'cmd'],[A('sebentar-sebentar'),'blink'],
  [A('tepat'),'bay'],[A('bayangkan'),'hide'],[A('ketahuan'),'sneeze'],[A('pilotnya'),'chute'],[A('tetap',2),'legend'],[A('karena',4),'final1'],[A('kalah'),'final2'],[END+5,'end']];
const FLASH_FWD=['h1']; // hook = klimaks: Nighthawk kotak-kotak melintas
const HOST_SHOTS=['h3','sol','sial','hide','sneeze','final1','final2'];
const GLIDE={curved:0.8,panel:0.8,stable:0.8,marble:0.8,sial:0.8,cmd:0.8,blink:0.8,sneeze:0.8};
CAP_HIDE.push([A('tahun',1),A('70-an',1,true)],[A('ef',1),A('nighthawk',1,true)],[A('tahun',2),A('1999',1,true)]);
const DIPS=[[A('tahun',1),'#0b0d14',.22],[A('tahun',2),'#000000',.25]];
const IRIS=[[A('bayangkan'),.5],[A('karena',4),.5]];
const FLASHES=[[A('jatuh')+.25,.35,.5]];
const IMPACTS=[[.05,.05],[.9,.06],[A('karena',1),.04],[t_hookEnd,.04],[A('ef',1),.06],[A('aneh'),.05],[A('kelereng'),.05],[A('jatuh')+.25,.12],[A('terbuka'),.06],[A('bersin'),.07],[A('kesabaran'),.05]];
// flight path helpers
function poseJet(t,sid){jetF.visible=true;jetF.userData.bay(0);jetF.rotation.set(0,0,0);
  if(sid==='h1'){const k=seg(t,0,A('karena',1));jetF.position.set(lerp(-14,16,k),lerp(4.2,5.6,k),15);jetF.rotation.set(0,0,lerp(.05,-.1,k))}
  else if(sid==='mission'){const k=seg(t,A('pesawat',2),A('rumus'));jetF.position.set(DH.x-30+k*20,9,DH.z-6)}
  else if(['weird','fbw','stable'].includes(sid)){const k=t-A('karena',2);jetF.position.set(-200+k*8,60,-200);jetF.rotation.set(sid==='weird'?Math.sin(t*4.2)*.35:sid==='fbw'?Math.sin(t*9)*.05:0,0,sid==='weird'?Math.sin(t*3.1)*.22:0)}
  else if(['launch','bay','y99'].includes(sid)){const k=t-A('tahun',2);jetF.position.set(SB.x-24+k*4,26,SB.z-14);jetF.rotation.z=-.02;if(sid==='bay')jetF.userData.bay(clamp((t-A('pintu'))/.6));
    if(sid==='launch'&&t>A('jatuh')+.25){const e=t-A('jatuh')-.25;jetF.rotation.set(e*1.5,0,-e*.8);jetF.position.y-=e*e*3}}
  else jetF.visible=false;
  chute.visible=sid==='chute';if(chute.visible){const k=t-A('pilotnya');chute.position.set(SB.x-6+k*.4,22-k*1.6,SB.z-10);chute.rotation.z=Math.sin(t*1.3)*.08}}
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'night',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],a[1],o.z+a[2]],[o.x+b[0],b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],l[1],o.z+l[2])};const Z=V(0,0,0);
  poseJet(t,s.id);const J=jetF.position;
  switch(s.id){
    case 'h1': r.pos=V(0,1.4,26);r.look=J.clone().lerp(V(0,4,16),.15);r.fov=46;r.creep=0;r.roll=-4+lt*3;break;
    case 'h2': O(LB,[2.6,1.5,4.2],[2.2,1.5,3.8],[0,1.4,-2]);r.preset=.25;r.fov=40;break;
    case 'h3': O(Z,[3.5,1.8,14.2],[3.45,1.8,13.8],[3.3,1.9,8.4]);r.fov=40;r.dof=.4;r.focus=V(2.9,1.6,9);break;
    case 'y70': O(Z,[-12,5,26],[-9,4.6,23],[0,3.4,-2]);r.fov=48;r.creep=0;break;
    case 'mission': O(DH,[-9,2.2,22],[-8,2.4,21],[-16,3,10]);r.fov=44;r.look=V(DH.x-15,3.4,DH.z+9);break;
    case 'formula': O(LB,[-2,1.8,5],[-2.4,1.8,4.6],[-6.6,1.8,2.4]);r.preset=.25;r.fov=42;break;
    case 'weak': O(LB,[3.6,2.6,6],[3.2,2.4,5.4],[0,1.4,-1.6]);r.preset=.25;r.fov=46;break;
    case 'curved': O(LB,[.6,1.9,6.0],[.55,1.9,5.6],[.3,1.9,1.4]);r.preset=.25;r.fov=38;r.creep=.004;break;
    case 'sol': O(Z,[3.9,1.8,14.2],[3.8,1.8,13.8],[3.3,1.9,8.4]);r.fov=40;r.dof=.4;r.focus=V(2.9,1.6,9);break;
    case 'flat': {const a=.6+lt*.35;r.pos=V(DH.x+Math.cos(a)*11,4.2,DH.z+Math.sin(a)*11);r.look=V(DH.x,1.6,DH.z);r.fov=44;r.creep=0;break}
    case 'panel': O(DH,[5.2,4.4,5.4],[4.8,4.2,5.0],[.8,1.9,.5]);r.fov=36;r.creep=.004;break;
    case 'bounce': O(DH,[7,4.4,13],[6.4,4.6,12.4],[-2.4,2.8,2.4]);r.fov=50;r.creep=0;break;
    case 'notback': O(DH,[-12.7,1.75,13.6],[-12.75,1.72,13.3],[-13.4,1.3,11]);r.fov=40;break;
    case 'name': O(Z,[7,1.4,15],[6,1.6,13],[0,2.4,3]);r.fov=46;r.creep=0;break;
    case 'gem': O(Z,[3.9,1.8,14.2],[3.8,1.8,13.9],[3.6,2.1,8.4]);r.fov=40;r.creep=.003;break;
    case 'weird': case 'fbw': case 'stable': {const off=s.id==='weird'?V(-12,3,10):s.id==='fbw'?V(6,2.2,6):V(-4,-6,14);r.pos=J.clone().add(off);r.look=J.clone();r.fov=s.id==='fbw'?40:46;r.creep=0;r.roll=s.id==='weird'?Math.sin(t*5)*6:0;break}
    case 'scope': O(Z,[4.3,1.9,13],[4.2,1.88,12.6],[3.5,1.25,9.6]);r.fov=44;r.creep=.002;break;
    case 'marble': {const L=rcon.localToWorld(V(.08,1.17,.05));r.pos=L.clone().add(V(.1,.16,.85));r.look=L;r.fov=38;r.creep=.004}break;   /* blip and marble side by side */
    case 'sial': O(Z,[3.4,1.8,13.2],[3.3,1.8,12.9],[3.0,1.9,8.4]);r.fov=38;break;
    case 'y99': O(SB,[-6,9,22],[-5,8.4,19],[0,9,-12]);r.fov=50;r.creep=0;break;
    case 'launch': O(SB,[6,1.2,12],[5.6,1.4,11],[0,7,-2]);r.look=mfly.visible?mfly.position.clone().lerp(V(SB.x,4,SB.z),.3):V(SB.x,4,SB.z);r.fov=56;r.creep=0;break;
    case 'old': O(SB,[3.4,2.2,5.6],[3.0,2.4,5.0],[0,2.6,0]);r.fov=40;r.creep=.004;break;
    case 'cmd': O(SB,[10.4,1.8,6.4],[10.1,1.8,6.0],[7.9,1.6,.6]);r.fov=40;r.dof=.4;r.focus=V(SB.x+7.6,1.5,SB.z+.6);break;
    case 'blink': O(SB,[13,2.4,7.6],[12.6,2.5,7.2],[8.6,2.4,-1.4]);r.fov=40;break;
    case 'bay': r.pos=J.clone().add(V(-6,-12,18));r.look=J.clone().add(V(0,-.5,0));r.fov=44;r.creep=0;break;
    case 'hide': case 'sneeze': O(Z,[3.5,1.8,14.0],[3.45,1.8,13.7],[3.35,1.7,8.4]);r.fov=40;break;
    case 'chute': {const c=chute.position;r.pos=c.clone().add(V(4,-2.2,8));r.look=c.clone().add(V(0,-1.6,0));r.fov=42;r.creep=0;break}
    case 'legend': O(DH,[9,2.4,10],[8,2.6,9],[0,1.8,0]);r.fov=44;r.creep=0;break;
    case 'final1': O(Z,[3.6,1.8,14.4],[3.5,1.8,14.0],[3.0,1.9,8.4]);r.fov=42;r.dof=.4;r.focus=V(2.9,1.6,9);break;
    case 'final2': O(Z,[3.3,1.85,12.0],[3.25,1.85,11.8],[2.95,1.95,9.0]);r.fov=36;r.creep=.004;break;
    default: O(Z,[5.4,1.8,13.4],[9,6,22],[1,2,3]);r.fov=46;r.creep=0;
  }
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}

// Narasi → Layar (STANDAR 001)
const SUBJ={
  h1:{say:'pesawat',at:subjBox(jetF)}, h2:{say:'komputernya',at:subjBox(mf)}, y70:{say:'70-an',at:subjBox(Y.y70)}, mission:{say:'hampir',at:()=>[[DH.x-19,0,DH.z+5],[DH.x-11,6,DH.z+13]]}, formula:{say:'rumus',at:subjBox(blackboard)},
  weak:{say:'lemah',at:subjBox(mf)}, curved:{say:'permukaan',at:subjBox(pairB)}, flat:{say:'datar',at:subjBox(jetD)}, panel:{say:'panel',at:subjBox(jetD)}, bounce:{say:'memantul',at:subjBox(jetD)},
  notback:{say:'kembali',at:subjBox(van)}, name:{say:'naithok',at:subjBox(Y.f117)}, gem:{say:'berlian',at:subjBox(gem)}, weird:{say:'aneh',at:subjBox(jetF)}, fbw:{say:'kendali',at:subjBox(jetF)}, stable:{say:'stabil',at:subjBox(jetF)},
  scope:{say:'layar',at:subjBox(rcon)}, marble:{say:'kelereng',at:subjBox(rcon)}, y99:{say:'1999',at:subjBox(Y.y99)}, launch:{say:'satu',at:subjBox(mfly)}, old:{say:'tua',at:subjBox(sam)},
  cmd:{say:'komandannya',at:subjBox(cmdr)}, blink:{say:'sebentar-sebentar',at:subjBox(van2)}, bay:{say:'pintu',at:subjBox(jetF)}, chute:{say:'pilotnya',at:subjBox(chute)}, legend:{say:'legenda',at:subjBox(jetD)},
};
// QA_OK — ditinjau 6 Des 2026 (contact sheet + frame CAM): temuan qa-clip ini sengaja/positif palsu.
//   PROP/CHAR = kotak-batas grup yang bertumpuk (deret kendaraan, bangunan latar, benda di dalam tenda/ruang, benda parkir di y −200)
//   CAM = kamera di dalam kotak-batas grup besar (interior sengaja: tenda, kabin, terowongan; atau grup latar), frame dicek bersih
//   EDGE = figuran di tepi frame pada shot rapat, bukan subjek
const QA_OK={'*':["PROP shelter@0,0,-8 × stealthJet@0,1,1", "PROP shelter@0,0,-8 × stealthJet@0,1,3"]};
// LIGHT_FIX — cahaya terbaca per shot (tools/qa-light.mjs --fix): key = lampu lembut dari kamera, exp = pengali eksposur
const LIGHT_FIX={scope:{key:0.8,exp:1},stable:{key:3.6,exp:1.3}};
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.jet(w,2.6);S.whoosh(w+.8)}],[A('karena',1),(S,w)=>{S.type(w,10);S.beep(w+.4,700);S.beep(w+.8,500)}],[A('menghitung',1),(S,w)=>S.pop(w)],[t_hookEnd-.05,(S,w)=>S.whoosh(w)],[A('70-an'),(S,w)=>S.timpani(w)],
  [A('pesawat',2),(S,w)=>{S.beep(w,900);S.beep(w+.9,900)}],[A('rumus'),(S,w)=>S.scrape(w,.4)],[A('lemah'),(S,w)=>{S.beep(w,300,.6);S.thud(w+.2,.4)}],[A('solusinya'),(S,w)=>S.pop(w)],[A('datar'),(S,w)=>S.clang(w,500,.5)],
  [A('gelombang'),(S,w)=>{S.beep(w,1200);S.beep(w+.5,1200);S.beep(w+1,1200)}],[A('tidak'),(S,w)=>S.static(w,1.2)],[A('ef',1),(S,w)=>{S.timpani(w);S.jet(w,1.4)}],[A('berlian'),(S,w)=>S.pop(w)],
  [A('aneh'),(S,w)=>S.wail(w,.8,.3)],[A('stabil'),(S,w)=>S.jet(w,1.8)],[A('kelereng'),(S,w)=>S.beep(w,1600,.3)],[A('sialnya'),(S,w)=>S.whoosh(w)],[A('1999'),(S,w)=>S.timpani(w)],
  [A('satu')+.1,(S,w)=>{S.whoosh(w);S.jet(w,1.2)}],[A('jatuh')+.25,(S,w)=>{S.thud(w,1);S.timpani(w+.05)}],[A('60-an'),(S,w)=>S.clang(w,400,.4)],[A('menyalakan'),(S,w)=>S.click(w)],[A('sebentar-sebentar'),(S,w)=>{S.beep(w,1000,.15);S.beep(w+.45,1000,.15)}],
  [A('terbuka'),(S,w)=>{S.creak(w,.5);S.beep(w+.2,1400)}],[A('bayangkan'),(S,w)=>S.pop(w)],[A('bersin'),(S,w)=>S.squawk(w)],[A('selamat'),(S,w)=>S.whoosh(w)],[A('karena',4)-.15,(S,w)=>S.whoosh(w)],
  /*explainer-sfx*/...[[A('menghitung',1),(S,w)=>{S.pop(w);S.beep(w+.3,600,.3)}],[A('dijuluki'),(S,w)=>S.pop(w)],[A('harapan'),(S,w)=>S.whoosh(w)],[A('untungnya'),(S,w)=>S.ping(w,.5)],[A('kelereng'),(S,w)=>S.click(w,.6)],[A('bersin'),(S,w)=>{S.static(w,.25);S.pop(w+.05);S.clang(w+.1,260,.25)}]].filter(e=>e[0]>.3),
];
/* ambience beds per location (camera position → set) */
function ambBeds(t){let p;try{p=rig(t).pos}catch(e){return {wind:.4,night:.35}}if(!p)return {wind:.4,night:.35};if(p.y>40)return {wind:.6};const R=[[LB,12,{room:.3,hum:.4,typing:.2}],[DH,30,{room:.4,hum:.3}],[SB,60,{night:.4,wind:.35}]];for(const [c,r,b] of R){const dx=p.x-c.x,dz=p.z-c.z;if(dx*dx+dz*dz<r*r)return b}return {wind:.4,night:.35}}
function ambience(t){const a=ambience0(t)||{};return{...a,beds:{...ambBeds(t),...(a.beds||{})}}}
function ambience0(t){return{engine:0,strain:0}}
//@@UPDATE
  const shS=shotAt(t),ltS=t-shS.t0;
  _pN=0;PUFF.forEach(m=>m.visible=false);flash.visible=false;mfly.visible=false;
  // moon: always far behind the camera's look direction for air shots
  {const cp=camera.position;moon.position.set(cp.x-60,cp.y+55,cp.z-150);moon.lookAt(cp);moonGlow.position.copy(moon.position).add(V(0,0,-.5));moonGlow.lookAt(cp)}
  // flying jet path per shot
  poseJet(t,sid);
  if(sid==='h1'){const k=seg(t,0,A('karena',1));jetF.position.set(lerp(-26,28,k),lerp(4.5,6.5,k),14);jetF.rotation.set(0,0,lerp(.05,-.1,k))}
  else if(sid==='mission'){const k=seg(t,shS.t0,shS.t1);jetF.position.set(DH.x-30+k*20,9,DH.z-6);jetF.traverse(m=>{});}
  else if(['weird','fbw','stable'].includes(sid)){const k=t-A('karena',2);jetF.position.set(-200+k*8,60,-200);jetF.rotation.set(sid==='weird'?Math.sin(t*4.2)*.35:sid==='fbw'?Math.sin(t*9)*.05:0,0,sid==='weird'?Math.sin(t*3.1)*.22:0)}
  else if(['launch','bay','y99'].includes(sid)){const k=t-A('tahun',2);jetF.position.set(SB.x-24+k*4,26,SB.z-14);jetF.rotation.z=-.02;if(sid==='bay')jetF.userData.bay(clamp((t-A('pintu'))/.6));
    if(sid==='launch'&&t>A('jatuh')+.25){const e=t-A('jatuh')-.25;jetF.rotation.set(e*1.5,0,-e*.8);jetF.position.y-=e*e*3}}
  else jetF.visible=false;
  if(sid==='h1'){for(let i=0;i<0;i++);}
  // lab: blinking lamps, spinning reels, overheated puffs
  mf.userData.lights.forEach((l,i)=>l.visible=Math.sin(t*(3+i%7)+i*1.7)>(sid==='weak'||sid==='h2'?-.2:.2));mf.userData.reels.forEach((r,i)=>r.rotation.z=t*(i%2?3:-4)*(sid==='curved'?.3:1));
  if(sid==='h2'||sid==='weak'){for(let i=0;i<6;i++){const ph=((t*.6+i/6)%1);puff(V(LB.x+1.6+Math.sin(i*3)*.4,2.1+ph*2.4,LB.z-2.2),.25+ph*.6,(1-ph)*.35,'#9a958c')}}
  jetP.position.z=sid==='name'?lerp(-1,3,smoother(seg(t,shS.t0,shS.t1))):3;
  // display jet: slow turntable, facet glow
  jetD.rotation.y=sid==='flat'?0:sid==='legend'?-.9+t*.05:-.7;
  facetGlow.material.opacity=0;if(sid==='panel'||sid==='flat'){facetGlow.material.opacity=.28+.2*Math.sin(t*6);facetGlow.position.set(DH.x+1.2,2.45,DH.z+.55);facetGlow.rotation.set(-1.05,.55,0)}
  van.userData.head.rotation.y=-.55+Math.sin(t*.8)*.25;van2.userData.head.rotation.y=sid==='blink'||sid==='cmd'?.4+t*.6:.8;
  // radar rings
  if(sid==='bounce'||sid==='panel'){const dish=V(DH.x-16,3.95,DH.z+10),tgt=V(DH.x,1.8,DH.z);const dir=tgt.clone().sub(dish).normalize();ringFx(t,dish,dir,4,.7,'#7dffaa',dish.distanceTo(tgt));
    if(sid==='bounce'){ringFx(t+.4,tgt.clone().add(V(0,.6,0)),V(.4,1,-.5).normalize(),3,.7,'#ff9a6a',9)}}
  if(sid==='mission'){const dish=V(DH.x-16,3.95,DH.z+10);ringFx(t,dish,V(.2,.4,-1).normalize(),3,.6,'#7dffaa',12)}
  if(sid==='bay'){const o=V(SB.x+9,4,SB.z-3);ringFx(t,o,jetF.position.clone().sub(o).normalize(),4,.9,'#ff5a4a',jetF.position.distanceTo(o))}
  vanLamp.visible=sid==='blink'?Math.sin(t*9)>0:sid==='cmd'||sid==='bay'||sid==='old';
  // missile + explosion
  if(sid==='launch'){const t0=A('satu')+.15,th=A('jatuh')+.25,k=clamp((t-t0)/(th-t0));if(t<th){const a=V(SB.x+.4,3.6,SB.z+.3),b=jetF.position.clone();mfly.visible=t>=t0;const p0=a.clone().lerp(b,k*k);mfly.position.copy(p0);mfly.lookAt(b);mfly.rotateY(-Math.PI/2);
      for(let i=0;i<14;i++){const q=Math.max(0,k-i*.035);puff(a.clone().lerp(b,q*q).add(V(0,0,0)),.35+i*.07,.5-i*.03)}puff(p0.clone(),.45,.9,'#ff9a3a')}
    else{const e=t-th;flash.visible=e<.5;flash.position.copy(jetF.position);flash.scale.setScalar(2+e*10);flash.material.opacity=Math.max(0,1-e*2);
      for(let i=0;i<12;i++){const a=i*2.4;puff(jetF.position.clone().add(V(Math.cos(a)*(1+e*3),Math.sin(a*1.3)*e*2,Math.sin(a)*(1+e*3))),1+e*1.5,.7-e*.25,i%3?'#3a3634':'#ff9a3a')}}
    sam.userData.missiles[0].visible=t<A('satu')+.15}else sam.userData.missiles[0].visible=sid!=='old';
  // parachute
  // characters
  [eng,cmdr,pilotC].forEach(c=>c.visible=false);
  const put=(c,x,y,z,st)=>{c.visible=true;c.position.set(x,y,z);billboardY(c);if(y<.1)shadowAt(x,z);if(st)redraw(c,{...st,blink:st.blink??blinkAt(t+x)})};
  if(sid==='h2'||sid==='weak')put(eng,LB.x+.8,0,LB.z+1.2,{expr:'worried',armL:[2.4,2.6],armR:[2.4,2.6]});
  if(sid==='formula')put(eng,LB.x-5.2,0,LB.z+3.4,{expr:'smirk',armR:[1.7,.4],handR:'point',armL:[.3,.2],look:-1});
  if(sid==='curved')put(eng,LB.x+1.9,0,LB.z+1.4,{expr:'shock',armL:[2.6,.3],armR:[2.6,.3],handL:'open',handR:'open'});
  if(sid==='cmd'||sid==='blink')put(cmdr,SB.x+7.6,0,SB.z+.6,{expr:sid==='cmd'?'stern':'smirk',armR:[1.5,.6],handR:'point',look:-1});
  if(sid==='chute')put(pilotC,chute.position.x,chute.position.y-3.6,chute.position.z,{expr:'shock',armL:[2.8,.2],armR:[2.8,.2],handL:'fist',handR:'fist'});
  // cards
  {const on=sid==='h3',onB=sid==='curved';pairA.visible=on;pairB.visible=onB;[[pairA,on,A('menghitung',1)],[pairB,onB,shS.t0+.2]].forEach(([g,v,t0])=>{if(!v)return;g.scale.setScalar(Math.max(.01,backOut(clamp((t-t0)/.3))));g.getObjectByName('spin').rotation.z=-t*6;g.getObjectByName('fc').rotation.y=t*.8;g.children[0].rotation.y=t*.3});
   pop3D(Y.lk,t,onB?shS.t0+.4:A('lengkungan'),(onB?pairB:pairA).localToWorld(V(-.36,.45,0)).toArray(),.09,0,on||onB);pop3D(Y.dt,t,onB?shS.t0+.6:A('lengkungan')+.2,(onB?pairB:pairA).localToWorld(V(.36,.45,0)).toArray(),.09,0,on||onB)}
  curveCard.visible=false;if(0)if(curveCard.visible){if(sid==='h3'){curveCard.position.set(3.7,1.9,7.4);popCard(curveCard,t,A('menghitung',1)+.1,.8)}else{curveCard.position.set(LB.x+.3,.8,LB.z+1.4);popCard(curveCard,t,shS.t0)}billboardY(curveCard);redraw(curveCard,{mode:sid==='curved'?'load':'cmp',k:sid==='curved'?+Math.min(.04,ltS*.01).toFixed(3):0})}
  {const on=sid==='scope'||sid==='marble'||sid==='notback';rcon.visible=on;marble.visible=sid!=='notback';if(sid==='notback')rcon.position.set(DH.x-13.4,0,DH.z+11);else rcon.position.set(3.5,0,9.6);if(on){drawScope((t*2.4)%6.283,sid==='notback'?0:(sid==='marble'||t>A('cuma')?1:.6))}pop3D(Y.mrb,t,A('kelereng'),rcon.localToWorld(V(.06,1.62,0)).toArray(),.06,0,sid==='marble')}
  scopeCard.visible=false;if(0)if(scopeCard.visible){if(sid==='notback')scopeCard.position.set(DH.x-13.4,1.0,DH.z+11);else scopeCard.position.set(3.5,1.0,9.0);billboardY(scopeCard);popCard(scopeCard,t,sid==='marble'?A('untungnya'):shS.t0);redraw(scopeCard,{sw:+((t*2.4)%(Math.PI*2)).toFixed(2),blip:sid==='notback'?'none':sid==='marble'&&t>A('kelereng')-.2?'marble':'tiny'})}
  {const on=sid==='gem';gem.visible=on;if(on){const k=smoother(seg(t,A('harapan'),A('harapan')+.8));gem.scale.set(1.35,1,.8).multiplyScalar(Math.max(.01,backOut(clamp((t-A('dijuluki')+.1)/.3))));gem.position.set(3.75,2.0-k*.55+Math.sin(t*3)*.05*(1-k),7.6);gem.rotation.set(Math.sin(t*2.2)*.25+k*.6,t*.9,Math.sin(t*1.7)*.2+k*.5)}
   pop3D(Y.gemT,t,A('berlian'),[3.75,2.8,7.6],.2,0,on)}
  gemCard.visible=false;if(0){gemCard.position.set(3.7,1.9,7.4);billboardY(gemCard);popCard(gemCard,t,A('dijuluki')-.1,.8)}
  {const on=sid==='hide'||sid==='sneeze';drums.visible=on;if(on){const up=smoother(seg(t,A('bersin')-.05,A('bersin')+.2));eng.visible=true;const es={expr:up>.5?'shock':'smirk',blink:up>.5,look:-.5};eng.userData.lastSt=es;   // ngumpet di balik drum (klip CozyClay), bersin → berdiri ketahuan
    if(t<A('bersin')-.05)putKlip(eng,'ngumpet',A('bayangkan')-1.6,4.0,5.25,es,t);else putKlip(eng,'ngumpet-bangkit',A('bersin')-.15,4.0,5.25,es,t);}
   pop3D(Y.hachi,t,A('bersin'),[4.05,2.2,7.0],.17,0,sid==='sneeze')}
  hideCard.visible=false;if(0){hideCard.position.set(3.7,1.9,7.4);billboardY(hideCard);popCard(hideCard,t,A('main'),.8);redraw(hideCard,{sneeze:t>A('bersin')-.1})}
  // Opa
  const showH=HOST_SHOTS.includes(sid);host.visible=showH;hostShadow.visible=showH;
  if(showH){let hp=[2.7,9.0],st={expr:'smirk'};
    if(sid==='h3')st={expr:'grin',armL:[1.5,.1],handL:'point',armR:[.25,.2],handR:'baton',look:-1};
    if(sid==='sol')st={expr:'grin',armR:[2.4,1.6],handR:'open',armL:[.25,.2],handL:'baton'};
    if(sid==='sial')st={expr:'deadpan',armR:[.25,.2],handR:'baton'};
    if(sid==='hide')st={expr:'smirk',armL:[1.5,.1],handL:'point',armR:[.25,.2],handR:'baton',look:-1};
    if(sid==='sneeze')st={expr:'shock',armL:[2.4,.4],handL:'open',armR:[.25,.2],handR:'baton',look:-1};
    if(sid==='final1')st={expr:'smirk',armR:[1.4,.5],handR:'open',armL:[.25,.2],handL:'baton'};
    if(sid==='final2')st={expr:'wink',armR:[1.6,1.6],handR:'fist',armL:[.2,.2]};
    const cont=['sneeze','final2'].includes(sid);const pop=cont?1:backOut((t-shS.t0)/.3);
    host.scale.setScalar(Math.max(.05,pop));host.position.set(hp[0],0,hp[1]);hostShadow.position.set(hp[0]+.12,.08,hp[1]);hostShadow.scale.set(1.1*pop,.42*pop,1);
    const talk=speaking(t)?+(.25+.75*Math.abs(Math.sin(t*15.7))).toFixed(1):0;
    redraw(host,{...st,talk,blink:blinkAt(t+1.7),bob:Math.round(Math.sin(t*3)*3),wind:+(Math.sin(t*1.7)*.8).toFixed(2)});billboardY(host)}
  // 3D text
  pop3D(Y.y70,t,A('70-an'),[0,9.5,-6],2.0,0,sid==='y70');
  pop3D(Y.f117,t,A('ef',1),[0,5.2,1],1.4,0,sid==='name');
  pop3D(Y.y99,t,A('1999'),[0,12,-14+SB.z],2.6,0,sid==='y99');
  pop3D(Y.e60,t,A('era'),[0,5.6,1.2+SB.z],.9,0,sid==='old');
