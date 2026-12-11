// ---------- v10: gyvybė trasose, sektoriai, dienos iššūkis, ženkliukai, išvaizda ----------
// --- modeliai (savos konstrukcijos) ---
function makeTractor(col){const P=new Bld(),D=new Bld(),G2=new Bld();
 P.box(col,1.0,.7,1.7,0,1.05,-.85);P.box(col,1.16,.16,1.9,0,.72,-.75);P.box(col,1.5,.12,1.1,0,1.62,.62);P.box(col,1.2,.08,1.25,0,2.36,.6);
 for(const s of[-1,1]){P.box(col,.06,.9,.06,s*.58,1.9,.08);P.box(col,.06,.9,.06,s*.58,1.9,1.12);P.box(col,.62,.1,1.1,s*.78,1.48,.62);D.box('#1a1a1a',.06,.46,.5,s*.5,1.04,-1.2)}
 G2.box('#fff',1.1,.68,.02,0,1.98,.06);for(const s of[-1,1])G2.box('#fff',.02,.62,.96,s*.57,1.98,.6);
 D.cyl('#2b2b2b',.06,.06,.75,.3,1.75,-1.2);D.box('#d8d8d8',.6,.1,.04,0,1.12,-1.71);
 for(const s of[-1,1]){D.cyl('#121212',.74,.74,.42,s*.86,.74,.62,0,0,Math.PI/2,26);D.cyl('#c7a21e',.4,.4,.44,s*.86,.74,.62,0,0,Math.PI/2,18);D.cyl('#121212',.42,.42,.26,s*.66,.42,-1.3,0,0,Math.PI/2,20);D.cyl('#c7a21e',.22,.22,.28,s*.66,.42,-1.3,0,0,Math.PI/2,14)}
 const g=new T.Group();[[P,M.paint],[G2,M.carGlass],[D,M.matte]].forEach(([b,m])=>{const q=new T.Mesh(b.geo(),m);q.castShadow=true;g.add(q)});
 const ob=new T.Mesh(new T.BoxGeometry(.18,.12,.12),new T.MeshBasicMaterial({color:'#ff9a1a'}));ob.position.set(0,2.46,.6);g.add(ob);g.userData.beacon=ob;
 const sh=new T.Mesh(new T.PlaneGeometry(2.4,3.8),M.shadow);sh.rotation.x=-Math.PI/2;sh.position.y=.03;g.add(sh);return g}
function makeCyclist(col){const F=new Bld(),R=new Bld();
 for(const z of[-.54,.54]){F.cyl('#151515',.34,.34,.04,0,.34,z,0,0,Math.PI/2,22);F.cyl('#9a9a9a',.05,.05,.06,0,.34,z,0,0,Math.PI/2,8)}
 const fc='#c43a2a';F.tube(fc,[0,.34,.54],[0,.62,.08],.022);F.tube(fc,[0,.62,.08],[0,.82,-.36],.022);F.tube(fc,[0,.34,-.54],[0,.82,-.36],.022);F.tube(fc,[0,.62,.08],[0,.34,-.54],.02);F.tube('#222',[0,.82,-.36],[0,.92,-.4],.018);F.box('#222',.46,.025,.025,0,.93,-.4);F.box('#111',.12,.04,.24,0,.86,.12);
 R.limb(col,[0,.9,.1],[0,1.32,-.18],.13,.11);R.ball('#e0b090',0,1.48,-.26,.1);R.ball('#f2f2f2',0,1.53,-.25,.115,1,.7,1.15);
 for(const s of[-1,1]){R.limb(col,[s*.15,1.28,-.16],[s*.2,.98,-.38],.045,.04);R.limb('#2a2a2a',[s*.1,.9,.08],[s*.12,.62,-.12],.07,.055);R.limb('#2a2a2a',[s*.12,.62,-.12],[s*.12,.4,.02],.05,.04)}
 const g=new T.Group();[[F,M.matte],[R,M.matte]].forEach(([b,m])=>{const q=new T.Mesh(b.geo(),m);q.castShadow=true;g.add(q)});
 const sh=new T.Mesh(new T.PlaneGeometry(.8,1.8),M.shadow);sh.rotation.x=-Math.PI/2;sh.position.y=.03;g.add(sh);return g}
