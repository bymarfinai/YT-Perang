// STANDAR 819: semua tokoh 3D (versi C), termasuk Opa — diambil dari uji 819 (9 Des 2026)
// 019 — The Thing: the Great Seal carving that bugged the US ambassador (1945–1952).
//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
window.OPA_KELUAR=true;   // penutup: setelah narasi selesai Opa berjalan keluar frame (bukan hilang)
window.GERAK_CC=true;   // gerak tokoh CozyClay (assets/gerak, tools/cozyclay): jalan, diam, transisi gestur, aksi — harus DI DALAM //@@SET
const NOTXT=()=>{const g=new THREE.Group();g.userData.noFit=1;return g}; /* [uji] teks dibuang demi layar bersih */
CINE={light:{sun:1.6,hemi:.55,fill:.8,el:[10,22],exp:1.08},bloom:{amt:.45,th:1},grade:{split:.5,warm:.5,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.6,cool:.4},flash:'#ffe2b0',noHookFlash:true};
ENVOPT={particles:'leaves',birds:4,wind:1,indoor:[[-40,0,9]],clouds:false};
TOWN.forEach(o=>o.visible=false);
makeGround({kind:'meadow',amp:1,hill:20,pads:[[0,0,24],[-40,0,12],[40,-10,30]],tufts:900,rocks:40,seed:19});
// ---- Spaso House study (x=-40): wood floor, papered walls, desk, seal on the back wall ----
const RM=V(-40,0,0);const room=makeRoom({pos:RM,w:13,d:11,h:4.6,wall:'#6f7684',wains:'#3a2618',floor:'#6e4c30',kit:'mr-019-0'});
{const wp=mesh(new THREE.PlaneGeometry(12.6,3.3),new THREE.MeshStandardMaterial({map:rep(TX.detail,8,3),color:'#3c4250',roughness:.9,transparent:true,opacity:.4}),false,false);wp.position.set(RM.x,2.9,RM.z-5.36);scene.add(wp)}
const dsk=PK.desk({wood:'#5a3a22'});dsk.scale.setScalar(1.25);dsk.position.set(RM.x+1.4,0,RM.z-2.6);scene.add(dsk);
const chair=new THREE.Group();{const cm=new THREE.MeshStandardMaterial({color:'#6a2a24',roughness:.7});chair.add(mesh(new THREE.BoxGeometry(.7,.12,.7).translate(0,.55,0),cm));chair.add(mesh(new THREE.BoxGeometry(.7,.9,.1).translate(0,1,-.32),cm));[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]].forEach(([x,z])=>chair.add(mesh(new THREE.BoxGeometry(.06,.55,.06).translate(x,.27,z),new THREE.MeshStandardMaterial({color:'#3a2418'}))))}
chair.position.set(RM.x+1.4,0,RM.z-3.7);scene.add(chair);
const SEALW=V(RM.x+1.4,2.75,RM.z-5.3);const seal=PK.greatSeal();seal.scale.setScalar(1.7);seal.position.copy(SEALW);scene.add(seal);
const seal2=PK.greatSeal({showBug:1});seal2.scale.setScalar(2.4);scene.add(seal2);// the one on the inspection table (cut open)
const sealGlow=mesh(new THREE.SphereGeometry(.09,12,8),new THREE.MeshBasicMaterial({color:'#7dffaa',transparent:true,opacity:.0}),false,false);sealGlow.layers.set(L_FX);scene.add(sealGlow);
const chand=new THREE.Group();{const gm=new THREE.MeshStandardMaterial({color:'#d8b45a',roughness:.3,metalness:.6});chand.add(mesh(new THREE.TorusGeometry(.6,.04,6,20).rotateX(Math.PI/2),gm));for(let i=0;i<8;i++){const a=i/8*Math.PI*2;chand.add(mesh(new THREE.SphereGeometry(.07,8,6).translate(Math.cos(a)*.6,.1,Math.sin(a)*.6),new THREE.MeshStandardMaterial({color:'#fff4d0',emissive:'#ffdf9a',emissiveIntensity:.8})))}chand.add(mesh(new THREE.CylinderGeometry(.02,.02,1.2,6).translate(0,.6,0),gm))}
chand.position.set(RM.x+.5,3.4,RM.z-1);scene.add(chand);
const giftL=new THREE.PointLight('#fff0d8',14,6,1.4);giftL.position.set(RM.x+1.2,1.8,RM.z+3.4);scene.add(giftL);
// ---- Spaso House exterior + listening van across the street (x=40) ----
const EX=V(40,0,-10);const villa=PK.classicBuilding({w:22});villa.position.set(EX.x,0,EX.z-6);scene.add(villa);
{const rd=mesh(new THREE.PlaneGeometry(120,9).rotateX(-Math.PI/2),M(rep(TX.road,20,2),'#55575a'),false,true);rd.position.set(EX.x,.05,EX.z+8);scene.add(rd)}
const van=PK.truck30s?PK.truck30s():PK.radarVan();van.position.set(EX.x-10,0,EX.z+9.5);van.rotation.y=.3;scene.add(van);
const lamps=[-14,0,14].map(dx=>{const l=PK.streetLamp(4.6);l.position.set(EX.x+dx,0,EX.z+4);scene.add(l);return l});
const vBeam=mesh(new THREE.CylinderGeometry(.15,1.4,1,14,1,true).translate(0,.5,0),new THREE.MeshBasicMaterial({color:'#7dffaa',transparent:true,opacity:.0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}),false,false);vBeam.layers.set(L_FX);scene.add(vBeam);
const WIN=V(EX.x+3,6.2,EX.z+.2);
// ---- people ----
const kids=[0,1,2].map(()=>{const c=char3D('pioneer',1.3);scene.add(c);return c});
const amb=char3D('suit',1.85);scene.add(amb);const aide=char3D('admiral',1.85);scene.add(aide);
const sov=char3D('soviet',1.85);scene.add(sov);const tech=char3D('tech',1.82);scene.add(tech);const op=char3D('soviet',1.8);scene.add(op);
const sweeper=char3D('officer',1.8);scene.add(sweeper);const ambs=[char3D('suit',1.78),char3D('scholar',1.86),char3D('suit',1.9)];ambs.forEach(c=>scene.add(c));
// detektor genggam (tongkat + gelang) untuk petugas penyisir
const mkWand=(col)=>{const g=new THREE.Group(),m=new THREE.MeshStandardMaterial({color:'#2b2d31',roughness:.5,metalness:.3});g.add(mesh(new THREE.CylinderGeometry(.018,.018,.55,8).translate(0,.275,0),m));g.add(mesh(new THREE.TorusGeometry(.11,.016,8,20).translate(0,.66,0),new THREE.MeshStandardMaterial({color:col,roughness:.4,metalness:.4})));g.add(mesh(new THREE.BoxGeometry(.07,.1,.05).translate(0,.06,0),m));scene.add(g);g.visible=false;return g};
const wand=mkWand('#8a8d90'),wand2=mkWand('#c9a13a');wand.name='wand';wand2.name='wand2';
// tangga lipat untuk menggantung ukiran
const sladder=new THREE.Group();{const lm=new THREE.MeshStandardMaterial({map:rep(TX.wood,1,1),color:'#9a7448',roughness:.8});[-1,1].forEach(k=>{[-.22,.22].forEach(x=>{const r=mesh(new THREE.BoxGeometry(.05,1.25,.05).translate(0,.6,0),lm);r.position.set(x*1.5,0,k*.28);r.rotation.x=-k*.22;sladder.add(r)})});for(let i=0;i<3;i++)sladder.add(mesh(new THREE.BoxGeometry(.66,.04,.14).translate(0,.3+i*.3,.2-i*.065),lm));sladder.add(mesh(new THREE.BoxGeometry(.52,.05,.3).translate(0,1.2,0),lm))}scene.add(sladder);sladder.visible=false;
// "tanpa baterai, tanpa kabel": baterai & steker muncul lalu dicoret
const mkX=()=>{const g=new THREE.Group(),m=new THREE.MeshBasicMaterial({color:'#e23a2e',toneMapped:false,depthTest:false});[-1,1].forEach(k=>{const b=new THREE.Mesh(new THREE.BoxGeometry(.19,.028,.01),m);b.rotation.z=k*Math.PI/4;b.renderOrder=30;g.add(b)});g.traverse(o=>o.layers.set(L_FX));return g};
const NB=new THREE.Group();scene.add(NB);NB.visible=false;
const nbBat=new THREE.Group();{const bm=new THREE.MeshStandardMaterial({color:'#2f6fb0',roughness:.4,metalness:.3}),cm=new THREE.MeshStandardMaterial({color:'#d8d8d8',roughness:.3,metalness:.7});nbBat.add(mesh(new THREE.CylinderGeometry(.035,.035,.1,16),bm));nbBat.add(mesh(new THREE.CylinderGeometry(.036,.036,.022,16).translate(0,.045,0),new THREE.MeshStandardMaterial({color:'#e3bf55',roughness:.35,metalness:.5})));nbBat.add(mesh(new THREE.CylinderGeometry(.012,.012,.014,10).translate(0,.063,0),cm));nbBat.userData.x=mkX();nbBat.add(nbBat.userData.x)}NB.add(nbBat);
const nbPlug=new THREE.Group();{const pm=new THREE.MeshStandardMaterial({color:'#28282c',roughness:.5}),cm=new THREE.MeshStandardMaterial({color:'#d8d8d8',roughness:.3,metalness:.7});nbPlug.add(mesh(new THREE.BoxGeometry(.06,.07,.035),pm));[-.014,.014].forEach(x=>nbPlug.add(mesh(new THREE.BoxGeometry(.008,.035,.004).translate(x,.05,0),cm)));const cv=new THREE.CatmullRomCurve3([V(0,-.035,0),V(.01,-.08,0),V(-.03,-.12,0),V(.02,-.16,0),V(0,-.2,0)]);nbPlug.add(mesh(new THREE.TubeGeometry(cv,20,.008,6),pm));nbPlug.userData.x=mkX();nbPlug.add(nbPlug.userData.x)}NB.add(nbPlug);
const FX=fxPool(30);
// ---- cards ----
const bugCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const cardEm=new THREE.Group(); /* [uji] kartu tak terpakai */
Object.assign(Y,{y45:makeYear('1945'),y52:makeYear('1952'),t7:makeYear('± 7 TAHUN'),thing:makeYear('"THE THING"'),lm:NOTXT(),lr:NOTXT(),la:NOTXT(),nb:NOTXT(),ob:NOTXT()});
// soft stratus + mist around the residence (exterior shots)
makeMist([{c:V(40,0,-60),r:[160,40],n:24,s:[30,60],y:[1,7],op:.32},{c:V(40,0,-24),r:[50,8],n:10,s:[8,16],y:[.3,2.5],op:.18},{c:V(0,0,-80),r:[360,280],n:24,s:[60,120],y:[70,110],op:.45,drift:3}],{seed:19});
// ---- X-RAY labels (dot + line + word) pointing at the bug's parts ----
const lblLine=()=>{const g=new THREE.Group(),m=new THREE.MeshBasicMaterial({color:'#ffd21f',toneMapped:false,depthTest:false});g.add(new THREE.Mesh(new THREE.CylinderGeometry(.0008,.0008,1,6).translate(0,.5,0),m));const d=new THREE.Mesh(new THREE.SphereGeometry(.0035,10,8),m);g.add(d);g.userData.dot=d;g.renderOrder=20;g.traverse(o=>{o.layers.set(L_FX);o.renderOrder=20});scene.add(g);g.visible=false;return g};
const LBL=[lblLine(),lblLine(),lblLine()];
function setLbl(g,from,to,k){g.visible=k>0;if(!g.visible)return;const d=to.clone().sub(from);g.position.copy(to);g.userData.dot.position.set(0,0,0);g.children[0].quaternion.setFromUnitVectors(V(0,1,0),d.clone().negate().normalize());g.children[0].scale.set(1,d.length()*k,1)}
// ---- EXPLAINER MAQUETTE on the ambassador's own desk: e-money card + reader → then the seal + listening van ----
dsk.updateMatrixWorld(true);const DTOP=new THREE.Box3().setFromObject(dsk).max.y,DM=V(RM.x+1.4,DTOP,RM.z-2.55);
const mk=new THREE.Group();mk.position.copy(DM);scene.add(mk);
{const mat=new THREE.MeshStandardMaterial({color:'#5a3a24',roughness:.6});mk.add(mesh(new THREE.BoxGeometry(1.0,.012,.6).translate(0,.006,0),mat));
 const lm=new THREE.MeshStandardMaterial({color:'#2e2a26',roughness:.5});mk.add(mesh(new THREE.BoxGeometry(.09,.012,.012).translate(.38,.03,-.22),lm))}
