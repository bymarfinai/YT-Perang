// Episode 024 — LA 1942, civilian exterior props. Period-inspired, not surveyed replicas.
// Visible references: https://hpla.lacity.org/report/b5ecb729-7f52-4742-a864-86bc95a65fd6
// https://www.lalights.lacity.org/about/history.html ; https://waterandpower.org/museum/Early_Bureau_of_Power_and_Light_Streetlights.html
// Dimensions, colors, rear elevations and fittings inferred. Static ornamental props only.
import fs from 'node:fs';
const OUT = 'assets/forma/src';
fs.mkdirSync(OUT, {recursive:true});
const f = n => String(+n.toFixed(5));
const t = a => '(' + a.map(f).join(',') + ')';
const P = {
  plaster:[.66,.61,.49], brick:[.31,.16,.10], stone:[.50,.46,.38],
  concrete:[.30,.29,.26], siding:[.49,.54,.46], trim:[.20,.25,.20],
  wood:[.27,.16,.09], door:[.20,.12,.07], tiles:[.41,.17,.10],
  shingle:[.16,.19,.20], glass:[.10,.15,.20], iron:[.10,.14,.12],
  zinc:[.32,.34,.32], brass:[.43,.30,.12], paint:[.64,.59,.46],
  skyglass:[.86,.60,.28], black:[.06,.07,.06]
};
class Kit {
  constructor(key,note) {
    this.key=key;
    this.i=0;
    this.lines=['# '+key+' (dibuat oleh tools/forma/kit-sipil-la42.mjs; edit generatornya, bukan file ini)',
      '# '+note,'# Meter; depan -Y; dimensi, warna dan bagian tersembunyi diperkirakan.'];
  }
  add(name,m,shape) {
    this.lines.push(name+'_'+String(++this.i).padStart(4,'0')+' = '+shape+
      ' | mat("'+m+'", color='+t(P[m])+', roughness='+
      (m==='glass'||m==='skyglass'?'.23':'.82')+')');
  }
  box(name,m,x,y,z,w,d,h,rot=[0,0,0]) {
    this.add(name,m,'box'+t([w,d,h])+' | rot'+t(rot)+' | move'+t([x,y,z]));
  }
  cyl(name,m,x,y,z,r,h,axis='z') {
    this.add(name,m,'cyl('+f(r)+','+f(h)+',axis='+axis+',segs=32) | move'+t([x,y,z]));
  }
  ring(name,m,x,y,z,R,r) {
    this.add(name,m,'torus('+f(R)+','+f(r)+',segs=32) | move'+t([x,y,z]));
  }
  rod(name,m,a,b,w) {
    const v=b.map((n,i)=>n-a[i]);
    const l=Math.hypot(...v);
    this.box(name,m,...a.map((n,i)=>(n+b[i])/2),l+w,w,w,
      [0,-Math.atan2(v[2],Math.hypot(v[0],v[1]))*180/Math.PI,Math.atan2(v[1],v[0])*180/Math.PI]);
  }
  face(name,x,y,angle,W,H,ops,wall) {
    const r=angle*Math.PI/180;
    const pos=(u,v,z)=>[x+u*Math.cos(r)-v*Math.sin(r),y+u*Math.sin(r)+v*Math.cos(r),z];
    const b=(n,m,u,v,z,w,d,h)=>this.box(n,m,...pos(u,v,z),w,d,h,[0,0,angle]);
    let s='box'+t([W,.36,H])+' | move(0,.18,'+f(H/2)+')';
    for(const [u,z,w,h] of ops)
      s+=' | cut(box'+t([w,.45,h])+', at=['+t([u,.18,z])+'])';
    this.add(name+'_wall',wall,s+' | rot(0,0,'+angle+') | move'+t([x,y,0]));
    for(const [u,z,w,h,door] of ops) {
      b('recess',door?'door':'glass',u,.29,z,w-.04,.05,h-.04);
      for(const q of [-1,1]) {
        b('jamb','trim',u+q*(w/2-.05),.20,z,.10,.13,h);
        b('rail','trim',u,.20,z+q*(h/2-.05),w,.13,.10);
      }
      b('lintel','stone',u,-.035,z+h/2+.07,w+.18,.13,.13);
      if(door) {
        b('handle','brass',u+w*.3,.22,z-.12,.07,.10,.15);
        b('step','stone',u,-.25,.09,w+.32,.50,.18);
      } else {
        b('sill','stone',u,-.08,z-h/2-.06,w+.2,.28,.11);
        b('muntin','trim',u,.22,z,.065,.08,h-.1);
        b('muntin','trim',u,.22,z,w-.1,.08,.065);
      }
    }
    return b;
  }
  roof(W,D,H,rise,m,axis='y') {
    const span=axis==='y'?W:D;
    const length=axis==='y'?D:W;
    const pts=[[-span/2,0],[span/2,0],[0,rise]];
    this.add('roof_mass',m,'extrude2d(['+pts.map(t).join(',')+'],'+f(-length/2)+','+f(length/2)+') | rot(90,0,0)'+
      (axis==='x'?' | rot(0,0,90)':'')+' | move'+t([0,0,H]));
    const p=(u,v,z)=>axis==='y'?[u,v,z]:[-v,u,z];
    this.rod('ridge_cap',m,p(0,-length/2,H+rise+.04),p(0,length/2,H+rise+.04),.15);
    // Visibly spaced roof courses; geometry follows each pitch.
    for(const q of [-1,1]) for(let j=1;j<9;j++) {
      const u=q*(span/2)*(j/9);
      const z=H+rise*(1-j/9)+.035;
      this.rod('roof_course',m,p(u,-length/2,z),p(u,length/2,z),.075);
    }
    for(const q of [-1,1]) {
      this.rod('gutter','zinc',p(q*span/2,-length/2,H-.02),p(q*span/2,length/2,H-.02),.12);
      this.rod('downpipe','zinc',p(q*span/2,length/2-.15,H),p(q*span/2,length/2-.15,.22),.085);
    }
  }
  save() {fs.writeFileSync(OUT+'/'+this.key+'.forma',this.lines.join('\n')+'\n');}
}
// Spanish Colonial Revival — stucco, red tile gable, arched porch, recessed openings.
{
  const k=new Kit('fasad-rumah-spanish-la42','Spanish Colonial Revival: stucco, red tile roof, arched porch; generic period house.');
  const W=9,D=8,H=3.25;
  k.box('base','concrete',0,0,.12,W,D,.24);
  const front=k.face('front',0,-D/2,0,W,H,[[-2.8,1.65,1.65,1.45],[0,1.18,1.05,2.18,true],[2.65,1.65,1.85,1.45]],'plaster');
  for(const q of [-1,1])
    k.face('side',q*W/2,0,q*90,D,H,[[-2,1.65,1.35,1.35],[1.7,1.65,1.35,1.35]],'plaster');
  k.face('rear',0,D/2,180,W,H,[[-2.7,1.65,1.4,1.3],[.4,1.13,1,2.1,true],[2.7,1.65,1.4,1.3]],'plaster');
  k.roof(W+.7,D+.7,H,1.65,'tiles','x');
  // Entry arch is a cut opening in a solid stucco portal.
  const arch=[[-.83,0],[.83,0],[.83,1.55],...Array.from({length:17},(_,i)=>[.83*Math.cos(i*Math.PI/16),1.55+.83*Math.sin(i*Math.PI/16)])];
  const cut='extrude2d(['+arch.map(t).join(',')+'],-.35,.35) | rot(90,0,0)';
  k.add('arched_portal','plaster','box(2.35,.38,2.85) | move(0,0,1.425) | cut('+cut+') | move(0,-4.85,0)');
  k.box('porch_cover','tiles',0,-4.52,3.05,2.65,1.6,.18);
  for(const q of [-1,1]) {
    front('window_grille','iron',q*2.7,-.11,1.64,1.75,.07,.08);
    for(let j=-3;j<=3;j++) front('grille_bar','iron',q*2.7+j*.22,-.13,1.64,.065,.08,1.35);
  }
  k.box('chimney','plaster',3.25,1.8,4.4,.65,.75,2.15);
  k.box('chimney_cap','stone',3.25,1.8,5.52,.84,.94,.15);
  k.box('rear_awning','tiles',-.4,4.55,2.6,1.85,1.3,.13,[10,0,0]);
  k.box('rear_step','stone',-.4,4.4,.12,1.5,.8,.24);
  k.save();
}
// Craftsman bungalow — broad porch, tapered piers, timber brackets, different roof orientation.
{
  const k=new Kit('fasad-rumah-craftsman-la42','Craftsman-inspired bungalow: broad low gable, timber siding, substantial porch columns; generic.');
  const W=8.8,D=8.6,H=3.05;
  k.box('foundation','brick',0,0,.18,W,D,.36);
  const front=k.face('front',0,-D/2,0,W,H,[[-2.65,1.65,1.85,1.35],[0,1.24,1,2.18,true],[2.65,1.65,1.85,1.35]],'siding');
  for(const q of [-1,1])
    k.face('side',q*W/2,0,q*90,D,H,[[-2.1,1.7,1.45,1.25],[1.9,1.7,1.45,1.25]],'siding');
  k.face('rear',0,D/2,180,W,H,[[-2.5,1.65,1.3,1.2],[.7,1.16,1,2.1,true],[2.8,1.65,1.25,1.2]],'siding');
  k.roof(W+1,D+1,H,1.6,'shingle','y');
  k.box('porch_deck','wood',0,-5.18,.28,6.3,1.9,.22);
  k.box('porch_roof','shingle',0,-5.2,2.92,6.8,2.4,.18,[8,0,0]);
  for(const x of [-2.8,2.8]) {
    k.box('pier_base','brick',x,-5.92,.63,.70,.72,1.05);
    k.box('pier_cap','stone',x,-5.92,1.18,.82,.82,.13);
    k.add('tapered_column','wood','loft([(0,[(-.22,-.22),(.22,-.22),(.22,.22),(-.22,.22)]),(1.55,[(-.13,-.13),(.13,-.13),(.13,.13),(-.13,.13)])]) | move'+t([x,-5.92,1.23]));
    k.rod('porch_brace','wood',[x,-5.92,2.2],[x*.81,-5.92,2.75],.11);
  }
  for(const q of [-1,1]) {
    const x=q*1.75;
    k.box('porch_rail','wood',x,-6.01,.92,1.75,.10,.13);
    for(let j=0;j<7;j++) k.box('porch_baluster','wood',x-.72+j*.24,-6.01,.62,.07,.08,.55);
  }
  for(let j=0;j<3;j++) k.box('entry_stair','stone',0,-6.2-j*.24,.15-j*.04,1.65,.35,.30-j*.08);
  k.box('chimney','brick',-3.35,.5,3.85,.72,.85,2.6);
  k.box('chimney_cap','stone',-3.35,.5,5.19,.88,1.0,.15);
  k.box('rear_service_roof','shingle',-.7,4.8,2.48,2.25,1.5,.16,[10,0,0]);
  k.box('rear_stoop','wood',-.7,4.65,.20,1.65,.85,.4);
  for(const q of [-1,1]) front('decorative_header','wood',q*2.65,-.10,2.46,2.1,.14,.15);
  k.save();
}
// Ornamental single lantern, prewar LA electrolier. Generic, not a measured municipal fixture.
{
  const k=new Kit('barang-lampu-jalan-la42','Prewar ornamental upright electrolier; fluted shaft, stepped foot, lantern and finial.');
  k.cyl('foot','stone',0,0,.09,.32,.18);
  k.cyl('base','iron',0,0,.33,.23,.38);
  for(const [z,r,h] of [[.55,.26,.10],[.70,.18,.16],[1.04,.15,.10],[3.75,.13,.15],[4.03,.19,.13]])
    k.cyl('collar','iron',0,0,z,r,h);
  k.cyl('shaft','iron',0,0,2.35,.105,3.25);
  for(let j=0;j<8;j++) {
    const a=j*Math.PI/4;
    k.rod('flute','iron',[.107*Math.cos(a),.107*Math.sin(a),.83],[.107*Math.cos(a),.107*Math.sin(a),3.82],.035);
  }
  k.cyl('lantern_bottom','brass',0,0,4.14,.20,.12);
  k.cyl('r_lamps_globe','skyglass',0,0,4.39,.17,.40);
  for(let j=0;j<8;j++) {
    const a=j*Math.PI/4;
    k.rod('lantern_cage','iron',[.17*Math.cos(a),.17*Math.sin(a),4.20],[.20*Math.cos(a),.20*Math.sin(a),4.59],.035);
  }
  k.cyl('lantern_top','iron',0,0,4.64,.22,.10);
  k.cyl('finial','brass',0,0,4.77,.07,.16);
  k.save();
}
// Static civil-defense warning siren silhouette; no internal mechanism or working electronics.
{
  const k=new Kit('barang-sirene-kota-la42','Generic period civil warning siren exterior silhouette, nonfunctional.');
  k.box('plinth','concrete',0,0,.12,.70,.70,.24);
  k.cyl('mast','iron',0,0,3.15,.105,6.1);
  k.cyl('base_collar','iron',0,0,.40,.19,.45);
  k.box('cabinet','zinc',0,.16,1.35,.34,.22,.50);
  k.box('cabinet_trim','iron',0,.285,1.35,.26,.035,.41);
  k.box('platform','iron',0,0,6.10,.72,.62,.12);
  k.cyl('housing','paint',0,0,6.43,.32,.58);
  for(let j=0;j<8;j++) {
    const a=j*Math.PI/4;
    k.box('housing_rib','iron',.31*Math.cos(a),.31*Math.sin(a),6.43,.065,.065,.43);
  }
  k.cyl('cap','iron',0,0,6.78,.41,.13);
  k.cyl('top','paint',0,0,6.91,.29,.13);
  k.cyl('horn_rim','iron',0,-.43,6.45,.37,.13,'y');
  k.cyl('horn_face','black',0,-.505,6.45,.29,.025,'y');
  k.cyl('horn_rear','iron',0,.37,6.45,.22,.10,'y');
  for(const q of [-1,1]) k.rod('support','iron',[q*.25,0,6.1],[q*.13,0,5.7],.07);
  k.save();
}

