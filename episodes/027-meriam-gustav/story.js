// 027 — Schwerer Gustav: the 1,350-tonne railway gun that fired only a few dozen times. No insignia; educational tone.
//@@SET
ENVOPT={particles:'dust',birds:4,wind:1,indoor:[[-60,0,14]],cloudN:16};
TOWN.forEach(o=>o.visible=false);
makeGround({kind:'grass',amp:1.4,hill:26,pads:[[0,0,24],[60,-10,60],[-60,0,18],[150,-120,30]],flatZ:[[-10,8,0,200]],tufts:900,rocks:160,seed:27});
// ---- the gun on its double track (x=60, firing toward +x/-z) ----
const GN=V(60,0,-10);const gun=PK.railGun({scale:1,track:90});const MZ=(e,ext=0)=>V(-1+(24+ext)*Math.cos(e),8.3+(24+ext)*Math.sin(e),0).applyAxisAngle(V(0,1,0),.25);const GL=(x,y,z)=>V(x,y,z).applyAxisAngle(V(0,1,0),.25).add(GN);gun.position.copy(GN);gun.rotation.y=.25;scene.add(gun);   // 1:1 — 47 m long
const gunL=new THREE.PointLight('#fff0d0',0,60,1.2);gunL.position.set(GN.x+30,14,GN.z+10);scene.add(gunL);
// spur line extension (being laid in 'build')
const rails2=[];for(let i=0;i<40;i++)rails2.push(new THREE.BoxGeometry(.25,.14,10).translate(GN.x-40-i*1.4,0,GN.z));const sleepers=mesh(mergeGeos(rails2),new THREE.MeshStandardMaterial({color:'#4a3a2a'}));sleepers.rotation.y=.25;scene.add(sleepers);
// ---- target fortress far away (x=150,z=-120) ----
const FT=V(150,0,-120);const fort=new THREE.Group();{const cm=new THREE.MeshStandardMaterial({map:rep(TX.concrete,4,2),color:'#9a968a',roughness:.9});[[0,0,22,6,14],[-16,4,10,4,8],[14,-6,12,5,10]].forEach(([x,z,w,h,d])=>fort.add(mesh(new THREE.BoxGeometry(w,h,d).translate(x,h/2,z),cm)));
  [-6,6].forEach(x=>fort.add(mesh(new THREE.CylinderGeometry(2,2.4,3,12).translate(x,7.5,0),cm)))}fort.position.copy(FT);scene.add(fort);
// ---- French line bunker (for "benteng beton Prancis") at x=-20,z=-60 ----
const BK=V(-20,0,-60);const bunker=new THREE.Group();{const cm=new THREE.MeshStandardMaterial({map:rep(TX.concrete,3,1),color:'#a8a49a',roughness:.9});bunker.add(mesh(new THREE.BoxGeometry(14,4,8).translate(0,2,0),cm));bunker.add(mesh(new THREE.CylinderGeometry(2.4,2.6,2.2,14).translate(-3,5.1,0),cm));
  bunker.add(mesh(new THREE.BoxGeometry(3,.6,.2).translate(-3,5,2.45),new THREE.MeshStandardMaterial({color:'#1a1a1a'})))}bunker.position.copy(BK);scene.add(bunker);
