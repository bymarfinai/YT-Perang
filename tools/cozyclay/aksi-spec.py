"""Spec CozyClay untuk aksi badan penuh (hasil audit naskah 001–023). Jalankan: python3 tools/cozyclay/aksi-spec.py [nama …]
lalu node tools/cozyclay/bake.mjs <nama>. Satuan meter X Bot; FL/FR = telapak standIdle (tetap di tempat supaya tidak meluncur)."""
import json,sys,os
SRC=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../assets/gerak/src')
FL=[0.09,0.087,-0.03]; FR=[-0.09,0.087,0.03]
FEET={"foot_l":FL,"foot_r":FR}
IDLE=[{"skill":"standIdle","f0":0,"args":{"at":[0,0],"heading":0}}]
def H(l,r): return {"armw_l":1,"armw_r":1,"hand_l":l,"hand_r":r}
def mirror(p): return [-p[0],p[1],p[2]]
def put(nama,jenis,catatan,frames,keys,use=IDLE,checks=None,**extra):
  d={"nama":nama,"jenis":jenis,"catatan":catatan,**extra,"spec":{"schema":"cozyclay.motion-spec.v1","fps":24,"frames":frames,**({"use":use} if use else {}),"keys":keys,**({"checks":checks} if checks else {})}}
  json.dump(d,open(os.path.join(SRC,nama+'.json'),'w'),indent=1)
REST=H([0.27,0.9,-0.05],[-0.27,0.9,-0.05])
only=sys.argv[1:]
def want(n): return not only or n in only

if want('jongkok'):
  c={"root":[0,0.47,-0.15],"pitch":26,"spine_pitch":20,"head_pitch":-25,**FEET,"knee_l":[0.3,0.25,1],"knee_r":[-0.3,0.25,1],**H([0.22,0.5,0.32],[-0.22,0.5,0.32])}
  put('jongkok','sekali','Jongkok berlindung (di balik drum/tembok): telapak tetap, pinggul turun, tangan ke depan lutut, kepala tetap melihat ke depan.',30,
    [{"f":6,"set":{"root":[0,0.92,-0.03],"spine_pitch":10,**FEET,**REST}},{"f":16,"set":{**c,"root":[0,0.58,-0.12]}},{"f":22,"set":c},{"f":29,"set":c}])
if want('ngumpet'):
  # petak umpet (009): jongkok dalam di balik drum, punggung meringkuk, kepala menunduk di antara lengan (tidak terlihat dari depan drum)
  c={"root":[0,0.4,-0.2],"pitch":42,"spine_pitch":30,"head_pitch":15,**FEET,"knee_l":[0.3,0.3,1],"knee_r":[-0.3,0.3,1],**H([0.2,0.42,0.3],[-0.2,0.42,0.3])}
  put('ngumpet','sekali','Ngumpet di balik drum/peti (petak umpet 009): jongkok dalam, punggung meringkuk, kepala menunduk; diputar mundur (ngumpet<) = berdiri ketahuan.',38,
    [{"f":6,"set":{"root":[0,0.92,-0.03],"spine_pitch":10,**FEET,**REST}},{"f":19,"set":{**c,"root":[0,0.55,-0.14],"pitch":30,"head_pitch":-5,**H([0.24,0.6,0.3],[-0.24,0.6,0.3])}},{"f":29,"set":c},{"f":37,"set":c}])
if want('ngumpet-bangkit'):
  # lanjutan ngumpet: kaget (bersin), bangkit cepat dari jongkok dalam, tangan terangkat sedikit
  c={"root":[0,0.4,-0.2],"pitch":42,"spine_pitch":30,"head_pitch":15,**FEET,"knee_l":[0.3,0.3,1],"knee_r":[-0.3,0.3,1],**H([0.2,0.42,0.3],[-0.2,0.42,0.3])}
  up={"root":[0,0.95,0],"pitch":-4,"spine_pitch":-6,"head_pitch":-8,**FEET,**H([0.3,1.2,0.12],[-0.3,1.2,0.12])}
  put('ngumpet-bangkit','sekali','Bangkit kaget dari ngumpet (009, ketahuan karena bersin): dari jongkok dalam langsung berdiri tegak, tangan setengah terangkat.',24,
    [{"f":0,"set":c},{"f":3,"set":c},{"f":9,"set":{**c,"root":[0,0.7,-0.1],"pitch":18,"spine_pitch":10,"head_pitch":-10,**H([0.25,0.8,0.25],[-0.25,0.8,0.25])}},{"f":15,"set":up},{"f":23,"set":{**up,"root":[0,0.93,0],**H([0.28,1.05,0.1],[-0.28,1.05,0.1])}}])
