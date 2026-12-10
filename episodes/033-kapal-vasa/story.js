// 033 — Vasa (Stockholm, 1628): the mightiest warship of its day sank before leaving the harbour. Tone: light, victims mentioned calmly (no drowning shown).
// palet: biru-abu laut Baltik · kayu gelap + merah + emas ukiran · langit pucat · navy-merah Opa
//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
CINE={light:{sun:1.5,hemi:.55,fill:.9,el:[10,26],exp:1.1},bloom:{amt:.45,th:1},grade:{split:.5,warm:.5,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.4,cool:.35},flash:'#ffe2b0',noHookFlash:true};
DIRECT={antic:true,eye:1};
ENVOPT={particles:'leaves',birds:6,wind:1.2,clouds:false};
TOWN.forEach(o=>o.visible=false);
makeGround({kind:'grass',amp:1,hill:12,pads:[[0,-100,60]],tufts:0,rocks:0,seed:33});
const canvasTex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');draw(g);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t};
// ================= HARBOUR world below the land (SY): sea, quay, Stockholm 1628 =================
const SY=-200,SE=V(0,SY,0);const sea=makeSea({pos:SE,color:'#3a6070'});
const QY=SY+1.6,conc=new THREE.MeshStandardMaterial({map:rep(TX.plaster,20,3),color:'#8a8478',roughness:.95});
{const q=mesh(new THREE.BoxGeometry(120,3.6,30).translate(0,-.2,0),conc);q.position.set(0,SY,23);scene.add(q)}
[[-30,32,'#c8a070'],[-18,33,'#b88060'],[-6,34,'#d0b890'],[8,33,'#a87050'],[22,32,'#c0a080'],[36,33,'#b89070']].forEach(([x,z,c],i)=>{const b=formaActor(i%2?'fasad-belanda':'fasad-belanda-kecil',{seed:330+i,lit:.2,tint:c});b.position.set(x,QY,z);b.rotation.y=Math.PI;b.scale.setScalar(.9);scene.add(b)});
for(let i=0;i<8;i++){const p=mesh(new THREE.CylinderGeometry(.18,.22,1.4,8).translate(0,.7,0),new THREE.MeshStandardMaterial({color:'#3a2a1e'}));p.position.set(-35+i*10,QY,8.6);scene.add(p)}
// Vasa: Batavia-type hull at 1:1 (≈47 m hull), red + gold, two rows of gun ports with barrels
function makeVasa(){const v=PK.galleon({scale:1.04,panel:'#8a2a22',trim:'#d8b04a'});const dk=new THREE.MeshStandardMaterial({color:'#15110d',roughness:.85}),br=new THREE.MeshStandardMaterial({color:'#2a2622',metalness:.5,roughness:.5}),gold=new THREE.MeshStandardMaterial({color:'#d8b04a',metalness:.5,roughness:.35});
  const ports=[],guns=[],orn=[];[2.1,4.3].forEach((y,row)=>{for(let i=0;i<12;i++){const x=-13+i*2.3+row*.6;[-1,1].forEach(s=>{ports.push(new THREE.BoxGeometry(.75,.75,.25).translate(x,y,s*5.25));guns.push(new THREE.CylinderGeometry(.13,.16,1.3,8).rotateX(Math.PI/2).translate(x,y,s*5.75))})}});
  for(let i=0;i<18;i++){[-1,1].forEach(s=>orn.push(new THREE.SphereGeometry(.22,6,5).scale(1,1.6,.5).translate(-20+i*.5,9+Math.sin(i)*1.2,s*4.2)))}
  v.add(mesh(mergeGeos(ports),dk,false,false));v.add(mesh(mergeGeos(guns),br));v.add(mesh(mergeGeos(orn),gold));
  // Vasa carvings (≈500 sculptures, gilded on red): statue rows on the transom between the window tiers, herms on the stern corners, a crowning cartouche, carved figures along the upper rail
  {const fig=[],TX0=-23.05,fg=(x,y,z,h,face)=>{const b=new THREE.CapsuleGeometry(h*.16,h*.5,3,6);b.translate(0,h*.42,0);const hd=new THREE.SphereGeometry(h*.15,8,6);hd.translate(0,h*.95,0);[b,hd].forEach(q=>{q.rotateY(face);q.translate(x,y,z);fig.push(q)})};
   [[7.25,5],[9.55,5],[11.85,4]].forEach(([y,n])=>{for(let i=0;i<n+1;i++){const z=(i-n/2)*1.4;fg(TX0,y,z,1.05,0)}});
   [-1,1].forEach(k=>{for(let j=0;j<4;j++)fg(TX0+.2,4.6+j*2.4,k*4.1,1.9,0)});
   const ct=new THREE.SphereGeometry(1,14,10).scale(.35,1.5,1.9);ct.translate(TX0-.1,14.6,0);fig.push(ct);[-1,1].forEach(k=>{const lw=new THREE.CapsuleGeometry(.35,1.1,3,6).rotateX(k*.9);lw.translate(TX0-.1,14.2,k*1.9);fig.push(lw)});
   [-1,1].forEach(k=>{for(let i=0;i<14;i++)fg(-21+i*1.55,9.4+Math.max(0,(-14-(-21+i*1.55)))*.05,k*4.55,.85,k*Math.PI/2)});
   const sc=[];[-1,1].forEach(k=>{for(let i=0;i<10;i++){const t=new THREE.TorusGeometry(.32,.07,5,10,Math.PI*1.4);t.rotateY(k*Math.PI/2);t.translate(-12+i*2.4,6.6,k*5.3);sc.push(t)}});
   v.add(mesh(mergeGeos(fig),gold));v.add(mesh(mergeGeos(sc),gold,false,false))}
  v.userData.ports=[2.1,4.3];return v}
