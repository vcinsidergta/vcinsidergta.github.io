// ---------- trasos ----------
const STAGES={
 trakai:{name:'Semeliškių kelias',sub:'Trakai – Padvarionys – Semeliškės, kelias 4709',seed:11,sky:'sky_citrus_orchard',sunU:0.704,sunAz:1.15,sunEl:0.265,lift:0,ca:0.3,skyI:.72,sunC:'#ffd9a0',sunI:4.2,hemi:['#b8cfe8','#7b7a48',1.25],fog:'#b9b8ab',fogD:.0027,hill:15,bias:.5,hilly:8,vmax:47,
  seg:[[200,0],[120,220],[100,-170],[140,0],[140,130],[100,-100],[100,110],[120,-150],[180,0],[110,90],[110,-88],[120,0],[160,180],[110,-85],[100,85],[120,-120],[170,0],[130,150],[120,-120],[110,95],[90,-95],[240,0]],
  waters:[{s0:170,s1:620,side:1,a:15,b:260,d:2.2},{s0:1180,s1:1480,side:-1,a:17,b:230,d:2.4},{s0:2230,s1:2460,side:1,a:22,b:200,d:2.6}],
  trees:{n:8500,mix:[['pine',.52],['birch',.24],['spruce',.24]],open:[[-99,120],[1500,1640]],openD:.1},tint:[['#93a04d','#7a8f3c'],['#8a7d4d']]},
 vilnius:{name:'Vilniaus krantinė',sub:'Arsenalo – Žygimantų – Goštauto g.',seed:23,city:true,sky:'sky_kloppenheim_06',sunU:0.607,sunAz:1.25,sunEl:0.137,lift:0,ca:0.25,skyI:1.05,sunC:'#ffb070',sunI:3.6,hemi:['#b4b8e4','#8a7068',1.75],fog:'#c9a8a4',fogD:.0026,hill:3,bias:0,hilly:2,vmax:38,
  pts:VLN.p,lm:VLN.lm,
  waters:[{s0:-40,s1:2960,side:1,a:11.5,b:100,d:2}],bumps:[{s:260,x:-170,r:66,h:40},{s:30,x:-250,r:80,h:40}],
  trees:{n:1000,mix:[['lime',.85],['birch',.15]],open:[],openD:1},tint:[['#86994c','#78904a'],['#78904a']]},
 moletai:{name:'Molėtų plentas',sub:'Pro ežerus, A14 iki Molėtų',seed:37,sky:'sky_sunflowers',sunU:0.6,sunAz:-1.5,sunEl:0.752,lift:0,ca:0.12,skyI:.74,sunC:'#fff0d2',sunI:4.4,hemi:['#c3d6f0','#75743f',1.05],fog:'#d3d6d6',fogD:.0021,hill:19,bias:.4,hilly:11,vmax:50,
  seg:[[220,0],[200,320],[180,-260],[160,0],[220,-300],[180,220],[160,-190],[200,0],[220,260],[200,-210],[160,180],[160,0],[240,-280],[180,200],[180,-230],[200,0],[200,240],[160,-190],[260,0]],
  waters:[{s0:560,s1:900,side:-1,a:18,b:240,d:2.4},{s0:1500,s1:1850,side:1,a:17,b:260,d:2.4},{s0:2500,s1:2750,side:-1,a:20,b:240,d:2.4}],bumps:[{s:2150,x:-85,r:60,h:14}],
  trees:{n:6500,mix:[['birch',.5],['pine',.25],['spruce',.25]],open:[[-99,160],[940,1260],[1950,2300],[2900,3300]],openD:.12},tint:[['#a5a654','#8d9c45'],['#b7a75c']]},
 pajuris:{name:'Pajūrio kelias',sub:'Smiltynė – Juodkrantė – Nida, kelias 167',seed:53,coast:true,sky:'sky_hilly_terrain_01',sunU:0.6,sunAz:1.3,sunEl:0.199,lift:0,ca:0.35,skyI:.6,sunC:'#ffe2b0',sunI:4.2,hemi:['#c4dcf2','#8a8258',1.2],fog:'#cbd9e2',fogD:.0017,hill:11,bias:.7,hilly:7,vmax:48,
  seg:[[220,0],[140,260],[120,-180],[180,0],[150,-210],[150,170],[130,0],[120,130],[110,-120],[160,0],[180,240],[140,-150],[150,0],[110,115],[110,-130],[170,0],[160,-220],[140,160],[160,0],[130,-140],[120,150],[240,0]],
  waters:[],view:[[90,430],[760,1130],[1480,1840],[2300,2720],[2960,3400]],
  trees:{n:9500,mix:[['pine',.8],['birch',.07],['spruce',.13]],open:[],openD:1},tint:[['#8f9a55','#7d8a48'],['#a08c5a']]},

 ginuciai:{name:'Ginučių miško trasa',sub:'Ginučių malūnas – Ignalinos miškai, žvyrkelis',seed:71,forest:true,sky:'sky_kloofendal_48d_partly_cloudy',sunU:0.595,sunAz:1.0,sunEl:0.836,lift:0,ca:0.1,skyI:.7,sunC:'#ffe0ae',sunI:4.3,hemi:['#b7cbe0','#5f6238',1.2],fog:'#aeb4a2',fogD:.0042,hill:17,bias:.35,hilly:11,roll:1.1,vmax:44,
  seg:[[180,0],[110,140],[90,-100],[130,0],[100,85],[110,-95],[90,110],[140,0],[120,-130],[100,90],[80,-75],[120,0],[130,120],[90,-85],[90,90],[160,0],[120,-110],[90,80],[110,-120],[130,0],[100,100],[120,-90],[140,0],[110,110],[100,-130],[200,0]],
  grav:[[-200,9999]],jumps:[{s:452,l:16,h:1.15,d:12},{s:1316,l:16,h:1.3,d:12},{s:1728,l:14,h:1,d:10},{s:1792,l:16,h:1.35,d:12},{s:2588,l:18,h:1.55,d:14},{s:2922,l:16,h:1.2,d:12}],rail:[884,2228],
  waters:[{s0:110,s1:330,side:1,a:17,b:150,d:2}],trees:{n:12500,mix:[['pine',.46],['spruce',.36],['birch',.18]],open:[],openD:1},tint:[['#6f8040','#5f7338'],['#7d7a45']]},
 labanoras:{name:'Labanoro giria',sub:'Asfaltas ir žvyrkelis, Labanoras – Kaltanėnai',seed:83,forest:true,sky:'sky_autumn_field',sunU:0.601,sunAz:-1.2,sunEl:0.508,lift:0,ca:0.35,skyI:.7,sunC:'#fff0d0',sunI:4.3,hemi:['#c0d4ec','#666a3c',1.1],fog:'#bcc6c0',fogD:.0034,hill:14,bias:.35,hilly:10,roll:.6,vmax:47,
  seg:[[220,0],[140,200],[120,-150],[160,0],[130,-180],[120,110],[110,-100],[150,0],[140,160],[100,-90],[120,0],[160,-220],[120,120],[110,-110],[150,0],[140,170],[130,-140],[120,0],[110,100],[120,-130],[150,0],[130,160],[240,0]],
  grav:[[400,980],[1400,2080],[2460,2840]],jumps:[{s:580,l:16,h:1.15,d:12},{s:1462,l:16,h:1.25,d:12},{s:1988,l:16,h:1.3,d:12},{s:2748,l:18,h:1.45,d:14}],rail:[1084],
  waters:[],trees:{n:12000,mix:[['pine',.6],['birch',.2],['spruce',.2]],open:[],openD:1},tint:[['#6f8040','#5f7338'],['#7d7a45']]},

 zemaitija:{name:'Žemaitijos kalvos',sub:'Plungė – Plateliai – Telšiai, kalvotas plentas',seed:97,sky:'sky_citrus_orchard_road',sunU:0.581,sunAz:.9,sunEl:0.796,lift:0,ca:0.15,skyI:.7,sunC:'#ffdcae',sunI:4.2,hemi:['#b7cce6','#717443',1.2],fog:'#bcbfb4',fogD:.0024,hill:34,bias:.45,hilly:15,vmax:48,
  seg:[[220,0],[150,230],[130,-190],[180,0],[140,-200],[150,170],[120,0],[150,240],[120,-150],[200,0],[150,-210],[130,160],[160,0],[140,190],[120,-140],[180,0],[150,-230],[130,170],[240,0]],
  waters:[{s0:520,s1:900,side:-1,a:19,b:260,d:2.4},{s0:1900,s1:2200,side:1,a:20,b:220,d:2.4}],jumps:[{s:1210,l:26,h:1.6,d:20},{s:2470,l:28,h:1.8,d:22}],
  trees:{n:7600,mix:[['spruce',.42],['birch',.36],['pine',.22]],open:[[-99,140],[1000,1350],[2250,2500]],openD:.12},tint:[['#97a454','#82953f'],['#a99b58']]},
 dzukija:{name:'Dzūkijos smėlynai',sub:'Marcinkonys – Zervynos – Merkinė, smėlio keliai',seed:113,forest:true,sand:true,sky:'sky_qwantani_afternoon',sunU:0.6,sunAz:1.4,sunEl:0.713,lift:0,ca:0.3,skyI:.74,sunC:'#ffe6b8',sunI:4.4,hemi:['#c2d4e6','#7c7448',1.15],fog:'#c4c0aa',fogD:.0032,hill:12,bias:.3,hilly:9,roll:.9,vmax:42,
  seg:[[180,0],[120,150],[100,-110],[140,0],[110,95],[120,-120],[100,100],[150,0],[110,-140],[100,85],[90,-80],[140,0],[120,130],[100,-95],[110,100],[170,0],[120,-110],[100,90],[120,-115],[140,0],[110,105],[230,0]],
  grav:[[-200,9999]],jumps:[{s:520,l:16,h:1.2,d:12},{s:1180,l:16,h:1.35,d:12},{s:1650,l:14,h:1.05,d:10},{s:2330,l:18,h:1.5,d:14}],rail:[1890],
  waters:[{s0:700,s1:900,side:1,a:16,b:120,d:1.6}],trees:{n:11500,mix:[['pine',.82],['birch',.12],['spruce',.06]],open:[],openD:1},tint:[['#9a9a58','#8a8a48'],['#b9a874']]},
};
let S=null; // aktyvi trasa
// žvyrkelio ruožai
const isGrav=s=>!!S.grav&&S.grav.some(g=>s>=g[0]&&s<g[1]);
const DS=2;
function buildRoad(st){
 let k,n,x,y,z,h;
 if(st.pts){const P=st.pts,X=[],Z=[];for(let i=0;i<P.length-1;i++)for(const t of[0,.5]){X.push(lerp(P[i][0],P[i+1][0],t));Z.push(lerp(P[i][1],P[i+1][1],t))}const m=X.length,ux=(X[m-1]-X[m-9])/16,uz=(Z[m-1]-Z[m-9])/16;for(let i=1;i<=125;i++){X.push(X[m-1]+ux*2*i);Z.push(Z[m-1]+uz*2*i)}n=X.length;x=Float32Array.from(X);z=Float32Array.from(Z);y=new Float32Array(n);h=new Float32Array(n);k=new Array(n).fill(0);let H=0;for(let i=0;i<n;i++){const a=Math.max(0,i-1),b=Math.min(n-1,i+1);let q=Math.atan2(X[b]-X[a],-(Z[b]-Z[a]));q+=Math.round((H-q)/TAU)*TAU;H=h[i]=q;y[i]=st.hilly*.3*Math.sin(i/80)}for(let i=2;i<n-2;i++)k[i]=(h[i+2]-h[i-2])/(4*DS);for(let q=0;q<2;q++)k=k.map((v,i)=>{let s=0;for(let j=-4;j<=4;j++)s+=k[clamp(i+j,0,n-1)];return s/9})}
 else{const ks=[];for(const[l,r]of st.seg)for(let i=0;i<l/DS;i++)ks.push(r?1/r:0);for(let i=0;i<160/DS;i++)ks.push(0);
 k=ks;for(let q=0;q<2;q++){const W=7,o=[];for(let i=0;i<k.length;i++){let s=0;for(let j=-W;j<=W;j++)s+=k[clamp(i+j,0,k.length-1)];o.push(s/(2*W+1))}k=o}
 n=k.length;x=new Float32Array(n);y=new Float32Array(n);z=new Float32Array(n);h=new Float32Array(n);let X=0,Z=0,H=0;
 for(let i=0;i<n;i++){x[i]=X;z[i]=Z;h[i]=H;const s=i*DS;y[i]=st.hilly*(Math.sin(s/113+st.seed)*.34+Math.sin(s/61+st.seed*2)*.14+Math.sin(s/247)*.5)*sm(30,170,s);H+=k[i]*DS;X+=Math.sin(H)*DS;Z-=Math.cos(H)*DS}}
 for(let i=0;i<n;i++){const s=i*DS;if(st.roll)y[i]+=st.roll*Math.sin(s/27+st.seed)*Math.sin(s/90)*sm(60,200,s);for(const j of st.jumps||[]){if(s>j.s-j.l&&s<=j.s)y[i]+=j.h*((s-j.s+j.l)/j.l)**2;else if(s>j.s&&s<j.s+j.d)y[i]+=j.h*(1-sm(0,1,(s-j.s)/j.d))}}
 st.rl=(st.rail||[]).map(s=>{const i=s/DS|0;return{s,x:x[i],z:z[i],y:y[i],dx:Math.cos(h[i]),dz:Math.sin(h[i]),h:h[i]}});for(const r of st.rl)for(let i=(r.s/DS|0)-5;i<=(r.s/DS|0)+5;i++)y[i]=lerp(y[i],r.y,1-sm(2,5,Math.abs(i-(r.s/DS|0))));
 st.k=k;st.x=x;st.y=y;st.z=z;st.h=h;st.n=n;st.len=n*DS-170;st.finish=st.len-70;
 for(const w of st.waters){let m=1e9;for(let s=w.s0;s<=w.s1;s+=6)m=Math.min(m,y[clamp(s/DS|0,0,n-1)]);w.y=m-w.d}
 if(st.coast){let m=1e9;for(let i=0;i<n;i++)m=Math.min(m,y[i]);st.seaY=m-3.2}
 const R=1;// greičio profilis
 const N=n,v=new Float32Array(N);for(let i=0;i<N;i++)v[i]=Math.min(st.vmax*((st.grav||[]).some(g=>i*DS>=g[0]&&i*DS<g[1])?.9:.97),Math.sqrt(9.81*((st.grav||[]).some(g=>i*DS>=g[0]&&i*DS<g[1])?.78:1.22)*.95/Math.max(Math.abs(k[i]),1e-4)));
 for(let i=N-2;i>=0;i--)v[i]=Math.min(v[i],Math.sqrt(v[i+1]**2+2*8*DS));
 v[5]=6;for(let i=6;i<N;i++)v[i]=Math.min(v[i],Math.sqrt(v[i-1]**2+2*lerp(9.5,1.2,v[i-1]/st.vmax)*DS));
 st.vp=v;let t=0;st.tp=new Float32Array(N);for(let i=6;i<N;i++){t+=DS/v[i];st.tp[i]=t}st.topt=st.tp[st.finish/DS|0];
}
const _q={};
function at(s,x=0,out=_q){const f=clamp(s/DS,0,S.n-1.001),i=f|0,t=f-i;const h=lerp(S.h[i],S.h[i+1],t);out.h=h;out.k=S.k[i];out.x=lerp(S.x[i],S.x[i+1],t)+Math.cos(h)*x;out.z=lerp(S.z[i],S.z[i+1],t)+Math.sin(h)*x;out.y=lerp(S.y[i],S.y[i+1],t);out.g=(S.y[i+1]-S.y[i])/DS;
 if(s<0){out.x+=Math.sin(h)*s;out.z-=Math.cos(h)*s}return out}
