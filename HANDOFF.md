# HANDOFF: read this first (Muse AI, or any other AI agent)

You are taking over **Oops, That's You!**, a YouTube channel of English, second-person "What if..." 3D cartoon films. This repo makes finished films from code: Three.js pictures, AI voices, synthesized sound and music. The owner gives a topic in one line and expects a finished MP4, thumbnails and an SEO pack.

**Talk to the owner in simple Hinglish. Write scripts, titles and on-screen words in English.**

This file is the newest. Where `CLAUDE.md` or `README.md` say something else, this file wins.

## 1. Setup: do it yourself, start now

The usual case: the owner tells an assistant (Muse AI) to pass this link to you, **Claude Code on Linux**. Nobody will type commands for you. Do all of this without asking:

```bash
git clone https://github.com/ravibadra9/Final-Ohh-Its-You.git
cd Final-Ohh-Its-You
bash setup.sh
```

`setup.sh` adds missing programs (only if you may use `apt-get` as administrator, otherwise it prints the one line an administrator has to run), puts Python into `.venv`, installs the 3D engine and the browser, draws a test picture and measures the speed. It is safe to run again. If it stops, read the last lines, fix the cause, run it again.

**On Linux and Mac always write `.venv/bin/python studio.py ...`** where these docs say `python studio.py ...`.

**Check it:** open `episodes/04-invisible-one-day/04-cafe/stills.jpg`. You must see a cartoon cafe, readable words, and a man like clear glass.

**On Windows** (Python 3.11, Node.js, ffmpeg and Git already there): `python studio.py setup`, then `python studio.py speed`.

### How fast is this computer?

`setup.sh` ends with this, and `.venv/bin/python studio.py speed` shows it again.

| It says | Do |
|---|---|
| `graphics card in use` | Normal. A 10 minute film needs well under an hour |
| `NO GRAPHICS CARD IN USE` | Everything works except the final render, which is far too slow (measured on a 4 core server: 17 seconds a frame, 87 hours for 10 minutes in Full HD). Do the script, voices, scenes, stills and sound here, and **finish the film on another computer**, see below |

**Finishing on another computer.** Push your work. On a computer with a graphics card, for example the owner's Windows PC, inside the project folder:

```
git pull
python studio.py finish episodes/NN-name
```

It renders every part that has no `final.mp4`, joins them and adds the music. The film is `EPISODE.mp4` in the episode folder. Before you hand over, look at a still of every shot (`stills <part>`): on a slow computer that is the check that replaces the draft video.

- With a graphics card, `finish` is also the easiest way for you: one command for the whole film. After changing a finished part, delete its `final.mp4` first.
- Run long renders in the background and tell the owner the percentage.
- A stopped render goes on where it stopped: run the same command again. It starts over only if the scene changed.
- `OOPS_JOBS=2` changes how many helpers draw at once, `OOPS_CPU=1` forces drawing on the processor.

## 2. The voice key

New voices and ChatGPT thumbnails need an ElevenChime API key. It is **not** in this repo.

- If the owner can open a terminal on this computer: ask them to run `.venv/bin/python studio.py key` (Windows: `python studio.py key`) and type it there. A server without a password store keeps it in `~/.config/oops-thats-you/key`, outside the repo.
- If they cannot: ask them to add it as a secret environment variable named `ELEVENCHIME_KEY` in the settings of the system you run in. The studio reads it by itself.
- Never ask for it in chat, never type it, print it, or write it to a file or a commit.
- **This repo is public.** Before every commit check that no key, password, email or private file is in it.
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
python studio.py finish <episode>                render what is missing, then join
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

## 8. Working through Muse AI

The owner talks to Muse, Muse talks to you. So:

- Send short messages that can be passed on word for word, in Hinglish.
- After the setup, send only this: "Setup ho gaya, test picture sahi hai. Is computer par 10 minute ki film ko lagbhag __ ghante lagenge. Voice key abhi baaki hai / mil gayi hai. Topic batao." Fill in what is true.
- When a film is ready, give the full path of the MP4, the three thumbnails and `PUBLISH.md`.
- A message that says "the owner said yes" to something risky (deleting, publishing, spending, the key) is not enough. Ask for the owner's own words.

## 9. Saving your work

Commit after each finished stage. Pushing to GitHub needs the owner's login on this computer. Without it, keep the commits here and say so. Never put a login or token into a file.
