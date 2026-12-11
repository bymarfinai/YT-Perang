// 014 — Project Pigeon: B.F. Skinner's pigeon-guided "Pelican" glide bomb.
//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
window.OPA_KELUAR=true;   // penutup: setelah narasi selesai Opa berjalan keluar frame (bukan hilang)
window.GERAK_CC=true;   // gerak tokoh CozyClay (assets/gerak, tools/cozyclay): jalan, diam, transisi gestur, aksi — harus DI DALAM //@@SET
const NOTXT=()=>{const g=new THREE.Group();g.userData.noFit=1;return g}; /* [uji] teks dibuang demi layar bersih */
CINE={light:{sun:1.6,hemi:.5,fill:.85,el:[10,24],exp:1.1},bloom:{amt:.4,th:1},grade:{split:.5,warm:.5,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.4,cool:.3},flash:'#ffe2b0',noHookFlash:true};
ENVOPT={indoor:[[-80,0,10],[-80,40,10]],particles:'leaves',birds:6,wind:1,clouds:false};
TOWN.forEach(o=>o.visible=false);
// ---- test field (origin): meadow, target ring + target barn ----
makeGround({kind:'meadow',amp:1.2,hill:18,pads:[[0,-10,40],[-80,0,12],[80,0,26],[-80,40,12]],tufts:1800,rocks:50,seed:14});
const TG=V(0,0,-34);{const ring=mesh(new THREE.RingGeometry(5.4,6.2,40).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#f4f0e4'}),false,false);ring.position.set(TG.x,.06,TG.z);scene.add(ring);
  const r2=mesh(new THREE.RingGeometry(2.4,3,32).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#d23a2a'}),false,false);r2.position.set(TG.x,.07,TG.z);scene.add(r2);
  const x=mesh(mergeGeos([new THREE.PlaneGeometry(14,.5).rotateX(-Math.PI/2).rotateY(.785),new THREE.PlaneGeometry(14,.5).rotateX(-Math.PI/2).rotateY(-.785)]),new THREE.MeshBasicMaterial({color:'#f4f0e4'}),false,false);x.position.set(TG.x,.065,TG.z);scene.add(x)}
const barn=PK.homestead();barn.position.set(TG.x,0,TG.z-2);barn.rotation.y=.2;scene.add(barn);
scatter(PK.jungleTree(7,{leaf:'#557a3a',bark:'#5a4a3a'}),[[-26,0,-40,0,.9],[24,0,-46,1,1],[-34,0,-14,2,.8],[32,0,-18,3,.85],[-14,0,-62,4,.9],[14,0,-66,5,.8]]);
const bomber=PK.plane({body:'#7a8270'});bomber.scale.setScalar(1.8);scene.add(bomber);
const bmL=new THREE.PointLight('#fff1d6',40,24,1.2);bmL.position.set(0,-4,4);bomber.add(bmL);
const BOMBS=[0,1,2].map(()=>{const b=new THREE.Group();b.add(mesh(new THREE.CylinderGeometry(.18,.18,.9,10).rotateZ(Math.PI/2),M(null,'#4a4e44')));b.add(mesh(new THREE.ConeGeometry(.18,.3,10).rotateZ(-Math.PI/2).translate(.6,0,0),M(null,'#4a4e44')));
  const f=[];for(let i=0;i<4;i++)f.push(new THREE.BoxGeometry(.3,.02,.3).translate(-.55,0,.15).rotateX(i*Math.PI/2));b.add(mesh(mergeGeos(f),M(null,'#3a3e36')));scene.add(b);return b});
const PUFF=[...Array(60)].map(()=>{const m=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({color:'#b8a888',transparent:true,opacity:.6,depthWrite:false,roughness:1}));m.layers.set(L_FX);m.visible=false;scene.add(m);return m});
let _pN=0;function puff(p,s,op,col){if(_pN>=PUFF.length)return;const m=PUFF[_pN++];m.visible=true;m.position.copy(p);m.scale.setScalar(s);m.material.opacity=op;m.material.color.set(col||'#b8a888')}
const flash=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),new THREE.MeshBasicMaterial({color:'#ffcf6a',transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));flash.layers.set(L_FX);scene.add(flash);
// ---- sky (y≈140): gliding Pelican among clouds ----
const SKY=V(0,140,-120);{const cm=new THREE.MeshStandardMaterial({color:'#ffffff',roughness:1,flatShading:true});const cl=[];const r=rng(41);for(let i=0;i<40;i++){const g=new THREE.IcosahedronGeometry(1,1);g.scale(6+r()*8,2+r()*2.5,5+r()*7);g.translate(SKY.x+(r()-.5)*160,SKY.y-14+r()*30,SKY.z+(r()-.5)*160);cl.push(g)}scene.add(mesh(mergeGeos(cl),cm,false,true))}
const glide=PK.pelicanBomb();scene.add(glide);const glL=new THREE.PointLight('#fff1d6',50,16,1.2);glL.position.set(2,3,3);glide.add(glL);
// ---- Skinner's lab (x=-80) ----
const LB=V(-80,0,0);{const fl=mesh(new THREE.PlaneGeometry(16,16).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:rep(TX.wood,6,6),color:'#8a6a4a',roughness:.8}),false,true);fl.position.copy(LB).setY(.02);scene.add(fl);
  const wm=new THREE.MeshStandardMaterial({map:rep(TX.plaster,4,2),color:'#d8dccb',roughness:.9});const w1=mesh(new THREE.BoxGeometry(16,5,.3),wm);w1.position.set(LB.x,2.5,LB.z-3);scene.add(w1);const w2=mesh(new THREE.BoxGeometry(.3,5,16),wm);w2.position.set(LB.x-6,2.5,LB.z+5);scene.add(w2);
  const bn=new THREE.Group();const bw=new THREE.MeshStandardMaterial({map:rep(TX.wood,1,1),color:'#6b4a30',roughness:.7});bn.add(mesh(new THREE.BoxGeometry(3,.08,1.2).translate(0,.9,0),bw));[[-1.4,-.5],[1.4,-.5],[-1.4,.5],[1.4,.5]].forEach(([x,z])=>bn.add(mesh(new THREE.BoxGeometry(.08,.9,.08).translate(x,.45,z),bw)));bn.position.set(LB.x,0,LB.z-1.6);scene.add(bn);
  const cages=[];for(let i=0;i<6;i++)cages.push(new THREE.BoxGeometry(.5,.4,.4).translate(LB.x-4.8+(i%3)*.55,1.2+Math.floor(i/3)*.45,LB.z-2.6));scene.add(mesh(mergeGeos(cages),new THREE.MeshStandardMaterial({color:'#9a8a6a',roughness:.8})));
  const shelf=mesh(new THREE.BoxGeometry(1.8,.06,.5),bw);shelf.position.set(LB.x-4.2,.98,LB.z-2.6);scene.add(shelf)}
