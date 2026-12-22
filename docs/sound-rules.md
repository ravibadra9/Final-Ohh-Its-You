# Sound rules

The user rejected the first mix: "SFX me issue lag raha hai". Measured cause: 221 effects in 56 s, 170 of them on top of the narrator, whooshes at 34 Hz that phones cannot play, harsh 4 to 8 kHz scratching, music all the time.

TOI, measured on 39 s of its biggest hit, is **nearly silent between lines**. That silence is why its sounds land.

1. One clear sound per visible action. At most about 75 events a minute, counting writing strokes.
2. Put sounds in the gaps between words. The mixer ducks the rest.
3. Bodies between 150 Hz and 3.5 kHz. Everything below 85 Hz and above 7.5 kHz is cut.
4. No constant music. Short chimes at turns, a whistle for the standoff, silence before a punchline.
5. One signature sound per episode, and it must pay off at the end.
6. Real pauses. Leave .4 to 1.0 s after a joke in `lines.json`.
7. Final loudness -14 to -15 LUFS.

All sounds are synthesized in `tools/mix.py`, so there is nothing to license. Claude cannot hear: ask the user for the second where something bothers them.
