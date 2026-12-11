// STANDAR 819: semua tokoh 3D (versi C), termasuk Opa
// 021 — Ekranoplan KM, the "Caspian Sea Monster" (1966–1980).
//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
window.OPA_KELUAR=true;   // penutup: setelah narasi selesai Opa berjalan keluar frame (bukan hilang)
window.GERAK_CC=true;   // gerak tokoh CozyClay (assets/gerak, tools/cozyclay): jalan, diam, transisi gestur, aksi — harus DI DALAM //@@SET
const NOTXT=()=>{const g=new THREE.Group();g.userData.noFit=1;return g}; /* [uji] teks dibuang demi layar bersih */
CINE={light:{sun:1.6,hemi:.5,fill:.85,el:[10,22],exp:1.1},bloom:{amt:.45,th:1},grade:{split:.5,warm:.5,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.6,cool:.4},flash:'#ffe2b0',noHookFlash:true};
ENVOPT={particles:'dust',birds:4,wind:1,indoor:[[-40,0,9]],clouds:false};
TOWN.forEach(o=>o.visible=false);
makeGround({kind:'sand',amp:.8,hill:14,pads:[[0,0,24],[-40,0,12]],tufts:400,rocks:80,seed:21});
// ---- Caspian Sea (SY=-200) with a shore strip for the size comparison ----
const SY=-200,SE=V(0,SY,0);const sea=makeSea({pos:SE,color:'#3a6a7e'});
/* pantai alami: pasir landai masuk ke laut (bukan pelat pasir datar bertepi lurus) */
const GY=SY+.5,SH=V(SE.x-10,GY,SE.z-78),DSP=V(SE.x+24,GY,SE.z-74),RD=V(SE.x-34,GY,SE.z-96);
makeGround({kind:'sand',y:GY,size:440,cx:SE.x,cz:SE.z-210,seaZ:SE.z-70,seaD:3.2,amp:.7,hill:0,pads:[[SH.x,SH.z,9],[DSP.x,DSP.z,6],[RD.x,RD.z,8]],tufts:260,rocks:40,seed:121,ridges:false});   /* punggung bukit melingkar ikut muncul di atas laut → dimatikan */
const km=PK.ekranoplan({scale:.25});scene.add(km);
km.updateMatrixWorld(true);const KMB=new THREE.Box3().setFromObject(km);   /* kotak lokal ekranoplan untuk CAM.fit (objek utuh) */
const kmPts=P=>{const e=new THREE.Euler(P.roll,P.yaw,0),o=[];for(const x of [KMB.min.x,KMB.max.x])for(const y of [KMB.min.y,KMB.max.y])for(const z of [KMB.min.z,KMB.max.z])o.push(V(x,y,z).applyEuler(e).add(P.p));return o};                       // 23 m on screen
const kmSat=PK.ekranoplan({scale:.25});kmSat.position.set(SE.x+30,SE.y+.05,SE.z-50);   /* mengapung di laut, bukan parkir di pasir */kmSat.rotation.y=.4;scene.add(kmSat);const jumbo=PK.jumboJet({scale:.25});jumbo.position.set(11.5-35.4*.25,0,13.5);kmSat.add(jumbo);jumbo.visible=false;
{kmSat.remove(jumbo);kmSat.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(kmSat);kmSat.add(jumbo);kmSat.updateMatrixWorld(true);var SATP=[];for(const x of [b.min.x,b.max.x])for(const y of [b.min.y,b.max.y])for(const z of [b.min.z,b.max.z])SATP.push(V(x,y,z));var LENB=new THREE.Box3().setFromObject(kmSat).expandByPoint(kmSat.localToWorld(V(-2,6.8,-10))),LENP=[];for(const x of [LENB.min.x,LENB.max.x])for(const y of [LENB.min.y,LENB.max.y])for(const z of [LENB.min.z,LENB.max.z])LENP.push(V(x,y,z))}   /* titik CAM.fit: foto satelit & banding jumbo */
/* buih & jejak ombak di sekitar ekranoplan foto satelit: dari atas terbaca MENGAPUNG di laut (bukan melayang di lantai biru) */
const satFoam=(()=>{const ry=kmSat.rotation.y;kmSat.rotation.y=0;kmSat.remove(jumbo);kmSat.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(kmSat);kmSat.add(jumbo);kmSat.rotation.y=ry;kmSat.updateMatrixWorld(true);
  const P=kmSat.position,x0=b.min.x-P.x,x1=b.max.x-P.x,L=x1-x0,X0=x0-L*1.25,X1=x1+L*.12,H=L*1.15,W=X1-X0,cw=1024,ch=Math.round(cw*H/W);
  const c=document.createElement('canvas');c.width=cw;c.height=ch;const g=c.getContext('2d'),R=rng(821),px=x=>(x-X0)/W*cw,pz=z=>(z+H/2)/H*ch,m=cw/W;
  g.fillStyle='#fff';g.strokeStyle='#fff';g.lineCap='round';
  const hw=L*.045;   /* setengah lebar lambung */
  for(let i=0;i<200;i++){const u=R(),x=lerp(x0,x1,u),side=R()<.5?-1:1,z=side*(hw+R()*L*.025);g.globalAlpha=.15+R()*.4;g.beginPath();g.ellipse(px(x),pz(z),(.6+R()*1.8)*m,(.25+R()*.6)*m,0,0,6.28);g.fill()}   /* buih menempel di lambung */
  const bow=x1-L*.02;for(const side of [-1,1])for(let i=0;i<300;i++){const D=L*.75,d=Math.pow(R(),1.3)*D,x=bow-d,z=side*(hw*1.15+d*Math.tan(.34))+(R()-.5)*L*.02*(1+2.5*d/D);g.globalAlpha=Math.pow(1-d/D,1.6)*(.12+R()*.4);g.beginPath();g.ellipse(px(x),pz(z),(.25+R()*.9)*m,(.15+R()*.35)*m,-side*.34+(R()-.5)*.8,0,6.28);g.fill()}   /* gelombang V (Kelvin) dari haluan */
  for(let i=0;i<360;i++){const D=L*.6,d=Math.pow(R(),1.4)*D,x=x0-d+L*.08,sp=hw*1.3+d*.16,z=(R()-.5)*2*sp;g.globalAlpha=Math.pow(1-d/D,1.8)*(.1+R()*.45);g.beginPath();g.ellipse(px(x),pz(z),(.4+R()*1.4)*m,(.25+R()*.6)*m,(R()-.5)*1.2,0,6.28);g.fill()}   /* air teraduk di belakang ekor */
  const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;
  const f=new THREE.Mesh(new THREE.PlaneGeometry(W,H).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,opacity:.75,fog:false}));
  f.geometry.translate((X0+X1)/2,0,0);f.position.set(P.x,SE.y+.5,P.z);f.rotation.y=ry;f.renderOrder=2;scene.add(f);return f})();
