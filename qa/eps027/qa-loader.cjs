const fs=require('node:fs');
const vm=require('node:vm');
const THREE=require(process.env.THREE_R128||'three');
if(THREE.REVISION!=='128')throw Error('Three r128 required');
const root=require('node:path').resolve(__dirname,'../..');
const keys=fs.readFileSync(root+'/motion/pustaka/glb-kereta-027.txt','utf8').split(/\r?\n/).filter(x=>x&&!x.startsWith('#'));
const grad={addColorStop(){}};
const ctx=new Proxy({measureText:s=>({width:String(s).length*12}),createLinearGradient:()=>grad,createRadialGradient:()=>grad},{get:(t,k)=>k in t?t[k]:(()=>{}),set:(t,k,v)=>(t[k]=v,true)});
const canvas=(w,h)=>({width:w,height:h,getContext:()=>ctx});
const rng=seed=>{let n=seed>>>0;return()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296)};
const c={THREE,console,TextDecoder,TextEncoder,Uint8Array,ArrayBuffer,atob:s=>Buffer.from(s,'base64').toString('binary'),Blob,URL,setTimeout,clearTimeout,DEG:Math.PI/180,V3:(...p)=>new THREE.Vector3(...p),C:x=>new THREE.Color(x),rng,kanvas:canvas,tekstur:x=>new THREE.CanvasTexture(x),kanvasTex:(w,h,fn)=>{const a=canvas(w,h);fn(ctx,w,h);return new THREE.CanvasTexture(a)},document:{fonts:{load:async()=>[]}},STUDIO:new THREE.Group(),SCENE:{muat:async()=>{}},ujiPasang:shots=>{c.shots=shots}};
c.window=c;c.self=c;
c.window.__GLB=Object.fromEntries(keys.map(k=>[k,fs.readFileSync(root+'/assets/forma/'+k+'.glb').toString('base64')]));
vm.createContext(c);
vm.runInContext(fs.readFileSync(root+'/motion/kit/vendor/GLTFLoader.js','utf8'),c);
vm.runInContext(fs.readFileSync(root+'/motion/kit/forma.js','utf8'),c);
vm.runInContext(fs.readFileSync(root+'/motion/pustaka/uji-kereta-027.js','utf8')+'\n;globalThis.actors=A27;',c);
(async()=>{
  await c.SCENE.muat();
  const rows=[];
  for(const a of c.actors){
    a.obj.updateMatrixWorld(true);
    const bb=new THREE.Box3().setFromObject(a.obj);
    let meshes=0,verts=0;
    a.obj.traverse(m=>{
      if(!m.isMesh)return;
      meshes++;
      const p=m.geometry.attributes.position;
      verts+=p.count;
      if(!p.array.every(Number.isFinite))throw Error('nonfinite '+a.k);
    });
    if(!meshes||!verts||![...bb.min.toArray(),...bb.max.toArray()].every(Number.isFinite))throw Error('empty '+a.k);
    const parts=Object.keys(a.obj.userData.parts);
    rows.push({key:a.k,minY:+bb.min.y.toFixed(4),maxY:+bb.max.y.toFixed(4),meshes,verts,parts});
    if(Math.abs(bb.min.y)>.015)throw Error('ground '+a.k+' '+bb.min.y);
    if(a.k==='perabot-jam-meja-klasik'){
      for(const [id,z] of [['hour',.145],['minute',.155]]){
        const hand=a.obj.userData.parts[id];
        if(!hand||hand.position.distanceTo(new THREE.Vector3(0,.40,z))>1e-5)throw Error('clock pivot '+id);
        hand.rotation.z=.7;
      }
    }
    if(['kendaraan-lokomotif-uap-klasik','kendaraan-sedan-1930'].includes(a.k)){
      const lamps=a.obj.userData.parts.lamps;if(!lamps)throw Error('lamp part '+a.k);
      const v=[];
      for(const n of [0,1]){
        vm.runInContext('lampu27',c)(a.obj,n);
        lamps.traverse(m=>{if(m.isMesh)v.push(m.material.emissiveIntensity)});
      }
      if(!v.includes(0)||!v.includes(2.1))throw Error('lamp intensity '+a.k);
    }
  }
  for(const shot of c.shots){
    shot.siap();
    if(![...shot.kam,...shot.lihat,...shot.bay].every(Number.isFinite))throw Error('shot '+shot.ket);
  }
  if(process.env.QA_JSON)fs.writeFileSync(process.env.QA_JSON,JSON.stringify({rows,shots:c.shots.length},null,2));
  for(const r of rows)console.log(r.key,r.minY,r.maxY,r.meshes,r.verts,r.parts.join(','));
  console.log('LOADER',rows.length,'/',keys.length,'SHOTS',c.shots.length,'PASS');
})().catch(e=>{console.error(e);process.exitCode=1});
