"""Apakah episode ini dibuat sebelum aturan sekarang? Daftarnya cuma di motion/episode-lama.txt. Yang tidak bernomor (uji-alam, …) juga dianggap lama."""
import os, re
DAFTAR = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../episode-lama.txt'))
def lama(ep):
    n = re.match(r'\d+', ep)
    if not n: return True
    for l in open(DAFTAR):
        m = re.match(r'(\d+)(?:-(\d+))?\s*$', l.strip())
        if m and int(m[1]) <= int(n[0]) <= int(m[2] or m[1]): return True
    return False
