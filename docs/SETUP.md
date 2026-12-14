# Setup: clone & render on a bigger laptop

Target: any Linux / macOS laptop with a real browser-capable CPU and **≥ 8 GB RAM**
(16 GB is comfy). Node 20+ required.

## 0. Prereqs

```bash
node -v            # 20.19+, 22.13+ or 24+ (package.json engines)
git --version
python3 --version  # only for the capture scripts / SFX generator
```

## 1. Clone

```bash
git clone https://github.com/IKInecro/marco-cake-video.git
cd marco-cake-video/marco-video
npm install        # installs Remotion + @remotion/transitions
```

`public/` (real screenshots, ghost PNGs, fonts, products, SFX) is committed —
nothing to download.

## 2. Sanity check

```bash
npm run typecheck  # tsc --noEmit must be silent
npm run qa         # renders out/qa/*.png at 0.5 scale
open out/qa        # look at all of them
```

## 3. Render

```bash
npm run render:all
ls -lh out/
# out/v1-produk.mp4  out/v2-web.mp4  out/v3-story.mp4
```

Single video: `npm run render:v1` (or `render:v2`, `render:v3`).
Full quality but slow / low RAM: append `-- --concurrency=2 --log=error`.

## 4. Verify

```bash
node_modules/@remotion/compositor-*/ffprobe -v error -show_entries \
  stream=width,height,r_frame_rate:format=duration out/v1-produk.mp4
# expect 1920x1080, 30/1, ~30.0 s
```

Audio must be SFX-only. Quick level check without ffprobe:

```bash
node_modules/@remotion/compositor-*/ffmpeg -v error -i out/v1-produk.mp4 \
  -af volumedetect -f null - 2>&1 | tail -3
```

## 5. Optional: Re-capture real site assets

Only needed if the site changes. See `scripts/capture-assets.sh` header.

```bash
# terminal 1
git clone https://github.com/IKInecro/marco-cake.git ../../marco-cake
cd ../../marco-cake && python3 -m http.server 8099 --bind 127.0.0.1

# terminal 2 (or install Playwright's Chromium)
npx playwright install chromium
~/.cache/ms-playwright/chromium_headless_shell-*/chrome-linux/headless_shell \
  --no-sandbox --remote-debugging-port=9222 about:blank

# terminal 3
cd marco-video && bash scripts/capture-assets.sh
```

## 6. Optional: regenerate procedural SFX

```bash
python3 tools/make-sfx.py && cp public/sfx/gen/*.wav public/sfx/
```

Never add `bgm.mp3` back. The rule is absolute.

## Troubleshooting

| Symptom | Fix |
|---|---|
| Render OOM-killed | `--concurrency=2` (or 1), close other Chromium windows, close the Studio |
| "presentation does not provide a canvas renderer for motionBlur" | remove `motionBlur` from transitions using the custom presentations |
| Fonts fall back to system font | `public/fonts/*.woff2` missing, or `Fonts.tsx` loader broken |
| Still shows wrong/missing screenshots | `public/site/` capture missing; re-run capture script |
| Studio slow | normal; Studio is fine for small edits, render stills for real checks |
