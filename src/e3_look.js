// ---------- oras ir paros metas ----------
const WX={diena:{n:'Diena'},saule:{n:'Saulėlydis'},rukas:{n:'Rūkas'},lietus:{n:'Lietus'},naktis:{n:'Naktis'},prieblanda:{n:'Prieblanda'},permaina:{n:'Permainingas'},ziema:{n:'Žiema'}},WXK=Object.keys(WX);
G.wxPick=(()=>{try{return localStorage.getItem('dpvwx')||'diena'}catch(e){return'diena'}})();G.wx='diena';
function rollWx(){if(typeof dOn=='function'&&dOn()){G.wx=G.daily.wx;return}G.wx=G.wxPick=='atsit'?WXK[Math.random()*WXK.length|0]:WX[G.wxPick]?G.wxPick:'diena'}
const wxBase=w=>w=='prieblanda'?'saule':w=='permaina'?'diena':w;
function look(){const a=lookW(wxBase(G.wx));if(!G.wx2||!(G.wb>0))return a;return blendL(a,lookW(G.wx2),G.wb)}
function blendL(a,b,t){const o={...a},c1=new T.Color(),c2=new T.Color();for(const k in a){const x=a[k],y=b[k];if(typeof x=='number'&&typeof y=='number')o[k]=x+(y-x)*t;else if(typeof x=='string'&&x[0]=='#'&&typeof y=='string'&&y[0]=='#')o[k]='#'+c1.set(x).lerp(c2.set(y),t).getHexString();else if(Array.isArray(x)&&Array.isArray(y))o[k]=x.map((v,i)=>typeof v=='number'?v+(y[i]-v)*t:typeof v=='string'&&v[0]=='#'?'#'+c1.set(v).lerp(c2.set(y[i]),t).getHexString():t<.5?v:y[i]);else o[k]=t<.5?x:y}for(const k in b)if(!(k in a))o[k]=t<.5?undefined:b[k];if(a.cl==null||b.cl==null)o.cl=t<.5?a.cl:b.cl;return o}
function lookW(w){const L={...S,hemi:[...S.hemi],ex:1,stars:0,tn:[1,1,1],rain:0,wet:0,cl:null,snow:0,gy:0};
 if(w=='saule'){L.sky='sky_industrial_sunset_02';L.sunU=.6;L.sunEl=.06;L.sunC='#ff9a4a';L.sunI=3.1;L.hemi=['#e8b28e','#4a3a2a',.85];L.fog='#d9a07a';L.fogD=S.fogD*1.15;L.skyI=S.skyI*.62;L.tn=[1.08,.94,.86];L.ex=1.08}
 if(w=='rukas'){L.sky='sky_overcast_soil';L.sunI=S.sunI*.25;L.sunC='#f2eee4';L.hemi=['#d4d8da','#77786c',1.5];L.fog='#c3c7c4';L.fogD=Math.max(.012,S.fogD*3.6);L.skyI=S.skyI*.78;L.cl=1;L.gy=.55;L.ex=1.05}
 if(w=='lietus'){L.sky='sky_overcast_soil';L.sunI=S.sunI*.1;L.sunC='#c6d0dc';L.hemi=['#a9b4c0','#4b5048',1.45];L.fog='#8b949a';L.fogD=Math.max(.008,S.fogD*2.2);L.skyI=S.skyI*.42;L.tn=[.86,.92,1];L.cl=1;L.gy=.7;L.rain=1;L.wet=1;L.ex=1.12}
 if(w=='ziema'){L.sky='sky_kloofendal_overcast';L.sunEl=Math.min(S.sunEl,.2);L.sunI=S.sunI*.55;L.sunC='#fff1e0';L.hemi=['#e4ebf3','#bfc6cf',1.7];L.fog='#cfd6de';L.fogD=Math.max(.0032,S.fogD*1.25);L.skyI=S.skyI*.85;L.tn=[.94,1,1.08];L.cl=1;L.gy=.5;L.snow=1;L.ex=.95}
 if(w=='naktis'){L.sunEl=.55;L.sunAz=S.sunAz+2.2;L.sunC='#7f9cff';L.sunI=.22;L.hemi=['#28345a','#07080c',.32];L.fog='#0a0e18';L.fogD=S.fogD*1.3;L.skyI=.035;L.stars=1;L.tn=[.62,.75,1.15];L.cl=0;L.ex=1.35}
 return L}