const VASA=makeVasa();scene.add(VASA);
const crowd=[...Array(10)].map((_,i)=>{const c=char3D(['dutch17','tourist','lady','farmer','dutch17','lady','scholar','farmer','tourist','lady'][i],1.75);scene.add(c);return c});
const sailors=[...Array(10)].map(()=>{const c=char3D('fisher',1.74);scene.add(c);return c});
const king=char3D('dutch17',1.86),adm=char3D('english17',1.84),offs=[char3D('admiral',1.82),char3D('english17',1.8)];[king,adm,...offs].forEach(c=>scene.add(c));
const kdoor=new THREE.Group();{kdoor.add(mesh(new THREE.BoxGeometry(2.4,3.6,.3).translate(0,1.8,0),new THREE.MeshStandardMaterial({color:'#4a2a1a',roughness:.7})));kdoor.add(mesh(new THREE.BoxGeometry(2.8,.4,.4).translate(0,3.8,0),new THREE.MeshStandardMaterial({color:'#d8b04a',metalness:.5,roughness:.35})))}kdoor.position.set(-24,QY,30.5);scene.add(kdoor);
const buoy=new THREE.Group();{buoy.add(mesh(new THREE.CylinderGeometry(.5,.7,1.2,12).translate(0,.4,0),new THREE.MeshStandardMaterial({color:'#c0302f'})));buoy.add(mesh(new THREE.CylinderGeometry(.06,.06,2,6).translate(0,1.8,0),new THREE.MeshStandardMaterial({color:'#2a2a2a'})))}buoy.position.set(0,SY,-160);scene.add(buoy);
const DEB=[...Array(8)].map((_,i)=>{const d=i%3?mesh(new THREE.BoxGeometry(2.4,.18,.35),new THREE.MeshStandardMaterial({color:'#5a4030'})):barang('tong',{seed:331+i});d.visible=false;if(!d.parent)scene.add(d);return d});
// seabed (underwater) + wreck + lifting pontoons
const bed=mesh(new THREE.PlaneGeometry(200,200).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#4a4a3e',roughness:1}),false,true);bed.position.set(0,SY-32,-120);scene.add(bed);
const WRECK=makeVasa();WRECK.traverse(o=>{if(o.isMesh&&o.material&&o.material.color){o.material=o.material.clone();o.material.color.multiplyScalar(.55)}});scene.add(WRECK);
const PON=[-1,1].map(s=>{const p=mesh(new THREE.BoxGeometry(18,3,5).translate(0,0,0),new THREE.MeshStandardMaterial({color:'#5a5a52',roughness:.8}));p.position.set(0,SY+.6,-120+s*9);scene.add(p);return p});
const CAB=[...Array(6)].map(()=>{const c=mesh(new THREE.CylinderGeometry(.06,.06,1,5).translate(0,.5,0),new THREE.MeshStandardMaterial({color:'#2a2622'}),false,false);scene.add(c);return c});
// Opa on the quay + display desk (toy motorbike with bicycle wheels)
const OP=V(2.7,QY,18),DT=V(3.65,QY,16.9),HTOP=QY+.795;const dsk=PK.desk();dsk.position.copy(DT);scene.add(dsk);
const moto=new THREE.Group();{const red=new THREE.MeshStandardMaterial({color:'#c0302f',roughness:.35,metalness:.3}),ch=new THREE.MeshStandardMaterial({color:'#c8ccd0',metalness:.8,roughness:.25}),blk=new THREE.MeshStandardMaterial({color:'#1b1b1b',roughness:.6});
  moto.add(mesh(new THREE.BoxGeometry(.26,.07,.07).translate(0,.12,0),red));moto.add(mesh(new THREE.SphereGeometry(.06,14,10).scale(1.4,.8,.9).translate(.02,.17,0),red));moto.add(mesh(new THREE.BoxGeometry(.12,.03,.06).translate(-.08,.18,0),blk));
  moto.add(mesh(new THREE.CylinderGeometry(.006,.006,.12,6).rotateX(Math.PI/2).translate(.12,.22,0),ch));moto.add(mesh(new THREE.CylinderGeometry(.006,.006,.12,6).rotateZ(.5).translate(.1,.17,0),ch));
  moto.add(mesh(new THREE.CylinderGeometry(.015,.02,.1,8).rotateZ(Math.PI/2).translate(-.14,.09,.04),ch));[[.13,.035],[-.12,.035]].forEach(([x,y])=>moto.add(mesh(new THREE.TorusGeometry(.03,.004,6,20).translate(x,y,0),blk)))}
scene.add(moto);
// ================= MUSEUM (ground world, MU): dark hall, the raised Vasa, visitors =================
const MU=V(0,0,-100);
{const hall=mesh(new THREE.BoxGeometry(90,50,50).translate(0,25,0),new THREE.MeshStandardMaterial({color:'#2a2622',roughness:.95,side:THREE.BackSide}));hall.position.copy(MU);scene.add(hall);
 const fl=mesh(new THREE.PlaneGeometry(90,50).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#3a332c',roughness:.9}),false,true);fl.position.set(MU.x,.06,MU.z);scene.add(fl);
 [[-20,30,10],[20,30,10],[0,34,-10]].forEach(([x,y,z])=>{const s=new THREE.SpotLight('#ffe6c0',900,90,.6,.5,1.4);s.position.set(MU.x+x,y,MU.z+z);s.target.position.set(MU.x,8,MU.z);scene.add(s,s.target)})}
const MVASA=makeVasa();MVASA.position.set(MU.x,1.5,MU.z-4);scene.add(MVASA);{[-12,0,12].forEach(x=>{const c=mesh(new THREE.BoxGeometry(1.2,1.6,8).translate(0,.8,0),new THREE.MeshStandardMaterial({color:'#4a4038'}));c.position.set(MU.x+x,0,MU.z-4);scene.add(c)})}
const visitors=[...Array(8)].map((_,i)=>{const c=char3D(['tourist','lady','tourist','scholar','lady','tourist','farmer','lady'][i],1.74);scene.add(c);return c});
const FX=fxPool(60);
Object.assign(Y,{y28:makeYear('1628'),km:makeYear('1,3 KM'),y333:makeYear('333 TAHUN'),p98:makeYear('98% ASLI')}); /* [933] layar bersih: 7 teks -> 4 */
//@@STORY
MUSIC_MODE='march';PRESET_B='golden';
const PROPER=new Set(['stockholm','swedia','agustus','vasa']);
const FIX={};
const t_hookEnd=A('pernah');
/* EXPOSURE SHEET (DIRECT) — id | Aksi | Suara | Kamera | Subjek (titik terang) | Momen puncak
   h1     | Vasa megah berlayar ke kamera lalu oleng besar | ombak + derit kayu + angin | rendah di permukaan air | haluan | oleng (1,6 s)
   h2     | tiang-tiang tenggelam, gelembung | gelembung + splash | dekat air | tiang | "tenggelam"
   h3     | Opa pop-in | pop | Opa di dermaga | Opa | "pelabuhan"
   y28    | galangan Stockholm 1628, kapal di dermaga | palu + camar + timpani | crane | angka | "1628"
   king   | raja menunjuk kapal dengan bangga | pop | medium | raja | "sangar"
   decks  | dua deret lubang meriam + ukiran emas | dentang logam | close-up lambung | meriam | "ukiran"
   heavy  | Opa: kebayang beratnya? | pop | Opa | Opa | "beratnya"
   test1  | laksamana memberi aba-aba, 30 pelaut lari kiri-kanan di dek | langkah banyak + derit | di dek | pelaut | "bolak-balik"
   test2  | wide: kapal goyang makin parah, laksamana menghentikan | derit keras + teriakan | wide samping | kapal miring | "dihentiin"
   report | perwira di depan pintu raja, saling geleng | langkah + diam | medium | pintu | "enggak"
   launch | penonton di dermaga, "10 AGUSTUS" | sorak | dari dermaga | penonton | "nonton"
   depart | kapal berangkat, meriam menembak salam | dentum ×4 + asap | wide | asap | "salam"
   wind   | pelampung "1,3 KM", angin bertiup, kapal miring | angin kencang + derit | wide samping | kapal | "miring"
   flood  | air masuk lewat lubang meriam bawah | air menyembur | close-up lambung | lubang | "lubang"
   sink   | kapal tenggelam, tiang terakhir | gelembung + gemuruh air | wide | tiang | "tenggelam"
   quiet  | laut tenang, puing mengapung (hormat) | angin pelan + camar | statis | puing | "korban" (tenang)
   game1  | Opa + motor mainan keren di meja | pop | XCAM | motor | "keren"
   game2  | close-up ban sepeda kecil, motor belok → jatuh | derit + jatuh | close-up | motor | "jatuh"
   lucky  | bangkai Vasa di dasar laut dingin | gelembung pelan | bawah air | bangkai | "dingin"
   raise  | bangkai diangkat kabel ponton, "333 TAHUN" | derek + air | bawah→permukaan | kapal naik | "diangkat"
   pct    | Vasa di museum gelap, "98% ASLI" | gema aula | crane | lambung | "asli"
   final1 | Opa di museum | pop | medium | Opa | "dua kilometer"
   final2 | LOOP: haluan Vasa dari bawah (= frame pertama hook), "JUTAAN ORANG" | gema + sorak pelan | rendah | haluan | akhir = awal */
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "Kapal perang termegah di zamannya..." → 'kapal' = VASA | flash-forward | waves,wind,creak,splash | P3([10,SY+1.6,-14],[9,SY+1.8,-16],sp) fov46 | VASA | 0.00s
// h2 | "tenggelam" → 'tenggelam' = VASA | flash-forward | bubbles,splashBig | V(6,SY+1.4,-22) fov44 | VASA | 2.56s
// h3 | "sebelum keluar pelabuhan." → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// y28 | "Pernah dulu, tahun 1628," → '1628' = Y.y28 | cerita | timpani,gull,dig | P3([26,SY+12,-30],[22,SY+10,-26],sp) fov46 | Y.y28 | 6.04s
// sthlm | "di Stockholm, Swedia." → 'stockholm' = VASA | cerita | - | P3([40,SY+20,-50],[36,SY+18,-46],sp) fov50 | VASA | 7.67s
// king | "Rajanya pengin kapal paling sangar:" → 'rajanya' = king | cerita | pop | O(V(-8,QY,9.8),[2.4,1.4,4.6],[2.1,1.45,4],[-.4,2 fov42 | king | 9.11s
// decks | "dua dek penuh meriam," → 'meriam' = VASA | cerita | clang | O(SHIP,[6,1.2,13],[3,1.6,12],[0,3.4,4]) fov40 | VASA | 12.35s
// carve | "ukiran di mana-mana." → 'ukiran' = VASA | glide | clang | P3([-52,SY+9.5,16],[-50,SY+9.5,14.5],sp) fov40 | VASA | 12.89s
// heavy | "Kebayang gak beratnya?" → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// test1 | "Sebelum berlayar, laksamananya bikin tes:" → 'laksamananya' = adm | cerita | pop | O(SHIP,[-9,12.5,16],[-8,12.2,14.8],[1,7.4,0]) fov48 | adm | 17.04s
// run | "tiga puluh orang disuruh lari bolak-balik di …" → 'lari' = sailors | cerita | steps,creak | O(SHIP,[-9,12.5,16],[-8,12.2,14.8],[1,7.4,0]) fov48 | sailors | 20.14s
// test2 | "Eh, kapalnya goyang parah." → 'goyang' = VASA | cerita | creak,crowd | P3([-6,SY+3,-30],[-6,SY+3.4,-28],sp) fov40 | VASA | 22.73s
// stop | "Tesnya buru-buru dihentiin." → 'dihentiin' = adm | cerita | - | P3([-15.5,SY+10.2,-3.5],[-15.8,SY+10.1,-3],sp) fov38 | adm | 24.72s
// report | "Terus dilaporin ke raja?" → Opa | opa | steps | O(V(-24,QY,30.5),[1.2,1.6,-6],[1,1.6,-5.2],[0,1. fov40 | Opa | -
// nobody | "Enggak. Gak ada yang berani." → 'berani' = offs | cerita | pop | O(V(-24,QY,30.5),[1.2,1.6,-6],[1,1.6,-5.2],[0,1. fov40 | offs | 28.96s
// launch | "Sepuluh Agustus," → 'agustus' = crowd | cerita | cheer,crowd | O(V(0,QY,14),[-10,1.7,4],[-9,1.8,3.4],[2,1.6,-1] fov44 | crowd | 30.16s
// launch2 | "orang-orang nonton di pinggir pelabuhan." → 'nonton' = crowd.slice(3,7 | glide | - | O(V(-2,QY,13),[2,1.6,4.5],[1.7,1.6,4],[0,1.6,0]) fov42 | crowd.slice(3,7 | 31.34s
// depart | "Kapal berangkat, meriam nembak salam." → 'nembak' = VASA | cerita | creak | P3([24,SY+4,8],[22,SY+5,6],sp) fov48 | VASA | 34.73s
// wind | "Baru jalan sekitar satu koma tiga kilometer..." → 'kilometer' = Y.km | cerita | waves | P3([SHIP.x+34,SY+5,SHIP.z+18],[SHIP.x+32,SY+5,S… fov46 | Y.km | 37.87s
// gust | "angin bertiup." → 'angin' = VASA | glide | - | P3([SHIP.x+12,SY+16,SHIP.z+14],[SHIP.x+11,SY+16… fov46 | VASA | 39.01s
// tilt | "Kapalnya miring." → 'miring' = VASA | cerita | - | V(SHIP.x+20,SY+2,SHIP.z-14) fov44 | VASA | 40.65s
// flood | "Air masuk lewat lubang meriam." → 'lubang' = VASA | cerita | - | V(SHIP.x+14,SY+2.4,SHIP.z+10) fov40 | VASA | 42.37s
// sink | "Dan Vasa tenggelam." → 'tenggelam' = VASA | cerita | - | P3([SHIP.x+40,SY+4,SHIP.z+30],[SHIP.x+38,SY+4.5… fov44 | VASA | 44.09s
// quiet | "Sekitar tiga puluh orang ikut jadi korban." → 'korban' = DEB | cerita | wind,gull | V(30,SY+3,-150) fov44 | DEB | 47.06s
// game1 | "Bayangin deh, bikin" → Opa | opa | pop | XC() | Opa | -
// moto1 | "motor paling keren se-kampung..." → 'motor' = moto | cerita | engineProp | V(0,.08,0)) fov34 | moto | 49.08s
// game2 | "tapi bannya kecil kayak sepeda." → 'bannya' = moto | cerita | scrape | V(0,.08,0)) fov36 | moto | 51.63s
// fall | "Belok dikit, jatuh." → 'jatuh' = moto | glide | - | V(0,.06,0)) fov36 | moto | 54.35s
// lucky | "Untungnya, lautnya dingin dan payau." → 'dingin' = WRECK | cerita | bubbles | P3([24,SY-24,-100],[20,SY-25,-104],sp) fov48 | WRECK | 56.19s
// worm | "Kayunya gak dimakan cacing." → 'kayunya' = WRECK | glide | - | P3([12,SY-25,-106],[11.4,SY-25.3,-106.8],sp) fov40 | WRECK | 57.55s
// raise | "Tiga ratus tiga puluh tiga tahun kemudian," → 'tahun' = Y.y333 | cerita | timpani | P3([30,SY-6,-96],[28,SY-2,-98],sp) fov50 | Y.y333 | 61.10s
// lift | "Vasa diangkat." → 'diangkat' = WRECK | glide | - | V(16,WRECK.position.y+4,-104) fov46 | WRECK | 62.41s
// pct | "Sembilan puluh delapan persen masih asli." → 'persen' = Y.p98 | cerita | timpani | O(MU,[26,6,30],[20,9,26],[0,10,-4]) fov48 | Y.p98 | 64.53s
// final1 | "Kapal yang gagal jalan dua kilometer..." → Opa | opa | pop | O(MU,[6.8,1.8,14.4],[6.5,1.8,13.8],[6.2,2,8.5]) fov40 | Opa | -
// final2 | "sekarang didatengin jutaan orang." | cerita | crowd | O(MU,[26,1.2,4],[25.5,1.3,3.5],[0,9,-4]) fov46 | - | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[[0,'h1'],[A('tenggelam',1),'h2'],[A('sebelum',1),'h3'],[A('pernah'),'y28'],[A('di',2),'sthlm'],[A('rajanya'),'king'],[A('dua',1),'decks'],[A('ukiran'),'carve'],[A('kebayang'),'heavy'],
  [A('sebelum',2),'test1'],[A('tiga',1),'run'],[A('eh'),'test2'],[A('tesnya'),'stop'],[A('terus'),'report'],[A('enggak'),'nobody'],
  [A('sepuluh'),'launch'],[A('orang-orang'),'launch2'],[A('kapal',3),'depart'],[A('baru'),'wind'],[A('angin'),'gust'],[A('kapalnya',2),'tilt'],[A('air'),'flood'],[A('dan',1),'sink'],[A('sekitar',2),'quiet'],
  [A('bayangin'),'game1'],[A('motor'),'moto1'],[A('tapi'),'game2'],[A('belok'),'fall'],[A('untungnya'),'lucky'],[A('kayunya'),'worm'],[A('tiga',4),'raise'],[A('vasa',2),'lift'],[A('sembilan'),'pct'],
  [A('kapal',4),'final1'],[A('sekarang'),'final2'],[END+5,'end']];
// [933] sub-shot → set asal
const BASE={sthlm:'y28',carve:'decks',run:'test1',stop:'test1',nobody:'report',launch2:'launch',gust:'wind',tilt:'wind',moto1:'game1',fall:'game2',worm:'lucky',lift:'raise'},B=id=>BASE[id]||id;
const HOST_SHOTS=['h3','heavy','report','game1','final1'];
const FLASH_FWD=['h1','h2']; // hook = cuplikan klimaks: Vasa berlayar lalu tenggelam (10 Agustus), lalu mundur ke 1628
const GLIDE={carve:.7,launch2:.7,gust:.7,worm:.8,lift:.7,fall:.6};
CAP_HIDE.push([A('tahun',1),A('1628',1,true)],[A('sembilan'),A('persen',1,true)]);
const DIPS=[[A('pernah'),'#0b0d14',.25],[A('untungnya'),'#0b0d14',.25]];
const IRIS=[[A('bayangin'),.5]];
const FLASHES=[];
const T_STOP=A('dihentiin'),T_SAL=A('salam'),T_GUST=A('angin'),T_TILT=A('miring'),T_AIR=A('lubang'),T_SINK=A('tenggelam',2),T_FALL=A('jatuh'),T_UP=A('diangkat');
const IMPACTS=[[1.6,.05],[A('tenggelam',1),.05],[A('1628'),.04],[A('ukiran'),.04],[A('parah'),.05],[T_STOP,.04],[A('enggak'),.04],[T_SAL,.06],[T_SAL+.35,.05],[T_GUST,.05],[T_AIR,.05],[T_SINK,.06],[T_FALL,.06],[T_UP,.04],[A('asli'),.04]];
// ship state: position along the sail-out path, roll, sink depth
function vasa(t,sid){let x=-6,z=1.5,ry=0,roll=0,sink=0,pitch=0;
  if(['h1','h2'].includes(sid)){const u=t;ry=Math.PI/2;x=-4;z=-60+u*7;roll=u<1?Math.sin(u*2)*.04:-.42*smoother(clamp((u-1)/.8))+Math.sin(u*5)*.03;if(sid==='h2'){sink=Math.pow(Math.max(0,t-A('tenggelam',1)),1.6)*6;roll=-.6}}
  else if(['test1','test2'].includes(sid)){const k=clamp((t-A('sebelum',2))/(T_STOP-A('sebelum',2)));roll=Math.sin(t*2.3)*(.04+k*.16)*(t>T_STOP?Math.exp(-(t-T_STOP)*1.2):1)}
  else if(['depart','wind','flood','sink'].includes(sid)){const u=t-A('kapal',3);ry=Math.PI/2;x=-6+Math.min(u,12)*.6;z=1.5-u*6.5;const g=smoother(clamp((t-T_GUST)/1.2));roll=-g*.32-smoother(clamp((t-T_AIR)/2))*.25+Math.sin(t*1.7)*.02;sink=Math.pow(Math.max(0,t-T_SINK+.3),1.5)*5;pitch=sink>0?-.08:0}
  return {x,z,ry,roll,sink,pitch}}
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'golden',creep:.002,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};
  const OPC=(card)=>{O(OP,[card?1.2:.5,1.8,5.4],[card?1.1:.45,1.78,5.0],[card?.8:.15,2.0,-.6]);r.fov=40;r.dof=.35;r.focus=OP.clone().add(V(0,1.6,0))};
  const XC=()=>{r.pos=P3([3.05,QY+1.8,21.9],[3.05,QY+1.78,21.5],sp);r.look=V(3.05,QY+1.55,17.2);r.fov=40;r.focus=V(DT.x+.3,QY+1,DT.z);r.fstop=2.4;r.eye=V(DT.x+.3,HTOP+.1,DT.z)};
  const vs=vasa(t,B(s.id)),SHIP=V(vs.x,SY,vs.z);
  switch(B(s.id)){
    case 'h1': r.pos=P3([10,SY+1.6,-14],[9,SY+1.8,-16],sp);r.look=V(-4,SY+8,-52+t*7);r.fov=46;r.creep=0;r.roll=t>1?-4:0;r.eye=V(-4,SY+6,-52+t*7);break;
    case 'h2': r.pos=V(6,SY+1.4,-22);r.look=V(-4,SY+9-vs.sink*.5,-44);r.fov=44;r.creep=0;r.roll=-5;break;
    case 'y28': r.pos=P3([26,SY+12,-30],[22,SY+10,-26],sp);r.look=V(-6,SY+7,6);r.fov=46;r.creep=0;break;
    case 'king': O(V(-8,QY,9.8),[2.4,1.4,4.6],[2.1,1.45,4],[-.4,2.4,-4]);r.fov=42;r.focus=V(-8,QY+1.6,9.8);break;
    case 'decks': O(SHIP,[6,1.2,13],[3,1.6,12],[0,3.4,4]);r.fov=40;r.creep=0;r.eye=V(SHIP.x,SY+3.3,5.3);break;
    case 'test1': O(SHIP,[-9,12.5,16],[-8,12.2,14.8],[1,7.4,0]);r.fov=48;r.roll=vs.roll*30;r.creep=0;break;
    case 'test2': r.pos=P3([-6,SY+3,-30],[-6,SY+3.4,-28],sp);r.look=V(-6,SY+6,1);r.fov=40;r.creep=0;r.eye=V(-6,SY+8,1);break;
    case 'report': O(V(-24,QY,30.5),[1.2,1.6,-6],[1,1.6,-5.2],[0,1.8,0]);r.fov=40;r.focus=V(-24,QY+1.8,30);break;
    case 'launch': O(V(0,QY,14),[-10,1.7,4],[-9,1.8,3.4],[2,1.6,-1]);r.fov=44;break;
    case 'depart': r.pos=P3([24,SY+4,8],[22,SY+5,6],sp);r.look=V(SHIP.x,SY+8,SHIP.z);r.fov=48;r.creep=0;r.eye=V(SHIP.x,SY+4,SHIP.z+3);break;
    case 'wind': r.pos=P3([SHIP.x+34,SY+5,SHIP.z+18],[SHIP.x+32,SY+5,SHIP.z+16],sp);r.look=V(SHIP.x,SY+9,SHIP.z);r.fov=46;r.creep=0;if(t>T_GUST)r.pos.add(CAM.shake(t,.03,1,4));break;
    case 'flood': r.pos=V(SHIP.x+14,SY+2.4,SHIP.z+10);r.look=V(SHIP.x+5.2,SY+2.4,SHIP.z);r.fov=40;r.creep=0;r.roll=-6;r.eye=r.look;break;
    case 'sink': r.pos=P3([SHIP.x+40,SY+4,SHIP.z+30],[SHIP.x+38,SY+4.5,SHIP.z+28],sp);r.look=V(SHIP.x,SY+6,SHIP.z);r.fov=44;r.creep=0;break;
    case 'quiet': r.pos=V(30,SY+3,-150);r.look=V(-2,SY+.8,-196);r.fov=44;r.creep=.001;r.pb='dusk';r.fill=1.3;break;
    case 'game1': XC();break;
    case 'game2': {const L=moto.position.clone().add(V(0,.08,0));r.pos=P3([L.x+.1,L.y+.22,L.z+.95],[L.x+.08,L.y+.2,L.z+.8],sp);r.look=L;r.fov=36;r.focus=L;r.fstop=2.2;r.eye=L}break;
    case 'lucky': r.pos=P3([24,SY-24,-100],[20,SY-25,-104],sp);r.look=V(0,SY-28,-120);r.pb='deep';r.fill=1.3;r.fov=48;r.creep=0;break;
    case 'raise': r.pos=P3([30,SY-6,-96],[28,SY-2,-98],sp);r.look=V(0,WRECK.position.y+6,-120);r.pb=WRECK.position.y>SY-6?'golden':'deep';r.fov=50;r.creep=0;break;
    case 'pct': O(MU,[26,6,30],[20,9,26],[0,10,-4]);r.preset=.4;r.pb='night';r.fill=1.6;r.fov=48;r.creep=0;r.eye=V(MU.x,10,MU.z-4);break;
    case 'final1': O(MU,[6.8,1.8,14.4],[6.5,1.8,13.8],[6.2,2,8.5]);r.preset=.4;r.pb='night';r.fill=1.6;r.fov=40;r.focus=V(MU.x+6.2,1.6,MU.z+9);break;
    case 'final2': O(MU,[26,1.2,4],[25.5,1.3,3.5],[0,9,-4]);r.preset=.4;r.pb='night';r.fill=1.6;r.fov=46;r.creep=0;r.eye=V(MU.x+22,9,MU.z-4);break;
    default: OPC(['h3'].includes(s.id));
  }
  switch(s.id){ // [933] sudut kamera sub-shot
    case 'y28': r.pos=P3([30,SY+10,-40],[26,SY+9,-36],sp);r.look=V(-6,SY+12,2);r.fov=50;r.creep=0;break;
    case 'king': O(V(-8,QY,9.8),[3.2,1.5,6],[2.8,1.5,5.4],[-.4,1.7,-2]);r.fov=44;r.focus=V(-8,QY+1.6,9.8);break;
    case 'sthlm': r.pos=P3([40,SY+20,-50],[36,SY+18,-46],sp);r.look=V(-10,SY+4,20);r.fov=50;r.creep=0;break;
    case 'carve': r.pos=P3([-52,SY+9.5,16],[-50,SY+9.5,14.5],sp);r.look=V(-30,SY+8.5,0);r.fov=40;r.fov=34;r.creep=0;break;
    case 'test1': {r.pos=P3([-16,SY+10.1,5.2],[-16.3,SY+10.1,4.9],sp);r.look=V(-19.5,SY+9.6,1.5);r.fov=40;r.creep=0}break;
    case 'stop': {r.pos=P3([-15.5,SY+10.2,-3.5],[-15.8,SY+10.1,-3],sp);r.look=V(-19.5,SY+9.6,1.5);r.fov=38;r.creep=0}break;
    case 'report': OPC(false);break;
    case 'launch2': O(V(-2,QY,13),[2,1.6,4.5],[1.7,1.6,4],[0,1.6,0]);r.fov=42;break;
    case 'gust': r.pos=P3([SHIP.x+12,SY+16,SHIP.z+14],[SHIP.x+11,SY+16,SHIP.z+12],sp);r.look=V(SHIP.x,SY+18,SHIP.z);r.fov=46;r.creep=0;break;
    case 'tilt': r.pos=V(SHIP.x+20,SY+2,SHIP.z-14);r.look=V(SHIP.x,SY+6,SHIP.z);r.fov=44;r.creep=0;r.pos.add(CAM.shake(t,.03,1,4));break;
    case 'moto1': {const L=moto.position.clone().add(V(0,.08,0));r.pos=P3([L.x+.35,L.y+.35,L.z+.9],[L.x+.3,L.y+.32,L.z+.8],sp);r.look=L;r.fov=34;r.noBokeh=1;r.fill=1.9}break;
    case 'game2': {const L=moto.position.clone().add(V(0,.08,0));r.pos=P3([L.x+.1,L.y+.22,L.z+.95],[L.x+.08,L.y+.2,L.z+.8],sp);r.look=L;r.fov=36;r.noBokeh=1;r.fill=1.9}break;
    case 'fall': {const L=moto.position.clone().add(V(0,.06,0));r.pos=P3([L.x-.4,L.y+.25,L.z+.8],[L.x-.35,L.y+.22,L.z+.7],sp);r.look=L;r.fov=36;r.noBokeh=1;r.fill=1.9}break;
    case 'worm': r.pos=P3([12,SY-25,-106],[11.4,SY-25.3,-106.8],sp);r.look=V(0,SY-28,-120);r.pb='deep';r.fill=1.9;r.fov=40;r.creep=0;break;
    case 'lift': r.pos=V(16,WRECK.position.y+4,-104);r.look=V(0,WRECK.position.y+3,-120);r.pb='deep';r.fill=1.6;r.fov=46;r.creep=0;break;
    case 'pct': O(MU,[36,8,40],[30,10,34],[0,15,-4]);r.preset=.4;r.pb='night';r.fill=1.6;r.fov=54;r.creep=0;break;
  }
  r.pos.add(CAM.hand(t,r.pos,r.look,.003,s.i));
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}