kmSat.traverse(o=>{if(o.isMesh)o.castShadow=false});   /* bayangan panjang di air bikin kesan melayang */

const FX=fxPool(70);
// ---- CIA photo room (x=-40) ----
const RM=V(-40,0,0);makeRoom({pos:RM,w:12,d:10,h:4.2,wall:'#b9c0b4',wains:'#4a5048',floor:'#5a5048',lampCol:'#fff4dc',kit:'mr-021-0'});
const dsk=PK.desk({wood:'#4a3a2c'});dsk.scale.setScalar(1.3);dsk.position.set(RM.x,0,RM.z-1.6);scene.add(dsk);
const an=[char3D('suit',1.84),char3D('scholar',1.8),char3D('engineer',1.8)];an.forEach(c=>scene.add(c));
const drawPhoto=(g,s)=>{g.fillStyle='#9a9a94';g.fillRect(0,0,700,520);const r=rng(5);for(let i=0;i<3000;i++){const v=110+r()*90|0;g.fillStyle=`rgb(${v},${v},${v-4})`;g.fillRect(r()*700,r()*520,3,3)}
  g.fillStyle='#585856';g.fillRect(0,330,700,190);g.save();g.translate(360,230);g.rotate(-.3);g.fillStyle='#e8e8e2';g.fillRect(-190,-14,380,28);g.fillRect(-40,-70,70,140);g.fillRect(-200,-46,40,92);g.fillRect(120,-30,40,60);g.restore();
  g.strokeStyle='#c0302f';g.lineWidth=8;g.beginPath();g.ellipse(360,230,240,110,-.3,0,7);g.stroke();g.fillStyle='#c0302f';g.font='900 64px Poppins, Arial';g.fillText('???',40,90);g.fillStyle='#1b1519';g.font='800 30px Poppins, Arial';g.fillText('KASPIA · 1967',430,500)};const photo=cardMesh(700,520,1.1,drawPhoto);
photo.visible=false;scene.add(photo);
// benda pegangan (STANDAR 819): kaca pembesar (analis), cetakan foto (dibolak-balik), gulungan cetak biru (perancang)
const mag=new THREE.Group();mag.name='held-mag';{const brass=new THREE.MeshStandardMaterial({color:'#9a7a34',roughness:.4,metalness:.3});
  mag.add(mesh(new THREE.TorusGeometry(.085,.013,8,28),brass,false,false));
  mag.add(new THREE.Mesh(new THREE.CircleGeometry(.083,28),new THREE.MeshStandardMaterial({color:'#d6ecff',transparent:true,opacity:.4,roughness:.05,side:THREE.DoubleSide})));
  mag.add(mesh(new THREE.CylinderGeometry(.015,.018,.17,8).translate(0,-.17,0),new THREE.MeshStandardMaterial({color:'#2a1c14',roughness:.6}),false,false))}
mag.visible=false;scene.add(mag);
const print=cardMesh(700,520,.34,drawPhoto);print.geometry.translate(0,-.17,0);print.name='held-print';print.userData.held=1;print.visible=false;scene.add(print);
const roll=new THREE.Group();roll.name='held-roll';{const bp=new THREE.MeshStandardMaterial({color:'#2f5f9e',roughness:.7}),wt=new THREE.MeshStandardMaterial({color:'#e9eef5',roughness:.6});
  roll.add(mesh(new THREE.CylinderGeometry(.045,.045,.62,12),bp,false,false));[-.31,.31].forEach(y=>roll.add(mesh(new THREE.CylinderGeometry(.047,.047,.02,12).translate(0,y,0),wt,false,false)))}
