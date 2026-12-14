# Compaction 1 (status=completed, reason=auto, {'created': 1797224811388})

## Objective
- Build 3 Remotion motion-graphic videos (16:9, 1920×1080, 30fps, 30s each, 2D only) for MARCO CAKE based on the existing website: (1) products only, (2) ghost mascot showing the web + brownies ordering, (3) 2D human student story with mascot, products, and a buyer.
- Earlier deliverables (already done): 5 product ideas, and an A4 PDF table of product concept components.

## Requirements
- Videos: 16:9, 30 seconds, 30fps; no 3D, pure 2D motion.
- No voice-over: on-screen text + SFX only.
- NO BGM at all — explicitly forbidden: “jangan ada audio dari bgm.mp3 … jangan ada bgm nya”. Only motion/transition SFX.
- Products to feature: brownies matcha, brownies coklat (250ml/500ml), bolu.
- Style must match the MARCO CAKE site: neo-brutalism, pink `#FF4D8D`, blue `#0038FF`, yellow `#FACC15`, orange `#FF5500`, thick black borders/hard shadows, glitch logo, ghost mascot.
- Ghost glitches visually; its speech appears as glitch text/SFX (no spoken audio).

## Decisions
- Installed official Remotion skills from `remotion-dev/skills` into `~/.agents/skills/` (14 skills incl. remotion-best-practices, remotion-create, remotion-render).
- Created a new Remotion project at `/home/jawaa/marco-video`; existing site `/home/jawaa/marco-cake` untouched.
- Assets copied into `public/` (logo, topi, QR, products, SFX); original site asset names mapped to clean names.
- Ghost and human are rebuilt as flat SVG components (PNG ghost only 32px).
- Custom synthesized transition SFX (whoosh/pop/glitch/tick/ding/swipe/thud) via Python wave synth; site wav SFX also used; `bgm.mp3` excluded.
- Fonts self-hosted (Oswald, Space Grotesk, JetBrains Mono woff2) because Google Fonts fetches caused render timeouts; loaded via `FontFace` API + `delayRender`.
- Render stills first for review, then full MP4s.

## Work State
### Completed
- Skill install; project scaffold; assets/fonts/SFX prepared.
- 3 compositions implemented: `V1Product`, `V2Web`, `V3Story` (Root.tsx, 900 frames each).
- Shared components: `ui.tsx` (Bg, NeoBox, GlitchText, Sticker, PriceTag, PixelHeart/Star, Scanlines, Sfx, Flash, CaptionBar), `Ghost.tsx`, `Human.tsx`, `WebMock.tsx` (ProductCard, SiteScreen, Browser), `products.ts`, `Fonts.tsx`.
- Fixed ghost glitch offset bug (was translating in viewBox units, 6 units ≈ 100px).
- Fixed font fallback (now renders Oswald/Space Grotesk/JetBrains Mono correctly).
- Stills verified for most scenes: intro, matcha, brownies, bolu, outro, web, pick modal, phone order, eating, campus, finale.

### Active
- Final visual QA of remaining stills (f2-50, f2-680, f2-800, f3-60, f3-240, f3-430, f3-650, f3-800, f1-820), then render the 3 MP4s.

### Blocked
- (none)

## Next Move
1. Review remaining stills in `out/frames/` (notably `f2-50`, `f2-680`, `f2-800`, `f3-60`, `f3-240`, `f3-800`, `f1-820`).
2. Minor polish if needed (V1 brownies scene has empty bottom space; V2 outro layout; phone screen crop shows “RCO CAKE” cut off on left — consider shifting SiteScreen translate).
3. Render finals: `npx remotion render V1Product out/v1-produk.mp4`, `V2Web out/v2-web-ghost.mp4`, `V3Story out/v3-story.mp4` (low RAM ~1.3GB; use modest concurrency).
4. Report output paths + summarize scenes; mention no BGM, SFX-only.

## Relevant Files
- `/home/jawaa/marco-video/src/Root.tsx`: registers 3 compositions (V1Product/V2Web/V3Story, 1920×1080, 30fps, 900 frames).
- `/home/jawaa/marco-video/src/scenes/V1Product.tsx`: products-only video (Intro/Matcha/Brownies/Bolu/Outro).
- `/home/jawaa/marco-video/src/scenes/V2Web.tsx`: ghost + website walkthrough + pick modal + checkout + outro.
- `/home/jawaa/marco-video/src/scenes/V3Story.tsx`: campus story, ghost offer, phone order, eating, finale.
- `/home/jawaa/marco-video/src/components/WebMock.tsx`: site replica (SiteScreen/Browser/ProductCard).
- `/home/jawaa/marco-video/src/components/Ghost.tsx`: pixel SVG ghost with glitch layers.
- `/home/jawaa/marco-video/src/components/Human.tsx`: flat SVG student character (phone/cup/eating variants).
- `/home/jawaa/marco-video/src/components/ui.tsx`: design system primitives + GlitchText + Sfx.
- `/home/jawaa/marco-video/src/theme.ts`: colors/fonts/size constants (F, C, NEO).
- `/home/jawaa/marco-video/src/components/Fonts.tsx`: local FontFace loader with delayRender.
- `/home/jawaa/marco-video/public/`: copied assets (logo.png, topi.webp, products/, sfx/, fonts/, qr-web.png, qris.webp).
- `/home/jawaa/marco-video/out/frames/`: review stills.
- `/home/jawaa/marco-video/tools/make-sfx.py`: synthesizes transition SFX.
- `/home/jawaa/marco-cake/`: source website/assets (unchanged).
- `/home/jawaa/prompt-lab-marco-cake/konsep-produk-marco-cake.pdf`: earlier completed A4 table PDF.

## Important Context
- `bgm.mp3` must never appear in any composition audio.
- SFX files: site wavs (`ghost-touch1/2`, `pilih_pilih_rasaatautoping`, `pesanan terkirim`, `tambah kurang barang di keranjang`, `mau ini`, `error_belum_isi_rasa`, `batal`, `tombol keranjang`) + generated (`sfx/gen/*.wav`).
- Fonts failed initially because `document.fonts.ready` fired before styles applied; solution is explicit `FontFace.load()` in `Fonts.tsx`. Do not revert to `@remotion/google-fonts`.
- Render environment is memory-tight (~1.3GB available); parallel renders may fail, retry or reduce concurrency.
- `GlitchText` offsets are scaled to font size (unit = size×0.028) after earlier oversized offsets.
- Product image `products/bolu.webp` was replaced with `/home/jawaa/marco-cake/asset/bolu/2.webp` (chocolate donut-cake photo); `caramel.webp` uses `bolu-caramel.webp`.
- V2 PickScene: Browser viewport 1300×760, scroll `translateY(-300px)`; WebScene viewport 1340×700, scroll 0→-300.
- Preview: `npx remotion studio`; stills: `npx remotion still <Id> out/frames/x.png --frame=N`.