const reader=new THREE.Group();{const b=new THREE.MeshStandardMaterial({color:'#2b2d31',roughness:.45,metalness:.1});reader.add(mesh(new THREE.BoxGeometry(.13,.05,.17).translate(0,.025,0),b));reader.add(mesh(new THREE.BoxGeometry(.1,.004,.1).translate(0,.052,-.02),new THREE.MeshStandardMaterial({color:'#1a1a1a'})))}
const rdScr=mesh(new THREE.PlaneGeometry(.08,.03),new THREE.MeshBasicMaterial({color:'#2a3a2a',toneMapped:false}));rdScr.rotation.x=-Math.PI/2+.5;rdScr.position.set(0,.056,.06);reader.add(rdScr);reader.position.set(.18,.012,.02);mk.add(reader);
const ecard=new THREE.Group();{ecard.add(mesh(new THREE.BoxGeometry(.086,.003,.054),new THREE.MeshStandardMaterial({color:'#2c5aa0',roughness:.35})));ecard.add(mesh(new THREE.BoxGeometry(.014,.004,.011).translate(-.022,.001,-.006),new THREE.MeshStandardMaterial({color:'#e3bf55',roughness:.3,metalness:.6})))}mk.add(ecard);
const mSeal=PK.greatSeal();mSeal.scale.setScalar(.38);mSeal.position.set(-.12,.13,-.18);mk.add(mSeal);
{const em=new THREE.MeshStandardMaterial({color:'#3a2618',roughness:.6});mk.add(mesh(new THREE.BoxGeometry(.012,.14,.012).translate(-.12,.07,-.2),em));mk.add(mesh(new THREE.BoxGeometry(.09,.012,.06).translate(-.12,.018,-.2),em))}
const mVan=PK.truck30s({body:'#3c4a3a'});mVan.scale.setScalar(.05);mVan.position.set(.26,.012,.12);mVan.rotation.y=2.6;mk.add(mVan);
const mBeam=mesh(new THREE.CylinderGeometry(.004,.03,1,12,1,true).translate(0,.5,0),new THREE.MeshBasicMaterial({color:'#7dffaa',transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}),false,false);mBeam.layers.set(L_FX);mk.add(mBeam);
mk.visible=false;
const mkR=[0,1,2].map(()=>{const m=mesh(new THREE.TorusGeometry(.03,.0016,6,32),new THREE.MeshBasicMaterial({color:'#7dffaa',transparent:true,toneMapped:false,depthWrite:false}),false,false);m.layers.set(L_FX);mk.add(m);return m});
function pulse(pos,axis,col,t){mkR.forEach((m,i)=>{const ph=(t*1.3+i/3)%1;m.visible=true;m.position.copy(pos);m.quaternion.setFromUnitVectors(V(0,0,1),axis);m.scale.setScalar(.6+ph*3.2);m.material.opacity=(1-ph)*.9;m.material.color.set(col)})}

