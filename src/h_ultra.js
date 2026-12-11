// ---------- v13: Ultra grafika ----------
// režimas: auto (Ultra, kol telefonas spėja), ultra, max (be Ultra)
G.uMode=(()=>{try{return localStorage.getItem('dpvumode')||'auto'}catch(e){return 'auto'}})();G.mob=/iPhone|iPad|Android|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform);G.ultraDrop=G.mob;
function UL(){return G.uMode=='ultra'||G.uMode=='auto'&&!G.ultraDrop}
function wxe(){return G.wxe||wxBase(G.wx||'diena')}
function hqLabel(){return G.uMode=='ultra'?'Grafika: Ultra':G.uMode=='max'?'Grafika: maksimali':'Grafika: automatinė'}
function cycleHq(){G.uMode=G.uMode=='auto'?'ultra':G.uMode=='ultra'?'max':'auto';try{localStorage.setItem('dpvumode',G.uMode)}catch(e){}G.ultraDrop=G.mob;G.hq=G.uMode!='auto';G.lockHq=G.hq;if(G.hq)post.ao=true;G.scale=1;resize();applyUltra();$('#bHq').textContent=hqLabel()}
function applyUltra(){const u=UL();if(SUNF)SUNF.visible=u;if(GRS)GRS.mesh.visible=u&&!GFXU.snow.value;post.u.ssr.value.y=u?1:0;GFXU.par.value=u?1:0;for(const l of NL.all)l.visible=u;shadowQ()}

// --- žaibai ir griaustinis ---
const ZB={t:12,f:0};
function thunder(dl){if(!A||G.muted)return;const c=A.c,t=c.currentTime+dl,n=c.sampleRate*3.4,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){l=l*.985+(Math.random()*2-1)*.06;d[i]=l*(1+Math.sin(i/n*40)*.3)}const s=c.createBufferSource();s.buffer=b;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(320,t);f.frequency.exponentialRampToValueAtTime(70,t+3.2);const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1.8,t+.08);g.gain.exponentialRampToValueAtTime(.001,t+3.3);s.connect(f);f.connect(g);g.connect(A.out);s.start(t)}
function stepStorm(dt){const L=G.L||{};if(!(L.rain>.6)||G.state=='menu'){ZB.f=Math.max(0,ZB.f-dt*6);return}ZB.t-=dt;if(ZB.t<0){ZB.t=14+Math.random()*26;ZB.f=1;ZB.n=Math.random()<.5?2:1;thunder(.6+Math.random()*2.2)}
 if(ZB.f>0){ZB.f=Math.max(0,ZB.f-dt*5);const fl=ZB.f*(ZB.n>1&&ZB.f<.5?.8:.55)*(Math.sin(ZB.f*40)>-.3?1:.2);post.u.fl.value=Math.max(post.u.fl.value,fl*.45);hemi.intensity=(L.hemi?L.hemi[2]:1)+fl*5}}

// --- paros laikas / permainingas oras: gyvas perėjimas ---
const WB={env:-1};
function stepWeather(dt){const w=G.wx;let w2=null,b=0;const ride=G.state=='ride'||G.state=='pause'||G.state=='result';const pr=ride&&S.finish?clamp((B.s||0)/S.finish,0,1):0;
 if(w=='prieblanda'){w2='naktis';b=clamp(pr*1.15-.05,0,1)}else if(w=='permaina'){w2='lietus';b=sm(.28,.5,pr)}
 const ch=G.wx2!==w2||Math.abs((G.wb||0)-b)>.004;G.wx2=w2;G.wb=b;G.wxe=w2&&b>.5?w2:wxBase(w);
 if(ch&&w2){liveLook();if(Math.abs(b-WB.env)>.18||(b==0||b==1)&&WB.env!==b){WB.env=b;envLook()}}else if(!w2)WB.env=-1}

// --- žiema ---
let SNOW=null;
function initSnow(){const n=2200,q=new Float32Array(n*3),r=new Float32Array(n);for(let i=0;i<n;i++){q.set([Math.random()*50,Math.random()*20,Math.random()*50],i*3);r[i]=Math.random()}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(q,3));g.setAttribute('r',new T.BufferAttribute(r,1));
 SNOW=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uT:TIME,cp:WXU.cp,sn:GFXU.snow},vertexShader:'attribute float r;uniform float uT,sn;uniform vec3 cp;varying float a;void main(){vec3 p=position;float t=uT*(.6+r*.5);p.y=mod(p.y-t*1.6,20.);p.x+=sin(t*.9+r*30.)*1.2+t*.4;p.z+=cos(t*.7+r*11.)*.9;p.xz=cp.xz+mod(p.xz-cp.xz,50.)-25.;p.y+=cp.y-6.;vec4 mv=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=min(26.,sn*(.035+r*.04)*900./max(.6,-mv.z));a=sn*(1.-smoothstep(16.,25.,length(p.xz-cp.xz)));}',fragmentShader:'varying float a;void main(){float d=length(gl_PointCoord-.5);float al=smoothstep(.5,.15,d)*a*.85;if(al<.01)discard;gl_FragColor=vec4(.95,.97,1.,al);}'}));SNOW.frustumCulled=false;SNOW.renderOrder=5;scene.add(SNOW)}
