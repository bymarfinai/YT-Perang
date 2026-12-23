/* Episode 027 — fixture aset; native visual belum dijalankan.
GLB_UJI=motion/pustaka/glb-kereta-027.txt UJI_JS=motion/pustaka/uji-kereta-027.js motion/tools/uji-aset.sh 002-ghost-army forma */
{const lama=SCENE.muat;SCENE.muat=()=>Promise.all([lama(),formaSiap()]);}
const K27=[
 ['barang-rel-kereta-klasik',[[.72,.42,0,.7],[0,.23,2.65,1.4]]],
 ['kendaraan-lokomotif-uap-klasik',[[0,2.48,4.18,1.3],[1.14,.78,2.4,1.0]]],
 ['kendaraan-tender-uap-klasik',[[0,2.5,0,2.2],[.89,1.6,-2.28,.9]]],
 ['kendaraan-gerbong-datar-klasik',[[1.12,.44,2.60,.7],[1.32,1.47,0,.5]]],
 ['kendaraan-sedan-1930',[[0,1.17,2.18,.85],[.79,1.68,.22,.75]]],
 ['gedung-bengkel-kereta-klasik',[[-3.1,2.8,10,3.0],[0,8.1,0,4.5]]],
 ['barang-derek-gantri-industri',[[-2.08,3.99,.70,.85],[2.86,2.8,0,1.4]]],
 ['barang-tenda-kanvas-klasik',[[0,.78,2.23,.9],[1.8,1.05,0,1.2]]],
 ['perabot-jam-meja-klasik',[[0,.4,.13,.36],[0,.78,0,.12]]],
 ['barang-miniatur-kereta-meriam',[[0,.65,0,1.4],[0,.14,1.39,.45]]]
];
const A27=K27.map(([k,detail],i)=>({k,detail,obj:formaAktor(k,{induk:STUDIO,benih:2700+i,kotor:.35,halus:14,nyala:k.startsWith('gedung-')?.6:0,
 ...(k==='perabot-jam-meja-klasik'?{poros:{hour:[0,.40,.145],minute:[0,.40,.155]}}:{})})}));
const ALL27=A27.map(a=>a.obj);
function lampu27(g,v){
 g.userData.malam(v);
 const p=g.userData.parts?.lamps;
 if(p)p.traverse(m=>{if(m.isMesh&&m.material.emissive)m.material.emissiveIntensity=2.1*v;});
}
function shot27(a,label,o={}){
 const b={ket:a.k+' — '+label,set:'studio',pal:o.pal||'siang',tampil:[a.obj],semua:ALL27,kam:[0,5,10],lihat:[0,1,0],fov:40};
 b.siap=()=>{
  lampu27(a.obj,o.lampu??0);
  const p=a.obj.userData.parts;
  if(p.hour)p.hour.rotation.z=o.pose??0;
  if(p.minute)p.minute.rotation.z=(o.pose??0)*2;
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
const S27=[];
for(const a of A27){
 S27.push(shot27(a,'¾ depan'),shot27(a,'¾ belakang',{az:218}),shot27(a,'atas',{az:30,el:72}),shot27(a,'senja mati',{pal:'senja',lampu:0}),shot27(a,'senja nyala',{pal:'senja',lampu:1}));
 S27.push(shot27(a,'detail 1',{detail:a.detail[0]}),shot27(a,'detail 2',{detail:a.detail[1],az:218}));
 if(a.k==='perabot-jam-meja-klasik')S27.push(shot27(a,'uji pivot jarum',{pose:.6,detail:a.detail[0]}));
}
ujiPasang(S27);
