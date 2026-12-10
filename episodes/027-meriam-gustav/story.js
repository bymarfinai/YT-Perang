// 027 — Schwerer Gustav: the 1,350-tonne railway gun that fired only a few dozen times. No insignia; educational tone.
//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
const NOTXT=()=>{const g=new THREE.Group();g.userData.noFit=1;return g}; /* [uji] teks dibuang demi layar bersih */
// mode sinematik (resep Motion-Format diterjemahkan ke engine kita): satu kunci cahaya rendah + fill dingin, bloom, split-tone, grain, asap lembut
CINE={light:{sun:1.7,hemi:.45,fill:.9,el:[10,20],exp:1.12},bloom:{amt:.5,th:1},grade:{split:.55,warm:.55,grain:.05,ca:.003,con:.35},softFx:true,fog:{k:1.8,cool:.45},flash:'#ffd9a0',noHookFlash:true};
ENVOPT={particles:'dust',birds:4,wind:1,indoor:[[-60,0,14]],clouds:false};   // soft stratus billboards below instead of faceted clouds
TOWN.forEach(o=>o.visible=false);
const GRD=makeGround({kind:'grass',size:560,cx:90,amp:1.4,hill:26,pads:[[0,0,24],[60,-10,62],[-60,0,18],[244,-57,34],[121,-26,36],[183,-41,36],[150,-33,36],[213,-49,36],[33,29,8]],flatZ:[[-10,8,0,200]],tufts:900,rocks:160,seed:27});
// ---- the gun on its double track (x=60, firing toward +x/-z) ----
GRD.mesh.material.color.set('#d9c89c');['tufts'].forEach(k=>{const o=GRD[k];o&&o.traverse&&o.traverse(m=>{if(m.material&&m.material.color)m.material.color.multiply(new THREE.Color('#d9c89c'))})});   // late-summer field: warm, not neon green
const GN=V(60,0,-10);const gun=PK.railGun({scale:1,track:90,color:'#808576'});const MZ=(e,ext=0)=>V(-1+(24+ext)*Math.cos(e),8.3+(24+ext)*Math.sin(e),0).applyAxisAngle(V(0,1,0),.25);const GL=(x,y,z)=>V(x,y,z).applyAxisAngle(V(0,1,0),.25).add(GN);gun.position.copy(GN);gun.rotation.y=.25;scene.add(gun);   // 1:1 — 47 m long
const gunL=new THREE.PointLight('#fff0d0',0,60,1.2);gunL.position.set(GN.x+30,14,GN.z+10);scene.add(gunL);
// spur line extension (being laid in 'build')
const rails2=[];for(let i=0;i<46;i++)rails2.push(new THREE.BoxGeometry(.26,.15,10).translate(-46-i*1.2,.08,0));const sleepers=mesh(mergeGeos(rails2),new THREE.MeshStandardMaterial({color:'#4a3a2a'}));sleepers.position.copy(GN);sleepers.rotation.y=.25;scene.add(sleepers);
// ---- target fortress far away (x=150,z=-120) ----
const FT=V(244,0,-57);/* on the horizon, in line with the barrel */const fort=new THREE.Group();{const cm=new THREE.MeshStandardMaterial({map:rep(TX.concrete,4,2),color:'#9a968a',roughness:.9});[[0,0,22,6,14],[-16,4,10,4,8],[14,-6,12,5,10]].forEach(([x,z,w,h,d])=>fort.add(mesh(new THREE.BoxGeometry(w,h,d).translate(x,h/2,z),cm)));
  [-6,6].forEach(x=>fort.add(mesh(new THREE.CylinderGeometry(2,2.4,3,12).translate(x,7.5,0),cm)))}fort.position.copy(FT);scene.add(fort);
// ---- French line bunker (for "benteng beton Prancis") at x=-20,z=-60 ----
const BK=V(-20,0,-60);const bunker=new THREE.Group();{const cm=new THREE.MeshStandardMaterial({map:rep(TX.concrete,3,1),color:'#a8a49a',roughness:.9});bunker.add(mesh(new THREE.BoxGeometry(14,4,8).translate(0,2,0),cm));bunker.add(mesh(new THREE.CylinderGeometry(2.4,2.6,2.2,14).translate(-3,5.1,0),cm));
  bunker.add(mesh(new THREE.BoxGeometry(3,.6,.2).translate(-3,5,2.45),new THREE.MeshStandardMaterial({color:'#1a1a1a'})))}bunker.position.copy(BK);scene.add(bunker);
// ---- factory hall (x=-60): barrel under construction ----
const FC=V(-60,0,0);const hall=PK.hangar({w:30,l:40,h:14});hall.position.set(FC.x,0,FC.z-10);scene.add(hall);
const barrel=mesh(new THREE.CylinderGeometry(1.15,.95,32,24).rotateZ(Math.PI/2),new THREE.MeshStandardMaterial({color:'#6a6a64',roughness:.45,metalness:.3}));barrel.position.set(FC.x,2.2,FC.z-8);scene.add(barrel);
[-12,0,12].forEach(dx=>{const st=mesh(new THREE.BoxGeometry(1,1.02,3),new THREE.MeshStandardMaterial({color:'#3a3a36'}));st.position.set(FC.x+dx,.51,FC.z-8);scene.add(st)});
const hallL=new THREE.PointLight('#ffe6c0',60,40,1.2);hallL.position.set(FC.x,10,FC.z-4);scene.add(hallL);
// ---- comparison: the shell beside two trucks (x=-20,z=40) ----
const CMP=V(-20,0,40);const shellBig=new THREE.Group();{const sm=new THREE.MeshStandardMaterial({color:'#5f6150',roughness:.6,metalness:.25}),cu=new THREE.MeshStandardMaterial({color:'#9a5a32',roughness:.4,metalness:.5}),wd=new THREE.MeshStandardMaterial({map:rep(TX.wood,1,1),color:'#8a6a44',roughness:.85});
 shellBig.add(mesh(new THREE.BoxGeometry(1.3,.16,1.3).translate(0,.08,0),wd));shellBig.add(mesh(new THREE.CylinderGeometry(.4,.4,2.2,28).translate(0,.16+1.1,0),sm));
 [.42,.62].forEach(y=>shellBig.add(mesh(new THREE.CylinderGeometry(.415,.415,.07,28).translate(0,.16+y,0),cu)));
 const og=[];for(let i=0;i<=12;i++){const a=i/12;og.push(new THREE.Vector2(Math.max(.001,.4*Math.sqrt(1-a*a*.96)),2.36+a*1.0))}shellBig.add(mesh(new THREE.LatheGeometry(og.reverse().map(p=>p).sort((p,q)=>p.y-q.y),28),sm));
 shellBig.add(mesh(new THREE.CylinderGeometry(.06,.1,.12,12).translate(0,3.42,0),cu))}
shellBig.position.set(CMP.x,0,CMP.z);scene.add(shellBig);
const STK=[0,1,2,3,4,5].map(i=>{const k=PK.sedan30s({body:['#7d2f2a','#3f5f7a','#c9b88a','#4f6a4a','#8a5a2e','#5a6470'][i]});k.position.set(CMP.x+2.95,i*1.62,CMP.z+(i%2?.12:-.1));k.rotation.y=(i%2?.06:-.05);k.visible=false;scene.add(k);return k});
const bomber=PK.plane({body:'#7a8076'});bomber.scale.setScalar(2.2);scene.add(bomber);
// ---- people (many workers for scale) ----
const WK=[...Array(14)].map((_,i)=>{const c=char3D(i%4===3?'engineer':'worker',1.8);scene.add(c);return c});const off=char3D('officer',1.84);scene.add(off);
const FX=fxPool(90);
// ---- cards ----
const bypassCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const clockCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const truckCard=new THREE.Group(); /* [uji] kartu tak terpakai */
Object.assign(Y,{y30:NOTXT(),nm:NOTXT(),cm:makeYear('80 CM'),t7:makeYear('7 TON'),t1350:makeYear('± 1.350 TON'),y42:NOTXT(),n47:NOTXT()});

// ================= WORLD (pilot "world-first"): the Gustav firing position as one coherent place =================
// local frame of the gun: x along the track (+ = muzzle), z across (+ = camera side). GL(x,y,z) → world.
const PLACE=(o,lx,lz,ly=0,ry=0)=>{const w=GL(lx,ly,lz);o.position.copy(w);o.rotation.y=.25+ry;scene.add(o);return o};
// cutting wall on the far side (earth embankment) + low berm stubs on the near side
{const em=new THREE.MeshStandardMaterial({map:rep(TX.sand,10,2),color:'#7d6a4c',roughness:.95}),gm=new THREE.MeshStandardMaterial({map:rep(TX.grass,10,2),color:'#6a7f45',roughness:.95});
 const cut=prof([[-8,0],[-3.5,5.2],[4.5,5.2],[9,0]],104,.3);cut.rotateY(Math.PI/2);const cw=PLACE(mesh(cut,em),-6,-19);
 const top=new THREE.BoxGeometry(104,.25,8);PLACE(mesh(top,gm),-6,-19.5,5.25).userData.noclip=1;
 }
