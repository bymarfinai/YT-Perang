// 024 — The "Battle of Los Angeles" (24–25 Feb 1942): 1,400+ AA shells at an enemy that never came.
//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
const NOTXT=()=>{const g=new THREE.Group();g.userData.noFit=1;return g}; /* [uji] teks dibuang demi layar bersih */
CINE={light:{sun:1.4,hemi:.6,fill:.8,el:[12,24],exp:1.1},bloom:{amt:.55,th:.9},grade:{split:.5,warm:.5,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.5,cool:.3},flash:'#ffe2b0',noHookFlash:true};
ENVOPT={particles:'dust',birds:0,wind:1,indoor:[],clouds:false,_cn:12};
TOWN.forEach(o=>o.visible=false);
makeGround({kind:'grass',amp:.8,hill:14,pads:[[0,0,24],[-40,-10,18],[60,-20,40],[-80,0,12]],tufts:700,rocks:30,seed:24});
// ---- downtown + suburbs (x=60) with switchable window lights ----
const CT=V(60,0,-30);
const towers=[[-14,-8,1.1],[-4,-14,1.6],[8,-10,1.2],[18,-16,1],[2,-24,1.3]].map(([dx,dz,s])=>{const b=PK.skyscraper?PK.skyscraper({h:Math.round(28*s),w:7,d:7,style:'deco',seed:Math.round(dx+dz+40),lit:.9}):PK.classicBuilding({w:12});b.position.set(CT.x+dx,0,CT.z+dz);scene.add(b);return b});
const hall=PK.classicBuilding({w:18});hall.position.set(CT.x-2,0,CT.z+4);scene.add(hall);
const subHouses=[...Array(8)].map((_,i)=>{const h=formaActor(['fasad-amerika50','fasad-amerika50b','fasad-amerika50c'][i%3],{seed:240+i,lit:.7,night:1,tint:['#fff4e0','#e4f2ff','#ffe6dc','#f2ffe0'][i%4]});h.position.set(CT.x-24+i*7,0,CT.z+24.5+(i%2)*2);h.rotation.y=Math.PI;h.scale.setScalar(.74);scene.add(h);return h});
const lampsS=[...Array(6)].map((_,i)=>{const l=PK.streetLamp(4.5);l.position.set(CT.x-20+i*8,0,CT.z+16);scene.add(l);return l});
const winG=[];{const r=rng(24);for(let i=0;i<260;i++){const tw=[[-14,-8,1.1],[-4,-14,1.6],[8,-10,1.2],[18,-16,1],[2,-24,1.3]][i%5];winG.push(new THREE.PlaneGeometry(.9,1.1).translate(CT.x+tw[0]-3+r()*6,2+r()*20*tw[2],CT.z+tw[1]+4.2))}
  for(let i=0;i<16;i++)winG.push(new THREE.PlaneGeometry(1,.9).translate(CT.x-24+(i>>1)*7+((i%2)?1.4:-1.4),1.6,CT.z+22+((i>>1)%2)*2-3.6))}
