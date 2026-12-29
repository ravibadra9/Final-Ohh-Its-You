# python tools/mix.py <part folder>   (called by studio.py). The part's sound.py runs inside this file.
import json,os,sys,subprocess,numpy as np
from scipy.signal import butter,sosfilt
SR=48000;PART=sys.argv[1];J=json.load(open(f'{PART}/timing.json'));L=J['L'];D=J['dur'];N=int(SR*D);SH={n:a for a,n in json.load(open(f'{PART}/shots.json'))};R=np.random.default_rng(4)
def ld(p):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
def rms(x):
    e=np.sqrt(np.convolve(x**2,np.ones(4800)/4800,'same'));return e[e>e.max()*.25].mean()
def put(b,x,t,g=1,pan=0):
    i=int(t*SR)
    if i<0:x=x[-i:];i=0
    n=min(len(x),N-i)
    if n>0:b[0,i:i+n]+=x[:n]*g*np.cos((pan+1)*np.pi/4)*1.414;b[1,i:i+n]+=x[:n]*g*np.sin((pan+1)*np.pi/4)*1.414
def tt(d):return np.arange(int(d*SR))/SR
def bp(x,a,b):return sosfilt(butter(3,[a,b],'band',fs=SR,output='sos'),x)
def nz(d):return R.uniform(-1,1,int(d*SR))
def fade(x,a=.005,b=.03):
    x=x.copy();n=int(a*SR);x[:n]*=np.linspace(0,1,n);n=int(b*SR);x[-n:]*=np.linspace(1,0,n);return x
vo,fx,mu=[np.zeros((2,N)) for _ in range(3)]
for k,v in L.items():
    x=ld(f"{PART}/{v['f']}");x*=.11/rms(x);put(vo,fade(x[max(0,int((v['a']-.03)*SR)):int((v['b']+.08)*SR)],.01,.05),v['s']-min(.03,v['a']))
F=lambda k,f=0:L[k]['s']+(L[k]['e']-L[k]['s'])*f
sh=lambda n:SH[n]
# Rules learned from measuring TOI: silence between lines, one clear sound per action, no rumble, no constant music.
def sweep(d,f0,f1,q=.55,peak=.5):
    # air whoosh in the range a phone speaker can play
    n=int(d*SR);x=R.uniform(-1,1,n);o=np.zeros(n);H=512;w=np.hanning(2*H)
    for i in range(0,n-2*H,H):
        u=i/n;c=f0*(f1/f0)**u;X=np.fft.rfft(x[i:i+2*H]*w);f=np.fft.rfftfreq(2*H,1/SR)+1;X*=np.exp(-(np.log2(f/c)/q)**2);o[i:i+2*H]+=np.fft.irfft(X)*w
    t=np.linspace(0,1,n);e=np.where(t<peak,(t/peak)**2,((1-t)/(1-peak))**1.6);o*=e;return o/max(1e-6,abs(o).max())
def stroke(d=.34):
    # one soft pencil stroke: grain on paper, a little wood under it
    n=int(d*SR);x=bp(R.uniform(-1,1,n),900,3600);g=sosfilt(butter(2,60,'low',fs=SR,output='sos'),R.uniform(-1,1,n));g=.55+.45*g/abs(g).max();e=np.clip(np.linspace(0,8,n),0,1)*np.clip(np.linspace(5,0,n),0,1);x=x*g*e;return x/abs(x).max()
def write(t0,t1,g=.16):
    # handwriting = a few phrases of strokes, not a machine gun
    t=t0
    while t<t1-.1:
        d=R.uniform(.11,.19);put(fx,stroke(d),t,g*R.uniform(.7,1),.1);t+=d+R.uniform(.03,.09)
