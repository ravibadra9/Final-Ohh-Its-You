# python make.py   (run inside this folder) renders the panels and joins them into ../THUMBNAIL-DAYS.jpg
import os,subprocess,sys
from PIL import Image,ImageDraw,ImageFont
H=os.path.dirname(os.path.abspath(__file__));R=os.path.abspath(os.path.join(H,'..','..','..'))
subprocess.run([sys.executable,os.path.join(R,'studio.py'),'stills',H,'--width','1920','--cols','3','--at','.2'],check=True)
F=next(f for f in('C:/Windows/Fonts/impact.ttf','C:/Windows/Fonts/ariblk.ttf','/System/Library/Fonts/Supplemental/Impact.ttf') if os.path.exists(f))
o=Image.new('RGB',(1920,1080),'white')
for i,(n,c) in enumerate((('MON','#ffffff'),('TUE','#ffffff'),('WED','#ffffff'))):
    im=Image.open(f'{H}/stills/{i:02d}_20.jpg').convert('RGB');p=im.crop((640,0,1280,1080)).resize((640,1080));o.paste(p,(i*640,0))
    t=Image.new('RGBA',(640,300),(0,0,0,0));d=ImageDraw.Draw(t);f=ImageFont.truetype(F,205)
    d.text((328,132),n,font=f,fill='#1d1940',anchor='mm',stroke_width=22,stroke_fill='#1d1940');d.text((320,122),n,font=f,fill=c,anchor='mm',stroke_width=14,stroke_fill='#1d1940')
    t=t.rotate((3,-2,3)[i],resample=Image.BICUBIC);o.paste(t,(i*640,0),t)
d=ImageDraw.Draw(o)
for x in(640,1280):d.rectangle((x-7,0,x+7,1080),fill='white')
o.save(os.path.join(H,'..','THUMBNAIL-DAYS.jpg'),quality=93);print('THUMBNAIL-DAYS.jpg',o.size)
