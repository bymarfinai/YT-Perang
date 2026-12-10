// 038 — Perimeter / "Dead Hand" (USSR, 1980s): a doomsday system kept secret. Tone: tense, no nuclear explosions on screen, no regime symbols.
// palet: hijau-abu bunker · merah lampu alarm · biru dingin peta · senja jingga padang · navy-merah Opa
//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
CINE={light:{sun:1.4,hemi:.5,fill:.85,el:[6,20],exp:1.0},bloom:{amt:.55,th:1},grade:{split:.55,warm:.45,grain:.06,ca:.003,con:.34},softFx:true,fog:{k:1.5,cool:.45},flash:'#ffe2b0',noHookFlash:true};
DIRECT={antic:true,eye:1};
ENVOPT={particles:'dust',birds:3,wind:1,indoor:[[-110,0,12]],clouds:false};
TOWN.forEach(o=>o.visible=false);
makeGround({kind:'meadow',amp:1,hill:12,pads:[[0,0,30],[120,-60,40],[0,-100,24],[-110,0,16]],tufts:1200,rocks:30,seed:38});
const canvasTex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');draw(g);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t};
const conc=new THREE.MeshStandardMaterial({map:rep(TX.plaster,4,4),color:'#7a7a72',roughness:.95});
// ================= BUNKER (BU): Forma bunker shell, console with lamps, key, red button, chairs, vault door =================
const BU=V(-110,0,0);const shell=formaActor('ruang-bunker',{seed:380});shell.position.copy(BU);scene.add(shell);
const CON=new THREE.Group();{const gm=new THREE.MeshStandardMaterial({color:'#4a5a4a',roughness:.6,metalness:.2}),dk=new THREE.MeshStandardMaterial({color:'#1e2420'});CON.add(mesh(new THREE.BoxGeometry(3.4,.9,.8).translate(0,.45,0),gm));CON.add(mesh(new THREE.BoxGeometry(3.4,1.2,.3).rotateX(-.35).translate(0,1.3,-.35),gm));
  const scr=canvasTex(256,192,g=>{g.fillStyle='#0c2414';g.fillRect(0,0,256,192);g.strokeStyle='#5aff8a';g.lineWidth=2;g.beginPath();g.arc(128,96,80,0,7);g.stroke();g.beginPath();g.arc(128,96,45,0,7);g.stroke();g.beginPath();g.moveTo(48,96);g.lineTo(208,96);g.moveTo(128,16);g.lineTo(128,176);g.stroke();g.fillStyle='#5aff8a';g.font='bold 18px monospace';g.fillText('SENSOR OK',8,20)});
  for(let i=0;i<4;i++)CON.add(mesh(new THREE.BoxGeometry(.5,.38,.04).rotateX(-.35).translate(-1.2+i*.8,1.35,-.18),[0,1,2,3,4,5].map(k=>k===4?new THREE.MeshBasicMaterial({map:scr,toneMapped:false}):dk)))}
const floorB=mesh(new THREE.PlaneGeometry(9,9).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:rep(TX.plaster,3,3),color:'#5a5e56',roughness:.9}),false,true);floorB.position.set(BU.x,.03,BU.z);scene.add(floorB);
CON.position.set(BU.x,0,BU.z-2.6);scene.add(CON);
const LAMPS=[...Array(24)].map((_,i)=>{const m=mesh(new THREE.SphereGeometry(.035,8,6),new THREE.MeshBasicMaterial({color:'#3a1a14',toneMapped:false}),false,false);m.position.set(BU.x-1.5+(i%12)*.27,.93,BU.z-2.25-Math.floor(i/12)*.18);scene.add(m);return m});
const BTN=mesh(new THREE.CylinderGeometry(.09,.1,.06,20),new THREE.MeshBasicMaterial({color:'#5a1410',toneMapped:false}),false,false);BTN.position.set(BU.x+.9,.93,BU.z-2.3);scene.add(BTN);
const KEY=new THREE.Group();KEY.add(mesh(new THREE.BoxGeometry(.03,.03,.1),new THREE.MeshStandardMaterial({color:'#c8b070',metalness:.7,roughness:.3})));KEY.position.set(BU.x+.4,.95,BU.z-2.25);KEY.scale.setScalar(2.6);scene.add(KEY); /* [938] kunci diperbesar supaya terbaca di close-up */
const alarmL=new THREE.PointLight('#ff3020',0,12,1.6);alarmL.position.set(BU.x,3,BU.z-1);scene.add(alarmL);const roomL=new THREE.PointLight('#cfe0c8',10,14,1.4);roomL.position.set(BU.x,3.2,BU.z+1);scene.add(roomL);
const CH=[-.9,.9].map((dx,i)=>{const k=formaActor('perabot-kursi',{seed:381+i});k.position.set(BU.x+dx,0,BU.z-1.4);scene.add(k);return k});
const VAULT=new THREE.Group();{const st=new THREE.MeshStandardMaterial({color:'#8a8e8a',metalness:.6,roughness:.35});VAULT.add(mesh(new THREE.CylinderGeometry(1.4,1.4,.4,40).rotateX(Math.PI/2),st));for(let i=0;i<8;i++){const a=i/8*Math.PI*2;VAULT.add(mesh(new THREE.CylinderGeometry(.08,.08,.5,10).rotateX(Math.PI/2).translate(Math.cos(a)*1.15,Math.sin(a)*1.15,0),st))}VAULT.add(mesh(new THREE.TorusGeometry(.4,.05,8,24).translate(0,0,.25),st))}
const vaultHinge=new THREE.Group();vaultHinge.position.set(BU.x+3.4,1.6,BU.z+2.2);vaultHinge.add(VAULT);VAULT.position.set(-1.4,0,0);scene.add(vaultHinge);
const stampV=mesh(new THREE.PlaneGeometry(1.6,.6),new THREE.MeshBasicMaterial({map:canvasTex(500,190,g=>{g.strokeStyle='#c0302f';g.lineWidth=14;g.strokeRect(10,10,480,170);g.fillStyle='#c0302f';g.textAlign='center';g.textBaseline='middle';g.font='900 110px Poppins';g.fillText('RAHASIA',250,98)}),transparent:true,toneMapped:false,depthWrite:false}),false,false);stampV.layers.set(L_CARD);VAULT.add(stampV);stampV.position.z=.26;stampV.rotation.z=.2;
// ================= SILO FIELD (SL) at dusk: command rocket + silos whose lids open =================
const SL=V(120,0,-60);
const SILOS=[[-30,-20],[-10,-34],[12,-18],[30,-36],[44,-12]].map(([dx,dz])=>{const g=new THREE.Group();g.add(mesh(new THREE.CylinderGeometry(3.2,3.4,.6,24).translate(0,.3,0),conc));const lid=new THREE.Group();lid.add(mesh(new THREE.CylinderGeometry(2.6,2.6,.4,24).translate(2.6,.2,0),new THREE.MeshStandardMaterial({color:'#5a5e58',roughness:.7})));lid.position.set(-2.6,.6,0);g.add(lid);
  g.add(mesh(new THREE.CylinderGeometry(2.4,2.4,.05,24).translate(0,.62,0),new THREE.MeshBasicMaterial({color:'#0a0a0a'})));g.userData.lid=lid;g.position.set(SL.x+dx,0,SL.z+dz);scene.add(g);return g});