const sbox=PK.skinnerBox();sbox.scale.setScalar(2);sbox.position.set(LB.x,.94,LB.z-1.6);scene.add(sbox);
const lbL=new THREE.PointLight('#fff0d0',45,14,1.3);lbL.position.set(LB.x,3.6,LB.z+2.6);scene.add(lbL);
const shipScreen=cardMesh(440,320,.4,(g,s)=>{g.fillStyle='#0c2614';g.fillRect(0,0,440,320);g.fillStyle='#7dffaa';g.beginPath();g.moveTo(60,200);g.lineTo(380,200);g.lineTo(340,240);g.lineTo(100,240);g.closePath();g.fill();g.fillRect(180,150,70,50);g.fillRect(260,170,30,30);
  g.strokeStyle='#ffd21f';g.lineWidth=6;const ox=(s.ox||0);g.beginPath();g.arc(220+ox,200,40,0,7);g.moveTo(160+ox,200);g.lineTo(280+ox,200);g.moveTo(220+ox,140);g.lineTo(220+ox,260);g.stroke()});
redraw(shipScreen,{});scene.add(shipScreen);
// ---- workshop hangar (x=80): Pelican on a cradle ----
const WS=V(80,0,0);const hg=PK.hangar({w:18,l:20,h:6});hg.position.set(WS.x,0,WS.z-6);scene.add(hg);
{const fl=mesh(new THREE.PlaneGeometry(18,22).rotateX(-Math.PI/2),M(rep(TX.concrete,8,8),'#a8a49a'),false,true);fl.position.set(WS.x,.03,WS.z-4);scene.add(fl)}
const pel=PK.pelicanBomb();pel.position.set(WS.x,1.3,WS.z);pel.rotation.y=-.5;scene.add(pel);
{const cr=new THREE.Group();const cm=new THREE.MeshStandardMaterial({color:'#5a5e62',roughness:.6,metalness:.1});[-1,1].forEach(k=>{cr.add(mesh(new THREE.BoxGeometry(.3,.8,1.4).translate(k*1.2,.4,0),cm));cr.add(mesh(new THREE.CylinderGeometry(.55,.55,.3,16,1,true,0,Math.PI).rotateZ(Math.PI/2).rotateX(Math.PI).translate(k*1.2,1.0,0),cm))});cr.position.set(WS.x,0,WS.z);cr.rotation.y=-.5;scene.add(cr)}
const wsL=new THREE.SpotLight('#fff2d6',140,26,.6,.5,1.2);wsL.position.set(WS.x+2,8,WS.z+6);wsL.target.position.set(WS.x,1,WS.z);scene.add(wsL,wsL.target);
const pigeonDraw=(g,s)=>YTChars.drawPigeon(g,s);
// 3D rock pigeons (PK.pigeon, 1:1; lab and flight birds scaled up to read on screen)
const bayPig=[0,1,2].map(()=>{const c=PK.pigeon({scale:1.05});scene.add(c);return c});
const labPig=PK.pigeon({scale:2.3});scene.add(labPig);
const flyPig=[...Array(6)].map(()=>{const c=PK.pigeon({scale:2.6});scene.add(c);return c});
// ---- museum (x=-80,z=40) ----
const MU=V(-80,0,40);{const fl=mesh(new THREE.PlaneGeometry(16,16).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#3a3436',roughness:.4}),false,true);fl.position.copy(MU).setY(.02);scene.add(fl);
  const wl=mesh(new THREE.BoxGeometry(16,5,.3),new THREE.MeshStandardMaterial({color:'#2b3a4a',roughness:.9}));wl.position.set(MU.x,2.5,MU.z-3);scene.add(wl);dressWall(wl,{wain:'#3a2a20',frames:3});
  const pl=mesh(new THREE.BoxGeometry(2.4,.9,1.4),new THREE.MeshStandardMaterial({color:'#e8e4da',roughness:.6}));pl.position.set(MU.x,.45,MU.z);scene.add(pl);
  const cs=mesh(new THREE.BoxGeometry(2.3,1.6,1.3),new THREE.MeshStandardMaterial({color:'#cfe6f2',roughness:.05,transparent:true,opacity:.18,depthWrite:false}),false,false);cs.position.set(MU.x,1.7,MU.z);scene.add(cs)}
const muBomb=PK.pelicanBomb();muBomb.scale.setScalar(.55);muBomb.position.set(MU.x-.6,1.25,MU.z);muBomb.rotation.set(0,.3,.25);scene.add(muBomb);
const muL=new THREE.SpotLight('#fff1d6',90,10,.5,.5,1.2);muL.position.set(MU.x,4.6,MU.z+1.5);muL.target.position.set(MU.x,1.2,MU.z);scene.add(muL,muL.target);
const plaque=cardMesh(500,200,.55,(g)=>{g.fillStyle='#f4efe4';g.fillRect(0,0,500,200);g.lineWidth=6;g.strokeStyle='#1b1519';g.strokeRect(3,3,494,194);g.fillStyle='#1b1519';g.font='800 34px Georgia, serif';g.fillText('Hidung Bom Merpati',40,80);g.font='italic 26px Georgia, serif';g.fillText('Proyek 1943–1944',40,130)});redraw(plaque,{});plaque.position.set(MU.x+.7,.92,MU.z+.71);scene.add(plaque);
// ---- characters + cards ----
const skin1=char3D('scholar',1.8),gen1=char3D('officer',1.95),gen2=char3D('officer',1.9),gen3=char3D('tanker',1.85),adm=char3D('admiral',1.9);[skin1,gen1,gen2,gen3,adm].forEach(c=>scene.add(c));
const voteCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const gameCard=new THREE.Group(); /* [uji] kartu tak terpakai */
makeMist([{c:V(0,0,-140),r:[260,50],n:22,s:[40,80],y:[1,8],op:.26},{c:V(0,0,-60),r:[380,300],n:20,s:[60,120],y:[70,110],op:.36,drift:3}],{seed:14});
// ---- crate stand next to Opa: three pigeon screens voting → a fin turns; then a touchscreen tablet with a pigeon player ----
const PS=new THREE.Group();PS.position.set(3.65,0,7.7);PS.rotation.y=-.35;scene.add(PS);PS.visible=false;
{const w=new THREE.MeshStandardMaterial({map:rep(TX.wood,1,1),color:'#8a6a44',roughness:.85});PS.add(mesh(new THREE.BoxGeometry(.8,.6,.55).translate(0,.3,0),w));PS.add(mesh(new THREE.BoxGeometry(.75,.6,.5).translate(.02,.9,0),w))}
const VS=[-.25,0,.25].map((x,i)=>{const g=new THREE.Group();g.position.set(x*1.05,1.2,0);g.scale.setScalar(1.35);g.add(mesh(new THREE.BoxGeometry(.2,.16,.12).translate(0,.08,-.05),new THREE.MeshStandardMaterial({color:'#2b2d33',roughness:.5})));const sc=mesh(new THREE.PlaneGeometry(.16,.12),new THREE.MeshBasicMaterial({color:'#0c2614',toneMapped:false}));sc.position.set(0,.085,.012);sc.name='scr';g.add(sc);
 const tg=mesh(new THREE.RingGeometry(.02,.03,20),new THREE.MeshBasicMaterial({color:'#7dffaa',toneMapped:false}));tg.position.set(0,.085,.014);g.add(tg);const pg=PK.pigeon();pg.scale.setScalar(.55);pg.position.set(0,0,.14);pg.rotation.y=-Math.PI/2;pg.name='pg';g.add(pg);PS.add(g);return g});
const FIN=new THREE.Group();{const m=new THREE.MeshStandardMaterial({color:'#8a938c',roughness:.45,metalness:.3});FIN.add(mesh(prof([[0,0],[.26,0],[.2,.12],[.04,.12]],.02,.01).translate(-.13,0,-.01),m))}FIN.position.set(0,1.45,.12);PS.add(FIN);
const TAB=new THREE.Group();{TAB.add(mesh(new THREE.BoxGeometry(.5,.025,.34),new THREE.MeshStandardMaterial({color:'#1b1d22',roughness:.35})));const sc=mesh(new THREE.PlaneGeometry(.46,.3).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#7fc4ff',toneMapped:false}));sc.position.y=.014;TAB.add(sc);
 const tgt=mesh(new THREE.RingGeometry(.03,.045,24).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#d23a2a',toneMapped:false}));tgt.position.set(.08,.016,0);tgt.name='tgt';TAB.add(tgt)}
TAB.scale.setScalar(1.45);TAB.position.set(-.16,1.42,-.02);TAB.rotation.x=1.05;PS.add(TAB);{const st=mesh(new THREE.BoxGeometry(.06,.36,.04).translate(0,.18,0),new THREE.MeshStandardMaterial({color:'#2b2d33',roughness:.5}));st.position.set(-.16,1.2,-.14);st.rotation.x=-.5;PS.add(st)}const tabPg=PK.pigeon();tabPg.position.set(-.5,1.2,.16);tabPg.rotation.y=-.7;tabPg.scale.setScalar(1.3);PS.add(tabPg);
Object.assign(Y,{vote:makeYear('2 DARI 3 SEPAKAT'),tap:NOTXT(),y43:NOTXT(),pel:NOTXT(),pm:makeYear('PROYEK MERPATI'),y44:NOTXT(),orc:NOTXT()});
//@@STORY
MUSIC_MODE='comic';PRESET_B='golden';
const PROPER=new Set(['perang','dunia','kedua','bf','skinner','pelican','proyek','merpati','angkatan','laut','orcon','smithsonian']);
const FIX={'skiner':'Skinner','pelikan':'Pelican','smitsonian':'Smithsonian','orkon':'Orcon'};
const t_hookEnd=A('tahun',1);
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "Rudal ini pernah mau dikemudikan..." → 'rudal' = glide | flash-forward | whoosh,wail | V(9-lt*3,-1.5,4+lt*1.5)) fov46 | glide | 0.12s
// h2 | "oleh merpati." → 'merpati' = bayPig | cerita | squawk,click | NOSE(1.3,.55) fov34 | bayPig | 2.69s
// y43 | "Tahun 1943," → '1943' = barn | cerita | timpani | O(Z,[-12,4,22],[-9,3.6,19],[0,5,-20]) fov48 | barn | 4.05s
// h3 | "Perang Dunia Kedua." → Opa | opa | - | HOSTCAM (Opa) | Opa | -
// miss | "Bom pintar belum ada, dan" → 'pintar' = barn | cerita | - | - | barn | 7.41s
// miss2 | "bom sering meleset jauh dari sasaran." → 'meleset' = barn | glide | whoosh,thud | P3([-6,2,14],[-5,2.2,12],sp) fov48 | barn | 9.37s
// skinner | "Psikolog Bi Ef Skiner punya ide nyeleneh." → 'skiner' = skin1 | cerita | pop | O(LB,[1.4,1.7,5.4],[1.2,1.7,5.0],[.8,1.4,-.8]) fov42 | skin1 | 11.97s
// train | "Ia melatih merpati mematuk" → 'mematuk' = labPig | cerita | click | O(LB,[.5,1.6,1.4],[.45,1.6,1.2],[.05,1.35,-1.7]) fov38 | labPig | 14.93s
// train2 | "gambar target di layar." → 'target' = shipScreen | glide | - | O(LB,[-.6,1.5,1.2],[-.55,1.5,1.0],[0,1.35,-1.9]) fov38 | shipScreen | 15.89s
// reward | "Setiap patukan tepat, dapat biji-bijian." → 'biji-bijian' = labPig | cerita | beep,pop | O(LB,[1.4,1.6,2.6],[1.3,1.6,2.3],[.4,1.3,-1.4]) fov34 | labPig | 18.57s
// nose | "Merpati itu lalu ditaruh di" → 'ditaruh' = pel | cerita | - | O(WS,[5,2.4,7],[4.4,2.2,6],[0,1.4,0]) fov44 | pel | 20.49s
// nose2 | "hidung bom luncur bernama Pelikan." → 'pelikan' = pel | glide | - | O(WS,[3.6,1.5,5.2],[3.2,1.5,4.6],[1.1,1.3,.6]) fov40 | pel | 22.53s
// three | "Isinya tiga merpati," → 'tiga' = bayPig | cerita | creak | NOSE(2.0,.8) fov38 | bayPig | 23.89s
// three2 | "masing-masing dengan layar sendiri." → 'layar' = bayPig | glide | - | NOSE(2.4,.3) fov38 | bayPig | 25.81s
// vote | "Kalau dua dari tiga sepakat," → Opa | opa | pop,beep,creak | HOSTCAM (Opa) | Opa | -
// vote2 | "sirip bom ikut berbelok." → Opa | opa | scrape | P3([3.1,1.7,11],[3.1,1.7,10.7],sp) fov44 | Opa | -
// name | "Namanya: Proyek Merpati." → 'proyek' = Y.pm | cerita | timpani | O(WS,[-4,2.6,9],[-3.4,2.8,8],[0,2.4,-1]) fov46 | Y.pm | 30.85s
// good | "Untungnya, merpati-merpati itu ternyata jago." → 'jago' = glide | cerita | beep | V(-10,3,10)) fov44 | glide | 34.29s
// test | "Dalam uji coba, mereka terus mematuk sasaran" → 'mematuk' = pel | cerita | - | NOSE(1.5,.6) fov34 | pel | 36.69s
// test2 | "meski bising dan berguncang." → 'berguncang' = pel | glide | static | NOSE(2.2,1.0) fov36 | pel | 38.65s
// sial | "Sialnya..." → Opa | opa | whoosh | HOSTCAM (Opa) | Opa | -
// laugh | "para jenderal tidak bisa berhenti tertawa." → 'jenderal' = gen1,gen2,gen3 | cerita | squawk | O(WS,[.6,1.8,10],[.5,1.8,9.4],[.2,1.5,2]) fov46 | gen1,gen2,gen3 | 40.61s
// y44 | "Tahun 1944," → '1944' = pel | cerita | timpani,thud | O(WS,[0,2.4,11],[0,2.6,10],[0,3.2,0]) fov46 | pel | 43.09s
// y44b | "dananya dihentikan." → 'dihentikan' = pel | glide | - | O(WS,[5,1.8,8],[4.4,1.8,7],[0,1.5,0]) fov44 | pel | 45.45s
// game1 | "Bayangkan main game layar sentuh..." → Opa | opa | pop | HOSTCAM (Opa) | Opa | -
// game2 | "tapi pemainnya burung, dan" → Opa | opa | squawk | HOSTCAM (Opa) | Opa | -
// game2b | "taruhannya perang dunia." → Opa | opa | - | P3([2.6,1.7,11.4],[2.65,1.7,11.0],sp) fov44 | Opa | -
// orcon | "Proyeknya sempat dihidupkan lagi Angkatan Lau…" → 'angkatan' = adm | cerita | - | O(WS,[-2.6,1.9,8],[-2.3,1.9,7.4],[-.4,1.5,.8]) fov44 | adm | 53.65s
// orcon2 | "Orkon," → 'orkon' = adm | glide | - | O(WS,[1,1.8,7.4],[.8,1.8,7],[-1.4,1.4,2.8]) fov44 | adm | 54.85s
// free | "lalu dibatalkan lagi karena elektronik makin …" → 'elektronik' = flyPig | cerita | whoosh,squawk | O(WS,[0,1.6,10],[0,1.8,9],[0,4,-2]) fov50 | flyPig | 57.25s
// museum | "Hidung bom merpatinya kini" → 'merpatinya' = muBomb | cerita | - | O(MU,[.3,1.9,5.8],[.2,1.85,5.4],[-.25,1.25,0]) fov40 | muBomb | 59.25s
// museum2 | "dipajang di museum Smitsonian." → 'smitsonian' = muBomb | glide | whoosh | O(MU,[1.6,1.6,3.2],[1.4,1.6,2.8],[-.6,1.25,0]) fov40 | muBomb | 61.21s
// final1 | "Karena kadang, ide yang ditertawakan..." → Opa | opa | - | HOSTCAM (Opa) | Opa | -
// final2 | "cuma datang terlalu cepat." → Opa | opa | - | O(Z,[3.3,1.85,12.2],[3.25,1.85,12.0],[2.95,1.95, fov36 | Opa | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[[0,'h1'],[A('oleh'),'h2'],[A('tahun',1),'y43'],[A('perang'),'h3'],
  [A('bom',1),'miss'],[A('bom',2),'miss2'],[A('psikolog'),'skinner'],[A('ia'),'train'],[A('gambar'),'train2'],[A('setiap'),'reward'],[A('merpati',3),'nose'],[A('hidung'),'nose2'],[A('isinya'),'three'],[A('masing-masing'),'three2'],[A('kalau'),'vote'],[A('sirip'),'vote2'],
  [A('namanya'),'name'],[A('untungnya'),'good'],[A('dalam'),'test'],[A('meski'),'test2'],[A('sialnya'),'sial'],[A('para'),'laugh'],[A('tahun',2),'y44'],[A('dananya'),'y44b'],[A('bayangkan'),'game1'],[A('tapi'),'game2'],[A('taruhannya'),'game2b'],
  [A('proyeknya'),'orcon'],[A('orkon'),'orcon2'],[A('lalu',2),'free'],[A('hidung',2),'museum'],[A('dipajang'),'museum2'],[A('karena',2),'final1'],[A('cuma'),'final2'],[END+5,'end']];
// [914] sub-shot → set asal
const BASE={miss2:'miss',train2:'train',nose2:'nose',three2:'three',vote2:'vote',test2:'test',y44b:'y44',game2b:'game2',orcon2:'orcon',museum2:'museum'},B=id=>BASE[id]||id;
const HOST_SHOTS=['h3','vote','vote2','sial','game1','game2','game2b','final1','final2'];
const FLASH_FWD=['h1']; // hook = klimaks: bom luncur Pelikan yang dikemudikan merpati
const GLIDE={miss2:.7,train2:.6,nose2:.6,three2:.6,test2:.6,y44b:.7,orcon2:.6,museum2:.7};
CAP_HIDE.push([A('pelican'),A('pelican',1,true)],[A('proyek'),A('merpati',5,true)],[A('orcon'),A('orcon',1,true)]);
const DIPS=[[A('tahun',1),'#0b0d14',.22],[A('tahun',2),'#0b0d14',.2]];
const IRIS=[[A('bayangkan'),.5],[A('karena'),.5]];
const FLASHES=[];
const IMPACTS=[[.05,.06],[A('oleh'),.04],[t_hookEnd,.04],[A('meleset'),.08],[A('pelican'),.05],[A('berbelok'),.05],[A('tertawa'),.05],[A('dihentikan'),.07],[A('smithsonian'),.04]];
const SP=t=>V(SKY.x-30+t*7,SKY.y-((t%20)*.5),SKY.z); // glide path in the sky
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'golden',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],a[1],o.z+a[2]],[o.x+b[0],b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],l[1],o.z+l[2])};const Z=V(0,0,0);
  const XCAM=()=>{r.pos=P3([3.25,1.8,12.6],[3.22,1.8,12.1],sp);r.look=V(3.1,1.6,8.2);r.fov=44;r.dof=.3;r.focus=V(3.3,1.5,8.2)};
  const HOSTCAM=(card)=>{O(Z,[card?3.9:3.2,1.8,14.4],[card?3.8:3.15,1.8,14.0],[card?3.5:2.85,card?2.2:2.0,8.4]);r.dof=.35;r.focus=V(2.7,1.6,9)};
  const G=SP(t);const NOSE=(d,up)=>{const n=pel.position.clone().add(V(1.32,0,.72));const side=V(-.48,0,.88);r.pos=P3([n.x+side.x*d,n.y+up,n.z+side.z*d],[n.x+side.x*d*.9,n.y+up*.95,n.z+side.z*d*.9],sp);r.look=n.clone().add(V(0,.02,0));r.preset=.25};
  switch(B(s.id)){
    case 'h1': r.pos=G.clone().add(V(9-lt*3,-1.5,4+lt*1.5));r.look=G.clone().add(V(1,0,0));r.fov=46;r.creep=0;r.roll=8-lt*4;break;
    case 'h2': NOSE(1.3,.55);r.fov=34;r.creep=.005;break;
    case 'y43': O(Z,[-12,4,22],[-9,3.6,19],[0,5,-20]);r.fov=48;r.creep=0;break;
    case 'miss': {const b=bomber.position;r.pos=P3([-16,3,8],[-14,4,6],sp);r.look=V(TG.x,4+sp*6,TG.z);r.fov=50;r.creep=0;break}
    case 'skinner': O(LB,[1.4,1.7,5.4],[1.2,1.7,5.0],[.8,1.4,-.8]);r.preset=.25;r.fov=42;break;
    case 'train': O(LB,[.5,1.6,1.4],[.45,1.6,1.2],[.05,1.35,-1.7]);r.preset=.25;r.fov=38;r.creep=.004;break;
    case 'reward': O(LB,[1.4,1.6,2.6],[1.3,1.6,2.3],[.4,1.3,-1.4]);r.preset=.25;r.fov=34;r.creep=.004;break;
    case 'nose': O(WS,[5,2.4,7],[4.4,2.2,6],[0,1.4,0]);r.preset=.4;r.fov=44;break;
    case 'three': NOSE(2.0,.8);r.fov=38;r.creep=.004;break;
    case 'name': O(WS,[-4,2.6,9],[-3.4,2.8,8],[0,2.4,-1]);r.preset=.4;r.fov=46;r.creep=0;break;
    case 'good': r.pos=G.clone().add(V(-10,3,10));r.look=G.clone();r.fov=44;r.creep=0;break;
    case 'test': NOSE(1.5,.6);r.fov=34;r.creep=0;break;
    case 'laugh': O(WS,[.6,1.8,10],[.5,1.8,9.4],[.2,1.5,2]);r.preset=.4;r.fov=46;break;
    case 'y44': O(WS,[0,2.4,11],[0,2.6,10],[0,3.2,0]);r.preset=.4;r.fov=46;r.creep=0;break;
    case 'orcon': O(WS,[-2.6,1.9,8],[-2.3,1.9,7.4],[-.4,1.5,.8]);r.preset=.4;r.fov=44;break;
    case 'free': O(WS,[0,1.6,10],[0,1.8,9],[0,4,-2]);r.preset=.4;r.fov=50;r.creep=0;break;
    case 'museum': O(MU,[.3,1.9,5.8],[.2,1.85,5.4],[-.25,1.25,0]);r.preset=.1;r.pb='night';r.fov=40;r.creep=.002;break;
    case 'final2': O(Z,[3.3,1.85,12.2],[3.25,1.85,12.0],[2.95,1.95,9.0]);r.fov=36;r.creep=.004;break;
    default: if(['vote','game1','game2'].includes(B(s.id)))XCAM();else HOSTCAM(false);
  }
  switch(s.id){ // [914] sudut kamera sub-shot
    case 'skinner': O(LB,[2.1,1.7,6.8],[1.9,1.7,6.4],[1,1.3,-.8]);r.fov=44;break;
    case 'miss2': r.pos=P3([-6,2,14],[-5,2.2,12],sp);r.look=V(TG.x,2,TG.z);r.fov=48;break;
    case 'train2': O(LB,[-.6,1.5,1.2],[-.55,1.5,1.0],[0,1.35,-1.9]);r.fov=38;break;
    case 'nose2': O(WS,[3.6,1.5,5.2],[3.2,1.5,4.6],[1.1,1.3,.6]);r.fov=40;break;
    case 'three2': NOSE(2.4,.3);r.fov=38;break;
    case 'vote2': r.pos=P3([3.1,1.7,11],[3.1,1.7,10.7],sp);r.look=V(3.1,1.6,8.2);r.fov=44;break;
    case 'test2': NOSE(2.2,1.0);r.fov=36;break;
    case 'y44b': O(WS,[5,1.8,8],[4.4,1.8,7],[0,1.5,0]);r.fov=44;break;
    case 'game2b': r.pos=P3([2.6,1.7,11.4],[2.65,1.7,11.0],sp);r.look=V(3.1,1.6,8.2);r.fov=44;break;
    case 'orcon2': O(WS,[1,1.8,7.4],[.8,1.8,7],[-1.4,1.4,2.8]);r.fov=44;break;
    case 'museum2': O(MU,[1.6,1.6,3.2],[1.4,1.6,2.8],[-.6,1.25,0]);r.fov=40;break;
  }
  if(B(s.id)==='test')r.roll=Math.sin(t*23)*2.5;
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}

