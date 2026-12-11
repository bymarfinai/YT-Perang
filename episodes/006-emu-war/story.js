// 006 — The Emu War (Western Australia, 1932). Golden wheat country, a 1930s truck, Lewis guns, very fast birds.
//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
window.OPA_KELUAR=true;   // penutup: setelah narasi selesai Opa berjalan keluar frame (bukan hilang)
window.GERAK_CC=true;   // gerak tokoh CozyClay (assets/gerak, tools/cozyclay): jalan, diam, transisi gestur, aksi — harus DI DALAM //@@SET
const NOTXT=()=>{const g=new THREE.Group();g.userData.noFit=1;return g}; /* [uji] teks dibuang demi layar bersih */
CINE={light:{sun:1.7,hemi:.5,fill:.85,el:[12,26],exp:1.1},bloom:{amt:.4,th:1},grade:{split:.5,warm:.55,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.4,cool:.3},flash:'#ffe2b0',noHookFlash:true};
DIRECT={antic:true,eye:1};   // arahan DIRECT (STYLE-GUIDE §23), diuji 4 Des 2026
ENVOPT={particles:'dust',birds:5,wind:1.2,clouds:false};
TOWN.forEach(o=>o.visible=false);
const FIELD=new THREE.Group();scene.add(FIELD);
{makeGround({kind:'sand',amp:1.2,hill:18,pads:[[0,-18,52]],flatZ:[[6,4]],tufts:1400,rocks:60,seed:6,padColor:'#d4b97e'});
  const road=mesh(new THREE.PlaneGeometry(400,5).rotateX(-Math.PI/2),M(rep(TX.road,80,1),'#b08a5a'),false,true);road.position.set(0,.03,6);FIELD.add(road);
  // ruts + bumps on the road
  for(let i=0;i<40;i++){const b=mesh(new THREE.SphereGeometry(.6,8,6),M(null,'#9c7a4c'));b.scale.set(1.2,.18,1);b.position.set(-60+i*3+Math.sin(i)*1,0,6+(i%2?.9:-.9));FIELD.add(b)}
  const wheat=[];const r=rng(606);for(let i=0;i<2600;i++){const x=(r()-.5)*80,z=-45+r()*48;if(z>2.5)continue;if(Math.abs(x-4)<3.5&&Math.abs(z+1)<3)continue;wheat.push([x,0,z,r()*6,.9+r()*.35])}
  scatter(PK.wheatClump(),wheat,FIELD);
  const posts=[],wires=[];for(let i=0;i<40;i++){posts.push([-60+i*3,0,3,0,1])}
  const post=new THREE.Group();post.add(mesh(new THREE.CylinderGeometry(.06,.07,1.3,6).translate(0,.65,0),new THREE.MeshStandardMaterial({color:'#6b5034',roughness:.95})));scatter(post,posts,FIELD);
  [.5,.85,1.15].forEach(y=>{const w=mesh(new THREE.CylinderGeometry(.008,.008,120,4).rotateZ(Math.PI/2),new THREE.MeshStandardMaterial({color:'#5a5a5a'}),false,false);w.position.set(0,y,3);FIELD.add(w)})}
const home=PK.homestead();home.position.set(-18,0,-26);home.rotation.y=.3;scene.add(home);
const pump=PK.windpump(8);pump.position.set(-9,0,-30);pump.rotation.y=.4;scene.add(pump);
scatter((()=>{const g=new THREE.Group();g.add(mesh(new THREE.CylinderGeometry(1.1,1.2,1.4,14).translate(0,.7,0),new THREE.MeshStandardMaterial({color:'#d9b45a',roughness:1})));g.add(mesh(new THREE.ConeGeometry(1.15,.7,14).translate(0,1.75,0),new THREE.MeshStandardMaterial({color:'#c9a24a',roughness:1})));return g})(),[[8.5,0,-4.5,0,1],[10.2,0,-3,1,.9]]);
// gum trees on the horizon
scatter(PK.jungleTree(7,{leaf:'#6b8a5a',bark:'#d8d0c0'}),[[-40,0,-50,0,1],[30,0,-55,1,1.2],[50,0,-30,2,1],[-55,0,-20,3,1.1],[60,0,10,1,1],[-60,0,20,2,1.2]]);
// truck with a Lewis gun on a pedestal in the bed + gun team on a tripod near the haystacks
const truck=PK.truck30s();scene.add(truck);
const tgun=PK.lewisGun();tgun.position.set(-1.9,2.05,0);tgun.scale.setScalar(1.2);truck.add(tgun);truck.add(mesh(new THREE.CylinderGeometry(.06,.1,1.0,8).translate(-1.9,1.5,0),new THREE.MeshStandardMaterial({color:'#2b2a28'})));
const gun=PK.lewisGun();gun.position.set(3.4,.72,-1.0);gun.rotation.y=Math.PI/2+.25;gun.scale.setScalar(1.3);scene.add(gun);
const gunPos=V(3.4,.72,-1.0);
// ammo crates + casings
const crates=new THREE.Group();{barang('peti-tumpuk',{parent:crates,seed:61});
  barang('peti-kecil',{parent:crates,pos:[1.95,0,.35],ry:.5,seed:64});barang('tong',{parent:crates,pos:[-.85,0,.3],seed:65});
  crates.position.set(2.2,0,.2);scene.add(crates)}
// ---- tumpukan amunisi (ammo): ±10.000 butir = 6 peti .303 Australia (1 peti = 1.600 butir, AWM), jatuh satu per satu; peti teratas terbuka berisi selongsong kuningan ----
const AMO=new THREE.Group();AMO.position.set(2.35,0,.15);AMO.rotation.y=.35;scene.add(AMO);AMO.visible=false;
const AMC=[[0,0],[1,0],[0,1],[1,1],[0,2],[1,2]].map(([c,r])=>{const k=PK.ammoCrate({color:'#7a6a40'});k.position.set(-.39+c*.78,r*.345,0);k.userData.y0=r*.345;AMO.add(k);return k});
{const lid=AMC[5].children.find(m=>m.geometry&&m.geometry.parameters&&m.geometry.parameters.height===.04);if(lid){lid.position.set(-.05,.52,-.2);lid.rotation.x=-1.1}
 const br=new THREE.InstancedMesh(new THREE.CylinderGeometry(.006,.006,.078,6),new THREE.MeshStandardMaterial({color:'#e6b44c',roughness:.35,metalness:.35,emissive:'#6a4410',emissiveIntensity:.5}),120),q=new THREE.Object3D();
 for(let i=0;i<120;i++){q.position.set(-.33+(i%20)*.034,.315+((i*7)%3)*.004,-.17+Math.floor(i/20)*.068);q.rotation.set(0,0,0);q.updateMatrix();br.setMatrixAt(i,q.matrix)}AMC[5].add(br)}

