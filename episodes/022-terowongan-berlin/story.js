// STANDAR 001 + 819: semua tokoh 3D (versi C), termasuk Opa
// 022 — Operation Gold: the Berlin tunnel the Soviets knew about from day one (1954–1956).
//@@SET
window.HOST3D=true;   // Opa 3D (STANDAR 819) — harus DI DALAM //@@SET, baris di luar bagian dibuang saat build
window.OPA_KELUAR=true;   // penutup: setelah narasi selesai Opa berjalan keluar frame (bukan hilang)
window.GERAK_CC=true;   // gerak tokoh CozyClay (assets/gerak, tools/cozyclay): jalan, diam, transisi gestur, aksi — harus DI DALAM //@@SET
CINE={light:{sun:1.6,hemi:.5,fill:.85,el:[10,22],exp:1.1},bloom:{amt:.45,th:1},grade:{split:.5,warm:.5,grain:.05,ca:.003,con:.3},softFx:true,fog:{k:1.6,cool:.4},flash:'#ffe2b0',noHookFlash:true};
ENVOPT={particles:'dust',birds:3,wind:1,indoor:[[-40,0,9],[40,0,9],[-40,-40,9]],clouds:false};
TOWN.forEach(o=>o.visible=false);
const BLN=V(0,0,-110),AN=V(0,0,12);   /* BLN = Berlin 1954 (kota terbelah), AN = rumah boneka analogi */
makeGround({kind:'grass',amp:.8,hill:16,pads:[[0,0,24],[-40,0,12],[40,0,12],[-40,-40,12],[BLN.x,BLN.z,66],[100,-8,16],[64,-14,26]],tufts:900,rocks:30,seed:22});
const boxPts=(...os)=>{const b=new THREE.Box3();os.forEach(o=>{o.updateMatrixWorld(true);b.expandByObject(o)});const o=[];for(const x of [b.min.x,b.max.x])for(const y of [b.min.y,b.max.y])for(const z of [b.min.z,b.max.z])o.push(V(x,y,z));return o};
const rectPts=(x0,x1,y0,y1,z0,z1)=>{const o=[];for(const x of [x0,x1])for(const y of [y0,y1])for(const z of [z0,z1])o.push(V(x,y,z));return o};
const STD=(c,r=.85,e)=>new THREE.MeshStandardMaterial({color:c,roughness:r,...(e?{emissive:e}:{})});

// ---- BERLIN 1954: satu kota, garis sektor di tengah (belum ada Tembok: pagar kawat, menara jaga, palang) ----
const berlin=new THREE.Group();berlin.position.copy(BLN);scene.add(berlin);
const border=new THREE.Group();berlin.add(border);
{const road=(w,l,x,z)=>{const m=mesh(new THREE.PlaneGeometry(w,l).rotateX(-Math.PI/2),M(rep(TX.road,w/10,l/10),'#626266'),false,true);m.position.set(x,.05,z);berlin.add(m)};
 road(130,9,0,0);road(9,130,-34,0);road(9,130,34,0);
 [[-36,-4.6],[4.6,36]].forEach(([a,b])=>{const m=mesh(new THREE.PlaneGeometry(7,b-a+30).rotateX(-Math.PI/2),M(rep(TX.sand,2,12),'#cdb88e'),false,true);m.position.set(0,.07,a<0?-20-33:20+33);border.add(m)});   /* jalur sektor berpasir */
 {const m=mesh(new THREE.PlaneGeometry(9,130).rotateX(-Math.PI/2),M(rep(TX.sand,2,14),'#e8d6a4'),false,true);m.position.set(0,.065,0);border.add(m)}
 const tint=(g,c)=>g.traverse(o=>{if(o.isMesh&&o.material&&o.material.color){o.material=o.material.clone();o.material.color.multiply(new THREE.Color(c))}});
 const E='#8c949c',Wc='#fff1dc';
 for(const sx of [-1,1])for(const xc of [14,54])for(const [zc,ry] of [[-10.5,0],[10.5,Math.PI],[-32,0],[32,Math.PI]]){const b=PK.classicBuilding({w:16});b.position.set(sx*xc,0,zc);b.rotation.y=ry;tint(b,sx>0?E:Wc);berlin.add(b)}
 for(let i=0;i<14;i++){const sx=i%2?1:-1,h=PK.suburbHouse({color:sx>0?'#b9b6ae':'#e7d9b8',roof:sx>0?'#4a4c50':'#7a3a2a'});h.position.set(sx*(10+(i*13)%46),0,(i<7?-1:1)*(50+(i*7)%14));h.rotation.y=(i%3)*.4;berlin.add(h)}
 for(let x=-60;x<=60;x+=12){if(Math.abs(x)<6)continue;[-5.3,5.3].forEach(z=>{const l=PK.streetLamp(4.2);l.position.set(x,0,z);berlin.add(l)})}
 [[-34.5,-5],[5,64]].forEach(([a,b])=>{});
 for(const [z0,z1] of [[-64,-5],[5,64]]){const f=PK.barbedFence(z1-z0);f.rotation.y=Math.PI/2;f.position.set(0,0,(z0+z1)/2);border.add(f)}
 [[5,-16],[5,24]].forEach(([x,z])=>{const w=PK.watchtower({h:6});w.position.set(x,0,z);border.add(w)});
 {const pole=new THREE.Group(),red=STD('#c0302f',.6),wht=STD('#f2efe6',.6);for(let i=0;i<8;i++)pole.add(mesh(new THREE.BoxGeometry(.16,.16,1).translate(0,1.05,-3.5+i),i%2?wht:red));pole.add(mesh(new THREE.BoxGeometry(.4,1.2,.4).translate(0,.6,-4.2),STD('#5a5a5e')));pole.position.set(2.2,0,0);border.add(pole)}
 {const hut=mesh(new THREE.BoxGeometry(2.2,2.4,2.2),STD('#e8e2d2'));hut.position.set(-5,1.2,6.6);berlin.add(hut);const rf=mesh(new THREE.BoxGeometry(2.6,.2,2.6),STD('#4a4440'));rf.position.set(-5,2.5,6.6);berlin.add(rf)}}
const bSedan=PK.sedan30s();bSedan.position.set(-24,0,-2);berlin.add(bSedan);
const bTruck=PK.truck30s();bTruck.rotation.y=Math.PI;bTruck.position.set(18,0,2);berlin.add(bTruck);

// ---- POTONGAN TANAH (UY=-120): lapisan tanah berlekuk, Barat (gudang+radome) | perbatasan | Timur (jalan, truk, kabel) ----
const UY=-120,UD=V(0,UY,0),CUT=new THREE.Group();CUT.position.copy(UD);scene.add(CUT);
const CABY=-1.6,TUBY=-3.2,X0=-22,X1=22;   /* lokal CUT: muka potongan di z=0, permukaan y=0 */
{const slab=mesh(new THREE.BoxGeometry(90,40,10),STD('#5a4230',.95));slab.position.set(0,-20,-5.05);slab.userData.noclip=1;CUT.add(slab);
 const wav=(y,a,s)=>x=>y+Math.sin(x*.19+s)*a+Math.sin(x*.53+s*2.3)*a*.45;
 const ed=[()=>0,wav(-.6,.1,1),wav(-1.0,.15,2),wav(-4.7,.3,3),wav(-7.4,.4,4),wav(-12,.6,5),()=>-40];
 const col=['#2a1d12','#6b4a2c','#c49a5a','#8a5a3a','#6a5c4e','#3f342a'];
 col.forEach((c,i)=>{const sh=new THREE.Shape(),N=72,f=ed[i],g=ed[i+1];sh.moveTo(-45,f(-45));for(let k=1;k<=N;k++){const x=-45+k*90/N;sh.lineTo(x,f(x))}for(let k=N;k>=0;k--){const x=-45+k*90/N;sh.lineTo(x,g(x))}
   const m=mesh(new THREE.ShapeGeometry(sh),new THREE.MeshStandardMaterial({map:rep(TX.sand,.18,.18),color:c,roughness:.95}),false,true);m.position.z=.02;m.userData.noclip=1;CUT.add(m)});
 const rk=[];for(let i=0;i<70;i++){const x=-44+((i*37.7)%88),y=-.6-((i*13.3)%11);if(y<-1.9&&y>-4.6&&x>-24&&x<25)continue;rk.push(new THREE.DodecahedronGeometry(.12+((i*7)%5)*.05,0).translate(x,y,.06))}
 {const m=mesh(mergeGeos(rk),STD('#8a8478',.9),false,false);m.userData.noclip=1;CUT.add(m)}
 const top=mesh(new THREE.BoxGeometry(90,.3,10),new THREE.MeshStandardMaterial({map:rep(TX.grass,14,2),color:'#6a8a4a'}));top.position.set(0,.15,-5);top.userData.noclip=1;CUT.add(top);
 const rd=mesh(new THREE.BoxGeometry(14,.34,10),new THREE.MeshStandardMaterial({map:rep(TX.road,4,2),color:'#58585c'}));rd.position.set(22,.17,-5);rd.userData.noclip=1;CUT.add(rd)}
