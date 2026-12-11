# GPX įrašas -> trasos geometrija (posūkiai kas 2 m + tikras aukštis)
import sys,re,math,json
t=open(sys.argv[1],encoding='utf-8',errors='ignore').read()
pts=[(float(a),float(b),float(e) if e else None) for a,b,e in re.findall(r'<trkpt[^>]*lat="([-\d.]+)"[^>]*lon="([-\d.]+)"[^>]*>(?:\s*<ele>([-\d.]+)</ele>)?',t)]
if not pts: pts=[(float(b),float(a),None) for a,b in re.findall(r'<trkpt[^>]*lon="([-\d.]+)"[^>]*lat="([-\d.]+)"',t)]
la0,lo0=pts[0][0],pts[0][1];R=6371000;xy=[((lo-lo0)*math.cos(math.radians(la0))*math.pi/180*R,(la-la0)*math.pi/180*R,e) for la,lo,e in pts]
# perėmimas kas 2 m
out=[xy[0]];acc=0
for i in range(1,len(xy)):
    x0,y0,e0=out[-1];x1,y1,e1=xy[i];d=math.hypot(x1-x0,y1-y0)
    while d>=2:
        f=2/d;nx,ny=x0+(x1-x0)*f,y0+(y1-y0)*f;ne=(e0+(e1-e0)*f) if e0 is not None and e1 is not None else None;out.append((nx,ny,ne));x0,y0,e0=nx,ny,ne;d=math.hypot(x1-x0,y1-y0)
# kryptis ir kreivumas (išlygintas)
H=[math.atan2(out[i+1][0]-out[i][0],out[i+1][1]-out[i][1]) for i in range(len(out)-1)]
K=[0]*len(H)
for i in range(1,len(H)):
    d=(H[i]-H[i-1]+math.pi)%(2*math.pi)-math.pi;K[i]=d/2
W=9;Ks=[sum(K[max(0,i-W):i+W+1])/len(K[max(0,i-W):i+W+1]) for i in range(len(K))]
seg=[];i=0
while i<len(Ks):
    j=min(len(Ks),i+10);k=sum(Ks[i:j])/(j-i);r=0 if abs(k)<1/900 else round(1/k);
    if seg and seg[-1][1]==r: seg[-1][0]+=(j-i)*2
    else: seg.append([(j-i)*2,r])
    i=j
el=[round(p[2],1) for p in out[::5] if p[2] is not None]
print(json.dumps({'len':len(out)*2,'seg':seg,'elev5':el[:2000]})[:3000]);print('taškų',len(pts),'ilgis m',len(out)*2)
