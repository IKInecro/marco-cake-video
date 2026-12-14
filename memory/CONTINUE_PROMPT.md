# CONTINUE_PROMPT — tempel ini ke OpenCode di laptop baru

> Salin isi blok di bawah (dari `KONTEKS`) ke OpenCode setelah repo di-clone &
> memory di-extract. Sesuaikan path kalau bukan `~/marco-cake-video`.

```text
KONTEKS

Repo GitHub: https://github.com/IKInecro/marco-cake-video (private, default branch main)
Project Remotion: ~/marco-cake-video/marco-video
Sumber website: ~/marco-cake-video/reference/marco-cake
Skill milik user: ~/.agents/skills (video-shotcraft, awesome-skills, skill Remotion)

Repo dipecah 4 branch (jangan di-merge):
- main      -> source code, docs, AGENTS.md, skills/marco-video
- memory    -> memory/00-full-session-history.md, memory/NEXT.md, memory/compactions/*.md
- assets    -> public/ (screenshot site asli, ghost CSS 4 warna, fonts, produk, 19 SFX)
- reference -> website sumber + skill video-shotcraft & awesome-skills

Setup (1x):
  git clone https://github.com/IKInecro/marco-cake-video.git
  cd marco-cake-video
  git fetch origin assets memory reference
  git archive origin/assets --prefix=public/ | tar -x
  mkdir -p memory && git archive origin/memory | tar -x -C memory --strip-components=1
  git archive origin/reference --prefix=reference/ | tar -x
  cp -r reference/skills/video-shotcraft reference/skills/awesome-skills ~/.agents/skills/
  cp -r .opencode/skills/marco-video ~/.agents/skills/
  cd ~/marco-cake-video && npm install

TUGAS KAMU SEkarang:
1. Baca dulu, berurutan: marco-video/AGENTS.md -> memory/NEXT.md ->
   marco-video/docs/DESIGN.md -> marco-video/docs/SETUP.md.
2. Rangkum balik ke saya: apa yang sudah jadi, apa yang BELUM dirender,
   dan 5 item polish backlog. Tunggu saya bilang "lanjut" sebelum ngedit.
3. Saat ngedit: patuhi AGENTS.md (tanpa BGM, tanpa voice-over, 900 frame,
   asset site asli, font self-hosted, tanpa motionBlur di custom transitions).
4. Sebelum render: `npm run typecheck && npm run qa`, lalu periksa still di
   out/qa/ (V3Story-520/700/870, V2Web-870 paling krusial).
5. Render: `npm run render:all` (output out/v1-produk.mp4, out/v2-web.mp4,
   out/v3-story.mp4). Verifikasi 1920x1080 / 30 fps / ~30.0 s / audio SFX-only.
6. Kalau ada keputusan desain baru, catat di memory/NEXT.md dan
   marco-video/docs/DESIGN.md, lalu commit.

Aturan user yang TIDAK boleh dilanggar:
- Tidak ada BGM/bgm.mp3/musik apa pun, cuma SFX transisi.
- Tanpa voice-over, ghost "ngomong" pakai teks glitch + SFX.
- Pakai aset asli dari site (public/site/, public/ghost-*.png); jangan gambar
  ulang UI pakai tangan.
```
