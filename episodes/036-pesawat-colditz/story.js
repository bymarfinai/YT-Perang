// 036 — The Colditz Cock (1944–45): POWs built a glider in the castle attic; it never flew — until a replica in 2012. Tone: light, admiring. No regime symbols (guards generic).
// palet: putih kapur kastil + atap merah tua · hijau padang rumput · biru-putih kotak-kotak kantong tidur · kayu loteng · navy-merah Opa
//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
CINE={light:{sun:1.6,hemi:.55,fill:.9,el:[12,28],exp:1.1},bloom:{amt:.45,th:1},grade:{split:.45,warm:.55,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.4,cool:.3},flash:'#ffe2b0',noHookFlash:true};
DIRECT={antic:true,eye:1};
ENVOPT={particles:'leaves',birds:8,wind:1.2,indoor:[[-110,0,9]],clouds:false};
TOWN.forEach(o=>o.visible=false);
makeGround({kind:'meadow',amp:1,hill:14,pads:[[0,0,30],[0,-60,60],[-110,0,14]],tufts:1600,rocks:30,seed:36});
const canvasTex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');draw(g);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t};
const checkTex=(n=8)=>{const t=canvasTex(256,256,g=>{for(let y=0;y<n;y++)for(let x=0;x<n;x++){g.fillStyle=(x+y)%2?'#f2f0ea':'#3a5a9a';g.fillRect(x*256/n,y*256/n,256/n+1,256/n+1)}});t.wrapS=t.wrapT=THREE.RepeatWrapping;return t};
// ================= COLDITZ CASTLE on its rock (CS): white wings around a courtyard, roof runway =================
const CS=V(0,0,-60),RY=18;
{// tebing batu di bawah kastil (dulu kotak polos cokelat): kotak bersegmen, titik digeser acak, tekstur batu + kotoran di kaki tebing
 const g=new THREE.BoxGeometry(70,RY,56,18,7,14).translate(0,RY/2,0),p=g.attributes.position,h=(x,y,z)=>{const v=Math.sin(x*.37+z*.21)*Math.cos(y*.53-x*.11)+Math.sin(z*.61+y*.29)*.6;return v};
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);if(y<.01)continue;const n=h(x,y,z),ex=Math.abs(Math.abs(x)-35)<.01,ez=Math.abs(Math.abs(z)-28)<.01;
  if(ex)p.setX(i,x+Math.sign(x)*n*1.6);if(ez)p.setZ(i,z+Math.sign(z)*n*1.6);if(y<RY-.01)p.setY(i,y+n*.6)}
 g.computeVertexNormals();grime(g,0,RY*.55,'#4c4438');const parts=[g];
 for(let i=0;i<26;i++){const a=i/26*Math.PI*2;if(a>1.1&&a<2.0)continue;const bg=new THREE.DodecahedronGeometry(1.2+((i*37)%10)/6,0).toNonIndexed();bg.deleteAttribute('uv');bg.rotateX(i);bg.rotateY(i*2);bg.scale(1,.7,1);bg.translate(Math.cos(a)*37*(Math.abs(Math.cos(a))>.6?1:.8),.6,Math.sin(a)*30*(Math.abs(Math.sin(a))>.6?1:.9));grime(bg,0,3,'#4c4438');parts.push(bg)}
 const gg=g.index?g.toNonIndexed():g;gg.deleteAttribute('uv');parts[0]=gg;
 const rock=mesh(mergeGeos(parts),new THREE.MeshStandardMaterial({color:'#9a9284',vertexColors:true,roughness:1,flatShading:true}));rock.position.copy(CS);scene.add(rock)}
[[-18,-12,0],[18,-12,0],[-26,6,Math.PI/2],[26,6,-Math.PI/2],[0,20,Math.PI]].forEach(([dx,dz,ry],i)=>{const b=formaActor(i%2?'fasad-eropa2':'fasad-eropa',{seed:360+i,lit:.15,tint:'#fbf8f0'});b.position.set(CS.x+dx,RY,CS.z+dz);b.rotation.y=ry;b.scale.set(1.2,1.25,1.2);scene.add(b)});
const ROOFY=RY+17;   // ridge-ish height of the chapel wing where the runway sits
const RUN=new THREE.Group();{const wd=new THREE.MeshStandardMaterial({map:rep(TX.wood,6,1),color:'#7a5a3a'});RUN.add(mesh(new THREE.BoxGeometry(18,.25,1.4).translate(0,0,0),wd));for(let i=0;i<6;i++)RUN.add(mesh(new THREE.BoxGeometry(.2,1.4,.2).translate(-8+i*3.2,-.7,.55),wd),mesh(new THREE.BoxGeometry(.2,1.4,.2).translate(-8+i*3.2,-.7,-.55),wd));
  RUN.add(mesh(new THREE.CylinderGeometry(.3,.3,.4,16).rotateX(Math.PI/2).translate(9.2,.5,0),new THREE.MeshStandardMaterial({color:'#4a4a48',metalness:.5})))}
