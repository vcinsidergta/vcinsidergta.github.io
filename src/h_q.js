// ---------- v14: kokybė ----------
// --- 2. tolimi šešėliai: antras saulės šešėlių sluoksnis (artimas aštrus + tolimas platus) ---
T.ShaderChunk.lights_fragment_begin=T.ShaderChunk.lights_fragment_begin.replace('directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;',
 'directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n\t\t#if NUM_DIR_LIGHT_SHADOWS == 2\n\t\t{vec3 q0=vDirectionalShadowCoord[0].xyz/vDirectionalShadowCoord[0].w;float e0=min(min(q0.x,1.-q0.x),min(q0.y,1.-q0.y));float wN=smoothstep(.0,.07,e0);directLight.color*=(UNROLLED_LOOP_INDEX==0)?wN:(1.-wN);}\n\t\t#endif');
let SUNF=null,SUNFk=0;
function initFarSun(){SUNF=new T.DirectionalLight('#fff',0);SUNF.castShadow=true;const s=SUNF.shadow;s.mapSize.set(1536,1536);const c=s.camera;c.left=c.bottom=-170;c.right=c.top=170;c.near=1;c.far=420;c.updateProjectionMatrix();s.bias=-.0008;s.normalBias=.12;s.autoUpdate=false;s.needsUpdate=true;scene.add(SUNF,SUNF.target)}
function stepFarSun(){if(!SUNF||!sun)return;SUNF.color.copy(sun.color);SUNF.intensity=sun.intensity;SUNF.target.position.copy(sun.target.position);SUNF.position.copy(sun.target.position).addScaledVector(S.sd||new V3(0,1,0),200);SUNF.target.updateMatrixWorld();SUNF.visible=UL();if(!SUNF.visible)return;if(++SUNFk>=8){SUNFk=0;SUNF.shadow.needsUpdate=true}const q=1024;if(SUNF.shadow.mapSize.x!==q){SUNF.shadow.mapSize.set(q,q);if(SUNF.shadow.map){SUNF.shadow.map.dispose();SUNF.shadow.map=null}}}

// --- 1. tolimi 3D medžiai vietoje plokščių paveikslėlių ---
function mergeGroups(gs){const out=new T.BufferGeometry(),P=[],N=[],U=[],C=[];let st=0;gs.forEach((g,i)=>{const a=g.attributes,n=a.position.count;P.push(...a.position.array);N.push(...a.normal.array);U.push(...a.uv.array);C.push(...a.color.array);out.addGroup(st,n,i);st+=n});out.setAttribute('position',new T.Float32BufferAttribute(P,3));out.setAttribute('normal',new T.Float32BufferAttribute(N,3));out.setAttribute('uv',new T.Float32BufferAttribute(U,2));out.setAttribute('color',new T.Float32BufferAttribute(C,3));return out}
function farTree(k,d){const R=rng(k.length*97+13),tb=new Bld(),cb=new Bld();
 const lump=(cx,cy,cz,rx,ry,rz,n,tint)=>{n=Math.min(n,2);const core=new T.IcosahedronGeometry(1,0);core.scale(rx*.6,ry*.6,rz*.6);core.translate(cx,cy,cz);const cu=core.attributes.uv;for(let v=0;v<cu.count;v++)cu.setXY(v,.5,.5);cb.add(core,new T.Color(tint).multiplyScalar(.72));
  for(let i=0;i<n;i++){const g=new T.IcosahedronGeometry(1,1),p=g.attributes.position;for(let v=0;v<p.count;v++){const x=p.getX(v),y=p.getY(v),z=p.getZ(v),f=1+(vn(x*3+i*7,z*3+y*2)-.5)*.35;p.setXYZ(v,x*f,y*f,z*f)}g.computeVertexNormals();g.scale(rx*(.72+R()*.15),ry*(.72+R()*.15),rz*(.72+R()*.15));g.translate(cx+(R()-.5)*rx*.5,cy+(R()-.5)*ry*.4,cz+(R()-.5)*rz*.5);const uv=g.attributes.uv;for(let v=0;v<uv.count;v++)uv.setXY(v,uv.getX(v)*5,uv.getY(v)*3.5);cb.add(g,new T.Color(tint).multiplyScalar(.85+R()*.3))}};
 if(k=='pine'){tb.cyl(TX.ph&&TX.ph.c_bark?'#e4d8cc':'#8f6a4a',.13,.26,14,0,7,0,0,0,0,5);lump(0,13.9,0,3,3.4,3,5,'#d9e2c8')}
 if(k=='birch'){tb.cyl('#efede6',.06,.2,12,0,6,0,0,0,0,5);lump(0,8.6,0,2.3,4.2,2.3,6,'#e7efcf')}
 if(k=='spruce'){tb.cyl(TX.ph&&TX.ph.c_bark?'#d2c6ba':'#7a6452',.06,.26,14,0,7,0,0,0,0,5);for(let j=0;j<3;j++){const y=2+j*4.2,r=lerp(3.2,1.1,j/2),g=new T.ConeGeometry(r,5.2,8,1,true);g.translate(0,y+1.6,0);const uv=g.attributes.uv;for(let v=0;v<uv.count;v++)uv.setXY(v,uv.getX(v)*5,uv.getY(v)*2);cb.add(g,'#d4dcc6')}}
 if(k=='lime'){tb.cyl(TX.ph&&TX.ph.c_bark?'#d6cec4':'#6f6154',.14,.23,4.8,0,2.4,0,0,0,0,5);lump(0,6.3,0,2.7,2.9,2.7,6,'#dfe7cb')}
 if(k=='bush'){lump(0,1,0,1.5,.9,1.5,4,'#d9e2c8')}
 const g=mergeGroups([tb.geo(),cb.geo()]);const lm=new T.MeshStandardMaterial({map:d.map,vertexColors:true,alphaTest:.18,side:T.DoubleSide,roughness:.95,envMapIntensity:.4});lm.alphaToCoverage=true;
 const bm=new T.MeshStandardMaterial({map:d.bark,vertexColors:true,roughness:.95});return{ig:g,im:[bm,lm]}}

