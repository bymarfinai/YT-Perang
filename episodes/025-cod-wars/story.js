// 025 — The Cod Wars (1958–1976): Iceland vs the Royal Navy, won with net-cutters and NATO leverage.
//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
const NOTXT=()=>{const g=new THREE.Group();g.userData.noFit=1;return g}; /* [uji] teks dibuang demi layar bersih */
CINE={light:{sun:1.6,hemi:.5,fill:.85,el:[10,22],exp:1.1},bloom:{amt:.45,th:1},grade:{split:.5,warm:.5,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.6,cool:.4},flash:'#ffe2b0',noHookFlash:true};
ENVOPT={particles:'dust',birds:6,wind:1.4,indoor:[[-90,0,9]],clouds:false,_cn:18};
TOWN.forEach(o=>o.visible=false);
makeGround({kind:'meadow',amp:1.4,hill:20,pads:[[0,0,24],[-50,-10,30],[-90,0,12]],tufts:700,rocks:200,seed:25});
// ---- North Atlantic (SY=-200) with a harbour strip at z=-60 ----
const SY=-200,SE=V(0,SY,0);const sea=makeSea({pos:SE,color:'#2a4a5e'});
{const sh=mesh(new THREE.PlaneGeometry(240,50).rotateX(-Math.PI/2),M(rep(TX.stone,30,6),'#7a7c74'),false,true);sh.position.set(SE.x,SE.y+1.2,SE.z-75);scene.add(sh);
  const quay=mesh(new THREE.BoxGeometry(60,2.4,6),M(rep(TX.concrete,12,1),'#8a8a84'));quay.position.set(SE.x,SE.y+.2,SE.z-50);scene.add(quay)}
const vill=['#ff5a50','#ffd860','#6a9aff','#ffffff','#70c088','#ff6a5a'].map((c,i)=>{const h=formaActor(i%2?'fasad-amerika50b':'fasad-amerika50',{seed:250+i,lit:.5,tint:c});h.position.set(SE.x-24+i*9,SE.y+1.2,SE.z-64);h.scale.setScalar(.85);scene.add(h);return h});
const crates=[];for(let i=0;i<14;i++)crates.push(new THREE.BoxGeometry(1,.5,.7).translate(SE.x-6+(i%7)*1.1,SE.y+1.65+Math.floor(i/7)*.5,SE.z-51));const crateM=mesh(mergeGeos(crates),new THREE.MeshStandardMaterial({color:'#8a6a44'}));scene.add(crateM);
const trw=[PK.trawler(),PK.trawler({hull:'#6a3a2e'}),PK.trawler({hull:'#3a4a5a'})];trw.forEach(t=>{t.scale.setScalar(.9);scene.add(t)});
const frig=PK.warship({kind:'frigate',scale:.32});scene.add(frig);
const cg=PK.warship({kind:'coastguard',scale:.32});scene.add(cg);
const cut=PK.netCutter();cut.scale.setScalar(3);scene.add(cut);
const wire=mesh(new THREE.CylinderGeometry(.04,.04,1,6).translate(0,.5,0),new THREE.MeshStandardMaterial({color:'#2a2a2a'}),false,false);scene.add(wire);
const trwl=mesh(new THREE.CylinderGeometry(.05,.05,1,6).translate(0,.5,0),new THREE.MeshStandardMaterial({color:'#4a4030'}),false,false);scene.add(trwl);
const net=mesh(new THREE.ConeGeometry(2.6,7,12,1,true).rotateZ(Math.PI/2),new THREE.MeshStandardMaterial({color:'#3a5a4a',wireframe:true}),false,false);scene.add(net);
const usub=PK.submarine();scene.add(usub);
// ---- Keflavik air base (x=-50) ----
const KB=V(-50,0,-10);const kh=PK.hangar({w:24,l:22,h:9});kh.position.set(KB.x,0,KB.z-14);scene.add(kh);const rd=PK.radome();rd.position.set(KB.x+18,0,KB.z-6);scene.add(rd);
const jets=[0,1].map(i=>{const p=PK.plane({body:'#9aa2a6'});p.scale.setScalar(1.2);p.position.set(KB.x-10+i*17,1.6,KB.z+4);p.rotation.y=-Math.PI/2+.3;scene.add(p);return p});
{const rw=mesh(new THREE.PlaneGeometry(120,12).rotateX(-Math.PI/2),M(rep(TX.road,20,2),'#5a5a5e'),false,true);rw.position.set(KB.x,.05,KB.z+12);scene.add(rw)}
// ---- negotiation room (x=-90) ----
const RM=V(-90,0,0);makeRoom({pos:RM,w:12,d:10,h:4.4,wall:'#cfc6b2',wains:'#4a3e34',floor:'#5e4a3a',kit:'mr-025-0'});
const tbl=mesh(new THREE.BoxGeometry(4,.1,1.6),new THREE.MeshStandardMaterial({color:'#4a3426'}));tbl.position.set(RM.x,.85,RM.z-1.6);scene.add(tbl);
// ---- people ----
const fish=[char3D('fisher',1.8),char3D('fisher',1.76)];fish.forEach(c=>scene.add(c));const cgo=char3D('coastguard',1.84);scene.add(cgo);const adm=char3D('admiral',1.86);scene.add(adm);
const diplo=[char3D('suit',1.84),char3D('suit',1.82)];diplo.forEach(c=>scene.add(c));
const FX=fxPool(70);
// ---- cards ----
const mapCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const aceCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const kosCard=new THREE.Group(); /* [uji] kartu tak terpakai */
Object.assign(Y,{isl:makeYear('ISLANDIA'),kef:makeYear('KEFLAVIK'),y76:makeYear('1976 · 200 MIL'),ace:makeYear('KARTU AS'),gate:NOTXT()});
makeMist([{c:V(0,SY,-180),r:[260,50],n:26,s:[40,80],y:[1,8],op:.32,drift:1.5},{c:V(0,SY,30),r:[140,12],n:12,s:[12,22],y:[.3,2.5],op:.14},{c:V(0,SY,-60),r:[380,300],n:24,s:[60,120],y:[70,110],op:.45,drift:3}],{seed:25});
// ---- map maquette on the negotiation table: Iceland, fishing-limit rings that grow, trawlers ----
const MT=V(RM.x,.9,RM.z-1.6),mapG=new THREE.Group();mapG.position.copy(MT);scene.add(mapG);mapG.visible=false;
{const c=document.createElement('canvas');c.width=512;c.height=320;const g=c.getContext('2d');const gr=g.createRadialGradient(256,160,20,256,160,300);gr.addColorStop(0,'#3e7896');gr.addColorStop(1,'#1d3f58');g.fillStyle=gr;g.fillRect(0,0,512,320);
 g.strokeStyle='rgba(255,255,255,.12)';for(let i=0;i<512;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i,320);g.stroke()}for(let j=0;j<320;j+=32){g.beginPath();g.moveTo(0,j);g.lineTo(512,j);g.stroke()}
 const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;mapG.add(mesh(new THREE.BoxGeometry(1.5,.012,.95).translate(0,.006,0),[0,1,2,3,4,5].map(i=>i===2?new THREE.MeshStandardMaterial({map:tx,roughness:.85}):new THREE.MeshStandardMaterial({color:'#5a4a36'}))));
 const sh=new THREE.Shape();const P=[[-.16,0],[-.12,.06],[-.02,.075],[.08,.07],[.15,.03],[.16,-.02],[.1,-.06],[-.02,-.07],[-.12,-.05]];P.forEach(([x,y],i)=>i?sh.lineTo(x,y):sh.moveTo(x,y));const ig=new THREE.ExtrudeGeometry(sh,{depth:.02,bevelEnabled:true,bevelSize:.006,bevelThickness:.006,bevelSegments:2});ig.rotateX(-Math.PI/2);
 mapG.add(mesh(ig.translate(0,.012,0),new THREE.MeshStandardMaterial({color:'#d8d2b8',roughness:.9})));mapG.add(mesh(new THREE.ConeGeometry(.03,.04,6).translate(-.03,.05,0),new THREE.MeshStandardMaterial({color:'#f2f0ea',flatShading:true})))}
