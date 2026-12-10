// 026 — Serangan Umum 1 Maret 1949: six hours that proved the Republic still existed. Tone: proud, respectful (no graphic violence).
//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
const NOTXT=()=>{const g=new THREE.Group();g.userData.noFit=1;return g}; /* [uji] teks dibuang demi layar bersih */
CINE={light:{sun:1.6,hemi:.5,fill:.85,el:[10,22],exp:1.1},bloom:{amt:.45,th:1},grade:{split:.5,warm:.5,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.6,cool:.35},flash:'#ffe2b0',noHookFlash:true};
ENVOPT={particles:'leaves',birds:8,wind:1,indoor:[[-90,0,9]],clouds:false,_cn:14};
TOWN.forEach(o=>o.visible=false);
makeGround({kind:'grass',amp:1,hill:16,pads:[[0,0,24],[60,-10,40],[-40,0,18],[-90,0,12]],tufts:1400,rocks:30,seed:26});
// ---- Yogyakarta 1949 street (x=60): colonial blocks, a white monument, street lamps, trees ----
const YG=V(60,0,-10);
{const rd=mesh(new THREE.PlaneGeometry(12,90).rotateX(-Math.PI/2),M(rep(TX.road,3,18),'#6a6660'),false,true);rd.position.set(YG.x,.05,YG.z);scene.add(rd);
 const rd2=mesh(new THREE.PlaneGeometry(80,10).rotateX(-Math.PI/2),M(rep(TX.road,16,2),'#6a6660'),false,true);rd2.position.set(YG.x,.06,YG.z-14);scene.add(rd2)}
const blds=[[-17,-2,0],[17,-2,Math.PI],[-17,-30,0],[17,-30,Math.PI]].map(([dx,dz,ry])=>{const b=formaActor('fasad-kolonial',{seed:260+Math.round(dz),lit:.3,tint:['#ffffff','#fff4e4','#f4fff0','#fff0f0'][Math.abs(dz)%4]});b.position.set(YG.x+dx,0,YG.z+dz);b.rotation.y=ry+Math.PI/2;b.scale.setScalar(.9);scene.add(b);return b});
const tugu=new THREE.Group();{const wm=new THREE.MeshStandardMaterial({color:'#f2efe6',roughness:.7}),gm=new THREE.MeshStandardMaterial({color:'#d8b45a',roughness:.35,metalness:.6});
  tugu.add(mesh(new THREE.BoxGeometry(3,1.2,3).translate(0,.6,0),wm));tugu.add(mesh(new THREE.BoxGeometry(2.2,3,2.2).translate(0,2.7,0),wm));tugu.add(mesh(new THREE.CylinderGeometry(.6,1,7,8).translate(0,7.7,0),wm));
  for(let i=0;i<10;i++)tugu.add(mesh(new THREE.TorusGeometry(.55-i*.04,.08,6,12).rotateX(Math.PI/2).translate(0,11.4+i*.28,0),gm));tugu.add(mesh(new THREE.ConeGeometry(.25,1.2,10).translate(0,14.6,0),gm))}
tugu.position.set(YG.x,0,YG.z-14);scene.add(tugu);
const trees=[[-5,9],[5,7],[-4.5,-21],[4.5,-23],[-26,-14],[26,-12]].map(([dx,dz],i)=>{const tr=i%2?PK.jungleTree(9):PK.palm(8);tr.position.set(YG.x+dx,0,YG.z+dz);scene.add(tr);return tr});
const ylamps=[-4,4].map(dx=>{const l=PK.streetLamp(4.4);l.position.set(YG.x+dx,0,YG.z+2);scene.add(l);return l});
const siren=PK.sirenPole();siren.position.set(YG.x+8,0,YG.z-8);scene.add(siren);
const flagPole=mesh(new THREE.CylinderGeometry(.06,.08,8,8),new THREE.MeshStandardMaterial({color:'#d8d4c8'}));flagPole.position.set(YG.x-6,8,YG.z-28);scene.add(flagPole);
const merah=PK.flag('id',2.4,1.6);scene.add(merah);
const trucks=[0,1].map(i=>{const tk=PK.truck30s();tk.position.set(YG.x-2+i*4,0,YG.z+16-i*9);tk.rotation.y=Math.PI/2;scene.add(tk);return tk});
// ---- jungle edge outside town (x=-40) + transmitter hut ----
const JG=V(-40,0,0);[...Array(14)].forEach((_,i)=>{const r=rng(i+60);const tr=i%3?PK.jungleTree(8+r()*4):PK.palm(7+r()*3);tr.position.set(JG.x-18+r()*24,0,JG.z-14+r()*10);scene.add(tr)});
[...Array(16)].forEach((_,i)=>{const r=rng(i+90);const f=PK.fern();f.scale.setScalar(1.4);f.position.set(JG.x-14+r()*20,0,JG.z-4+r()*8);scene.add(f)});
const hut=PK.tent?PK.tent():null;if(hut){hut.position.set(JG.x+12.5,0,JG.z-7);scene.add(hut)}
const mast=mesh(new THREE.CylinderGeometry(.05,.08,12,6),new THREE.MeshStandardMaterial({color:'#5a5048'}));mast.position.set(JG.x+16,6,JG.z-9);scene.add(mast);
const radio=new THREE.Group();{const bm=new THREE.MeshStandardMaterial({color:'#3a3a34',roughness:.6});radio.add(mesh(new THREE.BoxGeometry(1,.6,.5).translate(0,1.1,0),bm));radio.add(mesh(new THREE.BoxGeometry(1.4,.08,.8).translate(0,.78,0),new THREE.MeshStandardMaterial({color:'#5a3e28'})));
  [[-.6,-.3],[.6,-.3],[-.6,.3],[.6,.3]].forEach(([x,z])=>radio.add(mesh(new THREE.BoxGeometry(.06,.78,.06).translate(x,.39,z),new THREE.MeshStandardMaterial({color:'#4a3420'}))));
  [-.25,0,.25].forEach(x=>radio.add(mesh(new THREE.CylinderGeometry(.05,.05,.05,10).rotateX(Math.PI/2).translate(x,1.15,.26),new THREE.MeshStandardMaterial({color:'#d8c27a',metalness:.5}))))}
