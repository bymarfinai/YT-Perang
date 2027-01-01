# 070 — Kapal Tujuh Provinsi: laut dan angin di geladak, malam yang pelan, lalu mesin pesawat yang makin dekat. Waktunya sama dengan ADEGAN dan SL di scene.
# Pakai (root repo): <venv numpy+scipy>/python motion/episodes/070-tujuh-provinsi/sfx.py <keluar.wav>
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
from racikan import *
from suasana import dek_terbuka, malam_laut, mesin_kapal, ruang_batu, alas_laut, napas
from bahan import derit_kayu, derit_baja, seret, langkah_regu, gumam_orang, bisikan, tarik_napas, sorai
kt = kata(R + '/output/mf/070-tujuh-provinsi/kata.js'); TOTAL = 50.9; C = Campur(TOTAL)
# detik kata dari kata.js (waktu video), sama dengan ADEGAN di scene.ed
pesawat, tiang, tanya, peta = 3.52, 5.73, 8.58, 10.01
kapal, kertas_, pesta, kapstan, morse, kemudi = 15.06, 17.53, 20.54, 24.72, 26.54, 29.71
enam, jelajah, selam, pesan, akhir = 33.60, 36.86, 40.09, 42.35, 46.60
SLa, SLb = 47.15, 49.35; LEWAT = SLb + .42
def geladak(a, z, v=.8, b=1): dek_terbuka(C, a, z, v, b); C(a, angin(z - a, b + 1, .7), .5 * v, 0, .06, 'angin geladak')
def dua_mesin(a, z, v0, v1, b, pan=0., atas=2600): L = z - a; C(a, saring(radial(L, b, 82, rpm=lambda u: 1 + .06 * u, kasar=.8), None, atas) * np.linspace(v0, v1, N(L)) ** 1.4, 1., pan, .15, 'mesin pesawat'); C(a, saring(radial(L, b + 1, 76, kasar=.9), None, atas) * np.linspace(v0, v1, N(L)) ** 1.4, .8, pan, .15)
def detik(a, z, v=.4): detak(C, a, z, v)
# 1 hook: semua mendongak
geladak(0, pesawat, 1., 10); C(.0, gedebuk(12, 55, .3), 1.1, 0, .2, 'pembuka'); C(.05, jantung(13), .8); C(.72, tarik_napas(14, .9), .95, 0, .08, 'terkejut'); dua_mesin(.4, pesawat, .12, .75, 15, .3, 1500); C(1.0, gumam_orang(2.4, 17, 12), .55, .1, .12, 'pelaut bergumam'); C(1.5, langkah_regu(3, .4, 18, 5), .6, .2, .08); C(2.3, derit_kayu(.9, 19, 48), .4, -.3, .15)
# 2 pesawat: menempel di ekor
dua_mesin(pesawat, tiang + .05, 1.15, 1.35, 20, 0, 5200); C(pesawat, angin(tiang - pesawat, 22, .9), 1.0); C(pesawat, lintas(23, 2.0, 12, 60, 84, .35), .8, -.4, .15, 'pesawat kedua')
# 3 tiang: tangan mencengkeram tali
geladak(tiang, tanya, .8, 30); C(tiang + .03, seret(.35, 31, 'tanah', .3), 1.0, 0, .05, 'kain diremas'); C(tiang + .3, derit_kayu(.7, 32, 60), .75, .1, .1, 'tali menegang'); dua_mesin(tiang, tanya, .4, .5, 33, .4, 1300); detik(kt('ten') + .1, tanya, .42); C(tiang + 1.1, denting(35, (1700, 2900, 4300), .10), .30, .3, .2, 'kerekan'); C(tiang + 1.9, denting(36, (1500, 2700, 4100), .10), .26, .3, .2)
# 4 tanya
geladak(tanya, peta, .5, 40); C.redam(tanya - .05, .2, .5); [C(tanya + .15 + .62 * i, jantung(41 + i), 1.05) for i in range(2)]; detik(tanya, peta, .42); C(tanya + .45, tarik_napas(44, .7), .7, 0, .05)
# 5 peta: kertas, kapal digeser, penanda jatuh
C(peta, kertas(50, .5), .85, 0, .06); C(peta + .02, gedebuk(51, 62, .22), .8, 0, .2); C(peta, saring(der(kapal - peta, 52), 120, 900, 1), .09); C(kt('thirty') + .45, gedebuk(53, 120, .06), 1.2, 0, .1, 'penanda jatuh'); C(kt('thirty') + .46, denting(54, (900, 2100, 3300), .06), .4, 0, .08); C(peta + 1.2, seret(3.0, 55, 'kayu', .4), .42, -.2, .06, 'kapal digeser'); C(peta + .2, saring(laut(kapal - peta - .2, 56, .5), None, 900), .35)
C(kt('still') - .05, saring(der(1.8, 57), 160, 1500, 1) * np.linspace(.15, 1, N(1.8)) ** 1.5, .30, 0, .1, 'tinta merembes'); C(kt('still') - .05, tutup(np.sin(2 * np.pi * 55 * T(1.9)), .9, .5), .35, 0, .2, 'warna kekuasaan')
# 6 kapal keluar dari kabut
C(kapal, laut(kertas_ - kapal, 60, 1.1), .9, 0, .1); mesin_kapal(C, kapal, kertas_, 1.0, 61); C(kapal + .12, saring(corong(1.7, 62), None, 1500), .75, .1, .4, 'peluit kapal dalam'); C(kapal + .7, belah(1.7, 63), .8, .1, .1, 'haluan membelah air'); C(kapal, tutup(angin(kertas_ - kapal, 64, .5), .2, .2), .5)
# 7 kertas: potong gaji
ruang_batu(C, kertas_, pesta, .8, 70); C(kertas_, gumam_orang(pesta - kertas_, 71, 10), .60, 0, .15, 'berdesakan'); C(kertas_ + .1, langkah_regu(4, .28, 72, 6), .8, 0, .1); C(kertas_ + 1.05, kertas(73, .3), .7, 0, .05); C(kertas_ + 2.05, gedebuk(74, 60, .25), 1.1, 0, .2, 'marah'); C(kertas_ + 2.15, langkah_regu(3, .24, 75, 1), 1.0, .4, .1, 'satu orang pergi'); C(kertas_, saring(mesin(pesta - kertas_, 76), None, 260), .35)
# 8 pesta: tawa, gelas, laut di kejauhan
malam_laut(C, pesta, kapstan, .8, 80); jangkrik(C, pesta, kapstan, .10, .4); C(pesta, gumam_orang(kapstan - pesta, 81, 16), .55, -.1, .25, 'pesta'); C(pesta + 1.0, denting(82, (2350, 3900, 5200, 7100), .45), .85, 0, .2, 'gelas beradu'); C(pesta + 1.03, denting(83, (2600, 4300, 6100), .4), .5, 0, .2); C(pesta + 1.4, sorai(1.6, 84, 8), .32, .1, .2, 'tertawa'); [C(pesta + 1.1 + .15 * i, gedebuk(85 + i, 170, .02), .16, .2, .2) for i in range(15)]
# 9 kapstan: enam orang memutar
malam_laut(C, kapstan, morse, .7, 90); C(kapstan + .02, gedebuk(91, 80, .12), 1.1, 0, .15, 'tuas dilepas'); C(kapstan + .1, derit_kayu(morse - kapstan - .1, 92, 38), 1.0, 0, .12, 'batang berderit'); C(kapstan + .15, langkah_regu(6, .28, 93, 8), 1.0, 0, .08, 'enam orang mendorong'); [C(kapstan + .3 + .21 * i, denting(94 + i, (520, 1240, 1990), .09), .55, .2, .12, 'gerigi') for i in range(7)]; C(kapstan + .25, seret(1.5, 101, 'logam', .7), .55, .3, .12, 'rantai jangkar')
# 10 morse
ruang_batu(C, morse, kemudi, .6, 110); C(morse, saring(der(kemudi - morse, 111), 900, 2600, 1), .035, 0, 0, 'desis radio')
def tut(t, d, v=.30): C(t, tutup(np.sin(2 * np.pi * 690 * T(d)), .004, .006), v, .05, .06, 'morse'); C(t, gedebuk(int(t * 100), 260, .018), .42, .1, .03)
t = morse + .25; g = np.random.default_rng(70)
while t < kemudi - .25: d = float(g.choice([.055, .055, .165])); tut(t, d, .22); t += d + float(g.choice([.06, .06, .06, .17]))
C(kt('message') + .05, kertas(112, .5), .8, -.3, .04, 'kertas pesan digeser'); C(kt('message') + .1, seret(.6, 113, 'kayu', .3), .45, -.3, .05)
# 11 kemudi
mesin_kapal(C, kemudi, enam, .7, 120); C(kemudi, laut(enam - kemudi, 121, .6), .4); C(kemudi + .5, derit_kayu(1.6, 122, 52), .85, 0, .1, 'roda kemudi'); [C(kemudi + .7 + .30 * i, denting(123 + i, (780, 1650), .05), .30, -.2, .08) for i in range(6)]; C(kemudi + .05, langkah_regu(3, .33, 130, 2), .8, -.3, .08, 'teman mendekat'); C(kt('sailing') - .1, sorai(1.7, 131, 5), .34, 0, .15, 'lega'); C(kemudi + 1.4, camar(132), .35, .5, .3)
# 12 enam hari
C(enam, kertas(140, .3), .7, 0, .05); C(enam + .02, gedebuk(141, 62, .2), .7, 0, .15); C(enam + .2, seret(jelajah - enam - .3, 142, 'kayu', .4), .50, 0, .06, 'kapal menyusuri peta'); C(enam, saring(laut(jelajah - enam, 143, .7), None, 1100), .45); [C(enam + .52 + .37 * i, gedebuk(144 + i, 150 - 6 * i, .035), .60, -.1, .08, 'hari berganti') for i in range(6)]
# 13 penghadang
geladak(jelajah, selam, .9, 150); C(jelajah + .55, gedebuk(151, 36, .6), 1.3, 0, .3, 'KAPAL PENGHADANG'); C(jelajah + 1.0, saring(corong(1.8, 152), None, 900), .50, .2, .5, 'peluit jauh'); C(jelajah + .35, tarik_napas(153, .8), .7, 0, .05); [C(jelajah + 1.3 + .7 * i, jantung(154 + i), .9) for i in range(3)]; mesin_kapal(C, jelajah + .5, selam, .5, 157)
# 14 kapal selam dan pesawat
C(selam, laut(pesan - selam, 160, 1.), .7); kepala_muncul(C, selam + .15, .9, -.3, 161); C(selam + .1, gemericik(1.7, 162, 40), .7, -.2, .1, 'air turun dari lambung'); C(selam, lintas(163, pesan - selam + .3, 14, 62, 88, 1.4 / (pesan - selam + .3)), 1.5, .1, .15, 'PESAWAT LEWAT'); C(selam + 1.05, angin(1.1, 164, .9), .8, .2, .1)
# 15 pesan: kertas, bayangan sayap, diremas
geladak(pesan, akhir, .7, 170); C(pesan + .05, kertas(171, .5), 1.1, 0, .04, 'kertas dibuka'); C(pesan + 1.35, saring(lintas(172, 1.7, 26, 60, 80, .62), None, 1800), .85, -.2, .2, 'sayap lewat'); C(pesan + 3.3, kertas(173, .55), 1.3, 0, .04, 'diremas'); C(pesan + 3.45, kertas(174, .45), 1.1, 0, .04); detik(kt('ten', 1) + .1, akhir, .45); [C(pesan + 2.2 + .55 * i, jantung(175 + i), 1.0) for i in range(4)]; dua_mesin(pesan + 2.4, akhir, .1, .6, 180, .4, 1300)
# 16 akhir: kain dilepas, waktu melambat, lalu pesawat tepat di atas tiang
geladak(akhir, SLa, .7, 190); detik(akhir, SLa, .45); C(akhir + .38, seret(.3, 191, 'tanah', .3), 1.0, 0, .05, 'kain dilepas'); waktu_melambat(C, SLa, 1.05, 192); jantung_lambat(C, SLa + .1, SLb - .15, .95, 193); C(SLa + .1, tutup(saring(angin(SLb - SLa, 194, .4), None, 700), .3, .3), .9, 0, .2); C(SLa, saring(radial(SLb - SLa, 195, 40, kasar=.9), None, 420) * np.linspace(.2, 1.1, N(SLb - SLa)), .9, .2, .2, 'mesin melambat')
C.redam(SLb - .10, .12, .1); C(SLb - .02, gedebuk(196, 34, .8), 1.7, 0, .4, 'NOL'); C(SLb - .05, lintas(197, TOTAL - SLb + .05, 7, 58, 92, .47 / (TOTAL - SLb + .05)), 2.0, 0, .2, 'PESAWAT DI ATAS TIANG'); C(LEWAT - .1, saring(ledak(198, .7), None, 500), .55, 0, .3, 'deru di dada'); C(SLb + .3, angin(TOTAL - SLb - .3, 199, 1.), 1.1, 0, .1, 'angin baling-baling'); C(SLb, laut(TOTAL - SLb, 200, .9), .5); C(SLb + .6, gumam_orang(.9, 201, 8), .5, .2, .15)
for a, l, k in [(18.85, .22, .5), (21.09, .4, .5), (25.70, .16, .3), (26.60, .16, .25), (27.12, .5, .5), (28.08, .16, .3), (31.58, .18, .5), (34.47, .18, .5), (2.30, .22, .6), (30.79, .2, .6), (38.30, .4, .6)]: C.redam(a, l, k)      # kata pendek yang kalah dari efek
C.minggir(R + '/output/mf/070-tujuh-provinsi/kata.js', 22.)
C.simpan(sys.argv[1])