// Narasi → Layar (STANDAR 001)
const SUBJ={
  h1:{say:'kapal',at:subjBox(VASA)}, h2:{say:'tenggelam',at:subjBox(VASA)}, y28:{say:'1628',at:subjBox(Y.y28)}, sthlm:{say:'stockholm',at:subjBox(VASA)},
  king:{say:'rajanya',at:subjBox(king)}, decks:{say:'meriam',at:subjBox(VASA)}, carve:{say:'ukiran',at:subjBox(VASA)},
  test1:{say:'laksamananya',at:subjBox(adm)}, run:{say:'lari',at:subjBox(...sailors)}, test2:{say:'goyang',at:subjBox(VASA)}, stop:{say:'dihentiin',at:subjBox(adm)}, nobody:{say:'berani',at:subjBox(...offs)},
  launch:{say:'agustus',at:subjBox(...crowd)}, launch2:{say:'nonton',at:subjBox(...crowd.slice(3,7))}, depart:{say:'nembak',at:subjBox(VASA)},
  wind:{say:'kilometer',at:subjBox(Y.km)}, gust:{say:'angin',at:subjBox(VASA)}, tilt:{say:'miring',at:subjBox(VASA)}, flood:{say:'lubang',at:subjBox(VASA)}, sink:{say:'tenggelam',n:2,at:subjBox(VASA)},
  quiet:{say:'korban',at:subjBox(...DEB)}, moto1:{say:'motor',at:subjBox(moto)}, game2:{say:'bannya',at:subjBox(moto)}, fall:{say:'jatuh',at:subjBox(moto)},
  lucky:{say:'dingin',at:subjBox(WRECK)}, worm:{say:'kayunya',at:subjBox(WRECK)}, raise:{say:'tahun',n:2,at:subjBox(Y.y333)}, lift:{say:'diangkat',at:subjBox(WRECK)}, pct:{say:'persen',at:subjBox(Y.p98)},
};
// QA_OK — ditinjau 6 Des 2026 (contact sheet + frame CAM): temuan qa-clip ini sengaja/positif palsu.
//   PROP/CHAR = kotak-batas grup yang bertumpuk (deret kendaraan, bangunan latar, benda di dalam tenda/ruang, benda parkir di y −200)
//   CAM = kamera di dalam kotak-batas grup besar (interior sengaja: tenda, kabin, terowongan; atau grup latar), frame dicek bersih
//   EDGE = figuran di tepi frame pada shot rapat, bukan subjek
const QA_OK={'*':["CAM  in Mesh@0,-200,23", "CAM  in Mesh@0,0,-100", "CAM  in galleon@-6,-200,2", "CHAR char:english17 menembus galleon@-6,-200,2", "CHAR char:farmer menembus Mesh@0,0,-100", "CHAR char:fisher menembus galleon@-6,-200,2", "CHAR char:host menembus Mesh@0,0,-100", "CHAR char:lady menembus Mesh@0,0,-100", "CHAR char:scholar menembus Mesh@0,0,-100", "CHAR char:tourist menembus Mesh@0,0,-100", "PROP Mesh@-5,-198,9 × galleon@-6,-200,2", "PROP Mesh@0,0,-100 × Mesh@-12,0,-104", "PROP Mesh@0,0,-100 × Mesh@0,0,-104", "PROP Mesh@0,0,-100 × Mesh@12,0,-104", "PROP Mesh@0,0,-100 × galleon@0,2,-104", "PROP galleon@0,-227,-120 × Mesh@0,-222,-115", "PROP galleon@0,-227,-120 × Mesh@0,-222,-125", "PROP galleon@0,-230,-120 × Mesh@0,-225,-115", "PROP galleon@0,-230,-120 × Mesh@0,-225,-125", "PROP galleon@0,-230,-120 × Mesh@12,-225,-115", "PROP galleon@0,2,-104 × Mesh@-12,0,-104", "PROP galleon@0,2,-104 × Mesh@0,0,-104", "PROP galleon@0,2,-104 × Mesh@12,0,-104"],
  launch:["EDGE char:dutch17", "EDGE char:farmer"],
  run:["EDGE char:fisher"],
  test2:["EDGE char:fisher"]};
