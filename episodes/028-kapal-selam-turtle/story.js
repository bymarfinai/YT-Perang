// 028 — Bushnell's Turtle (1775–76): the first combat submarine, hand-cranked by one man.
//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
CINE={light:{sun:1.6,hemi:.5,fill:.85,el:[10,22],exp:1.1},bloom:{amt:.45,th:1},grade:{split:.5,warm:.5,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.6,cool:.4},flash:'#ffe2b0',noHookFlash:true};
ENVOPT={particles:'dust',birds:4,wind:1,indoor:[[-40,0,9]],clouds:false,_cn:14};
TOWN.forEach(o=>o.visible=false);
makeGround({kind:'meadow',amp:1,hill:16,pads:[[0,0,24],[-40,0,12]],tufts:900,rocks:60,seed:28});
// ---- New York harbour (SY=-200): British fleet, HMS Eagle (64 guns, ~48 m) ----
const SY=-200,SE=V(0,SY,0);const sea=makeSea({pos:SE,color:'#24465a'});
{const sh=mesh(new THREE.PlaneGeometry(260,50).rotateX(-Math.PI/2),M(rep(TX.grass,30,6),'#5a7a4a'),false,true);sh.position.set(SE.x,SE.y+1,SE.z-110);scene.add(sh)}
[...Array(7)].forEach((_,i)=>{const h=PK.dutchHouse?PK.dutchHouse():PK.suburbHouse();h.position.set(SE.x-40+i*12,SE.y+1,SE.z-100);scene.add(h)});
const EG=V(SE.x+10,SE.y+.4,SE.z-30);const eagle=PK.galleon({trim:'#c9a03a',flag:'gb'});eagle.scale.setScalar(3);eagle.position.copy(EG);eagle.rotation.y=.35;scene.add(eagle);
const fleet=[[-40,-60,.2],[40,-70,-.3],[-88,-25,.5],[92,-30,-.1]].map(([dx,dz,ry])=>{const g=PK.galleon({flag:'gb'});g.scale.setScalar(2.4);g.position.set(SE.x+dx,SE.y+.4,SE.z+dz);g.rotation.y=ry;scene.add(g);return g});
const lanterns=[];[[EG.x-8,EG.y+12,EG.z],[EG.x+14,EG.y+10,EG.z+4],[EG.x,EG.y+30,EG.z-3]].forEach(p=>{const l=new THREE.PointLight('#ffc878',0,26,1.5);l.position.set(...p);scene.add(l);lanterns.push(l)});
const tur=PK.turtleSub();scene.add(tur);
// ---- underwater set (UY=-400): ship's keel above, murky water ----
const UY=-400,UW=V(0,UY,0);
{const surf=mesh(new THREE.PlaneGeometry(200,200).rotateX(Math.PI/2),new THREE.MeshBasicMaterial({color:'#3f6f86',side:THREE.DoubleSide,transparent:true,opacity:.92}),false,false);surf.position.set(0,UY+8,0);scene.add(surf);
 const bed=mesh(new THREE.PlaneGeometry(200,200).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:rep(TX.sand,20,20),color:'#3a4a3e',roughness:1}),false,true);bed.position.set(0,UY-8,0);scene.add(bed);
 const r=rng(8);const rocks=[];for(let i=0;i<40;i++)rocks.push(new THREE.IcosahedronGeometry(.6+r()*1.4,0).translate((r()-.5)*80,UY-7.6,(r()-.5)*60));scene.add(mesh(mergeGeos(rocks),new THREE.MeshStandardMaterial({color:'#2e3a32',flatShading:true})))}
const hull=PK.galleon({flag:'gb'});hull.scale.setScalar(3);hull.position.set(0,UY+8.6,0);hull.rotation.y=Math.PI/2;scene.add(hull);hull.updateMatrixWorld(true);const KEELY=(()=>{let m=1e9;hull.traverse(o=>{if(o.isMesh){const b=new THREE.Box3().setFromObject(o),c=b.getCenter(V(0,0,0));if(Math.abs(c.x)<3&&Math.abs(c.z)<6)m=Math.min(m,b.min.y)}});return m<1e8?m:UY+6.5})();
const uwL=new THREE.PointLight('#9ad0e0',220,40,1.2);uwL.position.set(2,UY+4,6);scene.add(uwL);
const tur2=PK.turtleSub();scene.add(tur2);const TURY=KEELY-tur2.userData.drillTop-.02;
// ---- Saybrook workshop (x=-40) ----
const RM=V(-40,0,0);makeRoom({pos:RM,w:12,d:10,h:4.6,wall:'#a8906a',wains:'#5a4430',floor:'#6a5034',kit:'mr-028-0'});
const tur3=PK.turtleSub();tur3.position.set(RM.x+.6,0,RM.z-1.6);scene.add(tur3);
const bench=PK.desk({wood:'#6a4a30'});bench.scale.setScalar(1.2);bench.position.set(RM.x-3,0,RM.z-3);scene.add(bench);
const modernSub=PK.submarine();scene.add(modernSub);
// ---- people ----
const bush=char3D('scholar',1.8);scene.add(bush);const lee=char3D('colonial',1.82);scene.add(lee);const brits=[char3D('english17',1.84),char3D('english17',1.8)];brits.forEach(c=>scene.add(c));
const FX=fxPool(60);
// ---- cards ----
const ideaCard=new THREE.Group(); /* [928] kartu tak terpakai */
const airCard=new THREE.Group(); /* [928] kartu tak terpakai */
const bikeCard=new THREE.Group(); /* [928] kartu tak terpakai */
Object.assign(Y,{y76:makeYear('SEPTEMBER 1776'),s1:makeYear('1 MENEMPEL'),s2:makeYear('2 MENGEBOR'),s3:makeYear('3 BOM WAKTU')}); /* [928] layar bersih: 9 teks -> 4 */
makeMist([{c:V(0,SY,-180),r:[260,50],n:24,s:[40,80],y:[1,8],op:.3,drift:1.5},{c:V(0,SY,-60),r:[380,300],n:22,s:[60,120],y:[70,110],op:.42,drift:3}],{seed:28});
// ---- maquettes on Bushnell's workbench: sea cross-section (idea) → stationary bike in a wardrobe (analogy) ----
[Y.s1,Y.s2,Y.s3].forEach(y=>y.userData.noFit=1);   /* labels pinned to their parts */
const BT=.98,BM=V(RM.x-3,BT,RM.z-3);
const aq=new THREE.Group();aq.position.copy(BM);scene.add(aq);aq.visible=false;
{aq.add(mesh(new THREE.BoxGeometry(.8,.03,.34).translate(0,.015,0),new THREE.MeshStandardMaterial({map:rep(TX.sand,2,1),color:'#a89a72'})));
 const wt=mesh(new THREE.BoxGeometry(.8,.3,.34).translate(0,.18,0),new THREE.MeshStandardMaterial({color:'#2f6f8a',transparent:true,opacity:.5,roughness:.4,depthWrite:false}),false,false);aq.add(wt);
 const fr=new THREE.MeshStandardMaterial({color:'#3a2a1e'});[[-.4,0],[.4,0]].forEach(([x])=>{aq.add(mesh(new THREE.BoxGeometry(.015,.34,.35).translate(x,.17,0),fr))})}