// --- 3. motociklų medžiagos: šlifuotas metalas, dažų blizgučiai ---
function hmToNormal(c,str){const w=c.width,h=c.height,src=c.getContext('2d').getImageData(0,0,w,h).data,o=document.createElement('canvas');o.width=w;o.height=h;const g=o.getContext('2d'),id=g.createImageData(w,h),d=id.data;const H=(x,y)=>src[(((y+h)%h)*w+((x+w)%w))*4]/255;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const dx=(H(x+1,y)-H(x-1,y))*str,dy=(H(x,y+1)-H(x,y-1))*str,l=Math.hypot(dx,dy,1),i=(y*w+x)*4;d[i]=(-dx/l*.5+.5)*255;d[i+1]=(-dy/l*.5+.5)*255;d[i+2]=(1/l*.5+.5)*255;d[i+3]=255}g.putImageData(id,0,0);const t=new T.CanvasTexture(o);t.wrapS=t.wrapT=T.RepeatWrapping;return t}
function upMaterials(){
 const br=document.createElement('canvas');br.width=br.height=256;{const g=br.getContext('2d');g.fillStyle='#808080';g.fillRect(0,0,256,256);for(let i=0;i<900;i++){const y=Math.random()*256,v=110+Math.random()*40|0;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(0,y,256,.6+Math.random()*1.2)}}
 const bn=hmToNormal(br,2.2);bn.repeat.set(6,6);M.metal.normalMap=bn;M.metal.normalScale=new T.Vector2(.25,.25);M.metal.roughness=.24;M.metal.needsUpdate=true;
 const fl=document.createElement('canvas');fl.width=fl.height=256;{const g=fl.getContext('2d');const id=g.createImageData(256,256);for(let i=0;i<id.data.length;i+=4){const v=Math.random()<.08?255*Math.random():128;id.data[i]=id.data[i+1]=id.data[i+2]=v;id.data[i+3]=255}g.putImageData(id,0,0)}
 const fn=hmToNormal(fl,3);fn.repeat.set(14,14);M.paint.normalMap=fn;M.paint.normalScale=new T.Vector2(.05,.05);M.paint.needsUpdate=true;
 // audinys: siūlės ir raukšlės
 const wr=document.createElement('canvas');wr.width=wr.height=256;{const g=wr.getContext('2d');g.fillStyle='#808080';g.fillRect(0,0,256,256);for(let i=0;i<70;i++){const x=Math.random()*256,y=Math.random()*256,l=20+Math.random()*60,a=Math.random()*Math.PI;const gr=g.createLinearGradient(x,y-6,x,y+6);g.save();g.translate(x,y);g.rotate(a);g.fillStyle=`rgba(${Math.random()<.5?60:200},${Math.random()<.5?60:200},${Math.random()<.5?60:200},.18)`;g.beginPath();g.ellipse(0,0,l,3+Math.random()*4,0,0,TAU);g.fill();g.restore()}for(let y=0;y<256;y+=3){g.fillStyle='rgba(0,0,0,.08)';g.fillRect(0,y,256,1)}for(let x=0;x<256;x+=3){g.fillStyle='rgba(255,255,255,.06)';g.fillRect(x,0,1,256)}}
 const wn=hmToNormal(wr,2.6);wn.repeat.set(3,3);M.cloth.normalMap=wn;M.cloth.normalScale=new T.Vector2(.55,.55);M.cloth.needsUpdate=true;
 // šalmo stiklas su vaivorykštiniu atspindžiu, automobilių stiklai pusiau permatomi
 const v=new T.MeshPhysicalMaterial({color:'#0a0d12',roughness:.05,metalness:.55,envMapIntensity:2.2,iridescence:.85,iridescenceIOR:1.6,iridescenceThicknessRange:[200,700],clearcoat:1,clearcoatRoughness:.03});for(const k in bikes)bikes[k].root.traverse(o=>{if(o.material===M.visor)o.material=v});M.visor=v;
 M.carGlass.transparent=true;M.carGlass.opacity=.78;M.carGlass.needsUpdate=true}

