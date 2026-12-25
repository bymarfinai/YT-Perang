// Cek berkedip: mencari permukaan beda warna yang menempel di bidang yang sama dan TAMPAK dari luar (di video bakal berkedip).
// Pakai: node tools/forma/cek-kedip.mjs <kunci…>   atau   … --daftar kunci.txt [--bagian 0/3]   (bagian: dibagi 3 proses supaya cepat)
// Caranya: tiap aset dipotret dari 6 sudut, dua kali, dengan urutan menang-kalah antarwarna dibalik. Piksel yang berubah = berkedip.
// Garis batas dua warna juga bisa ikut berubah padahal bukan kedip, jadi dicoba lagi dengan geseran sub-piksel, dan yang di atas 0,1% diulang di resolusi 2×.
// --siapa 8 : sebutkan 8 pasang bagian terbanyak yang saling menempel + letaknya (meter, y ke atas, z ke depan).
// --simpul 1 : tiap bagian diberi warna sendiri, jadi dua bagian SEWARNA yang menempel juga ketahuan (sesudah ditanam tekstur, tumpukan itu ikut berkedip atau jadi hitam).
// Keluaran: persen piksel terburuk + sudutnya. Patokan: di atas 0,5% wajib dibetulkan, 0,1–0,5% dilihat dulu.
// Dorongan per bagian dibatasi 480 satuan kedalaman (setara cek polos), supaya aset ratusan bagian tidak dituduh berkedip di celah beberapa milimeter.
// Utamanya untuk GLB polos, SEBELUM ditanam tekstur. GLB bertekstur juga bisa (gambarnya dipakai, tiap bagian ditukar urutannya): --akar <folder glb> untuk folder lain.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';
const ROOT = path.resolve(import.meta.dirname, '../..'), arg = process.argv.slice(2), O = {}, K = [];
for (let i = 0; i < arg.length; i++) if (arg[i].startsWith('--')) O[arg[i].slice(2)] = arg[++i]; else K.push(arg[i]);
if (O.daftar) K.push(...fs.readFileSync(O.daftar, 'utf8').trim().split(/\s+/));
const [b, n] = (O.bagian || '0/1').split('/').map(Number), SUDUT = [['depan kiri', -45, 18], ['belakang kanan', 135, 18], ['depan kanan', 45, 18], ['belakang kiri', -135, 18], ['samping', -90, 4], ['atas', 10, 60]];
const HAL = `<!doctype html><canvas id=c></canvas><script src=/engine/three.iife.min.js></script><script src=/engine/three-gltf.iife.min.js></script><script>
let W=720;const T=THREE,R=new T.WebGLRenderer({canvas:c,antialias:false,preserveDrawingBuffer:true});R.setSize(W,W);const S=new T.Scene();S.background=new T.Color('#ff00ff');const cam=new T.PerspectiveCamera(26,1,.1,10),gl=R.getContext();
const baca=()=>{const b=new Uint8Array(W*W*4);gl.readPixels(0,0,W,W,gl.RGBA,gl.UNSIGNED_BYTE,b);return b};
const perSimpul=/[?&]simpul/.test(location.search);window.kedip=async(f,sudut,siapa,w=720)=>{W=w;R.setSize(W,W);const Z={};const s=(await new T.GLTFLoader().parseAsync(await(await fetch(f)).arrayBuffer(),'')).scene,urut={},M=[];let peta=false;S.add(s);
 s.traverse(o=>{if(!o.isMesh)return;const m=o.material;peta||=!!m.map;if(/clearglass/.test(m.name)||m.transparent){o.visible=false;return}if(perSimpul||m.map)urut.n=(urut.n||0)+1;if(perSimpul&&!m.map){const c=urut.n*2654435761>>>0;m.color=new T.Color().setRGB(((c>>>16)&255)/255,((c>>>8)&255)/255,(c&255)/255,T.SRGBColorSpace)}const h=m.color.getHexString()+(perSimpul||m.map?'-'+urut.n:'');urut[h]??=Object.keys(urut).length+1;o.material=new T.MeshBasicMaterial({color:m.color,map:m.map||null,side:m.side,polygonOffset:true,polygonOffsetFactor:0});M.push([o.material,urut[h],o,'#'+h,o.name||o.parent.name||'(tanpa nama)'])});
 const B=new T.Box3().setFromObject(s),C=B.getCenter(new T.Vector3()),L=B.getSize(new T.Vector3()).length(),d=L/2/Math.sin(13*Math.PI/180);cam.near=d-L*.52;cam.far=d+L*.52;cam.updateProjectionMatrix();const H=[];
 const beda=(P,Q,i)=>Math.abs(P[i]-Q[i])+Math.abs(P[i+1]-Q[i+1])+Math.abs(P[i+2]-Q[i+2])>24,dua=()=>[1,-1].map(q=>{M.forEach(([m,i])=>m.polygonOffsetUnits=q*(perSimpul||peta?i*.618034%1*480:i*12));R.render(S,cam);return baca()});
 for(const[,a,e]of sudut){const A=a*Math.PI/180,E=e*Math.PI/180;cam.position.set(C.x+d*Math.cos(E)*Math.sin(A),C.y+d*Math.sin(E),C.z+d*Math.cos(E)*Math.cos(A));cam.lookAt(C);let x=1e9,t=1;
  // dua kali dengan geseran sub-piksel, ambil yang terkecil: batas dua warna yang kebetulan pas di tengah baris piksel bukan kedip
  for(const g of[0,.37]){cam.setViewOffset(W,W,g,g,W,W);const[P,Q]=dua();let n=0,u=0;for(let i=0;i<P.length;i+=4){if(P[i]===255&&P[i+1]===0&&P[i+2]===255)continue;u++;if(beda(P,Q,i))n++}if(n<x){x=n;t=u}if(!x)break;
   if(siapa&&g){R.outputColorSpace=T.LinearSRGBColorSpace;const w=M.map(([m])=>m.color.clone()),pt=M.map(([m])=>m.map);M.forEach(([m])=>{m.map=null;m.needsUpdate=true});M.forEach(([m],i)=>m.color.setRGB(((i+1)>>8)/255,((i+1)&255)/255,0,T.LinearSRGBColorSpace));const[I,J]=dua();M.forEach(([m],i)=>{m.color.copy(w[i]);m.map=pt[i];m.needsUpdate=true});R.outputColorSpace=T.SRGBColorSpace;
    for(let i=0;i<P.length;i+=4)if(beda(P,Q,i)){const a=I[i]*256+I[i+1]-1,b=J[i]*256+J[i+1]-1;if(!M[a]||!M[b])continue;const k=[a,b].sort((x,y)=>x-y).join();(Z[k]??={n:0,a,b,t:[]}).n++;Z[k].t.push([H.length,i/4])}}}
  cam.clearViewOffset();H.push(x/t*100)}
 const siap=Object.values(Z).sort((x,y)=>y.n-x.n).slice(0,siapa||0).map(z=>{const[h,i]=z.t[z.t.length>>1],[,a,e]=sudut[h],A=a*Math.PI/180,E=e*Math.PI/180;cam.position.set(C.x+d*Math.cos(E)*Math.sin(A),C.y+d*Math.sin(E),C.z+d*Math.cos(E)*Math.cos(A));cam.lookAt(C);cam.updateMatrixWorld();
  const r=new T.Raycaster();r.setFromCamera(new T.Vector2((i%W+.5)/W*2-1,(Math.floor(i/W)+.5)/W*2-1),cam);const k=r.intersectObject(M[z.a][2],false)[0];return{n:z.n,sudut:sudut[h][0],a:M[z.a][4]+' '+M[z.a][3],b:M[z.b][4]+' '+M[z.b][3],di:k?k.point.toArray().map(v=>+v.toFixed(2)):null}});
 S.remove(s);s.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}});   // wajib: tanpa ini aset menumpuk dan saling menutupi
 return{H,peta,siap}};
</script>`;
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url); if (/^\/(\?|$)/.test(u)) { r.setHeader('Content-Type', 'text/html'); return r.end(HAL); } fs.readFile((O.akar && u.startsWith('/assets/forma/') ? path.resolve(O.akar) + u.slice(13) : ROOT + u), (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': u.endsWith('.js') ? 'text/javascript' : 'application/octet-stream' }); r.end(d); }); });
await new Promise(o => srv.listen(0, '127.0.0.1', o));
const { chromium } = createRequire(import.meta.url)('playwright'), br = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await br.newPage();
await p.goto(`http://127.0.0.1:${srv.address().port}/${O.simpul ? "?simpul" : ""}`);
for (const k of K.filter((_, i) => i % n === b)) try {
  let { H, peta, siap } = await p.evaluate(a => kedip(...a), [`/assets/forma/${k}.glb`, SUDUT, +O.siapa || 0]);
  // yang dicurigai dicek ulang di resolusi 2×: bidang berimpit persennya tetap, garis batas warna mengecil
  if (Math.max(...H) > .1) { const u = await p.evaluate(a => kedip(...a), [`/assets/forma/${k}.glb`, SUDUT, +O.siapa || 0, 1440]); H = H.map((v, i) => Math.min(v, u.H[i])); siap = u.siap; }
  const i = H.indexOf(Math.max(...H));
  console.log(H[i].toFixed(2).padStart(6) + '%', k, `(${SUDUT[i][0]})${peta ? ' bertekstur' : ''}`, H[i] > .5 ? 'BETULKAN' : H[i] > .1 ? 'lihat' : 'aman');
  for (const z of siap) console.log(`          ${z.n} piksel (${z.sudut})  ${z.a}  ×  ${z.b}  di x,y,z ${z.di}`);
} catch (e) { console.log(' GALAT', k, e.message.split('\n')[0]); }
await br.close(); srv.close();
