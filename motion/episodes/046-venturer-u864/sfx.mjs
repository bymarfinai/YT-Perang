// 046 — waktu lewat kt(), ikut bergeser saat VO asli masuk. B[] = batas adegan (urutan papan-claude.md).
export default kt => {
 const B=[0, kt('=thing')-.2, kt('=underwater')-.2, kt('=nobody')-.3, kt('=february')-.25, kt('=secret')-.25, kt('=but')-.2, kt('=british')-.25, kt('=because')-.15, kt('=so')-.15, kt('=follows')-.25, kt('=batteries')-.35, kt('=while')-.3, kt('=not')-.3, kt('=fires')-.35, kt('=torpedoes')-.1, kt('=different')-.55, kt('=dives')-.4, kt('=germans',1)-.25, kt('=dodge')-.2, kt('=dodge',1)-.2, kt('=dodge',2)-.2, kt('=turn')-.3, kt('=fourth')+.12, kt('=went')+.1, kt('=still')-.35, kt('=both')-.5];
 const END=kt('=underwater',2)+3.4, kena=kt('=fourth')+.48, luncur=[0,1,2,3].map(i=>B[15]+.10+i*(B[16]-B[15]-.35)/3.6);
 const ledak=(t,v)=>[['boom',t,Math.min(1.25,v*1.35)],['flak',t+.008,v*1.1,(t*7%1-.5)*.7],['bigGun',t+.03,v*.5],['rumble',t+.12,2.4,v*.7]];
 const EV=[
 ['hum',.05,B[1],.7],['ping',.25,.22],['bubbles',.3,1.5],['creak',B[0]+1.5,.9],
 ['timpani',B[1]+.05],['hum',B[1],2.7,.8],['rumble',B[1]+.2,2.4,.4],['creak',B[2]+.6,.8],
 ['torpedo',B[3]+.05,2.4,.75],['bubbles',B[3]+.8,1.5],
 ['paper',B[4]+.1,.6,.3],['stamp',kt('=1945')+.05,.3],['thud',kt('=norway')-.1,.35],['thud',kt('=germans')+.4,.35],
 ['paper',B[5]+.02,.5,.3],['timpani',kt('=secret')-.05],['stamp',kt('=japan')+.1,.3],
 ...Array.from({length:12},(_,i)=>['clang',B[6]+.1+i*.31,95+(i%3)*28,.38]),['rumble',B[6]+.05,3.7,.6],['bubbles',B[6]+.3,2.6],['creak',B[6]+2.0,1.1],
 ['click',B[7]+.3],['creak',B[7]+1.0,.8],['hum',B[7]+.1,3,.4],
 ['ping',B[8]+.05,1.0],['ping',B[8]+.70,.6],['timpani',B[8]+.72],
 ['hum',B[9]+.05,1.4,.5],['click',B[9]+.35],['click',B[9]+.9],
 ...[0,1,2,3].map(i=>['clang',B[10]+.15+i*.42,110,.18]),['hum',B[10]+.05,2,.6],
 ['hum',B[11]+.05,1.2,.7],['click',B[11]+.6],['click',B[11]+1.0],['creak',B[11]+1.3,.8],
 ...[0,1,2,3,4,5].map(i=>['paper',B[12]+.3+i*.42,.25,.22]),
 ['click',B[13]+.35],['whoosh',kt('=aiming',1)-.15,.4],['timpani',kt('=aiming',1)-.05],['click',kt('=where')-.1],['click',kt('=going')-.1],['click',kt('=run')-.1],
 ['clang',B[14]+.12,320,.35],['steam',kt('=fires')+.1,1.0,.8],['thud',kt('=fires')+.1,.9],
 ...luncur.flatMap(t=>[['steam',t,.35,.65],['thud',t,.7],['torpedo',t+.05,.9,.6],['bubbles',t+.1,.8]]),
 ...[0,1,2,3].map(i=>['click',B[16]+.1+i*.14]),['torpedo',B[16]+.1,1.2,.35],
 ['bubbles',B[17]+.05,1.3],['steam',B[17]+.1,1.1,.6],['creak',B[17]+.7,1],['rumble',B[17]+.1,1.4,.5],
 ['torpedo',B[18]+.2,1.9,.35],['timpani',kt('=hear',1)+.45],['thud',kt('=hear',1)+.5,.4],
 ...[19,20,21].flatMap(i=>[['torpedo',B[i]+.02,B[i+1]-B[i],.95],['creak',B[i]+.5,.9],['timpani',B[i]+.05]]),
 ['torpedo',B[22]+.02,kena-B[22],1],['rumble',B[22]+.3,2.4,.5],
 ...ledak(kena,1.25),...ledak(kena+.16,.9),['splashBig',kena+.15,.8],['clang',kena+.25,85,.8],['bubbles',kena+.4,1.6],['creak',kena+1.0,1.4],
 ['creak',B[24]+.15,1.6],['rumble',B[24],1.9,.8],['bubbles',B[24]+.05,1.4],['clang',B[24]+.8,70,.6],
 ['thud',B[25]+.1,.6],['creak',B[25]+.7,1.3],['bubbles',B[25]+.6,1.8],['timpani',kt('=only')-.05],
 ['hum',B[26]+.05,END-B[26]-.3,.55],['bubbles',B[26]+.5,1.8],['ping',END-1.9,.4]];
 const uw=(k,e={})=>Object.assign({underwater:k},e), BEDS=[uw(.45),uw(.45),uw(.35),uw(.4),{room:.4},{room:.4},uw(.4,{engine:.3}),{room:.3,hum:.25},uw(.35),{room:.25,underwater:.25},uw(.4),{hum:.35,room:.2},{room:.3,hum:.2},{room:.25},{room:.3,hum:.3},uw(.45),{room:.25},uw(.5),{room:.3,hum:.3},uw(.45),uw(.45),uw(.45),uw(.45),uw(.5),uw(.5),uw(.4),uw(.4)];
 return {END,B,EV,BEDS};
};
