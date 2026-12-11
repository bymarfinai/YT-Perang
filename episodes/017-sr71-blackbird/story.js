// 017 — SR-71 Blackbird: the spy plane that leaked fuel on purpose.
//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
window.OPA_KELUAR=true;   // penutup: setelah narasi selesai Opa berjalan keluar frame (bukan hilang)
window.GERAK_CC=true;   // gerak tokoh CozyClay (assets/gerak, tools/cozyclay): jalan, diam, transisi gestur, aksi — harus DI DALAM //@@SET
const NOTXT=()=>{const g=new THREE.Group();g.userData.noFit=1;return g}; /* [uji] teks dibuang demi layar bersih */
CINE={light:{sun:1.6,hemi:.5,fill:.85,el:[10,24],exp:1.1},bloom:{amt:.4,th:1},grade:{split:.5,warm:.5,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.4,cool:.3},flash:'#ffe2b0',noHookFlash:true};
ENVOPT={particles:'dust',birds:3,wind:1,indoor:[[-60,-40,16]],clouds:false,_cn:14};
TOWN.forEach(o=>o.visible=false);
// ---- terrain: high desert; runway band at z=-40; hangar at (-60,-40) ----
makeGround({kind:'desert',amp:1.2,hill:22,pads:[[0,0,24],[-60,-40,20]],flatZ:[[-40,16,-200,200]],tufts:700,rocks:160,seed:17});
const RZ=-40;{const rw=mesh(new THREE.PlaneGeometry(380,14).rotateX(-Math.PI/2),M(rep(TX.road,60,2),'#5a5a5e'),false,true);rw.position.set(0,.06,RZ);scene.add(rw);
  const ml=[];for(let i=0;i<40;i++)ml.push(new THREE.PlaneGeometry(4,.3).rotateX(-Math.PI/2).translate(-190+i*9.5,.07,RZ));scene.add(mesh(mergeGeos(ml),new THREE.MeshBasicMaterial({color:'#f0ece0'}),false,false));
  const el=[];for(let i=0;i<60;i++)[-1,1].forEach(k=>el.push(new THREE.SphereGeometry(.12,6,4).translate(-190+i*6.4,.15,RZ+k*7.4)));scene.add(mesh(mergeGeos(el),new THREE.MeshBasicMaterial({color:'#ffd27a'}),false,false))}