let WATM=[],FLM=[];
function stepSnow(){const sn=(G.L&&G.L.snow)||0;GFXU.snow.value=sn;GFXU.ice=sn>.5;if(SNOW)SNOW.visible=sn>.01&&G.state!='drink';
 if(world.grass)world.grass.gi.visible=sn<.5;for(const m of FLM)m.visible=sn<.5;if(GRS)GRS.mesh.visible=UL()&&sn<.5;
 for(const w of WATM){const u=w.userData;if(!u.b0)u.b0={c:w.color.clone(),r:w.roughness,n:w.normalScale.x};if(sn>.5){w.color.set('#c3d0d8');w.roughness=.32;w.normalScale.set(.05,.05)}else{w.color.copy(u.b0.c);w.roughness=u.b0.r;w.normalScale.set(u.b0.n,u.b0.n)}}}

// --- vandens bangos ---
function waterUp(){WATM=[];FLM=[];world.g.traverse(o=>{const m=o.material;if(!o.isMesh&&!o.isInstancedMesh||!m)return;if(m.normalMap&&m.normalMap===world.wn&&!WATM.includes(m)){WATM.push(m);if(!m.userData.wv){m.userData.wv=1;const pv=m.onBeforeCompile,pk=m.customProgramCacheKey?m.customProgramCacheKey.call(m):'';m.onBeforeCompile=function(sh,r){pv.call(this,sh,r);sh.uniforms.uT=TIME;sh.fragmentShader='uniform float uT;\n'+sh.fragmentShader.replace('#include <normal_fragment_maps>','vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;vec3 mapN2=texture2D(normalMap,vNormalMapUv*2.7+vec2(-uT*.021,uT*.013)).xyz*2.-1.;vec3 mapN3=texture2D(normalMap,vNormalMapUv*.37+vec2(uT*.006,-uT*.009)).xyz*2.-1.;mapN=normalize(mapN+mapN2*.7+mapN3*.9);mapN.xy*=normalScale;normal=normalize(tbn*mapN);')};m.customProgramCacheKey=()=>'wave'+pk;m.roughness=Math.min(m.roughness,.06);m.envMapIntensity=1.35;m.needsUpdate=true}}
  if(m.map===TX.flower)FLM.push(o)})}

// --- sniegas, lapų šešėliai, parallax: papildomas įšvirkštimas į pasaulio medžiagas ---
function ultraMats(){const seen=new Set();world.g.traverse(o=>{const m=o.material;if(!o.isMesh&&!o.isInstancedMesh||!m||Array.isArray(m)||seen.has(m)||!m.userData.cs||m.userData.ul)return;seen.add(m);m.userData.ul=1;const prev=m.onBeforeCompile,road=m===world.rm||m===M.gravelR||m===M.sandR,par=(m===M.gravelR||m===M.sandR||m===world.rm)&&m.map;
  m.onBeforeCompile=function(sh,r){prev.call(this,sh,r);sh.uniforms.uSn=GFXU.snow;sh.uniforms.uDap=GFXU.dap;sh.uniforms.uPar=GFXU.par;sh.uniforms.uT2=TIME;
   let f=sh.fragmentShader;f='uniform float uSn,uDap,uPar,uT2;\n'+f;
   const snow='{vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz);float sn2='+(road?'uSn*smoothstep(.5,.78,csN(vCs*.6)*.7+csN(vCs*2.9)*.3)*.9':'uSn*smoothstep(.25,.7,wn.y)*(.82+.18*csN(vCs*.4))')+';diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.87,.91),sn2);}\n';
   f=f.replace('#include <lights_physical_fragment>',snow+'#include <lights_physical_fragment>').replace('#include <lights_lambert_fragment>',snow+'#include <lights_lambert_fragment>');
   f=f.replace('if(uCs.z>.001){','if(uDap>.001){vec2 dp=vCs*.33+vec2(sin(uT2*.7)*.15,cos(uT2*.53)*.12);float dn=csN(dp)*.55+csN(dp*2.7+1.7)*.45;float kd=1.-uDap*smoothstep(.42,.6,dn);reflectedLight.directDiffuse*=kd;reflectedLight.directSpecular*=kd;}\nif(uCs.z>.001){');
   if(par)f=f.replace('#include <map_fragment>','vec2 pUv=vMapUv;if(uPar>.5){vec3 dpx=dFdx(-vViewPosition),dpy=dFdy(-vViewPosition);vec2 dux=dFdx(vMapUv),duy=dFdy(vMapUv);vec3 nn=normalize(vNormal);vec3 tt=normalize(dpx*duy.y-dpy*dux.y);vec3 bb=normalize(cross(nn,tt));vec3 vv=normalize(vViewPosition);vec3 vt=vec3(dot(vv,tt),dot(vv,bb),dot(vv,nn));float hs='+(m===world.rm?'.006':'.022')+';vec2 dlt=vt.xy/max(vt.z,.25)*hs/6.;float h=1.;vec2 uu=vMapUv;for(int i=0;i<6;i++){float ht=dot(texture2D(map,uu).rgb,vec3(.33));if(ht>=h)break;h-=1./6.;uu-=dlt;}pUv=uu;}\nvec4 sampledDiffuseColor=texture2D(map,pUv);diffuseColor*=sampledDiffuseColor;');
   sh.fragmentShader=f};
  const pk=m.customProgramCacheKey?m.customProgramCacheKey.call(m):'';m.customProgramCacheKey=()=>'ul'+(road?1:0)+(par?1:0)+pk;m.needsUpdate=true})}
