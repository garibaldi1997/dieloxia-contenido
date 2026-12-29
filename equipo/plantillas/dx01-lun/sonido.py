import json,subprocess,wave,pathlib,numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
A=pathlib.Path(__file__).parent;SR=44100;rng=np.random.default_rng(12);J=json.load(open(A/'web/tiempos.json'));E=json.load(open(A/'ev.json'));V=J['vel'];N=int(J['dur']*SR);tt=np.arange(N)/SR
def bp(x,a,b,o=2):return sosfilt(butter(o,[a,b],'band',fs=SR,output='sos'),x)
def lp(x,a,o=2):return sosfilt(butter(o,a,'low',fs=SR,output='sos'),x)
def hp(x,a,o=2):return sosfilt(butter(o,a,'high',fs=SR,output='sos'),x)
nz=lambda n:rng.standard_normal(n)
fx=np.zeros((N,2));voz=np.zeros((N,2))
def pon(b,t,s,g=1,p=0):
    i=int(t*SR)
    if i<0 or i>=N:return
    m=min(len(s),N-i);b[i:i+m,0]+=s[:m]*g*np.cos((p+1)*np.pi/4)*1.41;b[i:i+m,1]+=s[:m]*g*np.sin((p+1)*np.pi/4)*1.41
ir=lp(nz(int(.22*SR))*np.exp(-np.arange(int(.22*SR))/SR/.045),5000);ir/=np.sqrt((ir**2).sum())
for f in J['frases']:
    a=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',str(A/f"voz/dx01-lun-{ {5:'5b',8:'8b'}.get(f['n'],f['n']) }.mp3"),'-af',f'atempo={V}','-ac','1','-ar',str(SR),'-f','f32le','-']),np.float32).astype(float)
    a=hp(a,85);a/=np.sqrt((a[abs(a)>.01]**2).mean())
    if f['n'] in(5,7):   # el cliente: se oye como nota de voz
        a=bp(a,330,3600,3);a=np.tanh(a*1.6)*.085/np.sqrt((np.tanh(a*1.6)[abs(a)>.05]**2).mean());p=.18
    else:a=np.tanh(a*.9)/.9*.1;a=a+fftconvolve(a,ir)[:len(a)]*.10;p=-.04
    pon(voz,f['t'],a,1,p)
def env(n,a,d):u=np.arange(n)/SR;return np.minimum(u/a,1)*np.exp(-u/d)
def impresora(d,k):   # rollo que sale a tirones
    n=int(d*SR);u=np.arange(n)/SR;g=(np.sin(2*np.pi*k/d*u-1.5)*.5+.5)**.7;return (bp(nz(n),1100,5200)*.5+np.sign(np.sin(2*np.pi*182*u))*.10+np.sin(2*np.pi*364*u)*.10)*g*np.clip(np.minimum(u,d-u)/.012,0,1)
