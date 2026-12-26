#!/usr/bin/env python3
# Surat tulisan tangan 053 (huruf digores sendiri, bukan salinan foto surat aslinya). Pakai: python tools/forma/gambar/053-surat.py
import random, os, math
from PIL import Image, ImageDraw, ImageFilter
D = os.path.dirname(os.path.abspath(__file__)); R = random.Random(1975); W, H = 1500, 1000
def b(cx, cy, rx, ry, a0, a1, n=9): return [(cx + rx * math.cos(math.radians(a0 + (a1 - a0) * i / n)), cy + ry * math.sin(math.radians(a0 + (a1 - a0) * i / n))) for i in range(n + 1)]
# goresan huruf di kotak lebar .6, tinggi 1 (0 = atas, 1 = garis)
G = dict(A=[[(0, 1), (.28, 0), (.58, 1)], [(.1, .64), (.48, .62)]], B=[[(.04, 1), (.05, 0)], [(.05, .02)] + b(.2, .24, .26, .23, -80, 90) + b(.22, .73, .32, .26, -90, 90) + [(.03, 1)]], C=[b(.34, .5, .33, .5, -50, -310, 14)], D=[[(.05, 0), (.04, 1)], [(.0, .02)] + b(.12, .5, .44, .49, -80, 90, 12)], E=[[(.5, .02), (.06, 0), (.04, 1), (.52, .97)], [(.05, .5), (.4, .47)]], F=[[(.52, .02), (.06, 0), (.04, 1)], [(.05, .5), (.42, .46)]], G=[b(.34, .5, .33, .5, -45, -350, 14) + [(.36, .56)]], H=[[(.05, 0), (.03, 1)], [(.52, 0), (.5, 1)], [(.04, .5), (.51, .47)]], I=[[(.2, 0), (.18, 1)]], J=[[(.42, 0), (.41, .75)] + b(.24, .76, .18, .24, 0, 170)], K=[[(.05, 0), (.04, 1)], [(.5, .02), (.06, .55), (.54, 1)]], L=[[(.07, 0), (.05, 1), (.5, .97)]], M=[[(.02, 1), (.08, 0), (.32, .7), (.58, 0), (.63, 1)]], N=[[(.04, 1), (.06, 0), (.5, 1), (.53, 0)]], O=[b(.3, .5, .3, .5, -100, 268, 18)], P=[[(.05, 1), (.06, 0)] + b(.2, .27, .3, .27, -85, 95)], R=[[(.05, 1), (.06, 0)] + b(.2, .25, .28, .25, -85, 95) + [(.1, .52), (.54, 1)]], S=[b(.3, .25, .25, .25, -35, -265, 10) + b(.27, .74, .27, .26, -80, 150, 10)], T=[[(0, .03), (.56, 0)], [(.29, .02), (.27, 1)]], U=[[(.05, 0), (.05, .62)] + b(.28, .64, .23, .36, 180, 0, 9) + [(.52, 0)]], V=[[(.02, 0), (.28, 1), (.55, 0)]], W=[[(0, 0), (.15, 1), (.32, .35), (.48, 1), (.64, 0)]], X=[[(.02, 0), (.54, 1)], [(.52, 0), (0, 1)]], Y=[[(.02, 0), (.27, .5), (.53, 0)], [(.27, .5), (.24, 1)]])
G.update({'1': [[(.1, .2), (.26, 0), (.25, 1)]], '5': [[(.48, .02), (.1, 0), (.08, .42)] + b(.24, .7, .28, .3, -100, 150, 10)], ',': [[(.12, .9), (.13, 1.02), (.04, 1.2)]], '.': [[(.1, .96), (.12, 1)]]})
L = ['CAN YOU MOVE THESE HELICOPTER', 'TO THE OTHER SIDE, I CAN LAND ON', 'YOUR RUNWAY. I CAN FLY 1 HOUR', 'MORE. WE HAVE ENOUGH TIME TO', 'MOVE. PLEASE RESCUE ME.', '', 'MAJOR BUANG, WIFE AND 5 CHILD']
im = Image.new('RGB', (W, H), '#e9e3cf'); d = ImageDraw.Draw(im)
for y in range(96, H, 112): d.line((0, y + 40, W, y + 40), fill='#b9c6cf', width=3)
t = Image.new('L', (W, H), 0); q = ImageDraw.Draw(t); y = 64
for k, s in enumerate(L):
    h = 71 if k < 6 else 66; x = 74 + R.randrange(-14, 14) + (170 if k == 6 else 0); mir = R.uniform(-.012, .006); x0 = x
    for c in s:
        if c == ' ': x += h * R.uniform(.42, .56); continue
        hh = h * R.uniform(.9, 1.06); dy = R.uniform(-4, 4) + (x - x0) * mir
        for g in G[c]:
            j = [(x + (u + (1 - v) * .1) * hh * .86 + R.uniform(-1.6, 1.6), y + dy + v * hh + R.uniform(-1.6, 1.6)) for u, v in g]; w = R.choice((6, 6, 7, 7)); q.line(j, fill=255, width=w, joint='curve')
            for a, c2 in (j[0], j[-1]): q.ellipse((a - w / 2, c2 - w / 2, a + w / 2, c2 + w / 2), fill=255)
        x += hh * ({'I': .32, '1': .4, 'M': .72, 'W': .74, ',': .24, '.': .24}.get(c, .62)) + R.uniform(1, 6)
    y += 112; print(s, round(x))
t = t.filter(ImageFilter.GaussianBlur(1.1)); im.paste('#1d2c55', (0, 0), t.point(lambda v: int(v * .92))); im.save(f'{D}/053-surat.jpg', quality=90)
