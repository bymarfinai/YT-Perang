// 034 — Twelve Whiskey-class submarines (Indonesia, 1959–1962): Southeast Asia's largest submarine fleet, then spare parts stopped. Tone: proud but honest.
// palet: biru Laut Jawa · abu baja kapal selam · putih seragam ALRI · merah-putih (bendera kecil di dermaga) · navy-merah Opa
//@@SET
CINE={light:{sun:1.6,hemi:.55,fill:.9,el:[12,30],exp:1.1},bloom:{amt:.45,th:1},grade:{split:.45,warm:.55,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.4,cool:.3},flash:'#ffe2b0',noHookFlash:true};
DIRECT={antic:true,eye:1};
ENVOPT={particles:'leaves',birds:6,wind:1.1,clouds:false};
TOWN.forEach(o=>o.visible=false);
makeGround({kind:'grass',amp:1,hill:12,pads:[[0,0,30]],tufts:500,rocks:10,seed:34});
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
const crew=[...Array(8)].map(()=>{const c=charCard('alri',1.76);scene.add(c);return c}),work=[...Array(3)].map(()=>{const c=charCard('worker',1.76);scene.add(c);return c});
const FX=fxPool(40);
Object.assign(Y,{n12:makeYear('12 VS 0'),y59:makeYear('1959'),cakra:makeYear('CAKRA'),nang:makeYear('NANGGALA'),m76:makeYear('76 M'),trik:makeYear('OPERASI TRIKORA'),big:makeYear('TERBESAR DI ASIA TENGGARA'),y65:makeYear('1965'),n4:makeYear('4'),cnt:makeYear('12')});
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
const S=[[0,'h1'],[A('tetangganya'),'h2'],[A('pernah'),'y59'],[A('terus'),'q'],[A('dalam'),'grow'],[A('kelas'),'spec'],[A('pas'),'trikora'],[A('buat',1),'spy'],[A('waktu'),'fleet'],[A('sayangnya'),'sad'],
  [A('abis'),'y65'],[A('akhirnya'),'cann'],[A('satu',2),'retire'],[A('bayangin'),'game1'],[A('tapi'),'game2'],[A('ya'),'game3'],[A('sekarang',1),'now'],[A('dulu',2),'final1'],[A('sekarang',2),'final2'],[END+5,'end']];