radio.position.set(JG.x+9,0,JG.z-3);scene.add(radio);
// ---- UN Security Council style chamber (x=-90): horseshoe table, generic delegates ----
const UN=V(-90,0,0);makeRoom({pos:UN,w:14,d:11,h:5,wall:'#c6d2d6',wains:'#3e4a52',floor:'#3a4a5a',lampCol:'#eef4ff',kit:'mr-026-0'});
const hs=mesh(new THREE.BoxGeometry(4.2,.12,1),new THREE.MeshStandardMaterial({color:'#6a5a44'}));hs.position.set(UN.x,.85,UN.z-2.2);scene.add(hs);
// ---- people ----
const tni=[...Array(6)].map((_,i)=>{const c=char3D(i%3===2?'farmer':'tni',1.76);scene.add(c);return c});
const nl=[char3D('dutch49',1.84),char3D('dutch49',1.82)];nl.forEach(c=>scene.add(c));const lead=[char3D('suit',1.8),char3D('suit',1.78)];lead.forEach(c=>scene.add(c));
const deleg=[char3D('suit',1.84),char3D('scholar',1.8),char3D('suit',1.82),char3D('engineer',1.8)];deleg.forEach(c=>scene.add(c));const opr=char3D('tech',1.78);scene.add(opr);
const FX=fxPool(40);
// ---- cards ----
const newsCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const relayCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const shopCard=new THREE.Group(); /* [uji] kartu tak terpakai */
Object.assign(Y,{y48:makeYear('DESEMBER 1948'),ada:NOTXT(),y49:makeYear('1 MARET 1949 · 06.00'),j6:makeYear('± 6 JAM'),hoax:makeYear('"REPUBLIK SUDAH TIDAK ADA"'),lY:NOTXT(),lS:NOTXT(),lI:NOTXT(),lP:NOTXT(),bk:NOTXT(),buka:NOTXT()});
makeMist([{c:V(60,0,-120),r:[220,50],n:22,s:[30,60],y:[1,7],op:.28},{c:V(0,0,-60),r:[320,280],n:22,s:[60,120],y:[70,110],op:.42,drift:3}],{seed:26});
// ---- field map table at the guerrilla HQ on the jungle edge ----
const FT=V(JG.x+4,.86,JG.z-1),ftab=new THREE.Group();ftab.position.set(FT.x,0,FT.z);scene.add(ftab);
{const wd=new THREE.MeshStandardMaterial({map:rep(TX.wood,2,1),color:'#7a5a3a',roughness:.85});ftab.add(mesh(new THREE.BoxGeometry(1.9,.06,1.15).translate(0,.83,0),wd));[[-.85,-.5],[.85,-.5],[-.85,.5],[.85,.5]].forEach(([x,z])=>ftab.add(mesh(new THREE.BoxGeometry(.07,.8,.07).translate(x,.4,z),wd)));
 const lp=new THREE.PointLight('#ffcf8a',5,4,1.5);lp.position.set(.6,1.5,.3);ftab.add(lp);ftab.add(mesh(new THREE.CylinderGeometry(.06,.07,.16,10).translate(.75,.94,-.4),new THREE.MeshStandardMaterial({color:'#3a3026'})));ftab.add(mesh(new THREE.SphereGeometry(.05,10,8).translate(.75,.99,-.4),new THREE.MeshBasicMaterial({color:'#ffd27a',toneMapped:false})))}
// (a) Yogyakarta maquette: blocks, a tiny Tugu, arrows from several directions
const yog=new THREE.Group();yog.position.copy(FT);scene.add(yog);yog.visible=false;
{const g=new THREE.MeshStandardMaterial({color:'#9a9a6a',roughness:.95});yog.add(mesh(new THREE.BoxGeometry(1.3,.015,.85).translate(0,.008,0),g));const rd=new THREE.MeshStandardMaterial({color:'#6a6660'});yog.add(mesh(new THREE.BoxGeometry(.05,.004,.8).translate(0,.017,0),rd));yog.add(mesh(new THREE.BoxGeometry(1.2,.004,.05).translate(0,.017,-.1),rd));
 const bm=new THREE.MeshStandardMaterial({color:'#e8e0cc',roughness:.8}),rm=new THREE.MeshStandardMaterial({color:'#8a3a2a'});const R=rng(9);for(let i=0;i<22;i++){const x=(R()-.5)*.9,z=(R()-.5)*.6;if(Math.abs(x)<.06||Math.abs(z+.1)<.06)continue;const w=.04+R()*.05;yog.add(mesh(new THREE.BoxGeometry(w,.03+R()*.03,w).translate(x,.035,z),bm));yog.add(mesh(new THREE.ConeGeometry(w*.75,.025,4).rotateY(Math.PI/4).translate(x,.075,z),rm))}
 yog.add(mesh(new THREE.CylinderGeometry(.008,.014,.12,8).translate(0,.075,-.1),new THREE.MeshStandardMaterial({color:'#f2efe6'})))}