const dioL=new THREE.PointLight('#fff2d8',300,90,1.1);dioL.position.set(-6,UY+3,20);scene.add(dioL);{const dk=new THREE.PointLight('#ffd49a',300,80,1.2);dk.position.set(18,UY+6,14);scene.add(dk)}
const whD=PK.hangar({w:10,l:8,h:4});whD.scale.setScalar(.8);whD.position.set(X0,.3,-5);CUT.add(whD);
const domeD=PK.radome();domeD.scale.setScalar(.35);domeD.position.set(-14.5,.3,-3.5);CUT.add(domeD);
const fenceD=PK.barbedFence(10);fenceD.rotation.y=Math.PI/2;fenceD.position.set(8,.3,-5);CUT.add(fenceD);
const towerD=PK.watchtower({h:5});towerD.scale.setScalar(.6);towerD.position.set(11.5,.3,-7);CUT.add(towerD);
const truckD=PK.truck30s();truckD.scale.setScalar(.8);truckD.rotation.y=-Math.PI/2;truckD.position.set(22,.34,-6.5);CUT.add(truckD);
const cableM=new THREE.MeshStandardMaterial({color:'#262626',emissive:'#000000',roughness:.45,metalness:.2});
const cablesD=new THREE.Group();CUT.add(cablesD);
cablesD.add(mesh(mergeGeos([-1.4,0,1.4].map(dx=>new THREE.CylinderGeometry(.42,.42,10.8,16).rotateX(Math.PI/2).translate(22+dx,CABY,-4.6))),cableM));
cablesD.add(mesh(mergeGeos([-1.4,0,1.4].map(dx=>new THREE.TorusGeometry(.42,.06,6,18).translate(22+dx,CABY,.8))),STD('#9a8a6a',.5),false,false));
cablesD.add(mesh(mergeGeos([-1.4,0,1.4].map(dx=>new THREE.CircleGeometry(.36,16).translate(22+dx,CABY,.81))),STD('#b07a3a',.5,'#3a2208'),false,false));   /* ujung kabel: inti tembaga */
cablesD.add(mesh(new THREE.BoxGeometry(4.6,1.5,.03).translate(22,CABY,.04),STD('#4a3626',.95),false,false));   /* parit kabel */
// tunnel strip on the cut face (dark hollow, liner, ribs, lamps); grows from the shaft at X0 to X1
const tubeG=new THREE.Group();tubeG.position.set(X0,TUBY,.05);CUT.add(tubeG);
{const dark=STD('#241e1a',.9,'#120c08'),liner=STD('#8c8a84',.6);tubeG.add(mesh(new THREE.BoxGeometry(44,1.9,.04).translate(22,0,0),dark,false,false));[-1,1].forEach(k=>tubeG.add(mesh(new THREE.BoxGeometry(44,.14,.07).translate(22,k*.95,0),liner,false,false)))}
const ribs=[...Array(48)].map((_,i)=>{const m=mesh(new THREE.BoxGeometry(.07,1.9,.07),STD('#6e6c66',.6),false,false);m.position.set(X0+.45+i*.9,TUBY,.08);CUT.add(m);return m});
const lampsD=[...Array(11)].map((_,i)=>{const m=mesh(new THREE.SphereGeometry(.1,8,6),new THREE.MeshBasicMaterial({color:'#ffd98a',toneMapped:false}),false,false);m.position.set(X0+2+i*4,TUBY+.62,.1);CUT.add(m);return m});
const head=mesh(new THREE.BoxGeometry(.32,2.05,.14),STD('#c9a24a',.5),false,false);head.position.set(X0,TUBY,.09);CUT.add(head);   /* perisai gali di ujung terowongan */
const shaftG=new THREE.Group();shaftG.position.set(X0,0,.05);CUT.add(shaftG);
{const dark=STD('#241e1a',.9,'#120c08'),liner=STD('#8c8a84',.6);const H=-TUBY+.95;shaftG.add(mesh(new THREE.BoxGeometry(1.9,H,.04).translate(0,-H/2+.3,0),dark,false,false));[-1,1].forEach(k=>shaftG.add(mesh(new THREE.BoxGeometry(.14,H,.07).translate(k*.95,-H/2+.3,0),liner,false,false)))}
const chamberD=mesh(new THREE.BoxGeometry(1.6,1.1,.04),STD('#241e1a',.9,'#120c08'),false,false);chamberD.position.set(X1,TUBY+.95+.5,.05);CUT.add(chamberD);   /* ruang sadap naik ke kabel */

// ---- tunnel interior (TY=-200): wider liner (1.3×) so 3D figures stand upright; tap rig at the far end ----
const TY=-200;const tun=PK.tunnel({len:40});tun.scale.setScalar(1.3);tun.position.set(0,TY,0);scene.add(tun);tun.children.forEach(m=>{if(m.isMesh&&m.material&&m.material.color&&m.material.color.getHexString()==='1c1c1c')m.material=new THREE.MeshBasicMaterial({color:'#24201c'})});   /* kabel langit-langit tetap gelap (dulu tampak seperti berkas cahaya) */const TF=TY+.42;   /* lantai papan */
const tap=PK.cableTap();tap.position.set(23,TF-.3,0);scene.add(tap);
{const tl=new THREE.PointLight('#ffe8c0',26,8,1.4);tl.position.set(20.6,TY+1.6,.4);scene.add(tl)}
const tunL=new THREE.PointLight('#ffe2a8',34,22,1.3);tunL.position.set(16,TY+1.9,0);scene.add(tunL);const tunL2=new THREE.PointLight('#ffe2a8',22,20,1.3);tunL2.position.set(2,TY+1.9,0);scene.add(tunL2);
const recT=PK.reelRecorder();recT.scale.setScalar(.8);recT.position.set(17.8,TF+.36,-.68);recT.rotation.y=Math.PI/2;scene.add(recT);
const crateT=PK.ammoCrate();crateT.scale.setScalar(.8);crateT.position.set(17.8,TF,-.68);scene.add(crateT);

// ---- West: radar-station cover warehouse (surface, x=60) + East street (x=100) ----
const WH=V(60,0,-20);const wh=PK.hangar({w:24,l:20,h:8});wh.position.copy(WH);scene.add(wh);const dome=PK.radome();dome.position.set(WH.x+8,0,WH.z+14);scene.add(dome);
const fence=PK.barbedFence(40);fence.rotation.y=Math.PI/2;fence.position.set(80,0,-10);scene.add(fence);
const sacks=[];for(let i=0;i<54;i++){const r=Math.floor(i/18),c=i%18;sacks.push(new THREE.SphereGeometry(.42,8,6).scale(1.15,.55,.8).translate(WH.x-7+c*.82+(r%2)*.4,.24+r*.42,WH.z-8+(c%3)*.6))}
const sackM=mesh(mergeGeos(sacks),new THREE.MeshStandardMaterial({color:'#b09a72',roughness:.95}));scene.add(sackM);   /* tanah galian dikarungi, ditumpuk di dalam gudang */
const hatch=mesh(new THREE.BoxGeometry(1.8,.06,1.8),STD('#14100c'),false,false);hatch.position.set(WH.x-4,.03,WH.z+3);hatch.userData.noclip=1;scene.add(hatch);   /* lubang tangga (rata lantai) */
const hatchRim=mesh(new THREE.BoxGeometry(2.2,.14,2.2).translate(0,.07,0),STD('#6a6a64'),false,true);hatchRim.position.set(WH.x-4,0,WH.z+3);hatchRim.scale.set(1,1,1);hatchRim.userData.noclip=1;scene.add(hatchRim);
const ES=V(100,0,-10);{const rd=mesh(new THREE.PlaneGeometry(14,80).rotateX(-Math.PI/2),M(rep(TX.road,3,16),'#55575a'),false,true);rd.position.set(ES.x,.05,ES.z);scene.add(rd)}
const pit=mesh(new THREE.CylinderGeometry(1.6,1.6,.2,18),STD('#2a1e16'),false,false);pit.position.set(ES.x,.06,ES.z+4);pit.userData.noclip=1;scene.add(pit);   /* lubang galian (rata tanah) */
const pitHeap=mesh(new THREE.SphereGeometry(1.4,10,6).scale(1.3,.45,1),STD('#5a4430',.95));pitHeap.position.set(ES.x+3.2,0,ES.z+2.2);pitHeap.userData.noclip=1;scene.add(pitHeap);
const elamps=[0,1].map(i=>{const l=PK.searchlight();l.position.set(ES.x-7+i*14,0,ES.z-8);l.rotation.y=i?-2.2:-.9;l.userData.head.rotation.z=-.5;l.userData.beam.scale.set(1,8,1);scene.add(l);return l});
{const whl=new THREE.PointLight('#ffe2b0',120,26,1.2);whl.position.set(WH.x-2,6,WH.z+1);scene.add(whl)}
// ---- offices: RM (London, planning), RC (Berlin, recording), SO (Soviet office) ----
const RM=V(-40,0,0);makeRoom({pos:RM,w:12,d:10,h:4.2,wall:'#c8c2b0',wains:'#4a3e34',floor:'#5e4a3a',kit:'mr-022-0'});
const tbl=new THREE.Group();tbl.add(mesh(new THREE.BoxGeometry(4,.1,2).translate(0,.85,0),STD('#4a3426')));[[-1.8,-.8],[1.8,-.8],[-1.8,.8],[1.8,.8]].forEach(([x,z])=>tbl.add(mesh(new THREE.BoxGeometry(.1,.85,.1).translate(x,.42,z),STD('#3a2a1e'))));tbl.position.set(RM.x,0,RM.z-1.5);scene.add(tbl);
const map=cardMesh(700,420,1.8,(g,s)=>{g.fillStyle='#e9e0c8';g.fillRect(0,0,700,420);g.strokeStyle='#8a7a5a';g.lineWidth=2;for(let i=0;i<14;i++){g.beginPath();g.moveTo(i*50,0);g.lineTo(i*50+30,420);g.stroke()}g.strokeStyle='#c0302f';g.lineWidth=8;g.setLineDash([18,12]);g.beginPath();g.moveTo(380,0);g.lineTo(360,420);g.stroke();g.setLineDash([]);
  g.fillStyle='#1b1519';g.font='900 34px Poppins, Arial';g.fillText('BARAT',120,60);g.fillText('TIMUR',520,60);g.strokeStyle='#2c5aa0';g.lineWidth=10;g.beginPath();g.moveTo(150,260);g.lineTo(150+(s.k||0)*330,260);g.stroke();g.fillStyle='#2a2a2a';g.fillRect(470,180,26,160)});
