// 952 — [UJI KONSEP] Turnamen Perang: Samurai vs Viking (babak 16 besar), 60 dtk.
// Seri: 16 pasukan legendaris dalam satu bagan; satu episode = satu pertandingan, 3 ronde berdasarkan fakta.
// Interaksi: tebak pemenang episode depan di komen, usul pasukan wildcard, final di episode 15.
// Fakta: yumi ±2 m+ (lebih tinggi dari pemanahnya); helm Viking bertanduk = mitos (kostum opera abad 19);
// zirah rantai mahal di era Viking, kebanyakan prajurit tanpa zirah logam; o-yoroi = zirah lamelar berpernis.
// VO belum ada: voice.mp3 hening, words.json = timing ESTIMASI.
//@@SET
window.HOST3D=true;
CINE={light:{sun:1.5,hemi:.6,fill:.7,el:[16,28],exp:1.05},bloom:{amt:.4,th:1},grade:{split:.4,warm:.5,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:.7,cool:.3},flash:'#ffe2b0',noHookFlash:true};
ENVOPT={particles:'ash',pN:30,birds:4,wind:.9,clouds:true};
TOWN.forEach(o=>o.visible=false);
makeGround({kind:'meadow',amp:.8,hill:30,pads:[[0,0,40]],tufts:320,rocks:30,seed:952});
makeMist([{c:V(0,0,-60),r:[120,20],n:18,s:[30,60],y:[2,18],op:.35}],{seed:952});
// ---- arena: garis tengah + panji dua kubu (polos, tanpa lambang) ----
{const ln=mesh(new THREE.PlaneGeometry(.35,26).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#f2e6c8',transparent:true,opacity:.55}),false,true);ln.position.set(0,.06,0);ln.userData.noclip=1;scene.add(ln);
 const pole=new THREE.MeshStandardMaterial({color:'#4a3424',roughness:.8});
 [[-1,'#a8281f'],[1,'#2f5d8c']].forEach(([k,c])=>[-9,-3,3,9].forEach(z=>{const p=mesh(new THREE.CylinderGeometry(.06,.07,5.4,8),pole);p.position.set(k*16,2.7,z);scene.add(p);
   const f=mesh(new THREE.PlaneGeometry(.9,2.6,1,6).translate(0,-1.3,0),new THREE.MeshStandardMaterial({color:c,roughness:.9,side:THREE.DoubleSide}));f.position.set(k*16,5.3,z+.02);f.userData.banner=1;scene.add(f)}))}
const BANNERS=[];scene.traverse(o=>{if(o.userData.banner)BANNERS.push(o)});
// panggung wasit (Opa) di belakang garis tengah
const stage=mesh(new THREE.BoxGeometry(2.6,.6,1.8),new THREE.MeshStandardMaterial({map:rep(TX.wood,2,1),color:'#7a5838',roughness:.85}));stage.position.set(0,.3,-6);scene.add(stage);
// ---- senjata (meter; ditempel di tangan tokoh 3D) ----
const WM={steel:new THREE.MeshStandardMaterial({color:'#c9ccd2',metalness:.7,roughness:.3}),wood:new THREE.MeshStandardMaterial({color:'#6a4a2e',roughness:.8}),dark:new THREE.MeshStandardMaterial({color:'#1e1a1c',roughness:.6}),
  gold:new THREE.MeshStandardMaterial({color:'#d9b04a',metalness:.6,roughness:.35}),bow:new THREE.MeshStandardMaterial({color:'#3a2418',roughness:.5}),str:new THREE.MeshBasicMaterial({color:'#e8e2d2'})};
function wpnGroup(ch,side){const C3=ch.userData.c3,h=ch.userData.h3,g=new THREE.Group();g.scale.setScalar(840/h);C3.arms[side].hand.add(g);return g}
function katana(){const g=new THREE.Group();const bl=new THREE.Mesh(new THREE.BoxGeometry(.028,.72,.008).translate(0,.5,0),WM.steel);bl.rotation.z=.04;g.add(bl);
  g.add(new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,.012,12).translate(0,.13,0),WM.gold));g.add(new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.26,8),WM.dark));return g}
function yumi(H=2.2){const g=new THREE.Group();const pts=[];for(let i=0;i<=24;i++){const u=i/24,y=(u-.36)*H;pts.push(new THREE.Vector3(-Math.sin(u*Math.PI)*.16+Math.sin(u*Math.PI*2)*.02*(u>.5?1:-1),y,0))}   // asimetris: genggaman di 1/3 bawah
  g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),40,.016,6),WM.bow));
  const s=new THREE.BufferGeometry().setFromPoints([pts[0],pts[24]]);g.add(new THREE.Line(s,new THREE.LineBasicMaterial({color:'#e8e2d2'})));g.add(new THREE.Mesh(new THREE.CylinderGeometry(.024,.024,.12,8),WM.gold));return g}
