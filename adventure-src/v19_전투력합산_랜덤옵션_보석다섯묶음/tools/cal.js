// 같은 장비 사다리를 옛 판과 새 판에서 잰다
const NEW=!!A.REQ&&typeof A.ne.pa==='number';const ALL=['w','h','s','a','g','n','r','b','p','f'];
const GT=NEW?{w:['r','t','s'],h:['s','r','d'],s:['r','s','d'],a:['e','s','t'],g:['r','t','e'],p:['e','s','t'],f:['r','e','t'],n:['r','d'],r:['r','d'],b:['d','r']}:{w:['r','s','t'],h:['e','s'],s:['e','s'],a:['e','s'],g:['e','s'],p:['e','s'],f:['e','s'],n:['r','d'],r:['r','d'],b:['d','r']};
const L=[[1,1,0,0],[3,1.5,0,0],[5,2,1,0],[8,2,5,1],[10,2,5,1],[15,3,3,1],[20,3.4,4,2],[25,3.7,7,3],[30,4,9,4],[35,4,10,5],[40,4,11,6],[50,4.3,12,7],[60,4.6,13,8],[70,5,14,9,2],[80,5,15,10,3],[90,5,15,10,5],[100,5,15,10,5,1]];
const med=a=>a.sort((x,y)=>x-y)[a.length>>1];let O=[];
for(let c of ['k','m','r'])for(let [D,qq,e,g,tr,mx] of L){simNew('재기'+c,c);A.T.lv=Math.max(1,Math.min(100,D*2+1));A.AD.sl[c]=slFor(A.T.lv,c);let ss=A.SETS.map((s,i)=>s.cl===c?i:-1).filter(i=>i>=0);
 if(D>=35){A.AD.ext.skl={};let l=Math.min(10,2+((D-35)/7|0));for(let i of A.AD.sl[c])A.AD.ext.skl[A.SK[c][i].id]=l;A.AD.ext.wg=Math.min(5,Math.max(0,(D-40)/10|0))}
 if(D>=10){A.petNew({sp:2,q:Math.min(3,D/20|0),l:Math.min(100,D),x:Math.min(5,Math.max(0,(D-30)/12|0))})}
 let P=[],Q=[],X=[],Y=[],Z=[],W=[];for(let r=0;r<40;r++){let si=ss[Math.random()*ss.length|0],eq={};for(let s of ALL){let q=Math.random()<qq%1?Math.ceil(qq):Math.floor(qq);let it=q===5?A.mythMake(s,undefined,Math.min(100,D*2)):q===4&&/[hsagpf]/.test(s)?A.advMake(D*2,4,s,{wt:c,z:'c',set:si,an:e>=12?1:0}):A.advMake(D*2,q===4?3:q,s,{wt:c,z:'c',an:q>=4&&e>=12?1:0});it.e=e;if(tr)it.tr=tr;it.g=[];A.advCalc(it);for(let j=0;j<it.sk&&g;j++)it.g.push({t:GT[s][j%GT[s].length],l:g});A.advCalc(it);eq[s]=it}
  let s=A.advStat(eq,A.T.lv,c);P.push(s.pw);Q.push(s.ps/s.pw*100||0);X.push(s.dps);Y.push(s.ehp);W.push(s.crit);Z.push(s.as)}
 O.push([c,D,Math.round(med(P)),Math.round(med(X)),Math.round(med(Y)),med(W).toFixed(0),med(Z).toFixed(0),med(Q).toFixed(0)].join(' '))}
return O.join('\n')
