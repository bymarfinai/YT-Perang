// Episode 030 Operation Paperclip — asset-only draft, civil-space and generic historical props.
// Sculta 0.4.7. All geometry is decorative; no engineering or operational detail.
import fs from 'node:fs';
function makeModels(){
  const out={};
  const C={white:['paint',[.76,.75,.70]],black:['black',[.045,.048,.052]],gray:['paint',[.32,.34,.35]],iron:['iron',[.18,.19,.20]],chrome:['chrome',[.65,.67,.69]],brass:['brass',[.62,.43,.18]],gold:['brass',[.68,.48,.14]],silver:['paint',[.60,.62,.63]],red:['paint',[.42,.095,.065]],stone:['stone',[.46,.43,.39]],brick:['brick',[.31,.16,.10]],plaster:['plaster',[.64,.59,.50]],concrete:['concrete',[.36,.35,.32]],wood:['oak',[.29,.16,.085]],plank:['planks',[.31,.20,.12]],glass:['glass',[.075,.11,.15]],lamp:['skyglass',[.95,.72,.35]],paper:['paint',[.76,.69,.55]],blue:['paint',[.055,.09,.18]],wax:['paint',[.82,.76,.59]],trim:['trim',[.22,.20,.18]]};
  const f=x=>String(Math.round(x*1e6)/1e6||0);
  const t=a=>'('+a.map(f).join(',')+')';
  const pts=a=>'['+a.map(t).join(',')+']';
  let L=[],i=0;
  function start(key,desc){
    L=['# '+key+' — dibuat oleh tools/forma/kit-paperclip-030.mjs; edit generatornya, bukan file ini.','# '+desc,'# x lebar, y kedalaman, depan -Y, z atas; meter. Dimensi dan sisi tersembunyi perkiraan artistik.']; i=0;
  }
  function end(key){out[key]=L.join('\n')+'\n';}
  function note(s){L.push('# '+s);}
  function part(n,shape,m){
    const [mat,col]=C[m];
    L.push(`${n}_${String(++i).padStart(4,'0')} = ${shape} | mat("${mat}", color=${t(col)}, roughness=${['chrome','glass','brass','gold'].includes(m)?'.32':'.82'}, metallic=${['chrome','iron','brass','gold'].includes(m)?'.55':'0'})`);
  }
  function box(n,m,x,y,z,w,d,h,b=0){part(n,'box'+t([w,d,h])+(b?` | bevel(sharp,${f(b)})`:'')+' | move'+t([x,y,z]),m);}
  function cyl(n,m,x,y,z,r,h,segs=24,axis='z'){part(n,`cyl(${f(r)},${f(h)},axis=${axis},segs=${segs}) | move`+t([x,y,z]),m);}
  function rod(n,m,a,b,w){const d=b.map((v,k)=>v-a[k]),h=Math.hypot(d[0],d[1]),len=Math.hypot(...d),mid=a.map((v,k)=>(v+b[k])/2);
    if(len<1e-7)return;part(n,'box'+t([len+w*.18,w,w])+' | rot'+t([0,-Math.atan2(d[2],h)*180/Math.PI,Math.atan2(d[1],d[0])*180/Math.PI])+' | move'+t(mid),m);
  }
  function ring(n,m,x,y,z,r,w,segs=48){part(n,`torus(${f(r)},${f(w)},segs=${segs}) | move`+t([x,y,z]),m);}
  function diskProfile(r,segs=48){return Array.from({length:segs},(_,i)=>[r*Math.cos(i*2*Math.PI/segs),r*Math.sin(i*2*Math.PI/segs)]);}
  function loft(n,m,zr,segs=48){part(n,'loft(['+zr.map(([z,r])=>`(${f(z)},${pts(diskProfile(r,segs))})`).join(',')+`],segs=${segs})`,m);}
  function arcBand(n,m,r0,r1,a,b,z0,z1){const k=Math.max(3,Math.ceil((b-a)/7.5)),outer=[],inner=[];
    for(let j=0;j<=k;j++){let q=(a+(b-a)*j/k)*Math.PI/180;outer.push([r1*Math.cos(q),r1*Math.sin(q)]);inner.push([r0*Math.cos(q),r0*Math.sin(q)]);}
    part(n,`extrude2d(${pts(outer.concat(inner.reverse()))},z0=${f(z0)},z1=${f(z1)})`,m);
  }
  function panelXZ(n,m,poly,y,d){part(n,`extrude2d(${pts(poly)},z0=${f(-d/2)},z1=${f(d/2)}) | rot(90,0,0) | move`+t([0,y,0]),m);}
  // 1: Civil-space museum-style exterior. Closed silhouette, no propulsion, internal geometry or specifications.
  start('roket-saturnus-pajangan','Referensi Smithsonian Saturn V dan galeri Apollo NASA: siluet putih tinggi, bidang hitam, cincin panel. Benda visual tertutup, bukan gambar teknik.');
  note('Badan pajangan terdiri atas bentuk padat tertutup; proporsi artistik.');
  loft('badan','white',[[0,4.4],[2,4.5],[47,4.5],[50,4.45],[70,4.45],[77,2.8],[88,2.8],[94,1.5],[98,.52],[100,.20]]);
  for(const z of [2.2,8,44,47,50,70,77,88,94]){const r=z<71?4.5:z<89?2.8:z<95?1.45:.52;ring('lis','gray',0,0,z,r,.055);}
  for(const a of [0,90,180,270]){
    arcBand('blok_hitam','black',4.48,4.55,a+4,a+45,5,16);
    arcBand('blok_hitam','black',4.43,4.52,a+4,a+45,45,49);
    arcBand('blok_hitam','black',2.77,2.85,a+4,a+45,79,84);
    for(let j=0;j<5;j++){let q=(a+8+j*6)*Math.PI/180;
      box('rib','gray',4.52*Math.cos(q),4.52*Math.sin(q),45.7,.10,.10,1.8);}
  }
  for(const z of [3.4,42.5,51.5,67.5])for(let a=0;a<360;a+=30){const q=a*Math.PI/180;box('panel','gray',4.49*Math.cos(q),4.49*Math.sin(q),z,.18,.18,.12);}
  end('roket-saturnus-pajangan');
  // 2: Apollo lander exterior, closed cabin, decorative landing pads and ladder.
  start('wahana-modul-bulan','NASA Apollo 11 foto Eagle: badan bersegi, foil emas, kaki melebar, tangga, jendela gelap. Eksterior artistik nonfungsional.');
  cyl('dasar','gold',0,0,1.92,1.95,1.18,8);
  for(let a=0;a<360;a+=45){const q=a*Math.PI/180;const x=1.68*Math.cos(q),y=1.68*Math.sin(q);
    box('panel_foil','gold',x,y,1.9,.39,.39,1.01,.025);
    rod('lipatan','brass',[x*.95,y*.95,1.46],[x,y,2.34],.075);
  }
  // Chamfered cabin and separate sloped-looking fairing panels.
  const cabin=[[-.92,-1.07],[.92,-1.07],[1.33,-.54],[1.33,.66],[.91,1.04],[-.91,1.04],[-1.33,.66],[-1.33,-.54]];
  part('kabin','extrude2d('+pts(cabin)+',z0=2.56,z1=4.04)','silver');
  box('atap','silver',0,.12,4.18,1.82,1.55,.37,.12);
  for(const x of [-1,1]){
    panelXZ('pipi','silver',[[x*.82,2.63],[x*1.23,2.85],[x*1.20,3.75],[x*.91,3.96]].sort((a,b)=>Math.atan2(a[1]-3.2,a[0]-x)<Math.atan2(b[1]-3.2,b[0]-x)?-1:1),-.83,.15);
    box('panel_samping_detail','gray',x*1.35,.06,3.34,.09,.70,.51,.018);
    box('panel_belakang_foil','gold',x*.76,1.04,2.88,.45,.08,.54,.015);
  }
  // Layered, irregular foil plates around the descent-stage exterior.
  for(let a=0;a<360;a+=45){
    const q=a*Math.PI/180, x=1.84*Math.cos(q), y=1.84*Math.sin(q);
    for(let j=0;j<4;j++){
      const dx=(j-1.5)*.31;
      part('foil_detail','box'+t([.30,.065,.70+(j%2)*.18])+' | rot'+t([0,0,a+90])+' | move'+t([x+dx*Math.cos(q+Math.PI/2),y+dx*Math.sin(q+Math.PI/2),1.92+(j%2)*.06]),j%3===0?'brass':'gold');
    }
  }
  for(const x of [-.88,.88]){
    panelXZ('bingkai','gray',[[x-.38,3.36],[x+.38,3.36],[x+.20,4.0],[x-.27,3.93]],-1.085,.09);
    panelXZ('jendela','glass',[[x-.30,3.43],[x+.29,3.43],[x+.15,3.91],[x-.19,3.85]],-1.15,.038);
  }
  box('pintu','gray',0,-1.10,3.08,.54,.08,.64,.02);
  box('panel_belakang','black',0,1.095,3.40,1.35,.10,.84,.035);
  for(const x of [-1.1,1.1]){box('modul_samping','silver',x,0,3.65,.6,1.38,.73,.06);box('panel_samping','gold',x*1.2,.15,2.87,.17,.85,.56,.02);}
  for(let a=45;a<360;a+=90){const q=a*Math.PI/180,co=Math.cos(q),si=Math.sin(q);
    cyl('tapak','silver',co*3.15,si*3.15,.07,.43,.14,24);
    cyl('tapak_cup','gold',co*3.15,si*3.15,.18,.28,.13,20);
    rod('kaki','silver',[co*1.55,si*1.55,1.75],[co*3.15,si*3.15,.20],.16);
    rod('sokong','gold',[co*1.40,si*1.40,2.18],[co*2.55,si*2.55,.76],.12);
  }
  for(const x of [-.21,.21])rod('tangga','silver',[x,-1.19,3.02],[x,-2.45,.47],.075);
  for(let j=0;j<9;j++){const p=j/8;box('anak_tangga','silver',0,-1.19-p*1.26,3.02-p*2.55,.49,.12,.075);}
  rod('antena_pajangan','gray',[.7,.25,4.42],[1.05,.38,4.9],.07);
  cyl('piring_dekorasi','silver',1.05,.38,4.93,.24,.06,24);
  end('wahana-modul-bulan');
  // 3: generic civil space exhibition gantry; not operational support structure.
  start('menara-pameran-angkasa','NASA galeri foto Apollo: menara merah dengan kisi dan platform. Struktur dekoratif generik untuk siluet jauh, tanpa antarmuka peluncuran.');
  box('alas','concrete',0,0,.45,12,12,.9,.08);
  for(const x of [-4.6,4.6])for(const y of [-4.6,4.6])box('tiang','red',x,y,45.45,.55,.55,89);
  for(let z=1.2;z<90;z+=6){
    for(const y of [-4.6,4.6]){rod('horizontal','red',[-4.6,y,z],[4.6,y,z],.38);if(z+6<90){rod('diagonal','red',[-4.6,y,z],[4.6,y,z+6],.25);rod('diagonal','red',[4.6,y,z],[-4.6,y,z+6],.25);}}
    for(const x of [-4.6,4.6]){rod('horizontal','red',[x,-4.6,z],[x,4.6,z],.38);if(z+6<90)rod('diagonal','red',[x,-4.6,z],[x,4.6,z+6],.25);}
  }
  for(const z of [12,30,48,66,84]){
    box('lantai','iron',0,0,z,10.6,10.6,.22);
    for(const x of [-5,5])for(const y of [-5,5])box('pagar','red',x,y,z+.65,.12,.12,1.2);
    for(const y of [-5,5])for(const h of [.5,1.1])rod('pagar','red',[-5,y,z+h],[5,y,z+h],.10);
    for(const x of [-5,5])for(const h of [.5,1.1])rod('pagar','red',[x,-5,z+h],[x,5,z+h],.10);
  }
  box('atap','gray',0,0,90.2,10.2,10.2,.4);
  box('rumah_atas','red',0,0,88.2,4.4,4.0,3.5,.08);
  for(const x of [-3.5,3.5])for(const y of [-3.5,3.5])cyl('r_lamps_lentera','lamp',x,y,90.65,.16,.5,16);
  end('menara-pameran-angkasa');
  // 4: ruined masonry house. Deliberate interrupted wall/open windows, all sides.
  start('fasad-reruntuhan-eropa-1945','LOC dan National WWII Museum: fasad rusak, bukaan kosong, sisa pasangan bata, tumpukan puing. Bangunan generik, bukan lokasi serangan tertentu.');
  box('tapak','stone',0,0,.13,9.8,7.8,.26);
  for(const y of [-3.4,3.4]){
    box('plinth','stone',0,y,.45,9.1,.44,.64);
    for(let j=0;j<5;j++){
      const x=-4+j*2;
      let h=y<0?[6.2,4.3,5.8,3.1,6.6][j]:[4.4,3.4,5.1,4.0,3.2][j];
      box('pilar_bata','brick',x,y,.74+h/2,.82,.47,h);
      for(let k=0;k<Math.floor(h/.34);k++){const z=.90+k*.34;box('bata_muka','brick',x+(k%2?.11:-.11),y+(y<0?-.25:.25),z,.67,.12,.22);}
      if(j<4){const xx=x+1;
        box('ambang','stone',xx,y,1.12,1.15,.52,.20);
        if(j!==2||y>0)box('lintel','stone',xx,y,3.16,1.25,.52,.22);
        if(j%2===0)box('sisa_dinding','plaster',xx,y,.72,1.15,.43,.8);
        if(j===0&&y<0){box('sisa_lantai','brick',xx,y,4.05,1.2,.44,1.4);box('lintel_atas','stone',xx,y,5.56,1.25,.50,.18);}
      }
    }
  }
  for(const x of [-4.35,4.35])for(let j=0;j<4;j++){
    const y=-2.8+j*1.85,h=x<0?[4.2,5.5,3.4,3.0][j]:[5.4,3.3,2.5,4.0][j];
    box('dinding_samping','brick',x,y,.26+h/2,.44,1.12,h);
    for(let k=0;k<Math.floor(h/.38);k++)box('bata_samping','brick',x+(x<0?-.25:.25),y+(k%2?.18:-.18),.43+k*.38,.12,.83,.23);
    if(j<3)box('ambang_samping','stone',x,y+.9,1.2,.53,.7,.18);
  }
  // Remaining masonry is uneven, not a frame of identical pillars.
  for(const y of [-3.4,3.4]){
    for(let j=0;j<4;j++){
      const x=-3+j*2;
      box('dinding_bawah','brick',x,y,.89,1.20,.46,.96);
      if(j===0||j===3){
        box('dinding_atas','brick',x,y,3.73,1.20,.46,.93);
        box('plester_tersisa','plaster',x,y+(y<0?-.247:.247),3.68,1.02,.045,.77);
        for(let k=0;k<5;k++)box('bata_patah','brick',x+(k%2?.19:-.19),y,4.22+k*.20,Math.max(.32,1.08-k*.17),.44,.20);
      }
      if((j===1&&y<0)||(j===2&&y>0)){
        box('sisa_dinding_penuh','brick',x,y,2.08,1.20,.46,1.35);
        for(let k=0;k<5;k++)box('ujung_patah','brick',x-.32+k*.10,y,2.86+k*.17,Math.max(.22,.65-k*.10),.44,.18);
      }
      for(const xx of [x-.57,x+.57])box('kusen_rusak','wood',xx,y+(y<0?-.27:.27),2.05,.09,.10,1.57);
    }
  }
  for(const x of [-4.35,4.35]){
    for(const y of [-1.85,1.85]){box('sisa_sisi','brick',x,y,.95,.44,.73,1.35);box('sisa_sisi_atas','plaster',x,y,2.8,.42,.72,.58);}
  }
  for(let i=0;i<7;i++){const x=-3.8+i*1.2;rod('balok_atap','wood',[x,-3.3,3.8],[x+.25,1.2,2.9+(i%3)*.35],.21);}
  for(let i=0;i<9;i++)box('papan_lantai','plank',-3.6+i*.82,.6,1.72,.69,3.1,.13);
  for(let i=0;i<46;i++){const a=i*2.399,rr=.65+(i%9)*.48,x=Math.cos(a)*rr,y=Math.sin(a)*rr*.67;
    part('puing',`box${t([.25+(i%4)*.10,.24+(i%3)*.12,.17+(i%3)*.07])} | rot(0,0,${f(i*37%180)}) | move${t([x,y,.40+(i%3)*.055])}`,i%3===0?'stone':'brick');}
  end('fasad-reruntuhan-eropa-1945');
  // 5: generic industrial arch module (not a historical floorplan).
  start('terowongan-industri-lengkung','Modul lingkungan generik: lengkung, dinding batu, lantai, lampu kecil. Tidak merekonstruksi tata letak fasilitas persenjataan atau operasi produksi.');
  box('lantai','concrete',0,0,.15,8.7,8,.30);
  for(const x of [-4.1,4.1]){box('dinding','stone',x,0,1.45,.55,8,2.6);for(const y of [-3,-1,1,3])box('pilaster','concrete',x*.96,y,1.5,.65,.35,2.4);}
  for(let j=0;j<18;j++){
    const a=j*Math.PI/18,b=(j+1)*Math.PI/18,poly=[[4*Math.cos(a),2.7+4*Math.sin(a)],[4.45*Math.cos(a),2.7+4.45*Math.sin(a)],[4.45*Math.cos(b),2.7+4.45*Math.sin(b)],[4*Math.cos(b),2.7+4*Math.sin(b)]];
    panelXZ('voussoir','stone',poly,0,8);
    for(const y of [-3.8,-.1,3.8])panelXZ('rusuk','concrete',[[3.84*Math.cos(a),2.7+3.84*Math.sin(a)],[4*Math.cos(a),2.7+4*Math.sin(a)],[4*Math.cos(b),2.7+4*Math.sin(b)],[3.84*Math.cos(b),2.7+3.84*Math.sin(b)]],y,.22);
  }
  for(const y of [-3,0,3]){
    box('gantung','iron',0,y,6.43,.13,.13,.22);
    cyl('kap_lampu','iron',0,y,6.28,.23,.12,20);
    cyl('r_lamps_bohlam','lamp',0,y,6.17,.105,.10,20);
  }
  for(const x of [-2.8,2.8])for(const y of [-3,-1,1,3])box('ubin_lantai','stone',x,y,.31,.92,1.88,.08);
  end('terowongan-industri-lengkung');
  // 6: boarding gangway, local y longitudinal. Flat asset; scene can tilt.
  start('barang-gangway-kapal-klasik','Foto LOC New York wartime gangway. Papan dek, railing dan rangka bawah; ukuran perkiraan, generik.');
  for(let j=0;j<30;j++)box('papan','plank',0,-3.625+j*.25,.20,1.28,.238,.12);
  for(const x of [-.60,.60]){
    box('balok','wood',x,0,.07,.14,7.5,.14);
    for(let j=0;j<=6;j++){const y=-3.5+j*7/6;box('tiang','iron',x,y,.69,.08,.08,.98);}
    for(const z of [.76,1.18])rod('railing','iron',[x,-3.5,z],[x,3.5,z],.065);
  }
  for(const y of [-3,-1,1,3])box('rangka','iron',0,y,.085,1.38,.15,.13);
  for(const y of [-3.68,3.68])box('ambang','iron',0,y,.28,1.40,.16,.06);
  end('barang-gangway-kapal-klasik');
  // 7: tabletop brass balance, pivoted beam and independent pans.
  start('perabot-timbangan-klasik','London Museum brass balance: dua piring bundar dan tiang tengah. Analogi narasi; prop panggung, bukan instrumen ukur terkalibrasi.');
  cyl('alas','wood',0,0,.035,.17,.07,32);
  cyl('alas_lis','brass',0,0,.08,.125,.04,32);
  cyl('tiang','brass',0,0,.39,.024,.60,24);
  for(const z of [.14,.2,.61,.68])ring('lis','brass',0,0,z,.035,.008,24);
  cyl('poros_tengah','iron',0,0,.70,.028,.09,24,'y');
  rod('r_beam_batang','brass',[-.44,0,.70],[.44,0,.70],.025);
  rod('r_beam_penguat','brass',[-.38,0,.70],[0,0,.77],.017);
  rod('r_beam_penguat','brass',[.38,0,.70],[0,0,.77],.017);
  rod('r_beam_jarum','iron',[0,0,.70],[0,0,.88],.012);
  for(let p=0;p<2;p++){const x=p?.44:-.44,n='r_pan'+p+'_';
    cyl(n+'piring','brass',x,0,.24,.155,.022,40);
    ring(n+'bibir','brass',x,0,.257,.145,.010,40);
    for(let j=0;j<3;j++){let a=j*2*Math.PI/3;rod(n+'rantai','iron',[x+.13*Math.cos(a),.13*Math.sin(a),.26],[x,0,.69],.009);}
  }
  end('perabot-timbangan-klasik');
  // 8: memorial candle (small physical prop; flame supplied separately by scene/part).
  start('barang-lilin-peringatan','Lilin dan wadah generik untuk adegan memorial, tidak merekonstruksi artefak tertentu.');
  cyl('alas','brass',0,0,.012,.067,.024,32);
  ring('bibir','brass',0,0,.027,.058,.006,32);
  cyl('lilin','wax',0,0,.117,.039,.188,40);
  cyl('permukaan','wax',0,0,.214,.034,.012,32);
  for(const a of [20,135,248]){let q=a*Math.PI/180;cyl('lelehan','wax',.036*Math.cos(q),.036*Math.sin(q),.181,.006,.052,16);}
  cyl('sumbu','black',0,0,.229,.003,.021,12);
  loft('r_flame_cahaya','lamp',[[.24,.003],[.248,.012],[.267,.010],[.293,.002]],20);
  end('barang-lilin-peringatan');
  // 9: fictional passport-like booklet with blank cover and page edges.
  start('barang-paspor-klasik','Buku perjalanan generik, sampul polos tanpa lambang, identitas, nomor atau teks resmi. Tulisan fiktif dapat ditambahkan reviewer via FORMA_HIAS.');
  box('sampul_bawah','blue',0,0,.0018,.092,.132,.0036,.0008);
  box('blok_kertas','paper',.001,0,.007,.088,.125,.006,.0005);
  box('sampul_atas','blue',0,0,.0122,.092,.132,.0038,.0008);
  box('punggung','blue',-.045,0,.007,.008,.130,.014,.001);
  for(let j=0;j<4;j++)box('garis_kertas','white',.045,0,.005+j*.0013,.001,.123,.00025);
  for(const y of [-.057,.057])box('lis_sampul','trim',0,y,.0144,.072,.0013,.0005);
  for(const x of [-.035,.035])box('lis_sampul','trim',x,0,.0144,.0013,.114,.0005);
  end('barang-paspor-klasik');
  // 10: plain bent-wire clip, generic office item.
  start('barang-klip-kertas','Klip kawat generik; pembesaran kamera diperlukan sesuai adegan analogi.');
  const path=[];
  const wz=.00068;
  const addArc=(x,y,r,a,b)=>{for(let j=0;j<=18;j++){const q=(a+(b-a)*j/18)*Math.PI/180;path.push([x+r*Math.cos(q),y+r*Math.sin(q),wz]);}};
  path.push([-.008,-.007,wz],[-.008,.011,wz]);
  addArc(0,.011,.008,180,0);
  path.push([.008,-.011,wz]);
  addArc(.002,-.011,.006,0,-180);
  path.push([-.004,.008,wz]);
  addArc(0,.008,.004,180,0);
  path.push([.004,-.006,wz]);
  for(let j=0;j+1<path.length;j++){
    const a=path[j],b=path[j+1],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy);
    if(len<1e-6)continue;
    part('kawat','cyl('+f(wz)+','+f(len+.00042)+',axis=x,segs=16) | rot(0,0,'+f(Math.atan2(dy,dx)*180/Math.PI)+') | move'+t([(a[0]+b[0])/2,(a[1]+b[1])/2,wz]),'chrome');
  }
  end('barang-klip-kertas');
  // 11: classic stamp, no text or official seal.
  start('barang-stempel-kayu','Stempel meja generik dengan pegangan kayu dan alas karet polos. Teks diserahkan ke layer hias.');
  box('alas_karet','black',0,0,.004,.074,.040,.008,.001);
  box('alas_kayu','wood',0,0,.014,.078,.044,.012,.002);
  box('pelat','brass',0,0,.022,.065,.036,.004,.001);
  cyl('pangkal','wood',0,0,.032,.013,.016,24);
  loft('pegangan','wood',[[.040,.011],[.055,.011],[.071,.017],[.082,.013],[.088,.006]],24);
  ring('lis','brass',0,0,.036,.012,.002,24);
  end('barang-stempel-kayu');
  return out;
}
const out=makeModels();
fs.mkdirSync('assets/forma/src',{recursive:true});
for(const [key,source] of Object.entries(out)){
  if(process.argv[2] && !process.argv[2].split(',').includes(key))continue;
  fs.writeFileSync('assets/forma/src/'+key+'.forma',source);
  console.log(key,source.split('\n').filter(l=>l.includes(' = ')).length);
}