// ---- factory hall (x=-60): barrel under construction ----
const FC=V(-60,0,0);const hall=PK.hangar({w:30,l:40,h:14});hall.position.set(FC.x,0,FC.z-10);scene.add(hall);
const barrel=mesh(new THREE.CylinderGeometry(1.15,.95,32,24).rotateZ(Math.PI/2),new THREE.MeshStandardMaterial({color:'#6a6a64',roughness:.45,metalness:.3}));barrel.position.set(FC.x,2.2,FC.z-8);scene.add(barrel);
[-12,0,12].forEach(dx=>{const st=mesh(new THREE.BoxGeometry(1,1.02,3),new THREE.MeshStandardMaterial({color:'#3a3a36'}));st.position.set(FC.x+dx,.51,FC.z-8);scene.add(st)});
const hallL=new THREE.PointLight('#ffe6c0',60,40,1.2);hallL.position.set(FC.x,10,FC.z-4);scene.add(hallL);
// ---- comparison: the shell beside two trucks (x=-20,z=40) ----
const CMP=V(-20,0,40);const shellBig=new THREE.Group();shellBig.add(mesh(new THREE.CylinderGeometry(.4,.4,3.6,20).rotateZ(Math.PI/2),new THREE.MeshStandardMaterial({color:'#7a6a3a',roughness:.5,metalness:.3})));shellBig.add(mesh(new THREE.ConeGeometry(.4,1.2,20).rotateZ(-Math.PI/2).translate(2.4,0,0),new THREE.MeshStandardMaterial({color:'#7a6a3a',roughness:.5,metalness:.3})));
shellBig.position.set(CMP.x,.45,CMP.z);scene.add(shellBig);const cars=[0,1].map(i=>{const k=PK.truck30s();k.position.set(CMP.x+5.4+i*5.6,0,CMP.z);k.rotation.y=Math.PI/2;scene.add(k);return k});
const bomber=PK.plane({body:'#7a8076'});bomber.scale.setScalar(2.2);scene.add(bomber);
// ---- people (many workers for scale) ----
const WK=[...Array(14)].map((_,i)=>{const c=charCard(i%4===3?'engineer':'worker',1.8);scene.add(c);return c});const off=charCard('officer',1.84);scene.add(off);
const FX=fxPool(90);
// ---- cards ----
const bypassCard=cardMesh(660,700,2.3,(g,s)=>{cardPaper(g,660,700);g.textAlign='center';g.fillStyle='#a8a49a';g.strokeStyle='#1b1519';g.lineWidth=8;g.fillRect(200,300,260,120);g.strokeRect(200,300,260,120);
  const k=s.k||0;g.strokeStyle='#c0302f';g.lineWidth=12;g.beginPath();g.moveTo(80,560);g.bezierCurveTo(60,200,560,140,590,560*(1-k)+200*k);g.stroke();g.fillStyle='#1b1519';g.font='900 42px Poppins, Arial';g.fillText('BENTENG? DILEWATI 🙃',330,100);g.font='800 30px Poppins, Arial';g.fillText('meriam: belum jadi...',330,650)});bypassCard.visible=false;scene.add(bypassCard);
const clockCard=cardMesh(620,700,2.3,(g,s)=>{cardPaper(g,620,700);g.textAlign='center';g.fillStyle='#fbf4e4';g.strokeStyle='#1b1519';g.lineWidth=10;g.beginPath();g.arc(310,370,200,0,7);g.fill();g.stroke();const a=(s.k||0)*Math.PI-Math.PI/2;
  g.fillStyle='rgba(192,48,47,.25)';g.beginPath();g.moveTo(310,370);g.arc(310,370,190,-Math.PI/2,a);g.fill();g.lineWidth=12;g.beginPath();g.moveTo(310,370);g.lineTo(310+Math.cos(a)*170,370+Math.sin(a)*170);g.stroke();g.fillStyle='#1b1519';g.font='900 44px Poppins, Arial';g.fillText('1 TEMBAKAN = 30+ MENIT',310,110)});clockCard.visible=false;scene.add(clockCard);
const truckCard=cardMesh(660,700,2.3,(g,s)=>{cardPaper(g,660,700);g.textAlign='center';g.fillStyle='#c0302f';g.strokeStyle='#1b1519';g.lineWidth=8;g.fillRect(60,300,420,170);g.strokeRect(60,300,420,170);g.fillRect(480,350,110,120);g.strokeRect(480,350,110,120);[130,250,400,540].forEach(x=>{g.fillStyle='#2a2a2a';g.beginPath();g.arc(x,490,36,0,7);g.fill()});
  if(s.box){g.fillStyle='#c9a06a';g.fillRect(240,250,70,52);g.strokeRect(240,250,70,52)}g.fillStyle='#1b1519';g.font='900 42px Poppins, Arial';g.fillText(s.box?'... buat SATU kardus 📦':'TRONTON + 100 KULI',330,110);if(!s.box)for(let i=0;i<8;i++){g.fillStyle='#f2ece1';g.beginPath();g.arc(80+i*70,620,22,0,7);g.fill();g.stroke()}});truckCard.visible=false;scene.add(truckCard);
