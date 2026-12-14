# Rules & context for AI agents working on MARCO CAKE video

This file is read automatically by OpenCode (AGENTS.md) and points to the rest.
Keep it short; put detail under `docs/` and `memory/`.

## Hard rules (never break these)

1. **No BGM, ever.** `bgm.mp3` (and any music file) must never be imported, copied into
   `public/`, or referenced in `src/`. Audio is SFX only (motion/transition sounds).
2. **No voice-over.** The ghost "speaks" via glitch text + SFX, never spoken audio.
3. **Format is fixed:** 16:9, 1920×1080, 30 fps, exactly 900 frames (30 s), pure 2D.
   Do not add 3D, `@react-three/*`, or depth effects.
4. **Use the real site assets, not invented ones.** Ghost = captured CSS ghost PNGs
   (`public/ghost-{pink,blue,yellow,green}.png`). Web mock = real screenshots in
   `public/site/`. Don't recreate UI by hand when a real capture exists.
5. **Style = the site's neo-brutalism:** ink `#111`, pink `#FF4D8D`, blue `#0038FF`,
   yellow `#FACC15`, orange `#FF5500`; 3 px black borders, hard offset shadows,
   Oswald / Space Grotesk / JetBrains Mono (self-hosted, see `src/components/Fonts.tsx`).
6. **Fonts stay self-hosted.** `Fonts.tsx` loads `public/fonts/*.woff2` with
   `FontFace` + `delayRender`. Do **not** switch back to `@remotion/google-fonts`
   (it timed out renders) and do not remove the `delayRender` gate.
7. **Motion blur only on built-in presentations.** Custom CSS presentations in
   `src/components/transitions.tsx` have no canvas renderer, so passing
   `motionBlur` on them throws: *"This presentation does not provide a canvas
   renderer for motionBlur"*. Keep custom presentations free of `motionBlur`.
8. **Scene budgets must keep each composition at exactly 900 frames:**
   `sum(scene durations) − sum(transition durations) = 900`.
   Current: 5 scenes/video, 12-frame transitions, 16:13 spring timing.
9. **QA before render:** run `npm run typecheck`, then `npm run qa` (stills at 0.5×)
   and actually look at every still. Only then render MP4s.

## How to render

```bash
npm install
npm run typecheck
npm run dev            # Remotion Studio, live preview
npm run qa             # stills → out/qa/
npm run render:v1      # → out/v1-produk.mp4
npm run render:v2      # → out/v2-web.mp4
npm run render:v3      # → out/v3-story.mp4
npm run render:all
```

Rendering is CPU + RAM heavy (Chromium per worker). On a big machine use the
default concurrency; on a small one `--concurrency=2`. Add `--log=error` to keep
output readable. If a render is OOM-killed, lower concurrency and/or close Chrome.

Verify output (no `ffprobe` needed):

```bash
node_modules/@remotion/compositor-*/ffprobe -v error -show_entries \
  stream=width,height,r_frame_rate:format=duration out/v1-produk.mp4
```

## Project map

| Path | What |
|---|---|
| `src/Root.tsx` | registers `V1Product`, `V2Web`, `V3Story` (1920×1080, 30 fps, 900 f) |
| `src/theme.ts` | tokens: `C` (colors), `F` (fonts), `NEO` (border/shadow/radius), `W/H/FPS/DUR` |
| `src/scenes/V1Product.tsx` | video 1 — product showcase (logo, matcha, brownies 250/500, bolu+caramel, CTA) |
| `src/scenes/V2Web.tsx` | video 2 — ghost intro, real site scroll, menu + variant modal, cart drawer, success |
| `src/scenes/V3Story.tsx` | video 3 — campus story, real mobile app in a phone frame, finale |
| `src/components/ui.tsx` | design/motion primitives (`Bg`, `Title`, `Kicker`, `Sticker`, `Pill`, `Price`, `Marquee`, `Speak`, `Tick`, `Step`, `CaptionBar`, `Sfx`, springs) |
| `src/components/Site.tsx` | `Browser`, `SiteViewport`, `Cursor`, `Phone`, `PhoneShot`, `ProductCard` |
| `src/components/Ghost.tsx` | real CSS ghost PNG + RGB-slice glitch |
| `src/components/transitions.tsx` | custom `TransitionSeries` presentations: `slam`, `wipe`, `glitch`, `push`, `zoom` |
| `src/components/Human.tsx` | flat SVG student character |
| `public/site/` | real captures (desktop, mobile, elements, 2x) |
| `public/sfx/` | SFX; site wavs + procedural ones from `tools/make-sfx.py` |
| `public/products/` | product photos copied from the site |
| `tools/` | CDP capture scripts (site, ghost, elements, 2x, mobile) |
| `tools/make-sfx.py` | regenerates procedural SFX |
| `scripts/qa-stills.sh` | still QA grid |
| `scripts/capture-assets.sh` | re-capture all real-site assets |
| `memory/` | full project memory: session history + compaction summaries |
| `docs/` | setup, design decisions, how-to |

## Skills

Installed skills live in `skills/` (see `docs/SKILLS.md`). Copy them to
`~/.agents/skills/` on the new machine, then OpenCode can use them.
