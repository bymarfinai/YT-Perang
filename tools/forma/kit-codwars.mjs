// P9 / 025 Cod Wars. Exterior historical visual approximations, not engineering models.
// Forma axes: x transverse, y fore-aft (bow -y), z up. All dimensions metres.
import fs from 'node:fs';
import {f,M,hex,pts2,P} from './kit-kendaraan.mjs';
const OUT='assets/forma/src';
const mat=(n,h,r=.8,m=0)=>M(n,hex(h).map(v=>v**1.18),r,m);
const C={steel:mat('iron','#626b6d',.75,.25),white:mat('paint','#d5d5ce'),grey:mat('paint','#929b9d'),dark:mat('black','#25282a'),red:mat('paint','#873e36'),wood:mat('planks','#857052'),glass:mat('glass','#263e48',.18,.1),trim:mat('trim','#c4c1b5'),rub:mat('rubber','#242729'),rope:mat('canvas','#a39270'),orange:mat('paint','#c96c35'),green:mat('paint','#50664d'),brass:mat('brass','#9f854d'),concrete:mat('concrete','#898780'),zinc:mat('zinc','#797e80'),light:mat('skyglass','#e7e1bd',.35)};
const B=(x,y,z,w,d,h)=>'box('+[w,d,h].map(f).join(',')+') | move'+P(x,y,z);
const E=(x,y,z,a,b,c)=>'sphere(1,segs=24) | scale('+[a,b,c].map(f).join(',')+') | move'+P(x,y,z);
const CY=(x,y,z,r,h,axis='z')=>'cyl('+f(r)+','+f(h)+',segs=20,axis='+axis+') | move'+P(x,y,z);
const T=(a,b,r)=>'tube(['+P(...a)+','+P(...b)+'], r='+f(r)+')';
const path=(ps,r)=>'tube(['+ps.map(a=>P(...a)).join(',')+'], r='+f(r)+')';
const ex=(ps,a,b)=>'extrude2d('+pts2(ps)+', z0='+f(a)+', z1='+f(b)+')';
const fin=(ps,t=.04)=>ex(ps,-t/2,t/2)+' | rot(90,0,90)';
const seq=(a,b,n)=>Array.from({length:n},(_,i)=>a+(b-a)*i/(n-1));
const ellipse=(a,b,z=0,n=32)=>Array.from({length:n},(_,i)=>[a*Math.cos(i*2*Math.PI/n),z+b*Math.sin(i*2*Math.PI/n)]);
const loft=st=>'loft(['+st.map(([z,ps])=>'('+f(z)+','+pts2(ps)+')').join(',')+'], segs=48)';
const ring=(x,y,z,R,r,axis='z')=>'torus('+f(R)+','+f(r)+',segs=40)'+(axis==='x'?' | rot(0,90,0)':axis==='y'?' | rot(90,0,0)':'')+' | move'+P(x,y,z);
class Model{
 constructor(){this.L=[];this.i=0}
 add(n,s,m){this.L.push(n+'_'+this.i+++' = '+s+' | '+m)}
 b(n,m,...v){this.add(n,B(...v),m)}
 e(n,m,...v){this.add(n,E(...v),m)}
 c(n,m,...v){this.add(n,CY(...v),m)}
 t(n,m,a,b,r){this.add(n,T(a,b,r),m)}
 rail(a,b,h=1){let n=Math.max(2,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2)+1);for(let i=0;i<n;i++){let p=a.map((v,j)=>v+(b[j]-v)*i/(n-1));this.t('stanchion',C.steel,p,[p[0],p[1],p[2]+h],.035)}for(let v of [.5,1])this.t('rail',C.steel,[a[0],a[1],a[2]+h*v],[b[0],b[1],b[2]+h*v],.035)}
 // Solid shell with real recesses, not glass applied onto solid exterior.
 wall(n,x,y,z,w,h,axis,ops,m=C.white,th=.34){
  const pos=(u,v,dep=0)=>axis==='y'?[x+u,y+dep,z+v]:[x+dep,y+u,z+v];
  const box=(u,v,dep,ww,hh,tt)=>B(...pos(u,v,dep),...(axis==='y'?[ww,tt,hh]:[tt,ww,hh]));
  let s=box(0,0,0,w,h,th);
  for(const o of ops)s+=' | cut('+box(o.u,o.v,0,o.w,o.h,th+.12)+')';
  this.add(n,s,m);
  for(const o of ops){const {u,v,w:ww,h:hh,door=false}=o;let sign=o.sign||1;const fm=o.frame||C.trim;
   this.add('recess',box(u,v,-sign*.10,ww-.025,hh-.025,.05),door?C.wood:C.glass);
   for(const a of [-1,1]){this.add('jamb',box(u+a*(ww/2-.035),v,sign*.12,.07,hh,.16),fm);this.add('lintel',box(u,v+a*(hh/2-.035),sign*.12,ww,.07,.16),fm)}
   if(!door){this.add('muntin',box(u,v,sign*.12,.045,hh,.09),fm);this.add('sill',box(u,v-hh/2-.04,sign*.16,ww+.15,.08,.25),fm)}
   else this.add('handle',box(u+ww*.30,v,sign*.09,.08,.10,.12),C.brass);
  }
 }
 cabin(y,z,w,d,h,m=C.white,n=5){
  const win=(count,span,sign)=>seq(-span/2,span/2,count).map(u=>({u,v:h*.18,w:Math.min(.95,span/(count-1)*.72),h:h*.38,sign}));
  for(let s of [-1,1]){this.wall('bulkhead',0,y+s*d/2,z+h/2,w,h,'y',win(n,w*.77,s),m,.26);this.wall('bulkhead',s*w/2,y,z+h/2,d,h,'x',win(Math.max(2,Math.round(d/2)),d*.7,s),m,.26)}
  this.b('deckhouse_roof',m,0,y,z+h+.08,w+.4,d+.4,.16);
 }
}
// waterline loft: closed polygon at each z; bow and stern differ. No internal working systems.
function hull(o,L){
 const {len,w,draft,deck,colour,stern=.55}=o;
 const shape=(z,k)=>{let ps=seq(0,1,33).map(t=>{let bow=Math.min(1,t/.28),aft=t>.78?1-(1-stern)*((t-.78)/.22)**1.7:1;let y=-len/2+len*t+(1-k)*len*.04*(1-2*t);return [Math.max(.018,w/2*k*Math.sin(Math.PI/2*bow)**.75*aft),y]});return ps.concat(ps.slice().reverse().map(([x,y])=>[-x,y]))};
 const st=(a,b,ka,kb)=>loft(seq(a,b,5).map((z,i)=>[z,shape(z,ka+(kb-ka)*i/4)]));
 L.add('underwater_hull',st(0,draft-.10,.22,.94),C.red);
 L.add('waterline',st(draft-.10,draft+.10,.94,.96),C.dark);
 L.add('topsides',st(draft+.10,deck-.12,.96,1),colour);
 L.add('deck',st(deck-.12,deck,1,1),C.wood);
 const raise=len*.022; const fore=fin([[-len*.501,deck-.03],[-len*.501,deck+raise],[-len*.32,deck+raise*.62],[-len*.18,deck+.03]],w+2);
 L.add('raised_forecastle',loft([[deck-.03,shape(deck,1)],[deck+raise,shape(deck+raise,1)]])+' | intersect('+fore+')',colour);
 return (t)=>w/2*Math.sin(Math.PI/2*Math.min(1,t/.28))**.75*(t>.78?1-(1-stern)*((t-.78)/.22)**1.7:1);
}
function ship(type){
 const o={guard:{len:63,w:10,deck:6.1,draft:4,colour:C.grey,stern:.45},frigate:{len:113,w:13,deck:7,draft:4.7,colour:C.grey,stern:.65},trawler:{len:58.4,w:10.2,deck:5.6,draft:4.5,colour:C.dark,stern:.3}}[type], L=new Model(), {len,w,deck}=o, hb=hull(o,L);
 const g=type==='guard', tr=type==='trawler', fy=tr?len*.19:-len*.13, cw=w*.76, cd=len*(tr?.22:.20);
 L.cabin(fy,deck,cw,cd,2.4,g||tr?C.white:C.grey,7);
 L.cabin(fy-1,deck+2.55,cw*.82,cd*.61,2.35,g||tr?C.white:C.grey,7);
 // distinct stepped bow deck, taller rear funnel for trawler.
 L.b('foredeck',C.grey,0,-len*.31,deck+len*.015,w*.38,len*.10,.4);
 if(!tr)L.cabin(fy+cd*.9,deck,w*.69,len*.19,2.5,C.grey,4);
 let funnelY=tr?len*.32:len*.13;
 L.b('funnel_support',tr?C.white:C.grey,0,funnelY,deck+1.4,w*.36,w*.45,2.8);
 L.add('funnel','box('+[w*.24,w*.32,g?5:4.2].map(f).join(',')+') | bevel(vertical,0.32) | move'+P(0,funnelY,deck+4.8),tr?C.orange:C.grey);
 L.b('funnel_cap',C.dark,0,funnelY,deck+(g?7.3:6.9),w*.26,w*.34,.32);
 let my=tr?-len*.13:fy, mz=tr?deck:deck+5.1, mh=tr?12:g?9:12;
 L.t('mast',tr?C.wood:C.steel,[0,my,mz],[0,my,mz+mh],tr?.18:.28);
 for(let s of [-1,1])L.t('mast_brace',C.steel,[s*w*.30,my+1.5,mz],[0,my,mz+mh*.77],.09);
 L.t('yardarm',C.steel,[-w*.38,my,mz+mh*.80],[w*.38,my,mz+mh*.80],.065);
 L.b('r_radar_panel',C.grey,0,my,mz+mh+.15,w*.54,.22,.44);
 L.c('r_radar_pedestal',C.steel,0,my,mz+mh-.2,.19,.5);
 L.e('r_lamps_mast',C.light,0,my,mz+mh+.6,.12,.12,.14);
 for(let s of [-1,1]){
  L.e('r_lamps_nav',s<0?C.red:C.green,s*cw*.53,fy,deck+3,.15,.15,.18);
  for(let i=0;i<12;i++){let t=.13+i*.066,y=(t-.5)*len,t2=t+.066;L.rail([s*hb(t)*.95,y,deck],[s*hb(t2)*.95,(t2-.5)*len,deck],.95)}
  for(let i=0;i<6;i++){let y=fy-cd*.4+i*cd*.16;L.add('porthole',ring(s*cw*.505,y,deck+1.05,.18,.035,'x'),C.trim)}
  let by=tr?fy+3:len*.14,bz=deck+3.3;
  L.e('lifeboat',C.orange,s*w*.38,by,bz,.80,2.9,.50);
  L.b('boat_cover',C.white,s*w*.38,by,bz+.23,1.35,4.5,.14);
  for(let k of [-1,1]){L.t('davit',C.steel,[s*w*.32,by+k*2,bz-1.9],[s*w*.43,by+k*2,bz+.9],.085)}
  for(let y of [-len*.36,len*.37]){L.c('bollard',C.steel,s*w*.31,y,deck+.28,.22,.55);L.c('bollard_cap',C.steel,s*w*.31,y,deck+.57,.31,.10)}
  for(let j=0;j<2;j++)L.add('life_ring',ring(s*cw*.53,fy+cd*(j*.5-.2),deck+2.5,.40,.095,'x'),C.orange);
 }
 L.add('rudder',fin([[len*.38,.65],[len*.48,.7],[len*.48,o.draft*.8],[len*.39,o.draft*.9]],.22),C.steel);
 L.c('r_prop_hub',C.brass,0,len*.405,o.draft*.45,.30,.65,'y');
 for(let i=0;i<3;i++){let a=i*2*Math.PI/3;L.t('r_prop_blade',C.brass,[0,len*.405,o.draft*.45],[Math.cos(a)*.8,len*.405,o.draft*.45+Math.sin(a)*.8],.12);}
 for(let y of [-len*.28,len*.34])L.b('hatch',C.steel,0,y,deck+.22,w*.35,2.1,.44);
 if(tr){for(let s of [-1,1]){L.t('rigging',C.rope,[0,my,mz+mh],[s*w*.34,-len*.34,deck+1],.035);L.t('boom',C.orange,[0,my,mz+4],[s*w*.45,my+7,deck+6],.13)}for(let j=0;j<3;j++)L.c('drum',C.steel,0,-len*.13+j*1.5,deck+.65,.6,w*.36,'x')}
 else{L.b('foredeck_equipment',C.grey,0,-len*.34,deck+1.1,w*.3,w*.29,1.3);L.c('radome_base',C.grey,0,len*.25,deck+1.8,.38,3.6);L.e('radome',C.white,0,len*.25,deck+3.7,.85,.85,.85);L.b('aft_hatch',C.grey,0,len*.34,deck+.25,w*.38,3,.5)}
 if(g){L.add('tower','box(1.8,2.4,6.2) | bevel(vertical,0.3) | move'+P(0,my,deck+8),C.white);L.cabin(my,deck+10.8,2.4,2.1,1.4,C.white,3);for(let y of [len*.27,len*.34])L.b('aft_workhouse',C.grey,0,y,deck+.7,w*.45,2.5,1.4);}
 if(!g&&!tr){L.add('main_mast','box(2.0,2.8,8) | bevel(vertical,0.32) | move'+P(0,my,deck+9),C.grey);L.b('aft_platform',C.grey,0,len*.27,deck+2,w*.63,7,4);L.t('aft_mast',C.steel,[0,len*.27,deck+4],[0,len*.27,deck+11.5],.24);L.b('r_aftradar_panel',C.grey,0,len*.27,deck+11.6,4,.7,1.1);L.b('aft_equipment',C.grey,0,len*.40,deck+.8,w*.36,4,1.6);}
 if(tr){L.b('side_workdeck',C.wood,0,-len*.04,deck+.12,w*.82,len*.29,.22);for(let y of [-len*.23,-len*.04]){L.b('fish_hold',C.steel,0,y,deck+.37,w*.38,2.9,.55);L.b('hatch_lid',C.wood,0,y,deck+.68,w*.41,3.1,.12);}L.t('aft_mast',C.steel,[0,len*.34,deck+3],[0,len*.34,deck+12],.15);}
 return L;
}
function coast(){return ship('guard')}function frigate(){return ship('frigate')}function trawler(){return ship('trawler')}

