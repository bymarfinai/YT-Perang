// 037 — Operasi Woyla (28–31 Maret 1981). TONE: SERIOUS & RESPECTFUL. No firefight on screen, no weapons drawn; hijackers only as dark silhouettes; the two fallen named with honour on a dark background.
// palet: malam biru-hitam apron · lampu natrium jingga · putih pesawat · hijau loreng · lilin kuning
//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
CINE={light:{sun:1.3,hemi:.45,fill:.85,el:[6,18],exp:1.0},bloom:{amt:.55,th:1},grade:{split:.6,warm:.45,grain:.06,ca:.003,con:.34},softFx:true,fog:{k:1.5,cool:.45},flash:'#ffe2b0',noHookFlash:true};
DIRECT={antic:true,eye:1};
ENVOPT={particles:'dust',birds:0,wind:.6,indoor:[[-110,0,12]],clouds:false};
TOWN.forEach(o=>o.visible=false);
makeGround({kind:'grass',amp:1,hill:10,pads:[[0,-60,90],[-110,0,16],[110,0,30]],tufts:600,rocks:10,seed:37});
const canvasTex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');draw(g);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t};
const conc=new THREE.MeshStandardMaterial({map:rep(TX.plaster,30,30),color:'#8a8680',roughness:.95});
// ================= DON MUEANG apron at night (BK) =================
const BK=V(0,0,-70);
{const ap=mesh(new THREE.PlaneGeometry(220,160).rotateX(-Math.PI/2),conc,false,true);ap.position.set(BK.x,.04,BK.z-10);scene.add(ap);
 const lm=new THREE.MeshStandardMaterial({color:'#e8d6a0',roughness:.6});for(let i=0;i<4;i++){const x=-60+i*20;const l=PK.streetLamp(12);l.position.set(BK.x+x,0,BK.z-34);scene.add(l)}
 for(let i=0;i<40;i++){const m=mesh(new THREE.BoxGeometry(3,.03,.18),lm,false,true);m.position.set(BK.x-60+i*3.2,.06,BK.z+14);scene.add(m)}}
[-50,-15,20,55].forEach((x,i)=>{const b=formaActor('fasad-toko',{seed:370+i,lit:.6,tint:'#e4ded0',night:1});b.position.set(BK.x+x,0,BK.z-58);b.scale.set(1.1,.8,1);scene.add(b)});
const DC9=PK.dc9();DC9.position.set(BK.x,0,BK.z);DC9.rotation.y=.35;scene.add(DC9);
const DC10=PK.dc9({dc10:true,line:'#2a4a7a'});DC10.scale.setScalar(1.45);DC10.position.set(BK.x+90,0,BK.z-40);DC10.rotation.y=-.4;scene.add(DC10);
const stairs=new THREE.Group();{const st=new THREE.MeshStandardMaterial({color:'#c8ccd0',metalness:.5,roughness:.4});for(let i=0;i<10;i++)stairs.add(mesh(new THREE.BoxGeometry(1,.06,.35).translate(0,.28+i*.28,i*.32),st));stairs.add(mesh(new THREE.BoxGeometry(1.2,.1,3.6).rotateX(-.72).translate(0,1.5,1.5),st))}scene.add(stairs);
const ladder=new THREE.Group();{const lm=new THREE.MeshStandardMaterial({color:'#8a8d90',metalness:.5,roughness:.45}),inner=new THREE.Group(),L=2.64;[-.22,.22].forEach(x=>inner.add(mesh(new THREE.BoxGeometry(.05,L,.06).translate(x,0,0),lm)));for(let i=0;i<8;i++)inner.add(mesh(new THREE.CylinderGeometry(.018,.018,.44,6).rotateZ(Math.PI/2).translate(0,-L/2+.25+i*.31,0),lm));inner.position.set(0,1.2,.55);inner.rotation.x=-.43;ladder.add(inner)}scene.add(ladder);
const doorLight=new THREE.PointLight('#ffe2b0',0,10,1.6);scene.add(doorLight);
const floodL=new THREE.SpotLight('#ffcf8a',0,160,.55,.6,1.3);floodL.position.set(BK.x+30,22,BK.z+30);floodL.target.position.copy(BK);scene.add(floodL,floodL.target);
// ================= CABIN (CB): rows of seats, passengers, five dark silhouettes =================
const CB=V(-110,0,0);makeRoom({pos:CB,w:3.6,d:20,h:2.4,wall:'#d8d4c8',wains:'#6a6458',floor:'#4a4a52',lampCol:'#f2e6cc',window:false,kit:'mr-037-0'});
const seatM=new THREE.MeshStandardMaterial({color:'#5a6a8a',roughness:.85});const SEATS=[];for(let r=0;r<12;r++)[-1.05,-.55,.55,1.05].forEach(x=>{const s=new THREE.Group();s.add(mesh(new THREE.BoxGeometry(.48,.12,.48).translate(0,.45,0),seatM));s.add(mesh(new THREE.BoxGeometry(.48,.72,.1).translate(0,.85,.22),seatM));s.position.set(CB.x+x,0,CB.z-8+r*1.4);scene.add(s);SEATS.push(s)});
// ================= JAKARTA hangar (HJ): borrowed DC-9 for training =================
const HJ=V(110,0,0);const hang=PK.hangar?PK.hangar():null;if(hang){hang.position.set(HJ.x,0,HJ.z-6);hang.scale.setScalar(2.2);scene.add(hang)}
const DCT=PK.dc9();DCT.position.set(HJ.x,0,HJ.z-4);DCT.rotation.y=-Math.PI/2+.3;scene.add(DCT);const ladder2=mesh(new THREE.BoxGeometry(.5,3.4,.08),new THREE.MeshStandardMaterial({color:'#4a4a48',metalness:.4}));scene.add(ladder2);
// ================= Opa (origin) + display desk: route map / candles for the fallen =================
const DT=V(3.65,0,7.9),HTOP=.795;const dsk=PK.desk();dsk.position.copy(DT);scene.add(dsk);
const mapG=new THREE.Group();mapG.position.set(DT.x+.1,HTOP,DT.z);scene.add(mapG);
{const tx=canvasTex(900,560,g=>{g.fillStyle='#3a6f8a';g.fillRect(0,0,900,560);g.fillStyle='#b9ad7a';g.strokeStyle='#1b1519';g.lineWidth=3;const blob=pts=>{g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();g.stroke()};
  blob([[300,0],[520,0],[560,120],[470,180],[420,90],[360,60]]);blob([[420,180],[470,180],[520,300],[480,330],[430,260]]);blob([[200,300],[300,250],[420,330],[560,470],[520,520],[380,450],[260,380]]);blob([[600,300],[700,280],[760,360],[690,420],[620,380]]);blob([[540,520],[760,520],[780,545],[540,545]]);
  g.fillStyle='#1b1519';g.textAlign='center';g.font='900 26px Poppins';[['BANGKOK',450,70],['MALAYSIA',470,215],['MEDAN',300,300],['PALEMBANG',500,470]].forEach(([t,x,y])=>{g.fillText(t,x,y)})});
  mapG.add(mesh(new THREE.BoxGeometry(1.2,.012,.75).translate(0,.006,0),[0,1,2,3,4,5].map(i=>i===2?new THREE.MeshStandardMaterial({map:tx,roughness:.85}):new THREE.MeshStandardMaterial({color:'#5a4a36'}))))}
