// 031 — Agent Garbo (Juan Pujol García): rejected three times, decorated twice. Rumus cerita B. Tone: light, clever. No regime symbols (generic medals, civilian handlers).
// palet: pastel Lisbon (kuning-merah muda) · kertas krem · biru laut Selat · navy-merah Opa
//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
CINE={light:{sun:1.6,hemi:.5,fill:.85,el:[12,26],exp:1.1},bloom:{amt:.4,th:1},grade:{split:.45,warm:.55,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.4,cool:.3},flash:'#ffe2b0',noHookFlash:true};
DIRECT={antic:true,eye:1};
ENVOPT={particles:'leaves',birds:6,wind:1,indoor:[[-110,0,9],[110,0,9]],clouds:false};
TOWN.forEach(o=>o.visible=false);
makeGround({kind:'grass',amp:1,hill:12,pads:[[0,-6,40],[-110,0,16],[110,0,16],[0,-130,40]],tufts:900,rocks:20,seed:31});
const fitText=(g,txt,max,size,font='900')=>{g.font=`${font} ${size}px Poppins, Arial`;const w=g.measureText(txt).width;if(w>max)g.font=`${font} ${Math.floor(size*max/w)}px Poppins, Arial`};
const canvasTex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');draw(g);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t};
// ================= LISBON street (Opa at the origin) + Pujol's café table (CF) =================
{const rd=mesh(new THREE.PlaneGeometry(60,10).rotateX(-Math.PI/2),M(rep(TX.road,14,2),'#b8ab94'),false,true);rd.position.set(0,.03,-2);scene.add(rd)}
[[-14,-11,'#f2d27a'],[-4,-11,'#f2b8b0'],[6,-11,'#9ccbd8'],[16,-11,'#f4efe2'],[-24,-11,'#e8a878']].forEach(([x,z,c],i)=>{const b=formaActor(i%2?'fasad-eropa2':'fasad-eropa',{seed:310+i,lit:.25,tint:c});b.position.set(x,0,z);b.scale.setScalar(.8);scene.add(b)});
[[-9,-5],[11,-5]].forEach(([x,z])=>{const l=PK.streetLamp(4.2);l.position.set(x,0,z);scene.add(l)});
const CF=V(-6.5,0,1.5);
{const tb=new THREE.Group(),wm=new THREE.MeshStandardMaterial({color:'#e8e2d4',roughness:.4,metalness:.2}),ir=new THREE.MeshStandardMaterial({color:'#2a2a2a',metalness:.5,roughness:.5});tb.add(mesh(new THREE.CylinderGeometry(.5,.5,.04,24).translate(0,.76,0),wm));tb.add(mesh(new THREE.CylinderGeometry(.04,.05,.74,8).translate(0,.37,0),ir));tb.add(mesh(new THREE.CylinderGeometry(.28,.3,.03,16).translate(0,.015,0),ir));tb.position.copy(CF);scene.add(tb)}
const umb=PK.umbrella('#c0302f','#f4f1ea');umb.position.set(CF.x,0,CF.z);scene.add(umb);
[[-.8,0,Math.PI/2],[.8,0,-Math.PI/2]].forEach(([dx,dz,ry],i)=>{const k=formaActor('perabot-kursi',{seed:315+i});k.position.set(CF.x+dx,0,CF.z+dz);k.rotation.y=ry;scene.add(k)});
const CT=V(CF.x,.78,CF.z);
const guide=new THREE.Group();{const cov=canvasTex(256,360,g=>{g.fillStyle='#2f6a8a';g.fillRect(0,0,256,360);g.fillStyle='#f4e8c8';g.font='900 34px Georgia, serif';g.textAlign='center';g.fillText('PANDUAN',128,70);g.fillText('WISATA',128,110);g.fillText('INGGRIS',128,150);g.fillStyle='#e3bf55';g.beginPath();g.arc(128,240,50,0,7);g.fill()});
  guide.add(mesh(new THREE.BoxGeometry(.17,.03,.24),[0,1,2,3,4,5].map(i=>i===2?new THREE.MeshStandardMaterial({map:cov,roughness:.8}):new THREE.MeshStandardMaterial({color:i<2?'#efe8d4':'#2f6a8a'}))))}