const CR=new THREE.Group();{const w=new THREE.MeshStandardMaterial({color:'#d8d8d0',roughness:.5}),dk=new THREE.MeshStandardMaterial({color:'#3a3e3a'});CR.add(mesh(new THREE.CylinderGeometry(.9,.9,14,20).translate(0,7,0),w));CR.add(mesh(new THREE.ConeGeometry(.9,3,20).translate(0,15.5,0),w));CR.add(mesh(new THREE.CylinderGeometry(.92,.92,1.2,20).translate(0,4,0),dk));
  for(let i=0;i<4;i++){const f=mesh(new THREE.BoxGeometry(.1,2.2,1.2).translate(0,1.1,1.2),dk);f.rotation.y=i*Math.PI/2;CR.add(f)}
  const fl=mesh(new THREE.ConeGeometry(.8,6,12,1,true).translate(0,-3,0).rotateX(Math.PI),new THREE.MeshBasicMaterial({color:'#ffc36a',transparent:true,opacity:.95,toneMapped:false,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}),false,false);fl.layers.set(L_FX);CR.add(fl);CR.userData.fl=fl}
scene.add(CR);const CRS=V(SL.x-50,0,SL.z+10);{const b=new THREE.Group();b.add(mesh(new THREE.CylinderGeometry(3.2,3.6,.8,24).translate(0,.4,0),conc));b.add(mesh(new THREE.CylinderGeometry(1.4,1.4,.05,20).translate(0,.82,0),new THREE.MeshBasicMaterial({color:'#0a0a0a'})));const ld=mesh(new THREE.CylinderGeometry(1.5,1.5,.3,20).rotateZ(1.3).translate(-2.4,1.3,0),new THREE.MeshStandardMaterial({color:'#5a5e58'}));b.add(ld);b.position.copy(CRS);scene.add(b)}
// ================= HOUSE + DOGHOUSE (HS) at night: the analogy =================
const HS=V(0,0,-100);const houseD=formaActor('fasad-ceko',{seed:382,lit:.6,tint:'#e8d8c0',night:1});houseD.position.set(HS.x,0,HS.z-6);scene.add(houseD);
const dogH=new THREE.Group();{const wd=new THREE.MeshStandardMaterial({map:rep(TX.wood,1,1),color:'#7a5232'});dogH.add(mesh(new THREE.BoxGeometry(1.4,1,1.2).translate(0,.5,0),wd));dogH.add(mesh(new THREE.ConeGeometry(1.1,.7,4).rotateY(Math.PI/4).translate(0,1.35,0),new THREE.MeshStandardMaterial({color:'#8a3a2a'})));
  dogH.add(mesh(new THREE.PlaneGeometry(.55,.6).translate(0,.32,.61),new THREE.MeshBasicMaterial({color:'#050505'}),false,false));const eyes=[-.08,.08].map(x=>{const e=mesh(new THREE.SphereGeometry(.03,8,6),new THREE.MeshBasicMaterial({color:'#ffe27a',toneMapped:false}),false,false);e.scale.setScalar(1.6);e.position.set(x,.42,.62);dogH.add(e);return e});dogH.userData.eyes=eyes;const dg=PK.dog({pose:'growl'});dg.rotation.y=-.95;dg.position.set(.25,0,.95);dg.scale.setScalar(1.15);dogH.add(dg);dogH.userData.dog=dg}
dogH.position.set(HS.x+3.2,0,HS.z+1);scene.add(dogH);
const chain=mesh(new THREE.TorusGeometry(.6,.03,6,20,Math.PI),new THREE.MeshStandardMaterial({color:'#8a8a86',metalness:.7}),false,false);chain.position.set(HS.x+3.2,.05,HS.z+2);chain.rotation.x=-Math.PI/2;scene.add(chain);
const signB=new THREE.Group();signB.add(mesh(new THREE.BoxGeometry(.08,1.4,.08).translate(0,.7,0),new THREE.MeshStandardMaterial({color:'#5a4030'})));const board=mesh(new THREE.BoxGeometry(1,.6,.05).translate(0,1.5,0),new THREE.MeshStandardMaterial({color:'#e8e0cc'}));signB.add(board);signB.position.set(HS.x+1,0,HS.z+4.2);scene.add(signB);
// ================= Opa (origin) + display desk: USSR sensor map / Cold-War table / 1993 paper =================
const DT=V(3.65,0,7.9),HTOP=.795;const dsk=PK.desk();dsk.position.copy(DT);scene.add(dsk);
const mapG=new THREE.Group();mapG.position.set(DT.x+.1,HTOP,DT.z);scene.add(mapG);
{const tx=canvasTex(900,560,g=>{g.fillStyle='#1e3a52';g.fillRect(0,0,900,560);g.fillStyle='#8aa0a8';g.strokeStyle='#d8eef8';g.lineWidth=3;g.beginPath();[[60,260],[120,140],[260,120],[420,60],[620,40],[860,90],[880,240],[760,330],[640,300],[520,380],[380,360],[240,420],[120,380]].forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();g.stroke();
  g.strokeStyle='rgba(216,238,248,.25)';g.lineWidth=1;for(let i=0;i<900;i+=45){g.beginPath();g.moveTo(i,0);g.lineTo(i,560);g.stroke()}for(let j=0;j<560;j+=45){g.beginPath();g.moveTo(0,j);g.lineTo(900,j);g.stroke()}
  g.fillStyle='#ffd21f';g.beginPath();g.arc(160,300,10,0,7);g.fill();g.fillStyle='#d8eef8';g.font='900 26px Poppins';g.fillText('MOSKOW',100,340)});
  mapG.add(mesh(new THREE.BoxGeometry(1.2,.012,.75).translate(0,.006,0),[0,1,2,3,4,5].map(i=>i===2?new THREE.MeshStandardMaterial({map:tx,roughness:.85}):new THREE.MeshStandardMaterial({color:'#2a2a28'}))))}