// --- 5. automobiliai: salonas ir vairuotojas, sunkvežimiai, autobusai ---
function carExtras(g,kind){if(g.userData.ex)return;g.userData.ex=1;const b=new Bld(),van=kind=='van';
 b.box('#1b1c1e',1.36,.5,1.9,0,.95,van?-.4:.15);for(const z of[-.25,.55])for(const s of[-1,1])b.box('#26282b',.5,.55,.12,s*.36,1.12,z+(van?-.6:0));
 b.ball('#2a2b2d',.36,1.42,van?-1.0:-.3,.11);b.box('#3a4a66',.36,.34,.22,.36,1.18,van?-.95:-.25);b.cyl('#111',.17,.17,.04,.36,1.15,van?-1.35:-.68,1.2,0,0,14);
 b.box('#1a1a1a',.9,.24,.04,0,.56,van?-2.48:-2.3);for(let i=0;i<4;i++)b.box('#3c3f42',.86,.02,.045,0,.47+i*.06,van?-2.49:-2.31);
 for(const s of[-1,1])b.box('#d9d4c4',.18,.08,.04,s*.55,.42,van?-2.5:-2.3);
 const m=b.mesh(M.matte);m.castShadow=false;g.add(m);
 const pl=new T.Mesh(new T.PlaneGeometry(.5,.11),PLATEM||(PLATEM=new T.MeshStandardMaterial({map:ctex(cnv(256,56,(x,w,h)=>{x.fillStyle='#f2f2ee';x.fillRect(0,0,w,h);x.fillStyle='#1d4fa3';x.fillRect(0,0,30,h);x.fillStyle='#fdb913';x.font='700 16px Arial';x.fillText('LT',5,40);x.fillStyle='#111';x.font='800 40px Arial';x.fillText('JRG 404',40,44)}),true,false),roughness:.5})));pl.position.set(0,.5,van?-2.515:-2.31);pl.rotation.y=Math.PI;g.add(pl);const p2=pl.clone();p2.position.set(0,.6,van?2.51:2.30);p2.rotation.y=0;g.add(p2)}
