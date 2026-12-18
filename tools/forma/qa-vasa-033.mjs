import fs from 'node:fs';
import vm from 'node:vm';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),THREE=require(process.env.THREE_033);
const keys=fs.readFileSync('motion/pustaka/glb-vasa-033.txt','utf8').trim().split(/\s+/);
const data=Object.fromEntries(keys.map(k=>[k,fs.readFileSync('assets/forma/'+k+'.glb').toString('base64')]));
const noop=()=>{},ctx=new Proxy({}, {get:(o,k)=>k in o?o[k]:k==='createRadialGradient'||k==='createLinearGradient'?()=>({addColorStop:noop}):noop,set:(o,k,v)=>(o[k]=v,true)});
Object.assign(globalThis,{THREE,window:{__GLB:data},self:globalThis,DEG:Math.PI/180,C:v=>new THREE.Color(v),V3:(...a)=>new THREE.Vector3(...a),rng:seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296),kanvas:(width,height)=>({width,height,getContext:()=>ctx}),tekstur:c=>new THREE.CanvasTexture(c),STUDIO:new THREE.Group(),SCENE:{muat:()=>Promise.resolve()},ujiPasang:shots=>{globalThis.QA_SHOTS=shots;}});
for(const p of ['motion/kit/vendor/GLTFLoader.js','motion/kit/forma.js','motion/pustaka/uji-vasa-033.js'])vm.runInThisContext(fs.readFileSync(p,'utf8'),{filename:p});
await SCENE.muat();
const actors=vm.runInThisContext('P033_AS'),piv=vm.runInThisContext('P033_PIVOT');
const rows=[];
for(const a of actors){
 a.obj.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(a.obj),y=bb.min.y/a.s,dim=bb.getSize(new THREE.Vector3()).multiplyScalar(1/a.s);
 let meshes=0,vertices=0;
 a.obj.traverse(m=>{if(m.isMesh){meshes++;const p=m.geometry.attributes.position;vertices+=p.count;for(const v of p.array)if(!Number.isFinite(v))throw Error(a.k+' nonfinite vertex');}});
 if(!meshes||!vertices||!Number.isFinite(y)||Math.abs(y)>.02)throw Error(a.k+' invalid tapak '+y);
 for(const [id,p] of Object.entries(piv[a.k]||{})){const part=a.obj.userData.parts[id];if(!part||part.position.distanceTo(new THREE.Vector3(...p))>1e-6)throw Error(a.k+' pivot '+id);}
 rows.push([a.k,y.toFixed(5),dim.toArray().map(x=>x.toFixed(2)).join(' × '),meshes,vertices,Object.keys(a.obj.userData.parts).join(', ')||'—']);
}
for(const b of QA_SHOTS){b.siap();if(![...b.kam,...b.lihat,...b.bay].every(Number.isFinite))throw Error('invalid camera '+b.ket);}
for(const a of actors.filter(a=>piv[a.k])){
 QA_SHOTS.find(b=>b.ket.startsWith(a.k)&&b.ket.includes('uji part')).siap();const p=a.obj.userData.parts;
 if(p.rudder&&Math.abs(p.rudder.rotation.y-.2)>1e-6)throw Error('rudder pose '+a.k);
 if(p.fl&&(Math.abs(p.fl.rotation.x-1.1)>1e-6||Math.abs(p.rl.rotation.x-1.1)>1e-6))throw Error('wheel pose '+a.k);
}
const report=['# QA teknis Episode 033','',keys.length+'/'+keys.length+' strict dan source reproducible (build); '+rows.length+'/'+keys.length+' GLTFLoader r128 + formaAktor/formaDandani; '+QA_SHOTS.length+' setup kamera numerik. Canvas adapter; tidak ada renderer.','','| Aset | Tapak Y | Dimensi engine (X × Y × Z m) | Mesh | Vertex | Part |','|---|---:|---|---:|---:|---|',...rows.map(r=>'| '+r.join(' | ')+' |'),'','Pivot dan pose kemudi tiga varian kapal dan dua roda mainan lulus numerik. Tidak ada vertex nonfinite. Preview Sculta bukan potret studio asli; Gerbang 1 visual belum.',''].join('\n');
fs.writeFileSync('qa/asset-033-teknis.md',report);console.log(report);