const SENS=[...Array(26)].map((_,i)=>{const r=rng(380+i);const m=mesh(new THREE.SphereGeometry(.012,8,6),new THREE.MeshBasicMaterial({color:'#3a5a3a',toneMapped:false}),false,false);m.position.set(-.4+r()*.85,.02,-.22+r()*.28);mapG.add(m);return m});
const MOS=V(-.42,.02,.04);const SLNK=SENS.slice(0,8).map(s=>{const c=new THREE.LineCurve3(MOS,s.position.clone());const m=mesh(new THREE.TubeGeometry(c,4,.002,4,false),new THREE.MeshBasicMaterial({color:'#7aa8c0',toneMapped:false}),false,false);mapG.add(m);return m});
const paper93=mesh(new THREE.PlaneGeometry(.42,.56).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:canvasTex(420,560,g=>{g.fillStyle='#efe8d4';g.fillRect(0,0,420,560);g.fillStyle='#1b1519';g.textAlign='center';g.font='900 50px Georgia';g.fillText('KORAN 1993',210,64);g.fillRect(20,84,380,6);g.font='900 30px Georgia';g.fillText('SISTEM "DEAD',210,150,360);g.fillText('HAND" TERUNGKAP',210,190,360);g.fillStyle='#4a4640';g.fillRect(40,230,340,150);g.fillStyle='#8a826e';for(let i=0;i<5;i++)g.fillRect(40,400+i*28,340,10)}),roughness:.9}),false,false);paper93.position.set(DT.x+.15,HTOP+.022,DT.z+.04);scene.add(paper93);
// people
const offs=[char3D('soviet',1.82),char3D('soviet',1.8),char3D('soviet',1.84)];offs.forEach(c=>scene.add(c));const thief=char3D('suit',1.78);thief.material.color.set('#3a3a44');scene.add(thief);
const FX=fxPool(40);
Object.assign(Y,{y80:makeYear('1980-AN'),peri:makeYear('PERIMETER'),dead:makeYear('"DEAD HAND"'),y93:makeYear('1993')});
//@@STORY
MUSIC_MODE='eerie';PRESET_B='night';
const PROPER=new Set(['perang','dingin','soviet','perimeter','barat','ded','hen','moskow']);
const FIX={'ded':'Dead','hen':'Hand','hen.':'Hand.'};
const t_hookEnd=A('pernah');
/* EXPOSURE SHEET (DIRECT) — id | Aksi | Suara | Kamera | Subjek (titik terang) | Momen puncak   — tegang, tanpa ledakan nuklir
   h1     | bunker kosong, kursi kosong, lampu konsol berkedip sendiri | dengung + bip pelan | dorong pelan | tombol merah | bip ketiga
   h2     | tutup silo terbuka, roket komando melesat memancarkan gelombang | gemuruh + gelombang radio | rendah dari padang | roket | "orangnya"
   h3     | Opa tegang | detak | hostCam | Opa | "ada"
   y80    | peta di meja: 1980-AN | timpani + angin | iso | angka | "panas"
   fear   | para jenderal di bunker, lampu padam saat "dihabisi" | dengung → klik padam | medium | wajah | "dihabisi"
   q      | Opa: mereka bikin apa? | pop | hostCam | Opa | "apa"
   name   | "PERIMETER" → "DEAD HAND" di atas konsol | timpani ×2 | dorong pelan | teks | "mati"
   sensors| peta: sensor berkedip di seluruh negeri, satu menyala merah, kabel ke Moskow putus | bip + putus | iso | sensor merah | "putus"
   bunker | perwira jaga memutar kunci | klik kunci + sirene pelan | close-up | kunci | "komando"
   rocket | roket terbang melintas, gelombang ke silo, tutup silo terbuka | gemuruh + ping beruntun | tele mengikuti | roket | "tembak"
   lucky  | Opa: manusia yang memutuskan | pop | hostCam | Opa | "untungnya"
   human  | tangan perwira ragu di atas tombol, "MANUSIA" | detak | close-up | tombol | "manusia"
   sial   | pintu brankas raksasa menutup, cap RAHASIA | derit baja + dentum | medium | pintu | "dirahasiain"
   kok    | Opa: kok sial? | pop | hostCam | Opa | "sial"
   game   | rumah malam, kandang anjing (mata menyala, geraman), papan kosong, maling santai lewat | geraman + langkah | wide | papan kosong | "tahu"
   y93    | koran 1993 di meja | kertas + timpani | top-down | koran | "bubar"
   still  | konsol bunker berdebu masih berkedip, "MASIH ADA?" | bip | dorong pelan | lampu | "sekarang"
   final1 | Opa: senjata buat bikin takut | detak | hostCam | Opa | "takut"
   final2 | LOOP: bunker kosong berkedip (= frame pertama) | bip pelan | dorong pelan | tombol | akhir = awal */
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// hroc | "Gimana caranya ngebales serangan..." → 'ngebales' = CR | flash-forward | hum,beep | Pos(t) fov44 | CR | 0.84s
// hemp | "kalau semua orangnya" → 'orangnya' = CH | cerita | rumble,ping |  | CH | 3.13s
// h3 | "udah gak ada?" → Opa | opa | heartbeat | HOSTCAM (Opa) | Opa | -
// y80 | "Pernah dulu, tahun delapan puluhan." → 'delapan' = Y.y80 | cerita | wind | ISO(V(DT.x+.1,HTOP+.02,DT.z),1.0) | Y.y80 | 6.03s
// cold | "Perang Dingin lagi panas-panasnya." → 'perang' = mapG | glide | timpani | ISO(V(DT.x-.05,HTOP+.02,DT.z-.03),.78) | mapG | 7.27s
// fear | "Soviet takut satu hal:" → 'soviet' = offs | cerita | hum | O(BU,[2.6,1.6,2.4],[2.2,1.6,2],[-.4,1.4,-1.6]) fov42 | offs | 9.45s
// fear1b | "pemimpinnya" → 'pemimpinnya' = offs[1] | glide | - | O(BU,[.65,1.68,.5],[.55,1.66,.25],[0,1.58,-1.2]) fov38 | offs[1] | 11.13s
// fear2 | "dihabisi duluan," → 'dihabisi' = offs[1] | cerita | - | O(BU,[1.7,1.7,1.7],[1.5,1.68,1.45],[-.5,1.45,-1. fov50 | offs[1] | 11.75s
// fear3 | "terus gak ada lagi yang bisa nyuruh balas." → 'nyuruh' = CH | cerita | - | O(BU,[-.1,1.25,1.5],[-.05,1.2,1.15],[-.9,.6,-1.4 fov40 | CH | 14.61s
// q | "Terus mereka bikin apa?" → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// name | "Sistem namanya Perimeter." → 'perimeter' = Y.peri | cerita | timpani | O(BU,[1.8,1.5,2.6],[1.4,1.6,2.1],[0,1.7,-2.4]) fov44 | Y.peri | 18.28s
// name2 | "Orang Barat nyebutnya Ded Hen." → 'ded' = Y.dead | cerita | timpani | O(BU,[-.6,2.0,2.0],[-.4,2.2,1.5],[0,2.5,-2]) fov46 | Y.dead | 20.41s
// hand | "Tangan orang mati." → 'tangan' = BTN,offs[0] | cerita | - | P3([BU.x+2.05,1.45,BU.z+.45],[BU.x+1.9,1.4,BU.z… fov40 | BTN,offs[0] | 21.29s
// sensors | "Cara kerjanya: sensor di" → 'sensor' = mapG | cerita | beep | ISO(V(DT.x+.1,HTOP+.02,DT.z),1.0) | mapG | 23.86s
// sensors1b | "seluruh negeri ngukur getaran tanah," → 'seluruh' = mapG | glide | - | ISO(V(DT.x+.12,HTOP+.02,DT.z+.02),.85) | mapG | 24.48s
// sensors2 | "radiasi, sama tekanan udara." → 'radiasi' = mapG | cerita | - | ISO(V(DT.x+.2,HTOP+.02,DT.z-.05),.62) | mapG | 26.67s
// trig | "Kalau ada tanda ledakan nuklir..." → 'ledakan' = mapG | cerita | - | MatrixWorld(true) | mapG | 29.70s
// cut | "dan hubungan ke Moskow putus..." → 'moskow' = mapG | glide | - | ISO(V(DT.x-.15,HTOP+.02,DT.z+.0),.55) | mapG | 32.12s
// bunker | "...perwira jaga di bunker bisa" → 'perwira' = offs[0] | cerita | steps |  | offs[0] | 33.48s
// key | "ngeluarin roket komando." → 'ngeluarin' = KEY | cerita | - | P3([L.x+1.25,1.95,L.z+1.6],[L.x+1.1,1.85,L.z+1.… fov26 | KEY | 35.16s
// rocket | "Roket ini terbang" → 'terbang' = CR | cerita | rumble | Pos(t) fov40 | CR | 37.47s
// rocket1b | "ngelintasin negara," → 'ngelintasin' = CR | glide | - | Pos(t) fov34 | CR | 37.91s
// rocket2 | "sambil nyiarin perintah" → 'nyiarin' = CR | cerita | - | Pos(t) fov36 | CR | 39.48s
// silo | "tembak ke rudal-rudal lain." → 'rudal-rudal' = SILOS | cerita | - | P3([SL.x+18,3,SL.z+2],[SL.x+16,3.6,SL.z-1],sp) fov44 | SILOS | 41.04s
// lucky | "Untungnya, Soviet gak percaya mesin sepenuhny…" → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// human | "Keputusan terakhir tetap di tangan manusia." → 'tangan' = BTN,offs[0] | cerita | heartbeat,timpani | P3([L.x-.8,L.y+.75,L.z+1.2],[L.x-.6,L.y+.6,L.z+… | BTN,offs[0] | 46.96s
// sial | "Sialnya..." → Opa | opa | creak | O(BU,[-1,1.6,-.2],[-.8,1.6,.2],[3.4,1.6,2.2]) fov44 | Opa | -
// vault | "sistemnya dirahasiain." → 'dirahasiain' = VAULT | cerita | - | O(BU,[-1,1.6,-.2],[-.8,1.6,.2],[3.4,1.6,2.2]) fov44 | VAULT | 49.73s
// kok | "Kok sial?" → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// game | "Bayangin punya anjing galak buat" → 'anjing' = dogH | cerita | growl | P3([HS.x+8,1.6,HS.z+12],[HS.x+7,1.6,HS.z+10.6],… fov44 | dogH | 52.48s
// game1b | "jaga rumah..." → 'rumah' = houseD | glide | - | P3([HS.x+10,2.3,HS.z+16],[HS.x+9,2.2,HS.z+14.6]… fov46 | houseD | 53.85s
// game2 | "tapi gak pasang tulisan awas anjing." → 'tulisan' = signB | cerita | wind | P3([HS.x+3,1.7,HS.z+10],[HS.x+2.6,1.7,HS.z+9.2]… fov42 | signB | 55.78s
// thief | "Malingnya gak takut," → 'malingnya' = thief | cerita | - | V(tx-1.5,1.6,tz+6.5) fov44 | thief | 57.29s
// thief2 | "karena gak tahu." → 'tahu' = thief | glide | - | V(tx+2.2,1.5,tz+3.0) fov38 | thief | 59.26s
// y93 | "Dunia baru tahu tahun 1993," → '1993' = paper93 | cerita | growl,paper,timpani | ISO(V(DT.x+.15,HTOP+.02,DT.z+.04),1.0) | paper93 | 61.25s
// bubar | "setelah Soviet bubar." → 'bubar' = paper93 | glide | - | ISO(V(DT.x+.15,HTOP+.02,DT.z+.04),.55) | paper93 | 63.52s
// still | "Dan menurut banyak sumber, sistem ini..." → 'sistem' = CON | cerita | hum,beep | O(BU,[.3,2.3,3.6],[.2,2.15,2.9],[0,.9,-2.4]) fov50 | CON | 65.88s
// still2 | "masih ada sampai sekarang." → 'masih' = BTN | glide | beep | O(BU,[1.55,1.4,-.6],[1.4,1.35,-.9],[.9,.95,-2.3] fov36 | BTN | 67.14s
// final1 | "Senjata buat bikin musuh takut..." → Opa | opa | heartbeat | HOSTCAM (Opa) | Opa | -
// final2 | "tapi musuhnya gak dikasih tahu." → Opa | opa | beep |  | Opa | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[[0,'hroc'],[A('kalau',1),'hemp'],[A('udah'),'h3'],
  [A('pernah'),'y80'],[A('perang',1),'cold'],[A('soviet',1),'fear'],[A('pemimpinnya'),'fear1b'],[A('dihabisi'),'fear2'],[A('terus',1),'fear3'],[A('terus',2),'q'],
  [A('sistem',1),'name'],[A('orang',1),'name2'],[A('tangan',1),'hand'],
  [A('cara'),'sensors'],[A('seluruh'),'sensors1b'],[A('radiasi'),'sensors2'],[A('kalau',2),'trig'],[A('dan',1),'cut'],
  [A('perwira'),'bunker'],[A('ngeluarin'),'key'],[A('roket',2),'rocket'],[A('ngelintasin'),'rocket1b'],[A('sambil'),'rocket2'],[A('tembak'),'silo'],
  [A('untungnya'),'lucky'],[A('keputusan'),'human'],[A('sialnya'),'sial'],[A('sistemnya'),'vault'],[A('kok'),'kok'],
  [A('bayangin'),'game'],[A('jaga',2),'game1b'],[A('tapi',1),'game2'],[A('malingnya'),'thief'],[A('karena'),'thief2'],
  [A('dunia'),'y93'],[A('setelah'),'bubar'],[A('dan',2),'still'],[A('masih'),'still2'],[A('senjata'),'final1'],[A('tapi',2),'final2'],[END+5,'end']];