const ringM=new THREE.MeshBasicMaterial({color:'#e2463a',toneMapped:false});const LIM=[.2,.3,.44].map(R=>{const m=new THREE.Mesh(new THREE.TorusGeometry(R,.006,6,96).rotateX(Math.PI/2),ringM);m.position.y=.03;m.layers.set(L_FX);mapG.add(m);m.visible=false;return m});
const mTrw=[0,1,2,3].map(i=>{const k=PK.trawler();k.scale.setScalar(.0055);const a=i*1.7+.4;k.position.set(Math.cos(a)*.34,.014,Math.sin(a)*.25);k.rotation.y=a;mapG.add(k);return k});
// ---- 'anak kos vs pemilik kos' maquette on the same table ----
const kos=new THREE.Group();kos.position.copy(MT);scene.add(kos);kos.visible=false;
{const gm=new THREE.MeshStandardMaterial({map:rep(TX.grass,2,1),color:'#5f6a42',roughness:.95});kos.add(mesh(new THREE.BoxGeometry(1.0,.02,.6).translate(0,.01,0),gm));
 const hs=PK.suburbHouse({color:'#e3bf55'});{const b=new THREE.Box3().setFromObject(hs);hs.scale.setScalar(.24/Math.max(.01,b.max.x-b.min.x))}hs.position.set(.16,.02,-.16);kos.add(hs);
 const fm=new THREE.MeshStandardMaterial({color:'#2a2522',roughness:.5});for(let i=0;i<16;i++){const x=-.45+i*.06;if(Math.abs(x+.07)<.06)continue;kos.add(mesh(new THREE.BoxGeometry(.008,.11,.008).translate(x,.075,.12),fm))}kos.add(mesh(new THREE.BoxGeometry(.9,.008,.008).translate(0,.12,.12),fm));
 const gate=new THREE.Group();for(let i=0;i<4;i++)gate.add(mesh(new THREE.BoxGeometry(.006,.1,.006).translate(-.1+i*.022,.07,.12),new THREE.MeshStandardMaterial({color:'#3a3a3a'})));kos.add(gate)}
