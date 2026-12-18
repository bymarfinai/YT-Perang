/* Episode 036 — original studio fixture. */
{const lama=SCENE.muat;SCENE.muat=()=>Promise.all([lama(),formaSiap()]);}
const P036_DEF=[["gedung-sayap-kastil-colditz",0.25,[0,2.4,5],2.8,[5,14,4.35],3],["gedung-kapel-renaisans-colditz",0.25,[0,4.5,6.5],3,[-3.5,16,-2.8],3],["pesawat-layang-colditz-pajangan",0.6,[0,1.1,1.8],1.5,[2.5,1.4,0],2],["barang-rangka-sayap-pameran",2.4,[0,0.37,0],0.65,[0.69,0.17,0],0.35],["barang-bak-mandi-enamel",2.5,[0,0.55,0],0.7,[0.27,0.15,0.53],0.35],["barang-panci-enamel-klasik",9,[0,0.25,0],0.25,[0.25,0.23,0],0.13],["barang-kuas-kayu-klasik",18,[0,0.03,0.1],0.1,[0,0.03,0.04],0.05],["barang-tumpuk-papan-ranjang",2.5,[0,0.2,0.6],0.45,[0,0.3,0],0.45],["perabot-meja-bengkel-kayu",2.5,[-0.65,1,0.32],0.45,[0,0.25,0],0.75]];
const P036_PIVOT={};
const P036_AS=P036_DEF.map(([k,s,target,r,target2,r2],i)=>({k,s,target,r,target2,r2,obj:formaAktor(k,{induk:STUDIO,s,benih:360+i,kotor:0,halus:20})}));
const P036_ALL=P036_AS.map(a=>a.obj);
function p036Bidik(a,label,o={}){
 const b={ket:a.k+' — '+label+' (s='+a.s+')',set:'studio',pal:o.pal||'siang',tampil:[a.obj],semua:P036_ALL,fov:40,kam:[0,5,10],lihat:[0,1,0]};
 b.siap=()=>{
  a.obj.userData.malam(0);a.obj.updateMatrixWorld(true);
  const bb=new THREE.Box3().setFromObject(a.obj),c=o.detail?V3(...(o.detail===2?a.target2:a.target)).multiplyScalar(a.s):bb.getCenter(V3());
  const r=o.detail?(o.detail===2?a.r2:a.r)*a.s:bb.getBoundingSphere(new THREE.Sphere()).radius;
  const az=(o.az??38)*DEG,el=(o.el??22)*DEG,fh=2*Math.atan(Math.tan(20*DEG)*9/16),d=r/Math.sin(fh/2)*1.12;
  b.kam=[c.x+d*Math.cos(el)*Math.sin(az),c.y+d*Math.sin(el),c.z+d*Math.cos(el)*Math.cos(az)];
  b.lihat=[c.x,c.y,c.z];b.bay=[c.x,c.y,c.z,Math.max(4,r*1.4),Math.max(30,r*4)];
 };return b;
}
const P036_B=[];
for(const a of P036_AS){
 P036_B.push(p036Bidik(a,'¾ depan'),p036Bidik(a,'¾ belakang',{az:218}),p036Bidik(a,'atas',{el:72}),p036Bidik(a,'senja',{pal:'senja'}),p036Bidik(a,'detail 1',{detail:1,el:35}),p036Bidik(a,'detail 2',{detail:2,az:145,el:35}));
 if(a.k==='pesawat-layang-colditz-pajangan')P036_B.push(p036Bidik(a,'samping',{az:90,el:8}),p036Bidik(a,'¾ rendah',{el:4}));
}
ujiPasang(P036_B);
