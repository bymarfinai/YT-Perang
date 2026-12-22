#!/usr/bin/env node
/* Galeri Opa v3 (memakai YTChars3D.badanGLB engine, sama dengan episode TOKOH_V3): semua klip mocap diputar di badan baru (assets/tokoh/opa-badan.glb, 21 tulang Mixamo) dengan data utuh assets/gerak/v3.
   Kepala = kepala engine (wajah 2D: ekspresi, bicara, kedip tetap jalan karena tokoh lama memutar klip yang sama di belakang layar).
   Penapak tanah dijalankan tiap frame: telapak & jari dekat tanah disejajarkan permukaan, badan diangkat bila sepatu tembus.
     node tools/cozyclay/galeri-mocap.mjs && node tools/baku/galeri-v3.mjs   → dist/opa-v3.html */
import fs from 'node:fs'; import path from 'node:path';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..'), rd = f => fs.readFileSync(path.join(ROOT, f));
const V3 = {}; for (const f of fs.readdirSync(path.join(ROOT, 'assets/gerak/v3'))) if (f.endsWith('.json')) { const j = JSON.parse(rd('assets/gerak/v3/' + f)); V3[j.nama] = j; }
let html = rd('dist/gerak-mocap.html').toString();
html = html.replace(/<title>[^<]*<\/title>/, '<title>Opa v3 gerak</title><meta name="claude:search" content="Galeri gerak 3D yang bisa diputar: Opa Jenderal dengan badan baru ber-rig 21 tulang memutar puluhan klip mocap (lari, tendang, bicara, kerja, perang). Pilih klip dan sudut kamera, tukar badan baru dan lama. Mirip penampil animasi karakter atau pustaka gerak.">');
const js = `<script>${rd('engine/three-gltf.iife.min.js')}</script><script>window.__V3=${JSON.stringify(V3)};window.__GLB3="${rd('assets/tokoh/opa-badan.glb').toString('base64')}";</script>
<script>(async()=>{const T=window.__T,bd=document.getElementById('bd'),lk=document.getElementById('look');
if(bd.value!=='1'){bd.value='1';bd.dispatchEvent(new Event('change'))}lk.value='host';lk.dispatchEvent(new Event('change'));await new Promise(r=>setTimeout(r,300));
{const hl=new T.HemisphereLight('#fff8ec','#8a7a62',1.6),dl=new T.DirectionalLight('#ffffff',1.6);dl.position.set(-2,4,3);__S.add(hl,dl)}
const bin=Uint8Array.from(atob(__GLB3),c=>c.charCodeAt(0)).buffer,g=await new Promise((r,j)=>new T.GLTFLoader().parse(bin,'',r,j));
// SAMA dengan episode (TOKOH_V3): engine YTChars3D.badanGLB memasang badan, kepala & tangan engine, mocap utuh / salinan pose, lapisan sikap (IK) dan penapak
const C=__galeri.c3();YTChars3D.badanGLB(T,C,g,T.SkeletonUtils.clone,__V3);
window.__sebelumRender=()=>{const c=__galeri.c3(),cap=document.getElementById('cap');if(!cap)return;if(!c.__badan){cap.dataset.v3='tokoh ini belum punya badan v3 (hanya Opa)';return}
 const n=c.__v3&&c.__v3.nama,ada=n&&__V3[n];cap.dataset.v3='Opa v3 · '+(ada?'mocap utuh':'salinan pose')+(c.__pegang&&c.__pegang()?' + sikap memegang (IK)':'')};
})()</script><style>#cap::after{content:attr(data-v3);display:block;color:#f2c94c;font-size:13px}</style>`;
html = html.replace('</body>', js + '</body>');
const out = path.join(ROOT, 'dist/opa-v3.html'); fs.writeFileSync(out, html); console.log(out, (html.length / 1048576).toFixed(1) + ' MB', Object.keys(V3).length + ' klip v3');
