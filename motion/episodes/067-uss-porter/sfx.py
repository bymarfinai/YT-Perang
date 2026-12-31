# 067 — USS William D. Porter: krisis = laut dan mesin yang menekan, latihan = siang tenang; torpedo selalu bernada sama. Waktunya sama dengan konstanta di scene (ADEGAN, SL, wT).
# Pakai (root repo): <venv numpy+scipy>/python motion/episodes/067-uss-porter/sfx.py <keluar.wav>
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
from racikan import *
from suasana import torpedo_lewat, dengung_torpedo, mesin_kapal, dek_terbuka, alas_laut, napas
from bahan import derit_engsel, derit_baja, tarik_napas, teriakan, telepon, gumam_orang, seret
KT = R + '/output/mf/067-uss-porter/kata.js'; kt = kata(KT); TOTAL = kt('now') + 4.0; C = Campur(TOTAL); k = lambda w, n=0: kt(w, n) - .03
dilarang, kejar, sadar, peta, jaga, pres = k('and'), k('youve'), k('so'), k('its'), k('youre', 1), k('and', 2)
latihan, bidik, lupa, lepas, rahasia = k('it', 1), k('you', 2), k('but'), k('and', 3), k('this')
lampu, salah, rebut, teriakk, belok = k('so', 2), k('and', 4), k('so', 3), k('and', 5), k('right')
SLa, SLb = kt('now') + .55, kt('now') + 2.35
def ombak(a, z, v, b): mesin_kapal(C, a, z, v, b); alas_laut(C, a, z, .5 * v, b + 3)
# 1 hook: torpedo ditendang keluar tepat di depan lensa, masuk air, lalu semua orang diam
ombak(0, dilarang, .9, 10); torpedo_lepas(C, .02, .85, .2, 11); C(.0, torpedo_lewat(14, 1.7, 14, 1.0, .5), 1.05, .1, .1, 'torpedo lewat lensa')
masuk_air(C, 2.05, .75, -.3, 15); C(1.05, tarik_napas(16, .9), .8, .2, .1, 'napas tertahan'); C(1.5, desis(1.6, 17), .22, -.3, .1, 'uap tabung'); [C(2.55 + .62 * i, jantung(18 + i), .8, 0, .1) for i in range(2)]
# 2 dilarang: ruang anjungan, tangan yang tidak jadi
mesin_kapal(C, dilarang, kejar, .8, 20, 420); detak(C, dilarang + .2, kejar - .1, .22, .22, .5); C(dilarang + .1, saring(der(.7, 22), 900, 3800, 1) * np.hanning(N(.7)), .16, .1, .05, 'lengan baju'); C(kt('use') - .02, gedebuk(23, 90, .06), .5, .2, .08, 'tangan berhenti'); C(kt('radio') + .35, tarik_napas(24, .5), .5, 0, .08)
# 3 kejar: menempel di belakang torpedo
L = sadar - kejar; C(kejar - .05, dengung_torpedo(L + .05, 30, 235, .22) * np.linspace(.75, 1.25, N(L + .05)), .95, 0, .08, 'torpedo melaju'); C(kejar, belah(L, 31), .55); C(kejar, gemericik(L, 32, 50), .40, -.1); C(kejar, laut(L, 33, 1.1), .35); detak(C, kejar + .1, sadar, .20, .34, .5)
# 4 sadar: teropong turun
dek_terbuka(C, sadar, peta, 1., 40); C(sadar + .42, denting(41, (620, 1450, 2600), .04), .28, .1, .08, 'teropong'); C(sadar + .62, tarik_napas(42, 1.), 1., 0, .1, 'terkesiap'); [C(sadar + .15 + .55 * i, jantung(43 + i), 1.0, 0, .1) for i in range(3)]
# 5 peta: kertas, pion kayu digeser
C(peta, kertas(50, .45), .85, 0, .06); C(peta + .02, gedebuk(51, 62, .2), .7, 0, .15); C(peta, saring(laut(jaga - peta, 52), None, 300), .35); C(peta + .35, seret(2.6, 53, 'kayu'), .42, -.15, .06, 'pion digeser'); [C(peta + .7 + .42 * i, gedebuk(54 + i, 170, .03), .40, -.3 + .1 * i, .06) for i in range(6)]
# 6 jaga: dua kapal di siang terang
L = pres - jaga; ombak(jaga, pres, 1.05, 60); C(jaga, belah(L, 61) * np.linspace(1.3, .6, N(L)), .55, .15); C(jaga + 1.2, camar(62), .20, .4, .2); C(jaga + 3.7, camar(63), .16, -.5, .2); peluit_kapal(C, kt('battleship') + .05, .75, -.25, 1.5); C(jaga + 2.0, angin(L - 2.0, 64, .5), .45)
# 7 presiden: pintu besi terbuka
C(pres - .05, gedebuk(70, 74, .18), 1., -.2, .2, 'pintu besi'); C(pres, derit_engsel(.85, 71, 150), .75, -.2, .15); dek_terbuka(C, pres + .15, latihan, 1.1, 72); C(pres + 1.35, camar(74), .18, .45, .2); C(pres + 1.1, denting(75, (900, 1700), .05), .10, .1, .08)
# 8 latihan: tabung berputar
ombak(latihan, bidik, .7, 80); putar_menara(C, latihan + .08, bidik - .22, .95, 81); C(bidik - .24, gedebuk(82, 58, .16), .95, 0, .15, 'tabung berhenti'); C(latihan + .1, derit_baja(1.6, 83, 60), .25, .2, .1)
# 9 bidik: teredam, klik saat terkunci
C(bidik, saring(laut(lupa - bidik, 90), None, 600), .5); mesin_kapal(C, bidik, lupa, .55, 91, 380); detak(C, bidik + .1, lupa, .22, .26, .5); C(kt('ship') + .05, denting(92, (880, 1760, 2640), .05), .40, 0, .1, 'terkunci'); klik_kosong(C, kt('ship') + .25, .8, 0, 93)
# 10 lupa: tutup bilik menutup di atas isian yang tertinggal
mesin_kapal(C, lupa, lepas, .6, 100, 520); C(lupa + 1.12, derit_engsel(.75, 101, 190), .60, .1, .1, 'engsel tutup'); tutup_palka(C, lupa + 2.02, .95, 0, 102); C(lupa + .05, denting(103, (1300, 2700, 4100), .5), .20, 0, .2, 'kuningan mengilap')
# 11 lepas: yang satu benar-benar keluar
ombak(lepas, rahasia, .75, 110); C.redam(lepas - .02, .10, .4); torpedo_lepas(C, lepas + .02, 1.5, 0, 111); masuk_air(C, lepas + .99, 1.15, 0, 112); C(lepas + 1.0, dengung_torpedo(rahasia - lepas - 1.0 + .15, 113, 235, .1), .55, .1, .1); C(lepas + .45, teriakan(1.2, 114, 2), .35, .3, .15)
# 12 rahasia: radio hidup lalu mati
m = kt('nobodys'); radio(C, rahasia, m + .35, .95, 120); C(rahasia, saring(der(m - rahasia + .5, 122), 90, 260) * lambat(m - rahasia + .5, 123, 8, .4, 1), .35, 0, .05, 'dengung tabung'); sakelar(C, m + .42, 1., .1, 124); motor_padam(C, m + .45, .55, 1.0); C(m + .5, saring(laut(lampu - m - .5, 125), None, 260), .5); C(kt('radio', 1) - .12, jantung(126), 1., 0, .12); C(kt('radio', 1) + .5, jantung(127), .9, 0, .12)
# 13 lampu: kisi membuka menutup sesuai sandinya di gambar
SANDI = '1110100011101011100010100011101110100010'; ombak(lampu, salah, .95, 130)
for i in range(1, int((salah - lampu) * 9) + 1):
    if SANDI[i % 40] != SANDI[(i - 1) % 40]: b = SANDI[i % 40] == '1'; C(lampu + i / 9, denting(131 + i, (720, 1580, 2900) if b else (520, 1180, 2100), .035), .75 if b else .5, .15, .06, 'kisi'); C(lampu + i / 9, gedebuk(160 + i, 210, .02), .6, .15, .05)
