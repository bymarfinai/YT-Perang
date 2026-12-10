// 032 — The Daily Telegraph crossword (London, 1942): a puzzle contest that was a secret job interview for Bletchley Park. Tone: light, clever.
// palet: kertas koran krem · tinta hitam · bata London merah tua · hijau rumput Bletchley · navy-merah Opa
//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
CINE={light:{sun:1.5,hemi:.55,fill:.9,el:[12,28],exp:1.1},bloom:{amt:.4,th:1},grade:{split:.45,warm:.5,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.5,cool:.35},flash:'#ffe2b0',noHookFlash:true};
DIRECT={antic:true,eye:1};
ENVOPT={particles:'leaves',birds:6,wind:1,indoor:[[-110,0,10]],clouds:false};
TOWN.forEach(o=>o.visible=false);
makeGround({kind:'grass',amp:1,hill:12,pads:[[0,-6,40],[-110,0,18],[110,0,24],[0,-120,44]],tufts:1100,rocks:20,seed:32});
const fitText=(g,txt,max,size,font='900')=>{g.font=`${font} ${size}px Poppins, Arial`;const w=g.measureText(txt).width;if(w>max)g.font=`${font} ${Math.floor(size*max/w)}px Poppins, Arial`};
const canvasTex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');draw(g);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t};
// ================= LONDON street (Opa at origin) =================
{const rd=mesh(new THREE.PlaneGeometry(60,10).rotateX(-Math.PI/2),M(rep(TX.road,14,2),'#77736c'),false,true);rd.position.set(0,.03,-2);scene.add(rd)}
[[-14,-11],[-4,-11],[6,-11],[16,-11],[-24,-11]].forEach(([x,z],i)=>{const b=formaActor(i%2?'fasad-eropa':'fasad-eropa2',{seed:320+i,lit:.3,tint:['#c08070','#b8a898','#d0b090','#a87060','#c4b4a4'][i]});b.position.set(x,0,z);b.scale.setScalar(.8);scene.add(b)});
[[-9,-5],[11,-5]].forEach(([x,z])=>{const l=PK.streetLamp(4.2);l.position.set(x,0,z);scene.add(l)});
const kiosk=new THREE.Group();{const red=new THREE.MeshStandardMaterial({color:'#b8302a',roughness:.5}),gl=new THREE.MeshStandardMaterial({color:'#cfe2ea',roughness:.15,metalness:.1});kiosk.add(mesh(new THREE.BoxGeometry(1,2.5,1).translate(0,1.25,0),red));
  [0,1,2,3].forEach(i=>{const p=mesh(new THREE.PlaneGeometry(.7,1.4),gl,false,false);p.position.set(Math.sin(i*Math.PI/2)*.51,1.35,Math.cos(i*Math.PI/2)*.51);p.rotation.y=i*Math.PI/2;kiosk.add(p)});kiosk.add(mesh(new THREE.CylinderGeometry(.6,.6,.25,4,1).rotateY(Math.PI/4).translate(0,2.62,0),red))}
