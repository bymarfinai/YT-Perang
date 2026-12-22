// 027 — timing estimasi; sinkron ulang saat VO asli tersedia. B[] = batas adegan (sama dengan ADEGAN di scene).
export default kt => {
 const B=[0, kt('=akhir')-.2, kt('=hasilnya')-.2, kt('=kalibernya')-.2, kt('=satu')-.2, kt('=bobot')-.2, kt('=masalahnya')-.2, kt('=maka')-.2, kt('=untuk', 1)-.2, kt('=ratusan')-.2, kt('=untungnya')-.2, kt('=sialnya')-.2, kt('=pesawat')-.2, kt('=bayangkan')-.2, kt('=menjelang')-.2, kt('=karena')-.2];
 const END=kt('=gunanya')+3.6;
 const aus=Array.from({length: 12}, (_, j) => ['flak', B[11]+.4+j*(kt('=larasnya')-B[11]-.7)/11, .35, (j%2?.4:-.4)]);
 const EV=[
 ['wind',.2,3,.22],['steps',.6,6,.45,.15,0],['bigGun',kt('=menembak')+.05,1],['rumble',kt('=menembak')+.2,2.4,.6],
 ['paper',B[1]+.3,.6,.25],['steps',B[1]+.2,4,.4,.18,1],['clang',kt('=meriam', 1)-.1,380,.35],['stamp',kt('=benteng')+.1,.25],
 ['clang',B[2]+.2,300,.5],['crank',B[2]+.6,6,.4],['clang',kt('=delapan'),520,.35],
 ['thud',kt('=setara'),.5],['thud',kt('=setara')+.28,.45],['thud',kt('=setara')+.56,.45],['thud',kt('=setara')+.84,.45],['thud',kt('=setara')+1.12,.45],
 ['wind',B[5]+.2,3,.2],['train',B[5]+.4,3.5,.35,.4],
 ['paper',B[6]+.25,.6,.25],['paper',kt('=dilewati')-.2,.5,.2],['stamp',kt('=sebelum')+.1,.22],
 ['train',kt('=dikirim')-.2,3.4,.4,.6],['steam',kt('=dikirim')+.3,1.2,.4],
 ['dig',B[8]+.3,4,.5],['clang',B[8]+1.2,460,.35],['clang',B[8]+2.4,440,.35],['dig',B[8]+3,4,.45],['clang',B[8]+3.8,480,.3],
 ['crank',B[9]+.3,10,.45],['clang',B[9]+2.6,360,.35],['crowd',B[9]+.2,2.6,.25],['tick',kt('=satu', 1)-.1,10,.5],
 ['bigGun',B[10]+.4,1],['whistle',B[10]+.9,1.6,.4],['boom',kt('=menghantam')+.15,1,.6],['rumble',kt('=menghantam')+.3,2.2,.5],
 ...aus,['creak',kt('=aus')-.2,.9,.4],
 ['engineProp',B[12]+.1,4,.75],
 ['steps',B[13]+.2,10,.4,.22,0],['crowd',kt('=seratus'),1.6,.18],['thud',kt('=kardus')+.2,.4],
 ['boom',kt('=dihancurkan')+.1,1],['boom',kt('=dihancurkan')+.5,.8],['boom',kt('=dihancurkan')+.9,.9],['rumble',kt('=dihancurkan')+.3,3.5,.6],['crash',kt('=dihancurkan')+1.1,.4],
 ['steps',B[15]+.15,4,.4,.18,1],['paper',kt('=makin', 1)-.3,.5,.2],['ping',kt('=gunanya')+.5,.3]];
 const BEDS=[{wind:.3},{room:.42},{wind:.2,city:.12},{wind:.2,city:.12},{wind:.2,city:.12},{wind:.32},{room:.42},{room:.4},{wind:.3},{wind:.3},{wind:.32},{wind:.28},{wind:.3},{wind:.2,city:.14},{wind:.34},{room:.4}];
 return {END,B,EV,BEDS};
};
