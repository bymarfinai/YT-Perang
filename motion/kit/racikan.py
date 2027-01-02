"""Racikan bunyi per KEJADIAN, dipanen 27 Des 2026 dari sfx.py episode 043–055 (dulu tertinggal di episodenya masing-masing, jadi tiap sesi membuat ulang).
Bedanya dengan suara.py (satu bunyi) dan suasana.py (bunyi latar): di sini satu fungsi = satu kejadian utuh, beberapa lapis sekaligus, ditaruh di meja campur C.
Pakai di sfx.py episode, sesudah `from suara import *`:
  from racikan import *
  bom_jatuh(C, t, v=.8, p=-.3, b=11)          # t = detik kejadiannya (bom kena, pintu jebol, peluru mental); v keras, p kiri-kanan (-1..1), b = benih, ganti supaya tidak kembar
  detak(C, a, z), pensil(C, a, z)             # yang punya a dan z berlangsung dari detik a sampai z
Angka tiap lapis disalin dari episodenya (nomor di keterangan); hanya waktu, keras, arah, dan benihnya jadi parameter. Asal 054 dan 055: branch-nya belum di main.
28 racikan yang dinilai user kurang (daftarnya motion/resep/nilai-suara.json) dibuat ulang dengan bahan.py; nama dan cara panggilnya sama.
Dengarkan dulu: halaman pratinjau dari motion/resep/pratinjau-suara.py. Cari: node katalog/katalog.cjs cari --jenis suara <kata>."""
from suara import *
from suasana import lonceng_baja, dalamair, rms
from bahan import tembus_pelat, derit_baja, derit_engsel, derit_kayu, seret, teriakan, gumam_orang, langkah_regu, _bentur, _pantul, _badan, _gesek, _butir, _ruang, _geser_baut, _ban, _keramik, _KAIN   # bahan generasi kedua (sesudah penilaian user 27 Des)

# ---------- ledakan, tembakan, peluru ----------
def bom_jatuh(C, t, v=1., p=0., b=1, besar=1.3): v *= .64; C(t - .62, siul(.60, b), .20 * v, p); C(t, ledak(b + 1, besar), v, p, .18, 'bom jatuh'); C(t, gedebuk(b + 2, 46, .28), v * .6, p); C(t + .25, gemericik(1.3, b + 3, 30), .22 * v, p)   # 048: bom atau peluru meriam jatuh: siulan, ledakan, puing berjatuhan
def peluru_datang(C, t, v=.3, p=0., b=1, d=.75): C(t - d, saring(lintas(b, d + .35, 9, 260, 150, d / (d + .35)), 200, 3400), v, p, .1, 'peluru datang')   # 043: desing peluru meriam mendekat, berhenti tepat saat kena
def tiang_air(C, t, v=.9, p=0., b=1, besar=1.5): C(t, plume(b, .55 + .22 * besar), v, p, .22, 'tiang air'); C(t, gedebuk(b + 1, 44, .22), v * .75, p); C(t + .75, saring(der(1.3, b + 2), 700, 5200, 1) * turun(1.3, .5, .2), v * .16, p)   # 043: peluru meriam meleset, tiang air naik lalu jatuh
def ciprat(C, t, v=.5, p=0., b=1): C(t, tutup(saring(der(.3, b), 700, 6000, 1) * turun(.3, .06, .001), .001, .1), v, p, .05, 'ciprat')   # 054: satu peluru masuk air
def ciprat_rentet(C, t, v=.5, p=0., b=1, n=20, jeda=.07): [ciprat(C, t + jeda * i, v, p, b + i) for i in range(n)]   # 054: deret peluru menyapu air
def meriam_tank(C, t, v=1., p=0., b=1, besar=1.4): C(t, ledak(b, besar), 1.15 * v, p, .22, 'meriam tank'); C(t, gedebuk(b + 1, 46, .28), .8 * v, p)   # 047: tembakan meriam tank atau meriam antitank
def pantul_tank(C, t, v=1., p=0., b=1, f=1.): C(t, lonceng_baja(b, f), .85 * v, p, .2, 'peluru memantul'); C(t, ledak(b + 1, .8), .8 * v, p, .15); C(t + .02, kena(b + 2, 3), .5 * v, p, .1); C(t + .05, siul(.35, b + 3, 3200, 900), .16 * v, -p, .2)   # 047: peluru mental dari baja tank: dentang, ledakan kecil, desing pantulan
def pantul_dari_dalam(C, t, v=1., p=0., b=1): C(t, saring(lonceng_baja(b, .7), None, 1500), v, p, .35, 'hantaman dari dalam')   # 047: peluru kena, didengar dari dalam tank
def senapan_jauh(C, a, z, v=.4, p=0., b=1, laju=11, jauh=2200): C(a, saring(senapan(max(.3, z - a), b, laju), None, jauh), v, p, .22, 'senapan jauh')   # 045: senapan mesin di kejauhan, teredam
def pesawat_menembak(C, a, z, v=.7, b=1): C(a, meriam(b, max(3, int((z - a) / .09)), .09), v, -.1, .12, 'meriam pesawat'); C(a, senapan(z - a, b + 1, 13), v * .8, .15, .12)   # 052: pemburu lawan menembak dari dekat, meriam dan senapan bersamaan
def tertembak(C, a, z, v=.7, b=1, n=8):  # 052: pesawat kita ditembaki, pelatnya kena bertubi-tubi
    for i in range(n): C(a + .06 + (z - a) * i / n, tembus_pelat(b * 7 + i, 2 + i % 3, .07), v * (.7 + .3 * ((i * 7) % 3) / 2), (-.4, .3, 0, .5)[i % 4], .10, '' if i else 'peluru kena')
def peluru_meletus(C, t, v=.55, b=1, n=9):  # 055: peluru di peti meletus sendiri karena api, tidak beraturan
    g = rg(b); s = 0.
    for i in range(n):
        q = .35; x = saring(der(q, b * 31 + i), 180, 7500, 1) * turun(q, .012 + .012 * g.random(), .0002) + .5 * nada(150 + 60 * g.random(), q) * turun(q, .02, .001)
        C(t + s, _ruang(norm(np.tanh(2.5 * norm(x))), b + i, .09, .4), v * (.55 + .6 * g.random()), (-.4, .3, -.1)[i % 3], .1, 'peluru meletus'); C(t + s + .004, _bentur(b * 37 + i, 420, 14, 22, .03, .8), .3 * v, (.3, -.4, .1)[i % 3], .1)
        s += (.06 if g.random() < .35 else .18 + .42 * g.random())
def kena_besar(C, t, v=1., p=0., b=1): C(t, ledak(b, 1.45), 1.30 * v, p, .2, 'kena telak'); C(t + .04, sobek(.55, b + 1), .42 * v, p, .15); C(t + .12, kena(b + 2, 9), .45 * v, p * .8 + .1, .12, 'serpihan')   # 043: peluru besar menembus kapal: ledakan, pelat sobek, serpihan
def meledak_dari_dalam(C, t, v=1., b=1): C(t, saring(ledak(b, 1.8), None, 520), 1.6 * v, 0, .25, 'ledakan di dalam'); C(t + .15, saring(lonceng_baja(b + 1, .7), None, 1700), .5 * v, 0, .3)   # 047: granat meledak di dalam tank, teredam baja
# ---------- senjata di tangan ----------
def kokang(C, t, v=.55, p=.1, b=1): C(t, _geser_baut(b, .10), .5 * v, p, .05, 'kokang'); C(t + .09, _bentur(b, 520, 14, 26, .022, .8, .35), .9 * v, p, .06); C(t + .25, _geser_baut(b + 1, .06), .5 * v, p, .05); C(t + .30, _bentur(b + 1, 380, 16, 30, .028, 1., .6), 1.1 * v, p, .06)   # 044: senapan mesin dikokang: baut ditarik, mentok, lalu menghantam maju
def klik_kosong(C, t, v=1., p=.05, b=1): C(t, _bentur(b, 900, 10, 20, .012, 1., .2), v, p, .10, 'klik kosong'); C(t + .012, _bentur(b + 2, 2100, 5, 9, .02, .6), .25 * v, p, .1); C(t + .30, _bentur(b + 1, 780, 10, 20, .012, 1., .2), .9 * v, p, .10)   # 044: pelatuk ditarik, pelurunya habis
def pita_peluru(C, t, v=.5, p=.1, b=1, n=16):  # 044: pita peluru ditarik dari peti lalu dipasang
    g = rg(b); [C(t + .085 * i + .02 * g.random(), _pantul(b * 11 + i, lambda s: _bentur(s, 1300 + 500 * g.random(), 7, 14, .013, .6), 2, .022), (.35 + .3 * g.random()) * v, p, .07, 'pita peluru') for i in range(n)]
    C(t, seret(.085 * n, b + 3, 'logam', .8), .5 * v, p, .05); C(t + .085 * n + .05, _bentur(b + 40, 420, 15, 28, .025, .9, .5), 1.1 * v, p, .06, 'pita masuk')
