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
# One slow piece for the whole film. Every mood plays on the same beat and over the same eight chords, so any two of them can overlap without a clash.
_c=open(os.path.join(E,'shared','score.py'),encoding='utf8').read();_o=lambda k,d:float(m.group(1)) if (m:=re.search(rf'^{k}\s*=\s*(-?[0-9.]+)',_c,re.M)) else d  # an episode may set its own TEMPO and VOLUME
BEAT=60/_o('TEMPO',108);BAR=4*BEAT
CH=dict(C=(48,52,55),Am=(45,48,52),F=(41,45,48),G=(43,47,50))
BRIGHT=['C','Am','F','G','C','Am','F','C'];DARK=['Am','Am','F','G','Am','Am','F','Am']
# Dad's theme, a lullaby
TH=[[(0,76,1),(1,79,1),(2,81,1.5),(3.5,79,.5)],[(0,76,1),(1,74,1),(2,72,2)],[(0,77,1),(1,81,1),(2,79,1.5),(3.5,77,.5)],[(0,74,1),(1,76,.5),(1.5,74,2.5)],
    [(0,76,1),(1,79,1),(2,84,1.5),(3.5,83,.5)],[(0,81,1),(1,79,1),(2,76,2)],[(0,77,1),(1,76,1),(2,74,2)],[(0,72,4)]]
class Cue:  # t is film time, a section only keeps its own window
    def __init__(s,a,b):s.a=a;s.d=b-a;s.b=np.zeros((2,int((s.d+4)*SR)))
    def put(s,x,t,g=1,p=0):
        i=int((t-s.a)*SR)
        if t-s.a>=s.d:return
        if i<0:x=x[-i:];i=0
        n=min(len(x),s.b.shape[1]-i)
        if n>0:s.b[0,i:i+n]+=x[:n]*g*np.cos((p+1)*np.pi/4)*1.3;s.b[1,i:i+n]+=x[:n]*g*np.sin((p+1)*np.pi/4)*1.3
def bars(c):return [(i,i*BAR) for i in range(max(0,int((c.a-4)/BAR)),int((c.a+c.d)/BAR)+1)]
hum=lambda:float(R.normal(0,.005))
def bed(c,q,t,g=.07,cut=1300):  # the soft strings that never stop: they glue the moods together
    for k,n in enumerate(q):c.put(bow(n+12,BAR+.5,1.1,cut),t-.35,g,-.3+.3*k)
