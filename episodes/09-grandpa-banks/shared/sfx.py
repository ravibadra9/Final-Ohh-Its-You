# Sounds that come back in every part of episode 01. Runs inside tools/mix.py before the part's own sound.py.
# The signature of the episode is one pencil stroke: scratch(t). Finn's pen only clicks.
def scratch(t,g=.30):under(t,g)
def step(t,g=.11,p=0):put(fx,thump(.13,165),t,g,p)
def steps(t,n,d=.36,g=.10,p=0,dp=0):
    for i in range(n):step(t+i*d,g,p+dp*i)
def click(t,g=.20,f=1500,p=0):put(fx,tock(f,.05,70),t,g,p)
def whoosh(t,d=.4,a=400,b=1500,g=.15,p=0):put(fx,sweep(d,a,b),t,g,p)
def cloth(t,g=.10,p=0):
    n=int(.22*SR);x=bp(R.uniform(-1,1,n),500,1800)*np.sin(np.linspace(0,np.pi,n))**2;put(fx,x/abs(x).max(),t,g,p)
def note(t,m,g=.11,d=1.4,p=0):put(mu,mar(M(m),d),t,g,p)
def clang(t,g=.20,f=620,p=0):put(fx,(bell(f,.5)+.7*bell(f*1.47,.5)),t,g,p)
def bang(t,g=.75):  # the rocket: the same bang on the tape and in the storm
    put(fx,thump(.55,105),t,g);put(fx,tock(240,.25,18),t,g*.6);whoosh(t+.03,.9,500,2600,g*.35)
def crowdroar(t,d=2.2,g=.13):
    n=int(d*SR);x=bp(R.uniform(-1,1,n),350,1700);u=np.linspace(0,1,n);x*=np.minimum(1,u*8)*(1-u)**1.1*(1+.25*np.sin(2*np.pi*5.5*u*d));put(fx,x/abs(x).max(),t,g)
def ringtone(t,n=2,g=.13,p=.2):
    for i in range(n):
        for j,m in enumerate((79,83,86,83)):put(fx,mar(M(m),.35),t+i*.95+j*.13,g,p)
def rainbed(t0,t1,g=.030):  # soft, only where rain is on screen
    n=int(max(.2,t1-t0)*SR);x=bp(R.uniform(-1,1,n),900,4200);put(fx,fade(x/abs(x).max(),.4,.4),t0,g)
def rumble(t,d=1.6,g=.20,p=0):  # thunder a phone can play
    n=int(d*SR);x=bp(R.uniform(-1,1,n),110,480);u=np.linspace(0,1,n);x*=np.minimum(1,u*14)*(1-u)**1.8;put(fx,x/abs(x).max(),t,g,p)
def creak(t,d=.8,g=.14,f=170):
    x=tt(d);y=bp(np.sign(np.sin(2*np.pi*(f+40*np.sin(2*np.pi*3*x))*x))*.5+nz(d)*.3,200,1200)*np.sin(np.pi*x/d)**.7;put(fx,y/abs(y).max(),t,g)
def heart(t,g=.22):put(fx,thump(.16,120),t,g);put(fx,thump(.14,105),t+.22,g*.7)
def ratchet(t0,t1,d=.10,g=.16):
    t=t0;i=0
    while t<t1:put(fx,tock(480+9*i,.05,85),t,g);t+=d;i+=1
def birds(t,g=.022,p=.6):
    for k in range(3):x=tt(.09);f=2500+R.uniform(-150,250);put(fx,np.sin(2*np.pi*(f*x+3500*x*x))*np.sin(np.linspace(0,np.pi,len(x))),t+k*.13,g,p)
def honk(t,g=.14,p=0):
    x=tt(.42);put(fx,fade(bp(np.sign(np.sin(2*np.pi*330*x))+np.sign(np.sin(2*np.pi*415*x)),250,2200),.02,.08)*.5,t,g,p)
def ref(t,g=.12):
    x=tt(.55);put(fx,fade(np.sin(2*np.pi*2350*x+6*np.sin(2*np.pi*28*x)),.02,.08),t,g)
# ---- episode 04
def pop(t,g=.16,f=520,p=0):
    x=tt(.09);put(fx,np.sin(2*np.pi*np.cumsum(f*(1+1.6*x/.09))/SR)*np.exp(-x*34),t,g,p)