//@@STORY
MUSIC_MODE='spy';PRESET_B='day';
const PROPER=new Set(['soviet','amerika','agustus','moskow','duta','besar','averell','harriman','leon','theremin','the','thing']);
const FIX={'everel':'Averell','herimen':'Harriman','teremin':'Theremin','de':'The','thing':'Thing','thing.':'Thing.','i-mani':'e-money'};  // [VO asli] koreksi timing Scribe: '1952' 42.88–44.55, 'petugas' mulai 44.80 (cek energi audio)
const t_hookEnd=A('agustus');
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "Anak-anak Soviet memberi" → 'soviet' = seal | cerita | radio,zap,heartbeat | O(SEALW,[1.8,-.6,3.4],[.3,-.15,1.4],[0,0,0]) | seal | 0.49s
// h2 | "hadiah ke duta besar Amerika..." → 'hadiah' = van | flash-forward | hum,whoosh | - | van | 1.33s
// h3 | "isinya alat sadap." → Opa | opa | thud,pop | B(s.id)] | Opa | -
// y45 | "Agustus 1945," → '1945' = Y.y45 | cerita | timpani |  | Y.y45 | 5.53s
// y45b | "perang hampir selesai." → 'selesai' = villa | glide | - | O(EX,[-8,3,24],[-6,3.4,20],[0,5,-6]) fov46 | villa | 7.75s
// gift | "Di Moskow, rombongan pelajar Soviet" → 'rombongan' = kids | cerita | steps,crowd | O(RM,[.9,1.0,10.6],[.6,1.05,9.6],[.25,1.35,.4]) fov48 | kids | 9.31s
// gift2 | "menyerahkan ukiran kayu lambang negara Amerik…" → 'ukiran' = seal2 | glide | - | O(V(RM.x+.9,1.0,RM.z+1.45),[-1.4,.4,2.8],[-1.2,. fov42 | seal2 | 11.31s
// close | "elang berperisai," → 'elang' = seal2 | cerita | creak | O(V(RM.x+.9,1.0,RM.z+1.45),[.7,.25,1.9],[.45,.15 fov36 | seal2 | 13.46s
// harr | "kepada Duta Besar Averell Harriman." → 'duta' = amb | glide | - | O(RM,[-1.2,1.25,4.6],[-.9,1.3,4.1],[1.4,1.55,.4] fov38 | amb | 14.95s
// harr2 | "Tanda persahabatan." → 'persahabatan' = amb | glide | cheer | O(RM,[.6,1.6,2.6],[.8,1.6,2.2],[1.6,1.6,.4]) fov40 | amb | 17.25s
// hang | "Ukiran itu digantung di ruang kerja" → 'digantung' = seal | cerita | thud,clang | O(SEALW,[-1.6,-.9,6.6],[-1,-.8,5.4],[0,-.4,0]) fov42 | seal | 18.94s
// hang2 | "kediaman sang duta besar." → 'besar' = seal | glide | - | O(SEALW,[3,-1.2,5],[2.4,-1.1,4.4],[0,-.2,0]) fov42 | seal | 21.52s
// xray | "Masalahnya, di dalamnya tersembunyi alat sadap" → 'tersembunyi' = seal | cerita | zap,eerie | O(SEALW,[.5,0,2.6],[.2,0,1.8],[0,0,0]) fov34 | seal | 23.66s
// name | "rancangan Leon Theremin." → Opa | opa | pop |  | Opa | -
// nobat | "Tanpa baterai, tanpa kabel. Alat itu" → 'baterai' = seal.userData.bug | glide | pop | BUG(),d=lerp(1.0,.75,sp) fov32 | seal.userData.bug | 26.99s
// quiet | "diam saja," → 'diam' = seal | cerita | tick | O(SEALW,[2.4,-1.6,5],[1.8,-1.5,4.2],[0,-.1,0]) fov42 | seal | 29.22s
// van | "sampai Soviet menembakkan" → 'menembakkan' = van | cerita | radio,hum | O(EX,[-24,.7,16],[-21,.9,14],[-9,2.4,8]) fov44 | van | 30.79s
// van2 | "gelombang radio dari luar gedung." → 'radio' = van | glide | zap | O(van.position,[4,1.4,4],[3.4,1.5,3.4],[2,1.6,1. fov42 | van | 31.95s
// talk | "Barulah ia memantulkan suara" → 'memantulkan' = amb | cerita | radio,static | O(RM,[2.4,1.5,4.8],[2,1.5,4.2],[1.2,1.6,-2]) fov46 | amb | 34.34s
// talk2 | "percakapan di ruangan." → 'ruangan' = amb | glide | - | O(RM,[.2,1.6,1.6],[.3,1.6,1.2],[.4,1.6,-2.2]) fov40 | amb | 36.12s
// sweep | "Karena hampir tidak memancarkan apa-apa," → 'memancarkan' = tech | cerita | steps,beep | O(RM,[-3.4,1.2,6.6],[-2.6,1.2,6],[.2,1.4,-1.2]) fov50 | tech | 38.07s
// sweep2 | "pemeriksaan biasa tidak menemukannya." → 'pemeriksaan' = tech | glide | beep | O(RM,[2.6,1.5,5.2],[2.4,1.5,4.8],[0,1.3,-1]) fov46 | tech | 39.24s
// y52 | "Untungnya, tahun 1952" → '1952' = Y.y52 | cerita | timpani | O(RM,[0,2.4,7.6],[0,2.6,6.8],[1,2.2,-3]) fov48 | Y.y52 | 42.64s
// y52b | "petugas keamanan Amerika menyisir ulang" → 'menyisir' = tech | cerita | - | O(RM,[-1,1.6,3.2],[-.8,1.6,2.8],[.2,1.3,-1]) fov44 | tech | 45.29s
// y52c | "dengan peralatan khusus..." → 'khusus' = tech | glide | beep | O(RM,[1.2,1.8,3],[1.4,1.8,2.6],[2.6,1.5,-1.6]) fov42 | tech | 47.07s
// found | "dan menemukannya di dalam ukiran." → 'menemukannya' = seal2 | cerita | screech,crash,clang | O(V(RM.x+1.4,1.05,RM.z-2.6),[1.8,1.1,2.4],[1.2,. fov38 | seal2 | 48.34s
// sial | "Sialnya... lambang itu sudah" → Opa | opa | whoosh |  | Opa | -
// seven | "tergantung sekitar tujuh tahun," → 'tujuh' = Y.t7 | cerita | tick | O(SEALW,[-2.4,-1.2,6],[2.4,-1.1,6],[0,-.4,0]) fov44 | Y.t7 | 53.47s
// seven2 | "melewati beberapa duta besar." → 'duta' = seal | glide | - | O(SEALW,[0,-1.5,7.4],[.3,-1.45,6.8],[-1.2,-1,0]) fov44 | seal | 55.30s
// game1 | "Bayangkan kartu e-money yang bisa" → Opa | opa | pop | V(0,.03,0)) fov9 | Opa | -
// game1b | "dibaca tanpa baterai..." → Opa | opa · glide | beep | V(0,.03,0)) fov9 | Opa | -
// game2 | "cara kerjanya mirip, tapi yang dibaca" → Opa | opa | - | A('isi')+.15,s.t1+.1)),L=DM.clone().add(V(0,.03, fov9 | Opa | -
// game2b | "isi obrolanmu. Alat itu" → Opa | opa | pop | A('isi')+.15,s.t1+.1)),L=DM.clone().add(V(0,.03, fov9 | Opa | -
// thing | "dijuluki: The Thing." → 'thing' = Y.thing | cerita | timpani,eerie,whoosh | O(SEALW,[.5,-.5,3.4],[0,-.2,2.3],[0,.1,0]) fov40 | Y.thing | 65.19s
// final1 | "Karena kadang, hadiah paling tulus..." → Opa | opa | - |  | Opa | -
// final2 | "adalah yang paling banyak mendengar." → Opa | opa | zap |  | Opa | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[[0,'h1'],[A('hadiah'),'h2'],[A('isinya'),'h3'],
  [A('agustus'),'y45'],[A('perang'),'y45b'],[A('di',1),'gift'],[A('menyerahkan'),'gift2'],[A('elang'),'close'],[A('kepada'),'harr'],[A('tanda'),'harr2'],[A('ukiran',2),'hang'],[A('kediaman'),'hang2'],
  [A('masalahnya'),'xray'],[A('rancangan'),'name'],[A('tanpa',1),'nobat'],[A('diam'),'quiet'],[A('sampai',1),'van'],[A('gelombang'),'van2'],[A('barulah'),'talk'],[A('percakapan'),'talk2'],
  [A('karena',1),'sweep'],[A('pemeriksaan'),'sweep2'],[A('untungnya'),'y52'],[A('petugas'),'y52b'],[A('dengan'),'y52c'],[A('menemukannya',2)-.3,'found'],
  [A('sialnya'),'sial'],[A('tergantung'),'seven'],[A('melewati'),'seven2'],[A('bayangkan'),'game1'],[A('dibaca',1),'game1b'],[A('cara'),'game2'],[A('isi'),'game2b'],[A('dijuluki'),'thing'],[A('karena',2),'final1'],[A('adalah'),'final2'],[END+5,'end']];
