// 023 — Project Stargate: two decades of US "psychic spies" (c. 1978–1995).
//@@SET
const NOTXT=()=>{const g=new THREE.Group();g.userData.noFit=1;return g}; /* [uji] teks dibuang demi layar bersih */
CINE={light:{sun:1.6,hemi:.5,fill:.85,el:[10,22],exp:1.1},bloom:{amt:.45,th:1},grade:{split:.5,warm:.5,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.6,cool:.4},flash:'#ffe2b0',noHookFlash:true};
ENVOPT={particles:'leaves',birds:3,wind:1,indoor:[[-40,0,9],[40,0,9]],clouds:false,_cn:14};
TOWN.forEach(o=>o.visible=false);
makeGround({kind:'meadow',amp:1,hill:18,pads:[[0,0,24],[-40,0,12],[40,0,12],[70,-10,22]],tufts:1200,rocks:40,seed:23});
// ---- viewing room (x=-40): dim, desk + lamp, viewer + monitor ----
const RM=V(-40,0,0);const room=makeRoom({pos:RM,w:11,d:9,h:4,wall:'#8a8f86',wains:'#3e3a34',floor:'#4e4640',window:false,lampI:10,lampCol:'#ffd8a0',kit:'mr-023-0'});
const dsk=PK.desk({wood:'#4a3426'});dsk.scale.setScalar(1.3);dsk.position.set(RM.x,0,RM.z-1);scene.add(dsk);
const dl=new THREE.PointLight('#ffd89a',16,6,1.4);dl.position.set(RM.x-.6,1.9,RM.z-1.2);scene.add(dl);
const paper=cardMesh(420,560,.42,(g,s)=>{g.fillStyle='#f4efe2';g.fillRect(0,0,420,560);g.strokeStyle='#2a2a32';g.lineWidth=4;g.lineCap='round';const k=s.k||0,w=s.what||0;
  g.fillStyle='#2a2a32';g.font='700 22px Poppins, Arial';g.fillText('SESI #'+(214+w),20,36);g.beginPath();
  if(w===0){g.moveTo(60,420);g.lineTo(60,250);g.lineTo(200,170);g.lineTo(340,250);g.lineTo(340,420);g.moveTo(170,420);g.lineTo(170,330);g.lineTo(230,330);g.lineTo(230,420)}
  else if(w===1){g.moveTo(40,330);g.quadraticCurveTo(210,430,380,330);g.moveTo(120,330);g.lineTo(150,250);g.lineTo(260,250);g.lineTo(280,330);g.moveTo(200,250);g.lineTo(200,160)}
  else{g.moveTo(20,430);g.lineTo(130,220);g.lineTo(200,330);g.lineTo(290,150);g.lineTo(400,430)}
  g.setLineDash([2000]);g.lineDashOffset=2000*(1-k);g.stroke();g.setLineDash([]);if(s.stamp){g.save();g.translate(210,300);g.rotate(-.3);g.strokeStyle='#c0302f';g.lineWidth=8;g.strokeRect(-170,-46,340,92);g.fillStyle='#c0302f';g.font='900 40px Poppins, Arial';g.textAlign='center';g.fillText('TIDAK BERGUNA',0,14);g.restore()}});
paper.visible=false;scene.add(paper);
const env=cardMesh(420,300,.4,(g,s)=>{g.fillStyle='#d8c08a';g.fillRect(0,0,420,300);g.strokeStyle='#8a6a3a';g.lineWidth=6;g.beginPath();g.moveTo(0,0);g.lineTo(210,150);g.lineTo(420,0);g.stroke();g.fillStyle='#c0302f';g.beginPath();g.arc(210,150,26,0,7);g.fill();g.fillStyle='#2a2a32';g.font='800 30px Poppins, Arial';g.fillText('KOORDINAT: 37°N 55°E',30,270)});env.visible=false;scene.add(env);
// ---- Soviet lab rumour (x=40) ----
const SO=V(40,0,0);makeRoom({pos:SO,w:11,d:9,h:4,wall:'#b9b4a0',wains:'#46423a',floor:'#5a5048',kit:'mr-023-1'});const sdesk=PK.desk({wood:'#3a2a1e'});sdesk.scale.setScalar(1.3);sdesk.position.set(SO.x,0,SO.z-1.4);scene.add(sdesk);
const main=PK.mainframe?PK.mainframe():null;if(main){main.position.set(SO.x-3,0,SO.z-3.4);scene.add(main)}
// ---- old wooden barracks HQ (x=70) ----
const BX=V(70,0,-10);const bar=formaBarracks();bar.position.copy(BX);scene.add(bar);
// ---- ±$20 juta = 20 balok uang (100 ikat × $10.000) di atas palet, tersusun satu per satu ----
const PAL=new THREE.Group();PAL.position.set(BX.x-.55,0,BX.z+6.3);PAL.rotation.y=-.3;scene.add(PAL);PAL.visible=false;{const wd=new THREE.MeshStandardMaterial({map:rep(TX.wood,1,1),color:'#9a7a4e',roughness:.85});
 PAL.add(mesh(new THREE.BoxGeometry(1.25,.03,1.0).translate(0,.135,0),wd));[-.5,0,.5].forEach(x=>PAL.add(mesh(new THREE.BoxGeometry(.1,.12,1.0).translate(x,.06,0),wd)))}
