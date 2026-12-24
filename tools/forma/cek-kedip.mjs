// Cek berkedip: mencari permukaan beda warna yang menempel di bidang yang sama dan TAMPAK dari luar (di video bakal berkedip).
// Pakai: node tools/forma/cek-kedip.mjs <kunci…>   atau   … --daftar kunci.txt [--bagian 0/3]   (bagian: dibagi 3 proses supaya cepat)
// Caranya: tiap aset dipotret dari 6 sudut, dua kali, dengan urutan menang-kalah antarwarna dibalik. Piksel yang berubah = berkedip.
// Keluaran: persen piksel terburuk + sudutnya. Patokan: di atas 0,5% wajib dibetulkan, 0,1–0,5% dilihat dulu.
// Hanya untuk GLB polos (warna di bahan). Yang sudah lewat tanam-tekstur.py satu bahan putih semua, jadi cek SEBELUM ditanam tekstur.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';
const ROOT = path.resolve(import.meta.dirname, '../..'), arg = process.argv.slice(2), O = {}, K = [];
for (let i = 0; i < arg.length; i++) if (arg[i].startsWith('--')) O[arg[i].slice(2)] = arg[++i]; else K.push(arg[i]);
if (O.daftar) K.push(...fs.readFileSync(O.daftar, 'utf8').trim().split(/\s+/));
const [b, n] = (O.bagian || '0/1').split('/').map(Number), SUDUT = [['depan kiri', -45, 18], ['belakang kanan', 135, 18], ['depan kanan', 45, 18], ['belakang kiri', -135, 18], ['samping', -90, 4], ['atas', 10, 60]];
const HAL = `<!doctype html><canvas id=c></canvas><script src=/engine/three.iife.min.js></script><script src=/engine/three-gltf.iife.min.js></script><script>
const T=THREE,W=360,R=new T.WebGLRenderer({canvas:c,antialias:false,preserveDrawingBuffer:true});R.setSize(W,W);const S=new T.Scene();S.background=new T.Color('#ff00ff');const cam=new T.PerspectiveCamera(26,1,.1,10),gl=R.getContext();
const baca=()=>{const b=new Uint8Array(W*W*4);gl.readPixels(0,0,W,W,gl.RGBA,gl.UNSIGNED_BYTE,b);return b};
window.kedip=async(f,sudut)=>{const s=(await new T.GLTFLoader().parseAsync(await(await fetch(f)).arrayBuffer(),'')).scene,urut={},M=[];let peta=false;S.add(s);
 s.traverse(o=>{if(!o.isMesh)return;const m=o.material;peta||=!!m.map;if(/clearglass/.test(m.name)||m.transparent){o.visible=false;return}const h=m.color.getHexString();urut[h]??=Object.keys(urut).length+1;o.material=new T.MeshBasicMaterial({color:m.color,side:m.side,polygonOffset:true,polygonOffsetFactor:0});M.push([o.material,urut[h]])});
 const B=new T.Box3().setFromObject(s),C=B.getCenter(new T.Vector3()),L=B.getSize(new T.Vector3()).length(),d=L/2/Math.sin(13*Math.PI/180);cam.near=d-L*.52;cam.far=d+L*.52;cam.updateProjectionMatrix();const H=[];
 for(const[,a,e]of sudut){const A=a*Math.PI/180,E=e*Math.PI/180;cam.position.set(C.x+d*Math.cos(E)*Math.sin(A),C.y+d*Math.sin(E),C.z+d*Math.cos(E)*Math.cos(A));cam.lookAt(C);
  const[P,Q]=[1,-1].map(q=>{M.forEach(([m,i])=>m.polygonOffsetUnits=q*i*12);R.render(S,cam);return baca()});let x=0,t=0;
  for(let i=0;i<P.length;i+=4){if(P[i]===255&&P[i+1]===0&&P[i+2]===255)continue;t++;if(Math.abs(P[i]-Q[i])+Math.abs(P[i+1]-Q[i+1])+Math.abs(P[i+2]-Q[i+2])>24)x++}H.push(x/t*100)}
 S.remove(s);s.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}});return{H,peta}};
</script>`;
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url); if (u === '/') { r.setHeader('Content-Type', 'text/html'); return r.end(HAL); } fs.readFile(ROOT + u, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': u.endsWith('.js') ? 'text/javascript' : 'application/octet-stream' }); r.end(d); }); });
await new Promise(o => srv.listen(0, '127.0.0.1', o));
const { chromium } = createRequire(import.meta.url)('playwright'), br = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await br.newPage();
await p.goto(`http://127.0.0.1:${srv.address().port}/`);
for (const k of K.filter((_, i) => i % n === b)) try {
  const { H, peta } = await p.evaluate(a => kedip(...a), [`/assets/forma/${k}.glb`, SUDUT]), i = H.indexOf(Math.max(...H));
  console.log(H[i].toFixed(2).padStart(6) + '%', k, `(${SUDUT[i][0]})`, peta ? 'SUDAH BERTEKSTUR, hasil tidak berlaku' : H[i] > .5 ? 'BETULKAN' : H[i] > .1 ? 'lihat' : 'aman');
} catch (e) { console.log(' GALAT', k, e.message.split('\n')[0]); }
await br.close(); srv.close();