function treesSnow(){for(const k in TREES){const t=TREES[k];if(!t.lm||t.lm.userData.sn)continue;t.lm.userData.sn=1;const prev=t.lm.onBeforeCompile;t.lm.onBeforeCompile=function(sh,r){prev.call(this,sh,r);sh.uniforms.uSn=GFXU.snow;sh.fragmentShader='uniform float uSn;\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb=mix(diffuseColor.rgb,vec3(.9,.93,.96),uSn*.6);')};t.lm.customProgramCacheKey=()=>'trsn';t.lm.alphaToCoverage=true;t.lm.needsUpdate=true;const fm=Array.isArray(t.im)?t.im[1]:null;if(fm&&!fm.userData.sn){fm.userData.sn=1;fm.onBeforeCompile=sh=>{sh.uniforms.uSn=GFXU.snow;sh.fragmentShader='uniform float uSn;\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb=mix(diffuseColor.rgb,vec3(.9,.93,.96),uSn*.6);')};fm.customProgramCacheKey=()=>'farsn';fm.needsUpdate=true}}}

// --- 3D žolė (tūkstančiai stiebelių aplink motociklą) ---
let GRS=null;
function buildGrass3D(){if(GRS){scene.remove(GRS.mesh);GRS.mesh.geometry.dispose();GRS.ht.dispose();GRS.ct.dispose();GRS=null}const h=world.hm;if(!h||S.city)return;const{Y,D,a,c,G:g,W,H,CO}=h;
 const hd=new Uint16Array(W*H*4),cd=new Uint8Array(W*H*4);for(let k=0;k<W*H;k++){const d=Math.sqrt(D[k]),r=CO[k*3],gg=CO[k*3+1],b=CO[k*3+2];const gr=gg-(r+b)*.5;hd[k*4]=T.DataUtils.toHalfFloat(D[k]>1e8?-999:Y[k]);hd[k*4+1]=T.DataUtils.toHalfFloat(Math.min(d,600));hd[k*4+2]=0;hd[k*4+3]=T.DataUtils.toHalfFloat(gr);cd[k*4]=Math.min(255,r*255);cd[k*4+1]=Math.min(255,gg*255);cd[k*4+2]=Math.min(255,b*255);cd[k*4+3]=255}
 const ht=new T.DataTexture(hd,W,H,T.RGBAFormat,T.HalfFloatType);ht.magFilter=ht.minFilter=T.LinearFilter;ht.needsUpdate=true;const ct=new T.DataTexture(cd,W,H,T.RGBAFormat);ct.magFilter=ct.minFilter=T.LinearFilter;ct.colorSpace=T.SRGBColorSpace;ct.needsUpdate=true;
 const N=G.mob?140:180,bg=new T.InstancedBufferGeometry();const P=[],UV=[];for(const[x,y]of[[-.5,0],[.5,0],[-.4,.35],[.4,.35],[-.22,.7],[.22,.7],[0,1]]){P.push(x,y,0);UV.push(x+.5,y)}bg.setAttribute('position',new T.Float32BufferAttribute(P,3));bg.setAttribute('uv',new T.Float32BufferAttribute(UV,2));bg.setAttribute('normal',new T.Float32BufferAttribute(new Array(21).fill(0).map((_,i)=>i%3==1?1:0),3));bg.setIndex([0,1,2,1,3,2,2,3,4,3,5,4,4,5,6]);bg.instanceCount=N*N;
 const m=new T.MeshLambertMaterial({side:T.DoubleSide,color:'#ffffff'});const cs=.34;
 m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,{uHt:{value:ht},uCt:{value:ct},uO:{value:new T.Vector4(a,c,W*g,H*g)},uC:{value:cam.position},uT:TIME,uWd:GFXU.wind,uBk:GFXU.bk});
  sh.vertexShader='uniform sampler2D uHt,uCt;uniform vec4 uO;uniform vec3 uC,uBk;uniform float uT,uWd;varying vec3 vGc;varying float vGy,vFl;\nfloat gh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   float id=float(gl_InstanceID);float N=${N}.;vec2 cell=vec2(mod(id,N),floor(id/N))-N*.5;vec2 base=floor(uC.xz/${cs})+cell;float r1=gh(base),r2=gh(base+17.3),r3=gh(base+5.1);vec2 wp=(base+vec2(r1,r2))*${cs};
   vec2 tuv=(wp-uO.xy)/uO.zw;vec4 hs=texture2D(uHt,tuv);float dc=length(wp-uC.xz),fade=1.-smoothstep(N*${cs}*.32,N*${cs}*.5,dc);
   float ok=step(5.9,hs.y)*step(-900.,hs.x)*smoothstep(-.02,.05,hs.w)*step(0.,tuv.x)*step(tuv.x,1.)*step(0.,tuv.y)*step(tuv.y,1.);
   vec2 fc=floor(wp/42.);float fh=gh(fc+3.7),fl=step(.64,fh)*step(9.,hs.y);vFl=fl*(fh>.86?2.:1.);float sc=(.28+r3*.42)*fade*ok*(1.+fl*1.5);float ang=r1*6.283;vec3 tp=position;tp.x*=.09*(.7+r2*.6)*(1.+fl*.6);tp.y*=sc;
   float bend=tp.y*tp.y*2.2;vec2 wdir=vec2(1.,.35);float gw=sin(uT*2.1+wp.x*.37+wp.y*.29)*.5+sin(uT*.8+wp.x*.05)*.6+.4;vec2 off=wdir*gw*uWd*.18*bend+wdir*fl*sin(uT*2.4-dot(wp,wdir)*.22)*.22*uWd*bend;vec2 dd=wp-uBk.xz;float dl=length(dd);float pu=(1.-smoothstep(.4,1.8,dl))*step(abs(hs.x-uBk.y),2.5);off+=dd/max(dl,.01)*pu*bend*1.6;
   vec3 transformed=vec3(cos(ang)*tp.x+off.x,tp.y*(1.-pu*.5),sin(ang)*tp.x+off.y)+vec3(wp.x,hs.x-.03,wp.y);
   vGc=texture2D(uCt,tuv).rgb*(.75+r2*.5);vGy=position.y;`).replace('#include <beginnormal_vertex>','vec3 objectNormal=vec3(0.,1.,0.);');
  sh.fragmentShader='varying vec3 vGc;varying float vGy,vFl;\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb=vGc*vec3(.95,1.08,.8)*mix(.55,1.25,vGy);if(vFl>1.5)diffuseColor.rgb=mix(vec3(.25,.42,.12),vec3(1.,.86,.12),smoothstep(.55,.85,vGy));else if(vFl>.5)diffuseColor.rgb=mix(vec3(.5,.42,.2),vec3(.92,.78,.42),vGy);')};m.customProgramCacheKey=()=>'grass3d'+N;
 const mesh=new T.Mesh(bg,m);mesh.frustumCulled=false;mesh.receiveShadow=true;scene.add(mesh);GRS={mesh,ht,ct};applyUltra()}

// --- naktinės šviesos: mašinų žibintai, žibintai kaimuose, langai ---
const NL={car:[],lamp:[],all:[]};
function initNightLights(){for(let i=0;i<2;i++){const l=new T.SpotLight('#ffe8c8',0,70,.5,.6,1.4);l.castShadow=false;scene.add(l,l.target);NL.car.push(l);NL.all.push(l)}for(let i=0;i<3;i++){const l=new T.PointLight('#ffb35c',0,26,1.7);scene.add(l);NL.lamp.push(l);NL.all.push(l)}}
function buildVillageLights(){world.lamps=[];world.win=null;if(S.city||!world.vf)return;const R=rng(S.seed*23+1),poles=[],glows=[];for(const v of world.vf.vil){for(let s=v.s-80;s<v.s+80;s+=36){if(s<20||s>S.len-20)continue;const sd=v.sd,x=sd*6.4,p=at(s,x);if(inWater(s,x,1))continue;const y=ground(s,x,p.x,p.z);poles.push(new M4().compose(new V3(p.x,y,p.z),new T.Quaternion().setFromEuler(new T.Euler(0,-p.h+(sd>0?Math.PI:0),0)),new V3(1,1,1)));const hp=new V3(p.x,y+6.6,p.z).add(new V3(Math.cos(p.h),0,Math.sin(p.h)).multiplyScalar(-sd*1.3));glows.push(hp);world.lamps.push({s,pos:hp})}}
 if(poles.length){const b=new Bld();b.cyl('#5d6166',.07,.1,6.8,0,3.4,0,0,0,0,8);b.tube('#5d6166',[0,6.7,0],[0,6.8,1.3],.05,.05,6);b.box('#3a3d40',.3,.12,.5,0,6.7,1.3);const im=new T.InstancedMesh(b.geo(),M.matte,poles.length);poles.forEach((m,i)=>im.setMatrixAt(i,m));im.castShadow=true;world.g.add(im);
  const gp=new Float32Array(glows.length*3);glows.forEach((p,i)=>gp.set([p.x,p.y-.05,p.z],i*3));const gg=new T.BufferGeometry();gg.setAttribute('position',new T.BufferAttribute(gp,3));world.lampG=new T.Points(gg,new T.PointsMaterial({map:TX.soft,color:'#ffcf8a',size:3.2,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:0}));world.lampG.renderOrder=4;world.g.add(world.lampG)}
 if(world.vf.win.length){const g=new T.PlaneGeometry(1,1);const im=new T.InstancedMesh(g,new T.MeshBasicMaterial({color:'#ffc77a',transparent:true,opacity:0,fog:true}),world.vf.win.length);world.vf.win.forEach((m,i)=>{im.setMatrixAt(i,m);im.setColorAt(i,new T.Color().setHSL(.09+R()*.04,.8,.45+R()*.3))});im.frustumCulled=false;world.g.add(im);world.win=im}}
const _nl=new V3();
function stepNight(){const L=G.L||{},nt=clamp((L.stars||0)*1.2+(wxe()=='rukas'?.15:0),0,1),u=UL();if(world.lampG)world.lampG.material.opacity=nt*1.0;if(world.win){world.win.material.opacity=nt*.95;world.win.visible=nt>.02}
 for(const l of NL.all)l.intensity=0;if(!u||nt<.05||!B)return;const P=bikes[G.drv];if(!P)return;const bp=P.root.position;
 const cs=world.cars.filter(c=>c.g.visible&&c.kind!='bike'&&Math.abs(c.s-B.s)<90).sort((x,y)=>Math.abs(x.s-B.s)-Math.abs(y.s-B.s)).slice(0,2);cs.forEach((c,i)=>{const l=NL.car[i],x=(c.lx??(c.dir>0?1.95:-1.95)),q=at(c.s+c.dir*2.3,x);l.position.set(q.x,q.y+.75,q.z);const t=at(c.s+c.dir*22,x);l.target.position.set(t.x,t.y,t.z);l.target.updateMatrixWorld();l.intensity=90*nt});
 if(world.lamps){const ls=world.lamps.filter(q=>Math.abs(q.s-B.s)<70).sort((x,y)=>Math.abs(x.s-B.s)-Math.abs(y.s-B.s)).slice(0,3);ls.forEach((q,i)=>{const l=NL.lamp[i];l.position.copy(q.pos);l.intensity=45*nt})}}

// --- akių prisitaikymas, saulės atspindžiai objektyve, purvas/vabzdžiai ant objektyvo ---
const EY={e:1,dirt:null,spl:null,sc:null,n:0,t:0};
function initLens(){const c=cnv(512,512,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);const R=rng(77);for(let i=0;i<70;i++){const x=R()*w,y=R()*h,r=8+R()*60,a=.05+R()*.18;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(255,240,220,${a})`);gr.addColorStop(1,'rgba(255,240,220,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}for(let i=0;i<14;i++){g.strokeStyle=`rgba(255,255,255,${.04+R()*.06})`;g.lineWidth=1+R()*3;g.beginPath();const x=R()*w,y=R()*h;g.moveTo(x,y);g.bezierCurveTo(x+R()*90-45,y+R()*90-45,x+R()*90-45,y+R()*90-45,x+R()*140-70,y+R()*140-70);g.stroke()}});EY.dirt=ctex(c,false,false);post.u.dirt.value=EY.dirt;
 EY.sc=document.createElement('canvas');EY.sc.width=EY.sc.height=512;EY.spl=new T.CanvasTexture(EY.sc);post.u.spl.value=EY.spl}
