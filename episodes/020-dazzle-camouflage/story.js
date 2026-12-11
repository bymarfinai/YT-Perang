// STANDAR 819: semua tokoh 3D (versi C), termasuk Opa — diambil dari uji 820 (9 Des 2026)
// 020 — Dazzle camouflage (1917): paint ships to confuse, not to hide.
//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
window.OPA_KELUAR=true;   // penutup: setelah narasi selesai Opa berjalan keluar frame (bukan hilang)
window.GERAK_CC=true;   // gerak tokoh CozyClay (assets/gerak, tools/cozyclay): jalan, diam, transisi gestur, aksi — harus DI DALAM //@@SET
const NOTXT=()=>{const g=new THREE.Group();g.userData.noFit=1;return g}; /* [uji] teks dibuang demi layar bersih */
CINE={light:{sun:1.6,hemi:.5,fill:.85,el:[10,22],exp:1.1},bloom:{amt:.45,th:1},grade:{split:.5,warm:.5,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.6,cool:.4},flash:'#ffe2b0',noHookFlash:true};
ENVOPT={particles:'dust',birds:5,wind:1,indoor:[[-40,0,9]],clouds:false};
TOWN.forEach(o=>o.visible=false);
makeGround({kind:'sand',amp:.8,hill:16,pads:[[0,0,24],[-40,0,12]],tufts:500,rocks:60,seed:20});
// ---- open Atlantic (SY = -200) ----
const SY=-200,SE=V(0,SY,0);const sea=makeSea({pos:SE,color:'#2b5574'});
const dz=PK.warship({kind:'dazzle',seed:3,scale:.3});scene.add(dz);         // hero dazzle steamer (36 m on screen scale .3)
const dz2=PK.warship({kind:'dazzle',seed:11,scale:.3});scene.add(dz2);
const dz3=PK.warship({kind:'dazzle',seed:27,scale:.3});scene.add(dz3);
const grey=PK.warship({kind:'dazzle',seed:5,scale:.3});scene.add(grey);
grey.traverse(m=>{if(m.isMesh&&m.material&&m.material.map&&m.material.map.isCanvasTexture&&m.material.map.image.width===1024){m.material=m.material.clone();m.material.map=null;m.material.color.set('#7f878e')}});
const scope=PK.periscope();scope.scale.setScalar(1.4);scene.add(scope);
const torp=PK.torpedo();torp.scale.setScalar(.8);scene.add(torp);
const FX=fxPool(60);
// ---- Wilkinson's studio (x=-40) ----
const RM=V(-40,0,0);makeRoom({pos:RM,w:12,d:10,h:4.4,wall:'#a9aaa4',wains:'#5a4a3a',floor:'#7a6048',kit:'mr-020-0'});
const tbl=PK.desk({wood:'#6a4a30'});tbl.scale.setScalar(1.2);tbl.position.set(RM.x+.6,0,RM.z-2.2);scene.add(tbl);
const model=PK.warship({kind:'dazzle',seed:3,scale:.009});model.position.set(RM.x+.6,.98+7.5*.009,RM.z-2.2);model.rotation.y=.5;scene.add(model);
const easel=new THREE.Group();{const wm=new THREE.MeshStandardMaterial({color:'#7a5634',roughness:.7});[[-.4,0],[.4,0],[0,-.4]].forEach(([x,z])=>{const l=mesh(new THREE.BoxGeometry(.06,2.2,.06),wm);l.position.set(x,1.05,z);l.rotation.x=z?.25:-.12;easel.add(l)});
  const cv=mesh(new THREE.PlaneGeometry(1.2,.8),new THREE.MeshStandardMaterial({map:PK.dazzleTex(41),roughness:.8}));cv.position.set(0,1.5,.12);cv.rotation.x=-.12;easel.add(cv)}
easel.position.set(RM.x-2.4,0,RM.z-1.6);easel.rotation.y=.5;scene.add(easel);
const artist=char3D('artist',1.85);scene.add(artist);const sch=[char3D('scholar',1.82),char3D('engineer',1.8)];sch.forEach(c=>scene.add(c));const capt=char3D('admiral',1.85);scene.add(capt);
// kuas pelukis (dipegang sungguhan lewat handPos; nama 'held' supaya ikut dicek qa-tembus)
const brush=new THREE.Group();brush.name='held-brush';{const wm=new THREE.MeshStandardMaterial({color:'#8a5a2e',roughness:.6}),fm=new THREE.MeshStandardMaterial({color:'#b8b8b8',roughness:.35,metalness:.5}),bm=new THREE.MeshStandardMaterial({color:'#1c1f26',roughness:.8});
 brush.add(mesh(new THREE.CylinderGeometry(.011,.007,.26,8).translate(0,.13,0),wm));brush.add(mesh(new THREE.CylinderGeometry(.013,.012,.05,8).translate(0,.285,0),fm));brush.add(mesh(new THREE.ConeGeometry(.014,.06,8).rotateX(Math.PI).translate(0,.34,0).scale(1,-1,1).translate(0,.68,0),bm))}
