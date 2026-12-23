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
