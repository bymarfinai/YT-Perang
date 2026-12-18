/* P10 / 026. Use original studio/palette/postprocess.
 GLB_UJI=motion/pustaka/glb-yogya49.txt UJI_JS=motion/pustaka/uji-yogya49.js motion/tools/uji-aset.sh 002-ghost-army forma
 Pivot and detail coordinates are unscaled engine metres (Forma x,z,-y).
 Production asset QA only; visual approval by reviewer.
*/
{
  const lama=SCENE.muat;
  SCENE.muat=()=>Promise.all([lama(),formaSiap()]);
}
const P10_DEF=[
  {k:'tugu-pal-putih',judul:'Tugu Pal Putih',s:.6,detail:[['plakat dan pedestal',[0,3.9,1.18],1.45],['mahkota',[0,12.6,0],1.55]]},
  {k:'gedung-hotel-toegoe',judul:'Hotel Toegoe',s:.43,nyala:.5,detail:[['balkon dan arkade',[0,4.5,7.6],4.5],['menara',[7.2,11.6,3.9],3.0]]},
  {k:'gedung-kantor-pos-yogya',judul:'Kantor pos kolonial',s:.40,nyala:.6,detail:[['jendela lengkung dan kanopi',[0,5.3,7.6],5.0],['dormer',[0,10.3,3.95],2.2]]},
  {k:'fasad-toko-malioboro',judul:'Toko Malioboro',s:1.0,nyala:.4,detail:[['pintu lipat dan interior',[0,1.9,4.3],2.8],['gable dan papan toko',[0,5.1,4.5],3.0]],
    poros:{daun0:[-2.38,1.78,4.42],daun1:[-1.18,1.78,4.42],daun2:[1.18,1.78,4.42],daun3:[2.38,1.78,4.42]},anak:{daun1:'daun0',daun2:'daun3'},putar:{daun0:['y',-1.45],daun1:['y',2.9],daun2:['y',-2.9],daun3:['y',1.45]}},
  {k:'rumah-limasan-jawa',judul:'Rumah limasan Jawa',s:.85,nyala:.3,detail:[['serambi dan tiang',[0,1.55,4.3],2.4],['atap limasan',[0,4.2,0],3.7]]},
  {k:'perabot-radio-perjuangan',judul:'Radio perjuangan (prop generik)',s:10,poros:{knob0:[-.23,.18,.281],knob1:[0,.18,.281],knob2:[.23,.18,.281]},putar:{knob0:['z',.5],knob1:['z',.8],knob2:['z',-.5]},detail:[['meter dan knop',[0,.27,.28],.30],['ventilasi belakang',[0,.28,-.20],.29]]},
  {k:'barang-kunci-morse',judul:'Kunci Morse',s:18,poros:{key:[0,.087,-.036]},putar:{key:['x',-.09]},detail:[['tuas dan tombol',[0,.085,.04],.13],['terminal',[0,.05,-.048],.10]]},
  {k:'menara-sirene-kota',judul:'Sirene kota (prop generik)',s:1.0,detail:[['kepala sirene',[0,6.9,0],.85],['kotak layanan',[0,1.37,.24],.5]]},
  {k:'lampu-jalan-kolonial',judul:'Lampu jalan kolonial',s:1.35,detail:[['lengan dan bohlam',[0,4.3,.65],.75],['kaki tiang',[0,.55,0],.6]]},
  {k:'kendaraan-sepeda-onthel',judul:'Sepeda onthel',s:4,poros:{depan:[0,.35,.68],belakang:[0,.35,-.68]},putar:{depan:['x',.7],belakang:['x',.7]},detail:[['rangka dan setang',[0,.8,.20],.70],['roda dan rak',[0,.52,-.65],.48]]}
];
const P10_ASET=P10_DEF.map((a,i)=>({...a,obj:formaAktor(a.k,{induk:STUDIO,s:a.s,benih:260+i,kotor:0,halus:14,nyala:a.nyala??0,poros:a.poros,anak:a.anak})}));
const P10_SEMUA=P10_ASET.map(a=>a.obj);
function p10Bidik(a,label,o={}) {
  const b={ket:a.judul+' — '+label,set:'studio',pal:o.pal||'siang',tampil:[a.obj],semua:P10_SEMUA,fov:40,kam:[0,5,10],lihat:[0,1,0]};
  b.siap=()=>{
    for(const [id,[axis,value]] of Object.entries(a.putar||{})){
      const part=a.obj.userData.parts[id];
      if(!part)throw Error(a.k+': part hilang '+id);
      part.rotation[axis]=o.pose?value:0;
    }
    yogyaNyala(a.obj,o.lampu??0);
    a.obj.updateMatrixWorld(true);
    const bb=new THREE.Box3().setFromObject(a.obj);
    const c=o.target?V3(...o.target).multiplyScalar(a.s):bb.getCenter(V3());
    const r=o.radius?o.radius*a.s:bb.getBoundingSphere(new THREE.Sphere()).radius;
    const az=(o.az??38)*DEG,el=(o.el??22)*DEG;
    const fh=2*Math.atan(Math.tan(20*DEG)*9/16);
    const d=r/Math.sin(fh/2)*1.08;
    b.kam=[c.x+d*Math.cos(el)*Math.sin(az),c.y+d*Math.sin(el),c.z+d*Math.cos(el)*Math.cos(az)];
    b.lihat=[c.x,c.y,c.z];
    b.bay=[c.x,c.y,c.z,Math.max(4,r*1.4),Math.max(30,r*4)];
  };
  return b;
}
const P10_BIDIK=[];
for(const a of P10_ASET){
  P10_BIDIK.push(p10Bidik(a,'¾ depan',{az:38,el:22}));
  P10_BIDIK.push(p10Bidik(a,'¾ belakang',{az:218,el:22}));
  P10_BIDIK.push(p10Bidik(a,'atap / atas',{az:30,el:72}));
  P10_BIDIK.push(p10Bidik(a,'senja / padam',{az:38,el:12,pal:'senja'}));
  if(a.nyala||['perabot-radio-perjuangan','lampu-jalan-kolonial'].includes(a.k))P10_BIDIK.push(p10Bidik(a,'senja / nyala',{az:38,el:12,pal:'senja',lampu:1}));
  for(const [j,[label,target,radius]] of a.detail.entries())P10_BIDIK.push(p10Bidik(a,label,{target,radius,az:j?145:35,el:20}));
  if(a.putar){
    const [label,target,radius]=a.detail[0];
    P10_BIDIK.push(p10Bidik(a,'uji part / '+label,{target,radius,az:35,el:24,pose:true}));
  }
}
ujiPasang(P10_BIDIK);
