/* Episode 034 — original studio fixture. */
{const lama=SCENE.muat;SCENE.muat=()=>Promise.all([lama(),formaSiap()]);}
const P034_DEF=[["kapal-selam-whiskey-pajangan",0.12,[0,9,0],5,[2.8,5.2,20],4],["barang-miniatur-kapal-selam",65,[0,0.025,0],0.05,[0,0.04,0],0.025],["barang-motor-mini-klasik",35,[0,0.065,0],0.08,[0.02,0.055,-0.015],0.04],["barang-peti-suku-cadang",3,[0,0.4,0.3],0.6,[0,0.27,0.35],0.4],["barang-papan-bengkel-tutup",15,[0,0.125,0],0.15,[0,0.08,0],0.1],["barang-bollard-dermaga-besi",3,[0,0.55,0],0.5,[0.35,0.25,0.2],0.35]];
const P034_PIVOT={'barang-motor-mini-klasik':{fl:[0,.024,.061],rl:[0,.024,-.061],panel:[.018,.055,-.015]},'barang-peti-suku-cadang':{tutup:[0,.45,-.31]}};
const P034_AS=P034_DEF.map(([k,s,target,r,target2,r2],i)=>({k,s,target,r,target2,r2,obj:formaAktor(k,{induk:STUDIO,s,benih:340+i,kotor:0,halus:20,poros:P034_PIVOT[k]})}));
const P034_ALL=P034_AS.map(a=>a.obj);
function p034Bidik(a,label,o={}){
 const b={ket:a.k+' — '+label+' (s='+a.s+')',set:'studio',pal:o.pal||'siang',tampil:[a.obj],semua:P034_ALL,fov:40,kam:[0,5,10],lihat:[0,1,0]};
 b.siap=()=>{
  const p=a.obj.userData.parts;
  if(p.fl)motorMiniPose034(a.obj,o.pose?1.1:0,o.pose?1:0);
  if(p.tutup)petiPose034(a.obj,o.pose?.2:0);
  a.obj.userData.malam(0);a.obj.updateMatrixWorld(true);
  const bb=new THREE.Box3().setFromObject(a.obj),c=o.detail?V3(...(o.detail===2?a.target2:a.target)).multiplyScalar(a.s):bb.getCenter(V3());
  const r=o.detail?(o.detail===2?a.r2:a.r)*a.s:bb.getBoundingSphere(new THREE.Sphere()).radius;
  const az=(o.az??38)*DEG,el=(o.el??22)*DEG,fh=2*Math.atan(Math.tan(20*DEG)*9/16),d=r/Math.sin(fh/2)*1.12;
  b.kam=[c.x+d*Math.cos(el)*Math.sin(az),c.y+d*Math.sin(el),c.z+d*Math.cos(el)*Math.cos(az)];
  b.lihat=[c.x,c.y,c.z];b.bay=[c.x,c.y,c.z,Math.max(4,r*1.4),Math.max(30,r*4)];
 };return b;
}
const P034_B=[];
for(const a of P034_AS){
 P034_B.push(p034Bidik(a,'¾ depan'),p034Bidik(a,'¾ belakang',{az:218}),p034Bidik(a,'atas',{el:72}),p034Bidik(a,'senja / padam',{pal:'senja'}),p034Bidik(a,'detail 1',{detail:1,el:35}),p034Bidik(a,'detail 2',{detail:2,az:145,el:35}));
 if(P034_PIVOT[a.k])P034_B.push(p034Bidik(a,'uji part',{pose:true,detail:1}),p034Bidik(a,'samping',{az:90,el:8}),p034Bidik(a,'¾ rendah',{el:4}));
}
ujiPasang(P034_B);
