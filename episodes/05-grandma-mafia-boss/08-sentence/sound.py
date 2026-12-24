def oldring(t0,t1,g=.17):
    t=t0
    while t<t1:put(fx,bell(1480,.30)+.7*bell(1865,.30),t,g*R.uniform(.85,1),.1);t+=.062
a=sh('the red phone rings');b=E_('the red phone rings');oldring(a+(b-a)*.38,a+(b-a)*.38+.7,.13);click(sh('you pick it up')+(E_('you pick it up')-sh('you pick it up'))*.5,.14,700)
put(fx,thump(.16,170),sh('you hang up')+.25,.30);click(sh('you hang up')+.27,.20,900);note(sh('the sentence')+.05,45,.10,2.4);note(sh('nobody is forty people')+1.1,40+12,.16,2.6)
for i in range(4):put(fx,bell(1900,.10),sh('the beep again')+.08+i*.21,.08)
cloth(sh('he takes them off')+.75,.12);click(sh('he picks up')+(E_('he picks up')-sh('he picks up'))*.5,.12,700);note(sh('on the ship')+.05,45,.14,3)
