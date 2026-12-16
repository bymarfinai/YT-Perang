// Episode 032 — Sculta 0.4.7; editable generator.
import fs from 'node:fs';
function makeModels(){
 const out={};let L=[],i=0;const C={brick:['brick',[.36,.18,.12]],stone:['stone',[.71,.65,.51]],roof:['shingle',[.17,.20,.23]],copper:['paint',[.20,.45,.36]],red:['paint',[.64,.065,.045]],dark:['black',[.045,.045,.04]],iron:['iron',[.18,.19,.19]],chrome:['chrome',[.67,.69,.70]],brass:['brass',[.65,.43,.16]],glass:['glass',[.12,.17,.19]],lamp:['skyglass',[.95,.83,.48]],wood:['oak',[.34,.19,.09]],plank:['planks',[.32,.20,.12]],paper:['paint',[.86,.80,.65]],cream:['paint',[.82,.79,.69]],green:['paint',[.12,.24,.17]],yellow:['paint',[.79,.49,.075]],pink:['rubber',[.65,.27,.24]],graphite:['black',[.055,.06,.065]],wax:['paint',[.48,.055,.047]],concrete:['concrete',[.39,.38,.35]]};
 const f=x=>String(Math.round(x*1e6)/1e6||0),t=a=>'('+a.map(f).join(',')+')',pts=a=>'['+a.map(t).join(',')+']';
 function start(k,d){L=['# '+k+' — dibuat oleh tools/forma/kit-teka-teki-032.mjs; edit generatornya, bukan file ini.','# '+d,'# Meter; depan -Y, z atas. Dimensi dan sisi tak teramati adalah perkiraan.'];i=0;}
 function end(k){out[k]=L.join('\n')+'\n';}
 function note(s){L.push('# '+s);}
 function part(n,s,m){const [mat,col]=C[m];L.push(n+'_'+String(++i).padStart(4,'0')+' = '+s+' | mat("'+mat+'", color='+t(col)+', roughness='+(['chrome','glass','brass'].includes(m)?.27:.8)+', metallic='+(['chrome','brass','iron'].includes(m)?.5:0)+')');}
 function box(n,m,x,y,z,w,d,h,b=0){part(n,'box'+t([w,d,h])+(b?' | bevel(sharp,'+f(b)+')':'')+' | move'+t([x,y,z]),m);}
 function cyl(n,m,x,y,z,r,h,segs=32,axis='z'){part(n,`cyl(${f(r)},${f(h)},axis=${axis},segs=${segs}) | move`+t([x,y,z]),m);}
 function ring(n,m,x,y,z,r,w,segs=40,rot=null){part(n,`torus(${f(r)},${f(w)},segs=${segs})`+(rot?' | rot'+t(rot):'')+' | move'+t([x,y,z]),m);}
 function rod(n,m,a,b,w){let d=b.map((v,k)=>v-a[k]),h=Math.hypot(d[0],d[1]),len=Math.hypot(...d);if(len<1e-7)return;part(n,'box'+t([len+w*.12,w,w])+' | rot'+t([0,-Math.atan2(d[2],h)*180/Math.PI,Math.atan2(d[1],d[0])*180/Math.PI])+' | move'+t(a.map((v,k)=>(v+b[k])/2)),m);}
 function loft(n,m,zr,segs=32,x=0,y=0){part(n,'loft(['+zr.map(([z,r])=>`(${f(z)},${pts(Array.from({length:segs},(_,i)=>[r*Math.cos(i*2*Math.PI/segs),r*Math.sin(i*2*Math.PI/segs)]))})`).join(',')+`],segs=${segs}) | move`+t([x,y,0]),m);}
 function polyXZ(n,m,p,y,d){part(n,`extrude2d(${pts(p)},z0=${f(-d/2)},z1=${f(d/2)}) | rot(90,0,0) | move`+t([0,y,0]),m);}
 function win(x,y,z,w,h,side=0){
   const sy=side?1:-1;
   box('glass','glass',x,y,z,w-.17,.07,h-.16);
   const yy=y+sy*.19;
   for(const xx of [x-w/2,x+w/2])box('kusen','stone',xx,yy,z,.14,.35,h+.19);
   for(const zz of [z-h/2,z+h/2])box('kusen','stone',x,yy,zz,w+.18,.35,.14);
   box('ambang','stone',x,yy,z-h/2-.13,w+.32,.48,.16);
   for(const xx of [x-w/6,x+w/6])box('munting','stone',xx,yy,z,.085,.19,h);
   box('munting','stone',x,yy,z+h*.24,w,.19,.09);
 }
 function wall(n,x,y,w,h,ws){
   L.push('_'+n+' = box'+t([w,.48,h])+' | move'+t([x,y,h/2]));
   for(const [xx,z,ww,hh] of ws)L.push('_'+n+' = _'+n+' | cut(box'+t([ww,.9,hh])+',at=['+t([xx,y,z])+'])');
   part(n,'_'+n,'brick');
 }
 function roof(n,x,y,w,d,z,rise){
   polyXZ(n,'roof',[[x-w/2-.22,z],[x,z+rise],[x+w/2+.22,z]],y,d+.4);
   for(const sign of [-1,1])rod('lis_atap','stone',[x+sign*(w/2+.28),y-d/2-.24,z],[x,y-d/2-.24,z+rise],.16);
 }
 // Mansion: photo-derived facade hierarchy, approximate non-surveyed envelope.
 start('gedung-bletchley-park','Foto Art Fund dan Historic England: bata merah, kubah tembaga kiri, oriel di atas portal lengkung, dua gable kanan, cerobong tinggi. Rekonstruksi artistik, bukan ukuran terukur.');
 box('plinth','stone',0,0,.16,24.8,13.5,.32);
 const front=[[-7,2.2,2.3,2.1],[-7,5.6,2.3,2.0],[-2.5,5.7,2.25,2.3],[2.3,2.3,2.75,2.3],[2.3,5.7,2.75,2.25],[7.0,2.3,2.75,2.3],[7.0,5.7,2.75,2.25],[10.4,2.2,1.2,2.0],[10.4,5.7,1.2,2.0]];
 wall('muka',0,-6,24,7.9,front.concat([[-2.5,1.8,2.3,3.5]]));
 const back=[-9,-5,0,5,9].flatMap(x=>[[x,2.3,1.6,2.0],[x,5.6,1.6,2.1]]);
 wall('belakang',0,6,24,7.9,back);
 for(const [x,z,w,h] of front)win(x,-5.77,z,w,h);
 for(const [x,z,w,h] of back)win(x,5.77,z,w,h,1);
 for(const x of [-11.78,11.78]){
   const ws=[-3,0,3].flatMap(y=>[[y,2.3],[y,5.6]]);
   let n=x<0?'kiri':'kanan';L.push('_'+n+' = box(.48,12,7.9) | move'+t([x,0,3.95]));
   for(const [y,z] of ws)L.push('_'+n+' = _'+n+' | cut(box(.9,1.55,2.1),at=['+t([x,y,z])+'])');
   part(n,'_'+n,'brick');
   const sign=Math.sign(x);
   for(const [y,z] of ws){
     box('glass','glass',x-sign*.23,y,z,.07,1.38,1.93);
     for(const yy of [y-.76,y+.76])box('kusen','stone',x+sign*.09,yy,z,.35,.13,2.23);
     for(const zz of [z-1.05,z+1.05])box('kusen','stone',x+sign*.09,y,zz,.35,1.68,.14);
     box('sill','stone',x+sign*.13,y,z-1.16,.48,1.82,.16);
     box('munting','stone',x+sign*.08,y,z,.19,.09,2.05);
     box('munting','stone',x+sign*.08,y,z+.45,.19,1.5,.09);
   }
   for(const z of [.42,3.75,7.7])box('stringcourse','stone',x,0,z,.66,12.3,.20);
   for(const y of [-5.7,5.7])box('pipa','iron',x+sign*.36,y,3.9,.11,.11,7.5);
 }
 for(const y of [-6,6])for(const z of [.42,3.77,7.7])box('stringcourse','stone',0,y,z,24.3,.65,.21);
 // Gables and slate roof, distinctive raised bays.
 // Main ridge along the long axis; intersecting gables over the two projecting bays.
 part('main_roof','extrude2d([(-6.25,7.86),(0,11.0),(6.25,7.86)],z0=-12.25,z1=12.25) | rot(90,0,90)','roof');
 for(const y of [-6.27,6.27])box('gutter','iron',0,y,7.81,24.5,.14,.12);
 for(const x of [-11.95,11.95])for(const sign of [-1,1])rod('bargeboard','stone',[x,sign*6.25,7.87],[x,0,11.0],.17);
 // Separate pitched roofs over front gables.
 for(const x of [2.3,7])roof('cross_roof',x,-5.05,4.2,4.6,7.82,2.58);
 // Rear roof vent and small service skylights, deliberately distinct.
 box('roof_vent','brick',-3,2.4,10.1,.8,.85,1.15);
 box('vent_cap','stone',-3,2.4,10.71,1,.99,.12);
 for(const x of [2,5]){part('skylight_frame','box(1.0,1.2,.12) | rot(26,0,0) | move'+t([x,3.8,9.17]),'stone');part('skylight','box(.83,1.01,.08) | rot(26,0,0) | move'+t([x,3.8,9.24]),'glass');}
 for(const x of [2.3,7]){
   box('bay','brick',x,-6.45,4.0,3.7,.85,7.7);
   // recess made by framed aperture in separate projecting bay wall.
   for(const z of [2.3,5.7]){
     box('bayglass','glass',x,-6.92,z,2.65,.06,2.08);
     for(const xx of [x-1.35,x-.46,x+.46,x+1.35])box('bayframe','stone',xx,-7.01,z,.13,.26,2.32);
     for(const zz of [z-1.1,z+.55,z+1.1])box('bayframe','stone',x,-7.01,zz,2.84,.26,.12);
     box('bay_sill','stone',x,-7.02,z-1.23,3.05,.48,.17);
   }
   for(const xx of [x-1.70,x+1.70])box('baypilaster','stone',xx,-6.9,4.0,.22,.31,7.65);
   polyXZ('gable','brick',[[x-2.1,7.8],[x,10.25],[x+2.1,7.8]],-6.5,.65);
   for(let j=-3;j<=3;j++){const xx=x+j*.47,hh=2.05-Math.abs(j)*.47;box('gable_timber','stone',xx,-6.88,7.91+hh/2,.12,.13,hh);}
   for(const sign of [-1,1])rod('gable_lis','stone',[x+sign*2.2,-6.92,7.78],[x,-6.92,10.40],.20);
   box('bay_band','stone',x,-6.95,3.78,3.8,.48,.23);
   for(let j=0;j<13;j++)box('dentil','stone',x-1.68+j*.28,-7.15,7.56,.14,.18,.22);
 }
 // Left octagonal bay and shaped copper dome.
 cyl('turret','brick',-7.7,-6.85,3.95,2.45,7.9,8);
 for(const z of [.40,3.65,7.63])cyl('turret_band','stone',-7.7,-6.85,z,2.53,.21,8);
 for(const ang of [-135,-90,-45,0,180]){
   const q=ang*Math.PI/180;
   for(const z of [2.15,5.55]){
     const X=-7.7+2.29*Math.cos(q),Y=-6.85+2.29*Math.sin(q);
     const rot=ang+90;
     part('turret_glass','box(1.32,.06,1.95) | rot'+t([0,0,rot])+' | move'+t([X,Y,z]),'glass');
     for(const off of [-.70,0,.70])part('turret_frame','box(.11,.18,2.15) | rot'+t([0,0,rot])+' | move'+t([X+off*Math.cos(q+Math.PI/2),Y+off*Math.sin(q+Math.PI/2),z]),'stone');
     for(const zz of [z-1.03,z+.6,z+1.03])part('turret_lintel','box(1.52,.19,.12) | rot'+t([0,0,rot])+' | move'+t([X,Y,zz]),'stone');
   }
 }
 loft('dome','copper',[[7.75,2.65],[8.0,2.67],[8.35,2.15],[9.1,1.72],[10,1.5],[10.7,1.15],[11.15,.42],[11.25,.12]],48,-7.7,-6.85);
 for(let a=0;a<360;a+=45){
   const q=a*Math.PI/180,pr=[[7.85,2.67],[8.35,2.17],[9.1,1.74],[10,1.52],[10.7,1.17],[11.17,.45]];
   for(let j=0;j<pr.length-1;j++)rod('dome_rib','copper',[-7.7+pr[j][1]*Math.cos(q),-6.85+pr[j][1]*Math.sin(q),pr[j][0]],[-7.7+pr[j+1][1]*Math.cos(q),-6.85+pr[j+1][1]*Math.sin(q),pr[j+1][0]],.085);
 }
 cyl('finial','copper',-7.7,-6.85,11.5,.09,.5,20);
 // Recessed entrance, arch voussoirs and ornate oriel.
 box('door_recess','dark',-2.5,-5.78,1.6,2.24,.07,3.2);
 for(const x of [-3.8,-1.2]){box('column','stone',x,-6.48,1.38,.40,.60,2.76);box('capital','stone',x,-6.48,2.76,.60,.75,.25);}
 for(let j=0;j<12;j++){const a=j*Math.PI/12,b=(j+1)*Math.PI/12;polyXZ('arch','stone',[[-2.5+1.12*Math.cos(a),2.64+1.12*Math.sin(a)],[-2.5+1.44*Math.cos(a),2.64+1.44*Math.sin(a)],[-2.5+1.44*Math.cos(b),2.64+1.44*Math.sin(b)],[-2.5+1.12*Math.cos(b),2.64+1.12*Math.sin(b)]],-6.48,.48);}
 box('oriel','stone',-2.5,-6.56,5.7,2.82,.85,2.65);
 box('oriel_glass','glass',-2.5,-7.02,5.8,2.38,.06,2.0);
 for(const x of [-3.68,-2.89,-2.11,-1.32])box('oriel_munting','stone',x,-7.10,5.8,.12,.20,2.1);
 for(const z of [4.77,6.37,6.83])box('oriel_lis','stone',-2.5,-7.10,z,2.7,.22,.14);
 for(let j=0;j<5;j++)box('gable_step','brick',-2.5,-6.3,7.95+j*.32,3.7-j*.60,.58,.33);
 for(let j=0;j<5;j++)box('gable_step_lis','stone',-2.5,-6.65,8.1+j*.32,3.82-j*.60,.20,.12);
 for(const [x,y,h] of [[-9,1,2.4],[-4,2,3.2],[1,-1,2.8],[6,2,2.2],[10,-1,2.7]]){box('chimney','brick',x,y,9.6+h/2,.78,.72,h);box('coping','stone',x,y,9.6+h,.96,.91,.22);for(const dx of [-.2,.2])cyl('pot','brick',x+dx,y,9.82+h,.15,.4,16);}
 box('rear_service','brick',7,5.8,1.55,4.0,2.1,3.1);box('rear_door','wood',7,6.92,1.35,1.35,.10,2.5);box('rear_canopy','roof',7,7.0,3.12,4.35,1.8,.20);
 box('rear_tower','brick',10,4.5,5.15,3.2,3.1,10.3);
 for(const x of [8.5,9.5,10.5,11.5])for(const y of [3.05,5.95])box('battlement','stone',x,y,10.52,.55,.42,.44);
 for(const x of [-10,10])for(const y of [-5.75,5.75])for(let z=.6;z<7.6;z+=.7)box('quoin','stone',x,y,z,.4,.24,.35);
 end('gedung-bletchley-park');
 // 2: London K6 telephone kiosk, three glazed sides, door as independent part.
 start('barang-bilik-telepon-london','Science Museum Group K6 dan Historic England: sekitar 2,4 m, kubah dangkal, panel merah, kaca 3x8. Tanpa lambang. Pintu: poros engine [-.42,0,.45], sumbu Y.');
 box('base','red',0,0,.055,.96,.96,.11,.018);
 for(const x of [-.425,.425])for(const y of [-.425,.425])box('corner','red',x,y,1.12,.10,.10,2.14);
 for(let a=0;a<4;a++){
   const q=a*Math.PI/2,co=Math.cos(q),si=Math.sin(q),p=a===0?'r_daun_':'';
   const b=(n,m,x,z,w,d,h,depth=.445)=>{const X=x*co+depth*si,Y=x*si-depth*co;part(p+n,'box'+t([w,d,h])+' | rot'+t([0,0,a*90])+' | move'+t([X,Y,z]),m);};
   b('bottom','red',0,.36,.76,.065,.48);
   // Fixed transom and sign above the movable door.
   part('header','box(.80,.07,.30) | rot'+t([0,0,a*90])+' | move'+t([.445*si,-.445*co,2.01]),'red');
   part('sign','box(.67,.018,.17) | rot'+t([0,0,a*90])+' | move'+t([.485*si,-.485*co,2.02]),'cream');
   for(const x of [-.37,-.245,.245,.37])b('muntin','red',x,1.24,.065,.075,1.32);
   for(let j=0;j<=8;j++)b('muntin','red',0,.57+j*.166,.76,.075,.057);
   for(const [x,w] of [[-.31,.075],[0,.43],[.31,.075]])b('glass','glass',x,1.24,w,.022,1.30,.426);
   if(a===0){b('handle','brass',.32,1.04,.065,.12,.17,.49);for(const z of [.78,1.85])b('hinge','iron',-.41,z,.09,.07,.12,.49);}
 }
 box('cornice','red',0,0,2.17,1.00,1.00,.12,.025);
 // K6 roof: square plan with a shallow rounded cap rather than a circular umbrella.
 const capProfile=(r)=>Array.from({length:32},(_,j)=>{const q=j*Math.PI/16,c=Math.cos(q),d=Math.sin(q);return [r*Math.sign(c)*Math.pow(Math.abs(c),.42),r*Math.sign(d)*Math.pow(Math.abs(d),.42)];});
 part('dome','loft(['+[[2.23,.49],[2.29,.47],[2.35,.39],[2.40,.24],[2.42,.045]].map(([z,r])=>'('+f(z)+','+pts(capProfile(r))+')').join(',')+'],segs=32)','red');
 box('telephone','dark',0,.32,1.36,.28,.15,.38,.02);
 box('shelf','wood',0,.24,1.03,.56,.38,.065);
 cyl('r_lamps_bulb','lamp',0,0,2.13,.06,.08,24);
 end('barang-bilik-telepon-london');
 // 3: Enigma exterior museum prop, visible keypad and lampboard, no cipher internals.
 start('barang-mesin-enigma','Foto Science Museum Group dan TNMOC: kotak kayu, tombol bundar, lampboard, roda dekoratif terlihat, tutup. Model eksterior nonfungsional; tanpa kabel/rotor internal. Tutup: poros [0,.115,-.16], sumbu X.');
 box('case_base','wood',0,0,.012,.36,.34,.024,.004);
 for(const x of [-.173,.173])box('case_wall','wood',x,0,.067,.018,.34,.11,.002);
 for(const y of [-.161,.161])box('case_wall','wood',0,y,.067,.33,.018,.11,.002);
 box('face','dark',0,0,.116,.321,.302,.016,.003);
 for(let row=0;row<3;row++){
   const count=row===1?8:9;
   for(let j=0;j<count;j++){
     const x=(j-(count-1)/2)*.033,y=-.116+row*.035;
     cyl('keyrim','chrome',x,y,.132,.012,.009,24);
     cyl('key','dark',x,y,.139,.0097,.009,24);
     const ly=.010+row*.031;
     cyl('lamp_rim','chrome',x,ly,.127,.011,.006,24);
     cyl('r_lamps_lens','lamp',x,ly,.132,.0085,.004,24);
   }
 }
 box('rotor_panel','dark',0,.122,.132,.29,.052,.023,.003);
 for(const x of [-.075,0,.075]){
   cyl('dial_dekoratif','chrome',x,.122,.145,.026,.013,32,'x');
   for(let a=0;a<360;a+=30){let q=a*Math.PI/180;box('dial_ridge','iron',x,.122+.024*Math.cos(q),.145+.024*Math.sin(q),.019,.005,.005);}
 }
 // Lid open vertically; no internal mechanical components.
 box('r_tutup_panel','wood',0,.165,.275,.36,.020,.315,.004);
 for(const x of [-.165,.165])box('r_tutup_rail','wood',x,.148,.275,.023,.026,.315);
 for(const z of [.125,.427])box('r_tutup_rail','wood',0,.148,z,.33,.026,.025);
 box('r_tutup_pad','dark',0,.149,.28,.29,.012,.205,.004);
 for(const x of [-.125,.125]){
   cyl('hinge','brass',x,.16,.12,.009,.043,20,'x');
   box('latch','brass',x,-.172,.085,.034,.012,.055,.002);
 }
 for(const x of [-.052,.052])box('handle_mount','brass',x,-.175,.045,.023,.01,.026);
 rod('handle','dark',[-.052,-.181,.045],[-.035,-.203,.045],.014);
 rod('handle','dark',[-.035,-.203,.045],[.035,-.203,.045],.014);
 rod('handle','dark',[.035,-.203,.045],[.052,-.181,.045],.014);
 end('barang-mesin-enigma');
 // 4: stopwatch laid face-up; separate two hands and pusher.
 start('barang-stopwatch-klasik','Stopwatch mekanik museum: casing logam bundar, cincin, crown, dua jarum. Bentuk umum, bukan tipe historis terukur. Jarum poros engine [0,.027,0], sumbu Y.');
 cyl('case','chrome',0,0,.012,.061,.024,64);
 ring('bezel','chrome',0,0,.024,.055,.005,64);
 cyl('face','cream',0,0,.025,.051,.003,64);
 for(let a=0;a<360;a+=6){let q=a*Math.PI/180,rr=.046;part('tick','box'+t([a%30?.0012:.0024,a%30?.004:.007,.0006])+' | rot'+t([0,0,-a])+' | move'+t([rr*Math.sin(q),rr*Math.cos(q),.027]),'dark');}
 box('r_jarum_tangan','wax',0,-.021,.0285,.0018,.047,.0012);
 box('r_menit_tangan','dark',0,-.012,.0298,.0030,.031,.0015);
 cyl('pin','chrome',0,0,.031,.003,.003,20);
 cyl('crown','chrome',0,-.065,.012,.007,.012,24,'y');
 cyl('r_tombol_pusher','chrome',0,-.075,.012,.011,.012,24,'y');
 ring('loop','chrome',0,-.091,.012,.011,.0027,32);
 end('barang-stopwatch-klasik');
 // 5: pencil with actual hex barrel, sharpened wood, graphite, ferrule.
 start('barang-pensil-kayu','Pensil kayu heksagonal generik, 17 cm, ujung grafit dan ferrule. Dibuat mendatar.');
 cyl('barrel','yellow',0,0,.0045,.0045,.145,6,'x');
 part('wood_tip','loft([(0,'+pts(Array.from({length:6},(_,j)=>[.0045*Math.cos(j*Math.PI/3),.0045*Math.sin(j*Math.PI/3)]))+'),(.014,'+pts(Array.from({length:6},(_,j)=>[.0013*Math.cos(j*Math.PI/3),.0013*Math.sin(j*Math.PI/3)]))+')],segs=6) | rot(0,-90,0) | move(-.0725,0,.0045)','paper');
 cyl('graphite','graphite',-.088,0,.0045,.0012,.004,12,'x');
 cyl('ferrule','chrome',.077,0,.0045,.0048,.010,24,'x');
 for(const x of [.074,.077,.08])ring('ferrule_rib','chrome',x,0,.0045,.0047,.00035,24,[0,90,0]);
 cyl('eraser','pink',.086,0,.0045,.0043,.010,24,'x');
 end('barang-pensil-kayu');
 // 6: folded newspaper stack with edge layers, hias on top.
 start('barang-tumpuk-koran','IWM London 1941 dan London Museum: koran lipat dan tumpukan. Judul generik di lapisan hias, tidak menyalin edisi asli.');
 for(let j=0;j<13;j++){const a=j%3-1;box('lembar','paper',a*.003,0,.004+j*.006,.40,.285,.006,.001);box('fold','cream',a*.003,-.143,.004+j*.006,.40,.008,.005);}
 box('top','paper',0,0,.082,.40,.285,.004,.001);
 end('barang-tumpuk-koran');
 // 7: newsstand, stepped racks and generic header.
 start('barang-lapak-koran-london','Foto IWM dan arsip pedagang koran London: lapak kayu sederhana dan papan headline. Desain generik.');
 for(const x of [-.63,.63])for(const y of [-.31,.31])box('leg','wood',x,y,.48,.09,.09,.96,.01);
 box('counter','wood',0,0,.94,1.38,.76,.09,.014);
 box('back','plank',0,.34,1.30,1.36,.075,.72);
 for(const x of [-.63,.63])box('side','wood',x,0,.63,.09,.65,.12);
 box('lower_shelf','plank',0,0,.31,1.25,.65,.055);
 for(const x of [-.48,0,.48])for(let j=0;j<6;j++)box('paper_stack','paper',x,-.10,1.00+j*.009,.39,.30,.009,.001);
 box('header','green',0,.35,1.72,1.42,.09,.24,.015);
 box('headline','cream',0,-.37,.56,1.02,.028,.44,.008);
 for(const x of [-.55,.55])rod('brace','wood',[x,-.29,.33],[x,.28,.85],.07);
 end('barang-lapak-koran-london');
 // 8: individual writing desk with apron, turned legs, pencil tray.
 start('perabot-meja-tes-1940','Meja tulis tunggal generik dari foto kelas 1940: kayu, apron, kaki, penyangga, laci. Ukuran artistik 1.10 x .64 x .76 m.');
 box('top','wood',0,0,.735,1.10,.64,.05,.012);
 for(const x of [-.47,.47])for(const y of [-.25,.25]){
   loft('leg','wood',[[0,.027],[.13,.029],[.22,.036],[.60,.037],[.69,.044]],12,x,y);
 }
 for(const y of [-.27,.27])box('apron','wood',0,y,.65,1.02,.065,.115);
 for(const x of [-.48,.48])box('apron','wood',x,0,.65,.075,.52,.115);
 box('drawer','wood',0,-.285,.653,.42,.06,.092,.006);
 cyl('knob','brass',0,-.327,.65,.014,.025,24,'y');
 for(const x of [-.47,.47])box('stretcher','wood',x,0,.18,.05,.49,.055);
 box('rear_stretcher','wood',0,.25,.18,.94,.05,.055);
 box('tray','wood',0,.22,.763,.28,.035,.006,.002);
 end('perabot-meja-tes-1940');
 // 9: letter and blank wax seal.
 start('barang-surat-bersegel','Amplop kertas generik sesuai storyboard, lipatan dan segel lilin polos; bukan dokumen asli.');
 box('envelope','paper',0,0,.003,.24,.155,.006,.001);
 part('flap','extrude2d([(-.118,.074),(.118,.074),(0,-.020)],z0=.006,z1=.007)','cream');
 for(const x of [-1,1])rod('fold','cream',[x*.118,-.075,.0065],[0,.025,.0065],.0012);
 cyl('seal','wax',0,-.018,.0095,.022,.006,40);
 ring('seal_rim','wax',0,-.018,.013,.016,.0015,32);
 end('barang-surat-bersegel');
 return out;
}
const out=makeModels();
fs.mkdirSync('assets/forma/src',{recursive:true});
for(const [k,s] of Object.entries(out)){if(process.argv[2]&&!process.argv[2].split(',').includes(k))continue;fs.writeFileSync('assets/forma/src/'+k+'.forma',s);console.log(k,s.split('\n').filter(l=>l.includes(' = ')&&!l.startsWith('_')).length);}