RUN.position.set(CS.x+18,ROOFY,CS.z-14);scene.add(RUN);
const TUB=new THREE.Group();{TUB.add(mesh(new THREE.CapsuleGeometry(.45,1.1,4,10).rotateZ(Math.PI/2).scale(1,.75,1),new THREE.MeshStandardMaterial({color:'#f2f2ee',roughness:.3})));TUB.add(mesh(new THREE.BoxGeometry(1.4,.1,.7).translate(0,.25,0),new THREE.MeshStandardMaterial({color:'#9a968e',roughness:1})))}scene.add(TUB);
const ROPE=mesh(new THREE.CylinderGeometry(.03,.03,1,5).translate(0,.5,0),new THREE.MeshStandardMaterial({color:'#5a4a30'}),false,false);scene.add(ROPE);
// the glider (real dims: span 9.75 m, length ≈ 6 m): stage 'ribs' (bed-board frames) → 'skin' (blue-white checked)
function glider(){ // Colditz Cock 1:1 (IWM plans / Wikipedia): span ≈10 m (32 ft), length 6 m (19 ft 9 in), two-seat high-wing glider, Luton-Buzzard-style rudder, square elevators, skinned in blue-and-white checked prison bedding
  const g=new THREE.Group(),skin=new THREE.MeshStandardMaterial({map:checkTex(10),roughness:.85,side:THREE.DoubleSide}),wd=new THREE.MeshStandardMaterial({color:'#b8955a',roughness:.8}),dk=new THREE.MeshStandardMaterial({color:'#2a2622'}),gl=new THREE.MeshStandardMaterial({color:'#9cc4d8',roughness:.15,transparent:true,opacity:.6});
  const pf=[[.02,3.0],[.22,2.85],[.38,2.5],[.47,1.9],[.5,1.0],[.47,0],[.36,-1.2],[.22,-2.3],[.12,-3.0]];
  const fg=new THREE.LatheGeometry([...pf].reverse().map(([r,x])=>new THREE.Vector2(r,x)),18);fg.rotateZ(-Math.PI/2);fg.scale(1,1.15,.72);const fus=mesh(fg,skin);fus.position.y=.55;g.add(fus);
  const cock=mesh(new THREE.BoxGeometry(1.5,.06,.5),dk);cock.position.set(1.35,1.11,0);g.add(cock);const ws=mesh(new THREE.BoxGeometry(.04,.28,.55),gl);ws.position.set(2.15,1.2,0);ws.rotation.z=-.5;g.add(ws);
  const pyl=new THREE.ExtrudeGeometry(new THREE.Shape([[1.25,0],[.2,0],[.35,.32],[1.05,.32]].map(([x,y])=>new THREE.Vector2(x,y))),{depth:.24,bevelEnabled:false});pyl.translate(0,1.05,-.12);const py=mesh(pyl,skin);g.add(py);
  const half=5,wsh=new THREE.Shape([[1.25,.3],[1.2,half-.4],[1.0,half],[.3,half],[.15,half-.2],[.05,.3]].map(([x,z])=>new THREE.Vector2(x,z)));
  const wings=[-1,1].map(k=>{const wg=new THREE.ExtrudeGeometry(wsh,{depth:.1,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:1});wg.rotateX(Math.PI/2);const w=mesh(wg,skin);w.position.set(0,1.42,0);if(k<0){w.scale.z=-1}w.rotation.x=-k*.035;g.add(w);return w});
  const tp=new THREE.Group();[-1,1].forEach(k=>{const t=mesh(new THREE.BoxGeometry(.75,.05,1.3),skin);t.position.set(-2.62,.72,k*.72);tp.add(t)});g.add(tp);
  const fin=mesh(new THREE.ExtrudeGeometry(new THREE.Shape([[0,0],[-.95,0],[-1.05,.55],[-.95,1.0],[-.6,1.12],[-.35,.95],[-.2,.25]].map(([x,y])=>new THREE.Vector2(x,y))),{depth:.05,bevelEnabled:false}),skin);fin.position.set(-2.1,.72,-.025);g.add(fin);
  g.add(mesh(new THREE.BoxGeometry(1.4,.06,.08).translate(1.0,.02,0),dk));g.add(mesh(new THREE.BoxGeometry(.08,.3,.06).translate(-2.95,.38,0),dk));
  const ribs=new THREE.Group();[-1,1].forEach(k=>{for(let i=0;i<13;i++){const z=k*(.4+i*.36),c=1.2-(Math.abs(z)/half)*.25;ribs.add(mesh(new THREE.BoxGeometry(c,.09,.03),wd).translateX(.68).translateY(1.42).translateZ(z))}});
  for(let i=0;i<8;i++){const x=2.6-i*.75,r=pf.find(p=>p[1]<=x)||pf[pf.length-1];const fr=mesh(new THREE.TorusGeometry(r[0]*.95,.025,4,12),wd);fr.rotation.y=Math.PI/2;fr.scale.set(1,1.15,.72);fr.position.set(x,.55,0);ribs.add(fr)}
  [.3,1.1].forEach(x=>ribs.add(mesh(new THREE.BoxGeometry(.05,.05,2*half),wd).translateX(x).translateY(1.46)));[-.35,.35].forEach(y=>ribs.add(mesh(new THREE.BoxGeometry(5.6,.04,.04),wd).translateX(-.1).translateY(.55+y)));g.add(ribs);
  g.userData={skin:[fus,...wings,tp,fin,py],ribs};g.userData.stage=s=>{g.userData.skin.forEach(m=>m.visible=s!=='ribs');ribs.visible=s==='ribs'};return g}
const GL=glider();scene.add(GL);
// ================= ATTIC WORKSHOP (AT) above the chapel =================
const AT=V(-110,0,0);makeRoom({pos:AT,w:16,d:9,h:4.6,wall:'#b8a888',wains:'#5a4430',floor:'#6a5038',lampCol:'#ffd59a',window:false,kit:'mr-036-0'});
{const wd=new THREE.MeshStandardMaterial({map:rep(TX.wood,8,1),color:'#6a4a2e',roughness:.85});for(let i=0;i<7;i++){[-1,1].forEach(k=>{const r=mesh(new THREE.BoxGeometry(.22,6,.22),wd);r.position.set(AT.x-7+i*2.3,2.6,AT.z+k*2.1);r.rotation.x=k*.85;scene.add(r)})}
 const fw=mesh(new THREE.BoxGeometry(16,4.4,.2),new THREE.MeshStandardMaterial({map:rep(TX.plaster,4,1),color:'#a89878'}));fw.position.set(AT.x,2.2,AT.z+3.6);scene.add(fw)}
