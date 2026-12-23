/* Episode 024 — consolidated asset studio fixture; only prepared, native rendering deferred.
GLB_UJI=motion/pustaka/glb-eps024-lengkap.txt UJI_JS=motion/pustaka/uji-eps024-lengkap.js motion/tools/uji-aset.sh 002-ghost-army forma */
{ const lama=SCENE.muat; SCENE.muat=()=>Promise.all([lama(),formaSiap()]); }
const LA24_DATA=[
  ['bioskop-rialto',[[0,4.7,16.4,5],[0,1.6,14.1,2]]],
  ['fasad-kafetaria-broadway',[[0,6.3,9,4],[0,2,10,3]]],
  ['gedung-sudut-moderne',[[8.1,11.65,5.7,3],[5,5,7.4,4]]],
  ['fasad-toko-foto-deco',[[1.2,1.78,7.05,1.3],[0,4.91,6.19,4.8]]],
  ['gedung-hotel-bata',[[0,3.87,8.68,4],[0,16.5,8.7,6]]],
  ['gedung-menara-deco-la',[[0,52.1,5.2,5],[0,4.52,12.18,5]]],
  ['gedung-komersial-prewar-la',[[0,20.5,0,7],[-6.9,3.97,10.68,4]]],
  ['fasad-rumah-spanish-la42',[[0,1.8,4.85,2],[3.25,4.4,-1.8,2]]],
  ['fasad-rumah-craftsman-la42',[[0,1.65,5.92,3.4],[-.7,1.7,-4.65,2]]],
  ['barang-lampu-jalan-la42',[[0,4.39,0,.43],[0,.45,0,.56]]],
  ['barang-lampu-jalan-ganda-la42',[[0,4.55,0,1.22],[0,.45,0,.60]]],
  ['barang-sirene-kota-la42',[[0,6.45,.40,.70],[0,1.35,-.16,.42]]],
  ['gedung-gudang-kilang-la42',[[.8,2.5,9,4.5],[0,7.04,0,5.6]]],
  ['barang-lampu-sorot-la42',[[0,1.68,.43,.80],[0,.35,0,1.0]]],
  ['kendaraan-radio-la42',[[0,1.65,2.6,1.2],[0,1.77,-2.5,1.2]]],
  ['perabot-konsol-radar-la42',[[0,1.35,.36,.48],[0,.55,-.33,.5]]],
  ['barang-tangki-industri-la42',[[0,4.95,0,3.2],[0,2.0,3.14,1.5]]],
  ['barang-tiang-utilitas-la42',[[0,5.7,0,1.2],[0,1.7,.16,.4]]],
  ['barang-kamera-pers-la42',[[0,1.6,.4,.4],[0,1.3,0,.4]]],
  ['barang-siluet-meriam-la42',[[0,1.0,0,1.0],[0,.25,0,1.0]]]
];
const LA24_ACT=LA24_DATA.map(([k,detail],i)=>({
  k,detail,obj:formaAktor(k,{induk:STUDIO,benih:2400+i,kotor:.5,halus:14,nyala: /^(bioskop|fasad|gedung)/.test(k)?.6:0,
    ...(k==='barang-lampu-sorot-la42'?{poros:{head:[0,1.68,0]}}:{})})
}));
const LA24_ALL=LA24_ACT.map(a=>a.obj);
function la24Shot(a,label,o={}){
  const b={ket:a.k+' — '+label,set:'studio',pal:o.pal||'siang',tampil:[a.obj],semua:LA24_ALL,kam:[0,5,10],lihat:[0,1,0],fov:40};
  b.siap=()=>{
    (a.k==='bioskop-rialto'?bioskopNyala:kotaNyala)(a.obj,o.lampu??0);
    const head=a.obj.userData.parts?.head;
    if(head)head.rotation.x=o.pose??0;
    a.obj.updateMatrixWorld(true);
    const bb=new THREE.Box3().setFromObject(a.obj);
    const c=o.detail?V3(...o.detail.slice(0,3)):bb.getCenter(V3());
    const r=o.detail?o.detail[3]:bb.getBoundingSphere(new THREE.Sphere()).radius;
    const rad=Math.PI/180,az=(o.az??38)*rad,el=(o.el??18)*rad;
    const hf=2*Math.atan(Math.tan(20*rad)*9/16);
    const d=r/Math.sin(hf/2)*1.12;
    b.kam=[c.x+d*Math.cos(el)*Math.sin(az),c.y+d*Math.sin(el),c.z+d*Math.cos(el)*Math.cos(az)];
    b.lihat=[c.x,c.y,c.z];
    b.bay=[c.x,c.y,c.z,Math.max(4,r*1.4),Math.max(30,r*4)];
  };
  return b;
}
const LA24_BIDIK=[];
for(const a of LA24_ACT){
  LA24_BIDIK.push(la24Shot(a,'¾ depan'));
  LA24_BIDIK.push(la24Shot(a,'¾ belakang',{az:218}));
  LA24_BIDIK.push(la24Shot(a,'atap/atas',{az:30,el:72}));
  LA24_BIDIK.push(la24Shot(a,'senja mati',{pal:'senja',lampu:0}));
  LA24_BIDIK.push(la24Shot(a,'senja nyala',{pal:'senja',lampu:1}));
  LA24_BIDIK.push(la24Shot(a,'detail 1',{detail:a.detail[0]}));
  LA24_BIDIK.push(la24Shot(a,'detail 2',{detail:a.detail[1],az:218}));
  if(a.k==='barang-lampu-sorot-la42')LA24_BIDIK.push(la24Shot(a,'pose kepala dekoratif',{pose:.30}));
}
ujiPasang(LA24_BIDIK);
