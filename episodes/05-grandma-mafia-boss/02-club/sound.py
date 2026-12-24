click(sh('you try it again')+.95,.14,700);note(sh('all of them')+.45,76,.09)
put(fx,thump(.18,150),sh('a mistake')+.02,.30);put(fx,thump(.12,190),sh('212 pizzas')+.05,.16);note(sh('and the oven')+.05,50,.13,1.4);creak(sh('and luigi')+.05,.35,.07,260)
crowd_=lambda t,n=12,d=.7,g=.07:[step(t+d*i/n+R.uniform(0,.03),g*R.uniform(.7,1),R.uniform(-.7,.7)) for i in range(n)]
crowd_(sh('behind luigi')+.1,16,1.0);note(sh('behind luigi')+.7,45,.15,1.8);cloth(sh('the thursday book club')+1.6,.12)
engine(sh('thats doris'),sh('how to stop')+1.0,.06,.12);clang(E_('how to stop')-.45,.22,420);put(fx,thump(.3,130),E_('how to stop')-.45,.30);for_=[put(fx,tock(500+90*i,.06,60),E_('how to stop')-.30+i*.07,.12) for i in range(4)]
creak(sh('another photo')+.45,.8,.13,210);note(sh('your sweet grandma')+.02,45,.17,2);rumble(sh('with a lion')+.25,1.1,.18)
put(fx,thump(.12,190),sh('now its you')+(E_('now its you')-sh('now its you'))*.38,.20);note(sh('whos that')+.10,57,.11,1.5);cloth(sh('theyre with me')+.02,.16)
note(sh('silence')+.05,40+12,.10,1.2);click(L['y4']['e']+.42,.28,520);chime(L['y4']['e']+.48,(76,81,88),.07,.11);chime(sh('welcome to the family')+.25,(72,76,79),.09,.07)