function shield(){const g=new THREE.Group();const d=new THREE.Mesh(new THREE.CylinderGeometry(.44,.44,.03,28),new THREE.MeshStandardMaterial({color:'#b9873e',roughness:.8}));g.add(d);
  const half=new THREE.Mesh(new THREE.CylinderGeometry(.435,.435,.034,28,1,false,0,Math.PI),new THREE.MeshStandardMaterial({color:'#a8281f',roughness:.85}));g.add(half);
  g.add(new THREE.Mesh(new THREE.TorusGeometry(.44,.025,6,28).rotateX(Math.PI/2),WM.dark));const b=new THREE.Mesh(new THREE.SphereGeometry(.09,14,8,0,Math.PI*2,0,Math.PI/2),WM.steel);b.position.y=-.02;b.rotation.x=Math.PI;g.add(b);return g}
function axe(){const g=new THREE.Group();g.add(new THREE.Mesh(new THREE.CylinderGeometry(.02,.022,1.4,8).translate(0,.35,0),WM.wood));
  const hd=new THREE.Shape();hd.moveTo(0,0);hd.lineTo(.2,.1);hd.quadraticCurveTo(.26,0,.22,-.16);hd.lineTo(0,-.06);const hm=new THREE.Mesh(new THREE.ExtrudeGeometry(hd,{depth:.012,bevelEnabled:false}).translate(.015,.98,-.006),WM.steel);g.add(hm);return g}
// ---- dua jagoan + pasukan ----
const samC=char3D('samurai',1.6),vikC=char3D('viking',1.75);scene.add(samC);scene.add(vikC);
const KAT=wpnGroup(samC,0);KAT.add(katana());KAT.rotation.x=Math.PI/2;
const SHD=wpnGroup(vikC,1);SHD.add(shield());
const AXE=wpnGroup(vikC,0);AXE.add(axe());AXE.rotation.x=Math.PI/2;
// tanduk (hanya untuk lelucon "mitos"): menempel di helm, lalu terlempar
const HORNS=[-1,1].map(k=>{const g=new THREE.Group();const c=new THREE.Mesh(new THREE.ConeGeometry(.05,.3,12).translate(0,.15,0),new THREE.MeshStandardMaterial({color:'#efe6d2',roughness:.6}));c.rotation.z=-k*.9;g.add(c);g.visible=false;scene.add(g);return g});
// pemanah samurai (busur di tangan kiri tokoh, tarik tali dengan kanan)
const archSrc=char3D('samurai',1.6);{const b=wpnGroup(archSrc,1);b.add(yumi(2.1));b.rotation.x=Math.PI/2;b.position.set(0,0,0)}
redraw(archSrc,{expr:'stern',fwdR:1,armR:[.15,.1],fwdL:.9,armL:[.3,1.5]});archSrc.visible=false;const NA=14,ARCH=crowd3D(archSrc,NA);
const vikSrc=char3D('viking',1.75);{const s=wpnGroup(vikSrc,1);s.add(shield());const a=wpnGroup(vikSrc,0);a.add(axe());a.rotation.x=Math.PI/2}
redraw(vikSrc,{expr:'angry',fwdR:.95,armR:[.2,.3],armL:[1.9,.8]});vikSrc.visible=false;const NV=14,VIKS=crowd3D(vikSrc,NV);
const opa=char3D('host',1.95);scene.add(opa);
// yumi berdiri (pembanding tinggi) di samping jagoan samurai
const YUMI=yumi(2.2);YUMI.position.set(-4.2,.78,3);scene.add(YUMI);
// ---- panah ----
const ARW=[...Array(28)].map(()=>{const g=new THREE.Group();g.add(new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.9,5).rotateZ(Math.PI/2),WM.wood));g.add(new THREE.Mesh(new THREE.ConeGeometry(.03,.1,6).rotateZ(-Math.PI/2).translate(.48,0,0),WM.steel));
  const f=new THREE.Mesh(new THREE.PlaneGeometry(.14,.06).translate(-.42,0,0),new THREE.MeshBasicMaterial({color:'#efe6d2',side:THREE.DoubleSide}));g.add(f);g.visible=false;scene.add(g);return g});