def selongsong(C, t, v=.22, b=1, n=8, jeda=.12):  # 044: selongsong kuningan berjatuhan dan memantul di geladak atau baja
    g = rg(b)
    for i in range(n): f = 2300 + 700 * g.random(); C(t + jeda * i + .03 * g.random(), _pantul(b * 13 + i, lambda s: _bentur(s, f, 4.5, 9, .045, .55, 0, .9), 4, .10 + .05 * g.random(), .62, .55), v * (.6 + .5 * g.random()), (-.25, .2, 0)[i % 3], .12, 'selongsong')
def selongsong_meriam(C, t, v=.30, p=.2, b=1): C(t, denting(b, (310, 740, 1300, 2200), .22), v, p, .1, 'selongsong meriam')   # 048: satu selongsong meriam besar jatuh berdentang
def isi_meriam(C, t, v=.5, p=.2, b=1): C(t, seret(.24, b, 'logam', .3) * np.linspace(.4, 1, N(.24)), 1.1 * v, p, .15, 'peluru masuk laras'); C(t + .22, _bentur(b, 170, 20, 34, .07, .5, 1.), 1.1 * v, p, .14); C(t + .46, _geser_baut(b + 2, .09), .5 * v, p, .1); C(t + .55, _bentur(b + 1, 130, 28, 40, .10, .9, 1.), 1.4 * v, p, .16, 'kunci laras menutup')   # 047: peluru didorong masuk laras, lalu kuncinya menutup
# ---------- tank, meriam, bangunan ----------
def putar_menara(C, a, z, v=.55, b=1): C(a, erang(z - a, b, 66, 1.3), v, 0, .2, 'menara berputar'); C(z - .05, gedebuk(b + 1, 72, .14), 1.4 * v, 0, .12, 'terkunci')   # 047/043: menara atau tabung berputar lalu terkunci
def menara_macet(C, a, z, v=.9, b=1): C(a, erang(z - a, b, 72, 2.0), v, 0, .2, 'menara macet'); C(a + .45, sobek(max(.3, z - a - .45), b + 1), .6 * v, .1, .15, 'cincin menara menggesek')   # 047: menara rusak dipaksa berputar, cincinnya menggesek
def dorong_meriam(C, a, z, v=.42, p=-.2, b=1): C(a, seret(z - a, b, 'tanah', .5), 1.3 * v, p, .08, 'roda meriam di tanah'); C(a + .15, derit_kayu(z - a - .15, b + 1, 26), .7 * v, p, .1, 'as roda berderit'); C(a, langkah_regu(max(2, int((z - a) / .55)), .55, b + 2, 4), .9 * v, p, .08)   # 047: beberapa orang mendorong meriam atau benda beroda berat
def tutup_tangki(C, t, v=1., p=.1, b=1): C(t - .02, ledak(b, 1.3, 0), v, p, .15, 'tutup tangki terlempar'); C(t, denting(b + 1, (420, 980, 2100), .22), .9 * v, p, .15); C(t, api(1.0, b + 2, 2.4) * turun(1.0, .35, .02), 1.3 * v, p, .1); C(t + .74, denting(b + 3, (380, 860, 1700), .12), .8 * v, .2, .12, 'tutup jatuh'); C(t + .95, denting(b + 4, (400, 900, 1800), .08), .4 * v, .2, .12)   # 044: tangki bensin meletup, tutupnya terbang lalu jatuh di baja
def tembok_runtuh(C, t, v=1., b=1):                                                                 # 051: bom kena tembok: dentuman, bata berjatuhan satu-satu, debu puing
    C(t, ledak(b, 1.9), 1.6 * v, 0, .25, 'tembok runtuh'); C(t, gedebuk(b + 1, 40, .42), 1.1 * v, 0, .2); C(t + .05, kena(b + 2, 7), .5 * v, .1)
    [C(t + .55 + .085 * i, gedebuk(b + 7 + i, 95 + 11 * (i % 7), .05), .42 * v * (1 - i / 26), (-.5, .3, 0, .5, -.2)[i % 5], .08, 'bata jatuh') for i in range(22)]; C(t + .3, saring(der(1.9, b + 32), 700, 4200, 1) * turun(1.9, .8, .2), .30 * v, 0, .15, 'debu puing')
def bata_jatuh(C, t, v=.4, b=1, n=14): [C(t + .085 * i, gedebuk(b + i, 95 + 11 * (i % 7), .05), v * (1 - i / (n * 1.2)), (-.5, .3, 0, .5, -.2)[i % 5], .08, 'bata jatuh') for i in range(n)]   # 051: bata atau batu berjatuhan
def pintu_jebol(C, t, v=1., b=1): C(t, ledak(b, 1.1), 1.15 * v, 0, .3, 'pintu jebol'); C(t, sobek(.4, b + 1), .5 * v, .2, .2); C(t + .10, denting(b + 3, (150, 340, 690, 1240), .3), .7 * v, -.3, .3); C(t + .55, denting(b + 4, (130, 300, 610), .34), .95 * v, .2, .3, 'pintu jatuh'); C(t + .55, gedebuk(b + 7, 60, .16), .8 * v, 0, .2)   # 051: pintu baja jebol, engsel sobek, daun pintu jatuh
def benturan_baja(C, t, v=1., b=1):                                                                 # 045: kapal menabrak gerbang baja: dentuman, gerbang berdentang, haluan remuk, air tersibak
    C(t, ledak(b, 1.8), 1.1 * v, 0, .22, 'benturan'); C(t, gedebuk(b + 1, 36, .55), .95 * v); C(t + .01, denting(b + 2, (92, 176, 311, 540, 870), .55), .8 * v, 0, .25, 'baja berdentang'); C(t + .04, sobek(1.0, b + 3), .62 * v, -.1, .15); C(t + .2, erang(2.3, b + 4, 58, 1.6), .42 * v, .1, .2)
    C(t + .05, plume(b + 5, 1.), .9 * v, .4, .15); C(t + .12, plume(b + 6, .9), .8 * v, -.4, .15); [C(t + .16 * i + .1, kena(b + 7 + i, 2), .5 * v, (-1) ** i * .3, .12) for i in range(8)]
def ledakan_raksasa(C, t, v=1., b=1): C(t, ledak(b, 2.6), 1.15 * v, 0, .3, 'ledakan raksasa'); C(t, gedebuk(b + 1, 30, .8), v); C(t + .06, ledak(b + 2, 1.6, .5), v, -.2, .3); C(t + .1, plume(b + 3, 1.5), v, -.3, .2); C(t + .2, plume(b + 4, 1.3), .9 * v, .3, .2); C(t + .35, sobek(.8, b + 5), .4 * v, .2, .3); C(t + 1.0, gemericik(1.8, b + 6, 40), .5 * v, 0, .2, 'puing jatuh')   # 045: gudang peledak atau dok meledak, ledakan terbesar di episode
def jeruji(C, t, v=.5, p=-.1, b=1): C(t, denting(b, (210, 480, 900), .12), v, p, .25, 'jeruji')     # 051: jeruji atau palang besi penjara beradu
def tutup_palka(C, t, v=.55, p=0., b=1): C(t - .32, derit_engsel(.3, b, 95), .4 * v, p, .2); C(t, _ruang(_bentur(b, 74, 42, 46, .20, .7, 1.), b, .25, .45, 3200), 1.5 * v, p, .2, 'palka ditutup'); C(t + .34, _bentur(b + 1, 260, 20, 30, .045, .9, .4), .6 * v, p, .22, 'pengunci palka')   # 050: pintu sekat atau palka baja ditutup lalu dikunci
def sakelar(C, t, v=.8, p=-.1, b=1): C(t, _bentur(b, 340, 18, 26, .018, 1., .5), v, p, .14, 'sakelar'); C(t + .035, _bentur(b + 1, 620, 12, 18, .014, .8), .5 * v, p, .14); C(t + .05, tutup(np.tanh(4 * sum(nada(100 * k, .5) / k ** .5 for k in range(1, 14))) * turun(.5, .13, .01), .005, .1), .06 * v, p, .1, 'dengung listrik')   # 045: sakelar besar, lampu sorot menyala
def lampu_padam(C, t, v=.4, b=1): [C(t + .10 * i + .02, denting(b + i, (1500, 3300, 5200), .02), .85 * v, (0, -.3, .3)[i], .05, 'lampu padam') for i in range(3)]; C(t, nada(np.linspace(180, 38, N(.9))) * turun(.9, .45, .005), v, 0, .1, 'dengung turun')   # 043: lampu putus satu-satu, dengung listrik turun lalu mati
# ---------- kapal dan laut ----------
def perahu(C, a, z, v=1., b=1, rpm=lambda u: 1. + 0 * u): C(a - .05, mesin(z - a + .1, b, rpm), .55 * v, 0, .06); C(a, belah(z - a, b + 1), .55 * v, .1); C(a, laut(z - a, b + 2, 1.), .45 * v)   # 054: kapal kecil berjalan: mesin, haluan membelah air, laut
def mesin_lawan(C, a, z, v=.6, b=1, p=0., f=420): d = z - a; C(a - .05, saring(mesin(d + .1, b), None, f), v, p, .1, 'mesin kapal lawan'); C(a, saring(coklat(d, b + 1, 95), 28) * .05, 1.1 * v, p, .1)   # 061: kapal besar diam di dekat, mesinnya menggeram pelan
def riak_lambung(C, a, z, v=.75, b=1, jeda=.78): [C(a + .2 + jeda * i, saring(gemericik(.5, b + i, 46), 220, 3200), v * (.7 + .3 * (i % 2)), (-.35, .3)[i % 2], .06, 'riak di lambung') for i in range(int((z - a - .3) / jeda))]   # 061: air kecil menepuk lambung kayu, malam tenang
def mesin_dari_dalam(C, a, z, v=1., b=1): C(a, saring(mesin(z - a + .1, b), None, 330), v, 0, .06)  # 045: mesin kapal didengar dari ruang dalam
def dermaga(C, a, z, v=1., b=1): C(a, laut(z - a, b, .5), .35 * v); C(a, angin(z - a, b + 1, .2), .3 * v); [C(a + .8 + 1.7 * i, camar(b + 2 + i), .12 * v, (-1) ** i * .5, .3, 'camar') for i in range(int(max(0, z - a - .8) / 1.7) + 1)]   # 054: dermaga tenang: riak, angin, camar
def torpedo_lepas(C, t, v=1., p=0., b=1, k=1.):  # 043: torpedo ditendang udara mampat dari tabung geladak
    d = 1.3 / k; u = T(d) * k; r = der(d, b); udara = saring(r, 700 * k, 6500 * k, 1) * np.exp(-u / .10) + 1.4 * saring(der(d, b + 1), 180 * k, 1100 * k) * np.exp(-u / .24) + .5 * saring(der(d, b + 2), 1200 * k, 5000 * k, 1) * np.exp(-((u - .35) / .22) ** 2) * .5
    C(t, .7 * tutup(norm(np.tanh(1.6 * norm(udara)) * np.minimum(1, u / .006) + .9 * nada((62 + 80 * np.exp(-u * 16)) * k) * np.exp(-u / .14)), .001, .15), v, p, .15, 'torpedo lepas'); C(t + .01 / k, _bentur(b + 3, 150 * k, 22, 32, .06 / k, .6, .6), .55 * v, p, .15); C(t + .03 / k, seret(.38 / k, b + 4, 'logam', .4), .5 * v, p, .1, 'badan torpedo keluar')
