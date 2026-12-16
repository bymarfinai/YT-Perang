/* Reconstructed period signage, not certified exact lettering. Uses original Gen 2 helpers. */
function sign24(isi,name,text,w,h,pos,ry=0,bg='#4a382b',fg='#eee1bc'){
 const tex=HIAS_TEX(1536,256,(x,W,H)=>{x.fillStyle=bg;x.fillRect(0,0,W,H);x.fillStyle=fg;hiasTeks(x,text,W/2,H/2,W*.95,164,p=>'bold '+p+'px Georgia');});
 const m=hiasStiker(isi,tex,w,h,pos,{ry,kasar:.68});m.name=name;
 return m;
}
FORMA_HIAS['h102-schabers']=(isi,o,rnd)=>{
 sign24(isi,'schabers-sign',"SCHABER'S CAFETERIA",11.35,.62,[0,9.74,9.155],0,'#d5c9ac','#3b392d');
 sign24(isi,'schabers-canopy','CAFETERIA',3.98,.30,[0,3.77,10.76]);
};
FORMA_HIAS['h107-julian']=(isi,o,rnd)=>{
 sign24(isi,'julian-front','DRUG STORE',8.2,.34,[-2,3.65,9.52],0,'#d6cdb8','#4c3831');
 sign24(isi,'julian-side','PHARMACY',7.6,.34,[9.025,3.65,-3.0],Math.PI/2,'#d6cdb8','#4c3831');
 sign24(isi,'julian-upper','DENTAL OFFICES',8.1,.53,[-1,6.95,9.52],0,'#d6cdb8','#4c3831');
};
function rialtoBlackout(actor,k){actor.userData.malam(k);}
