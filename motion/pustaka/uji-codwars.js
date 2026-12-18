/* P9 / 025 Cod Wars — Gerbang 1. Original studio/palette/postprocess 002.
   GLB_UJI=motion/pustaka/glb-codwars.txt UJI_JS=motion/pustaka/uji-codwars.js motion/tools/uji-aset.sh 002-ghost-army forma
   All targets/pivots below are asset-local engine metres (x, z, -y) from kit-codwars.mjs.
   Runtime review requires the licensed original motion-format template; do not substitute a renderer.
*/
{
  const lama = SCENE.muat;
  SCENE.muat = () => Promise.all([lama(), formaSiap()]);
}

const P9_DEF = [
  {k:'kapal-penjaga-pantai-islandia', judul:'Penjaga pantai Islandia', s:.13, nyala:.65,
    poros:{radar:[0,20.2,8.19], prop:[0,1.8,-25.515]},
    detail:[['anjungan dan radar',[0,9.5,8.19],9],['buritan dan tali',[0,7,-20.5],9]], putar:{radar:['y',.65],prop:['z',.8]}},
  {k:'kapal-fregat-inggris', judul:'Fregat Inggris', s:.075, nyala:.65,
    poros:{radar:[0,24.1,14.69],prop:[0,2.115,-45.765],aftradar:[0,18.6,-30.51]},
    detail:[['anjungan dan tiang',[0,11,14.69],11],['buritan dan perlengkapan',[0,9,-38],12]], putar:{radar:['y',.65],prop:['z',.8]}},
  {k:'kapal-pukat-inggris', judul:'Kapal pukat Inggris', s:.14, nyala:.65,
    poros:{radar:[0,17.6,7.592],prop:[0,2.025,-23.652]},
    detail:[['dek kerja dan palka',[0,6.5,7.6],8],['anjungan buritan',[0,8,-11.1],8]], putar:{radar:['y',.65],prop:['z',.8]}},
  {k:'alat-pemotong-jaring', judul:'Pemotong jaring — prop nonfungsional', s:5,
    detail:[['pengait tumpul',[0,.16,.15],.60],['mata rantai',[0,.08,-.65],.35]]},
  {k:'barang-jaring-pukat', judul:'Jaring pukat', s:1.3, lift:.09},
  {k:'ikan-kod', judul:'Ikan kod', s:5, halus:38, poros:{tail:[0,.125,-.278]},
    detail:[['kepala dan sungut',[0,.13,.29],.12],['sirip dan garis lateral',[0,.16,.04],.19]], putar:{tail:['y',.30]}},
  {k:'fasad-islandia', judul:'Rumah Islandia', s:.65, nyala:.6},
  {k:'gudang-ikan-islandia', judul:'Gudang ikan Islandia', s:.35, nyala:.6},
  {k:'gudang-ikan-inggris', judul:'Gudang ikan Inggris', s:.35, nyala:.6,
    detail:[['papan dan pintu depan',[0,3.4,10.2],3.5],['kanopi bongkar muat',[0,3.5,-11],3.6]]},
  {k:'fasad-inggris-pesisir', judul:'Rumah Inggris', s:.65, nyala:.6},
  {k:'pesawat-patroli-maritim', judul:'Pesawat patroli maritim', s:.22,
    poros:{prop1:[-4.5,3.35,3.8],prop2:[-9.3,3.35,2.3],prop3:[4.5,3.35,3.8],prop4:[9.3,3.35,2.3],
      roda0:[0,.45,12],roda1:[-4.5,.45,-1],roda2:[4.5,.45,-1]},
    detail:[['kokpit',[0,4.55,14.7],2.5],['nacelle, baling-baling dan roda',[4.5,2.3,2.8],3.7]],
    putar:{prop1:['z',.65],prop2:['z',.65],prop3:['z',.65],prop4:['z',.65],roda0:['x',.7],roda1:['x',.7],roda2:['x',.7]}},
  {k:'menara-radar-kubah', judul:'Menara radar kubah', s:.6,
    detail:[['pintu, papan, anak tangga',[0,1.45,2.27],1.55],['platform dan kubah',[0,5.7,0],3.2]]},
  {k:'kapal-selam-soviet', judul:'Kapal selam Soviet', s:.09, poros:{prop:[0,3.8,-43.9]},
    detail:[['menara dan periskop',[0,8.8,6],5.2],['ekor dan baling-baling',[0,3.8,-41],5.2]], putar:{prop:['z',.75]}},
  {k:'barang-peti-ikan', judul:'Peti ikan', s:4},
  {k:'barang-pelampung', judul:'Pelampung jaring', s:3},
  {k:'barang-bolder', judul:'Bolder', s:5},
  {k:'barang-winch-kapal', judul:'Winch kapal', s:2.5,poros:{drum:[0,.52,0]},putar:{drum:['x',.6]}},
  {k:'barang-tali-gulung', judul:'Gulungan tali', s:4},
  {k:'barang-pelampung-ring', judul:'Pelampung ring', s:5}
];