map.visible=false;scene.add(map);
const RC=V(-40,0,-40);makeRoom({pos:RC,w:12,d:10,h:4.2,wall:'#b9b8a6',wains:'#3e3a30',floor:'#4e4438'});
const recDesk=mesh(new THREE.BoxGeometry(7.2,.9,.9),STD('#5a5a52'));recDesk.position.set(RC.x-2.2,.45,RC.z-4.1);scene.add(recDesk);
const recs=[0,1,2,3,4].map(i=>{const r=PK.reelRecorder();r.position.set(RC.x-5+i*1.4,.9,RC.z-4.1);scene.add(r);return r});
const tdesk=PK.desk({wood:'#4a3426'});tdesk.position.set(RC.x+3,0,RC.z-2.2);scene.add(tdesk);
const papers=mesh(mergeGeos([0,1,2,3,4,5].map(i=>new THREE.BoxGeometry(.3,.05+(i%3)*.06,.4).translate(-.6+i*.24,.8+(.05+(i%3)*.06)/2,-.1+(i%2)*.12))),STD('#f2ede0',.9));papers.position.set(RC.x+3,0,RC.z-2.2);scene.add(papers);
const SO=V(40,0,0);makeRoom({pos:SO,w:12,d:10,h:4.2,wall:'#b8b49a',wains:'#3e3a2a',floor:'#5a4a38',kit:'mr-022-1'});const sdesk=PK.desk({wood:'#3a2a1e'});sdesk.scale.setScalar(1.3);sdesk.position.set(SO.x,0,SO.z-1.6);scene.add(sdesk);
const swb=new THREE.Group();{swb.add(mesh(new THREE.BoxGeometry(1.6,.8,.7).translate(0,.4,0),STD('#4a3a2a')));swb.add(mesh(new THREE.BoxGeometry(1.4,.9,.35).translate(0,1.25,-.15),STD('#3a3a34',.6)));
  swb.add(mesh(mergeGeos([...Array(24)].map((_,i)=>new THREE.CylinderGeometry(.03,.03,.04,6).rotateX(Math.PI/2).translate(-.55+(i%8)*.16,1.0+Math.floor(i/8)*.22,.03))),STD('#d8c89a',.4)))}
swb.position.set(SO.x-3.4,0,SO.z-3.9);scene.add(swb);   /* papan sambung telepon militer */
// ---- people (3D, STANDAR 819) ----
const blake=char3D('officer',1.84);scene.add(blake);const cia=[char3D('suit',1.85),char3D('scholar',1.8),char3D('engineer',1.82)];cia.forEach(c=>scene.add(c));
const tech=char3D('tech',1.82);scene.add(tech);const trans=[char3D('tech',1.8),char3D('scholar',1.78)];trans.forEach(c=>scene.add(c));
const sov=char3D('soviet',1.86);scene.add(sov);const sig=[char3D('soviet',1.8),char3D('nva',1.8)];sig.forEach(c=>scene.add(c));
const digs=[char3D('soviet',1.8),char3D('nva',1.8)];digs.forEach(c=>scene.add(c));
const press=[char3D('photog',1.8),char3D('reporter',1.8)];press.forEach(c=>scene.add(c));const wk=[char3D('worker',1.8),char3D('gi',1.82)];wk.forEach(c=>scene.add(c));
const peeper=char3D('suit',1.8),neigh=char3D('soviet',1.8);scene.add(peeper,neigh);
const kBlake=kursiKlip(blake,'#4a3426'),kTr=trans.map(c=>kursiKlip(c,'#3e3428'));scene.add(kBlake,...kTr);tdesk.scale.y=.84;tdesk.userData.lamp.position.x=.66;   /* kursi untuk klip duduk (Blake di rapat, penerjemah mengetik); meja penerjemah setinggi tangan duduk-ketik */
const ALL=[blake,...cia,tech,...trans,sov,...sig,...digs,...press,...wk,peeper,neigh];
// held props (positioned from handPos every frame)
const folder=new THREE.Group();folder.name='held-folder';folder.add(mesh(new THREE.BoxGeometry(.32,.42,.03),STD('#a8322c',.7)));folder.add(mesh(new THREE.BoxGeometry(.33,.06,.035).translate(0,.1,0),STD('#e8dcc0',.8)));folder.userData.held=1;folder.visible=false;scene.add(folder);
const mkSack=i=>{const g=new THREE.Group();g.name='held-sack'+i;g.add(mesh(new THREE.SphereGeometry(.3,10,8).scale(1.1,.8,.75),STD('#b8a27a',.95)));g.userData.held=1;g.visible=false;scene.add(g);return g};const sackH=[mkSack(0),mkSack(1)];
const mkPhone=i=>{const g=new THREE.Group();g.name='held-phone'+i;g.add(mesh(new THREE.BoxGeometry(.05,.22,.05),STD('#1c1a18',.5)));[-1,1].forEach(k=>g.add(mesh(new THREE.CylinderGeometry(.04,.04,.06,8).translate(0,k*.1,.03),STD('#1c1a18',.5))));g.userData.held=1;g.visible=false;scene.add(g);return g};const phones=[mkPhone(0),mkPhone(1)];
const mkTorch=i=>{const g=new THREE.Group();g.name='held-torch'+i;g.add(mesh(new THREE.CylinderGeometry(.035,.045,.24,8).rotateZ(Math.PI/2),STD('#3a3a3a',.4)));g.add(mesh(new THREE.CircleGeometry(.04,10).rotateY(Math.PI/2).translate(.121,0,0),new THREE.MeshBasicMaterial({color:'#fff6d8',toneMapped:false})));g.userData.held=1;g.visible=false;scene.add(g);return g};const torches=[mkTorch(0),mkTorch(1)];
const tlights=[0,1].map(()=>{const l=new THREE.SpotLight('#fff2c8',0,10,.42,.55,1.2);scene.add(l,l.target);return l});   /* senter = lampu sorot sungguhan, tanpa kerucut yang menembus badan */
const pressCam=new THREE.Group();pressCam.name='held-cam';pressCam.add(mesh(new THREE.BoxGeometry(.2,.13,.1),STD('#202020',.5)));pressCam.add(mesh(new THREE.CylinderGeometry(.045,.05,.09,10).rotateX(Math.PI/2).translate(0,0,.09),STD('#111',.4)));pressCam.add(mesh(new THREE.BoxGeometry(.12,.08,.06).translate(0,.13,0),STD('#d8d8d8',.3)));pressCam.userData.held=1;pressCam.visible=false;scene.add(pressCam);
const note=new THREE.Group();note.name='held-note';note.add(mesh(new THREE.BoxGeometry(.14,.2,.02),STD('#f2ede0',.9)));note.userData.held=1;note.visible=false;scene.add(note);
const sheet=new THREE.Group();sheet.name='held-sheet';sheet.add(mesh(new THREE.BoxGeometry(.24,.32,.01),STD('#f6f2e8',.9)));sheet.userData.held=1;sheet.visible=false;scene.add(sheet);
const shovel=new THREE.Group();shovel.name='held-shovel';shovel.add(mesh(new THREE.CylinderGeometry(.025,.025,1.3,6).translate(0,-.5,0),STD('#7a5a36',.8)));shovel.add(mesh(new THREE.BoxGeometry(.24,.3,.03).translate(0,-1.25,0),STD('#5a5a5e',.4)));shovel.userData.held=1;shovel.visible=false;scene.add(shovel);const shovel2=shovel.clone();shovel2.name='held-shovel2';scene.add(shovel2);
const FX=fxPool(40);
const spot=new THREE.SpotLight('#fff4d0',0,14,.3,.4,1.2);spot.position.set(RM.x-.7,4,RM.z+.6);spot.target.position.set(RM.x-.7,1,RM.z-3.7);scene.add(spot,spot.target);
Object.assign(Y,{y54:makeYear('1954'),m450:makeYear('± 450 M'),y56:makeYear('APRIL 1956')});
makeMist([{c:V(80,0,-140),r:[200,50],n:24,s:[30,60],y:[1,7],op:.3},{c:V(80,0,-60),r:[260,240],n:22,s:[60,120],y:[70,110],op:.45,drift:3}],{seed:22});
// ---- analogi: rumah boneka 2 kamar, dinding tengah berlubang intip (skala 1:1, tokoh 3D) ----
const doll=new THREE.Group();doll.position.copy(AN);scene.add(doll);const HOLE=V(0,1.62,-.3);
{const wd=new THREE.MeshStandardMaterial({map:rep(TX.wood,3,1),color:'#8a6a48',roughness:.8}),pl=new THREE.MeshStandardMaterial({map:rep(TX.plaster,2,1),color:'#e3d4b4',roughness:.9}),pl2=new THREE.MeshStandardMaterial({map:rep(TX.plaster,2,1),color:'#b7c6cf',roughness:.9}),edge=STD('#f2ece1',.8);
 const B=(w,h,d,x,y,z,m)=>{const o=mesh(new THREE.BoxGeometry(w,h,d).translate(x,y,z),m);doll.add(o);return o};
 B(6.4,.2,3.2,0,.1,0,wd);B(3.1,2.6,.12,-1.55,1.5,-1.6,pl);B(3.1,2.6,.12,1.55,1.5,-1.6,pl2);B(.12,2.6,3.2,-3.16,1.5,0,pl);B(.12,2.6,3.2,3.16,1.5,0,pl2);
 const hz=HOLE.z,hy=HOLE.y,hr=.11;B(.14,hy-hr-.2,3.2,0,.2+(hy-hr-.2)/2,0,edge);B(.14,2.8-(hy+hr),3.2,0,(hy+hr+2.8)/2,0,edge);B(.14,2*hr,(hz-hr)+1.6,0,hy,(-1.6+hz-hr)/2,edge);B(.14,2*hr,1.6-(hz+hr),0,hy,(hz+hr+1.6)/2,edge);
 B(.9,.7,.6,-2.3,.55,-1.0,wd);B(.5,.06,.5,-2.3,.93,-1.0,STD('#c9a24a',.5));B(.12,.5,.12,-2.3,1.2,-1.0,STD('#e8d8a0',.6,'#6a5a20'));   /* meja + lampu kiri */
 B(1.0,.5,.8,2.3,.45,-1.0,STD('#7a3a2a',.8));B(1.0,.7,.2,2.3,.85,-1.35,STD('#7a3a2a',.8));B(.5,.6,.4,1.4,.5,-1.2,wd);B(.08,.08,.08,1.4,.84,-1.2,STD('#f2ece1',.4));   /* kursi + meja teh kanan */
 B(.7,.5,.04,2.3,1.9,-1.53,STD('#c9a24a',.5))}
