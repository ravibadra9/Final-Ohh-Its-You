import sys,glob,os
from PIL import Image,ImageDraw
d,o,c,w=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]);f=sorted(glob.glob(d+'/*.jpg'));h=w*9//16
s=Image.new('RGB',(c*w,h*((len(f)+c-1)//c)))
for i,p in enumerate(f):
    m=Image.open(p).resize((w,h),Image.LANCZOS);ImageDraw.Draw(m).text((6,4),os.path.basename(p)[:-4],fill='red');s.paste(m,(i%c*w,i//c*h))
s.save(o,quality=92)
