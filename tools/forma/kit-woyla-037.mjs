// Episode 037 — civilian educational and commemorative props.
import fs from 'node:fs';
function models(){
 const out={};let L=[],i=0;
 const C={cream:['paint',[.83,.81,.74]],white:['paint',[.85,.86,.83]],blue:['paint',[.15,.25,.42]],cloth:['canvas',[.18,.27,.40]],pale:['canvas',[.81,.77,.67]],wood:['oak',[.29,.16,.08]],dark:['black',[.05,.045,.04]],iron:['iron',[.21,.23,.24]],chrome:['chrome',[.65,.67,.68]],brass:['brass',[.63,.42,.18]],rubber:['rubber',[.04,.04,.04]],glass:['glass',[.13,.17,.19]],lamp:['skyglass',[.95,.57,.20]],flame:['skyglass',[1,.69,.29]],concrete:['concrete',[.50,.48,.44]],plaster:['plaster',[.69,.67,.61]],stone:['stone',[.48,.46,.41]]};
 const f=x=>String(Math.round(x*1e6)/1e6||0),t=a=>'('+a.map(f).join(',')+')',pts=a=>'['+a.map(t).join(',')+']';
 function start(k,d){
  L=['# '+k+' — dibuat oleh tools/forma/kit-woyla-037.mjs; edit generatornya, bukan file ini.','# '+d,'# Meter; depan -Y, z atas. Dimensi rinci dan sisi tidak terlihat perkiraan artistik.'];i=0;
 }
 function end(k){out[k]=L.join('\n')+'\n';}
 function part(n,s,m){
  const [mat,col]=C[m];
  L.push(n+'_'+String(++i).padStart(4,'0')+' = '+s+' | mat("'+mat+'", color='+t(col)+', roughness='+(['chrome','brass','glass'].includes(m)?.32:.82)+', metallic='+(['chrome','iron','brass'].includes(m)?.45:0)+')');
 }
 function box(n,m,x,y,z,w,d,h,b=0){
  part(n,'box'+t([w,d,h])+(b?' | bevel(sharp,'+f(b)+')':'')+' | move'+t([x,y,z]),m);
 }
 function cyl(n,m,x,y,z,r,h,segs=24,axis='z'){
  part(n,`cyl(${f(r)},${f(h)},axis=${axis},segs=${segs}) | move`+t([x,y,z]),m);
 }
 function sphere(n,m,x,y,z,a,b,c,segs=24){
  part(n,`sphere(1,segs=${segs}) | scale`+t([a,b,c])+' | move'+t([x,y,z]),m);
 }
 function ring(n,m,x,y,z,r,w,rot=null){
  part(n,`torus(${f(r)},${f(w)},segs=32)`+(rot?' | rot'+t(rot):'')+' | move'+t([x,y,z]),m);
 }
 function tube(n,m,a,r){part(n,'tube('+pts(a)+',r='+f(r)+')',m);}
 function rod(n,m,a,b,w){
  const d=b.map((v,k)=>v-a[k]),h=Math.hypot(d[0],d[1]),len=Math.hypot(...d);
  if(len<1e-7)return;
  part(n,'box'+t([len+w*.08,w,w])+' | rot'+t([0,-Math.atan2(d[2],h)*180/Math.PI,Math.atan2(d[1],d[0])*180/Math.PI])+' | move'+t(a.map((v,k)=>(v+b[k])/2)),m);
 }
 function ellipse(w,d,n=32,x=0,y=0){
  return Array.from({length:n},(_,j)=>[x+w*Math.cos(j*2*Math.PI/n),y+d*Math.sin(j*2*Math.PI/n)]);
 }
 function loft(n,m,zp,segs=32){
  part(n,'loft(['+zp.map(([z,p])=>'('+f(z)+','+pts(p)+')').join(',')+'],segs='+segs+')',m);
 }
 function pole(n,m,x,y,zr,segs=24){loft(n,m,zr.map(([z,r])=>[z,ellipse(r,r,segs,x,y)]),segs);}
 // 1 — generic civilian souvenir, intentionally unrelated to an exact aircraft type.
 {
  start('barang-miniatur-jet-sipil','Miniatur meja jet sipil generik era jet awal, inspirasi koleksi museum penerbangan. Bukan replika pesawat peristiwa; tanpa identitas, pintu, akses, kabin, mekanisme, atau ukuran teknik. Dimensi miniatur artistik.');
  box('plinth','wood',0,0,.014,.34,.24,.028,.008);
  box('plinth_inlay','brass',0,-.117,.015,.24,.006,.013,.001);
  pole('stand','chrome',0,0,[[.028,.025],[.04,.022],[.08,.009],[.15,.009],[.16,.016]],24);
  const sections=[[-.24,.006,.006],[-.223,.021,.022],[-.19,.033,.033],[-.13,.036,.036],[.12,.036,.036],[.18,.027,.027],[.224,.011,.014],[.24,.004,.006]];
  part('body','loft(['+sections.map(([z,w,h])=>'('+f(z)+','+pts(ellipse(w,h))+')').join(',')+'],segs=32) | rot(90,0,0) | move(0,0,.19)','white');
  // Opaque painted windows, no interior or openings.
  for(const s of [-1,1]){
   for(let j=0;j<13;j++)box('painted_window','dark',s*.035,-.118+j*.018,.202,.003,.008,.009,.001);
   rod('stripe','blue',[s*.036,-.13,.187],[s*.036,.12,.187],.004);
   box('cockpit_mark','dark',s*.016,-.195,.207,.010,.022,.007,.002);
   const wing=[[s*.027,-.045],[s*.20,.058],[s*.20,.092],[s*.16,.093],[s*.032,.045]];
   part('wing','extrude2d('+pts(wing)+',z0=.176,z1=.186) | bevel(sharp,.0015)','white');
   part('tailplane','extrude2d('+pts([[s*.015,.156],[s*.083,.201],[s*.080,.219],[s*.015,.201]])+',z0=.185,z1=.191)','blue');
   box('display_pod_join','white',s*.085,.024,.171,.014,.034,.026,.003);
   sphere('engine_pod','white',s*.085,.024,.152,.016,.041,.016);
   cyl('pod_trim','chrome',s*.085,-.009,.152,.014,.006,24,'y');
   cyl('pod_face','dark',s*.085,-.013,.152,.009,.003,24,'y');
  }
  part('fin','extrude2d([(.136,.205),(.184,.282),(.222,.282),(.212,.205)],z0=-.005,z1=.005) | rot(90,0,90)','blue');
  box('stand_cap','chrome',0,0,.158,.035,.045,.011,.004);
  end('barang-miniatur-jet-sipil');
 }
 // 2 — single standalone passenger chair, no aircraft layout.
 {
  start('perabot-kursi-penumpang-retro','Kursi penumpang tunggal generik era 1970-an, inspirasi SFO Museum Remain Seated: bantalan tebal, rangka logam, armrest. Bukan kursi/konfigurasi pesawat peristiwa.');
  for(const x of [-.20,.20]){
   box('foot','iron',x,0,.035,.085,.54,.07,.012);
   rod('front_leg','chrome',[x,-.18,.07],[x,-.19,.39],.047);
   rod('rear_leg','chrome',[x,.18,.07],[x,.16,.39],.047);
   rod('sidebrace','iron',[x,-.18,.17],[x,.16,.32],.035);
   box('seat_rail','iron',x,0,.415,.052,.47,.06,.008);
   rod('arm_stem','chrome',[x,.13,.43],[x,.13,.65],.045);
   box('arm_pad','dark',x,-.005,.665,.070,.37,.055,.018);
  }
  for(const y of [-.17,.17])box('crossbrace','iron',0,y,.34,.43,.045,.045,.007);
  box('seat_shell','cream',0,0,.435,.45,.48,.08,.025);
  box('seat_pad','cloth',0,-.015,.497,.42,.45,.10,.037);
  for(const x of [-.14,0,.14])box('seam','blue',x,-.015,.545,.008,.38,.008,.001);
  part('back_shell','box(.46,.10,.68) | bevel(sharp,.035) | rot(-9,0,0) | move(0,.245,.81)','cream');
  part('back_pad','box(.414,.09,.61) | bevel(sharp,.032) | rot(-9,0,0) | move(0,.18,.81)','cloth');
  part('head_pad','box(.37,.055,.17) | bevel(sharp,.023) | rot(-9,0,0) | move(0,.155,1.04)','pale');
  box('rear_pocket','blue',0,.28,.64,.32,.045,.18,.015);
  box('pocket_edge','cream',0,.307,.725,.34,.018,.023,.004);
  box('hinge_cap','chrome',-.23,.19,.49,.025,.09,.09,.014);
  box('hinge_cap','chrome',.23,.19,.49,.025,.09,.09,.014);
  end('perabot-kursi-penumpang-retro');
 }
 // 3 — commemorative candle, isolated flame as an engine-controlled visual part.
 {
  start('barang-lilin-penghormatan','Lilin krem dengan tatakan kuningan dari referensi koleksi museum. Part lamps: nyala/padam dengan visibilitas dan emissive; tidak ada sistem api nyata.');
  pole('base','brass',0,0,[[0,.060],[.008,.068],[.015,.067],[.022,.049],[.030,.045],[.035,.038]],40);
  ring('base_trim','brass',0,0,.015,.061,.004);
  pole('wax','cream',0,0,[[.033,.029],[.038,.031],[.20,.030],[.244,.029],[.251,.025]],40);
  for(const [x,y,z,h] of [[.025,-.012,.216,.040],[-.023,-.016,.230,.028],[.013,.025,.221,.032]])sphere('wax_drip','cream',x,y,z,.006,.006,h/2,16);
  cyl('wick','dark',0,0,.258,.0022,.015,16);
  pole('r_lamps_flame','flame',0,0,[[.263,.002],[.269,.009],[.280,.010],[.294,.006],[.310,.0008]],24);
  end('barang-lilin-penghormatan');
 }
 // 4 — standalone wooden walking cane.
 {
  start('barang-tongkat-jalan-kayu','Tongkat jalan generik terinspirasi koleksi London Museum: kayu gelap, pegangan halus, cincin kuningan dan ujung karet. Pose tegak, bukan replika barang pribadi.');
  pole('shaft','wood',0,0,[[.025,.013],[.09,.014],[.80,.017],[.91,.019]],28);
  pole('rubber_tip','rubber',0,0,[[0,.018],[.008,.019],[.035,.017],[.046,.016]],24);
  for(const z of [.055,.865,.880])ring('collar','brass',0,0,z,z<.1?.014:.017,.003);
  const a=[];
  for(let j=0;j<=14;j++){
   const q=j*Math.PI/14;
   a.push([.075*(1-Math.cos(q)),0,.90+.075*Math.sin(q)]);
  }
  tube('handle','wood',a,.019);
  sphere('endcap','wood',.15,0,.90,.019,.019,.019,20);
  end('barang-tongkat-jalan-kayu');
 }
 // 5 — civilian streetlamp, generic period design, no airport layout.
 {
  start('barang-lampu-jalan-natrium-retro','Lampu jalan generik 1970-an, referensi Smithsonian lampu natrium. Bentuk artistik; tidak menggambarkan posisi/jenis perlengkapan bandara peristiwa. Part lamps nyala/padam.');
  box('base','concrete',0,0,.15,.65,.65,.30,.05);
  box('foot_plate','iron',0,0,.32,.43,.43,.04,.012);
  for(const x of [-.17,.17])for(const y of [-.17,.17]){
   cyl('washer','chrome',x,y,.35,.043,.018,20);
   cyl('bolt','iron',x,y,.37,.028,.03,6);
  }
  pole('post','iron',0,0,[[.34,.105],[.85,.095],[3.3,.075],[5.8,.057],[6.35,.049]],24);
  tube('curved_arm','iron',[[0,0,6.33],[0,0,6.55],[0,-.10,6.75],[0,-.34,6.85],[0,-.72,6.87],[0,-1.04,6.87]],.052);
  box('fixture_top','iron',0,-1.13,6.86,.40,.71,.14,.045);
  box('fixture_trim','chrome',0,-1.13,6.78,.37,.68,.055,.02);
  // Small emissive bulb; housing/lens remain nonemissive.
  box('lens_frame','iron',0,-1.13,6.735,.34,.60,.045,.018);
  box('r_lamps_bulb','lamp',0,-1.13,6.702,.13,.36,.035,.010);
  for(const x of [-.14,.14])box('lens_edge','chrome',x,-1.13,6.713,.025,.55,.035,.005);
  box('service_plate','iron',0,-.100,.63,.13,.025,.31,.012);
  for(const z of [.51,.75])cyl('plate_screw','chrome',0,-.119,z,.009,.012,12,'y');
  end('barang-lampu-jalan-natrium-retro');
 }
 // 6 — fictional modernist public pavilion, not a real airport or site plan.
 {
  start('fasad-paviliun-publik-retro','Paviliun sipil fiktif gaya modernis pertengahan abad 20: kisi kaca, kolom, atap datar. Bukan replika terminal, fasilitas atau denah peristiwa; fasad dekoratif tertutup.');
  box('plinth','stone',0,0,.18,20.6,7.6,.36,.03);
  box('core','plaster',0,0,2.65,20,7,4.6);
  // Front and rear glazed bands on fictional mass, no internal geometry.
  for(const s of [-1,1]){
   const y=s*3.5;
   box('glazing_back','glass',0,y+s*.055,2.80,19.35,.085,2.74);
   for(let x=-9.6;x<=9.61;x+=1.2)box('mullion','iron',x,y+s*.135,2.80,.12,.16,2.84);
   for(const z of [1.40,2.46,4.20])box('transom','iron',0,y+s*.135,z,19.45,.16,.10);
   for(const z of [.57,4.63])box('course','stone',0,y+s*.12,z,20.3,.42,.20);
   for(const x of [-9.8,-5,0,5,9.8])box('column','concrete',x,y+s*.25,2.56,.37,.60,4.4);
   for(const x of [-8,-4,0,4,8])box('spandrel','cream',x,y+s*.105,.92,3.7,.14,.53);
  }
  for(const s of [-1,1]){
   const x=s*10;
   box('end_glass','glass',x+s*.055,0,2.75,.09,6.4,2.55);
   for(let y=-3;y<=3.01;y+=.75)box('end_mullion','iron',x+s*.135,y,2.75,.16,.10,2.67);
   for(const z of [1.46,2.45,4.04])box('end_transom','iron',x+s*.135,0,z,.16,6.55,.10);
   for(const z of [.57,4.63])box('course','stone',x,0,z,.42,7.4,.20);
   box('pipe','iron',x+s*.23,2.98,2.59,.12,.12,4.7);
  }
  box('roof','concrete',0,0,5.02,20.9,7.9,.38,.04);
  for(const y of [-3.82,3.82])box('coping','stone',0,y,5.28,20.85,.22,.15);
  for(const x of [-10.35,10.35])box('coping','stone',x,0,5.28,.22,7.65,.15);
  // Distinct roof utility block and vents, purely scenic.
  box('roof_annex','plaster',-5,1.15,5.82,4.1,2.3,1.28);
  box('annex_cap','concrete',-5,1.15,6.51,4.32,2.52,.18);
  for(const y of [.55,1.75])for(let j=0;j<5;j++)box('annex_louver','iron',-2.93,y,5.48+j*.17,.06,.76,.08);
  for(const x of [2,5.6,8]){
   box('vent','iron',x,.9,5.43,.72,.73,.46,.035);
   box('vent_cap','chrome',x,.9,5.71,.86,.85,.12,.025);
  }
  for(const x of [-7.5,-2.5,2.5,7.5]){
   box('canopy_light_case','iron',x,-3.79,4.78,.34,.16,.12);
   box('r_lamps_bulb','lamp',x,-3.81,4.70,.16,.075,.055,.008);
  }
  end('fasad-paviliun-publik-retro');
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