const RW=V(50,0,RZ);
const tower=PK.watchtower();tower.position.set(30,0,RZ-20);tower.scale.setScalar(1.4);scene.add(tower);
const fuelT=PK.fuelTank();fuelT.position.set(RW.x-8,0,RW.z-12);scene.add(fuelT);
const fuelT2=PK.fuelTank();fuelT2.position.set(RW.x-14,0,RW.z-13);scene.add(fuelT2);
// ---- hangar (-60,-40) with a second Blackbird (development + retirement) ----
const HG=V(-60,0,RZ);const hg=PK.hangar({w:30,l:28,h:10});hg.position.set(HG.x,0,HG.z-6);scene.add(hg);
{const fl=mesh(new THREE.PlaneGeometry(30,30).rotateX(-Math.PI/2),M(rep(TX.concrete,10,10),'#9a968c'),false,true);fl.position.set(HG.x,.07,HG.z-4);scene.add(fl)}
const bbH=PK.sr71();bbH.position.set(HG.x,1.72,HG.z-4);bbH.rotation.y=-.35;scene.add(bbH);
const hgL=new THREE.SpotLight('#fff2d6',260,40,.7,.5,1.2);hgL.position.set(HG.x+4,9,HG.z+8);hgL.target.position.set(HG.x,1,HG.z-4);scene.add(hgL,hgL.target);
const rope=mesh(new THREE.PlaneGeometry(10,.06),new THREE.MeshBasicMaterial({color:'#c8102e'}),false,false);rope.position.set(HG.x,.8,HG.z+4.5);scene.add(rope);
// ---- the hero Blackbird (runway + sky) ----
const bb=PK.sr71();scene.add(bb);
const DRIP=[...Array(30)].map(()=>{const d=mesh(new THREE.SphereGeometry(.05,6,4).scale(1,1.8,1),new THREE.MeshStandardMaterial({color:'#e8c080',roughness:.1,metalness:.1,transparent:true,opacity:.85}),false,false);d.visible=false;scene.add(d);return d});
const PUD=[0,1,2,3,4].map(()=>{const p=mesh(new THREE.CircleGeometry(.45,16).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#2a2622',roughness:.05,metalness:.3,transparent:true,opacity:.7,depthWrite:false}),false,false);scene.add(p);return p});
const PUFF=[...Array(50)].map(()=>{const m=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({color:'#f0ece6',transparent:true,opacity:.6,depthWrite:false,roughness:1}));m.layers.set(L_FX);m.visible=false;scene.add(m);return m});
let _pN=0;function puff(p,s,op,col){if(_pN>=PUFF.length)return;const m=PUFF[_pN++];m.visible=true;m.position.copy(p);m.scale.setScalar(s);m.material.opacity=op;m.material.color.set(col||'#f0ece6')}
// ---- high sky (y≈300) with a cloud deck below ----
const SKY=V(0,300,0);{const cm=new THREE.MeshStandardMaterial({color:'#ffffff',roughness:1,flatShading:true});const cl=[];const r=rng(71);for(let i=0;i<70;i++){const g=new THREE.IcosahedronGeometry(1,1);g.scale(10+r()*14,2+r()*3,8+r()*12);g.translate((r()-.5)*400,SKY.y-60+r()*8,(r()-.5)*400);cl.push(g)}scene.add(mesh(mergeGeos(cl),cm,false,true))}
const tanker=PK.jetTanker();scene.add(tanker);
const MISS=[0,1,2,3].map(()=>{const m=PK.samMissile();m.scale.setScalar(1.3);scene.add(m);return m});
const bbL=new THREE.PointLight('#fff1d6',90,40,1.2);bbL.position.set(4,8,8);bb.add(bbL);
const pilot=char3D('pilot',1.85);scene.add(pilot);const crew=[char3D('tech',1.8),char3D('engineer',1.82)];crew.forEach(c=>scene.add(c));
// ---- cards ----
const panelCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const jpCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const pantsCard=new THREE.Group(); /* [uji] kartu tak terpakai */
Object.assign(Y,{hot:NOTXT(),gp:NOTXT(),ps:NOTXT(),kb:NOTXT(),pas:NOTXT(),y60:NOTXT(),bird:NOTXT(),m3:makeYear('MACH 3+'),km:makeYear('24 KM'),deg:makeYear('± 300°C'),cm:NOTXT(),n4k:makeYear('4.000+'),zero:NOTXT()});
makeMist([{c:V(0,0,-140),r:[260,50],n:22,s:[40,80],y:[1,8],op:.26},{c:V(0,0,-60),r:[380,300],n:20,s:[60,120],y:[70,110],op:.36,drift:3}],{seed:17});
const mS=c=>new THREE.MeshStandardMaterial({color:c,roughness:.55});
const XST=new THREE.Group();XST.position.set(3.5,0,8.0);XST.rotation.y=-.3;scene.add(XST);XST.visible=false;
{const w=new THREE.MeshStandardMaterial({map:rep(TX.wood,1,1),color:'#7a5a3a',roughness:.8});XST.add(mesh(new THREE.BoxGeometry(.9,1.2,.6).translate(0,.6,0),w));XST.add(mesh(new THREE.BoxGeometry(.95,.04,.65).translate(0,1.22,0),mS('#e8e2d0')))}
const XY=1.24;const XP=a=>XST.localToWorld(V(...a)).toArray();
const XPAN=[...Array(5)].map((_,i)=>{const m=mesh(new THREE.BoxGeometry(.14,.04,.4).translate(0,.02,0),new THREE.MeshStandardMaterial({color:'#2a2e36',roughness:.35,metalness:.5,emissive:'#000000'}));m.position.set(-.34+i*.17,XY+.06,0);XST.add(m);return m});
const XDRP=[...Array(8)].map((_,i)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.012,8,6),new THREE.MeshStandardMaterial({color:'#c9b46a',roughness:.1,transparent:true,opacity:.9}));XST.add(m);m.visible=false;return m});
const XPUD=mesh(new THREE.CircleGeometry(.18,24).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#8a7a4a',roughness:.05,transparent:true,opacity:.6}));XPUD.position.set(0,XY+.003,.05);XST.add(XPUD);
const XTRAY=new THREE.Group();{XTRAY.add(mesh(new THREE.CylinderGeometry(.2,.18,.08,28).translate(0,.04,0),mS('#8a8f96')));XTRAY.add(mesh(new THREE.CylinderGeometry(.185,.185,.01,28).translate(0,.07,0),new THREE.MeshStandardMaterial({color:'#5a4a20',roughness:.05,metalness:.2})))}XTRAY.position.set(0,XY,0);XST.add(XTRAY);
const XMATCH=new THREE.Group();{XMATCH.add(mesh(new THREE.CylinderGeometry(.005,.005,.1,6),mS('#e8d8b0')));XMATCH.add(mesh(new THREE.SphereGeometry(.009,8,6).translate(0,.05,0),mS('#c0262c')));const f=mesh(new THREE.SphereGeometry(.025,10,8).translate(0,.075,0),new THREE.MeshBasicMaterial({color:'#ffb040',toneMapped:false}),false,false);f.scale.set(.7,1.4,.7);f.name='fl';f.layers.set(L_FX);XMATCH.add(f)}XST.add(XMATCH);
const XPANTS=new THREE.Group();{const m=mS('#3a5a8a');XPANTS.add(mesh(new THREE.BoxGeometry(.3,.08,.12).translate(0,.62,0),m));[-1,1].forEach(k=>{const l=mesh(new THREE.CylinderGeometry(.07,.055,.56,12).translate(0,.3,0),m);l.position.x=k*.075;XPANTS.add(l)})}XPANTS.position.set(0,XY,0);XST.add(XPANTS);
//@@STORY
MUSIC_MODE='march';PRESET_B='desert';
const PROPER=new Set(['lockheed','sr-71','blackbird','jp-7']);
const FIX={'es':'S','ar':'R','je':'J','pe':'P','blekberd':'Blackbird','lokhid':'Lockheed'};
const t_hookEnd=A('tahun',1);
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "Pesawat ini bocor bensin di" → 'bocor' = bb | flash-forward | splash,click | BC([4.6,-1.05,6.4],[3.6,-1.1,5.2],[0,-.5,0],40) | bb | 0.92s
// h1b | "landasan..." → 'landasan' = bb | glide | - | BC([2.6,-1.4,3.6],[2.2,-1.45,3.0],[0,-1.6,1.2],… | bb | 1.96s
// h2 | "dan itu" → 'itu' = bb | cerita | jet,whoosh | BC([16,1.6,16],[19,3.2,20],[-1,.4,0],44) | bb | 3.24s
// h3 | "disengaja." → Opa | opa | - | HOSTCAM (Opa) | Opa | -
// y60 | "Tahun 60-an," → '60-an' = bbH | cerita | timpani | O(HG,[9,2.4,14],[7,2.6,11],[0,2,-4]) fov46 | bbH | 4.68s
// y60b | "Lokhid membangun pesawat mata-mata" → 'pesawat' = bbH | glide | - | O(HG,[-6,1.8,10],[-5,2,8.5],[0,1.6,-4]) fov44 | bbH | 6.44s
// y60c | "Es Ar tujuh puluh satu Blekberd." → 'blekberd' = bbH | cerita | - | O(HG,[4,1.2,6],[3.4,1.3,5],[0,1.4,-6]) fov44 | bbH | 8.84s
// mach | "Terbang lebih dari tiga kali kecepatan suara," → 'kecepatan' = bb | cerita | jet,whoosh,thud | BC([-18,3,10],[-6,2.5,10],[2,0,0],46) | bb | 11.28s
// alt | "di ketinggian sekitar dua puluh empat kilomet…" → 'ketinggian' = bb | cerita | beep | BC([10,14,22],[12,16,26],[0,-2,0],48) | bb | 12.48s
// prob | "Masalahnya, di kecepatan itu gesekan udara" → Opa | opa | whoosh | HOSTCAM (Opa) | Opa | -
// heat | "memanaskan kulit pesawat sampai ratusan deraj…" → 'memanaskan' = bb | cerita | static | BC([7,2,9],[5.5,1.6,7.5],[0,0,0],40) | bb | 17.72s
// expand | "Logam titaniumnya memuai, dan" → 'titaniumnya' = bb | cerita | creak | BC([0,7,44],[0,6.5,40],[0,.5,0],40) | bb | 20.92s
// expand2 | "badannya memanjang beberapa sentimeter." → 'memanjang' = bb | glide | - | BC([12,2,14],[10,2,12],[0,0,0],40) | bb | 22.96s
// sol | "Solusinya? Panel-panelnya sengaja dipasang lo…" → Opa | opa | clang | HOSTCAM (Opa) | Opa | -
// gaps | "Di darat ada celah, jadi" → 'celah' = bb | cerita | - | BC([-8.2,-1.45,.9],[-7.4,-1.45,.9],[0,-1.2,.9],… | bb | 28.56s
// gaps2 | "bahan bakar menetes ke landasan." → 'menetes' = bb | glide | splash,click,bubbles | BC([1.6,-1.2,4],[1.4,-1.25,3.4],[0,-1.6,1.4],34) | bb | 30.04s
// seal | "Baru setelah panas di udara," → 'panas' = bb | cerita | - | BC([6,3,10],[4,2.6,8.6],[0,.2,0],40) | bb | 32.04s
// seal2 | "panel merapat sempurna." → 'merapat' = bb | glide | clang | BC([-4,1.6,7],[-3.4,1.4,6],[0,0,0],40) | bb | 33.40s
// jp7 | "Bahan bakarnya pun khusus, Je Pe tujuh," → 'khusus' = XST | cerita | - | O(Z,[3.75,1.85,10.6],[3.72,1.83,10.3],[3.5,1.45, fov40 | XST | 35.36s
// jp7b | "yang sangat sulit terbakar." → 'terbakar' = XST | glide | pop,splash,steam | O(Z,[3.35,1.7,9.6],[3.37,1.68,9.4],[3.5,1.45,8.0 fov40 | XST | 38.04s
// takeoff | "Jadi Es Ar tujuh puluh satu lepas landas deng…" → 'lepas' = bb | cerita | jet,whoosh | BC([-14,1.6,12],[-10,2.2,13],[2,.6,0],48) | bb | 40.44s
// takeoff2 | "tangki terisi sebagian," → 'sebagian' = bb | cerita | - | BC([10,2,14],[8,2.4,12],[0,0,0],46) | bb | 42.12s
// refuel | "lalu langsung isi bensin di udara" → 'bensin' = bb | cerita | - | - | bb | 44.00s
// refuel2 | "dari pesawat tanker." → 'tanker' = tanker | glide | clang | Pos(t) fov46 | tanker | 45.48s
// speed | "Untungnya, kecepatan itu jadi senjata." → 'senjata' = bb | cerita | timpani | BC([14,1.5,-9],[10,1,-8],[0,0,0],44) | bb | 48.00s
// sam | "Lebih dari empat ribu rudal ditembakkan ke ar…" → 'rudal' = MISS | cerita | whoosh | BC([-52,-32,30],[-48,-29,28],[-22,-12,0],50) | MISS | 49.96s
// sam2 | "dan tidak satu pun kena." → 'kena' = bb | glide | thud | BC([20,4,24],[18,4,22],[-10,-4,0],50) | bb | 52.84s
// ngebut | "Cara menghindarnya? Cukup ngebut." → 'ngebut' = bb | cerita | jet,whoosh | BC([-14,.6,6],[-26,.8,9],[0,0,0],42) | bb | 54.52s
// sial | "Sialnya..." → Opa | opa | whoosh | HOSTCAM (Opa) | Opa | -
// cost | "biaya operasinya mahal sekali, dan" → 'mahal' = bbH | cerita | - | O(HG,[-8,2,12],[-7,2,10.5],[0,2,-4]) fov46 | bbH | 57.16s
// retire | "akhir tahun 90-an armadanya pensiun." → 'pensiun' = bbH | cerita | thud | O(HG,[0,2.2,15],[0,2.3,13],[0,1.8,-4]) fov44 | bbH | 60.20s
// game1 | "Bayangkan celana yang kebesaran di toko..." → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// game2 | "tapi pas setelah dipakai lari maraton." → Opa | opa | pop,whoosh | HOSTCAM (Opa) | Opa | -
// final1 | "Karena kadang, yang kelihatan seperti cacat..." → Opa | opa | - | HOSTCAM (Opa) | Opa | -
// final2 | "justru bagian dari rencana." → Opa | opa | - | O(Z,[3.3,1.85,12.2],[3.25,1.85,12.0],[2.95,1.95, fov36 | Opa | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[[0,'h1'],[A('landasan'),'h1b'],[A('dan',1),'h2'],[A('disengaja'),'h3'],
  [A('tahun',1),'y60'],[A('lokhid'),'y60b'],[A('es',1),'y60c'],[A('terbang'),'mach'],[A('di',2),'alt'],[A('masalahnya'),'prob'],[A('memanaskan'),'heat'],[A('logam'),'expand'],[A('badannya'),'expand2'],
  [A('solusinya'),'sol'],[A('darat')-.25,'gaps'],[A('bahan',1),'gaps2'],[A('baru'),'seal'],[A('panel'),'seal2'],[A('bahan',2),'jp7'],[A('yang',1),'jp7b'],[A('jadi',2),'takeoff'],[A('tangki'),'takeoff2'],[A('lalu'),'refuel'],[A('dari',2),'refuel2'],
  [A('untungnya'),'speed'],[A('lebih',2),'sam'],[A('dan',3),'sam2'],[A('cara'),'ngebut'],[A('sialnya'),'sial'],[A('biaya'),'cost'],[A('akhir'),'retire'],
  [A('bayangkan'),'game1'],[A('tapi'),'game2'],[A('karena'),'final1'],[A('justru'),'final2'],[END+5,'end']];