function splat(kind){const g=EY.sc.getContext('2d'),x=Math.random()*512,y=Math.random()*512*.85;if(EY.n>60)return;EY.n++;if(kind=='mud'){g.fillStyle=`rgba(${70+Math.random()*30|0},${52+Math.random()*20|0},${32+Math.random()*12|0},.85)`;const r=3+Math.random()*9;g.beginPath();g.ellipse(x,y,r,r*(.6+Math.random()*.5),Math.random()*3,0,TAU);g.fill();for(let k=0;k<6;k++){g.beginPath();g.arc(x+(Math.random()-.5)*r*4,y+(Math.random()-.5)*r*4,Math.random()*2.5,0,TAU);g.fill()}if(Math.random()<.5){g.fillRect(x-1,y,2,r*2.5)}}else{g.fillStyle='rgba(40,38,30,.8)';g.beginPath();g.arc(x,y,1.5+Math.random()*1.5,0,TAU);g.fill();g.fillStyle='rgba(200,190,120,.35)';g.beginPath();g.ellipse(x+2,y+1,4+Math.random()*4,2,Math.random()*3,0,TAU);g.fill()}EY.spl.needsUpdate=true}
function clearSplats(){if(!EY.sc)return;EY.sc.getContext('2d').clearRect(0,0,512,512);EY.n=0;EY.spl.needsUpdate=true}
function canopy(){if(!world.tm||!B)return 0;let n=0;const P=bikes[G.drv];if(!P)return 0;const bx=P.root.position.x,bz=P.root.position.z;for(const k in world.tm){const l=world.tm[k].l;let lo=0,hi=l.length;while(lo<hi){const m=lo+hi>>1;if(l[m].s<B.s-16)lo=m+1;else hi=m}for(let i=lo;i<l.length&&l[i].s<B.s+16;i++){const e=l[i].m.elements;if(Math.hypot(e[12]-bx,e[14]-bz)<14)n+=k=='bush'?.2:1}}return clamp(n/9,0,1)}
function stepLens(dt){const L=G.L||{};EY.t-=dt;if(EY.t<0){EY.t=.4;EY.cn=canopy()}const tgt=1+(EY.cn||0)*.32*(L.stars?.3:1);EY.e+=(tgt-EY.e)*Math.min(1,dt*(tgt>EY.e?.6:1.4));post.u.ex.value=(G.exBase||L.ex||1)*EY.e;
 post.u.flr.value=L.stars||L.rain>.5||L.snow>.5?0:wxe()=='rukas'?.15:1;post.u.dirtA.value=post.u.flr.value*.35;
 if(G.state=='ride'&&B.v>8&&!B.air){if(isGrav(B.s)&&Math.random()<dt*B.v*.012*(G.cockpit?2:1))splat('mud');else if(!L.rain&&!L.snow&&(wxe()=='saule'||wxe()=='diena')&&Math.random()<dt*.06*(G.cockpit?3:1))splat('bug')}
 post.u.splA.value=G.cockpit?.9:.45}

