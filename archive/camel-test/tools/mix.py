import json,sys,numpy as np,subprocess
from scipy.signal import butter,sosfilt
SR=48000;D=28.8;N=int(SR*D);T=json.load(open('r3/timing.json'))['t'];sand=json.load(open('r3/timing.json'))['sand']
def ld(p):
    r=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout;return np.frombuffer(r,np.float32).copy()
def seg(x,a,b,f=.012):
    y=x[int(a*SR):int(b*SR)].copy();n=int(f*SR);y[:n]*=np.linspace(0,1,n);y[-n:]*=np.linspace(1,0,n);return y
def rms(x): 
    e=np.sqrt(np.convolve(x**2,np.ones(4800)/4800,'same'));return e[e>e.max()*.25].mean()
def put(bus,x,t,g=1,pan=0):
    i=int(t*SR);n=min(len(x),N-i)
    if n<=0:return
    bus[0,i:i+n]+=x[:n]*g*np.cos((pan+1)*np.pi/4)*1.414;bus[1,i:i+n]+=x[:n]*g*np.sin((pan+1)*np.pi/4)*1.414
vo=np.zeros((2,N));fx=np.zeros((2,N));mu=np.zeros((2,N))
n1,n2,y=[ld(f'vo/{f}.wav') for f in('n1','test','y1')]
for x in(n1,n2,y): x*=.11/rms(x)
put(vo,seg(n1,0,2.66),T['a']);put(vo,seg(n1,3.86,6.12),T['b']);put(vo,seg(n1,6.50,9.42),T['c']);put(vo,seg(n1,9.86,12.9),T['d'])
put(vo,seg(n2,0,.98),T['e']);put(vo,seg(n2,1.17,2.12),T['f']);put(vo,seg(n2,2.40,3.95),T['g']);put(vo,seg(y,0,1.55),T['y'],.95)
if len(sys.argv)>1:
    m=ld(sys.argv[1]);m*=.108/rms(m);put(vo,m,T['m'])
S={k:ld(f'sfx/{k}.wav') for k in'creak creak2 slam wind wind2 sand steps feather crunch chip cloth latch pop clock_tick whoosh_air click'.split()}
for k in S: S[k]/=max(1e-6,abs(S[k]).max())
hit=T['a']+json.load(open('r3/timing.json'))['photo']
put(fx,S['cloth'],hit-.62,.22,.3);put(fx,S['latch'],hit-.03,.5);put(fx,S['pop'],hit-.02,.16)
for i in range(6): put(fx,seg(S['steps'],.3+i*.33,.3+i*.33+.24),3.2+i*.476,.07)
for i in range(4): put(fx,S['clock_tick'][:int(.3*SR)],6.4+i*.4545,.4)
put(fx,S['pop'],7.76,.30);put(fx,seg(S['steps'],2,2.85),8.5,.38);put(fx,S['whoosh_air'][:int(.8*SR)],8.35,.12)
put(fx,S['latch'],9.47,.45,.2);put(fx,S['creak'][:int(1.1*SR)],9.6,.34,-.2)
w=np.tile(S['wind'],2);wb=np.tile(S['wind2'],2)
def bed(a,b,g,x,fi=.12,fo=.12):
    y=seg(x,0,b-a,.01).copy();e=np.ones(len(y));n=int(fi*SR);e[:n]=np.linspace(0,1,n);n=int(fo*SR);e[-n:]*=np.linspace(1,0,n);put(fx,y*e,a,g)
bed(9.72,13.36,.20,w,.25,.05);bed(15.32,20.0,.18,w,.25,.05);bed(24.15,28.8,.30,wb,.1,1.0);bed(20.0,24.2,.03,w)
def chew(a,b,ph,g,pan):
    k=0;t=a
    while True:
        t=(2*np.pi*k-ph+np.pi)/7.2
        k+=1
        if t<a:continue
        if t>b:break
        c=S['crunch' if k%2 else'chip'];put(fx,seg(c,.02,.30,.02),t,g*(.8+.3*(k%3==0)),pan)
