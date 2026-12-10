// 035 — The Anglo-Zanzibar War (27 Aug 1896): 38 minutes, and the bill came later. Tone: wry but respectful — no graphic destruction, casualties stated calmly.
// palet: biru-hijau Samudra Hindia · putih kapur istana · kayu cokelat · merah bendera kesultanan · navy-merah Opa
//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
CINE={light:{sun:1.6,hemi:.55,fill:.9,el:[14,32],exp:1.1},bloom:{amt:.45,th:1},grade:{split:.45,warm:.55,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.4,cool:.3},flash:'#ffe2b0',noHookFlash:true};
DIRECT={antic:true,eye:1};
ENVOPT={particles:'leaves',birds:6,wind:1.1,clouds:false};
TOWN.forEach(o=>o.visible=false);
makeGround({kind:'sand',amp:1,hill:10,pads:[[0,0,30]],tufts:0,rocks:0,seed:35});
const fitText=(g,txt,max,size,font='900')=>{g.font=`${font} ${size}px Poppins, Arial`;const w=g.measureText(txt).width;if(w>max)g.font=`${font} ${Math.floor(size*max/w)}px Poppins, Arial`};
const canvasTex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');draw(g);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t};
// ================= ZANZIBAR waterfront (harbour world below the land, SY) =================
const SY=-200;const sea=makeSea({pos:V(0,SY,0),color:'#2e7488'});
const QY=SY+1.6;
{const sand=mesh(new THREE.BoxGeometry(220,3.6,40).translate(0,-.2,0),new THREE.MeshStandardMaterial({color:'#d8c69a',roughness:1}));sand.position.set(0,SY,30);scene.add(sand)}
const PAL=formaActor('fasad-kolonial',{seed:350,lit:.15,tint:'#fff8ec'});PAL.position.set(-12,QY,36);PAL.rotation.y=Math.PI;PAL.scale.setScalar(1.35);scene.add(PAL);
// wooden veranda in front of the palace (the part that gives way)
const VER=new THREE.Group();{const wd=new THREE.MeshStandardMaterial({map:rep(TX.wood,3,1),color:'#8a6a44',roughness:.85});for(let i=0;i<8;i++)VER.add(mesh(new THREE.BoxGeometry(.35,5,.35).translate(-12+i*3.4,2.5,0),wd));VER.add(mesh(new THREE.BoxGeometry(26,.4,3.6).translate(-.1,5.2,-1.6),wd));VER.add(mesh(new THREE.BoxGeometry(26,.9,.2).translate(-.1,6,-3.3),wd))}
VER.position.set(-12,QY,27);scene.add(VER);
// clock tower (House-of-Wonders-like) with live clock faces
const clc=document.createElement('canvas');clc.width=clc.height=256;const clg=clc.getContext('2d'),clt=new THREE.CanvasTexture(clc);clt.colorSpace=THREE.SRGBColorSpace;let clKey=-1;
function clockPaint(min){const k=Math.round(min*4);if(k===clKey)return;clKey=k;const g=clg;g.fillStyle='#f4efe2';g.fillRect(0,0,256,256);g.strokeStyle='#1b1519';g.lineWidth=10;g.beginPath();g.arc(128,128,118,0,7);g.stroke();g.fillStyle='#1b1519';
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2-Math.PI/2;g.fillRect(128+Math.cos(a)*98-5,128+Math.sin(a)*98-5,10,10)}const hh=9+min/60,a1=hh/12*Math.PI*2-Math.PI/2,a2=min/60*Math.PI*2-Math.PI/2;g.lineCap='round';g.lineWidth=12;g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.cos(a1)*60,128+Math.sin(a1)*60);g.stroke();
  g.lineWidth=7;g.strokeStyle='#c0302f';g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.cos(a2)*92,128+Math.sin(a2)*92);g.stroke();clt.needsUpdate=true}
clockPaint(0);
const TOWER=new THREE.Group();{const wm=new THREE.MeshStandardMaterial({map:rep(TX.plaster,2,6),color:'#f2ece0',roughness:.9});TOWER.add(mesh(new THREE.BoxGeometry(6,26,6).translate(0,13,0),wm));TOWER.add(mesh(new THREE.ConeGeometry(4.6,4,4).rotateY(Math.PI/4).translate(0,28,0),new THREE.MeshStandardMaterial({color:'#7a5a3a'})));
  [0,1,2,3].forEach(i=>{const f=mesh(new THREE.CircleGeometry(2.2,32),new THREE.MeshStandardMaterial({map:clt,roughness:.6}),false,false);f.position.set(Math.sin(i*Math.PI/2)*3.02,21,Math.cos(i*Math.PI/2)*3.02);f.rotation.y=i*Math.PI/2;TOWER.add(f)})}
