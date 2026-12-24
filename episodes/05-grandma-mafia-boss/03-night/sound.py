cloth(sh('no more jokes')+.1,.12);put(fx,bell(2100,.25),sh('almost an hour')+.35,.07);put(fx,bell(2100,.25),sh('a bit of salt')+.1,.07)
a=sh('the truck');n_=int(1.5*SR);x_=bp(R.uniform(-1,1,n_),700,4200)*np.sin(np.linspace(0,np.pi,n_))**.7;put(fx,x_/abs(x_).max(),a+.05,.17);put(fx,thump(.3,140),a+.1,.22);note(sh('a bit')+.02,64,.10)
cloth(sh('good night boss')+.05,.10)
for i in range(4):put(fx,bell(1900,.10),sh('the beep')+.08+i*.21,.10)
click(sh('you heard the boss')+.02,.14,700)
a=sh('forty lights')
for i in range(10):click(a+.05+i*.035,.10,900+60*i,-.6+.13*i)
engine(a+.35,sh('back to your school')-.05,.05,.16);creak(sh('back to your school')+.10,.6,.09,120);cloth(sh('put it back')+.05,.12)
def oldring(t0,t1,g=.17):
    t=t0
    while t<t1:put(fx,bell(1480,.30)+.7*bell(1865,.30),t,g*R.uniform(.85,1),.1);t+=.062
b=sh('before anybody can move');oldring(b+.75,b+1.35,.07);oldring(sh('the red phone')+.05,sh('the red phone')+.60,.13);click(sh('it isnt walter')+.05,.16,700)
note(sh('the man in white')+.02,41+12,.14,2.4);heart(sh('a child')+.4,.18);heart(sh('a child')+1.3,.20);click(L['v2']['e']+.12,.22,520);note(sh('oops')+.45,45,.16,2.4)
