// ---------- vaizdas ----------
const $=q=>document.querySelector(q);
let renderer,scene,cam,sun,hemi,sky,post,bikes={},mug,smoke,actx=null;
const G={state:'load',stage:'trakai',drv:'lukas',n:1,t:0,muted:false,cockpit:false,scale:1};
const isTouch=matchMedia('(pointer:coarse)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches?.5:1;
const VS='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
class Post{
 constructor(r){this.r=r;this.cam=new T.OrthographicCamera(-1,1,1,-1,0,1);this.q=new T.Mesh(new T.PlaneGeometry(2,2));this.sc=new T.Scene();this.sc.add(this.q);
  const rt=(s)=>new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:s||0,depthBuffer:!!s});
  this.main=rt(4);this.main.depthTexture=new T.DepthTexture(4,4,T.UnsignedIntType);this.aoT=new T.WebGLRenderTarget(4,4,{depthBuffer:false});this.ao=true;this.b=[0,1,2].map(()=>[rt(),rt()]);
  const sm=(f,u)=>new T.ShaderMaterial({vertexShader:VS,fragmentShader:f,uniforms:u,depthTest:false,depthWrite:false,toneMapped:false});
  this.mD=sm('varying vec2 v;uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,mod(float(i),2.)<.5?-1.:1.);c+=min(texture2D(t,v+o*px).rgb,vec3(12.));}c*=.25;float l=max(c.r,max(c.g,c.b));c*=smoothstep(th,th+.9,l);gl_FragColor=vec4(c,1.);}',{t:{},px:{value:new T.Vector2()},th:{value:0}});
  this.mB=sm('varying vec2 v;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316;c+=(texture2D(t,v+d*3.23).rgb+texture2D(t,v-d*3.23).rgb)*.0703;gl_FragColor=vec4(c,1.);}',{t:{},d:{value:new T.Vector2()}});
  this.mA=sm(`varying vec2 v;uniform sampler2D d;uniform vec4 pr;uniform vec2 nf;
   float Z(vec2 u){float z=texture2D(d,u).r*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x));}
   vec3 P(vec2 u){float z=Z(u);return vec3((u*2.-1.)*pr.xy*z,z);}
   void main(){float z=Z(v);if(z>70.){gl_FragColor=vec4(1.);return;}vec3 p=P(v);vec3 n=normalize(cross(dFdy(p),dFdx(p)));if(n.z>0.)n=-n;
    float a=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.283,s=0.;float R=min(.55/z/pr.y,.12);
    for(int i=0;i<11;i++){float t=(float(i)+.5)/11.;float an=a+t*21.;vec2 o=vec2(cos(an)*pr.z,sin(an))*R*t;vec3 q=P(v+o)-p;float l=dot(q,q);s+=max(0.,dot(q,n)-max(.03,.008*z))/(l+.02)*step(l,1.6);}
    float ao=clamp(1.-s*.17,0.,1.);gl_FragColor=vec4(vec3(mix(ao,1.,smoothstep(40.,70.,z))),1.);}`,{d:{},pr:{value:new T.Vector4()},nf:{value:new T.Vector2()}});
  this.u={t:{},aoM:{},aoK:{value:1},b0:{},b1:{},b2:{},D:{value:0},T:{value:0},sp:{value:0},fl:{value:0},ds:{value:0},asp:{value:1},sat:{value:1.14},sunP:{value:new T.Vector3()},tint:{value:new T.Vector3(1,1,1)},ex:{value:1},rn:{value:0},hz:{value:new T.Vector4()},dof:{value:new T.Vector3()},dT:{},nf2:{value:new T.Vector2(.1,1000)},ivp:{value:new T.Matrix4()},cpos:{value:new T.Vector3()},hf:{value:new T.Vector4()},hfc:{value:new T.Vector3()},sdir:{value:new T.Vector3(0,1,0)},ssr:{value:new T.Vector2()},upV:{value:new T.Vector3(0,1,0)},prj:{value:new T.Vector4(1,1,1,0)},flr:{value:0},dirt:{value:null},dirtA:{value:0},spl:{value:null},splA:{value:0}};
  this.mC=sm(`varying vec2 v;uniform sampler2D t,b0,b1,b2,aoM;uniform float aoK,D,T,sp,fl,ds,asp,sat,ex,rn;uniform vec3 tint;uniform vec3 sunP;uniform vec4 hz;uniform vec3 dof;uniform sampler2D dT;uniform vec2 nf2;uniform mat4 ivp;uniform vec3 cpos,hfc,sdir,upV;uniform vec4 hf,prj;uniform vec2 ssr;uniform float flr,dirtA,splA;uniform sampler2D dirt,spl;
  float Zl(vec2 u){float z=texture2D(dT,u).r*2.-1.;return 2.*nf2.x*nf2.y/(nf2.y+nf2.x-z*(nf2.y-nf2.x));}
  vec3 Pv(vec2 u){float z=Zl(u);return vec3((u*2.-1.)*prj.xy*z,z);}
  float hN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=fract(sin(dot(i,vec2(127.1,311.7)))*43758.5),b=fract(sin(dot(i+vec2(1,0),vec2(127.1,311.7)))*43758.5),c=fract(sin(dot(i+vec2(0,1),vec2(127.1,311.7)))*43758.5),d=fract(sin(dot(i+vec2(1,1),vec2(127.1,311.7)))*43758.5);return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
  vec3 aces(vec3 x){mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081);return clamp(b*x,0.,1.);}
  vec3 S(vec2 u){return texture2D(t,u).rgb;}
  void main(){vec2 u=v,c=v-.5;
   if(hz.w>0.){vec2 dd=(v-hz.xy)*vec2(asp,1.);float f=exp(-dot(dd,dd)/(hz.z*hz.z))*smoothstep(-hz.z*.4,hz.z*.3,dd.y);u+=vec2(sin(v.y*170.-T*15.)+.5*sin(v.y*310.+T*9.),cos(v.x*150.+T*12.))*hz.w*f*.0028;}
   if(rn>.01){vec2 g=v*vec2(asp,1.)*9.;vec2 id=floor(g),f=fract(g)-.5;float h=fract(sin(dot(id,vec2(41.3,289.1)))*4375.5),ph=fract(T*.35+h*7.);vec2 o=vec2(h-.5,fract(h*13.)-.5)*.5;o.y+=ph*ph*.35;float dd=length((f-o)*vec2(1.,.75)),dr=smoothstep(.13,.04,dd)*step(.55,h)*(1.-ph)*rn;u+=(f-o)*dr*.06;}
   float d2=D*D;u+=vec2(sin(v.y*7.+T*1.7)+.5*sin(v.y*15.-T*2.3),cos(v.x*6.+T*1.4))*.011*d2;u=.5+(u-.5)*(1.-.03*D*(1.+sin(T*1.1)*.5));
   float r=length(c*vec2(asp>1.?1.:asp*1.3,1.));vec2 dir=u-vec2(.5,.52);vec3 col;
   float bl=sp*.03*smoothstep(.2,.8,r)*smoothstep(.06,.32,abs(c.x));
   if(bl>.0015){col=vec3(0.);for(int i=0;i<6;i++)col+=S(u-dir*bl*float(i)*.5);col/=6.;}else{vec2 px=1./vec2(textureSize(t,0));float ca=(.0012+.006*d2)*r;col=vec3(S(u+dir*ca).r,S(u).g,S(u-dir*ca).b);vec3 av=(min(S(u+vec2(px.x,0.)),4.)+min(S(u-vec2(px.x,0.)),4.)+min(S(u+vec2(0.,px.y)),4.)+min(S(u-vec2(0.,px.y)),4.))*.25;col=max(vec3(0.),col+(min(col,vec3(4.))-av)*.35);}
   if(dof.z>.5){float zz=texture2D(dT,u).r*2.-1.;zz=2.*nf2.x*nf2.y/(nf2.y+nf2.x-zz*(nf2.y-nf2.x));float coc=clamp(abs(zz-dof.x)/max(zz,.5)*dof.y,0.,1.);if(coc>.03){vec2 px=1./vec2(textureSize(t,0));vec3 ac=col;float n=1.;for(int i=0;i<40;i++){float fi=float(i)+.5;float r=sqrt(fi/40.)*coc*20.;float a=fi*2.39996;ac+=S(u+vec2(cos(a),sin(a))*r*px);n+=1.;}col=ac/n;}}
   if(ssr.y>.5){vec3 p=Pv(u);if(p.z<70.){vec3 n=normalize(cross(dFdy(p),dFdx(p)));if(n.z>0.)n=-n;float upd=dot(n,upV);if(upd>.9){float lum=dot(col,vec3(.3,.59,.11));vec3 cc=col/(lum+.001);float sat=max(cc.r,max(cc.g,cc.b))-min(cc.r,min(cc.g,cc.b));float msk=smoothstep(.45,.12,sat)*smoothstep(1.6,.05,lum)*smoothstep(.9,.97,upd);if(msk>.01){vec3 vd=normalize(p),rr=reflect(vd,n);vec3 q=p;float st=.25+p.z*.02;vec2 hu=vec2(-1.);for(int i=0;i<26;i++){q+=rr*st;st*=1.1;if(q.z<.2)break;vec2 qu=q.xy/(q.z*prj.xy)*.5+.5;if(qu.x<0.||qu.y<0.||qu.x>1.||qu.y>1.)break;float sz=Zl(qu);if(sz<q.z&&q.z-sz<.5+q.z*.06){hu=qu;break;}}if(hu.x>=0.){float fr=.25+.75*pow(1.-max(0.,dot(-vd,n)),4.);float ef=smoothstep(0.,.08,hu.x)*smoothstep(1.,.92,hu.x)*smoothstep(1.,.85,hu.y);col=mix(col,S(hu),clamp(msk*fr*ef*ssr.x,0.,.85));}}}}}
   if(hf.w>0.){float zd=texture2D(dT,u).r;vec4 w4=ivp*vec4(u*2.-1.,zd*2.-1.,1.);vec3 wp=w4.xyz/w4.w;vec3 rd=wp-cpos;float dl=length(rd);if(zd>.99999||dl>900.){rd=normalize(rd)*900.;dl=900.;wp=cpos+rd;}rd/=dl;float dy=wp.y-cpos.y,k=hf.z;float ec=exp(-k*(cpos.y-hf.y)),ew=exp(-k*(wp.y-hf.y));float I=abs(dy)<.01?ec*dl:(ec-ew)/(k*dy)*dl;float nz=.55+.9*hN(wp.xz*.012+vec2(T*.012,T*.006))*hN(wp.xz*.031-vec2(T*.02,0.));float f=1.-exp(-hf.x*I*nz);vec3 fc=hfc*(1.+1.6*pow(max(dot(rd,sdir),0.),6.));col=mix(col,fc,clamp(f*hf.w,0.,.96));}
   if(D>.2){vec2 o=vec2(sin(T*.9),cos(T*.73)*.5)*.034*(D-.2);vec3 g=S(u+o);col=mix(col,g,.42*smoothstep(.2,.6,D));}
   if(aoK>0.){vec2 q=2.1/vec2(textureSize(aoM,0));float k=(texture2D(aoM,u+q*vec2(.5,1.)).r+texture2D(aoM,u+q*vec2(-1.,.5)).r+texture2D(aoM,u+q*vec2(-.5,-1.)).r+texture2D(aoM,u+q*vec2(1.,-.5)).r)*.25;col*=mix(vec3(1.),mix(vec3(.16,.17,.2),vec3(1.),k),.92);}
   col+=texture2D(b0,u).rgb*.20+texture2D(b1,u).rgb*.17+texture2D(b2,u).rgb*(.16+.2*d2);
   if(flr>0.&&sunP.z>.01){vec2 sp=sunP.xy,ax=vec2(.5)-sp;vec3 fl=vec3(0.);for(int i=0;i<5;i++){float k=float(i)*.42+.35;vec2 g=sp+ax*k*2.;float dd=length((u-g)*vec2(asp,1.));float rr=.025+.035*fract(k*7.3);fl+=vec3(.6+.4*sin(k*5.),.7,.9+.1*cos(k*3.))*smoothstep(rr,rr*.6,dd)*.06;}float hd=length((u-(sp+ax*2.))*vec2(asp,1.));fl+=vec3(1.,.8,.6)*smoothstep(.02,0.,abs(hd-.28))*.05;float sd=length((u-sp)*vec2(asp,1.));fl+=vec3(1.,.9,.75)*pow(max(0.,1.-sd*2.2),6.)*.8;col+=fl*flr*sunP.z;}
   if(dirtA>0.){vec3 bb=texture2D(b1,u).rgb+texture2D(b2,u).rgb;col+=texture2D(dirt,v).rgb*min(bb,vec3(3.))*dirtA;}
   if(sunP.z>.01){vec2 dl=(sunP.xy-u)/16.;vec2 q=u+dl*fract(sin(dot(v,vec2(12.98,78.2)))*437.5);vec3 gr=vec3(0.);float w=1.;for(int i=0;i<15;i++){gr+=min(texture2D(b1,clamp(q,0.,1.)).rgb,vec3(3.))*w;w*=.94;q+=dl;}col+=gr*.013*sunP.z;}
   col*=tint;col=aces(col*1.28*ex);
   float l=dot(col,vec3(.3,.59,.11));col=mix(vec3(l),col,sat*(1.-ds)+.1*D);
   col=mix(col,col*col*(3.-2.*col),.22);
   if(splA>0.){vec4 sq=texture2D(spl,v);col=mix(col,sq.rgb,sq.a*splA);}
   col*=1.-(.3+.5*d2)*smoothstep(.32,.95,length(c)*1.15);
   col+=fl;col=pow(max(col,0.),vec3(1./2.2));
   col+=(fract(sin(dot(v*vec2(917.,613.)+T,vec2(12.9898,78.233)))*43758.5)-.5)*.022;gl_FragColor=vec4(col,1.);}`,this.u)}
 size(w,h){this.main.setSize(w,h);this.aoT.setSize(Math.max(2,w>>1),Math.max(2,h>>1));this.b.forEach((p,i)=>p.forEach(t=>t.setSize(Math.max(2,w>>(i+2)),Math.max(2,h>>(i+2)))));this.u.asp.value=w/h}
 pass(m,t){this.q.material=m;this.r.setRenderTarget(t);this.r.render(this.sc,this.cam)}
 render(sc,cam){const r=this.r;r.setRenderTarget(this.main);r.render(sc,cam);
  let src=this.main;this.b.forEach((p,i)=>{this.mD.uniforms.t.value=src.texture;this.mD.uniforms.px.value.set(1/src.width,1/src.height);this.mD.uniforms.th.value=i?-1:1.0;this.pass(this.mD,p[0]);for(const[a,b,x,y]of[[0,1,1,0],[1,0,0,1]]){this.mB.uniforms.t.value=p[a].texture;this.mB.uniforms.d.value.set(x/p[a].width,y/p[a].height);this.pass(this.mB,p[b])}src=p[0]});
  const u=this.u;u.aoK.value=this.ao?1:0;if(this.ao){const a=this.mA.uniforms,t=Math.tan(cam.fov*Math.PI/360)/cam.zoom;a.d.value=this.main.depthTexture;a.pr.value.set(t*cam.aspect,t,1/cam.aspect,0);a.nf.value.set(cam.near,cam.far);this.pass(this.mA,this.aoT)}u.aoM.value=this.aoT.texture;u.t.value=this.main.texture;u.dT.value=this.main.depthTexture;u.nf2.value.set(cam.near,cam.far);{const t=Math.tan(cam.fov*Math.PI/360)/cam.zoom;u.prj.value.set(t*cam.aspect,t,0,0);u.ivp.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).invert();u.cpos.value.copy(cam.position);const e=cam.matrixWorldInverse.elements;u.upV.value.set(e[4],e[5],-e[6])}u.b0.value=this.b[0][0].texture;u.b1.value=this.b[1][0].texture;u.b2.value=this.b[2][0].texture;this.pass(this.mC,null)}
}
T.ShaderChunk.fog_fragment=`#ifdef USE_FOG
 float fogFactor=1.0-exp(-fogDensity*fogDensity*vFogDepth*vFogDepth);vec3 fogC=fogColor;
 #if (defined(STANDARD)||defined(LAMBERT))&&NUM_DIR_LIGHTS>0
 float sA=max(dot(normalize(-vViewPosition),directionalLights[0].direction),0.);fogC+=directionalLights[0].color*(pow(sA,6.)*.07+pow(sA,40.)*.08);
 #endif
 gl_FragColor.rgb=mix(gl_FragColor.rgb,fogC,fogFactor);
#endif`.replace('#ifdef USE_FOG','#if defined(USE_FOG)&&defined(FOG_EXP2)');
async function initGfx(prog){
 renderer=new T.WebGLRenderer({canvas:$('#c'),antialias:false,powerPreference:'high-performance'});
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.toneMapping=T.NoToneMapping;
 scene=new T.Scene();cam=new T.PerspectiveCamera(62,1,.15,2400);scene.add(cam);
 makeTex();prog(.2);
 [TX.grass,TX.water,TX.brick]=await Promise.all([loadT('grass'),loadT('water',false),loadT('brick'),photoTex()]);
 prog(.35);makeMats();TREES=makeTrees(renderer);prog(.45);
 sky=new T.Mesh(new T.SphereGeometry(1900,48,32),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{t:{value:null},t2:{value:null},sb:{value:0},rot2:{value:0},rot:{value:0},lift:{value:0},I:{value:1},st:{value:0},gy:{value:0},tn:{value:new V3(1,1,1)},ca:{value:0},cT:TIME,sd:{value:new V3()},sc:{value:new T.Color()},fg:{value:new T.Color()}},
  vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec3 d;uniform sampler2D t,t2;uniform float rot,rot2,sb,lift,I,st,gy;uniform vec3 sd,sc,fg,tn;uniform float ca,cT;float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float a=.5,r=0.;for(int i=0;i<5;i++){r+=a*ns(p);p=p*2.07+vec2(3.1,1.7);a*=.5;}return r;}void main(){vec3 n=normalize(d);float e=asin(clamp(n.y,-1.,1.));float u0=atan(n.x,-n.z)/6.28318+.5,u=u0+rot;float ee=max(e,-.04)*(1.-lift*.5)+lift;float vv=(1.5708-ee)/3.14159/.55;vec3 c=texture2D(t,vec2(u,1.-vv)).rgb;if(sb>.001)c=mix(c,texture2D(t2,vec2(u0+rot2,1.-vv)).rgb,sb);float m=max(c.r,max(c.g,c.b));c*=I*(1.+1.0*pow(m,7.));c*=tn;c=mix(c,vec3(dot(c,vec3(.3,.5,.2))),gy);if(st>0.&&n.y>0.){vec3 q=floor(n*420.);float h=fract(sin(dot(q,vec3(12.9,78.2,37.7)))*43758.5);c+=vec3(.85,.9,1.)*step(.9975,h)*(h-.9975)*1400.*st*smoothstep(0.,.25,n.y)*(.6+.4*sin(cT*3.+h*90.));c+=vec3(.02,.03,.06)*st*(1.-n.y);}float s=max(dot(n,sd),0.);c+=sc*(smoothstep(.99935,.9997,s)*22.+pow(s,500.)*2.+pow(s,60.)*.35+pow(s,9.)*.05);if(ca>0.&&n.y>.03){vec2 cp=n.xz/(n.y+.12)*1.15+vec2(cT*.006,0.);float f=fb(cp+fb(cp*.7)*.6),m2=smoothstep(.5,.82,f)*ca*smoothstep(.03,.2,n.y);float edge=fb(cp+sd.xz*.18);vec3 cc=mix(vec3(.42,.44,.5),vec3(1.05,1.,.95),clamp((f-edge)*4.+.55,0.,1.))*I+sc*(pow(s,6.)*.55);c=mix(c,cc,m2);}c=mix(c,fg,(1.-smoothstep(-.02,.11,e))*.72);gl_FragColor=vec4(c,1.);}'}));
 sky.renderOrder=-10;sky.frustumCulled=false;scene.add(sky);
 sun=new T.DirectionalLight('#fff',4);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);const sc=sun.shadow.camera;sc.left=-34;sc.right=34;sc.top=34;sc.bottom=-34;sc.near=10;sc.far=240;sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;scene.add(sun,sun.target);
 hemi=new T.HemisphereLight('#fff','#555',1);scene.add(hemi);
 post=new Post(renderer);
 for(const k of DK){bikes[k]=dirty(makeBike(k));scene.add(bikes[k].root);bikes[k].root.traverse(o=>{o.userData.keep=1;if(o.isMesh&&!o.material.transparent)o.castShadow=true})}
 makeMug();initLook();initGfx2();initUltra();initQ();
 // dulkės / dūmai
 smoke=[];for(let i=0;i<48;i++){const m=new T.Sprite(new T.SpriteMaterial({map:TX.soft,color:'#b9a88c',transparent:true,opacity:0,depthWrite:false}));m.userData={l:0};scene.add(m);smoke.push(m)}
 addEventListener('resize',resize);resize();
}
function shadowQ(){const ul=typeof UL=='function'&&UL(),q=G.hq||ul?4096:2048,r=ul?30:G.hq?52:34;if(sun.shadow.mapSize.x!==q){sun.shadow.mapSize.set(q,q);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}const c=sun.shadow.camera;if(c.right!==r){c.left=c.bottom=-r;c.right=c.top=r;c.updateProjectionMatrix()}}
function resize(){shadowQ();const w=innerWidth,h=innerHeight,base=Math.min(devicePixelRatio||1,G.hq?2:isTouch?1.75:1.5)*(window.__lowres||1);const p=base*G.scale;renderer.setPixelRatio(p);renderer.setSize(w,h,false);post.size(Math.round(w*p),Math.round(h*p));cam.aspect=w/h;cam.updateProjectionMatrix()}
function applyLook(){liveLook();envLook();post.u.tint.value.set(...(S.id=='vilnius'?[1.05,.99,1.0]:S.id=='trakai'?[1.05,1.0,.93]:[1.0,1.0,.99]))}
function liveLook(){
 const L=G.L=look();const a=L.sunAz,e=L.sunEl,d=new V3(Math.sin(a)*Math.cos(e),Math.sin(e),-Math.cos(a)*Math.cos(e));S.sd=d;const u=sky.material.uniforms;const A=lookW(wxBase(G.wx)),B2=G.wx2&&G.wb>0?lookW(G.wx2):null,sk=A.sky||S.sky,sk2=B2&&(B2.sky||S.sky);u.t.value=skyT(sk)||u.t.value||TX[S.sky]||TX.skyFb;u.rot.value=(A.sunU??S.sunU)-.5-a/TAU;u.sb.value=0;if(sk2&&sk2!==sk&&skyT(sk2)){u.t2.value=TX[sk2];u.sb.value=G.wb;u.rot2.value=(B2.sunU??S.sunU)-.5-a/TAU}u.lift.value=L.lift||0;u.ca.value=L.cl!=null?L.cl*(L.sky?.45:1):S.ca??.3;u.I.value=L.skyI;u.st.value=L.stars;u.gy.value=L.gy||0;u.tn.value.set(...L.tn);u.sd.value.copy(d);u.sc.value.set(L.sunC).multiplyScalar(L.stars?.15:Math.min(1,L.sunI/S.sunI*1.4));u.fg.value.set(L.fog).multiplyScalar(.82);
 sun.color.set(L.sunC);sun.intensity=L.sunI;hemi.color.set(L.hemi[0]);hemi.groundColor.set(L.hemi[1]);hemi.intensity=L.hemi[2];if(scene.fog&&scene.fog.isFogExp2){scene.fog.color.set(L.fog).multiplyScalar(.82);scene.fog.density=L.fogD}else scene.fog=new T.FogExp2(C(L.fog).multiplyScalar(.82),L.fogD);post.u.ex.value=L.ex;G.exBase=L.ex;setWet(L.wet)}