// [917] sub-shot → set asal
const BASE={h1b:'h1',y60b:'y60',y60c:'y60',expand2:'expand',gaps2:'gaps',seal2:'seal',jp7b:'jp7',takeoff2:'takeoff',refuel2:'refuel',sam2:'sam',cost:'retire'},B=id=>BASE[id]||id;
const HOST_SHOTS=['h3','prob','sol','sial','game1','game2','final1','final2'];
const FLASH_FWD=['h1']; // hook = klimaks: Blackbird bocor di landasan (sengaja)
const GLIDE={h1b:.6,y60b:.7,expand2:.7,gaps2:.6,seal2:.6,jp7b:.6,refuel2:.7,sam2:.7};
CAP_HIDE.push([A('tiga'),A('suara',1,true)],[A('dua'),A('kilometer',1,true)],[A('empat',2),A('ribu',1,true)]);
const DIPS=[[A('tahun',1),'#0b0d14',.2],[A('terbang'),'#0b0d14',.16]];
const IRIS=[[A('bayangkan'),.5],[A('karena'),.5]];
const FLASHES=[];
const IMPACTS=[[.05,.05],[A('disengaja'),.06],[A('blackbird'),.05],[A('suara'),.06],[A('derajat'),.05],[A('longgar'),.05],[A('terbakar'),.04],[A('kena'),.07],[A('ngebut'),.08],[A('pensiun'),.04]];
// ---- poses (computed from t; used by both rig and update) ----
const takeA=A('jadi',2),ngA=A('cara');
function bbPose(t,id){id=B(id); // returns {pos, yaw, pitch, mode}
  if(['h1','h2','gaps'].includes(id))return{pos:V(RW.x,1.72,RW.z),yaw:0,pitch:0,mode:'ground'};
  if(id==='takeoff'){const k=Math.max(0,t-takeA);const x=RW.x-30+k*k*5.2;const lift=Math.max(0,k-1.8);return{pos:V(x,1.72+lift*lift*1.6,RW.z),yaw:0,pitch:Math.min(.22,lift*.18),mode:'take'}}
  // sky: cruise along +x
  return{pos:V(SKY.x-60+t*10,SKY.y+Math.sin(t*.4)*.6,SKY.z),yaw:0,pitch:0,mode:'sky'};
}
function tkPos(t){const p=bbPose(t,'refuel').pos;return p.clone().add(V(17.4,5.1,0))}
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'desert',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};const Z=V(0,0,0);
  const XCAM=()=>{r.pos=P3([3.05,1.8,12.9],[3.03,1.8,12.4],sp);r.look=V(3.05,1.55,8.2);r.fov=44;r.dof=.3;r.focus=V(3.3,1.5,8.2)};
  const HOSTCAM=(card)=>{O(Z,[card?3.9:3.2,1.8,14.4],[card?3.8:3.15,1.8,14.0],[card?3.5:2.85,card?2.2:2.0,8.4]);r.dof=.35;r.focus=V(2.7,1.6,9)};
  const P=bbPose(t,s.id).pos;const BC=(a,b,l,fov)=>{r.pos=P3([P.x+a[0],P.y+a[1],P.z+a[2]],[P.x+b[0],P.y+b[1],P.z+b[2]],sp);r.look=V(P.x+l[0],P.y+l[1],P.z+l[2]);if(fov)r.fov=fov};
  switch(B(s.id)){
    case 'h1': BC([4.6,-1.05,6.4],[3.6,-1.1,5.2],[0,-.5,0],40);r.creep=0;r.dof=.3;r.focus=P.clone().add(V(0,-1.2,1.5));break;
    case 'h2': BC([16,1.6,16],[19,3.2,20],[-1,.4,0],44);r.creep=0;break;
    case 'y60': O(HG,[9,2.4,14],[7,2.6,11],[0,2,-4]);r.preset=.45;r.fov=46;r.creep=0;break;
    case 'mach': BC([-18,3,10],[-6,2.5,10],[2,0,0],46);r.pb='golden';r.creep=0;r.roll=-6+p*6;break;
    case 'alt': BC([10,14,22],[12,16,26],[0,-2,0],48);r.pb='golden';r.creep=0;break;
    case 'heat': BC([7,2,9],[5.5,1.6,7.5],[0,0,0],40);r.pb='golden';r.creep=.003;break;
    case 'expand': BC([0,7,44],[0,6.5,40],[0,.5,0],40);r.pb='golden';r.creep=0;break;
    case 'gaps': BC([-8.2,-1.45,.9],[-7.4,-1.45,.9],[0,-1.2,.9],44);r.creep=0;r.dof=.3;r.focus=P.clone().add(V(-1,-1.2,1.8));break;
    case 'seal': BC([6,3,10],[4,2.6,8.6],[0,.2,0],40);r.pb='golden';break;
    case 'jp7': O(Z,[3.75,1.85,10.6],[3.72,1.83,10.3],[3.5,1.45,8.0]);r.creep=.0012;r.fov=40;break;
    case 'takeoff': BC([-14,1.6,12],[-10,2.2,13],[2,.6,0],48);r.creep=0;break;
    case 'refuel': {const T=tkPos(t);r.pos=P3([P.x-26,P.y-6,P.z+9],[P.x-22,P.y-5,P.z+8],sp);r.look=P.clone().lerp(T,.45);r.fov=46;r.pb='golden';r.creep=0;break}
    case 'speed': BC([14,1.5,-9],[10,1,-8],[0,0,0],44);r.pb='golden';r.roll=5;break;
    case 'sam': BC([-52,-32,30],[-48,-29,28],[-22,-12,0],50);r.pb='golden';r.creep=0;break;
    case 'ngebut': BC([-14,.6,6],[-26,.8,9],[0,0,0],42);r.pb='golden';r.creep=0;r.roll=Math.sin(t*30)*.6;break;
    case 'retire': O(HG,[0,2.2,15],[0,2.3,13],[0,1.8,-4]);r.preset=.45;r.fov=44;break;
    case 'final2': O(Z,[3.3,1.85,12.2],[3.25,1.85,12.0],[2.95,1.95,9.0]);r.fov=36;r.creep=.004;break;
    default: if(['sol','prob','game1','game2'].includes(B(s.id)))XCAM();else HOSTCAM(false);
  }
  switch(s.id){ // [917] sudut kamera sub-shot
    case 'h1b': BC([2.6,-1.4,3.6],[2.2,-1.45,3.0],[0,-1.6,1.2],38);r.dof=0;break;
    case 'y60b': O(HG,[-6,1.8,10],[-5,2,8.5],[0,1.6,-4]);r.fov=44;break;
    case 'y60c': O(HG,[4,1.2,6],[3.4,1.3,5],[0,1.4,-6]);r.fov=44;break;
    case 'expand2': BC([12,2,14],[10,2,12],[0,0,0],40);break;
    case 'gaps2': BC([1.6,-1.2,4],[1.4,-1.25,3.4],[0,-1.6,1.4],34);r.dof=0;break;
    case 'seal2': BC([-4,1.6,7],[-3.4,1.4,6],[0,0,0],40);break;
    case 'jp7b': O(Z,[3.35,1.7,9.6],[3.37,1.68,9.4],[3.5,1.45,8.0]);r.fov=40;break;
    case 'takeoff2': BC([10,2,14],[8,2.4,12],[0,0,0],46);break;
    case 'refuel2': {const T=tkPos(t);r.pos=T.clone().add(V(lerp(12,10,sp),-2,18));r.look=P.clone().lerp(T,.5);r.fov=46}break;
    case 'sam2': BC([20,4,24],[18,4,22],[-10,-4,0],50);break;
    case 'cost': O(HG,[-8,2,12],[-7,2,10.5],[0,2,-4]);r.fov=46;break;
  }
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}

