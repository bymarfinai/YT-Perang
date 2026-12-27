# 055 (potongan 34 detik): tiap bunyi menempel ke kejadian di gambar. Waktunya dicetak dari adegan ke waktu.json (intip.sh --js), bukan disalin tangan.
# Pakai (root repo): <venv>/python motion/episodes/055-snuffy-smith/sfx.py <keluar.wav>
import sys, os, json; D = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(os.path.join(D, '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
from suasana import kabin_pesawat, luar_pesawat, geletar, bakar
from racikan import peluru_meletus, parasut, selongsong, pesawat_lewat, kena_besar
from bahan import derit_engsel, tarik_napas, teriakan, tembus_pelat, _KAIN
W = json.load(open(D + '/waktu.json')); lari, pintu, luka, peti, luar, palka, iris, tabung, balut, letus, TOTAL = W['T']; C = Campur(TOTAL)
_b, _k, _l = bakar, kabin_pesawat, luar_pesawat; ALAS = .27   # bunyi latar serentak: naikkan atau turunkan di sini
def bakar(C, a, z, v, *r): _b(C, a, z, v * ALAS, *r)
def kabin_pesawat(C, a, z, v, *r): _k(C, a, z, v * ALAS, *r)
def luar_pesawat(C, a, z, v, *r): _l(C, a, z, v * ALAS, *r)
# 1 lari: badan pesawat terbakar, api menyembur dari pintu ruang radio
kabin_pesawat(C, 0, pintu, .85, 1, .5); geletar(C, 0, pintu, .2, 2); bakar(C, 0, pintu, .95, 3, 2.2)
C(0, tembus_pelat(4, 5), .6, .3, .12, 'peluru menembus kulit'); C(.08, langkah(4, .22, 5), .34, 0, .1, 'lari'); C(W['tSbr'] - .02, ledak(6, .9), .95, 0, .2, 'api menyembur'); C(W['tSbr'] + .05, api(1.0, 7, 3), 1.6, .1)
# 2 pintu: angin menderu di ambang, tiga parasut membuka, sepatu melangkah ke luar lalu ditarik
luar_pesawat(C, pintu, luka, .75, 10); C(pintu, angin(luka - pintu, 11, .5), 1.1, .1, .05, 'angin di pintu')
for i, t in enumerate(W['PRS']): parasut(C, t + .25, (.75, .65, .55)[i], (-.4, .1, .4)[i], 12 + i * 7)
C(W['tLangkah'] + .42, gedebuk(40, 90, .07), .45, .2, .1, 'sepatu di ambang'); C(W['tLangkah'] - .1, tarik_napas(41, .9), .28, 0, .06, 'napas'); C(W['tTarik'] + .1, _KAIN(42), .5); C(W['tTarik'] + .5, gedebuk(43, 80, .08), .5, -.1, .1, 'mundur')
# 3 luka: penembak terluka, sepatu Smith masuk
kabin_pesawat(C, luka, peti, .8, 50, .35); bakar(C, luka, peti, .55, 51, 1.); C(luka + .68, gedebuk(52, 78, .09), .75, -.3, .1, 'sepatu menapak'); C(luka + .72, denting(53, (2400, 3900, 5200), .06), .22, .2, .15, 'selongsong tersenggol'); C(luka + .25, tarik_napas(54, 1.), .75, .1, .08, 'rintih'); C(W['tUlur'] + .2, _KAIN(55), .4)
# 4 peti: api merayap ke peluru
kabin_pesawat(C, peti, luar, .65, 60); bakar(C, peti, W['tJilat'], .85, 61, 1.8); bakar(C, W['tJilat'] - .1, luar, 1.5, 62, 3.4); C(W['tJilat'], saring(ledak(63, .5), None, 900), .6, .2, .1, 'api menjilat peti')
C(peti + .3, nada(np.linspace(95, 190, N(luar - peti - .3)), luar - peti - .3) * np.linspace(0, 1, N(luar - peti - .3)) ** 2, .16, 0, .1, 'tegang naik')
# 5 luar: keluar dari asap, pemburu lewat sambil menembak, dibalas dari hidung
C(luar - .12, ledak(70, 1.1), .55, -.1, .25, 'keluar asap'); luar_pesawat(C, luar, palka, 1.1, 71); bakar(C, luar, palka, .7, 72, 1.); pesawat_lewat(C, W['tFw'] + .55, .8, -.2, 73); C(W['tFw'] - .3, saring(senapan(1.1, 74, 14, .8), None, 2600), .35, .4, .2, 'pemburu menembak'); C(W['tFw'] - .1, senapan(1.5, 75, 11), .38, -.3, .15, 'balasan dari hidung'); C(W['tFw'] + .35, tembus_pelat(76, 5), .6, .2, .12)
# 6 palka: tutup menara terbuka, Smith memanjat keluar
kabin_pesawat(C, palka, iris, .8, 80, .2); bakar(C, palka, iris, .6, 81, 1.4); C(W['tTutup'] - .02, denting(82, (420, 960, 1800), .05), .5, 0, .1, 'kunci tutup'); C(W['tTutup'], derit_engsel(.5, 83), .5, 0, .1, 'engsel'); C(W['tTutup'] + .52, denting(84, (170, 390, 760, 1400), .22), .75, 0, .2, 'tutup membentur lantai'); C(W['tTutup'] + .52, gedebuk(85, 70, .12), .7)
for i, t in enumerate((.35, .62)): C(W['tNaik'] + t, gedebuk(86 + i, 105, .05), .55, (.3, -.3)[i], .1, 'tangan di bibir palka')
C(W['tNaik'] + .8, tarik_napas(88, 1.), .5, 0, .08, 'memanjat')
# 7 iris: seluruh tengah pesawat terbakar
luar_pesawat(C, iris, tabung, .7, 90); bakar(C, iris, tabung, 1.3, 91, 3.); C(iris + 1.1, ledak(92, .9), .8, -.3, .25, 'api membesar'); C(iris + .1, saring(coklat(tabung - iris, 93, 90), None, 90), .16)
# 8 tabung: busa menyembur, kosong, dilempar; tabung kedua
kabin_pesawat(C, tabung, balut, .7, 100, .3); bakar(C, tabung, balut, .55, 101, 1.4); C(tabung - .05, desis(W['tH1'] - tabung + .1, 102) * np.interp(T(W['tH1'] - tabung + .1), [0, .35, .5], [.22, .32, 1]), 1.9, -.2, .1, 'busa menyembur'); C(W['tH1'] - .15, desis(.35, 103) * np.linspace(1, 0, N(.35)), 2.0, 0, .1, 'habis')
for a, b, k in ((W['tJ1'], 104, 1), (W['tJ2'], 110, .42)): C(a + .38, denting(b, (260, 610, 1180, 2050, 3100), .26), 1.0 * k, -.3, .25, 'tabung jatuh'); C(a + .38, gedebuk(b + 1, 74, .10), .7 * k, -.3); C(a + .62, denting(b + 2, (280, 640, 1230, 2100), .18), .5 * k, -.4, .25, 'tabung mental')
C(W['tS2'], denting(115, (900, 1900, 3300), .04), .45, 0, .1, 'tuas'); C(W['tS2'] + .06, desis(W['tH2'] - W['tS2'], 116), 2.3, -.2, .1, 'busa kedua')
# 9 balut: perban dililit, lalu kembali ke api
kabin_pesawat(C, balut, letus, .7, 120, .2); bakar(C, balut, W['tPergi'], .4, 121, .9); bakar(C, W['tPergi'], letus, .85, 122, 1.8)
for i in range(4): C(W['tLilit'] + .12 + .36 * i, _KAIN(123 + i) , .75, (-.2, .2)[i % 2], .08, 'perban')
C(W['tLilit'] + .05, saring(der(.22, 129), 900, 6000, 1) * .5 * turun(.22, .08), .32, .1, .06, 'kain ditarik'); C(balut + .5, tarik_napas(130, .8), .55, -.1, .08); C(W['tPergi'] + .35, langkah(5, .36, 131), .55, 0, .14, 'berjalan ke api')
# 10 letus: peluru meletus sendiri, lalu petinya meledak
kabin_pesawat(C, letus, TOTAL, .75, 140, .4); bakar(C, letus, TOTAL, 1.0, 141, 2.8)
for i, t in enumerate(W['LETUP']): peluru_meletus(C, t, .95 + .05 * i, 150 + i * 3, 1)
C(W['LETUP'][2], tembus_pelat(170, 7), .6, .2, .15, 'langit-langit bolong'); C.redam(W['tMeledak'] - .16, .2, .4); kena_besar(C, W['tMeledak'], 1.15, 0, 171); C(W['tMeledak'] + .15, gedebuk(172, 42, .4), .9)
peluru_meletus(C, W['tMeledak'] + .3, .7, 180, 9); selongsong(C, W['tMeledak'] + .55, .45, 181, 12, .11); C(W['tMeledak'] + .7, gemericik(1.6, 182, 26), .8, .1, .2, 'serpihan jatuh'); C(W['tMeledak'] + 1.0, nada(3200, 1.6) * np.exp(-T(1.6) * 2), .04)
C.minggir(R + '/output/mf/055-snuffy-smith/kata.js', 7, bebas=[(31.0, 40)])
C.simpan(sys.argv[1] if len(sys.argv) > 1 else '/tmp/sfx.wav')
