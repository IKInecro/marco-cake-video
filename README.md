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

Setup sekali, di folder kosong:

```bash
git clone https://github.com/IKInecro/marco-cake-video.git
cd marco-cake-video
git fetch origin assets memory reference

git archive origin/assets    --prefix=public/ | tar -x
mkdir -p memory && git archive origin/memory | tar -x -C memory --strip-components=1
git archive origin/reference --prefix=reference/ | tar -x

# skill yang harus terpasang di ~/.agents/skills
cp -r reference/skills/video-shotcraft reference/skills/awesome-skills ~/.agents/skills/
cp -r .opencode/skills/marco-video ~/.agents/skills/
git clone --depth 1 https://github.com/remotion-dev/skills.git /tmp/rs
cp -r /tmp/rs/skills/* ~/.agents/skills/

npm install
```

Hasil akhir folder:

```
marco-cake-video/
├─ src/ components/ docs/ tools/ scripts/ ...   ← kode project (branch main)
├─ AGENTS.md        ← rules keras, dibaca OpenCode otomatis
├─ .opencode/skills/marco-video/SKILL.md        ← skill project
├─ public/          ← aset asli site (branch assets)
├─ memory/          ← ingatan AI: NEXT.md, transkrip, compaction (branch memory)
└─ reference/       ← website sumber + skill (branch reference)
```

(`git archive` ikut Git — tanpa submodule, tanpa tool tambahan.)

## Prompt untuk OpenCode di laptop baru

Ada di **`memory/CONTINUE_PROMPT.md`**. Cara pakai:

```bash
cat memory/CONTINUE_PROMPT.md | xclip -selection clipboard   # atau: cat lalu copy manual
opencode
# tempel isi prompt, Enter
```

Prompt itu nge-suruh agent: baca `AGENTS.md` → `memory/NEXT.md` →
`docs/DESIGN.md` → `docs/SETUP.md`, rangkum status, baru lanjut.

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
