const WRK={ct:null};
// ---------- susidūrimai, nuolaužos, ugnis ----------
let wrecks=[],spk=null,fxs=[],skid=null,flashL=null,skN=0,skLast=null;
function initFx(){
 const n=360,g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(n*6),3).setUsage(T.DynamicDrawUsage));
 const m=new T.LineSegments(g,new T.LineBasicMaterial({color:new T.Color(9,4.2,1.1),fog:false,blending:2,depthWrite:false}));m.frustumCulled=false;m.userData.keep=1;scene.add(m);spk={m,n,i:0,p:Array.from({length:n},()=>({l:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,gy:0}))};
 for(let i=0;i<70;i++){const s=new T.Sprite(new T.SpriteMaterial({map:TX.puff,transparent:true,opacity:0,depthWrite:false}));s.visible=false;s.userData={l:0};scene.add(s);fxs.push(s)}
 const sg=new T.PlaneGeometry(.15,1);sg.rotateX(-Math.PI/2);skid=new T.InstancedMesh(sg,new T.MeshBasicMaterial({color:'#070707',transparent:true,opacity:.5,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4}),400);skid.count=0;skid.frustumCulled=false;skid.userData.keep=1;scene.add(skid);
 flashL=new T.PointLight('#ff9a40',0,45,1.6);scene.add(flashL);
}
function sparks(x,y,z,n,vx,vz,pow=5){for(let k=0;k<n;k++){const q=spk.p[spk.i=(spk.i+1)%spk.n];q.l=.35+Math.random()*.8;q.x=x;q.y=y;q.z=z;q.gy=y-.5;q.vx=vx*(.3+Math.random()*.6)+(Math.random()-.5)*pow;q.vz=vz*(.3+Math.random()*.6)+(Math.random()-.5)*pow;q.vy=Math.random()*pow*.9}}
let fxI=0;function fx(o){const s=fxs[fxI=(fxI+1)%fxs.length];s.userData={...o,l:o.life};s.position.set(o.x,o.y,o.z);s.material.color.copy(o.col);s.material.blending=o.add?2:1;s.material.rotation=Math.random()*6;s.visible=true}
const FC=()=>new T.Color(1.5,.42+Math.random()*.4,.06),SC=k=>new T.Color(k,k,k*1.02);
function explode(x,y,z){for(let i=0;i<20;i++)fx({x:x+(Math.random()-.5)*1.4,y:y+Math.random(),z:z+(Math.random()-.5)*1.4,vx:(Math.random()-.5)*6,vy:2+Math.random()*5,vz:(Math.random()-.5)*6,life:.55+Math.random()*.6,s0:1.2,s1:4,op:.6,col:FC(),add:1});for(let i=0;i<18;i++)fx({x:x+(Math.random()-.5)*2,y:y+1,z:z+(Math.random()-.5)*2,vx:(Math.random()-.5)*2,vy:2+Math.random()*3,vz:(Math.random()-.5)*2,life:2+Math.random()*1.6,s0:1.5,s1:7,op:.75,col:SC(.045+Math.random()*.04)});sparks(x,y+.6,z,90,0,0,15);flashL.position.set(x,y+2,z);flashL.intensity=260;post.u.fl.value=.15;sfx('boom')}
function impact(x,y,z,pow,vx=0,vz=0){sparks(x,y,z,20+pow*2|0,vx,vz,4+pow*.25);for(let i=0;i<8;i++)fx({x,y,z,vx:vx*.2+(Math.random()-.5)*3,vy:Math.random()*2,vz:vz*.2+(Math.random()-.5)*3,life:.8+Math.random()*.7,s0:.5,s1:2.6,op:.4,col:SC(.45)});flashL.position.set(x,y+1,z);flashL.intensity=Math.max(flashL.intensity,60+pow*6)}
// metalo lankstymas
const _cv=new V3(),_cm=new M4();
function crumple(grp,wp,r,d){grp.updateMatrixWorld(true);grp.traverse(o=>{if(!o.isMesh||!o.geometry.attributes.position||o.material.transparent||o.geometry.attributes.position.count<60)return;if(!o.userData.og){o.userData.og=o.geometry;o.geometry=o.geometry.clone()}
 _cm.copy(o.matrixWorld).invert();const c=_cv.copy(wp).applyMatrix4(_cm).clone(),P=o.geometry.attributes.position,N=o.geometry.attributes.normal;let hit=false;
 for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),q=Math.hypot(x-c.x,y-c.y,z-c.z);if(q>r)continue;hit=true;const k=(1-q/r),j=h2(x*40|0,(y*40|0)*91+(z*40|0)),a=d*k*k*(.45+j*.9),l=Math.hypot(x,z)||1;P.setXYZ(i,x-x/l*a*.6+(j-.5)*a*.5,y-(y>.5?a*.35:0)+(h2(z*40|0,x*40|0)-.5)*a*.45,z-z/l*a);if(N)N.setXYZ(i,N.getX(i)+(j-.5)*k*1.3,N.getY(i)+(h2(y*50|0,z*50|0)-.5)*k*1.3,N.getZ(i)+(h2(x*50|0,y*50|0)-.5)*k)}
 if(hit){P.needsUpdate=true;N.needsUpdate=true}})}
