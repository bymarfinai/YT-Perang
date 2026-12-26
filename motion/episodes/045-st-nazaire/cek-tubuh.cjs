/* Cek TUBUH tentara stok per adegan (cek-gerak.cjs hanya melihat posisi benda): telapak selip, badan beku, klip diputar mundur, sendi melonjak.
   Butuh ORG = {nama: tentara(...)} di adegan.  node motion/episodes/045-st-nazaire/cek-tubuh.cjs [EP]   → beku harus 0%, mundur hanya untuk sikap bertahan, slip orang diam < 0,1 m/dtk */
const EP=process.argv[2]||'045-st-nazaire';
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:270,height:480}});p.on('pageerror',e=>console.log('GALAT',e.message));await p.goto('file://'+require('path').resolve(__dirname,'../../../output/mf',EP,'index.html')+'?clean=1');
await p.waitForFunction(()=>{try{return typeof ORG!=='undefined'&&typeof ADEGAN!=='undefined'&&window.MF&&(window.MF.siap===undefined||window.MF.siap)}catch(e){return false}},null,{timeout:120000});await p.waitForTimeout(6000);
const r=await p.evaluate(()=>{REN.render=()=>{};const o=[];const KL={};for(const k in ORG){for(const c in ORG[k].klip){const q=ORG[k].klip[c];KL[c]=[q.n,q.fps,!!q.siklus,q.laju&&+q.laju.toFixed(2)]}}
const dt=1/30,V=new THREE.Vector3(),I=new THREE.Matrix4();const P=new THREE.Vector3();
for(const k in ORG){const A=ORG[k];A._p=A.pose;A.pose=(c,t,x)=>{A.kl=c;A.tt=t;return A._p(c,t,x)}}
const F=new THREE.Frustum(),M=new THREE.Matrix4();
ADEGAN.forEach((a,i)=>{const t0=a[0],t1=ADEGAN[i+1]?ADEGAN[i+1][0]:TOTAL,st={};
for(let t=t0+.02;t<t1-.02;t+=dt){T_NOW=t;gambar(t);S.updateMatrixWorld(true);cam.updateMatrixWorld();cam.matrixWorldInverse.copy(cam.matrixWorld).invert();M.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);F.setFromProjectionMatrix(M);
for(const k in ORG){const A=ORG[k];if(!A.root.visible||!A.root.parent.visible)continue;A.root.getWorldPosition(P);P.y+=.9;if(!F.containsPoint(P))continue;const d=P.distanceTo(cam.position);
const key=k+' '+A.kl,s=st[key]=st[key]||{n:0,beku:0,slip:0,slipm:0,ns:0,putar:0,d:99,y0:9,y1:-9,l:null,a:t,mund:0};s.n++;s.d=Math.min(s.d,d);s.z=t;
const cur={r:A.root.position.clone(),f:[],q:[],tt:A.tt};for(const f of['LeftFoot','RightFoot','LeftToeBase','RightToeBase']){const q=A.root.children.find(c=>c.name===f);if(q)cur.f.push(q.getWorldPosition(new THREE.Vector3()).applyMatrix4(I.copy(A.root.parent.matrixWorld).invert()))}
A.root.children.forEach(c=>{if(c.isBone)cur.q.push(c.quaternion.clone())});
const lo=Math.min(...cur.f.map(f=>f.y))-A.root.position.y;s.y0=Math.min(s.y0,lo);s.y1=Math.max(s.y1,lo);
if(s.l&&s.t>t-.05){let m=0;cur.q.forEach((q,j)=>{const g=q.angleTo(s.l.q[j]);if(g>m){m=g;if(g>s.gm||!s.gm){s.gm=g;s.nm=A.root.children.filter(c=>c.isBone)[j].name+"@"+t.toFixed(2)}}});s.putar=Math.max(s.putar,m/dt*57.3);if(m<1e-4)s.beku++;if(cur.tt<s.l.tt-1e-6)s.mund++;
let mi=9;cur.f.forEach((f,j)=>{if(f.y-A.root.position.y<lo+.03){mi=Math.min(mi,Math.hypot(f.x-s.l.f[j].x,f.z-s.l.f[j].z)/dt)}});if(mi<9){s.slip+=mi;s.ns++;s.slipm=Math.max(s.slipm,mi)}}
s.l=cur;s.t=t}}
for(const k in st){const s=st[k];o.push([a[1],k,s.a.toFixed(1)+'-'+s.z.toFixed(1),'jrk '+s.d.toFixed(0),'slip '+(s.slip/(s.ns||1)).toFixed(2)+'/'+s.slipm.toFixed(1),'beku '+Math.round(100*s.beku/s.n)+'%','mundur '+Math.round(100*s.mund/s.n)+'%','putar '+s.putar.toFixed(0)+" "+s.nm,'kaki '+s.y0.toFixed(2)+'..'+s.y1.toFixed(2)].join(' | '))}});
return [JSON.stringify(KL),...o]});console.log(r.join('\n'));await b.close()})()