const BLK=[...Array(20)].map((_,i)=>{const b=PK.cashBlock({solid:true}),L=i<12?0:1,j=i<12?i:i-12;b.position.set(-.47+(j%4)*.315,.15+L*.113,-.34+Math.floor(j/4)*.34);PAL.add(b);return b});
const DRIP=[...Array(24)].map(()=>{const d=mesh(new THREE.SphereGeometry(.05,6,4).scale(1,1.8,1),new THREE.MeshStandardMaterial({color:'#9ac0d8',roughness:.1,transparent:true,opacity:.8}),false,false);d.visible=false;scene.add(d);return d});
// ---- sea with the "new Soviet submarine" (SY=-200) ----
const SY=-200;const sea=makeSea({pos:V(0,SY,0),color:'#24485e'});const sub=PK.submarine();sub.position.set(0,SY+.2,0);scene.add(sub);
// ---- people ----
const viewer=charCard('viewer',1.8);scene.add(viewer);const mon=charCard('officer',1.84);scene.add(mon);const sci=charCard('soviet',1.84);scene.add(sci);const sci2=charCard('engineer',1.8);scene.add(sci2);
const eva=[charCard('suit',1.84),charCard('scholar',1.8)];eva.forEach(c=>scene.add(c));
const FX=fxPool(24);
// ---- cards ----
const rvCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const tgtCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const keyCard=new THREE.Group(); /* [uji] kartu tak terpakai */
Object.assign(Y,{y20:NOTXT(),y70:NOTXT(),sg:makeYear('STARGATE'),y95:NOTXT(),usd:NOTXT(),rv:NOTXT(),tS:NOTXT(),tP:NOTXT(),tK:NOTXT(),mirip:NOTXT()});
makeMist([{c:V(70,0,-120),r:[200,50],n:24,s:[30,60],y:[1,7],op:.3},{c:V(40,0,-60),r:[300,260],n:22,s:[60,120],y:[70,110],op:.45,drift:3}],{seed:23});
// ---- maquettes on the session desk: target map → "lucky" sketch vs the real thing → the lost motorbike key ----
const DT=1.05,DM=V(RM.x+.25,DT,RM.z-1);
const tgt=new THREE.Group();tgt.position.copy(DM);scene.add(tgt);tgt.visible=false;
{const c=document.createElement('canvas');c.width=512;c.height=320;const g=c.getContext('2d');g.fillStyle='#3f6f8a';g.fillRect(0,0,512,320);g.fillStyle='#b8a878';g.beginPath();g.moveTo(0,40);g.bezierCurveTo(160,20,240,140,330,110);g.bezierCurveTo(420,80,470,180,512,160);g.lineTo(512,0);g.lineTo(0,0);g.fill();
 g.beginPath();g.moveTo(0,320);g.lineTo(0,250);g.bezierCurveTo(120,210,170,290,260,270);g.lineTo(260,320);g.fill();g.strokeStyle='rgba(40,40,50,.25)';g.lineWidth=1;for(let i=0;i<512;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i,320);g.stroke()}for(let j=0;j<320;j+=32){g.beginPath();g.moveTo(0,j);g.lineTo(512,j);g.stroke()}
 const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tgt.add(mesh(new THREE.BoxGeometry(.9,.012,.56).translate(0,.006,0),[0,1,2,3,4,5].map(i=>i===2?new THREE.MeshStandardMaterial({map:tx,roughness:.9}):new THREE.MeshStandardMaterial({color:'#6a5a44'}))))}
const pinM=new THREE.MeshStandardMaterial({color:'#d8382c',roughness:.4}),PINS=[[-.28,-.15],[.08,-.17],[.25,.15]].map(([x,z])=>{const g=new THREE.Group();g.add(mesh(new THREE.CylinderGeometry(.003,.003,.07,6).translate(0,.035,0),new THREE.MeshStandardMaterial({color:'#bbb'})));g.add(mesh(new THREE.SphereGeometry(.012,10,8).translate(0,.072,0),pinM));g.position.set(x,.012,z);tgt.add(g);return g});
{const hm=new THREE.MeshStandardMaterial({color:'#cdb894'}),rf=new THREE.MeshStandardMaterial({color:'#8a3a2a'});tgt.add(mesh(new THREE.BoxGeometry(.05,.035,.04).translate(-.28,.03,-.08),hm));tgt.add(mesh(new THREE.ConeGeometry(.04,.03,4).rotateY(Math.PI/4).translate(-.28,.062,-.08),rf));
 [0,1].forEach(i=>tgt.add(mesh(new THREE.BoxGeometry(.05,.025,.035).translate(.05+i*.06,.024,-.1),new THREE.MeshStandardMaterial({color:'#8a9088'}))))}