const winM=new THREE.MeshBasicMaterial({color:'#ffd98a'});const wins=mesh(mergeGeos(winG),winM,false,false);wins.userData.noclip=1;scene.add(wins);
// ---- AA battery in a park (x=-40) ----
const AB=V(-40,0,-10);const abFill=new THREE.PointLight('#a8b8ff',140,40,1.2);abFill.position.set(AB.x+2,5,AB.z+12);scene.add(abFill);const abFlash=new THREE.PointLight('#ffb35a',0,30,1.4);abFlash.position.set(AB.x+3,4,AB.z+2);scene.add(abFlash);const guns=[[-4,0],[3,-2],[9,1]].map(([dx,dz])=>{const g=PK.aaGun();g.position.set(AB.x+dx,0,AB.z+dz);g.userData.yaw.rotation.y=-.4;scene.add(g);return g});
const sls=[[-8,6],[14,5],[22,-6],[-16,-6]].map(([dx,dz],i)=>{const l=PK.searchlight();l.position.set(AB.x+dx,0,AB.z+dz);l.userData.beam.scale.set(1,70,1);scene.add(l);return l});
{const sb=[];for(let i=0;i<26;i++){const a=i/26*Math.PI*2;sb.push(new THREE.SphereGeometry(.45,8,6).scale(1,.5,.7).translate(AB.x+Math.cos(a)*3.2-4,.25,AB.z+Math.sin(a)*3.2))}{const m=mesh(mergeGeos(sb),new THREE.MeshStandardMaterial({color:'#a89470',roughness:.95}));m.userData.noclip=1;scene.add(m)}}
sls.push(...[[-22,8],[22,6],[2,-36]].map(([dx,dz],i)=>{const l=PK.searchlight();l.position.set(CT.x+dx,0,CT.z+dz);l.userData.beam.scale.set(1,70,1);scene.add(l);return l}));
sls.forEach(l=>l.userData.beam.material.opacity=.09);
const rvan=PK.radarVan();rvan.position.set(AB.x+16,0,AB.z+12);rvan.rotation.y=-.6;scene.add(rvan);
const siren=PK.sirenPole();siren.position.set(CT.x-30,0,CT.z+14);scene.add(siren);
// ---- California coast + refinery + submarine (SY=-200) ----
const SY=-200,SE=V(0,SY,0);const sea=makeSea({pos:SE,color:'#2e5068'});
{const sh=mesh(new THREE.PlaneGeometry(220,60).rotateX(-Math.PI/2),M(rep(TX.sand,30,8),'#bfae86'),false,true);sh.position.set(SE.x,SE.y+.4,SE.z-60);scene.add(sh)}
const tanks=[0,1,2,3].map(i=>{const f=PK.fuelTank();f.scale.setScalar(2.2);f.position.set(SE.x-26+i*18,SE.y+.4,SE.z-46-(i%2)*9);scene.add(f);return f});
const usub=PK.submarine({hull:'#2e3236'});usub.position.set(SE.x+6,SE.y+.1,SE.z+14);usub.rotation.y=.2;scene.add(usub);
// ---- press room (podium) at x=-80 ----
const PR=V(-80,0,0);makeRoom({pos:PR,w:12,d:10,h:4.4,wall:'#c9c2ae',wains:'#4a4036',floor:'#5e4a3a',kit:'mr-024-0'});
const pod=mesh(new THREE.BoxGeometry(1,1.2,.6),new THREE.MeshStandardMaterial({color:'#5a3a26'}));pod.position.set(PR.x,.6,PR.z-2);scene.add(pod);
const knox=char3D('suit',1.85);scene.add(knox);const press=[char3D('reporter',1.8),char3D('photog',1.8),char3D('reporter',1.78)];press.forEach(c=>scene.add(c));
const crew=[char3D('gi',1.82),char3D('gi',1.8),char3D('officer',1.84)];crew.forEach(c=>scene.add(c));const civ=[char3D('lady',1.7),char3D('farmer',1.8),char3D('tourist',1.78)];civ.forEach(c=>scene.add(c));
const FX=fxPool(90);
// ---- cards ----
const radarCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const malingCard=new THREE.Group(); /* [uji] kartu tak terpakai */
const paperCard=new THREE.Group(); /* [uji] kartu tak terpakai */
Object.assign(Y,{y42:makeYear('FEBRUARI 1942'),n14:makeYear('1.400+ PELURU'),zero:makeYear('0 PESAWAT MUSUH'),fake:makeYear('"ALARM PALSU"'),blip:NOTXT(),mal:NOTXT(),ufo:NOTXT()});
makeMist([{c:V(60,0,-120),r:[220,50],n:22,s:[30,60],y:[1,7],op:.28},{c:V(20,0,-60),r:[320,280],n:22,s:[60,120],y:[70,110],op:.4,drift:3}],{seed:24});
// ---- radar console beside the van: a real CRT scope (green PPI, rotating sweep, one blip out at sea) ----
const rcC=document.createElement('canvas');rcC.width=rcC.height=256;const rcG=rcC.getContext('2d'),rcT=new THREE.CanvasTexture(rcC);rcT.colorSpace=THREE.SRGBColorSpace;
function drawScope(a,blip){const g=rcG;g.fillStyle='#03140a';g.fillRect(0,0,256,256);g.strokeStyle='rgba(80,220,140,.35)';g.lineWidth=2;[40,80,118].forEach(r=>{g.beginPath();g.arc(128,128,r,0,7);g.stroke()});g.beginPath();g.moveTo(128,8);g.lineTo(128,248);g.moveTo(8,128);g.lineTo(248,128);g.stroke();
  const gr=g.createConicGradient?g.createConicGradient(a-1.2,128,128):null;if(gr){gr.addColorStop(0,'rgba(90,255,150,0)');gr.addColorStop(.19,'rgba(90,255,150,.45)');gr.addColorStop(.2,'rgba(90,255,150,0)');g.fillStyle=gr;g.beginPath();g.arc(128,128,120,0,7);g.fill()}
  g.strokeStyle='#8affb8';g.lineWidth=3;g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.cos(a)*120,128+Math.sin(a)*120);g.stroke();if(blip>0){g.fillStyle=`rgba(255,240,120,${blip})`;g.beginPath();g.arc(176,70,9,0,7);g.fill()}rcT.needsUpdate=true}
const rcon=new THREE.Group();{const bm=new THREE.MeshStandardMaterial({color:'#3a4038',roughness:.6});rcon.add(mesh(new THREE.BoxGeometry(.8,1.0,.6).translate(0,.5,0),bm));rcon.add(mesh(new THREE.BoxGeometry(.7,.55,.1).translate(0,1.25,-.15).rotateX(-.25),bm));
 const scr=new THREE.Mesh(new THREE.CircleGeometry(.22,40),new THREE.MeshBasicMaterial({map:rcT,toneMapped:false}));scr.position.set(0,1.3,-.07);scr.rotation.x=-.25;rcon.add(scr);rcon.userData.scr=scr;
 const gl=new THREE.PointLight('#5dff9a',3,3,1.6);gl.position.set(0,1.3,.3);rcon.add(gl)}
