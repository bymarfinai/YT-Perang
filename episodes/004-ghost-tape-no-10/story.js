// 004 — Ghost Tape No. 10 (Operation Wandering Soul). Night jungle, psyops tent, village shrine, museum.
//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
window.OPA_KELUAR=true;   // penutup: setelah narasi selesai Opa berjalan keluar frame (bukan hilang)
window.GERAK_CC=true;   // gerak tokoh CozyClay (assets/gerak, tools/cozyclay): jalan, diam, transisi gestur, aksi — harus DI DALAM //@@SET
const NOTXT=()=>{const g=new THREE.Group();g.userData.noFit=1;return g}; /* [uji] teks dibuang demi layar bersih */
CINE={light:{sun:1.3,hemi:.6,fill:.8,el:[12,24],exp:1.0},bloom:{amt:.4,th:1.05},grade:{split:.5,warm:.4,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.4,cool:.4},flash:'#ffe2b0',noHookFlash:true};
ENVOPT={indoor:[[-60,40,14],[-60,0,9]],particles:'fireflies',birds:0,wind:.6,clouds:false,_cn:10};
TOWN.forEach(o=>o.visible=false);
// ---- night jungle at the origin: floor, river, trees, ferns, mist ----
const JG=new THREE.Group();scene.add(JG);
{makeGround({kind:'jungle',amp:1.3,hill:12,pads:[[0,2,17],[-60,0,14],[60,0,42],[-60,40,13]],flatZ:[[-16,6]],tufts:1900,rocks:70,seed:4});
  const riv=mesh(new THREE.PlaneGeometry(240,9).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#1f3a44',roughness:.15,metalness:.1}),false,true);riv.position.set(0,.06,-16);JG.add(riv);
  [-11.6,-20.4].forEach(z=>{const b=mesh(new THREE.BoxGeometry(240,.25,1.2),M(rep(TX.road,60,1),'#6b5a40'));b.position.set(0,.02,z);JG.add(b)})}
{const trees=[],palms=[],ferns=[];const r=rng(404);
  for(let i=0;i<70;i++){const a=r()*Math.PI*2,d=9+r()*45;const x=Math.cos(a)*d,z=Math.sin(a)*d;if(z<-10&&z>-22)continue;if(Math.abs(x)<10&&z>-9&&z<16)continue;(r()<.35?palms:trees).push([x,0,z,r()*6,.75+r()*.6])}
  for(let i=0;i<120;i++){const a=r()*Math.PI*2,d=3+r()*30;const x=Math.cos(a)*d,z=Math.sin(a)*d;if(Math.abs(x)<2.5&&Math.abs(z)<2.5)continue;if(z<-10.5&&z>-21.5)continue;ferns.push([x,0,z,r()*6,.7+r()*.9])}
  scatter(PK.jungleTree(9),trees,JG);scatter(PK.palm(7),palms,JG);scatter(PK.fern(),ferns,JG)}
// mist: big soft flat sprites near the ground (FX)
const MIST=[];{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');const gr=g.createRadialGradient(64,64,4,64,64,64);gr.addColorStop(0,'rgba(220,235,255,.55)');gr.addColorStop(1,'rgba(220,235,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);
  const tx=new THREE.CanvasTexture(c);for(let i=0;i<26;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(9,4),new THREE.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,opacity:.55}));m.layers.set(L_FX);m.position.set((R()-.5)*70,.6+R()*1.0,-12-R()*30);m.material.opacity=.3;scene.add(m);MIST.push(m)}}
// tunnel entrance: hole + timber frame + leaf cover lid
const tunnel=new THREE.Group();{const dk=new THREE.MeshBasicMaterial({color:'#050505'});const h=mesh(new THREE.CircleGeometry(.55,20).rotateX(-Math.PI/2),dk,false,false);h.position.y=.05;tunnel.add(h);
  const wood=new THREE.MeshStandardMaterial({color:'#5a4330',roughness:.95});[[-1,0],[1,0],[0,-1],[0,1]].forEach(([x,z])=>{const b=addTo(tunnel,new THREE.BoxGeometry(z?1.3:.12,.1,x?1.3:.12),wood,x*.62,.06,z*.62)});
  const lid=addTo(tunnel,new THREE.BoxGeometry(1.2,.06,1.2),new THREE.MeshStandardMaterial({color:'#4f6b37',roughness:1}),.9,.25,.4);lid.rotation.z=.5;tunnel.userData.lid=lid;
  tunnel.position.set(4,0,3);scene.add(tunnel)}
