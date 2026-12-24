# The thoughts are the hero's own voice with a small, soft echo, so nobody takes them for speech. Run once after recording.
import glob,json,os,subprocess
E=os.path.dirname(os.path.abspath(__file__))
for f in glob.glob(E+'/[0-9]*/lines.json'):
    p=os.path.dirname(f)
    for l in json.load(open(f,encoding='utf8')):
        w=f'{p}/voice/{l[0]}.wav';m=f'{p}/voice/{l[0]}.echo'
        if l[3:]==['think'] and os.path.exists(w) and not(os.path.exists(m) and os.path.getmtime(m)>=os.path.getmtime(w)):
            subprocess.run(['ffmpeg','-v','error','-y','-i',w,'-af','highpass=f=170,aecho=0.85:0.75:55|95:0.26|0.16,volume=1.05','-t',str(float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',w],capture_output=True,text=True).stdout)+.05),'-c:a','pcm_s16le',w+'.tmp.wav'],check=True);os.replace(w+'.tmp.wav',w);open(m,'w').close();print(os.path.basename(p),l[0])
