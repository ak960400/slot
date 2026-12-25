// 이야기 막 시험 도우미 (run.js 장면에서 사용)
window.scene=async(pick=0,log)=>{let n=0;while(A.SY&&n++<120){const L=document.querySelector('#syL'),b=[...document.querySelectorAll('#syA button')];if(!L.hidden&&A.SY.wait&&!b.length){const p=L.querySelector('button:not(.ok)');if(L.classList.contains('nm')){await wait(120);continue}if(p){p.click();continue}}if(b.length)b[Math.min(pick,b.length-1)].click();else A.stNext();log&&log.push(document.querySelector('#syT').textContent)}return n};
window.actRun=async(pick,log,o={})=>{let g=0;while(g++<1400){if(A.SY){await scene(pick,log);continue}if(A.k.mode!=='play')return A.k.mode;A.T.hp=A.ne.hp;A.T.inv=1;A.AD.auto=false;
 const w=(A.k.poi||[]).find(q=>q.wall&&!q.done&&q.room.clear);if(w&&o.wall&&!A.LOCK){A.T.x=w.x+w.nx*2;A.T.z=w.z+w.nz*2;w.jf.fuse=.12}
 else{const p=(A.k.poi||[]).find(q=>q.must&&!q.done&&q.room.clear);if(p&&!A.LOCK){A.T.x=p.x+1;A.T.z=p.z+1;if(p.brk)p.jf.fuse=.12}else{const m=A.LOCK||A.MAP.rooms.find(m=>m.main&&!m.clear&&m!==A.MAP.boss)||A.MAP.boss,q=A.tn(m.r,m.u);if(!A.LOCK){A.T.x=q.x;A.T.z=q.z}}}
 A.killAll();for(let i=0;i<6;i++)A.Wg(1/20);if(g%20===0)await wait(1)}return 'stuck'};
window.until=async m=>{for(let i=0;i<300&&A.k.mode!==m;i++)await wait(40)};