TOWER.position.set(16,QY,36);scene.add(TOWER);
[[-40,30],[-30,26],[30,26],[42,30],[-52,28]].forEach(([x,z],i)=>{const p=PK.palm(10+i%3);p.position.set(x,QY,z);scene.add(p)});
// sultanate flag (plain red) on the palace pole
const flagPole=mesh(new THREE.CylinderGeometry(.1,.12,14,8).translate(0,7,0),new THREE.MeshStandardMaterial({color:'#e8e4d8'}));flagPole.position.set(-12,QY+12,30);scene.add(flagPole);
const flagGeoZ=new THREE.PlaneGeometry(3.2,2,12,6),flagBaseZ=flagGeoZ.attributes.position.array.slice();const REDF=mesh(flagGeoZ,new THREE.MeshStandardMaterial({color:'#b8241f',roughness:.8,side:THREE.DoubleSide}),false,false);scene.add(REDF);
// three generic 1890s cruisers offshore, guns toward the shore
const SHIPS=[0,1,2].map(i=>{const w=PK.cruiser1896();w.position.set(-36+i*34,SY,-70-i*8);w.rotation.y=Math.PI/2*(i%2?1:1);scene.add(w);return w});
// German consulate (no flag, just a sign)
const CONS=formaActor('fasad-eropa',{seed:351,lit:.2,tint:'#f2e6cc'});CONS.position.set(60,QY,38);CONS.rotation.y=Math.PI;CONS.scale.setScalar(.8);scene.add(CONS);
const csign=mesh(new THREE.PlaneGeometry(4,1),new THREE.MeshBasicMaterial({map:canvasTex(400,100,g=>{g.fillStyle='#2a2a2a';g.fillRect(0,0,400,100);g.fillStyle='#f4efe2';g.font='900 52px Georgia';g.textAlign='center';g.fillText('KONSULAT',200,70)}),toneMapped:false}),false,false);csign.position.set(60,QY+4.2,31.6);scene.add(csign);
// Opa on the beach + display desk
const OP=V(2.7,QY,18),DT=V(3.65,QY,16.9),HTOP=QY+.795;const dsk=PK.desk();dsk.position.copy(DT);scene.add(dsk);
const bill=new THREE.Group();{const tx=canvasTex(300,620,g=>{g.fillStyle='#f4efe2';g.fillRect(0,0,300,620);g.fillStyle='#1b1519';g.textAlign='center';g.font='900 40px Georgia';g.fillText('TAGIHAN',150,56);g.font='700 22px Georgia';g.fillText('BIAYA PERANG 1896',150,88);g.fillRect(20,100,260,3);g.textAlign='left';g.font='700 20px monospace';
  ['Peluru meriam ....','Peluru meriam ....','Peluru senapan ...','Batubara kapal ...','Peluru meriam ....','Peluru senapan ...','Ongkos lain-lain .'].forEach((l,i)=>{g.fillText(l,24,140+i*44);g.fillText('Rp ???',200,140+i*44)});g.fillRect(20,470,260,3);g.font='900 26px monospace';g.fillText('TOTAL   ?????',24,510)});
  const p=mesh(new THREE.PlaneGeometry(.26,.54).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:tx,roughness:.9}),false,true);bill.add(p)}
bill.position.set(DT.x+.15,HTOP+.004,DT.z+.05);bill.rotation.y=.12;scene.add(bill);
const stBayar=mesh(new THREE.PlaneGeometry(.2,.08).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:canvasTex(500,200,g=>{g.strokeStyle='#c0302f';g.lineWidth=14;g.strokeRect(10,10,480,180);g.fillStyle='#c0302f';g.textAlign='center';g.textBaseline='middle';g.font='900 120px Poppins';g.fillText('BAYAR!',250,104)}),transparent:true,toneMapped:false,depthWrite:false}),false,false);stBayar.layers.set(L_CARD);stBayar.position.set(DT.x+.18,HTOP+.008,DT.z+.12);stBayar.rotation.y=.3;scene.add(stBayar);
const SHELL=[...Array(9)].map((_,i)=>{const s=PK.shell25();s.scale.setScalar(.22);s.visible=false;scene.add(s);return s});
const pitch=new THREE.Group();{pitch.add(mesh(new THREE.BoxGeometry(.6,.012,.4).translate(0,.006,0),[0,1,2,3,4,5].map(i=>i===2?new THREE.MeshStandardMaterial({map:canvasTex(600,400,g=>{g.fillStyle='#4f8a3a';g.fillRect(0,0,600,400);g.strokeStyle='#fff';g.lineWidth=5;g.strokeRect(20,20,560,360);g.beginPath();g.moveTo(300,20);g.lineTo(300,380);g.stroke();g.beginPath();g.arc(300,200,50,0,7);g.stroke()}),roughness:.9}):new THREE.MeshStandardMaterial({color:'#3a5a2a'}))));
  const b1=mesh(new THREE.BoxGeometry(.06,.45,.06).translate(0,.225,0),new THREE.MeshStandardMaterial({color:'#2f62b8'})),b2=mesh(new THREE.BoxGeometry(.06,.38,.06).translate(0,.19,0),new THREE.MeshStandardMaterial({color:'#c0302f'}));b1.position.set(-.12,.01,0);b2.position.set(.12,.01,0);pitch.add(b1,b2);pitch.userData.b=[b1,b2]}