Object.assign(Y,{y30:makeYear('AKHIR 30-AN'),nm:makeYear('SCHWERER GUSTAV'),cm:makeYear('80 CM'),t7:makeYear('± 7 TON'),t1350:makeYear('± 1.350 TON'),y42:makeYear('1942 · SEVASTOPOL'),n47:makeYear('± 47 TEMBAKAN')});
//@@STORY
MUSIC_MODE='march';PRESET_B='day';
const PROPER=new Set(['jerman','prancis','schwerer','gustav','sevastopol','krimea']);
const FIX={'syverer':'Schwerer','gustaf':'Gustav','gustaf.':'Gustav.'};
const t_hookEnd=A('akhir',1);
const S=[[0,'h1'],[A('ribuan',1),'h2'],[A('cuma',1),'h3'],
  [A('akhir',1),'y30'],[A('benteng',1),'fort'],[A('hasilnya'),'name'],[A('kalibernya'),'cal'],[A('satu',1),'shell'],[A('bobot'),'weight'],[A('harus'),'rails'],
  [A('masalahnya'),'prob'],[A('maka'),'y42'],[A('untuk',2),'build'],[A('ratusan'),'crew'],[A('satu',2),'clock'],[A('untungnya'),'hit'],
  [A('sialnya'),'sial'],[A('setelah'),'worn'],[A('pesawat'),'bomber'],[A('bayangkan'),'game1'],[A('cuma',2),'game2'],[A('menjelang'),'scuttle'],[A('karena'),'final1'],[A('makin',2),'final2'],[END+5,'end']];