// Narasi → Layar (STANDAR 001)
const SUBJ={
  h1:{say:'bocor',at:subjBox(bb)}, h1b:{say:'landasan',at:subjBox(bb)}, h2:{say:'itu',at:subjBox(bb)}, y60:{say:'60-an',at:subjBox(bbH)}, y60b:{say:'pesawat',n:2,at:subjBox(bbH)}, y60c:{say:'blekberd',at:subjBox(bbH)},
  mach:{say:'kecepatan',at:subjBox(bb)}, alt:{say:'ketinggian',at:subjBox(bb)}, heat:{say:'memanaskan',at:subjBox(bb)}, expand:{say:'titaniumnya',at:subjBox(bb)}, expand2:{say:'memanjang',at:subjBox(bb)},
  gaps:{say:'celah',at:subjBox(bb)}, gaps2:{say:'menetes',at:subjBox(bb)}, seal:{say:'panas',at:subjBox(bb)}, seal2:{say:'merapat',at:subjBox(bb)}, jp7:{say:'khusus',at:subjBox(XST)}, jp7b:{say:'terbakar',at:subjBox(XST)},
  takeoff:{say:'lepas',at:subjBox(bb)}, takeoff2:{say:'sebagian',at:subjBox(bb)}, refuel:{say:'bensin',n:2,at:subjBox(bb)}, refuel2:{say:'tanker',at:subjBox(tanker)}, speed:{say:'senjata',at:subjBox(bb)},
  sam:{say:'rudal',at:subjBox(...MISS)}, sam2:{say:'kena',at:subjBox(bb)}, ngebut:{say:'ngebut',at:subjBox(bb)}, cost:{say:'mahal',at:subjBox(bbH)}, retire:{say:'pensiun',at:subjBox(bbH)},
};
// QA_OK — ditinjau 6 Des 2026 (contact sheet + frame CAM): temuan qa-clip ini sengaja/positif palsu.
//   PROP/CHAR = kotak-batas grup yang bertumpuk (deret kendaraan, bangunan latar, benda di dalam tenda/ruang, benda parkir di y −200)
//   CAM = kamera di dalam kotak-batas grup besar (interior sengaja: tenda, kabin, terowongan; atau grup latar), frame dicek bersih
//   EDGE = figuran di tepi frame pada shot rapat, bukan subjek
const QA_OK={'*':["PROP fuelTank@42,0,-52 × fuelTank@36,0,-53"],
  y60b:["EDGE char:engineer"]};
