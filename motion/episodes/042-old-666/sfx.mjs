// 042 — waktu lewat kt(), ikut bergeser saat VO asli masuk. B[] = batas adegan (urutan papan-claude.md).
export default kt => {
 const B=[0, kt('=down')-.25, kt('=and',1)-.2, kt('=because')-.15, kt('=its')-.2, kt('=theyre')-.25, kt('=shell')-.3, kt('=keeps')-.5, kt('=pilot')-.25, kt('=pedals')-.3, kt('=still')-.3, kt('=then')-.2, kt('=forty')-.3, kt('=gunners')-.3, kt('=land')-.45, kt('=187')-.15, kt('=crew')-.3, kt('=but')-.25, kt('=would')-.25];
 const END=kt('=straight',2)+3.2;
 const ledak=(t,v)=>[['boom',t,Math.min(1.25,v*1.35)],['flak',t+.008,v*1.1,(t*7%1-.5)*.7],['bigGun',t+.03,v*.5],['rumble',t+.12,2.4,v*.7]];
 const rentet=(t,n,v)=>[['gun',t,n,v],['flak',t+n*.085+.05,v*.18,.4]];
 const shell=kt('=throws')-.08, kena=kt('=hit',1)-.05, pedal=kt('=gone')-.35, touch=B[14]+.75, dur=B[13]-B[12], ser=[0,1,2].map(i=>B[12]+dur*(i+.62)/3), l5=[0,1,2,3,4].map(i=>kt('=shot')-.1+(kt('=planes')+.25-kt('=shot'))*i/4);
 const EV=[
 ['engineProp',.05,B[1]+.3,.7],['engineProp',B[1]+.1,2.6,.6],['screech',B[1]+1.0,1.2,.3],['engineProp',B[2],B[3]-B[2],.45],
 ...[0,1,2,3,4,5,6].map(i=>['click',B[2]+.1+i*.8]),['click',B[3]+.3],['click',B[3]+.8],
 ['paper',B[4]+.1,.6,.3],['timpani',kt('=invasion')-.1],['stamp',kt('=map')+.05,.3],
 ['whistle',kt('=fighters',1)-.6,1.2,.4],...rentet(kt('=hit')-.5,10,.8),...rentet(kt('=hit')+.35,9,.7),['screech',kt('=head')-.1,1.1,.6],
 ...rentet(B[6]-.02,5,.7),...ledak(shell,1.1),['clang',shell+.1,170,.7],['thud',shell+.35,.7],['creak',kt('=dying')-.1,.9],['thud',kt('=gets')+.2,.35],
 ...rentet(B[7]+.05,14,.95),['clang',B[7]+.5,420,.2],
 ...ledak(kena,.75),['clang',kena+.08,210,.6],...ledak(pedal,.8),['clang',pedal+.12,260,.8],['clang',pedal+.55,340,.4],
 ['engineProp',B[10],B[11]-B[10],.6],['click',B[10]+.4],['click',B[10]+1.2],['screech',B[11]+.1,1.5,.8],['whistle',B[11]+.1,1.4,.6],
 ...ser.flatMap(a=>[...rentet(a-1.0,8,.7),['screech',a-.25,.9,.65]]),
 ...rentet(B[13]+.05,10,1),...rentet(B[13]+1.05,8,.9),
 ['thud',touch,1.2],['rumble',touch,2.6,1],['screech',touch+.05,1.3,.5],['thud',touch+.5,.6],['creak',touch+1.1,1.4],
 ...[0,1,2,3,4,5,6].map(i=>['clang',B[15]+.12+i*.13,300+i*35,.22]),['timpani',kt('=holes')+.05],
 ...l5.map(t=>['thud',t,.45]),['timpani',kt('=none')-.05],...[0,1,2,3,4,5,6,7,8].map(i=>['paper',B[17]+.1+i*.13,.3,.3]),['stamp',kt('=pictures',1)+.25,.3],
 ['engineProp',B[18]+.05,END-B[18],.4]];
 const BEDS=[{wind:.3,engine:.3},{wind:.25,engine:.25},{wind:.3,engine:.3},{engine:.4},{room:.4},{wind:.35,engine:.35},{engine:.4,wind:.2},{engine:.4,wind:.2},{engine:.4},{engine:.4},{wind:.3,engine:.3},{wind:.5,engine:.35},{sea:.3,engine:.35},{sea:.25,engine:.35,wind:.2},{engine:.35,wind:.15},{wind:.15,birds:.2},{room:.4},{room:.4},{sea:.3,wind:.25}];
 return {END,B,EV,BEDS};
};