const mSub=PK.submarine();{const b=new THREE.Box3().setFromObject(mSub);const L=b.max.x-b.min.x||1;mSub.scale.setScalar(.14/L)}mSub.position.set(.25,.014,.22);tgt.add(mSub);
const peaks=new THREE.Group();peaks.add(mesh(new THREE.ConeGeometry(.09,.16,5).translate(-.05,.08,0),new THREE.MeshStandardMaterial({color:'#7a8a6a',flatShading:true})));peaks.add(mesh(new THREE.ConeGeometry(.07,.12,5).translate(.08,.06,.02),new THREE.MeshStandardMaterial({color:'#6a7a5a',flatShading:true})));peaks.position.set(DM.x+.18,DT,DM.z+.05);scene.add(peaks);peaks.visible=false;
const room2=new THREE.Group();room2.position.copy(DM);scene.add(room2);room2.visible=false;
{const fl=new THREE.MeshStandardMaterial({map:rep(TX.wood,2,1),color:'#a07a52'}),wl=new THREE.MeshStandardMaterial({color:'#c9bfa6'});room2.add(mesh(new THREE.BoxGeometry(.9,.02,.56).translate(0,.01,0),fl));room2.add(mesh(new THREE.BoxGeometry(.9,.3,.02).translate(0,.16,-.27),wl));room2.add(mesh(new THREE.BoxGeometry(.02,.3,.56).translate(-.44,.16,0),wl));
 room2.add(mesh(new THREE.BoxGeometry(.5,.012,.3).translate(.05,.026,.02),new THREE.MeshStandardMaterial({color:'#8a2a3a',roughness:.95})));
 const sf=new THREE.MeshStandardMaterial({color:'#4a6a8a',roughness:.8});room2.add(mesh(new THREE.BoxGeometry(.36,.05,.12).translate(.05,.06,-.18),sf));room2.add(mesh(new THREE.BoxGeometry(.36,.1,.04).translate(.05,.1,-.23),sf));[-.17,.17].forEach(x=>room2.add(mesh(new THREE.BoxGeometry(.03,.07,.12).translate(.05+x,.07,-.18),sf)));
 [[-.12,-.24],[.22,-.24],[-.12,-.12],[.22,-.12]].forEach(([x,z])=>room2.add(mesh(new THREE.BoxGeometry(.012,.035,.012).translate(x,.03,z),new THREE.MeshStandardMaterial({color:'#2a2522'}))))}
const key=new THREE.Group();{const gm=new THREE.MeshStandardMaterial({color:'#e3bf55',roughness:.3,metalness:.6,emissive:'#3a2a05'});key.add(mesh(new THREE.TorusGeometry(.012,.004,8,16).rotateX(Math.PI/2),gm));key.add(mesh(new THREE.BoxGeometry(.04,.004,.008).translate(.03,0,0),gm));key.add(mesh(new THREE.BoxGeometry(.006,.004,.01).translate(.045,0,.008),gm))}key.position.set(.02,.036,-.085);key.rotation.y=.5;   /* half under the sofa: the audience sees it, the 'psychic' doesn't */room2.add(key);
const dukun=charCard('viewer',1.8);dukun.scale.setScalar(.1);scene.add(dukun);dukun.visible=false;
const yrs=cardMesh(640,360,3.4,(g,s)=>{g.clearRect(0,0,640,360);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.font='900 220px Poppins, Arial Black, sans-serif';g.lineWidth=30;g.strokeStyle='#0b0b0b';g.strokeText(s.n,320,140);g.fillStyle='#ffd21f';g.fillText(s.n,320,140);
  g.font='900 70px Poppins, Arial Black, sans-serif';g.lineWidth=16;g.strokeText('TAHUN',320,305);g.fillStyle='#ffffff';g.fillText('TAHUN',320,305)});yrs.visible=false;scene.add(yrs);