// two assembly gantry cranes straddling the twin track behind the gun
const gantries=[-64,-80].map((x,i)=>PLACE(PK.gantryCrane({span:16,h:19,trolley:i?2:-1,drop:i?11:7}),x,0,0,0));
// ammunition siding parallel to the gun: loco + shell & charge wagons
const SZ=26;{const rl=[];for(let i=0;i<110;i++)rl.push(new THREE.BoxGeometry(.24,.15,2.6).translate(-70+i*.75,.08,0));const sl=mesh(mergeGeos(rl),new THREE.MeshStandardMaterial({color:'#4a3a2a'}));PLACE(sl,0,SZ);
 const rr=mesh(mergeGeos([-.72,.72].map(d=>new THREE.BoxGeometry(82,.12,.07).translate(-29,.22,d))),new THREE.MeshStandardMaterial({color:'#7a7670',roughness:.4,metalness:.15}));PLACE(rr,0,SZ)}
const loco=PLACE(PK.steamLoco(),-14,SZ,.1);const wagons=[['shells',-36],['charges',-49],['shells',-62]].map(([k,x])=>PLACE(PK.flatWagon({load:k}),x,SZ,.1));
// camouflage nets over the siding and the rear of the position
const nets=[[-52,SZ+1,26,12,7.5]].map(([x,z,w,l,h])=>PLACE(PK.camoNet({w,l,h}),x,z));
// crew camp, watch tower on the cutting, flak cover, telephone poles
const camp=[[-46,-31],[-40,-37],[-52,-37]].map(([x,z],i)=>PLACE(PK.tent(),x,z,0,i*.4));
const wtw=PLACE(PK.watchtower(),-8,-21,5.2);
const flak=[[34,-33],[-14,40]].map(([x,z])=>{const g=PLACE(PK.aaGun(),x,z);g.userData.yaw.rotation.y=-.6;g.userData.barrel.rotation.z=.75;
  {const sb=[];for(let i=0;i<22;i++){const a=i/22*Math.PI*2;sb.push(new THREE.SphereGeometry(.5,8,6).scale(1,.55,.75).translate(Math.cos(a)*4.4,.3,Math.sin(a)*4.4),new THREE.SphereGeometry(.5,8,6).scale(1,.55,.75).translate(Math.cos(a+.14)*4.4,.75,Math.sin(a+.14)*4.4))}const m=mesh(mergeGeos(sb),new THREE.MeshStandardMaterial({color:'#a89470',roughness:.95}));m.userData.noclip=1;m.position.copy(g.position);scene.add(m)}return g});
{const pl=[];for(let x=-60;x<=40;x+=12){const w=GL(x,0,12.5);pl.push(new THREE.CylinderGeometry(.12,.16,8,6).translate(w.x,4,w.z),new THREE.BoxGeometry(1.6,.12,.12).translate(w.x,7.4,w.z))}const pm=mesh(mergeGeos(pl),new THREE.MeshStandardMaterial({color:'#4a3c2c'}));pm.userData.noclip=1;scene.add(pm)}
// rolling mist in 3 layers: far behind the position (depth), mid along the cutting, a thin low layer on the camera side
makeMist([{c:GL(-10,0,-170),r:[240,60],n:30,s:[40,80],y:[1,8],op:.34,drift:1.4},{c:GL(-10,0,-40),r:[90,10],n:16,s:[12,22],y:[.3,3],op:.2},{c:GL(0,0,-60),r:[420,320],n:30,s:[60,130],y:[70,115],op:.5,drift:3},{c:GL(-10,0,30),r:[90,10],n:12,s:[8,14],y:[.3,2.2],op:.14}],{seed:27});
// ---- EXPLAINER DIORAMA ("Bayangkan..."): a cut-away maquette on a table, seen isometric; Opa stands behind it at full scale ----
/* set dressing (Forma kit) on the gun's ammunition siding: crate stacks, pallets, oil drums */
[[-30,26,'peti-tumpuk',.25],[-26.5,27.5,'palet',.25],[-26.5,27.5,'peti-besar',.25,.144],[-22,25.5,'drum-olive',0],[-21.3,25.9,'drum-olive',.5],[-21.7,25.1,'drum-merah',.9],[-38,29,'peti',.4],[-37,29.6,'peti-kecil',.1]].forEach(([x,z,k,r,y=0],i)=>{const q=GL(x,0,z);barang(k,{pos:[q.x,y,q.z],ry:.25+r,seed:270+i})});
const DZ=GL(-34,0,31.5),TOP=1.22,dio=new THREE.Group();dio.position.copy(DZ);dio.rotation.y=.25;scene.add(dio);dio.updateMatrixWorld(true);
const DLV=v=>dio.localToWorld(v.clone()),DL=(x,y,z)=>dio.localToWorld(V(x,y,z)),AZ0=14;   // maquette frame = gun frame (yaw .25 ≈ 14°)
{const tw=new THREE.MeshStandardMaterial({map:rep(TX.wood,3,2),color:'#8a6a48',roughness:.8});dio.add(mesh(new THREE.BoxGeometry(3.6,.08,2.4).translate(0,.86,0),tw));
 [[-1.65,-1.05],[1.65,-1.05],[-1.65,1.05],[1.65,1.05]].forEach(([x,z])=>dio.add(mesh(new THREE.BoxGeometry(.1,.82,.1).translate(x,.41,z),tw)));
 // strata on the cut faces: grass skin, topsoil, clay, gravel, rock
 const c=document.createElement('canvas');c.width=256;c.height=64;const g=c.getContext('2d'),rr=rng(5);[[0,6,'#5d7a3a'],[6,18,'#6b4a32'],[18,34,'#8a6444'],[34,48,'#a08a6c'],[48,64,'#6e675c']].forEach(([a,b,col])=>{g.fillStyle=col;g.fillRect(0,a,256,b-a)});
 for(let i=0;i<260;i++){g.fillStyle=rr()<.5?'rgba(0,0,0,.18)':'rgba(255,255,255,.12)';g.beginPath();g.ellipse(rr()*256,8+rr()*56,1+rr()*3,1+rr()*2,0,0,7);g.fill()}
 const st=new THREE.CanvasTexture(c);st.colorSpace=THREE.SRGBColorSpace;const sm=new THREE.MeshStandardMaterial({map:st,roughness:.95}),gm=new THREE.MeshStandardMaterial({map:rep(TX.sand,4,3),color:'#a3987a',roughness:.95});   /* dry steppe, matches the episode's ground */
 dio.add(mesh(new THREE.BoxGeometry(3.2,.32,2.0).translate(0,1.06,0),[sm,sm,gm,sm,sm,sm]));
 dio.add(mesh(new THREE.BoxGeometry(3.2,.012,.42).translate(0,TOP+.006,.45),new THREE.MeshStandardMaterial({map:rep(TX.road,8,1),roughness:.95})));
 const pine=new THREE.MeshStandardMaterial({color:'#55603a',roughness:.9,flatShading:true});[[1.3,-.7],[1.45,-.45],[1.2,-.35],[-1.45,.75],[1.42,.8]].forEach(([x,z],i)=>{dio.add(mesh(new THREE.ConeGeometry(.07,.26+i%2*.08,7).translate(x,TOP+.14,z),pine))});
 [[.9,-.6],[1.0,-.75],[.8,-.78]].forEach(([x,z])=>dio.add(mesh(new THREE.BoxGeometry(.06,.05,.06).translate(x,TOP+.025,z),new THREE.MeshStandardMaterial({color:'#b08a58'}))));}
{const cr=new THREE.MeshStandardMaterial({map:rep(TX.wood,1,1),color:'#8a6a44',roughness:.85});[[2.3,-.4,0],[2.3,.35,0],[2.35,0,.55]].forEach(([x,z,y])=>dio.add(mesh(new THREE.BoxGeometry(.6,.5,.5).translate(x,.25+y,z),cr)));
 const sh=new THREE.Group();sh.add(mesh(new THREE.CylinderGeometry(.4,.4,2.4,20).rotateZ(Math.PI/2),new THREE.MeshStandardMaterial({color:'#7a6a3a',roughness:.5,metalness:.1})));sh.add(mesh(new THREE.ConeGeometry(.4,.9,20).rotateZ(-Math.PI/2).translate(1.65,0,0),new THREE.MeshStandardMaterial({color:'#7a6a3a',roughness:.5,metalness:.1})));
 sh.add(mesh(new THREE.BoxGeometry(.18,.3,.9).translate(-.7,-.3,0),cr));sh.add(mesh(new THREE.BoxGeometry(.18,.3,.9).translate(.7,-.3,0),cr));sh.position.set(-.6,.62,-2.6);dio.add(sh);
 const ln=new THREE.Group();ln.add(mesh(new THREE.CylinderGeometry(.06,.07,.18,10),new THREE.MeshStandardMaterial({color:'#2a2522'})));ln.add(mesh(new THREE.SphereGeometry(.055,10,8).translate(0,.02,0),new THREE.MeshBasicMaterial({color:'#ffd27a',toneMapped:false})));ln.position.set(1.62,TOP-.25+.6,.95);dio.add(ln);
 const lnL=new THREE.PointLight('#ffc070',2,4,1.5);lnL.position.set(1.62,TOP+.5,.95);dio.add(lnL)}
