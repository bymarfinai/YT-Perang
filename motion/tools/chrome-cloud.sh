#!/bin/bash
# Pembungkus Chromium untuk container cloud Claude Code (tanpa GPU, root): dipakai mf.py potret/render.
#   export CHROME=$PWD/motion/tools/chrome-cloud.sh NO_PROXY=127.0.0.1,localhost no_proxy=127.0.0.1,localhost
B=$(ls -d /opt/pw-browsers/chromium-*/chrome-linux64/chrome 2>/dev/null | tail -1)
exec "${B:-/opt/pw-browsers/chromium}" --no-sandbox "$@" --use-angle=swiftshader --enable-unsafe-swiftshader
