// Close-up QA for the prop kit (engine/props.js): each prop from 3 angles, with edge lines.
//   npm run qa:props            -> qa/props/index.html
//   npm run qa:props -- dozer   -> only props whose name contains "dozer"
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import { ROOT } from './lib.mjs';

const only = process.argv[2] || '';
const dir = path.join(ROOT, 'qa', 'props');
fs.mkdirSync(dir, { recursive: true });
for (const f of fs.readdirSync(dir)) if (f.endsWith('.png')) fs.rmSync(path.join(dir, f));
const three = fs.readFileSync(path.join(ROOT, 'engine', 'three.iife.min.js'), 'utf8');
const props = fs.readFileSync(path.join(ROOT, 'engine', 'props.js'), 'utf8');
const html = `<!doctype html><html><body style="margin:0;background:#cfe0ee"><script>${three}</script><script>${props}</script><script>
const r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(640,640);r.shadowMap.enabled=true;document.body.appendChild(r.domElement);
r.outputColorSpace=THREE.SRGBColorSpace;
const tex=(c1,c2)=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle=c1;g.fillRect(0,0,64,64);g.fillStyle=c2;for(let i=0;i<60;i++)g.fillRect(Math.random()*64,Math.random()*64,8,3);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;return t};
const TX={road:tex('#5a5b5e','#4a4b4e'),brick:tex('#b56a4e','#93503a'),roof:tex('#a85640','#8a432f'),wood:tex('#9a7546','#7a5a30'),olive:tex('#ffffff','#e6e6e6'),concrete:tex('#b9b2a4','#9d9587'),stone:tex('#b9b2a4','#a39b8d'),grass:tex('#6f9a4a','#5c8a3c'),plaster:tex('#efe9dc','#e2dccd')};
const rep=(t,x,y)=>{const c=t.clone();c.needsUpdate=true;c.repeat.set(x,y);return c};
const mesh=(geo,m,cast=true,recv=true)=>{const x=new THREE.Mesh(geo,m);x.castShadow=cast;x.receiveShadow=recv;return x};
const M=(map,color='#fff')=>new THREE.MeshStandardMaterial({map,color,roughness:.9});
function mergeGeos(list){const gs=list.map(g=>{const n=g.index?g.toNonIndexed():g;if(!n.attributes.uv)n.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(n.attributes.position.count*2),2));return n});const out=new THREE.BufferGeometry();for(const [k,sz] of [['position',3],['normal',3],['uv',2]]){let len=0;gs.forEach(g=>len+=g.attributes[k].array.length);const arr=new Float32Array(len);let o=0;gs.forEach(g=>{arr.set(g.attributes[k].array,o);o+=g.attributes[k].array.length});out.setAttribute(k,new THREE.BufferAttribute(arr,sz))}return out}
function grime(geo,y0=.35,y1=1.35,mud='#6e5d47'){const p=geo.attributes.position,a=[],c=new THREE.Color(),m=new THREE.Color(mud),w=new THREE.Color('#fff');for(let i=0;i<p.count;i++){const k=Math.min(1,Math.max(0,(p.getY(i)-y0)/(y1-y0)));c.copy(m).lerp(w,k);a.push(c.r,c.g,c.b)}geo.setAttribute('color',new THREE.Float32BufferAttribute(a,3));return geo}
function prof(pts,depth,bev=.04){const sh=new THREE.Shape();sh.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)sh.lineTo(pts[i][0],pts[i][1]);sh.closePath();const g=new THREE.ExtrudeGeometry(sh,{depth:depth-2*bev,bevelEnabled:true,bevelThickness:bev,bevelSize:bev,bevelSegments:2});g.translate(0,0,-(depth-2*bev)/2);return g}
const P=YTProps(THREE,{mesh,M,TX,rep,oliveTex:TX.olive,grime,prof,mergeGeos,L_FX:3});
const list={plane:()=>P.plane({body:'#8b938c'}),dozer:()=>P.dozer(),compressor:()=>P.compressor(),fieldGun:()=>P.fieldGun(),gun25pdr:()=>P.gun25pdr(),emu:()=>{const g=new THREE.Group();const a=P.emu();g.add(a);const b=P.emu();b.userData.pose({running:1,run:.15,angry:1,helmet:1});b.position.z=1.4;g.add(b);const c=P.emu();c.userData.pose({peck:1});c.position.z=-1.4;g.add(c);g.scale.setScalar(2);return g},wheel:()=>P.wheel(.5,.3),
  landingCraft:()=>P.landingCraft(),winch:()=>P.winch(),beachHut:()=>P.beachHut(),umbrella:()=>P.umbrella(),deckChair:()=>P.deckChair(),helicopter:()=>P.helicopter(),patrolBoat:()=>P.patrolBoat(),loudspeaker:()=>P.loudspeaker(4),reelRecorder:()=>P.reelRecorder(),palm:()=>P.palm(),jungleTree:()=>P.jungleTree(),fern:()=>P.fern(),drillShip:()=>P.drillShip(),trawler:()=>P.trawler(),submarine:()=>P.submarine(),claw:()=>P.claw(),stiltHouse:()=>P.stiltHouse(),tent:()=>P.tent(),truck30s:()=>P.truck30s(),lewisGun:()=>P.lewisGun(),homestead:()=>P.homestead(),windpump:()=>P.windpump(),wheatClump:()=>P.wheatClump(),galleon:()=>P.galleon({flag:'nl'}),nutmeg:()=>P.nutmeg(),balance:()=>P.balance(),dutchHouse:()=>P.dutchHouse(),windmill:()=>P.windmill(),skyscraper:()=>P.skyscraper({spire:true}),oldCannon:()=>P.oldCannon(),cipherSculpture:()=>P.cipherSculpture(),archiveShelf:()=>P.archiveShelf(),gavel:()=>P.gavel(),stealthJet:()=>P.stealthJet(),stealthBay:()=>{const j=P.stealthJet();j.userData.bay(1);j.userData.gear.visible=false;j.rotation.x=Math.PI;j.position.y=2;const g=new THREE.Group();g.add(j);return g},stealthTop:()=>{const j=P.stealthJet();j.rotation.z=-.9;return j},samLauncher:()=>{const l=P.samLauncher();l.userData.elev.rotation.z=.6;return l},radarVan:()=>P.radarVan(),mainframe:()=>P.mainframe(4),shelter:()=>P.shelter(),parachute:()=>P.parachute(),bat:()=>{const b=P.bat({bomb:true});b.userData.flap(.5);b.scale.setScalar(6);return b},batTop:()=>{const b=P.bat({bomb:true});b.userData.flap(0);b.scale.setScalar(6);b.rotation.x=-1.2;b.position.y=2;return b},batCanister:()=>{const c=P.batCanister();c.userData.open(1);return c},fuelTank:()=>P.fuelTank(),barracks:()=>P.barracks(),dentalChair:()=>P.dentalChair(),classicBuilding:()=>P.classicBuilding(),u2:()=>P.u2(),airliner:()=>P.airliner(),suburbHouse:()=>P.suburbHouse(),streetLamp:()=>P.streetLamp(),hangar:()=>P.hangar(),pentagonBld:()=>{const p=P.pentagonBld();p.children.slice(-1)[0].visible=true;return p},watchtower:()=>P.watchtower(),barbedFence:()=>P.barbedFence(10),gameBoard:()=>{const b=P.gameBoard({dot:true});b.scale.setScalar(4);return b},boardOpen:()=>{const b=P.gameBoard();b.userData.open(1);b.scale.setScalar(4);return b},printPress:()=>P.printPress(),parcel:()=>{const p=P.parcel();p.scale.setScalar(3);return p},pelicanBomb:()=>P.pelicanBomb(),pelicanOpen:()=>{const b=P.pelicanBomb();b.userData.open(1);return b},skinnerBox:()=>{const b=P.skinnerBox();b.scale.setScalar(4);return b},ammoCrate:()=>{const g=new THREE.Group();const c=P.ammoCrate();c.scale.setScalar(3);g.add(c);const s=P.shell25();s.scale.setScalar(3);s.position.set(1.6,0,0);g.add(s);return g},abbeyRuins:()=>P.abbeyRuins(),cargoShip:()=>P.cargoShip(),roroShip:()=>P.cargoShip({kind:'roro',hull:'#2a3a5a'}),portCrane:()=>P.portCrane(),pickup60s:()=>P.pickup60s(),pickupUS:()=>P.pickupUS(),kombi:()=>P.kombi(),compactVan:()=>P.compactVan(),sr71:()=>P.sr71(),jetTanker:()=>P.jetTanker(),iceBlocks:()=>{const g=new THREE.Group();const a=P.iceBlock('ice');a.userData.shatter(.4);g.add(a);const b=P.iceBlock('pykrete');b.position.x=1;g.add(b);g.scale.setScalar(3);return g},iceCarrier:()=>P.iceCarrier(),protoHut:()=>P.protoHut()};
window.names=Object.keys(list).filter(n=>${JSON.stringify(only.toLowerCase())}.split(",").some(q=>n.toLowerCase().includes(q)));
const scene=new THREE.Scene();scene.background=new THREE.Color('#cfe0ee');
scene.add(new THREE.HemisphereLight('#ffffff','#7a8aa8',1.4));const sun=new THREE.DirectionalLight('#fff4e0',2.2);sun.position.set(6,10,7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8});scene.add(sun);
const ground=mesh(new THREE.PlaneGeometry(60,60).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#d8cfb8'}));scene.add(ground);
const cam=new THREE.PerspectiveCamera(35,1,.05,200);let cur=null;
window.show=(name,view)=>{if(cur)scene.remove(cur);cur=new THREE.Group();const o=list[name]();cur.add(o);
  const b=new THREE.Box3().setFromObject(o);o.position.y-=Math.min(0,b.min.y);
  o.traverse(m=>{if(m.isMesh&&!m.isInstancedMesh&&m.layers.mask===1){const e=new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry,35),new THREE.LineBasicMaterial({color:'#1b1519'}));m.add(e)}});
  scene.add(cur);const bb=new THREE.Box3().setFromObject(cur),c=bb.getCenter(new THREE.Vector3()),s=bb.getSize(new THREE.Vector3()).length();
  const dirs=[[1,.45,.9],[-1,.35,-.6],[.15,.25,1.3],[0,1,.001],[0,.02,1],[1,.08,.001]];const d=new THREE.Vector3(...dirs[view]).normalize().multiplyScalar(s*1.25);cam.position.copy(c).add(d);cam.lookAt(c);r.render(scene,cam)};
</script></body></html>`;
const f = path.join(dir, 'viewer.html'); fs.writeFileSync(f, html);
let browser; for (const channel of ['chrome', 'msedge', undefined]) { try { browser = await chromium.launch({ channel, args: ['--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'] }); break; } catch {} }
const page = await browser.newPage({ viewport: { width: 640, height: 640 } });
const errors = []; page.on('pageerror', e => errors.push(String(e)));
await page.goto(pathToFileURL(f).href);
const names = await page.evaluate('window.names');
const shots = [];
for (const n of names) for (let v = 0; v < (process.env.VIEWS ? +process.env.VIEWS : 3); v++) { try { await page.evaluate(([n, v]) => window.show(n, v), [n, v]); } catch (e) { errors.push(n + ': ' + e.message); break; } const p = `${n}-${v}.png`; await page.screenshot({ path: path.join(dir, p) }); shots.push(p); }
await browser.close();
fs.writeFileSync(path.join(dir, 'index.html'), `<!doctype html><body style="background:#111;color:#ddd;font:13px system-ui"><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">${shots.map(s => `<figure style="margin:0"><img src="${s}" style="width:100%"><figcaption>${s}</figcaption></figure>`).join('')}</div>`);
console.log(`✔ ${shots.length} gambar → qa/props/index.html`);
if (errors.length) console.log('⚠', errors.join('\n'));
