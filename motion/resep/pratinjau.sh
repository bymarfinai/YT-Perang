#!/usr/bin/env bash
# Buat ulang lembar pratinjau resep kamera dan suasana (motion/resep/kamera.jpg, suasana.jpg). Dari root repo: motion/resep/pratinjau.sh
# Panggung uji: motion/resep/uji-resep.src (kapal perusak, pemburu, pengebom, torpedo stok). Butuh skill motion-format terpasang (motion/tools/siap-alat.sh).
set -e
mkdir -p output/mf/uji-resep && cp motion/resep/uji-resep.src output/mf/uji-resep/ep.src
K=$(python3 -c "print(','.join(str(round(i*2+1.2,1)) for i in range(21)))")
S=$(python3 -c "print(','.join(str(round(42+i*1.2+.6,1)) for i in range(25)))")
motion/tools/intip.sh uji-resep "$K" --par 3 && cp output/mf/uji-resep/intip/lembar.jpg motion/resep/kamera.jpg
motion/tools/intip.sh uji-resep "$S" --par 3 --tanpa-rakit && cp output/mf/uji-resep/intip/lembar.jpg motion/resep/suasana.jpg
echo "lembar: motion/resep/kamera.jpg, motion/resep/suasana.jpg"
