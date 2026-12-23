#!/usr/bin/env python3
"""Turn story.legacy.js (from port-legacy.py) into story.js with the current house style:
CINE light/grade, ENVOPT life, Forma town houses, terrain, mist, dark dips + iris (no white flashes), synth-SFX beds."""
import sys,glob,re,json
ep=sys.argv[1];cfg=json.loads(sys.argv[2])
d=glob.glob(f'episodes/{ep}-*/')[0];s=open(d+'story.legacy.js').read()
parts=re.split(r'^//@@(SET|STORY|SFX|UPDATE)$',s,flags=re.M);P={parts[i]:parts[i+1] for i in range(1,len(parts),2)}
SET=f"""// {ep} — ported from the first-generation episode.html (tools/arsip/port-legacy.py + port-wrap.py), then restyled.
CINE={cfg['cine']};
ENVOPT={cfg['env']};
{cfg.get('ground','')}
/* Forma town houses replace the template's box houses (same footprint) */
{{const tints=['#ffffff','#ffe6cc','#fff1d6','#f2e6e0','#e8f0e0'];houses.forEach((h,i)=>{{const b=h.children[1].geometry.parameters,st=b.height<4.2?'ceko':'ceko2',W0=st==='ceko'?5.2:7.2;
  const f=formaActor('fasad-'+st,{{seed:10+i,lit:.12,tint:tints[i%5]}});f.position.copy(h.position);f.rotation.y=h.rotation.y;f.scale.setScalar(Math.min(1.12,b.width/W0));scene.add(f);h.visible=false}})}}
TOWN.forEach(o=>{{if(o.isMesh&&o.material&&o.material.color&&o.material.color.getHexString()==='3d86b8')o.material.roughness=.62}});
makeMist({cfg['mist']},{{seed:{int(ep)}}});
"""+P['SET']
STORY=f"MUSIC_MODE='{cfg.get('music','march')}';PRESET_B='{cfg.get('pb','golden')}';\n"+P['STORY']+"\n/* transitions (CINE): dark dips, iris into the analogy / closing line, warm short flashes only */\n"+cfg['trans']+"\n"
SFX=P['SFX']
if 'function ambience0' not in SFX:
    SFX=SFX.replace('function ambience(t){','function ambience0(t){',1)
    SFX+="\nfunction ambience(t){const a=ambience0(t)||{};return{...a,beds:{..."+cfg.get('beds','{wind:.35,birds:.4}')+",...(a.beds||{})}}}\n"
out='//@@SET\n'+SET+'//@@STORY\n'+STORY+'//@@SFX\n'+SFX+'//@@UPDATE\n'+P['UPDATE']
open(d+'story.js','w').write(out);print(d+'story.js',len(out))