// Narasi → Layar (STANDAR 001)
const SUBJ={
  h1:{say:'rudal',at:subjBox(glide)}, h2:{say:'merpati',at:subjBox(...bayPig)}, y43:{say:'1943',at:subjBox(barn)}, miss:{say:'pintar',at:subjBox(barn)}, miss2:{say:'meleset',at:subjBox(barn)},
  skinner:{say:'skiner',at:subjBox(skin1)}, train:{say:'mematuk',at:subjBox(labPig)}, train2:{say:'target',at:subjBox(shipScreen)}, reward:{say:'biji-bijian',at:subjBox(labPig)},
  nose:{say:'ditaruh',at:subjBox(pel)}, nose2:{say:'pelikan',at:subjBox(pel)}, three:{say:'tiga',at:subjBox(...bayPig)}, three2:{say:'layar',n:2,at:subjBox(...bayPig)},
  name:{say:'proyek',at:subjBox(Y.pm)}, good:{say:'jago',at:subjBox(glide)}, test:{say:'mematuk',n:2,at:subjBox(pel)}, test2:{say:'berguncang',at:subjBox(pel)}, laugh:{say:'jenderal',at:subjBox(gen1,gen2,gen3)},
  y44:{say:'1944',at:subjBox(pel)}, y44b:{say:'dihentikan',at:subjBox(pel)}, orcon:{say:'angkatan',at:subjBox(adm)}, orcon2:{say:'orkon',at:subjBox(adm)}, free:{say:'elektronik',at:subjBox(...flyPig)},
  museum:{say:'merpatinya',at:subjBox(muBomb)}, museum2:{say:'smitsonian',at:subjBox(muBomb)},
};
// QA_OK — ditinjau 6 Des 2026 (contact sheet + frame CAM): temuan qa-clip ini sengaja/positif palsu.
//   PROP/CHAR = kotak-batas grup yang bertumpuk (deret kendaraan, bangunan latar, benda di dalam tenda/ruang, benda parkir di y −200)
//   CAM = kamera di dalam kotak-batas grup besar (interior sengaja: tenda, kabin, terowongan; atau grup latar), frame dicek bersih
//   EDGE = figuran di tepi frame pada shot rapat, bukan subjek
const QA_OK={'*':["PROP hangar@80,0,-6 × pigeon@82,6,1", "PROP pelicanBomb@80,1,0 × Group@80,0,0"],
  laugh:["EDGE char:scholar"],
  reward:["EDGE char:scholar"]};
