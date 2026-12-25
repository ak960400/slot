import json
LIB=r'''
window.eqOf=(c,o)=>{let eq={};for(const s of ['w','h','s','a','g','n','r','b','p','f']){const v=o[s];eq[s]=typeof v==='number'?A.advMake(50,4,s,{wt:c,set:v}):A.advMake(50,3,s,{wt:c,ep:v,an:0});let it=eq[s];const L=v.length?null:(c==='m'?['atk','crit','sk']:['atk','crit','cd']);it.o=[];const F=typeof v==='number'?L:EPFX[v]||['atk','crit','cd'];for(const k of F)it.o.push({k,v:OV(k,it),t:70});eq[s]=A.advFix(it)}return eq};
window.OV=(k,it)=>({atk:it.q===4?81:it.q===3?100:20,crit:it.q===4?6:7,cd:it.q===4?21:26,sk:it.q===4?18:22}[k]);window.EPFX={r1:['sk','atk','crit']};
window.dps=async(c,o,sk,boss,sec=40)=>{if(A.k.mode!=='menu')A.goHome();A.advPickName('시험'+c,c);A.T.lv=50;A.setEq(()=>{Object.assign(A.T.eq,eqOf(c,o))});await enter('c',18,c);A.AD.sl[c]=sk;const m=await room(boss?'boss':3);
 if(!boss){A.MAP.main[3].clear=1}
 const seen=new Map();let D=0;if(boss){A.k.queue.push({t:0,k:'boss',R:A.MAP.boss})}else{for(let i=0;i<5;i++){A.k.queue.push({t:0,k:'miner',R:A.MAP.main[3]})}}
 A.AD.auto=true;A.AD.hold=0;A.AD.touch=0;let t=0,t0=null,w=performance.now(),mx=0;
 while(t<sec+12){A.Wg(1/30);t+=1/30;A.T.hp=A.ne.hp;A.AD.auto=true;A.AD.hold=0;for(const e of A.Me){if(boss&&e.kind!=='boss'){if(e.hp>1&&e.on)e.hp=Math.min(e.hp,1);continue}if(!seen.has(e)){e.max=1e12;e.hp=1e12;seen.set(e,1e12)}const p=seen.get(e);if(e.hp<p){if(t0===null)t0=t;D+=p-e.hp}if(e.hp<5e11)e.hp=1e12;seen.set(e,e.hp)}mx=Math.max(mx,A.Me.length);if(t0!==null&&t-t0>sec)break;if(performance.now()-w>200){await wait(0);w=performance.now()}}
 return [Math.round(D/Math.max(1,t-(t0??t))/1e3),mx,seen.size,A.ne.pw,A.ne.crit,Math.round(A.ne.atk)]};1'''
S=[{"js":LIB,"t":0}]
six=lambda i:{q:i for q in 'hsagpf'}
def b(c,i,w,r,sk): return (c,{**six(i),'w':'w'+c+w,'n':'n1','r':r,'b':'b1'},sk)
def f(c,i,w,sk): d={**six(i),'w':'w'+c+w,'n':'n1','r':'r5','b':'b1','h':'h1','g':'g1'}; return (c,d,sk)
B={'k 빙벽6':b('k',4,'3','r1',[1,4,3]),'k 맹세6':b('k',2,'3','r1',[4,2,3]),'k 육신6':b('k',11,'3','r1',[0,3,5]),'k 하늘6':b('k',8,'3','r1',[5,3,0]),'k 잿불6':b('k',0,'3','r5',[5,3,0]),'k 서리4+에픽':f('k',3,'3',[5,3,0]),
'm 잿불6':b('m',0,'3','r1',[4,0,5]),'m 천둥6':b('m',6,'3','r1',[2,4,0]),'m 서리6':b('m',3,'3','r1',[1,4,0]),'m 역병6':b('m',9,'3','r1',[5,3,4]),'m 서리4+에픽':f('m',3,'1',[5,4,3]),
'r 추적6':b('r',1,'3','r5',[1,5,4]),'r 폭풍6':b('r',7,'3','r5',[5,4,3]),'r 거미6':b('r',10,'3','r5',[0,5,4]),'r 눈보라6':b('r',5,'3','r5',[3,2,4]),'r 서리4+에픽':f('r',3,'1',[5,4,3])}
for n,(c,o,sk) in B.items(): S.append({"js":f"return ['{n}','보스',await dps('{c}',{json.dumps(o)},{sk},1),'무리',await dps('{c}',{json.dumps(o)},{sk},0)]","t":0})
import sys
S=S[:1]
B.update({'k 거미6':b('k',10,'3','r5',[5,3,0]),'m 거미6':b('m',10,'3','r5',[5,4,3]),'m 역병4+에픽':f('m',9,'1',[5,4,3]),'r 역병4+에픽':f('r',9,'1',[5,4,3]),'r 잿불4+에픽':f('r',0,'1',[5,4,3]),'k 역병4+에픽':f('k',9,'3',[5,3,0])})
for n,(c,o,sk) in B.items(): S.append({"js":f"let x=0,y=0;for(let i=0;i<4;i++){{x+=(await dps('{c}',{json.dumps(o)},{sk},1))[0]/4;y+=(await dps('{c}',{json.dumps(o)},{sk},0))[0]/4}}return ['{n}',Math.round(Math.sqrt(x*y)),'보스',Math.round(x),'무리',Math.round(y),'전투력',A.ne.pw,'예상',Math.round(A.ne.dps/1e3),'버팀',Math.round(A.ne.ehp/1e3)].join(' ')","t":0})
json.dump(S,open('/home/claude/dps.json','w'),ensure_ascii=False)
