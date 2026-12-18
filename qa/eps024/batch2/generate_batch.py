from pathlib import Path
from math import sin,cos,pi,atan2,hypot
import json
P=Path(__file__).parent
colors={'stone':(.76,.70,.59),'plaster':(.83,.79,.69),'brick':(.43,.25,.18),'concrete':(.40,.39,.35),'paint':(.16,.29,.26),'brass':(.64,.45,.24),'glass':(.12,.17,.21),'iron':(.16,.18,.17),'trim':(.32,.17,.11),'skyglass':(1,.76,.37),'tiles':(.45,.24,.15),'canvas':(.48,.30,.19),'black':(.08,.08,.08),'chrome':(.67,.68,.65)}
class Model:
 def __init__(self,name):self.name=name;self.l=['# photo-informed reconstruction; scale and hidden elevations inferred'];self.c={};self.i=0
 def add(self,n,s,m):
  self.i+=1;self.c[n]=self.c.get(n,0)+1
  self.l.append(f'{n}_{self.i:04d} = {s} | mat("{m}", color={t(colors[m])}, roughness={.22 if m in ["glass","brass","chrome","skyglass"] else .85}, metallic={.65 if m in ["brass","chrome"] else 0})')
 def box(self,n,m,x,y,z,w,d,h,b=0):
  self.add(n,'box'+t((w,d,h))+(f' | bevel(sharp,{b})' if b else '')+' | move'+t((x,y,z)),m)
 def cyl(self,n,m,x,y,z,r,h,axis='z'):
  self.add(n,f'cyl({f(r)},{f(h)},axis={axis}) | move'+t((x,y,z)),m)
 def profile(self,n,m,pts,y,d):
  self.add(n,'extrude2d(['+','.join(t(p) for p in pts)+f'],{f(-d/2)},{f(d/2)}) | rot(90,0,0) | move'+t((0,y,0)),m)
 def slab(self,n,m,pts,z,h):
  self.add(n,'extrude2d(['+','.join(t(p) for p in pts)+f'],{f(z-h/2)},{f(z+h/2)})',m)
 def rod(self,n,m,a,b,y,w=.035):
  x,z=a;X,Z=b;le=hypot(X-x,Z-z)
  if le>.0001:self.add(n,'box'+t((le+w,w,w))+' | rot'+t((0,-atan2(Z-z,X-x)*180/pi,0))+' | move'+t(((x+X)/2,y,(z+Z)/2)),m)
 def chain(self,n,m,pts,y,w=.035):
  for a,b in zip(pts,pts[1:]):self.rod(n,m,a,b,y,w)
 def xyrod(self,n,m,a,b,z,h,depth):
  x,y=a;X,Y=b;le=hypot(X-x,Y-y)
  self.add(n,'box'+t((le+.012,depth,h))+' | rot'+t((0,0,atan2(Y-y,X-x)*180/pi))+' | move'+t(((x+X)/2,(y+Y)/2,z)),m)
 def finish(self):
  (P/(self.name+'.sculta')).write_text('\n'.join(self.l)+'\n')
  (P/(self.name+'.json')).write_text(json.dumps({'parts':self.i,'counts':self.c},indent=2))
  print(self.name,self.i,'parts')
def f(x):return str(round(x,5))
def t(a):return '('+','.join(map(f,a))+')'
def arc(x,z,r,a=0,b=180,k=20):return [(x+r*cos((a+(b-a)*j/k)*pi/180),z+r*sin((a+(b-a)*j/k)*pi/180)) for j in range(k+1)]
def arch(x,b,s,r):return [(x-r,b),(x+r,b)]+arc(x,s,r,0,180,24)
def archcut(x,b,s,r,d=.9):
 return 'extrude2d(['+','.join(t(p) for p in arch(x,b,s,r))+f'],{-d/2},{d/2}) | rot(90,0,0)'
# H1.02 Schaber's: three high arched openings and wrought-iron scrollwork.
m=Model('h102-schabers')
m.l.append('_front = box(12.6,.42,10.8) | move(0,-8.79,5.4)')
for x in [-4.05,0,4.05]:
 m.l.append('_front = _front | cut('+archcut(x,.45,6.25,1.63)+', at=[(0,-8.79,0)])')
