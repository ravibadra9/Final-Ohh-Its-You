# python lang/pack.py <folder> [thumbnail number]   one folder per language with the five things of YouTube Studio > Languages
import json,glob,os,shutil,subprocess,sys
E=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));O=sys.argv[1];N=int(sys.argv[2]) if len(sys.argv)>2 else 1
t=0;C=[]
for p in sorted(glob.glob(E+'/0*')):C.append(f'{int(t+.5)//60}:{int(t+.5)%60:02d}');t+=int(json.load(open(p+'/timing.json'))['dur']*30)/30
H='#whatif #animatedstory'
L={'en':('1-English','What If Your GRANDPA Secretly ROBBED BANKS for 10 YEARS?',"""What if your grandpa secretly robbed banks for ten years? In this animated what if story, he's seventy-four, he can't open a jar of pickles, and every summer he opens a bank. Ten years. Ten banks. The police have only got one green slipper.

He takes a number and waits. He dresses up as a plant. He falls asleep in the vault, and the guard puts a blanket on him. Then Detective Plum rings your doorbell, sits down in the good chair, and the map is on the wall right behind her.

But here's the strange part. In ten years, not one dollar has gone missing. So what was he doing in there? You ask him. And he looks at the map as if he's never seen it before.

💭 What's the one thing about your grandpa or grandma you never want to forget? Tell me in the comments.

🔔 Subscribe for more animated what if stories. Go on. Press the red button.""",'CHAPTERS',['Freeze!','One green slipper','How to rob a bank','Detective Plum comes to tea','Why?','The fourteenth of June','Box fourteen','Nine banks before midnight','Fifteen today'],"An original 3D animated story by Oops, That's You!",'#whatif #grandpa #animatedstory',"Shh. Not so loud. 🪴 What's the one thing about your grandpa or grandma you never want to forget? Put it in the jar 👇"),
'fr':('2-French','Et Si Ton PAPI BRAQUAIT des BANQUES en SECRET ?',"""Et si ton grand-père braquait des banques en secret depuis dix ans ? Dans cette histoire animée, il a soixante-quatorze ans, il n'arrive pas à ouvrir un bocal, et chaque été il ouvre une banque. Dix ans. Dix banques. Et la police n'a qu'une pantoufle verte.

Il prend un ticket et il attend. Il se déguise en plante. Il s'endort dans la salle des coffres, et le gardien lui met une couverture. Puis l'inspectrice Plum sonne chez toi, s'assoit dans le bon fauteuil, et la carte est juste derrière elle.

Mais voilà le plus étrange : en dix ans, pas un seul dollar n'a disparu. Alors, il faisait quoi là-dedans ? Tu lui demandes. Et il regarde la carte comme s'il ne l'avait jamais vue.

💭 Quel souvenir de ton papi ou de ta mamie ne veux-tu jamais oublier ? Dis-le en commentaire.

🔔 Abonne-toi pour d'autres histoires animées. Vas-y. Appuie sur le bouton rouge.""",'CHAPITRES',['Plus un geste !','Une pantoufle verte','Comment braquer une banque',"L'inspectrice Plum vient prendre le thé",'Pourquoi ?','Le quatorze juin','Le coffre quatorze','Neuf banques avant minuit','Quinze ans'],"Une histoire animée originale en 3D de Oops, That's You!",'#etsi #papi #histoireanimée','Chut. Moins fort. 🪴 Quel souvenir de ton papi ou de ta mamie ne veux-tu jamais oublier ? Mets-le dans le bocal 👇'),
'es':('3-Spanish','¿Qué Pasaría Si Tu ABUELO ROBARA BANCOS en SECRETO?',"""¿Qué pasaría si tu abuelo robara bancos en secreto desde hace diez años? En esta historia animada tiene setenta y cuatro años, no puede abrir un frasco, y cada verano abre un banco. Diez años. Diez bancos. Y la policía solo tiene una pantufla verde.

Toma un número y espera. Se disfraza de planta. Se queda dormido en la bóveda, y el guardia le pone una manta. Entonces la detective Plum toca tu timbre, se sienta en el mejor sillón, y el mapa está justo detrás de ella.

Pero lo raro es esto: en diez años no ha faltado ni un dólar. Entonces, ¿qué hacía ahí adentro? Se lo preguntas. Y él mira el mapa como si nunca lo hubiera visto.

💭 ¿Qué recuerdo de tu abuelo o de tu abuela no quieres olvidar nunca? Cuéntalo en los comentarios.

🔔 Suscríbete para ver más historias animadas. Anda. Toca el botón rojo.""",'CAPÍTULOS',['¡Quieto!','Una pantufla verde','Cómo robar un banco','La detective Plum viene a tomar el té','¿Por qué?','El catorce de junio','La caja catorce','Nueve bancos antes de medianoche','Quince hoy'],"Una historia animada original en 3D de Oops, That's You!",'#quepasariasi #abuelo #historiasanimadas','Shh. No tan fuerte. 🪴 ¿Qué recuerdo de tu abuelo o de tu abuela no quieres olvidar nunca? Ponlo en el frasco 👇'),
'hi':('4-Hindi','Kya Ho Agar DADAJI Chupke Se BANK LOOT Rahe Hon?',"""क्या हो अगर दादाजी दस साल से चुपके से बैंक लूट रहे हों? इस एनिमेटेड कहानी में उनकी उम्र चौहत्तर साल है, उनसे अचार का डिब्बा नहीं खुलता, और हर गर्मी में वो एक बैंक खोल लेते हैं। दस साल। दस बैंक। और पुलिस के पास बस एक हरी चप्पल है।

वो टोकन लेकर इंतज़ार करते हैं। पौधा बनकर खड़े हो जाते हैं। तिजोरी में सो जाते हैं, और गार्ड उन्हें कंबल ओढ़ा देता है। फिर डिटेक्टिव प्लम तुम्हारे घर आती हैं, और ठीक उसी कुर्सी पर बैठती हैं जिसके पीछे नक्शा टँगा है।

पर अजीब बात ये है: दस साल में एक भी डॉलर गायब नहीं हुआ। तो वो अंदर करते क्या थे? तुम उनसे पूछते हो। और वो नक्शे को ऐसे देखते हैं, जैसे पहली बार देखा हो।

💭 दादाजी या दादी की वो कौन सी बात है जो तुम कभी नहीं भूलना चाहते? कमेंट में लिखो।

🔔 ऐसी और एनिमेटेड कहानियों के लिए सब्सक्राइब करो। चलो। लाल बटन दबाओ।

Kya ho agar dadaji chupke se bank loot rahe hon? What if Hindi animated story.""",'चैप्टर',['हिलना मत!','एक हरी चप्पल','बैंक कैसे लूटें','डिटेक्टिव प्लम चाय पर','क्यों?','चौदह जून','लॉकर नंबर चौदह','आधी रात से पहले नौ बैंक','आज पंद्रह साल'],"Oops, That's You! की अपनी 3D एनिमेटेड कहानी",'#kyahoagar #dadaji #hindistory','श्श। धीरे बोलो। 🪴 दादाजी या दादी की वो कौन सी बात है जो तुम कभी नहीं भूलना चाहते? डिब्बे में रख दो 👇')}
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