const kKid=char3D('tourist',1.8),kOwn=char3D('suit',1.85);[kKid,kOwn].forEach(c=>{c.scale.setScalar(.1);scene.add(c);c.visible=false});
const bigKey=new THREE.Group();{const gm=new THREE.MeshStandardMaterial({color:'#e3bf55',roughness:.3,metalness:.6,emissive:'#4a3505'});bigKey.add(mesh(new THREE.TorusGeometry(.012,.004,8,16),gm));bigKey.add(mesh(new THREE.BoxGeometry(.004,.045,.004).translate(0,-.035,0),gm));bigKey.add(mesh(new THREE.BoxGeometry(.012,.004,.004).translate(.006,-.05,0),gm))}scene.add(bigKey);bigKey.visible=false;
//@@STORY
MUSIC_MODE='comic';PRESET_B='sea';
const PROPER=new Set(['angkatan','laut','inggris','islandia','atlantik','utara','nato','keflavik','soviet']);
const FIX={'nato':'NATO','nato.':'NATO.','nato,':'NATO,'};
const t_hookEnd=A('islandia',1);
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "Negara tanpa tentara pernah mengalahkan" → 'negara' = cut | flash-forward | horn,waves,screech,clang,whoo… |  | cut | 0.00s
// h2 | "Angkatan Laut Inggris..." → 'angkatan' = cg | cerita | horn,crash |  | cg | 2.23s
// h3 | "pakai pemotong jaring." → Opa | opa | pop |  | Opa | -
// isl | "Islandia, pulau kecil di Atlantik Utara." → 'islandia' = Y.isl | cerita | timpani,gull | O(V(SE.x,SE.y,SE.z-64),[-30,24,70],[-24,20,60],[ fov48 | Y.isl | 5.67s
// cod | "Tidak punya angkatan bersenjata," → 'tidak' = fish | cerita | - |  | fish | 8.43s
// cod2 | "tapi hidupnya bergantung pada ikan kod." → 'kod' = fish | glide | splash,thud | O(Q,[-4.4,3.6,6.4],[-4,3.4,5.8],[-1.6,1.2,0]) fov44 | fish | 12.36s
// trawl | "Masalahnya, kapal pukat Inggris ikut" → 'pukat' = trw[0] | cerita | engineProp,creak | O(T,[-16,6,26],[-12,5,22],[0,1,0]) fov46 | trw[0] | 14.06s
// trawl2 | "menguras lautnya." → 'menguras' = trw[0] | glide | - | O(T,[8,4,12],[7,3.6,10.5],[0,1,0]) fov44 | trw[0] | 15.17s
// map | "Maka Islandia memperluas batas wilayah tangka…" → Opa | opa | pop |  | Opa | -
// map2 | "berkali-kali." → Opa | opa · glide | - |  fov9 | Opa | -
// navy | "Inggris menolak, lalu" → 'menolak' = frig | cerita | horn,boom | O(F,[-26,7,30],[-20,6,26],[4,2,6]) fov48 | frig | 20.79s
// navy2 | "mengirim kapal perang untuk" → 'perang' = frig | glide | - | O(F,[12,4,14],[10,3.8,12],[2,2,0]) fov44 | frig | 22.54s
// navy3 | "mengawal nelayannya. Islandia" → 'nelayannya' = frig | glide | - | O(F,[-6,3,22],[-5,3,19],[-4,1,-10]) fov48 | frig | 23.78s
// cg | "cuma punya segelintir kapal penjaga pantai." → 'segelintir' = cg | cerita | squawk | O(C,[14,5,26],[10,4.6,22],[0,2,0]) fov46 | cg | 25.86s
// cutter | "Senjatanya? Alat pemotong jaring," → 'alat' = cut | cerita | crank,screech | O(C,[-8,4,13],[-10,3.6,11],[-17,.4,0]) fov40 | cut | 28.93s
// cutter2 | "kait besar yang diseret di" → 'kait' = cut | glide | - | O(C,[-15,2,5],[-15.5,1.8,4.2],[-18,.3,0]) fov42 | cut | 30.27s
// cutter3 | "belakang kapal untuk" → 'kapal' = cut | glide | - | O(C,[-22,4,8],[-21,3.6,7],[-12,1,0]) fov46 | cut | 32.41s
// snap | "memutus tali pukat Inggris. Kapal" → 'tali' = cut | cerita | clang,screech,splash | O(C,[-10,3.2,12],[-12,2.8,10],[-19,.4,0]) fov40 | cut | 33.56s
// ram | "saling serempet, saling tabrak." → 'serempet' = cg | cerita | horn,crash,splashBig | O(C,[16,6,30],[12,5,26],[8,2,-8]) fov46 | cg | 35.77s
// ace | "Tapi kartu as Islandia bukan di laut. Islandia" → Opa | opa | pop |  | Opa | -
// base | "mengancam menutup pangkalan NATO di Keflavik," → 'pangkalan' = kh | cerita | timpani,jet | O(KB,[-24,5,40],[-18,4.4,34],[2,4,-6]) fov48 | kh | 41.65s
// base2 | "bahkan keluar dari NATO." → 'keluar' = rd | glide | - | O(KB,[24,3,18],[22,3,16],[18,4,-6]) fov46 | rd | 43.75s
// soviet | "Padahal pangkalan itu kunci untuk" → 'kunci' = usub | cerita | ping,underwater,clang,click | O(usub.position,[-16,3,16],[-12,2.6,13],[0,0,0]) fov44 | usub | 46.37s
// soviet2 | "mengawasi kapal selam Soviet." → 'selam' = usub | glide | - | O(usub.position,[8,2,10],[6.5,1.8,8.5],[0,0,0]) fov44 | usub | 47.97s
// luck | "Untungnya buat Islandia, ancamannya mempan." → 'mempan' = diplo | cerita | paper,stamp | O(RM,[1.4,1.8,5],[1,1.8,4.4],[0,1.3,-1.6]) fov44 | diplo | 51.13s
// y76 | "Tahun 1976, Inggris" → Opa | opa | timpani | V(.05,.55,-.6)) fov9 | Opa | -
// y76b | "menerima batas dua ratus mil laut." → Opa | opa · glide | - |  fov9 | Opa | -
// sial | "Sialnya buat nelayan Inggris..." → 'nelayan' = fish | cerita | wind,gull | O(V(SE.x,SE.y+1.6,SE.z-51),[1.4,.9,11],[1.1,.95, fov48 | fish | 57.25s
// sial2 | "kota-kota pelabuhan ikannya" → 'pelabuhan' = vill | cerita | - | O(Q,[-9,6,9],[-8,5.6,8],[2,2,-8]) fov50 | vill | 59.23s
// sial3 | "kehilangan banyak pekerjaan." → 'pekerjaan' = fish | cerita | - | O(Q,[2.4,1.9,3.6],[2.1,1.9,3.2],[0,1.4,0]) fov42 | fish | 61.19s
// game1 | "Bayangkan anak kos menang debat" → Opa | opa | pop | V(0,.06,0)) fov9 | Opa | -
// game1b | "lawan pemilik kos..." → Opa | opa · glide | - |  fov9 | Opa | -
// game2 | "karena dia yang pegang kunci gerbang." → Opa | opa | whoosh | A('gerbang')-.3,s.t1+.1)),L=MT.clone().add(V(-.0 fov9 | Opa | -
// final1 | "Karena kadang, senjata paling kuat..." → Opa | opa | - |  | Opa | -
// final1b | "bukan meriam, tapi" → Opa | opa | - | P3([OP.x-1.9,OP.y+1.75,OP.z+5],[OP.x-1.7,OP.y+1… fov40 | Opa | -
// final2 | "posisi tawar." → Opa | opa | pop | B(s.id)] | Opa | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[[0,'h1'],[A('angkatan',1),'h2'],[A('pakai'),'h3'],
  [A('islandia',1),'isl'],[A('tidak',1),'cod'],[A('tapi',1),'cod2'],[A('masalahnya'),'trawl'],[A('menguras'),'trawl2'],[A('maka'),'map'],[A('berkali-kali'),'map2'],
  [A('inggris',3),'navy'],[A('mengirim'),'navy2'],[A('mengawal'),'navy3'],[A('cuma'),'cg'],
  [A('senjatanya'),'cutter'],[A('kait'),'cutter2'],[A('belakang'),'cutter3'],[A('memutus'),'snap'],[A('saling',1),'ram'],[A('tapi',2),'ace'],[A('mengancam'),'base'],[A('bahkan'),'base2'],[A('padahal'),'soviet'],[A('mengawasi'),'soviet2'],
  [A('untungnya'),'luck'],[A('tahun'),'y76'],[A('menerima'),'y76b'],[A('sialnya'),'sial'],[A('kota-kota'),'sial2'],[A('kehilangan'),'sial3'],[A('bayangkan'),'game1'],[A('lawan'),'game1b'],[A('karena',1),'game2'],[A('karena',2),'final1'],[A('bukan',2),'final1b'],[A('posisi'),'final2'],[END+5,'end']];