lp=butter(4,3400,'low',fs=SR,output='sos')
for k in('crunch','chip'): S[k]=sosfilt(lp,S[k])
chew(10.0,13.2,0,.26,.05);chew(15.5,20.0,0,.22,-.2);chew(15.9,16.4,2.1,.24,.35);chew(17.2,20.0,2.1,.20,.3);chew(24.3,26.0,0,.10,-.2)
put(fx,S['creak2'][:int(.5*SR)],12.95,.22);put(fx,S['slam'],13.33,.62)
put(fx,S['latch'],15.2,.45,.2);put(fx,S['creak'][:int(1.0*SR)],15.3,.30,-.2)
put(fx,S['sand'],sand+.3,.42,-.15);put(fx,S['sand'],sand+1.0,.30,-.15);put(fx,S['whoosh_air'],24.0,.16)
# music: plucked strings, original
def pl(f,d,g=1,b=.5,seed=0):
    n=int(SR*d);p=int(SR/f);r=np.random.default_rng(int(f*7)+seed);buf=r.uniform(-1,1,p);buf=np.convolve(np.r_[buf,buf],np.ones(5)/5,'same')[:p];out=np.empty(n)
    k=0
    while k<n:
        m=min(p,n-k);out[k:k+m]=buf[:m];buf=(b*buf+(1-b)*np.roll(buf,1))*.9935;k+=p
    a=int(.003*SR);out[:a]*=np.linspace(0,1,a);return out*np.exp(-np.arange(n)/SR*3.2)*g
M=lambda n:440*2**((n-69)/12)
beat=60/104
def phrase(t0,t1,prog,mel,g=1):
    i=0;t=t0
    while t<t1-.05:
        bar=(i//8)%len(prog);r,q=prog[bar];s=i%8
        if s in(0,4): put(mu,pl(M(r-12 if s==0 else r-5),.9,.5*g),t,1,-.15)
        if s in(2,6):
            for z in q: put(mu,pl(M(r+z),.5,.17*g),t,1,.25)
        nn=mel[i%len(mel)]
        if nn: put(mu,pl(M(nn),.6,.36*g),t,1,.1)
        i+=1;t=t0+i*beat/2
A=[(57,(12,15,19)),(53,(12,16,19)),(60,(7,12,16)),(52,(12,16,19))]
m1=[76,0,72,69,0,71,72,0, 77,0,72,69,0,0,65,0, 76,0,72,67,0,71,72,74, 71,0,68,0,64,0,0,0]
phrase(.05,8.45,A,m1,1);
for j,nn in enumerate((64,68,71,76,80,83)): put(mu,pl(M(nn),.4,.4),8.5+j*.13,1,.1)
for j,nn in enumerate((69,64)): put(mu,pl(M(nn),1.0,.42),11.72+j*.30,1,.1)
for j,nn in enumerate((68,69)): put(mu,pl(M(nn-12),1.0,.42),14.30+j*.26,1,.1)
for j,nn in enumerate((76,75,76)): put(mu,pl(M(nn),.6,.36),17.62+j*.14,1,.1)
for j,nn in enumerate((57,60,64,69)): put(mu,pl(M(nn),.8,.3),20.05+j*.02,1,-.1)
B=[(57,(12,15,19)),(60,(7,12,16)),(53,(12,16,19)),(55,(12,16,19))]
m2=[81,0,79,76,72,76,79,0, 84,0,79,76,72,0,74,76, 81]
phrase(24.22,28.3,B,m2,1.35)
t=np.arange(int(4.5*SR))/SR;pad=sum(np.sin(2*np.pi*M(n)*t*(1+d))*.5 for n in(45,57,64,69,72) for d in(-.0015,.0015));pad*=np.minimum(1,t/.9)*np.clip((4.5-t)/1.4,0,1);put(mu,pad,24.2,.020)
# simple room + ducking
def room(b,w):
    o=b.copy()
    for d,g in((.021,.35),(.037,.28),(.059,.2),(.083,.14),(.127,.08)): 
        k=int(d*SR);o[0,k:]+=b[1,:-k]*g*w;o[1,k:]+=b[0,:-k]*g*w
    return o
mu=room(mu,.9);env=np.convolve(np.abs(vo).max(0),np.ones(7200)/7200,'same');duck=1-.45*np.clip(env/.03,0,1)
mix=vo+fx*(1-.25*np.clip(env/.03,0,1))*.8+mu*duck*.42
e=np.ones(N);n=int(.5*SR);e[-n:]=np.linspace(1,0,n);mix*=e
mix=np.tanh(mix*1.1)/1.1
raw=mix.T.astype(np.float32).tobytes()
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','loudnorm=I=-14:TP=-1.2:LRA=9','-ar','48000','mix.wav'],input=raw,check=True)
print('vo rms',rms(vo[0]),'mu',np.sqrt((mu**2).mean()),'fx',np.sqrt((fx**2).mean()))
