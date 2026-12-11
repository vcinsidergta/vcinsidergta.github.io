# variklio įrašas -> švarūs sluoksniai skirtingiems sūkiams (tuščia eiga ... aukšti)
import sys,subprocess,numpy as np,wave
src,out=sys.argv[1],sys.argv[2]
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',src,'-ac','1','-ar','44100','-af','highpass=f=40,loudnorm','/tmp/_e.wav'],check=True)
w=wave.open('/tmp/_e.wav');a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768;sr=44100
# randam stabiliausią 1 s atkarpą (tuščia eiga)
win=sr;best=None
for st in range(0,max(1,len(a)-win),sr//4):
    seg=a[st:st+win];e=np.sqrt((seg**2).mean());v=np.std([np.sqrt((seg[k:k+2205]**2).mean()) for k in range(0,win-2205,2205)])/max(e,1e-6)
    if e>.02 and (best is None or v<best[0]): best=(v,st)
st=best[1] if best else 0;seg=a[st:st+win]
# kilpa su sulydytais galais
f=2205;loop=seg[:-f].copy();loop[:f]=loop[:f]*np.linspace(0,1,f)+seg[-f:]*np.linspace(1,0,f)
for name,rate in [('idle',1.0),('low',1.45),('mid',2.1),('high',3.0)]:
    n=int(len(loop)/rate);x=np.interp(np.linspace(0,len(loop)-1,n),np.arange(len(loop)),loop)
    with wave.open(f'{out}_{name}.wav','wb') as o:o.setnchannels(1);o.setsampwidth(2);o.setframerate(sr);o.writeframes((np.clip(x,-1,1)*32767).astype(np.int16).tobytes())
print('ok')
