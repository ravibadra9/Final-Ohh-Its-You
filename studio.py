#!/usr/bin/env python3
"""Oops, That's You! studio. One tool, from voice to finished MP4.

  python studio.py setup                      install everything (once per PC)
  python studio.py key                        save the ElevenChime key in this PC's own credential store (you type it)
  python studio.py episode "my topic"         start a new episode folder
  python studio.py part <episode> <name>      add a part (one scene, 30-90 s)
  python studio.py voice <part> [--scratch]   make the voice files, then timing.json
  python studio.py voices "warm woman"        search the voice library for config/voices.json
  python studio.py stills <part> [--at .3,.8] [--shots 0,4,7] [--width 960]
  python studio.py draft <part>               fast 480p film with sound + contact sheet
  python studio.py render <part>              final 1080p
  python studio.py check <part>               length, loudness, movement, missing lines
  python studio.py join <episode>             all rendered parts into one video
"""
import argparse,functools,getpass,glob,http.server,json,math,os,platform,re,shutil,subprocess,sys,threading,time
from concurrent.futures import ThreadPoolExecutor
ROOT=os.path.dirname(os.path.abspath(__file__));ENG=os.path.join(ROOT,'engine');WIN=platform.system()=='Windows';LINUX=platform.system()=='Linux'
for s in(sys.stdout,sys.stderr):
    try:s.reconfigure(encoding='utf8')
    except Exception:pass
P=lambda *a:os.path.join(*a)
def rd(p):return json.load(open(p,encoding='utf8'))
def sh(*c,**k):return subprocess.run(list(map(str,c)),check=True,**k)
def part(p):
    p=os.path.abspath(p)
    if not os.path.exists(P(p,'shots.js')):sys.exit(f'Not a part folder (no shots.js): {p}')
    return p
# ---------- setup
def setup(a):
    sh(sys.executable,'-m','pip','install','-q','-r',P(ROOT,'requirements.txt'))
    npm=shutil.which('npm') or sys.exit('Install Node.js first: https://nodejs.org')
    sh(npm,'ci','--silent',cwd=ENG);sh(sys.executable,'-m','playwright','install','chromium')
    if LINUX:  # the browser needs a few system libraries; only an administrator can add them
        r=subprocess.run([sys.executable,'-m','playwright','install-deps','chromium'] if os.geteuid()==0 else ['sudo','-n',sys.executable,'-m','playwright','install-deps','chromium'],capture_output=True,text=True) if os.geteuid()==0 or shutil.which('sudo') else None
        if not r or r.returncode:print('browser libraries: not added. If the test picture fails, run: sudo '+sys.executable+' -m playwright install-deps chromium')
    print('ffmpeg:', 'ok' if shutil.which('ffmpeg') and shutil.which('ffprobe') else 'MISSING, install it and put it on PATH (https://ffmpeg.org/download.html)')
    print('voice key:', 'saved' if getkey() else 'not saved yet, run: python studio.py key')
KEYFILE=os.path.expanduser('~/.config/oops-thats-you/key')  # only for servers without a password store; outside the repo, readable by its owner only
def getkey():
    if os.environ.get('ELEVENCHIME_KEY'):return os.environ['ELEVENCHIME_KEY'].strip()
    try:
        import keyring;k=keyring.get_password('oops-thats-you','elevenchime')
        if k:return k
    except Exception:pass
    try:return open(KEYFILE,encoding='utf8').read().strip() or None
    except OSError:return None
def key(a):
    import keyring
    if not sys.stdin.isatty():sys.exit('Run this yourself in a terminal. The key is typed by a person, never by an assistant.')
    k=getpass.getpass('ElevenChime key (hidden), then Enter: ').strip()
    if not k:sys.exit('Empty, nothing saved.')
    try:keyring.set_password('oops-thats-you','elevenchime',k);print('Saved in this PC\'s credential store. It is not in the repo.')
    except Exception:
        if WIN:raise
        os.makedirs(os.path.dirname(KEYFILE),mode=0o700,exist_ok=True)
        with os.fdopen(os.open(KEYFILE,os.O_WRONLY|os.O_CREAT|os.O_TRUNC,0o600),'w') as f:f.write(k)
        os.chmod(KEYFILE,0o600);print('This computer has no password store, so the key is in '+KEYFILE+' (only you can read it, not in the repo).')
