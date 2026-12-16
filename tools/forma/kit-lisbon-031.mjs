// 031 — Agent Garbo, civilian Lisbon street and desk props, 1940s.
// References: https://gulbenkian.pt/biblioteca-arte/colecoes/galerias-e-exposicoes/fotografias-com-historia/cafes/
// https://arquivos.rtp.pt/conteudos/antigos-cafes-de-lisboa/
// https://collection.sciencemuseumgroup.org.uk/objects/co520716/lner-on-either-side-travel-guide
// https://collection.sciencemuseumgroup.org.uk/search/objects/object_type/timetable
// https://postalmuseum.si.edu/object/npm_1992.2002.151
// Generic artistic reconstructions; dimensions, colors, hidden elevations inferred.
// No insignia, actual seals, text, real credentials, or operational espionage equipment.
import fs from 'node:fs';
const OUT='assets/forma/src';
fs.mkdirSync(OUT,{recursive:true});
const f=n=>String(+n.toFixed(6));
const t=a=>'('+a.map(f).join(',')+')';
const P={plaster:[.66,.61,.49],stone:[.50,.48,.42],concrete:[.42,.40,.36],brick:[.31,.16,.10],
 wood:[.30,.18,.10],door:[.24,.13,.07],tiles:[.39,.15,.075],shingle:[.19,.20,.19],
 canvas:[.63,.55,.40],paint:[.48,.52,.48],iron:[.15,.18,.17],black:[.045,.048,.045],
 trim:[.20,.26,.23],zinc:[.42,.44,.42],brass:[.55,.39,.15],chrome:[.57,.59,.57],
 glass:[.075,.12,.15],skyglass:[.84,.64,.32]};