kiosk.position.set(-7.5,0,1.5);scene.add(kiosk);
const papers=new THREE.Group();{const pm=new THREE.MeshStandardMaterial({color:'#e8e2d2',roughness:.9});for(let i=0;i<4;i++)papers.add(mesh(new THREE.BoxGeometry(.5,.25,.38).translate(i*.55,.12,0),pm));papers.position.set(-6.2,0,2.2);scene.add(papers)}
// ================= Opa's desk (DT): the crossword, a stopwatch, a pencil, a RAHASIA folder =================
const DT=V(3.65,0,7.9),HTOP=.795;const dsk=PK.desk();dsk.position.copy(DT);scene.add(dsk);
const BLK=new Set();{const r=rng(320);for(let y=0;y<11;y++)for(let x=0;x<11;x++)if(r()<.17)BLK.add(y*11+x)}
const FILL=[];{const r=rng(321);for(let i=0;i<121;i++)FILL.push('ABCDEFGHIKLMNOPRSTUWEAIONRT'[(r()*27)|0])}
const cwc=document.createElement('canvas');cwc.width=cwc.height=640;const cwg=cwc.getContext('2d'),cwt=new THREE.CanvasTexture(cwc);cwt.colorSpace=THREE.SRGBColorSpace;let cwKey='';
function cwPaint(n,mode,wrong){const k=n+'|'+mode+'|'+wrong;if(k===cwKey)return;cwKey=k;const g=cwg;g.fillStyle='#ece5d1';g.fillRect(0,0,640,640);g.fillStyle='#1b1519';g.font='900 34px Georgia, serif';g.textAlign='center';g.fillText('TEKA-TEKI SILANG',320,44);
  const S=50,ox=45,oy=70;const r=rng(n*7+3);for(let y=0;y<11;y++)for(let x=0;x<11;x++){const i=y*11+x;if(BLK.has(i)){g.fillStyle='#1b1519';g.fillRect(ox+x*S,oy+y*S,S,S)}else{g.strokeStyle='#1b1519';g.lineWidth=2;g.strokeRect(ox+x*S,oy+y*S,S,S);
    if(i<n||mode==='code'){g.fillStyle=mode==='code'?'#2a4a8a':'#2a2a2a';g.font='700 32px "Courier New", monospace';g.fillText(mode==='code'?'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[(r()*26)|0]:FILL[i],ox+x*S+S/2,oy+y*S+S*.72)}}}
  if(wrong>=0){const x=wrong%11,y=Math.floor(wrong/11);g.strokeStyle='#c0302f';g.lineWidth=6;g.beginPath();g.arc(ox+x*S+S/2,oy+y*S+S/2,S*.62,0,7);g.stroke()}cwt.needsUpdate=true}
cwPaint(0,'',-1);
const cw=mesh(new THREE.PlaneGeometry(.44,.44).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:cwt,roughness:.9}),false,true);cw.position.set(DT.x+.15,HTOP+.004,DT.z+.04);cw.rotation.y=.08;scene.add(cw);
const pencil=new THREE.Group();{pencil.add(mesh(new THREE.CylinderGeometry(.006,.006,.17,6).rotateZ(Math.PI/2),new THREE.MeshStandardMaterial({color:'#e3bf55',roughness:.6})));pencil.add(mesh(new THREE.ConeGeometry(.006,.02,6).rotateZ(Math.PI/2).translate(-.095,0,0),new THREE.MeshStandardMaterial({color:'#d8c2a0'})))}
pencil.rotation.z=.5;scene.add(pencil);
const watch=new THREE.Group();{const ch=new THREE.MeshStandardMaterial({color:'#c8ccd0',metalness:.8,roughness:.25});watch.add(mesh(new THREE.CylinderGeometry(.06,.06,.02,28).rotateX(Math.PI/2),ch));
  watch.add(mesh(new THREE.CylinderGeometry(.052,.052,.022,28).rotateX(Math.PI/2),new THREE.MeshStandardMaterial({map:canvasTex(128,128,g=>{g.fillStyle='#f4efe2';g.fillRect(0,0,128,128);g.fillStyle='#1b1519';for(let i=0;i<60;i++){const a=i/60*Math.PI*2;g.fillRect(64+Math.cos(a)*56-1,64+Math.sin(a)*56-1,i%5?2:5,i%5?2:5)}g.fillStyle='#c0302f';g.font='900 18px Poppins';g.textAlign='center';g.fillText('12',64,30)}),roughness:.5})));
  watch.add(mesh(new THREE.CylinderGeometry(.008,.008,.02,10).translate(0,.07,0),ch));const hd=mesh(new THREE.BoxGeometry(.004,.045,.003).translate(0,.02,0),new THREE.MeshStandardMaterial({color:'#c0302f'}),false,false);hd.position.z=.013;watch.add(hd);watch.userData.hand=hd}
watch.position.set(DT.x+.5,HTOP+.07,DT.z-.18);watch.rotation.x=-.5;scene.add(watch);
const folder=mesh(new THREE.BoxGeometry(.3,.012,.4),[0,1,2,3,4,5].map(i=>i===2?new THREE.MeshStandardMaterial({map:canvasTex(300,400,g=>{g.fillStyle='#c9a86a';g.fillRect(0,0,300,400);g.strokeStyle='#c0302f';g.lineWidth=10;g.strokeRect(40,140,220,90);g.fillStyle='#c0302f';g.font='900 44px Poppins';g.textAlign='center';g.fillText('RAHASIA',150,202)}),roughness:.85}):new THREE.MeshStandardMaterial({color:'#b89658'})));
folder.position.set(DT.x-.3,HTOP+.006,DT.z+.02);folder.rotation.y=-.15;scene.add(folder);
const stampR=mesh(new THREE.PlaneGeometry(.26,.1).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:canvasTex(512,200,g=>{g.strokeStyle='#c0302f';g.lineWidth=14;g.strokeRect(10,10,492,180);g.fillStyle='#c0302f';g.textAlign='center';g.textBaseline='middle';g.font='900 110px Poppins';g.fillText('RAHASIA',256,104)}),transparent:true,toneMapped:false,depthWrite:false}),false,false);stampR.layers.set(L_CARD);stampR.position.set(DT.x+.15,HTOP+.008,DT.z+.04);stampR.rotation.y=.3;stampR.visible=false;scene.add(stampR);
// ================= NEWSROOM (NR): 25 desks, wall clock =================
const NR=V(-110,0,0);makeRoom({pos:NR,w:16,d:14,h:5,wall:'#d8cfb8',wains:'#4a3a2a',floor:'#6a5038',lampCol:'#fff0d0',kit:'mr-032-0'});
const DK=[];for(let r=0;r<5;r++)for(let c=0;c<5;c++){const x=NR.x-4.8+c*2.4,z=NR.z-4.2+r*2.1;const d=new THREE.Group(),wd=new THREE.MeshStandardMaterial({map:rep(TX.wood,1,1),color:'#7a5a3a'});d.add(mesh(new THREE.BoxGeometry(1.1,.05,.6).translate(0,.74,0),wd));[[-.5,-.25],[.5,-.25],[-.5,.25],[.5,.25]].forEach(([a,b])=>d.add(mesh(new THREE.BoxGeometry(.05,.72,.05).translate(a,.36,b),wd)));
  d.add(mesh(new THREE.PlaneGeometry(.3,.3).rotateX(-Math.PI/2).translate(0,.77,.05),new THREE.MeshStandardMaterial({map:cwt,roughness:.9}),false,false));d.position.set(x,0,z);scene.add(d);DK.push(V(x,0,z))}