// LIGHT_FIX — cahaya terbaca per shot (tools/qa-light.mjs --fix): key = lampu lembut dari kamera, exp = pengali eksposur
const LIGHT_FIX={king:{key:2.8,exp:1.2},decks:{key:2,exp:1},carve:{key:2.8,exp:1},test1:{key:0.8,exp:1},stop:{key:0.8,exp:1},nobody:{key:0.8,exp:1},launch2:{key:0.8,exp:1},flood:{key:0.8,exp:1},lucky:{key:0.8,exp:1},worm:{key:2.8,exp:1.2},moto1:{key:0.8,exp:1}};
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.waves(w,3,.8);S.wind(w,2.6,.6);S.creak(w+.4,1)}],[1.6,(S,w)=>{S.creak(w,1.2);S.splash(w+.3,.6)}],[A('tenggelam',1),(S,w)=>{S.bubbles(w,1.4,.8);S.splashBig(w+.1)}],[A('sebelum',1),(S,w)=>S.pop(w)],
  [A('1628'),(S,w)=>{S.timpani(w);S.gull(w+.5)}],[A('pernah'),(S,w)=>S.dig(w+.6,3,.4)],[A('rajanya'),(S,w)=>S.pop(w+.3)],[A('meriam',1),(S,w)=>S.clang(w,300,.4)],[A('ukiran'),(S,w)=>S.clang(w,1800,.25)],
  [A('kebayang'),(S,w)=>S.pop(w)],[A('laksamananya'),(S,w)=>S.pop(w)],[A('lari'),(S,w)=>{S.steps(w,16,.13,.8,1);S.creak(w+.6,1.6)}],[A('parah'),(S,w)=>{S.creak(w,1.4);S.crowd(w+.2,1,.4)}],[T_STOP,(S,w)=>S.thud(w,.4)],
  [A('terus'),(S,w)=>S.steps(w,4,.4,.5,1)],[A('enggak'),(S,w)=>S.pop(w)],[A('sepuluh'),(S,w)=>{S.cheer(w,3,.8);S.crowd(w+.5,3,.5)}],
  [A('kapal',3),(S,w)=>S.creak(w,1.2)],[T_SAL,(S,w)=>{S.boom(w,.8,.5);S.boom(w+.35,.8,.5)}],[T_SAL+.7,(S,w)=>{S.boom(w,.7,.6);S.boom(w+.3,.7,.6)}],
  [A('baru'),(S,w)=>S.waves(w,4,.6)],[T_GUST,(S,w)=>{S.wind(w,3.2,1.2);S.creak(w+.4,1.4)}],[T_TILT,(S,w)=>S.creak(w,1.2)],[T_AIR,(S,w)=>{S.splashBig(w);S.splash(w+.4,.8)}],
  [T_SINK,(S,w)=>{S.bubbles(w,2.6,1);S.rumble(w,2,.4)}],[A('sekitar',2),(S,w)=>{S.wind(w,3,.4);S.gull(w+1.2)}],
  [A('bayangin'),(S,w)=>S.pop(w)],[A('keren'),(S,w)=>S.engineProp(w,1.2,.4)],[A('belok')-.1,(S,w)=>S.scrape(w,.4)],[T_FALL,(S,w)=>{S.crash(w,.4);S.thud(w,.4)}],
  [A('untungnya'),(S,w)=>S.bubbles(w,2,.5)],[T_UP,(S,w)=>{S.crank(w,6,.8);S.splashBig(w+1.4)}],[A('tiga',4),(S,w)=>S.timpani(w)],[A('asli'),(S,w)=>S.timpani(w)],[A('kapal',4),(S,w)=>S.pop(w)],[A('jutaan'),(S,w)=>S.crowd(w,2,.5)],
];
function ambience(t){const s=shotAt(t).id;const har=['h1','h2','h3','y28','king','decks','heavy','test1','test2','report','launch','depart','wind','flood','sink','quiet','game1','game2'].includes(s);
  return{engine:0,strain:0,beds:{sea:har?.5:0,harbor:har?.35:0,gulls:har?.3:0,wind:['wind','flood','sink','quiet'].includes(s)?.6:.15,underwater:['lucky','raise'].includes(s)?.6:0,room:['pct','final1','final2'].includes(s)?.4:0,crowd:['launch','final2'].includes(s)?.35:0}}}
