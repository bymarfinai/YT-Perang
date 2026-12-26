#!/usr/bin/env bash
# Kuatkan SFX hasil motion/tools/sfx.mjs supaya bom dan tembakan terdengar heboh di speaker HP, tanpa menutupi narator.
# Pakai (dari root YT-Perang): motion/tools/sfx-heboh.sh <sfx.wav> <vo.mp3> <keluar.mp3> [kuat_dB=6] [mulai_vo=0.4] [batas=0.58]
#   1. nada tengah (300–2.500 Hz) didorong lalu dijenuhkan: tenaga bom tidak cuma di nada rendah yang tidak keluar di HP
#   2. nada tengah-atas turun sebentar hanya saat narator bicara; dentum rendah tidak ikut turun
#   3. pembatas puncak −4,7 dB (batas 0.80 kalau dilanjutkan sfx-naik.py, yang punya pembatas sendiri). Di adegan pasang vol: 1.
set -euo pipefail
IN="$1"; VO="$2"; OUT="$3"; K="${4:-6}"; M="${5:-0.4}"; B="${6:-0.58}"; MS=$(python3 -c "print(int(float('$M')*1000))")
ffmpeg -v error -y -i "$IN" -i "$VO" -filter_complex "
[0:a]aresample=48000,aformat=channel_layouts=stereo,highpass=f=32,volume=${K}dB,asplit=2[a][b];
[a]lowpass=f=170,lowpass=f=170,volume=-3.5dB[lo];
[b]highpass=f=170,highpass=f=170,equalizer=f=420:t=q:w=.8:g=5,equalizer=f=1500:t=q:w=.8:g=3,asoftclip=type=tanh:threshold=.8[hi];
[1:a]aresample=48000,aformat=channel_layouts=stereo,adelay=${MS}|${MS},apad[vo];
[hi][vo]sidechaincompress=threshold=.012:ratio=5:attack=6:release=140:knee=3[hid];
[lo][hid]amix=inputs=2:normalize=0:duration=first,alimiter=limit=${B}:attack=2:release=60:level=0[o]" -map "[o]" -ar 44100 -b:a 160k "$OUT"
