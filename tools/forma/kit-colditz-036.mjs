// Episode 036 — decorative historical assets, nonfunctional glider.
import fs from 'node:fs';
function models(){
 const out={};let L=[],i=0;
 const C={plaster:['plaster',[.76,.72,.64]],stone:['stone',[.48,.45,.39]],roof:['tiles',[.36,.12,.07]],wood:['oak',[.37,.22,.10]],plank:['planks',[.49,.31,.16]],dark:['black',[.055,.045,.035]],glass:['glass',[.11,.16,.20]],iron:['iron',[.18,.20,.21]],cream:['paint',[.85,.82,.73]],canvas:['canvas',[.83,.82,.76]],blue:['paint',[.13,.25,.47]],brass:['brass',[.56,.37,.15]],food:['paint',[.73,.64,.40]],lamp:['skyglass',[.95,.78,.43]],chrome:['chrome',[.67,.68,.68]]};
 const f=x=>String(Math.round(x*1e6)/1e6||0),t=a=>'('+a.map(f).join(',')+')',pts=a=>'['+a.map(t).join(',')+']';
 function start(k,d){L=['# '+k+' — dibuat oleh tools/forma/kit-colditz-036.mjs; edit generatornya, bukan file ini.','# '+d,'# Meter, x lebar, depan -Y, z atas. Dimensi dan sisi tidak teramati perkiraan artistik.'];i=0;}
 function end(k){out[k]=L.join('\n')+'\n';}
 function part(n,s,m){const [mat,col]=C[m];L.push(n+'_'+String(++i).padStart(4,'0')+' = '+s+' | mat("'+mat+'", color='+t(col)+', roughness='+(['chrome','glass'].includes(m)?.28:.82)+', metallic='+(['chrome','iron','brass'].includes(m)?.45:0)+')');}
 function box(n,m,x,y,z,w,d,h,b=0){part(n,'box'+t([w,d,h])+(b?' | bevel(sharp,'+f(b)+')':'')+' | move'+t([x,y,z]),m);}
 function cyl(n,m,x,y,z,r,h,segs=24,axis='z'){part(n,`cyl(${f(r)},${f(h)},axis=${axis},segs=${segs}) | move`+t([x,y,z]),m);}
 function ring(n,m,x,y,z,r,w,rot=null){part(n,`torus(${f(r)},${f(w)},segs=32)`+(rot?' | rot'+t(rot):'')+' | move'+t([x,y,z]),m);}
 function sph(n,m,x,y,z,a,b,c){part(n,'sphere(1,segs=20) | scale'+t([a,b,c])+' | move'+t([x,y,z]),m);}
 function rod(n,m,a,b,w){const d=b.map((v,k)=>v-a[k]),h=Math.hypot(d[0],d[1]),len=Math.hypot(...d);if(len<1e-7)return;part(n,'box'+t([len+w*.12,w,w])+' | rot'+t([0,-Math.atan2(d[2],h)*180/Math.PI,Math.atan2(d[1],d[0])*180/Math.PI])+' | move'+t(a.map((v,k)=>(v+b[k])/2)),m);}
 function loft(n,m,zp,segs=32){part(n,'loft(['+zp.map(([z,p])=>'('+f(z)+','+pts(p)+')').join(',')+'],segs='+segs+')',m);}
 function ellipse(w,d,n=32,x=0,y=0){return Array.from({length:n},(_,j)=>[x+w*Math.cos(j*2*Math.PI/n),y+d*Math.sin(j*2*Math.PI/n)]);}
 function pole(n,m,x,y,zr,segs=24){loft(n,m,zr.map(([z,r])=>[z,ellipse(r,r,segs,x,y)]),segs);}
 function poly(n,m,p,y,d){part(n,`extrude2d(${pts(p)},z0=${f(-d/2)},z1=${f(d/2)}) | rot(90,0,0) | move`+t([0,y,0]),m);}
 function wall(n,x,y,w,h,ws){
  L.push('_'+n+' = box'+t([w,.55,h])+' | move'+t([x,y,h/2]));
  for(const [xx,z,ww,hh] of ws)L.push('_'+n+' = _'+n+' | cut(box'+t([ww,1,hh])+',at=['+t([xx,y,z])+'])');
  part(n,'_'+n,'plaster');
 }
 function window(x,y,z,w,h,s=-1){
  box('glass','glass',x,y-s*.29,z,w-.14,.07,h-.14);
  for(const xx of [x-w/2,x+w/2])box('jamb','stone',xx,y+s*.04,z,.14,.25,h+.19);
  for(const zz of [z-h/2,z+h/2])box('frame','stone',x,y+s*.04,zz,w+.19,.25,.14);
  box('sill','stone',x,y+s*.17,z-h/2-.13,w+.34,.42,.16);
  box('lintel','stone',x,y+s*.12,z+h/2+.13,w+.32,.30,.16);
  box('muntin','wood',x,y+s*.03,z,.09,.16,h);
  box('muntin','wood',x,y+s*.03,z+h*.23,w,.16,.09);
 }
 function side(x,d,h,ws){
  const s=Math.sign(x),n=s<0?'left':'right';
  L.push('_'+n+' = box'+t([.55,d,h])+' | move'+t([x,0,h/2]));
  for(const [y,z,w,hh] of ws)L.push('_'+n+' = _'+n+' | cut(box'+t([1,w,hh])+',at=['+t([x,y,z])+'])');
  part(n,'_'+n,'plaster');
  for(const [y,z,w,hh] of ws){
   box('glass','glass',x-s*.29,y,z,.07,w-.14,hh-.14);
   for(const yy of [y-w/2,y+w/2])box('jamb','stone',x+s*.04,yy,z,.25,.14,hh+.18);
   for(const zz of [z-hh/2,z+hh/2])box('frame','stone',x+s*.04,y,zz,.25,w+.18,.14);
   box('sill','stone',x+s*.17,y,z-hh/2-.13,.42,w+.34,.16);
   box('muntin','wood',x+s*.03,y,z,.16,.09,hh);
   box('muntin','wood',x+s*.03,y,z+hh*.23,.16,w,.09);
  }
 }
 function roof(w,d,z,rise){
  const half=d/2+.30,ang=Math.atan2(rise,half)*180/Math.PI,len=Math.hypot(half,rise);
  for(const s of [-1,1]){
   part('roof','box'+t([w+.65,len,.23])+' | rot'+t([-s*ang,0,0])+' | move'+t([0,s*half/2,z+rise/2]),'roof');
   for(let x=-w/2;x<=w/2;x+=.55)rod('tile_seam','roof',[x,s*.04,z+rise+.12],[x,s*half,z+.10],.075);
   box('eave','wood',0,s*half,z-.06,w+.68,.17,.19);
   box('gutter','iron',0,s*(half+.09),z-.08,w+.65,.17,.15);
  }
  box('ridge','roof',0,0,z+rise+.12,w+.65,.22,.20);
  for(const x of [-w/2,w/2])part('end_gable','extrude2d('+pts([[-half+.2,z],[half-.2,z],[0,z+rise]])+',z0=-.22,z1=.22) | rot(90,0,90) | move'+t([x,0,0]),'plaster');
 }
 function portal(x,y,z,w,h){
  box('door','wood',x,y+.17,z+h/2,w,.15,h,.035);
  for(const xx of [x-w/2-.15,x+w/2+.15]){
   box('portal_pilaster','stone',xx,y-.10,z+h/2,.28,.32,h+.18);
   box('capital','stone',xx,y-.13,z+h+.04,.44,.39,.20);
  }
  for(let j=0;j<12;j++){const a=j*Math.PI/12,b=(j+1)*Math.PI/12,r=w/2+.06,R=r+.23;poly('arch','stone',[[x+r*Math.cos(a),z+h+r*Math.sin(a)],[x+R*Math.cos(a),z+h+R*Math.sin(a)],[x+R*Math.cos(b),z+h+R*Math.sin(b)],[x+r*Math.cos(b),z+h+r*Math.sin(b)]],y-.12,.30);}
  for(const xx of [x-.16,x+.16])ring('handle','brass',xx,y+.04,z+h*.52,.075,.021,[90,0,0]);
  for(let j=0;j<3;j++)box('step','stone',x,y-.5-j*.25,z-.115-j*.06,w+.65+j*.2,.60,.13);
 }
 // 1: architectural module, no surveyed prison layout.
 {
 start('gedung-sayap-kastil-colditz','Foto publik Schloss Colditz: dinding putih, atap merah curam, gable Renaissance, kusen batu. Modul eksterior artistik; bukan denah penjara atau ukuran survei.');
 const w=20,d=10,h=12.2;
 box('plinth','stone',0,0,.18,w+.6,d+.6,.36);
 const xs=[-7.8,-3.9,0,3.9,7.8],front=xs.flatMap(x=>[[x,5.4,1.55,2.15],[x,9.2,1.5,2.05]]).concat(xs.filter(x=>x!==0).map(x=>[x,2.1,1.40,1.9]));
 wall('front',0,-d/2,w,h,front.concat([[0,1.9,2.0,3.1]]));
 for(const a of front)window(a[0],-d/2,...a.slice(1));
 portal(0,-d/2,.30,1.90,2.60);
 const rear=[-7,-2.2,2.2,7].flatMap(x=>[[x,2.1,1.25,1.85],[x,5.4,1.45,2],[x,9.2,1.45,1.9]]);
 wall('rear',0,d/2,w,h,rear);
 for(const a of rear)window(a[0],d/2,...a.slice(1),1);
 for(const x of [-9.73,9.73]){
  side(x,d,h,[-3,0,3].flatMap(y=>[[y,2.1,1.25,1.85],[y,5.4,1.25,1.95],[y,9.2,1.25,1.95]]));
  for(const z of [.5,3.8,7.35,12.05])box('course','stone',x,0,z,.72,d+.35,.19);
  for(const y of [-4.65,4.65])box('pipe','iron',x+Math.sign(x)*.37,y,6.2,.12,.12,11.6);
 }
 for(const y of [-5,5]){
  for(const z of [.5,3.8,7.35,12.05])box('course','stone',0,y,z,w+.35,.72,.19);
  for(const x of [-9.72,9.72])for(let z=.85;z<12;z+=.65)box('quoin','stone',x,y+Math.sign(y)*.28,z,.38,.16,.30);
 }
 roof(w,d,12.2,4.3);
 // stepped Renaissance dormers, two front, one rear.
 for(const [x,y] of [[-5,-4.35],[5,-4.35],[0,4.35]]){
  const s=Math.sign(y);
  box('dormer','plaster',x,y,13.28,2.35,1.75,2.05);
  window(x,y+s*.88,13.35,1.1,1.45,s);
  for(let j=0;j<4;j++){
   box('step_gable','plaster',x,y+s*.83,14.35+j*.29,2.42-j*.47,.29,.30);
   box('coping','stone',x,y+s*.87,14.53+j*.29,2.53-j*.47,.40,.12);
  }
  box('dormer_cap','roof',x,y,14.38,2.48,1.90,.16);
 }
 for(const [x,y] of [[-7,1],[3,-.8],[7,1.4]]){
  box('chimney','plaster',x,y,15.6,.68,.72,2.8);
  box('chimney_cop','stone',x,y,17.03,.88,.91,.22);
  for(const dx of [-.18,.18])cyl('pot','roof',x+dx,y,17.26,.13,.32,16);
 }
 end('gedung-sayap-kastil-colditz');
 }
 // 2: chapel-like wing, distinct shape, no site-specific layout.
 {
 start('gedung-kapel-renaisans-colditz','Inspirasi foto kapel dan menara Colditz, putih dengan atap curam serta portal Renaissance. Komposisi generik, bukan lokasi/denah asli.');
 box('plinth','stone',0,0,.16,12.6,13.6,.32);
 const front=[[-3.5,4.1,1.55,3.7],[3.5,4.1,1.55,3.7],[0,8.0,1.7,2.2]];
 wall('front',0,-6.5,12,10.6,front.concat([[0,1.7,1.9,2.8]]));
 for(const a of front)window(a[0],-6.5,...a.slice(1));
 portal(0,-6.5,.3,1.85,2.35);
 const rear=[[-3.4,4.2,1.55,3.5],[0,4.2,1.55,3.5],[3.4,4.2,1.55,3.5]];
 wall('rear',0,6.5,12,10.6,rear);
 for(const a of rear)window(a[0],6.5,...a.slice(1),1);
 for(const x of [-5.73,5.73]){
  side(x,13,10.6,[-4,0,4].map(y=>[y,5.25,1.7,4.2]));
  for(const y of [-5.7,-2,2,5.7]){
   box('pilaster','stone',x+Math.sign(x)*.24,y,4.5,.55,.46,8.5);
   box('cap','stone',x+Math.sign(x)*.27,y,8.76,.65,.59,.22);
  }
 }
 for(const y of [-6.5,6.5])for(const z of [.5,7.8,10.45])box('band','stone',0,y,z,12.4,.68,.20);
 roof(12,13,10.6,4.7);
 // ornamental front gable and turret, simplified composition.
 for(let j=0;j<6;j++){
  box('gable_step','plaster',0,-6.45,10.8+j*.62,7.4-j*1.1,.56,.66);
  box('gable_cap','stone',0,-6.51,11.17+j*.62,7.6-j*1.1,.74,.15);
 }
 box('turret','plaster',-3.5,2.8,13.6,2.8,2.8,5.6);
 for(const y of [1.36,4.24]){
  box('turret_louver','dark',-3.5,y,15.04,1,.10,1.65);
  for(let j=0;j<8;j++)box('louver','wood',-3.5,y+Math.sign(y-2.8)*.08,14.33+j*.18,1.03,.12,.09);
 }
 for(const z of [11.15,14.1,16.35])box('turret_band','stone',-3.5,2.8,z,3,3,.18);
 pole('spire','roof',-3.5,2.8,[[16.4,2.05],[16.7,1.75],[17.7,1.10],[19.2,.35],[20,.06]],8);
 sph('finial','brass',-3.5,2.8,20.12,.13,.13,.18);
 end('gedung-kapel-renaisans-colditz');
 }
 // 3: non-flying museum display, deliberately not an airworthy reconstruction.
 {
 start('pesawat-layang-colditz-pajangan','Foto publik glider Colditz dan replika museum: badan ramping, sayap tinggi, ekor tegak, motif kain kotak biru-putih. Proporsi visual nominal dari storyboard; solid dekoratif, bukan airfoil atau rancangan layak terbang. Tidak ada struktur internal atau kontrol fungsional.');
 // rounded solid silhouette along longitudinal axis.
 const sections=[[-3,.07,.09],[-2.45,.15,.19],[-1.25,.30,.36],[0,.46,.49],[1.2,.49,.52],[2.15,.43,.43],[2.75,.26,.29],[3,.10,.12]];
 part('fuselage','loft(['+sections.map(([z,w,h])=>'('+f(z)+','+pts(ellipse(w,h,32))+')').join(',')+'],segs=32) | rot(90,0,0) | move(0,0,.62)','canvas');
 // visual flat solid wings, not a flight surface specification.
 const wing=[[-4.9,-.65],[-4.8,.35],[-.36,.60],[.36,.60],[4.8,.35],[4.9,-.65],[4.65,-.86],[-4.65,-.86]];
 part('wing','extrude2d('+pts(wing)+',z0=1.35,z1=1.49) | bevel(sharp,.035)','canvas');
 box('pylon','canvas',0,-.12,1.16,.38,.74,.48,.06);
 for(const s of [-1,1])rod('display_brace','wood',[s*.30,.16,.62],[s*2.58,.11,1.37],.095);
 const tail=[[-1.35,2.15],[1.35,2.15],[1.25,2.75],[-1.25,2.75]];
 part('tail','extrude2d('+pts(tail)+',z0=.63,z1=.73) | bevel(sharp,.02)','canvas');
 part('fin','extrude2d([(1.92,.62),(2.83,.62),(2.74,1.73),(2.42,1.82),(2.03,1.26)],z0=-.045,z1=.045) | rot(90,0,90)','canvas');
 box('cockpit_rim','dark',0,-1.63,1.07,.66,.92,.085,.035);
 // Broad scenic rim so cockpit remains readable in three-quarter view.
 for(const x of [-.33,.33])box('cockpit_edge','wood',x,-1.63,1.12,.085,.93,.08,.018);
 for(const y of [-2.08,-1.18])box('cockpit_edge','wood',0,y,1.12,.68,.08,.08,.018);
 part('windscreen','box(.51,.06,.28) | rot(22,0,0) | move(0,-2.03,1.23)','glass');
 for(const y of [-1.83,-1.40])box('seat_display','wood',0,y,1.12,.34,.25,.05,.02);
 // support skids for display, no launch apparatus.
 box('skid','dark',0,-.85,.07,.12,1.85,.14,.035);
 rod('skid_support','wood',[0,-1.45,.13],[0,-1.45,.31],.10);
 rod('skid_support','wood',[0,-.25,.13],[0,-.25,.30],.10);
 box('tail_rest','wood',0,2.50,.25,.09,.19,.50,.025);
 end('pesawat-layang-colditz-pajangan');
 }
 // 4: small educational wood frame exhibit, abstract, not structural aircraft drawings.
 {
 start('barang-rangka-sayap-pameran','Fragmen pameran kayu generik untuk menunjukkan bahan, bukan rangka pesawat lengkap atau struktur yang dapat digunakan untuk terbang.');
 box('display_base','wood',0,0,.035,1.8,.63,.07,.018);
 for(const x of [-.69,.69])box('stand','wood',x,0,.17,.12,.48,.28);
 for(const y of [-.22,.22])box('rail','plank',0,y,.37,1.66,.07,.07);
 for(let j=0;j<8;j++){
  const x=-.74+j*.21;
  ring('curved_rib','wood',x,0,.37,.215,.027,[0,90,0]);
  box('crosspiece','plank',x,0,.37,.045,.44,.055);
 }
 for(const x of [-.69,.69])box('cap','wood',x,0,.39,.06,.48,.10);
 end('barang-rangka-sayap-pameran');
 }
 // 5: standalone enamel bathtub, not a filled counterweight or launch rig.
 {
 start('barang-bak-mandi-enamel','Foto museum bak mandi enamel klasik; bentuk oval, bibir, kaki dan drain dekoratif. Bak kosong, tidak terhubung dengan perangkat lain.');
 const outer=[[.14,.27,.62],[.23,.35,.74],[.48,.42,.84],[.63,.44,.88]];
 const inn=[[.23,.22,.54],[.32,.30,.68],[.52,.37,.80],[.72,.40,.85]];
 const sh='loft(['+outer.map(([z,w,d])=>'('+f(z)+','+pts(ellipse(w,d,48))+')').join(',')+'],segs=48)';
 const cut='loft(['+inn.map(([z,w,d])=>'('+f(z)+','+pts(ellipse(w,d,48))+')').join(',')+'],segs=48)';
 part('tub',sh+' | cut('+cut+')','cream');
 part('rim','torus(1,.045,segs=64) | scale(.44,.88,1) | move(0,0,.63)','cream');
 for(const x of [-.27,.27])for(const y of [-.53,.53]){
  pole('foot','iron',x,y,[[0,.075],[.07,.066],[.18,.048],[.24,.076]],16);
 }
 cyl('drain','chrome',0,.48,.248,.035,.012,24);
 end('barang-bak-mandi-enamel');
 }
 // 6: workshop cooking pot and visible handles.
 {
 start('barang-panci-enamel-klasik','Panci bengkel/dapur generik, enamel gelap, isi ilustratif, dua pegangan dan bibir.');
 const sh='loft([(0,'+pts(ellipse(.17,.17))+'),(.04,'+pts(ellipse(.20,.20))+'),(.29,'+pts(ellipse(.215,.215))+'),(.32,'+pts(ellipse(.22,.22))+')],segs=32)';
 part('pot',sh+' | cut(cyl(.194,.32,axis=z,segs=40) | move(0,0,.20))','iron');
 ring('rim','chrome',0,0,.32,.213,.014);
 cyl('contents','food',0,0,.255,.193,.03,40);
 for(const s of [-1,1]){
  ring('handle','iron',s*.248,0,.23,.063,.014,[90,0,0]);
  box('handle_mount','iron',s*.205,0,.23,.035,.09,.08);
 }
 end('barang-panci-enamel-klasik');
 }
 // 7: flat paint brush.
 {
 start('barang-kuas-kayu-klasik','Kuas kayu dan ferrule logam generik, bulu meruncing dengan garis permukaan. Ukuran artistik.');
 box('handle','wood',0,.065,.023,.039,.19,.039,.012);
 box('ferrule','chrome',0,-.040,.023,.062,.055,.043,.007);
 box('bristle','food',0,-.108,.0175,.060,.087,.035,.006);
 for(let j=0;j<10;j++)box('bristle_line','wood',-.027+j*.006,-.11,.036,.0015,.079,.002);
 for(const x of [-.020,.020])sph('rivet','iron',x,-.036,.045,.004,.004,.002);
 end('barang-kuas-kayu-klasik');
 }
 // 8: stack of reclaimed timber, distinct staggered slats.
 {
 start('barang-tumpuk-papan-ranjang','Papan kayu bekas generik dengan ujung aus, susunan bertumpuk, bukan komponen struktural pesawat.');
 for(let j=0;j<8;j++){
  const x=(j%3-1)*.026,y=(j%2-.5)*.05,z=.025+j*.047;
  box('slat','plank',x,y,z,.19,1.73+(j%3)*.12,.05,.006);
  for(const yy of [-.68,.68])cyl('old_nail','iron',x,yy+y,z+.025,.005,.003,12);
 }
 end('barang-tumpuk-papan-ranjang');
 }
 // 9: freestanding workshop bench with vise-shaped scenic detail.
 {
 start('perabot-meja-bengkel-kayu','Foto koleksi London Museum: meja kerja kayu tua, kaki, apron, rak bawah, ragum dekoratif. Dimensi generik.');
 box('top','plank',0,0,.81,1.85,.78,.10,.018);
 for(const x of [-.79,.79])for(const y of [-.29,.29]){
  box('leg','wood',x,y,.38,.12,.12,.76,.012);
  box('foot','iron',x,y,.035,.14,.14,.07,.008);
 }
 for(const y of [-.31,.31])box('apron','wood',0,y,.715,1.62,.085,.13);
 for(const x of [-.79,.79])box('apron','wood',x,0,.715,.085,.63,.13);
 for(const x of [-.79,.79])box('stretcher','wood',x,0,.22,.08,.62,.10);
 box('rear_stretcher','wood',0,.29,.22,1.58,.09,.11);
 for(let j=0;j<8;j++)box('shelf_board','plank',-.69+j*.197,0,.26,.18,.59,.045);
 box('vise_base','iron',-.65,-.27,.90,.27,.23,.08,.025);
 box('vise_body','iron',-.65,-.32,.99,.21,.21,.17,.025);
 for(const y of [-.42,-.23])box('jaw','iron',-.65,y,1.095,.22,.085,.07,.012);
 cyl('vise_handle','iron',-.65,-.46,1.0,.015,.24,20,'x');
 for(const x of [-.77,-.53])sph('knob','iron',x,-.46,1.0,.024,.024,.024);
 for(const x of [-.65,.65])for(const y of [-.26,.26])cyl('bolt','iron',x,y,.865,.022,.012,12);
 end('perabot-meja-bengkel-kayu');
 }
 return out;
}
const out=models();
fs.mkdirSync('assets/forma/src',{recursive:true});
for(const [k,s] of Object.entries(out)){if(process.argv[2]&&!process.argv[2].split(',').includes(k))continue;fs.writeFileSync('assets/forma/src/'+k+'.forma',s);console.log(k,s.split('\n').filter(l=>l.includes(' = ')&&!l.startsWith('_')).length);}