const mShip=PK.galleon({flag:'gb'});{const b=new THREE.Box3().setFromObject(mShip);mShip.scale.setScalar(.34/Math.max(.01,b.max.x-b.min.x))}mShip.position.set(.1,.33,0);aq.add(mShip);
const mTur=PK.turtleSub();{const b=new THREE.Box3().setFromObject(mTur);mTur.scale.setScalar(.05/Math.max(.01,b.max.y-b.min.y))}aq.add(mTur);
const kos=new THREE.Group();kos.position.copy(BM);scene.add(kos);kos.visible=false;
{const wd=new THREE.MeshStandardMaterial({map:rep(TX.wood,1,2),color:'#7a5232',roughness:.8});kos.add(mesh(new THREE.BoxGeometry(.4,.02,.3).translate(0,.01,0),wd));[[-.19,0],[.19,0]].forEach(([x])=>kos.add(mesh(new THREE.BoxGeometry(.02,.46,.3).translate(x,.24,0),wd)));kos.add(mesh(new THREE.BoxGeometry(.4,.02,.3).translate(0,.47,0),wd));kos.add(mesh(new THREE.BoxGeometry(.4,.46,.02).translate(0,.24,-.14),wd));
 const dr=mesh(new THREE.BoxGeometry(.2,.44,.015).translate(.1,0,0),wd);dr.position.set(.19,.24,.15);dr.rotation.y=-1.9;kos.add(dr);
 const bk=new THREE.MeshStandardMaterial({color:'#2a2522',roughness:.5});kos.add(mesh(new THREE.TorusGeometry(.05,.008,8,20).translate(-.05,.07,0),bk));kos.add(mesh(new THREE.BoxGeometry(.16,.012,.012).translate(.0,.12,0).rotateZ(.2),bk));kos.add(mesh(new THREE.BoxGeometry(.012,.1,.012).translate(.06,.08,0),bk));kos.add(mesh(new THREE.BoxGeometry(.06,.01,.03).translate(.06,.14,0),new THREE.MeshStandardMaterial({color:'#6a2a24'})));
 kos.add(mesh(new THREE.TorusGeometry(.03,.006,6,16).rotateY(Math.PI/2).translate(-.11,.2,0),new THREE.MeshStandardMaterial({color:'#c9a03a',metalness:.5,roughness:.3})))}
