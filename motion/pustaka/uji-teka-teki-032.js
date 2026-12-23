/* Episode 032 — original studio. No effect changes. */
{const lama=SCENE.muat;SCENE.muat=()=>Promise.all([lama(),formaSiap()]);}
const P032_DEF=[["gedung-bletchley-park",0.23,[0,5,7],4,[-7.7,9,6.85],3],["barang-bilik-telepon-london",2.5,[0,1.5,0.45],0.65,[0,2.15,0.45],0.6],["barang-mesin-enigma",12,[0,0.14,0.08],0.15,[0,0.25,-0.16],0.18],["barang-stopwatch-klasik",25,[0,0.03,0],0.065,[0,0.02,0.075],0.03],["barang-pensil-kayu",30,[-0.075,0.005,0],0.025,[0.078,0.005,0],0.023],["barang-tumpuk-koran",9,[0,0.082,0],0.18,[0,0.04,0.14],0.1],["barang-lapak-koran-london",2.1,[0,1.06,0.1],0.65,[0,0.56,0.37],0.5],["perabot-meja-tes-1940",3,[0,0.65,0.28],0.45,[0,0.18,-0.25],0.4],["barang-surat-bersegel",18,[0,0.01,0.018],0.045,[0,0.007,0],0.1]];
const P032_PIVOT={'barang-bilik-telepon-london':{daun:[-.42,0,.45]},'barang-mesin-enigma':{tutup:[0,.115,-.16]},'barang-stopwatch-klasik':{jarum:[0,.027,0],menit:[0,.027,0],tombol:[0,.012,.075]}};
const P032_AS=P032_DEF.map(([k,s,target,r,target2,r2],i)=>({k,s,target,r,target2,r2,obj:formaAktor(k,{induk:STUDIO,s,benih:320+i,kotor:0,halus:20,nyala:k==='gedung-bletchley-park'?.5:0,poros:P032_PIVOT[k]})}));
const P032_ALL=P032_AS.map(a=>a.obj);
function p032Bidik(a,label,o={}){
  const b={ket:a.k+' — '+label,set:'studio',pal:o.pal||'siang',tampil:[a.obj],semua:P032_ALL,fov:40,kam:[0,5,10],lihat:[0,1,0]};
  b.siap=()=>{
    const p=a.obj.userData.parts;
    if(p.daun)p.daun.rotation.y=o.pose?-0.95:0;
    if(p.tutup)p.tutup.rotation.x=o.pose?.25:0;
    if(p.jarum)stopwatchPutar032(a.obj,o.pose?15:0);
    a.obj.userData.malam(o.lampu||0);lampu032(a.obj,o.lampu||0);
    a.obj.updateMatrixWorld(true);
    const bb=new THREE.Box3().setFromObject(a.obj);
    const c=o.detail?V3(...(o.detail===2?a.target2:a.target)).multiplyScalar(a.s):bb.getCenter(V3());
    const r=o.detail?(o.detail===2?a.r2:a.r)*a.s:bb.getBoundingSphere(new THREE.Sphere()).radius;
    const az=(o.az??38)*DEG,el=(o.el??22)*DEG,fh=2*Math.atan(Math.tan(20*DEG)*9/16),d=r/Math.sin(fh/2)*1.12;
    b.kam=[c.x+d*Math.cos(el)*Math.sin(az),c.y+d*Math.sin(el),c.z+d*Math.cos(el)*Math.cos(az)];
    b.lihat=[c.x,c.y,c.z];b.bay=[c.x,c.y,c.z,Math.max(4,r*1.4),Math.max(30,r*4)];
  };return b;
}
const P032_B=[];
for(const a of P032_AS){
  P032_B.push(p032Bidik(a,'¾ depan'),p032Bidik(a,'¾ belakang',{az:218}),p032Bidik(a,'atas',{el:72}),p032Bidik(a,'senja / padam',{pal:'senja'}),p032Bidik(a,'detail 1',{detail:1,el:40}),p032Bidik(a,'detail 2',{detail:2,az:145,el:40}));
  if(['gedung-bletchley-park','barang-bilik-telepon-london','barang-mesin-enigma'].includes(a.k))P032_B.push(p032Bidik(a,'senja / nyala',{pal:'senja',lampu:1}));
  if(P032_PIVOT[a.k])P032_B.push(p032Bidik(a,'uji part',{pose:true,detail:1}));
}
ujiPasang(P032_B);
