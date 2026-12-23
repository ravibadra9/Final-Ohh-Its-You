# python tools/score.py <episode>   (called by studio.py join when the episode has shared/score.py)
# Composes the background music in code, tucks it under the voices and puts it on EPISODE.mp4. No picture is rendered again.
import functools,glob,json,os,re,subprocess,sys
import numpy as np
from scipy.signal import butter,sosfilt,lfilter,fftconvolve
SR=48000;E=os.path.abspath(sys.argv[1]);R=np.random.default_rng(7)
BPM=lambda s:s
def fr(m):return 440*2**((m-69)/12)
def tt(d):return np.arange(int(d*SR))/SR
def lp(x,f,o=2):return sosfilt(butter(o,f,'low',fs=SR,output='sos'),x)
def hp(x,f,o=2):return sosfilt(butter(o,f,'high',fs=SR,output='sos'),x)
def edge(x,a=.004,b=.03):
    x=x.copy();n=max(1,int(a*SR));x[:n]*=np.linspace(0,1,n);n=max(1,min(len(x),int(b*SR)));x[-n:]*=np.linspace(1,0,n);return x
# ---------- instruments. every note is made once and kept
@functools.lru_cache(None)
def pluck(m,d=1.6,br=2600,dm=.996):  # string: nylon guitar high up, pizzicato when dm is low
    f=fr(m);N=int(SR/f-.5);n=int(d*SR);x=np.zeros(n);b=lp(np.random.default_rng(m*7).uniform(-1,1,N),br,1);x[:N]=b-b.mean();a=np.zeros(N+2);a[0]=1;a[N]=a[N+1]=-.5*dm;y=lfilter([1],a,x);r=f*(N+.5)/SR;y=np.interp(np.arange(int(n/r)-2)*r,np.arange(n),y);return edge(y/abs(y).max(),.001,.08)  # the interp puts the string exactly in tune
def pizz(m):return pluck(m,.55,1900,.955)
@functools.lru_cache(None)
def piano(m,d=3.2):
    f=fr(m);t=tt(d);y=sum(a*np.sin(2*np.pi*f*k*np.sqrt(1+.0004*k*k)*t)*np.exp(-t*(1.1+.55*k)*(f/262)**.35) for k,a in((1,1),(2,.42),(3,.20),(4,.10),(5,.05),(6,.025)));y+=.03*lp(np.random.default_rng(m).uniform(-1,1,len(t)),1800)*np.exp(-t*60);return edge(y/abs(y).max(),.006,.4)
@functools.lru_cache(None)
def mbox(m,d=2.4):
    f=fr(m);t=tt(d);y=np.sin(2*np.pi*f*t)*np.exp(-t*2.6)+.28*np.sin(2*np.pi*f*3.01*t)*np.exp(-t*6)+.10*np.sin(2*np.pi*f*6.2*t)*np.exp(-t*14);return edge(y/abs(y).max(),.002,.3)
@functools.lru_cache(None)
def mar(m,d=.9):
    f=fr(m);t=tt(d);y=np.sin(2*np.pi*f*t)*np.exp(-t*6.5)+.22*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*20);return edge(y/abs(y).max(),.002,.1)
@functools.lru_cache(None)
def bow(m,d,a=.12,cut=2400):  # small string section
    t=tt(d+.25);y=np.zeros(len(t))
    for q,(dt,vr,ph) in enumerate(((-.05,5.1,0),(.0,5.6,1.7),(.06,4.8,3.1))):
        p=2*np.pi*np.cumsum(fr(m+dt)*(1+.0032*np.clip(t*2-.3,0,1)*np.sin(2*np.pi*vr*t+ph)))/SR;y+=sum(np.sin(k*p+ph*k)/k**1.25 for k in range(1,11))
    y=lp(y,cut);u=np.clip(t/a,0,1)*np.clip((d+.25-t)/.25,0,1);return y*u/abs(y).max()