def torpedo_kena(C, t, v=1., b=1):                                                                  # 050: torpedo menghantam lambung: dentuman, tiang air, pelat sobek, kapal mengerang
    C(t, ledak(b, 2.0), 1.9 * v, 0, .25, 'torpedo kena'); C(t, gedebuk(b + 1, 36, .6), 1.6 * v); C(t, plume(b + 2, 1.7), 1.15 * v, .1, .2); C(t + .04, sobek(1.0, b + 3), .7 * v, .3, .15); C(t + .35, erang(1.6, b + 4, 58, 1.6), .6 * v); [C(t + .5 + .23 * i, plume(b + 6 + i, .3), .28 * v, (-1) ** i * .5, .15) for i in range(5)]
def dentuman_bawah_air(C, t, v=1., b=1): C(t, plume(b, 1.6), 1.5 * v, 0, .35, 'dentuman bawah air'); C(t, saring(ledak(b + 1, 1.9), None, 900), 1.35 * v, 0, .30); C(t, gedebuk(b + 2, 36, .5), 1.1 * v); C(t + .12, plume(b + 3, 1.), .6 * v, .3, .4)   # 046: ledakan di dalam air, didengar dari kapal selam lain
def haluan_patah(C, t, v=1., b=1):                                                                  # 043: haluan kapal putus lalu jatuh ke laut, ledakan susul-menyusul
    C(t, ledak(b, 1.9), 1.55 * v, 0, .25, 'haluan patah'); C(t + .02, plume(b + 2, 1.6), v, -.2, .25); C(t + .10, sobek(1.1, b + 3), .60 * v, -.2, .2); C(t + .35, erang(1.9, b + 4, 44, 1.8), .42 * v, 0, .25)
    [C(t + d, ledak(b + 5 + i, s), q * v, .3, .2) for i, (d, s, q) in enumerate(((.55, 1.1, .85), (.9, .8, .55), (1.7, .8, .5)))]; C(t + 1.35, plume(b + 9, 1.4), .85 * v, -.35, .25, 'haluan jatuh ke laut')
def bom_laut(C, t, v=1., p=-.2, b=1): C(t - 2.4, saring(coklat(.8, b, 320) * lambat(.8, b + 1, 14, .3, 1), 60), .62 * v, p, .1, 'tong bergulir'); C(t - 1.35, plume(b + 2, .3), .5 * v, p, .1, 'tong masuk air'); C(t, plume(b + 3, 1.8), 1.35 * v, p, .25, 'bom laut')   # 049: tong bom laut bergulir, masuk air, lalu meledak di bawah
def asdic(C, t, v=.13, p=.4, b=1): C(t, denting(b, (1420, 1480), .5), v, p, .5, 'asdic')            # 049: ping sonar pemburu kapal selam
def lonceng_selam(C, t, v=.5, p=.2, b=1, n=4): [C(t + .17 * i, denting(b + i, (1650, 2480, 3900), .16), v, p, .12, 'lonceng selam') for i in range(n)]   # 050: lonceng tanda menyelam atau bahaya, cepat
def lonceng_kapal(C, t, v=.42, p=0., b=1): C(t, denting(b, (330, 662, 1010), 1.0), v, p, .6, 'lonceng')   # 049: satu dentang lonceng, panjang; untuk penutup atau kabar duka
def peluit_kapal(C, t, v=.35, p=.1, d=1.3): C(t, nada(np.full(N(d), 88.)) * np.minimum(1, T(d) * 5) * np.minimum(1, (d - T(d)) * 4), v, p, .35, 'peluit kapal')   # 053: peluit atau klakson kapal di kejauhan
def periskop(C, t, v=.8, p=.1, b=1): C(t, belah(1.3, b), .9 * v, p, .1, 'periskop memecah air'); C(t + .22, gemericik(1.6, b + 1, 70), 1.05 * v, p, 0, 'air mengalir turun')   # 046: periskop muncul, air menetes dari lensanya
def motor_padam(C, t, v=.8, d=2.1): C(t, tutup(rms(nada(np.linspace(124, 40, N(d))) + .5 * nada(np.linspace(248, 80, N(d))), .04), .05, .3), v, 0, .1, 'motor listrik mati')   # 046: motor listrik melambat lalu mati, baterai habis
def pipa_pecah(C, a, z, v=.8, p=-.35, b=1):  # 049: pipa pecah lalu air menyembur di ruangan
    d = z - a; e = np.geomspace(1.2, .6, N(d)) * lambat(d, b + 5, 9, .75, 1); C(a - .02, _bentur(b, 210, 24, 36, .07, 1., .7), .9 * v, p, .2, 'pipa pecah')
    s = norm(saring(der(d, b + 1), 1500, 9000, 1)) + .9 * norm(saring(der(d, b + 2), 260, 900, 1) * lambat(d, b + 3, 22, .2, 1)) + .8 * norm(fftconvolve(_butir(d, b + 4, 420), saring(der(.02, b + 6), 500, 4200, 1) * turun(.02, .004, .0004))[:N(d)]); C(a, tutup(norm(s) * e, .004, .2), .42 * v, p, .14, 'semburan pipa')
