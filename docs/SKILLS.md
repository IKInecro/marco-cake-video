# Skills & agent setup

## Skills that must be installed

| Skill | Status | Install |
|---|---|---|
| `remotion-best-practices` (+ the 13 other Remotion skills) | official, recommended | `git clone --depth 1 https://github.com/remotion-dev/skills.git /tmp/rs && cp -r /tmp/rs/skills/* ~/.agents/skills/` |
| `video-shotcraft` | installed, **bundled** here (56 MB) | `cp -r skills/video-shotcraft ~/.agents/skills/` |
| `awesome-skills` | installed, **bundled** here | `cp -r skills/awesome-skills ~/.agents/skills/` |
| `marco-video` | project skill, **bundled** | `cp -r marco-video/.opencode/skills/marco-video ~/.agents/skills/` (or leave it in `.opencode/skills/`, OpenCode picks it up from the repo) |
| `brainstorming`, `using-superpowers`, `systematic-debugging`, `test-driven-development`, … | from the user's superpowers setup | same source as before |

OpenCode loads skills from `~/.agents/skills/` (global) and `.opencode/skills/` (project).
After copying, verify:

```bash
ls ~/.agents/skills | grep -E "video-shotcraft|awesome-skills|marco-video|remotion"
```

## Launcher rules (AGENTS.md)

Drop the following into `~/.config/opencode/AGENTS.md` on the new laptop if you
want the global behaviour instead of the project one:

```markdown
<!-- marco-video rules -->
- Project: ~/marco-cake-video/marco-video (Remotion). Never reference bgm.mp3 or any music.
- No voice-over. Audio = SFX only.
- 16:9, 1920x1080, 30fps, 900 frames, pure 2D.
- Use real site captures (public/site, public/ghost-*.png); don't hand-draw UI replicas.
- Keep fonts self-hosted (Fonts.tsx, delayRender). Don't use @remotion/google-fonts.
- No motionBlur on custom presentations in src/components/transitions.tsx.
- Scene budgets: sum(durations) - sum(transitions) = 900.
- Before render: npm run typecheck && npm run qa, and review the stills.
```

(The project's own `AGENTS.md` already contains the full rule set.)

## Video-shotcraft usage

The skill is self-contained. Two relevant reference docs:

- `references/pipeline.md` — full production pipeline
- `references/sound-design.md` / `references/sfx-sourcing.md` — SFX selection

**Do not** run its BGM search/installation: this project is SFX-only by rule.

## Awesome-skills usage

Meta-skill: fetches `https://raw.githubusercontent.com/ningzimu/awesome-skills/main/README.md`
and installs candidates. Inspect a candidate's repo before installing, and check it
is not music/BGM related.

## What's installed during this session (for reference)

Installed to `~/.agents/skills/` on the original machine:

- 14 Remotion skills from `remotion-dev/skills`
- `awesome-skills` (ningzimu)
- `video-shotcraft` (Vincentwei1021)
- plus the user's existing superpowers/ponytail/caveman skills

Nothing else was added to the system. No global npm packages were installed.
