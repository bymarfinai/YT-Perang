"""Bunyi latar resep suasana (motion/kit/resep-suasana.js) + bunyi yang dulu ditulis ulang di sfx.py tiap episode, dipanen 27 Des 2026.
Pakai di sfx.py episode, sesudah `from suara import *`:
  from suasana import *
  latar(C, 'kokpit', a, z, v=1., b=1)      # satu nama = bunyi latar yang cocok dengan cahayanya, dari detik a sampai z
  ruang_selam(C, a, z), kabin_pesawat(C, a, z, bolong=.5), mesin_kapal(C, a, z), alas_laut(C, a, z), dingin(C, a, z) ...
  python3 motion/kit/suasana.py           # daftar resep dan bunyinya
Kode bunyinya disalin apa adanya dari episode yang disetujui (asalnya ditulis di tiap fungsi); hanya `C` (meja campur) jadi parameter, bukan variabel global. Kecuali bisik, napas, tank_jalan, regu_jalan: dinilai user kurang, dibuat ulang dengan bahan.py.
Isi resep (nama → bunyi) dibaca dari resep-suasana.js lewat node, jadi satu nama berlaku di gambar dan di suara."""
import json, os, subprocess
from suara import *
from bahan import bisikan, tarik_napas, langkah_regu, derit_engsel, _bentur   # bahan generasi kedua (sesudah penilaian user 27 Des)

_DI = os.path.dirname(os.path.abspath(__file__))

# ---------- bunyi tunggal (sumber sinyal, tanpa meja campur) ----------
def rms(x, r): return x * r / (np.sqrt(np.mean(x ** 2)) + 1e-9)                                     # 046
def dalamair(d, b): return rms(saring(der(d, b), None, 190) * lambat(d, b + 1, .7, .6, 1) + .10 * saring(der(d, b + 2), 260, 900, 1) * lambat(d, b + 3, 1.3, .3, 1), .045)   # 046: gemuruh laut didengar dari dalam lambung
def motor_listrik(d, b, f=62.): t = T(d); return rms(sum(nada(f * k * (1 + .003 * np.sin(TAU * .4 * t + k))) / k ** 1.1 for k in (1, 2, 3, 5)) * lambat(d, b, 2, .85, 1) + .25 * saring(der(d, b + 1), 90, 500, 1), .040)   # 046: motor listrik kapal selam merayap
def baling_air(d, b, hz, f=170., batuk=0.):                                                         # 046: baling-baling di dalam air, syuh-syuh-syuh; hz boleh fungsi u 0..1
    t = T(d); k = np.broadcast_to(np.asarray(hz(t / d) if callable(hz) else hz, float), t.shape); ph = np.cumsum(k) / SR; e = np.exp(-((ph % 1) * 4.2)) * np.minimum(1, (ph % 1) * 14); aks = 1 - .4 * ((np.floor(ph) % 3) > 0)
    x = (saring(der(d, b), 180, 1100, 1) + .8 * nada(f * .5, d) * .5 + .4 * coklat(d, b + 1, 160) * .3) * e * aks
    if batuk: x = x * (1 - batuk * (np.sin(TAU * 1.05 * t) + np.sin(TAU * 1.73 * t + 1) > .9))
    return rms(x, .045)
def torpedo_lewat(b, lama, v, dekat, pas=.5):                                                       # 046: desis + siul baling-baling torpedo yang lewat; paling dekat di pas*lama
    t = T(lama) - lama * pas; j = np.sqrt((t * v) ** 2 + dekat ** 2)
    s = lambda d: .55 * saring(der(d, b), 900, 5200, 1) + .5 * saring(der(d, b + 1), 220, 900, 1) + .16 * (nada(410 * (1 + .01 * lambat(d, b, 30))) + .6 * nada(823, d)) * lambat(d, b + 2, 60, .4, 1); return tutup(lewat(j, s, 12), .15, .3)