def fun(c):  # easy and smiling: soft guitar, a few marimba notes, a light shaker
    M={0:[(1,76),(2.5,79)],1:[(1,76)],2:[(1,77),(2.5,81)],3:[(1.5,74)],4:[(1,79),(2.5,84)],5:[(1.5,79)],6:[(1,77),(2.5,76)],7:[(1,72)]}
    for i,t in bars(c):
        j=i%8;q=CH[BRIGHT[j]];bed(c,q,t,.05);a=(q[0]+12,q[2]+12,q[1]+24,q[2]+12,q[0]+24,q[2]+12,q[1]+24,q[2]+12)
        for k in range(8):c.put(pluck(a[k],1.5,2400,.992),t+k*BEAT/2+hum(),.24 if k%2==0 else .17,-.3+.05*k)
        c.put(bass(q[0],1.5),t,.40);c.put(bass(q[2],1.2),t+2*BEAT,.26)
        v=(i//8)%3  # three turns of eight bars, so three minutes do not sound like one loop
        for k in range(4):c.put(drum('shk'),t+(k+.5)*BEAT,.05 if v!=1 else .025,.4)
        for k,n in M[j]:c.put(mar(n),t+k*BEAT+hum(),(.26,.0,.14)[v],.3)
        for k,n,l in TH[j]:c.put(mbox(n),t+k*BEAT+hum(),(.0,.0,.17)[v],.2)
        if v==1 and j%2:c.put(piano(q[1]+24),t+2*BEAT,.16,.2)
def warm(c,full=0):  # Dad's lullaby on the piano
    for i,t in bars(c):
        j=i%8;q=CH[BRIGHT[j]];bed(c,q,t,.085+.03*full,1500);c.put(bass(q[0],2.0),t,.22+.08*full)
        for k,n in((0,q[0]+12),(1,q[2]+12),(2,q[1]+24),(3,q[2]+12)):c.put(piano(n),t+k*BEAT+hum(),.19,-.25)
        for k,n,l in TH[j]:
            c.put(piano(n),t+k*BEAT+hum(),.36,.12)
            if full:c.put(bow(n,l*BEAT+.15,.14,2300),t+k*BEAT,.10,.2)
def bounce(c):  # light feet: high pizzicato and little bells on the off-beat, almost no bass, no string bed, so the voice owns the middle
    M={0:[(0,79),(1.5,83),(3,86)],1:[(.5,88),(2,83)],2:[(0,81),(1.5,84),(3,88)],3:[(.5,86),(2.5,83)],4:[(0,79),(1,83),(2,86),(3.5,91)],5:[(1,88),(2.5,84)],6:[(0,81),(1.5,86),(3,84)],7:[(0,84),(2,79)]}
    for i,t in bars(c):
        j=i%8;q=CH[BRIGHT[j]];v=(i//8)%3
        for k in range(4):
            c.put(pizz(q[0]+12 if k%2==0 else q[2]+12),t+k*BEAT+hum(),.30,-.2);c.put(pizz(q[1]+24),t+(k+.5)*BEAT+hum(),.24,.2);c.put(pizz(q[2]+24),t+(k+.5)*BEAT+hum(),.16,.3)
            c.put(drum('shk'),t+(k+.5)*BEAT,.035,.4)
        c.put(bass(q[0],.8),t,.20)
        for k,n in M[j]:c.put((mbox if v!=1 else mar)(n),t+k*BEAT+hum(),.20,.25)
def hush(c):  # one held note, a slow heartbeat, and a bell far away: for the moment the joke stops
    for i,t in bars(c):
        j=i%8;q=CH[DARK[j]];c.put(bow(q[0]+12,BAR+.5,1.1,800),t-.35,.12);c.put(bow(q[2]+12,BAR+.5,1.1,900),t-.35,.08,.2)
        for k in(0,2):c.put(pizz(q[0]),t+k*BEAT+hum(),.26,-.1)
        if j%2==0:c.put(mbox(q[1]+36),t+2.5*BEAT,.13,.4)
def suspense(c):  # low strings, a quiet pulse, one piano note hanging in the air
    for i,t in bars(c):
        j=i%8;q=CH[DARK[j]];bed(c,q,t,.10,950);c.put(bow(q[0],BAR+.5,1.1,700),t-.35,.12)
        for k in range(4):c.put(pizz(q[0]+12 if k%2==0 else q[2]+12),t+k*BEAT+hum(),.25,-.15)
        for k,n in(((1.5,q[2]+24),) if j%2==0 else ((2.5,q[1]+24),)):c.put(piano(n),t+k*BEAT,.20,.35)
def tension(c):  # the bridge: the same pulse, now with bows and soft drums. it grows, it does not jump
    for i,t in bars(c):
        j=i%8;q=CH[DARK[j]];bed(c,q,t,.11,1500);c.put(bass(q[0],1.6),t,.40);c.put(bass(q[0],1.0),t+2*BEAT,.28)
        for k in range(8):c.put(bow(q[(0,2,1,2)[k%4]]+12,.42,.05,1700),t+k*BEAT/2,.15 if k%4==0 else .10,-.25+.07*k)
        for k,g in((0,.26),(1.5,.13),(2,.22),(3,.13)):c.put(drum('tom'),t+k*BEAT,g)
        if j%2==0:c.put(bow(q[2]+24,BAR,.9,1800),t,.07,.3)
def soar(c):  # above the clouds: the lullaby with its wings out
    for i,t in bars(c):
        j=i%8;q=CH[BRIGHT[j]];bed(c,q,t,.12,1900);c.put(bass(q[0],2.0),t,.36);a=(q[0]+12,q[2]+12,q[0]+24,q[1]+24,q[2]+24,q[1]+24,q[0]+24,q[2]+12)
        for k in range(8):c.put(pluck(a[k],1.6,2600,.994),t+k*BEAT/2+hum(),.18,-.35+.1*k)
        for k,n,l in TH[j]:c.put(bow(n,l*BEAT+.15,.12,2600),t+k*BEAT,.17,.15);c.put(piano(n),t+k*BEAT,.20,.1)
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
exec(compile(open(os.path.join(E,'shared','score.py'),encoding='utf8').read(),'score.py','exec'))  # gives CUES: (part, shot, mood, options) and DIPS: (from shot), (to shot), dB
cues=[]
for p,k,m,*o in CUES:
    if (p,k) not in at:sys.exit(f'score: no shot "{k}" in part {p}')
    cues.append((at[p,k],m,dict(o[0]) if o else {},f'{p} {k}'))
short=[b[3] for a,b in zip(cues,cues[1:]) if b[0]-a[0]<15]
if short:sys.exit('score: a mood needs at least 15 s before the next one: '+', '.join(short))
ir=np.random.default_rng(5).normal(0,1,(2,int(1.8*SR)))*np.exp(-np.arange(int(1.8*SR))/SR*3.4);ir=np.array([lp(hp(q,250),3400) for q in ir]);ir/=np.sqrt((ir**2).sum(1,keepdims=True))
LEVEL=_o('VOLUME',-31.5)  # default LOCKED by the user on 23 Dec 2026, together with the slow single flow: do not raise it, do not go back to jumpy moods
XF=6.0  # seconds in which the old mood leaves while the new one arrives
for i,(t,m,o,name) in enumerate(cues):
    first,last=i==0,i==len(cues)-1;a=0 if first else t-XF/2;b=T if last else cues[i+1][0]+XF/2;g=o.pop('g',0);c=Cue(a,b);G[m](c,**o);x=c.b;k=int((b-a)*SR)
    x=(x+.26*np.array([fftconvolve(q,r)[:x.shape[1]] for q,r in zip(x,ir)]))[:,:k]
    e=np.sqrt(np.convolve((x**2).mean(0)[::48],np.ones(3000)/3000,'same'));x=x/np.median(e)*10**((LEVEL+g)/20);x=np.tanh(x/.17)*.17
    f=np.ones(k);n=int((1.0 if first else XF)*SR);f[:n]*=np.sin(np.linspace(0,np.pi/2,n));n=int((3.0 if last else XF)*SR);f[-n:]*=np.cos(np.linspace(0,np.pi/2,n))
    s_=int(a*SR);w=min(k,N-s_);mu[:,s_:s_+w]+=(x*f)[:,:w]
# a few big moments breathe out: the music sinks and comes back, it never stops
dip=np.zeros(N//480+1);tc=np.arange(len(dip))/100
for (p,k),(q,l),depth in DIPS:
    a,b=at[p,k],at[q,l];dip=np.maximum(dip,depth*np.clip((tc-a+1.2)/1.2,0,1)*np.clip((b+2.0-tc)/2.0,0,1))
# ---------- under the voices: down while somebody speaks, up in the gaps, and a small hole where words live
V.sort();J=[]
for a,b in V:
    if J and a-J[-1][1]<1.6:J[-1][1]=max(b,J[-1][1])
    else:J.append([a,b])
q=np.zeros(N//480+1)
for a,b in J:q[max(0,int((a-.35)*100)):int((b+.25)*100)]=1
z=0;g=np.zeros(len(q))
for i,v in enumerate(q):z+=(v-z)*(.045 if v>z else .012);g[i]=z
g=np.interp(np.arange(N),np.arange(len(g))*480,g)
mu=np.array([hp(x,70) for x in mu]);mid=np.array([sosfilt(butter(1,[1100,3400],'band',fs=SR,output='sos'),x) for x in mu]);mu=mu-.38*mid*g
DUCK=5.0;dip=np.convolve(np.pad(dip,50,'edge'),np.hanning(101)/np.hanning(101).sum(),'valid')[:len(dip)];mu=mu*10**(-(DUCK*g+np.interp(np.arange(N),np.arange(len(dip))*480,dip))/20)
db=lambda x:20*np.log10(max(1e-9,np.sqrt((x**2).mean())))
sp=g>.9;print(f'voice {db(film[:,sp]):.1f} dB, music under it {db(mu[:,sp]):.1f} dB, music in the gaps {db(mu[:,(g<.2)&(abs(mu).max(0)>1e-4)]):.1f} dB, music on {100*(np.abs(mu).max(0)[::4800]>.002).mean():.0f}% of the film')
out=film+mu;w=os.path.join(E,'music-mix.wav');src=out.T.astype(np.float32).tobytes()
l=subprocess.run(['ffmpeg','-hide_banner','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','ebur128','-f','null','-'],input=src,capture_output=True).stderr.decode('utf8','ignore');I=float(re.findall(r'I: +(-?[0-9.]+)',l)[-1])
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af',f'volume={-14.4-I:.2f}dB,alimiter=limit=0.70:attack=4:release=60:level=disabled','-ar','48000',w],input=src,check=True)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-',os.path.join(E,'music-only.wav')],input=mu.T.astype(np.float32).tobytes(),check=True)
f=os.path.join(E,'EPISODE.mp4');tmp=os.path.join(E,'EPISODE-music.mp4');subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-i',w,'-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','256k','-movflags','+faststart',tmp],check=True);os.replace(tmp,f);print('music is on',os.path.basename(f))