// [938] sub-shot → set asal (UPDATE & rig dasar memakai id set asal)
const BASE={hroc:'h2',hemp:'h1',cold:'y80',fear1b:'fear',fear2:'fear',fear3:'h1',name2:'name',hand:'human',sensors1b:'sensors',sensors2:'sensors',trig:'sensors',cut:'sensors',key:'bunker',rocket1b:'rocket',rocket2:'rocket',silo:'rocket',vault:'sial',game1b:'game',game2:'game',thief:'game',thief2:'game',bubar:'y93',still2:'still'},B=id=>BASE[id]||id;
const HOST_SHOTS=['h3','q','lucky','sial','kok','final1','final2'];
const FLASH_FWD=['hroc']; // hook = cuplikan klimaks: roket komando meluncur (momen 36,8 dtk), lalu kembali ke awal cerita
const GLIDE={cold:.8,fear1b:.6,sensors1b:.8,cut:.8,rocket1b:.6,game1b:.7,thief2:.6,bubar:.8,still2:.8};
CAP_HIDE.push([A('tahun',2),A('1993',1,true)]);
const DIPS=[[A('pernah'),'#05060a',.25],[A('dunia'),'#05060a',.25]];
const IRIS=[[A('bayangin'),.5]];
const FLASHES=[];
const T_OFF=A('dihabisi'),T_RED=A('ledakan'),T_CUT=A('putus'),T_KEY=A('ngeluarin'),T_FIRE=A('tembak'),T_SHUT=A('dirahasiain'),T_THIEF=A('malingnya');
const IMPACTS=[[1.5,.03],[A('kalau',1),.05],[A('panas-panasnya'),.03],[T_OFF,.04],[A('perimeter'),.04],[A('hen'),.05],[T_RED,.04],[T_CUT,.05],[T_KEY,.04],[T_FIRE,.05],[A('manusia'),.04],[T_SHUT,.06],[A('1993'),.04]];
const crPos=t=>{const s=shotAt(t);if(s.id==='hroc'){const u=Math.max(0,t-.3);return V(CRS.x,u*u*5,CRS.z)}if(B(s.id)==='rocket'){const u=t-A('roket',2);return V(CRS.x+u*18,30+u*6,CRS.z-u*12)}return V(CRS.x,-30,CRS.z)};
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'night',fill:1.4,creep:.0015,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};
  const ISO=(L,H)=>{r.pos=CAM.iso(L,lerp(-14,-6,sp),46,H);r.look=L;r.fov=9;r.focus=L;r.fstop=2.8;r.eye=L;r.pb='dusk';r.fill=1.2};
  switch(B(s.id)){
    case 'h1': case 'final2': case 'still': O(BU,[.3,2.3,3.6],[.2,2.15,2.9],[0,.9,-2.4]);r.preset=.5;r.fill=1.3;r.fov=50;r.creep=0;r.focus=V(BU.x+.9,.95,BU.z-2.3);r.eye=r.focus;break;
    case 'name': O(BU,[1.8,1.5,2.6],[1.4,1.6,2.1],[0,1.7,-2.4]);r.preset=.5;r.fill=1.2;r.fov=44;break;
    case 'fear': O(BU,[2.6,1.6,2.4],[2.2,1.6,2],[-.4,1.4,-1.6]);r.preset=.5;r.fill=t>T_OFF?.4:1.2;r.fov=42;r.focus=V(BU.x-.4,1.6,BU.z-1.6);break;
    case 'bunker': case 'human': {const L=(s.id==='human'?BTN:KEY).position.clone();r.pos=s.id==='human'?P3([L.x-.8,L.y+.75,L.z+1.2],[L.x-.6,L.y+.6,L.z+.95],sp):P3([L.x-2.4,L.y+.9,L.z+2.7],[L.x-2.1,L.y+.85,L.z+2.3],sp);r.look=s.id==='human'?L:L.clone().add(V(-.3,.3,0));r.fov=s.id==='human'?36:44;r.preset=.5;r.fill=1.2;r.focus=L;r.fstop=2;r.eye=s.id==='human'?BTN.position.clone():L}break;
    case 'sial': O(BU,[-1,1.6,-.2],[-.8,1.6,.2],[3.4,1.6,2.2]);r.preset=.5;r.fill=1.1;r.fov=44;r.eye=V(BU.x+2,1.6,BU.z+2.4);break;
    case 'h2': {const c=crPos(t);r.pos=V(CRS.x+22,1.4,CRS.z+30);r.look=c.clone().add(V(0,6,0));r.pb='dusk';r.fill=1.2;r.fov=44;r.creep=0;r.eye=c.clone().add(V(0,2,0));r.pos.add(CAM.shake(t,.06,1.2,6))}break;
    case 'rocket': {const c=crPos(t);r.pos=c.clone().add(V(-30,-6,40));r.look=c;r.pb='dusk';r.fill=1.2;r.fov=40;r.creep=0;r.eye=c}break;
    case 'y80': ISO(V(DT.x+.1,HTOP+.02,DT.z),1.0);break;
    case 'sensors': ISO(V(DT.x+.1,HTOP+.02,DT.z),1.0);r.eye=t>T_RED-.2?SENS[9].getWorldPosition(V(0,0,0)):r.eye;break;
    case 'y93': ISO(V(DT.x+.15,HTOP+.02,DT.z+.04),1.0);break;
    case 'game': r.pos=P3([HS.x+8,1.6,HS.z+12],[HS.x+7,1.6,HS.z+10.6],sp);r.look=V(HS.x+1.6,1.1,HS.z+1);r.fov=44;r.fill=1.4;r.eye=t<T_THIEF?V(HS.x+1,1.5,HS.z+4.2):thief.position.clone().add(V(0,1.4,0));break;
    default: hostCam(r,O,false);r.pb='dusk';r.fill=1.2;
  }
  switch(s.id){
    case 'fear1b': O(BU,[.65,1.68,.5],[.55,1.66,.25],[0,1.58,-1.2]);r.fov=38;r.preset=.5;r.fill=1.2;r.focus=V(BU.x,1.6,BU.z-1.2);break;
    case 'fear3': O(BU,[-.1,1.25,1.5],[-.05,1.2,1.15],[-.9,.6,-1.4]);r.fov=40;r.preset=.4;r.fill=.9;r.creep=.003;break;
    case 'cold': ISO(V(DT.x-.05,HTOP+.02,DT.z-.03),.78);break;
    case 'hand': r.pos=P3([BU.x+2.05,1.45,BU.z+.45],[BU.x+1.9,1.4,BU.z+.2],sp);r.look=V(BU.x+1.2,1.15,BU.z-2.0);r.fov=40;r.preset=.5;r.fill=1.2;r.focus=BTN.position.clone();break;
    case 'sensors1b': ISO(V(DT.x+.12,HTOP+.02,DT.z+.02),.85);break;
    case 'cut': ISO(V(DT.x-.15,HTOP+.02,DT.z+.0),.55);r.eye=V(DT.x-.32,HTOP+.02,DT.z+.04);break;
    case 'bunker': {const L=KEY.position;r.pos=P3([L.x-2.4,L.y+.9,L.z+2.7],[L.x-2.1,L.y+.85,L.z+2.3],sp);r.look=V(BU.x+.2,1.45,BU.z-1.6);r.fov=44;r.preset=.5;r.fill=1.2;r.focus=V(BU.x+.2,1.5,BU.z-1.6)}break;
    case 'key': {const L=KEY.position;r.pos=P3([L.x+1.25,1.95,L.z+1.6],[L.x+1.1,1.85,L.z+1.4],sp);r.look=L.clone();r.fov=26;r.preset=.5;r.fill=1.2;r.focus=L.clone();r.fstop=4}break;
    case 'rocket1b': {const c=crPos(t);r.pos=c.clone().add(V(22,-12,-22));r.look=c;r.fov=34;r.pb='dusk';r.fill=1.2;r.creep=0}break;
    case 'silo': {r.pos=P3([SL.x+18,3,SL.z+2],[SL.x+16,3.6,SL.z-1],sp);r.look=V(SL.x+8,1.5,SL.z-20);r.fov=44;r.pb='dusk';r.fill=1.8;r.creep=0}break;
    case 'sial': case 'final2': hostCam(r,O,false);r.pb='dusk';r.fill=1.2;break;
    case 'game': r.pos=P3([HS.x+5.0,1.0,HS.z+4.6],[HS.x+4.6,.95,HS.z+4.0],sp);r.look=V(HS.x+3.2,.55,HS.z+1);r.fov=38;r.fill=1.4;r.eye=V(HS.x+3.2,.45,HS.z+1.6);break;
    case 'game1b': r.pos=P3([HS.x+10,2.3,HS.z+16],[HS.x+9,2.2,HS.z+14.6],sp);r.look=V(HS.x+.8,2.1,HS.z-3);r.fov=46;r.fill=1.4;r.eye=V(HS.x+3.2,.5,HS.z+1);break;
    case 'thief2': {const k=clamp((t-T_THIEF+.3)/3.0),tx=HS.x+lerp(7,0,k),tz=HS.z+lerp(5.5,3,k);r.pos=V(tx+2.2,1.5,tz+3.0);r.look=V(tx,1.2,tz);r.fov=38;r.fill=1.4;r.eye=V(tx,1.4,tz)}break;
    case 'bubar': ISO(V(DT.x+.15,HTOP+.02,DT.z+.04),.55);break;
    case 'human': {const L=BTN.position;r.pos=P3([L.x-1.5,1.4,L.z+.75],[L.x-1.35,1.37,L.z+.62],sp);r.look=V(L.x+.25,1.02,L.z+.1);r.fov=40;r.preset=.5;r.fill=1.2;r.focus=L.clone()}break;
    case 'still2': O(BU,[1.55,1.4,-.6],[1.4,1.35,-.9],[.9,.95,-2.3]);r.fov=36;r.preset=.5;r.fill=1.2;r.focus=V(BU.x+.9,.95,BU.z-2.3);break;
    case 'fear2': O(BU,[1.7,1.7,1.7],[1.5,1.68,1.45],[-.5,1.45,-1.4]);r.fov=50;break;
    case 'name2': O(BU,[-.6,2.0,2.0],[-.4,2.2,1.5],[0,2.5,-2]);r.fov=46;break;
    case 'sensors2': ISO(V(DT.x+.2,HTOP+.02,DT.z-.05),.62);break;
    case 'trig': {mapG.updateMatrixWorld(true);const L=SENS[9].getWorldPosition(V(0,0,0));ISO(L,.5);r.eye=L}break;
    case 'rocket2': {const c=crPos(t);r.pos=c.clone().add(V(-12,4,20));r.look=c;r.fov=36;r.pb='dusk';r.fill=1.2;r.creep=0}break;
    case 'game2': r.pos=P3([HS.x+3,1.7,HS.z+10],[HS.x+2.6,1.7,HS.z+9.2],sp);r.look=V(HS.x+1.4,1.15,HS.z+4);r.fov=42;r.eye=V(HS.x+1,1.5,HS.z+4.2);break;
    case 'thief': {const k=clamp((t-T_THIEF+.3)/3.0),tx=HS.x+lerp(7,0,k),tz=HS.z+lerp(5.5,3,k);r.pos=V(tx-1.5,1.6,tz+6.5);r.look=V(tx+.5,1.1,tz);r.fov=44;r.eye=V(tx,1.4,tz)}break;
  }
  r.pos.add(CAM.hand(t,r.pos,r.look,.002,s.i));
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}

