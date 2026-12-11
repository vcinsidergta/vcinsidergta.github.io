// ---------- ryšys per Supabase ----------
const SB=location.hostname=='localhost'?location.origin:'https://yzaixtercoiyvdikpqdd.supabase.co',SBK='sb_publishable_PeLauNf4mhi0l4ooWBfCvw_2lv8V-PE';
const rpc=(f,o)=>fetch(SB+'/rest/v1/rpc/'+f,{method:'POST',cache:'no-store',headers:{'content-type':'application/json',apikey:SBK},body:JSON.stringify(o)});
// kambarys: pirmas prisijungęs telefonas (šeimininkas) skelbia būseną R, visi kiti ją kopijuoja
const RN={ch:null,cl:null,mem:[],me:null,host:'',R:{phase:'lobby',st:'trakai',n:1,rid:0,list:[]},t0:0};
const rnHost=()=>RN.host===MP.cid,rnOut=o=>{if(RN.ch&&MP.on)RN.ch.send({type:'broadcast',event:'m',payload:{...o,f:MP.cid}})};
const rnNum=(v,l)=>Number.isFinite(v)?Math.max(-l,Math.min(l,v)):0;
function rnTrack(){if(RN.ch&&RN.me)RN.ch.track({...RN.me,R:rnHost()?RN.R:null})}
function rnPub(){rnTrack();rnLobby()}
const rnM=c=>c===MP.cid?RN.me:RN.mem.find(q=>q.cid===c),rnRacing=()=>RN.R.list.filter(c=>{const q=rnM(c);return q&&q.fin!==RN.R.rid});
function rnLobby(){const R=RN.R;mpMsg({t:'lobby',host:RN.host,phase:R.phase,st:R.st,n:R.n,m:RN.mem.map(q=>{const m=rnM(q.cid);return{cid:m.cid,id:m.id,nm:typeof m.nm=='string'?m.nm.slice(0,16):'',mic:m.mic,ready:m.rd===R.rid,race:R.phase!='lobby'&&R.list.includes(m.cid)&&m.fin!==R.rid}})})}
function rnCheck(){const R=RN.R;if(!rnHost()||R.phase=='lobby')return;const r=rnRacing();if(!r.length){RN.R={...R,phase:'lobby',list:[]};rnPub();return}
 if(R.phase=='prep'){if(r.every(c=>rnM(c).rd===R.rid))rnGo();else if(!RN.t0)RN.t0=setTimeout(rnGo,75000)}}
function rnGo(){clearTimeout(RN.t0);RN.t0=0;const R=RN.R;if(!rnHost()||R.phase!='prep')return;const list=rnRacing().filter(c=>rnM(c).rd===R.rid);if(!list.length){RN.R={...R,phase:'lobby',list:[]};rnPub();return}
 RN.R={...R,phase:'race',list};const o={t:'go',at:mpNow()+4200,list};rnOut(o);rnIn(o);rnPub()}
function rnSync(){if(!RN.ch)return;const ps=RN.ch.presenceState(),mem=[];for(const k in ps){const q=ps[k].filter(x=>x&&typeof x.cid=='string'&&DK.includes(x.id)&&Number.isFinite(x.at)).sort((a,b)=>b.at-a.at)[0];if(q&&q.cid===k)mem.push(q)}
 if(!mem.some(q=>q.cid===MP.cid))return;mem.sort((a,b)=>a.at-b.at||(a.cid<b.cid?-1:1));
 const me=RN.me;if(!MP.race){if(mem.some(q=>q.cid!==MP.cid&&q.id===me.id&&(q.at<me.at||q.at===me.at&&q.cid<MP.cid))){mpMsg({t:'err',e:'taken'});rnClose();return}}
 const old=RN.mem;RN.mem=mem;const h=mem[0].cid,hc=h!==RN.host;RN.host=h;
 if(h!==MP.cid){const R=mem[0].R;if(R&&Array.isArray(R.list)){if(!(R.rid<RN.R.rid))RN.R={phase:['lobby','prep','race'].includes(R.phase)?R.phase:'lobby',st:SK.includes(R.st)?R.st:'trakai',n:clamp(R.n|0,1,6),rid:+R.rid||0,list:R.list.filter(x=>typeof x=='string')}}}
 if(!MP.on)mpMsg({t:'hi',s:Date.now()});else if(hc&&!MP.race){MP.rtt=1e9;if(rnHost())MP.off=0;else for(const d of[0,300,800])setTimeout(()=>mpSend({t:'ping',c:Date.now()}),d)}
 if(hc&&rnHost())rnTrack();
 for(const q of old)if(!mem.some(x=>x.cid===q.cid)&&!mem.some(x=>x.id===q.id))mpMsg({t:'gone',id:q.id});
 rnLobby();rnCheck()}
