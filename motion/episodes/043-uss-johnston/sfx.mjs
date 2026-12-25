// 043 — waktu lewat kt(), jadi ikut bergeser saat VO asli masuk. B[] = batas adegan (urutan papan-claude.md, sama dengan ADEGAN di ep.src).
export default kt => {
 const B=[0, kt('=just')-.3, kt('=everybody')-.2, kt('=captain')-.62, kt('=october')-.42, kt('=handful')-.85, kt('=ernest')-1.05, kt('=goes')-.4, kt('=fires')-.3, kt('=blows')-.55, kt('=finds')-1.2, kt('=half')-.6, kt('=turns')-.4, kt('=above')-.2, kt('=works')-.65, kt('=calls')-.4, kt('=sinks')-.75, kt('=world')-2.1];
 const END=kt('=away',2)+3.6;
 // ledakan berlapis: nada rendah + letupan nada tengah (terdengar di speaker HP) + gema
 const ledak=(t,v)=>[['boom',t,Math.min(1.25,v*1.35)],['flak',t+.008,v*1.1,(t*7%1-.5)*.7],['bigGun',t+.03,v*.5],['rumble',t+.12,2.4,v*.7]];
 const salvo=(t,v)=>[['bigGun',t,v],['boom',t+.02,Math.min(1.25,v*1.1)],['flak',t+.05,v*.7,.2],['rumble',t+.15,2.2,v*.6]];
 const jauh=(t,v=.35)=>[['bigGun',t,v,-.3],['rumble',t+.1,1.6,v*.6]];
 const air=(t,v)=>[['boom',t,v*.7],['splashBig',t+.05,v]];
 const rentet=(t,n,v)=>[['gun',t,n,v],['flak',t+n*.085+.05,v*.18,.4]];
 const kena=kt('=finds')+.12, haluan=kt('=front')-.22, kirim=kt('=fires')-.13, miring=kt('=weighs')-.05;
 const T6b=kt('=against')-.12, T7b=kt('=his')-.22, T12b=kt('=lost')-.3, T13b=kt('=goes',1)-.3, T14b=kt('=keep')-.15, T17b=kt('=evans',1)-.35;
 const EV=[
 ...salvo(.16,1.15),...salvo(1.12,1),...air(1.3,.5),...salvo(2.35,1.15),
 ['creak',B[1]+.2,1],['clang',B[1]+.35,120,.4],['creak',miring,1.5],['clang',miring+.25,95,.7],['splashBig',miring+.35,.7],
 ...air(B[2]+.15,.7),...air(B[2]+.8,.8),['horn',B[2]+.4],...air(B[2]+1.5,.8),...jauh(B[2]+1.9),
 ...air(B[3]+.5,.7),['creak',B[3]+.7,1.4],['engineProp',B[3]+.1,2.4,.3],...jauh(kt('=heading')-.1,.45),...jauh(kt('=heading')+.35,.4),...air(kt('=heading')+.6,.6),
 ['paper',B[4]+.2,.6,.3],['stamp',kt('=philippines')+.05,.3],['timpani',kt('=lured')-.1],
 ...jauh(B[5]+.5,.4),...air(B[5]+.5,.5),...salvo(T6b+.15,.8),...salvo(T6b+.55,.85),...salvo(T6b+1.0,.8),
 ...jauh(B[6]+.55,.4),['ping',T7b+.15,.25],...air(kt('=johnston')-.6,.5),
 ...air(B[7]+.05,.9),['engineProp',B[7]+.05,1.4,.4],...jauh(B[7]+.35,.5),
 ...Array.from({length:10},(_,i)=>[['steam',kirim+i*.165,.22,.55],['torpedo',kirim+i*.165+.05,.45,.35],['splashBig',kirim+i*.165+1.4,.28]]).flat(),
 ['torpedo',B[9]-.1,haluan-B[9]+.1,.8],...ledak(haluan,1.2),...ledak(haluan+.14,1.0),['splashBig',haluan+.1,1.1],['creak',haluan+.5,1.5],['clang',haluan+.7,95,.8],
 ['whistle',kena-1.1,1.1,.8],['whistle',kena-.9,.95,.6],...ledak(kena,1.25),...ledak(kena+.06,1.2),...ledak(kena+.17,.8),['splashBig',kena+.2,1],['clang',kena+.4,130,.8],['creak',kena+.6,1.3],
 ['steps',B[11]+.1,7,.2,.2,0],['clang',B[11]+.7,160,.4],['steam',B[11]+.3,1.2,.5],['creak',B[11]+.9,.8],...jauh(T12b+.5,.35),
 ['creak',B[12]+.2,1.4],...air(B[12]+.2,.6),...salvo(T13b+.35,.7),...salvo(T13b+.57,.6),...salvo(T13b+1.15,.7),
 ['wail',B[13]+.05,2.2,.9],...rentet(B[13]+.2,9,.6),...rentet(B[13]+1.1,9,.55),['screech',T14b-.1,1.3,.4],...rentet(T14b+.2,10,.6),['engineProp',T14b+.1,2.2,.6],...rentet(T14b+1.2,8,.5),
 ['paper',B[14]+.2,.6,.3],['hum',kt('=thinks')-.2,3,.6],['timpani',kt('=main')-.1],
 ['horn',B[15]+.4],['engineProp',B[15]+.1,2,.25],['rumble',B[15]+.2,1.8,.4],
 ['creak',B[16]+.4,1.6],['steam',B[16]+.3,1.4,.4],['bubbles',T17b+.1,3],['creak',T17b+.9,1.6],['rumble',T17b+.1,2.4,.35],
 ['waves',B[17]+.2,4,.35],['rumble',B[17]+.3,3,.3]];
 const BEDS=[{sea:.4},{sea:.25},{sea:.4,engine:.15},{sea:.45,engine:.2},{room:.4},{sea:.35},{sea:.4},{sea:.45},{sea:.4},{sea:.35},{sea:.35},{sea:.3,fire:.4},{sea:.35,fire:.35},{sea:.25,engine:.2},{room:.4},{sea:.3},{sea:.25,fire:.25},{sea:.3}];
 return {END,B,EV,BEDS};
};