rcon.position.set(AB.x+14.2,0,AB.z+15.2);rcon.rotation.y=-.6+Math.PI;scene.add(rcon);
// ---- 'maling!' acted out in the real suburb: residents bang the street-lamp poles ----
const WG=['farmer','suit','tourist','lady','scholar','engineer','reporter','lady'].map(k=>{const c=char3D(k,1.78);scene.add(c);c.visible=false;return c});
const bang=[0,1,2,3,4,5].map(()=>{const m=mesh(new THREE.TorusGeometry(.35,.03,6,24),new THREE.MeshBasicMaterial({color:'#ffd21f',transparent:true,toneMapped:false,depthWrite:false}),false,false);m.layers.set(L_FX);scene.add(m);m.visible=false;return m});
// ---- 'teori UFO': all searchlights converge on one glowing spot ----
const UFO=V(CT.x+2,46,CT.z-6);const ufoGlow=new THREE.Sprite(new THREE.SpriteMaterial({map:softT(),color:'#fff2c8',transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false}));ufoGlow.scale.setScalar(9);ufoGlow.position.copy(UFO);ufoGlow.layers.set(L_FX);scene.add(ufoGlow);ufoGlow.visible=false;
const uBeams=[...Array(6)].map(()=>{const m=mesh(new THREE.CylinderGeometry(.3,2.2,1,16,1,true).translate(0,.5,0),new THREE.MeshBasicMaterial({color:'#dfe8ff',transparent:true,opacity:.12,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}),false,false);m.layers.set(L_FX);scene.add(m);m.visible=false;return m});
//@@STORY
MUSIC_MODE='eerie';PRESET_B='night';
const PROPER=new Set(['februari','pearl','harbor','amerika','jepang','california','los','angeles','menteri','angkatan','laut','ufo']);
const FIX={'perl':'Pearl','enjeles':'Angeles','enjeles.':'Angeles.','kalifornia':'California','kalifornia.':'California.','yu':'U','ef':'F'};
const t_hookEnd=A('februari');
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "Lebih dari seribu peluru antipesawat" → 'seribu' = crew | flash-forward | - |  | crew | 0.67s
// sky | "ditembakkan ke langit" → 'langit' = SKY(-6,40,-30) | cerita | - | O(AB,[2,1.5,10],[1.5,1.4,9],[-6,40,-30]) fov56 | SKY(-6,40,-30) | 2.94s
// h2 | "kota ini... ke" → 'kota' = CB | cerita | siren,flak |  | CB | 3.33s
// h3 | "musuh yang tidak pernah ada." → Opa | opa | pop |  | Opa | -
// y42 | "Februari 1942," → '1942' = Y.y42 | cerita | timpani,eerie | O(CT,[-6,10,64],[-2,12,56],[0,10,-10]) fov50 | Y.y42 | 7.25s
// y42b | "tiga bulan setelah Pearl Harbor." → 'pearl' = CB | glide | boom | O(CT,[-12,2,36],[-11,2.2,33],[0,8,0]) fov48 | CB | 9.79s
// tense | "Amerika sedang tegang." → 'tegang' = civ | cerita | heartbeat | O(CT,[-6,2.2,40],[-5,2.2,37],[-6,2.4,29]) fov44 | civ | 11.73s
// sub | "Dua hari sebelumnya, kapal selam Jepang" → 'selam' = usub | cerita | waves | O(usub.position,[-20,4,22],[-14,3.6,18],[-2,2,-1 fov46 | usub | 14.14s
// sub2 | "sempat menembaki kilang minyak di" → 'kilang' = tanks | glide | bigGun,whistle,boom | O(V(SE.x,SE.y,SE.z-46),[-10,6,30],[-8,5.6,26],[0 fov48 | tanks | 15.84s
// sub3 | "pantai California." → 'california' = tanks | cerita | - | O(V(SE.x,SE.y,SE.z-20),[30,8,40],[26,7,36],[0,0, fov52 | tanks | 17.25s
// radarA | "Lalu dini hari tanggal dua puluh lima," → 'dini' = rvan | cerita | ping,beep | O(rvan.position,[6,2.2,8],[5,2.2,7],[0,1.6,0]) fov44 | rvan | 18.50s
// radar | "radar menangkap sesuatu di laut." → 'sesuatu' = rcon | cerita | beep | WorldPosition(V(0,0,0)),dir=V(-Math.sin(-.6),0,… fov40 | rcon | 21.53s
// siren | "Sirene meraung." → 'sirene' = siren | cerita | siren | O(siren.position,[3,4,8],[2.4,4.6,6.6],[0,6.6,0] fov42 | siren | 22.86s
// black | "Seluruh Los Angeles dipadamkan." → 'dipadamkan' = CB | cerita | click | O(CT,[-10,6,48],[-8,6.4,44],[0,8,-8]) fov48 | CB | 25.20s
// search | "Lampu sorot menyapu langit." → 'sorot' = CB | cerita | clang,hum | O(CT,[-30,3,60],[-24,4,52],[0,16,-10]) fov50 | CB | 26.49s
// fire1 | "Pukul tiga lewat, meriam pertama menyalak..." → 'meriam' = crew | cerita | bigGun | O(AB,[-1,1.6,13],[0,1.5,11.5],[3,5,-6]) fov44 | crew | 29.21s
// fire2 | "lalu yang lain ikut." → 'lain' = ABX | cerita | flak |  | ABX | 31.77s
// illusion | "Ledakan peluru di udara, tertangkap lampu sor…" → 'ledakan' = SKY(4,40,-30) | cerita | flak | O(AB,[2,1.5,10],[1,1.4,9],[4,40,-30]) fov56 | SKY(4,40,-30) | 32.73s
// illusion2 | "disangka pesawat musuh." → 'pesawat' = SKY(10,36,-30) | glide | - | O(AB,[-10,2,14],[-9,2,12.5],[10,36,-30]) fov56 | SKY(10,36,-30) | 36.23s
// more | "Makin banyak yang ditembak," → 'banyak' = ABX | cerita | flak | O(AB,[18,2,22],[10,3,26],[0,8,-10]) fov52 | ABX | 37.74s
// more2 | "makin banyak pesawat yang terlihat." → 'pesawat' = ABX | glide | - | O(AB,[-6,1.8,18],[-4,2,15],[4,10,-10]) fov50 | ABX | 39.84s
// count | "Sekitar satu jam," → 'jam' = CB | cerita | - | O(CT,[-36,8,70],[-30,9,64],[-4,20,-10]) fov54 | CB | 42.20s
// count2 | "lebih dari seribu empat ratus peluru" → 'peluru' = Y.n14 | glide | - | O(CT,[-36,8,70],[-30,9,64],[-4,20,-10]) fov54 | Y.n14 | 44.38s
// count3 | "dimuntahkan." → 'dimuntahkan' = ABX | cerita | thud |  | ABX | 44.78s
// luck | "Untungnya, tidak ada satu bom pun yang jatuh." → Opa | opa | pop |  | Opa | -
// sial | "Sialnya... tidak ada satu pun" → 'satu' = Y.zero | cerita | wind | O(CT,[-7,1.6,44],[-6,1.7,40],[-6,9,-10]) fov52 | Y.zero | 50.59s
// sial2 | "pesawat musuh yang ditemukan," → 'ditemukan' = CB | cerita | - | O(CT,[20,2,40],[16,2.4,36],[-6,30,-20]) fov54 | CB | 52.27s
// sial3 | "dan beberapa warga tewas dalam" → 'warga' = civ | glide | - | O(CT,[-7,1.6,44],[-6,1.7,40],[-6,9,-10]) fov52 | civ | 53.71s
// sial4 | "kekacauan malam itu." → 'kekacauan' = civ | cerita | - | O(CT,[-14,3,40],[-12,3,37],[-6,2,30]) fov48 | civ | 54.77s
// press | "Menteri Angkatan Laut menyebutnya alarm palsu." → 'menteri' = knox | cerita | crowd,shutter,stamp | O(PR,[1.2,1.2,4.4],[.9,1.25,3.8],[0,1.7,-2]) fov48 | knox | 56.28s
// game1 | "Bayangkan satu kompleks heboh karena satu ora…" → Opa | opa | pop | O(CT,[-20,3.4,11.5],[-17,3.2,12],[-6,1.6,19]) fov48 | Opa | -
// game1b | "teriak maling..." → Opa | opa · glide | squawk | O(CT,[-10,2.4,16],[-9,2.4,15.5],[-6,1.6,20.5]) fov44 | Opa | -
// game2 | "lalu semua orang ikut memukul tiang listrik." → Opa | opa | clang | O(CT,[26,4,11],[21,3.6,11.5],[0,1.6,17.5]) fov48 | Opa | -
// ufo | "Sampai sekarang, kisah ini jadi bahan favorit" → Opa | opa | - | OL([1.6,.7,3.8]) fov66 | Opa | -
// ufo2 | "teori UFO." → Opa | opa · glide | eerie,zap,whoosh | OL([1.9,.8,4.4]) fov50 | Opa | -
// final1 | "Karena kadang, musuh paling berbahaya..." → Opa | opa | - |  | Opa | -
// final2 | "adalah rasa panik." → Opa | opa | heartbeat | B(s.id)] | Opa | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[[0,'h1'],[A('ditembakkan'),'sky'],[A('kota'),'h2'],[A('musuh',1),'h3'],
  [A('februari'),'y42'],[A('tiga',1),'y42b'],[A('amerika'),'tense'],[A('dua',1),'sub'],[A('sempat'),'sub2'],[A('pantai'),'sub3'],[A('lalu',1),'radarA'],[A('radar'),'radar'],[A('sirene'),'siren'],[A('seluruh'),'black'],[A('lampu',1),'search'],
  [A('pukul'),'fire1'],[A('lalu',2),'fire2'],[A('ledakan'),'illusion'],[A('disangka'),'illusion2'],[A('makin'),'more'],[A('makin',2),'more2'],[A('sekitar'),'count'],[A('lebih',2),'count2'],[A('dimuntahkan'),'count3'],
  [A('untungnya'),'luck'],[A('sialnya'),'sial'],[A('pesawat',3),'sial2'],[A('dan'),'sial3'],[A('kekacauan'),'sial4'],[A('menteri'),'press'],[A('bayangkan'),'game1'],[A('teriak'),'game1b'],[A('lalu',3),'game2'],[A('sampai'),'ufo'],[A('teori'),'ufo2'],[A('karena',2),'final1'],[A('adalah'),'final2'],[END+5,'end']];