brush.visible=false;scene.add(brush);
easel.updateMatrixWorld(true);const CANV=easel.localToWorld(V(0,1.5,.12)),CN=V(Math.sin(.5),0,Math.cos(.5)),CT=V(Math.cos(.5),0,-Math.sin(.5));   /* pusat kanvas, normal & arah datar kanvas */
// ---- cards ----
const scopeCard=cardMesh(700,700,2.4,(g,s)=>{g.fillStyle='#0b0d10';g.fillRect(0,0,700,700);g.save();g.beginPath();g.arc(350,350,300,0,7);g.clip();g.fillStyle='#9ab6c8';g.fillRect(0,0,700,350);g.fillStyle='#2b5574';g.fillRect(0,350,700,350);
  const k=s.k||0;g.save();g.translate(350+(k-.5)*80,345);g.scale(s.flip?-1:1,1);const sc=['#f2f0ea','#1c1f26','#5f7fa6'];g.fillStyle='#1c1f26';g.beginPath();g.moveTo(-200,0);g.lineTo(200,0);g.lineTo(180,-40);g.lineTo(-190,-40);g.closePath();g.fill();
  for(let i=0;i<9;i++){g.fillStyle=sc[i%3];g.beginPath();g.moveTo(-200+i*45,0);g.lineTo(-170+i*45,0);g.lineTo(-140+i*45-(i%2)*60,-40);g.lineTo(-170+i*45-(i%2)*60,-40);g.closePath();g.fill()}
  g.fillStyle=sc[0];g.fillRect(-40,-90,80,50);g.fillStyle=sc[1];g.fillRect(-20,-130,30,45);g.restore();
  g.strokeStyle='#111';g.lineWidth=3;g.beginPath();g.moveTo(50,350);g.lineTo(650,350);g.moveTo(350,50);g.lineTo(350,650);g.stroke();for(let i=-5;i<=5;i++){g.beginPath();g.moveTo(350+i*50,340);g.lineTo(350+i*50,360);g.stroke()}g.restore();
  g.strokeStyle='#1b1519';g.lineWidth=14;g.beginPath();g.arc(350,350,300,0,7);g.stroke();
  if(s.q){g.fillStyle='#ffd21f';g.font='900 90px Poppins, Arial';g.textAlign='center';g.fillText('?',170,250);g.fillText('?',530,250);g.font='900 34px Poppins, Arial';g.fillText(s.q===2?'CEPAT? ARAH?':'HALUAN? BURITAN?',350,610)}});
scopeCard.visible=false;scene.add(scopeCard);
const ideaCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const aimCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const zebraCard=new THREE.Group(); /* [uji] kartu tak terpakai */
Object.assign(Y,{y17:makeYear('1917'),p8:makeYear('± 8 KAPAL / HARI'),k2k:makeYear('2.000+ KAPAL'),hb:NOTXT(),ca:NOTXT(),now:NOTXT(),lat:NOTXT(),hide:NOTXT(),conf:NOTXT(),ke:NOTXT()});
// sea haze + soft stratus
makeMist([{c:V(0,SY,-160),r:[260,60],n:26,s:[40,80],y:[1,8],op:.32,drift:1.5},{c:V(0,SY,-60),r:[120,10],n:12,s:[12,22],y:[.3,3],op:.16},{c:V(0,SY,-100),r:[380,300],n:24,s:[60,120],y:[70,110],op:.45,drift:3}],{seed:20});
// ---- tactical overlay ON the real sea (aim): lead line, future-position ring ----
const ym=new THREE.MeshBasicMaterial({color:'#ffd21f',toneMapped:false,depthTest:false});
const leadLine=new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,1,8).translate(0,.5,0),ym);leadLine.layers.set(L_FX);leadLine.renderOrder=20;scene.add(leadLine);leadLine.visible=false;
const futRing=new THREE.Mesh(new THREE.TorusGeometry(5,.35,8,48).rotateX(Math.PI/2),ym);futRing.layers.set(L_FX);futRing.renderOrder=20;scene.add(futRing);futRing.visible=false;
const nowRing=new THREE.Mesh(new THREE.TorusGeometry(5,.35,8,48).rotateX(Math.PI/2),new THREE.MeshBasicMaterial({color:'#ffffff',toneMapped:false,depthTest:false,transparent:true,opacity:.8}));nowRing.layers.set(L_FX);nowRing.renderOrder=20;scene.add(nowRing);nowRing.visible=false;
// ---- maquettes on Wilkinson's studio table: grey vs dazzle model; then a savanna with a zebra herd and a lion ----
const TT=.98,   /* desk surface (the Box3 top is the lamp) */
      TM=V(RM.x+.6,TT,RM.z-2.2);
const greyM=PK.warship({kind:'dazzle',seed:5,scale:.0045});greyM.traverse(m=>{if(m.isMesh&&m.material&&m.material.map&&m.material.map.isCanvasTexture&&m.material.map.image.width===1024){m.material=m.material.clone();m.material.map=null;m.material.color.set('#7f878e')}});
greyM.position.set(TM.x-.33,TT+7.5*.0045,TM.z+.05);greyM.rotation.y=0;scene.add(greyM);greyM.visible=false;
const xm=new THREE.MeshBasicMaterial({color:'#d8382c',toneMapped:false});const redX=new THREE.Group();[.8,-.8].forEach(a=>redX.add(mesh(new THREE.BoxGeometry(.5,.035,.02).rotateZ(a),xm,false,false)));redX.position.set(TM.x-.33,TT+.16,TM.z+.2);redX.traverse(o=>o.layers.set(L_FX));scene.add(redX);redX.visible=false;
const sav=new THREE.Group();sav.position.copy(TM);scene.add(sav);sav.visible=false;
{sav.add(mesh(new THREE.BoxGeometry(.95,.03,.6).translate(0,.015,0),new THREE.MeshStandardMaterial({map:rep(TX.grass,3,2),color:'#8f8048',roughness:.95})));
 const gm=new THREE.MeshStandardMaterial({color:'#8f8a3e',roughness:.9});const R=rng(4);for(let i=0;i<160;i++)sav.add(mesh(new THREE.ConeGeometry(.009,.035+R()*.035,4).translate((R()-.5)*.9,.045,(R()-.5)*.55),gm,false,false));
 sav.add(mesh(new THREE.CylinderGeometry(.008,.01,.16,6).translate(.36,.11,-.2),new THREE.MeshStandardMaterial({color:'#5a4632'})));sav.add(mesh(new THREE.CylinderGeometry(.09,.09,.02,10).scale(1,.6,1).translate(.36,.2,-.2),new THREE.MeshStandardMaterial({color:'#6a7a3a',flatShading:true})))}