// --- aukščio rūkas (slėniuose ir virš vandens) ---
function stepHFog(){const L=G.L||{},w=wxe(),u=post.u;if(!S||S.city){u.hf.value.w=0;return}if(world.ymin==null){let m=1e9;for(let i=0;i<S.n;i+=4)m=Math.min(m,S.y[i]);world.ymin=m}
 const amt={rukas:1,saule:.7,diena:.3,naktis:.55,lietus:.45,ziema:.25}[w]??.3;u.hf.value.set(.016*(w=='rukas'?2:1),world.ymin+(w=='rukas'?5:2.5),w=='rukas'?.11:.18,amt*(S.coast?.6:1));
 const c=scene.fog?scene.fog.color:new T.Color(1,1,1);u.hfc.value.set(c.r,c.g,c.b).multiplyScalar(L.stars?1:1.15);u.sdir.value.copy(S.sd||new V3(0,1,0))}

// --- vairuotojo judesiai ---
function riderGest(bk,o){const lm=bk.rd&&bk.rd.userData.limbs;if(!lm||bk._wreck)return;const v=bk._sp||0,dt=bk._dt||.016;
 bk.up.position.x=-(o.st||0)*.035;if(o.brake){lm.aL.rotation.x=lm.aR.rotation.x=-.07}
 const gear=bk===bikes[G.drv]&&B&&B.gear?B.gear:v<11?1:v<19?2:v<27?3:v<35?4:5;if(bk._gear!=null&&gear>bk._gear&&(o.gas||0)>.5)bk._shift=.28;bk._gear=gear;if(bk._shift>0){bk._shift-=dt;const k=Math.sin((1-bk._shift/.28)*Math.PI);if(!lm.down.visible)lm.lL.rotation.x=-.22*k;lm.aL.rotation.z=.05*k}
 if(bk._wave>0){bk._wave-=dt;const t=bk._wave;lm.aL.rotation.set(-1.35+Math.sin(t*16)*.25,.3,-.9)}}
