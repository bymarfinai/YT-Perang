from pathlib import Path
from math import sin,cos,pi,atan2,hypot
P=Path(__file__).parent
L=['# Rialto Theatre 812 S Broadway, photo-based 1930s/1942 approximation','# front -Y, metres, dimensions and concealed sides inferred']
C={'plaster':(.68,.64,.54),'stone':(.81,.75,.63),'brick':(.43,.26,.18),'concrete':(.35,.34,.31),'paint':(.63,.10,.07),'trim':(.08,.33,.33),'brass':(.76,.55,.25),'glass':(.10,.16,.20),'skyglass':(1,.84,.40),'iron':(.19,.20,.18),'black':(.08,.08,.07),'door':(.20,.13,.08),'cream':(.94,.85,.66),'orange':(.86,.30,.10)}
i=0; counts={}
def f(x):return str(round(x,5))
def t(a):return '('+','.join(map(f,a))+')'
def part(n,s,m):
 global i
 i+=1;counts[n]=counts.get(n,0)+1
 name=m if m not in ['cream','orange'] else 'paint'
 L.append(f'{n}_{i:04d} = {s} | mat("{name}", color={t(C[m])}, roughness={.2 if m in ["skyglass","glass","brass"] else .82}, metallic={.6 if m=="brass" else 0})')
def box(n,m,x,y,z,w,d,h,b=0):
 part(n,'box'+t((w,d,h))+(f' | bevel(sharp,{b})' if b else '')+' | move'+t((x,y,z)),m)
def poly(n,m,pts,y,d):
 part(n,'extrude2d(['+','.join(t(p) for p in pts)+f'],{f(-d/2)},{f(d/2)}) | rot(90,0,0) | move'+t((0,y,0)),m)
def cyl(n,m,x,y,z,r,h,axis='z'):
 part(n,f'cyl({f(r)},{f(h)},axis={axis}) | move'+t((x,y,z)),m)
def rod(n,m,a,b,y,w=.035):
 x,z=a;X,Z=b;le=hypot(X-x,Z-z)
 if le<.001:return
 part(n,'box'+t((le+w,w,w))+' | rot'+t((0,-atan2(Z-z,X-x)*180/pi,0))+' | move'+t(((x+X)/2,y,(z+Z)/2)),m)
def chain(n,m,pts,y,w=.035):
 for a,b in zip(pts,pts[1:]):rod(n,m,a,b,y,w)
def arc(x,z,r,a=0,b=360,k=24):
 return [(x+r*cos((a+(b-a)*j/k)*pi/180),z+r*sin((a+(b-a)*j/k)*pi/180)) for j in range(k+1)]
# low broad facade, not the invented tower of version 1.
W=19.2; front=-13; top=9.2
L.append('_facade = box(19.2,.48,9.2) | move(0,-12.76,4.6)')
for x in [-7.6,-4.6,0,4.6,7.6]:
 w=2.4 if x else 4.4
 L.append(f'_facade = _facade | cut(box({w},.9,3.2), at=[{t((x,-12.76,1.8))}])')
for x in [-6.7,6.7]:
 L.append(f'_facade = _facade | cut(box(1.25,.9,1.55), at=[{t((x,-12.76,6.2))}])')
for x in [-2.85,2.85]:
 L.append(f'_facade = _facade | cut(cyl(.48,.95,axis=y), at=[{t((x,-12.76,7.0))}])')
part('facade','_facade','plaster')
for x in [-9.4,9.4]:box('sidewall','brick',x,0,4.6,.4,25.5,9.2)
box('rearwall','brick',0,12.8,4.6,19.2,.4,9.2)
box('floor','concrete',0,0,.12,19.2,26,.24)
box('roof','concrete',0,0,9.05,19.2,26,.24,.025)
for x in [-9.42,9.42]:box('parapet','brick',x,0,9.40,.36,26,.55,.025)
for y in [-12.82,12.82]:
 box('parapet','plaster' if y<0 else 'brick',0,y,9.40,19.2,.36,.55,.025)
 box('coping','stone',0,y,9.70,19.32,.52,.13,.025)
