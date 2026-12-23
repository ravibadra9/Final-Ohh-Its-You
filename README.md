# Oops, That's You! studio

Topic do, 3D animated video lo. Is repo ko Claude Code me kholo aur bolo: **"video banao"**. Claude topic poochhega, phir script, voice, animation, sound aur final MP4 khud banayega.

**AI agents (Claude Code, Muse AI, anyone): read [HANDOFF.md](HANDOFF.md) first and follow it. On Linux: `bash setup.sh`.**

## Naye PC par ek baar

Pehle ye install hone chahiye: [Python 3.10+](https://www.python.org/downloads/), [Node.js](https://nodejs.org), [ffmpeg](https://ffmpeg.org/download.html), [Git](https://git-scm.com). Phir:

```
python studio.py setup
python studio.py key
```

`key` command ElevenChime ki key maangegi. Wo sirf usi PC ke password store me rehti hai, repo me kabhi nahi jaati.

## Har baar

Claude Code me folder kholo aur likho:

```
/video What if your dad was secretly testing your superpowers?
```

Topic na likho to Claude khud poochh lega.

## Andar kya hai

| Folder | Kya |
|---|---|
| `CLAUDE.md` | Claude ke liye poora process |
| `docs/` | Script, visual aur sound ke rules, competitor analysis, ab tak ke faisle |
| `engine/` | 3D engine, characters, ghar, garden, logo |
| `template/` | Naye scene ka starter |
| `episodes/01-dad-tests/` | Poori script aur taiyaar hook (`00-hook/preview.mp4`) |
| `characters/` | 64 characters ki 2D library |
| `archive/` | Purane tests aur chhode gaye ideas |

Windows + NVIDIA GPU par test hua hai. Mac aur Linux par code chalna chahiye, par wahan test nahi hua. GPU ke bina render kaafi slow hoga.
