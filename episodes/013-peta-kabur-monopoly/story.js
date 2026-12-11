// 013 — MI9's escape maps hidden in board games sent to POW camps.
//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
window.OPA_KELUAR=true;   // penutup: setelah narasi selesai Opa berjalan keluar frame (bukan hilang)
window.GERAK_CC=true;   // gerak tokoh CozyClay (assets/gerak, tools/cozyclay): jalan, diam, transisi gestur, aksi — harus DI DALAM //@@SET
const NOTXT=()=>{const g=new THREE.Group();g.userData.noFit=1;return g}; /* [uji] teks dibuang demi layar bersih */
CINE={light:{sun:1.5,hemi:.55,fill:.85,el:[10,24],exp:1.1},bloom:{amt:.4,th:1},grade:{split:.5,warm:.45,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.4,cool:.35},flash:'#ffe2b0',noHookFlash:true};
ENVOPT={indoor:[[-80,0,8],[80,0,8],[80,40,13],[-80,40,13]],particles:'leaves',birds:5,wind:1,clouds:false};
TOWN.forEach(o=>o.visible=false);
// ---- POW camp (origin): fence line, huts, towers ----
{makeGround({kind:'meadow',amp:1.2,hill:16,pads:[[0,-8,38],[-80,0,10],[80,0,10],[80,40,14],[-80,40,14]],tufts:1700,rocks:60,seed:13});
  const yard=mesh(new THREE.PlaneGeometry(60,30).rotateX(-Math.PI/2),M(rep(TX.sand,16,8),'#a8956c'),false,true);yard.position.set(0,.03,-10);scene.add(yard);
  scatter(PK.jungleTree(8,{leaf:'#3f5a35',bark:'#4a3a2e'}),[...Array(18)].map((_,i)=>{const r=rng(i+2);return[(r()-.5)*120,0,-40-r()*30,r()*6,.8+r()*.5]}))}
[-20,0,20].forEach(x=>{const f=PK.barbedFence(20);f.position.set(x,0,4);scene.add(f)});[-1,1].forEach(k=>{const f=PK.barbedFence(28);f.rotation.y=Math.PI/2;f.position.set(k*30,0,-10);scene.add(f)});
const huts=[];[[-12,-6],[0,-6],[12,-6],[-12,-18],[0,-18],[12,-18]].forEach(([x,z],i)=>{const h=formaBarracks({l:9,color:i%2?'#8a7458':'#7d6a50'});h.position.set(x,0,z);scene.add(h);huts.push(h)});
const towers=[-26,26].map(x=>{const t=PK.watchtower({h:6});t.position.set(x,0,5.6);scene.add(t);return t});
const sbeam=new THREE.Mesh(new THREE.ConeGeometry(4,26,20,1,true),new THREE.MeshBasicMaterial({color:'#fff6d0',transparent:true,opacity:.12,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));sbeam.layers.set(L_FX);scene.add(sbeam);
const sbeamL=new THREE.SpotLight('#fff3cf',0,60,.25,.5,1.1);scene.add(sbeamL,sbeamL.target);
// ---- hut interior (x=-80): table, bunk, barred window, hanging bulb ----
const HU=V(-80,0,0);{const wd=new THREE.MeshStandardMaterial({map:rep(TX.wood,6,2),color:'#8a6a4a',roughness:.85});const fl=mesh(new THREE.PlaneGeometry(14,14).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:rep(TX.wood,8,8),color:'#6b5038',roughness:.85}),false,true);fl.position.copy(HU).setY(.02);scene.add(fl);
  const w1=mesh(new THREE.BoxGeometry(14,4,.2),wd);w1.position.set(HU.x,2,HU.z-3);scene.add(w1);const w2=mesh(new THREE.BoxGeometry(.2,4,14),wd);w2.position.set(HU.x-4,2,HU.z+4);scene.add(w2);
  const win=mesh(new THREE.PlaneGeometry(1.6,1.1),new THREE.MeshBasicMaterial({color:'#9cc7ea'}),false,false);win.position.set(HU.x+2.2,2.2,HU.z-2.88);scene.add(win);
  const bars=[];for(let i=0;i<6;i++)bars.push(new THREE.CylinderGeometry(.025,.025,1.1,6).translate(HU.x+1.55+i*.26,2.2,HU.z-2.84));bars.push(new THREE.BoxGeometry(1.8,.08,.08).translate(HU.x+2.2,2.8,HU.z-2.84),new THREE.BoxGeometry(1.8,.08,.08).translate(HU.x+2.2,1.6,HU.z-2.84));scene.add(mesh(mergeGeos(bars),new THREE.MeshStandardMaterial({color:'#3a3836',roughness:.5}),false));
  const tb=new THREE.Group();tb.add(mesh(new THREE.BoxGeometry(2.2,.08,1.4).translate(0,.9,0),wd));[[-1,-.6],[1,-.6],[-1,.6],[1,.6]].forEach(([x,z])=>tb.add(mesh(new THREE.BoxGeometry(.08,.9,.08).translate(x,.45,z),wd)));tb.position.copy(HU);scene.add(tb);
  [-1,1].forEach(k=>{const bn=mesh(new THREE.BoxGeometry(1.6,.45,.35).translate(0,.22,0),wd);bn.position.set(HU.x,0,HU.z+k*1.1);scene.add(bn)});
  const bk=new THREE.Group();[0,1].forEach(l=>{bk.add(mesh(new THREE.BoxGeometry(2,.12,.9).translate(0,.5+l*1.2,0),wd));bk.add(mesh(new THREE.BoxGeometry(1.9,.12,.8).translate(0,.62+l*1.2,0),new THREE.MeshStandardMaterial({color:'#7a7a6a',roughness:1})))});[[-1,-.4],[1,-.4],[-1,.4],[1,.4]].forEach(([x,z])=>bk.add(mesh(new THREE.BoxGeometry(.08,2.1,.08).translate(x,1.05,z),wd)));bk.position.set(HU.x-3.2,0,HU.z-1.8);scene.add(bk)}