pitch.position.set(DT.x+.15,HTOP,DT.z);scene.add(pitch);
// people
const khalid=char3D('sultan',1.84),hamud=char3D('sultan',1.8),brit=[char3D('whiteofc',1.84),char3D('suit',1.8)],folk=[...Array(5)].map((_,i)=>{const c=char3D(['farmer','lady','farmer','lady','tourist'][i],1.74);scene.add(c);return c});[khalid,hamud,...brit].forEach(c=>scene.add(c));
const throne=new THREE.Group();{const gold=new THREE.MeshStandardMaterial({color:'#c9a03a',metalness:.5,roughness:.35}),red=new THREE.MeshStandardMaterial({color:'#8a1f22',roughness:.9});throne.add(mesh(new THREE.BoxGeometry(1.2,.5,1).translate(0,.5,0),red));throne.add(mesh(new THREE.BoxGeometry(1.3,1.8,.2).translate(0,1.3,-.45),gold));[[-.55,.35],[.55,.35],[-.55,-.4],[.55,-.4]].forEach(([x,z])=>throne.add(mesh(new THREE.BoxGeometry(.12,.5,.12).translate(x,.25,z),gold)))}
throne.position.set(-34,QY,16);scene.add(throne);
const FX=fxPool(60);
Object.assign(Y,{m38:makeYear('38 MENIT'),y96:makeYear('1896'),t940:makeYear('09:40'),n500:makeYear('± 500 KORBAN')});
//@@STORY
MUSIC_MODE='comic';PRESET_B='golden';
const PROPER=new Set(['zanzibar','afrika','timur','kholid','inggris','jerman']);
const FIX={'kholid':'Khalid','kholid,':'Khalid,'};
const t_hookEnd=A('pernah');
/* EXPOSURE SHEET (DIRECT) — id | Aksi | Suara | Kamera | Subjek (titik terang) | Momen puncak
   h1     | jam menara: jarum berputar 09:00→09:38, kapal di laut, "38 MENIT" | tik cepat + dentang | dari bawah menara | jarum | "tiga puluh delapan"
   h2     | nota TAGIHAN meluncur ke meja + cap | kertas + cap | close-up meja | nota | "tagihannya"
   h3     | Opa pop-in | pop | Opa di pantai | Opa | "belakangan"
   y96    | pantai Zanzibar 1896: istana + menara jam | ombak + burung + timpani | crane | angka | "1896"
   throne | singgasana kosong (sultan wafat), lalu Khalid duduk | angin pelan → langkah | medium | singgasana | "istana"
   brit   | perwira Inggris + calon pilihannya, menggeleng | langkah + kertas | medium | perwira | "sendiri"
   q      | Opa: terus gimana? | pop | Opa | Opa | "gimana"
   ult    | ultimatum: "JAM 09:00" | cap + timpani | close-up | teks | "pagi"
   ships  | tiga kapal perang berjaga di depan pantai | klakson kapal + ombak | dari pantai | kapal | "pantai"
   time   | menara: 09:00 lewat sedikit, Khalid masih di jendela | tik + diam | menara → istana | jarum | "dalam"
   fire   | kapal menembak (kilat + asap), beranda kayu ambruk (tanpa korban terlihat) | dentum + kayu patah | wide | asap | "hancur"
   flag   | 09:40, bendera merah diturunkan | tali + angin | low di tiang | bendera | "selesai"
   toll   | senja tenang: "± 500 KORBAN" vs "1 PELAUT LUKA" | angin + timpani pelan | statis | angka | "luka"
   flee   | Khalid berlari ke konsulat | langkah cepat + pintu | samping jalan | Khalid | "Jerman"
   game   | maket lapangan: batang 45 menit vs 38 menit | peluit + pop | XCAM | batang | "bola"
   bill   | nota tagihan panjang, cap BAYAR | kertas + cap | close-up | cap | "bayar"
   shells | peluru berjatuhan ke atas nota (biaya peluru sendiri) | denting beruntun | close-up | peluru | "sendiri"
   final1 | Opa datar: kalah 38 menit | pop | Opa | Opa | "menit"
   final2 | LOOP: jam menara + nota (= frame pertama) | tik + dentang | dari bawah menara | jarum | akhir = awal */
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// hfire | "Perang paling singkat dalam sejarah..." → 'perang' = PAL | flash-forward | tick,waves | P3([40,SY+10,-20],[34,SY+9,-16],sp) fov50 | PAL | 0.00s
// h1 | "cuma tiga puluh delapan menit." → 'menit' = Y.m38 | cerita | clang,timpani |  | Y.m38 | 4.07s
// h2 | "Tapi tagihannya..." → 'tagihannya' = bill | cerita | paper,stamp |  | bill | 5.08s
// h3 | "dateng belakangan." → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// y96 | "Pernah dulu, tahun 1896," → '1896' = Y.y96 | cerita | timpani,gull | P3([30,SY+14,-30],[24,SY+11,-24],sp) fov48 | Y.y96 | 8.80s
// zanz | "di Zanzibar, Afrika Timur." → 'zanzibar' = PAL | cerita | - | P3([30,QY+6,4],[26,QY+5.5,6],sp) fov48 | PAL | 10.45s
// throne | "Sultannya meninggal mendadak." → 'sultannya' = throne | cerita | wind | O(V(-34,QY,16),[2.4,1.5,4.6],[2.1,1.5,4],[0,1.2, fov40 | throne | 12.19s
// khal | "Sepupunya, Kholid, langsung nempatin" → 'kholid' = khalid | glide | steps | O(V(-34,QY,16),[2.4,1.5,4.6],[2.1,1.5,4],[0,1.2, fov40 | khalid | 14.79s
// pal | "istana." → 'istana' = PAL | cerita | creak |  | PAL | 16.32s
// brit | "Masalahnya, Inggris gak setuju." → 'inggris' = brit[0],hamud | cerita | steps,pop | O(V(-2,QY,22),[2.6,1.6,4.4],[2.2,1.6,3.8],[-.6,1 fov40 | brit[0],hamud | 17.80s
// brit2 | "Mereka udah punya calon sendiri." → 'calon' = hamud | glide | - | O(V(-1.2,QY,21.6),[1.2,1.6,2.6],[1.0,1.6,2.2],[0 fov38 | hamud | 20.32s
// q | "Terus gimana?" → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// ult | "Inggris ngasih ultimatum:" → 'ultimatum' = brit[0] | cerita | paper | V(-1.4,QY+1.4,22) fov40 | brit[0] | 23.42s
// ult2 | "keluar dari istana sebelum" → 'istana' = PAL | cerita | - | P3([-6,QY+2,10],[-7,QY+2.2,12],sp) fov46 | PAL | 25.02s
// clock | "jam sembilan pagi." → 'jam' = TOWER | cerita | stamp,timpani | P3([12,QY+14,20],[12.5,QY+14.5,21],sp) fov30 | TOWER | 25.86s
// ships | "Kapal-kapal perang udah nunggu di depan panta…" → 'kapal-kapal' = SHIPS | cerita | horn,waves | P3([60,SY+25,-20],[56,SY+24,-24],sp) fov40 | SHIPS | 27.27s
// time | "Jam sembilan lewat dikit..." → 'lewat' = TOWER | cerita | tick | A('kholid',2)){TW() fov40 | TOWER | 31.05s
// khal3 | "Kholid masih di dalam." → 'kholid' = PAL | glide | heartbeat | P3([-8,QY+3,14],[-8.4,QY+3.2,15],sp) fov34 | PAL | 32.35s
// fire | "Kapal-kapal langsung nembak." → 'nembak' = SHIPS | cerita | - | P3([10,SY+9,-118],[8,SY+9.5,-114],seg(t,s.t0,T_… fov50 | SHIPS | 35.10s
// fire2 | "Istananya banyak dari kayu." → 'kayu' = VER | glide | - | O(V(-12,QY,27),[8,3,8],[7,3,7],[0,3,0]) fov44 | VER | 37.10s
// fire3 | "Hancur cepet banget." → 'hancur' = VER | cerita | - | P3([10,SY+9,-118],[8,SY+9.5,-114],seg(t,s.t0,T_… fov50 | VER | 37.76s
// flag | "Sekitar jam sembilan empat puluh," → 'puluh' = Y.t940 | cerita | clang | P3([14,QY+3,6],[12.5,QY+3.4,5.5],sp) fov46 | Y.t940 | 40.82s
// flag2 | "bendera sultan diturunin." → 'bendera' = REDF | glide | - | V(-12+1.66,QY+24.6-dn*12,30) fov34 | REDF | 41.33s
// end | "Perang selesai." → Opa | opa | timpani | HOSTCAM (Opa) | Opa | -
// toll | "Di pihak Zanzibar, sekitar lima ratus" → 'lima' = Y.n500 | cerita | wind,timpani | V(0,QY+3,10) fov48 | Y.n500 | 45.91s
// toll2 | "orang tewas atau luka." → 'orang' = folk | glide | - | O(V(0,QY,24),[2,1.6,6],[1.8,1.6,5.4],[0,1.4,0]) fov44 | folk | 46.58s
// sailor | "Di pihak Inggris... satu pelaut luka." → 'pelaut' = brit[0] | cerita | timpani | O(V(8,QY,22),[1.3,1.6,2.6],[1.1,1.6,2.3],[0,1.5, fov38 | brit[0] | 50.19s
// flee | "Kholid sendiri kabur," → 'kabur' = khalid | cerita | steps | P3([40,QY+1.6,20],[44,QY+1.6,21],sp) fov42 | khalid | 52.09s
// cons | "ngungsi ke konsulat Jerman." → 'konsulat' = CONS | glide | thud | P3([50,QY+1.6,24],[49,QY+1.6,25],sp) fov46 | CONS | 53.26s
// game | "Bayangin, perangnya lebih pendek dari satu" → Opa | opa | beep | P3([3.05,QY+1.8,21.9],[3.05,QY+1.78,21.5],sp) fov40 | Opa | -
// pitch | "babak sepak bola." → 'babak' = pitch | cerita | pop | DC(V(DT.x+.15,HTOP+.05,DT.z)) | pitch | 57.05s
// billq | "Nah, tagihannya apa?" → Opa | opa | paper | HOSTCAM (Opa) | Opa | -
// bill | "Pihak Kholid dipaksa bayar biaya perangnya." → 'bayar' = bill | cerita | - |  | bill | 61.23s
// shells | "Termasuk peluru yang ditembakin ke mereka sen…" → 'peluru' = bill | cerita | - | DC(V(DT.x+.15,HTOP+.02,DT.z+.05)) | bill | 63.31s
// final1 | "Kalah perang tiga puluh delapan menit..." → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// final2 | "tagihannya nyusul belakangan." | cerita | tick,clang | TW() | - | -
// end2 | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[[0,'hfire'],[A('cuma'),'h1'],[A('tapi',1),'h2'],[A('dateng'),'h3'],
  [A('pernah'),'y96'],[A('di',1),'zanz'],[A('sultannya'),'throne'],[A('sepupunya'),'khal'],[A('istana',1),'pal'],[A('masalahnya'),'brit'],[A('mereka'),'brit2'],[A('terus'),'q'],
  [A('inggris',2),'ult'],[A('keluar'),'ult2'],[A('jam',1),'clock'],[A('kapal-kapal',1),'ships'],[A('jam',2),'time'],[A('kholid',2),'khal3'],
  [A('kapal-kapal',2),'fire'],[A('istananya'),'fire2'],[A('hancur'),'fire3'],[A('sekitar',1),'flag'],[A('bendera'),'flag2'],[A('perang',3),'end'],
  [A('pihak',1)-.35,'toll'],[A('orang'),'toll2'],[A('pihak',2)-.25,'sailor'],[A('kholid',3),'flee'],[A('ngungsi'),'cons'],
  [A('bayangin'),'game'],[A('babak'),'pitch'],[A('nah'),'billq'],[A('pihak',3),'bill'],[A('termasuk'),'shells'],[A('kalah'),'final1'],[A('tagihannya',3),'final2'],[END+5,'end2']];