if want('intip'):
  c={"root":[0,0.86,-0.02],"pitch":18,"spine_pitch":20,"head_pitch":-18,**FEET,"knee_l":[0.1,0.1,1],"knee_r":[-0.1,0.1,1],**H([0.24,1.3,0.42],[-0.24,1.25,0.42])}
  put('intip','sekali','Mengintip lewat lubang di dinding (±0,45 m di depan, setinggi mata yang direndahkan): membungkuk, dua tangan bertumpu di dinding, kepala maju.',34,
    [{"f":8,"set":{"root":[0,0.97,0],"spine_pitch":8,**FEET}},{"f":20,"set":{**c,"pitch":12}},{"f":27,"set":c},{"f":33,"set":c}])
if want('berlutut-bidik'):
  # satu lutut (kanan) di tanah, senapan dibidik ke depan: tangan kiri menopang laras, tangan kanan di pipi
  aim={"root":[0,0.5,-0.18],"pitch":8,"spine_pitch":10,"head_pitch":-5,"foot_l":[0.13,0.087,0.25],"foot_r":[-0.13,0.11,-0.6],"knee_l":[0.1,0.3,1],"knee_r":[-0.1,0.4,0.8],"fpitch_r":40,
       **H([0.06,0.92,0.42],[-0.1,0.95,0.12]),"elbow_r":[-1,-0.3,0]}
  put('berlutut-bidik','sekali','Berlutut satu kaki lalu membidik senapan ke depan (penembak 006): kaki kanan mundur, lutut kanan ke tanah, tangan kiri di laras, tangan kanan di pipi.',46,
    [{"f":6,"set":{"root":[0,0.92,0],"spine_pitch":8,"foot_l":FL,"foot_r":[-0.09,0.091,0.03]}},{"f":16,"set":{"root":[0,0.78,0.02],"spine_pitch":10,"foot_l":FL,"foot_r":[-0.12,0.2,-0.3],"knee_r":[-0.1,0,1]}},
     {"f":24,"set":{**aim,"foot_l":FL,"root":[0,0.62,-0.12],**H([0.2,0.75,0.25],[-0.2,0.8,0.1]),"elbow_r":[-1,-0.5,0]}},{"f":30,"set":{**aim,"foot_l":FL}},
     {"f":38,"set":{**aim,"foot_l":FL}},{"f":45,"set":{**aim,"foot_l":FL}}])
if want('angkat'):
  low={"root":[0,0.55,-0.15],"pitch":35,"spine_pitch":20,"head_pitch":-25,**FEET,"knee_l":[0.25,0.2,1],"knee_r":[-0.25,0.2,1],**H([0.25,0.24,0.46],[-0.25,0.24,0.46]),"elbow_l":[1,0.2,0],"elbow_r":[-1,0.2,0]}
  up={"root":[0,0.98,-0.02],"pitch":-4,"spine_pitch":-4,**FEET,**H([0.24,1.0,0.36],[-0.24,1.0,0.36]),"elbow_l":[1,0,0],"elbow_r":[-1,0,0]}
  put('angkat','sekali','Mengangkat kotak/karung dari lantai (±0,4 m di depan) ke depan dada: jongkok dengan punggung condong, pegang, berdiri sambil memeluk beban.',52,
    [{"f":6,"set":{"root":[0,0.95,-0.02],**FEET,**REST}},{"f":12,"set":{"root":[0,0.8,-0.08],"pitch":18,**FEET,**H([0.26,0.62,0.3],[-0.26,0.62,0.3])}},{"f":18,"set":{**low,"root":[0,0.6,-0.14]}},{"f":24,"set":low},{"f":30,"set":low},
     {"f":40,"set":{**up,"root":[0,0.86,-0.08],"pitch":12,**H([0.26,0.75,0.42],[-0.26,0.75,0.42])}},{"f":46,"set":up},{"f":51,"set":up}])