// dangaus tekstūra; jei dar nekrauta – krauna ir vėliau atnaujina vaizdą
const skyWait=new Set();function skyT(k){if(TX[k])return TX[k];if(!skyWait.has(k)){skyWait.add(k);skyLoad(k).then(t=>{skyWait.delete(k);if(t&&G.L&&S){liveLook();envLook()}})}return null}
function envLook(){const L=G.L;
 const es=new T.Scene();const dm=sky.clone();es.add(dm);const gd=new T.Mesh(new T.CircleGeometry(1500,24),new T.MeshBasicMaterial({color:C(S.city?'#4c4a48':'#3f4726').multiplyScalar(L.stars?.06:L.wet?.7:1)}));gd.rotation.x=-Math.PI/2;gd.position.y=-6;es.add(gd);const pm=new T.PMREMGenerator(renderer);if(scene.environment)scene.environment.dispose();scene.environment=pm.fromScene(es,.01,.1,2500).texture;pm.dispose()}
function makeMug(){mug=new T.Group();const prof=[[0,-.17],[.046,-.17],[.054,-.16],[.056,-.14],[.056,.02],[.054,.05],[.046,.085],[.03,.12],[.0175,.145],[.0155,.17],[.0185,.172],[.0185,.18],[.0155,.182],[.0145,.205],[.012,.206]].map(a=>new T.Vector2(...a));
 const gl=new T.Mesh(new T.LatheGeometry(prof,40),new T.MeshStandardMaterial({color:'#3a1604',roughness:.1,metalness:.15,transparent:true,opacity:.84,envMapIntensity:1.3,side:2}));
 const lab=ctex(cnv(1024,384,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#14301f');q.addColorStop(1,'#0c2015');g.fillStyle=q;g.fillRect(0,0,w,h);g.fillStyle='#d9b45a';g.fillRect(0,14,w,10);g.fillRect(0,h-24,w,10);for(const X of[256,768]){g.save();g.translate(X,h/2);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#f4ecd6';let f=110;g.font=`800 ${f}px "Barlow Condensed",Arial Narrow,Arial`;while(g.measureText('JURGENBORG').width>440){f-=2;g.font=`800 ${f}px "Barlow Condensed",Arial Narrow,Arial`}g.fillText('JURGENBORG',0,-6);g.fillStyle='#d9b45a';g.font='700 40px "Barlow Condensed",Arial';g.fillText('TAMSI PUSLĖ',0,86);g.strokeStyle='#d9b45a';g.lineWidth=5;g.beginPath();g.arc(0,-104,34,0,TAU);g.stroke();g.beginPath();for(let i=0;i<10;i++){const a=i/10*TAU-Math.PI/2,r=i%2?11:24;g.lineTo(Math.cos(a)*r,-104+Math.sin(a)*r)}g.closePath();g.fillStyle='#d9b45a';g.fill();g.restore()}}),true,true);
 const lb=new T.Mesh(new T.CylinderGeometry(.0572,.0572,.105,48,1,true),new T.MeshStandardMaterial({map:lab,roughness:.5,envMapIntensity:.6}));lb.position.y=-.065;lb.rotation.y=Math.PI*.5+.02;
 const beer=new T.Mesh(new T.CylinderGeometry(.051,.051,.2,32),new T.MeshStandardMaterial({color:'#4a1d04',roughness:.3,emissive:'#6b2a04',emissiveIntensity:.5,envMapIntensity:.3})),foam=new T.Mesh(new T.CylinderGeometry(.05,.051,.012,32),new T.MeshStandardMaterial({color:'#c9a877',roughness:1}));
 const bub=[];for(let i=0;i<20;i++){const m=new T.Mesh(new T.SphereGeometry(.0016+Math.random()*.0014,6,5),new T.MeshBasicMaterial({color:'#d99a4a'}));m.userData={a:Math.random()*TAU,y:Math.random(),r:.0575};mug.add(m);bub.push(m)}
 const hb=new Bld();hb.limb('#121214',[.2,-.34,.03],[.09,.02,.0],.046,.04);for(let i=0;i<4;i++){const y=.085-i*.03;hb.limb('#121214',[.072,y-.01,-.01],[.056,y,.04],.016,.0155);hb.limb('#121214',[.056,y,.04],[.018,y+.004,.064],.0155,.0135)}const hd=hb.mesh(M.cloth,false);
 for(const o of[beer,foam,lb,gl])o.renderOrder=o===gl?2:1;mug.add(beer,foam,hd,lb,gl);mug.userData={beer,foam,bub,hd};mug.traverse(o=>{o.castShadow=false;o.userData.keep=1});mug.visible=false;cam.add(mug);
 const pl=new T.PointLight('#ffd9a0',.6,2);pl.position.set(-.25,.2,.25);mug.add(pl)}
function setMug(lv){const{beer,foam}=mug.userData,f=1-lv;beer.scale.y=Math.max(.02,f);beer.position.y=-.165+.1*f;foam.position.y=-.163+.2*f;foam.visible=f>.03;mug.userData.lv=f}
// ---------- garsas ----------
function sfx(k){if(!A)return;const c=A.c,t=c.currentTime,g=c.createGain();g.connect(A.out);const tone=(f0,f1,d,v,ty='sine',dl=0)=>{const o=c.createOscillator(),q=c.createGain();o.type=ty;o.frequency.setValueAtTime(f0,t+dl);o.frequency.exponentialRampToValueAtTime(f1,t+dl+d);q.gain.setValueAtTime(v,t+dl);q.gain.exponentialRampToValueAtTime(.001,t+dl+d);o.connect(q).connect(g);o.start(t+dl);o.stop(t+dl+d)};const nz=(f,d,v,ty='lowpass',dl=0)=>{const n=c.createBufferSource(),b=c.createBiquadFilter(),q=c.createGain();n.buffer=A.nb;b.type=ty;b.frequency.value=f;q.gain.setValueAtTime(v,t+dl);q.gain.exponentialRampToValueAtTime(.001,t+dl+d);n.connect(b).connect(q).connect(g);n.start(t+dl,Math.random());n.stop(t+dl+d)};
 if(k=='beep')tone(660,655,.16,.25,'square');if(k=='go')tone(1180,1170,.5,.28,'square');if(k=='crash'){nz(900,1.1,1.2);tone(120,30,.6,.8);nz(4000,.3,.5,'highpass',.1);nz(2500,.25,.4,'bandpass',.4);for(let i=0;i<7;i++){tone(900+Math.random()*2500,600,.12,.09,'triangle',.15+Math.random()*1.1)}}if(k=='boom'){nz(220,1.8,2.2);tone(70,22,1.3,1.2);nz(1800,.5,.5,'bandpass')}if(k=='clank'){tone(520+Math.random()*500,300,.12,.22,'square');nz(3200,.14,.5,'bandpass')}if(k=='thud'){tone(95,45,.2,.8);nz(300,.2,.5)}if(k=='kerb'){tone(90,40,.25,.9);nz(500,.35,.9)}if(k=='horn'){tone(311,309,1.3,.2,'sawtooth');tone(370,368,1.3,.2,'sawtooth');tone(311,309,.7,.2,'sawtooth',1.6);tone(370,368,.7,.2,'sawtooth',1.6)}if(k=='land'){tone(80,38,.22,.8);nz(420,.3,.8)}if(k=='gulp'){tone(150,320,.11,.5);tone(330,120,.09,.3,'sine',.1)}if(k=='hic'){tone(380,760,.09,.35,'triangle');tone(700,240,.12,.2,'triangle',.09)}if(k=='whoosh')nz(1400,.4,.55,'bandpass');if(k=='burp'){tone(95,62,.55,.55,'sawtooth');nz(300,.5,.4)}if(k=='win')[523,659,784,1047].forEach((f,i)=>tone(f,f,.3,.22,'triangle',i*.11));if(k=='lose')[392,330,262].forEach((f,i)=>tone(f,f*.98,.35,.22,'triangle',i*.16));if(k=='clink'){tone(2900,2850,.5,.16);tone(4100,4000,.4,.1)}}
const TOP=[10,17,24,31,39,56];
function gearOf(v){let g=0;while(g<5&&v>TOP[g]*.94)g++;return g}
// ---------- įvestis ----------
const inp={steer:0,gas:0,brake:0,keys:{},tp:{}};
function bindInput(){
 const pad=$('#pads');const st=inp.tp;
 const gasAt=(p)=>{const dy=p.y0-p.y;p.brake=dy<-55?1:0;p.gas=p.brake?0:clamp(.8+dy/90,.25,1)};
 pad.addEventListener('pointerdown',e=>{e.preventDefault();audio();try{pad.setPointerCapture(e.pointerId)}catch(_){}
  const w=innerWidth;const br=$('#bBrake').getBoundingClientRect();const inB=e.clientX>br.left-6&&e.clientX<br.right+6&&e.clientY>br.top-6&&e.clientY<br.bottom+6;const hitEl=id=>{const el=$(id);if(!el||el.hidden)return false;const r=el.getBoundingClientRect();return e.clientX>r.left-6&&e.clientX<r.right+6&&e.clientY>r.top-6&&e.clientY<r.bottom+6};if(hitEl('#bUp')){G.shiftReq=1;return}if(hitEl('#bDn')){G.shiftReq=-1;return}const inR=hitEl('#bRear');
  st[e.pointerId]={k:inR?'r':inB?'b':e.clientX<w*.5?'s':'g',x0:e.clientX,x:e.clientX,y0:e.clientY,y:e.clientY};const p=st[e.pointerId];if(p.k=='g')gasAt(p);upd()});
 pad.addEventListener('pointermove',e=>{const p=st[e.pointerId];if(!p)return;p.x=e.clientX;p.y=e.clientY;if(p.k=='s'){const m=R();if(p.x-p.x0>m)p.x0=p.x-m;if(p.x0-p.x>m)p.x0=p.x+m}if(p.k=='g')gasAt(p);upd()});
 const R=()=>clamp(innerWidth*.16,56,84);
 const up=e=>{delete st[e.pointerId];upd()};['pointerup','pointercancel','lostpointercapture'].forEach(k=>pad.addEventListener(k,up));
 function upd(){let s=0,g=0,b=0,rb=0,sp=null;for(const k in st){const p=st[k];if(p.k=='s'){s=clamp((p.x-p.x0)/R(),-1,1);sp=p}if(p.k=='g'){g=Math.max(g,p.gas);b=Math.max(b,p.brake)}if(p.k=='b')b=1;if(p.k=='r')rb=1}inp.steer=s;inp.gas=g;inp.brake=b;inp.rb=rb;$('#bRear').classList.toggle('on',rb>0);
  const kn=$('#knob'),sb=$('#steer');if(sp){sb.style.left=clamp(sp.x0,90,innerWidth*.5-20)+'px';sb.style.top=clamp(sp.y0,80,innerHeight-60)+'px';sb.style.bottom='auto';sb.classList.add('on')}else{sb.removeAttribute('style');sb.classList.remove('on')}kn.style.transform=`translateX(${s*R()}px)`;$('#bGas').style.setProperty('--g',g);$('#bGas').classList.toggle('on',g>0);$('#bBrake').classList.toggle('on',b>0)}
 inp.reset=()=>{for(const k in st)delete st[k];upd()};
 addEventListener('keydown',e=>{inp.keys[e.code]=1;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code)&&G.state=='ride')e.preventDefault();if(e.code=='Escape'&&G.state=='ride')pause()});addEventListener('keyup',e=>{inp.keys[e.code]=0});addEventListener('blur',()=>{inp.keys={}});
 document.addEventListener('contextmenu',e=>e.preventDefault());document.addEventListener('visibilitychange',()=>{if(document.hidden&&G.state=='ride')pause()});
 pad.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
}
function readInput(){const k=inp.keys,ks=(k.ArrowRight||k.KeyD?1:0)-(k.ArrowLeft||k.KeyA?1:0);inp.ks=lerp(inp.ks||0,ks,.16);return{steer:clamp(inp.steer+inp.ks,-1,1),gas:Math.max(inp.gas,k.ArrowUp||k.KeyW?1:0),brake:Math.max(inp.brake,k.ArrowDown||k.KeyS||k.Space?1:0),rb:Math.max(inp.rb||0,k.ShiftLeft||k.ShiftRight||k.KeyR?1:0)}}
// ---------- fizika ----------
const newB=()=>({s:10,x:1.75,v:0,psi:0,lean:0,sf:0,gas:0,t:0,hic:5,kick:0,inv:0,crash:0,off:false,near:{},wob:0,shake:0,crashes:0,air:0,h:0});
let B=newB();
// d – žvyras, j – pakaba; v – maks. greitis, a – pagreitis, g – sukibimas, r – vikrumas
const CH={lukas:{v:1.08,a:1.12,g:1,r:.92,d:.95,j:1.25},eimantas:{v:.96,a:1.1,g:1.2,r:1.5,d:.75,j:.8},edgaras:{v:.86,a:.74,g:.92,r:.62,d:.75,j:.6},britva:{v:1.08,a:1.12,g:.98,r:.95,d:.6,j:.72},street:{v:1.08,a:1.12,g:1.06,r:1.15,d:.72,j:.9},enduro:{v:1.08,a:1.12,g:1.05,r:1.2,o:.4,d:1.02,j:1.7},coper:{v:1.08,a:1.12,g:.92,r:.72,w:.7,d:.62,j:.65}},CH0={v:1,a:1,g:1,r:1};
function stepB(b,i,dt,n,seed=0){const H=CH[b.k]||CH0;if(b.nopow>0){b.nopow-=dt;i={...i,gas:0}} // n – alaus kiekis
 const D=n/6;b.t+=dt;const dg=H.d||1,gr=b.gr=isGrav(b.s);
 if(b.air)return stepAir(b,i,dt,H);const s00=b.s;
 // girtumas: vėluojantis vairas, siūbavimas, žagsulys
 const bus=b.bus;const tau=.05+.055*n+(bus?.12:0);b.sf+=(i.steer-b.sf)*Math.min(1,dt/tau);
 const t=b.t+seed;let sway=(Math.sin(t*.83)*.5+Math.sin(t*1.57+1)*.35+Math.sin(t*2.7+2)*.2)*D*.43;
 if(n>=2){b.hic-=dt;if(b.hic<0){b.hic=lerp(11,5.5,D)*(.7+.6*h2(b.t*10|0,n));b.kick=(h2(b.t*7|0,3)>.5?1:-1)*(.25+.5*D);b.hicT=.35;if(b===B)onHic()}}
 const wo=b.wob||0;let kick=0;if(b.hicT>0){b.hicT-=dt;kick=b.kick}
 const u=clamp(b.sf+(sway+kick)*sm(4,18,b.v),-1.15,1.15),cu=Math.sign(u)*Math.pow(Math.abs(u),1.25);
 b.gas+=(i.gas-b.gas)*Math.min(1,dt*7);const gas=b.gas*(1-D*.12*(1+Math.sin(t*3.1)));
 const vmax=S.vmax*(1+.015*n)*H.v*(gr?.45+.53*dg:1)*(GFXU.ice&&!gr?.95:1);b.n4=Math.max(0,n-3)*.3;const pm=physPre(b,i,dt,H,gr,vmax),sf=surf(b,gr),vmx=vmax*pm.vm;
 b.v+=Math.min(gas*lerp(10.5*H.a*(gr?.6+.4*dg:1)*pm.a,0,Math.pow(clamp(b.v/vmx,0,1),1.7)),sf.mu*9.81*.68)*dt-(.35+b.v*b.v*.0007)*(1-gas*.9)*dt;
 if(i.gas<.05)b.v-=(1.6+b.v*.045)*pm.eb*dt;physBrake(b,i,dt,gr,sf);
 const rq=at(b.s),k=rq.k;b.v-=rq.g*8.2*dt;b.v=Math.max(0,b.v);
 const tl=cu*.9;b.lean+=(tl*(1-Math.min(.85,Math.max(0,b.wp||0)*1.3))-b.lean)*Math.min(1,dt*(5.2-1.6*D)*H.r*lerp(1.35,.72,sm(8,45,b.v)));
 const kb=(b.off?1-.4*(H.o||1):1)*H.g*(gr?.9*dg:1)*(GFXU.ice?.86:1)*9.81*1.38*Math.tan(b.lean)/Math.max(b.v,11)**2;const as=.5-.26*D;
 const kb2=tireLat(b,kb,sf);b.psi+=(b.v*(kb2-k*(1-as)))*dt;
 const al=(1.5-.75*D)*(1-.75*Math.min(1,Math.abs(i.steer)*1.4));b.psi-=b.psi*al*dt;b.psi=clamp(b.psi,-.6,.6);physMid(b,i,dt,H,gr,sf);b.psi=clamp(b.psi,-.6,.6);
 b.psi+=(Math.sin(b.t*13)*.55+Math.sin(b.t*21+1)*.3)*wo*dt*sm(5,20,b.v)*1.5;const pv=b.x,wasOff=b.off;b.x+=b.v*Math.sin(b.psi)*1.15*dt;b.s+=b.v*Math.cos(b.psi)/(1-clamp(b.x*k,-.4,.4))*dt;
 b.vl=Math.atan(b.v*b.v*(kb2+as*k)/9.81/1.38);
 const ax=Math.abs(b.x);b.off=ax>4.25;b.vl+=Math.sin(b.t*15)*wo*.16;
 // pakelė ir bordiūras: ratas plaukia, vairas muša
 if(b.off&&!wasOff&&b.v>8&&b.inv<=0){b.wob+=((S.city?.55:.3)*sm(8,26,b.v)+Math.abs(b.psi)*.8)*(H.o||1);b.psi+=Math.sign(b.x)*(S.city?-.05:.05);b.v*=.95;b.hop=1;if(b===B)onOff()}
 if(b.off&&b.v>9)b.wob+=(H.o||1)*(H.w||1)*dt*((b.v-9)/24)*(.55+Math.abs(i.steer)*.8+i.gas*.45+i.brake*1.1)*(1+D*.7);else b.wob-=dt*(b.off?.5:.85);
 if(!b.off&&i.brake&&Math.abs(b.lean)>.5&&b.v>20)b.wob+=dt*2.2;
 if(gr&&!b.off){b.wob+=dt*2*Math.max(0,1.02-dg)*sm(12,34,b.v)*(Math.abs(i.steer)+i.brake*.8);b.psi+=Math.sin(b.t*2.3)*Math.sin(b.t*.9+1)*(1.06-dg)*.22*sm(12,30,b.v)*dt}
 for(const r of S.rl||[])if(s00<r.s&&b.s>=r.s){b.wob+=.4/(H.j||1)*sm(12,35,b.v);if(b===B)onBump()}
 for(const j of S.jumps||[])if(s00<j.s&&b.s>=j.s&&b.v>9&&!(b.off&&Math.abs(b.x)>6)){const q=at(j.s-2);b.air=1;b.a0=b.s;b.yw=at(j.s).y;b.vy=b.v*Math.max(q.g,.06)*.95;b.h=0;b.gas*=.6}
 b.wob=clamp(b.wob,0,2);
 if(world.parked&&b.x<-5.4&&b.x>-8.1&&b.inv<=0&&b.v>5&&world.parked.some(q=>Math.abs(q-b.s)<2.7))return 3;let ev=b.wob>1.5&&b.inv<=0?2:0;
 if(b.off){b.v-=(S.city?3:5+b.v*.2)*(H.o||1)*dt;if(b.v<3.5&&gas>.2)b.v=3.5}
 const sg=Math.sign(b.x);let wall=S.city?(sg<0?10.4:8):8.4;const ww=S.waters.find(w=>w.side==sg&&b.s>w.s0-20&&b.s<w.s1+20);if(ww&&!S.city)wall=4.75;
 if(ax>wall){const hard=ww&&!S.city?(Math.abs(b.psi)*b.v>6.5):b.v>13;b.x=sg*wall;if(hard&&b.inv<=0)ev=1;else{if(b.psi*sg>0)b.psi*=-.35;b.v-=b.v*1.1*dt+2*dt;b.scrape=.1}}
 if(!ev)ev=physEnd(b);b.inv-=dt;return ev}