# two classical pilaster pairs with medallions, circular oculi and moulded edges
for x in [-7.55,-5.85,5.85,7.55]:
 box('pilaster','stone',x,-13.08,7.33,.32,.18,3.52,.02)
 for dx in [-.10,-.05,0,.05,.10]:box('flute','stone',x+dx,-13.20,7.30,.025,.035,3.08,.004)
 for z,w,h in [(5.65,.46,.14),(5.78,.4,.12),(8.85,.48,.15),(9.00,.55,.12),(9.12,.60,.11)]:
  box('capital','stone',x,-13.14,z,w,.30,h,.015)
 for dx in [-.13,.13]:
  chain('capital_scroll','stone',arc(x+dx,8.67,.10,k=12),-13.31,.035)
for x in [-6.7,6.7]:
 box('upper_window','glass',x,-12.82,6.2,1.22,.06,1.52)
 for dx in [-.64,.64]:box('upper_jamb','stone',x+dx,-13.12,6.2,.13,.23,1.68,.014)
 for z in [5.39,7.01]:box('upper_lintel','stone',x,-13.12,z,1.42,.25,.13,.015)
 cyl('medallion','plaster',x,-13.18,8.15,.56,.13,'y')
 chain('medallion_rim','stone',arc(x,8.15,.56,k=32),-13.30,.065)
for x in [-2.85,2.85]:
 cyl('oculus_glass','glass',x,-12.83,7,.47,.06,'y')
 chain('oculus_rim','stone',arc(x,7,.52,k=36),-13.11,.11)
 pts=[]
 for j in range(73):
  a=2*pi*j/72;r=.63+.08*cos(8*a);pts.append((x+r*cos(a),7+r*sin(a)))
 chain('oculus_lobed','stone',pts,-13.20,.075)
# storefront recess: doors, sidelights, frames and ticket booth
for x in [-7.6,-4.6,0,4.6,7.6]:
 w=2.4 if x else 4.4
 box('entryglass','glass',x,-12.45,1.8,w-.12,.055,3.05)
 for j in range(3 if x else 5):
  dx=-w/2+.05+(w-.1)*j/(2 if x else 4)
  box('entrypost','brass',x+dx,-12.57,1.8,.08,.18,3.18,.008)
 for z in [.25,2.6,3.38]:box('entryrail','brass',x,-12.57,z,w,.17,.08,.008)
for x in [-1.6,-.55,.55,1.6]:
 box('kickplate','brass',x,-12.69,.45,.88,.08,.34,.012)
 cyl('handle','brass',x+.24,-12.77,1.44,.025,.30)
for x in [-7.6,7.6]:
 box('posterback','cream',x,-12.93,1.65,1.25,.08,2.1,.02)
 for dx in [-.67,.67]:box('posterframe','brass',x+dx,-13.04,1.65,.08,.16,2.23,.009)
 for z in [.54,2.76]:box('posterframe','brass',x,-13.04,z,1.42,.16,.08,.009)
# marquee spans facade with gently rounded ends in plan, stepped projecting profile
def outline(w,depth,r):
 x=w/2; y=-13
 pts=[(-x,y),(-x,y-depth+r)]
 for j in range(9):
  a=pi+pi/2*j/8;pts.append((-x+r+r*cos(a),y-depth+r+r*sin(a)))
 for j in range(9):
  a=1.5*pi+pi/2*j/8;pts.append((x-r+r*cos(a),y-depth+r+r*sin(a)))
 pts.extend([(x,y-depth+r),(x,y)])
 return pts
# horizontal extrusion in XY, Z levels
for name,m,w,d,r,z,h in [('canopy','iron',19.1,3.3,.65,3.48,.22),('marquee','trim',19.2,3.4,.70,4.25,1.43),('crown','brass',19.26,3.45,.72,5.03,.14)]:
 pts=outline(w,d,r);pts=[p for k,p in enumerate(pts) if k==0 or hypot(p[0]-pts[k-1][0],p[1]-pts[k-1][1])>1e-5]
 part(name,'extrude2d(['+','.join(t(p) for p in pts)+f'],{f(z-h/2)},{f(z+h/2)})',m)
# broad front reader board, fan crests and stepped zigzag profiles
box('reader','cream',0,-16.45,4.25,17.65,.11,1.02,.025)
for z in [3.80,4.06,4.32,4.58,4.75]:box('readerrail','iron',0,-16.53,z,17.65,.045,.035)
for x in [-8.0,-5.65,5.65,8.0]:
 pts=arc(x,5.11,1.07,0,180,20)+[(x+1.07,5.11)]
 poly('fanpanel','paint',pts,-16.40,.17)
 for r in [.35,.60,.84,1.02]:chain('r_lamps_fan','skyglass',arc(x,5.11,r,0,180,16),-16.52,.024)
 for j in range(9):
  a=pi*j/8;rod('r_lamps_ray','skyglass',(x+.18*cos(a),5.11+.18*sin(a)),(x+1.02*cos(a),5.11+1.02*sin(a)),-16.53,.028)
