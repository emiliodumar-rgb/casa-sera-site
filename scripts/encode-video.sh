#!/bin/zsh
# Turns raw Super 8 scans into small, web-ready files.
#
#   Loops (background, muted):  ./scripts/encode-video.sh loop  <input.mp4> <name> [start] [end]
#   Films (with sound):         ./scripts/encode-video.sh film  <input.mp4> <name> [start] [end]
#
# Output lands in src/assets/video/: <name>-720.mp4, <name>-1280.mp4 and <name>-poster.jpg.
# Longer finished films are better on Vimeo — this is for loops and short placeholders.

set -e
mode=$1; in=$2; name=$3; ss=${4:-0}; to=${5:-}
out="$(dirname $0)/../src/assets/video"
mkdir -p "$out"
trim=(-ss "$ss"); [[ -n "$to" ]] && trim+=(-to "$to")

enc() { # width crf
  if [[ $mode == loop ]]; then audio=(-an); else audio=(-c:a aac -b:a 128k); fi
  ffmpeg -loglevel error -y "${trim[@]}" -i "$in" -vf "scale=$1:-2,format=yuv420p" \
    -c:v libx264 -profile:v high -preset slow -crf $2 "${audio[@]}" -movflags +faststart \
    "$out/$name-$1.mp4"
}
if [[ $mode == loop ]]; then enc 720 28; enc 1280 31; else enc 720 26; enc 1280 28; fi
ffmpeg -loglevel error -y -ss "$ss" -i "$in" -frames:v 1 -vf "scale=960:-2" -q:v 6 "$out/$name-poster.jpg"
ls -lh "$out"/$name-* | awk '{print $5, $9}'