// [924] sub-shot → set asal
const BASE={sky:'illusion',y42b:'y42',sub2:'sub',sub3:'sub',radarA:'radar',illusion2:'illusion',more2:'more',count2:'count',count3:'fire2',sial2:'search',sial3:'sial',sial4:'black',game1b:'game1',ufo2:'ufo'},B=id=>BASE[id]||id;
const HOST_SHOTS=['h3','luck','game1','game1b','game2','ufo','ufo2','final1','final2'];
const FLASH_FWD=['h1']; // hook = klimaks: meriam antipesawat menembaki langit kosong
const GLIDE={y42b:.7,sub2:.8,illusion2:.7,more2:.7,count2:.7,sial3:.6,game1b:.6,ufo2:.6};
CAP_HIDE.push([A('februari'),A('1942',1,true)],[A('lebih',2),A('peluru',3,true)],[A('alarm'),A('palsu',1,true)]);
const DIPS=[[A('februari'),'#0b0d14',.25],[A('seluruh'),'#000000',.3],[A('sialnya'),'#000000',.25],[A('bayangkan'),'#0b0d14',.25]];
const FLASHES=[[A('pukul')+.5,.12,.3],[A('menyalak'),.12,.32]];
const IMPACTS=[[.05,.06],[.6,.05],[1.2,.05],[A('pearl'),.04],[A('minyak'),.05],[A('menyalak'),.08],[A('ikut'),.06],[A('dimuntahkan'),.07],[A('palsu'),.05]];
const NIGHT=['h1','h2','radar','siren','black','search','fire1','fire2','illusion','more','count','tense'];
// Opa on the blacked-out suburb street (houses + searchlight sky behind him)
const OP=V(CT.x-1,0,CT.z+18.6);
const HS={h3:{c:[3.0,1.5,-6.4],c1:[2.7,1.5,-5.8],l:[-1.4,2.5,6],fov:44,roll:3},luck:{c:[-3.2,1.6,-6.2],c1:[-2.9,1.6,-5.6],l:[1.5,2.5,6],fov:44,roll:-3},
  final1:{c:[2.6,1.65,-6.4],c1:[2.3,1.7,-5.8],l:[-1.2,2.5,6],fov:42,roll:2},final2:{c:[.9,1.85,-3.2],c1:[.8,1.85,-2.7],l:[-.1,1.95,0],fov:36,roll:0}};
