// Episode 033 — Sculta 0.4.7. Nonfunctional historical exterior and scenic props.
import fs from 'node:fs';
function models(){
 const out={};let L=[],i=0;
 const C={oak:['oak',[.35,.19,.085]],wood:['wood',[.19,.09,.041]],plank:['planks',[.48,.29,.13]],wreck:['wood',[.12,.09,.065]],museum:['oak',[.23,.15,.09]],red:['paint',[.48,.075,.045]],gold:['paint',[.73,.48,.12]],skin:['paint',[.75,.49,.31]],blue:['paint',[.10,.20,.40]],green:['paint',[.14,.32,.15]],cream:['paint',[.75,.68,.51]],canvas:['canvas',[.79,.73,.57]],rope:['rope',[.34,.27,.17]],iron:['iron',[.18,.19,.19]],black:['black',[.04,.035,.028]],glass:['glass',[.10,.13,.15]],concrete:['concrete',[.40,.38,.34]],gray:['paint',[.30,.33,.34]],chrome:['chrome',[.61,.63,.65]],rubber:['rubber',[.035,.035,.032]],white:['paint',[.80,.79,.73]]};
 const f=x=>String(Math.round(x*1e6)/1e6||0),t=a=>'('+a.map(f).join(',')+')',pts=a=>'['+a.map(t).join(',')+']';
 function start(k,d){L=['# '+k+' — dibuat oleh tools/forma/kit-vasa-033.mjs; edit generatornya, bukan file ini.','# '+d,'# Meter, x lebar, y panjang (haluan -Y), z atas. Detail tersembunyi dan ukuran rinci perkiraan artistik.'];i=0;}
 function end(k){out[k]=L.join('\n')+'\n';}
 function note(s){L.push('# '+s);}
 function part(n,s,m){const [mat,col]=C[m];L.push(n+'_'+String(++i).padStart(4,'0')+' = '+s+' | mat("'+mat+'", color='+t(col)+', roughness='+(['chrome','glass'].includes(m)?.28:.82)+', metallic='+(['chrome','iron'].includes(m)?.45:0)+')');}
 function box(n,m,x,y,z,w,d,h,b=0){part(n,'box'+t([w,d,h])+(b?' | bevel(sharp,'+f(b)+')':'')+' | move'+t([x,y,z]),m);}
 function cyl(n,m,x,y,z,r,h,segs=24,axis='z'){part(n,`cyl(${f(r)},${f(h)},axis=${axis},segs=${segs}) | move`+t([x,y,z]),m);}
 function sphere(n,m,x,y,z,a,b,c,segs=16){part(n,`sphere(1,segs=${segs}) | scale`+t([a,b,c])+' | move'+t([x,y,z]),m);}
 function ring(n,m,x,y,z,r,w,segs=32,rot=null){part(n,`torus(${f(r)},${f(w)},segs=${segs})`+(rot?' | rot'+t(rot):'')+' | move'+t([x,y,z]),m);}
 function tube(n,m,a,r){part(n,'tube('+pts(a)+',r='+f(r)+')',m);}
 function rod(n,m,a,b,w){const d=b.map((v,k)=>v-a[k]),h=Math.hypot(d[0],d[1]),len=Math.hypot(...d);if(len<1e-7)return;part(n,'box'+t([len+w*.15,w,w])+' | rot'+t([0,-Math.atan2(d[2],h)*180/Math.PI,Math.atan2(d[1],d[0])*180/Math.PI])+' | move'+t(a.map((v,k)=>(v+b[k])/2)),m);}
 function loft(n,m,zp,segs=48){part(n,'loft(['+zp.map(([z,p])=>'('+f(z)+','+pts(p)+')').join(',')+'],segs='+segs+')',m);}
 function pole(n,m,x,y,zr,segs=24){loft(n,m,zr.map(([z,r])=>[z,Array.from({length:segs},(_,j)=>[x+r*Math.cos(j*2*Math.PI/segs),y+r*Math.sin(j*2*Math.PI/segs)])]),segs);}
 function polyXZ(n,m,p,y,d){part(n,`extrude2d(${pts(p)},z0=${f(-d/2)},z1=${f(d/2)}) | rot(90,0,0) | move`+t([0,y,0]),m);}
 function polyYZ(n,m,p,x,d){part(n,`extrude2d(${pts(p)},z0=${f(-d/2)},z1=${f(d/2)}) | rot(90,0,90) | move`+t([x,0,0]),m);}
 const stations=[[-1,.015],[-.94,.26],[-.83,.56],[-.67,.81],[-.48,.96],[-.25,1],[0,1],[.22,.98],[.44,.93],[.63,.84],[.80,.73],[.94,.63],[1,.59]];
 const levels=[[0,.08,15.4,1.5],[.32,.50,18.3,1.2],[1.1,2.15,21,.7],[2.5,4.12,22.4,.3],[4.8,5.85,23.25,0],[6.3,5.74,23.7,0],[7.7,5.35,23.75,0],[9.15,4.54,23.75,0]];
 function plan(w,l,c){const a=stations.map(([y,x])=>[w*x,y*l+c]);return a.concat(a.slice().reverse().map(([x,y])=>[-x,y]));}
 function interp(z){for(let j=1;j<levels.length;j++)if(z<=levels[j][0]){const a=levels[j-1],b=levels[j],p=(z-a[0])/(b[0]-a[0]);return a.map((v,k)=>v+(b[k]-v)*p);}return levels.at(-1);}
 function width(y,z){const [,w,l,c]=interp(z),u=Math.max(-1,Math.min(1,(y-c)/l));for(let j=1;j<stations.length;j++)if(u<=stations[j][0]){const [a,b]=stations[j-1],[d,e]=stations[j];return w*(b+(e-b)*(u-a)/(d-a));}return w*.59;}
 function outline(n,m,z,r,offset=.045){const [,w,l,c]=interp(z);for(const s of [-1,1]){const a=stations.map(([q,k])=>[s*(w*k+offset),q*l+c,z]);for(let j=0;j<a.length-1;j++)rod(n,m,a[j],a[j+1],r);}}
 function figure(x,y,z,h,s,pal){
  const [robe,face,trim]=pal;
  sphere('robe',robe,x,y,z+h*.36,h*.20,h*.14,h*.34);
  sphere('shoulder',robe,x,y,z+h*.60,h*.23,h*.15,h*.17);
  sphere('head',face,x,y,z+h*.84,h*.115,h*.11,h*.14);
  sphere('hair',trim,x,y+s*h*.025,z+h*.925,h*.13,h*.11,h*.075);
  for(const dx of [-1,1]){rod('arm',face,[x+dx*h*.17,y,z+h*.62],[x+dx*h*.25,y+s*h*.025,z+h*.38],h*.09);box('foot',trim,x+dx*h*.09,y,z+h*.075,h*.13,h*.17,h*.11);}
  box('belt',trim,x,y+s*h*.13,z+h*.39,h*.32,h*.055,h*.075);
 }
 function rail(n,m,y0,y1,z,fn){for(const s of [-1,1]){for(let y=y0;y<=y1+.001;y+=1.15)box(n+'_post',m,s*fn(y),y,z+.46,.13,.13,.92);let a=[];for(let y=y0;y<y1;y+=1.15)a.push([s*fn(y),y,z+.9]);a.push([s*fn(y1),y1,z+.9]);for(let j=0;j<a.length-1;j++)rod(n+'_top',m,a[j],a[j+1],.16);}}
 function stair(x,y,z0,z1,len,m){for(let j=0;j<7;j++)box('tread',m,x,y+j*len/7,z0+(j+.5)*(z1-z0)/7,.9,.36,.13);for(const s of [-1,1])rod('stringer',m,[x+s*.48,y-.15,z0],[x+s*.48,y+len,z1],.15);}
 function sail(n,y,z0,z1,w0,w1,bill){
  function section(w,z){const a=[];for(let j=0;j<=16;j++){const u=-1+j/8;a.push([u*w/2,y-bill*(1-u*u)*Math.sin(Math.PI*(.17+.66*(z-z0)/(z1-z0)))-.07]);}return a.concat(a.slice().reverse().map(([x,yy])=>[x,yy+.14]));}
  loft(n,'canvas',[[z0,section(w0,z0)],[(z0+z1)/2,section((w0+w1)/2,(z0+z1)/2)],[z1,section(w1,z1)]],48);
  for(const u of [-.5,-.25,0,.25,.5]){const a=[];for(let j=0;j<=8;j++){const p=j/8; a.push([u*(w0+(w1-w0)*p),y-bill*(1-4*u*u)*Math.sin(Math.PI*(.17+.66*p))-.092,z0+(z1-z0)*p]);}for(let j=0;j<a.length-1;j++)rod('sail_seam','cream',a[j],a[j+1],.065);}
 }
 function ship(k,mode){
  const live=mode==='live',wreck=mode==='wreck',museum=mode==='museum';
  const body=live?'oak':wreck?'wreck':'museum',trim=live?'gold':body,dark=live?'wood':body,upper=live?'red':body,deck=live?'plank':body;
  start(k,'Vasa Museum model 1:10 dan foto bangkai/museum. Lambung nominal 47,5 m; lebar 11,7 m; panjang dengan bowsprit 69 m; draft visual 4,8 m; tiang utama 52,4 m. '+mode+'; eksterior pajangan nonfungsional.');
  note('Loft tertutup, port gelap dekoratif tidak tembus. Lunas z=0. Rudder pivot engine [0,4.5,-23.5], sumbu Y, ±.2 rad. Tidak ada meriam atau rancangan struktur internal.');
  // Wreck: sculpt a shallow exposed upper deck well, not a surveyed internal plan.
  if(wreck){
   const sh='loft(['+levels.map(([z,w,l,c])=>'('+f(z)+','+pts(plan(w,l,c))+')').join(',')+'],segs=64)';
   part('hull',sh+' | cut(box(5.0,25.0,2.3) | move(0,-1,9.15))',body);
  }else loft('hull',body,levels.map(([z,w,l,c])=>[z,plan(w,l,c)]),64);
  if(live){
   // Rich red upperworks at the visible weather deck, as in the painted museum model.
   loft('red_upperworks','red',[7.94,8.35,8.72,9.14].map(z=>{const [,w,l,c]=interp(z);return [z,plan(w+.075,l+.025,c)];}),64);
   for(const z of [8.03,8.93])outline('gold_upper_line','gold',z,.12,.17);
  }
  box('keel',dark,0,1,.15,.28,30,.30);
  for(let z=1.1;z<9;z+=.49)outline('plank_seam',dark,z,.075,.04);
  for(const z of [3.9,5.3,7.15,8.65])outline('wale',dark,z,.20,.08);
  outline('upper_band',upper,8.15,.35,.12);
  // Two decorative rows of dark recessed-looking frames.
  for(const s of [-1,1])for(const z of [5.8,7.35])for(let j=0;j<12;j++){
   const y=-17.4+j*3.0+(z>6?.6:0),x=s*width(y,z),w=.92,h=.88;
   box('port_shadow','black',x+s*.07,y,z,.10,w,h);
   for(const zz of [z-h/2,z+h/2])box('port_frame',upper,x+s*.13,y,zz,.20,w+.22,.15);
   for(const yy of [y-w/2,y+w/2])box('port_frame',upper,x+s*.13,yy,z,.20,.15,h+.15);
   if(live)box('port_lid',upper,x+s*.42,y,z+.64,.50,w+.16,.12);
  }
  // Deck and raised castles.
  if(wreck){for(let j=0;j<20;j++){const y=-20+j*2;box('exposed_beam',body,0,y,9.25,2*width(y,9.15)-.25,.24,.22);}for(let j=0;j<12;j++)box('broken_plank',body,(j%5-2)*.65,-12+j*2.2,9.36,.3,1.4+(j%4)*.4,.15);}
  else{
   for(let j=0;j<21;j++){const y=-21+j*2.05;box('deck_board',deck,0,y,9.19,2*width(y,9.15)-.15,1.94,.105);}
   for(const y of [-7,6]){box('hatch_frame',dark,0,y,9.37,2.45,2.9,.25);for(let j=-4;j<=4;j++){box('grate',deck,j*.24,y,9.53,.11,2.65,.14);box('grate',deck,0,y+j*.28,9.53,2.2,.11,.14);}}
   cyl('capstan',dark,0,10,9.75,.43,1.1,16);cyl('capstan_top',deck,0,10,10.33,.60,.15,24);
   for(let a=0;a<360;a+=60){const q=a*Math.PI/180;rod('capstan_handle',deck,[0,10,10.2],[1.1*Math.cos(q),10+1.1*Math.sin(q),10.2],.13);}
  }
  rail('deckrail',upper,-18,12,9.25,y=>width(y,9.15)-.12);
  const fore=[[-22,1.85],[-20,2.8],[-16,3.8],[-12,4.25]];
  for(let j=0;j<fore.length-1;j++){const [a,w]=fore[j],[b,v]=fore[j+1];box('forecastle',upper,0,(a+b)/2,9.67,w+v,b-a+.12,1);box('foredeck',deck,0,(a+b)/2,10.22,w+v,b-a+.12,.16);}
  rail('fore_rail',upper,-21,-13,10.3,y=>2.0+(y+21)*.21);
  const stern=[{z:9.2,h:2.25,w:8.55,y:17.5,d:12.4},{z:11.45,h:2.1,w:7,y:19,d:9.4},{z:13.55,h:2.1,w:5.9,y:20.8,d:6.4}];
  for(const a of stern){
   box('sterncastle',upper,0,a.y,a.z+a.h/2,a.w,a.d,a.h,.13);
   box('stern_deck',deck,0,a.y,a.z+a.h,a.w+.15,a.d+.15,.16);
   const e=a.y+a.d/2;
   for(const z of [a.z+.22,a.z+a.h-.14])box('stern_band',trim,0,e+.04,z,a.w+.17,.24,.17);
   for(const s of [-1,1]){
    for(const z of [a.z+.20,a.z+a.h-.14])box('gallery_band',trim,s*(a.w/2+.05),a.y,z,.22,a.d,.18);
    for(let y=a.y-a.d/2+.8;y<a.y+a.d/2-.2;y+=1.18){box('gallery_glass',wreck?'black':'glass',s*(a.w/2+.07),y,a.z+a.h*.58,.08,.63,a.h*.49);for(const yy of [y-.39,y+.39])box('gallery_frame',trim,s*(a.w/2+.14),yy,a.z+a.h*.58,.16,.13,a.h*.55);box('gallery_sill',trim,s*(a.w/2+.16),y,a.z+.42,.25,.85,.14);}
   }
   const nx=a.w>8?5:a.w>6?4:3;
   for(let j=0;j<nx;j++){
    const x=(j-(nx-1)/2)*a.w/(nx+.4);
    box('stern_window',wreck?'black':'glass',x,e+.07,a.z+a.h*.55,a.w/(nx+.4)*.63,.07,a.h*.52);
    for(const dx of [-1,1])box('stern_frame',trim,x+dx*a.w/(nx+.4)*.35,e+.15,a.z+a.h*.55,.13,.16,a.h*.62);
    for(const zz of [a.z+.39,a.z+a.h-.30])box('stern_frame',trim,x,e+.15,zz,a.w/(nx+.4)*.78,.18,.13);
    for(const dx of [-.15,.15])box('stern_muntin',trim,x+dx,e+.15,a.z+a.h*.55,.065,.12,a.h*.52);
   }
  }
  if(!wreck){stair(-2,11.3,9.4,11.43,2.9,dark);stair(1.5,14.9,11.5,13.55,2.6,dark);}
  // Distinctive red and colored sculptural stern; no heraldry.
  const sy=23.90;
  // Continuous transom face behind the reliefs, linking the tiers rather than floating ornaments.
  polyXZ('transom_face',upper,[[-4.28,9.18],[4.28,9.18],[4.28,11.42],[3.55,11.42],[3.55,13.53],[3.02,13.53],[3.02,15.70],[-3.02,15.70],[-3.02,13.53],[-3.55,13.53],[-3.55,11.42],[-4.28,11.42]],23.88,.32);
  for(const [z,w] of [[9.31,8.5],[11.48,7.12],[13.60,6.04],[15.63,6.1]])box('transom_gold_band',trim,0,24.09,z,w,.24,.15);
  for(const x of [-2.35,2.35]){
   ring('crest_scroll',trim,x,24.12,16.05,.28,.065,24,[90,0,0]);
   rod('crest_scroll_stem',trim,[x,24.12,15.77],[x*.86,24.12,15.49],.11);
  }
  polyXZ('crest',upper,[[-2.95,15.58],[2.95,15.58],[2.6,16.48],[1.5,17],[0,17.32],[-1.5,17],[-2.6,16.48]],sy,.30);
  const cr=[[-2.9,sy+.20,15.7],[-2.5,sy+.20,16.45],[-1.4,sy+.20,16.98],[0,sy+.20,17.28],[1.4,sy+.20,16.98],[2.5,sy+.20,16.45],[2.9,sy+.20,15.7]];
  for(let j=0;j<cr.length-1;j++)rod('crest_trim',trim,cr[j],cr[j+1],.18);
  sphere('crest_medallion',trim,0,sy+.25,16.16,.72,.22,.55);
  for(const x of [-2.35,-1.25,1.25,2.35])figure(x,sy+.28,15.45,.90,1,live?['cream','skin','gold']:[body,body,body]);
  for(const [z,n,w,h] of [[9.35,7,7.9,1.24],[11.63,6,6.7,1.32],[13.72,5,5.5,1.31]])for(let j=0;j<n;j++){
   const x=(j-(n-1)/2)*w/n,p=live?[['blue','skin','gold'],['cream','skin','red'],['green','skin','gold']][j%3]:[body,body,body];
   if(!wreck||j%4!==1)figure(x,sy+.30,z,h,1,p);
   if(!wreck||j%3!==2)sphere('scroll',trim,x,sy+.19,z-.05,.28,.18,.16);
  }
  for(const s of [-1,1]){
   for(let j=0;j<13;j++){const y=10.8+j*.95,z=9.55+Math.max(0,y-12)*.22,x=s*(4.35-(y-11)*.085);if(!wreck||j%3)figure(x,y,z,.82,s,live?['cream','skin',j%2?'green':'gold']:[body,body,body]);ring('side_medallion',trim,x+s*.11,y,z-.10,.18,.045,16,[0,90,0]);}
   for(const [y,z,r] of [[19,10.8,.89],[21.1,12.9,.72]]){
    const x=s*(z<12?4.25:3.55);
    cyl('gallery_base',upper,x,y,z,r,.25,16);cyl('gallery_turret',upper,x,y,z+.55,r*.79,.95,12);
    for(let a=0;a<360;a+=45){const q=a*Math.PI/180;box('gallery_col',trim,x+r*.73*Math.cos(q),y+r*.73*Math.sin(q),z+.55,.12,.12,1.02);}
    pole('gallery_roof',upper,x,y,[[z+1.03,r],[z+1.16,r*.86],[z+1.63,r*.35],[z+1.76,.07]],16);
    sphere('gallery_finial',trim,x,y,z+1.83,.14,.14,.18);
   }
  }
  polyYZ('beakhead',body,[[-23,5.4],[-31,9.25],[-32,10.3],[-23,9.5]],0,.75);
  for(const s of [-1,1]){rod('beakrail',trim,[s*2,-22.3,10.4],[s*.5,-31,10.9],.22);for(let j=0;j<8;j++)rod('beak_brace',dark,[s*(1.8-j*.16),-23-j*.95,9.55],[s*(1.8-j*.16),-23-j*.95,10.48],.14);}
  if(!wreck){sphere('prow_carving',trim,0,-31.4,10.58,.48,.85,.51);sphere('prow_head',trim,0,-32,10.91,.40,.48,.43);for(const x of [-.27,.27])sphere('prow_ear',trim,x,-31.92,11.22,.14,.16,.18);}
  polyYZ('r_rudder_board',dark,[[23.2,1.1],[24.65,1.45],[24.45,7],[23.35,8.5]],0,.23);
  for(const z of [2.1,4.4,6.4])box('r_rudder_band','iron',0,23.95,z,.34,1.06,.14);
  if(!wreck)for(const s of [-1,1]){
   const x=s*3,y=-17.5,z=6.7;rod('anchor_shank','iron',[x,y,z],[x,y,z+1.9],.19);rod('anchor_stock',dark,[x,y-.72,z+1.55],[x,y+.72,z+1.55],.17);
   for(const q of [-1,1]){rod('anchor_arm','iron',[x,y,z+.15],[x,y+q*.72,z+.48],.17);rod('anchor_tip','iron',[x,y+q*.72,z+.48],[x,y+q*.83,z+.88],.15);}
   ring('anchor_ring','iron',x,y,z+2.06,.20,.055,24,[0,90,0]);
  }
  // Tall masts and curved canvas. Four raised sails, illustrative.
  if(live){
   const masts=[[-12.4,10.25,47,18.6],[-.5,9.35,52.4,21.2],[14,11.6,39.4,12.8]];
   for(const [y,z,h,w] of masts){
    pole('mast',deck,0,y,[[z,.43],[z+(h-z)*.55,.35],[z+(h-z)*.81,.23],[h,.075]],24);
    for(const p of [.48,.72]){const zz=z+(h-z)*p,r=p<.5?1.55:.83;cyl('top_platform',dark,0,y,zz,r,.16,20);for(let a=0;a<360;a+=45){const q=a*Math.PI/180;box('top_post',deck,r*.87*Math.cos(q),y+r*.87*Math.sin(q),zz+.35,.10,.10,.65);}ring('top_rail',deck,0,y,zz+.66,r*.87,.075,32);}
    for(const p of [.38,.68,.87]){const zz=z+(h-z)*p,span=w*(p<.4?1:p<.75?.74:.43);rod('yard',deck,[-span/2,y-.3,zz],[span/2,y-.3,zz],.24);for(const s of [-1,1])rod('yard_lift','rope',[s*span/2,y-.3,zz],[0,y,Math.min(h-.25,zz+5.8)],.065);}
    for(const s of [-1,1]){
     for(let j=0;j<5;j++){const yy=y-3+j*1.35,xx=s*Math.min(4.2,width(yy,9.15)-.18);rod('shroud','rope',[xx,yy,z+.15],[s*.21,y,z+(h-z)*.50],.065);}
     for(let j=1;j<10;j++){const p=j/10,zz=z+.15+p*((h-z)*.5-.15),xx=s*(3.9*(1-p)+.21*p);rod('ratline','rope',[xx,y-3*(1-p),zz],[xx,y+2.4*(1-p),zz],.065);}
    }
   }
   sail('fore_course',-12.7,14.5,24.22,16,18.6,2.7);sail('fore_topsail',-12.7,27.3,35.25,11.7,13.6,1.8);
   sail('main_topsail',-.8,28,38.62,13.3,15.6,2.1);sail('main_course',-.8,13.4,25.70,19,21.2,3.05);
   rod('bowsprit',deck,[0,-21,10],[0,-44.3,20.8],.46);
   for(const s of [-1,1])rod('bowsprit_stay','rope',[s*.45,-44,20.7],[s*3.6,-15,10.4],.065);
   for(const [a,b] of [[[-.1,-12.4,46.7],[0,-44.3,20.8]],[[0,-.5,51.9],[0,-12.4,29]],[[0,14,39],[0,-.5,35.5]],[[0,-.5,51.9],[0,20,15.6]]])rod('stay','rope',a,b,.085);
  }else{for(const [y,z,h] of [[-12.4,10.25,wreck?11.4:20],[-.5,9.35,wreck?10.55:23.4],[14,11.6,wreck?12.9:19.2]])pole('mast_stub',body,0,y,[[z,.38],[h,.26]],20);if(museum)for(const [y,z] of [[-12.4,19.7],[-.5,23.1],[14,18.9]])cyl('mast_cap',body,0,y,z,.29,.16,20);}
  end(k);
 }
 ship('kapal-vasa-1628','live');ship('kapal-vasa-bangkai','wreck');ship('kapal-vasa-museum','museum');
 // Pontoon, generic visual salvage barge.
 start('kapal-ponton-vasa','Arsip Vasa Museum 1961: ponton memanjang dengan rangka kisi, geladak dan rumah kerja; bentuk generik artistik.');
 const pont=[[0,1.8,7.2],[.25,2.3,8.1],[1.25,2.5,8.8],[2.6,2.5,9],[2.85,2.38,8.9]];
 loft('hull','gray',pont.map(([z,w,l])=>[z,[[-w*.65,-l],[w*.65,-l],[w,-l+.9],[w,l-.9],[w*.65,l],[-w*.65,l],[-w,l-.9],[-w,-l+.9]]]),32);
 box('deck','iron',0,0,2.92,4.82,17.5,.15);
 for(const s of [-1,1]){
  for(let j=0;j<13;j++){const y=-8.4+j*1.4;box('rail_post','iron',s*2.28,y,3.47,.11,.11,1.1);}
  for(const z of [3.34,3.96])rod('rail','iron',[s*2.28,-8.4,z],[s*2.28,8.4,z],.09);
  for(let j=0;j<8;j++){const y=-7+j*2;box('gantry_post','gray',s*1.75,y,4.5,.22,.22,3);if(j<7)rod('gantry_brace','gray',[s*1.75,y,3],[s*1.75,y+2,6],.18);}
  rod('gantry_top','gray',[s*1.75,-7,6],[s*1.75,7,6],.26);
 }
 for(let j=0;j<8;j++){const y=-7+j*2;rod('gantry_cross','gray',[-1.75,y,6],[1.75,y,6],.22);}
 box('cabin','white',0,5.8,3.9,2.3,2.8,1.8,.08);box('roof','gray',0,5.8,4.85,2.55,3.05,.18,.04);
 for(const y of [4.38,7.22]){
  for(const x of [-.55,.55]){
   box('end_window','glass',x,y,4.18,.70,.06,.62);
   for(const dx of [-.39,.39])box('end_frame','gray',x+dx,y,4.18,.08,.11,.69);
   for(const z of [3.84,4.52])box('end_frame','gray',x,y,z,.84,.11,.08);
  }
 }
 for(const s of [-1,1]){box('window','glass',s*1.17,5.8,4.18,.065,1.2,.63);box('window_frame','gray',s*1.22,5.8,4.18,.08,.12,.68);box('door','gray',s*1.17,6.75,3.78,.09,.68,1.42);}
 for(const y of [-6.8,6.8])for(const x of [-1.6,1.6]){cyl('bollard','iron',x,y,3.18,.14,.42,20);cyl('cap','iron',x,y,3.42,.20,.08,20);}
 for(const y of [-3,0,3]){box('deck_box','gray',0,y,3.24,1.05,1.05,.54,.04);ring('sheave_display','iron',0,y,3.62,.24,.05,24,[90,0,0]);}
 end('kapal-ponton-vasa');
 // Buoy.
 start('barang-pelampung-laut-klasik','Pelampung merah generik penanda bangkai, bukan replika artefak 1961.');
 pole('float','red',0,0,[[0,.20],[.14,.56],[.65,.70],[1.05,.50],[1.22,.35]],40);
 for(const z of [.33,.82])ring('seam','iron',0,0,z,z<.5?.64:.60,.025,36);
 cyl('mast','iron',0,0,1.86,.065,1.30,20);cyl('mast_base','iron',0,0,1.22,.22,.10,24);ring('top_ring','iron',0,0,2.55,.19,.045,32,[90,0,0]);
 for(let a=0;a<360;a+=120){const q=a*Math.PI/180;rod('brace','iron',[.29*Math.cos(q),.29*Math.sin(q),1.15],[0,0,1.64],.06);}
 end('barang-pelampung-laut-klasik');
 // Toy motorbike, deliberately undersized wheels.
 start('barang-motor-mini-roda-kecil','Mainan analogi storyboard, panjang ~.33 m; roda sengaja kecil. Part fl/rl poros engine [0,.036,±.13], sumbu X.');
 for(const [y,id] of [[-.13,'fl'],[.13,'rl']]){
  ring('r_'+id+'_tyre','rubber',0,y,.036,.031,.005,40,[0,90,0]);ring('r_'+id+'_rim','chrome',0,y,.036,.024,.0026,40,[0,90,0]);cyl('r_'+id+'_hub','chrome',0,y,.036,.006,.035,20,'x');
  for(let a=0;a<360;a+=30){const q=a*Math.PI/180;rod('r_'+id+'_spoke','chrome',[0,y,.036],[0,y+.024*Math.cos(q),.036+.024*Math.sin(q)],.0017);}
 }
 for(const s of [-1,1]){
  rod('frame','red',[s*.021,.11,.09],[s*.021,-.085,.13],.012);rod('frame','red',[s*.021,.11,.09],[s*.021,.02,.178],.012);rod('frame','red',[s*.021,.02,.178],[s*.021,-.085,.13],.012);
  rod('fork','chrome',[s*.016,-.13,.036],[s*.016,-.084,.19],.009);rod('rear_swing','chrome',[s*.018,.13,.036],[s*.018,.038,.105],.009);rod('rear_shock','chrome',[s*.021,.095,.06],[s*.021,.060,.15],.008);
 }
 sphere('tank','red',0,-.030,.157,.040,.071,.041,32);box('saddle','rubber',0,.070,.176,.055,.085,.022,.006);box('engine_model','gray',0,.018,.109,.060,.065,.057,.005);
 for(let j=0;j<5;j++)box('cooling_fin','chrome',0,.015,.091+j*.009,.071,.065,.003);
 rod('steering_stem','chrome',[0,-.084,.186],[0,-.090,.216],.010);
 tube('handlebar','chrome',[[-.066,-.068,.22],[-.040,-.082,.225],[0,-.090,.216],[.040,-.082,.225],[.066,-.068,.22]],.0045);
 for(const s of [-1,1])box('grip','rubber',s*.060,-.069,.220,.024,.012,.012,.002);
 cyl('headlamp_housing','chrome',0,-.105,.182,.020,.020,28,'y');cyl('headlamp','cream',0,-.118,.182,.016,.006,28,'y');box('tail_lamp','red',0,.112,.162,.029,.013,.014,.002);
 tube('exhaust','chrome',[[.033,-.02,.10],[.033,.045,.076],[.033,.146,.076]],.007);
 for(const s of [-1,1])rod('footrest','iron',[0,.015,.08],[s*.046,.015,.08],.006);
 end('barang-motor-mini-roda-kecil');
 // Museum display support, visual only.
 start('perabot-dudukan-kapal-museum','Dudukan visual generik berdasarkan foto museum, bukan rancangan beban nyata.');
 box('base','concrete',0,0,.16,9.6,2.8,.32,.04);
 for(const s of [-1,1]){box('foot','iron',s*3.75,0,.41,1.2,2.45,.18,.025);rod('diagonal','iron',[s*3.75,0,.49],[s*2.3,0,2.8],.38);rod('rear_brace','iron',[s*3.75,1.08,.5],[s*2.3,0,2.8],.24);rod('front_brace','iron',[s*3.75,-1.08,.5],[s*2.3,0,2.8],.24);box('pad','wood',s*2.25,0,2.89,.85,1.35,.30,.045);for(const y of [-.9,.9])for(const x of [3.35,4.15])cyl('bolt','iron',s*x,y,.54,.09,.08,16);}
 box('tie','iron',0,0,.46,7.5,.45,.27);end('perabot-dudukan-kapal-museum');
 // Viewing gallery module.
 start('perabot-platform-museum-kapal','Galeri pengunjung museum kapal: lantai bertingkat, pagar, tiang dan tangga; modul generik, bukan tata letak asli.');
 for(const x of [-5.4,-1.8,1.8,5.4])for(const y of [-1.45,1.45]){box('column','iron',x,y,2,.23,.23,4);box('foot','concrete',x,y,.10,.55,.55,.20);}
 box('deck','wood',0,0,4.02,12,3.5,.21);for(let j=0;j<24;j++)box('floor_board','plank',-5.75+j*.5,0,4.15,.48,3.4,.05);
 for(const y of [-1.65,1.65]){
  const end=y>0?4.20:5.90;
  for(let x=-5.9;x<=end;x+=.98)box('post','iron',x,y,4.72,.09,.09,1.1);
  box('post','iron',end,y,4.72,.09,.09,1.1);
  for(const z of [4.45,5.22])rod('rail','iron',[-5.9,y,z],[end,y,z],.075);
 }
 for(const x of [-5.2,0,5.2])for(const y of [-1.4,1.4])rod('diagonal','iron',[x-.6,y,.3],[x+.6,y,3.85],.13);
 for(let j=0;j<20;j++)box('tread','wood',5.10,1.9+j*.32,4.08-j*.20,1.55,.31,.12);
 for(const x of [4.30,5.90]){rod('stringer','iron',[x,1.75,4],[x,8.05,.12],.17);rod('stair_rail','iron',[x,1.75,5.12],[x,8.05,1.15],.08);for(let j=0;j<6;j++)box('stair_post','iron',x,1.85+j*1.22,4.58-j*.76,.09,.09,1.1);}
 end('perabot-platform-museum-kapal');
 // Wooden bollard.
 start('barang-bollard-dermaga-kayu','Bollard kayu generik pelabuhan lama, sabuk besi dan lilitan tali.');
 pole('post','oak',0,0,[[0,.30],[.12,.31],[.22,.25],[1.06,.25],[1.18,.29],[1.28,.22]],16);
 for(const z of [.27,1.07])ring('iron_band','iron',0,0,z,.25,.035,32);
 for(let a=0;a<360;a+=45){const q=a*Math.PI/180;for(const z of [.27,1.07])sphere('rivet','iron',.277*Math.cos(q),.277*Math.sin(q),z,.038,.038,.038,12);}
 for(const z of [.52,.61,.70])ring('rope','rope',0,0,z,.285,.045,40);
 tube('rope_tail','rope',[[.29,0,.52],[.48,-.1,.35],[.70,-.22,.10],[.91,-.2,.05]],.04);
 end('barang-bollard-dermaga-kayu');
 return out;
}
const out=models();
fs.mkdirSync('assets/forma/src',{recursive:true});
for(const [k,s] of Object.entries(out)){if(process.argv[2]&&!process.argv[2].split(',').includes(k))continue;fs.writeFileSync('assets/forma/src/'+k+'.forma',s);console.log(k,s.split('\n').filter(l=>l.includes(' = ')).length);}
