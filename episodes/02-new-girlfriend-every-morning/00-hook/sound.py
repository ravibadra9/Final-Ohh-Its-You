# The doorbell is this episode's sound mark. One clear sound per action, silence around the jokes.
def ring(t0,t1,g=.20,muffle=0):
    # electric bell: a hammer on brass about ten times a second
    t=t0;lp_=butter(2,1500,'low',fs=SR,output='sos')
    while t<t1:
        x=bell(1180,.55)+.6*bell(1555,.55)
        if muffle:x=sosfilt(lp_,x)
        put(fx,x,t,g*R.uniform(.85,1),.05);t+=.101
s1=sh('he shuffles');ring(.02,s1,.21);ring(s1,L['1']['s']-.05,.12,1)
def step(t,g=.12,p=0):put(fx,thump(.13,165),t,g,p)
for i in range(4):
    if s1+.25+i*.42<sh('door opens')-.05:step(s1+.25+i*.42,.07,.3)
d=sh('door opens');put(fx,tock(340,.12),d+.10,.30);put(fx,sweep(.45,300,1100),d+.12,.12);chime(d+.30,(69,76,81),.07,.08)
k=sh('kiss');n=sh('walks in');x=tt(.11);kiss=np.sin(2*np.pi*(700*x+7000*x*x))*np.exp(-x*34)*np.clip(x*300,0,1);put(fx,kiss,k+(n-k)*.50,.34,-.1)
for i in range(4):step(n+.12+i*.38,.13,-.1-.12*i)
c_=sh('knows the cups');q=sh('fridge photo');put(fx,tock(300,.1),c_+(q-c_)*.14,.18,-.4);put(fx,bell(2100,.3),c_+(q-c_)*.60,.10,-.4);put(fx,tock(900,.08),c_+(q-c_)*.60,.16,-.4)
for a,b in(('fridge photo',79),('mountain photo',76)):put(mu,mar(M(b),1.0),sh(a)+.05,.10)
put(mu,mar(M(64),1.2),F('3e',1)+.10,.11)
p=sh('phone buzzes');pe=sh('mom on the phone')
for a in(0,.36):
    x=tt(.24);put(fx,bp(np.sign(np.sin(2*np.pi*172*x)),150,900)*np.minimum(1,x*60)*np.minimum(1,(.24-x)*60),p+.05+a,.12,.2)
put(fx,tock(620,.07),pe-.05,.16)
g=sh('glasses up');e=sh('listening');put(fx,tock(1250,.05),g+(e-g)*.62,.14)
# seven car doors, each a little lower
a=F('4b',.30);b=F('4b',.96)
for i in range(7):put(fx,thump(.26,150-7*i),a+(b-a)*i/6.4,.34,-.6+.2*i);put(fx,tock(230-8*i,.10,40),a+(b-a)*i/6.4,.20,-.6+.2*i)
q=sh('last door');put(fx,tock(520,.07,60),q+.30,.16);put(fx,tock(500,.07,60),q+.78,.16)
t=sh('testing windows');u=sh('why')
for i in range(3):step(t+.08+i*.28,.11,.1+.15*i)
for i in range(3):put(fx,tock(1500,.05,70),t+(u-t)*.60+i*.15,.13,.5)
r=sh("my father's here");put(fx,tock(1250,.05),r+(sh('don carmine')-r)*.90,.15)
# Don Carmine: three low notes, then his tiny cup
z=sh('don carmine')
for i,m in enumerate((45,52,51)):put(mu,mar(M(m),1.6),z+.05+i*.42,.20,-.2+.2*i)
v=sh('tiny cup');w=sh('six moustaches');x=tt(.30);put(fx,bp(R.uniform(-1,1,len(x)),900,2600)*np.sin(np.pi*x/.30)**2*(1+.5*np.sin(2*np.pi*31*x)),v+(w-v)*.45,.13)
y=sh('all called tony')
i=0;t=w+.05
while t<y-.05:step(t,.12+.012*i,.35*np.sin(i));t+=.19;i+=1
fy=sh('five years')
for i in range(6):put(fx,tock(M(52+2*i),.16,24),y+(fy-y)*i/7.4+.05,.24,(-.2,.2)[i%2])
m_=sh('nine minutes')
for i in range(5):put(fx,tock(1050 if i%2 else 860,.06,80),m_+.25+i*.5,.15,.1)
put(mu,mar(M(57),1.6),F('5c',1)+.15,.13);put(mu,mar(M(56),1.8),F('5c',1)+.45,.13)