m.add('front','_front','stone')
for x in [-6.09,6.09]:m.box('partywall','brick',x,0,5.4,.42,17.55,10.8)
m.box('rear','brick',0,8.79,5.4,12.6,.42,10.8)
m.box('roof','concrete',0,0,10.6,12.6,18,.22,.025)
m.box('floor','concrete',0,0,.16,12.6,18,.32)
for x in [-6.1,6.1]:m.box('parapet','stone',x,0,10.99,.40,18,.6,.025)
for y in [-8.8,8.8]:m.box('cornice','stone',0,y,10.95,12.7,.48,.22,.035)
for z,w,d,h in [(9.08,12.55,.36,.19),(9.28,12.68,.45,.18),(10.20,12.7,.42,.22),(10.44,12.78,.57,.17)]:
 m.box('moulding','stone',0,-9.08,z,w,d,h,.022)
m.box('signboard','plaster',0,-9.06,9.74,11.8,.17,.72,.015)
for x in [-5.8,5.8]:
 for z in [9.75,10.10]:m.cyl('sign_rosette','stone',x,-9.19,z,.14,.10,'y')
for x in [-4.05,0,4.05]:
 m.profile('arch_glazing','glass',arch(x,.5,6.25,1.59),-8.73,.06)
 for y in [-9.04,-9.14]:
  for r in [1.68,1.83]:m.chain('arch_mould','stone',arc(x,6.25,r,k=28),y,.092)
 for dx in [-1.75,1.75]:
  m.box('arch_jamb','stone',x+dx,-9.08,3.40,.20,.20,5.87,.025)
 for j in range(5):
  a=pi*(j+.5)/5;cx=x+1.11*cos(a);cz=6.25+1.11*sin(a)
  for r in [.16,.25]:m.chain('iron_scroll','iron',arc(cx,cz,r,0,360,16),-9.08,.047)
 for j in range(7):
  dx=(j-3)*.40;m.box('baluster','iron',x+dx,-9.05,4.61,.045,.075,1.17)
  m.chain('iron_scroll','iron',arc(x+dx,5.16,.135,0,360,12),-9.10,.042)
 for z in [3.96,5.28,6.25]:m.box('transom','brass',x,-9.07,z,3.20,.10,.085,.008)
 for dx in [-.75,.75]:m.box('mullion','brass',x+dx,-9.05,2.18,.075,.12,3.4,.01)
 m.box('sill','stone',x,-9.09,.4,3.4,.27,.15,.02)
for x in [-2.02,2.02]:
 m.box('central_column','stone',x,-9.21,4.75,.34,.38,5.8,.04)
 for z in [1.80,7.52]:m.box('capital','stone',x,-9.24,z,.58,.53,.32,.03)
 for dx in [-.1,0,.1]:m.box('flute','stone',x+dx,-9.44,4.7,.04,.04,5.2,.006)
for x in [-4.05,0,4.05]:
 m.box('keystone','stone',x,-9.16,8.24,.32,.23,.58,.03)
 for q in [-1,1]:m.chain('crest_scroll','stone',arc(x+q*.13,8.44,.14,0,360,16),-9.31,.035)
# projecting carved central entrance canopy
for z,w,d,h in [(3.58,4.30,1.75,.20),(3.76,4.46,1.81,.16),(3.97,4.68,1.96,.20)]:
 m.box('entry_canopy','stone',0,-9.77,z,w,d,h,.04)
m.box('canopy_sign','trim',0,-10.69,3.77,4.15,.12,.36,.018)
for x in [-1.18,0,1.18]:
 m.box('entry_doorpost','brass',x,-9.25,1.8,.10,.15,2.74,.012)
for x in [-.61,.61]:m.cyl('door_handle','brass',x,-9.38,1.38,.035,.30)
for j in range(3):m.box('front_step','stone',0,-9.14-j*.26,.09*(3-j),3.65,.33,.18*(3-j),.015)
# roof and rear: inferred, not photographed
for x,y in [(-3,5),(3,5),(-3,-4),(3,-4)]:
 m.box('vent','iron',x,y,10.92,.76,.84,.45,.035);m.box('vent_cap','iron',x,y,11.16,.96,1.02,.11,.03)