// helicopter with loudspeakers in the door, patrol boat with speakers, speaker on a tree
const heli=PK.helicopter();scene.add(heli);const heliSpk=PK.loudspeaker(4);heliSpk.position.set(.5,-.1,1.0);heliSpk.rotation.y=-Math.PI/2;heliSpk.scale.setScalar(.8);heli.add(heliSpk);
const boat=PK.patrolBoat();boat.position.set(-10,-.15,-16);scene.add(boat);const boatSpk=PK.loudspeaker(2);boatSpk.position.set(-.8,4.1,0);boatSpk.rotation.y=Math.PI/2;boatSpk.scale.setScalar(.8);boat.add(boatSpk);
const treeSpk=PK.loudspeaker(1);treeSpk.position.set(-3.2,2.3,-2.2);treeSpk.rotation.y=-.6;scene.add(treeSpk);
const spkTree=PK.jungleTree(8);spkTree.position.set(-3.7,0,-2.6);scene.add(spkTree);
const spkCable=mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-3.4,2.1,-2.3),V(-3.2,.4,-2.0),V(-2,0.04,-.5),V(1.5,.04,1.5),V(6,.04,3)]),40,.02,5),new THREE.MeshStandardMaterial({color:'#1b1b1b',roughness:.7}),false,false);scene.add(spkCable);
// ---- psyops tent (x=-60): table, reel recorder, microphone, lamp ----
const PSY=V(-60,0,0);const tentG=PK.tent({color:'#77734d'});tentG.position.copy(PSY);tentG.rotation.y=0;const tentLight=new THREE.PointLight('#ffe2a8',40,14,1.6);tentLight.position.set(PSY.x,2.0,PSY.z+.6);scene.add(tentLight);scene.add(tentG);
const floorT=mesh(new THREE.PlaneGeometry(60,60).rotateX(-Math.PI/2),M(rep(TX.road,12,12),'#7d6a4c'),false,true);floorT.position.set(PSY.x,.01,PSY.z);scene.add(floorT);
const table=new THREE.Group();{const w=new THREE.MeshStandardMaterial({map:rep(TX.wood,1,1),color:'#8a6a44',roughness:.9});addTo(table,new THREE.BoxGeometry(2.2,.08,1.0),w,0,.9,0);[[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([x,z])=>addTo(table,new THREE.BoxGeometry(.07,.9,.07),w,x*1.0,.45,z*.42));table.position.set(PSY.x,0,PSY.z+.3);scene.add(table)}
const rec=PK.reelRecorder();rec.position.set(PSY.x-.3,.94,PSY.z+.3);rec.scale.setScalar(.9);scene.add(rec);
const mic=new THREE.Group();{const st=new THREE.MeshStandardMaterial({color:'#2a2826',roughness:.5});addTo(mic,new THREE.CylinderGeometry(.12,.14,.04,16),st,0,.96,0);addTo(mic,new THREE.CylinderGeometry(.015,.015,.5,8),st,0,1.2,0);
  const head=addTo(mic,new THREE.CapsuleGeometry(.06,.12,6,12),new THREE.MeshStandardMaterial({color:'#b9bcc0',roughness:.35}),0,1.5,0);addTo(mic,new THREE.TorusGeometry(.08,.012,5,14),st,0,1.5,0).rotation.y=Math.PI/2;mic.position.set(PSY.x+.7,0,PSY.z+.3);scene.add(mic)}
const lamp=new THREE.Group();{addTo(lamp,new THREE.CylinderGeometry(.015,.015,1.0,6),new THREE.MeshStandardMaterial({color:'#222'}),0,2.2,0);addTo(lamp,new THREE.ConeGeometry(.2,.18,16,1,true),new THREE.MeshStandardMaterial({color:'#3b5a3b',side:THREE.DoubleSide}),0,1.66,0);
  addTo(lamp,new THREE.SphereGeometry(.07,10,8),new THREE.MeshBasicMaterial({color:'#fff2b8'}),0,1.6,0);lamp.position.set(PSY.x,.6,PSY.z+.3);scene.add(lamp)}
// ---- village + shrine at dusk (x=60) ----
const VIL=V(60,0,0);const vfl=mesh(new THREE.PlaneGeometry(80,80).rotateX(-Math.PI/2),M(rep(TX.grass,16,16),'#7a8a4a'),false,true);vfl.position.set(VIL.x,.012,VIL.z);scene.add(vfl);
[[-6,-9,.3],[2,-12,-.2],[10,-8,.5],[-12,-4,1.2]].forEach(([x,z,r])=>{const h=PK.stiltHouse();h.position.set(VIL.x+x,0,VIL.z+z);h.rotation.y=r;scene.add(h)});
scatter(PK.palm(7),[[VIL.x-3,0,VIL.z-14,1,1],[VIL.x+6,0,VIL.z-15,2,.9],[VIL.x+15,0,VIL.z-3,3,1.1],[VIL.x-15,0,VIL.z+3,4,1]]);
const shrine=new THREE.Group();{const w=new THREE.MeshStandardMaterial({color:'#7a2a24',roughness:.7}),gd=new THREE.MeshStandardMaterial({color:'#d8b25a',roughness:.4,metalness:.1});
  addTo(shrine,new THREE.BoxGeometry(1.4,.9,.8),w,0,.45,0);addTo(shrine,new THREE.BoxGeometry(1.6,.08,1.0),gd,0,.92,0);
  addTo(shrine,new THREE.CylinderGeometry(.16,.12,.16,16),gd,0,1.04,0);for(let i=0;i<3;i++){addTo(shrine,new THREE.CylinderGeometry(.008,.008,.5,4),new THREE.MeshStandardMaterial({color:'#b3262c'}),(i-1)*.05,1.33,0);addTo(shrine,new THREE.SphereGeometry(.014,6,4),new THREE.MeshBasicMaterial({color:'#ff8a3a'}),(i-1)*.05,1.58,0)}
  [-.5,.5].forEach(x=>{addTo(shrine,new THREE.CylinderGeometry(.08,.06,.2,12),new THREE.MeshStandardMaterial({color:'#e8e2d0'}),x,1.06,.15);for(let i=0;i<5;i++)addTo(shrine,new THREE.SphereGeometry(.05,8,6),new THREE.MeshStandardMaterial({color:i%2?'#f2c94c':'#e07a3a'}),x+Math.cos(i*1.3)*.05,1.2,.15+Math.sin(i*1.3)*.05)});
  addTo(shrine,new THREE.BoxGeometry(.5,.6,.04),new THREE.MeshStandardMaterial({color:'#f2ece1'}),0,1.35,-.3);
  shrine.position.set(VIL.x+1,0,VIL.z+2);scene.add(shrine)}
const SMOKE=[...Array(18)].map(()=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.06,8,6),new THREE.MeshBasicMaterial({color:'#e8e4dc',transparent:true,opacity:.5,depthWrite:false}));m.layers.set(L_FX);scene.add(m);return m});
// ---- museum pedestal (x=-60, z=40) ----
const MUS=V(-60,0,40);{const fl=mesh(new THREE.PlaneGeometry(20,20).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#3a3036',roughness:.4}),false,true);fl.position.copy(MUS).setY(.015);scene.add(fl);
  const wl=mesh(new THREE.BoxGeometry(20,8,.3),new THREE.MeshStandardMaterial({color:'#2b2f3a',roughness:.9}));wl.position.set(MUS.x,4,MUS.z-4);scene.add(wl);
  const ped=mesh(new THREE.BoxGeometry(1.4,1.0,1.0),new THREE.MeshStandardMaterial({color:'#e8e2d6',roughness:.6}));ped.position.set(MUS.x,.5,MUS.z);scene.add(ped)}
const musLight=new THREE.SpotLight('#fff2d8',120,18,.5,.5,1.4);musLight.position.set(MUS.x+1,6,MUS.z+3);musLight.target.position.set(MUS.x,1,MUS.z);scene.add(musLight,musLight.target);
const recM=PK.reelRecorder();recM.position.set(MUS.x,1.0,MUS.z);scene.add(recM);
const glassCase=mesh(new THREE.BoxGeometry(1.35,.7,.95),new THREE.MeshStandardMaterial({color:'#cfe6f2',transparent:true,opacity:.18,roughness:.05}),false,false);glassCase.position.set(MUS.x,1.36,MUS.z);scene.add(glassCase);
const plaque=cardMesh(420,160,.7,(g)=>{cardPaper(g,420,160,'#f2ece1');g.fillStyle='#1b1519';g.font='900 46px Poppins, Arial';g.textAlign='center';g.fillText('GHOST TAPE',210,78);g.font='700 30px Poppins, Arial';g.fillText('No. 10',210,122)});plaque.position.set(MUS.x+.95,.7,MUS.z+.55);scene.add(plaque);
// ---- ghost wisps (FX cards) ----
const wispTex=(()=>{const c=document.createElement('canvas');c.width=256;c.height=384;const g=c.getContext('2d');const gr=g.createRadialGradient(128,140,10,128,160,150);gr.addColorStop(0,'rgba(235,248,255,.95)');gr.addColorStop(.45,'rgba(170,210,255,.55)');gr.addColorStop(1,'rgba(120,170,255,0)');
  g.fillStyle=gr;g.beginPath();g.moveTo(128,20);g.bezierCurveTo(230,40,230,220,190,300);g.quadraticCurveTo(160,340,175,380);g.quadraticCurveTo(128,330,110,370);g.quadraticCurveTo(80,330,70,375);g.quadraticCurveTo(60,300,40,250);g.bezierCurveTo(20,120,40,30,128,20);g.fill();
  g.fillStyle='rgba(20,30,60,.75)';[[100,130],[156,130]].forEach(([x,y])=>{g.beginPath();g.ellipse(x,y,14,22,0,0,7);g.fill()});g.beginPath();g.ellipse(128,190,12,18,0,0,7);g.fill();
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t})();
const WISPS=[...Array(6)].map(()=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1.2,1.8),new THREE.MeshBasicMaterial({map:wispTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.85}));m.layers.set(L_FX);m.visible=false;scene.add(m);return m});
function wisp(i,p,t,s=1,op=.85){const w=WISPS[i];w.visible=true;w.position.copy(p);w.position.y+=Math.sin(t*2+i)*.15;w.scale.set(s*(1+Math.sin(t*5+i)*.05),s,s);w.lookAt(camera.position);w.material.opacity=op*(.75+.25*Math.sin(t*7+i*2))}
// ---- characters ----
const nvaCard=char3D('nva',1.8),techCard=char3D('tech',1.85),giCard=char3D('gi',1.8);[nvaCard,techCard,giCard].forEach(c=>scene.add(c));
const nvaTw=twins(nvaCard,3);
// ---- effect cards: horror film with a visible speaker; "?" result ----
const filmCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const qCard=new THREE.Group(); /* [uji] kartu tak terpakai */
Object.assign(Y,{y60:makeYear('60-AN'),t1:makeYear('GHOST TAPE'),t2:makeYear('No. 10'),qm:NOTXT(),unp:NOTXT()});
makeMist([{c:V(0,0,-40),r:[160,40],n:24,s:[20,45],y:[.5,5],op:.32},{c:V(0,0,-60),r:[320,280],n:20,s:[60,120],y:[70,110],op:.35,drift:3}],{seed:4});
// ---- jungle "layar tancap": a sheet strung between two poles, the horror film projected on it, the loudspeaker in plain sight ----
const SCR=new THREE.Group();SCR.position.set(1.05,0,-2.4);SCR.rotation.y=-.2;scene.add(SCR);SCR.visible=false;
const scrTex=(()=>{const c=document.createElement('canvas');c.width=512;c.height=320;const g=c.getContext('2d');const gr=g.createLinearGradient(0,0,0,320);gr.addColorStop(0,'#0c1430');gr.addColorStop(1,'#1a2a3a');g.fillStyle=gr;g.fillRect(0,0,512,320);
  g.fillStyle='#10241a';for(let i=0;i<10;i++){g.beginPath();g.arc(20+i*55,320,70,Math.PI,0);g.fill()}g.globalAlpha=.95;g.drawImage(wispTex.image,190,30,130,200);g.globalAlpha=1;
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t})();
{const pm=new THREE.MeshStandardMaterial({map:rep(TX.wood,1,3),color:'#5a4330',roughness:.9});[-1.25,1.25].forEach(x=>{const p=mesh(new THREE.CylinderGeometry(.05,.06,2.9,8).translate(0,1.45,0),pm);p.position.x=x;SCR.add(p)});
 SCR.add(mesh(new THREE.CylinderGeometry(.015,.015,2.6,6).rotateZ(Math.PI/2).translate(0,2.75,0),new THREE.MeshStandardMaterial({color:'#2a2522'})));
 const sh=mesh(new THREE.PlaneGeometry(2.3,1.45,8,4),new THREE.MeshBasicMaterial({map:scrTex,toneMapped:false,side:THREE.DoubleSide}));sh.position.set(0,1.95,0);sh.geometry.attributes.position.array.forEach((v,j,a)=>{if(j%3===2)a[j]=Math.sin(a[j-2]*2.4)*.03});SCR.add(sh)}
