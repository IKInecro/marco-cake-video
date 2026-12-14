# Design & decisions

## The three videos (all 1920×1080, 30 fps, 900 f = 30 s, 2D, SFX-only)

### V1 — product showcase (`src/scenes/V1Product.tsx`)
| # | Scene | Frames |
|---|---|---|
| 1 | Logo slam + glitch + marquees (`01 Menu`) | 140 |
| 2 | Brownies Matcha — promo sticker, chips, count-up Rp15.000 | 230 |
| 3 | Brownies Coklat 250ML → 500ML (`+Rp15.000` arrow, "NAIK KELAS?" panel) | 220 |
| 4 | Bolu 7×22 + Bolu Caramel rows, ticks | 220 |
| 5 | CTA dark — logo, real QR, `MARC0CAKE.PAGES.DEV` | 138 |
Transitions: `slam` · `push` · `wipe` · `glitch`

### V2 — website + ghost (`src/scenes/V2Web.tsx`)
| # | Scene | Frames |
|---|---|---|
| 1 | Ghost intro (`HALO.` speech bubble) | 140 |
| 2 | Real site scrolled inside a `Browser`, cursor + scroll % | 240 |
| 3 | Real menu capture + real variant modal + numbered callouts | 240 |
| 4 | Real cart drawer + total + "STEP 04" | 190 |
| 5 | Success screen: QRIS, order id, pacman, receipt, ghost | 138 |
Transitions: `glitch` · `slam` · `push` · `wipe`

### V3 — student story (`src/scenes/V3Story.tsx`)
| # | Scene | Frames |
|---|---|---|
| 1 | Campus lobby, student + ghost, `TUGAS. LAPER. BOKEK.` | 150 |
| 2 | Phone with real `m-home` + SCAN → ORDER → AMBIL steps | 230 |
| 3 | Phone with real `m-menu`, real mobile variant modal composited on top | 240 |
| 4 | Phone with real `m-cart-clean`, total, `PESAN SEKARANG` | 190 |
| 5 | Finale — 3 product cards, real QR, ticker | 138 |
Transitions: `push` · `slam` · `wipe` · `glitch`

**Frame budget:** 140+230+220+220+138 (=648+300) etc. Each file's scenes sum to
948; minus 4 × 12-frame transitions = **900**.

## Real assets — how they were captured (and why)

The user rejected the first pass: "web di dalam video gak sesuai", "ambil asset
kek ghost di CSS yang udah ada di web aja". So:

- **Ghost** is pure CSS on the site (`#ghost` + `--ghost` palette var, flicker/glitch
  keyframes). Captured with `tools/capture-ghost.mjs` as transparent PNGs at 3× DPR,
  cropped to the alpha body and padded into a **square canvas** (so
  `aspectRatio: 1/1` in `Ghost.tsx` keeps the ghost from looking stretched).
  Four colors: pink, blue, yellow, green.
- **Desktop site**: `tools/capture-site.mjs` drives CDP against the locally served
  site: `home-hero`, `home-full` (1440×2888), `menu`, `variant`, `cart`, `checkout`,
  `success`, then a mobile pass (`m-*`, 1170×2532).
- **Elements at 2x**: `tools/capture-elements.mjs` (menu grid, variant box, hero) and
  `tools/capture-2x.mjs` (cart drawer, menu at DPR 2) for pixel-crisp crops.
- **Mobile elements at 3x**: `tools/capture-mobile-elements.mjs` → `m-el-variant.png`.
- `m-cart-clean.png`: the mobile cart drawer with the leftover menu strip cropped off.
- The success state is owned by the real site but its captured emoji area was empty
  in the DOM, so the success **scene** is rebuilt in Remotion and sits *around* the
  real QR (`qris.webp`) — the only intentional rebuild.

## Motion system

- Springs: `SOFT` (enter), `SNAP` (pop), `SLAM` (slam). Scene delay stagger 4–8 f.
- `drift(frame, amp, speed, phase)` → sinusoidal bob for "living" surfaces.
- `Title` = RGB-split glitch text alternating with a yellow slice band (band was
  reduced to 6 % and burst threshold raised to 0.84 so it doesn't look like scanlines).
- Custom presentations (`transitions.tsx`): `slam` (scale+rotate in, push back out),
  `wipe` (circle reveal), `glitch` (top/bottom inset wipe + jitter),
  `push` (vertical skew push), `zoom`.
- Transition timing: `springTiming({damping:200, stiffness:260, mass:0.6, durationInFrames:12})`.
- Grain (`public/grain.png`, 220 px) + vignette + crop marks for texture.

## Errors hit and their real causes (don't re-introduce)

1. **Fonts not rendering** → `@remotion/google-fonts` timed out; `document.fonts.ready`
   fired before faces were applied. Fix: self-hosted woff2 + explicit `FontFace.load()`
   inside `delayRender`.
2. **Ghost glitch shifted in huge jumps** → transform applied in SVG viewBox units.
   Fix: PNG layers + px transforms in `Ghost.tsx`.
3. **Ghost stretched thin** → cropped PNG needed a non-1 aspect ratio. Fix: square canvas.
4. **`motionBlur` crash** → custom CSS presentations have no canvas renderer. Fix: no `motionBlur`.
5. **Mobile variant modal double-dimmed** → stacking two semi-transparent overlays.
   Fix: dim the menu yourself, composite the clean `m-el-variant.png` without a shadow.
6. **`PhoneShot` did not scale with the phone** → `width` prop was applied twice.
   Fix: `width:100%; height:100%; objectFit:cover` and scale by the phone frame.
7. **Mobile menu reveal mid-animation** → device pixel ratio 3 mobile capture with
   `--force-device-scale-factor=1` mismatch. Fix: set DPR through CDP
   `Emulation.setDeviceMetricsOverride`, poll until menu cards exist, then capture.
8. **`V1Product` empty right side in the CTA** → QR was at `top:250` while the URL
   text was at `top:640` (overlap) / `top:700`. Fix: QR `top:220`, URL block `top:700`.
9. **Phone screenshots looked off-center / cropped** → `PhoneShot` fixed width and
   `m-menu` captured with a menu card mid-reveal. Fix: `objectFit:cover`, poll the DOM
   until menu cards exist before capturing, DPR set via CDP.
10. **V2 success scene empty in the right middle** → added a receipt card + confetti
    + ghost so the layout isn't lopsided; the speech bubbles over the menu still work.

## What NOT to do

- Do not import music/BGM. Not even as a "placeholder".
- Do not use `@react-three` or 3D transforms.
- Do not port the old hand-drawn `WebMock.tsx` back; it was deleted. Real captures only.
- Do not add more scenes without re-budgeting frames to exactly 900.
