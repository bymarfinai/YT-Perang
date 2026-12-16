// Kit Los Angeles 1942: kafetaria Broadway dan toko sudut Moderne.
// Foto 1940 LAPL: tiga lengkung, kisi sulur, dua bay tepi, kanopi tengah, frieze.
// Foto Hollywood/Cahuenga 1930-an: sudut melengkung, pita kaca, sirip vertikal, menara pipih, awning.
// Perkiraan: ukuran, warna, sisi tertutup, belakang, utilitas atap; merek generik.
// https://tessa.lapl.org/b12
// https://martinturnbull.com/photo-blog/2024/08/09/looking-north-up-the-600-block-of-s-broadway-including-schabers-cafeteria-desmonds-and-sees-candies-downtown-los-angeles-circa-1928-2/
// https://www.beforethe101.com/post/hollywood-streamline-moderne-cahuenga-dentist
// https://calisphere.org/item/d0e16ecbb35b9ff0e62235d2d707a920/
import fs from 'node:fs';
const OUT='assets/forma/src';fs.mkdirSync(OUT,{recursive:true});
const {sin,cos,PI,atan2,hypot}=Math, f=x=>String(+x.toFixed(5)), t=a=>'('+a.map(f).join(',')+')';
const pal={stone:[.54,.48,.37],plaster:[.66,.63,.54],brick:[.31,.16,.105],concrete:[.29,.28,.25],paint:[.12,.22,.18],brass:[.46,.29,.13],glass:[.10,.15,.20],iron:[.12,.13,.12],trim:[.28,.15,.085],skyglass:[.85,.57,.24],canvas:[.42,.22,.12],black:[.07,.07,.06],chrome:[.40,.42,.43],door:[.20,.12,.075],zinc:[.32,.34,.34]};
const mat=m=>'mat("'+m+'", color='+t(pal[m])+', roughness='+(['glass','brass','chrome','skyglass'].includes(m)?.23:.86)+', metallic='+(['brass','chrome'].includes(m)?.6:0)+')';
const arc=(x,z,r,a=0,b=180,n=24)=>Array.from({length:n+1},(_,i)=>[x+r*cos((a+(b-a)*i/n)*PI/180),z+r*sin((a+(b-a)*i/n)*PI/180)]);
const extr=(pts,a,b)=>'extrude2d(['+pts.map(t).join(',')+'],'+f(a)+','+f(b)+')';
class Kit{
 constructor(key,ref){this.key=key;this.i=0;this.L=['# '+key+' (dibuat oleh tools/forma/kit-kota-la42.mjs; edit generatornya, bukan file ini)','# '+ref,'# Ukuran, warna, belakang, sisi tak terlihat dan utilitas atap: perkiraan. Meter; depan -Y.'];}
 add(n,s,m){this.L.push(n+'_'+String(++this.i).padStart(4,'0')+' = '+s+' | '+mat(m))}
 box(n,m,x,y,z,w,d,h,b=0){this.add(n,'box'+t([w,d,h])+(b?' | bevel(sharp,'+f(b)+')':'')+' | move'+t([x,y,z]),m)}
 cyl(n,m,x,y,z,r,h,a='z'){this.add(n,'cyl('+f(r)+','+f(h)+',axis='+a+') | move'+t([x,y,z]),m)}
 rod(n,m,a,b,w=.045){const [x,y,z]=a,[X,Y,Z]=b,dx=X-x,dy=Y-y,dz=Z-z,le=hypot(dx,dy,dz);if(le<.001)return;this.add(n,'box'+t([le+w,w,w])+' | rot'+t([0,-atan2(dz,hypot(dx,dy))*180/PI,atan2(dy,dx)*180/PI])+' | move'+t([(x+X)/2,(y+Y)/2,(z+Z)/2]),m)}
 chain(n,m,p,y,w=.04){for(let i=1;i<p.length;i++)this.rod(n,m,[p[i-1][0],y,p[i-1][1]],[p[i][0],y,p[i][1]],w)}
 slab(n,m,p,z,h){this.add(n,extr(p,z-h/2,z+h/2),m)}
 // A face is a local XZ facade: positive local Y is inward; translate/rotate as unit.
 face(tag,x,y,a,w,H,ops,m='brick'){
  const r=a*PI/180, P=(u,v,z)=>[x+u*cos(r)-v*sin(r),y+u*sin(r)+v*cos(r),z];
  const move=s=>s+' | rot(0,0,'+f(a)+')';
  const box=(n,m,u,v,z,W,D,h,b=0)=>this.add(n,move('box'+t([W,D,h])+(b?' | bevel(sharp,'+f(b)+')':''))+' | move'+t(P(u,v,z)),m);
  let wall='box'+t([w,.42,H])+' | move(0,.21,'+f(H/2)+')';
  for(const o of ops){const [u,z,W,h,type]=o;wall+=' | cut(box'+t([W,.49,h])+', at=['+t([u,.21,z])+'])'}
  this.add(tag+'_wall',move(wall)+' | move'+t([x,y,0]),m);
  for(const [u,z,W,h,type] of ops){
   const door=type==='door', shop=type==='shop', steel=type==='service';
   box('recess_'+(door||steel?'door':'glass'),steel?'iron':door?'door':'glass',u,.30,z,W-.05,.055,h-.05);
   for(const dx of [-W/2+.055,W/2-.055])box('jamb','trim',u+dx,.22,z,.11,.14,h,.009);
   for(const dz of [-h/2+.055,h/2-.055])box('rail','trim',u,.22,z+dz,W,.14,.11,.009);
   box('lintel','stone',u,-.035,z+h/2+.075,W+.20,.15,.14,.015);
   if(door||steel){box('handle','brass',u+W*.32,.235,z-.15,.055,.11,.19,.009);box('threshold','stone',u,-.14,.08,W+.35,.55,.16,.012)}
   else{box('sill','stone',u,-.07,z-h/2-.045,W+.22,.30,.09,.016);box('muntin','trim',u,.24,z,.055,.065,h-.12);box('muntin','trim',u,.24,z+h*.16,W-.12,.065,.055);if(shop)box('muntin','trim',u,.24,z-h*.20,W-.12,.065,.055)}
  }
  let left=-w/2; for(const op of ops.filter(o=>['door','service'].includes(o[4])).sort((a,b)=>a[0]-b[0])){const end=op[0]-op[2]/2-.04;if(end-left>.05)box('plinth','stone',(left+end)/2,-.035,.15,end-left,.11,.30,.012);left=op[0]+op[2]/2+.04;}if(w/2-left>.05)box('plinth','stone',(left+w/2)/2,-.035,.15,w/2-left,.11,.30,.012);
  return {box,P};
 }
 roof(w,d,H){
  this.box('roof','concrete',0,0,H-.1,w,d,.2);for(const s of [-1,1]){this.box('parapet','brick',s*(w/2-.14),0,H+.3,.28,d,.6);this.box('coping','stone',s*(w/2-.14),0,H+.64,.42,d+.12,.12,.02);this.box('parapet','brick',0,s*(d/2-.14),H+.3,w-.55,.28,.6);this.box('coping','stone',0,s*(d/2-.14),H+.64,w-.55,.42,.12,.02)}
  this.utilities(w,d,H);
 }
 utilities(w,d,H){
  for(let j=1;j<6;j++)this.box('roof_seam','black',0,-d/2+j*d/6,H+.015,w-.7,.035,.03);
  for(const x of [-w*.26,w*.26])for(const y of [-d*.22,d*.22]){this.box('vent_base','concrete',x,y,H+.20,.85,1.05,.4,.02);this.box('vent_cap','iron',x,y,H+.46,1.03,1.23,.12,.035);for(let j=0;j<5;j++)this.box('vent_louvre','black',x+(j-2)*.13,y-.53,H+.24,.065,.04,.20)}
  for(const y of [-d*.19,d*.15]){this.box('skylight_curb','concrete',0,y,H+.16,2.1,1.5,.32,.025);for(const s of [-1,1]){this.add('skylight_glass','box(1.11,1.50,.055) | rot(0,'+(s*25)+',0) | move'+t([s*.50,y,H+.53]),'glass');for(let j=0;j<4;j++)this.add('skylight_bar','box(1.14,.055,.065) | rot(0,'+(s*25)+',0) | move'+t([s*.50,y-.70+j*.46,H+.57]),'iron')}this.box('skylight_ridge','iron',0,y,H+.79,.10,1.55,.09)}
  this.box('stairhouse','brick',-w*.27,d*.32,H+1.25,2.7,2.5,2.5,.025);this.box('stairhouse_cap','concrete',-w*.27,d*.32,H+2.55,2.95,2.75,.16,.02);this.box('roof_hatch','iron',w*.30,d*.28,H+.25,1.1,1.2,.5,.025);
 }
 service(w,d,H,side=1){
  const x=side*(w/2+.72),y=-d*.22;
  for(const yy of [-d*.36,d*.36])this.cyl('downpipe','zinc',side*(w/2+.10),yy,H/2,.06,H-.1);
  for(const z of [2.9,5.7].filter(z=>z<H-.5)){this.box('escape_deck','iron',x,y,z,1.30,4.7,.075);for(const dz of [.46,.92])this.box('escape_rail','iron',x+side*.61,y,z+dz,.045,4.7,.045);for(let j=0;j<9;j++)this.box('escape_post','iron',x+side*.61,y-2.25+j*.56,z+.46,.045,.045,.92);for(const yy of [y-1.8,y+1.8])this.rod('escape_brace','iron',[x+side*.55,yy,z-.04],[side*(w/2+.04),yy,z-.8],.06)}
  for(let j=0;j<14;j++)this.box('escape_tread','iron',x,y+2.05-j*.30,2.96+j*.195,.80,.23,.045);
  for(const dx of [-.43,.43])this.rod('escape_stringer','iron',[x+dx,y+2.05,2.96],[x+dx,y-1.85,5.50],.085);
  for(const dx of [-.25,.25])this.box('ladder','iron',x+dx,y-2.31,1.45,.045,.045,2.9);
  for(let j=0;j<9;j++)this.box('ladder_rung','iron',x,y-2.31,.20+j*.30,.52,.045,.045);
  for(const dx of [-.23,.23])this.box('roof_ladder','iron',w*.43+dx,d/2+.22,H/2,.045,.05,H);
  for(let j=0;j<Math.floor(H/.31);j++)this.box('roof_rung','iron',w*.43,d/2+.22,.20+j*.31,.48,.05,.045);
 }
 save(){fs.writeFileSync(OUT+'/'+this.key+'.forma',this.L.join('\n')+'\n');console.log(this.key,this.i,'parts')}
}
const win=(u,z,w=1.1,h=1.5)=>[u,z,w,h,'window'],door=(u,z=1.34,w=1.2,h=2.55)=>[u,z,w,h,'service'];
// Cafeteria: central three full-height arches plus two narrow outer bays.
{
 const k=new Kit('fasad-kafetaria-broadway','Foto LAPL 1940 dan Broadway 1928: tiga lengkung, sulur besi, frieze berukir, kanopi pusat, bay tepi.');
 const W=15.8,D=18,H=10.5,y=-D/2;
 let wall='box(15.8,.48,10.5) | move(0,.24,5.25)';
 const centers=[-4.05,0,4.05],ap=(x,r,b=.32)=>[[x-r,b],[x+r,b],...arc(x,6.45,r,0,180,32)];
 for(const x of centers)wall+=' | cut('+extr(ap(x,1.62),-.30,.30)+' | rot(90,0,0), at=[(0,.24,0)])';
 for(const x of [-6.85,6.85])for(const [z,w,h] of [[1.62,1.25,2.6],[6.4,.90,1.35]])wall+=' | cut(box'+t([w,.55,h])+', at=['+t([x,.24,z])+'])';
 k.add('front_wall',wall+' | move'+t([0,y,0]),'stone');
 for(const x of centers){
  let gg=extr(ap(x,1.58,.36),-.025,.025)+' | rot(90,0,0)';if(x===0)gg+=' | cut(box(2.95,.10,2.9), at=[(0,0,1.75)])';k.add('arched_glass',gg+' | move'+t([0,y+.30,0]),'glass');
  for(const rr of [1.66,1.80])k.chain('arch_mould','stone',arc(x,6.45,rr,0,180,36),y-.07,.09);
  for(const s of [-1,1])k.box('arch_jamb','stone',x+s*1.70,y-.06,3.38,.15,.18,6.10,.018);
  for(const z of [3.40,5.82,6.45])k.box('transom','brass',x,y+.20,z,3.15,.09,.085);
  for(const dx of [-1.02,0,1.02])k.box('muntin','trim',x+dx,y+.19,1.85,.08,.10,3.0);
  k.box('sill','stone',x,y-.12,.30,3.44,.35,.14,.02);
  // interlaced scrollwork: three tiers, side ribbons and arch spandrels
  for(const [r,n] of [[.32,5],[.49,7]])for(let j=0;j<n;j++){
   const a=PI*(j+.5)/n,xx=x+1.04*cos(a),zz=6.45+1.04*sin(a);
   k.chain('iron_scroll','iron',arc(xx,zz,r*.47,0,360,20),y+.10,.038);
   k.chain('iron_scroll','iron',arc(xx+.12*cos(a),zz+.12*sin(a),r*.26,0,360,14),y+.07,.032);
  }
  for(const s of [-1,1])for(let j=0;j<7;j++){const xx=x+s*1.28,zz=3.74+j*.36;k.chain('iron_scroll','iron',arc(xx,zz,.17,0,360,14),y+.12,.034)}
  for(let j=0;j<13;j++){let xx=x-1.44+j*.24;k.box('baluster','iron',xx,y+.10,4.55,.037,.065,1.30)}
  for(const zz of [3.91,5.21])k.box('balustrade','iron',x,y+.09,zz,3.12,.075,.065);
  k.box('keystone','stone',x,y-.16,8.34,.31,.22,.50,.035);
  for(const s of [-1,1])k.chain('crest','stone',arc(x+s*.13,8.45,.12,0,360,16),y-.23,.043);
 }
 for(const x of [-6.85,6.85])for(const [z,w,h] of [[1.62,1.25,2.6],[6.4,.90,1.35]]){
  k.box('outer_glass','glass',x,y+.30,z,w-.04,.05,h-.04);for(const s of [-1,1]){k.box('outer_jamb','trim',x+s*(w/2-.05),y+.22,z,.10,.12,h);k.box('outer_rail','trim',x,y+.22,z+s*(h/2-.05),w,.12,.1)}
  k.box('outer_muntin','iron',x,y+.23,z,.05,.07,h-.1);k.box('outer_sill','stone',x,y-.08,z-h/2-.05,w+.18,.26,.1);k.box('outer_lintel','stone',x,y-.06,z+h/2+.08,w+.18,.18,.14);
 }
 for(const x of [-5.98,-2.05,2.05,5.98]){k.box('pilaster','stone',x,y-.13,4.15,.30,.32,6.8,.025);for(const z of [.70,7.55])k.box('capital','stone',x,y-.16,z,.50,.44,.23,.025)}
 for(const [z,w,h,d] of [[8.86,15.85,.16,.26],[9.05,15.95,.16,.40],[10.17,16.0,.18,.44],[10.40,16.1,.19,.52]])k.box('cornice','stone',0,y-.12,z,w,d,h,.025);
 k.box('frieze','plaster',0,y-.12,9.62,15.2,.17,.82,.02);
 for(let j=0;j<61;j++)k.box('dentil','stone',-7.5+j*.25,y-.25,9.17,.12,.19,.13,.012);
 for(const x of [-6.8,-4.6,-2.3,0,2.3,4.6,6.8]){k.chain('frieze_rosette','stone',arc(x,9.62,.25,0,360,20),y-.23,.055);for(const s of [-1,1])k.chain('frieze_scroll','stone',arc(x+s*.43,9.62,.17,0,360,16),y-.23,.035)}
 for(const [z,w,d,h] of [[3.45,4.15,1.85,.18],[3.65,4.35,1.98,.18],[3.84,4.55,2.12,.18]])k.box('canopy','stone',0,y-d/2,z,w,d,h,.035);
 k.box('canopy_sign','paint',0,y-2.13,3.66,4.22,.10,.31,.012);
 for(const x of [-.75,.75]){k.box('entry_leaf','glass',x,y+.30,1.75,1.43,.07,2.88,.012);for(const dx of [-.68,.68])k.box('door_stile','brass',x+dx,y+.24,1.75,.065,.09,2.88);for(const z of [.34,3.14])k.box('door_rail','brass',x,y+.24,z,1.43,.09,.08);k.box('door_kickplate','brass',x,y+.22,.54,1.31,.05,.30);} for(const x of [-1.55,1.55]){k.box('entry_doorpost','brass',x,y+.18,1.58,.10,.16,2.70);k.cyl('handle','brass',x*.60,y+.12,1.25,.033,.28)}
 for(let j=0;j<3;j++)k.box('entry_step','stone',0,y-.22-j*.26,.09*(3-j),4.0,.32,.18*(3-j),.012);
 for(const x of [-5.35,5.35]){k.box('poster_back','trim',x,y-.07,1.90,.62,.08,1.25,.018);for(const s of [-1,1])k.box('poster_frame','brass',x+s*.34,y-.14,1.90,.055,.11,1.33);k.box('wall_lamp','iron',x,y-.20,3.02,.19,.22,.35,.03);k.cyl('r_lamps_wall','skyglass',x,y-.32,3.05,.09,.22)}
 for(const s of [-1,1]){let F=k.face('side',s*W/2,0,s===1?90:-90,D,H,[door(-4.7),door(4.7),...[-6,-3,0,3,6].map(u=>win(u,6.6)),win(-1.4,3.8,.75,.55),win(1.4,3.8,.75,.55)]);F.box('side_band','stone',0,-.05,8.8,D,.14,.14);for(const u of [-4.7,4.7])F.box('exit_canopy','iron',u,-.50,2.8,1.65,1.0,.10,.02)}
 k.face('rear',0,D/2,180,W,H,[door(0,1.65,2.6,3.1),door(-5),...[-5,-2.5,0,2.5,5].map(u=>win(u,6.2))]);
 k.box('loading_dock','concrete',0,D/2+.45,.18,3.4,.9,.36,.025);k.roof(W,D,H);k.service(W,D,H);k.save();
}
// Rounded corner medical/retail building; true cut openings in each tangent wall.
{
 const k=new Kit('gedung-sudut-moderne','Foto 1930-an Hollywood/Cahuenga: sudut kurva, kaca pita 2 tingkat, blade tower pipih, sirip sisi, awning. Nama toko generik.');
 const W=18,D=19,H=8.1,cx=5,cy=-5.5,R=4;
 const p=(r,a)=>[cx+r*cos(a*PI/180),cy+r*sin(a*PI/180)];
 const fp=r=>[[-9,-9.5],[5,-9.5],...Array.from({length:24},(_,i)=>p(r,-90+(i+1)*90/24)),[9,9.5],[-9,9.5]];
 const outline=fp(R);
 k.slab('base','concrete',outline,.16,.32);k.slab('roof','concrete',outline,H-.10,.20);
 const frontops=[...[-5.9,-3.7,-1.5,1.0,3.2].map(u=>[u,5.45,1.8,1.65,'window']),...[-5.9,-3.7,1.0,3.2].map(u=>[u,1.85,1.82,2.65,'shop']),[-1.5,1.5,1.70,2.8,'door']];
 let F=k.face('front',-2,-9.5,0,14,H,frontops.map(o=>[o[0]+2,...o.slice(1)]),'plaster');
 for(const z of [3.55,6.64,7.74])F.box('band','stone',0,-.10,z,14,.24,.16,.025);
 // rounded facade 12 tangent panels; each has a cut with 0.30m recess
 for(let j=0;j<12;j++){const a=-90+(j+.5)*90/12,[x,y]=p(R,a),w=2*R*sin(PI/48);const C=k.face('curve',x,y,a+90,w+.018,H,[[0,1.90,w-.095,2.70,'shop'],[0,5.45,w-.095,1.65,'window']],'plaster');}
 // continuous curved bands and sign board above windows
 for(const [z,h] of [[3.55,.18],[6.54,.18],[7.78,.22]]){const outer=Array.from({length:33},(_,i)=>p(R+.08,-90+i*90/32)),inner=Array.from({length:33},(_,i)=>p(R-.20,0-i*90/32));k.slab('curved_band','plaster',outer.concat(inner),z,h);}
 const sideops=[];for(let j=0;j<7;j++){let u=-6+j*1.9;sideops.push([u,5.45,1.38,1.65,'window'],[u,1.85,1.48,2.65,'shop'])}
 let S=k.face('side',9,2,90,15,H,sideops,'plaster');
 for(let j=0;j<8;j++)S.box('vertical_fin','plaster',-6.8+j*1.94,-.22,6.55,.32,.63,3.6,.035);
 for(const z of [3.55,6.65,7.78])S.box('band','stone',0,-.09,z,15,.22,.16,.025);
 for(let j=0;j<75;j++)S.box('awning_stripe',j%2?'canvas':'plaster',-6.9+j*.184,-.83,3.02,.185,1.55,.065,.008);
 for(let j=0;j<8;j++)S.box('awning_support','iron',-6.8+j*1.95,-.75,2.94,.055,1.4,.07);
 // blade tower and stepped fin shoulders: broad face rather than thin pole.
 k.box('tower','plaster',8.1,-5.7,11.0,1.05,2.70,9.0,.065);
 k.box('tower_edge','stone',8.62,-5.7,11.0,.11,2.78,9.0,.025);
 for(const s of [-1,1])k.box('tower_shoulder','plaster',8.1+s*.36,-5.7,8.88,.22,1.48,2.4,.025);
 for(const [x,y] of [[-4,-9.5],[1,-9.5],[9,1],[9,6]])k.cyl('r_lamps_entry','skyglass',x,y,3.32,.085,.18);
 k.face('back',0,D/2,180,W,H,[door(0,1.65,2.4,3.0),door(-5),...[-6,-3,0,3,6].map(u=>win(u,5.6))]);
 k.face('partywall',-W/2,0,-90,D,H,[door(-5),door(5),...[-6,-3,0,3,6].map(u=>win(u,5.6)),win(0,3.2,.8,.6)]);
 for(const x of [-7,6])k.cyl('downpipe','zinc',x,D/2+.10,H/2,.06,H-.05);
 // parapet on back and left, curve roof coping
 k.box('parapet','plaster',-8.8,0,H+.36,.35,D,.72,.025);k.box('coping','stone',-8.8,0,H+.76,.46,D,.12,.025);
 k.box('parapet','plaster',0,9.3,H+.36,W,.35,.72,.025);k.box('coping','stone',0,9.3,H+.76,W,.46,.12,.025);
 const outer=Array.from({length:33},(_,i)=>p(R+.02,-90+i*90/32)),inner=Array.from({length:33},(_,i)=>p(R-.34,0-i*90/32));k.slab('curve_parapet','plaster',outer.concat(inner),H+.38,.76);k.slab('curve_coping','stone',outer.concat(inner),H+.82,.12);
 k.box('front_parapet','plaster',-2,-9.34,H+.32,14,.32,.64,.025);k.box('front_coping','stone',-2,-9.34,H+.69,14,.44,.10,.025);k.box('right_parapet','plaster',8.84,2,H+.32,.32,15,.64,.025);k.box('right_coping','stone',8.84,2,H+.69,.44,15,.10,.025);k.utilities(W,D,H);k.service(W,D,H,-1);k.save();
}
