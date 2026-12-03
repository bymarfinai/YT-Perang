// 917 — SR-71 Blackbird, UJI GAYA BARU (studi @segmentzerostories): karakter 3D, tanpa tinta, glow,
// DOF makro + focus pull, POV kokpit, hook micro-cut, tempo ±1,8 dtk/cut, ending loop ke hook, CTA "KOMEN OPA".
// noglide: all
//@@SET
ENVOPT={particles:'dust',birds:3,wind:1,indoor:[[-60,-40,16]],cloudN:14};
TOWN.forEach(o=>o.visible=false);
makeGround({kind:'desert',amp:1.2,hill:22,pads:[[0,0,24],[-60,-40,20],[-120,60,16]],flatZ:[[-40,16,-200,200]],tufts:700,rocks:160,seed:17});
const RZ=-40;{const rw=mesh(new THREE.PlaneGeometry(380,14).rotateX(-Math.PI/2),M(rep(TX.road,60,2),'#4a4a4e'),false,true);rw.position.set(0,.06,RZ);scene.add(rw);
  const ml=[];for(let i=0;i<40;i++)ml.push(new THREE.PlaneGeometry(4,.3).rotateX(-Math.PI/2).translate(-190+i*9.5,.07,RZ));scene.add(mesh(mergeGeos(ml),new THREE.MeshBasicMaterial({color:'#f0ece0'}),false,false));
  const el=[];for(let i=0;i<60;i++)[-1,1].forEach(k=>el.push(new THREE.SphereGeometry(.12,6,4).translate(-190+i*6.4,.15,RZ+k*7.4)));scene.add(mesh(mergeGeos(el),new THREE.MeshBasicMaterial({color:'#ffe2a0'}),false,false))}
const RW=V(50,0,RZ);
const tower=PK.watchtower();tower.position.set(30,0,RZ-20);tower.scale.setScalar(1.4);scene.add(tower);
const fuelT=PK.fuelTank();fuelT.position.set(RW.x-8,0,RW.z-12);scene.add(fuelT);
const fuelT2=PK.fuelTank();fuelT2.position.set(RW.x-14,0,RW.z-13);scene.add(fuelT2);
// hangar (development + retirement)
const HG=V(-60,0,RZ);const hg=PK.hangar({w:30,l:28,h:10});hg.position.set(HG.x,0,HG.z-6);scene.add(hg);
{const fl=mesh(new THREE.PlaneGeometry(30,30).rotateX(-Math.PI/2),M(rep(TX.concrete,10,10),'#8a867c'),false,true);fl.position.set(HG.x,.07,HG.z-4);scene.add(fl)}
const bbH=PK.sr71();bbH.position.set(HG.x,1.72,HG.z-4);bbH.rotation.y=-.35;scene.add(bbH);
const hgL=new THREE.SpotLight('#fff2d6',200,40,.7,.5,1.2);hgL.position.set(HG.x+4,9,HG.z+8);hgL.target.position.set(HG.x,1,HG.z-4);scene.add(hgL,hgL.target);
const rope=mesh(new THREE.PlaneGeometry(10,.06),new THREE.MeshBasicMaterial({color:'#c8102e'}),false,false);rope.position.set(HG.x,.8,HG.z+4.5);scene.add(rope);
const lampHg=[...Array(6)].map((_,i)=>{const l=mesh(new THREE.BoxGeometry(1.6,.08,.3),new THREE.MeshBasicMaterial({color:'#fff4d8'}),false,false);l.position.set(HG.x-8+i*3.2,9.4,HG.z-4);scene.add(l);return l});
// hero Blackbird + panel seam detail on its belly
const bb=PK.sr71();scene.add(bb);
const SEAM=V(2,-.36,1.5); // local, at drip #0
const seam=new THREE.Group();seam.position.copy(SEAM);bb.add(seam);
const plM=new THREE.MeshStandardMaterial({color:'#2a2e36',roughness:.4,metalness:.3,emissive:'#ff5a1a',emissiveIntensity:0});
const plA=mesh(new THREE.BoxGeometry(.7,.025,.5),plM),plB=mesh(new THREE.BoxGeometry(.7,.025,.5),plM);seam.add(plA,plB);
{const rv=[];for(let i=0;i<7;i++)[-1,1].forEach(k=>rv.push(new THREE.SphereGeometry(.009,6,4).translate(-.3+i*.1,-.015,k*.2)));const rm=new THREE.MeshStandardMaterial({color:'#5a5e66',roughness:.3,metalness:.6});
  plA.add(mesh(mergeGeos(rv),rm));plB.add(mesh(mergeGeos(rv),rm))}
