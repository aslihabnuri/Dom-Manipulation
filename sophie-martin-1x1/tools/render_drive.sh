#!/bin/bash
# Versi kompres (<3 MB) untuk upload via konektor Google Drive (batas ~3,1 MB per file).
# 2-pass H.264, bitrate dihitung dari durasi. Hanya untuk video portrait (mode cover).
# usage: tools/render_drive.sh <src.mp4> <out.mp4>
set -e
OV="$(dirname "$0")/frame_overlay.png"; LOG="$(mktemp -u)"
d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$1")
ab=128; awk "BEGIN{exit !($d>20)}" && ab=96
vb=$(awk "BEGIN{printf \"%d\", (2.85e6*8/$d/1000 - $ab)*0.985}")
F="[0:v]fps=30,scale=548:972:force_original_aspect_ratio=increase:flags=lanczos,crop=548:972,setsar=1[p];[p]pad=1080:1080:43:54:color=0xFEFEE7[bg];[bg][1:v]overlay=0:0:shortest=1:format=auto,format=yuv420p[v]"
V=(-c:v libx264 -preset veryslow -b:v ${vb}k -maxrate $((vb*2))k -bufsize $((vb*2))k -profile:v high -r 30 -passlogfile "$LOG")
ffmpeg -v error -y -i "$1" -loop 1 -i "$OV" -filter_complex "$F" -map "[v]" "${V[@]}" -pass 1 -an -f mp4 /dev/null
ffmpeg -v error -y -i "$1" -loop 1 -i "$OV" -filter_complex "$F" -map "[v]" "${V[@]}" -pass 2 -map '0:a?' -c:a aac -b:a ${ab}k -ar 44100 -movflags +faststart -shortest "$2"
rm -f "$LOG"*