// [935] sub-shot → set asal
const BASE={zanz:'y96',khal:'throne',ult2:'pal',brit2:'brit',khal3:'time',fire2:'fire',fire3:'fire',flag2:'flag',cons:'flee',pitch:'game'},B=id=>BASE[id]||id;
const HOST_SHOTS=['h3','q','end','game','billq','final1'];
const FLASH_FWD=['hfire']; // hook = cuplikan klimaks: kapal menembaki istana (34 dtk), lalu cerita mulai dari awal
const GLIDE={khal:.7,brit2:.7,khal3:.7,fire2:.6,flag2:.7,toll2:.7,cons:.7};
CAP_HIDE.push([A('tahun',1),A('1896',1,true)]);
const DIPS=[[A('pernah'),'#0b0d14',.25],[A('pihak',1)-.35,'#0b0d14',.3]];
const IRIS=[[A('bayangin'),.5]];
const FLASHES=[];
const T_FIRE=A('nembak'),T_BREAK=A('hancur'),T_DOWN=A('diturunin'),T_PAY=A('bayar');
const IMPACTS=[[.4,.04],[A('delapan',1),.05],[A('tagihannya',1)+.3,.05],[A('1896'),.04],[A('pagi'),.05],[T_FIRE,.06],[T_FIRE+.5,.05],[T_BREAK,.06],[T_DOWN,.04],[A('jerman'),.04],[T_PAY,.06],[A('sendiri',3),.04],[A('belakangan',2),.04]];
const minAt=t=>{const sid0=B(shotAt(t).id);if(sid0==='h1')return smoother(clamp((t-A('cuma'))/2))*38;if(sid0==='final2')return smoother(clamp((t-A('tagihannya',3))/1.5))*38;if(['ult','ships','clock','pal'].includes(sid0))return 0;if(sid0==='time')return 1+clamp((t-A('lewat'))/2)*1.5;if(sid0==='fire')return 3+(t-A('kapal-kapal',2))*4;if(sid0==='flag')return lerp(30,40,clamp((t-A('sekitar',1))/1.5));return 0};
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'golden',creep:.002,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};
  const OPC=()=>{O(OP,[.5,1.8,5.4],[.45,1.78,5.0],[.15,2.0,-.6]);r.fov=40;r.dof=.35;r.focus=OP.clone().add(V(0,1.6,0))};
  const TW=()=>{r.pos=P3([10,QY+1.2,16],[10.5,QY+1.3,17.5],sp);r.look=V(16,QY+21,33);r.fov=44;r.creep=0;r.roll=-4;r.eye=V(16,QY+21,33)};
  const DC=(L)=>{r.pos=P3([L.x+.05,L.y+.42,L.z+.7],[L.x+.04,L.y+.36,L.z+.58],sp);r.look=L;r.fov=36;r.focus=L;r.fstop=2.4;r.eye=L};
  switch(B(s.id)){
    case 'h1': case 'final2': TW();break;
    case 'h2': case 'bill': case 'shells': DC(V(DT.x+.15,HTOP+.02,DT.z+.05));break;
    case 'y96': r.pos=P3([30,SY+14,-30],[24,SY+11,-24],sp);r.look=V(0,QY+6,34);r.fov=48;r.creep=0;break;
    case 'throne': O(V(-34,QY,16),[2.4,1.5,4.6],[2.1,1.5,4],[0,1.2,0]);r.fov=40;r.focus=V(-34,QY+1,16);r.eye=r.focus;break;
    case 'brit': O(V(-2,QY,22),[2.6,1.6,4.4],[2.2,1.6,3.8],[-.6,1.6,0]);r.fov=40;break;
    case 'ult': {const L=V(-1.4,QY+1.4,22);O(L,[1.4,.4,2.4],[1.2,.35,2],[0,.1,0]);r.fov=40;r.focus=L}break;
    case 'ships': r.pos=P3([60,SY+25,-20],[56,SY+24,-24],sp);r.look=V(0,SY+5,-78);r.fov=40;r.creep=0;break;
    case 'time': if(t<A('kholid',2)){TW();r.roll=0}else{O(V(-12,QY,36),[6,4,-16],[5.6,4.2,-15],[0,6,0]);r.fov=40}break;
    case 'fire': if(t<T_BREAK-.3){r.pos=P3([10,SY+9,-118],[8,SY+9.5,-114],seg(t,s.t0,T_BREAK-.3));r.look=V(-10,QY+5,30)}else{r.pos=P3([40,SY+10,-20],[34,SY+9,-16],sp);r.look=V(-10,QY+6,30)}r.fov=50;r.creep=0;if(t>T_FIRE)r.pos.add(CAM.shake(t,.06,1.4,6));break;
    case 'flag': r.pos=P3([14,QY+3,6],[12.5,QY+3.4,5.5],sp);r.look=V(-12,QY+15,30);r.fov=46;r.creep=0;r.eye=REDF.position.clone();break;
    case 'toll': r.pos=V(0,QY+3,10);r.look=V(0,SY+6,-40);r.pb='dusk';r.fill=1.3;r.fov=48;r.creep=.0008;break;
    case 'flee': r.pos=P3([40,QY+1.6,20],[44,QY+1.6,21],sp);r.look=V(54,QY+1.8,32);r.fov=42;r.creep=0;break;
    case 'game': r.pos=P3([3.05,QY+1.8,21.9],[3.05,QY+1.78,21.5],sp);r.look=V(3.05,QY+1.55,17.2);r.fov=40;r.focus=V(DT.x+.15,QY+1,DT.z);r.fstop=2.4;r.eye=V(DT.x+.15,HTOP+.2,DT.z);break;
    default: OPC();r.pb=s.id==='final1'?'dusk':'golden';
  }
  switch(s.id){ // [935] sudut kamera sub-shot
    case 'hfire': r.pos=P3([40,SY+10,-20],[34,SY+9,-16],sp);r.look=V(-10,QY+6,30);r.fov=50;r.creep=0;r.pos.add(CAM.shake(t,.06,1.4,6));break;
    case 'zanz': r.pos=P3([30,QY+6,4],[26,QY+5.5,6],sp);r.look=V(-10,QY+6,34);r.fov=48;r.creep=0;break;
    case 'pal': case 'ult2': r.pos=P3([-6,QY+2,10],[-7,QY+2.2,12],sp);r.look=V(-12,QY+8,32);r.fov=46;r.creep=0;break;
    case 'brit2': O(V(-1.2,QY,21.6),[1.2,1.6,2.6],[1.0,1.6,2.2],[0,1.5,0]);r.fov=38;break;
    case 'clock': r.pos=P3([12,QY+14,20],[12.5,QY+14.5,21],sp);r.look=V(16,QY+21,33);r.fov=30;r.creep=0;break;
    case 'ships': r.pos=P3([60,SY+25,-20],[56,SY+24,-24],sp);r.look=V(0,SY+5,-78);r.fov=40;r.creep=0;break;
    case 'fire2': O(V(-12,QY,27),[8,3,8],[7,3,7],[0,3,0]);r.fov=44;break;
    case 'flag2': {const dn=smoother(clamp((t-T_DOWN+.4)/1.6)),F=V(-12+1.66,QY+24.6-dn*12,30);r.pos=V(-3,F.y-2,19);r.look=F;r.fov=34;r.creep=0}break;
    case 'toll2': O(V(0,QY,24),[2,1.6,6],[1.8,1.6,5.4],[0,1.4,0]);r.pb='dusk';r.fov=44;break;
    case 'sailor': O(V(8,QY,22),[1.3,1.6,2.6],[1.1,1.6,2.3],[0,1.5,0]);r.pb='dusk';r.fov=38;break;
    case 'khal3': r.pos=P3([-8,QY+3,14],[-8.4,QY+3.2,15],sp);r.look=V(-12,QY+6,30.4);r.fov=34;r.creep=0;break;
    case 'fire': r.pos=P3([60,SY+22,-24],[56,SY+21,-28],sp);r.look=V(0,SY+6,-78);r.fov=44;r.creep=0;if(t>T_FIRE)r.pos.add(CAM.shake(t,.06,1.4,6));break;
    case 'flee': {const k=clamp((t-s.t0)/1.6),x=lerp(44,58,k);r.pos=V(x-2.5,QY+1.6,39.5);r.look=V(x,QY+1.3,34);r.fov=40;r.creep=0}break;
    case 'cons': r.pos=P3([50,QY+1.6,24],[49,QY+1.6,25],sp);r.look=V(60,QY+5,38);r.fov=46;r.creep=0;break;
    case 'pitch': DC(V(DT.x+.15,HTOP+.05,DT.z));break;
  }
  r.pos.add(CAM.hand(t,r.pos,r.look,.003,s.i));
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}