const benchA=PK.desk();benchA.position.set(AT.x-5,0,AT.z-2.6);scene.add(benchA);
const pot=new THREE.Group();{pot.add(mesh(new THREE.CylinderGeometry(.22,.18,.3,16,1,true).translate(0,.15,0),new THREE.MeshStandardMaterial({color:'#3a3a38',metalness:.5,side:THREE.DoubleSide})));pot.add(mesh(new THREE.CylinderGeometry(.2,.2,.02,16).translate(0,.26,0),new THREE.MeshStandardMaterial({color:'#e8dcb0',roughness:.9})))}pot.position.set(AT.x-5.2,.795,AT.z-2.6);scene.add(pot);
const brush=mesh(new THREE.BoxGeometry(.06,.04,.3),new THREE.MeshStandardMaterial({color:'#7a5a3a'}),false,false);scene.add(brush);
const lant=barang('lentera',{pos:[AT.x+3.6,.795,AT.z-2.6],seed:361});
const bedBoards=new THREE.Group();for(let i=0;i<6;i++)bedBoards.add(mesh(new THREE.BoxGeometry(1.9,.04,.14).translate(0,.02+i*.045,0),new THREE.MeshStandardMaterial({color:'#a88a5a'})));bedBoards.position.set(AT.x-5,.795,AT.z-2.4);scene.add(bedBoards);
// ================= Opa's desk (in the meadow below the castle) + launch maquette =================
const DT=V(3.65,0,7.9),HTOP=.795;const dsk=PK.desk();dsk.position.copy(DT);scene.add(dsk);
const MQ=new THREE.Group();{const st=new THREE.MeshStandardMaterial({color:'#8a857a'}),wh=new THREE.MeshStandardMaterial({color:'#f4f0e6'}),rf=new THREE.MeshStandardMaterial({color:'#8a3a2a'}),gr=new THREE.MeshStandardMaterial({color:'#5f8a3a'});
  MQ.add(mesh(new THREE.BoxGeometry(1.2,.01,.7).translate(0,.005,0),gr));MQ.add(mesh(new THREE.BoxGeometry(.5,.18,.4).translate(-.32,.09,-.1),st));MQ.add(mesh(new THREE.BoxGeometry(.4,.14,.12).translate(-.32,.25,-.22),wh));MQ.add(mesh(new THREE.ConeGeometry(.12,.1,4).rotateY(Math.PI/4).scale(1.8,1,.6).translate(-.32,.37,-.22),rf));
  MQ.add(mesh(new THREE.BoxGeometry(.4,.14,.12).translate(-.32,.25,.04),wh));MQ.add(mesh(new THREE.BoxGeometry(.3,.006,.03).translate(-.32,.4,-.22),new THREE.MeshStandardMaterial({color:'#7a5a3a'})))}
