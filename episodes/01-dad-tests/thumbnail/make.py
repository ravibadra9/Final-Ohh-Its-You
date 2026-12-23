# python make.py : stills of this scene -> three thumbnails next to PUBLISH.md, 1920 x 1080
#   first: python studio.py stills episodes/01-dad-tests/thumbnail --width 1920
import glob,os
from PIL import Image,ImageDraw,ImageFont,ImageEnhance
D=os.path.dirname(os.path.abspath(__file__));I=[Image.open(f).convert('RGB') for f in sorted(glob.glob(os.path.join(D,'stills','*.jpg')))];W,H=1920,1080
f=lambda z:ImageFont.truetype('C:/Windows/Fonts/ariblk.ttf',z)
pop=lambda o:ImageEnhance.Contrast(ImageEnhance.Color(o).enhance(1.12)).enhance(1.05)
def split(a,ca,b,cb,s,k=46):  # s = where the panels meet, k = slant, ca/cb = what to centre in each still
    pan=lambda im,c,w:im.crop((int(c*W-w/2),0,int(c*W-w/2)+w,H));o=Image.new('RGB',(W,H));o.paste(pan(b,cb,W-s+k),(s-k,0));m=Image.new('L',(W,H),0);ImageDraw.Draw(m).polygon([(0,0),(s+k,0),(s-k,H),(0,H)],fill=255);l=Image.new('RGB',(W,H));l.paste(pan(a,ca,s+k),(0,0));o.paste(l,(0,0),m);o=pop(o);ImageDraw.Draw(o).line([(s+k,-5),(s-k,H+5)],fill='white',width=18);return o
def tag(o,t,x,y,z,bg,ro=0):
    q=f(z);b=q.getbbox(t);w,h=b[2]-b[0]+56,b[3]-b[1]+44;g=Image.new('RGBA',(w+20,h+20));e=ImageDraw.Draw(g);e.rounded_rectangle((4,4,w+12,h+12),22,fill=bg,outline='white',width=9);e.text((36-b[0],30-b[1]),t,font=q,fill='white');g=g.rotate(ro,expand=True,resample=Image.BICUBIC);o.paste(g,(x,y),g)
def say(o,lines,x,y,z,tip):  # speech bubble, tip = where the mouth is
    q=f(z);w=max(q.getlength(t) for t in lines)+90;h=len(lines)*z*1.12+64;d=ImageDraw.Draw(o);cx,cy=x+w*.5,y+h*.6;k='#211c47'
    p=[(cx-46,cy),(cx+46,cy),tip];d.polygon(p,fill=k);d.line(p+[p[0]],fill=k,width=22,joint='curve');d.rounded_rectangle((x-9,y-9,x+w+9,y+h+9),70,fill=k);d.rounded_rectangle((x,y,x+w,y+h),62,fill='white');d.polygon([(cx-38,cy),(cx+38,cy),(tip[0]+(cx-tip[0])*.05,tip[1]+(cy-tip[1])*.05)],fill='white')
    for i,t in enumerate(lines):d.text((x+w/2,y+30+i*z*1.12+z*.55),t,font=q,fill=k,anchor='mm')
A=split(I[0],.50,I[1],.545,850);tag(A,'TEST 1: FAILED',52,868,76,'#e0394f',3);tag(A,'15 YEARS LATER',960,868,76,'#ff8a1f',-2)
B=split(I[2],.47,I[3],.56,800);say(B,["YOU'RE",'NORMAL!'],40,26,92,(400,372));tag(B,'1 MISSED CALL',900,884,80,'#e0394f',-2)
C=pop(I[4].crop((70,10,1814,991)).resize((W,H),Image.LANCZOS));say(C,['MY LITTLE','ROCKET!'],40,24,92,(455,362));tag(C,'DAY 4',1440,800,96,'#e0394f',-3)
for n,o in(('THUMBNAIL',A),('THUMBNAIL-B',B),('THUMBNAIL-C',C)):o.save(os.path.join(D,'..',n+'.jpg'),quality=93)
s=Image.new('RGB',(1920,360));[s.paste(o.resize((640,360)),(i*640,0)) for i,o in enumerate((A,B,C))];s.save(os.path.join(D,'stills','sheet.png'))