def bisik(d, b): return rms(bisikan(d, b), .05)   # 046: orang berbisik, katanya tidak jelas
def embus(b, d=.9): t = T(d); return tutup(norm(saring(der(d, b), 160, 2600, 1) * np.minimum(1, t / .03) * np.exp(-t / .30) + .9 * nada(70 * np.exp(-t * 5) + 34) * turun(d, .22, .004)), .002, .2)   # 046: udara mampat menendang torpedo keluar tabung
def dengung_torpedo(d, b, f=240., naik=0.):                                                         # 050: motor listrik torpedo: dengung bernada + desis baling-baling
    t = T(d); u = t / d; g = f * (1 + naik * u); return tutup(norm(sum(nada(g * k * (1 + .004 * lambat(d, b + k, 6))) / k for k in (1, 2, 3, 5)) * .5 + saring(der(d, b), 500, 2600, 1) * lambat(d, b + 9, 28, .3, 1) * .8), .1, .1)
def gelembung(d, b, n=30): x = np.zeros(N(d)); q = rg(b); [x.__setitem__(slice(i, i + len(w)), x[i:i + len(w)] + w) for i, w in ((int(q.integers(0, max(1, N(d) - N(.12)))), nada(f * (1 + .5 * T(.1) / .1)) * turun(.1, .03) * q.uniform(.2, 1)) for f in q.uniform(260, 1100, int(n * d)))]; return tutup(norm(x), .03, .1)   # 050: gelembung naik di air
def napas(b): return norm(tarik_napas(b, .35))   # 050: tarik dan buang napas
def senyap(d, b=1): return tutup(angin(d, b, .15) * .5 + saring(der(d, b + 7), 3800, 5200, 1) * lambat(d, b + 8, 9, 0, 1) ** 3 * .25, .1, .2)   # 047: angin ladang + serangga, sunyi sebelum tembakan
def lonceng_baja(b, f=1.): return denting(b, (240 * f, 610 * f, 1180 * f, 1990 * f, 3300 * f), .42)   # 047: peluru memantul dari baja tebal, badan tank berdengung
def tank_jalan(d, b, v=1.):  # 047: tank berjalan: mesin diesel menggeram, rantai berderak di roda gigi, sesekali mencicit
    g = rg(b); f = 27 * lambat(d, b, 1.2, .94, 1.06); ph = np.cumsum(f) / SR; h = np.exp(-((ph * 2) % 1) * 4) * (.8 + .2 * np.cos(TAU * ph)); m = norm(np.tanh(2 * norm(saring(der(d, b + 1), 45, 420) * h + .5 * sum(nada(f * k, fase=k) / k ** .8 for k in range(1, 9)))))
    x = np.zeros(N(d)); t = 0.
    while t < d - .1: q = _bentur(int(b * 100 + t * 90), 230 + 160 * g.random(), 16, 20, .022, .7, .25); i = N(t); q = q[:len(x) - i]; x[i:i + len(q)] += q * (.4 + .6 * g.random()); t += .062 * (.85 + .3 * g.random())
    return tutup(norm(m + .55 * norm(x) + .30 * derit_engsel(d, b + 3, 85) * lambat(d, b + 4, 1.4, 0, 1) ** 3), .15, .2) * .5 * v
def bilah_heli(d, b, laju=11.):                                                                     # 053: baling-baling helikopter, tepukan rendah berulang
    t = T(d); return tutup(norm(coklat(d, b, 260) * (.12 + np.clip(np.sin(TAU * laju * t), 0, 1) ** 5)), .15, .2)
def meriam_jauh(b, besar=1.): return saring(ledak(b, besar, .9), None, 900)                         # 043: meriam raksasa di cakrawala, gemuruh tanpa ketajaman
batuk = lambda u: 1 - .07 * (np.sin(TAU * 1.3 * u * 2.4) > .72)                                    # 052: rpm mesin rusak yang tersendat, untuk radial(..., rpm=batuk)

