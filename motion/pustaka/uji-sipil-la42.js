/* Episode 024 — batch sipil LA 1942. Native fixture, not yet run.
   GLB_UJI=motion/pustaka/glb-sipil-la42.txt UJI_JS=motion/pustaka/uji-sipil-la42.js motion/tools/uji-aset.sh 002-ghost-army forma */
{
  const lama = SCENE.muat;
  SCENE.muat = () => Promise.all([lama(), formaSiap()]);
}
const SIPIL24 = [
  {k:'fasad-rumah-spanish-la42', detail:[['portal lengkung',[0,1.8,4.85],1.9],['cerobong dan atap',[3.25,4.4,-1.8],1.8]]},
  {k:'fasad-rumah-craftsman-la42', detail:[['serambi dan kolom',[0,1.65,5.92],3.4],['akses belakang',[-.7,1.7,-4.65],2.0]]},
  {k:'barang-lampu-jalan-la42', lampu:true, detail:[['lantern',[0,4.39,0],.43],['kaki',[0,.45,0],.56]]},
  {k:'barang-lampu-jalan-ganda-la42', lampu:true, detail:[['lengan ganda',[0,4.55,0],1.22],['kaki',[0,.45,0],.60]]},
  {k:'barang-sirene-kota-la42', detail:[['kepala sirene',[0,6.45,.40],.70],['kotak luar',[0,1.35,-.16],.42]]},
  {k:'gedung-gudang-kilang-la42', detail:[['pintu servis',[-.8,2.5,9.0],4.5],['clerestory',[0,7.04,0],5.6]]}
].map((a,i) => ({...a,obj:formaAktor(a.k,{induk:STUDIO,benih:240+i,kotor:.5,halus:14,nyala:.6})}));
const SIPIL_SEMUA = SIPIL24.map(a=>a.obj);
function sipilBidik(a,label,o={}) {
  const b={ket:a.k+' — '+label,set:'studio',pal:o.pal||'siang',tampil:[a.obj],semua:SIPIL_SEMUA,kam:[0,5,10],lihat:[0,1,0],fov:40};
  b.siap=()=>{
    kotaNyala(a.obj,o.lampu||0);
    a.obj.updateMatrixWorld(true);
    const bb=new THREE.Box3().setFromObject(a.obj);
    const c=o.target?V3(...o.target):bb.getCenter(V3());
    const r=o.radius||bb.getBoundingSphere(new THREE.Sphere()).radius;
    const az=(o.az??38)*DEG,el=(o.el??18)*DEG;
    const fh=2*Math.atan(Math.tan(20*DEG)*9/16);
    const d=r/Math.sin(fh/2)*1.12;
    b.kam=[c.x+d*Math.cos(el)*Math.sin(az),c.y+d*Math.sin(el),c.z+d*Math.cos(el)*Math.cos(az)];
    b.lihat=[c.x,c.y,c.z];
    b.bay=[c.x,c.y,c.z,Math.max(4,r*1.4),Math.max(30,r*4)];
  };
  return b;
}
const SIPIL_BIDIK=[];
for(const a of SIPIL24) {
  SIPIL_BIDIK.push(sipilBidik(a,'¾ depan'));
  SIPIL_BIDIK.push(sipilBidik(a,'¾ belakang',{az:218}));
  SIPIL_BIDIK.push(sipilBidik(a,'atap / atas',{az:30,el:72}));
  SIPIL_BIDIK.push(sipilBidik(a,'senja / blackout',{pal:'senja',lampu:0}));
  SIPIL_BIDIK.push(sipilBidik(a,'senja / nyala',{pal:'senja',lampu:1}));
  for(const [label,target,radius] of a.detail)
    SIPIL_BIDIK.push(sipilBidik(a,label,{target,radius}));
}
ujiPasang(SIPIL_BIDIK);
