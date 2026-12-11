// ---------- lygūs korpusai ----------
Bld.prototype.loft=function(col,secs,o={}){const{e=2.5,seg=26,sub=4,ax='z',x=0}=o,R=[],cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
 for(let i=0;i<secs.length-1;i++){const g=k=>secs[clamp(k,0,secs.length-1)];for(let q=0;q<sub;q++)R.push(secs[0].map((_,m)=>{const v=cr(g(i-1)[m],g(i)[m],g(i+1)[m],g(i+2)[m],q/sub);return m>1?Math.max(.002,v):v}))}R.push(secs[secs.length-1]);
 const p=[],u=[],ix=[],W=seg+1;R.forEach(([t,c,hw,hh],i)=>{for(let j=0;j<=seg;j++){const a=-Math.PI/2+j/seg*TAU,k=Math.cos(a),s=Math.sin(a),X=x+Math.sign(k)*Math.pow(Math.abs(k),2/e)*hw,Y=Math.sign(s)*Math.pow(Math.abs(s),2/e)*hh;ax=='z'?p.push(X,c+Y,t):p.push(X,t,c+Y);u.push(j/seg*4,i*.3)}});
 const up=(secs[secs.length-1][0]>secs[0][0])!==(ax=='y');
 for(let i=0;i<R.length-1;i++)for(let j=0;j<seg;j++){const A=i*W+j,B=A+1,C2=A+W,D=C2+1;up?ix.push(A,B,C2,B,D,C2):ix.push(A,C2,B,B,C2,D)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();
 const n=g.attributes.normal;for(let i=0;i<R.length;i++){const a=i*W,b=a+seg,v=new V3(n.getX(a)+n.getX(b),n.getY(a)+n.getY(b),n.getZ(a)+n.getZ(b)).normalize();n.setXYZ(a,v.x,v.y,v.z);n.setXYZ(b,v.x,v.y,v.z)}
 return this.add(g,col)};
const RIDERS={lukas:{n:'Lukas',suit:'#1c3f94',suit2:'#16213d',hel:'#16181b',hel2:'#c9ced2',skin:'#d9a887',plate:['LUK','900']},eimantas:{n:'Eimantas',suit:'#8d1f2b',suit2:'#2a1013',hel:'#eceeef',hel2:'#8d1f2b',skin:'#dcae8e',plate:['EIM','300']}};
const OTHER={lukas:'eimantas',eimantas:'lukas'};
function wheel(r,w,knob,rimCol,spokes){const g=new T.Group(),b=new Bld(),m=new Bld(),t=new T.TorusGeometry(r-w,w,18,56);t.rotateY(Math.PI/2);t.scale(.92,1,1);b.add(t,'#151515');
 if(knob)for(let i=0;i<knob;i++)for(const s of[-1,0,1]){const a=(i+(s?.5:0))/knob*TAU;b.addM(new T.BoxGeometry(w*.5,.016,r*.085),'#0e0e0e',new M4().makeRotationX(a).multiply(new M4().makeTranslation(s*w*.55,r-(s?.022:.004),0)).multiply(new M4().makeRotationZ(-s*.6)))}
 else for(const s of[-.3,.3]){const q=new T.TorusGeometry(r-.004,.006,4,56);q.rotateY(Math.PI/2);b.add(q,'#050505',s*w,0,0)}
 const rim=new T.TorusGeometry(r-w*1.8,.02,10,48);rim.rotateY(Math.PI/2);for(const s of[-1,1])m.add(rim,rimCol,s*w*.5,0,0);const rb=new T.CylinderGeometry(r-w*1.8,r-w*1.8,w*1.1,48,1,true);rb.rotateZ(Math.PI/2);m.add(rb,rimCol);const ri=rb.clone();ri.scale(1,.97,.97);ri.index.array.reverse();m.add(ri,rimCol);
 if(spokes)for(let i=0;i<24;i++){const a=i/24*TAU,a2=a+(i%2?.4:-.4),R=r-w*1.9;m.tube('#c8ccd0',[i%4<2?.05:-.05,Math.cos(a2)*.05,Math.sin(a2)*.05],[0,Math.cos(a)*R,Math.sin(a)*R],.0032,.0032,5)}
 else for(let i=0;i<5;i++)for(const q of[-.16,.16]){const a=i/5*TAU,R=r-w*1.8;m.tube(rimCol,[.02,Math.cos(a)*.04,Math.sin(a)*.04],[.02,Math.cos(a+q)*R,Math.sin(a+q)*R],.02,.013,8)}
 m.cyl('#3a3c40',.05,.05,.13,0,0,0,0,0,Math.PI/2,20);for(const s of[-1,1]){const d=new T.RingGeometry(.07,spokes?.145:.11,40);d.rotateY(s*Math.PI/2);m.add(d,'#85888b',s*.072,0,0);for(let i=0;i<12;i++){const a=i/12*TAU;m.cyl('#1c1c1c',.006,.006,.004,s*.074,Math.cos(a)*(.09+i%3*.013),Math.sin(a)*(.09+i%3*.013),0,0,Math.PI/2,6)}}
 g.add(b.mesh(M.matte),m.mesh(M.metal));return g}
// vairuotojas: treningas, sportbačiai, šalmas su pasikalbėjimo įranga
function makeRider(id,p){const R=RIDERS[id],rd=new T.Group(),up=new T.Group(),U=[0,p.u[0],p.u[1]];up.position.set(...U);const J=new Bld(),A=new Bld(),L=new Bld(),H=new Bld(),ap=a=>[a[0]-U[0],a[1]-U[1],a[2]-U[2]],k=p.tilt;
 const stripes=(B,a,b,ra,rb,s)=>{for(const q of[-.016,.016])B.tube('#f4f4f1',[a[0]+s*ra*.93,a[1],a[2]+q],[b[0]+s*rb*.93,b[1],b[2]+q],.008,.007,6)};
 J.loft(R.suit,[[-.12,.02,.15,.12],[-.04,.01,.185,.14],[.1,-.02*k,.18,.135],[.22,-.05*k,.195,.138],[.34,-.09*k,.215,.13],[.43,-.12*k,.2,.11],[.49,-.14*k,.13,.085],[.53,-.155*k,.075,.07]],{ax:'y'});
 J.loft(R.suit2,[[-.1,.02,.17,.135],[-.07,.015,.19,.148],[-.04,.01,.188,.143]],{ax:'y'});J.loft(R.suit2,[[.48,-.14*k,.1,.085],[.53,-.155*k,.09,.083],[.56,-.16*k,.082,.076]],{ax:'y'});
 for(const s of[-1,1])J.ball(R.suit,s*.19,.42,-.12*k,.095,1,.95,1);
 for(const s of[-1,1]){const sh=[s*.21,U[1]+.42,U[2]-.12*k],el=[s*p.el[0],p.el[1],p.el[2]],ha=[s*p.ha[0],p.ha[1],p.ha[2]];A.limb(R.suit,ap(sh),ap(el),.09,.068);A.limb(R.suit,ap(el),ap(ha),.07,.05);stripes(A,ap(sh),ap(el),.09,.07,s);stripes(A,ap(el),ap(ha),.07,.05,s);A.ball(R.suit2,...ap([ha[0],ha[1]-.002,ha[2]+.005]),.052);A.ball('#121214',...ap([ha[0],ha[1]-.01,ha[2]-.045]),.05,1,.8,1.15);for(let f=0;f<4;f++)A.limb('#121214',ap([ha[0]-.033+f*.022,ha[1]+.012,ha[2]-.07]),ap([ha[0]-.033+f*.022,ha[1]-.03,ha[2]-.085]),.013,.012);
  const hp=[s*p.hip[0],p.hip[1],p.hip[2]],kn=[s*p.kn[0],p.kn[1],p.kn[2]],an=[s*p.an[0],p.an[1],p.an[2]];L.limb(R.suit,hp,kn,.125,.09);L.limb(R.suit,kn,an,.092,.068);stripes(L,hp,kn,.125,.092,s);stripes(L,kn,an,.094,.068,s);L.ball(R.suit2,...an,.07);L.limb('#f1f1ee',an,[an[0],an[1]-.06,an[2]-.01],.045,.04);
  const fy=an[1]-.1,fz=an[2];L.loft('#f3f3f0',[[fz+.1,fy+.015,.02,.03],[fz+.07,fy+.02,.044,.045],[fz-.02,fy+.015,.047,.045],[fz-.12,fy,.05,.034],[fz-.19,fy-.008,.03,.02]],{x:an[0]});L.box('#d7d7d2',.1,.022,.28,an[0],fy-.032,fz-.045);L.box(R.suit,.102,.03,.06,an[0],fy+.02,fz-.03)}
 up.add(J.mesh(M.cloth),A.mesh(M.cloth));
 const nm=new T.Mesh(new T.PlaneGeometry(.31,.1),new T.MeshStandardMaterial({map:textTex(R.n.toUpperCase(),512,164,{fg:'#fff',fs:140}),transparent:true,roughness:.8,emissive:'#fff',emissiveIntensity:.1,polygonOffset:true,polygonOffsetFactor:-3}));nm.position.set(0,.3,.145-.079*k);nm.rotation.x=-.3*k;up.add(nm);
 const hd=new T.Group();hd.position.set(0,.67,-.18*k);
 H.loft(R.hel,[[-.158,-.0,.02,.03],[-.14,-.005,.085,.1],[-.08,.005,.128,.145],[.0,.012,.137,.152],[.08,.015,.125,.138],[.13,.015,.085,.1],[.155,.012,.02,.03]],{e:2.15,seg:34,sub:5});
 H.loft(R.hel,[[-.215,-.095,.03,.018],[-.195,-.095,.075,.036],[-.13,-.095,.11,.045],[-.05,-.1,.122,.05],[.05,-.1,.118,.045],[.1,-.095,.07,.03]],{e:2.6});
 H.loft(R.hel2,[[-.02,.166,.03,.004],[.04,.163,.034,.006],[.1,.124,.03,.006],[.14,.07,.02,.005]]);
 if(p.peak)H.loft('#1c1e21',[[-.31,.118,.06,.006],[-.24,.142,.1,.009],[-.14,.152,.115,.012],[-.04,.162,.08,.01]]);
 for(const q of[-.05,.05])H.box('#0a0a0a',.035,.02,.02,q,-.098,-.205);
 const vs=new Bld();vs.loft('#ffffff',[[-.176,-.002,.04,.03],[-.166,-.002,.088,.058],[-.12,0,.122,.066],[-.06,.002,.139,.062],[-.02,.002,.14,.045]],{e:2.8});const vm=vs.mesh(M.visor);
 // pasikalbėjimo įranga (kairė šalmo pusė) + mikrofonas
 const I=new Bld();I.loft('#0c0d0f',[[-.075,-.045,.01,.02],[-.055,-.043,.018,.036],[0,-.038,.02,.04],[.05,-.036,.017,.034],[.07,-.035,.008,.018]],{x:-.153,e:3.2});I.cyl('#2d3034',.024,.024,.018,-.176,-.038,-.018,0,0,Math.PI/2,22);for(let i=0;i<10;i++){const a=i/10*TAU;I.box('#0a0a0a',.02,.006,.005,-.176,-.038+Math.cos(a)*.024,-.018+Math.sin(a)*.024)}I.tube('#101113',[-.155,-.01,.055],[-.162,.075,.082],.0065,.0045,8);I.tube('#101113',[-.15,-.07,-.04],[-.1,-.1,-.16],.005,.005,8);I.box('#3a3d41',.012,.04,.11,-.143,-.085,.0);
 const led=new T.Mesh(new T.SphereGeometry(.0075,10,8),new T.MeshBasicMaterial({color:new T.Color(.3,2.4,6)}));led.position.set(-.174,-.03,.042);const lg=new T.Mesh(new T.PlaneGeometry(.09,.09),new T.MeshBasicMaterial({map:TX.soft,color:'#3aa0ff',transparent:true,opacity:.7,blending:2,depthWrite:false}));lg.position.set(-.18,-.03,.05);lg.rotation.y=-.6;
 hd.add(H.mesh(M.paint),vm,I.mesh(M.matte),led,lg);up.add(hd);rd.add(L.mesh(M.cloth),up);return{rd,up,hd,led:lg}}
function bikeCommon(id,rd,wr,wf,fr,body,o){const R=RIDERS[id],root=new T.Group(),lean=new T.Group();root.add(lean);lean.add(body,rd.rd);
 const tl=new T.Mesh(new T.BoxGeometry(o.tw,.04,.02),M.red);tl.position.set(0,o.ty,o.tz);const tl2=new T.Mesh(new T.PlaneGeometry(.55,.4),new T.MeshBasicMaterial({map:TX.soft,color:'#ff2010',transparent:true,opacity:.2,blending:2,depthWrite:false}));tl2.position.set(0,o.ty,o.tz+.04);body.add(tl,tl2);
 for(const s of[-1,1]){const b=new T.Mesh(new T.SphereGeometry(.02,10,8),M.amber);b.position.set(s*o.bx,o.ty-.02,o.tz-.02);b.scale.set(1.6,.8,1);body.add(b)}
 const pl=new T.Mesh(new T.PlaneGeometry(.24,.175),new T.MeshStandardMaterial({map:textTex(R.plate,256,192,{bg:'#f3f3ef',fg:'#111',draw:(g,w,h)=>{g.fillStyle='#15439c';g.fillRect(0,0,22,h);g.strokeStyle='#111';g.lineWidth=8;g.strokeRect(4,4,w-8,h-8)}}),roughness:.6}));pl.position.set(0,o.py,o.pz);pl.rotation.x=-.2;body.add(pl);
 const dc=cnv(256,128,()=>{}),dash=ctex(dc,true,false),dm=new T.Mesh(new T.PlaneGeometry(.19,.095),new T.MeshBasicMaterial({map:dash}));dm.position.set(0,o.dy,o.dz);dm.rotation.x=-.85;body.add(dm,fr);
 const sh=new T.Mesh(new T.PlaneGeometry(1.1,2.5),M.shadow);sh.rotation.x=-Math.PI/2;sh.position.y=.025;root.add(sh);
 const beam=new T.Mesh(new T.PlaneGeometry(5,13),new T.MeshBasicMaterial({map:TX.soft,color:'#ffe9c0',transparent:true,opacity:0,blending:2,depthWrite:false}));beam.rotation.x=-Math.PI/2;beam.position.set(0,.05,-8);root.add(beam);
 let last=-1;const dashDraw=(v,gear)=>{if(v===last)return;last=v;const g=dc.getContext('2d');g.fillStyle='#0a0d10';g.fillRect(0,0,256,128);g.fillStyle='#fff';g.font='800 84px "Barlow Condensed",Arial';g.textAlign='right';g.textBaseline='middle';g.fillText(v,170,66);g.font='700 30px Arial';g.fillStyle='#5aa7ff';g.fillText(o.cvt?'D':gear,236,50);g.fillStyle='#c33';g.fillRect(0,116,256*Math.min(1,v/180),12);dash.needsUpdate=true};
 return{id,root,lean,body,wr,wf,fr,up:rd.up,hd:rd.hd,rd:rd.rd,J:rd.up,led:rd.led,beam,sh,tl2,dashDraw,rr:o.rr,rf:o.rf,eye:o.eye,ss:o.ss||.1}}
const LED=(g,w,h,x,y,z,rz=0)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,.02),M.white);m.position.set(x,y,z);m.rotation.z=rz;g.add(m)};
function makeBike(id){return id=='lukas'?makeAdv(id):makeScooter(id)}
function makeAdv(id){const body=new T.Group(),P=new Bld(),D=new Bld(),K=new Bld(),BK='#0d0e10',GR='#34383c';
 const wr=wheel(.335,.082,32,'#2b2d30',1),wf=wheel(.355,.062,36,'#2b2d30',1);wr.position.set(0,.335,.76);
 P.loft(BK,[[-.6,.9,.1,.08],[-.5,.95,.19,.15],[-.36,.98,.23,.17],[-.2,1.0,.215,.15],[-.05,.97,.17,.11],[.06,.92,.12,.06],[.1,.91,.06,.03]],{e:2.7});
 for(const s of[-1,1]){P.prof(GR,[[-.58,.98],[-.42,1.03],[-.26,.9],[-.36,.68],[-.46,.62],[-.54,.82]],.05,.02,s*.215);P.prof(BK,[[-.5,.82],[-.34,.8],[-.24,.64],[-.36,.56],[-.46,.62]],.04,.018,s*.235);P.prof('#8d949a',[[-.5,.99],[-.3,.95],[-.31,.935],[-.5,.972]],.055,.006,s*.218)}
 P.loft(BK,[[-1.0,.83,.025,.008],[-.92,.86,.06,.014],[-.78,.92,.095,.026],[-.62,.97,.12,.04],[-.5,.98,.12,.04]],{e:3});
 P.loft('#141517',[[.3,.92,.1,.04],[.5,.95,.13,.055],[.75,.985,.11,.045],[.92,.99,.07,.02],[.95,.99,.02,.008]],{e:3});
 D.loft('#191a1c',[[-.1,.98,.1,.03],[0,.95,.14,.05],[.15,.93,.17,.055],[.28,.95,.17,.055],[.34,1.0,.17,.05],[.55,1.02,.16,.05],[.68,1.02,.08,.025]],{e:3});
 D.loft('#222427',[[-.44,.56,.08,.12],[-.3,.56,.15,.2],[-.05,.56,.16,.22],[.2,.54,.15,.2],[.34,.5,.07,.12]],{e:4});D.loft('#4a4e52',[[-.5,.4,.1,.06],[-.36,.3,.13,.04],[0,.26,.13,.03],[.12,.27,.08,.02]],{e:4});
 D.prof('#17181a',[[.68,.72],[.95,.64],[1.06,.5],[1.04,.49],[.93,.6],[.66,.68]],.2,.02);
 D.tube('#222428',[.12,.44,.16],[.12,.335,.76],.045,.034);D.tube('#222428',[-.12,.44,.16],[-.12,.335,.76],.045,.034);
 for(const s of[-1,1]){D.tube('#111',[s*.16,.95,.3],[s*.16,.97,.95],.014);
  for(const[a,b]of[[[.2,.86,-.38],[.34,.66,-.32]],[[.34,.66,-.32],[.34,.48,-.1]],[[.34,.48,-.1],[.2,.36,.1]],[[.34,.66,-.32],[.2,.46,-.44]],[[.34,.5,-.14],[.2,.4,-.4]]])K.tube('#3a3d40',[s*a[0],a[1],a[2]],[s*b[0],b[1],b[2]],.015,.015,12);
  K.cyl('#77797c',.1,.1,.06,s*.2,.5,.0,0,0,Math.PI/2,28);K.cyl('#55585c',.07,.07,.08,s*.2,.5,.0,0,0,Math.PI/2,28);
  P.prof('#1b1d1f',[[.4,.6],[.46,.5],[.84,.5],[.9,.56],[.9,.86],[.4,.86]],.2,.02,s*.34);P.prof('#2a2d30',[[.385,.86],[.915,.86],[.915,.91],[.385,.91]],.215,.014,s*.34);
  for(const q of[-.088,.088]){K.box('#b9bec2',.02,.33,.018,s*.34+q,.69,.91)}for(const y of[.6,.68,.76])K.box('#73787d',.15,.01,.012,s*.34,y,.915);D.box('#d21f1f',.07,.035,.012,s*.34,.55,.905);
  for(const z of[.5,.8]){K.box('#b9bec2',.012,.36,.03,s*.445,.7,z)}D.box('#1a1a1a',.1,.025,.1,s*.24,.36,.12);K.box('#8d9195',.1,.01,.1,s*.24,.376,.12);
  D.loft('#101113',[[-.5,.64,.02,.03],[-.4,.64,.03,.09],[-.32,.63,.02,.08]],{x:s*.16,e:4});
  const fl=new T.Mesh(new T.CylinderGeometry(.04,.045,.05,20),M.matte0||=new T.MeshStandardMaterial({color:'#15161a',roughness:.5}));fl.rotation.x=Math.PI/2;fl.position.set(s*.3,.72,-.38);body.add(fl);const fc=new T.Mesh(new T.CircleGeometry(.034,20),M.white);fc.position.set(s*.3,.72,-.407);fc.rotation.y=Math.PI;body.add(fc)}
 for(let i=0;i<6;i++)K.box('#86898c',.25,.008,.16,0,.6+i*.032,-.22+i*.022,-.5);
 K.tube('#8a7b62',[.1,.56,-.34],[.12,.34,-.3],.024,.024,14);K.tube('#8a7b62',[.12,.34,-.3],[.13,.31,.2],.026,.026,14);K.tube('#8a7b62',[.13,.31,.2],[.15,.46,.4],.03,.04,14);
 K.tube('#3b3e42',[.15,.46,.4],[.2,.66,.98],.055,.062,22);K.tube('#c3c7ca',[.195,.64,.9],[.203,.672,1.0],.064,.056,22);D.cyl('#070707',.04,.04,.02,.2035,.677,1.0,Math.PI/2-.33,0,0,18);
 D.box('#151617',.3,.018,.26,0,1.06,.82);for(const s of[-.1,0,.1])K.box('#85888b',.02,.014,.3,s,1.075,.82);
 D.prof('#0f1011',[[.9,.98],[1.02,.94],[1.06,.72],[1.04,.72],[.98,.9],[.86,.93]],.14,.012);
 P.loft(BK,[[-.74,1.06,.07,.05],[-.68,1.07,.15,.09],[-.58,1.08,.17,.1],[-.46,1.06,.14,.07]],{e:3});
 body.add(P.mesh(M.paint),D.mesh(M.matte),K.mesh(M.metal),wr);
 for(const s of[-1,1]){LED(body,.1,.025,s*.085,1.085,-.725,s*.18);LED(body,.07,.03,s*.07,1.04,-.735)}
 const ws=new T.Mesh(new T.CylinderGeometry(.3,.24,.4,20,1,true,Math.PI-.75,1.5),M.glass);ws.position.set(0,1.34,-.42);ws.rotation.x=.42;body.add(ws);
 const fr=new T.Group();fr.position.set(0,1.02,-.46);const F=new Bld(),FD=new Bld(),fw=new V3(0,.355,-.82).sub(fr.position);wf.position.copy(fw);
 for(const s of[-1,1]){F.tube('#b98f35',[s*.1,.04,-.02],[s*.1,(fw.y-.04)*.55,-.02+fw.z*.5],.03,.03,18);FD.tube('#232528',[s*.1,fw.y*.45,fw.z*.42],[s*.1,fw.y,fw.z],.036,.034,16);F.box('#9a9da0',.03,.1,.06,s*.085,fw.y+.1,fw.z+.1);
  FD.tube('#151515',[s*.05,.08,.02],[s*.2,.17,.06],.015,.015,14);FD.tube('#151515',[s*.2,.17,.06],[s*.43,.16,.14],.013,.013,14);FD.tube('#0c0c0c',[s*.32,.163,.11],[s*.45,.157,.15],.02,.02,14);
  FD.loft('#15171a',[[-.06,.16,.02,.04],[-.02,.165,.025,.075],[.06,.165,.02,.065],[.12,.16,.012,.03]],{x:s*.44});LED(fr,.05,.012,s*.44,.18,-.055);
  FD.tube('#151515',[s*.3,.17,.1],[s*.38,.36,.06],.007,.007,8);FD.loft('#111',[[.03,.385,.06,.035],[.05,.385,.075,.045],[.065,.385,.07,.04]],{x:s*.4});const mi=new T.Mesh(new T.CircleGeometry(.04,20),M.visor);mi.scale.set(1.7,1,1);mi.position.set(s*.4,.385,.07);fr.add(mi);
  FD.tube('#0a0a0a',[s*.3,.16,.08],[s*.1,-.1,-.06],.006,.006,6)}
 FD.prof('#161719',[[-.6,-.36],[-.42,-.28],[-.2,-.28],[-.1,-.36],[-.2,-.31],[-.42,-.31]],.16,.02);FD.loft('#1c1d1f',[[-.1,.05,.1,.02],[-.02,.05,.14,.03],[.04,.05,.1,.02]],{e:4});fr.add(F.mesh(M.metal),FD.mesh(M.matte),wf);
 const r=makeRider(id,{u:[.98,.28],tilt:1,el:[.41,1.22,-.02],ha:[.41,1.19,-.3],hip:[.12,.97,.24],kn:[.27,.82,-.16],an:[.24,.5,.14],peak:1});
 return bikeCommon(id,r,wr,wf,fr,body,{tw:.17,ty:.96,tz:1.0,bx:.17,py:.8,pz:1.075,dy:1.2,dz:-.43,rr:.335,rf:.355,eye:[0,1.56,.1]})}