function stepWave(){if(G.state!='ride'||!opp||MP.race){WV.d=null;return}const d=B.s-opp.s;if(WV.d!=null&&WV.d<0&&d>=0&&Math.abs(B.x-(opp.x??B.x))<6){const P=bikes[G.drv];if(P&&Math.random()<.8)P._wave=1.3}WV.d=d}
const WV={d:null};

// --- gyva aplinka: gandrai, karvės, žiūrovai finiše, kaminų dūmai, valtys ---
function buildLife(){world.life={cows:[],storks:[],fans:null,smoke:null};if(S.city)return;const R=rng(S.seed*29+7),open=!S.forest&&!S.coast;
 const stork=(()=>{const b=new Bld();b.ball('#f4f4f2',0,0,0,.22,1,.9,1.8);b.ball('#121212',0,.02,.12,.2,1.05,.6,1.3);b.limb('#f4f4f2',[0,.08,-.3],[0,.38,-.42],.06,.045);b.ball('#f4f4f2',0,.42,-.45,.07);b.tube('#d8452a',[0,.41,-.5],[0,.37,-.72],.022,.006,6);for(const s of[-.06,.06])b.tube('#d8452a',[s,-.15,0],[s,-.6,.02],.014,.012,5);return b.geo()})(),nest=(()=>{const b=new Bld();b.cyl('#6b5233',.6,.45,.35,0,0,0,0,0,0,12);b.cyl('#4a3a24',.12,.14,9,0,-4.6,0,0,0,0,8);return b.geo()})();
 const cow=(()=>{const b=new Bld();b.box('#ffffff',.75,.7,1.6,0,1.05,0);b.box('#ffffff',.5,.45,.55,0,1.1,-1.0);for(const[x,z]of[[-.25,-.6],[.25,-.6],[-.25,.6],[.25,.6]])b.box('#ffffff',.14,.75,.14,x,.38,z);b.box('#e8c8b0',.3,.2,.18,0,.98,-1.3);b.tube('#ffffff',[0,1.25,.8],[0,.7,.95],.03,.02,5);return b.geo()})();
 const cm=new T.MeshStandardMaterial({roughness:.85,map:COWTX||(COWTX=ctex(cnv(256,256,(g,w,h)=>{g.fillStyle='#f2efe8';g.fillRect(0,0,w,h);const r=rng(9);g.fillStyle='#1d1b19';for(let i=0;i<16;i++){g.beginPath();g.ellipse(r()*w,r()*h,10+r()*30,8+r()*22,r()*3,0,TAU);g.fill()}}),true,true))});
 const cl=[],sl=[],nl=[];
 if(open){for(let s=150;s<S.len-100;s+=260+R()*240){const sd=R()<.5?-1:1,x0=sd*(26+R()*40);if(inWater(s,x0,8))continue;const n=4+(R()*7|0),tint=R()<.5;for(let k=0;k<n;k++){const ss=s+(R()-.5)*40,x=x0+(R()-.5)*22,p=at(ss,x);if(tooNear(p.x,p.z,ss,x))continue;const y=ground(ss,x,p.x,p.z);cl.push({p:new V3(p.x,y,p.z),r:R()*TAU,ph:R()*9,c:tint&&R()<.6?new T.Color('#8a5a38'):new T.Color('#ffffff')})}}
  for(let s=200;s<S.len-100;s+=380+R()*400){const sd=R()<.5?-1:1,x=sd*(14+R()*20),p=at(s,x);if(inWater(s,x,4)||tooNear(p.x,p.z,s,x))continue;const y=ground(s,x,p.x,p.z)+9.2;nl.push(new M4().compose(new V3(p.x,y,p.z),new T.Quaternion(),new V3(1,1,1)));sl.push({p:new V3(p.x,y+.35,p.z),r:R()*TAU,ph:R()*9});if(R()<.6)sl.push({p:new V3(p.x+.25,y+.35,p.z+.1),r:R()*TAU,ph:R()*9})}}
 const mk=(geo,mat,n)=>{const im=new T.InstancedMesh(geo,mat,Math.max(1,n));im.castShadow=true;im.frustumCulled=false;world.g.add(im);return im};
 if(cl.length){const im=mk(cow,cm,cl.length);cl.forEach((c,i)=>im.setColorAt(i,c.c));world.life.cows={im,l:cl}}
 if(nl.length){const im=mk(nest,M.matte,nl.length);nl.forEach((m,i)=>im.setMatrixAt(i,m))}
 if(sl.length){world.life.storks={im:mk(stork,M.matte,sl.length),l:sl}}
 // žiūrovai finiše
 {const fl=[],n=46;for(let i=0;i<n;i++){const sd=i%2?1:-1,ss=S.finish-28+(i/n)*46+(R()-.5)*2,x=sd*(6.6+R()*2.6),p=at(ss,x);fl.push({p:new V3(p.x,ground(ss,x,p.x,p.z),p.z),r:-p.h+(sd>0?-Math.PI/2:Math.PI/2),ph:R()*9,c:new T.Color().setHSL(R(),.6,.45),f:R()<.4})}
  const body=(()=>{const b=new Bld();b.box('#ffffff',.42,.62,.26,0,1.15,0);b.box('#2b2f3a',.38,.8,.24,0,.42,0);b.ball('#e2b48f',0,1.62,0,.13);return b.geo()})(),flag=(()=>{const b=new Bld();b.cyl('#9a9a9a',.012,.012,1.2,.28,1.6,0,0,0,0,5);const g=new T.PlaneGeometry(.6,.38,6,1);g.translate(.58,2.0,0);b.add(g,'#fdb913');const g2=new T.PlaneGeometry(.6,.13,6,1);g2.translate(.58,1.87,.001);b.add(g2,'#006a44');const g3=new T.PlaneGeometry(.6,.13,6,1);g3.translate(.58,1.74,.002);b.add(g3,'#c1272d');return b.geo()})();
  const bm=new T.MeshStandardMaterial({roughness:.8});const fm=new T.MeshStandardMaterial({vertexColors:true,side:2,roughness:.8});fm.onBeforeCompile=sh=>{sh.uniforms.uT=TIME;sh.vertexShader='uniform float uT;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat fw=max(0.,position.x-.28);transformed.z+=sin(uT*7.+position.x*8.+instanceMatrix[3].x)*.07*fw;')};fm.customProgramCacheKey=()=>'flag';
  const bi=mk(body,bm,fl.length);fl.forEach((f,i)=>bi.setColorAt(i,f.c));const fi=mk(flag,fm,fl.filter(f=>f.f).length);world.life.fans={bi,fi,l:fl}}
 // dūmai iš kaminų
 if(world.vf&&world.vf.chim.length){const n=world.vf.chim.length*10,p=new Float32Array(n*3),ph=new Float32Array(n);world.vf.chim.forEach((c,i)=>{for(let k=0;k<10;k++){p.set([c.x,c.y,c.z],(i*10+k)*3);ph[i*10+k]=k/10+R()*.05}});const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('ph',new T.BufferAttribute(ph,1));
  const sm2=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uT:TIME,uWd:GFXU.wind,uA:{value:.5},uL:GFXU.lit},vertexShader:'attribute float ph;uniform float uT,uWd;varying float a;void main(){float t=fract(uT*.07+ph);vec3 p=position+vec3(t*t*9.*uWd,t*14.,t*3.);vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=(2.+t*9.)*600./max(1.,-mv.z);a=(1.-t)*smoothstep(0.,.08,t);}',fragmentShader:'uniform float uA,uL;varying float a;void main(){float d=length(gl_PointCoord-.5);float al=smoothstep(.5,.05,d)*a*uA;if(al<.01)discard;gl_FragColor=vec4(vec3(.82,.83,.85)*uL,al);}'}));sm2.frustumCulled=false;world.g.add(sm2);world.life.smoke=sm2}
 // valtys ežeruose
 {const ws=[];world.g.traverse(o=>{if(o.isMesh&&o.material&&o.material.normalMap===world.wn)ws.push(o)});if(ws.length){const boat=(()=>{const b=new Bld();b.loft('#6e4a2c',[[-1.6,.15,.05,.05],[-1.2,.15,.5,.28],[0,.15,.62,.32],[1.2,.18,.5,.28],[1.7,.25,.08,.1]],{e:2});b.box('#8a6a46',.9,.05,.2,0,.35,0);return b.geo()})(),ray=new T.Raycaster();const bl=[];for(const w of S.waters||[]){for(let k=0;k<(R()<.6?1:2);k++){const s=lerp(w.s0,w.s1,.3+R()*.4),x=w.side*(w.a+8+R()*Math.min(30,w.b*.5)),p=at(s,x);ray.set(new V3(p.x,500,p.z),new V3(0,-1,0));const h=ray.intersectObjects(ws)[0];if(h)bl.push({p:h.point.clone(),r:R()*TAU,ph:R()*9})}}if(bl.length){const im=mk(boat,M.matte,bl.length);world.life.boats={im,l:bl}}}}
 stepLife2(0,true)}