//@@STORY
MUSIC_MODE='eerie';PRESET_B='day';
const PROPER=new Set(['amerika','soviet','stargate']);
const FIX={'stargeit':'Stargate','stargeit.':'Stargate.','rimot':'remote','viwing':'viewing','viwing.':'viewing.'};
const t_hookEnd=A('tahun',2);
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "Amerika pernah membayar paranormal..." → 'paranormal' = viewer | flash-forward | eerie,heartbeat | O(RM,[-.8,1.6,1.8],[-.5,1.6,1.3],[-.4,1.5,-1.6]) fov34 | viewer | 1.33s
// h2 | "untuk memata-matai Soviet." → 'memata-matai' = paper | cerita | pen,thud |  | paper | 2.87s
// h3 | "Selama dua puluh tahun." → Opa | opa | pop |  | Opa | -
// y70 | "Tahun 70-an, beredar kabar" → 'kabar' = sci | cerita | timpani,radio | O(SO,[.6,1.2,6.4],[.3,1.25,5.6],[.1,1.7,-1.6]) fov48 | sci | 7.23s
// y70b | "Soviet meneliti kekuatan pikiran." → 'pikiran' = sci | glide | zap | O(SO,[-2.1,1.5,3.6],[-1.9,1.5,3.2],[-1,1.4,-1]) fov40 | sci | 8.96s
// race | "Amerika tak mau ketinggalan." → 'ketinggalan' = eva[0],mon | cerita | steps,paper,zap | O(SO,[.2,1.15,6],[.2,1.2,5.2],[.2,1.5,-.8]) fov48 | eva[0],mon | 10.73s
// name | "Maka dimulailah program rahasia yang" → 'program' = bar | cerita | - |  | bar | 12.60s
// name2 | "belakangan bernama Stargate." → 'stargate' = Y.sg | glide | timpani,eerie | O(BX,[-6,1.4,12],[-5,1.4,10.5],[0,4,0]) fov46 | Y.sg | 14.82s
// concept | "Konsepnya disebut remote viewing." → Opa | opa | pop |  | Opa | -
// sit | "Seseorang duduk diam di ruangan," → 'duduk' = viewer | cerita | creak,tick | O(RM,[2.6,1.7,4.4],[2.2,1.7,3.8],[-.2,1.2,-1]) fov42 | viewer | 18.38s
// env | "diberi koordinat atau amplop tertutup," → 'amplop' = env | glide | paper | O(V(RM.x+.5,1.05,RM.z-.55),[.1,.6,.45],[.05,.5,. fov34 | env | 21.10s
// mind | "lalu mencoba melihat lokasi yang jauh..." → 'melihat' = viewer | cerita | eerie,heartbeat | O(RM,[-1.6,1.6,2],[-1.2,1.6,1.6],[-.4,1.6,-1.6]) fov36 | viewer | 22.89s
// mind2 | "dengan pikirannya." → 'pikirannya' = viewer | glide | - | O(RM,[-.6,1.5,.5],[-.5,1.5,.2],[-.4,1.6,-1.9]) fov36 | viewer | 25.36s
// draw | "Dia menggambar apa yang muncul di kepala:" → 'menggambar' = paper | cerita | pen | O(P0,[0,1.0,.6],[0,.9,.5],[0,0,-.04]) fov36 | paper | 26.55s
// draw2 | "bangunan, kapal, pegunungan." → 'kapal' = paper | glide | - | O(P0,[.15,.75,.45],[.12,.7,.38],[0,0,-.04]) fov36 | paper | 29.72s
// targets | "Para mata-mata pikiran ini diminta mencari" → 'mencari' = tgt | cerita | pop | V(-.04,.05,0)) fov9 | tgt | 33.11s
// targets2 | "sandera, pangkalan rahasia, sampai" → 'pangkalan' = tgt | glide | - |  fov9 | tgt | 34.15s
// sub | "kapal selam baru Soviet." → 'selam' = sub | cerita | ping,underwater | O(subP(t),[-16,.7,16],[-11,.6,12],[0,1.8,0]) fov44 | sub | 36.03s
// hq | "Markasnya? Barak kayu tua yang" → 'barak' = bar | cerita | creak |  | bar | 38.34s
// hq2 | "atapnya bocor." → 'bocor' = bar | glide | splash,click | O(BX,[4,1.6,10],[3.4,1.6,9],[0,3.2,0]) fov46 | bar | 40.02s
// luck | "Untungnya, sesekali ada gambar yang kebetulan" → Opa | opa | pop | V(.1,.35,-.5)) fov9 | Opa | -
// luck2 | "mirip target." → Opa | opa | - |  fov9 | Opa | -
// sial | "Sialnya..." → Opa | opa · glide | whoosh |  | Opa | -
// eval | "tahun 1995 hasilnya" → 'hasilnya' = eva | cerita | timpani,paper | O(SO,[0,1.5,6.2],[0,1.5,5.4],[0,1.3,-1.6]) fov48 | eva | 47.19s
// eval2 | "dievaluasi ulang." → 'ulang' = eva | glide | - | O(SO,[0,1.6,3],[0,1.6,2.6],[0,1.5,-2.4]) fov44 | eva | 48.26s
// verdict | "Kesimpulannya: tidak satu pun" → 'tidak' = paper | cerita | - | O(V(SO.x,1.05,SO.z-1.2),[0,1.0,.6],[0,.9,.5],[0, fov36 | paper | 50.02s
// verdict2 | "laporan yang benar-benar berguna untuk" → 'berguna' = eva | cerita | stamp | O(SO,[1.4,1.5,2.4],[1.2,1.5,2],[0,1.5,-2.4]) fov42 | eva | 52.29s
// verdict3 | "operasi intelijen." → 'intelijen' = paper | glide | - | O(V(SO.x,1.05,SO.z-1.2),[.5,.9,.6],[.45,.85,.5], fov36 | paper | 53.53s
// closed | "Program sekitar dua puluh juta" → 'juta' = bar | cerita | - | O(BX,B(s.id)==='hq'?[16,1.2,20]:[-16,1.4,22],B(s fov46 | bar | 55.93s
// closed2 | "dolar itu pun ditutup." → 'ditutup' = mon | glide | crash,click | O(BX,[-4.8,1.5,10.6],[-4.4,1.5,10],[-2,1.4,6]) fov42 | mon | 57.13s
// game1 | "Bayangkan bayar orang pintar buat cari" → Opa | opa | pop | V(0,.06,0)) fov9 | Opa | -
// game1b | "kunci motor... dua puluh tahun," → Opa | opa · glide | - |  fov9 | Opa | -
// game2 | "kuncinya belum ketemu." → Opa | opa | squawk,whoosh | A('belum')-.2,s.t1+.1)),K=key.getWorldPosition(V fov9 | Opa | -
// final1 | "Karena kadang, senjata rahasia paling aneh..." → Opa | opa · glide | - |  | Opa | -
// final2 | "lahir dari takut ketinggalan." → Opa | opa | - | B(s.id)] | Opa | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[[0,'h1'],[A('untuk'),'h2'],[A('selama'),'h3'],
  [A('tahun',2),'y70'],[A('soviet',2),'y70b'],[A('amerika',2),'race'],[A('maka'),'name'],[A('belakangan'),'name2'],[A('konsepnya'),'concept'],[A('seseorang'),'sit'],[A('diberi'),'env'],[A('lalu'),'mind'],[A('dengan'),'mind2'],
  [A('dia'),'draw'],[A('bangunan'),'draw2'],[A('para'),'targets'],[A('sandera'),'targets2'],[A('kapal',2),'sub'],[A('markasnya'),'hq'],[A('atapnya'),'hq2'],[A('untungnya'),'luck'],[A('mirip'),'luck2'],
  [A('sialnya'),'sial'],[A('tahun',3),'eval'],[A('dievaluasi'),'eval2'],[A('kesimpulannya'),'verdict'],[A('laporan'),'verdict2'],[A('operasi'),'verdict3'],[A('program',2),'closed'],[A('dolar'),'closed2'],
  [A('bayangkan'),'game1'],[A('kunci'),'game1b'],[A('kuncinya'),'game2'],[A('karena'),'final1'],[A('lahir'),'final2'],[END+5,'end']];
