# What the user decided

- **Liked:** topic "Dad was secretly testing your superpowers since birth", story A (whatever Dad says you are, you become). Script approved by asking for the hook.
- **Rejected:** ChatGPT's "Subtitled Lies" episode, the fridge-photo house (`archive/`), and the ten ideas in `ideas-round-1.md`.
- **Wants:** strongest topic first, a first minute that keeps people, visuals ahead of TOI, subscribe and comment moments inside the story, logo faded into the picture so copying is harder.
- **Voices:** Gentle Boy narrates and plays You. Sarah plays Mom; her v4 route often returns no audio, so retry. All voices are in `config/voices.json`.
- **Hook v3 feedback list that was fixed:** more speaking characters, less frozen acting, hands that grip, Dad ageing, real hair, readable baby, fuller rooms.
- **Topic change, 23 Dec 2026:** user asked for "every morning you wake up and get a new girlfriend", less ordinary, with many characters. Approved the version where the girlfriends vanish at midnight but their fathers, exes and mothers stay. Script approved ("haan, hook banao"): `episodes/02-new-girlfriend-every-morning/SCRIPT.md`. The hook covers scene 1 and the first Don Carmine beat of scene 2, so part 01 starts at the window ledge. Dad Tests was paused then and finished later the same day.

## Ideas for later, not approved

- **"Last day" (draft script in `episodes/03-last-day/SCRIPT.md`).** You find a torn note, "TODAY IS YOUR LAST DAY", stop being afraid and promise everybody everything for tomorrow at seven. It was New Year's Eve, tomorrow comes, and so does everybody. The missing half says "...of your free gym trial". Paused on 23 Dec 2026 because "today was your last day" has no search demand. The user has not approved it.

## Where work stands (23 Dec 2026)

- Episode 02 hook is finished: 53.4 s, all 20 lines have a real voice, words checked with faster-whisper, rendered in Full HD and sent to the user as `../09-Girlfriend-Hook-3D-v2.mp4`.
- Voice search is fixed. Cause: `/api/elevenlabs-v4-library` answers 200 with an empty list for every search. `/api/elevenlabs-library` has 48 voices but ignores the search word. `python studio.py voices "..."` now reads both and filters on this PC (names, gender, age, accent only, so "mafia" finds nothing).
- Rosa = Elegant Lady, Don = Weathered Uncle. The user said "pick whatever seems right", so these were picked by measured pitch (lowest of three each), not by ear. The user may still ask to change them after listening.
- Episode 02 is finished (user said "Haan, shuru karo"): 12 parts joined, 11:28, Full HD, `../11-Girlfriend-EPISODE-Full-HD.mp4`. All 203 lines real voices, words checked, three wrong takes re-recorded. The user approved it ("Sab theek hai", 23 Dec 2026).
- All other voices were picked by age, accent and pitch because the user said "random voices khud choose kr lena". The library has only 48 voices, listed by `python studio.py voices ""`.
- Shared sets, cast, shot helpers and sounds of episode 02 are in its `shared/` folder. Files there are found after the part folder and before `engine/`.
- Full HD film of episode 01: `../21-DadTests-EPISODE-Full-HD-FINAL.mp4` (12:12), review copy `../22-DadTests-FINAL-720p-review.mp4`. The user watched the first version (14 and 15) and said background music was missing, so a score was added (17, 18). They found it jumpy, so it was rewritten as one slow flow with long crossfades (19, 20). They approved that style ("yes perfect") and asked for a little less volume, so 21 and 22 are 3 dB lower. The style is locked for the next videos. Nothing is uploaded by Claude.
- Publish pack with vidIQ search data and the TOI comparison: `episodes/02-new-girlfriend-every-morning/PUBLISH.md`. Nothing has been uploaded.
- Episode 02 is live (YouTube id Pd4Na38NjhQ), published by the user 23 Dec 2026 with their own MON/TUE/WED thumbnail (2D style, bed scene). After 7 h 45 min: 900 impressions, 3.3% click rate, 47 views, average view 0:56 of 11:28. Too little data to judge; the retention graph is still to be looked at.
- New thumbnail made on request: `THUMBNAIL-DAYS.jpg`, their three-day idea with the real 3D characters at the door.
- Next: read the retention graph at about 100 views.
- **Dad Tests (episode 01) is finished**, chosen for its search demand ("what if your dad": demand 87, competition 28). 10 parts, shared cast, sets, kit and sounds in its `shared/` folder. Hook reordered: the strange part comes at about 0:21, and the hook ends on a new question.
- Dad = Warm Uncle (middle aged), Mimi = Cheerful Little Sister, Finn = Dashing Youth, Dash = Resolute Youth, Coach = Bold Uncle, Driver = Humorous Uncle. Picked by age and accent, not by ear.
- Render Full HD parts one at a time: this PC has 6 GB of graphics memory, and three parts together were several times slower than one after another.
- Episode 01: the user chose the title "What If Your DAD Was HIDING Your SUPERPOWERS From You?" with `THUMBNAIL-FINAL.jpg`.
- **Thumbnails go through ChatGPT's image model** (the user: "ye tum kro na, api mein chatgpt hai"). Order of work: a still of the real 3D scene with the words on it, then `python tools/gpt_thumb.py <prompts.json> <out>`, which sends that picture as the reference, then read the result for spelling, characters and odd shapes, and edit only what is wrong. `gpt-image-2-6` was down for maintenance on 23 Dec 2026, `gpt-image-2-5` did the work. The film itself stays pure code.
- **Look 2 (23 Dec 2026).** The user said our picture feels lower than TOI's and asked to study all their videos and follow the method. Result: `docs/look2.md`, `engine/look2.js`, on through `look.json`. Sample: the Dad Tests hook again in `episodes/01-dad-tests/look2-sample` (`../31-NEW-LOOK-Hook-Full-HD.mp4`, before and after in 32 and 33). The user has not yet said yes to it, nor whether the whole Dad Tests film should be rendered again in it.
- **Voice, pace, music (23 Dec 2026).** The user did not want Dad Tests rendered again yet: the narration has to be more excited and emotional (v4), the script and narration feel slow and boring, and the music needs another look. Analysis and rules: `docs/voice-music-pace.md`. Sample hook with v4 voices, faster script and a light 108 BPM score: `samples/v4-hook/` (`../35-NEW-HOOK-v4-EMOTION-FAST.mp4`), narrator choices in `../36-NARRATOR-VOICE-CHOICES.mp4`. Waiting for the user to listen and pick; the old music stays the default until then.