//@@UPDATE
  const bid=B(sid);
  const shS=shotAt(t),ltS=t-shS.t0;FX.reset();
  [...crowd,...sailors,king,adm,...offs,...visitors].forEach(c=>c.visible=false);
  sea.userData.waves(t,.6);
  // Vasa
  {const vs=vasa(t,bid);VASA.position.set(vs.x,SY-vs.sink,vs.z);VASA.rotation.set(vs.roll,vs.ry,vs.pitch,'YXZ');VASA.visible=!['lucky','raise','pct','final1','final2','quiet'].includes(bid);
   if(bid==='depart'&&t>T_SAL-.1)for(let i=0;i<8;i++){const ph=((t-T_SAL)*.6+i*.12)%1,k=i%4;FX.puff(VASA.localToWorld(V(-10+k*6,4.3,5.6+ph*3)),1+ph*3,.6*(1-ph),'#efe8dc')}
   if(bid==='flood'||(bid==='wind'&&t>T_AIR-.2))for(let i=0;i<10;i++){const ph=(t*1.4+i*.1)%1;FX.puff(VASA.localToWorld(V(-12+(i%6)*2.3,2.1-ph*1.4,5.6+ph*.6)),.5+ph*.6,.75*(1-ph),'#d8eef4')}
   if(['h2','sink'].includes(bid))for(let i=0;i<12;i++){const ph=(t*.9+i*.083)%1;FX.puff(V(VASA.position.x+(i%4-1.5)*5,SY+ph*.8,VASA.position.z+(Math.floor(i/4)-1)*6),.8+ph*1.6,.6*(1-ph),'#eef6f8')}}
  // people
  if(bid==='king'){putC(king,-8,9.8,{expr:'proud',armR:[2.2,1.2],handR:'point',look:-1},t,QY);putC(adm,-6.4,10.6,{expr:'worried',look:-1},t,QY)}
  if(['test1','test2'].includes(bid)){const k=Math.sin(t*2.3);sailors.forEach((c,i)=>{const lx=-6+i*1.3,lz=k*3*(i%2?1:-1)*.9;putC(c,0,0,{expr:t>T_STOP?'shock':'grin',step:Math.sin(t*9+i)*.8,armL:[1.4,.8],armR:[1.4,.8],look:k>0?1:-1},t);c.position.copy(VASA.localToWorld(V(lx,7.0,lz)));billboardY(c)});
    putC(adm,0,0,{expr:t>T_STOP-.2?'shock':'stern',armR:t>T_STOP-.2?[2.8,.3]:[1.6,.4],armL:t>T_STOP-.2?[2.8,.3]:[.3,.2],handR:'open',handL:'open',look:1},t);adm.position.copy(VASA.localToWorld(V(-13.5,8.6,0)));if(sid==='test1'||sid==='stop'){const cp=sid==='test1'?V(-16.15,0,5.05):V(-15.65,0,-3.25),lk=V(-19.5,0,1.5),d=lk.clone().sub(cp).normalize();adm.position.set(cp.x+d.x*2.9,adm.position.y,cp.z+d.z*2.9)}billboardY(adm)}
  if(bid==='report'){offs.forEach((c,i)=>putC(c,-24.8+i*1.6,26.8,{expr:'worried',look:Math.sin(t*4+i)>0?1:-1},t,QY))}
  if(bid==='launch'||bid==='depart')crowd.forEach((c,i)=>putC(c,-12+i*2.4,12.5+(i%2)*1.4,{expr:i%3?'grin':'proud',armR:[2.4+Math.sin(t*6+i)*.3,1.4],handR:'open',look:-1},t,QY));
  pop3D(Y.y28,t,A('1628'),[-6,SY+16,-2],6,0,bid==='y28');
  // the 1.3 km buoy rides near the ship's path
  buoy.visible=bid==='wind';if(buoy.visible){buoy.position.set(VASA.position.x-8,SY,VASA.position.z-6)}pop3D(Y.km,t,A('koma'),[VASA.position.x+6,SY+11,VASA.position.z+6],3.2,0,bid==='wind');
  DEB.forEach((d,i)=>{d.visible=bid==='quiet';if(d.visible){d.position.set(-8+i*2.6,SY+.1+Math.sin(t*1.3+i)*.08,-196+(i%3)*2.4);d.rotation.y=i+t*.05}});
  // toy motorbike with bicycle wheels: corners and falls
  {const on=['game1','game2'].includes(bid);moto.visible=on;const k=bid==='game2'?smoother(clamp((t-A('belok')+.1)/.6)):0,f=bid==='game2'?smoother(clamp((t-T_FALL+.25)/.3)):0;moto.position.set(DT.x+.3,HTOP,DT.z+.05);moto.rotation.set(-f*1.35,k*.6,0,'YXZ')}
  // seabed wreck, raised
  {const on=['lucky','raise'].includes(bid);WRECK.visible=on;const up=bid==='raise'?smoother(clamp((t-T_UP+.4)/2.6)):0;WRECK.position.set(0,lerp(SY-30,SY-2.5,up),-120);WRECK.rotation.set(.12*(1-up),Math.PI/2,0,'YXZ');
   PON.forEach(p=>p.visible=bid==='raise');CAB.forEach((c,i)=>{c.visible=bid==='raise';if(c.visible){const x=-12+(i%3)*12,s=i<3?-1:1,y0=WRECK.position.y+5,y1=SY+.6;c.position.set(x,y0,-120+s*5);c.scale.set(1,Math.max(.1,y1-y0),1)}})}
  pop3D(Y.y333,t,A('tiga',4),[0,SY+8,-118],5,0,bid==='raise');
  // museum
  if(['pct','final1','final2'].includes(bid))visitors.forEach((c,i)=>putC(c,MU.x-10+i*3+(i%2),MU.z+9+(i%3)*1.4,{expr:i%2?'shock':'grin',armR:i%3?[2.2,1.2]:[.3,.2],handR:'point',look:i%2?-1:1},t));
  pop3D(Y.p98,t,A('sembilan'),[MU.x+6,20,MU.z+12],6,0,bid==='pct');
  // Opa: quay in the harbour, then the museum
  const ST={report:'open',h3:'hook',heavy:'worried',game1:'open',final1:'wink'};
  hostDo(t,shS,HOST_SHOTS.includes(sid),ST[sid]||'point',false,sid==='final1'?[MU.x+6.2,MU.z+9,0]:[OP.x,OP.z,QY]);
