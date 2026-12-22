// pasang kaki glTF (Blender/Baku) ke tokoh chars3d: tulang mengikuti sendi tokoh (paha=th, betis=sh, kaki/jari=ft, lutut = setengah tekukan)
(function(){const T=window.__T,Ld=T.GLTFLoader||window.GLTFLoader||(window.THREE_GLTF&&window.THREE_GLTF.GLTFLoader);
 const vis=m=>m.isMesh&&m.material.side!==T.BackSide,M=()=>new T.Matrix4(),_q1=new T.Quaternion(),_q2=new T.Quaternion(),_p=new T.Vector3(),_s=new T.Vector3();
 const ink=new T.MeshBasicMaterial({color:'#1a1714',side:T.BackSide});ink.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <skinning_vertex>','#include <skinning_vertex>\n transformed += normalize(objectNormal) * 3.0;')};
 const URUT=['paha','lutut','betis','kaki','jari'];
 function segM(bn,l){if(bn==='paha')return l.th.matrixWorld;if(bn==='betis')return l.sh.matrixWorld;if(bn==='kaki'||bn==='jari')return l.ft.matrixWorld;
  l.th.matrixWorld.decompose(_p,_q1,_s);l.sh.matrixWorld.decompose(_p,_q2,_s);_q1.slerp(_q2,.5);return M().compose(_p.clone(),_q1.clone(),_s.clone())}
 window.__kakiPasang=async function(C,bin){const muat=()=>new Promise((res,rej)=>new Ld().parse(bin.slice(0),'',res,rej));
  const mP=C.legs[0].th.children.find(vis).material,ftM=C.legs[0].ft.children.filter(vis).map(m=>m.material);
  const gelap=mP.clone();gelap.color=mP.color.clone().multiplyScalar(.72);const kanc=mP.clone();kanc.color=new T.Color('#b9a46a');
  const MAP={Celana:mP,Sepatu:ftM[1]||ftM[0],Sol:ftM[0],CelanaGelap:gelap,Kancing:kanc};
  const lama=[];C.legs.forEach(l=>[l.th,l.sh,l.ft].forEach(n=>n.children.forEach(m=>{if(m.isMesh)lama.push(m)})));const kaki=[];
  for(const l of C.legs){const g=await muat(),root=g.scene;root.position.copy(l.th.position);if(l.th.position.x>0)root.scale.x=-1;C.hip.add(root);const B={};
   root.traverse(o=>{if(o.isBone)B[o.name]=o;if(o.isSkinnedMesh){o.material=MAP[o.material.name]||o.material;o.frustumCulled=false;o.castShadow=true;const h=new T.SkinnedMesh(o.geometry,ink);h.bind(o.skeleton,o.bindMatrix);h.frustumCulled=false;o.parent.add(h)}});
   kaki.push({l,root,B,rest:{}})}
  const G=C.root;for(const k of kaki){const sv=[k.l.th.rotation.clone(),k.l.sh.rotation.clone(),k.l.ft.rotation.clone()];k.l.th.rotation.set(0,0,0);k.l.sh.rotation.set(0,0,0);k.l.ft.rotation.set(0,0,0);G.updateMatrixWorld(true);
   for(const bn of URUT)if(k.B[bn])k.rest[bn]={seg:segM(bn,k.l).clone(),bone:k.B[bn].matrixWorld.clone()};k.l.th.rotation.copy(sv[0]);k.l.sh.rotation.copy(sv[1]);k.l.ft.rotation.copy(sv[2]);G.updateMatrixWorld(true)}
  C.__kb={lama,kaki};return C.__kb};
 window.__kakiIkut=function(C,mode){const K=C.__kb;if(!K||K==='muat')return;K.lama.forEach(m=>m.visible=!mode);K.kaki.forEach(k=>k.root.visible=!!mode);if(!mode)return;C.root.updateMatrixWorld(true);
  for(const k of K.kaki)for(const bn of URUT){const bo=k.B[bn];if(!bo)continue;const r=k.rest[bn],bw=M().multiplyMatrices(segM(bn,k.l),M().copy(r.seg).invert()).multiply(r.bone);
   bo.matrix.copy(M().copy(bo.parent.matrixWorld).invert().multiply(bw));bo.matrix.decompose(bo.position,bo.quaternion,bo.scale);bo.updateMatrixWorld(true)}};
})();