// Narasi → Layar (STANDAR 001)
const SUBJ={
  hfire:{say:'perang',at:subjBox(PAL)}, h1:{say:'menit',at:subjBox(Y.m38)}, h2:{say:'tagihannya',at:subjBox(bill)},
  y96:{say:'1896',at:subjBox(Y.y96)}, zanz:{say:'zanzibar',at:subjBox(PAL)}, throne:{say:'sultannya',at:subjBox(throne)}, khal:{say:'kholid',at:subjBox(khalid)}, pal:{say:'istana',at:subjBox(PAL)},
  brit:{say:'inggris',at:subjBox(brit[0],hamud)}, brit2:{say:'calon',at:subjBox(hamud)}, ult:{say:'ultimatum',at:subjBox(brit[0])}, ult2:{say:'istana',n:2,at:subjBox(PAL)},
  clock:{say:'jam',at:subjBox(TOWER)}, ships:{say:'kapal-kapal',at:subjBox(...SHIPS)}, time:{say:'lewat',at:subjBox(TOWER)}, khal3:{say:'kholid',n:2,at:subjBox(PAL)},
  fire:{say:'nembak',at:subjBox(...SHIPS)}, fire2:{say:'kayu',at:subjBox(VER)}, fire3:{say:'hancur',at:subjBox(VER)}, flag:{say:'puluh',n:2,at:subjBox(Y.t940)}, flag2:{say:'bendera',at:subjBox(REDF)},
  toll:{say:'lima',at:subjBox(Y.n500)}, toll2:{say:'orang',at:subjBox(...folk)}, sailor:{say:'pelaut',at:subjBox(brit[0])}, flee:{say:'kabur',at:subjBox(khalid)}, cons:{say:'konsulat',at:subjBox(CONS)},
  pitch:{say:'babak',at:subjBox(pitch)}, bill:{say:'bayar',at:subjBox(bill)}, shells:{say:'peluru',at:subjBox(bill)},
};
// QA_OK — ditinjau 6 Des 2026 (contact sheet + frame CAM): temuan qa-clip ini sengaja/positif palsu.
//   PROP/CHAR = kotak-batas grup yang bertumpuk (deret kendaraan, bangunan latar, benda di dalam tenda/ruang, benda parkir di y −200)
//   CAM = kamera di dalam kotak-batas grup besar (interior sengaja: tenda, kabin, terowongan; atau grup latar), frame dicek bersih
//   EDGE = figuran di tepi frame pada shot rapat, bukan subjek
const QA_OK={'*':["CAM  in Group@-12,-198,36", "CHAR char:lady menembus Group@-12,-198,36", "CHAR char:sultan menembus Group@-12,-198,36", "PROP Group@-12,-198,36 × Group@-12,-198,27", "PROP Group@-12,-198,36 × Group@-12,-199,27", "PROP Group@-12,-198,36 × Group@-12,-200,27", "PROP Group@-12,-198,36 × Group@-12,-201,27"],
  brit:["EDGE char:sultan"],
  y96:["EDGE char:tourist"]};