// skrydis nuo tramplyno
function stepAir(b,i,dt,H){const q=at(b.s),k=q.k;airPitch(b,i,dt);b.vy-=12*dt;b.yw+=b.vy*dt;b.sf+=(i.steer-b.sf)*Math.min(1,dt*6);b.gas=lerp(b.gas,i.gas,Math.min(1,dt*7));b.psi=clamp(b.psi-b.v*k*dt+b.sf*.16*dt,-.6,.6);b.x=clamp(b.x+b.v*Math.sin(b.psi)*1.15*dt,-8.4,8.4);b.s+=b.v*Math.cos(b.psi)*dt;b.v=Math.max(0,b.v-.5*dt);b.lean*=1-dt*.8;b.vl=(b.vl||0)*(1-dt*.8);b.off=false;b.inv-=dt;
 const g=at(b.s);b.h=b.yw-g.y;if(b.h>0)return 0;const hit=Math.max(0,g.g*b.v-b.vy),j=H.j||1;b.air=0;b.h=0;b.land=Math.min(1,hit*.12);if(b===B)onLand(b.s-b.a0,hit/j);if(b.inv<=0&&(hit>10.5*j||Math.abs(b.psi)>.34)){b.ap=null;b.wp=0;if(b===B&&hit>8)maybeFlat(25);return 1}if(airLand(b,g))return 1;if(b===B&&hit>7.5)maybeFlat(22);b.wob=Math.min(1.35,(b.wob||0)+Math.max(0,hit-2.5)*.085/j);b.v*=1-Math.min(.12,hit*.008/j);return 0}
