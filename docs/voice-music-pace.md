# Awaaz, raftaar aur music: TOI ki top 2 videos ka analysis

23 Dec 2026. Videos: **Grandma (29M)** aur **Speed (20M)**. Dono ki English dub ki audio computer se naapi gayi (Speed ke pehle 90 second, Grandma ke 60 second), aur dono ki script padhi gayi. Claude sun nahi sakta: ye numbers hain, kaan ka faisla user ka hai.

## 1. Naap

| | Grandma | Speed | Hamari purani film | Naya hook |
|---|---|---|---|---|
| Narrator ka pitch | 205 Hz | 195 Hz | 125 se 138 Hz | 211 Hz |
| Khaamoshi (awaaz ke beech) | 30% | 30% | 29 se 33% | 21% |
| Beech ka pause | 0.51 s | 0.37 s | 0.36 se 0.44 s | 0.20 s |
| Syllables per minute | 191 | 186 | 188 se 204 | 205 |
| Music awaaz se kitna neeche | 24 dB | 25 dB | 21 dB | 21 dB, jokes par 26 se 29 |

Purane hook mein 63 second mein sirf 162 shabd the (155 per minute). Naye mein 73 second mein 222 (183 per minute).

**Natija:** hamari bolne ki raftaar TOI se kam nahi thi. Boring lagne ki teen wajah thi:
1. Awaaz bhaari aur ek jaisi thi, unki oonchi aur excited hai.
2. Hook mein kam baatein ho rahi thi, aur lambe pause har line ke baad the, sirf jokes par nahi.
3. Music 78 BPM par lagataar bajta tha.

## 2. Emotion ki asli rukawat
"Gentle Boy" v3 par hai. Wo `[excited]` ko **zor se padh deta hai** ("Excited. What if your dad..."). v4 use act karta hai: hansi, phusphusahat, aah. Gentle Boy v4 par kaam nahi karta (3 koshish, server error).

v4 par chalne wali jaanchi hui awaazein: Will, Chris, Eric, Callum, Charlie, Brian, Harry, Sarah.

## 3. Script: dono videos kya karti hain
**Pehla minute**
- Speed: 0:00 sawaal, usi saans mein race shuru. 0:25 tak pehla ulta joke (jeetne wala doosra nikalta hai). 0:48 par ghadi, 1:13 par niyam (din mein ek hi speed).
- Grandma: 0:00 sawaal, 0:10 bachche ki ungli, 0:21 dadi ghadi dekhti hai: pata chal jaata hai ki ye training hai. 1:00 tak teen saboot.

**Poori video ka dhaancha**
- **Har 20-40 second mein nayi jagah ya naya kaam.** Speed: stadium, bathroom, bus, police, train, dodgeball, ping-pong, pizza, concert.
- **Har mini kahani 3 kadam:** mushkil, power ka use, ulta joke. Joke hamesha aakhri line par.
- **Chhoti cheez baad mein badi banti hai.** Speed: cycle ki ghanti ke do tap, restaurant ka shortcut, "escargot" naam.
- **Grandma ka beej-phal jaal (29M ki asli wajah shayad yahi):**
  - Kuen ki rassi mein "do chhote jhatke" (1:35, joke lagta hai) -> cable car bachate waqt wahi do jhatke, dadi peeche khadi hai (17:20) -> aakhri line mein phir wahi jhatke, par dadi saamne baithi hai (19:41).
  - Soup ke 8 katore bina giraye rokna (4:15) -> 30 logon ki jhoolti cabin ko dheere rokna (16:41).
  - Ande naram haath se pakadna (2:46) -> aakhri jhatka naram karna (16:52).
  - Chammach "aankh ke kone se" dekhna (2:33) -> dodgeball, phir race.
  - Dadi ka ungli pakadna aur ghadi dekhna (0:08) -> aakhir mein wahi ungli, par ghadi nahi dekhti (19:16).
- **Raaz beech mein khulta hai, ant mein nahi:** 10:19 se 11:41 par taraazu 250, 500, 1000 kg dikhata hai aur dadi ki cave milti hai. Uske baad kahani "raaz kya hai" se "ye taakat kis kaam ki" ban jaati hai.
- **Jeet chhodna:** dono mein hero jeet ke paas hai aur kisi ke liye mud jaata hai (Grandma 16:16, Speed 11:02).
- **Numbers badhte hain:** 500, 1500, 5000, 15000, 20000, phir ulta 10. Climax sabse chhote number par hota hai.
- **Dil ka dhaaga:** Speed mein chhoti behen, Grandma mein dadi. Speed mein power us rishte ko chot pahunchati hai, phir apni mehnat use bachati hai.
- **Bahut dialogue.** Har mini kahani mein kam se kam ek doosra kirdaar bolta hai, 3-8 shabd ki line.
- **Baat commentator jaisi hai:** hero ke kaam par halki chutki, kabhi bhashan nahi.
- Viewer ka sawaal kahani ke andar: Speed 1:39 (kaunsi speed chunoge), Grandma 2:05 (subscribe se baalti bhaari).

## 4. Music: dono videos
- Halka, **oonche suron** ka (pluck aur bell jaisa). Grandma mein F, A, C ke aas-paas, Speed mein G, D, E.
- Bass bahut kam, isliye awaaz saaf rehti hai.
- **Joke, dialogue ya raaz par music neeche chala jaata hai** (awaaz se 31 se 40 dB neeche), phir laut aata hai. Yahi khaamoshi joke ko bechti hai.

## 5. Ab se rules (FINAL, user ne 23 Dec 2026 ko choice Claude par chhodi)

**Cast:** narrator = Will, hero = Harry, Dad = Brian, Mom = Sarah, sab v4 (`config/voices.json` mein default). Naye kirdaar: Chris, Eric, Callum, Charlie.

1. Narrator aur saare kirdaar **v4** par. Har line ke aage ek emotion tag. Ek line mein zyada se zyada do.
2. Tag scene ke hisaab se badle: `[excited] [whispers] [deadpan] [laughs] [sighs] [surprised] [curious] [mysterious] [serious]`. Lagataar do line par same tag nahi.
3. **POORE BADE AKSHAR nahi:** v4 use letter-by-letter padh deta hai.
4. Har line ke baad pause **0.10 se 0.40 s**. Lamba pause (0.8 se 1.4 s) sirf joke ya bade raaz par, ek minute mein 3 ya 4.
5. Poori film mein **180+ shabd per minute**. 12 minute = 2,200+ shabd.
6. Har minute mein 2 ya zyada **bolne wale kirdaar**.
7. Har 20-40 second mein nayi jagah ya naya kaam. Har mini kahani ka ant ulta joke.
8. Music: `TEMPO` 100-112, mood `bounce`, `VOLUME` -31.5. Jokes par `DIPS`, raaz par `hush`.
9. Koi shot 0.4 s se chhota nahi (0.37 s ka fast montage theek hai).

## 6. Kaise karein
- Default awaazein `config/voices.json` mein hain; episode ke `shared/voices.json` se badal sakte hain. Kisi line ka naya take: `voice/` aur `voice/raw/` dono se file hatao. `tempo` (1.08 se 1.17) aur `hole` (0.15) se `studio.py voice` khud line ke andar ke pause kaatta hai. Asli take `voice/raw` mein rehti hai.
- Episode ke `shared/score.py` mein `TEMPO`, `VOLUME`, `CUES`, `DIPS`. Kuch na likho to naya halka music (108 BPM) chalta hai.
- Poora namoona: `samples/v4-hook/`.