def masuk_air(C, t, v=.95, p=0., b=1): C(t, plume(b, .25), v, p, .15, 'ceburan')                    # 049: orang terjun ke air
def kepala_muncul(C, t, v=1., p=0., b=1): C(t, plume(b, .7), 1.2 * v, p, .15, 'kepala menembus air'); C(t + .15, gemericik(1.0, b + 1, 60), .5 * v, p, .1)   # 049: orang muncul ke permukaan
def langkah_air(C, t, v=.55, p=-.2, b=1, n=4, jeda=.9): [C(t + jeda * i, gemericik(.6, b + i, 70), v, p, .15, 'langkah di air') for i in range(n)]   # 049: berjalan di ruangan yang tergenang
def sekat_jebol(C, t, v=1., b=1): C(t, ledak(b, 1.8), 1.5 * v, 0, .25, 'sekat jebol'); C(t, sobek(.7, b + 2), .55 * v, -.3, .25); [C(t + d, denting(b + 7 + i, (240, 560, 990, 1700), .16), .5 * v, q, .35, 'baut putus') for i, (d, q) in enumerate(((.35, .5), (.8, -.5), (1.35, .4), (1.95, -.2)))]; [C(t + d, kaca(b + 12 + i, .7), .28 * v, q, .25, 'lampu pecah') for i, (d, q) in enumerate(((1.0, .4), (1.7, -.4)))]   # 049: sekat kapal jebol, baut putus satu-satu, lampu pecah
def kantong_napas(C, t, v=.75, b=1, n=4): [(C(t + 1.05 * i, norm(saring(der(1.5, b + i), 380, 2100, 1) * (np.exp(-((T(1.5) - .35) / .20) ** 2) + .8 * np.exp(-((T(1.5) - 1.05) / .22) ** 2))), v, 0, .08, 'tiup'), C(t + 1.05 * i + .40, saring(der(.5, b + 4 + i), 300, 1500 + 500 * i, 1) * np.hanning(N(.5)), .6 * v, 0, .08, 'kantong mengembang')) for i in range(n)]   # 050: meniup kantong udara, makin kencang tiap tiupan
# ---------- pesawat ----------
def pesawat_lewat(C, t, v=.8, p=0., b=1, lama=1.6, laju=150, f=104, dekat=8): C(t - lama / 2, lintas(b, lama, dekat, laju, f), v, p, .1, 'pesawat lewat')   # 048/051: pesawat melintas dekat, dari jauh lalu menjauh
def menukik(C, a, z, v=1.25, b=1): d = z - a; C(a, radial(d, b, 80, rpm=lambda u: 1 + .9 * u ** 1.5, kasar=.9) * np.linspace(.15, 1.2, N(d)), v, 0, .15, 'menukik')   # 052: pesawat menukik, raungnya naik
def mesin_batuk(C, t, v=.28, p=.2, b=1): [C(t + d, ledak(b + i, .3), v * (1, 1, .85, .35, .35)[i], p, .1, 'mesin batuk') for i, d in enumerate((0, .55, .9, 1.4, 1.85))]   # 052: mesin pesawat meletup-letup lalu lemah
def mesin_mati(C, a, z, v=1.35, b=1, f=56): d = z - a; C(a, radial(d, b, f, rpm=lambda u: np.clip(1 - .86 * u, .14, 1)) * np.clip(np.linspace(1.3, -.05, N(d)), 0, 1.2), v, 0, .06, 'mesin mati'); [C(z - .55 + .16 * i, gedebuk(b + 2 + i, 84 - 10 * i, .06), .37 * v, 0, .1, 'baling berhenti') for i in range(3)]   # 053: mesin dimatikan, baling-baling melambat lalu berhenti
def kanopi_macet(C, t, v=.7, b=1):  # 052: kanopi pesawat ditarik paksa lalu tangannya terlepas
    for i, (s, k) in enumerate(((0, .7), (.34, .85), (.62, 1.))): C(t + s, _bentur(b + i, 260, 18, 26, .03, .5, .5), .6 * k * v, .1, .1, 'tarik'); C(t + s + .02, derit_engsel(.24, b + 10 + i, 210 + 40 * i), .9 * k * v, .1, .08, 'rel kanopi mencicit')
    C(t + .92, gedebuk(b + 6, 96, .06), 1.0 * v, 0, .1, 'terlepas'); C(t + .93, _pantul(b + 7, lambda s: _bentur(s, 330, 16, 24, .03, .6, .2), 3, .05), .6 * v, .1, .1)
def pukul_kaca(C, t, v=.75, b=1, n=5, jeda=.57): [C(t + jeda * i, gedebuk(b + i, 84, .08), v, (-.2, .2)[i % 2], .1, 'pukul kanopi') for i in range(n)]   # 052: tangan memukul kaca kanopi berulang
def oli_menyembur(C, t, v=1., p=0., b=1): C(t, saring(angin(1.1, b, 1.), 900) * np.interp(T(1.1), [0, .06, .5, 1.1], [0, 1, .5, 0]), v, p, .1, 'oli menyembur')   # 052: oli panas menyembur ke kaca
def palka_bom(C, t, v=.7, b=1):  # 051: pintu palka bom terbuka, terkunci, angin masuk
    d = .9; u = T(d) / d; f = 118 * np.minimum(1, u * 5) ** .6 * (1 + .01 * lambat(d, b, 30, -1, 1)); m = sum(nada(f * k, fase=k) / k ** .7 for k in (1, 2, 3, 5, 8, 11, 16)) + .8 * saring(der(d, b), 600, 3600, 1) * (.5 + .5 * np.cos(TAU * np.cumsum(f * .25) / SR))
    C(t - .05, _bentur(b + 2, 300, 16, 26, .03, .8, .4), .8 * v, 0, .08); C(t, tutup(norm(saring(m, 150, 4200, 1)), .03, .04), .35 * v, 0, .06, 'motor palka'); C(t + .1, derit_baja(.75, b + 4, 48, .5), .5 * v, 0, .06); C(t + .87, _bentur(b + 1, 110, 26, 38, .08, .8, 1.), 1.2 * v, 0, .12, 'palka terkunci'); C(t + .6, angin(1.9, b + 3, .6) * np.minimum(1, T(1.9) / .5), 1.3 * v, 0, .05, 'angin masuk')
def mendarat_darurat(C, t, v=1., b=1):  # 055: pesawat rusak menyentuh landasan, ban berdecit, badan bergesek
    C(t, gedebuk(b, 50, .16), .9 * v, 0, .12, 'roda menyentuh'); C(t + .01, _ban(.32, b + 1), .55 * v, -.15, .1, 'ban'); C(t + .42, gedebuk(b + 5, 58, .14), .8 * v, 0, .12, 'badan jatuh'); d = 2.2; C(t + .44, seret(d, b + 2, 'logam', 1.) * np.linspace(1, .3, N(d)), 1.2 * v, 0, .1, 'gesek landasan'); C(t + .5, derit_baja(1.7, b + 3, 85, .3), .5 * v, .1, .1)
    g = rg(b); [C(t + .44 + 1.8 * g.random(), _bentur(b * 17 + i, 240 + 300 * g.random(), 18, 24, .035, .8, .3), .5 * v * g.random(), g.random() - .5, .1) for i in range(14)]
def pesawat_patah(C, t, v=1., b=1): C(t, sobek(1.1, b), .9 * v, 0, .15, 'badan patah'); C(t, ledak(b + 1, 1.1, .2), .9 * v, 0, .2); C(t + .05, gedebuk(b + 2, 40, .4), v); C(t + .2, kaca(b + 3, .8), .5 * v, .2); C(t + .6, erang(2.0, b + 4, 70, 1.0), .4 * v, -.2)   # 055: badan pesawat patah dua di landasan
def heli_jatuh(C, t, v=1., b=1): C(t, plume(b, 1.6), 1.55 * v, 0, .2, 'helikopter hantam laut'); C(t, gedebuk(b + 1, 40, .4), 1.25 * v); C(t + .03, sobek(.6, b + 2), .5 * v, .2, .2); C(t + .05, kaca(b + 3, 1.1), .5 * v, -.2, .2); C(t + .5, gemericik(1.6, b + 4, 60), .7 * v)   # 053: helikopter dibuang ke laut, menghantam air
def roda_pantul(C, t, v=1., b=1):  # 053: roda pesawat menghantam geladak, ban berdecit, lalu memantul sekali
    for s, k in ((0, 1.), (.62, .45)): C(t + s, gedebuk(b + int(s * 9), 46, .17), 1.3 * k * v, 0, .14, 'roda menghantam dek'); C(t + s + .008, _ban(.26 if k == 1 else .16, b + 2 + int(s * 9)), .6 * k * v, .1, .12, 'ban'); C(t + s + .015, _pantul(b + 3 + int(s * 9), lambda q: _bentur(q, 210, 20, 30, .045, .7, .4), 4, .045), .55 * k * v, -.1, .12, 'kaki roda berderak'); C(t + s + .03, saring(der(.3, b + 4), 900, 5000, 1) * turun(.3, .07, .02), .08 * k * v)
def parasut(C, t, v=.5, p=-.4, b=1):  # 055: kain parasut keluar berkibar, mengembang dengan hentakan, lalu talinya menegang
    d = .55; e = np.abs(np.sin(PI_ * np.cumsum(np.linspace(34, 15, N(d))) / SR)) ** 2.5 * np.linspace(.25, 1, N(d)); C(t - .38, tutup(norm(saring(der(d, b), 350, 5000, 1) * e), .05, .02), .5 * v, p, .06, 'kain berkibar')
    q = .7; C(t + .12, norm(1.2 * saring(der(q, b + 1), 90, 520) * turun(q, .10, .006) + .6 * saring(der(q, b + 2), 500, 3600, 1) * turun(q, .035, .003)), 1.3 * v, p, .14, 'parasut mengembang'); C(t + .15, _pantul(b + 4, lambda s: _KAIN(s), 4, .07, .9, .7), .5 * v, p, .1); C(t + .2, saring(der(1.2, b + 3), 260, 1500, 1) * lambat(1.2, b + 5, 13, .1, 1) ** 2 * turun(1.2, .5, .1), .16 * v, p, .1)
