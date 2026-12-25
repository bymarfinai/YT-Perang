// 950 — [UJI KONSEP] Zona Merah 1944: adegan "masuk rumah" 60 dtk, orang pertama + senter.
// Bukan episode seri sejarah: prototipe seri interaktif (komen pilih rumah, like = peluru, subs = penyintas, share = bensin).
// VO belum ada: voice.mp3 = hening, words.json = timing ESTIMASI (tools/estimate-words.mjs, ditarik 1,16× untuk tempo tegang).
//@@SET
window.HOST3D=true;   // harus DI DALAM //@@SET
CINE={light:{sun:.6,hemi:.4,fill:.3,el:[20,30],exp:1.0},bloom:{amt:.45,th:1},grade:{split:.55,warm:.3,grain:.05,ca:.003,con:.32},softFx:true,fog:{k:1.2,cool:.8},flash:'#fff2d8',noHookFlash:true};
ENVOPT={particles:false,birds:0,wind:.4,indoor:[[0,0,0]],clouds:false};
TOWN.forEach(o=>o.visible=false);
// ---- rumah #2: satu ruang panjang (ruang tamu → dapur → lorong), gelap total ----
const RM=V(0,0,0),RW=7,RD=12,RH=3.2;
const room=makeRoom({pos:RM,w:RW,d:RD,h:RH,wall:'#8a8270',wains:'#3a2a1c',floor:'#4e3a28',ceil:'#6a6458',lamp:false,window:false,night:1});
// halaman luar (gelap, sedikit cahaya bulan)
{const gd=mesh(new THREE.PlaneGeometry(60,40).rotateX(-Math.PI/2),M(rep(TX.road,8,6),'#2a2c2e'),false,true);gd.position.set(0,.01,26);scene.add(gd)}
// fasad depan (dilihat dari luar) dengan lubang pintu + jendela atas
const facM=new THREE.MeshStandardMaterial({map:rep(TX.plaster,3,3),color:'#6a6050',roughness:.95});
[[-2.05,3,2.9,6],[2.05,3,2.9,6],[0,4.15,1.2,3.7]].forEach(([x,y,w,h])=>{const b=mesh(new THREE.BoxGeometry(w,h,.25),facM);b.position.set(x,y,RD/2+.13);scene.add(b)});
{const tr=mesh(new THREE.BoxGeometry(7.6,.3,1.2),new THREE.MeshStandardMaterial({color:'#2e2620',roughness:.9}));tr.position.set(0,6.1,RD/2+.2);scene.add(tr)}
const upWin=mesh(new THREE.PlaneGeometry(1.1,1.3),new THREE.MeshStandardMaterial({color:'#2a2418',emissive:'#ffb85a',emissiveIntensity:.0,roughness:.8}));upWin.position.set(1.7,4.3,RD/2+.27);scene.add(upWin);
const upSil=new THREE.Group();{const sm=new THREE.MeshBasicMaterial({color:'#0a0806'});upSil.add(mesh(new THREE.CircleGeometry(.14,20).translate(0,.26,0),sm,false,false));upSil.add(mesh(new THREE.PlaneGeometry(.5,.5).translate(0,-.12,0),sm,false,false))}upSil.position.set(1.7,4.2,RD/2+.28);scene.add(upSil);upSil.visible=false;
[[-1.7,4.3]].forEach(([x,y])=>{const w=mesh(new THREE.PlaneGeometry(1.1,1.3),new THREE.MeshStandardMaterial({color:'#1a1a1c',roughness:.6}));w.position.set(x,y,RD/2+.27);scene.add(w)});
// pintu depan (engsel kiri, membuka ke dalam)
const doorF=new THREE.Group();{const dm=new THREE.MeshStandardMaterial({map:rep(TX.wood,1,2),color:'#4a3220',roughness:.8});doorF.add(mesh(new THREE.BoxGeometry(1.1,2.28,.06).translate(.55,1.14,0),dm));doorF.add(mesh(new THREE.SphereGeometry(.035,8,6).translate(.98,1.05,.05),new THREE.MeshStandardMaterial({color:'#a88a4a',metalness:.6,roughness:.4})))}
doorF.position.set(-.55,0,RD/2+.02);scene.add(doorF);
// ruang tamu: kursi terbalik, foto keluarga di lantai, sofa, karpet
const chair=formaActor('perabot-kursi',{seed:950});chair.position.set(1.8,.42,2.5);chair.rotation.set(Math.PI/2.1,0,.4);scene.add(chair);
const sofa=formaActor('perabot-sofa',{seed:951});sofa.position.set(2.5,0,4.3);sofa.rotation.y=-Math.PI/2;scene.add(sofa);
const rug=formaActor('perabot-karpet',{seed:952});rug.position.set(.2,.02,3.2);scene.add(rug);
const photo=new THREE.Group();{photo.add(mesh(new THREE.BoxGeometry(.34,.02,.26),new THREE.MeshStandardMaterial({color:'#5a3a22',roughness:.6})));photo.add(mesh(new THREE.PlaneGeometry(.28,.2).rotateX(-Math.PI/2).translate(0,.012,0),new THREE.MeshStandardMaterial({color:'#8a8476',roughness:.4})));
  [[-.07,.0],[.0,.01],[.07,-.005]].forEach(([x,z],i)=>photo.add(mesh(new THREE.SphereGeometry(i===1?.022:.026,8,6).translate(x,.016,z-.02),new THREE.MeshStandardMaterial({color:'#3a3630'}))));
  const crack=mesh(new THREE.PlaneGeometry(.2,.006).rotateX(-Math.PI/2).rotateY(.6).translate(0,.014,0),new THREE.MeshBasicMaterial({color:'#e8e6e0'}));photo.add(crack)}