const flood=mesh(new THREE.BoxGeometry(.37,1,.27).translate(0,.5,0),new THREE.MeshStandardMaterial({color:'#3f8fb0',transparent:true,opacity:.45,depthWrite:false,roughness:.1}),false,false);flood.position.set(0,.02,0);kos.add(flood);
const rider=char3D('engineer',1.8);rider.scale.setScalar(.1);scene.add(rider);rider.visible=false;
// ---- X-ray air: a bubble of air inside the workshop Turtle that shrinks ----
const airB=mesh(new THREE.SphereGeometry(.55,24,16),new THREE.MeshBasicMaterial({color:'#bfeaff',transparent:true,opacity:.45,depthWrite:false,toneMapped:false}),false,false);airB.layers.set(L_FX);scene.add(airB);airB.visible=false;
// ---- plan labels under the real keel ----
const PL=[0,1,2].map(()=>{const g=new THREE.Group(),m=new THREE.MeshBasicMaterial({color:'#ffd21f',toneMapped:false,depthTest:false});g.add(new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,1,6).translate(0,.5,0),m));g.traverse(o=>{o.layers.set(L_FX);o.renderOrder=20});scene.add(g);g.visible=false;return g});
function lineTo(g,a,b,k){g.visible=k>0;if(!g.visible)return;const d=b.clone().sub(a);g.position.copy(a);g.children[0].quaternion.setFromUnitVectors(V(0,1,0),d.clone().normalize());g.children[0].scale.set(1,d.length()*k,1)}
//@@STORY
MUSIC_MODE='comic';PRESET_B='sea';
const PROPER=new Set(['amerika','inggris','new','york','yale','david','bushnell','turtle','september','sersan','ezra','lee','hms','eagle']);
const FIX={'nyu':'New','yeil':'Yale','defid':'David','busnel':'Bushnell','tertel':'Turtle','tertel.':'Turtle.','tertel,':'Turtle,','li':'Lee','ha':'H','em':'M','es':'S','igel':'Eagle','igel.':'Eagle.'};
const t_hookEnd=A('tahun',1);
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "Kapal selam pertama di medan perang..." → 'kapal' = tur2 | flash-forward | underwater,crank,bubbles | O(V(-4+clamp(t/2.4)*4,T2.y,0),[-4.2,-.7,5],[-3,- fov44 | tur2 | 0.00s
// h2 | "digerakkan pakai" → 'digerakkan' = tur3 | cerita | crank,creak |  | tur3 | 2.73s
// h3 | "engkol tangan." → Opa | opa | pop |  | Opa | -
// y75 | "Tahun 1775," → '1775' = eagle | cerita | timpani,waves | O(EG,[-60,10,70],[-50,9,60],[0,6,-20]) fov48 | eagle | 5.17s
// y75b | "perang kemerdekaan Amerika." → 'kemerdekaan' = eagle | glide | - | O(EG,[-26,4,30],[-23,4,27],[0,9,0]) | eagle | 6.99s
// fleet | "Armada Inggris berlabuh di" → 'armada' = eagle,fleet | cerita | creak,gull | O(EG,[40,14,60],[30,12,54],[-10,6,-20]) fov50 | eagle,fleet | 8.41s
// fleet2 | "pelabuhan New York." → 'pelabuhan' = eagle,fleet | glide | - | O(EG,[22,3,44],[18,3,40],[-10,5,-10]) | eagle,fleet | 9.96s
// bush | "Mahasiswa Yale bernama" → 'mahasiswa' = bush | cerita | dig,clang | O(RM,[2.6,1.8,5],[2.2,1.8,4.4],[-.4,1.3,-1.6]) fov44 | bush | 11.43s
// bush2 | "David Bushnell punya ide:" → 'bushnell' = bush | glide | pop | O(RM,[-.7,1.5,2.6],[-.9,1.5,2.2],[-1.4,1.3,-1]) | bush | 13.07s
// idea | "kapal kecil yang menyelam diam-diam ke" → 'kecil' = aq | cerita | splash,bubbles,pop | V(0,.2,0)) fov9 | aq | 14.88s
// idea2 | "bawah kapal musuh." → 'musuh' = mShip | glide | - | V(0,.2,0)) fov9 | mShip | 17.46s
// name | "Hasilnya: Turtle." → 'turtle' = tur3 | cerita | timpani,creak | O(V(RM.x+.6,1.4,RM.z-1.6),[-3.6,.9,6],[3.6,.9,6] fov40 | tur3 | 19.00s
// shape | "Tong kayu ek" → 'tong' = tur3 | cerita | thud | O(V(RM.x+.6,1.4,RM.z-1.6),[0,3.4,5.4],[0,3,4.8], fov40 | tur3 | 19.75s
// one | "untuk satu orang," → 'orang' = tur3 | cerita | - | P3([C.x+1.3,C.y+1.2,C.z+2.3],[C.x+1.1,C.y+1.1,C… fov40 | tur3 | 21.26s
// shell | "bentuknya seperti dua tempurung" → 'tempurung' = tur3 | glide | - | P3([C.x+3.6,C.y+.2,C.z+.4],[C.x+3.2,C.y+.3,C.z+… fov40 | tur3 | 23.01s
// shell2 | "kura-kura yang ditempel." → 'ditempel' = tur3 | cerita | - | P3([C.x-2.2,C.y+1.4,C.z+2.6],[C.x-1.9,C.y+1.3,C… fov40 | tur3 | 24.34s
// dive | "Untuk menyelam, air dimasukkan ke tangki." → 'menyelam' = tur | cerita | underwater |  | tur | 25.54s
// crank | "Untuk maju, pengemudinya memutar" → 'maju' = tur3 | cerita | crank | O(V(RM.x+.6,1.35,RM.z-1.6),[4.6,.6,3.6],[4,.5,3. fov36 | tur3 | 28.35s
// crank2 | "engkol baling-baling..." → 'baling-baling' = tur3 | glide | - | P3([C.x+2.4,C.y+.1,C.z+1.6],[C.x+2.1,C.y+.1,C.z… fov36 | tur3 | 30.32s
// solo | "sendirian, sambil menyetir." → 'sendirian' = lee | cerita | - | O(LB,[-2.6,2.4,3.6],[-2.2,2.4,3.2],[0,1.6,0]) fov42 | lee | 31.59s
// air | "Udaranya hanya cukup sekitar setengah jam." → Opa | opa | tick,heartbeat,pop |  | Opa | -
// plan | "Rencananya: menempel di bawah kapal Inggris," → 'menempel' = tur2 | cerita | pop,clang | V(0,TURY-.12,0) fov44 | tur2 | 37.20s
// plan2 | "mengebor lambungnya," → 'mengebor' = tur2 | glide | drill | V(lerp(1.8,1.6,sp),2.5,lerp(2.6,2.3,sp))) fov40 | tur2 | 39.22s
// plan3 | "lalu memasang bom waktu berisi mesiu." → 'bom' = tur2 | cerita | tick | V(lerp(-3.6,-3.3,sp),1.2,lerp(4.6,4.3,sp))) fov42 | tur2 | 41.23s
// y76 | "September 1776," → 'september' = Y.y76 | cerita | timpani,waves | O(V(SE.x-30+(B(s.id)==='retreat'?(t-A('udara',1) fov42 | Y.y76 | 42.96s
// lee | "Sersan Ezra Lee berangkat tengah malam" → 'ezra' = lee | cerita | - | O(LB,[2.6,2.2,3.4],[2.3,2.2,3],[0,1.7,0]) fov42 | lee | 45.31s
// eagle | "menuju kapal bendera Inggris, HMS Eagle." → 'eagle' = eagle | cerita | creak,bubbles | O(EG,[-40,1.4,40],[-34,1.3,34],[0,14,0]) fov48 | eagle | 49.24s
// under | "Untungnya, dia berhasil sampai" → 'berhasil' = tur2 | cerita | underwater,heartbeat | O(T2,[4.4,-.6,4.8],[3.3,-.4,3.8],[0,1.2,0]) fov44 | tur2 | 50.90s
// under2 | "tepat di bawah kapal tanpa ketahuan." → 'bawah' = tur2 | glide | - | O(T2,[-2.2,-1.2,3.2],[-2,-1.1,2.8],[0,2,0]) fov46 | tur2 | 52.36s
// drill | "Sialnya... bornya" → 'bornya' = tur2 | cerita | drill | O(T2,[1.7,1.1,2.4],[1.35,1.2,1.9],[.1,1.85,-.05] fov38 | tur2 | 55.31s
// drill2 | "mentok besi, tidak bisa menancap." → 'besi' = tur2 | glide | clang,screech,drill | O(T2,[1.1,1.6,1.4],[.95,1.65,1.2],[.1,1.9,-.05]) fov36 | tur2 | 56.11s
// retreat | "Udara menipis, fajar datang, dan dia" → 'menipis' = tur | cerita | bubbles,crank |  | tur | 58.43s
// retreat2 | "terpaksa mundur." → 'mundur' = tur | glide | - | O(V(SE.x-30+(t-A('udara',1))*1.2,SE.y-.4,SE.z+6) | tur | 60.95s
// boom | "Bomnya dilepas dan" → 'dilepas' = eagle | cerita | tick | O(EG,[-50,6,50],[-46,6,46],[-14,4,14]) fov48 | eagle | 62.10s
// boom2 | "meledak di air, tanpa korban." → 'meledak' = ()=>[[EG.x-25,EG.y,EG.z… | glide | boom,splashBig | O(EG,[-34,3,38],[-32,3,36],[-22,4,22]) | ()=>[[EG.x-25,EG.y,EG.z… | 62.81s
// game1 | "Bayangkan mengayuh sepeda statis di dalam" → 'mengayuh' = kos | cerita | pop | V(0,.2,0)) fov9 | kos | 65.53s
// game1b | "lemari... di bawah air... sambil" → 'lemari' = kos | cerita | - | V(0,.2,0)) fov9 | kos | 67.39s
// game2 | "menyetir. Turtle" → Opa | opa | bubbles | A('menyetir',2)-.3,s.t1+.1)),L=BM.clone().add(V( fov9 | Opa | -
// legacy | "gagal, tapi idenya hidup sampai hari ini." → 'idenya' = modernSub | cerita | horn,whoosh | O(V(SE.x-30,SE.y,SE.z+20),[6,1,16],[2,.9,14],[0, fov44 | modernSub | 72.29s
// final1 | "Karena kadang, penemuan pertama..." → Opa | opa | - |  | Opa | -
// final1b | "bukan dibuat untuk menang, tapi untuk" → Opa | opa | - |  | Opa | -
// final2 | "memulai." → Opa | opa | pop | B(s.id)],L=OL(h.lk) | Opa | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[[0,'h1'],[A('digerakkan'),'h2'],[A('engkol',1),'h3'],
  [A('tahun',1),'y75'],[A('perang',2),'y75b'],[A('armada'),'fleet'],[A('pelabuhan'),'fleet2'],[A('mahasiswa'),'bush'],[A('david'),'bush2'],[A('kapal',2),'idea'],[A('bawah',1),'idea2'],
  [A('hasilnya'),'name'],[A('tong'),'shape'],[A('untuk',1),'one'],[A('bentuknya'),'shell'],[A('kura-kura'),'shell2'],
  [A('untuk',2),'dive'],[A('untuk',3),'crank'],[A('engkol',2),'crank2'],[A('sendirian'),'solo'],[A('udaranya'),'air'],
  [A('rencananya'),'plan'],[A('mengebor'),'plan2'],[A('lalu'),'plan3'],[A('september'),'y76'],[A('sersan'),'lee'],[A('menuju'),'eagle'],
  [A('untungnya'),'under'],[A('tepat'),'under2'],[A('sialnya'),'drill'],[A('mentok'),'drill2'],[A('udara',1),'retreat'],[A('terpaksa'),'retreat2'],[A('bomnya'),'boom'],[A('meledak'),'boom2'],
  [A('bayangkan'),'game1'],[A('lemari'),'game1b'],[A('menyetir',2),'game2'],[A('gagal'),'legacy'],[A('karena'),'final1'],[A('bukan'),'final1b'],[A('memulai'),'final2'],[END+5,'end']];
// [928] sub-shot → set asal
const BASE={y75b:'y75',fleet2:'fleet',bush2:'bush',idea2:'idea',one:'name',shell:'shape',shell2:'shape',crank2:'crank',solo:'y76',plan2:'plan',plan3:'plan',lee:'y76',under2:'under',drill2:'drill',retreat2:'retreat',boom2:'boom',game1b:'game1',final1b:'final1'},B=id=>BASE[id]||id;
const HOST_SHOTS=['h3','air','game2','final1','final1b','final2'];
const FLASH_FWD=['h1']; // hook = klimaks: Turtle sudah di bawah lunas kapal Inggris
const GLIDE={y75b:.7,fleet2:.8,bush2:.6,idea2:.6,shell:.7,crank2:.6,plan2:.6,under2:.7,drill2:.5,retreat2:.7,boom2:.7};
CAP_HIDE.push([A('september'),A('1776',1,true)]);
const DIPS=[[A('tahun',1),'#0b0d14',.25],[A('sialnya'),'#000000',.15]];
const IRIS=[[A('bayangkan'),.5],[A('gagal'),.5]];
const FLASHES=[[A('mentok'),.12,.4],[A('meledak')+.1,.25,.5]];
const IMPACTS=[[.05,.04],[A('tangan'),.05],[A('turtle',1),.05],[A('mentok'),.08],[A('meledak'),.1]];
const UWS=['h1','under','drill','plan'];
// Opa in Bushnell's workshop, next to the full-size Turtle
const OP=V(RM.x+2.4,0,RM.z-1.1);
const HS={h3:{lk:[-.6,1.6,-.5],d:[.4,-.1,5.4],fov:44,roll:3},air:{lk:[-.75,1.45,-.35],d:[-.5,0,5.2],fov:44,roll:-3},final1:{lk:[-.55,1.65,-.5],d:[-.7,-.1,5.2],fov:42,roll:2},final2:{lk:[-.1,1.95,0],d:[.5,-.1,3.0],fov:36,roll:0}};   /* look = midpoint Opa↔Turtle, camera straight in front of it: both always in frame */
const OL=a=>V(OP.x+a[0],a[1],OP.z+a[2]);
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'sea',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};
  const T2=V(0,TURY+.2,0);
  switch(B(s.id)){
    case 'h1': O(V(-4+clamp(t/2.4)*4,T2.y,0),[-4.2,-.7,5],[-3,-.5,4],[0,1,0]);r.fill=1.6;r.pb='sea';r.preset=.55;r.fov=44;r.creep=0;r.roll=-5+lt*3;break;
    case 'under': O(T2,[4.4,-.6,4.8],[3.3,-.4,3.8],[0,1.2,0]);r.fill=1.6;r.focus=T2.clone().add(V(0,1,0));r.fstop=2.4;r.pb='sea';r.preset=.55;r.fov=44;break;
    case 'drill': O(T2,[1.7,1.1,2.4],[1.35,1.2,1.9],[.1,1.85,-.05]);r.fill=1.6;r.focus=T2.clone().add(V(.2,1.9,-.1));r.fstop=2;r.pb='sea';r.preset=.55;r.fov=38;r.creep=0;r.roll=Math.sin(t*30)*.5;break;
    case 'h2': case 'crank': O(V(RM.x+.6,1.35,RM.z-1.6),[4.6,.6,3.6],[4,.5,3.1],[.6,0,0]);r.preset=.5;r.pb='golden';r.fov=36;r.creep=0;break;
    case 'y75': O(EG,[-60,10,70],[-50,9,60],[0,6,-20]);r.pb='dusk';r.fov=48;r.creep=0;break;
    case 'fleet': O(EG,[40,14,60],[30,12,54],[-10,6,-20]);r.pb='dusk';r.fov=50;r.creep=0;break;
    case 'bush': O(RM,[2.6,1.8,5],[2.2,1.8,4.4],[-.4,1.3,-1.6]);r.preset=.5;r.pb='golden';r.fov=44;break;
    case 'name': O(V(RM.x+.6,1.4,RM.z-1.6),[-3.6,.9,6],[3.6,.9,6],[0,.3,0]);r.preset=.5;r.pb='golden';r.fov=40;r.creep=0;break;
    case 'shape': O(V(RM.x+.6,1.4,RM.z-1.6),[0,3.4,5.4],[0,3,4.8],[0,0,0]);r.preset=.5;r.pb='golden';r.fov=40;r.creep=0;break;
    case 'dive': case 'retreat': case 'y76': O(V(SE.x-30+(B(s.id)==='retreat'?(t-A('udara',1))*1.2:0),SE.y-.4,SE.z+6),s.id==='dive'?[-4.5,.6,6]:[-8,1.4,10],s.id==='dive'?[-3.5,.4,4.6]:[-6,1.2,8],s.id==='dive'?[0,.4,0]:[0,.4,0]);r.pb=s.id==='retreat'?'golden':'night';r.fill=1.8;r.fov=42;r.creep=0;r.roll=s.id==='dive'?-4:0;break;
    case 'eagle': O(EG,[-40,1.4,40],[-34,1.3,34],[0,14,0]);r.pb='night';r.fill=1.8;r.fov=48;r.roll=3;r.creep=0;break;
    case 'boom': O(EG,[-50,6,50],[-46,6,46],[-14,4,14]);r.pb='golden';r.fov=48;r.creep=0;break;
    case 'legacy': O(V(SE.x-30,SE.y,SE.z+20),[6,1,16],[2,.9,14],[0,1.6,0]);r.pb='golden';r.fill=1.6;r.fov=44;r.creep=0;break;
    case 'h3': case 'air': case 'final1': case 'final2': {const h=HS[B(s.id)],L=OL(h.lk);r.look=L;r.pos=L.clone().add(V(...h.d).multiplyScalar(lerp(1.06,.94,sp)));r.fov=h.fov;r.roll=h.roll;r.preset=.5;r.pb='golden';r.fill=1.4;r.creep=.0012;r.focus=OP.clone().add(V(0,1.6,0));r.fstop=2.2}break;
    case 'idea': {const L=BM.clone().add(V(0,.2,0));r.pos=CAM.iso(L,lerp(18,10,sp),16,lerp(1.5,1.3,sp));r.look=L;r.fov=9;r.preset=.5;r.pb='golden';r.fill=1.4;r.focus=L;r.fstop=2.8}break;   /* sea cross-section on the workbench */
    case 'plan': {const T=V(0,TURY-.12,0);   /* pure position (tur2 is placed in UPDATE, after rig) */r.pos=T.clone().add(V(lerp(5.2,4.6,sp),.6,lerp(5.8,5.2,sp)));r.look=T.clone().add(V(-.2,1.4,0));r.fov=44;r.pb='sea';r.preset=.55;r.fill=1.6;r.creep=0;r.noBokeh=1}break;   /* labelled plan under the real keel */
    case 'game1': {const L=BM.clone().add(V(0,.2,0));r.pos=CAM.iso(L,lerp(26,18,sp),24,lerp(1.0,.85,sp));r.look=L;r.fov=9;r.preset=.5;r.pb='golden';r.fill=1.4;r.focus=L;r.fstop=2.8}break;
    case 'game2': {const k=smoother(seg(t,A('menyetir',2)-.3,s.t1+.1)),L=BM.clone().add(V(0,.2,0)).lerp(BM.clone().add(V(.3,.75,-.6)),k);r.pos=CAM.iso(L,lerp(18,26,k),lerp(24,10,k),lerp(.8,3.9,k));r.look=L;r.fov=9;r.preset=.5;r.pb='golden';r.fill=1.4;r.focus=BM.clone();r.fstop=2.8}break;
    default: hostCam(r,O,['idea','air','plan','game1','game2'].includes(s.id));r.pb='day';
  }
  {const C=V(RM.x+.6,1.4,RM.z-1.6),TP=V(0,TURY-.12,0),LB=V(SE.x-30,SE.y,SE.z+6);
  switch(s.id){ // [928] sudut kamera sub-shot
    case 'y75b': O(EG,[-26,4,30],[-23,4,27],[0,9,0]);break;
    case 'fleet2': O(EG,[22,3,44],[18,3,40],[-10,5,-10]);break;
    case 'bush2': O(RM,[-.7,1.5,2.6],[-.9,1.5,2.2],[-1.4,1.3,-1]);break;
    case 'idea2': {const L=BM.clone().add(V(0,.2,0));r.pos=CAM.iso(L,lerp(-10,-16,sp),12,1.2);r.look=L;r.fov=9;r.focus=L}break;
    case 'one': r.pos=P3([C.x+1.3,C.y+1.2,C.z+2.3],[C.x+1.1,C.y+1.1,C.z+2],sp);r.look=C.clone().add(V(0,.6,0));r.fov=40;break;
    case 'shell': r.pos=P3([C.x+3.6,C.y+.2,C.z+.4],[C.x+3.2,C.y+.3,C.z+.8],sp);r.look=C.clone().add(V(0,.1,0));r.fov=40;break;
    case 'shell2': r.pos=P3([C.x-2.2,C.y+1.4,C.z+2.6],[C.x-1.9,C.y+1.3,C.z+2.3],sp);r.look=C.clone().add(V(0,.3,0));r.fov=40;break;
    case 'crank2': r.pos=P3([C.x+2.4,C.y+.1,C.z+1.6],[C.x+2.1,C.y+.1,C.z+1.4],sp);r.look=C.clone().add(V(.5,-.1,0));r.fov=36;break;
    case 'solo': O(LB,[-2.6,2.4,3.6],[-2.2,2.4,3.2],[0,1.6,0]);r.pb='night';r.fill=1.8;r.fov=42;break;
    case 'lee': O(LB,[2.6,2.2,3.4],[2.3,2.2,3],[0,1.7,0]);r.pb='night';r.fill=1.8;r.fov=42;break;
    case 'plan2': r.pos=TP.clone().add(V(lerp(1.8,1.6,sp),2.5,lerp(2.6,2.3,sp)));r.look=TP.clone().add(V(.1,2.3,0));r.fov=40;break;
    case 'plan3': r.pos=TP.clone().add(V(lerp(-3.6,-3.3,sp),1.2,lerp(4.6,4.3,sp)));r.look=TP.clone().add(V(-.5,1.1,0));r.fov=42;break;
    case 'under2': O(T2,[-2.2,-1.2,3.2],[-2,-1.1,2.8],[0,2,0]);r.fov=46;break;
    case 'drill2': O(T2,[1.1,1.6,1.4],[.95,1.65,1.2],[.1,1.9,-.05]);r.fov=36;break;
    case 'retreat2': O(V(SE.x-30+(t-A('udara',1))*1.2,SE.y-.4,SE.z+6),[3.4,1,6.4],[3,1,5.6],[0,.4,0]);r.pb='golden';break;
    case 'boom2': O(EG,[-34,3,38],[-32,3,36],[-22,4,22]);break;
    case 'game1b': {const L=BM.clone().add(V(0,.2,0));r.pos=CAM.iso(L,lerp(-8,-16,sp),18,.9);r.look=L;r.fov=9;r.focus=L}break;
    case 'final1b': r.pos.lerp(r.look,.16);r.roll=-2;break;
  }}
  r.pos.add(CAM.hand(t,r.pos,r.look,.003,s.i));
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}