@functools.lru_cache(None)
def bass(m,d=.7):
    f=fr(m);t=tt(d);y=(np.sin(2*np.pi*f*t)+.45*np.sin(4*np.pi*f*t)+.18*np.sin(6*np.pi*f*t))*np.exp(-t*3.2);return edge(y/abs(y).max(),.006,.12)
@functools.lru_cache(None)
def whistl(m,d):
    t=tt(d);p=2*np.pi*np.cumsum(fr(m)*(1+.007*np.sin(2*np.pi*5.2*t)*np.clip(t*4-.5,0,1)))/SR;return edge(np.sin(p)+.05*np.sin(2*p),.04,.09)
@functools.lru_cache(None)
def drum(k):
    r=np.random.default_rng(3)
    if k=='kick':t=tt(.28);return edge(np.sin(2*np.pi*(62*t+3.2*(1-np.exp(-t*34))))*np.exp(-t*13)+.06*r.uniform(-1,1,len(t))*np.exp(-t*300),.001,.05)
    if k=='tom':t=tt(.45);return edge(np.sin(2*np.pi*(98*t+2.2*(1-np.exp(-t*22))))*np.exp(-t*8),.001,.08)
    if k=='shk':t=tt(.07);x=hp(r.uniform(-1,1,len(t)),4200);return edge(x*np.sin(np.pi*t/.07)**1.5,.002,.01)
    if k=='clap':t=tt(.20);x=sosfilt(butter(2,[900,3800],'band',fs=SR,output='sos'),r.uniform(-1,1,len(t)));return edge(x*(np.exp(-t*24)+.7*(t>.012)*np.exp(-(t-.012)*30)),.001,.03)
    if k=='brush':t=tt(.16);x=sosfilt(butter(2,[1800,6500],'band',fs=SR,output='sos'),r.uniform(-1,1,len(t)));return edge(x*np.exp(-t*26),.004,.03)
# ---------- harmony
CH=dict(C=(48,52,55),Am=(45,48,52),F=(41,45,48),G=(43,47,50),Em=(40,43,47),Dm=(38,41,45),E=(40,44,47),Bb=(46,50,53),Fm=(41,44,48),Ab=(44,48,51),Eb=(51,55,58),Cm=(48,51,55),Gm=(43,46,50))
# Dad's theme. it is only complete in the last bedroom scene
TH=[[(0,76,1),(1,79,1),(2,81,1.5),(3.5,79,.5)],[(0,76,1),(1,74,1),(2,72,2)],[(0,77,1),(1,81,1),(2,79,1.5),(3.5,77,.5)],[(0,74,1),(1,76,.5),(1.5,74,2.5)],
    [(0,76,1),(1,79,1),(2,84,1.5),(3.5,83,.5)],[(0,81,1),(1,79,1),(2,76,2)],[(0,77,1),(1,76,1),(2,74,1),(3,71,1)],[(0,72,4)]]
THC=['C','Am','F','G','C','Am','F','C']
class Cue:
    def __init__(s,d):s.d=d;s.b=np.zeros((2,int((d+4)*SR)))
    def put(s,x,t,g=1,p=0):
        i=int(t*SR)
        if t>=s.d-.02 or i<0:return
        n=min(len(x),s.b.shape[1]-i);s.b[0,i:i+n]+=x[:n]*g*np.cos((p+1)*np.pi/4)*1.3;s.b[1,i:i+n]+=x[:n]*g*np.sin((p+1)*np.pi/4)*1.3
def bars(c,bpm,beats=4):
    b=60/bpm;n=int(np.ceil(c.d/(b*beats)))
    return b,[(i,i*b*beats) for i in range(n)]