photo.position.set(-1.1,.03,2.9);photo.rotation.y=.5;scene.add(photo);
// dapur (dinding kiri): dua lemari dengan pintu yang bisa dibuka, kaleng di lemari kedua
function cupboard(z){const g=new THREE.Group(),wd=new THREE.MeshStandardMaterial({map:rep(TX.wood,1,1),color:'#5a4430',roughness:.85});
  g.add(mesh(new THREE.BoxGeometry(.55,.9,1.0).translate(0,.45,0),wd));g.add(mesh(new THREE.BoxGeometry(.6,.05,1.06).translate(0,.92,0),new THREE.MeshStandardMaterial({color:'#7a6a58',roughness:.7})));
  const inner=mesh(new THREE.BoxGeometry(.5,.8,.92).translate(.03,.46,0),new THREE.MeshStandardMaterial({color:'#1a1410',roughness:1}));g.add(inner);
  const dr=new THREE.Group();dr.add(mesh(new THREE.BoxGeometry(.03,.78,.9).translate(0,.45,.45),wd));dr.add(mesh(new THREE.SphereGeometry(.025,8,6).translate(.03,.55,.82),new THREE.MeshStandardMaterial({color:'#a88a4a',metalness:.6})));dr.position.set(.29,0,-.45);g.add(dr);g.userData.door=dr;
  g.position.set(-RW/2+.5,0,z);scene.add(g);return g}
