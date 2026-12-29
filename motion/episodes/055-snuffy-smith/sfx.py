# 055 — tiap bunyi menempel ke kejadian di gambar. Waktu kejadian dari adegan sendiri: waktu.json (intip.sh … --js "WAKTU()").
# Pakai (root repo): <venv numpy+scipy>/python motion/episodes/055-snuffy-smith/sfx.py <keluar.wav>
import sys, os, json; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
from suasana import kabin_pesawat, luar_pesawat, bakar as bakar0, geletar, ruang_batu
from racikan import parasut, selongsong, api_sambar as wus, semprot_pemadam as semprot, semprot_habis, tabung_jatuh, waktu_melambat, jantung_lambat, dentuman_puncak, pesawat_menembak, detak, klik_kosong, mendarat_darurat, pesawat_patah, burung, gumam, tetes, tepuk_api, sikat
from bahan import derit_kayu, derit_baja, tarik_napas, tembus_pelat, langkah_regu, sorai, derit_engsel
W = json.load(open(os.path.join(os.path.dirname(__file__), 'waktu.json'))); A = W['adegan']; TOTAL = W['total']
kt = kata(R + '/output/mf/055-snuffy-smith/kata.js'); C = Campur(TOTAL)
def kabin(a, z, v, b, bolong=.4): kabin_pesawat(C, a, z, v * .62, b, bolong)
def bakar(C, a, z, v, b, ramai=1.2): bakar0(C, a, z, v * .62, b, ramai)
PI = np.pi
api_, lompat, luka, peluru, luar, menara, pemadam, balut, balik, letus = [A[k] for k in ('api', 'lompat', 'luka', 'peluru', 'luar', 'menara', 'pemadam', 'balut', 'balik', 'meletus')]
# 1 muka Smith; api menyambar lewat pintu sekat
kabin(0, lompat, .9, 10); bakar(C, .1, lompat, .55, 11, 1.4); C(.02, gedebuk(12, 46, .24), .9, 0, .14, 'dentuman pertama'); C(.04, denting(13, (260, 640, 1400), .09), .35, .2)
C(kt('fire') - .28, wus(14, .9), 1.1, 0, .12, 'api menyambar'); geletar(C, 0, lompat, .2, 15); C(.3, tarik_napas(16, .8), .45, 0, .04)
# 2 tiga parasut di luar pintu; ia menunduk ke laut
C(lompat - .05, angin(luka - lompat + .1, 20, .9), .85); luar_pesawat(C, lompat, luka, .55, 21)
[parasut(C, t, .85 - .12 * i, (-.3, 0, .35)[i], 22 + 7 * i) for i, t in enumerate(W['parasut'])]
C(kt('mission') + .45, saring(laut(luka - kt('mission') - .4, 45, 1.1), None, 1500), .5); C(kt('jump') + .5, tarik_napas(46, .9), .5); C(kt('too') + .45, jantung(47), .8, 0, .02, 'detak jantung')
# 3 yang luka
kabin(luka, peluru, .75, 30, .6); bakar(C, luka, peluru, .28, 31); C(kt('wounded') - .32, derit_kayu(.5, 32), .3, .2); C(kt('man') + .30, tarik_napas(33, 1.), .5, .15)
# 4 api merambat ke peti peluru
kabin(peluru, luar, .55, 40, .2); bakar(C, peluru, kt('next'), .7, 41, 1.2); bakar(C, kt('next'), luar, 1.15, 42, 1.8); C(kt('next') - .1, wus(43, .8), .9, .1, .1, 'api menjalar'); [C(peluru + .3 + .55 * i, denting(44 + i, (2100, 3300, 5200), .02), .18 + .05 * i, (-.3, .3, 0, .2, -.1)[i]) for i in range(5)]
C(kt('ammunition') + .72, wus(49, .75), 1.35, 0, .16, 'api menelan peti')
# 5 pengebom lewat di atas kepala
C(luar - .05, angin(menara - luar + .1, 50, .5), .5); C(W['lewat'] - 1.75, lintas(51, 1.75 + menara - W['lewat'] + .05, 7, 58, 56, 1.75 / (1.8 + menara - W['lewat'])), 1.9, .1, .12, 'pengebom lewat'); C(W['lewat'] - .3, radial(1.6, 52, 56) * np.sin(PI * np.linspace(0, 1, N(1.6))) ** 1.5, 1.25, 0, .1); C(W['lewat'] + .3, api(menara - W['lewat'] - .3, 53, .8) * np.linspace(1, .3, N(menara - W['lewat'] - .3)), .5)
# 6 dibelah: keluar dari bola; ruang tengah terbakar
luar_pesawat(C, menara, pemadam, .42, 60); C(menara + .1, derit_baja(.9, 61, 60.), .45, .2, .12, 'menara berderit'); C(menara + .18, gedebuk(62, 82, .10), .75, .2, .08, 'tangan ke cincin'); C(kt('climbs') - .05, denting(63, (300, 720, 1600), .07), .4, .25, .1); C(kt('out') + .1, gedebuk(64, 90, .08), .5, .2, .08, 'sepatu di tangga'); C(kt('turret') + .2, gedebuk(65, 84, .08), .45, .25, .08)
bakar(C, menara, kt('and', 2), .25, 66); bakar(C, kt('and', 2) - .1, pemadam, 1.1, 67, 2.); C(kt('whole') - .3, wus(68, 1.2), 1.0, -.3, .14, 'ruang tengah menyala'); C(kt('burning') + .40, wus(69, .58), 1.2, -.2, .16, 'api membesar')
# 7 dua tabung pemadam
h1, h2 = W['habis1'], W['habis2']; kabin(pemadam, balut, .5, 70, .3); bakar(C, pemadam, h1, .55, 71, 1.); bakar(C, h1, balut, .95, 72, 1.6)
C(pemadam + .01, denting(73, (900, 2100, 3600), .02), .3, .1, .05, 'katup'); C(pemadam + .06, semprot(h1 - pemadam - .16, 74) * np.interp(T(h1 - pemadam - .16), [0, .35, .5], [.35, .45, 1]), .95, 0, .05, 'semprotan'); C(h1 - .12, semprot_habis(.34, 75), .85, 0, .05, 'habis')
tabung_jatuh(C, W['lepas'] + .30, .9, 0, 76, W['lensa'] - W['lepas'] - .42)
C(W['ambil'] + .55, denting(80, (420, 980, 2100), .06), .5, 0, .08, 'tabung kedua diangkat'); C(W['semprot2'], semprot(max(.12, h2 - W['semprot2'] - .02), 81), 1.05, 0, .05, 'semprotan kedua'); C(h2 - .08, semprot_habis(.20, 82), .6, 0, .05, 'habis lagi')
# 8 membalut: kain, napas
kabin(balut, balik, .55, 83, .3); bakar(C, balut, balik, .38, 84); C(balut + .34, sobek(.24, 85), .34, .1, .04, 'kain'); [C(balut + .45 + .52 * i, saring(der(.24, 86 + i), 500, 4200, 1) * np.sin(PI * np.linspace(0, 1, N(.24))) ** 2, .42, (-1) ** i * .15, .03, 'lilitan') for i in range(3)]; C(kt('man', 1) + .18, tarik_napas(89, .8), .45, .1)
# 9 berjalan kembali ke api
kabin(balik, letus, .5, 90, .3); bakar(C, balik, letus, 1.15, 91, 1.7); C(balik + .05, langkah(4, .46, 92), .75, 0, .1, 'langkah'); C(kt('fire', 1) + .42, wus(93, .7), 1.1, 0, .14, 'api menyambut')
T10 = A['angkat']   # akhir adegan 10 di versi penuh
# 10 peluru meletus makin rapat
kabin(letus, T10, .6, 100, .4); bakar(C, letus, T10, .85, 101, 1.6); g = rg(102); L = [t for t in W['letup'] if t < T10 - .06]
C(letus + .02, desis(.32, 103), .32, .1, .05, 'mendesis sebelum meletus'); C.redam(L[0] - .06, .26, .3)
for i, t in enumerate(L):
    p = (.15, -.35, .4, -.1, .3)[i % 5]; k = min(1., .72 + .035 * i) * (1.25 if i == 0 else 1.)
    C(t, ledak(110 + i, .55 if i % 3 else .85), 1.05 * k, p, .16, 'letupan' if i < 3 else ''); C(t, jepret(140 + i), .7 * k, p, .05)
    if i % 2 == 0: C(t + .03, siul(.32, 170 + i, 2600 + 500 * g.random(), 900), .26, -p, .1)
    if i % 3 == 1: C(t + .10 + .05 * g.random(), denting(200 + i, (900 + 700 * g.random(), 2500, 4300), .06), .45, -p, .12)
