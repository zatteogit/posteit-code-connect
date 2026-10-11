#!/bin/bash
# Composita le tre passate (fondo + dispositivi + testi/logo) con l'audio e produce:
#   output/multidevice_v24_2560.mp4         master 2560x1600 @60, x264 crf 16, AAC 256k
#   output/multidevice_45milioni_v24.mp4    consegna 1920x1200, ~3,1 Mbit/s, AAC 192k
#   after_effects/passate/dispositivi_{colore,matte}.mp4  passate per After Effects
#   output/multidevice_v24_AE_progetto.zip  pacchetto AE
# Variabili: FFMPEG (default: ffmpeg)
set -e
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
FF="${FFMPEG:-ffmpeg}"
FR="$ROOT/frames"; OUT="$ROOT/output"; AE="$ROOT/after_effects"; AU="$ROOT/assets/audio"
mkdir -p "$OUT" "$AE/passate" "$AE/audio"
cd "$ROOT"
python3 tools/fixrgba.py "$FR/fr24d" "$FR/fr24t"
echo passate $(ls "$FR/fr24b" | grep -vc tmp) $(ls "$FR/fr24d" | grep -vc tmp) $(ls "$FR/fr24t" | grep -vc tmp)
"$FF" -y -loglevel error -framerate 60 -i "$FR/fr24b/f%05d.png" -framerate 60 -i "$FR/fr24d/f%05d.png" -framerate 60 -i "$FR/fr24t/f%05d.png" -i "$AU/mix_v24.wav" \
 -filter_complex "[0][1]overlay=format=auto[a];[a][2]overlay=format=auto,format=yuv420p[v]" -map "[v]" -map 3:a \
 -c:v libx264 -preset medium -crf 16 -profile:v high -c:a aac -b:a 256k -movflags +faststart "$OUT/multidevice_v24_2560.mp4"
"$FF" -y -loglevel error -i "$OUT/multidevice_v24_2560.mp4" -vf "scale=1920:1200:flags=lanczos" -c:v libx264 -preset slow -b:v 3100k -maxrate 4500k -bufsize 9000k -c:a aac -b:a 192k -movflags +faststart "$OUT/multidevice_45milioni_v24.mp4"
echo video ok
"$FF" -y -loglevel error -framerate 60 -i "$FR/fr24d/f%05d.png" -vf "format=rgb24,format=yuv420p" -c:v libx264 -preset medium -crf 18 "$AE/passate/dispositivi_colore.mp4"
"$FF" -y -loglevel error -framerate 60 -i "$FR/fr24d/f%05d.png" -vf "alphaextract,format=yuv420p" -c:v libx264 -preset medium -crf 14 "$AE/passate/dispositivi_matte.mp4"
cp "$AU/musica_v24.wav" "$AU/effetti_v24.wav" "$AE/audio/"
cp "$OUT/multidevice_45milioni_v24.mp4" "$AE/riferimento_v24.mp4"
# il pacchetto AE originale escludeva il colore (inviato a parte per il limite di invio) e il riferimento
cd "$AE" && rm -f "$OUT/multidevice_v24_AE_progetto.zip" && zip -qr "$OUT/multidevice_v24_AE_progetto.zip" . -x passate/dispositivi_colore.mp4 -x riferimento_v24.mp4 -x gen_jsx24.py
ls -la "$OUT"
