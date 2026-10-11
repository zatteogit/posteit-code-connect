#!/bin/bash
# Unisce i blocchi resi da render_chunks25.sh, aggiunge l'audio e produce:
#   output/multidevice_v25_2560.mp4        master 2560x1600 @60, x264 crf 16, AAC 256k
#   output/multidevice_45milioni_v25.mp4   consegna 1920x1200, x264 2 passate ~1,9 Mbit/s (<= 29 MiB), AAC 160k
# Variabili: FFMPEG (default: ffmpeg)
set -e
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"; cd "$ROOT/output"
FF="${FFMPEG:-ffmpeg}"; AU="$ROOT/assets/audio/mix_v25.wav"
(cd chunks && ls c*.mkv) | sed "s/^/file '/; s/$/'/" > chunks/lista.txt
"$FF" -y -loglevel error -f concat -safe 0 -i chunks/lista.txt -i "$AU" -map 0:v -map 1:a -c:v libx264 -preset medium -crf 16 -profile:v high -pix_fmt yuv420p -c:a aac -b:a 256k -shortest -movflags +faststart multidevice_v25_2560.mp4
cd "$ROOT/output" && "$FF" -y -loglevel error -i multidevice_v25_2560.mp4 -vf "scale=1920:1200:flags=lanczos" -c:v libx264 -preset slower -b:v 1900k -maxrate 3800k -bufsize 7600k -pass 1 -passlogfile x264_v25 -an -f null /dev/null
"$FF" -y -loglevel error -i multidevice_v25_2560.mp4 -vf "scale=1920:1200:flags=lanczos" -c:v libx264 -preset slower -b:v 1900k -maxrate 3800k -bufsize 7600k -pass 2 -passlogfile x264_v25 -c:a aac -b:a 160k -movflags +faststart multidevice_45milioni_v25.mp4
rm -f x264_v25*
ls -la "$ROOT/output"