let COWTX=null;const _lm=new M4(),_lq=new T.Quaternion(),_le=new T.Euler(),_ls=new V3(1,1,1),_lv=new V3();
function stepLife2(dt,force){const L=world.life;if(!L)return;const t=TIME.value;L.tt=(L.tt||0)+dt;if(!force&&L.tt<.1)return;L.tt=0;
 if(L.cows.im){L.cows.l.forEach((c,i)=>{const gz=Math.sin(t*.4+c.ph)*.5;_le.set(Math.max(0,Math.sin(t*.9+c.ph))*.08,c.r+gz*.15,0);_lm.compose(c.p,_lq.setFromEuler(_le),_ls);L.cows.im.setMatrixAt(i,_lm)});L.cows.im.instanceMatrix.needsUpdate=true}
 if(L.storks.im){L.storks.l.forEach((c,i)=>{const b=Math.sin(t*1.3+c.ph);_le.set(b>.7?(b-.7)*2.5:0,c.r+Math.sin(t*.2+c.ph)*.6,0);_lm.compose(c.p,_lq.setFromEuler(_le),_ls);L.storks.im.setMatrixAt(i,_lm)});L.storks.im.instanceMatrix.needsUpdate=true}
 if(L.fans){const near=B&&Math.abs((B.s||0)-S.finish)<160;let fj=0;L.fans.l.forEach((f,i)=>{const j=near?Math.max(0,Math.sin(t*9+f.ph))*.18:0;_lv.copy(f.p);_lv.y+=j;_le.set(0,f.r+Math.sin(t*.7+f.ph)*.2,0);_lm.compose(_lv,_lq.setFromEuler(_le),_ls);L.fans.bi.setMatrixAt(i,_lm);if(f.f){L.fans.fi.setMatrixAt(fj++,_lm)}});L.fans.bi.instanceMatrix.needsUpdate=true;L.fans.fi.instanceMatrix.needsUpdate=true}
 if(L.boats){L.boats.l.forEach((c,i)=>{_lv.copy(c.p);_lv.y+=Math.sin(t*1.1+c.ph)*.06-.05;_le.set(Math.sin(t*.9+c.ph)*.04,c.r+Math.sin(t*.05+c.ph)*.3,Math.sin(t*1.3+c.ph)*.05);_lm.compose(_lv,_lq.setFromEuler(_le),_ls);L.boats.im.setMatrixAt(i,_lm)});L.boats.im.instanceMatrix.needsUpdate=true}
 if(L.smoke)L.smoke.material.uniforms.uA.value=wxe()=='ziema'||wxe()=='naktis'||wxe()=='rukas'||wxe()=='prieblanda'?.55:.3}