const RP=[[.0,.02,.19],[-.17,.02,.0],[-.04,.02,-.12],[-.07,.02,-.3]].map(a=>V(...a));
const RL=[0,1,2].map(i=>{const a=RP[i],b=RP[i+1],m=a.clone().lerp(b,.5).setY(.1);const c=new THREE.QuadraticBezierCurve3(a,m,b);const mm=mesh(new THREE.TubeGeometry(c,30,.006,6,false),new THREE.MeshBasicMaterial({color:'#ffd21f',toneMapped:false}),false,false);mapG.add(mm);return mm});
const CANDLES=[-1,1].map(k=>{const g=new THREE.Group();g.add(mesh(new THREE.CylinderGeometry(.035,.035,.22,12).translate(0,.11,0),new THREE.MeshStandardMaterial({color:'#efe7d6',roughness:.6})));const f=mesh(new THREE.SphereGeometry(.018,8,6).scale(1,1.9,1).translate(0,.25,0),new THREE.MeshBasicMaterial({color:'#ffcf6a',toneMapped:false}),false,false);f.layers.set(L_FX);g.add(f);
  const l=new THREE.PointLight('#ffb860',0,2.5,1.6);l.position.y=.3;g.add(l);g.userData={f,l};g.position.set(DT.x+.2+k*.18,HTOP,DT.z+.05);scene.add(g);return g});
// people
const team=[...Array(6)].map(()=>{const c=char3D('commando',1.78);scene.add(c);return c});const sintong=char3D('commando',1.8);scene.add(sintong);
const cane=mesh(new THREE.CylinderGeometry(.02,.02,.95,6).translate(0,.47,0),new THREE.MeshStandardMaterial({color:'#3a2a1e'}));scene.add(cane);
const pax=[...Array(10)].map((_,i)=>{const c=char3D(['suit','lady','tourist','scholar','lady','farmer','suit','lady','engineer','tourist'][i],1.74);scene.add(c);return c});
const SIL=[...Array(5)].map(()=>{const c=char3D('suit',1.8);c.material.color.set('#2a2a2e');scene.add(c);return c});
const pilot=char3D('pilot81',1.8);scene.add(pilot);
const FX=fxPool(30);
// counter + white honour plates
function makeCounter(col='#ffd21f'){const grp=new THREE.Group(),c=document.createElement('canvas');c.width=1024;c.height=360;const g=c.getContext('2d'),tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;let last='';
  grp.userData.set=txt=>{if(txt===last)return;last=txt;g.clearRect(0,0,1024,360);g.font='900 220px Poppins, Arial';const w=g.measureText(txt).width;if(w>930)g.font=`900 ${Math.floor(220*930/w)}px Poppins, Arial`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=22;g.strokeStyle='#0b0b0b';g.strokeText(txt,512,190);g.fillStyle='#ffffff';g.fillText(txt,512,190);tex.needsUpdate=true};
  const N=10,w=5.2,h=w*360/1024;for(let i=0;i<N;i++){const front=i===N-1;const cl=front?col:new THREE.Color(col).multiplyScalar(.45).lerp(new THREE.Color('#202020'),1-i/N);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,color:cl,transparent:true,alphaTest:.4,toneMapped:false,fog:false,side:THREE.DoubleSide}));m.position.z=i*.024;m.layers.set(L_CARD);grp.add(m)}
  grp.visible=false;scene.add(grp);return grp}
