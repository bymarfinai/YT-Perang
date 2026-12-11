// 008 — Kryptos: the cipher sculpture whose last answer turned up in an archive box.
//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
window.OPA_KELUAR=true;   // penutup: setelah narasi selesai Opa berjalan keluar frame (bukan hilang)
window.GERAK_CC=true;   // gerak tokoh CozyClay (assets/gerak, tools/cozyclay): jalan, diam, transisi gestur, aksi — harus DI DALAM //@@SET
const NOTXT=()=>{const g=new THREE.Group();g.userData.noFit=1;return g}; /* [uji] teks dibuang demi layar bersih */
CINE={light:{sun:1.6,hemi:.5,fill:.85,el:[12,26],exp:1.1},bloom:{amt:.4,th:1},grade:{split:.5,warm:.5,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.4,cool:.3},flash:'#ffe2b0',noHookFlash:true};
ENVOPT={indoor:[[-60,0,12],[60,0,16],[-60,40,13]],particles:'leaves',birds:3,wind:.8,clouds:false};
TOWN.forEach(o=>o.visible=false);
// ---- courtyard (origin) ----
{makeGround({kind:'grass',amp:1.1,hill:14,pads:[[0,0,30],[-60,0,14],[60,0,18],[-60,40,15]],tufts:1500,rocks:40,seed:8});
  const plaza=mesh(new THREE.PlaneGeometry(26,18).rotateX(-Math.PI/2),M(rep(TX.stone,10,7),'#b9b2a4'),false,true);plaza.position.set(0,.02,2);scene.add(plaza);
  const bld=PK.skyscraper({w:44,d:12,h:16,style:'slab',seed:3});bld.position.set(0,0,-22);scene.add(bld);
  const bld2=PK.skyscraper({w:30,d:14,h:20,style:'slab',seed:4});bld2.rotation.y=Math.PI/2;bld2.position.set(-30,0,-8);scene.add(bld2);
  scatter(PK.jungleTree(7,{leaf:'#5f8f4a',bark:'#6b5a46'}),[[-12,0,8,0,.8],[13,0,7,1,.9],[-16,0,-6,2,.8],[17,0,-7,3,.85],[8,0,14,4,.7],[-9,0,15,5,.75]]);
  const pool=mesh(new THREE.CylinderGeometry(2.6,2.6,.3,28),new THREE.MeshStandardMaterial({color:'#3a7aa0',roughness:.15}));pool.position.set(-7,.15,-4);scene.add(pool);
  const rim=mesh(new THREE.TorusGeometry(2.7,.15,6,28).rotateX(Math.PI/2),M(null,'#9a958c'));rim.position.set(-7,.3,-4);scene.add(rim)}
const kry=PK.cipherSculpture();scene.add(kry);
const kryBase=document.createElement('canvas');kryBase.width=1024;kryBase.height=512;kryBase.getContext('2d').drawImage(kry.userData.canvas,0,0);
let kryKey='';function paintKry(state){const key=JSON.stringify(state);if(key===kryKey)return;kryKey=key;const g=kry.userData.canvas.getContext('2d');g.drawImage(kryBase,0,0);
  ['K1','K2','K3','K4'].forEach((k,i)=>{const st=state[k];if(!st)return;g.fillStyle=st==='ok'?'rgba(80,230,140,.35)':st==='red'?'rgba(255,60,60,.45)':'rgba(255,230,120,.35)';g.fillRect(i*256,0,256,512);
    g.font='900 150px Poppins, Arial';g.lineWidth=14;g.strokeStyle='rgba(255,248,225,.9)';g.strokeText(k,i*256+28,320);g.fillStyle=st==='ok'?'#1e7a3a':st==='red'?'#a01818':'#7a5a10';g.fillText(k,i*256+28,320)});
  kry.userData.tex.needsUpdate=true}
