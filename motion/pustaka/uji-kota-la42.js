/* Studio uji aset LA 1942 — ditunda sampai template Motion-format tersedia.
   GLB_UJI=motion/pustaka/glb-kota-la42.txt UJI_JS=motion/pustaka/uji-kota-la42.js motion/tools/uji-aset.sh 002-ghost-army forma */
{const lama=SCENE.muat;SCENE.muat=()=>Promise.all([lama(),formaSiap()]);}
const K24=['fasad-kafetaria-broadway','gedung-sudut-moderne','bioskop-rialto','fasad-toko'];
const A24=K24.map((k,i)=>formaAktor(k,{induk:STUDIO,benih:24+i,kotor:.5,halus:30,nyala:.6}));
function shot24(ket,obj,opt={}){
 const b={ket,set:'studio',pal:opt.pal||'siang',tampil:[obj],semua:A24,kam:[0,5,10],lihat:[0,1,0]};
 b.siap=()=>{
  kotaNyala(obj,opt.nyala||0);obj.updateMatrixWorld(true);
  const bb=new THREE.Box3().setFromObject(obj),c=bb.getCenter(V3()),r=bb.getBoundingSphere(new THREE.Sphere()).radius;
  if(opt.detail){b.kam=opt.detail[0];b.lihat=opt.detail[1];b.bay=[b.lihat[0],0,b.lihat[2],12,60];return;}
  const a=(opt.az??35)*DEG,e=(opt.el??16)*DEG,fh=2*Math.atan(Math.tan(40*DEG/2)*9/16),d=r/Math.sin(fh/2)*(opt.k??.82);
  b.kam=[c.x+d*Math.cos(e)*Math.sin(a),c.y+d*Math.sin(e),c.z+d*Math.cos(e)*Math.cos(a)];b.lihat=[c.x,c.y,c.z];b.bay=[c.x,c.y,c.z,Math.max(4,r*1.3),Math.max(30,r*4)];
 };return b;
}
const S24=[];
for(let i=0;i<2;i++){
 const g=A24[i],n=K24[i];
 for(const [label,opts] of [['depan',{az:0,el:6}],['3/4',{az:38,el:15}],['sisi',{az:90,el:8}],['sisi lain',{az:-90,el:8}],['belakang',{az:180,el:12}],['atap',{az:30,el:58}],['senja nyala',{az:32,el:8,pal:'senja',nyala:1}],['blackout',{az:32,el:8,pal:'senja',nyala:0}]]) S24.push(shot24(n+' — '+label,g,opts));
 S24.push(shot24(n+' — detail utama',g,{detail:i===0?[[1,5.5,17],[0,5.6,9]]:[[13,5.7,16],[6.5,5,7.4]]}));
 S24.push(shot24(n+' — detail kecil',g,{detail:i===0?[[2,2,15],[0,2,10]]:[[13,2.3,1],[9,2.7,-1]]}));
}
S24.push(shot24('Pembanding Rialto',A24[2]),shot24('Pembanding fasad-toko',A24[3]));ujiPasang(S24);
