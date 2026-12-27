
// 시험판 전용: 빠르게 돌려 보는 자동 사냥 (배포에는 안 들어간다)
window.errs=[];addEventListener('error',e=>errs.push(e.message));const ce0=console.error;console.error=(...a)=>{errs.push(a.map(String).join(' ').slice(0,200));ce0(...a)};
window.simNew=(n,c)=>{const A=__adv;if(A.k.mode!=='menu')A.goHome();localStorage.removeItem('adv1:'+n);A.advPickName(n,c);};
// 한 층을 돈다: 죽으면 부활, 끝나면 기록
window.simFloor=async(z,d,max=900)=>{const A=__adv,k=A.k,T=A.T;if(k.mode!=='menu')A.goHome();A.AD.mx[z]=Math.max(A.AD.mx[z],d);A.zonePick(z);await A.zoneSet(z);A.goFloor(d);while(A.ZL.cur!==z||k.mode!=='play')await new Promise(r=>setTimeout(r,20));
 let t=0,dead=0,lo=1,bs=0,w=performance.now();A.AD.auto=true;A.AD.hold=0;A.AD.touch=0;let pw0=A.ne.pw;
 while(t<max&&k.mode!=='win'){A.Wg(1/30);t+=1/30;if(k.boss)bs+=1/30;if(k.mode==='play'&&T.st!=='dead')lo=Math.min(lo,T.hp/A.ne.hp);if(k.mode==='dead'){dead++;document.getElementById('rev').click();if(dead>=4)break}if(performance.now()-w>40){await tick0();w=performance.now()}}
 let r={z,d,sec:Math.round(t),dead,lo:+lo.toFixed(2),lv:T.lv,pw0,pw:A.ne.pw,req:A.reqAt(d,z),end:k.mode,kills:k.kills,boss:Math.round(bs),room:k.room};A.AD.auto=false;A.advBestEq&&A.advBestEq();return r};
// 처음부터: 자동이 되면 다음 층, 안 되면 한 층 위로 도전, 네 번 죽으면 아래층
window.simRun=async(c,n,start='c')=>{simNew('시험'+c,c);let out=[],d=1,z=start;for(let i=0;i<n;i++){let r=await simFloor(z,d);out.push([r.z+r.d,r.sec+'초','죽음'+r.dead,'피'+r.lo,'Lv'+r.lv,r.pw0+'→'+r.pw,'권장'+r.req,r.end].join(' '));if(r.end==='win'&&r.dead<2)d=Math.min(25,d+1);else if(r.dead>=2&&d>1)d--}return out};