const OL=a=>V(OP.x+a[0],a[1],OP.z+a[2]);
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'night',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};
  switch(B(s.id)){
    case 'h1': case 'fire1': O(AB,[-1,1.6,13],[0,1.5,11.5],[3,5,-6]);r.fov=44;r.creep=0;r.roll=B(s.id)==='h1'?-5+lt*3:0;break;
    case 'h2': case 'search': O(CT,[-30,3,60],[-24,4,52],[0,16,-10]);r.fov=50;r.creep=0;break;
    case 'y42': O(CT,[-6,10,64],[-2,12,56],[0,10,-10]);r.fov=50;r.creep=0;break;
    case 'tense': O(CT,[-6,2.2,40],[-5,2.2,37],[-6,2.4,29]);r.fov=44;break;
    case 'sub': O(usub.position,[-20,4,22],[-14,3.6,18],[-2,2,-16]);r.pb='dusk';r.fov=46;r.creep=0;break;
    case 'radar': {const sc=rcon.userData.scr.getWorldPosition(V(0,0,0)),dir=V(-Math.sin(-.6),0,-Math.cos(-.6));r.pos=sc.clone().add(dir.clone().multiplyScalar(lerp(1.5,1.0,sp))).add(V(.35,.35,0));r.look=sc.clone();r.fov=40;r.fill=1.6;r.roll=3;r.focus=sc;r.fstop=2.8;r.creep=0}break;   /* over the operator's shoulder onto the real scope */
    case 'siren': O(siren.position,[3,4,8],[2.4,4.6,6.6],[0,6.6,0]);r.fov=42;r.creep=0;break;
    case 'black': O(CT,[-10,6,48],[-8,6.4,44],[0,8,-8]);r.fov=48;r.creep=0;break;
    case 'fire2': case 'more': O(AB,[18,2,22],[10,3,26],[0,8,-10]);r.fov=52;r.creep=0;break;
    case 'illusion': O(AB,[2,1.5,10],[1,1.4,9],[4,40,-30]);r.fov=56;r.creep=0;break;
    case 'count': O(CT,[-36,8,70],[-30,9,64],[-4,20,-10]);r.fov=54;r.creep=0;break;
    case 'sial': O(CT,[-7,1.6,44],[-6,1.7,40],[-6,9,-10]);r.pb='night';r.fill=1.7;r.fov=52;r.roll=-3;r.creep=0;break;
    case 'press': O(PR,[1.2,1.2,4.4],[.9,1.25,3.8],[0,1.7,-2]);r.preset=.5;r.pb='golden';r.fill=1.5;r.fov=48;r.focus=V(PR.x+.2,1.6,PR.z-2.7);r.fstop=2;break;
    case 'h3': case 'luck': case 'final1': case 'final2': {const h=HS[B(s.id)];r.pos=P3(OL(h.c).toArray(),OL(h.c1).toArray(),sp);r.look=OL(h.l);r.fov=h.fov;r.roll=h.roll;r.pb='night';r.fill=1.6;r.creep=.0012;r.focus=OP.clone().add(V(0,1.6,0));r.fstop=2.2}break;
    case 'game1': O(CT,[-20,3.4,11.5],[-17,3.2,12],[-6,1.6,19]);r.pb='night';r.fill=1.6;r.fov=48;r.creep=0;r.noBokeh=1;break;   /* the street, residents at the lamp poles */
    case 'game2': O(CT,[26,4,11],[21,3.6,11.5],[0,1.6,17.5]);r.pb='night';r.fill=1.6;r.fov=48;r.creep=0;r.noBokeh=1;break;
    case 'ufo': {r.pb='night';r.pos=OL([1.6,.7,3.8]);r.look=OP.clone().add(V(-.4,7.3,-9));r.fov=66;r.fill=1.6;r.roll=-3;r.creep=0;r.noBokeh=1}break;
    default: hostCam(r,O,['game1','game2','ufo'].includes(s.id));r.pb='dusk';
  }
  switch(s.id){ // [924] sudut kamera sub-shot
    case 'sky': O(AB,[2,1.5,10],[1.5,1.4,9],[-6,40,-30]);r.fov=56;break;
    case 'y42b': O(CT,[-12,2,36],[-11,2.2,33],[0,8,0]);r.fov=48;break;
    case 'sub2': O(V(SE.x,SE.y,SE.z-46),[-10,6,30],[-8,5.6,26],[0,3,0]);r.fov=48;break;
    case 'sub3': O(V(SE.x,SE.y,SE.z-20),[30,8,40],[26,7,36],[0,0,-10]);r.fov=52;break;
    case 'radarA': O(rvan.position,[6,2.2,8],[5,2.2,7],[0,1.6,0]);r.fov=44;r.focus=null;break;
    case 'illusion2': O(AB,[-10,2,14],[-9,2,12.5],[10,36,-30]);r.fov=56;break;
    case 'more2': O(AB,[-6,1.8,18],[-4,2,15],[4,10,-10]);r.fov=50;break;
    case 'count': O(CT,[10,3,40],[8,3.2,36],[0,14,-10]);r.fov=52;break;
    case 'sial': O(CT,[-6,4,40],[-5,4.4,37],[-6,12,-10]);r.fov=52;break;
    case 'sial2': O(CT,[20,2,40],[16,2.4,36],[-6,30,-20]);r.fov=54;break;
    case 'sial4': O(CT,[-14,3,40],[-12,3,37],[-6,2,30]);r.fov=48;break;
    case 'game1b': O(CT,[-10,2.4,16],[-9,2.4,15.5],[-6,1.6,20.5]);r.fov=44;break;
    case 'ufo2': r.pos=OL([1.9,.8,4.4]);r.look=OP.clone().add(V(-.4,11,-9));r.fov=50;break;
  }
  if(r.pb==='night'&&!(r.fill>1))r.fill=1.8;r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}