class Kit {
 constructor(key,note){
  this.key=key;
  this.i=0;
  this.L=['# '+key+' (dibuat oleh tools/forma/kit-lisbon-031.mjs; edit generatornya, bukan file ini)','# '+note,'# Meter, depan -Y; ukuran, warna, sisi tersembunyi perkiraan.'];
 }
 add(n,m,s,c=P[m]){
  this.L.push(n+'_'+String(++this.i).padStart(4,'0')+' = '+s+' | mat("'+m+'", color='+t(c)+', roughness='+
   (['glass','chrome','brass'].includes(m)?'.31':'.83')+')');
 }
 box(n,m,x,y,z,w,d,h,rot=[0,0,0],bevel=0,c){
  this.add(n,m,'box'+t([w,d,h])+(bevel?' | bevel(sharp,'+f(bevel)+')':'')+' | rot'+t(rot)+' | move'+t([x,y,z]),c);
 }
 cyl(n,m,x,y,z,r,h,a='z',c){
  this.add(n,m,'cyl('+f(r)+','+f(h)+',axis='+a+',segs=48) | move'+t([x,y,z]),c);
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
// Recessed facade openings in a wall; shop windows, residential windows and doors.
function face(k,n,x,y,a,W,H,ops,wallColor){
 const rad=a*Math.PI/180;
 const p=(u,v,z)=>[x+u*Math.cos(rad)-v*Math.sin(rad),y+u*Math.sin(rad)+v*Math.cos(rad),z];
 const b=(name,m,u,v,z,w,d,h,c)=>k.box(name,m,...p(u,v,z),w,d,h,[0,0,a],0,c);
 let s='box'+t([W,.40,H])+' | move(0,.20,'+f(H/2)+')';
 for(const [u,z,w,h] of ops)s+=' | cut(box'+t([w,.52,h])+', at=['+t([u,.20,z])+'])';
 k.add(n,'plaster',s+' | rot(0,0,'+a+') | move'+t([x,y,0]),wallColor);
 for(const [u,z,w,h,kind] of ops){
  b('recess',kind==='door'?'door':'glass',u,.31,z,w-.055,.05,h-.055);
  for(const q of [-1,1]){
   b('jamb','stone',u+q*(w/2-.06),.16,z,.12,.20,h);
   b('frame','wood',u+q*(w/2-.12),.25,z,.065,.12,h-.10);
  }
  b('lintel','stone',u,-.045,z+h/2+.075,w+.20,.18,.15);
  if(kind!=='door')b('sill','stone',u,-.07,z-h/2-.06,w+.20,.24,.12);
  if(kind==='door'){
   b('handle','brass',u+w*.31,.21,z-.10,.065,.10,.14);
   b('step','stone',u,-.20,.07,w+.25,.45,.14);
  }else{
   b('muntin','wood',u,.22,z,.07,.11,h-.10);
   b('muntin','wood',u,.22,z+.10,w-.12,.11,.07);
  }
 }
 for(const z of [3.35,H-.12])b('course','stone',0,-.08,z,W+.08,.22,.22);
 b('plinth','stone',0,-.05,.17,W,.16,.34);
 return b;
}
function roof(k,W,D,H,rise){
 const x=W/2+.25,y=D/2+.32;
 k.add('roof','tiles','extrude2d(['+[[-x,0],[x,0],[0,rise]].map(t).join(',')+'],'+f(-y)+','+f(y)+') | rot(90,0,0) | move(0,0,'+f(H)+')');
 for(const q of [-1,1])for(let i=1;i<12;i++){
  const u=q*x*i/12,z=H+rise*(1-i/12)+.035;
  k.rod('tile_course','tiles',[u,-y,z],[u,y,z],.085);
 }
 k.rod('ridge','tiles',[0,-y,H+rise+.06],[0,y,H+rise+.06],.15);
 for(const q of [-1,1]){
  k.rod('gutter','zinc',[q*x,-y,H],[q*x,y,H],.12);
  k.rod('downpipe','zinc',[q*x,y-.2,.15],[q*x,y-.2,H],.09);
 }
}
// Lisbon cafe, pastel stucco, broad storefront and wrought-iron balconies.
{
 const k=new Kit('fasad-kafe-lisbon-1941','Fasad kafe generik Lisbon, etalase lebar, awning, balkon besi dan atap genteng. Bukan kafe Garbo yang teridentifikasi.');
 const W=10,D=8,H=9.8;
 k.box('base','stone',0,0,.12,W,D,.24);
 const front=face(k,'front',0,-D/2,0,W,H,[[-3.1,1.7,2.55,2.60],[0,1.40,1.4,2.65,'door'],[3.1,1.7,2.55,2.60],...Array.from({length:2},(_,j)=>[-3.1,0,3.1].map(u=>[u,4.9+j*3.05,1.35,1.85])).flat()],[.72,.61,.36]);
 for(const q of [-1,1])face(k,'side',q*W/2,0,q*90,D,H,[[-2.1,1.65,1.45,1.65],[2.1,1.40,1.05,2.45,'door'],...[-2.1,2.1].flatMap(u=>[4.9,7.95].map(z=>[u,z,1.30,1.85]))],[.70,.59,.35]);
 face(k,'rear',0,D/2,180,W,H,[[-2.8,1.4,1.2,2.55,'door'],[2.8,1.7,1.25,1.5],...[-3,0,3].flatMap(u=>[4.9,7.95].map(z=>[u,z,1.2,1.75]))],[.68,.57,.34]);
 for(const z of [4.03,7.08])for(const x of [-3.1,0,3.1]){
  k.box('balcony_slab','stone',x,-4.42,z,1.95,.92,.17);
  for(let j=0;j<9;j++)k.rod('baluster','iron',[x-.83+j*.2075,-4.85,z+.08],[x-.83+j*.2075,-4.85,z+.98],.065);
  k.rod('rail','iron',[x-.90,-4.85,z+.98],[x+.90,-4.85,z+.98],.075);
  for(const q of [-1,1])k.rod('return_rail','iron',[x+q*.90,-4.85,z+.98],[x+q*.90,-4.02,z+.98],.075);
 }
 k.box('blank_sign','wood',0,-4.13,3.14,7.8,.14,.53,[0,0,0],.035);
 for(let j=0;j<12;j++)k.box('awning','canvas',-3.85+j*.70,-4.85,2.82,.70,1.6,.085,[15,0,0],0,j%2?[.72,.65,.48]:[.43,.13,.10]);
 k.box('valance','canvas',0,-5.65,2.58,8.4,.08,.20, [0,0,0],0,[.43,.13,.10]);
 for(const x of [-4.2,4.2])k.rod('awning_brace','iron',[x,-4.05,2.22],[x,-5.6,2.63],.07);
 roof(k,W,D,H,1.65);
 k.box('chimney','plaster',-3.1,2.0,10.55,.62,.74,1.75);
 k.box('chimney_cap','stone',-3.1,2.0,11.49,.85,.92,.15);
 k.box('rear_service_canopy','zinc',2.8,4.54,2.67,1.9,1.25,.13,[8,0,0]);
 k.save();
}
// Distinct tiled townhouse: taller narrow bays, continuous upper balcony, rear stair annex.
{
 const k=new Kit('fasad-rumah-azulejo-lisbon','Rumah kota generik Lisbon: fasad berpanel keramik biru, batu kusen, balkon panjang, atap dan ruang tangga belakang.');
 const W=8,D=9,H=12.5;
 k.box('base','stone',0,0,.13,W,D,.26);
 const ops=[[-2.25,1.40,1.4,2.55,'door'],[1.9,1.75,1.65,1.85],...[-2.2,0,2.2].flatMap(u=>[4.65,7.65,10.65].map(z=>[u,z,1.25,1.85]))];
 face(k,'front',0,-D/2,0,W,H,ops,[.63,.68,.69]);
 for(const q of [-1,1])face(k,'side',q*W/2,0,q*90,D,H,[[-2.35,1.65,1.15,1.45],[2.35,1.65,1.15,1.45],...[-2.35,2.35].flatMap(u=>[4.7,7.7,10.7].map(z=>[u,z,1.18,1.75]))],[.66,.63,.55]);
 face(k,'rear',0,D/2,180,W,H,[[0,1.40,1.25,2.55,'door'],...[-2,2].flatMap(u=>[1.8,4.7,7.7,10.7].map(z=>[u,z,1.18,1.60]))],[.64,.61,.54]);
 // Large, connected decorative ceramic panels, not reproductions of an actual pattern.
 for(let j=0;j<30;j++){
  const z=3.6+j*.28;
  for(let i=0;i<14;i++){
   const x=-3.64+i*.56;
   if(ops.some(([u,zz,w,h])=>Math.abs(x-u)<w/2+.32&&Math.abs(z-zz)<h/2+.17))continue;
   k.box('tile_panel','tiles',x,-4.515,z,.54,.034,.26,[0,0,0],0,(i+j)%2?[.24,.42,.53]:[.58,.67,.68]);
  }
 }
 for(const z of [3.75,9.75]){
  k.box('balcony','stone',0,-4.90,z,7.05,.94,.19);
  for(let j=0;j<33;j++)k.rod('baluster','iron',[-3.42+j*.214,-5.33,z+.09],[-3.42+j*.214,-5.33,z+1.0],.065);
  k.rod('top_rail','iron',[-3.48,-5.33,z+1.0],[3.48,-5.33,z+1.0],.075);
  for(const q of [-1,1])k.rod('return','iron',[q*3.48,-5.33,z+1],[q*3.48,-4.5,z+1],.075);
 }
 roof(k,W,D,H,1.45);
 k.box('stair_head','plaster',1.75,2.65,13.15,2.25,2.65,1.30);
 k.box('stair_cap','tiles',1.75,2.65,13.86,2.55,2.95,.18,[5,0,0]);
 k.box('stair_window','glass',1.75,4.0,13.15,1.03,.05,.62);
 k.box('rear_annex','plaster',-2.4,5.13,1.27,2.4,1.35,2.54);
 k.box('annex_roof','tiles',-2.4,5.13,2.63,2.7,1.6,.16,[8,0,0]);
 k.save();
}
// Round cafe table with marble-like top and ornamental pedestal.
{
 const k=new Kit('perabot-meja-kafe-lisbon','Meja bundar kafe klasik: permukaan batu, kaki besi, cincin dan tiga kaki ornamental.');
 k.cyl('top','stone',0,0,.76,.49,.065,'z',[.72,.70,.63]);
 k.ring('edge','brass',0,0,.76,.476,.017);
 k.cyl('column','iron',0,0,.37,.062,.68);
 for(const [z,r,h] of [[.12,.12,.08],[.32,.085,.055],[.61,.10,.065],[.70,.20,.055]])k.cyl('collar','iron',0,0,z,r,h);
 for(let j=0;j<3;j++){
  const a=j*2*Math.PI/3;
  const p=(r,z)=>[r*Math.cos(a),r*Math.sin(a),z];
  k.rod('foot','iron',p(.07,.20),p(.34,.065),.09);
  k.cyl('pad','iron',...p(.34,.035),.075,.07);
 }
 k.save();
}
// Cafe parasol, continuous sloped canvas panels and ribs, no logo.
{
 const k=new Kit('barang-payung-kafe-klasik','Payung kafe kain delapan sektor merah-krem, tiang, rusuk dan alas dekoratif.');
 k.cyl('base','stone',0,0,.07,.33,.14);
 k.cyl('pole','wood',0,0,1.42,.045,2.72);
 k.cyl('collar','brass',0,0,1.80,.085,.10);
 const R=1.32,Z=2.33,top=2.72;
 for(let j=0;j<8;j++){
  const a=j*Math.PI/4,b=a+Math.PI/4,mid=(a+b)/2;
  // A radial triangular sheet with height changing along its radial coordinate.
  const sections=Array.from({length:15},(_,i)=>{
   const u=i/14,r=R*Math.cos(Math.PI/8)*u,w=R*Math.sin(Math.PI/8)*u+.0008,z=(top-Z)*(1-u);
   return '('+f(r)+',['+[[-w,z],[w,z],[w,z-.022],[-w,z-.022]].map(t).join(',')+'])';
  });
  k.add('canopy','canvas','loft(['+sections.join(',')+']) | rot(90,0,0) | rot(0,0,'+f(mid*180/Math.PI+90)+') | move(0,0,'+f(Z)+')',j%2?[.74,.68,.53]:[.47,.12,.10]);
  k.rod('rib','wood',[0,0,top-.04],[R*Math.cos(a),R*Math.sin(a),Z-.03],.033);
  k.rod('strut','wood',[0,0,1.84],[.62*Math.cos(a),.62*Math.sin(a),2.49],.032);
 }
 k.cyl('finial','brass',0,0,2.77,.07,.10);
 k.save();
}
// Closed clothbound travel guide: text left to hias texture.
{
 const k=new Kit('barang-buku-panduan-wisata','Buku panduan wisata generik, jilid kain, blok kertas dan bingkai sampul kosong.');
 k.box('bottom_cover','canvas',0,0,.004,.184,.248,.008,[0,0,0],.002,[.12,.27,.35]);
 k.box('pages','plaster',.005,0,.019,.169,.232,.022,[0,0,0],.002,[.74,.69,.55]);
 k.box('top_cover','canvas',0,0,.034,.184,.248,.008,[0,0,0],.002,[.12,.27,.35]);
 k.box('spine','canvas',-.092,0,.019,.014,.248,.038,[0,0,0],.004,[.12,.27,.35]);
 for(const z of [.011,.017,.023,.029])k.box('page_edge','wood',.091,0,z,.0015,.229,.001,[0,0,0],0,[.55,.49,.37]);
 for(const x of [-.071,.071])k.box('cover_rule','brass',x,0,.039,.002,.213,.002);
 for(const y of [-.106,.106])k.box('cover_rule','brass',0,y,.039,.144,.002,.002);
 k.save();
}
// Open railway timetable booklet, blank paper for hias overlay.
{
 const k=new Kit('barang-buku-jadwal-kereta','Buku jadwal kereta terbuka, dua halaman kertas dan lipatan tengah; tanpa jadwal atau teks aktual.');
 k.box('cover','canvas',0,0,.003,.302,.228,.006,[0,0,0],.002,[.35,.15,.10]);
 for(const q of [-1,1]){
  k.box('paper_stack','plaster',q*.071,0,.010,.139,.215,.012,[0,q*3,0],.001,[.77,.71,.57]);
  k.box('page','plaster',q*.071,0,.018,.139,.216,.003,[0,q*3,0],.001,[.80,.75,.62]);
  for(let j=0;j<4;j++)k.box('edge','wood',q*.140,0,.006+j*.003,.001,.209,.001,[0,0,0],0,[.58,.51,.40]);
 }
 k.rod('fold','wood',[0,-.108,.016],[0,.108,.016],.002,[.52,.46,.35]);
 k.save();
}
// Loose papers and office file folder: no actual document, stamp or identity.
{
 const k=new Kit('barang-map-dokumen-klasik','Map arsip kertas dengan lembaran bertumpuk dan tab kosong; teks nanti pada hias.');
 k.box('folder','canvas',0,0,.003,.260,.320,.006,[0,0,0],.002,[.56,.39,.20]);
 k.box('folder_tab','canvas',.080,.166,.003,.085,.026,.006,[0,0,0],.002,[.56,.39,.20]);
 for(let j=0;j<6;j++)k.box('paper','plaster',(j%3-1)*.005,0,.008+j*.0025,.214,.284,.0025,[0,0,(j%3-1)*2],0,[.76,.71,.60]);
 k.box('clip','iron',-.075,-.11,.023,.024,.04,.006,[0,0,0],.002);
 k.save();
}
// Generic sealed envelope prop: raised folded paper seams, no actual postmark/address.
{
 const k=new Kit('barang-amplop-surat-klasik','Amplop kertas krem, lipatan segitiga dan tepi, tanpa alamat, cap atau identitas nyata.');
 k.box('envelope','canvas',0,0,.0035,.23,.145,.007,[0,0,0],.002,[.74,.66,.49]);
 const pts=[[-.109,.066],[.109,.066],[0,-.032]];
 k.add('flap','canvas','extrude2d(['+pts.map(t).join(',')+'],.007,.009)',[.68,.59,.42]);
 for(const q of [-1,1])k.rod('fold','wood',[q*.108,-.065,.008],[0,.017,.008],.0015,[.54,.47,.34]);
 k.save();
}
// Plain office stamp; blank face, not an authentic official seal.
{
 const k=new Kit('barang-stempel-kantor-klasik','Stempel meja kayu generik, pegangan bubut dan alas karet kosong, tanpa lambang/cap resmi.');
 k.box('rubber','black',0,0,.006,.074,.036,.012,[0,0,0],.003);
 k.box('base','wood',0,0,.019,.080,.043,.018,[0,0,0],.004);
 k.cyl('neck','wood',0,0,.043,.012,.032);
 k.add('handle','wood','sphere(.023) | scale(1,1,1.24) | move(0,0,.079)');
 k.save();
}
// Two generic awards in separate velvet-lined display cases, no real insignia.
for(const [key,metal,ribbon,star] of [
 ['barang-medali-perak-pajangan','chrome',[.30,.32,.31],false],
 ['barang-medali-emas-pajangan','brass',[.48,.22,.25],true]
]){
 const k=new Kit(key,'Medali penghargaan generik dan kotak pajangan; bukan replika penghargaan negara. Tidak ada logo atau simbol rezim.');
 k.box('case','wood',0,0,.017,.17,.235,.034,[0,0,0],.008,[.15,.08,.055]);
 k.box('lining','canvas',0,0,.037,.15,.213,.018,[0,0,0],.006,[.30,.075,.095]);
 k.box('ribbon','canvas',0,.050,.050,.055,.083,.007,[0,0,0],.001,ribbon);
 for(const x of [-.021,.021])k.box('ribbon_trim','canvas',x,.05,.054,.006,.081,.002,[0,0,0],0,[.71,.66,.56]);
 k.ring('loop',metal,0,.006,.051,.010,.003);
 k.cyl('disc',metal,0,-.039,.0515,.040,.011);
 k.ring('rim',metal,0,-.039,.0575,.034,.003);
 if(star){
  const pts=Array.from({length:10},(_,j)=>{const a=j*Math.PI/5,r=j%2?.012:.024;return [r*Math.cos(a),r*Math.sin(a)-.039];});
  k.add('ornament',metal,'extrude2d(['+pts.map(t).join(',')+'],.0575,.0615)');
 }else{
  k.ring('ornament',metal,0,-.039,.0595,.018,.003);
  k.cyl('center',metal,0,-.039,.0615,.007,.004);
 }
 k.save();
}
// Small tabletop silhouette token for the fictional-agents visual metaphor.
{
 const k=new Kit('barang-token-orang-kertas','Figur karton abstrak di atas alas kayu, prop analogi agen khayalan. Bukan identitas nyata.');
 k.box('stand','wood',0,0,.005,.078,.044,.01,[0,0,0],.003);
 const pts=[[-.024,0],[-.024,.033],[-.035,.033],[-.026,.083],[-.014,.085],[-.014,.091],[-.019,.099],[-.016,.115],[0,.123],[.016,.115],[.019,.099],[.014,.091],[.014,.085],[.026,.083],[.035,.033],[.024,.033],[.024,0],[.006,0],[.006,.035],[-.006,.035],[-.006,0]];
 k.add('cardboard','canvas','extrude2d(['+pts.map(t).join(',')+'],-.002,.002) | rot(90,0,0) | move(0,0,.01)',[.26,.31,.30]);
 k.save();
}

// Lisbon-inspired ornamental street lantern, generic period street furniture.
{
 const k=new Kit('barang-lampu-jalan-lisbon','Tiang lampu klasik Lisbon, kaki bertingkat, batang beralur, lentera berbingkai, finial; model generik.');
 k.cyl('foot','stone',0,0,.09,.31,.18);
 k.cyl('base','iron',0,0,.33,.21,.35);
 for(const [z,r,h] of [[.54,.24,.12],[.72,.16,.12],[3.18,.12,.12],[3.39,.17,.14]])k.cyl('collar','iron',0,0,z,r,h);
 k.cyl('shaft','iron',0,0,2.01,.095,3.06);
 for(let j=0;j<8;j++){
  const a=j*Math.PI/4;
  k.rod('flute','iron',[.098*Math.cos(a),.098*Math.sin(a),.72],[.098*Math.cos(a),.098*Math.sin(a),3.20],.028);
 }
 k.cyl('lantern_foot','iron',0,0,3.49,.15,.12);
 const square=(w)=>[[-w,-w],[w,-w],[w,w],[-w,w]];
 k.add('lantern_glass','glass','loft([(3.54,['+square(.15).map(t).join(',')+']),(3.98,['+square(.22).map(t).join(',')+'])])');
 for(const x of [-1,1])for(const y of [-1,1])k.rod('lantern_frame','iron',[x*.15,y*.15,3.54],[x*.22,y*.22,3.98],.045);
 k.box('lantern_rim','iron',0,0,4.00,.48,.48,.075);
 k.add('lantern_cap','iron','loft([(4.03,['+square(.27).map(t).join(',')+']),(4.23,['+square(.07).map(t).join(',')+'])])');
 k.cyl('finial','brass',0,0,4.29,.06,.14);
 for(const q of [-1,1]){
  k.box('r_lamps_panel','skyglass',0,q*.185,3.76,.095,.025,.14);
  k.box('r_lamps_panel','skyglass',q*.185,0,3.76,.025,.095,.14);
 }
 k.save();
}
