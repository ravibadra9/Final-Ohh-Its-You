# python lang/pack.py <folder> [thumbnail number]   one folder per language with the five things of YouTube Studio > Languages
import json,glob,os,shutil,subprocess,sys
E=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));O=sys.argv[1];N=int(sys.argv[2]) if len(sys.argv)>2 else 1
t=0;C=[]
for p in sorted(glob.glob(E+'/0*')):C.append(f'{int(t+.5)//60}:{int(t+.5)%60:02d}');t+=int(json.load(open(p+'/timing.json'))['dur']*30)/30
H='#whatif #animatedstory'
L={'en':('1-English','What If You Got $1,000 Every Time MOM Got ANGRY?','''What if you got a thousand dollars every time your mom got angry? In this animated what if story, you leave your shoes on the stairs, Mom shouts, and your phone goes ding. One thousand dollars, from nobody. There's only a note: "Again, please."

So you open a business. Empty milk in the fridge. A vacuum cleaner at six in the morning. Dad joins in with one red sock, one very bad sentence, and a cow. In thirty days you've got nine hundred and ninety-nine thousand dollars, and you only need one more.

Then you break the wrong mug. And you find out who's been paying.

💭 What does your mom always shout? Write it exactly the way she says it.

🔔 Subscribe for more animated what if stories. Please don't leave your shoes on the stairs.''','CHAPTERS',['Shoes! On the stairs!','The first thousand','The business','Dad finds out','Only one more','Who is paying?','The bench','The biggest one of all time','Saturday'],"An original 3D animated story by Oops, That's You!",'#whatif #mom #animatedstory',"Shoes! On the stairs! AGAIN! 👟 What does YOUR mom always shout? Write it exactly the way she says it, and tell me your country. (And maybe call her today.)"),
'fr':('2-French',"Et Si Tu Gagnais 1 000 $ Quand MAMAN S'ÉNERVE ?",'''Et si tu gagnais mille dollars chaque fois que ta mère se met en colère ? Dans cette histoire animée, tu laisses tes chaussures dans l'escalier, maman crie, et ton téléphone fait ding. Mille dollars, de la part de personne. Il y a juste un mot : « Encore, s'il te plaît. »

Alors tu ouvres un commerce. Le lait vide dans le frigo. L'aspirateur à six heures du matin. Papa s'y met aussi, avec une chaussette rouge, une très mauvaise phrase et une vache. En trente jours, tu as neuf cent quatre-vingt-dix-neuf mille dollars, et il t'en faut juste une de plus.

Et là, tu casses la mauvaise tasse. Et tu découvres qui paie.

💭 Qu'est-ce que ta mère crie toujours ? Écris-le exactement comme elle le dit.

🔔 Abonne-toi pour d'autres histoires animées. Et ne laisse pas tes chaussures dans l'escalier.''','CHAPITRES',["Les chaussures dans l'escalier !",'Les premiers mille dollars','Le commerce','Papa découvre tout','Juste une de plus','Qui paie ?','Le banc','La plus grosse colère du monde','Samedi'],"Une histoire animée originale en 3D de Oops, That's You!",'#etsi #maman #histoireanimée',"Les chaussures ! Dans l'escalier ! ENCORE ! 👟 Et TA mère, qu'est-ce qu'elle crie toujours ? Écris-le exactement comme elle le dit."),
'es':('3-Spanish','¿Qué Pasaría Si Ganaras $1,000 Cuando MAMÁ Se ENOJA?','''¿Qué pasaría si ganaras mil dólares cada vez que tu mamá se enoja? En esta historia animada dejas los zapatos en la escalera, mamá grita, y tu teléfono hace din. Mil dólares, de nadie. Solo hay una nota: "Otra vez, por favor."

Así que abres un negocio. La leche vacía en el refri. La aspiradora a las seis de la mañana. Papá se une con un calcetín rojo, una frase malísima y una vaca. En treinta días tienes novecientos noventa y nueve mil dólares, y solo te falta una más.

Entonces rompes la taza equivocada. Y descubres quién está pagando.

💭 ¿Qué grita siempre tu mamá? Escríbelo exactamente como lo dice ella.

🔔 Suscríbete para ver más historias animadas. Y no dejes los zapatos en la escalera.''','CAPÍTULOS',['¡Los zapatos en la escalera!','Los primeros mil dólares','El negocio','Papá lo descubre','Solo una más','¿Quién está pagando?','La banca','El grito más grande del mundo','El sábado'],"Una historia animada original en 3D de Oops, That's You!",'#quepasariasi #mamá #historiasanimadas','¡Los zapatos! ¡En la escalera! ¡OTRA VEZ! 👟 ¿Qué grita siempre TU mamá? Escríbelo exactamente como lo dice ella, y dime de qué país eres.'),
'hi':('4-Hindi','Kya Ho Agar MUMMY Ke Har GUSSE Par $1,000 Mile?','''क्या हो अगर मम्मी के हर गुस्से पर तुम्हें एक हज़ार डॉलर मिलें? इस एनिमेटेड कहानी में तुम जूते सीढ़ियों पर छोड़ देते हो, मम्मी चिल्लाती हैं, और फ़ोन बजता है, टिंग। एक हज़ार डॉलर, किसी अनजान से। बस एक छोटा सा नोट: "एक बार और, प्लीज़।"

तो तुम धंधा खोल लेते हो। फ्रिज में दूध का ख़ाली डिब्बा। सुबह छह बजे वैक्यूम क्लीनर। फिर पापा भी शामिल हो जाते हैं, एक लाल मोज़े, एक बहुत ग़लत बात और एक गाय के साथ। तीस दिन में नौ लाख निन्यानवे हज़ार डॉलर, बस एक बार और चाहिए।

फिर तुम ग़लत मग तोड़ देते हो। और पता चलता है कि पैसे कौन भेज रहा था।

💭 तुम्हारी मम्मी सबसे ज़्यादा क्या चिल्लाती हैं? बिल्कुल उन्हीं के शब्दों में लिखो।

🔔 ऐसी और एनिमेटेड कहानियों के लिए सब्सक्राइब करो। और जूते सीढ़ियों पर मत छोड़ना।

Kya ho agar mummy ke har gusse par paise milein? What if Hindi animated story.''','चैप्टर',['जूते! सीढ़ियों पर!','पहले एक हज़ार','धंधा शुरू','पापा को पता चला','बस एक बार और','पैसे कौन दे रहा है?','वो बेंच','सबसे बड़ा गुस्सा','शनिवार'],"Oops, That's You! की अपनी 3D एनिमेटेड कहानी",'#kyahoagar #mummy #hindistory','जूते! सीढ़ियों पर! फिर से! 👟 तुम्हारी मम्मी सबसे ज़्यादा क्या चिल्लाती हैं? बिल्कुल उन्हीं के शब्दों में लिखो।')}
def desc(g):n,ti,d,c,ch,o,h,pin=L[g];return d+f'\n\n{c}\n'+'\n'.join(f'{a} {b}' for a,b in zip(C,ch))+f'\n\n{o}\n\n{h}\n'
if __name__=='__main__':
    for g,(n,ti,*r) in L.items():
        f=f'{O}/{n}';os.makedirs(f+'/OTHER-THUMBNAILS',exist_ok=True);w=lambda a,s:open(f'{f}/{a}','w',encoding='utf-8-sig',newline='\r\n').write(s)
        assert len(ti)<=100 and len(desc(g).encode())<5000,(g,len(ti),len(desc(g).encode()))
        w('1-TITLE.txt',ti+'\n');w('2-DESCRIPTION.txt',desc(g));w('6-PINNED-COMMENT.txt',r[-1]+'\n');shutil.copy(f'{E}/thumbnail-ctr/out/{N}-{g}.jpg',f+'/3-THUMBNAIL.jpg')
        for k in range(1,7):shutil.copy(f'{E}/thumbnail-ctr/out/{k}-{g}.jpg',f'{f}/OTHER-THUMBNAILS/{k}.jpg')
        shutil.copy(f'{E}/lang/{g}/subtitles.srt',f+'/5-SUBTITLES.srt')
        subprocess.run(['ffmpeg','-v','error','-y','-i',f'{E}/lang/{g}/audio.wav','-c:a','libmp3lame','-b:a','320k',f+'/4-AUDIO.mp3'],check=True)
        print(n,len(ti),'characters,',len(desc(g)),'description')