const wclock=formaActor('perabot-jam-dinding',{seed:322});wclock.scale.setScalar(2.2);wclock.position.set(NR.x,3.3,NR.z-6.8);scene.add(wclock);
const door=new THREE.Group();{door.add(mesh(new THREE.BoxGeometry(1.4,2.6,.15).translate(0,1.3,0),new THREE.MeshStandardMaterial({color:'#2a2420'})));const lt=new THREE.PointLight('#bcd0ff',0,6,1.5);lt.position.set(0,2.2,.8);door.add(lt);door.userData.lt=lt}door.position.set(NR.x+7.6,0,NR.z+3.5);door.rotation.y=-Math.PI/2;scene.add(door);
// ================= home door + letter (HM) =================
const HM=V(110,0,0);
const homeH=formaActor('fasad-ceko2',{seed:323,lit:.2,tint:'#c08070'});homeH.position.set(HM.x,0,HM.z);scene.add(homeH);
const mat=mesh(new THREE.BoxGeometry(1,.02,.6),new THREE.MeshStandardMaterial({color:'#6a4a2a',roughness:1}));mat.position.set(HM.x,.03,HM.z+5.5);scene.add(mat);
const letter=new THREE.Group();{letter.add(mesh(new THREE.BoxGeometry(.24,.004,.15),new THREE.MeshStandardMaterial({color:'#efe6cc',roughness:.9})));letter.add(mesh(new THREE.CylinderGeometry(.022,.022,.006,16).translate(0,.004,0),new THREE.MeshStandardMaterial({color:'#9a1f22',roughness:.5})))}scene.add(letter);
// ================= BLETCHLEY PARK (BP): mansion, huts, Enigma on a table =================
const BP=V(0,0,-120);
const mans=formaActor('fasad-eropa2',{seed:324,lit:.25,tint:'#b8705a'});mans.position.set(BP.x,0,BP.z-10);mans.scale.setScalar(1.1);scene.add(mans);
[[-16,-2,0],[16,-2,0],[-16,10,0]].forEach(([dx,dz],i)=>{const h=formaBarracks({l:12,color:'#7a8a6a',seed:325+i});h.position.set(BP.x+dx,0,BP.z+dz);scene.add(h)});
[[-24,-18],[22,-20],[30,8],[-30,12]].forEach(([x,z],i)=>{const tr=PK.jungleTree(9+i%3,{leaf:'#4a6a3a',bark:'#5a4a3a'});tr.position.set(BP.x+x,0,BP.z+z);scene.add(tr)});
const etab=PK.desk();etab.position.set(BP.x+2,0,BP.z+4);scene.add(etab);const ET=V(BP.x+2,HTOP,BP.z+4);
const enigma=new THREE.Group();{const wd=new THREE.MeshStandardMaterial({map:rep(TX.wood,1,1),color:'#6a4a2a',roughness:.6}),blk=new THREE.MeshStandardMaterial({color:'#1e1e1e',roughness:.5}),key=new THREE.MeshStandardMaterial({color:'#e8e2d2',roughness:.4});
  enigma.add(mesh(new THREE.BoxGeometry(.34,.12,.3).translate(0,.06,0),wd));enigma.add(mesh(new THREE.BoxGeometry(.32,.012,.28).translate(0,.122,0),blk));
  const keys=[];[9,8,9].forEach((n,r)=>{for(let i=0;i<n;i++)keys.push(new THREE.CylinderGeometry(.011,.011,.012,10).translate(-.13+i*.031+(r===1?.016:0),.134,.1-r*.03))});enigma.add(mesh(mergeGeos(keys),key,false,false));
  const L=[];[9,8,9].forEach((n,r)=>{for(let i=0;i<n;i++){const m=mesh(new THREE.CylinderGeometry(.01,.01,.004,10).translate(-.13+i*.031+(r===1?.016:0),.13,-.0-r*.028),new THREE.MeshBasicMaterial({color:'#3a3a30',toneMapped:false}),false,false);enigma.add(m);L.push(m)}});enigma.userData.L=L;
  [-.05,0,.05].forEach(x=>enigma.add(mesh(new THREE.CylinderGeometry(.03,.03,.022,16).rotateZ(Math.PI/2).translate(x,.145,-.11),new THREE.MeshStandardMaterial({color:'#b8b2a0',metalness:.6,roughness:.4}))))}
enigma.position.set(ET.x,ET.y,ET.z);enigma.scale.setScalar(1.3);scene.add(enigma);
// ================= people, 3D text, counter =================
const LOOKS=['scholar','suit','lady','tourist','engineer','scholar','suit','lady','farmer','tech','scholar','suit','lady','tourist','engineer'];
const crowd=LOOKS.map(l=>{const c=char3D(l,1.78);scene.add(c);return c});const watcher=char3D('suit',1.84),colonel=char3D('officer',1.84);[watcher,colonel].forEach(c=>scene.add(c));
const FX=fxPool(30);
Object.assign(Y,{m12:makeYear('< 12 MENIT'),y42:makeYear('1942'),amal:makeYear('£100 AMAL'),dq:makeYear('DISKUALIFIKASI')});
function makeCounter(){const grp=new THREE.Group(),c=document.createElement('canvas');c.width=1024;c.height=360;const g=c.getContext('2d'),tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;let last='';
  grp.userData.set=txt=>{if(txt===last)return;last=txt;g.clearRect(0,0,1024,360);fitText(g,txt,930,280);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=26;g.strokeStyle='#0b0b0b';g.strokeText(txt,512,190);g.fillStyle='#ffffff';g.fillText(txt,512,190);tex.needsUpdate=true};
  const N=14,w=5.2,h=w*360/1024;for(let i=0;i<N;i++){const front=i===N-1;const col=front?'#ffd21f':new THREE.Color('#c48a00').lerp(new THREE.Color('#6b4300'),1-i/N);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,color:col,transparent:true,alphaTest:.4,toneMapped:false,fog:false,side:THREE.DoubleSide}));m.position.z=i*.028;m.layers.set(L_CARD);grp.add(m)}
  grp.visible=false;scene.add(grp);return grp}