function makeDeer(){const B=new Bld(),c='#8b5a32',cl='#e9dcc6';
 B.ball(c,0,1.0,0,.32,1.0,.85,1.9);B.ball(cl,0,.98,.55,.16,1,1,.6);B.limb(c,[0,1.12,-.48],[0,1.52,-.72],.13,.09);B.ball(c,0,1.58,-.82,.12,.85,.85,1.4);B.ball('#222',0,1.56,-1.0,.04);
 for(const s of[-1,1]){B.ball(c,s*.09,1.72,-.74,.05,.6,1.3,.4);B.tube('#b9a07a',[s*.05,1.7,-.78],[s*.16,1.98,-.74],.018);B.tube('#b9a07a',[s*.12,1.86,-.76],[s*.22,1.94,-.86],.014)}
 const g=new T.Group(),m=new T.Mesh(B.geo(),M.matte);m.castShadow=true;g.add(m);g.userData.legs=[];
 for(const[x,z]of[[-.14,-.42],[.14,-.42],[-.14,.42],[.14,.42]]){const L=new Bld();L.limb(c,[0,0,0],[0,-.48,0],.06,.045);L.limb(c,[0,-.48,0],[0,-.84,.04],.045,.035);L.ball('#1e1e1e',0,-.86,.04,.04);const lg=new T.Mesh(L.geo(),M.matte);lg.position.set(x,.9,z);lg.castShadow=true;g.add(lg);g.userData.legs.push(lg)}
 const sh=new T.Mesh(new T.PlaneGeometry(1.2,2),M.shadow);sh.rotation.x=-Math.PI/2;sh.position.y=.03;g.add(sh);return g}
function makePolice(){const g=makeCar('sedan','#eef0f2'),bl=new T.MeshStandardMaterial({color:'#123fa8',roughness:.4});
 for(const s of[-1,1]){const st=new T.Mesh(new T.BoxGeometry(.02,.16,3.4),bl);st.position.set(s*.925,.78,.1);g.add(st);const y=new T.Mesh(new T.BoxGeometry(.02,.06,3.4),new T.MeshStandardMaterial({color:'#e8c21a'}));y.position.set(s*.93,.66,.1);g.add(y)}
 const L=[];for(const s of[-1,1]){const m=new T.Mesh(new T.BoxGeometry(.42,.1,.2),new T.MeshBasicMaterial({color:s<0?'#2a5bff':'#ff2a2a'}));m.position.set(s*.22,1.53,.35);g.add(m);L.push(m)}g.userData.bar=L;return g}

// --- eismas: traktoriai, dviratininkai, stirnos, radaras ---
const X={sec:0,secT:0,air0:null,air:0,radar:0,deerOk:0,nm:0};
function spawnLife(){if(S.city)return;const CR=rng(S.seed*13+5),fo=!!S.forest,cols=['#3f7d34','#b8352a','#2f5c9c'];
 for(let i=0;i<(fo?1:2);i++){const c={dir:1,s0:S.finish*(.18+i*.42)+CR()*80,v:7.5,kind:'tractor',lx:2.15,g:makeTractor(cols[CR()*3|0])};c.s=c.s0;world.cars.push(c);world.g.add(c.g)}
 for(let i=0;i<2;i++){const c={dir:1,s0:S.finish*(.33+i*.38)+CR()*60,v:6,kind:'bike',lx:3.05,g:makeCyclist(['#d9541e','#1c6fb8','#2f8a3c'][CR()*3|0])};c.s=c.s0;world.cars.push(c);world.g.add(c.g)}
 world.deer=(fo?[.27,.58,.84]:[.4,.76]).map(f=>({s:S.finish*f,on:0,x:0,side:1,g:null}));for(const d of world.deer){d.g=makeDeer();d.g.visible=false;world.g.add(d.g)}
 const rs=S.finish*.46,pc=makePolice(),q=at(rs,5.8);pc.position.set(q.x,q.y,q.z);pc.rotation.y=-q.h+Math.PI;world.g.add(pc);world.radar={s:rs,g:pc,lim:fo?70:90}}