const FXP=fxPool(40);
// ---- HUD ----
const HUD=document.createElement('div');HUD.id='twhud';HUD.innerHTML=`<style>#twhud{position:absolute;inset:0;pointer-events:none;font-family:Poppins,sans-serif;color:#f6f0e0;z-index:6}
#twhud .score{white-space:nowrap;position:absolute;top:3.4%;left:50%;transform:translateX(-50%);display:flex;align-items:stretch;border-radius:2.2cqw;overflow:hidden;box-shadow:0 .8cqw 0 rgba(0,0,0,.45);opacity:0;font-weight:900}
#twhud .score .s{padding:1.2cqw 2.6cqw;font-size:4.2cqw;display:flex;align-items:center}#twhud .score .n{background:#141014;color:#ffd21f;font-size:6cqw;padding:.6cqw 3cqw}
#twhud .sa{background:#a8281f}#twhud .vi{background:#2f5d8c}
#twhud .round{position:absolute;top:12.5%;left:0;right:0;text-align:center;font-weight:900;font-size:5cqw;color:#141014;opacity:0}#twhud .round span{background:#ffd21f;border-radius:1.6cqw;padding:.8cqw 3cqw;box-shadow:0 .6cqw 0 #8a6a00}
#twhud .vs{position:absolute;top:14%;left:0;right:0;display:flex;justify-content:center;align-items:center;gap:3cqw;opacity:0}
#twhud .vs b{font-weight:900;font-size:7.6cqw;text-shadow:0 .8cqw 0 #000;letter-spacing:.02em}#twhud .vs i{font-style:normal;font-weight:900;font-size:7cqw;color:#141014;background:#ffd21f;border-radius:50%;width:12cqw;height:12cqw;display:flex;align-items:center;justify-content:center;box-shadow:0 .7cqw 0 #8a6a00}
#twhud .card{position:absolute;top:13%;width:56cqw;background:rgba(16,13,12,.84);border-radius:3cqw;padding:2.6cqw 3.4cqw;display:flex;flex-direction:column;gap:1.4cqw;opacity:0}
#twhud .card h3{margin:0;font-weight:900;font-size:5.6cqw}#twhud .card .it{font-size:4.1cqw;font-weight:700;display:flex;gap:2cqw;align-items:center;opacity:.15}#twhud .card .it u{text-decoration:none;color:#ffd21f;font-weight:900}
#twhud .card.l{left:5%;border-left:1.4cqw solid #a8281f}#twhud .card.r{right:5%;border-right:1.4cqw solid #2f5d8c;text-align:right}#twhud .card.r .it{justify-content:flex-end}
#twhud .myth{position:absolute;top:15%;left:0;right:0;text-align:center;opacity:0}#twhud .myth span{display:inline-block;background:#d9452e;color:#fff;font-weight:900;font-size:8cqw;border-radius:2cqw;padding:1cqw 4cqw;transform:rotate(-6deg);box-shadow:0 .8cqw 0 #6a1a10}
#twhud .cmp{position:absolute;top:12%;left:5%;right:5%;display:flex;gap:2.4cqw;opacity:0}#twhud .cmp>div{flex:1;background:rgba(16,13,12,.86);border-radius:2.6cqw;padding:2.2cqw 2.6cqw;display:flex;flex-direction:column;gap:.8cqw}
#twhud .cmp h4{margin:0;font-size:4.6cqw;font-weight:900}#twhud .cmp p{margin:0;font-size:3.6cqw;font-weight:600;line-height:1.25}#twhud .cmp .ok{color:#7fd36a;font-size:6cqw;font-weight:900}#twhud .cmp .no{color:#ff6a50;font-size:6cqw;font-weight:900}
#twhud .win{position:absolute;top:18%;left:0;right:0;text-align:center;font-weight:900;opacity:0}#twhud .win small{display:block;font-size:4.6cqw;color:#f6f0e0;letter-spacing:.2em}#twhud .win b{font-size:11cqw;color:#ffd21f;text-shadow:0 .9cqw 0 #000}
#twhud .brk{position:absolute;top:9%;left:6%;right:6%;background:rgba(14,12,12,.9);border-radius:3cqw;padding:2.6cqw 3.2cqw;display:flex;flex-direction:column;gap:1cqw;opacity:0;border:.35cqw solid #ffd21f}
#twhud .brk h3{margin:0 0 .6cqw;font-size:5cqw;font-weight:900;color:#ffd21f;text-align:center}#twhud .m{display:flex;justify-content:space-between;align-items:center;font-size:3.6cqw;font-weight:700;background:#262024;border-radius:1.4cqw;padding:.7cqw 2cqw}
#twhud .m.done{background:#3a2a1c}#twhud .m.hot{background:#ffd21f;color:#141014}#twhud .m em{font-style:normal;font-weight:900;font-size:3.2cqw}#twhud .m s{opacity:.45}
#twhud .fin{text-align:center;font-weight:900;font-size:4.2cqw;color:#ffd21f;margin-top:.6cqw}
#twhud .chips{position:absolute;top:70%;left:0;right:0;display:flex;justify-content:center;gap:4cqw;opacity:0}
#twhud .chip{border-radius:2.4cqw;padding:2.2cqw 4.4cqw;font-weight:900;font-size:5.4cqw;box-shadow:0 .7cqw 0 rgba(0,0,0,.5)}
#twhud .tag{position:absolute;padding:.6cqw 2cqw;border-radius:1.4cqw;background:#141014;color:#ffd21f;font-weight:900;font-size:4cqw;transform:translate(-50%,-50%);white-space:nowrap;display:none}
</style>
<div class="score" id="twS"><div class="s sa">SAMURAI</div><div class="n" id="twN">0 – 0</div><div class="s vi">VIKING</div></div>
<div class="round" id="twR"><span id="twRt">RONDE 1 · JARAK JAUH</span></div>
<div class="vs" id="twV"><b style="color:#ff7a64">SAMURAI</b><i>VS</i><b style="color:#8cc4ff">VIKING</b></div>
<div class="card l" id="twCS"><h3 style="color:#ff7a64">SAMURAI</h3><div class="it" id="twS1"><u>①</u> Zirah lempeng besi</div><div class="it" id="twS2"><u>②</u> Pedang katana</div><div class="it" id="twS3"><u>③</u> Busur yumi ±2 m</div></div>
<div class="card r" id="twCV"><h3 style="color:#8cc4ff">VIKING</h3><div class="it" id="twV1">Perisai bundar <u>①</u></div><div class="it" id="twV2">Kapak panjang <u>②</u></div><div class="it" id="twV3">Helm tanpa tanduk <u>③</u></div></div>
<div class="myth" id="twM"><span>✗ MITOS</span></div>
<div class="cmp" id="twC"><div style="border-top:1.2cqw solid #a8281f"><h4>SAMURAI</h4><span class="ok">✓</span><p>Zirah lempeng: kepala sampai kaki</p></div><div style="border-top:1.2cqw solid #2f5d8c"><h4>VIKING</h4><span class="no">✗</span><p>Kebanyakan baju wol. Zirah besi = mahal</p></div></div>
<div class="win" id="twW"><small>PEMENANG</small><b>SAMURAI</b></div>
<div class="brk" id="twB"><h3>TURNAMEN PERANG · 16 BESAR</h3>
<div class="m" id="twB1"><span>Samurai</span><em>vs</em><span>Viking</span></div>
<div class="m" id="twB2"><span>Mongol</span><em>vs</em><span>Sparta</span></div>
<div class="m"><span>Legiun Romawi</span><em>vs</em><span>Zulu</span></div>
<div class="m"><span>Ksatria</span><em>vs</em><span>Gurkha</span></div>
<div class="m"><span>Majapahit</span><em>vs</em><span>Aztek</span></div>
<div class="m"><span>Persia</span><em>vs</em><span>Makedonia</span></div>
<div class="m"><span>Mamluk</span><em>vs</em><span>Kozak</span></div>
<div class="m"><span>Maori</span><em>vs</em><span>? usulan kalian</span></div>
<div class="fin" id="twBf">🏆 FINAL · EPISODE 15</div></div>
<div class="chips" id="twCh"><div class="chip" style="background:#c9a44f;color:#141014">MONGOL</div><div class="chip" style="background:#a8281f;color:#fff">SPARTA</div></div>
<div class="tag" id="twT1">2 m</div><div class="tag" id="twT2">1,6 m</div>`;
frame.style.containerType='inline-size';frame.appendChild(HUD);
const $=id=>HUD.querySelector('#'+id);

