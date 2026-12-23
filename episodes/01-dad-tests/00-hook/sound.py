# Sound events. Times come from sh('shot name') and F('line id', fraction), so a new voice re-times them.
# 1 nursery: music box, then nothing, so the clang is the first loud thing
chime(.02,(84,91,88),.16,.09)
c=sh('clang');put(fx,sweep(.42,700,2600),c+.12,.16,.4);put(fx,bell(1180,.9),c+.52,.34,-.2);put(fx,tock(760),c+.52,.40,-.2);put(fx,bell(1650,.35),c+.70,.10,-.2)
b0=sh('through the wall: 5 days to 3 years');a=F('2c',.36);q=a+(b0-.20-a)*.82;write(max(a,L['2c']['s']+.9),q-.05,.11);under(q)
travel(b0,sh('over the jar'),(72,76,79))
put(fx,tock(430,.10),sh('over the jar')+.05,.16)
q=sh('chair');t=tt(.62);sq=bp(np.sign(np.sin(2*np.pi*(150+25*np.sin(2*np.pi*9*t))*t))*.5+nz(.62)*.5,220,1300)*np.minimum(1,t*30)*(1-t/.62)**.6;put(fx,sq/abs(sq).max(),q+.02,.17,-.2)
put(fx,tock(880,.10),sh('got it')+.10,.30);exhale(sh('relief one')+.22,.55);put(fx,boing(.30),sh('he smiles?')+.42,.10,.2)
travel(sh('through the wall: 3 to 7 years'),sh('his eyes'),(69,72,76))
m=sh('mom: my keys?')
for i in range(4):put(fx,bell(2100+R.uniform(-250,350),.16),m+.06+i*.06,.055,-.5)
put(fx,sweep(.22,600,1800),m,.14,-.3);z=sh('rematch');put(fx,thump(.2,170),z+.10,.30,-.2)
# 2 standoff: a whistle, a clock, dead silence, one ding
t=sh('his eyes')+.02
for n,d in((76,.13),(81,.13),(76,.13),(81,.13),(76,1.0)):put(mu,whistle(M(n-1),M(n),d+.05),t,.55);t+=d
end=sh('ding');t=sh('high noon')+.10;i=0
while t<end-.45:put(fx,tock(1050 if i%2 else 860,.06,80),t,.26,.35);t+=.5;i+=1
put(fx,bell(1568,1.6),end,.40,.3);put(fx,tock(320,.12),end,.30,.3);put(fx,boing(),end+.10,.20,-.4);put(fx,thump(.22,150),end+.50,.26,-.4)
e0=sh('garden crane');a=sh('note: no laser eyes')+.08;q=a+(e0-.20-a)*.82;write(a,q-.05,.11);under(q)
# 3 garden: quiet birds, then the three clicks of the winch are the rhythm
for t0 in(e0+.5,e0+2.6):
    for k in range(3):x=tt(.09);f=2500+R.uniform(-150,250);put(fx,np.sin(2*np.pi*(f*x+3500*x*x))*np.sin(np.linspace(0,np.pi,len(x))),t0+k*.13,.022,.6)
put(fx,sweep(.40,500,2400),sh('whip to truck'),.24);chime(F('5c',.42),(76,83),.10,.09);put(fx,boing(.35),sh('dad does not get it')+.35,.07,-.3)
p=sh('pull the pin');h=sh('hook it');w=sh('turn');u=sh('pop')
put(fx,tock(1250,.10,38),p+(h-p)*.42,.40);put(fx,bell(1760,.30),p+(h-p)*.42,.09);put(fx,tock(620,.14,30),h+(w-h)*.42,.46);put(fx,bell(990,.25),h+(w-h)*.42,.10)
t=w;i=0
while t<u+.42:put(fx,tock(480+9*i,.05,85),t,.15+.006*i);t+=.105;i+=1
put(fx,thump(.45,105),u+.5,.75);put(fx,tock(260,.2,22),u+.5,.45);put(fx,sweep(.75,1500,420,.7,.15),u+.54,.22,-.3)
s=sh('not strong but smart');g1=sh('test 0');put(fx,thump(.40,120),s+.16,.62,.2);under(s+(g1-s)*.50,.22);exhale(s+(g1-s)*.70,.6)
# 4 the tests: four hits, not eight, climbing; then the stack lands once
for i in range(8):put(fx,tock(M(60+[0,2,4,5,7,9,11,12][i]),.16,24),sh(f'test {i}'),.24)
n=sh('fifteen notebooks')
for i in range(0,15,3):put(fx,thump(.12,190+i*6),n+.08+i*.028+.17,.13)
put(fx,thump(.24,140),n+.66,.26)
exhale(sh('relief: breakfast')+.08,1.05,.15)
for x,c in(('relief: nursery',(57,64,72)),('relief: kitchen',(53,60,69)),('relief: breakfast',(55,62,71)),('relief: garden',(48,64,67,76))):chime(sh(x),c,.05,.075)
put(mu,mar(M(83),1.2),sh('relief: garden')+(sh('through the wall: 3 to 7 years')-sh('relief: garden'))*.78,.10)
e=sh('relief: garden');q=sh('through the wall: 3 to 7 years');put(fx,tock(980,.09),e+(q-e)*.80,.16,.2);put(fx,boing(.3),e+(q-e)*.885,.13,.2)
# 5 one night: quiet, a clock, then the fridge
g=sh('goodnight: an empty doorway');put(mu,mar(M(57),2.2),g+.05,.12);z=sh('goodnight: eight o clock')
for i in range(2):put(fx,tock(1050 if i%2 else 860,.06,80),z+.12+i*.5,.20,.35)
k=sh('morning: comes off');put(fx,thump(.30,130),k,.62);put(fx,bell(520,.35),k+.03,.12);put(fx,tock(300,.16,26),k+.34,.26,.2)
