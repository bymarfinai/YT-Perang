// Episode 035 — generic historic architecture and educational props.
import fs from 'node:fs';
function models(){
 const out={};let L=[],i=0;
 const C={plaster:['plaster',[.72,.68,.58]],stone:['stone',[.52,.48,.39]],wood:['oak',[.31,.16,.07]],trim:['trim',[.56,.34,.16]],green:['paint',[.25,.48,.40]],roof:['tiles',[.31,.15,.095]],glass:['glass',[.08,.12,.13]],dark:['black',[.045,.038,.027]],gold:['brass',[.65,.43,.14]],red:['canvas',[.45,.045,.047]],paper:['paint',[.87,.80,.65]],iron:['iron',[.19,.20,.19]],lamp:['skyglass',[.95,.76,.42]],white:['paint',[.84,.82,.73]],grass:['paint',[.15,.34,.095]],blue:['paint',[.065,.18,.48]],redpaint:['paint',[.53,.065,.045]]};
 const f=x=>String(Math.round(x*1e6)/1e6||0),t=a=>'('+a.map(f).join(',')+')',pts=a=>'['+a.map(t).join(',')+']';
 function start(k,d){L=['# '+k+' — dibuat oleh tools/forma/kit-zanzibar-035.mjs; edit generatornya, bukan file ini.','# '+d,'# Meter, x lebar, depan -Y, z atas. Dimensi dan sisi tersembunyi perkiraan artistik.'];i=0;}
 function end(k){out[k]=L.join('\n')+'\n';}
 function part(n,s,m){const [mat,col]=C[m];L.push(n+'_'+String(++i).padStart(4,'0')+' = '+s+' | mat("'+mat+'", color='+t(col)+', roughness='+(['gold','glass'].includes(m)?.32:.82)+', metallic='+(['gold','iron'].includes(m)?.45:0)+')');}
 function box(n,m,x,y,z,w,d,h,b=0){part(n,'box'+t([w,d,h])+(b?' | bevel(sharp,'+f(b)+')':'')+' | move'+t([x,y,z]),m);}
 function cyl(n,m,x,y,z,r,h,segs=24,axis='z'){part(n,`cyl(${f(r)},${f(h)},axis=${axis},segs=${segs}) | move`+t([x,y,z]),m);}
 function sph(n,m,x,y,z,a,b,c){part(n,'sphere(1,segs=16) | scale'+t([a,b,c])+' | move'+t([x,y,z]),m);}
 function ring(n,m,x,y,z,r,w,rot=null){part(n,`torus(${f(r)},${f(w)},segs=24)`+(rot?' | rot'+t(rot):'')+' | move'+t([x,y,z]),m);}
 function rod(n,m,a,b,w){const d=b.map((v,k)=>v-a[k]),h=Math.hypot(d[0],d[1]),len=Math.hypot(...d);if(len<1e-7)return;part(n,'box'+t([len+w*.12,w,w])+' | rot'+t([0,-Math.atan2(d[2],h)*180/Math.PI,Math.atan2(d[1],d[0])*180/Math.PI])+' | move'+t(a.map((v,k)=>(v+b[k])/2)),m);}
 function loft(n,m,x,y,zr,segs=20){part(n,'loft(['+zr.map(([z,r])=>'('+f(z)+','+pts(Array.from({length:segs},(_,j)=>[x+r*Math.cos(j*2*Math.PI/segs),y+r*Math.sin(j*2*Math.PI/segs)]))+')').join(',')+'],segs='+segs+')',m);}
 function poly(n,m,p,y,d){part(n,`extrude2d(${pts(p)},z0=${f(-d/2)},z1=${f(d/2)}) | rot(90,0,0) | move`+t([0,y,0]),m);}
 function wall(n,x,y,w,h,ws){
  L.push('_'+n+' = box'+t([w,.48,h])+' | move'+t([x,y,h/2]));
  for(const [xx,z,ww,hh] of ws)L.push('_'+n+' = _'+n+' | cut(box'+t([ww,1,hh])+',at=['+t([xx,y,z])+'])');
  part(n,'_'+n,'plaster');
 }
 function win(x,y,z,w,h,s=-1){
  box('glass','glass',x,y-s*.25,z,w-.12,.065,h-.12);
  for(const xx of [x-w/2,x+w/2])box('frame','wood',xx,y+s*.05,z,.12,.24,h+.18);
  for(const zz of [z-h/2,z+h/2])box('frame','wood',x,y+s*.05,zz,w+.16,.24,.12);
  for(const xx of [x-w/6,x+w/6])box('muntin','wood',xx,y+s*.02,z,.08,.13,h);
  box('muntin','wood',x,y+s*.02,z,w,.13,.09);
  box('sill','stone',x,y+s*.13,z-h/2-.10,w+.36,.40,.16);
  box('lintel','stone',x,y+s*.11,z+h/2+.10,w+.34,.28,.17);
 }
 function door(x,y,z,w,h,s=-1){
  for(const a of [-1,1]){
   box('leaf','wood',x+a*w*.25,y-s*.14,z+h/2,w*.49,.13,h,.025);
   for(let j=0;j<3;j++)for(let k=0;k<5;k++)sph('boss','gold',x+a*w*.25+(j-1)*w*.14,y+s*.02,z+.3+k*(h-.6)/4,.055,.042,.055);
   box('stile','trim',x+a*w*.25,y+s*.10,z+h*.51,w*.37,.07,.085);
  }
  for(const xx of [x-w/2-.10,x+w/2+.10]){
   box('carved_jamb','trim',xx,y+s*.12,z+h/2,.22,.33,h+.18);
   for(let zz=z+.17;zz<z+h;zz+=.26){
    ring('rosette','wood',xx,y+s*.30,zz,.069,.026,[90,0,0]);
    rod('leaf_carve','wood',[xx-.075,y+s*.30,zz-.10],[xx+.075,y+s*.30,zz+.10],.06);
   }
  }
  box('lintel','trim',x,y+s*.12,z+h+.18,w+.48,.33,.34);
  for(let xx=x-w/2;xx<x+w/2;xx+=.24)ring('lintel_rosette','wood',xx,y+s*.30,z+h+.18,.085,.027,[90,0,0]);
  for(const a of [-1,1]){
   const xx=x+a*.13,yy=y-s*.06+s*.05;
   box('handle_plate','gold',xx,yy,z+h*.47,.13,.06,.20,.012);
   ring('handle','gold',xx,yy+s*.045,z+h*.47,.067,.022,[90,0,0]);
  }
  box('threshold','stone',x,y+s*.16,z-.04,w+.48,.65,.16);
 }
 function sideWall(x,d,h,ws){
  const n=x<0?'left':'right',s=Math.sign(x);
  L.push('_'+n+' = box'+t([.48,d,h])+' | move'+t([x,0,h/2]));
  for(const [y,z,w,hh] of ws)L.push('_'+n+' = _'+n+' | cut(box'+t([1,w,hh])+',at=['+t([x,y,z])+'])');
  part(n,'_'+n,'plaster');
  for(const [y,z,w,hh] of ws){
   box('sideglass','glass',x-s*.25,y,z,.06,w-.13,hh-.13);
   for(const yy of [y-w/2,y+w/2])box('sideframe','wood',x+s*.08,yy,z,.25,.13,hh+.15);
   for(const zz of [z-hh/2,z+hh/2])box('sideframe','wood',x+s*.08,y,zz,.25,w+.14,.12);
   box('sidemuntin','wood',x+s*.06,y,z,.16,.085,hh);
   box('sidemuntin','wood',x+s*.06,y,z,.16,w,.085);
   box('sidesill','stone',x+s*.14,y,z-hh/2-.1,.40,w+.32,.16);
  }
 }
 function balustrade(x0,x1,y,z,m){
  for(const zz of [z+.12,z+.94])box('rail',m,(x0+x1)/2,y,zz,x1-x0+.12,.17,.15);
  for(let x=x0;x<=x1+.01;x+=.30){
   box('baluster',m,x,y,z+.52,.09,.12,.74);
   rod('fretwork',m,[x-.11,y,z+.26],[x+.11,y,z+.68],.065);
   rod('fretwork',m,[x+.11,y,z+.26],[x-.11,y,z+.68],.065);
  }
 }
 // 1 — invented civic/palatial facade in Stone Town idiom.
 {
 start('gedung-istana-swahili','Arsitektur umum Stone Town: dinding kapur, pintu ukir, teras datar, parapet. Massa fiktif, bukan rekonstruksi bangunan peristiwa.');
 box('plinth','stone',0,0,.16,18.8,10.8,.32);
 const xs=[-6.4,-3.2,0,3.2,6.4];
 const front=xs.flatMap(x=>[[x,5.6,1.65,2.15],[x,8.8,1.55,1.9]]);
 const ground=xs.filter(x=>x!==0).map(x=>[x,2.1,1.65,2.2]);
 wall('front',0,-5,18,10.7,front.concat(ground,[[0,1.8,2.1,3.3]]));
 for(const [x,z,w,h] of front.concat(ground))win(x,-5,z,w,h);
 door(0,-5,.30,2.10,3);
 const back=[-6,-2,2,6].flatMap(x=>[[x,2.1,1.45,1.9],[x,5.6,1.45,1.9],[x,8.8,1.45,1.7]]);
 wall('rear',0,5,18,10.7,back);
 for(const [x,z,w,h] of back)win(x,5,z,w,h,1);
 for(const x of [-8.76,8.76]){
  sideWall(x,10,10.7,[-3,0,3].flatMap(y=>[[y,2.1,1.3,1.9],[y,5.6,1.3,2],[y,8.8,1.3,1.7]]));
  for(const z of [.46,3.75,7.10,10.53])box('band','stone',x,0,z,.67,10.4,.19);
  for(const y of [-4.55,4.55])box('downpipe','iron',x+Math.sign(x)*.34,y,5.35,.12,.12,10.15);
 }
 for(const y of [-5,5]){
  for(const z of [.46,3.75,7.10,10.53])box('band','stone',0,y,z,18.5,.65,.19);
  for(const x of [-8.7,8.7])for(let z=.8;z<10;z+=.62)box('quoin','stone',x,y+Math.sign(y)*.25,z,.38,.18,.30);
 }
 for(let j=0;j<3;j++)box('step','stone',0,-5.72-j*.27,.29-j*.07,3.25+j*.25,.82,.13);
 box('roof','stone',0,0,10.73,18.35,10.35,.25);
 for(const y of [-5,5]){
  box('parapet','plaster',0,y,11.08,18.1,.38,.50);
  for(let x=-8.5;x<=8.5;x+=1)box('merlon','stone',x,y,11.48,.57,.45,.31);
 }
 for(const x of [-8.82,8.82]){
  box('parapet','plaster',x,0,11.08,.38,10.15,.50);
  for(let y=-4.5;y<=4.5;y+=1)box('merlon','stone',x,y,11.48,.45,.57,.31);
 }
 box('annex','plaster',4,2.5,11.65,3.7,3.2,1.65);
 box('annex_cap','roof',4,2.5,12.54,4.05,3.55,.24);
 box('annex_door','wood',4,.85,11.52,1,.13,1.38);
 for(const x of [3.43,4.57])box('annex_frame','stone',x,.77,11.52,.13,.19,1.55);
 box('annex_lintel','stone',4,.77,12.27,1.25,.21,.14);
 box('annex_handle','gold',4.31,.75,11.47,.075,.09,.12);
 // Roof utility terrace, low decorative partition and raised coping.
 for(const y of [-3.1,-.9])box('roof_partition','plaster',-4.1,y,11.13,3.9,.20,.55);
 for(const x of [-6.05,-2.15])box('roof_partition','plaster',x,-2,11.13,.20,2.2,.55);
 for(const y of [-3.1,-.9])box('roof_coping','stone',-4.1,y,11.44,4.02,.31,.12);
 for(const x of [-6.05,-2.15])box('roof_coping','stone',x,-2,11.44,.31,2.32,.12);
 for(const y of [1.6,3.4]){box('annex_window','glass',5.89,y,11.77,.07,.70,.53);for(const z of [11.47,12.07])box('annex_window_frame','wood',5.95,y,z,.12,.85,.09);}
 for(const x of [-5,-2]){
  box('vent','stone',x,1.2,11.1,.8,.72,.64);
  for(let j=0;j<3;j++)box('vent_louver','wood',x,.81,10.96+j*.17,.66,.1,.075);
 }
 for(const x of [-6.4,6.4]){
  box('lamp_mount','iron',x,-5.38,3,.13,.23,.24);
  box('lamp_case','iron',x,-5.62,3,.25,.25,.36,.025);
  box('r_lamps_lens','lamp',x,-5.76,3,.15,.025,.23);
 }
 end('gedung-istana-swahili');
 }
 // 2 — freestanding generic carved timber gallery.
 {
 start('fasad-beranda-swahili','Foto Old Dispensary dan balkon Stone Town: kolom berprofil, fretwork, ukiran dan railing. Modul dekoratif independen.');
 box('base','stone',0,0,.10,16.5,3.25,.20);
 for(const x of [-7.8,-4.68,-1.56,1.56,4.68,7.8])for(const y of [-1.35,1.35]){
  for(const z of [.20,3.85]){
   box('foot','stone',x,y,z+.11,.40,.40,.22);
   loft('column','wood',x,y,[[z+.22,.16],[z+.39,.13],[z+.62,.105],[z+3.10,.105],[z+3.30,.15],[z+3.48,.17]],16);
   box('capital','trim',x,y,z+3.53,.35,.35,.18);
   for(const s of [-1,1])rod('bracket','wood',[x,y,z+2.95],[x+s*.41,y,z+3.51],.12);
  }
 }
 for(const z of [3.78,7.38]){
  box('deck','wood',0,0,z,16.4,3.1,.24);
  for(let x=-7.7;x<7.8;x+=.43)box('fascia_detail','trim',x,-1.60,z,.18,.16,.19);
 }
 for(const y of [-1.4,1.4]){
  balustrade(-8,8,y,3.92,'wood');
  for(const z of [3.46,7.05])for(let x=-7.6;x<=7.6;x+=.40){
   ring('carved_ring','trim',x,y,z,.13,.043,[90,0,0]);
   rod('carved_diagonal','wood',[x-.18,y,z-.20],[x+.18,y,z+.20],.075);
  }
 }
 for(const x of [-7.95,7.95]){
  for(let y=-1.25;y<=1.25;y+=.28)box('end_baluster','wood',x,y,4.43,.12,.095,.83);
  for(const z of [4.02,4.80])box('end_rail','wood',x,0,z,.15,2.72,.13);
 }
 for(const s of [-1,1]){
  part('roof','box(16.7,1.83,.16) | rot'+t([-s*15,0,0])+' | move'+t([0,s*.86,7.68]),'roof');
  box('eave','trim',0,s*1.73,7.47,16.8,.18,.19);
 }
 box('ridge','roof',0,0,7.94,16.7,.25,.16);
 end('fasad-beranda-swahili');
 }
 // 3 — invented office/consulate.
 {
 start('fasad-kantor-kolonial-zanzibar','Kantor pesisir generik: dinding kapur, pintu ukir, daun jendela, serambi dan atap genteng. Bukan replika konsulat atau lokasi aktual.');
 box('base','stone',0,0,.13,10.6,7.1,.26);
 const xs=[-3,0,3],front=xs.map(x=>[x,5.1,1.35,1.75]).concat([[-3,1.85,1.45,1.8],[3,1.85,1.45,1.8]]);
 wall('front',0,-3.25,10,7,front.concat([[0,1.45,1.65,2.7]]));
 for(const [x,z,w,h] of front)win(x,-3.25,z,w,h);
 door(0,-3.25,.24,1.65,2.5);
 const back=[-3,0,3].flatMap(x=>[[x,1.8,1.25,1.7],[x,5.1,1.25,1.7]]);
 wall('rear',0,3.25,10,7,back);
 for(const [x,z,w,h] of back)win(x,3.25,z,w,h,1);
 for(const x of [-4.76,4.76]){
  sideWall(x,6.5,7,[-1.8,1.8].flatMap(y=>[[y,1.9,1.2,1.7],[y,5,1.2,1.65]]));
  for(const z of [.43,3.5,6.86])box('band','stone',x,0,z,.65,6.8,.17);
 }
 for(const y of [-3.25,3.25])for(const z of [.43,3.5,6.86])box('band','stone',0,y,z,10.4,.65,.17);
 for(const x of [-3,3])for(const s of [-1,1]){
  box('shutter','green',x+s*.93,-3.56,1.85,.40,.13,1.95);
  for(let j=0;j<9;j++)box('louver','wood',x+s*.93,-3.65,1.10+j*.18,.32,.06,.08);
 }
 for(const s of [-1,1]){
  part('roof','box(10.7,3.9,.19) | rot'+t([-s*24,0,0])+' | move'+t([0,s*1.76,7.74]),'roof');
  for(let x=-5;x<=5;x+=.45)rod('roof_seam','trim',[x,s*.15,8.48],[x,s*3.65,6.99],.065);
 }
 box('ridge','roof',0,0,8.55,10.75,.24,.17);
 // End gables close both roof ends.
 for(const x of [-5,5])part('end_gable','extrude2d([(-3.48,6.94),(3.48,6.94),(0,8.55)],z0=-.21,z1=.21) | rot(90,0,90) | move'+t([x,0,0]),'plaster');
 for(const x of [-2.7,2.7])box('chimney','stone',x,1,8.3,.52,.58,1.45);
 box('sign','dark',0,-3.56,3.65,3,.09,.53,.04);
 for(const x of [-1.25,1.25]){
  box('porch_col','stone',x,-4.32,1.51,.22,.22,2.55);
  box('cap','stone',x,-4.32,2.79,.34,.34,.15);
 }
 box('porch_roof','roof',0,-3.98,2.93,3.3,1.8,.21);
 for(let j=0;j<3;j++)box('step','stone',0,-4.12-j*.22,.26-j*.06,2.75+j*.18,.55,.12);
 end('fasad-kantor-kolonial-zanzibar');
 }
 // 4 — symbolic clock tower, not an 1896 reconstruction.
 {
 start('menara-jam-pesisir-klasik','Menara jam generik simbol waktu, bukan menara House of Wonders tahun 1896. Angka via hias; part hour/minute tiap sisi berporos normal muka.');
 box('base','stone',0,0,.19,5.6,5.6,.38);
 box('shaft','plaster',0,0,5,4.5,4.5,9.8);
 for(const z of [.55,3.7,7.2,9.55])box('band','stone',0,0,z,4.85,4.85,.22);
 for(const x of [-2.12,2.12])for(const y of [-2.12,2.12])for(let z=.85;z<9.4;z+=.60)box('quoin','stone',x,y,z,.40,.40,.28);
 box('head','plaster',0,0,11.05,4.85,4.85,2.75);
 for(let a=0;a<4;a++){
  const q=a*Math.PI/2,co=Math.cos(q),si=Math.sin(q);
  const b=(n,m,x,z,w,d,h,depth)=>part(n,'box'+t([w,d,h])+' | rot'+t([0,0,a*90])+' | move'+t([x*co+depth*si,x*si-depth*co,z]),m);
  b('louver','dark',0,5.55,.72,.08,1.8,2.27);
  for(let j=0;j<8;j++)b('slat','wood',0,4.82+j*.20,.75,.13,.09,2.33);
  b('lintel','stone',0,6.51,.96,.24,.16,2.30);
  b('dial_back','white',0,11.15,2.58,.10,2.58,2.46);
  // Raised circular bezel visible even without the hias layer.
  part('dial_bezel','torus(1.24,.065,segs=48) | rot(90,0,'+String(a*90)+') | move'+t([2.535*si,-2.535*co,11.15]),'gold');
  for(const x of [-1.37,1.37])b('dial_frame','stone',x,11.15,.17,.24,2.85,2.49);
  for(const z of [9.78,12.52])b('dial_frame','stone',0,z,2.88,.24,.17,2.49);
  b('r_hour'+a+'_hand','dark',0,11.47,.11,.055,.72,2.55);
  b('r_minute'+a+'_hand','redpaint',0,11.60,.075,.055,.98,2.60);
 }
 box('cornice','stone',0,0,12.52,5.2,5.2,.28);
 for(let x=-2.3;x<=2.3;x+=.42)for(const y of [-2.48,2.48])box('dentil','stone',x,y,12.31,.19,.21,.25);
 // Square pyramid, corners aligned with shaft.
 part('roof','loft([(12.66,[(-2.62,-2.62),(2.62,-2.62),(2.62,2.62),(-2.62,2.62)]),(12.85,[(-2.55,-2.55),(2.55,-2.55),(2.55,2.55),(-2.55,2.55)]),(14.40,[(-.12,-.12),(.12,-.12),(.12,.12),(-.12,.12)])],segs=4)','roof');
 sph('finial','gold',0,0,14.52,.15,.15,.20);
 end('menara-jam-pesisir-klasik');
 }
 // 5 — ceremonial chair.
 {
 start('perabot-kursi-takhta-ukir','Kursi upacara generik, ornamen flora dan geometris Swahili, bukan replika takhta tertentu.');
 for(const x of [-.43,.43])for(const y of [-.36,.36]){
  loft('leg','wood',x,y,[[0,.085],[.09,.095],[.17,.065],[.43,.055],[.53,.085]],20);
  ring('leg_trim','gold',x,y,.18,.065,.012);
 }
 box('seat_frame','wood',0,0,.54,1.04,.91,.15,.035);
 box('cushion','red',0,0,.66,.94,.80,.17,.075);
 for(const x of [-.47,.47]){
  loft('back_post','wood',x,.35,[[.50,.075],[1,.07],[1.75,.06],[1.98,.10]],20);
  sph('finial','gold',x,.35,2.07,.105,.105,.12);
  loft('arm_post','wood',x,-.31,[[.62,.07],[.82,.05],[1.03,.075]],20);
  box('arm','wood',x,0,1.08,.15,.77,.12,.04);
  for(let j=0;j<4;j++)ring('arm_rosette','gold',x,.36-j*.21,.99,.045,.014,[0,90,0]);
 }
 box('back_frame','wood',0,.39,1.32,1,.18,1.30,.045);
 box('back_cushion','red',0,.265,1.35,.76,.16,1.05,.065);
 for(const x of [-.42,.42])for(let z=.83;z<1.86;z+=.16)ring('back_rosette','gold',x,.28,z,.052,.018,[90,0,0]);
 poly('crest','wood',[[-.48,1.96],[.48,1.96],[.32,2.08],[0,2.23],[-.32,2.08]],.39,.19);
 for(let x=-.30;x<=.31;x+=.15)ring('crest_rosette','gold',x,.28,2.03,.053,.017,[90,0,0]);
 for(const y of [-.36,.36])box('stretcher','wood',0,y,.23,.87,.08,.08);
 // Back panel with restrained carved geometric ornament.
 for(const x of [-.28,.28]){
  box('rear_stile','trim',x,.505,1.37,.08,.055,1.06,.008);
  for(const z of [1.02,1.36,1.70])ring('rear_rosette','wood',x,.546,z,.09,.025,[90,0,0]);
 }
 for(const z of [.88,1.86])box('rear_rail','trim',0,.505,z,.74,.055,.08,.008);
 for(const x of [-.43,.43])box('side_stretcher','wood',x,0,.24,.08,.69,.075);
 end('perabot-kursi-takhta-ukir');
 }
 // 6 — fictional invoice.
 {
 start('barang-tagihan-klasik','Lembar tagihan fiktif untuk analogi narasi, bukan arsip. Tulisan melalui FORMA_HIAS.');
 box('paper','paper',0,0,.002,.26,.54,.004,.0006);
 box('paper_back','paper',.002,.003,.0007,.25,.53,.0014,.0004);
 end('barang-tagihan-klasik');
 }
 // 7 — comparison board.
 {
 start('barang-papan-banding-sepakbola','Miniatur lapangan analogi durasi, dua balok grafis tanpa merek. Part bar0/bar1 skala Y, poros dasar.');
 box('base','wood',0,0,.013,.64,.44,.026,.007);
 box('field','grass',0,0,.030,.60,.40,.008,.003);
 for(const x of [-.297,.297])box('rim','wood',x,0,.037,.014,.39,.012);
 for(const y of [-.195,.195])box('rim','wood',0,y,.037,.59,.014,.012);
 box('r_bar0_column','blue',-.12,0,.259,.06,.06,.45,.004);
 box('r_bar1_column','redpaint',.12,0,.224,.06,.06,.38,.004);
 end('barang-papan-banding-sepakbola');
 }
 return out;
}
const out=models();
fs.mkdirSync('assets/forma/src',{recursive:true});
for(const [k,s] of Object.entries(out)){if(process.argv[2]&&!process.argv[2].split(',').includes(k))continue;fs.writeFileSync('assets/forma/src/'+k+'.forma',s);console.log(k,s.split('\n').filter(l=>l.includes(' = ')&&!l.startsWith('_')).length);}