const INKC='#1b1519';
function drawZebra(g,s){g.clearRect(0,0,320,240);g.save();if(s.flip){g.translate(320,0);g.scale(-1,1)}g.lineJoin='round';g.lineWidth=7;g.strokeStyle=INKC;
  const body=()=>{g.beginPath();g.ellipse(160,120,92,46,0,0,7)};const st=(fn)=>{g.save();fn();g.clip();g.fillStyle='#f6f2ea';g.fillRect(0,0,320,240);g.fillStyle='#1b1519';for(let i=-6;i<16;i++){g.beginPath();g.moveTo(i*24,0);g.quadraticCurveTo(i*24+16,120,i*24-6,240);g.lineTo(i*24+6,240);g.quadraticCurveTo(i*24+28,120,i*24+12,0);g.fill()}g.restore()};
  [[100,150],[125,150],[195,150],[220,150]].forEach(([x,y])=>{const L=()=>{g.beginPath();g.roundRect(x-9,y,18,72,6)};st(L);L();g.stroke()});
  const neck=()=>{g.beginPath();g.moveTo(222,100);g.lineTo(262,46);g.lineTo(284,58);g.lineTo(252,118);g.closePath()};st(neck);neck();g.stroke();
  const head=()=>{g.beginPath();g.ellipse(282,66,30,17,.5,0,7)};st(head);head();g.stroke();g.fillStyle='#1b1519';g.beginPath();g.ellipse(300,80,9,7,.5,0,7);g.fill();
  st(body);body();g.stroke();g.beginPath();g.moveTo(70,110);g.quadraticCurveTo(48,130,56,160);g.stroke();g.restore()}
function drawLion(g,s){g.clearRect(0,0,320,240);g.lineJoin='round';g.lineWidth=7;g.strokeStyle=INKC;g.fillStyle='#d6a458';[[110,150],[135,150],[200,150],[225,150]].forEach(([x,y])=>{g.beginPath();g.roundRect(x-10,y,20,66,6);g.fill();g.stroke()});
  g.beginPath();g.ellipse(165,125,92,44,0,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(75,115);g.quadraticCurveTo(40,100,46,70);g.stroke();
  g.fillStyle='#8a4f22';g.beginPath();g.arc(250,92,56,0,7);g.fill();g.stroke();g.fillStyle='#e0b468';g.beginPath();g.ellipse(258,98,32,30,0,0,7);g.fill();g.stroke();
  g.fillStyle=INKC;g.beginPath();g.arc(248,92,5,0,7);g.arc(270,92,5,0,7);g.fill();g.beginPath();g.ellipse(262,108,7,5,0,0,7);g.fill();
  if(s.q){g.font='900 70px Poppins, Arial Black';g.textAlign='center';g.lineWidth=12;g.strokeText('?',250,30);g.fillStyle='#ffd21f';g.fillText('?',250,30)}}
const ZB=[...Array(9)].map((_,i)=>{const c=cardMesh(320,240,.12,(g,s)=>drawZebra(g,s));redraw(c,{flip:i%3===1});scene.add(c);c.visible=false;return c});
const lion=cardMesh(320,240,.12,(g,s)=>drawLion(g,s));redraw(lion,{});scene.add(lion);lion.visible=false;

//@@STORY
MUSIC_MODE='march';PRESET_B='sea';
const PROPER=new Set(['perang','dunia','pertama','jerman','inggris','norman','wilkinson','amerika']);
const FIX={'wilkinsen':'Wilkinson','dezel':'dazzle','dezel.':'dazzle.'};
const t_hookEnd=A('tahun');
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "Kapal perang ini sengaja dicat" → 'kapal' = dz | flash-forward | torpedo,whoosh | O(D,[-16,1.2,22],[-9,1.0,16],[-3,.2,6]) fov42 | dz | 0.00s
// h1b | "belang-belang..." → 'belang-belang' = dz | glide | - | O(D,[-7,2.6,9],[-6,2.6,8],[0,2.5,0]) fov42 | dz | 1.82s
// h2 | "supaya musuh" → 'musuh' = dz | cerita | ping,click |  | dz | 3.49s
// h3 | "salah tebak arahnya." → Opa | opa | splash,pop |  | Opa | -
// y17 | "Tahun 1917," → '1917' = Y.y17 | cerita | timpani,horn | O(G,[26,1.1,30],[20,1.3,25],[0,4,0]) fov44 | Y.y17 | 5.71s
// y17b | "Perang Dunia Pertama. Kapal" → 'dunia' = grey | glide | - | O(G,[10,2,14],[8,2.2,12],[0,3,0]) fov44 | grey | 7.53s
// hunt | "selam Jerman memburu kapal Inggris. Di" → 'memburu' = grey | cerita | underwater,ping | O(scopeP(t),[-3,.6,5],[-2.2,.7,4],[8,1.8,-6]) fov40 | grey | 9.79s
// sink | "puncaknya, hampir delapan kapal" → 'delapan' = grey | cerita | creak | O(G,[16,.7,18],[12,.9,14],[0,3.2,0]) fov44 | grey | 12.69s
// sink2 | "tenggelam dalam sehari." → 'tenggelam' = grey | glide | boom,splashBig,thud | O(G,[8,1,9],[7,1.2,8],[0,2,0]) fov44 | grey | 13.48s
// open | "Laut terlalu terbuka untuk bersembunyi." → 'terbuka' = grey | cerita | wind | O(G,[-10,26,34],[-6,30,38],[0,0,0]) fov50 | grey | 15.88s
// artist | "Lalu pelukis laut Norman" → 'pelukis' = artist | cerita | paper,pen | O(RM,[1.6,1.8,5.4],[1.2,1.8,4.6],[-1.4,1.4,-1.6] fov44 | artist | 17.96s
// artist2 | "Wilkinson punya ide terbalik:" → 'wilkinson' = artist | glide | - | O(RM,[-.4,1.7,2.4],[-.6,1.7,2],[-1.6,1.5,-.8]) fov40 | artist | 19.12s
// idea | "jangan sembunyikan kapalnya..." → Opa | opa | pop | V(.12,.32,-.25)) fov9 | Opa | -
// idea2 | "bikin bingung." → Opa | opa · glide | pop | V(.12,.32,-.25)) fov9 | Opa | -
// paint | "Lambung kapal dicat garis zig-zag," → 'zig-zag' = model | cerita | pen,paper | O(V(RM.x+.6,1.05,RM.z-2.2),[.9,.5,1.5],[.5,.35,1 fov36 | model | 25.89s
// paint2 | "kotak, dan lengkungan warna" → 'lengkungan' = model | glide | - | O(PT,[-.6,.3,.9],[-.4,.25,.7],[0,0,0]) fov36 | model | 27.21s
// hero | "kontras." → 'kontras' = dz | cerita | horn,waves | O(D,[30,1.2,12],[4,1.0,18],[0,3.4,0]) fov44 | dz | 28.14s
// scopeA | "Dari periskop," → 'periskop' = scope | cerita | ping | O(scopeP(t),[2.5,1.2,3.5],[2.2,1.2,3],[0,1.2,0]) fov40 | scope | 29.25s
// scope1 | "haluan dan buritan jadi sulit dibedakan." → 'haluan' = dz | cerita | - |  | dz | 29.89s
// scope2 | "Kecepatan dan arahnya sulit ditebak." → 'kecepatan' = dz | cerita | click | V(-60,1.3+Math.sin(t*1.3)*.25,55)) fov34 | dz | 32.55s
// aim | "Padahal torpedo harus dibidik ke" → 'torpedo' = dz | cerita | pop | LEAD(t),S0=scopeP(t),L=D.clone().lerp(F,.45) fov36 | dz | 35.39s
// aim2 | "posisi kapal beberapa saat ke depan." → 'depan' = dz | glide | - | LEAD(t),L=D.clone().lerp(F,.45) fov36 | dz | 38.63s
// miss | "Salah tebak sedikit... torpedonya lewat." → 'salah' = dz | cerita | torpedo,whoosh,splash,pop | - | dz | 39.34s
// fleet | "Untungnya, idenya disetujui, dan" → 'disetujui' = dz | cerita | timpani,horn | O(D,[34,14,40],[24,11,32],[0,1,-14]) fov48 | dz | 43.46s
// fleet2 | "lebih dari dua ribu kapal" → 'ribu' = dz | glide | thud | O(D,[-20,4,30],[-16,3.6,26],[0,3,0]) fov46 | dz | 45.34s
// fleet3 | "Inggris dicat dazzle." → 'dazzle' = dz2 | glide | - | O(D,[40,3,10],[36,3,12],[-18,2,-26]) fov46 | dz2 | 46.80s
// usa | "Amerika ikut meniru." → 'amerika' = dz3 | cerita | horn | O(dz3P(t),[14,3,-16],[10,2.6,-13],[0,3,0]) fov44 | dz3 | 47.55s
// sial | "Sialnya... sampai sekarang" → Opa | opa | whoosh |  | Opa | -
// debate | "para ahli masih berdebat," → 'ahli' = sch | cerita | crowd | O(RM,[-.6,1.8,5.6],[-.4,1.8,4.8],[.4,1.4,-1.8]) fov44 | sch | 51.30s
// debate2 | "seberapa besar sebenarnya efeknya." → 'efeknya' = sch[0] | glide | - | O(RM,[1.2,1.6,3.1],[1,1.6,2.7],[-.6,1.4,-1]) fov40 | sch[0] | 54.03s
// game1 | "Bayangkan zebra di padang rumput..." → Opa | opa | pop | V(0,.04,0)) fov9 | Opa | -
// game2 | "singa melihatnya, tapi" → Opa | opa | growl | A('ekor')-.3,s.t1+.1)),L=TM.clone().add(V(-.12,. fov9 | Opa | -
// game2b | "bingung mana kepala, mana ekor." → Opa | opa | whoosh | A('ekor')-.3,s.t1+.1)),L=TM.clone().add(V(-.12,. fov9 | Opa | -
// final1 | "Karena kadang, cara terbaik bertahan..." → Opa | opa | - |  | Opa | -
// final1b | "bukan bersembunyi, tapi" → Opa | opa | - |  | Opa | -
// final2 | "membingungkan." → Opa | opa | pop | B(s.id)] | Opa | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[[0,'h1'],[A('belang-belang'),'h1b'],[A('supaya'),'h2'],[A('salah',1),'h3'],
  [A('tahun'),'y17'],[A('perang',2),'y17b'],[A('selam'),'hunt'],[A('puncaknya'),'sink'],[A('tenggelam'),'sink2'],[A('laut',1),'open'],
  [A('lalu'),'artist'],[A('wilkinson'),'artist2'],[A('jangan'),'idea'],[A('bikin'),'idea2'],[A('lambung'),'paint'],[A('kotak'),'paint2'],[A('kontras'),'hero'],
  [A('dari'),'scopeA'],[A('haluan'),'scope1'],[A('kecepatan'),'scope2'],[A('padahal'),'aim'],[A('posisi'),'aim2'],[A('salah',2),'miss'],
  [A('untungnya'),'fleet'],[A('lebih'),'fleet2'],[A('inggris',2),'fleet3'],[A('amerika'),'usa'],[A('sialnya'),'sial'],[A('para'),'debate'],[A('seberapa'),'debate2'],
  [A('bayangkan'),'game1'],[A('singa'),'game2'],[A('bingung',2),'game2b'],[A('karena'),'final1'],[A('bukan'),'final1b'],[A('membingungkan'),'final2'],[END+5,'end']];
