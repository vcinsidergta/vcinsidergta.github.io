'use strict';
const GFXU={bk:{value:new THREE.Vector3(0,-99,0)},wind:{value:1},cs:{value:new THREE.Vector3()},px:{value:600},lit:{value:1},cone:{value:0},rain:{value:0},gr:1,snow:{value:0},dap:{value:0},par:{value:0},ice:false};
const T=THREE,TAU=Math.PI*2,V3=T.Vector3,M4=T.Matrix4;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,sm=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const h2=(x,y)=>{let n=Math.imul(x,374761393)+Math.imul(y,668265263)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296};
const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);return lerp(lerp(h2(i,j),h2(i+1,j),u),lerp(h2(i,j+1),h2(i+1,j+1),u),v)};
const fbm=(x,y)=>vn(x,y)*.55+vn(x*2.1+9,y*2.1)*.28+vn(x*4.3,y*4.3+5)*.17;
const C=h=>new T.Color(h);
// ---------- geometrijos surinkėjas ----------
class Bld{
 constructor(){this.p=[];this.n=[];this.u=[];this.c=[];this.t=[];this.tg=0}
 add(g,col,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx){
  return this.addM(g,col,new M4().compose(new V3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new V3(sx,sy,sz)))}
 addM(g,col,m){g=(g.index?g.toNonIndexed():g.clone()).applyMatrix4(m);const a=g.attributes,c=col instanceof T.Color?col:C(col);
  for(let i=0;i<a.position.count;i++){this.p.push(a.position.getX(i),a.position.getY(i),a.position.getZ(i));this.n.push(a.normal.getX(i),a.normal.getY(i),a.normal.getZ(i));this.u.push(a.uv?a.uv.getX(i):0,a.uv?a.uv.getY(i):0);this.c.push(c.r,c.g,c.b);this.t.push(this.tg)}return this}
 geo(tag){let p=this.p,n=this.n,u=this.u,c=this.c;if(tag!==undefined){p=[];n=[];u=[];c=[];for(let i=0;i<this.t.length;i++)if(this.t[i]==tag){p.push(this.p[i*3],this.p[i*3+1],this.p[i*3+2]);n.push(this.n[i*3],this.n[i*3+1],this.n[i*3+2]);u.push(this.u[i*2],this.u[i*2+1]);c.push(this.c[i*3],this.c[i*3+1],this.c[i*3+2])}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setAttribute('color',new T.Float32BufferAttribute(c,3));return g}
 mesh(mat,cast=true){const tags=[...new Set(this.t)];if(tags.length<2&&!tags[0]){const m=new T.Mesh(this.geo(),mat);m.castShadow=cast;m.receiveShadow=true;return m}
  const m=new T.Mesh(this.geo(0),mat);m.castShadow=cast;m.receiveShadow=true;for(const t of tags)if(t){const q=new T.Mesh(this.geo(t),mat);q.castShadow=cast;q.receiveShadow=true;q.userData.sus=t;m.add(q)}return m}
 box(col,w,h,d,x,y,z,rx,ry,rz){return this.add(new T.BoxGeometry(w,h,d),col,x,y,z,rx,ry,rz)}
 cyl(col,r1,r2,h,x,y,z,rx,ry,rz,seg=12){return this.add(new T.CylinderGeometry(r1,r2,h,seg),col,x,y,z,rx,ry,rz)}
 tube(col,a,b,r1,r2=r1,seg=10){const A=new V3(...a),B=new V3(...b),d=B.clone().sub(A),L=d.length();
  return this.addM(new T.CylinderGeometry(r2,r1,L,seg),col,new M4().compose(A.add(B).multiplyScalar(.5),new T.Quaternion().setFromUnitVectors(new V3(0,1,0),d.normalize()),new V3(1,1,1)))}
 ball(col,x,y,z,r,sx=1,sy=1,sz=1,rx=0){return this.add(new T.SphereGeometry(r,16,12),col,x,y,z,rx,0,0,sx,sy,sz)}
 limb(col,a,b,r1,r2){this.ball(col,...a,r1);this.ball(col,...b,r2);return this.tube(col,a,b,r1,r2,12)}
 // šoninis profilis [z,y]; ištempiama per plotį
 prof(col,pts,w,bev=.03,x=0){const s=new T.Shape();pts.forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));
  const g=new T.ExtrudeGeometry(s,{depth:Math.max(.001,w-2*bev),bevelEnabled:true,bevelSize:bev,bevelThickness:bev,bevelSegments:3,curveSegments:6});g.translate(0,0,-(w-2*bev)/2);g.rotateY(-Math.PI/2);return this.add(g,col,x,0,0)}
}
// ExtrudeGeometry rotateY(-90): forma (x,y) -> (0,y,x): x ašis tampa z
const cnv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const ctex=(c,srgb=true,rep=true)=>{const t=new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
// tekstūros: įterptos tex.js arba failai tex/*.jpg (nuotraukinės, dangus); nepavykus – null (lieka piešta)
const texURL=k=>TEX[k]||('tex/'+k+'.jpg'+(window.TEXV?'?'+TEXV:''));
const loadT=(k,srgb=true,soft)=>new Promise(r=>{const im=new Image();im.decoding='async';im.onload=()=>{const t=new T.Texture(im);if(srgb)t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;t.needsUpdate=true;r(t)};im.onerror=()=>r(soft?null:new T.Texture());im.src=texURL(k)});
// dangaus panoramos kraunamos tik kai reikia (trasa ar oras)
const SKYP={};function skyLoad(k){return SKYP[k]||=loadT(k,true,true).then(t=>{if(!t)return null;t.generateMipmaps=false;t.minFilter=T.LinearFilter;t.wrapT=T.ClampToEdgeWrapping;TX[k]=t;return t})}
// nuotraukinė detalė ant piešto kelio/žvyro/smėlio žemėlapio: d_* tekstūra apie 0.5, dauginama iš 2
function detailMat(m,tex,rep,amt){if(!tex)return m;m.userData.det=1;const U={tDet:{value:tex},uDR:{value:new T.Vector2(...rep)},uDA:{value:amt}};m.userData.detU=U;
 m.onBeforeCompile=function(sh){Object.assign(sh.uniforms,U);sh.fragmentShader='uniform sampler2D tDet;uniform vec2 uDR;uniform float uDA;\n'+sh.fragmentShader.replace('#include <color_fragment>','#ifdef USE_MAP\n{vec2 du=vMapUv*uDR;vec3 dt=texture2D(tDet,du).rgb*2.*mix(vec3(1.),texture2D(tDet,du*.193+vec2(.37,.61)).rgb*2.,.45);diffuseColor.rgb*=pow(max(dt,vec3(.02)),vec3(uDA));}\n#endif\n#include <color_fragment>')};
 m.customProgramCacheKey=()=>'det';m.needsUpdate=true;return m}
const TX={};
function normFrom(c,str){const w=c.width,h=c.height,d=c.getContext('2d').getImageData(0,0,w,h).data,H=(x,y)=>d[(((y+h)%h)*w+(x+w)%w)*4];
 return cnv(w,h,g=>{const o=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const dx=(H(x-1,y)-H(x+1,y))*str,dy=(H(x,y-1)-H(x,y+1))*str,l=Math.hypot(dx,dy,255),i=(y*w+x)*4;o.data[i]=128+dx/l*127;o.data[i+1]=128-dy/l*127;o.data[i+2]=255/l*127+128;o.data[i+3]=255}g.putImageData(o,0,0)})}