const CNT=makeCounter();CNT.userData.set('00:00');
//@@STORY
MUSIC_MODE='spy';PRESET_B='golden';
const PROPER=new Set(['london','deili','telegraf','blecli','park','enigma','inggris','te-te-es','te-te-es-nya']);
const FIX={'deili':'Daily','telegraf':'Telegraph','te-te-es':'TTS','te-te-es-nya':'TTS-nya','paun':'pound','blecli':'Bletchley'};
const t_hookEnd=A('pernah');
/* EXPOSURE SHEET (DIRECT) — id | Aksi | Suara | Kamera | Subjek (titik terang) | Momen puncak
   h1     | pensil mengisi TTS super cepat, stopwatch berdetak | goresan pensil + tik | close-up miring rendah | huruf | ketukan pensil (0,3 s)
   h2     | stopwatch close-up, jarum berputar | tik cepat | macro | jarum | "teka-teki"
   h3     | Opa pop-in, "< 12 MENIT" | pop + timpani | hostCam + kartu | Opa | "dua belas"
   y42    | jalan London 1942, kios koran | trem + angin | wide jalan | angka 1942 | "1942"
   protest| pembaca membanting koran, "KEGAMPANGAN!" | kertas dibanting + pop | medium | wajah | "kegampangan"
   q      | Opa bertanya | pop | hostCam | Opa | "terjadi"
   dare   | ketua klub menepuk meja, "£100 AMAL" | tepukan + pop | medium | teks | "seratus"
   hall   | 25 meja di ruang redaksi, jam mulai jalan | langkah + kursi + tik | crane wide | jam | "jalan"
   six    | satu peserta berdiri: 06:00 | kursi + pop | medium | dia | "enam menit"
   dq     | cap DISKUALIFIKASI, huruf salah dilingkari merah | cap + desah | close-up kertas | lingkaran merah | "salah eja"
   few    | segelintir pemenang berdiri | tepuk tangan kecil | medium | pemenang | "lolos"
   watch  | sosok berjas di ambang pintu, lampu dingin | dengung + langkah | dari belakang peserta | sosok | "ngawasin"
   invite | surat bersegel jatuh di keset, lalu kolonel di pintu | kertas jatuh + ketukan | close-up → medium | surat | "kolonel"
   bp     | rumah besar Bletchley + barak kayu | burung + angin | crane | teks | "Park"
   enigma | mesin Enigma, lampu huruf menyala bergantian | tik-tik tombol | close-up | lampu | "Enigma"
   game1  | Opa: lomba TTS → direkrut, map RAHASIA | pop | hostCam | Opa | "rahasia"
   why    | huruf TTS berubah jadi sandi acak | tik + pena | top-down | grid | "sandi"
   final1 | Opa wink | pop | hostCam | Opa | "lomba"
   final2 | LOOP: TTS + stopwatch (= hook), cap RAHASIA mendarat | cap | close-up rendah | cap | akhir = awal */
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "Mau jadi pemecah sandi buat negara?" → 'sandi' = enigma | flash-forward | pen,tick,thud | CWC(-4) | enigma | 1.02s
// h1b | "Caranya: isi teka-teki silang..." → 'teka-teki' = cw | cerita | tick | V(DT.x+.2,HTOP+.02,DT.z) fov40 | cw | 3.50s
// h2 | "di bawah dua belas" → 'belas' = watch | cerita | pop,timpani | P3([L.x-.05,L.y+.05,L.z+.32],[L.x-.04,L.y+.04,L… fov36 | watch | 5.83s
// h3 | "menit." → Opa | opa | - | HOSTCAM (Opa) | Opa | -
// y42 | "Pernah dulu, tahun 1942," → '1942' = Y.y42 | cerita | timpani,train | P3([-14,4,16],[-11,3.4,14],sp) fov46 | Y.y42 | 8.10s
// london | "di London." → 'london' = crowd.slice(0,3 | glide | - | P3([-24,3,26],[-21,3,24],sp) fov50 | crowd.slice(0,3 | 9.74s
// protest | "Pembaca koran Deili Telegraf pada" → 'koran' = crowd[0] | cerita | paper | O(V(-6.2,0,3.2),[1.8,1.6,4],[1.5,1.6,3.4],[0,1.4 fov40 | crowd[0] | 10.94s
// protest2 | "protes: te-te-es-nya kegampangan." → 'protes' = crowd[0] | glide | thud,paper,pop | O(V(-6.2,0,3.2),[1.0,1.6,2.2],[.9,1.6,1.9],[0,1. fov38 | crowd[0] | 12.45s
// q | "Terus apa yang terjadi?" → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// dare | "Ada yang nantangin:" → 'nantangin' = crowd[3] | cerita | steps | O(NR,[1.6,1.6,-2],[1.3,1.6,-2.5],[-1,1.4,-5.4]) fov40 | crowd[3] | 17.00s
// dare2 | "kalau ada yang bisa selesai di bawah" → 'selesai' = crowd[3] | glide | - | O(NR,[-.4,1.6,-2.6],[-.2,1.6,-3],[-1,1.45,-5.4]) fov38 | crowd[3] | 19.13s
// dare3 | "dua belas menit," → 'belas' = watch | cerita | - | P3([L.x-.05,L.y+.05,L.z+.32],[L.x-.04,L.y+.04,L… fov36 | watch | 20.41s
// amal | "dia nyumbang seratus paun buat amal." → 'seratus' = Y.amal | cerita | thud,pop | O(NR,[1.6,1.6,-2],[1.3,1.6,-2.5],[-1,1.4,-5.4]) fov40 | Y.amal | 22.03s
// hall | "Kantor koran langsung ngundang pembaca." → 'kantor' = crowd | cerita | steps,crowd | O(NR,[6.5,4.2,6.4],[5.5,4.6,6],[0,1.2,-2]) fov50 | crowd | 23.75s
// hall2 | "Dua puluh lima orang dateng, duduk," → 'orang' = crowd.slice(0,6 | glide | creak | O(NR,[3,1.8,3.4],[2.6,1.8,3],[-.5,1.2,-2]) fov44 | crowd.slice(0,6 | 27.21s
// clock | "jam mulai jalan." → 'jalan' = CNT,wclock | cerita | - | P3([NR.x+1.5,3.2,NR.z-2],[NR.x+1.3,3.3,NR.z-2.5… fov40 | CNT,wclock | 29.25s
// six | "Satu orang selesai cuma enam menit..." → 'enam' = crowd[0] | cerita | creak | O(NR,[2.4,1.6,1.4],[2,1.62,.9],[-1.6,1.6,-2]) fov40 | crowd[0] | 31.37s
// dq | "eh, malah didiskualifikasi." → 'didiskualifikasi' = Y.dq | cerita | - | V(DK[12].x,.77,DK[12].z+.05) fov14 | Y.dq | 33.36s
// wrong | "Salah eja satu kata." → 'salah' = Y.dq | glide | - | V(DK[12].x,.77,DK[12].z+.05) fov14 | Y.dq | 34.56s
// few | "Akhirnya cuma segelintir yang lolos." → 'segelintir' = crowd[1],crowd[4],crowd[7],crowd[… | cerita | cheer | O(NR,[1.2,2.9,6.6],[1,2.8,5.8],[0,1.4,-1.5]) fov46 | crowd[1],crowd[4],crowd[7],cr… | 36.95s
// unaware | "Yang gak mereka tahu..." → Opa | opa | hum,steps | HOSTCAM (Opa) | Opa | -
// watch | "ada yang lagi ngawasin." → 'ngawasin' = watcher | cerita | - | O(NR,[-2,1.7,1],[-1.6,1.7,1.2],[7.4,1.5,3.5]) fov36 | watcher | 41.31s
// invite | "Gak lama, para pemenang diundang" → 'diundang' = letter | cerita | click,paper | V(HM.x,.05,HM.z+5.5) fov36 | letter | 43.68s
// colonel | "ketemu seorang kolonel." → 'kolonel' = colonel | glide | - | O(HM,[2.6,1.6,10.5],[2.2,1.6,9.8],[0,1.6,5.2]) fov40 | colonel | 45.02s
// bp | "Ujung-ujungnya, mereka kerja di Blecli Park," → 'park' = mans | cerita | wind,timpani | O(BP,[-14,5,26],[-10,4,22],[0,4,-6]) fov46 | mans | 48.05s
// enigma | "markas pemecah sandi Enigma." → 'enigma' = enigma | cerita | type,beep | V(ET.x,ET.y+.16,ET.z) fov36 | enigma | 49.71s
// game1 | "Bayangin deh, ikut lomba te-te-es di koran..." → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// recruit | "tahu-tahu direkrut jadi orang" → 'direkrut' = colonel,crowd[1] | cerita | - | O(HM,[-2,1.6,9],[-1.7,1.6,8.4],[0,1.5,5.4]) fov40 | colonel,crowd[1] | 54.09s
// secret | "paling rahasia di Inggris." → 'rahasia' = folder | cerita | - | V(DT.x-.3,HTOP+.01,DT.z+.02) fov38 | folder | 55.65s
// why0 | "Kok te-te-es?" → Opa | opa | tick,pen | HOSTCAM (Opa) | Opa | -
// why | "Soalnya, orang yang jago te-te-es" → 'jago' = cw | cerita | - | V(DT.x+.15,HTOP+.004,DT.z+.04) fov14 | cw | 59.38s
// why2 | "dianggap punya bakat mecahin sandi." → 'sandi' = cw | glide | pop | V(DT.x+.15,HTOP+.004,DT.z+.04) fov14 | cw | 61.74s
// final1 | "Lomba te-te-es di koran..." → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// final2 | "ternyata lowongan kerja paling rahasia di Ing…" | cerita | - | CWC(-4) | - | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[[0,'h1'],[A('caranya'),'h1b'],[A('di',1),'h2'],[A('menit',1),'h3'],[A('pernah'),'y42'],[A('di',2),'london'],[A('pembaca',1),'protest'],[A('protes'),'protest2'],[A('terus'),'q'],
  [A('ada',1),'dare'],[A('kalau'),'dare2'],[A('dua',2),'dare3'],[A('dia'),'amal'],[A('kantor'),'hall'],[A('dua',3),'hall2'],[A('jam'),'clock'],[A('satu',1),'six'],[A('eh'),'dq'],[A('salah'),'wrong'],
  [A('akhirnya'),'few'],[A('yang',5),'unaware'],[A('ada',3),'watch'],[A('gak',2),'invite'],[A('ketemu'),'colonel'],[A('ujung-ujungnya'),'bp'],[A('markas'),'enigma'],
  [A('bayangin'),'game1'],[A('tahu-tahu'),'recruit'],[A('paling',1),'secret'],[A('kok'),'why0'],[A('soalnya'),'why'],[A('dianggap'),'why2'],[A('lomba',2),'final1'],[A('ternyata'),'final2'],[END+5,'end']];