# ---------- bunyi latar (ditaruh langsung di meja campur C dari detik a sampai z) ----------
def alas_laut(C, a, z, v=.5, b=1, n=1.0): v *= .7; C(a - .08, laut(z - a + .16, b, n), v); C(a - .08, angin(z - a + .16, b + 1, .2), v * .55)   # 048: laut + angin di pantai atau geladak
def malam_laut(C, a, z, v=1., b=1, besar=1.): v *= .75; C(a - .04, laut(z - a + .08, b, besar), v); C(a, angin(z - a, b + 1, .3), v * .35)   # 049: laut malam
def dek_terbuka(C, a, z, v=1., b=1): C(a - .05, angin(z - a + .12, b, .2), .42 * v); C(a, saring(laut(z - a + .1, b + 1, 1.), None, 900), .30 * v)   # 053: geladak terbuka
def mesin_kapal(C, a, z, v=1., b=1, f=None):                                                       # 043: mesin turbin + haluan membelah air + angin; f = saring (Hz) kalau di dalam
    d = z - a + .12; x = mesin(d, b); C(a - .05, saring(x, None, f) if f else x, .32 * v, 0, .04); C(a, belah(d, b + 1) if not f else saring(belah(d, b + 1), None, f * 2), .20 * v); C(a, angin(d, b + 2, .35), .13 * v)
def hujan(C, a, z, v=.3, b=1): C(a, saring(der(z - a + .1, b), 2600, 9000, 1) * lambat(z - a + .1, b + 1, 9, .7, 1), v)   # 043: hujan deras di geladak
def luar_pesawat(C, a, z, v=1., b=1, f=56, **k): C(a - .05, radial(z - a + .15, b, f, **k), v, 0, .05); C(a, angin(z - a + .1, b + 5, .25), v * .75)   # 042: di luar pesawat bermesin bintang
def kabin_pesawat(C, a, z, v=1., b=1, bolong=0, f=56, **k): C(a - .05, saring(radial(z - a + .15, b, f, **k), None, 620), v * 1.25, 0, .04); C(a, angin(z - a + .1, b + 5, .3 + .8 * bolong), v * (.35 + 1.1 * bolong), .1)   # 042: di dalam pesawat, teredam; bolong = angin masuk lubang
def kokpit_rusak(C, a, z, v=1., b=1): C(a - .05, saring(radial(z - a + .15, b, 50, rpm=batuk, kasar=.9), None, 640), v * 1.2, 0, .04); C(a, angin(z - a + .1, b + 5, 1.1), v * 1.1, .1); C(a, saring(der(z - a, b + 9), 1500, 5000, 1) * lambat(z - a, b + 1, 38, 0, 1) ** 5, .16, .3)   # 052: kokpit tertembak, mesin tersendat, angin masuk, panel bergetar
def geletar(C, a, z, v=.3, b=1): C(a, saring(der(z - a, b), 1500, 5000, 1) * lambat(z - a, b + 1, 38, 0, 1) ** 5, v, .3)   # 042/053: panel bergetar
def ruang_selam(C, a, z, v=1., b=0): C(a, motor_listrik(z - a + .1, 200 + b), .85 * v); C(a, dalamair(z - a + .1, 230 + b), .55 * v)   # 046: ruang kendali kapal selam di bawah air
def ruang_banjir(C, a, z, v=1., b=1, deras=.5):                                                    # 049: di dalam kapal selam yang kemasukan air: air tercurah, lambung mengerang, tetesan
    v *= .58; d = z - a + .08; C(a - .04, selang(d, b), v * (.45 + .75 * deras), .25, .22); C(a, saring(selang(d, b + 1), None, 700), v * (.6 + deras), -.2, .15); C(a, gemericik(d, b + 2, 26 + 40 * deras), v * .55, -.35, .3); C(a, coklat(d, b + 3, 120), v * .16)