const upL=[[-2.5,.6,3],[2.5,.6,3]].map(([x,y,z])=>{const l=new THREE.SpotLight('#ffe2b0',90,14,.7,.6,1.3);l.position.set(x,y,z);l.target.position.set(x*.4,2.2,0);scene.add(l,l.target);return l});
// ---- codebreakers' room (x=-60) ----
const CB=V(-60,0,0);{const fl=mesh(new THREE.PlaneGeometry(20,20).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#6b5a4a',roughness:.8}),false,true);fl.position.copy(CB).setY(.02);scene.add(fl);
  const wl=mesh(new THREE.BoxGeometry(20,6,.3),new THREE.MeshStandardMaterial({color:'#c9c2b0',roughness:.9}));wl.position.set(CB.x,3,CB.z-3);wl.visible=false;scene.add(wl)}
const board=cardMesh(900,500,2.6,(g,s)=>{g.fillStyle='#24382c';g.fillRect(0,0,900,500);g.lineWidth=18;g.strokeStyle='#6b4a2e';g.strokeRect(0,0,900,500);g.font='700 30px "Courier New", monospace';g.fillStyle='rgba(240,240,230,.85)';
  const A2='OBKRUOXOGHULBSOLIFBBWFLRVQQPRNGKSSOTWTQSJQSSEKZZWATJKLUDIAWINFBNYPVTTMZFPKWGDKZXTJCDIGKUHUAUEKCAR';for(let i=0;i<9;i++)g.fillText(A2.slice(i*9,i*9+24),40,60+i*48);g.strokeStyle='#f2c94c';g.lineWidth=6;g.beginPath();g.arc(640,300,120,0,7);g.stroke();
  g.font='900 120px Poppins, Arial';g.fillStyle='#ff6b5b';g.fillText('?',600,345)});redraw(board,{});board.position.set(CB.x,1.3,CB.z-2.8);scene.add(board);
const desk=new THREE.Group();{const w=new THREE.MeshStandardMaterial({map:rep(TX.wood,1,1),color:'#7a5536',roughness:.8});desk.add(mesh(new THREE.BoxGeometry(3,.1,1.4).translate(0,.95,0),w));[[-1.4,-.6],[1.4,-.6],[-1.4,.6],[1.4,.6]].forEach(([x,z])=>desk.add(mesh(new THREE.BoxGeometry(.08,.95,.08).translate(x,.47,z),w)));
  const pap=new THREE.MeshStandardMaterial({color:'#f4f1ea',roughness:.9});for(let i=0;i<9;i++){const p=mesh(new THREE.BoxGeometry(.3,.005,.42),pap);p.position.set(-1.2+i*.3,1.005+i*.002,(i%3-1)*.3);p.rotation.y=i*.7;desk.add(p)}
  for(let i=0;i<6;i++){const b=mesh(new THREE.IcosahedronGeometry(.08,0),pap);b.position.set(-1+i*.4,1.08,.5);desk.add(b)}const mug=mesh(new THREE.CylinderGeometry(.07,.06,.16,12).translate(1.1,1.08,-.3),new THREE.MeshStandardMaterial({color:'#b3262c'}));desk.add(mug);
  desk.position.set(CB.x,0,CB.z+.5);scene.add(desk)}
const cbLight=new THREE.PointLight('#ffe2a8',50,16,1.4);cbLight.position.set(CB.x,3.5,CB.z+2);scene.add(cbLight);
// ---- archive (x=60) ----
const AR=V(60,0,0);{const fl=mesh(new THREE.PlaneGeometry(30,30).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#8a8478',roughness:.7}),false,true);fl.position.copy(AR).setY(.02);scene.add(fl);
  const wl=mesh(new THREE.BoxGeometry(30,6,.3),new THREE.MeshStandardMaterial({color:'#d8d2c4',roughness:.9}));wl.position.set(AR.x,3,AR.z-10);wl.visible=false;scene.add(wl)}
const shelves=[];for(let r=0;r<4;r++)for(let c=0;c<2;c++){const sh2=PK.archiveShelf({w:4.4,levels:5});sh2.position.set(AR.x-5+c*10,0,AR.z-8+r*2.4);scene.add(sh2);shelves.push(sh2)}
const arTable=new THREE.Group();{const w=new THREE.MeshStandardMaterial({color:'#5a4a3a',roughness:.8});arTable.add(mesh(new THREE.BoxGeometry(2,.08,1).translate(0,.9,0),w));[[-.9,-.4],[.9,-.4],[-.9,.4],[.9,.4]].forEach(([x,z])=>arTable.add(mesh(new THREE.BoxGeometry(.06,.9,.06).translate(x,.45,z),w)));
  const bx=mesh(new THREE.BoxGeometry(.5,.32,.4).translate(0,1.1,0),new THREE.MeshStandardMaterial({color:'#c9b08a',roughness:.85}));arTable.add(bx);const lid=mesh(new THREE.BoxGeometry(.52,.03,.42),new THREE.MeshStandardMaterial({color:'#b89a72'}));lid.position.set(0,1.27,-.2);arTable.add(lid);arTable.userData.lid=lid;
  arTable.position.set(AR.x,0,AR.z+3);scene.add(arTable)}
const glowPaper=new THREE.Mesh(new THREE.PlaneGeometry(.32,.42),new THREE.MeshBasicMaterial({color:'#fff6d0',transparent:true,opacity:.95}));glowPaper.layers.set(L_FX);scene.add(glowPaper);
const glowBall=new THREE.Mesh(new THREE.SphereGeometry(.6,16,12),new THREE.MeshBasicMaterial({color:'#ffe9a0',transparent:true,opacity:.35,depthWrite:false,blending:THREE.AdditiveBlending}));glowBall.layers.set(L_FX);scene.add(glowBall);
const arLight=new THREE.PointLight('#fff0d0',40,20,1.4);arLight.position.set(AR.x,4,AR.z+4);scene.add(arLight);
// sealed doors
const doorsG=new THREE.Group();{const d=new THREE.MeshStandardMaterial({color:'#5a6068',roughness:.5,metalness:.15});[-1,1].forEach(k=>doorsG.add(mesh(new THREE.BoxGeometry(1.8,4,.15).translate(k*.92,2,0),d)));
  const ch=new THREE.MeshStandardMaterial({color:'#8a8f96',roughness:.4,metalness:.3});for(let i=0;i<14;i++){const l=mesh(new THREE.TorusGeometry(.12,.035,6,12),ch);l.position.set(-1.4+i*.21,2.0+Math.sin(i/13*Math.PI)*-.25,.2);l.rotation.y=i%2?Math.PI/2:0;doorsG.add(l)}
  const lock=mesh(new THREE.BoxGeometry(.4,.45,.15).translate(0,1.7,.28),new THREE.MeshStandardMaterial({color:'#c9a03a',roughness:.35,metalness:.3}));doorsG.add(lock);doorsG.add(mesh(new THREE.TorusGeometry(.13,.04,6,14,Math.PI).translate(0,1.95,.28),ch));
  doorsG.position.set(AR.x+12,0,AR.z-9.8);scene.add(doorsG)}
// ---- auction room (x=-60,z=40) ----
/* set dressing (Forma kit): archive cartons stacked on the floor + a trolley-side crate */
[[-1.8,1.6,'kardus',.2],[-2.3,2.1,'kardus',-.3],[-1.95,1.85,'kardus-buka',.9],[2.2,1.8,'kardus',.5],[2.6,1.3,'peti-kecil',-.2],[-6.5,-1.0,'kardus',0],[-6.3,-1.4,'kardus',.4],[6.4,-1.2,'palet',.1],[6.4,-1.2,'kardus',.0]].forEach(([x,z,k,r],i)=>barang(k,{pos:[AR.x+x,k==='kardus'&&i===8?.144:0,AR.z+z],ry:r,seed:500+i}));
const AU=V(-60,0,40);{const fl=mesh(new THREE.PlaneGeometry(24,24).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#5a2a2a',roughness:.7}),false,true);fl.position.copy(AU).setY(.02);scene.add(fl);
  /* pleated velvet curtain behind the rostrum (was a flat blue board) */
  const cg=new THREE.PlaneGeometry(12,5.6,96,1),cp=cg.attributes.position;for(let i=0;i<cp.count;i++){const x=cp.getX(i);cp.setZ(i,Math.sin(x*5.2)*.11+Math.sin(x*1.3)*.05)}cg.computeVertexNormals();
  const dr=mesh(cg,new THREE.MeshStandardMaterial({color:'#6e1c26',roughness:.82,side:THREE.DoubleSide}));dr.position.set(AU.x,2.8,AU.z-3);scene.add(dr);
  const val=mesh(new THREE.PlaneGeometry(12.4,.7,96,1).translate(0,0,0),new THREE.MeshStandardMaterial({color:'#8a2230',roughness:.8,side:THREE.DoubleSide}));val.position.set(AU.x,5.4,AU.z-2.85);scene.add(val);
  const gold=new THREE.MeshStandardMaterial({color:'#c9a03a',roughness:.35,metalness:.15});[-5.9,5.9].forEach(x=>{const tie=mesh(new THREE.TorusGeometry(.22,.05,6,12),gold);tie.position.set(AU.x+x*.92,1.6,AU.z-2.85);scene.add(tie)});
  /* bidders' chairs facing the rostrum, rope stanchions, and the lot on a glass-topped pedestal */
  for(let r=0;r<3;r++)for(let c=0;c<5;c++){const k=formaActor('perabot-kursi',{seed:700+r*5+c});k.position.set(AU.x-3.2+c*1.6+(r%2)*.15,0,AU.z+3.0+r*1.4);k.rotation.y=Math.PI;scene.add(k)}
  [-2.2,2.2].forEach(x=>{const st=new THREE.Group();st.add(mesh(new THREE.CylinderGeometry(.18,.22,.06,14),gold));st.add(mesh(new THREE.CylinderGeometry(.035,.035,1,8).translate(0,.5,0),gold));st.add(mesh(new THREE.SphereGeometry(.06,8,6).translate(0,1.02,0),gold));st.position.set(AU.x+x,0,AU.z+1.6);scene.add(st)});
  {const rope=mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(V(AU.x-2.2,.95,AU.z+1.6),V(AU.x,.55,AU.z+1.6),V(AU.x+2.2,.95,AU.z+1.6)),20,.035,6),new THREE.MeshStandardMaterial({color:'#8a1a22',roughness:.7}));scene.add(rope)}
  {const ped=new THREE.Group();ped.add(mesh(new THREE.BoxGeometry(.7,1.0,.7).translate(0,.5,0),new THREE.MeshStandardMaterial({color:'#e8e2d6',roughness:.6})));ped.add(mesh(new THREE.BoxGeometry(.8,.06,.8).translate(0,1.03,0),gold));
   ped.add(mesh(new THREE.BoxGeometry(.4,.01,.5).rotateX(-.35).translate(0,1.12,0),new THREE.MeshStandardMaterial({color:'#f2ecd8',roughness:.9})));ped.add(mesh(new THREE.BoxGeometry(.66,.42,.66).translate(0,1.27,0),new THREE.MeshStandardMaterial({color:'#cfe6f2',transparent:true,opacity:.18,roughness:.05,depthWrite:false}),false,false));
   ped.position.set(AU.x+2.6,0,AU.z-1.6);scene.add(ped)}}
const lect=mesh(prof([[-.6,0],[.6,0],[.5,1.15],[-.5,1.15]],.6,.03),new THREE.MeshStandardMaterial({map:rep(TX.wood,1,1),color:'#7a5536',roughness:.8}));lect.position.set(AU.x,0,AU.z-1);scene.add(lect);
const CASH=PK.cashBlock();CASH.position.set(AU.x-.22,1.155,AU.z-.85);CASH.rotation.y=.25;scene.add(CASH);CASH.visible=false;
const gav=PK.gavel();gav.position.set(AU.x+.25,1.18,AU.z-.9);gav.scale.setScalar(1.2);scene.add(gav);
const auLight=new THREE.PointLight('#fff1d6',50,18,1.4);auLight.position.set(AU.x,4,AU.z+3);scene.add(auLight);
/* Forma room kit: codebreakers' office, the archive vault, the auction hall */
{const FA=(k,P,x,y,z,ry=0)=>{const a=formaActor(k,{seed:Math.round(P.x+x*7+z)});a.position.set(P.x+x,y,P.z+z);a.rotation.y=ry;scene.add(a);return a};
 FA('ruang-kantor12',CB,0,.025,.15);FA('perabot-lemari-buku',CB,-4.0,0,-2.5);FA('perabot-lemari-buku',CB,3.95,0,-2.5);FA('perabot-arsip',CB,2.95,0,-2.45);FA('perabot-radio',CB,2.95,1.3,-2.45);FA('perabot-jam-dinding',CB,-2.6,2.7,-2.82);
 FA('perabot-lampu-gantung',CB,0,3.4,.5);FA('perabot-kursi',CB,-.8,0,1.4,Math.PI);FA('perabot-kursi',CB,.8,0,1.4,Math.PI);FA('perabot-mesin-tik',CB,-1.0,1.06,.45,0);
 FA('ruang-arsip-besar',AR,0,.025,-1.85);[-8,0,8].forEach(x=>FA('perabot-lampu-gantung',AR,x,5.2,-2));
 FA('ruang-aula-pers',AU,0,.025,3.3);FA('perabot-jam-dinding',AU,4,3.3,-3.05);[-3,0,3].forEach(x=>FA('perabot-lampu-gantung',AU,x,4.6,1));for(let rr=0;rr<2;rr++)for(let i=0;i<4;i++){FA('perabot-kursi',AU,-5.2+i*.7,0,1.8+rr*1.1,Math.PI);FA('perabot-kursi',AU,3.1+i*.7,0,1.8+rr*1.1,Math.PI)}}
// ---- characters + cards ----
const artistC=char3D('artist',1.85),sch1=char3D('scholar',1.8),sch2=char3D('reporter',1.8),cbC=char3D('tech',1.8),auct=char3D('suit',1.85);[artistC,sch1,sch2,cbC,auct].forEach(c=>scene.add(c));
const fans=twins(sch1,4),bidders=twins(sch2,3);
const cwCard=cardMesh(540,540,2.0,(g,s)=>{const k=s.k||0;cardPaper(g,540,540);const N=7,cs=56,ox=74,oy=74;for(let r=0;r<N;r++)for(let c=0;c<N;c++){const blk=(r*3+c*5)%7===0;g.fillStyle=blk?'#1b1519':'#fff';g.fillRect(ox+c*cs,oy+r*cs,cs,cs);g.lineWidth=3;g.strokeStyle='#1b1519';g.strokeRect(ox+c*cs,oy+r*cs,cs,cs)}
  g.font='800 30px Poppins, Arial';g.fillStyle='#1b1519';const fill=Math.round(k*N*N*.6);for(let i=0;i<fill;i++){const r=Math.floor(i/N),c=i%N;if((r*3+c*5)%7)g.fillText('ABCDEFGHIK'[i%10],ox+c*cs+16,oy+r*cs+40)}
  if(s.drawer){g.fillStyle='rgba(251,244,228,.96)';g.fillRect(40,300,460,200);g.lineWidth=8;g.strokeRect(40,300,460,200);g.fillStyle='#8a5a3a';g.fillRect(80,340,380,120);g.strokeRect(80,340,380,120);g.fillStyle='#f3e8cc';g.save();g.translate(270,380);g.rotate(-.08);g.fillRect(-120,-40,240,70);g.strokeRect(-120,-40,240,70);
    g.fillStyle='#b3262c';g.font='900 30px Poppins, Arial';g.textAlign='center';g.fillText('KUNCI JAWABAN',0,6);g.restore()}});
cwCard.visible=false;scene.add(cwCard);
const k5Card=cardMesh(380,380,1.4,(g)=>{g.beginPath();g.roundRect(14,14,352,352,24);g.fillStyle='#1b1519';g.fill();g.fillStyle='#f2c94c';g.font='900 150px Poppins, Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('?',190,200)});k5Card.visible=false;scene.add(k5Card);redraw(k5Card,{});
makeMist([{c:V(0,0,-120),r:[220,50],n:20,s:[30,60],y:[1,6],op:.22},{c:V(0,0,-60),r:[320,280],n:18,s:[60,120],y:[70,110],op:.35,drift:3}],{seed:8});
// ---- analogy in the courtyard: a school desk with the crossword; the teacher's drawer slides open with the answer key ----
const SD=PK.desk();SD.position.set(3.55,0,4.3);SD.rotation.y=-.5;scene.add(SD);SD.visible=false;
const cwPaper=new THREE.Mesh(new THREE.PlaneGeometry(.36,.36).rotateX(-Math.PI/2),cwCard.material);cwPaper.position.set(-.18,.807,.06);cwPaper.rotation.y=.12;SD.add(cwPaper);
const pencil=mesh(new THREE.CylinderGeometry(.006,.006,.17,6).rotateZ(Math.PI/2).rotateY(.6),new THREE.MeshStandardMaterial({color:'#f2c94c'}));pencil.position.set(.05,.812,.12);SD.add(pencil);
const drawer=new THREE.Group();{const w=new THREE.MeshStandardMaterial({map:rep(TX.wood,1,1),color:'#7a5536',roughness:.7});drawer.add(mesh(new THREE.BoxGeometry(.5,.03,.32).translate(0,-.06,0),w));
 [[-.25,0],[.25,0]].forEach(([x])=>drawer.add(mesh(new THREE.BoxGeometry(.02,.12,.32).translate(x,0,0),w)));drawer.add(mesh(new THREE.BoxGeometry(.5,.12,.02).translate(0,0,-.16),w));drawer.add(mesh(new THREE.BoxGeometry(.54,.15,.025).translate(0,0,.17),w));
 drawer.add(mesh(new THREE.BoxGeometry(.08,.02,.02).translate(0,0,.19),new THREE.MeshStandardMaterial({color:'#c9a03a',metalness:.6,roughness:.3})));
 const key=mesh(new THREE.PlaneGeometry(.3,.2).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#fff6d8',toneMapped:false}));key.position.set(0,-.04,0);drawer.add(key)}
drawer.position.set(.25,.68,.05);SD.add(drawer);
const keyGlow=mesh(new THREE.PlaneGeometry(.5,.36).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#ffe58a',transparent:true,opacity:.0,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false}),false,false);keyGlow.position.set(0,-.03,0);keyGlow.layers.set(L_FX);drawer.add(keyGlow);
Object.assign(Y,{key:NOTXT(),k5q:NOTXT(),n35:NOTXT(),y90:NOTXT(),kry:makeYear('KRYPTOS'),k4:NOTXT(),n97:NOTXT(),y25:NOTXT(),y75:NOTXT(),usd:NOTXT(),k5:NOTXT()});
//@@STORY
MUSIC_MODE='spy';PRESET_B='night';
const PROPER=new Set(['jim','sanborn','cia','kryptos','k4','k5','smithsonian','s']);
const FIX={'ka':'K','senborn':'Sanborn','kriptos':'Kryptos','smitsonian':'Smithsonian'};
const t_hookEnd=A('tahun',2);
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "Kode ini tidak terpecahkan selama" → 'terpecahkan' = kry | cerita | whoosh,type | O(Z,[-4,1.4,3.6],[3.6,2.2,3.2],[0,2.2,0]) fov44 | kry | 0.92s
// h1b | "tiga puluh lima tahun..." → 'tahun' = kry | cerita | - | O(Z,[-4,1.4,3.6],[3.6,2.2,3.2],[0,2.2,0]) fov44 | kry | 2.84s
// h2 | "lalu jawabannya ketemu" → 'jawabannya' = ARB | flash-forward | creak,timpani | O(AR,[1.2,1.6,4.4],[1.0,1.55,4.0],[0,1.2,3]) fov38 | ARB | 3.80s
// h3 | "di kardus arsip." → Opa | opa | pop | O(Z,[4.4,1.7,9.6],[4.1,1.7,9.2],[2.4,1.7,5.4]) fov40 | Opa | -
// y90 | "Tahun 1990," → '1990' = kry | cerita | timpani | O(Z,[-14,8,20],[-11,7,17],[0,4,-4]) fov48 | kry | 6.20s
// artist | "seniman Jim Senborn memasang" → 'senborn' = artistC | cerita | - | O(Z,[5.9,1.6,8.2],[5.5,1.6,7.8],[3.4,1.4,3.6]) fov40 | artistC | 8.60s
// sc1 | "patung tembaga berbentuk huruf S di" → 'patung' = kry | glide | clang | O(Z,[-6,1.2,6],[-5,1.4,5.4],[0,2,0]) fov44 | kry | 9.56s
// sc2 | "halaman markas Si Ai Ei." → 'markas' = BX([-22,0,-28],[22,16,-… | cerita | - | O(Z,[10,9,22],[8,8,20],[0,4,-10]) fov48 | BX([-22,0,-28],[22,16,-… | 11.88s
// name | "Namanya Kriptos." → 'kriptos' = Y.kry | glide | - | O(Z,[0,2,9],[0,2.2,8],[0,3.4,0]) fov46 | Y.kry | 13.88s
// letters | "Permukaannya dipenuhi ratusan huruf acak," → 'ratusan' = kry | cerita | type | O(Z,[-1.2,2.4,2.2],[1.0,2.5,2.0],[0,2.4,0]) fov34 | kry | 15.92s
// parts | "terbagi empat bagian sandi." → 'bagian' = kry | cerita | beep | O(Z,[0,2.2,7],[0,2.2,6.4],[0,2.1,0]) fov44 | kry | 18.04s
// solved1 | "Tahun 90-an, tiga bagian pertama" → 'pertama' = kry | glide | - | O(Z,[-2,2.2,6.4],[-1.6,2.2,6.0],[-.6,2.1,0]) fov42 | kry | 20.92s
// solved2 | "berhasil dipecahkan." → 'dipecahkan' = cbC | cerita | beep | O(CB,[2.4,1.7,5],[2.2,1.7,4.6],[0,1.5,1]) fov42 | cbC | 21.96s
// k4 | "Tapi bagian keempat, Ka empat," → 'keempat' = kry | cerita | beep | O(Z,[3.2,2.4,3.6],[2.9,2.4,3.3],[2.4,2.2,0]) fov36 | kry | 23.36s
// n97 | "cuma sembilan puluh tujuh huruf..." → 'sembilan' = kry | glide | pop | O(Z,[3.8,2.6,5],[3.6,2.6,4.6],[2.4,2.6,0]) fov42 | kry | 25.12s
// none | "dan tak ada yang bisa." → 'bisa' = cbC | cerita | - | O(CB,[1.6,1.6,4],[1.5,1.6,3.6],[0,1.4,.6]) fov38 | cbC | 27.43s
// try1 | "Ahli sandi, agen intelijen," → 'ahli' = sch1,cbC | glide | - | O(CB,[-3,2.2,5],[-2.6,2.2,4.6],[0,1.4,-1.4]) fov44 | sch1,cbC | 27.96s
// fans | "sampai ribuan penggemar teka-teki mencoba." → 'penggemar' = BX([-3.5,0,5.5],[3.5,1.… | cerita | - | O(Z,[0,3.4,14],[0,3,12],[0,1.6,4]) fov48 | BX([-3.5,0,5.5],[3.5,1.… | 30.84s
// fail | "Semua gagal." → 'gagal' = cbC | cerita | thud | O(CB,[0,3.0,5.8],[0,2.9,5.4],[0,.95,1.3]) fov40 | cbC | 33.16s
// y25 | "Tahun 2025," → '2025' = BX([AU.x-2,0,AU.z-2.5],… | cerita | timpani | O(AU,[0,2.2,9],[0,2.2,8],[0,3,0]) fov46 | BX([AU.x-2,0,AU.z-2.5],… | 34.36s
// plan | "Senborn mau melelang jawabannya." → 'melelang' = auct | glide | - | O(AU,[2.4,1.7,5],[2.2,1.7,4.6],[0,1.6,-1]) fov40 | auct | 36.28s
// research | "Lalu dua peneliti membuka arsip" → 'peneliti' = BX([AR.x-2,0,AR.z-2],[A… | cerita | creak | O(AR,[4,1.7,8],[3.6,1.7,7.4],[0,1.5,2]) fov44 | BX([AR.x-2,0,AR.z-2],[A… | 38.36s
// museum | "sang seniman di museum Smitsonian." → 'smitsonian' = BX([AR.x-2,0,AR.z-10],[… | glide | - | O(AR,[-9,2.6,6],[-8,2.6,5],[2,1.6,-6]) fov46 | BX([AR.x-2,0,AR.z-10],[… | 40.84s
// found1 | "Untungnya buat mereka," → 'untungnya' = BX([AR.x-1.5,0,AR.z+2.5… | cerita | - | O(AR,[2.6,1.9,7.4],[2.4,1.9,7.0],[0,1.3,3.4]) fov38 | BX([AR.x-1.5,0,AR.z+2.5… | 41.84s
// found2 | "teks asli Ka empat terselip di sana." → 'terselip' = ARB | glide | timpani | O(AR,[.9,2.1,5.0],[.8,2.05,4.7],[0,1.4,3]) fov34 | ARB | 44.28s
// sial | "Sialnya buat Senborn..." → Opa | opa | whoosh | O(AU,[2.6,1.7,6.6],[2.4,1.7,6.2],[.6,1.6,2.6]) fov42 | Opa | -
// leak | "rahasianya ketahuan sebelum lelang." → 'ketahuan' = BX([AR.x-1.5,.5,AR.z+1.… | cerita | - | O(AR,[3,3.2,7],[2.6,3.4,6.4],[0,2.2,3]) fov44 | BX([AR.x-1.5,.5,AR.z+1.… | 47.64s
// seal | "Arsip itu langsung disegel sampai" → 'disegel' = BX([AR.x+11,1,AR.z-10.5… | glide | clang,thud | O(AR,[12,1.6,-4.6],[12,1.7,-5.2],[12,2,-9.8]) fov42 | BX([AR.x+11,1,AR.z-10.5… | 50.16s
// y75 | "tahun 2075." → '2075' = BX([AR.x+11,1,AR.z-10.5… | cerita | timpani | O(AR,[12,2.2,-2],[12,2.4,-2.8],[12,3.2,-9.8]) fov46 | BX([AR.x+11,1,AR.z-10.5… | 51.24s
// cw1 | "Bayangkan begadang mengerjakan teka-teki sila…" → Opa | opa | pop,pen | O(Z,[4.2,1.9,10.4],[4.1,1.85,9.9],[3.15,1.3,4.9] fov44 | Opa | -
// cw2 | "lalu kunci jawabannya ada di laci meja guru." → Opa | opa | creak | A('laci')-.5,A('laci')+.4)) fov40 | Opa | -
// auction | "Lelangnya tetap jalan, laku" → 'lelangnya' = auct | cerita | thud,clang | O(AU,[1.6,1.6,3.4],[1.5,1.6,3.0],[.3,1.3,-.9]) fov38 | auct | 58.52s
// usd | "hampir satu juta dolar." → 'juta' = auct | glide | timpani | O(AU,[0,2.4,9],[0,2.6,8],[0,3.2,0]) fov46 | auct | 61.08s
// k5 | "Dan masih ada Ka lima, yang belum pernah dium…" → 'lima' = kry | cerita | wail,whoosh | O(Z,[-2,2.0,8],[-1.8,2.0,7.4],[0,2.2,0]) fov44 | kry | 62.68s
// final1 | "Karena kadang, kode paling" → Opa | opa · glide | - | O(Z,[4.4,1.7,9.6],[4.1,1.7,9.2],[2.4,1.6,5.4]) fov40 | Opa | -
// final2 | "kuat... kalah oleh" → Opa | opa | - | O(Z,[3.6,1.8,8.4],[3.5,1.8,8.1],[2.4,1.8,5.4]) fov36 | Opa | -
// final3 | "kertas yang lupa dibuang." → Opa | opa | - | HOSTCAM (Opa) | Opa | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[[0,'h1'],[A('tiga',1),'h1b'],[A('lalu',1),'h2'],[A('di',1),'h3'],
  [A('tahun',2),'y90'],[A('seniman',1),'artist'],[A('patung'),'sc1'],[A('halaman'),'sc2'],[A('namanya'),'name'],[A('permukaannya'),'letters'],[A('terbagi'),'parts'],
  [A('tahun',3),'solved1'],[A('berhasil'),'solved2'],[A('tapi'),'k4'],[A('cuma'),'n97'],[A('dan',1),'none'],[A('ahli'),'try1'],[A('sampai',1),'fans'],[A('semua'),'fail'],
  [A('tahun',4),'y25'],[A('sanborn',2),'plan'],[A('lalu',2),'research'],[A('sang'),'museum'],[A('untungnya'),'found1'],[A('teks'),'found2'],
  [A('sialnya'),'sial'],[A('rahasianya'),'leak'],[A('arsip',3),'seal'],[A('tahun',5),'y75'],[A('bayangkan'),'cw1'],[A('lalu',3),'cw2'],
  [A('lelangnya'),'auction'],[A('hampir'),'usd'],[A('dan',2),'k5'],[A('karena'),'final1'],[A('kuat'),'final2'],[A('kertas'),'final3'],[END+5,'end']];
const BASE={h1b:'h1'},B=id=>BASE[id]||id;
const FLASH_FWD=['h2']; // hook = klimaks: jawaban K4 di kardus arsip
const HOST_SHOTS=['h3','sial','cw1','cw2','final1','final2','final3'];
const GLIDE={sc1:0.8,name:0.8,solved1:0.8,n97:0.8,try1:0.8,plan:0.8,museum:0.8,found2:0.8,seal:0.8,usd:0.8,final1:0.8};
CAP_HIDE.push([A('kryptos'),A('kryptos',1,true)],[A('ka',1),A('empat',2,true)]);
const DIPS=[[A('tahun',2),'#0b0d14',.25],[A('tahun',4),'#000000',.25]];
const IRIS=[[A('bayangkan'),.5],[A('karena'),.5]];
const FLASHES=[];
const IMPACTS=[[.05,.04],[A('lalu',1)+.3,.07],[A('di',1),.05],[t_hookEnd,.04],[A('kryptos'),.06],[A('ka',1),.06],[A('gagal'),.06],[A('disegel'),.08],[A('lelangnya')+.3,.07],[A('ka',3),.05]];
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),g=smoother(clamp(lt/1.0)),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:0,pb:'night',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],a[1],o.z+a[2]],[o.x+b[0],b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],l[1],o.z+l[2])};const Z=V(0,0,0);
  switch(B(s.id)){
    case 'h1': O(Z,[-4,1.4,3.6],[3.6,2.2,3.2],[0,2.2,0]);r.preset=1;r.fov=44;r.creep=0;break;
    case 'h2': O(AR,[1.2,1.6,4.4],[1.0,1.55,4.0],[0,1.2,3]);r.preset=0;r.fov=38;r.dof=.5;r.focus=V(AR.x,1.2,3);break;
    case 'h3': O(Z,[4.4,1.7,9.6],[4.1,1.7,9.2],[2.4,1.7,5.4]);r.preset=1;r.fov=40;r.dof=.5;r.focus=V(2.4,1.5,5.4);break;
    case 'y90': O(Z,[-14,8,20],[-11,7,17],[0,4,-4]);r.fov=48;r.creep=0;break;
    case 'artist': O(Z,[5.9,1.6,8.2],[5.5,1.6,7.8],[3.4,1.4,3.6]);r.fov=40;r.dof=.4;r.focus=V(3.4,1.4,3.6);break;
    case 'sc1': O(Z,[-6,1.2,6],[-5,1.4,5.4],[0,2,0]);r.fov=44;break;
    case 'sc2': O(Z,[10,9,22],[8,8,20],[0,4,-10]);r.fov=48;break;
    case 'name': O(Z,[0,2,9],[0,2.2,8],[0,3.4,0]);r.fov=46;break;
    case 'letters': O(Z,[-1.2,2.4,2.2],[1.0,2.5,2.0],[0,2.4,0]);r.fov=34;r.creep=0;break;
    case 'parts': O(Z,[0,2.2,7],[0,2.2,6.4],[0,2.1,0]);r.fov=44;break;
    case 'solved1': O(Z,[-2,2.2,6.4],[-1.6,2.2,6.0],[-.6,2.1,0]);r.fov=42;break;
    case 'solved2': O(CB,[2.4,1.7,5],[2.2,1.7,4.6],[0,1.5,1]);r.fov=42;break;
    case 'k4': O(Z,[3.2,2.4,3.6],[2.9,2.4,3.3],[2.4,2.2,0]);r.fov=36;r.creep=.005;break;
    case 'n97': O(Z,[3.8,2.6,5],[3.6,2.6,4.6],[2.4,2.6,0]);r.fov=42;break;
    case 'none': O(CB,[1.6,1.6,4],[1.5,1.6,3.6],[0,1.4,.6]);r.fov=38;r.dof=.4;r.focus=V(CB.x,1.4,.6);break;
    case 'try1': O(CB,[-3,2.2,5],[-2.6,2.2,4.6],[0,1.4,-1.4]);r.fov=44;break;
    case 'fans': O(Z,[0,3.4,14],[0,3,12],[0,1.6,4]);r.fov=48;r.preset=.3;break;
    case 'fail': O(CB,[0,3.0,5.8],[0,2.9,5.4],[0,.95,1.3]);r.fov=40;r.roll=-5;break;
    case 'y25': O(AU,[0,2.2,9],[0,2.2,8],[0,3,0]);r.preset=0;r.fov=46;break;
    case 'plan': O(AU,[2.4,1.7,5],[2.2,1.7,4.6],[0,1.6,-1]);r.preset=0;r.fov=40;break;
    case 'research': O(AR,[4,1.7,8],[3.6,1.7,7.4],[0,1.5,2]);r.preset=0;r.fov=44;break;
    case 'museum': O(AR,[-9,2.6,6],[-8,2.6,5],[2,1.6,-6]);r.preset=0;r.fov=46;break;
    case 'found1': O(AR,[2.6,1.9,7.4],[2.4,1.9,7.0],[0,1.3,3.4]);r.preset=0;r.fov=38;break;
    case 'found2': O(AR,[.9,2.1,5.0],[.8,2.05,4.7],[0,1.4,3]);r.preset=0;r.fov=34;r.creep=.005;break;
    case 'sial': O(AU,[2.6,1.7,6.6],[2.4,1.7,6.2],[.6,1.6,2.6]);r.preset=0;r.fov=42;break;
    case 'leak': O(AR,[3,3.2,7],[2.6,3.4,6.4],[0,2.2,3]);r.preset=0;r.fov=44;r.roll=-4;break;
    case 'seal': O(AR,[12,1.6,-4.6],[12,1.7,-5.2],[12,2,-9.8]);r.preset=0;r.fov=42;r.creep=.005;break;
    case 'y75': O(AR,[12,2.2,-2],[12,2.4,-2.8],[12,3.2,-9.8]);r.preset=0;r.fov=46;break;
    case 'cw1': O(Z,[4.2,1.9,10.4],[4.1,1.85,9.9],[3.15,1.3,4.9]);r.preset=.3;r.fov=44;break;   /* Opa + the school desk */
    case 'cw2': {const k=smoother(seg(t,A('laci')-.5,A('laci')+.4));const L=SD.localToWorld(V(.05,.75,.1));r.look=L.clone().lerp(SD.localToWorld(V(.25,.62,.35)),k);r.pos=L.clone().add(V(.55,1.0,1.15)).lerp(SD.localToWorld(V(.6,1.35,1.15)),k);r.preset=.3;r.fov=40;r.creep=0}break;   /* paper → drawer */
    case 'auction': O(AU,[1.6,1.6,3.4],[1.5,1.6,3.0],[.3,1.3,-.9]);r.preset=0;r.fov=38;break;
    case 'usd': {const k=smoother(sp);O(AU,[.5,1.52,.75],[.38,1.47,.48],[-.22,1.24,-.86]);r.preset=0;r.fov=44;r.focus=V(AU.x-.2,1.2,AU.z-.85);r.fstop=2.8}break;
    case 'k5': O(Z,[-2,2.0,8],[-1.8,2.0,7.4],[0,2.2,0]);r.preset=1;r.fov=44;break;
    case 'final1': O(Z,[4.4,1.7,9.6],[4.1,1.7,9.2],[2.4,1.6,5.4]);r.preset=1;r.fov=40;r.dof=.5;r.focus=V(2.4,1.5,5.4);break;
    case 'final2': O(Z,[3.6,1.8,8.4],[3.5,1.8,8.1],[2.4,1.8,5.4]);r.preset=1;r.fov=36;r.creep=.004;break;
    default: O(Z,[4.4,1.8,9.6],[6,3.5,14],[1.2,2,2]);r.preset=1;r.fov=44;r.creep=0;
  }
  if(s.id==='h1b'){r.pos=P3([1.6,2.6,4.2],[1.2,2.5,3.6],sp);r.look=V(0,2.4,0);r.fov=40}
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}