// ---- koreografi (fungsi murni dari t: dipakai rig() dan UPDATE) ----
const TG={gift:A('di',1),give:A('menyerahkan'),close:A('elang'),harr:A('kepada'),tanda:A('tanda'),hang:A('ukiran',2),hang2:A('kediaman'),van:A('sampai',1),sw:A('karena',1),sw2:A('pemeriksaan'),y52:A('untungnya'),y52b:A('petugas'),y52c:A('dengan'),found:A('menemukannya',2)-.3,seven:A('tergantung'),game1:A('bayangkan')};
const KZ=RM.z+1.0;
const kwalk=t=>smoother(seg(t,TG.gift-.4,TG.give-.1));
const kidX=(i,t)=>RM.x+lerp(-3.7,-.55,kwalk(t))+i*.62-.9*smoother(seg(t,TG.give+1.5,TG.give+2.3));
function sealCarry(t){const a=V(RM.x+lerp(-3.7,-.55,kwalk(t))+.93,.86+(kwalk(t)<1?Math.abs(Math.sin(t*7))*.03:0),KZ+.22),b=V(RM.x+1.28,1.1,KZ+.24);
  const g=smoother(seg(t,TG.give+.3,TG.give+1.35)),p=a.lerp(b,g);p.y+=Math.sin(g*Math.PI)*.3;
  const tuck=smoother(seg(t,TG.tanda-.25,TG.tanda+.25)),up=smoother(seg(t,TG.harr-.05,TG.harr+.55))*(1-tuck);p.y+=up*.98;p.x+=tuck*.42;p.y-=tuck*.02;return p}
const vanAt=t=>V(EX.x-10-((t>TG.van-.6&&t<TG.van+.8)?16*(1-smoother(seg(t,TG.van-.15,TG.van+.75))):0),0,EX.z+9.5);
const swX=t=>RM.x+lerp(-3.6,3.3,seg(t,TG.sw-.2,TG.y52-.5));
const t52X=t=>RM.x+lerp(4.6,2.9,smoother(seg(t,TG.y52,TG.y52b-.2)))-lerp(0,1.0,smoother(seg(t,TG.y52b,TG.y52c+.4)));
// [919] sub-shot → set asal
const BASE={y45b:'y45',gift2:'gift',harr2:'harr',hang2:'hang',van2:'van',talk2:'talk',sweep2:'sweep',y52b:'y52',y52c:'y52',seven2:'seven',game1b:'game1',game2b:'game2'},B=id=>BASE[id]||id;
const HOST_SHOTS=['h3','name','sial','game1','game1b','game2','game2b','final1','final2'];
const FLASH_FWD=['h2']; // hook = klimaks: van Soviet menembakkan gelombang ke jendela
const GLIDE={nobat:0.8,y45b:.7,gift2:.6,harr2:.6,hang2:.7,van2:.6,talk2:.6,sweep2:.6,y52c:.6,seven2:.7,game1b:.6};
CAP_HIDE.push([A('agustus'),A('1945',1,true)],[A('tahun',1),A('1952',1,true)],[A('sekitar'),A('tahun',2,true)]);
const DIPS=[[A('agustus'),'#0b0d14',.25],[A('untungnya'),'#0b0d14',.25]];
const IRIS=[[A('bayangkan'),.5],[A('dijuluki'),.5]];
const WHIPS=[[A('masalahnya'),1,.36]];
const FLASHES=[[A('menemukannya',2),.2,.25]];
const IMPACTS=[[.05,.04],[A('sadap',1),.06],[A('theremin'),.04],[A('gedung'),.05],[A('menemukannya',2),.08],[A('tahun',2),.05],[A('thing'),.07]];
const NIGHT=['h2','van','quiet'];
const LIGHT_FIX={h2:{key:2.4,exp:1.3},van:{key:2.2,exp:1.3},van2:{key:1.3,exp:1.1}};
// Opa inside the study (no more empty meadow): per-shot spot p=[x,z] relative to RM, camera c→c1, look l (all RM-relative)
const HS={h3:{p:[.4,-4.4],c:[-.7,1.5,.3],c1:[-.45,1.5,-.35],l:[.85,2.2,-4.8],fov:44,roll:3},      /* Opa left third, the seal upper right */
  name:{p:[.4,-4.4],c:[2.7,1.6,-.3],c1:[2.4,1.65,-.8],l:[.85,2.2,-4.8],fov:42,roll:-2},
  sial:{p:[3.0,-3.9],c:[4.3,1.6,.6],c1:[4.0,1.6,.1],l:[2.3,2.0,-4.6],fov:44,roll:-3},
  final1:{p:[.4,-4.4],c:[-.1,1.65,.5],c1:[.1,1.7,-.1],l:[.95,2.2,-4.8],fov:42,roll:2},
  final2:{p:[.4,-4.4],c:[.75,1.85,-2.0],c1:[.7,1.85,-2.45],l:[.55,1.98,-4.4],fov:36,roll:0}};