const scrSpk=PK.loudspeaker(1);scrSpk.position.set(.85,.95,.35);scrSpk.rotation.y=-Math.PI/2+.3;scrSpk.scale.setScalar(.75);SCR.add(scrSpk);
const spkRing=mesh(new THREE.TorusGeometry(.2,.018,8,40),new THREE.MeshBasicMaterial({color:'#ff4a3a',toneMapped:false,depthTest:false}),false,false);spkRing.renderOrder=20;spkRing.layers.set(L_FX);spkRing.position.set(.9,.95,.55);SCR.add(spkRing);
const scrBeam=mesh(new THREE.ConeGeometry(1.5,7,24,1,true).rotateX(-Math.PI/2).translate(0,0,3.5),new THREE.MeshBasicMaterial({color:'#cfe4ff',transparent:true,opacity:.07,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,toneMapped:false}),false,false);scrBeam.layers.set(L_FX);scrBeam.position.set(0,1.95,.05);SCR.add(scrBeam);
//@@STORY
MUSIC_MODE='eerie';PRESET_B='night';
const PROPER=new Set(['amerika','vietnam','ghost','tape','nomor','sepuluh']);
const FIX={'goust':'Ghost','teip':'Tape'};
const t_hookEnd=A('akhir');
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "Tentara Amerika pernah menyerang musuh..." → 'menyerang' = heli | flash-forward | whoosh,wail | P3([2,1.2,9],[2.2,1.0,8.2],sp) fov50 | heli | 1.57s
// h2 | "pakai suara" → 'suara' = BX([.8,1.0,-3.6],[1.6,1… | cerita | wail | P3([3.2,1.6,-.5],[3.0,1.6,-.9],sp) fov38 | BX([.8,1.0,-3.6],[1.6,1… | 2.85s
// h3 | "hantu." → Opa | opa | pop | P3([.8,1.5,4.0],[.7,1.5,3.6],sp) fov40 | Opa | -
// y60 | "Akhir tahun 60-an," → '60-an' = Y.y60 | cerita | timpani | P3([-16,26,26],[-12,24,22],sp) fov48 | Y.y60 | 4.53s
// jungle | "hutan Vietnam." → 'vietnam' = BX([-3,0,-8],[6,5,0]) | cerita | - | P3([-6,1.4,10],[-4,1.6,8],sp) fov46 | BX([-3,0,-8],[6,5,0]) | 5.73s
// tunnel | "Musuhnya sulit ditemukan, bersembunyi di tero…" → 'terowongan' = nvaCard | glide | creak | P3([6.2,1.0,5.6],[5.9,.9,5.1],sp) fov38 | nvaCard | 8.69s
// rimba | "rimba lebat." → 'rimba' = nvaCard | cerita | - | P3([-1,1.3,5],[-1.6,1.3,4.4],sp) fov40 | nvaCard | 9.53s
// psy1 | "Lalu tim perang psikologis punya" → 'tim' = techCard | cerita | click | P3([PSY.x+1.6,1.7,PSY.z+5.8],[PSY.x+1.3,1.65,PS… fov42 | techCard | 10.77s
// psy2 | "ide aneh." → 'ide' = techCard | glide | pop | P3([PSY.x+1.8,1.5,PSY.z+2.6],[PSY.x+1.6,1.5,PSY… fov36 | techCard | 12.21s
// shrine | "Dalam kepercayaan setempat," → Opa | opa | - | P3([VIL.x+3.6,1.6,VIL.z+5.6],[VIL.x+3.2,1.55,VI… fov40 | Opa | -
// soul1 | "orang yang meninggal jauh dari kampung," → 'meninggal' = VB | glide | - | P3([VIL.x-4,1.5,VIL.z+12],[VIL.x-3,1.6,VIL.z+11… fov44 | VB | 15.01s
// soul2 | "tanpa pemakaman layak," → 'pemakaman' = VB | cerita | - | P3([VIL.x+8,1.0,VIL.z+6],[VIL.x+7,1.1,VIL.z+5.4… fov40 | VB | 17.05s
// soul3 | "arwahnya gentayangan selamanya." → 'gentayangan' = VB | glide | wail | P3([VIL.x+2,6,VIL.z+9],[VIL.x+4,6.5,VIL.z+8],sp) fov44 | VB | 18.65s
// tape1 | "Maka mereka merekam kaset:" → 'merekam' = rec | cerita | click,static | P3([PSY.x+.4,1.7,PSY.z+1.6],[PSY.x+.3,1.6,PSY.z… fov36 | rec | 21.05s
// tape2 | "musik pemakaman," → 'musik' = rec | glide | - | P3([PSY.x-1.6,1.5,PSY.z+1.8],[PSY.x-1.4,1.45,PS… fov38 | rec | 22.05s
// tape3 | "gema seram," → 'gema' = techCard | glide | wail | P3([PSY.x+1.4,1.6,PSY.z+1.2],[PSY.x+1.25,1.58,P… fov34 | techCard | 23.25s
// tape4 | "tangisan anak, dan" → 'tangisan' = rec | glide | - | P3([PSY.x+.2,2.6,PSY.z+1.2],[PSY.x+.1,2.5,PSY.z… fov36 | rec | 24.10s
// tape5 | "suara arwah yang memohon..." → 'arwah' = rec | cerita | - | P3([PSY.x-.9,1.4,PSY.z+2.2],[PSY.x-.8,1.4,PSY.z… fov40 | rec | 25.57s
// plead | "pulanglah, sebelum terlambat." → 'pulanglah' = BX([-1.6,.6,-1.6],[.4,2… | cerita | wail | P3([1.5,1.3,3.2],[1.2,1.3,2.8],sp) fov40 | BX([-1.6,.6,-1.6],[.4,2… | 26.89s
// title | "Namanya: Goust Teip Nomor Sepuluh." → 'goust' = Y.t1 | glide | - | P3([0,1.4,9],[0,1.6,8.2],sp) fov46 | Y.t1 | 29.89s
// heli1 | "Malam hari, kaset diputar keras dari" → 'diputar' = heli | cerita | whoosh | P3([h.x-12,5,h.z+12],[h.x-10,5.4,h.z+11],sp) fov44 | heli | 32.65s
// heli2 | "helikopter," → 'helikopter' = heliSpk | cerita | - | V(h.x+5.5,h.y-1.3,h.z+3.2) fov40 | heliSpk | 33.65s
// boat | "kapal patroli," → 'patroli' = boat | cerita | whoosh | P3([-4,2.4,-10.5],[-5,2.2,-10.8],sp) fov42 | boat | 34.81s
// tree1 | "sampai pengeras suara yang" → 'pengeras' = spkTree | glide | - | P3([.8,1.0,1.4],[.5,1.0,1.0],sp) fov40 | spkTree | 35.89s
// tree2 | "diselundupkan ke hutan." → 'diselundupkan' = spkTree | glide | click | P3([-.2,2.2,.4],[-.4,2.2,0],sp) fov38 | spkTree | 36.69s
// scared1 | "Untungnya, beberapa" → 'beberapa' = nvaCard | cerita | wail | P3([6,1.5,-1.5],[5.6,1.5,-1.9],sp) fov42 | nvaCard | 38.81s
// scared2 | "prajurit lawan memang ketakutan." → 'ketakutan' = nvaCard | glide | - | P3([3.2,1.4,-2.2],[3.0,1.4,-2.6],sp) fov36 | nvaCard | 40.29s
// aware1 | "Sialnya... banyak yang" → 'banyak' = nvaCard | glide | static | P3([.4,1.5,-1.6],[.2,1.5,-2.0],sp) fov40 | nvaCard | 42.09s
// aware2 | "cepat sadar itu cuma rekaman." → 'rekaman' = spkTree | cerita | click | P3([.4,2.0,1.2],[.2,2.0,.8],sp) fov36 | spkTree | 43.69s
// film1 | "Bayangkan nonton film horor..." → Opa | opa · glide | pop,creak,hum | P3([.15,1.6,6.9],[.2,1.6,6.2],sp) fov42 | Opa | -
// film2 | "tapi speakernya kelihatan di pojok layar." → Opa | opa | pop,static | ToWorld(V(.85,.95,.4)),k=smoother(seg(t,A('spea… fov40 | Opa | -
// result | "Hasilnya tak pernah benar-benar terbukti." → Opa | opa | pop | P3([.6,1.6,4.6],[.5,1.6,4.1],sp) fov40 | Opa | -
// museum | "Tapi rekamannya masih bisa didengar sampai se…" → 'didengar' = glassCase | cerita | whoosh | P3([MUS.x+3.4,2.3,MUS.z+5.6],[MUS.x+2.8,2.1,MUS… fov44 | glassCase | 52.37s
// final1 | "Karena kadang, senjata paling menakutkan..." → Opa | opa | - | P3([1.4,1.7,3.4],[1.2,1.7,3.0],sp) fov40 | Opa | -
// final2 | "bukan peluru," → Opa | opa · glide | - | P3([.4,1.6,2.4],[.3,1.6,2.2],sp) fov36 | Opa | -
// final3 | "tapi cerita." → Opa | opa | wail | HOSTCAM (Opa) | Opa | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[[0,'h1'],[A('pakai'),'h2'],[A('hantu'),'h3'],
  [A('akhir'),'y60'],[A('hutan'),'jungle'],[A('musuhnya'),'tunnel'],[A('rimba'),'rimba'],
  [A('lalu'),'psy1'],[A('ide'),'psy2'],[A('dalam'),'shrine'],[A('orang'),'soul1'],[A('tanpa'),'soul2'],[A('arwahnya'),'soul3'],
  [A('maka'),'tape1'],[A('musik'),'tape2'],[A('gema'),'tape3'],[A('tangisan'),'tape4'],[A('suara',2),'tape5'],[A('pulanglah'),'plead'],
  [A('namanya'),'title'],[A('malam'),'heli1'],[A('helikopter'),'heli2'],[A('kapal'),'boat'],[A('sampai',1),'tree1'],[A('diselundupkan'),'tree2'],
  [A('untungnya'),'scared1'],[A('prajurit'),'scared2'],[A('sialnya'),'aware1'],[A('cepat'),'aware2'],
  [A('bayangkan'),'film1'],[A('tapi',1),'film2'],[A('hasilnya'),'result'],[A('tapi',2),'museum'],
  [A('karena'),'final1'],[A('bukan'),'final2'],[A('tapi',3),'final3'],[END+5,'end']];