def suar_menyala(C, t, v=1., p=0., b=1, lama=1.2): C.redam(t - .10, .10, .15); C(t, api_sambar(b, .8), 1.2 * v, p, .3, 'SUAR MENYALA'); C(t, gedebuk(b + 1, 44, .4), 1.1 * v, p, .25); C(t + .05, desis(lama, b + 2), .5 * v, p + .1, .2)   # 058: suar parasut menyala di atas laut: hening sekejap, sambaran, dentum, lalu mendesis
# ---------- orang dan benda kecil ----------
def detak(C, a, z, v=.12, v1=None, dt=.5): n = int((z - a) / dt); v1 = v if v1 is None else v1; [C(a + i * dt, denting(700 + i % 2, ((2600, 4300), (2200, 3700))[i % 2], .014), v + (v1 - v) * i / max(1, n), .15, .05, 'detik') for i in range(n)]   # 051: jam berdetak; bisa makin keras untuk hitung mundur
def pensil(C, a, z, v=.3, b=1, f=9):  # 051: pensil menggores kertas atau peta, goresan demi goresan; f = goresan per 2 detik
    d = z - a; g = rg(b); x = np.zeros(N(d)); t = .02; meja = _badan(b, 170, 12, 16, .010, .3, .3)
    while t < d - .1:
        L = min((.10 + .22 * g.random()) * 9 / f, d - t - .02); n = N(L); u = np.linspace(0, 1, n); e = np.sin(PI_ * u ** .8) ** .6 * (.7 + .3 * g.random()); q = _butir(L, int(g.integers(1e6)), 7000, e); s = norm(saring(q, 1300 + 500 * g.random(), 6500, 1) + .30 * fftconvolve(q, meja)[:n]) * e; i = N(t); x[i:i + n] += s[:len(x) - i] * (.6 + .4 * g.random()); t += L + (.03 + .07 * g.random()) * 9 / f + (.22 if g.random() < .15 else 0)
    C(a, x, 1.8 * v, .1, .03, 'pensil')
def kapur(C, t, v=.22, b=1, n=4): [C(t + .44 * i + .16 * j, saring(der(.14, b + 2 * i + j), 1800, 5200, 1) * turun(.14, .1, .01), v, -.1, .06, 'kapur mencoret') for i in range(n) for j in (0, 1)]   # 052: kapur mencoret papan tulis
def halaman(C, t, v=.34, p=0., b=1):  # 049: halaman buku dibalik: diangkat, menyapu udara, lalu jatuh
    d = .62; u = T(d) / d; e = np.exp(-((u - .12) / .07) ** 2) * .6 + np.exp(-((u - .48) / .19) ** 2); r = saring(_butir(d, b, 1500, np.clip(e, 0, 1)), 900, 8500, 1); s = saring(der(d, b + 1), 500, 3000, 1) * np.exp(-((u - .5) / .16) ** 2)
    C(t, tutup(norm(norm(r) + .45 * norm(s)), .01, .04), 1.1 * v, p, .06, 'halaman'); C(t + .50, norm(saring(der(.1, b + 2), 180, 2600, 1) * turun(.1, .014, .002)), .6 * v, p, .08)
def cangkir(C, t, v=.3, p=-.2, b=1): C(t, _gesek(.32, b, _badan(b, 900, 7, 14, .010, .4), 1800, np.sin(np.linspace(0, PI_, N(.32)))), .5 * v, p, .06, 'cangkir digeser'); C(t + .5, _keramik(b + 2), 1.2 * v, p, .10, 'cangkir'); C(t + .84, _keramik(b + 3, 1.13), .8 * v, -p, .10); C(t + .93, _keramik(b + 4, 1.09), .3 * v, -p, .10)   # 049: cangkir digeser lalu beradu
def laci(C, t, v=.7, p=.15, b=1): d = .5; C(t, seret(d, b, 'logam', .5) * np.linspace(.5, 1, N(d)), 1.0 * v, p, .1, 'laci digeser'); C(t + .5, _ruang(_bentur(b + 1, 150, 24, 36, .05, .7, .8), b, .08, .4), 1.1 * v, p, .12, 'laci mentok'); C(t + .53, _pantul(b + 5, lambda s: _bentur(s, 700, 9, 14, .02, .5), 4, .06, .7), .35 * v, p, .1, 'isi laci bergeser')   # 049: laci besi ditarik sampai mentok
def roda_katup(C, t, v=.36, p=-.35, b=1, n=3): [(C(t + .62 * i, derit_engsel(.46, b + i, 120 + 25 * (i % 2)), .8 * v, p, .14, 'roda katup'), C(t + .62 * i, seret(.5, b + 20 + i, 'logam', .1), .35 * v, p, .12)) for i in range(n)]   # 049: roda katup diputar, berderit tiap putaran
def tetes(C, t, v=.3, b=1, n=6, jeda=.62): [C(t + jeda * i, denting(b + i, (1500, 2700), .025), v, .4, .2, 'tetes') for i in range(n)]   # 050: air menetes di ruang besi
def ketuk_kaca(C, t, v=.42, p=.1, b=1, n=4): [C(t + .3 * i, denting(b + i, (1500, 2700, 4100), .018), v, p, .05, 'ketuk kaca') for i in range(n)]   # 053: jari mengetuk kaca jarum bensin
def radio(C, a, z, v=.34, b=1): d = z - a; C(a, tutup(saring(der(d, b), 500, 4200, 1) * lambat(d, b + 1, 9, .35, 1), .03, .06), v, 0, .05, 'desis radio'); C(a + .3, corong(min(1.0, d - .3), b + 5), .6 * v, 0, .05, 'suara operator')   # 053: radio berdesis lalu suara operator tanpa kata
def kabel_seret(C, t, v=.55, p=.3, b=1): g = rg(b); C(t, seret(1.3, b, 'logam', .9), .8 * v, p, .1, 'kabel diseret'); [C(t + 1.2 * i / 22 + .03 * g.random(), _bentur(b * 19 + i, 480 + 700 * g.random(), 12, 18, .022, .7), .28 * v * g.random(), p, .1) for i in range(22)]   # 053: kabel baja atau rantai diseret di geladak
def seret_besi(C, a, z, v=.62, b=1): d = z - a; C(a, seret(d, b, 'logam', .4), 1.3 * v, 0, .12, 'besi diseret'); C(a + .1, derit_baja(d - .1, b + 2, 40), .9 * v, 0, .12); C(a, teriakan(d, b + 1, max(3, int(d * 1.4))), .45 * v, 0, .10, 'aba-aba')   # 053: banyak orang mendorong benda besi berat sambil berteriak
def geser_kayu(C, t, v=.5, b=1): [C(t + .10 * i, seret(1.4 - .06 * i, b + i, 'kayu', .7) * .7 * np.linspace(1, .5, N(1.4 - .06 * i)), .55 * v, (-.3, .3)[i % 2], .05, 'balok bergeser') for i in range(6)]; [C(t + 1.55 + .08 * i, _bentur(b + 10 + i, 330 + 60 * (i % 3), 9, 16, .012, .4, .35, .4), .9 * v, (-.2, .2)[i % 2], .06, 'balok berhenti') for i in range(6)]   # 044: deret balok kayu didorong di peta lalu berhenti
def kayu_derit(C, t, v=.7, p=0., b=1): C(t, derit_kayu(1.1, b, 38), 1.1 * v, p, .1, 'kayu berderit'); C(t + 1.25, derit_kayu(.5, b + 1, 62), .6 * v, p, .1)   # 054: papan kapal atau roda kemudi kayu berderit
def peluit(C, t, v=.10, p=.3): C(t, tutup(nada(2350 + 90 * np.sin(TAU * 34 * T(.5))), .02, .1), v, p, .3, 'peluit')   # 051: peluit penjaga atau perwira
def teriak(C, t, v=.28, p=0., b=1, d=1.8): C(t, teriakan(d, b, 4), .85 * v, p, .12, 'orang berteriak')   # 051: beberapa orang berteriak, katanya tidak jelas
def gumam(C, a, z, v=.22, b=1): C(a, gumam_orang(z - a, b), v, 0, .12, 'gumam')   # 054: kerumunan bergumam rendah
def burung(C, t, v=.12, p=.3, b=1, n=4):                                                            # 052: kicau burung pendek, tanda aman kembali
    for i in range(n): t0 = T(.16); C(t + .2 * i, tutup(nada(3300 + 900 * np.sin(TAU * (7 + (b + i) % 4) * t0), .16), .01, .06), v, p, .3, 'burung')
