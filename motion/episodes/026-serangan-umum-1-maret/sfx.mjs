// 026 — timing estimasi; sinkron ulang saat VO asli tersedia.
export default kt => {
 const B=[0, kt('=desember')-.2, kt('=belanda', 2)-.2, kt('=padahal')-.2, kt('=republik', 2)-.2, kt('=1')-.2, kt('=pasukan')-.2, kt('=selama')-.2, kt('=siang')-.2, kt('=untungnya')-.2, kt('=berpindah')-.2, kt('=sialnya')-.2, kt('=bayangkan')-.2, kt('=perundingan')-.2, kt('=karena')-.2];
 const END=kt('=membuktikan', 1)+3.755;
 const EV=[
 ['wind',.2,2.3,.22],['tick',kt('=enam')+.1,3,.15],
 ['wind',B[1]+.2,2.2,.18],['paper',B[2]+.2,.6,.25],['type',kt('=berkampanye')+.1,5],
 ['paper',B[3]+.25,.7,.25],['steps',B[4]+.1,4,.4,.20,1],['paper',B[4]+1.8,.5,.25],['stamp',kt('=membuktikan')+.1,.25],
 ['siren',kt('=sirene'),2.1,.22],['wind',B[6]+.15,2,.18],['steps',B[6]+.4,4,.48,.15,0],
 ['tick',kt('=enam', 2)+.1,4,.18],['wind',B[8]+.15,2.4,.2],
 ['radio',kt('=radio')-.1,.9,.25],['click',kt('=radio')+.25,.2],['static',B[10]+.2,.8],['ping',kt('=negeri')+.15,.25],
 ['paper',kt('=runtuh')-.12,.55,.25],['stamp',kt('=runtuh')+.2,.23],
 ['creak',kt('=buka')-.1,.7],['crowd',kt('=ramai')+.1,1.6,.16],
 ['paper',B[13]+.35,.65,.25],['pen',kt('=pengakuan')+.15,.65,.18],
 ['steps',B[14]+.15,4,.4,.18,1],['paper',B[14]+2,.5,.22],['ping',kt('=membuktikan', 1)+.4,.3]];
 const BEDS=[{wind:.25,city:.18},{wind:.23,city:.14},{room:.45},{room:.45},{room:.40},{wind:.18,city:.12},{city:.25,wind:.12},{city:.18,wind:.12},{wind:.26},{room:.34,radio:.14},{wind:.23},{room:.35},{city:.20,crowd:.12},{room:.40},{room:.36}];
 return {END,B,EV,BEDS};
};
