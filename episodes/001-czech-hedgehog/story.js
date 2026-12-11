//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
window.OPA_KELUAR=true;   // penutup: setelah narasi selesai Opa berjalan keluar frame (bukan hilang)
window.GERAK_CC=true;   // gerak tokoh CozyClay (assets/gerak, tools/cozyclay): jalan, diam, transisi gestur, aksi — harus DI DALAM //@@SET
const kasik3=char3D('officer',1.85),commander3=char3D('tanker',1.75);kasik3.position.set(-1.25,0,1.7);commander3.position.set(-.7,1.28,.35);   // STANDAR 819: tokoh bawaan template (kartu 2D) diganti versi 3D
// 001 — Czech Hedgehog: ported from the first-generation episode.html to story.js (CINE, terrain, Forma town, maquette explainer).
// The template's default world IS this episode's town (street, square, church, pillbox hill, beach, hedgehogs, tank).
CINE={light:{sun:1.6,hemi:.5,fill:.85,el:[11,22],exp:1.1},bloom:{amt:.42,th:1},grade:{split:.5,warm:.55,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.5,cool:.35},flash:'#ffe2b0',noHookFlash:true};
ENVOPT={particles:'leaves',birds:6,wind:1,clouds:false};
/* terrain instead of the flat plane (the first TOWN child); pads keep the street/square, pillbox hill, field row and beach flat */
TOWN[0].visible=false;
makeGround({kind:'meadow',size:360,cz:-20,amp:1.0,hill:13,pads:[[-20,0,54],[-6,-44,24],[0,-118,50],[78,-2,32]],flatZ:[[0,8,-110,70]],tufts:1500,rocks:50,seed:1,padColor:'#6e8a44'});
/* Forma town houses (small Central-European render houses) replace the box houses, same footprint/position */
{const tints=['#ffffff','#ffe6cc','#fff1d6','#f2e6e0','#e8f0e0'];houses.forEach((h,i)=>{const b=h.children[1].geometry.parameters,st=b.height<4.2?'ceko':'ceko2',W0=st==='ceko'?5.2:7.2;
  const f=formaActor('fasad-'+st,{seed:10+i,lit:.12,tint:tints[i%5]});f.position.copy(h.position);f.rotation.y=h.rotation.y;f.scale.setScalar(Math.min(1.12,b.width/W0));scene.add(f);h.visible=false})}
/* the square's flag: Czechoslovak flag (white over red, blue hoist triangle) — the template default is a generic stripe pattern */
{const c=flagCanvas.getContext('2d');c.fillStyle='#f4f1ea';c.fillRect(0,0,180,60);c.fillStyle='#d7141a';c.fillRect(0,60,180,60);c.fillStyle='#11457e';c.beginPath();c.moveTo(0,0);c.lineTo(90,60);c.lineTo(0,120);c.closePath();c.fill();flagTex.needsUpdate=true}
/* Normandy sea: rough water, no white glare column */
TOWN.forEach(o=>{if(o.isMesh&&o.material&&o.material.color&&o.material.color.getHexString()==='3d86b8')o.material.roughness=.62});
/* tank dust */
const DUST=80;const dust=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.2,1),new THREE.MeshStandardMaterial({color:'#c1a785',roughness:1}),DUST);dust.frustumCulled=false;dust.layers.set(L_FX);scene.add(dust);const dSeed=[...Array(DUST)].map(()=>[R(),R(),R(),R()]);
/* analogy maquette on a side table next to Opa: road slab + striped speed bump + scooter beached on it */
const MQ=new THREE.Group();{const tb=PK.desk();MQ.add(tb);
  const slab=mesh(new THREE.BoxGeometry(1.1,.05,.5).translate(0,.845,0),M(rep(TX.road,1,.5),'#5a5b5e'));MQ.add(slab);
  const c=document.createElement('canvas');c.width=128;c.height=16;const g=c.getContext('2d');for(let i=0;i<8;i++){g.fillStyle=i%2?'#1b1b1f':'#f2c230';g.fillRect(i*16,0,16,16)}const bt=new THREE.CanvasTexture(c);bt.colorSpace=THREE.SRGBColorSpace;
  const bump=mesh(new THREE.CylinderGeometry(.11,.11,.46,20,1,false,0,Math.PI).rotateX(Math.PI/2).rotateZ(Math.PI/2).translate(0,.87,0),new THREE.MeshStandardMaterial({map:bt,roughness:.6}));MQ.add(bump);
  const sc=new THREE.Group(),red=new THREE.MeshStandardMaterial({color:'#d94a3a',roughness:.45}),blk=new THREE.MeshStandardMaterial({color:'#222',roughness:.8}),chr=new THREE.MeshStandardMaterial({color:'#c9ccd0',roughness:.3,metalness:.15});
  sc.add(mesh(new THREE.CapsuleGeometry(.05,.24,6,10).rotateZ(Math.PI/2).translate(0,.06,0),red));sc.add(mesh(new THREE.BoxGeometry(.14,.025,.07).translate(-.04,.115,0),blk));
  sc.add(mesh(new THREE.CylinderGeometry(.012,.012,.16,8).translate(.14,.14,0).rotateZ(-.2),chr));sc.add(mesh(new THREE.CylinderGeometry(.01,.01,.14,8).rotateX(Math.PI/2).translate(.17,.215,0),chr));
  const wheels=[-.15,.16].map(x=>{const w=new THREE.Group();w.position.set(x,.0,0);w.add(mesh(new THREE.TorusGeometry(.05,.017,8,16),blk));w.add(mesh(new THREE.CylinderGeometry(.03,.03,.02,10).rotateX(Math.PI/2),chr));
    [0,1,2].forEach(k=>w.add(mesh(new THREE.BoxGeometry(.006,.06,.006).rotateZ(k*2.09),chr)));sc.add(w);return w});
  sc.position.set(0,.98,0);sc.rotation.z=.04;MQ.add(sc);
  const drops=[0,1,2].map(()=>{const d=mesh(new THREE.SphereGeometry(.012,8,6),new THREE.MeshStandardMaterial({color:'#6fb7e8',roughness:.2}));sc.add(d);return d});
  MQ.userData={wheels,scoot:sc,drops};MQ.position.set(1.9,0,2.4);MQ.rotation.y=.35;MQ.visible=false;scene.add(MQ)}
