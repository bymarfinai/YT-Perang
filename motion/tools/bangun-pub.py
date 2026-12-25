"""Rakit pratinjau mandiri satu file (untuk artefak claude.ai) dari folder kerja motion-format yang sudah `mf.py rakit`.
- three/gsap/kata/chars di-inline; audio assets/audio/*.mp3 jadi blob: URL (data: besar sering bisu di Safari/iOS)
- tombol "Ketuk untuk putar" + buka kunci audio di dalam ketukan; VO jadi jam induk (timeline ikut posisi VO)
Pakai: python3 tools/bangun-pub.py <folder-kerja> <keluaran.html> [judul tambahan]"""
import base64, re, sys, pathlib
D, OUT = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]); EXTRA = sys.argv[3] if len(sys.argv) > 3 else ''
h = (D / 'index.html').read_text()
inl = lambda n: '<script>' + (D / n).read_text().replace('</script', '<\\/script') + '</script>'
BESAR = {n for n in ['glb-data.js', 'tentara-data.js'] if (D / n).exists() and (D / n).stat().st_size > 12e6}   # berkas > 12 MB ditaruh di samping HTML (batas halaman artefak 16 MB): terbitkan semuanya bersama
for n in BESAR: (OUT.parent / n).write_bytes((D / n).read_bytes()); print('di samping HTML:', n)
for n in ['three.min.js', 'gsap.min.js', 'GLTFLoader.js', 'glb-data.js', 'tentara-data.js', 'chars.js', 'chars3d.js']:
    if n in BESAR: continue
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
# --- pemutar: daftar adegan (window.BAB) + bar detik yang bisa digeser ---
UI_CSS = """<style>
#mfBar{position:fixed;left:0;right:0;bottom:0;z-index:90;background:linear-gradient(transparent,rgba(6,8,12,.92) 22%);padding:10px 12px 12px;font:600 13px/1.2 system-ui,sans-serif;color:#eee6d4;user-select:none}
#mfBab{display:flex;gap:6px;overflow-x:auto;padding:2px 0 8px;scrollbar-width:thin}
#mfBab button{flex:0 0 auto;border:1px solid rgba(240,220,170,.25);background:rgba(255,255,255,.06);color:#eee6d4;border-radius:16px;padding:6px 11px;font:600 12px/1 system-ui,sans-serif;cursor:pointer;white-space:nowrap}
#mfBab button b{color:#F0C75E;font-weight:700;margin-right:6px}
#mfBab button.on{background:#F0C75E;color:#1a1408;border-color:#F0C75E}#mfBab button.on b{color:#1a1408}
#mfRow{display:flex;align-items:center;gap:10px}
#mfPlay{width:38px;height:38px;border-radius:50%;border:0;background:#F0C75E;color:#1a1408;font:700 16px/1 system-ui;cursor:pointer;flex:0 0 auto}
#mfWrap{position:relative;flex:1;height:30px;display:flex;align-items:center}
#mfSeek{width:100%;margin:0;accent-color:#F0C75E;height:30px;cursor:pointer;position:relative;z-index:2;background:transparent}
#mfTicks{position:absolute;left:0;right:0;top:50%;height:12px;margin-top:-6px;pointer-events:none;z-index:1}
#mfTicks i{position:absolute;top:0;width:2px;height:12px;background:rgba(240,220,170,.45)}
#mfTime{font:600 12px/1 ui-monospace,monospace;min-width:92px;text-align:right;color:#cfc6b2}
</style>"""
UI_JS = r"""
  /* pemutar: daftar adegan + bar detik */
  const BAB=(window.BAB||[[0,'Mulai']]).map(([t,n])=>[Math.max(0,t),n]);let terbuka=false;
  const bar=document.createElement('div');bar.id='mfBar';
  bar.innerHTML='<div id="mfBab"></div><div id="mfRow"><button id="mfPlay" aria-label="Putar/jeda">▶</button><div id="mfWrap"><div id="mfTicks"></div><input id="mfSeek" type="range" min="0" max="'+DUR.toFixed(2)+'" step="0.01" value="0" aria-label="Posisi detik"></div><span id="mfTime">0.0 / '+DUR.toFixed(1)+'</span></div>';
  document.body.appendChild(bar);
  const fmt=t=>{const m=Math.floor(t/60),s=t-m*60;return m+':'+(s<10?'0':'')+s.toFixed(1);};
  const elB=bar.querySelector('#mfBab'),seekEl=bar.querySelector('#mfSeek'),playEl=bar.querySelector('#mfPlay'),timeEl=bar.querySelector('#mfTime'),ticks=bar.querySelector('#mfTicks');
  BAB.forEach(([t,n],i)=>{const b=document.createElement('button');b.innerHTML='<b>'+(i+1)+'</b>'+n+' · '+fmt(t);b.onclick=()=>lompat(t+.02,true);elB.appendChild(b);
    const k=document.createElement('i');k.style.left='calc('+(t/DUR*100)+'% - 1px)';ticks.appendChild(k);});
  const buka=()=>{if(terbuka)return;terbuka=true;const tp=document.getElementById('tapPutar');if(tp)tp.remove();removeEventListener('keydown',go);
    try{if(navigator.audioSession)navigator.audioSession.type='playback';}catch(_){}
    EV.forEach(e=>{try{e.el.muted=false;const p=e.el.play();if(p&&p.catch)p.catch(()=>{});e.el.pause();}catch(_){}});};
  const audioKe=t=>EV.forEach(e=>{const d=e.el.duration||1e9;if(t>=e.at&&t<e.at+d){e.el.volume=e.vol;try{e.el.currentTime=t-e.at;}catch(_){}e.el.play().catch(()=>{});}else e.el.pause();});
  function lompat(t,main){buka();t=Math.max(0,Math.min(DUR-.05,t));const jalan=main===undefined?!tl.paused():main;
    stopAudio();tl.pause();tl.time(t);frame(t);lastT=t;if(jalan){live=true;tl.play();audioKe(t);}segarkan();}
  let geser=false,jalanSebelum=false;
  seekEl.addEventListener('pointerdown',()=>{geser=true;jalanSebelum=!tl.paused();buka();stopAudio();tl.pause();});
  seekEl.addEventListener('input',()=>{const t=+seekEl.value;tl.time(t);frame(t);lastT=t;segarkan(t);});
  const lepas=()=>{if(!geser)return;geser=false;lompat(+seekEl.value,jalanSebelum);};
  seekEl.addEventListener('change',lepas);seekEl.addEventListener('pointerup',lepas);
  seekEl.addEventListener('keydown',e=>e.stopPropagation());
  playEl.onclick=()=>{buka();if(!live&&tl.time()<.05){start();segarkan();return;}if(tl.paused()){lompat(tl.time(),true);}else{tl.pause();stopAudio();segarkan();}};
  let babAktif=-1;
  function segarkan(tt){const t=tt??tl.time();if(!geser)seekEl.value=t.toFixed(2);timeEl.textContent=fmt(t)+' / '+fmt(DUR);playEl.textContent=tl.paused()?'▶':'❚❚';
    let i=0;BAB.forEach(([b],k)=>{if(t>=b-.01)i=k;});if(i!==babAktif){babAktif=i;[...elB.children].forEach((c,k)=>c.classList.toggle('on',k===i));const c=elB.children[i];if(c)elB.scrollTo({left:c.offsetLeft-elB.clientWidth/2+c.clientWidth/2,behavior:'smooth'});}}
  gsap.ticker.add(()=>segarkan());
  addEventListener('keydown',e=>{if(e.code==='Space'&&terbuka){e.preventDefault();e.stopImmediatePropagation();playEl.onclick();}},true);
  window.fit=function(){const r=bar.offsetHeight||110,s=Math.min(innerWidth/W,(innerHeight-r-8)/H);const st=document.getElementById('stage');st.style.top='calc(50% - '+((r+8)/2)+'px)';st.style.transform='translate(-50%,-50%) scale('+s+')';};
  addEventListener('resize',()=>window.fit());window.fit();
"""
h = h.replace('</head>', UI_CSS + '</head>', 1)
anchor_js = "  tap.addEventListener('click',go);addEventListener('keydown',go);\n"
assert anchor_js in h
h = h.replace(anchor_js, anchor_js + UI_JS, 1)
h = h.replace("const go=ev=>{ev&&ev.preventDefault&&ev.preventDefault();removeEventListener('keydown',go);tap.remove();", "const go=ev=>{ev&&ev.preventDefault&&ev.preventDefault();removeEventListener('keydown',go);tap.remove();terbuka=true;", 1)
if EXTRA: h = re.sub(r'</title>', f' {EXTRA}</title>', h, count=1)
if 'claude:search' not in h:
    t = re.search(r'<title>(.*?)</title>', h).group(1)
    h = h.replace('</title>', f'</title>\n<meta name="claude:search" content="{t}. Video animasi vertikal 3D sinematik seri Opa Jenderal dengan narasi, efek suara, dan subtitle per kata. Ketuk untuk memutar.">', 1)
OUT.parent.mkdir(parents=True, exist_ok=True); OUT.write_text(h); print(OUT, OUT.stat().st_size)
