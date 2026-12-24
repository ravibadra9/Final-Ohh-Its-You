def oldring(t0,t1,g=.17):
    t=t0
    while t<t1:put(fx,bell(1480,.30)+.7*bell(1865,.30),t,g*R.uniform(.85,1),.1);t+=.062
engine(sh('everything back'),sh('home again'),.04,.02);oldring(sh('take it please')-.05,sh('take it please')+.45,.08);plop(sh('supper')+.3,.12);chime(sh('supper')+.1,(67,72,76),.09,.07);plop(sh('the hat again')+.35,.12);chime(sh('the hat again')+.1,(72,79),.08,.07)
click(sh('a little longer')+.3,.10,900);put(fx,thump(.12,190),sh('thirty years')+(E_('thirty years')-sh('thirty years'))*.6,.16);cloth(sh('the house is quiet')+.4,.08)
for i in range(4):put(fx,bell(1900,.10),sh('one more beep')+.08+i*.21,.09)
for i in range(3):click(sh('the scissors')+.35+i*.45,.18,2200)
birds(sh('in the morning')+.1,.03);note(sh('still sunday')+.1,45,.12,2);crowdroar(sh('still sunday')+1.6,2.6,.10);chime(sh('still sunday')+1.7,(72,76,79,84),.10,.08)