function makeTex(){
 const R=rng(7),rr=(a,b)=>a+(b-a)*R();
 const grainC=cnv(256,256,(g,w,h)=>{const o=g.createImageData(w,h);for(let i=0;i<w*h;i++){const v=110+R()*110*(R()>.5?1:.4);o.data.set([v,v,v,255],i*4)}g.putImageData(o,0,0);g.globalAlpha=.5;for(let i=0;i<900;i++){const v=R()*255|0;g.fillStyle=`rgb(${v},${v},${v})`;g.beginPath();g.arc(R()*w,R()*h,rr(.8,2.6),0,TAU);g.fill()}});
 TX.grainN=ctex(normFrom(grainC,1.1),false);TX.grain=grainC;
 {const Q=rng(11),c=cnv(512,512,(g,w,h)=>{const o=g.createImageData(w,h);for(let i=0;i<w*h;i++){const v=105+Q()*120*(Q()>.5?1:.35);o.data.set([v,v,v,255],i*4)}g.putImageData(o,0,0);for(let i=0;i<5200;i++){const v=Q()*255|0,r=.7+Q()*2.6;g.globalAlpha=.55;g.fillStyle=`rgb(${v},${v},${v})`;g.beginPath();g.ellipse(Q()*w,Q()*h,r,r*(.6+Q()*.5),Q()*3,0,TAU);g.fill()}for(let i=0;i<14;i++){g.globalAlpha=.5;g.strokeStyle='#222';g.lineWidth=.8+Q();g.beginPath();let x=Q()*w,y=Q()*h;g.moveTo(x,y);for(let k=0;k<9;k++){x+=(Q()-.5)*40;y+=(Q()-.5)*40;g.lineTo(x,y)}g.stroke()}});TX.roadN=ctex(normFrom(c,1.25),false)}
 const road=city=>ctex(cnv(1024,2048,(g,w,h)=>{
  g.fillStyle=city?'#4a4948':'#504e4c';g.fillRect(0,0,w,h);
  g.globalAlpha=.16;for(let y=0;y<h;y+=256)for(let x=0;x<w;x+=256)g.drawImage(grainC,x,y);
  for(let i=0;i<260;i++){g.globalAlpha=rr(.02,.06);g.fillStyle=R()>.5?'#1c1b1a':'#8a8580';const r=rr(30,170);g.beginPath();g.ellipse(R()*w,R()*h,r*.5,r,0,0,TAU);g.fill()}
  // padangų takeliai
  for(const x of[.2,.36,.64,.8]){const q=g.createLinearGradient((x-.06)*w,0,(x+.06)*w,0);q.addColorStop(0,'rgba(20,20,20,0)');q.addColorStop(.5,'rgba(20,20,20,.28)');q.addColorStop(1,'rgba(20,20,20,0)');g.globalAlpha=1;g.fillStyle=q;g.fillRect((x-.06)*w,0,.12*w,h)}
  // lopai ir įtrūkimai
  for(let i=0;i<(city?9:6);i++){g.globalAlpha=.4;g.fillStyle='#2c2b2b';g.fillRect(rr(.08,.75)*w,R()*h,rr(60,230),rr(80,330))}
  g.lineCap='round';for(let i=0;i<22;i++){g.globalAlpha=.75;g.strokeStyle='#161616';g.lineWidth=rr(1.5,5);let x=rr(.08,.92)*w,y=R()*h;g.beginPath();g.moveTo(x,y);const v=R()>.4;for(let k=0;k<14;k++){x+=v?rr(-9,9):rr(4,24);y+=v?rr(8,40):rr(-8,8);g.lineTo(x,y)}g.stroke()}
  const line=(x,ww,a,b)=>{g.globalAlpha=.86;g.fillStyle='#e2dfd6';g.fillRect(x*w-ww/2,a,ww,b-a);g.globalAlpha=.5;g.fillStyle='#504e4c';for(let k=0;k<(b-a)/3;k++)g.fillRect(x*w-ww/2+R()*ww,a+R()*(b-a),rr(1,5),rr(1,6))};
  for(let k=0;k<2;k++)line(.5,14,k*1024+60,k*1024+570);
  line(.085,15,0,h);line(.915,15,0,h);
  if(!city){for(const s of[0,1]){const q=g.createLinearGradient(s?w:0,0,s?w*.93:w*.07,0);q.addColorStop(0,'#6d6250');q.addColorStop(.75,'#6a6152');q.addColorStop(1,'rgba(90,84,74,0)');g.globalAlpha=1;g.fillStyle=q;g.fillRect(s?w*.93:0,0,w*.07,h);for(let i=0;i<2600;i++){const v=rr(70,150)|0;g.globalAlpha=.6;g.fillStyle=`rgb(${v},${v*.93|0},${v*.8|0})`;g.fillRect(s?w-R()*w*.06:R()*w*.06,R()*h,rr(1,5),rr(1,5))}}}
 }));
 TX.gravel=ctex(cnv(512,1024,(g,w,h)=>{g.fillStyle='#9c8663';g.fillRect(0,0,w,h);g.globalAlpha=.3;for(let y=0;y<h;y+=256)for(let x=0;x<w;x+=256)g.drawImage(grainC,x,y);
  for(let i=0;i<150;i++){g.globalAlpha=rr(.03,.09);g.fillStyle=R()>.5?'#5d4a32':'#cbb58e';const r=rr(20,110);for(const o of[-h,0,h]){const X=R()*w;g.beginPath();g.ellipse(X,(i*97)%h+o,r*.6,r,0,0,TAU);g.fill()}}
  for(const x of[.5,.04,.96]){const q=g.createLinearGradient((x-.12)*w,0,(x+.12)*w,0);q.addColorStop(0,'rgba(112,98,62,0)');q.addColorStop(.5,x==.5?'rgba(112,100,64,.5)':'rgba(98,94,50,.85)');q.addColorStop(1,'rgba(112,98,62,0)');g.globalAlpha=1;g.fillStyle=q;g.fillRect((x-.12)*w,0,.24*w,h)}
  for(const x of[.26,.74]){const q=g.createLinearGradient((x-.1)*w,0,(x+.1)*w,0);q.addColorStop(0,'rgba(198,176,134,0)');q.addColorStop(.5,'rgba(198,176,134,.75)');q.addColorStop(1,'rgba(198,176,134,0)');g.globalAlpha=1;g.fillStyle=q;g.fillRect((x-.1)*w,0,.2*w,h)}
  for(let i=0;i<9000;i++){const x=R(),tr=Math.min(Math.abs(x-.26),Math.abs(x-.74));if(tr<.07&&R()<.75)continue;const v=rr(85,205)|0;g.globalAlpha=.75;g.fillStyle=`rgb(${v},${v*.92|0},${v*.78|0})`;g.beginPath();g.arc(x*w,R()*h,rr(.6,2.6),0,TAU);g.fill()}
  for(let i=0;i<12;i++){const x=(R()>.5?.26:.74)*w+rr(-30,30),y=rr(60,h-60),r=rr(10,24);g.globalAlpha=.4;g.fillStyle='#5c492f';g.beginPath();g.ellipse(x,y,r,r*1.5,0,0,TAU);g.fill();g.globalAlpha=.35;g.fillStyle='#d9c6a0';g.beginPath();g.ellipse(x,y+r*1.2,r*.9,r*.4,0,0,TAU);g.fill()}}));
 TX.road=road(false);TX.roadC=road(true);
 TX.skyFb=ctex(cnv(8,128,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#5d86b8');q.addColorStop(.75,'#b9cde0');q.addColorStop(.85,'#d9e2e6');q.addColorStop(1,'#9aa39a');g.fillStyle=q;g.fillRect(0,0,w,h)}));TX.skyFb.wrapT=T.ClampToEdgeWrapping;// atsarginis dangus, jei panorama nepasikrautų
 TX.pave=ctex(cnv(512,512,(g,w,h)=>{g.fillStyle='#7c7a76';g.fillRect(0,0,w,h);for(let y=0;y<16;y++)for(let x=0;x<8;x++){const v=rr(118,150)|0;g.fillStyle=`rgb(${v},${v-3},${v-9})`;g.fillRect(x*64+(y%2)*32+1.5,y*32+1.5,61,29);if(y%2)g.fillRect(-30.5,y*32+1.5,61,29)}g.globalAlpha=.2;g.drawImage(grainC,0,0,w,h)}));
 // žievė
 TX.bark=ctex(cnv(128,256,(g,w,h)=>{g.fillStyle='#b5aaa0';g.fillRect(0,0,w,h);for(let i=0;i<420;i++){g.globalAlpha=.4;g.fillStyle=R()>.6?'#e8dfd2':'#3a322b';g.fillRect(R()*w,R()*h,rr(2,7),rr(8,46))}}));
 TX.barkB=ctex(cnv(128,256,(g,w,h)=>{g.fillStyle='#efece4';g.fillRect(0,0,w,h);for(let i=0;i<60;i++){g.fillStyle=R()>.4?'#262321':'#b9b2a6';g.globalAlpha=.85;g.fillRect(R()*w-8,R()*h,rr(6,34),rr(1,5))}for(let i=0;i<6;i++){g.beginPath();g.ellipse(R()*w,R()*h,14,8,0,0,TAU);g.fill()}}));
 // lapijos kortos
 const leaf=(kind,h0,s0,l0)=>ctex(cnv(512,512,(g,w,h)=>{g.scale(2,2);w=h=256;g.fillStyle=`hsl(${h0},${s0}%,${l0}%)`;g.globalAlpha=.012;g.fillRect(0,0,w,h);g.globalAlpha=1;
  const col=()=>`hsl(${h0+rr(-9,9)},${s0+rr(-10,10)}%,${l0+rr(-9,12)}%)`;
  if(kind==='needle'){for(let b=0;b<26;b++){let a=R()*TAU,r=Math.sqrt(R())*82,x=128+Math.cos(a)*r,y=128+Math.sin(a)*r;for(let i=0;i<46;i++){const t=R()*TAU,l=rr(14,40);g.strokeStyle=col();g.lineWidth=rr(1.5,3.2);g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(t)*l,y+Math.sin(t)*l);g.stroke()}}}
  else if(kind==='spruce'){for(let k=-4;k<=4;k++){const ax=128+k*8,ex=128+k*29;for(let i=0;i<150;i++){const t=R(),x=lerp(ax,ex,t),y=lerp(14,250-Math.abs(k)*16,t),a=rr(-.9,.9)+Math.PI/2,l=rr(8,24);g.strokeStyle=col();g.lineWidth=rr(1.5,3);g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}}}
  else for(let L=0;L<3;L++)for(let i=0;i<420;i++){const a=R()*TAU,r=Math.sqrt(R())*(100+Math.sin(a*7)*14+Math.sin(a*3)*10),q=kind==='birch'?rr(3.2,5.6):rr(4.5,8);g.fillStyle=`hsl(${h0+rr(-10,10)},${s0+rr(-10,10)}%,${l0-13+L*9+rr(-5,7)}%)`;const x=128+Math.cos(a)*r,y=128+Math.sin(a)*r,t=R()*TAU;g.beginPath();g.ellipse(x,y,q,q*.58,t,0,TAU);g.fill()}
 }),true,false);
 TX.lNeedle=leaf('needle',96,34,25);TX.lSpruce=leaf('spruce',118,32,18);TX.lBirch=leaf('birch',74,52,38);TX.lLime=leaf('lime',88,46,29);
 TX.tuft=ctex(cnv(256,256,(g,w,h)=>{g.fillStyle='#6f8238';g.globalAlpha=.012;g.fillRect(0,0,w,h);g.globalAlpha=1;for(let i=0;i<110;i++){const x=rr(30,226),l=rr(70,240)*(1-Math.abs(x-128)/190),b=rr(-46,46);g.fillStyle=`hsl(${rr(58,92)},${rr(32,50)}%,${rr(26,50)}%)`;g.beginPath();g.moveTo(x-4,h);g.quadraticCurveTo(x+b*.3-2,h-l*.6,x+b,h-l);g.quadraticCurveTo(x+b*.3+4,h-l*.6,x+4,h);g.fill()}}),true,false);
 TX.flower=ctex(cnv(256,256,(g,w,h)=>{g.fillStyle='#6f8238';g.globalAlpha=.012;g.fillRect(0,0,w,h);g.globalAlpha=1;for(let i=0;i<26;i++){const x=rr(40,216),t=rr(20,140);g.strokeStyle='#5f7a30';g.lineWidth=3;g.beginPath();g.moveTo(128+(x-128)*.6,h);g.lineTo(x,t);g.stroke();const c=['#f4f1e6','#f2cf3a','#7f6fd0','#f4f1e6'][i%4];for(let k=0;k<6;k++){const a=k/6*TAU;g.fillStyle=c;g.beginPath();g.ellipse(x+Math.cos(a)*7,t+Math.sin(a)*7,6,4,a,0,TAU);g.fill()}g.fillStyle='#d99a1e';g.beginPath();g.arc(x,t,4,0,TAU);g.fill()}}),true,false);
 TX.treeline=ctex(cnv(2048,256,(g,w,h)=>{g.clearRect(0,0,w,h);for(let L=0;L<2;L++)for(let i=0;i<520;i++){const x=R()*w,b=rr(90,200)-L*45,hh=b*(.6+.4*vn(x*.006,L)),c=L?'#26331f':'#3c4a35';g.fillStyle=c;for(const X of[x,x-w,x+w]){if(R()>.4){g.beginPath();g.moveTo(X-hh*.16,h);g.lineTo(X,h-hh);g.lineTo(X+hh*.16,h);g.fill()}else{g.beginPath();g.ellipse(X,h-hh*.55,hh*.24,hh*.4,0,0,TAU);g.fill();g.fillRect(X-hh*.2,h-hh*.5,hh*.4,hh*.5)}}}g.fillStyle='#26331f';g.fillRect(0,h-50,w,50)}));TX.treeline.wrapT=T.ClampToEdgeWrapping;
 TX.soft=ctex(cnv(64,64,(g)=>{const q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,64,64)}),true,false);
 TX.puff=ctex(cnv(128,128,g=>{for(let i=0;i<46;i++){const a=R()*TAU,r=Math.sqrt(R())*34,x=64+Math.cos(a)*r,y=64+Math.sin(a)*r,q=rr(10,26),e=g.createRadialGradient(x,y,0,x,y,q);const v=rr(170,255)|0;e.addColorStop(0,`rgba(${v},${v},${v},.22)`);e.addColorStop(1,`rgba(${v},${v},${v},0)`);g.fillStyle=e;g.fillRect(0,0,128,128)}}),true,false);
 TX.wet=ctex(cnv(512,512,(g,w,h)=>{const o=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const f=(a,b,k)=>{const u=x/w*k,v=y/h*k;const m=(i,j)=>h2((i%k+k)%k+a,(j%k+k)%k+b);const i=Math.floor(u),j=Math.floor(v);let p=u-i,q=v-j;p=p*p*(3-2*p);q=q*q*(3-2*q);return lerp(lerp(m(i,j),m(i+1,j),p),lerp(m(i,j+1),m(i+1,j+1),p),q)};const n=f(3,9,5)*.55+f(31,7,11)*.28+f(77,5,26)*.17;const r=lerp(26,190,sm(.36,.6,n))+R()*12;o.data.set([r,r,r,255],(y*w+x)*4)}g.putImageData(o,0,0)}),false);
 TX.shop=[0,1,2].map(k=>ctex(cnv(1024,256,(g,w,h)=>{g.fillStyle=['#4b3a30','#30403a','#3c3a44'][k];g.fillRect(0,0,w,h);const nm=[['KEPYKLA','KAVINĖ','VAISTINĖ'],['GĖLĖS','BARAS','KNYGYNAS'],['MAISTAS','KIRPYKLA','PICERIJA']][k];for(let i=0;i<3;i++){const X=i*341+14;g.fillStyle=['#7a1f22','#1f4a3a','#22345c'][(i+k)%3];g.fillRect(X,10,313,46);g.fillStyle='#f6ead0';g.font='700 34px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(nm[i],X+156,34);const q=g.createLinearGradient(0,70,0,240);q.addColorStop(0,'#ffe2a6');q.addColorStop(1,'#c98a46');g.fillStyle=q;g.fillRect(X,68,220,160);g.fillStyle='rgba(60,35,20,.55)';for(let c=0;c<9;c++)g.fillRect(X+8+c*23,150+R()*30,rr(8,20),70);g.fillStyle='#241c18';g.fillRect(X+108,68,6,160);g.fillStyle='#1c1613';g.fillRect(X+236,68,70,180);g.fillStyle='#d9a95c';g.fillRect(X+246,80,50,90)}})));
 // fasadai
 TX.roof=ctex(cnv(256,256,(g,w,h)=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){g.fillStyle=`hsl(${rr(9,18)},${rr(38,52)}%,${rr(30,44)}%)`;g.fillRect(x*16+(y%2)*8,y*16,16,16);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x*16+(y%2)*8,y*16+13,16,3);g.fillRect(x*16+(y%2)*8,y*16,1.5,16);if(y%2){g.fillStyle='hsl(13,44%,36%)';g.fillRect(0,y*16,8,13)}}}));
 TX.planks=ctex(cnv(256,256,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);for(let y=0;y<16;y++){const v=rr(205,255)|0;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(0,y*16,w,16);g.fillStyle='rgba(0,0,0,.4)';g.fillRect(0,y*16+14,w,2)}g.globalAlpha=.12;g.drawImage(grainC,0,0)}));
 TX.fac=[0,1,2,3,4,5].map(k=>{const walls=['#d9b98a','#cfd0c4','#d8a08a','#e3d3a6','#b9c4c0','#e8dccb'],lit=.28;let em;
  const c=cnv(512,512,(g,w,h)=>{em=cnv(512,512,e=>{e.fillStyle='#000';e.fillRect(0,0,512,512);
   g.fillStyle=walls[k];g.fillRect(0,0,w,h);g.globalAlpha=.1;g.drawImage(grainC,0,0,w,h);g.globalAlpha=1;
   for(let f=0;f<4;f++){const y=f*128;g.fillStyle='rgba(255,250,240,.55)';g.fillRect(0,y+120,w,7);g.fillStyle='rgba(0,0,0,.2)';g.fillRect(0,y+127,w,3);
    for(let x=0;x<4;x++){const X=x*128+36;g.fillStyle='#f4efe4';g.fillRect(X-8,y+16,72,96);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(X-12,y+112,80,5);const on=R()<lit;const q=g.createLinearGradient(X,y+24,X+56,y+104);if(on){q.addColorStop(0,'#ffdf9c');q.addColorStop(1,'#e2a85c');e.fillStyle='#ffb65c';e.fillRect(X,y+24,56,80)}else{q.addColorStop(0,'#5a6a78');q.addColorStop(.5,'#26313a');q.addColorStop(1,'#39454e')}g.fillStyle=q;g.fillRect(X,y+24,56,80);g.fillStyle='#f4efe4';g.fillRect(X+26,y+24,4,80);g.fillRect(X,y+50,56,4)}}})});
  return{map:ctex(c),em:ctex(em),nm:ctex(normFrom(c,1.3),false)}});
 TX.glass=(()=>{let em;const c=cnv(512,512,(g,w,h)=>{em=cnv(512,512,e=>{e.fillStyle='#000';e.fillRect(0,0,w,h);g.fillStyle='#222e38';g.fillRect(0,0,w,h);for(let y=0;y<16;y++)for(let x=0;x<16;x++){const v=rr(50,105);g.fillStyle=`rgb(${v*.75|0},${v|0},${v*1.18|0})`;g.fillRect(x*32+2,y*32+3,28,26);if(R()<.22){g.fillStyle='#ffd38a';g.fillRect(x*32+2,y*32+3,28,26);e.fillStyle='#ffb85e';e.fillRect(x*32+2,y*32+3,28,26)}}})});return{map:ctex(c),em:ctex(em)}})();
}
// nuotraukinės tekstūros (Poly Haven, CC0): kelio/žvyro/smėlio detalė, normalės, žolė, miško paklotė, žievė
async function photoTex(){const L=[['d_asphalt',0],['d_gravel',0],['d_sand',0],['n_asphalt',0],['n_gravel',0],['n_sand',0],['n_grass',0],['n_bark',0],['c_leafy',1],['c_forest',1],['c_bark',1],['c_barkL',1],['c_birch',1],['c_gravel',1]];
 const r=await Promise.all(L.map(([k,s])=>loadT(k,!!s,true)));const P=TX.ph={};L.forEach(([k],i)=>{if(r[i])P[k]=r[i]});
 if(P.c_bark){TX.bark=P.c_bark;P.c_bark.repeat.set(1,5);if(P.n_bark)P.n_bark.repeat.set(1,5)}
 if(P.c_birch){TX.barkB=P.c_birch;P.c_birch.repeat.set(1,4)}if(P.c_barkL)P.c_barkL.repeat.set(1,2.5)}
const textTex=(txt,w,h,o={})=>ctex(cnv(w,h,g=>{if(o.bg){g.fillStyle=o.bg;g.fillRect(0,0,w,h)}if(o.draw)o.draw(g,w,h);g.fillStyle=o.fg||'#fff';g.textAlign='center';g.textBaseline='middle';const L=[].concat(txt);let fs=o.fs||h*.6/L.length;g.font=`800 ${fs}px "Barlow Condensed",Arial Narrow,Arial,sans-serif`;while(Math.max(...L.map(l=>g.measureText(l).width))>w*.9){fs*=.94;g.font=`800 ${fs}px "Barlow Condensed",Arial Narrow,Arial,sans-serif`}L.forEach((l,i)=>g.fillText(l,w/2,h*(i+.5)/L.length*(o.sp||1)+h*(1-(o.sp||1))/2+(o.dy||0)))}),true,false);