const CNT=makeCounter();CNT.userData.set('0:00');
const NAME1=makeCounter('#f4f2ec'),NAME2=makeCounter('#f4f2ec');NAME1.userData.set('KAPTEN HERMAN RANTE');NAME2.userData.set('ACHMAD KIRANG');
Object.assign(Y,{m3:makeYear('3 MENIT'),y81:makeYear('28 MARET 1981'),m31:makeYear('31 MARET')});
//@@STORY
MUSIC_MODE='eerie';PRESET_B='night';
const PROPER=new Set(['indonesia','maret','garuda','de-se-sembilan','de-se-sepuluh','woyla','palembang','medan','malaysia','bangkok','thailand','jakarta','kopassanda','kopassus','letnan','kolonel','sintong','panjaitan','kapten','herman','rante','achmad','kirang']);
const FIX={'de-se-sembilan':'DC-9','de-se-sepuluh':'DC-10','de-se-sepuluh,':'DC-10,','kopassanda':'Kopassandha','kopassanda,':'Kopassandha,'};
const t_hookEnd=A('pernah');
/* EXPOSURE SHEET (DIRECT) — id | Aksi | Suara | Kamera | Subjek (titik terang) | Momen puncak   — SERIUS, tanpa adegan tembak
   h1     | apron malam, DC-9 diam di bawah lampu, "3 MENIT" | dengung malam + detak | dorong pelan rendah | pesawat | "menit"
   h2     | siluet pasukan merayap di bawah sayap menuju pintu | langkah sangat pelan + napas | rendah dari belakang | pintu | "pasukan"
   h3     | Opa serius | detak | hostCam | Opa | "negara orang"
   y81    | DC-9 terbang di atas Sumatra siang, "28 MARET 1981" | dengung jet | ikut pesawat | pesawat | "1981"
   hij    | kabin: penumpang duduk, lima siluet gelap berdiri | dengung kabin + detak | lorong kabin | siluet | "pembajak"
   route  | peta: Palembang→Medan→Malaysia→Bangkok | pena | iso peta | garis | "Bangkok"
   q      | Opa: Jakarta ngapain? | pop pelan | hostCam | Opa | "ngapain"
   train  | hangar Jakarta: pasukan latihan di tangga pintu DC-9 pinjaman | langkah cepat + tangga | medium | tangga | "latihan"
   leader | komandan berdiri bertongkat (kaki patah) | langkah + tongkat | medium | komandan | "patah"
   dc10   | DC-10 parkir jauh di ujung apron malam | dengung jet turun | tele | DC-10 | "biasa"
   move   | "31 MARET", siluet bergerak di apron dini hari | langkah pelan + detak | rendah | pasukan | "diam-diam"
   door   | pintu terbuka, cahaya keluar, penghitung 0:00→3:00 (tanpa tembakan) | detak + hening | dekat pintu | angka | "dilumpuhkan"
   safe   | fajar: penumpang turun tangga dengan selamat | langkah + napas lega | dari apron | penumpang | "selamat"
   fallen | dua lilin, nama-nama ditampilkan dengan hormat | hening + lonceng pelan | statis gelap | nama | "Kirang"
   why    | Opa serius: kenapa dikenang | detak | hostCam | Opa | "sekarang"
   first  | "PEMBAJAKAN PERTAMA" di atas apron | timpani pelan | crane | teks | "pertama"
   kilat  | DC-10 lepas landas pulang saat fajar | jet | panjang | pesawat | "kilat"
   final1 | Opa memberi hormat | hening | hostCam | Opa | "Bangkok"
   final2 | LOOP: apron malam (= frame pertama) + dua nama | dengung malam | dorong pelan | nama | akhir = awal */
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "Tiga menit." → 'menit' = Y.m3 | cerita | hum,heartbeat,timpani |  | Y.m3 | 0.31s
// h1b | "Cuma segitu waktu yang dibutuhin" → 'waktu' = Y.m3 | glide | - | O(BK,[12,4,15],[10,4.4,13],[2,7,0]) fov40 | Y.m3 | 1.73s
// h2 | "pasukan Indonesia..." → 'pasukan' = team | flash-forward | steps | ToWorld(V(24,1.2,14)),A2=DC9.localToWorld(V(22,… fov42 | team | 2.92s
// h3 | "buat ngebebasin" → Opa | opa | heartbeat | HOSTCAM (Opa) | Opa | -
// h2b | "pesawat yang dibajak, di negara orang." → 'pesawat' = DC9 | cerita | - | O(BK,[-6,1.2,24],[-5,1.3,21],[6,2.8,0]) fov46 | DC9 | 5.39s
// y81 | "Pernah dulu, 28 Maret 1981." → '1981' = Y.y81 | cerita | jet,timpani | V(-20+t*25,120,-40) fov40 | Y.y81 | 9.51s
// y81b | "Pesawat Garuda De-Se-sembilan bernama Woyla" → 'garuda' = DC9 | cerita | - | V(-20+t*25,120,-40) fov36 | DC9 | 11.57s
// y81c | "terbang dari Palembang ke Medan." → 'palembang' = mapG | cerita | - | V(DT.x-.12,HTOP+.02,DT.z+.04) fov9 | mapG | 14.20s
// hij | "Di udara, lima penumpangnya" → 'penumpangnya' = pax | cerita | hum,heartbeat | O(CB,[0,1.6,9],[0,1.6,8.2],[0,1.3,-4]) fov48 | pax | 16.69s
// hij2 | "ternyata pembajak." → 'pembajak' = SIL | glide | thud | O(CB,[.7,1.6,3.2],[.55,1.6,2.6],[0,1.5,-3]) fov40 | SIL | 17.85s
// route | "Pesawat dipaksa isi bahan bakar di Malaysia," → 'malaysia' = mapG | cerita | pen | V(DT.x+.1,HTOP+.02,DT.z) fov9 | mapG | 20.77s
// route2 | "terus terbang ke Bangkok, Thailand." → 'bangkok' = mapG | cerita | pen | V(DT.x+.28,HTOP+.02,DT.z-.04) fov9 | mapG | 22.43s
// q | "Terus Jakarta ngapain?" → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// train | "Kopassanda, sekarang Kopassus," → 'kopassanda' = team.slice(0,4 | cerita | steps,clang | O(HJ,[10,1.7,10],[9,1.75,9],[2,2.6,-1]) fov44 | team.slice(0,4 | 25.46s
// train2 | "langsung latihan di pesawat De-Se-sembilan" → 'latihan' = team.slice(0,4 | glide | - | P3([D2.x+3.2,1.5,D2.z+5],[D2.x+2.9,1.55,D2.z+4.… fov40 | team.slice(0,4 | 27.82s
// train3 | "pinjaman." → 'pinjaman' = DCT | cerita | - | O(HJ,[17,3,15],[15,3.2,13.5],[0,3,-4]) fov46 | DCT | 29.59s
// leader | "Pemimpinnya Letnan Kolonel Sintong Panjaitan.…" → 'sintong' = sintong | cerita | steps,thud | O(HJ,[2.6,1.6,8.4],[2.3,1.6,7.8],[0,1.5,5.4]) fov40 | sintong | 31.91s
// leader2 | "yang waktu itu kakinya lagi patah." → 'kakinya' = cane | cerita | - | O(HJ,[1.45,.75,7.5],[1.3,.72,7.15],[.25,.6,5.45] fov36 | cane | 34.41s
// dc10 | "Mereka berangkat ke Bangkok naik De-Se-sepulu…" → 'de-se-sepuluh' = DC10 | cerita | jet | P3([BK.x-10,2,BK.z+40],[BK.x-8,2.2,BK.z+38],sp) fov22 | DC10 | 37.78s
// dc10b | "parkir jauh, pura-pura pesawat biasa." → 'parkir' = DC10 | cerita | - | P3([BK.x+66,2,BK.z-6],[BK.x+68,2.2,BK.z-8],sp) fov34 | DC10 | 38.56s
// move | "Tiga puluh satu Maret, dini hari." → 'maret' = Y.m31 | cerita | heartbeat | P3([BK.x+6,.5,BK.z+20],[BK.x+5,.55,BK.z+17],sp) fov44 | Y.m31 | 42.03s
// move2 | "Pasukan bergerak diam-diam ke arah pesawat." → 'bergerak' = team | cerita | steps | P3([DOOR.x+4,.6,DOOR.z+12],[DOOR.x+3.4,.6,DOOR.… fov40 | team | 43.95s
// door | "Pintu dibuka..." → 'dibuka' = doorBox | cerita | - | P3([DOOR.x+3,2.6,DOOR.z+6],[DOOR.x+2.4,2.8,DOOR… fov40 | doorBox | 46.62s
// door2 | "dan sekitar tiga menit kemudian," → 'menit' = CNT | glide | - | P3([DOOR.x+6.5,3.2,DOOR.z+9],[DOOR.x+6,3.3,DOOR… fov40 | CNT | 48.63s
// door3 | "para pembajak udah dilumpuhkan." → 'dilumpuhkan' = DC9 | cerita | - | P3([DOOR.x+13,2,DOOR.z+17],[DOOR.x+12,2.2,DOOR.… fov40 | DC9 | 50.74s
// safe | "Semua penumpang selamat." → 'penumpang' = pax.slice(0,6 | glide | steps | P3([DOOR.x+8,1.6,DOOR.z+12],[DOOR.x+7,1.7,DOOR.… fov42 | pax.slice(0,6 | 52.07s
// fallen | "Tapi dua orang gugur:" → 'gugur' = CANDLES | cerita | wind | V(DT.x+.2,HTOP+.25,DT.z+.05) fov40 | CANDLES | 54.33s
// fallen2 | "Kapten pilot Herman Rante," → 'herman' = NAME1 | glide | - | V(DT.x+.2,HTOP+.6,DT.z+.05) fov36 | NAME1 | 55.79s
// fallen3 | "dan Achmad Kirang dari pasukan komando." → 'achmad' = NAME2 | cerita | - | V(DT.x+.2,HTOP+.47,DT.z+.05) fov36 | NAME2 | 56.96s
// why | "Kenapa dikenang sampai sekarang?" → Opa | opa | heartbeat | HOSTCAM (Opa) | Opa | -
// first | "Ini pembajakan pesawat pertama" → Opa | opa | timpani | P3([BK.x+40,10,BK.z+50],[BK.x+34,12,BK.z+44],sp) fov46 | Opa | -
// first2 | "dalam sejarah penerbangan Indonesia." → 'penerbangan' = DC9 | cerita | - | O(BK,[18,1.0,-14],[16,1.2,-12.5],[0,3,0]) fov44 | DC9 | 63.98s
// ans | "Dan dijawab..." → Opa | opa | jet | HOSTCAM (Opa) | Opa | -
// kilat | "dengan operasi kilat di negeri orang." → 'kilat' = DC10 | cerita | - | V(BK.x+20,2,BK.z+40) fov38 | DC10 | 67.64s
// final1 | "Tiga menit di Bangkok..." → Opa | opa | wind | HOSTCAM (Opa) | Opa | -
// final2 | "dan dua nama yang gak boleh dilupain." | cerita | hum | O(BK,[22,1.6,26],[19,1.7,22],[2,3,0]) fov44 | - | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[[0,'h1'],[A('cuma'),'h1b'],[A('pasukan',1),'h2'],[A('buat'),'h3'],[A('pesawat',1),'h2b'],
  [A('pernah'),'y81'],[A('pesawat',2),'y81b'],[A('terbang',1),'y81c'],[A('di',2),'hij'],[A('ternyata'),'hij2'],[A('pesawat',3),'route'],[A('terus',1),'route2'],[A('terus',2),'q'],
  [A('kopassanda'),'train'],[A('langsung'),'train2'],[A('pinjaman'),'train3'],[A('pemimpinnya'),'leader'],[A('yang',3),'leader2'],[A('mereka'),'dc10'],[A('parkir'),'dc10b'],
  [A('tiga',2),'move'],[A('pasukan',2),'move2'],[A('pintu'),'door'],[A('dan',1),'door2'],[A('para'),'door3'],[A('semua'),'safe'],
  [A('tapi'),'fallen'],[A('kapten'),'fallen2'],[A('dan',2),'fallen3'],[A('kenapa'),'why'],[A('ini'),'first'],[A('dalam'),'first2'],[A('dan',3),'ans'],[A('dengan'),'kilat'],
  [A('tiga',4),'final1'],[A('dan',4),'final2'],[END+5,'end']];