const bulb=new THREE.Mesh(new THREE.SphereGeometry(.08,10,8),new THREE.MeshBasicMaterial({color:'#ffe6a0'}));bulb.layers.set(L_FX);bulb.position.set(HU.x,2.6,HU.z);scene.add(bulb);
const huL=new THREE.PointLight('#ffd890',40,10,1.3);huL.position.set(HU.x,2.5,HU.z);scene.add(huL);const huFill=new THREE.PointLight('#c9d6ff',10,14,1.3);huFill.position.set(HU.x+3,2.5,HU.z+4);scene.add(huFill);
const board=PK.gameBoard({dot:true});board.scale.setScalar(.8);board.position.set(HU.x,.94,HU.z);scene.add(board);
const dotRing=new THREE.Mesh(new THREE.RingGeometry(.05,.07,24).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#f2c94c',transparent:true,depthWrite:false}));dotRing.layers.set(L_FX);scene.add(dotRing);
// flying silk map (hook)
const flySilk=PK.silkMap({w:3});scene.add(flySilk);const silkL=new THREE.PointLight('#fff1c8',60,10,1.2);silkL.position.set(0,1.5,2);flySilk.add(silkL);
// ---- intelligence office (x=80) ----
const OF=V(80,0,0);{const fl=mesh(new THREE.PlaneGeometry(14,14).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#5a4a3a',roughness:.8}),false,true);fl.position.copy(OF).setY(.02);scene.add(fl);
  const wm=new THREE.MeshStandardMaterial({map:rep(TX.wood,6,2),color:'#6a5040',roughness:.8});const w1=mesh(new THREE.BoxGeometry(14,5,.3),wm);w1.position.set(OF.x,2.5,OF.z-3);scene.add(w1);
  const dk=new THREE.Group();const dw=new THREE.MeshStandardMaterial({map:rep(TX.wood,1,1),color:'#4a3022',roughness:.6});dk.add(mesh(new THREE.BoxGeometry(2.2,.08,1).translate(0,.85,0),dw));[-1,1].forEach(k=>dk.add(mesh(new THREE.BoxGeometry(.6,.8,.9).translate(k*.75,.42,0),dw)));
  dk.add(mesh(new THREE.BoxGeometry(.4,.004,.3).translate(-.3,.9,.1),new THREE.MeshStandardMaterial({color:'#efe3c8'})));dk.add(mesh(new THREE.BoxGeometry(.3,.15,.25).translate(.6,.96,-.2),new THREE.MeshStandardMaterial({color:'#2a2a2c',roughness:.4})));dk.position.set(OF.x+1,0,OF.z+.4);scene.add(dk)}
const wallMap=cardMesh(900,600,2.4,(g)=>{g.fillStyle='#6b4a30';g.fillRect(0,0,900,600);g.fillStyle='#efe3c8';g.fillRect(20,20,860,560);g.fillStyle='#9fc2a4';g.beginPath();g.moveTo(80,500);g.bezierCurveTo(200,300,300,380,420,260);g.bezierCurveTo(540,140,700,200,840,90);g.lineTo(860,560);g.lineTo(40,560);g.closePath();g.fill();
  g.strokeStyle='#c0262c';g.lineWidth=6;g.setLineDash([16,10]);[[140,520,420,280,800,120],[260,540,520,360,840,240]].forEach(([a,b,c,d,e,f])=>{g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(c,d,e,f);g.stroke()});g.setLineDash([]);
  [[300,420],[520,330],[640,250],[380,480]].forEach(([x,y])=>{g.fillStyle='#1b1519';g.fillRect(x-14,y-14,28,28)});g.font='900 34px Poppins, Arial';g.fillStyle='#1b1519';g.fillText('KAMP',600,440)});redraw(wallMap,{});wallMap.position.set(OF.x-.8,1.1,OF.z-2.8);scene.add(wallMap);
const ofL=new THREE.PointLight('#fff0d0',40,14,1.3);ofL.position.set(OF.x,4,OF.z+3);scene.add(ofL);
// ---- print works (x=80,z=40) ----
const PW=V(80,0,40);{const fl=mesh(new THREE.PlaneGeometry(24,24).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:rep(TX.concrete,8,8),color:'#8a867c',roughness:.9}),false,true);fl.position.copy(PW).setY(.02);scene.add(fl);
  const wm=new THREE.MeshStandardMaterial({map:rep(TX.brick,8,3),color:'#a86a54',roughness:.9});const w1=mesh(new THREE.BoxGeometry(24,7,.3),wm);w1.position.set(PW.x,3.5,PW.z-6);scene.add(w1);
  const ln=[];[-1,1].forEach(k=>ln.push(new THREE.CylinderGeometry(.01,.01,10,4).rotateZ(Math.PI/2).translate(PW.x,3.2,PW.z-3+k*1.2)));scene.add(mesh(mergeGeos(ln),new THREE.MeshStandardMaterial({color:'#333'}),false))}
const press=PK.printPress();press.position.set(PW.x,0,PW.z);scene.add(press);
const lineSilks=[...Array(8)].map((_,i)=>{const m=PK.silkMap({w:1.1});m.position.set(PW.x-4+(i%4)*2.6,2.75,PW.z-3+(i<4?-1.2:1.2));scene.add(m);return m});
const pwL=new THREE.PointLight('#fff0d6',50,22,1.3);pwL.position.set(PW.x,5,PW.z+4);scene.add(pwL);
// ---- parcel depot (x=-80,z=40) ----
const PD=V(-80,0,40);{const fl=mesh(new THREE.PlaneGeometry(24,24).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:rep(TX.wood,8,8),color:'#7a6048',roughness:.9}),false,true);fl.position.copy(PD).setY(.02);scene.add(fl);
  const wm=new THREE.MeshStandardMaterial({map:rep(TX.plaster,6,2),color:'#cfc6b0',roughness:.9});const w1=mesh(new THREE.BoxGeometry(24,6,.3),wm);w1.position.set(PD.x,3,PD.z-5);scene.add(w1)}
