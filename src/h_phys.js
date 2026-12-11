// ---------- v17: fizika ----------
G.abs=(()=>{try{return localStorage.getItem('dpvabs')!=='0'}catch(e){return true}})();G.manual=(()=>{try{return localStorage.getItem('dpvman')==='1'}catch(e){return false}})();
const GR6=[.27,.43,.59,.74,.88,1.0];
function surf(b,gr){const L=G.L||{};const wet=L.wet>.5,ice=GFXU.ice,sand=S.sand||S.coast&&typeof sandAt=='function'&&sandAt(b.s,b.x)>.4;
 let lean=gr?.8:.98,dec=gr?6.5:13,loose=gr?1:0,mu=gr?.78:1.22;if(sand){lean=Math.min(lean,.7);dec=Math.min(dec,5.5);loose=1.2;mu=Math.min(mu,.62)}if(wet&&!gr){lean=.84;dec=8.6;loose=.45;mu=.88}if(ice){lean=Math.min(lean,.64);dec=Math.min(dec,4.8);loose=Math.max(loose,1.3);mu=Math.min(mu,.42)}
 for(const r of S.rl||[])if(Math.abs(b.s-r.s)<2.2){lean=Math.min(lean,.42);loose=Math.max(loose,.6);mu=Math.min(mu,.6)}for(const r of S.rail||[])if(Math.abs(b.s-r)<2.5){lean=Math.min(lean,.45);loose=Math.max(loose,.6);mu=Math.min(mu,.6)}
 if(wet&&!gr&&(Math.abs(b.x)<.25||Math.abs(Math.abs(b.x)-3.45)<.2)){lean=Math.min(lean,.66);mu=Math.min(mu,.7)}if(b.flat){lean*=.82;loose+=.3;mu*=.85}return{lean,dec,loose,wet,mu}}
