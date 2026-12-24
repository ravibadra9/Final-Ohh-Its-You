import json,os,re  # writes lines.json, look.json and SCRIPT.md of episode 05 (first three minutes)
E='episodes/05-grandma-mafia-boss/'
P={
'00-hook':('HOOK: this is your school',[
('n1',"[excited] What if your grandma was secretly a mafia boss, and she left you in charge?",.15),
('n2',"[mischievous] Last night, you said seven little words. [deadpan] I wish I didn't have school tomorrow.",.15),
('n3',"[deadpan] This is your school.",.35),
('p1',"[shocked] Where's my school?",.80,'principal'),
('n4',"[serious] Relax. They didn't blow it up. They're not animals. [excited] They moved it! In one night. Forty people. Average age, [deadpan] eighty-one.",.25),
('w1',"[proud] It's in a safe place, boss.",.20,'walter'),
('y1',"[confused] How do you hide a school?",.12,'you'),
('w2',"[whispers] Behind a bigger one.",.40,'walter'),
('n5',"[excited] Because from now on, everything you say is an order.",.80),
('n6',"[mischievous] You've got four days until Grandma comes home. And here's your problem. [whispers] You talk in your sleep.",.15),
('n7',"[mysterious] By Sunday, you'll say one sentence you can't take back. And it'll be about her.",.35)]),
'01-phone':('WEDNESDAY: the red phone',[
('a1',"[warm] It starts on Wednesday. Your grandma Pearl is going on a cruise. She's seventy-eight, she smells of peppermint, and she's never been late for anything.",.30),
('a2',"[curious] But she needs one tiny favour.",.12),
('g1',"[sweet] Just look after my phone, darling.",.15,'grandma'),
('a3',"[deadpan] It's red. It's older than your dad. And it isn't plugged into anything.",.30),
('y1',"[confused] What do I say if it rings?",.20,'you'),
('g2',"[warm] Whatever you like. [serious] But be careful what you like.",.20,'grandma'),
('a4',"[curious] She kisses your cheek, and she gets in a taxi. [deadpan] The taxi driver bows.",.35),
('a5',"[casual] You decide not to think about that.",.25),
('a6',"[surprised] And then, it rings!",.90),
('w1',"[serious] Boss. The fish is in the bath. What do we do?",.50,'walter'),
('a7',"[amused] It's obviously a wrong number. So you make a joke.",.20),
('y2',"[casual] I don't know. Give it a hat.",.15,'you'),
('w2',"[serious] Consider it done, boss.",.70,'walter'),
('a8',"[curious] Nine minutes later, a photo comes under the door.",.35),
('a9',"[deadpan] It's a very good hat.",1.0)]),
'02-club':('THE THURSDAY BOOK CLUB',[
('b1',"[mischievous] So you try it again. Obviously.",.35),
('y1',"[casual] Hi. Could I get a pizza?",.20,'you'),
('w1',"[serious] Which pizza, boss?",.15,'walter'),
('y2',"[happy] All of them!",.25,'you'),
('b2',"[nervous] That was a mistake.",.45),
('b3',"[excited] Two hundred and twelve pizzas! And the oven. [deadpan] And Luigi.",.35),
('l1',"[polite] Hello. Am I staying long?",.30,'luigi'),
('b4',"[surprised] And behind Luigi, there are forty old people in sunglasses.",.35),
('w2',"[proud] The Thursday Book Club, boss. At your service.",.20,'walter'),
('b5',"[amused] In eleven years, this book club has never opened a book.",.25),
('d1',"[offended] I read a menu once.",.20,'doris'),
('b6',"[curious] That's Doris. She drives. Nobody's ever told her how to stop.",.35),
('b7',"[whispers] And then you turn around. Behind your baby photo, there's another photo.",.35),
('b8',"[excited] Your sweet little grandma! [deadpan] With a lion.",.35),
('w3',"[serious] For thirty years, she ran this town. Now it's you.",.60,'walter'),
('d2',"[suspicious] Boss? Who's that?",.55,'doris'),
('w4',"[serious] They've been watching for two minutes. They know too much.",.20,'walter'),
('y3',"[nervous] No, no, no! They're with me!",.12,'you'),
('w5',"[suspicious] Are they subscribed?",.30,'walter'),
('y4',"[whispers] Please press it. I can't control them.",.90,'you'),
('d3',"[sweet] Lovely. Welcome to the family.",1.1,'doris')]),
'03-night':('SEVEN LITTLE WORDS',[
('c1',"[serious] So you make one rule. No more jokes. No more wishes. For four days, you say nothing.",.30),
('c2',"[amused] It works for almost an hour.",.25),
('y1',"[casual] Hm. Needs a bit of salt.",.25,'you'),
('c3',"[deadpan] The truck arrives at six.",.40),
('c4',"[whispers] At eleven, you go to bed. Forty old people tuck you in.",.70),
('w1',"[whispers] Good night, boss.",.25,'walter'),
('c5',"[whispers] And then, almost asleep, with your face in the pillow...",.30),
('y2',"[sleepy] I wish I didn't have school tomorrow.",.35,'you'),
('c6',"[nervous] Walter's hearing aid beeps.",.90),
('w2',"[whispers] You heard the boss.",.30,'walter'),
('c7',"[excited] And forty mobility scooters start at the same time!",.45),
('c8',"[deadpan] Which brings us back to your school.",.60),
('y3',"[scared] Put it back! Put it back right now!",.35,'you'),
('c9',"[mysterious] But before anybody can move, the red phone rings. [whispers] And this time, it isn't Walter.",.35),
('v1',"[menacing] So. Pearl is on a boat. And a child is sitting in her chair.",.90,'vince'),
('v2',"[whispers] I'll be there by lunch.",.35,'vince')])}
clean=lambda s:re.sub(r'\[[^\]]*\] ?','',s)
o=open(E+'STORY.md',encoding='utf8').read() if os.path.exists(E+'STORY.md') else ''
n=0
for i,(p,(t,L)) in enumerate(P.items()):
    os.makedirs(E+p,exist_ok=True)
    json.dump([[a,b,c]+r for a,b,c,*r in L],open(E+p+'/lines.json','w',encoding='utf8'),ensure_ascii=False,indent=0);json.dump({'v':2,'tail':dict(zip(P,(1.5,1.1,1.2,2.4)))[p]},open(E+p+'/look.json','w'))
    for f,s in(('shots.js','export default c=>[[0,"todo",()=>{}]];\n'),('sound.py','\n')):
        if not os.path.exists(E+p+'/'+f):open(E+p+'/'+f,'w').write(s)
    o+=f'\n\n## {i}. {t}\n\n'+'\n\n'.join(f"**{(r[0] if r else 'narrator').upper()}:** {clean(b)}" for a,b,c,*r in L);n+=sum(len(clean(l[1]).split()) for l in L)
open(E+'SCRIPT.md','w',encoding='utf8').write(o+'\n');print(n,'words')