const parcelSrc=PK.parcel();const pl=[];{const r=rng(55);for(let x=0;x<8;x++)for(let y=0;y<4;y++){if(r()<.15)continue;pl.push([PD.x-6+x*.7+(r()-.5)*.05,y*.36,PD.z-4+(r()-.5)*.1,(r()-.5)*.1,1])}for(let x=0;x<5;x++)for(let y=0;y<3;y++)pl.push([PD.x+3+x*.7,y*.36,PD.z-4,(r()-.5)*.1,1])}scatter(parcelSrc,pl);
const pTable=new THREE.Group();{const w=new THREE.MeshStandardMaterial({color:'#5a4a3a'});pTable.add(mesh(new THREE.BoxGeometry(2.4,.08,1.2).translate(0,.9,0),w));[[-1.1,-.5],[1.1,-.5],[-1.1,.5],[1.1,.5]].forEach(([x,z])=>pTable.add(mesh(new THREE.BoxGeometry(.06,.9,.06).translate(x,.45,z),w)));pTable.position.set(PD.x,0,PD.z);scene.add(pTable)}
const heroParcel=PK.parcel();heroParcel.position.set(PD.x-.4,.94,PD.z);scene.add(heroParcel);const okParcel=PK.parcel({color:'#b89a6a'});okParcel.position.set(PD.x+.6,.94,PD.z+.1);scene.add(okParcel);
const crate=new THREE.Group();{const w=new THREE.MeshStandardMaterial({map:rep(TX.wood,1,1),color:'#8a6a46',roughness:.85});crate.add(mesh(new THREE.BoxGeometry(1.2,.6,1).translate(0,.3,0),w));const lid=mesh(new THREE.BoxGeometry(1.25,.06,1.05),w);lid.geometry.translate(0,0,.5);lid.position.set(0,.63,-.5);crate.add(lid);crate.userData.lid=lid;crate.position.set(PD.x+4,0,PD.z+2);scene.add(crate)}
const crBoard=PK.gameBoard({});crBoard.scale.setScalar(.8);crBoard.position.set(PD.x+4,.3,PD.z+2);scene.add(crBoard);
const pdL=new THREE.PointLight('#fff0d6',45,20,1.3);pdL.position.set(PD.x,4.5,PD.z+4);scene.add(pdL);
const DUST=[...Array(24)].map(()=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.015,4,3),new THREE.MeshBasicMaterial({color:'#fff2d0',transparent:true,opacity:.6}));m.layers.set(L_FX);m.visible=false;scene.add(m);return m});
// ---- characters + cards ----
const pw1=char3D('gi',1.8),pw2=char3D('gi',1.75),guard=char3D('officer',1.9),spy=char3D('suit',1.85),boff=char3D('tanker',1.85);[pw1,pw2,guard,spy,boff].forEach(c=>scene.add(c));const pows=twins(pw1,4);
const paperCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const amalCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const okCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const cakeCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const freeCard=cardMesh(440,620,1.9,(g,s)=>{g.beginPath();g.roundRect(14,14,412,592,24);g.fillStyle='#f6e6a8';g.fill();g.lineWidth=9;g.strokeStyle='#1b1519';g.stroke();g.beginPath();g.roundRect(40,40,360,540,16);g.lineWidth=4;g.stroke();
  g.font='900 52px Poppins, Arial';g.textAlign='center';g.fillStyle='#1b1519';g.fillText('BEBAS',220,140);g.font='900 34px Poppins, Arial';g.fillText('DARI PENJARA',220,190);
  g.save();g.translate(220,380);g.fillStyle='#8a8f96';for(let i=0;i<5;i++){g.fillRect(-90+i*42,-110,14,200)}g.strokeRect(-100,-120,200,220);g.fillStyle='#fbf4e4';g.beginPath();g.arc(130,-10,34,0,7);g.fill();g.stroke();g.fillStyle='#1b1519';g.beginPath();g.arc(122,-16,5,0,7);g.arc(140,-16,5,0,7);g.fill();g.beginPath();g.arc(131,0,12,.2,Math.PI-.2);g.stroke();g.restore();
  g.font='800 26px Poppins, Arial';g.fillStyle='#c0262c';g.fillText('(sungguhan)',220,560)});freeCard.visible=false;scene.add(freeCard);redraw(freeCard,{});
makeMist([{c:V(0,0,-140),r:[260,50],n:22,s:[40,80],y:[1,8],op:.28},{c:V(0,0,-60),r:[380,300],n:20,s:[60,120],y:[70,110],op:.38,drift:3}],{seed:13});
const sm3=c=>new THREE.MeshStandardMaterial({color:c,roughness:.6});
// ---- crate stand next to Opa: the paper map (rustles, tears, drowns), the birthday cake (with a key inside), the card ----
const CS=new THREE.Group();CS.position.set(3.65,0,7.7);CS.rotation.y=-.35;scene.add(CS);CS.visible=false;
{const w=new THREE.MeshStandardMaterial({map:rep(TX.wood,1,1),color:'#8a6a44',roughness:.85});CS.add(mesh(new THREE.BoxGeometry(.7,.6,.55).translate(0,.3,0),w));CS.add(mesh(new THREE.BoxGeometry(.6,.6,.5).translate(.02,.9,0),w));CS.add(mesh(new THREE.BoxGeometry(.5,.3,.42).translate(-.02,1.35,0),w))}
const mapTex=(()=>{const c=document.createElement('canvas');c.width=320;c.height=240;const g=c.getContext('2d');g.fillStyle='#efe3c8';g.fillRect(0,0,320,240);g.strokeStyle='#5a8a6a';g.lineWidth=4;g.beginPath();g.moveTo(20,200);g.bezierCurveTo(90,120,160,190,300,60);g.stroke();g.strokeStyle='#3a6aa0';g.lineWidth=3;g.beginPath();g.moveTo(40,30);g.quadraticCurveTo(140,110,280,200);g.stroke();
 g.strokeStyle='#c0262c';g.setLineDash([8,6]);g.lineWidth=3;g.beginPath();g.moveTo(60,190);g.lineTo(150,120);g.lineTo(260,80);g.stroke();g.setLineDash([]);g.strokeStyle='rgba(0,0,0,.15)';[107,213].forEach(x=>{g.beginPath();g.moveTo(x,0);g.lineTo(x,240);g.stroke()});g.beginPath();g.moveTo(0,120);g.lineTo(320,120);g.stroke();
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t})();
const MAPH=[0,1].map(k=>{const g=new THREE.PlaneGeometry(.28,.4,6,6);const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*.5+k*.5);const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:mapTex,roughness:.9,side:THREE.DoubleSide}));CS.add(m);return m});
const DRIP=[...Array(14)].map(()=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.018,8,6),new THREE.MeshBasicMaterial({color:'#7cc4ff',transparent:true,opacity:.8,depthWrite:false}));m.layers.set(L_FX);CS.add(m);m.visible=false;return m});
const CAKE=new THREE.Group();{const a=.85;const body=mesh(new THREE.CylinderGeometry(.2,.2,.16,32,1,false,a,Math.PI*2-a).translate(0,.08,0),sm3('#f4e6d8'));CAKE.add(body);CAKE.add(mesh(new THREE.CylinderGeometry(.205,.205,.04,32,1,false,a,Math.PI*2-a).translate(0,.17,0),sm3('#e86a8a')));
 const wd=new THREE.Group();wd.name='wedge';wd.add(mesh(new THREE.CylinderGeometry(.2,.2,.16,12,1,false,0,a).translate(0,.08,0),sm3('#f4e6d8')));wd.add(mesh(new THREE.CylinderGeometry(.205,.205,.04,12,1,false,0,a).translate(0,.17,0),sm3('#e86a8a')));CAKE.add(wd);
 for(let i=0;i<5;i++){const an=a+.5+i*1.0;const c=mesh(new THREE.CylinderGeometry(.008,.008,.07,6).translate(Math.sin(an)*.12,.225,Math.cos(an)*.12),sm3(['#5a9ad1','#f2c94c','#7ad17a'][i%3]));CAKE.add(c);const fl=mesh(new THREE.SphereGeometry(.012,8,6).translate(Math.sin(an)*.12,.27,Math.cos(an)*.12),new THREE.MeshBasicMaterial({color:'#ffd060',toneMapped:false}),false,false);fl.layers.set(L_FX);CAKE.add(fl)}
 const key=new THREE.Group();key.name='key';const gm=new THREE.MeshStandardMaterial({color:'#e8b840',metalness:.7,roughness:.25});key.add(mesh(new THREE.TorusGeometry(.03,.009,8,16),gm));key.add(mesh(new THREE.BoxGeometry(.11,.014,.01).translate(.08,0,0),gm));key.add(mesh(new THREE.BoxGeometry(.01,.03,.01).translate(.12,-.015,0),gm));key.position.set(Math.sin(a/2)*.09,.08,Math.cos(a/2)*.09);key.rotation.y=a/2-Math.PI/2;CAKE.add(key)}