// [932] sub-shot → set asal
const BASE={h1:'enigma',london:'y42',protest2:'protest',dare2:'dare',dare3:'h2',amal:'dare',hall2:'hall',clock:'hall',wrong:'dq',colonel:'invite',recruit:'invite',secret:'game1',why2:'why'},B=id=>BASE[id]||id;
const HOST_SHOTS=['h3','q','unaware','game1','why0','final1'];
const FLASH_FWD=['h1']; // hook = cuplikan akhir cerita: mesin Enigma di Bletchley Park, lalu mundur ke lomba TTS
const GLIDE={london:.7,protest2:.7,dare2:.7,hall2:.8,wrong:.6,colonel:.6,why2:.8};
CAP_HIDE.push([A('tahun',1),A('1942',1,true)]);
const DIPS=[[A('pernah'),'#0b0d14',.25]];
const IRIS=[[A('bayangin'),.5]];
const FLASHES=[];
const T_GO=A('jalan'),T_SIX=A('enam'),T_DQ=A('didiskualifikasi'),T_WRONG=A('salah'),T_COL=A('kolonel'),T_R2=A('rahasia',2);
const IMPACTS=[[.3,.05],[A('dua',1),.05],[A('1942'),.04],[A('kegampangan'),.05],[A('seratus'),.05],[T_GO,.04],[T_SIX,.04],[T_DQ,.06],[T_COL,.04],[A('park'),.04],[A('enigma'),.04],[A('sandi',3),.04],[T_R2,.06]];
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'golden',creep:.002,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};
  const CWC=(roll)=>{const L=V(DT.x+.2,HTOP+.02,DT.z);r.pos=P3([DT.x+.25,HTOP+.32,DT.z+.62],[DT.x+.23,HTOP+.27,DT.z+.5],sp);r.look=L;r.fov=40;r.focus=L;r.fstop=2.4;r.eye=V(DT.x+.15,HTOP,DT.z+.04);r.roll=roll};
  const room=()=>{r.preset=.5;r.fill=1.5};
  switch(B(s.id)){
    case 'h1': CWC(-4);r.creep=0;break;
    case 'final2': CWC(-4);r.creep=0;r.eye=V(DT.x+.15,HTOP,DT.z+.04);break;
    case 'h2': {const L=watch.position.clone();r.pos=P3([L.x-.05,L.y+.05,L.z+.32],[L.x-.04,L.y+.04,L.z+.22],sp);r.look=L;r.fov=36;r.focus=L;r.fstop=2;r.eye=L;r.roll=4}break;
    case 'y42': r.pos=P3([-14,4,16],[-11,3.4,14],sp);r.look=V(-5,2.4,-6);r.fov=46;r.creep=0;break;
    case 'protest': O(V(-6.2,0,3.2),[1.8,1.6,4],[1.5,1.6,3.4],[0,1.45,0]);r.fov=40;r.focus=V(-6.2,1.5,3.2);break;
    case 'dare': O(NR,[1.6,1.6,-2],[1.3,1.6,-2.5],[-1,1.4,-5.4]);room();r.fov=40;r.focus=V(NR.x-1,1.4,NR.z-5.4);break;
    case 'hall': O(NR,[6.5,4.2,6.4],[5.5,4.6,6],[0,1.2,-2]);room();r.fov=50;r.creep=0;r.eye=t>T_GO-.4?V(NR.x,3.3,NR.z-6.8):V(NR.x,1.3,NR.z);break;
    case 'six': O(NR,[2.4,1.6,1.4],[2,1.62,.9],[-1.6,1.6,-2]);room();r.fov=40;r.focus=V(DK[12].x,1.6,DK[12].z);break;
    case 'dq': {const L=V(DK[12].x,.77,DK[12].z+.05);r.pos=CAM.iso(L,lerp(-8,0,sp),60,.42,14);r.look=L;r.fov=14;room();r.noBokeh=1;r.eye=L}break;
    case 'few': O(NR,[1.2,2.9,6.6],[1,2.8,5.8],[0,1.4,-1.5]);room();r.fov=46;break;
    case 'watch': O(NR,[-2,1.7,1],[-1.6,1.7,1.2],[7.4,1.5,3.5]);r.preset=.3;r.fill=1.2;r.pb='night';r.fov=36;r.focus=V(NR.x+6.9,1.5,NR.z+3.5);r.eye=r.focus;break;
    case 'invite': if(t<T_COL-.6){const L=V(HM.x,.05,HM.z+5.5);r.pos=P3([HM.x+.5,.9,HM.z+6.6],[HM.x+.4,.75,HM.z+6.3],seg(t,s.t0,T_COL-.6));r.look=L;r.fov=36;r.focus=L;r.eye=L}else{O(HM,[2.6,1.6,10.5],[2.2,1.6,9.8],[0,1.6,5.2]);r.fov=40;r.focus=V(HM.x,1.6,HM.z+5.6)}break;
    case 'bp': O(BP,[-14,5,26],[-10,4,22],[0,4,-6]);r.fov=46;r.creep=0;r.pb='day';break;
    case 'enigma': {const L=V(ET.x,ET.y+.16,ET.z);r.pos=P3([ET.x+.45,ET.y+.55,ET.z+.65],[ET.x+.36,ET.y+.48,ET.z+.52],sp);r.look=L;r.fov=36;r.focus=L;r.fstop=2.2;r.eye=L;r.pb='day'}break;
    case 'why': {const L=V(DT.x+.15,HTOP+.004,DT.z+.04);r.pos=CAM.iso(L,lerp(-14,-4,sp),66,.5,14);r.look=L;r.fov=14;r.focus=L;r.fstop=3;r.eye=L}break;
    default: hostCam(r,O,['h3','final1'].includes(s.id));
  }
  switch(s.id){ // [932] sudut kamera sub-shot
    case 'h1b': {const L=V(DT.x+.2,HTOP+.02,DT.z);r.pos=P3([DT.x+.2,HTOP+.26,DT.z+.42],[DT.x+.19,HTOP+.23,DT.z+.36],sp);r.look=L;r.fov=40;r.focus=L;r.fstop=2.8;r.roll=3}break;
    case 'london': r.pos=P3([-24,3,26],[-21,3,24],sp);r.look=V(-5,3,-6);r.fov=50;r.creep=0;break;
    case 'protest2': O(V(-6.2,0,3.2),[1.0,1.6,2.2],[.9,1.6,1.9],[0,1.5,0]);r.fov=38;break;
    case 'dare2': O(NR,[-.4,1.6,-2.6],[-.2,1.6,-3],[-1,1.45,-5.4]);room();r.fov=38;break;
    case 'hall2': O(NR,[3,1.8,3.4],[2.6,1.8,3],[-.5,1.2,-2]);room();r.fov=44;break;
    case 'clock': r.pos=P3([NR.x+1.5,3.2,NR.z-2],[NR.x+1.3,3.3,NR.z-2.5],sp);r.look=V(NR.x,4.1,NR.z-6.6);room();r.fov=40;r.creep=0;break;
    case 'wrong': {const L=V(DK[12].x,.77,DK[12].z+.05);r.pos=CAM.iso(L,lerp(10,20,sp),60,.3,14);r.look=L;r.fov=14;room();r.noBokeh=1}break;
    case 'colonel': O(HM,[2.6,1.6,10.5],[2.2,1.6,9.8],[0,1.6,5.2]);r.fov=40;r.focus=V(HM.x,1.6,HM.z+5.6);break;
    case 'recruit': O(HM,[-2,1.6,9],[-1.7,1.6,8.4],[0,1.5,5.4]);r.fov=40;break;
    case 'secret': {const L=V(DT.x-.3,HTOP+.01,DT.z+.02);r.pos=P3([L.x+.1,L.y+.36,L.z+.55],[L.x+.08,L.y+.32,L.z+.46],sp);r.look=L;r.fov=38;r.noBokeh=1}break;
    case 'why2': {const L=V(DT.x+.15,HTOP+.004,DT.z+.04);r.pos=CAM.iso(L,lerp(4,12,sp),66,.32,14);r.look=L;r.fov=14;r.focus=L;r.fstop=3}break;
  }
  r.pos.add(CAM.hand(t,r.pos,r.look,.003,s.i));
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}

