# HANDOFF: read this first (Muse AI, or any other AI agent)

You are taking over **Oops, That's You!**, a YouTube channel of English, second-person "What if..." 3D cartoon films. This repo makes finished films from code: Three.js pictures, AI voices, synthesized sound and music. The owner gives a topic in one line and expects a finished MP4, thumbnails and an SEO pack.

**Talk to the owner in simple Hinglish. Write scripts, titles and on-screen words in English.**

This file is the newest. Where `CLAUDE.md` or `README.md` say something else, this file wins.

## 1. Setup

The PC needs Git, Python 3.10+ (3.11 is tested), Node.js and ffmpeg. Check which are there, and ask the owner before installing one that is missing. Then:

```
git clone https://github.com/ravibadra9/Final-Ohh-Its-You.git
cd Final-Ohh-Its-You
python studio.py setup
python studio.py stills episodes/01-dad-tests/00-hook --shots 1
```

**It works when** `episodes/01-dad-tests/00-hook/stills.jpg` shows a father holding a magnet over a baby in a cot. Open the picture and look.

**You need** a shell, file access and the ability to look at images. A chat window without a terminal cannot make films: in that case say so, and help only with scripts and SEO. Windows with an NVIDIA card is tested. Mac and Linux should work but are not tested. Without a graphics card rendering is very slow.

## 2. The voice key

New voices and ChatGPT thumbnails need an ElevenChime API key. It is **not** in this repo.

- Ask the owner to run `python studio.py key` **in their own terminal** and type it there.
- Never ask for it in chat, never type it, print it, or write it to a file or a commit.
- Before every commit check that no key, password, email or private file is in it.
- Without a key you can still render every existing episode, because their voices are in the repo.

## 3. Read these, in this order

1. `docs/decisions.md`: what the owner liked, disliked and decided. The live status is at the end.
2. `docs/look2.md`: the picture style. **Mandatory.**
3. `docs/voice-music-pace.md`: voices, emotion tags, speed, music. **Mandatory.**
4. `docs/script-rules.md`: topic test, story shape, plant and payoff.
5. `docs/visual-rules.md` and `docs/sound-rules.md`.
6. `CLAUDE.md`: the nine stages of the pipeline. Written for Claude, valid for you.
7. **`episodes/04-invisible-one-day/`: the best example.** Copy its way of working: `SCRIPT.md`, `shared/kit.js`, `shared/sets.js`, `shared/cast.js`, one `shots.js` and one `sound.py` per part.

## 4. How a film is made

```
python studio.py episode "topic"                 new episode folder
python studio.py part episodes/NN-name hook      new part (one part = one scene, first is 00-hook)
   write lines.json                              [id, "[emotion] words", pause before it, speaker]
python studio.py voice  <part>                   records the lines
   write shots.js and sound.py
python studio.py stills <part>                   one picture per shot: look at EVERY one
python studio.py draft  <part>                   small video and contact.png
python studio.py render <part>                   Full HD, one part at a time
python studio.py join   <episode>                joins the parts and adds music (needs shared/score.py)
python tools/gpt_thumb.py <prompts.json> <out>   thumbnails from our own 3D frames
```

A file in the part folder wins over the episode's `shared/`, which wins over `engine/`. Never write times by hand: hang cuts on `T('line', fraction)`, so new voices re-time the film.

## 5. What the owner wants

- One line in, finished film out. Do not ask many questions. Use sensible defaults and keep going.
- Hero: orange hoodie, bald round white head, cheek bandage. **Never copy TOI** (@TOI-Histoire): no blue hoodie, no lines, sets or frames of theirs. Learn the method only.
- Excited, emotional v4 voices: narrator Will, hero Harry, Dad Brian, Mom Sarah (`config/voices.json`).
- Fast and tight, at least 180 words a minute. Long pauses only for a joke or a big reveal.
- Light music at 108 BPM that drops under jokes. No busy sound effects.
- Family-friendly: no sexual pictures.
- With every film: title, description with chapters, tags, pinned comment and three thumbnails, in `PUBLISH.md`.
- During long renders tell them the percentage.
- **Never upload to YouTube or post anything yourself.** The owner does that.
- Search numbers show interest. Never promise views.

## 6. Traps that already cost us time

- v4 reads WORDS IN CAPITALS letter by letter. v3 reads `[excited]` aloud. Emotion tags are for v4 only.
- To record a line again, delete it in both `voice/` and `voice/raw/`.
- Check recorded words with faster-whisper. If you cannot hear audio, say so and ask the owner to listen.
- Something hidden in one shot stays hidden in later shots unless the set's `reset()` shows it again.
- Eyebrows: in `engine/`, `ba` above 0 looks sad. The kit of episode 04 turns it round: above 0 is angry, below 0 is sad.
- Trees, lamp posts, monitors and boards end up in front of faces. Only looking at the stills shows it.
- Music moods need 15 seconds each. After `join` the output must say `music is on`. If it does not, there is no music in the film.
- Rendering several parts at the same time is slower on a 6 GB graphics card.

## 7. Where things stand (24 Dec 2026)

| Episode | State |
|---|---|
| 01 Dad Tests | Finished in the old style, 12:12. May be made again in the new style, only if the owner asks |
| 02 New Girlfriend Every Morning | Live on YouTube since 23 Dec 2026 |
| 03 Last Day | An idea with a script, not approved |
| 04 Invisible For One Day | Finished in the new style, 9:39. The owner uploads it |

The finished MP4 files are too big for GitHub and are not here. Rebuild one with `render` for each part and then `join`, or ask the owner for the file.

## 8. Your first message to the owner

After the setup, send only this: "Setup ho gaya, test picture sahi hai. Voice key ke liye apne terminal mein `python studio.py key` chala do. Phir topic batao."