const arM=new THREE.MeshStandardMaterial({color:'#c0302f',emissive:'#3a0806',roughness:.5});const ATK=[[-.62,.38],[.62,.36],[-.6,-.4],[.6,-.42],[0,.45]].map(([x,z])=>{const c=new THREE.QuadraticBezierCurve3(V(x,.02,z),V(x*.5,.06,z*.5+.02),V(x*.08,.03,-.1+z*.08));const g=new THREE.TubeGeometry(c,30,.012,6,false);const m=mesh(g,arM,false,false);yog.add(m);const h=mesh(new THREE.ConeGeometry(.028,.06,10),arM,false,false);yog.add(h);return {m,h,c}});
// (b) relay map: Nusantara → India → PBB, little transmitter masts that light up in turn
const rel=new THREE.Group();rel.position.copy(FT);scene.add(rel);rel.visible=false;
{const c=document.createElement('canvas');c.width=640;c.height=400;const g=c.getContext('2d');g.fillStyle='#2f5f7a';g.fillRect(0,0,640,400);g.fillStyle='#c9b88a';const blob=(pts)=>{g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
 blob([[300,250],[350,300],[400,330],[380,345],[330,320],[290,280]]);blob([[390,355],[470,360],[520,365],[510,375],[440,375],[392,368]]);blob([[440,250],[500,240],[520,290],[480,320],[440,300]]);blob([[100,40],[220,60],[230,130],[180,200],[140,150],[90,90]]);
 g.strokeStyle='rgba(255,255,255,.12)';for(let i=0;i<640;i+=40){g.beginPath();g.moveTo(i,0);g.lineTo(i,400);g.stroke()}for(let j=0;j<400;j+=40){g.beginPath();g.moveTo(0,j);g.lineTo(640,j);g.stroke()}
 const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;rel.add(mesh(new THREE.BoxGeometry(1.5,.012,.94).translate(0,.006,0),[0,1,2,3,4,5].map(i=>i===2?new THREE.MeshStandardMaterial({map:tx,roughness:.85}):new THREE.MeshStandardMaterial({color:'#5a4a36'}))))}
const RP=[[.17,.4],[-.05,.11],[-.42,-.28],[-.7,-.42]].map(([x,z])=>V(x,.012,z));   /* Yogya, Sumatra, India, off-map toward the UN */
const MST=RP.map((p,i)=>{const g=new THREE.Group();g.add(mesh(new THREE.CylinderGeometry(.003,.005,.12,6).translate(0,.06,0),new THREE.MeshStandardMaterial({color:'#3a3a3a'})));const b=mesh(new THREE.SphereGeometry(.012,10,8).translate(0,.125,0),new THREE.MeshBasicMaterial({color:'#4a1a12',toneMapped:false}),false,false);g.add(b);g.userData.b=b;g.position.copy(p);rel.add(g);return g});
const RL=[0,1,2].map(i=>{const a=RP[i].clone().setY(.13),b=RP[i+1].clone().setY(.13),m=a.clone().lerp(b,.5).setY(.24);const c=new THREE.QuadraticBezierCurve3(a,m,b);const mm=mesh(new THREE.TubeGeometry(c,40,.004,6,false),new THREE.MeshBasicMaterial({color:'#ffd21f',toneMapped:false}),false,false);rel.add(mm);return mm});
// (c) the 'toko' analogy acted out on the real Yogyakarta street: a shuttered shophouse that opens, a crowd comes
const shop=new THREE.Group();{const wm=new THREE.MeshStandardMaterial({map:rep(TX.plaster,2,1),color:'#e8dcc0'}),aw=new THREE.MeshStandardMaterial({color:'#c0302f',roughness:.7});
 shop.add(mesh(new THREE.BoxGeometry(6,4.2,4).translate(0,2.1,0),wm));shop.add(mesh(new THREE.BoxGeometry(6.4,.15,1.6).translate(0,3.2,2.6).rotateX(0),aw));
 const sh=mesh(new THREE.BoxGeometry(4.2,2.6,.08),new THREE.MeshStandardMaterial({color:'#6a6a66',roughness:.6}));sh.position.set(0,1.3,2.05);shop.add(sh);dressWall(sh,{style:'shutter'});shop.userData.sh=sh;
 const inside=mesh(new THREE.PlaneGeometry(4.1,2.5),new THREE.MeshBasicMaterial({color:'#ffd98a',toneMapped:false}));inside.position.set(0,1.3,2.01);shop.add(inside);shop.userData.in=inside;
 shop.add(mesh(new THREE.BoxGeometry(3,.6,.1).translate(0,3.75,2.05),new THREE.MeshStandardMaterial({color:'#2a5a3a'})))}
shop.position.set(YG.x+12,0,YG.z+16);shop.rotation.y=-Math.PI/2;scene.add(shop);
const CROWD=[...Array(12)].map((_,i)=>{const c=char3D(['farmer','lady','tourist','scholar','engineer','lady'][i%6],1.75);scene.add(c);c.visible=false;return c});
//@@STORY
MUSIC_MODE='march';PRESET_B='golden';
const PROPER=new Set(['yogyakarta','belanda','desember','republik','indonesia','dewan','keamanan','pbb','tni','maret']);
const FIX={'pe':'P','be':'B','te':'T','en':'N'};
const t_hookEnd=A('desember');
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "Cuma enam jam menguasai Yogyakarta..." → 'enam' = tni | flash-forward | siren,steps,crowd |  | tni | 0.31s
// h2 | "tapi cukup untuk" → 'cukup' = opr | cerita | morse,radio |  | opr | 2.91s
// h3 | "membungkam Belanda di depan dunia." → Opa | opa | pop |  | Opa | -
// y48 | "Desember 1948, Belanda" → '1948' = Y.y48 | cerita | timpani,engineProp,steps | O(YG,[-7,1.4,34],[-5,1.6,30],[0,6,-12]) fov46 | Y.y48 | 6.42s
// invade | "menyerbu dan menduduki Yogyakarta," → 'menyerbu' = nl | glide | - | O(YG,[6,1.2,16],[5,1.3,14],[-1,1.8,8]) fov44 | nl | 8.28s
// capital | "ibu kota Republik." → 'kota' = ()=>[[YG.x-1,0,YG.z-1],… | cerita | - | O(YG,[-3,1,12],[-2.4,1.2,10],[0,5,0]) fov48 | ()=>[[YG.x-1,0,YG.z-1],… | 10.56s
// caught | "Para pemimpin ditangkap." → 'pemimpin' = lead | cerita | clang,thud | O(YG,[4,1.0,12],[3.4,1.05,10.6],[-1,1.8,2]) fov42 | lead | 12.03s
// prop | "Belanda lalu berkampanye ke dunia:" → Opa | opa | paper,stamp |  | Opa | -
// prop2 | "Republik Indonesia sudah tidak ada," → 'republik' = nl[0] | cerita | - | O(YG,[2.4,1.45,5.6],[2.1,1.45,5],[.6,1.7,2.6]) fov40 | nl[0] | 15.71s
// prop3 | "tentaranya sudah habis." → 'habis' = opr | cerita | - | O(JG,[12.4,1.5,1.6],[12,1.5,1],[9.8,1.4,-2.2]) fov42 | opr | 18.79s
// un | "Padahal Dewan Keamanan PBB sedang membahas" → 'dewan' = D3 | cerita | crowd,click |  | D3 | 19.94s
// un2 | "soal Indonesia. Republik" → 'soal' = D3 | glide | - | O(UN,[2.6,1.4,1.2],[2.2,1.4,.8],[-.6,1.6,-3]) fov44 | D3 | 21.94s
// need | "butuh bukti." → Opa | opa | heartbeat |  | Opa | -
// plan | "Bukan untuk merebut kota selamanya, tapi" → 'merebut' = yog | cerita | paper,pen | V(0,.04,0)) fov9 | yog | 25.39s
// plan2 | "untuk membuktikan satu hal:" → 'membuktikan' = yog | glide | - | V(0,.04,0)) | yog | 27.50s
// plan3 | "TNI masih ada. 1" → 'tni' = yog | cerita | timpani | V(0,.04,0)) | yog | 29.05s
// y49 | "Maret 1949, pukul enam pagi," → 'maret' = Y.y49 | cerita | timpani | O(YG,[-4,3,30],[-2,3.4,26],[0,6,-14]) fov48 | Y.y49 | 30.46s
// siren | "sirene tanda jam malam berakhir berbunyi." → 'sirene' = siren | cerita | siren | O(V(YG.x+8,0,YG.z-8),[-5,3.4,-12],[-4.4,3.6,-10. fov44 | siren | 33.36s
// signal | "Itulah aba-abanya." → 'aba-abanya' = tni | cerita | steps,whoosh | O(JG,[1.2,.9,12.5],[.6,1,10.5],[0,1.8,0]) fov48 | tni | 36.47s
// attack | "Pasukan TNI bersama rakyat" → 'pasukan' = tni | cerita | steps,cheer | O(YG,[3,1.1,30],[2,1.2,25],[0,2.2,0]) fov44 | tni | 37.35s
// attack2 | "menyerbu kota dari berbagai arah. Belanda" → 'kota' = tni | glide | - | O(YG,[-6,1.5,10],[-5,1.6,8],[1,1.8,2]) fov46 | tni | 39.40s
// shock | "kaget." → 'kaget' = nl | cerita | thud,squawk | O(YG,[4,1.7,0],[3.4,1.7,-1.2],[-1,1.6,-8]) fov40 | nl | 41.61s
// hold | "Selama sekitar enam jam, Yogyakarta dikuasai." → 'dikuasai' = merah | cerita | cheer,wind | O(YG,[0,2.2,-17],[-1,2.6,-19],[-6,6.5,-28]) fov46 | merah | 44.47s
// retreat | "Siang hari, pasukan mundur kembali ke luar ko…" → 'mundur' = tni | cerita | steps | O(YG,[8,1,6],[7.6,1.1,3],[5.5,1.8,-26]) fov46 | tni | 46.56s
// retreat2 | "sesuai rencana." → 'rencana' = tni | glide | - | O(YG,[2,1.6,-2],[2.4,1.7,-4],[5,1.6,-14]) fov46 | tni | 48.80s
// radio | "Untungnya, kabar serangan ini" → 'kabar' = opr | cerita | morse,radio | O(JG,[5,2.2,5],[5.6,2.3,4],[10.5,3.4,-5]) fov46 | opr | 50.28s
// radio2 | "disiarkan lewat radio," → 'radio' = opr | glide | - | O(JG,[11.6,1.5,0],[11.2,1.5,-.6],[9.8,1.4,-2.2]) fov42 | opr | 52.28s
// relay | "berpindah dari pemancar ke" → Opa | opa | radio,beep | V(-.15,.62,-.75)) fov9 | Opa | -
// relay2 | "pemancar, sampai ke luar negeri." → Opa | opa · glide | - | V(-.15,.62,-.75)) fov9 | Opa | -
// sial | "Sialnya bagi Belanda..." → 'belanda' = deleg[1] | cerita | crowd,paper |  | deleg[1] | 57.41s
// sial2 | "propagandanya runtuh di depan dunia." → 'runtuh' = deleg[1] | glide | crash | O(UN,[-1,1.4,1.4],[-.8,1.45,1],[0,1.65,-3]) fov36 | deleg[1] | 59.17s
// game1 | "Bayangkan ada yang bilang" → 'bilang' = shop | cerita | pop | O(V(shop.position.x,0,shop.position.z),[-14,2.2, fov44 | shop | 61.97s
// game1b | "tokomu sudah bangkrut..." → 'bangkrut' = shop | glide | - | O(SH,[-8,1.6,-2],[-7,1.6,-1.4],[0,2.2,0]) fov44 | shop | 63.12s
// game2 | "lalu suatu pagi tokomu buka, ramai, dan" → 'buka' = shop | cerita | cheer,shutter | O(V(shop.position.x,0,shop.position.z),[-12,3.2, fov48 | shop | 65.58s
// game2b | "semua orang menyaksikannya." → 'menyaksikannya' = shop | glide | - | O(SH,[-16,4,2],[-14,3.8,1.5],[-3,1.5,0]) fov48 | shop | 67.53s
// talks | "Perundingan pun dibuka kembali," → 'perundingan' = D3 | cerita | paper,stamp | B(s.id)] | D3 | 68.64s
// talks2 | "menuju pengakuan kedaulatan." → 'kedaulatan' = D3 | glide | whoosh | O(UN,[-2.4,1.4,2],[-2,1.45,1.6],[0,1.6,-3]) fov44 | D3 | 71.45s
// final1 | "Karena kadang, kemenangan terbesar..." → Opa | opa | - |  | Opa | -
// final1b | "bukan merebut, tapi" → Opa | opa | - |  | Opa | -
// final2 | "membuktikan." → Opa | opa | timpani | B(s.id)] | Opa | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[[0,'h1'],[A('tapi',1),'h2'],[A('membungkam'),'h3'],
  [A('desember'),'y48'],[A('menyerbu',1),'invade'],[A('ibu'),'capital'],[A('para'),'caught'],[A('belanda',3),'prop'],[A('republik',2),'prop2'],[A('tentaranya'),'prop3'],
  [A('padahal'),'un'],[A('soal'),'un2'],[A('butuh'),'need'],[A('bukan'),'plan'],[A('untuk',3),'plan2'],[A('tni',1),'plan3'],
  [A('maret'),'y49'],[A('sirene'),'siren'],[A('itulah'),'signal'],[A('pasukan',1),'attack'],[A('menyerbu',2),'attack2'],[A('kaget'),'shock'],[A('selama'),'hold'],[A('siang'),'retreat'],[A('sesuai'),'retreat2'],
  [A('untungnya'),'radio'],[A('disiarkan'),'radio2'],[A('berpindah'),'relay'],[A('pemancar',2),'relay2'],[A('sialnya'),'sial'],[A('propagandanya'),'sial2'],
  [A('bayangkan'),'game1'],[A('tokomu',1),'game1b'],[A('lalu',2),'game2'],[A('semua'),'game2b'],[A('perundingan'),'talks'],[A('menuju'),'talks2'],[A('karena'),'final1'],[A('bukan',2),'final1b'],[A('membuktikan',2),'final2'],[END+5,'end']];