def lambung_erang(C, a, z, v=1., b=1): C(a, coklat(z - a, b, 130) * .05, v); [C(a + .4 + 1.35 * i, erang(1.3, b + 3 + i, 55 + 13 * (i % 3), 1.2), .40 * v, (-1) ** i * .4, .25, 'lambung') for i in range(max(0, int((z - a - .4) / 1.35)))]   # 050: kapal selam karam, lambung mengerang dalam gelap
def dingin(C, a, z, v=1., b=1, s=.35): C(a - .1, angin(z - a + .25, b, s), v, 0, .08)          # 044/051: angin musim dingin
def bawah_geladak(C, a, z, v=1., b=1): C(a - .04, saring(laut(z - a + .08, b, 1.), None, 520), .85 * v, 0, .2); C(a, saring(motor_listrik(z - a, b + 1, 48), None, 200), .5 * v); lambung_erang(C, a, z, .45 * v, b + 2)   # 064: celah sempit di bawah geladak, laut teredam dan lambung mengerang
def ruang_batu(C, a, z, v=1., b=1): C(a - .1, saring(angin(z - a + .25, b, .1), None, 500), v, 0, .2)   # 051: gema ruang batu (penjara, lorong)
def bakar(C, a, z, v=1., b=1, ramai=1.2): C(a - .1, api(z - a + .25, b, ramai), v, 0, .04)      # 044: api menyala terus
def ladang_sunyi(C, a, z, v=1., b=1): C(a, senyap(z - a + .1, b), v)                              # 047: ladang sunyi sebelum tembakan, angin dan serangga
def rantai_tank(C, a, z, v=1., b=1, pan=0., tutupi=900):                                           # 044: tank merayap, diesel berat + rantai berderak
    d = z - a + .2; x = saring(radial(d, b, 27, kasar=.9), None, tutupi) + .35 * saring(der(d, b + 1), 700, 2600, 1) * lambat(d, b + 2, 15, 0, 1) ** 3; C(a - .1, tutup(x, .15, .25), v, pan, .12, 'tank')
def regu_jalan(C, a, z, v=1., b=1, laju=.27, pan=0., n=3):  # 044/051: langkah banyak orang di tanah
    for i in range(n): C(a + .07 * i, langkah_regu(max(2, int((z - a) / (2 * laju))), 2 * laju, b + 40 * i, 4), .28 * v, pan + (-.35, 0, .35)[i % 3], .05)
def dayung(C, a, z, v=1., b=1, jeda=1.0):                                                          # 049: dayung sekoci
    t = a
    while t < z - .25: C(t, saring(gemericik(.5, b, 60), 250, 4500), v, .3 if b % 2 else -.3, .1); C(t + .1, erang(.35, b + 1, 210, .8), v * .30, .1, .1); t += jeda; b += 3
def laut_dalam(C, a, z, v=1., b=1): C(a, dalamair(z - a, b), v); C(a, gemericik(z - a, b + 1, 26) * np.linspace(1, .25, N(z - a)), .3 * v, 0, .2)   # 046: laut dalam, sunyi

BUNYI = {k: v for k, v in globals().items() if callable(v) and not k.startswith('_') and getattr(v, '__module__', '') == __name__ and k not in ('resep', 'latar', 'rms')}

import cuaca as _cuaca; BUNYI.update({k: getattr(_cuaca, k) for k in 'gerimis hujan_deras hujan_seng hujan_kaca angin_badai badai_laut angin_pasir badai_pasir'.split()})   # bunyi cuaca (cuaca.py), dipakai resep 'gerimis-pagi' dst.

def resep(nama=None):
    if not hasattr(resep, 'R'): resep.R = json.loads(subprocess.run(['node', os.path.join(_DI, 'resep-suasana.js'), 'json'], capture_output=True, check=True, text=True).stdout)
    return resep.R if nama is None else resep.R[nama]

def latar(C, nama, a, z, v=1., b=1):
    """bunyi latar resep `nama` dari a sampai z: daftar [fungsi, kuat, {opsi}] di resep-suasana.js bagian bunyi"""
    for f, kuat, *o in resep(nama).get('bunyi') or []:
        BUNYI[f](C, a, z, v * kuat, b, **(o[0] if o else {})); b += 7

if __name__ == '__main__':
    for k, r in resep().items(): print(f"{k:18s} {r['nama']:34s} {', '.join(f'{f} {v}' for f, v, *_ in r.get('bunyi') or []) or '-'}")
    print('\nbunyi:', ', '.join(sorted(BUNYI)))
