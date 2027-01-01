"""Kit SUARA jalur B: efek berlapis buatan sendiri (tanpa rekaman, tanpa kredit). Butuh numpy + scipy (pasang di venv di luar repo).
Lahir dari 041 (25 Des 2026): synth lama terdengar tipis dan tidak nyambung dengan gambar.
Aturan pakai:
  1. Satu bunyi = satu kejadian yang KELIHATAN di gambar pada detik itu (waktunya dari kt() / konstanta adegan, bukan perkiraan).
  2. Benda bergerak pakai lewat(): nada dan kerasnya dihitung dari jarak ke kamera, jadi naik saat datang dan turun saat lewat.
  3. Ledakan di air = plume(), di besi = ledak() + sobek(). Jangan pakai satu bunyi untuk semuanya.
Contoh resep: motion/episodes/041-tanker-ohio/sfx.py. Sesudahnya tetap lewat sfx-heboh.sh lalu cek-campur.py."""
import json, re, numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
SR = 48000; TAU = 2 * np.pi
def N(d): return max(1, int(d * SR))
def T(d): return np.arange(N(d)) / SR
def rg(b): return np.random.default_rng(int(b))
def der(d, b): return rg(b).standard_normal(N(d))
def saring(x, a=None, z=None, o=2):
    if a and z: s = butter(o, [a, z], 'band', fs=SR, output='sos')
    elif a: s = butter(o, a, 'high', fs=SR, output='sos')
    else: s = butter(o, z, 'low', fs=SR, output='sos')
    return sosfilt(s, x)
def coklat(d, b, z=300): x = saring(der(d, b), None, z, 2); return x / (np.std(x) + 1e-9)
def lambat(d, b, hz, lo=0., hi=1.):                      # goyangan acak halus lo..hi
    n = max(4, int(d * hz) + 4); p = rg(b).random(n); return lo + (hi - lo) * np.interp(T(d) * hz, np.arange(n), p)