/* treaty desk: real paper + wax seal (replaces the floating document card) */
const TDK=new THREE.Group();{const d=PK.desk();d.position.set(2.4,0,-7.0);d.rotation.y=-.3;TDK.add(d);
  const tc=document.createElement('canvas');tc.width=420;tc.height=560;const g=tc.getContext('2d');const tt=new THREE.CanvasTexture(tc);TDK.userData.paint=()=>{treaty.userData.draw(g,{});tt.needsUpdate=true};tt.colorSpace=THREE.SRGBColorSpace;
  const pap=mesh(new THREE.PlaneGeometry(.42,.56).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:tt,roughness:.9}));pap.position.set(2.4,.826,-7.0);pap.rotation.y=-.3+Math.PI;TDK.add(pap);
  TDK.visible=false;scene.add(TDK)}
const TSEAL=new THREE.Group();{const b=new THREE.MeshStandardMaterial({color:'#6a3a20',roughness:.6});TSEAL.add(mesh(new THREE.CylinderGeometry(.035,.045,.05,16).translate(0,.025,0),new THREE.MeshStandardMaterial({color:'#c9a03a',roughness:.3,metalness:.15})));TSEAL.add(mesh(new THREE.CylinderGeometry(.02,.03,.16,10).translate(0,.13,0),b));TSEAL.add(mesh(new THREE.SphereGeometry(.035,12,10).translate(0,.23,0),b))}TDK.add(TSEAL);
const TWAX=mesh(new THREE.CylinderGeometry(.05,.05,.01,18),new THREE.MeshStandardMaterial({color:'#b3262c',roughness:.5}));TWAX.position.set(2.62,.832,-6.86);TDK.add(TWAX);
/* depth: soft mist layers (far, high) */
makeMist([{c:V(-10,0,-70),r:[200,60],n:18,s:[30,60],y:[1,6],op:.18},{c:V(0,0,-40),r:[320,280],n:16,s:[60,120],y:[70,110],op:.3,drift:3}],{seed:1});
//@@STORY
MUSIC_MODE='march';PRESET_B='golden';
const PROPER=new Set(['perang','dunia','kedua','cekoslowakia','mayor','františek','kašík','perjanjian','münchen','jerman','uni','soviet','normandia','kyiv']);
const FIX={'frantisyek':'František','kasyik':'Kašík','munchen':'München'};
const t_hookEnd=A('cekoslowakia');
// RULES: the first 3–5 s must hit hard; no single shot longer than ~3.2 s.
const H2=A('di',1),H3=A('sama');
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "Senjata anti-tank paling ampuh" → 'senjata' = hero | cerita | whoosh | P([7.4,.62,2.1],[6.6,.58,1.9],sp) fov32 | hero | 0.00s
// h2 | "di Perang Dunia Kedua..." → 'perang' = hero,tankRoot | cerita | - | P([.6,.95,8.6],[.3,1.05,7.0],sp) fov40 | hero,tankRoot | 2.00s
// h3 | "sama sekali nggak dipaku ke tanah." → Opa | opa | - | P([4.3,.95,6.5],[3.95,.9,6.0],sp) fov42 | Opa | -
// establish | "Cekoslowakia, tahun" → 'cekoslowakia' = B3([-6.5,1.6,-3.8],[4,1… | cerita | - | P([-26,13,24],[-18,11,20.5],sp) fov46 | B3([-6.5,1.6,-3.8],[4,1… | 5.76s
// e1935 | "1935." → '1935' = B3([6.4,4.6,-5.2],[2,2,… | cerita | - | P([4.4,.9,-.6],[4.0,1.0,-1.1],sp) fov46 | B3([6.4,4.6,-5.2],[2,2,… | 7.28s
// town | "Negara kecil ini bangga dengan" → 'negara' = B3([-22,6,-16],[6,5,5]) | cerita | - | P([-6,1.1,1.0],[-8.5,1.4,.6],sp) fov42 | B3([-22,6,-16],[6,5,5]) | 9.52s
// border | "benteng-benteng perbatasannya." → 'benteng-benteng' = B3([-6,5,-41],[6,4,4]) | cerita | - | P([-4,5.5,-22],[-5,6.4,-25],sp) fov40 | B3([-6,5,-41],[6,4,4]) | 11.20s
// major1 | "Dan Mayor Frantisyek Kasyik dapat" → 'mayor' = kasik3 | cerita | - | V(-.6,1.55,6.2) fov36 | kasik3 | 13.28s
// major2 | "tugas sederhana:" | glide | - | P([1.0,1.7,4.6],[.8,1.7,4.3],g) fov34 | - | -
// major3 | "hentikan tank." → 'hentikan' = kasik3 | glide | thud | V(-1.0,1.85,3.9) fov32 | kasik3 | 16.16s
// beams1 | "Dia ambil satu batang baja siku." → 'batang' = hero.userData.beams | cerita | - | P([2.0,.8,4.2],[1.8,.75,3.9],g) fov44 | hero.userData.beams | 18.56s
// beams2 | "Lalu satu lagi." → 'lagi' = hero.userData.beams | glide | - | P([2.3,.55,2.7],[2.1,.52,2.45],g) fov44 | hero.userData.beams | 20.40s
// beams3 | "Lalu satu lagi." → 'lagi' = hero.userData.beams | glide | - | P([1.6,4.8,4.6],[1.2,4.4,4.0],g) fov44 | hero.userData.beams | 21.84s
// assemble | "Silangkan jadi satu... selesai." → 'silangkan' = hero | cerita | - | - | hero | 22.40s
// arrive1 | "Lalu tank datang." → 'datang' = tankRoot | glide | - | - | tankRoot | 25.52s
// arrive2 | "Dan tank itu mendorongnya." → 'mendorongnya' = tankRoot,hero | cerita | - | P([3.6,.7,-3.6],[3.2,.65,-3.2],sp) fov42 | tankRoot,hero | 27.07s
// push | "Untungnya, rintangan itu memang bergeser." → 'bergeser' = hero.userData.beams | glide | - | V(.9,1.45,11.5) fov38 | hero.userData.beams | 29.76s
// roll1 | "Sialnya... ia bergeser" → 'bergeser' = hero | cerita | - | P([3.3,.45,2.6],[2.9,.42,2.2],sp) fov42 | hero | 32.16s
// roll2 | "ke bawah perut tank." → 'perut' = tankRoot | glide | - | P([2.8,.5,4.8],[2.5,.45,4.4],sp) fov40 | tankRoot | 33.44s
// analogy1 | "Bayangkan motor yang nyangkut di polisi tidur…" → Opa | opa | engineProp,whoosh | P([6.5,1.9,8.3],[6.1,1.8,7.8],sp) fov40 | Opa | -
// analogy2 | "Rodanya muter, tapi nggak nyentuh aspal." → 'rodanya' = tankRoot | cerita | whoosh | P([2.95,1.42,3.75],[2.75,1.3,3.45],sp) fov30 | tankRoot | 37.60s
// tracks1 | "Tank terangkat, rantainya berputar di udara," → 'terangkat' = tankRoot | glide | - | V(5.2,1.25,3.4) fov36 | tankRoot | 40.24s
// tracks2 | "dan ia" → 'ia' = tankRoot | cerita | - | P([1.4,3.6,5.0],[1.1,3.6,4.6],sp) fov36 | tankRoot | 43.12s
// target | "jadi sasaran empuk." → 'sasaran' = tankRoot | glide | whoosh,pop | P([8.0,2.6,10.0],[6.4,2.3,8.0],smoother(clamp(lt fov40 | tankRoot | 43.52s
// y1938a | "Ironisnya, tahun 1938," → 'ironisnya' = hero | cerita | - | P([3.6,1.3,-10.8],[3.2,1.4,-10.0],sp) fov42 | hero | 44.88s
// y1938b | "lewat Perjanjian Munchen, benteng-benteng itu" → 'perjanjian' = B3([2.4,.84,-7.0],[.35,… | cerita | pop | P([3.25,1.9,-8.55],[3.05,1.75,-8.25],sp) fov34 | B3([2.4,.84,-7.0],[.35,… | 48.16s
// y1938c | "diserahkan ke Jerman..." → 'diserahkan' = B3([-6,5,-41],[6,4,4]) | cerita | - | P([-4,5.5,-22],[-5,6.0,-24],sp) fov40 | B3([-6,5,-41],[6,4,4]) | 50.16s
// y1938d | "tanpa satu tembakan pun." → Opa | opa | pop,whoosh | P([3.0,1.85,-11.2],[2.85,1.8,-10.7],sp) fov38 | Opa | -
// field | "Tapi idenya menyebar. Uni Soviet." → 'soviet' = B3([72,.8,-3],[5,1.5,5]) | cerita | whoosh | P([52,2.0,7.5],[54,2.6,8.5],sp) fov40 | B3([72,.8,-3],[5,1.5,5]) | 55.44s
// beach | "Pantai Normandia." → 'normandia' = ()=>[[-16,0,BZ-4],[-2,2… | cerita | whoosh | P([-28,2.2,BZ+20],[-18,4.5,BZ+22],sp) fov42 | ()=>[[-16,0,BZ-4],[-2,2… | 56.48s
// kyiv | "Sampai jalanan Kyiv, tahun 2022." → 'kyiv' = B3([-42.5,1,-.1],[3,1.2… | cerita | whoosh | P([-31.5,1.4,2.2],[-33,1.6,2.8],sp) fov38 | B3([-42.5,1,-.1],[3,1.2… | 58.08s
// final1 | "Karena senjata terbaik bukan yang paling bera…" → 'senjata' = hero | cerita | - | P([8.6,2.1,8.0],[8.0,2.0,7.4],sp) fov40 | hero | 60.56s
// final2 | "tapi yang dibiarkan bebas" → Opa | opa · glide | pop | P([5.4,1.75,7.6],[5.0,1.7,6.9],sp) fov38 | Opa | -
// final3 | "bergerak." → Opa | opa | - | P([4.8,1.7,6.6],[6.8,2.2,9.4],sp) fov38 | Opa | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[ // [start, id] — sub-shots keep every angle short
  [0,'h1'],[H2,'h2'],[H3,'h3'],
  [A('cekoslowakia'),'establish'],[A('1935'),'e1935'],[A('negara'),'town'],[A('benteng-benteng',1),'border'],
  [A('dan',1)-.1,'major1'],[A('tugas'),'major2'],[A('hentikan'),'major3'],
  [A('dia'),'beams1'],[A('lalu',1),'beams2'],[A('lalu',2),'beams3'],[A('silangkan'),'assemble'],
  [A('lalu',3),'arrive1'],[A('dan',2),'arrive2'],[A('untungnya'),'push'],
  [A('sialnya'),'roll1'],[A('ke',2),'roll2'],[A('bayangkan'),'analogy1'],[A('rodanya'),'analogy2'],
  [A('tank',5),'tracks1'],[A('dan',3),'tracks2'],[A('jadi',2),'target'],
  [A('ironisnya'),'y1938a'],[A('lewat'),'y1938b'],[A('diserahkan'),'y1938c'],[A('tanpa'),'y1938d'],
  [A('tapi',2),'field'],[A('pantai'),'beach'],[A('sampai'),'kyiv'],
  [A('karena'),'final1'],[A('tapi',3),'final2'],[A('bergerak'),'final3'],[END+5,'end']];
