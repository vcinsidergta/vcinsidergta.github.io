// ---------- medžiagos ir modeliai ----------
const M={};
function makeMats(){
 const std=o=>new T.MeshStandardMaterial(o);
 M.matte=std({vertexColors:true,roughness:.82,metalness:.05});
 M.paint=new T.MeshPhysicalMaterial({vertexColors:true,roughness:.32,metalness:.3,envMapIntensity:1.5,clearcoat:1,clearcoatRoughness:.05});
 M.metal=std({vertexColors:true,roughness:.3,metalness:.92,envMapIntensity:1.5});
 M.cloth=std({vertexColors:true,roughness:.92,normalMap:TX.grainN,normalScale:new T.Vector2(.5,.5)});
 M.visor=std({color:'#0a0d12',roughness:.06,metalness:.6,envMapIntensity:2});
 M.glass=std({color:'#8fa6b5',roughness:.05,metalness:.2,transparent:true,opacity:.28,envMapIntensity:2,side:2,depthWrite:false});
 M.carGlass=std({color:'#10161b',roughness:.05,metalness:.5,envMapIntensity:1.8});
 M.red=new T.MeshBasicMaterial({color:new T.Color(5,.25,.12)});M.white=new T.MeshBasicMaterial({color:new T.Color(6,5.6,4.6)});M.lamp=new T.MeshBasicMaterial({color:new T.Color(7,4.6,2)});
 M.amber=new T.MeshBasicMaterial({color:new T.Color(3,1.1,.1)});
 M.build=std({vertexColors:true,roughness:.9});
 M.brick=std({map:TX.brick,vertexColors:true,roughness:.95});
 M.roof=std({map:TX.roof,vertexColors:true,roughness:.85});
 M.planks=std({map:TX.planks,vertexColors:true,roughness:.85});
 M.fac=TX.fac.map(f=>std({map:f.map,normalMap:f.nm,normalScale:new T.Vector2(.7,.7),emissiveMap:f.em,emissive:'#ffffff',emissiveIntensity:.9,roughness:.88}));
 M.tower=std({map:TX.glass.map,emissiveMap:TX.glass.em,emissive:'#fff',emissiveIntensity:.9,roughness:.16,metalness:.5,envMapIntensity:1.3});
 M.shadow=new T.MeshBasicMaterial({map:TX.soft,color:0,transparent:true,opacity:.5,depthWrite:false});
}
// ---------- lygūs korpusai ----------
Bld.prototype.loft=function(col,secs,o={}){const{e=2.5,seg=26,sub=4,ax='z',x=0}=o,R=[],cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
 for(let i=0;i<secs.length-1;i++){const g=k=>secs[clamp(k,0,secs.length-1)];for(let q=0;q<sub;q++)R.push(secs[0].map((_,m)=>{const v=cr(g(i-1)[m],g(i)[m],g(i+1)[m],g(i+2)[m],q/sub);return m>1?Math.max(.002,v):v}))}R.push(secs[secs.length-1]);
 const p=[],u=[],ix=[],W=seg+1;R.forEach(([t,c,hw,hh],i)=>{for(let j=0;j<=seg;j++){const a=-Math.PI/2+j/seg*TAU,k=Math.cos(a),s=Math.sin(a),X=x+Math.sign(k)*Math.pow(Math.abs(k),2/e)*hw,Y=Math.sign(s)*Math.pow(Math.abs(s),2/e)*hh;ax=='z'?p.push(X,c+Y,t):p.push(X,t,c+Y);u.push(j/seg*4,i*.3)}});
 const up=(secs[secs.length-1][0]>secs[0][0])!==(ax=='y');
 for(let i=0;i<R.length-1;i++)for(let j=0;j<seg;j++){const A=i*W+j,B=A+1,C2=A+W,D=C2+1;up?ix.push(A,B,C2,B,D,C2):ix.push(A,C2,B,B,C2,D)}
 const nv=p.length/3;for(const[i,f]of[[0,!up],[R.length-1,up]]){const[t,c]=R[i],k=p.length/3;ax=='z'?p.push(x,c,t):p.push(x,t,c);u.push(0,0);for(let j=0;j<=seg;j++){const q=(i*W+j)*3;p.push(p[q],p[q+1],p[q+2]);u.push(0,0)}for(let j=0;j<seg;j++)f?ix.push(k,k+1+j,k+2+j):ix.push(k,k+2+j,k+1+j)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();
 const n=g.attributes.normal;for(let i=0;i<R.length;i++){const a=i*W,b=a+seg,v=new V3(n.getX(a)+n.getX(b),n.getY(a)+n.getY(b),n.getZ(a)+n.getZ(b)).normalize();n.setXYZ(a,v.x,v.y,v.z);n.setXYZ(b,v.x,v.y,v.z)}
 return this.add(g,col)};
Bld.prototype.spring=function(col,a,b,r,turns,th){const A=new V3(...a),B2=new V3(...b),d=B2.clone().sub(A),L=d.length(),p=[];for(let i=0;i<=turns*10;i++){const t=i/(turns*10),q=t*turns*TAU;p.push(new V3(Math.cos(q)*r,t*L,Math.sin(q)*r))}const g=new T.TubeGeometry(new T.CatmullRomCurve3(p),turns*12,th,6);return this.addM(g,col,new M4().compose(A,new T.Quaternion().setFromUnitVectors(new V3(0,1,0),d.normalize()),new V3(1,1,1)))};
// klubo emblema
function emblem(g,x,y,r,bg='#14301f'){g.save();g.translate(x,y);g.scale(r/100,r/100);g.beginPath();g.arc(0,0,98,0,TAU);g.fillStyle='#d9b45a';g.fill();g.beginPath();g.arc(0,0,88,0,TAU);g.fillStyle=bg;g.fill();g.fillStyle='#d9b45a';g.beginPath();for(let i=0;i<10;i++){const a=i/10*TAU-Math.PI/2,q=i%2?13:30;g.lineTo(Math.cos(a)*q,-44+Math.sin(a)*q)}g.closePath();g.fill();g.textAlign='center';g.textBaseline='middle';g.fillStyle='#f6efdc';g.font='800 42px "Barlow Condensed",Arial Narrow,Arial';g.fillText('JURGEN',0,8);g.font='800 34px "Barlow Condensed",Arial Narrow,Arial';g.fillStyle='#d9b45a';g.fillText('MOTO',0,46);g.restore()}
const sticker=(w,h,pw,ph,draw,ox={})=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:ctex(cnv(pw,ph,draw),true,false),transparent:true,roughness:.45,polygonOffset:true,polygonOffsetFactor:-4,...ox}));m.castShadow=false;return m};
// purvas ir įbrėžimai
function dirty(bk){const u=bk.wear={uMud:{value:0},uDmg:{value:0},uWM:{value:0}},mp=new Map();bk.root.traverse(o=>{const m=o.material;if(!o.isMesh||!m||!m.isMeshStandardMaterial||!m.vertexColors)return;let wp=o,WR=0;while(wp){if(wp.userData.wheel){WR=wp.userData.wheel;break}wp=wp.parent}const key=WR?m.uuid+WR:m;if(!mp.has(key)){const c=m.clone();if(WR){c.defines={...(c.defines||{}),WHEEL:1};c.customProgramCacheKey=()=>'whl'}c.onBeforeCompile=s=>{s.uniforms.uMud=u.uMud;s.uniforms.uDmg=u.uDmg;s.uniforms.uWM=u.uWM;s.uniforms.uR={value:WR};s.vertexShader='varying vec3 vOP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvOP=position;');
 s.fragmentShader='varying vec3 vOP;uniform float uMud,uDmg,uWM,uR;float dh(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5);}float dns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(dh(i),dh(i+vec3(1,0,0)),f.x),mix(dh(i+vec3(0,1,0)),dh(i+vec3(1,1,0)),f.x),f.y),mix(mix(dh(i+vec3(0,0,1)),dh(i+vec3(1,0,1)),f.x),mix(dh(i+vec3(0,1,1)),dh(i+vec3(1,1,1)),f.x),f.y),f.z);}\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat mud=0.;\n#ifdef WHEEL\n{float rr=length(vOP.yz);float tire=smoothstep(uR*.7,uR*.8,rr);float dn=dns(vOP*24.)*.6+dns(vOP*71.)*.4;float dust=tire*(.16+.2*dns(vOP*9.));float cake=clamp(uWM*1.7*smoothstep(.34,.62,dn+tire*.18)*(.3+.7*tire),0.,.96);float side=smoothstep(.04,.0,abs(vOP.x))*.0;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.36,.27),dust*(1.-cake));mud=cake;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.15,.1,.06)*(.7+dn*.6),mud);}\n#else\nif(uMud>.01||uDmg>.01){float lo=smoothstep(1.,.1,vOP.y);float dn=dns(vOP*13.)*.6+dns(vOP*43.)*.4;mud=clamp(uMud*1.3*smoothstep(.36,.66,dn+lo*.22)*(.4+.6*lo),0.,.93);float sc=smoothstep(.76,.92,dns(vec3(vOP.x*11.,vOP.y*95.+vOP.z*35.,vOP.z*6.)))*smoothstep(.35,.6,dns(vOP*4.5))*uDmg;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.45,.43),sc*.85);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.088,.05)*(.7+dn*.6),mud);}\n#endif\n').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.96,mud);')};mp.set(key,c)}o.material=mp.get(key)});return bk}
const RIDERS={lukas:{n:'Lukas',suit:'#1c3f94',suit2:'#16213d',hel:'#16181b',hel2:'#c9ced2',skin:'#d9a887',plate:['LUK','900']},eimantas:{n:'Eimantas',suit:'#8d1f2b',suit2:'#2a1013',hel:'#eceeef',hel2:'#8d1f2b',skin:'#dcae8e',plate:['EIM','300']},edgaras:{n:'Edgaras',plate:['EDG','004']},britva:{n:'Bananas',suit:'#17181b',suit2:'#e8b400',hel:'#3a3d42',hel2:'#17181b',plate:['BAN','444']},street:{n:'Street',suit:'#3b4148',suit2:'#17191c',hel:'#0d5c63',hel2:'#d8732a',plate:['STR','770']},enduro:{n:'Enduro',suit:'#21482b',suit2:'#e9e6dc',hel:'#f0efe9',hel2:'#d9541e',plate:['END','450']},coper:{n:'Čioperis',suit:'#1a1512',suit2:'#4a1220',hel:'#1b1416',hel2:'#c9a24a',plate:['COP','666']}};
const VEH={lukas:'ADV motociklas',eimantas:'Motoroleris',britva:'Banano Britva',street:'Street motociklas',enduro:'Enduro motociklas',coper:'Čioperis',edgaras:'Troleibusas'},TK=['lukas','eimantas','edgaras','britva'];
const OTHER={lukas:'eimantas',eimantas:'lukas',edgaras:'lukas',britva:'lukas',street:'lukas',enduro:'lukas',coper:'lukas'},NEXT={lukas:'eimantas',eimantas:'edgaras',edgaras:'britva',britva:'lukas'},TO={lukas:'Lukui',eimantas:'Eimantui',edgaras:'Edgarui',britva:'Bananui'};
function wheel(r,w,knob,rimCol,spokes){const g=new T.Group(),b=new Bld(),m=new Bld(),t=new T.TorusGeometry(r-w,w,18,56);t.rotateY(Math.PI/2);t.scale(.92,1,1);b.add(t,'#151515');
 if(knob)for(let i=0;i<knob;i++)for(const s of[-1,0,1]){const a=(i+(s?.5:0))/knob*TAU;b.addM(new T.BoxGeometry(w*.5,.016,r*.085),'#0e0e0e',new M4().makeRotationX(a).multiply(new M4().makeTranslation(s*w*.55,r-(s?.022:.004),0)).multiply(new M4().makeRotationZ(-s*.6)))}
 else for(const s of[-.3,.3]){const q=new T.TorusGeometry(r-.004,.006,4,56);q.rotateY(Math.PI/2);b.add(q,'#050505',s*w,0,0)}
 const rim=new T.TorusGeometry(r-w*1.8,.02,10,48);rim.rotateY(Math.PI/2);for(const s of[-1,1])m.add(rim,rimCol,s*w*.5,0,0);const rb=new T.CylinderGeometry(r-w*1.8,r-w*1.8,w*1.1,48,1,true);rb.rotateZ(Math.PI/2);m.add(rb,rimCol);const ri=rb.clone();ri.scale(1,.97,.97);ri.index.array.reverse();m.add(ri,rimCol);
 if(spokes)for(let i=0;i<24;i++){const a=i/24*TAU,a2=a+(i%2?.4:-.4),R=r-w*1.9;m.tube('#c8ccd0',[i%4<2?.05:-.05,Math.cos(a2)*.05,Math.sin(a2)*.05],[0,Math.cos(a)*R,Math.sin(a)*R],.0032,.0032,5)}
 else for(let i=0;i<5;i++)for(const q of[-.16,.16]){const a=i/5*TAU,R=r-w*1.8;m.tube(rimCol,[.02,Math.cos(a)*.04,Math.sin(a)*.04],[.02,Math.cos(a+q)*R,Math.sin(a+q)*R],.02,.013,8)}
 m.cyl('#3a3c40',.05,.05,.13,0,0,0,0,0,Math.PI/2,20);for(const s of[-1,1]){const d=new T.RingGeometry(.07,spokes?.145:.11,40);d.rotateY(s*Math.PI/2);m.add(d,'#85888b',s*.072,0,0);for(let i=0;i<12;i++){const a=i/12*TAU;m.cyl('#1c1c1c',.006,.006,.004,s*.074,Math.cos(a)*(.09+i%3*.013),Math.sin(a)*(.09+i%3*.013),0,0,Math.PI/2,6)}}
 g.add(b.mesh(M.matte),m.mesh(M.metal));g.userData.wheel=r;
 for(const sd of[-1,1]){const q=new T.Mesh(swGeo(r-w*1.55,r-w*.55,w*(knob?.98:.93)*sd),M.swall||=(()=>{const c=cnv(2048,64,(x,W,H)=>{x.fillStyle='#000';x.fillRect(0,0,W,H);x.fillStyle='#fff';x.font='800 40px "Barlow Condensed",Arial';x.textBaseline='middle';for(let i=0;i<2;i++){const o=i*W/2;x.fillText('JURGEN  TRAIL',o+40,H/2);x.font='600 26px Arial';x.fillText('120/70 R19  60V  TL',o+380,H/2);x.fillText('▲ DOT 2626',o+720,H/2);x.font='800 40px "Barlow Condensed",Arial'}}),t=ctex(c,false,true);return new T.MeshStandardMaterial({color:'#7a7a76',roughness:.9,alphaMap:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2})})());g.add(q)}
 return g}
function swGeo(r0,r1,x){const p=[],u=[],id=[],N=96;for(let i=0;i<=N;i++){const a=i/N*TAU;for(const[j,r]of[[0,r0],[1,r1]]){p.push(x,Math.cos(a)*r,Math.sin(a)*r);u.push(x>0?1-i/N:i/N,j)}}for(let i=0;i<N;i++){const a=i*2;x>0?id.push(a,a+1,a+2,a+1,a+3,a+2):id.push(a,a+2,a+1,a+1,a+2,a+3)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(id);g.computeVertexNormals();return g}
// vairuotojas: treningas, sportbačiai, šalmas su pasikalbėjimo įranga
let LOOKNUM=null;
function makeRider(id,p){const R=RIDERS[id],rd=new T.Group(),up=new T.Group(),U=[0,p.u[0],p.u[1]];up.position.set(...U);const J=new Bld(),A=new Bld(),L=new Bld(),H=new Bld(),ap=a=>[a[0]-U[0],a[1]-U[1],a[2]-U[2]],k=p.tilt;
 const stripes=(B,a,b,ra,rb,s)=>{for(const q of[-.016,.016])B.tube('#f4f4f1',[a[0]+s*ra,a[1],a[2]+q],[b[0]+s*rb,b[1],b[2]+q],.008,.007,6)};
 const legB=(L,s,hp,kn,an)=>{L.limb(R.suit,hp,kn,.125,.09);L.limb(R.suit,kn,an,.092,.068);stripes(L,hp,kn,.125,.092,s);stripes(L,kn,an,.094,.068,s);L.ball(R.suit2,...an,.07);L.ball(R.suit2,kn[0],kn[1]+.01,kn[2]-.055,.075,1,1.2,.75);L.box('#2b2d30',.05,.08,.02,kn[0],kn[1]+.01,kn[2]-.112);L.box('#1c1d20',.03,.12,.05,hp[0]+s*.06,(hp[1]+kn[1])/2,(hp[2]+kn[2])/2+.02);for(const q of[.02,-.025,-.07])L.box('#c3c7ca',.014,.012,.052,an[0]+s*.047,an[1]+q,an[2]-.005);L.box('#2a2c2f',.012,.09,.03,an[0]+s*.046,an[1]-.02,an[2]+.03);L.limb('#f1f1ee',an,[an[0],an[1]-.06,an[2]-.01],.045,.04);
  const fy=an[1]-.1,fz=an[2];L.loft('#f3f3f0',[[fz+.1,fy+.015,.02,.03],[fz+.07,fy+.02,.044,.045],[fz-.02,fy+.015,.047,.045],[fz-.12,fy,.05,.034],[fz-.19,fy-.008,.03,.02]],{x:an[0]});L.box('#d7d7d2',.1,.022,.28,an[0],fy-.032,fz-.045);L.box(R.suit,.102,.03,.06,an[0],fy+.02,fz-.03)};
 J.loft(R.suit,[[-.12,.02,.15,.12],[-.04,.01,.185,.14],[.1,-.02*k,.18,.135],[.22,-.05*k,.195,.138],[.34,-.09*k,.215,.13],[.43,-.12*k,.2,.11],[.49,-.14*k,.13,.085],[.53,-.155*k,.075,.07]],{ax:'y'});
 J.loft(R.suit2,[[-.1,.02,.17,.135],[-.07,.015,.19,.148],[-.04,.01,.188,.143]],{ax:'y'});J.loft(R.suit2,[[.48,-.14*k,.1,.085],[.53,-.155*k,.09,.083],[.56,-.16*k,.082,.076]],{ax:'y'});
 for(const s of[-1,1])J.ball(R.suit,s*.19,.42,-.12*k,.095,1,.95,1);
 J.loft(R.suit2,[[.02,.11,.05,.015],[.1,.125-.02*k,.1,.025],[.2,.13-.045*k,.115,.028],[.3,.125-.07*k,.11,.026],[.36,.11-.085*k,.06,.015]],{ax:'y'});
 J.tube('#2a2c2f',[0,.08,-.02*k-.147],[0,.4,-.11*k-.123],.007,.007,6);J.box('#b9bdc0',.012,.022,.006,0,.38,-.11*k-.13);for(const s of[-1,1])J.tube('#0e0f11',[s*.1,.02,-.0-.19*0-.14],[s*.12,.44,-.12*k-.1],.004,.004,5);
 for(const s of[-1,1]){A.tg=s<0?1:2;const sh=[s*.21,U[1]+.42,U[2]-.12*k],el=[s*p.el[0],p.el[1],p.el[2]],ha=[s*p.ha[0],p.ha[1],p.ha[2]];A.limb(R.suit,ap(sh),ap(el),.09,.068);A.limb(R.suit,ap(el),ap(ha),.07,.05);stripes(A,ap(sh),ap(el),.09,.07,s);stripes(A,ap(el),ap(ha),.07,.05,s);A.ball(R.suit2,...ap([ha[0],ha[1]-.002,ha[2]+.005]),.052);A.ball(R.suit2,...ap([el[0]+s*.012,el[1]-.006,el[2]+.035]),.058,1,1,1.15);A.box('#2b2d30',.062,.02,.05,...ap([ha[0],ha[1]+.034,ha[2]-.05]));for(let f=0;f<3;f++)A.box('#3c3f43',.016,.01,.014,...ap([ha[0]-.02+f*.02,ha[1]+.047,ha[2]-.05]));A.box('#c9302a',.03,.012,.034,...ap([ha[0],ha[1]+.025,ha[2]+.0]));A.ball('#121214',...ap([ha[0],ha[1]-.01,ha[2]-.045]),.05,1,.8,1.15);for(let f=0;f<4;f++){const fx=ha[0]-.024+f*.016;A.limb('#141416',...[ap([fx,ha[1]+.012,ha[2]-.07]),ap([fx,ha[1]-.035,ha[2]-.085])],.011,.009);A.limb('#141416',...[ap([fx,ha[1]-.035,ha[2]-.085]),ap([fx,ha[1]-.055,ha[2]-.05])],.009,.008)}A.limb('#141416',...[ap([ha[0]+s*.03,ha[1]+.0,ha[2]-.02]),ap([ha[0]+s*.012,ha[1]-.02,ha[2]-.07])],.011,.009);for(let f=0;f<4;f++)A.limb('#121214',ap([ha[0]-.033+f*.022,ha[1]+.012,ha[2]-.07]),ap([ha[0]-.033+f*.022,ha[1]-.03,ha[2]-.085]),.013,.012);
  L.tg=s<0?1:2;const hp=[s*p.hip[0],p.hip[1],p.hip[2]],kn=[s*p.kn[0],p.kn[1],p.kn[2]],an=[s*p.an[0],p.an[1],p.an[2]];legB(L,s,hp,kn,an);L.tg=0}
 up.add(J.mesh(M.cloth),A.mesh(M.cloth));
 const ng=new T.PlaneGeometry(.385,.258,16,14),rm=new T.Mesh(J.geo(),new T.MeshBasicMaterial({side:2})),ray=new T.Raycaster(),np=ng.attributes.position;rm.updateMatrixWorld();for(let q=0;q<np.count;q++){const x=np.getX(q),y=np.getY(q)+.26;ray.set(new V3(x,y,2),new V3(0,0,-1));const h=ray.intersectObject(rm)[0];np.setXYZ(q,x,y,(h?h.point.z:0)+.005)}ng.computeVertexNormals();
 const nm=new T.Mesh(ng,new T.MeshStandardMaterial({map:ctex(cnv(1024,688,(g,w,h)=>{g.textAlign='center';g.textBaseline='middle';const line=(t,y,f,c)=>{g.fillStyle=c;do{g.font=`800 ${f}px "Barlow Condensed",Arial Narrow,Arial`;f-=4}while(g.measureText(t).width>w*.985);g.fillText(t,w/2,y)};line((R.alias||R.n).toUpperCase(),150,250,'#ffffff');g.fillStyle='#d9b45a';g.fillRect(90,284,w-180,14);line('JURGEN MOTO',430,260,'#ffe9a8');g.beginPath();for(let q=0;q<10;q++){const a=q/10*TAU-Math.PI/2,r=q%2?30:72;g.lineTo(w/2+Math.cos(a)*r,600+Math.sin(a)*r)}g.closePath();g.fillStyle='#d9b45a';g.fill()}),true,false),transparent:true,roughness:.8,emissive:'#fff',emissiveMap:null,emissiveIntensity:.28,polygonOffset:true,polygonOffsetFactor:-3}));up.add(nm);const nmTex=nm.material.map;
 const hd=new T.Group();hd.position.set(0,.67,-.18*k);
 H.loft(R.hel,[[-.158,-.0,.02,.03],[-.14,-.005,.085,.1],[-.08,.005,.128,.145],[.0,.012,.137,.152],[.08,.015,.125,.138],[.13,.015,.085,.1],[.155,.012,.02,.03]],{e:2.15,seg:34,sub:5});
 H.loft(R.hel,[[-.215,-.095,.03,.018],[-.195,-.095,.075,.036],[-.13,-.095,.11,.045],[-.05,-.1,.122,.05],[.05,-.1,.118,.045],[.1,-.095,.07,.03]],{e:2.6});
 if(p.peak)H.loft('#1c1e21',[[-.27,.098,.06,.006],[-.21,.118,.1,.01],[-.13,.134,.112,.016],[-.05,.145,.09,.014],[.0,.15,.05,.01]]);
 for(const q of[-.05,.05])H.box('#0a0a0a',.035,.02,.02,q,-.098,-.205);for(const q of[-.045,.045]){H.box('#141518',.028,.014,.06,q,.152,-.03);H.box('#2b2d30',.018,.006,.03,q,.16,-.03)}H.box(R.hel2,.13,.02,.05,0,.1,.155,-.5);for(const q of[-1,1]){H.cyl('#1c1d20',.022,.022,.012,q*.133,.0,-.075,0,0,Math.PI/2,18);H.cyl('#8d9195',.008,.008,.014,q*.135,.0,-.075,0,0,Math.PI/2,10)}H.loft('#0d0e10',[[-.12,-.11,.1,.012],[0,-.112,.13,.014],[.09,-.108,.1,.012]],{e:3});
 const vs=new Bld();vs.loft('#ffffff',[[-.176,-.002,.04,.03],[-.166,-.002,.088,.058],[-.12,0,.122,.066],[-.06,.002,.139,.062],[-.02,.002,.14,.045]],{e:2.8});const vm=vs.mesh(M.visor);
 // pasikalbėjimo įranga (kairė šalmo pusė) + mikrofonas
 const I=new Bld();I.loft('#0c0d0f',[[-.075,-.045,.01,.02],[-.055,-.043,.018,.036],[0,-.038,.02,.04],[.05,-.036,.017,.034],[.07,-.035,.008,.018]],{x:-.153,e:3.2});I.cyl('#2d3034',.024,.024,.018,-.176,-.038,-.018,0,0,Math.PI/2,22);for(let i=0;i<10;i++){const a=i/10*TAU;I.box('#0a0a0a',.02,.006,.005,-.176,-.038+Math.cos(a)*.024,-.018+Math.sin(a)*.024)}I.tube('#101113',[-.155,-.01,.055],[-.162,.075,.082],.0065,.0045,8);I.tube('#101113',[-.15,-.07,-.04],[-.1,-.1,-.16],.005,.005,8);I.box('#3a3d41',.012,.04,.11,-.143,-.085,.0);
 const led=new T.Mesh(new T.SphereGeometry(.0075,10,8),new T.MeshBasicMaterial({color:new T.Color(.3,2.4,6)}));led.position.set(-.174,-.03,.042);const lg=new T.Mesh(new T.PlaneGeometry(.09,.09),new T.MeshBasicMaterial({map:TX.soft,color:'#3aa0ff',transparent:true,opacity:.7,blending:2,depthWrite:false}));lg.position.set(-.18,-.03,.05);lg.rotation.y=-.6;
 for(const sx of[1,-1]){const st=sticker(.075,.075,256,256,(g)=>emblem(g,128,128,124));st.position.set(sx*.131,.055,.04+(sx<0?.03:0));st.rotation.set(0,sx*Math.PI/2,0);st.rotation.x=0;st.rotation.z=0;st.lookAt(sx*2,.5,.2);hd.add(st)}{const st=sticker(.11,.05,256,116,(g,w,h)=>{g.font='800 70px Arial';g.textAlign='center';g.textBaseline='middle';g.fillStyle=id!='eimantas'?'#f0c862':'#14301f';g.fillText(LOOKNUM||{lukas:'Nr. 9',britva:'Nr. 1',street:'Nr. 7',enduro:'Nr. 5',coper:'Nr. 8'}[id]||'Nr. 3',w/2,h/2)});st.position.set(0,.03,.158);hd.add(st)}
 hd.add(H.mesh(M.paint),vm,I.mesh(M.matte),led,lg);up.add(hd);rd.add(L.mesh(M.cloth),up);
 {const piv=(par,tag,c)=>{let q=null;par.traverse(o=>{if(o.userData.sus==tag&&!q)q=o});const g=new T.Group();g.position.set(...c);(q?q.parent:par).add(g);if(q){q.parent.remove(q);q.position.set(-c[0],-c[1],-c[2]);q.userData.sus=0;g.add(q)}return g};
  const Lm=rd.children.find(o=>o.isMesh),Am=up.children[1],sh=s=>ap([s*.21,U[1]+.42,U[2]-.12*k]),hp=s=>[s*p.hip[0],p.hip[1],p.hip[2]];
  const lim={aL:piv(Am,1,sh(-1)),aR:piv(Am,2,sh(1)),lL:piv(Lm,1,hp(-1)),lR:piv(Lm,2,hp(1))};
  const H0=hp(-1),K0=[-p.kn[0],p.kn[1],p.kn[2]],A0=[-p.an[0],p.an[1],p.an[2]],l1=Math.hypot(K0[0]-H0[0],K0[1]-H0[1],K0[2]-H0[2]),l2=Math.hypot(A0[0]-K0[0],A0[1]-K0[1],A0[2]-K0[2]);
  const Hv=new V3(...H0);let Av=new V3(-Math.max(.33,p.hip[0]+.17),.105,H0[2]-.04);const dv=Av.clone().sub(Hv);let d=dv.length();if(d>l1+l2-.02){dv.setLength(l1+l2-.02);Av=Hv.clone().add(dv);d=dv.length()}
  const a=(l1*l1-l2*l2+d*d)/(2*d),hh=Math.sqrt(Math.max(0,l1*l1-a*a)),dn=dv.clone().normalize(),bd=new V3(-.35,0,-1).normalize();bd.addScaledVector(dn,-bd.dot(dn)).normalize();const Kv=Hv.clone().addScaledVector(dn,a).addScaledVector(bd,hh);
  const LD=new Bld();legB(LD,-1,H0,Kv.toArray(),Av.toArray());const ld=LD.mesh(M.cloth);ld.visible=false;rd.add(ld);lim.down=ld;rd.userData.limbs=lim}const rename=t=>{const c=nmTex.image,g=c.getContext('2d'),w=c.width;g.clearRect(0,0,w,276);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';let f=250;do{g.font=`800 ${f}px "Barlow Condensed",Arial Narrow,Arial`;f-=4}while(g.measureText(t).width>w*.985&&f>30);g.fillText(t,w/2,150);nmTex.needsUpdate=true};return{rd,up,hd,led:lg,rename}}
function bikeCommon(id,rd,wr,wf,fr,body,o){const R=RIDERS[id],root=new T.Group(),lean=new T.Group();root.add(lean);lean.add(body,rd.rd);
 const tl=new T.Mesh(new T.BoxGeometry(o.tw,.04,.02),M.red);tl.position.set(0,o.ty,o.tz);const tl2=new T.Mesh(new T.PlaneGeometry(.55,.4),new T.MeshBasicMaterial({map:TX.soft,color:'#ff2010',transparent:true,opacity:.2,blending:2,depthWrite:false}));tl2.position.set(0,o.ty,o.tz+.04);body.add(tl,tl2);
 for(const s of[-1,1]){const b=new T.Mesh(new T.SphereGeometry(.02,10,8),M.amber);b.position.set(s*o.bx,o.ty-.02,o.tz-.02);b.scale.set(1.6,.8,1);body.add(b)}
 const pl=new T.Mesh(new T.PlaneGeometry(.24,.175),new T.MeshStandardMaterial({map:textTex(R.plate,256,192,{bg:'#f3f3ef',fg:'#111',draw:(g,w,h)=>{g.fillStyle='#15439c';g.fillRect(0,0,22,h);g.strokeStyle='#111';g.lineWidth=8;g.strokeRect(4,4,w-8,h-8)}}),roughness:.6}));pl.position.set(0,o.py,o.pz);pl.rotation.x=-.2;body.add(pl);
 const dc=cnv(256,128,()=>{}),dash=ctex(dc,true,false),dm=new T.Mesh(new T.PlaneGeometry(.19,.095),new T.MeshBasicMaterial({map:dash}));dm.position.set(0,o.dy,o.dz);dm.rotation.x=-.85;body.add(dm,fr);
 const sh=new T.Mesh(new T.PlaneGeometry(1.1,2.5),M.shadow);sh.rotation.x=-Math.PI/2;sh.position.y=.025;root.add(sh);
 const beam=new T.Mesh(new T.PlaneGeometry(5,13),new T.MeshBasicMaterial({map:TX.soft,color:'#ffe9c0',transparent:true,opacity:0,blending:2,depthWrite:false}));beam.rotation.x=-Math.PI/2;beam.position.set(0,.05,-8);root.add(beam);
 let last=-1;const dashDraw=(v,gear)=>{if(v===last)return;last=v;const g=dc.getContext('2d');g.fillStyle='#0a0d10';g.fillRect(0,0,256,128);g.fillStyle='#fff';g.font='800 84px "Barlow Condensed",Arial';g.textAlign='right';g.textBaseline='middle';g.fillText(v,170,66);g.font='700 30px Arial';g.fillStyle='#5aa7ff';g.fillText(o.cvt?'D':gear,236,50);g.fillStyle='#c33';g.fillRect(0,116,256*Math.min(1,v/180),12);dash.needsUpdate=true};
 const su=o.sus||{},SU={cf:0,cr:0,vf:0,vr:0,t:0,air:0};{const t1=[],t2=[],t3=[];body.traverse(q=>{if(q.userData.sus==1)t1.push(q);else if(q.userData.sus==2)t2.push(q)});fr.traverse(q=>{if(q.userData.sus==3)t3.push(q)});
  if(su.p){const pv=new V3(0,su.p[0],su.p[1]),sw=new T.Group();sw.position.copy(pv);body.add(sw);for(const q of t1){q.parent.remove(q);q.position.copy(pv).negate();sw.add(q)}body.remove(wr);wr.position.sub(pv);sw.add(wr);SU.sw=sw;SU.pv=pv;SU.arm=Math.max(.3,wr.position.length());
   if(su.t&&t2.length){const sg=new T.Group();sg.matrixAutoUpdate=false;body.add(sg);for(const q of t2){q.parent.remove(q);q.position.set(0,0,0);sg.add(q)}SU.sg=sg;SU.st=new V3(0,su.t[0],su.t[1]);SU.sb=new V3(0,su.b[0],su.b[1])}}
  const fs=new T.Group();fr.add(fs);for(const q of t3){q.parent.remove(q);q.position.set(0,0,0);fs.add(q)}fr.remove(wf);fs.add(wf);SU.fs=fs;SU.ax=wf.position.clone().normalize()}
 return{sus:SU,id,root,lean,body,wr,wf,fr,up:rd.up,hd:rd.hd,rd:rd.rd,J:rd.up,rename:rd.rename,led:rd.led,beam,sh,tl2,dashDraw,rr:o.rr,rf:o.rf,eye:o.eye,ss:o.ss||.1}}
const LED=(g,w,h,x,y,z,rz=0)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,.02),M.white);m.position.set(x,y,z);m.rotation.z=rz;g.add(m)};
function makeBike(id){return id=='lukas'?makeAdv(id):id=='eimantas'?makeScooter(id):id=='britva'?makeSport(id):id=='street'?makeStreet(id):id=='enduro'?makeEnduro(id):id=='coper'?makeChopper(id):makeTrolley(id)}
// troleibusas
function makeTrolley(id){const poles=[],body=new T.Group(),P=new Bld(),D=new Bld(),G=new Bld(),K=new Bld(),RD='#a8161c',CR='#e9e2cf';
 const box=(B,c,y,hw,hh,z0,z1,e=14)=>B.loft(c,[[z0,y,hw*.985,hh*.985],[z0+.05,y,hw,hh],[z1-.05,y,hw,hh],[z1,y,hw*.985,hh*.985]],{e,seg:60,sub:1});
 box(P,RD,.98,1.25,.62,-2.45,9.2);box(P,CR,2.1,1.24,.72,-2.36,9.14);box(P,RD,2.86,1.22,.2,-2.3,9.1);box(P,'#cfc8b6',3.05,1.1,.12,-1.6,8.7);
 P.add(new T.BoxGeometry(2.515,.07,11.3),'#f4f0e4',0,1.5,3.35);
 
 for(const z of[-1.35,3.41,8.17]){D.box('#15181a',.03,2.15,1.2,1.25,1.5,z);for(const q of[-.3,.3])G.box('#fff',.02,1.8,.48,1.27,1.55,z+q)}
 G.box('#fff',2.2,1.15,.05,0,2.02,-2.42);G.box('#fff',2.0,.85,.05,0,2.1,9.16);D.box('#101214',2.3,.2,.2,0,.5,-2.42);D.box('#101214',2.3,.2,.2,0,.5,9.15);D.box('#1a1a1a',2.2,.4,11,0,.42,3.4);
 for(const q of[-.62,.5])D.tube('#0c0c0c',[q,1.5,-2.47],[q+.5,2.1,-2.47],.018);
 for(const s of[-1,1]){D.tube('#111',[s*1.2,2.6,-2.3],[s*1.45,2.3,-2.6],.03);D.box('#111',.22,.45,.08,s*1.45,2.1,-2.6);
  {const pg=new T.Group(),pb=new Bld();pb.cyl('#4a4e52',.05,.07,6.2,0,1.05,2.9,Math.PI/2-.36,0,0,12);pb.box('#8d9195',.12,.16,.2,0,2.16,5.85);pg.add(pb.mesh(M.metal));pg.position.set(s*.32,3.2,3.3);pg.userData.sd=s;poles.push(pg);body.add(pg)}D.cyl('#333',.16,.2,.3,s*.32,3.25,3.3)}
 D.box('#3b3f44',1.4,.3,2,0,3.25,.5);D.box('#3b3f44',1.5,.28,1.4,0,3.25,4.7);
 body.add(P.mesh(M.paint),D.mesh(M.matte),K.mesh(M.metal),G.mesh(new T.MeshStandardMaterial({color:'#121a20',roughness:.06,metalness:.5,envMapIntensity:1.6})));
 // keleiviai languose ir reklama ant šonų
 const pax=sd=>{const R=rng(sd+40);let em;const c=cnv(2048,180,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#f3dfae');q.addColorStop(.5,'#b99a66');q.addColorStop(1,'#4a3b2a');g.fillStyle=q;g.fillRect(0,0,w,h);for(let i=0;i<9;i++){const X=i*w/9;g.fillStyle='#2c4a7a';for(const o of[40,140])g.fillRect(X+o,92,56,90);for(const o of[68,168])if(R()<.72){const y=66+R()*18,cl=['#6b2b2b','#2f4a3a','#28324a','#7a6a4a','#222'][R()*5|0],sk=['#e0b796','#d6a684','#c99674'][R()*3|0];g.fillStyle=cl;g.beginPath();g.ellipse(X+o,y+78,34,52,0,0,TAU);g.fill();g.fillStyle=sk;g.beginPath();g.ellipse(X+o,y,17,21,0,0,TAU);g.fill();g.fillStyle=['#2b1d14','#111','#8a6a3a','#a33'][R()*4|0];g.beginPath();g.ellipse(X+o,y-8,18,15,0,Math.PI,TAU);g.fill();if(R()<.4){g.fillStyle='#4a1d05';g.fillRect(X+o+16,y+2,9,34);g.fillRect(X+o+18,y-10,5,14);g.fillStyle='#e8c468';g.fillRect(X+o+16,y+14,9,9)}}g.fillStyle='rgba(20,28,36,.28)';g.fillRect(X,0,w/9,h);g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.moveTo(X+30,0);g.lineTo(X+80,0);g.lineTo(X+20,h);g.lineTo(X-20,h);g.fill()}for(let i=0;i<=9;i++){g.fillStyle='#e9e2cf';g.fillRect(i*w/9-7,0,14,h)}});const t=ctex(c,true,false);const m=new T.Mesh(new T.PlaneGeometry(10.7,.94),new T.MeshStandardMaterial({map:t,emissiveMap:t,emissive:'#fff',emissiveIntensity:.35,roughness:.12,metalness:.1,envMapIntensity:1.2}));m.position.set(sd*1.248,2.1,3.4);m.rotation.y=sd*Math.PI/2;body.add(m)};pax(1);pax(-1);
 const ad=(sd,z,len)=>{const pw=Math.round(len*150),m=sticker(len,.74,pw,111,(g,w,h)=>{g.fillStyle='#14301f';g.fillRect(0,0,w,h);g.fillStyle='#d9b45a';g.fillRect(0,4,w,4);g.fillRect(0,h-8,w,4);g.textBaseline='middle';const big=w>900;emblem(g,70,h/2,46);g.textAlign='left';g.fillStyle='#f6efdc';g.font='800 82px "Barlow Condensed",Arial Narrow,Arial';g.fillText('JURGENBORG',132,h/2+4,big?520:w-150);if(big){g.fillStyle='#f0c862';g.font='700 54px "Barlow Condensed",Arial Narrow,Arial';g.fillText('Tamsi puslė. Šviesi kelionė.',690,h/2+4,w-800);g.save();g.translate(w-64,h/2);g.rotate(.5);g.fillStyle='#4a1d05';g.beginPath();g.roundRect(-15,-12,30,58,7);g.fill();g.fillRect(-7,-42,14,34);g.fillStyle='#d9b45a';g.fillRect(-15,6,30,20);g.restore()}},{transparent:false});m.position.set(sd*1.262,1.08,z);m.rotation.y=sd*Math.PI/2;body.add(m)};ad(-1,3.4,9.2);ad(1,1.03,3.3);ad(1,5.79,3.3);
 const bd=(t,w,h,x,y,z,ry,fg='#ffb02e')=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:textTex(t,512,Math.round(512*h/w),{bg:'#0b0c0d',fg}),toneMapped:false}));m.position.set(x,y,z);m.rotation.y=ry;body.add(m)};
 bd('4  DAR PO VIENĄ',1.9,.3,0,2.8,-2.4,Math.PI);bd('4  EDGARAS',1.5,.3,0,2.78,9.19,0);const rb=body.children[body.children.length-1];
 for(const s of[-1,1]){LED(body,.3,.18,s*.9,.95,-2.47)}const tl=new Bld();
 const mkA=x=>{const g=new T.Group();for(const s of x){const w=wheel(.48,.14,0,'#9a9da0',0);w.position.x=s;g.add(w)}return g};
 const wr=mkA([-1.1,-.82,.82,1.1]),wf=mkA([-1.05,1.05]),fr=new T.Group();wr.position.set(0,.48,5.9);wf.position.set(0,.48,-.1);fr.add(wf);body.add(wr);
 const sp=new T.Mesh(new T.PlaneGeometry(1.6,1.6),new T.MeshBasicMaterial({map:TX.soft,color:'#7fc4ff',transparent:true,opacity:0,blending:2,depthWrite:false}));sp.position.set(0,5.4,9.2);body.add(sp);
 const e=()=>new T.Group(),up=e(),hd=e(),r=e();up.add(hd);r.add(up);const b=bikeCommon(id,{rd:r,up,hd,led:sp},wr,wf,fr,body,{tw:.2,ty:1.1,tz:9.22,bx:1.0,py:.75,pz:9.24,dy:1,dz:0,rr:.48,rf:.48,eye:[0,2.1,-2.7]});
 for(const s of[-1,1]){const t=new T.Mesh(new T.BoxGeometry(.18,.4,.03),M.red);t.position.set(s*1.05,1.15,9.2);body.add(t)}
 b.lk=.16;b.bus=1;b.rename=t=>{rb.material.map.dispose();rb.material.map=textTex('4  '+t,512,102,{bg:'#0b0c0d',fg:'#ffb02e'});rb.material.needsUpdate=true};b.poles=poles;b.sh.scale.set(2.6,4.8,1);b.sh.geometry.translate(0,-.7,0);return b}