roll.visible=false;scene.add(roll);
// ---- cards ----
const geCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const radarCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const surfCard=new THREE.Group(); /* [uji] kartu tak terpakai */
Object.assign(Y,{y67:NOTXT(),m92:makeYear('92 M'),ekr:NOTXT(),t544:makeYear('544 TON'),mon:makeYear('MONSTER LAUT KASPIA'),y80:NOTXT(),cus:NOTXT(),few:NOTXT(),under:NOTXT()});
makeMist([{c:V(0,SY,-180),r:[260,50],n:26,s:[40,80],y:[1,8],op:.3,drift:1.5},{c:V(0,SY,40),r:[140,12],n:12,s:[12,22],y:[.3,2.5],op:.14},{c:V(0,SY,-60),r:[380,300],n:24,s:[60,120],y:[70,110],op:.45,drift:3}],{seed:21});
// ---- shore spot for Opa (Caspian beach) + coastal radar ----
const rdm=PK.radome();rdm.scale.setScalar(.7);rdm.position.copy(RD);   /* di darat, jauh dari ekranoplan (dulu menimpa badannya) */scene.add(rdm);
const rBeam=mesh(new THREE.CylinderGeometry(.15,2.2,1,24,1,true).translate(0,.5,0),new THREE.MeshBasicMaterial({color:'#7dffaa',transparent:true,opacity:.2,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}),false,false);rBeam.layers.set(L_FX);scene.add(rBeam);rBeam.visible=false;
// ---- ground-effect diagram under the real wing: compressed-air cushion + arrows + height bar ----
const cush=mesh(new THREE.BoxGeometry(14,1,10),new THREE.MeshBasicMaterial({color:'#8fd8ff',transparent:true,opacity:.22,depthWrite:false,toneMapped:false}),false,false);cush.layers.set(L_FX);scene.add(cush);cush.visible=false;
const arM=new THREE.MeshBasicMaterial({color:'#ffd21f',toneMapped:false});const ARR=[...Array(10)].map(()=>{const g=new THREE.Group();g.add(new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,.8,8).translate(0,.4,0),arM));g.add(new THREE.Mesh(new THREE.ConeGeometry(.2,.35,10).translate(0,.95,0),arM));g.traverse(o=>o.layers.set(L_FX));scene.add(g);g.visible=false;return g});
const hBar=new THREE.Group();{const w=new THREE.MeshBasicMaterial({color:'#ffffff',toneMapped:false});hBar.add(new THREE.Mesh(new THREE.BoxGeometry(.08,1,.08).translate(0,.5,0),w));[0,1].forEach(y=>hBar.add(new THREE.Mesh(new THREE.BoxGeometry(.6,.08,.08).translate(0,y,0),w)));hBar.traverse(o=>o.layers.set(L_FX));scene.add(hBar);hBar.visible=false}
// ---- analogy: a surfboard the size of a football field, skimming as fast as a plane — Opa rides it ----
const BLEN=26,board=new THREE.Group();{const sh=new THREE.Shape();const N=40;for(let i=0;i<=N;i++){const a=i/N*Math.PI*2,x=Math.cos(a)*BLEN/2,z=Math.sin(a)*3.6*(x>0?Math.pow(1-x/(BLEN/2),.55):1);i?sh.lineTo(x,z):sh.moveTo(x,z)}
 const geo=new THREE.ExtrudeGeometry(sh,{depth:.5,bevelEnabled:true,bevelSize:.2,bevelThickness:.15,bevelSegments:2});geo.rotateX(Math.PI/2);
 const c=document.createElement('canvas');c.width=1024;c.height=300;const g=c.getContext('2d');g.fillStyle='#3f8a3c';g.fillRect(0,0,1024,300);for(let i=0;i<10;i++){g.fillStyle=i%2?'#468f42':'#3a823a';g.fillRect(i*102,0,102,300)}
 g.strokeStyle='#f4f1ea';g.lineWidth=6;g.strokeRect(120,40,784,220);g.beginPath();g.moveTo(512,40);g.lineTo(512,260);g.stroke();g.beginPath();g.arc(512,150,50,0,7);g.stroke();g.strokeRect(120,95,90,110);g.strokeRect(814,95,90,110);
 const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;geo.computeBoundingBox();const bb=geo.boundingBox,uv=geo.attributes.uv,ps=geo.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(ps.getX(i)-bb.min.x)/(bb.max.x-bb.min.x),(ps.getZ(i)-bb.min.z)/(bb.max.z-bb.min.z));
 const bm=mesh(geo,[new THREE.MeshStandardMaterial({map:tx,roughness:.7}),new THREE.MeshStandardMaterial({color:'#f2efe6',roughness:.5})]);bm.position.y=.65;board.add(bm);
 board.add(mesh(new THREE.BoxGeometry(BLEN*.8,.12,.3).translate(-1,.03,0),new THREE.MeshStandardMaterial({color:'#c8452e',roughness:.5})))}
scene.add(board);board.visible=false;
const bP=t=>V(SE.x-40+(t-A('bayangkan'))*24,SE.y+.25,SE.z+10);

