// Native GLTFLoader r128 + formaAktor/formaDandani; no renderer.
import fs from 'node:fs';
import vm from 'node:vm';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const THREE=require(process.env.THREE_030);
const keys=fs.readFileSync('motion/pustaka/glb-paperclip-030.txt','utf8').trim().split(/\s+/);
const globalData=Object.fromEntries(keys.map(k=>[k,fs.readFileSync('assets/forma/'+k+'.glb').toString('base64')]));
const noop=()=>{};
const ctx=new Proxy({}, {get:(o,k)=>k in o?o[k]:k==='createRadialGradient'||k==='createLinearGradient'?()=>({addColorStop:noop}):noop,set:(o,k,v)=>(o[k]=v,true)});
Object.assign(globalThis,{THREE,window:{__GLB:globalData},self:globalThis,DEG:Math.PI/180,C:v=>new THREE.Color(v),V3:(...a)=>new THREE.Vector3(...a),rng:seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296),kanvas:(width,height)=>({width,height,getContext:()=>ctx}),tekstur:c=>new THREE.CanvasTexture(c),STUDIO:new THREE.Group(),SCENE:{muat:()=>Promise.resolve()},ujiPasang:shots=>{globalThis.QA_SHOTS=shots;}});
vm.runInThisContext(fs.readFileSync('motion/kit/vendor/GLTFLoader.js','utf8'),{filename:'GLTFLoader.js'});
vm.runInThisContext(fs.readFileSync('motion/kit/forma.js','utf8'),{filename:'forma.js'});
vm.runInThisContext(fs.readFileSync('motion/pustaka/uji-paperclip-030.js','utf8'),{filename:'uji-paperclip-030.js'});
await SCENE.muat();
const actors=vm.runInThisContext('P030_AS');
const expected={'menara-pameran-angkasa':['lamps'],'terowongan-industri-lengkung':['lamps'],'barang-lilin-peringatan':['flame'],'perabot-timbangan-klasik':['beam','pan0','pan1']};
const rows=[];
for(const a of actors){
  const obj=a.obj;obj.updateMatrixWorld(true);
  const bb=new THREE.Box3().setFromObject(obj), y=bb.min.y/a.s;
  let meshes=0,vertices=0;
  obj.traverse(m=>{if(m.isMesh){meshes++;const p=m.geometry.attributes.position;vertices+=p.count;for(const v of p.array)if(!Number.isFinite(v))throw Error(a.k+' nonfinite vertex');}});
  if(!meshes||!vertices||!Number.isFinite(y)||Math.abs(y)>.02)throw Error(a.k+' invalid tapak '+y);
  const parts=obj.userData.parts;
  for(const id of expected[a.k]||[])if(!parts[id])throw Error(a.k+' missing '+id);
  rows.push([a.k,y.toFixed(5),meshes,vertices,Object.keys(parts).join(', ')||'—']);
}
let setup=0;
for(const b of QA_SHOTS){b.siap();if(![...b.kam,...b.lihat,...b.bay].every(Number.isFinite))throw Error('invalid camera '+b.ket);setup++;}
const balance=actors.find(a=>a.k==='perabot-timbangan-klasik').obj;
const parts=balance.userData.parts;
for(const [id,p] of Object.entries({beam:[0,.70,0],pan0:[-.44,.69,0],pan1:[.44,.69,0]})){
  const shot=QA_SHOTS.find(b=>b.ket.startsWith('perabot-timbangan-klasik')&&b.ket.includes('depan'));shot.siap();
  if(parts[id].position.distanceTo(new THREE.Vector3(...p))>1e-6)throw Error('pivot '+id);
}
const bs=QA_SHOTS.find(b=>b.ket.includes('pivot beam'));bs.siap();
if(Math.abs(parts.beam.rotation.z-.22)>1e-8||Math.abs(parts.pan0.position.y-parts.pan1.position.y)<.1)throw Error('balance pose');
for(const a of actors.filter(a=>expected[a.k]?.includes('lamps')||expected[a.k]?.includes('flame'))){
  const id=a.obj.userData.parts.lamps?'lamps':'flame';
  const shots=QA_SHOTS.filter(b=>b.ket.startsWith(a.k));
  for(const [label,intensity] of [['padam',0],['nyala',1.2]]){
    shots.find(b=>b.ket.includes(label)).siap();
    let n=0;a.obj.userData.parts[id].traverse(m=>{if(m.isMesh){n++;if(m.material.emissiveIntensity!==intensity)throw Error(a.k+' intensity');}});
    if(!n)throw Error(a.k+' empty lamp');
  }
}
const report=['# QA teknis Episode 030','',keys.length+'/'+keys.length+' strict compile dan source reproducible (pipeline build); '+rows.length+'/'+keys.length+' loader asli GLTFLoader r128 + formaAktor/formaDandani. '+setup+' setup kamera numerik. Tidak ada renderer; adapter kanvas hanya untuk tekstur.','','| Aset | Tapak Y (m) | Mesh | Vertex | Part |','|---|---:|---:|---:|---|',...rows.map(r=>'| '+r.join(' | ')+' |'),'','Pivot beam/pan timbangan dan kontrol nyala 3 aset lulus numerik. Tidak ada vertex nonfinite atau tapak di luar ±.02 m. Preview Sculta bukan potret studio; Gerbang 1 visual belum disetujui.',''].join('\n');
fs.writeFileSync('qa/eps030/QA-TEKNIS.md',report);
console.log(report);