// [926] sub-shot → set asal
const BASE={invade:'y48',capital:'y48',prop2:'caught',prop3:'h2',un2:'un',plan2:'plan',plan3:'plan',siren:'y49',attack2:'attack',retreat2:'retreat',radio2:'radio',relay2:'relay',sial2:'sial',game1b:'game1',game2b:'game2',talks2:'talks',final1b:'final1'},B=id=>BASE[id]||id;
const HOST_SHOTS=['h3','prop','need','relay','relay2','final1','final1b','final2'];
const FLASH_FWD=['h1']; // hook = klimaks: TNI menyerbu Yogyakarta, merah-putih berkibar
const GLIDE={invade:.7,un2:.7,plan2:.6,attack2:.7,retreat2:.7,radio2:.6,relay2:.6,sial2:.6,game1b:.7,game2b:.7,talks2:.7};
CAP_HIDE.push([A('desember'),A('1948',1,true)],[A('maret'),A('pagi',1,true)],[A('sekitar'),A('jam',3,true)]);
const DIPS=[[A('desember'),'#0b0d14',.25],[A('maret'),'#0b0d14',.25]];
const IRIS=[[A('bayangkan'),.5],[A('perundingan'),.5]];
const FLASHES=[];
const IMPACTS=[[.05,.04],[A('menyerbu',1),.05],[A('ditangkap'),.04],[A('habis'),.04],[A('berbunyi'),.05],[A('arah'),.05],[A('kaget'),.06],[A('runtuh'),.05]];
const NIGHTISH=['plan','signal'];
// Opa on the Yogyakarta street, the Tugu behind him
const OP=V(YG.x+4.5,0,YG.z-4);
const HS={h3:{c:[3.2,1.5,7],c1:[2.9,1.5,6.3],l:[-1.6,2.6,-7],fov:44,roll:3},prop:{c:[-3.4,1.6,6.8],c1:[-3.1,1.6,6.2],l:[1.2,2.6,-7],fov:44,roll:-3},need:{c:[2.4,1.5,6.6],c1:[2.2,1.55,6.0],l:[-2,2.6,-7],fov:42,roll:2},
  final1:{c:[-2.8,1.65,6.8],c1:[-2.5,1.7,6.2],l:[1.0,2.6,-7],fov:42,roll:-2},final2:{c:[.9,1.85,3.2],c1:[.8,1.85,2.7],l:[-.1,1.95,0],fov:36,roll:0}};
