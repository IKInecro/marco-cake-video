#!/usr/bin/env bash
# QA: render stills at half res for the key frames of all three videos.
# Usage: bash scripts/qa-stills.sh [scale]
set -euo pipefail
SCALE="${1:-0.5}"
mkdir -p out/qa
# frame:scene pairs that cover every scene + every transition
for spec in \
  "V1Product:60" "V1Product:146" "V1Product:200" "V1Product:480" \
  "V1Product:740" "V1Product:870" \
  "V2Web:70" "V2Web:146" "V2Web:160" "V2Web:500" "V2Web:700" "V2Web:870" \
  "V3Story:70" "V3Story:260" "V3Story:400" "V3Story:520" "V3Story:700" "V3Story:870"; do
  id="${spec%%:*}"
  f="${spec##*:}"
  echo "→ $id frame $f"
  npx remotion still src/index.ts "$id" "out/qa/${id}-${f}.png" --frame="$f" --scale="$SCALE" --log=error
done
echo "stills written to out/qa/"
