/* Episode 033 — original studio fixture; no renderer changes. */
{const lama=SCENE.muat;SCENE.muat=()=>Promise.all([lama(),formaSiap()]);}
const P033_DEF=[["kapal-vasa-1628",0.11,[0,13,-24],8,[5.3,7.2,0],4],["kapal-vasa-bangkai",0.16,[0,9,-22],8,[0,9,1],7],["kapal-vasa-museum",0.16,[0,13,-24],8,[0,10,-10],6],["kapal-ponton-vasa",0.37,[1.7,5,0],4,[0,4,-5.8],3],["barang-pelampung-laut-klasik",2,[0,1.2,0],0.7,[0,2.1,0],0.6],["barang-motor-mini-roda-kecil",20,[0,0.11,0],0.12,[0,0.036,0.13],0.05],["perabot-dudukan-kapal-museum",0.7,[2.3,1.7,0],2,[3.8,0.5,0],1.3],["perabot-platform-museum-kapal",0.44,[5.1,2,-4.5],3,[0,4.6,0],3],["barang-bollard-dermaga-kayu",3,[0,0.65,0],0.45,[0,0.25,0],0.45]];
const P033_PIVOT={'kapal-vasa-1628':{rudder:[0,4.5,-23.5]},'kapal-vasa-bangkai':{rudder:[0,4.5,-23.5]},'kapal-vasa-museum':{rudder:[0,4.5,-23.5]},'barang-motor-mini-roda-kecil':{fl:[0,.036,.13],rl:[0,.036,-.13]}};
const P033_AS=P033_DEF.map(([k,s,target,r,target2,r2],i)=>({k,s,target,r,target2,r2,obj:formaAktor(k,{induk:STUDIO,s,benih:330+i,kotor:0,halus:k.startsWith('kapal-vasa')?18:24,poros:P033_PIVOT[k]})}));
const P033_ALL=P033_AS.map(a=>a.obj);
function p033Bidik(a,label,o={}){
 const b={ket:a.k+' — '+label+' (s='+a.s+')',set:'studio',pal:o.pal||'siang',tampil:[a.obj],semua:P033_ALL,fov:40,kam:[0,5,10],lihat:[0,1,0]};
 b.siap=()=>{
  const p=a.obj.userData.parts;
  if(p.rudder)vasaKemudi033(a.obj,o.pose?.2:0);
  if(p.fl)motorMiniGulir033(a.obj,o.pose?1.1:0);
  a.obj.userData.malam(0);a.obj.updateMatrixWorld(true);
  const bb=new THREE.Box3().setFromObject(a.obj),c=o.detail?V3(...(o.detail===2?a.target2:a.target)).multiplyScalar(a.s):bb.getCenter(V3());
  const r=o.detail?(o.detail===2?a.r2:a.r)*a.s:bb.getBoundingSphere(new THREE.Sphere()).radius;
  const az=(o.az??38)*DEG,el=(o.el??22)*DEG,fh=2*Math.atan(Math.tan(20*DEG)*9/16),d=r/Math.sin(fh/2)*1.12;
  b.kam=[c.x+d*Math.cos(el)*Math.sin(az),c.y+d*Math.sin(el),c.z+d*Math.cos(el)*Math.cos(az)];
  b.lihat=[c.x,c.y,c.z];b.bay=[c.x,c.y,c.z,Math.max(4,r*1.4),Math.max(30,r*4)];
 };return b;
}
const P033_B=[];
for(const a of P033_AS){
 P033_B.push(p033Bidik(a,'¾ depan'),p033Bidik(a,'¾ belakang',{az:218}),p033Bidik(a,'atas',{el:72}),p033Bidik(a,'senja / padam',{pal:'senja'}),p033Bidik(a,'detail 1',{detail:1,az:210,el:20}),p033Bidik(a,'detail 2',{detail:2,az:90,el:25}));
 if(P033_PIVOT[a.k])P033_B.push(p033Bidik(a,'uji part',{pose:true,detail:1}),p033Bidik(a,'samping',{az:90,el:8}),p033Bidik(a,'¾ rendah',{az:38,el:4}));
}
ujiPasang(P033_B);