// [920] sub-shot → set asal
const BASE={h1b:'h1',y17b:'y17',sink2:'sink',artist2:'artist',idea2:'idea',paint2:'paint',scopeA:'hunt',aim2:'aim',fleet2:'fleet',fleet3:'fleet',debate2:'debate',game2b:'game2',final1b:'final1'},B=id=>BASE[id]||id;
const HOST_SHOTS=['h3','idea','idea2','sial','game1','game2','game2b','final1','final1b','final2'];
const FLASH_FWD=['h1']; // hook = klimaks: torpedo meleset dari kapal belang
const GLIDE={h1b:.6,y17b:.7,sink2:.6,artist2:.6,idea2:.6,paint2:.6,aim2:.7,fleet2:.8,fleet3:.7,debate2:.6};
CAP_HIDE.push([A('tahun'),A('1917',1,true)],[A('hampir'),A('sehari',1,true)],[A('dua'),A('ribu',1,true)]);
const DIPS=[[A('tahun'),'#0b0d14',.25],[A('lalu'),'#0b0d14',.25]];
const IRIS=[[A('bayangkan'),.5],[A('karena'),.5]];
const SCOPE=[[A('supaya'),A('salah',1)],[A('dari'),A('padahal')]];   /* real periscope POV on the dazzle ship */
const FLASHES=[[A('tenggelam')+.2,.18,.25]];
const IMPACTS=[[.05,.05],[A('arahnya'),.05],[A('tenggelam'),.07],[A('bingung',1),.05],[A('lewat'),.06],[A('dazzle'),.04]];
const dzP=t=>V(SE.x-10+t*.9,SE.y+.2,SE.z),greyP=t=>V(SE.x+8+t*.4,SE.y+.2,SE.z-6),dz3P=t=>dzP(t).add(V(14,0,-48)),scopeP=t=>{const g=greyP(t);return V(g.x-22,SE.y-1.6+clamp((t-A('selam'))/1.2)*1.4,g.z+18)};
const HS={h3:{p:[-1.5,-2.6],c:[.7,1.5,1.7],c1:[.4,1.5,1.1],l:[-2.1,1.75,-2.2],fov:44,roll:3},
  sial:{p:[-1.5,-2.6],c:[1.6,1.6,.9],c1:[1.3,1.6,.4],l:[-1.9,1.85,-2.6],fov:42,roll:-3},
  final1:{p:[-1.5,-2.6],c:[.2,1.65,1.3],c1:[0,1.7,.7],l:[-2.0,1.85,-2.4],fov:42,roll:2},
  final2:{p:[-1.5,-2.6],c:[-1.1,1.85,-.4],c1:[-1.15,1.85,-.8],l:[-1.4,1.98,-2.6],fov:36,roll:0}};
