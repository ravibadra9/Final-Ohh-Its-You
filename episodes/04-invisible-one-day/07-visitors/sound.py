rainbed(0,sh('the door is open'),.034);rumble(.2,1.6,.10);creak(sh('the door is open')+.1,.8,.14,150);click(sh('its chloe')+.05,.12,900);squeak(sh('in his socks')+.2,.05,640,.2);put(fx,bell(1976,.6),sh('the watch')+.1,.06)
d=sh('the door closes');creak(d+.05,E_('the door closes')-d-.15,.16,130);put(fx,thump(.28,130),E_('the door closes')-.08,.5)
water(sh('the tap')+.15,sh('it followed us'),.05);c=sh('the cupboards');w=E_('the cupboards')-c
for i in range(4):put(fx,tock(360+50*i,.10,34),c+(.10+.13*i)*w,.30,-.4+.25*i);creak(c+(.09+.13*i)*w,.18,.06,240)
whoosh(sh('the lamp flies')+.05,.7,400,1300,.12);whoosh(sh('a slipper')+.02,E_('a slipper')-sh('a slipper'),500,2000,.20);h=sh('right on the head');put(fx,thump(.2,190),h,.6);put(fx,tock(480,.10,30),h,.4)
for i in range(4):put(fx,bell(1568+220*(i%2),.3),h+.15+i*.14,.05)
note(sh('that wasnt me')+.3,46,.15,2.4);put(fx,thump(.16,180),sh('the milk')+.1,.22);p=sh('pours itself a glass');water(p+.15,p+.8*(E_('pours itself a glass')-p),.05);r=sh('run');steps(r+.1,10,.10,.14);whoosh(r+.1,.6,500,1900,.16);put(fx,thump(.3,120),sh('gone')+.02,.35)
creak(sh('the chair rocks')+.15,.8,.15,115);creak(sh('the chair rocks')+.95,.8,.13,105);creak(sh('old building again')+.1,1.0,.09,100)