CAKE.position.set(0,1.5,0);CS.add(CAKE);
const fcard=new THREE.Mesh(new THREE.PlaneGeometry(.22,.31),freeCard.material);fcard.position.set(0,1.67,-.05);fcard.rotation.x=-.25;CS.add(fcard);
Object.assign(Y,{kre:NOTXT(),srek:NOTXT(),bsh:NOTXT(),amal:NOTXT(),pals:NOTXT(),aman:NOTXT(),kunci:NOTXT(),ww:NOTXT(),mi9:makeYear('MI9'),wd:makeYear('WADDINGTONS')});
//@@STORY
MUSIC_MODE='march';PRESET_B='golden';
const PROPER=new Set(['inggris','monopoly','perang','dunia','kedua','sekutu','jerman','mi9','waddingtons','palang','merah']);
const FIX={'monopoli':'Monopoly','em':'MI9','wodingtons':'Waddingtons'};
const t_hookEnd=A('perang',1);
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "Inggris menyelundupkan peta kabur..." → 'menyelundupkan' = board | flash-forward | creak,whoosh | NEAR(.2,1.0,1.1,0,.1,0) fov46 | board | 0.60s
// h2 | "di dalam permainan Monopoli." → 'permainan' = flySilk | cerita | whoosh,wail | O(Z,[-6,1.6,16],[-4,2.2,14],[0,5,-4]) fov50 | flySilk | 2.76s
// h3 | "Perang Dunia Kedua." → Opa | opa | timpani | HOSTCAM (Opa) | Opa | -
// camp | "Ribuan tentara Sekutu ditawan di kamp-kamp Je…" → 'tentara' = pw1,pw2 | cerita | clang | O(Z,[1.6,1.7,11.2],[1.1,1.7,10.6],[-.6,1.4,1.8]) fov48 | pw1,pw2 | 5.96s
// office | "Dinas rahasia Inggris," → 'dinas' = spy,boff | cerita | - | O(OF,[2.6,1.8,4.6],[2.2,1.8,4.2],[0,1.6,-1]) fov44 | spy,boff | 8.36s
// mi9 | "Em Ai Nain, ingin membantu mereka kabur." → 'mi9' = Y.mi9 | glide | - | O(OF,[0,2.0,5.4],[0,2.0,5.0],[-.6,2.2,-2]) fov44 | Y.mi9 | -
// noisy | "Masalahnya: peta kertas berisik," → Opa | opa | scrape,paper | HOSTCAM (Opa) | Opa | -
// tear | "gampang robek, dan" → Opa | opa · glide | scrape,paper | HOSTCAM (Opa) | Opa | -
// wet | "hancur kalau basah." → Opa | opa · glide | splash | HOSTCAM (Opa) | Opa | -
// silk | "Solusinya: peta dicetak di atas sutra." → 'sutra' = lineSilks | cerita | whoosh | O(PW,[-1.4,2.6,2.6],[-.6,2.7,2.4],[-1.4,2.8,-1.2 fov44 | lineSilks | 19.16s
// factory | "Dan perusahaan yang bisa mencetak di sutra" → 'perusahaan' = press | cerita | thud | O(PW,[3.6,2.2,4.8],[3.2,2.2,4.2],[0,1.1,0]) fov44 | press | 20.12s
// wadd | "adalah Wodingtons, pembuat Monopoli di Inggri…" → 'wodingtons' = Y.wd | cerita | - | O(PW,[-3,3,8],[-2.4,3.2,7],[0,2.6,-1]) fov48 | Y.wd | 22.60s
// special | "Maka lahirlah edisi khusus." → 'edisi' = board | cerita | pop | NEAR(1.4,1.3,1.8,0,.1,0) fov44 | board | 26.44s
// inside | "Di dalam papannya tersembunyi peta sutra," → 'tersembunyi' = board | glide | creak | NEAR(.9,1.1,1.2,0,.15,0) fov42 | board | 28.44s
// compass | "kompas mini," → 'kompas' = board.userData.compass | cerita | click | - | board.userData.compass | 30.04s
// saw | "gergaji kecil," → 'gergaji' = board.userData.saw | glide | scrape | - | board.userData.saw | 31.00s
// money | "dan uang asli di bawah uang mainan." → 'uang' = board.userData.cash | glide | pop | - | board.userData.cash | 32.12s
// charity | "Paket itu dikirim lewat lembaga amal palsu," → 'lembaga' = heroParcel | cerita | thud,clang,stamp | O(PD,[.4,1.8,4.4],[.3,1.8,4.0],[-.1,1.35,0]) fov42 | heroParcel | 35.28s
// safe | "supaya paket Palang Merah tetap aman." → 'palang' = okParcel | cerita | beep,pop | O(PD,[2,1.8,3.2],[1.6,1.8,2.8],[.6,1.2,0]) fov42 | okParcel | 37.24s
// marker | "Penandanya?" → Opa | opa | - | HOSTCAM (Opa) | Opa | -
// dot | "Titik merah kecil di petak parkir bebas." | cerita | pop | - | - | -
// play | "Untungnya, penjaga mengizinkan tawanan bermai…" → 'penjaga' = guard,pw1,pw2 | cerita | pop | O(HU,[-1.4,1.9,4.4],[-1.1,1.9,4.0],[.4,1.2,-.6]) fov46 | guard,pw1,pw2 | 42.92s
// sial | "Sialnya buat penjaga..." → Opa | opa | whoosh | HOSTCAM (Opa) | Opa | -
// tools | "mainannya penuh peralatan kabur." → 'peralatan' = board | cerita | clang | NEAR(.6,.9,1.15,0,.32,0) fov44 | board | 47.96s
// cake | "Bayangkan dikirimi kue ulang tahun..." → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// key | "isinya kunci serep." → Opa | opa · glide | clang,scrape | HOSTCAM (Opa) | Opa | -
// secret | "Rahasia ini dijaga puluhan tahun setelah pera…" → 'rahasia' = crate | cerita | creak,whoosh | O(PD,[6.4,2.2,5.6],[6.0,2.0,5.0],[4,.6,2]) fov42 | crate | 52.92s
// final1 | "Karena kadang," → Opa | opa | - | HOSTCAM (Opa) | Opa | -
// card | "kartu bebas dari penjara..." → Opa | opa · glide | pop | HOSTCAM (Opa) | Opa | -
// final2 | "itu sungguhan." → Opa | opa | - | O(Z,[3.3,1.85,12.2],[3.25,1.85,12.0],[2.95,1.95, fov36 | Opa | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[[0,'h1'],[A('di',1),'h2'],
  [A('perang',1),'h3'],[A('ribuan'),'camp'],[A('dinas'),'office'],[A('mi9'),'mi9'],[A('masalahnya'),'noisy'],[A('gampang'),'tear'],[A('hancur'),'wet'],[A('solusinya'),'silk'],[A('dan',2),'factory'],[A('adalah'),'wadd'],
  [A('maka'),'special'],[A('di',6),'inside'],[A('kompas'),'compass'],[A('gergaji'),'saw'],[A('dan',3),'money'],[A('paket',1),'charity'],[A('supaya'),'safe'],[A('penandanya'),'marker'],[A('titik'),'dot'],
  [A('untungnya'),'play'],[A('sialnya'),'sial'],[A('mainannya'),'tools'],[A('bayangkan'),'cake'],[A('isinya'),'key'],[A('rahasia',2),'secret'],[A('karena'),'final1'],[A('kartu'),'card'],[A('itu',2),'final2'],[END+5,'end']];