//@@STORY
MUSIC_MODE='spy';PRESET_B='sea';
const PROPER=new Set(['soviet','cia','laut','kaspia','rostislav','alekseyev','km','monster','barat']);
const FIX={'aleksiyef':'Alekseyev','aleksiyef.':'Alekseyev.','si':'CIA','ai':'','ei':'','ka':'KM','em':''};
const t_hookEnd=A('tahun',1);
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "Soviet membangun monster..." → 'monster' = km | flash-forward | jet,splash,rumble | O(K,[-62,1.8,30],[-46,1.4,24],[4,3,0]) fov46 | km | 0.94s
// h2 | "bukan kapal, bukan" → 'kapal' = km | cerita | jet,whoosh | O(K,[34,.6,5],[16,.6,3],[0,2.2,0]) fov50 | km | 2.33s
// h3 | "pesawat." → Opa | opa | pop |  | Opa | -
// sat | "Tahun 1967, CIA" → '1967' = kmSat | cerita | timpani,radio | O(kmSat.position,[0,60,1],[0,52,1],[0,0,0]) fov36 | kmSat | 5.76s
// sat2 | "menerima foto satelit Laut Kaspia." → 'kaspia' = kmSat | cut | shutter | O(kmSat.position,[0,30,1],[0,26,1],[0,0,0]) fov36 | kmSat | 7.58s
// room | "Di sana ada benda raksasa yang membingungkan." → 'raksasa' = photo | cerita | paper,hum,thud |  | photo | 9.48s
// len | "Panjangnya sekitar sembilan puluh dua meter," → 'sembilan' = kmSat | cerita | pop | O(kmSat.position,[10,6,34],[4,6.6,30],[-2,2,-6]) fov48 | kmSat | 12.33s
// len2 | "lebih panjang dari pesawat jumbo." → 'jumbo' = kmSat | glide | jet | O(kmSat.position,[-14,8,30],[-10,8,26],[0,2,-4]) fov48 | kmSat | 15.50s
// wing | "Tapi sayapnya terlalu pendek untuk" → 'sayapnya' = km | cerita | squawk | O(K,[14,1,36],[6,.9,31],[0,2.2,0]) fov42 | km | 16.52s
// wing2 | "terbang tinggi." → 'tinggi' = km | glide | - | O(K,[2,4,14],[1,3.6,12],[0,2.4,0]) fov44 | km | 18.65s
// name | "Benda itu bernama ekranoplan," → 'ekranoplan' = km | cerita | timpani,horn | O(K,[40,1.2,40],[26,1.1,44],[0,2.6,0]) fov44 | km | 20.46s
// design | "rancangan Rostislav Alekseyev." → 'rostislav' = an[2] | cerita | - | O(kmSat.position,[-6,1.8,14],[-5,1.8,12],[-1,1.6 fov42 | an[2] | 21.73s
// secret | "Rahasianya: efek darat." → Opa | opa | pop |  | Opa | -
// skim | "Saat melaju mepet permukaan air," → 'melaju' = km | cerita | jet,waves | O(K,[6,.5,44],[-4,.5,38],[0,2.2,0]) fov40 | km | 25.41s
// skim2 | "hanya beberapa meter di atasnya," → 'atasnya' = km | glide | - | O(K,[10,.35,14],[8,.35,12],[0,.8,0]) fov42 | km | 28.53s
// cushion | "udara di bawah sayap tertekan dan" → 'tertekan' = km | cerita | - | V(lerp(17,14,sp),.75,lerp(7,5.5,sp))) fov40 | km | 30.41s
// cushion2 | "menjadi bantalan." → 'bantalan' = km | glide | whoosh | V(lerp(10,8,sp),.5,lerp(-8,-6.5,sp))) fov40 | km | 31.61s
// wing3 | "Jadi sayap pendek pun cukup." → 'cukup' = km | cerita | - | O(K,[-8,6,18],[-6,5.6,16],[0,2,0]) fov44 | km | 33.78s
// ton | "Bobotnya sampai lima ratus" → 'ratus' = km | cerita | rumble | O(K,[-16,12,24],[-10,10,21],[0,1,0]) fov46 | km | 35.69s
// ton2 | "empat puluh empat ton." → 'ton' = km | glide | thud | O(K,[20,3,14],[17,3,12],[0,1.5,0]) fov44 | km | 37.10s
// fast | "Larinya ratusan kilometer per jam, dan" → 'kilometer' = km | cerita | jet,whoosh | O(K,[-34,2,12],[-46,2.2,14],[0,1,0]) fov48 | km | 38.61s
// radar | "karena serendah itu, sulit" → 'serendah' = km | cerita | - | V(lerp(-6,-2,sp),5,30)) fov46 | km | 40.49s
// radar2 | "ditangkap radar. Dari" → 'radar' = km | glide | ping,beep | V(-14,3,10)) fov44 | km | 42.28s
// km | "huruf KM di badannya, " → 'huruf' = km | cerita | shutter | O(K,[3.5,.6,5],[3.6,.6,4.2],[3.5,.5,0]) fov36 | km | 43.30s
// km2 | "analis CIA menjulukinya:" → 'analis' = km | glide | - | km + mundur (1.6,.7,3.2) fov38 | km | -
// monster | "Monster Laut Kaspia." → 'kaspia' = km | cerita | timpani,growl | O(K,[16,12,32],[22,13,36],[0,1,0]) fov48 | km | 47.17s
// confused | "Untungnya bagi Soviet, Barat bertahun-tahun" → 'barat' = an[0],an[1] | cerita | paper,crowd | O(RM,[.6,1.2,8.2],[.3,1.25,7.2],[.1,1.6,-1.4]) fov48 | an[0],an[1] | 49.32s
// confused2 | "bingung menebak fungsinya." → 'fungsinya' = an[0] | glide | - | O(RM,[-2.1,1.5,3.9],[-1.9,1.5,3.5],[-1.2,1.45,-. fov40 | an[0] | 51.28s
// sial | "Sialnya..." → Opa | opa | whoosh |  | Opa | -
// turn | "tahun 1980 pilotnya salah" → 'pilotnya' = km | cerita | - | O(K,[-22,4,18],[-16,3.6,16],[0,1,0]) fov44 | km | 54.84s
// turn2 | "perhitungan saat berbelok." → 'berbelok' = km | glide | jet,creak | O(K,[14,3,16],[11,3,14],[0,1,0]) fov44 | km | 56.62s
// crash | "Monster itu jatuh ke laut," → 'jatuh' = km | cerita | crash,splashBig,boom | O(K,[-24,4,22],[-27,4.4,25],[2,.4,0]) fov48 | km | 58.16s
// crash2 | "dan tidak pernah diangkat." → 'diangkat' = km | glide | bubbles,underwater | O(K,[30,6,30],[32,6.4,32],[0,.4,0]) fov46 | km | 60.22s
// game1 | "Bayangkan papan selancar seukuran lapangan" → Opa | opa | pop | P(t) fov44 | Opa | -
// game1b | "bola... yang" → Opa | opa · glide | - | P(t) fov44 | Opa | -
// game2 | "melaju secepat pesawat." → Opa | opa | whoosh,jet | P(t) | Opa | -
// final1 | "Karena kadang, monster paling seram..." → Opa | opa · glide | - |  | Opa | -
// final2 | "justru terbang paling rendah." → Opa | opa | pop | B(s.id)] | Opa | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[[0,'h1'],[A('bukan',1),'h2'],[A('pesawat',1),'h3'],
  [A('tahun',1),'sat'],[A('menerima'),'sat2'],[A('di',1),'room'],[A('panjangnya'),'len'],[A('lebih',1),'len2'],[A('tapi'),'wing'],[A('terbang',1),'wing2'],[A('benda',2),'name'],[A('rancangan'),'design'],
  [A('rahasianya'),'secret'],[A('saat',1),'skim'],[A('hanya'),'skim2'],[A('udara'),'cushion'],[A('menjadi'),'cushion2'],[A('jadi'),'wing3'],[A('bobotnya'),'ton'],[A('empat',1),'ton2'],[A('larinya'),'fast'],[A('karena',1),'radar'],[A('ditangkap'),'radar2'],
  [A('huruf'),'km'],[A('analis'),'km2'],[A('monster',2),'monster'],[A('untungnya'),'confused'],[A('bingung'),'confused2'],[A('sialnya'),'sial'],[A('tahun',2),'turn'],[A('perhitungan'),'turn2'],[A('monster',3),'crash'],[A('dan',3),'crash2'],
  [A('bayangkan'),'game1'],[A('bola'),'game1b'],[A('melaju',2),'game2'],[A('karena',2),'final1'],[A('justru'),'final2'],[END+5,'end']];
// [921] sub-shot → set asal
const BASE={km2:'km',sat2:'sat',len2:'len',wing2:'wing',skim2:'skim',cushion2:'cushion',wing3:'wing',ton2:'ton',radar2:'radar',confused2:'confused',turn2:'turn',crash2:'crash',game1b:'game1'},B=id=>BASE[id]||id;
const HOST_SHOTS=['h3','secret','sial','game1','game1b','game2','final1','final2'];
const FLASH_FWD=['h1']; // hook = klimaks: si monster melesat mepet laut
const GLIDE={km2:.6,len2:.7,wing2:.6,skim2:.6,cushion2:.6,ton2:.7,radar2:.6,confused2:.6,turn2:.7,crash2:.7,game1b:.6};
CAP_HIDE.push([A('sembilan'),A('meter',1,true)],[A('lima'),A('ton',1,true)],[A('monster',2),A('kaspia',2,true)]);
const DIPS=[[A('tahun',1),'#0b0d14',.25]];
const IRIS=[[A('bayangkan'),.5],[A('karena',2),.5]];
const WHIPS=[[A('rahasianya'),1,.36]];
const FLASHES=[[A('monster',3)+.5,.2,.25]];
const IMPACTS=[[.05,.05],[A('pesawat',1),.06],[A('raksasa'),.04],[A('ton'),.06],[A('radar'),.04],[A('jatuh'),.09]];
const grp0=t=>{let i=0;for(let k=0;k<S.length;k++)if(t>=S[k][0])i=k;const b=B(S[i][1]);while(i>0&&B(S[i-1][1])===b)i--;return S[i][0]};   /* awal kelompok shot: lintasan mengalir, tanpa teleport */
const kmP=(t,id)=>{id=B(id);const sp=id==='fast'||id==='h1'?28:16;const x=SE.x-40+(t-grp0(t))*sp;let y=SE.y+1.6,yaw=0,roll=0;
  if(id==='turn'){roll=-clamp((t-A('berbelok')+.6)/1.2)*.35;yaw=clamp((t-A('berbelok')+.6)/1.2)*.25}
  if(id==='crash'){const k=clamp((t-A('monster',3))/2.2);roll=-.35-k*.5;y=SE.y+1.6-k*k*3.2;yaw=.25+k*.4}
  return{p:V(x,y,SE.z),yaw,roll}};