selongsong(C, L[0] + .4, .30, 230, 6, .3); selongsong(C, L[len(L) // 2], .34, 240, 14, .12)
C(T10 - 1.5, wus(250, 1.4), .8, 0, .16); C(T10 - .30, ledak(251, 1.3), .9, 0, .2, 'letupan terakhir')

angkat, lempar, musuh, tembak, lari, ulang, habis, tangan, pipis, padam, darat, patah, selamat, hilang, upacara, dapur = [A[x] for x in ('angkat', 'lempar', 'musuh', 'tembak', 'lari', 'ulang', 'habis', 'tangan', 'pipis', 'padam', 'mendarat', 'patah', 'selamat', 'hilang', 'upacara', 'dapur')]
# 11 membopong peti yang meletus; dunia melambat
sl = W['lambat'][0] + .12; kabin(angkat, sl, .6, 300, .4); bakar(C, angkat, sl, 1., 301, 1.8); C(angkat + .10, tarik_napas(302, 1.), .5); C(kt('picks') + .05, derit_kayu(.45, 303), .55, 0, .08, 'peti terangkat')
waktu_melambat(C, sl, 1.1, 304); jantung_lambat(C, sl, lempar, .66, 305); C(sl, saring(api(lempar - sl, 306, .6), None, 700), .8, 0, .12); C(sl, saring(radial(lempar - sl, 307, 34), None, 300), .55)
for i, t in enumerate(W['letup2']):
    lam = t > sl; y = ledak(310 + i, .8); C(t, saring(y, None, 650) if lam else y, 1.0 if lam else .95, (.2, -.3, .3)[i % 3], .3 if lam else .16, 'letupan'); 
    if not lam: C(t, jepret(330 + i), .6, .1, .05)
    else: C(t + .12, denting(340 + i, (420, 1150, 2100), .3), .22, -.2, .3, 'selongsong melayang')
# 12 dilempar lewat lubang, meledak di luar
kabin(lempar, W['lempar2'], .5, 350, .9); C(lempar, angin(musuh - lempar, 351, .9), .8); bakar(C, lempar, W['lempar2'] + .2, .9, 352, 1.6); C(lempar + .05, ledak(353, .8), .9, 0, .14); C(W['lempar2'] - .10, tarik_napas(354, 1.), .5)
C(W['lempar2'], wus(355, .55), 1.1, 0, .1, 'peti terlempar'); C(W['lewat2'] - .16, saring(der(.42, 356), 200, 2600, 1) * np.sin(PI * np.linspace(0, 1, N(.42))) ** 2, .8, .1, .05, 'lewat lensa')
for i, d in enumerate((.12, .20, .32, .45, .60, .72)): C(W['lempar2'] + d, ledak(360 + i, .45), .7 - .07 * i, .1, .1); C(W['lempar2'] + d, jepret(370 + i), .45 - .04 * i, .2)
luar_pesawat(C, W['lempar2'], musuh, .45, 357); dentuman_puncak(C, W['boom'], .85, 358)
# 13 pemburu menukik dan menembak
C(musuh - .05, radial(tembak - musuh + .1, 380, 84, kasar=.9), 1.1, -.1, .05, 'mesin pemburu'); C(musuh, angin(tembak - musuh, 381, .6), .5); pesawat_menembak(C, musuh + .05, musuh + .95, .48, 382); C(musuh + .55, lintas(383, 1.3, 9, 130, 96, .5), 1.0, -.2, .1, 'pemburu lewat'); C(musuh + 1.15, senapan(.68, 384, 13), .6, .1, .12)
C(musuh + .5, tembus_pelat(385, 7), .5, .2, .1, 'pelat kena')
# 14 menembak balik
kabin(tembak, lari, .5, 390, .8); C(W['tembak2'], senapan(lari - W['tembak2'] - .02, 391, 11), 1.45, .1, .14, 'senapan pinggang'); selongsong(C, W['tembak2'] + .2, .34, 392, 8, .1); bakar(C, tembak, lari, .35, 393)
# 15 lari ke api
kabin(lari, ulang, .5, 400, .3); bakar(C, lari, ulang, 1.0, 401, 1.6); C(lari + .02, langkah(3, .24, 402), 1.0, 0, .1, 'lari'); C(kt('fire', 2) - .06, wus(403, .7), 1.15, 0, .14, 'panasnya menyambar'); C(lari + .72, tarik_napas(404, .9), .5)
# 16 bolak-balik sembilan puluh menit
D = habis - ulang; kabin(ulang, habis, .5, 410, .7); bakar(C, ulang, habis, .8, 411, 1.5); detak(C, ulang + .1, kt('minutes'), .14, .22, .25)
for a, z in ((.31, .47), (.94, 1.)): C(ulang + a * D, senapan((z - a) * D, 412 + int(a * 9), 11), 1.15, .15, .14, 'senapan'); selongsong(C, ulang + a * D + .1, .3, 415 + int(a * 9), 7, .1)
for a in (.13, .47, .76): C(ulang + a * D, langkah(3, .22, 420 + int(a * 9)), .8, 0, .1, 'lari')
for i, a in enumerate((.02, .08, .66, .72)): C(ulang + a * D, saring(gedebuk(425 + i, 96, .07), 60), .6, -.1, .08); C(ulang + a * D, desis(.22, 430 + i), .25)
# 17 laras diam
klik_kosong(C, habis + .24, 1.1, .05, 440); klik_kosong(C, habis + .54, 1., .05, 441); kabin(habis, tangan, .45, 442, .6); bakar(C, habis, tangan, .4, 443); C(habis + .05, desis(1.3, 444), .28, .1, .05, 'laras panas'); C(kt('left') + .28, tarik_napas(445, .8), .55, 0, .05)
# 18 dengan tangan
kabin(tangan, pipis, .45, 450, .3); bakar(C, tangan, pipis, 1.0, 451, 1.7)
for i, t in enumerate(W['pukul']): tepuk_api(C, t, .95, (-.2, .2)[i % 2], 452 + i)
C(tangan + .9, tarik_napas(480, 1.), .4)
# 19 uap
kabin(pipis, padam, .5, 490, .4); bakar(C, pipis, kt('pees') + .3, .85, 491, 1.4); C(kt('pees') + .3 - .1, api(padam - kt('pees') - .2, 492, .8) * np.linspace(.8, .3, N(padam - kt('pees') - .2)), .8); C(kt('pees') + .05, saring(desis(padam - kt('pees') - .05, 493), 900, 7000, 1), .55, 0, .06, 'uap mendesis')
# 20 padam: sunyi
o = kt('out', 2) + .12; bakar(C, padam, o - .1, .6, 500, 1.); C(o - .05, desis(.55, 501), .5, 0, .1, 'padam'); C(padam, saring(radial(darat - padam + .05, 502, 56), None, 420), .6); C(padam, angin(darat - padam, 503, .4), .35); C(o + .18, tarik_napas(504, .8), .55, 0, .1, 'lega')
# 21 mendarat
s2 = W['sentuh']; C(darat - .02, lintas(510, patah - darat, 6, 50, 58, .47), 1.7, 0, .12, 'pengebom di atas kepala'); C(darat, angin(patah - darat, 511, .4), .5); mendarat_darurat(C, s2, 1., 512)
# 22 patah
C(patah, radial(W['patah'] - patah, 520, 44) * np.linspace(1, .3, N(W['patah'] - patah)), .45); C(patah + .1, derit_baja(W['patah'] - patah - .05, 521, 48.), .7, 0, .15, 'badan mengerang'); C.redam(W['patah'] - .10, .12, .4); pesawat_patah(C, W['patah'], 1.05, 522); C(W['patah'] + .40, gedebuk(526, 40, .4), 1.1, 0, .2, 'jatuh ke beton'); C(W['patah'] + .5, gemericik(.9, 527, 30), .45, .2, .15, 'puing')
# 23 selamat
C(selamat, angin(hilang - selamat, 530, .2), .4); C(selamat + .05, langkah(4, .52, 531), .6, 0, .08, 'langkah'); C(selamat + .5, langkah_regu(6, .3, 532, 4), .4, -.3, .1, 'regu berlari'); C(kt('alive') - .15, sorai(1.0, 533, 7), .32, .2, .2, 'sorak awak')
# 24 tiga yang hilang
C(hilang - .05, laut(upacara - hilang + .1, 540, .8), .7); C(hilang, angin(upacara - hilang, 541, .4), .45); [C(hilang + d + .3, gemericik(.8, 542 + i, 26), .4, (-.3, .3, -.2)[i], .15, 'tenggelam') for i, d in enumerate((.25, 1.0, 1.75))]
# 25 mencari orangnya
C(upacara, angin(dapur - upacara, 550, .25), .4); C(upacara + .1, langkah(3, .5, 551), .7, 0, .08, 'langkah perwira'); burung(C, upacara + .3, .12, .4, 552, 3); gumam(C, W['henti'] + .1, dapur, .5, 553)
# 26 dapur
e = kt('late') + .5; ruang_batu(C, dapur, TOTAL, .6, 560); tetes(C, dapur + .5, .3, 561, 8, .8)
for i in range(26):
    t = dapur + .15 + .42 * i
    if t < W['pintu'] + .25 or e + .9 < t < TOTAL - .9: sikat(C, t, .30 * (1 if t < e else np.interp(t, [e, TOTAL], [1, .4])), -.1, 562 + i)
C(W['pintu'], derit_engsel(.5, 590), .6, .35, .15, 'pintu'); C(W['pintu'] + .46, gedebuk(591, 90, .06), .5, .4, .15); C(W['pintu'] + .30, langkah(3, .42, 592), .75, .35, .14, 'perwira masuk')
C.minggir(R + '/output/mf/055-snuffy-smith/kata.js', 15)
C.simpan(sys.argv[1])
