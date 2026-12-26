// Lembar potret aset: material asli seri (motion/kit/forma.js) + tentara 1,75 m sebagai pembanding, satu gambar berisi banyak benda × banyak sudut.
// Pakai: node tools/forma/potret.mjs keluar.jpg [opsi] kunci kunci …
//   --lihat d34,b34,samping,depan,belakang,atas,rendah   sudut (bawaan d34,b34,samping)
//   --kotak 420      ukuran tiap potret (piksel)          --lajur 4   jumlah benda per baris (bawaan 1)
//   --dekat x,y,z,j  close-up: kamera melihat titik engine (x kanan, y atas, z depan) dari jarak j meter, memakai sudut --lihat
//   --kamera x,y,z,kx,ky,kz[,lensa]   kamera bebas (mis. dari dalam ruang), lensa 50°; beberapa kamera dipisah titik koma
//   --pose id:sumbu:nilai,…   gerakkan part (sumbu x|y|z radian, px|py|pz meter); --ujung = semua part di ujung geraknya
//   --timpa <folder>   GLB di folder ini dipakai lebih dulu daripada assets/forma (mis. versi bertekstur dari branch lain, tanpa menyalinnya ke repo)
//   --langit '#hex'    warna langit/latar            --tanah 0   tanpa bidang tanah pembanding (medan, laut, benda di bawah lantai)
//   --laut <y>        bidang air biru setinggi y (pantai, kapal)
//   --susun berkas.json   benda lain di sekitar benda utama (uji pasangan): [{"kunci":…,"di":[[x,y,z,putar°,skala],…],"pose":"id:sumbu:nilai,…","buka":1}];:[x,y,z,putar°] di baris berisi kunci utama memindahkan benda utama
//   --buka 1         sembunyikan part `buka` (tampilan potong)     --isi 0  tanpa berkas -dalam     --orang 0  tanpa tentara
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';
import { STOK } from './stok-alutsista.mjs';
const ROOT = path.resolve(import.meta.dirname, '../..');
const arg = process.argv.slice(2), O = { lihat: 'd34,b34,samping', kotak: 420, lajur: 1, orang: 1, isi: 1, buka: 0 }, sisa = [];
for (let i = 0; i < arg.length; i++) if (arg[i] === '--ujung') O.ujung = 1; else if (arg[i].startsWith('--')) O[arg[i].slice(2)] = arg[++i]; else sisa.push(arg[i]);
const [keluar, ...kunci] = sisa, SUDUT = { d34: [-.62, .3], b34: [2.5, .36], samping: [-Math.PI / 2, .03], depan: [0, .04], belakang: [Math.PI, .06], atas: [-.02, 1.5], rendah: [-.8, -.02] };
let lama = [], cerita = [];
try { cerita = (await import('./stok-cerita.mjs')).STOK; } catch (e) { console.error('stok-cerita dilewati:', e.message.split('\n')[0]); }
try { lama = (await import('./stok-perang.mjs')).STOK; } catch (e) { console.error('stok-perang dilewati:', e.message.split('\n')[0]); }
const daftar = kunci.map(k => cerita.find(s => s.kunci === k) || STOK.find(s => s.kunci === k) || lama.find(s => s.kunci === k) || { kunci: k, halus: 24, kotor: .5, poros: {}, anak: {}, gerak: {}, titik: {}, buka: [] }).filter(s => fs.existsSync(`${ROOT}/assets/forma/${s.kunci}.glb`) || console.log('belum ada glb:', s.kunci));
const susun = O.susun ? JSON.parse(fs.readFileSync(O.susun, 'utf8')).map(q => ({ ...(cerita.find(s => s.kunci === q.kunci) || STOK.find(s => s.kunci === q.kunci) || lama.find(s => s.kunci === q.kunci) || { halus: 24, kotor: .5, poros: {}, anak: {}, buka: [] }), ...q })) : [];
const kit = fs.readFileSync(ROOT + '/motion/kit/forma.js', 'utf8');
const HAL = `<!DOCTYPE html><meta charset="utf-8"><canvas id="c"></canvas><script src="/engine/three.iife.min.js"></script><script src="/engine/three-gltf.iife.min.js"></script><script>
var V3=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),DEG=Math.PI/180,C=h=>new THREE.Color(h);
var rng=s=>{let a=s*7919+13;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
var kanvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};var tekstur=c=>{const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t};
</script><script src="/kit.js"></script><script>
const cv=document.getElementById('c'),R=new THREE.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:true});R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.15;
const S=new THREE.Scene(),langit=new THREE.HemisphereLight('#dfe9f2','#8a7a62',1.7),surya=new THREE.DirectionalLight('#fff1d8',3.2),cam=new THREE.PerspectiveCamera(28,1,.05,4000);S.background=C('#b9c4c9');
S.add(langit,surya,surya.target);surya.castShadow=true;surya.shadow.mapSize.set(2048,2048);surya.shadow.bias=-.0004;surya.shadow.normalBias=.02;
const tanah=new THREE.Mesh(new THREE.CircleGeometry(1500,64),new THREE.MeshStandardMaterial({color:'#9c8f75',roughness:1}));tanah.rotation.x=-Math.PI/2;tanah.position.y=-.004;tanah.receiveShadow=true;S.add(tanah);
let orang=null,aktor=null;
async function muatOrang(){try{const d=await(await fetch('/orang.json')).json(),g=new THREE.Group();for(const m of d){const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.Float32BufferAttribute(m.pos,3));if(m.uv)b.setAttribute('uv',new THREE.Float32BufferAttribute(m.uv,2));if(m.col)b.setAttribute('color',new THREE.Float32BufferAttribute(m.col,m.cs));if(m.idx)b.setIndex(m.idx);m.gr.forEach(x=>b.addGroup(x.start,x.count,x.materialIndex));b.computeVertexNormals();
const ms=await Promise.all(m.mats.map(async q=>{const o=new THREE.MeshStandardMaterial({color:q.w,roughness:q.r,vertexColors:q.vc,transparent:q.tr,alphaTest:q.at,side:q.ds});if(q.tex){const im=new Image();im.src=q.tex;await im.decode();const t=new THREE.Texture(im);t.needsUpdate=true;t.colorSpace=THREE.SRGBColorSpace;t.flipY=q.flip;t.wrapS=t.wrapT=THREE.RepeatWrapping;o.map=t}return o}));
const x=new THREE.Mesh(b,m.gr.length?ms:ms[0]);x.castShadow=x.receiveShadow=true;g.add(x)}const bb=new THREE.Box3().setFromObject(g),s=1.75/(bb.max.y-bb.min.y);g.children.forEach(x=>x.position.set(-(bb.min.x+bb.max.x)/2,-bb.min.y,-(bb.min.z+bb.max.z)/2));g.scale.setScalar(s);orang=new THREE.Group();orang.add(g);S.add(orang)}catch(e){}}
async function muat(k){if(GLB[k])return;const b=await(await fetch('/assets/forma/'+k+'.glb')).arrayBuffer();GLB[k]=await new Promise((o,g)=>new THREE.GLTFLoader().parse(b,'',o,g))}
let tamu=null;
async function pasangTamu(L){tamu=new THREE.Group();for(const q of L){if(q.orang){if(orang)for(const[x,y,z,r=0,k=1]of q.di){const o=orang.clone();o.visible=true;o.position.set(x,y,z);o.rotation.y=r*DEG;o.scale.multiplyScalar(k);tamu.add(o)}continue}
 await muat(q.kunci);const a=formaAktor(q.kunci,{halus:q.halus,kotor:q.kotor,poros:q.poros,anak:q.anak});await Promise.all(FORMA_ANTRE.splice(0));const P=a.userData.parts;if(q.pose)q.pose.split(',').forEach(w=>{const[i,b,c]=w.split(':');if(!P[i]){console.error('tanpa part',q.kunci,i);return}if(b[0]==='p')P[i].position[b[1]]+=+c;else P[i].rotation[b]=+c});if(q.buka)formaBuka(a,q.sembunyi||q.buka,true);a.updateMatrixWorld(true);
 const M=q.di.map(([x,y,z,r=0,k=1,rx=0,rz=0])=>new THREE.Matrix4().compose(V3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx*DEG,r*DEG,rz*DEG,'YXZ')),V3(k,k,k)));
 if(M.length<3){M.forEach(m=>{const g=new THREE.Group();g.add(a.clone());g.applyMatrix4(m);tamu.add(g)})}else a.traverse(o=>{if(!o.isMesh||!o.visible)return;const n=o.isInstancedMesh?o.count:1,im=new THREE.InstancedMesh(o.geometry,o.material,M.length*n),t=new THREE.Matrix4();im.castShadow=im.receiveShadow=true;im.frustumCulled=false;let j=0;for(const m of M)for(let i=0;i<n;i++){t.copy(m).multiply(o.matrixWorld);if(o.isInstancedMesh){const u=new THREE.Matrix4();o.getMatrixAt(i,u);t.multiply(u)}im.setMatrixAt(j++,t)}tamu.add(im)})}
 S.add(tamu)}
window.potret=async(s,O,sudut,px,susun)=>{if(susun.length&&!tamu)await pasangTamu(susun);await muat(s.kunci);if(s.isi&&+O.isi)await muat(s.isi);if(aktor){S.remove(aktor);aktor.traverse(o=>o.isMesh&&o.geometry.dispose())}
 aktor=formaAktor(s.kunci,{halus:s.halus,kotor:s.kotor,poros:s.poros,anak:s.anak,isi:s.isi&&+O.isi?s.isi:undefined});await Promise.all(FORMA_ANTRE.splice(0));S.add(aktor);if(s.sikap&&!+O.terbang){const[a,y,z]=s.sikap,c=Math.cos(a),n=Math.sin(a);aktor.rotation.x=a;aktor.position.set(0,y-y*c+z*n,z-y*n-z*c)}aktor.updateMatrixWorld(true);
 const bb=new THREE.Box3(),_v=V3();aktor.traverse(o=>{if(o.isMesh){const p=o.geometry.attributes.position;for(let i=0;i<p.count;i++)bb.expandByPoint(_v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld))}});const u=bb.getSize(V3()),info={ukuran:[u.x,u.z,u.y].map(v=>+v.toFixed(2)),alas:+bb.min.y.toFixed(3),part:Object.keys(aktor.userData.parts)};let tri=0;aktor.traverse(o=>{if(o.isMesh)tri+=(o.geometry.index?o.geometry.index.count:o.geometry.attributes.position.count)/3});info.tri=tri|0;
 const P=aktor.userData.parts,atur=(id,sb,n)=>{const p=P[id];if(!p){info.tanpa=(info.tanpa||[]).concat(id);return}if(sb[0]==='p')p.position[sb[1]]+=n;else p.rotation[sb]=n};
 if(O.pose)O.pose.split(',').forEach(q=>{const[a,b,c]=q.split(':');atur(a,b,+c)});if(O.ujung)for(const[id,v]of Object.entries(s.gerak||{}))if(id!=='roda'&&v[0]!=='lepas')atur(id,v[0],Math.abs(v[2])>7?.6:v[2]);
 if(+O.buka)formaBuka(aktor,s.buka||[],true);
 if(orang){orang.visible=!!+O.orang&&!O.kamera&&!susun.length;orang.position.set(bb.min.x-.65,0,Math.min(bb.max.z,(bb.min.z+bb.max.z)/2+1));orang.rotation.y=-.35;if(orang.visible)bb.expandByPoint(V3(bb.min.x-1,1.75,0).setZ((bb.min.z+bb.max.z)/2))}
 const pusat=bb.getCenter(V3()),rad=Math.max(.12,bb.getSize(V3()).length()/2);surya.position.set(pusat.x+rad*1.2,rad*2.6,pusat.z+rad*1.6);surya.target.position.copy(pusat);Object.assign(surya.shadow.camera,{left:-rad*1.5,right:rad*1.5,top:rad*1.5,bottom:-rad*1.5,near:.02,far:rad*8});surya.shadow.camera.updateProjectionMatrix();
 R.setSize(px,px,false);const L=[];const jepret=()=>{cam.near=Math.max(.01,Math.min(.5,rad/200));cam.updateProjectionMatrix();R.render(S,cam);L.push(cv.toDataURL('image/jpeg',.9))};
 if(O.langit)S.background=C(O.langit);if(O.tanah==='0')tanah.visible=false;if(O.laut!=null){tanah.visible=true;tanah.position.y=+O.laut;tanah.material.color.set('#3f7f8c');tanah.material.roughness=.35;}if(O.kamera)for(const q of O.kamera.split(';')){const[x,y,z,a,b,c,l]=q.split(',').map(Number);cam.fov=l||50;langit.intensity=3.4;cam.position.set(x,y,z);cam.lookAt(a,b,c);jepret()}
 else for(const[az,el]of sudut){cam.fov=28;langit.intensity=1.7;const ar=V3(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el));cam.position.copy(pusat).add(ar);cam.lookAt(pusat);cam.updateMatrixWorld(true);const kn=V3().setFromMatrixColumn(cam.matrixWorld,0),at=V3().setFromMatrixColumn(cam.matrixWorld,1),k=Math.tan(14*DEG)*.93;let t=pusat,d=0;for(let i=0;i<8;i++){const q=V3(i&1?bb.max.x:bb.min.x,i&2?bb.max.y:bb.min.y,i&4?bb.max.z:bb.min.z).sub(pusat);d=Math.max(d,q.dot(ar)+Math.max(Math.abs(q.dot(kn)),Math.abs(q.dot(at)))/k)}{const T=[];aktor.traverse(o=>{if(o.isMesh){const p=o.geometry.attributes.position;for(let i=0;i<p.count;i+=5)T.push(V3().fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld))}});let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9;for(const v of T){v.sub(pusat);const x=v.dot(kn),y=v.dot(at);a0=Math.min(a0,x);a1=Math.max(a1,x);b0=Math.min(b0,y);b1=Math.max(b1,y)}t=pusat.clone().addScaledVector(kn,(a0+a1)/2).addScaledVector(at,(b0+b1)/2);d=0;for(const v of T){const x=Math.abs(v.dot(kn)-(a0+a1)/2),y=Math.abs(v.dot(at)-(b0+b1)/2);d=Math.max(d,v.dot(ar)+Math.max(x,y)/k)}}if(O.dekat){const[x,y,z,j]=O.dekat.split(',').map(Number);t=V3(x,y,z);d=j}
  cam.position.set(t.x+d*Math.sin(az)*Math.cos(el),Math.max(.02,t.y+d*Math.sin(el)),t.z+d*Math.cos(az)*Math.cos(el));cam.lookAt(t);jepret()}
 return{L,info}};muatOrang().then(()=>window.siap=1)</script>`;