//@@STORY
MUSIC_MODE='march';PRESET_B='golden';
const PROPER=new Set(['samurai','viking','mongol','sparta','opa']);const FIX={};
const TW={lawan:A('lawan'),siapa:A('siapa'),tur:A('turnamen'),opa:A('opa'),kiri:A('kiri'),zir:A('zirah'),kat:A('katana'),bus:A('busur'),leb:A('lebih'),dua:A('dua'),kanan:A('kanan'),per:A('perisai'),kap:A('kapak'),helm:A('helm'),tanpa:A('tanpa'),bert:A('bertanduk'),mitos:A('mitos'),
  r1:A('ronde'),huj:A('hujan'),s10:A('satu',2),r2:A('ronde',2),vik3:A('viking',3),tem:A('tembok'),kap2:A('kapak',2),sama:A('sama'),r3:A('ronde',3),zir2:A('zirah',2),mahal:A('mahal'),wol:A('wol'),sam4:A('samurai',4),kep:A('kepala'),
  pem:A('pemenangnya'),win:A('samurai',5),bab2:A('babak',2),mon:A('mongol'),siapa2:A('siapa',2),tulis:A('tulis'),fin:A('final')};
const t_hookEnd=TW.tur;
const S=[[0,'hook'],[TW.lawan,'vs'],[TW.siapa,'ask'],[TW.tur,'tour'],[TW.opa,'opa'],[TW.kiri,'sam'],[TW.zir,'zirah'],[TW.kat,'katana'],[TW.bus,'yumi'],[TW.leb,'tall'],[TW.kanan,'vik'],[TW.per,'shield'],[TW.kap,'axe'],[TW.helm,'helm'],[TW.bert,'horn'],[TW.mitos,'myth'],
  [TW.r1,'r1'],[TW.huj,'volley'],[TW.s10,'hit'],[TW.r2,'r2'],[TW.tem,'wall'],[TW.kap2,'chop'],[TW.sama,'score2'],[TW.r3,'r3'],[TW.mahal,'mahal'],[TW.sam4,'samarm'],[TW.pem,'drum'],[TW.win,'win'],[TW.bab2,'bracket'],[TW.mon,'next'],[TW.tulis,'ask2'],[TW.fin,'final'],[END+5,'end']];