let PLATEM=null;
function makeTruck(col){const P=new Bld(),D=new Bld(),G2=new Bld();
 P.box(col,2.4,2.3,2.1,0,1.95,-3.4);P.box(col,2.42,.5,2.12,0,.95,-3.4);G2.box('#fff',2.1,.95,.03,0,2.4,-4.46);for(const s of[-1,1]){G2.box('#fff',.03,.8,1.0,s*1.21,2.4,-3.7);P.box('#2a2c2f',.06,.4,.22,s*1.32,2.4,-4.2);P.box(col,.05,.9,.05,s*1.3,2.1,-4.15)}
 D.box('#d9dcde',2.5,2.9,6.2,0,2.35,.95);for(let i=0;i<9;i++)D.box('#c4c8cb',2.52,2.8,.05,0,2.35,-2.0+i*.74);D.box('#1d4fa3',2.53,.5,5,0,2.9,1);D.box('#202224',2.2,.28,8.6,0,.72,-.6);D.box('#1a1a1a',2.0,.4,.15,0,.9,-4.55);D.box('#c9cdd0',1.2,.5,.05,0,1.2,-4.5);
 for(const z of[-3.3,1.2,2.6])for(const s of[-1,1]){D.cyl('#0a0a0a',.52,.52,.36,s*1.05,.52,z,0,0,Math.PI/2,26);D.cyl('#9aa0a4',.3,.3,.37,s*1.05,.52,z,0,0,Math.PI/2,18)}
 const g=new T.Group();[[P,M.paint],[G2,M.carGlass],[D,M.matte]].forEach(([b,m])=>{const q=new T.Mesh(b.geo(),m);q.castShadow=true;g.add(q)});
 for(const s of[-1,1]){const a=new T.Mesh(new T.BoxGeometry(.3,.15,.05),M.white);a.position.set(s*.85,1.05,-4.58);const r=new T.Mesh(new T.BoxGeometry(.25,.15,.05),M.red);r.position.set(s*1.05,.95,4.07);g.add(a,r)}
 const sh=new T.Mesh(new T.PlaneGeometry(2.9,9.4),M.shadow);sh.rotation.x=-Math.PI/2;sh.position.y=.03;sh.position.z=-.5;g.add(sh);return g}
function makeBus(col){const P=new Bld(),D=new Bld(),G2=new Bld();
 P.box(col,2.5,2.6,11.6,0,1.75,0);P.box('#f2f2ee',2.52,.7,11.62,0,2.85,0);G2.box('#fff',2.3,1.2,.03,0,2.0,-5.81);for(const s of[-1,1]){for(let i=0;i<6;i++)G2.box('#fff',.03,.95,1.5,s*1.26,2.15,-4.4+i*1.75);P.box('#2a2c2f',.06,.4,.22,s*1.36,2.5,-5.6)}
 P.box('#222',2.0,.25,.03,0,2.9,-5.82);D.box('#151515',2.4,.32,11.2,0,.55,0);for(const z of[-3.8,3.6])for(const s of[-1,1]){D.cyl('#0a0a0a',.52,.52,.32,s*1.1,.52,z,0,0,Math.PI/2,26);D.cyl('#aeb3b7',.3,.3,.33,s*1.1,.52,z,0,0,Math.PI/2,18)}
 const g=new T.Group();[[P,M.paint],[G2,M.carGlass],[D,M.matte]].forEach(([b,m])=>{const q=new T.Mesh(b.geo(),m);q.castShadow=true;g.add(q)});
 const sg=new T.Mesh(new T.PlaneGeometry(1.6,.22),new T.MeshBasicMaterial({map:ctex(cnv(256,36,(x,w,h)=>{x.fillStyle='#111';x.fillRect(0,0,w,h);x.fillStyle='#ffb21a';x.font='700 26px Arial';x.fillText('12  MOLĖTAI',8,28)}),true,false)}));sg.position.set(0,2.9,-5.84);sg.rotation.y=Math.PI;g.add(sg);
 for(const s of[-1,1]){const a=new T.Mesh(new T.BoxGeometry(.3,.15,.05),M.white);a.position.set(s*.9,.95,-5.82);const r=new T.Mesh(new T.BoxGeometry(.25,.2,.05),M.red);r.position.set(s*1.05,.95,5.82);g.add(a,r)}
 const sh=new T.Mesh(new T.PlaneGeometry(2.9,12.4),M.shadow);sh.rotation.x=-Math.PI/2;sh.position.y=.03;g.add(sh);return g}
