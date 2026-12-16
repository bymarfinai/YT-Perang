import {spawn} from 'node:child_process';import fs from 'node:fs/promises';import path from 'node:path';import {setTimeout as sleep} from 'node:timers/promises';
const dir=process.cwd(),profile=await fs.mkdtemp(path.join(dir,'cdp-profile-')), chrome=process.env.CHROME;
await fs.mkdir(profile,{recursive:true});
const proc=spawn(chrome,['--headless','--no-sandbox','--disable-dev-shm-usage','--disable-background-networking','--disable-component-update','--no-first-run','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--remote-debugging-port=0','--remote-debugging-address=127.0.0.1','--user-data-dir='+profile,'--window-size=1200,910','about:blank'],{stdio:['ignore','ignore','pipe']});
let ws;try{
 let port;for(let i=0;i<40;i++){try{port=(await fs.readFile(path.join(profile,'DevToolsActivePort'),'utf8')).split('\n')[0];break}catch{await sleep(250)}}
 if(!port)throw Error('no devtools port');const tabs=await(await fetch('http://127.0.0.1:'+port+'/json/list')).json();ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j});
 let id=0;const pending=new Map();ws.onmessage=e=>{let m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){let [r,j]=pending.get(m.id);pending.delete(m.id);m.error?j(m.error):r(m.result)}};
 function call(method,params={}){return new Promise((r,j)=>{const n=++id;pending.set(n,[r,j]);ws.send(JSON.stringify({id:n,method,params}));})}
 const ev=async expression=>(await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true})).result.value;
 await call('Page.enable');await call('Page.navigate',{url:'file://'+dir+'/rialto-gen2-qa.html'});
 let result;for(let i=0;i<50;i++){await sleep(300);result=await ev('JSON.stringify({ready:document.body?.dataset.ready,error:document.body?.dataset.error,status:document.getElementById("status")?.textContent,states:document.body?.dataset.states})');if(result&&(JSON.parse(result).ready||JSON.parse(result).error))break}
 console.log(result);if(!result||JSON.parse(result).ready!=='yes')throw Error('preview not ready');
 for(const [n,e] of [['day','mode(0)'],['night','mode(1)'],['blackout','mode(2)'],['old','mode(0);selectAsset()']]){await ev(e);await sleep(300);const s=await call('Page.captureScreenshot',{format:'png'});await fs.writeFile(n+'.png',Buffer.from(s.data,'base64'));console.log('saved',n)}
}finally{ws?.close();proc.kill('SIGTERM')}