const RL=(a)=>V(RM.x+a[0],a[1],RM.z+a[2]);
const BUG=()=>{seal.updateMatrixWorld(true);return seal.userData.bug.getWorldPosition(V(0,0,0))};
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'day',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};
  const IN=()=>{r.preset=.45;r.pb='golden';r.fill=1.3};
  switch(B(s.id)){
    case 'h1': O(SEALW,[1.8,-.6,3.4],[.3,-.15,1.4],[0,0,0]);IN();r.fov=CAM.crash(t,s.t0,52,38,.3);r.creep=0;r.roll=-6+lt*3;r.focus=SEALW.clone();r.fstop=1.8;r.pos.add(CAM.shake(t,.02,1.4,2));break;
    case 'h2': {const vp=vanAt(t);r.pos=V(vp.x-6.5,2.0,vp.z+5.5).add(CAM.shake(t,.03,1,4));r.look=V(vp.x+6,3.6,vp.z-4.4);r.fov=50;r.pb='night';r.fill=1.6;r.creep=0;r.focus=vp.clone().add(V(0,2,0));r.fstop=2.8;r.roll=4;break}
    case 'y45': {const k=CAM.keys(t,[[s.t0-.3,[EX.x-26,1.2,EX.z+30],[EX.x-6,4,EX.z-4],50,-3],[s.t1+.3,[EX.x-12,9,EX.z+38],[EX.x,6.5,EX.z-6],44,0]]);r.pos=k.pos;r.look=k.look;r.fov=k.fov;r.roll=k.roll}r.pb='golden';r.fov*=1;r.creep=0;r.noBokeh=1;break;   /* low → crane up to the whole residence */
    case 'gift': {const cx=kidX(1,t)+lerp(.2,.55,sp);r.pos=V(cx-.3,1.25,KZ+4.0);r.look=V(cx,.95,KZ);IN();r.fill=1.5;r.fov=54;r.creep=0;r.focus=V(cx,1,KZ)}break;
    case 'close': {const p=seal2.visible&&seal2.position.y>.3?seal2.position.clone():sealCarry(t);r.pos=p.clone().add(V(lerp(.3,.18,sp),.04,lerp(1.25,1.0,sp)));r.look=p;IN();r.fov=36;r.creep=0;r.focus=p;r.fstop=2.8}break;
    case 'harr': O(V(RM.x,0,KZ),[.4,1.15,3.9],[.6,1.2,3.5],[1.2,1.55,0]);IN();r.fill=1.5;r.fov=42;r.creep=0;r.focus=V(RM.x+1.7,1.6,KZ);r.fstop=2.8;break;
    case 'hang': O(SEALW,[-1.3,-.8,5.6],[-.9,-.7,4.9],[-.3,-.7,0]);IN();r.fov=42;r.creep=0;break;
    case 'xray': O(SEALW,[.5,0,2.6],[.2,0,1.8],[0,0,0]);IN();r.fov=34;r.creep=0;r.dof=.3;r.focus=SEALW.clone();break;
    case 'nobat': {const B=BUG(),d=lerp(1.5,1.25,sp);r.pos=B.clone().add(V(.1*d,.03,d));r.look=B.clone().add(V(0,-.03,0));r.fov=32;IN();r.focus=B;r.fstop=5;r.roll=lerp(2,0,sp)}break;   /* x-ray push onto the bug */
    case 'game1': {const L=DM.clone().add(V(lerp(0,.13,smoother(sp)),.04,0));r.pos=CAM.iso(L,lerp(28,20,sp),lerp(30,38,sp),lerp(.9,.34,smoother(sp)));r.look=L;r.fov=9;IN();r.focus=L;r.fstop=2.8}break;   /* maquette on the ambassador's desk */
    case 'game2': {const k=smoother(seg(t,A('isi')+.55,A('dijuluki')-.1)),L=DM.clone().add(V(-.06,.1,-.02)).lerp(DM.clone().add(V(.55,.85,-1.4)),k);const fv=lerp(9,38,k);r.pos=CAM.iso(L,lerp(14,26,k),lerp(24,12,k),lerp(.85,3.8,k),fv);r.look=L;r.fov=fv;   /* lensa melebar saat mundur: kamera tetap di dalam ruangan (fov 9 di 24 m menembus dinding/plafon) */IN();r.focus=DM.clone();r.fstop=2.8}break;   /* pull back: Opa behind the desk, the seal on the wall */
    case 'name': case 'sial': case 'final1': case 'final2': case 'h3': {const h=HS[B(s.id)];r.pos=P3(RL(h.c).toArray(),RL(h.c1).toArray(),sp);r.look=RL(h.l);r.fov=h.fov;r.roll=h.roll;IN();r.creep=.0012;r.focus=RL([h.p[0],1.6,h.p[1]]);r.fstop=2.2}break;
    case 'quiet': O(SEALW,[2.4,-1.6,5],[1.8,-1.5,4.2],[0,-.1,0]);r.pb='night';r.preset=.3;r.fill=1.3;r.fov=42;r.focus=SEALW.clone();break;
    case 'van': O(EX,[-24,.7,16],[-21,.9,14],[-9,2.4,8]);r.pb='night';r.fill=1.6;r.fov=44;r.creep=0;r.roll=-3;break;
    case 'talk': O(RM,[.7,1.6,1.9],[.9,1.6,1.4],[1.05,1.9,-4]);IN();r.fill=1.5;r.fov=46;r.creep=0;r.focus=V(RM.x+.4,1.6,RM.z-2.2);break;
    case 'sweep': {const x=swX(t);r.pos=V(lerp(RM.x-2.2,RM.x+.4,sp),1.5,RM.z+.9);r.look=V(x+.25,1.45,RM.z-4.3);IN();r.fill=1.5;r.fov=46;r.creep=0}break;
    case 'y52': O(RM,[.2,1.5,2.2],[.6,1.55,1.7],[2.6,1.9,-4.6]);IN();r.fill=1.4;r.fov=46;r.creep=0;break;
    case 'found': O(V(RM.x+1.4,1.05,RM.z-2.6),[1.8,1.1,2.4],[1.2,.9,1.7],[.2,.1,0]);IN();r.fill=1.5;r.fov=38;r.creep=0;r.focus=V(RM.x+1.4,1.1,RM.z-2.6);r.fstop=2;break;
    case 'seven': O(SEALW,[-1.2,-1.2,7.6],[1.2,-1.15,7.6],[0,-.75,0]);IN();r.fov=44;r.creep=0;break;
    case 'thing': O(SEALW,[.5,-.5,3.4],[0,-.2,2.3],[0,.1,0]);IN();r.fill=1.4;r.fov=40;r.creep=0;r.focus=SEALW.clone();r.fstop=1.8;break;
    default: hostCam(r,O,false);
  }
  switch(s.id){ // [919] sudut kamera sub-shot
    case 'y45b': O(EX,[-8,3,24],[-6,3.4,20],[0,5,-6]);r.fov=46;break;
    case 'gift2': O(V(RM.x,0,KZ),[.5,1.25,4.0],[.75,1.2,3.5],[.8,1.0,0]);r.fov=52;r.creep=0;r.dof=0;break;
    case 'harr2': O(V(RM.x,0,KZ),[1.3,1.4,3.5],[1.2,1.4,3.1],[1.12,1.3,0]);r.fov=46;r.creep=0;break;
    case 'hang2': O(SEALW,[2.6,-1.1,5.2],[2.1,-1.05,4.7],[.2,-.75,0]);r.fov=42;break;
    case 'van2': O(vanAt(t),[4,1.4,4],[3.4,1.5,3.4],[2,1.6,1.4]);r.fov=42;break;
    case 'talk2': O(RM,[.35,1.6,1.9],[.45,1.6,1.5],[.55,1.5,-2.2]);r.fov=44;break;
    case 'sweep2': {const x=swX(t);r.pos=V(lerp(RM.x+3.9,RM.x+3.5,sp),1.6,RM.z-.9);r.look=V((x+RM.x+1.4)/2,1.7,RM.z-4.8);r.fov=52;r.creep=0}break;
    case 'y52b': {const x=t52X(t);r.pos=V(lerp(RM.x-.9,RM.x-.6,sp),2.25,RM.z-2.6);r.look=V(x-.2,1.45,RM.z-4.6);r.fov=44;r.creep=0}break;
    case 'y52c': O(RM,[3.9,1.65,-1.2],[3.6,1.7,-1.6],[1.55,2.15,-5.0]);r.fov=42;r.creep=0;break;
    case 'seven2': O(SEALW,[1.2,-1.15,7.6],[1.5,-1.15,7.2],[.2,-.75,0]);r.fov=44;break;
    case 'game1b': {const L=DM.clone().add(V(0,.03,0));r.pos=CAM.iso(L,lerp(-4,-10,sp),30,.8);r.look=L;r.fov=9}break;
  }
  r.pos.add(CAM.hand(t,r.pos,r.look,.003,s.i));
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}