guide.position.set(CT.x-.22,CT.y+.015,CT.z+.12);guide.rotation.y=.3;scene.add(guide);
const ttab=mesh(new THREE.PlaneGeometry(.2,.28).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:canvasTex(200,280,g=>{g.fillStyle='#f4efe2';g.fillRect(0,0,200,280);g.fillStyle='#1b1519';g.font='900 20px monospace';g.fillText('JADWAL KERETA',14,26);g.font='700 14px monospace';for(let i=0;i<12;i++){g.fillText(`${String(6+i).padStart(2,'0')}.${i%2?'15':'40'}  LONDON-${['YORK','DOVER','LIVERPOOL','BATH'][i%4]}`,10,52+i*18)}}),roughness:.9}),false,false);ttab.position.set(CT.x+.18,CT.y+.005,CT.z+.14);ttab.rotation.y=-.2;scene.add(ttab);
const tw=formaActor('perabot-mesin-tik',{seed:317});tw.scale.setScalar(.9);tw.position.set(CT.x,CT.y,CT.z-.12);scene.add(tw);
const reports=new THREE.Group();scene.add(reports);for(let i=0;i<8;i++){const p=mesh(new THREE.BoxGeometry(.21,.004,.29),new THREE.MeshStandardMaterial({color:'#f4efe2',roughness:.9}),false,false);p.position.set(CT.x+.3,CT.y+.004+i*.005,CT.z-.15);p.rotation.y=(i%3-.5)*.08;p.visible=false;reports.add(p)}
// ================= Opa's display desk (DT): velvet cushion + medals / 27 cardboard agents / Channel map =================
const DT=V(3.65,0,7.9),HTOP=.795;const dsk=PK.desk();dsk.position.copy(DT);scene.add(dsk);
const cush=mesh(new THREE.BoxGeometry(.46,.06,.32),new THREE.MeshStandardMaterial({color:'#7a1f2a',roughness:.95}));cush.position.set(DT.x+.3,HTOP+.03,DT.z);scene.add(cush);
function medal(face,ribbon){const g=new THREE.Group();const rb=mesh(new THREE.BoxGeometry(.07,.004,.1).translate(0,0,-.07),new THREE.MeshStandardMaterial({map:canvasTex(64,96,x=>{ribbon.forEach(([c,w],i)=>{x.fillStyle=c;x.fillRect(i*64/ribbon.length,0,64/ribbon.length+1,96)})}),roughness:.8}),false,false);g.add(rb);
  const d=mesh(new THREE.CylinderGeometry(.045,.045,.008,28),new THREE.MeshStandardMaterial({color:face,metalness:.75,roughness:.28}));g.add(d);const st=new THREE.Shape();for(let i=0;i<10;i++){const a=i/10*Math.PI*2-Math.PI/2,r=i%2?.013:.032;st[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}
  const sg=new THREE.ExtrudeGeometry(st,{depth:.004,bevelEnabled:false});sg.rotateX(-Math.PI/2);sg.translate(0,.005,0);g.add(mesh(sg,new THREE.MeshStandardMaterial({color:face==='#c9ccd0'?'#2a2a2c':'#f4efe2',metalness:.4,roughness:.4}),false,false));return g}
const MED=[medal('#c9ccd0',[['#1b1b1b'],['#f4f4f0'],['#1b1b1b']]),medal('#d8b45a',[['#a8a8a4'],['#d88a9a'],['#d88a9a'],['#a8a8a4']])];MED.forEach(m=>{m.scale.setScalar(1.6);scene.add(m)});
const AGTEX=canvasTex(160,280,g=>{g.fillStyle='#000';g.beginPath();g.ellipse(80,52,30,34,0,0,7);g.fill();g.fillRect(30,24,100,12);g.fillRect(48,0,64,30);g.beginPath();g.moveTo(34,98);g.lineTo(126,98);g.lineTo(140,240);g.lineTo(20,240);g.closePath();g.fill();g.fillRect(44,240,24,36);g.fillRect(92,240,24,36)});
const AG=[...Array(27)].map((_,i)=>{const col=new THREE.Color().setHSL((i*.137)%1,.35,.55);const m=mesh(new THREE.PlaneGeometry(.06,.105).translate(0,.0525,0),new THREE.MeshStandardMaterial({map:AGTEX,color:col,alphaTest:.5,side:THREE.DoubleSide,roughness:.8}),false,false);
  const row=Math.floor(i/9),k=i%9;m.position.set(DT.x-.25+k*.085+(row%2)*.04,HTOP+.002,DT.z+.18-row*.12);m.visible=false;scene.add(m);return m});
const ENVL=[...Array(14)].map((_,i)=>{const m=mesh(new THREE.BoxGeometry(.07,.006,.045),new THREE.MeshStandardMaterial({color:'#e8dcc0',roughness:.8}),false,false);m.visible=false;scene.add(m);return m});
const mapG=new THREE.Group();mapG.position.set(DT.x+.1,HTOP,DT.z);scene.add(mapG);
{const tx=canvasTex(900,560,g=>{g.fillStyle='#3a6f8a';g.fillRect(0,0,900,560);g.fillStyle='#b9ad7a';g.strokeStyle='#1b1519';g.lineWidth=4;const blob=pts=>{g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();g.stroke()};
  blob([[0,0],[900,0],[900,120],[780,170],[640,190],[520,180],[400,210],[260,200],[120,230],[0,210]]);blob([[0,560],[0,420],[140,400],[260,350],[340,380],[420,330],[560,300],[650,250],[780,230],[900,250],[900,560]]);
  g.fillStyle='#1b1519';g.font='900 46px Poppins, Arial';g.textAlign='center';g.fillText('INGGRIS',420,100);g.fillText('PRANCIS',560,480);g.font='900 30px Poppins, Arial';g.fillText('NORMANDIA',300,420);g.fillText('CALAIS',760,290);g.font='italic 700 26px Georgia, serif';g.fillStyle='#d8eef8';g.fillText('Selat Inggris',470,270)});
  mapG.add(mesh(new THREE.BoxGeometry(1.2,.012,.75).translate(0,.006,0),[0,1,2,3,4,5].map(i=>i===2?new THREE.MeshStandardMaterial({map:tx,roughness:.85}):new THREE.MeshStandardMaterial({color:'#5a4a36'}))))}
const arrow=(a,b,col)=>{const c=new THREE.QuadraticBezierCurve3(V(...a),V((a[0]+b[0])/2,.12,(a[2]+b[2])/2),V(...b));const m=mesh(new THREE.TubeGeometry(c,30,.012,6,false),new THREE.MeshBasicMaterial({color:col,toneMapped:false}),false,false);mapG.add(m);const h=mesh(new THREE.ConeGeometry(.026,.06,10),new THREE.MeshBasicMaterial({color:col,toneMapped:false}),false,false);mapG.add(h);return{m,c,h}};
const AR=[arrow([-.12,.02,-.2],[-.27,.02,.12],'#ffd21f'),arrow([.12,.02,-.2],[.37,.02,-.03],'#c0302f')];
// ================= LONDON office (LO) + MADRID office (MD) =================
const LO=V(-110,0,0);makeRoom({pos:LO,w:12,d:10,h:4.4,wall:'#c6ccc4',wains:'#3e4a3e',floor:'#5a4a3a',lampCol:'#eef2ff',kit:'mr-031-0'});
const ldesk=PK.desk();ldesk.position.set(LO.x,0,LO.z-1.5);scene.add(ldesk);const LT=V(LO.x,HTOP,LO.z-1.5);
const MD=V(110,0,0);makeRoom({pos:MD,w:12,d:10,h:4.4,wall:'#e2c49a',wains:'#6a3a22',floor:'#7a4a2a',lampCol:'#ffd9a0',kit:'mr-031-1'});
const mdesk=PK.desk();mdesk.position.set(MD.x,0,MD.z-1.5);scene.add(mdesk);const MT=V(MD.x,HTOP,MD.z-1.5);
const stampP=(txt,col,base)=>{const t=canvasTex(512,200,g=>{g.strokeStyle=col;g.lineWidth=14;g.strokeRect(10,10,492,180);g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';fitText(g,txt,460,110);g.fillText(txt,256,104)});
  const g=new THREE.Group();g.add(mesh(new THREE.BoxGeometry(.21,.003,.29),new THREE.MeshStandardMaterial({color:'#f4efe2',roughness:.9}),false,false));const s=mesh(new THREE.PlaneGeometry(.18,.07).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,depthWrite:false}),false,false);s.layers.set(L_CARD);s.position.y=.003;s.rotation.y=.25;g.add(s);g.userData.s=s;g.position.copy(base);g.visible=false;scene.add(g);return g};
const REJ=[0,1,2].map(i=>stampP('DITOLAK','#c0302f',V(LT.x-.1+i*.06,LT.y+.004+i*.004,LT.z+.12-i*.03))),ACC=stampP('DITERIMA','#2a7a3a',V(MT.x-.05,MT.y+.004,MT.z+.12));
// ================= CALAIS coast (CA): bunkers, wire, a quiet sea =================
const CA=V(0,0,-130);
{const sand=mesh(new THREE.PlaneGeometry(120,40).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#d6c49a',roughness:1}),false,true);sand.position.set(CA.x,.05,CA.z-6);scene.add(sand);
 const sea=mesh(new THREE.PlaneGeometry(300,160).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#4a7a90',roughness:.3,metalness:.1}),false,true);sea.position.set(CA.x,.25,CA.z-100);scene.add(sea)}
[[-18,7],[18,7]].forEach(([dx,dz],i)=>{const b=formaActor('fasad-bunker',{seed:318+i,lit:0});b.position.set(CA.x+dx,0,CA.z+dz);b.rotation.y=Math.PI;b.scale.setScalar(.8);scene.add(b)});
{const f=PK.barbedFence(40);f.position.set(CA.x,0,CA.z-8);scene.add(f)}
const clockT=mesh(new THREE.CylinderGeometry(.25,.25,.06,24).rotateX(Math.PI/2),new THREE.MeshStandardMaterial({map:canvasTex(128,128,g=>{g.fillStyle='#f4efe2';g.fillRect(0,0,128,128);g.strokeStyle='#1b1519';g.lineWidth=6;g.beginPath();g.arc(64,64,58,0,7);g.stroke();for(let i=0;i<12;i++){const a=i/12*Math.PI*2;g.fillRect(64+Math.cos(a)*48-3,64+Math.sin(a)*48-3,6,6)}}),roughness:.6}),false,false);
const hand=mesh(new THREE.BoxGeometry(.02,.17,.01).translate(0,.08,0),new THREE.MeshStandardMaterial({color:'#1b1519'}),false,false);hand.position.z=.035;clockT.add(hand);clockT.position.set(CA.x-5.4,2.1,CA.z+1.2);{const pst=mesh(new THREE.BoxGeometry(.1,2,.1).translate(0,1,0),new THREE.MeshStandardMaterial({color:'#5a4a3a'}));pst.position.set(CA.x-5.4,0,CA.z+1.05);scene.add(pst)}scene.add(clockT);
// ================= people, 3D text =================
const pujol=char3D('suit',1.78),brit=[char3D('officer',1.84),char3D('suit',1.82)],ger=char3D('suit',1.84),sold=[...Array(4)].map(()=>char3D('dutch49',1.82));[pujol,...brit,ger,...sold].forEach(c=>scene.add(c));
const ghostTex=canvasTex(280,420,g=>{g.setLineDash([16,12]);g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=8;g.beginPath();g.ellipse(140,80,56,62,0,0,7);g.stroke();g.beginPath();g.moveTo(60,160);g.lineTo(220,160);g.lineTo(240,410);g.lineTo(40,410);g.closePath();g.stroke()});
const GH=[...Array(10)].map(()=>{const m=mesh(new THREE.PlaneGeometry(.9,1.35).translate(0,.68,0),new THREE.MeshBasicMaterial({map:ghostTex,transparent:true,depthWrite:false,toneMapped:false}),false,false);m.layers.set(L_CARD);m.visible=false;scene.add(m);return m});
const CHAIRS=[...Array(10)].map((_,i)=>{const k=formaActor('perabot-kursi',{seed:320+i});k.position.set(-3+i*1.15,0,-3.2);k.rotation.y=Math.PI;k.visible=false;scene.add(k);return k});
const longT=mesh(new THREE.BoxGeometry(12.5,.06,1).translate(0,.76,0),new THREE.MeshStandardMaterial({map:rep(TX.wood,6,1),color:'#7a5a3a'}));longT.position.set(2.2,0,-4.2);longT.visible=false;scene.add(longT);
const FX=fxPool(30);
Object.assign(Y,{y41:makeYear('1941'),garbo:makeYear('GARBO'),n27:makeYear('27 AGEN'),jul:makeYear('JULI 1944')}); /* [931] layar bersih: 7 teks -> 4 */
//@@STORY
MUSIC_MODE='spy';PRESET_B='golden';
const PROPER=new Set(['jerman','inggris','spanyol','huan','pujol','lisbon','garbo','normandia','kale','juli','salib','besi','di-dei','em-bi-i']);
const FIX={'huan':'Juan','di-dei':'D-Day','kale':'Calais','em-bi-i':'MBE'};
const t_hookEnd=A('pernah');
/* EXPOSURE SHEET (DIRECT) — id | Aksi | Suara | Kamera | Subjek (titik terang) | Momen puncak
   h1     | medali Jerman jatuh berputar, mendarat di bantal beludru | whoosh + denting | close-up rendah | medali 1 | mendarat (0,6 s)
   h2     | medali Inggris jatuh di sebelahnya | whoosh + denting | sama, dorong masuk | medali 2 | "Inggris"
   h3     | Opa pop-in, hook | pop | hostCam | Opa | "sama"
   y41    | kantor London 1941, angka | timpani | wide kantor | 1941 | "1941"
   pujol  | Pujol menghadap perwira Inggris | langkah + kursi | samping meja | Pujol | "Inggris"
   reject | cap DITOLAK ×3 bertumpuk | cap ×3 | top-down | kertas | "tiga kali"
   q      | Opa bertanya | pop | hostCam | Opa | "ngapain"
   madrid | kantor Madrid, cap DITERIMA, tunjuk ke Inggris | kertas + cap | samping | cap hijau | "diterima"
   lisbon | Pujol duduk di kafe Lisbon (tidak pernah ke Inggris) | burung + trem | wide jalan | Pujol | "Lisbon"
   desk   | buku panduan + jadwal kereta + mesin tik, laporan bertumpuk | mesin tik + kertas | close-up meja | laporan | "kereta"
   mi5    | perwira Inggris membaca laporan, kaget | kertas + pop | samping | wajah kaget | "ngibulin"
   recruit| jabat tangan, "GARBO" | pop + timpani | dua orang | teks | "Garbo"
   agents | 27 agen kardus muncul satu-satu di meja | pop beruntun | iso meja | barisan | "palsu"
   pay    | amplop gaji jatuh ke agen-agen | kertas jatuh | iso meja | amplop | "semuanya"
   dday   | peta Selat: panah kuning ke Normandia "pancingan", panah merah ke Calais | pena + timpani | iso peta | panah | "Kale"
   calais | tentara menunggu di pantai Calais, laut kosong, jam berputar | ombak + jam | wide pantai | laut kosong | "nahan"
   wait   | close-up tentara bosan menatap laut | camar + tik | close-up | wajah | "gak pernah datang"
   game1  | meja panjang, kursi kosong berisi teman khayalan bergaris putus | pop beruntun | dolly sepanjang meja | kursi | "khayalan"
   game2  | Opa: satu negara percaya | pop | hostCam | Opa | "percaya"
   med1   | medali Jerman diletakkan di bantal, "JULI 1944" | denting | close-up | medali 1 | "Salib Besi"
   med2   | medali Inggris di sebelahnya | denting | close-up | medali 2 | "MBE"
   final1 | Opa: ditolak tiga kali | pop | hostCam + kartu | Opa | "ditolak"
   final2 | LOOP: dua medali di bantal (= komposisi hook) | denting | close-up rendah | dua medali | akhir = awal */
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "Mata-mata ini dapet medali dari Jerman..." → 'medali' = MED[0] | flash-forward | whoosh | MC(0) | MED[0] | 1.11s
// h2 | "dan dari Inggris." → 'inggris' = MED[1] | flash-forward | - | MC(1) | MED[1] | 3.40s
// h3 | "Buat kerjaan yang sama." → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// y41 | "Pernah dulu, tahun 1941." → '1941' = Y.y41 | cerita | timpani | O(LO,[3.6,2.4,4.2],[3,2.2,3.4],[0,1.4,-2]) fov46 | Y.y41 | 7.13s
// pujol | "Orang Spanyol, Huan Pujol," → 'pujol' = pujol | cerita | steps,creak |  | pujol | 10.01s
// pujol2 | "pengin jadi mata-mata buat Inggris." → 'mata-mata' = pujol,brit[0] | glide | - |  | pujol,brit[0] | 11.22s
// reject | "Eh, ditolak." → 'ditolak' = REJ | cerita | - | ISO(V(LT.x-.03,LT.y+.01,LT.z+.06),-12,-4,62,.62) | REJ | 13.19s
// reject2 | "Sampai tiga kali." → 'tiga' = REJ | glide | - | ISO(V(LT.x,LT.y+.01,LT.z+.04),4,12,62,.5) | REJ | 14.38s
// q | "Terus dia ngapain?" → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// madrid | "Gak kehabisan akal, dia ngelamar ke Jerman." → 'jerman' = ger,pujol | cerita | paper | O(MD,[-3,1.55,1.6],[-2.6,1.55,1.2],[0,1.3,-1.6]) fov40 | ger,pujol | 19.00s
// acc | "Diterima!" → 'diterima' = ACC | cerita | - | V(MT.x-.05,MT.y+.01,MT.z+.12) fov34 | ACC | 19.75s
// sent | "Disuruh ke Inggris." → 'disuruh' = ger | cerita | whoosh | O(MD,[2.8,1.6,2.8],[2.5,1.6,2.5],[0,1.4,-1.4]) fov46 | ger | 20.59s
// lisbon | "Tapi dia gak pernah ke Inggris." → Opa | opa | steps | O(CF,[4.5,1.7,6.5],[3.8,1.65,5.6],[0,1.2,0]) fov42 | Opa | -
// lisbon2 | "Dia malah di Lisbon," → 'lisbon' = umb,pujol | cerita | - | O(CF,[4.5,1.7,6.5],[3.8,1.65,5.6],[0,1.2,0]) fov42 | umb,pujol | 25.15s
// desk | "ngarang laporan modal buku panduan wisata" → 'panduan' = guide,reports | cerita | type,paper | ISO(V(CT.x+.02,CT.y+.03,CT.z),20,30,48,.75) | guide,reports | 27.25s
// desk2 | "sama jadwal kereta." → 'jadwal' = ttab | glide | type,beep | ISO(V(CT.x+.1,CT.y+.02,CT.z+.05),-10,0,52,.62) | ttab | 28.41s
// mi5 | "Lama-lama Inggris sadar..." → 'sadar' = brit[0] | cerita | paper |  | brit[0] | 30.50s
// mi52 | "ada yang jago banget ngibulin Jerman." → 'ngibulin' = brit[0],brit[1] | glide | pop | O(LO,[-1.6,1.6,.6],[-1.3,1.6,.2],[0,1.5,-2.4]) fov40 | brit[0],brit[1] | 32.73s
// recruit | "Akhirnya dia direkrut juga." → 'direkrut' = pujol,brit[0] | cerita | pop | O(LO,[3.2,1.55,1.6],[2.8,1.55,1.2],[0,1.45,-1.8] fov40 | pujol,brit[0] | 34.73s
// garbo | "Kode namanya: Garbo." → 'garbo' = Y.garbo | glide | - | O(LO,[0,2.2,2.4],[0,2.1,2.0],[0,2.3,-1.2]) fov40 | Y.garbo | 36.98s
// agents | "Bareng Inggris, dia ngarang" → 'ngarang' = AG | cerita | click |  | AG | 38.95s
// agents2 | "dua puluh tujuh agen palsu." → 'agen' = Y.n27 | glide | pop | ISO(V(DT.x+.1,HTOP+.1,DT.z),-4,4,30,.5) | Y.n27 | 40.37s
// pay | "Dan Jerman... ngegaji semuanya." → 'ngegaji' = AG | cerita | paper | ISO(V(DT.x+.1,HTOP+.04,DT.z+.05),-16,-8,s.id===… | AG | 42.65s
// dday | "Puncaknya, Di-Dei 1944." → '1944' = mapG | cerita | timpani | ISO(V(DT.x+.1,HTOP+.02,DT.z),-12,-4,44,1.0) | mapG | 44.98s
// dday2 | "Garbo ngabarin Jerman:" → 'ngabarin' = pujol | cerita | - | O(CF,[1.6,1.4,1.6],[1.4,1.4,1.3],[.6,1.1,-.3]) fov40 | pujol | 46.95s
// dday3 | "pendaratan di Normandia itu cuma pancingan." → 'normandia' = mapG | cerita | - | ISO(V(DT.x+.1,HTOP+.02,DT.z),-12,-4,44,1.0) | mapG | 48.99s
// dday4 | "Serangan aslinya nanti di Kale." → 'kale' = mapG | glide | - | ISO(V(DT.x+.4,HTOP+.02,DT.z-.03),-6,2,50,.5) | mapG | 52.49s
// res | "Hasilnya?" → Opa | opa | waves,tick | Cam(r,O,false) | Opa | -
// calais | "Jerman nahan" → 'nahan' = sold | cerita | - | O(CA,[-2,2.2,14],[-1,2.4,12],[0,1.5,-30]) fov46 | sold | 54.40s
// calais2 | "pasukan besar di Kale..." → 'pasukan' = sold | cerita | - | O(CA,[-6,1.7,6.5],[-5.5,1.7,6],[-3,1.6,1.6]) fov44 | sold | 54.75s
// wait | "nungguin serangan yang gak pernah datang." → 'nungguin' = sold[0] | cerita | gull,tick | O(CA,[-4.2,1.7,6.2],[-4.6,1.7,5.6],[-6.2,1.8,1.6 fov38 | sold[0] | 56.68s
// g0 | "Bayangin deh," → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// game1 | "satu orang ngarang dua puluh tujuh" → 'ngarang' = longT,pujol | cerita | - | P3([-5,1.55,1.4],[8,1.55,1.4],sp) fov42 | longT,pujol | 60.95s
// ghosts2 | "temen khayalan..." → 'khayalan' = GH | glide | - | P3([1,1.5,1.2],[2,1.5,1.2],sp) fov38 | GH | 62.73s
// game2 | "dan satu negara percaya semuanya." → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// med1 | "Juli 1944," → 'juli' = Y.jul | cerita | timpani | MC(0) | Y.jul | 66.08s
// med1b | "Jerman ngasih dia Salib Besi." → 'salib' = MED[0] | glide | - | P3([DT.x+.15,HTOP+.32,DT.z+.6],[DT.x+.15,HTOP+.… fov32 | MED[0] | 68.88s
// med2 | "Gak lama, Inggris ngasih em-bi-i." → 'em-bi-i' = MED[1] | cerita | - | MC(1) | MED[1] | 71.46s
// final1 | "Ditolak tiga kali..." → Opa | opa | stamp | HOSTCAM (Opa) | Opa | -
// final2 | "dapet medali dua kali." | cerita | clang | MC() | - | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[[0,'h1'],[A('dan',1),'h2'],[A('buat',1),'h3'],[A('pernah',1),'y41'],[A('orang',1),'pujol'],[A('pengin'),'pujol2'],[A('eh'),'reject'],[A('sampai'),'reject2'],[A('terus'),'q'],
  [A('gak',1),'madrid'],[A('diterima'),'acc'],[A('disuruh'),'sent'],[A('tapi'),'lisbon'],[A('dia',4),'lisbon2'],[A('ngarang',1),'desk'],[A('sama',2),'desk2'],
  [A('lama-lama'),'mi5'],[A('ada',1),'mi52'],[A('akhirnya'),'recruit'],[A('kode'),'garbo'],[A('bareng'),'agents'],[A('dua',1),'agents2'],[A('dan',2),'pay'],
  [A('puncaknya'),'dday'],[A('garbo',2),'dday2'],[A('pendaratan'),'dday3'],[A('serangan',1),'dday4'],[A('hasilnya'),'res'],[A('jerman',6),'calais'],[A('pasukan'),'calais2'],[A('nungguin'),'wait'],
  [A('bayangin'),'g0'],[A('satu',1),'game1'],[A('temen'),'ghosts2'],[A('dan',3),'game2'],[A('juli'),'med1'],[A('jerman',7),'med1b'],[A('gak',4),'med2'],[A('ditolak',2),'final1'],[A('dapet',2),'final2'],[END+5,'end']];
// [931] sub-shot → set asal
const BASE={pujol2:'pujol',reject2:'reject',acc:'madrid',sent:'madrid',lisbon2:'lisbon',desk2:'desk',mi52:'mi5',garbo:'recruit',agents2:'agents',dday2:'desk',dday3:'dday',dday4:'dday',calais2:'calais',ghosts2:'game1',med1b:'med1'},B=id=>BASE[id]||id;
const HOST_SHOTS=['h3','q','lisbon','res','g0','game2','final1'];
const FLASH_FWD=['h1','h2']; // hook = akhir cerita: dua medali (Jerman 1944 & Inggris), lalu mundur ke 1941
const GLIDE={pujol2:.7,reject2:.5,desk2:.7,mi52:.7,garbo:.6,agents2:.6,dday4:.8,ghosts2:.7,med1b:.7};
CAP_HIDE.push([A('tahun',1),A('1941',1,true)],[A('juli'),A('1944',2,true)]);
const DIPS=[[A('pernah'),'#0b0d14',.25]];
const IRIS=[[A('bayangin'),.5]];
const FLASHES=[];
const T_M1=.62,T_M2=A('inggris',1)+.15,T_ACC=A('diterima'),T_G=A('garbo',1),T_N=A('normandia'),T_C=A('kale',1),T_S1=A('salib'),T_S2=A('em-bi-i');
const T_REJ=[A('ditolak',1),A('ditolak',1)+.6,A('kali',1)];
const IMPACTS=[[T_M1,.06],[T_M2,.06],[A('1941'),.04],...T_REJ.map(x=>[x,.04]),[T_ACC,.05],[T_G,.05],[A('palsu'),.04],[T_C,.05],[T_S1,.05],[T_S2,.05],[A('dua',3),.04]];
const medPos=(i,t,t0)=>{const k=clamp((t-(t0-.5))/.5),e=k<1?k*k:1;return V(DT.x+.2+i*.2,HTOP+.06+(1-e)*.38,DT.z+.02)};
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'golden',creep:.002,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};
  const ISO=(L,az0,az1,el,H)=>{r.pos=CAM.iso(L,lerp(az0,az1,sp),el,H);r.look=L;r.fov=9;r.focus=L;r.fstop=2.8;r.eye=L};
  const MC=(i)=>{const L=V(DT.x+.3,HTOP+.07,DT.z+.02);r.pos=P3([DT.x+.3,HTOP+.42,DT.z+1.05],[DT.x+.3,HTOP+.38,DT.z+.9],sp);r.look=L;r.fov=34;r.focus=L;r.fstop=2.2;r.eye=i===undefined?L:V(DT.x+.2+i*.2,HTOP+.07,DT.z+.02)};
  switch(B(s.id)){
    case 'h1': MC(0);r.roll=-4;r.creep=0;break;
    case 'h2': MC(1);r.roll=3;r.creep=.004;break;
    case 'final2': MC();r.roll=-4;r.creep=0;break;
    case 'med1': MC(0);r.pb='dusk';break;
    case 'med2': MC(1);r.pb='dusk';break;
    case 'y41': O(LO,[3.6,2.4,4.2],[3,2.2,3.4],[0,1.4,-2]);r.preset=.5;r.fill=1.5;r.fov=46;break;
    case 'pujol': case 'mi5': case 'recruit': O(LO,[3.2,1.55,1.6],[2.8,1.55,1.2],[0,1.45,-1.8]);r.preset=.5;r.fill=1.5;r.fov=40;r.focus=V(LO.x,1.5,LO.z-.6);break;
    case 'reject': ISO(V(LT.x-.03,LT.y+.01,LT.z+.06),-12,-4,62,.62);r.preset=.5;r.fill=1.5;break;
    case 'madrid': O(MD,[-3,1.55,1.6],[-2.6,1.55,1.2],[0,1.3,-1.6]);r.preset=.5;r.fill=1.4;r.fov=40;r.focus=V(MD.x,1.3,MD.z-1.4);r.eye=t>T_ACC-.3?V(MT.x-.05,MT.y,MT.z+.12):r.focus;break;
    case 'lisbon': O(CF,[4.5,1.7,6.5],[3.8,1.65,5.6],[0,1.2,0]);r.fov=42;r.focus=V(CF.x,1.2,CF.z);break;
    case 'desk': ISO(V(CT.x+.02,CT.y+.03,CT.z),20,30,48,.75);break;
    case 'agents': case 'pay': ISO(V(DT.x+.1,HTOP+.04,DT.z+.05),-16,-8,s.id==='pay'?44:36,.62);break;
    case 'dday': ISO(V(DT.x+.1,HTOP+.02,DT.z),-12,-4,44,1.0);r.eye=t>T_C-.4?V(DT.x+.47,HTOP,DT.z-.03):V(DT.x-.17,HTOP,DT.z+.12);break;
    case 'calais': O(CA,[-2,2.2,14],[-1,2.4,12],[0,1.5,-30]);r.pb='storm';r.fill=1.4;r.fov=46;r.creep=0;r.eye=V(CA.x,1,CA.z-30);break;
    case 'wait': O(CA,[-4.2,1.7,6.2],[-4.6,1.7,5.6],[-6.2,1.8,1.6]);r.pb='storm';r.fill=1.4;r.fov=38;r.focus=V(CA.x-6.6,1.8,CA.z+1.4);break;
    case 'game1': {r.pos=P3([-5,1.55,1.4],[8,1.55,1.4],sp);r.look=V(r.pos.x+1.2,1.05,-3.4);r.fov=42;r.focus=V(r.pos.x+1.2,1.1,-3.2)}break;
    default: hostCam(r,O,s.id==='final1');
  }
  const room=()=>{r.preset=.5;r.fill=1.5};
  switch(s.id){ // [931] sudut kamera sub-shot
    case 'pujol': O(LO,[1.6,1.6,2.6],[1.4,1.6,2.2],[.4,1.5,.4]);room();r.fov=38;r.focus=V(LO.x+.4,1.5,LO.z+.4);break;
    case 'reject2': ISO(V(LT.x,LT.y+.01,LT.z+.04),4,12,62,.5);room();break;
    case 'acc': {const L=V(MT.x-.05,MT.y+.01,MT.z+.12);r.pos=P3([L.x+.3,L.y+.42,L.z+.5],[L.x+.26,L.y+.38,L.z+.44],sp);r.look=L;r.fov=34;r.preset=.5;r.fill=1.4;r.noBokeh=1}break;
    case 'sent': O(MD,[2.8,1.6,2.8],[2.5,1.6,2.5],[0,1.4,-1.4]);r.preset=.5;r.fill=1.4;r.fov=46;break;
    case 'lisbon': case 'res': hostCam(r,O,false);break;
    case 'desk2': ISO(V(CT.x+.1,CT.y+.02,CT.z+.05),-10,0,52,.62);break;
    case 'mi52': O(LO,[-1.6,1.6,.6],[-1.3,1.6,.2],[0,1.5,-2.4]);room();r.fov=40;break;
    case 'garbo': O(LO,[0,2.2,2.4],[0,2.1,2.0],[0,2.3,-1.2]);room();r.fov=40;break;
    case 'agents2': ISO(V(DT.x+.1,HTOP+.1,DT.z),-4,4,30,.5);break;
    case 'dday2': O(CF,[1.6,1.4,1.6],[1.4,1.4,1.3],[.6,1.1,-.3]);r.fov=40;break;
    case 'dday4': ISO(V(DT.x+.4,HTOP+.02,DT.z-.03),-6,2,50,.5);break;
    case 'calais2': O(CA,[-6,1.7,6.5],[-5.5,1.7,6],[-3,1.6,1.6]);r.pb='storm';r.fill=1.4;r.fov=44;break;
    case 'wait': O(CA,[-4.2,1.7,7.4],[-4.6,1.7,6.8],[-6.6,1.6,1.6]);r.pb='storm';r.fill=1.4;r.fov=44;break;
    case 'ghosts2': r.pos=P3([1,1.5,1.2],[2,1.5,1.2],sp);r.look=V(1.5,1.0,-3.2);r.fov=38;break;
    case 'med1b': r.pos=P3([DT.x+.15,HTOP+.32,DT.z+.6],[DT.x+.15,HTOP+.29,DT.z+.5],sp);r.look=V(DT.x+.1,HTOP+.07,DT.z+.02);r.fov=32;r.pb='dusk';r.noBokeh=1;break;
    case 'med2': r.pos=P3([DT.x+.5,HTOP+.32,DT.z+.6],[DT.x+.5,HTOP+.29,DT.z+.5],sp);r.look=V(DT.x+.5,HTOP+.07,DT.z+.02);r.fov=32;r.pb='dusk';r.noBokeh=1;break;
  }
  r.pos.add(CAM.hand(t,r.pos,r.look,.003,s.i));
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}

// Narasi → Layar (STANDAR 001)
const SUBJ={
  h1:{say:'medali',at:subjBox(MED[0])}, h2:{say:'inggris',at:subjBox(MED[1])}, y41:{say:'1941',at:subjBox(Y.y41)},
  pujol:{say:'pujol',at:subjBox(pujol)}, pujol2:{say:'mata-mata',n:2,at:subjBox(pujol,brit[0])}, reject:{say:'ditolak',at:subjBox(...REJ)}, reject2:{say:'tiga',at:subjBox(...REJ)},
  madrid:{say:'jerman',n:2,at:subjBox(ger,pujol)}, acc:{say:'diterima',at:subjBox(ACC)}, sent:{say:'disuruh',at:subjBox(ger)},
  lisbon2:{say:'lisbon',at:subjBox(umb,pujol)}, desk:{say:'panduan',at:subjBox(guide,reports)}, desk2:{say:'jadwal',at:subjBox(ttab)},
  mi5:{say:'sadar',at:subjBox(brit[0])}, mi52:{say:'ngibulin',at:subjBox(brit[0],brit[1])}, recruit:{say:'direkrut',at:subjBox(pujol,brit[0])}, garbo:{say:'garbo',at:subjBox(Y.garbo)},
  agents:{say:'ngarang',n:2,at:subjBox(...AG)}, agents2:{say:'agen',at:subjBox(Y.n27)}, pay:{say:'ngegaji',at:subjBox(...AG)},
  dday:{say:'1944',at:subjBox(mapG)}, dday2:{say:'ngabarin',at:subjBox(pujol)}, dday3:{say:'normandia',at:subjBox(mapG)}, dday4:{say:'kale',at:subjBox(mapG)},
  calais:{say:'nahan',at:subjBox(...sold)}, calais2:{say:'pasukan',at:subjBox(...sold)}, wait:{say:'nungguin',at:subjBox(sold[0])},
  game1:{say:'ngarang',n:3,at:subjBox(longT,pujol)}, ghosts2:{say:'khayalan',at:subjBox(...GH)},
  med1:{say:'juli',at:subjBox(Y.jul)}, med1b:{say:'salib',at:subjBox(MED[0])}, med2:{say:'em-bi-i',at:subjBox(MED[1])},
};
// QA_OK — ditinjau 6 Des 2026 (contact sheet + frame CAM): temuan qa-clip ini sengaja/positif palsu.
//   PROP/CHAR = kotak-batas grup yang bertumpuk (deret kendaraan, bangunan latar, benda di dalam tenda/ruang, benda parkir di y −200)
//   CAM = kamera di dalam kotak-batas grup besar (interior sengaja: tenda, kabin, terowongan; atau grup latar), frame dicek bersih
//   EDGE = figuran di tepi frame pada shot rapat, bukan subjek
const QA_OK={'*':[],
  acc:["EDGE char:suit"],
  calais:["EDGE char:dutch49"],
  desk2:["EDGE char:suit"],
  garbo:["EDGE char:suit"],
  madrid:["EDGE char:suit"],
  mi5:["EDGE char:suit"],
  mi52:["EDGE char:suit"],
  reject:["EDGE char:officer"],
  reject2:["EDGE char:officer"],
  sent:["EDGE char:suit"]};
// LIGHT_FIX — cahaya terbaca per shot (tools/qa-light.mjs --fix): key = lampu lembut dari kamera, exp = pengali eksposur
const LIGHT_FIX={med1b:{key:0.8,exp:1},med2:{key:2,exp:1},reject:{exp:0.28},med1:{key:0.8,exp:1}};
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>S.whoosh(w)],[T_M1,(S,w)=>{S.clang(w,2400,.35);S.thud(w,.25)}],[T_M2-.45,(S,w)=>S.whoosh(w)],[T_M2,(S,w)=>{S.clang(w,1900,.35);S.thud(w,.25)}],[A('buat'),(S,w)=>S.pop(w)],
  [A('1941'),(S,w)=>S.timpani(w)],[A('orang',1),(S,w)=>{S.steps(w,4,.4,.5,1);S.creak(w+1.4,.5)}],...T_REJ.map(x=>[x,(S,w)=>S.stamp(w)]),[A('terus'),(S,w)=>S.pop(w)],
  [A('gak',1),(S,w)=>S.paper(w,.5)],[T_ACC,(S,w)=>S.stamp(w)],[A('disuruh'),(S,w)=>S.whoosh(w)],[A('tapi'),(S,w)=>{S.steps(w,3,.5,.4,1)}],
  [A('ngarang',1),(S,w)=>{S.type(w,10);S.paper(w+1.6,.5)}],[A('kereta'),(S,w)=>{S.type(w,6);S.beep(w+.6,1800,.25)}],[A('lama-lama'),(S,w)=>S.paper(w,.6)],[A('ngibulin'),(S,w)=>S.pop(w)],
  [A('direkrut'),(S,w)=>S.pop(w)],[T_G,(S,w)=>S.timpani(w)],[A('bareng'),(S,w)=>{for(let i=0;i<9;i++)S.click(w+.2+i*.32,.6)}],[A('palsu'),(S,w)=>S.pop(w)],
  [A('dan',2),(S,w)=>{S.paper(w,.4);S.paper(w+.5,.4);S.paper(w+1,.4)}],[A('puncaknya'),(S,w)=>S.timpani(w+.5)],[T_N,(S,w)=>S.pen(w,.6)],[T_C,(S,w)=>{S.pen(w,.6);S.thud(w+.4,.4)}],
  [A('hasilnya'),(S,w)=>{S.waves(w,4,.6);S.tick(w+.5,8,.4)}],[A('nungguin'),(S,w)=>{S.gull(w+.3);S.tick(w,6,.45)}],[A('bayangin'),(S,w)=>{for(let i=0;i<8;i++)S.pop(w+.2+i*.4)}],[A('dan',3),(S,w)=>S.pop(w)],
  [A('juli'),(S,w)=>S.timpani(w)],[T_S1-.4,(S,w)=>S.whoosh(w)],[T_S1,(S,w)=>S.clang(w,2400,.35)],[T_S2-.4,(S,w)=>S.whoosh(w)],[T_S2,(S,w)=>S.clang(w,1900,.35)],
  [A('ditolak',2),(S,w)=>S.stamp(w)],[A('dapet',2),(S,w)=>S.clang(w+.3,2200,.25)],
];
function ambience(t){const s=shotAt(t).id;const office=['y41','pujol','reject','mi5','recruit','madrid'].includes(s);
  return{engine:0,strain:0,beds:{room:office?.4:0,clock:office?.25:0,city:['lisbon','desk','h3','q','game1','game2','final1'].includes(s)?.3:0,birds:['lisbon','desk'].includes(s)?.35:0,sea:['calais','wait'].includes(s)?.6:0,wind:['calais','wait'].includes(s)?.35:.1,gulls:['calais','wait'].includes(s)?.3:0}}}
