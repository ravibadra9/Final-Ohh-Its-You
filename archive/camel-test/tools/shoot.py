import sys,os,http.server,threading,functools,time,json,base64
from playwright.sync_api import sync_playwright
root,mode=sys.argv[1],sys.argv[2]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
H.extensions_map['.js']='text/javascript'
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=root));threading.Thread(target=srv.serve_forever,daemon=True).start()
w=int(os.environ.get('W','1280'))
with sync_playwright() as p:
    b=p.chromium.launch(headless=True,executable_path=os.environ['CHX'],args=['--headless=new','--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist'])
    pg=b.new_page();pg.on('console',lambda m:print('LOG',m.text[:300]) if m.type in('error','warning') and 'ReadPixels' not in m.text else None);pg.on('pageerror',lambda e:print('ERR',str(e)[:900]))
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?w={w}');pg.wait_for_function('window.READY===true',timeout=60000)
    grab="([t,q])=>{renderAt(t);return document.getElementById('c').toDataURL('image/jpeg',q).split(',')[1]}"
    if mode=='stills':
        out=sys.argv[3];os.makedirs(out,exist_ok=True)
        print(pg.evaluate("(()=>{const g=document.getElementById('c').getContext('webgl2');const e=g.getExtension('WEBGL_debug_renderer_info');return g.getParameter(e.UNMASKED_RENDERER_WEBGL)})()"))
        for t in map(float,sys.argv[4].split(',')):
            s=time.time();open(f'{out}/{t:06.2f}.jpg','wb').write(base64.b64decode(pg.evaluate(grab,[t,.93])));print(t,round(time.time()-s,2))
    else:
        out,a,z,fps=sys.argv[3],int(sys.argv[4]),int(sys.argv[5]),int(sys.argv[6]);os.makedirs(out,exist_ok=True);s=time.time()
        for i in range(a,z): open(f'{out}/{i:05d}.jpg','wb').write(base64.b64decode(pg.evaluate(grab,[(i+.001)/fps,.95])))
        print('done',a,z,round(time.time()-s,1))
    b.close()
