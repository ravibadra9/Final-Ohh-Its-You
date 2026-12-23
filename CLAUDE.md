# Oops, That's You!: studio instructions for Claude

This repo makes finished 3D animated YouTube episodes for the channel **Oops, That's You!** (English, second person, "What if..." stories). Everything is code: Three.js pictures, synthesized sound, a TTS narrator. No AI image or video generator is used.

**The deal:** the user gives a topic. You deliver a finished MP4. Talk to the user in simple Hinglish. Write scripts, titles and all on-screen words in English.

**Read `HANDOFF.md` first, all of it.** It is newer than this file and wins where they differ: setup on Linux (`bash setup.sh`, then `.venv/bin/python studio.py ...`), the current picture and voice style, known traps, and where things stand.

## Start of every session

1. Run `python studio.py stills episodes/01-dad-tests/00-hook --shots 1` and look at the image. If Python packages, Node modules or the browser are missing, run `python studio.py setup`.
2. Check the voice key with `python studio.py setup` output. If none is saved, ask the user to run `python studio.py key` **in their own terminal** and type it there. Never ask for the key in chat, never type it yourself, never write it to a file. If they paste it in chat, do not use it; ask them to replace it.
3. If the user has not given a topic, ask one question: **"Topic kya hai?"** Nothing else.

## The pipeline

Do the stages in order. Show the user stages 1 and 2 in a few lines and keep going, unless they said they want to approve. Stop only for: a missing key, a topic that fails the test below, or a choice only they can make.

| Stage | Do | Done when |
|---|---|---|
| 1 Topic | Run the topic test in `docs/script-rules.md`. Improve the angle if it fails. Check YouTube/vidIQ for clones if those tools exist | Title, one-line story, thumbnail in one sentence |
| 2 Script | `python studio.py episode "topic"`, write `SCRIPT.md` in the format of `episodes/01-dad-tests/SCRIPT.md` | Plant and payoff map has no orphan. 2,000 to 2,600 spoken words for 13 to 16 min |
| 3 Parts | One part per scene: `python studio.py part <episode> <name>`, first is `00-hook`. Fill `lines.json` | Every spoken line of the script is in exactly one part |
| 4 Voice | `python studio.py voice <part>` | No `ROBOT` lines left. Transcribe with faster-whisper and compare words |
| 5 Pictures | Write `shots.js`. Copy `set.js` into the part only if it needs a new set | `stills` looks right for every shot |
| 6 Sound | Write `sound.py` by `docs/sound-rules.md` | One clear sound per action |
| 7 Draft | `python studio.py draft <part>`, read `contact.png`, fix, repeat | `check` is clean |
| 8 Final | `python studio.py render <part>` for all, then `join <episode>` | You looked at the contact sheet of the final |
| 9 Pack | Title, description, tags, pinned comment, thumbnail (a still rendered from the scene) in `PUBLISH.md` | All in the episode folder |

Finish the hook (`00-hook`) completely first and send it to the user while you build the rest. It is the part that decides the video.

## Rules that are easy to forget

- **Look at your own work.** After every change render stills and read the image. You cannot hear audio: say so, and ask the user to listen.
- **Times are never hardcoded.** Hang cuts on `T('line', fraction)` and sounds on `sh('shot name')`. A new voice then re-times the film.
- **A part folder overrides the engine.** Any file in a part (`set.js`, `main.js`, `chars.js`) wins over the same file in `engine/`. Fix real bugs in `engine/`; keep one-off sets in the part.
- **Reset what you scale.** `hide()` runs every frame and resets poses. If you animate something it does not reset, reset it yourself, or characters slowly stretch.
- **Never copy TOI** (@TOI-Histoire): no blue hoodie hero, no lines, sets or frames of theirs. Learn structure only. The hero is orange hoodie, cheek bandage, bald round head.
- **The logo is always on.** The watermark is built into the engine and swaps corners. Also paint the logo on something inside the world (`sign()` in `engine/main.js`).
- No promise of guaranteed views. Say what the evidence shows.

## Read before you work

- `docs/script-rules.md`: topic test, story shape, first minute, humour, engagement
- `docs/visual-rules.md`: camera, acting, light, transitions, shot recipes, engine cheat sheet
- `docs/sound-rules.md`: what the user disliked and what replaced it
- `docs/decisions.md`: what the user approved and rejected
- `docs/competitor-analysis.md`, `docs/ideas-round-1.md`: research, dated 23 Dec 2026, so re-check numbers
- `episodes/01-dad-tests/00-hook/`: the quality bar, watch `preview.mp4` frames first