// Narasi → Layar (STANDAR 001)
const SUBJ={
  h1:{say:'sandi',at:subjBox(enigma)}, h1b:{say:'teka-teki',at:subjBox(cw)}, h2:{say:'belas',at:subjBox(watch)},
  y42:{say:'1942',at:subjBox(Y.y42)}, london:{say:'london',at:subjBox(...crowd.slice(0,3))}, protest:{say:'koran',at:subjBox(crowd[0])}, protest2:{say:'protes',at:subjBox(crowd[0])},
  dare:{say:'nantangin',at:subjBox(crowd[3])}, dare2:{say:'selesai',at:subjBox(crowd[3])}, dare3:{say:'belas',n:2,at:subjBox(watch)}, amal:{say:'seratus',at:subjBox(Y.amal)},
  hall:{say:'kantor',at:subjBox(...crowd)}, hall2:{say:'orang',at:subjBox(...crowd.slice(0,6))}, clock:{say:'jalan',at:subjBox(CNT,wclock)},
  six:{say:'enam',at:subjBox(crowd[0])}, dq:{say:'didiskualifikasi',at:subjBox(Y.dq)}, wrong:{say:'salah',at:subjBox(Y.dq)}, few:{say:'segelintir',at:subjBox(crowd[1],crowd[4],crowd[7],crowd[10])},
  watch:{say:'ngawasin',at:subjBox(watcher)}, invite:{say:'diundang',at:subjBox(letter)}, colonel:{say:'kolonel',at:subjBox(colonel)},
  bp:{say:'park',at:subjBox(mans)}, enigma:{say:'enigma',at:subjBox(enigma)}, recruit:{say:'direkrut',at:subjBox(colonel,crowd[1])}, secret:{say:'rahasia',at:subjBox(folder)},
  why:{say:'jago',at:subjBox(cw)}, why2:{say:'sandi',n:3,at:subjBox(cw)},
};
// QA_OK — ditinjau 6 Des 2026 (contact sheet + frame CAM): temuan qa-clip ini sengaja/positif palsu.
//   PROP/CHAR = kotak-batas grup yang bertumpuk (deret kendaraan, bangunan latar, benda di dalam tenda/ruang, benda parkir di y −200)
//   CAM = kamera di dalam kotak-batas grup besar (interior sengaja: tenda, kabin, terowongan; atau grup latar), frame dicek bersih
//   EDGE = figuran di tepi frame pada shot rapat, bukan subjek
const QA_OK={'*':[],
  dq:["EDGE char:scholar"],
  enigma:["EDGE char:engineer"],
  few:["EDGE char:scholar", "EDGE char:tourist"],
  h1:["EDGE char:engineer"],
  hall:["EDGE char:lady", "EDGE char:suit", "EDGE char:tourist"],
  hall2:["EDGE char:farmer"],
  recruit:["EDGE char:suit"],
  six:["EDGE char:lady"],
  watch:["EDGE char:suit"],
  wrong:["EDGE char:scholar"]};