// greičio profilis draugui
const tAt=s=>{const i=clamp(s/DS,6,S.n-2),k=i|0;return lerp(S.tp[k],S.tp[k+1],i-k)};
function sAtT(t){let a=6,b=S.n-1;while(b-a>1){const m=a+b>>1;S.tp[m]<t?a=m:b=m}return (a+clamp((t-S.tp[a])/Math.max(1e-4,S.tp[b]-S.tp[a]),0,1))*DS}
const target=n=>Math.round(S.topt*(1.38-.04*n)*(G.drv=='edgaras'?1.2:1)*10)/10;
// ---------- duomenys ----------
let DB={};try{DB=JSON.parse(localStorage.getItem('dpv1')||'{}')||{}}catch(e){DB={}}
if(!DB.v2){for(const k of Object.keys(DB))if(k.startsWith('vilnius'))delete DB[k];DB.v2=1}
const save=()=>{try{localStorage.setItem('dpv1',JSON.stringify(DB))}catch(e){}};
const rec=(st,n,d)=>(DB[st+n]||{})[d];
const putRec=(st,n,d,r)=>{const o=DB[st+n]||(DB[st+n]={});if(!o[d]||r.t<o[d].t){o[d]=r;save();return true}return false};
const SK=['trakai','vilnius','moletai','pajuris','ginuciai','labanoras','zemaitija','dzukija'],DK=['lukas','eimantas','edgaras','britva','street','enduro','coper'];
function encode(st,n,d,r){const m=Math.min(250,r.g.length),u=new Uint8Array(8+m*3);u[0]=SK.indexOf(st);u[1]=n;u[2]=DK.indexOf(d);const ms=Math.round(r.t*1000);u[3]=ms&255;u[4]=ms>>8&255;u[5]=ms>>16&255;u[6]=m;for(let i=0;i<m;i++){const s=Math.round(r.g[i][0]*10);u[8+i*3]=s&255;u[9+i*3]=s>>8;u[10+i*3]=Math.round(r.g[i][1]*8)+128}let x=7;for(let i=8;i<u.length;i++)x=(x*31+u[i])&255;u[7]=x;return'DPV1.'+btoa(String.fromCharCode(...u)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,'')}
function decode(s){try{const m=/DPV1\.([\w-]+)/.exec(s.replace(/\s/g,''));if(!m)return null;const u=Uint8Array.from(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));let x=7;for(let i=8;i<u.length;i++)x=(x*31+u[i])&255;if(x!==u[7]||!SK[u[0]]||!DK[u[2]]||u[1]<1||u[1]>6||u.length<8+u[6]*3)return null;const g=[];for(let i=0;i<u[6];i++)g.push([(u[8+i*3]+u[9+i*3]*256)/10,(u[10+i*3]-128)/8]);const t=(u[3]|u[4]<<8|u[5]<<16)/1000;if(!(t>10&&t<1000)||g.length<3)return null;return{st:SK[u[0]],n:u[1],d:DK[u[2]],r:{t,g}}}catch(e){return null}}
const fmt=t=>{t=Math.round(t*10)/10;const m=Math.floor(t/60),s=t-m*60;return m+':'+(s<10?'0':'')+s.toFixed(1).replace('.',',')};