const FLASH_FWD=['h1']; // hook = klimaks: helikopter memutar Ghost Tape di atas hutan
const HOST_SHOTS=['h3','shrine','film1','film2','result','final1','final2','final3'];
const GLIDE={tunnel:0.8,psy2:0.8,soul1:0.8,soul3:0.8,tape2:0.8,tape3:0.8,tape4:0.8,title:0.8,tree1:0.8,tree2:0.8,scared2:0.8,aware1:0.8,film1:0.8,final2:0.8};
CAP_HIDE.push([A('tahun'),A('60-an',1,true)],[A('ghost'),A('sepuluh',1,true)]);
const DIPS=[[A('lalu'),'#000000',.25],[A('dalam'),'#2a1a10',.3],[A('maka'),'#000000',.25],[A('tapi',2),'#0b0d14',.3]];
const IRIS=[[A('bayangkan'),.5],[A('karena'),.5]];
const FLASHES=[];
const IMPACTS=[[.05,.05],[A('pakai'),.06],[A('hantu')+.1,.07],[t_hookEnd,.04],[A('ghost')+.2,.06],[A('malam'),.04],[A('untungnya'),.05],[A('sialnya'),.04],[A('cerita'),.05]];
// helicopter path over the canopy (story time)
function heliHook(t){const k=seg(t,0,A('pakai'));return V(lerp(-12,3,k),lerp(9,6.5,k),lerp(-8,-2,k))}
function heliAt(t){const x=lerp(-40,40,((t*.08)%1));return{x,y:9+Math.sin(t*.7)*.4,z:-4+Math.sin(t*.3)*3,yaw:0}}
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),g=smoother(clamp(lt/1.0)),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'night',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const h=heliAt(t);
  switch(s.id){
    case 'h1': r.pos=P3([2,1.2,9],[2.2,1.0,8.2],sp);r.look=heliHook(t).add(V(0,-.5,0));r.fov=50;r.roll=-4;r.creep=.004;break;
    case 'h2': r.pos=P3([3.2,1.6,-.5],[3.0,1.6,-.9],sp);r.look=V(1.2,1.4,-3.2);r.fov=38;r.dof=.6;r.focus=V(1.2,1.3,-3.2);break;
    case 'h3': r.pos=P3([.8,1.5,4.0],[.7,1.5,3.6],sp);r.look=V(-.6,1.5,.2);r.fov=40;r.dof=.5;r.focus=V(-.6,1.4,.2);break;
    case 'y60': r.pos=P3([-16,26,26],[-12,24,22],sp);r.look=V(0,2,-8);r.fov=48;r.pb='dusk';r.preset=1;r.creep=0;break;
    case 'jungle': r.pos=P3([-6,1.4,10],[-4,1.6,8],sp);r.look=V(2,2,-4);r.fov=46;r.pb='dusk';break;
    case 'tunnel': r.pos=P3([6.2,1.0,5.6],[5.9,.9,5.1],sp);r.look=V(4,.5,3);r.fov=38;r.dof=.5;r.focus=V(4,.6,3);break;
    case 'rimba': r.pos=P3([-1,1.3,5],[-1.6,1.3,4.4],sp);r.look=V(1.5,1.4,-1.5);r.fov=40;r.roll=3;break;
    case 'psy1': r.pos=P3([PSY.x+1.6,1.7,PSY.z+5.8],[PSY.x+1.3,1.65,PSY.z+5.2],sp);r.look=V(PSY.x,1.2,PSY.z);r.fov=42;r.preset=0;break;
    case 'psy2': r.pos=P3([PSY.x+1.8,1.5,PSY.z+2.6],[PSY.x+1.6,1.5,PSY.z+2.3],sp);r.look=V(PSY.x+.7,1.5,PSY.z-.5);r.fov=44;r.preset=0;r.dof=.5;r.focus=V(PSY.x+.1,1.5,PSY.z);break;
    case 'shrine': r.pos=P3([VIL.x+3.6,1.6,VIL.z+5.6],[VIL.x+3.2,1.55,VIL.z+5.0],sp);r.look=V(VIL.x+.6,1.2,VIL.z+2.2);r.fov=40;r.pb='dusk';r.dof=.4;r.focus=V(VIL.x+1,1.2,VIL.z+2);break;
    case 'soul1': r.pos=P3([VIL.x-4,1.5,VIL.z+12],[VIL.x-3,1.6,VIL.z+11],sp);r.look=V(VIL.x,2,VIL.z-4);r.fov=44;r.pb='dusk';break;
    case 'soul2': r.pos=P3([VIL.x+8,1.0,VIL.z+6],[VIL.x+7,1.1,VIL.z+5.4],sp);r.look=V(VIL.x+2,1.8,VIL.z-2);r.fov=40;r.pb='dusk';r.roll=-4;break;
    case 'soul3': r.pos=P3([VIL.x+2,6,VIL.z+9],[VIL.x+4,6.5,VIL.z+8],sp);r.look=V(VIL.x+1,2,VIL.z);r.fov=44;r.pb='night';break;
    case 'tape1': r.pos=P3([PSY.x+.4,1.7,PSY.z+1.6],[PSY.x+.3,1.6,PSY.z+1.3],sp);r.look=V(PSY.x-.3,1.0,PSY.z+.3);r.fov=36;r.preset=0;r.dof=.6;r.focus=V(PSY.x-.3,1.0,PSY.z+.3);r.creep=.004;break;
    case 'tape2': r.pos=P3([PSY.x-1.6,1.5,PSY.z+1.8],[PSY.x-1.4,1.45,PSY.z+1.5],sp);r.look=V(PSY.x-.2,1.1,PSY.z+.3);r.fov=38;r.preset=0;break;
    case 'tape3': r.pos=P3([PSY.x+1.4,1.6,PSY.z+1.2],[PSY.x+1.25,1.58,PSY.z+1.0],sp);r.look=V(PSY.x+.7,1.45,PSY.z+.3);r.fov=34;r.preset=0;r.dof=.6;r.focus=V(PSY.x+.7,1.5,PSY.z+.3);break;
    case 'tape4': r.pos=P3([PSY.x+.2,2.6,PSY.z+1.2],[PSY.x+.1,2.5,PSY.z+1.0],sp);r.look=V(PSY.x-.3,.95,PSY.z+.3);r.fov=36;r.preset=0;r.roll=5;break;
    case 'tape5': r.pos=P3([PSY.x-.9,1.4,PSY.z+2.2],[PSY.x-.8,1.4,PSY.z+1.9],sp);r.look=V(PSY.x-.3,1.4,PSY.z+.3);r.fov=40;r.preset=.6;r.pb='night';break;
    case 'plead': r.pos=P3([1.5,1.3,3.2],[1.2,1.3,2.8],sp);r.look=V(-.6,1.5,-.6);r.fov=40;r.roll=-5;break;
    case 'title': r.pos=P3([0,1.4,9],[0,1.6,8.2],sp);r.look=V(0,3.8,1);r.fov=46;break;
    case 'heli1': r.pos=P3([h.x-12,5,h.z+12],[h.x-10,5.4,h.z+11],sp);r.look=V(h.x,h.y,h.z);r.fov=44;break;
    case 'heli2': r.pos=V(h.x+5.5,h.y-1.3,h.z+3.2);r.look=V(h.x+.2,h.y-.4,h.z+1);r.fov=40;r.roll=6;break;
    case 'boat': r.pos=P3([-4,2.4,-10.5],[-5,2.2,-10.8],sp);r.look=V(-10,2.6,-16);r.fov=42;break;
    case 'tree1': r.pos=P3([.8,1.0,1.4],[.5,1.0,1.0],sp);r.look=V(-3,1.8,-2.2);r.fov=40;r.dof=.4;r.focus=V(-3.2,2,-2.2);r.fill=1.8;break;
    case 'tree2': r.pos=P3([-.2,2.2,.4],[-.4,2.2,0],sp);r.look=V(-3.3,2.0,-2.3);r.fov=38;r.dof=.6;r.focus=V(-3.2,2.3,-2.2);r.creep=.004;r.fill=2;break;
    case 'scared1': r.pos=P3([6,1.5,-1.5],[5.6,1.5,-1.9],sp);r.look=V(2,1.3,-5);r.fov=42;break;
    case 'scared2': r.pos=P3([3.2,1.4,-2.2],[3.0,1.4,-2.6],sp);r.look=V(1.2,1.5,-5);r.fov=36;r.dof=.5;r.focus=V(1.2,1.4,-5);r.roll=-5;break;
    case 'aware1': r.pos=P3([.6,1.3,-.4],[.35,1.3,-.9],sp);r.look=V(-1.2,1.1,-4.8);r.fov=40;break;
    case 'aware2': r.pos=P3([.4,2.0,1.2],[.2,2.0,.8],sp);r.look=V(-3.2,2.1,-2.2);r.fov=36;r.dof=.5;r.focus=V(-3.2,2.2,-2.2);break;
    case 'film1': r.pos=P3([.15,1.6,6.9],[.2,1.6,6.2],sp);r.look=V(.2,1.55,-1);r.fov=42;r.dof=.3;r.focus=V(-.3,1.6,.2);break;   /* Opa + jungle screen */
    case 'film2': {const S2=SCR.localToWorld(V(.85,.95,.4)),k=smoother(seg(t,A('speakernya')-.4,A('speakernya')+.6));r.look=V(.7,1.65,-1.6).lerp(S2,k);r.pos=V(.5,1.65,3.9).lerp(S2.clone().add(V(.15,.25,2.3)),k);r.fov=40;r.creep=0}break;   /* push from the screen to the speaker in the corner */
    case 'result': r.pos=P3([.6,1.6,4.6],[.5,1.6,4.1],sp);r.look=V(-.3,1.6,.2);r.fov=40;r.dof=.5;r.focus=V(-.3,1.5,.2);break;
    case 'museum': r.pos=P3([MUS.x+3.4,2.3,MUS.z+5.6],[MUS.x+2.8,2.1,MUS.z+4.8],sp);r.look=V(MUS.x,1.2,MUS.z);r.fov=44;r.preset=1;r.pb='dusk';break;
    case 'final1': r.pos=P3([1.4,1.7,3.4],[1.2,1.7,3.0],sp);r.look=V(-.4,1.6,.2);r.fov=40;r.dof=.6;r.focus=V(-.4,1.5,.2);break;
    case 'final2': r.pos=P3([.4,1.6,2.4],[.3,1.6,2.2],sp);r.look=V(-.4,1.7,.2);r.fov=36;r.creep=.004;break;
    default: r.pos=P3([1.4,1.8,3.6],[2.4,2.6,6],sp);r.look=V(-.4,1.6,0);r.fov=42;r.creep=0;
  }
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}