# ---------- folders
def episode(a):
    slug=re.sub(r'[^a-z0-9]+','-',a.topic.lower()).strip('-')[:40];n=len(glob.glob(P(ROOT,'episodes','[0-9]*')))+1;d=P(ROOT,'episodes',f'{n:02d}-{slug}');os.makedirs(d)
    open(P(d,'SCRIPT.md'),'w',encoding='utf8').write(f'# {a.topic}\n\nFollow docs/script-rules.md. Look at episodes/01-dad-tests/SCRIPT.md for the format.\n');print(os.path.relpath(d,ROOT))
def newpart(a):
    e=os.path.abspath(a.episode);n=len([x for x in glob.glob(P(e,'[0-9]*')) if os.path.isdir(x)]);d=P(e,f'{n:02d}-'+re.sub(r'[^a-z0-9]+','-',a.name.lower()).strip('-'));shutil.copytree(P(ROOT,'template'),d,ignore=shutil.ignore_patterns('voice','scratch','frames','stills*','*.mp4','*.png','mix.wav','timing.json','shots.json'));print(os.path.relpath(d,ROOT))
# ---------- voice
def scratch(line,out):
    """Free robot voice from the operating system, for timing only."""
    t,who=re.sub(r'\[[^\]]*\]\s*','',line[1]),line[3] if len(line)>3 else 'narrator'
    if WIN:
        ps="Add-Type -AssemblyName System.Speech;$s=New-Object System.Speech.Synthesis.SpeechSynthesizer;$s.Rate=1;if($env:OW -eq 'mom'){try{$s.SelectVoiceByHints('Female')}catch{}};$s.SetOutputToWaveFile($env:OO);$s.Speak($env:OT);$s.Dispose()"
        sh('powershell','-NoProfile','-Command',ps,env={**os.environ,'OT':t,'OO':out,'OW':who})
    elif platform.system()=='Darwin':sh('say','-o',out,'--data-format=LEI16@48000',t)
    else:sh('espeak-ng','-w',out,t)
def voice(a):
    p=part(a.part);L=rd(P(p,'lines.json'));V=rd(P(ROOT,'config','voices.json'));own=P(os.path.dirname(p),'shared','voices.json')  # an episode may bring its own cast of voices
    if os.path.exists(own):V['voices'].update(rd(own))
    os.makedirs(P(p,'voice'),exist_ok=True);os.makedirs(P(p,'scratch'),exist_ok=True);k=None if a.scratch else getkey()
    if not a.scratch and not k:print('No voice key on this PC. Using the robot voice for now. To fix: python studio.py key')
    import threading;gate=threading.Lock();last=[0.]
    def pace():  # the service takes 10 requests a minute (29 Dec 2026): record one part at a time, never several at once
        with gate:w=last[0]+6.4-time.time();w>0 and time.sleep(w);last[0]=time.time()
    def one(l):
        who=l[3] if len(l)>3 else 'narrator';v=V['voices'].get(who);out=P(p,'voice',l[0]+'.wav')
        if any(os.path.exists(x) and os.path.getsize(x)>3000 for x in(out,P(p,'voice','raw',l[0]+'.wav'))):return l[0],'have it'  # for a new take delete the line in voice/ and in voice/raw/
        why='robot voice'
        if k and v:
            import requests
            slow=v['provider'].endswith('v4')
            for i in range(14 if slow else 8):
                try:
                    pace()
                    r=requests.post(V['base']+'/api/tts',headers={'x-api-key':k},json=dict(provider=v['provider'],voice_id=v['voice_id'],model_id=v['model_id'],text=l[1] if slow else re.sub(r'\[[^\]]*\]\s*','',l[1]),speed=v.get('speed',1.0),stability=v.get('stability',.5),similarity_boost=.75,style=v.get('style',0.0),speaker_boost=True),timeout=110)  # only v4 acts out [excited]; v3 reads the word aloud, so it never gets it
                    if r.status_code==429:why='rate limit';time.sleep(8);continue
                    if r.status_code in(401,403):return l[0],'KEY REFUSED'
                    u=r.json().get('audio_url') if r.ok else None
                    if u and u.startswith('https://'):
                        b=requests.get(u,timeout=90);b.raise_for_status()
                        if len(b.content)>3000:open(out,'wb').write(b.content);return l[0],'ok'
                    why=f'HTTP {r.status_code}, no audio'
                except Exception as e:why=type(e).__name__
                time.sleep(14 if slow else 3+3*i)
        elif k:why=f'no voice chosen for "{who}" in config/voices.json'
        s=P(p,'scratch',l[0]+'.wav')
        if not os.path.exists(s):scratch(l,s)
        return l[0],'ROBOT ('+why+')'
    new=set()
    with ThreadPoolExecutor(4) as ex:
        for i,r in ex.map(one,L):
            print(f'{i:>5}  {r}',flush=True)
            if r=='ok':new.add(i);x=P(p,'voice','raw',i+'.wav');os.path.exists(x) and os.remove(x)
    for l in L:
        if l[0] in new or os.path.exists(P(p,'voice','raw',l[0]+'.wav')):tighten(p,l[0],V['voices'].get(l[3] if len(l)>3 else 'narrator'))
    timing(p)