hum=lambda:float(R.normal(0,.006))
def play(c,bpm=108,ch=('C','Am','F','G'),mel=1,lift=0):  # light and cheeky: plucked strings, marimba, brushes
    b,B=bars(c,bpm);M=[[(0,76),(1.5,79),(2.5,76)],[(.5,72),(1.5,76),(3,74)],[(0,77),(1.5,81),(2.5,77)],[(.5,74),(1,76),(1.5,74),(3,71)],[(0,79),(1.5,84),(2.5,79)],[(.5,81),(1.5,79),(3,76)],[(0,77),(1,76),(2,74)],[(0,79),(.5,77),(1,74),(3,67)]]
    for i,t in B:
        q=CH[ch[i%len(ch)]]
        c.put(bass(q[0]),t,.52);c.put(bass(q[2]-12 if q[2]>50 else q[2]),t+2*b,.42)
        for k in(1,3):
            for j,n in enumerate(q):c.put(pizz(n+12),t+k*b+.012*j+hum(),.30,-.35)
        for k in range(8):c.put(drum('shk'),t+k*b/2,.055+.04*(k%2),.5)
        for k in(1,3):c.put(drum('brush'),t+k*b,.10,.2)
        if mel and i%4!=3 or i%8==7:
            for k,n in M[i%8]:c.put(mar(n+lift),t+k*b+hum(),.34,.3)
def sneak(c,bpm=92,ch=('Am','Am','Dm','E')):  # something is wrong: tiptoe strings
    b,B=bars(c,bpm)
    for i,t in B:
        q=CH[ch[i%len(ch)]];w=(q[0],q[1],q[2],q[1])
        for k in range(4):c.put(pizz(w[k]+(0 if q[0]>42 else 12)),t+k*b+hum(),.52,-.2)
        for k in(1.5,3.5):c.put(pizz(q[2]+24),t+k*b,.18,.4)
        if i%2:
            for k,n in((0,q[2]+24),(.5,q[2]+23),(1,q[1]+24)):c.put(mar(n),t+k*b+2*b,.26,.35)
        if i%4==0:c.put(bow(q[0]+24,3.6*b,.8,1300),t,.07)
def sport(c,bpm=126,ch=('Am','F','C','G')):
    b,B=bars(c,bpm)
    for i,t in B:
        q=CH[ch[i%len(ch)]]
        for k in range(8):c.put(bass(q[0]+(12 if k%4==3 else 0),.35),t+k*b/2,.40)
        for k in(0,2):c.put(drum('kick'),t+k*b,.75)
        for k in(1,3):c.put(drum('clap'),t+k*b,.30,.1)
        for k in range(8):c.put(drum('shk'),t+k*b/2,.09,.4)
        for k in(0,1.5,3):
            for j,n in enumerate(q):c.put(pluck(n+12,.8,3200,.985),t+k*b+.010*j,.20,-.3)
        for k,n in(((0,q[2]+24),(1,q[2]+26),(1.5,q[2]+24),(3,q[1]+24)) if i%2 else ((0,q[1]+24),(2,q[2]+24))):c.put(bow(n,.5*b,.03,3000),t+k*b,.15,.25)
def run(c,bpm=152,ch=('C','G','Am','F')):  # too fast: plucked race
    b,B=bars(c,bpm)
    for i,t in B:
        q=CH[ch[i%len(ch)]];a=[q[0]+12,q[1]+12,q[2]+12,q[0]+24,q[2]+12,q[1]+12,q[2]+12,q[1]+24]
        for k in range(8):c.put(pizz(a[k]),t+k*b/2,.34,-.3+.08*k)
        c.put(bass(q[0],.4),t,.5);c.put(bass(q[0],.4),t+2*b,.45)
        for k in(0,2):c.put(drum('kick'),t+k*b,.5)
        for k in(1,3):c.put(drum('brush'),t+k*b,.20)
        for k in range(8):c.put(drum('shk'),t+k*b/2,.07,.4)
        if i%2==0:
            for k,n in((0,q[2]+24),(1,q[0]+36),(2,q[2]+24)):c.put(mar(n),t+k*b,.28,.3)
