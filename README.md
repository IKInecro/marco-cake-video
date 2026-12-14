# MARCO CAKE — video project

3 × Remotion motion-graphic videos for MARCO CAKE: **16:9, 1920×1080, 30 fps, 30 s,
pure 2D, SFX only — no BGM, no voice-over.**

The payload is ~100 MB, so it lives across four branches:

| Branch | Contents | ~size |
|---|---|---|
| `main` | source code, components, docs, tooling | 0.7 MB |
| `memory` | original session transcript, compaction summaries, `NEXT.md` | 0.12 MB |
| `assets` | `public/` — real captures, ghost PNGs, fonts, products, SFX | 18 MB |
| `reference` | source website `marco-cake/` + `skills/` (video-shotcraft, awesome-skills) | 58 MB |

## Clone everything

```bash
git clone https://github.com/IKInecro/marco-cake-video.git
cd marco-cake-video

# 1) real assets into the project
git fetch origin assets
git archive FETCH_HEAD --prefix=public/ | tar -x   # → ./public (project root)

# 2) AI memory
mkdir -p memory
git fetch origin memory
git archive FETCH_HEAD | tar -x -C memory          # → ./memory/NEXT.md etc.

# 3) reference (source site + skills)
mkdir -p reference
git fetch origin reference
git archive FETCH_HEAD | tar -x -C reference
```

(`git archive` is part of Git; no submodules, no extra tools.)

## Render

```bash
npm install
npm run typecheck
npm run qa                 # stills → out/qa (look at all of them)
npm run render:all         # → out/v1-produk.mp4  out/v2-web.mp4  out/v3-story.mp4
```

Needs Node 20.19+/22.13+/24+ and ≥ 8 GB RAM (16 GB comfy). Full details:
`docs/SETUP.md`.

## Where the previous AI left off

Read `memory/NEXT.md`: what is done, what is **not rendered yet**, which edits were
made after the last QA pass without a visual check, and the polish backlog.

## Rules

`AGENTS.md`. Short version: no BGM ever, no voice-over, exactly 900 frames per video,
real site assets only, self-hosted fonts, no `motionBlur` on the custom transitions.

## Skills on the new laptop

```bash
cp -r reference/skills/video-shotcraft reference/skills/awesome-skills ~/.agents/skills/
cp -r .opencode/skills/marco-video ~/.agents/skills/
git clone --depth 1 https://github.com/remotion-dev/skills.git /tmp/rs
cp -r /tmp/rs/skills/* ~/.agents/skills/
```

Details: `docs/SKILLS.md`.
