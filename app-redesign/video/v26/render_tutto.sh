#!/bin/bash
# Pipeline completa v24, nell'ordine. Variabili: FFMPEG, CHROMIUM_PATH, WORKERS (default 4).
# Ogni passo si puo' lanciare anche da solo (vedi LEGGIMI.md).
set -e
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; cd "$ROOT"
W=${WORKERS:-4}
python3 render/build24.py                       # 1. assembla scene24.html
node render/bake24.js                           # 2. bake dei parametri per AE (render/bake24.json)
for pass in b:bg d:dev t:top; do                # 3. tre passate PNG 2560x1600, 4470 fotogrammi ciascuna
  dir=${pass%%:*}; ps=${pass##*:}
  for ((w=0; w<W; w++)); do SCENE=scene24.html PASS=$ps node render/rec24.js frames/fr24$dir $w $W & done; wait
done
python3 audio_src/music24.py                    # 4. audio (assets/audio/*.wav)
python3 after_effects/gen_jsx24.py              # 5. script After Effects
bash tools/finalize24.sh                        # 6. composito, consegna, pacchetto AE