if want('pikul'):
  mid={"root":[0,0.85,-0.04],"pitch":6,**FEET,"knee_l":[0.15,0.1,1],"knee_r":[-0.15,0.1,1],**H([0.22,1.25,0.18],[-0.22,1.25,0.18])}
  top={"root":[0,0.97,0],"pitch":-3,"spine_pitch":-5,"head_pitch":-12,**FEET,**H([0.24,1.85,0.05],[-0.24,1.85,0.05])}
  put('pikul','sekali','Mengangkat beban ke atas kepala (empat orang mengangkat tank tiup, 002): menekuk lutut, dorong ke dada, lalu luruskan lengan ke atas.',44,
    [{"f":6,"set":{**FEET,"root":[0,0.95,0],**H([0.22,1.1,0.2],[-0.22,1.1,0.2])}},{"f":16,"set":mid},{"f":28,"set":{**top,"root":[0,0.99,0]}},{"f":34,"set":top},{"f":43,"set":top}])
if want('gali'):
  # siklus sekop: tusuk (badan condong, tangan turun-maju), ungkit (tangan kanan turun), angkat & buang ke kiri (spine_yaw)
  stab={"root":[0,0.84,-0.06],"pitch":28,"spine_pitch":15,"spine_yaw":0,"head_pitch":-20,**FEET,"knee_l":[0.2,0.1,1],"knee_r":[-0.2,0.1,1],**H([0.075,0.64,0.38],[-0.05,0.85,0.2])}
  lever={**stab,"pitch":20,**H([0.06,0.55,0.42],[-0.06,0.62,0.15])}
  lift={**stab,"root":[0,0.92,-0.03],"pitch":10,"spine_pitch":5,"spine_yaw":-10,**H([0.1,0.85,0.4],[-0.06,0.95,0.12])}
  toss={**lift,"spine_yaw":28,"head_pitch":-10,**H([0.35,0.95,0.3],[0.12,1.05,0.05])}
  rest={**lift,"spine_yaw":5,**H([0.16,0.82,0.36],[-0.05,0.95,0.15])}
  ks=[{"f":0,"set":rest},{"f":10,"set":stab},{"f":18,"set":lever},{"f":28,"set":lift},{"f":36,"set":toss},{"f":48,"set":rest}]
  put('gali','diam','Menggali dengan sekop (022): tusuk ke tanah, ungkit, angkat, buang ke samping kiri, ulang. Pegangan: tangan kanan di gagang atas, kiri di batang.',49,ks,ambil=[0,48])
if want('lempar'):
  a={**FEET}
  put('lempar','sekali','Melempar dengan tangan kanan (Opa melempar remot, 003): badan memutar ke belakang, tangan ke belakang-atas, ayun cepat ke depan, lepas, ikut-ayun, kembali.',44,
    [{"f":4,"set":{**a,**REST}},{"f":14,"set":{**a,"spine_yaw":-30,"spine_pitch":-4,**H([0.3,1.1,0.25],[-0.38,1.48,-0.22])}},
     {"f":18,"set":{**a,"spine_yaw":-6,**H([0.28,1.0,0.1],[-0.25,1.55,0.25])}},{"f":21,"set":{**a,"spine_yaw":20,"spine_pitch":10,**H([0.3,0.95,-0.05],[-0.08,1.35,0.58])}},
     {"f":26,"set":{**a,"spine_yaw":26,"spine_pitch":14,**H([0.3,0.9,-0.08],[0.08,0.95,0.42])}},{"f":40,"set":{**a,**REST}},{"f":43,"set":{**a,**REST}}],
    tangan={"handR":[[0,"mitt"],[21,"open"],[34,"mitt"]]})