const FLASH_FWD=['h1']; // hook = klimaks: papan Monopoli berisi peta sutra, kompas, gergaji
const HOST_SHOTS=['h3','noisy','tear','wet','marker','sial','cake','key','final1','card','final2'];
const GLIDE={mi9:0.8,tear:0.8,wet:0.8,inside:0.8,saw:0.8,money:0.8,key:0.8,card:0.8};
CAP_HIDE.push([A('mi9'),A('mi9',1,true)],[A('waddingtons'),A('waddingtons',1,true)]);
const DIPS=[[A('perang',1),'#0b0d14',.22],[A('maka'),'#0b0d14',.2]];
const IRIS=[[A('bayangkan'),.5],[A('karena'),.5]];
const FLASHES=[];
const IMPACTS=[[.05,.04],[A('di',1),.05],[t_hookEnd,.04],[A('mi9'),.05],[A('robek'),.06],[A('sutra',1),.04],[A('khusus'),.05],[A('palsu'),.05],[A('bebas',1),.05],[A('kabur',3),.06],[A('serep'),.06],[A('sungguhan'),.06]];
const BP=V(HU.x,.94,HU.z); // board centre on the hut table
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'golden',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],a[1],o.z+a[2]],[o.x+b[0],b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],l[1],o.z+l[2])};const Z=V(0,0,0);
  const XCAM=()=>{r.pos=P3([3.25,1.8,12.6],[3.22,1.8,12.1],sp);r.look=V(3.1,1.6,8.2);r.fov=44;r.dof=.3;r.focus=V(3.3,1.5,8.2)};
  const HOSTCAM=(card)=>{O(Z,[card?3.9:3.2,1.8,14.4],[card?3.8:3.15,1.8,14.0],[card?3.5:2.85,card?2.2:2.0,8.4]);r.dof=.35;r.focus=V(2.7,1.6,9)};
  board.updateMatrixWorld(true);
  const NEAR=(dx,dy,dz,lx=0,ly=0,lz=0)=>{r.pos=P3([BP.x+dx,BP.y+dy,BP.z+dz],[BP.x+dx*.85,BP.y+dy*.9,BP.z+dz*.85],sp);r.look=V(BP.x+lx,BP.y+ly,BP.z+lz);r.preset=.25;r.pb='night'};
  switch(s.id){
    case 'h1': NEAR(.2,1.0,1.1,0,.1,0);r.fov=46;r.roll=-4;break;
    case 'h2': O(Z,[-6,1.6,16],[-4,2.2,14],[0,5,-4]);r.pb='night';r.fov=50;r.creep=0;break;
    case 'ww2': O(Z,[-10,5,26],[-8,4.6,23],[0,4,-6]);r.fov=48;r.creep=0;break;
    case 'camp': O(Z,[1.6,1.7,11.2],[1.1,1.7,10.6],[-.6,1.4,1.8]);r.fov=48;break;
    case 'office': O(OF,[2.6,1.8,4.6],[2.2,1.8,4.2],[0,1.6,-1]);r.preset=.2;r.fov=44;break;
    case 'mi9': O(OF,[0,2.0,5.4],[0,2.0,5.0],[-.6,2.2,-2]);r.preset=.2;r.fov=44;break;
    case 'silk': O(PW,[-1.4,2.6,2.6],[-.6,2.7,2.4],[-1.4,2.8,-1.2]);r.preset=.2;r.fov=44;break;
    case 'factory': O(PW,[3.6,2.2,4.8],[3.2,2.2,4.2],[0,1.1,0]);r.preset=.2;r.fov=44;break;
    case 'wadd': O(PW,[-3,3,8],[-2.4,3.2,7],[0,2.6,-1]);r.preset=.2;r.fov=48;r.creep=0;break;
    case 'special': NEAR(1.4,1.3,1.8,0,.1,0);r.fov=44;break;
    case 'inside': NEAR(.9,1.1,1.2,0,.15,0);r.fov=42;break;
    case 'compass': {const c=board.userData.compass.getWorldPosition(V(0,0,0));r.pos=c.clone().add(V(.15,.35,.35));r.look=c;r.preset=.25;r.pb='night';r.fov=36;r.creep=.004;break}
    case 'saw': {const c=board.userData.saw.getWorldPosition(V(0,0,0));r.pos=c.clone().add(V(-.1,.35,.45));r.look=c;r.preset=.25;r.pb='night';r.fov=36;r.creep=.004;break}
    case 'money': {const c=board.userData.cash.getWorldPosition(V(0,0,0));r.pos=c.clone().add(V(.2,.4,.45));r.look=c.clone().add(V(0,.08,0));r.preset=.25;r.pb='night';r.fov=38;r.creep=.003;break}
    case 'charity': O(PD,[.4,1.8,4.4],[.3,1.8,4.0],[-.1,1.35,0]);r.preset=.2;r.fov=42;break;
    case 'safe': O(PD,[2,1.8,3.2],[1.6,1.8,2.8],[.6,1.2,0]);r.preset=.2;r.fov=42;break;
    case 'dot': {const c=V(BP.x-.33,BP.y+.09,BP.z-.33);r.pos=P3([c.x+.25,c.y+.45,c.z+.4],[c.x+.15,c.y+.3,c.z+.25],sp);r.look=c;r.preset=.25;r.pb='night';r.fov=34;r.creep=0;break}
    case 'play': O(HU,[-1.4,1.9,4.4],[-1.1,1.9,4.0],[.4,1.2,-.6]);r.preset=.25;r.pb='night';r.fov=46;break;
    case 'tools': NEAR(.6,.9,1.15,0,.32,0);r.fov=44;break;
    case 'secret': O(PD,[6.4,2.2,5.6],[6.0,2.0,5.0],[4,.6,2]);r.preset=.2;r.fov=42;break;
    case 'final2': O(Z,[3.3,1.85,12.2],[3.25,1.85,12.0],[2.95,1.95,9.0]);r.fov=36;r.creep=.004;break;
    default: if(['noisy','tear','wet','cake','key','card'].includes(s.id))XCAM();else HOSTCAM(false);
  }
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}

