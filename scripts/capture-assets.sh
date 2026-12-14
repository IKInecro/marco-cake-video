#!/usr/bin/env bash
# Capture real UI assets from the local MARCO CAKE site into public/.
# Needs: python3 (http.server), a Chromium for CDP, and node.
#
#   terminal 1:  cd marco-cake && python3 -m http.server 8099 --bind 127.0.0.1
#   terminal 2:  <chromium> --headless --no-sandbox --remote-debugging-port=9222 about:blank
#   terminal 3:  bash scripts/capture-assets.sh
#
# Playwright users can just: npx playwright install chromium
set -euo pipefail
BASE="${1:-http://localhost:8099}"

if ! curl -sf -o /dev/null "$BASE/"; then
  echo "site not reachable at $BASE — start: cd marco-cake && python3 -m http.server 8099 --bind 127.0.0.1" >&2
  exit 1
fi
if ! curl -sf -o /dev/null http://127.0.0.1:9222/json/version; then
  echo "no CDP endpoint on :9222 — start a headless Chromium with --remote-debugging-port=9222" >&2
  exit 1
fi

node tools/capture-site.mjs "$BASE"
node tools/capture-elements.mjs
node tools/capture-2x.mjs
node tools/capture-ghost.mjs
node tools/capture-mobile-elements.mjs

python3 - <<'PY'
from PIL import Image
# cart drawer crop from the 2x full viewport capture (drawer = right 390 css px)
im = Image.open('public/site/cart2x.png')
w, h = im.size
im.crop((w - 780, 0, w, h)).save('public/site/el-cart.png')
# mobile cart: drop the leftover menu strip on the left
im = Image.open('public/site/m-cart.png')
w, h = im.size
im.crop((int(w * 0.075), 0, w, h)).save('public/site/m-cart-clean.png')
# square canvases for the ghost sprites (crop alpha bbox, pad 48px)
for name in ('pink', 'blue', 'yellow', 'green'):
    p = f'public/ghost-{name}.png'
    im = Image.open(p).convert('RGBA')
    body = im.crop(im.split()[3].point(lambda v: 255 if v > 128 else 0).getbbox())
    side = max(body.size) + 48
    canvas = Image.new('RGBA', (side, side), (0, 0, 0, 0))
    canvas.alpha_composite(body, ((side - body.size[0]) // 2, (side - body.size[1]) // 2))
    canvas.save(p)
print('captures normalised')
PY

echo "done — assets in public/ and public/site/"