const cup1=cupboard(.7),cup2=cupboard(-.7);
const cans=[0,1,2].map(i=>{const c=new THREE.Group();c.add(mesh(new THREE.CylinderGeometry(.05,.05,.12,14),new THREE.MeshStandardMaterial({color:'#9a9c9e',metalness:.7,roughness:.35})));c.add(mesh(new THREE.CylinderGeometry(.051,.051,.07,14),new THREE.MeshStandardMaterial({color:['#b8442e','#c8a23a','#b8442e'][i],roughness:.6})));c.position.set(-RW/2+.55,.32,-.7-.2+i*.2);scene.add(c);return c});
// lorong kanan: lemari laci + kotak obat
const dresser=formaActor('perabot-arsip',{seed:953});dresser.position.set(RW/2-.45,0,-2.4);dresser.rotation.y=-Math.PI/2;scene.add(dresser);
const DTOP=1.3,dTop=()=>{dresser.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(dresser);return isFinite(b.max.y)&&b.max.y>.3&&b.max.y<3?b.max.y:DTOP};   // GLB bisa termuat belakangan: tinggi dibaca saat UPDATE
const medkit=new THREE.Group();{medkit.add(mesh(new THREE.BoxGeometry(.26,.1,.18),new THREE.MeshStandardMaterial({color:'#e8e2d2',roughness:.6})));medkit.add(mesh(new THREE.BoxGeometry(.12,.005,.035).translate(0,.051,0),new THREE.MeshBasicMaterial({color:'#b8302a'})));medkit.add(mesh(new THREE.BoxGeometry(.035,.005,.12).translate(0,.051,0),new THREE.MeshBasicMaterial({color:'#b8302a'})))}scene.add(medkit);
const wclock=formaActor('perabot-jam-dinding',{seed:954});wclock.scale.setScalar(1.6);wclock.position.set(RW/2-.15,2.2,-.6);wclock.rotation.y=-Math.PI/2;scene.add(wclock);
// pintu belakang di ujung lorong: lubang gelap + daun pintu sedikit terbuka
const ZB=-RD/2+.14;
{const hole=mesh(new THREE.PlaneGeometry(1.1,2.25),new THREE.MeshBasicMaterial({color:'#020202'}));hole.position.set(0,1.125,ZB);scene.add(hole);
 const fm=new THREE.MeshStandardMaterial({color:'#3a2a1c',roughness:.8});[[-.6,1.17,.1,2.35],[.6,1.17,.1,2.35],[0,2.3,1.3,.1]].forEach(([x,y,w,h])=>{const b=mesh(new THREE.BoxGeometry(w,h,.08),fm);b.position.set(x,y,ZB+.02);scene.add(b)})}
const doorB=new THREE.Group();doorB.add(mesh(new THREE.BoxGeometry(1.1,2.22,.05).translate(.55,1.11,0),new THREE.MeshStandardMaterial({map:rep(TX.wood,1,2),color:'#3e2a1a',roughness:.85})));doorB.position.set(-.55,0,ZB+.05);scene.add(doorB);
// zombie (bahan 'std': hanya terlihat kalau kena senter) + mata menyala
const zom=char3D('zombie',1.82,{mat:'std'});scene.add(zom);zom.visible=false;
const eyes=new THREE.Group();[-1,1].forEach(k=>eyes.add(mesh(new THREE.SphereGeometry(.022,10,8).translate(k*.075,0,0),new THREE.MeshBasicMaterial({color:'#ff4a2a',toneMapped:false}),false,false)));eyes.traverse(o=>o.layers&&o.layers.set(L_FX));scene.add(eyes);eyes.visible=false;
// senter (lampu sorot dari kamera) + kilat tembakan
const torch=new THREE.SpotLight('#fff0d0',0,13,.36,.62,2);torch.castShadow=true;torch.shadow.mapSize.set(1024,1024);torch.shadow.bias=-.002;scene.add(torch,torch.target);
const muzzle=new THREE.PointLight('#fff2dc',0,8,2);scene.add(muzzle);
const moon=new THREE.PointLight('#8aa4d8',0,40,1.1);moon.position.set(-5,9,15);scene.add(moon);
const slamp=PK.streetLamp(4.4);slamp.position.set(3.6,0,11.5);scene.add(slamp);const slampL=new THREE.PointLight('#ffcf8a',0,10,1.8);slampL.position.set(3.4,4.1,11.5);scene.add(slampL);
// HUD (tampilan game di layar)
const HUD=document.createElement('div');HUD.id='zmhud';HUD.innerHTML=`<style>#zmhud{position:absolute;inset:0;pointer-events:none;font-family:'Courier Prime',ui-monospace,monospace;color:#f2ead8;z-index:6}
#zmhud .top{position:absolute;top:4.2%;left:5%;right:5%;display:flex;justify-content:space-between;align-items:flex-start}
#zmhud .tag{background:rgba(0,0,0,.6);border:1px solid rgba(255,210,31,.5);border-radius:.5em;padding:.35em .6em;font-size:3.2cqw;font-weight:700;letter-spacing:.08em;color:#ffd21f}
#zmhud .res{display:flex;flex-direction:column;gap:.35em;align-items:flex-end}
#zmhud .r{background:rgba(0,0,0,.6);border-radius:.5em;padding:.3em .6em;font-size:3.1cqw;display:flex;gap:.5em;transform-origin:right center}
#zmhud .r b{color:#ffd21f;min-width:1.4em;text-align:right}
#zmhud .chips{position:absolute;top:72%;left:0;right:0;display:flex;justify-content:center;gap:5cqw;opacity:0}
#zmhud .chip{width:15cqw;height:15cqw;border-radius:3cqw;background:#ffd21f;color:#111;font:900 8cqw Poppins,sans-serif;display:flex;align-items:center;justify-content:center;box-shadow:0 .6cqw 0 #8a6a00}
</style><div class="top"><div class="tag">RUMAH #2 · PILIHAN KOMEN</div><div class="res"><div class="r" id="zmP">PELURU <b>9</b></div><div class="r" id="zmM">MAKAN <b>0</b></div><div class="r" id="zmO">OBAT <b>0</b></div></div></div>
<div class="chips"><div class="chip">1</div><div class="chip">2</div><div class="chip">3</div></div>`;
frame.style.containerType='inline-size';frame.appendChild(HUD);
const hudP=HUD.querySelector('#zmP'),hudM=HUD.querySelector('#zmM'),hudO=HUD.querySelector('#zmO'),hudC=HUD.querySelector('.chips');