MQ.position.set(DT.x+.1,HTOP,DT.z);scene.add(MQ);const mGL=glider();mGL.scale.setScalar(.012);MQ.add(mGL);const mTUB=mesh(new THREE.BoxGeometry(.025,.015,.012),new THREE.MeshStandardMaterial({color:'#f2f2ee'}),false,false);MQ.add(mTUB);
const mPath=new THREE.CatmullRomCurve3([V(-.47,.42,-.22),V(-.18,.42,-.22),V(.05,.33,-.12),V(.3,.18,0),V(.5,.02,.12)]);const mLine=mesh(new THREE.TubeGeometry(mPath,40,.003,5,false),new THREE.MeshBasicMaterial({color:'#ffd21f',toneMapped:false}),false,false);MQ.add(mLine);
// people
const pows=[...Array(6)].map(()=>{const c=char3D('officer',1.8);scene.add(c);return c}),guard=char3D('dutch49',1.82),gis=[...Array(3)].map(()=>{const c=char3D('gi',1.82);scene.add(c);return c}),tour=[...Array(5)].map((_,i)=>{const c=char3D(['tourist','lady','tourist','engineer','lady'][i],1.74);scene.add(c);return c});scene.add(guard);
const FX=fxPool(40);
Object.assign(Y,{y44:makeYear('1944'),apr:makeYear('APRIL 1945'),y12:makeYear('2012'),fly:makeYear('TERBANG!')});
//@@STORY
MUSIC_MODE='comic';PRESET_B='golden';
const PROPER=new Set(['kastil','koldits','jerman','sekutu','inggris','bil','goldfinc','jek','best','april','amerika']);
const FIX={'koldits':'Colditz','koldits,':'Colditz,','bil':'Bill','goldfinc':'Goldfinch','jek':'Jack'};
const t_hookEnd=A('pernah');
/* EXPOSURE SHEET (DIRECT) — id | Aksi | Suara | Kamera | Subjek (titik terang) | Momen puncak
   h1     | bak mandi jatuh, pesawat kotak-kotak meluncur dari landasan atap kastil | dentum + tali + whoosh | dari ujung landasan | pesawat | lepas landas (0,8 s)
   h2     | di loteng: rangka pesawat, lentera | derit kayu | dolly masuk | rangka | "loteng"
   h3     | Opa pop-in | pop | hostCam | Opa | "sendiri"
   y44    | kastil Colditz di atas batu, "1944" | angin + timpani | crane | kastil | "1944"
   pow    | tawanan di halaman, penjaga di dinding | langkah + kunci | dari atas | tawanan | "kabur"
   q      | Opa: lewat mana? → menunjuk ke atas "LEWAT ATAP!" | pop + whoosh | hostCam + kartu | Opa | "atap"
   two    | Bill & Jack di meja gambar loteng | pena | medium | dua perwira | "layang"
   attic  | bengkel rahasia di atas kapel, dinding palsu | derit + dengung | wide loteng | pesawat | "kapel"
   mat1   | papan ranjang → rusuk sayap | gergaji/palu | close-up | rusuk | "sayap"
   mat2   | kulit kotak-kotak biru-putih membungkus sayap | kain + pop | medium | kulit | "kulitnya"
   mat3   | bubur jawawut dioles ke kain | panci mendidih + kuas | close-up | panci | "kedap angin"
   plan   | maket: bak jatuh → tali menarik → pesawat melayang ke padang | dentum kecil + whoosh | iso maket | garis kuning | "padang rumput"
   done   | pesawat jadi di loteng, para perwira bangga | sorak pelan | wide | pesawat | "jadi"
   lib    | pasukan Amerika tiba di gerbang, "APRIL 1945", tawanan bersorak | langkah + sorak | gerbang | tentara | "membebaskan"
   lucky  | Opa: untungnya semua bebas | pop | hostCam | Opa | "bebas"
   sial   | pesawat berdebu di loteng, tak pernah terbang | angin pelan | lambat | pesawat | "terbang"
   q2     | Opa: bakal berhasil? | pop | hostCam | Opa | "sih"
   y12    | 2012: replika dibangun lagi, turis, "2012" | burung + timpani | kastil | angka | "2012"
   launch | bak beton jatuh dari atap, replika meluncur | dentum + tali + whoosh | samping landasan | pesawat | "atap"
   fly    | replika melayang di atas padang, penonton bersorak, "TERBANG!" | angin + sorak | ikut terbang | pesawat | "terbang"
   final1 | Opa: tawanannya gak jadi kabur | pop | hostCam | Opa | "kabur"
   final2 | LOOP: pesawat menjauh di langit senja (lawan arah frame pertama) | angin | panjang | pesawat | akhir = awal */
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "Tawanan perang ini bikin pesawat..." → 'pesawat' = GL | flash-forward | wind,thud,creak,whoosh,cheer |  | GL | 1.47s
// h2 | "di loteng penjaranya" → 'loteng' = GL | cerita | creak |  | GL | 2.73s
// h3 | "sendiri." → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// y44 | "Pernah dulu, tahun 1944," → '1944' = Y.y44 | cerita | timpani,wind |  | Y.y44 | 5.72s
// castle | "di Kastil Koldits, Jerman." → 'kastil' = castleBox | glide | - | P3([CS.x+22,RY-6,CS.z+40],[CS.x+20,RY-5.5,CS.z+… fov40 | castleBox | 7.36s
// pow | "Penjara buat tawanan Sekutu yang" → 'tawanan' = pows | cerita | steps,click | O(CS,[9,RY+2.2,13],[8,RY+2.2,12],[0,RY+1.5,2]) fov44 | pows | 9.86s
// pow2 | "hobi kabur." → 'kabur' = pows[1] | glide | - | P3([CS.x-2.0,RY+1.6,CS.z+7.2],[CS.x-2.2,RY+1.6,… fov44 | pows[1] | 11.32s
// q | "Tau gak mereka mau kabur lewat mana?" → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// roof | "Lewat atap." → 'atap' = RUN | cerita | whoosh,pop | P3([runB.x+12,ROOFY+5,runB.z+18],[runB.x+10,ROO… fov42 | RUN | 14.95s
// two | "Dua perwira Inggris," → 'perwira' = pows[0],pows[1] | cerita | pen | O(AT,[-3.2,1.6,.2],[-3.5,1.6,-.2],[-5,1.3,-2.6]) fov40 | pows[0],pows[1] | 15.88s
// bill | "Bil Goldfinc sama Jek Best," → 'bil' = pows[0],pows[1] | glide | - | O(AT,[-3.4,1.65,-.4],[-3.6,1.65,-.7],[-4.9,1.45, fov44 | pows[0],pows[1] | 16.91s
// design | "ngerancang pesawat layang." → 'ngerancang' = GL | cerita | - | O(AT,[4.5,3.2,4.0],[4.0,3.0,3.5],[-.4,.6,-.3]) fov46 | GL | 18.70s
// attic | "Bengkel rahasianya di loteng, di atas kapel." → 'bengkel' = GL | cerita | creak,hum |  | GL | 20.48s
// mq | "Bahannya?" → Opa | opa | - | HOSTCAM (Opa) | Opa | -
// mat1 | "Papan ranjang buat rangka sayap." → 'ranjang' = bedBoards | cerita | thud | V(AT.x-5,.9,AT.z-2.4) fov40 | bedBoards | 24.70s
// mat2 | "Kantong tidur kotak-kotak biru putih" → 'kantong' = GL | cerita | paper | O(AT,[1.8,2.2,3.2],[1.4,2.1,2.6],[-1,1.2,-.4]) fov42 | GL | 26.57s
// mat2b | "buat kulitnya." → 'kulitnya' = GL | glide | pop | O(AT,[3.5,2.4,3.4],[3.1,2.3,3.0],[-.4,.8,-.3]) fov44 | GL | 28.92s
// mat3 | "Terus kainnya dilapisi bubur jawawut rebus," → 'jawawut' = pot | cerita | steam,splash | V(AT.x-5.2,.95,AT.z-2.6) fov38 | pot | 31.41s
// mat3b | "biar kedap angin." → 'kedap' = brush,pot | glide | - | V(AT.x-4.6,1.1,AT.z-2.2) fov36 | brush,pot | 32.66s
// plan | "Rencananya nekat:" → 'rencananya' = MQ | cerita | pop | V(DT.x+.1,HTOP+.2,DT.z) fov9 | MQ | 33.73s
// tubS | "bak mandi diisi beton," → 'bak' = TUB | cerita | - | V(runB.x+1.4,ROOFY+.6,runB.z) fov36 | TUB | 35.01s
// drop | "dijatuhin dari atap." → 'dijatuhin' = TUB | glide | - | V(runB.x+1.4,ROOFY+.6-k*k*14,runB.z) fov40 | TUB | 36.49s
// pull | "Talinya narik pesawat sampai meluncur..." → 'narik' = GL | cerita | - | V(-3,4.5,-10)) fov44 | GL | 38.44s
// glide | "terus melayang turun ke" → 'melayang' = GL | cerita | wind | V(-8,2,14)) fov44 | GL | 41.09s
// glide2 | "padang rumput di bawah kastil." → 'padang' = GL | glide | - | V(14,-3,22)) fov50 | GL | 42.15s
// done | "Pesawatnya jadi." → 'jadi' = GL | cerita | cheer |  | GL | 44.85s
// lib | "Tapi April 1945," → 'april' = Y.apr | cerita | steps,timpani | O(CS,[10,1.7,40],[9,1.75,38],[0,4,26]) fov44 | Y.apr | 45.83s
// lib2 | "pasukan Amerika keburu dateng membebaskan kas…" → 'amerika' = gis | cerita | cheer | O(CS,[5,1.6,40],[4.5,1.6,38.5],[0,1.6,30]) fov42 | gis | 48.05s
// lucky | "Untungnya, semua bebas." → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// sialo | "Sialnya..." → Opa | opa | wind | HOSTCAM (Opa) | Opa | -
// sial | "pesawatnya gak pernah sempat terbang." → 'terbang' = GL | cerita | - | O(AT,[5,1.7,2.8],[4.2,1.8,2.4],[-1,1.1,-.6]) fov44 | GL | 55.23s
// q2 | "Terus, sebenarnya bakal berhasil gak sih?" → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// y12 | "Tahun 2012," → '2012' = Y.y12 | cerita | timpani,gull | P3([60,14,30],[48,16,22],sp) fov46 | Y.y12 | 59.20s
// rep | "replika tanpa pilot dibikin di loteng yang sa…" → 'replika' = GL | cerita | - | O(AT,[4,1.8,3.2],[3.4,1.8,2.7],[-.6,1.0,-.4]) fov44 | GL | 60.62s
// launch | "terus diluncurin dari atap Koldits" → 'diluncurin' = GL | cerita | crowd | V(runB.x+4,runB.y+1.6,runB.z+6) fov46 | GL | 63.96s
// launch2 | "pakai bak mandi beton." → 'bak' = TUB | cerita | - | V(runB.x+1.4,ROOFY+.6-14,runB.z) fov40 | TUB | 65.96s
// fly | "Dan... terbang." → 'terbang' = GL | cerita | - |  | GL | 68.15s
// final1 | "Tawanannya gak jadi kabur." → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// final2 | "Tapi pesawatnya... akhirnya lolos juga." | cerita | wind | A('tapi',2)-1.5,f=flight((t-t0)/.45) fov44 | - | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[[0,'h1'],[A('di',1),'h2'],[A('sendiri'),'h3'],[A('pernah'),'y44'],[A('di',2),'castle'],[A('penjara'),'pow'],[A('hobi'),'pow2'],[A('tau'),'q'],[A('lewat',2),'roof'],
  [A('dua'),'two'],[A('bil'),'bill'],[A('ngerancang'),'design'],[A('bengkel'),'attic'],[A('bahannya'),'mq'],[A('papan'),'mat1'],[A('kantong'),'mat2'],[A('buat',3),'mat2b'],[A('terus',1),'mat3'],[A('biar'),'mat3b'],
  [A('rencananya'),'plan'],[A('bak',1),'tubS'],[A('dijatuhin'),'drop'],[A('talinya'),'pull'],[A('terus',2),'glide'],[A('padang'),'glide2'],
  [A('pesawatnya',1),'done'],[A('tapi',1),'lib'],[A('pasukan'),'lib2'],[A('untungnya'),'lucky'],[A('sialnya'),'sialo'],[A('pesawatnya',2),'sial'],[A('terus',3),'q2'],
  [A('tahun',2),'y12'],[A('replika'),'rep'],[A('terus',4),'launch'],[A('pakai'),'launch2'],[A('dan'),'fly'],[A('tawanannya'),'final1'],[A('tapi',2),'final2'],[END+5,'end']];
