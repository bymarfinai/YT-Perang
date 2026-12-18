/* 031 — native fixture prepared, visual approval pending.
GLB_UJI=motion/pustaka/glb-lisbon-031.txt UJI_JS=motion/pustaka/uji-lisbon-031.js motion/tools/uji-aset.sh 002-ghost-army forma */
{const lama=SCENE.muat;SCENE.muat=()=>Promise.all([lama(),formaSiap()]);}
const K31=[
 ['fasad-kafe-lisbon-1941',[[0,2.8,4.8,4.5],[-3.1,10.5,-2,2.0]]],
 ['fasad-rumah-azulejo-lisbon',[[0,7.65,4.6,3.5],[1.75,13.15,-2.65,2.0]]],
 ['perabot-meja-kafe-lisbon',[[0,.76,0,.52],[0,.20,0,.38]]],
 ['barang-payung-kafe-klasik',[[0,2.45,0,1.4],[0,1.84,0,.65]]],
 ['barang-lampu-jalan-lisbon',[[0,3.76,0,.34],[0,.33,0,.36]]],
 ['barang-buku-panduan-wisata',[[0,.039,0,.14],[0,.019,0,.13]]],
 ['barang-buku-jadwal-kereta',[[0,.018,0,.17],[0,.015,0,.12]]],
 ['barang-map-dokumen-klasik',[[0,.023,0,.18],[.08,.003,-.166,.08]]],
 ['barang-amplop-surat-klasik',[[0,.009,0,.13],[0,.006,0,.10]]],
 ['barang-stempel-kantor-klasik',[[0,.08,0,.055],[0,.019,0,.05]]],
 ['barang-medali-perak-pajangan',[[0,.060,.039,.052],[0,.05,-.05,.06]]],
 ['barang-medali-emas-pajangan',[[0,.060,.039,.052],[0,.05,-.05,.06]]],
 ['barang-token-orang-kertas',[[0,.085,0,.05],[0,.005,0,.05]]]
];
const A31=K31.map(([k,detail],i)=>({k,detail,obj:formaAktor(k,{induk:STUDIO,benih:3100+i,kotor:0,halus:18,nyala:k.startsWith('fasad-')?.6:0})}));
const ALL31=A31.map(a=>a.obj);
function lampu31(g,v){
 g.userData.malam(v);
 const p=g.userData.parts?.lamps;
 if(p)p.traverse(m=>{if(m.isMesh&&m.material.emissive)m.material.emissiveIntensity=2.1*v;});
}
function shot31(a,label,o={}){
 const b={ket:a.k+' — '+label,set:'studio',pal:o.pal||'siang',tampil:[a.obj],semua:ALL31,kam:[0,5,10],lihat:[0,1,0],fov:40};
 b.siap=()=>{
  lampu31(a.obj,o.lampu??0);
  a.obj.updateMatrixWorld(true);
  const bb=new THREE.Box3().setFromObject(a.obj);
  const c=o.detail?V3(...o.detail.slice(0,3)):bb.getCenter(V3());
  const r=o.detail?o.detail[3]:bb.getBoundingSphere(new THREE.Sphere()).radius;
  const rad=Math.PI/180,az=(o.az??38)*rad,el=(o.el??18)*rad;
  const hf=2*Math.atan(Math.tan(20*rad)*9/16),d=r/Math.sin(hf/2)*1.12;
  b.kam=[c.x+d*Math.cos(el)*Math.sin(az),c.y+d*Math.sin(el),c.z+d*Math.cos(el)*Math.cos(az)];
  b.lihat=[c.x,c.y,c.z];b.bay=[c.x,c.y,c.z,Math.max(4,r*1.4),Math.max(30,r*4)];
 };return b;
}
const S31=[];
for(const a of A31){
 S31.push(shot31(a,'¾ depan'),shot31(a,'¾ belakang',{az:218}),shot31(a,'atas',{az:30,el:72}),shot31(a,'senja mati',{pal:'senja',lampu:0}),shot31(a,'senja nyala',{pal:'senja',lampu:1}));
 S31.push(shot31(a,'detail 1',{detail:a.detail[0],el:55}),shot31(a,'detail 2',{detail:a.detail[1],az:218,el:35}));
}
ujiPasang(S31);
