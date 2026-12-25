# words, speed lines and glow on our own 3D stills. python compose.py -> six numbered choices
import glob,math,random,os
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageEnhance
D=os.path.dirname(os.path.abspath(__file__));W,H=1920,1080;F='C:/Windows/Fonts/ariblk.ttf'
S=[Image.open(f).convert('RGB').resize((W,H)) for f in sorted(glob.glob(D+'/stills/*.jpg'))]
def pop(im,s=1.18,c=1.10):return ImageEnhance.Contrast(ImageEnhance.Color(im).enhance(s)).enhance(c)
def rays(im,cx,cy,n=70,seed=1,r0=.52,q=(255,255,255),op=150):
    r=random.Random(seed);L=Image.new('L',(W,H),0);d=ImageDraw.Draw(L)
    for i in range(n):
        a=r.random()*6.283;w=.004+r.random()*.012;R=W*(r0+r.random()*.18);d.polygon([(cx+R*math.cos(a),cy+R*.62*math.sin(a)),(cx+2600*math.cos(a-w),cy+2600*math.sin(a-w)),(cx+2600*math.cos(a+w),cy+2600*math.sin(a+w))],fill=op)
    return Image.composite(Image.new('RGB',(W,H),q),im,L.filter(ImageFilter.GaussianBlur(1.2)))
def text(im,s,cx,cy,w,ang=-4,fill=(255,222,20),edge=(224,28,28),sk=.16,maxh=300):
    z=400;f=ImageFont.truetype(F,z);b=f.getbbox(s,stroke_width=0);tw,th=b[2]-b[0],b[3]-b[1];k=min(w/tw,maxh/th);z=int(z*k);f=ImageFont.truetype(F,z);b=f.getbbox(s);p=int(z*.45);T=Image.new('RGBA',(b[2]-b[0]+2*p,b[3]-b[1]+2*p),(0,0,0,0));d=ImageDraw.Draw(T);o=(p-b[0],p-b[1])
    for sw,q,dy in((int(z*.19),(20,16,60,255),int(z*.05)),(int(z*.19),(20,16,60,255),0),(int(z*.105),edge+(255,),0),(0,fill+(255,),0)):d.text((o[0],o[1]+dy),s,font=f,fill=q,stroke_width=sw,stroke_fill=q)
    T=T.transform((T.width+int(T.height*sk),T.height),Image.AFFINE,(1,sk,-T.height*sk,0,1,0),Image.BICUBIC).rotate(-ang,expand=True,resample=Image.BICUBIC);im.paste(T,(int(cx-T.width/2),int(cy-T.height/2)),T);return im
O=[]
O.append(text(rays(pop(S[0]),W*.5,H*.6),"SHE'S 82!!",W*.36,925,1150))
a=S[1].crop((330,0,330+1240,1080));b=pop(S[2]);im=b.copy();im.paste(b,(230,0));m=Image.new('L',(180,110),0);ImageDraw.Draw(m).rectangle((26,18,180,92),fill=255);im.paste(im.crop((1560,30,1740,140)),(1740,25),m.filter(ImageFilter.GaussianBlur(9)));g=Image.new('L',(W,H),0);dg=ImageDraw.Draw(g)
for i in range(26):
    a0=i/26*6.283;dg.polygon([(1180,520),(1180+2600*math.cos(a0),520+2600*math.sin(a0)),(1180+2600*math.cos(a0+.12),520+2600*math.sin(a0+.12))],fill=95)
from PIL import ImageChops
hole=Image.new('L',(W,H),0);ImageDraw.Draw(hole).ellipse((640,-60,1800,1050),fill=255);hole=hole.filter(ImageFilter.GaussianBlur(120));g=ImageChops.subtract(g.filter(ImageFilter.GaussianBlur(2)),hole);im=Image.composite(Image.new('RGB',(W,H),(255,176,30)),im,g);im=rays(im,W*.63,H*.5,90,3,.34,(255,250,210),190);M=Image.new('L',(W,H),0);ImageDraw.Draw(M).polygon([(0,0),(790,0),(610,H),(0,H)],fill=255);L=Image.new('RGB',(W,H));L.paste(ImageEnhance.Color(a).enhance(.55),(-260,0));im=Image.composite(L,im,M);ImageDraw.Draw(im).line([(790,-10),(610,H+10)],fill=(255,255,255),width=20)
O.append(text(text(im,'DAY 1',330,960,520,-3,(255,255,255),(70,80,130)),'YEAR 10!!',W*.655,945,960))
O.append(text(rays(pop(S[3]),W*.5,H*.58,80,5),'I TRAINED HER',W*.5,155,1650))
O.append(text(rays(pop(S[4]),W*.45,H*.6,60,7),"DON'T TELL HER",W*.46,945,1560))
O.append(text(pop(S[5]),'GOOD BOY?!',W*.5,150,1450))
O.append(text(rays(pop(S[6]),W*.5,H*.6,70,9),'OOPS, TOO STRONG!',W*.5,140,1720))
n=0;SH=Image.new('RGB',(1920,1640),(18,16,40))
for i,im in enumerate(O):
    im.save(f'{D}/out{i+1}.jpg',quality=92);t=im.resize((944,531));SH.paste(t,(8+i%2*960,8+i//2*545));d=ImageDraw.Draw(SH);x,y=8+i%2*960+900,8+i//2*545+487;d.ellipse((x-38,y-38,x+38,y+38),fill=(224,28,28),outline=(255,255,255),width=5);d.text((x,y),str(i+1),font=ImageFont.truetype(F,46),fill=(255,255,255),anchor='mm')
SH.save(D+'/sheet.jpg',quality=90)
