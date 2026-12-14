# Compaction 2 (status=completed, reason=auto, {'created': 1797230551897})

## Objective
- Build 3 Remotion motion-graphic videos (16:9, 1920×1080, 30fps, 30s, 2D only) for MARCO CAKE, now undergoing a major quality upgrade: better transitions, real-site-accurate web mock, smoother "ultra motion" animation, more detailed text.

## Requirements
- 16:9, 30 s, 30 fps, pure 2D (no 3D).
- No voice-over; on-screen text + SFX only; absolutely no BGM (`bgm.mp3` forbidden).
- Products: brownies matcha, brownies coklat (250ml/500ml), bolu.
- Style matches site: neo-brutalism, pink `#FF4D8D`, blue `#0038FF`, yellow `#FACC15`, orange `#FF5500`, thick black borders, hard shadows, glitch logo, ghost mascot.
- Ghost glitches visually; speech is glitch text/SFX, no spoken audio.
- New user feedback (latest): transitions "belum bagus banget", web mock inside video "gak sesuai", video "gak smooth", transitions/text "masih kurang detail" → wants "ultra motion", and wants assets taken from the site's CSS (e.g. the CSS ghost) instead of invented ones.
- User asked to add the skill repo https://github.com/ningzimu/awesome-skills to improve results.

## Decisions
- Old 3 MP4s rendered successfully but rejected; rebuilding with real site captures + real CSS ghost rather than hand-drawn replicas.
- Site fidelity approach: headless-Chrome (CDP) screenshots of the live local site (desktop + mobile) and the real CSS ghost captured as transparent PNGs in 4 palette colors.
- Installed skills: `awesome-skills` and `video-shotcraft` into `~/.agents/skills/`.
- Installed `@remotion/transitions@4.0.549`; plan is custom presentations (slam/glitch/zoom/iris) via TransitionSeries + `motionBlur`.
- Keeping fonts self-hosted (`Fonts.tsx` FontFace + delayRender); keep 900-frame compositions.
- Planned scene budgets: 5 scenes/video, ~12-frame transitions, scene durations summing to 948 (sum − 4×12 = 900).

## Work State
### Completed
- Earlier: 5 product ideas, A4 PDF table, project scaffold, 3 compositions, assets/fonts/SFX, custom transitions SFX synth, first-pass stills QA.
- Fixed SFX 404 (generated wavs copied from `public/sfx/gen/` to `public/sfx/`).
- Three MP4s rendered and verified (30.02 s, 1920×1080, 30 fps, SFX-only confirmed via amplitude analysis, no bgm reference in `src/`): `out/v1-produk.mp4` (7.8 MB), `out/v2-web-ghost.mp4` (5.9 MB), `out/v3-story.mp4` (5.6 MB).
- Installed `awesome-skills` (meta-skill) and `video-shotcraft` skills.
- Captured real site: `public/site/` = `home-hero.png` (1440×1000), `home-full.png` (1440×2888), `menu.png`, `variant.png`, `cart.png`, `checkout.png`, `success.png` (success captured a loading modal, not success state), plus mobile 1170×2532: `m-home.png`, `m-menu.png`, `m-variant.png`, `m-cart.png`, `m-checkout.png`.
- Captured real CSS ghost as transparent PNGs, cropped: `public/ghost-pink.png`, `ghost-blue.png`, `ghost-yellow.png`, `ghost-green.png` (~1752×1934, includes blur shadow).
- Generated `public/grain.png` (220×220 film grain tile).
- Installed `@remotion/transitions`.
- Rewrote `src/theme.ts` (added `mist`, `NEO.radius` 24/16).
- Rewrote `src/components/ui.tsx` (SOFT/SNAP/SLAM springs, `drift`, `useStagger`, `Grain`, `Vignette`, `Bg`, `Title`, `Kicker`, `Marker`, `Underline`, `NeoBox`, `Sticker`, `Pill`, `Price` count-up, `Marquee`, `CropMarks`, `PixelHeart`, `PixelStar`, `Scanlines`, `Sfx`, `Flash`, `CaptionBar`).
- Rewrote `src/components/Ghost.tsx` to use real PNGs with slice/RGB glitch, bob and flip.
- Wrote `src/components/Site.tsx` (`SiteShot`, `Browser`, `SiteViewport`, `Cursor`, `Phone`, `PhoneShot`, restyled `ProductCard` matching the real site card, `ChipRow`).