const OL=a=>V(OP.x+a[0],a[1],OP.z+a[2]);
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'golden',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};
  switch(B(s.id)){
    case 'h1': case 'attack': O(YG,[3,1.1,30],[2,1.2,25],[0,2.2,0]);r.pos.add(CAM.shake(t,.05,1.2,5));r.fill=1.4;r.pb='golden';r.fov=44;r.creep=0;r.roll=B(s.id)==='h1'?-4+lt*2:0;break;
    case 'h2': case 'radio': O(JG,[5,2.2,5],[5.6,2.3,4],[10.5,3.4,-5]);r.pb=B(s.id)==='h2'?'dusk':'day';r.fov=46;r.creep=0;break;
    case 'y48': O(YG,[-7,1.4,34],[-5,1.6,30],[0,6,-12]);r.pb='storm';r.fill=1.6;r.noBokeh=1;r.fov=46;r.creep=0;break;
    case 'caught': O(YG,[4,1.0,12],[3.4,1.05,10.6],[-1,1.8,2]);r.pb='storm';r.fill=1.6;r.roll=-4;r.fov=42;break;
    case 'un': case 'sial': case 'talks': {const v={un:[[-3.6,1.1,3.4],[-3,1.15,2.8],[.2,1.6,-3]],sial:[[.9,1.3,1.6],[.7,1.35,1.2],[0,1.65,-3]],talks:[[3.4,1.2,3.6],[2.9,1.25,3],[-.3,1.6,-3]]}[B(s.id)];O(UN,...v);r.preset=.55;r.pb='golden';r.fill=1.5;r.fov=B(s.id)==='sial'?36:46;r.roll=B(s.id)==='un'?3:(B(s.id)==='talks'?-3:0);r.focus=V(UN.x+(B(s.id)==='sial'?0:(B(s.id)==='un'?-1.15:1.15)),1.6,UN.z-3);r.fstop=B(s.id)==='sial'?1.8:2.4;break}break;
    case 'plan': {const L=FT.clone().add(V(0,.04,0));r.pos=CAM.iso(L,lerp(30,20,sp),lerp(40,32,sp),lerp(1.7,1.35,sp));r.look=L;r.fov=9;r.preset=.4;r.pb='night';r.fill=1.8;r.focus=L;r.fstop=2.8}break;   /* tactical map on the guerrilla HQ table */
    case 'y49': O(YG,[-4,3,30],[-2,3.4,26],[0,6,-14]);r.pb='golden';r.fov=48;r.creep=0;break;
    case 'signal': O(JG,[1.2,.9,12.5],[.6,1,10.5],[0,1.8,0]);r.pb='golden';r.fill=1.5;r.fov=48;r.roll=-3;break;
    case 'shock': O(YG,[4,1.7,0],[3.4,1.7,-1.2],[-1,1.6,-8]);r.pb='golden';r.fov=40;r.creep=0;break;
    case 'hold': O(YG,[0,2.2,-17],[-1,2.6,-19],[-6,6.5,-28]);r.pb='day';r.fov=46;r.creep=0;break;
    case 'retreat': O(YG,[8,1,6],[7.6,1.1,3],[5.5,1.8,-26]);r.pos.add(CAM.shake(t,.04,1.2,4));r.pb='golden';r.fill=1.5;r.roll=4;r.fov=46;break;
    case 'h3': case 'prop': case 'need': case 'final1': case 'final2': {const h=HS[B(s.id)];r.pos=P3(OL(h.c).toArray(),OL(h.c1).toArray(),sp);r.look=OL(h.l);r.fov=h.fov;r.roll=h.roll;r.pb='golden';r.creep=.0012;r.focus=OP.clone().add(V(0,1.6,0));r.fstop=2.2}break;
    case 'relay': {const L=FT.clone().add(V(-.15,.62,-.75));r.pos=CAM.iso(L,lerp(-30,-22,sp),26,lerp(3.5,3.25,sp));r.look=L;r.fov=9;r.pb='day';r.fill=1.3;r.focus=FT.clone();r.fstop=2.8}break;   /* relay map, Opa behind the table */
    case 'game1': O(V(shop.position.x,0,shop.position.z),[-14,2.2,-6],[-12,2.1,-4.5],[0,2,0]);r.pb='golden';r.fov=44;r.creep=0;break;
    case 'game2': O(V(shop.position.x,0,shop.position.z),[-12,3.2,6],[-10,3,4.6],[0,1.8,0]);r.pb='golden';r.fov=48;r.creep=0;break;
    default: hostCam(r,O,['prop','relay','game1','game2'].includes(s.id));r.pb='golden';
  }
  {const SH=V(shop.position.x,0,shop.position.z);
  switch(s.id){ // [926] sudut kamera sub-shot
    case 'invade': O(YG,[6,1.2,16],[5,1.3,14],[-1,1.8,8]);r.fov=44;break;
    case 'capital': O(YG,[-3,1,12],[-2.4,1.2,10],[0,5,0]);r.fov=48;break;
    case 'prop2': O(YG,[2.4,1.45,5.6],[2.1,1.45,5],[.6,1.7,2.6]);r.fov=40;break;
    case 'prop3': O(JG,[12.4,1.5,1.6],[12,1.5,1],[9.8,1.4,-2.2]);r.pb='dusk';r.fov=42;break;
    case 'un2': O(UN,[2.6,1.4,1.2],[2.2,1.4,.8],[-.6,1.6,-3]);r.fov=44;break;
    case 'plan2': {const L=FT.clone().add(V(0,.04,0));r.pos=CAM.iso(L,lerp(-10,-18,sp),36,1.15);r.look=L;r.focus=L}break;
    case 'plan3': {const L=FT.clone().add(V(0,.04,0));r.pos=CAM.iso(L,lerp(62,56,sp),52,.85);r.look=L;r.focus=L}break;
    case 'siren': O(V(YG.x+8,0,YG.z-8),[-5,3.4,-12],[-4.4,3.6,-10.8],[0,4.8,0]);r.fov=44;break;
    case 'attack2': O(YG,[-6,1.5,10],[-5,1.6,8],[1,1.8,2]);r.fov=46;break;
    case 'retreat2': O(YG,[2,1.6,-2],[2.4,1.7,-4],[5,1.6,-14]);r.fov=46;break;
    case 'radio2': O(JG,[11.6,1.5,0],[11.2,1.5,-.6],[9.8,1.4,-2.2]);r.fov=42;break;
    case 'relay2': {const L=FT.clone().add(V(-.15,.62,-.75));r.pos=CAM.iso(L,lerp(-10,-4,sp),30,2.4);r.look=L;r.fov=9}break;
    case 'sial2': O(UN,[-1,1.4,1.4],[-.8,1.45,1],[0,1.65,-3]);r.fov=36;break;
    case 'game1b': O(SH,[-8,1.6,-2],[-7,1.6,-1.4],[0,2.2,0]);r.fov=44;break;
    case 'game2b': O(SH,[-16,4,2],[-14,3.8,1.5],[-3,1.5,0]);r.fov=48;break;
    case 'talks2': O(UN,[-2.4,1.4,2],[-2,1.45,1.6],[0,1.6,-3]);r.fov=44;break;
    case 'final1b': r.pos.lerp(r.look,.18);r.roll=-2;break;
  }}
  r.pos.add(CAM.hand(t,r.pos,r.look,.003,s.i));
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}