const P9_ASET=P9_DEF.map((a,i)=>({
  ...a,
  obj:formaAktor(a.k,{
    induk:STUDIO, s:a.s, pos:[0,(a.lift??0)*a.s,0], benih:250+i, kotor:0,
    halus:a.halus??14, nyala:a.nyala??0, poros:a.poros
  })
}));
const P9_SEMUA=P9_ASET.map(a=>a.obj);
function p9Bidik(a,label,o={}) {
  const b={
    ket:a.judul+' — '+label, set:'studio', pal:o.pal||'siang',
    tampil:[a.obj], semua:P9_SEMUA, fov:40, kam:[0,5,10], lihat:[0,1,0]
  };
  b.siap=()=>{
    // Reset pose at every shot so seeking never leaks prior state.
    for(const [id,[axis,value]] of Object.entries(a.putar||{})){
      const part=a.obj.userData.parts[id];
      if(!part)throw Error(a.k+': part '+id+' tidak ditemukan');
      part.rotation[axis]=o.pose?value:0;
    }
    codwarsNyala(a.obj,o.lampu??0);
    a.obj.updateMatrixWorld(true);
    const bb=new THREE.Box3().setFromObject(a.obj);
    const c=o.target?V3(...o.target).multiplyScalar(a.s).add(a.obj.position):bb.getCenter(V3());
    const r=o.radius?o.radius*a.s:bb.getBoundingSphere(new THREE.Sphere()).radius;
    const az=(o.az??38)*DEG, el=(o.el??20)*DEG;
    const fh=2*Math.atan(Math.tan(20*DEG)*9/16);
    const d=r/Math.sin(fh/2)*(o.target?1.06:1.12);
    b.kam=[c.x+d*Math.cos(el)*Math.sin(az),c.y+d*Math.sin(el),c.z+d*Math.cos(el)*Math.cos(az)];
    b.lihat=[c.x,c.y,c.z];
    b.bay=[c.x,c.y,c.z,Math.max(4,r*1.4),Math.max(30,r*4)];
  };
  return b;
}
const P9_BIDIK=[];
for(const a of P9_ASET){
  P9_BIDIK.push(p9Bidik(a,'¾ depan',{az:38,el:22}));
  P9_BIDIK.push(p9Bidik(a,'¾ belakang',{az:218,el:22}));
  P9_BIDIK.push(p9Bidik(a,'atap / atas',{az:30,el:72}));
  P9_BIDIK.push(p9Bidik(a,'senja / lampu padam',{az:38,el:12,pal:'senja',lampu:0}));
  if(a.nyala||['pesawat-patroli-maritim'].includes(a.k))
    P9_BIDIK.push(p9Bidik(a,'senja / lampu menyala',{az:38,el:12,pal:'senja',lampu:1}));
  for(const [j,[label,target,radius]] of (a.detail||[]).entries()){
    P9_BIDIK.push(p9Bidik(a,label,{target,radius,az:j?145:35,el:20}));
  }
  if(a.putar){
    const [label,target,radius]=(a.detail||[])[0]||['bagian bergerak',[0,.52,0],.8];
    P9_BIDIK.push(p9Bidik(a,'uji pivot / '+label,{target,radius,az:35,el:24,pose:true}));
  }
}
ujiPasang(P9_BIDIK);