/* set dressing (Forma kit) in the gun clearing: fuel drums, jerrycans, a sack */
barang('drum-olive',{pos:[6.7,0,-3.3],seed:71});barang('drum-merah',{pos:[7.25,0,-2.75],ry:.7,seed:72});barang('jerigen',{pos:[6.35,0,-2.55],ry:.3,seed:73});barang('jerigen',{pos:[6.75,0,-2.3],ry:-.4,seed:74});barang('karung-rebah',{pos:[1.3,0,-3.2],ry:.4,seed:75});
const casingsList=[];{const r=rng(66);for(let i=0;i<220;i++)casingsList.push([4.3+(r()-.5)*1.4,.03,-.6+(r()-.5)*1.0,r()*6,1])}
const casG=new THREE.Group();casG.add(mesh(new THREE.CylinderGeometry(.012,.012,.07,6).rotateZ(Math.PI/2),new THREE.MeshStandardMaterial({color:'#d8b25a',roughness:.3,metalness:.3})));const casings=scatter(casG,casingsList);
// FX: muzzle flash, dust puffs, smoke puff (jam)
const flash=new THREE.Mesh(new THREE.SphereGeometry(.18,8,6),new THREE.MeshBasicMaterial({color:'#ffd27a',transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));flash.layers.set(L_FX);scene.add(flash);
const DUST=[...Array(40)].map(()=>{const m=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({color:'#d9c49a',transparent:true,opacity:.45,depthWrite:false,roughness:1}));m.layers.set(L_FX);m.visible=false;scene.add(m);return m});
let _dustN=0;function dust(p,s,op=.4){if(_dustN>=DUST.length)return;const m=DUST[_dustN++];m.visible=true;m.position.copy(p);m.scale.setScalar(s);m.material.opacity=op}
// ---- characters ----
const emuDraw=(g,s)=>YTChars.drawEmu(g,s);
// 3D emu (1:1, PK.emu): every bird has its own rig and pose
const emuA=PK.emu(),emuB=PK.emu(),emuHero=PK.emu();[emuA,emuB,emuHero].forEach(e=>scene.add(e));
const flockA=[...Array(9)].map(()=>{const e=PK.emu();scene.add(e);return e}),flockB=[...Array(9)].map(()=>{const e=PK.emu();scene.add(e);return e});const FLOCK=[emuA,...flockA,emuB,...flockB];
const flockOff=FLOCK.map((_,i)=>{const r=rng(900+i);return[(r()-.5)*14,(r()-.5)*10,r()]});
const major=char3D('officer',1.9),dig1=char3D('digger',1.8),dig2=char3D('digger',1.8),farmer=char3D('farmer',1.8);[major,dig1,dig2,farmer].forEach(c=>scene.add(c));
makeMist([{c:V(0,0,-120),r:[220,50],n:20,s:[30,60],y:[1,6],op:.22},{c:V(0,0,-60),r:[320,280],n:18,s:[60,120],y:[70,110],op:.35,drift:3}],{seed:6});
// ---- analogy 1:1 on the road: a hen chased by a 1930s fire engine ----
const HEN=PK.chicken({breed:'white'});scene.add(HEN);HEN.visible=false;
const FT=PK.truck30s();scene.add(FT);FT.visible=false;
{const red=new THREE.MeshStandardMaterial({color:'#c4262a',roughness:.45});FT.traverse(o=>{if(o.isMesh&&o.material&&o.material.color&&!o.material.transparent){const c=o.material.color,l=(c.r+c.g+c.b)/3;if(l>.06&&l<.8)o.material=red}});
 const st=new THREE.MeshStandardMaterial({color:'#d8d8d8',metalness:.6,roughness:.3});[-.32,.32].forEach(z=>FT.add(mesh(new THREE.BoxGeometry(3.4,.06,.06).translate(-.6,2.72,z),st)));for(let i=0;i<10;i++)FT.add(mesh(new THREE.CylinderGeometry(.025,.025,.64,6).rotateX(Math.PI/2).translate(-2.2+i*.35,2.72,0),st));
 FT.add(mesh(new THREE.SphereGeometry(.14,12,10,0,7,0,1.7).translate(1.6,2.35,.55),new THREE.MeshStandardMaterial({color:'#e8b840',metalness:.6,roughness:.3})));
 FT.add(mesh(new THREE.CylinderGeometry(.05,.07,.6,8).rotateZ(-1.1).translate(1.25,2.75,0),st))}