# scalloped stepped crown above central RIALTO
pts=[(-4.5,5.10),(-4.35,5.64)]
for j in range(25):
 x=-4.35+8.7*j/24;z=6.27-.022*x*x+(.17 if j%2 else 0);pts.append((x,z))
pts.extend([(4.5,5.10)])
poly('central_crown','paint',pts,-16.38,.20)
chain('crowntrim','brass',pts[1:-1],-16.51,.105)
chain('r_lamps_crown','skyglass',[(x,z-.13) for x,z in pts[1:-1]],-16.57,.042)
for z in [3.62,4.94]:
 chain('r_lamps_zigzag','skyglass',[(x*.29,z+(.09 if x%2 else -.09)) for x in range(-30,31)],-16.57,.034)
# actual geometric channel-style lettering, not blank board; rounded O and R
letters={'R':[[(0,0),(0,1),(.65,1),(.82,.84),(.82,.62),(.65,.52),(0,.52)],[(.40,.52),(.84,0)]],'I':[[(.1,1),(.75,1)],[(.425,1),(.425,0)],[(.1,0),(.75,0)]],'A':[[(0,0),(.42,1),(.84,0)],[(.16,.38),(.68,.38)]],'L':[[(0,1),(0,0),(.82,0)]],'T':[[(0,1),(.84,1)],[(.42,1),(.42,0)]],'O':[[ (.42+.42*cos(2*pi*j/24),.50+.50*sin(2*pi*j/24)) for j in range(25)]]}
for k,ch in enumerate('RIALTO'):
 x=-3.38+k*1.14
 for stroke in letters[ch]:
  points=[(x+a*.96,5.30+b*.79) for a,b in stroke]
  chain('letter_channel','brass',points,-16.54,.13)
  chain('r_lamps_letter','skyglass',points,-16.63,.064)
# additional canopy lamps, separate runtime group
for j in range(85):cyl('r_lamps_bulb','skyglass',-8.4+j*.20,-16.30,3.34,.037,.05)
# corner signs: geometric red rounded vertical blades, no giant tower
for x in [-9.15,9.15]:
 box('corner_sign','paint',x,-15.48,4.63,.54,.70,2.64,.12)
 box('corner_trim','brass',x,-15.85,4.63,.48,.06,2.49,.08)
# roof, back service and side wall inferred, counted and labelled
for x in [-9.47,9.47]:
 for y in [-9,-3,3,9]:
  box('buttress','brick',x,y,4.65,.22,.44,8.88,.02)
 for y in [-10,10]:
  cyl('downpipe','iron',x+( .17 if x>0 else -.17),y,4.65,.065,9.0)
for x,y in [(-5,6),(5,6),(-5,-5),(5,-5)]:
 box('vent_base','concrete',x,y,9.4,.88,1.05,.35,.035)
 box('vent_hood','iron',x,y,9.65,1.14,1.28,.18,.055)
 for j in range(5):box('vent_louvre','black',x+(j-2)*.14,y-.55,9.44,.075,.05,.17)
for x,y in [(-6,10),(6,10)]:
 box('chimney','brick',x,y,10.05,.72,.72,1.65,.035)
 box('chimney_cap','stone',x,y,10.90,.86,.86,.16,.02)
for x in [-5.8,5.8]:
 box('service_door','iron',x,13.04,1.38,1.4,.13,2.55,.025)
 for j in range(3):box('service_step','stone',x,13.22+j*.28,.09*(3-j),1.85,.34,.18*(3-j),.012)
for j in range(3):box('entrance_step','stone',0,-13.02-j*.28,.09*(3-j),9.0,.34,.18*(3-j),.012)
(P/'h101-rialto-v2.sculta').write_text('\n'.join(L)+'\n')
import json
(P/'h101-rialto-v2-counts.json').write_text(json.dumps({'parts':i,'counts':counts},indent=2))
print(i,'parts;',len(L),'lines')