// LIGHT_FIX — cahaya terbaca per shot (tools/qa-light.mjs --fix): key = lampu lembut dari kamera, exp = pengali eksposur
const LIGHT_FIX={gaps:{key:0.8,exp:1}};
// STUDIO OPA — latar di belakang Opa (titik host 2.7,0,9; kamera menghadap −z) diisi properti lokasi cerita (audit set 6 Des 2026, skill opa-explainer: explainer berdiri di lokasi cerita)
{const S=new THREE.Group();scene.add(S);const put=(o,x,z,ry=0,s=1)=>{o.position.set(x,0,z);o.rotation.y=ry;o.scale.setScalar(s);S.add(o);return o};
 put(PK.hangar({w:22,l:14,h:8}),2.5,-16,0);put(PK.fuelTank(),9.5,1.5,-.6);put(PK.watchtower(),-5.5,-3.5,.3);
 const ap=new THREE.Mesh(new THREE.PlaneGeometry(26,12).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:rep(TX.concrete||TX.stone,6,3),color:'#8e8c86',roughness:.9}));ap.position.set(2.5,.02,3);S.add(ap)}
// STUDIO-END
// CAM_ALT — menu sudut (tools/qa-angle.mjs): shot yang tadinya sejajar mata/berulang diberi sudut lain, subjek tetap dari SUBJ
const CAM_ALT={h1b:{k:'low',az:35},y60:{k:'hero',az:-40},jp7b:{k:'orbit'},seal2:{k:'dutch',az:25},mach:{k:'worm',az:40},retire:{k:'crane',az:-30}};
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.splash(w+.2);S.click(w+.6);S.click(w+1.1)}],[A('dan',1),(S,w)=>{S.jet(w,2);S.whoosh(w)}],[A('tahun',1),(S,w)=>S.timpani(w)],[A('blackbird'),(S,w)=>S.clang(w,500,.3)],
  [A('terbang'),(S,w)=>{S.jet(w,2.5);S.whoosh(w+.3)}],[A('suara'),(S,w)=>S.thud(w,1)],[A('kilometer'),(S,w)=>S.beep(w,1400,.2)],[A('masalahnya'),(S,w)=>S.whoosh(w)],[A('memanaskan'),(S,w)=>S.static(w,1.2)],
  [A('memuai'),(S,w)=>S.creak(w,.6)],[A('longgar'),(S,w)=>S.clang(w,700,.2)],[A('menetes'),(S,w)=>{S.splash(w);S.click(w+.3)}],[A('sempurna'),(S,w)=>S.clang(w,900,.3)],[A('terbakar'),(S,w)=>S.pop(w)],
  [A('jadi',2),(S,w)=>{S.jet(w,3);S.whoosh(w+1.4)}],[A('tanker'),(S,w)=>S.clang(w,400,.3)],[A('senjata'),(S,w)=>S.timpani(w)],[A('rudal'),(S,w)=>{S.whoosh(w);S.whoosh(w+.4)}],[A('kena'),(S,w)=>S.thud(w,.8)],
  [A('ngebut'),(S,w)=>{S.jet(w,1.8);S.whoosh(w)}],[A('sialnya'),(S,w)=>S.whoosh(w)],[A('pensiun'),(S,w)=>S.thud(w,.6)],[A('bayangkan'),(S,w)=>S.pop(w)],[A('maraton'),(S,w)=>S.pop(w)],[A('karena')-.15,(S,w)=>S.whoosh(w)],
  /*explainer-sfx*/...[[A('memuai'),(S,w)=>S.creak(w,.8)],[A('menetes'),(S,w)=>{S.bubbles(w,4,.3)}],[A('sulit'),(S,w)=>{S.splash(w,.25);S.steam(w+.1,.6,.4)}],[A('bayangkan')+.1,(S,w)=>S.pop(w,.6)],[A('maraton'),(S,w)=>{S.steps(w-.6,4,.3,.4);S.pop(w+.4)}]].filter(e=>e[0]>.3),
];
/* ambience beds per location (camera position → set) */
function ambBeds(t){let p;try{p=rig(t).pos}catch(e){return {wind:.4}}if(!p)return {wind:.4};if(p.y>80)return {wind:.6};const R=[[HG,20,{room:.35,hum:.3}],[RW,60,{wind:.45}]];for(const [c,r,b] of R){const dx=p.x-c.x,dz=p.z-c.z;if(dx*dx+dz*dz<r*r)return b}return {wind:.4}}
function ambience(t){const a=ambience0(t)||{};return{...a,beds:{...ambBeds(t),...(a.beds||{})}}}
function ambience0(t){const s=shotAt(t).id;return{engine:['mach','alt','heat','expand','seal','takeoff','refuel','speed','sam','ngebut'].includes(s)?.35:0,strain:0}}
//@@UPDATE
  const bid=B(sid);
  const shS=shotAt(t),ltS=t-shS.t0;
  _pN=0;PUFF.forEach(m=>m.visible=false);
  // hero Blackbird
  const BP=bbPose(t,bid);const inBB=!HOST_SHOTS.includes(sid)&&!['y60','retire','jp7'].includes(bid);bb.visible=inBB;
  if(inBB){bb.position.copy(BP.pos);bb.rotation.set(0,BP.yaw,BP.pitch);bb.userData.gear.visible=BP.mode!=='sky'&&!(BP.mode==='take'&&BP.pitch>.15);
    const hot=['heat','expand','seal','ngebut'].includes(bid)?1:(['speed','sam','mach','alt'].includes(bid)?.45:0);bb.userData.heat.material.opacity=hot*(.2+Math.sin(t*6)*.04);
    bb.userData.flames.forEach((f,i)=>{f.visible=['takeoff','ngebut','mach','speed'].includes(bid);if(f.visible){const k=bid==='ngebut'?1.6:1;f.scale.set(k*(1+Math.sin(t*40+i)*.12),1,1)}});
    if(bid==='expand'){const k=clamp((t-A('memanjang'))/1.2);bb.scale.set(1+k*.06,1,1)}else bb.scale.set(1,1,1);
    if(bid==='takeoff'&&BP.pos.y<3){for(let j=0;j<6;j++){const q=(t*3+j/6)%1;puff(BP.pos.clone().add(V(-9-q*8,-1.4+q*.8,(j%2?2.6:-2.6)+(Math.sin(j)*q))),.6+q*1.8,.45*(1-q),'#c8beb0')}}}
  // fuel drips on the ramp
  const dripOn=['h1','h2','gaps'].includes(bid);DRIP.forEach((d,i)=>{d.visible=false;if(!dripOn)return;const [dx,dz]=bb.userData.drips[i%5];const k=((t*1.4+i*.173)%1);d.visible=true;d.position.set(bb.position.x+dx,bb.position.y-.35-k*1.3,bb.position.z+dz);});
  PUD.forEach((p,i)=>{p.visible=dripOn;if(!dripOn)return;const [dx,dz]=bb.userData.drips[i];p.position.set(bb.position.x+dx,.08,bb.position.z+dz);p.scale.setScalar(.8+Math.min(1.4,(t-shS.t0)*.15)+i*.1)});
  // hangar Blackbird visible in y60 / retire
  bbH.visible=true;
  // tanker
  tanker.visible=bid==='refuel';if(tanker.visible){tanker.position.copy(tkPos(t));tanker.scale.setScalar(1);tanker.userData.boom.rotation.z=.55+Math.sin(t*1.3)*.015}
  // SAMs: chase from below, fall short and tumble
  MISS.forEach((m,i)=>{m.visible=bid==='sam';if(!m.visible)return;const k=t-A('lebih',2)-i*.45;const P=bbPose(t,'sam').pos;const start=V(P.x-60-i*5,P.y-48,P.z+(i-1.5)*8);
    const reach=Math.min(1,Math.max(0,k)/3.2);let pos=start.clone().lerp(P.clone().add(V(-30-i*8,-8-i*3,(i-1.5)*6)),reach*(2-reach));if(k>2.6){pos.y-=(k-2.6)*(k-2.6)*6}
    m.position.copy(pos);const dir=P.clone().sub(pos).normalize();if(k>2.6)dir.y-=.6;m.quaternion.setFromUnitVectors(V(1,0,0),dir.normalize());
    for(let j=0;j<4;j++)puff(pos.clone().sub(dir.clone().multiplyScalar(2+j*2.2)),.6+j*.5,.4-j*.08,'#e8e4dc')});
  // people
  [pilot,...crew].forEach(c=>c.visible=false);
  const put=(c,x,z,st,y)=>{c.visible=true;c.position.set(x,y??0,z);billboardY(c);shadowAt(x,z);if(st)redraw(c,{...st,blink:st.blink??blinkAt(t+x)})};
  if(bid==='h2'){put(crew[0],RW.x-6,RW.z+5,{expr:'shock',armL:[2.2,.4],handL:'open',look:1});put(pilot,RW.x+5,RW.z+5.2,{expr:'smirk',armR:[2.6,1.6],handR:'open',look:-1})}
  if(bid==='gaps'){put(crew[1],RW.x-3.4,RW.z+3.6,{expr:'deadpan',armR:[1.5,.4],handR:'point',look:1})}
  if(bid==='y60'){put(crew[0],HG.x+4.6,HG.z+2,{expr:'focus',armR:[1.5,.4],handR:'point',look:-1});put(crew[1],HG.x-4.4,HG.z+2.6,{expr:'grin'})}
  if(bid==='retire'){put(pilot,HG.x+2.6,HG.z+5.4,{expr:'sad',armR:[2.6,.4],handR:'open',look:-1})}
  // cards
  const show=(card,on,pos,t0,base=1,st)=>{card.visible=on;if(!on)return;card.position.copy(pos);billboardY(card);popCard(card,t,t0,base);if(st)redraw(card,st)};
  const HC=V(3.7,1.9,7.4),CPc=V(3.3,1.0,7.6);
  panelCard.visible=jpCard.visible=pantsCard.visible=false;
  {const pn=bid==='prob'||bid==='sol',jp=bid==='jp7',gm=['game1','game2'].includes(bid);XST.visible=pn||jp||gm;if(XST.visible){XST.scale.setScalar(Math.max(.01,backOut(clamp((t-(gm?A('bayangkan'):(bid==='jp7'?A('bahan',2):shS.t0)+.1))/.3))));
     const hot=bid==='prob'?smoother(seg(t,A('memanaskan'),A('memuai')+.6)):0;XPAN.forEach((m,i)=>{m.visible=pn;m.position.x=(-.34+i*.17)*(1-hot*.12);m.scale.x=1+hot*.12;m.material.emissive.setRGB(hot*.7,hot*.2,0)});
     XDRP.forEach((d,i)=>{d.visible=bid==='sol';if(d.visible){const ph=(t*1.4+i/8)%1;d.position.set(-.255+(i%4)*.17,XY+.05-ph*.0,0);d.position.y=XY+.06-ph*.05;d.scale.setScalar(1-ph*.5)}});XPUD.visible=bid==='sol';XPUD.scale.setScalar(.5+.5*clamp((t-shS.t0)/2));
     XTRAY.visible=XMATCH.visible=jp;if(jp){const k=smoother(seg(t,A('sulit')-.3,A('sulit')+.3));XMATCH.position.set(.02,XY+lerp(.45,.1,k),0);XMATCH.rotation.z=k*1.2;const fl=XMATCH.getObjectByName('fl');fl.visible=k<.95;fl.scale.set(.7,1.4+Math.sin(t*30)*.2,.7)}
     XPANTS.visible=gm;if(gm){const fit=bid==='game2'?smoother(seg(t,A('maraton')-.2,A('maraton')+.6)):0;XPANTS.scale.set(lerp(1.5,1,fit),1,lerp(1.4,1,fit))}}
   pop3D(Y.hot,t,A('memuai'),XP([0,1.75,0]),.12,-.3,bid==='prob');pop3D(Y.gp,t,A('menetes'),XP([0,1.65,0]),.12,-.3,bid==='sol');pop3D(Y.ps,t,A('sulit')+.5,XP([0,1.75,0]),.12,-.3,jp);pop3D(Y.kb,t,A('kebesaran'),XP([0,2.15,0]),.12,-.3,bid==='game1');pop3D(Y.pas,t,A('maraton'),XP([0,2.15,0]),.12,-.3,bid==='game2')}
  // Opa
  const showH=HOST_SHOTS.includes(sid);host.visible=showH;hostShadow.visible=showH;
  if(showH){let hp=[2.7,9.0],st={expr:'smirk'};
    if(['prob','sol','game1'].includes(bid))st={expr:bid==='prob'?'worried':'smirk',armL:[1.5,.1],handL:'point',armR:[.25,.2],handR:'baton',look:-1};
    if(bid==='sial')st={expr:'sad',armR:[.25,.2],handR:'baton'};
    if(bid==='game2')st={expr:'shock',armL:[2.4,.4],handL:'open',armR:[.25,.2],handR:'baton',look:-1};
    if(bid==='final1')st={expr:'smirk',armR:[1.4,.5],handR:'open',armL:[.25,.2],handL:'baton'};
    if(bid==='final2')st={expr:'wink',armR:[1.6,1.6],handR:'fist',armL:[.2,.2]};
    const cont=['game2','final2'].includes(bid);const pop=cont?1:backOut((t-shS.t0)/.3);
    host.scale.setScalar(Math.max(.05,pop));host.position.set(hp[0],0,hp[1]);hostShadow.position.set(hp[0]+.12,.08,hp[1]);hostShadow.scale.set(1.1*pop,.42*pop,1);
    const talk=speaking(t)?+(.25+.75*Math.abs(Math.sin(t*15.7))).toFixed(1):0;
    redraw(host,{...st,talk,blink:blinkAt(t+1.7),bob:Math.round(Math.sin(t*3)*3),wind:+(Math.sin(t*1.7)*.8).toFixed(2)});billboardY(host)}
  // 3D text
  const bp=bb.position;
  pop3D(Y.y60,t,A('60-an'),[HG.x,8,HG.z-4],1.5,0,bid==='y60');
  pop3D(Y.bird,t,A('blackbird'),[HG.x,6.2,HG.z-4],1.1,0,bid==='y60');
  pop3D(Y.m3,t,A('tiga'),[bp.x+2,bp.y+4.2,bp.z],1.6,0,bid==='mach');
  pop3D(Y.km,t,A('dua'),[bp.x,bp.y+5,bp.z+4],1.8,0,bid==='alt');
  pop3D(Y.deg,t,A('ratusan'),[bp.x+1,bp.y+2.2,bp.z+.5],.7,0,bid==='heat');
  pop3D(Y.cm,t,A('memanjang'),[bp.x,bp.y+7.5,bp.z],2.2,0,bid==='expand');
  pop3D(Y.n4k,t,A('empat',2),[bp.x-18,bp.y+2,bp.z+6],3.2,0,bid==='sam');
  pop3D(Y.zero,t,A('kena'),[bp.x-18,bp.y-7.5,bp.z+6],2.4,0,bid==='sam');
