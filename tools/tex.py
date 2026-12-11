# nuotrauka -> besikartojanti tekstūra (spalva, normalės, šiurkštumas)
import sys,cv2,numpy as np
src,out,size=sys.argv[1],sys.argv[2],int(sys.argv[3]) if len(sys.argv)>3 else 1024
im=cv2.imread(src,cv2.IMREAD_COLOR);h,w=im.shape[:2];s=min(h,w);im=im[(h-s)//2:(h-s)//2+s,(w-s)//2:(w-s)//2+s]
im=cv2.resize(im,(size,size),interpolation=cv2.INTER_AREA).astype(np.float32)
# apšvietimo išlyginimas (pašalina šešėlius/gradientus)
bl=cv2.GaussianBlur(im,(0,0),size/8);mean=im.reshape(-1,3).mean(0);im=np.clip(im/np.maximum(bl,1)*mean,0,255)
# besiūlė: perstumiam per pusę ir sulydom kraštus
sh=np.roll(np.roll(im,size//2,0),size//2,1);x=np.abs(np.linspace(-1,1,size));m=np.clip((1-np.maximum.outer(x,x))*3,0,1)[...,None];tile=im*m+sh*(1-m)
cv2.imwrite(out+'_c.jpg',tile.astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,88])
g=cv2.cvtColor(tile.astype(np.uint8),cv2.COLOR_BGR2GRAY).astype(np.float32)/255;g=g-cv2.GaussianBlur(g,(0,0),size/40)
dx=(np.roll(g,-1,1)-np.roll(g,1,1))*6;dy=(np.roll(g,-1,0)-np.roll(g,1,0))*6;nz=np.ones_like(g);n=np.dstack([-dx,-dy,nz]);n/=np.linalg.norm(n,axis=2,keepdims=True)
cv2.imwrite(out+'_n.jpg',((n[...,::-1]*.5+.5)*255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,90])
r=np.clip(.75+(.5-cv2.GaussianBlur(g,(0,0),2)*2)*.3,0,1);cv2.imwrite(out+'_r.jpg',(r*255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,85])
print('ok',out)