function house(kind){
 const L=new Model(), ic=kind.includes('islandia'), wh=kind.includes('gudang');
 const w=wh?15:ic?7.4:5.6,d=wh?20:8.6,h=wh?5.5:5.2,rise=wh?2.2:2.5;
 const wall=ic?mat('paint',wh?'#8b9a9b':'#ad5546'):mat('brick',wh?'#805c4d':'#925e49');
 const roof=ic?mat('zinc','#435b65'):mat('tiles','#504843'), trim=ic?C.white:mat('stone','#c0b6a1'), base=C.concrete;
 L.b('foundation',base,0,0,.13,w+.12,d+.12,.26);
 let all=[];
 for(let s of [-1,1]){
  let a=[];
  if(wh){a.push({u:0,v:-h/2+1.85,w:3.6,h:3.5,door:true,sign:s,frame:trim});for(let u of [-w*.32,w*.32])a.push({u,v:.45,w:1.7,h:1.4,sign:s,frame:trim})}
  else{for(let u of [-w*.28,w*.28]){a.push({u,v:-1.0,w:1.1,h:1.35,sign:s,frame:trim});a.push({u,v:1.25,w:1.1,h:1.4,sign:s,frame:trim})}a.push({u:0,v:-h/2+1.12,w:.91,h:2.05,door:true,sign:s,frame:trim})}
  L.wall('end_wall',0,s*d/2,h/2,w,h,'y',a,wall,.32);all.push({axis:'y',s,ops:a,span:w});
  const gable=ex([[-w/2,h],[w/2,h],[0,h+rise]],-.16,.16)+' | rot(90,0,0) | move'+P(0,s*d/2,0);
  L.add('gable',gable,wall);
  const side=[];for(let u of (wh?[-7,-3.5,0,3.5,7]:[-2.4,2.4])){side.push({u,v:wh?.75:-.90,w:wh?1.65:1.0,h:1.35,sign:s,frame:trim});if(!wh)side.push({u,v:1.25,w:1.0,h:1.35,sign:s,frame:trim})}
  L.wall('side_wall',s*w/2,0,h/2,d,h,'x',side,wall,.32);all.push({axis:'x',s,ops:side,span:d});
  const sl=Math.hypot(w/2+.3,rise+.12), angle=Math.atan2(rise,w/2)*180/Math.PI;
  L.add('roof_plane','box('+f(sl)+','+f(d+.6)+',0.15) | rot(0,'+f(s*angle)+',0) | move'+P(s*w/4,0,h+rise/2+.08),roof);
  if(ic)for(let y of seq(-d/2-.25,d/2+.25,Math.round(d/.20)+1))L.t('roof_rib',roof,[0,y,h+rise+.18],[s*(w/2+.23),y,h+.12],.026);
  else for(let k=1;k<Math.round(sl/.32);k++){let t=k/Math.round(sl/.32);L.t('tile_course',roof,[s*w/2*t,-d/2-.25,h+rise*(1-t)+.14],[s*w/2*t,d/2+.25,h+rise*(1-t)+.14],.025)}
  for(let x of [-w/2,w/2])L.b('corner_trim',trim,x,s*d/2,h/2,.12,.13,h);
  L.t('gutter',C.zinc,[s*(w/2+.25),-d/2-.30,h+.01],[s*(w/2+.25),d/2+.30,h+.01],.07);
  L.t('downpipe',C.zinc,[s*(w/2+.18),d/2-.12,h],[s*(w/2+.18),d/2-.12,.30],.05);
  L.b('step',base,0,s*(d/2+.24),.10,wh?4:1.3,.66,.20);
 }
 // corrugation cut at openings, never covers glazing.
 if(ic)for(let q of all){for(let u of seq(-q.span/2+.12,q.span/2-.12,Math.round(q.span/.18))){let intervals=[[.30,h-.04]];for(let o of q.ops)if(Math.abs(u-o.u)<o.w/2+.05){let lo=h/2+o.v-o.h/2,hi=h/2+o.v+o.h/2;intervals=intervals.flatMap(([a,b])=>lo>=b||hi<=a?[[a,b]]:[[a,Math.min(b,lo)],[Math.max(a,hi),b]].filter(([c,d])=>d-c>.04))}
 for(let [a,b] of intervals){let pos=z=>q.axis==='y'?[u,q.s*(d/2+.17),z]:[q.s*(w/2+.17),u,z];L.t('corrugation',wall,pos(a),pos(b),.026)}}}
 L.t('ridge',roof,[0,-d/2-.3,h+rise+.18],[0,d/2+.3,h+rise+.18],.09);
 if(!wh){L.b('chimney',ic?C.white:wall,w*.22,d*.25,h+rise*.81, .65,.67,2.0);L.b('chimney_cap',trim,w*.22,d*.25,h+rise*.81+1.03,.82,.84,.16);for(let x of [-.15,.15])L.c('chimney_pot',roof,w*.22+x,d*.25,h+rise*.81+1.30,.13,.45)}
 else for(let x of [-w*.23,w*.23]){L.b('roof_vent_base',C.zinc,x,0,h+rise*.60,.95,.95,.5);L.e('roof_vent_cap',C.zinc,x,0,h+rise*.60+.4,.65,.65,.20)}
 return L;
}
function cod(){
 const L=new Model(), back=mat('paint','#77784d'), belly=mat('paint','#c4bd9f'), mid=mat('paint','#938b62'), dark=mat('black','#33372e'), eyes=mat('brass','#b69a56');
 // Body loft along y; head -y. z=0 at lowest belly.
 const st=[[-.36,.018,.026,.115],[-.32,.053,.064,.13],[-.25,.075,.095,.13],[-.12,.081,.115,.12],[.02,.074,.103,.12],[.14,.050,.068,.12],[.25,.024,.035,.12],[.29,.017,.026,.12]];
 const form=loft(st.map(([y,a,b,z])=>[y,ellipse(a,b,z)]))+' | rot(90,0,0) | scale(1,-1,1)';
 const maskA=B(0,0,.207,.3,.85,.10), maskB=B(0,0,.042,.3,.85,.085);
 L.add('body',form+' | cut('+maskA+') | cut('+maskB+')',mid);
 L.add('back',form+' | intersect('+maskA+')',back);
 L.add('belly',form+' | intersect('+maskB+')',belly);
 for(let s of [-1,1]){
 L.e('eye',eyes,s*.051,-.283,.165,.015,.017,.017);L.e('pupil',dark,s*.063,-.283,.165,.006,.011,.011);
 L.add('gill',path([[s*.060,-.244,.190],[s*.076,-.225,.150],[s*.070,-.239,.095]],.003),dark);
 L.add('lateral_line',path(st.slice(1,-1).map(([y,a,b,z])=>[s*a*.97,y,z+.008]),.002),belly);
 for(let i=0;i<36;i++){let t=(i*17%37)/37,y=-.22+t*.40,z=.14+(i*11%13)/13*.049;let a=.078*(1-Math.max(0,y)*2.5);L.e('mottle',dark,s*a*.87,y,z,.002,.003,.002)}
 L.add('pectoral',fin([[-.21,.125],[-.04,.07],[-.11,.12],[-.20,.16]],.012)+' | rot(0,'+s*24+',0) | move'+P(s*.045,0,0),back);
 }
 for(const [a,b,base,ht] of [[-.20,-.065,.216,.085],[-.045,.10,.20,.065],[.12,.23,.17,.043]])L.add('dorsal',fin([[a,base],[a+.028,base+ht*.7],[b-.025,base+ht],[b,base]],.009),back);
 for(const [a,b,z] of [[-.01,.12,.035],[.15,.25,.067]])L.add('anal',fin([[a,z],[a+.03,z-.026],[b-.02,z-.018],[b,z]],.008),belly);
 L.add('r_tail_fin',fin([[.26,.10],[.38,.048],[.40,.059],[.38,.12],[.40,.19],[.37,.20],[.26,.145]],.010),back);
 L.t('chin_barbel',belly,[0,-.34,.081],[0,-.35,.042],.004);
 return L;
}
function cutter(){const L=new Model(); // symbolic blunt, solid museum silhouette; no cutting surfaces or working mechanism.
 L.add('artifact_body','box(0.26,0.70,0.18) | bevel(sharp,0.045) | move(0,0,0.12)',C.steel);
 for(let s of [-1,1])L.add('blunt_arm','box(0.38,0.18,0.18) | bevel(sharp,0.045) | rot(0,0,'+f(s*28)+') | move'+P(s*.25,-.12,.12),C.steel);
 L.add('display_eye',ring(0,.38,.16,.09,.028,'y'),C.steel);return L}