// Opa on the Caspian beach (no more empty desert): camera c→c1, look l relative to SH
const HS={h3:{c:[-1.5,1.5,-6.4],c1:[-1.2,1.5,-5.7],l:[1.7,1.9,6],fov:44,roll:3},secret:{c:[1.7,1.6,-6.2],c1:[1.4,1.6,-5.5],l:[-1.7,1.9,6],fov:44,roll:-3},
  sial:{c:[-1.3,1.6,-5.6],c1:[-1.1,1.6,-5.1],l:[1.5,2.0,6],fov:42,roll:-3},final1:{c:[1.6,1.65,-6.0],c1:[1.35,1.7,-5.4],l:[-1.5,2.0,6],fov:42,roll:2},final2:{c:[.5,1.85,-3.3],c1:[.45,1.85,-2.9],l:[-.35,1.95,4],fov:36,roll:0}};   /* camera on the sand, Opa in front, the sea (and the ekranoplan) behind him */
const SL=a=>V(SH.x+a[0],SH.y+a[1],SH.z+a[2]);
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'sea',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};
  const K=kmP(t,s.id).p;
  const FIT=(d0,d1,fov,fill,ly=1,minY)=>{const P=kmP(t,s.id),lk=P.p.clone().add(V(0,ly,0));r.pos=CAM.fit(kmPts(P),lk,d0.clone().lerp(d1,sp),fov,fill);if(minY!=null)r.pos.y=Math.max(r.pos.y,SE.y+minY);r.look=lk;r.fov=fov};   /* objek utuh di frame 9:16 */
  switch(B(s.id)){
    case 'h1': O(K,[-62,1.8,30],[-46,1.4,24],[4,3,0]);r.pos.add(CAM.shake(t,.08,1.3,6));r.fill=1.4;r.fov=46;r.creep=0;r.roll=4-lt*2;break;
    case 'h2': O(K,[34,.6,5],[16,.6,3],[0,2.2,0]);r.pos.add(CAM.shake(t,.1,1.6,7));r.fill=1.4;r.fov=50;r.roll=-5;r.creep=0;break;
    case 'sat': {const c=kmSat.position.clone();r.pos=CAM.fit(SATP,c,V(.02,1,.12).lerp(V(.02,1,.08),sp),36,lerp(.62,.7,sp));r.look=c;r.pb='day';r.fov=36;r.creep=0}break;   /* foto satelit: ekranoplan utuh dari atas */
    case 'room': case 'confused': if(B(s.id)==='room')O(RM,[.35,2.5,2.3],[.25,2.45,1.95],[.02,1.15,-1.8]);else O(RM,[.5,2.1,3.5],[.4,2.05,3.1],[.15,1.3,-1.6]);r.preset=.45;r.pb='golden';r.fill=1.5;r.fov=B(s.id)==='room'?46:48;r.roll=B(s.id)==='confused'?-4:0;break;   /* lebih dekat: foto & analis terbaca */
    case 'len': {const lk=kmSat.position.clone().add(V(0,2.5,0)),pts=kmPts({p:kmSat.position,yaw:kmSat.rotation.y,roll:0}).concat([kmSat.position.clone().add(V(0,10.5,0))]);r.pos=CAM.fit(pts,lk,V(.3,.2,1).lerp(V(.1,.22,1),sp),48,.82);r.look=lk;r.pb='day';r.fov=48;r.creep=0}break;   /* ekranoplan utuh + label 92 M */
    case 'wing': FIT(V(1,.5,.95),V(.8,.42,1.05),40,.8);r.creep=0;r.noBokeh=1;break;   /* 3/4 depan-atas: sayap pendek vs badan panjang terbaca */
    case 'name': FIT(V(.9,.14,1),V(.6,.12,1.1),44,.82);r.roll=3;r.creep=0;break;
    case 'design': r.pos=P3(DSP.clone().add(V(-1.9,2.3,-5.2)).toArray(),DSP.clone().add(V(-1.7,2.25,-4.6)).toArray(),sp);r.look=DSP.clone().add(V(.6,1.0,4));r.pb='day';r.fov=44;break;   /* perancang di pasir, ekranoplan mengapung di belakangnya */
    case 'skim': FIT(V(1,.03,.5),V(1,.03,.66),40,.86,1,.45);r.pos.add(CAM.shake(t,.05,1.2,5));r.fill=1.4;r.fov=40;r.creep=0;r.roll=Math.sin(t*20)*.4;break;
    case 'ton': O(K,[-16,12,24],[-10,10,21],[0,1,0]);r.fov=46;r.creep=0;break;
    case 'fast': O(K,[-34,2,12],[-46,2.2,14],[0,1,0]);r.fov=48;r.creep=0;r.roll=Math.sin(t*30)*.6;break;
    case 'km': {const P=kmP(t,s.id),dc=V(2,.8,.9).applyEuler(new THREE.Euler(P.roll,P.yaw,0)).add(P.p);r.pos=dc.clone().add(V(lerp(-1.4,1.2,sp),-.15,lerp(9.5,8,sp)));r.look=dc.clone().add(V(0,-.5,0));r.fov=36;r.creep=0;r.focus=dc.clone()}break;   /* huruf KM di badan benar-benar di frame */
    case 'monster': O(K,[16,12,32],[22,13,36],[0,1,0]);r.pb='golden';r.fov=48;r.creep=0;break;
    case 'turn': FIT(V(-1,.35,.9),V(-.8,.3,1),44,.8);r.pb='golden';r.creep=0;break;
    case 'crash': O(K,[-24,4,22],[-27,4.4,25],[2,.4,0]);r.pb='storm';r.fov=48;r.creep=0;break;
    case 'h3': case 'secret': case 'sial': case 'final1': case 'final2': {const h=HS[B(s.id)];r.pos=P3(SL(h.c).toArray(),SL(h.c1).toArray(),sp);r.look=SL(h.l);r.fov=h.fov;r.roll=h.roll;r.creep=.0012;r.focus=SH.clone().add(V(0,1.6,0));r.fstop=2.2}break;
    case 'cushion': {const k=K;r.pos=k.clone().add(V(lerp(17,14,sp),.75,lerp(7,5.5,sp)));r.look=k.clone().add(V(-1,.55,0));r.fov=40;r.roll=-2;r.creep=0;r.noBokeh=1}break;   /* low, bow-quartering: the gap under the wing */
    case 'radar': {r.pos=K.clone().add(V(lerp(-6,-2,sp),5,30));r.look=K.clone().add(V(2,5,-14));r.fov=46;r.creep=0;r.noBokeh=1;r.roll=-2}break;   /* radar dome in the foreground, its beam sweeps over the low monster */
    case 'game1': {const b=bP(t);r.pos=b.clone().add(V(lerp(-20,-12,sp),lerp(16,12,sp),lerp(22,18,sp)));r.look=b.clone().add(V(2,1,0));r.fov=44;r.creep=0;r.noBokeh=1}break;
    case 'game2': {const b=bP(t);r.pos=b.clone().add(V(lerp(18,10,sp),1.4,lerp(9,8,sp))).add(CAM.shake(t,.08,1.5,4));r.look=b.clone().add(V(2,1.9,0));   /* Opa tetap di frame */r.fov=lerp(50,42,sp);r.roll=-4;r.creep=0;r.noBokeh=1}break;
    default: hostCam(r,O,['secret','cushion','radar','game1','game2'].includes(s.id));r.pb='day';
  }
  switch(s.id){ // [921] sudut kamera sub-shot
    case 'sat2': {const c=kmSat.position.clone();r.pos=CAM.fit(SATP,c,V(.38,1,-.06).lerp(V(.34,1,-.04),sp),36,lerp(.84,.9,sp));r.look=c;r.fov=36}break;
    case 'len2': {const c=LENB.getCenter(V());r.pos=CAM.fit(LENP,c,V(-.3,1,.3).lerp(V(-.26,1,.26),sp),48,.86);r.look=c;r.fov=48;r.noBokeh=1}break;   /* ekranoplan + jumbo utuh */
    case 'wing2': FIT(V(-1,.06,.7),V(-.9,.05,.8),46,.72,1.4,.5);r.noBokeh=1;break;   /* rendah dari belakang: langit kosong di atasnya */
    case 'skim2': r.pos=K.clone().add(V(lerp(-22,-18,sp),.4,lerp(13,11,sp)));r.look=K.clone().add(V(1,.8,0));r.fov=40;r.noBokeh=1;break;   /* celah lambung–air terbaca */
    case 'cushion2': r.pos=K.clone().add(V(lerp(-17,-14,sp),.55,lerp(11,9.5,sp)));   /* sisi terang (dulu frame gelap) */r.look=K.clone().add(V(-1,.55,0));r.fov=40;r.noBokeh=1;break;
    case 'km2': r.pos.add(V(1.6,.7,3.2));r.fov=38;break;   /* [021] mundur sedikit: huruf KM + badan panjang, analis menjuluki */
    case 'wing3': FIT(V(-.55,.55,1),V(-.4,.5,1),44,.8);break;
    case 'ton2': O(K,[20,3,14],[17,3,12],[0,1.5,0]);r.fov=44;break;
    case 'radar2': r.pos=K.clone().add(V(lerp(16,13,sp),4.5,lerp(30,27,sp)));r.look=K.clone().lerp(RD,.22).add(V(0,2.5,0));   /* kubah radar ikut di frame: sinar punya asal */r.fov=44;break;
    case 'confused2': O(RM,[.15,1.75,.6],[.05,1.75,.3],[-.58,1.42,-2.42]);r.fov=42;break;   /* analis pindah ke sisi meja; badan 3D lebih lebar */
    case 'turn2': FIT(V(1,.28,.8),V(1,.25,.95),44,.78);break;
    case 'crash2': O(K,[30,6,30],[32,6.4,32],[0,.4,0]);r.fov=46;break;
    case 'game1b': {const b=bP(t);r.pos=b.clone().add(V(lerp(-10,-6,sp),4,lerp(12,9,sp)));r.look=b.clone().add(V(1,1,0));r.fov=44}break;
  }
  r.pos.add(CAM.hand(t,r.pos,r.look,.003,s.i));
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}