// LIGHT_FIX — cahaya terbaca per shot (tools/qa-light.mjs --fix): key = lampu lembut dari kamera, exp = pengali eksposur
const LIGHT_FIX={fire2:{key:1.4,exp:1},cons:{key:0.8,exp:1},khal3:{key:0.8,exp:1}};
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.tick(w,14,.8);S.waves(w,3,.5)}],[A('delapan',1),(S,w)=>{S.clang(w,880,.5);S.timpani(w+.05)}],[A('tagihannya',1),(S,w)=>{S.paper(w,.6);S.stamp(w+.3)}],[A('dateng'),(S,w)=>S.pop(w)],
  [A('1896'),(S,w)=>{S.timpani(w);S.gull(w+.6)}],[A('sultannya'),(S,w)=>S.wind(w,1.8,.4)],[A('sepupunya'),(S,w)=>S.steps(w,4,.4,.5,1)],[A('istana',1),(S,w)=>S.creak(w,.5)],
  [A('masalahnya'),(S,w)=>S.steps(w,3,.4,.5,1)],[A('setuju'),(S,w)=>S.pop(w)],[A('terus'),(S,w)=>S.pop(w)],[A('ultimatum'),(S,w)=>S.paper(w,.5)],[A('pagi'),(S,w)=>{S.stamp(w);S.timpani(w+.05)}],
  [A('kapal-kapal',1),(S,w)=>{S.horn(w,1.4,.6);S.waves(w+.2,3,.6)}],[A('jam',2),(S,w)=>S.tick(w,8,.6)],[A('masih'),(S,w)=>S.heartbeat(w,2,.4)],
  [T_FIRE,(S,w)=>{S.bigGun(w);S.bigGun(w+.5)}],[T_FIRE+1.1,(S,w)=>S.bigGun(w,.8)],[T_BREAK,(S,w)=>{S.crash(w,.6);S.creak(w+.1,.8)}],
  [A('sekitar',1),(S,w)=>S.clang(w,880,.4)],[T_DOWN,(S,w)=>{S.creak(w,1.2);S.wind(w,2,.4)}],[A('selesai'),(S,w)=>S.timpani(w)],
  [A('pihak',1),(S,w)=>S.wind(w,4,.35)],[A('lima'),(S,w)=>S.timpani(w)],[A('satu',1),(S,w)=>S.timpani(w)],[A('kabur'),(S,w)=>S.steps(w,8,.18,.6,1)],[A('jerman'),(S,w)=>S.thud(w,.4)],
  [A('bayangin'),(S,w)=>{S.beep(w,2600,.5);S.beep(w+.2,2600,.4)}],[A('babak'),(S,w)=>S.pop(w)],[A('nah'),(S,w)=>S.paper(w,.8)],[T_PAY-.25,(S,w)=>S.whoosh(w)],[T_PAY,(S,w)=>S.stamp(w)],
  ...[...Array(9)].map((_,i)=>[A('termasuk')+.3+i*.22,(S,w)=>S.clang(w,1400+i*60,.2)]),[A('kalah'),(S,w)=>S.pop(w)],[A('tagihannya',3),(S,w)=>{S.tick(w,8,.6);S.clang(w+1.4,880,.4)}],
];
function ambience(t){const s=shotAt(t).id;return{engine:0,strain:0,beds:{sea:.45,gulls:['fire','toll'].includes(s)?0:.3,wind:['toll','flag'].includes(s)?.5:.15,birds:['y96','throne','brit'].includes(s)?.3:0,city:['flee'].includes(s)?.3:0}}}
//@@UPDATE
  const bid=B(sid),FT=sid==='hfire'?.2:T_FIRE,BT=sid==='hfire'?1.0:T_BREAK;
  const shS=shotAt(t),ltS=t-shS.t0;FX.reset();
  [khalid,hamud,...brit,...folk].forEach(c=>c.visible=false);
  sea.userData.waves(t,.5);clockPaint(minAt(t));
  // flag: up, lowered at 09:40
  {const down=bid==='flag'?smoother(clamp((t-T_DOWN+.4)/1.6)):(['toll','flee','game','bill','shells','final1','final2'].includes(bid)?1:0);REDF.visible=down<.98;REDF.position.set(-12+1.66,QY+24.6-down*12,30);
   const fp=flagGeoZ.attributes.position;for(let i=0;i<fp.count;i++){const x=flagBaseZ[i*3];fp.setZ(i,Math.sin(x*2.4+t*5)*.18*(x+1.6))}fp.needsUpdate=true;flagGeoZ.computeVertexNormals()}
  // ships fire: flashes + smoke at the ships; veranda gives way (no people near it)
  if(bid==='fire'||bid==='hfire'){SHIPS.forEach((w,i)=>{const t0=FT+i*.5;if(t>t0)for(let k=0;k<4;k++){const ph=clamp((t-t0)*.5+k*.05);FX.puff(w.position.clone().add(V(0,8+ph*6,8+ph*4)),2+ph*5,.6*(1-ph),'#e8e2d8')}});
    if(t>FT+.5)for(let k=0;k<6;k++){const ph=((t-FT)*.35+k*.16)%1;FX.puff(V(-20+k*3.4,QY+10+ph*10,32),2.5+ph*5,.4*(1-ph),'#8a8070')}
    if(t>BT-.3)for(let k=0;k<10;k++){const ph=((t-BT)*.45+k*.1)%1;FX.puff(V(-24+k*2.6,QY+2+ph*8,26),2+ph*4,.45*(1-ph),'#b8a890')}}
  {const b=['fire','hfire','flag','toll','end'].includes(bid)?smoother(clamp((t-(['fire','hfire'].includes(bid)?BT-.2:-99))/1.2)):0;VER.rotation.x=-b*.45;VER.position.y=QY-b*2.2}
  // people
  throne.visible=bid==='throne';if(bid==='throne'&&t>A('sepupunya')){const k=smoother(clamp((t-A('sepupunya'))/1.4));putC(khalid,-34+lerp(4,0,k),16+lerp(1.5,.6,k),{expr:'smirk',look:-1,step:k<1?Math.sin(t*7)*.6:0},t,QY+(k>=1?.25:0))}
  if(bid==='brit'){putC(brit[0],-2.6,22,{expr:'stern',armR:[1.6,.3],handR:'point',look:-1},t,QY);putC(hamud,-1.2,21.6,{expr:'smirk',look:-1},t,QY);putC(brit[1],-4,21.4,{expr:'stern',look:1},t,QY)}
  if(bid==='ult'){putC(brit[0],-1.4,22,{expr:'stern',armR:[1.4,1.1],handR:'open',armL:[1.4,1.1],handL:'open',look:1},t,QY)}
  
  if(bid==='time'&&t>A('kholid',2))putC(khalid,-12,30.4,{expr:'deadpan',look:1},t,QY+5.6);
  if(bid==='flee'){const k=clamp((t-shS.t0)/1.6);putC(khalid,lerp(44,58,k),34,{expr:'shock',step:Math.sin(t*12)*.9,armL:[1.4,1],armR:[1.4,1],look:1},t,QY)}
  if(bid==='y96')folk.forEach((c,i)=>putC(c,-30+i*12,24+(i%2)*2,{expr:'smirk',look:i%2?1:-1},t,QY));
  pop3D(Y.y96,t,A('1896'),[0,QY+16,34],6,0,bid==='y96');pop3D(Y.t940,t,A('puluh',2),[-12,QY+18,28],3,0,bid==='flag');
  pop3D(Y.n500,t,A('lima'),[-16,SY+12,-40],8,0,bid==='toll');if(bid==='toll2')folk.forEach((c,i)=>putC(c,-5+i*2.4,24+(i%2)*.8,{expr:'sad',look:i%2?1:-1},t,QY));if(bid==='sailor')putC(brit[0],8,22,{expr:'deadpan',armL:[.9,1.4],handL:'open',look:-1},t,QY);
  // display desk: the half-time pitch, the bill + stamp, the shells
  pitch.visible=bid==='game';if(pitch.visible){const k=smoother(clamp((t-A('babak'))/.8));pitch.userData.b[0].scale.y=Math.max(.01,k);pitch.userData.b[1].scale.y=Math.max(.01,k*.84)}
  
  bill.visible=['h2','bill','shells','final2'].includes(bid);if(bid==='h2'){const k=smoother(clamp((t-A('tagihannya',1)+.2)/.5));bill.position.x=DT.x+.15+(1-k)*.8}else bill.position.x=DT.x+.15;
  stBayar.visible=(bid==='h2'&&t>A('tagihannya',1)+.3)||(['bill','shells'].includes(bid)&&t>T_PAY);if(stBayar.visible){const t0=bid==='h2'?A('tagihannya',1)+.3:T_PAY;stBayar.scale.setScalar(Math.max(.01,backOut((t-t0)/.25)))}
  SHELL.forEach((s,i)=>{const t0=A('termasuk')+.3+i*.22;s.visible=bid==='shells'&&t>t0-.4;if(s.visible){const k=clamp((t-t0+.4)/.4);s.position.set(DT.x+.05+(i%3)*.09,HTOP+.02+(1-k*k)*.35,DT.z-.08+Math.floor(i/3)*.09);s.rotation.set(Math.PI/2,0,i)}});
  pop3D(Y.m38,t,A('tiga',1),[16,QY+30,34],5,0,bid==='h1');
  const ST={end:'deadpan',billq:'open',h3:'smirk',q:'open',game:'point',final1:'deadpan'};
  hostDo(t,shS,HOST_SHOTS.includes(sid),typeof ST[sid]==='string'&&HOSTST[ST[sid]]?ST[sid]:{expr:ST[sid]||'smirk',armR:[.25,.2],handR:'baton'},false,[OP.x,OP.z,QY]);