const GOLDEN=['y1938a','y1938b','y1938c','y1938d'];
const HOST_SHOTS=['h3','analogy1','y1938d','final2','final3'];
const GLIDE={major2:0.8,major3:0.8,beams2:0.8,beams3:0.8,arrive1:0.8,push:0.8,roll2:0.8,tracks1:0.8,target:0.8,final2:0.8};
const TANK_HIDDEN=['h3','establish','e1935','town','border','field','beach','kyiv'];

// key moments
CAP_HIDE.push([A('1938'),A('1938',1,true)],[A('1935'),A('1935',1,true)]);
const K={
  beam1:A('siku'),beam2:A('lagi',1)+.1,beam3:A('lagi',2)+.1,
  asm0:A('silangkan')+.05,asm1:A('selesai'),
  tankIn:A('lalu',3),contact:A('mendorongnya')+.12,
  roll0:A('bergeser',2)-.1,beach:A('perut')+.35,
  card:A('motor'),cardOut:A('tank',5),
  year:A('1938'),y35:A('1935'),boom:A('tembakan'),
};
// the hook flashes forward to the payoff: story-state time used for objects
const HK={a0:K.contact-.85,a1:K.contact+.05,b0:K.roll0-.05,b1:K.beach+.6};
function simTime(t){
  if(t<H2)return lerp(HK.a0,HK.a1,seg(t,0,H2));
  if(t<H3)return lerp(HK.b0,HK.b1,seg(t,H2,H3));
  if(t<t_hookEnd)return K.asm1+.5;
  return t;
}
const T_HOOK_HIT=H2*(K.contact-HK.a0)/(HK.a1-HK.a0), T_HOOK_BEACH=H2+(H3-H2)*(K.beach-HK.b0)/(HK.b1-HK.b0);
const IMPACTS=[[T_HOOK_HIT,.14],[T_HOOK_BEACH,.18],[H3+.05,.05],[K.y35+.2,.05],[A('hentikan'),.05],
  [K.beam1,.05],[K.beam2,.05],[K.beam3,.05],[K.asm1,.07],[K.contact,.12],[K.beach,.16],[A('jadi',2)+.15,.06],[K.year+.25,.06],[A('tapi',3),.04]];