def tender(c,bpm=66,ch=('Am','F','C','G'),mel=1):  # one piano, a lot of air
    b,B=bars(c,bpm);M=[[(1,76),(2.5,74)],[(0,72)],[(1,76),(2,79)],[(0,74)],[(1,81),(2.5,79)],[(0,77),(2,76)],[(0,76)],[(1,71),(2,74)]]
    for i,t in B:
        q=CH[ch[i%len(ch)]]
        for k,n in((0,q[0]),(1,q[2]),(2,q[0]+12),(3,q[1]+12)):c.put(piano(n+(12 if q[0]<43 and k else 0)),t+k*b+hum(),.30,-.25)
        for n in q:c.put(bow(n+12,3.9*b,.9,1200),t,.055,.3)
        if mel:
            for k,n in M[i%8]:c.put(piano(n),t+k*b+hum(),.36,.2)
def theme(c,bpm=72,v='piano',strings=0,start=0):  # Dad's lullaby
    b,B=bars(c,bpm);I={'piano':piano,'mbox':mbox}[v]
    for i,t in B:
        j=(i+start)%8;q=CH[THC[j]]
        for k,n in((0,q[0]),(1,q[2]),(2,q[1]+12),(3,q[2])):c.put((piano if v=='piano' else mbox)(n+12),t+k*b+hum(),.22 if v=='piano' else .17,-.3)
        for k,n,l in TH[j]:
            c.put(I(n),t+k*b+hum(),.44,.12)
            if strings>1:c.put(bow(n,l*b,.10,2600),t+k*b,.13,.2)
        if strings:
            for n in q:c.put(bow(n+12,3.95*b,.6,1500),t,.08,-.1)
            c.put(bass(q[0],1.6),t,.30)
def waltz(c,bpm=132,fast=0):  # the old tape: a music box in three
    b,B=bars(c,bpm,3);ch=('C','C','G','G','F','C','G','C');M=[[(0,79),(2,76)],[(0,84)],[(0,83),(2,79)],[(0,74)],[(0,81),(1,79),(2,77)],[(0,76)],[(0,74),(1,76),(2,71)],[(0,72)]]
    for i,t in B:
        q=CH[ch[i%8]];c.put(mbox(q[0]+12),t,.30,-.2)
        for k in(1,2):
            for n in q[1:]:c.put(mbox(n+24),t+k*b+hum(),.11,.2)
        for k,n in M[i%8]:c.put(mbox(n+(12 if fast else 0)),t+k*b,.40)
        if fast:
            for k in range(3):c.put(pizz(q[k]+12),t+k*b,.3,-.3)
def mist(c,ch=('Am','F','Dm','E'),pulse=0):  # tension: low held strings
    b=1.0
    for i in range(int(np.ceil(c.d/4))):
        q=CH[ch[i%len(ch)]];t=i*4
        for n in(q[0],q[2],q[0]+12):c.put(bow(n,4.2,1.1,900),t,.15,-.2+.2*(n%3))
        c.put(piano(q[2]+24),t+1,.16,.4);c.put(piano(q[1]+24),t+2.5,.12,.4)
        if pulse:
            for k in range(4):c.put(drum('tom'),t+k,.22)
def storm(c,bpm=138,ch=('Am','Am','F','E'),grow=1):  # short bows, low drums
    b,B=bars(c,bpm)
    for i,t in B:
        q=CH[ch[i%len(ch)]];u=.75+.35*min(1,t/max(8,c.d))*grow
        for k in range(8):c.put(bow(q[(0,2,1,2)[k%4]]+12,.20*b*2,.018,2200),t+k*b/2,(.26 if k%4==0 else .17)*u,-.3+.1*(k%3))
        for k in(0,1.5,2,3.5):c.put(drum('tom'),t+k*b,.36*u)
        c.put(bass(q[0],1.0),t,.42*u);c.put(bow(q[0]+24,3.9*b,.35,2000),t,.09*u,.25)
        if i%2:c.put(bow(q[2]+24,1.9*b,.2,2400),t+2*b,.10*u,.3)
