// 034 — Twelve Whiskey-class submarines (Indonesia, 1959–1962): Southeast Asia's largest submarine fleet, then spare parts stopped. Tone: proud but honest.
// palet: biru Laut Jawa · abu baja kapal selam · putih seragam ALRI · merah-putih (bendera kecil di dermaga) · navy-merah Opa
//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
CINE={light:{sun:1.6,hemi:.55,fill:.9,el:[12,30],exp:1.1},bloom:{amt:.45,th:1},grade:{split:.45,warm:.55,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.4,cool:.3},flash:'#ffe2b0',noHookFlash:true};
DIRECT={antic:true,eye:1};
ENVOPT={particles:'leaves',birds:6,wind:1.1,clouds:false};
TOWN.forEach(o=>o.visible=false);
makeGround({kind:'grass',amp:1,hill:12,pads:[[0,0,30]],tufts:0,rocks:0,seed:34});
const canvasTex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');draw(g);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t};
// ================= SURABAYA naval base (harbour world below the land, SY) =================
const SY=-200;const sea=makeSea({pos:V(0,SY,0),color:'#2f6478'});
const QY=SY+1.6,conc=new THREE.MeshStandardMaterial({map:rep(TX.plaster,20,3),color:'#9a958a',roughness:.95});
{const q=mesh(new THREE.BoxGeometry(200,3.6,30).translate(0,-.2,0),conc);q.position.set(0,SY,26);scene.add(q)}
[[-40,34],[-12,35],[16,34],[44,35]].forEach(([x,z],i)=>{const b=formaActor('fasad-kolonial',{seed:340+i,lit:.15,tint:'#ffffff'});b.position.set(x,QY,z);b.rotation.y=Math.PI;b.scale.setScalar(.9);scene.add(b)});
[[-56,30],[-26,30],[2,30],[30,30],[58,30]].forEach(([x,z],i)=>{const p=PK.palm(9+i%3);p.position.set(x,QY,z);scene.add(p)});
for(let i=0;i<16;i++){const b=mesh(new THREE.CylinderGeometry(.2,.24,.9,8).translate(0,.45,0),new THREE.MeshStandardMaterial({color:'#2a2a2a'}));b.position.set(-75+i*10,QY,11.6);scene.add(b)}
const flagP=mesh(new THREE.CylinderGeometry(.08,.1,10,8).translate(0,5,0),new THREE.MeshStandardMaterial({color:'#e8e4d8'}));flagP.position.set(-4,QY,24);scene.add(flagP);const merah=PK.flag('id',2.4,1.6);scene.add(merah);
// 12 Whiskey boats moored side by side (bows toward the sea, -z)
const SUBS=[...Array(12)].map((_,i)=>{const s=PK.whiskey();s.rotation.y=Math.PI/2;s.position.set(-66+i*12,SY+.2,-28);scene.add(s);return s});
const NOWS=[...Array(4)].map((_,i)=>{const s=PK.whiskey({hull:'#24292e'});s.scale.set(.85,.95,.95);s.rotation.y=Math.PI/2;s.position.set(-18+i*12,SY+.2,-28);s.visible=false;scene.add(s);return s});
const torp=PK.torpedo();torp.scale.setScalar(1.6);scene.add(torp);
const crate=new THREE.Group();barang('peti-besar',{parent:crate,seed:341});{const lab=mesh(new THREE.PlaneGeometry(1.1,.4),new THREE.MeshBasicMaterial({map:canvasTex(440,160,g=>{g.fillStyle='#efe6cc';g.fillRect(0,0,440,160);g.fillStyle='#1b1519';g.font='900 54px Poppins';g.textAlign='center';g.fillText('SUKU CADANG',220,100)}),toneMapped:false}),false,false);lab.position.set(0,.45,.42);crate.add(lab)}
crate.position.set(8,QY,14);scene.add(crate);
// Trikora coast at night (TK): dark jungle hills on the horizon
const TK=V(0,SY,-320);[[-60,0,40,18],[-10,-10,55,24],[50,0,45,20],[100,-6,40,16]].forEach(([x,z,r,h])=>{const m=mesh(new THREE.SphereGeometry(r,24,12,0,Math.PI*2,0,Math.PI/2),new THREE.MeshStandardMaterial({color:'#1f3a2a',roughness:1}));m.scale.y=h/r;m.position.set(TK.x+x,SY,TK.z+z);scene.add(m)});
const peri=mesh(new THREE.CylinderGeometry(.18,.18,3,10).translate(0,1.5,0),new THREE.MeshStandardMaterial({color:'#2a2c2e'}));scene.add(peri);
const ring=mesh(new THREE.RingGeometry(.11,1.2,64),new THREE.MeshBasicMaterial({color:'#000',toneMapped:false}),false,false);ring.layers.set(L_CARD);ring.renderOrder=20;scene.add(ring);
const cross=new THREE.Group();[[0,0,.004,.5],[0,0,.5,.004]].forEach(([x,y,w,h])=>{const m=mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:'#101010',toneMapped:false}),false,false);m.layers.set(L_CARD);m.renderOrder=21;cross.add(m)});scene.add(cross);
// surface fleet for 'terbesar' (generic warships)
const SHIPS=[0,1,2].map(i=>{const w=PK.warship({kind:'frigate',scale:1});w.position.set(-40+i*40,SY,-80-i*10);w.rotation.y=Math.PI/2;w.visible=false;scene.add(w);return w});
// Opa on the quay + display desk
const OP=V(2.7,QY,18),DT=V(3.65,QY,16.9),HTOP=QY+.795;const dsk=PK.desk();dsk.position.copy(DT);scene.add(dsk);
const mapG=new THREE.Group();mapG.position.set(DT.x+.1,HTOP,DT.z);scene.add(mapG);
{const tx=canvasTex(900,560,g=>{g.fillStyle='#3a6f8a';g.fillRect(0,0,900,560);g.fillStyle='#b9ad7a';g.strokeStyle='#1b1519';g.lineWidth=3;const blob=pts=>{g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();g.stroke()};
  blob([[120,20],[260,30],[300,120],[240,200],[180,160],[140,90]]);blob([[300,60],[360,40],[420,120],[380,200],[320,170]]);blob([[200,230],[300,260],[260,300],[180,280]]);blob([[600,40],[700,20],[740,120],[660,200],[600,140]]);
  blob([[90,300],[200,360],[230,420],[150,430],[70,370]]);blob([[260,420],[460,440],[470,470],[260,460]]);blob([[420,280],[520,250],[560,330],[470,380],[430,340]]);blob([[540,380],[600,350],[620,420],[560,440]]);blob([[700,330],[860,320],[890,420],[760,450],[690,400]]);
  g.fillStyle='#1b1519';g.font='900 34px Poppins';g.textAlign='center';g.fillText('INDONESIA',480,520);g.font='700 22px Poppins';g.fillText('TETANGGA',300,180)});
  mapG.add(mesh(new THREE.BoxGeometry(1.2,.012,.75).translate(0,.006,0),[0,1,2,3,4,5].map(i=>i===2?new THREE.MeshStandardMaterial({map:tx,roughness:.85}):new THREE.MeshStandardMaterial({color:'#5a4a36'}))))}
