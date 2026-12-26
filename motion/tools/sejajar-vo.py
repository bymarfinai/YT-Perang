"""Cocokkan waktu tiap kata dari VO yang naskahnya sudah pasti → episodes/<EP>/words.json (gratis, tanpa kredit ElevenLabs).
Khusus VO bahasa INGGRIS (model bawaan pocketsphinx). Butuh ffmpeg dan `pip install pocketsphinx` di venv di luar repo.
Pakai (dari root YT-Perang): <venv>/bin/python motion/tools/sejajar-vo.py <EP> [kata=FONEM ARPABET …]
  Naskah: episodes/<EP>/narasi.txt; suara: episodes/<EP>/voice.mp3. Kata yang tidak dikenal dicetak; beri cara bacanya, mis. "fokker=F AA K ER".
Baris BEBAS = hasil dengar tanpa contekan naskah: baca sekilas, pastikan tidak ada kalimat yang hilang atau salah ucap."""
import json, pathlib, re, subprocess, sys
from pocketsphinx import Decoder
EP = pathlib.Path(__file__).resolve().parents[2] / 'episodes' / sys.argv[1]
asli = (EP / 'narasi.txt').read_text(encoding='utf-8').split(); norm = [re.sub(r"[^a-z']", '', w.lower().replace('’', "'")) for w in asli]
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(EP / 'voice.mp3'), '-ar', '16000', '-ac', '1', '-f', 's16le', '-'], capture_output=True, check=True).stdout
d = Decoder(samprate=16000, loglevel='FATAL', beam=1e-80, wbeam=1e-60, pbeam=1e-80)
for a in sys.argv[2:]:
    k, f = a.split('=', 1)
    if d.lookup_word(k) is None: d.add_word(k, f, True)
asing = sorted({w for w in norm if d.lookup_word(w) is None})
if asing: sys.exit('kata tidak dikenal, beri cara bacanya: ' + ', '.join(asing))
d.set_align_text(' '.join(norm)); d.start_utt(); d.process_raw(raw, full_utt=True); d.end_utt()
seg = [(re.sub(r'\(\d+\)', '', s.word), s.start_frame / 100, (s.end_frame + 1) / 100) for s in d.seg() if s.word[0] not in '<[']
if [s[0] for s in seg] == norm[:-1]:   # kata penutup yang pendek ("it", "him") kadang menempel ke kata sebelumnya: bagi dua
    w, x, y = seg[-1]; m = x + (y - x) * .55; seg[-1] = (w, x, m); seg.append((norm[-1], m, y + .12))
if [s[0] for s in seg] != norm: sys.exit(f'tidak cocok: {len(seg)} kata terdengar, {len(norm)} kata di naskah')
(EP / 'words.json').write_text(json.dumps([[a, round(s[1], 3), round(s[2], 3)] for a, s in zip(asli, seg)], ensure_ascii=False))
b = Decoder(samprate=16000, loglevel='FATAL'); b.start_utt(); b.process_raw(raw, full_utt=True); b.end_utt()
print(len(seg), 'kata cocok, akhir', seg[-1][2], '\nBEBAS:', b.hyp().hypstr if b.hyp() else '-')