function bigTraffic(){if(S.city)return;const CR=rng(S.seed*31+9);const add=(kind,dir,s0,v)=>{const c={dir,s0,s:s0,v,kind,g:kind=='bus'?makeBus(['#d8302a','#1f63c4','#e8b400'][CR()*3|0]):makeTruck(['#e8e8e4','#1f63c4','#b8352a','#2f6b3a'][CR()*4|0])};world.cars.push(c);world.g.add(c.g)};
 const n=Math.max(1,Math.round(S.len/1400));for(let i=0;i<n;i++){add(CR()<.6?'truck':'bus',-1,S.finish*(.2+i*.6/n)+CR()*120,13);if(!S.forest)add(CR()<.7?'truck':'bus',1,S.finish*(.45+i*.4/n)+CR()*90,12)}
 for(const c of world.cars)if(c.kind=='sedan'||c.kind=='van')carExtras(c.g,c.kind)}

// --- 6. kelio detalės: lopai, sutrūkinėjimai, šulinių dangčiai, autobusų stotelės ---
let DECTX=null;
function roadDecals(){if(S.city&&!S.len)return;const R=rng(S.seed*41+3);
 DECTX=DECTX||ctex(cnv(512,512,(g,w,h)=>{g.clearRect(0,0,w,h);const q=w/2;
  g.fillStyle='rgba(18,18,20,.75)';g.fillRect(14,20,q-28,q-40);g.strokeStyle='rgba(8,8,8,.9)';g.lineWidth=5;g.strokeRect(14,20,q-28,q-40);for(let i=0;i<60;i++){g.fillStyle=`rgba(${60+Math.random()*40|0},${60+Math.random()*40|0},${60+Math.random()*40|0},.4)`;g.fillRect(14+Math.random()*(q-28),20+Math.random()*(q-40),2,2)}
  g.strokeStyle='rgba(10,10,12,.85)';g.lineCap='round';for(let k=0;k<4;k++){g.lineWidth=6+Math.random()*4;g.beginPath();let x=q+20+Math.random()*30,y=10;g.moveTo(x,y);while(y<q-10){x+=(Math.random()-.5)*40;y+=15+Math.random()*20;x=Math.max(q+10,Math.min(w-10,x));g.lineTo(x,y)}g.stroke()}
  g.fillStyle='rgba(40,40,42,1)';g.beginPath();g.arc(q/2,q+q/2,q*.38,0,TAU);g.fill();g.strokeStyle='#555';g.lineWidth=4;for(let r=.1;r<.38;r+=.07){g.beginPath();g.arc(q/2,q+q/2,q*r,0,TAU);g.stroke()}g.strokeStyle='#1a1a1a';g.lineWidth=8;g.beginPath();g.arc(q/2,q+q/2,q*.38,0,TAU);g.stroke();
  g.fillStyle='rgba(30,30,32,.55)';for(let i=0;i<14;i++){g.beginPath();g.ellipse(q+Math.random()*q,q+Math.random()*q,10+Math.random()*30,6+Math.random()*16,Math.random()*3,0,TAU);g.fill()}}),true,false);
 const list=[];for(let s=30;s<S.finish-10;s+=14+R()*30){if(isGrav(s))continue;const t=R(),x=(R()-.5)*5.6;const ty=t<.45?0:t<.8?1:t<.9?2:3;if(ty==2&&!(world.vf&&world.vf.vil.some(v=>Math.abs(v.s-s)<120)))continue;list.push({s,x:ty==2?(R()<.5?-1:1)*1.9:x,ty,w:ty==0?1.2+R()*2.4:ty==2?.75:1.4+R()*1.8,l:ty==0?1.4+R()*3.5:ty==2?.75:2+R()*4,a:ty==0?R()*.3:R()*6})}
 const m=new T.MeshStandardMaterial({map:DECTX,transparent:true,depthWrite:false,roughness:.85,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
 const g=new T.PlaneGeometry(1,1);g.rotateX(-Math.PI/2);const uvs=[[0,.5],[.5,.5],[0,0],[.5,0]];const ims=[0,1,2,3].map(ty=>{const n=list.filter(q=>q.ty==ty).length;if(!n)return null;const gg=g.clone(),uv=gg.attributes.uv,[u0,v0]=uvs[ty];for(let i=0;i<uv.count;i++)uv.setXY(i,u0+uv.getX(i)*.5,v0+uv.getY(i)*.5);const im=new T.InstancedMesh(gg,m,n);im.receiveShadow=true;im.frustumCulled=false;im.renderOrder=1;world.g.add(im);im.userData.i=0;return im});
 for(const q of list){const im=ims[q.ty];const p=at(q.s,q.x);im.setMatrixAt(im.userData.i++,new M4().compose(new V3(p.x,p.y+.012,p.z),new T.Quaternion().setFromEuler(new T.Euler(0,-p.h+q.a,0)),new V3(q.w,1,q.l)))}
 // autobusų stotelės prie kaimų
 if(world.vf&&world.vf.vil.length){const b=new Bld();b.box('#5d6166',.08,2.4,.08,-1.4,1.2,0);b.box('#5d6166',.08,2.4,.08,1.4,1.2,0);b.box('#5d6166',.08,2.4,.08,-1.4,1.2,1.2);b.box('#5d6166',.08,2.4,.08,1.4,1.2,1.2);b.box('#3a6fb0',3.0,.1,1.5,0,2.45,.6);b.box('#b9d4e0',2.8,1.8,.03,0,1.4,1.2);b.box('#8a6a46',2.4,.08,.4,0,.5,.95);b.cyl('#5d6166',.04,.04,2.6,1.9,1.3,0,0,0,0,6);b.box('#f2f2ee',.5,.5,.04,1.9,2.4,0);b.box('#2a7a3a',.4,.12,.045,1.9,2.55,0);
  const geo=b.geo(),ms=[];for(const v of world.vf.vil){const s=v.s+20,x=v.sd*5.2,p=at(s,x);if(inWater(s,x,2))continue;ms.push(new M4().compose(new V3(p.x,ground(s,x,p.x,p.z),p.z),new T.Quaternion().setFromEuler(new T.Euler(0,-p.h+(v.sd>0?Math.PI/2:-Math.PI/2),0)),new V3(1,1,1)))}if(ms.length){const im=new T.InstancedMesh(geo,M.matte,ms.length);ms.forEach((m,i)=>im.setMatrixAt(i,m));im.castShadow=true;world.g.add(im)}}}

// --- 7. kaimas: tvartai, šuliniai, medinės tvoros ---
function countryside(){if(S.city||!world.vf)return;const R=rng(S.seed*53+5),barns=[],wells=[],posts=[],rails=[];
 for(const v of world.vf.vil){const s=v.s+(R()-.5)*60,x=v.sd*(60+R()*50),p=at(s,x);if(inWater(s,x,6)||tooNear(p.x,p.z,s,x))continue;const y=ground(s,x,p.x,p.z)-.8,ry=-p.h+(R()-.5)*.4;barns.push(new M4().compose(new V3(p.x,y,p.z),new T.Quaternion().setFromEuler(new T.Euler(0,ry,0)),new V3(1,1,1)));
  const ws=s+12,wx=x-v.sd*8,wp=at(ws,wx);if(!inWater(ws,wx,2))wells.push(new M4().compose(new V3(wp.x,ground(ws,wx,wp.x,wp.z),wp.z),new T.Quaternion().setFromEuler(new T.Euler(0,ry,0)),new V3(1,1,1)));
  const sd=v.sd;for(let ss=v.s-70;ss<v.s+70;ss+=2.4){const x2=sd*(8.6+vn(ss*.02,3)*.6),q=at(ss,x2);if(inWater(ss,x2,1))continue;const y2=ground(ss,x2,q.x,q.z);posts.push(new M4().compose(new V3(q.x,y2,q.z),new T.Quaternion().setFromEuler(new T.Euler(0,-q.h,0)),new V3(1,1,1)));rails.push(new M4().compose(new V3(q.x,y2,q.z),new T.Quaternion().setFromEuler(new T.Euler(0,-q.h,0)),new V3(1,1,1)))}}
 const bb=new Bld();bb.box('#8a2f22',9,4.2,16,0,2.1,0);for(let i=0;i<14;i++)bb.box('#6f2419',.06,4.1,16.02,-4.5+i*.7,2.1,0);bb.box('#f2ece0',2.6,3,.06,0,1.5,-8.02);bb.box('#f2ece0',.12,3,.1,0,1.5,-8.05);gableRoof(bb,'#4a4d52',9,16,4.2,2.8,.5);
 const wb=new Bld();wb.cyl('#7a7f84',.55,.6,.8,0,.4,0,0,0,0,14);wb.box('#5a3a22',.08,1.6,.08,-.5,1.2,0);wb.box('#5a3a22',.08,1.6,.08,.5,1.2,0);wb.cyl('#5a3a22',.06,.06,1.1,0,1.75,0,0,0,Math.PI/2,6);gableRoof(wb,'#6b4a2c',1.1,1.0,1.95,.45,.12);
 const pb=new Bld();pb.box('#7a5a3a',.1,1.1,.1,0,.55,0);const rb=new Bld();rb.box('#8a6a46',.04,.1,2.45,0,.85,1.2);rb.box('#8a6a46',.04,.1,2.45,0,.45,1.2);
 const mk=(b,l,cast)=>{if(!l.length)return;const im=new T.InstancedMesh(b.geo(),M.matte,l.length);l.forEach((m,i)=>im.setMatrixAt(i,m));im.castShadow=cast;im.receiveShadow=true;world.g.add(im)};mk(bb,barns,true);mk(wb,wells,true);mk(pb,posts,false);mk(rb,rails,false)}

// --- 8. kamera ---
G.camMode=0;
function cycleCam(){G.camMode=(G.camMode+1)%4;G.cockpit=G.camMode==1;toast(['Kamera: už motociklo','Kamera: iš šalmo','Kamera: prie rato','Kamera: TV'][G.camMode])}
const _qcv=new V3(),_qct=new V3();
function camExtra(dt){if(G.state!='ride'&&G.state!='count')return;const P=bikes[G.drv];if(!P||B.crash>0)return;
 if(G.camMode==2){P.root.updateMatrixWorld(true);_qcv.set(-.78,.38,2.7).applyMatrix4(P.root.matrixWorld);_qct.set(-.1,.55,-14).applyMatrix4(P.root.matrixWorld);cam.position.copy(_qcv);cam.lookAt(_qct);cam.fov=64+clamp(B.v/50,0,1)*14}
 else if(G.camMode==3){P.root.updateMatrixWorld(true);_qcv.set(0,4.4,10.5).applyMatrix4(P.root.matrixWorld);_qct.set(0,1.2,-8).applyMatrix4(P.root.matrixWorld);cam.position.lerp(_qcv,G.camK?Math.min(1,dt*3):1);G.camK=1;cam.lookAt(_qct);cam.fov=48}
 else{G.camK=0;const U=P.sus;if(U&&G.camMode==0){const k=(U.vf||0)*.006+(isGrav(B.s)?Math.sin(TIME.value*41)*.006*clamp(B.v/20,0,1):0);cam.position.y+=k;cam.rotateZ(k*.6)}}}

// --- 10. meniu: apšviesta sukama platforma ir HUD prietaisai ---
let STUDIO=null;
function initStudio(){const g=new T.Group();const pm=new T.MeshPhysicalMaterial({color:'#1a1c20',roughness:.25,metalness:.6,clearcoat:1,clearcoatRoughness:.1});const d=new T.Mesh(new T.CylinderGeometry(2.6,2.75,.16,64),pm);d.position.y=.06;d.receiveShadow=true;g.add(d);const ring=new T.Mesh(new T.TorusGeometry(2.66,.025,8,96),new T.MeshBasicMaterial({color:'#ffb43a'}));ring.rotation.x=Math.PI/2;ring.position.y=.15;g.add(ring);
 const sp=[];
 const sn=new T.Mesh(new T.PlaneGeometry(3.6,.9),new T.MeshBasicMaterial({map:ctex(cnv(512,128,(x,w,h)=>{x.clearRect(0,0,w,h);x.font='800 84px "Barlow Condensed",Arial';x.textAlign='center';x.shadowColor='#ffb43a';x.shadowBlur=24;x.fillStyle='#ffd27a';x.fillText('JURGEN MOTO',w/2,96)}),true,false),transparent:true,color:new T.Color(2.2,2.2,2.2)}));sn.position.set(0,3.1,-3.2);g.add(sn);
 g.visible=false;scene.add(g);STUDIO={g,sp,rot:0}}
const _sl=new V3();function stepStudio(dt){if(!STUDIO)return;const on=G.state=='menu';STUDIO.g.visible=on;if(!on)return;const c=at(10,.3);STUDIO.g.position.set(c.x,c.y,c.z);STUDIO.g.rotation.y=-c.h;STUDIO.g.updateMatrixWorld(true);const I=G.L&&G.L.stars?1.6:1;[[NL.car[0],[3.5,4.2,-2.6],70],[NL.car[1],[-3.6,3.2,2.4],45]].forEach(([l,p,k])=>{if(!l)return;l.position.copy(_sl.set(...p).applyMatrix4(STUDIO.g.matrixWorld));l.target.position.set(c.x,c.y+.8,c.z);l.target.updateMatrixWorld();l.intensity=k*I;l.angle=.5;l.distance=20});if(NL.lamp[0]){NL.lamp[0].position.copy(_sl.set(0,3,3.2).applyMatrix4(STUDIO.g.matrixWorld));NL.lamp[0].intensity=14*I;NL.lamp[0].color.set('#ffd9a8')}STUDIO.rot+=dt*.35;const P=bikes[G.drv];if(P){P.root.rotation.y=-c.h+STUDIO.rot;P.root.position.y=c.y+.14}}
function initGauge(){const el=$('#spd');if(!el||$('#gauge'))return;el.innerHTML='<svg id="gauge" viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="gb"/><path id="gRpm" class="gr" d=""/><path id="gSpd" class="gs" d=""/><g id="gTk"></g><text x="60" y="58" id="hV" class="gv">0</text><text x="60" y="74" class="gu">km/h</text><text x="60" y="96" id="gGear" class="gg">1</text></svg>';
 const tk=$('#gTk');let h='';for(let i=0;i<=10;i++){const a=(-225+i*27)*Math.PI/180,r1=44,r2=i%2?40:37;h+=`<line x1="${60+Math.cos(a)*r1}" y1="${60+Math.sin(a)*r1}" x2="${60+Math.cos(a)*r2}" y2="${60+Math.sin(a)*r2}"/>`}tk.innerHTML=h}
function qarc(r,f){const a0=-225*Math.PI/180,a1=a0+f*270*Math.PI/180;const x0=60+Math.cos(a0)*r,y0=60+Math.sin(a0)*r,x1=60+Math.cos(a1)*r,y1=60+Math.sin(a1)*r;return f<=.001?'':`M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 ${f>2/3?1:0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`}
const GG={t:0};
function stepGauge(dt){GG.t-=dt;if(GG.t>0||!$('#gSpd')||!B)return;GG.t=1/30;const v=(B.v||0),kmh=v*3.6,P=bikes[G.drv];const gear=B.gear||(P&&P._gear)||1;const rpm=clamp(B.rpm||.12,.12,1);
 $('#gSpd').setAttribute('d',qarc(48,clamp(kmh/200,0,1)));$('#gRpm').setAttribute('d',qarc(54,rpm));$('#gRpm').classList.toggle('red',rpm>.88);$('#gGear').textContent=v<.5?'N':gear}

// --- žingsniai ---
function initQ(){initFarSun();upMaterials();initStudio();initGauge()}
function qStage(){bigTraffic();roadDecals();countryside();if(SUNF)SUNF.shadow.needsUpdate=true}
function stepQ(dt){stepFarSun();stepStudio(dt);stepGauge(dt)}