function makeAdv(id){const body=new T.Group(),P=new Bld(),D=new Bld(),K=new Bld(),BK='#0d0e10',GR='#34383c';
 const wr=wheel(.335,.082,32,'#2b2d30',1),wf=wheel(.355,.062,36,'#2b2d30',1);wr.position.set(0,.335,.76);
 P.loft(BK,[[-.6,.9,.1,.08],[-.5,.95,.19,.15],[-.36,.98,.23,.17],[-.2,1.0,.215,.15],[-.05,.97,.17,.11],[.06,.92,.12,.06],[.1,.91,.06,.03]],{e:2.7});
 for(const s of[-1,1]){P.prof(GR,[[-.58,.98],[-.42,1.03],[-.26,.9],[-.36,.68],[-.46,.62],[-.54,.82]],.05,.02,s*.215);P.prof(BK,[[-.5,.82],[-.34,.8],[-.24,.64],[-.36,.56],[-.46,.62]],.04,.018,s*.235);P.prof('#8d949a',[[-.5,.99],[-.3,.95],[-.31,.935],[-.5,.972]],.055,.006,s*.218)}
 P.loft(BK,[[-1.0,.83,.025,.008],[-.92,.86,.06,.014],[-.78,.92,.095,.026],[-.62,.97,.12,.04],[-.5,.98,.12,.04]],{e:3});
 P.loft('#141517',[[.3,.92,.1,.04],[.5,.95,.13,.055],[.75,.985,.11,.045],[.92,.99,.07,.02],[.95,.99,.02,.008]],{e:3});
 D.loft('#191a1c',[[-.1,.98,.1,.03],[0,.95,.14,.05],[.15,.93,.17,.055],[.28,.95,.17,.055],[.34,1.0,.17,.05],[.55,1.02,.16,.05],[.68,1.02,.08,.025]],{e:3});
 D.loft('#222427',[[-.44,.56,.08,.12],[-.3,.56,.15,.2],[-.05,.56,.16,.22],[.2,.54,.15,.2],[.34,.5,.07,.12]],{e:4});D.loft('#4a4e52',[[-.5,.4,.1,.06],[-.36,.3,.13,.04],[0,.26,.13,.03],[.12,.27,.08,.02]],{e:4});
 D.prof('#17181a',[[.68,.72],[.95,.64],[1.06,.5],[1.04,.49],[.93,.6],[.66,.68]],.2,.02);
 D.tg=1;D.tube('#222428',[.12,.44,.16],[.12,.335,.76],.045,.034);D.tube('#222428',[-.12,.44,.16],[-.12,.335,.76],.045,.034);D.tg=0;
 for(const s of[-1,1]){D.tube('#111',[s*.16,.95,.3],[s*.16,.97,.95],.014);
  for(const[a,b]of[[[.2,.86,-.38],[.34,.66,-.32]],[[.34,.66,-.32],[.34,.48,-.1]],[[.34,.48,-.1],[.2,.36,.1]],[[.34,.66,-.32],[.2,.46,-.44]],[[.34,.5,-.14],[.2,.4,-.4]]])K.tube('#3a3d40',[s*a[0],a[1],a[2]],[s*b[0],b[1],b[2]],.015,.015,12);
  K.cyl('#77797c',.1,.1,.06,s*.2,.5,.0,0,0,Math.PI/2,28);K.cyl('#55585c',.07,.07,.08,s*.2,.5,.0,0,0,Math.PI/2,28);
  P.prof('#1b1d1f',[[.4,.6],[.46,.5],[.84,.5],[.9,.56],[.9,.86],[.4,.86]],.2,.02,s*.34);P.prof('#2a2d30',[[.385,.86],[.915,.86],[.915,.91],[.385,.91]],.215,.014,s*.34);
  for(const q of[-.088,.088]){K.box('#b9bec2',.02,.33,.018,s*.34+q,.69,.91)}for(const y of[.6,.68,.76])K.box('#73787d',.15,.01,.012,s*.34,y,.915);D.box('#d21f1f',.07,.035,.012,s*.34,.55,.905);
  for(const z of[.5,.8]){K.box('#b9bec2',.012,.36,.03,s*.445,.7,z)}D.box('#1a1a1a',.1,.025,.1,s*.24,.36,.12);K.box('#8d9195',.1,.01,.1,s*.24,.376,.12);
  D.loft('#101113',[[-.5,.64,.02,.03],[-.4,.64,.03,.09],[-.32,.63,.02,.08]],{x:s*.16,e:4});
  const fl=new T.Mesh(new T.CylinderGeometry(.04,.045,.05,20),M.matte0||=new T.MeshStandardMaterial({color:'#15161a',roughness:.5}));fl.rotation.x=Math.PI/2;fl.position.set(s*.3,.72,-.38);body.add(fl);const fc=new T.Mesh(new T.CircleGeometry(.034,20),M.white);fc.position.set(s*.3,.72,-.407);fc.rotation.y=Math.PI;body.add(fc)}
 // grandinė, žvaigždės, amortizatorius, radiatorius
 K.tg=1;D.tg=1;K.cyl('#9a9da0',.115,.115,.012,-.16,.335,.76,0,0,Math.PI/2,30);K.cyl('#85888b',.045,.045,.02,-.16,.46,.1,0,0,Math.PI/2,18);for(const[ya,yb]of[[.445,.5],[.225,.415]])for(let i=0;i<30;i++){const t=i/29;D.box(i%2?'#3d3a34':'#6b665a',.016,.017,.021,-.16,lerp(ya,yb,t),lerp(.74,.11,t),Math.atan2(yb-ya,.63))}K.tg=0;D.tg=0;
 K.tg=2;K.tube('#c9ccd0',[0,.42,.36],[0,.86,.24],.022,.022,12);K.spring('#c99a2a',[0,.48,.345],[0,.82,.25],.052,7,.011);K.tg=0;
 for(let i=0;i<11;i++)D.box('#34373a',.3,.006,.03,0,.56+i*.024,-.475);D.box('#101113',.33,.3,.02,0,.68,-.46);K.box('#7e8285',.34,.02,.035,0,.83,-.465);
 for(const s of[-1,1]){for(let b=0;b<8;b++){const a=b/8*TAU;K.cyl('#b9bcbf',.008,.008,.012,s*.232,.5+Math.cos(a)*.083,Math.sin(a)*.083,0,0,Math.PI/2,6)}D.tube('#0a0a0a',[s*.13,.78,-.2],[s*.17,.58,-.1],.008,.008,6);K.tube('#6f7276',[s*.2,.46,-.2],[s*.2,.46,.2],.012,.012,8);D.box('#2a2c2f',.05,.07,.1,s*.1,.36,.64)}
 D.tube('#0c0c0c',[-.2,.36,.2],[-.26,.02,.26],.012,.012,8);
 for(let i=0;i<6;i++)K.box('#86898c',.25,.008,.16,0,.6+i*.032,-.22+i*.022,-.5);
 K.tube('#8a7b62',[.1,.56,-.34],[.12,.34,-.3],.024,.024,14);K.tube('#8a7b62',[.12,.34,-.3],[.13,.31,.2],.026,.026,14);K.tube('#8a7b62',[.13,.31,.2],[.15,.46,.4],.03,.04,14);
 K.tube('#3b3e42',[.15,.46,.4],[.2,.66,.98],.055,.062,22);K.tube('#c3c7ca',[.195,.64,.9],[.203,.672,1.0],.064,.056,22);D.cyl('#070707',.04,.04,.02,.2035,.677,1.0,Math.PI/2-.33,0,0,18);
 D.box('#151617',.3,.018,.26,0,1.06,.82);for(const s of[-.1,0,.1])K.box('#85888b',.02,.014,.3,s,1.075,.82);
 D.prof('#0f1011',[[.9,.98],[1.02,.94],[1.06,.72],[1.04,.72],[.98,.9],[.86,.93]],.14,.012);
 P.loft(BK,[[-.74,1.06,.07,.05],[-.68,1.07,.15,.09],[-.58,1.08,.17,.1],[-.46,1.06,.14,.07]],{e:3});
 for(const s of[-1,1]){const st=sticker(.26,.2,320,246,(g,w,h)=>{emblem(g,76,h/2,72);g.fillStyle='#f0c862';g.font='800 62px "Barlow Condensed",Arial';g.textAlign='left';g.fillText('JURGEN',156,112,w-164);g.fillStyle='#f4f1e8';g.fillText('MOTO',156,176,w-164)});st.position.set(s*.456,.72,.65);st.rotation.y=s*Math.PI/2;body.add(st);const n=sticker(.15,.15,128,128,(g)=>{g.fillStyle='#f0c862';g.font='800 120px "Barlow Condensed",Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('9',64,70)});n.position.set(s*.262,.7,-.4);n.rotation.y=s*Math.PI/2;body.add(n)}
 body.add(P.mesh(M.paint),D.mesh(M.matte),K.mesh(M.metal),wr);
 for(const s of[-1,1]){LED(body,.1,.025,s*.085,1.085,-.725,s*.18);LED(body,.07,.03,s*.07,1.04,-.735)}
 const ws=new T.Mesh(new T.CylinderGeometry(.3,.24,.4,20,1,true,Math.PI-.75,1.5),M.glass);ws.position.set(0,1.27,-.44);ws.rotation.x=.42;body.add(ws);
 const fr=new T.Group();fr.position.set(0,1.02,-.46);const F=new Bld(),FD=new Bld(),fw=new V3(0,.355,-.82).sub(fr.position);wf.position.copy(fw);
 for(const s of[-1,1]){F.tube('#b98f35',[s*.1,.04,-.02],[s*.1,(fw.y-.04)*.55,-.02+fw.z*.5],.03,.03,18);FD.tg=3;F.tg=3;FD.tube('#232528',[s*.1,fw.y*.45,fw.z*.42],[s*.1,fw.y,fw.z],.036,.034,16);F.box('#9a9da0',.03,.1,.06,s*.085,fw.y+.1,fw.z+.1);FD.tg=0;F.tg=0;
  FD.tube('#151515',[s*.05,.08,.02],[s*.2,.17,.06],.015,.015,14);FD.tube('#151515',[s*.2,.17,.06],[s*.43,.16,.14],.013,.013,14);FD.tube('#0c0c0c',[s*.32,.163,.11],[s*.45,.157,.15],.02,.02,14);
  FD.loft('#15171a',[[-.06,.16,.02,.04],[-.02,.165,.025,.075],[.06,.165,.02,.065],[.12,.16,.012,.03]],{x:s*.44});LED(fr,.05,.012,s*.44,.18,-.055);
  FD.tube('#151515',[s*.3,.17,.1],[s*.38,.36,.06],.007,.007,8);FD.loft('#111',[[.03,.385,.06,.035],[.05,.385,.075,.045],[.065,.385,.07,.04]],{x:s*.4});const mi=new T.Mesh(new T.CircleGeometry(.04,20),M.visor);mi.scale.set(1.7,1,1);mi.position.set(s*.4,.385,.07);fr.add(mi);
  FD.tube('#0a0a0a',[s*.3,.16,.08],[s*.1,-.1,-.06],.006,.006,6)}
 FD.prof('#161719',[[-.6,-.36],[-.42,-.28],[-.2,-.28],[-.1,-.36],[-.2,-.31],[-.42,-.31]],.16,.02);FD.loft('#1c1d1f',[[-.1,.05,.1,.02],[-.02,.05,.14,.03],[.04,.05,.1,.02]],{e:4});fr.add(F.mesh(M.metal),FD.mesh(M.matte),wf);
 const r=makeRider(id,{u:[.98,.28],tilt:1,el:[.41,1.22,-.02],ha:[.41,1.19,-.3],hip:[.12,.97,.24],kn:[.27,.82,-.16],an:[.24,.5,.14],peak:1});
 return bikeCommon(id,r,wr,wf,fr,body,{sus:{p:[.44,.16],t:[.82,.25],b:[.48,.345]},tw:.17,ty:.96,tz:1.0,bx:.17,py:.8,pz:1.075,dy:1.2,dz:-.43,rr:.335,rf:.355,eye:[0,1.56,.1]})}
function makeScooter(id){const body=new T.Group(),P=new Bld(),D=new Bld(),K=new Bld(),G='#2f3337',G2='#1b1d20';
 const wr=wheel(.27,.068,0,'#1a1b1d',0),wf=wheel(.275,.062,0,'#1a1b1d',0);wr.position.set(0,.27,.66);
 P.loft(G,[[-.12,.5,.06,.1],[0,.56,.16,.19],[.2,.62,.225,.2],[.45,.67,.23,.17],[.68,.73,.17,.12],[.88,.79,.1,.07],[.97,.81,.03,.02]],{e:2.8});
 for(const s of[-1,1]){P.prof(G2,[[-.02,.52],[.3,.6],[.62,.68],[.6,.65],[.3,.55],[0,.46]],.03,.012,s*.215);P.prof('#7e8388',[[.1,.66],[.75,.78],[.75,.77],[.1,.645]],.02,.005,s*.222)}
 D.loft('#16171a',[[-.14,.76,.08,.03],[0,.8,.14,.05],[.2,.82,.18,.06],[.38,.85,.185,.065],[.48,.9,.17,.055],[.72,.92,.14,.045],[.82,.91,.06,.02]],{e:3});
 P.loft(G2,[[-.52,.3,.12,.05],[-.4,.28,.18,.05],[-.1,.27,.2,.055],[.1,.3,.17,.07]],{e:4});for(let i=0;i<6;i++)for(const s of[-1,1])D.box('#0c0c0c',.1,.012,.022,s*.12,.34,-.4+i*.065);
 P.loft(G,[[.3,-.5,.12,.06],[.45,-.52,.2,.06],[.65,-.54,.25,.07],[.82,-.53,.24,.08],[.95,-.5,.17,.075],[1.02,-.47,.1,.05]],{ax:'y',e:2.8});P.loft(G2,[[.4,-.585,.05,.03],[.6,-.615,.09,.035],[.8,-.61,.11,.035],[.9,-.58,.08,.02]],{ax:'y',e:3});
 D.loft('#131416',[[.34,-.44,.14,.03],[.6,-.45,.2,.03],[.88,-.44,.18,.03]],{ax:'y',e:4});
 D.tg=1;K.tg=1;D.loft('#222427',[[.3,.32,.1,.1],[.5,.32,.12,.12],[.72,.28,.08,.07]],{x:-.06,e:4});K.tube('#5b5f63',[.15,.3,.4],[.17,.36,.92],.07,.075,20);K.tube('#c3c7ca',[.155,.315,.5],[.168,.35,.84],.076,.08,20);D.cyl('#070707',.03,.03,.02,.172,.365,.925,Math.PI/2-.1,0,0,14);D.tg=0;K.tg=0;
 for(const s of[-1,1]){K.tg=2;K.spring('#b02a22',[s*.104,.43,.61],[s*.128,.65,.513],.042,6,.009);K.tg=0;for(let b=0;b<3;b++)D.box('#0f1012',.006,.016,.16,s*.232,.6+b*.035,.36)}K.tg=1;for(let i=0;i<9;i++)K.box('#707478',.02,.11,.012,-.19,.34,.42+i*.034);K.tg=0;for(let i=0;i<5;i++)D.box('#0c0d0e',.16-i*.012,.012,.012,0,.62-i*.05,-.645);K.tube('#8a8d90',[-.1,.28,.1],[-.2,.02,.2],.012,.012,8);
 K.tg=2;for(const s of[-1,1])K.tube('#9a9ea2',[s*.1,.4,.62],[s*.13,.68,.5],.028,.028,12);K.tg=0;
 D.prof('#101113',[[.86,.74],[.98,.66],[1.0,.5],[.98,.5],[.95,.62],[.84,.68]],.16,.012);for(const s of[-1,1])K.tube('#8d9195',[s*.12,.88,.6],[s*.1,.9,.98],.012,.012,10);K.tube('#8d9195',[-.1,.9,.98],[.1,.9,.98],.012,.012,10);
 body.add(P.mesh(M.paint),D.mesh(M.matte),K.mesh(M.metal),wr);
 {for(const s of[-1,1]){const n=sticker(.16,.16,128,128,(g)=>{g.fillStyle='#f4f1e8';g.font='800 120px "Barlow Condensed",Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('3',64,70)});n.position.set(s*.243,.68,.5);n.rotation.y=s*Math.PI/2;body.add(n)}}
 for(const s of[-1,1])LED(body,.13,.028,s*.1,.84,-.615,s*.32);
 const ws=new T.Mesh(new T.CylinderGeometry(.34,.26,.46,24,1,true,Math.PI-.75,1.5),M.glass);ws.position.set(0,1.19,-.36);ws.rotation.x=.3;body.add(ws);
 const fr=new T.Group();fr.position.set(0,1.0,-.45);const F=new Bld(),FD=new Bld(),FP=new Bld(),fw=new V3(0,.275,-.72).sub(fr.position);wf.position.copy(fw);
 for(const s of[-1,1]){F.tube('#8d9195',[s*.09,-.45,-.16],[s*.09,fw.y,fw.z],.026,.024,14);FD.tube('#111',[s*.04,.06,.02],[s*.2,.1,.06],.014,.014,12);FD.tube('#0c0c0c',[s*.2,.1,.06],[s*.39,.09,.12],.019,.019,12);FD.tube('#111',[s*.22,.1,.05],[s*.36,.3,.02],.007,.007,8);FD.loft('#111',[[.0,.32,.05,.035],[.02,.32,.07,.042],[.035,.32,.06,.036]],{x:s*.38});const mi=new T.Mesh(new T.CircleGeometry(.038,20),M.visor);mi.scale.set(1.6,1,1);mi.position.set(s*.38,.32,.04);fr.add(mi)}
 FP.loft(G,[[-.1,.06,.06,.03],[-.04,.08,.14,.05],[.05,.07,.14,.04],[.1,.05,.07,.02]],{e:3});
 FP.tg=3;{const q=new T.TorusGeometry(.3,.085,12,28,Math.PI*.8);q.rotateY(Math.PI/2);q.rotateX(.3);FP.add(q,G,0,fw.y,fw.z,0,0,0,1,1,1);FP.tg=0}
 fr.add(F.mesh(M.metal),FD.mesh(M.matte),FP.mesh(M.paint),wf);
 const r=makeRider(id,{u:[.92,.3],tilt:.55,el:[.36,1.12,.06],ha:[.36,1.1,-.26],hip:[.12,.94,.26],kn:[.24,.8,-.16],an:[.18,.47,-.22],peak:0});
 return bikeCommon(id,r,wr,wf,fr,body,{sus:{p:[.32,.3],t:[.65,.513],b:[.43,.61]},tw:.2,ty:.79,tz:.96,bx:.14,py:.6,pz:1.01,dy:1.12,dz:-.44,rr:.27,rf:.275,cvt:1,eye:[0,1.56,.16]})}
// ---------- automobiliai ----------
const carCache={};
function makeCar(kind,col){const key=kind+col,van=kind=='van';if(!carCache[key]){const P=new Bld(),G=new Bld(),D=new Bld();
  if(van){P.loft(col,[[-2.5,.62,.5,.2],[-2.44,.72,.88,.36],[-2.1,.8,.95,.42],[-1.75,1.0,.96,.64],[-1.15,1.22,.97,.9],[-.8,1.25,.97,.93],[2.2,1.25,.97,.93],[2.42,1.2,.92,.86],[2.48,1.1,.7,.6]],{e:6,seg:36});G.loft('#fff',[[-1.95,1.2,.8,.04],[-1.6,1.4,.86,.3],[-1.1,1.65,.9,.34],[-.75,1.68,.985,.28],[-.2,1.66,.985,.26]],{e:5});G.box('#fff',1.4,.55,.02,0,1.65,2.475)}
  else{P.loft(col,[[-2.3,.55,.35,.1],[-2.24,.58,.74,.19],[-1.95,.63,.86,.25],[-1.3,.67,.9,.31],[-.4,.69,.91,.31],[.6,.7,.91,.32],[1.4,.71,.9,.33],[2.0,.72,.84,.29],[2.22,.7,.7,.22],[2.28,.66,.35,.12]],{e:4.2,seg:36});G.loft('#fff',[[-1.2,.96,.66,.03],[-.75,1.1,.72,.17],[-.25,1.2,.7,.25],[.4,1.22,.69,.26],[1.0,1.18,.67,.22],[1.5,1.06,.66,.1],[1.85,.96,.6,.03]],{e:3.6});P.loft(col,[[-.32,1.435,.5,.015],[-.1,1.46,.6,.025],[.4,1.475,.6,.028],[.9,1.43,.58,.025],[1.1,1.39,.48,.015]],{e:4});
   for(const s of[-1,1]){P.tube(col,[s*.76,.98,-1.02],[s*.6,1.43,-.22],.035);P.tube(col,[s*.74,.98,1.62],[s*.58,1.42,.95],.05);P.tube(col,[s*.78,.98,.3],[s*.62,1.45,.3],.035);P.ball(col,s*.98,1.0,-.75,.11,1,.75,.6);D.box('#0c0c0c',.012,.012,3.2,s*.912,.8,.1);K2(D,s)}}
  function K2(B,s){for(const z of[-.35,.75])B.box('#9aa0a4',.02,.025,.16,s*.915,.86,z)}
  for(const z of[-1.4,1.4])for(const s of[-1,1]){const X=s*(van?.86:.8);D.cyl('#060606',.4,.4,.24,X,.37,z,0,0,Math.PI/2,28);D.cyl('#101010',.335,.335,.25,X+s*.02,.335,z,0,0,Math.PI/2,28);D.cyl('#aeb3b7',.22,.22,.255,X+s*.02,.335,z,0,0,Math.PI/2,20);for(let i=0;i<5;i++){const a=i/5*TAU;D.box('#1a1a1a',.262,.05,.1,X+s*.02,.335+Math.cos(a)*.14,z+Math.sin(a)*.14,-a)}}
  D.box('#141414',1.7,.16,4.3,0,.34,0);D.box('#141414',1.2,.16,.05,0,.5,-2.27);D.box('#e8e8e4',.5,.11,.03,0,.6,van?2.5:2.29);D.box('#e8e8e4',.5,.11,.03,0,.5,van?-2.51:-2.3);carCache[key]=[P.geo(),G.geo(),D.geo()]}
 const g=new T.Group();[[0,M.paint],[1,M.carGlass],[2,M.matte]].forEach(([i,m])=>{const q=new T.Mesh(carCache[key][i],m);q.castShadow=true;g.add(q)});
 const hy=van?.8:.7;for(const s of[-1,1]){const a=new T.Mesh(new T.BoxGeometry(.36,.1,.05),M.white);a.position.set(s*.6,hy,van?-2.46:-2.2);a.rotation.y=s*-.35;const b=new T.Mesh(new T.BoxGeometry(.34,.11,.05),M.red);b.position.set(s*.62,hy+.08,van?2.46:2.2);b.rotation.y=s*.35;g.add(a,b);const f=new T.Mesh(new T.PlaneGeometry(1.6,1.6),new T.MeshBasicMaterial({map:TX.soft,color:'#fff0d0',transparent:true,opacity:.4,blending:2,depthWrite:false}));f.position.set(s*.6,hy,-2.55);f.rotation.y=Math.PI;g.add(f)}
 const sh=new T.Mesh(new T.PlaneGeometry(2.6,5.4),M.shadow);sh.rotation.x=-Math.PI/2;sh.position.y=.03;g.add(sh);return g}
// ---------- medžiai ----------
function makeTrees(renderer){
 const foliage=(map,tr)=>{const m=new T.MeshLambertMaterial({map,alphaTest:.42,side:2,vertexColors:true});m.onBeforeCompile=s=>{s.uniforms.uT=TIME;s.uniforms.uWd=GFXU.wind;s.vertexShader='uniform float uT,uWd;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n#ifdef USE_INSTANCING\n float ph=instanceMatrix[3].x*.7+instanceMatrix[3].z;float gs=.6+.4*sin(uT*.7+instanceMatrix[3].x*.013);transformed.xz+=vec2(sin(uT*1.6+ph+position.y)+uWd*gs*1.6,cos(uT*1.3+ph+position.x)+uWd*gs*.6)*.045*uWd*smoothstep(1.,8.,position.y);transformed.xz+=vec2(sin(uT*7.+position.x*3.+position.z*2.),cos(uT*6.3+position.y*3.))*.03*uWd*smoothstep(4.,12.,position.y);\n#endif');LEAFBACK(s);s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>',T.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0','1.0'))};return m};
 const defs={pine:{map:TX.lNeedle,bark:TX.bark,h:17},birch:{map:TX.lBirch,bark:TX.barkB,h:13},spruce:{map:TX.lSpruce,bark:TX.bark,h:15},lime:{map:TX.lLime,bark:TX.ph&&TX.ph.c_barkL||TX.bark,h:9.5},bush:{map:TX.lLime,bark:TX.ph&&TX.ph.c_barkL||TX.bark,h:2.6}};
 const PB=!!(TX.ph&&TX.ph.c_bark);// nuotraukinė žievė jau spalvota – kamienų atspalviai beveik balti
 const out={};
 for(const k in defs){const d=defs[k],R=rng(k.length*31+5),rr=(a,b)=>a+(b-a)*R(),tb=new Bld(),lb=new Bld(),q=new T.PlaneGeometry(1,1);
  const cards=(n,c,r,sz)=>{for(let i=0;i<n;i++){const a=R()*TAU,u=R()*2-1,rad=Math.pow(rr(.15,1),.5),sn=Math.sqrt(1-u*u);const p=new V3(Math.cos(a)*sn*r.x*rad,u*r.y*rad,Math.sin(a)*sn*r.z*rad);const g=q.clone(),s=sz*rr(.8,1.2);g.scale(s,s,s);g.rotateZ(R()*TAU);g.rotateX(rr(-.9,.9));g.rotateY(R()*TAU);g.translate(c.x+p.x,c.y+p.y,c.z+p.z);
    const nrm=new V3(p.x/r.x,p.y/r.y+.35,p.z/r.z).normalize(),na=g.attributes.normal;for(let v=0;v<na.count;v++)na.setXYZ(v,nrm.x,nrm.y,nrm.z);const ao=lerp(.5,1.12,clamp(rad*.75+u*.25,0,1));lb.add(g,new T.Color(ao,ao,ao*.95))}};
  if(k=='pine'){tb.cyl(PB?'#e4d8cc':'#8f6a4a',.12,.24,8,0,4,0,0,0,0,8);tb.cyl(PB?'#ffcf9c':'#c07a45',.05,.13,8,.1,12,0,0,0,-.02,8);for(let i=0;i<5;i++){const a=i*1.3;tb.tube(PB?'#e8c49c':'#b0713f',[0,10.5+i,0],[Math.cos(a)*1.8,11.5+i*.9,Math.sin(a)*1.8],.06,.03,5)}cards(64,new V3(0,13.9,0),new V3(3,3.5,3),2.2);cards(9,new V3(1.6,11.2,.4),new V3(.9,.7,.9),1.8)}
  if(k=='birch'){tb.cyl('#ffffff',.04,.19,12.5,0,6.2,0,0,0,.015,8);for(let i=0;i<6;i++){const a=i*2.1;tb.tube('#cfc9bd',[0,4.5+i*.8,0],[Math.cos(a)*1.5,6.4+i*.8,Math.sin(a)*1.5],.045,.015,5)}cards(72,new V3(0,8.4,0),new V3(2.3,4.3,2.3),1.65)}
  if(k=='spruce'){tb.cyl(PB?'#d2c6ba':'#7a6452',.05,.26,14.5,0,7.2,0,0,0,0,8);for(let j=0;j<11;j++){const y=1.6+j*1.22,r=lerp(3.1,.5,j/10);for(let i=0;i<6;i++){const a=i/6*TAU+j*.7,g=q.clone();g.scale(r*1.0,r*1.25,1);g.translate(0,-r*.5,0);g.rotateX(-1.05);g.rotateY(a);g.translate(0,y+.6,0);const na=g.attributes.normal;for(let v=0;v<na.count;v++){const n=new V3(Math.sin(a),.75,Math.cos(a)).normalize();na.setXYZ(v,n.x,n.y,n.z)}const c=rr(.75,1.1);lb.add(g,new T.Color(c,c,c))}}}
  if(k=='bush'){tb.cyl(PB?'#b0a498':'#5f5144',.04,.06,1,0,.5,0,0,0,0,5);cards(16,new V3(0,1,0),new V3(1.5,.9,1.5),1.5)}
  if(k=='lime'){tb.cyl(PB?'#d6cec4':'#6f6154',.13,.22,4.6,0,2.3,0,0,0,0,8);cards(60,new V3(0,6.2,0),new V3(2.6,2.9,2.6),2.1)}
  const tg=tb.geo(),lg=lb.geo(),lm=foliage(d.map),tm=new T.MeshStandardMaterial({map:d.bark,vertexColors:true,roughness:.95,normalMap:PB&&d.bark===TX.bark&&TX.ph.n_bark||null});
  const ft=farTree(k,d);out[k]={tg,lg,tm,lm,ig:ft.ig,im:ft.im}}
 return out}
const TIME={value:0};
function LEAFBACK(s){s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','#if NUM_DIR_LIGHTS>0\n outgoingLight+=diffuseColor.rgb*directionalLights[0].color*pow(max(dot(normalize(-vViewPosition),directionalLights[0].direction),0.),3.)*.16;\n#endif\n#include <opaque_fragment>');}

// geltonas sportinis – „Banano Britva“
function makeSport(id){const body=new T.Group(),P=new Bld(),D=new Bld(),K=new Bld(),Y='#f0b400',BK='#141518';
 const wr=wheel(.315,.088,0,'#1b1c1f',0),wf=wheel(.31,.064,0,'#1b1c1f',0);wr.position.set(0,.315,.7);
 P.loft(Y,[[-.84,.79,.04,.03],[-.76,.82,.13,.075],[-.62,.855,.195,.125],[-.46,.82,.232,.17],[-.32,.72,.242,.25],[-.14,.6,.23,.32],[.04,.49,.205,.24],[.2,.4,.15,.14],[.3,.36,.07,.07]],{e:2.7,seg:34});
 P.loft(Y,[[-.3,.93,.09,.05],[-.18,.96,.17,.1],[0,.98,.195,.105],[.13,.94,.155,.09],[.24,.88,.09,.045]],{e:2.5});
 P.loft(Y,[[.28,.77,.11,.045],[.46,.83,.15,.07],[.64,.885,.14,.075],[.82,.935,.1,.055],[.97,.965,.04,.025]],{e:2.8});
 P.loft(BK,[[-.3,.985,.02,.02],[-.2,1.03,.05,.035],[0,1.06,.055,.03],[.12,1.015,.04,.02]],{e:3});
 D.loft('#17181a',[[.14,.85,.1,.035],[.26,.84,.15,.045],[.42,.87,.145,.045],[.5,.91,.1,.04]],{e:3});
 D.loft('#17181a',[[.5,.91,.07,.02],[.64,.955,.1,.02],[.76,.98,.06,.015]],{e:3});
 D.loft('#222427',[[-.2,.46,.14,.16],[0,.46,.19,.17],[.2,.45,.17,.15],[.34,.42,.08,.1]],{e:4});
 for(const s of[-1,1]){P.prof(BK,[[-.2,.42],[.02,.36],[.06,.4],[-.18,.5]],.02,.008,s*.226);
  P.prof(BK,[[.42,.82],[.76,.905],[.84,.91],[.5,.8]],.02,.006,s*.142);
  K.tube('#9a9da0',[s*.15,.8,-.12],[s*.16,.47,.26],.03,.034,12);D.tg=1;D.tube('#222428',[s*.125,.44,.2],[s*.125,.315,.7],.042,.032);D.tg=0;
  K.tube('#3a3d40',[s*.13,.5,.3],[s*.13,.78,.52],.014,.014,10);K.cyl('#8d9195',.016,.016,.13,s*.22,.38,.36,0,0,Math.PI/2,12);K.tube('#55585c',[s*.15,.5,.3],[s*.18,.38,.36],.014,.014,10);
  K.cyl('#6c6f73',.085,.085,.05,s*.19,.45,.06,0,0,Math.PI/2,26);
  // veidrodėliai
  D.tube('#111',[s*.2,.96,-.5],[s*.34,1.07,-.42],.011,.011,8);P.loft(BK,[[-.47,1.085,.03,.02],[-.43,1.09,.07,.04],[-.39,1.09,.06,.035]],{x:s*.38});const mi=new T.Mesh(new T.CircleGeometry(.036,20),M.visor);mi.scale.set(1.6,1,1);mi.position.set(s*.38,1.09,-.386);body.add(mi)}
 K.tg=1;D.tg=1;K.cyl('#9a9da0',.1,.1,.012,-.15,.315,.7,0,0,Math.PI/2,28);for(const[ya,yb]of[[.415,.46],[.215,.38]])for(let i=0;i<28;i++){const t=i/27;D.box(i%2?'#3d3a34':'#6b665a',.016,.016,.02,-.15,lerp(ya,yb,t),lerp(.69,.16,t),Math.atan2(yb-ya,.53))}K.tg=0;D.tg=0;
 K.tg=2;K.spring('#c9302a',[0,.46,.36],[0,.76,.3],.046,7,.01);K.tg=0;
 K.tube('#8a7b62',[.1,.3,-.1],[.14,.28,.3],.026,.028,14);K.tube('#8a7b62',[.14,.28,.3],[.2,.4,.5],.03,.036,14);K.tube('#2b2d31',[.2,.4,.5],[.23,.6,.92],.052,.06,22);K.tube('#c3c7ca',[.227,.585,.88],[.233,.615,.95],.061,.052,22);D.cyl('#070707',.038,.038,.02,.2335,.617,.952,Math.PI/2-.44,0,0,18);
 for(let i=0;i<9;i++)D.box('#34373a',.24,.006,.02,0,.5+i*.025,-.36);
 D.prof('#131416',[[.78,.9],[.88,.91],[.95,.66],[.92,.66]],.13,.01);P.loft(BK,[[.48,.62,.03,.03],[.6,.66,.08,.015],[.8,.65,.085,.012],[.98,.55,.07,.01]],{e:3});
 body.add(P.mesh(M.paint),D.mesh(M.matte),K.mesh(M.metal),wr);
 // priekio tamsi juosta su dviem siauromis šviesomis
 const vb=new Bld();vb.loft('#ffffff',[[-.835,.805,.06,.022],[-.79,.815,.115,.03],[-.7,.83,.172,.034],[-.62,.84,.197,.03]],{e:3});body.add(vb.mesh(M.visor));
 for(const s of[-1,1]){LED(body,.085,.014,s*.06,.815,-.845,s*.22);LED(body,.05,.012,s*.11,.835,-.8,s*.22)}
 const sg=new T.SphereGeometry(.2,28,14,0,TAU,0,Math.PI*.5),ws=new T.Mesh(sg,new T.MeshStandardMaterial({color:'#15181c',roughness:.05,metalness:.3,transparent:true,opacity:.72,envMapIntensity:2,side:2}));ws.scale.set(.84,.82,1.5);ws.position.set(0,.945,-.42);ws.rotation.x=.16;body.add(ws);
 // užrašas ir skustuvo peiliukas
 for(const s of[-1,1]){const st=sticker(.4,.174,736,320,(g,w,h)=>{g.save();g.transform(1,0,-.22,1,36,0);g.fillStyle='#141518';g.font='800 150px "Barlow Condensed",Arial Narrow,Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('BRITVA',w/2,104,w-90);g.restore();g.translate(w/2,236);g.fillStyle='#141518';g.beginPath();g.roundRect(-150,-46,300,92,16);g.fill();g.fillStyle='#d8dde1';g.beginPath();g.roundRect(-142,-38,284,76,10);g.fill();g.fillStyle='#141518';g.fillRect(-100,-7,200,14);for(const q of[-66,0,66]){g.beginPath();g.arc(q,0,19,0,TAU);g.fill()}});st.position.set(s*.262,.63,-.27);st.rotation.y=s*Math.PI/2;body.add(st)}
 const fr=new T.Group();fr.position.set(0,.92,-.42);const F=new Bld(),FD=new Bld(),FP=new Bld(),fw=new V3(0,.31,-.71).sub(fr.position);wf.position.copy(fw);
 for(const s of[-1,1]){F.tube('#c8a24a',[s*.1,-.02,0],[s*.1,fw.y*.55,fw.z*.6],.03,.03,18);FD.tg=3;F.tg=3;FD.tube('#232528',[s*.1,fw.y*.5,fw.z*.55],[s*.1,fw.y,fw.z],.036,.033,16);F.box('#9a9da0',.03,.1,.055,s*.085,fw.y+.08,fw.z+.1);FD.tg=0;F.tg=0;
  FD.tube('#151515',[s*.1,.02,.02],[s*.32,.0,.1],.015,.015,12);FD.tube('#0c0c0c',[s*.24,.008,.07],[s*.36,-.004,.115],.02,.02,12);FD.tube('#22252a',[s*.24,-.01,.03],[s*.35,-.02,.05],.006,.006,6)}
 FP.tg=3;{const cy=fw.y,cz=fw.z,out=[],inn=[];for(let i=0;i<=16;i++){const a=lerp(.3,2.35,i/16);out.push([cz+Math.cos(a)*-.348*-1,cy+Math.sin(a)*.348]);inn.unshift([cz+Math.cos(a)*.325,cy+Math.sin(a)*.325])}FP.prof(Y,[...out,...inn],.15,.012);for(const s of[-1,1])FP.prof(Y,[[cz+.06,cy+.31],[cz+.2,cy+.25],[cz+.08,cy+.03],[cz-.0,cy+.05]],.018,.006,s*.085)}
 FP.tg=0;fr.add(F.mesh(M.metal),FD.mesh(M.matte),FP.mesh(M.paint),wf);
 const r=makeRider(id,{u:[.89,.4],tilt:3.3,el:[.37,1.03,-.1],ha:[.31,.935,-.32],hip:[.12,.88,.38],kn:[.275,.74,.02],an:[.2,.47,.4]});
 return bikeCommon(id,r,wr,wf,fr,body,{sus:{p:[.44,.2],t:[.76,.3],b:[.46,.36]},tw:.13,ty:.945,tz:.955,bx:.12,py:.74,pz:.97,dy:.99,dz:-.37,rr:.315,rf:.31,eye:[0,1.36,-.08]})}

// ---------- kiti motociklai ----------
Bld.prototype.arc=function(col,cy,cz,r0,r1,a0,a1,w){const o=[],n=[];for(let i=0;i<=18;i++){const a=lerp(a0,a1,i/18);o.push([cz+Math.cos(a)*r1,cy+Math.sin(a)*r1]);n.unshift([cz+Math.cos(a)*r0,cy+Math.sin(a)*r0])}return this.prof(col,[...o,...n],w,.01)};
const mirrors=(B,P,fr,s,x,y,z)=>{B.tube('#151515',[s*(x-.1),y-.2,z-.02],[s*x,y,z],.008,.008,8);B.loft('#111',[[z-.02,y,.05,.03],[z,y,.065,.04],[z+.015,y,.055,.035]],{x:s*x});const m=new T.Mesh(new T.CircleGeometry(.036,20),M.visor);m.scale.set(1.6,1,1);m.position.set(s*x,y,z+.02);fr.add(m)};
const drive=(D,K,x,ay,az,r,cy,cz)=>{K.cyl('#9a9da0',r,r,.012,x,ay,az,0,0,Math.PI/2,28);for(const q of[1,-1]){const ya=ay+q*r,yb=cy+q*r*.42;for(let i=0;i<26;i++){const t=i/25;D.box(i%2?'#3d3a34':'#6b665a',.016,.016,.022,x,lerp(ya,yb,t),lerp(az,cz,t),Math.atan2(yb-ya,az-cz))}}};
// gatvinis
function makeStreet(id){const body=new T.Group(),P=new Bld(),D=new Bld(),K=new Bld(),C1='#0e6a70',OR='#d8732a';
 const wr=wheel(.315,.086,0,OR,0),wf=wheel(.31,.062,0,OR,0);wr.position.set(0,.315,.7);
 P.loft(C1,[[-.36,.9,.1,.06],[-.27,.94,.19,.115],[-.1,.975,.215,.13],[.06,.94,.175,.1],[.18,.88,.1,.05]],{e:2.6});P.loft('#e8e4da',[[-.3,1.03,.02,.02],[-.15,1.09,.035,.02],[.02,1.04,.03,.02]],{e:3});
 P.loft(C1,[[.2,.8,.11,.05],[.38,.83,.135,.055],[.56,.885,.115,.05],[.74,.945,.05,.025]],{e:2.8});
 D.loft('#17181a',[[.04,.87,.11,.035],[.18,.865,.155,.045],[.36,.89,.15,.045],[.55,.95,.1,.03],[.64,.96,.05,.015]],{e:3});
 D.loft('#232529',[[-.3,.52,.1,.16],[-.16,.52,.16,.2],[.06,.5,.18,.18],[.22,.48,.15,.15],[.32,.46,.07,.1]],{e:4});P.loft('#2a2d31',[[-.42,.36,.08,.08],[-.28,.3,.15,.09],[0,.27,.16,.07],[.2,.28,.09,.04]],{e:3.4});
 for(const s of[-1,1]){P.prof(C1,[[-.44,.9],[-.22,.86],[-.14,.72],[-.28,.64],[-.42,.76]],.03,.012,s*.205);P.prof('#1a1c1f',[[-.36,.8],[-.2,.78],[-.22,.72],[-.32,.7]],.02,.006,s*.222);
  K.tube(OR,[s*.14,.86,-.34],[s*.2,.62,.06],.021,.021,12);K.tube(OR,[s*.2,.62,.06],[s*.17,.44,.28],.021,.021,12);K.tube(OR,[s*.14,.7,-.36],[s*.2,.62,.06],.016,.016,10);K.tube(OR,[s*.18,.64,.02],[s*.11,.83,.5],.016,.016,10);
  K.cyl('#86898d',.088,.088,.05,s*.2,.44,.02,0,0,Math.PI/2,28);D.tg=1;D.tube('#222428',[s*.125,.43,.2],[s*.125,.315,.7],.04,.032);D.tg=0;K.cyl('#8d9195',.016,.016,.12,s*.22,.38,.28,0,0,Math.PI/2,12);}
 for(let i=0;i<7;i++)K.box('#7d8185',.27,.008,.15,0,.6+i*.026,-.16+i*.012,-.35);for(let i=0;i<9;i++)D.box('#34373a',.26,.006,.02,0,.5+i*.026,-.37);
 D.tg=1;K.tg=1;drive(D,K,-.15,.315,.7,.1,.43,.17);D.tg=0;K.tg=0;K.tg=2;K.spring('#e8e4da',[.0,.46,.36],[0,.76,.28],.046,7,.01);K.tg=0;
 for(const q of[-.07,0,.07]){K.tube('#8a7b62',[q,.58,-.34],[q,.34,-.36],.019,.019,12);K.tube('#8a7b62',[q,.34,-.36],[.06,.22,-.1],.019,.019,12)}K.tube('#8a7b62',[.06,.22,-.1],[.15,.28,.2],.034,.036,16);K.tube('#2b2d31',[.15,.28,.2],[.215,.42,.52],.052,.058,20);K.tube('#c3c7ca',[.212,.41,.5],[.219,.435,.55],.06,.05,20);D.cyl('#070707',.036,.036,.02,.2195,.437,.555,Math.PI/2-.42,0,0,16);
 D.prof('#131416',[[.66,.9],[.76,.91],[.92,.62],[.89,.62]],.12,.01);
 body.add(P.mesh(M.paint),D.mesh(M.matte),K.mesh(M.metal),wr);
 for(const s of[-1,1]){const n=sticker(.22,.11,256,128,(g,w,h)=>{g.fillStyle='#f3efe4';g.font='800 84px "Barlow Condensed",Arial Narrow,Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('JURGEN',w/2,h/2,w-16)});n.position.set(s*.218,.96,-.1);n.rotation.y=s*Math.PI/2;body.add(n)}
 const fr=new T.Group();fr.position.set(0,.98,-.42);const F=new Bld(),FD=new Bld(),FP=new Bld(),fw=new V3(0,.31,-.71).sub(fr.position);wf.position.copy(fw);
 for(const s of[-1,1]){F.tube('#2a2c30',[s*.1,.02,0],[s*.1,fw.y*.55,fw.z*.6],.032,.032,16);F.tg=3;F.tube('#c8ccd0',[s*.1,fw.y*.5,fw.z*.55],[s*.1,fw.y,fw.z],.026,.026,16);F.box('#9a9da0',.03,.1,.055,s*.085,fw.y+.08,fw.z+.1);F.tg=0;FD.tube('#151515',[0,.07,.02],[s*.2,.09,.05],.015,.015,12);FD.tube('#151515',[s*.2,.09,.05],[s*.39,.07,.11],.014,.014,12);FD.tube('#0c0c0c',[s*.28,.082,.075],[s*.42,.066,.12],.02,.02,12);mirrors(FD,FP,fr,s,.36,.3,.04);LED(fr,.07,.014,s*.05,-.03,-.165,s*.5)}
 FP.loft('#1a1c1f',[[-.15,-.04,.06,.07],[-.11,-.03,.115,.11],[-.04,-.02,.12,.115],[.02,-.02,.08,.08]],{e:3});FP.loft(C1,[[-.13,.08,.05,.02],[-.08,.12,.1,.035],[-.01,.13,.08,.02]],{e:3});const hl=new T.Mesh(new T.PlaneGeometry(.1,.05),M.white);hl.rotation.y=Math.PI;hl.position.set(0,-.085,-.145);fr.add(hl);
 FP.tg=3;FP.arc(C1,fw.y,fw.z,.325,.345,.5,2.3,.14);FP.tg=0;fr.add(F.mesh(M.metal),FD.mesh(M.matte),FP.mesh(M.paint),wf);
 const r=makeRider(id,{u:[.91,.28],tilt:1.6,el:[.41,1.16,-.04],ha:[.37,1.07,-.31],hip:[.12,.9,.26],kn:[.27,.76,-.1],an:[.21,.46,.28]});
 return bikeCommon(id,r,wr,wf,fr,body,{sus:{p:[.43,.2],t:[.76,.28],b:[.46,.36]},tw:.12,ty:.925,tz:.755,bx:.13,py:.7,pz:.92,dy:1.09,dz:-.4,rr:.315,rf:.31,eye:[0,1.48,.02]})}
// enduro
function makeEnduro(id){const body=new T.Group(),P=new Bld(),D=new Bld(),K=new Bld(),W='#eceae2',GR='#3f6b34',OR='#d9541e';
 const wr=wheel(.335,.07,34,'#26282b',1),wf=wheel(.37,.052,38,'#26282b',1);wr.position.set(0,.335,.74);
 P.loft(W,[[-.32,1.02,.07,.05],[-.2,1.05,.13,.08],[-.02,1.05,.125,.07],[.12,1.03,.09,.04]],{e:2.6});
 for(const s of[-1,1]){P.prof(GR,[[-.5,1.04],[-.26,1.08],[-.04,1.0],[-.18,.82],[-.36,.72],[-.48,.84]],.03,.014,s*.19);P.prof(OR,[[-.46,.98],[-.2,1.0],[-.12,.97],[-.42,.88]],.032,.006,s*.2);P.prof(W,[[.16,.99],[.62,1.02],[.64,.9],[.46,.8],[.26,.82]],.025,.012,s*.155);
  K.tube('#4a4e52',[s*.1,.98,-.36],[s*.15,.5,.1],.022,.022,12);K.tube('#4a4e52',[s*.12,.96,.1],[s*.15,.46,.18],.02,.02,12);K.tube('#4a4e52',[s*.12,.92,.1],[s*.1,.98,.62],.015,.015,10);K.tube('#4a4e52',[s*.08,.84,-.36],[s*.13,.42,-.22],.018,.018,10);K.tube('#4a4e52',[s*.13,.42,-.22],[s*.15,.4,.14],.018,.018,10);D.tg=1;D.tube('#8d9195',[s*.11,.46,.18],[s*.11,.335,.74],.034,.027);D.tg=0;K.cyl('#8d9195',.018,.018,.12,s*.22,.42,.12,0,0,Math.PI/2,10);K.cyl('#7e8286',.075,.075,.05,s*.15,.52,.0,0,0,Math.PI/2,24)}
 P.loft(W,[[.5,.985,.11,.025],[.7,1.03,.115,.025],[.92,1.1,.09,.018],[1.1,1.16,.045,.01]],{e:3});
 D.loft('#15171a',[[-.18,1.12,.06,.02],[-.02,1.1,.1,.035],[.25,1.09,.125,.045],[.55,1.08,.12,.04],[.72,1.07,.06,.02]],{e:3});
 D.loft('#26282b',[[-.2,.5,.08,.1],[-.05,.5,.12,.14],[.14,.48,.11,.12],[.22,.46,.06,.07]],{e:4});for(let i=0;i<8;i++)K.box('#7d8185',.19,.007,.17,0,.63+i*.024,-.12-i*.006,.12);K.box('#3a3d41',.15,.1,.14,0,.84,-.16,.1);P.loft('#2c2f33',[[-.3,.4,.08,.03],[-.1,.35,.11,.03],[.12,.36,.08,.03]],{e:4});
 D.tg=1;K.tg=1;drive(D,K,-.13,.335,.74,.115,.46,.17);D.tg=0;K.tg=0;K.tg=2;K.spring('#e8c229',[0,.5,.34],[0,.88,.26],.046,8,.01);K.tg=0;
 K.tube('#8a7b62',[.06,.78,-.24],[.14,.62,-.32],.022,.022,12);K.tube('#8a7b62',[.14,.62,-.32],[.15,.72,.1],.024,.024,12);K.tube('#8a7b62',[.15,.72,.1],[.17,.86,.36],.026,.032,12);K.tube('#b9bdc1',[.17,.86,.36],[.185,.97,.86],.05,.052,20);K.tube('#2b2d31',[.184,.962,.82],[.187,.985,.92],.053,.044,20);D.cyl('#070707',.03,.03,.02,.1875,.986,.925,Math.PI/2-.23,0,0,14);
 for(let i=0;i<8;i++)for(const s of[-1,1])D.box('#34373a',.07,.006,.02,s*.11,.78+i*.024,-.43);
 body.add(P.mesh(M.paint),D.mesh(M.matte),K.mesh(M.metal),wr);
 for(const s of[-1,1]){const n=sticker(.17,.17,128,128,(g)=>{g.fillStyle='#141518';g.font='800 124px "Barlow Condensed",Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('5',64,70)});n.position.set(s*.182,.91,.43);n.rotation.y=s*Math.PI/2;body.add(n)}
 const fr=new T.Group();fr.position.set(0,1.12,-.44);const F=new Bld(),FD=new Bld(),FP=new Bld(),fw=new V3(0,.37,-.82).sub(fr.position);wf.position.copy(fw);
 for(const s of[-1,1]){F.tube('#c9a24a',[s*.1,.03,-.0],[s*.1,fw.y*.5,fw.z*.55],.032,.032,16);FD.tg=3;FD.tube('#232528',[s*.1,fw.y*.45,fw.z*.5],[s*.1,fw.y,fw.z],.03,.028,16);FD.tg=0;FP.prof(W,[[fw.z*.62-.05,fw.y*.5],[fw.z*.62+.03,fw.y*.5],[fw.z+.06,fw.y+.06],[fw.z-.03,fw.y+.06]],.02,.006,s*.135);
  FD.tube('#151515',[s*.05,.1,.02],[s*.2,.16,.06],.014,.014,12);FD.tube('#151515',[s*.2,.16,.06],[s*.43,.14,.14],.013,.013,12);FD.tube('#0c0c0c',[s*.32,.148,.1],[s*.45,.137,.145],.02,.02,12);FP.loft(GR,[[-.03,.13,.02,.03],[.0,.135,.03,.07],[.06,.14,.02,.05]],{x:s*.4});LED(fr,.05,.022,s*.035,-.02,-.115)}
 F.tube('#8d9195',[-.18,.19,.05],[.18,.19,.05],.011,.011,10);
 FP.loft(W,[[-.1,-.06,.06,.06],[-.07,.02,.12,.13],[-.03,.05,.12,.14],[0,.05,.08,.1]],{e:3});FP.loft(GR,[[-.78,-.26,.03,.008],[-.68,-.235,.08,.014],[-.4,-.2,.11,.025],[-.15,-.185,.1,.025],[.1,-.22,.06,.015],[.22,-.26,.04,.01]],{e:3});
 const np=sticker(.15,.13,160,140,(g,w,h)=>{g.fillStyle='#141518';g.font='800 130px "Barlow Condensed",Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('5',w/2,h/2+4)});np.rotation.y=Math.PI;np.position.set(0,.1,-.1);fr.add(np);
 fr.add(F.mesh(M.metal),FD.mesh(M.matte),FP.mesh(M.paint),wf);
 const r=makeRider(id,{u:[1.12,.2],tilt:1.0,el:[.43,1.36,-.06],ha:[.4,1.28,-.32],hip:[.11,1.1,.18],kn:[.26,.88,-.14],an:[.21,.53,.14],peak:1});
 return bikeCommon(id,r,wr,wf,fr,body,{sus:{p:[.46,.18],t:[.88,.26],b:[.5,.34]},tw:.1,ty:1.06,tz:.95,bx:.11,py:.94,pz:1.02,dy:1.3,dz:-.4,rr:.335,rf:.37,eye:[0,1.7,.02]})}
// čioperis
function makeChopper(id){const body=new T.Group(),P=new Bld(),D=new Bld(),K=new Bld(),R1='#6d1226',GD='#c9a24a',CH='#c3c7ca';
 const wr=wheel(.335,.115,0,CH,1),wf=wheel(.35,.05,0,CH,1);wr.position.set(0,.335,.62);
 P.loft(R1,[[-.52,.9,.05,.04],[-.43,.905,.125,.09],[-.26,.885,.175,.12],[-.05,.83,.125,.085],[.1,.78,.04,.03]],{e:2.2});for(const s of[-1,1])P.loft(GD,[[-.44,.9,.004,.012],[-.26,.89,.006,.018],[-.06,.835,.004,.012]],{x:s*.172,e:2});K.cyl(CH,.035,.035,.025,0,1.01,-.26,-.1,0,0,20);
 P.arc(R1,.335,.62,.365,.385,-.45,2.15,.26);D.loft('#1b120d',[[-.02,.74,.08,.03],[.12,.69,.16,.045],[.28,.685,.17,.05],[.4,.76,.14,.07],[.46,.82,.08,.04]],{e:3});D.loft('#1b120d',[[.46,.77,.08,.025],[.62,.79,.1,.03],[.76,.77,.07,.02]],{e:3});
 for(const s of[-1,1]){K.tube(CH,[s*.1,.72,.72],[s*.085,1.18,.86],.012,.012,10);K.tube('#1a1b1d',[s*.07,.86,-.5],[s*.13,.36,-.36],.024,.024,12);K.tube('#1a1b1d',[s*.13,.36,-.36],[s*.15,.33,.3],.024,.024,12);K.tube('#1a1b1d',[s*.05,.8,-.4],[s*.14,.62,.26],.022,.022,12);K.tube('#1a1b1d',[s*.14,.62,.26],[s*.15,.335,.62],.024,.022,12);K.tube(CH,[s*.14,.4,-.34],[s*.22,.36,-.56],.014,.014,10);K.cyl(CH,.02,.02,.13,s*.28,.36,-.56,0,0,Math.PI/2,12);K.tube(CH,[s*.15,.68,.3],[s*.17,.34,.6],.024,.024,12)}
 K.tube(CH,[-.085,1.18,.86],[.085,1.18,.86],.012,.012,10);
 D.loft('#222427',[[-.3,.42,.1,.1],[-.12,.42,.15,.13],[.1,.42,.15,.13],[.26,.44,.1,.1]],{e:3});for(const s of[-1,1]){K.cyl(CH,.11,.11,.04,s*.17,.42,-.06,0,0,Math.PI/2,30);K.cyl(CH,.07,.07,.05,s*.17,.44,.16,0,0,Math.PI/2,24)}
 for(const[q,z0,rx]of[[-1,-.16,-.42],[1,.04,.36]]){const dy=Math.cos(rx),dz=Math.sin(rx);for(let i=0;i<9;i++)K.cyl(i%2?'#5c6064':'#9a9ea2',i%2?.07:.088,i%2?.07:.088,.016,0,.5+i*.019*dy,z0+i*.019*dz,rx,0,0,24);K.box(CH,.15,.06,.13,0,.5+.19*dy,z0+.19*dz,rx);for(const s of[-.04,.04])K.tube(CH,[.12+s*.2,.44,-.04],[.1,.5+.17*dy,z0+.17*dz+s],.008,.008,8)}
 K.cyl(CH,.075,.075,.06,.15,.62,-.07,0,0,Math.PI/2,26);
 for(const[y,z,e]of[[.3,-.3,.95],[.38,.1,1.05]]){K.tube(CH,[.08,.58,z],[.2,y+.05,z-.06+.1],.026,.026,14);K.tube(CH,[.2,y+.05,z+.04],[.22,y,e-.25],.03,.034,16);K.tube(CH,[.22,y,e-.25],[.23,y+.02,e],.036,.052,18);D.cyl('#0a0a0a',.046,.046,.01,.23,y+.02,e+.002,Math.PI/2,0,0,16)}
 drive(D,K,-.17,.335,.62,.12,.42,.16);
 body.add(P.mesh(M.paint),D.mesh(M.matte),K.mesh(M.metal),wr);
 for(const s of[-1,1]){const n=sticker(.2,.09,256,116,(g,w,h)=>{g.fillStyle='#e7c677';g.font='italic 800 80px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText('Jurgen',w/2,h/2,w-20)});n.position.set(s*.178,.92,-.28);n.rotation.y=s*Math.PI/2;body.add(n)}
 const fr=new T.Group();fr.position.set(0,.98,-.54);const F=new Bld(),FD=new Bld(),FP=new Bld(),fw=new V3(0,.35,-1.22).sub(fr.position);wf.position.copy(fw);
 for(const s of[-1,1]){F.tube(CH,[s*.09,.04,.04],[s*.09,fw.y,fw.z],.026,.024,16);F.tube(CH,[s*.05,.06,.04],[s*.2,.16,.08],.015,.015,12);F.tube(CH,[s*.2,.16,.08],[s*.32,.3,.12],.015,.015,12);F.tube(CH,[s*.32,.3,.12],[s*.42,.27,.24],.014,.014,12);FD.tube('#0c0c0c',[s*.38,.28,.19],[s*.46,.258,.29],.021,.021,12);F.tube(CH,[s*.33,.3,.14],[s*.37,.44,.12],.007,.007,8);FD.loft('#222',[[.1,.46,.04,.04],[.12,.46,.055,.05],[.135,.46,.045,.042]],{x:s*.38,e:2});const m=new T.Mesh(new T.CircleGeometry(.04,22),M.visor);m.position.set(s*.38,.46,.14);fr.add(m)}
 for(const y of[-.02,-.16]){const t=y/fw.y;F.box(CH,.23,.03,.06,0,y,fw.z*t+.02,.4)}
 F.ball(CH,0,-.06,-.12,.1,1,1,.95);const hl=new T.Mesh(new T.CircleGeometry(.078,26),M.white);hl.rotation.y=Math.PI;hl.position.set(0,-.06,-.212);fr.add(hl);
 FP.tg=3;FP.arc(R1,fw.y,fw.z,.365,.38,.35,1.9,.12);FP.tg=0;fr.add(F.mesh(M.metal),FD.mesh(M.matte),FP.mesh(M.paint),wf);
 const r=makeRider(id,{u:[.76,.24],tilt:.15,el:[.45,1.12,-.04],ha:[.42,1.235,-.3],hip:[.13,.75,.2],kn:[.3,.72,-.24],an:[.27,.44,-.5]});
 const bk=bikeCommon(id,r,wr,wf,fr,body,{sus:{},tw:.12,ty:.66,tz:.975,bx:.13,py:.5,pz:1.03,dy:1.06,dz:-.42,rr:.335,rf:.35,eye:[0,1.4,.12]});return bk}
