#!/usr/bin/env bash
# Join the shots and the mix into docs/media, at 1080p and 720p.
set -euo pipefail
cd "$(dirname "$0")/.."
OUT="${FILM_OUT:-studio/out}"; M=docs/media; mkdir -p "$M"
node studio/captions.mjs > "$OUT/cut.txt"   # shot folders and lengths; also writes the captions
parts=()
while read -r shot from count; do
  last=$(printf '%s/%s/%04d.jpg' "$OUT" "$shot" $((from + count - 1)))
  [[ -f "$last" ]] || { echo "$shot is shorter than the edit wants: no $last" >&2; exit 1; }
  ffmpeg -nostdin -v error -y -framerate 60 -start_number "$from" -i "$OUT/$shot/%04d.jpg" -frames:v "$count" -c:v libx264 -preset fast -crf 12 -pix_fmt yuv420p "$OUT/$shot.mp4"
  parts+=("file '$(realpath "$OUT/$shot.mp4")'")
done < "$OUT/cut.txt"
printf '%s\n' "${parts[@]}" > "$OUT/list.txt"
ffmpeg -v error -y -f concat -safe 0 -i "$OUT/list.txt" -c copy "$OUT/picture.mp4"
# Two passes, so the loudness lands on -16 LUFS without pumping.
stats=$(ffmpeg -hide_banner -i "$OUT/mix.wav" -af loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
get() { node -e "console.log(JSON.parse(process.argv[1])[process.argv[2]])" "$stats" "$1"; }
ffmpeg -v error -y -i "$OUT/mix.wav" -af "loudnorm=I=-16:TP=-1.5:LRA=11:measured_I=$(get input_i):measured_TP=$(get input_tp):measured_LRA=$(get input_lra):measured_thresh=$(get input_thresh):offset=$(get target_offset):linear=true" -ar 48000 "$OUT/sound.wav"
len=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT/picture.mp4")
fade="fade=t=in:d=0.5,fade=t=out:st=$(node -p "($len-0.6).toFixed(2)"):d=0.6"
common=(-c:a aac -b:a 160k -ac 2 -movflags +faststart -map_metadata -1 -shortest)
ffmpeg -v error -y -i "$OUT/picture.mp4" -i "$OUT/sound.wav" -vf "$fade" -c:v libx264 -preset slow -crf 22 -maxrate 5M -bufsize 10M -pix_fmt yuv420p -profile:v high "${common[@]}" "$M/trailer-1080.mp4"
ffmpeg -v error -y -i "$OUT/picture.mp4" -i "$OUT/sound.wav" -vf "$fade,scale=1280:720:flags=lanczos" -r 60 -c:v libx264 -preset slow -crf 24 -maxrate 2300k -bufsize 5M -pix_fmt yuv420p -profile:v high "${common[@]}" "$M/trailer-720.mp4"
ls -la "$M"/trailer*