// [925] sub-shot → set asal
const BASE={cod2:'cod',trawl2:'trawl',map2:'map',navy2:'navy',navy3:'navy',cutter2:'cutter',cutter3:'cutter',base2:'base',soviet2:'soviet',y76b:'y76',sial2:'sial',sial3:'sial',game1b:'game1',final1b:'final1'},B=id=>BASE[id]||id;
const HOST_SHOTS=['h3','map','map2','ace','y76','y76b','game1','game1b','game2','final1','final1b','final2'];
const FLASH_FWD=['h1']; // hook = klimaks: pemotong jaring memutus tali pukat Inggris
const GLIDE={cod2:.7,trawl2:.7,map2:.6,navy2:.7,navy3:.7,cutter2:.6,cutter3:.6,base2:.8,soviet2:.7,y76b:.6,game1b:.6};

const DIPS=[[A('islandia',1),'#0b0d14',.25]];
const IRIS=[[A('bayangkan'),.5],[A('karena',2),.5]];
const FLASHES=[[A('tabrak')+.1,.12,.25]];
const IMPACTS=[[.05,.05],[.9,.08],[A('jaring',1),.05],[A('menolak'),.04],[A('memutus'),.08],[A('tabrak'),.09],[A('nato',2),.05],[A('mempan'),.04]];
const shipP=(t,dx,dz,sp=.8)=>V(SE.x+dx+t*sp,SE.y+.3,SE.z+dz);
// Opa on the quay of the colourful fishing village (sea + ships on one side, houses on the other); at Keflavik for the 'ace'
const OP=V(SE.x+6,SE.y+1.4,SE.z-50.5),OK=V(KB.x+3,0,KB.z+9);
const HS={h3:{o:OP,c:[3.2,1.5,7],c1:[2.9,1.5,6.3],l:[-1.4,2.3,-6],fov:44,roll:3},ace:{o:OK,c:[-3.4,1.6,7.4],c1:[-3.0,1.6,6.8],l:[1.6,2.6,-6],fov:46,roll:-3},
  final1:{o:OP,c:[-3.0,1.65,7],c1:[-2.7,1.7,6.4],l:[1.3,2.3,-6],fov:42,roll:2},final2:{o:OP,c:[.9,1.85,3.2],c1:[.8,1.85,2.7],l:[-.1,1.95,0],fov:36,roll:0}};
