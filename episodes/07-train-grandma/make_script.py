import json,os,re  # writes lines.json, look.json and SCRIPT.md of episode 07. The number after a line is the pause BEFORE it
E='episodes/07-train-grandma/'
P={
'00-hook':('HOOK: a penny under a bus',[
('n1',"[excited] What if you secretly trained your grandma for ten years, and she had no idea?",.15),
('g1',"[sweet] Is this yours, love?",.30,'grandma'),
('d1',"[terrified] That's... that's my bus!",.15,'busdriver'),
('n2',"[deadpan] That is your grandma. She's eighty-two. She dropped a penny under there.",.20),
('g2',"[happy] Found it!",.25,'grandma'),
('g3',"[casual] They make these so light nowadays.",.75,'grandma'),
('n3',"[amused] Grandma thinks it's the bus. The whole street thinks it's a miracle. [whispers] Only one person knows what really happened.",.30),
('y1',"[whispers] Oh no. It worked.",.25,'you'),
('n4',"[excited] It started with a spoon! Then a TV remote. [deadpan] And then a dog, who isn't really a dog.",.30),
('g4',"[loving] Who's a good boy?",.35,'grandma'),
('n5',"[mysterious] In ten years, you've told her four hundred little lies. You wrote them all down. [whispers] And on Sunday, she finds the list.",.90)]),
'01-chair':('TEN YEARS AGO: the chair',[
('a1',"[warm] Ten years ago, you're five. And Grandma Bee lives in a chair.",.30),
('a2',"[curious] Not near a chair. In it! She eats there. She sleeps there. [deadpan] She waves at Christmas from there.",.12),
('a3',"[serious] Then the doctor comes. He whispers it in the corner, because he thinks children can't hear.",.30),
('c1',"[serious] Her legs are giving up. By spring, she won't stand up again.",.25,'doctor'),
('k1',"[curious] So, she needs bigger legs?",.55,'kid'),
('c2',"[amused] Well, yes. But she'd have to exercise. [serious] And your grandma hates exercise.",.20,'doctor'),
('a4',"[amused] That's true. She went to a yoga class once. [deadpan] She left so fast, it was the best exercise she ever had.",.25),
('a5',"[mischievous] So that night, you take a crayon, and you make a plan. There's only one rule.",.30),
('k2',"[whispers] Grandma must never know.",.30,'kid')]),
'02-lies':('THE LIES: a remote, a spoon, a puppy',[
('b1',"[excited] Monday! You move the TV remote. One step away from her chair.",.25),
('g1',"[annoyed] Who put my remote over there?",.30,'grandma'),
('b2',"[curious] She gets up. She sits down. [whispers] That's one.",.25),
('b3',"[excited] Tuesday, it's two steps. Friday, it's in the kitchen. [deadpan] By Christmas, it's in the neighbour's garden.",.35),
('g2',"[annoyed] This family is so messy!",.30,'grandma'),
('b4',"[mischievous] Next, her soup spoon. Every month, she gets a new one. It looks the same. [whispers] It isn't the same.",.35),
('b5',"[deadpan] This one used to be a railway.",.45),
('b6',"[warm] And for her birthday, you give her a puppy. His name is Biscuit.",.45),
('g3',"[loving] Oh, he's as light as a feather!",.25,'grandma'),
('b7',"[mischievous] Of course he is. So every year, while she's asleep, you swap him, [whispers] for a slightly bigger Biscuit.",.25),
('b8',"[excited] Year three, he's a Labrador! Year six, he's a sheep. [deadpan] You've also hidden her glasses.",.35),
('g4',"[loving] Somebody needs a haircut.",.30,'grandma'),
('b9',"[curious] And on lazy days, you ring her doorbell, and you run. It's that red button.",.45),
('y1',"[whispers] Go on. Press it. She'll get up to see who it is.",.25,'you'),
('g5',"[curious] Hello? Who is it?",.95,'grandma'),
('b10',"[proud] That was one squat. [deadpan] Her legs say thank you.",.30)]),
'03-ten':('YEAR TEN: it worked',[
('e1',"[excited] One remote, one spoon, one Biscuit, every single day, for ten years!",.25),
('e2',"[deadpan] And then one Tuesday, you're fifteen, and Grandma closes the fridge.",.20),
('g1',"[surprised] Oh! [casual] They don't make them like they used to.",1.10,'grandma'),
('e3',"[nervous] That's when you start to worry. First, it's the jam jar. Then, it's the front door. [deadpan] Then, it's Uncle Rob's hand.",.30),
('r1',"[in pain] Nice to see you too, Bee!",.20,'rob'),
('e4',"[serious] So you decide to stop. No more spoons. No more Biscuits. [nervous] And that's the day she drops a penny under a bus.",.35),
('e5',"[whispers] And somebody films it.",.35),
('e6',"[excited] By dinner, forty million people have seen your grandma! [serious] And at six o'clock, somebody knocks. [deadpan] The door falls off.",.30),
('m1',"[menacing] I am Magnus. The strongest man in the world. Which one of you is Bee?",.70,'magnus'),
('g2',"[sweet] That's me, love. Would you like some soup?",.40,'grandma'),
('e7',"[whispers] He sits down. He picks up his spoon. [nervous] He tries to pick up his spoon.",.35),
('m2',"[strained] Who on earth... made this spoon?",.60,'magnus'),
('e8',"[whispers] And Grandma turns around, very slowly, and looks at you.",.70)])}
clean=lambda s:re.sub(r'\[[^\]]*\] ?','',s)
o=open(E+'STORY.md',encoding='utf8').read();n=0
for i,(p,(t,L)) in enumerate(P.items()):
    os.makedirs(E+p,exist_ok=True)
    json.dump([[a,b,c]+r for a,b,c,*r in L],open(E+p+'/lines.json','w',encoding='utf8'),ensure_ascii=False,indent=0);json.dump({'v':2,'tail':dict(zip(P,(1.6,1.3,1.2,2.6)))[p]},open(E+p+'/look.json','w'))
    for f,s in(('shots.js','export default c=>[[0,"todo",()=>{}]];\n'),('sound.py','\n')):
        if not os.path.exists(E+p+'/'+f):open(E+p+'/'+f,'w').write(s)
    o+=f'\n\n## {i}. {t}\n\n'+'\n\n'.join(f"**{(r[0] if r else 'narrator').upper()}:** {clean(b).replace('Bee','Bea')}" for a,b,c,*r in L);n+=sum(len(clean(l[1]).split()) for l in L)
open(E+'SCRIPT.md','w',encoding='utf8').write(o+'\n');print(n,'words')