def tighten(p,i,v):
    """v4 acts, but it also stops to breathe. With "tempo" set on a voice, holes inside a line are cut to "hole" seconds and the line runs that much faster at the same pitch. The untouched take stays in voice/raw."""
    import numpy as np
    if not v or not v.get('tempo'):return
    o=P(p,'voice',i+'.wav');r=P(p,'voice','raw',i+'.wav')
    if not os.path.exists(r):os.makedirs(os.path.dirname(r),exist_ok=True);shutil.move(o,r)
    if os.path.exists(o) and os.path.getmtime(o)>=os.path.getmtime(r):return
    a=pcm(r);H=480;n=len(a)//H;e=np.sqrt((a[:n*H].reshape(n,H)**2).mean(1));q=e<.045*e.max();keep=int(v.get('hole',.16)*100);out=[];k=0
    while k<n:
        j=k
        while j<n and q[j]==q[k]:j+=1
        x=a[k*H:j*H]
        if q[k] and j-k>keep and k>0 and j<n:h=keep*H//2;f=np.linspace(1,0,h);x=np.concatenate([x[:h]*f,x[-h:]*f[::-1]])
        out.append(x);k=j
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','48000','-ac','1','-i','-','-af',f"atempo={v['tempo']}",'-c:a','pcm_s16le',o],input=np.concatenate(out).astype(np.float32).tobytes(),check=True)
LIBS=(('/api/elevenlabs-library','elevenlabs','eleven_v3'),('/api/elevenlabs-v4-library','elevenlabs_v4','eleven_v4'))  # the server ignores its search word, and the v4 list can be empty
SAME=dict(old='elderly',elder='elderly',man='male',boy='male',woman='female',lady='female',girl='female',calm='sedate',confident='bold',italian='english-italian')
def voices(a):
    """Reads both libraries completely and filters here. Best match first."""
    import requests
    k=getkey() or sys.exit('No key saved. Run: python studio.py key');b=rd(P(ROOT,'config','voices.json'))['base'];found=[]
    for path,prov,model in LIBS:
        n=0
        for page in range(1,41):
            r=requests.get(b+path,headers={'x-api-key':k},params=dict(page=page,size=30),timeout=40);r.raise_for_status();d=r.json().get('data') or {};l=d.get('list') or []
            n+=len(l);found+=[(v,prov,model) for v in l]
            if not l or not d.get('has_more'):break
        print(f'{path}: {n} voices')
    q=a.search.lower().split()
    def score(v):
        w=re.findall(r'[a-z0-9]+(?:-[a-z]+)*',' '.join(str(v.get(x) or '') for x in('name','gender','age','category','accent','language','locale','description')).lower())
        return sum(any(z.startswith(t) for z in w for t in(x,SAME.get(x,x))) for x in q)
    hit=sorted((x for x in((score(v),v,p,m) for v,p,m in found) if x[0] or not q),key=lambda x:-x[0])
    if not hit:return print(f'No voice matches "{a.search}". Try words such as: male female young middle elderly american british calm. Use "" for the whole list.')
    for s,v,p,m in hit[:a.n]:print(f'{s}/{len(q)} | '+' | '.join(str(v.get(x) or '-') for x in('name','gender','age','category','accent','locale'))+f' | provider: {p} | model_id: {m} | voice_id: {v.get("voice_id")}')