const wet=mesh(new THREE.PlaneGeometry(.06,.5).rotateX(Math.PI/2),new THREE.MeshStandardMaterial({color:'#e8c080',roughness:.05,metalness:.2,transparent:true,opacity:.8}),false,false);wet.position.y=-.016;seam.add(wet);
function seamGap(g){plA.position.x=-.35-g/2;plB.position.x=.35+g/2;wet.scale.x=Math.max(.05,g/.04)}
const DRIP=[...Array(30)].map(()=>{const d=mesh(new THREE.SphereGeometry(.03,16,12).scale(1,1.45,1),new THREE.MeshStandardMaterial({color:'#d8a85a',roughness:.08,metalness:0,transparent:true,opacity:.85}),false,false);d.visible=false;scene.add(d);return d});
const PUD=[0,1,2,3,4].map(()=>{const p=mesh(new THREE.CircleGeometry(.45,24).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#2a2218',roughness:.02,metalness:.5,transparent:true,opacity:.8,depthWrite:false}),false,false);scene.add(p);return p});
const PUFF=[...Array(60)].map(()=>{const m=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({color:'#f0ece6',transparent:true,opacity:.6,depthWrite:false,roughness:1}));m.layers.set(L_FX);m.visible=false;scene.add(m);return m});
let _pN=0;function puff(p,s,op,col){if(_pN>=PUFF.length)return;const m=PUFF[_pN++];m.visible=true;m.position.copy(p);m.scale.setScalar(s);m.material.opacity=op;m.material.color.set(col||'#f0ece6')}
// cockpit (attached to the plane): instrument panel + canopy frame, seen in POV
const ckp=new THREE.Group();ckp.position.set(5.0,.55,0);bb.add(ckp);
const gc=document.createElement('canvas');gc.width=1024;gc.height=400;const gg=gc.getContext('2d');const gtex=new THREE.CanvasTexture(gc);gtex.colorSpace=THREE.SRGBColorSpace;
function drawGauges(st){gg.fillStyle='#14161a';gg.fillRect(0,0,1024,400);if(st.big){const cx=512,cy=215,r=170;gg.fillStyle='#0b0c0e';gg.beginPath();gg.arc(cx,cy,r,0,7);gg.fill();gg.lineWidth=10;gg.strokeStyle='#3a3e46';gg.stroke();gg.fillStyle='rgba(255,80,30,.35)';gg.beginPath();gg.moveTo(cx,cy);gg.arc(cx,cy,r*.92,Math.PI*.75+Math.PI*1.5*.7,Math.PI*2.25);gg.fill();
    gg.strokeStyle='#cfd6dc';gg.lineWidth=5;for(let i=0;i<=7;i++){const a=Math.PI*.75+i/7*Math.PI*1.5;gg.beginPath();gg.moveTo(cx+Math.cos(a)*r*.75,cy+Math.sin(a)*r*.75);gg.lineTo(cx+Math.cos(a)*r*.9,cy+Math.sin(a)*r*.9);gg.stroke();gg.fillStyle='#cfd6dc';gg.font='700 24px Poppins, Arial';gg.textAlign='center';gg.fillText(String(i*50),cx+Math.cos(a)*r*.6,cy+Math.sin(a)*r*.6+8)}
    const a=Math.PI*.75+st.c/350*Math.PI*1.5;gg.strokeStyle='#ff6a2a';gg.lineWidth=12;gg.beginPath();gg.moveTo(cx,cy);gg.lineTo(cx+Math.cos(a)*r*.82,cy+Math.sin(a)*r*.82);gg.stroke();gg.fillStyle='#ff8a3a';gg.font='900 56px Poppins, Arial';gg.fillText(Math.round(st.c)+'°C',cx,cy+r*.62);gg.fillStyle='#e8eef2';gg.font='800 26px Poppins, Arial';gg.fillText('SUHU KULIT',cx,cy+r*.32);return}
  const dial=(cx,cy,r,lab,val,txt,col)=>{gg.fillStyle='#0b0c0e';gg.beginPath();gg.arc(cx,cy,r,0,7);gg.fill();gg.lineWidth=8;gg.strokeStyle='#3a3e46';gg.stroke();
    gg.strokeStyle='#cfd6dc';gg.lineWidth=4;for(let i=0;i<=10;i++){const a=Math.PI*.75+i/10*Math.PI*1.5;gg.beginPath();gg.moveTo(cx+Math.cos(a)*r*.78,cy+Math.sin(a)*r*.78);gg.lineTo(cx+Math.cos(a)*r*.9,cy+Math.sin(a)*r*.9);gg.stroke()}
    const a=Math.PI*.75+val*Math.PI*1.5;gg.strokeStyle=col||'#ff8a2a';gg.lineWidth=9;gg.beginPath();gg.moveTo(cx,cy);gg.lineTo(cx+Math.cos(a)*r*.75,cy+Math.sin(a)*r*.75);gg.stroke();
    gg.fillStyle='#e8eef2';gg.font='800 30px Poppins, Arial';gg.textAlign='center';gg.fillText(lab,cx,cy+r*.5);gg.font='900 44px Poppins, Arial';gg.fillStyle=col||'#ffb05a';gg.fillText(txt,cx,cy-r*.15)};
  dial(190,200,150,'MACH',st.m/3.5,st.m.toFixed(1),'#7dff9a');dial(512,200,150,'KM',st.km/30,String(Math.round(st.km)),'#7dd8ff');dial(834,200,150,'°C KULIT',st.c/350,String(Math.round(st.c)),'#ff8a2a')}
drawGauges({m:0,km:0,c:20});
const panel=mesh(new THREE.PlaneGeometry(1.15,.45),new THREE.MeshStandardMaterial({map:gtex,emissive:'#ffffff',emissiveMap:gtex,emissiveIntensity:.32,roughness:.6}),false,false);panel.rotation.y=-Math.PI/2;panel.position.set(0,-.05,0);ckp.add(panel);
{const fm=new THREE.MeshStandardMaterial({color:'#20232a',roughness:.6,metalness:.2});const hood=mesh(new THREE.BoxGeometry(.3,.12,1.25),fm);hood.position.set(.05,.2,0);ckp.add(hood);
  [-1,1].forEach(k=>{const b=mesh(new THREE.BoxGeometry(.06,.9,.06),fm);b.position.set(-.1,.55,k*.46);b.rotation.x=k*.35;b.rotation.z=.6;ckp.add(b)});const top=mesh(new THREE.BoxGeometry(.9,.06,.06),fm);top.position.set(-.55,.92,0);ckp.add(top)}
const ckpL=new THREE.PointLight('#ffd8a0',6,2,1.5);ckpL.position.set(-.5,.3,0);ckp.add(ckpL);
// JP-7 drum + match (macro insert on the ramp)
const drum=new THREE.Group();{const dm=new THREE.MeshStandardMaterial({color:'#2f4a6a',roughness:.45,metalness:.35});drum.add(mesh(new THREE.CylinderGeometry(.3,.3,.88,28).translate(0,.44,0),dm));
  [.08,.44,.8].forEach(y=>drum.add(mesh(new THREE.TorusGeometry(.305,.02,6,32).rotateX(Math.PI/2).translate(0,y,0),dm)));
  const lc=document.createElement('canvas');lc.width=512;lc.height=256;const lg=lc.getContext('2d');lg.fillStyle='#f2d03a';lg.fillRect(0,0,512,256);lg.fillStyle='#14161a';lg.font='900 130px Poppins, Arial';lg.textAlign='center';lg.fillText('JP-7',256,150);lg.font='800 34px Poppins, Arial';lg.fillText('LOW VOLATILITY FUEL',256,215);
  const lt=new THREE.CanvasTexture(lc);lt.colorSpace=THREE.SRGBColorSpace;drum.add(mesh(new THREE.CylinderGeometry(.302,.302,.34,28,1,true,-.9,1.8).translate(0,.5,0),new THREE.MeshStandardMaterial({map:lt,roughness:.6})))}
drum.position.set(RW.x-4,0,RW.z-8);scene.add(drum);
const drum2=drum.clone();drum2.position.set(RW.x-4.7,0,RW.z-8.5);scene.add(drum2);
const pool=mesh(new THREE.CircleGeometry(.6,32).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#2a2014',roughness:.02,metalness:.5,transparent:true,opacity:.85}),false,false);pool.position.set(RW.x-3.2,.08,RW.z-7.2);scene.add(pool);
const match=new THREE.Group();match.add(mesh(new THREE.CylinderGeometry(.006,.006,.12,6),new THREE.MeshStandardMaterial({color:'#e8c890',roughness:.8})));match.add(mesh(new THREE.SphereGeometry(.011,8,6).scale(1,1.4,1).translate(0,.065,0),new THREE.MeshStandardMaterial({color:'#b02a20',roughness:.7})));
const flame=mesh(new THREE.ConeGeometry(.018,.07,10).translate(0,.11,0),new THREE.MeshBasicMaterial({color:'#ffb040',transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}),false,false);flame.layers.set(L_FX);match.add(flame);
const mL=new THREE.PointLight('#ffa040',0,1.2,1.5);mL.position.y=.11;match.add(mL);scene.add(match);
// sky: cloud deck, tanker, SAM site
const SKY=V(0,300,0);{const cm=new THREE.MeshStandardMaterial({color:'#ffffff',roughness:1,flatShading:true});const cl=[];const r=rng(71);for(let i=0;i<70;i++){const g=new THREE.IcosahedronGeometry(1,1);g.scale(10+r()*14,2+r()*3,8+r()*12);g.translate((r()-.5)*400,SKY.y-60+r()*8,(r()-.5)*400);cl.push(g)}scene.add(mesh(mergeGeos(cl),cm,false,true))}
const tanker=PK.jetTanker();scene.add(tanker);
const MISS=[0,1,2,3].map(()=>{const m=PK.samMissile();m.scale.setScalar(1.3);scene.add(m);return m});
const SAMP=V(-120,0,60);const sam=PK.samLauncher();sam.position.copy(SAMP);sam.rotation.y=.4;scene.add(sam);sam.userData.elev.rotation.z=.75;
const launchM=PK.samMissile();launchM.scale.setScalar(1.3);scene.add(launchM);
const bellyL=new THREE.PointLight('#ffd9a0',6,7,1.4);bellyL.position.set(RW.x+2.6,.5,RW.z+3.2);scene.add(bellyL);
const bbL=new THREE.PointLight('#fff1d6',70,40,1.2);bbL.position.set(4,8,8);bb.add(bbL);
// characters (3D in SZ mode)
const pilot=charCard('pilot',1.85);scene.add(pilot);const crew=[charCard('tech',1.8),charCard('engineer',1.82)];crew.forEach(c=>scene.add(c));
// 2D insert cards
const panelCard=cardMesh(640,640,2.0,(g,s)=>{cardPaper(g,640,640);g.lineWidth=8;g.strokeStyle='#1b1519';const gap=s.hot?2:26;g.fillStyle=s.hot?'#7a3a2a':'#2a2e36';
  for(let i=0;i<4;i++){const x=80+i*(110+gap);g.fillRect(x,230,110,150);g.strokeRect(x,230,110,150)}
  if(!s.hot){g.fillStyle='#e8c080';for(let i=0;i<3;i++){const x=80+110+gap/2+i*(110+gap);g.beginPath();g.ellipse(x,420+((s.k||0)*80+i*25)%80,9,14,0,0,7);g.fill()}}
  g.fillStyle='#1b1519';g.font='900 46px Poppins, Arial';g.textAlign='center';g.fillText(s.hot?'PANAS = RAPAT':'DINGIN = CELAH',320,140);g.font='900 80px Poppins, Arial';g.fillText(s.hot?'🔥':'💧',320,560)});
panelCard.visible=false;scene.add(panelCard);
const gaugeCard=cardMesh(600,640,1.9,(g,s)=>{g.fillStyle='#14161a';g.beginPath();g.roundRect(0,0,600,640,40);g.fill();g.lineWidth=12;g.strokeStyle='#3a3e46';g.stroke();drawGauges({m:3.2,km:24,c:s.c,big:1});g.drawImage(gc,262,0,500,400,40,90,520,416);
  g.fillStyle='#e8eef2';g.font='900 40px Poppins, Arial';g.textAlign='center';g.fillText('MACH 3',300,70);g.fillStyle='#ff8a3a';g.font='800 30px Poppins, Arial';g.fillText('gesekan udara',300,580)});gaugeCard.visible=false;scene.add(gaugeCard);
const billCard=cardMesh(600,720,2.0,(g,s)=>{g.fillStyle='#f4efe4';g.fillRect(0,0,600,720);g.lineWidth=8;g.strokeStyle='#1b1519';g.strokeRect(6,6,588,708);g.fillStyle='#1b1519';g.textAlign='left';g.font='900 40px Poppins, Arial';g.fillText('BIAYA OPERASI',50,90);
  g.font='600 30px Poppins, Arial';['Bahan bakar JP-7','Pesawat tanker','Kru darat','Perawatan panel','Suku cadang'].forEach((it,i)=>{g.fillText(it,50,180+i*70);g.textAlign='right';g.fillText('$$$',550,180+i*70);g.textAlign='left'});
  if(s.stamp){g.save();g.translate(300,600);g.rotate(-.2);g.strokeStyle='#c8102e';g.lineWidth=10;g.strokeRect(-200,-55,400,110);g.fillStyle='#c8102e';g.font='900 72px Poppins, Arial';g.textAlign='center';g.fillText('MAHAL!',0,25);g.restore()}});
billCard.visible=false;scene.add(billCard);
const pantsCard=cardMesh(620,640,2.0,(g,s)=>{cardPaper(g,620,640);g.lineWidth=10;g.strokeStyle='#1b1519';const w=s.fit?1:1.45;const P=()=>{g.beginPath();g.moveTo(-110,-170);g.lineTo(110,-170);g.lineTo(130,200);g.lineTo(20,200);g.lineTo(0,-40);g.lineTo(-20,200);g.lineTo(-130,200);g.closePath()};
  g.save();g.translate(310,330);g.scale(w,1);P();g.fillStyle='#3a5a8a';g.fill();g.restore();g.save();g.translate(310,330);g.scale(w,1);P();g.restore();g.stroke();
  g.fillStyle='#1b1519';g.font='900 42px Poppins, Arial';g.textAlign='center';g.fillText(s.fit?'🏃 42 KM → PAS!':'KEBESARAN?',310,100)});pantsCard.visible=false;scene.add(pantsCard);
Object.assign(Y,{y60:makeYear('60-AN'),bird:makeYear('SR-71 BLACKBIRD'),m3:makeYear('MACH 3+'),km:makeYear('24 KM'),n4k:makeYear('4.000+'),zero:makeYear('0 KENA')});
//@@STORY
MUSIC_MODE='march';PRESET_B='desert';
const GLIDE={};
const PROPER=new Set(['lockheed','sr-71','blackbird','jp-7']);
const FIX={'blekberd':'Blackbird','lokhid':'Lockheed'};
const t_hookEnd=A('tahun',1);
const S=[[0,'m1'],[A('bocor'),'m2'],[A('di',1),'m3'],[A('landasan')+.5,'m4'],[A('dan',1),'m5'],
  [A('tahun',1),'y60'],[A('lockheed'),'lock'],[A('mata-mata')+.5,'name'],
  [A('terbang'),'mach'],[A('kecepatan',1),'pov'],[A('di',2),'alt'],
  [A('masalahnya'),'nose'],[A('gesekan'),'heat'],[A('sampai'),'therm'],[A('logam'),'gapclose'],[A('badannya'),'stretch'],
  [A('solusinya'),'sol'],[A('darat')-.2,'seam'],[A('jadi',1),'bucket'],[A('baru'),'seal'],[A('panel'),'seal2'],
  [A('bahan',2),'jp'],[A('yang',1),'match'],[A('jadi',2),'burner'],[A('dengan',1),'lift'],[A('lalu'),'boom'],[A('udara',3),'tank'],
  [A('untungnya'),'speed'],[A('lebih',2),'launch'],[A('ditembakkan'),'climb'],[A('tidak'),'miss'],[A('cara'),'cara'],[A('cukup'),'ngebut'],
  [A('sialnya'),'sial'],[A('mahal'),'bill'],[A('akhir'),'retire'],[A('bayangkan'),'game1'],[A('tapi'),'game2'],[A('karena'),'final1'],[A('justru'),'final2'],[END+5,'end']];
const HOST_SHOTS=['sol','cara','sial','game1','game2'];
CAP_HIDE.push([A('tahun',1),A('60-an',1,true)],[A('tiga'),A('suara',1,true)],[A('dua'),A('kilometer',1,true)],[A('empat',2),A('ribu',1,true)]);
const DIPS=[];
const FLASHES=[[A('ngebut'),.15,.5],[A('lebih',2)+.3,.12,.35]];
const IMPACTS=[[.75,.03],[A('disengaja'),.05],[A('blackbird'),.04],[A('suara'),.06],[A('derajat'),.04],[A('longgar'),.04],[A('terbakar'),.03],[A('kena'),.06],[A('ngebut'),.09],[A('pensiun'),.03]];
const takeA=A('jadi',2);
function bbPose(t,id){
  if(['m1','m2','m3','m4','m5','seam','bucket','final1','final2'].includes(id))return{pos:V(RW.x,1.72,RW.z),pitch:0,mode:'ground'};
  if(['burner','lift'].includes(id)){const k=Math.max(0,t-takeA);const x=RW.x-30+k*k*5.2;const lift=Math.max(0,k-1.6);return{pos:V(x,1.72+lift*lift*1.8,RW.z),pitch:Math.min(.22,lift*.2),mode:'take'}}
  return{pos:V(SKY.x-60+t*10,SKY.y+Math.sin(t*.4)*.6,SKY.z),pitch:0,mode:'sky'};
}
function tkPos(t){return bbPose(t,'tank').pos.clone().add(V(17.4,5.1,0))}
const dripW=(i,t)=>{const [dx,dz]=[[2,1.5],[-1,-1.6],[-3,1.8],[0,.4],[-4.5,-2.4]][i%5];return V(RW.x+dx,0,RW.z+dz)};
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'desert',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};const Z=V(0,0,0);
  const HOSTCAM=(card)=>{O(Z,[card?3.9:3.2,1.8,14.4],[card?3.8:3.15,1.8,14.0],[card?3.5:2.85,card?2.2:2.0,8.4]);r.dof=.45;r.focus=V(2.7,1.6,9)};
  const BP=bbPose(t,s.id),P=BP.pos;const B=(a,b,l,fov)=>{r.pos=P3([P.x+a[0],P.y+a[1],P.z+a[2]],[P.x+b[0],P.y+b[1],P.z+b[2]],sp);r.look=V(P.x+l[0],P.y+l[1],P.z+l[2]);if(fov)r.fov=fov};
  const D0=dripW(0),SM=V(P.x+SEAM.x,P.y+SEAM.y,P.z+SEAM.z);
  const MAC=(cam,look,fov,dof,foc)=>{r.pos=cam;r.look=look;r.fov=fov;r.dof=dof;r.focus=foc||look;r.creep=.004};
  switch(s.id){
    case 'm1': case 'final2': MAC(V(D0.x+.95,.55+lt*.03,D0.z+1.35),V(D0.x,.78,D0.z),34,1,V(D0.x,.8,D0.z));r.creep=.003;break;
    case 'm2': MAC(V(D0.x+.85,.28,D0.z+1.05),V(D0.x,.12,D0.z),34,1,V(D0.x,.08,D0.z));r.roll=-5;break;
    case 'm3': B([7-lt*1.5,-1.55,7.5],[6,-1.55,6.5],[-2,-.6,0],46);r.dof=.35;r.focus=P.clone().add(V(-1,-1,0));r.creep=0;r.roll=4;break;
    case 'm4': MAC(V(SM.x+.45,SM.y-.6,SM.z+.85),V(SM.x,SM.y-.1,SM.z),30,1,SM);break;
    case 'm5': {const c=V(D0.x-.8,0,D0.z+4.2);MAC(V(c.x+.9,1.35,c.z+3.0),V(c.x+.15,1.15,c.z),36,.7,c.clone().setY(1.3));break}
    case 'y60': O(HG,[9,2.4,14],[7,2.6,11],[0,2,-4]);r.preset=.45;r.fov=46;r.creep=0;r.dof=.25;r.focus=bbH.position;break;
    case 'lock': {const e=V(HG.x+4.6,0,HG.z+3.4);r.pos=P3([e.x+1.5,1.5,e.z+3.2],[e.x+1.3,1.55,e.z+2.8],sp);r.look=P3([e.x,1.45,e.z],[HG.x,1.8,HG.z-4],smoother(seg(t,s.t0+.6,s.t1-.2)));r.fov=40;r.preset=.45;r.dof=.9;
      r.focus=P3([e.x,1.45,e.z],[HG.x,1.8,HG.z-4],smoother(seg(t,s.t0+.6,s.t1-.2)));break} // focus pull: engineer → plane
    case 'name': O(HG,[-6,.9,6],[-3,1.0,5],[2,1.9,-4]);r.preset=.45;r.fov=40;r.creep=0;r.dof=.4;r.focus=bbH.position.clone().add(V(-2,0,2));break;
    case 'mach': B([-18,3,10],[-6,2.5,10],[2,0,0],48);r.pb='golden';r.creep=0;r.roll=-8+p*8;r.dof=.25;r.focus=P;break;
    case 'pov': B([6,1.4,7],[-4,1.4,7],[0,.3,0],40);r.dof=.3;r.focus=P;r.pb='golden';r.creep=0;r.dof=.5;r.focus=P.clone().add(V(5,.5,0));r.roll=Math.sin(t*20)*.4;break;
    case 'alt': B([10,14,22],[12,16,26],[0,-2,0],48);r.pb='golden';r.creep=0;break;
    case 'nose': B([11,.6,2.6],[10.2,.55,2.2],[6,.2,0],34);r.pb='golden';r.dof=.6;r.focus=P.clone().add(V(7,0,0));r.creep=.004;break;
    case 'heat': MAC(V(SM.x+1.1,SM.y-.9,SM.z+1.5),V(SM.x,SM.y-.05,SM.z),32,.9,SM);r.pb='golden';r.roll=Math.sin(t*25)*.5;break;
    case 'therm': O(Z,[3.3,1.9,13.6],[3.3,1.9,13.1],[3.3,2.0,8.4]);r.creep=.001;break;
    case 'gapclose': MAC(V(SM.x+.7,SM.y-.9,SM.z+1.2),V(SM.x,SM.y-.05,SM.z),28,1,SM);r.pb='golden';break;
    case 'stretch': B([0,7,44],[0,6.5,40],[0,.5,0],40);r.pb='golden';r.creep=0;break;
    case 'seam': MAC(V(SM.x-.55,SM.y-.75,SM.z+.95),V(SM.x,SM.y-.25,SM.z),32,1,SM);break;
    case 'bucket': {const c=V(D0.x-.8,0,D0.z+4.2);MAC(V(c.x+2.2,1.2,c.z+3.4),V(c.x+.6,.8,c.z-.3),40,.6,c.clone().setY(1.0));break}
    case 'seal': B([6,3,10],[4,2.6,8.6],[0,.2,0],40);r.pb='golden';r.dof=.3;r.focus=P;break;
    case 'seal2': MAC(V(SM.x+.7,SM.y-.9,SM.z+1.2),V(SM.x,SM.y-.05,SM.z),28,1,SM);r.pb='golden';break;
    case 'jp': MAC(V(drum.position.x+.9,.75,drum.position.z+1.2),V(drum.position.x,.5,drum.position.z),34,.9,drum.position.clone().setY(.5));r.pos.x-=lt*.12;break;
    case 'match': MAC(V(pool.position.x+.42,.22,pool.position.z+.5),V(pool.position.x,.1,pool.position.z),30,1,V(pool.position.x,.12,pool.position.z));break;
    case 'burner': B([-17,-.9,5],[-16,-.8,4.4],[-7,.1,1.5],40);r.dof=.4;r.focus=P.clone().add(V(-8.5,0,3));r.creep=0;r.roll=Math.sin(t*40)*.6;break;
    case 'lift': B([-14,1.6,12],[-10,2.2,13],[2,.6,0],48);r.creep=0;break;
    case 'boom': {const T=tkPos(t);r.pos=P3([P.x+1,P.y+2.4,P.z+7],[P.x+1.6,P.y+2.6,P.z+6.2],sp);r.look=P.clone().add(V(3.6,2,0));r.fov=44;r.pb='golden';r.dof=.5;r.focus=P.clone().add(V(3.6,1.6,0));r.creep=0;break}
    case 'tank': {const T=tkPos(t);r.pos=P3([P.x-26,P.y-6,P.z+9],[P.x-22,P.y-5,P.z+8],sp);r.look=P.clone().lerp(T,.45);r.fov=46;r.pb='golden';r.creep=0;break}
    case 'speed': B([14,1.5,-9],[10,1,-8],[0,0,0],44);r.pb='golden';r.roll=5;r.dof=.3;r.focus=P;break;
    case 'launch': O(SAMP,[9,1.4,11],[8,1.6,10],[0,4+lt*4,0]);r.pb='desert';r.fov=48;r.creep=0;r.dof=.3;r.focus=SAMP.clone().add(V(0,3,0));break;
    case 'climb': B([-52,-32,30],[-48,-29,28],[-22,-12,0],50);r.pb='golden';r.creep=0;break;
    case 'miss': B([-30,-6,22],[-24,-5,20],[-8,-4,0],46);r.pb='golden';r.creep=0;break;
    case 'ngebut': B([-14,.6,6],[-26,.8,9],[0,0,0],42);r.pb='golden';r.creep=0;r.roll=Math.sin(t*30)*.8;break;
    case 'bill': O(Z,[3.3,1.9,13.6],[3.3,1.9,13.2],[3.3,2.0,8.4]);r.creep=.001;break;
    case 'retire': O(HG,[0,2.2,15],[0,2.3,13],[0,1.8,-4]);r.preset=.3;r.fov=44;r.dof=.25;r.focus=bbH.position;break;
    case 'final1': r.pos=P3([D0.x+3.4,1.3,D0.z+8.2],[D0.x+2.6,1.15,D0.z+7.2],sp);r.look=V(D0.x,.8,D0.z+2.2);r.fov=42;r.dof=.45;r.focus=V(D0.x,.8,D0.z+.8);break;
    default: HOSTCAM(['sol','game1','game2'].includes(s.id));
  }
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.click(w+.45);S.splash(w+.7)}],[A('bocor'),(S,w)=>{S.splash(w+.1)}],[A('di',1),(S,w)=>{S.whoosh(w);S.jet(w,1.2)}],[A('landasan')+.5,(S,w)=>S.click(w+.2)],[A('dan',1),(S,w)=>S.pop(w+.4)],
  [A('tahun',1),(S,w)=>S.timpani(w)],[A('lockheed'),(S,w)=>S.whoosh(w)],[A('blackbird'),(S,w)=>S.clang(w,500,.3)],
  [A('terbang'),(S,w)=>{S.jet(w,2.5);S.whoosh(w+.1)}],[A('kecepatan',1),(S,w)=>{S.beep(w,1600,.1);S.beep(w+.2,1600,.1)}],[A('suara'),(S,w)=>S.thud(w,1)],[A('kilometer'),(S,w)=>S.beep(w,1400,.2)],
  [A('masalahnya'),(S,w)=>S.whoosh(w)],[A('gesekan'),(S,w)=>S.static(w,1.2)],[A('sampai'),(S,w)=>{S.beep(w,900,.08);S.beep(w+.25,1000,.08);S.beep(w+.5,1100,.08)}],
  [A('logam'),(S,w)=>S.creak(w,.6)],[A('memanjang'),(S,w)=>S.creak(w,.5)],[A('longgar'),(S,w)=>S.clang(w,700,.2)],[A('darat')-.2,(S,w)=>{S.click(w+.3);S.splash(w+.6)}],
  [A('menetes'),(S,w)=>{S.splash(w);S.click(w+.3)}],[A('panel'),(S,w)=>S.clang(w,900,.3)],[A('jp-7'),(S,w)=>S.clang(w,300,.3)],[A('yang',1),(S,w)=>S.scrape(w,.15)],[A('terbakar'),(S,w)=>{S.splash(w);S.static(w+.1,.3)}],
  [A('jadi',2),(S,w)=>{S.jet(w,3);S.whoosh(w+1.4)}],[A('lalu'),(S,w)=>S.creak(w,.4)],[A('tanker'),(S,w)=>S.clang(w,400,.3)],[A('senjata'),(S,w)=>S.timpani(w)],
  [A('lebih',2)+.3,(S,w)=>{S.whoosh(w);S.thud(w,.9)}],[A('ditembakkan'),(S,w)=>{S.whoosh(w);S.whoosh(w+.4)}],[A('kena'),(S,w)=>S.thud(w,.8)],
  [A('ngebut'),(S,w)=>{S.jet(w,1.8);S.whoosh(w)}],[A('sialnya'),(S,w)=>S.whoosh(w)],[A('mahal'),(S,w)=>S.thud(w,.7)],[A('pensiun'),(S,w)=>S.thud(w,.6)],[A('bayangkan'),(S,w)=>S.pop(w)],[A('maraton'),(S,w)=>S.pop(w)],
  [A('karena')-.15,(S,w)=>S.whoosh(w)],[A('justru'),(S,w)=>{S.click(w+.5);S.splash(w+.8)}],
];
function ambience(t){const s=shotAt(t).id;return{engine:['mach','pov','alt','nose','heat','therm','gapclose','stretch','seal','seal2','burner','lift','boom','tank','speed','climb','miss','ngebut'].includes(s)?.35:0,strain:0}}
//@@UPDATE
  const shS=shotAt(t),ltS=t-shS.t0;
  _pN=0;PUFF.forEach(m=>m.visible=false);
  const BP=bbPose(t,sid);const inBB=!HOST_SHOTS.includes(sid)&&!['y60','lock','name','retire','bill','therm','jp','match','launch'].includes(sid);bb.visible=inBB;
  if(inBB){bb.position.copy(BP.pos);bb.rotation.set(0,0,BP.pitch);bb.updateMatrixWorld(true);bb.userData.gear.visible=BP.mode!=='sky'&&!(BP.mode==='take'&&BP.pitch>.15);
    const hot=['heat','therm','gapclose','stretch','seal','seal2','ngebut'].includes(sid)?1:(['speed','climb','miss','mach','alt','nose','pov'].includes(sid)?.45:0);
    bb.userData.heat.material.opacity=['pov','therm','boom'].includes(sid)?0:hot*(.16+Math.sin(t*6)*.03);plM.emissiveIntensity=hot*(sid==='heat'||sid==='seal2'||sid==='gapclose'?.28:.15);
    bb.userData.flames.forEach((f,i)=>{f.visible=['burner','lift','ngebut','mach','speed'].includes(sid);if(f.visible){const k=sid==='ngebut'?1.7:1;f.scale.set(k*(1+Math.sin(t*40+i)*.12),1,1)}});
    if(sid==='stretch'){const k=clamp((t-A('memanjang'))/1.2);bb.scale.set(1+k*.05,1,1)}else bb.scale.set(1,1,1);
    if(['burner','lift'].includes(sid)&&BP.pos.y<3){for(let j=0;j<8;j++){const q=(t*3+j/8)%1;puff(BP.pos.clone().add(V(-9-q*9,-1.4+q*.9,(j%2?2.6:-2.6)+(Math.sin(j)*q))),.6+q*2,.5*(1-q),'#c8beb0')}}}
  // seam gap: open on the ground, closing as the skin heats, sealed in the air
  const gapNow=BP.mode==='ground'?.05:(sid==='gapclose'?lerp(.05,.0,clamp((t-A('memuai'))/1.2)):sid==='seal2'?lerp(.03,0,clamp((t-A('merapat'))/.8)):sid==='heat'?.04:0);seamGap(gapNow);wet.visible=BP.mode==='ground';
  // drips + puddles
  const dripOn=BP.mode==='ground'&&inBB;DRIP.forEach((d,i)=>{d.visible=false;if(!dripOn)return;const w=dripW(i,t);const per=i<5?1.25:1.8;const k=((t/per+i*.173)%1);const top=1.72-.38;
    d.visible=true;const ky=Math.max(0,(k-.25)/.75);d.position.set(w.x,top-(k<.25?0:ky*ky*(top-.05)),w.z);const sw=k<.25?.5+k*2:1;d.scale.set(sw,k<.25?.6+k*2:1.4,sw)});
  PUD.forEach((p,i)=>{p.visible=dripOn;if(!dripOn)return;const w=dripW(i,t);p.position.set(w.x,.08,w.z);p.scale.setScalar(.8+i*.12)});
  if(dripOn&&['m2','m1','final2','seam'].includes(sid)){const D0=dripW(0);const k=((t/1.25)%1);if(k>.92||k<.15){const q=k>.92?(k-.92)*3:(k+.08)*3;ringFx(t,V(D0.x,.09,D0.z),V(0,1,0),2,1.6,'#f0c070',.25)}}
  // hangar lamps off when retired
  lampHg.forEach(l=>l.material.color.set(sid==='retire'?'#3a3630':'#fff4d8'));hgL.intensity=sid==='retire'?60:200;
  // cockpit gauges (POV + thermometer insert)
  ckp.visible=false;
  if(ckp.visible){const m=sid==='pov'?lerp(2.2,3.2,clamp((t-shS.t0)/1.2)):3.2,km=sid==='pov'?lerp(18,24,clamp((t-shS.t0)/1.2)):24,c=sid==='therm'?lerp(120,300,clamp((t-shS.t0-.2)/1.3)):sid==='boom'?250:180;
    const big=sid==='therm'?1:0;const key=[m.toFixed(1),Math.round(km),Math.round(c/5),big].join();if(ckp.userData.k!==key){ckp.userData.k=key;drawGauges({m,km,c,big});gtex.needsUpdate=true}}
  // JP-7 match test
  match.visible=sid==='match';if(match.visible){const k=clamp((t-shS.t0-.25)/.9);match.position.set(pool.position.x+.05-k*.04,lerp(.42,.09,k*k),pool.position.z+.05);match.rotation.set(.3+k*1.2,0,.5);
    const lit=t<shS.t0+.25+.9+.15;flame.visible=lit;mL.intensity=lit?2.2:0;flame.scale.setScalar(lit?1+Math.sin(t*40)*.15:1);
    if(!lit){const q=t-(shS.t0+1.3);for(let j=0;j<4;j++)puff(V(pool.position.x+.05,.12+q*.25+j*.05,pool.position.z+.05),.03+q*.06,Math.max(0,.45-q*.25),'#cfcac4')}}
  else{flame.visible=false;mL.intensity=0}
  // tanker
  tanker.visible=['tank','boom'].includes(sid);if(tanker.visible){tanker.position.copy(tkPos(t));tanker.userData.boom.rotation.z=.55+Math.sin(t*1.3)*.015}
  // SAM launch from the ground site
  launchM.visible=sid==='launch';sam.userData.missiles[0].visible=!(sid==='launch'&&t>A('lebih',2)+.3);
  if(launchM.visible){const k=Math.max(0,t-(A('lebih',2)+.3));const base=V(0,0,0);sam.userData.missiles[0].getWorldPosition(base);const dir=V(Math.cos(.4)*.55,.83,-Math.sin(.4)*.55).normalize();
    launchM.position.copy(base).addScaledVector(dir,k*k*14);launchM.quaternion.setFromUnitVectors(V(1,0,0),dir);launchM.visible=t>A('lebih',2)+.3;
    for(let j=0;j<10;j++){const q=j/10;puff(base.clone().addScaledVector(dir,k*k*14*(1-q)).add(V(0,-.3,0)),.5+q*1.6+k*.3,Math.max(0,.55-q*.4),'#e8e2d8')}}
  // SAMs chasing (climb) and falling behind (miss)
  MISS.forEach((m,i)=>{m.visible=['climb','miss'].includes(sid);if(!m.visible)return;const k=t-A('ditembakkan')-i*.45;const P=bbPose(t,'climb').pos;const start=V(P.x-60-i*5,P.y-48,P.z+(i-1.5)*8);
    const reach=Math.min(1,Math.max(0,k)/3.2);let pos=start.clone().lerp(P.clone().add(V(-30-i*8,-8-i*3,(i-1.5)*6)),reach*(2-reach));if(k>2.6)pos.y-=(k-2.6)*(k-2.6)*6;
    m.position.copy(pos);const dir=P.clone().sub(pos).normalize();if(k>2.6)dir.y-=.6;m.quaternion.setFromUnitVectors(V(1,0,0),dir.normalize());
    for(let j=0;j<4;j++)puff(pos.clone().sub(dir.clone().multiplyScalar(2+j*2.2)),.6+j*.5,.4-j*.08,'#e8e4dc')});
  // people (3D)
  [pilot,...crew].forEach(c=>c.visible=false);
  const put=(c,x,z,st,y)=>{c.visible=true;c.position.set(x,y??0,z);billboardY(c);shadowAt(x,z);if(st)redraw(c,{...st,blink:st.blink??blinkAt(t+x)})};
  const D0=dripW(0);
  if(['m5','bucket','final1','m3'].includes(sid))put(crew[0],D0.x-.8,D0.z+4.2,{expr:sid==='m5'?(t>A('disengaja')?'wink':'smirk'):sid==='bucket'?'deadpan':'smirk',armR:sid==='m5'?[2.5,1.5]:[.3,.3],handR:sid==='m5'?'point':null,look:1,turn:sid==='bucket'?.6:.25});
  if(sid==='final1')put(pilot,D0.x+.9,D0.z+4.6,{expr:'smirk',armL:[.4,.3],look:-1,turn:-.3,talk:0});
  if(['lock','y60','name'].includes(sid))put(crew[1],HG.x+4.6,HG.z+3.4,{expr:'focus',armR:[1.4,.4],handR:'point',look:-1,turn:-.4});
  if(sid==='y60')put(crew[0],HG.x-4.4,HG.z+2.6,{expr:'grin',turn:.4});
  if(sid==='retire')put(pilot,HG.x+2.6,HG.z+5.4,{expr:'sad',armR:[2.6,.4],handR:'open',look:-1,turn:-.3});
  // a bucket under the drip
  // cards
  const show=(card,on,pos,t0,base=1,st)=>{card.visible=on;if(!on)return;card.position.copy(pos);billboardY(card);popCard(card,t,t0,base);if(st)redraw(card,st)};
  const HC=V(3.7,1.9,7.4),CPc=V(3.3,1.0,7.6);
  show(panelCard,sid==='sol',HC,shS.t0+.1,.8,{hot:0,k:+((t*.8)%1).toFixed(2)});
  show(gaugeCard,sid==='therm',CPc,shS.t0,1,{c:Math.round(lerp(120,300,clamp((t-shS.t0-.2)/1.3))/5)*5});
  show(billCard,sid==='bill',CPc,shS.t0,1,{stamp:t>A('sekali')?1:0});
  if(['game1','game2'].includes(sid))show(pantsCard,true,HC,A('bayangkan'),.8,{fit:sid==='game2'?1:0});else pantsCard.visible=false;
  // Opa (3D)
  const showH=HOST_SHOTS.includes(sid);host.visible=showH;hostShadow.visible=showH;
  if(showH){let hp=[2.7,9.0],st={expr:'smirk'};
    if(['sol','game1'].includes(sid))st={expr:'smirk',armR:[1.5,.1],handR:'point',armL:[.3,.3],handL:'baton',look:1,turn:.25};
    if(sid==='cara')st={expr:'smug',armL:[.3,.3],handL:'baton',armR:[2.4,1.4],handR:'point',look:0};
    if(sid==='sial')st={expr:'sad',armL:[.3,.3],handL:'baton'};
    if(sid==='game2')st={expr:'shock',armR:[2.4,.4],handR:'open',armL:[.3,.3],handL:'baton',look:1,turn:.25};
    const cont=['game2'].includes(sid);const pop=cont?1:backOut((t-shS.t0)/.3);
    host.scale.setScalar(Math.max(.05,pop)*1.95/1.9);host.position.set(hp[0],0,hp[1]);hostShadow.position.set(hp[0]+.12,.08,hp[1]);hostShadow.scale.set(1.1*pop,.42*pop,1);
    const talk=speaking(t)?+(.25+.75*Math.abs(Math.sin(t*15.7))).toFixed(1):0;
    redraw(host,{...st,talk,blink:blinkAt(t+1.7),bob:Math.round(Math.sin(t*3)*3)});billboardY(host)}
  // 3D text
  const bp=bb.position;
  pop3D(Y.y60,t,A('60-an'),[HG.x,8,HG.z-4],1.5,0,sid==='y60');
  pop3D(Y.bird,t,A('blackbird')-.2,[HG.x+1,4.2,HG.z-2],1.0,0,sid==='name');
  pop3D(Y.m3,t,A('tiga'),[bp.x+2,bp.y+4.2,bp.z],1.6,0,sid==='mach');
  pop3D(Y.km,t,A('dua'),[bp.x,bp.y+5,bp.z+4],1.8,0,sid==='alt');
  pop3D(Y.n4k,t,A('empat',2),[SAMP.x,9,SAMP.z],2.0,0,sid==='launch');
  pop3D(Y.zero,t,A('kena'),[bp.x-18,bp.y-7.5,bp.z+6],2.4,0,sid==='miss');