// 창이 가려져도 느려지지 않는 쉬기
const mc0=new MessageChannel(),mq0=[];mc0.port1.onmessage=()=>mq0.shift()();const tick0=()=>new Promise(r=>{mq0.push(r);mc0.port2.postMessage(0)});
// 권장 전투력에 맞춘 장비를 입힌다 (높은 층은 세트도 섞는다). 모자라면 강화를 올려 맞추고, 셋째 스킬 칸도 채운다
window.fit=(z,d,c)=>{const A=__adv;simNew('맞춤'+c,c);let D=d+A.STG[z].off,req=A.reqAt(d,z);A.T.lv=Math.min(100,Math.round(D*2.2+3));let best=null,ss=A.SETS.map((s,i)=>s.cl===c?i:-1).filter(i=>i>=0);for(let i=0;i<120;i++){let eq={},ps=D<8?0:(i%6)*.16,si=ss[i%ss.length];for(let s of ['w','h','s','a','g','n','r','b','p','f']){let q=D<4?1:Math.random()<Math.min(.8,.1+D*.02)?3:2,st=/[hsagpf]/.test(s)&&Math.random()<ps;eq[s]=st?A.advMake(D*2,4,s,{wt:c,z,set:si}):A.advMake(D*2,q,s,{wt:c,z})}for(let e=0;e<=12;e++){let q2=e?Object.fromEntries(Object.entries(eq).map(([s,x])=>[s,A.advFix({...x,e})])):eq,p=A.advStat(q2,A.T.lv,c).pw,sc=Math.abs(p/req-1)+e*.004;if(!best||sc<best[2])best=[q2,p,sc,e];if(p>=req)break}}A.setEq(()=>Object.assign(A.T.eq,best[0]));A.AD.sl[c]=slFor(A.T.lv,c);A.T.hp=A.ne.hp;window.fitE=best[3];return best[1]};
// 재기: 결과를 window.R 에 쌓는다. [직업, 무대, 층, 초, 죽음, 최저 피, 전투력/권장, 이김, 보스전 초, 강화, 죽인 수, 끝난 방]
window.R=[];
window.meas=async(c,zs,ds,n)=>{for(let j=0;j<n;j++)for(let z of zs)for(let d of ds){fit(z,d,c);let r=await simFloor(z,d,1500);R.push([c,z,d,r.sec,r.dead,r.lo,+(r.pw0/r.req).toFixed(2),r.end==='win'?1:0,r.boss,fitE,r.kills,r.room])}window.done=1};
// 처음부터 n판씩 여러 번 키운다: 판마다 전투력
window.grow=async(c,n,times)=>{for(let j=0;j<times;j++){simNew('빈칸'+c,c);let L=await simRun(c,n);if(+L[0].split(' ')[5].split('→')[0]>150)throw Error('새 캐릭터가 아님 '+L[0]);R.push(L.map(x=>{let m=x.split(' ');return [m[0],parseInt(m[1]),+m[2].slice(2),+m[5].split('→')[1]].join('/')}))}window.done=1};
// 멈춘 판 찾기: 100초 동안 한 마리도 못 잡으면 그때부터 30초를 0.5초마다 적는다 (window.S)
window.S=[];
window.stuck=async(c,z,d,n)=>{const A=__adv,k=A.k,T=A.T,f=x=>+(+x).toFixed(1);for(let j=0;j<n&&S.length<2;j++){let pw=fit(z,d,c);A.AD.mx[z]=Math.max(A.AD.mx[z],d);A.zonePick(z);await A.zoneSet(z);A.goFloor(d);while(A.ZL.cur!==z||k.mode!=='play')await new Promise(r=>setTimeout(r,20));
 let t=0,kk=-1,tk=0,dead=0,w=performance.now(),rec=null;A.AD.auto=true;A.AD.hold=0;A.AD.touch=0;
 while(t<1500&&k.mode!=='win'){A.Wg(1/30);t+=1/30;if(k.mode==='dead'){dead++;document.getElementById('rev').click();if(dead>=4)break}
  if(k.kills!==kk||k.mode!=='play'){kk=k.kills;tk=t}
  if(!rec&&t-tk>100)rec={at:Math.round(t),pw:f(pw/A.reqAt(d,z)),dps:Math.round(A.ne.dps),ls:A.ne.ls,hpmax:A.ne.hp,skills:A.AD.sl[c],room:k.room,boss:!!k.boss,lock:A.LOCK?[A.LOCK.id,A.LOCK.kind,A.LOCK.wave,A.LOCK.waves.length,f(A.LOCK.R)]:null,q:k.queue.map(x=>x.k),log:[],n:0};
  if(rec&&rec.n++%15===0)rec.log.push({t:f(t),T:[f(T.x),f(T.z),T.st,Math.round(T.hp)],jolt:f(T.jolt||0),nz:f(A.AD.nz||0),mv:A.AD.mv,dir:f(A.AD.dir),me:A.Me.map(m=>[m.kind,m.st,f(m.x),f(m.z),f(m.r),Math.round(m.hp)+'/'+Math.round(m.max),f(Math.hypot(m.x-T.x,m.z-T.z)-m.r),m.on?1:0])});
  if(rec&&rec.log.length>=60){S.push(rec);break}
  if(performance.now()-w>40){await tick0();w=performance.now()}}
 A.AD.auto=false;R.push([Math.round(t),dead,k.mode,rec?'멈춤':''].join(' '))}window.done=1};

