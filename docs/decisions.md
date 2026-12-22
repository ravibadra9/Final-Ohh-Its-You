# What the user decided

- **Liked:** topic "Dad was secretly testing your superpowers since birth", story A (whatever Dad says you are, you become). Script approved by asking for the hook.
- **Rejected:** ChatGPT's "Subtitled Lies" episode, the fridge-photo house (`archive/`), and the ten ideas in `ideas-round-1.md`.
- **Wants:** strongest topic first, a first minute that keeps people, visuals ahead of TOI, subscribe and comment moments inside the story, logo faded into the picture so copying is harder.
- **Voices:** Gentle Boy narrates and plays You. Sarah plays Mom; her v4 route often returns no audio, so retry. Dad, sister, friend and rival still need voices in `config/voices.json`.
- **Hook v3 feedback list that was fixed:** more speaking characters, less frozen acting, hands that grip, Dad ageing, real hair, readable baby, fuller rooms.
- **Topic change, 23 Dec 2026:** user asked for "every morning you wake up and get a new girlfriend", less ordinary, with many characters. Approved the version where the girlfriends vanish at midnight but their fathers, exes and mothers stay. Script approved ("haan, hook banao"): `episodes/02-new-girlfriend-every-morning/SCRIPT.md`. The hook is animated with the robot voice, 58 s. It covers scene 1 and the first Don Carmine beat of scene 2, so part 01 starts at the window ledge. Dad Tests is paused, not cancelled.
- **Open:** Mom's line `m1` in the hook still uses the robot voice. Parts 01 to 09 of Dad Tests are written but not animated.

## Where work stands (23 Dec 2026)

- Episode 02 hook: 16 of 20 lines have the real voice (Gentle Boy, Sarah). `r1 r2 r3` (Rosa) and `d1` (Don) still need a voice in `config/voices.json`.
- The voice key is saved on the user's Windows PC. `python studio.py voices "..."` ran without an error but printed nothing for four searches ("mafia", "italian old man", "female low", "sultry confident woman"). Find out why: maybe it only matches names ("Sarah" worked in an older script), or the answer has another shape.
- Next: choose Rosa and Don, make their lines, check words with faster-whisper, render the hook, send it. Then parts 01 to 11 of the script.
