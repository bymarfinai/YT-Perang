// 047 — waktu lewat kt(), jadi ikut bergeser saat VO asli masuk. B[] = batas adegan (urutan papan-claude.md).
export default kt => {
 const B=[0, kt('=youre',1)-.15, kt('=and')-.2, kt('=shell')-.3, kt('=and',1)-.2, kt('=its')-.3, kt('=and',2)-.2, kt('=they')-.25, kt('=they',1)-.2, kt('=then')-.25, kt('=and',4)-.15, kt('=so',1)-.3, kt('=gets')-.65, kt('=night')-.55, kt('=and',5)-.15, kt('=big')-.2, kt('=and',6)-.2, kt('=finally')-.25, kt('=while')-.1, kt('=soldiers')-.25, kt('=and',7)-.15, kt('=so',2)-.2, kt('=german',1)-.5, kt('=and',8)-.2];
 const END=kt('=names')+3.4;
 const ledak=(t,v)=>[['boom',t,Math.min(1.25,v*1.35)],['flak',t+.008,v*1.1,(t*7%1-.5)*.7],['bigGun',t+.03,v*.5],['rumble',t+.12,2.2,v*.6]];
 // peluru antitank: tembakan jauh, lalu dentang di baja dan pantulan
 const kena=(t,v)=>[['flak',t-.10,v*.45,.4],['clang',t,150+(t*97%1)*120,v],['thud',t+.01,v*.8],['whistle',t+.03,.38,v*.4]];
 // meriam tank sendiri
 const tank=(t,v)=>[['bigGun',t,v],['boom',t+.01,v*.8],['rumble',t+.08,1.4,v*.5],...ledak(t+.09,v*.55)];
 const tD=[0,1,2,3].map(i=>kt('=takes')-.25+i*.60), tA=kt('=too')-.10, h1=kt('=hits')+.02, h2=h1+.75, ld=kt('=big')+.06, pg=kt('=still')-.02, msk=kt('=through',1)-.30, rdm=kt('=holes')+.42;
 const EV=[
 ...kena(.32,.9),...kena(1.02,.85),['creak',.1,1.2],
 ...kena(B[1]+.55,.6),...kena(B[1]+1.2,.6),...ledak(B[1]+.9,.5),
 ['engineProp',B[2],3,.5],['steps',B[2]+.1,9,.32,.3,0],...ledak(B[2]+1.4,.5),
 ...[.30,.72,1.10,1.52,1.90].flatMap(d=>kena(B[3]+d,.85)),...ledak(B[3]+1.32,.5),
 ...[.35,1.0,1.55,2.35,3.0,3.6].flatMap(d=>kena(B[4]+d,.8)),['creak',B[4]+.6,1.4],['creak',B[4]+2.4,1.2],
 ['paper',B[5]+.1,.6,.35],['stamp',kt('=1941')-.05,.45],['paper',kt('=invaded')-.5,.7,.3],
 ['timpani',kt('=never')-.1],['engineProp',B[6]+.1,2.4,.4],['creak',B[6]+.5,1.3],
 ['steps',B[7]+.05,6,.24,.4,0],['creak',B[7]+.2,1],['click',kt('=anti')+.15],
 ...[.30,.62,.95,1.30,1.62,1.98,2.28].flatMap(d=>kena(B[8]+d,.8)),...ledak(B[8]+1.1,.45),
 ...[.45,1.0].flatMap(d=>kena(B[9]+d,.7)),['creak',B[9]+.35,1.6],['timpani',B[9]+.4],
 ...tD.flatMap(t=>tank(t,.9)),['steps',B[10]+.1,9,.17,.4,0],
 ['steps',B[11]+.05,8,.42,.4,0],['creak',B[11]+.3,1.6],['creak',B[11]+2.2,1.6],['timpani',kt('=88')-.05],
 ['creak',B[12]+.05,.8],...tank(tA,1.05),['clang',tA+.12,180,.7],
 ['steps',B[13]+.4,5,.5,.18,0],['click',B[13]+1.2],
 ['paper',B[14]+.2,.4,.3],['click',B[14]+.7],['clang',B[14]+.5,420,.18],['tick',B[14]+1.0],['tick',B[14]+1.3],['tick',B[14]+1.6],
 ...ledak(ld,1.05),['boom',ld+.05,1.1],['clang',ld+.05,120,.6],
 ['engineProp',B[16]+.25,2.6,.6],['creak',B[16]+.3,1.1],...tank(pg,.95),
 ['engineProp',B[17],2.6,.55],...[.8,1.5,2.0].flatMap(d=>kena(B[17]+d,.45)),...tank(B[17]+1.15,.75),
 ['bigGun',h1-.10,1],...ledak(h1,.75),['clang',h1,110,1],['bigGun',h2-.10,1],...ledak(h2,.75),['clang',h2,125,1],
 ['steps',B[19]+.05,7,.46,.45,0],['click',B[19]+.8],
 ['creak',kt('=starts')-.55,1.6],['timpani',kt('=starts')-.15],['steps',kt('=starts')-.05,8,.17,.5,0],
 ['steps',B[21]+.05,2,.4,.4,0],['clang',msk+.02,480,.4],['clang',msk+.25,360,.25],['steps',msk+.35,3,.18,.4,0],['thud',rdm,1],['boom',rdm,.6],['rumble',rdm+.05,1.4,.4],
 ['hum',B[22]+.2,3.2,.4],['timpani',kt('=buried')-.05],
 ['hum',B[23]+.2,3,.45],['stamp',kt('=nobody')-.05,.4],['timpani',kt('=names')]];
 const BEDS=[{engine:.35,room:.3},{wind:.35},{wind:.3,engine:.35},{wind:.3,fire:.15},{engine:.35,room:.3},{room:.4},{wind:.35,engine:.2},{wind:.35},{wind:.3},{wind:.3,engine:.25},{fire:.45,wind:.3},{wind:.35,fire:.15},{wind:.3,fire:.35},{wind:.3},{wind:.3},{fire:.6,wind:.25},{wind:.35,engine:.3},{engine:.45,wind:.3},{wind:.3,engine:.2},{wind:.4},{wind:.35},{wind:.35},{wind:.4},{wind:.45}];
 return {END,B,EV,BEDS};
};
