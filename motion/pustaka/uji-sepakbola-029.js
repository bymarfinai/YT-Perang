/* Episode 029 — fixture aset, native visual belum dijalankan.
GLB_UJI=motion/pustaka/glb-sepakbola-029.txt UJI_JS=motion/pustaka/uji-sepakbola-029.js motion/tools/uji-aset.sh 002-ghost-army forma */
{const lama=SCENE.muat;SCENE.muat=()=>Promise.all([lama(),formaSiap()]);}
const K29=[
 ['tribun-stadion-1969',[[0,2.1,0,2.8],[0,3.5,-4.5,3.0]]],
 ['tribun-stadion-atap-1969',[[0,2.3,0,3.0],[0,4.6,0,3.4]]],
 ['barang-bola-kulit-1969',[[0,.11,0,.11],[0,.16,0,.07]]],
 ['barang-gawang-sepakbola-klasik',[[3.66,1.22,0,1.4],[0,1.0,-.8,1.0]]],
 ['menara-lampu-stadion-klasik',[[0,14.45,.5,1.9],[0,1.0,0,1.1]]],
 ['barang-papan-skor-stadion',[[0,5.9,.34,4.6],[0,5.9,-.36,2.7]]],
 ['fasad-rumah-adobe-honduras',[[0,1.5,3.0,2.7],[-2.1,3.5,-3.6,2.0]]],
 ['fasad-rumah-papan-honduras',[[0,1.45,3.1,2.1],[1.56,1.45,-2.95,1.3]]],
 ['tanaman-jagung-dewasa',[[0,1.12,0,.48],[0,2.03,0,.30]]],
 ['barang-palu-sidang-klasik',[[0,.14,0,.18],[0,.045,0,.17]]],
 ['barang-papan-pengumuman-desa',[[0,1.48,.10,.58],[0,1.48,-.10,.59]]]
];
const A29=K29.map(([k,detail],i)=>({k,detail,obj:formaAktor(k,{induk:STUDIO,benih:2900+i,kotor:0,halus:18,nyala:0,
 ...(k==='barang-palu-sidang-klasik'?{poros:{palu:[0,.14,0]}}:{})})}));
const ALL29=A29.map(a=>a.obj);
function lampu29(g,v){
 g.userData.malam(v);
 const p=g.userData.parts?.lamps;
 if(p)p.traverse(m=>{if(m.isMesh&&m.material.emissive)m.material.emissiveIntensity=2.1*v;});
}
function shot29(a,label,o={}){
 const b={ket:a.k+' — '+label,set:'studio',pal:o.pal||'siang',tampil:[a.obj],semua:ALL29,kam:[0,5,10],lihat:[0,1,0],fov:40};
 b.siap=()=>{
  lampu29(a.obj,o.lampu??0);
  const p=a.obj.userData.parts;
  if(p.palu)p.palu.rotation.x=o.pose??0;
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
const S29=[];
for(const a of A29){
 S29.push(shot29(a,'¾ depan'),shot29(a,'¾ belakang',{az:218}),shot29(a,'atas',{az:30,el:72}),shot29(a,'senja mati',{pal:'senja',lampu:0}),shot29(a,'senja nyala',{pal:'senja',lampu:1}));
 S29.push(shot29(a,'detail 1',{detail:a.detail[0]}),shot29(a,'detail 2',{detail:a.detail[1],az:218}));
 if(a.k==='barang-palu-sidang-klasik')S29.push(shot29(a,'uji pivot palu',{pose:.35,detail:a.detail[0]}));
}
ujiPasang(S29);
