steps(sh('you run')+.05,9,.17,.12);note(sh('chloe and leo')+.1,52,.13,2.4);note(sh('you heard that')+.03,48,.13,2)
click(sh('calling')+.02,.16,1500);ringtone(sh('hers rings')-.05,1,.12,-.4);pop(sh('who')+.02,.07,300);pop(sh('leo')+.05,.10,460);pop(sh('the chin')+.05,.14,360)
whoosh(sh('the bottle goes up')+.1,.4,300,1000,.12)
for a,b in(('it writes','their faces'),('their faces','were done')):
    t=sh(a)+.05
    while t<sh(b)-.12:squeak(t,.045,420+R.uniform(-60,80),.12);t+=.19
t=sh('were done')+.02
for i in range(4):squeak(t+i*.18,.045,430,.12)
put(fx,thump(.3,130),sh('were done')+.95,.3);z=sh('leo runs');put(fx,thump(.22,170),z+.08,.3);put(fx,tock(420,.14,26),z+.32,.34);steps(z+.1,9,.12,.13);whoosh(z+.1,.6,500,1900,.16)
put(fx,thump(.16,210),sh('his shoes stay')+.03,.22);put(fx,thump(.16,190),sh('his shoes stay')+.16,.18)
b=sh('tell me');w=E_('tell me')-b
for i in range(3):pop(b+(.12+.14*i)*w,.14,420+90*i)
note(sh('you won')+.4,52,.12,2.6)