const OL=(o,a)=>V(o.x+a[0],o.y+a[1],o.z+a[2]);
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'sea',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};
  const T=shipP(t,0,0),C=shipP(t,-30,6),F=shipP(t,10,-16);
  switch(B(s.id)){
    case 'h1': case 'snap': O(C,[-10,3.2,12],[-12,2.8,10],[-19,.4,0]);r.pb='sea';r.fov=40;r.creep=0;r.roll=Math.sin(t*2)*3;break;
    case 'h2': case 'ram': O(C,[16,6,30],[12,5,26],[8,2,-8]);r.pb='storm';r.fov=46;r.creep=0;r.roll=Math.sin(t*1.6)*4;break;
    case 'isl': O(V(SE.x,SE.y,SE.z-64),[-30,24,70],[-24,20,60],[0,2,0]);r.fov=48;r.creep=0;break;
    case 'cod': case 'sial': O(V(SE.x,SE.y+1.6,SE.z-51),[1.4,.9,11],[1.1,.95,9.6],[0,.9,0]);r.pos.add(CAM.shake(t,.03,.8,3));r.pb=B(s.id)==='sial'?'storm':'golden';r.fill=1.5;r.roll=B(s.id)==='sial'?-5:3;r.fov=48;break;
    case 'trawl': O(T,[-16,6,26],[-12,5,22],[0,1,0]);r.fov=46;r.creep=0;break;
    case 'navy': O(F,[-26,7,30],[-20,6,26],[4,2,6]);r.pb='sea';r.fov=48;r.creep=0;break;
    case 'cg': O(C,[14,5,26],[10,4.6,22],[0,2,0]);r.pb='sea';r.fov=46;r.creep=0;break;
    case 'cutter': O(C,[-8,4,13],[-10,3.6,11],[-17,.4,0]);r.pb='sea';r.fov=40;r.creep=0;break;
    case 'base': O(KB,[-24,5,40],[-18,4.4,34],[2,4,-6]);r.pb='day';r.fov=48;r.creep=0;break;
    case 'soviet': O(usub.position,[-16,3,16],[-12,2.6,13],[0,0,0]);r.pb='storm';r.fov=44;r.creep=0;break;
    case 'luck': O(RM,[1.4,1.8,5],[1,1.8,4.4],[0,1.3,-1.6]);r.preset=.5;r.pb='golden';r.fov=44;break;
    case 'h3': case 'ace': case 'final1': case 'final2': {const h=HS[B(s.id)];r.pos=P3(OL(h.o,h.c).toArray(),OL(h.o,h.c1).toArray(),sp);r.look=OL(h.o,h.l);r.fov=h.fov;r.roll=h.roll;r.pb=h.o===OK?'day':'sea';r.creep=.0012;r.focus=h.o.clone().add(V(0,1.6,0));r.fstop=2.2}break;
    case 'map': case 'y76': {const L=MT.clone().add(V(.05,.55,-.6));r.pos=CAM.iso(L,lerp(16,10,sp),B(s.id)==='map'?26:20,B(s.id)==='map'?lerp(3.2,2.95,sp):lerp(3.3,3.05,sp));r.look=L;r.fov=9;r.preset=.5;r.pb='golden';r.fill=1.4;r.focus=MT.clone();r.fstop=2.8}break;   /* map maquette on the negotiation table, Opa behind */
    case 'game1': {const L=MT.clone().add(V(0,.06,0));r.pos=CAM.iso(L,lerp(26,18,sp),30,lerp(1.05,.85,sp));r.look=L;r.fov=9;r.preset=.5;r.pb='golden';r.fill=1.4;r.focus=L;r.fstop=2.8}break;
    case 'game2': {const k=smoother(seg(t,A('gerbang')-.3,s.t1+.1)),L=MT.clone().add(V(-.05,.08,.05)).lerp(MT.clone().add(V(0,.6,-.9)),k);r.pos=CAM.iso(L,lerp(18,14,k),lerp(30,14,k),lerp(.7,3.0,k));r.look=L;r.fov=9;r.preset=.5;r.pb='golden';r.fill=1.4;r.focus=MT.clone();r.fstop=2.8}break;
    default: hostCam(r,O,['map','ace','y76','game1','game2'].includes(s.id));r.pb='day';
  }
  {const Q=V(SE.x,SE.y+1.6,SE.z-51),ML=MT.clone().add(V(.05,.55,-.6)),GL0=MT.clone().add(V(0,.06,0));
  switch(s.id){ // [925] sudut kamera sub-shot (+ cod/sial: kamera lama tertutup lambung kapal)
    case 'cod': O(Q,[-7,2.6,5.4],[-6.2,2.5,4.8],[0,1,0]);r.fov=46;break;
    case 'cod2': O(Q,[-4.4,3.6,6.4],[-4,3.4,5.8],[-1.6,1.2,0]);r.fov=44;break;
    case 'sial': O(Q,[-5,2,4.2],[-4.4,2,3.8],[.4,1.2,0]);r.fov=44;break;
    case 'sial2': O(Q,[-9,6,9],[-8,5.6,8],[2,2,-8]);r.fov=50;break;
    case 'sial3': O(Q,[2.4,1.9,3.6],[2.1,1.9,3.2],[0,1.4,0]);r.fov=42;break;
    case 'trawl2': O(T,[8,4,12],[7,3.6,10.5],[0,1,0]);r.fov=44;break;
    case 'map2': r.pos=CAM.iso(ML,lerp(32,26,sp),30,2.4);r.look=ML;r.fov=9;break;
    case 'navy2': O(F,[12,4,14],[10,3.8,12],[2,2,0]);r.fov=44;break;
    case 'navy3': O(F,[-6,3,22],[-5,3,19],[-4,1,-10]);r.fov=48;break;
    case 'cutter2': O(C,[-15,2,5],[-15.5,1.8,4.2],[-18,.3,0]);r.fov=42;break;
    case 'cutter3': O(C,[-22,4,8],[-21,3.6,7],[-12,1,0]);r.fov=46;break;
    case 'base2': O(KB,[24,3,18],[22,3,16],[18,4,-6]);r.fov=46;break;
    case 'soviet2': O(usub.position,[8,2,10],[6.5,1.8,8.5],[0,0,0]);r.fov=44;break;
    case 'y76b': r.pos=CAM.iso(ML,lerp(4,-2,sp),24,2.6);r.look=ML;r.fov=9;break;
    case 'game1b': r.pos=CAM.iso(GL0,lerp(0,-8,sp),26,.9);r.look=GL0;r.fov=9;break;
    case 'final1b': r.pos=P3([OP.x-1.9,OP.y+1.75,OP.z+5],[OP.x-1.7,OP.y+1.75,OP.z+4.5],sp);r.look=V(OP.x,OP.y+1.9,OP.z);r.fov=40;r.roll=-2;break;
  }}
  r.pos.add(CAM.hand(t,r.pos,r.look,.003,s.i));
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}

