"""One film, several languages: the same picture, the same length, the same effects and music. Only the voices change.
python tools/dub.py <episode> voice fr es hi     every line of lang/lines.txt in that language, with the acting directions of the English line
python tools/dub.py <episode> mix   fr es hi     lang/<xx>/audio.wav, exactly as long as EPISODE.mp4, and the subtitles
python tools/dub.py <episode> fit   fr es hi     free: which lines are too long
A line starts exactly where the English line starts. It may run into the pause behind it, and it may be up to 15 % faster. What is still longer has to be written shorter.
Before 'mix': every part has its final mix.wav, and join has made music-mix.wav."""
import glob,json,os,re,subprocess,sys,time
from concurrent.futures import ThreadPoolExecutor
import numpy as np
R_=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));sys.path.insert(0,R_);import studio
E=os.path.abspath(sys.argv[1]);DO=sys.argv[2];LG=sys.argv[3:];G=['fr','es','hi'];SR=48000;FAST=1.15
T={l.split('|')[0]:l.rstrip('\n').split('|')[1:] for l in open(E+'/lang/lines.txt',encoding='utf8') if l.strip() and l[0]!='#'}
PARTS=[os.path.basename(p) for p in sorted(glob.glob(E+'/[0-9]*')) if os.path.isdir(p)]
def lines():  # part, id, English text, speaker, start in the part, length of the English line
    for p in PARTS:
        t=json.load(open(f'{E}/{p}/timing.json'))['L']
        for l in json.load(open(f'{E}/{p}/lines.json',encoding='utf8')):yield p,l[0],l[1],(l[3] if len(l)>3 else 'narrator'),t[l[0]]['s'],t[l[0]]['e']-t[l[0]]['s']
def acted(k,en,g):  # the directions of the English line go into the same places
    d=re.findall(r'\[[^\]]*\]',en);x=T[k][G.index(g)].split('^');assert len(x)==len(d),k;return ' '.join(a+' '+b.strip() for a,b in zip(d,x))
pcm=lambda f:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
def trim(a):
    v=np.where(abs(a)>.024*max(1e-6,abs(a).max()))[0];return a[max(0,v[0]-480):v[-1]+1440]
def tight(a,most=.22,quiet=.02):  # long silences inside a line are cut, like in the English takes
    n=480;e=np.array([np.sqrt((a[i:i+n]**2).mean()) for i in range(0,len(a)-n,n)]);q=e<quiet*e.max();o=[];run=0
    for i,s in enumerate(q):
        run=run+1 if s else 0
        if run<=most*SR/n:o.append(a[i*n:(i+1)*n])
    return np.concatenate(o+[a[len(e)*n:]])
def voice(g):
    import requests,threading
    V=studio.rd(os.path.join(R_,'config','voices.json'));C=json.load(open(E+'/lang/voices.json'))[g];k=studio.getkey();os.makedirs(f'{E}/lang/{g}/raw',exist_ok=True);gate=threading.Lock();last=[0.]
    def pace():
        with gate:
            w=last[0]+6.3-time.time()
            if w>0:time.sleep(w)
            last[0]=time.time()
    def one(q):
        p,i,en,who,*_=q;f=f'{E}/lang/{g}/raw/{p}_{i}.wav'
        if os.path.exists(f) and os.path.getsize(f)>3000:return
        for n in range(12):
            try:
                pace();r=requests.post(V['base']+'/api/tts',headers={'x-api-key':k},json=dict(provider='elevenlabs_v4',voice_id=C[who],model_id='eleven_v4',text=acted(p+'/'+i,en,g),speed=1.0,stability=.3,style=.45),timeout=110);j=r.json()
                if j.get('audio_url'):
                    b=requests.get(j['audio_url'],timeout=90).content
                    if len(b)>3000:open(f,'wb').write(b);return
                if r.status_code in(401,403) or 'not found' in str(j.get('msg')):print(p,i,j.get('msg'));return
            except Exception as e:pass
            time.sleep(6)
        print('NO VOICE',g,p,i,flush=True)
    with ThreadPoolExecutor(4) as x:list(x.map(one,lines()))
    print(g,len(glob.glob(f'{E}/lang/{g}/raw/*.wav')),'of',len(T),flush=True)
def fit(g,say=1):
    L=list(lines());o=[];late=0
    for n,(p,i,en,who,s,d) in enumerate(L):
        a=tight(trim(pcm(f'{E}/lang/{g}/raw/{p}_{i}.wav')));dur=json.load(open(f'{E}/{p}/timing.json'))['dur'];nxt=L[n+1][4] if n+1<len(L) and L[n+1][0]==p else dur
        room=max(d,nxt-s-.10);
        for m_,q_ in((.14,.03),(.08,.05)):  # still too long: shorter breaths before faster speech
            if len(a)/SR/room>1.08:a=tight(a,m_,q_)
        v=max(1.,len(a)/SR/room);v=max(v,min(FAST,len(a)/SR/(d*1.12)));bad=v>FAST+.005
        if bad:late+=1;say and print(f'  {g} {p} {i}: {len(a)/SR:.2f} s, room {room:.2f}, needs {v:.2f} | {T[p+"/"+i][G.index(g)]}')
        o.append((p,i,s,a,v))
    print(g,'too long:',late,'| faster than English pace on',sum(x[4]>1.01 for x in o),'lines, mean',round(float(np.mean([x[4] for x in o])),3));return o