const HOST_SHOTS=['h3','prob','clock','sial','game1','game2','final1','final2'];
const GLIDE={};
CAP_HIDE.push([A('akhir',1),A('30-an',1,true)],[A('delapan'),A('sentimeter',1,true)],[A('sekitar',1),A('ton',1,true)],[A('sekitar',2),A('ton',2,true)],[A('tahun',2),A('sevastopol',1,true)],[A('empat'),A('tembakan',2,true)]);
const DIPS=[[A('akhir',1),'#ffffff',.22],[A('bayangkan'),'#ffffff',.18]];
const FLASHES=[[.15,.2,.6],[A('menghantam')+.2,.2,.4],[A('dihancurkan')+.3,.25,.5]];
const IMPACTS=[[.15,.14],[A('puluhan'),.05],[A('gustav'),.06],[A('ton',1),.05],[A('sekaligus'),.04],[A('menghantam'),.07],[A('aus'),.04],[A('dihancurkan'),.1]];
const FIRE_T=[.15,A('menghantam')-1.2];
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'day',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};
  switch(s.id){
    case 'h1': O(GN,[64,1.6,46],[56,1.4,42],[16,13,-3]);r.fill=1.4;r.pb='golden';r.fov=48;r.creep=0;r.roll=-4+lt*2;break;
    case 'h2': O(GN,[-30,26,60],[-20,22,52],[0,4,0]);r.pb='golden';r.fov=48;r.creep=0;break;
    case 'y30': O(FC,[16,1.2,20],[12,1.2,17],[0,3,-8]);r.preset=.55;r.pb='golden';r.fill=1.6;r.fov=46;r.creep=0;break;
    case 'fort': O(BK,[16,1.1,20],[12,1,16],[0,3,0]);r.pb='storm';r.fill=1.5;r.roll=-3;r.fov=44;r.creep=0;break;
    case 'name': O(GN,[44,6,44],[30,6,48],[0,7,0]);r.pb='golden';r.fov=48;r.creep=0;break;
    case 'cal': {const m=MZ(.25);O(GN,[m.x+6,m.y+.6,m.z+7],[m.x+4.6,m.y+.4,m.z+5.4],[m.x,m.y,m.z]);r.focus=GN.clone().add(m);r.fstop=2.4}r.fill=1.5;r.fov=40;r.creep=0;break;
    case 'shell': O(CMP,[5,1,10],[4.2,1,8.6],[3.4,1.3,0]);r.fill=1.5;r.fov=44;r.roll=3;r.focus=V(CMP.x+3.4,1.2,CMP.z);r.fstop=2.4;break;
    case 'weight': O(GN,[-36,2,40],[-26,1.6,34],[4,7,0]);r.fill=1.6;r.pb='golden';r.fov=50;r.creep=0;break;
    case 'rails': O(GN,[-44,1.1,16],[-36,1,13],[-8,2.2,2]);r.pos.add(CAM.shake(t,.03,1,3));r.fill=1.7;r.pb='golden';r.fov=44;r.roll=-3;r.creep=0;break;
    case 'y42': O(GN,[-50,6,30],[-42,6,26],[0,6,0]);r.pb='dusk';r.fov=48;r.creep=0;break;
    case 'build': O(GN,[-60,4,20],[-54,3.6,16],[-50,1,0]);r.fov=46;break;
    case 'crew': O(GN,[-30,7.1,27],[-28,7.3,24.5],[-18.2,7.9,0]);r.fill=1.4;r.pb='golden';r.fov=52;r.roll=3;break;
    case 'hit': O(FT,[-34,30,46],[-28,27,40],[0,6,0]);r.pb='golden';r.fov=46;r.creep=0;break;
    case 'worn': {const m=MZ(.42,-3);O(GN,[m.x+8,m.y-1,m.z+9],[m.x+6.5,m.y-.6,m.z+7.5],[m.x-4,m.y-1.5,m.z])}r.pb='dusk';r.fov=40;r.creep=0;break;
    case 'bomber': O(GN,[-10,4,40],[-6,4.4,36],[10,18,0]);r.pb='golden';r.fov=50;r.creep=0;break;
    case 'scuttle': O(GN,[34,8,50],[28,7,46],[0,6,0]);r.pb='storm';r.fov=48;r.creep=0;break;
    case 'final2': O(V(0,0,0),[3.3,1.85,12.2],[3.25,1.85,12.0],[2.95,1.95,9.0]);r.fov=36;r.creep=.004;break;
    default: hostCam(r,O,['prob','clock','game1','game2'].includes(s.id));
  }
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}
//@@SFX
const SFX_EVENTS=[
  [.15,(S,w)=>{S.bigGun(w,1.2);S.creak(w+.6,1)}],[A('ribuan',1),(S,w)=>{S.crowd(w,1.8,.5);S.dig(w+.2,3,.5)}],[A('cuma',1),(S,w)=>S.pop(w+.2)],
  [A('akhir',1),(S,w)=>{S.timpani(w);S.clang(w+.4,300,.4);S.clang(w+1,320,.3)}],[A('benteng',1),(S,w)=>S.wind(w,2.4,.6)],[A('hasilnya'),(S,w)=>{S.timpani(w);S.train(w+.2,2.2,.6)}],
  [A('kalibernya'),(S,w)=>S.clang(w,140,.6)],[A('ton',1),(S,w)=>S.thud(w,1)],[A('bobot'),(S,w)=>S.rumble(w,2.4,.9)],[A('rel'),(S,w)=>S.train(w,2,.7)],
  [A('masalahnya'),(S,w)=>S.whoosh(w)],[A('dilewati'),(S,w)=>S.zap(w)],[A('maka'),(S,w)=>{S.timpani(w);S.train(w+.4,2.4,.8);S.steam(w+1.2,.8)}],
  [A('untuk',2),(S,w)=>{S.dig(w,5,.8);for(let i=0;i<5;i++)S.clang(w+.3+i*.5,500,.25)}],[A('ratusan'),(S,w)=>{S.crank(w,10,.7);S.crowd(w,2,.4)}],[A('satu',2),(S,w)=>S.tick(w,6,.8)],
  [A('untungnya'),(S,w)=>S.bigGun(w+.1,.8)],[A('menghantam'),(S,w)=>{S.whistle(w-1.2,1.2,.6);S.boom(w,1.1,.6)}],[A('sialnya'),(S,w)=>S.whoosh(w)],[A('aus'),(S,w)=>{S.creak(w,1);S.steam(w+.3,1)}],
  [A('pesawat'),(S,w)=>{S.engineProp(w,3,1.1);S.jet(w+.5,2,.4)}],[A('bayangkan'),(S,w)=>S.pop(w)],[A('kardus'),(S,w)=>S.thud(w,.4)],
  [A('menjelang'),(S,w)=>{S.boom(w+.5,1.2,.2);S.crash(w+.9,.8);S.rumble(w+.6,2.4,.8)}],[A('karena')-.15,(S,w)=>S.whoosh(w)],[A('gunanya'),(S,w)=>S.pop(w)],
];
function ambience(t){const s=shotAt(t).id;const field=['h1','h2','name','cal','weight','rails','y42','build','crew','worn','bomber','scuttle','hit','fort'].includes(s);
  return{engine:s==='bomber'?.3:0,strain:0,beds:{wind:field?.45:.15,birds:['name','weight','rails','build'].includes(s)?.4:0,crowd:['h2','build','crew'].includes(s)?.3:0,digging:['build','h2'].includes(s)?.6:0,room:s==='y30'?.4:0,hum:s==='y30'?.3:0,flakfar:s==='hit'?.4:0}}}
