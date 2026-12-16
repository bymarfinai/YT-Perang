// 024 — period-inspired theatrical props. Exterior geometry only, not functional equipment.
// Photo context: National WWII Museum, California searchlight (1942–44);
// IWM CH15178, RAF display cabinets; period generic service vehicles, tanks and street furniture.
// Sizes, colors, reverse surfaces and fittings are artistic estimates, not measured replicas.
import fs from 'node:fs';
const OUT='assets/forma/src';
fs.mkdirSync(OUT,{recursive:true});
const f=n=>String(+n.toFixed(5));
const t=a=>'('+a.map(f).join(',')+')';
const pal={
  paint:[.28,.32,.26], iron:[.14,.16,.15], black:[.035,.042,.04],
  zinc:[.39,.41,.40], brass:[.43,.31,.13], chrome:[.50,.51,.48],
  glass:[.07,.12,.15], skyglass:[.72,.52,.27], rubber:[.07,.075,.07],
  concrete:[.42,.40,.36], wood:[.29,.18,.10], trim:[.20,.23,.20],
  canvas:[.42,.40,.27], brick:[.31,.16,.10]
};
class Kit {
  constructor(key,note){
    this.key=key;
    this.i=0;
    this.L=['# '+key+' (dibuat oleh tools/forma/kit-prop-la42.mjs; edit generatornya, bukan file ini)',
      '# '+note,'# Meter, depan -Y, bentuk luar prop visual. Ukuran, warna dan bagian tersembunyi perkiraan.'];
  }
  add(n,m,s,c=pal[m]){
    this.L.push(n+'_'+String(++this.i).padStart(4,'0')+' = '+s+' | mat("'+m+'", color='+t(c)+', roughness='+
      (['glass','skyglass','chrome'].includes(m)?'.25':'.83')+')');
  }
  box(n,m,x,y,z,w,d,h,rot=[0,0,0],bevel=0,c){
    this.add(n,m,'box'+t([w,d,h])+(bevel?' | bevel(sharp,'+f(bevel)+')':'')+' | rot'+t(rot)+' | move'+t([x,y,z]),c);
  }
  cyl(n,m,x,y,z,r,h,a='z',c){
    this.add(n,m,'cyl('+f(r)+','+f(h)+',axis='+a+',segs=48) | move'+t([x,y,z]),c);
  }
  rod(n,m,a,b,w){
    const [dx,dy,dz]=b.map((v,i)=>v-a[i]);
    this.box(n,m,...a.map((v,i)=>(v+b[i])/2),Math.hypot(dx,dy,dz)+w,w,w,
      [0,-Math.atan2(dz,Math.hypot(dx,dy))*180/Math.PI,Math.atan2(dy,dx)*180/Math.PI]);
  }
  ring(n,m,x,y,z,r,w,a='z'){
    this.add(n,m,'torus('+f(r)+','+f(w)+',segs=48)'+(a==='y'?' | rot(90,0,0)':a==='x'?' | rot(0,90,0)':'')+' | move'+t([x,y,z]));
  }
  save(){fs.writeFileSync(OUT+'/'+this.key+'.forma',this.L.join('\n')+'\n');}
}
// Decorative cylindrical spotlight on a broad wheeled stand. No optics/electrical mechanism.
{
  const k=new Kit('barang-lampu-sorot-la42','Siluet lampu sorot silinder dengan dudukan dan kaca; inspirasi visual umum foto 1940-an.');
  k.box('base','iron',0,0,.32,1.75,1.55,.28,[0,0,0],.07);
  for(const x of [-.69,.69]) for(const y of [-.58,.58]){
    k.cyl('wheel','rubber',x,y,.20,.20,.15,'x');
    k.cyl('hub','zinc',x+Math.sign(x)*.08,y,.20,.09,.055,'x');
  }
  k.cyl('plinth','iron',0,0,.61,.48,.30);
  k.box('support','paint',0,0,.95,1.25,.50,.68,[0,0,0],.06);
  for(const x of [-.75,.75]){
    k.box('yoke','iron',x,0,1.48,.17,.32,1.08,[0,0,0],.045);
    k.cyl('pivot_cap','brass',x,0,1.68,.19,.12,'x');
  }
  k.cyl('r_head_shell','paint',0,0,1.68,.65,.78,'y');
  k.ring('r_head_rim','iron',0,-.41,1.68,.62,.065,'y');
  k.ring('r_head_rear','iron',0,.41,1.68,.61,.065,'y');
  k.cyl('r_head_lens','black',0,-.43,1.68,.57,.035,'y');
  k.cyl('r_head_back','iron',0,.41,1.68,.56,.09,'y');
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4;
    k.cyl('r_head_fastener','brass',.62*Math.cos(a),-.465,1.68+.62*Math.sin(a),.025,.04,'y');
  }
  k.box('r_head_handle','iron',0,.35,2.39,.35,.10,.085);
  for(const x of [-.14,.14]) k.box('r_head_handle_leg','iron',x,.35,2.32,.06,.10,.15);
  k.save();
}
// Generic enclosed period communications service truck. No actual radar antenna or operating system.
{
  const k=new Kit('kendaraan-radio-la42','Truk servis komunikasi generik: kap depan membulat, kabin, boks tertutup, roda, kisi dekoratif; bukan tipe radar aktual.');
  k.box('frame','iron',0,0,.67,1.36,4.8,.24,[0,0,0],.03);
  k.box('body','paint',0,1.05,1.75,2.08,2.84,2.10,[0,0,0],.10);
  k.box('body_roof','paint',0,1.05,2.86,2.15,2.90,.14,[0,0,0],.045);
  k.box('cab','paint',0,-.92,1.64,1.92,1.43,1.80,[0,0,0],.10);
  k.box('cab_roof','paint',0,-.92,2.59,2.0,1.5,.13,[0,0,0],.045);
  k.box('hood','paint',0,-2.01,1.26,1.40,1.10,.84,[0,0,0],.11);
  k.box('grille_frame','chrome',0,-2.58,1.25,1.18,.11,.78,[0,0,0],.06);
  k.box('grille','black',0,-2.65,1.25,1.02,.04,.65,[0,0,0],.02);
  for(let j=-5;j<=5;j++) k.box('grille_bar','iron',j*.086,-2.69,1.25,.035,.035,.62);
  k.box('bumper','iron',0,-2.78,.66,2.04,.18,.19,[0,0,0],.045);
  k.box('bumper_rear','iron',0,2.56,.66,2.08,.18,.19,[0,0,0],.045);
  for(const x of [-.57,.57]){
    k.box('bumper_bracket','iron',x,-2.54,.66,.15,.49,.15);
    k.box('rear_bracket','iron',x,2.46,.66,.15,.35,.15);
    k.box('headlight_bracket','iron',x*1.40,-2.40,1.24,.12,.23,.31);
  }
  for(const x of [-.45,.45]){
    k.box('windscreen_frame','trim',x,-1.65,2.12,.85,.065,.62,[0,0,0],.04);
    k.box('windscreen','glass',x,-1.69,2.12,.74,.025,.50,[0,0,0],.025);
  }
  for(const q of [-1,1]){
    k.box('cab_door','trim',q*.968,-.92,1.62,.045,1.15,1.43,[0,0,0],.03);
    k.box('cab_window','glass',q*.995,-.93,2.12,.025,.88,.56,[0,0,0],.025);
    k.box('cab_handle','chrome',q*1.02,-.55,1.67,.06,.21,.06);
    k.box('running_board','iron',q*1.02,-.99,.76,.28,1.34,.10);
    k.cyl('headlight_case','iron',q*.80,-2.48,1.47,.17,.20,'y');
    k.cyl('r_lamps_head','skyglass',q*.80,-2.60,1.47,.14,.035,'y');
    k.cyl('r_lamps_tail','skyglass',q*.83,2.49,.96,.065,.04,'y',[.55,.09,.055]);
    for(const y of [-1.83,1.48]){
      k.cyl('wheel','rubber',q*.98,y,.43,.43,.28,'x');
      k.cyl('wheel_hub','iron',q*1.145,y,.43,.25,.075,'x');
      k.cyl('hub_cap','zinc',q*1.19,y,.43,.10,.045,'x');
      k.add('fender','paint','cyl(.53,.39,axis=x,segs=48) | cut(cyl(.46,.48,axis=x,segs=48)) | cut(box(1.1,1.2,1), at=[(0,0,-.5)]) | move'+t([q*.98,y,.43]));
    }
    for(const z of [1.00,2.68]) k.box('body_edge','iron',q*1.055,1.05,z,.065,2.7,.08);
    for(const y of [.30,1.70]){
      k.box('body_window_frame','trim',q*1.057,y,2.20,.065,.91,.64,[0,0,0],.04);
      k.box('body_window','glass',q*1.095,y,2.20,.025,.77,.50,[0,0,0],.025);
    }
  }
  for(const x of [-.49,.49]){
    k.box('rear_door','trim',x,2.49,1.77,.94,.065,1.85,[0,0,0],.035);
    k.box('rear_window','glass',x,2.54,2.23,.63,.025,.50,[0,0,0],.025);
    k.box('rear_handle','chrome',x*.25,2.56,1.65,.08,.06,.20);
    for(const z of [1.03,2.50]) k.box('hinge','iron',x*1.82,2.56,z,.15,.08,.08);
  }
  k.box('rear_step','iron',0,2.74,.68,1.28,.42,.12);
  k.save();
}
// Non-functional radio-era circular display cabinet: glass screen, dials, ventilation as surface details.
{
  const k=new Kit('perabot-konsol-radar-la42','Inspirasi kabinet layar bulat 1940-an (IWM CH15178); panel visual fiktif, tanpa rangkaian/parameter operasi.');
  k.box('base','iron',0,0,.07,.95,.72,.14,[0,0,0],.03);
  k.box('cabinet','paint',0,0,.55,.88,.64,.88,[0,0,0],.045);
  k.box('display_case','paint',0,.035,1.32,.96,.67,.68,[0,0,0],.065);
  k.box('face_panel','black',0,-.31,1.34,.87,.045,.59,[0,0,0],.025);
  k.ring('screen_bezel','chrome',-.15,-.35,1.40,.235,.025,'y');
  k.cyl('r_screen_glass','black',-.15,-.36,1.40,.207,.025,'y',[.035,.11,.07]);
  for(const z of [1.27,1.45]) k.cyl('dial','iron',.27,-.36,z,.06,.07,'y');
  for(const x of [-.31,-.14,.03,.20,.34]) k.cyl('knob','iron',x,-.36,1.09,.035,.065,'y');
  for(const x of [.13,.31]) k.cyl('r_lamps_indicator','skyglass',x,-.35,1.57,.021,.025,'y');
  k.box('lower_door','trim',0,-.327,.54,.73,.045,.72,[0,0,0],.025);
  k.box('handle','chrome',.25,-.36,.57,.06,.05,.15);
  for(const q of [-1,1]){
    for(let j=0;j<6;j++) k.box('vent','black',q*.447,0,.34+j*.055,.025,.35,.022);
    k.box('side_grip','iron',q*.49,.02,1.32,.07,.25,.09);
  }
  for(let j=0;j<8;j++) k.box('rear_vent','black',0,.33,.32+j*.055,.56,.025,.022);
  k.box('back_panel','trim',0,.327,1.32,.72,.04,.47);
  k.save();
}
// Generic industrial tank silhouette (closed ornamental prop). No real-world site or plumbing design.
{
  const k=new Kit('barang-tangki-industri-la42','Tangki industri silinder generik dengan tutup kerucut, pita keliling dan akses visual; tanpa tata letak fasilitas aktual.');
  k.cyl('plinth','concrete',0,0,.14,3.22,.28);
  k.cyl('shell','zinc',0,0,2.53,3.0,4.5);
  k.add('cap','zinc','cone(3.04,.42,.45,segs=64) | move(0,0,4.98)');
  for(const z of [.35,1.78,3.20,4.72]) k.ring('seam','iron',0,0,z,3.01,.045);
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6;
    k.rod('vertical_seam','zinc',[3.003*Math.cos(a),3.003*Math.sin(a),.35],[3.003*Math.cos(a),3.003*Math.sin(a),4.75],.045);
  }
  k.cyl('roof_hatch','iron',0,0,5.28,.44,.16);
  for(const x of [-.24,.24]) k.rod('ladder_side','iron',[x,-3.14,.30],[x,-3.14,4.91],.055);
  for(let i=0;i<14;i++) k.rod('ladder_rung','iron',[-.24,-3.14,.38+i*.32],[.24,-3.14,.38+i*.32],.05);
  k.ring('roof_rail','iron',0,0,5.02,2.91,.035);
  for(let i=0;i<16;i++){
    const a=i*Math.PI/8;
    k.rod('rail_post','iron',[2.91*Math.cos(a),2.91*Math.sin(a),4.74],[2.91*Math.cos(a),2.91*Math.sin(a),5.02],.05);
  }
  k.save();
}
// Utility pole for the residential analogy: no cables/electrical design.
{
  const k=new Kit('barang-tiang-utilitas-la42','Tiang kayu jalan generik 1940-an dengan palang dan insulator hias, tanpa kabel atau sambungan listrik.');
  k.cyl('pole','wood',0,0,3.10,.15,6.20);
  k.box('crossarm','wood',0,0,5.72,1.76,.17,.19,[0,0,0],.025);
  for(const q of [-1,1]){
    k.rod('brace','iron',[0,0,5.05],[q*.68,0,5.68],.065);
    for(const x of [q*.42,q*.74]){
      k.cyl('insulator_foot','iron',x,0,5.87,.04,.13);
      k.cyl('insulator','glass',x,0,6.01,.075,.17);
      k.ring('insulator_rim','glass',x,0,5.98,.072,.026);
      k.ring('insulator_rim','glass',x,0,6.06,.072,.026);
    }
  }
  k.box('service_plate','iron',0,-.16,1.70,.17,.045,.31);
  k.save();
}
// Period press photographer prop: rectangular camera body, bellows, capped lens and tripod.
{
  const k=new Kit('barang-kamera-pers-la42','Kamera pers bellows era 1940-an, terpasang pada tripod, prop visual generik.');
  for(let j=0;j<3;j++){
    const a=Math.PI/2+j*2*Math.PI/3;
    k.rod('tripod_leg','wood',[.62*Math.cos(a),.62*Math.sin(a),.055],[.11*Math.cos(a),.11*Math.sin(a),1.32],.08);
    k.cyl('foot','rubber',.62*Math.cos(a),.62*Math.sin(a),.055,.055,.11);
  }
  k.cyl('tripod_head','iron',0,0,1.34,.13,.13);
  k.box('camera_mount','iron',0,.03,1.43,.20,.18,.14);
  k.box('body','black',0,.06,1.61,.38,.23,.36,[0,0,0],.035);
  k.box('rear_frame','chrome',0,.19,1.61,.33,.035,.31);
  for(let j=0;j<7;j++){
    const w=.34-j*.019;
    k.box('bellows_fold','black',0,-.09-j*.036,1.61,w,.031,w*.90,[0,0,0],.009);
  }
  k.box('lens_board','iron',0,-.34,1.61,.23,.05,.22);
  k.cyl('lens_barrel','chrome',0,-.40,1.61,.087,.11,'y');
  k.cyl('lens_glass','black',0,-.465,1.61,.071,.025,'y');
  k.box('viewfinder','iron',0,.02,1.83,.12,.16,.10);
  k.box('handle','wood',.22,.02,1.61,.09,.19,.22,[0,0,0],.035);
  k.save();
}

// Fictional museum-style artillery silhouette for wide historical shots only.
// Solid capped shape, static display stand; no mechanism, bore, controls or model-specific parts.
{
  const k=new Kit('barang-siluet-meriam-la42','Prop dekoratif siluet artileri generik, solid tertutup, tanpa mekanisme atau spesifikasi senjata nyata.');
  k.box('display_base','iron',0,0,.14,1.65,1.55,.28,[0,0,0],.05);
  for(const q of [-1,1]){
    k.box('stand_foot','iron',q*.78,0,.16,.40,1.36,.25,[0,0,0],.04);
    k.rod('stand_brace','iron',[q*.78,0,.26],[q*.31,0,.85],.18);
  }
  k.cyl('display_pedestal','iron',0,0,.55,.40,.58);
  k.box('display_mass','paint',0,0,.95,.86,1.05,.54,[0,0,0],.09);
  k.box('solid_silhouette','paint',0,-.64,1.35,.25,1.95,.25,[-25,0,0],.045);
  k.box('rear_mass','iron',0,.37,.96,.64,.52,.40,[0,0,0],.05);
  for(const q of [-1,1])
    k.box('side_panel','paint',q*.45,0,1.02,.12,.87,.52,[0,0,0],.035);
  k.save();
}
