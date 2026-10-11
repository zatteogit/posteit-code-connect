#!/bin/bash
# Render v25 a blocchi (lo spazio disco non basta per 7110 PNG x 3 passate): per ogni blocco
#  1) 4 worker rendono i PNG 2560x1600 (scena intera, una passata sola), 2) controllo dei fotogrammi isolati con
#  tools/flicker25.py e nuovo render di quelli sospetti (fino a 3 volte), 3) codifica x264 quasi senza perdite, 4) PNG cancellati.
# uso: bash tools/render_chunks26.sh [blocco_iniziale]      variabili: FFMPEG, WORKERS (4), CH (fotogrammi per blocco, 450)
set -e
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"; cd "$ROOT"
FF="${FFMPEG:-ffmpeg}"; W=${WORKERS:-4}; CH=${CH:-450}; N=7110
mkdir -p output/chunks check
for ((c=${1:-0}; c*CH<N; c++)); do
  a=$((c*CH)); b=$(( (c+1)*CH<N ? (c+1)*CH : N )); out=output/chunks/c$(printf %02d $c).mkv
  [ -f "$out" ] && continue
  d=frames/blk; mkdir -p $d
  # i vicini ai bordi servono al controllo: si rende un fotogramma in piu' per lato
  s=$((a>0?a-1:0)); e=$((b<N?b+1:N))
  for ((w=0; w<W; w++)); do START=$s END=$e node render/rec26.js $d $w $W & done; wait
  for k in 1 2 3; do
    python3 tools/flicker25.py $d $s $e check/metrica_tmp_$c.csv > check/sospetti_$c.txt
    rm -f check/metrica_tmp_$c.csv.keep; n=$(wc -l < check/sospetti_$c.txt)
    echo "blocco $c giro $k sospetti $n: $(tr '\n' ' ' < check/sospetti_$c.txt)" >> check/render_log.txt
    [ "$n" -eq 0 ] && break
    LIST=check/sospetti_$c.txt node render/rec26.js $d 0 1
    rm -f check/metrica_tmp_$c.csv
  done
  python3 tools/flicker25.py $d $a $b check/metrica_ombre.csv > /dev/null; rm -f check/metrica_tmp_$c.csv
  "$FF" -y -loglevel error -framerate 60 -start_number $a -i $d/f%05d.png -frames:v $((b-a)) -c:v libx264 -preset fast -crf 6 -pix_fmt yuv444p $out
  find "$ROOT/$d" -name '*.png' -delete
  echo "blocco $c ok ($a-$b)" >> check/render_log.txt
done
echo FINE >> check/render_log.txt