// [923] sub-shot → set asal
const BASE={y70b:'y70',name2:'name',mind2:'mind',draw2:'draw',targets2:'targets',hq2:'hq',luck2:'luck',eval2:'eval',verdict2:'eval',verdict3:'verdict',closed2:'closed',game1b:'game1'},B=id=>BASE[id]||id;
const HOST_SHOTS=['h3','concept','luck','luck2','sial','game1','game1b','game2','final1','final2'];
const FLASH_FWD=['h1']; // hook = klimaks: si "mata-mata pikiran" sedang beraksi
const GLIDE={env:0.8,sial:0.8,final1:0.8,y70b:.6,name2:.8,mind2:.6,draw2:.5,targets2:.6,hq2:.7,eval2:.6,verdict3:.6,closed2:.7,game1b:.6};
CAP_HIDE.push([A('dua',1),A('tahun',1,true)],[A('tahun',2),A('70-an',1,true)],[A('tahun',3),A('1995',1,true)],[A('dua',2),A('dolar',1,true)]);
const DIPS=[[A('tahun',2),'#0b0d14',.25],[A('sialnya'),'#000000',.2]];
const IRIS=[[A('bayangkan'),.5],[A('karena'),.5]];
const FLASHES=[];
const IMPACTS=[[.05,.04],[A('soviet',1),.05],[A('tahun',1),.05],[A('stargate'),.05],[A('bocor'),.05],[A('berguna'),.07],[A('ditutup'),.06]];
const subP=t=>V(-6+t*.6,SY+.2,0);
// Opa at the HQ: the leaky old wooden barracks (front face z≈-6.9)
const OP=V(68.5,0,-2.4);
const HS={h3:{c:[3.2,1.5,6.4],c1:[2.9,1.5,5.8],l:[-1.5,2.2,-6],fov:44,roll:3},concept:{c:[-3.4,1.6,6.2],c1:[-3.1,1.6,5.6],l:[1.6,2.2,-6],fov:44,roll:-3},
  sial:{c:[3.0,1.6,6.2],c1:[2.7,1.6,5.7],l:[-1.4,2.2,-6],fov:42,roll:-3},final1:{c:[-2.6,1.65,6.4],c1:[-2.3,1.7,5.8],l:[1.3,2.2,-6],fov:42,roll:2},final2:{c:[1.0,1.85,3.2],c1:[.9,1.85,2.7],l:[.1,1.95,0],fov:36,roll:0}};
