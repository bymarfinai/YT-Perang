"""words.json (VO asli ElevenLabs) → kata.js untuk subtitle motion-format.
Pakai (dari root YT-Perang): python3 motion/tools/kata-ep.py <EP> [geser=0.4]
Ejaan fonetis TTS dikembalikan lewat meta.json "fix" (mis. Goust → Ghost)."""
import json, pathlib, sys
YTP = pathlib.Path(__file__).resolve().parents[2]; EP = sys.argv[1]; G = float(sys.argv[2]) if len(sys.argv) > 2 else .4
src = YTP / 'episodes' / EP; meta = json.loads((src / 'meta.json').read_text())
fix = {k.lower(): v for k, v in (meta.get('fix') or {}).items()}
W = json.loads((src / 'words.json').read_text()); W = W['words'] if isinstance(W, dict) else W
out = []
for w in W:
    if w.get('type', 'word') != 'word': continue
    t = w['text']; inti = t.strip('.,!?;:…"\''); low = inti.lower()
    if low in fix: t = t.replace(inti, fix[low] if inti[:1].isupper() or True else fix[low])
    out.append({'w': t, 't0': round(w['start'] + G, 3), 't1': round(w['end'] + G, 3)})
dst = YTP / 'output/mf' / EP; dst.mkdir(parents=True, exist_ok=True)
(dst / 'kata.js').write_text(f'/* dari episodes/{EP}/words.json (VO asli), digeser +{G} dtk; ejaan fonetis dikembalikan lewat meta.json fix */\nwindow.KATA=' + json.dumps(out, ensure_ascii=False) + ';\n', encoding='utf-8')
print(len(out), 'kata, akhir', out[-1]['t1'])