const eyeLine=mesh(new THREE.CylinderGeometry(.008,.008,1,6,1,true).translate(0,.5,0),new THREE.MeshBasicMaterial({color:'#ffd21f',transparent:true,opacity:.85,toneMapped:false,depthWrite:false}),false,false);eyeLine.name='eyeline';eyeLine.userData.noclip=1;eyeLine.layers.set(L_FX);scene.add(eyeLine);eyeLine.visible=false;
//@@STORY
MUSIC_MODE='spy';PRESET_B='day';
const PROPER=new Set(['cia','soviet','berlin','timur','barat','inggris','mei','george','blake','april']);
const FIX={'jorj':'George','bleik':'Blake','bleik.':'Blake.','bleik,':'Blake,','si':'CIA','ai':'','ei':''};
const t_hookEnd=A('tahun');
// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)
// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
// h1 | "CIA menggali terowongan untuk" → 'terowongan' = tap,tech | flash-forward | steps,tape,radio | V(lerp(5,11.5,sp),TY+1.5,.15) fov48 | tap,tech | 0.76s
// h2 | "menyadap Soviet..." → 'menyadap' = tech | cerita | static,whoosh | O(V(0,TY,0),[17.3,1.75,.75],[17.7,1.75,.6],[20.6 fov40 | tech | 1.69s
// h2b | "padahal Soviet sudah tahu" → 'soviet' = sov | cerita | paper |  | sov | 3.63s
// h3 | "sejak awal." → Opa | opa | thud,pop |  | Opa | -
// y54 | "Tahun 1954," → '1954' = berlin | cerita | timpani,wind | O(BLN,[22,62,66],[17,55,57],[0,0,-14]) fov46 | berlin | 6.06s
// y54b | "Berlin terbelah dua." → 'terbelah' = border | glide | clang | O(BLN,[2.6,6.4,14],[2.4,5.6,10.5],[-.4,1.5,-22]) fov44 | border | 7.88s
// cable | "Di bawah tanah sektor Timur," → 'timur' = cablesD | cerita | - | FITU(rectPts(18,26,-2.4,3.2,-8,.8).map(v=>v.add… | cablesD | 10.31s
// cable2 | "lewat kabel telepon militer Soviet." → 'kabel' = cablesD | glide | hum | FITU(rectPts(19.4,24.6,-2.3,.5,-1,.8).map(v=>v.… | cablesD | 11.18s
// plan | "CIA dan dinas rahasia" → 'dinas' = cia[0],cia[1],blake | cerita | paper,pen | O(RM,[0,1.95,3.7],[0,1.9,3.1],[0,1.2,-2.2]) fov46 | cia[0],cia[1],blake | 13.70s
// plan2 | "Inggris punya rencana:" → 'rencana' = map | glide | - | O(RM,[-.6,2.6,1.3],[-.45,2.5,1.0],[-.1,.9,-1.6]) fov40 | map | 15.30s
// dig | "gali terowongan dari sektor Barat," → 'terowongan' = shaftG,head | cerita | dig,rumble | Pts(X0-4.5,Math.max(hx,X0+4.5)+1.2,TUBY-1.3,3.6… | shaftG,head | 16.41s
// dig2 | "menembus perbatasan," → 'perbatasan' = head,fenceD | glide | dig | Pts(Math.min(hx,5)-6,Math.max(hx,10)+1.5,TUBY-1… | head,fenceD | 18.69s
// dig3 | "tepat ke bawah kabel itu." → 'kabel' = head,chamberD,cablesD | cerita | clang | Pts(x0,X1+2.2,TUBY-1.1,.4,-1,.9).map(v=>v.add(U… | head,chamberD,cablesD | 20.35s
// cover | "Kedoknya, gudang stasiun radar." → 'radar' = wh,dome | cerita | ping,pop | O(WH,[24,4.5,36],[19,4.2,31],[-1,4,0]) fov46 | wh,dome | 22.80s
// len | "Panjangnya sekitar" → 'sekitar' = tubeG | cerita | thud | P3(U(-34,3,15).toArray(),U(-31,4.2,17).toArray(… fov46 | tubeG | 24.09s
// len2 | "empat ratus lima puluh meter." → 'meter' = tubeG | glide | - | P3(U(-31,4.2,17).toArray(),U(-27,6.4,21).toArra… fov46 | tubeG | 25.91s
// soil | "Tanah galiannya disembunyikan diam-diam." → 'disembunyikan' = wk[0],wk[1],sackM | cerita | dig,steps | - | wk[0],wk[1],sackM | 27.50s
// tap | "Mei 1955," → '1955' = tap,tech | cerita | timpani,clang,static | O(V(0,TY,0),[13.5,1.5,.5],[14.8,1.5,.4],[21,1.7, fov44 | tap,tech | 29.32s
// tap2 | "sadapan mulai berjalan." → 'berjalan' = tap | glide | - | O(V(0,TY,0),[16.9,1.8,-.5],[17.3,1.8,-.45],[21.6 fov42 | tap | 31.55s
// rec | "Ratusan ribu percakapan direkam," → 'percakapan' = tech,recs[1],recs[3] | cerita | tape,type |  | tech,recs[1],recs[3] | 33.14s
// rec2 | "lalu diterjemahkan berbulan-bulan." → 'diterjemahkan' = trans[0],trans[1] | glide | - | O(RC,[2.5,1.65,1.7],[2.7,1.65,1.35],[2.9,1.25,-2 fov42 | trans[0],trans[1] | 34.63s
// prob | "Masalahnya, di" → Opa | opa | whoosh | O(RM,[1.7,1.6,1.4],[1.55,1.6,1.0],[.3,1.5,-3.1]) fov44 | Opa | -
// meet | "rapat perencanaan paling awal," → 'perencanaan' = cia[0],cia[1],blake | cerita | - | O(RM,[.4,2.15,2.5],[.3,2.1,2.0],[0,1.2,-3.2]) fov46 | cia[0],cia[1],blake | 37.71s
// blake | "duduk seorang perwira Inggris bernama" → 'perwira' = blake | cerita | creak,heartbeat | O(RM,[-.3,1.65,2.9],[-.45,1.65,2.1],[-.7,1.55,-3 fov42 | blake | 39.99s
// blake2 | "George Blake." → 'blake' = blake | glide | - | O(RM,[-.6,1.72,1.3],[-.65,1.72,.95],[-.7,1.42,-3 fov36 | blake | 41.73s
// spy | "Dia mata-mata Soviet." → 'soviet' = blake | cerita | thud,eerie | O(RM,[.15,1.3,1.5],[.05,1.3,1.15],[-.7,1.5,-3.7] fov34 | blake | 43.19s
// know | "Soviet tahu semuanya..." → 'semuanya' = sov | cerita | paper | O(SO,[1.4,1.6,3.0],[1.1,1.6,2.5],[.2,1.45,-2.2]) fov40 | sov | 44.65s
// know2 | "tapi diam saja, demi melindungi Blake." → 'diam' = sov | glide | pop | O(SO,[.3,1.75,1.2],[.32,1.75,.95],[.3,1.4,-2.6]) fov36 | sov | 46.05s
// luck | "Untungnya bagi CIA," → 'bagi' = trans[0],trans[1] | cerita | tape | O(RC,[-1.4,1.55,3.4],[-1.7,1.55,2.9],[-2.6,1.2,- fov46 | trans[0],trans[1] | 48.95s
// luck2 | "sebagian besar isi sadapan tetap asli," → 'asli' = trans[0] | cerita | - | O(RC,[2.0,1.62,1.2],[2.1,1.62,.9],[2.35,1.4,-3.1 fov38 | trans[0] | 51.59s
// users | "karena pemakai kabelnya sendiri" → 'pemakai' = sig[0],sig[1] | cerita | radio | O(SO,[-3.0,1.6,2.6],[-3.15,1.6,2.1],[-3.3,1.35,- fov42 | sig[0],sig[1] | 52.45s
// users2 | "tidak diberi tahu." → 'diberi' = sig[1] | glide | - | O(SO,[-2.1,1.72,1.0],[-2.2,1.72,.75],[-2.65,1.62 fov36 | sig[1] | 54.18s
// sial | "Sialnya..." → Opa | opa | whoosh |  | Opa | -
// found | "April 1956," → '1956' = digs[0],digs[1] | cerita | timpani,dig,siren | - | digs[0],digs[1] | 56.64s
// found2 | "Soviet pura-pura menemukan terowongan itu," → 'menemukan' = digs[0],digs[1] | cerita | crash | O(V(0,TY,0),[12.2,1.55,.5],[13.2,1.55,.4],[19,1. fov44 | digs[0],digs[1] | 58.95s
// tour | "lalu mengundang wartawan untuk tur." → 'wartawan' = press[0],press[1] | cerita | crowd,shutter | O(V(0,TY,0),[9.6,1.6,.5],[10.9,1.6,.4],[16.4,1.4 fov46 | press[0],press[1] | 61.37s
// game1 | "Bayangkan mengintip tetangga" → Opa | opa | pop | O(AN,[-.9,2.3,9.4],[-.85,2.25,8.6],[-.55,1.3,0]) fov42 | Opa | -
// game1b | "lewat lubang dinding..." → 'lubang' = peeper | glide | - | O(AN,[-1.4,1.9,3.2],[-1.25,1.85,2.8],[-.25,1.55, fov40 | peeper | 64.75s
// game2 | "ternyata dia sudah tahu dari awal," → Opa | opa | pop | O(AN,[-2.3,1.8,8.6],[-2.1,1.8,8.0],[-.35,1.4,0]) fov42 | Opa | -
// game2b | "dan sengaja membiarkan." → Opa | opa · glide | whoosh | O(AN,[-2.3,1.8,8.6],[-2.1,1.8,8.0],[-.35,1.4,0]) fov42 | Opa | -
// final1 | "Karena kadang, rahasia terbesar..." → Opa | opa | - |  | Opa | -
// final2 | "bocor sebelum sekop pertama menyentuh tanah." → Opa | opa | dig | P3(OL(h.c).toArray(),OL(h.c1).toArray(),sp) | Opa | -
// end | "" | penutup | - | - | - | -
// @@EXPOSURE-END
const S=[[0,'h1'],[A('menyadap'),'h2'],[A('padahal'),'h2b'],[A('sejak'),'h3'],
  [A('tahun'),'y54'],[A('berlin'),'y54b'],[A('di',1),'cable'],[A('lewat',1),'cable2'],
  [A('cia',2),'plan'],[A('inggris',1),'plan2'],[A('gali'),'dig'],[A('menembus'),'dig2'],[A('tepat'),'dig3'],[A('kedoknya'),'cover'],[A('panjangnya'),'len'],[A('empat'),'len2'],[A('tanah',2),'soil'],
  [A('mei'),'tap'],[A('sadapan',1),'tap2'],[A('ratusan'),'rec'],[A('lalu',1),'rec2'],
  [A('masalahnya'),'prob'],[A('rapat'),'meet'],[A('duduk'),'blake'],[A('george'),'blake2'],[A('dia',1),'spy'],[A('soviet',5),'know'],[A('tapi'),'know2'],
  [A('untungnya'),'luck'],[A('sebagian'),'luck2'],[A('karena',1),'users'],[A('tidak'),'users2'],
  [A('sialnya'),'sial'],[A('april'),'found'],[A('soviet',6),'found2'],[A('lalu',2),'tour'],
  [A('bayangkan'),'game1'],[A('lewat',2),'game1b'],[A('ternyata'),'game2'],[A('dan',2),'game2b'],[A('karena',2),'final1'],[A('bocor'),'final2'],[END+5,'end']];