function ground(s,x,wx,wz){
 const i=clamp(s/DS,0,S.n-1),i0=i|0,y=lerp(S.y[i0],S.y[Math.min(i0+1,S.n-1)],i-i0),d=Math.abs(x);
 let h=y-.5*sm(4.3,6.4,d)+.35*sm(7,11,d);if(S.city)h=y-.04;
 const n=fbm(wx*.0075+S.seed,wz*.0075)*2-1+S.bias*.35;h+=sm(13,95,d)*n*S.hill+sm(6,20,d)*(vn(wx*.09,wz*.09)-.5)*.8;
 for(const b of S.bumps||[]){const q=Math.hypot(s-b.s,x-b.x)/b.r;if(q<2)h+=b.h*(1-sm(.28,1.25,q))}
 for(const w of S.waters){const X=x*w.side;if(X>w.a-3&&s>w.s0-40&&s<w.s1+40){const j=(vn(wx*.03,wz*.03)-.5)*(S.city?2:16);const m=sm(w.s0-30,w.s0+15,s+j)*(1-sm(w.s1-15,w.s1+30,s+j))*sm(w.a,w.a+(S.city?5:9),X+j*.5)*(1-sm(w.b-14,w.b+8,X+j));h=lerp(h,w.y-3,m)}
  if(w.isl){const q=Math.hypot(s-w.isl.s,x-w.isl.x)/w.isl.r;if(q<1.4)h=lerp(h,w.y+1.1,1-sm(.8,1.1,q+(vn(wx*.06,wz*.06)-.5)*.2))}}
 for(const r of S.rl||[]){const a=(wx-r.x)*r.dx+(wz-r.z)*r.dz,q=Math.abs((wz-r.z)*r.dx-(wx-r.x)*r.dz);if(q<15&&Math.abs(a)<240)h=lerp(h,r.y-.12,(1-sm(4,15,q))*sm(3,7,Math.abs(a)))}
 if(S.coast){const v=seaView(s);if(x>8){h=lerp(h,S.seaY+.55,sm(9,42,x));h+=3.6*(1-v)*Math.exp(-(((x-27)/8)**2))+(vn(wx*.12,wz*.12)-.5)*.5*sm(14,22,x);h=lerp(h,S.seaY-4,sm(40,64,x))}h+=duneAt(s,x)*(17+9*vn(wx*.02,wz*.02));if(x<-185)h=lerp(h,S.seaY-3,sm(185,235,-x))}
 return h}
function seaView(s){let m=0;for(const[a,b]of S.view)m=Math.max(m,sm(a-25,a+20,s)*(1-sm(b-20,b+25,s)));return m}
const duneAt=(s,x)=>x>-24?0:sm(1840,2010,s)*(1-sm(2420,2560,s))*sm(26,100,-x);
function sandAt(s,x){return x>0?sm(6.5,11,x-(1-seaView(s))*12):sm(.08,.3,duneAt(s,x))}
const coastTint=(t,s,x)=>{if(S.coast)t.lerp(SAND,sandAt(s,x));return t},SAND=new T.Color(3.1,2.66,1.95);
STAGES.trakai.waters[0].isl={s:400,x:150,r:46};