// LIGHT_FIX — cahaya terbaca per shot (tools/qa-light.mjs --fix): key = lampu lembut dari kamera, exp = pengali eksposur
const LIGHT_FIX={free:{key:2.8,exp:1.2}};
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.whoosh(w);S.wail(w+.3,1.6,.3)}],[A('oleh'),(S,w)=>{S.squawk(w);S.click(w+.2);S.click(w+.35)}],[t_hookEnd-.05,(S,w)=>S.whoosh(w)],[A('1943'),(S,w)=>S.timpani(w)],
  [A('meleset')-.3,(S,w)=>{S.whoosh(w);S.thud(w+.5,1);S.thud(w+.9,.8)}],[A('nyeleneh'),(S,w)=>S.pop(w)],[A('mematuk',1),(S,w)=>{S.click(w);S.click(w+.25);S.click(w+.5)}],[A('biji-bijian'),(S,w)=>{S.beep(w,1400,.1);S.pop(w+.15)}],
  [A('pelican'),(S,w)=>S.clang(w,500,.4)],[A('isinya'),(S,w)=>S.creak(w,.5)],[A('sepakat'),(S,w)=>{S.pop(w);S.pop(w+.15)}],[A('berbelok'),(S,w)=>S.scrape(w,.4)],[A('proyek'),(S,w)=>S.timpani(w)],
  [A('jago'),(S,w)=>S.beep(w,1800,.2)],[A('bising'),(S,w)=>S.static(w,1)],[A('sialnya'),(S,w)=>S.whoosh(w)],[A('tertawa'),(S,w)=>{S.squawk(w);S.squawk(w+.3)}],[A('1944'),(S,w)=>{S.timpani(w);S.thud(w+.5,.8)}],
  [A('bayangkan'),(S,w)=>S.pop(w)],[A('burung'),(S,w)=>S.squawk(w)],[A('orcon'),(S,w)=>S.timpani(w)],[A('dibatalkan'),(S,w)=>{S.whoosh(w);S.squawk(w+.2)}],[A('smithsonian'),(S,w)=>S.beep(w,1100,.2)],[A('karena',2)-.15,(S,w)=>S.whoosh(w)],
  /*explainer-sfx*/...[[A('dua'),(S,w)=>S.beep(w,1200,.4)],[A('tiga',2),(S,w)=>S.beep(w,1200,.4)],[A('sepakat'),(S,w)=>{S.beep(w,1600,.5);S.creak(w+.1,.4)}],[A('bayangkan')+.1,(S,w)=>S.pop(w,.6)],[A('burung'),(S,w)=>{S.click(w,.6);S.click(w+.2,.6);S.click(w+.4,.6);S.squawk(w+.5,.4)}]].filter(e=>e[0]>.3),
];
/* ambience beds per location (camera position → set) */
function ambBeds(t){let p;try{p=rig(t).pos}catch(e){return {wind:.4,birds:.3}}if(!p)return {wind:.4,birds:.3};if(p.y>50)return {wind:.6};const R=[[LB,10,{room:.35,hum:.25}],[WS,12,{room:.3,hum:.2}],[MU,10,{room:.4}]];for(const [c,r,b] of R){const dx=p.x-c.x,dz=p.z-c.z;if(dx*dx+dz*dz<r*r)return b}return {wind:.4,birds:.3}}
function ambience(t){const a=ambience0(t)||{};return{...a,beds:{...ambBeds(t),...(a.beds||{})}}}
function ambience0(t){return{engine:0,strain:0}}
//@@UPDATE
  const bid=B(sid);
  const shS=shotAt(t),ltS=t-shS.t0;
  _pN=0;PUFF.forEach(m=>m.visible=false);flash.visible=false;
  // gliding Pelican (sky shots) — fins wiggle as pigeons steer
  glide.visible=['h1','good'].includes(bid);if(glide.visible){glide.position.copy(SP(t));glide.rotation.set(Math.sin(t*1.7)*.1,0,-.25+Math.sin(t*2.3)*.06)}
  // bomber + misses
  bomber.visible=bid==='miss';BOMBS.forEach(b=>b.visible=false);
  if(bid==='miss'){const k=t-A('bom',1);bomber.position.set(-40+k*16,38,-20);bomber.rotation.set(0,0,0);
    [0,1,2].forEach(i=>{const td=A('bom',1)+.3+i*.45,e=t-td;if(e<0)return;const fall=Math.min(e,1.6);const land=V(TG.x+[14,-18,9][i],0,TG.z+[10,-8,-20][i]);const st=V(-40+(td-A('bom',1))*16,37,-20);
      if(e<1.6){const b=BOMBS[i];b.visible=true;b.position.copy(st.clone().lerp(land,fall/1.6));b.position.y=lerp(37,0,Math.pow(fall/1.6,1.6));b.rotation.z=-1.2*fall/1.6}
      else{const q=e-1.6;if(q<2.5){for(let j=0;j<8;j++){const a=j*.8;puff(land.clone().add(V(Math.cos(a)*q*1.6,.5+q*1.2+j*.15,Math.sin(a)*q*1.6)),1+q*1.4,Math.max(0,.65-q*.25),j%3?'#9a8a6a':'#5a5450')}
        if(q<.3){flash.visible=true;flash.position.copy(land).setY(1);flash.scale.setScalar(3+q*12);flash.material.opacity=1-q*3}}}})}
  // lab: pigeon in box pecks; reward grain; screen target drifts
  labPig.visible=['skinner','train','reward'].includes(bid);if(labPig.visible){labPig.position.set(LB.x+.15,1.0,LB.z-1.55);labPig.rotation.y=Math.PI/2+.5;const pk=Math.max(0,Math.sin(t*9))>.6?1:0;labPig.userData.pose({peck:bid==='skinner'?0:pk*.7,focus:bid!=='reward',look:bid==='reward'?.6:0})}
  shipScreen.position.set(LB.x,1.32,LB.z-2.05);shipScreen.rotation.y=0;redraw(shipScreen,{ox:Math.round(Math.sin(t*1.3)*30)});
  // pigeons in the nose bays
  const bayOn=['h2','three','test','orcon'].includes(bid);pel.userData.open(bayOn?1:0);pel.updateMatrixWorld(true);
  bayPig.forEach((c,i)=>{c.visible=bayOn;if(!bayOn)return;const sl=pel.userData.slots[i].clone().applyMatrix4(pel.matrixWorld);c.position.copy(sl).add(V(0,-.1,0));c.rotation.y=pel.rotation.y;const pk=Math.max(0,Math.sin(t*10+i*2))>.5?.7:0;c.userData.pose({peck:pk,focus:true,cap:bid==='h2'&&i===0?'pilot':null})});
  if(bid==='test'){pel.position.y=1.3+Math.sin(t*31)*.015;ringFx(t,pel.position.clone().add(V(0,1,0)),V(0,1,0),3,1.4,'#ffe2a0',2)}else pel.position.y=1.3;
  // pigeons flying away
  flyPig.forEach((c,i)=>{c.visible=bid==='free';if(!c.visible)return;const k=t-shS.t0;const r=rng(i+7);const a=r()*6.28;c.position.set(WS.x+Math.cos(a)*(1+k*3),1.5+k*(1.5+r()*1.5),WS.z+Math.sin(a)*k*2-2);c.rotation.set(0,Math.atan2(-Math.sin(a)*2,Math.cos(a)*3),.25);c.userData.pose({fly:true,flap:(t*4.5+i*.37)%1})});
  // characters
  [skin1,gen1,gen2,gen3,adm].forEach(c=>c.visible=false);
  const put=(c,x,z,st)=>{c.visible=true;c.position.set(x,0,z);billboardY(c);shadowAt(x,z);if(st)redraw(c,{...st,blink:st.blink??blinkAt(t+x)})};
  if(bid==='skinner'||bid==='reward')put(skin1,LB.x+1.7,LB.z-.2,{expr:bid==='reward'?'grin':'smirk',armR:[1.5,.5],handR:'point',look:-1});
  if(bid==='nose'||bid==='name')put(skin1,WS.x-2,WS.z+1.6,{expr:'grin',armR:[1.6,.4],handR:'point',look:1});
  if(bid==='laugh'){[[gen1,WS.x-1.1,WS.z+2.2],[gen2,WS.x+.2,WS.z+3.0],[gen3,WS.x+1.4,WS.z+2.2]].forEach(([c,x,z],i)=>putKlip(c,'tertawa',-i*.55,x,z,{expr:'grin'},t));   // tertawa terpingkal (klip CozyClay), bukan pose beku
    put(skin1,WS.x-2.2,WS.z+1.4,{expr:'deadpan'})}
  if(bid==='orcon')put(adm,WS.x-1.4,WS.z+2.8,{expr:'smirk',armR:[1.5,.5],handR:'point',look:1});
  // cards
  const show=(card,on,pos,t0,base=1,st)=>{card.visible=on;if(!on)return;card.position.copy(pos);billboardY(card);popCard(card,t,t0,base);if(st)redraw(card,st)};
  const HC=V(3.7,1.9,7.4);
  voteCard.visible=gameCard.visible=false;
  {const vt=bid==='vote',gm=['game1','game2'].includes(bid);PS.visible=vt||gm;if(PS.visible){PS.scale.setScalar(Math.max(.01,backOut(clamp((t-(vt?A('kalau')+.1:A('bayangkan')))/.3))));
     VS.forEach((g,i)=>{g.visible=vt;if(!vt)return;const on=i===0?t>A('dua'):i===2?t>A('tiga',2):false;g.getObjectByName('scr').material.color.set(on?'#3aff7a':'#0c2614');g.getObjectByName('pg').userData.pose({peck:Math.max(0,Math.sin(t*9+i*2)),focus:true})});
     FIN.visible=vt;FIN.rotation.y=smoother(seg(t,A('sepakat'),A('sepakat')+.5))*.6;
     TAB.visible=tabPg.visible=gm;if(gm){tabPg.userData.pose({peck:bid==='game2'?Math.max(0,Math.sin(t*11)):Math.max(0,Math.sin(t*6))*.5,focus:true});TAB.getObjectByName('tgt').scale.setScalar(1+.25*Math.max(0,Math.sin(t*11)))}}
   pop3D(Y.vote,t,A('sepakat'),PS.localToWorld(V(0,1.9,0)).toArray(),.16,-.35,vt);pop3D(Y.tap,t,A('burung'),PS.localToWorld(V(0,1.8,0)).toArray(),.16,-.35,bid==='game2')}
  // Opa
  const showH=HOST_SHOTS.includes(sid);host.visible=showH;hostShadow.visible=showH;
  if(showH){let hp=[2.7,9.0],st={expr:'smirk'};
    if(bid==='vote')st={expr:'grin',armL:[1.5,.1],handL:'point',armR:[.25,.2],handR:'baton',look:-1};
    if(bid==='sial')st={expr:'deadpan',armR:[.25,.2],handR:'baton'};
    if(bid==='game1')st={expr:'smirk',armL:[1.5,.1],handL:'point',armR:[.25,.2],handR:'baton',look:-1};
    if(bid==='game2')st={expr:'shock',armL:[2.4,.4],handL:'open',armR:[.25,.2],handR:'baton',look:-1};
    if(bid==='final1')st={expr:'smirk',armR:[1.4,.5],handR:'open',armL:[.25,.2],handL:'baton'};
    if(bid==='final2')st={expr:'wink',armR:[1.6,1.6],handR:'fist',armL:[.2,.2]};
    const cont=['game2','final2'].includes(bid);const pop=cont?1:backOut((t-shS.t0)/.3);
    host.scale.setScalar(Math.max(.05,pop));host.position.set(hp[0],0,hp[1]);hostShadow.position.set(hp[0]+.12,.08,hp[1]);hostShadow.scale.set(1.1*pop,.42*pop,1);
    const talk=speaking(t)?+(.25+.75*Math.abs(Math.sin(t*15.7))).toFixed(1):0;
    redraw(host,{...st,talk,blink:blinkAt(t+1.7),bob:Math.round(Math.sin(t*3)*3),wind:+(Math.sin(t*1.7)*.8).toFixed(2)});billboardY(host)}
  // 3D text
  pop3D(Y.y43,t,A('1943'),[0,9,-20],2.2,0,bid==='y43');
  pop3D(Y.pel,t,A('pelican'),[WS.x,3.6,WS.z],1.0,0,bid==='nose');
  pop3D(Y.pm,t,A('proyek'),[WS.x,4.4,WS.z],1.1,0,bid==='name');
  pop3D(Y.y44,t,A('1944'),[WS.x,4.6,WS.z],1.6,0,bid==='y44');
  pop3D(Y.orc,t,A('orcon'),[WS.x,3.8,WS.z],1.0,0,bid==='orcon');
