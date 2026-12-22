# One clear sound per action, placed between spoken words. See docs/sound-rules.md.
# Tools: tock thump bell sweep boing stroke under write exhale chime whistle travel; put(fx, sound, time, gain, pan -1..1)
# Times: sh('shot name') = start of a shot, F('line id', 0..1) = moment in a line.
put(fx,tock(430,.10),sh('jar, too close')+.05,.18)
chime(sh('he is thinking about it')+.4,(76,83),.10,.09)