// Narasi → Layar (STANDAR 001)
const SUBJ={
  h1:{say:'negara',at:subjBox(cut)}, h2:{say:'angkatan',at:subjBox(cg)}, isl:{say:'islandia',at:subjBox(Y.isl)}, cod:{say:'tidak',at:subjBox(...fish)}, cod2:{say:'kod',at:subjBox(...fish)},
  trawl:{say:'pukat',at:subjBox(trw[0])}, trawl2:{say:'menguras',at:subjBox(trw[0])}, navy:{say:'menolak',at:subjBox(frig)}, navy2:{say:'perang',at:subjBox(frig)}, navy3:{say:'nelayannya',at:subjBox(frig)},
  cg:{say:'segelintir',at:subjBox(cg)}, cutter:{say:'alat',at:subjBox(cut)}, cutter2:{say:'kait',at:subjBox(cut)}, cutter3:{say:'kapal',n:4,at:subjBox(cut)}, snap:{say:'tali',at:subjBox(cut)}, ram:{say:'serempet',at:subjBox(cg)},
  base:{say:'pangkalan',at:subjBox(kh)}, base2:{say:'keluar',at:subjBox(rd)}, soviet:{say:'kunci',at:subjBox(usub)}, soviet2:{say:'selam',at:subjBox(usub)}, luck:{say:'mempan',at:subjBox(...diplo)},
  sial:{say:'nelayan',at:subjBox(...fish)}, sial2:{say:'pelabuhan',at:subjBox(...vill)}, sial3:{say:'pekerjaan',at:subjBox(...fish)},
};
// QA_OK — ditinjau 6 Des 2026 (contact sheet + frame CAM): temuan qa-clip ini sengaja/positif palsu.
//   PROP/CHAR = kotak-batas grup yang bertumpuk (deret kendaraan, bangunan latar, benda di dalam tenda/ruang, benda parkir di y −200)
//   CAM = kamera di dalam kotak-batas grup besar (interior sengaja: tenda, kabin, terowongan; atau grup latar), frame dicek bersih
//   EDGE = figuran di tepi frame pada shot rapat, bukan subjek
const QA_OK={'*':["PROP warship@-4,-200,6 × Mesh@-10,-201,2"],
  cod:["EDGE char:fisher"],
  sial3:["EDGE char:fisher"]};
