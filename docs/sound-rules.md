# Sound rules

**Final since 23 Dec 2026 ("jo tumhe best laga usi ko final krdo"): voices, pace and music follow `docs/voice-music-pace.md`. It replaces rule 4 below: the score is now light, 108 BPM, `VOLUME=-31.5`, and it sinks under jokes with `DIPS`. The old slow score stays only in Dad Tests version 1.**

The user rejected the first mix: "SFX me issue lag raha hai". Measured cause: 221 effects in 56 s, 170 of them on top of the narrator, whooshes at 34 Hz that phones cannot play, harsh 4 to 8 kHz scratching, music all the time.

TOI, measured on 39 s of its biggest hit, is **nearly silent between lines**. That silence is why its sounds land.

1. One clear sound per visible action. At most about 75 events a minute, counting writing strokes.
2. Put sounds in the gaps between words. The mixer ducks the rest.
3. Bodies between 150 Hz and 3.5 kHz. Everything below 85 Hz and above 7.5 kHz is cut.
4. **Every episode has background music, and it flows as one slow piece.** The user, 23 Dec 2026: first "bgm missing hai", then, about a score that changed mood every few shots and stopped for jokes, that it jumped and the beat was cut. So: one tempo and one chord loop for the whole film, a mood stays for a whole scene (the tool refuses less than 15 s), moods melt into each other over six seconds, and the music never stops. For a very big moment use `DIPS`, which only lowers it. **Locked for every next video (the user: "yes perfect, thoda vol jyada hai, next video ke liye lock kar dena"): this style, at `LEVEL=-28.5` in `tools/score.py`, which is 3 dB lower than the version they heard.** Write the plan in `<episode>/shared/score.py`; `join` composes it with `tools/score.py` and ducks it slowly under the voices.
5. One signature sound per episode, and it must pay off at the end.
6. Real pauses. Leave .4 to 1.0 s after a joke in `lines.json`.
7. Final loudness -14 to -15 LUFS.

All sounds and music are synthesized in `tools/mix.py` and `tools/score.py`, so there is nothing to license. Claude cannot hear: ask the user for the second where something bothers them.