// Narasi → Layar (STANDAR 001)
const SUBJ={
  h1:{say:'kapal',at:subjBox(tur2)}, h2:{say:'digerakkan',at:subjBox(tur3)}, y75:{say:'1775',at:subjBox(eagle)}, y75b:{say:'kemerdekaan',at:subjBox(eagle)},
  fleet:{say:'armada',at:subjBox(eagle,...fleet)}, fleet2:{say:'pelabuhan',at:subjBox(eagle,...fleet)}, bush:{say:'mahasiswa',at:subjBox(bush)}, bush2:{say:'bushnell',at:subjBox(bush)},
  idea:{say:'kecil',at:subjBox(aq)}, idea2:{say:'musuh',at:subjBox(mShip)}, name:{say:'turtle',at:subjBox(tur3)}, shape:{say:'tong',at:subjBox(tur3)},
  one:{say:'orang',at:subjBox(tur3)}, shell:{say:'tempurung',at:subjBox(tur3)}, shell2:{say:'ditempel',at:subjBox(tur3)}, dive:{say:'menyelam',n:2,at:subjBox(tur)}, crank:{say:'maju',at:subjBox(tur3)},
  crank2:{say:'baling-baling',at:subjBox(tur3)}, solo:{say:'sendirian',at:subjBox(lee)}, plan:{say:'menempel',at:subjBox(tur2)}, plan2:{say:'mengebor',at:subjBox(tur2)}, plan3:{say:'bom',at:subjBox(tur2)},
  y76:{say:'september',at:subjBox(Y.y76)}, lee:{say:'ezra',at:subjBox(lee)}, eagle:{say:'eagle',at:subjBox(eagle)}, under:{say:'berhasil',at:subjBox(tur2)}, under2:{say:'bawah',n:3,at:subjBox(tur2)},
  drill:{say:'bornya',at:subjBox(tur2)}, drill2:{say:'besi',at:subjBox(tur2)}, retreat:{say:'menipis',at:subjBox(tur)}, retreat2:{say:'mundur',at:subjBox(tur)},
  boom:{say:'dilepas',at:subjBox(eagle)}, boom2:{say:'meledak',at:()=>[[EG.x-25,EG.y,EG.z+19],[EG.x-19,EG.y+10,EG.z+25]]}, game1:{say:'mengayuh',at:subjBox(kos)}, game1b:{say:'lemari',at:subjBox(kos)},
  legacy:{say:'idenya',at:subjBox(modernSub)},
};
// QA_OK — ditinjau 6 Des 2026 (contact sheet + frame CAM): temuan qa-clip ini sengaja/positif palsu.
//   PROP/CHAR = kotak-batas grup yang bertumpuk (deret kendaraan, bangunan latar, benda di dalam tenda/ruang, benda parkir di y −200)
//   CAM = kamera di dalam kotak-batas grup besar (interior sengaja: tenda, kabin, terowongan; atau grup latar), frame dicek bersih
//   EDGE = figuran di tepi frame pada shot rapat, bukan subjek
const QA_OK={'*':["CHAR char:colonial menembus turtleSub@-30,-201,6"]};
// LIGHT_FIX — cahaya terbaca per shot (tools/qa-light.mjs --fix): key = lampu lembut dari kamera, exp = pengali eksposur
const LIGHT_FIX={y75b:{key:0.8,exp:1},dive:{key:6,exp:1.6},y76:{key:0.8,exp:1}};
// LIGHT_OK — dicek mata 6 Des 2026: dive = Turtle di bawah air, gelap disengaja tapi terbaca
const LIGHT_OK=['dive'];
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.underwater(w,2.6,1);S.crank(w+.2,10,.6);S.bubbles(w+.4,10,.8)}],[A('digerakkan'),(S,w)=>{S.crank(w,10,1);S.creak(w+.5,.6)}],[A('tangan'),(S,w)=>S.pop(w)],
  [A('tahun',1),(S,w)=>{S.timpani(w);S.waves(w,3,.6)}],[A('armada'),(S,w)=>{S.creak(w,1);S.gull(w+.6,.6)}],[A('mahasiswa'),(S,w)=>{S.dig(w+.2,2,.4);S.clang(w+.8,600,.25)}],[A('ide'),(S,w)=>S.pop(w)],
  [A('turtle',1),(S,w)=>{S.timpani(w);S.creak(w+.3,.5)}],[A('tong'),(S,w)=>S.thud(w,.6)],[A('menyelam'),(S,w)=>{S.splash(w,.6);S.bubbles(w+.2,12,.8)}],[A('tangki'),(S,w)=>S.underwater(w,1.6,.6)],
  [A('maju'),(S,w)=>S.crank(w,12,.9)],[A('udaranya'),(S,w)=>{S.tick(w,5,.6);S.heartbeat(w+.4,2,.4)}],[A('rencananya'),(S,w)=>{S.pop(w+.3);S.pop(w+1.2);S.pop(w+2.1)}],
  [A('september'),(S,w)=>{S.timpani(w);S.waves(w,3,.7)}],[A('menuju'),(S,w)=>{S.creak(w,1);S.bubbles(w+.6,6,.5)}],[A('untungnya'),(S,w)=>{S.underwater(w,2,.8);S.heartbeat(w+.3,3,.5)}],
  [A('sialnya'),(S,w)=>S.drill(w,1.4,1)],[A('mentok'),(S,w)=>{S.clang(w,1100,1);S.screech(w+.05,.4,.7)}],[A('menancap'),(S,w)=>S.drill(w,.8,.8)],[A('udara',1),(S,w)=>{S.bubbles(w,8,.6);S.crank(w+.6,8,.6)}],
  [A('bomnya'),(S,w)=>S.tick(w,3,.6)],[A('meledak'),(S,w)=>{S.boom(w,1,.3);S.splashBig(w+.2,1)}],[A('bayangkan'),(S,w)=>S.pop(w)],[A('menyetir',2),(S,w)=>S.bubbles(w,6,.6)],
  [A('gagal'),(S,w)=>{S.horn(w+.8,1.4,.5)}],[A('karena')-.15,(S,w)=>S.whoosh(w)],[A('memulai'),(S,w)=>S.pop(w+.2)],
  /*explainer-sfx*/...[[A('diam-diam'),(S,w)=>S.pop(w,.6)],[A('menyelam'),(S,w)=>S.bubbles(w,6,.5)],[A('setengah'),(S,w)=>S.pop(w,.6)],[A('menempel'),(S,w)=>S.clang(w,380,.35)],[A('mengebor'),(S,w)=>S.drill(w,1.2,.5)],[A('memasang'),(S,w)=>S.tick(w,4,.5)],[A('menyetir',2)-.2,(S,w)=>{S.bubbles(w,10,.7);S.underwater(w,1.5,.4)}]].filter(e=>e[0]>.3),
];
function ambience(t){const s=shotAt(t).id;const uw=UWS.includes(s),harbor=['y75','fleet','dive','retreat','y76','eagle','boom','legacy'].includes(s),ws=['h2','crank','bush','name','shape'].includes(s);
  return{engine:0,strain:0,beds:{underwater:uw?.7:(s==='dive'?.3:0),sea:harbor?.5:0,harbor:harbor?.3:0,gulls:['fleet','retreat','legacy'].includes(s)?.6:0,night:['y76','eagle'].includes(s)?.5:0,room:ws?.4:0,clock:ws?.25:0,wind:harbor?.2:.1}}}