const HOST_SHOTS=['h2','q','sad','game1','final1'];
const GLIDE={};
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
  switch(s.id){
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
  r.pos.add(CAM.hand(t,r.pos,r.look,.003,s.i));
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}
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
  const shS=shotAt(t),ltS=t-shS.t0;FX.reset();
  [...crew,...work].forEach(c=>c.visible=false);
  sea.userData.waves(t,.5);merah.position.set(-4+.06,QY+7.8,24);merah.userData.wave(t);
  // which boats are at the quay
  {let n=12,ret=0;if(sid==='y59')n=2;else if(sid==='grow')n=ON12(t);else if(sid==='retire')ret=clamp((t-A('satu',2)-.2)/1.6)*12;else if(['now','final2'].includes(sid))n=0;
   const arrive=sid==='y59'?smoother(clamp((t-A('pernah')-.3)/2.4)):1;
   SUBS.forEach((s,i)=>{const ord=i<2?i:i;s.visible=i<n&&!['trikora','spy'].includes(sid);s.position.z=-28-(sid==='y59'?(1-arrive)*60:0)-(sid==='grow'&&i===n-1?Math.max(0,(A('dalam')+(n-2)*(A('belas',2)-A('dalam'))/10+.5-t))*30:0);
     const rust=sid==='retire'?clamp(ret-i):(['cann'].includes(sid)?.3:0);s.position.y=SY+.2-rust*1.6;s.userData.spin(t*6)});
   NOWS.forEach((s,i)=>{s.visible=['now','final2'].includes(sid);if(s.visible){s.position.z=-28-(sid==='final2'?Math.max(0,t-A('sekarang',2)-.4)*5*(1+i*.15):0);s.userData.spin(t*8)}});
   SHIPS.forEach(w=>w.visible=sid==='fleet')}
  // night recon at Trikora: one boat at periscope depth
  {const on=['trikora','spy'].includes(sid);peri.visible=sid==='trikora';if(on){SUBS[0].visible=sid==='trikora';SUBS[0].position.set(0,SY-4.2,-232);SUBS[0].rotation.y=Math.PI/2;peri.position.set(0+Math.sin(t)*.2,SY+1.2,-229.2-(t-shS.t0)*.6);
    for(let i=0;i<5;i++){const ph=(t*.8+i*.2)%1;FX.puff(V(peri.position.x,SY+.1,peri.position.z+.4+ph*3),.3+ph*.6,.6*(1-ph),'#e8f2f6')}}else{SUBS[0].position.set(-66,SUBS[0].position.y,SUBS[0].position.z)}
   ring.visible=cross.visible=sid==='spy';if(sid==='spy'){const f=camera.getWorldDirection(V(0,0,0));ring.position.copy(camera.position).addScaledVector(f,.6);ring.quaternion.copy(camera.quaternion);cross.position.copy(ring.position).addScaledVector(f,-.001);cross.quaternion.copy(camera.quaternion)}}
  // torpedo being loaded
  torp.visible=sid==='spec';if(torp.visible){const k=smoother(clamp((t-T_TOR+1.2)/1.2));torp.position.set(-6,QY+lerp(2.4,.6,k),lerp(6,-8,k));torp.rotation.set(0,Math.PI/2,0)}
  crate.visible=['y65','cann'].includes(sid);
  if(['y59','grow'].includes(sid))crew.forEach((c,i)=>putC(c,-30+i*7.5,12.8+(i%2),{expr:'proud',armR:[2.4,1.4],handR:'open',look:i%2?1:-1},t,QY));
  if(sid==='spec')crew.slice(0,3).forEach((c,i)=>putC(c,-8+i*2,7+(i%2),{expr:'focus',armL:[1.8,1],armR:[1.8,1],look:1},t,QY));
  if(sid==='y65')putC(crew[0],10,15.4,{expr:'sad',look:-1},t,QY);
  if(sid==='cann'){work.forEach((c,i)=>putC(c,-34+i*3,-19.5,{expr:'worried',armR:[2.6,1.4],armL:[2.6,1.4],handR:'fist',handL:'fist',look:i%2?1:-1},t,SY+3.4))}
  // display desk: map (hook) → motorbikes (game)
  mapG.visible=['h2','final1'].includes(sid);MICON.forEach((m,i)=>m.visible=mapG.visible);
  {const on=['game1','game2','game3'].includes(sid);MOTO.forEach((m,i)=>{m.visible=on;m.rotation.z=0;m.userData.W.forEach(w=>{w.visible=true;w.position.y=.025})});sign.visible=on&&(sid!=='game1')&&t>T_TUTUP-.3;if(sign.visible){const k=clamp((t-T_TUTUP+.3)/.3);sign.position.y=HTOP+.1+(1-k*k)*.35;sign.rotation.z=(1-k)*.4}
   if(sid==='game3'){const k=smoother(clamp((t-T_KAN)/.6));MOTO[0].userData.W.forEach((w,j)=>{w.position.y=.025+Math.sin(k*Math.PI)*.12;w.position.x=(j?-.05:.05)+k*.13*(1)})}
   if(sid==='game3')MOTO[0].rotation.z=smoother(clamp((t-T_KAN-.4)/.3))*.25}
  pop3D(Y.n12,t,sid==='h2'?A('nol',1)-.1:shS.t0,[OP.x+1.0,QY+2.5,OP.z-1.6],.8,0,['h2','final1'].includes(sid));
  pop3D(Y.cnt,t,A('dua',1),[0,SY+14,-30],6,0,sid==='h1');
  pop3D(Y.y59,t,A('1959'),[-52,SY+12,-40],5,0,sid==='y59');pop3D(Y.cakra,t,A('cakra'),[-66,SY+13,-28],3.5,0,sid==='y59');pop3D(Y.nang,t,A('nanggala'),[-54,SY+16,-28],3.5,0,sid==='y59');
  pop3D(Y.m76,t,A('meter'),[-6,SY+10,-24],3,0,sid==='spec');pop3D(Y.trik,t,A('trikora'),[0,SY+9,-250],5,0,sid==='trikora');pop3D(Y.big,t,A('terbesar'),[0,SY+18,-50],10,0,sid==='fleet');
  pop3D(Y.y65,t,A('1965'),[8,QY+2.2,13],.9,0,sid==='y65');pop3D(Y.n4,t,T_E,[0,SY+14,-30],6,0,sid==='now');
  const ST={h2:'proud',q:'open',sad:'sad',game1:'open',final1:t<A('sekarang',2)?'point':'proud'};
  hostDo(t,shS,HOST_SHOTS.includes(sid),ST[sid]||'point',false,[OP.x,OP.z,QY]);