def vfile(p,i):
    a=P(p,'voice',i+'.wav');return a if os.path.exists(a) else P(p,'scratch',i+'.wav')
def pcm(f):
    import numpy as np
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32)
def timing(p):
    import numpy as np
    t=0;o={};real=1
    for k,x,gap,*w in rd(P(p,'lines.json')):
        f=vfile(p,k)
        if not os.path.exists(f):sys.exit(f'No audio for line {k}. Run: python studio.py voice {p}')
        real&=os.sep+'voice'+os.sep in f;a=pcm(f);v=np.where(abs(a)>.024*max(1e-6,abs(a).max()))[0];i,j=v[0]/48000,v[-1]/48000
        t+=gap;e=[float(np.sqrt((a[int(q*1600)+int(i*48000):][:1600]**2).mean())) for q in range(int((j-i)*30)+1)];m=max(e) or 1
        o[k]=dict(env=[round(z/m,2) for z in e],s=round(t,3),e=round(t+j-i,3),a=round(i,3),b=round(j,3),f=os.path.relpath(f,p).replace(os.sep,'/'));t+=j-i
    tail=rd(P(p,'look.json')).get('tail',2.2) if os.path.exists(P(p,'look.json')) else 2.2  # seconds after the last word
    json.dump(dict(L=o,dur=round(t+tail,2)),open(P(p,'timing.json'),'w'));print(f'length {t+tail:.1f} s, voice: '+('real' if real else 'some lines are still the robot voice'))
# ---------- pictures
class H(http.server.SimpleHTTPRequestHandler):
    part='';extensions_map={**http.server.SimpleHTTPRequestHandler.extensions_map,'.js':'text/javascript'}
    def log_message(s,*a):pass
    def translate_path(s,path):  # part folder first, then the episode's shared/ folder, then engine/
        r=path.split('?')[0].lstrip('/') or 'index.html'
        for d in(s.part,P(os.path.dirname(s.part),'shared'),ENG):
            q=os.path.realpath(P(d,*r.split('/')))
            if q.startswith(os.path.realpath(d)+os.sep) and os.path.isfile(q):return q
        return P(ENG,'missing')