// [937] sub-shot → set asal (UPDATE & rig dasar memakai id set asal)
const BASE={h1b:'h1',h2b:'h2',y81b:'y81',y81c:'route',hij2:'hij',route2:'route',train2:'train',train3:'train',leader2:'leader',dc10b:'dc10',move2:'move',door2:'door',door3:'door',fallen2:'fallen',fallen3:'fallen',first2:'first'},B=id=>BASE[id]||id;
const HOST_SHOTS=['h3','q','why','first','ans','final1'];
const FLASH_FWD=['h2']; // hook memutar momen klimaks: pasukan merayap ke pintu DC-9 (31 Maret, 43,5 dtk), lalu cerita mulai dari awal
const GLIDE={h1b:.7,hij2:.6,train2:.7,door2:.6,safe:.8,fallen2:.8};
CAP_HIDE.push([A('pernah'),A('1981',1,true)],[A('kapten'),A('rante',1,true)],[A('achmad'),A('kirang',1,true)]);
const DIPS=[[A('pernah'),'#05060a',.3],[A('tapi'),'#05060a',.45],[A('dan',4),'#05060a',.3]];
const IRIS=[];
const FLASHES=[];
const T_DOOR=A('dibuka'),T_DONE=A('dilumpuhkan'),T_N1=A('herman'),T_N2=A('achmad');
const IMPACTS=[[A('menit',1),.03],[A('1981'),.03],[A('pembajak',1),.03],[A('bangkok',1),.03],[T_DOOR,.03],[T_DONE,.04],[A('pertama'),.03]];
function dc10At(t){const s=shotAt(t);if(s.id==='dc10')return V(-20+t*25,140,-60);const k=s.id==='kilat'?clamp((t-s.t0)/(s.t1-s.t0)):0;return V(BK.x+90-k*70,k>.4?Math.pow((k-.4)/.6,2)*18:0,BK.z-40+k*25)}
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'night',fill:1.5,creep:.0015,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};
  DC9.updateMatrixWorld(true);DCT.updateMatrixWorld(true);const DOOR=DC9.localToWorld(V(13.6,3,1.67)),D2=DCT.localToWorld(V(13.6,3,1.67));
  switch(B(s.id)){
    case 'h1': case 'final2': O(BK,[22,1.6,26],[19,1.7,22],[2,3,0]);r.fov=44;r.creep=0;r.eye=V(BK.x+2,3,BK.z);break;
    case 'h2': {const A1=DC9.localToWorld(V(24,1.2,14)),A2=DC9.localToWorld(V(22,1.3,12));r.pos=A1.lerp(A2,sp)}r.look=DOOR.clone().add(V(0,-1,0));r.fov=42;r.eye=DOOR;break;
    case 'y81': {const pp=V(-20+t*25,120,-40);r.pos=pp.clone().add(V(-22,6,30));r.look=pp;r.pb='day';r.fill=1;r.fov=40;r.creep=0}break;
    case 'hij': O(CB,[0,1.6,9],[0,1.6,8.2],[0,1.3,-4]);r.preset=.4;r.fill=1.3;r.fov=48;r.eye=V(CB.x,1.4,CB.z+1);break;
    case 'route': {const L=V(DT.x+.1,HTOP+.02,DT.z);r.pos=CAM.iso(L,lerp(-14,-6,sp),46,1.0);r.look=L;r.fov=9;r.focus=L;r.fstop=2.8;r.eye=L;r.pb='golden'}break;
    case 'train': O(HJ,[10,1.7,10],[9,1.75,9],[2,2.6,-1]);r.pb='day';r.fill=1.2;r.fov=44;break;
    case 'leader': O(HJ,[2.6,1.6,8.4],[2.3,1.6,7.8],[0,1.5,5.4]);r.pb='day';r.fill=1.2;r.fov=40;r.focus=V(HJ.x,1.5,HJ.z+5.4);break;
    case 'dc10': {const pp=V(-20+t*25,140,-60);r.pos=pp.clone().add(V(70,20,125));r.look=pp.clone().add(V(4,-1,0));r.pb='dusk';r.fill=1.2;r.fov=36;r.creep=0;r.eye=r.look}break;
    case 'move': r.pos=P3([BK.x+6,.5,BK.z+20],[BK.x+5,.55,BK.z+17],sp);r.look=V(BK.x+2,1.4,BK.z+4);r.fov=44;r.creep=0;break;
    case 'door': r.pos=P3([DOOR.x+3,2.6,DOOR.z+6],[DOOR.x+2.4,2.8,DOOR.z+5],sp);r.look=DOOR;r.fov=40;r.focus=DOOR;r.eye=DOOR;break;
    case 'safe': r.pos=P3([DOOR.x+8,1.6,DOOR.z+12],[DOOR.x+7,1.7,DOOR.z+11],sp);r.look=DOOR.clone().add(V(0,-1.6,1.5));r.pb='dusk';r.fill=1.3;r.fov=42;break;
    case 'fallen': {const L=V(DT.x+.2,HTOP+.25,DT.z+.05);r.pos=P3([DT.x+.2,HTOP+.38,DT.z+1.3],[DT.x+.2,HTOP+.36,DT.z+1.1],sp);r.look=L.clone().add(V(0,.12,0));r.fov=40;r.preset=1;r.pb='night';r.fill=.5;r.focus=L;r.fstop=2.2;r.eye=L}break;
    case 'first': r.pos=P3([BK.x+40,10,BK.z+50],[BK.x+34,12,BK.z+44],sp);r.look=V(BK.x,6,BK.z);r.fov=46;r.creep=0;break;
    case 'kilat': {r.pos=V(BK.x+4,2,BK.z+80);r.look=dc10At(t).add(V(0,4,0));r.pb='dusk';r.fill=1.2;r.fov=38;r.creep=0;r.eye=r.look}break;
    default: hostCam(r,O,false);r.pb='dusk';r.fill=1.3;
  }
  switch(s.id){ // [937] sudut kamera sub-shot
    case 'h2': {const A1=DC9.localToWorld(V(24,1.2,14)),A2=DC9.localToWorld(V(22,1.3,12));r.pos=A1.lerp(A2,sp);r.look=DOOR.clone().add(V(-3.5,-1.4,3.2));r.fov=50;r.eye=DOOR}break;
    case 'train': r.pos=P3([D2.x+6.5,1.7,D2.z+8.5],[D2.x+6,1.75,D2.z+7.8],sp);r.look=D2.clone().add(V(-.3,-1.5,2.4));r.pb='day';r.fill=1.2;r.fov=44;break;
    case 'move': r.pos=P3([BK.x+8,1.2,BK.z+24],[BK.x+7,1.2,BK.z+21],sp);r.look=V(BK.x+2,3.4,BK.z+4);r.fov=46;r.creep=0;break;
    case 'h1b': O(BK,[12,4,15],[10,4.4,13],[2,7,0]);r.fov=40;r.creep=.003;r.eye=V(BK.x+2,8,BK.z);break;
    case 'h2b': O(BK,[-6,1.2,24],[-5,1.3,21],[6,2.8,0]);r.fov=46;r.creep=0;r.eye=DOOR;break;
    case 'y81b': {const pp=V(-20+t*25,120,-40);r.pos=pp.clone().add(V(10,2,16));r.look=pp.clone().add(V(4,0,0));r.pb='day';r.fill=1;r.fov=36;r.creep=0}break;
    case 'y81c': {const L=V(DT.x-.12,HTOP+.02,DT.z+.04);r.pos=CAM.iso(L,lerp(-14,-6,sp),46,.6);r.look=L;r.fov=9;r.focus=L;r.fstop=2.8;r.eye=L;r.pb='golden'}break;
    case 'hij2': O(CB,[.7,1.6,3.2],[.55,1.6,2.6],[0,1.5,-3]);r.preset=.4;r.fill=1.3;r.fov=40;break;
    case 'route2': {const L=V(DT.x+.28,HTOP+.02,DT.z-.04);r.pos=CAM.iso(L,lerp(-10,-4,sp),46,.6);r.look=L;r.fov=9;r.focus=L;r.fstop=2.8;r.eye=L;r.pb='golden'}break;
    case 'train2': r.pos=P3([D2.x+3.2,1.5,D2.z+5],[D2.x+2.9,1.55,D2.z+4.5],sp);r.look=D2.clone().add(V(0,-1.3,1.8));r.pb='day';r.fill=1.2;r.fov=40;break;
    case 'train3': O(HJ,[17,3,15],[15,3.2,13.5],[0,3,-4]);r.pb='day';r.fill=1.2;r.fov=46;r.creep=0;break;
    case 'leader2': O(HJ,[1.45,.75,7.5],[1.3,.72,7.15],[.25,.6,5.45]);r.pb='day';r.fill=1.2;r.fov=36;r.focus=V(HJ.x+.45,.6,HJ.z+5.45);break;
    case 'dc10b': r.pos=P3([BK.x+66,2,BK.z-6],[BK.x+68,2.2,BK.z-8],sp);r.look=V(BK.x+90,4,BK.z-40);r.fov=34;r.creep=0;r.eye=V(BK.x+90,5,BK.z-40);break;
    case 'move2': r.pos=P3([DOOR.x+4,.6,DOOR.z+12],[DOOR.x+3.4,.6,DOOR.z+10.5],sp);r.look=DOOR.clone().add(V(-3,-1.6,3.4));r.fov=40;r.creep=0;break;
    case 'door2': r.pos=P3([DOOR.x+6.5,3.2,DOOR.z+9],[DOOR.x+6,3.3,DOOR.z+8.2],sp);r.look=DOOR.clone().add(V(-1,2.6,-.5));r.fov=40;r.eye=DOOR.clone().add(V(0,3.4,0));break;
    case 'door3': r.pos=P3([DOOR.x+13,2,DOOR.z+17],[DOOR.x+12,2.2,DOOR.z+15.5],sp);r.look=DOOR.clone().add(V(-4,0,-1));r.fov=40;r.eye=DOOR;break;
    case 'fallen2': {const L=V(DT.x+.2,HTOP+.6,DT.z+.05);r.pos=P3([L.x,L.y+.04,L.z+.95],[L.x,L.y+.03,L.z+.85],sp);r.look=L;r.fov=36;r.pb='night';r.fill=.5;r.focus=L;r.fstop=2.8}break;
    case 'fallen3': {const L=V(DT.x+.2,HTOP+.47,DT.z+.05);r.pos=P3([L.x+.12,L.y,L.z+.9],[L.x+.1,L.y,L.z+.8],sp);r.look=L;r.fov=36;r.pb='night';r.fill=.5;r.focus=L;r.fstop=2.8}break;
    case 'first': hostCam(r,O,false);r.pb='dusk';r.fill=1.3;break;
    case 'first2': O(BK,[18,1.0,-14],[16,1.2,-12.5],[0,3,0]);r.fov=44;r.creep=0;r.eye=V(BK.x,3,BK.z);break;
  }
  r.pos.add(CAM.hand(t,r.pos,r.look,.002,s.i));
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}

