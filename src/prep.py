import cv2,numpy as np,base64,json
R='/home/claude/dl/raw/';out={}
def enc(n,im,q):
    b=cv2.imencode('.jpg',im,[cv2.IMWRITE_JPEG_QUALITY,q,cv2.IMWRITE_JPEG_PROGRESSIVE,1])[1].tobytes();out[n]='data:image/jpeg;base64,'+base64.b64encode(b).decode();print(n,im.shape,len(b)//1024,'KB')
def sun(n,im):
    g=cv2.GaussianBlur(im.astype(np.float32).sum(2)if im.ndim==3 else im,(0,0),im.shape[1]/60);y,x=np.unravel_index(g[:int(im.shape[0]*.49)].argmax(),g[:int(im.shape[0]*.49)].shape);print(n,'sun u',x/im.shape[1],'el',90-180*y/im.shape[0])
s=cv2.imread(R+'devspruit_sunrise_4k.hdr.jpg');sun('t',s);enc('skyT',s[:1126],84)   # frac .55
def hol(im,u0,u1,v0,v1):
    h,w=im.shape[:2];n=int(((u1-u0)%1)*w)
    a,b=int(u0*w),int(u1*w)
    for y in range(int(v0*h),int(v1*h)):
        A=im[y,[(a-k)%w for k in range(1,8)]].mean(0);B=im[y,[(b+k)%w for k in range(1,8)]].mean(0)
        for i in range(n): t=i/n;t=t*t*(3-2*t);im[y,(a+i)%w]=A*(1-t)+B*t
def tm(p,e,sat,wb):
    im=cv2.imread(R+p,cv2.IMREAD_UNCHANGED)[...,:3].astype(np.float32);return im
v=tm('venice_sunset_1k.hdr',1,1,1);hol(v,.84,.26,.26,.5);sun('v',v)
b=tm('blouberg_sunrise_2_1k.hdr',1,1,1);hol(b,.165,.24,.38,.5);hol(b,.89,.005,.40,.5);sun('m',b)
def fin(im,e,g,sat):
    m=np.median(im[:400]);x=im/m*e;x=x*(1+x/9)/(1+x);x=np.clip(x,0,1)**(1/g);gr=x.mean(2,keepdims=True);x=np.clip(gr+(x-gr)*sat,0,1)
    x=x[:282];x=cv2.resize(x,(2048,564),interpolation=cv2.INTER_CUBIC);x=x+np.random.normal(0,.006,x.shape);return (np.clip(x,0,1)*255).astype(np.uint8)
V=fin(v,.5,2.0,1.35)
el=np.linspace(0,1,V.shape[0])[:,None,None];warm=np.array([.62,.82,1.12]) # bgr
V=np.clip(V*(1-el*.0)*( (1-el**2)*np.array([1.02,.86,.82])+el**2*warm),0,255).astype(np.uint8)
enc('skyV',V,88);M=fin(b,.62,2.1,1.5);enc('skyM',M,88)
g=cv2.imread(R+'b_grass.png');enc('grass',g,80);enc('water',cv2.resize(cv2.imread(R+'waternormals.jpg'),(512,512)),82)
enc('brick',cv2.resize(cv2.imread(R+'brick_diffuse.jpg'),(512,512)),80)
open('tex.js','w').write('window.TEX='+json.dumps(out)+';')
cv2.imwrite('/home/claude/sheet.jpg',np.vstack([cv2.resize(x,(1200,330)) for x in (s[:1126],V,M)]))