def jangkrik(C, a, z, v=.045, p=.3): d = z - a; C(a, tutup(sum(nada(f, d) * (np.sin(TAU * r * T(d) + r) > .2) for f, r in ((4150, 13), (4420, 11.3))) * .5, .1, .1), v, p, .2, 'jangkrik')   # 047: jangkrik malam
def merayap(C, a, z, v=.22, p=.2, b=1): C(a, tutup(saring(der(z - a, b), 900, 4200, 1) * lambat(z - a, b + 1, 3, 0, 1) ** 2, .1, .1), v, p, .05, 'merayap di rumput')   # 047: orang merayap di rumput
# ---------- puncak gerak lambat ----------
def waktu_melambat(C, t, v=1.1, b=1): C(t, gedebuk(b, 34, .7), v, 0, .4, 'waktu melambat'); C(t - .05, saring(der(.5, b + 1), 60, 900) * turun(.5, .3, .02), .45 * v, 0, .2)   # 047/044: tanda masuk gerak lambat
def jantung_lambat(C, a, z, v=.66, b=1): [C(a + .22 + .62 * i, jantung(b), v + .06 * i, 0, .08, 'jantung') for i in range(max(1, int((z - a - .3) / .62)))]   # 042–053: detak jantung selama gerak lambat, makin keras
def dentuman_puncak(C, t, v=1., b=1): C.redam(t - .16, .15, .15); C(t, ledak(b, 1.8), 1.5 * v, 0, .25, 'DENTUMAN'); C(t, gedebuk(b + 1, 36, .5), 1.1 * v)   # 042–050: waktu kembali normal: sunyi sekejap lalu dentuman

# ---------- 056 kapal pulau (29 Des 2026, belum dinilai user) ----------
def desir_daun(C, a, z, v=.4, b=1, hz=2.2): C(a, tutup(saring(der(z - a, b), 1800, 7200, 1) * lambat(z - a, b + 1, hz, .15, 1) ** 1.6, .06, .15), v, (b % 5 - 2) * .15, .04, 'desir daun')   # 056: daun lebat berdesir kena angin, alas adegan
def gesek_daun(C, t, d=.5, v=.6, p=0., b=1): C(t, tutup(saring(der(d, b), 1200, 6500, 1) * np.sin(np.linspace(0, PI_, N(d))) ** .7, .01, .05), v, p, .05, 'daun digesek')   # 056: badan atau kamera menembus daun
def tebasan(C, t, v=.95, p=0., b=1): C(t, gedebuk(b, 190, .045), v, p, .10, 'tebasan'); C(t, derit_kayu(.16, b + 1, 90), .5 * v, p, .1); C(t + .004, saring(der(.05, b + 2), 900, 5200, 1) * turun(.05, .014), .8 * v, p, .08)   # 056: parang atau kapak menghantam batang kayu
def pohon_rebah(C, t, v=1., b=1, lama=1.32): C(t - .1, derit_kayu(.9, b, 34), 1.2 * v, 0, .15, 'batang retak'); C(t + .1, sobek(.5, b + 1), .6 * v, 0, .15); C(t + lama - .97, tutup(saring(der(.98, b + 2), 500, 5200, 1) * np.linspace(0, 1, N(.98)) ** 2, .02, .02), v, 0, .1, 'rebah'); C(t + lama, gedebuk(b + 3, 42, .38), 1.55 * v, 0, .2, 'pohon menghantam tanah'); C(t + lama, ledak(b + 4, .5), .5 * v, 0, .15); gesek_daun(C, t + lama - .02, .7, 1.1 * v, 0, b + 5)   # 056: pohon retak, rebah selama `lama` detik, lalu menghantam pasir
def sapuan_kuas(C, a, z, v=.48, b=1, jeda=.41): [C(a + .06 + jeda * i, tutup(saring(der(.30, b + i), 700, 4200, 1) * np.sin(np.linspace(0, PI_, N(.30))), .02, .05), v, (-.3, .1, .35)[i % 3], .08, 'kuas') for i in range(int((z - a) / jeda))]   # 056: kuas cat menyapu pelat atau dinding, beberapa orang bergantian

RACIKAN = {k: v for k, v in globals().items() if callable(v) and getattr(v, '__module__', '') == __name__}
if __name__ == '__main__': print(len(RACIKAN), 'racikan:', ', '.join(sorted(RACIKAN)))

def api_sambar(b=1, d=.7): return norm(coklat(d, b, 700) * np.sin(PI_ * np.linspace(0, 1, N(d)) ** .6) ** 2)   # 055: api menyambar atau membesar tiba-tiba (gelombang, dipanggil lewat C)
def semprot_pemadam(d, b=1): return tutup(norm(saring(der(d, b), 900, 9000, 1) + .7 * coklat(d, b + 1, 420) * lambat(d, b + 2, 16, .5, 1)), .03, .05)   # 055: serbuk tabung pemadam bertekanan (gelombang)
def semprot_habis(d=.3, b=1): return norm(saring(der(d, b), 700, 5200, 1) * (np.sin(2 * PI_ * np.cumsum(np.linspace(17, 6, N(d))) / SR) > .1) * np.linspace(1, .05, N(d)) ** 1.4)   # 055: semprotan tersendat lalu habis (gelombang)
def tabung_jatuh(C, t, v=.9, p=0., b=1, guling=.32):  # 055: tabung besi kosong jatuh ke lantai papan lalu menggelinding
    C(t, gedebuk(b, 96, .12), v, p, .12, 'tabung jatuh'); C(t, denting(b + 1, (330, 830, 1720, 2900), .16), v, p, .16); C(t + guling, denting(b + 2, (350, 870, 1800), .10), .66 * v, p + .1, .12, 'menggelinding'); d = guling + .13; C(t + .12, saring(der(d, b + 3), 250, 1500, 1) * np.sin(2 * PI_ * 9 * np.arange(N(d)) / SR) ** 2, .44 * v, p)
def tepuk_api(C, t, v=.95, p=0., b=1):  # 055: telapak tangan memukul api: tepukan tumpul, udara tersapu, desis pendek
    C(t, gedebuk(b, 88, .09), v, p, .08, 'telapak memukul api'); C(t, saring(der(.12, b + 8), 500, 3800, 1) * turun(.12, .03), .63 * v, p); C(t + .03, desis(.24, b + 18), .23 * v)
def sikat(C, t, v=.30, p=-.1, b=1): C(t, saring(der(.26, b), 900, 5200, 1) * np.sin(PI_ * np.linspace(0, 1, N(.26))) ** 2, v, p, .1, 'menyikat')   # 055: satu sapuan sikat di piring atau baki logam
def sekop_salju(C, t, v=.9, b=1, p=0.): C(t, seret(.26, b, 'tanah', .8) * np.sin(np.linspace(0, PI_, N(.26))), v, p, .05, 'sekop masuk salju'); C(t + .06, denting(b + 1, (820, 1900), .03), .18 * v, p); C(t + .55, tutup(saring(der(.32, b + 2), 500, 4200, 1) * turun(.32, .09, .01), .01, .1), .8 * v, p, .05, 'salju jatuh')   # 057: satu sekop salju: daun masuk, lalu saljunya jatuh setengah detik kemudian
def sendok_piring(C, t, v=.34, b=1, p=0.): C(t, denting(b, (2100, 3700, 5300), .035), v, p, .08, 'sendok kena piring')   # 057: sendok menyentuh piring, untuk ruang makan
def helm_kena(C, t, v=1., b=1, p=0.):  # 057: sekop diayun lalu menghantam helm, helmnya jatuh dan memantul tiga kali di salju
    C(t - .24, tutup(saring(der(.24, b), 300, 2600, 1) * np.linspace(0, 1, N(.24)) ** 2, .01, .01), .8 * v, p - .2, .04, 'sekop diayun'); C(t, denting(b + 1, (420, 910, 1650, 2800), .32), .95 * v, p, .25, 'KENA HELM'); C(t, gedebuk(b + 2, 74, .14), 1.35 * v, p, .12)
    [C(t + d, denting(b + 3 + i, (520, 1240, 2300), .10), k * v, p + .2, .12, 'helm memantul') for i, (d, k) in enumerate(((.42, .55), (.70, .34), (.90, .2)))]; C(t + .42, seret(.45, b + 7, 'tanah', .6), .45 * v, p + .2)
def roket_naik(C, a, z, v=1., b=1): d = z - a; C(a, ledak(b, 2.0), 1.35 * v, 0, .3, 'ROKET MENYALA'); C(a, tutup((coklat(d, b + 1, 420) * .30 + .55 * saring(der(d, b + 2), 90, 2400, 1) * lambat(d, b + 3, 18, .55, 1)) * np.interp(T(d), [0, .4, 2.0, max(2.1, d)], [.7, 1, .8, .30]), .02, .3), .85 * v, 0, .1, 'semburan roket'); C(a, coklat(d, b + 4, 70) * np.linspace(.4, .12, N(d)), .9 * v)   # 057: roket besar menyala lalu naik menjauh
# ---------- 059 Cabanatuan (29 Des 2026, belum dinilai user) ----------
def tembakan(C, t, v=1., p=0., b=1, jauh=0.): y = ledak(b, .32, jauh)[:N(.9)]; C(t, tutup(y * turun(len(y) / SR, .11), .0005, .1), v, p, .30, 'tembakan'); C(t, saring(der(.05, b + 1), 1400, 8000, 1) * turun(.05, .010), .9 * v, p, .22)   # 059: satu tembakan senapan di tempat terbuka, letupan tajam lalu gema
def baku_tembak(C, a, z, v=1., b=1):  # 059: seluruh barisan menembak bersamaan, senapan tunggal tidak beraturan ditambah dua senapan mesin
    g = np.random.default_rng(b); t = a; i = 0
    while t < z: tembakan(C, t, v * float(g.uniform(.45, 1.05)), float(g.uniform(-.8, .8)), b + 2 * i, float(g.uniform(0, .45))); t += float(g.uniform(.035, .115)); i += 1
    C(a + .1, senapan(max(.3, z - a - .1), b + 300, 9.5, 1.), .80 * v, -.4, .15, 'senapan mesin'); C(a + .3, senapan(max(.3, z - a - .3), b + 301, 11.5, .8), .55 * v, .5, .15)