//@@UPDATE
  const bid=B(sid);
  const shS=shotAt(t),ltS=t-shS.t0;FX.reset();
  [pujol,...brit,ger,...sold].forEach(c=>c.visible=false);
  // medals: hook (fall and land), med1/med2 (placed again), final2 (both resting — loop)
  {const st={h1:[1,0],h2:[1,1],med1:[1,0],med2:[1,1],final2:[1,1],final1:[1,1]}[bid]||[0,0];const t1=bid==='h1'||bid==='h2'?T_M1:(bid==='med1'||bid==='med2'?T_S1:-99),t2=bid==='h2'?T_M2:(bid==='med2'?T_S2:-99);
   MED.forEach((m,i)=>{m.visible=!!st[i];if(!m.visible)return;const t0=i?t2:t1;m.position.copy(medPos(i,t,t0));m.rotation.set(0,(i?-1:1)*(t<t0?(t0-t)*9:0)+(i?.25:-.2),0)});cush.visible=!!(st[0]||st[1])}
  // London: rejected three times
  if(['pujol','reject','mi5','recruit','y41'].includes(bid)){putC(pujol,LO.x+.4,LO.z+.4,{expr:bid==='reject'?'sad':(bid==='recruit'?'grin':'smirk'),armR:bid==='recruit'?[1.5,.3]:[.3,.2],handR:'open',look:-1},t);
    putC(brit[0],LO.x-.5,LO.z-2.4,{expr:bid==='mi5'&&t>A('ngibulin')?'shock':(bid==='recruit'?'grin':'stern'),armL:bid==='recruit'?[1.5,.3]:[.3,.2],handL:'open',armR:bid==='mi5'?[1.6,1.3]:[.3,.2],handR:'open',look:1},t);if(bid==='mi5')putC(brit[1],LO.x+1.1,LO.z-2.6,{expr:'shock',look:-1},t)}
  REJ.forEach((g,i)=>{g.visible=['reject','pujol'].includes(bid)&&t>T_REJ[i]-.15;if(g.visible){const k=backOut((t-T_REJ[i]+.15)/.25);g.userData.s.scale.setScalar(Math.max(.01,k))}});
  
  pop3D(Y.y41,t,A('1941'),[LO.x,3.2,LO.z-3],1.4,0,bid==='y41');
  // Madrid: accepted
  if(bid==='madrid'){putC(ger,MD.x+.3,MD.z-2.4,{expr:t>T_ACC?'grin':'deadpan',armR:t>A('disuruh')?[2.2,1.2]:[.3,.2],handR:'point',look:1},t);putC(pujol,MD.x-.6,MD.z+.2,{expr:t>T_ACC?'grin':'smirk',look:1},t)}
  ACC.visible=bid==='madrid'&&t>T_ACC-.15;if(ACC.visible)ACC.userData.s.scale.setScalar(Math.max(.01,backOut((t-T_ACC+.15)/.25)));
  // Lisbon café: fake reports
  if(['lisbon','desk'].includes(bid))putC(pujol,CF.x+.8,CF.z-.4,{expr:bid==='desk'?'smirk':'grin',armR:[1.3,1.1],armL:[1.3,1.1],handR:'point',handL:'point',look:-1},t);
  
  reports.children.forEach((p,i)=>p.visible=bid==='desk'&&t>A('ngarang',1)+.4+i*.45);umb.visible=bid!=='desk';
  if(bid==='recruit')pop3D(Y.garbo,t,T_G,[LO.x,2.6,LO.z-1.2],.9,0,t>T_G-.2);else Y.garbo.visible=false;
  // 27 cardboard agents + pay envelopes
  {const on=['agents','pay'].includes(bid);AG.forEach((m,i)=>{const t0=A('bareng')+.15+i*.1;m.visible=on&&t>t0;if(m.visible){const k=backOut((t-t0)/.25);m.scale.setScalar(Math.max(.01,k))}});
   ENVL.forEach((e,i)=>{const t0=A('dan',2)+.2+i*.12;e.visible=bid==='pay'&&t>t0;if(e.visible){const k=clamp((t-t0)/.4);const a=AG[i*2%27].position;e.position.set(a.x,HTOP+.004+(1-k*k)*.4,a.z+.035);e.rotation.y=i*.7+(1-k)*3}})}
  pop3D(Y.n27,t,A('palsu'),[DT.x+.1,HTOP+.28,DT.z-.1],.11,0,bid==='agents');
  // D-Day map: decoy arrow to Normandy, "real" arrow to Calais
  mapG.visible=bid==='dday';AR.forEach((a,i)=>{const t0=i?T_C-.3:T_N-.2,k=smoother(clamp((t-t0)/.7));a.m.geometry.setDrawRange(0,Math.floor(k*30)*6*6);a.h.visible=k>.05;const p=a.c.getPoint(Math.max(.01,k)),d=a.c.getTangent(Math.max(.01,k));a.h.position.copy(p);a.h.quaternion.setFromUnitVectors(V(0,1,0),d)});
  // Calais: waiting for an attack that never comes
  if(['calais','wait'].includes(bid)){sold.forEach((c,i)=>putC(c,CA.x-7.2+i*4.6,CA.z+1.4+(i%2)*.8,{expr:bid==='wait'&&i===0?'deadpan':(i%2?'stern':'deadpan'),look:0,armL:[.25,.2],armR:[.25,.2]},t))}
  hand.rotation.z=-t*1.6;
  // imaginary friends: a long table, empty chairs with dashed outlines
  {const on=bid==='game1';longT.visible=on;CHAIRS.forEach(c=>c.visible=on);GH.forEach((g,i)=>{const t0=A('bayangin')+.2+i*.35;g.visible=on&&t>t0;if(g.visible){g.position.set(-3+i*1.15,.05,-3.0);billboardY(g);g.scale.setScalar(Math.max(.01,backOut((t-t0)/.3)))}});if(on)putC(pujol,-4.4,-2.6,{expr:'grin',armR:[2.4,1.4],handR:'open',look:1},t)}
  pop3D(Y.jul,t,A('juli'),[DT.x+.3,HTOP+.32,DT.z-.05],.14,0,bid==='med1');
  
  const ST={lisbon:'wink',res:'open',g0:'open',h3:'hook',q:'open',game2:'point',final1:'wink'};
  hostDo(t,shS,HOST_SHOTS.includes(sid),ST[sid]||'point',false);