// Narasi → Layar (STANDAR 001)
const CB=()=>[[CT.x-14,0,CT.z-14],[CT.x+10,24,CT.z+8]],ABX=()=>[[AB.x-8,0,AB.z-6],[AB.x+22,4,AB.z+6]],SKY=(x,y,z,d=10)=>()=>[[AB.x+x-d,y-d,AB.z+z-d],[AB.x+x+d,y+d,AB.z+z+d]];
const SUBJ={
  h1:{say:'seribu',at:subjBox(...crew)}, sky:{say:'langit',at:SKY(-6,40,-30)}, h2:{say:'kota',at:CB}, y42:{say:'1942',at:subjBox(Y.y42)}, y42b:{say:'pearl',at:CB}, tense:{say:'tegang',at:subjBox(...civ)},
  sub:{say:'selam',at:subjBox(usub)}, sub2:{say:'kilang',at:subjBox(...tanks)}, sub3:{say:'california',at:subjBox(...tanks)}, radarA:{say:'dini',at:subjBox(rvan)}, radar:{say:'sesuatu',at:subjBox(rcon)},
  siren:{say:'sirene',at:subjBox(siren)}, black:{say:'dipadamkan',at:CB}, search:{say:'sorot',at:CB}, fire1:{say:'meriam',at:subjBox(...crew)}, fire2:{say:'lain',at:ABX},
  illusion:{say:'ledakan',at:SKY(4,40,-30)}, illusion2:{say:'pesawat',at:SKY(10,36,-30)}, more:{say:'banyak',at:ABX}, more2:{say:'pesawat',n:2,at:ABX},
  count:{say:'jam',at:CB}, count2:{say:'peluru',n:3,at:subjBox(Y.n14)}, count3:{say:'dimuntahkan',at:ABX}, sial:{say:'satu',n:3,at:subjBox(Y.zero)}, sial2:{say:'ditemukan',at:CB},
  sial3:{say:'warga',at:subjBox(...civ)}, sial4:{say:'kekacauan',at:subjBox(...civ)}, press:{say:'menteri',at:subjBox(knox)},
};
// QA_OK — ditinjau 6 Des 2026 (contact sheet + frame CAM): temuan qa-clip ini sengaja/positif palsu.
//   PROP/CHAR = kotak-batas grup yang bertumpuk (deret kendaraan, bangunan latar, benda di dalam tenda/ruang, benda parkir di y −200)
//   CAM = kamera di dalam kotak-batas grup besar (interior sengaja: tenda, kabin, terowongan; atau grup latar), frame dicek bersih
//   EDGE = figuran di tepi frame pada shot rapat, bukan subjek
const QA_OK={'*':["CHAR char:tourist menembus Group@57,0,-4"],
  sial:["EDGE char:lady"]};
