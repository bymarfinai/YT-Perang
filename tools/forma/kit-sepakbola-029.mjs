// Episode 029 — Football War, civilian stadium and rural environment (1969).
// Historical context: https://artsandculture.google.com/asset/estadio-azteca-compa%C3%B1ia-mexicana-aerofoto/3AFqaBQr-Mv7Ag
// https://www.eluniversal.com.mx/galeria/metropoli/cdmx/2016/05/28/la-ciudad-en-el-tiempo-estadio-azteca-50-anos/
// https://nationalfootballmuseum.com/stories/when-football-came-home-the-60th-anniversary-of-1966/
// https://prahadigital.org/s/flmm_en/item?uid=a9c51b45-2927-11ef-a756-0242ac190002
// Generic period-inspired forms, not surveyed stadium or identified match equipment.
// Sizes, colors, side/rear details inferred. No logos, flags, signage text or scene changes.
import fs from 'node:fs';
const OUT='assets/forma/src';
fs.mkdirSync(OUT,{recursive:true});
const f=n=>String(+n.toFixed(6));
const t=a=>'('+a.map(f).join(',')+')';
const P={concrete:[.48,.46,.40],stone:[.50,.47,.40],plaster:[.66,.61,.48],brick:[.31,.16,.10],
 wood:[.31,.18,.10],planks:[.40,.27,.15],siding:[.42,.37,.25],tiles:[.42,.18,.10],shingle:[.22,.24,.22],
 paint:[.57,.60,.55],iron:[.17,.20,.19],zinc:[.42,.44,.42],trim:[.20,.24,.20],black:[.045,.045,.04],
 glass:[.08,.13,.15],skyglass:[.82,.69,.42],rope:[.65,.60,.47],canvas:[.59,.47,.32],brass:[.46,.31,.13]};
