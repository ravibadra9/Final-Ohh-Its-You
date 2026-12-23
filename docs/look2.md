# TOI ka visual analysis aur hamara "Look 2"

23 Dec 2026. Follow karne wali file. Hum unka **tareeka** lete hain; unka hero, neela hoodie, sets, lines aur frames kabhi nahi.

## Kya dekha gaya
- **Scripts:** 21 videos ki poori script (23 mein se 2 ki script file nahi thi).
- **Thumbnails:** saare 23.
- **Video naap:** 7 videos, har ek ke do 40-second hisse (0:20 se aur 6:40 se): Grandma, Speed, Fight, Ground, Underwater, Father, 1200 Filles.
- **Video frames aankh se:** 5 videos: Grandma (sabse zyada), Speed, Fight, Underwater, Father.
- **Nahi hua:** baaki 16 videos ke frames nahi dekhe gaye. Awaaz suni nahi gayi (Claude sun nahi sakta).

## 1. Asli naap: hum kahan peeche the

| Cheez | TOI (7 videos) | Hamara purana look | Look 2 |
|---|---|---|---|
| Contrast (0-128) | 51 se 61 | 40 se 47 | **54** |
| Cuts per minute | 22 se 42 | 26 se 47 | same |
| Motion (beech ka value) | 0.35 se 1.33 | 0.56 se 0.89 | 0.89 |
| Bilkul ruke hue frames | 3 se 23% | 0% | 0% |
| Colour (saturation) | 0.38 se 0.65 | 0.46 se 0.50 | 0.49 |

Purana look = Dad Tests ke teen hisse, Look 2 = Dad Tests ka hook. Cuts computer ne gine hain, thoda upar-neeche ho sakta hai.

**Natija: humari editing aur motion slow nahi thi. "Low" lagne ki wajah picture thi:** kam contrast, grey chehre, patli line, plain deewarein.

## 2. Unki picture kaise bani hai
**Do alag duniya ek frame mein.** Yahi sabse bada raaz hai.

1. **Character = 2D sticker jaisa.** Chehra lagbhag pure safed aur flat, raat mein bhi. Chaaron taraf moti navy-purple line. Kapdon mein andar bhi line: fold, silai, jeb, cuff. Baalon mein lat ki line.
2. **Background = soft 3D.** Line nahi hoti. Lakdi ka grain, kapde ki bunai, wallpaper pattern, tiles, patthar. Kono mein narm shade.
3. **Isliye aankh seedhi character par jaati hai.** Jo prop kahani mein kaam ka hai, usko bhi line milti hai (khargosh, balti, ghadi).
4. **Dhoop.** Khidki se aati roshni zameen par saaf patch banati hai. Raat mein ek hi garam lamp, baaki neela.
5. **Bhara hua set.** Ek kamre mein 12-20 cheezein: parde, frame, plant, rug, shelf, kitabein, khilone, khidki ke bahar poora nazara.
6. **Color plan.** Set ke rang thode dabe hue, hero ka rang sabse tez. Hamara tez rang orange hai, to set mein bada orange kam rakho.

## 3. Motion aur camera
- **Ek shot = ek kaam.** Ungli pakadna, ghadi dekhna, khargosh pakadna: har action ka apna shot.
- **Haath ke insert shot baar-baar.** Sirf haath aur cheez, background blur. Kahani haath batate hain.
- **Same angle par wapas aate hain.** Wide, chehra, haath, wide. Dekhne wala kabhi khota nahi.
- **Camera ka kaam chhota hai:** halka push-in, ya udti cheez ke saath chalna. Bekaar ghoomna nahi.
- **Chehra kam, bhav zyada.** Aadhi band aankhein, ek eyebrow upar. Hero sabse ajeeb cheez par bhi calm rehta hai; hansi wahin se aati hai.
- **Alag frames:** phone ki screen, notebook drawing, yaad ka baadal wala border, poster. Har 1-2 minute mein ek.
- **Bheed:** school, stadium, gaon ki dawat. Duniya badi lagti hai.

