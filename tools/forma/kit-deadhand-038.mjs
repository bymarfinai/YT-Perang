// Episode 038 — civilian electronics, analogy and archival illustration props.
import fs from 'node:fs';
function models(){
 const out={};let L=[],i=0;
 const C={cream:['paint',[.76,.72,.60]],paper:['paint',[.84,.80,.70]],edge:['paint',[.58,.54,.46]],black:['black',[.045,.047,.043]],glass:['glass',[.07,.15,.10]],iron:['iron',[.20,.22,.20]],chrome:['chrome',[.61,.64,.64]],green:['paint',[.19,.25,.18]],red:['paint',[.49,.055,.04]],lens:['skyglass',[.85,.08,.035]],wood:['oak',[.34,.19,.085]],plank:['planks',[.46,.28,.13]],roof:['tiles',[.37,.12,.075]],trim:['wood',[.24,.13,.06]],rubber:['rubber',[.035,.035,.03]]};
 const f=x=>String(Math.round(x*1e6)/1e6||0),t=a=>'('+a.map(f).join(',')+')',pts=a=>'['+a.map(t).join(',')+']';
 function start(k,d){
  L=['# '+k+' — dibuat oleh tools/forma/kit-deadhand-038.mjs; edit generatornya, bukan file ini.','# '+d,'# Meter; depan -Y, z atas. Dimensi rinci dan sisi yang tidak tampak merupakan perkiraan artistik.'];
  i=0;
 }
 function end(k){out[k]=L.join('\n')+'\n';}
 function part(n,s,m){
  const [mat,col]=C[m];
  L.push(n+'_'+String(++i).padStart(4,'0')+' = '+s+' | mat("'+mat+'", color='+t(col)+', roughness='+(['chrome','glass'].includes(m)?.30:.82)+', metallic='+(['iron','chrome'].includes(m)?.45:0)+')');
 }
 function box(n,m,x,y,z,w,d,h,b=0){
  part(n,'box'+t([w,d,h])+(b?' | bevel(sharp,'+f(b)+')':'')+' | move'+t([x,y,z]),m);
 }
 function cyl(n,m,x,y,z,r,h,segs=24,axis='z'){
  part(n,`cyl(${f(r)},${f(h)},axis=${axis},segs=${segs}) | move`+t([x,y,z]),m);
 }
 function ring(n,m,x,y,z,r,w,rot=null){
  part(n,`torus(${f(r)},${f(w)},segs=32)`+(rot?' | rot'+t(rot):'')+' | move'+t([x,y,z]),m);
 }
 function ellipse(w,d,n=32,x=0,y=0){
  return Array.from({length:n},(_,j)=>[x+w*Math.cos(j*2*Math.PI/n),y+d*Math.sin(j*2*Math.PI/n)]);
 }
 function loft(n,m,zp,segs=32){
  part(n,'loft(['+zp.map(([z,p])=>'('+f(z)+','+pts(p)+')').join(',')+'],segs='+segs+')',m);
 }
 function pole(n,m,x,y,zr,segs=32){loft(n,m,zr.map(([z,r])=>[z,ellipse(r,r,segs,x,y)]),segs);}
 function poly(n,m,p,y,d){
  part(n,`extrude2d(${pts(p)},z0=${f(-d/2)},z1=${f(d/2)}) | rot(90,0,0) | move`+t([0,y,0]),m);
 }
 function rod(n,m,a,b,w){
  const d=b.map((v,k)=>v-a[k]),h=Math.hypot(d[0],d[1]),len=Math.hypot(...d);
  if(len<1e-7)return;
  part(n,'box'+t([len+w*.12,w,w])+' | rot'+t([0,-Math.atan2(d[2],h)*180/Math.PI,Math.atan2(d[1],d[0])*180/Math.PI])+' | move'+t(a.map((v,k)=>(v+b[k])/2)),m);
 }
 // 1 — civilian vintage computer terminal, decorative housing and fictional screen.
 {
  start('perabot-terminal-crt-retro','Referensi foto terminal sipil era 1970–1980-an, casing krem, bezel hitam, layar hijau dan keyboard. Bukan replika perangkat Perimeter, konsol komando atau antarmuka sistem nyata. Semua kontrol dekoratif.');
  for(const x of [-.225,.225])for(const y of [-.15,.15])box('foot','rubber',x,y,.017,.07,.065,.034,.008);
  // Tapered back housing and genuinely recessed face.
  part('housing','loft([(0.034,[(-.28,-.19),(.28,-.19),(.28,.19),(-.28,.19)]),(.10,[(-.28,-.20),(.28,-.20),(.28,.22),(-.28,.22)]),(.42,[(-.27,-.18),(.27,-.18),(.27,.17),(-.27,.17)]),(.46,[(-.25,-.16),(.25,-.16),(.25,.15),(-.25,.15)])],segs=16) | cut(box(.43,.14,.32) | move(0,-.20,.255))','cream');
  part('bezel','box(.49,.065,.385) | bevel(sharp,.015) | cut(box(.405,.15,.305) | move(0,0,0)) | move(0,-.205,.254)','black');
  box('screen','glass',0,-.145,.254,.404,.055,.303,.022);
  box('lower_trim','green',0,-.208,.047,.48,.03,.022,.005);
  // Back and side ventilation, with decorative fasteners.
  for(let j=0;j<15;j++){
   const x=-.217+j*.031;
   box('rear_slot','black',x,.180,.30,.016,.020,.12,.002);
   box('top_slot','black',x,.088,.459,.016,.10,.006,.001);
  }
  for(const s of [-1,1]){
   for(let j=0;j<8;j++)box('side_slot','black',s*.273,.002+j*.019,.16,.01,.011,.10,.001);
   for(const z of [.10,.39])cyl('rear_screw','chrome',s*.232,z<.2?.222:.176,z,.006,.009,12,'y');
  }
  // Separate decorative keyboard, not electronic controls.
  box('keyboard_base','cream',0,-.34,.037,.56,.245,.055,.012);
  part('keyboard_deck','box(.535,.225,.025) | bevel(sharp,.006) | rot(5,0,0) | move(0,-.34,.073)','black');
  for(let r=0;r<4;r++){
   for(let j=0;j<12;j++){
    const x=-.235+j*.033,y=-.415+r*.038;
    box('key','cream',x,y,.086+(y+.34)*.087,.026,.027,.016,.003);
   }
   for(let j=0;j<3;j++){
    const x=.182+j*.031,y=-.415+r*.038;
    box('keypad','cream',x,y,.086+(y+.34)*.087,.026,.027,.016,.003);
   }
  }
  box('space','cream',-.035,-.447,.082,.20,.024,.016,.003);
  for(const x of [-.20,.20])box('keyboard_foot','rubber',x,-.39,.006,.065,.07,.012,.002);
  end('perabot-terminal-crt-retro');
 }
 // 2 — industrial warning light, no connection to any command equipment.
 {
  start('barang-lampu-peringatan-merah-retro','Foto lampu industri vintage: lensa merah berusuk, pelat dasar logam dan pelindung. Properti dekoratif, bukan perlengkapan sistem nuklir. Part lamps: intensitas visual nyala/padam.');
  pole('base','iron',0,0,[[0,.14],[.025,.16],[.05,.16],[.075,.12],[.12,.12]],40);
  for(let j=0;j<6;j++){
   const q=j*Math.PI/3,x=.133*Math.cos(q),y=.133*Math.sin(q);
   cyl('bolt','chrome',x,y,.056,.015,.018,6);
  }
  pole('lens_body','red',0,0,[[.12,.105],[.14,.112],[.28,.112],[.32,.096]],40);
  for(let j=0;j<10;j++)ring('lens_rib','red',0,0,.137+j*.018,.111,.007);
  for(let j=0;j<4;j++){
   const q=Math.PI/4+j*Math.PI/2,x=.126*Math.cos(q),y=.126*Math.sin(q);
   rod('guard','iron',[x,y,.10],[x,y,.33],.016);
   cyl('guard_cap','chrome',x,y,.335,.013,.022,12);
   box('r_lamps_glow','lens',.113*Math.cos(q),.113*Math.sin(q),.228,.026,.026,.055,.008);
  }
  pole('cap','iron',0,0,[[.32,.135],[.34,.135],[.37,.10],[.41,.035],[.42,.012]],40);
  end('barang-lampu-peringatan-merah-retro');
 }
 // 3 — doghouse for the deterrence analogy.
 {
  start('barang-kandang-anjing-kayu','Referensi kandang kayu klasik: bukaan lengkung, papan, atap pelana. Dimensi artistik untuk anjing ukuran sedang; bukan replika lokasi nyata.');
  box('base','trim',0,0,.07,1.49,1.34,.14,.012);
  for(const x of [-.49,.49])box('runner','wood',x,0,.035,.13,1.37,.07,.012);
  // Arched entrance cut through the front wall; dark interior is not a painted opening.
  part('front','box(1.38,.12,.94) | move(0,-.60,.60) | cut(box(.58,.35,.55) | move(0,-.60,.415)) | cut(cyl(.29,.35,axis=y,segs=40) | move(0,-.60,.69))','plank');
  poly('front_gable','plank',[[-.69,1.07],[.69,1.07],[0,1.52]],-.60,.12);
  box('rear','plank',0,.60,.60,1.38,.12,.94);
  poly('rear_gable','plank',[[-.69,1.07],[.69,1.07],[0,1.52]],.60,.12);
  for(const x of [-.63,.63]){
   for(let j=0;j<7;j++)box('side_plank','plank',x,0,.20+j*.126,.12,1.12,.121);
   for(const y of [-.50,.50])box('corner','trim',x,y,.62,.10,.10,.96);
  }
  for(let j=0;j<7;j++){
   const z=.20+j*.126;
   box('rear_seam','trim',0,.667,z,1.29,.018,.018);
   if(z<.98){
    const gap=z<=.69?.33:Math.sqrt(Math.max(0,.29*.29-(z-.69)**2))+.04;
    for(const s of [-1,1]){
     const w=.65-gap;
     box('front_seam','trim',s*(gap+w/2),-.668,z,w,.018,.018);
    }
   }
  }
  for(const x of [-.34,.34])box('door_jamb','trim',x,-.69,.40,.105,.11,.54);
  for(let j=0;j<12;j++){
   const a=j*Math.PI/12,b=(j+1)*Math.PI/12,r=.34,R=.43;
   poly('arch_trim','trim',[[r*Math.cos(a),.69+r*Math.sin(a)],[R*Math.cos(a),.69+R*Math.sin(a)],[R*Math.cos(b),.69+R*Math.sin(b)],[r*Math.cos(b),.69+r*Math.sin(b)]],-.68,.11);
  }
  box('floor','wood',0,0,.145,1.15,1.08,.06);
  box('threshold','trim',0,-.67,.14,.80,.29,.08,.012);
  const ang=Math.atan2(.48,.78)*180/Math.PI;
  for(const s of [-1,1]){
   part('roof','box(.93,1.60,.11) | rot'+t([0,s*ang,0])+' | move'+t([s*.39,0,1.32]),'roof');
   for(let j=0;j<9;j++){
    const y=-.72+j*.18;
    rod('roof_seam','trim',[s*.03,y,1.59],[s*.79,y,1.12],.035);
   }
   box('eave','trim',s*.80,0,1.08,.075,1.62,.12);
  }
  box('ridge','roof',0,0,1.59,.14,1.63,.13,.02);
  end('barang-kandang-anjing-kayu');
 }
 // 4 — decorative loose chain for the analogy; no restraint mechanism.
 {
  start('barang-rantai-longgar','Referensi rantai dengan mata oval saling kait; properti dekoratif lepas di lantai, tanpa pengunci atau pengait pada hewan.');
  const n=22,r=.28,step=.195;
  for(let j=0;j<n;j++){
   const a=-.22+j*step,x=r*Math.sin(a),y=r*Math.cos(a);
   // Long axis follows the tangent. Alternate links turn about the long axis.
   const rotZ=-90-a*180/Math.PI;
   const tilt=j%2?65:0;
   const z=j%2?.020:.0055;
   part('link','torus(.027,.0055,segs=32) | scale(.72,1.48,1) | rot'+t([0,tilt,0])+' | rot'+t([0,0,rotZ])+' | move'+t([x,y,z]),'chrome');
  }
  const q=-.44;
  ring('end_ring','iron',r*Math.sin(q),r*Math.cos(q),.009,.035,.009);
  end('barang-rantai-longgar');
 }
 // 5 — warning sign; label via engine, not mesh.
 {
  start('barang-papan-awas-anjing','Foto papan peringatan taman: panel krem, bingkai kayu, paku. Tulisan AWAS ANJING melalui FORMA_HIAS, tanpa logo; pose tegak.');
  box('foot','wood',0,0,.035,.42,.34,.07,.008);
  box('post','trim',0,.03,.74,.095,.10,1.48,.007);
  box('board','cream',0,-.04,1.43,.94,.055,.52,.012);
  for(const x of [-.465,.465])box('edge','wood',x,-.075,1.43,.045,.04,.55,.004);
  for(const z of [1.17,1.69])box('edge','wood',0,-.075,z,.96,.04,.045,.004);
  for(const x of [-.40,.40])for(const z of [1.23,1.63])cyl('screw','iron',x,-.074,z,.012,.012,12,'y');
  box('back_brace','wood',0,.006,1.43,.79,.06,.075,.006);
  end('barang-papan-awas-anjing');
 }
 // 6 — fictional historical newspaper, layered page edges and fold.
 {
  start('barang-koran-sejarah-1993','Referensi tata letak koran cetak awal 1990-an, bukan salinan arsip atau headline asli. Tulisan ilustrasi via FORMA_HIAS.');
  for(let j=0;j<8;j++){
   const x=(j%3-1)*.0015,y=(j%2-.5)*.002,z=.00065+j*.0013;
   box('sheet',j%3===0?'edge':'paper',x,y,z,.42-j*.0004,.56-j*.0005,.0013,.00025);
  }
  box('cover','paper',0,0,.0114,.42,.56,.0014,.0003);
  box('fold','edge',0,0,.0123,.003,.558,.0006,.0001);
  end('barang-koran-sejarah-1993');
 }
 return out;
}
const out=models();
fs.mkdirSync('assets/forma/src',{recursive:true});
for(const [k,s] of Object.entries(out)){
 if(process.argv[2]&&!process.argv[2].split(',').includes(k))continue;
 fs.writeFileSync('assets/forma/src/'+k+'.forma',s);
 console.log(k,s.split('\n').filter(l=>l.includes(' = ')&&!l.startsWith('_')).length);
}
