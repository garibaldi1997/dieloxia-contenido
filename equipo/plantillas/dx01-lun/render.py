import functools,http.server,multiprocessing as mp,pathlib,shutil,subprocess,sys,threading,json
A=pathlib.Path(__file__).resolve().parent;FPS=30;N=2
def tanda(a):
    pt,fr,idx=a
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium' if pathlib.Path('/opt/pw-browsers/chromium').is_file() else None,args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page(viewport=dict(width=1080,height=1920))
        pg.on('pageerror',lambda e:print('ERR',e));pg.on('console',lambda m:print(m.text) if m.type=='error' else None);pg.goto(f'http://127.0.0.1:{pt}/index.html');pg.wait_for_function('window.LISTO',timeout=180000)
        for i,t in idx: pg.evaluate(f'render({t})');pg.screenshot(path=f'{fr}/f{i:05d}.jpg',type='jpeg',quality=95,timeout=120000)
        ev=pg.evaluate('EV');b.close()
    return ev
if __name__=='__main__':
    pr=[float(x) for x in sys.argv[1:] if x[0]!='-'];fr=A/('prueba' if pr else 'frames');R='--sigue' in sys.argv;(None if R else shutil.rmtree(fr,ignore_errors=True));fr.mkdir(exist_ok=True)
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(s,*a):pass
    s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=str(A/'web')));threading.Thread(target=s.serve_forever,daemon=True).start()
    d=json.load(open(A/'web/tiempos.json'))['dur'];L=list(enumerate(pr or [i/FPS for i in range(round(d*FPS))]));L=[x for x in L if not (R and (fr/f'f{x[0]:05d}.jpg').exists())]
    with mp.get_context('spawn').Pool(N) as po: ev=po.map(tanda,[(s.server_port,str(fr),L[k::N]) for k in range(N)])[0]
    json.dump(ev,open(A/'ev.json','w'))
    if pr:
        from PIL import Image
        c=5;w,h=360,640;H=Image.new('RGB',(w*c,h*((len(pr)+c-1)//c)))
        for i in range(len(pr)):H.paste(Image.open(fr/f'f{i:05d}.jpg').resize((w,h)),(i%c*w,i//c*h))
        H.save(A/'hoja.jpg',quality=88)