// padangos: Pacejka „magiškoji formulė“ – jėga pagal slydimą, trinties apskritimas
function pac(x,B,C,D,E){const bx=B*x;return D*Math.sin(C*Math.atan(bx-E*(bx-Math.atan(bx))))}
const PK=(()=>{let m=0,xm=0;for(let x=0;x<3;x+=.002){const f=pac(x,10,1.9,1,.97);if(f>m){m=f;xm=x}}return{m,xm}})();
function tireLat(b,kb,sf){const g=9.81,mg=sf.mu*g,dl=b._dl||0,av=mg*Math.sqrt(Math.max(.05,1-(dl/mg)**2)),a=b.v*b.v*Math.abs(kb);b._al=Math.min(a,av);if(a<=av*.85||b.v<4)return kb;const r=a/av,x=PK.xm*r,f=pac(x,10,1.9,1,.97)/PK.m;const lim=av*f/a;if(b===B&&r>1.15&&!b._uw){b._uw=1;setTimeout(()=>{if(B)B._uw=0},2500)}return kb*Math.min(1,lim)}
// --- prieš greitėjimą: pavaros, oro srautas, wheelie/stoppie ---
function physPre(b,i,dt,H,gr,vmax){const me=b===B,o={a:1,vm:1,eb:1};const v=b.v,gas=b.gas;
 // pavaros
 if(G.manual&&me){b.gear=clamp(b.gear||1,1,6);if(G.shiftReq){b.gear=clamp(b.gear+G.shiftReq,1,6);G.shiftReq=0;sfx('kerb')}const top=GR6[b.gear-1]*vmax,rpm=v/top;b.rpm=rpm;
  o.a=rpm<.22?.5+rpm*1.6:rpm<.85?.95+(rpm-.22)*.3:rpm<1?1.14-(rpm-.85)*3:0;if(rpm>=1)b.v=Math.min(b.v,top*1.01);o.eb=lerp(2.3,.75,(b.gear-1)/5)}
 else{let g=1;while(g<6&&v>GR6[g-1]*vmax*.9)g++;b.gear=g;b.rpm=clamp(v/(GR6[g-1]*vmax),.12,1)}
 if(b.flat)o.vm*=.88;
 // oro srautas už mašinų ir oro banga
 if(me&&world.cars){for(const c of world.cars){if(!c.g.visible)continue;const d=c.s-b.s,cx=(c.lx??(c.dir>0?1.95:-1.95)),big=c.kind=='truck'||c.kind=='bus';
   if(c.dir>0&&d>3&&d<(big?24:16)&&Math.abs(cx-b.x)<1.7){const f=1-d/(big?24:16);o.vm+=.08*f*(big?1.6:1);o.a+=.25*f}
   if(Math.abs(d)<(big?7:3.5)&&Math.abs(cx-b.x)<3.2&&Math.abs(cx-b.x)>1.1){const rel=Math.abs(v-c.dir*(c.v||10)),k=(big?1.7:.7)*sm(10,40,rel);b.x+=Math.sign(b.x-cx)*k*dt;b.wob+=k*.18*dt}}}
 // wheelie / stoppie
 if(b.wp==null){b.wp=0;b.wpv=0}const ig=(i.gas||0)>.5;if(ig&&!b._ig){const tn=b.t;if(b._tp!=null&&tn-b._tp<.32&&tn-(b._tr||0)<.2&&v>3&&v<19&&!b.bus&&!b.wh){b.wh=1;b.wt=0;b.wpv+=1.1}b._tp=tn}if(!ig&&b._ig)b._tr=b.t;b._ig=ig;
 let pt=0;if(b.wh){const f=1-sm(13,28,v);pt=clamp((gas*f-.38)*1.6,0,1.05)-(i.rb?.9:0);if(pt<.03&&b.wp<.04&&b.wt>.45){if(me&&b.wt>1.6)toast('Wheelie! '+b.wt.toFixed(1).replace('.',',')+' s','ok');b.wh=0;b.wt=0}else b.wt=(b.wt||0)+dt}
 else if(i.brake&&!i.rb&&!gr&&v>6&&v<23&&!b.bus){pt=-.32*sm(6,10,v)*(1-sm(18,23,v))}
 b.wpv+=((pt-b.wp)*9-b.wpv*3.4)*dt+(Math.random()-.5)*(b.n4||0)*dt*3;b.wp+=b.wpv*dt;if(!b.wh&&b.wp>0&&pt>=0)b.wp=Math.max(0,b.wp-dt*2);
 if(b.wp>1.17&&b.inv<=0){b._pc='loop'}
 return o}
// --- stabdžiai ir ABS ---
function physBrake(b,i,dt,gr,sf){const v=b.v;b._dl=0;if(i.brake){const mg=sf.mu*9.81,lat=Math.min(b._al||0,mg*.95),d=Math.min(sf.dec,mg*.93)*Math.sqrt(Math.max(.15,1-(lat/mg)**2))*(G.abs?1:1.04);b.v-=d*dt;b._dl=d;
  if(!G.abs&&v>7){const lockRisk=(sf.loose>0?1.4:0)+(Math.abs(b.lean)>.42?1:0)+(sf.wet?.8:0);b.lk=(b.lk||0)+lockRisk*dt*(i.brake?1:0);if(b.lk>.45){b.wob+=dt*2.4;if(Math.abs(b.lean)>.22&&b.inv<=0)b._pc='front'}}else b.lk=Math.max(0,(b.lk||0)-dt*2)}
 else b.lk=Math.max(0,(b.lk||0)-dt*2);
 if(i.rb){b.v-=(sf.loose?3.6:4.6)*dt}}
