# python tools/gpt_thumb.py <prompts.json> <out folder> [A,B] [takes]
# Redraws our own 3D thumbnails with ChatGPT's image model through the ElevenChime API. The key stays in the credential store.
# prompts.json: {"common": "...", "A": {"refs": ["file.jpg"], "prompt": "..."}}. Paths are relative to the json file.
import base64,io,json,os,sys,time
from concurrent.futures import ThreadPoolExecutor
import requests
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.dirname(os.path.abspath(__file__))));import studio
J=json.load(open(sys.argv[1],encoding='utf8'));D=os.path.dirname(os.path.abspath(sys.argv[1]));O=sys.argv[2];os.makedirs(O,exist_ok=True);W=sys.argv[3].split(',') if len(sys.argv)>3 else [k for k in J if k!='common'];N=int(sys.argv[4]) if len(sys.argv)>4 else 1
B=studio.rd(os.path.join(studio.ROOT,'config','voices.json'))['base'];H={'x-api-key':studio.getkey() or sys.exit('No key saved. Run: python studio.py key')}
def ref(f):
    im=Image.open(os.path.join(D,f)).convert('RGB');im.thumbnail((1280,720));b=io.BytesIO();im.save(b,'JPEG',quality=90);return 'data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()
def go(a):
    k,n=a;t0=time.time()
    for w in range(6):  # the server is sometimes down for a minute (502)
        for m in('gpt-image-2-6','gpt-image-2-5','gpt-image-2'):  # newest first, the next one if it is down for maintenance
            r=requests.post(B+'/api/generate-deepai',headers=H,json=dict(prompt=J[k]['prompt']+'\n\n'+J['common'],style_id=m,aspect_ratio='16:9',upscale_4x=False,reference_images=[ref(f) for f in J[k]['refs']]),timeout=90);d=r.json() if 'json' in r.headers.get('content-type','') else {};i=d.get('log_id')
            if i or not d.get('is_model_maintenance'):break
        if i or r.status_code<500 or d:break
        time.sleep(15)
    if not i:return k,n,m,'not started',r.status_code,{x:str(y)[:200] for x,y in d.items()}
    while time.time()-t0<280:
        time.sleep(5)
        try:s=requests.post(B+'/api/check-image-job',headers=H,json={'log_id':i},timeout=40).json()
        except (requests.RequestException,ValueError):continue  # one bad answer is not a failed picture
        if s.get('status')=='ready':
            q=Image.open(io.BytesIO(requests.get(requests.compat.urljoin(B,s['urls'][0]),timeout=90).content)).convert('RGB');f=os.path.join(O,f'{k}{n}.png');q.save(f);return k,n,m,'ok',q.size,f'{time.time()-t0:.0f} s','images left: '+str(s.get('image_remaining'))
        if s.get('status')=='failed':return k,n,m,'failed',{x:str(y)[:200] for x,y in s.items()}
    return k,n,'still running',i
with ThreadPoolExecutor(3) as e:
    for r in e.map(go,[(k,n) for k in W for n in range(1,N+1)]):print(*r,flush=True)