function resetLife(){for(const d of world.deer||[]){d.on=0;d.g.visible=false}X.sec=0;X.secT=0;X.air0=null;X.air=0;X.radar=0;X.deerOk=0;X.nm=0;const e=$('#hSec');if(e)e.className=''}
function stepLife(dt){const t=performance.now()/1000;
 for(const c of world.cars){if(c.kind=='tractor'&&c.g.userData.beacon)c.g.userData.beacon.material.color.set((t*2.4|0)%2?'#ff9a1a':'#5a3000')}
 if(world.radar){const r=world.radar;r.g.userData.bar.forEach((m,i)=>m.material.color.set(((t*5|0)+i)%2?(i?'#ff2a2a':'#2a5bff'):'#111'));
  if(G.state=='ride'&&B.crash<=0&&!X.radar&&B.s>=r.s){X.radar=1;const k=Math.round(B.v*3.6);if(k>r.lim){X.radar=k;post.u.fl.value=.9;sfx('beep');toast('Radaras: '+k+' km/h (leistina '+r.lim+')','bad')}}}
 if(!world.deer||G.state!='ride')return;
 for(const d of world.deer){if(!d.on&&B.s>d.s-Math.max(40,B.v*2.05)&&B.s<d.s-8){d.on=1;d.side=Math.random()<.5?-1:1;d.x=d.side*12;d.g.visible=true}
  if(d.on==1){d.x-=d.side*7.5*dt;const q=at(d.s,d.x);d.g.position.set(q.x,q.y+Math.abs(Math.sin(t*9))*.12,q.z);d.g.rotation.y=-q.h+(d.side>0?Math.PI/2:-Math.PI/2);d.g.userData.legs.forEach((l,i)=>l.rotation.x=Math.sin(t*14+(i%2?0:Math.PI)+(i>1?1:0))*.6);
   if(B.crash<=0&&B.inv<=0&&!(B.h>1.2)&&Math.abs(B.s-d.s)<(B.bus?6:1.4)&&Math.abs(B.x-d.x)<(B.bus?1.8:.9)){d.on=2;crash(d.side,B.v);toast('Stirna!','bad')}
   if(Math.abs(B.s-d.s)<3&&Math.abs(B.x-d.x)<4&&B.crash<=0)d.near=1;
   if(Math.abs(d.x)>13){d.on=2;d.g.visible=false;if(d.near&&B.crash<=0){X.deerOk++}}}
  if(d.on==2&&d.g.visible&&B.s>d.s+30)d.g.visible=false}}

// --- sektorių laikai ---
function secAt(g,d){if(!g||g.length<3)return null;for(let i=1;i<g.length;i++)if(g[i][0]>=d){const a=g[i-1][0],b=g[i][0];return i-1+(b>a?(d-a)/(b-a):0)}return null}
function stepSec(dt){const e=$('#hSec');if(X.secT>0){X.secT-=dt;if(X.secT<=0)e.className=''}
 if(G.state!='ride'||MP.race||X.sec>=2||B.s<S.finish*(X.sec+1)/3)return;const d=S.finish*(X.sec+1)/3;X.sec++;
 const g=opp&&opp.g?opp.g:(rec(G.stage,G.n,G.drv)||{}).g,r=secAt(g,d);if(r==null)return;const dl=B.t-r,v=Math.abs(dl).toFixed(1).replace('.',',');
 e.textContent='S'+X.sec+' '+(dl<=0?'−':'+')+v+' s';e.className='on '+(dl<=0?'ok':'bad');X.secT=3.2}
// ore ilgiausias skrydis
function stepFly(){if(G.state!='ride')return;if(B.h>.35&&B.crash<=0){if(X.air0==null)X.air0=B.s}else if(B.h<.08&&X.air0!=null){if(B.crash<=0)X.air=Math.max(X.air,B.s-X.air0);X.air0=null}}
function stepMud(dt){const f=(k,s,v)=>{const w=bikes[k]&&bikes[k].wear;if(!w||!(v>1))return;const g=isGrav(s),wet=G.L&&G.L.wet;if(g){w.uWM.value=Math.min(1,w.uWM.value+dt*.07*Math.min(1,v/10));w.uMud.value=Math.min(.75,w.uMud.value+dt*.008*Math.min(1,v/12))}else if(wet){w.uWM.value=Math.min(.5,w.uWM.value+dt*.02);w.uMud.value=Math.min(.35,w.uMud.value+dt*.003)}else w.uWM.value=Math.max(.0,w.uWM.value-dt*.004)};
 if(G.state=='ride'){f(G.drv,B.s,B.v);if(opp&&!MP.race)f(oppId(),opp.s,opp.vv||15)}}
