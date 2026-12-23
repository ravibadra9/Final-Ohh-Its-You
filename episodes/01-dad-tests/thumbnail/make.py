# python make.py : puts the two stills side by side -> ../THUMBNAIL.jpg
import glob,os
from PIL import Image,ImageDraw,ImageFont,ImageEnhance
D=os.path.dirname(os.path.abspath(__file__));a,b=[Image.open(f).convert('RGB') for f in sorted(glob.glob(os.path.join(D,'stills','*.jpg')))]
W,H,s,k=1920,1080,850,46   # s = where the panels meet, k = slant
def panel(im,cx,w):x=int(cx*im.width-w/2);return im.crop((x,0,x+w,H))
o=Image.new('RGB',(W,H));o.paste(panel(b,.545,W-s+k),(s-k,0));m=Image.new('L',(W,H),0);ImageDraw.Draw(m).polygon([(0,0),(s+k,0),(s-k,H),(0,H)],fill=255);l=Image.new('RGB',(W,H));l.paste(panel(a,.50,s+k),(0,0));o.paste(l,(0,0),m)
o=ImageEnhance.Contrast(ImageEnhance.Color(o).enhance(1.12)).enhance(1.05);d=ImageDraw.Draw(o);d.line([(s+k,-5),(s-k,H+5)],fill='white',width=18)
f=lambda z:ImageFont.truetype('C:/Windows/Fonts/ariblk.ttf',z)
def tag(t,x,y,z,bg,ro):
    q=f(z);bb=q.getbbox(t);w,h=bb[2]-bb[0]+56,bb[3]-bb[1]+44;g=Image.new('RGBA',(w+20,h+20));e=ImageDraw.Draw(g);e.rounded_rectangle((4,4,w+12,h+12),22,fill=bg,outline='white',width=9);e.text((36-bb[0],30-bb[1]),t,font=q,fill='white');g=g.rotate(ro,expand=True,resample=Image.BICUBIC);o.paste(g,(x,y),g)
tag('TEST 1: FAILED',52,868,76,'#e0394f',3);tag('15 YEARS LATER',s+190,868,76,'#ff8a1f',-2)
o.save(os.path.join(D,'..','THUMBNAIL.jpg'),quality=93)