// Narasi → Layar (STANDAR 001)
const SUBJ={
  h1:{say:'monster',at:subjBox(km)}, h2:{say:'kapal',at:subjBox(km)}, sat:{say:'1967',at:subjBox(kmSat)}, sat2:{say:'kaspia',at:subjBox(kmSat)}, room:{say:'raksasa',at:subjBox(photo)},
  len:{say:'sembilan',at:subjBox(kmSat)}, len2:{say:'jumbo',at:subjBox(kmSat)}, wing:{say:'sayapnya',at:subjBox(km)}, wing2:{say:'tinggi',at:subjBox(km)}, name:{say:'ekranoplan',at:subjBox(km)}, design:{say:'rostislav',at:subjBox(an[2])},
  skim:{say:'melaju',at:subjBox(km)}, skim2:{say:'atasnya',at:subjBox(km)}, cushion:{say:'tertekan',at:subjBox(km)}, cushion2:{say:'bantalan',at:subjBox(km)}, wing3:{say:'cukup',at:subjBox(km)},
  ton:{say:'ratus',at:subjBox(km)}, ton2:{say:'ton',at:subjBox(km)}, fast:{say:'kilometer',at:subjBox(km)}, radar:{say:'serendah',at:subjBox(km)}, radar2:{say:'radar',at:subjBox(km)},
  km:{say:'huruf',at:subjBox(km)}, km2:{say:'analis',at:subjBox(km)}, monster:{say:'kaspia',n:2,at:subjBox(km)}, confused:{say:'barat',at:subjBox(an[0],an[1])}, confused2:{say:'fungsinya',at:subjBox(an[0])},
  turn:{say:'pilotnya',at:subjBox(km)}, turn2:{say:'berbelok',at:subjBox(km)}, crash:{say:'jatuh',at:subjBox(km)}, crash2:{say:'diangkat',at:subjBox(km)},
};
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.jet(w,2.4,1);S.splash(w+.4,.6);S.rumble(w,2.6,.8)}],[A('bukan',1),(S,w)=>{S.jet(w,1.4);S.whoosh(w+.3)}],[A('pesawat',1),(S,w)=>S.pop(w+.3)],
  [A('tahun',1),(S,w)=>{S.timpani(w);S.radio(w+.3,.8,.6)}],[A('satelit'),(S,w)=>S.shutter(w)],[A('di',1),(S,w)=>{S.paper(w,.5);S.hum(w,2,.5)}],[A('raksasa'),(S,w)=>S.thud(w,.7)],
  [A('panjangnya'),(S,w)=>S.pop(w)],[A('jumbo'),(S,w)=>S.jet(w,1.2,.5)],[A('pendek'),(S,w)=>S.squawk(w,.5)],[A('ekranoplan'),(S,w)=>{S.timpani(w);S.horn(w+.2,1.2,.5)}],
  [A('rahasianya'),(S,w)=>S.pop(w)],[A('saat',1),(S,w)=>{S.jet(w,2.2,.8);S.waves(w,2.4,.8)}],[A('bantalan'),(S,w)=>S.whoosh(w)],[A('bobotnya'),(S,w)=>S.rumble(w,1.6,.8)],[A('ton'),(S,w)=>S.thud(w,1)],
  [A('larinya'),(S,w)=>{S.jet(w,1.8,1.1);S.whoosh(w+.6)}],[A('radar'),(S,w)=>{S.ping(w,.7);S.beep(w+.6,900,.4)}],[A('huruf'),(S,w)=>S.shutter(w)],[A('monster',2),(S,w)=>{S.timpani(w);S.growl(w+.3,.7)}],
  [A('untungnya'),(S,w)=>{S.paper(w,.4);S.crowd(w+.3,1.4,.4)}],[A('sialnya'),(S,w)=>S.whoosh(w)],[A('berbelok'),(S,w)=>{S.jet(w,1.6,.8);S.creak(w+.5,.6)}],
  [A('monster',3),(S,w)=>{S.crash(w+.4,1);S.splashBig(w+.6,1);S.boom(w+.8,.6,.4)}],[A('diangkat'),(S,w)=>{S.bubbles(w,10,.7);S.underwater(w,2,.6)}],
  [A('bayangkan'),(S,w)=>S.pop(w)],[A('melaju',2),(S,w)=>{S.whoosh(w);S.jet(w+.2,1,.5)}],[A('karena',2)-.15,(S,w)=>S.whoosh(w)],[A('rendah'),(S,w)=>S.pop(w)],
];
function ambience(t){const s=shotAt(t).id;const atSea=!['room','confused','secret','cushion','radar','sial','game1','game2','final1','final2','h3'].includes(s);const flying=['h1','h2','wing','name','skim','ton','fast','km','km2','monster','turn'].includes(s);
  return{engine:flying?.3:0,strain:flying?1:0,beds:{sea:atSea?.55:0,wind:atSea?.35:.12,gulls:['sat','len','design'].includes(s)?.7:0,room:['room','confused'].includes(s)?.5:0,typing:['room','confused'].includes(s)?.4:0,storm:s==='crash'?.5:0}}}