// Narasi → Layar (STANDAR 001): kata narasi tiap shot + benda yang wajib tampil besar & utuh saat kata itu diucapkan.
const SUBJ={
  hroc:{say:'ngebales',at:subjBox(CR)}, hemp:{say:'orangnya',at:subjBox(...CH)},
  y80:{say:'delapan',at:subjBox(Y.y80)}, cold:{say:'perang',at:subjBox(mapG)},
  fear:{say:'soviet',at:subjBox(...offs)}, fear1b:{say:'pemimpinnya',at:subjBox(offs[1])}, fear2:{say:'dihabisi',at:subjBox(offs[1])}, fear3:{say:'nyuruh',at:subjBox(...CH)},
  name:{say:'perimeter',at:subjBox(Y.peri)}, name2:{say:'ded',at:subjBox(Y.dead)}, hand:{say:'tangan',at:subjBox(BTN,offs[0])},
  sensors:{say:'sensor',at:subjBox(mapG)}, sensors1b:{say:'seluruh',at:subjBox(mapG)}, sensors2:{say:'radiasi',at:subjBox(mapG)}, trig:{say:'ledakan',at:subjBox(mapG)}, cut:{say:'moskow',at:subjBox(mapG)},
  bunker:{say:'perwira',at:subjBox(offs[0])}, key:{say:'ngeluarin',at:subjBox(KEY)},
  rocket:{say:'terbang',at:subjBox(CR)}, rocket1b:{say:'ngelintasin',at:subjBox(CR)}, rocket2:{say:'nyiarin',at:subjBox(CR)}, silo:{say:'rudal-rudal',at:subjBox(...SILOS)},
  human:{say:'tangan',n:2,at:subjBox(BTN,offs[0])}, vault:{say:'dirahasiain',at:subjBox(VAULT)},
  game:{say:'anjing',at:subjBox(dogH)}, game1b:{say:'rumah',at:subjBox(houseD)}, game2:{say:'tulisan',at:subjBox(signB)}, thief:{say:'malingnya',at:subjBox(thief)}, thief2:{say:'tahu',at:subjBox(thief)},
  y93:{say:'1993',at:subjBox(paper93)}, bubar:{say:'bubar',at:subjBox(paper93)}, still:{say:'sistem',n:2,at:subjBox(CON)}, still2:{say:'masih',at:subjBox(BTN)},
};
// QA_OK — ditinjau 6 Des 2026 (contact sheet + frame CAM): temuan qa-clip ini sengaja/positif palsu.
//   PROP/CHAR = kotak-batas grup yang bertumpuk (deret kendaraan, bangunan latar, benda di dalam tenda/ruang, benda parkir di y −200)
//   CAM = kamera di dalam kotak-batas grup besar (interior sengaja: tenda, kabin, terowongan; atau grup latar), frame dicek bersih
//   EDGE = figuran di tepi frame pada shot rapat, bukan subjek
const QA_OK={'*':[],
  fear1b:["EDGE char:soviet"],
  human:["EDGE char:soviet"],
  key:["EDGE char:soviet"]};