// Narasi → Layar (STANDAR 001): kata narasi tiap shot + benda yang wajib tampil besar & utuh saat kata itu diucapkan.
const doorBox=()=>{const D=DC9.localToWorld(V(13.6,3,1.67));return [[D.x-.9,D.y-1.3,D.z-.6],[D.x+.9,D.y+1.3,D.z+.6]]};
const SUBJ={
  h1:{say:'menit',at:subjBox(Y.m3)}, h1b:{say:'waktu',at:subjBox(Y.m3)}, h2:{say:'pasukan',at:subjBox(...team)}, h2b:{say:'pesawat',at:subjBox(DC9)},
  y81:{say:'1981',at:subjBox(Y.y81)}, y81b:{say:'garuda',at:subjBox(DC9)}, y81c:{say:'palembang',at:subjBox(mapG)},
  hij:{say:'penumpangnya',at:subjBox(...pax)}, hij2:{say:'pembajak',at:subjBox(...SIL)}, route:{say:'malaysia',at:subjBox(mapG)}, route2:{say:'bangkok',at:subjBox(mapG)},
  train:{say:'kopassanda',at:subjBox(...team.slice(0,4))}, train2:{say:'latihan',at:subjBox(...team.slice(0,4))}, train3:{say:'pinjaman',at:subjBox(DCT)},
  leader:{say:'sintong',at:subjBox(sintong)}, leader2:{say:'kakinya',at:subjBox(cane)}, dc10:{say:'de-se-sepuluh',at:subjBox(DC10)}, dc10b:{say:'parkir',at:subjBox(DC10)},
  move:{say:'maret',n:2,at:subjBox(Y.m31)}, move2:{say:'bergerak',at:subjBox(...team)}, door:{say:'dibuka',at:doorBox}, door2:{say:'menit',n:2,at:subjBox(CNT)}, door3:{say:'dilumpuhkan',at:subjBox(DC9)},
  safe:{say:'penumpang',at:subjBox(...pax.slice(0,6))}, fallen:{say:'gugur',at:subjBox(...CANDLES)}, fallen2:{say:'herman',at:subjBox(NAME1)}, fallen3:{say:'achmad',at:subjBox(NAME2)},
  first2:{say:'penerbangan',at:subjBox(DC9)}, kilat:{say:'kilat',at:subjBox(DC10)},
};
// QA_OK — ditinjau 6 Des 2026 (contact sheet + frame CAM): temuan qa-clip ini sengaja/positif palsu.
//   PROP/CHAR = kotak-batas grup yang bertumpuk (deret kendaraan, bangunan latar, benda di dalam tenda/ruang, benda parkir di y −200)
//   CAM = kamera di dalam kotak-batas grup besar (interior sengaja: tenda, kabin, terowongan; atau grup latar), frame dicek bersih
//   EDGE = figuran di tepi frame pada shot rapat, bukan subjek
const QA_OK={'*':["CAM  in dc9@110,0,-4", "CHAR char:commando menembus dc9@110,0,-4", "CHAR char:suit menembus Group@14,0,-73", "PROP dc9@0,0,-70 × Group@13,0,-73", "CHAR char:suit menembus Group@14,0,-70"],
  hij2:["EDGE char:lady", "EDGE char:suit"],
  leader2:["EDGE char:commando"],
  move:["EDGE char:commando"],
  train:["EDGE char:commando"]};