def pintu_didobrak(C, t, v=1., b=1): C(t, gedebuk(b, 88, .10), v, 0, .2, 'pintu didobrak'); C(t + .01, derit_engsel(.5, b + 1, 210), .6 * v, 0, .15)   # 059: pintu kayu atau bambu didobrak dari luar, engselnya mencicit
def menara_angin(C, a, z, v=.75, b=1):  # 059: di atas menara kayu, angin dan tiang yang berderit pelan
    C(a, angin(z - a, b, .8), v, 0, .08, 'angin menara'); [C(a + .3 + 2. * i, derit_kayu(.7, b + 1 + i, 34 + 6 * (i % 2)), .85 * v, (-.2, .2)[i % 2], .2, 'menara berderit') for i in range(max(1, int((z - a) / 2.)))]
def besi_jatuh(C, t, v=1., p=0., b=1, f=46): C(t, gedebuk(b, f, .24), v, p, .12, 'besi berat jatuh'); C(t, denting(b + 1, (168, 427, 826, 1393, 2310), .42), .42 * v, p, .3)   # 064: benda besi berat menghantam geladak baja, geladaknya berdengung
def bom_berdenting(C, t, v=1., p=.05, b=1): C.redam(t - .22, .22, .12); C(t, denting(b, (196, 392, 587, 1175, 1760), .75), 1.15 * v, p, .45, 'bom berdenting'); C(t, gedebuk(b + 1, 48, .3), .8 * v, 0, .3); C(t + .02, denting(b + 2, (988, 1480), .5), .35 * v, .2, .4)   # 064: pegas di dalam bom berdenting sesudah senyap

# ---------- 063 jet tempur (31 Des 2026, belum dinilai user) ----------
def jet(d, b=1, f=1650., rpm=lambda u: 1. + 0 * u, lengking=.3):  # 063: mesin jet: gemuruh semburan + lengking turbin; rpm(u) pengali nada dan tenaga
    u = T(d) / d; r = np.clip(rpm(u) + 0 * u, .02, 2); fase = 2 * PI_ * np.cumsum(f * r) / SR; w = sum(np.sin(fase * k + k) / k for k in (1, 1.337, 2.02)) * lambat(d, b + 3, 7, .7, 1)
    x = coklat(d, b, 240) * .55 + norm(saring(der(d, b + 1), 220, 2600, 1)) * lambat(d, b + 2, 22, .6, 1) * .9 + norm(np.tanh(4 * saring(der(d, b + 4), 60, 420))) * lambat(d, b + 5, 30, .2, 1) * .5
    return tutup(np.tanh(.8 * x) * r ** 1.4 * .5 + lengking * .22 * w * r, .05, .08)
def kokpit_jet(C, a, z, v=1., b=1, rpm=lambda u: 1. + 0 * u):  # 063: di dalam kokpit jet: gemuruh teredam, udara masker, panel bergetar
    d = z - a; C(a - .04, saring(jet(d + .12, b, 1250., rpm, .16), None, 900), .8 * v, 0, .04, 'kokpit jet'); C(a, saring(der(d, b + 8), 1200, 5200, 1) * lambat(d, b + 9, 3, .4, 1), .07 * v, 0, .03); C(a, saring(der(d, b + 10), 1500, 5000, 1) * lambat(d, b + 11, 38, 0, 1) ** 5, .22 * v, .3)
def turbin_mati(C, t, v=1., b=1, d=1.9):  # 063: mesin jet dimatikan: gemuruhnya hilang dulu, lengkingnya turun pelan sampai diam
    C(t, jet(d, b, 1500., lambda u: np.maximum(.03, (1 - u) ** 1.7), .75), v, 0, .12, 'turbin mati'); C(t + .1, gedebuk(b + 1, 48, .3), .7 * v, 0, .2)
def besi_ke_kaca(C, t, v=1., p=0., b=1, pecah=.6):  # 063: ujung besi berat mendarat di kaca depan: ketukan tumpul, kaca retak, besi bergeser
    C(t, _bentur(b, 210, 20, 30, .05, 1., .9), 1.1 * v, p, .1, 'besi ke kaca'); C(t, gedebuk(b + 1, 74, .10), v, p, .08); C(t + .01, kaca(b + 2, .6), pecah * v, p, .1); C(t + .08, derit_baja(.5, b + 3, 62, .4), .55 * v, p, .1)

def langkah_salju(C, a, z, v=.9, b=1, laju=.5, p=0.):      # 066: satu orang melangkah di salju, remukan pendek tiap tapak
    t, i = a, 0
    while t < z: C(t, tutup(saring(der(.17, b + i), 500, 5200, 1) * turun(.17, .05, .02), .012, .05), v, p + (-.12, .12)[i % 2], .03); C(t, gedebuk(b + 60 + i, 82, .05), .55 * v, p, .03); t += laju * (1 + .06 * np.sin(i * 2.1)); i += 1
def senapan_berat(C, a, z, v=1., b=1, p=0.): C(a, senapan(z - a, b, 9., 1.25), v, p, .20, 'senapan mesin berat'); C(a, saring(senapan(z - a, b + 1, 9., 1.4), None, 260), .55 * v, p, .1); selongsong(C, a + .25, .20 * v, b + 2, int((z - a) * 6), .16)   # 066: senapan mesin berat dari sebelah penembaknya, dentum rendah dan selongsong jatuh
def peluru_salju(C, t, v=.7, p=0., b=1): C(t, tutup(saring(der(.32, b), 300, 4200, 1) * turun(.32, .07, .003), .001, .1), v, p, .10); C(t, gedebuk(b + 1, 70, .07), .7 * v, p, .08)   # 066: satu peluru menghantam salju
def salvo_penjelajah(C, t, v=1., p=0., b=1): meriam_tank(C, t, v, p, b, 1.7); C(t + .05, gedebuk(b + 5, 36, .5), .8 * v, p, .2); C(t + .1, saring(ledak(b + 6, 1.8, .4), None, 700), .5 * v, p, .35)   # 060: tiga laras penjelajah berat menembak bersamaan, dada bergetar
def oper_peluru(C, t, v=.5, p=0., b=1): C(t, denting(b, (260, 640, 1200), .12), .84 * v, p, .2, 'peluru dioper'); C(t, gedebuk(b + 2, 96, .07), 1.2 * v, p, .1)   # 060: peluru meriam berat berpindah tangan
def pistol_suar(C, t, d=1.7, v=1., b=1): C(t, ledak(b, .55), v, 0, .25, 'PISTOL SUAR'); C(t + .02, api_sambar(b + 1, .6), .7 * v, 0, .25); C(t + .05, siul(d, b + 2, 520, 1250) * np.linspace(1, .25, N(d)), .30 * v, .1, .3, 'suar naik')   # 060: pistol suar meletus lalu suarnya mendesing naik d detik
# ---------- 068 Saburo Sakai (31 Des 2026, belum dinilai user) ----------
def kaca_melayang(C, t, v=1., b=1): C(t, kaca(b, 1.8), 1.6 * v, 0, .35, 'KACA PECAH'); C(t, ledak(b + 1, 1.1), 1.2 * v, 0, .3); C(t, gedebuk(b + 2, 40, .5), 1.2 * v, 0, .3); [C(t + .28 + .13 * i, denting(b + 3 + i, (1700 + 230 * (i * 5 % 7), 3900 + 310 * (i * 3 % 5)), .16), .34 * v, (-.5, .4, -.1, .6, .1)[i % 5], .4, 'serpihan melayang') for i in range(9)]   # 068: kaca kokpit pecah kena peluru waktu gerak lambat, serpihannya berdenting melayang
def lewat_atas_air(C, t, v=1., b=1): C(t - .05, lintas(b, 1.9, 5, 95, 92, .54), 1.35 * v, .1, .1, 'LEWAT DI ATAS KEPALA'); C(t + .75, plume(b + 1, .7), .85 * v, .1, .2, 'air tersibak')   # 068: pesawat berbaling-baling lewat tepat di atas kepala, rendah di atas laut, airnya tersibak
# ---------- 069 Jadotville (1 Jan 2027, belum dinilai user) ----------
def mortir_jatuh(C, t, v=1., p=0., b=1, besar=1.5): C(t - .34, siul(.34, b, 1900, 900), .28 * v, p, .1); C(t, ledak(b + 1, besar), 1.5 * v, p, .25, 'mortir jatuh'); C(t, gedebuk(b + 2, 42, .32), v, p, .2); C(t + .25, gemericik(1.1, b + 3, 26), .55 * v, p, .1, 'tanah berjatuhan')   # 069: siulan pendek, ledakan, lalu tanah berjatuhan
def peluru_beradu(C, t, v=.3, p=0., b=1, n=1, jeda=.075): [C(t + jeda * i, denting(b + i, (1400 + 90 * (i % 5), 2300 + 70 * (i % 3), 3500), .10), v * (1 - .035 * min(i, 20)), p + (-.3, .3)[i % 2] * (n > 1), .08, 'peluru beradu') for i in range(n)]   # 069: tangan mengaduk peluru di peti; n=1 satu butir jatuh
def truk_langsam(C, a, z, v=.5, p=0., b=1): C(a, saring(der(z - a, b), 60, 260, 1) * (1 + .3 * np.sin(np.arange(N(z - a)) / SR * 2 * np.pi * 11)), v, p, .05, 'mesin truk langsam')   # 069: truk berhenti dengan mesin menyala
def terjun_parit(C, t, v=1., p=0., b=1): C(t - .5, saring(der(.5, b), 250, 2500, 1) * np.linspace(.2, 1, N(.5)) ** 2, .8 * v, p, .05, 'melompat'); C(t, gedebuk(b + 1, 52, .22), 1.5 * v, p, .15, 'mendarat di papan'); C(t + .03, derit_kayu(.4, b + 2, 40), .6 * v, p, .1)   # 069: melompat masuk parit berlantai papan
def kapstan(C, a, z, v=1., b=1):  # 070: beberapa orang mendorong batang kapstan, gerigi berdetak, rantai jangkar terseret
    L = z - a; C(a, derit_kayu(L, b, 38), v, 0, .12, 'batang kapstan'); C(a + .05, langkah_regu(max(2, int(L / .28)), .28, b + 1, 8), v, 0, .08); C(a + .15, seret(L * .8, b + 2, 'logam', .7), .55 * v, .3, .12, 'rantai jangkar')
    [C(a + .2 + .21 * i, denting(b + 3 + i, (520, 1240, 1990), .09), .55 * v, .2, .12, 'gerigi') for i in range(int((L - .2) / .21))]
