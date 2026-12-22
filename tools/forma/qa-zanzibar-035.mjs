import fs from 'node:fs';
import vm from 'node:vm';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),THREE=require(process.env.THREE_035);
const keys=fs.readFileSync('motion/pustaka/glb-zanzibar-035.txt','utf8').trim().split(/\s+/);
const data=Object.fromEntries(keys.map(k=>[k,fs.readFileSync('assets/forma/'+k+'.glb').toString('base64')]));
const noop=()=>{},ctx=new Proxy({}, {get:(o,k)=>k in o?o[k]:k==='measureText'?s=>({width:String(s).length*20}):k==='createRadialGradient'||k==='createLinearGradient'?()=>({addColorStop:noop}):noop,set:(o,k,v)=>(o[k]=v,true)});
const canvas=(width,height)=>({width,height,getContext:()=>ctx});
Object.assign(globalThis,{THREE,window:{__GLB:data},self:globalThis,document:{fonts:{load:()=>Promise.resolve()}},DEG:Math.PI/180,C:v=>new THREE.Color(v),V3:(...a)=>new THREE.Vector3(...a),rng:seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296),kanvas:canvas,tekstur:c=>new THREE.CanvasTexture(c),kanvasTex:(w,h,fn)=>{const c=canvas(w,h);fn(ctx,w,h);return new THREE.CanvasTexture(c);},STUDIO:new THREE.Group(),SCENE:{muat:()=>Promise.resolve()},ujiPasang:shots=>{globalThis.QA_SHOTS=shots;}});
for(const p of ['motion/kit/vendor/GLTFLoader.js','motion/kit/forma.js','motion/pustaka/uji-zanzibar-035.js'])vm.runInThisContext(fs.readFileSync(p,'utf8'),{filename:p});
await SCENE.muat();
const actors=vm.runInThisContext('P035_AS'),piv=vm.runInThisContext('P035_PIVOT'),rows=[];
for(const a of actors){
 a.obj.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(a.obj),y=bb.min.y/a.s;
 let meshes=0,vertices=0;
 a.obj.traverse(m=>{if(m.isMesh){meshes++;const p=m.geometry.attributes.position;vertices+=p.count;for(const v of p.array)if(!Number.isFinite(v))throw Error(a.k+' nonfinite vertex');}});
 if(!meshes||!vertices||!Number.isFinite(y)||Math.abs(y)>.02)throw Error(a.k+' invalid tapak '+y);
 for(const [id,p] of Object.entries(piv[a.k]||{})){const part=a.obj.userData.parts[id];if(!part||part.position.distanceTo(new THREE.Vector3(...p))>1e-6)throw Error(a.k+' pivot '+id);}
 rows.push([a.k,y.toFixed(5),meshes,vertices,Object.keys(a.obj.userData.parts).join(', ')||'—']);
}
for(const b of QA_SHOTS){b.siap();if(![...b.kam,...b.lihat,...b.bay].every(Number.isFinite))throw Error('invalid camera '+b.ket);}
const bar=actors.find(a=>a.k==='barang-papan-banding-sepakbola').obj;
QA_SHOTS.find(b=>b.ket.startsWith('barang-papan-banding-sepakbola')&&b.ket.includes('uji part')).siap();
if(Math.abs(bar.userData.parts.bar0.scale.y-.5)>1e-6||Math.abs(bar.userData.parts.bar1.scale.y-.5)>1e-6)throw Error('bar scale');
const clock=actors.find(a=>a.k==='menara-jam-pesisir-klasik').obj;
QA_SHOTS.find(b=>b.ket.startsWith('menara-jam-pesisir-klasik')&&b.ket.includes('uji part')).siap();
for(let a=0;a<4;a++){const q=a*Math.PI/2,axis=new THREE.Vector3(Math.sin(q),0,Math.cos(q));for(const [id,v] of [['hour',1.2],['minute',2.4]])if(clock.userData.parts[id+a].quaternion.angleTo(new THREE.Quaternion().setFromAxisAngle(axis,-v))>1e-6)throw Error('clock pose '+id+a);}
const palace=actors.find(a=>a.k==='gedung-istana-swahili').obj;
for(const [label,v] of [['padam',0],['nyala',1.4]]){QA_SHOTS.find(b=>b.ket.startsWith('gedung-istana-swahili')&&b.ket.includes(label)).siap();let n=0;palace.userData.parts.lamps.traverse(m=>{if(m.isMesh&&m.name==='skyglass'){n++;if(m.material.emissiveIntensity!==v)throw Error('lamp intensity');}});if(!n)throw Error('missing lamp');}
const report=['# QA teknis Episode 035','',keys.length+'/'+keys.length+' strict dan source reproducible (build); '+rows.length+'/'+keys.length+' GLTFLoader r128 + formaAktor/formaDandani; '+QA_SHOTS.length+' setup kamera numerik. Canvas adapter; tidak ada renderer.','','| Aset | Tapak Y | Mesh | Vertex | Part |','|---|---:|---:|---:|---|',...rows.map(r=>'| '+r.join(' | ')+' |'),'','Pivot jarum jam empat sisi, skala bar perbandingan, lampu istana lulus numerik. Hias dimuat via adapter canvas, bukan verifikasi piksel. Gerbang 1 visual belum.',''].join('\n');
fs.writeFileSync('qa/eps035/QA-TEKNIS.md',report);console.log(report);
