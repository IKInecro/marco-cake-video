# NEXT — where the work stopped

**Date:** 2026-12-14 (last full session, before moving to a bigger laptop)

## Status

- All three scenes (`V1Product`, `V2Web`, `V3Story`) are on the real-asset system
  and `npx tsc --noEmit` is **clean**.
- Stills were rendered and QA'd once (`out/stills`, `out/qa`); several layout bugs
  were fixed after that review (see `docs/DESIGN.md` → "Errors").
- **The final MP4s have NOT been rendered.** A render was started on the original
  laptop but cancelled — too little RAM (~1.3–1.9 GB free).
- Edits made *after* the last QA pass are typechecked but **never rendered to a still**:
  see the list below.

## Next move (bigger laptop)

```bash
npm install
npm run typecheck
npm run qa             # look at out/qa/*.png — especially V3Story-520/700/870
npm run render:all     # or render:v1 / :v2 / :v3
```

Verify: 1920×1080, 30/1, ~30.0 s each; audio SFX-only (no music anywhere).

## Polish backlog (only if stills show problems)

1. V2 Scene 2: tune the site scroll distance (`scroll` map, `[26, 200] → 0…-1680`).
2. V1 Matcha: if the title crowds the photo, shrink `Title` 150 → 140.
3. V3 Scene 3: the composited mobile variant modal (`m-el-variant.png`) sits at
   `left:20, top:74, width:390` inside a 430-wide phone — verify no clipping.
4. Ghost sprites are now square 1392×1392 canvases — check they aren't too large.
5. All 12 SFX names used in scenes exist as files in `public/sfx/`:
   `whoosh, pop, glitch, tick, ding, swipe, thud, ghost-touch1, ghost-touch2,
   pilih_pilih_rasaatautoping, pesanan-terkirim, tambah-kurang-barang`.

## Files changed after the last QA pass (unverified visually)

- `src/scenes/V2Web.tsx` — SuccessScene: receipt card + confetti + ghost moved down;
  CartScene: `Arrow` removed, "TOTAL & STOCK OTOMATIS" bubble added; MenuVariant:
  dim 0.45, `Step` above the dim layer.
- `src/scenes/V3Story.tsx` — PhoneMenu: real `m-el-variant.png` composite (no
  double-dim); PhoneCart: `m-cart-clean`; Finale: ticker sticker.
- `src/components/Site.tsx` — `PhoneShot` uses `objectFit: cover`.
- `src/components/ui.tsx` — `Title` glitch band 6 %, burst threshold 0.84.
- `public/ghost-*.png` — square canvases (alpha-body crop + 48 px padding).
- `public/site/m-cart-clean.png` — new crop.