const dTruck=PK.truck30s({body:'#b8452e'});dTruck.scale.setScalar(.13);dTruck.position.set(-.4,TOP,.45);dio.add(dTruck);
const kardus=mesh(new THREE.BoxGeometry(.42,.34,.42),new THREE.MeshStandardMaterial({color:'#c9a06a',roughness:.9}));kardus.position.set(-1.7,1.45,0);dTruck.add(kardus);
const truckX=t=>-.2+.85*smoother(seg(t,A('bayangkan'),A('tronton')+.6));   /* pure function of t: rig reads it before UPDATE */
const kuliSrc=char3D('worker',1.8);redraw(kuliSrc,{expr:'deadpan',armR:[2.6,1.3],handR:'fist',look:1});kuliSrc.visible=false;
const KULI=twins(kuliSrc,100);KULI.forEach(m=>m.scale.setScalar(.1));
Object.assign(Y,{k100:NOTXT(),kd:NOTXT(),dlw:NOTXT(),bj:NOTXT(),m30:NOTXT()});
// maquette content 2 — "benteng sudah dilewati": a line of bunkers, a red arrow that grows around its end, tiny tanks riding the arrow, the gun still in scaffolding
const dioF=new THREE.Group();dio.add(dioF);
{const cm=new THREE.MeshStandardMaterial({map:rep(TX.concrete,1,1),color:'#a8a49a',roughness:.9});for(let i=0;i<7;i++){const x=-1.25+i*.3;dioF.add(mesh(new THREE.BoxGeometry(.2,.09,.13).translate(x,TOP+.045,-.12),cm));dioF.add(mesh(new THREE.CylinderGeometry(.04,.045,.05,10).translate(x-.03,TOP+.115,-.12),cm))}
 const wm=new THREE.MeshStandardMaterial({color:'#4a3c2c'});for(let i=0;i<40;i++)dioF.add(mesh(new THREE.BoxGeometry(.008,.03,.008).translate(-1.35+i*.05,TOP+.015,.0),wm));
 const sc=new THREE.MeshStandardMaterial({color:'#6b5338'});const ug=new THREE.Group();ug.add(mesh(new THREE.CylinderGeometry(.035,.03,.75,14).rotateZ(Math.PI/2).translate(0,.1,0),new THREE.MeshStandardMaterial({color:'#7a7c72',roughness:.5,metalness:.1})));
 [[-.3,0],[0,0],[.3,0]].forEach(([x])=>{ug.add(mesh(new THREE.BoxGeometry(.05,.07,.09).translate(x,.035,0),sc));});for(let i=0;i<4;i++){ug.add(mesh(new THREE.BoxGeometry(.008,.32,.008).translate(-.36+i*.24,.16,.07),sc));ug.add(mesh(new THREE.BoxGeometry(.008,.32,.008).translate(-.36+i*.24,.16,-.07),sc))}
 ug.add(mesh(new THREE.BoxGeometry(.78,.008,.16).translate(0,.3,0),sc));ug.position.set(.95,TOP,.62);dioF.add(ug);}
const BYC=new THREE.CatmullRomCurve3([[-1.25,.65],[0,.6],[1.05,.35],[1.45,-.05],[1.2,-.5],[.4,-.72],[-.4,-.7]].map(([x,z])=>V(x,TOP+.03,z)));
const bArrow=mesh(new THREE.TubeGeometry(BYC,120,.028,8,false),new THREE.MeshStandardMaterial({color:'#c0302f',emissive:'#5a0a08',roughness:.5}));dioF.add(bArrow);
const bHead=mesh(new THREE.ConeGeometry(.07,.16,12).rotateZ(-Math.PI/2),bArrow.material);dioF.add(bHead);
const minTank=()=>{const g=new THREE.Group(),m=new THREE.MeshStandardMaterial({color:'#6a6a58',roughness:.7});g.add(mesh(new THREE.BoxGeometry(.13,.04,.08).translate(0,.03,0),m));g.add(mesh(new THREE.CylinderGeometry(.03,.034,.03,10).translate(-.01,.065,0),m));g.add(mesh(new THREE.CylinderGeometry(.006,.006,.08,6).rotateZ(Math.PI/2).translate(.05,.066,0),m));return g};
const bTanks=[0,1,2].map(()=>{const k=minTank();dioF.add(k);return k});
// maquette content 3 — "satu tembakan = setengah jam lebih": mini Gustav with its crew and a table clock whose red sector fills
const dioC=new THREE.Group();dio.add(dioC);
const mGun=PK.railGun({scale:.028,track:60});mGun.position.set(-.35,TOP,-.3);dioC.add(mGun);
const clk=new THREE.Group();{const fm=new THREE.MeshStandardMaterial({color:'#fbf4e4',roughness:.6}),dk=new THREE.MeshStandardMaterial({color:'#2a2522',roughness:.5});
 clk.add(mesh(new THREE.CylinderGeometry(.34,.34,.07,48).rotateX(Math.PI/2),dk));clk.add(mesh(new THREE.CircleGeometry(.3,48).translate(0,0,.037),fm));
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2;clk.add(mesh(new THREE.BoxGeometry(.016,i%3?.04:.07,.01).translate(0,.25,.04).applyMatrix4(new THREE.Matrix4().makeRotationZ(a)),dk))}
 [[-.2,-.36],[.2,-.36]].forEach(([x,y])=>clk.add(mesh(new THREE.CylinderGeometry(.03,.04,.06,10).translate(x,y,0),dk)));clk.add(mesh(new THREE.TorusGeometry(.06,.014,8,16,Math.PI).translate(0,.36,0),dk));}
const clkSec=new THREE.Mesh(new THREE.CircleGeometry(.29,64,Math.PI/2,Math.PI*2),new THREE.MeshBasicMaterial({color:'#e2665a',side:THREE.DoubleSide,toneMapped:false}));clkSec.scale.x=-1;clkSec.position.z=.039;clk.add(clkSec);
const clkHand=mesh(new THREE.BoxGeometry(.018,.24,.01).translate(0,.11,.045),new THREE.MeshStandardMaterial({color:'#1b1519'}));clk.add(clkHand);
clk.position.set(.95,TOP+.4,.35);clk.rotation.y=.62;dioC.add(clk);
const cKuli=twins(kuliSrc,10);cKuli.forEach(m=>m.scale.setScalar(.1));
const ON={game1:'T',game2:'T',prob:'F',clock:'C'};
// ---- "Opa di dalam laras" (kaliber 80 cm): the bore mesh is solid, so the muzzle gets a painted porthole — dark rifled bore, Opa peeking out at true scale ----
const bustC=document.createElement('canvas');bustC.width=bustC.height=512;const bustG=bustC.getContext('2d'),chC=document.createElement('canvas');chC.width=YTChars.W;chC.height=YTChars.H;const chG=chC.getContext('2d');
const bustT=new THREE.CanvasTexture(bustC);bustT.colorSpace=THREE.SRGBColorSpace;
const boreD=new THREE.Mesh(new THREE.CircleGeometry(.4,48),new THREE.MeshBasicMaterial({map:bustT,toneMapped:false,fog:false}));boreD.layers.set(L_FX);boreD.visible=false;scene.add(boreD);
const dimBar=new THREE.Group();{const ym=new THREE.MeshBasicMaterial({color:'#ffd21f',toneMapped:false}),km=new THREE.MeshBasicMaterial({color:'#0b0b0b',toneMapped:false});
 dimBar.add(mesh(new THREE.BoxGeometry(.84,.05,.01).translate(0,0,.012),km));dimBar.add(mesh(new THREE.BoxGeometry(.8,.026,.01).translate(0,0,.02),ym));[-.4,.4].forEach(x=>{dimBar.add(mesh(new THREE.BoxGeometry(.05,.16,.01).translate(x,0,.012),km));dimBar.add(mesh(new THREE.BoxGeometry(.026,.13,.01).translate(x,0,.02),ym))})}
dimBar.position.set(0,-.18,0);boreD.add(dimBar);dimBar.traverse(o=>o.layers.set(L_FX));
let bustKey='';function drawBust(st){const k=JSON.stringify(st);if(k===bustKey)return;bustKey=k;const g=bustG;
  const rg=g.createRadialGradient(256,256,30,256,256,256);rg.addColorStop(0,'#030303');rg.addColorStop(.72,'#17130f');rg.addColorStop(1,'#4a4238');g.fillStyle=rg;g.fillRect(0,0,512,512);
  g.strokeStyle='rgba(140,122,100,.32)';g.lineWidth=4;for(let i=0;i<18;i++){const a=i/18*Math.PI*2;g.beginPath();g.moveTo(256+Math.cos(a)*110,256+Math.sin(a)*110);g.lineTo(256+Math.cos(a+.3)*256,256+Math.sin(a+.3)*256);g.stroke()}   /* rifling grooves */
  chG.clearRect(0,0,chC.width,chC.height);YTChars.drawChar(chG,'host',st);
  g.save();g.beginPath();g.arc(256,256,248,0,7);g.clip();g.drawImage(chC,40,0,480,460,-20,70,552,529);g.restore();
  const vg=g.createRadialGradient(256,256,170,256,256,256);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.75)');g.fillStyle=vg;g.fillRect(0,0,512,512);bustT.needsUpdate=true}