def turun(d, tau, naik=.002): t = T(d); return np.minimum(1, t / naik) * np.exp(-t / tau)
def tutup(x, masuk=.02, keluar=.05):
    n = len(x); m = min(n // 2, N(masuk)); k = min(n // 2, N(keluar)); x = x.copy(); x[:m] *= np.linspace(0, 1, m); x[n - k:] *= np.linspace(1, 0, k); return x
def norm(x, p=1.): return x * p / (np.max(np.abs(x)) + 1e-9)
def nada(f, d=None, fase=0.):
    if np.isscalar(f): f = np.full(N(d), float(f))
    return np.sin(TAU * np.cumsum(f) / SR + fase)
def reso(x, F, Q=30):
    y = np.zeros_like(x)
    for i, f in enumerate(F): bw = f / Q; y += saring(x, max(20, f - bw), f + bw, 1) * (1 / (1 + .25 * i))
    return y
# ---------- ledakan ----------
def ledak(b=1, besar=1., jauh=0.):  # ledakan; besar = ukuran, jauh 0..1 = makin teredam
    d = 3.2 + 1.2 * besar; t = T(d); r = der(d, b)
    retak = saring(r, 1800) * turun(d, .018, .0005) * (1 - jauh)
    badan = saring(r, 160, 2600 - 1700 * jauh) * turun(d, .16 + .10 * besar, .001); badan2 = saring(der(d, b + 1), 70, 600) * turun(d, .42 + .2 * besar, .004)
    sub = nada((78 - 14 * besar) * np.exp(-t * 3.2) + 30) * turun(d, .5 + .15 * besar, .002)
    ekor = coklat(d, b + 2, 220) * turun(d, 1.1 + .3 * besar, .05) * lambat(d, b + 3, 9, .35, 1)
    x = np.tanh(2.6 * (1.1 * retak + 1.5 * badan + 1.7 * badan2 + 1.35 * sub)) * np.exp(-np.maximum(0, t - .9) / .5) + .20 * ekor
    g = rg(b + 4); p = np.zeros(N(d))
    for _ in range(int(26 * besar)): i = N(.25 + 2.1 * g.random() ** 1.3); q = saring(g.standard_normal(N(.05)), 700, 1500 + 4500 * g.random(), 1) * turun(.05, .009); p[i:i + len(q)] += q[:len(p) - i] * g.random() * .30
    return tutup(norm(x + p * (1 - jauh)), .001, .5)
def plume(b=1, besar=1.):                                # bom/torpedo meledak di air: dentum teredam, semburan naik, air jatuh kembali
    d = 4.6; t = T(d); r = der(d, b)
    dentum = np.tanh(2.2 * (nada(66 * np.exp(-t * 4) + 27) * turun(d, .55, .003) + 1.0 * saring(r, 60, 420) * turun(d, .24, .002) + .5 * saring(r, 400, 2200) * turun(d, .07, .001)))
    naik = saring(der(d, b + 1), 500, 5200, 1) * np.minimum(1, t / .16) * np.exp(-np.maximum(0, t - .35) / .55)
    jatuh = saring(der(d, b + 2), 900, 7500, 1) * np.clip((t - .7) / .7, 0, 1) * np.exp(-np.maximum(0, t - 1.5) / .85) * lambat(d, b + 3, 45, .3, 1)
    deru = coklat(d, b + 4, 380) * np.clip((t - .5) / .6, 0, 1) * np.exp(-np.maximum(0, t - 1.3) / .8)
    return tutup(norm(dentum * np.exp(-np.maximum(0, t - .9) / .5) + .40 * naik + .26 * jatuh + .20 * deru), .001, .6)
def meriam(b=1, n=4, laju=.12):                          # rentetan meriam otomatis 20 mm
    d = n * laju + .9; x = np.zeros(N(d)); g = rg(b)
    for i in range(n):
        q = .5; w = np.tanh(3 * (saring(der(q, b * 31 + i), 900) * turun(q, .012, .0004) + 1.4 * saring(der(q, b * 37 + i), 180, 1500) * turun(q, .045, .0008) + 1.1 * nada(150 * np.exp(-T(q) * 22) + 52) * turun(q, .06, .001)))
        k = N(i * laju + .004 * g.random()); x[k:k + len(w)] += w * (.85 + .15 * g.random())
        s = N(i * laju + .055); c = reso(der(.08, b * 41 + i), [1900, 3100, 4600], 25) * turun(.08, .012); x[s:s + len(c)] += .8 * c
    return tutup(norm(x), .001, .3)
def flak(b=1): d = 1.4; return tutup(norm(saring(np.tanh(3 * der(d, b) * turun(d, .05, .002)), 90, 900) + .8 * nada(95 * np.exp(-T(d) * 9) + 45) * turun(d, .12, .002) + .3 * coklat(d, b + 1, 300) * turun(d, .4, .03)), .001, .2)  # meriam antipesawat meletus di udara
# ---------- benda lewat (nada + keras dari jarak) ----------
def lewat(jarak, sumber, acuan=20.):                     # benda bergerak lewat (Doppler), dari jarak dan sumber bunyinya
    c = 343.; n = len(jarak); t = np.arange(n) / SR; ts = t - jarak / c; ts0 = ts[0]; s = sumber(ts[-1] - ts0 + .05); i = np.clip((ts - ts0) * SR, 0, len(s) - 2); j = i.astype(int); f = i - j
    return (s[j] * (1 - f) + s[j + 1] * f) * np.minimum(1.6, acuan / np.maximum(4, jarak)) ** .85
def sirene(b=1, f0=520., f1=760.):                       # terompet Jericho + baling-baling mesin
    def s(d):
        t = T(d); f = f0 + (f1 - f0) * np.clip(t / d, 0, 1) ** 1.4; f = f * (1 + .006 * np.sin(TAU * 7 * t)); a = np.zeros(len(t))
        for k, g in ((1, 1), (2, .62), (3, .45), (4, .22), (5, .16), (7, .07)): a += g * (nada(f * k) + .7 * nada(f * k * 1.012, fase=k))
        a = np.tanh(.9 * a) * lambat(d, b, 24, .75, 1); m = np.zeros(len(t)); fm = 96.
        for k in range(1, 12): m += nada(np.full(len(t), fm * k * (1 + .002 * k % .01)), fase=k * 1.7) / k ** .7
        m = np.tanh(1.2 * m) * (.7 + .3 * np.sin(TAU * 32 * t)); return .50 * a + .55 * saring(m, 70, 1800, 1) + .25 * saring(der(d, b + 9), 400, 3000, 1)
    return s
def siul(d, b=1, f0=2100., f1=820.):                     # bom jatuh
    t = T(d); u = t / d; f = f0 + (f1 - f0) * u ** 1.2; return tutup((nada(f * (1 + .004 * np.sin(TAU * 11 * t))) + .35 * nada(f * 1.51) + .5 * saring(der(d, b), 900, 3200, 1)) * (.12 + .88 * u ** 1.7), .05, .012)
# ---------- api, air, uap ----------
def api(d, b=1, ramai=1.):  # api menyala dan berderak; ramai = banyaknya letupan
    g = rg(b); x = .55 * coklat(d, b, 210) * lambat(d, b + 1, 5, .5, 1) * .5 + .10 * saring(der(d, b + 2), 500, 2600, 1) * lambat(d, b + 3, 9, .3, 1)
    for _ in range(int(d * 34 * ramai)):
        i = N(d * g.random()); L = .004 + .016 * g.random(); f = 700 + 4300 * g.random() ** 1.5; q = saring(g.standard_normal(N(L * 4)), f * .7, f * 1.4, 1) * turun(L * 4, L); q = q[:len(x) - i]; x[i:i + len(q)] += q * (g.pareto(2.2) + .3) * .55
    return tutup(np.tanh(x * 1.1), .25, .35)
def selang(d, b=1): return tutup(saring(der(d, b), 700, 6500, 1) * lambat(d, b + 1, 13, .75, 1) * .5 + saring(der(d, b + 2), 180, 900, 1) * lambat(d, b + 3, 22, .3, 1) * .8, .08, .25)  # air menyembur deras dari selang, pipa, atau lubang
def desis(d, b=1): return tutup(saring(der(d, b), 2200, 9000, 1) * lambat(d, b + 1, 6, .6, 1), .15, .5)  # uap atau udara bocor mendesis
def laut(d, b=1, besar=1.):  # ombak dan laut lepas; besar = tinggi ombaknya
    e = lambat(d, b + 1, .55, .35, 1); return tutup(coklat(d, b, 420) * e * .33 * besar + saring(der(d, b + 2), 700, 3800, 1) * lambat(d, b + 3, .8, .05, .30), .3, .4)
def belah(d, b=1): return tutup(saring(der(d, b), 250, 3200, 1) * lambat(d, b + 1, 3, .55, 1) + .3 * coklat(d, b + 2, 200), .25, .4)   # haluan membelah air
def gemericik(d, b=1, laju=22):  # air mengalir, percikan, atau puing kecil jatuh; laju = rapatnya
    g = rg(b); x = .25 * saring(der(d, b), 250, 1400, 1) * lambat(d, b + 1, 8, .3, 1)
    for _ in range(int(d * laju)): i = N(d * g.random()); L = .03 + .07 * g.random(); f = 260 + 900 * g.random(); q = nada(f * (1 + 1.2 * T(L) / L)) * turun(L, L * .35, .004); q = q[:len(x) - i]; x[i:i + len(q)] += q * g.random() * .5
    return tutup(x, .15, .3)
# ---------- besi ----------
def erang(d, b=1, f=70., kuat=1.):                       # lambung kapal mengerang (stick-slip lewat resonansi pelat) (dinilai user kurang: episode baru pakai derit_baja, derit_engsel, atau derit_kayu di bahan.py)
    g = rg(b); t = T(d); fr = f * lambat(d, b, 3, .72, 1.35); s = np.sign(nada(fr)) * .6 + nada(fr * 2.01) * .4; s = s * lambat(d, b + 1, 7, .1, 1) ** 1.6 + .25 * der(d, b + 2) * lambat(d, b + 3, 11, 0, 1) ** 3
    F = np.array([128, 211, 342, 517, 806, 1240, 1710]) * (1 + .05 * g.standard_normal(7)); return tutup(norm(np.tanh(kuat * 1.4 * norm(reso(s, F, 16), 2))), .12, .5)
def sobek(d, b=1):                                       # pelat besi sobek
    g = rg(b); x = np.zeros(N(d)); t = 0.
    while t < d - .05:
        L = .02 + .05 * g.random(); q = der(L * 3, g.integers(1e6)) * turun(L * 3, L, .001); i = N(t); q = q[:len(x) - i]; x[i:i + len(q)] += q * (.35 + .65 * g.random()); t += .012 + .05 * g.random() * (1.5 - t / d)
    F = np.array([420, 760, 1130, 1730, 2490, 3600]) * (1 + .06 * g.standard_normal(6)); return tutup(norm(np.tanh(2.2 * norm(reso(x, F, 9), 1.6)) + .5 * norm(saring(x, 90, 380))) * np.linspace(1, .55, N(d)), .004, .25)
def denting(b=1, F=(410, 933, 1480, 2210, 3070), tau=.35): d = tau * 5; return norm(sum(nada(f, d) * turun(d, tau / (1 + .5 * i), .001) / (1 + .5 * i) for i, f in enumerate(F)) + .5 * saring(der(d, b), 1500) * turun(d, .006, .0004))  # logam berdenting; F = nada, tau = panjang gaung (kunci, gelas, lonceng)
def gedebuk(b=1, f=62., tau=.16): d = tau * 7; return norm(np.tanh(1.8 * (nada(f * (1 + .9 * np.exp(-T(d) * 26))) * turun(d, tau, .002) + .6 * saring(der(d, b), 60, 700) * turun(d, tau * .4, .001))))  # benda berat jatuh atau membentur; f kecil = makin berat
def mesin(d, b=1, rpm=lambda u: 1. + 0 * u):              # mesin kapal: hentak + dengung; rpm(u) 0..1
    t = T(d); k = rpm(t / d); ph = np.cumsum(2.6 * k) / SR; h = np.exp(-((ph % 1) * 7)) * np.minimum(1, k * 2); x = saring(der(d, b), 60, 520) * h * 1.6 + nada(np.maximum(1, 47 * k)) * np.minimum(1, k * 1.6) * .55 + nada(np.maximum(1, 94 * k)) * k * .3 + saring(der(d, b + 1), 900, 2600, 1) * h * .25 * k
    return tutup(np.tanh(x), .12, .2)
def pompa(d, b=1, laju=2.2):  # pompa kapal bekerja berulang
    x = np.zeros(N(d)); t = 0.
    while t < d - .3: q = gedebuk(b + int(t * 100), 74, .06) * .8; i = N(t); q = q[:len(x) - i]; x[i:i + len(q)] += q; q = desis(.16, b + 7) * .30; i = N(t + .20); q = q[:max(0, len(x) - i)]; x[i:i + len(q)] += q; t += 1 / laju
    return tutup(x + .5 * gemericik(d, b + 3, 30), .1, .3)
# ---------- orang & benda kecil ----------
def sorak(d, b=1, n=54):  # banyak orang bersorak; n = jumlah orang (dinilai user kurang: episode baru pakai sorai, teriakan, atau gumam_orang di bahan.py)
    g = rg(b); x = np.zeros(N(d))
    for i in range(n):
        L = .7 + 1.4 * g.random(); a = max(0, (d - L) * g.random() if i > n * .45 else .35 * g.random()); f = (118 + 95 * g.random()) if g.random() < .6 else (215 + 150 * g.random()); t = T(L); u = t / L
        p = f * (1 + .32 * np.sin(PI_ * np.minimum(1, u * 1.35)) + .012 * np.sin(TAU * (5 + g.random() * 2) * t + i)) * (1 + .01 * lambat(L, b * 77 + i, 25, -1, 1)); s = np.zeros(len(t))
        for k in range(1, 22): s += nada(p * k, fase=k * i) / k ** .75
        s += .4 * der(L, b * 91 + i); m = g.integers(3); A = [(720, 1180, 2550), (520, 1850, 2600), (440, 900, 2450)][m]; q = saring(s, A[0] * .8, A[0] * 1.25, 1) + .8 * saring(s, A[1] * .86, A[1] * 1.16, 1) + .38 * saring(s, A[2] * .88, A[2] * 1.14, 1)
        q = norm(q) * np.minimum(1, t / .09) * np.clip((L - t) / (.45 * L), 0, 1); k = N(a); q = q[:len(x) - k]; x[k:k + len(q)] += q * (.35 + .65 * g.random())
    y = np.zeros(N(d))
    for _ in range(int(d * 75)): i = N(d * g.random()); q = saring(g.standard_normal(N(.03)), 700 + 500 * g.random(), 1900 + 1600 * g.random(), 1) * turun(.03, .005, .0005); q = q[:len(y) - i]; y[i:i + len(q)] += q * (.3 + .7 * g.random())
    return tutup(norm(norm(x) + .55 * norm(y)), .12, .7)
PI_ = np.pi
def dering(d, b=1): t = T(d); return tutup((nada(1330, d) + .7 * nada(1710, d) + .4 * nada(2890, d) + .3 * nada(4020, d)) * (.35 + .65 * np.abs(np.sin(TAU * 11 * t)) ** .6), .004, .18)  # alarm atau bel berdering
def corong(d, b=1):                                      # suara orang di ujung telepon, tanpa kata (dinilai user kurang: episode baru pakai telepon di bahan.py)
    t = T(d); f = 150 * lambat(d, b, 4, .85, 1.35); s = sum(nada(f * k, fase=k) / k ** .6 for k in range(1, 18)); s = s * (np.sin(TAU * 3.6 * t + .8 * np.sin(TAU * .9 * t)) > -.3) * lambat(d, b + 1, 9, .2, 1); return tutup(np.tanh(2 * saring(reso(s, lambda_F(b), 5), 420, 2900, 2)), .02, .05)
def lambda_F(b): return [620, 1250, 2100]
def langkah(n, laju=.5, b=1):  # langkah sepatu; n = jumlah, laju = jeda
    x = np.zeros(N(n * laju + .3))
    for i in range(n): q = gedebuk(b + i, 105, .025) * .6; k = N(i * laju); x[k:k + len(q)] += q; q = reso(der(.06, b + i + 50), [880, 1650, 2700], 14) * turun(.06, .012); x[k:k + len(q)] += q * .9
    return x
def camar(b=1): d = .42; t = T(d); u = t / d; f = 1500 + 900 * np.sin(PI_ * u ** .7) - 500 * u; return tutup(sum(nada(f * k) / k ** 1.3 for k in (1, 2, 3)) * (.6 + .4 * np.sin(TAU * 28 * t)), .03, .12)  # satu teriakan burung camar
def kertas(b=1, d=.28): return tutup(saring(der(d, b), 1200, 7000, 1) * lambat(d, b + 1, 40, 0, 1) ** 2, .02, .1)  # kertas digeser atau dibalik
# ---------- pesawat baling-baling, tembakan, kaca (042) ----------
def radial(d, b=1, f0=56., rpm=lambda u: 1. + 0 * u, kasar=.5):  # mesin bintang: letupan silinder + baling-baling; f0 = letupan/dtk; rpm(u) pengali nada
    t = T(d); k = np.broadcast_to(np.asarray(rpm(t / d), float), t.shape); out = 0
    for e, (m, g) in enumerate(((1, 1), (1.013, .8))):        # dua mesin tidak pernah persis sama: nadanya mengayun
        ph = np.cumsum(f0 * m * k * (1 + .012 * (lambat(d, b + e, 7) - .5))) / SR; a = np.zeros(len(t))
        for h in range(1, 15): a += np.cos(TAU * h * ph + h * h * .7) / h ** (.55 + .3 * (1 - kasar))
        out = out + g * np.tanh(.8 * a) * (.75 + .25 * np.cos(TAU * ph / 3 + e))
    x = np.tanh(saring(out, 45, 2600, 1) + .30 * saring(der(d, b + 9), 200, 2600, 1) * (.6 + .4 * np.cos(TAU * np.cumsum(f0 * .5 * k) / SR))); return tutup(saring(x, None, 330) + .10 * x, .08, .15)
def pemburu(b=1, f0=104.): return lambda d: radial(d, b, f0, kasar=.9) * 5 + .22 * saring(der(d, b + 3), 900, 5000, 1)   # mesin pesawat pemburu, sumber untuk lewat()
def lintas(b=1, lama=1.6, dekat=9., v=130., f0=104., pas=.5):  # pesawat lewat; titik terdekat di pas*lama
    t = T(lama) - lama * pas; return tutup(lewat(np.sqrt((t * v) ** 2 + dekat ** 2), pemburu(b, f0), 20), .12, .2)
def senapan(d, b=1, laju=12.5, berat=1.):                # senapan mesin berat 12,7 mm: ledakan pendek, tiap peluru sedikit beda, gema badan
    n = max(1, int(d * laju)); x = np.zeros(N(d + .7)); g = rg(b)
    for i in range(n):
        q = .34; r = der(q, b * 53 + i); w = np.tanh(3.4 * (.9 * saring(r, 1400) * turun(q, .007, .0003) + 1.5 * saring(r, 220, 1700) * turun(q, .030, .0006) + 1.25 * berat * nada(128 * np.exp(-T(q) * 26) + 58) * turun(q, .042, .001)))
        k = N(i / laju + .003 * g.random()); x[k:k + len(w)] += w * (.82 + .18 * g.random())
        s = N(i / laju + .038); c = reso(der(.05, b * 59 + i), [2300, 3900], 22) * turun(.05, .008); x[s:s + len(c)] += .6 * c
    return tutup(norm(np.tanh(1.2 * x)), .001, .3)
def kena(b=1, n=6, laju=.055):                           # peluru menembus kulit aluminium: tok tajam + dengung pelat (dinilai user kurang: episode baru pakai tembus_pelat di bahan.py)
    d = n * laju + .5; x = np.zeros(N(d)); g = rg(b)
    for i in range(n):
        q = .30; w = 1.2 * saring(der(q, b * 61 + i), 900, 6000) * turun(q, .008, .0003) + .8 * nada(190 + 90 * g.random(), q) * turun(q, .03, .001) + .5 * reso(der(q, b * 67 + i), [820 + 300 * g.random(), 2100 + 600 * g.random()], 18) * turun(q, .06)
        k = N(i * laju * (.7 + .6 * g.random())); w = np.tanh(2 * w); x[k:k + len(w)] += w * (.6 + .4 * g.random())
    return tutup(norm(x), .001, .2)
def kaca(b=1, besar=1.):                                 # kaca pecah: hentakan lalu serpihan berjatuhan
    d = 1.6; g = rg(b); x = 1.3 * saring(der(d, b), 1500) * turun(d, .03, .0005) + .8 * saring(der(d, b + 1), 300, 1800) * turun(d, .05, .001)
    for _ in range(int(60 * besar)):
        i = N(.02 + 1.1 * g.random() ** 1.8); f = 2200 + 5200 * g.random(); q = .14; w = (nada(f, q) + .6 * nada(f * 1.53, q)) * turun(q, .012 + .03 * g.random(), .0005) * g.random() * .35; x[i:i + len(w)] += w[:len(x) - i]
    return tutup(norm(x), .001, .2)
def jepret(b=1): x = np.zeros(N(.55)); [x.__setitem__(slice(N(a), N(a) + len(w)), x[N(a):N(a) + len(w)] + w * v) for a, v, w in ((0, 1, denting(b, (900, 2100, 3700), .02)), (.05, .6, denting(b + 1, (640, 1500, 2900), .025)), (.17, .5, saring(der(.24, b + 2), 700, 3600, 1) * np.abs(np.sin(np.linspace(0, 38, N(.24)))) ** 2 * .8), (.42, .7, denting(b + 3, (520, 1300, 2500), .02)))]; return norm(x)   # rana + film digulung
def jantung(b=1): x = np.zeros(N(.8)); [x.__setitem__(slice(N(a), N(a) + len(w)), x[N(a):N(a) + len(w)] + w * v) for a, v, w in ((0, 1, gedebuk(b, 52, .055)), (.26, .7, gedebuk(b + 1, 46, .06)))]; return norm(x)  # satu detak jantung (lub-dub)
def angin(d, b=1, siulan=.4): return tutup(saring(der(d, b), 180, 1500, 1) * lambat(d, b + 1, 4, .5, 1) + siulan * reso(der(d, b + 2), [610, 930], 14) * lambat(d, b + 3, 2.2, 0, 1) ** 2, .08, .2)  # angin; siulan = kerasnya lengking
def decit(d, b=1): t = T(d); return tutup(np.tanh(1.4 * nada(980 * (1 - .25 * t / d) * (1 + .02 * (lambat(d, b, 30) - .5)))) * .4 * lambat(d, b + 1, 26, .2, 1) + saring(der(d, b + 2), 700, 3600, 1) * lambat(d, b + 3, 30, .4, 1), .01, .2)  # ban atau rem berdecit
# ---------- keras yang seragam ----------
# alas (bunyi terus-menerus) disamakan RMS-nya, jadi v di resep = keras relatif yang bisa dibandingkan; hentakan disamakan puncaknya
def _alas(f, r):
    def g(*a, **k): x = f(*a, **k); return x * r / (np.sqrt(np.mean(x ** 2)) + 1e-9)
    return g
api, selang, desis, laut, belah, gemericik, mesin, pompa, corong = [_alas(f, .045) for f in (api, selang, desis, laut, belah, gemericik, mesin, pompa, corong)]
erang = _alas(erang, .085)
radial, angin, decit = _alas(radial, .022), _alas(angin, .006), _alas(decit, .030)
# ---------- meja campur ----------
class Campur:
    def __init__(s, dur): s.x = np.zeros((2, N(dur) + SR * 6)); s.g = np.zeros((2, N(dur) + SR * 6)); s.dur = dur; s.log = []; s.tekan = np.ones(N(dur) + SR * 6)
    def __call__(s, t, y, v=1., pan=0., gema=.12, nama=''):
        i = int(t * SR); y = np.asarray(y); 
        if i < 0: y = y[-i:]; i = 0
        y = y[:max(0, s.x.shape[1] - i)]; a = (pan + 1) * PI_ / 4; L, R = np.cos(a) * 1.414, np.sin(a) * 1.414
        s.x[0, i:i + len(y)] += y * v * L; s.x[1, i:i + len(y)] += y * v * R; s.g[0, i:i + len(y)] += y * v * gema * L; s.g[1, i:i + len(y)] += y * v * gema * R; s.log.append((t, nama, v))
    def redam(s, t, lama=.9, ke=.35):                    # sunyikan semua yang sudah ditaruh sesaat (sebelum ledakan, atau sesudahnya)
        i, n = N(t), N(lama); s.tekan[i:i + n] = np.minimum(s.tekan[i:i + n], np.interp(np.arange(n), [0, n * .12, n * .6, n], [1, ke, ke, 1]))
    def diam(s, t, lama=.4, ke=.05):                      # sunyi sungguhan: gemanya ikut diam (redam hanya menekan bunyinya, ekor gema hantaman tetap menutupi kata). Untuk kata pelan tepat sesudah ledakan
        if not hasattr(s, 'sunyi'): s.sunyi = np.ones(s.x.shape[1])
        i, n = N(t), N(lama); s.sunyi[i:i + n] = np.minimum(s.sunyi[i:i + n], np.interp(np.arange(n), [0, n * .12, n * .7, n], [1, ke, ke, 1]))
    def minggir(s, f, dB=8., bebas=()):                  # selama kata diucapkan, nada 350 Hz ke atas turun dB; dentum rendah tetap. bebas: [(a, z)] detik yang tidak disentuh
        e = np.zeros(s.x.shape[1])
        for k in json.loads(open(f).read().split('window.KATA=')[1].rstrip().rstrip(';')):
            if not any(a <= k['t0'] < z for a, z in bebas): e[N(max(0, k['t0'] - .03)):N(k['t1'] + .02)] = 1
        m = N(.05); e = np.convolve(e, np.hanning(m) / np.hanning(m).sum(), 'same'); s.sisih = 10 ** (-dB * e / 20)
    def simpan(s, f, puncak=.97):
        s.x *= s.tekan
        if hasattr(s, 'sisih'):
            for q in (s.x, s.g): lo = np.stack([saring(c, None, 350, 2) for c in q]); q[:] = lo + (q - lo) * s.sisih
        g = rg(5); n = N(2.0); ir = np.stack([saring(g.standard_normal(n), 120, 3400, 1) * np.exp(-T(2.0) / .5) for _ in range(2)]); ir /= np.sqrt((ir ** 2).sum(1, keepdims=True))
        y = s.x + np.stack([fftconvolve(s.g[c], ir[c])[:s.x.shape[1]] for c in (0, 1)]) * 2.2; y = y * s.sunyi[:y.shape[1]] if hasattr(s, 'sunyi') else y; y = y[:, :N(s.dur)]; y[:, -N(.8):] *= np.linspace(1, 0, N(.8)); y = np.tanh(y * .9) ; y *= puncak / np.abs(y).max()
        import wave; w = wave.open(f, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y.T * 32767).astype('<i2').tobytes()); w.close(); print(f'{f}: {s.dur:.2f} dtk, {len(s.log)} bunyi')
def kata(f):
    W = json.loads(open(f).read().split('window.KATA=')[1].rstrip().rstrip(';'))
    def kt(w, n=0):
        L = [k for k in W if re.sub('[^a-z0-9-]', '', k['w'].lower()) == w]
        if len(L) <= n: raise SystemExit(f'kata tidak ada: {w} ke-{n}')
        return L[n]['t0']
    return kt
