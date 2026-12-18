from pathlib import Path
import base64,json
p=Path(__file__).parent
b=lambda path:base64.b64encode(path.read_bytes()).decode()
models={'h102-schabers':b(p/'h102-schabers.glb'),'h107-julian':b(p/'h107-julian.glb')}
head='<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Schabers · Gen 2 dressing QA</title><style>body{margin:0;background:#161b21;color:#eee;font:14px system-ui}header{padding:12px 18px}button{padding:8px 12px;margin:3px;border:1px solid #666;border-radius:5px;background:#272f39;color:white}canvas{display:block;width:100%;height:auto}small{color:#bbb}</style></head><body><header><b>EPS 024 · Schabers H1.01 — Gen 2 dressing QA</b><br><small>Original repo material kit; independent QA lighting, not Motion-format.</small><br><button onclick="mode(0)">Day</button><button onclick="mode(1)">Night</button><button onclick="mode(2)">Blackout</button><button onclick="selectAsset()">Compare existing</button><button onclick="angle(0)">Front</button><button onclick="angle(.40)">3/4</button><button onclick="angle(2.7)">Rear</button><button onclick="detail()">Close-up</button><span id="status">Loading…</span></header><div id="stage"></div>'
def script(s):return '<script>'+s.replace('</script','<\\/script')+'</script>'
pre="""
const C=s=>new THREE.Color(s), V3=(...v)=>new THREE.Vector3(...v), DEG=Math.PI/180;
function rng(s){return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}}
function kanvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function tekstur(c){const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t}
function kanvasTex(w,h,fn){const c=kanvas(w,h);fn(c.getContext('2d'),w,h);return tekstur(c)}
"""
post="""
let renderer,scene,cam,key,fill,ambient,ground,hero,old,selected,night=0,az=.4,zoom=false;
const status=document.getElementById('status');
function fail(e){status.textContent='ERROR '+String(e);document.body.dataset.error=String(e)}
window.addEventListener('error',e=>fail(e.message));window.addEventListener('unhandledrejection',e=>fail(e.reason));
function angle(a){az=a;zoom=false;draw()}
function detail(){zoom=!zoom;az=.12;draw()}
function selectAsset(){selected=selected===hero?old:hero;hero.visible=selected===hero;old.visible=selected===old;zoom=false;draw()}
function mode(m){night=m;draw()}
function draw(){if(!selected)return;
 const bb=new THREE.Box3().setFromObject(selected),size=bb.getSize(V3()),center=bb.getCenter(V3());
 const radius=Math.max(size.x,size.y,size.z)*(zoom?.58:1.70);
 const target=zoom?V3(0,3.8,bb.max.z-1.1):V3(center.x,size.y*.45,center.z);
 cam.position.copy(target).add(V3(Math.sin(az)*radius,zoom?radius*.10:radius*.32,Math.cos(az)*radius));cam.lookAt(target);
 const on=night===1?1:0;rialtoBlackout(hero,on);old.userData.malam(on);
 ambient.intensity=night===0?1.05:night===1?.48:.29;key.intensity=night===0?2.0:night===1?.60:.43;fill.intensity=night===0?.75:.36;
 key.color.set(night===0?'#fff3db':'#a5b9ed');scene.background.set(night===0?'#aab5bb':'#121d30');ground.material.color.set(night===0?'#666765':'#353c48');
 renderer.render(scene,cam);
 const lamps=hero.userData.parts.lamps;let em=[];if(lamps)lamps.traverse(m=>{if(m.isMesh)em.push(m.material.emissiveIntensity)});
 status.textContent=(selected===hero?'Schabers':'Julian')+' | '+['Day','Night','Blackout'][night]+' | lamp group '+(lamps?'OK':'MISSING');
 document.body.dataset.qa=JSON.stringify({lampGroup:!!lamps,lampEmissive:em,materials:hero.children.length,mode:night});
}
async function init(){
 renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});renderer.setSize(1120,680);renderer.setPixelRatio(1);renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 document.getElementById('stage').appendChild(renderer.domElement);scene=new THREE.Scene();scene.background=new THREE.Color();cam=new THREE.PerspectiveCamera(40,1120/680,.1,180);
 ambient=new THREE.HemisphereLight('#e5e9f2','#615343',1);scene.add(ambient);
 key=new THREE.DirectionalLight('#fff4df',2);key.position.set(-18,28,25);key.castShadow=true;key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:1,far:90});key.shadow.bias=-.001;key.shadow.normalBias=.03;scene.add(key);
 fill=new THREE.DirectionalLight('#b4d3f4',.7);fill.position.set(20,9,-12);scene.add(fill);
 ground=new THREE.Mesh(new THREE.PlaneGeometry(150,150),new THREE.MeshStandardMaterial({color:'#666765',roughness:.92}));ground.rotation.x=-Math.PI/2;ground.position.y=-.025;ground.receiveShadow=true;scene.add(ground);
 hero=formaAktor('h102-schabers',{induk:scene,benih:24,kotor:.55,nyala:1,lampu:0});old=formaAktor('h107-julian',{induk:scene,benih:24,kotor:.55,nyala:1,lampu:0});
 await formaSiap();old.visible=false;selected=hero;let q=new URLSearchParams(location.search);if(q.has('old'))selectAsset();if(q.has('front'))az=0;if(q.has('detail')){zoom=true;az=.12}night=Number(q.get('mode')||0);draw();
 window.qaStates=[];let orig=night;for(let i of [0,1,2]){night=i;draw();window.qaStates.push(JSON.parse(document.body.dataset.qa))}night=orig;draw();document.body.dataset.states=JSON.stringify(window.qaStates);document.body.dataset.ready='yes';
}
init().catch(fail);
"""
html=head+script((p/'three.min.js').read_text())+script((p/'GLTFLoader.js').read_text())+script('window.__GLB='+json.dumps(models)+';'+pre)+script((p/'forma.js').read_text())+script((p/'batch-dressing.js').read_text())+script(post)+'</body></html>'
(p/'batch-gen2-qa.html').write_text(html)
print(len(html))