// ---- "47 tembakan" montage: rapid firing that speeds up, counter 1→47, sky cycling day↔dusk ----
const NW=47,wA=()=>A('setelah')+.15,wT=()=>A('aus')-.35-wA(),wFire=i=>wA()+wT()*Math.sqrt(i/NW);
const cnt=cardMesh(640,360,3.4,(g,s)=>{g.clearRect(0,0,640,360);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.font='900 230px Poppins, Arial Black, sans-serif';g.lineWidth=30;g.strokeStyle='#0b0b0b';g.strokeText(s.n,320,140);g.fillStyle='#ffd21f';g.fillText(s.n,320,140);
  g.font='900 70px Poppins, Arial Black, sans-serif';g.lineWidth=16;const L=s.aus?'LARAS AUS':'TEMBAKAN';g.strokeText(L,320,305);g.fillStyle=s.aus?'#ff6a55':'#ffffff';g.fillText(L,320,305)});cnt.visible=false;scene.add(cnt);
// warm work lights for the low golden-hour angles
const camp1=new THREE.PointLight('#ffcf8a',90,30,1.3);camp1.position.copy(GL(-40,4,16));scene.add(camp1);
//@@STORY
MUSIC_MODE='march';PRESET_B='day';
const PROPER=new Set(['jerman','prancis','schwerer','gustav','sevastopol','krimea']);
const FIX={'syverer':'Schwerer','gustaf':'Gustav','gustaf.':'Gustav.'};
const t_hookEnd=A('akhir',1);
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "Meriam terbesar sepanjang sejarah butuh" → 'meriam' = gun | flash-forward | bigGun,creak | K([[-.1,[34,1.3,21],[6,11,0],54,-5],[1.1,[29,1.0 | gun | 0.00s
// h2 | "ribuan orang... dan" → 'ribuan' = WK | cerita | crowd,dig | K([[-.1,[-34,15,42],[-6,3,12],46,0],[1.1,[-26,11 | WK | 2.23s
// h3 | "cuma menembak puluhan kali." → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// y30 | "Akhir tahun 30-an, Jerman" → 'akhir' = hall | cerita | timpani,clang | K([[-.1,[FC.x+12,2.4,FC.z+3],[FC.x-8,3,FC.z-8],5 | hall | 5.75s
// order | "memesan meriam super untuk menghancurkan" → 'meriam' = hall | glide | - | O(FC,[5,7,12],[3,6.6,11],[-8,3,-8]) fov48 | hall | 7.76s
// fort | "benteng beton Prancis." → 'beton' = bunker | cerita | wind | F([[-.1,[.75,.07,.66],[BK.x-1,2.4,BK.z],40,-3,.7 | bunker | 10.04s
// name | "Hasilnya: Schwerer Gustav." → 'gustav' = gun | cerita | timpani,train | GUNPTS('name') | gun | 12.52s
// cal | "Kalibernya delapan puluh sentimeter." | cerita | clang | LV(Math.cos(e),Math.sin(e),0).normalize(),sd=LV… fov38 | - | -
// shell | "Satu pelurunya seberat sekitar tujuh ton," → 'pelurunya' = PB(SUBJP.shell) | cerita | thud | F([[-.1,[-.36,.3,.88],[CMP.x+5.5,1.3,CMP.z],42,2 | PB(SUBJP.shell) | 15.88s
// shell2 | "setara beberapa mobil." → 'mobil' = shellBig | glide | - | WorldPosition(V(0,0,0)) fov40 | shellBig | 18.97s
// weight | "Bobot meriamnya sekitar" → 'bobot' = gun | cerita | rumble | F([[-.1,[.86,.3,.42],[-1,7,0],46,0,.72],[.5,[.66 | gun | 19.68s
// weight2 | "seribu tiga ratus lima puluh ton, sampai" → 'seribu' = gun | glide | - | P3(GL(-38,4,36).toArray(),GL(-34,4,32).toArray(… fov46 | gun | 21.01s
// rails | "harus berdiri di atas dua jalur rel sekaligus." → 'rel' = gun | cerita | train | K([[-.1,[-42,1.0,7],[-12,2.2,0],46,-3],[1.1,[-35 | gun | 25.50s
// prob | "Masalahnya, benteng Prancis sudah dilewati" → Opa | opa | whoosh,zap | DLV(V(.05,TOP+.4,-.4)) fov9 | Opa | -
// prob2 | "sebelum meriamnya selesai." → Opa | opa · glide | - | DLV(V(.05,TOP+.4,-.4)) fov9 | Opa | -
// y42 | "Maka tahun 1942 ia dikirim ke" → 'dikirim' = gun | cerita | timpani,train,steam | K([[-.1,[12,2.6,19],[-50,9,-6],46,-2],[1.1,[6,3. | gun | 33.05s
// y42b | "Sevastopol, di Krimea." → 'sevastopol' = gun | glide | - | P3(GL(32,3,28).toArray(),GL(28,3,25).toArray(),… fov46 | gun | 33.72s
// build | "Untuk memasangnya, ribuan pekerja membangun" → 'pekerja' = WK | cerita | dig,clang | K([[-.1,[-40,9,22],[-66,2,0],48,-2],[1.1,[-48,7. | WK | 36.95s
// build2 | "jalur rel khusus selama berminggu-minggu." → 'rel' = WK | glide | - | P3(GL(-54,3.5,11).toArray(),GL(-56,3.4,9).toArr… fov46 | WK | 38.28s
// crew | "Ratusan orang hanya untuk merakit dan" → 'orang' = WK | cerita | crank,crowd | K([[-.1,[-4,11,20],[-18,7.5,0],50,2],[1.1,[-9,9. | WK | 40.95s
// crew2 | "menembakkannya, dan" → 'menembakkannya' = WK | glide | - | P3(GL(-12,9.5,11).toArray(),GL(-13,9.3,9).toArr… fov46 | WK | 42.72s
// clock | "satu tembakan bisa makan waktu" → Opa | opa | tick | WorldPosition(V(0,0,0)),L=DLV(V(.05,TOP+.4,-.4)… fov9 | Opa | -
// clock2 | "setengah jam lebih." → Opa | opa | - | WorldPosition(V(0,0,0)),L=DLV(V(.05,TOP+.4,-.4)… fov9 | Opa | -
// hit | "Untungnya bagi pemiliknya, tiap peluru" → 'peluru' = gun | cerita | bigGun | K([[0,[-38,20,10],[60,6,0],46,0],[.55,[60,24,16] | gun | 49.06s
// hit2 | "menghantam sasaran besar." → 'sasaran' = fort | cerita | whistle,boom | O(FT,[-44,14,34],[-40,13,31],[0,3,0]) fov44 | fort | 50.04s
// sial | "Sialnya..." → Opa | opa | whoosh | HOSTCAM (Opa) | Opa | -
// worn | "setelah sekitar empat puluh tujuh tembakan," → 'empat' = gun | cerita | - | K([[-.1,[46,12,40],[8,11,0],46,0],[1.1,[38,10.5, | gun | 53.13s
// worn2 | "larasnya sudah aus." | glide | creak,steam | MUZ(.42) fov36 | - | -
// bomber | "Pesawat pengebom bisa melakukan" → 'pesawat' = bomber | cerita | engineProp,jet | P3(GL(12,1.6,16).toArray(),GL(10,1.4,14).toArra… fov50 | bomber | 56.29s
// bomber2 | "pekerjaan serupa jauh lebih murah." → 'murah' = bomber | glide | - | BOMB(t) fov44 | bomber | 59.67s
// game1 | "Bayangkan sewa truk tronton dan" → Opa | opa | pop | DLV(V(.05,TOP-.25,0)) fov9 | Opa | -
// game1b | "seratus kuli..." → Opa | opa | - | DLV(V(.05,TOP-.25,0)) fov9 | Opa | -
// game2 | "cuma untuk memindahkan satu kardus." → Opa | opa | thud | HOSTCAM (Opa) | Opa | -
// scuttle | "Menjelang akhir perang, meriam itu" → 'menjelang' = gun | cerita | boom,crash,rumble | F([[-.1,[.74,.14,.66],[0,6,0],46,-2,.82],[1.1,[. | gun | 65.94s
// scuttle2 | "dihancurkan sendiri agar tidak direbut." → 'direbut' = gun | glide | whoosh | P3(GL(34,4,32).toArray(),GL(31,4,29).toArray(),… fov46 | gun | 69.78s
// final1 | "Karena kadang, makin besar sebuah senjata..." → Opa | opa | - | HOSTCAM (Opa) | Opa | -
// final2 | "makin kecil gunanya." → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[[0,'h1'],[A('ribuan',1),'h2'],[A('cuma',1),'h3'],
  [A('akhir',1),'y30'],[A('memesan'),'order'],[A('benteng',1),'fort'],[A('hasilnya'),'name'],[A('kalibernya'),'cal'],[A('satu',1),'shell'],[A('setara'),'shell2'],
  [A('bobot'),'weight'],[A('seribu'),'weight2'],[A('harus'),'rails'],
  [A('masalahnya'),'prob'],[A('sebelum'),'prob2'],[A('maka'),'y42'],[A('sevastopol'),'y42b'],[A('untuk',2),'build'],[A('jalur',2),'build2'],[A('ratusan'),'crew'],[A('menembakkannya'),'crew2'],
  [A('satu',2),'clock'],[A('setengah'),'clock2'],[A('untungnya'),'hit'],[A('menghantam'),'hit2'],
  [A('sialnya'),'sial'],[A('setelah'),'worn'],[A('larasnya'),'worn2'],[A('pesawat'),'bomber'],[A('pekerjaan'),'bomber2'],[A('bayangkan'),'game1'],[A('seratus'),'game1b'],[A('cuma',2),'game2'],
  [A('menjelang'),'scuttle'],[A('dihancurkan'),'scuttle2'],[A('karena'),'final1'],[A('makin',2),'final2'],[END+5,'end']];
// [927] sub-shot → set asal
const BASE={order:'y30',shell2:'shell',weight2:'weight',prob2:'prob',y42b:'y42',build2:'build',crew2:'crew',clock2:'clock',hit2:'hit',worn2:'worn',bomber2:'bomber',game1b:'game1',scuttle2:'scuttle'},B=id=>BASE[id]||id;
const HOST_SHOTS=['h3','prob','prob2','clock','clock2','sial','game1','game1b','game2','final1','final2'];
const FLASH_FWD=['h1']; // hook = klimaks: Gustav menembak
const GLIDE={order:.7,shell2:.7,weight2:.8,prob2:.6,y42b:.8,build2:.7,crew2:.6,worn2:.6,bomber2:.6,scuttle2:.8};
CAP_HIDE.push([A('delapan'),A('sentimeter',1,true)],[A('sekitar',1),A('ton',1,true)],[A('sekitar',2),A('ton',2,true)],[A('empat'),A('tembakan',2,true)]);
const DIPS=[[A('akhir',1),'#0b0d14',.25],[A('maka'),'#0b0d14',.3]];   // time jumps = dip to dark (no white flashes)
const WHIPS=[[A('hasilnya'),1,.4]];
const IRIS=[[A('masalahnya'),.5],[A('satu',2),.5],[A('untungnya'),.5],[A('bayangkan'),.5],[A('menjelang'),.5]];   // zoom-ring into / out of the explainer maquette
const FLASHES=[[.15,.16,.35],[A('menghantam')+.2,.16,.25],[A('dihancurkan')+.3,.2,.3]];
const IMPACTS=[[.15,.14],[A('puluhan'),.05],[A('gustav'),.06],[A('ton',1),.05],[A('sekaligus'),.04],[A('menghantam'),.07],[A('aus'),.04],[A('dihancurkan'),.1]];
const FIRE_T=[.15,A('menghantam')-1.2];

// Opa inside the world: per-shot spot p=[x,z,y] (local), camera from c0→c1, look l, plus fov/roll; walk:[x0,x1] moves him along the track
const HSPOT={   // az/d/h = scouted camera (tools/scout.mjs): world azimuth (deg) from Opa, distance d0→d1, height; ly = look height above his feet
  h3:{p:[6,6.4,0],az:135,d:[7,6.1],h:.85,ly:2.7,fov:50,roll:3},
  prob:{p:[-66,11.5,0],az:135,d:[6.4,5.7],h:1,ly:1.95,fov:48,roll:-3},
  clock:{p:[-16.2,1.3,6.45],c0:[-11.4,8.1,.7],c1:[-11.9,8.1,.6],l:[-17.5,8.1,1.1],fov:50,roll:2},
  sial:{p:[23,5.6,0],az:0,d:[6.2,5.3],h:.8,ly:2.7,fov:48,roll:-3},
  game1:{p:[-38,21.8,0],az:225,d:[6.3,5.6],h:1.7,ly:1.75,fov:48,roll:0},
  game2:{p:[-38,21.8,0],az:315,d:[5.6,5.1],h:1.65,ly:1.8,fov:46,roll:3},
  final1:{p:[-4,6.6,0],walk:[-4,3],az:135,d:[6,6],h:1.55,ly:1.75,fov:46,roll:0},
  final2:{p:[4.2,6.6,0],az:135,d:[3.5,3.1],h:1.75,ly:1.85,fov:36,roll:0}};
const hostAt=(id,t,s)=>{const h=HSPOT[id];if(!h)return null;let x=h.p[0];if(h.walk){const k=smoother(seg(t,s.t0,s.t1));x=h.walk[0]+(h.walk[1]-h.walk[0])*k}return GL(x,h.p[2],h.p[1])};
// ---- cinematic camera (Motion-Format recipe in our engine): keyframes in the gun's local frame, 3/4 views, object whole ----
PRESETS.cine27={top:'#3a66a6',hor:'#efc29a',az:302,el:14,sun:'#ffc58c',si:3.6,hs:'#a9b8da',hg:'#4a4036',hi:1.1,glow:1,exp:1.0,fn:34,ff:300,gc:'#ffd2a0'};   // low sun from behind-left of the gun → its camera side is lit at a grazing angle, the muzzle face stays dark
const LV=(x,y,z)=>V(x,y,z).applyAxisAngle(V(0,1,0),.25);            // local offset → world offset
const MUZ=e=>GN.clone().add(MZ(e));                                   // muzzle tip (world) at elevation e
const LK=(s,keys,W)=>keys.map(([f,p,l,fov,roll])=>[s.t0+f*(s.t1-s.t0),W?(p.isVector3?p.toArray():p):GL(...p).toArray(),W?(l.isVector3?l.toArray():l):GL(...l).toArray(),fov,roll]);
const ELEV=id=>(id=B(id),['h1','hit','worn','name','weight','y42','crew','bomber'].includes(id)?.42:(id==='scuttle'?.1:.25));
const GUNPTS=(id)=>[[-24,0,-4.5],[-24,11,4.5],[-24,0,4.5],[20,0,-4.5],[20,11,4.5],[20,0,4.5]].map(p=>GL(...p)).concat([MUZ(ELEV(id||shotAt(0).id))]);
const SUBJP={name:GUNPTS,weight:GUNPTS,scuttle:GUNPTS,fort:()=>[[-7.5,0,-4.5],[7.5,6.3,4.5],[-7.5,6.3,4.5],[7.5,0,-4.5]].map(([x,y,z])=>V(BK.x+x,y,BK.z+z)),
  shell:()=>[[-.7,0,-.7],[.7,3.5,.7]].map(([x,y,z])=>V(CMP.x+x,y,CMP.z+z))};
const BOMB=t=>V(GN.x-50+(t-A('pesawat'))*22,34,GN.z+6);
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:44,roll:0,dof:0,focus:null,preset:1,pb:'cine27',creep:0,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};
  // F: like K but the camera distance is solved so the subject fits (dir/look in the gun's local frame unless W)
  const F=(keys,pts,W)=>K(keys.map(([f,dir,look,fov,roll,fill,lift])=>{const L=W?V(...look):GL(...look),d=W?V(...dir):LV(...dir);const p=CAM.fit(pts,L,d,fov,fill);return[f,p.toArray(),L.toArray(),fov,roll]}),1);
  const K=(keys,W)=>{const k=CAM.keys(t,LK(s,keys,W));r.pos=k.pos;r.look=k.look;if(k.fov)r.fov=k.fov;if(k.roll!=null)r.roll=k.roll};   // keys span -0.1..1.1 of the shot → still moving at the cut
  const m25=MUZ(.25),m42=MUZ(.42);
  switch(B(s.id)){
    case 'h1': K([[-.1,[34,1.3,21],[6,11,0],54,-5],[1.1,[29,1.0,17],[9,12.5,0],48,-2]]);break;                       // hook: low, under the barrel as it fires
    case 'h2': K([[-.1,[-34,15,42],[-6,3,12],46,0],[1.1,[-26,11,36],[-4,3,10],46,2]]);break;                         // crane over the crowd of workers, gun behind
    case 'y30': K([[-.1,[FC.x+12,2.4,FC.z+3],[FC.x-8,3,FC.z-8],50,-2],[1.1,[FC.x+8,2.8,FC.z+2],[FC.x-8,3.4,FC.z-8],46,0]],1);r.pb='golden';break;   // low along the barrel in the hall
    case 'fort': F([[-.1,[.75,.07,.66],[BK.x-1,2.4,BK.z],40,-3,.72],[1.1,[.62,.1,.78],[BK.x-1,2.6,BK.z],40,-1,.8]],SUBJP.fort(),1);r.pb='storm';break;
    case 'name': {const G=GUNPTS('name');const a=CAM.fit(G,GL(0,8,0),LV(.72,.42,.56),46,.72);K([[-.1,[30,2,24],[12,7,0],50,-3],[.45,[44,9,36],[6,8,0],48,-1],[1.15,a.toArray(),GL(0,8,0).toArray(),46,0]].map((k,i)=>i<2?[k[0],GL(...k[1]).toArray(),GL(...k[2]).toArray(),k[3],k[4]]:k),1)}break;   // crane reveal: low front → high 3/4, whole gun
    case 'cal': {const e=.25,ax=LV(Math.cos(e),Math.sin(e),0).normalize(),sd=LV(0,0,1),m=MUZ(e),d=lerp(4.6,3.1,sp);r.pos=m.clone().addScaledVector(ax,d).addScaledVector(sd,d*.26).add(V(0,-.2,0));r.look=m.clone().add(V(0,.12,0));r.fov=38;r.roll=lerp(3,1,sp);r.focus=m;r.fstop=2.8}break;   /* into the muzzle: Opa peeks out of the 80 cm bore */
    case 'shell': {const c=V(CMP.x,0,CMP.z),k=smoother(sp);r.pos=c.clone().add(V(lerp(-1.9,-1.1,k),lerp(.9,1.9,k),lerp(6.3,5.6,k)));r.look=c.clone().add(V(-.25,lerp(1.5,2.1,k),0));r.fov=40;r.focus=c.clone().add(V(0,2,0))}break;
    case 'weight': F([[-.1,[.86,.3,.42],[-1,7,0],46,0,.72],[.5,[.66,.34,.67],[-1,7,0],46,0,.72],[1.1,[.42,.36,.83],[-1,7,0],46,0,.72]],GUNPTS('weight'));break;   // slow orbit, whole gun
    case 'rails': K([[-.1,[-42,1.0,7],[-12,2.2,0],46,-3],[1.1,[-35,1.2,6.4],[-10,2.4,0],44,-2]]);r.pos.add(CAM.shake(t,.03,1,3));break;
    case 'y42': K([[-.1,[12,2.6,19],[-50,9,-6],46,-2],[1.1,[6,3.4,17],[-52,9.5,-6],46,0]]);r.pb='dusk';break;   // dusk, against the low sun: gun + gantries as rim-lit silhouettes
    case 'build': K([[-.1,[-40,9,22],[-66,2,0],48,-2],[1.1,[-48,7.5,18],[-70,2,0],48,0]]);break;
    case 'crew': K([[-.1,[-4,11,20],[-18,7.5,0],50,2],[1.1,[-9,9.5,15],[-19,7.6,0],50,0]]);break;
    case 'hit': K([[0,[-38,20,10],[60,6,0],46,0],[.55,[60,24,16],[185,6,0],44,0],[1.1,[150,14,24],[190,6,0],42,0]]);break;   // follow the shell down the axis to the fortress
    case 'worn': K([[-.1,[46,12,40],[8,11,0],46,0],[1.1,[38,10.5,33],[9,11.5,0],44,0]]);r.pb='dusk';r.preset=.55+.45*Math.cos(Math.PI*4*clamp((t-wA())/wT()));break;   /* timelapse: the sky cycles while it fires 47 times */
    case 'bomber': r.pos=P3(GL(12,1.6,16).toArray(),GL(10,1.4,14).toArray(),sp);r.look=BOMB(t).lerp(GL(10,10,0),.35);r.fov=50;r.roll=-2;break;
    case 'prob': {const L=DLV(V(.05,TOP+.4,-.4));r.pos=CAM.iso(L,AZ0+lerp(40,33,sp),lerp(22,18,sp),lerp(4.1,3.7,sp));r.look=L;r.fov=9;r.fstop=1.4;r.focus=DLV(V(0,TOP,0));r.elR=[24,32]}break;   // maquette wide, Opa presenting behind it
    case 'clock': {const k=smoother(seg(t,s.t0+1.1,s.t1+.2)),c=clk.getWorldPosition(V(0,0,0)),L=DLV(V(.05,TOP+.4,-.4)).lerp(c,k);r.pos=CAM.iso(L,AZ0+lerp(36,40,k),lerp(18,12,k),lerp(4.1,1.5,k));r.look=L;r.fov=9;r.fstop=1.4;r.focus=c;r.elR=[24,32]}break;   // push from the whole maquette into the clock
    case 'game1': {const L=DLV(V(.05,TOP-.25,0));r.pos=CAM.iso(L,AZ0+lerp(52,44,sp),30,lerp(5.6,4.9,sp));r.look=L;r.fov=9;r.fstop=1.4;r.focus=L;r.elR=[24,32]}break;   // isometric maquette
    case 'game2': {const T1=A('satu',3);dTruck.position.x=truckX(t);dTruck.updateMatrixWorld(true);const K=kardus.getWorldPosition(V(0,0,0)),L0=DLV(V(0,TOP-.15,0)),L2=DLV(V(.3,TOP+.1,-1.0));
      if(t<T1){const k=smoother(seg(t,s.t0,T1));const L=L0.clone().lerp(K,k);r.pos=CAM.iso(L,AZ0+lerp(44,36,k),30,lerp(4.9,.75,k));r.look=L}else{const k=CAM.ease.inOut(seg(t,T1+.2,s.t1-.3));const L=K.clone().lerp(L2,k);r.pos=CAM.iso(L,AZ0+lerp(36,30,k),lerp(30,16,k),lerp(.75,5.2,k));r.look=L}
      r.fov=9;r.fstop=1.4;r.focus=K;r.elR=[24,32]}break;   // push into the truck bed: one box... then pull back to Opa behind the maquette
    case 'scuttle': F([[-.1,[.74,.14,.66],[0,6,0],46,-2,.82],[1.1,[.6,.34,.73],[0,6,0],46,0,.56]],GUNPTS('scuttle'));r.pb='storm';break;                // crane back from the blast
    default: {const h=HSPOT[B(s.id)];if(h){const hp=hostAt(B(s.id),t,s);if(h.az!=null){const a=h.az*Math.PI/180,d=h.d[0]+(h.d[1]-h.d[0])*sp;r.pos=hp.clone().add(V(Math.cos(a)*d,h.h,Math.sin(a)*d));const rt=V(-Math.sin(a),0,Math.cos(a));r.look=hp.clone().add(V(0,h.ly,0)).addScaledVector(rt,h.side??d*.08)}/* Opa right of centre: the world behind him stays readable, the card goes upper-left */else{r.pos=P3(GL(...h.c0).toArray(),GL(...h.c1).toArray(),sp);r.look=GL(...h.l)}r.fov=h.fov;r.roll=h.roll||0;r.creep=.0015;r.focus=hp.clone().add(V(0,1.6,0));r.fstop=s.id==='final2'?1.6:2.2}else hostCam(r,O,['prob','clock','game1','game2'].includes(s.id));}
  }
  switch(s.id){ // [927] sudut kamera sub-shot
    case 'order': O(FC,[5,7,12],[3,6.6,11],[-8,3,-8]);r.fov=48;break;
    case 'shell2': {const c=V(CMP.x,0,CMP.z),k=smoother(seg(sp,0,.85));r.pos=c.clone().add(V(lerp(-1.1,-2.2,k),lerp(1.9,3.6,k),lerp(5.6,19.5,k)));r.look=c.clone().add(V(lerp(-.1,1.9,k),lerp(2.1,5.3,k),0));r.fov=40;r.noBokeh=1}break;
    case 'hit': r.pos=P3(GL(-32,6,28).toArray(),GL(-28,6,25).toArray(),sp);r.look=GL(8,10,0);r.fov=48;break;
    case 'weight2': r.pos=P3(GL(-38,4,36).toArray(),GL(-34,4,32).toArray(),sp);r.look=GL(0,6,0);r.fov=46;break;
    case 'prob2': {const L=DLV(V(.05,TOP+.4,-.4));r.pos=CAM.iso(L,AZ0+lerp(22,18,sp),lerp(30,26,sp),2.8);r.look=L;r.fov=9;r.fstop=1.4;r.focus=L;r.elR=[24,32]}break;
    case 'y42b': r.pos=P3(GL(32,3,28).toArray(),GL(28,3,25).toArray(),sp);r.look=GL(0,8,0);r.fov=46;break;
    case 'build2': r.pos=P3(GL(-54,3.5,11).toArray(),GL(-56,3.4,9).toArray(),sp);r.look=GL(-66,1,0);r.fov=46;break;
    case 'crew2': r.pos=P3(GL(-12,9.5,11).toArray(),GL(-13,9.3,9).toArray(),sp);r.look=GL(-18,7.6,0);r.fov=46;break;
    case 'hit2': O(FT,[-44,14,34],[-40,13,31],[0,3,0]);r.fov=44;break;
    case 'worn2': {const m=MUZ(.42);r.pos=m.clone().add(V(lerp(-11,-10,sp),-4,lerp(15,13.5,sp)));r.look=m;r.fov=36}break;
    case 'bomber2': {const b=BOMB(t);r.pos=b.clone().add(V(-26,-7,22));r.look=b;r.fov=44}break;
    case 'game1b': {const L=DLV(V(.05,TOP-.25,0));r.pos=CAM.iso(L,AZ0+lerp(30,24,sp),24,3.6);r.look=L;r.fov=9;r.fstop=1.4;r.focus=L;r.elR=[24,32]}break;
    case 'scuttle2': r.pos=P3(GL(34,4,32).toArray(),GL(31,4,29).toArray(),sp);r.look=GL(0,5,0);r.fov=46;r.pb='storm';break;
  }
  r.pos.add(CAM.hand(t,r.pos,r.look,.003,s.i));
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}

// Narasi → Layar (STANDAR 001)
const PB=f=>()=>{const P=f();const mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];P.forEach(v=>{['x','y','z'].forEach((k,i)=>{mn[i]=Math.min(mn[i],v[k]);mx[i]=Math.max(mx[i],v[k])})});return [mn,mx]};
const SUBJ={
  h1:{say:'meriam',at:subjBox(gun)}, h2:{say:'ribuan',at:subjBox(...WK)}, y30:{say:'akhir',at:subjBox(hall)}, order:{say:'meriam',n:2,at:subjBox(hall)},
  fort:{say:'beton',at:subjBox(bunker)}, name:{say:'gustav',at:subjBox(gun)}, cal:{say:'delapan',at:()=>{const m=MUZ(.25);return [[m.x-2,m.y-2,m.z-2],[m.x+2,m.y+2,m.z+2]]}}, shell:{say:'pelurunya',at:PB(SUBJP.shell)}, shell2:{say:'mobil',at:()=>[[CMP.x-1.3,0,CMP.z-1.2],[CMP.x+5.3,9.8,CMP.z+1.2]]},
  weight:{say:'bobot',at:subjBox(gun)}, weight2:{say:'seribu',at:subjBox(gun)}, rails:{say:'rel',at:subjBox(gun)},
  y42:{say:'dikirim',at:subjBox(gun)}, y42b:{say:'sevastopol',at:subjBox(gun)}, build:{say:'pekerja',at:subjBox(...WK)}, build2:{say:'rel',n:2,at:subjBox(...WK)},
  crew:{say:'orang',n:2,at:subjBox(...WK)}, crew2:{say:'menembakkannya',at:subjBox(...WK)}, hit:{say:'peluru',at:subjBox(gun)}, hit2:{say:'sasaran',at:subjBox(fort)},
  worn:{say:'empat',at:subjBox(gun)}, worn2:{say:'aus',at:()=>{const m=MUZ(.42);return [[m.x-2,m.y-2,m.z-2],[m.x+2,m.y+2,m.z+2]]}}, bomber:{say:'pesawat',at:subjBox(bomber)}, bomber2:{say:'murah',at:subjBox(bomber)},
  scuttle:{say:'menjelang',at:subjBox(gun)}, scuttle2:{say:'direbut',at:subjBox(gun)},
};
// QA_OK — ditinjau 6 Des 2026 (contact sheet + frame CAM): temuan qa-clip ini sengaja/positif palsu.
//   PROP/CHAR = kotak-batas grup yang bertumpuk (deret kendaraan, bangunan latar, benda di dalam tenda/ruang, benda parkir di y −200)
//   CAM = kamera di dalam kotak-batas grup besar (interior sengaja: tenda, kabin, terowongan; atau grup latar), frame dicek bersih
//   EDGE = figuran di tepi frame pada shot rapat, bukan subjek
const QA_OK={'*':["PROP Group@45,0,20 × Group@45,0,20", "PROP Mesh@66,0,15 × Group@41,0,23"],
  build:["EDGE char:worker"],
  build2:["EDGE char:worker"],
  crew2:["EDGE char:worker"],
  h2:["EDGE char:worker"]};