if want('loncat-kaget'):
  put('loncat-kaget','sekali','Terlonjak kaget (peluru nyaris kena kaki, 018): menekuk cepat, melompat kecil dengan dua kaki terangkat dan tangan naik, mendarat menekuk, berdiri.',40,
    [{"f":3,"set":{**FEET,"root":[0,0.99,0]}},{"f":7,"set":{**FEET,"root":[0,0.86,-0.02],"pitch":6,**H([0.3,0.95,0.1],[-0.3,0.95,0.1])}},
     {"f":12,"set":{"foot_l":[0.1,0.24,-0.05],"foot_r":[-0.1,0.24,0.0],"root":[0,1.1,0],"knee_l":[0.1,0.3,1],"knee_r":[-0.1,0.3,1],**H([0.35,1.55,0.15],[-0.35,1.55,0.15])}},
     {"f":17,"set":{**FEET,"root":[0,0.84,-0.03],"pitch":8,**H([0.33,1.25,0.15],[-0.33,1.25,0.15])}},{"f":28,"set":{**FEET,"root":[0,0.98,0],**H([0.3,1.05,0.1],[-0.3,1.05,0.1])}},
     {"f":39,"set":{**FEET,"root":[0,0.99,0],**REST}}])
if want('tepuk'):
  ks=[]
  for i,f in enumerate(range(0,49,6)):
    meet=i%2==1
    ks.append({"f":f,"set":{**FEET,"spine_pitch":3,**(H([0.06,1.18,0.3],[-0.06,1.18,0.3]) if meet else H([0.2,1.22,0.28],[-0.2,1.22,0.28])),"elbow_l":[1,-0.3,0],"elbow_r":[-1,-0.3,0]}})
  put('tepuk','diam','Bertepuk tangan: telapak bertemu di depan dada, berirama 4 kali/dtk.',49,ks,ambil=[0,48],checks={"allow":[{"part":"hand_l","object":"hand_r","depth":0.06}]},tangan={"handL":[[0,"open"]],"handR":[[0,"open"]]})
if want('tertawa'):
  ks=[]
  for i,f in enumerate(range(0,49,6)):
    up=i%2==0
    ks.append({"f":f,"set":{**FEET,"root":[0,0.99 if up else 0.965,0],"spine_pitch":-12 if up else -4,"head_pitch":-18 if up else -8,**H([0.13,1.0 if up else 0.97,0.2],[-0.13,1.0 if up else 0.97,0.2])}})
  put('tertawa','diam','Tertawa terpingkal: badan melenting ke belakang dan berguncang, tangan memegang perut, kepala mendongak.',49,ks,ambil=[0,48])
if want('hormat'):
  s={**FEET,"spine_pitch":-3,"head_pitch":-3,**H([0.24,0.92,-0.02],[-0.07,1.63,0.13]),"elbow_r":[-1,0.15,0.1]}
  put('hormat','sekali','Memberi hormat: tangan kanan naik cepat ke pelipis, siku ke samping, badan tegap, ditahan.',30,
    [{"f":4,"set":{**FEET,**REST}},{"f":10,"set":{**s,**H([0.24,0.92,-0.02],[-0.2,1.4,0.2])}},{"f":14,"set":s},{"f":29,"set":s}],tangan={"handR":[[0,"mitt"],[9,"open"]]})
if want('teropong'):
  s={**FEET,"head_pitch":-4,**H([0.09,1.58,0.17],[-0.09,1.58,0.17]),"elbow_l":[1,-0.4,0],"elbow_r":[-1,-0.4,0]}
  put('teropong','sekali','Mengangkat teropong/kamera ke mata dengan dua tangan dan menahannya (pengintai 002/005/006, fotografer 005/011).',24,
    [{"f":4,"set":{**FEET,**REST}},{"f":12,"set":{**s,**H([0.16,1.35,0.25],[-0.16,1.35,0.25])}},{"f":17,"set":s},{"f":23,"set":s}],checks={"allow":[{"part":"hand_l","object":"hand_r","depth":0.06}]})
if want('lari'):
  put('lari','siklus','Berlari (kabur 003/010, mengejar 006): langkah panjang, badan condong, lengan menekuk mengayun lebar.',"auto",[],
    use=[{"skill":"standIdle","f0":0,"args":{"at":[0,0],"heading":0}},{"skill":"walkTo","f0":6,"args":{"to":[0,9],"steps":14,"step":0.95,"period":9,"swing":8,"armSwing":40,"vary":0}}],ambil=[6+18+36,18])