// [936] sub-shot → set asal
const BASE={castle:'y44',pow2:'pow',bill:'two',design:'two',mat2b:'mat2',mat3b:'mat3',lib2:'lib'},B=id=>BASE[id]||id;
const HOST_SHOTS=['h3','q','mq','lucky','sialo','q2','final1'];
const FLASH_FWD=['h1']; // hook = cuplikan klimaks: replika meluncur dari atap Colditz (2012), lalu cerita mulai dari 1944
const GLIDE={castle:.8,pow2:.6,bill:.7,mat2b:.7,mat3b:.6,drop:.6,glide2:.8};
const T_SIM=A('meluncur')-.45; // [936] simulasi rencana di atap: pesawat mulai ditarik
CAP_HIDE.push([A('april'),A('1945',1,true)],[A('tahun',1),A('1944',1,true)],[A('tahun',2),A('2012',1,true)]);
const DIPS=[[A('pernah'),'#0b0d14',.25],[A('tahun',2),'#0b0d14',.3]];
const IRIS=[[A('rencananya'),.5]];
const FLASHES=[];
const T_DROP=A('dijatuhin'),T_SLIDE=A('meluncur'),T_L2=A('diluncurin')+.6,T_FLY=A('terbang',2);
const IMPACTS=[[.4,.05],[.85,.05],[A('1944'),.04],[A('atap',1),.05],[A('sayap'),.04],[A('kulitnya'),.04],[T_DROP,.04],[A('jadi',1),.04],[A('membebaskan'),.05],[A('2012'),.04],[T_L2,.06],[T_FLY,.05]];
// glider launch path from the roof runway: tub drop pulls it; then a long glide to the meadow
const runA=V(CS.x+9.5,ROOFY+.45,CS.z-14),runB=V(CS.x+27,ROOFY+.45,CS.z-14);
function flight(u){if(u<0)return{p:runA.clone(),pitch:0};if(u<1){const k=u*u;return{p:runA.clone().lerp(runB,k),pitch:0}}const v=u-1;return{p:V(runB.x+v*16,runB.y+Math.sin(Math.min(v,1.5))*2-v*2.4,runB.z+v*7),pitch:-.08-.04*Math.sin(v*2)}}
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'golden',creep:.002,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};
  const room=()=>{r.preset=.45;r.fill=1.5};
  switch(B(s.id)){
    case 'h1': case 'launch': {const t0=s.id==='h1'?.4:T_L2-.45,u=(t-t0)/.45,f=flight(u);r.pos=V(runB.x+4,runB.y+1.6,runB.z+6);r.look=u<1?runA.clone().lerp(runB,.5):f.p;r.fov=46;r.creep=0;r.roll=-4;r.eye=f.p;if(u>.6&&u<1.6)r.pos.add(CAM.shake(t,.05,1,6))}break;
    case 'fly': case 'final2': {const t0=s.id==='fly'?T_L2-.45:A('tapi',2)-1.5,f=flight((t-t0)/.45);r.pos=f.p.clone().add(V(-8,2,14));r.look=f.p;r.fov=44;r.creep=0;r.pb=s.id==='final2'?'dusk':'golden';r.eye=f.p}break;
    case 'h2': case 'attic': case 'done': case 'sial': O(AT,[5,1.7,2.8],[4.2,1.8,2.4],[-1,1.1,-.6]);room();r.fov=44;r.focus=V(AT.x-1,1,AT.z-.4);if(s.id==='sial'){r.pb='dusk';r.creep=.0008}break;
    case 'two': O(AT,[-3.2,1.6,.2],[-3.5,1.6,-.2],[-5,1.3,-2.6]);room();r.fov=40;r.focus=V(AT.x-5,1.3,AT.z-2.4);break;
    case 'mat1': {const L=V(AT.x-5,.9,AT.z-2.4);r.pos=P3([L.x+1.4,1.6,L.z+1.4],[L.x+1.1,1.5,L.z+1.1],sp);r.look=L;r.fov=40;room();r.focus=L;r.eye=L}break;
    case 'mat2': O(AT,[1.8,2.2,3.2],[1.4,2.1,2.6],[-1,1.2,-.4]);room();r.fov=42;r.focus=V(AT.x-1,1.2,AT.z-.4);r.eye=r.focus;break;
    case 'mat3': {const L=V(AT.x-5.2,.95,AT.z-2.6);r.pos=P3([L.x+.9,1.5,L.z+1.1],[L.x+.7,1.4,L.z+.85],sp);r.look=L;r.fov=38;room();r.focus=L;r.eye=L}break;
    case 'plan': {const L=V(DT.x+.1,HTOP+.2,DT.z);r.pos=CAM.iso(L,lerp(-30,-18,sp),30,1.7);r.look=L;r.fov=9;r.focus=L;r.fstop=2.8;r.eye=L}break;
    case 'y44': case 'y12': r.pos=P3([60,14,30],[48,16,22],sp);r.look=V(CS.x,RY+8,CS.z);r.fov=46;r.creep=0;break;
    case 'pow': O(CS,[9,RY+2.2,13],[8,RY+2.2,12],[0,RY+1.5,2]);r.fov=44;r.creep=0;break;
    case 'lib': O(CS,[16,3.2,52],[14.5,3.6,49],[0,9,24]);r.fov=46;break;
    default: hostCam(r,O,s.id==='q');
  }
  switch(s.id){ // [936] sudut kamera sub-shot
    case 'castle': r.pos=P3([CS.x+22,RY-6,CS.z+40],[CS.x+20,RY-5.5,CS.z+36],sp);r.look=V(CS.x,RY+10,CS.z);r.fov=40;r.creep=0;break;
    case 'pow2': r.pos=P3([CS.x-2.0,RY+1.6,CS.z+7.2],[CS.x-2.2,RY+1.6,CS.z+6.7],sp);r.look=V(CS.x-3.6,RY+1.3,CS.z+3.6);r.fov=44;r.creep=0;break;
    case 'roof': r.pos=P3([runB.x+12,ROOFY+5,runB.z+18],[runB.x+10,ROOFY+4.6,runB.z+16],sp);r.look=V((runA.x+runB.x)/2,ROOFY,runB.z);r.fov=42;r.creep=0;break;
    case 'bill': O(AT,[-3.4,1.65,-.4],[-3.6,1.65,-.7],[-4.9,1.45,-3.35]);room();r.fov=44;r.focus=V(AT.x-4.9,1.5,AT.z-3.3);break;
    case 'design': O(AT,[4.2,2.9,3.0],[3.7,2.8,2.6],[-.4,.6,-.3]);room();r.fov=46;break;
    case 'mat2': O(AT,[1.2,1.45,2.3],[1.0,1.4,2.0],[-.6,.9,-.3]);room();r.fov=40;r.focus=V(AT.x-.6,.9,AT.z-.3);break;
    case 'mat2b': O(AT,[3.5,2.4,3.4],[3.1,2.3,3.0],[-.4,.8,-.3]);room();r.fov=44;break;
    case 'mat3b': {const L=V(AT.x-4.6,1.1,AT.z-2.2);r.pos=P3([L.x+.75,L.y+.45,L.z+.85],[L.x+.6,L.y+.4,L.z+.7],sp);r.look=L;r.fov=36;room();r.focus=L}break;
    case 'tubS': {const T=V(runB.x+1.4,ROOFY+.6,runB.z);r.pos=P3([T.x+3,T.y+1.4,T.z+3.2],[T.x+2.6,T.y+1.3,T.z+2.8],sp);r.look=T;r.fov=36;r.creep=0}break;
    case 'drop': {const k=clamp((t-T_DROP-.25+.4)/.6),T=V(runB.x+1.4,ROOFY+.6-k*k*14,runB.z);r.pos=V(runB.x+4,ROOFY-2,runB.z+5);r.look=T;r.fov=40;r.creep=0}break;
    case 'pull': {const f=flight((t-T_SIM)/.45);r.pos=f.p.clone().add(V(-3,4.5,-10));r.look=f.p;r.fov=44;r.creep=0;r.eye=f.p}break;
    case 'glide': {const f=flight((t-T_SIM)/.45);r.pos=f.p.clone().add(V(-8,2,14));r.look=f.p;r.fov=44;r.creep=0;r.eye=f.p}break;
    case 'glide2': {const f=flight((t-T_SIM)/.45);r.pos=f.p.clone().add(V(14,-3,22));r.look=f.p.clone().add(V(0,-3,0));r.fov=50;r.creep=0;r.eye=f.p}break;
    case 'launch2': {const T=V(runB.x+1.4,ROOFY+.6-14,runB.z);r.pos=T.clone().add(V(4,2,5));r.look=T;r.fov=40;r.creep=0}break;
    case 'lib2': O(CS,[5,1.6,40],[4.5,1.6,38.5],[0,1.6,30]);r.fov=42;break;
    case 'rep': O(AT,[4,1.8,3.2],[3.4,1.8,2.7],[-.6,1.0,-.4]);room();r.fov=44;r.pb='day';break;
  }
  r.pos.add(CAM.hand(t,r.pos,r.look,.003,s.i));
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}

