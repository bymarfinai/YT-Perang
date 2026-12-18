#!/usr/bin/env node
/* Pratinjau kaki Blender di galeri mocap (bisa diputar): dist/gerak-mocap.html + tombol "Kaki: prosedural | Blender".
   Kaki dipasang lewat fungsi ENGINE YTChars3D.kakiGLB (sama dengan episode ber-KAKI_BLENDER).
     node tools/cozyclay/galeri-mocap.mjs && node tools/baku/pratinjau.mjs   → dist/kaki-blender.html */
import fs from 'node:fs'; import path from 'node:path';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..'), rd = f => fs.readFileSync(path.join(ROOT, f));
const glb = {}; for (const [k, f] of [['kaki_panjang', 'assets/kaki/kaki-panjang.glb'], ['kaki_pendek', 'assets/kaki/kaki-pendek.glb']]) if (fs.existsSync(path.join(ROOT, f))) glb[k] = rd(f).toString('base64');
let html = rd('dist/gerak-mocap.html').toString();
const ui = `<label for="kk">Kaki</label><select id="kk"><option value="1">Blender (baru)</option><option value="0">Prosedural (lama)</option><option value="2">Gantian tiap 1,5 dtk</option></select>`;
html = html.replace('<label for="look">Tokoh</label>', ui + '<label for="look">Tokoh</label>');
const js = `<script>${rd('engine/three-gltf.iife.min.js')}</script><script>(async()=>{const T=window.__T,D=${JSON.stringify(glb)},G={};
for(const[k,b] of Object.entries(D)){const bin=Uint8Array.from(atob(b),c=>c.charCodeAt(0)).buffer;G[k]=await new Promise((r,j)=>new T.GLTFLoader().parse(bin,'',r,j))}
const kk=document.getElementById('kk'),bd=document.getElementById('bd');if(bd&&bd.value!=='1'){bd.value='1';bd.dispatchEvent(new Event('change'))}
const cap=document.getElementById('cap');(function loop(){const C=window.__galeri&&__galeri.c3();if(C&&C.look.celana){const g=G[C.look.celana.pendek?'kaki_pendek':'kaki_panjang'];
 if(g&&!C.__kaki)YTChars3D.kakiGLB(T,C,g,T.SkeletonUtils.clone);if(C.__kaki){const m=kk.value==='2'?Math.floor(performance.now()/1500)%2:+kk.value;C.__kaki.nyala(m===1);cap.dataset.kaki=m?'Kaki Blender':'Kaki prosedural'}}
 requestAnimationFrame(loop)})()})()</script><style>#cap::after{content:attr(data-kaki);display:block;color:#f2c94c;font-size:13px}</style>`;
html = html.replace('</body>', js + '</body>');
html = html.replace(/<title>[^<]*<\/title>/, '<title>Pratinjau kaki Blender</title><meta name="claude:search" content="Galeri gerak 3D tokoh kartun yang bisa diputar untuk membandingkan kaki prosedural lama dengan kaki buatan Blender: bot tentara bercelana panjang dan sepatu bola bercelana pendek. Pilih klip gerak (jalan, lari, jongkok, merangkak), tokoh, dan sudut kamera; tombol Kaki menukar lama dan baru.">');
const out = path.join(ROOT, 'dist/kaki-blender.html'); fs.writeFileSync(out, html); console.log(out, (html.length / 1024 | 0) + ' KB', Object.keys(glb));