const OL=a=>V(OP.x+a[0],a[1],OP.z+a[2]);
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'day',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};
  const DIM=()=>{r.preset=.3;r.pb='night'},P0=V(RM.x-.55,1.05,RM.z-.75);
  switch(B(s.id)){
    case 'h1': O(RM,[-.8,1.6,1.8],[-.5,1.6,1.3],[-.4,1.5,-1.6]);DIM();r.fov=34;r.creep=0;r.roll=-4+lt*2;break;
    case 'h2': case 'draw': O(P0,[0,1.0,.6],[0,.9,.5],[0,0,-.04]);DIM();r.fov=36;r.creep=0;break;
    case 'y70': O(SO,[.6,1.2,6.4],[.3,1.25,5.6],[.1,1.7,-1.6]);r.preset=.5;r.pb='golden';r.fill=1.5;r.fov=48;r.roll=-3;break;
    case 'race': O(SO,[.2,1.15,6],[.2,1.2,5.2],[.2,1.5,-.8]);r.pos.add(CAM.shake(t,.025,1,3));r.preset=.5;r.pb='golden';r.fill=1.5;r.fov=48;r.roll=4;break;
    case 'name': case 'hq': case 'closed': if(s.id==='closed'){O(BX,[-2.6,1.55,9.4],[-2.2,1.45,8.8],[-.75,.35,6.3]);r.pb='golden';r.fill=1.5;r.fov=44;r.creep=0;break}O(BX,B(s.id)==='hq'?[16,1.2,20]:[-16,1.4,22],B(s.id)==='hq'?[11,1.1,16]:[-12,1.3,18],[0,3,0]);r.pb=B(s.id)==='hq'?'storm':(B(s.id)==='closed'?'golden':'day');r.fill=1.5;r.roll=B(s.id)==='closed'?-3:0;r.fov=46;r.creep=0;break;
    case 'sit': O(RM,[2.6,1.7,4.4],[2.2,1.7,3.8],[-.2,1.2,-1]);DIM();r.fov=42;break;
    case 'env': O(V(RM.x+.5,1.05,RM.z-.55),[.1,.6,.45],[.05,.5,.35],[0,0,0]);DIM();r.fov=34;r.creep=0;break;
    case 'mind': O(RM,[-1.6,1.6,2],[-1.2,1.6,1.6],[-.4,1.6,-1.6]);DIM();r.fov=36;break;
    case 'sub': O(subP(t),[-16,.7,16],[-11,.6,12],[0,1.8,0]);r.pos.add(CAM.shake(t,.04,1.1,5));r.pb='sea';r.preset=.5;r.fill=1.8;r.fov=44;r.creep=0;break;
    case 'verdict': O(V(SO.x,1.05,SO.z-1.2),[0,1.0,.6],[0,.9,.5],[0,0,-.04]);r.preset=.5;r.pb='golden';r.fill=1.4;r.fov=36;r.creep=0;break;
    case 'eval': O(SO,[0,1.5,6.2],[0,1.5,5.4],[0,1.3,-1.6]);r.preset=.5;r.pb='golden';r.fill=1.5;r.fov=48;r.focus=V(SO.x,1.05,SO.z-1.2);break;
    case 'h3': case 'concept': case 'sial': case 'final1': case 'final2': {const h=HS[B(s.id)];r.pos=P3(OL(h.c).toArray(),OL(h.c1).toArray(),sp);r.look=OL(h.l);r.fov=h.fov;r.roll=h.roll;r.pb=B(s.id)==='sial'?'storm':'day';r.creep=.0012;r.focus=OP.clone().add(V(0,1.6,0));r.fstop=2.2}break;
    case 'targets': {const L=DM.clone().add(V(-.04,.05,0));r.pos=CAM.iso(L,lerp(24,16,sp),42,lerp(1.75,1.55,sp));r.look=L;r.fov=9;DIM();r.fill=1.6;r.focus=L;r.fstop=2.8}break;   /* target map on the session desk */
    case 'luck': {const L=DM.clone().add(V(.1,.35,-.5));r.pos=CAM.iso(L,lerp(14,20,sp),16,lerp(2.6,2.4,sp));r.look=L;DIM();r.fill=1.6;r.fov=9;r.focus=DM.clone();r.fstop=2.8}break;
    case 'game1': {const L=DM.clone().add(V(0,.06,0));r.pos=CAM.iso(L,lerp(28,20,sp),32,lerp(1.05,.85,sp));r.look=L;r.fov=9;DIM();r.fill=1.6;r.focus=L;r.fstop=2.8}break;
    case 'game2': {const k=smoother(seg(t,A('belum')-.2,s.t1+.1)),K=key.getWorldPosition(V(0,0,0)),L=K.clone().lerp(DM.clone().add(V(.1,.4,-.6)),k);r.pos=CAM.iso(L,lerp(20,16,k),lerp(34,16,k),lerp(.45,3.1,k));r.look=L;r.fov=9;DIM();r.fill=1.6;r.focus=K;r.fstop=2.8}break;
    default: hostCam(r,O,['concept','targets','luck','game1','game2'].includes(s.id));
  }
  {const TL=DM.clone().add(V(-.04,.05,0)),LL=DM.clone().add(V(.03,.2,.1)),GL0=DM.clone().add(V(0,.06,0));
  switch(s.id){ // [923] sudut kamera sub-shot
    case 'y70b': O(SO,[-2.1,1.5,3.6],[-1.9,1.5,3.2],[-1,1.4,-1]);r.fov=40;break;
    case 'name2': O(BX,[-6,1.4,12],[-5,1.4,10.5],[0,4,0]);r.fov=46;break;
    case 'mind': O(RM,[-1.8,1.6,2.8],[-1.5,1.6,2.4],[-.4,1.45,-1.6]);r.fov=38;break;
    case 'mind2': O(RM,[-.6,1.5,.5],[-.5,1.5,.2],[-.4,1.6,-1.9]);r.fov=36;break;
    case 'draw2': O(P0,[.15,.75,.45],[.12,.7,.38],[0,0,-.04]);r.fov=36;break;
    case 'targets2': r.pos=CAM.iso(TL,lerp(-8,-14,sp),50,1.3);r.look=TL;r.fov=9;r.focus=TL;break;
    case 'hq2': O(BX,[4,1.6,10],[3.4,1.6,9],[0,3.2,0]);r.fov=46;break;
    case 'luck2': r.pos=CAM.iso(LL,lerp(30,24,sp),24,1.9);r.look=LL;r.fov=9;r.focus=LL;break;
    case 'eval2': O(SO,[0,1.6,3],[0,1.6,2.6],[0,1.5,-2.4]);r.fov=44;break;
    case 'verdict2': O(SO,[1.4,1.5,2.4],[1.2,1.5,2],[0,1.5,-2.4]);r.fov=42;break;
    case 'verdict3': O(V(SO.x,1.05,SO.z-1.2),[.5,.9,.6],[.45,.85,.5],[0,0,0]);r.fov=36;break;
    case 'closed2': O(BX,[-4.8,1.5,10.6],[-4.4,1.5,10],[-2,1.4,6]);r.fov=42;break;
    case 'game1b': r.pos=CAM.iso(GL0,lerp(-4,-10,sp),30,.8);r.look=GL0;r.fov=9;break;
  }}
  r.pos.add(CAM.hand(t,r.pos,r.look,.003,s.i));
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}

// Narasi → Layar (STANDAR 001)
const SUBJ={
  h1:{say:'paranormal',at:subjBox(viewer)}, h2:{say:'memata-matai',at:subjBox(paper)}, y70:{say:'kabar',at:subjBox(sci)}, y70b:{say:'pikiran',at:subjBox(sci)}, race:{say:'ketinggalan',at:subjBox(eva[0],mon)},
  name:{say:'program',at:subjBox(bar)}, name2:{say:'stargate',at:subjBox(Y.sg)}, sit:{say:'duduk',at:subjBox(viewer)}, env:{say:'amplop',at:subjBox(env)}, mind:{say:'melihat',at:subjBox(viewer)}, mind2:{say:'pikirannya',at:subjBox(viewer)},
  draw:{say:'menggambar',at:subjBox(paper)}, draw2:{say:'kapal',at:subjBox(paper)}, targets:{say:'mencari',at:subjBox(tgt)}, targets2:{say:'pangkalan',at:subjBox(tgt)}, sub:{say:'selam',at:subjBox(sub)},
  hq:{say:'barak',at:subjBox(bar)}, hq2:{say:'bocor',at:subjBox(bar)}, eval:{say:'hasilnya',at:subjBox(...eva)}, eval2:{say:'ulang',at:subjBox(...eva)},
  verdict:{say:'tidak',at:subjBox(paper)}, verdict2:{say:'berguna',at:subjBox(...eva)}, verdict3:{say:'intelijen',at:subjBox(paper)}, closed:{say:'juta',at:subjBox(PAL)}, closed2:{say:'ditutup',at:subjBox(mon)},
};
// QA_OK — ditinjau 6 Des 2026 (contact sheet + frame CAM): temuan qa-clip ini sengaja/positif palsu.
//   PROP/CHAR = kotak-batas grup yang bertumpuk (deret kendaraan, bangunan latar, benda di dalam tenda/ruang, benda parkir di y −200)
//   CAM = kamera di dalam kotak-batas grup besar (interior sengaja: tenda, kabin, terowongan; atau grup latar), frame dicek bersih
//   EDGE = figuran di tepi frame pada shot rapat, bukan subjek
const QA_OK={'*':[],
  verdict2:["EDGE char:scholar"],
  y70b:["EDGE char:engineer"]};