// LIGHT_FIX — cahaya terbaca per shot (tools/qa-light.mjs --fix): key = lampu lembut dari kamera, exp = pengali eksposur
const LIGHT_FIX={h2:{key:2.8,exp:1.2},cal:{key:0.8,exp:1},shell:{key:1.4,exp:1},shell2:{key:2.4,exp:1.1},y42:{key:1.4,exp:1},y42b:{key:3.6,exp:1.3},build:{key:3.6,exp:1.3},build2:{key:2.8,exp:1.2},crew:{key:1.4,exp:1},crew2:{key:1.4,exp:1}};
//@@SFX
const SFX_EVENTS=[
  [.15,(S,w)=>{S.bigGun(w,1.2);S.creak(w+.6,1)}],[A('ribuan',1),(S,w)=>{S.crowd(w,1.8,.5);S.dig(w+.2,3,.5)}],[A('cuma',1),(S,w)=>S.pop(w+.2)],
  [A('akhir',1),(S,w)=>{S.timpani(w);S.clang(w+.4,300,.4);S.clang(w+1,320,.3)}],[A('benteng',1),(S,w)=>S.wind(w,2.4,.6)],[A('hasilnya'),(S,w)=>{S.timpani(w);S.train(w+.2,2.2,.6)}],
  [A('kalibernya'),(S,w)=>S.clang(w,140,.6)],[A('ton',1),(S,w)=>S.thud(w,1)],[A('bobot'),(S,w)=>S.rumble(w,2.4,.9)],[A('rel'),(S,w)=>S.train(w,2,.7)],
  [A('masalahnya'),(S,w)=>S.whoosh(w)],[A('dilewati'),(S,w)=>S.zap(w)],[A('maka'),(S,w)=>{S.timpani(w);S.train(w+.4,2.4,.8);S.steam(w+1.2,.8)}],
  [A('untuk',2),(S,w)=>{S.dig(w,5,.8);for(let i=0;i<5;i++)S.clang(w+.3+i*.5,500,.25)}],[A('ratusan'),(S,w)=>{S.crank(w,10,.7);S.crowd(w,2,.4)}],[A('satu',2),(S,w)=>S.tick(w,6,.8)],
  [A('untungnya'),(S,w)=>S.bigGun(w+.1,.8)],[A('menghantam'),(S,w)=>{S.whistle(w-1.2,1.2,.6);S.boom(w,1.1,.6)}],[A('sialnya'),(S,w)=>S.whoosh(w)],[A('aus'),(S,w)=>{S.creak(w,1);S.steam(w+.3,1)}],...[1,2,3,5,8,12,18,26,36,47].map(i=>[wFire(i),(S,w)=>S.bigGun(w,.35+.4*(1-i/47))]),
  [A('pesawat'),(S,w)=>{S.engineProp(w,3,1.1);S.jet(w+.5,2,.4)}],[A('bayangkan'),(S,w)=>S.pop(w)],[A('kardus'),(S,w)=>S.thud(w,.4)],
  [A('menjelang'),(S,w)=>{S.boom(w+.5,1.2,.2);S.crash(w+.9,.8);S.rumble(w+.6,2.4,.8)}],[A('karena')-.15,(S,w)=>S.whoosh(w)],[A('gunanya'),(S,w)=>S.pop(w)],
];
function ambience(t){const s=shotAt(t).id;const field=['h1','h2','name','cal','weight','rails','y42','build','crew','worn','bomber','scuttle','hit','fort'].includes(s);
  return{engine:s==='bomber'?.3:0,strain:0,beds:{wind:field?.45:.15,birds:['name','weight','rails','build'].includes(s)?.4:0,crowd:['h2','build','crew'].includes(s)?.3:0,digging:['build','h2'].includes(s)?.6:0,room:s==='y30'?.4:0,hum:s==='y30'?.3:0,flakfar:s==='hit'?.4:0}}}