// LIGHT_FIX — cahaya terbaca per shot (tools/qa-light.mjs --fix): key = lampu lembut dari kamera, exp = pengali eksposur
const LIGHT_FIX={soviet2:{key:2,exp:1},sial2:{key:1.4,exp:1},game1:{exp:0.75,key:0},game1b:{exp:0.75,key:0}};
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.horn(w,1.2,.8);S.waves(w,3,.8);S.screech(w+.5,.4,.7)}],[.9,(S,w)=>{S.clang(w,300,.7);S.whoosh(w+.05)}],[A('angkatan',1),(S,w)=>{S.horn(w,1.4,.9);S.crash(w+1.1,.4)}],[A('pakai'),(S,w)=>S.pop(w+.2)],
  [A('islandia',1),(S,w)=>{S.timpani(w);S.gull(w+.4)}],[A('kod'),(S,w)=>{S.splash(w,.4);S.thud(w+.3,.4)}],[A('masalahnya'),(S,w)=>{S.engineProp(w,2.4,1);S.creak(w+.8,.7)}],
  [A('maka'),(S,w)=>{S.pop(w+.4);S.pop(w+1.1);S.pop(w+1.8)}],[A('inggris',3),(S,w)=>{S.horn(w+.3,1.6,1);S.boom(w+1.8,.3,1)}],[A('cuma'),(S,w)=>S.squawk(w+.8,.5)],
  [A('senjatanya'),(S,w)=>{S.crank(w,8,.7);S.screech(w+1,.5,.5)}],[A('memutus'),(S,w)=>{S.clang(w,260,.9);S.screech(w+.05,.6,.8);S.splash(w+.3,.6)}],
  [A('saling',1),(S,w)=>{S.horn(w,.8,.8);S.crash(w+.9,1);S.splashBig(w+1,.6)}],[A('tapi',2),(S,w)=>S.pop(w+.3)],[A('mengancam'),(S,w)=>{S.timpani(w);S.jet(w+.3,1.4,.6)}],
  [A('padahal'),(S,w)=>{S.ping(w);S.underwater(w,2,.5)}],[A('untungnya'),(S,w)=>{S.paper(w,.4);S.stamp(w+.8)}],[A('tahun'),(S,w)=>S.timpani(w)],[A('sialnya'),(S,w)=>{S.wind(w,3,.7);S.gull(w+.6,.5)}],
  [A('bayangkan'),(S,w)=>S.pop(w)],[A('kunci'),(S,w)=>{S.clang(w,1400,.3);S.click(w+.2)}],[A('karena',2)-.15,(S,w)=>S.whoosh(w)],[A('posisi'),(S,w)=>S.pop(w+.3)],
];
function ambience(t){const s=shotAt(t).id;const atSea=['h1','h2','trawl','navy','cg','cutter','snap','ram','soviet','isl'].includes(s);const port=['cod','sial'].includes(s);
  return{engine:atSea?.18:0,strain:0,beds:{sea:atSea?.7:(port?.35:0),storm:['h1','h2','navy','cg','cutter','snap','ram'].includes(s)?.5:0,wind:atSea||port?.4:.2,gulls:port||s==='isl'||s==='trawl'?.8:0,harbor:port?.5:0,room:s==='luck'?.45:0,clock:s==='luck'?.3:0,birds:s==='base'?.4:0}}}
