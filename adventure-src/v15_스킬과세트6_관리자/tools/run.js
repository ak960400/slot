// 시험: node tools/run.js <장면.json>  — 브라우저 하나로 여러 장면을 돌리고 찍는다
// 장면: [{n 이름, w, h, js 실행할 코드(A=__adv, 마지막 값이 결과), t 찍기 전 기다림ms}]
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'../dist/'+(process.env.DIST||'test')),S=JSON.parse(fs.readFileSync(process.argv[2],'utf8')),OUT='/tmp/claude-0/s/202194729236/scratchpad/';
const T={html:'text/html',js:'text/javascript',webp:'image/webp',png:'image/png',glb:'model/gltf-binary',jpg:'image/jpeg'};
(async()=>{const srv=http.createServer((q,r)=>{let p=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(p.endsWith('/'))p+='index.html';fs.readFile(p,(e,b)=>{r.writeHead(e?404:200,{'content-type':T[p.split('.').pop()]||'application/octet-stream'});r.end(b)})}).listen(0);
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']});
const c=await b.newContext({viewport:{width:420,height:560},hasTouch:true}),p=await c.newPage(),errs=[];
await c.route(/fonts\.g/,r=>r.abort());p.on('pageerror',e=>errs.push('E '+e.stack.slice(0,600)));p.on('console',m=>['error','warning'].includes(m.type())&&!/GPU stall|swiftshader|GL Driver|ERR_FAILED/i.test(m.text())&&errs.push(m.type()+' '+m.text().slice(0,900)));
await p.addInitScript(()=>{Element.prototype.requestFullscreen=()=>Promise.resolve();localStorage.setItem('gate-ok','e39eef82f61b21e2e7f762fcc4307358f165757f2e77ec855d6992f7e0191932')});
await p.goto(`http://localhost:${srv.address().port}/`);
try{await p.waitForFunction(()=>window.__adv&&__adv.k.mode==='menu',null,{timeout:60000})}catch{console.log('시작 실패',await p.evaluate(()=>document.getElementById('ld')?.textContent),errs.join('\n'));await b.close();srv.close();process.exit(1)}
await p.evaluate(()=>{window.A=__adv;window.wait=t=>new Promise(r=>setTimeout(r,t));document.getElementById('instB')?.remove();
 window.enter=async(z,d,cls='k')=>{if(A.k.mode!=='menu')A.goHome();if(!A.AD.name)A.advPickName('시험',cls);for(const q in A.AD.mx)A.AD.mx[q]=25;A.zonePick(z);await A.zoneSet(z);A.goFloor(d);for(let i=0;i<200&&A.k.mode!=='play';i++)await wait(50)};
 window.room=async(kind,r=0,u=0)=>{A.Me.length=0;A.k.queue.length=0;A.MAP.rooms.forEach(m=>{m.clear=1;m.seen=1});for(let a in A.Xo)for(let o of A.Xo[a])o.on=false,o.a.obj.visible=false;let m=typeof kind==='number'?A.MAP.main[kind]:A.MAP.rooms.find(m=>m.kind===kind);const q=A.tn(m.r+r,m.u+u);A.T.x=q.x;A.T.z=q.z;A.T.hp=A.ne.hp;A.k.room=m.id;for(let i=0;i<24;i++)A.Wg(1/20);return [m.kind,m.fl,m.shape,A.MAP.rooms.map(m=>m.fl).join('')]}});
await p.addScriptTag({path:__dirname+'/story_test.js'});
for(const s of S){const t0=Date.now();if(s.w)await p.setViewportSize({width:s.w,height:s.h});let r;try{r=await p.evaluate('(async()=>{'+s.js+'})()')}catch(e){r='오류 '+e.message.slice(0,500)}
 await p.waitForTimeout(s.t??600);if(s.n)await p.screenshot({path:OUT+s.n+'.png'});console.log(s.n||'-',JSON.stringify(r),((Date.now()-t0)/1000).toFixed(1)+'초')}
console.log('오류',errs.length,[...new Set(errs)].slice(0,8).join('\n'));await b.close();srv.close()})();
