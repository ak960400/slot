// node drv.js <root> <script.js> : 페이지를 띄우고 스크립트를 돌린다
const {chromium}=require('/opt/npm-tools/node_modules/playwright'),http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(process.argv[2],'dist/test');const code=fs.readFileSync(process.argv[3],'utf8');
const T={html:'text/html',js:'text/javascript',webp:'image/webp',png:'image/png',glb:'model/gltf-binary',jpg:'image/jpeg'};
(async()=>{const srv=http.createServer((q,r)=>{let p=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(p.endsWith('/'))p+='index.html';fs.readFile(p,(e,b)=>{r.writeHead(e?404:200,{'content-type':T[p.split('.').pop()]||'application/octet-stream'});r.end(b)})}).listen(0);
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']});
const c=await b.newContext({viewport:{width:+(process.env.W||420),height:+(process.env.H||560)},hasTouch:true,serviceWorkers:'block'}),p=await c.newPage(),errs=[];p.setDefaultTimeout(0);
await c.route(/fonts\.g/,r=>r.abort());p.on('pageerror',e=>errs.push('E '+e.stack.slice(0,500)));p.on('console',m=>m.type()==='error'&&!/GPU stall|swiftshader|ERR_FAILED/i.test(m.text())&&errs.push(m.text().slice(0,400)));
await p.addInitScript(()=>{Element.prototype.requestFullscreen=()=>Promise.resolve();localStorage.setItem('gate-ok','e39eef82f61b21e2e7f762fcc4307358f165757f2e77ec855d6992f7e0191932')});
await p.goto(`http://localhost:${srv.address().port}/`);
try{await p.waitForFunction(()=>window.__adv&&__adv.k.mode==='menu',null,{timeout:120000})}catch{console.log('시작 실패',errs.join('\n'));process.exit(1)}
await p.evaluate(()=>{window.A=__adv;window.wait=t=>new Promise(r=>setTimeout(r,t));document.getElementById('instB')?.remove();window.ORAF=window.requestAnimationFrame});
for(const f of ['sim.js','wall.js'])await p.addScriptTag({path:path.join(process.argv[2],'tools',f)});
await p.exposeFunction('shot',async n=>{await p.screenshot({path:'/home/claude/shots/'+n+'.png'})});await p.exposeFunction('size',async(w,h)=>{await p.setViewportSize({width:w,height:h})});await p.exposeFunction('log',s=>console.log(s));
fs.mkdirSync('/home/claude/shots',{recursive:true});
let r=await p.evaluate('(async()=>{'+code+'})()');console.log(typeof r==='string'?r:JSON.stringify(r));console.log('오류',errs.length,[...new Set(errs)].slice(0,6).join('\n'));await b.close();srv.close();process.exit(0)})().catch(e=>{console.log('ERR',e.message.slice(0,800));process.exit(1)});
