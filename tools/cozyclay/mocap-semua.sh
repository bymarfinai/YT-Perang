#!/bin/bash
# Panggang ulang semua klip mocap: MOCAP_DIR=/path/ke/cmu-mocap/data tools/cozyclay/mocap-semua.sh
cd "$(dirname "$0")/../.." || exit 1
gagal=0
for f in assets/gerak/src/mocap/*.json; do n=$(basename "$f" .json); o=$(node tools/cozyclay/bake.mjs "mocap/$n" 2>&1) || { echo "GAGAL $n: $(echo "$o" | tail -1)"; gagal=$((gagal+1)); continue; }
  echo "$n: $(echo "$o" | grep -E 'cek FK|sambungan mocap' | tr '\n' ' ')"; done
echo "gagal: $gagal"; exit $gagal
