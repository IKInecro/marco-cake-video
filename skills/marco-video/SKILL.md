---
name: marco-video
description: Continue the MARCO CAKE Remotion video project (3× 16:9 30s neo-brutalist motion videos). Use when working in marco-video or on MARCO CAKE videos.
---

# marco-video

Read `AGENTS.md` (hard rules), then `memory/NEXT.md` (where work stopped), then
`docs/DESIGN.md` + `docs/SETUP.md`.

Load `video-shotcraft` (skills/video-shotcraft) for shot/transition/sound-crafting
questions, and `awesome-skills` when you need to find another skill.

## Fast path

```bash
npm run typecheck && npm run qa        # prove it compiles and stills look right
npm run render:all                     # 3 MP4s into out/
```

## When something looks wrong in a still

1. Check the scene file (`src/scenes/*.tsx`) and the primitive (`ui.tsx`, `Site.tsx`, `Ghost.tsx`).
2. Real-asset mismatch? Re-capture with `scripts/capture-assets.sh` (see `docs/SETUP.md`).
3. Never "fix" it by replacing real captures with hand-drawn replicas.

## Memory

`memory/` holds the original session transcript and the compaction summaries.
When you finish a chunk of work, append a short entry to `memory/NEXT.md`.