// LIGHT_FIX — cahaya terbaca per shot (tools/qa-light.mjs --fix): key = lampu lembut dari kamera, exp = pengali eksposur
const LIGHT_FIX={bp:{key:0.8,exp:1}};
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.pen(w,1.6,1);S.tick(w,8,.6)}],[.3,(S,w)=>S.thud(w,.3)],[A('caranya'),(S,w)=>S.tick(w,10,.7)],[A('di',1),(S,w)=>S.pop(w)],[A('dua',1),(S,w)=>S.timpani(w)],
  [A('1942'),(S,w)=>{S.timpani(w);S.train(w+.4,2,.3)}],[A('pembaca',1),(S,w)=>S.paper(w,.5)],[A('kegampangan')-.1,(S,w)=>{S.thud(w,.5);S.paper(w+.05,.4)}],[A('kegampangan'),(S,w)=>S.pop(w+.1)],
  [A('terus'),(S,w)=>S.pop(w)],[A('ada',1),(S,w)=>S.steps(w,3,.4,.5,1)],[A('seratus'),(S,w)=>{S.thud(w,.6);S.pop(w+.1)}],
  [A('kantor'),(S,w)=>{S.steps(w,10,.2,.5,1);S.crowd(w+.5,2.4,.35)}],[A('duduk'),(S,w)=>{S.creak(w,.5);S.creak(w+.3,.4)}],[T_GO,(S,w)=>{S.clang(w,1200,.3);S.tick(w+.2,10,.5)}],
  [A('satu',1)+.2,(S,w)=>S.creak(w,.6)],[T_SIX,(S,w)=>S.pop(w)],[T_DQ,(S,w)=>{S.stamp(w);S.crowd(w+.2,1,.3)}],[T_WRONG,(S,w)=>S.pen(w,.5)],
  [A('akhirnya'),(S,w)=>S.cheer(w+.3,1.4,.35)],[A('yang',5),(S,w)=>{S.hum(w,3.5,.5);S.steps(w+.8,3,.6,.4,1)}],
  [A('gak',2),(S,w)=>{S.click(w);S.paper(w+.15,.4)}],[T_COL-.5,(S,w)=>{S.thud(w,.35);S.thud(w+.25,.35)}],[T_COL,(S,w)=>S.pop(w)],
  [A('ujung-ujungnya'),(S,w)=>S.wind(w,3,.4)],[A('park'),(S,w)=>S.timpani(w)],[A('markas'),(S,w)=>S.type(w,10)],[A('enigma'),(S,w)=>S.beep(w,1500,.3)],
  [A('bayangin'),(S,w)=>S.pop(w)],[A('kok'),(S,w)=>{S.tick(w,10,.5);S.pen(w+.5,1.2,.6)}],[A('sandi',3),(S,w)=>S.pop(w)],[A('lomba',2),(S,w)=>S.pop(w)],[T_R2-.3,(S,w)=>S.whoosh(w)],[T_R2,(S,w)=>S.stamp(w)],
];
function ambience(t){const s=shotAt(t).id;const room=['dare','hall','six','dq','few','watch'].includes(s);
  return{engine:0,strain:0,beds:{room:room?.4:0,clock:room?.35:(['h1','h2','final2','why'].includes(s)?.3:0),city:['y42','protest','h3','q','game1','final1'].includes(s)?.35:0,birds:['bp','enigma','invite'].includes(s)?.45:0,wind:.12}}}