// tank choreography (rear-pivot), in story time
const ROLL=Math.acos(1/3);
const X_START=-58,X_CONTACT=-6.85;
function choreo(t){
  let xr=X_START,y=0,pitch=0,hx=0,hy=0,hroll=0,stuck=0,spin=0;
  if(t<K.tankIn){xr=X_START}
  else if(t<K.contact){const p=seg(t,K.tankIn,K.contact);xr=lerp(X_START,X_CONTACT,1-Math.pow(1-p,1.3))}
  else if(t<K.roll0){const p=seg(t,K.contact,K.roll0);xr=lerp(X_CONTACT,X_CONTACT+.75,p);hx=lerp(0,.75,p)}
  else if(t<K.roll0+.8){const p=seg(t,K.roll0,K.roll0+.8);xr=lerp(X_CONTACT+.75,X_CONTACT+1.6,p);hx=.75+.15*ease(p);hroll=-ROLL*smoother(p);hy=.35*Math.sin(Math.PI*p)}
  else if(t<K.beach){const p=seg(t,K.roll0+.8,K.beach);hx=.9;hroll=-ROLL;
    xr=lerp(X_CONTACT+1.6,-3.4,smoother(p));pitch=.34*Math.sin(Math.PI*Math.min(1,p*1.25))*(1-p*.85);y=.95*smoother(clamp((p-.25)/.75))}
  else{xr=-3.4;hx=.9;hroll=-ROLL;stuck=1;y=.95+Math.sin(t*10)*.02;pitch=.035+Math.sin(t*6.1)*.015}
  spin=(xr-X_START)+(stuck?(t-K.beach)*8:0);
  return{xr,y,pitch,hx,hy,hroll,stuck,spin};
}