//@@UPDATE
  const bid=B(sid);
  const shS=shotAt(t),ltS=t-shS.t0;FX.reset();
  const harbor=['y75','fleet','dive','retreat','y76','eagle','boom','legacy'].includes(bid);sea.visible=harbor;if(harbor)sea.userData.waves(t,.3);
  lanterns.forEach(l=>l.intensity=['y76','eagle'].includes(bid)?60:0);
  [eagle,...fleet].forEach((g,i)=>{g.rotation.z=Math.sin(t*.6+i)*.02});
  // harbour Turtle: dives in 'dive', approaches at night, surfaces at dawn
  tur.visible=['dive','retreat','y76'].includes(bid);if(tur.visible){const base=V(SE.x-30,SE.y,SE.z+6);let y=SE.y-.6;if(bid==='dive')y=SE.y-.6-clamp((t-A('menyelam',2))/2.2)*1.05;if(bid==='retreat')base.x+= (t-A('udara',1))*1.2;
    tur.position.set(base.x,y,base.z);tur.userData.screwF.rotation.x=t*14;tur.rotation.y=bid==='y76'?.4:0;if(bid==='dive'&&t>A('menyelam'))for(let j=0;j<10;j++){const q=(t*1.6+j/10)%1;FX.puff(tur.position.clone().add(V(Math.sin(j)*.6,1.6+q*1.4,Math.cos(j)*.6)),.12+q*.25,.8*(1-q),'#e8f6ff')}}
  // underwater Turtle under the keel
  tur2.visible=UWS.includes(bid);if(tur2.visible){const k=bid==='h1'?clamp(t/2.4):1;tur2.position.set(-4+k*4,TURY-(1-k)*1.2-.12+Math.sin(t*1.3)*.08,0);tur2.userData.screwF.rotation.x=t*16;tur2.userData.screwV.rotation.y=t*10;
    const drilling=bid==='drill';tur2.userData.drill.rotation.y=drilling?t*30:0;tur2.userData.drill.position.y=tur2.userData.drillY+(drilling?Math.sin(t*20)*.03:0);
    for(let j=0;j<8;j++){const q=(t*1.2+j/8)%1;FX.puff(tur2.position.clone().add(V(-.2-q*.3,1.9+q*4,Math.sin(j*3)*.6)),.06+q*.14,.7*(1-q),'#dff4ff')}
    if(drilling&&t>A('mentok')-.05)for(let j=0;j<10;j++){const q=((t*3)+j/10)%1;FX.puff(tur2.position.clone().add(V(.2+Math.sin(j*2)*q*.6,tur2.userData.drillTop+q*.3,Math.cos(j*2)*q*.6)),.022,(1-q),'#ffe27a','#ffb02a')}}
  tur3.visible=['h2','crank','bush','name','shape','h3','air','final1','final2','idea','game1','game2'].includes(bid);if(tur3.visible){tur3.userData.screwF.rotation.x=['h2','crank'].includes(bid)?t*12:0;tur3.rotation.y=bid==='name'?(t-shS.t0)*.4:(bid==='shape'?(t-shS.t0)*.8:0)}
  // explosion in the river
  if(bid==='boom'){const T0=A('meledak');if(t>T0)for(let j=0;j<22;j++){const q=((t-T0)*.5+j/22)%1;FX.puff(EG.clone().add(V(-22+Math.sin(j)*3,q*16,22+Math.cos(j)*3)),1.2+q*4,.85*(1-q),j%4?'#f2f8fa':'#ffb04a',j%4?null:'#a04000')}}
  modernSub.visible=bid==='legacy';if(modernSub.visible){modernSub.position.set(SE.x-26,SE.y+.1,SE.z+12);tur.visible=true;tur.position.set(SE.x-33,SE.y-.4,SE.z+18);tur.rotation.y=0}
  // people
  [bush,lee,...brits].forEach(c=>c.visible=false);
  if(bid==='bush'){putC(bush,RM.x-1.4,RM.z-1,{expr:'focus',armR:[1.8,.6],handR:'point',look:1},t)}
  if(bid==='y76'){putC(lee,tur.position.x,tur.position.z,{expr:'worried',armR:[2.6,1.4],handR:'fist',look:1},t,tur.position.y+tur.userData.hullTop-1.25)}
  
  // cards
  ideaCard.visible=airCard.visible=bikeCard.visible=false;
  {const on=bid==='idea';aq.visible=on;if(on){const k=smoother(seg(t,A('kapal',2),A('musuh')+.3));mTur.position.set(lerp(-.32,.08,k),lerp(.25,.13,smoother(seg(t,A('menyelam'),A('ke',1)+.3))),.02);}}
  {const on=bid==='air';airB.visible=on;if(on){const c=tur3.position.clone().add(V(0,1.15,0)),k=clamp((t-A('udaranya'))/(A('jam',1)+.3-A('udaranya')));airB.position.copy(c);airB.scale.setScalar(lerp(1,.25,k)*(1+.03*Math.sin(t*5)))}
   tur3.traverse(m=>{if(m.isMesh&&m.material&&!m.material.isShaderMaterial){m.material.transparent=on;m.material.opacity=on?.28:1;m.material.depthWrite=!on}});}
  {const on=bid==='plan',T=tur2.position.clone(),ud=tur2.userData,T0=[A('menempel'),A('mengebor'),A('memasang')];const P=[T.clone().add(V(0,ud.hullTop||2.2,0)),T.clone().add(V(.1,ud.drillTop||2.6,0)),T.clone().add(V(-.6,1.0,0))];const L0=[V(-1.6,1.9,.4),V(1.4,2.4,.4),V(-1.9,.2,.4)].map(o=>T.clone().add(o));
   [Y.s1,Y.s2,Y.s3].forEach((y,i)=>{pop3D(y,t,T0[i],L0[i].toArray(),.17,0,on);lineTo(PL[i],L0[i].clone().add(V(0,-.12,0)),P[i],on?smoother(seg(t,T0[i],T0[i]+.35)):0)})}
  {const on=['game1','game2'].includes(bid),g2=bid==='game2';kos.visible=rider.visible=on;if(on){rider.position.copy(BM).add(V(-.03,.03,.02));billboardY(rider);redraw(rider,{expr:g2?'shock':'focus',armR:[1.6,.8],handR:'fist',armL:[1.6,.8],handL:'fist',look:1,bob:Math.round(Math.sin(t*12)*3),blink:blinkAt(t)});
     flood.scale.y=g2?Math.max(.01,smoother(seg(t,A('menyetir',2)-.3,A('menyetir',2)+.9))*.44):.01;flood.visible=g2}}
  const ST={h3:'hook',idea:'point',air:'worried',plan:'point',game1:'point',game2:'shock',final1:'open',final2:'wink'};
  {const h=HS[bid],atB=(bid==='game2'&&t>A('menyetir',2)-.3);const hp=h?[OP.x,OP.z,0]:(atB?[BM.x+.55,BM.z-1.2,0]:null);hostDo(t,(bid==='game2')?{t0:A('menyetir',2)-.3}:shS,!!hp,ST[bid]||'point',['final2'].includes(bid),hp||undefined)}
  // 3D text
  
  
  pop3D(Y.y76,t,A('september'),[tur.position.x-2.6,SE.y+2.7,tur.position.z+3.6],1.2,0,sid==='y76');
  