// --- po posūkio: galo slydimas, sukibimas, pakaba, vėjas, žala ---
function physMid(b,i,dt,H,gr,sf){const me=b===B,v=b.v,gas=b.gas;
 b.slip=0;b.slv=0;b.lsm=0;
 // pakaba valdyme: žvyro bangos mušinėja, stovint ant pedalų mažiau
 const j=H.j||1,stand=gr&&v>8;if(me){const P=bikes[G.drv];if(P)P._stand=stand}
 if(gr){const n=Math.sin(b.s*1.7)*.6+Math.sin(b.s*4.3+1)*.4;b.psi+=n*.09*Math.max(.2,1.45-Math.min(1.4,j))*(stand?.55:1)*sm(8,32,v)*dt;0}
 // vėjas atvirose vietose
 if(!S.forest&&!S.city){const t=b.t,w=GFXU.wind.value*(.55*Math.sin(t*.37+b.s*.008)*Math.sin(t*.13+1.7)+.25*Math.sin(t*1.9));b.x+=w*.32*dt*sm(5,25,v);b.psi+=w*.006*dt}
 // žala: sulenktas vairas traukia, pradurta padanga
 if(me){const bt=bikes[G.drv]&&bikes[G.drv]._bent;if(bt&&!b.bentFix)b.psi+=(bt.bar*.45+bt.fx*.35)*.35*dt*sm(4,18,v)}if(b.flat){b.psi+=Math.sin(b.t*5.3)*.04*dt*sm(5,20,v)}}
function physEnd(b){if(b._pc&&b.inv<=0){b.ct=b._pc;b._pc=null;b.wh=0;b.wp=0;b.wpv=0;b.slip=0;b.slv=0;b.lsm=0;b.lk=0;return 2}b._pc=null;return 0}
// --- skrydis: pasvirimas ore ir nusileidimas ---
function airPitch(b,i,dt){if(b.ap==null)b.ap=.12;b.apv=(b.apv||0)+((i.gas>.5?1.15:0)-(i.brake?1.35:0)-.22)*dt*1.6-(b.apv||0)*1.2*dt;b.ap+=b.apv*dt;b.wp=b.ap}
function airLand(b,g){const sl=Math.atan(-(g.g||0)),rel=(b.ap||0)-sl;b.ap=null;b.apv=0;b.wp=0;b.wpv=0;if(b.inv>0)return 0;if(rel<-.62){b.ct='high';return 1}if(rel>.85){b.ct='land';return 1}if(Math.abs(rel)<.2&&b===B&&b.a0!=null&&b.s-b.a0>16)toast('Tobulas nusileidimas!','ok');return 0}
// --- šoninis kontaktas su mašina (nebūtinai kritimas) ---
function sideSwipe(c,x){const rel=Math.abs(B.v-c.dir*c.v),off=Math.abs(B.x-x),aw=c.kind=='truck'||c.kind=='bus'?1.65:c.kind=='bike'?.75:1.15;if(B.bus||rel>16||off<aw*.58)return false;const side=Math.sign(B.x-x)||1;B.x+=side*.45;B.psi+=side*.09;B.v*=.9;B.wob=Math.min(1.3,(B.wob||0)+.4);B.inv=.6;c.hit=c.hit||{t:0,v:c.dir*c.v,x:0,vx:-side*.8,yaw:0,w:-side*.3,roll:0,rt:0};sfx('clank');wear(G.drv,.08,0);toast('Brūkšt!','ok');const P=bikes[G.drv];if(P){const p=P.root.position;sparks(p.x,p.y+.5,p.z,10,0,0,3)}return true}
// --- pradurta padanga ---
function maybeFlat(pow){if(B.bus||B.flat)return;if(pow>18&&Math.random()<.22){B.flat=1;setTimeout(()=>{if(G.state=='ride')toast('Pradurta padanga!','bad')},3400)}}
// --- valdymas: galinis stabdis ir pavaros ---
function physUI(){const show=()=>{$('#bUp').hidden=$('#bDn').hidden=!G.manual;$('#pAbs').textContent='ABS: '+(G.abs?'įjungtas':'išjungtas');$('#pMan').textContent='Pavaros: '+(G.manual?'rankinės':'automatinės')};show();
 $('#pAbs').onclick=()=>{G.abs=!G.abs;try{localStorage.setItem('dpvabs',G.abs?'1':'0')}catch(e){}show()};$('#pMan').onclick=()=>{G.manual=!G.manual;try{localStorage.setItem('dpvman',G.manual?'1':'0')}catch(e){}show()};
 addEventListener('keydown',e=>{if(G.state!='ride')return;if(e.code=='KeyE')G.shiftReq=1;if(e.code=='KeyQ')G.shiftReq=-1})}
