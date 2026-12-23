/* P11 / 028: original studio fixture; no renderer changes.
 GLB_UJI=motion/pustaka/glb-turtle1776.txt UJI_JS=motion/pustaka/uji-turtle1776.js motion/tools/uji-aset.sh 002-ghost-army forma
 Model coordinates converted x,z,-y. Visual approval by reviewer.
*/
{
  const lama=SCENE.muat;
  SCENE.muat=()=>Promise.all([lama(),formaSiap()]);
}
const P11_DEF=[
  {k:'kapal-selam-turtle',judul:'Turtle — replika pajangan',s:2.5,
    poros:{prop:[0,1.13,1.01],rudder:[0,.58,-.83]},
    putar:{prop:['z',.65],rudder:['y',.24]},
    detail:[['kubah dan sabuk',[0,1.85,0],.82],['detail kayu dan kemudi pajangan',[0,.67,-.78],.67]]},
  {k:'kapal-layar-inggris-abad18',judul:'Kapal layar Inggris abad 18',s:.13,nyala:.4,
    detail:[['galeri buritan dan lentera',[0,10.2,-23.3],7.5],['dek dan tali layar',[0,12,4],10]]},
  {k:'fasad-kolonial-new-york',judul:'Rumah kolonial New York',s:.72,nyala:.5,
    detail:[['jendela dan gable',[0,5,5.2],3.8],['pintu belakang dan atap',[0,3.2,-5.4],3.1]]},
  {k:'perabot-meja-kerja-kayu',judul:'Meja kerja kayu',s:3.5,
    detail:[['permukaan dan ragum',[0,.85,.3],.75],['kaki dan bracing',[0,.35,0],.8]]},
  {k:'perabot-lemari-kayu',judul:'Lemari kayu',s:2.8,
    poros:{daun0:[-.72,1.08,.49],daun1:[.72,1.08,.49]},
    putar:{daun0:['y',-1.35],daun1:['y',1.35]},
    detail:[['panel dan engsel',[0,1.15,.49],.8],['bagian belakang',[0,1.1,-.42],.9]]},
  {k:'barang-sepeda-statis',judul:'Sepeda statis — analogi modern',s:3.7,
    poros:{roda:[0,.38,.24],pedal:[0,.51,-.12]},putar:{roda:['x',.7],pedal:['x',.7]},
    detail:[['roda dan pedal',[0,.43,.12],.43],['sadel dan setang',[0,1.17,0],.53]]}
];
const P11_ASET=P11_DEF.map((a,i)=>({...a,obj:formaAktor(a.k,{induk:STUDIO,s:a.s,benih:280+i,kotor:0,halus:18,nyala:a.nyala??0,poros:a.poros})}));
const P11_SEMUA=P11_ASET.map(a=>a.obj);
function p11Bidik(a,label,o={}){
  const b={ket:a.judul+' — '+label,set:'studio',pal:o.pal||'siang',tampil:[a.obj],semua:P11_SEMUA,fov:40,kam:[0,5,10],lihat:[0,1,0]};
  b.siap=()=>{
    for(const [id,[axis,value]] of Object.entries(a.putar||{})){
      const part=a.obj.userData.parts[id];
      if(!part)throw Error(a.k+': part '+id+' tidak ditemukan');
      part.rotation[axis]=o.pose?value:0;
    }
    turtleNyala(a.obj,o.lampu??0);
    a.obj.updateMatrixWorld(true);
    const bb=new THREE.Box3().setFromObject(a.obj);
    const c=o.target?V3(...o.target).multiplyScalar(a.s):bb.getCenter(V3());
    const r=o.radius?o.radius*a.s:bb.getBoundingSphere(new THREE.Sphere()).radius;
    const az=(o.az??38)*DEG,el=(o.el??22)*DEG;
    const fh=2*Math.atan(Math.tan(20*DEG)*9/16);
    const d=r/Math.sin(fh/2)*1.10;
    b.kam=[c.x+d*Math.cos(el)*Math.sin(az),c.y+d*Math.sin(el),c.z+d*Math.cos(el)*Math.cos(az)];
    b.lihat=[c.x,c.y,c.z];
    b.bay=[c.x,c.y,c.z,Math.max(4,r*1.4),Math.max(30,r*4)];
  };
  return b;
}
const P11_BIDIK=[];
for(const a of P11_ASET){
  P11_BIDIK.push(p11Bidik(a,'¾ depan',{az:38,el:22}));
  P11_BIDIK.push(p11Bidik(a,'¾ belakang',{az:218,el:22}));
  P11_BIDIK.push(p11Bidik(a,'atap / atas',{az:30,el:72}));
  P11_BIDIK.push(p11Bidik(a,'senja / padam',{az:38,el:12,pal:'senja'}));
  if(a.nyala)P11_BIDIK.push(p11Bidik(a,'senja / nyala',{az:38,el:12,pal:'senja',lampu:1}));
  for(const [j,[label,target,radius]] of a.detail.entries())P11_BIDIK.push(p11Bidik(a,label,{target,radius,az:j?145:35,el:20}));
  if(a.putar){
    const [label,target,radius]=a.detail[0];
    P11_BIDIK.push(p11Bidik(a,'uji part / '+label,{target,radius,az:35,el:24,pose:true}));
  }
}
ujiPasang(P11_BIDIK);