def remas_kertas(C, t, v=1., p=0., b=1): C(t, kertas(b, .55), 1.3 * v, p, .04, 'kertas diremas'); C(t + .15, kertas(b + 1, .45), 1.1 * v, p, .04)   # 070
def gelas_beradu(C, t, v=1., p=0., b=1): C(t, denting(b, (2350, 3900, 5200, 7100), .45), .85 * v, p, .2, 'gelas beradu'); C(t + .03, denting(b + 1, (2600, 4300, 6100), .4), .5 * v, p, .2)   # 070

def tabrakan_pesawat(C, t, v=1., b=30):  # 065: dua pesawat bertabrakan: suara lain disunyikan sesaat, hantaman berlapis, pelat sobek, kaca pecah
    C.redam(t - .16, .16, .35); C(t - .12, saring(der(.14, b), 300, 3000, 1) * np.linspace(0, 1, N(.14)) ** 2, .25 * v); C(t, ledak(b + 1, 1.35), 1.0 * v, 0, .22, 'tabrakan'); C(t, gedebuk(b + 2, 38, .38), .85 * v, 0, .1)
    C(t + .03, sobek(.8, b + 3), .55 * v, .3, .18, 'pelat sobek'); C(t + .05, kaca(b + 4, 1.2), .42 * v, -.3, .15, 'kaca pecah'); C(t + .10, tembus_pelat(b + 5, 9, .05), .42 * v, .2, .12)
def desing(C, t, v=.42, p=0., b=1): C(t, saring(lintas(b, .5, 5, 300, 170, .4), 300, 5200), v, p, .1, 'peluru lewat')   # 062: satu peluru mendesing lewat dekat telinga
def besi(C, t, v=.6, p=0., b=1): C(t, tembus_pelat(b, 1), v, p, .12, 'kena besi'); C(t, denting(b + 1, (640 + 40 * (b % 5), 1500, 2700), .10), .5 * v, p, .15)   # 062: satu peluru kena besi kapal, pelatnya berdenting
def topi_jatuh(C, t, v=.8, p=0., b=1): C(t, gedebuk(b, 105, .06), v, p, .15, 'topi jatuh'); C(t + .03, seret(.6, b + 1, 'kayu', .2), .44 * v, p, .1)   # 062: topi jatuh ke geladak kayu lalu meluncur sebentar
def guntur_teredam(C, t, km=.5, v=1., p=0., b=1, f=1500):  # 201: guntur terdengar dari dalam ruang baja; f = batas nada atas; jeda kilat ke guntur dipadatkan supaya terbaca satu
    from cuaca import guntur
    C(t + min(.35, km * .45), saring(guntur(b, km), None, f), v, p, .2, 'guntur')
def besi_diangkat(C, t, v=1., b=1, p=-.15): C(t, derit_baja(.55, b, 46), .95 * v, p, .2, 'besi terangkat'); C(t + .5, gedebuk(b + 1, 58, .18), 1.15 * v, p, .2, 'besi jatuh lagi'); C(t + .5, denting(b + 2, (230, 610, 1400), .16), .5 * v, p, .2)   # 201: besi berat terangkat sebentar lalu jatuh lagi
def jantung_makin_rapat(C, a, z, j0=.98, j1=.40, v0=.55, v1=1.15, b=300):  # 201: detak jantung makin rapat dan keras dari a ke z; j = jeda awal dan akhir
    t, i = a, 0
    while t < z: u = (t - a) / (z - a); C(t, jantung(b + i % 3), v0 + (v1 - v0) * u, 0, .06, 'jantung'); t += j0 + (j1 - j0) * u; i += 1
def layar_badai(C, a, z, v=1., b=1):  # 201: suara luar lewat layar pengintai: hujan, angin, dan desis gambar
    from cuaca import hujan_deras, angin_badai
    hujan_deras(C, a, z, .42 * v, b); angin_badai(C, a, z, .40 * v, b + 1); C(a, saring(der(z - a, b + 2), 1400, 4200, 1) * .035 * v, 1., 0, 0, 'desis layar')
def rudal_kena(C, t, serpih=.9, b=210):  # 201: rudal menghantam kendaraan lapis baja, didengar dari luar: ledakan, baja berdentang, dentum tanah, serpihan jatuh selama `serpih` detik
    C(t, ledak(b, 2.4), .85, -.1, .3, 'RUDAL KENA TANK'); C(t, lonceng_baja(b + 1, 1.1), .7, -.1, .25); C(t, gedebuk(b + 2, 32, .8), .9); C(t + .25, gemericik(serpih, b + 3, 30), .45, .2, .2, 'serpihan jatuh')
def korsleting(C, t, v=.5, p=-.3, b=1, n=3):  # 201: kabel putus memercik: beberapa letikan listrik pendek berdengung 100 Hz
    g = rg(b); x = t
    for i in range(n): d = .035 + .07 * g.random(); C(x, saring(der(d, b + i), 1400, 8500, 1) * (.35 + .65 * np.abs(np.sin(np.pi * 100 * np.arange(N(d)) / N(1)))) * turun(d, d * .5, .002), v * (1 - .2 * i), p, .12, 'kabel korslet'); x += d + .03 + .09 * g.random()
def debu_rontok(C, t, v=.6, p=0., b=1, d=1.5): C(t, derit_baja(.5, b, 44), .5 * v, p, .25, 'langit-langit bergetar'); C(t + .15, saring(gemericik(d, b + 1, 26), 300, 5200) * np.linspace(1, .15, N(d)), .8 * v, p, .15, 'puing kecil rontok')   # 201: bom di dekat, kotoran jatuh dari atap kabin
def hantaman_kabin(C, t, v=1., b=25):  # 201: kendaraan lapis baja kena telak, didengar dari dalam: sunyi sesaat, ledakan, baja berdentang, kaca layar pecah, pelat sobek
    C.redam(t - .22, .22, .12); C(t, ledak(b, 2.3), 2.2 * v, -.2, .3, 'HANTAMAN'); C(t, gedebuk(b + 1, 30, .7), 1.9 * v, 0, .35); pantul_dari_dalam(C, t + .03, 1.2 * v, -.3, b + 2); C(t + .05, kaca(b + 3, 1.2), .9 * v, .1, .2, 'kaca layar pecah'); C(t + .25, sobek(.8, b + 4), .7 * v, -.3, .2, 'pelat sobek')
