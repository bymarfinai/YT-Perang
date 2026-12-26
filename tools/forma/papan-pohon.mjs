// Pohon jauh yang ringan: potret pohon asli dari dua sisi, lalu jadikan dua papan bersilang bertekstur (±0,5 MB, 4 segitiga; aslinya 21–65 ribu segitiga).
// Pakai: node tools/forma/papan-pohon.mjs <kunci…>   →  assets/forma/<kunci>-papan.glb (alpha terpotong, tapak di y = 0, ukuran sama dengan aslinya)
// Untuk pohon yang dekat kamera tetap pakai aset aslinya. Di adegan: InstancedMesh dari geometri dan tekstur GLB ini (contoh motion/episodes/042-old-666).
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';
const ROOT = path.resolve(import.meta.dirname, '../..'), { chromium } = createRequire(import.meta.url)('playwright');
const HAL = `<!DOCTYPE html><script src="/engine/three.iife.min.js"></script><script src="/engine/three-gltf.iife.min.js"></script><script>
window.potret=async k=>{const b=await(await fetch('/assets/forma/'+k+'.glb')).arrayBuffer(),g=(await new Promise((o,x)=>new THREE.GLTFLoader().parse(b,'',o,x))).scene,S=new THREE.Scene();S.add(g);g.updateMatrixWorld(true);
 g.traverse(m=>{if(m.isMesh){m.material.side=THREE.DoubleSide;m.castShadow=m.receiveShadow=true}});const bb=new THREE.Box3().setFromObject(g),w=2.02*Math.max(-bb.min.x,bb.max.x,-bb.min.z,bb.max.z),h=bb.max.y*1.01;
 S.add(new THREE.HemisphereLight('#ffffff','#7d8a68',2.3));const l=new THREE.DirectionalLight('#fff6e4',1.9);l.position.set(12,34,16);l.castShadow=true;l.shadow.mapSize.set(2048,2048);Object.assign(l.shadow.camera,{left:-w,right:w,top:h,bottom:-h,far:90});l.shadow.bias=-.001;l.shadow.normalBias=.04;S.add(l);
 const H=h<4?512:1024,W=Math.max(256,Math.min(1024,Math.round(H*w/h/64)*64)),c=document.createElement('canvas');c.width=W*2;c.height=H;const R=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R.shadowMap.enabled=true;R.setSize(W*2,H*2,false);R.setClearColor(0,0);const cam=new THREE.OrthographicCamera(-w/2,w/2,h,0,.1,200),x=c.getContext('2d');
 for(let i=0;i<2;i++){cam.position.set(i?90:0,0,i?0:90);cam.lookAt(0,0,0);cam.updateMatrixWorld();R.render(S,cam);x.drawImage(R.domElement,i*W,0,W,H)}
 /* warna tepi dilebarkan ke piksel kosong supaya tidak ada garis hitam/putih di pinggir daun */
 const d=x.getImageData(0,0,W*2,H),p=d.data,n=W*2;let s=[0,0,0,0];for(let i=0;i<p.length;i+=4)if(p[i+3]>200){s[0]+=p[i];s[1]+=p[i+1];s[2]+=p[i+2];s[3]++}for(let i=0;i<p.length;i+=4)if(p[i+3]<250){const a=p[i+3]/255;for(let j=0;j<3;j++)p[i+j]=p[i+3]>120?p[i+j]:s[j]/s[3]*.9;p[i+3]=p[i+3]>105?255:p[i+3]}x.putImageData(d,0,0);
 return{w,h,png:c.toDataURL('image/png')}};</script>`;
const srv = http.createServer((q, r) => { const u = q.url.split('?')[0]; if (u === '/') { r.setHeader('content-type', 'text/html'); return r.end(HAL); } const f = path.join(ROOT, u); fs.existsSync(f) ? r.end(fs.readFileSync(f)) : (r.statusCode = 404, r.end()); });
await new Promise(o => srv.listen(0, o));
const br = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), pg = await br.newPage(); pg.on('pageerror', e => console.log('ERR', e.message)); await pg.goto(`http://localhost:${srv.address().port}/`);
for (const k of process.argv.slice(2)) {
  const { w, h, png } = await pg.evaluate(k => potret(k), k), gb = Buffer.from(png.split(',')[1], 'base64'), P = [], N = [], U = [], I = [];
  for (let i = 0; i < 2; i++) { for (const [a, b] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { P.push(...(i ? [0, b * h, -a * w / 2] : [a * w / 2, b * h, 0])); const n = [i ? 0 : a * .3, .95, i ? -a * .3 : 0]; N.push(...n); U.push((i + (a + 1) / 2) / 2, 1 - b); } I.push(...[0, 1, 2, 0, 2, 3].map(v => v + i * 4)); }
  const bag = [new Float32Array(P), new Float32Array(N), new Float32Array(U), new Uint16Array(I)].map(a => Buffer.from(a.buffer)).concat(gb), V = []; let o = 0; const pad = bag.map(b => { V.push({ buffer: 0, byteOffset: o, byteLength: b.length }); const q = Buffer.concat([b, Buffer.alloc((4 - b.length % 4) % 4)]); o += q.length; return q; });
  const js = { asset: { version: '2.0', generator: 'papan-pohon' }, scene: 0, scenes: [{ nodes: [0] }], nodes: [{ mesh: 0, name: 'papan' }], meshes: [{ primitives: [{ attributes: { POSITION: 0, NORMAL: 1, TEXCOORD_0: 2 }, indices: 3, material: 0 }] }],
    accessors: [{ bufferView: 0, componentType: 5126, count: 8, type: 'VEC3', min: [-w / 2, 0, -w / 2], max: [w / 2, h, w / 2] }, { bufferView: 1, componentType: 5126, count: 8, type: 'VEC3' }, { bufferView: 2, componentType: 5126, count: 8, type: 'VEC2' }, { bufferView: 3, componentType: 5123, count: 12, type: 'SCALAR' }],
    materials: [{ name: 'aset', doubleSided: true, alphaMode: 'MASK', alphaCutoff: .45, pbrMetallicRoughness: { baseColorTexture: { index: 0 }, metallicFactor: 0, roughnessFactor: .95 } }], textures: [{ source: 0, sampler: 0 }], samplers: [{ magFilter: 9729, minFilter: 9987, wrapS: 33071, wrapT: 33071 }], images: [{ bufferView: 4, mimeType: 'image/png' }], bufferViews: V, buffers: [{ byteLength: o }] };
  let j = Buffer.from(JSON.stringify(js)); j = Buffer.concat([j, Buffer.alloc((4 - j.length % 4) % 4, 32)]); const H = Buffer.alloc(20), B = Buffer.alloc(8); H.write('glTF', 0); H.writeUInt32LE(2, 4); H.writeUInt32LE(28 + j.length + o, 8); H.writeUInt32LE(j.length, 12); H.write('JSON', 16); B.writeUInt32LE(o, 0); B.write('BIN\0', 4);
  fs.writeFileSync(`${ROOT}/assets/forma/${k}-papan.glb`, Buffer.concat([H, j, B, ...pad])); if (process.env.LIHAT) fs.writeFileSync(`${process.env.LIHAT}/${k}-papan.png`, gb); console.log(k, w.toFixed(1), h.toFixed(1), (gb.length / 1024 | 0) + ' KB');
}
await br.close(); srv.close();