def bip(fr=1568,d=.09):n=int(.3*SR);u=np.arange(n)/SR;return (np.sin(2*np.pi*fr*u)+.3*np.sin(4*np.pi*fr*u))*np.clip((d-u)/.02,0,1)*np.minimum(u/.003,1)
def hoja():n=int(.2*SR);return bp(nz(n),900+rng.random()*900,7000)*env(n,.012,.035+rng.random()*.03)+lp(nz(n),240)*env(n,.002,.03)*1.6
def golpe():n=int(.35*SR);u=np.arange(n)/SR;return np.sin(2*np.pi*(120*np.exp(-u*9)+48)*u)*np.exp(-u/.07)*1.4+bp(nz(n),400,3000)*env(n,.001,.018)*1.2
def rasga():n=int(.26*SR);u=np.arange(n)/SR;return bp(nz(n),1800,9000)*(.5+.5*rng.random(n//600+1).repeat(600)[:n])*np.sin(np.pi*u/.26)**.6
# maquina de coser: puntadas en rafagas
def coser(t0,d,v,g):
    t=t0;k=0
    while t<t0+d:
        n=int(.06*SR);u=np.arange(n)/SR;s=np.sin(2*np.pi*(95 if k%2 else 118)*u)*np.exp(-u/.016)+bp(nz(n),1700,5200)*env(n,.0008,.006)*.8
        pon(fx,t,s,g*(1 if k%2 else .75),.45);r=min(1,(t-t0)/.35+.3);t+=1/(v*r);k+=1
for i in range(7):pon(fx,i*.17+.05,impresora(.13,1),.05);pon(fx,i*.17+.05,bip(1568 if i<6 else 2093,.05),.018)
for a,d in((1.75,1.0),(3.2,1.2),(5.9,.75),(8.5,.7)):coser(a,d,17,.045)
pon(fx,E['t123'][0]-.78,rasga(),.10)
for t in E['t123']:pon(fx,t-.32,impresora(.36,3),.075);pon(fx,t-.36,bip(),.03)
c0,c1=E['cae0'],E['cae1']
for i in range(1,42):
    t=E['TI'][i-1];pon(fx,t,impresora(.07,1),.045);pon(fx,t+.26,hoja(),.075,(rng.random()-.5)*.9)
    if i%2:pon(fx,t,bip(1568,.03),.011)
pon(fx,c1+.05,bip(2093,.16),.03)
n=int(.12*SR);pon(fx,E['noche'],bp(nz(n),900,4200)*env(n,.0006,.007),.22,.4)   # apagador
pon(fx,E['asoma'],hoja(),.08);pon(fx,E['saca'],hoja(),.10);pon(fx,E['saca']+.12,bp(nz(int(.5*SR)),1200,6000)*np.sin(np.pi*np.linspace(0,1,int(.5*SR))),.035);pon(fx,E['saca']+.55,hoja(),.06)
pon(fx,E['sel']+.03,golpe(),.17)
pon(fx,E['imp']-.06,bip(1175,.14),.034);pon(fx,E['imp'],impresora(.85,7),.075);pon(fx,E['imp']+1.05,hoja(),.09)
for i in range(11):pon(fx,E['tapa']+.12+i*.1+.3,hoja(),.07+.004*i,(rng.random()-.5)*.8)
pon(fx,E['cie'],bp(nz(int(.6*SR)),500,4200)*np.sin(np.pi*np.linspace(0,1,int(.6*SR)))**2,.06);pon(fx,E['cie']+.62,hoja(),.12);pon(fx,E['cie']+.66,golpe(),.05)
# ambiente: taller de dia con calle; de noche refri y grillos
nt=np.clip((tt-E['noche'])/.15,0,1);dia=(lp(nz(N),520)*.011+bp(nz(N),500,2300,1)*.0016)*(1-.8*nt)
gr=np.sin(2*np.pi*4350*tt)*np.clip(np.sin(2*np.pi*31*tt),0,1)*(np.sin(2*np.pi*.83*tt)>.25)*.0032*nt;hum=(np.sin(2*np.pi*120*tt)*.0035+np.sin(2*np.pi*60*tt)*.004)*nt
am=np.stack([dia+hum+gr*.6,np.roll(dia,1500)+hum+gr*1.3],1)
m=(voz+fx+am)*np.clip((J['dur']-tt)/.4,0,1)[:,None]
with wave.open(str(A/'cruda.wav'),'wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(m*1.3,-1,1)*32767).astype(np.int16).tobytes())
subprocess.run(['ffmpeg','-v','error','-y','-i',str(A/'cruda.wav'),'-af','acompressor=threshold=-19dB:ratio=2:attack=10:release=160',str(A/'c2.wav')],check=True)
g=0
for _ in range(3):
    r=subprocess.run(['ffmpeg','-i',str(A/'c2.wav'),'-af',f'volume={g}dB,alimiter=limit=.84:level=0,ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr;I=float(r.rsplit('I:',1)[1].split()[0]);print(g,I,r.rsplit('Peak:',1)[1].split()[0]);g+=-14-I
subprocess.run(['ffmpeg','-v','error','-y','-i',str(A/'c2.wav'),'-af',f'volume={g}dB,alimiter=limit=.84:level=0','-ar','44100',str(A/'mezcla.wav')],check=True)