// Narasi → Layar (STANDAR 001)
const D3=()=>subjBox(deleg[0],deleg[1],deleg[2])();
const SUBJ={
  h1:{say:'enam',at:subjBox(...tni)}, h2:{say:'cukup',at:subjBox(opr)}, y48:{say:'1948',at:subjBox(Y.y48)}, invade:{say:'menyerbu',at:subjBox(...nl)},
  capital:{say:'kota',at:()=>[[YG.x-1,0,YG.z-1],[YG.x+1,8,YG.z+1]]}, caught:{say:'pemimpin',at:subjBox(...lead)}, prop2:{say:'republik',n:2,at:subjBox(nl[0])}, prop3:{say:'habis',at:subjBox(opr)},
  un:{say:'dewan',at:D3}, un2:{say:'soal',at:D3}, plan:{say:'merebut',at:subjBox(yog)}, plan2:{say:'membuktikan',at:subjBox(yog)}, plan3:{say:'tni',at:subjBox(yog)},
  y49:{say:'maret',at:subjBox(Y.y49)}, siren:{say:'sirene',at:subjBox(siren)}, signal:{say:'aba-abanya',at:subjBox(...tni)}, attack:{say:'pasukan',at:subjBox(...tni)}, attack2:{say:'kota',n:3,at:subjBox(...tni)},
  shock:{say:'kaget',at:subjBox(...nl)}, hold:{say:'dikuasai',at:subjBox(merah)}, retreat:{say:'mundur',at:subjBox(...tni)}, retreat2:{say:'rencana',at:subjBox(...tni)},
  radio:{say:'kabar',at:subjBox(opr)}, radio2:{say:'radio',at:subjBox(opr)}, sial:{say:'belanda',n:5,at:subjBox(deleg[1])}, sial2:{say:'runtuh',at:subjBox(deleg[1])},
  game1:{say:'bilang',at:subjBox(shop)}, game1b:{say:'bangkrut',at:subjBox(shop)}, game2:{say:'buka',at:subjBox(shop)}, game2b:{say:'menyaksikannya',at:subjBox(shop)},
  talks:{say:'perundingan',at:D3}, talks2:{say:'kedaulatan',at:D3},
};
// QA_OK — ditinjau 6 Des 2026 (contact sheet + frame CAM): temuan qa-clip ini sengaja/positif palsu.
//   PROP/CHAR = kotak-batas grup yang bertumpuk (deret kendaraan, bangunan latar, benda di dalam tenda/ruang, benda parkir di y −200)
//   CAM = kamera di dalam kotak-batas grup besar (interior sengaja: tenda, kabin, terowongan; atau grup latar), frame dicek bersih
//   EDGE = figuran di tepi frame pada shot rapat, bukan subjek
const QA_OK={'*':["CHAR char:tni menembus jungleTree@65,0,-33"],
  capital:["EDGE char:dutch49"],
  game2b:["EDGE char:engineer"],
  invade:["EDGE char:dutch49"],
  prop2:["EDGE char:suit"],
  talks2:["EDGE char:suit"],
  un2:["EDGE char:suit"]};