//@@UPDATE
  const bid=B(sid);
  const shS=shotAt(t),ltS=t-shS.t0;FX.reset();
  [...crowd,watcher,colonel].forEach(c=>c.visible=false);
  // crossword: fills in the hook / the hall, scrambles into code in 'why'
  {let n=0,mode='',wrong=-1;if(bid==='h1b')n=Math.floor(clamp((t-2.4)/2.2)*121);else if(['h2','h3','final2','final1','game1'].includes(bid))n=121;else if(['hall','six','few'].includes(bid))n=Math.floor(clamp((t-T_GO)/3)*121);else if(bid==='dq'){n=121;wrong=t>T_WRONG?37:-1}
   if(bid==='why')mode=t>A('soalnya')?'code':'',n=121;cwPaint(bid==='why'&&mode==='code'?Math.floor(t*6):n,mode,wrong)}
  {const on=['h1b','final2'].includes(bid),i=Math.min(120,Math.floor(clamp((bid==='h1b'?t-2.4:t)/2.2)*121));pencil.visible=on;if(on){const x=i%11,y=Math.floor(i/11),u=(x+.5)/11-.5,v=(y+.5)/11-.5;pencil.position.set(DT.x+.15+u*.4+.06,HTOP+.03+Math.abs(Math.sin(t*30))*.006,DT.z+.04+v*.4+.02)}}
  watch.userData.hand.rotation.z=-t*(['h1','h2'].includes(bid)?6:.8);
  folder.visible=['game1','final1','final2'].includes(bid);stampR.visible=bid==='final2'&&t>T_R2-.1;if(stampR.visible)stampR.scale.setScalar(Math.max(.01,backOut((t-T_R2+.1)/.25)));
  // street: angry reader
  if(['y42','protest'].includes(bid)){const thr=t>A('kegampangan')-.15;putC(crowd[0],-6.2,3.2,{expr:thr?'stern':'deadpan',armR:thr?[.6,.3]:[2.5,1.6],armL:[1.2,1.2],handR:'open',handL:'open',look:1},t);putC(crowd[1],-4.6,1.6,{expr:'smirk',look:-1},t);putC(crowd[2],-8.6,2.8,{expr:'deadpan',look:1},t)}
  pop3D(Y.y42,t,A('1942'),[-5,6,-6],3.5,0,bid==='y42');
  // newsroom
  if(bid==='dare'){putC(crowd[3],NR.x-1,NR.z-5.4,{expr:'grin',armR:t>A('seratus')-.3?[1.2,.5]:[2.6,1.6],handR:'open',look:1},t)}
  pop3D(Y.amal,t,A('seratus'),[NR.x-1,2.9,NR.z-5.4],.8,0,bid==='dare');
  if(['hall','six','dq','few','watch'].includes(bid)){crowd.forEach((c,i)=>{const d=DK[(i*7+12)%25];const up=(bid==='six'&&i===0&&t>T_SIX-.3)||(bid==='few'&&[1,4,7,10].includes(i));putC(c,d.x,d.z-.78,{expr:up?(bid==='few'?'grin':'proud'):'focus',armR:up?[2.6,1.5]:[1.2,1.3],handR:up?'fist':'point',look:0},t)   // 3D: berdiri di balik meja (tak ada pose duduk; dulu dibenamkan -.35 = tembus lantai)})}
  {const on=['hall','six','dq','few','watch'].includes(bid)&&t>T_GO-.3;const e=t-T_GO,mm=bid==='six'?Math.min(6,Math.floor(lerp(0,6,clamp((t-A('satu',1))/(T_SIX-A('satu',1)))))):Math.min(11,Math.floor(e*.9));
    CNT.userData.set(bid==='six'&&t>T_SIX?'06:00':`${String(mm).padStart(2,'0')}:${String(Math.floor(((e*37)%60))).padStart(2,'0')}`);pop3D(CNT,t,bid==='hall'?T_GO:shS.t0,[NR.x,4.3,NR.z-6.6],1.6,0,on&&['hall','six'].includes(bid))}
  pop3D(Y.dq,t,T_DQ,[DK[12].x,.95,DK[12].z],.14,0,bid==='dq');
  door.userData.lt.intensity=bid==='watch'?20:0;if(bid==='watch')putC(watcher,NR.x+6.9,NR.z+3.5,{expr:'deadpan',look:-1},t);
  // invite letter + the colonel at the door
  {const on=bid==='invite',k=clamp((t-A('gak',2))/.5);letter.visible=on;if(on){letter.position.set(HM.x+.05,.05+(1-k*k)*.7,HM.z+5.5+(1-k)*.25);letter.rotation.set(0,(1-k)*2,(1-k)*.6)}
   if(on&&(t>T_COL-.6||sid==='colonel')){putC(colonel,HM.x-.5,HM.z+5.4,{expr:'grin',armR:[1.5,.3],handR:'open',look:1},t);putC(crowd[1],HM.x+.6,HM.z+6.2,{expr:'shock',armL:[1.5,.3],handL:'open',look:-1},t)}}
  
  {const on=bid==='enigma';enigma.userData.L.forEach((m,i)=>m.material.color.set(on&&Math.floor(t*6)%26===i?'#ffe27a':'#3a3a30'));if(on)putC(crowd[4],ET.x-.6,ET.z-.7,{expr:'focus',armR:[1.4,1.2],armL:[1.4,1.2],handR:'point',handL:'point',look:1},t)}
  
  pop3D(Y.m12,t,A('dua',1),[HC.x,HC.y+1.05,HC.z],.8,0,bid==='h3');
  const ST={unaware:'hook',why0:'open',h3:'hook',q:'open',game1:t<A('direkrut')?'open':'point',final1:'wink'};
  hostDo(t,shS,HOST_SHOTS.includes(sid),ST[sid]||'point',false);