// Narasi → Layar (STANDAR 001)
const BX=(a,b)=>()=>[a,b],ARB=BX([AR.x-.7,.7,AR.z+2.3],[AR.x+.7,1.7,AR.z+3.7]);
const SUBJ={
  h1:{say:'terpecahkan',at:subjBox(kry)}, h1b:{say:'tahun',at:subjBox(kry)}, h2:{say:'jawabannya',at:ARB}, y90:{say:'1990',at:subjBox(kry)}, artist:{say:'senborn',at:subjBox(artistC)},
  sc1:{say:'patung',at:subjBox(kry)}, sc2:{say:'markas',at:BX([-22,0,-28],[22,16,-16])}, name:{say:'kriptos',at:subjBox(Y.kry)}, letters:{say:'ratusan',at:subjBox(kry)}, parts:{say:'bagian',at:subjBox(kry)},
  solved1:{say:'pertama',at:subjBox(kry)}, solved2:{say:'dipecahkan',at:subjBox(cbC)}, k4:{say:'keempat',at:subjBox(kry)}, n97:{say:'sembilan',at:subjBox(kry)}, none:{say:'bisa',at:subjBox(cbC)},
  try1:{say:'ahli',at:subjBox(sch1,cbC)}, fans:{say:'penggemar',at:BX([-3.5,0,5.5],[3.5,1.9,7.5])}, fail:{say:'gagal',at:subjBox(cbC)}, y25:{say:'2025',at:BX([AU.x-2,0,AU.z-2.5],[AU.x+2,2.5,AU.z])}, plan:{say:'melelang',at:subjBox(auct)},
  research:{say:'peneliti',at:BX([AR.x-2,0,AR.z-2],[AR.x+2,2.4,AR.z+3])}, museum:{say:'smitsonian',at:BX([AR.x-2,0,AR.z-10],[AR.x+6,2.6,AR.z-4])}, found1:{say:'untungnya',at:BX([AR.x-1.5,0,AR.z+2.5],[AR.x+1.5,2,AR.z+4.5])}, found2:{say:'terselip',at:ARB},
  leak:{say:'ketahuan',at:BX([AR.x-1.5,.5,AR.z+1.5],[AR.x+1.5,2.5,AR.z+4.5])}, seal:{say:'disegel',at:BX([AR.x+11,1,AR.z-10.5],[AR.x+13,3,AR.z-9])}, y75:{say:'2075',at:BX([AR.x+11,1,AR.z-10.5],[AR.x+13,3,AR.z-9])},
  auction:{say:'lelangnya',at:subjBox(auct)}, usd:{say:'juta',at:subjBox(auct)}, k5:{say:'lima',n:2,at:subjBox(kry)},
};
// QA_OK — ditinjau 6 Des 2026 (contact sheet + frame CAM): temuan qa-clip ini sengaja/positif palsu.
//   PROP/CHAR = kotak-batas grup yang bertumpuk (deret kendaraan, bangunan latar, benda di dalam tenda/ruang, benda parkir di y −200)
//   CAM = kamera di dalam kotak-batas grup besar (interior sengaja: tenda, kabin, terowongan; atau grup latar), frame dicek bersih
//   EDGE = figuran di tepi frame pada shot rapat, bukan subjek
const QA_OK={'*':["PROP Group@0,0,0 × cipherSculpture@0,0,0", "PROP Group@58,0,2 × Group@58,0,2", "PROP Mesh@-7,0,-4 × Mesh@-7,0,-4", "PROP archiveShelf@55,0,-1 × Group@54,0,-1"],
  found1:["EDGE char:scholar"],
  try1:["EDGE char:tech"]};