function uncrumple(g){g.traverse(o=>{if(o.userData.og){o.geometry.dispose();o.geometry=o.userData.og;delete o.userData.og}})}
// kūnai ore
function startWreck(bk,vx,vy,vz,pow,s){if(wrecks.some(w=>w.bk===bk))return;bk.root.visible=true;bk.root.updateMatrixWorld(true);
 const mk=(obj,c,rest,kind)=>{const g=new T.Group(),par=obj.parent,sv={p:obj.position.clone(),r:obj.rotation.clone()};g.position.copy(obj.localToWorld(c.clone()));obj.getWorldQuaternion(g.quaternion);scene.add(g);g.add(obj);obj.position.copy(c).negate();obj.rotation.set(0,0,0);const R=()=>(Math.random()-.5),b=kind=='bus',f=b?.25:1;
  const hi=WRK.ct=='high',lo=WRK.ct=='low';return{obj,par,sv,g,rest,kind,s,v:new V3(vx*(kind=='rider'?(hi?1.15:1):lo?.95:.8)+R()*2*f,vy*(kind=='rider'?(hi?1.6:1.25):b?.35:.8),vz*(kind=='rider'?(hi?1.15:1):lo?.95:.8)+R()*2*f),w:b?new V3(R()*.3,R()*1.2,0).addScaledVector(new V3(Math.sin(bk.root.rotation.y),0,Math.cos(bk.root.rotation.y)),(R()>0?1:-1)*1.7):new V3(R()*(6+pow*.25),R()*(5+pow*.2),R()*(7+pow*.25)),ground:false}};
 const it=[mk(bk.body,bk.bus?new V3(0,1.5,3.4):new V3(0,.55,0),bk.bus?[1.28,.22]:[.24,.31],bk.bus?'bus':'bike')];if(!bk.bus)it.push(mk(bk.rd,new V3(0,1.05,.15),[.2,.8],'rider'));
 wrecks.push({bk,it,t:0});bendBike(bk,pow);bk.root.visible=false;impact(it[0].g.position.x,it[0].g.position.y,it[0].g.position.z,pow,vx,vz);crumple(it[0].g,it[0].g.position.clone().add(new V3(vx,0,vz).normalize().multiplyScalar(bk.bus?4.5:.7)),bk.bus?3.2:.75,bk.bus?.9:.16)}
