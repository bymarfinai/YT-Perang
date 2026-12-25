// 048 — waktu lewat kt(), jadi ikut bergeser saat VO asli masuk. B[] = batas adegan (urutan papan-claude.md, sama dengan ADEGAN di ep.src).
export default kt => {
 const B=[0, kt('=ships')-.3, kt('=youve')-.25, kt('=everybodys')-.25, kt('=its')-.3, kt('=this')-.2, kt('=theyve')-.25, kt('=so')-.15, kt('=closer',1)-.5, kt('=then')-.15, kt('=destroyer')-.3, kt('=blows')-.34, kt('=fleet',1)-.3, kt('=four',1)-.4, kt('=one',1)-.12, kt('=destroyer',1)+.55, kt('=whole')-.3, kt('=twelve')-.3, kt('=island',2)-.75, kt('=ships',2)-.15, kt('=would')-.2];
 const END=kt('=around')+3.8;
 // ledakan berlapis: nada rendah + letupan nada tengah (terdengar di speaker HP) + gema
 const ledak=(t,v)=>[['boom',t,Math.min(1.25,v*1.35)],['flak',t+.008,v*1.1,(t*7%1-.5)*.7],['bigGun',t+.03,v*.5],['rumble',t+.12,2.4,v*.7]];
 const salvo=(t,v)=>[['bigGun',t,v],['boom',t+.02,Math.min(1.25,v*1.1)],['flak',t+.05,v*.7,.2],['rumble',t+.15,2.2,v*.6]];
 const jauh=(t,v=.35)=>[['bigGun',t,v,-.3],['rumble',t+.1,1.6,v*.6]];
 const air=(t,v)=>[['boom',t,v*.7],['splashBig',t+.05,v]];
 const T0b=kt('=orders')-.45, a1=kt('=open')+.02, a2=kt('=fire')+.16, k1=kt('=couple')+.12, k2=kt('=hits')+.10, L=kt('=blows')+.04, b2=kt('=hits',1)+.12, g=kt('=gone',1)-.02, T17b=kt('=carriers')+1.0, balik=kt('=called',1)-.05;
 const EV=[
 ...jauh(.05,.6),...ledak(.42,1.0),...jauh(.55,.4),...air(.10,.5),...air(.95,.6),['whistle',.85,.5,.5],...ledak(1.35,1.05),...air(1.9,.5),['whistle',1.75,.5,.5],...ledak(2.25,1.0),...ledak(T0b+.75,.8),...ledak(T0b+1.75,.6),
 ...jauh(B[1]+.12,.7),...jauh(B[1]+.6,.5),...jauh(B[1]+.95,.65),...air(B[1]+.5,.5),['engineProp',B[1]+.1,1.6,.2],
 ['paper',B[2]+.1,.6,.3],...Array.from({length:6},(_,i)=>['stamp',kt('=six')+.18+i*.085,.24]),...Array.from({length:4},(_,i)=>['paper',kt('=four')+i*.10,.25,.2]),
 ...ledak(B[3]+.5,.55),...ledak(B[3]+1.7,.6),['clang',B[3]+.9,170,.2],['creak',B[3]+1.1,.8],
 ['paper',B[4]+.15,.6,.3],['stamp',B[4]+.6,.3],['timpani',kt('=pearl')-.1],['waves',B[5]+.2,3.4,.3],
 ['engineProp',B[6]-.2,2.4,.6],...[.15,.62,1.05,1.5].map((d,i)=>ledak(B[6]+d,.7+.08*i)).flat(),['whistle',B[6]+.3,.8,.5],
 ['waves',B[7]+.2,3,.3],['creak',B[7]+1.2,1],...jauh(B[8]+.3,.6),...ledak(B[8]+.9,.6),...jauh(B[8]+1.4,.5),...jauh(B[8]+2.3,.6),['creak',B[8]+.5,1.4],...ledak(B[8]+2.5,.55),
 ['clang',B[9]+.2,150,.5],...salvo(a1,1.25),...jauh(a1+.22,.7),['clang',a1+.35,110,.4],...salvo(a2,1.25),...jauh(a2+.2,.7),
 ['whistle',B[10]+.05,.5,.6],...air(kt('=destroyer')+.1,.8),...air(kt('=hayate')+.35,.9),['whistle',k1-.55,.5,.6],...ledak(k1,1.05),...ledak(k2,1.1),['clang',k1+.2,130,.6],
 ...ledak(L,1.25),...ledak(L+.16,1.2),...ledak(L+.34,.9),['rumble',L+.3,3.4,.9],['splashBig',L+.4,.8],['creak',L+.8,1.8],['rumble',kt('=gone')-.2,2.4,.4],['steam',kt('=gone')+.2,1.6,.3],
 ...air(B[12]+.1,.45),...air(B[12]+.55,.45),['horn',B[12]+.4],['engineProp',B[13]+.05,2.6,.8],['timpani',B[13]+.1],
 ['wail',B[14],.9,.7],['gun',B[14]+.1,7,.45],['whistle',b2-.75,.75,.8],...ledak(b2,1.2),['gun',b2+.35,6,.35],
 ['engineProp',B[15]+.05,1.2,.45],['rumble',B[15]+.1,.9,.4],...ledak(g,1.25),...ledak(g+.10,1.2),['splashBig',g+.3,1],
 ['waves',B[16]+.1,3,.35],['horn',B[16]+.6],['steps',kt('=landing')-.2,6,.22,.18,0],
 ['timpani',B[17]+.1],['engineProp',B[17]+.4,2.6,.35],['engineProp',T17b,1.8,.4],['horn',B[17]+1.4],
 ...ledak(B[18]+.35,.85),...ledak(B[18]+1.35,.8),['engineProp',B[18]+.6,1.9,.6],
 ['horn',B[19]+.5],['engineProp',B[19]+.1,2.4,.2],['creak',balik+.3,1.4],['splashBig',balik+.4,.4],
 ['waves',B[20]+.2,4.4,.4],['rumble',B[20]+.3,3,.3],['horn',B[20]+2.2]];
 const BEDS=[{sea:.35},{sea:.45,engine:.15},{room:.4},{sea:.3},{room:.4},{sea:.35},{sea:.15,engine:.3},{sea:.4,engine:.15},{sea:.35},{sea:.3},{sea:.4,engine:.15},{sea:.3,fire:.45},{sea:.4,engine:.15},{sea:.2,engine:.35},{sea:.35,fire:.2},{sea:.35,fire:.35},{sea:.4},{sea:.4,engine:.25},{sea:.2,fire:.45},{sea:.4,engine:.15},{sea:.45}];
 return {END,B,EV,BEDS};
};