// naktinis žibintas, lietus, krentantys lapai
let HL=null,RAIN=null,LEAF=null;const WXU={cp:{value:new V3()},vel:{value:new V3()},rain:{value:0},leaf:{value:0}};
function initLook(){HL=new T.SpotLight('#ffe7c2',0,95,.48,.55,1.25);HL.castShadow=false;scene.add(HL,HL.target);
 const n=2600,p=new Float32Array(n*6),e=new Float32Array(n*2);for(let i=0;i<n;i++){const x=Math.random()*44,y=Math.random()*24,z=Math.random()*44;p.set([x,y,z,x,y,z],i*6);e[i*2+1]=1}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('e',new T.BufferAttribute(e,1));
 RAIN=new T.LineSegments(g,new T.ShaderMaterial({transparent:true,depthWrite:false,fog:false,uniforms:{uT:TIME,...WXU},vertexShader:'attribute float e;uniform float uT,rain;uniform vec3 cp,vel;varying float a;void main(){vec3 p=position;p.y=mod(p.y-uT*15.,24.);p.xz=cp.xz+mod(p.xz-cp.xz,44.)-22.;p.y+=cp.y-8.;vec3 d=vec3(.6,-15.,0.)-vel;p-=d*.022*e;a=rain*(1.-smoothstep(10.,22.,length(p.xz-cp.xz)));gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',fragmentShader:'varying float a;void main(){gl_FragColor=vec4(.78,.83,.9,.2*a);}'}));
 RAIN.frustumCulled=false;RAIN.renderOrder=5;scene.add(RAIN);
 const m=420,q=new Float32Array(m*3),r=new Float32Array(m);for(let i=0;i<m;i++){q.set([Math.random()*60,Math.random()*16,Math.random()*60],i*3);r[i]=Math.random()}
 const lg=new T.BufferGeometry();lg.setAttribute('position',new T.BufferAttribute(q,3));lg.setAttribute('r',new T.BufferAttribute(r,1));
 LEAF=new T.Points(lg,new T.ShaderMaterial({transparent:true,depthWrite:false,fog:true,uniforms:{uT:TIME,...WXU,...T.UniformsLib.fog},vertexShader:'#include <fog_pars_vertex>\nattribute float r;uniform float uT,leaf;uniform vec3 cp;varying float a,rr;void main(){vec3 p=position;float t=uT*(.5+r*.4);p.y=mod(p.y-t*1.1,16.);p.x+=sin(t*1.7+r*20.)*1.4+t*.6;p.z+=cos(t*1.3+r*9.)*1.1;p.xz=cp.xz+mod(p.xz-cp.xz,60.)-30.;p.y+=cp.y-4.;vec4 mvPosition=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mvPosition;gl_PointSize=leaf*(26.+r*14.)/-mvPosition.z;a=leaf*smoothstep(0.,3.,p.y-cp.y+4.);rr=r;\n#include <fog_vertex>\n}',fragmentShader:'#include <fog_pars_fragment>\nvarying float a,rr;uniform float uT;void main(){vec2 c=gl_PointCoord-.5;float an=uT*(1.+rr*2.)+rr*30.;c=mat2(cos(an),-sin(an),sin(an),cos(an))*c;c.x*=1.9;if(length(c)>.5)discard;vec3 col=mix(vec3(.55,.36,.1),vec3(.78,.58,.16),rr)*.9;gl_FragColor=vec4(col,a);\n#include <fog_fragment>\n}'}));
 LEAF.frustumCulled=false;scene.add(LEAF);
 // ryškesnės tolimos tekstūros
 const an=renderer.capabilities.getMaxAnisotropy();for(const t of[TX.road,TX.roadC,TX.gravel,TX.grass,TX.grainN])if(t){t.anisotropy=an;t.needsUpdate=true}}
// šlapias kelias
function setWet(w){const ms=[world.rm,M.gravelR,M.sandR,world.gm].filter(Boolean);for(const m of ms){const u=m.userData;if(!u.base)u.base={r:m.roughness,c:m.color.clone(),e:m.envMapIntensity};m.roughness=w?Math.min(u.base.r,m===M.gravelR||m===M.sandR?.62:.46):u.base.r;m.color.copy(u.base.c).multiplyScalar(w?(m===world.gm?.8:.55):1);m.envMapIntensity=u.base.e*(w?m===world.gm?1:1.3:1)}}
function stepLook(dt){const L=G.L;if(!L||!HL)return;const P=bikes[G.drv],night=L.stars;
 const nk=clamp((L.stars||0)*1.6-.15,0,1);HL.intensity=nk*(G.state=='menu'?90:150);HL.angle=.62;HL.penumbra=.85;HL.distance=110;if(nk>0){P.root.updateMatrixWorld(true);HL.position.copy(P.root.localToWorld(new V3(0,1.05,-.6)));HL.target.position.copy(P.root.localToWorld(new V3(0,-.4,-22)));HL.target.updateMatrixWorld()}
 for(const k in bikes)bikes[k].beam.material.opacity=nk*.22;
 WXU.cp.value.copy(cam.position);WXU.rain.value=lerp(WXU.rain.value,L.rain&&G.state!='drink'?1:0,.05);RAIN.visible=WXU.rain.value>.01;
 const B2=B||{v:0,psi:0},h=at(B2.s||0).h+(B2.psi||0);WXU.vel.value.set(Math.sin(h)*(B2.v||0),0,-Math.cos(h)*(B2.v||0)).multiplyScalar(G.state=='ride'?1:0);
 WXU.leaf.value=lerp(WXU.leaf.value,!S.city&&!S.coast&&!L.rain&&G.state!='drink'?1:0,.05);LEAF.visible=WXU.leaf.value>.01;post.u.rn.value=lerp(post.u.rn.value,L.rain&&G.state=='ride'?1:0,.03)}
rollWx();