// Narasi → Layar (STANDAR 001)
const castleBox=()=>[[CS.x-12,RY,CS.z-10],[CS.x+12,RY+22,CS.z+10]];
const SUBJ={
  h1:{say:'pesawat',at:subjBox(GL)}, h2:{say:'loteng',at:subjBox(GL)}, y44:{say:'1944',at:subjBox(Y.y44)}, castle:{say:'kastil',at:castleBox},
  pow:{say:'tawanan',n:2,at:subjBox(...pows)}, pow2:{say:'kabur',at:subjBox(pows[1])}, roof:{say:'atap',at:subjBox(RUN)},
  two:{say:'perwira',at:subjBox(pows[0],pows[1])}, bill:{say:'bil',at:subjBox(pows[0],pows[1])}, design:{say:'ngerancang',at:subjBox(GL)}, attic:{say:'bengkel',at:subjBox(GL)},
  mat1:{say:'ranjang',at:subjBox(bedBoards)}, mat2:{say:'kantong',at:subjBox(GL)}, mat2b:{say:'kulitnya',at:subjBox(GL)}, mat3:{say:'jawawut',at:subjBox(pot)}, mat3b:{say:'kedap',at:subjBox(brush,pot)},
  plan:{say:'rencananya',at:subjBox(MQ)}, tubS:{say:'bak',at:subjBox(TUB)}, drop:{say:'dijatuhin',at:subjBox(TUB)}, pull:{say:'narik',at:subjBox(GL)}, glide:{say:'melayang',at:subjBox(GL)}, glide2:{say:'padang',at:subjBox(GL)},
  done:{say:'jadi',at:subjBox(GL)}, lib:{say:'april',at:subjBox(Y.apr)}, lib2:{say:'amerika',at:subjBox(...gis)}, sial:{say:'terbang',at:subjBox(GL)},
  y12:{say:'2012',at:subjBox(Y.y12)}, rep:{say:'replika',at:subjBox(GL)}, launch:{say:'diluncurin',at:subjBox(GL)}, launch2:{say:'bak',n:2,at:subjBox(TUB)}, fly:{say:'terbang',n:2,at:subjBox(GL)},
};
// QA_OK — ditinjau 6 Des 2026 (contact sheet + frame CAM): temuan qa-clip ini sengaja/positif palsu.
//   PROP/CHAR = kotak-batas grup yang bertumpuk (deret kendaraan, bangunan latar, benda di dalam tenda/ruang, benda parkir di y −200)
//   CAM = kamera di dalam kotak-batas grup besar (interior sengaja: tenda, kabin, terowongan; atau grup latar), frame dicek bersih
//   EDGE = figuran di tepi frame pada shot rapat, bukan subjek
const QA_OK={'*':["CHAR char:officer menembus Mesh@0,0,-60", "PROP Group@-110,1,-0 × Mesh@-110,3,-2", "PROP Group@-110,1,-0 × Mesh@-110,3,2", "PROP Group@18,18,-72 × Group@12,35,-74", "PROP Group@18,18,-72 × Group@18,35,-74"],
  bill:["EDGE char:officer"],
  lib:["EDGE char:gi", "EDGE char:officer"],
  mat2b:["EDGE char:officer"],
  pow:["EDGE char:officer"],
  pow2:["EDGE char:officer"],
  two:["EDGE char:officer"]};