def plop(t,g=.45):put(fx,thump(.26,190),t,g);n=int(.5*SR);x=bp(R.uniform(-1,1,n),300,2200)*np.exp(-np.arange(n)/SR*9);put(fx,x/abs(x).max(),t+.02,g*.55)
def squeak(t,g=.07,f=900,d=.18,p=0):
    x=tt(d);put(fx,fade(np.sin(2*np.pi*np.cumsum(f+260*np.sin(2*np.pi*x/d))/SR)*np.sin(np.pi*x/d),.01,.02),t,g,p)
def bark(t,g=.20,p=0):
    x=tt(.16);y=bp(np.sign(np.sin(2*np.pi*np.cumsum(330-700*x)/SR))*.6+nz(.16)*.5,260,1900)*np.sin(np.pi*x/.16)**.6;put(fx,y/abs(y).max(),t,g,p)
def crunch(t,g=.20):
    for i in range(6):put(fx,tock(700+R.uniform(-200,900),.03,120),t+i*.035+R.uniform(0,.012),g*(1-.1*i))
def screech(t,d=1.1,g=.16):
    x=tt(d);f=1150+140*np.sin(2*np.pi*7*x)-260*x/d;y=np.sin(2*np.pi*np.cumsum(f)/SR)+.6*np.sin(2*np.pi*np.cumsum(f*1.34)/SR);y=bp(y+.5*nz(d),700,3200)*np.minimum(1,x*18)*(1-x/d)**.6;put(fx,y/abs(y).max(),t,g)
def engine(t0,t1,g0=.02,g1=.14):
    d=max(.3,t1-t0);x=tt(d);y=bp(np.sign(np.sin(2*np.pi*78*x+2*np.sin(2*np.pi*13*x)))+.5*nz(d),110,700);u=x/d;put(fx,fade(y/abs(y).max(),.2,.12)*(g0+(g1-g0)*u**1.6),t0,1)
def water(t0,t1,g=.05):n=int(max(.2,t1-t0)*SR);x=bp(R.uniform(-1,1,n),700,3000);put(fx,fade(x/abs(x).max(),.08,.12),t0,g)
def buzz(t,n=2,g=.07,p=0):
    for i in range(n):x=tt(.24);put(fx,fade(bp(np.sign(np.sin(2*np.pi*165*x)),140,900),.01,.03),t+i*.42,g,p)
def shimmer(t,g=.09,up=1):
    for i,m in enumerate((79,84,88,91,96)[::up]):put(mu,mar(M(m),.9),t+i*.055,g,-.4+.2*i)
def clockstrike(t,g=.30):put(fx,bell(262,2.6),t,g);put(fx,bell(524,1.8),t,g*.5)
E_=lambda n:next((b for a,b in zip(sorted(SH.values()),sorted(SH.values())[1:]+[D]) if a==SH[n]))
# ---- episode 06. The signature: two soft plucks when a thought leaves your head. It is missing at the bus stop
def tick(t,g=.085,p=-.15):put(mu,mar(M(81),.45),t,g,p);put(mu,mar(M(88),.6),t+.10,g*.9,-p)
def thunk(t,g=.34):put(fx,thump(.20,150),t,g);put(fx,tock(260,.12,34),t,g*.45)
def phonebuzz(t,g=.08):buzz(t,2,g)
# ---- episode 07
def moo(t,g=.3,p=0):
    d=1.15;x=tt(d);f=150+38*np.sin(np.pi*np.minimum(1,x/.75))-26*np.maximum(0,x-.75);y=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))+.5*np.sin(2*np.pi*np.cumsum(f*2)/SR);y=bp(y,200,520)+.6*bp(y,620,1100);y*=np.minimum(1,x*9)*np.minimum(1,(d-x)*5);put(fx,y/abs(y).max(),t,g,p)
def baa(t,g=.2,p=0):
    d=.62;x=tt(d);f=430+22*np.sign(np.sin(2*np.pi*8.5*x));y=bp(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)),600,2400)*(.65+.35*np.sin(2*np.pi*8.5*x))*np.minimum(1,x*20)*np.minimum(1,(d-x)*7);put(fx,y/abs(y).max(),t,g,p)
