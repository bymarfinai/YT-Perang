#!/usr/bin/env python3
# Halaman buku sandi 049 (angka dan huruf acak buatan sendiri, bukan salinan dokumen). Pakai: python tools/forma/gambar/049-sandi.py
import random, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter
D = os.path.dirname(os.path.abspath(__file__)); F = lambda n: ImageFont.truetype('/usr/share/fonts/truetype/liberation/LiberationMono-Bold.ttf', n)
W, H = 760, 1000
def halaman(benih, luntur=0):
    R = random.Random(benih); im = Image.new('RGB', (W, H), '#d9a79c' if luntur < 2 else '#d3a196'); t = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(t); T = (74, 34, 44, 255)
    d.line((60, 92, W - 60, 92), fill=T, width=3); d.text((W // 2 - 30, 44), str(10 + benih * 7 % 80), font=F(34), fill=T)
    for k in range(4):
        x = 62 + k * 168
        if k: d.line((x - 14, 100, x - 14, H - 60), fill=T, width=2)
        for b in range(26):
            d.text((x, 108 + b * 32), ''.join(R.choice('ABCDEFGHIJKLMNOPQRSTUVWXYZ') for _ in range(4)), font=F(21), fill=T); d.text((x + 66, 108 + b * 32), f'{R.randrange(10000):04d}', font=F(21), fill=T)
    if luntur:   # tinta merembes turun, separuh hilang, noda air
        b = t.filter(ImageFilter.GaussianBlur(5)); g = Image.new('RGBA', (W, H), (0, 0, 0, 0))
        for i in range(9): g.alpha_composite(Image.blend(Image.new('RGBA', (W, H), (0, 0, 0, 0)), b, .32).transform((W, H), Image.AFFINE, (1, 0, 0, 0, 1, -i * 9)))
        m = Image.new('L', (W, H), 0); q = ImageDraw.Draw(m)
        for _ in range(16): r = R.randrange(70, 210); x, y = R.randrange(W), R.randrange(H); q.ellipse((x - r, y - r, x + r, y + r), fill=235)
        m = m.filter(ImageFilter.GaussianBlur(34)); noda = Image.new('RGB', (W, H), '#a96f70'); im = Image.composite(noda, im, m.point(lambda v: int(v * .5))); tajam = Image.composite(Image.new('RGBA', (W, H), (0, 0, 0, 0)), t, m); im.paste(g, (0, 0), g); im.paste(tajam, (0, 0), tajam)
    else: im.paste(t, (0, 0), t)
    return im
for i in range(1, 5): halaman(i).save(f'{D}/049-sandi-{i}.jpg', quality=88)
for i in (1, 2): halaman(i, 1).save(f'{D}/049-sandi-luntur-{i}.jpg', quality=88)