// Narasi → Layar (STANDAR 001)
const SUBJ={
  h1:{say:'menyelundupkan',at:subjBox(board)}, h2:{say:'permainan',at:subjBox(flySilk)}, camp:{say:'tentara',at:subjBox(pw1,pw2)}, office:{say:'dinas',at:subjBox(spy,boff)}, mi9:{say:'mi9',at:subjBox(Y.mi9)},
  silk:{say:'sutra',at:subjBox(...lineSilks)}, factory:{say:'perusahaan',at:subjBox(press)}, wadd:{say:'wodingtons',at:subjBox(Y.wd)}, special:{say:'edisi',at:subjBox(board)}, inside:{say:'tersembunyi',at:subjBox(board)},
  compass:{say:'kompas',at:subjBox(board.userData.compass)}, saw:{say:'gergaji',at:subjBox(board.userData.saw)}, money:{say:'uang',at:subjBox(board.userData.cash)},
  charity:{say:'lembaga',at:subjBox(heroParcel)}, safe:{say:'palang',at:subjBox(okParcel)}, dot:{say:'titik',at:()=>{const c=V(BP.x-.33,BP.y+.09,BP.z-.33);return [[c.x-.06,c.y-.01,c.z-.06],[c.x+.06,c.y+.02,c.z+.06]]}},
  play:{say:'penjaga',at:subjBox(guard,pw1,pw2)}, tools:{say:'peralatan',at:subjBox(board)}, secret:{say:'rahasia',n:2,at:subjBox(crate)},
};
// QA_OK — ditinjau 6 Des 2026 (contact sheet + frame CAM): temuan qa-clip ini sengaja/positif palsu.
//   PROP/CHAR = kotak-batas grup yang bertumpuk (deret kendaraan, bangunan latar, benda di dalam tenda/ruang, benda parkir di y −200)
//   CAM = kamera di dalam kotak-batas grup besar (interior sengaja: tenda, kabin, terowongan; atau grup latar), frame dicek bersih
//   EDGE = figuran di tepi frame pada shot rapat, bukan subjek
const QA_OK={'*':[],
  mi9:["EDGE char:suit"],
  office:["EDGE char:tanker"],
  play:["EDGE char:gi"]};