const RL=a=>V(RM.x+a[0],a[1],RM.z+a[2]);
const LEAD=t=>dzP(t).add(V(46,0,0));   /* diagram: the lead is exaggerated so 'now' and 'later' separate clearly */
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'sea',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};
  const D=dzP(t),G=greyP(t);
  switch(B(s.id)){
    case 'h1': O(D,[-16,1.2,22],[-9,1.0,16],[-3,.2,6]);r.fov=42;r.creep=0;r.roll=-4+lt*3;break;
    case 'h2': case 'scope1': case 'scope2': {r.pos=D.clone().add(V(-60,1.3+Math.sin(t*1.3)*.25,55));r.look=D.clone().add(V(Math.sin(t*.7)*1.5,3,0));r.fov=34;r.roll=Math.sin(t*.9)*1.5;r.creep=0;r.noBokeh=1}break;   /* through the U-boat's periscope */
    case 'aim': {const F=LEAD(t),S0=scopeP(t),L=D.clone().lerp(F,.45);r.pos=CAM.iso(L,lerp(262,272,sp),52,lerp(74,66,sp),36);r.look=L;r.fov=36;r.creep=0;r.noBokeh=1;r.fogMul=3.5}break;   /* tactical view on the real sea */
    case 'idea': {const L=TM.clone().add(V(.12,.32,-.25));r.pos=CAM.iso(L,lerp(20,14,sp),22,lerp(3.1,2.85,sp));r.look=L;r.fov=9;r.preset=.5;r.pb='golden';r.fill=1.4;r.focus=TM.clone();r.fstop=2.8}break;
    case 'game1': {const L=TM.clone().add(V(0,.04,0));r.pos=CAM.iso(L,lerp(24,18,sp),30,lerp(1.0,.75,sp));r.look=L;r.fov=9;r.preset=.5;r.pb='golden';r.fill=1.4;r.focus=L;r.fstop=2.8}break;
    case 'game2': {const k=smoother(seg(t,A('ekor')-.3,s.t1+.1)),L=TM.clone().add(V(-.12,.05,0)).lerp(TM.clone().add(V(.25,.45,-.5)),k);r.pos=CAM.iso(L,lerp(18,14,k),lerp(30,12,k),lerp(.6,3.1,k));r.look=L;r.fov=9;r.preset=.5;r.pb='golden';r.fill=1.4;r.focus=TM.clone();r.fstop=2.8}break;
    case 'h3': case 'sial': case 'final1': case 'final2': {const h=HS[B(s.id)];r.pos=P3(RL(h.c).toArray(),RL(h.c1).toArray(),sp);r.look=RL(h.l);r.fov=h.fov;r.roll=h.roll;r.preset=.5;r.pb='golden';r.fill=1.4;r.creep=.0012;r.focus=RL([h.p[0],1.6,h.p[1]]);r.fstop=2.2}break;
    case 'y17': O(G,[26,1.1,30],[20,1.3,25],[0,4,0]);r.pb='golden';r.fill=1.6;r.fov=44;r.roll=3;r.noBokeh=1;r.creep=0;break;
    case 'hunt': O(scopeP(t),[-3,.6,5],[-2.2,.7,4],[8,1.8,-6]);r.pos.add(CAM.shake(t,.03,1,3));r.fill=1.4;r.fov=40;r.focus=scopeP(t);r.fstop=2.8;r.creep=0;break;
    case 'sink': O(G,[16,.7,18],[12,.9,14],[0,3.2,0]);r.pos.add(CAM.shake(t,.06,1.1,7));r.pb='storm';r.fill=1.5;r.fov=44;r.roll=-6;r.creep=0;break;
    case 'open': O(G,[-10,26,34],[-6,30,38],[0,0,0]);r.fov=50;r.creep=0;break;
    case 'artist': O(RM,[1.6,1.8,5.4],[1.2,1.8,4.6],[-1.4,1.4,-1.6]);r.preset=.5;r.pb='golden';r.fov=44;break;
    case 'paint': O(V(RM.x+.6,1.05,RM.z-2.2),[.9,.5,1.5],[.5,.35,1.1],[0,0,0]);r.preset=.5;r.pb='golden';r.fill=1.5;r.fov=36;r.creep=0;r.focus=V(RM.x+.6,1.05,RM.z-2.2);r.fstop=1.8;break;
    case 'hero': O(D,[30,1.2,12],[4,1.0,18],[0,3.4,0]);r.fill=1.4;r.fov=44;r.roll=-3;r.creep=0;break;
    case 'miss': {const _d=dzP(t),_k=(t-A('salah',2))/2.6,T=V(_d.x-27,SE.y+.05,_d.z+16-_k*32);r.pos=V(T.x-2.2,SE.y+1.1,T.z+7).add(CAM.shake(t,.05,1.4,6));r.look=T.clone().lerp(V(_d.x,SE.y+3,_d.z),.55);r.fov=42;r.roll=4;r.creep=0;r.pb='sea';r.preset=.3;r.focus=T.clone();r.fstop=2.8;break}
    case 'fleet': O(D,[34,14,40],[24,11,32],[0,1,-14]);r.fov=48;r.creep=0;break;
    case 'usa': O(dz3P(t),[14,3,-16],[10,2.6,-13],[0,3,0]);r.fov=44;break;
    case 'debate': O(RM,[-.6,1.8,5.6],[-.4,1.8,4.8],[.4,1.4,-1.8]);r.preset=.5;r.pb='golden';r.fov=44;break;
    default: hostCam(r,O,['idea','aim','game1','game2'].includes(B(s.id)));r.pb='day';
  }
  {const PT=V(RM.x+.6,1.05,RM.z-2.2);
  switch(s.id){ // [920] sudut kamera sub-shot
    case 'h1b': O(D,[-7,2.6,9],[-6,2.6,8],[0,2.5,0]);r.fov=42;break;
    case 'y17b': O(G,[10,2,14],[8,2.2,12],[0,3,0]);r.fov=44;break;
    case 'sink2': O(G,[8,1,9],[7,1.2,8],[0,2,0]);r.fov=44;break;
    case 'artist2': O(RM,[-.1,1.6,3.6],[-.35,1.6,3.15],[-1.55,1.45,-.9]);r.fov=40;break;   /* [820] mundur: badan 3D lebih lebar dari kartu */
    case 'idea': {const L=TM.clone().add(V(.12,.32,-.25));r.pos=CAM.iso(L,lerp(6,0,sp),22,2.9);r.look=L;r.fov=9}break;
    case 'idea2': {const L=TM.clone().add(V(.12,.32,-.25));r.pos=CAM.iso(L,lerp(3,7,sp),30,1.9);r.look=L;r.fov=9}break;
    case 'paint2': O(PT,[-.6,.3,.9],[-.4,.25,.7],[0,0,0]);r.fov=36;break;
    case 'aim2': {const F=LEAD(t),L=D.clone().lerp(F,.45);r.pos=CAM.iso(L,lerp(300,292,sp),44,72,36);r.look=L;r.fov=36}break;
    case 'scopeA': O(scopeP(t),[2.5,1.2,3.5],[2.2,1.2,3],[0,1.2,0]);r.fov=40;r.focus=null;break;
    case 'fleet2': O(D,[-20,4,30],[-16,3.6,26],[0,3,0]);r.fov=46;break;
    case 'fleet3': O(D,[40,3,10],[36,3,12],[-18,2,-26]);r.fov=46;break;
    case 'debate2': O(RM,[1.2,1.6,3.1],[1,1.6,2.7],[-.6,1.4,-1]);r.fov=40;break;
    case 'final1b': r.pos.lerp(r.look,.15);r.roll=-2;break;
  }}
  r.pos.add(CAM.hand(t,r.pos,r.look,.003,s.i));
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}