function net(){const L=new Model();const n=24,m=19;
 const pt=(i,j)=>{let a=(i+(j%2)*.5)*2*Math.PI/n,t=j/(m-1),r=1.25*(1-t)**.7+.07;return [r*Math.cos(a),-2+4*t,1.33+r*Math.sin(a)]};
 for(let j=0;j<m-1;j++)for(let i=0;i<n;i++){L.t('mesh',C.rope,pt(i,j),pt(i,j+1),.013);L.t('mesh',C.rope,pt(i,j),pt((i+(j%2?1:-1)+n)%n,j+1),.013)}
 for(let i=0;i<n;i+=2){let [x,y,z]=pt(i,0);L.e('float',C.orange,x,y,z,.10,.13,.10)}
 return L;
}
function crate(){const L=new Model(), w=.90,d=.60;
 for(let i=0;i<5;i++)L.b('floor_plank',C.wood,-.36+i*.18,0,.035,.17,d,.07);
 for(let s of [-1,1]){for(let j=0;j<3;j++){L.b('side_plank',C.wood,s*w/2,0,.11+j*.085,.035,d,.075);L.b('end_plank',C.wood,0,s*d/2,.11+j*.085,w,.035,.075)}for(let t of [-1,1])L.b('corner',C.wood,s*.41,t*.26,.16,.06,.06,.32)}
 const fish=cod();for(let i=0;i<5;i++){for(let line of fish.L){let e=line.indexOf(' = '),m=line.lastIndexOf(' | mat(');L.L.push('catch'+i+'_'+line.slice(0,e)+' = '+line.slice(e+3,m)+' | scale(0.62,0.62,0.62) | rot(0,90,0) | move'+P(-.30+i*.15,0,.29)+' '+line.slice(m));}}return L}