// LIGHT_FIX — cahaya terbaca per shot (tools/qa-light.mjs --fix): key = lampu lembut dari kamera, exp = pengali eksposur
const LIGHT_FIX={y25:{key:1.4,exp:1},seal:{key:0.8,exp:1},y75:{key:0.8,exp:1}};
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.whoosh(w);S.type(w+.2,10)}],[A('lalu',1)+.3,(S,w)=>{S.creak(w,.5);S.timpani(w+.2)}],[A('di',1),(S,w)=>S.pop(w)],[t_hookEnd-.05,(S,w)=>S.whoosh(w)],[A('1990'),(S,w)=>S.timpani(w)],
  [A('patung'),(S,w)=>S.clang(w,600,.4)],[A('kryptos'),(S,w)=>S.timpani(w)],[A('acak'),(S,w)=>S.type(w,8)],[A('empat'),(S,w)=>{S.beep(w,900);S.beep(w+.15,1100);S.beep(w+.3,1300);S.beep(w+.45,800)}],
  [A('berhasil'),(S,w)=>{S.beep(w,1500);S.beep(w+.2,1800)}],[A('ka',1),(S,w)=>S.beep(w,300,1.2)],[A('tujuh'),(S,w)=>S.pop(w)],[A('gagal'),(S,w)=>S.thud(w,.7)],
  [A('2025'),(S,w)=>S.timpani(w)],[A('membuka'),(S,w)=>S.creak(w,.6)],[A('terselip'),(S,w)=>S.timpani(w)],[A('sialnya'),(S,w)=>S.whoosh(w)],[A('disegel'),(S,w)=>{S.clang(w,300,1);S.thud(w,.8)}],[A('2075'),(S,w)=>S.timpani(w)],
  [A('bayangkan'),(S,w)=>S.pop(w)],[A('laci'),(S,w)=>S.creak(w,.4)],[A('lelangnya')+.3,(S,w)=>{S.thud(w,.9);S.clang(w,900,.4)}],[A('hampir'),(S,w)=>S.timpani(w)],[A('ka',3),(S,w)=>S.wail(w,1.2,.3)],[A('karena')-.15,(S,w)=>S.whoosh(w)],
  /*explainer-sfx*/...[[A('bayangkan')+.3,(S,w)=>S.pen(w,1.6,.6)],[A('laci')-.3,(S,w)=>{S.scrape(w,.5);S.pop(w+.5,.7)}]].filter(e=>e[0]>.3),
];
/* ambience beds per location (camera position → set) */
function ambBeds(t){let p;try{p=rig(t).pos}catch(e){return {city:.3,birds:.25,wind:.2}}if(!p)return {city:.3,birds:.25,wind:.2};if(p.y>40)return {wind:.4};const R=[[CB,12,{room:.35,typing:.3,clock:.2}],[AR,16,{room:.4,hum:.2}],[AU,13,{room:.3,crowd:.35}]];for(const [c,r,b] of R){const dx=p.x-c.x,dz=p.z-c.z;if(dx*dx+dz*dz<r*r)return b}return {city:.3,birds:.25,wind:.2}}
function ambience(t){const a=ambience0(t)||{};return{...a,beds:{...ambBeds(t),...(a.beds||{})}}}
function ambience0(t){return{engine:0,strain:0}}
//@@UPDATE
  const bid=B(sid);
  const shS=shotAt(t),ltS=t-shS.t0;
  // sculpture overlay state
  const kst={};if(['parts'].includes(bid)){kst.K1='hi';kst.K2='hi';kst.K3='hi';kst.K4='hi'}
  if(['solved1','k4','n97'].includes(bid)){kst.K1='ok';kst.K2='ok';kst.K3='ok'}if(['k4','n97','k5'].includes(bid))kst.K4='red';paintKry(kst);
  upL.forEach(l=>l.visible=camera.position.distanceTo(V(0,2,0))<30);
  // archive box + glow
  const open=['h2','found1','found2','leak'].includes(bid)||(bid==='research'&&false);arTable.userData.lid.rotation.x=open?-1.6:0;arTable.userData.lid.position.y=open?1.45:1.27;
  glowPaper.visible=glowBall.visible=['h2','found2','leak'].includes(bid);if(glowPaper.visible){const k=bid==='leak'?seg(t,shS.t0,shS.t1):smoother(seg(t,shS.t0+.2,shS.t0+1.2));glowPaper.position.set(AR.x+Math.sin(t)*.05*k,1.3+k*(bid==='leak'?2.2:.5),AR.z+3);glowPaper.rotation.set(-.4+k*.3,t*.6*k,0);glowBall.position.copy(glowPaper.position);glowBall.scale.setScalar(.6+Math.sin(t*6)*.08)}
  // gavel bang
  gav.userData.head.rotation.x=bid==='auction'?(-.9*Math.max(0,Math.sin(clamp((t-A('lelangnya'))*3)*Math.PI))):0;
  // characters
  [artistC,sch1,sch2,cbC,auct,...fans,...bidders].forEach(c=>c.visible=false);
  const put=(c,x,z,st)=>{c.visible=true;c.position.set(x,0,z);billboardY(c);shadowAt(x,z);if(st)redraw(c,{...st,blink:st.blink??blinkAt(t+x)})};
  if(bid==='artist')put(artistC,3.4,3.6,{expr:'smirk',armR:[1.6,.4],handR:'brush',armL:[1.2,.6],handL:'open'});
  if(bid==='sial')put(artistC,AU.x+.6,AU.z+2.6,{expr:'shock',armL:[2.6,.3],armR:[2.6,.3],handL:'open',handR:'open'});
  if(['solved2','none','try1','fail'].includes(bid)){const st=bid==='solved2'?{expr:'grin',armL:[2.6,1.8],armR:[2.6,1.8],handL:'fist',handR:'fist'}:bid==='none'?{expr:'worried',armL:[2.4,2.6],armR:[2.4,2.6]}:bid==='fail'?{expr:'sad',armL:[.3,.2],armR:[.3,.2]}:{expr:'stern',armR:[1.6,.6],handR:'point'};put(cbC,CB.x,CB.z+1.6,st);
    if(bid==='try1'||bid==='fail')put(sch1,CB.x-1.9,CB.z+1.7,{expr:bid==='fail'?'sad':'stern',armL:[1.4,1.4],look:1})}
  if(bid==='fans'){[[-3,6],[-1.4,7],[0,6.2],[1.6,7.2],[3.2,6.4]].forEach(([x,z],i)=>{const c=i?fans[i-1]:sch1;if(c)put(c,x,z,i?null:{expr:'worried',armL:[2.4,2.6],armR:[2.4,2.6]})})}
  if(['research','museum','found1'].includes(bid)){put(sch1,AR.x-(bid==='research'?lerp(4,.8,seg(t,shS.t0,shS.t1)):.8),AR.z+3.8,{expr:bid==='found1'?'shock':'smirk',armR:[1.4,.5],handR:'point'});put(sch2,AR.x+(bid==='research'?lerp(-3,1,seg(t,shS.t0,shS.t1)):1.0),AR.z+4.0,{expr:bid==='found1'?'grin':'neutral',armL:[1.2,.6],handL:'open'})}
  if(['plan','auction','usd'].includes(bid)){put(auct,AU.x-.2,AU.z-1.5,{expr:bid==='auction'?'grin':'smirk',talk:speaking(t)?+(.3+.6*Math.abs(Math.sin(t*13))).toFixed(1):0,armR:[1.2,.5],handR:'point'});
    if(bid!=='plan')[[-2.4,3],[-.6,3.6],[1.4,3.4]].forEach(([x,z],i)=>{const c=bidders[i];put(c,AU.x+x,AU.z+z)})}
  // cards
  {const on=bid==='cw1'||bid==='cw2';SD.visible=on;if(on){SD.scale.setScalar(Math.max(.01,backOut(clamp((t-A('bayangkan'))/.3))));redraw(cwCard,{k:+seg(t,A('bayangkan'),A('lalu',3)).toFixed(2)});pencil.position.x=.05+Math.sin(t*14)*.02*(t<A('lalu',3)?1:0);
     const dk=smoother(seg(t,A('laci')-.3,A('laci')+.3));drawer.position.z=.05+dk*.3;keyGlow.material.opacity=.55*dk*(.8+.2*Math.sin(t*6))}
   pop3D(Y.key,t,A('laci')+.2,SD.localToWorld(V(.25,1.0,.4)).toArray(),.06,-.5,bid==='cw2')}
  cwCard.visible=false;if(0){cwCard.position.set(3.4,1.3,4.8);billboardY(cwCard);popCard(cwCard,t,A('bayangkan'));redraw(cwCard,{k:+seg(t,A('bayangkan'),A('lalu',3)).toFixed(2),drawer:bid==='cw2'&&t>A('laci')-.2})}
  Y.k5q.visible=false;
  k5Card.visible=false;if(0){k5Card.position.set(-.8,1.5,3.2);billboardY(k5Card);popCard(k5Card,t,A('masih'),.65)}
  // Opa
  const showH=HOST_SHOTS.includes(sid);host.visible=showH;hostShadow.visible=showH;
  if(showH){let hp=[2.4,5.4],st={expr:'smirk'};
    if(bid==='h3')st={expr:'grin',armL:[1.5,.1],handL:'point',armR:[.25,.2],handR:'baton',look:-.5};
    if(bid==='sial'){hp=[AU.x+2.2,AU.z+2.2];st={expr:'deadpan',armR:[.25,.2],handR:'baton',look:-1}}
    if(bid==='cw1')st={expr:'grin',armR:[1.4,.5],handR:'open',armL:[.25,.2],handL:'baton'};
    if(bid==='cw2')st={expr:'smirk',armR:[1.8,.1],handR:'point',armL:[.25,.2],handL:'baton'};
    if(bid==='final1')st={expr:'smirk',armL:[1.45,.1],handL:'point',armR:[.25,.2],handR:'baton'};
    if(bid==='final2')st={expr:'deadpan',armR:[.25,.2],handR:'baton'};
    if(bid==='final3')st={expr:'wink',armR:[1.6,1.6],handR:'fist',armL:[.2,.2]};
    const cont=['cw2','final2','final3'].includes(bid);const pop=cont?1:backOut((t-shS.t0)/.3);
    host.scale.setScalar(Math.max(.05,pop));host.position.set(hp[0],0,hp[1]);hostShadow.position.set(hp[0]+.12,.08,hp[1]);hostShadow.scale.set(1.1*pop,.42*pop,1);
    const talk=speaking(t)?+(.25+.75*Math.abs(Math.sin(t*15.7))).toFixed(1):0;
    redraw(host,{...st,talk,blink:blinkAt(t+1.7),bob:Math.round(Math.sin(t*3)*3),wind:+(Math.sin(t*1.7)*.8).toFixed(2)});billboardY(host)}
  // 3D text
  pop3D(Y.n35,t,A('tiga'),[0,5.6,1],1.2,0,bid==='h1');
  pop3D(Y.y90,t,A('1990'),[0,8,-4],2.2,0,bid==='y90');
  pop3D(Y.kry,t,A('kryptos'),[0,5.4,0],1.4,0,bid==='name');
  pop3D(Y.k4,t,A('ka',1),[2.4,4.2,2.4],.5,0,bid==='k4');
  pop3D(Y.n97,t,A('sembilan'),[2.3,3.5,1.4],.9,0,bid==='n97');
  pop3D(Y.y25,t,A('2025'),[AU.x,4.6,AU.z-1],1.4,0,bid==='y25');
  pop3D(Y.y75,t,A('2075'),[AR.x+12,5.0,AR.z-9.4],1.2,0,bid==='y75');
  CASH.visible=bid==='usd';if(CASH.visible)CASH.userData.setN(96*smoother(seg(t,A('hampir')+.05,A('dolar')+.25)));
  pop3D(Y.usd,t,A('hampir'),[AU.x,4.4,AU.z-1],1.4,0,bid==='usd');
  pop3D(Y.k5,t,A('ka',3),[0,4.6,1],1.0,0,bid==='k5');