const MICON=[...Array(12)].map((_,i)=>{const m=mesh(new THREE.CapsuleGeometry(.008,.05,4,8).rotateZ(Math.PI/2),new THREE.MeshStandardMaterial({color:'#e8e4d8',roughness:.4}),false,false);m.position.set(-.18+(i%6)*.07,.03,.2+Math.floor(i/6)*.05);mapG.add(m);return m});
const mkMoto=()=>{const g=new THREE.Group(),red=new THREE.MeshStandardMaterial({color:'#c0302f',roughness:.35,metalness:.3}),blk=new THREE.MeshStandardMaterial({color:'#1b1b1b',roughness:.6});g.add(mesh(new THREE.BoxGeometry(.1,.03,.03).translate(0,.05,0),red));g.add(mesh(new THREE.SphereGeometry(.025,10,8).scale(1.4,.8,.9).translate(.01,.07,0),red));
  const W=[[.05,.025],[-.05,.025]].map(([x,y])=>{const w=mesh(new THREE.TorusGeometry(.022,.007,6,16).translate(0,0,0),blk);w.position.set(x,y,0);g.add(w);return w});g.userData.W=W;return g};
const MOTO=[...Array(12)].map((_,i)=>{const m=mkMoto();m.position.set(DT.x-.35+(i%6)*.13,HTOP,DT.z-.08+Math.floor(i/6)*.16);m.visible=false;scene.add(m);return m});
const sign=mesh(new THREE.BoxGeometry(.32,.12,.01),[0,1,2,3,4,5].map(i=>i===4?new THREE.MeshBasicMaterial({map:canvasTex(320,120,g=>{g.fillStyle='#c0302f';g.fillRect(0,0,320,120);g.fillStyle='#fff';g.font='900 46px Poppins';g.textAlign='center';g.fillText('BENGKEL',160,52);g.fillText('TUTUP',160,104)}),toneMapped:false}):new THREE.MeshStandardMaterial({color:'#7a1f1a'})));sign.position.set(DT.x+.5,HTOP+.1,DT.z-.25);scene.add(sign);
// people
const rowSrc=char3D('alri',1.76);redraw(rowSrc,{expr:'proud',look:1});rowSrc.visible=false;const ROW=twins(rowSrc,37),DECKY=SY+2.75;ROW.forEach(m=>m.visible=false);
const crew=[...Array(8)].map(()=>{const c=char3D('alri',1.76);scene.add(c);return c}),work=[...Array(3)].map(()=>{const c=char3D('worker',1.76);scene.add(c);return c});
const FX=fxPool(40);
Object.assign(Y,{y59:makeYear('1959'),y65:makeYear('1965'),n4:makeYear('4'),cnt:makeYear('12')}); /* [934] layar bersih: 10 teks -> 4 */
//@@STORY
MUSIC_MODE='march';PRESET_B='golden';
const PROPER=new Set(['indonesia','asia','tenggara','surabaya','uni','soviet','cakra','nanggala','kelas','wiski','irian','barat','operasi','trikora']);
const FIX={'cakra':'Tjakra','wiski':'Whiskey','wiski,':'Whiskey,'};
const t_hookEnd=A('pernah');
/* EXPOSURE SHEET (DIRECT) — id | Aksi | Suara | Kamera | Subjek (titik terang) | Momen puncak
   h1     | crane di atas 12 kapal selam berjajar di Surabaya, "12" | ombak + timpani + klakson | crane turun | barisan kapal | "dua belas"
   h2     | Opa + peta: 12 ikon kapal di Indonesia, tetangga kosong, "12 VS 0" | pop + timpani | hostCam + kartu | papan | "nol"
   y59    | dua kapal datang ke dermaga, nama muncul | mesin + klakson + pop ×2 | wide dermaga | kapal | "Nanggala"
   q      | Opa: terus? | pop | Opa | Opa | "terus"
   grow   | kapal bertambah satu per satu sampai 12 | klakson pendek beruntun | crane | penghitung | "dua belas"
   spec   | close-up lambung, torpedo dimuat, "76 M" | derek + dentang | rendah di dermaga | torpedo | "torpedo"
   trikora| malam, kapal selam mengintai pantai, "OPERASI TRIKORA" | ombak malam + sonar | permukaan air | periskop | "Trikora"
   spy    | pandangan periskop: lingkaran + garis silang ke pantai | ping sonar | POV | pantai | "lawan"
   fleet  | armada lengkap + kapal permukaan, "TERBESAR…" | timpani + mars | crane tinggi | armada | "terbesar"
   sad    | Opa sedih: sayangnya | detak | Opa | Opa | "situ"
   y65    | 1965: peti SUKU CADANG kosong di dermaga, laut kosong | angin + kayu | close-up | peti | "berhenti"
   cann   | pekerja membongkar periskop dari satu kapal untuk kapal lain | kunci + derit | medium | bagian kapal | "nambal"
   retire | kapal satu per satu meredup/pensiun | denting pelan beruntun | crane | barisan | "pensiun"
   game1  | Opa + 12 motor mainan di meja | pop | XCAM | motor | "motor"
   game2  | papan BENGKEL TUTUP jatuh | dentum | close-up | papan | "tutup"
   game3  | satu motor dicopot rodanya untuk motor lain | klik + derit | close-up | roda | "dikanibal"
   now    | sekarang: 4 kapal selam modern, "4" | klakson | crane | angka | "empat"
   final1 | Opa: dulu 12 vs 0 | pop + timpani | hostCam + kartu | Opa | "nol"
   final2 | LOOP: crane di atas dermaga (= frame pertama), 4 kapal bergerak keluar → mengejar | mesin + mars | crane turun | kapal | akhir = awal */
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "Tahun enam puluhan, Indonesia punya" → 'indonesia' = SUBS | flash-forward | waves,horn |  | SUBS | 1.26s
// h1b | "dua belas kapal selam." → 'kapal' = Y.cnt | glide | timpani | P3([-10,SY+18,8],[-6,SY+14,4],sp) fov46 | Y.cnt | 2.77s
// h2 | "Tetangganya di Asia Tenggara? Nol." → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// y59 | "Pernah dulu, tahun 1959," → '1959' = Y.y59 | cerita | engineProp,timpani | P3([-14,SY+9,12],[-18,SY+8,9],sp) fov46 | Y.y59 | 7.66s
// sby | "di Surabaya." → 'surabaya' = merah,flagP | cerita | - | P3([6,QY+3,6],[4,QY+3.2,7.5],sp) fov46 | merah,flagP | 9.29s
// y59b | "Dua kapal selam dari Uni Soviet datang:" → 'kapal' = SUBS[0],SUBS[1] | cerita | - | P3([-14,SY+9,12],[-18,SY+8,9],sp) fov46 | SUBS[0],SUBS[1] | 10.40s
// names | "Cakra dan Nanggala." → 'cakra' = SUBS[0],SUBS[1] | cerita | pop,horn | P3([-48,SY+6,-6],[-50,SY+6,-8],sp) fov40 | SUBS[0],SUBS[1] | 12.84s
// q | "Terus?" → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// grow | "Dalam tiga tahun, jumlahnya jadi dua belas." → 'belas' = SUBS | cerita | timpani |  | SUBS | 17.28s
// spec | "Kelas Wiski, panjangnya tujuh puluh enam mete…" → 'wiski' = SUBS[5] | cerita | crank | P3([-5,QY+1.2,10],[-4,QY+1.3,9],sp) fov46 | SUBS[5] | 18.34s
// torp | "bawa torpedo." → 'torpedo' = torp | glide | - | A('bawa'))/1.2)),T=V(-6,QY+lerp(2.4,.6,k),lerp(6 fov40 | torp | 21.26s
// irian | "Pas urusan Irian Barat memanas," → 'irian' = mapG | cerita | waves,ping | V(DT.x+.25,HTOP+.02,DT.z) fov36 | mapG | 22.72s
// trikora | "kapal-kapal ini ikut dikerahkan di" → 'dikerahkan' = ()=>[[peri.position.x-1… | cerita | - | P3([16,SY+1.2,-200],[14,SY+1.3,-204],sp) fov46 | ()=>[[peri.position.x-1… | 25.18s
// trik2 | "Operasi Trikora..." → 'trikora' = ()=>[[peri.position.x-1… | glide | timpani | P3([10,SY+3,-214],[9,SY+3,-216],sp) fov28 | ()=>[[peri.position.x-1… | 26.43s
// spy | "buat ngintai daerah lawan." → 'ngintai' = ()=>[[-60,SY,-330],[100… | cerita | ping | V(0,SY+3.2,-230) fov30 | ()=>[[-60,SY,-330],[100… | 27.78s
// fleet | "Waktu itu, angkatan laut kita" → 'angkatan' = SHIPS | cerita | horn,timpani | P3([70,SY+30,50],[60,SY+26,42],sp) fov52 | SHIPS | 30.10s
// fleet2 | "disebut yang terbesar di Asia Tenggara." → 'terbesar' = SHIPS | glide | cheer | P3([-110,SY+12,-30],[-104,SY+12,-34],sp) fov40 | SHIPS | 31.96s
// sad | "Sayangnya... ceritanya gak berhenti di situ." → Opa | opa | heartbeat | HOSTCAM (Opa) | Opa | -
// y65 | "Abis 1965," → '1965' = Y.y65 | cerita | wind,timpani | P3([10.5,QY+1.3,17.2],[10,QY+1.2,16.6],sp) fov38 | Y.y65 | 37.44s
// y65b | "hubungan sama Soviet memburuk." → 'memburuk' = crew[0] | glide | - | O(V(10,QY,15.4),[1.2,1.6,2.4],[1.0,1.6,2.1],[0,1 fov38 | crew[0] | 40.06s
// parts | "Suku cadangnya berhenti dikirim." → 'suku' = crate | cerita | creak,thud | O(V(8,QY,14),[1.6,1.4,2.2],[1.4,1.3,1.9],[0,.6,0 fov38 | crate | 40.90s
// cann | "Akhirnya, kapal yang satu dibongkar" → 'dibongkar' = SUBS.slice(0,4 | cerita | crank,clang | P3([-26,SY+9,-12],[-24,SY+8.6,-13],sp) fov44 | SUBS.slice(0,4 | 44.65s
// cann2 | "buat nambal kapal yang lain." → 'nambal' = work | glide | creak | P3([-26,SY+6,-10],[-27,SY+6,-11],sp) fov40 | work | 45.49s
// retire | "Satu per satu, armadanya pensiun." → 'pensiun' = SUBS | cerita | - | P3([0,SY+46,34],[0,SY+40,28],sp) fov50 | SUBS | 48.78s
// game1 | "Bayangin deh, punya dua belas motor..." → Opa | opa | pop | XC() | Opa | -
// game2 | "tapi bengkel resminya tutup." → 'bengkel' = sign,MOTO | cerita | - |  | sign,MOTO | 52.73s
// game3 | "Ya udah, yang satu dikanibal buat yang lain." → 'dikanibal' = MOTO[0] | cerita | - | V(DT.x+.1,HTOP+.06,DT.z) fov36 | MOTO[0] | 55.66s
// now | "Sekarang kita punya berapa?" → 'berapa' = NOWS | cerita | horn | P3([24,SY+22,30],[18,SY+18,24],sp) fov46 | NOWS | 58.63s
// now2 | "Empat." → 'empat' = Y.n4 | glide | - | P3([0,SY+12,-6],[0,SY+12.5,-9],sp) fov40 | Y.n4 | 59.38s
// final1 | "Dulu dua belas lawan nol." → Opa | opa | pop,timpani | HOSTCAM (Opa) | Opa | -
// final2 | "Sekarang... kita lagi ngejar ketinggalan." | cerita | engineProp,horn | P3([-40,SY+42,40],[-30,SY+20,30],sp) fov48 | - | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[[0,'h1'],[A('dua',1),'h1b'],[A('tetangganya'),'h2'],[A('pernah'),'y59'],[A('di',2),'sby'],[A('dua',2),'y59b'],[A('cakra'),'names'],[A('terus'),'q'],
  [A('dalam'),'grow'],[A('kelas'),'spec'],[A('bawa'),'torp'],[A('pas'),'irian'],[A('kapal-kapal'),'trikora'],[A('operasi'),'trik2'],[A('buat',1),'spy'],[A('waktu'),'fleet'],[A('disebut'),'fleet2'],
  [A('sayangnya'),'sad'],[A('abis'),'y65'],[A('hubungan'),'y65b'],[A('suku'),'parts'],[A('akhirnya'),'cann'],[A('buat',2),'cann2'],[A('satu',2),'retire'],
  [A('bayangin'),'game1'],[A('tapi'),'game2'],[A('ya'),'game3'],[A('sekarang',1),'now'],[A('empat'),'now2'],[A('dulu',2),'final1'],[A('sekarang',2),'final2'],[END+5,'end']];