// Narasi → Layar (STANDAR 001)
const SUBJ={
  h1:{say:'kapal',at:subjBox(dz)}, h1b:{say:'belang-belang',at:subjBox(dz)}, y17:{say:'1917',at:subjBox(Y.y17)}, y17b:{say:'dunia',at:subjBox(grey)}, h2:{say:'musuh',at:subjBox(dz)}, hunt:{say:'memburu',at:subjBox(grey)},
  sink:{say:'delapan',at:subjBox(grey)}, sink2:{say:'tenggelam',at:subjBox(grey)}, open:{say:'terbuka',at:subjBox(grey)}, artist:{say:'pelukis',at:subjBox(artist)}, artist2:{say:'wilkinson',at:subjBox(artist)},
  paint:{say:'zig-zag',at:subjBox(model)}, paint2:{say:'lengkungan',at:subjBox(model)}, hero:{say:'kontras',at:subjBox(dz)}, scopeA:{say:'periskop',at:subjBox(scope)},
  scope1:{say:'haluan',at:subjBox(dz)}, scope2:{say:'kecepatan',at:subjBox(dz)}, aim:{say:'torpedo',at:subjBox(dz)}, aim2:{say:'depan',at:subjBox(dz)}, miss:{say:'salah',n:2,at:subjBox(dz)},
  fleet:{say:'disetujui',at:subjBox(dz)}, fleet2:{say:'ribu',at:subjBox(dz)}, fleet3:{say:'dazzle',at:subjBox(dz2)}, usa:{say:'amerika',at:subjBox(dz3)}, debate:{say:'ahli',at:subjBox(...sch)}, debate2:{say:'efeknya',at:subjBox(sch[0])},
};
// LIGHT_FIX — cahaya terbaca per shot (tools/qa-light.mjs --fix + maket explainer dicek mata 6 Des 2026)
const LIGHT_FIX={game1:{exp:0.65,key:0}};
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.torpedo(w,1.8);S.whoosh(w+.9)}],[A('supaya'),(S,w)=>{S.ping(w);S.click(w+.4)}],[A('arahnya'),(S,w)=>S.splash(w,.6)],[A('salah',1)+.3,(S,w)=>S.pop(w)],
  [A('tahun'),(S,w)=>{S.timpani(w);S.horn(w+.5,1.6,.7)}],[A('selam'),(S,w)=>{S.underwater(w,2,.6);S.ping(w+.6,.6)}],[A('puncaknya'),(S,w)=>S.creak(w,1)],[A('tenggelam'),(S,w)=>{S.boom(w,.9,.4);S.splashBig(w+.4,.7)}],[A('sehari'),(S,w)=>S.thud(w,.7)],
  [A('laut',1),(S,w)=>S.wind(w,2.4,.8)],[A('lalu'),(S,w)=>{S.paper(w,.4);S.pen(w+.4,1)}],[A('jangan'),(S,w)=>S.pop(w)],[A('bingung',1),(S,w)=>S.pop(w)],
  [A('lambung'),(S,w)=>{S.pen(w,.8,.7);S.paper(w+.9,.3)}],[A('kontras'),(S,w)=>{S.horn(w,1.4,.8);S.waves(w,3,.6)}],[A('dari'),(S,w)=>S.ping(w,.7)],[A('kecepatan'),(S,w)=>S.click(w)],
  [A('padahal'),(S,w)=>S.pop(w)],[A('salah',2),(S,w)=>{S.torpedo(w,1.6,.9);S.whoosh(w+.8)}],[A('lewat'),(S,w)=>{S.splash(w,.5);S.pop(w+.3)}],
  [A('untungnya'),(S,w)=>{S.timpani(w);S.horn(w+.3,1.2,.6);S.horn(w+.9,1.2,.5)}],[A('ribu'),(S,w)=>S.thud(w,.7)],[A('amerika'),(S,w)=>S.horn(w,1.4,.7)],
  [A('sialnya'),(S,w)=>S.whoosh(w)],[A('berdebat'),(S,w)=>S.crowd(w,1.8,.6)],[A('bayangkan'),(S,w)=>S.pop(w)],[A('singa'),(S,w)=>S.growl(w,.8)],[A('karena')-.15,(S,w)=>S.whoosh(w)],[A('membingungkan'),(S,w)=>S.pop(w)],
];
function ambience(t){const s=shotAt(t).id;const atSea=['h1','y17','hunt','sink','open','hero','miss','fleet','usa'].includes(s),inRoom=['artist','paint','debate'].includes(s);
  return{engine:['hero','fleet','usa','y17'].includes(s)?.12:0,strain:0,beds:{sea:atSea?.6:0,gulls:['hero','fleet','usa','y17'].includes(s)?.8:0,wind:atSea?.25:(inRoom?0:.12),storm:s==='sink'?.5:0,underwater:['h1','hunt'].includes(s)?.5:0,room:inRoom?.45:0,clock:inRoom?.25:0,birds:inRoom?0:(atSea?0:.4)}}}
