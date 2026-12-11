// 018 — Project Habakkuk: Britain's plan for an aircraft carrier made of ice (pykrete).
//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
window.OPA_KELUAR=true;   // penutup: setelah narasi selesai Opa berjalan keluar frame (bukan hilang)
window.GERAK_CC=true;   // gerak tokoh CozyClay (assets/gerak, tools/cozyclay): jalan, diam, transisi gestur, aksi — harus DI DALAM //@@SET
const NOTXT=()=>{const g=new THREE.Group();g.userData.noFit=1;return g}; /* [uji] teks dibuang demi layar bersih */
CINE={light:{sun:1.6,hemi:.5,fill:.85,el:[10,24],exp:1.1},bloom:{amt:.4,th:1},grade:{split:.5,warm:.5,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.4,cool:.3},flash:'#ffe2b0',noHookFlash:true};
ENVOPT={particles:'snow',birds:4,wind:1,indoor:[[-80,0,10],[80,42,10]],clouds:false,_cn:16};
TOWN.forEach(o=>o.visible=false);
// ---- terrain: Canadian countryside; lake basin north (z≈-90) with the prototype ----
const LK=V(0,0,-92);
makeGround({kind:'meadow',amp:1.4,hill:34,pads:[[0,0,24],[-80,0,14],[80,0,22],[80,42,12]],dips:[[LK.x,LK.z,42,4.5]],tufts:1200,rocks:120,seed:18});
const lake=mesh(new THREE.CircleGeometry(40,48).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#4a7a9a',roughness:.12,metalness:.08}),false,true);lake.position.set(LK.x,-1.4,LK.z);scene.add(lake);
const pine=(()=>{const g=new THREE.Group();const tr=mesh(new THREE.CylinderGeometry(.18,.26,2.2,6).translate(0,1.1,0),new THREE.MeshStandardMaterial({color:'#5a4232',roughness:.9}));g.add(tr);
  const lv=new THREE.MeshStandardMaterial({color:'#2f5a3e',roughness:.9,flatShading:true});[0,1,2,3].forEach(i=>g.add(mesh(new THREE.ConeGeometry(2.2-i*.45,2.4,8).translate(0,2.4+i*1.35,0),lv)));
  const sn=new THREE.MeshStandardMaterial({color:'#f4f8fa',roughness:.8,flatShading:true});[0,1,2].forEach(i=>g.add(mesh(new THREE.ConeGeometry(1.4-i*.4,.5,8).translate(0,3.3+i*1.35,0),sn)));g.userData.wind=1;return g})();
{const L=[];const r=rng(18);for(let i=0;i<70;i++){const a=r()*6.28,d=46+r()*40;L.push([LK.x+Math.cos(a)*d,0,LK.z+Math.sin(a)*d*.8,r()*6,.8+r()*.7])}for(let i=0;i<24;i++)L.push([-50+r()*100,0,-30-r()*20,r()*6,.7+r()*.6]);scatter(pine,L)}
const hut=PK.protoHut();hut.position.set(LK.x+4,-1.5,LK.z+6);hut.rotation.y=.2;scene.add(hut);
const dock=mesh(new THREE.BoxGeometry(2,.2,16),M(rep(TX.wood,1,6),'#7a5a3e'));dock.position.set(LK.x-6,-1.1,LK.z+22);scene.add(dock);
// ---- Pyke's cold lab (x=-80) ----
const LB=V(-80,0,0);{const fl=mesh(new THREE.PlaneGeometry(14,14).rotateX(-Math.PI/2),M(rep(TX.concrete,6,6),'#a8b0b4'),false,true);fl.position.copy(LB).setY(.03);scene.add(fl);
  const wm=new THREE.MeshStandardMaterial({map:rep(TX.plaster,4,2),color:'#c8d4d8',roughness:.9});const w1=mesh(new THREE.BoxGeometry(14,5,.3),wm);w1.position.set(LB.x,2.5,LB.z-3.2);scene.add(w1);const w2=mesh(new THREE.BoxGeometry(.3,5,14),wm);w2.position.set(LB.x-5.5,2.5,LB.z+3);scene.add(w2);
  const tb=new THREE.Group();const tw=new THREE.MeshStandardMaterial({map:rep(TX.wood,2,1),color:'#6b4a30',roughness:.7});tb.add(mesh(new THREE.BoxGeometry(3.2,.1,1.4).translate(0,.92,0),tw));[[-1.5,-.6],[1.5,-.6],[-1.5,.6],[1.5,.6]].forEach(([x,z])=>tb.add(mesh(new THREE.BoxGeometry(.1,.9,.1).translate(x,.45,z),tw)));tb.position.set(LB.x,0,LB.z-1.2);scene.add(tb);
  const saw=mesh(new THREE.SphereGeometry(.7,12,6,0,6.3,0,1.3).scale(1,.5,1),new THREE.MeshStandardMaterial({color:'#d8b878',roughness:1,flatShading:true}));saw.position.set(LB.x-2.4,0,LB.z-1.8);scene.add(saw);
  const tubs=[0,1].map(i=>{const tbm=mesh(new THREE.CylinderGeometry(.5,.42,.6,16,1,true),new THREE.MeshStandardMaterial({color:'#7a8288',roughness:.5,metalness:.3,side:THREE.DoubleSide}));tbm.position.set(LB.x+2.6+i*1.2,.3,LB.z-2);scene.add(tbm);return tbm})}
const labL=new THREE.PointLight('#e8f4ff',50,14,1.3);labL.position.set(LB.x,3.6,LB.z+2.4);scene.add(labL);
const blkI=PK.iceBlock('ice'),blkP=PK.iceBlock('pykrete');blkI.position.set(LB.x-.6,.97,LB.z-1.2);blkP.position.set(LB.x+.6,.97,LB.z-1.2);scene.add(blkI,blkP);
// ---- Quebec: château exterior + conference room (x=80) ----
const QB=V(80,0,0);const chat=PK.classicBuilding({w:26});chat.position.set(QB.x,0,QB.z-30);scene.add(chat);
{const tw=[];[-11,11].forEach(x=>{const c=new THREE.CylinderGeometry(2.2,2.2,12,12);c.translate(QB.x+x,6,QB.z-26);tw.push(c)});scene.add(mesh(mergeGeos(tw),new THREE.MeshStandardMaterial({map:rep(TX.brick,4,4),color:'#b8846a',roughness:.85})));
  const rf=[];[-11,11].forEach(x=>{const c=new THREE.ConeGeometry(2.6,5,12);c.translate(QB.x+x,14.5,QB.z-26);rf.push(c)});scene.add(mesh(mergeGeos(rf),new THREE.MeshStandardMaterial({color:'#4a7a6a',roughness:.6,metalness:.2})))}
const flagUK=PK.flag('uk',1.8,1.1),flagCA=PK.flag('ca',1.8,1.1),flagUS=PK.flag('us',1.8,1.1);[[flagUK,-4],[flagCA,0],[flagUS,4]].forEach(([f,x])=>{f.position.set(QB.x+x,6,QB.z-18);scene.add(f);const p=mesh(new THREE.CylinderGeometry(.05,.06,6.4,8),M(null,'#d8d8d8'));p.position.set(QB.x+x-.05,3.2,QB.z-18);scene.add(p)});
const CR=V(80,0,42);{const fl=mesh(new THREE.PlaneGeometry(14,12).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:rep(TX.wood,8,6),color:'#7a4a30',roughness:.6}),false,true);fl.position.set(CR.x,.04,CR.z);scene.add(fl);
  const wm=new THREE.MeshStandardMaterial({color:'#6a3a2e',roughness:.9});const w1=mesh(new THREE.BoxGeometry(14,5,.3),wm);w1.position.set(CR.x,2.5,CR.z-3.4);scene.add(w1);dressWall(w1,{wain:'#4a2a20',win:2,frames:2});
  const tb=mesh(new THREE.BoxGeometry(4.6,.12,1.8),new THREE.MeshStandardMaterial({map:rep(TX.wood,2,1),color:'#4a2a1a',roughness:.4}));tb.position.set(CR.x,.92,CR.z-.6);scene.add(tb);const cl=mesh(new THREE.BoxGeometry(4.4,.86,1.6),new THREE.MeshStandardMaterial({color:'#2e4a2e',roughness:.9}));cl.position.set(CR.x,.45,CR.z-.6);scene.add(cl);
  const map=cardMesh(900,600,2,(g)=>{g.fillStyle='#d8ccaa';g.fillRect(0,0,900,600);g.fillStyle='#8aa8b8';g.fillRect(40,40,820,520);g.fillStyle='#a8b878';g.beginPath();g.moveTo(40,40);g.lineTo(260,40);g.lineTo(300,300);g.lineTo(220,560);g.lineTo(40,560);g.fill();g.beginPath();g.moveTo(860,40);g.lineTo(680,60);g.lineTo(640,260);g.lineTo(720,560);g.lineTo(860,560);g.fill();g.lineWidth=8;g.strokeStyle='#1b1519';g.strokeRect(40,40,820,520)});redraw(map,{});map.position.set(CR.x,1.6,CR.z-3.2);scene.add(map)}