def under(t,g=.34):put(fx,stroke(.36),t,g,.1)
def bell(f,d=1.2):t=tt(d);return sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t*k) for r,a,k in((1,1,4),(2.76,.35,8),(5.4,.10,16)))*.6
def tock(f=520,d=.12,k=45):t=tt(d);return np.sin(2*np.pi*f*t*(1-.8*t))*np.exp(-t*k)
def thump(d=.32,f=130):t=tt(d);return (np.sin(2*np.pi*(f*t+14*(1-np.exp(-t*30))/30*4))*np.exp(-t*13)+.35*bp(nz(d),250,1400)*np.exp(-t*30))
def boing(d=.45):t=tt(d);return np.sin(2*np.pi*np.cumsum(210+130*np.exp(-t*5)*np.sin(2*np.pi*13*t)+120*t)/SR)*np.exp(-t*7)
def exhale(t,d=.8,g=.10):
    n=int(d*SR);x=bp(R.uniform(-1,1,n),450,1900);u=np.linspace(0,1,n);x*=np.minimum(1,u*7)*(1-u)**1.5;put(fx,x/abs(x).max(),t,g)
M=lambda n:440*2**((n-69)/12)
def mar(f,d=.8,g=1):t=tt(d);return (np.sin(2*np.pi*f*t)*np.exp(-t*7)+.22*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*20))*g
def chime(t,notes,gap=.09,g=.10):
    for i,n in enumerate(notes):put(mu,mar(M(n),1.3),t+i*gap,g,-.2+.4*i/max(1,len(notes)-1))
def travel(a,b,n):put(fx,sweep(min(1.5,b-a),260,1500,.75,.52),a+.12,.26,-.3);chime(a+(b-a)*.50,n,.10,.10)
def whistle(f0,f1,d,g=.16):
    t=tt(d);f=f0+(f1-f0)*np.clip(t/.09,0,1);f=f*(1+.010*np.sin(2*np.pi*5.4*t)*np.clip((t-.15)*5,0,1));x=np.sin(2*np.pi*np.cumsum(f)/SR)+.08*np.sin(4*np.pi*np.cumsum(f)/SR);return fade(x,.03,.10)*g
SFX=os.path.join(os.path.dirname(os.path.abspath(PART)),'shared','sfx.py')  # sounds shared by the episode
if os.path.exists(SFX):exec(compile(open(SFX,encoding='utf8').read(),'sfx.py','exec'))
exec(compile(open(f'{PART}/sound.py',encoding='utf8').read(),'sound.py','exec'))
hp=butter(2,85,'high',fs=SR,output='sos');fx=np.array([sosfilt(hp,q) for q in fx]);lp=butter(2,7500,'low',fs=SR,output='sos');fx=np.array([sosfilt(lp,q) for q in fx])
def room(b,w):
    o=b.copy()
    for d,g in((.021,.35),(.037,.28),(.059,.2),(.083,.14),(.127,.08)):k=int(d*SR);o[0,k:]+=b[1,:-k]*g*w;o[1,k:]+=b[0,:-k]*g*w
    return o
mu=room(mu,.7);fx=room(fx,.12);env=np.clip(np.convolve(np.abs(vo).max(0),np.ones(9600)/9600,'same')/.03,0,1);duck=1-.55*env
bed=fx*duck*.80+mu*duck*.95;mix=vo+fx*duck*.80+mu*duck*.95;rt_=np.array([sosfilt(butter(1,[120,1400],'band',fs=SR,output='sos'),R.normal(0,1,N)) for _ in(0,1)]);mix+=rt_/np.sqrt((rt_**2).mean())*.0012;k=int(.35*SR);mix[:,-k:]*=np.linspace(1,0,k);mix=np.tanh(mix*1.1)/1.1
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','loudnorm=I=-14.5:TP=-1.2:LRA=14','-ar','48000',f'{PART}/mix.wav'],input=mix.T.astype(np.float32).tobytes(),check=True)
print('ok vo %.4f fx %.4f mu %.4f'%tuple(np.sqrt((b**2).mean()) for b in(vo,fx*.80,mu*.95)))
# the same part without the voices, at the same level: tools/dub.py puts other languages on it
q=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'{PART}/mix.wav','-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).T;n_=min(q.shape[1],mix.shape[1]);g_=float((q[:,:n_]*mix[:,:n_]).sum()/(mix[:,:n_]**2).sum())
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_s16le',f'{PART}/bed.wav'],input=(bed*g_).T.astype(np.float32).tobytes(),check=True)