// camera rig per shot
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),g=smoother(clamp(lt/1.0)),sp=smoother(p);
  let r={fov:38,roll:0,dof:0,focus:null,preset:0,creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const c=choreo(simTime(t)),tx=c.xr+2.8;
  const P=(a,b,k)=>V(lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k));
  switch(s.id){
    // ---- HOOK: 0–5.8 s, three hard-hitting beats ----
    case 'h1': r.pos=P([7.4,.62,2.1],[6.6,.58,1.9],sp);r.look=V(-1.6,.85,0);r.fov=32;r.creep=.004;break;  /* landak baja utuh di depan, tank menyerbu di belakangnya */
    case 'h2': r.pos=P([.6,.95,8.6],[.3,1.05,7.0],sp);r.look=V(-1.0,1.3,0);r.fov=40;r.roll=5;break;                         // flash-forward: it's lifted
    case 'h3': r.pos=P([4.3,.95,6.5],[3.95,.9,6.0],sp);r.look=V(.95,1.05,.6);r.fov=42;r.dof=.8;r.focus=V(1.9,1.2,1.3);r.creep=.003;break; // Opa: "not bolted down"
    case 'establish': r.pos=P([-26,13,24],[-18,11,20.5],sp);r.look=P([-8,1.5,-3],[-5,1.8,-4.5],sp);r.fov=46;r.creep=0;break;
    case 'e1935': r.pos=P([4.4,.9,-.6],[4.0,1.0,-1.1],sp);r.look=V(6.4,4.6,-5.2);r.fov=46;r.roll=-3;break;
    case 'town': r.pos=P([-6,1.1,1.0],[-8.5,1.4,.6],sp);r.look=V(-22,6,-16);r.fov=42;r.roll=-3;break;
    case 'border': r.pos=P([-4,5.5,-22],[-5,6.4,-25],sp);r.look=V(-6,5,-41);r.fov=40;r.roll=-4;break;
    case 'major1': r.pos=V(-.6,1.55,6.2);r.look=V(-1.2,1.3,1.7);r.dof=1;r.focus=V(-1.25,1.4,1.7);r.fov=36;break;
    case 'major2': r.pos=P([1.0,1.7,4.6],[.8,1.7,4.3],g);r.look=V(-1.2,1.6,1.7);r.dof=.9;r.focus=V(-1.25,1.6,1.7);r.fov=34;break;
    case 'major3': r.pos=V(-1.0,1.85,3.9);r.look=V(-1.25,1.8,1.7);r.dof=1;r.focus=V(-1.25,1.8,1.7);r.fov=32;r.creep=.007;break;
    case 'beams1': r.pos=P([2.0,.8,4.2],[1.8,.75,3.9],g);r.look=V(-1.0,.95,1.3);r.fov=44;r.focus=V(.1,.2,1.0);r.fstop=4;break;  /* batang baja di depan, Mayor di belakangnya */
    case 'beams2': r.pos=P([2.3,.55,2.7],[2.1,.52,2.45],g);r.look=V(-1.0,.95,1.2);r.fov=44;r.roll=4;r.focus=V(.35,.2,.25);r.fstop=4;break;  /* batang kedua di depan, Mayor di belakang */
    case 'beams3': r.pos=P([1.6,4.8,4.6],[1.2,4.4,4.0],g);r.look=V(-.2,.3,.4);r.fov=44;break;
    case 'assemble': {const a=-.2+.5*sp;r.pos=V(Math.sin(a)*5.6,1.5,Math.cos(a)*5.6);r.look=V(-.3,.85,0);r.dof=.8;r.focus=V(0,.8,0);r.fov=38;break}
    case 'arrive1': {const xr=c.xr;r.pos=V(xr+10.5,.7,3.2);r.look=V(xr+1.5,1.4,0);r.fov=42;r.creep=0;break}  /* kamera ikut tank yang datang, tank besar di frame */
    case 'arrive2': r.pos=P([3.6,.7,-3.6],[3.2,.65,-3.2],sp);r.look=V(-1.6,1.1,0);r.fov=42;r.roll=-3;break;  /* tank + landak baja yang didorong */
    case 'push': r.pos=V(.9,1.45,11.5);r.look=V(-.3,1.0,0);r.fov=38;break;
    case 'roll1': r.pos=P([3.3,.45,2.6],[2.9,.42,2.2],sp);r.look=V(-.8,1.1,0);r.fov=42;r.roll=4;break;  /* sudut rendah depan, beda dari push */
    case 'roll2': r.pos=P([2.8,.5,4.8],[2.5,.45,4.4],sp);r.look=V(-.2,1.3,.2);r.fov=40;r.roll=-3;break;
    case 'analogy1': r.pos=P([6.5,1.9,8.3],[6.1,1.8,7.8],sp);r.look=V(2.6,1.35,3.0);r.fov=40;r.focus=V(3.0,1.2,3.4);r.roll=-3;break;
    case 'analogy2': r.pos=P([2.95,1.42,3.75],[2.75,1.3,3.45],sp);r.look=V(1.9,.98,2.4);r.fov=30;r.focus=V(1.9,.98,2.4);r.fstop=1.6;break;   /* push into the maquette: scooter beached on the bump */
    case 'tracks1': r.fill=1.9;r.pos=V(5.2,1.25,3.4);r.look=V(.7,1.1,1.0);r.dof=.75;r.focus=V(1.6,1.0,1.3);r.fov=36;break;
    case 'tracks2': r.fill=1.4;r.pos=P([1.4,3.6,5.0],[1.1,3.6,4.6],sp);r.look=V(-1.3,3.4,.35);r.fov=36;r.dof=.8;r.focus=V(-1.3,3.4,.35);break;
    case 'target': r.fill=1.3;r.pos=P([8.0,2.6,10.0],[6.4,2.3,8.0],smoother(clamp(lt/.35)));r.look=V(-.5,1.9,0);r.fov=40;r.roll=-4;break;
    case 'y1938a': r.pos=P([3.6,1.3,-10.8],[3.2,1.4,-10.0],sp);r.look=V(-.6,2.5,0);r.fov=42;r.creep=0;break;
    case 'y1938b': r.pos=P([3.25,1.9,-8.55],[3.05,1.75,-8.25],sp);r.look=V(2.4,.84,-7.0);r.fov=34;r.focus=V(2.4,.84,-7.0);r.fstop=1.8;break;   /* down onto the treaty as the seal lands */
    case 'y1938c': r.pos=P([-4,5.5,-22],[-5,6.0,-24],sp);r.look=V(-6,5,-41);r.fov=40;r.roll=3;break;
    case 'y1938d': r.pos=P([3.0,1.85,-11.2],[2.85,1.8,-10.7],sp);r.look=V(2.2,1.55,-7.6);r.fov=38;r.dof=.7;r.focus=V(2.2,1.5,-7.6);break;
    case 'field': r.pos=P([52,2.0,7.5],[54,2.6,8.5],sp);r.look=V(72,.8,-3);r.fov=40;break;
    case 'beach': r.pos=P([-28,2.2,BZ+20],[-18,4.5,BZ+22],sp);r.look=P([-14,.6,BZ+2],[-4,.4,BZ-2],sp);r.fov=42;r.creep=0;break;
    case 'kyiv': r.pos=P([-31.5,1.4,2.2],[-33,1.6,2.8],sp);r.look=V(-43,1.0,-.2);r.fov=38;r.dof=.6;r.focus=V(-42,1,0);break;
    case 'final1': r.fill=1.5;r.pos=P([8.6,2.1,8.0],[8.0,2.0,7.4],sp);r.look=V(.2,1.55,.6);r.fov=40;break;
    case 'final2': r.fill=1.5;r.pos=P([5.4,1.75,7.6],[5.0,1.7,6.9],sp);r.look=V(2.0,1.55,2.4);r.fov=38;r.dof=.7;r.focus=V(2.8,1.4,3.0);break;
    case 'final3': r.fill=1.5;r.pos=P([4.8,1.7,6.6],[6.8,2.2,9.4],sp);r.look=V(1.6,1.55,2.0);r.fov=38;r.dof=.5;r.focus=V(2.8,1.4,3.0);r.creep=0;break;
    default: r.pos=V(8.0,2.0,7.4);r.look=V(.2,1.55,.6);
  }
  if(GOLDEN.includes(s.id))r.preset=1;
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}
/* transitions (CINE): dark dips instead of white, iris into the analogy + the closing line */
const DIPS=[[A('ironisnya'),'#0b0d14',.3],[A('tapi',2),'#0b0d14',.3]];
const IRIS=[[A('bayangkan'),.5],[A('karena'),.5]];
const FLASHES=[];