m.box('chimney','brick',-4,6,11.42,.65,.65,1.52,.035);m.box('chimney_cap','stone',-4,6,12.21,.82,.82,.13,.025)
for x in [-5.8,5.8]:m.cyl('downpipe','iron',x,9.05,5.4,.06,10.6)
m.box('service_door','iron',0,9.04,1.32,1.22,.15,2.5,.015)
for j in range(3):m.box('service_step','stone',0,9.21+j*.24,.09*(3-j),1.5,.31,.18*(3-j),.012)
m.finish()
# H1.07 Julian Medical Building / Owl Drug corner: curved shell and continuous horizontal bands.
m=Model('h107-julian')
# front-right rounded corner, R=4.0; frontage X 18m, depth 19m, front -9.5.
cx,cy,r=5,-5.5,4
def path(r):return [(cx+r*cos(a*pi/180),cy+r*sin(a*pi/180)) for a in range(-90,1,5)]
def footprint(rad):return [(-9,cy-rad),(cx,cy-rad)]+path(rad)[1:]+[(cx+rad,9.5),(-9,9.5)]
for z,h,mat,n in [(0.18,.36,'concrete','base'),(3.65,.46,'plaster','spandrel'),(6.95,.82,'plaster','upper_band'),(7.72,.44,'stone','cornice'),(7.96,.18,'concrete','roof')]:
 m.slab(n,mat,footprint(r),z,h)
# back and left party walls
m.box('partywall','brick',-8.82,0,4.0,.36,18.9,7.6)
m.box('backwall','brick',0,9.31,4.0,17.8,.38,7.6)
# corner windows on 18 angle segments, physically curved silhouette via 5 degree panels
frontpts=[(-9,-9.5),(5,-9.5)]+path(r)[1:]+[(9,9.5)]
def subdiv(a,b,n):return [(a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n) for j in range(n+1)]
# front and side storefront divisions plus rounded corner
pts=subdiv((-9,-9.5),(5,-9.5),7)+path(r)[1:]+subdiv((9,-5.5),(9,9.5),8)[1:]
for a,b in zip(pts,pts[1:]):
 for z,h,n in [(1.92,2.95,'shop_glass'),(5.22,2.57,'upper_glass')]:
  m.xyrod(n,'glass',a,b,z,h,.065)
 for z in [.46,3.37,4.08,4.96,5.87,6.55]:
  m.xyrod('window_band','chrome',a,b,z,.075,.12)
 for z,h in [(1.93,2.92),(5.24,2.55)]:m.box('mullion','chrome',a[0],a[1],z,.075,.075,h,.008)
# side fins on upper storey, tower vertical blade
for j in range(7):
 y=-3.6+j*1.75;m.box('vertical_fin','plaster',9.07,y,6.17,.62,.33,3.5,.035)
m.box('tower_blade','plaster',5.0,-8.73,11.45,.58,1.0,8.30,.065)
m.box('tower_edge','stone',5.0,-9.29,11.45,.61,.12,8.30,.025)
# gently curved parapet behind blade
for a,b in zip(path(r+.02),path(r+.02)[1:]):
 m.xyrod('curved_parapet','plaster',a,b,8.57,1.0,.36)
 m.xyrod('curve_trim','stone',a,b,9.04,.12,.40)
# awning, alternate canvas striping and supports along long side
for y in [-2.9,-.9,1.1,3.1,5.1,7.1]:
 for k in range(10):
  yy=y-.9+k*.18
  m.add('awning_stripe','box'+t((1.52,.175,.055))+' | rot(0,15,0) | move'+t((9.66,yy,3.17)),'canvas' if k%2==0 else 'stone')
 m.box('awning_support','iron',9.67,y,3.02,1.43,.055,.055)
# entry door and step under corner glazing
for x in [-1.5,.0,1.5]:m.box('entrance_post','brass',x,-9.61,1.8,.09,.12,2.75,.012)
for x in [-.45,.45]:m.cyl('entry_handle','brass',x,-9.71,1.35,.027,.31)
for j in range(2):m.box('entry_step','stone',0,-9.68-j*.23,.065*(2-j),3.5,.32,.13*(2-j),.012)
for x,y in [(-5,5),(2,5),(-5,-4)]:
 m.box('roof_vent','iron',x,y,8.26,.82,.90,.42,.04);m.box('roof_cap','iron',x,y,8.49,.98,1.06,.12,.03)
for x in [-7,6]:m.cyl('downpipe','iron',x,9.57,4.1,.06,7.9)
m.box('service_door','iron',-3,9.55,1.32,1.25,.15,2.5,.025)
m.finish()
