const { chromium } = require('playwright');const fs=require('fs');
const SHOTS=JSON.parse(process.argv[2]),tag=process.argv[3],GLBS=process.argv.slice(4);
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:400,height:400}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file:///home/user/YT-Perang/dist/gerak-mocap.html');await p.waitForTimeout(800);await p.selectOption('#bd','1');await p.selectOption('#look','infantri');
await p.addScriptTag({path:'/home/user/YT-Perang/engine/three-gltf.iife.min.js'});await p.addScriptTag({path:'kakiLib.js'});
const glbs=GLBS.map(f=>fs.readFileSync(f).toString('base64'));
const imgs=await p.evaluate(async({glbs,SHOTS})=>{const T=__T;const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.outputColorSpace=T.SRGBColorSpace;const out=SHOTS.map(()=>[]);
 const C0=__galeri.c3();const rends=async(mode)=>{for(const [si,[klip,fr,az,dekat]] of SHOTS.entries()){__galeri.pick(klip);const d=__galeri.total(),x=d*fr;for(let s=Math.max(0,x-.4);s<=x;s+=1/30)__galeri.seek(s);const C=__galeri.c3();
  __kakiIkut(C,mode);const v=new T.Vector3();C.hip.getWorldPosition(v);const bx=new T.Box3().setFromObject(C.root),h=bx.max.y-bx.min.y,yaw=new T.Euler().setFromQuaternion(C.hip.getWorldQuaternion(new T.Quaternion()),'YXZ').y+az;
  const W=dekat?300:260,H=dekat?300:420;R.setSize(W,H);const cam=new T.PerspectiveCamera(dekat?24:26,W/H,.01,50),dk=dekat?h*1.15:h*2.3,ty=dekat?h*.2:h*.46;cam.position.set(v.x+Math.sin(yaw)*dk,ty+h*.04,v.z+Math.cos(yaw)*dk);cam.lookAt(v.x,ty,v.z);R.render(__S,cam);out[si].push(R.domElement.toDataURL('image/png'))}};
 __galeri.pick(SHOTS[0][0]);__galeri.seek(0);
 await rends(0);
 for(const gb of glbs){const C=__galeri.c3();if(C.__kb){C.__kb.kaki.forEach(k=>C.hip.remove(k.root));C.__kb.lama.forEach(m=>m.visible=true)}C.__kb=null;const bin=Uint8Array.from(atob(gb),c=>c.charCodeAt(0)).buffer;await __kakiPasang(C,bin);await rends(1)}
 return out},{glbs,SHOTS});
imgs.forEach((s,i)=>s.forEach((u,j)=>fs.writeFileSync(`${tag}${i}_${j}.png`,Buffer.from(u.split(',')[1],'base64'))));await b.close()})();