# 14 salah: pensil menulis; di tulisan terakhir laut seperti berhenti
dek_terbuka(C, salah, rebut, .95, 190); C(salah, saring(belah(rebut - salah, 191), None, 1800), .35); pensil(C, kt('told') - .25, kt('told') + .12, 1.0, 192, 14); pensil(C, kt('backing') - .1, kt('backing') + .32, 1.05, 193, 14); pensil(C, kt('up') - .05, kt('up') + .12, 1.1, 194, 14); C(kt('up') + .34, gedebuk(195, 42, .4), 1.05, 0, .25, 'salah')
# 15 rebut: gagang tercabut
mesin_kapal(C, rebut, teriakk, .85, 200, 460); detak(C, rebut + .1, kt('grab') - .1, .3, .6, .25); g = kt('grab') + .05; C.redam(g - .12, .14, .4); C(g, denting(201, (420, 980, 1900, 3100), .16), .95, .1, .12, 'gagang dicabut'); C(g, gedebuk(202, 95, .07), 1.1, .1, .1); kabel_seret(C, g + .08, .9, .2, 203); C(g + .55, saring(der(.8, 204), 500, 4200, 1), .30, 0, .05, 'radio menyala')
# 16 teriak
mesin_kapal(C, teriakk, belok, 1., 210, 700); C(teriakk, saring(der(belok - teriakk, 211), 500, 3600, 1) * lambat(belok - teriakk, 212, 9, .3, 1), .30, 0, .04); [C(teriakk + .33 * i, jantung(213 + i), 1.1, 0, .1) for i in range(4)]; C(kt('turn') + .12, teriakan(.9, 217, 2), .45, -.4, .15); lonceng_kapal(C, kt('turn') + .3, .45, .3, 218)
# 17 belok: haluan raksasa; melambat, lalu lewat
L = SLa - belok + .15; C(belok, mesin(L, 220), .55); C(belok, belah(L, 221) * np.linspace(.6, 1.5, N(L)), 1.1, 0, .12, 'haluan membelah'); C(belok, laut(TOTAL - belok, 222, 1.7), .6); peluit_kapal(C, belok + .02, .9, -.2, 1.1)
waktu_melambat(C, SLa, 1.25, 223); D = SLb - SLa; C(SLa, saring(belah(D, 224), None, 700) * np.linspace(.6, 1.6, N(D)), 1.2, 0, .3, 'air pelan'); C(SLa + .15, derit_baja(D - .1, 225, 30, 1.5), .75, 0, .3, 'lambung mengerang'); jantung_lambat(C, SLa + .2, SLb - .1, 1., 226)
C.redam(SLb - .10, .12, .25); C(SLb, plume(227, 1.1), 1.15, .1, .25, 'haluan lewat'); C(SLb, gedebuk(228, 36, .5), 1.2, 0, .25, 'WAKTU KEMBALI'); C(SLb, belah(TOTAL - SLb, 229) * np.linspace(1.4, .5, N(TOTAL - SLb)), 1., .3, .15); C(SLb - .05, dengung_torpedo(TOTAL - SLb, 230, 235, .25) * np.linspace(.4, 1.3, N(TOTAL - SLb)), 1.0, -.4, .1, 'torpedo mendekat'); [C(SLb + .30 + .38 * i, jantung(231 + i), 1.1 + .1 * i, 0, .12) for i in range(4)]
for a, l, q in [(.12, .62, .02), (kt("it") - .06, .95, .32), (kt('him') - .05, .45, .45), (kt('youve') - .05, .3, .5), (kt('and', 5) - .06, .35, .30), (kt('with') - .04, .35, .55), (kt('three') - .04, .4, .6), (kt('secret') - .05, .4, .6)]: C.redam(a, l, q)   # kata yang kalah
C.g[:, :N(.35)] *= .12   # gema peluncuran tidak ikut ditekan redam: kecilkan sendiri supaya kata pertama terdengar
C.minggir(KT, 14.)
C.simpan(sys.argv[1])
