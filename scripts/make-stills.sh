#!/bin/sh
set -eu
if [ "$#" -ne 2 ]; then
  echo "usage: make-stills.sh <desktop png> <out prefix>" >&2
  exit 2
fi
full=$(ffprobe -v error -select_streams v:0 -show_entries stream=width -of csv=p=0 "$1")
for width in "$full" $((full / 2)); do
  ffmpeg -hide_banner -loglevel error -y -i "$1" -vf "scale=$width:-2:flags=lanczos" -c:v libwebp -quality 82 "$2-$width.webp"
done