class Kit {
 constructor(key,note){
  this.key=key;
  this.i=0;
  this.L=['# '+key+' (dibuat oleh tools/forma/kit-sepakbola-029.mjs; edit generatornya, bukan file ini)','# '+note,'# Meter; depan -Y; ukuran, warna, sisi tersembunyi perkiraan.'];
 }
 add(n,m,s,c=P[m]){
  this.L.push(n+'_'+String(++this.i).padStart(4,'0')+' = '+s+' | mat("'+m+'", color='+t(c)+', roughness='+
    (m==='glass'||m==='skyglass'?'.26':'.84')+')');
 }
 box(n,m,x,y,z,w,d,h,rot=[0,0,0],bevel=0,c){
  this.add(n,m,'box'+t([w,d,h])+(bevel?' | bevel(sharp,'+f(bevel)+')':'')+' | rot'+t(rot)+' | move'+t([x,y,z]),c);
 }
 cyl(n,m,x,y,z,r,h,a='z',c){
  this.add(n,m,'cyl('+f(r)+','+f(h)+',axis='+a+',segs=32) | move'+t([x,y,z]),c);
 }
 rod(n,m,a,b,w,c){
  const [dx,dy,dz]=b.map((v,i)=>v-a[i]);
  this.box(n,m,...a.map((v,i)=>(v+b[i])/2),Math.hypot(dx,dy,dz)+w,w,w,[0,-Math.atan2(dz,Math.hypot(dx,dy))*180/Math.PI,Math.atan2(dy,dx)*180/Math.PI],0,c);
 }
 ring(n,m,x,y,z,r,w,a='z',c){
  this.add(n,m,'torus('+f(r)+','+f(w)+',segs=48)'+(a==='y'?' | rot(90,0,0)':a==='x'?' | rot(0,90,0)':'')+' | move'+t([x,y,z]),c);
 }
 save(){fs.writeFileSync(OUT+'/'+this.key+'.forma',this.L.join('\n')+'\n');}
}
// Stadium module: open concrete terrace, continuous stairs, aisle and rear arcade.
{
 const k=new Kit('tribun-stadion-1969','Modul tribun beton terbuka, bangku panjang, tangga, pagar dan arcade belakang; stadion generik era 1960-an.');
 const W=18,N=9,step=.90,rise=.47;
 k.box('foundation','concrete',0,0,.15,W,9.5,.3);
 for(let j=0;j<N;j++){
  const y=-3.6+j*step,z=.35+j*rise;
  for(const q of [-1,1]){
   k.box('terrace','concrete',q*4.9,y,z/2,8.05,.91,z);
   k.box('bench','wood',q*4.9,y+.20,z+.10,7.82,.31,.17,[0,0,0],.025,[.40,.28,.16]);
   for(const x of [q*1.0,q*8.6])k.box('bench_support','concrete',x,y+.20,z+.025,.19,.29,.20);
  }
  for(let h=0;h<2;h++){
   const zz=.35+(j*2+h)*rise/2;
   k.box('stair','concrete',0,y-.225+h*.45,zz/2,1.75,.45,zz);
  }
 }
 for(const q of [-1,1]){
  for(let j=0;j<N;j++){
   const y=-3.6+j*.9,z=.35+j*.47;
   k.rod('outer_rail_post','iron',[q*8.95,y,z],[q*8.95,y,z+1.0],.065);
   k.rod('aisle_post','iron',[q*.92,y,z],[q*.92,y,z+.95],.06);
  }
  k.rod('outer_rail','iron',[q*8.95,-3.6,1.35],[q*8.95,3.6,5.11],.08);
  k.rod('aisle_rail','iron',[q*.92,-3.6,1.3],[q*.92,3.6,5.06],.07);
 }
 k.box('rear_beam','concrete',0,4.2,3.97,18,.62,.44);
 for(const x of [-8.6,-4.3,0,4.3,8.6])k.box('rear_pier','concrete',x,4.6,1.95,.65,.73,3.9,[0,0,0],.035);
 k.box('rear_walk','concrete',0,4.55,4.03,18,1.10,.25);
 for(let j=0;j<=12;j++)k.rod('rear_post','iron',[-8.8+j*1.47,5.0,4.15],[-8.8+j*1.47,5.0,5.18],.065);
 k.rod('rear_rail','iron',[-8.8,5,5.18],[8.8,5,5.18],.075);
 k.rod('rear_rail','iron',[-8.8,5,4.70],[8.8,5,4.70],.06);
 k.save();
}
// Roofed stand module for visual variation.
{
 const k=new Kit('tribun-stadion-atap-1969','Tribun kecil beratap seng, tangga samping, struktur belakang; tidak mereplikasi stadion tertentu.');
 const W=12;
 k.box('base','concrete',0,0,.13,12,5.3,.26);
 for(let j=0;j<6;j++){
  const y=-2.0+j*.78,h=.35+j*.48;
  k.box('tier','concrete',0,y,h/2,W,.79,h);
  k.box('seat','wood',0,y+.18,h+.10,10.6,.29,.17,[0,0,0],.02,[.41,.27,.14]);
  for(const q of [-1,1])k.box('stair','concrete',q*5.65,y-.15,h/2,.62,.75,h);
 }
 for(const x of [-5.7,-2.85,0,2.85,5.7]){
  k.box('column','concrete',x,2.50,2.4,.32,.36,4.8);
  k.rod('canopy_support','iron',[x,2.50,4.55],[x,-2.75,4.25],.18);
  k.rod('brace','iron',[x,2.50,3.7],[x,.85,4.46],.12);
 }
 k.box('roof','zinc',0,-.05,4.55,12.5,5.7,.15,[3,0,0]);
 for(let j=0;j<25;j++)k.rod('roof_rib','iron',[-6+j*.5,-2.86,4.48],[-6+j*.5,2.76,4.78],.055);
 k.box('rear_wall','plaster',0,2.58,1.35,12,.18,2.70);
 for(const x of [-4,-1.3,1.3,4]){
  k.box('rear_frame','wood',x,2.69,1.45,1.2,.09,.85);
  k.box('rear_glass','glass',x,2.74,1.45,1.0,.035,.65);
 }
 for(const q of [-1,1]){
  k.rod('side_rail','iron',[q*6,-2.0,1.30],[q*6,1.9,3.70],.07);
  for(let j=0;j<6;j++)k.rod('post','iron',[q*6,-2+j*.78,.35+j*.48],[q*6,-2+j*.78,1.30+j*.48],.06);
 }
 k.save();
}
// Period-style brown leather ball. Surface seams follow a cube-sphere, not exact match-ball panel pattern.
{
 const k=new Kit('barang-bola-kulit-1969','Bola kulit generik 1960-an, panel memanjang, garis jahitan; pola artistik bukan identifikasi bola pertandingan.');
 const R=.11,C=[.46,.26,.12];
 k.add('leather','canvas','sphere(.11,segs=64) | move(0,0,.11)',C);
 const p=(a,b,c)=>{const l=Math.hypot(a,b,c);return [R*a/l,R*b/l,.11+R*c/l];};
 for(let axis=0;axis<3;axis++)for(const q of [-1,1]){
  const face=(u,v)=>{const x=[0,0,0];x[axis]=q;x[(axis+1)%3]=u;x[(axis+2)%3]=v;return p(...x);};
  for(const u of [-1,-.33,.33,1])for(let j=0;j<16;j++)k.rod('seam','black',face(u,-1+j/8),face(u,-1+(j+1)/8),.0017,[.16,.075,.035]);
  for(const v of [-1,1])for(let j=0;j<16;j++)k.rod('seam','black',face(-1+j/8,v),face(-1+(j+1)/8,v),.0017,[.16,.075,.035]);
 }
 k.save();
}
// Goal with three-dimensional rope mesh, separate net part for future pose.
{
 const k=new Kit('barang-gawang-sepakbola-klasik','Gawang putih dan jaring tali dekoratif; aset olahraga generik.');
 const W=7.32,H=2.44,D=1.55;
 for(const x of [-W/2,W/2]){
  k.cyl('post','paint',x,0,H/2,.06,H,'z',[.76,.75,.69]);
  k.rod('brace','iron',[x,0,H],[x,D,.06],.045);
  k.rod('foot','iron',[x,0,.04],[x,D,.04],.065);
 }
 k.rod('crossbar','paint',[-W/2,0,H],[W/2,0,H],.12,[.76,.75,.69]);
 k.rod('rear_foot','iron',[-W/2,D,.04],[W/2,D,.04],.065);
 for(let j=0;j<=36;j++){
  const x=-W/2+j*W/36;
  k.rod('r_net_line','rope',[x,0,H],[x,D,.04],.019);
 }
 for(let j=0;j<=12;j++){
  const u=j/12;
  const y=D*u,z=H+(0.04-H)*u;
  k.rod('r_net_cross','rope',[-W/2,y,z],[W/2,y,z],.019);
 }
 for(const x of [-W/2,W/2]){
  for(let j=1;j<=12;j++){
   const u=j/12,z=H*u;
   k.rod('r_net_side','rope',[x,0,z],[x,D*(1-u),z],.019);
  }
 }
 k.save();
}
// Stadium lighting tower: generic decorative lattice, blank lamp housings, no electrical design.
{
 const k=new Kit('menara-lampu-stadion-klasik','Menara lampu stadion generik era 1960-an; rangka silang dan bank lentera, bukan desain struktural atau listrik.');
 k.box('base','concrete',0,0,.20,2.0,2.0,.40,[0,0,0],.05);
 for(const x of [-.65,.65])for(const y of [-.65,.65])k.rod('upright','iron',[x,y,.4],[x*.62,y*.62,13.3],.14);
 for(let j=0;j<8;j++){
  const z=.4+j*1.58,z2=z+1.58,a=.65*(1-j*.045),b=.65*(1-(j+1)*.045);
  for(const q of [-1,1]){
   k.rod('crossbrace','iron',[-a,q*a,z],[b,q*b,z2],.075);
   k.rod('crossbrace','iron',[q*a,-a,z],[q*b,b,z2],.075);
   k.rod('horizontal','iron',[-a,q*a,z],[a,q*a,z],.095);
   k.rod('horizontal','iron',[q*a,-a,z],[q*a,a,z],.095);
  }
 }
 k.box('platform','iron',0,0,13.35,2.10,1.8,.15);
 k.box('bank_frame','iron',0,-.3,14.45,3.4,.28,2.18,[0,0,0],.06);
 for(let i=0;i<3;i++)for(let j=0;j<5;j++){
  const x=-1.28+j*.64,z=13.8+i*.65;
  k.box('housing','zinc',x,-.50,z,.57,.36,.52,[0,0,0],.045);
  k.box('reflector','black',x,-.69,z,.48,.055,.43,[0,0,0],.035);
  k.box('r_lamps_face','skyglass',x,-.725,z,.32,.03,.27,[0,0,0],.025);
 }
 k.save();
}
// Blank scoreboard prop; scores/text added via hias later.
{
 const k=new Kit('barang-papan-skor-stadion','Papan skor analog generik, panel kosong, bingkai, kaki dan panel belakang; tanpa angka atau logo mesh.');
 for(const x of [-3.8,3.8]){
  k.box('foot','concrete',x,0,.20,1.5,1.5,.40);
  k.box('post','iron',x,0,3.0,.35,.40,5.6);
 }
 k.box('frame','iron',0,0,5.9,9.5,.65,3.40,[0,0,0],.09);
 k.box('blank_face','black',0,-.34,5.9,9.12,.055,3.06,[0,0,0],.035);
 for(const x of [-4.62,4.62])k.box('border','brass',x,-.39,5.9,.12,.07,3.18);
 for(const z of [4.37,7.43])k.box('border','brass',0,-.39,z,9.32,.07,.12);
 k.box('rear_service','trim',0,.36,5.9,2.8,.12,2.45);
 for(let j=0;j<7;j++)k.box('rear_vent','black',3.0,.37,5.25+j*.17,1.5,.05,.07);
 k.save();
}
// Two distinct rural houses, inspired by Central American adobe/wood rural architecture.
function house(k,W,D,H,wall,roof,raised){
 const floor=raised?.42:0;
 if(raised){
  for(const x of [-W/2+.35,0,W/2-.35])for(const y of [-D/2+.35,D/2-.35])k.box('pier','stone',x,y,.21,.42,.42,.42);
  k.box('floor','wood',0,0,.43,W,D,.16);
 }else k.box('plinth','stone',0,0,.14,W+.12,D+.12,.28);
 function face(n,x,y,a,w,ops){
  const r=a*Math.PI/180,p=(u,v,z)=>[x+u*Math.cos(r)-v*Math.sin(r),y+u*Math.sin(r)+v*Math.cos(r),z+floor];
  const b=(name,m,u,v,z,ww,dd,hh,c)=>k.box(name,m,...p(u,v,z),ww,dd,hh,[0,0,a],0,c);
  let s='box'+t([w,.34,H])+' | move(0,.17,'+f(H/2)+')';
  for(const [u,z,ww,hh] of ops)s+=' | cut(box'+t([ww,.44,hh])+', at=['+t([u,.17,z])+'])';
  k.add(n,wall,s+' | rot(0,0,'+a+') | move'+t([x,y,floor]));
  for(const [u,z,ww,hh,door] of ops){
   b('recess',door?'wood':'black',u,.27,z,ww-.045,.055,hh-.045);
   for(const q of [-1,1])b('jamb','wood',u+q*(ww/2-.05),.16,z,.10,.14,hh);
   b('lintel','wood',u,.1,z+hh/2+.06,ww+.15,.20,.13);
   if(door){
    for(let j=1;j<5;j++)b('board','wood',u-ww/2+j*ww/5,.20,z,.045,.05,hh-.09);
    b('handle','iron',u+ww*.31,.16,z-.1,.07,.08,.13);
   }else{
    b('sill','wood',u,-.06,z-hh/2-.045,ww+.18,.25,.11);
    for(const q of [-1,1]){
     b('shutter','wood',u+q*(ww/2+.18),-.055,z,.32,.095,hh);
     for(let j=0;j<4;j++)b('shutter_line','trim',u+q*(ww/2+.18),-.11,z-hh/2+.16+j*(hh-.3)/3,.28,.035,.045);
    }
   }
  }
  if(raised)for(let j=1;j<12;j++){
   const z=j*H/12;
   let spans=[[-w/2,w/2]];
   for(const [u,zc,ww,hh] of ops)if(Math.abs(z-zc)<hh/2+.06){
    spans=spans.flatMap(([lo,hi])=>[[lo,Math.min(hi,u-ww/2-.02)],[Math.max(lo,u+ww/2+.02),hi]].filter(([l,r])=>r-l>.05));
   }
   for(const [lo,hi] of spans)b('siding_course','wood',(lo+hi)/2,.015,z,hi-lo,.03,.035);
  }
 }
 face('front',0,-D/2,0,W,[[-W*.28,1.48,1.05,1.08],[.3,1.05,.93,2.0,true],[W*.30,1.48,.95,1.08]]);
 face('rear',0,D/2,180,W,[[-W*.27,1.52,.85,.92],[W*.24,1.05,.85,2,true]]);
 for(const q of [-1,1])face('side',q*W/2,0,q*90,D,[[0,1.46,.87,1.03]]);
 const z=H+floor,R=raised?1.05:1.55;
 k.add('roof',roof,'extrude2d(['+[[-W/2-.42,0],[W/2+.42,0],[0,R]].map(t).join(',')+'],'+f(-D/2-.45)+','+f(D/2+.45)+') | rot(90,0,0) | move'+t([0,0,z]));
 for(const q of [-1,1])for(let j=1;j<9;j++){
  const u=q*(W/2+.42)*j/9,h=z+R*(1-j/9)+.035;
  k.rod('roof_course',roof,[u,-D/2-.45,h],[u,D/2+.45,h],.07);
 }
 k.rod('ridge',roof,[0,-D/2-.45,z+R+.05],[0,D/2+.45,z+R+.05],.13);
}
{
 const k=new Kit('fasad-rumah-adobe-honduras','Rumah adobe generik Honduras, atap genteng, bukaan, serambi dan cerobong dapur belakang.');
 house(k,7.8,5.9,2.85,'plaster','tiles',false);
 k.box('porch','concrete',0,-3.7,.13,7.2,1.40,.26);
 k.box('porch_roof','tiles',0,-3.72,2.67,7.6,1.75,.15,[9,0,0]);
 for(const x of [-3.25,3.25])k.box('porch_post','wood',x,-4.2,1.39,.17,.17,2.5);
 k.box('rear_annex','plaster',-2.1,3.6,1.1,2.4,1.45,2.2);
 k.box('rear_roof','tiles',-2.1,3.6,2.25,2.75,1.7,.15,[10,0,0]);
 k.box('chimney','plaster',-2.8,2.2,3.65,.44,.53,1.60);
 k.box('chimney_cap','stone',-2.8,2.2,4.47,.65,.72,.13);
 k.save();
}
{
 const k=new Kit('fasad-rumah-papan-honduras','Rumah papan panggung generik terinspirasi arsip 1961: jendela daun ganda, atap pelana, tangga dan teras kecil.');
 house(k,6.5,5.2,2.65,'siding','shingle',true);
 k.box('deck','wood',0,-3.03,.42,4.7,1.15,.16);
 for(let j=0;j<3;j++)k.box('step','wood',.3,-3.45-j*.24,.36-j*.12,1.2,.29,.12);
 for(const x of [-2.15,2.15]){
  k.box('post','wood',x,-3.55,1.65,.13,.13,2.36);
  k.box('rail','wood',x*.62,-3.55,1.19,1.3,.10,.10);
  for(let j=0;j<5;j++)k.box('baluster','wood',x*.62-.49+j*.245,-3.55,.85,.07,.08,.65);
 }
 k.box('canopy','shingle',0,-3.15,2.91,5.0,1.5,.13,[9,0,0]);
 k.box('rear_step','wood',1.56,2.95,.27,1.3,.8,.54);
 k.save();
}
// Maize plant, smooth curved leaf silhouettes; separate variants can be scaled/rotated by scene.
{
 const k=new Kit('tanaman-jagung-dewasa','Tanaman jagung generik: batang, daun melengkung, tongkol tertutup dan rumbai; tanpa detail botani terukur.');
 const green=[.20,.34,.10],light=[.34,.46,.15];
 k.cyl('stalk','paint',0,0,1.03,.025,2.06,'z',green);
 for(let j=0;j<7;j++){
  const a=j*2.39996,h=.33+j*.24,L=.73-j*.035;
  const sections=Array.from({length:21},(_,i)=>{
   const u=i/20,w=.052*Math.sin(Math.PI*u)+.003,z=.46*Math.sin(Math.PI*u)-.09*u;
   const points=Array.from({length:12},(_,q)=>{
    const th=q*2*Math.PI/12;
    return [w*Math.cos(th),z+.005*Math.sin(th)];
   });
   return '('+f(L*u)+',['+points.map(t).join(',')+'])';
  });
  k.add('leaf','paint','loft(['+sections.join(',')+']) | rot(90,0,0) | rot(0,0,'+f(a*180/Math.PI+90)+') | move(0,0,'+f(h)+')',j%2?green:light);
 }
 k.add('ear','paint','cyl(.047,.24,segs=24) | rot(0,18,20) | move(.075,0,1.12)',[.37,.43,.15]);
 for(let j=0;j<7;j++){
  const a=j*2*Math.PI/7;
  k.rod('tassel','wood',[0,0,2.0],[.10*Math.cos(a),.10*Math.sin(a),2.22],.012,[.51,.42,.20]);
 }
 k.save();
}
// Diplomatic meeting prop, ordinary gavel and striking block.
{
 const k=new Kit('barang-palu-sidang-klasik','Palu sidang kayu dan tatakan, prop konferensi generik.');
 k.cyl('base','wood',0,0,.045,.16,.09);
 k.ring('base_trim','wood',0,0,.085,.136,.016);
 k.cyl('r_palu_head','wood',0,0,.14,.065,.21,'x');
 for(const x of [-.09,.09])k.cyl('r_palu_rim','wood',x,0,.14,.073,.035,'x');
 k.cyl('r_palu_handle','wood',0,.18,.14,.025,.32,'y');
 k.save();
}

// Empty public notice board; paper/text must be engine hias, not mesh lettering.
{
 const k=new Kit('barang-papan-pengumuman-desa','Papan pengumuman desa, dua kaki kayu, panel kosong dan bingkai; teks nanti sebagai hias.');
 for(const x of [-.43,.43]){
  k.box('post','wood',x,0,1.0,.13,.14,2.0);
  k.box('foot','stone',x,0,.09,.29,.30,.18);
 }
 k.box('board','wood',0,-.02,1.48,1.11,.13,.91,[0,0,0],.03);
 k.box('blank_paper','canvas',0,-.10,1.48,.88,.025,.73,[0,0,0],.015,[.78,.72,.58]);
 for(const x of [-.49,.49])k.box('frame','trim',x,-.12,1.48,.065,.065,.83);
 for(const z of [1.08,1.88])k.box('frame','trim',0,-.12,z,1.05,.065,.065);
 k.box('rear_brace','wood',0,.10,1.48,.95,.09,.14);
 k.save();
}