// LIGHT_FIX — cahaya terbaca per shot (tools/qa-light.mjs --fix): key = lampu lembut dari kamera, exp = pengali eksposur
const LIGHT_FIX={pow:{key:1.4,exp:1},pow2:{key:0.8,exp:1},roof:{key:2,exp:1},drop:{key:0.8,exp:1},lib:{key:3.6,exp:1.3},launch:{key:2.8,exp:1.2},launch2:{key:0.8,exp:1},pull:{key:0.8,exp:1}};
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>S.wind(w,2.4,.6)],[.4,(S,w)=>{S.thud(w,.7);S.creak(w+.05,.4)}],[.6,(S,w)=>S.whoosh(w)],[.9,(S,w)=>{S.whoosh(w);S.cheer(w+.2,1.2,.4)}],[A('di',1),(S,w)=>S.creak(w,1)],[A('sendiri'),(S,w)=>S.pop(w)],
  [A('1944'),(S,w)=>{S.timpani(w);S.wind(w,2,.5)}],[A('penjara'),(S,w)=>{S.steps(w,6,.4,.5,1);S.click(w+1.2)}],[A('tau'),(S,w)=>S.pop(w)],[A('atap',1)-.2,(S,w)=>S.whoosh(w)],[A('atap',1),(S,w)=>S.pop(w)],
  [A('dua'),(S,w)=>S.pen(w+.4,1.4,.7)],[A('bengkel'),(S,w)=>{S.creak(w,.8);S.hum(w,2,.3)}],[A('papan'),(S,w)=>{S.thud(w,.3);S.thud(w+.35,.3);S.thud(w+.7,.3)}],[A('kantong'),(S,w)=>S.paper(w,.8)],[A('kulitnya'),(S,w)=>S.pop(w)],
  [A('terus',1),(S,w)=>{S.steam(w,2.2,.5);S.splash(w+.8,.2)}],[A('rencananya'),(S,w)=>S.pop(w)],[T_DROP,(S,w)=>S.thud(w,.4)],[T_SLIDE,(S,w)=>S.whoosh(w)],[A('melayang'),(S,w)=>S.wind(w,2,.5)],
  [A('pesawatnya',1),(S,w)=>S.cheer(w+.3,1.2,.35)],[A('tapi',1),(S,w)=>{S.steps(w,10,.25,.7,1);S.timpani(w+.5)}],[A('membebaskan'),(S,w)=>S.cheer(w,2.2,.8)],[A('untungnya'),(S,w)=>S.pop(w)],
  [A('sialnya'),(S,w)=>S.wind(w,3,.4)],[A('terus',3),(S,w)=>S.pop(w)],[A('2012'),(S,w)=>{S.timpani(w);S.gull(w+.6)}],[A('terus',4),(S,w)=>S.crowd(w,2,.4)],
  [T_L2-.45,(S,w)=>{S.thud(w,.8);S.creak(w+.05,.5)}],[T_L2-.2,(S,w)=>S.whoosh(w)],[T_L2+.2,(S,w)=>S.whoosh(w)],[T_FLY,(S,w)=>{S.cheer(w,2.4,1);S.wind(w,2.4,.6)}],[A('tawanannya'),(S,w)=>S.pop(w)],[A('tapi',2),(S,w)=>S.wind(w,2.4,.6)],
];
function ambience(t){const s=shotAt(t).id;const att=['h2','two','attic','mat1','mat2','mat3','done','sial'].includes(s);return{engine:0,strain:0,beds:{room:att?.4:0,birds:att?0:.45,wind:att?.1:.35,crowd:['y12','launch','fly'].includes(s)?.3:0}}}
//@@UPDATE
  const bid=B(sid);
  const shS=shotAt(t),ltS=t-shS.t0;FX.reset();
  [...pows,guard,...gis,...tour].forEach(c=>c.visible=false);
  // glider: in the attic (stages) or on the roof (launch / flight)
  {const roof=['h1','launch','fly','final2','pull','glide','glide2','tubS','drop','launch2'].includes(bid),att=['h2','two','attic','mat1','mat2','mat3','done','sial','rep'].includes(bid);GL.visible=roof||att;
   if(att){GL.position.set(AT.x-.4,.55,AT.z-.3);GL.rotation.set(0,.1,0);GL.userData.stage(['h2','two','attic','mat1'].includes(bid)?'ribs':'skin');GL.scale.setScalar(1)}
   if(roof){const t0={h1:.4,launch:T_L2-.45,fly:T_L2-.45,launch2:T_L2-.45,final2:A('tapi',2)-1.5,pull:T_SIM,glide:T_SIM,glide2:T_SIM,tubS:T_SIM,drop:T_SIM}[bid],f=flight((t-t0)/.45);GL.position.copy(f.p);GL.rotation.set(0,-Math.atan2(7,16)*clamp((t-t0)/.45-1),f.pitch);GL.userData.stage('skin')}}
  RUN.visible=true;{const lt=['h1','launch','launch2','tubS','drop','pull'].includes(bid),t0={h1:.4,launch:T_L2-.45,launch2:T_L2-.45,tubS:999,drop:T_DROP+.25,pull:T_DROP+.25}[bid],k=clamp((t-t0+.4)/.6);TUB.visible=lt||['y12'].includes(bid);TUB.position.set(runB.x+1.4,ROOFY+.6-(lt?k*k*14:0),runB.z);ROPE.visible=TUB.visible&&lt;if(ROPE.visible){const a=V(runB.x+1.2,ROOFY+.5,runB.z),b=TUB.position.clone();ROPE.position.copy(b);ROPE.scale.set(1,Math.max(.1,a.y-b.y),1)}}
  // attic people + materials
  if(bid==='two'){putC(pows[0],AT.x-5.6,AT.z-3.3,{expr:'focus',armR:[1.6,1.3],handR:'point',look:1},t);putC(pows[1],AT.x-4.2,AT.z-3.4,{expr:'grin',armL:[2.2,1.2],handL:'open',look:-1},t)}
  if(['attic','mat1','mat2','mat3','done'].includes(bid)){putC(pows[0],AT.x-2.6,AT.z+1.4,{expr:bid==='done'?'proud':'focus',armR:bid==='done'?[2.6,1.5]:[1.4,1.2],handR:'fist',look:1},t);putC(pows[1],AT.x+2.6,AT.z+1.5,{expr:bid==='done'?'grin':'focus',armL:[1.4,1.2],handL:'open',look:-1},t);if(bid==='done')putC(pows[2],AT.x+4.3,AT.z+.6,{expr:'grin',armR:[2.6,1.5],handR:'fist',look:-1},t)}
  bedBoards.visible=['mat1','attic'].includes(bid);pot.visible=['mat3','attic','done'].includes(bid);brush.visible=bid==='mat3';if(brush.visible){brush.position.set(AT.x-4.6+Math.sin(t*5)*.15,1.1,AT.z-2.2);brush.rotation.y=Math.sin(t*5)*.4}
  if(bid==='mat3')for(let i=0;i<5;i++){const ph=(t*.6+i*.2)%1;FX.puff(V(AT.x-5.2,1.1+ph*.6,AT.z-2.6),.12+ph*.2,.5*(1-ph),'#f4f0e6')}
  if(bid==='sial')for(let i=0;i<6;i++){const ph=(t*.1+i*.17)%1;FX.puff(V(AT.x-2+i*.9,1.6+ph*1.2,AT.z-.2),.1,.25*(1-ph),'#e8dcc0')}
  // castle courtyard + liberation + 2012 crowd
  if(bid==='pow'){pows.forEach((c,i)=>putC(c,CS.x-6+i*2.4,CS.z+2+(i%2)*1.6,{expr:i%2?'smirk':'deadpan',look:i%2?1:-1},t,RY));putC(guard,CS.x+8,CS.z-6,{expr:'stern',look:-1},t,RY)}
  if(bid==='lib'){gis.forEach((c,i)=>putC(c,CS.x-1.5+i*1.5,CS.z+33-((t-shS.t0)*1.2)+i*.4,{expr:'grin',step:Math.sin(t*7+i)*.7,look:0},t));pows.slice(0,4).forEach((c,i)=>putC(c,CS.x-5+i*3.2,CS.z+29.5,{expr:'grin',armR:[2.7,1.5],armL:[2.7,1.5],handR:'fist',handL:'fist',look:0},t))}
  if(['y12','fly'].includes(bid))tour.forEach((c,i)=>putC(c,CS.x+30+i*2.6,CS.z+8+(i%2)*1.6,{expr:bid==='fly'?'shock':'smirk',armR:bid==='fly'?[2.6,1.4]:[.3,.2],handR:'open',look:-1},t));
  // maquette: the plan
  MQ.visible=bid==='plan';if(MQ.visible){const u=clamp((t-T_DROP+.2)/1.2),v=clamp((t-T_SLIDE)/2.4);mTUB.position.set(-.18,.42-u*.36,-.22);const pp=mPath.getPoint(v);mGL.position.copy(pp);mGL.rotation.y=-.35;mLine.geometry.setDrawRange(0,Math.floor(v*40)*5*6)}
  pop3D(Y.y44,t,A('1944'),[CS.x,RY+26,CS.z],7,0,bid==='y44');pop3D(Y.y12,t,A('2012'),[CS.x,RY+26,CS.z],7,0,bid==='y12');pop3D(Y.apr,t,A('april'),[CS.x+11,10,CS.z+32],3.2,0,bid==='lib');
  /* [936] 'LEWAT ATAP' sekarang shot atap sungguhan */{const f=GL.position;pop3D(Y.fly,t,T_FLY,[f.x,f.y+3.5,f.z],2.6,0,bid==='fly')}
  const ST={mq:'open',sialo:'stern',h3:'hook',q:t<A('lewat',2)?'open':{expr:'grin',armR:[2.8,.3],handR:'point',armL:[.25,.2],handL:'baton',look:0},lucky:'proud',q2:'open',final1:'wink'};
  hostDo(t,shS,HOST_SHOTS.includes(sid),ST[sid]||'point',false);