GRAB="([t,q])=>{renderAt(t);return document.getElementById('c').toDataURL('image/jpeg',q).split(',')[1]}"
RENDERER="(()=>{const g=document.createElement('canvas').getContext('webgl2');if(!g)return '';const e=g.getExtension('WEBGL_debug_renderer_info');return String(g.getParameter(e?e.UNMASKED_RENDERER_WEBGL:g.RENDERER))})()"
SOFT=re.compile('swiftshader|llvmpipe|softpipe|software|basic render',re.I)
def linuxgl(pw):
    # Linux servers differ: try the graphics card in the two ways Chromium knows, then draw on the processor. The answer is passed on to the helper processes
    if os.environ.get('OOPS_GL'):return os.environ['OOPS_GL'].split('|')
    box=['--no-sandbox'] if os.geteuid()==0 else [];soft=box+['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
    for a in([] if os.environ.get('OOPS_CPU') else [box+['--enable-gpu','--ignore-gpu-blocklist','--use-angle=vulkan','--enable-features=Vulkan','--disable-vulkan-surface'],box+['--enable-gpu','--ignore-gpu-blocklist','--use-angle=gl-egl']]):
        try:
            b=pw.chromium.launch(channel='chromium',headless=True,args=a);n=b.new_page().evaluate(RENDERER);b.close()
            if n and not SOFT.search(n):os.environ['OOPS_GL']='|'.join(a);return a
        except Exception:pass
    os.environ['OOPS_GL']='|'.join(soft);return soft
def browser(pw):
    # Playwright's own browser first, then any other version of it on this PC, then installed Chrome or Edge
    ar=['--enable-gpu','--ignore-gpu-blocklist']+(['--use-angle=d3d11'] if WIN else [])
    if LINUX:ar=linuxgl(pw)
    base=os.path.expandvars(r'%LOCALAPPDATA%\ms-playwright') if WIN else os.path.expanduser('~/Library/Caches/ms-playwright' if platform.system()=='Darwin' else '~/.cache/ms-playwright')
    have=[x for n in('chrome.exe','chrome','Chromium','Google Chrome for Testing') for x in sorted(glob.glob(P(base,'chromium-*','**',n),recursive=True),reverse=True) if os.path.isfile(x)]
    for o in [dict(channel='chromium')]+[dict(executable_path=x,args=['--headless=new']) for x in have]+[dict(channel='chrome'),dict(channel='msedge')]:
        x=o.pop('args',[])
        try:return pw.chromium.launch(headless=True,args=ar+x,**o)
        except Exception as e:last=e
    sys.exit('No browser found. Run: python studio.py setup')
def page(p,w,job):
    import base64
    from playwright.sync_api import sync_playwright
    h=type('HH',(H,),{'part':p});srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),h);threading.Thread(target=srv.serve_forever,daemon=True).start();errs=[]
    with sync_playwright() as pw:
        b=browser(pw);g=b.new_page()
        g.on('pageerror',lambda e:errs.append(str(e)[:900]));g.on('console',lambda m:errs.append(m.text[:300]) if m.type=='error' and 'favicon' not in m.text and '404' not in m.text else None)
        g.goto(f'http://127.0.0.1:{srv.server_port}/index.html?w={w}')
        try:g.wait_for_function('window.READY===true',timeout=90000)
        except Exception:b.close();sys.exit('The scene did not load:\n'+'\n'.join(errs or ['no error text']))
        r=job(g,lambda t,q=.95:base64.b64decode(g.evaluate(GRAB,[t,q])));b.close()
    if errs:print('PAGE ERRORS:\n'+'\n'.join(dict.fromkeys(errs)))
    return r
