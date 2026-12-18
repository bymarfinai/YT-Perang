/* Episode 037 — independent civilian studio fixtures. */
{const lama=SCENE.muat;SCENE.muat=()=>Promise.all([lama(),formaSiap()]);}
const P037_DEF=[["barang-miniatur-jet-sipil",10,[0,0.19,0.13],0.16,[0,0.13,0],0.16],["perabot-kursi-penumpang-retro",3,[0,0.8,0.1],0.4,[0,0.2,0],0.38],["barang-lilin-penghormatan",12,[0,0.27,0],0.08,[0,0.035,0],0.08],["barang-tongkat-jalan-kayu",3,[0.075,0.94,0],0.16,[0,0.055,0],0.09],["barang-lampu-jalan-natrium-retro",0.65,[0,6.77,1.13],0.5,[0,0.35,0],0.45],["fasad-paviliun-publik-retro",0.3,[0,2.8,3.5],3.4,[-5,5.8,-1.15],2.3]];
const P037_PIVOT={};
const P037_AS=P037_DEF.map(([k,s,target,r,target2,r2],i)=>({k,s,target,r,target2,r2,obj:formaAktor(k,{induk:STUDIO,s,benih:370+i,kotor:0,halus:22})}));
const P037_ALL=P037_AS.map(a=>a.obj);
function p037Bidik(a,label,o={}){
 const b={ket:a.k+' — '+label+' (s='+a.s+')',set:'studio',pal:o.pal||'siang',tampil:[a.obj],semua:P037_ALL,fov:40,kam:[0,5,10],lihat:[0,1,0]};
 b.siap=()=>{
  a.obj.userData.malam(o.lampu||0);
  lampuProperti037(a.obj,o.lampu||0);
  a.obj.updateMatrixWorld(true);
  const bb=new THREE.Box3().setFromObject(a.obj);
  const c=o.detail?V3(...(o.detail===2?a.target2:a.target)).multiplyScalar(a.s):bb.getCenter(V3());
  const r=o.detail?(o.detail===2?a.r2:a.r)*a.s:bb.getBoundingSphere(new THREE.Sphere()).radius;
  const az=(o.az??38)*DEG,el=(o.el??22)*DEG,fh=2*Math.atan(Math.tan(20*DEG)*9/16),d=r/Math.sin(fh/2)*1.12;
  b.kam=[c.x+d*Math.cos(el)*Math.sin(az),c.y+d*Math.sin(el),c.z+d*Math.cos(el)*Math.cos(az)];
  b.lihat=[c.x,c.y,c.z];b.bay=[c.x,c.y,c.z,Math.max(4,r*1.4),Math.max(30,r*4)];
 };return b;
}
const P037_B=[];
for(const a of P037_AS){
 P037_B.push(p037Bidik(a,'¾ depan'),p037Bidik(a,'¾ belakang',{az:218}),p037Bidik(a,'atas',{el:72}),p037Bidik(a,'senja / padam',{pal:'senja'}),p037Bidik(a,'detail 1',{detail:1,el:35}),p037Bidik(a,'detail 2',{detail:2,az:145,el:35}));
 if(['barang-lilin-penghormatan','barang-lampu-jalan-natrium-retro','fasad-paviliun-publik-retro'].includes(a.k))P037_B.push(p037Bidik(a,'senja / nyala',{pal:'senja',lampu:1}));
 if(a.k==='barang-miniatur-jet-sipil')P037_B.push(p037Bidik(a,'samping',{az:90,el:8}),p037Bidik(a,'¾ rendah',{el:4}));
}
ujiPasang(P037_B);
