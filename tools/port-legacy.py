#!/usr/bin/env python3
"""Port a first-generation episode.html (001–003) to the story.js layout used by engine/story-template.html.
Extracts: episode world (after updateTracks .. before 2D cards), Y numbers, STORY (t_hookEnd .. rig), PROPER/FIX,
SFX (SFX_EVENTS .. buildMix) and UPDATE (update body after the DOF block .. before the generic flag/overlay tail).
Duplicates of template helpers are dropped. Writes episodes/NNN-*/story.legacy.js (to be edited into story.js)."""
import sys,re,glob
ep=sys.argv[1];f=glob.glob(f'episodes/{ep}-*/episode.html')[0];src=open(f).read().split('\n')
def find(pat,start=0):
    for i in range(start,len(src)):
        if pat in src[i]:return i
    raise SystemExit('not found: '+pat)
w0=find('function updateTracks(')
while src[w0].strip()!='}':w0+=1
w0+=1   # end of updateTracks block
w1=find('2D CARD CHARACTERS')
world=src[w0:w1]
drop=('updateTracks(0);','scene.add(tankRoot);','function addTo(','function cardPaper(','function twins(','const shadows=[];function shadowAt(')
world=[l for l in world if not l.startswith(drop)]
card=src[w1:find('POST: ink')]
yl=[l for l in card if l.startswith('const Y={')]
# custom (non-template) card-section code: everything between 'const year1938=' and 'const Y=' (e.g. 003's RC car + remote)
try:
    a=[i for i,l in enumerate(card) if l.startswith('const year1938=')][0]+1;b=[i for i,l in enumerate(card) if l.startswith('const Y={')][0]
    extra=card[a:b]
except IndexError: extra=[]
ytxt=yl[0].replace('const Y={','Object.assign(Y,{').rstrip(';')+');' if yl else ''
s0=find('const t_hookEnd');s1=find('captions (word')
story=[l for l in src[s0:s1] if not l.startswith(('function shotAt(','function shakeAt(','// flip-shake'))]
pf=[l for l in src[s1:s1+6] if l.startswith(('const PROPER','const FIX'))]
x0=find('const SFX_EVENTS=[');x1=find('function buildMix(')
sfx=src[x0:x1]
u0=find('function update(t){');u0=find('post.uniforms.cNear.value',u0)+1;u1=find('  // flag',u0)
upd=src[u0:u1]
out='//@@SET\n'+'\n'.join(world)+'\n'+'\n'.join(extra)+'\n'+ytxt+'\n//@@STORY\n'+'\n'.join(pf)+'\n'+'\n'.join(story)+'\n//@@SFX\n'+'\n'.join(sfx)+'\n//@@UPDATE\n'+'\n'.join(upd)+'\n'
o=f.replace('episode.html','story.legacy.js');open(o,'w').write(out);print(o,len(out))
