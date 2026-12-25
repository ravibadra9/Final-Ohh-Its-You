# You at five: the hero's own voice, a little higher. Run once after recording.
import glob,json,os,subprocess
E=os.path.dirname(os.path.abspath(__file__))
for f in glob.glob(E+'/[0-9]*/lines.json'):
    p=os.path.dirname(f)
    for l in json.load(open(f,encoding='utf8')):
        w=f'{p}/voice/{l[0]}.wav';m=f'{p}/voice/{l[0]}.kid'
        if l[3:]==['kid'] and os.path.exists(w) and not(os.path.exists(m) and os.path.getmtime(m)>=os.path.getmtime(w)):
            r=int(subprocess.run(['ffprobe','-v','error','-show_entries','stream=sample_rate','-of','csv=p=0',w],capture_output=True,text=True).stdout.strip().strip(','));k=1.30
            subprocess.run(['ffmpeg','-v','error','-y','-i',w,'-af',f'asetrate={int(r*k)},aresample={r},atempo={1/k:.5f}','-c:a','pcm_s16le',w+'.tmp.wav'],check=True);os.replace(w+'.tmp.wav',w);open(m,'w').close();print(os.path.basename(p),l[0])