// Narasi → Layar (STANDAR 001)
const SUBJ={
  h1:{say:'soviet',at:subjBox(seal)}, h2:{say:'hadiah',at:subjBox(van)}, y45:{say:'1945',at:subjBox(Y.y45)}, y45b:{say:'selesai',at:subjBox(villa)},
  gift:{say:'rombongan',at:subjBox(...kids)}, gift2:{say:'ukiran',at:subjBox(seal2)}, close:{say:'elang',at:subjBox(seal2)}, harr:{say:'duta',n:2,at:subjBox(amb)}, harr2:{say:'persahabatan',at:subjBox(amb)},
  hang:{say:'digantung',at:subjBox(seal)}, hang2:{say:'besar',n:3,at:subjBox(seal)}, xray:{say:'tersembunyi',at:subjBox(seal)}, nobat:{say:'baterai',at:subjBox(seal.userData.bug)}, quiet:{say:'diam',at:subjBox(seal)},
  van:{say:'menembakkan',at:subjBox(van)}, van2:{say:'radio',at:subjBox(van)}, talk:{say:'memantulkan',at:subjBox(amb)}, talk2:{say:'ruangan',at:subjBox(amb)},
  sweep:{say:'memancarkan',at:subjBox(sweeper)}, sweep2:{say:'pemeriksaan',at:subjBox(sweeper)}, y52:{say:'1952',at:subjBox(Y.y52)}, y52b:{say:'menyisir',at:subjBox(tech)}, y52c:{say:'khusus',at:subjBox(seal)},
  found:{say:'menemukannya',n:2,at:subjBox(seal2)}, seven:{say:'tujuh',at:subjBox(Y.t7)}, seven2:{say:'duta',n:4,at:subjBox(seal)}, thing:{say:'thing',at:subjBox(Y.thing)},
};
// QA_OK — ditinjau 6 Des 2026 (contact sheet + frame CAM): temuan qa-clip ini sengaja/positif palsu.
//   PROP/CHAR = kotak-batas grup yang bertumpuk (deret kendaraan, bangunan latar, benda di dalam tenda/ruang, benda parkir di y −200)
//   CAM = kamera di dalam kotak-batas grup besar (interior sengaja: tenda, kabin, terowongan; atau grup latar), frame dicek bersih
//   EDGE = figuran di tepi frame pada shot rapat, bukan subjek
const QA_OK={'*':["PROP desk@-39,0,-3 × greatSeal@-39,1,-3"],
  close:["EDGE char:suit"],hang:["EDGE char:suit"],hang2:["EDGE char:admiral"],talk2:["EDGE char:admiral"],
  gift2:["EDGE char:pioneer"],
  harr2:["EDGE char:pioneer"],
  seven2:["EDGE char:suit"],
  y52b:["EDGE char:tech"]};
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.radio(w,1.2);S.zap(w+.6);S.heartbeat(w+.2,2,.6)}],[A('hadiah'),(S,w)=>{S.hum(w,1.6,.8);S.whoosh(w)}],[A('sadap',1),(S,w)=>S.thud(w,.8)],[A('isinya'),(S,w)=>S.pop(w)],
  [A('agustus'),(S,w)=>S.timpani(w)],[A('di',1),(S,w)=>{S.steps(w,4,.35,.6,1);S.crowd(w,2,.5)}],[A('elang'),(S,w)=>S.creak(w,.5)],[A('persahabatan'),(S,w)=>S.cheer(w,1.4,.5)],
  [A('ukiran',2),(S,w)=>{S.thud(w+.4,.4);S.clang(w+.45,900,.15)}],[A('masalahnya'),(S,w)=>{S.zap(w);S.eerie(w,2.4,.8)}],[A('rancangan'),(S,w)=>S.pop(w)],[A('tanpa',1),(S,w)=>S.pop(w)],[A('kabel'),(S,w)=>S.pop(w)],
  [A('diam'),(S,w)=>S.tick(w,3,.5)],[A('sampai',1),(S,w)=>{S.radio(w,1);S.hum(w+.4,2,1.2)}],[A('radio'),(S,w)=>S.zap(w)],[A('barulah'),(S,w)=>{S.radio(w+.3,.8,.6);S.static(w+1.2,.6)}],
  [A('karena',1),(S,w)=>{S.steps(w,5,.4,.5,1);S.beep(w+1,900,.4)}],[A('menemukannya',1),(S,w)=>S.beep(w,600,.5)],[A('untungnya'),(S,w)=>S.timpani(w)],[A('khusus'),(S,w)=>{S.beep(w,1400);S.beep(w+.2,1600);S.beep(w+.4,1900)}],
  [A('menemukannya',2)-.25,(S,w)=>{S.screech(w,.4,.6);S.crash(w+.25,.6);S.clang(w+.35,1200,.4)}],[A('sialnya'),(S,w)=>S.whoosh(w)],[A('tujuh'),(S,w)=>S.tick(w,4,.8)],
  [A('bayangkan'),(S,w)=>S.pop(w)],[A('dibaca',1),(S,w)=>S.beep(w,2200,.5)],[A('obrolanmu'),(S,w)=>S.pop(w)],[A('dijuluki'),(S,w)=>{S.timpani(w);S.eerie(w,2,.6)}],[A('karena',2)-.15,(S,w)=>S.whoosh(w)],[A('mendengar'),(S,w)=>S.zap(w)],
];
function ambience(t){const s=shotAt(t).id;const night=NIGHT.includes(s),inRoom=['h1','gift','close','harr','hang','xray','talk','sweep','y52','found','seven','thing','quiet'].includes(s);
  return{engine:0,strain:0,beds:{room:inRoom?.5:0,clock:inRoom?.35:0,city:['h2','van','y45'].includes(s)?.5:0,night:night&&!inRoom?.6:0,hum:['h2','van','quiet'].includes(s)?.35:0,radio:['xray','quiet','talk'].includes(s)?.25:0,birds:s==='y45'?.6:0,wind:s==='y45'?.2:0}}}