function floats(){const L=new Model();for(let i=0;i<5;i++){let x=(i-2)*.25;L.e('float',i%2?C.white:C.orange,x,0,.12,.11,.11,.12);L.add('float_ring',ring(x,0,.12,.112,.012,'y'),C.rope)}L.t('line',C.rope,[-.63,0,.12],[.63,0,.12],.016);return L}
function bollard(){const L=new Model();L.add('base','box(0.65,0.50,0.08) | bevel(vertical,0.07) | move(0,0,0.04)',C.steel);L.c('stem',C.steel,0,0,.24,.14,.42);L.e('cap',C.steel,0,0,.45,.26,.17,.09);for(let x of [-.23,.23])for(let y of [-.16,.16])L.c('bolt',C.zinc,x,y,.09,.038,.04);return L}
function winch(){const L=new Model();L.b('base',C.steel,0,0,.08,1.5,.8,.16);for(let s of [-1,1]){L.b('housing',C.green,s*.56,0,.40,.25,.62,.64);L.c('r_drum_flange',C.steel,s*.37,0,.52,.32,.08,'x')}L.c('r_drum_core',C.steel,0,0,.52,.23,.7,'x');for(let x of seq(-.30,.30,14))L.add('r_drum_wrap',ring(x,0,.52,.24,.014,'x'),C.rope);L.e('motor_case',C.green,.77,0,.35,.21,.25,.22);return L}
function rope(){const L=new Model();for(let i=0;i<9;i++)L.add('coil',ring(0,0,.025+i*.022,.32-i*.013,.025),C.rope);L.add('loose_end',path([[.2,0,.19],[.4,.12,.05],[.56,.04,.025],[.61,-.14,.025]],.025),C.rope);return L}
function lifeRing(){const L=new Model();L.add('ring',ring(0,0,.09,.30,.09),C.orange);for(let a of [0,Math.PI/2,Math.PI,3*Math.PI/2])L.add('white_band',path(seq(a-.15,a+.15,6).map(t=>[.30*Math.cos(t),.30*Math.sin(t),.09]),.093),C.white);return L}
function radome(){const L=new Model();L.b('concrete_base',C.concrete,0,0,.20,5.6,5.6,.4);L.c('tower',C.concrete,0,0,2.7,2.2,5);L.c('rim',C.zinc,0,0,5.1,2.65,.4);L.b('service_door',C.steel,0,-2.18,1.15,.8,.13,1.9);L.b('door_lintel',C.trim,0,-2.22,2.15,1.0,.16,.12);for(let z of seq(.55,4.8,12))L.t('ladder_rung',C.steel,[2.25,-.22,z],[2.25,.22,z],.03);for(let y of [-.22,.22])L.t('ladder_rail',C.steel,[2.25,y,.3],[2.25,y,5.1],.04);L.e('dome',C.white,0,0,7.4,3.3,3.3,3.3);for(let j=0;j<8;j++){let a=2*Math.PI*j/8;L.add('dome_seam',path(seq(-1.05,1.05,17).map(t=>[3.30*Math.cos(t)*Math.cos(a),3.30*Math.cos(t)*Math.sin(a),7.4+3.30*Math.sin(t)]),.018),C.trim)}return L}
function sub(){
 const L=new Model(), st=[[-44,.12,.15,4],[-41,1.8,2.3,4],[-34,3.6,3.7,4],[-15,3.75,3.8,4],[15,3.75,3.8,4],[30,3.0,2.9,4],[41,.65,.85,4],[44,.15,.20,4]];
 const s=loft(st.map(([y,a,b,z])=>[y,ellipse(a,b,z)]))+' | rot(90,0,0) | scale(1,-1,1)';
 L.add('hull',s,C.dark);L.add('sail','box(2.5,9,4.0) | bevel(vertical,0.9) | move(0,-6,9.0)',C.grey);
 L.b('sail_cap',C.dark,0,-6,11.04,2.5,8.7,.10);
 for(let y of [-8,-5,-2])L.c('mast',C.steel,0,y,12.3,.12,2.7);
 for(let s of [-1,1]){L.add('aft_plane',ex([[0,32],[s*5,35],[s*5,37],[0,39]],3.9,4.15),C.dark);L.add('bow_plane',ex([[0,-30],[s*5,-28],[s*5,-25],[0,-24]],3.8,4.05),C.dark)}
 L.add('rudder',fin([[35,4],[41,8],[44,7],[43,4]],.28),C.dark);
 for(let y of seq(-22,20,12))L.b('deck_vent',C.grey,0,y,7.79,1.35,.45,.08);return L;
}
function plane(){
 const L=new Model(),st=[[-17.5,.06,.08,3.4],[-16.6,.65,.8,3.4],[-14.4,1.55,1.75,3.45],[-10,1.74,1.91,3.45],[4,1.74,1.91,3.45],[10,1.45,1.6,3.5],[14.3,.62,.7,3.5],[17.0,.12,.16,3.5]];
 const body=loft(st.map(([y,a,b,z])=>[y,ellipse(a,b,z)]))+' | rot(90,0,0) | scale(1,-1,1)';const ma=B(0,0,1.9,4,37,1.3), mb=B(0,-14.7,4.55,3.7,1.65,.80);L.add('fuselage',body+' | cut('+ma+') | cut('+mb+')',C.white);
 L.add('belly',body+' | intersect('+ma+')',C.grey);
 L.add('cockpit_glass',body+' | intersect('+mb+')',C.glass);
 for(let s of [-1,1]){
 L.add('wing',ex([[0,-3],[s*7,-2],[s*15,1],[s*15,3],[s*7,4.5],[0,5]],3.02,3.48),C.white);
 L.add('tailplane',ex([[0,11],[s*5.6,13],[s*5.6,15],[0,15]],4.4,4.6),C.grey);
 for(let i=1;i<=2;i++){let x=s*(i===1?4.5:9.3),y=i===1?-1.7:-.2;L.e('nacelle',C.grey,x,y,3.35,.60,2.25,.68);L.e('r_prop'+(s<0?i:i+2)+'_hub',C.dark,x,y-2.1,3.35,.20,.28,.20);
 for(let j=0;j<4;j++){let a=j*Math.PI/2;L.t('r_prop'+(s<0?i:i+2)+'_blade',C.dark,[x+Math.cos(a)*.2,y-2.1,3.35+Math.sin(a)*.2],[x+Math.cos(a)*1.60,y-2.1,3.35+Math.sin(a)*1.60],.10)}}
 for(let y of [-9,-6,-3,0,3,6,9])L.e('window',C.glass,s*1.71,y,3.8,.035,.22,.18);
 }
 L.add('tail',fin([[9,4.5],[13,10],[15.5,10],[15.5,4.5]],.28),C.white);L.t('tail_boom',C.grey,[0,15,3.5],[0,18.3,3.5],.14);
 for(let [x,y] of [[0,-12],[-4.5,1],[4.5,1]]){L.t('r_kaki_strut',C.steel,[x,y,2.7],[x,y,.47],.11);L.c('r_roda_wheel',C.rub,x,y,.45,.45,.30,'x')}
 return L;
}
const models={
 'kapal-penjaga-pantai-islandia':coast,'kapal-fregat-inggris':frigate,'kapal-pukat-inggris':trawler,
 'alat-pemotong-jaring':cutter,'barang-jaring-pukat':net,'ikan-kod':cod,
 'fasad-islandia':()=>house('fasad-islandia'),'gudang-ikan-islandia':()=>house('gudang-ikan-islandia'),'gudang-ikan-inggris':()=>house('gudang-ikan-inggris'),'fasad-inggris-pesisir':()=>house('fasad-inggris-pesisir'),
 'pesawat-patroli-maritim':plane,'menara-radar-kubah':radome,'kapal-selam-soviet':sub,
 'barang-peti-ikan':crate,'barang-pelampung':floats,'barang-bolder':bollard,'barang-winch-kapal':winch,'barang-tali-gulung':rope,'barang-pelampung-ring':lifeRing
};
const keys=process.argv.slice(2);fs.mkdirSync(OUT,{recursive:true});
for(let k of (keys.length?keys:Object.keys(models))){if(!models[k])throw Error('kunci tidak dikenal: '+k);const L=models[k]();fs.writeFileSync(OUT+'/'+k+'.forma','# dibuat oleh tools/forma/kit-codwars.mjs; edit generatornya, bukan file ini\n# P9 / 025; rekonstruksi visual, detail tak terdokumentasi merupakan inferensi.\n'+L.L.join('\n')+'\n');console.log(k,L.L.length+' nodes')}