// LIGHT_FIX — cahaya terbaca per shot (tools/qa-light.mjs --fix): key = lampu lembut dari kamera, exp = pengali eksposur
const LIGHT_FIX={sial3:{key:0.8,exp:1},tense:{key:0.8,exp:1}};
//@@SFX
const FIRE=[[0,0],[.6,1],[1.2,2],[1.8,0],[2.4,1]];
const SFX_EVENTS=[
  ...FIRE.map(([d,i])=>[d,(S,w)=>{S.flak(w,1,(i-1)*.5);S.flak(w+.7,.6,.3)}]),[A('kota'),(S,w)=>{S.siren(w-.3,3,.6);S.flak(w+.5,.6)}],[A('musuh',1),(S,w)=>S.pop(w+.2)],
  [A('februari'),(S,w)=>{S.timpani(w);S.eerie(w,2,.5)}],[A('pearl'),(S,w)=>S.boom(w,.5,1)],[A('tegang'),(S,w)=>S.heartbeat(w,2,.6)],
  [A('dua',1),(S,w)=>{S.waves(w,3,.6)}],[A('menembaki'),(S,w)=>{S.bigGun(w,.5);S.whistle(w+.3,1.2,.6)}],[A('minyak'),(S,w)=>S.boom(w,.7,.3)],
  [A('lalu',1),(S,w)=>{S.ping(w);S.beep(w+.8,900,.6)}],[A('sesuatu'),(S,w)=>S.beep(w,1200,.7)],[A('sirene'),(S,w)=>S.siren(w,3.6,1)],[A('seluruh'),(S,w)=>{S.click(w);S.click(w+.25);S.click(w+.5)}],
  [A('lampu',1),(S,w)=>{S.clang(w,200,.2);S.hum(w,2.4,.6)}],[A('menyalak'),(S,w)=>S.bigGun(w,.6)],[A('ikut'),(S,w)=>{for(let i=0;i<8;i++)S.flak(w+i*.32,.7,((i%3)-1)*.6)}],
  [A('ledakan'),(S,w)=>{for(let i=0;i<6;i++)S.flak(w+i*.45,.5,((i%3)-1)*.6)}],[A('makin'),(S,w)=>{for(let i=0;i<10;i++)S.flak(w+i*.28,.6,((i%3)-1)*.6)}],[A('dimuntahkan'),(S,w)=>S.thud(w,1)],
  [A('untungnya'),(S,w)=>S.pop(w)],[A('sialnya'),(S,w)=>{S.wind(w,3,.5)}],[A('menteri'),(S,w)=>{S.crowd(w,2,.5);S.shutter(w+.6);S.shutter(w+1.3)}],[A('palsu'),(S,w)=>S.stamp(w)],
  [A('bayangkan'),(S,w)=>S.pop(w)],[A('maling'),(S,w)=>S.squawk(w,.6)],[A('memukul'),(S,w)=>{for(let i=0;i<6;i++)S.clang(w+i*.18,900+i*40,.3)}],[A('teori'),(S,w)=>{S.eerie(w,2,.7);S.zap(w+.2)}],
  [A('karena',2)-.15,(S,w)=>S.whoosh(w)],[A('panik'),(S,w)=>S.heartbeat(w,2,.5)],
];
function ambience(t){const s=shotAt(t).id;const battle=['h1','h2','fire1','fire2','illusion','more','count'].includes(s);
  return{engine:0,strain:0,beds:{city:['y42','tense','black','search','h2','count','sial'].includes(s)?.45:0,night:NIGHT.includes(s)&&!battle?.45:0,flakfar:battle?.9:0,wind:.15,sea:s==='sub'?.6:0,gulls:s==='sub'?.4:0,crowd:s==='press'?.3:0,room:s==='press'?.3:0,hum:s==='radar'?.4:0}}}