//@@UPDATE
  const bid=B(sid);
  const shS=shotAt(t),ltS=t-shS.t0;FX.reset();
  // seal on the wall: cut-away x-ray in hook / xray / quiet / thing / talk
  const xr=['h1','xray','quiet','talk','thing','name','nobat'].includes(bid);const xk=bid==='xray'?smoother(seg(t,A('dalamnya')-.25,A('tersembunyi')+.1)):1;seal.userData.bug.visible=xr;seal.userData.bug.scale.setScalar(bid==='nobat'?2.6:1);   /* explainer: bug drawn 2.6x so its parts read */
  seal.children.forEach(c=>{if(c!==seal.userData.bug&&c.material){c.material.transparent=xr;c.material.opacity=xr?lerp(1,(bid==='thing'?.75:bid==='nobat'?.13:.36),xk):1;c.material.depthWrite=bid!=='nobat'}});
  const lit=(['h1','quiet','talk','thing'].includes(bid)&&(bid!=='h1'||t>.6))||(bid==='xray'&&t>A('tersembunyi'));sealGlow.position.copy(SEALW).add(V(0,0,.1));sealGlow.material.opacity=lit?.55+Math.sin(t*14)*.2:0;sealGlow.scale.setScalar(lit?1.4+Math.sin(t*9)*.3:1);
  if(lit)ringFx(t,SEALW.clone().add(V(0,0,.2)),V(0,0,1),3,1.4,'#7dffaa',2.4);
  // the inspection table copy
  // ukiran di dinding: belum ada sebelum digantung; saat 'hang' diangkat dari bawah lalu menancap
  seal.visible=!['gift','close','harr','y45'].includes(bid)||t<TG.gift-1;
  {const hk=sid==='hang'?smoother(seg(t,TG.hang-.55,TG.hang+.42)):1,st=sid==='hang'?Math.max(0,t-(TG.hang+.45)):9;seal.position.set(SEALW.x-(1-hk)*.25,lerp(1.25,SEALW.y,hk),SEALW.z+(1-hk)*.5);seal.rotation.z=(1-hk)*.3+Math.exp(-st*5)*Math.sin(st*22)*.07}
  // ukiran yang dibawa anak-anak → diserahkan → diangkat; dan salinan yang dibongkar di meja
  seal2.visible=['found','gift','close','harr'].includes(bid);if(['gift','close','harr'].includes(bid)){seal2.userData.bug.visible=false;seal2.position.copy(sealCarry(t));seal2.rotation.set(-.06,bid==='close'?Math.sin((t-TG.close)*2.2)*.3:.1,Math.sin(t*7)*.02*(kwalk(t)<1?1:0));seal2.scale.setScalar(1)}else if(seal2.visible){seal2.scale.setScalar(2.4);seal2.userData.bug.visible=true;seal2.position.set(RM.x+1.4,1.09,RM.z-2.6);seal2.rotation.set(-Math.PI/2+.25,0,0);const k=clamp((t-A('menemukannya',2)+.3)/.6);seal2.userData.bug.position.set(0,0,.02+k*.18);seal2.userData.bug.scale.setScalar(1+k*.8)}
  // exterior van beam
  const beamOn=['h2','van'].includes(bid)&&(bid==='h2'||t>A('menembakkan')-.2);vBeam.visible=beamOn;
  van.position.copy(vanAt(t));van.visible=bid!=='y45';if(beamOn){const a=van.position.clone().add(V(0,2.6,0)),b=WIN;const d=b.clone().sub(a);vBeam.position.copy(a);vBeam.scale.set(1,d.length(),1);vBeam.quaternion.setFromUnitVectors(V(0,1,0),d.clone().normalize());vBeam.material.opacity=.14+Math.sin(t*20)*.05;ringFx(t,a,d.clone().normalize(),4,1.6,'#7dffaa',d.length()*.95)}
  room.userData.lamp.intensity=['quiet'].includes(bid)?8:40;chand.visible=true;
  // people
  [...kids,amb,aide,sov,tech,op,sweeper,...ambs].forEach(c=>c.visible=false);chair.position.z=RM.z-(bid==='y52'||bid==='sweep'?3.2:3.7);   /* kursi digeser maju saat teknisi lewat, supaya tidak menembus */wand.visible=wand2.visible=sladder.visible=false;chand.visible=bid!=='y52';
  const setWand=(w,c,sg,a)=>{if(c.userData.c3){w.visible=true;handPos(c,sg>0?1:0,w.position);w.position.y-=.05;w.rotation.set(0,0,-a*sg);return}   /* tongkat sejajar dinding belakang: tidak menusuk dinding */const ry=c.rotation.y;w.visible=true;w.position.set(c.position.x+Math.cos(ry)*sg*.44+Math.sin(ry)*.06,1.02+Math.abs(Math.sin(a))*.1,c.position.z-Math.sin(ry)*sg*.44+Math.cos(ry)*.06);w.rotation.set(0,ry,-a*sg)};
  if(['gift','close','harr'].includes(bid)){ // rombongan masuk membawa ukiran → serah terima → diangkat → jabat tangan
    const walking=kwalk(t)<1&&kwalk(t)>0,g=smoother(seg(t,TG.give+.3,TG.give+1.35)),up=smoother(seg(t,TG.harr-.05,TG.harr+.55)),tk=smoother(seg(t,TG.tanda-.25,TG.tanda+.25)),clap=t>TG.harr?Math.sin(t*16)*.25:0;
    kids.forEach((k,i)=>{const carry=i>0&&g<.6;if(t>TG.harr&&!carry&&!walking){putKlip(k,'tepuk',TG.harr+i*.07,kidX(i,t),KZ+(i%2)*.06,{expr:i===1?'proud':'grin'},t);return}   // tepuk tangan (klip CozyClay)
      putC(k,kidX(i,t),KZ+(i%2)*.06,{expr:i===1?'proud':'grin',step:walking?Math.sin(t*9+i*2)*.6:0,bob:walking?Math.abs(Math.sin(t*9+i*2))*.04:0,armR:carry?[i===1?.45:.25,.4]:[1.7+clap,1.0],armL:carry?[i===2?.45:.25,.4]:[1.7-clap,1.0],fwdR:carry&&i===1?1.15:clap?.5:0,fwdL:carry&&i===2?1.15:clap?.5:0,handR:'open',handL:'open',look:1},t)});
    const sx=lerp(kidX(0,t)-.85,RM.x+.62,smoother(seg(t,TG.tanda-.55,TG.tanda+.15))),shake=tk>.9?Math.sin(t*13)*.12:0;
    putC(sov,sx,KZ-.25+tk*.3,{expr:'smirk',step:(walking||(tk>0&&tk<1))?Math.sin(t*9)*.6:0,armR:tk>.5?[.5+shake*.6,.3]:[.15,.1],fwdR:tk>.5?.95:0,handR:'open',look:tk>.5?1.4:1},t);
    putC(amb,RM.x+1.6,KZ,{expr:up>.5&&tk<.5?'proud':'grin',talk:t>TG.tanda&&speaking(t)?.8:0,armR:tk>.5?[.35,.9]:up>.2?[2.95,.08]:[lerp(.3,.4,g),.45],armL:tk>.5?[.5+shake*.6,.3]:up>.2?[2.95,.08]:[lerp(.3,.4,g),.45],fwdR:tk>.5?.35:up>.2?0:lerp(.5,1.2,g),fwdL:tk>.5?.95:up>.2?0:lerp(.5,1.2,g),handR:'open',handL:'open',look:tk>.5?-1.4:-1,lenganLangsung:true},t);   // ukiran mengikuti waktu lengan → tanpa transisi gestur CC
    // ukiran benar-benar di tangan: titik tengah kedua tangan pemegang (pelajar → dubes), lalu dikepit saat jabat tangan
    {const a=V(0,0,0),b=V(0,0,0),c=V(0,0,0),d=V(0,0,0);handPos(kids[1],1,a);handPos(kids[2],0,b);handPos(amb,0,c);handPos(amb,1,d);const kM=a.add(b).multiplyScalar(.5),aM=c.add(d).multiplyScalar(.5);
     const hand=kM.lerp(aM,smoother(seg(g,.3,.75)));hand.z+=.18-.06*up+.32*Math.sin(Math.PI*Math.min(1,up));hand.y+=up>.2?.45*up:-.02;const side=d.clone().add(V(.24,.06,.14));seal2.position.copy(hand.lerp(side,tk))}   /* saat jabat tangan: ukiran dipegang tangan kanan di samping badan, tidak menempel ke mantel */}
  if(bid==='hang'){const hk=sid==='hang'?smoother(seg(t,TG.hang-.55,TG.hang+.42)):1,away=sid==='hang2'?smoother(seg(t,TG.hang2-.1,TG.hang2+1.2)):0;
    const lx=SEALW.x-.85+away*3.6;sladder.visible=true;sladder.position.set(lx,away>0?.25*Math.min(1,away*6):0,SEALW.z+.75);sladder.rotation.set(0,0,away>0?-.25*Math.min(1,away*6):0);
    putC(aide,away>0?lx-.58:SEALW.x-.85,away>0?SEALW.z+.8:SEALW.z+1.0,   /* berdiri di anak tangga pertama (z tangga +.25), bukan di dalam rangka tangga */{expr:hk<1?'focus':'proud',step:away>0&&away<1?Math.sin(t*9)*.6:0,armR:away>0?[1.3,.4]:[lerp(2.2,2.7,hk),.3],armL:away>0?[.15,.1]:[lerp(2.2,2.7,hk),.3],handR:'open',handL:'open',look:1},t,away>0?0:.35);
    putC(amb,SEALW.x+1.15,SEALW.z+1.4,{expr:hk<1?'focus':'grin',talk:speaking(t)?.5:0,armL:hk<1?[2.0+Math.sin(t*6)*.25,.5]:[.9,1.6],armR:hk<1?[.15,.1]:[.9,1.6],handL:'point',look:-1},t)}
  if(bid==='talk'){const ax=RM.x+.55+Math.sin((t-A('barulah'))*1.7)*.35,dir=Math.cos((t-A('barulah'))*1.7)>0?1:-1,ges=Math.sin(t*5)*.35;
    putC(amb,ax,RM.z-1.75,{expr:'focus',talk:speaking(t)?1:0,step:Math.sin(t*8)*.45,armR:[1.3+ges,.6],armL:[.5-ges*.5,.8],handR:'open',handL:'open',look:dir},t);putC(aide,RM.x+1.95,RM.z-4.0,{expr:'neutral',bob:Math.max(0,Math.sin(t*4))*.03,armL:[.7,1.3],armR:[.7,1.3],look:-1},t);
    ringFx(t,V(ax,1.7,RM.z-2.3),V(SEALW.x-ax,SEALW.y-1.7,SEALW.z-RM.z+2.3).normalize(),3,1.2,'#ffd21f',3)}
  if(bid==='sweep'){const x=swX(t),near=Math.max(0,1-Math.abs(x-SEALW.x)/1.0),shrug=smoother(seg(t,A('menemukannya',1),A('menemukannya',1)+.3)),sw=Math.sin(t*5.5)*.45;
    putC(sweeper,x,RM.z-4.3,{expr:shrug>.5?'deadpan':'focus',step:shrug>.5?0:Math.sin(t*8)*.55,bob:shrug>.5?0:Math.abs(Math.sin(t*8))*.03,armR:shrug>.5?[1.1,1.7]:[lerp(1.2,2.3,near)+sw*(1-near),.35],armL:shrug>.5?[1.1,1.7]:[.15,.1],handR:shrug>.5?'open':'fist',handL:'open',look:1},t);
    if(shrug<.5)setWand(wand,sweeper,1,lerp(1.0,-.05,near)+sw*.5*(1-near));if(near>0)wand.position.y+=near*.75;
}
  if(bid==='y52'){const x=t52X(t),moving=t<TG.y52b-.2||(t>TG.y52b&&t<TG.y52c+.4),hit=smoother(seg(t,A('khusus')-.1,A('khusus')+.3)),sw=Math.sin(t*4.5)*.4;
    putC(tech,x,RM.z-4.55,{expr:hit>.5?'shock':'focus',step:moving?Math.sin(t*7)*.5:0,bob:moving?Math.abs(Math.sin(t*7))*.03:0,armL:[lerp(1.3,2.35,hit)+sw*(1-hit),.35],armR:[.5,1.2],handL:'fist',handR:'fist',look:-1},t);
    setWand(wand2,tech,-1,lerp(1.0,-.1,hit)+sw*.5*(1-hit));wand2.position.y+=hit*.8;
    if(hit>.3)ringFx(t,SEALW.clone().add(V(0,0,.25)),V(0,0,1),3,2.2,'#ff5a3a',1.6)}
  if(bid==='found'){putC(tech,RM.x+.5,RM.z-4.1,{expr:'shock',armL:[2.4,.4],handL:'open',look:-1},t)}
  if(bid==='van'&&t>TG.van+.8){const vp=vanAt(t);putC(op,vp.x+2.2,vp.z+1.4,{expr:'smirk',tech:1,armR:[1.5+Math.sin(t*6)*.15,.4],handR:'fist',look:1},t)}
  if(bid==='seven'){ambs.forEach((c,i)=>{const t0=TG.seven-.3+i*1.05,k=seg(t,t0,t0+1.9);if(k<=0||k>=1)return;const pause=smoother(seg(k,.3,.5))-smoother(seg(k,.5,.7));putC(c,RM.x+lerp(-.9,3.9,k),RM.z-1.6+i*.05,{expr:['neutral','smirk','deadpan'][i],step:Math.sin(t*9+i)*.55*(1-pause),bob:Math.abs(Math.sin(t*9+i))*.03,armR:pause>.5?[1.0,1.5]:[.15,.1],look:pause>.5?0:1},t)})}
  // "tanpa baterai, tanpa kabel"
  NB.visible=bid==='nobat';if(NB.visible){const B=BUG();[[nbBat,A('tanpa',1),A('baterai')+.25,-1],[nbPlug,A('tanpa',2),A('kabel')+.2,1]].forEach(([o,t0,tx,k])=>{const a=backOut(clamp((t-t0)/.3)),x=clamp((t-tx)/.15),fall=Math.max(0,t-tx-.35);o.visible=t>=t0;o.position.copy(B).add(V(k*.13,.13-fall*fall*1.2,.16));o.scale.setScalar(Math.max(.001,a)*.9);o.rotation.z=fall*k*2.5;o.userData.x.visible=x>0;o.userData.x.scale.setScalar(.6+.4*x)})}
  // cards
  const CPc=V(3.6,1.9,7.2);
  bugCard.visible=cardEm.visible=false;
  {const on=false,B=BUG(),bug=seal.userData.bug,P=[[.011,0,.012],[.016,-.004,0],[0,-.075,0]].map(([x,y,z])=>bug.localToWorld(V(x,y,z))),T=[V(-.015,.09,.12),V(.075,.045,.12),V(.06,-.085,.12)].map(o=>B.clone().add(o)),T0=[A('tanpa',1),A('baterai'),A('tanpa',2)];
   [Y.lm,Y.lr,Y.la].forEach((y,i)=>{pop3D(y,t,T0[i],T[i].toArray(),.0155,0,on);setLbl(LBL[i],T[i].clone().add(V(0,-.01,0)),P[i],on?smoother(seg(t,T0[i],T0[i]+.3)):0)})}
  {const on=['game1','game2'].includes(bid);mk.visible=on;if(on){const g2=bid==='game2';ecard.visible=reader.visible=!g2;mSeal.visible=mVan.visible=mBeam.visible=g2;
    const tap=A('dibaca',1);const k=smoother(seg(t,A('bayangkan')+.3,tap));ecard.position.set(lerp(-.2,.17,k),lerp(.09,.07,k),lerp(.12,.0,k));ecard.rotation.set(lerp(.5,0,k),0,lerp(-.3,0,k));
    const ok=!g2&&t>tap;rdScr.material.color.set(ok?'#5dff8a':'#2a3a2a');mkR.forEach(m=>m.visible=false);if(ok)pulse(V(.18,.09,.02),V(0,1,0),'#7dffaa',t);pop3D(Y.nb,t,A('tanpa',3),DM.clone().add(V(0,.22,.0)).toArray(),.07,0,!g2&&t>A('tanpa',3));
    if(g2){const dk=smoother(seg(t,A('cara')-.1,A('kerjanya')+.2));mVan.position.set(lerp(.3,-.02,dk),.012,lerp(.3,.14,dk));mVan.rotation.y=2.2;mBeam.visible=t>A('kerjanya')+.2;const a=mVan.position.clone().add(V(0,.06,0)),b=mSeal.position.clone();const d=b.clone().sub(a);mBeam.position.copy(a);mBeam.scale.set(1,d.length()*smoother(seg(t,A('kerjanya')+.2,A('mirip'))),1);mBeam.quaternion.setFromUnitVectors(V(0,1,0),d.clone().normalize());mBeam.material.opacity=.35+.15*Math.sin(t*12);
      pulse(V(-.12,.13,-.15),V(0,.3,1).normalize(),'#ffd21f',t);pop3D(Y.ob,t,A('isi'),DM.clone().add(V(-.1,.34,-.05)).toArray(),.065,0,t>A('isi'))}else Y.ob.visible=false}else{Y.nb.visible=false;Y.ob.visible=false}}
  // Opa
  const ST={h3:'hook',sial:'sad',game1:'point',game2:'shock',final1:'open',final2:'wink',name:'point',nobat:'point'};
  {const h=HS[bid],gOpa=bid==='game2'&&t>A('isi');const hp=h?[RM.x+h.p[0],RM.z+h.p[1],0]:(gOpa?[RM.x+2.15,RM.z-3.95,0]:null);
   hostDo(t,gOpa?{t0:A('isi')}:shS,!!hp,gOpa?'shock':(ST[bid]||'point'),['final2'].includes(bid),hp||undefined)}
  // 3D text
  pop3D(Y.y45,t,A('1945'),[EX.x,13,EX.z-4],2.4,0,bid==='y45');
  pop3D(Y.y52,t,A('1952'),[RM.x+2.7,3.55,RM.z-5.0],.8,0,sid==='y52');
  pop3D(Y.t7,t,A('tujuh'),[SEALW.x,SEALW.y+1.15,SEALW.z+.6],.55,0,bid==='seven');
  pop3D(Y.thing,t,A('thing'),[SEALW.x,SEALW.y-.5,SEALW.z+.6],.26,0,bid==='thing');
