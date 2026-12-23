// Episode 027: railway and industrial heritage props for historical animation.
// References: https://commons.wikimedia.org/wiki/File:01_046_RAW_Nied_1938.jpg
// https://commons.wikimedia.org/wiki/Category:Flat_railway_wagons_of_Germany
// https://www.thehenryford.org/collections/explore/artifact/136805
// Generic period-inspired reconstructions, dimensions/colors/back views estimated.
// The exhibit silhouette is deliberately stylized and non-functional, not a measured weapon replica.
import fs from 'node:fs';
const OUT='assets/forma/src';
fs.mkdirSync(OUT,{recursive:true});
const f=n=>String(+n.toFixed(5));
const t=a=>'('+a.map(f).join(',')+')';
const pal={
  paint:[.28,.32,.28], iron:[.16,.18,.17], black:[.035,.041,.04],
  zinc:[.42,.44,.43], brass:[.47,.33,.14], chrome:[.55,.55,.53],
  glass:[.085,.13,.15], skyglass:[.75,.56,.32], rubber:[.065,.07,.065],
  concrete:[.45,.43,.39], stone:[.50,.48,.43], brick:[.31,.16,.10],
  plaster:[.66,.63,.56], wood:[.31,.19,.11], planks:[.37,.24,.14],
  trim:[.25,.28,.25], canvas:[.44,.42,.29], shingle:[.19,.20,.19]
};
class Kit {
  constructor(key,note){
    this.key=key;
    this.i=0;
    this.L=['# '+key+' (dibuat oleh tools/forma/kit-perkeretaapian-027.mjs; edit generatornya, bukan file ini)',
      '# '+note,'# Depan -Y, meter kecuali miniatur; dimensi, warna dan bagian tak terlihat perkiraan.'];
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
// Single ordinary railway display segment; visual ground dressing, not a site plan.
{
  const k=new Kit('barang-rel-kereta-klasik','Rel tunggal generik, bantalan kayu, alas batu, sambungan visual; bukan jalur khusus atau rancangan konstruksi.');
  k.box('ballast','stone',0,0,.10,2.8,5.9,.20,[0,0,0],.08);
  for(let j=0;j<10;j++){
    const y=-2.65+j*.59;
    k.box('sleeper','wood',0,y,.25,2.34,.27,.15,[0,0,0],.02);
    for(const x of [-.72,.72])k.box('plate','iron',x,y,.34,.28,.24,.06);
  }
  for(const x of [-.72,.72]){
    k.box('rail_foot','iron',x,0,.39,.18,6,.06);
    k.box('rail_web','iron',x,0,.45,.07,6,.08);
    k.box('rail_head','zinc',x,0,.52,.12,6,.07,[0,0,0],.012);
  }
  k.save();
}
// Generic steam locomotive, exterior model inspired by museum/archival photos.
// Rounded boiler, cab, wheels and chimney are visible motifs; no pressure or drive mechanism.
{
  const k=new Kit('kendaraan-lokomotif-uap-klasik','Lokomotif uap generik era antarperang: boiler bundar, cerobong, kabin, roda besar, lampu dan pijakan. Bukan replika mekanis.');
  k.box('frame','iron',0,0,.87,2.15,8.7,.34,[0,0,0],.05);
  k.cyl('boiler','black',0,-.85,2.48,.98,5.9,'y');
  k.cyl('smokebox','iron',0,-3.94,2.48,1.04,.42,'y');
  k.ring('smokebox_rim','iron',0,-4.18,2.48,.94,.055,'y');
  for(const y of [-2.8,-1.2,.45,1.7])k.ring('boiler_band','iron',0,y,2.48,.98,.04,'y');
  k.cyl('chimney','black',0,-3.12,3.65,.26,.60);
  k.cyl('chimney_cap','iron',0,-3.12,3.99,.34,.14);
  for(const y of [-.85,.52]){
    k.cyl('dome','black',0,y,3.54,.35,.38);
    k.add('dome_cap','black','sphere(.35) | move'+t([0,y,3.68]));
  }
  k.box('cab','black',0,2.85,2.52,2.68,1.85,2.70,[0,0,0],.075);
  k.box('cab_roof','iron',0,2.85,3.94,2.86,2.04,.20,[0,0,0],.07);
  for(const q of [-1,1]){
    k.box('cab_window_frame','trim',q*1.35,2.80,3.12,.08,1.04,.82,[0,0,0],.04);
    k.box('cab_window','glass',q*1.40,2.80,3.12,.025,.85,.65,[0,0,0],.025);
    k.box('running_board','iron',q*1.08,-.70,1.48,.31,5.95,.13);
    for(const y of [-2.40,-.78,.84,2.46]){
      k.cyl('wheel','iron',q*1.02,y,.78,.78,.20,'x',[.18,.085,.055]);
      k.ring('wheel_rim','zinc',q*1.14,y,.78,.69,.07,'x');
      k.cyl('wheel_hub','iron',q*1.18,y,.78,.20,.11,'x');
      for(let j=0;j<8;j++){
        const a=j*Math.PI/4;
        k.rod('wheel_spoke','iron',[q*1.20,y,.78],[q*1.20,y+.60*Math.cos(a),.78+.60*Math.sin(a)],.08);
      }
    }
    k.rod('handrail','iron',[q*1.0,-3.65,2.83],[q*1.0,1.87,2.83],.06);
    for(const y of [-3.4,-1.8,0,1.65])k.rod('rail_support','iron',[q*.92,y,2.83],[q*1.0,y,2.83],.065);
    for(let j=0;j<3;j++)k.box('cab_step','iron',q*1.35,3.47,.45+j*.31,.32,.53,.09);
  }
  k.box('buffer_beam','iron',0,-4.42,.94,2.50,.25,.31,[0,0,0],.04,[.22,.075,.045]);
  k.box('rear_beam','iron',0,4.35,.94,2.5,.25,.31,[0,0,0],.04,[.22,.075,.045]);
  for(const x of [-.85,.85]){
    k.cyl('buffer','iron',x,-4.63,.96,.17,.22,'y');
    k.cyl('buffer_rear','iron',x,4.55,.96,.17,.22,'y');
  }
  k.cyl('lamp_body','iron',0,-4.12,3.37,.24,.25,'y');
  k.cyl('r_lamps_front','skyglass',0,-4.26,3.37,.19,.045,'y');
  k.box('rear_panel','trim',0,3.8,2.49,1.8,.09,1.87);
  for(const x of [-.65,.65])k.box('rear_window','glass',x,3.86,3.1,.55,.035,.62,[0,0,0],.03);
  k.save();
}
// Ordinary empty freight wagon, not a weapon/ammunition carrier.
{
  const k=new Kit('kendaraan-gerbong-datar-klasik','Gerbong barang datar umum: lantai papan, sasis, roda, penahan sisi dan buffer dekoratif.');
  k.box('frame','iron',0,0,.76,2.42,7.9,.31,[0,0,0],.045);
  for(let i=0;i<28;i++)k.box('deck_plank','planks',0,-3.78+i*.28,1.0,2.55,.274,.17);
  for(const q of [-1,1]){
    k.box('side_beam','iron',q*1.18,0,.84,.19,7.95,.29);
    for(const y of [-3.5,-1.75,0,1.75,3.5]){
      k.box('stake_socket','iron',q*1.32,y,1.04,.16,.21,.33);
      k.box('stake','wood',q*1.32,y,1.47,.14,.16,.64);
    }
    for(const y of [-2.60,-1.42,1.42,2.60]){
      k.cyl('wheel','iron',q*.98,y,.44,.44,.19,'x');
      k.ring('rim','zinc',q*1.085,y,.44,.38,.047,'x');
      k.cyl('hub','iron',q*1.12,y,.44,.15,.09,'x');
    }
    for(const y of [-2.02,2.02])k.box('bogie_side','iron',q*.99,y,.65,.23,1.8,.30,[0,0,0],.045);
  }
  for(const q of [-1,1]){
    k.box('end_beam','iron',0,q*4.03,.81,2.52,.18,.28);
    for(const x of [-.86,.86])k.cyl('buffer','iron',x,q*4.20,.83,.15,.20,'y');
    k.box('end_board','wood',0,q*3.92,1.22,2.45,.13,.33);
  }
  k.save();
}
// Period passenger car with rounded fenders, cabin, split windows and chrome trim.
{
  const k=new Kit('kendaraan-sedan-1930','Sedan generik 1930-an: kap membulat, atap kabin melengkung, fender, grille dan bumper; tanpa merek.');
  const body=[.27,.12,.085];
  k.box('underbody','iron',0,0,.48,1.45,4.28,.22,[0,0,0],.045);
  k.box('body','paint',0,.12,.86,1.69,4.35,.82,[0,0,0],.15,body);
  k.box('hood','paint',0,-1.46,1.25,1.32,1.36,.51,[0,0,0],.15,body);
  k.box('cabin','paint',0,.36,1.48,1.48,2.08,.98,[0,0,0],.19,body);
  k.box('roof','paint',0,.43,2.0,1.42,1.83,.20,[0,0,0],.09,body);
  k.box('trunk','paint',0,1.74,1.12,1.51,.98,.54,[0,0,0],.13,body);
  for(const x of [-.33,.33]){
    k.box('windshield_frame','chrome',x,-.73,1.65,.65,.09,.53,[12,0,0],.04);
    k.box('windshield','glass',x,-.79,1.65,.55,.035,.44,[12,0,0],.03);
  }
  k.box('rear_window','glass',0,1.38,1.65,1.02,.05,.40,[-12,0,0],.04);
  k.box('grille','black',0,-2.18,1.17,.94,.09,.59,[0,0,0],.065);
  for(let j=-5;j<=5;j++)k.box('grille_trim','chrome',j*.075,-2.235,1.17,.028,.028,.49);
  for(const q of [-1,1]){
    for(const y of [-1.38,1.40]){
      k.cyl('wheel','rubber',q*.79,y,.35,.35,.22,'x');
      k.cyl('hubcap','chrome',q*.92,y,.35,.19,.065,'x');
      k.add('fender','paint','cyl(.46,.35,axis=x,segs=48) | cut(cyl(.39,.44,axis=x,segs=48)) | cut(box(1,1,1), at=[(0,0,-.5)]) | move'+t([q*.79,y,.35]),body);
    }
    for(const y of [-.22,.85]){
      k.box('window_frame','chrome',q*.75,y,1.68,.065,.87,.53,[0,0,0],.04);
      k.box('side_window','glass',q*.79,y,1.68,.025,.72,.42,[0,0,0],.03);
      k.box('door_panel','paint',q*.85,y,1.02,.025,.91,.62,[0,0,0],.035,body);
      k.box('door_seam','trim',q*.87,y-.45,1.02,.025,.035,.62);
      k.box('handle','chrome',q*.88,y+.29,1.20,.07,.16,.045);
    }
    k.cyl('headlamp','chrome',q*.66,-2.02,1.26,.16,.18,'y');
    k.cyl('r_lamps_front','skyglass',q*.66,-2.13,1.26,.13,.035,'y');
    k.cyl('r_lamps_rear','skyglass',q*.59,2.26,1.04,.065,.04,'y',[.53,.09,.045]);
    k.box('running_board','iron',q*.89,.02,.56,.28,2.02,.11);
  }
  for(const q of [-1,1]){
    k.box('bumper','chrome',0,q*2.33,.67,1.69,.15,.16,[0,0,0],.04);
    for(const x of [-.55,.55])k.box('bumper_mount','iron',x,q*2.18,.67,.12,.35,.12);
  }
  k.save();
}
// Generic period brick workshop with sawtooth-inspired clerestory, recessed openings.
{
  const k=new Kit('gedung-bengkel-kereta-klasik','Bengkel industri generik, bata, pintu besar, clerestory, pilaster dan atap ventilasi. Bukan fasilitas historis tertentu.');
  const W=13,D=20,H=6;
  k.box('base','concrete',0,0,.15,W,D,.30);
  function face(n,x,y,a,w,ops){
    const r=a*Math.PI/180;
    const p=(u,v,z)=>[x+u*Math.cos(r)-v*Math.sin(r),y+u*Math.sin(r)+v*Math.cos(r),z];
    const b=(name,m,u,v,z,ww,dd,hh)=>k.box(name,m,...p(u,v,z),ww,dd,hh,[0,0,a]);
    let s='box'+t([w,.42,H])+' | move(0,.21,3)';
    for(const [u,z,ww,hh] of ops)s+=' | cut(box'+t([ww,.52,hh])+', at=['+t([u,.21,z])+'])';
    k.add(n,'brick',s+' | rot(0,0,'+a+') | move'+t([x,y,0]));
    for(const [u,z,ww,hh,door] of ops){
      b('inset',door?'wood':'glass',u,.31,z,ww-.06,.05,hh-.06);
      for(const q of [-1,1])b('jamb','stone',u+q*(ww/2-.06),.19,z,.12,.14,hh);
      b('lintel','stone',u,-.06,z+hh/2+.10,ww+.23,.23,.20);
      if(door){
        for(let j=1;j<6;j++)b('door_panel','trim',u-ww/2+j*ww/6,.19,z,.07,.09,hh-.16);
        b('handle','iron',u+ww*.32,.18,z-.30,.09,.14,.23);
        b('threshold','stone',u,-.23,.08,ww+.25,.51,.16);
      }else{
        b('sill','stone',u,-.07,z-hh/2-.07,ww+.24,.30,.13);
        b('muntin','trim',u,.19,z,.075,.10,hh);
        b('muntin','trim',u,.19,z,ww,.10,.075);
      }
    }
    b('cornice','stone',0,-.12,5.83,w+.1,.25,.20);
    b('plinth','stone',0,-.05,.23,w,.13,.42);
  }
  face('front',0,-D/2,0,W,[[-3.1,2.1,4.0,3.9,true],[3.6,2.1,3.0,3.9,true],[-3.1,4.92,3.6,.91],[3.6,4.92,2.6,.91]]);
  face('rear',0,D/2,180,W,[[-3.3,3.4,2.1,2.1],[0,1.4,1.55,2.55,true],[3.3,3.4,2.1,2.1]]);
  for(const q of [-1,1]){
    face('side',q*W/2,0,q*90,D,[-7.6,-3.8,0,3.8,7.6].map(y=>[y,3.55,2.4,2.35]));
    for(const y of [-9.4,-5.7,-1.9,1.9,5.7,9.4])k.box('pilaster','brick',q*6.72,y,3,.43,.46,6);
    k.rod('downpipe','zinc',[q*6.83,8.8,.30],[q*6.83,8.8,6.03],.09);
  }
  k.add('gable_roof','shingle','extrude2d([(-6.8,0),(6.8,0),(0,2)],-10.3,10.3) | rot(90,0,0) | move(0,0,6)');
  for(const q of [-1,1])for(let j=1;j<9;j++){
    const u=q*6.8*j/9;
    k.rod('roof_seam','zinc',[u,-10.3,8-2*j/9+.035],[u,10.3,8-2*j/9+.035],.07);
  }
  k.box('monitor','brick',0,0,8.05,3.2,14,1.15);
  k.box('monitor_cap','zinc',0,0,8.72,3.5,14.3,.20);
  for(const q of [-1,1])for(let j=0;j<8;j++){
    const y=-5.95+j*1.7;
    k.box('clerestory_frame','trim',q*1.61,y,8.1,.11,1.37,.73);
    k.box('clerestory_glass','glass',q*1.68,y,8.1,.045,1.20,.55);
    k.box('clerestory_bar','iron',q*1.72,y,8.1,.06,.08,.56);
  }
  k.box('rear_annex','brick',-3.9,10.7,1.45,3.4,1.4,2.9);
  k.box('annex_roof','zinc',-3.9,10.7,2.98,3.7,1.7,.15);
  k.box('annex_door','wood',-3.9,11.43,1.13,1.1,.055,2.10);
  k.cyl('vent_stack','zinc',4.9,5.0,7.1,.34,1.6);
  k.cyl('vent_cap','iron',4.9,5.0,7.94,.46,.14);
  k.save();
}
// Civilian industrial overhead crane display. Generic silhouette, no load or deployment specification.
{
  const k=new Kit('barang-derek-gantri-industri','Gantri bengkel generik: kaki rangka, balok silang, bracing visual, kabin kontrol tertutup. Dekorasi industri, bukan alat fungsional.');
  for(const q of [-1,1]){
    k.box('foot','iron',q*2.9,0,.17,.90,1.75,.34,[0,0,0],.045);
    for(const y of [-.56,.56])k.rod('upright','iron',[q*3.1,y,.33],[q*2.68,y,4.77],.22);
    for(const y of [-.56,.56])k.rod('brace','iron',[q*3.05,y,1.0],[q*2.68,y,4.35],.11);
    for(const z of [1.35,2.60,3.90])k.rod('crossbrace','iron',[q*2.9,-.56,z],[q*2.9,.56,z],.13);
  }
  for(const y of [-.55,.55]){
    k.box('beam','iron',0,y,4.90,6.45,.22,.50);
    k.box('beam_cap','iron',0,y,5.20,6.50,.37,.12);
    for(let j=0;j<7;j++){
      const x=-2.8+j*.8;
      k.rod('web','zinc',[x,y,4.68],[x+.68,y,5.13],.09);
    }
  }
  k.box('deck','iron',0,0,4.62,5.5,1.20,.12);
  k.box('cab','paint',-2.08,-.70,3.99,1.05,.96,.92,[0,0,0],.055);
  k.box('window','glass',-2.08,-1.20,4.11,.74,.04,.52);
  k.box('cab_side_window','glass',-2.63,-.70,4.11,.04,.64,.52);
  for(let j=0;j<13;j++)k.rod('ladder_rung','iron',[2.86,-.36,.44+j*.32],[2.86,.36,.44+j*.32],.06);
  for(const y of [-.36,.36])k.rod('ladder_rail','iron',[2.86,y,.38],[2.86,y,4.65],.07);
  k.save();
}
// Civilian canvas shelter with ridge, visible seams, doorway and guy-line silhouettes.
{
  const k=new Kit('barang-tenda-kanvas-klasik','Tenda pekerja generik, kanvas, bubungan, pintu, jahitan dan tali dekoratif.');
  const W=3.6,D=4.4;
  k.add('body','canvas','extrude2d([(-1.8,0),(1.8,0),(1.8,1.05),(0,2.65),(-1.8,1.05)],-2.2,2.2) | rot(90,0,0)');
  k.box('front_flap','canvas',0,-2.23,.78,1.05,.065,1.56,[0,0,0],.02,[.33,.31,.22]);
  for(const q of [-1,1]){
    k.rod('edge','trim',[q*1.8,-2.22,1.05],[0,-2.22,2.65],.055);
    k.rod('rear_edge','trim',[q*1.8,2.22,1.05],[0,2.22,2.65],.055);
    k.rod('eaves','trim',[q*1.8,-2.2,1.05],[q*1.8,2.2,1.05],.065);
    for(const y of [-1.65,1.65]){
      k.rod('guyline','wood',[q*1.80,y,1.05],[q*2.38,y,.08],.045);
      k.cyl('peg','wood',q*2.38,y,.09,.055,.18);
    }
    k.rod('flap_seam','trim',[q*.55,-2.27,.05],[q*.55,-2.27,1.57],.045);
  }
  k.rod('ridge','trim',[0,-2.24,2.66],[0,2.24,2.66],.075);
  k.box('rear_vent','trim',0,2.23,1.55,.64,.045,.25);
  k.save();
}
// Table clock for the explanatory visual metaphor; dial text/graphics later via hias.
{
  const k=new Kit('perabot-jam-meja-klasik','Jam meja analog generik: lingkaran bezel, muka, penunjuk dan kaki. Tidak ada angka mesh.');
  k.box('base','wood',0,0,.055,.69,.29,.11,[0,0,0],.025);
  k.cyl('case','iron',0,0,.40,.34,.17,'y');
  k.ring('bezel','brass',0,-.095,.40,.30,.035,'y');
  k.cyl('dial','plaster',0,-.11,.40,.285,.025,'y');
  for(let j=0;j<12;j++){
    const a=j*Math.PI/6;
    k.rod('tick','black',[.235*Math.sin(a),-.13,.40+.235*Math.cos(a)],[.267*Math.sin(a),-.13,.40+.267*Math.cos(a)],.018);
  }
  k.rod('r_hour_hand','black',[0,-.145,.40],[.10,-.145,.50],.025);
  k.rod('r_minute_hand','black',[0,-.155,.40],[-.13,-.155,.56],.018);
  k.cyl('center','brass',0,-.17,.40,.025,.045,'y');
  k.ring('handle','brass',0,0,.78,.07,.022,'y');
  k.save();
}
// Intentionally toy-like museum exhibit, solid blocks, no bore, internal parts, ammunition or actual dimensions.
// Arbitrary proportions and tabletop scale; visual metaphor for a massive rail-mounted historical object.
{
  const k=new Kit('barang-miniatur-kereta-meriam','Miniatur pameran stylized nonfungsional: massa panjang di atas alas beroda, bentuk monolit tertutup. Bukan replika teknik.');
  k.box('display_plinth','wood',0,0,.06,1.42,3.20,.12,[0,0,0],.035);
  k.box('display_base','iron',0,.12,.20,1.04,2.72,.20,[0,0,0],.04);
  for(const q of [-1,1])for(const y of [-1.0,-.68,-.36,.36,.68,1.0]){
    k.cyl('decorative_wheel','iron',q*.48,y,.20,.16,.12,'x');
  }
  k.box('exhibit_mass','paint',0,.20,.52,.76,1.75,.48,[0,0,0],.055);
  for(const x of [-.40,.40])k.box('side_silhouette','iron',x,.21,.65,.14,1.45,.55,[0,0,0],.045);
  k.box('top_mass','paint',0,.18,.82,.55,1.06,.28,[0,0,0],.05);
  k.box('closed_sculpture','paint',0,-.62,.92,.23,1.95,.23,[-8,0,0],.05);
  k.box('plaque','brass',0,-1.39,.14,.66,.17,.035);
  k.save();
}

// Generic tender for steam locomotive: enclosed coal silhouette, no functional plumbing.
{
  const k=new Kit('kendaraan-tender-uap-klasik','Tender generik lokomotif uap: bak baja, tepi atas, massa arang dekoratif, roda dan buffer; bukan replika teknis.');
  k.box('frame','iron',0,0,.74,2.4,4.65,.28,[0,0,0],.04);
  k.box('body','black',0,0,1.56,2.45,4.38,1.54,[0,0,0],.075);
  k.box('top_recess','iron',0,-.25,2.36,2.18,3.65,.12);
  for(const q of [-1,1]){
    k.box('side_wall','black',q*1.15,-.25,2.55,.16,3.72,.36);
    k.box('top_edge','iron',q*1.16,-.25,2.74,.22,3.75,.10);
    for(const y of [-1.35,0,1.35]){
      k.cyl('wheel','iron',q*1.04,y,.45,.45,.20,'x');
      k.ring('wheel_rim','zinc',q*1.16,y,.45,.39,.047,'x');
      k.cyl('hub','iron',q*1.18,y,.45,.15,.085,'x');
    }
    for(const y of [-1.6,-.8,0,.8,1.6])k.box('seam','iron',q*1.25,y,1.57,.045,.055,1.36);
    k.box('running_board','iron',q*1.30,.05,.96,.24,4.15,.11);
  }
  k.box('rear_wall','black',0,1.65,2.55,2.45,.17,.36);
  k.box('front_wall','black',0,-2.08,2.55,2.45,.17,.36);
  for(let j=0;j<5;j++)for(let i=0;i<8;i++){
    const x=-.85+j*.42,y=-1.72+i*.42;
    const z=2.44+.05*Math.sin(i*2+j);
    k.box('coal_shape','black',x,y,z,.43,.43,.21,[0,0,(i*17+j*23)%35],.065,[.065,.06,.052]);
  }
  for(const q of [-1,1]){
    k.box('end_beam','iron',0,q*2.40,.76,2.5,.17,.24,[0,0,0],.04,[.22,.075,.045]);
    for(const x of [-.86,.86])k.cyl('buffer','iron',x,q*2.54,.77,.15,.18,'y');
  }
  for(let i=0;i<5;i++)k.box('rear_step','iron',.89,2.28,.85+i*.30,.36,.14,.075);
  k.save();
}
