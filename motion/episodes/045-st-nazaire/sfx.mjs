// 045 — waktu lewat kt(), jadi ikut bergeser saat VO asli masuk. B[] = batas adegan (urutan papan-claude.md, sama dengan ADEGAN di scene).
export default kt => {
 const B=[0, kt('=four')-.1, kt('=plan')-.3, kt('=first')-.5, kt('=tonight')-.45, kt('=its')-.2, kt('=theres')-.2, kt('=british')-.45, kt('=eight')-.3, kt('=they')-.15, kt('=then')-.2, kt('=so',1)-.25, kt('=man')-.4, kt('=slam')-.55, kt('=commandos')-.25, kt('=fight')-.25, kt('=more')-.25, kt('=sits')-1.25, kt('=morning')-.2, kt('=officers')-.9, kt('=noon')-.7, kt('=goes')-.3, kt('=hours')-.95, kt('=if')-.2];
 const END=kt('=empty')+3.6;
 // tiap ledakan berlapis: nada rendah + letupan nada tengah (terdengar di speaker HP) + gema
 const ledak=(t,v)=>[['boom',t,Math.min(1.25,v*1.35)],['flak',t+.008,v*1.1,(t*7%1-.5)*.7],['bigGun',t+.03,v*.5],['rumble',t+.12,2.4,v*.7]];
 const rentet=(t,n,v)=>[['gun',t,n,v],['flak',t+n*.085+.05,v*.18,.4]];
 const g=kt('=gun')+.18, tH=kt('=slam')+.22, tL=kt('=goes')+.32, fl=kt('=flash')-.1;
 const EV=[
 ['engineProp',.05,2.6,.35],['creak',.5,.6],['hum',.05,2.6,.5],
 ['whoosh',B[1]+.05,.5,.4],['clang',B[1]+.3,170,.45],['tick',kt('=explosives')+.1,.4],['timpani',kt('=packed')-.05],
 ['splashBig',B[2]+.2,.55],['timpani',kt('=crash')-.05],['horn',kt('=crash')+.1],
 ['engineProp',B[3]+.1,2.6,.3],['creak',B[4]+.4,.6],['whoosh',kt('=german')-.4,.5,.4],
 ['paper',B[5]+.2,.6,.3],['stamp',B[5]+1.0,.4],
 ['waves',B[6]+.1,3,.4],['horn',B[6]+.5],['clang',B[7]+.6,120,.45],
 ['click',kt('=searchlights')-.05],['clang',kt('=searchlights'),320,.4],['clang',kt('=searchlights')+.35,300,.35],['siren',kt('=searchlights')+.2,2.2,.28],
 ...[0,.29,.71,.94,1.29,1.58].map(d=>['click',fl+d]),
 ...ledak(g,1.0),...ledak(g+.30,.7),...ledak(g+1.0,.9),...ledak(g+1.3,.6),...rentet(g+.4,9,.6),['splashBig',g+1.4,.8],
 ['engineProp',B[11]+.1,2.4,.6],...rentet(B[11]+.3,8,.5),...ledak(kt('=faster')-.15,.75),['splashBig',B[11]+.8,.7],
 ...rentet(B[12]+.25,5,.55),['clang',kt('=killed')-.33,240,.7],['thud',kt('=killed')+.45,.6],...rentet(kt('=hit')-.2,5,.6),['clang',kt('=hit')-.08,260,.7],['steps',kt('=grabs')-.5,4,.2,.35,0],['creak',kt('=grabs')+.1,.6],
 ...ledak(tH,1.25),['clang',tH+.04,110,1],['screech',tH+.05,1.3,.6],['creak',tH+.35,1.3],['splashBig',tH+.1,1],['clang',tH+.45,150,.6],
 ['steps',B[14]+.1,8,.16,.35,0],...rentet(B[14]+.2,6,.5),['thud',kt('=off')+.05,.4],
 ...rentet(B[15]+.1,7,.75),...rentet(B[15]+.75,6,.65),['click',kt('=ammunition')+.25],['click',kt('=ammunition')+.5],
 ...ledak(B[16]+.15,.55),...rentet(B[16]+.8,6,.35),
 ['creak',B[17]+.4,1.2],['waves',B[17]+.2,3,.4],['creak',B[18]+.4,.9],
 ['steps',B[19]+.15,7,.42,.35,0],['tick',B[20]+.2,.6],['tick',B[20]+.45,.6],['tick',B[20]+.7,.7],['tick',B[20]+.95,.8],
 ...ledak(tL,1.25),...ledak(tL+.13,1.2),...ledak(tL+.32,1.0),['splashBig',tL+.4,1.1],['rumble',tL+.5,3.2,1],
 ['splashBig',B[22]+.1,1],['rumble',B[22]+.2,2.6,.7],['clang',B[22]+.9,140,.35],['splash',B[22]+1.5,.6],
 ['engineProp',B[23]+.1,3.5,.35],['waves',B[23]+.3,4,.4]];
 const BEDS=[{sea:.35,engine:.3},{hum:.3},{sea:.5,engine:.2},{sea:.35},{sea:.4},{room:.4},{harbor:.35,gulls:.25},{harbor:.3,sea:.25},{sea:.35,engine:.25},{sea:.25,wind:.2},{sea:.3,fire:.15},{sea:.45,engine:.35},{room:.25,engine:.35},{sea:.35,fire:.2},{fire:.45},{fire:.3},{sea:.3,fire:.45},{sea:.4},{sea:.35,gulls:.25},{harbor:.3,gulls:.25},{room:.35},{harbor:.3},{sea:.35,fire:.3},{sea:.4,engine:.25}];
 return {END,B,EV,BEDS};
};