// gauta žinutė
function rnIn(o){if(!o||typeof o!='object')return;switch(o.t){
 case'prep':clearTimeout(RN.t0);RN.t0=0;RN.R={...RN.R,phase:'prep',rid:+o.rid||0,st:SK.includes(o.st)?o.st:'trakai',n:clamp(o.n|0,1,6)};mpMsg({t:'prep',st:o.st,n:o.n});break;
 case'go':if(Array.isArray(o.list)&&!o.list.includes(MP.cid)){if(MP.race){MP.race=MP.wait=false;MP.peers={};toast('Startavo be tavęs','bad')}}else mpMsg({t:'go',at:+o.at||mpNow()+3000});break;
 case'p':rnPos(o,true);break;
 case'hit':if(o.to===G.drv)mpMsg({t:'hit',d:o.d>0?1:-1,pow:rnNum(o.pow,60)});break;
 case'fin':if(DK.includes(o.id))mpMsg({t:'fin',id:o.id,time:rnNum(o.time,9999),c:rnNum(o.c,99)});break;
 case'gone':if(DK.includes(o.id))mpMsg({t:'gone',id:o.id});break;
 case'sig':if(o.to===MP.cid)mpMsg({t:'sig',from:o.f,data:o.data});break;
 case'ping':if(rnHost())rnOut({t:'pong',to:o.f,c:o.c,s:mpNow()});break;
 case'pong':if(o.to===MP.cid&&!rnHost()&&Number.isFinite(o.s))mpMsg({t:'pong',c:o.c,s:o.s});break;
 case'v':if(Array.isArray(o.to)&&o.to.includes(MP.cid)&&typeof o.d=='string'&&o.d.length<9000)try{vPlay(Uint8Array.from(atob(o.d),x=>x.charCodeAt(0)))}catch(e){}break}}
function rnPos(o,slow){const t=performance.now(),k=o.id;if(!DK.includes(k))return;if(!slow)(RN.fast||={})[k]=t;else if(RN.fast&&t-RN.fast[k]<1200)return;mpMsg({t:'p',id:k,ts:rnNum(o.ts,1e14),s:rnNum(o.s,9999),x:rnNum(o.x,20),v:rnNum(o.v,90),p:rnNum(o.p,2),l:rnNum(o.l,2),w:rnNum(o.w,3),c:o.c?1:0,slow})}
function mpSend(o){const R=RN.R;if(!MP.on)return;switch(o.t){
 case'cfg':if(rnHost()&&R.phase=='lobby'){RN.R={...R,...(SK.includes(o.st)?{st:o.st}:{}),...(o.n>=1&&o.n<=6?{n:o.n}:{})};rnPub()}break;
 case'start':if(rnHost()&&R.phase=='lobby'){const q={t:'prep',st:R.st,n:R.n,rid:Math.max(Date.now(),R.rid+1)};RN.R={...R,list:RN.mem.map(x=>x.cid)};rnOut(q);rnIn(q);rnPub();rnCheck()}break;
 case'ready':RN.me.rd=R.rid;rnPub();rnCheck();break;
 case'fin':RN.me.fin=R.rid;rnOut({...o,id:RN.me.id});rnPub();rnCheck();break;
 case'quit':RN.me.fin=R.rid;rnOut({t:'gone',id:RN.me.id});rnPub();rnCheck();break;
 case'mic':RN.me.mic=!!o.on;rnPub();break;
 case'ping':if(!rnHost())rnOut(o);break;
 case'sig':case'hit':rnOut(o);break}}
function rnClose(){const{ch,cl}=RN;RN.ch=RN.cl=null;clearTimeout(RN.t0);RN.t0=0;RN.mem=[];RN.host='';MP.on=false;MP.ws=null;clearInterval(MP.pi);$('#bMic').hidden=true;if(cl)try{if(ch)ch.unsubscribe();cl.disconnect()}catch(e){}}
function rnDown(tok){if(MP.ws!==tok)return;const was=MP.on;rnClose();if(!MP.want)return;$('#lbMsg').textContent=was?'Ryšys nutrūko. Jungiamasi iš naujo…':'Prisijungti nepavyko. Bandoma dar kartą…';if(MP.race){MP.race=false;MP.peers={};if(G.state=='ride')toast('Ryšys nutrūko','bad');if(G.state=='drink'&&MP.wait)toCount()}MP.wait=false;vClear();setTimeout(()=>{if(MP.want&&!MP.ws)mpConnect()},2500)}
async function mpConnect(){if(MP.ws){drawLobby();return}MP.want=true;const tok=MP.ws={};let room='';
 try{const r=await rpc('jm_room',{pin:PIN});if(MP.ws!==tok)return;if(r.status==401||r.status==429){rnClose();mpMsg({t:'err',e:r.status==401?'pin':'wait'});return}if(!r.ok)throw 0;room=(await r.json()).room;if(MP.ws!==tok)return;
  const fin=RN.me?RN.me.fin:0;RN.me={cid:MP.cid,id:G.drv,nm:String(TN()).slice(0,16),at:Date.now(),mic:!!V.stream&&!V.muted,rd:0,fin:RN.R.rid||fin};
  const cl=RN.cl=new RTClient(SB.replace(/^http/,'ws')+'/realtime/v1',{vsn:'1.0.0',params:{apikey:SBK}}),ch=RN.ch=cl.channel(room,{config:{broadcast:{self:false,ack:false},presence:{key:MP.cid}}});
  ch.on('presence',{event:'sync'},()=>{if(MP.ws===tok)rnSync()}).on('broadcast',{event:'m'},e=>{if(MP.ws===tok&&MP.on)rnIn(e.payload)}).subscribe(s=>{if(MP.ws!==tok)return;if(s=='SUBSCRIBED')rnTrack();else rnDown(tok)});
 }catch(e){rnDown(tok)}}