// Narasi → Layar (STANDAR 001): benda yang disebut narasi harus tampil besar + utuh saat kata itu diucapkan
const B3=(c,h)=>()=>[[c[0]-h[0],c[1]-h[1],c[2]-h[2]],[c[0]+h[0],c[1]+h[1],c[2]+h[2]]];
const SUBJ={
  h1:{say:'senjata',at:subjBox(hero)}, h2:{say:'perang',at:subjBox(hero,tankRoot)},
  establish:{say:'cekoslowakia',at:B3([-6.5,1.6,-3.8],[4,1.6,4])}, e1935:{say:'1935',at:B3([6.4,4.6,-5.2],[2,2,2])},
  town:{say:'negara',at:B3([-22,6,-16],[6,5,5])}, border:{say:'benteng-benteng',at:B3([-6,5,-41],[6,4,4])},
  major1:{say:'mayor',at:subjBox(kasik3)}, major2:{say:'tugas',at:()=>{const b=new THREE.Box3().setFromObject(kasik3);return [[b.min.x,b.max.y-.55,b.min.z],[b.max.x,b.max.y,b.max.z]]}}, major3:{say:'hentikan',at:subjBox(kasik3)},
  beams1:{say:'batang',at:subjBox(...hero.userData.beams)}, beams2:{say:'lagi',at:subjBox(...hero.userData.beams)}, beams3:{say:'lagi',n:2,at:subjBox(...hero.userData.beams)},
  assemble:{say:'silangkan',at:subjBox(hero)}, arrive1:{say:'datang',at:subjBox(tankRoot)}, arrive2:{say:'mendorongnya',at:subjBox(tankRoot,hero)},
  push:{say:'bergeser',at:subjBox(...hero.userData.beams)}, roll1:{say:'bergeser',n:2,at:subjBox(hero)}, roll2:{say:'perut',at:subjBox(tankRoot)},
  analogy2:{say:'rodanya',at:subjBox(tankRoot)}, tracks1:{say:'terangkat',at:subjBox(tankRoot)}, tracks2:{say:'ia',n:2,at:subjBox(tankRoot)}, target:{say:'sasaran',at:subjBox(tankRoot)},
  y1938a:{say:'ironisnya',at:subjBox(hero)}, y1938b:{say:'perjanjian',at:B3([2.4,.84,-7.0],[.35,.08,.28])}, y1938c:{say:'diserahkan',at:B3([-6,5,-41],[6,4,4])},
  field:{say:'soviet',at:B3([72,.8,-3],[5,1.5,5])}, beach:{say:'normandia',at:()=>[[-16,0,BZ-4],[-2,2.5,BZ+4]]}, kyiv:{say:'kyiv',at:B3([-42.5,1,-.1],[3,1.2,3])},
  final1:{say:'senjata',n:2,at:subjBox(hero)},
};
// QA_OK — ditinjau 6 Des 2026 (contact sheet + frame CAM): temuan qa-clip ini sengaja/positif palsu.
//   PROP/CHAR = kotak-batas grup yang bertumpuk (deret kendaraan, bangunan latar, benda di dalam tenda/ruang, benda parkir di y −200)
//   CAM = kamera di dalam kotak-batas grup besar (interior sengaja: tenda, kabin, terowongan; atau grup latar), frame dicek bersih
//   EDGE = figuran di tepi frame pada shot rapat, bukan subjek
const QA_OK={'*':["PROP Group@-1,0,-50 × Mesh@-6,-0,-46", "PROP Group@-12,0,-9 × Group@-15,0,-10", "PROP Group@-20,0,-31 × Mesh@-6,-0,-46", "PROP Group@-29,0,-15 × Group@-29,0,-19", "PROP Group@-43,0,-49 × Group@-43,0,-48", "PROP Group@-47,0,27 × Group@-45,0,27", "PROP Group@-51,0,18 × Group@-51,0,21", "PROP Group@-55,0,-22 × Group@-55,0,-25", "PROP Group@-64,0,-18 × Group@-63,0,-16", "PROP Group@-67,0,-53 × Group@-66,0,-53", "PROP Group@-70,0,-27 × Group@-72,0,-27", "PROP Group@1,0,20 × Group@2,0,18", "PROP Group@11,0,-31 × Mesh@-6,-0,-46", "PROP Group@15,0,-47 × Mesh@-6,-0,-46", "PROP Group@18,0,-19 × Group@17,0,-21", "PROP Group@19,0,-30 × Mesh@-6,-0,-46", "PROP Group@35,0,-38 × Group@37,0,-38", "PROP Mesh@-6,-0,-46 × Group@-1,4,-38", "PROP Mesh@-6,-0,-46 × Group@-11,4,-37", "PROP Mesh@-6,-0,-46 × Group@-14,4,-38", "PROP Mesh@-6,-0,-46 × Group@-4,4,-37", "PROP Mesh@-6,-0,-46 × Group@-7,4,-37"],
  assemble:["EDGE char:officer"],
  beams3:["EDGE char:officer"],
  h2:["EDGE char:tanker"],
  roll1:["EDGE char:tanker"],
  roll2:["EDGE char:tanker"],
  tracks1:["EDGE char:tanker"]};
// LIGHT_FIX — cahaya terbaca per shot (tools/qa-light.mjs --fix): key = lampu lembut dari kamera, exp = pengali eksposur
const LIGHT_FIX={beams1:{key:0.8,exp:1},roll2:{key:2.8,exp:1},tracks1:{key:1.4,exp:1},y1938a:{key:0.8,exp:1}};
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>S.whoosh(w)],[T_HOOK_HIT,(S,w)=>{S.clang(w,250,1.4);S.thud(w,.8)}],[H2-.05,(S,w)=>S.whoosh(w)],
  [T_HOOK_BEACH,(S,w)=>{S.thud(w,1);S.clang(w,210,1)}],[H3,(S,w)=>{S.whoosh(w);S.pop(w+.05)}],
  [K.y35,(S,w)=>S.timpani(w)],[A('hentikan'),(S,w)=>S.thud(w,.5)],
  [A('jadi',2),(S,w)=>{S.whoosh(w);S.pop(w+.1)}],[A('lewat')+.05,(S,w)=>S.pop(w)],[A('tanpa')+.05,(S,w)=>S.pop(w)],[A('tapi',3),(S,w)=>S.pop(w)],
  [t_hookEnd-.05,(S,w)=>S.whoosh(w)],
  [K.beam1,(S,w)=>S.clang(w,380)],[K.beam2,(S,w)=>S.clang(w,430)],[K.beam3,(S,w)=>S.clang(w,470)],
  [K.asm0+.35,(S,w)=>S.whoosh(w)],[K.asm1,(S,w)=>S.clang(w,320,1.2)],
  [K.contact,(S,w)=>{S.clang(w,260,1.4);S.thud(w,.6)}],
  [K.contact+.1,(S,w)=>S.scrape(w,K.roll0-K.contact)],
  [K.beach,(S,w)=>{S.thud(w,1);S.clang(w,210,.9)}],
  [K.card,(S,w)=>S.pop(w)],
  [A('ironisnya')-.2,(S,w)=>S.whoosh(w)],
  [K.year,(S,w)=>S.timpani(w)],[K.boom,(S,w)=>S.timpani(w)],
  [A('tapi',2)-.2,(S,w)=>S.whoosh(w)],[A('pantai')-.1,(S,w)=>S.whoosh(w)],[A('sampai')-.1,(S,w)=>S.whoosh(w)],[A('karena')-.15,(S,w)=>S.whoosh(w)],
  /*explainer-sfx*/...[[A('motor')+.1,(S,w)=>S.engineProp?S.engineProp(w,1.6,.35):S.whoosh(w)],[A('rodanya'),(S,w)=>S.whoosh(w)],[A('lewat')+.5,(S,w)=>S.stamp?S.stamp(w):S.thud(w,.5)]].filter(e=>e[0]>.3),
];
// engine rumble level (0..1) and "strain" (0..1) at timeline time t
function ambience0(t){const sid=shotAt(t).id;const on=['h1','h2','arrive1','arrive2','push','roll1','roll2','analogy1','analogy2','tracks1','tracks2','target','final1'].includes(sid);const st=choreo(simTime(t)).stuck;
  return{engine:on?(st?.38:.3):(GOLDEN.includes(sid)?.08:0),strain:st?1:0}}