// LIGHT_FIX — cahaya terbaca per shot (tools/qa-light.mjs --fix): key = lampu lembut dari kamera, exp = pengali eksposur
const LIGHT_FIX={verdict:{exp:0.45},h2:{exp:0.8},draw:{exp:0.8}};
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.eerie(w,3,1);S.heartbeat(w+.3,3,.6)}],[A('untuk'),(S,w)=>S.pen(w,1.4,.9)],[A('soviet',1),(S,w)=>S.thud(w,.6)],[A('selama'),(S,w)=>S.pop(w)],
  [A('tahun',2),(S,w)=>{S.timpani(w);S.radio(w+.3,1,.5)}],[A('pikiran',1),(S,w)=>S.zap(w)],[A('amerika',2),(S,w)=>{S.steps(w,4,.35,.6,1);S.paper(w+.6,.4)}],
  [A('stargate'),(S,w)=>{S.timpani(w);S.eerie(w,2,.6)}],[A('konsepnya'),(S,w)=>S.pop(w)],[A('seseorang'),(S,w)=>{S.creak(w,.5);S.tick(w+.4,4,.4)}],[A('amplop'),(S,w)=>S.paper(w,.5)],
  [A('lalu'),(S,w)=>{S.eerie(w,2.6,.8);S.heartbeat(w,3,.4)}],[A('dia'),(S,w)=>S.pen(w,2.2,1)],[A('para'),(S,w)=>{S.pop(w);S.pop(w+.7);S.pop(w+1.4)}],[A('selam'),(S,w)=>{S.ping(w);S.underwater(w,2,.5)}],
  [A('markasnya'),(S,w)=>S.creak(w,.8)],[A('bocor'),(S,w)=>{S.splash(w,.25);S.click(w+.3,.5);S.click(w+.8,.5)}],[A('untungnya'),(S,w)=>S.pop(w)],
  [A('sialnya'),(S,w)=>S.whoosh(w)],[A('tahun',3),(S,w)=>{S.timpani(w);S.paper(w+.4,.5)}],[A('berguna'),(S,w)=>S.stamp(w)],[A('ditutup'),(S,w)=>{S.crash(w,.4);S.click(w+.4)}],
  [A('bayangkan'),(S,w)=>S.pop(w)],[A('kuncinya'),(S,w)=>S.squawk(w,.5)],[A('karena')-.15,(S,w)=>S.whoosh(w)],[A('ketinggalan'),(S,w)=>S.zap(w)],
];
function ambience(t){const s=shotAt(t).id;const vr=['h1','h2','sit','env','mind','draw'].includes(s),off=['y70','race','eval','verdict'].includes(s);
  return{engine:0,strain:0,beds:{room:vr||off?.45:0,clock:vr?.5:(off?.25:0),hum:vr?.25:0,rain:s==='hq'?.6:0,wind:['name','hq','closed'].includes(s)?.3:0,birds:s==='name'?.5:0,sea:s==='sub'?.5:0,storm:s==='sub'?.3:0}}}
