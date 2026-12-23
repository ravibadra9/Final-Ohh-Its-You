# Sound rules

The user rejected the first mix: "SFX me issue lag raha hai". Measured cause: 221 effects in 56 s, 170 of them on top of the narrator, whooshes at 34 Hz that phones cannot play, harsh 4 to 8 kHz scratching, music all the time.

TOI, measured on 39 s of its biggest hit, is **nearly silent between lines**. That silence is why its sounds land.

1. One clear sound per visible action. At most about 75 events a minute, counting writing strokes.
2. Put sounds in the gaps between words. The mixer ducks the rest.
3. Bodies between 150 Hz and 3.5 kHz. Everything below 85 Hz and above 7.5 kHz is cut.
4. **Every episode has background music** (the user, 23 Dec 2026: "bgm missing hai uske bina ajeeb sa lag rha hai"). Write the plan in `<episode>/shared/score.py`: from which shot, which mood. `join` composes it with `tools/score.py` and tucks it under the voices, about 14 dB lower while somebody speaks. Change the mood with the scene, keep one theme that returns, and go silent for a punchline, a shock or the biggest line. Not one loop under everything.
5. One signature sound per episode, and it must pay off at the end.
6. Real pauses. Leave .4 to 1.0 s after a joke in `lines.json`.
7. Final loudness -14 to -15 LUFS.

All sounds and music are synthesized in `tools/mix.py` and `tools/score.py`, so there is nothing to license. Claude cannot hear: ask the user for the second where something bothers them.