/* ambience beds per location (camera position → set) */
function ambBeds(t){let p;try{p=rig(t).pos}catch(e){return {wind:.4,birds:.35}}if(!p)return {wind:.4,birds:.35};if(p.z<-95)return {sea:.5,gulls:.3,wind:.3};if(p.y>9)return {wind:.55,birds:.25};return {wind:.35,birds:.4}}
function ambience(t){const a=ambience0(t)||{};return{...a,beds:{...ambBeds(t),...(a.beds||{})}}}

//@@UPDATE
  // one-time: bring back the episode-001 props the template parks (hedgehogs, pillbox, officer, tank commander3, cards)
  if(!scene.userData.p001){scene.userData.p001=1;scene.children.filter(o=>o.userData&&o.userData.tilt).forEach(o=>o.visible=true);if(window.__pillbox)window.__pillbox.visible=true;
    [kasik3,kasikShadow,reticle,year1938,year1935].forEach(o=>scene.add(o));tankBody.add(commander3);TDK.userData.paint();}
  const ts=simTime(t);
  // hedgehog: absent until the beams arrive, then assembled (the hook uses a flash-forward of story time)
  const c=choreo(ts);
  const beams=hero.userData.beams;
  hero.visible=ts>=K.beam1-.6;
  hero.userData.gus.visible=ts>=K.asm1-.15;
  if(ts>=K.asm1){beams.forEach((b,i)=>{b.visible=true;b.position.copy(BEAM_FINAL[i].p);b.quaternion.copy(BEAM_FINAL[i].q)})}
  else{
    const drops=[K.beam1,K.beam2,K.beam3],inv=DIAG_Q.clone().invert();
    beams.forEach((b,i)=>{
      const td=drops[i];b.visible=ts>=td-.6;
      const fall=clamp((ts-(td-.55))/.55),yOff=(1-fall*fall)*6,a=smoother(seg(ts,K.asm0,K.asm1));
      b.position.copy(BEAM_PILE[i].p).add(V(0,yOff,0).applyQuaternion(inv)).lerp(BEAM_FINAL[i].p,a);
      b.position.add(V(0,Math.sin(Math.PI*a)*.6,0).applyQuaternion(inv));
      b.quaternion.copy(BEAM_PILE[i].q).slerp(BEAM_FINAL[i].q,a);
    });
  }
  hero.position.set(c.hx,c.hy,0);hero.rotation.set(0,0,c.hroll);

  // tank
  tankRoot.visible=ts>=K.tankIn-.1&&!TANK_HIDDEN.includes(sid);
  tankRoot.position.set(c.xr,c.y,0);tankRoot.rotation.z=c.pitch;
  updateTracks(c.spin);spinParts.forEach(([o,r])=>o.rotation.y=-c.spin/r);
  const moving=ts>=K.tankIn&&ts<K.roll0+.8;
  tankBody.position.y=moving?.018*Math.abs(Math.sin(t*11)):0;tankBody.rotation.z=moving?Math.sin(t*5.3)*.006:0;
  // commander3 (in the hatch)
  let cs={expr:'smirk',armL:[.35,.5],armR:[.5,1.6]};
  if(ts>=K.beach-.25)cs={expr:'shock',armL:[2.6,.3],armR:[2.6,.3],handL:'open',handR:'open'};
  if(sid==='tracks2'||sid==='target'){const w=Math.sin(t*14)*.35;cs={expr:'shock',armL:[2.4+w,.4],armR:[2.4-w,.4],handL:'open',handR:'open'}}
  if(GOLDEN.includes(sid))cs={expr:'sad',armL:[.3,.2],armR:[.3,.2]};
  if(sid.startsWith('final'))cs={expr:'dizzy',armL:[.4,.3],armR:[.4,.3]};
  redraw(commander3,{...cs,blink:blinkAt(t+3.1),bob:Math.round(Math.sin(t*20)*(c.stuck?3:1))});
  {const wp=commander3.getWorldPosition(tmpV),ty=new THREE.Euler().setFromQuaternion(tankBody.getWorldQuaternion(tmpQ),'YXZ').y;commander3.rotation.set(0,Math.atan2(camera.position.x-wp.x,camera.position.z-wp.z)-ty,0)}   // 3D: hanya yaw ke kamera

  // Major Kašík (officer)
  const showK=['major1','major2','major3','beams1','beams2','beams3','assemble'].includes(sid);
  kasik3.visible=showK;kasikShadow.visible=showK;
  let ks={expr:'neutral',armL:[.12,.1],armR:[.12,.1]};
  if(sid==='major1')ks={expr:'smirk',armL:[.15,.1],armR:[.35,.25]};
  if(sid==='major2')ks={expr:'deadpan',armL:[.15,.1],armR:[.6,2.2],handR:'fist'};
  if(sid==='major3')ks={expr:'stern',armL:[.15,.1],armR:[1.55,.05],handR:'point'};
  if(sid.startsWith('beams')){const k=[K.beam1,K.beam2,K.beam3].filter(x=>t>x-.1).length;ks={expr:k>=2?'grin':'smirk',armL:[.2+k*.15,.4],armR:[.9+k*.25,.6],handR:'open'}}
  if(sid==='assemble')ks=t>K.asm1?{expr:'grin',armL:[2.6,.3],armR:[2.6,.3],handL:'open',handR:'open'}:{expr:'neutral',armL:[.6,.8],armR:[.6,.8]};
  {const kz=sid==='h2'?2.3:1.7;kasik3.position.set(-1.25,0,kz);kasikShadow.position.set(-1.13,.04,kz)}
  redraw(kasik3,{...ks,blink:blinkAt(t),bob:Math.round(Math.sin(t*2.4)*3)});
  billboardY(kasik3);

  // Opa Jenderal (host) — pops in, lip-syncs the narration
  const showH=HOST_SHOTS.includes(sid);host.visible=showH;hostShadow.visible=showH;
  if(showH){
    let hp=[1.45,1.5],hs={expr:'smirk'};
    if(sid==='h3'){hp=[1.9,1.3];hs={expr:'smirk',armL:[1.05,.3],handL:'point',armR:[.25,.2],handR:'baton'}}
    if(sid==='analogy1'){hp=[3.6,4.4];hs={expr:'grin',armL:[1.35,.55],handL:'open',armR:[.25,.2],handR:'baton'}}
    if(sid==='y1938d'){hp=[2.2,-7.6];hs={expr:'deadpan',armR:[.25,.2],handR:'baton',look:Math.sin(t*5)}}
    if(sid==='final2'){hp=[2.8,3.0];hs={expr:'smirk',armL:[1.45,.1],handL:'point',armR:[.25,.2],handR:'baton'}}
    if(sid==='final3'){hp=[2.8,3.0];hs={expr:'wink',armR:[1.6,1.6],handR:'fist',armL:[.2,.2]}}
    const sh0=shotAt(t),first=sid==='final3'?false:true;  // pop on entry (final3 continues final2)
    const k=clamp((t-sh0.t0)/.3),c1=1.70158,pop=first?1+(c1+1)*Math.pow(k-1,3)+c1*Math.pow(k-1,2):1;
    host.scale.setScalar(Math.max(.05,pop));
    host.position.set(hp[0],0,hp[1]);hostShadow.position.set(hp[0]+.12,.04,hp[1]);hostShadow.scale.set(1.1*pop,.42*pop,1);
    const talk=speaking(t)?+(.25+.75*Math.abs(Math.sin(t*15.7))).toFixed(1):0;
    redraw(host,{...hs,talk,blink:blinkAt(t+1.7),bob:Math.round(Math.sin(t*3)*3),wind:+(Math.sin(t*1.7)*.8).toFixed(2)});
    billboardY(host);
  }

  // analogy maquette: scooter beached on a too-tall speed bump, rear wheel spinning in the air
  {const on=sid==='analogy1'||sid==='analogy2';MQ.visible=on;if(on){const k=clamp((t-K.card)/.3);MQ.scale.setScalar(Math.max(.01,backOut(k)));MQ.userData.wheels.forEach((w,i)=>w.rotation.z=-t*(i?24:20));
    MQ.userData.scoot.rotation.z=Math.sin(t*9)*.025;MQ.userData.drops.forEach((d,i)=>{const u=((t*1.6+i*.33)%1);d.position.set(.04+i*.03,.36+u*.12,-.02+i*.02);d.scale.setScalar(.6+.4*Math.sin(u*Math.PI))})}}
  // target reticle
  reticle.visible=sid==='target';
  if(reticle.visible){const k=clamp((t-shotAt(t).t0)/.25);reticle.scale.setScalar(lerp(2.2,1,smoother(k))*(1+Math.sin(t*12)*.04));reticle.position.set(-.6,1.6,1.7);billboardY(reticle);
    redraw(reticle,{rot:+(t*.8%6.283).toFixed(2)})}
  // treaty: a real paper on a desk, wax seal comes down (no floating card)
  {const on=sid==='y1938b';TDK.visible=on;if(on){const s0=shotAt(t).t0,k=smoother(seg(t,s0+.45,s0+.8)),u=smoother(seg(t,s0+1.05,s0+1.4));TSEAL.position.set(2.62,lerp(1.25,.83,k)+u*.25,-6.86);TWAX.visible=k>=1}}
  // year numbers
  year1938.visible=sid==='y1938a'&&t>=K.year-.05;
  if(year1938.visible){const k=smoother(seg(t,K.year-.05,K.year+.45));year1938.position.set(.2,3.7,-1.2);year1938.scale.setScalar(.6);year1938.lookAt(camera.position);year1938.rotateY(-.35);fitFrame(year1938);
    year1938.scale.multiplyScalar(lerp(.3,1,k)+Math.sin(Math.PI*k)*.12);year1938.position.y-=(1-k)*2.9}
  year1935.visible=sid==='e1935';
  if(year1935.visible){const k=smoother(seg(t,K.y35-.05,K.y35+.45));year1935.position.set(6.0,4.2,-4.0);year1935.scale.setScalar(.42);year1935.lookAt(camera.position);year1935.rotateY(.3);fitFrame(year1935);
    year1935.scale.multiplyScalar(lerp(.3,1,k)+Math.sin(Math.PI*k)*.12);year1935.position.y-=(1-k)*2.6}

  // set dressing per shot
  kyivRow.forEach(h=>h.visible=sid==='kyiv');sandbags.visible=sid==='kyiv';
  // dust
  for(let i=0;i<DUST;i++){
    const [a,b,cc,dd]=dSeed[i];const p=((t*.9+a)%1);let s=0;
    const active=tankRoot.visible&&(c.stuck||(ts>K.contact&&ts<K.beach));
    if(active)s=(1-p)*(.3+b*.45)*(c.stuck?1:.6)*(sid.startsWith('tracks')?.55:1);
    const side=i%2?1.3:-1.3;
    tmpM.compose(V(c.xr+cc*5.8+p*(-1.5-b*1.5),.12+p*(.7+dd*.9)+c.y*.25,side+(b-.5)*.6+p*(dd-.5)*.8),tmpQ.identity(),V(s,s,s));dust.setMatrixAt(i,tmpM);
  }
  dust.instanceMatrix.needsUpdate=true;