//@@UPDATE
  const bid=B(sid);
  const shS=shotAt(t),ltS=t-shS.t0;FX.reset();
  const atSea=!['room','confused'].includes(bid);sea.visible=atSea;if(atSea)sea.userData.waves(t,bid==='crash'?.8:.35);
  const flying=['h1','h2','wing','name','skim','ton','fast','km','monster','turn','crash','cushion','radar'].includes(bid);   /* tidak lagi lewat di belakang kepala Opa */km.visible=flying;
  if(flying){const P=kmP(t,bid);km.position.copy(P.p);km.rotation.set(P.roll,P.yaw,0);
    const sc=km.userData.inner.scale.x;const back=bid==='crash'?0:1;for(let j=0;j<22;j++){const q=(t*1.8+j/22)%1;const side=(j%2?1:-1);FX.puff(km.position.clone().add(V(-q*14-2,-1.3+q*.9,side*(1.6+q*4))),.35+q*1.6,.55*(1-q)*back,'#f2f8fa')}
    for(let j=0;j<8;j++){const q=(t*3+j/8)%1;FX.puff(km.position.clone().add(V(28*sc-q*6,1+q*.4,(j%2?1:-1)*1.3)),.2+q*.6,.25*(1-q),'#c8c4bc')}
    if(bid==='crash'){const T0=A('monster',3)+.4;if(t>T0)for(let j=0;j<16;j++){const q=((t-T0)*.7+j/16)%1;FX.puff(km.position.clone().add(V(Math.sin(j*2.1)*4,q*6,Math.cos(j*1.7)*4)),1+q*3,.7*(1-q),'#ffffff')}}}
  kmSat.visible=['sat','len','design'].includes(bid);satFoam.visible=bid==='sat';jumbo.visible=sid==='len2';jumbo.position.x=11.5-35.4*.25-30*(1-smoother(seg(t,A('dari')-.15,A('jumbo')+.1)));
  // people / photo
  an.forEach(c=>c.visible=false);photo.visible=false;mag.visible=print.visible=roll.visible=false;
  if(['room','confused'].includes(bid)){photo.visible=true;photo.position.set(RM.x,1.05,RM.z-1.6);photo.rotation.set(-Math.PI/2+.35,0,0);photo.scale.setScalar(1.1);redraw(photo,{});
    /* foto dikecilkan & rebah di meja; analis berdiri di sisi meja, bukan jauh di depannya */photo.position.set(RM.x,1.06,RM.z-1.42);photo.rotation.set(-Math.PI/2+.14,0,0);photo.scale.setScalar(.56);
    const T0=bid==='room'?A('di',1):A('untungnya'),shr=smoother(seg(t,T0+.2,T0+.8)),sw=Math.sin(t*1.6);
    putC(an[0],RM.x-.58,RM.z-2.42,{expr:bid==='confused'?'dizzy':'shock',armL:bid==='confused'?[lerp(.2,.95,shr),lerp(.2,.95,shr)]:[lerp(.2,1.15,shr),lerp(.2,.45,shr)],armR:bid==='confused'?[lerp(.2,.95,shr),lerp(.2,.95,shr)]:[.2,.2],handL:'open',handR:'open',talk:bid==='room'&&speaking(t)?.3:0,look:.6},t);
    /* analis kacamata: kaca pembesar di tangan kiri-layar, lensa menyapu foto */
    putC(an[1],RM.x+.6,RM.z-2.42,{expr:'focus',armL:[.5+sw*.06,.1],fwdL:1.55,handL:'fist',armR:[.25,.2],look:-.4},t);
    {const H=handPos(an[1],0,V(0,0,0)),L=V(RM.x+.08+sw*.1,1.24,RM.z-1.72),zd=V(0,1,.55).normalize(),yd=L.clone().sub(H);yd.sub(zd.clone().multiplyScalar(yd.dot(zd))).normalize();const xd=yd.clone().cross(zd);
     mag.visible=true;mag.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xd,yd,zd));mag.position.copy(H).add(yd.clone().multiplyScalar(.17))}
    /* insinyur di belakang meja membolak-balik cetakan foto: bingung mana atas */
    if(bid==='confused'){putC(an[2],RM.x+.82,RM.z-.75,{expr:'worried',armL:[1.35,.22],armR:[1.35,.22],fwdL:.42,fwdR:.42,handL:'fist',handR:'fist',look:-.3},t);
      const a=handPos(an[2],0,V(0,0,0)),b=handPos(an[2],1,V(0,0,0));print.visible=true;redraw(print,{});print.position.copy(a.add(b).multiplyScalar(.5)).add(V(0,.02,.06));print.rotation.set(-.12,0,Math.sin((t-A('untungnya'))*2.2)*1.3)}}
  if(bid==='design'){putC(an[2],DSP.x,DSP.z,{expr:'proud',armR:[1.8,.6],handR:'point',armL:[.3,.22],fwdL:.15,handL:'fist',look:1},t,DSP.y);
    /* gulungan cetak biru di tangan kiri-layar perancang */const H=handPos(an[2],0,V(0,0,0));roll.visible=true;roll.position.copy(H);roll.rotation.set(.25,0,.35)}
  // cards
  geCard.visible=radarCard.visible=surfCard.visible=false;
  {const on=bid==='cushion',K0=kmP(t,bid).p;cush.visible=on&&t>A('udara');hBar.visible=on;ARR.forEach(a=>a.visible=false);
   if(on){const k=smoother(seg(t,A('udara'),A('udara')+.6)),wy=K0.y+.3,sy=SE.y+.05;cush.position.set(K0.x,(wy+sy)/2,K0.z);cush.scale.set(1,Math.max(.05,(wy-sy)*k),1);cush.material.opacity=.16+.08*Math.sin(t*8);
     ARR.forEach((a,i)=>{a.visible=t>A('udara');const ph=(t*1.6+i*.37)%1;a.position.set(K0.x-6+(i%5)*3,sy+ph*(wy-sy-1.1),K0.z-3.6+Math.floor(i/5)*7.2);a.scale.setScalar(.8*(1-ph*.4))});
     hBar.position.set(K0.x+4.5,sy,K0.z+5.2);hBar.scale.set(1,wy-sy,1);pop3D(Y.cus,t,A('bantalan'),[K0.x+1,K0.y+3.6,K0.z+4],1.1,0,true);pop3D(Y.few,t,A('beberapa'),[K0.x+4.5,K0.y+2.3,K0.z+5.4],.75,0,t<A('udara'))}else{Y.cus.visible=false;Y.few.visible=false}}
  {const on=bid==='radar';rBeam.visible=on;if(on){const o=rdm.position.clone().add(V(0,10.4*.7,0)),K1=kmP(t,bid).p,d=K1.clone().add(V(Math.sin(t*2)*6,8.5,4)).sub(o).normalize();   /* the beam always passes ~8 m above the monster */rBeam.position.copy(o);rBeam.quaternion.setFromUnitVectors(V(0,1,0),d);rBeam.scale.set(1,140,1);
     const K0=kmP(t,bid).p;pop3D(Y.under,t,A('sulit'),[K0.x+2,K0.y+7.5,K0.z-2],1.6,0,true)}else Y.under.visible=false}
  {const on=['game1','game2'].includes(bid);board.visible=on;if(on){const b=bP(t);board.position.copy(b);board.rotation.set(0,0,Math.sin(t*2)*.01);for(let j=0;j<8;j++){const q=((t*2.2+j/8)%1);FX.puff(b.clone().add(V(-BLEN/2-q*14,.4+q*2.5,(j%2?1:-1)*(1.6+q*3))),.9+q*2.6,(1-q)*.75,'#f4f6f8')}}}
  const ST={h3:'hook',secret:'point',cushion:'point',radar:'worried',sial:'sad',game1:'point',game2:'shock',final1:'open',final2:'wink'};
  {const onB=['game1','game2'].includes(bid),onS=!!HS[bid];const hp=onS?[SH.x,SH.z,SH.y]:(onB?(()=>{const b=bP(t);return [b.x+2,b.z,b.y+1.05]})():null);
   hostDo(t,shS,!!hp,onB?(bid==='game2'?'shock':'hook'):(ST[bid]||'point'),['game2','final2'].includes(bid),hp||undefined)}
  // 3D text
  const kp=km.position;
  pop3D(Y.y67,t,A('1967'),[kmSat.position.x,kmSat.position.y+12,kmSat.position.z],7,0,bid==='sat');
  {const p=sid==='len2'?kmSat.localToWorld(V(-2,6,-10)):V(kmSat.position.x,kmSat.position.y+9,kmSat.position.z);pop3D(Y.m92,t,A('sembilan'),[p.x,p.y,p.z],sid==='len2'?3.4:2.6,sid==='len2'?-1.17:0,bid==='len')}
  pop3D(Y.ekr,t,A('ekranoplan'),[kp.x,kp.y+6,kp.z],2.6,0,bid==='name');
  pop3D(Y.t544,t,A('lima'),[kp.x,kp.y+6.5,kp.z],2.6,0,bid==='ton');
  pop3D(Y.mon,t,A('monster',2),[kp.x,kp.y+8,kp.z],3.6,0,bid==='monster');
  pop3D(Y.y80,t,A('1980'),[kp.x,kp.y+6,kp.z],2.4,0,bid==='turn');
