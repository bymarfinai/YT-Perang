// 044 — waktu lewat kt(), jadi ikut bergeser saat VO asli masuk. B[] = batas adegan (urutan papan-claude.md).
export default kt => {
 const B=[0, kt('=its')-.2, kt('=six')-.25, kt('=and',2)-.2, kt('=this')-.25, kt('=the',2)-.2, kt('=hes',1)-.25, kt('=keeps')-.15, kt('=and',6)-.25, kt('=the',6)-.2, kt('=but')-.25, kt('=hes',2)-.2, kt('=one',1)-.2, kt('=when')-.25, kt('=climbs')-.3, kt('=leads')-.35, kt('=later')-.2, kt('=ten')-.25, kt('=and',9)-.2];
 const END=kt('=murphy',2)+3.4;
 const ledak=(t,v)=>[['boom',t,Math.min(1.25,v*1.35)],['flak',t+.008,v*1.1,(t*7%1-.5)*.7],['bigGun',t+.03,v*.5],['rumble',t+.12,2.2,v*.6]];
 const rentet=(t,n,v)=>[['gun',t,n,v],['bigGun',t,v*.16],['flak',t+n*.085+.05,v*.16,.3]];
 // rentetan senapan mesin mengikuti irama gambar: periode 1,25 dtk, menembak 74%
 const mg=(a,b,v)=>{const L=[];for(let k=Math.floor(a/1.25);k*1.25<b;k++){const s=Math.max(a,k*1.25),e=Math.min(b,k*1.25+.925);if(e-s>.12)L.push(...rentet(s,Math.max(2,Math.round((e-s)*9)),v));}return L;};
 const siul=(t,v)=>['whistle',t-.55,.55,v];
 const dk=kt('=himself')+.15-B[7], hit=kt('=hit')+.10, habis=kt('=run')-.05, jln=kt('=walks')-.2;
 const EV=[
 ...mg(.75,B[1],.6),...ledak(.95,.6),...ledak(1.9,.65),['clang',.2,170,.35],
 ['steam',B[1]+.1,1.6,.6],['clang',B[1]+1.1,220,.3],['hum',kt('=its',1)-.1,1.5,.5],...ledak(B[1]+3.2,.45),
 ['engineProp',B[2],3.4,.6],['creak',B[2]+.3,1.4],['creak',B[2]+1.6,1.2],...ledak(B[2]+1.0,.5),...ledak(B[2]+3.1,.6),...ledak(B[2]+4.2,.5),['steps',B[2]+2.2,9,.26,.3,0],
 ['steps',B[3]+.05,9,.2,.45,0],['paper',B[3]+.2,.5],
 ['paper',B[4]+.1,.6,.35],['stamp',B[4]+.75,.4],
 ...mg(B[5]+.3,B[6],.55),...ledak(B[5]+1.4,.5),['timpani',kt('=audie')-.05],
 ['click',B[6]+.15],['ping',B[6]+.3,.15],siul(B[6]+.9,.3),...ledak(B[6]+.9,.55),siul(B[6]+1.9,.3),...ledak(B[6]+1.9,.55),
 ...[.10,.18,.36,.44,.62,.70,.86,.96].flatMap((u,i)=>[...(i%2?[]:[siul(B[7]+u*dk,.25+.05*i)]),...ledak(B[7]+u*dk,.45+.10*i)]),
 ...mg(B[8]+.1,B[9],.5),['steam',B[8]+.1,1.8,.6],...ledak(B[8]+.5,.4),
 ['engineProp',B[9],3,.55],['creak',kt('=blow')+.1,1.2],['timpani',kt('=blow')-.05],['engineProp',kt('=stay')-.1,1.8,.6],['creak',kt('=stay'),1.2],
 ...mg(B[10],B[11],.5),['steps',B[10]+.1,7,.24,.4,0],...ledak(B[10]+.55,.55),
 ...mg(B[11],hit,.7),['clang',hit,320,.9],['flak',hit,.7,.3],['thud',hit+.05,.9],...mg(hit+.75,B[12],.75),...ledak(B[11]+2.2,.45),
 ...mg(B[12],B[13],.55),...[.5,1.2,2.0,2.7].flatMap(d=>ledak(B[12]+d,.5)),['tick',B[12]+.3],['tick',B[12]+1.0],['tick',B[12]+1.7],['tick',B[12]+2.4],
 ...mg(B[13],habis,.75),['click',habis+.02],['click',habis+.22],['clang',habis+.25,420,.3],['steam',habis+.1,1,.35],
 ['paper',B[14]+.1,.6],['thud',B[14]+.70,.8],['steps',B[14]+1.1,3,.5,.4,0],['steps',jln+.1,4,.5,.4,0],
 ['steps',B[15]+.05,9,.2,.55,0],['cheer',B[15]+.1,1.6,.45],...ledak(B[15]+.5,.5),...ledak(B[15]+1.4,.5),['timpani',B[15]+.05],
 ['hum',B[16]+.2,3,.4],['paper',B[16]+1.6,.3],['timpani',kt('=they',1)],
 ...mg(B[17],B[17]+3.0,.4),...ledak(B[17]+.8,.4),['click',B[17]+.9],...ledak(B[17]+2.2,.4),['tick',B[17]+1.6],['tick',B[17]+1.9],['tick',B[17]+2.2],
 ['hum',B[18]+.2,3,.5],['click',B[18]+.3],['stamp',kt('=audie',2)-.05,.45],['timpani',kt('=audie',2)-.05]];
 const BEDS=[{wind:.3,fire:.4},{wind:.2,fire:.6},{wind:.35,engine:.3},{wind:.35,fire:.2},{room:.4},{wind:.3,fire:.3},{wind:.3,fire:.3},{wind:.4},{fire:.6,wind:.2},{wind:.3,engine:.35},{wind:.4},{fire:.4,wind:.3},{wind:.4,fire:.2},{wind:.3,fire:.35},{wind:.45,fire:.15},{wind:.35},{fire:.45,wind:.15},{wind:.15,crowd:.12},{wind:.2}];
 return {END,B,EV,BEDS};
};