// sub-shot → set asal
const BASE={y54b:'y54',cable2:'cable',plan2:'plan',dig2:'dig',dig3:'dig',len2:'len',tap2:'tap',rec2:'rec',blake2:'blake',know2:'know',luck2:'luck',users2:'users',game1b:'game1',game2b:'game2'},B=id=>BASE[id]||id;
const HOST_SHOTS=['h3','prob','sial','game1','game2','game2b','final1','final2'];
const FLASH_FWD=['h1']; // hook = klimaks kecil: di ujung terowongan, kabel Soviet sedang disadap
const GLIDE={y54b:.8,cable2:.7,plan2:.6,dig2:.7,len2:.7,tap2:.6,rec2:.6,blake2:.6,know2:.6,users2:.6,game1b:.6,game2b:.6};
CAP_HIDE.push([A('tahun'),A('1954',1,true)],[A('empat'),A('meter',1,true)],[A('april'),A('1956',1,true)]);
const DIPS=[[A('tahun'),'#0b0d14',.25],[A('dia',1),'#5a0f0c',.25]];
const IRIS=[[A('bayangkan'),.5],[A('karena',2),.5]];
const FLASHES=[[A('wartawan')+.1,.12,.3],[A('tur')+.1,.12,.3]];   /* blitz kamera wartawan, hangat & singkat */
const IMPACTS=[[.05,.05],[A('awal',1),.05],[A('dua'),.05],[A('blake',1),.04],[A('soviet',6),.06],[A('menemukan'),.06],[A('bocor'),.05]];
const digK=t=>clamp((t-A('gali'))/(A('itu',1)-A('gali')));
const tubeK=(t,bid)=>bid==='dig'?digK(t):(['cable','y54','h1','h2','h2b','h3'].includes(bid)?0:1);
// Opa stands in the yard of the fake 'radar station' that hid the tunnel
const OP=V(WH.x+14,0,WH.z+31);   /* radome & pintu gudang di belakang Opa */
const HS={h3:{c:[1.9,1.5,4.6],c1:[1.7,1.5,4.1],l:[-.7,1.5,-2],fov:44,roll:3},sial:{c:[-1.9,1.6,4.4],c1:[-1.7,1.6,4.0],l:[.7,1.5,-2],fov:44,roll:-3},
  final1:{c:[1.6,1.65,4.8],c1:[1.4,1.65,4.3],l:[-.5,1.55,-2],fov:42,roll:2},final2:{c:[1.0,1.85,3.2],c1:[.9,1.85,2.7],l:[.1,1.95,0],fov:36,roll:0}};