function stepExtra(dt){stepLife(dt);stepSec(dt);stepFly();stepMud(dt)}

// --- dienos iššūkis ---
function vDay(){return new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Vilnius'}).format(new Date())}
function dayCfg(){const day=vDay();let h=2166136261;for(const c of 'dpv'+day){h^=c.charCodeAt(0);h=Math.imul(h,16777619)>>>0}return{day,st:SK[h%8],n:1+((h>>>5)%4),wx:['diena','saule','rukas','lietus','naktis'][(h>>>9)%5]}}
function dOn(){return !!(G.daily&&G.daily.day==vDay()&&G.daily.st==G.stage&&G.daily.n==G.n&&!MP.race)}
async function startDaily(){if(swapping)return;const c=dayCfg();G.daily=c;G.stage=c.st;G.n=c.n;renderMenu();while(swapping)await new Promise(z=>setTimeout(z,60));if(world.id!==G.stage)await swapStage();if(G.state!='menu')return;if(!team()&&!NAME)askName(toDrink);else toDrink()}
function dayLabel(c){return STAGES[c.st].name+' · '+plural(c.n)+' · '+WX[c.wx].n.toLowerCase()}

// --- ženkliukai ---
const ACH=[['nekrito','🛡','Be kritimų'],['sesi','🍺','Šeši alaus'],['skrydis','🦅','Skrydis 30 m'],['naktis','🌙','Naktinis'],['lietus','🌧','Per lietų'],['radaras','📸','Radaras 150+'],['stirna','🦌','Pro stirną'],['trasos','🗺','Visos trasos'],['diena','⭐','Dienos iššūkis'],['st50','🔁','50 startų']];
let MYACH=(()=>{try{return new Set(JSON.parse(localStorage.getItem('dpvach')||'[]'))}catch(e){return new Set()}})();
const achStr=()=>[...MYACH].filter(a=>ACH.some(x=>x[0]==a)).join(',');
function earn(list){const nw=list.filter(a=>!MYACH.has(a));if(!nw.length)return;for(const a of nw)MYACH.add(a);try{localStorage.setItem('dpvach',JSON.stringify([...MYACH]))}catch(e){}
 nw.forEach((a,i)=>setTimeout(()=>{const d=ACH.find(x=>x[0]==a);toast('Naujas ženkliukas: '+d[1]+' '+d[2],'ok')},1200+i*1900))}
function countStarts(){let n=0;try{n=(+localStorage.getItem('dpvst')||0)+1;localStorage.setItem('dpvst',n)}catch(e){}if(n>=50)earn(['st50'])}
function finishAch(){const a=[];if(!B.crashes)a.push('nekrito');if(G.n>=6)a.push('sesi');if(X.air>=30)a.push('skrydis');if(wxe()=='naktis')a.push('naktis');if(wxe()=='lietus')a.push('lietus');if(X.radar>=150)a.push('radaras');if(X.deerOk)a.push('stirna');if(dOn())a.push('diena');
 if(SK.every(s=>s==G.stage||DK.some(d=>{for(let n=1;n<=6;n++)if(rec(s,n,d))return true;return false})))a.push('trasos');earn(a)}
function achIcons(code){const s=document.createElement('span');s.className='ach';s.textContent=(code||'').split(',').map(c=>(ACH.find(x=>x[0]==c)||[,''])[1]).join('');return s}

// --- išvaizda (tik viešame režime) ---
const RDEF=JSON.parse(JSON.stringify(RIDERS));
let LOOK=(()=>{try{return JSON.parse(localStorage.getItem('dpvlook')||'null')}catch(e){return null}})(),lookKey='def';
const LCOL=['#1c3f94','#8d1f2b','#17181b','#e8b400','#21482b','#d9541e','#eceeef','#6b2fa0'],BCOL=[null,'#c8102e','#e8b400','#1d4fa3','#1b1c1f','#f2f2ee','#2f7d3a','#e56a12'];
function paintBike(bk,col){const cnt=new Map();bk.root.traverse(o=>{if(!o.isMesh||!o.geometry.attributes.color||!o.material.vertexColors)return;let p=o;while(p&&p!==bk.rd)p=p.parent;if(p)return;const c=o.geometry.attributes.color;for(let i=0;i<c.count;i+=3){const r=c.getX(i),g=c.getY(i),b=c.getZ(i),mx=Math.max(r,g,b),mn=Math.min(r,g,b);if(mx<.08||mx-mn<.12)continue;const k=(r*20|0)+','+(g*20|0)+','+(b*20|0);cnt.set(k,(cnt.get(k)||0)+1)}});
 let best=null,bn=0;for(const[k,n]of cnt)if(n>bn){bn=n;best=k}if(!best)return;const[R0,G0,B0]=best.split(',').map(v=>(+v+.5)/20),nc=new T.Color(col).convertSRGBToLinear();
 bk.root.traverse(o=>{if(!o.isMesh||!o.geometry.attributes.color||!o.material.vertexColors)return;let p=o;while(p&&p!==bk.rd)p=p.parent;if(p)return;const c=o.geometry.attributes.color;let ch=0;for(let i=0;i<c.count;i++){if(Math.abs(c.getX(i)-R0)<.05&&Math.abs(c.getY(i)-G0)<.05&&Math.abs(c.getZ(i)-B0)<.05){c.setXYZ(i,nc.r,nc.g,nc.b);ch=1}}if(ch)c.needsUpdate=true})}
function applyLookout(){const tm=team(),on=!tm&&LOOK,key=tm?'tm:'+G.tmn+G.drv:on?JSON.stringify(LOOK):'def';if(key==lookKey)return;lookKey=key;const M2=tm?RDEF[G.tmn]:null;
 for(const k of DK){if(k=='edgaras')continue;Object.assign(RIDERS[k],RDEF[k]);if(M2&&k==G.drv){for(const f of['suit','suit2','hel','hel2'])if(M2[f])RIDERS[k][f]=M2[f]}if(on){if(LOOK.suit)RIDERS[k].suit=LOOK.suit;if(LOOK.hel)RIDERS[k].hel=LOOK.hel}}LOOKNUM=tm?{lukas:'Nr. 9',britva:'Nr. 1',eimantas:'Nr. 3',edgaras:'Nr. 3'}[G.tmn]:on&&LOOK.num?'Nr. '+LOOK.num:null;
 for(const k of DK){if(k=='edgaras')continue;const o=bikes[k];scene.remove(o.root);const nb=dirty(makeBike(k));bikes[k]=nb;scene.add(nb.root);nb.root.traverse(q=>{q.userData.keep=1;if(q.isMesh&&!q.material.transparent)q.castShadow=true});if(on&&LOOK.bike)paintBike(nb,LOOK.bike)}}
function openLook(){const L=LOOK||{},box=$('#lkRows');box.textContent='';const row=(t,key,list)=>{const r=document.createElement('div');r.className='lkr';const h=document.createElement('b');h.textContent=t;r.append(h);const w=document.createElement('div');w.className='sw';for(const c of list){const b=document.createElement('button');b.style.background=c||'linear-gradient(135deg,#888 50%,#444 50%)';b.setAttribute('aria-label',c||'originali');b.setAttribute('aria-pressed',(L[key]||null)==c);b.onclick=()=>{L[key]=c;for(const x of w.children)x.setAttribute('aria-pressed',x===b)};w.append(b)}r.append(w);box.append(r)};
 row('Kostiumas','suit',LCOL);row('Šalmas','hel',LCOL);row('Motociklo spalva','bike',BCOL);$('#lkNum').value=L.num||'';
 $('#lkOk').onclick=()=>{const n=parseInt($('#lkNum').value,10);L.num=n>=0&&n<=99?n:null;LOOK=L;try{localStorage.setItem('dpvlook',JSON.stringify(L))}catch(e){}show('menu');applyLookout();renderMenu()};
 $('#lkReset').onclick=()=>{LOOK=null;try{localStorage.removeItem('dpvlook')}catch(e){}show('menu');applyLookout();renderMenu()};show('lookbox')}