//@@UPDATE
  const bid=B(sid);
  const shS=shotAt(t),ltS=t-shS.t0;FX.reset();
  sea.visible=bid==='sub';if(sea.visible)sea.userData.waves(t,.5);usub.visible=bid==='sub';
  // blackout: windows lit before 'seluruh'
  const lit=['y42','tense'].includes(bid)||(bid==='black'&&t<A('dipadamkan'));wins.visible=lit;
  // searchlights sweep in all night battle shots
  const swing=['h1','h2','search','fire1','fire2','illusion','more','count'].includes(bid);
  sls.forEach((l,i)=>{l.visible=swing||bid==='black';l.userData.beam.visible=swing;l.userData.fork.rotation.y=Math.sin(t*.35+i*1.7)*.7+i;l.userData.head.rotation.z=1.0+Math.sin(t*.5+i)*.25});
  // guns recoil + flak bursts (bright puffs in the beams)
  const firing=['h1','fire1','fire2','illusion','more','count','h2'].includes(bid)&&(bid!=='fire1'||t>A('menyalak')-.1);
  abFlash.intensity=0;guns.forEach((g,i)=>{g.userData.barrel.rotation.z=.95+Math.sin(i)*.1;const ph=(t*1.6+i*.33)%1;if(firing&&ph<.12)abFlash.intensity+=260*(1-ph/.12);g.userData.barrel.position.x=firing&&ph<.15?-.25:0;
    if(firing&&ph<.12){const m=g.userData.barrel.localToWorld(g.userData.muzzle.clone());FX.puff(m,.6,.9,'#ffd27a','#ff9a2a')}});
  if(firing){const n=bid==='more'?28:(bid==='count'?24:14);for(let j=0;j<n;j++){const q=(t*.7+j/n)%1;const a=j*2.39;const C0=['h2','count'].includes(bid)?V(CT.x,28,CT.z-8):V(AB.x+5,16,AB.z-18);const c=C0.clone().add(V(Math.cos(a)*16,((j*37)%16)-6,Math.sin(a)*10));FX.puff(c,2+q*3.4,(1-q)*.9,q<.15?'#ffcf7a':'#5a5450',q<.15?'#ff7a1a':null)}}
  // coast: deck gun flashes + refinery hit
  if(bid==='sub'){const k=(t*1.2)%1;if(k<.12)FX.puff(usub.position.clone().add(V(4,3,0)),.8,.9,'#ffd27a','#ff9a2a');const T0=A('minyak');if(t>T0)for(let j=0;j<12;j++){const q=((t-T0)*.5+j/12)%1;FX.puff(tanks[1].position.clone().add(V(Math.sin(j)*2,4+q*10,Math.cos(j)*2)),1.4+q*3,.6*(1-q),j%3?'#2a2624':'#ff8a2a',j%3?null:'#a03a00')}}
  // people
  [knox,...press,...crew,...civ].forEach(c=>c.visible=false);
  if(['h1','fire1'].includes(bid)){crew.forEach((c,i)=>putC(c,AB.x-6+i*3.2,AB.z+3.5,{expr:i===2?'angry':'shock',armR:[2.6,1.6],handR:i===2?'point':'fist',look:1},t))}
  if(bid==='tense'||bid==='black'){civ.forEach((c,i)=>putC(c,CT.x-8.4+i*1.6,CT.z+31.2,{expr:bid==='black'?'shock':'worried',armL:[2.4,.4],handL:'open',look:i%2?1:-1},t))}
  if(bid==='radar'){putC(crew[2],rvan.position.x+2.6,rvan.position.z+2,{expr:'shock',armR:[1.6,.4],handR:'point',look:-1},t)}
  if(bid==='sial'){civ.forEach((c,i)=>putC(c,CT.x-9+i*2.2,CT.z+29.4,{expr:'sad',look:i%2?1:-1},t))}
  if(bid==='press'){putC(knox,PR.x+.2,PR.z-2.7,{expr:'deadpan',talk:speaking(t)?1:0,armR:[1.4,.4],handR:'open'},t);press.forEach((c,i)=>putC(c,PR.x+[-2.2,2.4,-1.3][i],PR.z+[.4,.6,1.7][i],{expr:'focus',armR:[1.6,.6],handR:'fist',look:i<1?1:-1},t))}
  // cards
  radarCard.visible=malingCard.visible=paperCard.visible=false;
  if(bid==='radar'){drawScope((t*2.4)%6.283,clamp((t-A('menangkap'))/.3));const p=rcon.userData.scr.getWorldPosition(V(0,0,0));pop3D(Y.blip,t,A('sesuatu'),[p.x,p.y+.42,p.z],.11,0,true)}else Y.blip.visible=false;
  {const on=['game1','game2'].includes(bid),g2=bid==='game2';WG.forEach((c,i)=>{c.visible=on&&(i===0||g2||t>A('maling')+.3);if(!c.visible)return;const L=lampsS[i%6].position;const x=i===0?CT.x-6:L.x+.7,z=i===0?CT.z+20.5:L.z+.9+(i>5?1.2:0);
     const hit=Math.sin(t*14+i*1.3)>0;putC(c,x,z,i===0&&!g2?{expr:'shock',armR:[2.8,1.4],handR:'open',armL:[2.8,1.4],handL:'open',look:1,talk:1}:{expr:'shock',armR:[hit?2.2:1.2,hit?1.6:.6],handR:'fist',look:-1},t)});
   pop3D(Y.mal,t,A('teriak'),[CT.x-6,3.2,CT.z+20.5],.6,0,on&&!g2);
   bang.forEach((m,i)=>{m.visible=on&&g2&&t>A('memukul');if(!m.visible)return;const L=lampsS[i].position,ph=(t*2+i*.3)%1;m.position.set(L.x,1.6,L.z+.1);m.rotation.x=Math.PI/2;m.scale.setScalar(.6+ph*2.4);m.material.opacity=(1-ph)})}
  {const on=bid==='ufo';ufoGlow.visible=on;uBeams.forEach((b,i)=>{b.visible=on;if(!on)return;const l=sls[i%sls.length];const a=l.position.clone().add(V(0,2,0)),d=UFO.clone().sub(a);b.position.copy(a);b.quaternion.setFromUnitVectors(V(0,1,0),d.clone().normalize());b.scale.set(1,d.length(),1)});
   if(on){ufoGlow.material.opacity=.7+.25*Math.sin(t*7);sls.forEach(l=>{l.visible=true;l.userData.beam.visible=false})}pop3D(Y.ufo,t,A('ufo'),[UFO.x,UFO.y-7,UFO.z],2.2,0,on)}
  const ST={h3:'hook',luck:'open',game1:'point',game2:'shock',ufo:'point',final1:'stern',final2:'wink'};
  {const h=HS[bid];const hp=h||bid==='ufo'?[OP.x,OP.z,0]:null;hostDo(t,shS,!!hp,bid==='ufo'?{expr:'smirk',armR:[2.8,1.7],handR:'point',armL:[.25,.2],handL:'baton',look:1}:(ST[bid]||'point'),['final2'].includes(bid),hp||undefined)}
  // 3D text
  pop3D(Y.y42,t,A('februari'),[CT.x,30,CT.z-6],7,0,bid==='y42');
  pop3D(Y.n14,t,A('lebih',2),[CT.x-4,36,CT.z-10],8,0,bid==='count');
  pop3D(Y.zero,t,A('satu',3),[CT.x-6,12,CT.z+6],5,0,bid==='sial');
  pop3D(Y.fake,t,A('alarm'),[PR.x,3.3,PR.z-3],1.2,0,bid==='press');
