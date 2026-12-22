# What the user decided

- **Liked:** topic "Dad was secretly testing your superpowers since birth", story A (whatever Dad says you are, you become). Script approved by asking for the hook.
- **Rejected:** ChatGPT's "Subtitled Lies" episode, the fridge-photo house (`archive/`), and the ten ideas in `ideas-round-1.md`.
- **Wants:** strongest topic first, a first minute that keeps people, visuals ahead of TOI, subscribe and comment moments inside the story, logo faded into the picture so copying is harder.
- **Voices:** Gentle Boy narrates and plays You. Sarah plays Mom; her v4 route often returns no audio, so retry. Dad, sister, friend and rival still need voices in `config/voices.json`.
- **Hook v3 feedback list that was fixed:** more speaking characters, less frozen acting, hands that grip, Dad ageing, real hair, readable baby, fuller rooms.
- **Topic change, 23 Dec 2026:** user asked for "every morning you wake up and get a new girlfriend", less ordinary, with many characters. Approved the version where the girlfriends vanish at midnight but their fathers, exes and mothers stay. Script approved ("haan, hook banao"): `episodes/02-new-girlfriend-every-morning/SCRIPT.md`. The hook covers scene 1 and the first Don Carmine beat of scene 2, so part 01 starts at the window ledge. Dad Tests is paused, not cancelled.
- **Open:** Parts 01 to 09 of Dad Tests are written but not animated.

## Where work stands (23 Dec 2026)

- Episode 02 hook is finished: 53.4 s, all 20 lines have a real voice, words checked with faster-whisper, rendered in Full HD and sent to the user as `../09-Girlfriend-Hook-3D-v2.mp4`.
- Voice search is fixed. Cause: `/api/elevenlabs-v4-library` answers 200 with an empty list for every search. `/api/elevenlabs-library` has 48 voices but ignores the search word. `python studio.py voices "..."` now reads both and filters on this PC (names, gender, age, accent only, so "mafia" finds nothing).
- Rosa = Elegant Lady, Don = Weathered Uncle. The user said "pick whatever seems right", so these were picked by measured pitch (lowest of three each), not by ear. The user may still ask to change them after listening.
- Next: ask the user about building parts 01 to 11 of the script. Do not start before the yes.