function makeScooter(id){const body=new T.Group(),P=new Bld(),D=new Bld(),K=new Bld(),G='#2f3337',G2='#1b1d20';
 const wr=wheel(.27,.068,0,'#1a1b1d',0),wf=wheel(.275,.062,0,'#1a1b1d',0);wr.position.set(0,.27,.66);
 P.loft(G,[[-.12,.5,.06,.1],[0,.56,.16,.19],[.2,.62,.225,.2],[.45,.67,.23,.17],[.68,.73,.17,.12],[.88,.79,.1,.07],[.97,.81,.03,.02]],{e:2.8});
 for(const s of[-1,1]){P.prof(G2,[[-.02,.52],[.3,.6],[.62,.68],[.6,.65],[.3,.55],[0,.46]],.03,.012,s*.215);P.prof('#7e8388',[[.1,.66],[.75,.78],[.75,.77],[.1,.645]],.02,.005,s*.222)}
 D.loft('#16171a',[[-.14,.76,.08,.03],[0,.8,.14,.05],[.2,.82,.18,.06],[.38,.85,.185,.065],[.48,.9,.17,.055],[.72,.92,.14,.045],[.82,.91,.06,.02]],{e:3});
 P.loft(G2,[[-.52,.3,.12,.05],[-.4,.28,.18,.05],[-.1,.27,.2,.055],[.1,.3,.17,.07]],{e:4});for(let i=0;i<6;i++)for(const s of[-1,1])D.box('#0c0c0c',.1,.012,.022,s*.12,.34,-.4+i*.065);
 P.loft(G,[[.3,-.5,.12,.06],[.45,-.52,.2,.06],[.65,-.54,.25,.07],[.82,-.53,.24,.08],[.95,-.5,.17,.075],[1.02,-.47,.1,.05]],{ax:'y',e:2.8});P.loft(G2,[[.4,-.585,.05,.03],[.6,-.615,.09,.035],[.8,-.61,.11,.035],[.9,-.58,.08,.02]],{ax:'y',e:3});
 D.loft('#131416',[[.34,-.44,.14,.03],[.6,-.45,.2,.03],[.88,-.44,.18,.03]],{ax:'y',e:4});
 D.loft('#222427',[[.3,.32,.1,.1],[.5,.32,.12,.12],[.72,.28,.08,.07]],{x:-.06,e:4});K.tube('#5b5f63',[.15,.3,.4],[.17,.36,.92],.07,.075,20);K.tube('#c3c7ca',[.155,.315,.5],[.168,.35,.84],.076,.08,20);D.cyl('#070707',.03,.03,.02,.172,.365,.925,Math.PI/2-.1,0,0,14);
 for(const s of[-1,1])K.tube('#9a9ea2',[s*.1,.4,.62],[s*.13,.68,.5],.028,.028,12);
 D.prof('#101113',[[.86,.74],[.98,.66],[1.0,.5],[.98,.5],[.95,.62],[.84,.68]],.16,.012);for(const s of[-1,1])K.tube('#8d9195',[s*.12,.88,.6],[s*.1,.9,.98],.012,.012,10);K.tube('#8d9195',[-.1,.9,.98],[.1,.9,.98],.012,.012,10);
 D.loft('#15171a',[[.72,1.08,.1,.06],[.8,1.09,.19,.14],[.95,1.09,.2,.145],[1.1,1.09,.14,.1],[1.14,1.08,.04,.03]],{e:3.2});K.box('#b9bec2',.1,.02,.01,0,1.03,1.115);D.box('#c01c1c',.26,.03,.01,0,1.075,1.13);
 body.add(P.mesh(M.paint),D.mesh(M.matte),K.mesh(M.metal),wr);
 for(const s of[-1,1])LED(body,.13,.028,s*.1,.84,-.615,s*.32);
 const ws=new T.Mesh(new T.CylinderGeometry(.34,.26,.46,24,1,true,Math.PI-.75,1.5),M.glass);ws.position.set(0,1.26,-.32);ws.rotation.x=.3;body.add(ws);
 const fr=new T.Group();fr.position.set(0,1.0,-.45);const F=new Bld(),FD=new Bld(),FP=new Bld(),fw=new V3(0,.275,-.72).sub(fr.position);wf.position.copy(fw);
 for(const s of[-1,1]){F.tube('#8d9195',[s*.09,-.45,-.16],[s*.09,fw.y,fw.z],.026,.024,14);FD.tube('#111',[s*.04,.06,.02],[s*.2,.1,.06],.014,.014,12);FD.tube('#0c0c0c',[s*.2,.1,.06],[s*.39,.09,.12],.019,.019,12);FD.tube('#111',[s*.22,.1,.05],[s*.36,.3,.02],.007,.007,8);FD.loft('#111',[[.0,.32,.05,.035],[.02,.32,.07,.042],[.035,.32,.06,.036]],{x:s*.38});const mi=new T.Mesh(new T.CircleGeometry(.038,20),M.visor);mi.scale.set(1.6,1,1);mi.position.set(s*.38,.32,.04);fr.add(mi)}
 FP.loft(G,[[-.1,.06,.06,.03],[-.04,.08,.14,.05],[.05,.07,.14,.04],[.1,.05,.07,.02]],{e:3});
 {const q=new T.TorusGeometry(.3,.085,12,28,Math.PI*.85);q.rotateY(Math.PI/2);q.rotateX(-.35);FP.add(q,G,0,fw.y,fw.z,0,0,0,1,1,1)}
 fr.add(F.mesh(M.metal),FD.mesh(M.matte),FP.mesh(M.paint),wf);
 const r=makeRider(id,{u:[.92,.3],tilt:.55,el:[.36,1.12,.06],ha:[.36,1.1,-.26],hip:[.12,.94,.26],kn:[.24,.8,-.16],an:[.18,.47,-.22],peak:0});
 return bikeCommon(id,r,wr,wf,fr,body,{tw:.2,ty:.79,tz:.96,bx:.14,py:.6,pz:1.01,dy:1.12,dz:-.44,rr:.27,rf:.275,cvt:1,eye:[0,1.56,.16]})}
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