//@@STORY
MUSIC_MODE='eerie';PRESET_B='night';
const PROPER=new Set(['bima']);const FIX={};
const t_hookEnd=A('pintunya');
const TZ={open:A('pintunya'),enter:A('bima',1),torch:A('senternya'),kursi:A('kursi'),foto:A('foto'),kabur:A('penghuninya'),c1:A('lemari',1),c2:A('lemari',2),tiga:A('tiga'),lumayan:A('lumayan'),lalu:A('lalu'),dari:A('dari'),diam:A('bima',2),jantung:A('jantungnya'),laci:A('di',3),ambil:A('ambil'),pintu:A('pintu'),natap:A('natap'),lari:A('lari'),shot:A('satu',2),tinggal:A('tinggal'),selamat:A('bima',3),tapi:A('tapi'),gerak:A('bergerak'),next:A('rumah',3)};
const S=[[0,'door'],[TZ.enter,'enter'],[TZ.kursi,'living'],[TZ.c1,'cup1'],[TZ.c2,'cup2'],[TZ.lalu,'sound'],[TZ.diam,'still'],[TZ.laci,'drawer'],[TZ.pintu,'door2'],[TZ.natap-.6,'eyes'],[TZ.lari,'run'],[TZ.selamat-.4,'escape'],[TZ.tapi,'cliff'],[TZ.next,'choose'],[END+5,'end']];
const HOST_SHOTS=[],FLASH_FWD=[],GLIDE={};
const DIPS=[[.0,'#000000',.6]],IRIS=[],WHIPS=[[TZ.lari+.15,1,.32]],FLASHES=[[TZ.shot,.12,.55]];
const IMPACTS=[[TZ.lari,.07],[TZ.shot,.09],[TZ.selamat-.35,.06]];
// ---- jalur kamera orang pertama (satu take): [t, posisi, arah pandang, fov, roll] ----
const PZ=(x,y,z)=>[x,y,z];
const KF=[
  [0,PZ(.25,1.62,9.2),PZ(0,1.45,5.5),50,0],
  [TZ.open+.9,PZ(.1,1.6,8.0),PZ(0,1.35,2),50,0],
  [TZ.enter+.8,PZ(0,1.6,6.6),PZ(-.2,1.25,0),52,0],
  [TZ.torch+.8,PZ(.05,1.58,5.2),PZ(-1.2,.9,1.5),52,-2],
  [TZ.kursi+.5,PZ(.4,1.55,4.3),PZ(1.8,.45,2.5),50,1],
  [TZ.foto+.5,PZ(-.2,1.45,3.7),PZ(-1.1,.05,2.9),48,0],
  [TZ.kabur+.6,PZ(-.6,1.56,2.6),PZ(-3.4,1.0,.2),52,-1],
  [TZ.c1+.5,PZ(-1.75,1.5,1.05),PZ(-3.2,.75,.7),50,0],
  [TZ.c2+.5,PZ(-1.75,1.5,-.25),PZ(-3.2,.7,-.7),50,0],
  [TZ.tiga+.4,PZ(-1.75,.95,-.65),PZ(-3.0,.42,-.75),44,0],
  [TZ.lalu,PZ(-1.8,1.2,-.55),PZ(-2.9,.5,-.75),46,0],
  [TZ.dari+.4,PZ(-1.8,1.55,-.5),PZ(0,1.45,-6),48,2],
  [TZ.jantung+.9,PZ(-1.55,1.52,-.85),PZ(0,1.5,-6),44,0],
  [TZ.laci+.5,PZ(.9,1.55,-1.6),PZ(3.2,.85,-2.4),50,-1],
  [TZ.ambil+.4,PZ(1.75,1.55,-1.95),PZ(3.0,DTOP,-2.4),46,0],
  [TZ.pintu+.5,PZ(1.5,1.55,-2.2),PZ(0,1.35,-6),48,0],
  [TZ.natap+.4,PZ(.7,1.55,-3.15),PZ(0,1.6,-6),40,0],
  [TZ.lari-.05,PZ(.6,1.55,-3.25),PZ(0,1.6,-6),38,0],
  [TZ.lari+.45,PZ(.4,1.5,-2.6),PZ(.2,1.45,4),62,-6],
  [TZ.shot-.15,PZ(.1,1.5,-.6),PZ(-.3,1.3,-5),58,4],
  [TZ.shot+.6,PZ(0,1.5,.8),PZ(.2,1.4,8),60,-3],
  [TZ.selamat-.45,PZ(0,1.55,6.9),PZ(0,1.5,12),58,0],
  [TZ.selamat+.2,PZ(.3,1.45,8.6),PZ(0,1.3,5),52,0],
  [TZ.tapi+1.4,PZ(.6,1.5,10.4),PZ(1.4,4.0,6),46,0],
  [TZ.next+.6,PZ(.2,2.0,17),PZ(.4,3.1,6),50,0],
  [END+3,PZ(.2,2.3,19),PZ(.4,3.1,6),50,0]];
