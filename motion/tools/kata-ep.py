"""words.json (VO asli ElevenLabs) → kata.js untuk subtitle motion-format.
Pakai (dari root YT-Perang): python3 motion/tools/kata-ep.py <EP> [geser=0.4]
Ejaan fonetis TTS dikembalikan lewat meta.json "fix" (mis. Goust → Ghost)."""
import json, pathlib, sys
YTP = pathlib.Path(__file__).resolve().parents[2]; EP = sys.argv[1]; G = float(sys.argv[2]) if len(sys.argv) > 2 else .4
src = YTP / 'episodes' / EP; meta = json.loads((src / 'meta.json').read_text())
fix = {k.lower(): v for k, v in (meta.get('fix') or {}).items()}
W = json.loads((src / 'words.json').read_text()); W = W['words'] if isinstance(W, dict) else W
# format lama [kata, mulai, selesai] (dipakai 024–038) → format ElevenLabs {text, start, end}
W = [{'text': w[0], 'start': w[1], 'end': w[2]} if isinstance(w, list) else w for w in W]
out = []
for w in W:
    if w.get('type', 'word') != 'word': continue
    t = w['text']; inti = t.strip('.,!?;:…"\''); low = inti.lower()
    if low in fix: t = t.replace(inti, fix[low] if inti[:1].isupper() or True else fix[low])
    if not t.strip('.,!?;:…"\'') and out:  # ejaan dipetakan ke '' (mis. Si Ai Ei → CIA '' ''): lebur ke kata sebelumnya
        out[-1]['t1'] = round(w['end'] + G, 3); out[-1]['w'] += t; continue
    out.append({'w': t, 't0': round(w['start'] + G, 3), 't1': round(w['end'] + G, 3)})
# gabung ejaan lisan jadi satu kata tampil: motion/episodes/<EP>/gabung.txt, baris "Si Ai Ei => CIA"
gb = YTP / 'motion/episodes' / EP / 'gabung.txt'
if gb.exists():
    for l in gb.read_text(encoding='utf-8').splitlines():
        if '=>' not in l: continue
        a, b = [x.strip() for x in l.split('=>')]; seq = a.split(); n = len(seq); i = 0
        while i <= len(out) - n:
            if [o['w'].strip('.,!?;:…').lower() for o in out[i:i + n]] == [q.lower() for q in seq]:
                ekor = out[i + n - 1]['w'][len(out[i + n - 1]['w'].rstrip('.,!?;:…')):]
                out[i:i + n] = [{'w': b + ekor, 't0': out[i]['t0'], 't1': out[i + n - 1]['t1']}]
            i += 1
dst = YTP / 'output/mf' / EP; dst.mkdir(parents=True, exist_ok=True)
(dst / 'kata.js').write_text(f'/* dari episodes/{EP}/words.json (VO asli), digeser +{G} dtk; ejaan fonetis dikembalikan lewat meta.json fix */\nwindow.KATA=' + json.dumps(out, ensure_ascii=False) + ';\n', encoding='utf-8')
print(len(out), 'kata, akhir', out[-1]['t1'])