// Twin upright electrolier, inspired by historic UM-1906 streetlights, not an exact casting.
{
  const k=new Kit('barang-lampu-jalan-ganda-la42','Period twin upright electrolier; ornamental branching arms, two lanterns and fluted base.');
  k.cyl('foot','stone',0,0,.09,.36,.18);
  k.cyl('plinth','iron',0,0,.37,.26,.46);
  k.cyl('collar','iron',0,0,.65,.28,.10);
  k.cyl('shaft','iron',0,0,2.39,.11,3.45);
  for(let j=0;j<8;j++) {
    const a=j*Math.PI/4;
    k.rod('flute','iron',[.11*Math.cos(a),.11*Math.sin(a),.76],[.11*Math.cos(a),.11*Math.sin(a),3.97],.045);
  }
  k.cyl('capital','brass',0,0,4.10,.18,.16);
  for(const q of [-1,1]) {
    const pts=[[0,0,3.97],[q*.24,0,4.04],[q*.46,0,4.24],[q*.67,0,4.36],[q*.84,0,4.40]];
    for(let j=1;j<pts.length;j++) k.rod('arm','iron',pts[j-1],pts[j],.105);
    k.rod('ornament','iron',[q*.18,0,4.03],[q*.73,0,4.39],.07);
    k.cyl('lantern_base','brass',q*.84,0,4.45,.22,.13);
    k.cyl('r_lamps_globe','skyglass',q*.84,0,4.70,.17,.40);
    for(let j=0;j<6;j++) {
      const a=j*Math.PI/3;
      k.rod('lantern_frame','iron',[q*.84+.18*Math.cos(a),.18*Math.sin(a),4.53],[q*.84+.18*Math.cos(a),.18*Math.sin(a),4.90],.035);
    }
    k.cyl('lantern_cap','iron',q*.84,0,4.94,.23,.10);
    k.cyl('finial','brass',q*.84,0,5.06,.075,.15);
  }
  k.save();
}
// Generic 1930s/1940s industrial service shed. No specific refinery layout or operating equipment.
{
  const k=new Kit('gedung-gudang-kilang-la42','Period industrial service shed: brick walls, clerestory roof, recessed service doors and exterior ventilators. Generic inferred design.');
  const W=13,D=17,H=5.3;
  k.box('foundation','concrete',0,0,.16,W,D,.32);
  k.face('front',0,-D/2,0,W,H,[[-3.25,2.0,2.9,3.7,true],[1.6,2.0,2.9,3.7,true],[5.1,1.25,1.05,2.3,true],[-3.25,4.45,2.8,.85],[1.6,4.45,2.8,.85]],'brick');
  for(const q of [-1,1]) {
    k.face('side',q*W/2,0,q*90,D,H,[[-5.7,3.2,2.2,1.65],[-1.9,3.2,2.2,1.65],[1.9,3.2,2.2,1.65],[5.7,3.2,2.2,1.65]],'brick');
    for(const y of [-7.9,-3.8,0,3.8,7.9]) k.box('buttress','brick',q*6.65,y,2.55,.36,.55,5.1);
  }
  k.face('rear',0,D/2,180,W,H,[[-4,2.5,2.4,1.8],[0,1.5,1.45,2.7,true],[4,2.5,2.4,1.8]],'brick');
  k.roof(W+.65,D+.65,H,1.6,'shingle','y');
  // The roof monitor is a distinct raised mass with clerestory windows.
  k.box('monitor_body','brick',0,0,7.02,3.4,10.5,1.12);
  k.box('monitor_cap','zinc',0,0,7.66,3.8,10.9,.18);
  for(const q of [-1,1]) for(let j=0;j<6;j++) {
    const y=-4.2+j*1.68;
    k.box('clerestory_frame','trim',q*1.72,y,7.04,.10,1.40,.71);
    k.box('clerestory_glass','glass',q*1.79,y,7.04,.045,1.20,.52);
    k.box('clerestory_muntin','iron',q*1.82,y,7.04,.06,.07,.53);
  }
  k.box('loading_awning','zinc',-.8,-9.4,4.04,8.9,1.75,.15,[7,0,0]);
  for(const x of [-5.0,3.6]) k.rod('awning_brace','iron',[x,-8.48,3.42],[x,-10.1,4.0],.09);
  k.box('rear_service_canopy','zinc',0,9.2,3.2,2.3,1.4,.15,[10,0,0]);
  k.box('rear_step','concrete',0,9.04,.15,2.25,1.05,.30);
  for(const y of [-3,3]) {
    k.cyl('vent_stack','zinc',4.8,y,6.65,.32,1.60);
    k.cyl('vent_cap','iron',4.8,y,7.50,.46,.13);
  }
  k.save();
}