//@@UPDATE
  const bid=B(sid);
  const shS=shotAt(t),ltS=t-shS.t0;FX.reset();
  const ud=gun.userData,inner=ud.inner;
  // elevation + firing recoil
  const elev=ELEV(bid);ud.barrel.rotation.z=elev;
  const wi=bid==='worn'?Math.min(NW,Math.floor(NW*Math.pow(clamp((t-wA())/wT()),2))):0;
  const fireAt=bid==='h1'?.15:(bid==='hit'?A('untungnya')+.1:(bid==='worn'&&wi>0?wFire(wi):-99));const kf=t-fireAt;ud.recoil.position.x=(kf>0&&kf<1.2)?-Math.sin(Math.min(1,kf/.15)*Math.PI/2)*1.6*(1-kf/1.2):0;
  if(kf>0&&kf<6){const mz=ud.recoil.localToWorld(V(ud.muzzleX,0,0));for(let j=0;j<20;j++){const q=clamp(kf/5+j*.012);FX.puff(mz.clone().add(V(Math.cos(j)*q*18,q*10+Math.sin(j*2)*q*5,Math.sin(j)*q*14)),2+q*10,(1-q)*.8,kf<.3&&j<6?'#ffd27a':'#d8d2c8',kf<.3&&j<6?'#ff8a2a':null)}}
  gunL.intensity=(kf>0&&kf<.3)?400:0;
  // hit on the fortress
  if(bid==='hit'){const T0=A('menghantam');if(t>T0)for(let j=0;j<24;j++){const q=((t-T0)*.4+j/24)%1;FX.puff(FT.clone().add(V(Math.sin(j*2)*8,4+q*24,Math.cos(j*1.3)*6)),3+q*7,.85*(1-q),j%4?'#5a524a':'#ffb24a',j%4?null:'#a04000')}}
  // scuttle: blast + tilt
  if(bid==='scuttle'){const T0=A('dihancurkan');const k=clamp((t-T0)/1.6);ud.inner.rotation.z=-.06*k;ud.inner.rotation.x=.05*k;if(t>T0)for(let j=0;j<22;j++){const q=((t-T0)*.45+j/22)%1;FX.puff(GN.clone().add(V(-6+Math.sin(j)*10,4+q*20,Math.cos(j)*6)),3+q*8,.8*(1-q),j%3?'#3a3430':'#ff9a3a',j%3?null:'#a03a00')}}else{ud.inner.rotation.set(0,0,0)}
  hall.visible=barrel.visible=bid==='y30';bunker.visible=bid==='fort';
  gantries.forEach(g=>g.visible=['prob','y42','build','crew','h2'].includes(bid));
  // spur track grows in 'build'
  sleepers.visible=['build','y42'].includes(bid);if(bid==='build')sleepers.scale.set(1,1,1);
  // bomber pass
  bomber.visible=bid==='bomber';if(bomber.visible){bomber.position.set(GN.x-50+(t-A('pesawat'))*22,34,GN.z+6);bomber.rotation.set(0,0,0);if(bomber.userData.prop)bomber.userData.prop.rotation.x=t*60}
  // people
  WK.forEach(c=>c.visible=false);off.visible=false;
  if(bid==='h2'){WK.forEach((c,i)=>putC(c,GN.x-16+(i%7)*4.6,GN.z+15+Math.floor(i/7)*4,{expr:'focus',armR:[2.6,1.3+Math.sin(t*4+i)*.3],handR:'fist',look:i%2?1:-1},t))}
  if(bid==='y30'){WK.slice(0,5).forEach((c,i)=>putC(c,FC.x-12+i*6,FC.z-5,{expr:i===2?'proud':'focus',armR:[1.8,.6],handR:'point',look:i%2?1:-1},t))}
  boreD.visible=bid==='cal';if(boreD.visible){const e=.25,ax=LV(Math.cos(e),Math.sin(e),0).normalize();boreD.position.copy(MUZ(e)).addScaledVector(ax,.04);boreD.lookAt(boreD.position.clone().add(ax));
    drawBust({expr:t<A('delapan')+.4?'shock':'grin',armR:[2.6,1.7],handR:'open',armL:[2.2,1.2],handL:'point',talk:speaking(t)?+(.25+.75*Math.abs(Math.sin(t*15.7))).toFixed(1):0,blink:blinkAt(t+1.7),look:-1});
    dimBar.scale.x=Math.max(.001,smoother(seg(t,A('delapan'),A('delapan')+.6)))}
  if(bid==='shell'||bid==='shell2'){putC(WK[0],CMP.x-1.05,CMP.z+.55,{expr:'shock',armL:[2.4,.4],handL:'open',look:1},t)}
  STK.forEach((c,i)=>{const t0=A('setara')+.04+i*.17,k=seg(t,t0,t0+.2);c.visible=sid==='shell2'&&t>=t0;c.position.y=i*1.62+(1-k*k)*4.5;c.scale.y=1-.12*Math.sin(Math.PI*seg(t,t0+.2,t0+.34))});
  if(bid==='build'){WK.forEach((c,i)=>{const q=GL(-56-(i%7)*4.2,0,(Math.floor(i/7)?3.4:-3.4)+Math.sin(i)*.6);putC(c,q.x,q.z,{expr:'deadpan',armR:[2.8,1.2+Math.sin(t*6+i)*.4],handR:'fist',look:i%2?1:-1},t)})}
  if(bid==='crew'){WK.slice(0,6).forEach((c,i)=>{const q=GL(-21.8+i*1.2,0,i%2?1.1:-1.1);putC(c,q.x,q.z,{expr:'focus',armR:[2.6,1.5],handR:'fist',look:1},t,gun.userData.deckY)})}
  cnt.visible=bid==='worn'&&wi>0;if(cnt.visible){camera.updateMatrixWorld();cnt.position.copy(camera.position).addScaledVector(V(-.05,.5,.5).unproject(camera).sub(camera.position).normalize(),30);billboardY(cnt);redraw(cnt,{n:String(wi),aus:t>A('aus')-.1?1:0});const pk=clamp((t-wFire(wi))/.12),pa=t>A('aus')-.1?backOut(clamp((t-A('aus')+.1)/.3)):1;cnt.scale.setScalar(1.55*(1+.18*(1-pk))*(t>A('aus')-.1?(.85+.15*pa):1))}
  // cards: beside Opa in screen space (right of him, a bit toward the camera)
  const cardAt=id=>{const hp=hostAt(id,t,shS);if(!hp)return HC;camera.updateMatrixWorld();const d=camera.position.distanceTo(hp)*.72,dir=V(-.24,.3,.5).unproject(camera).sub(camera.position).normalize();return camera.position.clone().add(dir.multiplyScalar(d))};
  bypassCard.visible=clockCard.visible=false;
  {const c=ON[bid];dio.visible=!!c;dTruck.visible=c==='T';dioF.visible=c==='F';dioC.visible=c==='C';
   if(c==='F'){const k=CAM.ease.inOut(seg(t,A('benteng',2)-.2,A('dilewati')+.5)),n=Math.max(1,Math.floor(k*120))*8*6;bArrow.geometry.setDrawRange(0,n);const u=Math.max(.001,k),p=BYC.getPointAt(u),d=BYC.getTangentAt(u);
     bHead.position.copy(p).addScaledVector(d,.05);bHead.rotation.set(0,Math.atan2(-d.z,d.x),0);bHead.visible=k>.02;
     bTanks.forEach((m,i)=>{const q=clamp(u-.06-i*.08);m.visible=q>.01;const pp=BYC.getPointAt(Math.max(q,.001)),dd=BYC.getTangentAt(Math.max(q,.001));m.position.set(pp.x+(i%2?.06:-.06)*dd.z,TOP,pp.z-(i%2?.06:-.06)*dd.x);m.rotation.y=Math.atan2(-dd.z,dd.x)});
     pop3D(Y.dlw,t,A('dilewati'),DL(+.55,TOP+.7,-.2).toArray(),.22,0,true);pop3D(Y.bj,t,A('sebelum')+.2,DL(+.95,TOP+.55,+.62).toArray(),.14,0,true)}else{Y.dlw.visible=false;Y.bj.visible=false}
   if(c==='C'){const k=clamp((t-A('makan'))/(A('lebih',2)+.3-A('makan')));clkSec.geometry.setDrawRange(0,Math.floor(k*.5*64)*3);clkHand.rotation.z=-k*Math.PI;
     cKuli.forEach((m,i)=>{m.visible=true;const w=dio.localToWorld(V(-1.05+i*.13,TOP+(i%3===1?.05:0),-.3+(i%2?.2:-.2)));m.position.set(w.x,w.y+Math.abs(Math.sin(t*6+i))*.01,w.z);billboardY(m)});
     pop3D(Y.m30,t,A('setengah'),DL(+.95,TOP+.95,+.38).toArray(),.18,0,true)}else{cKuli.forEach(m=>m.visible=false);Y.m30.visible=false}}
  truckCard.visible=false;
  {const on=['game1','game2'].includes(bid);KULI.forEach((m,i)=>{m.visible=on;if(!on)return;const cx=i%10,cz=Math.floor(i/10);const w=dio.localToWorld(V(-1.42+cx*.1+(cz%2)*.045,TOP,-.86+cz*.095));
     m.position.set(w.x,w.y+Math.abs(Math.sin(t*7+i*1.3))*.012,w.z);billboardY(m)});
   dTruck.position.x=truckX(t);dTruck.userData.wheels&&dTruck.userData.wheels.forEach(w=>w.rotation.z=-dTruck.position.x/.06);
   pop3D(Y.k100,t,A('seratus'),DL(-.9,TOP+.75,-.2).toArray(),.2,0,bid==='game1'||(bid==='game2'&&t<A('satu',3)));
   {const k=kardus.getWorldPosition(V(0,0,0));pop3D(Y.kd,t,A('kardus')-.1,[k.x+.1,k.y+.55,k.z+.3],.24,0,bid==='game2'&&t>A('satu',3))}}
  const ST={h3:'hook',prob:'point',clock:'worried',sial:'sad',game1:'point',game2:'shock',final1:'open',final2:'wink'};
  {const hp=hostAt(bid,t,shS);const dioHost=(bid==='game2'&&t>=A('satu',3)+.3)||bid==='prob'||bid==='clock';
   if(dioHost){const g2=bid==='game2';hostDo(t,{t0:g2?A('satu',3)+.3:shS.t0},true,g2?{expr:'grin',armR:[1.9,1.1],handR:'point',armL:[.25,.2],handL:'baton',look:-1}:(ST[bid]||'point'),false,(()=>{const w=DL(g2?.25:-1.25,0,-1.75);return [w.x,w.z,0]})())}
   else hostDo(t,shS,HOST_SHOTS.includes(bid)&&!['game1','game2'].includes(bid),ST[bid]||'point',['final2'].includes(bid),hp?[hp.x,hp.z,hp.y]:undefined)}
  // 3D text
  pop3D(Y.y30,t,A('30-an'),[FC.x,11,FC.z-10],3,0,bid==='y30');
  pop3D(Y.nm,t,A('gustav'),[GN.x+4,22,GN.z],8,0,bid==='name');
  {const e=.25,ax=LV(Math.cos(e),Math.sin(e),0).normalize(),m=MUZ(e).addScaledVector(ax,.7).add(V(0,.72,0));pop3D(Y.cm,t,A('delapan'),[m.x,m.y,m.z],.34,0,bid==='cal')}
  pop3D(Y.t7,t,A('tujuh'),[CMP.x-.45,3.75,CMP.z+.4],.36,0,bid==='shell');
  pop3D(Y.t1350,t,A('seribu'),[GN.x,22,GN.z],8,0,bid==='weight');
  pop3D(Y.y42,t,A('1942'),[GN.x,20,GN.z],8,0,bid==='y42');
  Y.n47.visible=false;