const OL=a=>V(OP.x+a[0],OP.y+a[1],OP.z+a[2]);
const OPD=V(AN.x-1.75,0,AN.z+2.9);   /* Opa di depan rumah boneka, kiri */
function rig(t){
  const s=shotAt(t),lt=t-s.t0,p=seg(t,s.t0,s.t1),sp=smoother(p);
  let r={fov:40,roll:0,dof:0,focus:null,preset:1,pb:'day',creep:.0022,pos:V(0,0,0),look:V(0,0,0)};
  const O=(o,a,b,l)=>{r.pos=P3([o.x+a[0],o.y+a[1],o.z+a[2]],[o.x+b[0],o.y+b[1],o.z+b[2]],sp);r.look=V(o.x+l[0],o.y+l[1],o.z+l[2])};
  const IN=()=>{r.preset=.45;r.pb='golden';r.fill=1.4},TUN=()=>{r.preset=.3;r.pb='night';r.fill=1.5},U=(x,y,z)=>V(UD.x+x,UD.y+y,UD.z+z);
  const FITU=(pts,lk,d0,d1,fov,fill)=>{r.pos=CAM.fit(pts,lk,d0.clone().lerp(d1,sp),fov,fill);r.look=lk;r.fov=fov;r.fill=1.35;r.creep=0;r.noBokeh=1};
  const bid=B(s.id),hx=X0+tubeK(t,bid)*(X1-X0);
  switch(bid){
    case 'h1': r.pos=V(lerp(5,11.5,sp),TY+1.5,.15);r.look=V(21,TY+1.55,0);TUN();r.fov=48;r.creep=0;r.roll=Math.sin(lt*5)*1.2;break;
    case 'h2': O(V(0,TY,0),[17.3,1.75,.75],[17.7,1.75,.6],[20.6,1.85,-.1]);TUN();r.fov=40;r.creep=0;r.focus=V(19.8,TY+1.9,0);r.fstop=2.4;break;
    case 'h2b': case 'know': if(bid==='h2b')O(SO,[1.4,1.6,3.0],[1.1,1.6,2.5],[.2,1.45,-2.2]);else O(SO,[-1.2,1.55,3.4],[-.9,1.55,2.9],[.3,1.45,-2.4]);IN();r.fov=40;break;
    case 'y54': O(BLN,[22,62,66],[17,55,57],[0,0,-14]);r.fov=46;r.creep=0;break;
    case 'cable': FITU(rectPts(18,26,-2.4,3.2,-8,.8).map(v=>v.add(UD)),U(22,-.2,-1),V(.26,.12,1),V(.2,.1,1),42,.9);break;
    case 'plan': O(RM,[0,1.95,3.7],[0,1.9,3.1],[0,1.2,-2.2]);IN();r.fov=46;r.focus=V(RM.x,1,RM.z-1.5);break;
    case 'dig': {const pts=rectPts(X0-4.5,Math.max(hx,X0+4.5)+1.2,TUBY-1.3,3.6,-4,.2).map(v=>v.add(UD));FITU(pts,U((X0+Math.max(hx,X0+4.5))/2,-.6,0),V(-.12,.08,1),V(-.06,.08,1),44,.86);r.roll=-2}break;
    case 'cover': O(WH,[24,4.5,36],[19,4.2,31],[-1,4,0]);r.fov=46;r.creep=0;break;
    case 'len': r.pos=P3(U(-34,3,15).toArray(),U(-31,4.2,17).toArray(),sp);r.look=U(2,-2.4,0);r.fov=46;r.fill=1.35;r.creep=0;r.noBokeh=1;r.roll=2;break;
    case 'soil': O(WH,[-1.6,2.0,10.6],[-1.8,1.95,9.6],[-2.4,1.1,-1]);
r.fov=44;r.pb='golden';r.fill=1.6;break;
    case 'tap': O(V(0,TY,0),[13.5,1.5,.5],[14.8,1.5,.4],[21,1.7,0]);TUN();r.fov=44;r.creep=0;break;
    case 'rec': case 'luck': if(bid==='rec')O(RC,[-1.4,1.55,3.4],[-1.7,1.55,2.9],[-2.6,1.2,-3.2]);else O(RC,[2.3,1.65,3.6],[2.2,1.65,3.1],[3.0,1.3,-3]);IN();r.fov=46;break;
    case 'prob': O(RM,[1.7,1.6,1.4],[1.55,1.6,1.0],[.3,1.5,-3.1]);IN();r.fov=44;r.roll=-2;r.focus=V(RM.x+.4,1.5,RM.z-3.1);r.fstop=2.2;break;
    case 'meet': O(RM,[.4,2.15,2.5],[.3,2.1,2.0],[0,1.2,-3.2]);IN();r.fov=46;break;
    case 'blake': O(RM,[-.3,1.65,2.9],[-.45,1.65,2.1],[-.7,1.55,-3.7]);IN();r.fov=42;r.focus=V(RM.x-.7,1.6,RM.z-3.7);break;
    case 'spy': O(RM,[.15,1.3,1.5],[.05,1.3,1.15],[-.7,1.5,-3.7]);IN();r.preset=.32;r.fov=34;r.creep=0;r.roll=-4;r.focus=V(RM.x-.7,1.7,RM.z-3.7);r.fstop=1.8;break;
    case 'users': O(SO,[-3.0,1.6,2.6],[-3.15,1.6,2.1],[-3.3,1.35,-2.6]);IN();r.fov=42;break;
    case 'found': O(ES,[.4,1.8,13.0],[.3,1.7,11.8],[0,1.1,4.8]);
r.pos.add(CAM.shake(t,.03,1,3));r.pb='night';r.fill=1.9;r.fov=46;r.creep=0;break;
    case 'found2': O(V(0,TY,0),[12.2,1.55,.5],[13.2,1.55,.4],[19,1.5,0]);r.pos.add(CAM.shake(t,.02,1.2,5));TUN();r.preset=.24;r.fov=44;r.creep=0;break;
    case 'tour': O(V(0,TY,0),[9.6,1.6,.5],[10.9,1.6,.4],[16.4,1.4,0]);TUN();r.preset=.36;r.fov=46;break;
    case 'h3': case 'sial': case 'final1': case 'final2': {const h=HS[bid];r.pos=P3(OL(h.c).toArray(),OL(h.c1).toArray(),sp);r.look=OL(h.l);r.fov=h.fov;r.roll=h.roll;r.creep=.0012;r.focus=OP.clone().add(V(0,1.6,0));r.fstop=2.4}break;
    case 'game1': O(AN,[-.9,2.3,9.4],[-.85,2.25,8.6],[-.55,1.3,0]);r.fov=42;r.creep=0;r.noBokeh=1;break;
    case 'game2': O(AN,[-2.3,1.8,8.6],[-2.1,1.8,8.0],[-.35,1.4,0]);r.fov=42;r.creep=0;r.noBokeh=1;break;
    default: hostCam(r,O,false);
  }
  switch(s.id){ // sudut kamera sub-shot
    case 'y54b': O(BLN,[2.6,6.4,14],[2.4,5.6,10.5],[-.4,1.5,-22]);r.fov=44;r.creep=0;break;
    case 'cable2': FITU(rectPts(19.4,24.6,-2.3,.5,-1,.8).map(v=>v.add(UD)),U(22,-1.1,0),V(.3,.1,1),V(.26,.08,1),40,.84);break;
    case 'plan2': O(RM,[-.6,2.6,1.3],[-.45,2.5,1.0],[-.1,.9,-1.6]);r.fov=40;r.focus=V(RM.x,.9,RM.z-1.5);break;
    case 'dig2': {const pts=rectPts(Math.min(hx,5)-6,Math.max(hx,10)+1.5,TUBY-1.3,3,-4,.2).map(v=>v.add(UD));FITU(pts,U((Math.min(hx,5)-6+Math.max(hx,10)+1.5)/2,-.6,0),V(.06,.08,1),V(.1,.08,1),44,.86)}break;
    case 'dig3': {const x0=Math.min(hx,17.5)-2.2,pts=rectPts(x0,X1+2.2,TUBY-1.1,.4,-1,.9).map(v=>v.add(UD));FITU(pts,U((x0+X1+2.2)/2,-1.4,0),V(.16,.1,1),V(.2,.1,1),42,.9)}break;
    case 'len2': r.pos=P3(U(-31,4.2,17).toArray(),U(-27,6.4,21).toArray(),sp);r.look=U(3,-1.6,0);r.fov=46;r.noBokeh=1;break;
    case 'tap2': O(V(0,TY,0),[16.9,1.8,-.5],[17.3,1.8,-.45],[21.6,2.0,.15]);r.fov=42;r.preset=.5;r.focus=V(21.6,TY+2.1,0);r.fstop=2.6;break;
    case 'rec2': O(RC,[2.5,1.4,1.7],[2.7,1.4,1.35],[2.8,.95,-2.5]);r.fov=42;break;   // penerjemah duduk → kamera lebih rendah
    case 'blake2': O(RM,[-.6,1.72,1.3],[-.65,1.72,.95],[-.7,1.42,-3.7]);r.fov=36;break;
    case 'know2': O(SO,[.3,1.75,1.2],[.32,1.75,.95],[.3,1.4,-2.6]);r.fov=36;break;
    case 'luck2': O(RC,[2.0,1.62,1.2],[2.1,1.62,.9],[2.35,1.4,-3.1]);r.fov=38;break;
    case 'users2': O(SO,[-2.1,1.72,1.0],[-2.2,1.72,.75],[-2.65,1.62,-2.4]);r.fov=36;break;
    case 'game1b': O(AN,[-1.4,1.9,3.2],[-1.25,1.85,2.8],[-.25,1.55,-.3]);r.fov=40;r.focus=AN.clone().add(V(-.5,1.6,-.3));r.fstop=2.4;break;
    case 'game2b': O(AN,[-1.0,2.1,9.6],[-.9,2.05,9.0],[-.2,1.35,0]);
r.fov=42;break;
  }
  r.pos.add(CAM.hand(t,r.pos,r.look,.003,s.i));
  r.fov*=Math.max(.72,1-r.creep*lt*FPS);
  return {...r,shot:s};
}
// Narasi → Layar (STANDAR 001)
const SUBJ={
  h1:{say:'terowongan',at:subjBox(tap,tech)}, h2:{say:'menyadap',at:subjBox(tech)}, h2b:{say:'soviet',n:2,at:subjBox(sov)},
  y54:{say:'1954',at:subjBox(berlin)}, y54b:{say:'terbelah',at:subjBox(border)}, cable:{say:'timur',at:subjBox(cablesD)}, cable2:{say:'kabel',at:subjBox(cablesD)},
  plan:{say:'dinas',at:subjBox(cia[0],cia[1],blake)}, plan2:{say:'rencana',at:subjBox(map)}, dig:{say:'terowongan',n:2,at:subjBox(shaftG,head)}, dig2:{say:'perbatasan',at:subjBox(head,fenceD)}, dig3:{say:'kabel',n:2,at:subjBox(head,chamberD,cablesD)},
  cover:{say:'radar',at:subjBox(wh,dome)}, len:{say:'sekitar',at:subjBox(tubeG)}, len2:{say:'meter',at:subjBox(tubeG)}, soil:{say:'disembunyikan',at:subjBox(wk[0],wk[1],sackM)},
  tap:{say:'1955',at:subjBox(tap,tech)}, tap2:{say:'berjalan',at:subjBox(tap)}, rec:{say:'percakapan',at:subjBox(tech,recs[1],recs[3])}, rec2:{say:'diterjemahkan',at:subjBox(trans[0],trans[1])},
  meet:{say:'perencanaan',at:subjBox(cia[0],cia[1],blake)}, blake:{say:'perwira',at:subjBox(blake)}, blake2:{say:'blake',at:subjBox(blake)}, spy:{say:'soviet',n:4,at:subjBox(blake)},
  know:{say:'semuanya',at:subjBox(sov)}, know2:{say:'diam',at:subjBox(sov)}, luck:{say:'bagi',at:subjBox(trans[0],trans[1])}, luck2:{say:'asli',at:subjBox(trans[0])},
  users:{say:'pemakai',at:subjBox(sig[0],sig[1])}, users2:{say:'diberi',at:subjBox(sig[1])},
  found:{say:'1956',at:subjBox(digs[0],digs[1])}, found2:{say:'menemukan',at:subjBox(digs[0],digs[1])}, tour:{say:'wartawan',at:subjBox(press[0],press[1])},
  game1b:{say:'lubang',at:subjBox(peeper)},
};
//@@SFX
const SFX_EVENTS=[
  [0,(S,w)=>{S.steps(w,5,.3,.7,1);S.tape(w,2,.8);S.radio(w+.4,.8,.5)}],[A('menyadap'),(S,w)=>{S.static(w,.6);S.whoosh(w)}],[A('padahal'),(S,w)=>S.paper(w,.5)],[A('awal',1),(S,w)=>S.thud(w,.7)],[A('sejak'),(S,w)=>S.pop(w+.2)],
  [A('tahun'),(S,w)=>{S.timpani(w);S.wind(w,2.4,.6)}],[A('dua'),(S,w)=>S.clang(w,380,.3)],[A('kabel',1),(S,w)=>S.hum(w,2,.8)],[A('dinas'),(S,w)=>{S.paper(w,.5);S.pen(w+.6,.8)}],
  [A('gali'),(S,w)=>{S.dig(w,4,.9);S.rumble(w,2.6,.6)}],[A('menembus'),(S,w)=>S.dig(w,1.6,.7)],[A('kabel',2),(S,w)=>S.clang(w,700,.3)],[A('kedoknya'),(S,w)=>{S.ping(w,.6);S.pop(w+.3)}],[A('panjangnya'),(S,w)=>S.thud(w,.7)],[A('tanah',2),(S,w)=>{S.dig(w,3,.6);S.steps(w+.3,4,.45,.5)}],
  [A('mei'),(S,w)=>{S.timpani(w);S.clang(w+.4,700,.3);S.static(w+.7,.6)}],[A('ratusan'),(S,w)=>{S.tape(w,3,1);S.type(w+1.9,10)}],[A('masalahnya'),(S,w)=>S.whoosh(w)],
  [A('duduk'),(S,w)=>{S.creak(w,.5);S.heartbeat(w+.4,2,.6)}],[A('dia',1),(S,w)=>{S.thud(w,.8);S.eerie(w,2,.7)}],[A('soviet',5),(S,w)=>S.paper(w,.4)],[A('diam'),(S,w)=>S.pop(w)],
  [A('untungnya'),(S,w)=>S.tape(w,1.6,.7)],[A('karena',1),(S,w)=>S.radio(w,1.4,.5)],[A('sialnya'),(S,w)=>S.whoosh(w)],[A('april'),(S,w)=>{S.timpani(w);S.dig(w+.4,4,.8);S.siren(w+.2,3,.4)}],[A('menemukan'),(S,w)=>S.crash(w,.6)],
  [A('mengundang'),(S,w)=>S.crowd(w,2,.6)],[A('wartawan'),(S,w)=>S.shutter(w+.1)],[A('tur'),(S,w)=>S.shutter(w+.1)],
  [A('bayangkan'),(S,w)=>S.pop(w)],[A('ternyata'),(S,w)=>S.pop(w)],[A('karena',2)-.15,(S,w)=>S.whoosh(w)],[A('bocor'),(S,w)=>S.dig(w+.3,1,.8)],
];
function ambience(t){const s=B(shotAt(t).id);const tun=['h1','h2','tap','found2','tour'].includes(s),off=['h2b','know','plan','rec','luck','meet','blake','spy','users'].includes(s);
  return{engine:0,strain:0,beds:{tunnel:tun?.6:0,hum:['tap','cable'].includes(s)?.4:0,room:off?.45:0,clock:off?.3:0,typing:['rec','luck'].includes(s)?.5:0,wind:['y54','cover'].includes(s)?.3:0,birds:['y54','cover'].includes(s)?.5:0,city:s==='y54'?.35:(s==='found'?.4:0),night:s==='found'?.5:0,digging:['dig','len','soil'].includes(s)?.6:0}}}