//@@UPDATE
  const bid=B(sid);
  const shS=shotAt(t),ltS=t-shS.t0;FX.reset();
  const atSea=['h1','h2','trawl','navy','cg','cutter','snap','ram','soviet','isl','cod','sial'].includes(bid);sea.visible=atSea;if(atSea)sea.userData.waves(t,['cod','sial','isl'].includes(bid)?.3:.5);
  const bob=(o,ph,a=1)=>{o.rotation.z=Math.sin(t*.9+ph)*.04*a;o.rotation.x=Math.sin(t*.7+ph)*.05*a};
  const T=shipP(t,0,0),C=shipP(t,-30,6),F=shipP(t,10,-16);
  const ships=['h1','h2','trawl','navy','cg','cutter','snap','ram'].includes(bid);
  trw[0].visible=ships;trw[0].position.copy(T);bob(trw[0],0);
  trw[1].visible=['trawl','navy'].includes(bid);trw[1].position.copy(shipP(t,-14,-22));bob(trw[1],1);
  trw[2].visible=['cod','sial'].includes(bid);trw[2].position.set(SE.x+4,SE.y+.3,SE.z-44);trw[2].rotation.y=0;bob(trw[2],2,.3);
  frig.visible=['h2','navy','ram','cg'].includes(bid);frig.position.copy(F);bob(frig,3,.6);
  cg.visible=['h1','h2','cg','cutter','snap','ram'].includes(bid);cg.position.copy(C);bob(cg,4);
  if(bid==='ram'||bid==='h2'){const k=clamp((t-(bid==='ram'?A('tabrak')-.6:.6))/1.2);cg.position.z=C.z-k*14;cg.rotation.y=-.35*k}
  // cutter towed behind the coast-guard ship, trawl wire to the trawler, net
  const cutOn=['h1','cutter','snap'].includes(bid);cut.visible=cutOn;wire.visible=cutOn;trwl.visible=['h1','cutter','snap','trawl'].includes(bid);net.visible=trwl.visible;
  const stern=C.clone().add(V(-11,0,0)),cp=stern.clone().add(V(-7,.3,0));cut.position.copy(cp);cut.rotation.set(0,Math.PI,Math.sin(t*3)*.2);
  if(cutOn){const d=cp.clone().sub(stern.clone().add(V(0,1.2,0)));wire.position.copy(stern).add(V(0,1.2,0));wire.scale.set(1,d.length(),1);wire.quaternion.setFromUnitVectors(V(0,1,0),d.normalize())}
  const tst=T.clone().add(V(-7,1.4,0));const snapK=bid==='snap'?clamp((t-A('memutus'))/.4):(bid==='h1'?clamp((t-.9)/.4):0);
  const nEnd=tst.clone().add(V(-26,-2.6-snapK*3,2));if(trwl.visible){const d=nEnd.clone().sub(tst);trwl.position.copy(tst);trwl.scale.set(1,d.length()*(1-snapK*.6),1);trwl.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());net.position.copy(nEnd).add(V(-3,0,0))}
  if(snapK>0&&snapK<1)for(let j=0;j<10;j++){const q=(j/10+snapK)%1;FX.puff(cp.clone().add(V(Math.sin(j)*1.5,q*2,Math.cos(j)*1.5)),.4+q,.8*(1-q),'#ffffff')}
  if(['ram','h2'].includes(bid)){const T0=bid==='ram'?A('tabrak'):1.6;if(t>T0)for(let j=0;j<14;j++){const q=((t-T0)*.8+j/14)%1;FX.puff(F.clone().add(V(-4+Math.sin(j)*3,1+q*5,4+Math.cos(j)*2)),1+q*2.4,.7*(1-q),'#ffffff')}}
  // bow spray for ships at sea
  if(ships)[[T,6],[C,12],[F,18]].forEach(([P,L],i)=>{for(let j=0;j<5;j++){const q=(t*1.3+j/5+i*.3)%1;FX.puff(P.clone().add(V(L-q*2,.4+q*1.6,(j%2?1:-1)*(.8+q*2))),.4+q*.8,.5*(1-q),'#f4fbff')}});
  usub.visible=bid==='soviet';usub.position.set(SE.x+t*.5,SE.y-.4,SE.z+8);
  // harbour crates (cod) / idle in 'sial'
  crateM.visible=bid==='cod';
  // people
  [...fish,cgo,adm,...diplo].forEach(c=>c.visible=false);
  if(bid==='cod'){fish.forEach((c,i)=>putC(c,SE.x-3+i*2.4,SE.z-50.4,{expr:'grin',armR:[2.6,1.4],handR:'fist',look:i?-1:1},t,SE.y+1.4))}
  if(bid==='sial'){fish.forEach((c,i)=>putC(c,SE.x-1.4+i*2.2,SE.z-50.4,{expr:'sad',look:i?-1:1},t,SE.y+1.4))}
  if(bid==='cutter'){putC(cgo,C.x-10,C.z+1.6,{expr:'smirk',armR:[2.2,.6],handR:'point',look:-1},t,C.y+2.9)}
  if(bid==='navy'){putC(adm,F.x+2,F.z+2.6,{expr:'stern',armR:[1.6,.4],handR:'fist',look:-1},t,F.y+2.9)}
  if(bid==='luck'){putC(diplo[0],RM.x-1,RM.z-1,{expr:'proud',armR:[1.6,.4],handR:'open',look:1},t);putC(diplo[1],RM.x+1,RM.z-1,{expr:'deadpan',armL:[1.6,.4],handL:'open',look:-1},t)}
  // cards
  mapCard.visible=aceCard.visible=kosCard.visible=false;
  {const on=['map','y76'].includes(bid);mapG.visible=on;if(on){const k1=clamp((t-A('memperluas'))/.4),k2=clamp((t-A('berkali-kali'))/.4),y=bid==='y76';LIM[0].visible=!y;LIM[1].visible=!y&&k2>0;LIM[2].visible=y;LIM[0].scale.setScalar(y?1:Math.max(.01,backOut(k1)));LIM[1].scale.setScalar(Math.max(.01,backOut(k2)));LIM[2].scale.setScalar(Math.max(.01,backOut(clamp((t-A('batas',2))/.5))));
     mTrw.forEach((m,i)=>{const a=i*1.7+.4+t*.05,R=y?.5:.27+.02*Math.sin(t+i);m.position.set(Math.cos(a)*R,.014,Math.sin(a)*R*.68);m.rotation.y=-a})}}
  pop3D(Y.ace,t,A('kartu'),OK.clone().add(V(.4,3.2,.6)).toArray(),.6,0,bid==='ace');
  {const on=['game1','game2'].includes(bid),g2=bid==='game2';kos.visible=kKid.visible=kOwn.visible=bigKey.visible=on;if(on){mapG.visible=false;kKid.position.copy(MT).add(V(-.07,.02,.06));billboardY(kKid);redraw(kKid,{expr:g2?'smirk':'focus',armR:g2?[2.6,1.6]:[1.4,.5],handR:g2?'fist':'open',look:1,talk:speaking(t)?1:0,blink:blinkAt(t)});
     kOwn.position.copy(MT).add(V(-.05,.02,.24));billboardY(kOwn);redraw(kOwn,{expr:g2?'worried':'stern',armR:[1.4,.5],handR:'point',look:-1,blink:blinkAt(t+.6)});
     bigKey.position.copy(MT).add(V(-.06,.2+(g2?.02*Math.sin(t*4):0),.06));bigKey.rotation.set(0,0,Math.sin(t*2)*.3);bigKey.visible=g2&&t>A('pegang')-.1;pop3D(Y.gate,t,A('pegang'),MT.clone().add(V(.02,.46,.05)).toArray(),.07,0,g2)}else Y.gate.visible=false}
  const ST={h3:'hook',map:'point',ace:'proud',y76:'open',game1:'point',game2:'shock',final1:'open',final2:'wink'};
  {const h=HS[bid],atT=['map','y76'].includes(bid)||(bid==='game2'&&t>A('gerbang')-.3);const hp=h?[h.o.x,h.o.z,h.o.y]:(atT?[RM.x+.5,RM.z-3.0,0]:null);
   hostDo(t,(bid==='game2')?{t0:A('gerbang')-.3}:shS,!!hp,ST[bid]||'point',['final2','y76'].includes(bid),hp||undefined)}
  // 3D text
  pop3D(Y.isl,t,A('islandia',1),[SE.x,SE.y+14,SE.z-64],6,0,bid==='isl');
  pop3D(Y.kef,t,A('keflavik'),[KB.x-8,9,KB.z+14],3.2,-.4,bid==='base');
  pop3D(Y.y76,t,A('tahun'),[3.3,4.4,7],.9,0,bid==='y76');