def snore(t,g=.1):
    d=1.0;x=tt(d);y=bp(nz(d),160,900)*(.5+.5*np.sign(np.sin(2*np.pi*26*x)))*np.sin(np.pi*x/d)**1.5;put(fx,y/abs(y).max(),t,g)
def chimebell(t,g=.24):put(fx,bell(784,1.3),t,g);put(fx,bell(622,1.6),t+.34,g)
def trumpet(t,g=.2):
    d=.95;x=tt(d);f=430+330*np.minimum(1,x*4)-120*np.maximum(0,x-.55)+16*np.sin(2*np.pi*17*x);y=bp(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))+.3*nz(d),420,3000)*np.minimum(1,x*14)*np.minimum(1,(d-x)*6);put(fx,y/abs(y).max(),t,g)
# ---- episode 08. T('line',.5) is the middle of that line, like in shots.js
import json as _j
_L=_j.load(open(PART+'/timing.json'))['L']
def T(k,f=0):return _L[k]['s']+(_L[k]['e']-_L[k]['s'])*f
def till(t,g=.17,up=0):  # the signature of this film: a coin
    for j,m in enumerate((88+up*2,95+up*2)):put(fx,mar(M(m),.55),t+j*.075,g,.15)
    put(fx,bell(2300,.18),t+.075,g*.35)
def rustle(t,g=.11):
    for i in range(5):cloth(t+i*.13,g*(1-.12*i))
def vacu(t0,t1,g=.10):
    d=max(.3,t1-t0);x=tt(d);f=240+170*np.minimum(1,x*2.2);y=bp(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*.5+nz(d),220,2600);put(fx,fade(y/abs(y).max(),.10,.25),t0,g)
def sea(t0,t1,g=.03):
    d=max(1,t1-t0);x=tt(d);y=bp(nz(d),180,1500)*(.45+.55*np.sin(np.pi*x/5.2)**2);put(fx,fade(y/abs(y).max(),1.0,1.2),t0,g)
def gulls(t,g=.06):
    for i in range(3):
        d=.30;x=tt(d);f=1250-420*x/d+60*np.sin(2*np.pi*22*x);y=bp(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)),700,3000)*np.sin(np.pi*x/d);put(fx,y/abs(y).max(),t+i*.36,g,.4)
def hum(t,g=.10):  # Mom's tune, wordless, far away
    for i,(m,d) in enumerate(((67,.5),(72,.7),(71,.35),(69,.35),(67,.9))):
        x=tt(d);f=M(m)*(1+.008*np.sin(2*np.pi*5.5*x));y=(np.sin(2*np.pi*np.cumsum(f)/SR)+.35*np.sin(4*np.pi*np.cumsum(f)/SR)+.12*np.sin(6*np.pi*np.cumsum(f)/SR))*np.minimum(1,x*9)*np.minimum(1,(d-x)*9);put(fx,y,t+(0,.52,1.25,1.62,1.99)[i],g)
# ---- episode 09
def alarm(t,d,g=.05):  # soft two tone bell, far away
    for i in range(int(d/.34)):put(fx,bell(1250 if i%2 else 940,.16),t+i*.34,g)
def siren(t,d,g=.06):
    x=tt(max(.4,d));f=720+260*np.sin(2*np.pi*x/1.5);y=np.sin(2*np.pi*np.cumsum(f)/SR)+.25*np.sin(4*np.pi*np.cumsum(f)/SR);put(fx,fade(y,.15,.5),t,g*.7)
def dingdong(t,g=.12):put(fx,mar(M(76),1.0),t,g);put(fx,mar(M(72),1.2),t+.38,g)
def whistle(t,d,g=.05):
    n=max(1,int(d/.45))
    for i in range(n):
        x=tt(.30);f=2350+90*np.sin(2*np.pi*26*x);put(fx,fade(np.sin(2*np.pi*np.cumsum(f)/SR),.02,.05),t+i*.45,g*.7)
def strum(t,d,g=.10):  # a brave, wrong chord
    for i in range(max(1,int(d/.42))):
        for j,m in enumerate(((52,57,61,64),(50,57,60,66),(52,56,62,64))[i%3]):put(fx,mar(M(m),.7),t+i*.42+j*.018,g*.6)