function endWreck(bk){wrecks=wrecks.filter(w=>{if(w.bk!==bk)return true;for(const i of w.it){uncrumple(i.g);i.par.add(i.obj);i.obj.position.copy(i.sv.p);i.obj.rotation.copy(i.sv.r);scene.remove(i.g)}bk.up.rotation.set(0,0,0);bk.hd.rotation.set(0,0,0);bk._wreck=0;const lm=bk.rd&&bk.rd.userData.limbs;if(lm)for(const k of['aL','aR','lL','lR'])lm[k].rotation.set(0,0,0);return false})}
function dropPoles(){const b=bikes.edgaras;if(b.pd)return;b.pd=1;b.pt=4;for(const p of b.poles)p.userData.t=[-.42+Math.random()*.2,p.userData.sd*(.5+Math.random()*.5)];B.nopow=1.6;const w=b.body.localToWorld(new V3(0,5.4,9.1));sparks(w.x,w.y,w.z,60,0,0,7);setTimeout(()=>{if(G.state=='ride')toast('Nuėjo ūsai!','bad')},700)}
function wear(k,d,m){const w=bikes[k].wear;w.uDmg.value=Math.min(1,w.uDmg.value+d);w.uMud.value=Math.min(.75,w.uMud.value+m)}
function resetWear(){for(const k in bikes){const w=bikes[k].wear;w.uDmg.value=w.uMud.value=0;w.uWM.value=0}}
function clearFx(){if(bikes.edgaras)bikes.edgaras.pd=0;for(const w of[...wrecks])endWreck(w.bk);for(const s of fxs){s.userData.l=0;s.visible=false}for(const q of spk.p)q.l=0;flashL.intensity=0;G.slow=0}
const _up=new V3(),_q2=new T.Quaternion(),_ax=new V3();
function stepFx(dt){
 {const b=bikes.edgaras;if(b.pd&&G.state=='ride'&&!wrecks.some(w=>w.bk===b)){b.pt-=dt;if(b.pt<0)b.pd=0}for(const p of b.poles){const t=b.pd?p.userData.t:[0,0],k=Math.min(1,dt*(b.pd?5:2));p.rotation.x+=(-t[0]-p.rotation.x)*k;p.rotation.y+=(t[1]-p.rotation.y)*k;if(b.pd)p.rotation.x+=Math.sin(TIME.value*9+p.userData.sd)*.012}if(B.off&&B.v>5&&G.state=='ride')wear(G.drv,0,dt*.07)}
 for(const w of wrecks){w.t+=dt;for(const i of w.it){const g=i.g,gy=yAt(g.position.x,g.position.z)+.09;i.v.y-=9.8*dt;g.position.addScaledVector(i.v,dt);const a=i.w.length();if(a>.01){_ax.copy(i.w).divideScalar(a);g.quaternion.premultiply(_q2.setFromAxisAngle(_ax,a*dt))}
  _up.set(0,1,0).applyQuaternion(g.quaternion);const h=i.rest[0]+i.rest[1]*Math.abs(_up.y),sp=Math.hypot(i.v.x,i.v.z);
  if(g.position.y<gy+h){g.position.y=gy+h;if(i.v.y<-1.4){i.v.y*=-.36;i.w.multiplyScalar(.72);sfx(i.kind=='rider'?'thud':'clank');if(i.kind!='rider')sparks(g.position.x,gy+.1,g.position.z,14,i.v.x,i.v.z,5)}else i.v.y=0;
   const f=Math.exp(-dt*(i.kind=='rider'?1.5:i.kind=='bus'?.75:.95));i.v.x*=f;i.v.z*=f;i.w.multiplyScalar(Math.exp(-dt*3));
   if(Math.abs(_up.y)>.22){_ax.set(_up.z,0,-_up.x);if(_ax.lengthSq()<.02)_ax.set(Math.cos(a*9),0,Math.sin(a*9));_ax.normalize();g.quaternion.premultiply(_q2.setFromAxisAngle(_ax,dt*(i.kind=='bus'?1.6:2.6)*Math.sign(_up.y)))}
   if(i.kind!='rider'&&sp>3){if(Math.random()<.8)sparks(g.position.x,gy+.06,g.position.z,3,i.v.x,i.v.z,2.5);addSkid(g.position.x,gy+.02,g.position.z,Math.atan2(i.v.x,i.v.z),Math.min(1.4,sp*.1))}
   if(sp>4&&Math.random()<.5)fx({x:g.position.x,y:gy+.2,z:g.position.z,vx:i.v.x*.2,vy:.6,vz:i.v.z*.2,life:.9,s0:.5,s1:2,op:.28,col:SC(.4)})}
  if(i.kind=='rider'){ragdoll(w,i,dt,sp,a)}
  else if(w.t>.3&&Math.random()<dt*9)fx({x:g.position.x,y:g.position.y+.3,z:g.position.z,vx:0,vy:1.3,vz:0,life:1.6,s0:.4,s1:2.4,op:.35,col:SC(.12)})}}
 const A=spk.m.geometry.attributes.position.array;spk.p.forEach((q,i)=>{const o=i*6;if(q.l>0){q.l-=dt;q.vy-=9.8*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;if(q.y<q.gy){q.y=q.gy;q.vy=Math.abs(q.vy)*.45}const k=.028;A[o]=q.x;A[o+1]=q.y;A[o+2]=q.z;A[o+3]=q.x-q.vx*k;A[o+4]=q.y-q.vy*k;A[o+5]=q.z-q.vz*k}else A[o]=A[o+1]=A[o+2]=A[o+3]=A[o+4]=A[o+5]=-999});spk.m.geometry.attributes.position.needsUpdate=true;
 for(const s of fxs){const u=s.userData;if(!(u.l>0)){s.visible=false;continue}u.l-=dt;const t=1-u.l/u.life;s.position.x+=u.vx*dt;s.position.y+=u.vy*dt;s.position.z+=u.vz*dt;u.vx*=.97;u.vy*=.975;u.vz*=.97;s.scale.setScalar(lerp(u.s0,u.s1,1-(1-t)*(1-t)));s.material.opacity=u.op*(t<.12?t/.12:1-sm(.35,1,t));if(u.l<=0)s.visible=false}
 flashL.intensity*=Math.exp(-dt*7);
 for(const c of world.cars)if(c.hit){const h=c.hit;h.t+=dt;h.v*=Math.exp(-dt*1.5);h.x+=h.vx*dt;h.vx*=Math.exp(-dt*2);h.yaw+=h.w*dt;h.w*=Math.exp(-dt*1.6);h.roll+=((h.rt||0)-h.roll)*Math.min(1,dt*3);if(c.g.visible&&Math.random()<dt*7)fx({x:c.g.position.x+Math.sin(c.g.rotation.y)*-1.7,y:c.g.position.y+1,z:c.g.position.z-Math.cos(c.g.rotation.y)*1.7,vx:0,vy:1.6,vz:0,life:2.2,s0:.6,s1:3.4,op:.45,col:SC(.1)})}
}
function addSkid(x,y,z,yaw,len){if(skLast&&Math.hypot(x-skLast.x,z-skLast.z)<.5)return;skLast={x,z};const m=new M4().compose(new V3(x,y+.012,z),new T.Quaternion().setFromAxisAngle(new V3(0,1,0),yaw),new V3(1,1,Math.max(.8,len)));skid.setMatrixAt(skN%400,m);skN++;skid.count=Math.min(400,skN);skid.instanceMatrix.needsUpdate=true}
// susidūrimas su automobiliu
function hitCar(c,x){const rel=B.v-c.dir*c.v,p=c.g.position,side=Math.sign(B.x-x)||1,P=bikes[G.drv],ip=new V3().copy(P.root.position).lerp(p,.5);ip.y=p.y+.8;
 const bus=B.bus;c.hit={t:0,v:c.dir*c.v+rel*(bus?.75:.3),x:0,vx:-side*(bus?5:1.8),yaw:0,w:-side*(bus?3.2:1.1)*Math.min(1.4,Math.abs(rel)/25),roll:0,rt:bus&&Math.abs(rel)>18?side*1.5:0};crumple(c.g,ip,1.9,.75);impact(ip.x,ip.y,ip.z,Math.abs(rel),Math.sin(at(B.s).h)*B.v,-Math.cos(at(B.s).h)*B.v);
 if(bus&&Math.abs(rel)<52){sfx('crash');B.v*=.62;dropPoles();B.wob=Math.min(1.3,(B.wob||0)+.5);crumple(P.body,P.body.localToWorld(new V3(side*-.5,1,-2.4)),1.7,.4);G.slow=.35;toast('Taranas!','ok');return}
 if(sideSwipe(c,x))return;if(Math.abs(rel)>30)explode(ip.x,ip.y-.3,ip.z);crash(side,Math.abs(rel))}