// [934] sub-shot → set asal
const BASE={h1b:'h1',y59b:'y59',names:'y59',torp:'spec',trik2:'trikora',fleet2:'fleet',y65b:'y65',parts:'y65',cann2:'cann',now2:'now'},B=id=>BASE[id]||id;
const HOST_SHOTS=['h2','q','sad','game1','final1'];
const FLASH_FWD=['h1']; // hook = puncak cerita: 12 kapal selam berjajar di Surabaya (1962), lalu mundur ke 1959
const GLIDE={h1b:.7,torp:.6,trik2:.6,fleet2:.8,y65b:.7,cann2:.7,now2:.5};
CAP_HIDE.push([A('tahun',2),A('1959',1,true)],[A('abis'),A('1965',1,true)]);
const DIPS=[[A('pernah'),'#0b0d14',.25],[A('abis'),'#0b0d14',.25]];
const IRIS=[[A('bayangin'),.5]];
const FLASHES=[];
const T_NOL=A('nol',1),T_TOR=A('torpedo'),T_TUTUP=A('tutup'),T_KAN=A('dikanibal'),T_E=A('empat');
const IMPACTS=[[A('dua',1),.05],[T_NOL,.05],[A('1959'),.04],[A('nanggala'),.04],[A('belas',2),.05],[T_TOR,.04],[A('trikora'),.05],[A('terbesar'),.05],[A('1965'),.04],[A('pensiun'),.04],[T_TUTUP,.06],[T_KAN,.04],[T_E,.06],[A('nol',2),.05]];
const ON12=t=>Math.round(clamp((t-A('dalam'))/(A('belas',2)-A('dalam')))*10)+2;
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'golden',creep:.002,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};
  const OPC=(card)=>{O(OP,[card?1.2:.5,1.8,5.4],[card?1.1:.45,1.78,5.0],[card?.8:.15,2.0,-.6]);r.fov=40;r.dof=.35;r.focus=OP.clone().add(V(0,1.6,0))};
  const XC=()=>{r.pos=P3([3.05,QY+1.8,21.9],[3.05,QY+1.78,21.5],sp);r.look=V(3.05,QY+1.55,17.2);r.fov=40;r.focus=V(DT.x+.1,QY+1,DT.z);r.fstop=2.4;r.eye=V(DT.x+.05,HTOP+.05,DT.z)};
  switch(B(s.id)){
    case 'h1': case 'final2': r.pos=P3([-40,SY+42,40],[-30,SY+20,30],sp);r.look=V(0,SY+2,-30);r.fov=48;r.creep=0;r.roll=s.id==='h1'?-4:0;break;
    case 'y59': r.pos=P3([-14,SY+9,12],[-18,SY+8,9],sp);r.look=V(-60,SY+3,-40);r.fov=46;r.creep=0;break;
    case 'grow': case 'retire': r.pos=P3([0,SY+46,34],[0,SY+40,28],sp);r.look=V(0,SY,-32);r.fov=50;r.creep=0;break;
    case 'fleet': r.pos=P3([70,SY+30,50],[60,SY+26,42],sp);r.look=V(0,SY,-50);r.fov=52;r.creep=0;break;
    case 'now': r.pos=P3([24,SY+22,30],[18,SY+18,24],sp);r.look=V(0,SY+2,-30);r.fov=46;r.creep=0;break;
    case 'spec': r.pos=P3([-5,QY+1.2,10],[-4,QY+1.3,9],sp);r.look=V(-6,SY+3,-14);r.fov=46;r.creep=0;r.eye=torp.position.clone();break;
    case 'trikora': r.pos=P3([16,SY+1.2,-200],[14,SY+1.3,-204],sp);r.look=V(0,SY+3,-240);r.pb='night';r.fill=1.0;r.fov=46;r.creep=0;r.eye=V(0,SY+2,-232);break;
    case 'spy': r.pos=V(0,SY+3.2,-230);r.look=V(0,SY+6,-320);r.pb='night';r.fill=1.8;r.fov=30;r.creep=.001;break;
    case 'y65': r.pos=P3([10.5,QY+1.3,17.2],[10,QY+1.2,16.6],sp);r.look=V(8,QY+.4,14);r.pb='dusk';r.fill=1.3;r.fov=38;r.focus=V(8,QY+.5,14);r.eye=r.focus;break;
    case 'cann': r.pos=P3([-26,SY+9,-12],[-24,SY+8.6,-13],sp);r.look=V(-30,SY+7,-28);r.pb='dusk';r.fill=1.3;r.fov=44;r.creep=0;break;
    case 'game1': XC();break;
    case 'game2': case 'game3': {const L=V(DT.x+.1,HTOP+.06,DT.z);r.pos=P3([DT.x+.15,HTOP+.38,DT.z+.85],[DT.x+.12,HTOP+.32,DT.z+.72],sp);r.look=L;r.fov=36;r.focus=L;r.fstop=2.4;r.eye=s.id==='game2'?V(DT.x+.5,HTOP+.1,DT.z-.25):V(DT.x-.35,HTOP+.05,DT.z-.08)}break;
    default: OPC(['h2','final1'].includes(s.id));r.pb=s.id==='sad'?'dusk':'golden';
  }
  switch(s.id){ // [934] sudut kamera sub-shot
    case 'h1b': r.pos=P3([-10,SY+18,8],[-6,SY+14,4],sp);r.look=V(0,SY+2,-28);r.fov=46;r.creep=0;break;
    case 'sby': r.pos=P3([6,QY+3,6],[4,QY+3.2,7.5],sp);r.look=V(-5,QY+7,25);r.fov=46;r.creep=0;break;
    case 'names': r.pos=P3([-48,SY+6,-6],[-50,SY+6,-8],sp);r.look=V(-60,SY+2,-28);r.fov=40;r.creep=0;break;
    case 'spec': {const k=smoother(sp);r.pos=P3([3,SY+7,12],[14,SY+24,24],k);r.look=P3([-5.5,SY+3,-6],[-6,SY+2,-27],k);r.fov=42;r.creep=0;r.noBokeh=1}break;
    case 'irian': {const L=V(DT.x+.25,HTOP+.02,DT.z);r.pos=P3([L.x+.05,L.y+.45,L.z+.75],[L.x+.04,L.y+.4,L.z+.62],sp);r.look=L;r.fov=36;r.focus=L;r.fstop=2.4}break;
    case 'trik2': r.pos=P3([10,SY+3,-214],[9,SY+3,-216],sp);r.look=V(0,SY+1.2,-229);r.pb='night';r.fill=1.4;r.fov=28;r.creep=0;break;
    case 'fleet2': r.pos=P3([-110,SY+12,-30],[-104,SY+12,-34],sp);r.look=V(0,SY+4,-90);r.fov=40;r.creep=0;break;
    case 'y65b': O(V(10,QY,15.4),[1.2,1.6,2.4],[1.0,1.6,2.1],[0,1.5,0]);r.pb='dusk';r.fill=1.3;r.fov=38;break;
    case 'parts': O(V(8,QY,14),[1.6,1.4,2.2],[1.4,1.3,1.9],[0,.6,0]);r.pb='dusk';r.fill=1.3;r.fov=38;break;
    case 'cann2': r.pos=P3([-26,SY+6,-10],[-27,SY+6,-11],sp);r.look=V(-31,SY+4.6,-19.5);r.pb='dusk';r.fill=1.3;r.fov=40;r.creep=0;break;
    case 'torp': {const k=smoother(clamp((t-A('bawa'))/1.2)),T=V(-6,QY+lerp(2.4,.6,k),lerp(6,-8,k));r.pos=T.clone().add(V(9,2.4,7));r.look=T;r.fov=40;r.fill=1.9;r.creep=0}break;
    case 'game3': {const L=V(DT.x-.3,HTOP+.06,DT.z-.04);r.pos=P3([DT.x-.2,HTOP+.38,DT.z+.75],[DT.x-.22,HTOP+.33,DT.z+.62],sp);r.look=L;r.fov=38;r.focus=L;r.fstop=2.4}break;
    case 'trikora': r.pos=P3([8,SY+2,-215],[7,SY+2,-217],sp);r.look=V(0,SY+1.5,-230);r.pb='night';r.fill=1.0;r.fov=34;r.creep=0;break;
    case 'now2': r.pos=P3([0,SY+12,-6],[0,SY+12.5,-9],sp);r.look=V(0,SY+13,-30);r.fov=40;r.creep=0;break;
  }
  r.pos.add(CAM.hand(t,r.pos,r.look,.003,s.i));
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}

