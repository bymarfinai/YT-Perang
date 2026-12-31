#!/usr/bin/env python3
"""Potong data alam untuk peta kertas (tools/forma/kit-peta-cerita.mjs) dan simpan ke tools/forma/gambar/peta-cerita.json.
  python tools/forma/gambar/potong-peta.py <folder data> <id…>      butuh shapely, pillow, numpy
Sumber: garis pantai, pulau kecil, sungai, danau = Natural Earth 1:10 juta (domain publik); gunung = ketinggian Terrain Tiles (AWS Open Data: SRTM, ETOPO1, GMTED).
<folder data> di luar repo; berkas yang belum ada diunduh ke sana. Hanya id yang disebut yang ditulis ulang; peta lama tidak disentuh.
Isi tiap peta: kotak [bujur0, lintang0, bujur1, lintang1]; darat, danau = cincin titik; sungai = cincin pita; kisi = [x, y, panjang, tegak]; gunung = [x, y, besar]. Titik dalam meter di lembar 0,84 × 0,56, tengah = 0."""
import io, json, math, os, sys, urllib.request
import numpy as np
from PIL import Image
from shapely.geometry import shape, box, Point, LineString, Polygon
from shapely.ops import unary_union, linemerge
W, H = .84, .56
# Danau hanya digambar kalau diminta (danau=1): banyak danau di data ini waduk yang baru ada sesudah tahun ceritanya. hindari = jalur rute, tanpa tanda gunung di dekatnya.
# id: (bujur tengah, lintang bawah, lintang atas, pilihan). Lebar bujur dihitung supaya bentuknya tidak gepeng di lintang itu.
PETA = {
    'singapura-australia': (111.5, -25.2, 3.6, dict(sungai=0, gunung=0, terkecil=1.2e-6)),
    'hanoi-laos': (104.3, 17.3, 23.3, dict(sungai=7, gunung=62, terkecil=3e-6, hindari=[(105.85, 21.55), (104.75, 20.85), (103.55, 20.1)])),
}
SITUS = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/'


def buka(folder, nama):
    f = f'{folder}/{nama}.geojson'
    if not os.path.exists(f):
        urllib.request.urlretrieve(SITUS + nama + '.geojson', f)
    return json.load(open(f))['features']