// susidūrimas su draugu
function wreckOpp(vx,vz,pow){wear(oppId(),.35,.25);if(bikes[oppId()].bus)dropPoles();opp.crash=3.2;opp.hits=0;startWreck(bikes[oppId()],vx,3+pow*.1,vz,pow);sfx('crash')}
function oppContact(dt){if(!opp||opp.sh||opp.crash>0||B.crash>0||B.inv>0||B.t<2.5)return;opp.cd=(opp.cd||0)-dt;const ob=bikes[oppId()].bus,ext=b=>b?[2.5,9.3,1.25]:[1.1,1.1,.42],a=ext(B.bus),o=ext(ob);
 if(B.s+a[0]<opp.s-o[1]||B.s-a[1]>opp.s+o[0]||Math.abs(B.x-opp.x)>a[2]+o[2]||opp.cd>0)return;
 const ov=opp.vv||0,rel=B.v-ov,side=Math.sign(B.x-opp.x)||1,h=at(B.s).h,fx_=Math.sin(h),fz=-Math.cos(h),rx=Math.cos(h),rz=Math.sin(h),lat=Math.abs(B.v*Math.sin(B.psi)),mp=at((B.s+opp.s)/2,(B.x+opp.x)/2,{});
 impact(mp.x,mp.y+.6,mp.z,8+Math.abs(rel),fx_*B.v,fz*B.v);opp.cd=.45;
 if(B.bus){wreckOpp(fx_*(B.v*1.05)-rx*side*5,fz*(B.v*1.05)-rz*side*5,20+Math.abs(rel));B.v*=.93;G.slow=.4;toast('Nušlavei!','ok');return}
 if(ob){wreckless();crash(side,18+Math.abs(rel));return}
 if(Math.abs(rel)>9||lat>4.2){wreckOpp(fx_*ov-rx*side*4,fz*ov-rz*side*4,12+Math.abs(rel));crash(side,14+Math.abs(rel));toast('Abu guli!','bad');return}
 opp.hits=(opp.hits||0)+1;sfx('clank');wear(G.drv,.1,0);wear(oppId(),.1,0);B.psi+=side*.08;B.x+=side*.18;B.wob=Math.min(1.4,(B.wob||0)+.38);opp.x-=side*.45;opp.push=-side*.9;B.v*=.97;if(navigator.vibrate)try{navigator.vibrate(50)}catch(e){}
 if(opp.hits>=2&&lat>.8||opp.hits>=3){wreckOpp(fx_*ov-rx*side*3.5,fz*ov-rz*side*3.5,14);toast(RIDERS[oppId()].n+' guli!','ok')}else toast('Bum!','ok')}