// Narasi → Layar (STANDAR 001)
const BX=(a,b)=>()=>[a,b],VB=BX([VIL.x-4,0,VIL.z-6],[VIL.x+5,4,VIL.z+3]);
const SUBJ={
  h1:{say:'menyerang',at:subjBox(heli)}, h2:{say:'suara',at:BX([.8,1.0,-3.6],[1.6,1.8,-2.8])}, y60:{say:'60-an',at:subjBox(Y.y60)}, jungle:{say:'vietnam',at:BX([-3,0,-8],[6,5,0])},
  tunnel:{say:'terowongan',at:subjBox(nvaCard)}, rimba:{say:'rimba',at:subjBox(nvaCard)}, psy1:{say:'tim',at:subjBox(techCard)}, psy2:{say:'ide',at:subjBox(techCard)},
  soul1:{say:'meninggal',at:VB}, soul2:{say:'pemakaman',at:VB}, soul3:{say:'gentayangan',at:VB}, tape1:{say:'merekam',at:subjBox(rec)}, tape2:{say:'musik',at:subjBox(rec)},
  tape3:{say:'gema',at:subjBox(techCard)}, tape4:{say:'tangisan',at:subjBox(rec)}, tape5:{say:'arwah',at:subjBox(rec)}, plead:{say:'pulanglah',at:BX([-1.6,.6,-1.6],[.4,2.4,.4])},
  title:{say:'goust',at:subjBox(Y.t1)}, heli1:{say:'diputar',at:subjBox(heli)}, heli2:{say:'helikopter',at:subjBox(heliSpk)}, boat:{say:'patroli',at:subjBox(boat)},
  tree1:{say:'pengeras',at:subjBox(spkTree)}, tree2:{say:'diselundupkan',at:subjBox(spkTree)}, scared1:{say:'beberapa',at:subjBox(nvaCard)}, scared2:{say:'ketakutan',at:subjBox(nvaCard)},
  aware1:{say:'banyak',at:subjBox(nvaCard)}, aware2:{say:'rekaman',at:subjBox(spkTree)}, museum:{say:'didengar',at:subjBox(glassCase)},
};
// QA_OK — ditinjau 6 Des 2026 (contact sheet + frame CAM): temuan qa-clip ini sengaja/positif palsu.
//   PROP/CHAR = kotak-batas grup yang bertumpuk (deret kendaraan, bangunan latar, benda di dalam tenda/ruang, benda parkir di y −200)
//   CAM = kamera di dalam kotak-batas grup besar (interior sengaja: tenda, kabin, terowongan; atau grup latar), frame dicek bersih
//   EDGE = figuran di tepi frame pada shot rapat, bukan subjek
const QA_OK={'*':["CAM  in Group@0,0,0", "CAM  in Mesh@0,0,0", "CAM  in tent@-60,0,0", "CHAR char:gi menembus Mesh@0,0,0", "CHAR char:host menembus Group@0,0,0", "CHAR char:nva menembus Mesh@0,0,0", "CHAR char:tech menembus tent@-60,0,0", "PROP Group@0,0,0 × Group@0,0,0", "PROP Group@0,0,0 × Mesh@0,0,0", "PROP Group@0,0,0 × helicopter@-5,8,-5", "PROP Group@0,0,0 × jungleTree@-4,0,-3", "PROP Mesh@0,0,0 × Group@1,0,-2", "PROP tent@-60,0,0 × Group@-60,0,0", "PROP tent@-60,0,0 × reelRecorder@-60,1,0"],
  tape3:["EDGE char:tech"],
  tree1:["EDGE char:gi"]};