// LIGHT_FIX — cahaya terbaca per shot (tools/qa-light.mjs --fix): key = lampu lembut dari kamera, exp = pengali eksposur
const LIGHT_FIX={hemp:{key:2.8,exp:1},cold:{key:0.8,exp:1},fear2:{key:1.4,exp:1},fear3:{key:2,exp:1},sensors:{key:0.8,exp:1},sensors1b:{key:0.8,exp:1},sensors2:{key:0.8,exp:1},trig:{key:0.8,exp:1},cut:{key:0.8,exp:1},human:{key:0.8,exp:1},vault:{key:2.8,exp:1.2},game:{key:2,exp:1},game2:{key:0.8,exp:1},thief:{key:2,exp:1},thief2:{key:0.8,exp:1},still:{key:0.8,exp:1},still2:{key:6,exp:1.6},y80:{key:0.8,exp:1},name:{key:0.8,exp:1},name2:{key:2.8,exp:1.2}};
// LIGHT_OK — dicek mata 6 Des 2026: still2 = ruang kendali, terbaca
const LIGHT_OK=['still2'];
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.hum(w,2.4,.6);S.beep(w+.5,880,.3);S.beep(w+1,880,.3);S.beep(w+1.5,1100,.45)}],[A('kalau',1),(S,w)=>{S.rumble(w,2.4,1);S.ping(w+.6);S.ping(w+1.1)}],[A('udah'),(S,w)=>S.heartbeat(w,2,.5)],
  [A('pernah'),(S,w)=>S.wind(w,3,.4)],[A('panas-panasnya'),(S,w)=>S.timpani(w)],[A('soviet',1),(S,w)=>S.hum(w,3,.4)],[T_OFF,(S,w)=>{S.click(w);S.thud(w+.05,.3)}],[A('terus',2),(S,w)=>S.pop(w)],
  [A('perimeter'),(S,w)=>S.timpani(w)],[A('hen'),(S,w)=>S.timpani(w)],[A('cara'),(S,w)=>{for(let i=0;i<8;i++)S.beep(w+.3+i*.5,1200+(i%3)*200,.2)}],[T_RED,(S,w)=>S.beep(w,600,.6)],[T_CUT,(S,w)=>{S.clang(w,3000,.2);S.static(w+.05,.8)}],
  [A('perwira'),(S,w)=>S.steps(w,3,.4,.4,1)],[T_KEY,(S,w)=>{S.click(w);S.siren(w+.3,2.4,.35)}],[A('roket',2),(S,w)=>S.rumble(w,3,.8)],...[0,1,2,3,4].map(i=>[T_FIRE+i*.3,(S,w)=>{S.ping(w);S.creak(w+.05,.4)}]),
  [A('untungnya'),(S,w)=>S.pop(w)],[A('keputusan'),(S,w)=>S.heartbeat(w,4,.6)],[A('manusia'),(S,w)=>S.timpani(w)],[A('sialnya'),(S,w)=>S.creak(w+.3,1.6)],[T_SHUT,(S,w)=>{S.thud(w,.9);S.clang(w+.05,180,.5);S.stamp(w+.4)}],
  [A('kok'),(S,w)=>S.pop(w)],[A('anjing',1),(S,w)=>S.growl(w,1.4,.8)],[A('awas'),(S,w)=>S.wind(w,1.4,.3)],[T_THIEF,(S,w)=>S.steps(w,6,.45,.4)],[A('tahu',2),(S,w)=>S.growl(w,.8,.5)],
  [A('dunia'),(S,w)=>S.paper(w,.6)],[A('1993'),(S,w)=>S.timpani(w)],[A('dan',2),(S,w)=>{S.hum(w,3,.4);S.beep(w+1,880,.3)}],[A('sekarang'),(S,w)=>S.beep(w,1100,.4)],[A('senjata'),(S,w)=>S.heartbeat(w,2,.4)],[A('tapi',2),(S,w)=>{S.beep(w+.4,880,.3);S.beep(w+1,880,.3)}],
];
function ambience(t){const s=B(shotAt(t).id);const bun=['h1','fear','name','bunker','human','sial','still','final2'].includes(s);return{engine:0,strain:0,beds:{hum:bun?.45:0,room:bun?.35:0,wind:bun?.05:.35,night:['game'].includes(s)?.5:0,radio:['sensors','rocket'].includes(s)?.3:0}}}
//@@UPDATE
  const shS=shotAt(t),ltS=t-shS.t0;FX.reset();const bid=B(sid);
  [...offs,thief].forEach(c=>c.visible=false);
  // console lamps blink (deterministic); alarm red when the rocket is ordered
  {const bun=['h1','fear','name','bunker','human','sial','still','final2'].includes(bid);const dark=bid==='fear'&&t>T_OFF;LAMPS.forEach((m,i)=>m.material.color.set(!dark&&bun&&Math.floor(t*3+i*1.7)%3===0?(i%5?'#7aff8a':'#ff4a3a'):'#2a1a14'));
   BTN.material.color.set(bun&&Math.floor(t*2)%2?'#ff2a1a':'#5a1410');alarmL.intensity=bid==='bunker'&&t>T_KEY?(Math.floor(t*3)%2?30:6):0;roomL.intensity=dark?.5:10;
   KEY.rotation.z=bid==='bunker'?-smoother(clamp((t-T_KEY)/.4))*1.4:0}
  // dust in the 'still' shot
  if(bid==='still')for(let i=0;i<8;i++){const ph=(t*.08+i*.125)%1;FX.puff(V(BU.x-1.5+i*.4,1+ph*1.5,BU.z-1.6),.05,.3*(1-ph),'#e8dcc0')}
  if(bid==='fear'){offs.forEach((c,i)=>putC(c,BU.x-1.4+i*1.4,BU.z-1.6+(i%2)*.4,{expr:t>T_OFF?'shock':'worried',look:i-1,armL:t>T_OFF?[1.8,.4]:[.3,.2],handL:'open'},t))}
  if(['bunker','human'].includes(bid)){putC(offs[0],bid==='human'?BTN.position.x+1.5:BU.x+.2,bid==='human'?BTN.position.z+.15:BU.z-1.6,{expr:bid==='human'?'worried':'stern',armR:[1.4,1.2],handR:'point',look:1},t);putC(offs[1],bid==='human'?BTN.position.x+2.6:BU.x+1.4,bid==='human'?BTN.position.z-.7:BU.z-1.8,{expr:'stern',look:-1},t)}
  // vault door swings shut
  {const k=bid==='sial'?smoother(clamp((t-T_SHUT+1)/1.0)):0;vaultHinge.rotation.y=-(1-k)*1.4;stampV.visible=bid==='sial'&&t>T_SHUT+.35;if(stampV.visible)stampV.scale.setScalar(Math.max(.01,backOut((t-T_SHUT-.35)/.25)))}
  // command rocket + silo lids
  {const c=crPos(t);CR.position.copy(c);CR.visible=['h2','rocket'].includes(bid);CR.rotation.set(bid==='rocket'?-.5:0,0,bid==='rocket'?-.6:0);CR.userData.fl.visible=CR.visible;if(CR.visible){CR.userData.fl.scale.set(1+Math.sin(t*40)*.1,1+Math.sin(t*23)*.15,1);ringFx(t,c.clone().add(V(0,8,0)),V(0,1,0),3,.8,'#9ad8ff',18);
     for(let i=0;i<10;i++){const ph=(t*.8+i*.1)%1;FX.puff(c.clone().add(V(Math.sin(i)*ph*2,-ph*10,Math.cos(i)*ph*2)),1.2+ph*3,.5*(1-ph),'#e8e2d8')}}
   SILOS.forEach((s,i)=>{const k=(bid==='rocket'||bid==='h2')?smoother(clamp((t-(bid==='rocket'?T_FIRE+i*.3:99))/.6)):0;s.userData.lid.rotation.z=k*1.6})}
  if(bid==='rocket'&&t>T_FIRE)SILOS.forEach(s=>ringFx(t,s.position.clone().add(V(0,2,0)),V(0,1,0),2,1.2,'#ff8a6a',6));
  // desk: sensor map / 1993 paper
  mapG.visible=['y80','sensors'].includes(bid);SENS.forEach((m,i)=>m.material.color.set(bid==='sensors'&&t>T_RED&&i===9?(Math.floor(t*4)%2?'#ff3a2a':'#6a1010'):(Math.floor(t*2+i*1.3)%4===0?'#8aff9a':'#3a5a3a')));
  SLNK.forEach((l,i)=>{l.visible=mapG.visible&&!(bid==='sensors'&&t>T_CUT&&i<8);});
  paper93.visible=bid==='y93';
  // analogy: the fierce dog nobody announced (eyes in the doghouse, blank sign), a thief strolls past
  {const on=bid==='game';dogH.visible=chain.visible=signB.visible=houseD.visible=true;dogH.userData.eyes.forEach(e=>e.visible=on&&Math.floor(t*1.5)%5!==0);if(on&&t>T_THIEF-.3){const k=clamp((t-T_THIEF+.3)/3.0);putC(thief,HS.x+lerp(7,0,k),HS.z+lerp(5.5,3,k),{expr:'smirk',step:Math.sin(t*5)*.6,armR:[.3,.2],look:-1},t)}
  }
  pop3D(Y.y80,t,A('delapan'),[DT.x+.1,HTOP+.32,DT.z],.2,0,bid==='y80');
  {const nm=bid==='name';pop3D(Y.peri,t,A('perimeter'),[BU.x,2.6,BU.z-2],1.2,0,nm&&t<A('ded')-.1);pop3D(Y.dead,t,A('ded'),[BU.x,2.6,BU.z-2],1.3,0,nm&&t>=A('ded')-.1)}
  pop3D(Y.y93,t,A('1993'),[DT.x+.15,HTOP+.35,DT.z],.16,0,bid==='y93');
  const ST={sial:'stern',final2:{expr:'wink',armL:[1.5,.1],handL:'point',armR:[.25,.2],handR:'baton',look:-1},h3:'stern',q:{expr:'stern',armR:[1.4,.5],handR:'open',armL:[.25,.2],handL:'baton',look:-1},lucky:'point',kok:'open',final1:'stern'};
  hostDo(t,shS,HOST_SHOTS.includes(sid),ST[sid]||'stern',false);