const wreckless=()=>{bikes[oppId()].root.updateMatrixWorld(true);crumple(bikes[oppId()].body,new V3().copy(bikes[G.drv].root.position).add(new V3(0,.9,0)),1.3,.25)};
// kritimo kamera
let cc={a:0,x:0,y:0,z:0};
function crashCam(dt){const w=wrecks.find(q=>q.bk===bikes[G.drv]);if(!w)return false;const r=w.it[w.it.length-1].g.position,b=w.it[0].g.position,tx=lerp(b.x,r.x,.6),ty=lerp(b.y,r.y,.6),tz=lerp(b.z,r.z,.6),D=w.bk.bus?15:5.2;if(w.t<.05||!w.cam){w.cam=1;cc.a=Math.atan2(cam.position.x-tx,cam.position.z-tz);Object.assign(cc,{x:tx,y:ty,z:tz})}cc.a+=dt*.55;const k=Math.min(1,dt*6);cc.x+=(tx-cc.x)*k;cc.y+=(ty-cc.y)*k;cc.z+=(tz-cc.z)*k;const px=cc.x+Math.sin(cc.a)*D,pz=cc.z+Math.cos(cc.a)*D;cam.position.set(px,Math.max(yAt(px,pz)+.7,cc.y+(w.bk.bus?4.5:1.6)),pz);cam.lookAt(cc.x,cc.y+.1,cc.z);const sh=Math.max(0,.5-w.t)*.25*calm;cam.position.x+=(Math.random()-.5)*sh;cam.position.y+=(Math.random()-.5)*sh;cam.fov=cam.aspect<.8?66:52;return true}
