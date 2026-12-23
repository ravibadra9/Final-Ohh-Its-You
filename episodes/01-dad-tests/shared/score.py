TEMPO=78     # the first version of this film, as it was approved
VOLUME=-28.5
# The music plan of episode 01: one slow piece. From this shot on, this mood, until the next line. Moods melt into each other over six seconds.
# fun, warm, suspense, tension, soar. Keep a mood for a whole scene: the user disliked music that jumps.
CUES=[
('00','baby pov','fun'),
('03','gull bay','warm'),
('04','an eye','suspense'),
('05','you tell finn','fun'),
('05','straight away','suspense'),
('06','four days old','warm'),
('07','the radio','tension'),
('07','one by one','warm',dict(full=1)),
('08','you look at the edge','tension',dict(g=.5)),
('08','a hole in the storm','soar',dict(g=1)),
('08','says anything','fun'),
('09','in your doorway','warm'),
('09','nothing special','warm',dict(full=1,g=1)),
('09','end card','fun'),
]
DIPS=[(('07','and you are'),('07','your legs fold'),7),(('08','he closes his eyes'),('08','bang'),7),(('09','he stops'),('09','roar'),7)]
