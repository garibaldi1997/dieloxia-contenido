import json,pathlib
R=pathlib.Path(__file__).parent; V=1.05
# (n, inicio)
N={5:'5b',8:'8b'}
I=[(1,.15),(2,None),(3,None),(4,None),(5,None),(6,None),(7,None),(8,None)]
GAP={2:.35,3:.4,4:1.75,5:.55,6:.55,7:1.0,8:.75}
T=0;F=[]
for n,s in I:
    W=json.load(open(R/f'voz/dx01-lun-{N.get(n,n)}.json')); t0=s if s is not None else T+GAP[n]-W[0]['t']/V
    w=[dict(w=x['w'],t=round(t0+x['t']/V,3),e=round(t0+(x['t']+x['d'])/V,3)) for x in W]; F.append(dict(n=n,t=round(t0,3),e=w[-1]['e'],w=w)); T=w[-1]['e']
cierre=T+.75; dur=round(cierre+4.1,2)
json.dump(dict(frases=F,cierre=cierre,dur=dur,vel=V),open(R/'web/tiempos.json','w'),ensure_ascii=False)
for f in F: print(f['n'],f['t'],f['e'],' '.join(x['w'] for x in f['w']))
print('cierre',cierre,'dur',dur)