const DROP=[...Array(26)].map(()=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.09,8,6),new THREE.MeshBasicMaterial({color:'#7cc4ff',transparent:true,opacity:.75,depthWrite:false,toneMapped:false}));m.layers.set(L_FX);m.visible=false;scene.add(m);return m});
const henX=t=>lerp(-1.2,7,smoother(seg(t,A('halaman')-.2,A('desember')))),ftX=t=>henX(t)-lerp(14,4.4,smoother(seg(t,A('mobil')-.4,A('mobil')+.9)));
// ---- field desk with the official report (report) ----
const RDESK=PK.desk();RDESK.position.set(1.05,0,4.7);RDESK.rotation.y=-.25;scene.add(RDESK);RDESK.visible=false;
// ---- effect cards ----
const yardCard=new THREE.Group(); /* [uji] kartu tak terpakai */ const reportCard=new THREE.Group(); /* [uji] kartu tak terpakai */ [yardCard,reportCard].forEach(c=>{c.visible=false;scene.add(c)});
Object.assign(Y,{dit:NOTXT(),y32:makeYear('1932'),n20:makeYear('20.000 EMU'),n10:NOTXT(),des:NOTXT(),n986:makeYear('986 EMU'),n10b:NOTXT(),p1:makeYear('10 PELURU'),p2:NOTXT()});
//@@STORY
window.QA_TEMBUS_OK=['digger×truck30s'];   // sengaja: penembak berdiri DI bak truk (kaki di dalam bak, bukan menembus badan truk)
MUSIC_MODE='comic';PRESET_B='desert';
const PROPER=new Set(['australia','barat','mayor','meredith','lewis','desember']);
const FIX={'meredit':'Meredith','luis':'Lewis'};
const t_hookEnd=A('tahun');
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "Australia pernah perang lawan" → 'perang' = BX([-4,0,-10],[2,2.5,-5… | flash-forward | whoosh,squawk | P3([.5,1.1,2.2],[.4,1.05,1.6],sp) fov48 | BX([-4,0,-10],[2,2.5,-5… | 0.84s
// h2 | "burung... dan" → 'burung' = gun | cerita | gun | P3([5.6,1.3,1.4],[5.3,1.3,1.0],sp) fov38 | gun | 1.48s
// h3 | "kalah." → Opa | opa | clang,pop | P3([2.6,1.6,7.2],[2.4,1.6,6.8],sp) fov40 | Opa | -
// y32 | "Tahun 1932," → '1932' = Y.y32 | cerita | timpani | P3([24,14,26],[20,12,22],sp) fov48 | Y.y32 | 3.56s
// wa | "Australia Barat." → 'barat' = home | cerita | - | P3([-2,1.6,-14],[-3,1.8,-15],sp) fov46 | home | 5.88s
// horde | "Sekitar dua puluh ribu emu menyerbu" → 'emu' = Y.n20 | glide | squawk | P3([4,2.4,-2],[4.5,2.6,-2.5],sp) fov46 | Y.n20 | 7.80s
// crops | "ladang gandum para petani." → 'ladang' = BX([-9,0,-12],[-5,2,-8]) | cerita | squawk | P3([-1.5,1.5,-3.2],[-1.9,1.5,-3.7],sp) fov40 | BX([-9,0,-12],[-5,2,-8]) | 8.76s
// gov | "Pemerintah mengirim tentara:" → 'tentara' = truck | cerita | whoosh | P3([-14,1.4,11],[-12,1.5,10.6],sp) fov44 | truck | 11.16s
// major | "Mayor Meredit, dua anak buah," → 'mayor' = major | glide | pop | P3([2.4,1.7,8.6],[2.2,1.7,8.2],sp) fov40 | major | 12.04s
// gun | "dua senapan mesin Luis, dan" → 'senapan' = gun | cerita | - | P3([5.2,1.1,.6],[5.0,1.1,.3],sp) fov34 | gun | 14.20s
// ammo | "sepuluh ribu peluru." → 'peluru' = crates | glide | timpani | P3([4.4,1.6,2.6],[4.2,1.6,2.3],sp) fov40 | crates | 16.12s
// b1 | "Pertempuran pertama:" → 'pertama' = BX([-6,0,-24],[6,2.5,-1… | glide | gun | P3([6.5,1.4,2.6],[6.3,1.4,2.2],sp) fov40 | BX([-6,0,-24],[6,2.5,-1… | 17.32s
// far | "emu terlalu jauh," → 'jauh' = BX([-16,0,-66],[-4,3,-5… | cerita | - | V(3.6,2.6,-.6) fov12 | BX([-16,0,-66],[-4,3,-5… | 18.76s
// scatter | "lalu kabur ke segala arah." → 'kabur' = BX([-20,0,-70],[0,2,-50… | cerita | squawk | P3([-10,22,-40],[-10,24,-42],sp) fov50 | BX([-20,0,-70],[0,2,-50… | 19.60s
// b2 | "Pertempuran kedua:" → 'kedua' = gun | cerita | whoosh | P3([7.5,1.0,-.6],[7.2,1.0,-.9],sp) fov42 | gun | 21.48s
// wait | "mereka menunggu sampai dekat." → 'menunggu' = BX([-8,0,-20],[0,2.5,-1… | glide | steps | P3([4.6,1.0,-.4],[4.5,1.0,-.6],sp) fov38 | BX([-8,0,-20],[0,2.5,-1… | 22.44s
// jam | "Lalu senapannya macet." → 'macet' = gun | glide | steps | P3([4.8,1.3,.8],[4.6,1.3,.5],sp) fov36 | gun | 24.92s
// truck1 | "Mereka coba menembak dari atas truk." → 'truk' = truck | cerita | whoosh |  | truck | 27.08s
// truck2 | "Tapi jalannya bergelombang," → 'bergelombang' = truck | glide | thud,steps |  | truck | 28.32s
// fast | "dan emu lebih cepat." → 'cepat' = truck | cerita | squawk,steps | V(tk.x+16,1.2,13) fov46 | truck | 29.96s
// lucky | "Untungnya, tidak ada tentara yang terluka." → Opa | opa | pop,whoosh | P3([2.6,1.7,7.6],[2.4,1.7,7.2],sp) fov42 | Opa | -
// sial | "Sialnya... setelah ribuan peluru," → 'ribuan' = casings | cerita | clang | P3([5.8,1.0,.9],[5.6,.9,.6],sp) fov36 | casings | 34.40s
// many | "emu tetap menang jumlah." → 'jumlah' = BX([-10,0,-20],[-2,2.5,… | glide | squawk | P3([2,1.4,-4],[1.6,1.4,-4.6],sp) fov44 | BX([-10,0,-20],[-2,2.5,… | 36.52s
// praise | "Meredit bahkan memuji mereka:" → 'memuji' = major | cerita | pop | P3([2.8,1.6,7.8],[2.6,1.6,7.4],sp) fov40 | major | 38.12s
// army1 | "kalau punya pasukan selincah emu," → 'pasukan' = BX([-5,0,-18],[3,2.5,-1… | glide | timpani |  | BX([-5,0,-18],[3,2.5,-1… | 39.72s
// army2 | "kita bisa melawan tentara mana pun." → 'melawan' = BX([-3,0,-18],[3,3,-10]) | cerita | - | P3([-3,1.2,-8],[-3.4,1.2,-8.4],sp) fov40 | BX([-3,0,-18],[3,3,-10]) | 41.64s
// yard1 | "Bayangkan ngusir ayam di halaman..." → Opa | opa | pop,squawk,siren,engineProp | P3([3.6,1.55,14.2],[3.4,1.55,13.6],sp) fov44 | Opa | -
// yard2 | "pakai mobil pemadam kebakaran." → 'pemadam' = FT | glide | whoosh,splash,steam,squawk | X(t) fov40 | FT | 46.08s
// dec | "Desember 1932," → 'desember' = home | cerita | timpani | P3([20,10,24],[16,9,20],sp) fov46 | home | 47.48s
// retreat | "pasukan ditarik pulang." → 'ditarik' = truck | cerita | - | P3([8,1.5,1],[7.6,1.5,.4],sp) fov44 | truck | 50.32s
// report | "Laporan resmi:" → 'laporan' = RDESK | glide | pop | P3([2.9,1.9,8.2],[2.7,1.85,7.7],sp) fov40 | RDESK | 51.28s
// n986 | "sembilan ratus delapan puluh enam emu," → 'sembilan' = Y.n986 | cerita | timpani | P3([4,2.2,-2],[4.2,2.4,-2.6],sp) fov46 | Y.n986 | 52.40s
// n10k | "hampir sepuluh ribu peluru." → 'hampir' = crates | glide | timpani | P3([4.6,1.6,2.6],[4.4,1.8,2.2],sp) fov44 | crates | 54.60s
// per | "Sekitar sepuluh peluru per ekor." → 'per' = Y.p1 | cerita | squawk,whoosh | P3([2.8,1.8,8],[2.6,1.8,7.4],sp) fov46 | Y.p1 | 57.64s
// final1 | "Karena kadang, musuh paling sulit..." → Opa | opa · glide | - | P3([2.6,1.7,7.6],[2.4,1.7,7.2],sp) fov40 | Opa | -
// final2 | "adalah yang tidak" → Opa | opa | - | P3([1.4,1.7,6.0],[1.3,1.7,5.7],sp) fov36 | Opa | -
// final3 | "tahu sedang berperang." → Opa | opa · glide | squawk | HOSTCAM (Opa) | Opa | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[[0,'h1'],[A('burung'),'h2'],[A('kalah'),'h3'],
  [A('tahun'),'y32'],[A('australia',2),'wa'],[A('sekitar',1),'horde'],[A('ladang'),'crops'],[A('pemerintah'),'gov'],[A('mayor'),'major'],[A('dua',3),'gun'],[A('sepuluh',1),'ammo'],
  [A('pertempuran',1),'b1'],[A('emu',2),'far'],[A('lalu',1),'scatter'],[A('pertempuran',2),'b2'],[A('mereka',1),'wait'],[A('lalu',2),'jam'],
  [A('mereka',2),'truck1'],[A('tapi'),'truck2'],[A('dan',3),'fast'],[A('untungnya'),'lucky'],[A('sialnya'),'sial'],[A('emu',4),'many'],
  [A('meredith',2),'praise'],[A('kalau'),'army1'],[A('kita'),'army2'],[A('bayangkan'),'yard1'],[A('pakai'),'yard2'],
  [A('desember'),'dec'],[A('pasukan',2),'retreat'],[A('laporan'),'report'],[A('sembilan'),'n986'],[A('hampir'),'n10k'],[A('sekitar',2),'per'],
  [A('karena'),'final1'],[A('adalah'),'final2'],[A('tahu'),'final3'],[END+5,'end']];
const FLASH_FWD=['h1']; // hook = klimaks: senapan mesin vs kawanan emu
const HOST_SHOTS=['h3','lucky','yard1','final1','final2','final3'];
const GLIDE={horde:0.8,major:0.8,ammo:0.8,b1:0.8,wait:0.8,jam:0.8,truck2:0.8,many:0.8,army1:0.8,yard2:0.8,report:0.8,n10k:0.8,final1:0.8,final3:0.8};
CAP_HIDE.push([A('1932',1),A('1932',1,true)],[A('dua',1),A('emu',1,true)],[A('sembilan'),A('emu',6,true)],[A('sepuluh',3),A('ekor',1,true)]);
const DIPS=[[A('desember'),'#2a1a10',.3]];
const IRIS=[[A('bayangkan'),.5],[A('karena'),.5]];
const FLASHES=[];
const K={jam:A('macet'),trk:A('mereka',2)};
const IMPACTS=[[.05,.05],[A('burung')+.3,.06],[A('kalah'),.05],[t_hookEnd,.04],[A('1932',1),.05],[A('lewis'),.04],[A('peluru',1),.05],[K.jam,.08],[A('bergelombang'),.06],[A('bergelombang')+.4,.05],[A('sembilan'),.05],[A('ekor'),.05]];
// emu flock center over time (story) — they run along +x past the field, or toward the camera in the hook
function flockAt(t,sid){
  switch(sid){
    case 'h1': return{c:V(lerp(-2,0,seg(t,0,A('burung'))),0,lerp(-14,-1.5,seg(t,0,A('burung')))),dir:V(0,0,1),run:1,spread:.8};
    case 'horde': return{c:V(lerp(-20,-6,seg(t,A('sekitar',1),A('ladang'))),0,-12),dir:V(1,0,0),run:1,spread:1.4};
    case 'crops': return{c:V(-6,0,-10),dir:V(1,0,0),run:0,spread:1};
    case 'far': return{c:V(-10,0,-60),dir:V(1,0,0),run:0,spread:1.4};
    case 'scatter': return{c:V(-10,0,-60),dir:V(1,0,0),run:1,spread:1.4+seg(t,A('lalu',1),A('pertempuran',2))*4,scatter:1};
    case 'wait': return{c:V(-6,0,lerp(-30,-14,seg(t,A('mereka',1),A('lalu',2)))),dir:V(0,0,1),run:0,walk:1,spread:1};
    case 'jam': return{c:V(lerp(-6,-30,seg(t,A('lalu',2),A('mereka',2))),0,-14),dir:V(-1,0,0),run:1,spread:1.2};
    case 'truck1': case 'truck2': case 'fast': {const tt=t-K.trk;return{c:V(-30+tt*9,0,9.5),dir:V(1,0,0),run:1,spread:.6}}
    case 'many': return{c:V(-6,0,-16),dir:V(1,0,0),run:0,spread:1.6};
    case 'army1': case 'army2': return{c:V(0,0,-14),dir:V(1,0,0),run:0,march:1,spread:.8};
    case 'retreat': return{c:V(6,0,-8),dir:V(1,0,0),run:0,spread:1};
    case 'h2': return{c:V(-2,0,-10),dir:V(0,0,1),run:1,spread:1};
  }return null}
function truckAt(t){const tt=t-K.trk;return V(-34+tt*7.5,0,6)}
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),g=smoother(clamp(lt/1.0)),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:0,pb:'desert',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const tk=truckAt(t);
  switch(s.id){
    case 'h1': r.pos=P3([.5,1.1,2.2],[.4,1.05,1.6],sp);r.look=V(-1,1.3,-8);r.fov=48;r.roll=-4;r.creep=.004;break;
    case 'h2': r.pos=P3([5.6,1.3,1.4],[5.3,1.3,1.0],sp);r.look=V(3.2,1.2,-1.4);r.fov=38;r.dof=.5;r.focus=V(3.4,1.0,-1.0);break;
    case 'h3': r.pos=P3([2.6,1.6,7.2],[2.4,1.6,6.8],sp);r.look=V(.6,1.6,3.4);r.fov=40;r.dof=.5;r.focus=V(.6,1.5,3.4);break;
    case 'y32': r.pos=P3([24,14,26],[20,12,22],sp);r.look=V(-8,2,-14);r.fov=48;r.preset=.6;r.pb='golden';r.creep=0;break;
    case 'wa': r.pos=P3([-2,1.6,-14],[-3,1.8,-15],sp);r.look=V(-12,5,-28);r.fov=46;r.preset=.6;r.pb='golden';break;
    case 'horde': r.pos=P3([4,2.4,-2],[4.5,2.6,-2.5],sp);r.look=V(-10,1.4,-12);r.fov=46;break;
    case 'crops': r.pos=P3([-1.5,1.5,-3.2],[-1.9,1.5,-3.7],sp);r.look=V(-7,1.0,-10);r.fov=40;r.dof=.5;r.focus=V(-6,1,-10);break;
    case 'gov': r.pos=P3([-14,1.4,11],[-12,1.5,10.6],sp);r.look=V(lerp(-30,-12,p),1.4,6);r.fov=44;break;
    case 'major': r.pos=P3([2.4,1.7,8.6],[2.2,1.7,8.2],sp);r.look=V(.2,1.6,4.4);r.fov=40;break;
    case 'gun': r.pos=P3([5.2,1.1,.6],[5.0,1.1,.3],sp);r.look=V(3.4,.9,-1.0);r.fov=34;r.dof=.6;r.focus=V(3.4,.9,-1);r.creep=.004;break;
    case 'ammo': r.pos=P3([4.3,1.5,3.9],[4.1,2.3,3.6],smoother(sp));r.look=P3([2.35,.5,-.05],[2.35,.62,-.05],smoother(sp));r.fov=40;break;
    case 'b1': r.pos=P3([6.5,1.4,2.6],[6.3,1.4,2.2],sp);r.look=V(0,1.2,-20);r.fov=40;break;
    case 'far': r.pos=V(3.6,2.6,-.6);r.look=V(-10,1,-60);r.fov=12;r.creep=.002;break;
    case 'scatter': r.pos=P3([-10,22,-40],[-10,24,-42],sp);r.look=V(-10,0,-60);r.fov=50;r.creep=0;break;
    case 'b2': r.pos=P3([7.5,1.0,-.6],[7.2,1.0,-.9],sp);r.look=V(3,1.4,-3);r.fov=42;r.roll=4;break;
    case 'wait': r.pos=P3([4.6,1.0,-.4],[4.5,1.0,-.6],sp);r.look=V(-4,1.3,-16);r.fov=38;r.creep=.005;break;
    case 'jam': r.pos=P3([4.8,1.3,.8],[4.6,1.3,.5],sp);r.look=V(3.4,1.1,-1.0);r.fov=36;r.roll=-5;break;
    case 'truck1': r.pos=V(tk.x+8,2.0,12.5);r.look=V(tk.x+2,1.4,7);r.fov=44;break;
    case 'truck2': r.pos=V(tk.x+5.5,2.2,15.5);r.look=V(tk.x-.5,1.6,9.5);r.fov=40;r.roll=Math.sin(t*12)*2.5;break;
    case 'fast': r.pos=V(tk.x+16,1.2,13);r.look=V(tk.x+8,1.2,8);r.fov=46;break;
    case 'lucky': r.pos=P3([2.6,1.7,7.6],[2.4,1.7,7.2],sp);r.look=V(.4,1.6,3.6);r.fov=42;break;
    case 'sial': r.pos=P3([5.8,1.0,.9],[5.6,.9,.6],sp);r.look=V(4.3,.1,-.6);r.fov=36;r.dof=.5;r.focus=V(4.3,.1,-.6);break;
    case 'many': r.pos=P3([2,1.4,-4],[1.6,1.4,-4.6],sp);r.look=V(-6,1.4,-16);r.fov=44;break;
    case 'praise': r.pos=P3([2.8,1.6,7.8],[2.6,1.6,7.4],sp);r.look=V(.4,1.6,4.4);r.fov=40;r.dof=.4;r.focus=V(.4,1.5,4.4);break;
    case 'army1': r.pos=P3([3,1.2,-4],[2.6,1.2,-4.6],sp);r.look=V(-1,1.4,-14);r.fov=44;r.preset=.4;r.pb='golden';break;
    case 'army2': r.pos=P3([-3,1.2,-8],[-3.4,1.2,-8.4],sp);r.look=V(0,1.8,-14);r.fov=40;r.roll=5;r.preset=.4;r.pb='golden';break;
    case 'yard1': r.pos=P3([3.6,1.55,14.2],[3.4,1.55,13.6],sp);r.look=V(.6,1.3,6.5);r.fov=44;break;   /* Opa by the road, hen + fire engine behind */
    case 'yard2': {const hx=henX(t);r.pos=V(hx+4.2,1.1,11.2);r.look=V(hx-1.4,.9,6);r.fov=40;r.creep=0;r.roll=-3}break;   /* tracking the chase */
    case 'dec': r.pos=P3([20,10,24],[16,9,20],sp);r.look=V(0,3,-6);r.fov=46;r.preset=1;r.pb='golden';r.creep=0;break;
    case 'retreat': r.pos=P3([8,1.5,1],[7.6,1.5,.4],sp);r.look=V(-6,1.6,6);r.fov=44;r.preset=1;r.pb='golden';break;
    case 'report': r.pos=P3([2.9,1.9,8.2],[2.7,1.85,7.7],sp);r.look=V(1.0,1.3,4.6);r.fov=40;r.preset=.8;r.pb='golden';break;
    case 'n986': r.pos=P3([4,2.2,-2],[4.2,2.4,-2.6],sp);r.look=V(-4,2.6,-14);r.fov=46;r.preset=.8;r.pb='golden';break;
    case 'n10k': r.pos=P3([4.6,1.6,2.6],[4.4,1.8,2.2],sp);r.look=V(2.6,1.6,-1);r.fov=44;r.preset=.8;r.pb='golden';break;
    case 'per': r.pos=P3([2.8,1.8,8],[2.6,1.8,7.4],sp);r.look=V(.6,2.6,3);r.fov=46;r.preset=.9;r.pb='golden';break;
    case 'final1': r.pos=P3([2.6,1.7,7.6],[2.4,1.7,7.2],sp);r.look=V(.4,1.6,3.6);r.fov=40;r.preset=1;r.pb='golden';r.dof=.5;r.focus=V(.4,1.5,3.6);break;
    case 'final2': r.pos=P3([1.4,1.7,6.0],[1.3,1.7,5.7],sp);r.look=V(.4,1.7,3.6);r.fov=36;r.preset=1;r.pb='golden';r.creep=.004;break;
    default: r.pos=P3([2.6,1.8,7.6],[5,3,11],sp);r.look=V(.4,1.6,3.6);r.fov=42;r.preset=1;r.pb='golden';r.creep=0;
  }
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}

// Narasi → Layar (STANDAR 001)
const BX=(a,b)=>()=>[a,b];
const SUBJ={
  h1:{say:'perang',at:BX([-4,0,-10],[2,2.5,-5])}, h2:{say:'burung',at:subjBox(gun)}, y32:{say:'1932',at:subjBox(Y.y32)}, wa:{say:'barat',at:subjBox(home)}, horde:{say:'emu',at:subjBox(Y.n20)},
  crops:{say:'ladang',at:BX([-9,0,-12],[-5,2,-8])}, gov:{say:'tentara',at:subjBox(truck)}, major:{say:'mayor',at:subjBox(major)}, gun:{say:'senapan',at:subjBox(gun)}, ammo:{say:'peluru',at:subjBox(AMO)},
  b1:{say:'pertama',at:BX([-6,0,-24],[6,2.5,-14])}, far:{say:'jauh',at:BX([-16,0,-66],[-4,3,-54])}, scatter:{say:'kabur',at:BX([-20,0,-70],[0,2,-50])}, b2:{say:'kedua',at:subjBox(gun)},
  wait:{say:'menunggu',at:BX([-8,0,-20],[0,2.5,-12])}, jam:{say:'macet',at:subjBox(gun)}, truck1:{say:'truk',at:subjBox(truck)}, truck2:{say:'bergelombang',at:subjBox(truck)}, fast:{say:'cepat',at:subjBox(truck)},
  sial:{say:'ribuan',at:subjBox(casings)}, many:{say:'jumlah',at:BX([-10,0,-20],[-2,2.5,-12])}, praise:{say:'memuji',at:subjBox(major)}, army1:{say:'pasukan',at:BX([-5,0,-18],[3,2.5,-10])},
  army2:{say:'melawan',at:BX([-3,0,-18],[3,3,-10])}, yard2:{say:'pemadam',at:subjBox(FT)}, dec:{say:'desember',at:subjBox(home)}, retreat:{say:'ditarik',at:subjBox(truck)}, report:{say:'laporan',at:subjBox(RDESK)},
  n986:{say:'sembilan',at:subjBox(Y.n986)}, n10k:{say:'hampir',at:subjBox(crates)}, per:{say:'per',at:subjBox(Y.p1)},
};
// QA_OK — ditinjau 6 Des 2026 (contact sheet + frame CAM): temuan qa-clip ini sengaja/positif palsu.
//   PROP/CHAR = kotak-batas grup yang bertumpuk (deret kendaraan, bangunan latar, benda di dalam tenda/ruang, benda parkir di y −200)
//   CAM = kamera di dalam kotak-batas grup besar (interior sengaja: tenda, kabin, terowongan; atau grup latar), frame dicek bersih
//   EDGE = figuran di tepi frame pada shot rapat, bukan subjek
const QA_OK={'*':["PROP Group@0,0,0 × Group@0,0,0", "PROP Group@0,0,0 × desk@1,0,5", "PROP emu@-11,0,-15 × emu@-11,0,-15", "PROP emu@-11,0,-15 × emu@-11,0,-16", "PROP emu@-11,0,-16 × emu@-11,0,-16", "PROP emu@-20,0,10 × emu@-20,0,11", "PROP emu@-20,0,10 × emu@-20,0,9", "PROP emu@-20,0,10 × emu@-21,0,9", "PROP emu@-20,0,11 × emu@-19,0,11", "PROP emu@-20,0,11 × emu@-21,0,11", "PROP emu@-21,0,11 × emu@-20,0,11", "PROP emu@-21,0,11 × emu@-21,0,11", "PROP emu@-21,0,9 × emu@-20,0,9", "PROP emu@-21,0,9 × emu@-21,0,9", "PROP emu@-22,0,11 × emu@-21,0,11", "PROP emu@-4,0,-19 × emu@-4,0,-20", "PROP emu@-4,0,-20 × emu@-4,0,-20", "PROP emu@-6,0,-11 × emu@-6,0,-10", "PROP emu@-6,0,-7 × emu@-5,0,-7", "PROP emu@-8,0,-63 × emu@-8,0,-63", "PROP emu@-8,0,-63 × emu@-8,0,-64", "PROP emu@-8,0,-64 × emu@-8,0,-64", "PROP emu@10,0,10 × emu@10,0,11", "PROP emu@10,0,10 × emu@10,0,9", "PROP emu@10,0,10 × emu@9,0,9", "PROP emu@10,0,11 × emu@10,0,11", "PROP emu@10,0,11 × emu@11,0,11", "PROP emu@10,0,11 × emu@9,0,11", "PROP emu@10,0,8 × emu@10,0,8", "PROP emu@10,0,9 × emu@10,0,9", "PROP emu@10,0,9 × emu@9,0,9", "PROP emu@8,0,11 × emu@9,0,11", "PROP emu@9,0,9 × emu@10,0,9", "PROP emu@9,0,9 × emu@9,0,9"],
  gun:["EDGE char:digger"],
  h2:["EDGE char:digger"],
  jam:["EDGE char:digger"],
  sial:["EDGE char:digger"],
  truck1:["EDGE char:digger"],
  truck2:["EDGE char:digger"]};
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.whoosh(w);S.squawk(w+.2);S.squawk(w+.6,.8)}],[A('burung')+.3,(S,w)=>S.gun(w,4)],[A('burung')+1.0,(S,w)=>S.clang(w,700,.5)],[A('kalah'),(S,w)=>S.pop(w)],[t_hookEnd-.05,(S,w)=>S.whoosh(w)],
  [A('1932',1),(S,w)=>S.timpani(w)],[A('dua',1),(S,w)=>S.squawk(w)],[A('ladang'),(S,w)=>S.squawk(w,.7)],[A('pemerintah'),(S,w)=>S.whoosh(w)],[A('mayor'),(S,w)=>S.pop(w)],
  [A('lewis'),(S,w)=>S.clang(w,500,.5)],[A('sepuluh',1),(S,w)=>S.timpani(w)],[A('pertempuran',1)+.6,(S,w)=>S.gun(w,6)],[A('kabur'),(S,w)=>S.squawk(w)],[A('pertempuran',2),(S,w)=>S.whoosh(w)],
  [K.jam-.5,(S,w)=>S.gun(w,3)],[K.jam,(S,w)=>{S.clang(w,300,.8);S.thud(w,.4)}],[A('truk'),(S,w)=>S.whoosh(w)],[A('bergelombang'),(S,w)=>S.thud(w,.6)],[A('bergelombang')+.4,(S,w)=>S.thud(w,.5)],[A('cepat'),(S,w)=>S.squawk(w)],
  [A('untungnya'),(S,w)=>S.pop(w)],[A('sialnya'),(S,w)=>S.clang(w,2400,.3)],[A('menang'),(S,w)=>S.squawk(w)],[A('memuji'),(S,w)=>S.pop(w)],[A('kalau'),(S,w)=>S.timpani(w)],
  [A('bayangkan'),(S,w)=>S.pop(w)],[A('kebakaran'),(S,w)=>S.whoosh(w)],[A('desember'),(S,w)=>S.timpani(w)],[A('laporan'),(S,w)=>S.pop(w)],[A('sembilan'),(S,w)=>S.timpani(w)],[A('hampir'),(S,w)=>S.timpani(w)],[A('ekor'),(S,w)=>S.squawk(w)],
  [A('karena')-.15,(S,w)=>S.whoosh(w)],[A('berperang'),(S,w)=>S.squawk(w,.6)],
  /* DIRECT: kolom Suara — setiap aksi fisik punya bunyi */
  [A('mereka',1)+.2,(S,w)=>S.steps(w,4,.38,.3)],                                         // wait: emu berjalan mendekat
  [A('lalu',2),(S,w)=>S.steps(w,12,.12,.35)],                                             // jam: emu lari (derap cepat)
  [K.jam+.35,(S,w)=>S.click(w)],[K.jam+.6,(S,w)=>S.click(w,.8)],[K.jam+.85,(S,w)=>S.crank(w,3,.7)],   // macet: klik kosong 2x, coba kokang
  [K.trk,(S,w)=>{S.rumble(w,5,.35);S.steps(w,16,.11,.3)}],                              // truk: gemuruh mesin + derap emu
  [A('tapi'),(S,w)=>S.steps(w,14,.1,.35)],[A('dan',3),(S,w)=>{S.steps(w,14,.09,.4);S.squawk(w+.3,.7)}],
  [A('untungnya')+.02,(S,w)=>S.whoosh(w)],                                               // gestur Opa (swish)
  /*explainer-sfx*/...[[A('halaman'),(S,w)=>{S.squawk(w);S.squawk(w+.35,.7)}],[A('mobil')-.4,(S,w)=>{S.siren(w,2.4,.45);S.engineProp(w,2.4,.4)}],[A('kebakaran'),(S,w)=>{S.splash(w,.6);S.steam(w,1.2,.5);S.squawk(w+.2)}],[A('laporan')+.5,(S,w)=>S.stamp(w)]].filter(e=>e[0]>.3),
];
/* ambience beds per location (camera position → set) */
function ambBeds(t){let p;try{p=rig(t).pos}catch(e){return {wind:.5,birds:.35}}if(!p)return {wind:.5,birds:.35};if(p.y>30)return {wind:.6};const R=[];for(const [c,r,b] of R){const dx=p.x-c.x,dz=p.z-c.z;if(dx*dx+dz*dz<r*r)return b}return {wind:.5,birds:.35}}
function ambience(t){const a=ambience0(t)||{};return{...a,beds:{...ambBeds(t),...(a.beds||{})}}}
function ambience0(t){const sid=shotAt(t).id;return{engine:['gov','truck1','truck2','fast','retreat'].includes(sid)?.28:0,strain:sid==='truck2'?1:0}}
//@@UPDATE
  const shS=shotAt(t),ltS=t-shS.t0;_dustN=0;DUST.forEach(m=>m.visible=false);
  pump.userData.fan.rotation.x=t*2.4;
  // truck
  const truckOn=['gov','truck1','truck2','fast','retreat'].includes(sid);truck.visible=truckOn;
  if(truckOn){if(sid==='gov'){const k=seg(t,shS.t0,shS.t1);truck.position.set(lerp(-30,-12,k),Math.abs(Math.sin(t*9))*.04,6);truck.rotation.set(0,0,0)}else if(sid==='retreat'){const k=seg(t,shS.t0,shS.t1);truck.position.set(lerp(-2,-14,k),0,6);truck.rotation.set(0,Math.PI,0)}
    else if(sid!=='gov'){const tp=truckAt(t);truck.position.copy(tp);truck.rotation.set(Math.sin(t*14)*(sid==='truck2'?.05:.015),0,Math.sin(t*11)*(sid==='truck2'?.06:.02))}
    if(sid!=='gov')truck.position.y=Math.abs(Math.sin(t*9))*(sid==='truck2'?.18:.04);for(let i=0;i<3;i++)dust(truck.position.clone().add(V(-3.6-i*.9,.4+i*.2,(i-1)*.5)),.5+i*.35,.35)}
  // gun flash / jam smoke
  flash.visible=false;const firing=(sid==='h2'&&t<A('burung')+1.0)||(sid==='b1'&&t>A('pertempuran',1)+.6)||(sid==='jam'&&t<K.jam)||(sid==='truck1');
  if(firing&&Math.floor(t*FPS)%3===0){flash.visible=true;flash.position.copy(sid==='truck1'?tgun.getWorldPosition(V(0,0,0)).add(V(1.4,0,0)):gun.localToWorld(V(1.35,0,0)));flash.scale.setScalar(1+((t*37)%1))}
  if((sid==='jam'&&t>K.jam)||(sid==='h2'&&t>A('burung')+1.0))for(let i=0;i<4;i++)dust(gunPos.clone().add(V(-.2,.5+((t*.8+i*.25)%1)*1.2,0)),.25+((t*.8+i*.25)%1)*.5,.5);
  casings.visible=['sial','n10k','many','gun','jam'].includes(sid);crates.visible=!['truck1','truck2','fast','scatter','far','y32','wa','ammo'].includes(sid);AMO.visible=sid==='ammo';if(AMO.visible)AMC.forEach((c,i)=>{const t0=A('sepuluh',1)+.05+i*.13,k=seg(t,t0,t0+.16);c.visible=t>=t0;c.position.y=c.userData.y0+(1-k*k)*1.6});
  // emus
  FLOCK.forEach(m=>m.visible=false);emuHero.visible=false;
  const F=flockAt(t,sid);
  if(F){const n=sid==='crops'||sid==='army1'||sid==='army2'?10:FLOCK.length;
    FLOCK.slice(0,n).forEach((m,i)=>{const [ox,oz,rr]=flockOff[i];let p=F.c.clone();const sp=F.spread;
      if(F.dir.z!==0){p.x+=ox*sp;p.z+=oz*.6*sp}else{p.x+=oz*.6*sp;p.z+=ox*.5*sp}
      if(F.scatter){const a=rr*Math.PI*2,k=seg(t,A('lalu',1),A('pertempuran',2));p.x+=Math.cos(a)*k*14;p.z+=Math.sin(a)*k*14}
      if(F.march){p.x=F.c.x-4+(i%5)*2;p.z=F.c.z+Math.floor(i/5)*2.4;p.x+=Math.sin(t*2)*.1}
      if(sid==='h1'){p.z+=rr*3}
      m.visible=true;m.position.copy(p);m.rotation.y=F.march?0:Math.atan2(-F.dir.z,F.dir.x||1e-4)+(F.run||F.walk?0:(rr-.5)*2.4);if(sid!=='scatter'&&sid!=='far')shadowAt(p.x,p.z,.9);
      // face direction: flip card when moving left/away
      m.userData._i=i;
      if(F.run&&i%3===0)dust(p.clone().add(V(-F.dir.x*.6,.2,-F.dir.z*.6)),.5,.3)});
    const q=v=>Math.floor(v*8)/8;const ph=q((t*2.6)%1);
    const st=F.run?{running:true,run:ph,expr:sid==='h1'?'angry':'smug'}:F.walk?{running:true,run:q((t*1.2)%1),expr:'smug'}:F.march?{running:true,run:q((t*1.6)%1),helmet:true,expr:'angry'}:{peck:sid==='crops'?+(Math.abs(Math.sin(t*3))).toFixed(1):0,expr:'smug',blink:blinkAt(t)};
    FLOCK.slice(0,n).forEach((m,i)=>{const r=flockOff[i][2];m.userData.pose({...st,run:st.run!==undefined?((t*(F.run?2.6:F.march?1.6:1.2)+r)%1):undefined,angry:st.expr==='angry',helmet:!!st.helmet,peck:st.peck?(Math.abs(Math.sin(t*3+r*6))>.6?1:0):0})})}
  if(['lucky','praise','report','final1','final2','final3','yard1','yard2','h3','major','per'].includes(sid)){emuHero.visible=['praise','final3','per'].includes(sid);if(emuHero.visible){emuHero.position.set(-1.4,0,2.6);emuHero.rotation.y=Math.atan2(camera.position.x+1.4,camera.position.z-2.6)-Math.PI/2+.5;shadowAt(-1.4,2.6);emuHero.userData.pose({expr:sid==='final3'?'smug':'neutral',look:1,blink:blinkAt(t+.5)})}}
  // people
  [major,dig1,dig2,farmer].forEach(c=>c.visible=false);
  const put=(c,x,z,st,y=0)=>{c.visible=true;c.position.set(x,y,z);billboardY(c);if(y<.5)shadowAt(x,z);if(st)redraw(c,{...st,blink:st.blink??blinkAt(t+x)})};
  const gunner=(x,z,st)=>put(dig1,x,z,st);
  if(['h2','gun','b1','jam','b2','wait','sial'].includes(sid)){gunner(2.9,-.5,sid==='jam'||sid==='h2'&&t>A('burung')+1?{expr:'shock',armL:[1.6,.6],armR:[1.4,.8],handL:'open',handR:'open'}:{expr:sid==='wait'?'stern':'grin',armL:[1.4,.3],armR:[1.2,.6],handR:'fist'});
    if(['b1','b2','wait'].includes(sid))put(dig2,1.75,-.5,{expr:'stern',armR:[2.6,2.6],armL:[2.6,2.6]})}
  if(sid==='crops')put(farmer,-2,-6.5,{expr:'stern',armL:[2.5,.5],handL:'fist',armR:[1.8,.3],handR:'point'});
  if(['major','praise'].includes(sid)){put(major,.4,4.4,{expr:sid==='praise'?'grin':'stern',armR:sid==='major'?[2.6,2.3]:[1.4,.4],handR:sid==='major'?'open':'point',talk:sid==='praise'&&speaking(t)?+(.3+.6*Math.abs(Math.sin(t*13))).toFixed(1):0});
    if(sid==='major'){put(dig1,-1.0,4.0,{expr:'grin',armR:[2.6,2.3]});put(dig2,1.8,4.0,{expr:'stern',armR:[2.6,2.3]})}}
  if(sid==='truck1'||sid==='truck2'){dig2.visible=true;dig2.position.copy(truck.localToWorld(V(-2.4,1.0,.3)));billboardY(dig2);redraw(dig2,{expr:sid==='truck2'?'shock':'grin',armL:[1.4,.3],armR:[1.2,.6],handR:'fist',bob:sid==='truck2'?Math.round(Math.sin(t*20)*8):0})}
  if(sid==='retreat'){dig2.visible=true;dig2.position.copy(truck.localToWorld(V(-2.4,1.0,.3)));billboardY(dig2);redraw(dig2,{expr:'sad',armL:[.3,.2],armR:[.3,.2]})}
  if(sid==='lucky'){put(dig1,-1.2,3.8,{expr:'grin',armR:[2.6,1.6],handR:'fist'});put(dig2,2.0,3.6,{expr:'grin',armL:[2.6,1.6],handL:'fist'})}
  // cards
  {const on=sid==='yard1'||sid==='yard2';HEN.visible=on;FT.visible=on&&t>A('mobil')-.4;DROP.forEach(d=>d.visible=false);if(on){const hx=henX(t);HEN.position.set(hx,0,6.1+Math.sin(t*9)*.15);HEN.scale.setScalar(1.6);HEN.rotation.set(0,0,0);HEN.userData.pose({running:t>A('halaman'),run:t*2.6,angry:t>A('kebakaran')});
     const fx=ftX(t);FT.position.set(fx,Math.abs(Math.sin(t*8))*.03,6);FT.rotation.set(0,0,Math.sin(t*7)*.006);
     if(t>A('kebakaran')){const n=FT.localToWorld(V(1.5,2.95,0)),tg=V(hx,.4,6.1);DROP.forEach((d,i)=>{const ph=((t*1.6)+i/DROP.length)%1;d.visible=true;d.position.lerpVectors(n,tg,ph);d.position.y+=Math.sin(ph*Math.PI)*1.4;d.scale.setScalar(.7+ph*.8)})}}}
  yardCard.visible=false;if(0){yardCard.position.set(1.3,1.7,2.9);billboardY(yardCard);popCard(yardCard,t,A('bayangkan'));redraw(yardCard,{k:+seg(t,A('bayangkan'),A('desember')).toFixed(2)})}
  {const on=sid==='report';RDESK.visible=on;pop3D(Y.dit,t,shS.t0+.5,[1.0,2.05,4.75],.32,-.25,on)}
  reportCard.visible=false;if(0){reportCard.position.set(1.0,1.5,3.0);billboardY(reportCard);popCard(reportCard,t,shS.t0);redraw(reportCard,{k:+clamp((t-shS.t0-.4)/.4).toFixed(2)})}
  // Opa
  const showH=HOST_SHOTS.includes(sid);host.visible=showH;hostShadow.visible=showH;
  if(showH){let hp=[.4,3.6],st={expr:'smirk'};
    if(sid==='h3')st={expr:'grin',armL:[1.5,.1],handL:'point',armR:[.25,.2],handR:'baton',look:-.5};
    if(sid==='lucky')st={expr:'grin',armR:[2.6,1.6],handR:'fist',armL:[.25,.2],handL:'baton'};
    if(sid==='yard1'){hp=[1.7,9.2];st={expr:'grin',armL:[1.4,.5],handL:'open',armR:[.25,.2],handR:'baton',look:-1}}
    if(sid==='yard2')st={expr:'deadpan',armR:[1.8,.1],handR:'point',armL:[.25,.2],handL:'baton'};
    if(sid==='final1')st={expr:'smirk',armL:[1.45,.1],handL:'point',armR:[.25,.2],handR:'baton'};
    if(sid==='final2')st={expr:'deadpan',armR:[.25,.2],handR:'baton',look:-1};
    if(sid==='final3')st={expr:'wink',armR:[1.6,1.6],handR:'fist',armL:[.2,.2]};
    const cont=['yard2','final2','final3'].includes(sid);const pop=cont?1:backOut((t-shS.t0)/.3);
    host.scale.setScalar(Math.max(.05,pop));host.position.set(hp[0],0,hp[1]);hostShadow.position.set(hp[0]+.12,.08,hp[1]);hostShadow.scale.set(1.1*pop,.42*pop,1);
    const talk=speaking(t)?+(.25+.75*Math.abs(Math.sin(t*15.7))).toFixed(1):0;
    redraw(host,{...st,talk,blink:blinkAt(t+1.7),bob:Math.round(Math.sin(t*3)*3),wind:+(Math.sin(t*1.7)*.8).toFixed(2)});billboardY(host)}
  // 3D numbers
  pop3D(Y.y32,t,A('1932',1),[-6,9,-16],2.0,0,sid==='y32');
  pop3D(Y.n20,t,A('dua',1),[-8,4.4,-14],1.3,0,sid==='horde');
  pop3D(Y.n10,t,A('sepuluh',1),[2.4,2.6,-.6],.6,0,sid==='ammo');
  pop3D(Y.des,t,A('desember'),[0,7,-8],1.6,0,sid==='dec');
  pop3D(Y.n986,t,A('sembilan'),[-4,4.6,-14],1.3,0,sid==='n986');
  pop3D(Y.n10b,t,A('hampir'),[2.6,2.9,-1.2],.75,0,sid==='n10k');
  pop3D(Y.p1,t,A('sepuluh',3),[.6,3.7,2.8],.55,0,sid==='per');pop3D(Y.p2,t,A('per'),[.6,3.0,2.8],.5,0,sid==='per');