// Narasi → Layar (STANDAR 001)
const SUBJ={
  h1:{say:'indonesia',at:subjBox(...SUBS)}, h1b:{say:'kapal',at:subjBox(Y.cnt)}, y59:{say:'1959',at:subjBox(Y.y59)}, sby:{say:'surabaya',at:subjBox(merah,flagP)},
  y59b:{say:'kapal',n:2,at:subjBox(SUBS[0],SUBS[1])}, names:{say:'cakra',at:subjBox(SUBS[0],SUBS[1])}, grow:{say:'belas',n:2,at:subjBox(...SUBS)},
  spec:{say:'wiski',at:subjBox(SUBS[5])}, torp:{say:'torpedo',at:subjBox(torp)}, irian:{say:'irian',at:subjBox(mapG)},
  trikora:{say:'dikerahkan',at:()=>[[peri.position.x-1.6,SY,peri.position.z-1],[peri.position.x+1.6,SY+3.2,peri.position.z+3.4]]}, trik2:{say:'trikora',at:()=>[[peri.position.x-1.6,SY,peri.position.z-1],[peri.position.x+1.6,SY+3.2,peri.position.z+3.4]]}, spy:{say:'ngintai',at:()=>[[-60,SY,-330],[100,SY+24,-310]]},
  fleet:{say:'angkatan',at:subjBox(...SHIPS)}, fleet2:{say:'terbesar',at:subjBox(...SHIPS)},
  y65:{say:'1965',at:subjBox(Y.y65)}, y65b:{say:'memburuk',at:subjBox(crew[0])}, parts:{say:'suku',at:subjBox(crate)},
  cann:{say:'dibongkar',at:subjBox(...SUBS.slice(0,4))}, cann2:{say:'nambal',at:subjBox(...work)}, retire:{say:'pensiun',at:subjBox(...SUBS)},
  game2:{say:'bengkel',at:subjBox(sign,...MOTO)}, game3:{say:'dikanibal',at:subjBox(MOTO[0])}, now:{say:'berapa',at:subjBox(...NOWS)}, now2:{say:'empat',at:subjBox(Y.n4)},
};
// QA_OK — ditinjau 6 Des 2026 (contact sheet + frame CAM): temuan qa-clip ini sengaja/positif palsu.
//   PROP/CHAR = kotak-batas grup yang bertumpuk (deret kendaraan, bangunan latar, benda di dalam tenda/ruang, benda parkir di y −200)
//   CAM = kamera di dalam kotak-batas grup besar (interior sengaja: tenda, kabin, terowongan; atau grup latar), frame dicek bersih
//   EDGE = figuran di tepi frame pada shot rapat, bukan subjek
const QA_OK={'*':["PROP Mesh@-10,-200,-330 × Mesh@50,-200,-320", "PROP Mesh@-60,-200,-320 × Mesh@-10,-200,-330", "PROP Mesh@50,-200,-320 × Mesh@100,-200,-326", "PROP whiskey@-42,-200,-28 × warship@-40,-200,-80", "PROP whiskey@-6,-200,-28 × warship@0,-200,-90", "PROP whiskey@0,-204,-232 × Mesh@-0,-199,-230", "PROP whiskey@0,-204,-232 × Mesh@0,-199,-230", "PROP whiskey@42,-200,-28 × warship@40,-200,-100", "PROP whiskey@6,-200,-28 × warship@0,-200,-90"],
  cann2:["EDGE char:worker"],
  y65:["EDGE char:alri"]};