const MIME = { '.js': 'text/javascript', '.json': 'application/json' };
const srv = http.createServer((q, r) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end(HAL); }
  if (u === '/kit.js') { r.writeHead(200, { 'content-type': 'text/javascript' }); return r.end(kit.slice(0, kit.indexOf('/* ============ [kit] HIAS FORMA'))); }
  const tp = O.timpa && u.startsWith('/assets/forma/') ? path.join(path.resolve(O.timpa), path.basename(u)) : '', p = tp && fs.existsSync(tp) ? tp : u === '/orang.json' ? ROOT + '/dist/gudang-aset/orang.json' : path.join(ROOT, u);
  if (!(p === tp || p.startsWith(ROOT)) || !fs.existsSync(p)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r);
}).listen(0, '127.0.0.1');
await new Promise(ok => srv.on('listening', ok));
const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch(fs.existsSync('/opt/pw-browsers/chromium') ? { executablePath: '/opt/pw-browsers/chromium' } : {});
const p = await b.newPage({ viewport: { width: 500, height: 500 } });
p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => m.type() === 'error' && !/404/.test(m.text()) && console.log('ERR', m.text()));
await p.goto(`http://127.0.0.1:${srv.address().port}/`); await p.waitForFunction(() => window.siap, null, { timeout: 60000 });
const sudut = O.lihat.split(',').map(n => SUDUT[n] || n.split(':').map(Number)), px = +O.kotak, sel = [];
for (const s of daftar) {
  const { L, info } = await p.evaluate(([s, O, sudut, px, susun]) => potret(s, O, sudut, px, susun), [s, O, sudut, px, susun]);
  sel.push([s.kunci, L]);
  const [l, pj, t] = info.ukuran, beda = s.ukuran ? s.ukuran.map((v, i) => (v ? Math.round((info.ukuran[i] / v - 1) * 100) : 0)) : null;
  console.log(`${s.kunci}  L ${l} P ${pj} T ${t}${beda ? `  selisih acuan ${beda.map(v => (v > 0 ? '+' : '') + v + '%').join(' ')}` : ''}  alas ${info.alas}  ${info.tri} segitiga  part: ${info.part.join(' ')}${info.tanpa ? '  ✘ TIDAK ADA PART: ' + info.tanpa.join(' ') : ''}`);
}
if (sel.length) {
  const nl = +O.lajur, ns = sel[0][1].length, W = nl * ns * px, H = Math.ceil(sel.length / nl) * (px + 22);
  const g = await b.newPage({ viewport: { width: W, height: H } });
  await g.setContent(`<body style="margin:0;background:#23251b;color:#efe8cf;font:15px/22px sans-serif;display:grid;grid-template-columns:repeat(${nl},${ns * px}px)">` + sel.map(([k, L]) => `<div><div style="height:22px;padding-left:6px">${k}</div><div style="display:flex">${L.map(x => `<img src="${x}" width="${px}" height="${px}">`).join('')}</div></div>`).join(''));
  await g.waitForFunction(() => [...document.images].every(i => i.complete)); fs.mkdirSync(path.dirname(path.resolve(keluar)), { recursive: true });
  await g.screenshot({ path: keluar, type: 'jpeg', quality: 88 });
}
await b.close(); srv.close();