// LIGHT_FIX — cahaya terbaca per shot (tools/qa-light.mjs --fix): key = lampu lembut dari kamera, exp = pengali eksposur
const LIGHT_FIX={h2:{key:3.6,exp:1.3},invade:{key:0.8,exp:1},game1:{key:0.8,exp:1},game1b:{key:0.8,exp:1}};
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.siren(w,2.4,.9);S.steps(w+.3,8,.2,.8,1);S.crowd(w+.4,1.8,.8)}],[A('tapi',1),(S,w)=>{S.morse(w,'-.-- --- --.',820,.06,.7);S.radio(w+.2,1,.5)}],[A('membungkam'),(S,w)=>S.pop(w+.3)],
  [A('desember'),(S,w)=>{S.timpani(w);S.engineProp(w,2.4,.8);S.steps(w+.6,6,.3,.6,1)}],[A('ditangkap'),(S,w)=>{S.clang(w,240,.4);S.thud(w+.2,.6)}],[A('belanda',3),(S,w)=>{S.paper(w,.5);S.stamp(w+1)}],
  [A('padahal'),(S,w)=>{S.crowd(w,2,.4);S.click(w+1)}],[A('butuh'),(S,w)=>S.heartbeat(w,2,.5)],[A('bukan'),(S,w)=>{S.paper(w,.5);S.pen(w+.6,.8)}],[A('masih'),(S,w)=>S.timpani(w)],
  [A('maret'),(S,w)=>S.timpani(w)],[A('sirene'),(S,w)=>S.siren(w,3.2,1)],[A('itulah'),(S,w)=>{S.steps(w,6,.25,.7);S.whoosh(w+.4)}],
  [A('pasukan',1),(S,w)=>{S.steps(w,10,.18,.9,1);S.cheer(w+.4,2,.7)}],[A('kaget'),(S,w)=>{S.thud(w,.7);S.squawk(w+.2,.5)}],[A('dikuasai'),(S,w)=>{S.cheer(w,2.4,.9);S.wind(w,2,.4)}],
  [A('siang'),(S,w)=>S.steps(w,8,.3,.6)],[A('untungnya'),(S,w)=>{S.morse(w,'... . .-. .- -. --.',820,.055,.8);S.radio(w+1.6,.8,.5)}],[A('berpindah'),(S,w)=>{S.radio(w,.8,.4);S.beep(w+1,1000,.4);S.beep(w+1.8,1100,.4)}],
  [A('sialnya'),(S,w)=>{S.crowd(w,2,.5);S.paper(w+.5,.4)}],[A('runtuh'),(S,w)=>S.crash(w,.5)],[A('bayangkan'),(S,w)=>S.pop(w)],[A('ramai'),(S,w)=>{S.cheer(w,1.4,.5);S.shutter(w+.4)}],
  [A('perundingan'),(S,w)=>{S.paper(w,.5);S.stamp(w+1.2)}],[A('karena')-.15,(S,w)=>S.whoosh(w)],[A('membuktikan',2),(S,w)=>S.timpani(w+.3)],
];
function ambience(t){const s=shotAt(t).id;const town=['h1','y48','caught','y49','attack','shock','hold','retreat'].includes(s),jungle=['h2','radio','plan','signal'].includes(s),un=['un','sial','talks'].includes(s);
  return{engine:['y48'].includes(s)?.25:0,strain:0,beds:{city:town?.3:0,birds:town&&!['h1','attack'].includes(s)?.6:0,jungle:jungle?.7:0,night:s==='plan'?.6:0,crowd:un?.35:(['attack','hold'].includes(s)?.3:0),room:un?.35:0,radio:['h2','radio'].includes(s)?.35:0,wind:.15}}}