//@@UPDATE
  const bid=B(sid);
  const shS=shotAt(t),ltS=t-shS.t0;FX.reset();
  const atSea=['h1','y17','hunt','sink','open','hero','miss','fleet','usa','h2','scope1','scope2','aim'].includes(bid);sea.visible=atSea;if(atSea)sea.userData.waves(t,bid==='sink'?1.1:.32);
  const bob=(o,ph)=>{o.rotation.z=Math.sin(t*.7+ph)*.025;o.rotation.x=Math.sin(t*.5+ph)*.02};
  // hero dazzle ship steams along +x; grey ship for the pre-dazzle beats
  dz.visible=['h1','hero','miss','fleet','h2','scope1','scope2','aim'].includes(bid);dz.position.copy(dzP(t));bob(dz,0);
  dz2.visible=bid==='fleet';dz2.position.set(dz.position.x-18,SE.y+.2,SE.z-26);dz2.rotation.y=.1;bob(dz2,1);
  dz3.visible=['fleet','usa'].includes(bid);dz3.position.copy(dz3P(t));dz3.rotation.y=-.12;bob(dz3,2);
  grey.visible=['y17','hunt','sink','open'].includes(bid);grey.position.copy(greyP(t)).add(V(0,-(bid==='sink'?clamp((t-A('tenggelam'))/3)*4:0),0));bob(grey,3);if(bid==='sink'){grey.rotation.z=-clamp((t-A('tenggelam')+.4)/2.6)*.22;grey.rotation.x=clamp((t-A('tenggelam'))/2.6)*.1}
  if(bid==='sink'){const T0=A('tenggelam');if(t>T0)for(let j=0;j<10;j++){const q=((t-T0)*.6+j/10)%1;FX.puff(grey.position.clone().add(V(-2+Math.sin(j*2)*3,3+q*7,Math.cos(j)*1.5)),1+q*2.4,.5*(1-q),j%3?'#3a3634':'#ff9a3a',j%3?null:'#7a2a00')}}
  // smoke from the funnels
  [[dz,dz.visible],[grey,grey.visible&&bid!=='sink'],[dz3,dz3.visible]].forEach(([o,on])=>{if(!on)return;const a=o.userData.smokeAt.clone().multiplyScalar(o.userData.inner.scale.x).add(o.position);for(let j=0;j<6;j++){const q=(t*.5+j/6)%1;FX.puff(a.clone().add(V(-q*5,q*2.2,q*.6)),.4+q*1.4,.35*(1-q),'#4a4644')}});
  // periscope + torpedo
  scope.visible=['hunt','aim'].includes(bid);if(scope.visible){scope.position.copy(scopeP(t));for(let j=0;j<3;j++){const q=(t*1.4+j/3)%1;FX.puff(scope.position.clone().add(V(-.3-q*1.4,1.5,0)),.12+q*.3,.5*(1-q),'#e8f0f4')}}
  torp.visible=['h1','miss'].includes(bid);if(torp.visible){const k=bid==='h1'?t/2.2:(t-A('salah',2))/2.6;const z0=dz.position.z+16;torp.position.set(dz.position.x-27+(bid==='h1'?6:0),SE.y+.05,z0-k*32);torp.rotation.y=Math.PI/2;torp.userData.prop.rotation.x=t*40;
    for(let j=0;j<14;j++){const q=(t*2+j/14)%1;FX.puff(torp.position.clone().add(V(Math.sin(j*3)*.3,.25+q*.2,2.5+q*9)),.25+q*.7,.75*(1-q),'#f4fbff')}}
  // studio people
  [artist,...sch,capt].forEach(c=>c.visible=false);
  brush.visible=false;
  if(bid==='artist'){ // pelukis mengecat kanvas (kuas di tangan kiri-layar), lalu menoleh ke kamera sambil mengangkat kuas: "ide terbalik"
    const T1=A('wilkinson'),turn=smoother(seg(t,T1+.15,T1+.75)),stroke=Math.sin((t-A('lalu'))*5.2)*(1-turn);
    putC(artist,RM.x-1.42,RM.z-.95,{expr:turn>.5?'grin':'focus',talk:turn>.5&&speaking(t)?.6:0,armL:[lerp(1.45,2.5,turn)+stroke*.12,lerp(.35,.9,turn)],fwdL:lerp(.55,.1,turn)+stroke*.06,handL:'fist',armR:[lerp(.2,.35,turn),lerp(.2,.5,turn)],look:lerp(-1,.6,turn)},t);
    const hp=handPos(artist,0,V(0,0,0)),tip=CANV.clone().add(CT.clone().multiplyScalar(.28+stroke*.12)).add(V(0,stroke*.08,0)).add(CN.clone().multiplyScalar(.04)),up=hp.clone().add(V(-.05,.45,.05));
    const aim=tip.lerp(up,turn),dir=aim.clone().sub(hp).normalize();brush.visible=true;brush.position.copy(hp).add(dir.clone().multiplyScalar(-.06));brush.quaternion.setFromUnitVectors(V(0,1,0),dir)}
  if(bid==='paint'){}
  if(bid==='debate'){ // insinyur masuk dari kanan; ilmuwan menunjuk-nunjuk, insinyur membalas dengan dua tangan terbuka (gestur dihaluskan, tidak lompat)
    const T0=A('para'),T2=A('seberapa'),inK=smoother(seg(t,T0-.35,T0+.9)),rep=smoother(seg(t,T2+.1,T2+.6)),wag=Math.sin((t-T0)*7)*.18,ges=Math.sin((t-T2)*4.5)*.15;
    putC(sch[0],RM.x-.6,RM.z-1,{expr:rep>.5?'worried':'angry',talk:speaking(t)&&rep<.5?1:0,armR:[lerp(1.55,.6,rep)+wag*(1-rep),lerp(.5,1.1,rep)],fwdR:lerp(.45,.15,rep),handR:rep>.5?'open':'point',armL:[.2,.2],look:1},t);
    putC(sch[1],RM.x+lerp(2.6,1.4,inK),RM.z-1,{expr:rep>.5?'smug':'deadpan',step:inK>0&&inK<1?1:0,talk:rep>.5&&speaking(t)?1:0,armL:[lerp(.25,1.25,rep)+ges*rep,lerp(.2,.7,rep)],armR:[lerp(.25,1.25,rep)-ges*rep,lerp(.2,.7,rep)],fwdL:.3*rep,fwdR:.3*rep,handL:'open',handR:'open',look:-1},t)}
  // cards
  const CP=V(3.3,1.0,7.6);
  showC(scopeCard,['h2','scope1','scope2'].includes(bid),CP,t,shS.t0,1,{k:+(((t*.15)%1)).toFixed(2),flip:bid==='scope2'?(Math.floor(t*1.6)%2):0,q:bid==='scope1'?1:bid==='scope2'?2:0});
  ideaCard.visible=aimCard.visible=zebraCard.visible=false;
  {const on=['h2','scope1','scope2'].includes(bid),D0=dzP(t);pop3D(Y.hb,t,A('periskop')+.3,D0.clone().add(V(-8,10.5,8)).toArray(),2.0,0,bid==='scope1');pop3D(Y.ca,t,A('kecepatan'),D0.clone().add(V(-8,10.5,8)).toArray(),2.0,0,bid==='scope2')}
  {const on=bid==='aim';leadLine.visible=futRing.visible=nowRing.visible=on;if(on){const D0=dzP(t),F=LEAD(t).setY(SE.y+.3),S0=scopeP(t).setY(SE.y+.3),k=smoother(seg(t,A('dibidik'),A('depan')));const d=F.clone().sub(S0);leadLine.position.copy(S0);leadLine.quaternion.setFromUnitVectors(V(0,1,0),d.clone().normalize());leadLine.scale.set(1,Math.max(.01,d.length()*k),1);
     nowRing.position.copy(D0).setY(SE.y+.3);futRing.position.copy(F);futRing.scale.setScalar(.8+.15*Math.sin(t*6));futRing.visible=k>.05;
     pop3D(Y.now,t,A('posisi'),D0.clone().add(V(0,9,0)).toArray(),2.2,0,true);pop3D(Y.lat,t,A('depan'),F.clone().add(V(0,9,0)).toArray(),2.2,0,true)}else{Y.now.visible=false;Y.lat.visible=false}}
  {const on=bid==='idea';greyM.visible=redX.visible=on;model.visible=true;if(on){model.scale.setScalar(.5);model.rotation.y=0;model.position.set(TM.x+.33,TT+7.5*.0045,TM.z+.05);redX.visible=t>A('sembunyikan')+.2;redX.scale.setScalar(backOut(clamp((t-A('sembunyikan')-.2)/.3)));
     pop3D(Y.hide,t,A('jangan'),[TM.x-.33,TT+.36,TM.z+.2],.06,0,true);pop3D(Y.conf,t,A('bikin'),[TM.x+.33,TT+.36,TM.z+.2],.06,0,true)}else{model.scale.setScalar(1);model.rotation.y=.5;model.position.set(RM.x+.6,.98+7.5*.009,RM.z-2.2);Y.hide.visible=Y.conf.visible=false}}
  {const on=['game1','game2'].includes(bid);sav.visible=on;if(on)model.visible=false;ZB.forEach((c,i)=>{c.visible=on;if(!on)return;const a=i*2.39,rr=.03+.09*Math.sqrt(i/9);c.position.set(TM.x-.12+Math.cos(a)*rr+Math.sin(t*.8+i)*.004,TT+.03,TM.z+Math.sin(a)*rr*.6);billboardY(c)});
   lion.visible=on;if(on){lion.position.set(TM.x+.3,TT+.03,TM.z+.16);billboardY(lion);redraw(lion,{q:bid==='game2'?1:0})}
   pop3D(Y.ke,t,A('mana',1),[TM.x-.1,TT+.28,TM.z+.1],.06,0,bid==='game2')}
  const ST={h3:'hook',idea:'point',aim:'point',sial:'sad',game1:'point',game2:'shock',final1:'open',final2:'wink'};
  {const h=HS[bid],tbl2=bid==='idea'||(bid==='game2'&&t>A('ekor')-.1);const hp=h?[RM.x+h.p[0],RM.z+h.p[1],0]:(tbl2?[RM.x+1.1,RM.z-3.3,0]:null);
   hostDo(t,(bid==='game2')?{t0:A('ekor')-.1}:shS,!!hp,ST[bid]||'point',['final2'].includes(bid),hp||undefined)}
  // 3D text
  pop3D(Y.y17,t,A('1917'),[grey.position.x,SE.y+12,grey.position.z],3.4,0,bid==='y17');
  pop3D(Y.p8,t,A('hampir'),[grey.position.x,SE.y+10,grey.position.z],2.6,0,bid==='sink');
  pop3D(Y.k2k,t,A('dua'),[dz.position.x,SE.y+16,dz.position.z-10],5,0,bid==='fleet');