// LIGHT_FIX — cahaya terbaca per shot (tools/qa-light.mjs --fix): key = lampu lembut dari kamera, exp = pengali eksposur
const LIGHT_FIX={route2:{key:0.8,exp:1},train:{key:0.8,exp:1},train3:{key:1.4,exp:1},leader2:{key:0.8,exp:1},dc10b:{key:0.8,exp:1}};
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.hum(w,3,.4);S.heartbeat(w+.2,4,.5)}],[A('menit',1),(S,w)=>S.timpani(w)],[A('pasukan',1),(S,w)=>S.steps(w,5,.5,.25)],[A('buat'),(S,w)=>S.heartbeat(w,3,.4)],
  [A('pernah'),(S,w)=>S.jet(w,3,.4)],[A('1981'),(S,w)=>S.timpani(w)],[A('di',2),(S,w)=>{S.hum(w,3,.5);S.heartbeat(w+.5,4,.5)}],[A('pembajak',1),(S,w)=>S.thud(w,.3)],
  [A('pesawat',3),(S,w)=>S.pen(w,1.6,.6)],[A('bangkok',1),(S,w)=>S.pen(w,.4,.5)],[A('terus',2),(S,w)=>S.pop(w)],[A('kopassanda'),(S,w)=>{S.steps(w,10,.2,.6,1);S.clang(w+1,500,.2)}],
  [A('pemimpinnya'),(S,w)=>{S.steps(w,3,.7,.4,1);S.thud(w+.35,.15);S.thud(w+1.05,.15)}],[A('mereka'),(S,w)=>S.jet(w,2.6,.5)],[A('tiga',2),(S,w)=>S.heartbeat(w,6,.5)],[A('bergerak'),(S,w)=>S.steps(w,6,.45,.25)],
  [T_DOOR-.2,(S,w)=>S.creak(w,.6)],[T_DOOR,(S,w)=>S.tick(w,10,.5)],[T_DONE,(S,w)=>{S.timpani(w);S.wind(w+.2,2,.3)}],[A('semua'),(S,w)=>S.steps(w,8,.4,.4,1)],
  [A('tapi'),(S,w)=>S.wind(w,4,.25)],[T_N1,(S,w)=>S.beep(w,660,.35)],[T_N2,(S,w)=>S.beep(w,660,.35)],[A('kenapa'),(S,w)=>S.heartbeat(w,2,.35)],[A('pertama'),(S,w)=>S.timpani(w)],
  [A('dan',3),(S,w)=>S.jet(w,3,.6)],[A('tiga',4),(S,w)=>S.wind(w,3,.25)],[A('dan',4),(S,w)=>S.hum(w,2.4,.3)],
];
function ambience(t){const s=B(shotAt(t).id);return{engine:0,strain:0,beds:{night:['h1','h2','move','door','dc10','first','final2'].includes(s)?.45:0,room:s==='hij'?.35:0,hum:s==='hij'?.25:0,wind:['fallen','why','final1'].includes(s)?.2:.1,city:['train','leader'].includes(s)?.2:0}}}
//@@UPDATE
  const bid=B(sid);
  const shS=shotAt(t),ltS=t-shS.t0;FX.reset();
  [...team,sintong,...pax,...SIL,pilot].forEach(c=>c.visible=false);cane.visible=false;
  const night=!['y81','train','leader','safe','kilat','route','q','h3','why','final1'].includes(bid);floodL.intensity=night?900:0;
  DC9.visible=!['y81'].includes(bid);if(bid==='y81'){DC9.visible=true;DC9.position.set(-20+t*25,120-2,-40);DC9.rotation.set(0,0,-.03)}else{DC9.position.set(BK.x,0,BK.z);DC9.rotation.set(0,.35,0)}
  // y81: cloud puffs under the cruising airliner
  if(bid==='y81')for(let i=0;i<20;i++){const x=-80+((i*29+t*4)%160);FX.puff(V(x+t*25-40,104+Math.sin(i)*4,-40+(i%5-2)*18),9+(i%3)*4,.55,'#f4f2ec')}
  // door + stairs + ladder at the DC-9
  {const D=DC9.localToWorld(V(13.6,3,1.67));const open=['door','safe'].includes(bid)?smoother(clamp((t-(bid==='door'?T_DOOR:0))/.6)):0;doorLight.position.copy(D).add(V(.4,0,.6));doorLight.intensity=open*14;
   ladder.visible=['h2','move','door'].includes(bid);ladder.position.copy(DC9.localToWorld(V(13.6,0,1.72)));ladder.rotation.set(0,DC9.rotation.y,0);
   stairs.visible=bid==='safe';stairs.position.copy(DC9.localToWorld(V(13.6,0,1.67+3.3)));stairs.rotation.y=DC9.rotation.y+Math.PI;
   if(DC9.userData.door)DC9.userData.door.position.z=1.67+open*.25}
  // silhouettes of the team approaching (no weapons drawn)
  if(['h2','move'].includes(bid)){const D=DC9.localToWorld(V(13.6,0,1.67));team.forEach((c,i)=>{const k=clamp((t-shS.t0)/(shS.t1-shS.t0));putC(c,D.x-3-i*1.1+k*2,D.z+4+i*.8-k*2.4,{expr:'stern',armL:[.2,.15],armR:[.35,.25],step:Math.sin(t*5+i*1.3)*.5,look:1},t);c.material.color.set('#6a7266')})}
  else team.forEach(c=>c.material.color.set('#ffffff'));
  // counter 0:00 → 3:00 at the door
  {const on=bid==='door'&&t>T_DOOR-.1,e=clamp((t-T_DOOR)/(T_DONE-T_DOOR));const sec=Math.round(e*180);CNT.userData.set(`${Math.floor(sec/60)}:${String(sec%60).padStart(2,'0')}`);const D=DC9.localToWorld(V(13.6,6.4,1.67));pop3D(CNT,t,T_DOOR,[D.x,D.y,D.z],2.4,0,on)}
  // cabin: passengers seated, five dark silhouettes standing (faceless)
  if(bid==='hij'){pax.forEach((c,i)=>{const s=SEATS[(i*3+2)%SEATS.length];putC(c,s.position.x,s.position.z-.1,{expr:i%2?'worried':'shock',look:0},t,-.38)});SIL.forEach((c,i)=>{const show=t>A('lima')-.2+i*.15;if(show)putC(c,CB.x+(i%2?.15:-.15),CB.z-5+i*2.4,{expr:'deadpan',look:0},t)})}
  // route map
  mapG.visible=bid==='route';if(mapG.visible){const T0=[A('dari',1),A('malaysia'),A('bangkok',1)];RL.forEach((l,i)=>{const k=smoother(clamp((t-T0[i])/.7));l.geometry.setDrawRange(0,Math.floor(k*30)*6*6)})}
  // Jakarta training + the commander on a cane
  if(bid==='train'){const D=DCT.localToWorld(V(13.6,3,1.67));ladder2.visible=true;ladder2.position.copy(D).add(V(0,-1.6,.9));ladder2.rotation.set(-.35,-Math.PI/2+.3,0);team.slice(0,4).forEach((c,i)=>{const u=((t-shS.t0)*.45+i*.25)%1;putC(c,D.x+1-u*.2-i*.9,D.z+3.2-u*2+i*.3,{expr:'stern',armR:[2.3,1.3],armL:[2.3,1.3],step:Math.sin(t*8+i)*.7,look:-1},t,Math.max(0,(1-u)*0)+u*1.6)})}else ladder2.visible=false;
  if(bid==='leader'){putC(sintong,HJ.x,HJ.z+5.4,{expr:'stern',armR:[.5,.3],handR:'fist',look:-1},t);cane.visible=true;cane.position.set(HJ.x+.45,0,HJ.z+5.45);cane.rotation.z=.12}
  // dawn: passengers walk down to safety, guided
  if(bid==='safe'){const D=DC9.localToWorld(V(13.6,0,1.67));pax.slice(0,6).forEach((c,i)=>{const u=clamp((t-shS.t0)*.4-i*.18);if(u<=0)return;const P=DC9.localToWorld(V(13.6+(u>=1?(i%3-1)*.8:0),0,2.0+Math.min(u,1)*3.2+Math.max(0,u-1)*0));putC(c,P.x,P.z,{expr:u>.8?'sad':'worried',step:Math.sin(t*6+i)*.5,look:1},t,Math.max(0,2.75*(1-Math.min(u,1))))});putC(team[0],D.x+3.2,D.z+5,{expr:'stern',armR:[1.5,.3],handR:'open',look:-1},t)}
  // the fallen: two candles, two names in white (honour, no yellow)
  {const on=['fallen','final2'].includes(bid);CANDLES.forEach((c,i)=>{c.visible=bid==='fallen';c.userData.l.intensity=c.visible?1.6+Math.sin(t*9+i)*.25:0});
   if(bid==='fallen'){pop3D(NAME1,t,T_N1-.2,[DT.x+.2,HTOP+.6,DT.z+.05],.15,0,t>T_N1-.3);pop3D(NAME2,t,T_N2-.2,[DT.x+.2,HTOP+.47,DT.z+.05],.15,0,t>T_N2-.3)}
   else if(bid==='final2'){pop3D(NAME1,t,A('dan',4),[BK.x+4,9.5,BK.z+2],3.2,0,true);pop3D(NAME2,t,A('dan',4)+.3,[BK.x+4,7.4,BK.z+2],3.2,0,t>A('dan',4)+.2)}else{NAME1.visible=NAME2.visible=false}}
  pop3D(Y.m3,t,A('menit',1),[BK.x+2,8,BK.z],3.2,0,bid==='h1');pop3D(Y.y81,t,A('1981'),[DC9.position.x,DC9.position.y+12,DC9.position.z],7,0,sid==='y81');pop3D(Y.m31,t,A('maret',2),[BK.x+2,6,BK.z+4],2.6,0,bid==='move');/* [937] 'pembajakan pertama' diucapkan Opa (layar bersih) */
  {const k=bid==='kilat'?clamp((t-shS.t0)/(shS.t1-shS.t0)):0;DC10.position.copy(dc10At(t));DC10.userData.setGear(!(sid==='dc10'||(bid==='kilat'&&k>.75)));DC9.userData.setGear(bid!=='y81');DC10.rotation.set(0,sid==='dc10'?0:bid==='kilat'?Math.atan2(-25,-70):-.4,bid==='kilat'&&k>.4?.15*smoother(clamp((k-.4)/.2)):0,'YXZ')}
  const salute={expr:'stern',armR:[2.9,2.5],handR:'open',armL:[.25,.2],handL:'baton',look:0};
  const ST={ans:'stern',first:{expr:'stern',armR:[1.4,.5],handR:'open',armL:[.25,.2],handL:'baton',look:-1},h3:'stern',q:{expr:'stern',armR:[1.4,.5],handR:'open',armL:[.25,.2],handL:'baton',look:-1},why:'stern',final1:salute};
  hostDo(t,shS,HOST_SHOTS.includes(sid),ST[sid]||'stern',false);