def tinggi(folder, k):
    """ketinggian (meter) di kotak k: larik lintang menurun × bujur, plus fungsi letak"""
    z = max(4, min(9, int(math.log2(360 / (k[2] - k[0]))) + 2))
    n = 2 ** z
    X = lambda b: (b + 180) / 360 * n
    Y = lambda l: (1 - math.asinh(math.tan(math.radians(l))) / math.pi) / 2 * n
    x0, x1, y0, y1 = int(X(k[0])), int(X(k[2])), int(Y(k[3])), int(Y(k[1]))
    A = np.zeros(((y1 - y0 + 1) * 256, (x1 - x0 + 1) * 256))
    for i in range(x0, x1 + 1):
        for j in range(y0, y1 + 1):
            f = f'{folder}/t-{z}-{i}-{j}.png'
            if not os.path.exists(f):
                urllib.request.urlretrieve(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{i}/{j}.png', f)
            q = np.asarray(Image.open(f).convert('RGB')).astype(float)
            A[(j - y0) * 256:(j - y0 + 1) * 256, (i - x0) * 256:(i - x0 + 1) * 256] = q[..., 0] * 256 + q[..., 1] + q[..., 2] / 256 - 32768
    return lambda b, l: A[min(A.shape[0] - 1, max(0, int((Y(l) - y0) * 256))), min(A.shape[1] - 1, max(0, int((X(b) - x0) * 256)))]


def potong(folder, id):
    bt, l0, l1, o = PETA[id]
    lb = (l1 - l0) * W / H / math.cos(math.radians((l0 + l1) / 2))
    k = [round(bt - lb / 2, 3), l0, round(bt + lb / 2, 3), l1]
    B = box(*k)
    T = lambda p: [round(((p[0] - k[0]) / lb - .5) * W, 5), round(((p[1] - l0) / (l1 - l0) - .5) * H, 5)]
    lem = (l1 - l0) / H   # derajat per meter lembar
    halus = .0009 * lem
    poli = lambda g: [g] if g.geom_type == 'Polygon' else [q for q in getattr(g, 'geoms', []) if q.geom_type == 'Polygon']
    darat = unary_union([shape(f['geometry']).buffer(0).intersection(B) for n in ('ne_10m_land', 'ne_10m_minor_islands') for f in buka(folder, n) if shape(f['geometry']).intersects(B)])
    danau = [shape(f['geometry']).buffer(0).intersection(B) for f in (buka(folder, 'ne_10m_lakes') if o.get('danau') else []) if shape(f['geometry']).intersects(B)]
    danau = [q for g in danau for q in poli(g) if q.area / lem ** 2 > 1.5e-5]
    for d in danau:
        darat = darat.difference(d.buffer(0))   # danau = lubang di daratan; kertas lautnya kelihatan
    cincin, lubang = [], []
    for q in poli(darat):
        if q.area / lem ** 2 < o['terkecil']:
            continue
        s = q.simplify(halus)
        if s.is_empty or s.geom_type != 'Polygon':
            continue
        cincin.append([T(p) for p in list(s.exterior.coords)[:-1]])
        lubang += [[T(p) for p in list(r.coords)[:-1]] for r in s.interiors if len(r.coords) > 4]
    hasil = dict(kotak=k, darat=cincin)
    if lubang:
        hasil['danau'] = lubang
    # garis kisi hanya di laut: [x, y, panjang, tegak?]
    st, D2, hasil['kisi'] = next(s for s in (.1, .25, .5, 1, 2, 5, 10, 20) if lb / s < 9), unary_union([Polygon(c).buffer(0) for c in cincin]), []
    for tegak, a0, a1 in ((1, k[0], k[2]), (0, l0, l1)):
        v = math.ceil(a0 / st) * st
        while v < a1:
            x, y = T((v, l0)) if tegak else T((k[0], v))
            g = LineString([(x, -H / 2), (x, H / 2)] if tegak else [(-W / 2, y), (W / 2, y)]).difference(D2)
            for q in (g.geoms if hasattr(g, 'geoms') else [g]):
                if q.length > .002:
                    hasil['kisi'].append([*[round(c, 5) for c in q.centroid.coords[0]], round(q.length, 5), tegak])
            v += st
    if o['sungai']:
        L = []
        for f in buka(folder, 'ne_10m_rivers_lake_centerlines'):
            if f['geometry'] and f['properties']['scalerank'] <= o['sungai'] and 'Lake' not in f['properties']['featurecla']:
                g = shape(f['geometry']).intersection(B)
                L += [q for q in (g.geoms if hasattr(g, 'geoms') else [g]) if q.geom_type == 'LineString' and not q.is_empty]
        m = linemerge(L) if len(L) > 1 else L[0]
        # tiap sungai jadi satu pita utuh selebar 1,7 mm; sudutnya ditumpulkan dua kali (Chaikin)
        G = []
        for q in (m.geoms if hasattr(m, 'geoms') else [m]):
            if q.length / lem < .02:
                continue
            P = [T(p) for p in q.simplify(halus * .9).coords]
            for _ in range(2):
                P = [P[0]] + [[A[i] * u + C[i] * (1 - u) for i in (0, 1)] for A, C in zip(P, P[1:]) for u in (.75, .25)] + [P[-1]]
            G.append(LineString(P))
        pita = unary_union(G).buffer(.00085, quad_segs=2).intersection(box(-W / 2, -H / 2, W / 2, H / 2)).simplify(.00006)
        garis = unary_union(G)
        hasil['sungai'] = [[[round(v, 5) for v in p] for p in list(q.exterior.coords)[:-1]] for q in poli(pita)]
    if o['gunung']:
        h, calon, d = tinggi(folder, k), [], .012 * lem
        air = garis if o['sungai'] else None
        for i in range(int(lb / d)):
            for j in range(int((l1 - l0) / d)):
                b, l = k[0] + (i + .5) * d, l0 + (j + .5) * d
                C = [(h(b + a * d / 3, l + c * d / 3), b + a * d / 3, l + c * d / 3) for a in (-1, 0, 1) for c in (-1, 0, 1)]
                q = max(C)
                if q[0] > o.get('mulai', 700):
                    calon.append((q[0], q[1], q[2]))
        calon.sort(reverse=True)
        pilih = []
        puncak = calon[0][0] if calon else 1
        jalur = LineString([T(p) for p in o['hindari']]) if o.get('hindari') else None
        for t, b, l in calon:
            x, y = T((b, l))
            if jalur is not None and jalur.distance(Point(x, y)) < .03:
                continue
            if len(pilih) >= o['gunung']:
                break
            if abs(x) > W / 2 - .02 or abs(y) > H / 2 - .02 or any(math.hypot(x - a, (y - c) * 1.3) < .034 for a, c, _ in pilih):
                continue
            if air is not None and air.distance(Point(x, y)) < .008 or not darat.contains(Point(b, l).buffer(.012 * lem)):
                continue
            pilih.append([x, y, round(.55 + .45 * t / puncak, 2)])
        hasil['gunung'] = pilih
    return hasil


if __name__ == '__main__':
    folder, F = sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), 'peta-cerita.json')
    D = json.load(open(F))
    for id in sys.argv[2:]:
        D[id] = q = potong(folder, id)
        print(id, q['kotak'], {n: len(q[n]) for n in ('darat', 'danau', 'sungai', 'gunung') if n in q}, 'titik', sum(map(len, q['darat'])))
    json.dump(D, open(F, 'w'), separators=(',', ':'))
