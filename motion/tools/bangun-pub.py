"""Rakit pratinjau mandiri satu file (untuk artefak claude.ai) dari folder kerja motion-format yang sudah `mf.py rakit`.
- three/gsap/kata/chars di-inline; audio assets/audio/*.mp3 jadi blob: URL (data: besar sering bisu di Safari/iOS)
- tombol "Ketuk untuk putar" + buka kunci audio di dalam ketukan; VO jadi jam induk (timeline ikut posisi VO)
Pakai: python3 tools/bangun-pub.py <folder-kerja> <keluaran.html> [judul tambahan]"""
import base64, re, sys, pathlib
D, OUT = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]); EXTRA = sys.argv[3] if len(sys.argv) > 3 else ''
h = (D / 'index.html').read_text()
inl = lambda n: '<script>' + (D / n).read_text().replace('</script', '<\\/script') + '</script>'
for n in ['three.min.js', 'gsap.min.js', 'chars.js', 'chars3d.js']:
    h = h.replace(f'<script src="{n}"></script>', inl(n) if (D / n).exists() else '', 1)
srcs = sorted(set(re.findall(r"src: '(assets/audio/[^']+\.mp3)'", h)))
au = {f'a{i}': base64.b64encode((D / s).read_bytes()).decode() for i, s in enumerate(srcs)}
aud = ('<script>window.__AU=(()=>{const D={' + ','.join(f'{k}:"{v}"' for k, v in au.items()) + '};const o={};for(const k in D){const s=atob(D[k]),b=new Uint8Array(s.length);'
       'for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);o[k]=URL.createObjectURL(new Blob([b],{type:"audio/mpeg"}));}return o;})();</script>')
h = re.sub(r'<script src="kata\.js"[^>]*></script>', lambda m: inl('kata.js') + aud, h, count=1)
for i, s in enumerate(srcs): h = h.replace(f"src: '{s}'", f"src: window.__AU.a{i}")
probe = re.search(r"  const probe=EV\.find.*?\n.*?\n", h).group(0)
h = h.replace(probe, r"""  const tap=document.createElement('button');tap.id='tapPutar';tap.textContent='▶  Ketuk untuk putar (dengan suara)';
  tap.style.cssText='position:fixed;inset:0;margin:auto;width:min(78vw,420px);height:64px;border:0;border-radius:32px;background:rgba(10,12,16,.82);color:#f4ead2;font:600 18px/1 system-ui,sans-serif;z-index:99;cursor:pointer;box-shadow:0 8px 30px rgba(0,0,0,.45)';
  document.body.appendChild(tap);
  const go=ev=>{ev&&ev.preventDefault&&ev.preventDefault();removeEventListener('keydown',go);tap.remove();
    try{if(navigator.audioSession)navigator.audioSession.type='playback';}catch(_){}
    EV.forEach(e=>{try{e.el.muted=false;const p=e.el.play();if(p&&p.catch)p.catch(()=>{});e.el.pause();e.el.currentTime=0;}catch(_){}});
    start();};
  tap.addEventListener('click',go);addEventListener('keydown',go);
""", 1)
old_ev = "if(e.at>=lastT&&e.at<t&&t-e.at<.25){e.el.volume=e.vol;e.el.currentTime=0;e.el.play().catch(()=>{});}"
assert old_ev in h
h = h.replace(old_ev, "if(e.at>=lastT&&e.at<t){e.el.volume=e.vol;e.el.currentTime=Math.max(0,t-e.at);e.el.play().catch(()=>{});}", 1)
h = h.replace('let live=false,lastT=0;', """const VO0=EV.find(e=>P.vo.length&&e.el.src===P.vo[0].src);gsap.ticker.lagSmoothing(0);
gsap.ticker.add(()=>{if(!live||tl.paused()||!VO0||VO0.el.paused||VO0.el.ended)return;const want=VO0.at+VO0.el.currentTime,d=want-tl.time();if(Math.abs(d)>.12&&want<DUR-.2){lastT=want;tl.time(want);}});
let live=false,lastT=0;""", 1)
if EXTRA: h = re.sub(r'</title>', f' {EXTRA}</title>', h, count=1)
if 'claude:search' not in h:
    t = re.search(r'<title>(.*?)</title>', h).group(1)
    h = h.replace('</title>', f'</title>\n<meta name="claude:search" content="{t}. Video animasi vertikal 3D sinematik seri Opa Jenderal dengan narasi, efek suara, dan subtitle per kata. Ketuk untuk memutar.">', 1)
OUT.parent.mkdir(parents=True, exist_ok=True); OUT.write_text(h); print(OUT, OUT.stat().st_size)