//@@UPDATE
  const bid=B(sid);
  const shS=shotAt(t),ltS=t-shS.t0;FX.reset();
  // red-white raised in 'hold' (and on the pole during the hook)
  const up=bid==='hold'?clamp((t-shS.t0)/2):(bid==='h1'?1:0);merah.visible=['hold','h1','retreat'].includes(bid);merah.position.set(YG.x-6+.06,4.4+up*3.4,YG.z-28);merah.userData.wave(t);
  trucks.forEach(k=>k.visible=bid==='y48');
  if(['h2','radio'].includes(bid))ringFx(t,V(JG.x+16,12,JG.z-9),V(0,1,0),3,.8,'#ffd21f',4);
  // people
  [...tni,...nl,...lead,...deleg,opr].forEach(c=>c.visible=false);
  if(['h1','attack'].includes(bid)){tni.forEach((c,i)=>{const run=((t*.9+i*.17)%1);putC(c,YG.x-4+(i%3)*3.2+Math.sin(i)*.6,YG.z+18-run*14-(i>2?3:0),{expr:i%3===2?'angry':'proud',armR:[2.6,1.6],handR:'fist',look:1},t)})}
  if(bid==='y48'){nl.forEach((c,i)=>putC(c,YG.x-3+i*5,YG.z+8,{expr:'stern',look:i?-1:1},t))}
  if(bid==='caught'){putC(nl[0],YG.x+.6,YG.z+2.6,{expr:'stern',armR:[1.6,.4],handR:'point',look:-1},t);lead.forEach((c,i)=>putC(c,YG.x-1-i*1.2,YG.z+2+i*.4,{expr:'deadpan',look:1},t))}
  if(['un','sial','talks'].includes(bid)){deleg.forEach((c,i)=>{if(i>2||(bid==='sial'&&i!==1))return;putC(c,UN.x-1.15+i*1.15,UN.z-3,{expr:bid==='sial'&&i===1?'shock':(bid==='talks'?'grin':'focus'),look:i%2?-1:1},t)})}
  if(bid==='plan'){tni.slice(0,3).forEach((c,i)=>putC(c,JG.x+7.8+i*1.2,JG.z-2.4,{expr:'focus',armR:i===1?[1.6,.4]:[.3,.2],handR:i===1?'point':'fist',look:i===2?-1:1},t))}
  if(bid==='signal'){tni.forEach((c,i)=>putC(c,JG.x-3.4+i*1.3,JG.z+1+(i%2)*.6,{expr:'proud',armR:[2.6,1.6],handR:'fist',look:1},t))}
  if(bid==='shock'){nl.forEach((c,i)=>putC(c,YG.x-1.6+i*1.5,YG.z-7.5,{expr:'shock',armL:[2.4,.4],handL:'open',look:i?-1:1},t))}
  if(bid==='hold'){tni.slice(0,4).forEach((c,i)=>putC(c,YG.x-8+i*1.5,YG.z-25,{expr:'proud',armR:i===1?[2.8,1.6]:[.3,.2],handR:'fist',look:1},t))}
  if(bid==='retreat'){tni.forEach((c,i)=>{const run=((t*.5+i*.15)%1);putC(c,YG.x+4+(i%3)*1.6,YG.z-10-run*14,{expr:'deadpan',look:-1},t)})}
  if(['h2','radio'].includes(bid)){putC(opr,JG.x+9.8,JG.z-2.2,{expr:'focus',armR:[1.4,.4],handR:'fist',look:-1},t)}
  // cards
  newsCard.visible=relayCard.visible=shopCard.visible=false;
  pop3D(Y.hoax,t,A('berkampanye'),OP.clone().add(V(-.6,3.4,.6)).toArray(),.42,0,bid==='prop');
  {const on=bid==='plan';yog.visible=on;if(on){const T0=[A('merebut'),A('kota',3),A('selamanya'),A('membuktikan',1),A('satu',1)];ATK.forEach((a,i)=>{const k=smoother(clamp((t-T0[i])/.8));a.m.geometry.setDrawRange(0,Math.floor(k*30)*6*6);const p=a.c.getPoint(Math.max(.01,k)),d=a.c.getTangent(Math.max(.01,k));a.h.position.copy(p);a.h.quaternion.setFromUnitVectors(V(0,1,0),d);a.h.visible=k>.02});
     pop3D(Y.ada,t,A('ada',2)-.1,FT.clone().add(V(0,.4,.1)).toArray(),.11,0,t>A('ada',2)-.2)}}
  {const on=bid==='relay';rel.visible=on;const T0=[A('disiarkan')-.4,A('berpindah'),A('pemancar',2),A('luar',2)];if(on){MST.forEach((m,i)=>{const lit=t>T0[i];m.userData.b.material.color.set(lit?'#ffd21f':'#4a1a12')});RL.forEach((l,i)=>{const k=smoother(clamp((t-T0[i])/.6));l.geometry.setDrawRange(0,Math.floor(k*40)*6*6);l.visible=t>T0[i]})}
   [Y.lY,Y.lS,Y.lI,Y.lP].forEach((y,i)=>{const p=FT.clone().add(RP[i]);pop3D(y,t,T0[i],[p.x,p.y+.22,p.z],.045,0,on)})}
  {const on=['game1','game2'].includes(bid),g2=bid==='game2';const op=g2?smoother(seg(t,A('buka'),A('buka')+.6)):0;shop.userData.sh.position.y=1.3+op*2.4;shop.userData.sh.scale.y=1-op*.9;
   CROWD.forEach((c,i)=>{c.visible=on&&g2&&t>A('ramai')-.3+i*.05;if(!c.visible)return;const k=smoother(clamp((t-A('ramai')+.3-i*.05)/1.2)),a=i/12*Math.PI-.2,R=3.2+(i%3)*1.1;const sp=shop.position;
     const x=sp.x-lerp(10,2.8+Math.sin(a)*1.6,k)-(i%3)*1.2,z=sp.z+Math.cos(a)*R*.9;putC(c,x,z,{expr:i%2?'grin':'shock',armR:[1.6+Math.sin(t*6+i)*.5,1],handR:'open',look:1},t)});
   pop3D(Y.bk,t,A('bangkrut'),[shop.position.x-3.2,5.2,shop.position.z],.5,-Math.PI/2+1.2,on&&!g2);pop3D(Y.buka,t,A('ramai'),[shop.position.x-3.2,5.4,shop.position.z],.55,-Math.PI/2+1.2,g2&&t>A('ramai')-.2)}
  const ST={h3:'proud',prop:'worried',need:'stern',relay:'point',game1:'point',game2:'proud',final1:'open',final2:'wink'};
  {const h=HS[bid];const hp=h?[OP.x,OP.z,0]:(bid==='relay'?[FT.x+.3,FT.z-1.15,0]:null);hostDo(t,shS,!!hp,ST[bid]||'point',['final2'].includes(bid),hp||undefined)}
  // 3D text
  pop3D(Y.y48,t,A('1948'),[YG.x,13,YG.z-6],5,0,bid==='y48');
  pop3D(Y.ada,t,A('masih'),[JG.x+8.6,3.2,JG.z-4],1.2,0,bid==='plan');
  pop3D(Y.y49,t,A('maret'),[YG.x,15,YG.z-14],6.5,0,bid==='y49');
  pop3D(Y.j6,t,A('enam',3),[YG.x-4,9.6,YG.z-27],1.6,0,bid==='hold');
