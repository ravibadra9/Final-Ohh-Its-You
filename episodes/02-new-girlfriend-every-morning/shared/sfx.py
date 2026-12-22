# Sounds that come back in every part of episode 02. Runs inside tools/mix.py before the part's own sound.py.
_lp=butter(2,1500,'low',fs=SR,output='sos')
def ring(t0,t1,g=.17,muffle=0):
    t=t0
    while t<t1:
        x=bell(1180,.55)+.6*bell(1555,.55)
        if muffle:x=sosfilt(_lp,x)
        put(fx,x,t,g*R.uniform(.85,1),.05);t+=.101
def ding(t,g=.15,f=1180,p=0):put(fx,bell(f,1.6)+.45*bell(f*1.318,1.6),t,g,p)          # one soft tap of the same bell
def step(t,g=.11,p=0):put(fx,thump(.13,165),t,g,p)
def steps(t,n,d=.36,g=.10,p=0,dp=0):
    for i in range(n):step(t+i*d,g,p+dp*i)
def hoof(t,g=.18,p=0):put(fx,tock(520,.09,50),t,g,p);put(fx,tock(330,.10,42),t+.09,g*.8,p)
def dooropen(t,g=.24,p=0):put(fx,tock(340,.12),t,g,p)
def doorshut(t,g=.30,p=0):put(fx,thump(.24,150),t,g,p);put(fx,tock(240,.10,40),t,g*.6,p)
def chain(t,g=.09,p=-.3):
    for i in range(4):put(fx,tock(1700+190*(i%3),.05,75),t+i*.055,g*(1-.12*i),p)
def click(t,g=.20,f=1500,p=0):put(fx,tock(f,.05,70),t,g,p)
def cup(t,g=.12,p=0):put(fx,bell(2100,.3),t,g*.6,p);put(fx,tock(900,.08),t,g,p)
def whoosh(t,d=.4,a=400,b=1500,g=.15,p=0):put(fx,sweep(d,a,b),t,g,p)
def cloth(t,g=.10,p=0):
    n=int(.22*SR);x=bp(R.uniform(-1,1,n),500,1800)*np.sin(np.linspace(0,np.pi,n))**2;put(fx,x/abs(x).max(),t,g,p)
def note(t,m,g=.11,d=1.4,p=0):put(mu,mar(M(m),d),t,g,p)
def clang(t,g=.20,f=620,p=0):put(fx,(bell(f,.5)+.7*bell(f*1.47,.5)),t,g,p)
def strike(t,g=.22):put(fx,bell(392,2.4)+.4*bell(196*1.5,2.4),t,g,-.3)                      # the clock tower
def neigh(t,g=.14,p=0):
    x=tt(.75);f=620+260*np.sin(np.pi*x/.75)+55*np.sin(2*np.pi*13*x);put(fx,fade(bp(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)),400,2200)*np.exp(-x*1.6),.03,.2),t,g,p)
def hum(t0,t1,f=150,g=.05,wob=5):
    x=tt(max(.1,t1-t0));y=np.sin(2*np.pi*f*x+1.2*np.sin(2*np.pi*wob*x))+.4*np.sin(4*np.pi*f*x);put(fx,fade(y,.15,.25),t0,g)
def crowd(t,n=8,d=.5,g=.07):
    for i in range(n):step(t+d*i/n+R.uniform(0,.04),g*R.uniform(.7,1),R.uniform(-.7,.7))
