crowdroar(.05,2.4,.07);ref(sh('ninetieth minute')+.05,.05);whoosh(sh('the ball drops')+.1,.5,1400,500,.10)
steps(sh('thirty metres out')+.05,5,.21,.11);h=sh('you hit it')+.09;put(fx,thump(.30,125),h,.75);put(fx,tock(300,.14,28),h,.4);whoosh(h+.05,.6,600,2200,.20)
whoosh(sh('over the wall')+.05,.5,1800,700,.14);n=sh('under the bar')+.34;put(fx,bp(nz(.35),700,3000)*np.exp(-tt(.35)*12),n,.35);crowdroar(n+.05,2.4,.12)
crowdroar(sh('the whole stand'),3.2,.13);crowdroar(sh('machine'),1.6,.07)
note(sh('both hands')+.1,57,.10,2);put(fx,thump(.12,190),sh('both hands')+.05,.18)
u=sh('up to his teeth');d=sh('a very normal goal');x=tt(d-u);put(fx,fade(np.sin(2*np.pi*np.cumsum(190+260*(x/x[-1])**2)/SR),.1,.03)*.6,u,.05);put(fx,boing(.35),d+.02,.10)
note(sh('remember that')+.2,64,.09,2)
q=sh('quick test');put(fx,thump(.30,130),q+.28,.5);t0=F('y3')-.20;t1=F('y3',1)+.1;t=t0+.1;g=.62;i=0
while t<t1-.1:put(fx,bell(M(72+min(i,18)*.7),.5),t,.13,.4);t+=g;g=max(.10,g*.80);i+=1
k=sh('normal kid');whoosh(k+.02,.32,1500,400,.16);put(fx,thump(.26,130),k+.36,.5);put(fx,thump(.16,190),k+(sh('and you')-k)*.62,.22,.4)
cloth(sh('and you')+.1);click(sh('which country')+.08,.14,900);w=sh('which country');write(w+(D-w)*.72,w+(D-w)*.9,.12);scratch(w+(D-w)*.92,.24)
