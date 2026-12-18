/* Episode 038 — independent studio fixtures. */
{const lama=SCENE.muat;SCENE.muat=()=>Promise.all([lama(),formaSiap()]);}
const P038_DEF=[["perabot-terminal-crt-retro",5,[0,0.25,0.22],0.29,[0,0.09,0.34],0.3],["barang-lampu-peringatan-merah-retro",6,[0,0.22,0],0.18,[0,0.05,0],0.16],["barang-kandang-anjing-kayu",2.2,[0,0.67,0.68],0.6,[0,1.32,0],0.65],["barang-rantai-longgar",7,[0,0.025,-0.2],0.19,[0.23,0.02,0.1],0.12],["barang-papan-awas-anjing",3,[0,1.43,0.07],0.52,[0,0.12,0],0.25],["barang-koran-sejarah-1993",6,[0,0.012,0],0.36,[0,0.012,0.16],0.22]];
const P038_PIVOT={};
const P038_AS=P038_DEF.map(([k,s,target,r,target2,r2],i)=>({k,s,target,r,target2,r2,obj:formaAktor(k,{induk:STUDIO,s,benih:380+i,kotor:0,halus:22})}));
const P038_ALL=P038_AS.map(a=>a.obj);
function p038Bidik(a,label,o={}){
 const b={ket:a.k+' — '+label+' (s='+a.s+')',set:'studio',pal:o.pal||'siang',tampil:[a.obj],semua:P038_ALL,fov:40,kam:[0,5,10],lihat:[0,1,0]};
 b.siap=()=>{
  a.obj.userData.malam(o.lampu||0);
  lampuPeringatan038(a.obj,o.lampu||0);
  a.obj.updateMatrixWorld(true);
  const bb=new THREE.Box3().setFromObject(a.obj);
  const c=o.detail?V3(...(o.detail===2?a.target2:a.target)).multiplyScalar(a.s):bb.getCenter(V3());
  const r=o.detail?(o.detail===2?a.r2:a.r)*a.s:bb.getBoundingSphere(new THREE.Sphere()).radius;
  const az=(o.az??38)*DEG,el=(o.el??22)*DEG,fh=2*Math.atan(Math.tan(20*DEG)*9/16),d=r/Math.sin(fh/2)*1.12;
  b.kam=[c.x+d*Math.cos(el)*Math.sin(az),c.y+d*Math.sin(el),c.z+d*Math.cos(el)*Math.cos(az)];
  b.lihat=[c.x,c.y,c.z];b.bay=[c.x,c.y,c.z,Math.max(4,r*1.4),Math.max(30,r*4)];
 };return b;
}
const P038_B=[];
for(const a of P038_AS){
 P038_B.push(p038Bidik(a,'¾ depan'),p038Bidik(a,'¾ belakang',{az:218}),p038Bidik(a,'atas',{el:72}),p038Bidik(a,'senja / padam',{pal:'senja'}),p038Bidik(a,'detail 1',{detail:1,el:35}),p038Bidik(a,'detail 2',{detail:2,az:145,el:35}));
 if(a.k==='barang-lampu-peringatan-merah-retro')P038_B.push(p038Bidik(a,'senja / nyala',{pal:'senja',lampu:1}));
}
ujiPasang(P038_B);