// 방 구경: 괴물 없이 방마다 서서 찍는다. look(무대, 층) -> dist/shots/이름_방번호.webp (shot_server.py 가 켜져 있어야 함)
window.lookIn=async(z,d)=>{const A=__adv,k=A.k;if(k.mode!=='menu')A.goHome();A.AD.mx[z]=Math.max(A.AD.mx[z],d);A.zonePick(z);await A.zoneSet(z);A.goFloor(d);while(A.ZL.cur!==z||k.mode!=='play')await new Promise(r=>setTimeout(r,20));A.MAP.rooms.forEach(m=>{m.clear=1;m.seen=1});return A.MAP.rooms.map(m=>[m.id,m.kind,m.w,m.fl,m.shape].join(' '))};
window.lookAt=async(id,name,dr=0,du=0,zoom=1)=>{const A=__adv,m=A.MAP.rooms[id],p=A.tn(m.r+dr,m.u+du);A.T.x=p.x;A.T.z=p.z;A.T.hp=A.ne.hp;A.k.room=id;for(let i=0;i<50;i++)A.Wg(1/20);if(zoom!==1){A.sn.zoom=zoom;A.sn.updateProjectionMatrix();A.Qe.fog.far=200}A.Gg(0);const c=A.Pi.domElement,o=document.createElement('canvas');o.width=c.width;o.height=c.height;o.getContext('2d').drawImage(c,0,0);const b=await new Promise(r=>o.toBlob(r,'image/webp',.9));if(zoom!==1){A.sn.zoom=1;A.sn.updateProjectionMatrix();A.Qe.fog.far=A.STG[A.k.zone].sky.far}return (await fetch('http://127.0.0.1:8791/shot/'+name,{method:'POST',body:b})).status};

// 싸움 장면 찍기: 자동 사냥을 돌리다가 조건이 맞는 순간마다 찍는다 -> dist/shots/이름0.webp ...
window.fightShots=async(c,z,d,name,want,n=4,zoom=1.35)=>{const A=__adv,k=A.k,T=A.T;fit(z,d,c);A.AD.mx[z]=Math.max(A.AD.mx[z],d);A.zonePick(z);await A.zoneSet(z);A.goFloor(d);while(A.ZL.cur!==z||k.mode!=='play')await new Promise(r=>setTimeout(r,20));let t=0,last=-9,i=0,w=performance.now(),O=[];A.AD.auto=true;A.AD.hold=0;A.AD.touch=0;
 while(t<900&&i<n&&k.mode!=='win'){A.Wg(1/30);t+=1/30;T.hp=A.ne.hp;if(t-last>6&&want(A,k)){last=t;A.sn.zoom=zoom;A.sn.updateProjectionMatrix();A.Gg(0);const g=A.Pi.domElement,o=document.createElement('canvas');o.width=g.width;o.height=g.height;o.getContext('2d').drawImage(g,0,0);const b=await new Promise(r=>o.toBlob(r,'image/webp',.9));O.push((await fetch('http://127.0.0.1:8791/shot/'+name+i++,{method:'POST',body:b})).status)}if(performance.now()-w>40){await tick0();w=performance.now()}}A.AD.auto=false;A.sn.zoom=1;A.sn.updateProjectionMatrix();return O};
// 레벨에 맞는 스킬 넷: 사람처럼 가장 늦게 열린 것들 + 달리기
window.slFor=(lv,c)=>{const S=__adv.SK[c].map((s,i)=>[s.lv,i]).filter(x=>lv>=x[0]).sort((a,b)=>b[0]-a[0]||b[1]-a[1]).map(x=>x[1]);let L=S.slice(0,4);if(lv>=15&&!L.includes(6))L[3]=6;while(L.length<4)L.push(-1);return L};