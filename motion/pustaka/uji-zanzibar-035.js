/* Episode 035 — original studio fixture. */
{const lama=SCENE.muat;SCENE.muat=()=>Promise.all([lama(),formaSiap()]);}
const P035_DEF=[["gedung-istana-swahili",0.32,[0,2,5],2.8,[4,11.7,-2.5],3],["fasad-beranda-swahili",0.4,[0,4.2,1.4],2.5,[5,7.1,1.4],2],["fasad-kantor-kolonial-zanzibar",0.53,[0,2.2,4],2,[3,7.5,-1.3],2],["menara-jam-pesisir-klasik",0.42,[0,11.1,2.5],2.2,[0,5.6,2.3],1.8],["perabot-kursi-takhta-ukir",2.4,[0,1.4,-0.27],0.75,[0,2.04,-0.39],0.55],["barang-tagihan-klasik",9,[0,0.003,0],0.28,[0,0.003,0.1],0.16],["barang-papan-banding-sepakbola",6,[0,0.2,0],0.35,[0,0.034,0],0.27]];
const P035_PIVOT={"barang-papan-banding-sepakbola":{"bar0":[-0.12,0.034,0],"bar1":[0.12,0.034,0]},"menara-jam-pesisir-klasik":{"hour0":[0,11.15,2.55],"minute0":[0,11.15,2.6],"hour1":[2.55,11.15,1.5614246689128752e-16],"minute1":[2.6,11.15,1.5920408388915593e-16],"hour2":[3.1228493378257504e-16,11.15,-2.55],"minute2":[3.1840816777831187e-16,11.15,-2.6],"hour3":[-2.55,11.15,-4.684274006738625e-16],"minute3":[-2.6,11.15,-4.776122516674677e-16]}};
const P035_AS=P035_DEF.map(([k,s,target,r,target2,r2],i)=>({k,s,target,r,target2,r2,obj:formaAktor(k,{induk:STUDIO,s,benih:350+i,kotor:0,halus:20,poros:P035_PIVOT[k]})}));
const P035_ALL=P035_AS.map(a=>a.obj);
function p035Bidik(a,label,o={}){
 const b={ket:a.k+' — '+label+' (s='+a.s+')',set:'studio',pal:o.pal||'siang',tampil:[a.obj],semua:P035_ALL,fov:40,kam:[0,5,10],lihat:[0,1,0]};
 b.siap=()=>{
  if(a.obj.userData.parts.bar0)papanBanding035(a.obj,o.pose?.5:1);
  if(a.obj.userData.parts.hour0)jamPose035(a.obj,o.pose?1.2:.5,o.pose?2.4:1.3);
  a.obj.userData.malam(o.lampu||0);lampuZanzibar035(a.obj,o.lampu||0);a.obj.updateMatrixWorld(true);
  const bb=new THREE.Box3().setFromObject(a.obj),c=o.detail?V3(...(o.detail===2?a.target2:a.target)).multiplyScalar(a.s):bb.getCenter(V3());
  const r=o.detail?(o.detail===2?a.r2:a.r)*a.s:bb.getBoundingSphere(new THREE.Sphere()).radius;
  const az=(o.az??38)*DEG,el=(o.el??22)*DEG,fh=2*Math.atan(Math.tan(20*DEG)*9/16),d=r/Math.sin(fh/2)*1.12;
  b.kam=[c.x+d*Math.cos(el)*Math.sin(az),c.y+d*Math.sin(el),c.z+d*Math.cos(el)*Math.cos(az)];
  b.lihat=[c.x,c.y,c.z];b.bay=[c.x,c.y,c.z,Math.max(4,r*1.4),Math.max(30,r*4)];
 };return b;
}
const P035_B=[];
for(const a of P035_AS){
 P035_B.push(p035Bidik(a,'¾ depan'),p035Bidik(a,'¾ belakang',{az:218}),p035Bidik(a,'atas',{el:72}),p035Bidik(a,'senja / padam',{pal:'senja'}),p035Bidik(a,'detail 1',{detail:1,el:35}),p035Bidik(a,'detail 2',{detail:2,az:145,el:35}));
 if(a.k==='gedung-istana-swahili')P035_B.push(p035Bidik(a,'senja / nyala',{pal:'senja',lampu:1}));
 if(P035_PIVOT[a.k])P035_B.push(p035Bidik(a,'uji part',{pose:true,detail:1}));
}
ujiPasang(P035_B);