## 4. Script ke naap (21 scripts)
- Lambai **13.5 se 26 minute**, zyada tar 15-20.
- **209 se 228 shabd per minute.** (Hamara rule 2,000-2,600 shabd ka hai; unke 15 minute mein kareeb 3,200 hote hain.)
- Ek sentence mein ausatan **8.6 shabd**.
- "Tum/tumhara" jaise shabd kul ke **8.4%**.
- Pehla line = title ka sawaal. Usi saans mein pehla scene shuru.
- Aakhri line par **chhota ulta twist**, bhashan nahi.
- Subscribe gag jin mein mila, wahan mostly **2:00 se 4:00** ke beech, kahani ke andar. Zyada tar mein transcript mein mila hi nahi.

## 5. Thumbnails (23)
- Ek ajeeb baat jo 1 second mein samajh aaye, aur usko dekh kar **chaunka hua doosra banda**.
- 0 se 5 shabd. Number ho to do number ka takkar (300 km/h vs 60 km/h).
- Din ki roshni, neela aasman, bold line. Andhera kam.
- Thumbnail video se zyada detailed hai, par hero wahi.

## 6. Look 2 mein kya laga diya (engine)
`engine/look2.js`. Part ya episode ke `shared/` folder mein `look.json` = `{"v":2}` ho to on. Template mein pehle se hai, to **har naya part Look 2 mein banega.** Episode 01 aur 02 ka look waisa hi hai (5 stills jaanche: 4 bilkul same, 1 mein na dikhne wala farak).

- Chehra aur haath: flat safed, dhoop aur raat mein lagbhag same
- Line lagbhag 2x moti, navy; eyebrow 1.5x, aankhein 10% badi
- Hoodie, sweater, pant par fold, rib aur silai ki line
- Set se outline hata; lakdi ka grain, deewar aur kapde ka texture
- Ped-jhaadi par asli patte, lawn par ghaas
- Kono mein gehra shade, tez dhoop, zyada contrast

## 7. Har naye video ke liye checklist
1. **Contrast 51 ya upar**, naap kar.
2. Har kamre mein **12+ cheezein** aur khidki ke bahar nazara. Khaali deewar camera mein na aaye.
3. Har minute mein **3-5 haath/prop ke insert shot**.
4. Har 1-2 minute mein ek **alag frame** (phone, notebook, yaad, poster).
5. Har episode mein kam se kam ek **bheed wala** scene.
6. Hero calm, doosre log chaunke hue.
7. Close-up mein background blur, wide mein sab saaf.
8. Wide shot mein hero ke peeche orange nahi.

## 8. Abhi bhi baaki
- **Set ki density:** naya look purane sets par laga hai. Kuch jagah khaali hain: raat ki sadak, parking, stadium ki ghaas. Agle video ke sets shuru se bhare hue banane honge.
- **Baalon mein lat ki line** abhi nahi hai.
- Dad ke safed baal dhoop mein thode beige dikhte hain.
- Behtar look se views pakke nahi hote. Click thumbnail aur title se aata hai; look log ko rokne mein madad karta hai.

## 9. Episode 04 se seekha
- **Invisible look:** `episodes/04-invisible-one-day/shared/cast.js`, `ghostify`. Dekhne wale ko kaanch jaisa hero dikhta hai; `them:1` wale shot mein sirf udti cheezein.
- **State reset:** jo shot kuch chhupata hai (`visible=false`), uska reset set ke `reset()` mein hona chahiye, warna agle shots mein cheezein gayab rehti hain.
- **Eyebrows:** engine mein `ba` ka plus matlab dukhi hai. Episode 04 ki kit ise ulta karti hai: plus = gussa, minus = dukhi.
- **Beech ka saamaan:** khambe, ped, monitor aur board ko chehre ke raaste se hatao. Har shot ka still dekho.
- **Music cues:** do mood ke beech 15 s ka fark render se pehle ginn lo; `join` ke baad "music is on" likha aana chahiye.