def hero(c,bpm=132,ch=('F','G','Am','C','F','G','C','C')):  # no powers, only a winch
    b,B=bars(c,bpm)
    for i,t in B:
        q=CH[ch[i%len(ch)]];u=min(1.1,.7+.08*i)
        for k in range(8):c.put(bow(q[k%3]+12,.22*b*2,.018,2600),t+k*b/2,.17*u,-.3)
        for k in(0,1,2,3):c.put(drum('tom'),t+k*b,(.45 if k%2==0 else .28)*u)
        c.put(bass(q[0],1.2),t,.45*u)
        for k,n,l in TH[i%8]:c.put(bow(n-12+(5 if 0 else 0),l*b*.95,.05,3000),t+k*b,.24*u,.15)
def fly(c,bpm=88,full=1):  # above the clouds: the theme with room to move
    b,B=bars(c,bpm)
    for i,t in B:
        j=i%8;q=CH[THC[j]];a=[q[0]+12,q[2]+12,q[0]+24,q[1]+24,q[2]+24,q[1]+24,q[0]+24,q[2]+12]
        for k in range(8):c.put(pluck(a[k],1.6,2800,.994),t+k*b/2+hum(),.20,-.35+.1*k)
        for n in q:c.put(bow(n+12,4*b,.5,1700),t,.10*full,.1)
        c.put(bass(q[0],1.8),t,.38)
        for k,n,l in TH[j]:c.put(bow(n,l*b,.09,3000),t+k*b,.20*full,.15);c.put(mbox(n),t+k*b,.22,.2)
def uke(c,bpm=100,ch=('C','Am','F','G'),mel=0):  # the beach
    b,B=bars(c,bpm)
    for i,t in B:
        q=CH[ch[i%len(ch)]]
        for k,g in((0,.30),(1,.22),(1.5,.17),(2.5,.17),(3,.24)):
            for j,n in enumerate((q[0]+24,q[1]+12,q[2]+12,q[1]+24)):c.put(pluck(n,.9,3400,.985),t+k*b+.013*j,g*.8,-.15)
        c.put(bass(q[0],1.0),t,.34);c.put(bass(q[2],.8),t+2*b,.26)
        if mel:
            for k,n,l in TH[i%8]:c.put(whistl(n,l*b*.9),t+k*b,.13,.25)
def swell(c):  # everything he never said, rising
    q=(45,52,57,60,64,69,72,76)
    for i,n in enumerate(q):c.put(bow(n,max(.6,c.d-i*c.d/9),1.0,1400+220*i),i*c.d/9,.12+.012*i,-.4+.1*i)
    for k in range(int(c.d*3)):c.put(drum('tom'),k/3,.08+.35*k/(c.d*3))
G=globals()
# ---------- the episode on one clock
parts=[p for p in sorted(glob.glob(os.path.join(E,'[0-9]*'))) if os.path.isdir(p)];at={};V=[];T=0;amb=[]
for p in parts:
    J=json.load(open(p+'/timing.json'));k=os.path.basename(p)[:2];n=int(J['dur']*30)/30
    for a,s in json.load(open(p+'/shots.json')):at.setdefault((k,s),T+a)
    V+=[(T+v['s'],T+v['e']) for v in J['L'].values()]
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p+'/mix.wav','-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).T
    w=int(round((T+n)*SR))-int(round(T*SR));amb.append(np.pad(x[:,:w],((0,0),(0,max(0,w-x.shape[1])))));T+=n
film=np.concatenate(amb,1);N=film.shape[1];mu=np.zeros((2,N))
exec(compile(open(os.path.join(E,'shared','score.py'),encoding='utf8').read(),'score.py','exec'))  # gives CUES: (part, shot, mood or None, options)
cues=[]
for p,s,m,*o in CUES:
    if (p,s) not in at:sys.exit(f'score: no shot "{s}" in part {p}')
    o=dict(o[0]) if o else {};cues.append((at[p,s]+o.pop('dt',0),m,o,f'{p} {s}'))