def sheet(files,out,cols,w):
    from PIL import Image,ImageDraw
    h=w*9//16;im=Image.new('RGB',(cols*w,-(-len(files)//cols)*h))
    for i,(n,f) in enumerate(files):
        x=Image.open(f).resize((w,h));ImageDraw.Draw(x).text((5,4),n,fill=(255,255,0),stroke_width=2,stroke_fill=(0,0,0));im.paste(x,(i%cols*w,i//cols*h))
    im.save(out,quality=88)
def shots(p,g):S=g.evaluate('SHOTS');json.dump(S,open(P(p,'shots.json'),'w'));return S,g.evaluate('DUR')
def stills(a):
    p=part(a.part);d=P(p,'stills');shutil.rmtree(d,ignore_errors=True);os.makedirs(d);only=set(map(int,a.shots.split(','))) if a.shots else None
    def job(g,grab):
        S,dur=shots(p,g);o=[]
        for i,(t,n) in enumerate(S):
            if only and i not in only:continue
            z=S[i+1][0] if i+1<len(S) else dur
            for f in map(float,a.at.split(',')):q=P(d,f'{i:02d}_{int(f*100):02d}.jpg');open(q,'wb').write(grab(t+(z-t)*f,.9));o.append((f'{i} {n[:22]} {f}',q))
        return o
    o=page(p,a.width,job);sheet(o,P(p,'stills.jpg'),a.cols,1950//a.cols);print(f'{len(o)} stills ->',os.path.relpath(P(p,'stills.jpg'),ROOT))
def jobs():return int(os.environ.get('OOPS_JOBS') or (min(3,max(1,(os.cpu_count() or 1)//4)) if 'swiftshader' in os.environ.get('OOPS_GL','') else 3))
def stamp(p,w):  # same stamp = nothing that is drawn has changed, so frames of a stopped render can be used again
    import hashlib
    h=hashlib.md5(str(w).encode())
    for f in sorted(x for d in(p,P(os.path.dirname(p),'shared'),ENG) for e in('js','json','html','png') for x in glob.glob(P(d,'*.'+e)) if os.path.basename(x) not in('shots.json','contact.png','package-lock.json','package.json')):h.update(open(f,'rb').read())
    return h.hexdigest()
def film(p,w,crf,out,q=.95):
    fr=P(p,'frames');k=stamp(p,w);kf=P(p,'frames.key')
    if not(os.path.isdir(fr) and os.path.exists(kf) and open(kf).read()==k):shutil.rmtree(fr,ignore_errors=True);os.makedirs(fr)
    open(kf,'w').write(k)
    for x in glob.glob(P(fr,'*.part')):os.remove(x)
    page(p,320,lambda g,k:shots(p,g));n=int(rd(P(p,'timing.json'))['dur']*30);J=jobs();t0=time.time()
    ps=[subprocess.Popen([sys.executable,P(ROOT,'studio.py'),'_frames',p,str(w),str(n*i//J),str(n*(i+1)//J)]) for i in range(J)];sh(sys.executable,P(ROOT,'tools','mix.py'),p)
    if any(x.wait() for x in ps) or len(os.listdir(fr))!=n:sys.exit('Some frames failed.')
    sh('ffmpeg','-v','error','-y','-framerate','30','-i',P(fr,'%05d.jpg'),'-i',P(p,'mix.wav'),'-vf','format=yuv420p','-c:v','libx264','-preset','medium','-crf',crf,'-c:a','aac','-b:a','256k','-ar','48000','-shortest','-movflags','+faststart',out);shutil.rmtree(fr);os.remove(kf);print(f'{os.path.relpath(out,ROOT)}  ({n} frames, {time.time()-t0:.0f} s)')
def _frames(a):
    def job(g,grab):
        for i in range(a.a,a.b):
            f=P(a.part,'frames',f'{i:05d}.jpg')
            if os.path.exists(f):continue
            open(f+'.part','wb').write(grab((i+.001)/30));os.replace(f+'.part',f)
    page(a.part,a.w,job)
def draft(a):
    p=part(a.part);o=P(p,'draft.mp4');film(p,480,26,o);n=rd(P(p,'timing.json'))['dur'];c=10;r=math.ceil(n*2/c);sh('ffmpeg','-v','error','-y','-i',o,'-vf',f'fps=2,scale=240:-1,tile={c}x{r}','-frames:v','1',P(p,'contact.png'));print('contact sheet ->',os.path.relpath(P(p,'contact.png'),ROOT));check(a)
def render(a):p=part(a.part);film(p,a.width,16,P(p,'final.mp4'));check(a)
def finish(a):
    """Everything that is left of a film: renders the parts that have no Full HD picture yet, one after another, then joins them and adds the music."""
    e=os.path.abspath(a.episode);v=[x for x in sorted(glob.glob(P(e,'[0-9]*'))) if os.path.isfile(P(x,'shots.js'))] or sys.exit('No parts in '+e)
    for i,x in enumerate(v):
        if os.path.exists(P(x,'final.mp4')) and not a.all:print(f'{i+1}/{len(v)} {os.path.basename(x)}: already there');continue
        print(f'{i+1}/{len(v)} {os.path.basename(x)} ({100*i//len(v)}% done)',flush=True);film(x,a.width,16,P(x,'final.mp4'))
    join(a)
def speed(a):
    """How long would a film take on this computer? Draws a few real frames and says which graphics it found."""
    p=P(ROOT,'episodes','04-invisible-one-day','04-cafe')
    for w in(1920,1280,480):
        def job(g,grab):
            t0=time.time();n=0
            while n<40 and time.time()-t0<12:grab(3+n*.7);n+=1
            return g.evaluate(RENDERER),(time.time()-t0)/n
        r,s=page(p,w,job)
        if w==1920:print('graphics:',r,'\n'+('NO GRAPHICS CARD IN USE: everything is drawn on the processor.' if SOFT.search(r) else 'graphics card in use.'))
        print(f'{w} wide: {s:.2f} s a frame, a 10 minute film needs about {s*18000/3600/(1 if SOFT.search(r) else 1.7):.1f} hours',flush=True)
def check(a):
    import numpy as np
    p=part(a.part);f=max((P(p,x) for x in('final.mp4','draft.mp4') if os.path.exists(P(p,x))),key=os.path.getmtime,default=None) or sys.exit('Nothing rendered yet.')
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-vf','scale=96:54,format=gray','-f','rawvideo','-'],capture_output=True).stdout,np.uint8).reshape(-1,54,96).astype(float);d=abs(np.diff(x,axis=0)).mean((1,2))
    l=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','ebur128=peak=true','-vn','-f','null','-'],capture_output=True,text=True,encoding='utf8',errors='ignore').stderr;L=rd(P(p,'lines.json'));miss=[k[0] for k in L if not os.path.exists(P(p,'voice',k[0]+'.wav'))]
    loud=re.findall(r'I: +(-?[0-9.]+)',l)[-1]
    print(os.path.basename(f),f'{len(x)/30:.1f} s | nearly frozen frames {(d<.35).mean()*100:.0f}% (aim under 15) | loudness {loud} LUFS (aim -14 to -15) | robot lines: {", ".join(miss) or "none"}')
    S=rd(P(p,'shots.json'));e=[s[0] for s in S[1:]]+[len(x)/30];q=[f'{i} {s[1]}' for i,(s,z) in enumerate(zip(S,e)) if z-s[0]>.8 and np.median(d[int(s[0]*30)+2:int(z*30)-2])<.3]
    if q:print('  too still:',', '.join(q))
def join(a):
    e=os.path.abspath(a.episode);v=[P(x,'final.mp4') for x in sorted(glob.glob(P(e,'[0-9]*'))) if os.path.isdir(x)];m=[x for x in v if not os.path.exists(x)]
    if m or not v:sys.exit('Not rendered yet: '+', '.join(os.path.relpath(x,ROOT) for x in m))
    t=P(e,'join.txt');open(t,'w',encoding='utf8').write(''.join("file '"+x.replace(os.sep,'/').replace("'","'\\''")+"'\n" for x in v));o=P(e,'EPISODE.mp4');sh('ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',t,'-c','copy','-movflags','+faststart',o);os.remove(t)
    if os.path.exists(P(e,'shared','score.py')):sh(sys.executable,P(ROOT,'tools','score.py'),e)  # background music for the whole film
    print(os.path.relpath(o,ROOT))
if __name__=='__main__':
    ap=argparse.ArgumentParser(description=__doc__,formatter_class=argparse.RawDescriptionHelpFormatter);s=ap.add_subparsers(dest='c',required=True)
    s.add_parser('setup').set_defaults(f=setup);s.add_parser('key').set_defaults(f=key)
    x=s.add_parser('episode');x.add_argument('topic');x.set_defaults(f=episode)
    x=s.add_parser('part');x.add_argument('episode');x.add_argument('name');x.set_defaults(f=newpart)
    x=s.add_parser('voice');x.add_argument('part');x.add_argument('--scratch',action='store_true');x.set_defaults(f=voice)
    x=s.add_parser('voices');x.add_argument('search');x.add_argument('--n',type=int,default=10);x.set_defaults(f=voices)
    x=s.add_parser('stills');x.add_argument('part');x.add_argument('--at',default='.55');x.add_argument('--shots');x.add_argument('--width',type=int,default=960);x.add_argument('--cols',type=int,default=5);x.set_defaults(f=stills)
    for n,f in(('draft',draft),('render',render),('check',check)):
        x=s.add_parser(n);x.add_argument('part');x.set_defaults(f=f)
        if n=='render':x.add_argument('--width',type=int,default=1920)
    s.add_parser('speed').set_defaults(f=speed)
    x=s.add_parser('finish');x.add_argument('episode');x.add_argument('--width',type=int,default=1920);x.add_argument('--all',action='store_true');x.set_defaults(f=finish)
    x=s.add_parser('join');x.add_argument('episode');x.set_defaults(f=join)
    x=s.add_parser('_frames');x.add_argument('part');x.add_argument('w',type=int);x.add_argument('a',type=int);x.add_argument('b',type=int);x.set_defaults(f=_frames)
    a=ap.parse_args();a.f(a)