//@@UPDATE
  const bid=B(sid);
  const shS=shotAt(t),ltS=t-shS.t0;FX.reset();
  sea.visible=bid==='sub';if(sea.visible)sea.userData.waves(t,.6);sub.visible=bid==='sub';if(sub.visible)sub.position.copy(subP(t));
  // paper drawing / envelope on the desk
  const onDesk=['h1','h2','sit','env','mind','draw'].includes(bid);paper.visible=['h2','draw','sit','mind'].includes(bid);env.visible=['env','sit','mind'].includes(bid);
  if(paper.visible){paper.position.set(RM.x-.55,1.05,RM.z-.75);paper.rotation.set(-Math.PI/2,0,0);paper.scale.setScalar(1);const w=bid==='draw'?Math.min(2,Math.floor((t-(bid==='draw'?A('dia'):shS.t0))/1.1)):1;redraw(paper,{k:bid==='h2'||bid==='draw'?+clamp(((t-(bid==='draw'?A('dia'):shS.t0))%1.1)/1).toFixed(2):0,what:w})}
  if(env.visible){env.position.set(RM.x+.5,1.05,RM.z-.55);env.rotation.set(-Math.PI/2,0,.3);redraw(env,{})}
  dl.intensity=onDesk?16+Math.sin(t*7)*1.5:16;
  if(['h1','mind'].includes(bid))ringFx(t,V(RM.x-.4,1.7,RM.z-1.3),V(0,.3,1).normalize(),3,.9,'#a87ad8',2.2);
  // barracks: rain drips through the roof in 'hq'; lights off in 'closed'
  DRIP.forEach((d,i)=>{d.visible=bid==='hq';if(!d.visible)return;const q=(t*1.3+i*.137)%1;d.position.set(BX.x-4+(i%6)*1.6,3.6-q*3.4,BX.z+3-(i%4)*1.2)});
  // people
  [viewer,mon,sci,sci2,...eva].forEach(c=>c.visible=false);
  if(['h1','sit','mind'].includes(bid)){putC(viewer,RM.x-.4,RM.z-1.9,{expr:bid==='sit'?'focus':'dizzy',armR:[1.4,.5],handR:'fist',look:1},t);if(bid==='sit')putC(mon,RM.x+2,RM.z-.2,{expr:'deadpan',look:-1},t)}
  if(['y70'].includes(bid)){putC(sci,SO.x-1,SO.z-1,{expr:'smirk',armR:[2.4,1.4],handR:'point',look:1},t);putC(sci2,SO.x+1.2,SO.z-2.4,{expr:'focus',look:-1},t)}
  if(bid==='race'){putC(eva[0],SO.x-.8,SO.z-.6,{expr:'shock',armL:[2.4,.4],handL:'open',look:1},t);putC(mon,SO.x+1.2,SO.z-1,{expr:'stern',armR:[1.6,.4],handR:'fist',look:-1},t)}
  if(['eval','verdict'].includes(bid)){eva.forEach((c,i)=>bid==='eval'&&putC(c,SO.x-1+i*2,SO.z-2.4,{expr:bid==='verdict'?(i?'smug':'deadpan'):'focus',look:i?-1:1},t));paper.visible=true;paper.position.set(SO.x,1.05,SO.z-1.2);paper.rotation.set(-Math.PI/2,0,0);redraw(paper,{k:1,what:2,stamp:bid==='verdict'&&t>A('berguna')?1:0})}
  if(bid==='closed'){putC(mon,sid==='closed'?BX.x-6.5:BX.x-2,sid==='closed'?BX.z+9:BX.z+6,{expr:'sad',armR:[2.6,.4],handR:'open',look:1},t)}
  // cards
  rvCard.visible=tgtCard.visible=keyCard.visible=false;
  pop3D(Y.rv,t,A('remote'),OP.clone().add(V(.2,3.1,.6)).toArray(),.55,0,bid==='concept');
  {const onT=bid==='targets',onL=bid==='luck',onG=['game1','game2'].includes(bid);tgt.visible=onT||onL;room2.visible=onG;peaks.visible=onL;dukun.visible=onG;
   const T0=[A('sandera'),A('pangkalan'),A('kapal',2)];PINS.forEach((p,i)=>{const k=onL?1:clamp((t-T0[i])/.25);p.visible=k>0;p.position.y=.012+(1-backOut(k))*.12});
   [Y.tS,Y.tP,Y.tK].forEach((y,i)=>{const p=PINS[i].getWorldPosition(V(0,0,0));pop3D(y,t,T0[i],[p.x,p.y+.13,p.z],.038,0,onT)});
   if(onL){paper.visible=true;paper.position.set(DM.x-.12,DT+.01,DM.z+.05);billboardY(paper);redraw(paper,{k:1,what:2});pop3D(Y.mirip,t,A('mirip'),[DM.x+.03,DT+.42,DM.z+.1],.06,0,true)}else Y.mirip.visible=false;
   if(onG){dukun.position.set(DM.x-.25,DT+.02,DM.z+.05);billboardY(dukun);redraw(dukun,{expr:'focus',armR:[2.6,1.7],handR:'open',armL:[2.3,1.6],handL:'open',look:1,blink:blinkAt(t)});
     const yn=bid==='game2'?Math.max(1,Math.min(20,Math.floor(1+19*clamp((t-A('dua',3))/(A('kuncinya')-A('dua',3)))))):0;yrs.visible=yn>0;if(yrs.visible){camera.updateMatrixWorld();const dd=camera.position.distanceTo(V(DM.x,DT,DM.z))*.5,hf=2*dd*Math.tan(THREE.MathUtils.degToRad(camera.fov)/2);yrs.position.copy(camera.position).addScaledVector(V(-.05,.5,.5).unproject(camera).sub(camera.position).normalize(),dd);billboardY(yrs);redraw(yrs,{n:String(yn)});yrs.scale.setScalar(hf*.24/3.4)}   /* sized to the lens: ~24% of frame height */}else yrs.visible=false}
  const ST={h3:'hook',concept:'point',targets:'point',luck:'open',sial:'sad',game1:'point',game2:'shock',final1:'open',final2:'wink'};
  {const h=HS[bid],atDesk=bid==='luck'||(bid==='game2'&&t>A('belum')-.2);const hp=h?[OP.x,OP.z,0]:(atDesk?[RM.x+.6,RM.z-2.3,0]:null);
   hostDo(t,(bid==='game2')?{t0:A('belum')-.2}:shS,!!hp,ST[bid]||'point',['final2'].includes(bid),hp||undefined)}
  // 3D text
  pop3D(Y.y20,t,A('dua',1),[0,4.6,0],1.4,0,bid==='h3');
  pop3D(Y.y70,t,A('70-an'),[SO.x,3.2,SO.z-3],1.1,0,bid==='y70');
  pop3D(Y.sg,t,A('stargate'),[BX.x,8.5,BX.z],3.4,0,bid==='name');
  pop3D(Y.y95,t,A('1995'),[SO.x,3.1,SO.z-3],1,0,bid==='eval');
  PAL.visible=bid==='closed';if(PAL.visible)BLK.forEach((b,i)=>{const t0=A('dua',2)+i*.045;b.visible=t>=t0;b.position.y=(i<12?.15:.263)+Math.max(0,1-(t-t0)/.12)*.5});
  pop3D(Y.usd,t,A('dua',2),[BX.x,8,BX.z],3,0,bid==='closed');
