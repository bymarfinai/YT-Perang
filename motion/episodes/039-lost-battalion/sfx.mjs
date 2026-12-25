// 039 — timing estimasi; sinkron ulang saat VO asli tersedia. B[] = batas adegan (sama dengan ADEGAN di scene).
export default kt => {
 const B=[0, kt('=you',1)-.2, kt('=and',1)-.2, kt('=this')-.2, kt('=now')-.1, kt('=is',2)-.15, kt('=major')-.2, kt('=he')-.15, kt('=pigeon',1)-.5, kt('=straight')-.4, kt('=people')-.15, kt('=but')-.2, kt('=about',1)-.2, kt('=and',5)-.2, kt('=then')-.35, kt('=note')-.15, kt('=they')-.12, kt('=end')-.22, kt('=so')-.25];
 const END=kt('=back')+3.6;
 const ledak=(t,v)=>[['boom',t,v],['rumble',t+.12,1.6,v*.5]], sayap=(a,b,d,v)=>Array.from({length:Math.floor((b-a)/d)},(_,i)=>['paper',a+i*d,.09,v]);
 const EV=[
 ...[[.55,.7],[1.55,.65],[2.65,.7],[3.45,.9],[4.35,.55],[5.95,.8],[6.65,.85]].flatMap(([t,v])=>ledak(t,v)), ['whistle',2.0,.65,.22],['whistle',5.2,.75,.3],
 ...[[.35,.4],[1.3,.5],[2.3,.4],[3.1,.5]].flatMap(([d,v])=>ledak(B[1]+d,v)), ['wind',B[1]+.2,3.2,.25],
 ['creak',B[2]+.3,.6,.22],['paper',B[2]+1.1,.25,.14],['paper',B[2]+2.4,.2,.12],
 ['paper',B[3]+.2,.6,.28],['stamp',kt('=october')+.1,.25],['tick',kt('=550')-.1,8,.35],['stamp',kt('=cut')+.05,.25],
 ...[0,1,2,3].map(i=>['bigGun',B[4]+.12+i*.3,.62]),
 ['whistle',B[5]+.1,.7,.25],['thud',B[5]+.9,.45],['thud',B[5]+1.25,.4],['thud',B[5]+1.6,.4],
 ...ledak(B[6]+1.2,.4),['creak',B[6]+.5,.6,.25],
 ...Array.from({length:16},(_,i)=>['paper',B[7]+.4+i*.34,.16,.10+.04*(i%3)]),...ledak(B[7]+1.35,.35),...ledak(B[7]+3.5,.4),
 ...ledak(B[8]+.15,.6),...sayap(B[8]+.3,B[10],.116,.13),
 ...[.35,.85,1.35,1.95,2.45].flatMap(d=>ledak(B[9]+d,.55)),...Array.from({length:11},(_,i)=>['flak',B[9]+.05+i*.26,.22,i%2?.5:-.5]),
 ...sayap(B[10]+.1,B[11]-.4,.18,.10),['wind',B[10],3.6,.3],
 ['paper',B[12]+.1,.1,.12],...sayap(B[12]+.3,B[12]+1.5,.13,.14),['thud',B[12]+1.55,.18],['creak',B[12]+1.7,.4,.15],
 ['wind',B[13],3.6,.25],['stamp',kt('=three')-.1,.2],
 ['steps',B[14]+.1,3,.6,.16,0],['paper',B[15]+.15,.6,.28],
 ['clang',B[16]+.12,620,.22],['clang',B[16]+.34,560,.18],
 ['steps',B[17]+.1,14,.3,.2,0],['steps',B[17]+.25,9,.44,.14,1],['wind',B[17],3.6,.24],
 ['paper',B[18]+.2,.6,.28],['ping',kt('=what')+.05,.22]];
 const BEDS=[{wind:.32},{wind:.36},{wind:.24},{room:.42},{wind:.3},{room:.42},{wind:.26},{wind:.24},{wind:.3},{wind:.34},{wind:.3},{wind:.14},{wind:.16},{wind:.24},{wind:.24},{wind:.2},{wind:.24},{wind:.26},{wind:.2}];
 return {END,B,EV,BEDS};
};