// LIGHT_FIX — cahaya terbaca per shot (tools/qa-light.mjs --fix): key = lampu lembut dari kamera, exp = pengali eksposur
const LIGHT_FIX={dot:{exp:0.35}};
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.creak(w,.5);S.whoosh(w+.4)}],[A('di',1),(S,w)=>{S.whoosh(w);S.wail(w+.2,1.6,.2)}],[t_hookEnd-.05,(S,w)=>S.whoosh(w)],[A('perang',1),(S,w)=>S.timpani(w)],[A('ditawan'),(S,w)=>S.clang(w,300,.4)],
  [A('mi9'),(S,w)=>S.timpani(w)],[A('berisik'),(S,w)=>S.scrape(w,.6)],[A('robek'),(S,w)=>S.scrape(w,.4)],[A('basah'),(S,w)=>S.splash(w)],[A('sutra',1),(S,w)=>S.whoosh(w)],[A('mencetak'),(S,w)=>{S.thud(w,.5);S.thud(w+.4,.5);S.thud(w+.8,.5)}],
  [A('waddingtons'),(S,w)=>S.timpani(w)],[A('khusus'),(S,w)=>S.pop(w)],[A('tersembunyi'),(S,w)=>S.creak(w,.5)],[A('kompas'),(S,w)=>S.click(w)],[A('gergaji'),(S,w)=>S.scrape(w,.3)],[A('asli'),(S,w)=>S.pop(w)],
  [A('palsu'),(S,w)=>{S.thud(w,.7);S.clang(w,700,.3)}],[A('aman'),(S,w)=>S.beep(w,1400)],[A('titik'),(S,w)=>S.pop(w)],[A('bermain'),(S,w)=>{S.pop(w);S.pop(w+.3)}],[A('sialnya'),(S,w)=>S.whoosh(w)],
  [A('peralatan'),(S,w)=>{S.clang(w,900,.2);S.clang(w+.15,1100,.2);S.clang(w+.3,700,.2)}],[A('bayangkan'),(S,w)=>S.pop(w)],[A('kunci'),(S,w)=>S.clang(w,1400,.3)],[A('dijaga'),(S,w)=>S.creak(w,.6)],[A('karena')-.15,(S,w)=>S.whoosh(w)],[A('kartu'),(S,w)=>S.pop(w)],
  /*explainer-sfx*/...[[A('berisik'),(S,w)=>S.paper(w,.6)],[A('robek'),(S,w)=>{S.paper(w,.3);S.scrape(w,.25)}],[A('basah'),(S,w)=>S.splash(w,.4)],[A('lembaga'),(S,w)=>S.stamp(w+.2,.7)],[A('aman'),(S,w)=>S.pop(w)],[A('bayangkan')+.1,(S,w)=>S.pop(w,.6)],[A('isinya'),(S,w)=>{S.scrape(w,.3);S.clang(w+.35,1400,.3)}],[A('kartu'),(S,w)=>S.paper(w,.4)]].filter(e=>e[0]>.3),
];
/* ambience beds per location (camera position → set) */
function ambBeds(t){let p;try{p=rig(t).pos}catch(e){return {wind:.3,birds:.25}}if(!p)return {wind:.3,birds:.25};if(p.y>40)return {wind:.5};const R=[[HU,8,{room:.35,wind:.2}],[OF,8,{room:.35,typing:.3}],[PW,13,{wind:.4,crowd:.15}],[PD,13,{room:.3}]];for(const [c,r,b] of R){const dx=p.x-c.x,dz=p.z-c.z;if(dx*dx+dz*dz<r*r)return b}return {wind:.3,birds:.25}}
function ambience(t){const a=ambience0(t)||{};return{...a,beds:{...ambBeds(t),...(a.beds||{})}}}
function ambience0(t){return{engine:0,strain:0}}
//@@UPDATE
  const shS=shotAt(t),ltS=t-shS.t0;
  // board state
  const bo=sid==='h1'?smoother(seg(t,.3,1.6)):['inside'].includes(sid)?smoother(seg(t,A('papannya'),A('papannya')+1)):['compass','saw','money','tools'].includes(sid)?1:0;board.userData.open(bo);
  board.userData.map.userData.wave(t,.02);board.userData.compass.userData.needle.rotation.y=sid==='compass'?t*6:Math.sin(t)*.3;
  board.userData.cash.children.forEach((c,i)=>{c.position.y=i*.005+(sid==='money'&&i<3&&t>A('bawah')?clamp((t-A('bawah'))*2)*.12:0)});
  if(sid==='tools'){const k=smoother(seg(t,shS.t0,shS.t0+1.2));[board.userData.map,board.userData.compass,board.userData.saw,board.userData.cash].forEach((o,i)=>{o.position.y=.06+k*(.25+i*.08);o.rotation.z=k*Math.sin(t*2+i)*.2})}else{board.userData.map.position.y=.062;board.userData.compass.position.y=.06;board.userData.saw.position.y=.062;board.userData.cash.position.y=.06;[board.userData.map,board.userData.compass,board.userData.saw,board.userData.cash].forEach(o=>o.rotation.z=0)}
  dotRing.visible=sid==='dot';if(dotRing.visible){dotRing.position.set(BP.x-.33+.02,BP.y+.09,BP.z-.33+.02);const k=(t*1.4)%1;dotRing.scale.setScalar(.6+k*1.8);dotRing.material.opacity=1-k}
  // camp night lighting + searchlights
  const night=sid==='h2';sbeam.visible=night;sbeamL.intensity=night?260:0;if(night){const a=Math.sin(t*.8)*.8;const tp=V(-26+1.2,7.2,5.6+1.2);const gp=V(-10+Math.sin(t*.8)*8,0,-4+Math.cos(t*.6)*4);sbeam.position.copy(tp.clone().lerp(gp,.5));sbeam.lookAt(gp);sbeam.rotateX(Math.PI/2);sbeamL.position.copy(tp);sbeamL.target.position.copy(gp)}
  towers.forEach(tw=>{tw.userData.light.rotation.y=Math.sin(t*.8)*.8});
  // flying silk map in hook
  flySilk.visible=sid==='h2';if(flySilk.visible){const k=seg(t,shS.t0,shS.t1);flySilk.position.set(lerp(-3,2,k),lerp(1.5,6.5,k),lerp(6,-2,k));flySilk.rotation.set(-.4+Math.sin(t*2)*.3,t*.8,Math.sin(t*1.7)*.4);flySilk.userData.wave(t,.18)}
  // press + hanging silks
  press.userData.rollers.forEach((m,i)=>m.rotation.z=(i%2?1:-1)*t*4);press.userData.wheel.rotation.z=t*2;lineSilks.forEach((m,i)=>{m.userData.wave(t+i,.05);m.rotation.y=Math.sin(t*.5+i)*.1});
  // crate closing (secret)
  crate.userData.lid.rotation.x=sid==='secret'?-1.8*(1-smoother(seg(t,shS.t0+.4,shS.t1-.6))):-1.8;crBoard.visible=sid==='secret';
  DUST.forEach((m,i)=>{m.visible=sid==='secret';if(!m.visible)return;const r=rng(i+9);m.position.set(PD.x+4+(r()-.5)*3,.5+((t*.1+r())%1)*2.5,PD.z+2+(r()-.5)*2)});
  // characters
  [pw1,pw2,guard,spy,boff,...pows].forEach(c=>c.visible=false);
  const put=(c,x,z,st)=>{c.visible=true;c.position.set(x,0,z);billboardY(c);shadowAt(x,z);if(st)redraw(c,{...st,blink:st.blink??blinkAt(t+x)})};
  if(sid==='camp'||sid==='ww2'){[[-2,1.4],[-.4,2.2],[1.4,1.6],[3,2.4],[-3.6,2.6],[.6,.4]].forEach(([x,z],i)=>{const c=i===0?pw1:i===1?pw2:pows[i-2];if(c)put(c,x,z,i<2?{expr:i?'sad':'worried',armL:[.4,.3],armR:[.4,.3]}:null)});put(guard,6,6.4,{expr:'stern',armR:[.4,.3]})}
  if(sid==='office'||sid==='mi9'){put(spy,OF.x-1.6,OF.z+.8,{expr:'smirk',armR:[1.6,.4],handR:'point',look:-1});put(boff,OF.x+1.8,OF.z+1.6,{expr:'stern',armL:[1.2,.6]})}
  if(sid==='factory'||sid==='silk')put(spy,PW.x+2,PW.z+1.6,{expr:'grin',armR:[1.6,.4],handR:'point',look:-1});
  if(sid==='charity'||sid==='safe')put(spy,PD.x-1.8,PD.z+1,{expr:sid==='charity'?'smirk':'grin',armR:[1.4,.6],handR:'open',look:1});
  if(sid==='play'){put(pw1,HU.x-.7,HU.z-1.58,{expr:'grin',armR:[1.2,1.0],handR:'fist'});put(pw2,HU.x+.8,HU.z-1.58,{expr:'smirk',armL:[1.2,1.0],handL:'open'});put(guard,HU.x+2.3,HU.z-1.9,{expr:'grin',armR:[.4,.3],look:-1})}
  // cards
  const show=(card,on,pos,t0,base=1,st)=>{card.visible=on;if(!on)return;card.position.copy(pos);billboardY(card);popCard(card,t,t0,base);if(st)redraw(card,st)};
  const HC=V(3.7,1.9,7.4);
  paperCard.visible=false;
  {const mp=['noisy','tear','wet'].includes(sid),ck=['cake','key'].includes(sid),cd=sid==='card';CS.visible=mp||ck||cd;if(CS.visible){CS.scale.setScalar(Math.max(.01,backOut(clamp((t-(mp?A('masalahnya'):ck?A('bayangkan'):A('kartu')))/.3))));
     MAPH.forEach((m,k)=>{m.visible=mp;if(!mp)return;const tr=sid==='wet'?1:smoother(seg(t,A('robek')-.05,A('robek')+.35))*(sid==='tear'?1:0);const sh=sid==='noisy'?Math.sin(t*40)*.04*clamp((t-A('berisik')+.2)/.2):0;
       const wt=sid==='wet'?smoother(seg(t,A('basah'),A('basah')+1.2)):0;m.position.set((k?.14:-.14)+(k?1:-1)*tr*.08,1.72-wt*.12,0);m.rotation.set(-.3+wt*.9+sh,0,(k?1:-1)*tr*.25+sh);m.material.color.setRGB(1-wt*.45,1-wt*.35,1-wt*.15)});
     DRIP.forEach((d,i)=>{d.visible=sid==='wet';if(d.visible){const ph=(t*1.3+i/DRIP.length)%1;d.position.set(Math.sin(i*2.3)*.25,2.2-ph*.8,Math.cos(i*1.7)*.1)}});
     CAKE.visible=ck;if(ck){const wk=sid==='key'?smoother(seg(t,A('isinya')-.1,A('isinya')+.4)):0;const wd=CAKE.getObjectByName('wedge');wd.position.set(Math.sin(.42)*wk*.22,0,Math.cos(.42)*wk*.22);const ky=CAKE.getObjectByName('key');ky.visible=sid==='key';ky.position.y=.08+wk*.12;ky.rotation.x=wk*.6}
     fcard.visible=cd}
   pop3D(Y.kre,t,A('berisik'),CS.localToWorld(V(0,2.12,0)).toArray(),.12,-.35,sid==='noisy');pop3D(Y.srek,t,A('robek'),CS.localToWorld(V(0,2.12,0)).toArray(),.12,-.35,sid==='tear');pop3D(Y.bsh,t,A('basah')+.3,CS.localToWorld(V(0,2.12,0)).toArray(),.12,-.35,sid==='wet');pop3D(Y.kunci,t,A('kunci'),CS.localToWorld(V(0,2.0,0)).toArray(),.12,-.35,sid==='key')}
  amalCard.visible=okCard.visible=false;pop3D(Y.amal,t,shS.t0+.2,[PD.x-.4,1.6,PD.z+.1],.16,0,sid==='charity');pop3D(Y.pals,t,A('palsu'),[PD.x-.4,1.35,PD.z+.1],.14,0,sid==='charity');pop3D(Y.aman,t,A('aman')-.1,[PD.x+.6,1.65,PD.z+.3],.15,0,sid==='safe');
  cakeCard.visible=freeCard.visible=false;
  // Opa
  const showH=HOST_SHOTS.includes(sid);host.visible=showH;hostShadow.visible=showH;
  if(showH){let hp=[2.7,9.0],st={expr:'smirk'};
    if(sid==='noisy')st={expr:'grin',armL:[1.5,.1],handL:'point',armR:[.25,.2],handR:'baton',look:-1};
    if(sid==='tear')st={expr:'shock',armL:[2.4,.4],handL:'open',armR:[.25,.2],handR:'baton',look:-1};
    if(sid==='wet')st={expr:'deadpan',armL:[1.5,.1],handL:'point',armR:[.25,.2],handR:'baton',look:-1};
    if(sid==='marker')st={expr:'smirk',armR:[2.4,1.6],handR:'open',armL:[.25,.2],handL:'baton'};
    if(sid==='sial')st={expr:'deadpan',armR:[.25,.2],handR:'baton'};
    if(sid==='cake')st={expr:'grin',armL:[1.5,.1],handL:'point',armR:[.25,.2],handR:'baton',look:-1};
    if(sid==='key')st={expr:'shock',armL:[2.4,.4],handL:'open',armR:[.25,.2],handR:'baton',look:-1};
    if(sid==='final1')st={expr:'smirk',armR:[1.4,.5],handR:'open',armL:[.25,.2],handL:'baton'};
    if(sid==='card')st={expr:'grin',armL:[1.5,.1],handL:'point',armR:[.25,.2],handR:'baton',look:-1};
    if(sid==='final2')st={expr:'wink',armR:[1.6,1.6],handR:'fist',armL:[.2,.2]};
    const cont=['tear','wet','key','card','final2'].includes(sid);const pop=cont?1:backOut((t-shS.t0)/.3);
    host.scale.setScalar(Math.max(.05,pop));host.position.set(hp[0],0,hp[1]);hostShadow.position.set(hp[0]+.12,.08,hp[1]);hostShadow.scale.set(1.1*pop,.42*pop,1);
    const talk=speaking(t)?+(.25+.75*Math.abs(Math.sin(t*15.7))).toFixed(1):0;
    redraw(host,{...st,talk,blink:blinkAt(t+1.7),bob:Math.round(Math.sin(t*3)*3),wind:+(Math.sin(t*1.7)*.8).toFixed(2)});billboardY(host)}
  // 3D text
  pop3D(Y.ww,t,A('perang',1),[0,8,-8],2.0,0,sid==='ww2');
  pop3D(Y.mi9,t,A('mi9'),[OF.x-.6,3.6,OF.z-1.6],.8,0,sid==='mi9');
  pop3D(Y.wd,t,A('waddingtons'),[PW.x,5.2,PW.z-2],1.0,0,sid==='wadd');
