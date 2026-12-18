/* H1.01 Rialto: add-on to unchanged Gen 2 forma.js. Artwork reconstructed, film program not authenticated. */
function rialtoHias(isi,o,rnd){
 const sign=HIAS_TEX(2048,128,(x,W,H)=>{
  x.fillStyle='#e5d8b5';x.fillRect(0,0,W,H);x.fillStyle='#372f2a';
  hiasTeks(x,o.hias?.program || 'FEATURE PICTURES    •    NEWSREEL',W/2,H/2,W*.92,78,p=>'bold '+p+'px Georgia');
  x.strokeStyle='#7e674e';x.lineWidth=3;for(let y=8;y<H;y+=36){x.beginPath();x.moveTo(0,y);x.lineTo(W,y);x.stroke();}
 });
 const board=hiasStiker(isi,sign,17.35,.93,[0,4.25,16.565],{kasar:.58});
 board.name='rialto-reader';board.material.emissive=new THREE.Color('#fff1c8');board.material.emissiveMap=sign;
 for(const [xx,head,sub,col] of [[-7.6,'MOTION','PICTURES','#99402d'],[7.6,'WORLD','NEWS','#244c60']]){
  const tex=HIAS_TEX(512,768,(x,W,H)=>{
   x.fillStyle='#d9c79c';x.fillRect(0,0,W,H);x.fillStyle=col;x.fillRect(18,18,W-36,H-36);
   x.strokeStyle='#e1bb71';x.lineWidth=8;x.strokeRect(34,34,W-68,H-68);
   x.fillStyle='#ecd59f';x.beginPath();x.arc(W/2,H*.36,112,0,Math.PI*2);x.fill();
   x.fillStyle='#25262a';x.beginPath();x.arc(W/2,H*.32,45,0,Math.PI*2);x.fill();x.beginPath();x.ellipse(W/2,H*.48,90,105,0,0,Math.PI*2);x.fill();
   x.fillStyle='#f1dfba';hiasTeks(x,head+'\n'+sub,W/2,H*.74,W*.75,67,p=>'bold '+p+'px Georgia');hiasTeks(x,'AT THE RIALTO',W/2,H*.92,W*.8,25,p=>p+'px Arial');
  });hiasStiker(isi,tex,1.16,1.99,[xx,1.65,13.005],{kasar:.65}).name='rialto-poster';
 }
 const address=HIAS_TEX(512,128,(x,W,H)=>{x.fillStyle='#dbc287';hiasTeks(x,'812',W/2,H/2,W*.9,88,p=>'bold '+p+'px Georgia');});
 hiasStiker(isi,address,.65,.20,[0,3.17,12.70]).name='rialto-address';
}
FORMA_HIAS['h101-rialto-v2']=rialtoHias;
function rialtoBlackout(actor,k){
 actor.userData.malam(k);
 const part=actor.userData.parts.lamps;
 if(part)part.traverse(m=>{if(m.isMesh&&m.material.emissive)m.material.emissiveIntensity=2.2*k;});
 actor.traverse(m=>{if(m.name==='rialto-reader')m.material.emissiveIntensity=.45*k;});
}