if any(b[0]<=a[0] for a,b in zip(cues,cues[1:])):sys.exit('score: cues are out of order: '+', '.join(b[3] for a,b in zip(cues,cues[1:]) if b[0]<=a[0]))
ir=np.random.default_rng(5).normal(0,1,(2,int(1.5*SR)))*np.exp(-np.arange(int(1.5*SR))/SR*4.2);ir=np.array([lp(hp(q,250),3800) for q in ir]);ir/=np.sqrt((ir**2).sum(1,keepdims=True))
for i,(t,m,o,name) in enumerate(cues):
    if not m:continue
    end=cues[i+1][0] if i+1<len(cues) else T;cut=o.pop('cut',0);g=o.pop('g',0);d=end-t;c=Cue(d);G[m](c,**o);x=c.b
    x=x+.20*np.array([fftconvolve(q,r)[:x.shape[1]] for q,r in zip(x,ir)])
    f=.10 if cut else min(1.1,d*.3);k=int(d*SR);n=int(f*SR);tail=np.ones(x.shape[1]);tail[k-(0 if cut else n//2):]=0;j=k-(0 if cut else n//2);w=min(n,x.shape[1]-j);tail[j:j+w]=np.linspace(1,0,w)**1.5;x=x*tail
    a=min(int(.02*SR),x.shape[1]);x[:,:a]*=np.linspace(0,1,a)
    e=np.sqrt(np.convolve((x[:,:k]**2).mean(0)[::48],np.ones(400)/400,'same'));lev=e[e>e.max()*.2].mean() if e.max()>0 else 1
    x=x/lev*10**((-24.5+g)/20);x=np.tanh(x/.17)*.17;s=int(t*SR);w=min(x.shape[1],N-s);mu[:,s:s+w]+=x[:,:w]
# ---------- under the voices: down while somebody speaks, up in the gaps, and a small hole where words live
V.sort();J=[]
for a,b in V:
    if J and a-J[-1][1]<.45:J[-1][1]=max(b,J[-1][1])
    else:J.append([a,b])
q=np.zeros(N//480+1)
for a,b in J:q[int((a-.10)*100):int((b+.12)*100)]=1
z=0;g=np.zeros(len(q))
for i,v in enumerate(q):z+=(v-z)*(.16 if v>z else .035);g[i]=z
g=np.interp(np.arange(N),np.arange(len(g))*480,g)
mu=np.array([hp(x,70) for x in mu]);mid=np.array([sosfilt(butter(1,[1100,3400],'band',fs=SR,output='sos'),x) for x in mu]);mu=mu-.38*mid*g
DUCK=6.5;mu=mu*10**(-DUCK*g/20)
db=lambda x:20*np.log10(max(1e-9,np.sqrt((x**2).mean())))
sp=g>.9;print(f'voice {db(film[:,sp]):.1f} dB, music under it {db(mu[:,sp]):.1f} dB, music in the gaps {db(mu[:,(g<.2)&(abs(mu).max(0)>1e-4)]):.1f} dB, music on {100*(np.abs(mu).max(0)[::4800]>.002).mean():.0f}% of the film')
out=film+mu;w=os.path.join(E,'music-mix.wav');src=out.T.astype(np.float32).tobytes()
l=subprocess.run(['ffmpeg','-hide_banner','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','ebur128','-f','null','-'],input=src,capture_output=True).stderr.decode('utf8','ignore');I=float(re.findall(r'I: +(-?[0-9.]+)',l)[-1])
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af',f'volume={-14.4-I:.2f}dB,alimiter=limit=0.70:attack=4:release=60:level=disabled','-ar','48000',w],input=src,check=True)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-',os.path.join(E,'music-only.wav')],input=mu.T.astype(np.float32).tobytes(),check=True)
f=os.path.join(E,'EPISODE.mp4');tmp=os.path.join(E,'EPISODE-music.mp4');subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-i',w,'-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','256k','-movflags','+faststart',tmp],check=True);os.replace(tmp,f);print('music is on',os.path.basename(f))