// LIGHT_FIX — cahaya terbaca per shot (tools/qa-light.mjs --fix): key = lampu lembut dari kamera, exp = pengali eksposur
const LIGHT_FIX={names:{key:0.8,exp:1},torp:{key:3.6,exp:1.3},trikora:{key:6,exp:1.6},trik2:{key:6,exp:1.6},spy:{key:3.6,exp:1.3},y65:{key:3.6,exp:1.3},cann:{key:0.8,exp:1},cann2:{key:3.6,exp:1.3},now2:{exp:0.8}};
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.waves(w,3,.7);S.horn(w+.3,1.4,.5)}],[A('dua',1),(S,w)=>S.timpani(w)],[A('tetangganya'),(S,w)=>S.pop(w)],[T_NOL,(S,w)=>{S.thud(w,.6);S.timpani(w+.05)}],
  [A('pernah'),(S,w)=>S.engineProp(w+.3,3,.5)],[A('1959'),(S,w)=>S.timpani(w)],[A('cakra'),(S,w)=>S.pop(w)],[A('nanggala'),(S,w)=>{S.pop(w);S.horn(w+.4,1,.5)}],[A('terus'),(S,w)=>S.pop(w)],
  ...[...Array(10)].map((_,i)=>[A('dalam')+i*(A('belas',2)-A('dalam'))/10,(S,w)=>S.horn(w,.25,.25)]),[A('belas',2),(S,w)=>S.timpani(w)],
  [A('kelas'),(S,w)=>S.crank(w,4,.6)],[T_TOR,(S,w)=>{S.clang(w,420,.5);S.thud(w+.1,.4)}],[A('pas'),(S,w)=>{S.waves(w,3,.4);S.ping(w+.8)}],[A('trikora'),(S,w)=>S.timpani(w)],[A('buat',1),(S,w)=>{S.ping(w);S.ping(w+1.2)}],
  [A('waktu'),(S,w)=>{S.horn(w,1.6,.5);S.timpani(w+1)}],[A('terbesar'),(S,w)=>S.cheer(w,1.6,.4)],[A('sayangnya'),(S,w)=>S.heartbeat(w,3,.5)],
  [A('abis'),(S,w)=>{S.wind(w,4,.5);S.timpani(w+.3)}],[A('berhenti',2),(S,w)=>{S.creak(w,.8);S.thud(w+.3,.3)}],[A('akhirnya'),(S,w)=>{S.crank(w,5,.6);S.clang(w+1.2,600,.3)}],[A('nambal'),(S,w)=>S.creak(w,1)],
  ...[...Array(8)].map((_,i)=>[A('satu',2)+.2+i*.2,(S,w)=>S.clang(w,280,.15)]),[A('bayangin'),(S,w)=>S.pop(w)],[T_TUTUP-.25,(S,w)=>S.whoosh(w)],[T_TUTUP,(S,w)=>S.thud(w,.6)],[T_KAN,(S,w)=>{S.click(w);S.creak(w+.2,.5);S.click(w+.6)}],
  [A('sekarang',1),(S,w)=>S.horn(w,1,.4)],[T_E,(S,w)=>S.timpani(w)],[A('dulu',2),(S,w)=>S.pop(w)],[A('nol',2),(S,w)=>S.timpani(w)],[A('sekarang',2),(S,w)=>{S.engineProp(w,2.4,.5);S.horn(w+.6,1,.4)}],
];
function ambience(t){const s=shotAt(t).id;return{engine:0,strain:0,beds:{sea:.45,harbor:['trikora','spy'].includes(s)?0:.35,gulls:['trikora','spy','sad'].includes(s)?0:.3,night:['trikora','spy'].includes(s)?.45:0,wind:['y65','cann','retire'].includes(s)?.5:.15}}}
//@@UPDATE
  const bid=B(sid);
  const shS=shotAt(t),ltS=t-shS.t0;FX.reset();
  [...crew,...work].forEach(c=>c.visible=false);
  sea.userData.waves(t,.5);merah.position.set(-4+.06,QY+7.8,24);merah.userData.wave(t);
  // which boats are at the quay
  {let n=12,ret=0;if(bid==='y59')n=2;else if(bid==='grow')n=ON12(t);else if(bid==='retire')ret=clamp((t-A('satu',2)-.2)/1.6)*12;else if(['now','final2'].includes(bid))n=0;
   const arrive=bid==='y59'?smoother(clamp((t-A('dua',2))/2.2)):1;
   SUBS.forEach((s,i)=>{const ord=i<2?i:i;s.visible=i<n&&!['trikora','spy'].includes(bid);s.position.z=-28-(bid==='y59'?(1-arrive)*60:0)-(bid==='grow'&&i===n-1?Math.max(0,(A('dalam')+(n-2)*(A('belas',2)-A('dalam'))/10+.5-t))*30:0);
     const rust=bid==='retire'?clamp(ret-i):(['cann'].includes(bid)?.3:0);s.position.y=SY+.2-rust*1.6;s.userData.spin(t*6)});
   NOWS.forEach((s,i)=>{s.visible=['now','final2'].includes(bid);if(s.visible){s.position.z=-28-(bid==='final2'?Math.max(0,t-A('sekarang',2)-.4)*5*(1+i*.15):0);s.userData.spin(t*8)}});
   SHIPS.forEach(w=>w.visible=bid==='fleet')}
  // night recon at Trikora: one boat at periscope depth
  {const on=['trikora','spy'].includes(bid);peri.visible=bid==='trikora';if(on){SUBS[0].visible=bid==='trikora';SUBS[0].position.set(0,SY-4.2,-232);SUBS[0].rotation.y=Math.PI/2;peri.position.set(0+Math.sin(t)*.2,SY+1.2,-229.2-(t-shS.t0)*.6);
    for(let i=0;i<5;i++){const ph=(t*.8+i*.2)%1;FX.puff(V(peri.position.x,SY+.1,peri.position.z+.4+ph*3),.3+ph*.6,.6*(1-ph),'#e8f2f6')}}else{SUBS[0].position.set(-66,SUBS[0].position.y,SUBS[0].position.z)}
   ring.visible=cross.visible=bid==='spy';if(bid==='spy'){const f=camera.getWorldDirection(V(0,0,0));ring.position.copy(camera.position).addScaledVector(f,.6);ring.quaternion.copy(camera.quaternion);cross.position.copy(ring.position).addScaledVector(f,-.001);cross.quaternion.copy(camera.quaternion)}}
  // torpedo being loaded
  torp.visible=bid==='spec';if(torp.visible){const k=smoother(clamp((t-A('bawa'))/1.2));torp.position.set(-6,QY+lerp(2.4,.6,k),lerp(6,-8,k));torp.rotation.set(0,Math.PI/2,0)}
  crate.visible=['y65','cann'].includes(bid);
  if(['y59','grow'].includes(bid))crew.forEach((c,i)=>putC(c,-30+i*7.5,12.8+(i%2),{expr:'proud',armR:[2.4,1.4],handR:'open',look:i%2?1:-1},t,QY));
  ROW.forEach((m,i)=>{const on=sid==='spec';m.visible=on&&t>=A('panjangnya')+i*.04;if(!m.visible)return;m.position.set(-6+1.35,DECKY,7-i*1.9);billboardY(m)});
  if(bid==='spec')crew.slice(0,3).forEach((c,i)=>putC(c,-8+i*2,7+(i%2),{expr:'focus',armL:[1.8,1],armR:[1.8,1],look:1},t,QY));
  if(bid==='y65')putC(crew[0],10,15.4,{expr:'sad',look:-1},t,QY);
  if(bid==='cann'){work.forEach((c,i)=>putC(c,-34+i*3,-19.5,{expr:'worried',armR:[2.6,1.4],armL:[2.6,1.4],handR:'fist',handL:'fist',look:i%2?1:-1},t,SY+3.4))}
  // display desk: map (hook) → motorbikes (game)
  mapG.visible=['h2','final1','irian'].includes(bid);MICON.forEach((m,i)=>m.visible=mapG.visible);
  {const on=['game1','game2','game3'].includes(bid);MOTO.forEach((m,i)=>{m.visible=on;m.rotation.z=0;m.userData.W.forEach(w=>{w.visible=true;w.position.y=.025})});sign.visible=on&&(bid!=='game1')&&t>T_TUTUP-.3;if(sign.visible){const k=clamp((t-T_TUTUP+.3)/.3);sign.position.y=HTOP+.1+(1-k*k)*.35;sign.rotation.z=(1-k)*.4}
   if(bid==='game3'){const k=smoother(clamp((t-T_KAN)/.6));MOTO[0].userData.W.forEach((w,j)=>{w.position.y=.025+Math.sin(k*Math.PI)*.12;w.position.x=(j?-.05:.05)+k*.13*(1)})}
   if(bid==='game3')MOTO[0].rotation.z=smoother(clamp((t-T_KAN-.4)/.3))*.25}
  
  pop3D(Y.cnt,t,A('dua',1),[0,SY+14,-30],6,0,bid==='h1');
  pop3D(Y.y59,t,A('1959'),[-52,SY+12,-40],5,0,bid==='y59');
  
  pop3D(Y.y65,t,A('1965'),[8,QY+2.2,13],.9,0,bid==='y65');pop3D(Y.n4,t,T_E,[0,SY+14,-30],6,0,bid==='now');
  const ST={h2:'proud',q:'open',sad:'sad',game1:'open',final1:t<A('sekarang',2)?'point':'proud'};
  hostDo(t,shS,HOST_SHOTS.includes(sid),ST[sid]||'point',false,[OP.x,OP.z,QY]);
