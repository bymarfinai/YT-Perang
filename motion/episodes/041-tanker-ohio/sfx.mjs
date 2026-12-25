// 041 — waktu lewat kt(), jadi ikut bergeser saat VO asli masuk. B[] = batas adegan (urutan papan-claude.md).
export default kt => {
 const B=[0, kt('=under')-.2, kt('=somebody')-.2, kt('=weve')-.2, kt('=its')-.2, kt('=shes')-.2, kt('=first')-.25, kt('=catches')-.12, kt('=then')-.25, kt('=bombs')-.2, kt('=now')-.2, kt('=destroyer')-.35, kt('=bomb')-.35, kt('=so')-.25, kt('=whole',1)-.35, kt('=pump')-.4, kt('=settles')-.4, kt('=shed')-.25];
 const END=kt('=first',1)+3.4;
 // tiap ledakan berlapis: nada rendah + letupan nada tengah (terdengar di speaker HP) + gema
 const ledak=(t,v)=>[['boom',t,Math.min(1.25,v*1.35)],['flak',t+.008,v*1.1,(t*7%1-.5)*.7],['bigGun',t+.03,v*.5],['rumble',t+.12,2.4,v*.7]];
 const rentet=(t,n,v)=>[['gun',t,n,v],['flak',t+n*.085+.05,v*.18,.4]];
 const side=kt('=side')+.22, once=kt('=once')+.3, water=kt('=water')+.1, hit=kt('=hit')+.28, broken=kt('=broken');
 const EV=[
 ['siren',.1,3,.3],...ledak(.5,.5),...rentet(1.3,7,.4),['engineProp',1.8,2.2,.5],...ledak(2.95,.55),['creak',3.4,.8],
 ['hum',B[1]+.2,3.2,.7],['rumble',B[1]+.1,3,.35],
 ['ping',B[2]+.1,.2],['click',kt('=captain')-.1],...ledak(B[2]+2.6,.3),
 ['creak',B[3]+.4,.7],...rentet(B[3]+2.2,5,.3),...ledak(kt('=hour')+.45,.55),
 ['waves',B[4]+.1,4,.6],['horn',B[4]+.3],['paper',B[5]+.2,.6,.3],['stamp',kt('=malta')+.05,.3],['timpani',kt('=surrender')-.1],
 ['torpedo',B[6]+.2,side-B[6]-.2,.9],...ledak(side,1.15),['splashBig',side+.12,.9],['clang',side+.2,180,.8],
 ['steam',kt('=out')-.1,1.4,.7],['steps',B[7]+.2,8,.24,.2,0],
 ['screech',B[8]+.2,1.4,.45],['wail',B[8]+.1,2,.9],...rentet(B[8]+.5,9,.7),...rentet(B[8]+1.4,7,.6),
 ['whistle',B[9]-.1,1.1,.5],['whistle',B[9]+.8,1.2,.6],...ledak(once,1.2),...ledak(once+.13,1.2),['splashBig',once+.1,1.1],['splashBig',once+.3,1],
 ['creak',kt('=lift')+.1,1.4],['splashBig',water+.25,1.2],['rumble',water+.25,2,.8],
 ['clang',B[10]+.5,140,.5],['steam',B[10]+.8,1.1,.4],['creak',B[11]+.5,1.3],
 ['whistle',B[12]-.5,1.3,.5],...ledak(hit,1.2),['clang',hit+.1,150,.9],['creak',broken-.5,1.6],['clang',broken+.35,110,.8],['rumble',broken+.3,2,.6],
 ['clang',B[13]+.7,260,.4],['creak',B[13]+1.4,.9],['engineProp',B[13]+.2,3,.2],
 ['cheer',B[14]+.1,2.4,.9],['horn',B[14]+.5],['cheer',B[14]+1.5,2,.7],
 ['hum',B[15]+.1,3,.6],['bubbles',B[15]+2,1.6],['thud',kt('=bottom')+.15,.7],['creak',kt('=bottom')+.25,1.2],['rumble',kt('=bottom')+.15,1.8,.4],
 ['waves',B[17]+.2,4,.35]];
 const BEDS=[{sea:.3,fire:.12},{hum:.3},{room:.4,sea:.15},{sea:.35},{sea:.45},{room:.4},{sea:.35},{sea:.25,fire:.45},{sea:.3},{sea:.45},{underwater:.35},{sea:.4},{sea:.35},{sea:.35,engine:.2},{crowd:.4,harbor:.2},{harbor:.3},{underwater:.35},{sea:.25,gulls:.2}];
 return {END,B,EV,BEDS};
};