// LIGHT_FIX — cahaya terbaca per shot (tools/qa-light.mjs --fix): key = lampu lembut dari kamera, exp = pengali eksposur
const LIGHT_FIX={soul3:{key:2.8,exp:1},tape5:{key:0.8,exp:1},heli2:{key:4.5,exp:1.45}};
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.whoosh(w);S.wail(w+.1,2.4)}],[A('pakai'),(S,w)=>S.wail(w,1.8,.8)],[A('hantu'),(S,w)=>S.pop(w)],[t_hookEnd-.05,(S,w)=>S.whoosh(w)],
  [A('60-an'),(S,w)=>S.timpani(w)],[A('musuhnya'),(S,w)=>S.creak(w,.6)],[A('lalu'),(S,w)=>S.click(w)],[A('ide'),(S,w)=>S.pop(w)],
  [A('arwahnya'),(S,w)=>S.wail(w,2.0,.6)],[A('maka'),(S,w)=>S.click(w)],[A('kaset'),(S,w)=>S.static(w,.5)],[A('gema'),(S,w)=>S.wail(w,1.2,.5)],[A('pulanglah'),(S,w)=>S.wail(w,1.6,.9)],
  [A('ghost'),(S,w)=>S.timpani(w)],[A('malam'),(S,w)=>S.whoosh(w)],[A('kapal'),(S,w)=>S.whoosh(w)],[A('diselundupkan'),(S,w)=>S.click(w)],
  [A('untungnya'),(S,w)=>S.wail(w,1.4,.7)],[A('sialnya'),(S,w)=>S.static(w,.7)],[A('rekaman'),(S,w)=>S.click(w)],[A('bayangkan'),(S,w)=>S.pop(w)],[A('pojok'),(S,w)=>S.pop(w)],
  [A('hasilnya'),(S,w)=>S.pop(w)],[A('tapi',2),(S,w)=>S.whoosh(w)],[A('karena')-.15,(S,w)=>S.whoosh(w)],[A('cerita'),(S,w)=>S.wail(w,1.6,.5)],
  /*explainer-sfx*/...[[A('bayangkan'),(S,w)=>{S.creak(w,.6);S.hum(w+.2,2.2,.35)}],[A('speakernya'),(S,w)=>{S.static(w-.1,.5);S.pop(w)}],[A('hasilnya'),(S,w)=>S.pop(w)]].filter(e=>e[0]>.3),
];
/* ambience beds per location (camera position → set) */
function ambBeds(t){let p;try{p=rig(t).pos}catch(e){return {jungle:.5,night:.45}}if(!p)return {jungle:.5,night:.45};if(p.y>8)return {wind:.45,night:.3};const R=[[PSY,9,{room:.3,hum:.3,jungle:.2,night:.2}],[MUS,12,{room:.5}],[VIL,30,{jungle:.4,night:.35}]];for(const [c,r,b] of R){const dx=p.x-c.x,dz=p.z-c.z;if(dx*dx+dz*dz<r*r)return b}return {jungle:.5,night:.45}}
function ambience(t){const a=ambience0(t)||{};return{...a,beds:{...ambBeds(t),...(a.beds||{})}}}
function ambience0(t){const sid=shotAt(t).id;return{engine:['h1','heli1','heli2'].includes(sid)?.3:(sid==='boat'?.2:0),strain:0}}
//@@UPDATE
  const shS=shotAt(t),ltS=t-shS.t0;WISPS.forEach(w=>w.visible=false);
  spkTree.visible=treeSpk.visible=spkCable.visible=sid!=='h1';
  // mist drift
  MIST.forEach((m,i)=>{m.position.x+=Math.sin(t*.1+i)*.002;m.lookAt(camera.position)});
  // helicopter: hook = low pass toward the camera; heli1/2 = canopy flight
  const hOn=['h1','heli1','heli2'].includes(sid);heli.visible=hOn;
  if(hOn){if(sid==='h1'){const k=seg(t,0,A('pakai'));heli.position.copy(heliHook(t));heli.rotation.set(-.18,-.5,0)}
    else{const h=heliAt(t);heli.position.set(h.x,h.y,h.z);heli.rotation.set(-.12,0,Math.sin(t*.8)*.05)}
    heli.userData.rotor.rotation.y=t*28;heli.userData.tail.rotation.z=t*40;
    const o=heliSpk.getWorldPosition(V(0,0,0)),d=V(0,-.4,1).applyQuaternion(heli.quaternion).normalize();ringFx(t,o,d,4,.9)}
  boat.visible=sid==='boat';if(boat.visible){boat.position.x=-14+ltS*1.2;boat.position.y=-.15+Math.sin(t*1.6)*.05;boat.rotation.z=Math.sin(t*1.2)*.02;ringFx(t,boatSpk.getWorldPosition(V(0,0,0)),V(.2,0,1).normalize(),3,.9)}
  const tSpk=['tree1','tree2','aware1','aware2','scared1','scared2','plead','h2'].includes(sid);
  if(tSpk&&!['tree1','tree2'].includes(sid)||sid==='tree2')ringFx(t,treeSpk.getWorldPosition(V(0,0,0)),V(.6,-.1,.8).normalize(),3,.8);
  // wisps
  if(sid==='h1'){const k=seg(t,0,A('pakai'));wisp(0,P3([-2,3,-3],[1,1.6,4],k),t,1.4);wisp(1,P3([2,4,-6],[-1,2.2,2],k*.8),t,1.1,.6)}
  if(sid==='h2'){wisp(0,P3([4,2.6,-6],[2.6,2.2,-4.6],seg(t,shS.t0,shS.t0+2)),t,.8)}
  if(sid==='plead'||sid==='tape5'){const c=sid==='plead'?V(-1.2,2.0,-2.4):V(PSY.x-.3,1.6,PSY.z+.3);wisp(0,c.clone().add(V(Math.sin(t)*.4,0,0)),t,sid==='plead'?1.1:.6)}
  if(['soul1','soul2','soul3'].includes(sid)){const a=t*.6;wisp(0,V(VIL.x+Math.cos(a)*4,2.2+Math.sin(t*1.3)*.4,VIL.z-2+Math.sin(a)*3),t,1.3)}
  if(sid==='title')for(let i=0;i<4;i++)wisp(i,V(Math.cos(t*.5+i*1.6)*3.2,2+i*.6,-2+Math.sin(t*.5+i*1.6)*1.5),t,1,.55);
  if(['scared1','scared2'].includes(sid))for(let i=0;i<3;i++)wisp(i,V(1.5+Math.cos(t*.8+i*2)*2.6,2.2+i*.3,-7+Math.sin(t*.8+i*2)*1.2),t,.7,.6);
  // incense smoke at the shrine
  const shr=['shrine','soul1'].includes(sid);SMOKE.forEach((m,i)=>{m.visible=shr;if(!shr)return;const ph=(t*.25+i/18)%1;m.position.set(VIL.x+1+Math.sin(ph*9+i)*.08*ph*3,1.6+ph*1.8,VIL.z+2+Math.cos(ph*7+i)*.06);m.scale.setScalar(.6+ph*2.4);m.material.opacity=(1-ph)*.45});
  // recorder reels spin while taping / in the museum
  rec.userData.reels.forEach((r,i)=>r.rotation.y=-t*(i?3.2:4.1));recM.userData.reels.forEach((r,i)=>r.rotation.y=-t*(i?2.2:2.9));
  if(['tape2','tape4'].includes(sid))ringFx(t,V(PSY.x-.3,1.4,PSY.z+.3),V(0,1,.3).normalize(),3,1.1,'#ffe8b8');
  tunnel.userData.lid.rotation.z=sid==='tunnel'?lerp(.05,.7,smoother(seg(t,shS.t0,shS.t0+1))):.5;
  // characters
  [nvaCard,techCard,giCard,...nvaTw].forEach(c=>c.visible=false);
  const put=(c,x,z,st,y=0)=>{c.visible=true;c.position.set(x,y,z);billboardY(c);if(y>-.2)shadowAt(x,z);if(st)redraw(c,{...st,blink:st.blink??blinkAt(t+x)})};
  if(sid==='h2')put(nvaCard,1.2,-3.2,{expr:'shock',armL:[2.5,.4],handL:'open',armR:[.4,.3]});
  if(sid==='tunnel')put(nvaCard,4,3,{expr:'stern',look:-.6},-1.1+smoother(seg(t,shS.t0+.3,shS.t0+1.3))*.75);
  if(sid==='rimba')put(nvaCard,1.6,-1.6,{expr:'stern',look:1,armR:[.3,.2]});
  if(['psy1','psy2','tape1','tape3','tape4'].includes(sid))put(techCard,PSY.x+.7,PSY.z-.5,{expr:sid==='psy2'?'grin':'smirk',talk:sid==='tape3'?+(.3+.6*Math.abs(Math.sin(t*12))).toFixed(1):0,armL:sid==='psy2'?[2.2,2.4]:[1.2,.6],handL:sid==='psy2'?'point':'mitt'});
  if(sid==='tree1'||sid==='tree2')put(giCard,lerp(-2.4,-1.0,seg(t,shS.t0,shS.t1)),-1.4,{expr:'smirk',step:+(Math.sin(t*10)*.8).toFixed(2),armR:[1.4,.5],handR:'fist'});
  if(sid==='scared1'||sid==='scared2'){const w=Math.sin(t*14);put(nvaCard,1.2,-5,{expr:'shock',armL:[2.6+w*.2,.3],armR:[2.6-w*.2,.3],handL:'open',handR:'open',bob:Math.round(Math.abs(w)*-8)});
    put(nvaTw[0],2.6,-5.8);put(nvaTw[1],-.2,-6.2)}
  if(sid==='aware1'||sid==='aware2'){put(nvaCard,-1.2,-4.8,{expr:'deadpan',armR:[2.2,.2],handR:'point',look:-1});put(nvaTw[0],.4,-5.4)}
  // effect cards
  filmCard.visible=qCard.visible=false;
  {const on=sid==='film1'||sid==='film2';SCR.visible=on;if(on){const k=clamp((t-A('bayangkan'))/.5);SCR.scale.set(.85,.85*(backOut(k)||.01),.85);scrBeam.material.opacity=.07*(.8+.2*Math.sin(t*23));const rk=clamp((t-A('speakernya'))/.3);spkRing.visible=rk>0;spkRing.scale.setScalar(Math.max(.01,backOut(rk)*(1+.06*Math.sin(t*9))))}}
  pop3D(Y.qm,t,shS.t0,[.75,2.25,.1],.95,0,sid==='result');pop3D(Y.unp,t,A('terbukti'),[.7,1.25,.3],.22,0,sid==='result');
  // Opa Jenderal
  const showH=HOST_SHOTS.includes(sid);host.visible=showH;hostShadow.visible=showH;
  if(showH){let hp=[-.6,.2],st={expr:'smirk'};
    if(sid==='h3')st={expr:'grin',armL:[1.5,.1],handL:'point',armR:[.25,.2],handR:'baton',look:-.5};
    if(sid==='shrine'){hp=[VIL.x+2.6,VIL.z+3.2];st={expr:'sad',armR:[.25,.2],handR:'baton'}}
    if(sid==='film1')st={expr:'grin',armR:[1.4,.5],handR:'open',armL:[.25,.2],handL:'baton'};
    if(sid==='film2')st={expr:'smirk',armR:[1.8,.1],handR:'point',armL:[.25,.2],handL:'baton'};
    if(sid==='result')st={expr:'worried',armL:[1.3,1.3],handL:'open',armR:[1.3,1.3],handR:'open'};
    if(sid==='final1')st={expr:'stern',armL:[1.45,.1],handL:'point',armR:[.25,.2],handR:'baton'};
    if(sid==='final2')st={expr:'deadpan',armR:[.25,.2],handR:'baton'};
    if(sid==='final3')st={expr:'wink',armR:[1.6,1.6],handR:'fist',armL:[.2,.2]};
    const cont=['film2','final2','final3'].includes(sid);const pop=cont?1:backOut((t-shS.t0)/.3);
    host.scale.setScalar(Math.max(.05,pop));host.position.set(hp[0],0,hp[1]);hostShadow.position.set(hp[0]+.12,.08,hp[1]);hostShadow.scale.set(1.1*pop,.42*pop,1);
    const talk=speaking(t)?+(.25+.75*Math.abs(Math.sin(t*15.7))).toFixed(1):0;
    redraw(host,{...st,talk,blink:blinkAt(t+1.7),bob:Math.round(Math.sin(t*3)*3),wind:+(Math.sin(t*1.7)*.8).toFixed(2)});billboardY(host)}
  // 3D text
  pop3D(Y.y60,t,A('60-an'),[0,9,-10],1.2,0,sid==='y60');
  pop3D(Y.t1,t,A('ghost'),[0,4.7,1],.9,0,sid==='title');pop3D(Y.t2,t,A('nomor'),[0,3.5,1],.7,0,sid==='title');
