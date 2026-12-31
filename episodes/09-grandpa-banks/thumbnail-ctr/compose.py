# python compose.py   puts the words on the six pictures in four languages. The browser draws the letters, so Hindi joins correctly
import os
from playwright.sync_api import sync_playwright
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__));LG=('en','fr','es','hi')
T=[('D',["IT'S YOU?!",'C\'EST TOI ?!','¿ERES TÚ?','दादाजी?!'],(35,94,270)),
('A',['10 BANKS!','10 BANQUES !','¡10 BANCOS!','10 बैंक!'],(38,94,270)),
('B',[('BY DAY','BY NIGHT'),('LE JOUR','LA NUIT'),('DE DÍA','DE NOCHE'),('दिन में','रात में')],None),
('C',['SHHH...','CHUUUT...','SHHH...','श्श्श...'],(50,94,280)),
('E',['RUN, GRANDPA!','COURS, PAPI !','¡CORRE, ABUELO!','भागो दादाजी!'],(50,94,230)),
('F',['GUESS WHO?','DEVINE QUI ?','¿QUIÉN FUE?','पहचानो कौन?'],(38,94,240))]
CSS='''body{margin:0;width:1920px;height:1080px;overflow:hidden;position:relative;background-size:cover}
.t{position:absolute;white-space:nowrap;transform-origin:50% 100%;font-family:"Arial Black","Nirmala UI";font-weight:900;line-height:1}.t span{position:absolute;left:0;bottom:0}.t i{font-style:normal;visibility:hidden}'''
def word(s,x,y,z,w,c='#ffe22e',e='#e3141c'):
    k=lambda n,q,dy=0:f'<span style="-webkit-text-stroke:{n*z:.0f}px {q};color:{q};bottom:{-dy*z:.0f}px;paint-order:stroke;stroke-linejoin:round">{s}</span>'
    return f'<div class="t" data-w="{w}" style="left:{x}%;bottom:{100-y}%;font-size:{z}px"><i>{s}</i>{k(.30,"#14103c",.05)}{k(.30,"#14103c")}{k(.17,e)}<span style="color:{c}">{s}</span></div>'
FIT='''document.fonts.ready.then(()=>document.querySelectorAll('.t').forEach(q=>{const k=Math.min(1,q.dataset.w/q.offsetWidth);q.style.transform=`translateX(-50%) rotate(-3deg) scale(${k})`}))'''
with sync_playwright() as p:
    try:b=p.chromium.launch(channel='msedge')
    except Exception:b=p.chromium.launch()
    g=b.new_page(viewport=dict(width=1920,height=1080))
    for n,(k,W,o) in enumerate(T,1):
        for l,s in zip(LG,W):
            h=word(s,o[0],o[1]-(3 if l=='hi' else 0),o[2],1180 if k in 'DAF' else 1740) if o else word(s[0],22,93,210,740,'#ffffff','#2a5bd7')+word(s[1],72,93,250,960)
            f=f'{D}/_t.html';open(f,'w',encoding='utf8').write(f'<meta charset=utf8><style>{CSS}</style><body style="background-image:url(gpt/{k}1.png)">{h}</body>');g.goto('file:///'+f.replace('\\','/'));g.evaluate(FIT);g.wait_for_timeout(150);g.screenshot(path=f'{D}/out/{n}-{l}.png')
            Image.open(f'{D}/out/{n}-{l}.png').convert('RGB').resize((1280,720),Image.LANCZOS).save(f'{D}/out/{n}-{l}.jpg',quality=93);os.remove(f'{D}/out/{n}-{l}.png')
    b.close();os.remove(f'{D}/_t.html')
from PIL import ImageDraw,ImageFont
F=ImageFont.truetype('C:/Windows/Fonts/ariblk.ttf',60)
def sheet(L,cols,out,num=1):
    w,h=(944,531) if num else (470,264);S=Image.new('RGB',(cols*(w+12)+12,-(-len(L)//cols)*(h+12)+12),(20,16,60));d=ImageDraw.Draw(S)
    for i,f in enumerate(L):
        x,y=12+i%cols*(w+12),12+i//cols*(h+12);S.paste(Image.open(f'{D}/out/{f}.jpg').resize((w,h)),(x,y))
        if num:d.ellipse((x+8,y+8,x+92,y+92),fill=(224,28,28),outline='white',width=5);d.text((x+50,y+48),str(i+1),font=F,fill='white',anchor='mm')
    S.save(D+'/'+out,quality=90)
sheet([f'{n}-en' for n in range(1,7)],2,'sheet.jpg');sheet([f'{n}-{l}' for n in range(1,7) for l in LG],4,'sheet-4-languages.jpg',0)
