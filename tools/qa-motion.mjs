// qa-motion: cari kendaraan/benda panjang yang bergerak mundur (ke arah lokal −x) atau meluncur ke samping.
// Konvensi prop: depan = +x lokal. Pakai: node tools/qa-motion.mjs 037 [012 ...]  → qa/motion-NNN.json + ringkasan
import fs from 'node:fs';import path from 'node:path';import {pathToFileURL} from 'node:url';import {buildEpisode,EP_DIR} from './lib.mjs';import {launchBrowser} from './gate.mjs';
const eps=process.argv.slice(2);const br=await launchBrowser();const all={};
for(const ep of eps){const slug=fs.readdirSync(EP_DIR).find(d=>d.startsWith(ep));const pg=await br.newPage({viewport:{width:270,height:480}});
 await pg.goto(pathToFileURL(buildEpisode(slug)).href+'?render=1');try{await pg.waitForFunction('window.__ready===true',null,{timeout:120000})}catch{console.log(ep,'gagal dimuat');continue}
 const res=await pg.evaluate(()=>{const S=window.__SHOTS,END=window.__END,sc=window.__scene,cam=window.__camera,T=sc.children[0].constructor;
  const THREE_=window.__eval('THREE'),UPD=window.__eval('update');const B=new THREE_.Box3(),F=new THREE_.Frustum(),M=new THREE_.Matrix4();const out=[];
  const objs=sc.children.filter(o=>{let m=false;o.traverse(c=>{if(c.isMesh&&!(c.material&&c.material.map&&c.geometry&&c.geometry.type==='PlaneGeometry'))m=true});return m&&!o.isLight&&!o.isCamera});
  // ukuran lokal tiap objek (tanpa rotasi/posisi)
  const dims=new Map();for(const o of objs){const p=o.position.clone(),q=o.quaternion.clone();o.position.set(0,0,0);o.quaternion.identity();o.updateMatrixWorld(true);B.setFromObject(o);const s=new THREE_.Vector3();B.getSize(s);dims.set(o,s);o.position.copy(p);o.quaternion.copy(q);o.updateMatrixWorld(true)}
  const cand=objs.filter(o=>{const s=dims.get(o);return s.x>=2.5&&s.x>=1.15*s.z&&s.x<400});
  for(let i=0;i<S.length;i++){const t0=S[i][0],t1=i+1<S.length?S[i+1][0]:END;if(t1-t0<.3)continue;let prev=null;
   for(let t=t0+.1;t<t1-.05;t+=.25){UPD(t);cam.updateMatrixWorld();M.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);F.setFromProjectionMatrix(M);
    const cur=new Map();for(const o of cand){if(!o.visible)continue;let vis=true,p=o.parent;while(p){if(!p.visible)vis=false;p=p.parent}if(!vis)continue;B.setFromObject(o);if(!F.intersectsBox(B))continue;
     const wp=new THREE_.Vector3();o.getWorldPosition(wp);const ax=new THREE_.Vector3(1,0,0).applyQuaternion(o.getWorldQuaternion(new THREE_.Quaternion()));cur.set(o,{wp,ax,t})}
    if(prev)for(const [o,c] of cur){const p=prev.get(o);if(!p)continue;const v=c.wp.clone().sub(p.wp).divideScalar(c.t-p.t);v.y=0;const sp=v.length();if(sp<1.5)continue;v.normalize();const ax=c.ax.clone();ax.y=0;if(ax.length()<.3)continue;ax.normalize();const d=v.dot(ax);
     const kind=d<-.7?'MUNDUR':Math.abs(d)<.5?'MENYAMPING':null;if(kind){const s=dims.get(o);out.push({shot:S[i][1],t:+c.t.toFixed(1),kind,speed:+sp.toFixed(1),dot:+d.toFixed(2),size:[s.x,s.y,s.z].map(x=>+x.toFixed(1)),pos:[c.wp.x,c.wp.y,c.wp.z].map(x=>Math.round(x))})}}
    prev=cur}}
  // gabung per shot+objek
  const g={};for(const r of out){const k=r.shot+'|'+r.kind+'|'+r.size.join('x');if(!g[k])g[k]={...r,n:0};g[k].n++}return Object.values(g)});
 all[ep]=res;console.log(ep,res.length?res.map(r=>`${r.shot}@${r.t} ${r.kind} ${r.speed}m/s ukuran ${r.size.join('×')} di ${r.pos.join(',')} (${r.n}x)`).join('\n   '):'bersih');await pg.close()}
fs.mkdirSync('qa',{recursive:true});fs.writeFileSync('qa/motion.json',JSON.stringify(all,null,1));await br.close();