### Active
- Rebuilding the three scene files on the new components: custom transition presentations in `src/components/transitions.tsx` (not yet written), then `V1Product`, `V2Web`, `V3Story` rewrites, then stills QA and re-render.

### Blocked
- (none)

## Next Move
1. Write `src/components/transitions.tsx`: custom `TransitionPresentation` (modes up/left/zoom/glitch/iris) using `presentationProgress`/`presentationDirection`, plus `springTiming`.
2. Rewrite `src/scenes/V1Product.tsx` (logo slam, matcha, brownies 250/500, bolu+caramel, dark QR CTA) with staggered springs, marquee, count-up prices.
3. Rewrite `src/scenes/V2Web.tsx` with real captures: ghost intro, `home-full` scroll inside `Browser`, `variant.png` zoom + callouts, `cart.png` drawer, custom success + QR.
4. Rewrite `src/scenes/V3Story.tsx` with real `m-home`/`m-menu`/`m-variant`/`m-cart` inside `Phone`, tap ripples, plus campus/offer/eat/finale.
5. Verify `npx tsc --noEmit`, render stills for review, then render 3 MP4s sequentially (`--concurrency=2 --log=error`), confirm durations/audio.

## Relevant Files
- `/home/jawaa/marco-video/src/components/ui.tsx`: new design/motion primitives (just rewritten).
- `/home/jawaa/marco-video/src/components/Site.tsx`: browser/phone/site-screenshot/product-card components (just written).
- `/home/jawaa/marco-video/src/components/Ghost.tsx`: real CSS-ghost PNG with glitch layers.
- `/home/jawaa/marco-video/src/theme.ts`: tokens (`C`, `F`, `NEO`, `W/H/FPS/DUR`).
- `/home/jawaa/marco-video/src/components/Fonts.tsx`: local FontFace loader with `delayRender` (do not revert).
- `/home/jawaa/marco-video/src/scenes/V1Product.tsx`, `V2Web.tsx`, `V3Story.tsx`: scenes to rewrite on new components.
- `/home/jawaa/marco-video/src/Root.tsx`: registers V1Product/V2Web/V3Story, 1920×1080, 30fps, 900 frames.
- `/home/jawaa/marco-video/public/site/`: real site screenshots (desktop + mobile).
- `/home/jawaa/marco-video/public/ghost-{pink,blue,yellow,green}.png`, `public/grain.png`: new real assets.
- `/home/jawaa/marco-video/tools/capture-site.mjs`, `tools/capture-ghost.mjs`: CDP capture scripts (chrome on port 9222, site on 8099).
- `/home/jawaa/marco-cake/`: source site (`index.html`, `css/style.css`, `js/app.js`, `data/menu.json` — 6 products with names/prices).
- `/home/jawaa/marco-video/out/`: old MP4s (superseded) + `frames/` review stills.

## Important Context
- Serve site for captures: `python3 -m http.server 8099 --bind 127.0.0.1` from `/home/jawaa/marco-cake`; Chrome is `~/.cache/ms-playwright/chromium_headless_shell-1200/chrome-linux/headless_shell --no-sandbox --remote-debugging-port=9222`.
- Real site uses Space Grotesk/Oswald/JetBrains Mono, cards radius 24, border 3, shadow 8, pill price/desc, "MAU INI!!" button; 6 products incl. Bolu 7×22 (Rp45.000), Bolu Caramel (Rp65.000), Soft Pull-Apart Bread 9/16.
- Ghost is CSS-built on the real site (palette via `--ghost`), animated with flicker/glitch keyframes — reproduced as captured PNGs plus React slice glitch.
- Site SFX wavs live in `public/sfx/`; generated ones (`whoosh, pop, glitch, tick, ding, swipe, thud`) were copied up from `gen/` — all referenced as `sfx/<name>.wav`.
- Render env is memory-tight (~1.3–1.9 GB available); disk `/` ~96% full, free `build/` and old frames before rendering.
- `ffprobe`/`volumedetect` unavailable; use bundled ffmpeg at `node_modules/@remotion/compositor-linux-arm64-gnu/ffmpeg` and Python `wave` for verification.
- `bgm.mp3` must never be referenced.