const camAt=t=>CAM.keys(t,KF,false);
const walking=t=>{const a=camAt(t-.15).pos,b=camAt(t+.15).pos;return clamp(a.distanceTo(b)/.3/1.4)};
const INSIDE=['enter','living','cup1','cup2','sound','still','drawer','door2','eyes','run'];
function rig(t){
  const s=shotAt(t),lt=t-s.t0;const k=camAt(t),w=walking(t);
  let r={fov:k.fov,roll:k.roll||0,dof:0,focus:null,preset:1,pb:'night',creep:0,pos:k.pos,look:k.look,noBokeh:1};
  // langkah kaki (naik-turun) + napas + tangan gemetar
  r.pos=r.pos.clone().add(V(Math.sin(t*4.6)*.025*w,Math.abs(Math.sin(t*9.2))*.035*w+Math.sin(t*1.7)*.008,0));
  r.pos.add(CAM.hand(t,r.pos,r.look,['still','eyes'].includes(s.id)?.006:.004,3));
  if(t>TZ.jantung&&t<TZ.laci)r.pos.add(V(0,Math.max(0,Math.sin((t-TZ.jantung)*7.4))*.012,0));   // detak jantung
  if(t>TZ.lari-.1&&t<TZ.lari+.5)r.pos.add(CAM.shake(t,.05,1,6));
  if(t>TZ.shot&&t<TZ.shot+.25)r.pos.add(V(0,.05*(1-(t-TZ.shot)/.25),0));
  return {...r,shot:s};
}
const SUBJ={};const QA_OK={'*':[]};
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.wind(w,5,.5);S.dog(w+2.4,.25)}],[TZ.open,(S,w)=>S.creak(w,1.4)],[TZ.enter,(S,w)=>S.steps(w,6,.55,.5)],[TZ.torch,(S,w)=>S.click(w,.6)],
  [TZ.kabur+.3,(S,w)=>S.steps(w,4,.5,.45)],[TZ.c1,(S,w)=>S.creak(w+.2,.6)],[TZ.c2,(S,w)=>S.creak(w+.2,.7)],[TZ.tiga,(S,w)=>{S.click(w,.4);S.click(w+.25,.4);S.click(w+.5,.4)}],
  [TZ.lalu,(S,w)=>{S.thud(w+.3,.9);S.scrape(w+.9,1)}],[TZ.dari,(S,w)=>S.eerie(w,6,.7)],[TZ.jantung,(S,w)=>S.heartbeat(w,5,.8)],[TZ.laci,(S,w)=>S.steps(w,3,.5,.35)],[TZ.ambil,(S,w)=>S.scrape(w,.4)],
  [TZ.pintu,(S,w)=>S.creak(w+.4,1.6)],[TZ.natap,(S,w)=>{S.heartbeat(w-.4,3,1);S.growl(w+.5,.9)}],[TZ.lari,(S,w)=>{S.growl(w-.25,1.2);S.crash(w,.7);S.steps(w+.3,8,.26,.8,1)}],
  [TZ.shot,(S,w)=>S.gun(w,1,1)],[TZ.selamat-.35,(S,w)=>{S.thud(w,1.2);S.crash(w,.5)}],[TZ.tapi,(S,w)=>S.wind(w,6,.5)],[TZ.gerak,(S,w)=>S.growl(w,.35)],
];
function ambience(t){const s=shotAt(t).id;const inn=INSIDE.includes(s);return{engine:0,strain:0,beds:{room:inn?.35:0,night:inn?.15:.55,wind:inn?.1:.35,clock:['sound','still','drawer'].includes(s)?.3:0}}}
//@@UPDATE
  const shS=shotAt(t);hostDo(t,shS,false,'point',false);
  const inn=INSIDE.includes(sid);
  // cahaya: dalam rumah gelap total kecuali senter; di luar sedikit cahaya bulan
  sun.intensity=inn?0:.45;hemi.intensity=inn?.03:.3;rimL.intensity=inn?0:.2;moon.intensity=inn?0:70;slampL.intensity=30;
  if(room.userData.fill)room.userData.fill.intensity=0;if(room.userData.rim)room.userData.rim.intensity=0;
  {const R=LASTR,fw=R.look.clone().sub(R.pos).normalize(),rt=fw.clone().cross(V(0,1,0)).normalize();
   torch.position.copy(R.pos).addScaledVector(rt,.18).add(V(0,-.16,0));torch.target.position.copy(R.look).add(V(0,-.05,0));
   const on=t>TZ.torch-.4;let I=on?22:0;
   if(t>TZ.lari-.4&&t<TZ.lari+.7)I*=Math.sin(t*61)>.1?1:.08;          // senter berkedip saat diserang
   if(t>TZ.natap-.2&&t<TZ.lari-.4)I*=.85+.15*Math.sin(t*23);
   torch.intensity=I*clamp(R.pos.distanceTo(R.look)/3,.3,1);
   muzzle.position.copy(R.pos).addScaledVector(fw,.6);muzzle.intensity=t>TZ.shot&&t<TZ.shot+.1?22:0}
  // pintu depan: membuka saat 'pintunya', dibanting saat selamat
  {const op=smoother(seg(t,TZ.open+.1,TZ.open+1.6)),sl=smoother(seg(t,TZ.selamat-.6,TZ.selamat-.3));doorF.rotation.y=1.45*op*(1-sl)}
  // lemari: pintu dibuka satu per satu
  cup1.userData.door.rotation.y=-1.6*smoother(seg(t,TZ.c1+.1,TZ.c1+.8));cup2.userData.door.rotation.y=-1.6*smoother(seg(t,TZ.c2+.1,TZ.c2+.8));
  {const g=smoother(seg(t,TZ.tiga+.5,TZ.lumayan+.4));cans.forEach((c,i)=>{c.visible=g<.98;c.position.y=.32+Math.sin(g*Math.PI)*.18-g*.4;c.position.x=-RW/2+.55+g*.9})}
  // kotak obat di laci (laci terbuka ditandai kotak terangkat)
  {const g=smoother(seg(t,TZ.ambil+.1,TZ.ambil+.7));medkit.visible=g<1;medkit.position.set(RW/2-.5-g*.6,dTop()+.05+Math.sin(g*Math.PI)*.15-g*.5,-2.4)}
  // pintu belakang: sedikit terbuka; makin terbuka saat 'pintu'; didobrak saat 'lari'
  doorB.rotation.y=-(.3+.45*smoother(seg(t,TZ.pintu,TZ.pintu+1.8))+.75*smoother(seg(t,TZ.lari-.5,TZ.lari-.2)));
  // zombie: berdiri di gelap ambang pintu → menerjang → mengejar → terpental kena tembakan
  {const on=t>TZ.natap-1.1&&['door2','eyes','run'].includes(sid);zom.visible=on&&t>TZ.natap-.1;eyes.visible=on;
   if(on){let z=ZB+.3,x=.28;const L=smoother(seg(t,TZ.lari-.45,TZ.lari+.2));z=lerp(ZB+.3,-3.6,L);const ch=seg(t,TZ.lari+.2,TZ.shot);z=lerp(z,-2.4,ch);const hit=smoother(seg(t,TZ.shot,TZ.shot+.4));z-=hit*.8;
     putC(zom,x,z,{expr:'shock',armL:[.18,.1],armR:[.14,.06],fwdL:1.45,fwdR:1.35,handL:'open',handR:'open',look:0},t);zom.rotation.z=Math.sin(t*1.3)*.05-hit*.2;zom.rotation.x=hit*-.25;
     {const C3=zom.userData.c3,hp=(C3&&C3.head?C3.head:zom).getWorldPosition(V(0,0,0)),cd=camera.position.clone().sub(hp).setY(0).normalize();eyes.position.copy(hp).add(V(0,.25,0)).addScaledVector(cd,.17);eyes.lookAt(camera.position)}eyes.scale.setScalar(1+.15*Math.sin(t*9))}}
  // jendela atas: lampu redup + bayangan lewat ("masih ada yang bergerak")
  upWin.material.emissiveIntensity=t>TZ.tapi?.35+.08*Math.sin(t*17):0;upSil.visible=t>TZ.tapi+1&&t<TZ.next+1.5;upSil.position.x=1.25+.9*seg(t,TZ.tapi+1,TZ.next+1.5);
  // HUD
  {const pop=(el,t0)=>{const a=t-t0;el.style.transform=a>0&&a<.5?`scale(${1+.35*Math.sin(a/.5*Math.PI)})`:'none';el.style.background=a>0&&a<.8?'rgba(200,82,58,.85)':'rgba(0,0,0,.6)'};
   hudP.querySelector('b').textContent=t>TZ.shot?8:9;hudM.querySelector('b').textContent=t>TZ.tiga+.9?3:0;hudO.querySelector('b').textContent=t>TZ.ambil+.6?1:0;
   pop(hudP,TZ.shot);pop(hudM,TZ.tiga+.9);pop(hudO,TZ.ambil+.6);HUD.style.opacity=t<TZ.enter-.3?clamp((t-TZ.open)/.6):1;
   const ck=clamp((t-TZ.next-.3)/.5);hudC.style.opacity=ck;hudC.style.transform=`scale(${.8+.2*ck})`}
