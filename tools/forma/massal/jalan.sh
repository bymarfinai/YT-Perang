#!/bin/bash
# Tanam tekstur banyak aset sekaligus, 4 proses, bisa diulang (yang sudah jadi dilewati). Repo tidak disentuh: semuanya di folder kerja.
# Pakai: KERJA=<folder di luar repo> PY=<venv bpy>/bin/python bash tools/forma/massal/jalan.sh kunci…     (atau: … jalan.sh $(cat daftar.txt))
#   KAPAL=1 FORMA=<program sculta>  : kompilasi ulang dulu dari .forma (wajib untuk kapal: --rapatkan sudah membuang nama bagiannya)
#   BESAR=1                         : mode aset adegan; ULANG=1 : kerjakan lagi yang sudah jadi; P=4 : jumlah proses
# Hasil: $KERJA/jadi/<kunci>.glb, catatan $KERJA/hasil.txt dan $KERJA/log/. Bentuk asal (pembanding): $KERJA/akar/assets/forma/<kunci>.glb
set -u; R=$(cd "$(dirname "$0")/../../.." && pwd); : "${KERJA:?isi KERJA}" "${PY:?isi PY}"
A=$KERJA/akar; mkdir -p "$A/tools/forma" "$A/assets/forma/src" "$KERJA/jadi" "$KERJA/log"; cp -f "$R/tools/forma/tanam-tekstur.py" "$A/tools/forma/"
export R KERJA PY A INTI=1 WAKTU=1 KELUAR=$KERJA/jadi FORMA=${FORMA:-} KAPAL=${KAPAL:-} ULANG=${ULANG:-}
satu() { k=$1; [ -s "$KERJA/jadi/$k.glb" ] && [ -z "$ULANG" ] && exit 0; a=$(date +%s); L=$KERJA/log/$k.log; cp "$R/assets/forma/src/$k.forma" "$A/assets/forma/src/"
  if [ -n "$KAPAL" ]; then l=--strict; grep -q '^# forma: no-strict' "$A/assets/forma/src/$k.forma" && l=--no-strict; "$FORMA" eval $l --scene --out "$A/assets/forma/$k.glb" "$A/assets/forma/src/$k.forma" > "$L.sculta" 2>&1 || { echo "$k GAGAL kompilasi" >> "$KERJA/hasil.txt"; exit 0; }
  else cp "$R/assets/forma/$k.glb" "$A/assets/forma/"; fi
  timeout 900 "$PY" "$A/tools/forma/tanam-tekstur.py" "$k" > "$L" 2>&1; echo "$k $(( $(date +%s) - a ))dtk $(grep -aE '✔|Error|sudah' "$L" | tail -1)" >> "$KERJA/hasil.txt"; }
export -f satu; printf '%s\n' "$@" | xargs -P"${P:-4}" -I{} bash -c 'satu {}'
j=0; for k in "$@"; do [ -s "$KERJA/jadi/$k.glb" ] && j=$((j+1)) || echo "BELUM JADI $k"; done; echo "$j/$# jadi"