const crL=new THREE.PointLight('#ffe6c0',60,14,1.2);crL.position.set(CR.x,3.4,CR.z+1.6);scene.add(crL);
const cbI=PK.iceBlock('ice'),cbP=PK.iceBlock('pykrete');cbI.position.set(CR.x-.8,.98,CR.z-.5);cbP.position.set(CR.x+.8,.98,CR.z-.5);scene.add(cbI,cbP);
const muzzle=new THREE.Mesh(new THREE.SphereGeometry(1,10,6),new THREE.MeshBasicMaterial({color:'#ffd27a',transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));muzzle.layers.set(L_FX);scene.add(muzzle);
const bullet=mesh(new THREE.SphereGeometry(.03,6,4).scale(2,1,1),new THREE.MeshBasicMaterial({color:'#fff2b0'}),false,false);bullet.layers.set(L_FX);scene.add(bullet);
const trail=mesh(new THREE.CylinderGeometry(.008,.008,1,4),new THREE.MeshBasicMaterial({color:'#fff2b0',transparent:true,opacity:.7}),false,false);trail.layers.set(L_FX);scene.add(trail);
// ---- Atlantic (separate level y=-200) ----
const SY=-200,SE=V(0,SY,0);
const oceanG=new THREE.PlaneGeometry(600,600,80,80).rotateX(-Math.PI/2);const oB=oceanG.attributes.position.array.slice();
const ocean=mesh(oceanG,new THREE.MeshStandardMaterial({color:'#2a5a7a',roughness:.62,metalness:.06}),false,true);ocean.position.y=SY;scene.add(ocean);
function waves(t,a=1){const p=oceanG.attributes.position;for(let i=0;i<p.count;i++){const x=oB[i*3],z=oB[i*3+2];p.setY(i,(Math.sin(x*.06+t*1.1)*.6+Math.sin(z*.09+t*.8)*.5+Math.sin((x+z)*.18+t*1.7)*.18)*a)}p.needsUpdate=true;oceanG.computeVertexNormals()}
const carrier=PK.iceCarrier({l:200});carrier.position.set(SE.x,SY,SE.z);carrier.rotation.y=.15;scene.add(carrier);
const deckPlanes=[0,1,2].map(i=>{const p=PK.plane({body:'#5a6a7a'});p.scale.setScalar(1.6);p.position.set(SE.x-40+i*16,SY+4.5+1.1,SE.z-3+i*2);p.rotation.y=.15;scene.add(p);return p});
const flyer=PK.plane({body:'#5a6a7a'});flyer.scale.setScalar(1.6);scene.add(flyer);
const uboat=PK.submarine();uboat.position.set(SE.x+40,SY-.6,SE.z+260);scene.add(uboat);
const victim=PK.cargoShip({kind:'troop',hull:'#4a525c',l:40});victim.position.set(SE.x+70,SY,SE.z+200);scene.add(victim);
const convoy=[0,1].map(i=>{const s=PK.cargoShip({kind:'troop',hull:'#5a646e',l:36});s.position.set(SE.x+20-i*50,SY,SE.z+170-i*20);scene.add(s);return s});
const lrPlane=PK.plane({body:'#7a8270'});lrPlane.scale.setScalar(2.4);scene.add(lrPlane);
const PUFF=[...Array(60)].map(()=>{const m=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({color:'#e8eef0',transparent:true,opacity:.6,depthWrite:false,roughness:1}));m.layers.set(L_FX);m.visible=false;scene.add(m);return m});
let _pN=0;function puff(p,s,op,col){if(_pN>=PUFF.length)return;const m=PUFF[_pN++];m.visible=true;m.position.copy(p);m.scale.setScalar(s);m.material.opacity=op;m.material.color.set(col||'#e8eef0')}
const boomF=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),new THREE.MeshBasicMaterial({color:'#ffb050',transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));boomF.layers.set(L_FX);scene.add(boomF);
// ---- characters + cards ----
const pyke=char3D('scholar',1.85);const mb=char3D('admiral',1.95);const usAdm=char3D('admiral',1.9);const gen=[char3D('officer',1.9),char3D('officer',1.85)];const tech=char3D('engineer',1.8);
[pyke,mb,usAdm,...gen,tech].forEach(c=>scene.add(c));
const gapCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const recipeCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const iceHouseCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const stamp=cardMesh(560,240,1.1,(g)=>{g.clearRect(0,0,560,240);g.save();g.translate(280,120);g.rotate(-.15);g.strokeStyle='#c8102e';g.lineWidth=12;g.strokeRect(-250,-80,500,160);g.fillStyle='#c8102e';g.font='900 74px Poppins, Arial';g.textAlign='center';g.fillText('DIBEKUKAN',0,26);g.restore()});redraw(stamp,{});stamp.visible=false;scene.add(stamp);
Object.assign(Y,{bj:NOTXT(),tp:NOTXT(),y42:NOTXT(),m600:makeYear('± 600 M'),pyk:makeYear('PYKRETE'),y43:NOTXT(),y43b:NOTXT(),three:NOTXT()});
makeMist([{c:V(0,0,-140),r:[260,50],n:22,s:[40,80],y:[1,8],op:.26},{c:V(0,0,-60),r:[380,300],n:20,s:[60,120],y:[70,110],op:.36,drift:3}],{seed:18});
const mS=c=>new THREE.MeshStandardMaterial({color:c,roughness:.55});
const XST=new THREE.Group();XST.position.set(3.5,0,8.0);XST.rotation.y=-.3;scene.add(XST);XST.visible=false;
{const w=new THREE.MeshStandardMaterial({map:rep(TX.wood,1,1),color:'#7a5a3a',roughness:.8});XST.add(mesh(new THREE.BoxGeometry(.9,1.2,.6).translate(0,.6,0),w));XST.add(mesh(new THREE.BoxGeometry(.95,.04,.65).translate(0,1.22,0),mS('#e8e2d0')))}
const XY=1.24;const XP=a=>XST.localToWorld(V(...a)).toArray();
const XSEA=new THREE.Group();{XSEA.add(mesh(new THREE.BoxGeometry(.8,.03,.5).translate(0,.015,0),new THREE.MeshStandardMaterial({color:'#3a7aa8',roughness:.2})));[-1,1].forEach(k=>XSEA.add(mesh(new THREE.BoxGeometry(.14,.05,.5).translate(k*.36,.03,0),mS('#7a9a5a'))));
 const gz=mesh(new THREE.RingGeometry(.09,.12,32).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#d23a2a',toneMapped:false}));gz.position.y=.035;gz.name='gz';XSEA.add(gz);
 [-.28,.28].forEach(x=>{const r=mesh(new THREE.CircleGeometry(.16,32,x<0?-Math.PI/2:Math.PI/2,Math.PI).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#9fe8ff',transparent:true,opacity:.25,toneMapped:false,depthWrite:false}));r.position.set(x,.033,0);XSEA.add(r)})}XSEA.position.set(0,XY,0);XST.add(XSEA);
const XBEAM=new THREE.Group();{const st=new THREE.MeshStandardMaterial({color:'#7a7f86',metalness:.6,roughness:.4});XBEAM.add(mesh(new THREE.BoxGeometry(.5,.012,.08),st));XBEAM.add(mesh(new THREE.BoxGeometry(.5,.012,.08).translate(0,.09,0),st));XBEAM.add(mesh(new THREE.BoxGeometry(.5,.09,.012).translate(0,.045,0),st))}XST.add(XBEAM);
const XICE=[...Array(5)].map((_,i)=>{const m=mesh(new THREE.BoxGeometry(.07,.07,.07),new THREE.MeshStandardMaterial({color:'#dff2fb',roughness:.08,transparent:true,opacity:.85}));XST.add(m);return m});
const XSAW=mesh(new THREE.ConeGeometry(.11,.08,16).translate(0,.04,0),mS('#c8a46a'));XST.add(XSAW);
const XPYK=mesh(new THREE.BoxGeometry(.22,.16,.16).translate(0,.08,0),new THREE.MeshStandardMaterial({color:'#d8ccb0',roughness:.6}));XST.add(XPYK);
const XIGL=new THREE.Group();{const m=new THREE.MeshStandardMaterial({color:'#eef6fb',roughness:.35});XIGL.add(mesh(new THREE.SphereGeometry(.2,24,14,0,Math.PI*2,0,Math.PI/2),m));const d=mesh(new THREE.CylinderGeometry(.07,.07,.12,16,1,false,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2),m);d.position.set(0,.0,.18);XIGL.add(d);
 for(let i=1;i<4;i++)XIGL.add(mesh(new THREE.TorusGeometry(.2*Math.cos(i*.38),.003,4,40).rotateX(Math.PI/2).translate(0,.2*Math.sin(i*.38),0),mS('#b8cfe0')))}XIGL.position.set(0,XY,0);XST.add(XIGL);
const XBUL=mesh(new THREE.CylinderGeometry(.008,.008,.035,8).rotateZ(Math.PI/2),new THREE.MeshStandardMaterial({color:'#c9a03a',metalness:.7,roughness:.3}));XST.add(XBUL);
//@@STORY
MUSIC_MODE='march';PRESET_B='storm';
const PROPER=new Set(['inggris','jerman','sekutu','samudra','atlantik','geoffrey','pyke','pykrete','agustus','quebec','lord','mountbatten','amerika','kanada']);
const FIX={'jefri':'Geoffrey','mauntbeten':'Mountbatten','kebek':'Quebec','paik':'Pyke','paikrit':'pykrete','pykrit':'pykrete','mountbaten':'Mountbatten','kuebek':'Quebec'};
const t_hookEnd=A('tahun');
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "Inggris pernah mau bikin kapal induk..." → 'kapal' = carrier | flash-forward | whoosh,splash | V(SE.x+78-lt*7,SY+14+lt*4,SE.z+62-lt*5) fov50 | carrier | 1.19s
// h1b | "dari es." → Opa | opa | timpani,creak | HOSTCAM (Opa) | Opa | -
// y42 | "Tahun 1942, kapal selam Jerman" → 'selam' = uboat | cerita | timpani | O(SE,[52,2.2,272],[50,2.6,268],[40,1.4,250]) fov44 | uboat | 5.59s
// sink | "menenggelamkan kapal-kapal Sekutu di tengah" → 'menenggelamkan' = victim | cerita | thud,splash | O(SE,[110,8,240],[104,7,236],[70,3,200]) fov44 | victim | 6.31s
// sink2 | "Samudra Atlantik," → 'atlantik' = convoy | glide | - | O(SE,[60,4,212],[56,4,208],[20,3,175]) fov46 | convoy | 9.03s
// gap | "jauh dari jangkauan pesawat. Baja sedang lang…" → Opa | opa | thud,clang | HOSTCAM (Opa) | Opa | -
// pyke | "Lalu ilmuwan nyentrik Jefri Paik punya ide:" → 'ilmuwan' = pyke | cerita | beep | O(LB,[1.4,1.7,5],[1.2,1.7,4.4],[.2,1.4,-.6]) fov42 | pyke | 13.11s
// idea | "pulau terapung raksasa dari es." → 'terapung' = carrier | cerita | timpani | O(SE,[-96,34,96],[-80,28,80],[0,2,0]) fov46 | carrier | 15.75s
// idea2 | "Panjangnya sekitar enam ratus meter." → 'meter' = Y.m600 | glide | - | O(SE,[60,8,40],[50,7,34],[0,4,0]) fov48 | Y.m600 | 19.11s
// crack | "Masalahnya, es biasa gampang retak." → 'retak' = blkI | cerita | creak | O(LB,[-.4,1.55,2.8],[-.45,1.5,2.4],[-.6,1.15,-1. fov38 | blkI | 21.51s
// recipe | "Maka diciptakan bahan baru: es campur" → 'bahan' = XST | cerita | - | O(Z,[3.75,1.85,10.6],[3.72,1.83,10.3],[3.5,1.45, fov40 | XST | 22.95s
// recipe2 | "serbuk kayu." → 'kayu' = XST | glide | pop,scrape | O(Z,[3.3,1.7,9.7],[3.32,1.68,9.5],[3.5,1.45,8.0] fov40 | XST | 24.83s
// name | "Namanya paikrit. Lebih kuat," → 'paikrit' = blkP | cerita | thud | O(LB,[.9,1.4,1.8],[.8,1.4,1.4],[.6,1.25,-1.2]) fov40 | blkP | 25.91s
// name2 | "dan jauh lebih lambat mencair." → 'lambat' = blkP | glide | - | O(LB,[-.6,1.5,2.2],[-.5,1.5,1.9],[.6,1.1,-1.2]) fov40 | blkP | 28.29s
// y43 | "Agustus 1943," → 'agustus' = chat | cerita | timpani | O(QB,[-6,2,22],[-4,3,18],[0,6,-26]) fov48 | chat | 29.35s
// quebec | "konferensi rahasia di Kebek." → 'kebek' = chat | glide | - | O(QB,[8,1.6,10],[6,1.8,8],[0,4,-26]) fov48 | chat | 32.85s
// mount | "Lord Mauntbeten menaruh dua" → 'mauntbeten' = mb | cerita | thud | O(CR,[.4,1.8,5.6],[.3,1.75,5],[0,1.3,-.6]) fov44 | mb | 33.67s
// mount2 | "balok di depan para petinggi militer," → 'depan' = cbI,cbP | glide | - | O(CR,[-.2,1.4,2.2],[-.2,1.35,1.9],[0,1.05,-.5]) fov40 | cbI,cbP | 35.43s
// shoot | "lalu menembaknya dengan pistol." → 'pistol' = mb | cerita | gun | O(CR,[2.6,1.5,3],[2.4,1.5,2.7],[-.4,1.1,-.5]) fov40 | mb | 38.11s
// shatter | "Balok es biasa pecah berkeping-keping." → 'pecah' = cbI | glide | static,clang | O(CR,[-.8,1.35,1.4],[-.8,1.3,1.2],[-.8,1.15,-.5] fov38 | cbI | 39.67s
// ricochet | "Balok paikrit... pelurunya memantul," → 'memantul' = cbP | cerita | gun,clang,whoosh | O(CR,[.8,1.35,1.4],[.6,1.4,1.6],[.6,1.15,-.3]) fov40 | cbP | 42.47s
// admiral | "nyaris mengenai kaki seorang laksamana Amerik…" → 'laksamana' = usAdm | cerita | squawk | O(CR,[2.6,1.5,4.8],[2.4,1.5,4.4],[1.6,1.2,.2]) fov42 | usAdm | 44.71s
// proven | "Untungnya, idenya terbukti." → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// proto | "Prototipe kecil dibangun di sebuah danau di K…" → 'danau' = hut | cerita | - | O(LK,[22,7,32],[18,6,28],[4,0,6]) fov46 | hut | 49.47s
// sial | "Sialnya... biaya kapal raksasanya melonjak," → Opa | opa | whoosh | HOSTCAM (Opa) | Opa | -
// range | "dan pesawat jarak jauh mulai bisa menjangkau …" → 'jarak' = lrPlane | cerita | jet | - | lrPlane | 53.91s
// freeze | "Akhir 1943," → 'akhir' = hut | cerita | - | O(LK,[20,6,32],[16,6,27],[4,2.6,6]) fov42 | hut | 56.31s
// freeze2 | "proyeknya dibekukan." → 'dibekukan' = stamp | glide | thud,clang | O(LK,[8,3,16],[7,3,14],[4,3.6,10]) fov44 | stamp | 58.85s
// game1 | "Bayangkan bikin rumah dari es batu..." → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// game2 | "dan ternyata tahan peluru." → Opa | opa · glide | clang | HOSTCAM (Opa) | Opa | -
// melt | "Prototipenya baru benar-benar" → 'benar-benar' = hut | cerita | - | O(LK,[12,9,34],[10,8,31],[4,.5,6]) fov42 | hut | 64.55s
// melt2 | "mencair setelah tiga musim panas." → 'panas' = hut | glide | splash,whoosh | O(LK,[-8,4,26],[-6,3.8,23],[4,-.5,6]) fov44 | hut | 66.79s
// final1 | "Karena kadang, ide paling dingin..." → Opa | opa | - | HOSTCAM (Opa) | Opa | -
// final2 | "nyaris jadi kenyataan." → Opa | opa | - | O(Z,[3.3,1.85,12.2],[3.25,1.85,12.0],[2.95,1.95, fov36 | Opa | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[[0,'h1'],[A('dari',1),'h1b'],
  [A('tahun'),'y42'],[A('menenggelamkan'),'sink'],[A('samudra'),'sink2'],[A('jauh',1),'gap'],[A('lalu',1),'pyke'],[A('pulau'),'idea'],[A('panjangnya'),'idea2'],[A('masalahnya'),'crack'],[A('maka'),'recipe'],[A('serbuk'),'recipe2'],[A('namanya'),'name'],[A('dan',1),'name2'],
  [A('agustus'),'y43'],[A('konferensi'),'quebec'],[A('lord'),'mount'],[A('balok',1),'mount2'],[A('lalu',2),'shoot'],[A('balok',2),'shatter'],[A('balok',3),'ricochet'],[A('mengenai')-.4,'admiral'],
  [A('untungnya'),'proven'],[A('prototipe'),'proto'],[A('sialnya'),'sial'],[A('dan',2),'range'],[A('akhir'),'freeze'],[A('proyeknya'),'freeze2'],
  [A('bayangkan'),'game1'],[A('dan',3),'game2'],[A('prototipenya'),'melt'],[A('mencair',2),'melt2'],[A('karena'),'final1'],[A('nyaris',2),'final2'],[END+5,'end']];
// [918] sub-shot → set asal
const BASE={sink2:'sink',idea2:'idea',recipe2:'recipe',name2:'name',quebec:'y43',mount2:'mount',freeze2:'freeze',melt2:'melt'},B=id=>BASE[id]||id;
const HOST_SHOTS=['h1b','gap','proven','sial','game1','game2','final1','final2'];
const FLASH_FWD=['h1']; // hook = klimaks: kapal induk es raksasa (yang nyaris jadi kenyataan)
const GLIDE={shatter:0.8,game2:0.8,sink2:.7,idea2:.8,recipe2:.6,name2:.6,quebec:.8,mount2:.6,freeze2:.6,melt2:.7};
CAP_HIDE.push([A('sekitar'),A('meter',1,true)]);
const DIPS=[[A('tahun'),'#0b0d14',.2],[A('agustus'),'#0b0d14',.2]];
const IRIS=[[A('bayangkan'),.5],[A('karena'),.5]];
const FLASHES=[[A('menembaknya')+.3,.12]];
const IMPACTS=[[.05,.06],[A('es',1),.07],[A('menenggelamkan')+.6,.08],[A('raksasa'),.05],[A('retak'),.06],[A('pistol'),.09],[A('berkeping-keping'),.07],[A('memantul'),.06],[A('laksamana'),.05],[A('dibekukan'),.07]];
const shotT=A('menembaknya')+.3,rico=A('memantul')-.2;
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'day',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};const Z=V(0,0,0);
  const XCAM=()=>{r.pos=P3([3.05,1.8,12.9],[3.03,1.8,12.4],sp);r.look=V(3.05,1.55,8.2);r.fov=44;r.dof=.3;r.focus=V(3.3,1.5,8.2)};
  const HOSTCAM=(card)=>{O(Z,[card?3.9:3.2,1.8,14.4],[card?3.8:3.15,1.8,14.0],[card?3.5:2.85,card?2.2:2.0,8.4]);r.dof=.35;r.focus=V(2.7,1.6,9)};
  switch(B(s.id)){
    case 'h1': r.pos=V(SE.x+78-lt*7,SY+14+lt*4,SE.z+62-lt*5);r.look=V(SE.x-8,SY+4,SE.z);r.pb='sea';r.fov=50;r.creep=0;r.roll=-5+lt*1.5;break;
    case 'y42': O(SE,[52,2.2,272],[50,2.6,268],[40,1.4,250]);r.pb='storm';r.fov=44;r.creep=0;break;
    case 'sink': O(SE,[110,8,240],[104,7,236],[70,3,200]);r.pb='storm';r.fov=44;r.creep=0;break;
    case 'pyke': O(LB,[1.4,1.7,5],[1.2,1.7,4.4],[.2,1.4,-.6]);r.preset=.3;r.pb='day';r.fov=42;break;
    case 'idea': O(SE,[-96,34,96],[-80,28,80],[0,2,0]);r.pb='sea';r.fov=46;r.creep=0;break;
    case 'crack': O(LB,[-.4,1.55,2.8],[-.45,1.5,2.4],[-.6,1.15,-1.2]);r.preset=.3;r.pb='day';r.fov=38;r.creep=0;break;
    case 'recipe': O(Z,[3.75,1.85,10.6],[3.72,1.83,10.3],[3.5,1.45,8.0]);r.creep=.0012;r.fov=40;break;
    case 'name': O(LB,[.9,1.4,1.8],[.8,1.4,1.4],[.6,1.25,-1.2]);r.preset=.3;r.pb='day';r.fov=40;r.creep=.003;break;
    case 'y43': O(QB,[-6,2,22],[-4,3,18],[0,6,-26]);r.pb='golden';r.fov=48;r.creep=0;break;
    case 'mount': O(CR,[.4,1.8,5.6],[.3,1.75,5],[0,1.3,-.6]);r.preset=.3;r.pb='golden';r.fov=44;break;
    case 'shoot': O(CR,[2.6,1.5,3],[2.4,1.5,2.7],[-.4,1.1,-.5]);r.preset=.3;r.pb='golden';r.fov=40;r.creep=0;break;
    case 'shatter': O(CR,[-.8,1.35,1.4],[-.8,1.3,1.2],[-.8,1.15,-.5]);r.preset=.3;r.pb='golden';r.fov=38;r.creep=0;break;
    case 'ricochet': O(CR,[.8,1.35,1.4],[.6,1.4,1.6],[.6,1.15,-.3]);r.preset=.3;r.pb='golden';r.fov=40;r.creep=0;if(t>rico&&t<rico+.4)r.roll=Math.sin(t*60)*3;break;
    case 'admiral': O(CR,[2.6,1.5,4.8],[2.4,1.5,4.4],[1.6,1.2,.2]);r.preset=.3;r.pb='golden';r.fov=42;break;
    case 'proto': O(LK,[22,7,32],[18,6,28],[4,0,6]);r.pb='day';r.fov=46;r.creep=0;break;
    case 'range': {const P=lrPos(t);r.pos=P3([P.x-30,P.y+6,P.z+22],[P.x-20,P.y+4,P.z+18],sp);r.look=P.clone();r.pb='storm';r.fov=46;r.creep=0;break}
    case 'freeze': O(LK,[20,6,32],[16,6,27],[4,2.6,6]);r.pb='day';r.fov=42;r.creep=0;break;
    case 'melt': O(LK,[12,9,34],[10,8,31],[4,.5,6]);r.pb='day';r.fov=42;break;
    case 'final2': O(Z,[3.3,1.85,12.2],[3.25,1.85,12.0],[2.95,1.95,9.0]);r.fov=36;r.creep=.004;break;
    default: if(['gap','game1','game2'].includes(B(s.id)))XCAM();else HOSTCAM(false);
  }
  switch(s.id){ // [918] sudut kamera sub-shot
    case 'sink2': O(SE,[60,4,212],[56,4,208],[20,3,175]);r.fov=46;break;
    case 'idea2': O(SE,[60,8,40],[50,7,34],[0,4,0]);r.fov=48;break;
    case 'recipe2': O(Z,[3.3,1.7,9.7],[3.32,1.68,9.5],[3.5,1.45,8.0]);r.fov=40;break;
    case 'name2': O(LB,[-.6,1.5,2.2],[-.5,1.5,1.9],[.6,1.1,-1.2]);r.fov=40;break;
    case 'quebec': O(QB,[8,1.6,10],[6,1.8,8],[0,4,-26]);r.fov=48;break;
    case 'mount2': O(CR,[-.2,1.4,2.2],[-.2,1.35,1.9],[0,1.05,-.5]);r.fov=40;break;
    case 'admiral': O(CR,[3.6,1.5,6.4],[3.4,1.5,6],[2.2,1.25,1]);r.fov=44;break;
    case 'freeze2': O(LK,[8,3,16],[7,3,14],[4,3.6,10]);r.fov=44;break;
    case 'melt2': O(LK,[-8,4,26],[-6,3.8,23],[4,-.5,6]);r.fov=44;break;
  }
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}
function lrPos(t){const a=A('dan',2);return V(SE.x-40+(t-a)*30,SY+60,SE.z+120)}

// Narasi → Layar (STANDAR 001)
const SUBJ={
  h1:{say:'kapal',at:subjBox(carrier)}, y42:{say:'selam',at:subjBox(uboat)}, sink:{say:'menenggelamkan',at:subjBox(victim)}, sink2:{say:'atlantik',at:subjBox(...convoy)},
  pyke:{say:'ilmuwan',at:subjBox(pyke)}, idea:{say:'terapung',at:subjBox(carrier)}, idea2:{say:'meter',at:subjBox(Y.m600)}, crack:{say:'retak',at:subjBox(blkI)},
  recipe:{say:'bahan',at:subjBox(XST)}, recipe2:{say:'kayu',at:subjBox(XST)}, name:{say:'paikrit',at:subjBox(blkP)}, name2:{say:'lambat',at:subjBox(blkP)},
  y43:{say:'agustus',at:subjBox(chat)}, quebec:{say:'kebek',at:subjBox(chat)}, mount:{say:'mauntbeten',at:subjBox(mb)}, mount2:{say:'depan',at:subjBox(cbI,cbP)},
  shoot:{say:'pistol',at:subjBox(mb)}, shatter:{say:'pecah',at:subjBox(cbI)}, ricochet:{say:'memantul',at:subjBox(cbP)}, admiral:{say:'laksamana',at:subjBox(usAdm)},
  proto:{say:'danau',at:subjBox(hut)}, range:{say:'jarak',at:subjBox(lrPlane)}, freeze:{say:'akhir',at:subjBox(hut)}, freeze2:{say:'dibekukan',at:subjBox(stamp)}, melt:{say:'benar-benar',at:subjBox(hut)}, melt2:{say:'panas',at:subjBox(hut)},
};
// QA_OK — ditinjau 6 Des 2026 (contact sheet + frame CAM): temuan qa-clip ini sengaja/positif palsu.
//   PROP/CHAR = kotak-batas grup yang bertumpuk (deret kendaraan, bangunan latar, benda di dalam tenda/ruang, benda parkir di y −200)
//   CAM = kamera di dalam kotak-batas grup besar (interior sengaja: tenda, kabin, terowongan; atau grup latar), frame dicek bersih
//   EDGE = figuran di tepi frame pada shot rapat, bukan subjek
const QA_OK={'*':["PROP classicBuilding@80,0,-30 × Mesh@0,0,0", "PROP plane@-8,-194,1 × plane@-1,-193,2"],
  name:["EDGE char:scholar"],
  name2:["EDGE char:scholar"],
  shatter:["EDGE char:admiral"]};
// LIGHT_FIX — cahaya terbaca per shot (tools/qa-light.mjs --fix): key = lampu lembut dari kamera, exp = pengali eksposur
const LIGHT_FIX={recipe:{key:0.8,exp:1},ricochet:{exp:0.8}};
// STUDIO OPA — latar di belakang Opa (titik host 2.7,0,9; kamera menghadap −z) diisi properti lokasi cerita (audit set 6 Des 2026, skill opa-explainer: explainer berdiri di lokasi cerita)
{const S=new THREE.Group();scene.add(S);const put=(o,x,z,ry=0,s=1)=>{o.position.set(x,0,z);o.rotation.y=ry;o.scale.setScalar(s);S.add(o);return o};
 put(PK.protoHut(),1.0,-8.5,.15,.9);for(let i=0;i<9;i++){const b=put(PK.iceBlock(i%3?'ice':'pykrete'),6.0+(i%3)*.62,3.0+Math.floor(i/3)*.62,0);b.position.y=.3}
 for(let i=0;i<4;i++){const b=put(PK.iceBlock('pykrete'),-1.6+(i%2)*.62,4.2,0);b.position.y=.3+Math.floor(i/2)*.62}
 const lake=new THREE.Mesh(new THREE.CircleGeometry(14,40).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#6f8fa0',roughness:.15,metalness:.3}));lake.position.set(0,.03,-16);S.add(lake)}
// STUDIO-END
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.whoosh(w);S.splash(w+.4)}],[A('es',1),(S,w)=>{S.timpani(w);S.creak(w+.2,.5)}],[A('1942'),(S,w)=>S.timpani(w)],[A('menenggelamkan')+.4,(S,w)=>{S.thud(w,1);S.splash(w+.3)}],
  [A('langka'),(S,w)=>S.thud(w,.6)],[A('pyke'),(S,w)=>S.pop(w)],[A('ide'),(S,w)=>S.beep(w,1400,.2)],[A('raksasa'),(S,w)=>S.timpani(w)],[A('retak'),(S,w)=>S.creak(w,.5)],[A('kayu'),(S,w)=>S.pop(w)],
  [A('pykrete',1),(S,w)=>S.clang(w,500,.3)],[A('1943',1),(S,w)=>S.timpani(w)],[A('menaruh'),(S,w)=>{S.thud(w,.5);S.thud(w+.4,.5)}],[A('menembaknya')+.3,(S,w)=>S.gun(w)],[A('berkeping-keping'),(S,w)=>{S.static(w,.5);S.clang(w,1800,.2)}],
  [A('memantul')-.2,(S,w)=>{S.gun(w);S.clang(w+.05,2400,.15);S.whoosh(w+.1)}],[A('kaki'),(S,w)=>S.squawk(w)],[A('terbukti'),(S,w)=>S.pop(w)],[A('sialnya'),(S,w)=>S.whoosh(w)],[A('atlantik',2),(S,w)=>S.jet(w,1.5)],
  [A('dibekukan'),(S,w)=>{S.thud(w,.9);S.clang(w+.1,300,.4)}],[A('bayangkan'),(S,w)=>S.pop(w)],[A('peluru'),(S,w)=>S.clang(w,2000,.15)],[A('panas'),(S,w)=>S.splash(w)],[A('karena')-.15,(S,w)=>S.whoosh(w)],
  /*explainer-sfx*/...[[A('baja'),(S,w)=>S.clang(w,320,.5)],[A('serbuk'),(S,w)=>S.scrape(w,.4)],[A('namanya'),(S,w)=>S.thud(w,.5)],[A('bayangkan')+.1,(S,w)=>S.pop(w,.6)],[A('peluru'),(S,w)=>{S.gun(w,1,.4);S.clang(w+.25,2200,.4)}]].filter(e=>e[0]>.3),
];
/* ambience beds per location (camera position → set) */
function ambBeds(t){let p;try{p=rig(t).pos}catch(e){return {wind:.5,sea:.3}}if(!p)return {wind:.5,sea:.3};if(p.y>60)return {wind:.6};const R=[[LB,10,{room:.35,hum:.25}],[QB,12,{room:.3,crowd:.25}],[CR,10,{room:.3,hum:.35}],[LK,60,{wind:.5}]];for(const [c,r,b] of R){const dx=p.x-c.x,dz=p.z-c.z;if(dx*dx+dz*dz<r*r)return b}return {wind:.5,sea:.3}}
function ambience(t){const a=ambience0(t)||{};return{...a,beds:{...ambBeds(t),...(a.beds||{})}}}
function ambience0(t){return{engine:0,strain:0}}
//@@UPDATE
  const bid=B(sid);
  const shS=shotAt(t),ltS=t-shS.t0;
  _pN=0;PUFF.forEach(m=>m.visible=false);boomF.visible=false;muzzle.visible=false;bullet.visible=false;trail.visible=false;
  [flagUK,flagCA,flagUS].forEach((f,i)=>f.userData.wave(t+i));
  const atSea=['h1','y42','sink','idea','range'].includes(bid);ocean.visible=atSea;if(atSea)waves(t,bid==='idea'?.7:1.2);
  carrier.visible=['h1','idea'].includes(bid);deckPlanes.forEach(p=>p.visible=carrier.visible);if(carrier.visible){carrier.position.y=SY+Math.sin(t*.5)*.3}
  flyer.visible=bid==='h1';if(flyer.visible){const k=t;flyer.position.set(SE.x+20-k*18,SY+5.6+Math.max(0,k-.8)*k*2.2,SE.z+2);flyer.rotation.set(0,Math.PI+.15,Math.min(.3,Math.max(0,k-.8)*.2))}
  uboat.visible=['y42','sink'].includes(bid);victim.visible=['y42','sink'].includes(bid);convoy.forEach(c=>c.visible=victim.visible);
  if(bid==='sink'){const k=Math.max(0,t-A('menenggelamkan')-.4);victim.position.y=SY-k*k*.18;victim.rotation.z=Math.min(.35,k*.08);victim.rotation.x=Math.min(.12,k*.03);
    if(k>0&&k<.4){boomF.visible=true;boomF.position.set(victim.position.x+4,SY+3,victim.position.z+4);boomF.scale.setScalar(5+k*30);boomF.material.opacity=1-k*2.5}
    for(let j=0;j<10;j++){const q=(t*.35+j/10)%1;puff(V(victim.position.x+4+Math.sin(j)*3,SY+4+q*16,victim.position.z+3+Math.cos(j)*2),2+q*5,.5*(1-q),j%2?'#3a3634':'#6a625a')}}
  else{victim.position.y=SY;victim.rotation.set(0,0,0)}
  if(bid==='y42'){uboat.position.y=SY-1.2+Math.sin(t*.8)*.2}
  lrPlane.visible=bid==='range';if(lrPlane.visible){lrPlane.position.copy(lrPos(t));lrPlane.rotation.set(0,Math.PI,Math.sin(t)*.05)}
  // ice blocks
  blkI.userData.shatter(bid==='crack'?clamp((t-A('retak')+.1)/1.4)*.55:0);if(bid==='crack')blkI.position.x=LB.x-.6+Math.sin(t*50)*.005*(t>A('gampang')?1:0);
  const shk=clamp((t-shotT)/1.2);cbI.userData.shatter(t>shotT&&['shoot','shatter','ricochet','admiral'].includes(bid)?shk:0);
  if(bid==='shoot'&&t>shotT&&t<shotT+.15){muzzle.visible=true;const mp=mb.position.clone().add(V(-.55,1.25,.1));muzzle.position.copy(mp);muzzle.scale.setScalar(.25);muzzle.material.opacity=1}
  if(bid==='ricochet'&&t>rico){const k=t-rico;if(k<.9){bullet.visible=true;const a=cbP.position.clone().add(V(0,.3,.3)),b=V(CR.x+2.6,.1,CR.z+1.6);bullet.position.copy(a.lerp(b,k/.9));trail.visible=true;trail.position.copy(bullet.position);}
    if(k<.12){muzzle.visible=true;muzzle.position.copy(cbP.position).add(V(0,.35,.3));muzzle.scale.setScalar(.15+k*2);muzzle.material.opacity=1-k*8}}
  // proto hut & stamp & melt
  hut.visible=true;if(bid==='melt'){const k=clamp((t-A('mencair'))/2.6);hut.position.y=-1.5-k*1.2;hut.rotation.z=k*.08}else{hut.position.y=-1.5;hut.rotation.z=0}
  stamp.visible=bid==='freeze'&&t>A('dibekukan');if(stamp.visible){stamp.position.set(LK.x+4,4.2,LK.z+10);billboardY(stamp);popCard(stamp,t,A('dibekukan'),1)}
  // people
  [pyke,mb,usAdm,...gen,tech].forEach(c=>c.visible=false);
  const put=(c,x,z,st,y)=>{c.visible=true;c.position.set(x,y??0,z);billboardY(c);shadowAt(x,z);if(st)redraw(c,{...st,blink:st.blink??blinkAt(t+x)})};
  if(bid==='pyke')put(pyke,LB.x+.4,LB.z-.2,{expr:t>A('ide')?'grin':'smirk',armR:[t>A('ide')?2.8:1.4,1.6],handR:t>A('ide')?'point':'open'});
  if(bid==='name')put(pyke,LB.x+1.6,LB.z-.6,{expr:'grin',armL:[1.5,.4],handL:'point',look:-1});
  if(bid==='mount'){put(mb,CR.x-.2,CR.z-2.05,{expr:'smirk',armL:[1.4,.6],handL:'open',armR:[1.4,.6],handR:'open'});put(gen[0],CR.x-1.9,CR.z+.4,{expr:'deadpan',look:1});put(usAdm,CR.x+1.9,CR.z+.5,{expr:'stern',look:-1})}
  if(['shoot','shatter','ricochet','admiral'].includes(bid)){put(mb,CR.x-1.6,CR.z-2.15,{expr:t>shotT?'grin':'stern',armR:[1.6,.1],handR:'point',look:1});put(gen[0],CR.x-2.4,CR.z+.6,{expr:t>A('balok',2)?'shock':'deadpan',look:1});
    if(bid==='admiral'&&t<A('kaki')+1.1)putKlip(usAdm,'loncat-kaget',A('kaki')-.15,CR.x+2.4,CR.z+1.4,{expr:t>rico?'shock':'stern',look:-1,blink:t>rico?false:undefined},t);   // terlonjak kaget sekali (klip CozyClay), bukan memantul terus
    else put(usAdm,CR.x+2.4,CR.z+1.4,{expr:t>rico?'shock':'stern',armL:[t>rico?2.6:.3,.6],armR:[t>rico?2.6:.3,.6],look:-1})}
  if(bid==='proto')put(tech,LK.x-6,LK.z+26,{expr:'grin',armR:[2.6,1.6],handR:'fist'},-1.0);
  // cards
  const show=(card,on,pos,t0,base=1,st)=>{card.visible=on;if(!on)return;card.position.copy(pos);billboardY(card);popCard(card,t,t0,base);if(st)redraw(card,st)};
  const HC=V(3.7,1.9,7.4),CPc=V(3.3,1.0,7.6);
  gapCard.visible=recipeCard.visible=iceHouseCard.visible=false;
  {const gp=bid==='gap',rc=bid==='recipe',gm=['game1','game2'].includes(bid);XST.visible=gp||rc||gm;if(XST.visible){XST.scale.setScalar(Math.max(.01,backOut(clamp((t-(gm?A('bayangkan'):(bid==='recipe'?A('maka'):shS.t0)+.1))/.3))));
     XSEA.visible=gp;if(gp)XSEA.getObjectByName('gz').scale.setScalar(1+.15*Math.sin(t*5));XBEAM.visible=gp&&t>A('baja')-.1;if(XBEAM.visible){const k=clamp((t-A('baja')+.1)/.4);XBEAM.position.set(0,XY+.25-k*.0+Math.sin(t*2)*.01,.0);XBEAM.rotation.y=t*.6;XBEAM.scale.setScalar(Math.max(.01,backOut(k)))}
     const mix=rc?smoother(seg(t,A('namanya')-.3,A('namanya')+.3)):0;XICE.forEach((m,i)=>{m.visible=rc&&mix<.98;m.position.set(-.22+(i%3)*.08*(1-mix)+mix*.22,XY+.035+Math.floor(i/3)*.07,(i%2)*.06-.03);m.scale.setScalar(1-mix*.8)});XSAW.visible=rc&&t>A('serbuk')-.1&&mix<.98;XSAW.position.set(.22-mix*.22,XY,0);XSAW.scale.setScalar(Math.max(.01,1-mix*.8));XPYK.visible=rc&&mix>.02;XPYK.position.set(0,XY,0);XPYK.scale.setScalar(Math.max(.01,mix));
     XIGL.visible=gm;XBUL.visible=bid==='game2';if(XBUL.visible){const k=clamp((t-A('peluru'))/.5);const hit=V(-.05,XY+.12,.17);XBUL.position.set(lerp(-.6,hit.x,Math.min(1,k*2)),hit.y+(k>.5?(k-.5)*.4:0),hit.z+(k>.5?(k-.5)*.5:0));XBUL.rotation.z=k>.5?(k-.5)*12:0}}
   pop3D(Y.bj,t,A('baja'),XP([0,1.75,0]),.12,-.3,gp&&t>A('baja'));pop3D(Y.pyk,t,A('namanya'),XP([0,1.7,0]),.12,-.3,rc);pop3D(Y.tp,t,A('peluru')+.25,XP([0,1.75,0]),.12,-.3,bid==='game2')}
  // Opa
  const showH=HOST_SHOTS.includes(sid);host.visible=showH;hostShadow.visible=showH;
  if(showH){let hp=[2.7,9.0],st={expr:'smirk'};
    if(['gap','game1'].includes(bid))st={expr:'smirk',armL:[1.5,.1],handL:'point',armR:[.25,.2],handR:'baton',look:-1};
    if(bid==='proven')st={expr:'grin',armR:[2.6,1.6],handR:'fist',armL:[.25,.2],handL:'baton'};
    if(bid==='sial')st={expr:'sad',armR:[.25,.2],handR:'baton'};
    if(bid==='game2')st={expr:'shock',armL:[2.4,.4],handL:'open',armR:[.25,.2],handR:'baton',look:-1};
    if(bid==='final1')st={expr:'smirk',armR:[1.4,.5],handR:'open',armL:[.25,.2],handL:'baton'};
    if(bid==='final2')st={expr:'wink',armR:[1.6,1.6],handR:'fist',armL:[.2,.2]};
    const cont=['game2','final2'].includes(bid);const pop=cont?1:backOut((t-shS.t0)/.3);
    host.scale.setScalar(Math.max(.05,pop));host.position.set(hp[0],0,hp[1]);hostShadow.position.set(hp[0]+.12,.08,hp[1]);hostShadow.scale.set(1.1*pop,.42*pop,1);
    const talk=speaking(t)?+(.25+.75*Math.abs(Math.sin(t*15.7))).toFixed(1):0;
    redraw(host,{...st,talk,blink:blinkAt(t+1.7),bob:Math.round(Math.sin(t*3)*3),wind:+(Math.sin(t*1.7)*.8).toFixed(2)});billboardY(host)}
  // 3D text
  pop3D(Y.y42,t,A('1942'),[SE.x+40,SY+7,SE.z+250],1.6,0,bid==='y42');
  pop3D(Y.m600,t,A('enam'),[SE.x,SY+34,SE.z],9,0,bid==='idea');
  pop3D(Y.pyk,t,A('pykrete',1),[LB.x+.6,1.75,LB.z-1.2],.45,0,bid==='name');
  pop3D(Y.y43,t,A('1943',1),[QB.x,12,QB.z-18],1.8,0,bid==='y43');
  pop3D(Y.y43b,t,A('1943',2),[LK.x+4,8.6,LK.z+6],1.8,0,bid==='freeze');
  pop3D(Y.three,t,A('tiga'),[LK.x+4,7,LK.z+6],1.4,0,bid==='melt');
