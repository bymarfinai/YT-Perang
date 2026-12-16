// Episode 034 — nonfunctional historical exterior and scene props.
import fs from 'node:fs';
function models(){
 const out={};let L=[],i=0;
 const C={gray:['paint',[.29,.33,.35]],dark:['paint',[.13,.16,.17]],black:['black',[.045,.048,.05]],iron:['iron',[.19,.21,.22]],chrome:['chrome',[.62,.64,.65]],glass:['glass',[.09,.13,.16]],wood:['oak',[.32,.18,.09]],plank:['planks',[.42,.27,.13]],rope:['rope',[.34,.26,.16]],rubber:['rubber',[.035,.035,.035]],red:['paint',[.55,.075,.055]],cream:['paint',[.78,.74,.61]],green:['paint',[.12,.24,.16]],white:['paint',[.77,.77,.72]],brass:['brass',[.57,.37,.16]],concrete:['concrete',[.45,.43,.39]]};
 const f=x=>String(Math.round(x*1e6)/1e6||0),t=a=>'('+a.map(f).join(',')+')',pts=a=>'['+a.map(t).join(',')+']';
 function start(k,d){L=['# '+k+' — dibuat oleh tools/forma/kit-whiskey-034.mjs; edit generatornya, bukan file ini.','# '+d,'# Meter, x lebar, y kedalaman (depan -Y), z atas. Bagian tersembunyi perkiraan artistik.'];i=0;}
 function end(k){out[k]=L.join('\n')+'\n';}
 function part(n,s,m){const [mat,col]=C[m];L.push(n+'_'+String(++i).padStart(4,'0')+' = '+s+' | mat("'+mat+'", color='+t(col)+', roughness='+(['chrome','glass'].includes(m)?.28:.82)+', metallic='+(['chrome','iron','brass'].includes(m)?.45:0)+')');}
 function box(n,m,x,y,z,w,d,h,b=0){part(n,'box'+t([w,d,h])+(b?' | bevel(sharp,'+f(b)+')':'')+' | move'+t([x,y,z]),m);}
 function cyl(n,m,x,y,z,r,h,segs=24,axis='z'){part(n,`cyl(${f(r)},${f(h)},axis=${axis},segs=${segs}) | move`+t([x,y,z]),m);}
 function sphere(n,m,x,y,z,a,b,c,segs=24){part(n,`sphere(1,segs=${segs}) | scale`+t([a,b,c])+' | move'+t([x,y,z]),m);}
 function ring(n,m,x,y,z,r,w,segs=32,rot=null){part(n,`torus(${f(r)},${f(w)},segs=${segs})`+(rot?' | rot'+t(rot):'')+' | move'+t([x,y,z]),m);}
 function tube(n,m,a,r){part(n,'tube('+pts(a)+',r='+f(r)+')',m);}
 function rod(n,m,a,b,w){const d=b.map((v,k)=>v-a[k]),h=Math.hypot(d[0],d[1]),len=Math.hypot(...d);if(len<1e-7)return;part(n,'box'+t([len+w*.12,w,w])+' | rot'+t([0,-Math.atan2(d[2],h)*180/Math.PI,Math.atan2(d[1],d[0])*180/Math.PI])+' | move'+t(a.map((v,k)=>(v+b[k])/2)),m);}
 function loft(n,m,zp,segs=48){part(n,'loft(['+zp.map(([z,p])=>'('+f(z)+','+pts(p)+')').join(',')+'],segs='+segs+')',m);}
 function ellipse(w,d,n=48,x=0,y=0){return Array.from({length:n},(_,j)=>[x+w*Math.cos(j*2*Math.PI/n),y+d*Math.sin(j*2*Math.PI/n)]);}
 function pole(n,m,x,y,zr,segs=24){loft(n,m,zr.map(([z,r])=>[z,ellipse(r,r,segs,x,y)]),segs);}
 function panelXZ(n,m,p,y,d){part(n,`extrude2d(${pts(p)},z0=${f(-d/2)},z1=${f(d/2)}) | rot(90,0,0) | move`+t([0,y,0]),m);}
 // 1: historical museum-inspired visual. Closed nonfunctional exterior; no weapon systems or internal design.
 start('kapal-selam-whiskey-pajangan','Foto publik Monkasel Pasopati: lambung panjang gelap, haluan tegak membulat, dek atas dan menara. Panjang nominal 76 m dari narasi; semua lebar/tinggi dan bentuk detail merupakan proporsi artistik, bukan ukuran teknik. Model eksterior pajangan statis, tanpa sistem senjata, propulsi atau mekanisme internal.');
 const st=[[-1,.05],[-.97,.35],[-.91,.65],[-.82,.86],[-.65,.97],[-.4,1],[0,1],[.4,.98],[.65,.86],[.82,.66],[.95,.30],[1,.045]];
 function outline(w,l,c){let a=st.map(([q,k])=>[w*k,q*l+c]);return a.concat(a.slice().reverse().map(([x,y])=>[-x,y]));}
 const zs=[[0,.12,24,1],[.35,1.4,31,.6],[1.25,2.7,35,.3],[2.8,3.1,37,0],[4.2,3.0,37.9,0],[5.4,2.8,37.8,0],[6.15,2.15,36.8,0],[6.45,1.5,35.3,0]];
 loft('body','black',zs.map(([z,w,l,c])=>[z,outline(w,l,c)]),64);
 loft('upper_skin','gray',[[4.1,3.035,37.88,0],[5.4,2.84,37.8,0],[6.15,2.19,36.8,0],[6.48,1.51,35.3,0]].map(([z,w,l,c])=>[z,outline(w,l,c)]),64);
 // Decorative seams and raised deck strips, abstracted from museum appearance.
 for(const s of [-1,1]){
  for(let j=0;j<st.length-1;j++){let [a,b]=st[j],[c,d]=st[j+1];rod('waterline','dark',[s*3.055*b,37.88*a,4.12],[s*3.055*d,37.88*c,4.12],.13);}
  for(let y=-27;y<=28;y+=3.2){let q=Math.abs(y)/37.8,x=s*(2.83*(1-.33*q*q));box('surface_panel','dark',x,y,5.35,.13,1.18,.14);}
  for(let y=-24;y<=24;y+=4){const x=s*1.30;box('deck_post','iron',x,y,6.80,.105,.105,.64);}
  rod('rail','iron',[s*1.30,-24,7.10],[s*1.30,24,7.10],.09);
  for(const y of [-30,30])box('deck_fixture','iron',s*.55,y,6.57,.38,.38,.22,.045);
 }
 for(let j=0;j<13;j++){const y=-24+j*4;box('deck_strip','dark',0,y,6.50,2.16,.10,.10);}
 // Rounded iconic tower with dark framed observation panels and safety rail.
 const tower=[[6.42,1.32,4.2],[6.72,1.58,4.0],[8.1,1.50,3.75],[9.60,1.27,3.30],[10.10,1.16,3.05]];
 loft('tower','gray',tower.map(([z,w,d])=>[z,ellipse(w,d,48,0,0)]),48);
 loft('tower_top','dark',[[10.05,1.18,3.08],[10.22,1.07,2.85]].map(([z,w,d])=>[z,ellipse(w,d,48)]),48);
 for(const s of [-1,1]){
  for(let j=0;j<4;j++){const y=-1.9+j*1.1;box('observation_frame','iron',s*1.26,y,9.38,.16,.64,.44,.025);box('observation_glass','glass',s*1.35,y,9.38,.035,.48,.30,.015);}
  for(const z of [7.1,8.4])rod('tower_band','dark',[s*1.46,-2.15,z],[s*1.46,2.15,z],.12);
  for(const y of [-2,0,2])box('tower_rail_post','iron',s*.94,y,10.45,.09,.09,.56);
  rod('tower_rail','iron',[s*.94,-2,10.72],[s*.94,2,10.72],.085);
  for(let j=0;j<10;j++)box('ladder_rung','iron',s*1.48,1.55,6.88+j*.28,.24,.45,.09);
  for(const y of [1.30,1.80])rod('ladder_side','iron',[s*1.48,y,6.62],[s*1.48,y,9.66],.09);
 }
 // Museum-inspired visible trim and sculpted observation brow, purely decorative.
 for(const s of [-1,1]){
  for(const y of [-2.0,-.9,.2,1.3]){
   box('window_brow','dark',s*1.34,y,9.65,.20,.69,.09,.015);
   box('window_sill','gray',s*1.34,y,9.10,.20,.69,.075,.01);
  }
  rod('tower_ledge','gray',[s*1.31,-2.55,8.84],[s*1.31,2.55,8.84],.15);
 }
 for(const z of [7.25,8.62]){
  const p=Array.from({length:21},(_,j)=>{const a=Math.PI+j*Math.PI/20;return [1.25*Math.cos(a),3.52*Math.sin(a),z];});
  for(let j=0;j<p.length-1;j++)rod('tower_front_trim','gray',p[j],p[j+1],.12);
 }
 // Scenic mast silhouettes only, no operational fittings or technical reproduction.
 pole('display_mast','iron',0,.25,[[10.1,.17],[13.4,.11]],24);
 pole('display_mast','iron',.36,-1.15,[[10.1,.12],[11.9,.075]],24);
 box('mast_cap','dark',0,.25,13.43,.32,.32,.15,.03);
 for(const y of [-28,28]){cyl('deck_hatch','iron',0,y,6.49,.40,.12,32);ring('rim','iron',0,y,6.57,.38,.045,32);}
 end('kapal-selam-whiskey-pajangan');
 // 2: tiny map token; simplified civilian museum icon, deliberately not scale ship.
 start('barang-miniatur-kapal-selam','Pion meja dekoratif untuk peta dan perbandingan jumlah; desain simbolik nonfungsional.');
 sphere('body','white',0,0,.016,.012,.045,.014,32);
 sphere('deck','gray',0,0,.025,.009,.038,.005,24);
 box('tower','white',0,.002,.035,.014,.018,.015,.003);
 cyl('mast','iron',0,.002,.048,.0016,.013,16);
 box('base','wood',0,0,.0015,.027,.094,.003,.001);
 end('barang-miniatur-kapal-selam');
 // 3: tabletop classic motorcycle miniature, wheels and side panel separately poseable.
 start('barang-motor-mini-klasik','Motor mainan meja, inspirasi foto motor jalan era 1960-an. Panjang miniatur sekitar .17 m, wheelbase .122 m, roda diameter .048 m; ukuran mainan artistik. Part fl/rl sumbu X, pivot engine [0,.024,±.061]. Part panel sumbu Y, pivot [0.018,.055,-.015], hanya pose lepas visual.');
 for(const [y,id] of [[-.061,'fl'],[.061,'rl']]){
  ring('r_'+id+'_tyre','rubber',0,y,.024,.020,.004,32,[0,90,0]);
  ring('r_'+id+'_rim','chrome',0,y,.024,.0155,.002,32,[0,90,0]);
  cyl('r_'+id+'_hub','chrome',0,y,.024,.005,.019,20,'x');
  for(let a=0;a<360;a+=30){const q=a*Math.PI/180;rod('r_'+id+'_spoke','chrome',[0,y,.024],[0,y+.0155*Math.cos(q),.024+.0155*Math.sin(q)],.001);}
  for(let j=0;j<9;j++){let a=(35+j*14)*Math.PI/180,b=(49+j*14)*Math.PI/180;rod('mudguard','red',[0,y+.027*Math.cos(a),.024+.027*Math.sin(a)],[0,y+.027*Math.cos(b),.024+.027*Math.sin(b)],.009);}
 }
 for(const s of [-1,1]){
  rod('frame','iron',[s*.011,.055,.038],[s*.011,-.038,.064],.006);
  rod('frame','iron',[s*.011,.055,.038],[s*.011,.007,.084],.006);
  rod('frame','iron',[s*.011,.007,.084],[s*.011,-.038,.064],.006);
  rod('fork','chrome',[s*.009,-.061,.024],[s*.009,-.039,.094],.004);
  rod('rear_swing','iron',[s*.010,.061,.024],[s*.010,.017,.047],.005);
  rod('shock','chrome',[s*.012,.051,.030],[s*.012,.033,.074],.004);
 }
 sphere('tank','red',0,-.018,.077,.019,.035,.019,24);
 box('seat','rubber',0,.034,.085,.028,.047,.011,.003);
 box('engine','gray',0,.003,.055,.030,.031,.026,.003);
 for(let j=0;j<5;j++)box('fin','chrome',0,.003,.046+j*.004,.036,.032,.0017);
 box('r_panel_side','red',.020,.015,.055,.006,.024,.018,.002);
 rod('stem','chrome',[0,-.039,.091],[0,-.043,.108],.005);
 tube('handlebar','chrome',[[-.032,-.035,.11],[-.02,-.042,.113],[0,-.043,.108],[.02,-.042,.113],[.032,-.035,.11]],.0024);
 for(const s of [-1,1])box('grip','rubber',s*.03,-.035,.11,.012,.006,.006,.001);
 cyl('lamp_housing','chrome',0,-.052,.088,.010,.010,24,'y');
 cyl('lamp_lens','cream',0,-.059,.088,.008,.004,24,'y');
 box('tail','red',0,.062,.079,.014,.006,.007,.001);
 rod('tail_mount','iron',[0,.047,.083],[0,.061,.079],.006);
 tube('exhaust','chrome',[[.018,-.012,.05],[.018,.025,.037],[.018,.075,.037]],.0035);
 end('barang-motor-mini-klasik');
 // 4: generic open shipping crate with ordinary workshop consumables.
 start('barang-peti-suku-cadang','Peti kayu terbuka generik, isi barang bengkel sipil abstrak (baut, ring, kotak kecil); bukan suku cadang militer. Tutup pose terbuka terpisah, pivot engine [0,.45,-.31], sumbu X.');
 box('base','wood',0,0,.035,1.12,.68,.07,.01);
 for(const x of [-.51,.51])for(const y of [-.29,.29])box('corner','wood',x,y,.25,.075,.075,.43);
 for(let j=0;j<4;j++){const z=.12+j*.105;for(const y of [-.31,.31])box('plank','plank',0,y,z,1.04,.055,.095);for(const x of [-.53,.53])box('plank','plank',x,0,z,.055,.60,.095);}
 for(const x of [-.38,.38])for(const y of [-.35,.35])box('strap','iron',x,y,.255,.06,.022,.44);
 for(const x of [-.39,0,.39])box('r_tutup_board','plank',x,.33,.79,.36,.07,.68,.008);
 for(const z of [.52,1.07])box('r_tutup_brace','wood',0,.285,z,1.07,.065,.075);
 for(const x of [-.36,.36])cyl('hinge','iron',x,.31,.45,.034,.13,20,'x');
 for(let j=0;j<5;j++){const x=-.39+j*.19;box('package','cream',x,-.08,.19,.15,.23,.24,.015);}
 for(let j=0;j<6;j++){const x=-.41+j*.16;ring('washer','iron',x,.16,.29,.057,.012,24);cyl('bolt','iron',x,.16,.17,.023,.13,16);}
 box('label','cream',0,-.342,.28,.70,.02,.18,.004);
 end('barang-peti-suku-cadang');
 // 5: freestanding closed-workshop sign, surface for hias.
 start('barang-papan-bengkel-tutup','Papan mini meja generik sesuai narasi. Tulisan via FORMA_HIAS, bukan mesh.');
 box('base','wood',0,0,.008,.33,.13,.016,.003);
 for(const x of [-.125,.125])box('support','iron',x,.018,.084,.012,.018,.15);
 box('panel','red',0,0,.125,.32,.014,.145,.005);
 for(const x of [-.157,.157])box('frame','wood',x,-.009,.125,.009,.012,.15);
 for(const z of [.052,.198])box('frame','wood',0,-.009,z,.325,.012,.009);
 for(const x of [-.14,.14])for(const z of [.063,.187])sphere('rivet','iron',x,-.015,z,.003,.002,.003,12);
 end('barang-papan-bengkel-tutup');
 // 6: mooring bollard iron and rope, old harbour generic.
 start('barang-bollard-dermaga-besi','Bollard besi generik pelabuhan, dasar berpelat, kepala bulat, mur dan tali.');
 box('base','iron',0,0,.065,.72,.62,.13,.045);
 pole('stem','iron',0,0,[[.13,.22],[.22,.25],[.30,.17],[.66,.17],[.78,.26],[.86,.30],[.93,.24]],32);
 for(const x of [-.26,.26])for(const y of [-.21,.21]){cyl('washer','chrome',x,y,.145,.061,.035,20);cyl('bolt','iron',x,y,.18,.043,.04,6);}
 for(const z of [.37,.47,.57])ring('rope','rope',0,0,z,.205,.046,40);
 tube('rope_tail','rope',[[.21,0,.37],[.39,-.12,.25],[.6,-.24,.10],[.88,-.29,.05]],.045);
 end('barang-bollard-dermaga-besi');
 return out;
}
const out=models();
fs.mkdirSync('assets/forma/src',{recursive:true});
for(const [k,s] of Object.entries(out)){if(process.argv[2]&&!process.argv[2].split(',').includes(k))continue;fs.writeFileSync('assets/forma/src/'+k+'.forma',s);console.log(k,s.split('\n').filter(l=>l.includes(' = ')).length);}