def srt(g,O,dur):
    f=lambda x:(lambda m:f'{m//3600000:02d}:{m//60000%60:02d}:{m//1000%60:02d},{m%1000:03d}')(round(x*1000));Q=[]
    for a,b,t in O:
        t=t.replace('^','').strip();c=[x.strip() for x in re.findall(r'[^.!?…।]+[.!?…।]*(?:\s*[!?»])*',t) if x.strip()] or [t];m=[]
        for x in c:
            if m and len(m[-1])+len(x)<=60:m[-1]+=' '+x
            else:m.append(x)
        z=sum(map(len,m));u=a
        for x in m:w=(b-a)*len(x)/z;Q.append([u,u+w,x]);u+=w
    for k in range(len(Q)):Q[k][1]=min(Q[k+1][0]-.03 if k+1<len(Q) else dur,max(Q[k][1]+.25,Q[k][0]+.9))
    def rows(x):
        if len(x)<=42:return x
        i=min((m.start() for m in re.finditer(' ',x)),key=lambda j:abs(j-len(x)/2));return x[:i]+'\n'+x[i+1:]
    return ''.join(f'{n}\n{f(a)} --> {f(b)}\n{rows(x)}\n\n' for n,(a,b,x) in enumerate(Q,1))
def bed():  # effects of every part plus the music of the film
    rd=lambda f:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2)
    m=rd(E+'/music-only.wav').copy();t=0.
    for p in PARTS:
        b=rd(f'{E}/{p}/bed.wav');o=int(t*SR);n=min(len(b),len(m)-o);m[o:o+n]+=b[:n];t+=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{E}/{p}/final.mp4'],capture_output=True,text=True).stdout)
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_s16le',E+'/lang/bed.wav'],input=m.tobytes(),check=True)
def mix(g):
    film=E+'/EPISODE.mp4';D=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',film],capture_output=True,text=True).stdout)
    V=np.zeros(round(D*SR)+SR,np.float32);t0={};t=0.
    for p in PARTS:t0[p]=t;t+=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{E}/{p}/final.mp4'],capture_output=True,text=True).stdout)
    S=[]
    if g=='en':
        for p,i,en,who,s,d in lines():S.append((t0[p]+s,t0[p]+s+d,re.sub(r'\[[^\]]*\] ?','',en).replace('Bee','Bea')))
    else:
        for p,i,s,a,v in fit(g,0):
            if v>1.005:
                b=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'atempo={min(v,1.3):.4f}','-f','f32le','-'],input=a.astype(np.float32).tobytes(),capture_output=True).stdout;a=np.frombuffer(b,np.float32).copy()
            r=np.sqrt((a[abs(a)>.02*abs(a).max()]**2).mean());a=a/r*.125;k=min(len(a),240);a[:k]*=np.linspace(0,1,k);a[-k:]*=np.linspace(1,0,k);o=int((t0[p]+s)*SR);a=a[:len(V)-o];V[o:o+len(a)]+=a;S.append((t0[p]+s,t0[p]+s+len(a)/SR,T[p+'/'+i][G.index(g)]))
    os.makedirs(f'{E}/lang/{g}',exist_ok=True);open(f'{E}/lang/{g}/subtitles.srt','w',encoding='utf-8',newline='\n').write(srt(g,S,D))
    if g=='en':subprocess.run(['ffmpeg','-v','error','-y','-i',film,'-vn','-af','apad','-t',f'{D:.6f}','-c:a','pcm_s16le',f'{E}/lang/en/audio.wav'],check=True);print('en subtitles and audio');return
    n=round(D*SR);bed=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',E+'/lang/bed.wav','-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2);bed=np.vstack([bed,np.zeros((max(0,n-len(bed)),2),np.float32)])[:n];V=V[:n]
    raw=(np.repeat(np.tanh(V*1.15)[:,None]/1.05,2,1)+bed).astype(np.float32).tobytes();o=f'{E}/lang/{g}/audio.wav'
    j=subprocess.run(['ffmpeg','-hide_banner','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','loudnorm=I=-14.6:TP=-1.2:LRA=11:print_format=json','-f','null','-'],input=raw,capture_output=True).stderr.decode();q=json.loads(j[j.rindex('{'):j.rindex('}')+1])
    g_=min(-14.6-float(q['input_i']),-1.2-float(q['input_tp'])+3);z=np.frombuffer(raw,np.float32).reshape(-1,2)*10**(g_/20);z=np.where(abs(z)>.7,np.sign(z)*(.7+.17*np.tanh((abs(z)-.7)/.17)),z)  # one fixed gain and a soft ceiling: not one sample longer or shorter
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_s16le',o],input=z.astype(np.float32).tobytes(),check=True)
    print(g,'audio',subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',o],capture_output=True,text=True).stdout.strip(),'film',D)
if __name__=='__main__':
    if DO=='mix' and LG!=['en']:bed()
    for g in LG:{'voice':voice,'fit':fit,'mix':mix}[DO](g)