//@@UPDATE
  const bid=B(sid);
  const shS=shotAt(t),ltS=t-shS.t0;FX.reset();
  // cut-away: tunnel grows West shaft → under the border → under the cables
  {const k=tubeK(t,bid),hx=X0+k*(X1-X0);tubeG.scale.set(Math.max(.001,k),1,1);ribs.forEach(m=>m.visible=m.position.x<hx-.1);lampsD.forEach(m=>m.visible=m.position.x<hx-.3);head.visible=k>0&&k<1;head.position.x=hx;
   chamberD.visible=k>=1;const glow=bid==='cable'||(bid==='dig'&&k>=1);cableM.emissive.set(glow?'#6a4a00':'#000000');cableM.emissiveIntensity=glow?.8+Math.sin(t*9)*.3:0}
  bSedan.position.x=-26+clamp(t-A('tahun'),0,3.5)*2.4;
  // tunnel lamps flicker; recorders spin
  tun.userData.lamps.forEach((l,i)=>l.material.emissiveIntensity=.8+Math.sin(t*9+i)*.15);tunL.intensity=34+Math.sin(t*13)*3;
  [...recs,recT].forEach((r,i)=>{if(r.userData.reels)r.userData.reels.forEach(q=>q.rotation.z-=.25+i*.02)});
  // people & held props
  ALL.forEach(c=>c.visible=false);[folder,...sackH,...phones,...torches,pressCam,note,sheet,shovel,shovel2,kBlake,...kTr].forEach(o=>o.visible=false);map.visible=false;spot.intensity=0;tlights.forEach(l=>l.intensity=0);eyeLine.visible=false;
  const hold=(o,c,side,off)=>{o.visible=true;o.position.copy(handPos(c,side,V(0,0,0)));if(off)o.position.add(off)};
  // sekop dipegang dua tangan (klip gali): gagang lewat kedua telapak, mata sekop menyentuh tanah bila garisnya sampai
  const sekop=(o,c)=>{c.updateMatrixWorld(true);let a=handPos(c,0,V(0,0,0)),b=handPos(c,1,V(0,0,0));if(a.y<b.y)[a,b]=[b,a];const d=b.clone().sub(a).normalize(),tg=d.y<-.05?(a.y-.08)/(-d.y):9;
    o.visible=true;o.position.copy(a).addScaledVector(d,Math.max(-.6,Math.min(0,tg-1.4)));o.quaternion.setFromUnitVectors(V(0,-1,0),d)};
  const mid=(o,c,off)=>{const a=handPos(c,0,V(0,0,0)),b=handPos(c,1,V(0,0,0));o.visible=true;o.position.copy(a.add(b).multiplyScalar(.5));if(off)o.position.add(off)};
  if(['h1','h2','tap'].includes(bid)){putC(tech,19.4,.05,{expr:bid==='tap'?'grin':'focus',armR:[.45,.4],fwdR:1.2,handR:'fist',armL:[.3,.2],look:.4},t,TF)}
  if(['plan','meet','blake','spy'].includes(bid)){map.visible=true;map.position.set(RM.x,.91,RM.z-1.5);map.rotation.set(-Math.PI/2,0,0);redraw(map,{k:bid==='plan'?+clamp((t-A('inggris',1)+.3)/1.4).toFixed(2):1});
    if(bid!=='spy'){putC(cia[0],RM.x+2.55,RM.z-1.2,{expr:'focus',armL:[.45,.25],handL:'point',fwdL:1.05,look:-1},t);putC(cia[1],RM.x+.9,RM.z-3.7,{expr:'grin',look:-.4},t);putC(cia[2],RM.x-2.55,RM.z-1.3,{expr:'proud',look:1},t)}
    putKlip(blake,'duduk',-9,RM.x-.7,RM.z-3.7,{expr:bid==='spy'?'smirk':'neutral',look:.3},t,0,0);taruhKursi(kBlake,RM.x-.7,RM.z-3.7,0);   // duduk di kursi (klip CozyClay)
    if(bid==='blake'||bid==='spy')spot.intensity=bid==='spy'?70:30}
  if(['h2b','know'].includes(bid)){const shh=sid==='know2',read=bid==='h2b'||sid==='know';
    putC(sov,SO.x+.3,SO.z-2.6,{expr:'smirk',armL:read?[.25,-1.0]:[.25,-1.6],fwdL:read?.9:.55,handL:'fist',armR:shh?[.25,-1.6]:[.25,-1.0],fwdR:shh?.65:.9,handR:'fist',look:0},t);
    if(read){mid(folder,sov,V(0,.05,.04));folder.rotation.set(-.5,0,0)}else folder.visible=false;   /* map sudah disimpan */}
  if(['rec','luck'].includes(bid)){const lk=bid==='luck';putC(tech,RC.x-2.3,RC.z-3.0,{expr:lk?'grin':'focus',armR:lk?[2.4,1.6]:[.3,.5],fwdR:lk?0:1.1,handR:'fist',armL:[.3,.2],look:.3},t);
    if(lk){putC(trans[0],RC.x+2.4,RC.z-3.15,{expr:'happy',armL:[.2,.9],armR:[.2,.9],fwdL:.9,fwdR:.9,handL:'fist',handR:'fist',look:.2},t);putC(trans[1],RC.x+3.75,RC.z-3.15,{expr:'grin',armL:[.2,.9],fwdL:.9,handL:'fist',armR:[.2,.9],fwdR:.9,handR:'fist',look:-.2},t)}
    else [[RC.x+2.35,.2],[RC.x+3.05,-.2]].forEach(([x,lo],i)=>{putKlip(trans[i],'duduk-ketik',-i*1.3,x,RC.z-2.85,{expr:'focus',look:lo},t,0,0);taruhKursi(kTr[i],x,RC.z-2.85,0)});   // duduk mengetik di meja (klip CozyClay)
    if(sid==='luck2'){putC(trans[0],RC.x+2.4,RC.z-3.15,{expr:'happy',armR:[1.6,.4],fwdR:.7,handR:'fist',armL:[.3,.2],look:.2},t);hold(sheet,trans[0],1,V(0,.12,.06))}}
  if(bid==='soil'){const T0=shS.t0;[[V(WH.x-3.4,0,WH.z+3.8),V(WH.x-1.0,0,WH.z-2.6),0],[V(WH.x-4.4,0,WH.z+1.2),V(WH.x-3.0,0,WH.z-4.6),.4]].forEach(([a,b,dl],i)=>{const k=clamp((t-T0-dl)/2.6),q=a.clone().lerp(b,k);
     putC(wk[i],q.x,q.z,{expr:'deadpan',armL:[.3,-.9],armR:[.3,-.9],fwdL:.85,fwdR:.85,handL:'fist',handR:'fist'},t);const f=camera.position.clone().sub(wk[i].position).setY(0).normalize().multiplyScalar(.22);mid(sackH[i],wk[i],f.add(V(0,.06,0)))})}
  if(bid==='cover')putC(wk[1],WH.x-7,WH.z+13.5,{expr:'stern',armR:[.3,.2],armL:[.3,.2],look:.4},t);
  if(bid==='users'){[0,1].forEach(i=>{const c=sig[i];putC(c,SO.x-4.05+i*1.35,SO.z-2.75,{expr:i?'happy':'grin',talk:speaking(t)?.25:0,armR:[.35,2.25],fwdR:.75,handR:'fist',armL:[.15,.25],look:i?-.5:.5},t);hold(phones[i],c,1,V(0,.04,.08));phones[i].rotation.set(.3,0,.9)})}

  if(bid==='found'){digs.forEach((c,i)=>{const x=ES.x-1.35+i*2.7,z=ES.z+5.0,f=Math.atan2(pit.position.x-x,pit.position.z-z)*.55;   // menggali ke arah lubang (klip gali CozyClay), sekop di dua tangan
     putKlip(c,'gali',-i*.9,x,z,{expr:'deadpan',look:i?-1:1},t,0,f);sekop(i?shovel2:shovel,c)});

    for(let j=0;j<8;j++){const q=(t*1.3+j/8)%1;FX.puff(pit.position.clone().add(V(Math.sin(j)*1.2,.3+q*1.5,Math.cos(j)*1.2)),.3+q*.5,.5*(1-q),'#6a5038')}}
  elamps.forEach(l=>l.visible=bid==='found');
  if(bid==='found2'){const T0=shS.t0,sur=t>A('menemukan')+.2;digs.forEach((c,i)=>{const x=lerp(20.6,19.0,smoother(clamp((t-T0)/1.6)))-i*1.3;   /* berjalan masuk dari ruang sadap, berdampingan (tidak berimpit) */
     putC(c,x,i?.42:-.42,{expr:sur?'shock':'stern',armR:[.25,.35],fwdR:1.1,handR:'fist',armL:sur?[.35,1.9]:[.15,.25],fwdL:sur?.75:0,handL:'open',look:i?.6:-.6},t,TF);
     hold(torches[i],c,1,V(0,0,0));const yaw=Math.PI+(i?-.35:.35)+Math.sin(t*1.7+i*2)*.2;torches[i].rotation.set(0,yaw,-.12);
     const l=tlights[i];l.intensity=40;l.position.copy(torches[i].position);l.target.position.copy(torches[i].position).add(V(Math.cos(yaw)*4,-.7,-Math.sin(yaw)*4))})}
  if(bid==='tour'){   /* pemandu di depan, wartawan menulis, juru foto memotret pemandu: pose alami, lengan menekuk */
    putC(sov,14.8,-.5,{expr:'smirk',armR:[.55,.45],fwdR:.55+Math.sin(t*2.2)*.12,handR:'open',armL:[.15,.25],look:-.5,talk:speaking(t)?.25:0},t,TF);
    putC(press[1],16.3,.45,{expr:'focus',armL:[.2,-1.15],fwdL:.95,handL:'fist',armR:[.2,-1.25-Math.sin(t*9)*.08],fwdR:.9,handR:'fist',look:.4},t,TF);hold(note,press[1],0,V(.04,.04,.03));note.rotation.set(-.6,0,0);
    const sh=FLASHES.some(([f])=>t>f-.35&&t<f+.45);putC(press[0],18.3,.0,{expr:'grin',armL:[.3,sh?-1.3:-1.0],armR:[.3,sh?-1.3:-1.0],fwdL:sh?1.35:.9,fwdR:sh?1.35:.9,handL:'fist',handR:'fist',look:-.3},t,TF);mid(pressCam,press[0],V(0,.03,.06));pressCam.rotation.set(0,0,0)}
  // dollhouse analogy
  {const on=['game1','game2'].includes(bid);if(on){const T1=A('mengintip')-.1,knew=t>A('tahu',4)-.2,wave=t>A('sengaja')-.15;
     putC(peeper,AN.x-.55,AN.z-.28,{expr:knew?'shock':'focus',armL:[1.2,.2],fwdL:.9,handL:'open',armR:[.3,.2],face:1.0},t,.2);
     putC(neigh,AN.x+1.45,AN.z+.15,{expr:knew?'smirk':'neutral',armR:wave?[2.5,1.5+Math.sin(t*9)*.25]:[.3,.2],handR:'open',armL:[.3,.2],face:knew?-.7:.4},t,.2);
     const a=AN.clone().add(V(-.36,1.66,-.3)),b=AN.clone().add(V(1.35,1.65,.12)),d=b.clone().sub(a),kk=smoother(seg(t,T1,A('dinding')));if(kk>0){eyeLine.visible=true;eyeLine.position.copy(a);eyeLine.quaternion.setFromUnitVectors(V(0,1,0),d.clone().normalize());eyeLine.scale.set(1,d.length()*kk,1)}}}
  const ST={h3:'hook',prob:'worried',sial:'sad',game1:'point',game2:'shock',final1:'open',final2:'wink'};
  {const h=HS[bid];const hp=h?[OP.x,OP.z,0]:(bid==='prob'?[RM.x+.4,RM.z-3.1,0]:(['game1','game2'].includes(sid)||sid==='game2b'?[OPD.x,OPD.z,0]:null));
   hostDo(t,shS,!!hp,sid==='game2b'?'open':(ST[bid]||'point'),['final2','game2b'].includes(sid),hp||undefined)}
  // 3D text
  pop3D(Y.y54,t,A('1954'),[BLN.x,26,BLN.z-6],8,0,sid==='y54');

  pop3D(Y.m450,t,A('empat'),[UD.x,UY+3.2,.5],3,0,sid==='len2');
  pop3D(Y.y56,t,A('1956'),[ES.x+1,5.4,ES.z+1],2.6,0,bid==='found');