const HOST_SHOTS=[],FLASH_FWD=[],GLIDE={},IRIS=[],WHIPS=[];
const DIPS=[],FLASHES=[[TW.mitos,.18],[TW.win,.25]],IMPACTS=[[TW.kap2+.35,.06],[TW.win,.04]];
// ---- posisi (fungsi murni dari t) ----
const SAMP=V(-3,0,3),VIKP=V(3,0,3);
const champPos=t=>{if(t<TW.tur)return[V(-1.3,0,3),V(1.3,0,3)];const r3=t>=TW.r3-.1&&t<TW.bab2;return r3?[V(-1.15,0,3.6),V(1.15,0,3.6)]:[SAMP.clone(),VIKP.clone()]};
const archXY=i=>[-7.5-(i%2)*1.2,-6+(i>>1)*1.9+(i%2)*.9];
const vikXY0=i=>[7.5+(i%2)*1.2,-6+(i>>1)*1.9+(i%2)*.9];
// ronde 1: panah (dari tiap pemanah ke barisan Viking). sebagian kena perisai, 3 Viking tumbang
const VOL=[...Array(28)].map((_,j)=>{const i=j%NA,[ax,az]=archXY(i),vi=(j*5)%NV,[vx,vz]=vikXY0(vi);const t0=TW.huj+(j%14)*.07+(j>=14?.55:0);return{t0,t1:t0+1.35,a:V(ax+.6,1.5,az),b:V(vx-.55,1.1+((j*7)%5)*.08,vz+((j*3)%3-1)*.15),vi}});
const VFALL={2:TW.s10-.6,7:TW.s10-.4,11:TW.s10-.5};
// ronde 2: tembok perisai maju; 3 samurai tumbang saat kapak menghantam
const vikX=(i,t)=>{const x0=vikXY0(i)[0];const k=smoother(seg(t,TW.r2+.2,TW.tem+.6));return lerp(x0,1.6+(i%2)*1.1,k)};
const vikZ=(i,t)=>{const z0=vikXY0(i)[1];const k=smoother(seg(t,TW.r2+.2,TW.tem+.6));return lerp(z0,-6+(i>>1)*1.5+(i%2)*.75,k)};
const archX=(i,t)=>{const x0=archXY(i)[0];const k=smoother(seg(t,TW.r2+.6,TW.tem+.8));return lerp(x0,-1.6-(i%2)*1.1,k)};
const archZ=(i,t)=>{const z0=archXY(i)[1];const k=smoother(seg(t,TW.r2+.6,TW.tem+.8));return lerp(z0,-6+(i>>1)*1.5+(i%2)*.75,k)};
const SFALL={4:TW.kap2+.3,8:TW.kap2+.45,9:TW.kap2+.6};
const score=t=>t<TW.s10?'0 – 0':t<TW.sama?'1 – 0':t<TW.win?'1 – 1':'2 – 1';
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:.55,pb:'golden',creep:0,pos:V(0,0,0),look:V(0,0,0)};
  const O=(a,b,l,f)=>{r.pos=P3(a,b,sp);r.look=V(...l);if(f)r.fov=f};
  const [sp0,vp0]=champPos(t);
  switch(s.id){
    case 'hook': O([3.6,1.8,4.6],[3.3,1.7,4.2],[-1.3,1.15,2.8],40);r.pos.add(CAM.shake(t,.01,1,2));break;
    case 'vs': O([-3.6,1.8,4.6],[-3.3,1.7,4.2],[1.3,1.15,2.8],40);break;
    case 'ask': O([0,4.2,11],[0,3,8.6],[0,1,1.5],46);break;
    case 'tour': O([0,30,30],[3,34,32],[0,0,-1],46);break;
    case 'opa': O([1.2,2.6,-1.4],[.8,2.5,-2.1],[0,2.2,-6],42);break;
    case 'sam': O([-1.2,1.3,7.6],[-1.7,1.25,7],[-3,1,3],40);break;
    case 'zirah': O([-2.1,1.25,5.1],[-2.3,1.15,4.7],[-3,1.05,3],38);break;
    case 'katana': O([-1.6,1.6,5.4],[-1.9,1.7,5],[-3,1.3,3],40);break;
    case 'yumi': O([-2.4,1.5,7.2],[-2.8,1.4,6.6],[-3.6,1.15,3],42);break;
    case 'tall': O([-2.8,1.3,9.4],[-3.1,1.3,9.9],[-3.5,1.75,3],44);break;
    case 'vik': O([1.2,1.4,7.6],[1.7,1.3,7],[3,1.05,3],40);break;
    case 'shield': O([2.2,1.2,5.6],[2.4,1.15,5.1],[3,1.05,3],40);break;
    case 'axe': O([1.7,1.6,5.8],[2,1.8,5.4],[3,1.5,3],42);break;
    case 'helm': O([2.4,1.75,4.6],[2.5,1.75,4.3],[3,1.62,3],34);break;
    case 'horn': O([2.45,1.78,4.4],[2.5,1.8,4.2],[3,1.66,3],34);break;
    case 'myth': O([2.4,1.8,4.5],[2.2,1.9,5],[3,1.6,3],38);break;
    case 'r1': O([-2,2.6,9],[-2.6,2.8,9.6],[-8,1.2,-1],46);break;
    case 'volley': {const k=sp;r.pos=V(lerp(-10.5,-9.5,k),1.7,4.5);r.look=V(lerp(-2,2,k),lerp(3.2,4.2,k),-1);r.fov=50}break;
    case 'hit': O([3,1.6,6.5],[3.4,1.5,6],[8,1,-1],42);break;
    case 'r2': O([-2.5,1.9,7.5],[-2,1.7,6.5],[6,1.2,-1],46);break;
    case 'wall': O([-.8,1,4.6],[-.6,.9,4],[1.6,1,-1],46);break;
    case 'chop': O([-.4,1.7,3.6],[-.3,1.5,3.3],[1.2,1.2,-1],48);if(lt>.3&&lt<.9)r.pos.add(CAM.shake(t,.07,1,9));break;
    case 'score2': O([0,7,13],[0,7.5,14],[0,1,-1],46);break;
    case 'r3': O([0,1.6,11.8],[0,1.5,10.8],[0,1.2,3.6],40);break;
    case 'mahal': O([.6,1.25,7.4],[.7,1.2,6.8],[1.15,1.0,3.6],40);break;
    case 'samarm': {const k=sp;r.pos=V(-1.1,lerp(1.7,.8,k),5.6);r.look=V(-1.15,lerp(1.5,.4,k),3.6);r.fov=38}break;
    case 'drum': O([0,1.4,11.6],[0,1.4,10],[0,1.25,3.6],40);r.pos.add(CAM.shake(t,.006,1,3));break;
    case 'win': O([-.4,1.1,7.4],[-.2,1,8.2],[-1.1,1.4,3.6],42);break;
    case 'bracket': O([0,16,22],[0,18,24],[0,0,-1],46);break;
    case 'next': O([0,3,-12],[0,3.4,-16],[0,3,-40],44);break;
    case 'ask2': O([0,3.4,-14],[0,3.6,-17],[0,3,-40],44);break;
    case 'final': O([.9,2.3,-2.6],[.7,2.25,-3.1],[0,2.1,-6],40);break;
    default: O([0,6,16],[0,6,16],[0,1,0],40);
  }
  r.pos.add(CAM.hand(t,r.pos,r.look,.003,s.i));
  return {...r,shot:s};
}
function ambience(t){return{engine:0,strain:0,beds:{wind:.35}}}
const SUBJ={};const QA_OK={'*':[]};
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.wind(w,4,.5);S.horn&&S.horn(w+.2,1.2)}],[TW.lawan,(S,w)=>S.clang(w,700,.4)],[TW.tur,(S,w)=>S.paper(w+.2)],[TW.opa,(S,w)=>S.pop(w)],
  [TW.kat,(S,w)=>S.scrape(w,.5)],[TW.per,(S,w)=>S.thud(w,.6)],[TW.kap,(S,w)=>S.clang(w,420,.35)],[TW.bert,(S,w)=>S.pop(w)],[TW.mitos,(S,w)=>{S.crash(w,.35);S.pop(w+.1)}],
  [TW.r1,(S,w)=>S.horn&&S.horn(w,.8)],[TW.s10,(S,w)=>S.thud(w,.5)],[TW.r2,(S,w)=>{S.horn&&S.horn(w,.8);S.steps(w+.2,3,.6,.8,1)}],[TW.tem,(S,w)=>S.rumble(w,1.5,.6)],
  [TW.kap2+.3,(S,w)=>{S.clang(w,380,.7);S.thud(w+.05,1.1)}],[TW.sama,(S,w)=>S.clang(w,520,.3)],[TW.r3,(S,w)=>S.horn&&S.horn(w,.8)],[TW.mahal,(S,w)=>S.click(w)],
  [TW.pem,(S,w)=>S.heartbeat(w,1.2)],[TW.win,(S,w)=>{S.cheer(w,2.6,.9);S.boom(w,.4)}],[TW.bab2,(S,w)=>S.paper(w)],[TW.mon,(S,w)=>S.clang(w,600,.4)],[TW.tulis,(S,w)=>S.pop(w)],[TW.fin,(S,w)=>S.pop(w)],
];
VOL.forEach((v,j)=>j%4||SFX_EVENTS.push([v.t0,(S,w)=>S.whistle(w,.4,.2)]));
VOL.forEach((v,j)=>j%5||SFX_EVENTS.push([v.t1,(S,w)=>S.thud(w,.25)]));
//@@UPDATE
  const shS=shotAt(t);hostDo(t,shS,false,'point',false);FXP.reset();
  const [sp0,vp0]=champPos(t);
  // ---- jagoan ----
  {const champs=!['r1','volley','hit','r2','wall','chop','score2','next','ask2'].includes(sid);samC.visible=champs;vikC.visible=champs;
   if(champs){const r3=t>=TW.r3-.1&&t<TW.bab2,win=t>TW.win;
    const sst=win?{expr:'grin',armL:[2.6,.3],fwdL:0,armR:[.3,.2]}:sid==='katana'?{expr:'stern',fwdL:.9,armL:[.2,.4],armR:[.2,.2]}:{expr:'stern',fwdL:.55,armL:[.15,.3],armR:[.2,.2]};
    putC(samC,sp0.x,sp0.z,{...sst,face:r3?(win?.2:.3):.85},t);
    KAT.rotation.x=win?-Math.PI/2*0+Math.PI*.95:Math.PI/2;
    const down=t>=TW.r3-.1;SHD.rotation.z=down?Math.PI/2:0;const vst=t>TW.win?{expr:'sad',fwdR:0,armR:[.25,.2],armL:[.15,.2]}:down?{expr:sid==='mahal'?'worried':'angry',fwdR:0,armR:[.25,.2],armL:[.3,.4]}:sid==='axe'?{expr:'angry',fwdR:.9,armR:[.2,.3],armL:[2.1,.6]}:{expr:sid==='myth'?'deadpan':'angry',fwdR:.9,armR:[.2,.3],armL:[.4,.5]};
    putC(vikC,vp0.x,vp0.z,{...vst,face:r3?-.3:-.85},t);
    // tanduk: muncul di "bertanduk", terlempar di "mitos"
    const C3=vikC.userData.c3;C3.hat.updateMatrixWorld(true);HORNS.forEach((h,k)=>{const on=t>TW.bert+.1&&t<TW.mitos+1.4&&vikC.visible;h.visible=on;if(!on)return;
      const base=new THREE.Vector3((k?1:-1)*90,-30,0).applyMatrix4(C3.hat.matrixWorld);const g=Math.max(0,t-TW.mitos-.1);const pop=backOut(clamp((t-TW.bert-.1)/.3));
      h.position.copy(base).add(V((k?1:-1)*g*2.2,g*3.2-g*g*6,g*1.2));h.rotation.set(g*6,vikC.rotation.y,(k?-1:1)*g*9);h.scale.setScalar(pop)})}else HORNS.forEach(h=>h.visible=false)}
  YUMI.visible=['yumi','tall'].includes(sid);YUMI.rotation.y=.4;
  // ---- pasukan ----
  {const show=['hook','vs','ask','tour','r1','volley','hit','r2','wall','chop','score2','bracket','sam','vik'].includes(sid);
   ARCH.forEach((o,i)=>{o.visible=show;if(!show)return;const x=archX(i,t),z=archZ(i,t),mv=t>TW.r2+.6&&t<TW.tem+.8;o.position.set(x,mv?Math.abs(Math.sin(t*7+i))*.06:0,z);o.rotation.set(0,Math.PI/2-.35,0);
     const ft=SFALL[i];if(ft&&t>ft){const f=smoother(clamp((t-ft)/.4));o.rotation.z=f*1.4;o.position.y=-f*.05}o.updateMatrixWorld()});
   VIKS.forEach((o,i)=>{o.visible=show;if(!show)return;const x=vikX(i,t),z=vikZ(i,t),mv=t>TW.r2+.2&&t<TW.tem+.6;o.position.set(x,mv?Math.abs(Math.sin(t*7+i))*.06:0,z);o.rotation.set(0,-Math.PI/2+.35,0);
     const ft=VFALL[i];if(ft&&t>ft&&t<TW.r2){const f=smoother(clamp((t-ft)/.4));o.rotation.z=f*1.4}if(t>TW.r2&&ft)o.visible=false;
     if(sid==='chop'&&t>TW.kap2)o.rotation.x=-Math.max(0,Math.sin((t-TW.kap2)*9+i))*.18;o.updateMatrixWorld()})}
  // ---- panah ----
  {let k=0;VOL.forEach(v=>{const a=(t-v.t0)/(v.t1-v.t0);if(a<0||k>=ARW.length)return;if(a>1&&t>TW.r2)return;const g=ARW[k++];g.visible=true;const q=clamp(a);
     const p=v.a.clone().lerp(v.b,q);p.y+=Math.sin(q*Math.PI)*7.5;g.position.copy(p);const d=v.b.clone().sub(v.a);g.rotation.set(0,Math.atan2(-d.z,d.x),Math.cos(q*Math.PI)*1.1)});for(;k<ARW.length;k++)ARW[k].visible=false}
  // ---- Opa (wasit di panggung) ----
  {const on=['opa','tour','final','ask','r3','bracket'].includes(sid);opa.visible=on;if(on){const pop=sid==='opa'?backOut(clamp((t-TW.opa)/.3)):1;opa.scale.setScalar(pop);
    putC(opa,0,-6,{expr:sid==='final'?'wink':'smirk',armR:sid==='final'||sid==='opa'?[1.2,.3]:[.3,.2],handR:sid==='final'?'point':'baton',fwdR:sid==='final'?.8:0,armL:[.2,.1]},t,.6)}}
  // panji berkibar
  BANNERS.forEach((b,i)=>{b.rotation.y=Math.sin(t*2.2+i)*.35});
  // confetti emas saat menang
  if(t>TW.win&&t<TW.win+2.2){const a=t-TW.win;for(let j=0;j<10;j++){const ang=j*.63+a;FXP.puff(V(-1.15+Math.cos(ang)*(1+a*1.4),2.6+a*1.2-((j*7)%5)*.3,3.6+Math.sin(ang)*(1+a)),.1,.9*(1-a/2.2),j%2?'#ffd21f':'#ff7a64',1)}}
  // ---- HUD ----
  {const fade=(el,a,b)=>{el.style.opacity=clamp((t-a)/.25)*clamp((b-t)/.25)};
   {const nx=t>TW.mon-.1;$('twV').style.opacity=Math.max(clamp((t-TW.lawan)/.25)*clamp((TW.tur-.05-t)/.25),clamp((t-TW.mon)/.25)*clamp((TW.fin-t)/.25));const k=nx?'n':'o';if($('twV').dataset.k!==k){$('twV').dataset.k=k;$('twV').innerHTML=nx?'<b style="color:#e8c46a">MONGOL</b><i>VS</i><b style="color:#ff7a64">SPARTA</b>':'<b style="color:#ff7a64">SAMURAI</b><i>VS</i><b style="color:#8cc4ff">VIKING</b>'}}fade($('twS'),TW.r1,TW.win-.05);$('twN').textContent=score(t);
   const rt=t<TW.r2?'RONDE 1 · JARAK JAUH':t<TW.r3?'RONDE 2 · JARAK DEKAT':'RONDE 3 · ZIRAH';$('twRt').textContent=rt;
   $('twR').style.opacity=Math.max(clamp((t-TW.r1)/.2)*clamp((TW.huj+.6-t)/.2),clamp((t-TW.r2)/.2)*clamp((TW.tem-t)/.2),clamp((t-TW.r3)/.2)*clamp((TW.zir2+.6-t)/.2));
   fade($('twCS'),TW.kiri,TW.kanan-.1);[[1,TW.zir],[2,TW.kat],[3,TW.bus]].forEach(([n,a])=>$('twS'+n).style.opacity=t>a?1:.18);
   fade($('twCV'),TW.kanan,TW.bert-.1);[[1,TW.per],[2,TW.kap],[3,TW.helm]].forEach(([n,a])=>$('twV'+n).style.opacity=t>a?1:.18);
   fade($('twM'),TW.mitos,TW.r1-.1);fade($('twC'),TW.zir2+.6,TW.pem-.1);fade($('twW'),TW.win+.1,TW.bab2-.1);
   fade($('twB'),TW.bab2,TW.mon+.8);$('twB1').className='m done';$('twB1').innerHTML=t>TW.bab2?'<span>Samurai ✓</span><em>2–1</em><span><s>Viking</s></span>':'<span>Samurai</span><em>vs</em><span>Viking</span>';
   $('twB2').className=t>TW.bab2+.9?'m hot':'m';
   $('twCh').style.opacity=clamp((t-TW.mon)/.3)*clamp((TW.fin-t)/.3);
   // tag tinggi (yumi vs samurai)
   camera.updateMatrixWorld();const W=frame.clientWidth,H=frame.clientHeight;const tag=(el,p,on)=>{const q=p.clone().project(camera);el.style.display=on&&q.z<1&&Math.abs(q.x)<.95&&Math.abs(q.y)<.95?'block':'none';el.style.left=(q.x*.5+.5)*W+'px';el.style.top=(-q.y*.5+.5)*H+'px'};
   const tl=sid==='tall'&&t>TW.dua-.2;tag($('twT1'),V(-4.2,2.45,3).applyAxisAngle(V(0,1,0),0),tl);tag($('twT2'),V(-3,1.85,3),tl)}