//@@UPDATE
  const shS=shotAt(t),ltS=t-shS.t0;FX.reset();
  const ud=gun.userData,inner=ud.inner;
  // elevation + firing recoil
  const elev=['h1','hit','worn','name','weight','y42','crew','bomber'].includes(sid)?.42:(sid==='scuttle'?.1:.25);ud.barrel.rotation.z=elev;
  const fireAt=sid==='h1'?.15:(sid==='hit'?A('untungnya')+.1:-99);const kf=t-fireAt;ud.recoil.position.x=(kf>0&&kf<1.2)?-Math.sin(Math.min(1,kf/.15)*Math.PI/2)*1.6*(1-kf/1.2):0;
  if(kf>0&&kf<6){const mz=ud.recoil.localToWorld(V(ud.muzzleX,0,0));for(let j=0;j<20;j++){const q=clamp(kf/5+j*.012);FX.puff(mz.clone().add(V(Math.cos(j)*q*18,q*10+Math.sin(j*2)*q*5,Math.sin(j)*q*14)),2+q*10,(1-q)*.8,kf<.3&&j<6?'#ffd27a':'#d8d2c8',kf<.3&&j<6?'#ff8a2a':null)}}
  gunL.intensity=(kf>0&&kf<.3)?400:0;
  // hit on the fortress
  if(sid==='hit'){const T0=A('menghantam');if(t>T0)for(let j=0;j<24;j++){const q=((t-T0)*.4+j/24)%1;FX.puff(FT.clone().add(V(Math.sin(j*2)*8,4+q*24,Math.cos(j*1.3)*6)),3+q*7,.85*(1-q),j%4?'#5a524a':'#ffb24a',j%4?null:'#a04000')}}
  // scuttle: blast + tilt
  if(sid==='scuttle'){const T0=A('dihancurkan');const k=clamp((t-T0)/1.6);ud.inner.rotation.z=-.06*k;ud.inner.rotation.x=.05*k;if(t>T0)for(let j=0;j<22;j++){const q=((t-T0)*.45+j/22)%1;FX.puff(GN.clone().add(V(-6+Math.sin(j)*10,4+q*20,Math.cos(j)*6)),3+q*8,.8*(1-q),j%3?'#3a3430':'#ff9a3a',j%3?null:'#a03a00')}}else{ud.inner.rotation.set(0,0,0)}
  // spur track grows in 'build'
  sleepers.visible=['build','y42'].includes(sid);if(sid==='build')sleepers.scale.set(1,1,1);
  // bomber pass
  bomber.visible=sid==='bomber';if(bomber.visible){bomber.position.set(GN.x-50+(t-shS.t0)*22,34,GN.z+6);bomber.rotation.set(0,0,0);if(bomber.userData.prop)bomber.userData.prop.rotation.x=t*60}
  // people
  WK.forEach(c=>c.visible=false);off.visible=false;
  if(sid==='h2'){WK.forEach((c,i)=>putC(c,GN.x-16+(i%7)*4.6,GN.z+15+Math.floor(i/7)*4,{expr:'focus',armR:[2.6,1.3+Math.sin(t*4+i)*.3],handR:'fist',look:i%2?1:-1},t))}
  if(sid==='y30'){WK.slice(0,5).forEach((c,i)=>putC(c,FC.x-12+i*6,FC.z-5,{expr:i===2?'proud':'focus',armR:[1.8,.6],handR:'point',look:i%2?1:-1},t))}
  if(sid==='cal'){putC(off,GN.x+35,GN.z+8.6,{expr:'shock',armL:[2.4,.4],handL:'open',look:1},t)}
  if(sid==='shell'){putC(WK[0],CMP.x-2.6,CMP.z+1,{expr:'shock',armL:[2.4,.4],handL:'open',look:1},t)}
  if(sid==='build'){WK.forEach((c,i)=>putC(c,GN.x-48-(i%7)*4.2,GN.z+2+Math.floor(i/7)*3.2,{expr:'deadpan',armR:[2.8,1.2+Math.sin(t*6+i)*.4],handR:'fist',look:i%2?1:-1},t))}
  if(sid==='crew'){WK.slice(0,6).forEach((c,i)=>{const q=GL(-21.8+i*1.2,0,i%2?1.1:-1.1);putC(c,q.x,q.z,{expr:'focus',armR:[2.6,1.5],handR:'fist',look:1},t,gun.userData.deckY)})}
  if(sid==='worn'){putC(off,GN.x+33,GN.z+8.2,{expr:'sad',armR:[1.6,.4],handR:'point',look:1},t)}
  // cards
  showC(bypassCard,sid==='prob',HC,t,shS.t0+.1,.8,{k:+clamp((t-shS.t0)/1.6).toFixed(2)});
  showC(clockCard,sid==='clock',HC,t,shS.t0+.1,.8,{k:+clamp((t-shS.t0)/2.4).toFixed(2)});
  showC(truckCard,['game1','game2'].includes(sid),HC,t,A('bayangkan'),.8,{box:sid==='game2'?1:0});
  const ST={h3:'hook',prob:'point',clock:'worried',sial:'sad',game1:'point',game2:'shock',final1:'open',final2:'wink'};
  hostDo(t,shS,HOST_SHOTS.includes(sid),ST[sid]||'point',['game2','final2'].includes(sid));
  // 3D text
  pop3D(Y.y30,t,A('30-an'),[FC.x,11,FC.z-10],3,0,sid==='y30');
  pop3D(Y.nm,t,A('gustav'),[GN.x+4,22,GN.z],8,0,sid==='name');
  pop3D(Y.cm,t,A('delapan'),[GN.x+36,15.4,GN.z+6],2,0,sid==='cal');
  pop3D(Y.t7,t,A('tujuh'),[CMP.x+5,5,CMP.z],2.6,0,sid==='shell');
  pop3D(Y.t1350,t,A('seribu'),[GN.x,22,GN.z],8,0,sid==='weight');
  pop3D(Y.y42,t,A('1942'),[GN.x,20,GN.z],8,0,sid==='y42');
  pop3D(Y.n47,t,A('empat'),[GN.x+44,14.2,GN.z+8.4],.9,0,sid==='worn');