// --- kritimo fizika: rankos/kojos/liemuo pagal sunkio jėgą ir sukimąsi ---
const _rg=new V3(),_rq=new T.Quaternion();
function ragdoll(w,i,dt,sp,a){const bk=w.bk,lm=bk.rd&&bk.rd.userData.limbs;if(!lm)return;bk._wreck=1;lm.lL.visible=true;lm.down.visible=false;const st=w.rag||(w.rag={});
 _rq.copy(i.g.quaternion).invert();_rg.set(0,-1,0).applyQuaternion(_rq);const gx=_rg.x,gy=_rg.y,gz=_rg.z;const kick=sp+a*.5;
 const J=[['aL',lm.aL,1.0],['aR',lm.aR,1.0],['lL',lm.lL,.8],['lR',lm.lR,.8],['up',bk.up,.45],['hd',bk.hd,.7]];
 for(const[k,o,lim]of J){const s=st[k]||(st[k]={x:0,z:0,vx:(Math.random()-.5)*6,vz:(Math.random()-.5)*6});const tx=clamp(Math.atan2(gz,-gy)*.9,-2.2,2.2)*lim,tz=clamp(Math.atan2(-gx,-gy)*.9,-2,2)*lim+(k=='aL'||k=='lL'?-.25:k=='aR'||k=='lR'?.25:0)*lim;
  s.vx+=((tx-s.x)*26-s.vx*4.2)*dt+(Math.random()-.5)*kick*.6*dt*10;s.vz+=((tz-s.z)*26-s.vz*4.2)*dt+(Math.random()-.5)*kick*.6*dt*10;s.x=clamp(s.x+s.vx*dt,-2.4*lim,2.4*lim);s.z=clamp(s.z+s.vz*dt,-2.2*lim,2.2*lim);o.rotation.set(s.x,o===bk.hd?s.z*.5:0,s.z)}}

// --- motociklo sulankstymas po kritimo ---
function bendBike(bk,pow){if(!bk||bk.bus||!bk.fr)return;const k=clamp(pow/30,0,1);bk._bent={fx:(.03+.06*k)*(Math.random()<.5?-1:1),fz:(Math.random()-.5)*.1*k,bar:(Math.random()-.5)*.25*k};}
function applyBent(bk){const b=bk._bent;if(!b)return;bk.fr.rotation.x=b.fx;bk.fr.rotation.z=b.fz;bk.fr.rotation.y+=b.bar}
function unbendAll(){for(const k in bikes){const b=bikes[k];if(b._bent){b._bent=null;if(b.fr){b.fr.rotation.x=0;b.fr.rotation.z=0}}}}

// --- žingsniai ---
function initUltra(){initSnow();initNightLights();initLens();$('#bHq').textContent=hqLabel();G.hq=G.uMode!='auto';G.lockHq=G.hq}
function ultraStage(){world.ymin=null;waterUp();ultraMats();treesSnow();buildGrass3D();buildVillageLights();buildLife();for(const m of FLM)if(m.material){m.material.alphaToCoverage=true;m.material.needsUpdate=true}if(world.grass){world.grass.gi.material.alphaToCoverage=true;world.grass.gi.material.needsUpdate=true}applyUltra()}
function stepUltra(dt){stepWeather(dt);stepSnow();stepStorm(dt);stepNight();stepLens(dt);stepHFog();stepWave();stepLife2(dt);
 post.u.ssr.value.x=lerp(post.u.ssr.value.x,(G.L&&G.L.wet||0)*.75+(G.L&&G.L.snow||0)*.12,.05);
 const w=wxe();GFXU.dap.value=lerp(GFXU.dap.value,S.forest&&(w=='diena'||w=='saule')?.42:S.forest?.12:0,.03)}
