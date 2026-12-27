    /* ===== (12-26 되살림) 원래 주인공 그림 장면: 2차의 첫 화면·가방·자랑 카드 그림을 다시 쓴다. 사장님이 3D 인형이 촌스럽다고 하셔서.
       3D 배우(cast)는 원정 동료와 그림이 안 될 때만 쓴다 ===== */
    var MSC2 = [["bg_s1", "k"], ["bg_s3", "m"], ["bg_s2", "r"], ["bg_s5", "k"], ["bg_s4", "m"], ["bg_s1", "r"]], msJ = 0, msK2 = "";
    function martPut(bg, c) {
        t3Set(bg, c);
        let key = bg + c; if (msK2 === key) return; msK2 = key; let M = Dt("mart"), d = document.createElement("div"); d.className = "ms"; d.innerHTML = `<i style="background-image:url(${aURL(bg)})"></i><b class="h${c}" style="background-image:url(${aURL("hr_" + c)})"></b>`;
        for (let o of M.querySelectorAll(".ms")) o.classList.add("off"), setTimeout(() => o.remove(), 1300); M.insertBefore(d, M.querySelector(".fog"))
    }
    var martSet = c => { if (!CLS[c]) c = "k"; let v = AD.view; if (v === "names" && nmSel >= 0 && advNames()[nmSel]) { let d = advRead(advNames()[nmSel]) || {}, x = topCls(d)[0]; return martPut(t3Bg(x), x) } if (v === "new") return martPut(t3Bg(ncSel), ncSel); if (!v || v === "start" || v === "names") return martPut(...MSC2[msJ % MSC2.length]); martPut(t3Bg(c), c) }, t3On = () => !!(TSC.gl && TSC.cur);
    setInterval(() => { if (k.mode === "menu" && (!AD.view || AD.view === "start") && !document.hidden && Dt("stn").hidden) msJ++, martSet("k") }, 8000);
    setTimeout(() => { for (let [a, b] of MSC2) for (let n of [a, "hr_" + b, "hd_" + b]) new Image().src = aURL(n) }, 5000);
    /* ===== 첫 화면 입체 장면: 장소와 인물 그림에 깊이를 줘서 실시간으로 그린다 =====
       기울이거나 손가락으로 밀면 시점이 돌고, 무기의 빛이 갑옷을 비추고, 안개와 불티가 인물 앞뒤로 지난다.
       그릴 수 없는 기기에서는 98_hub.js의 그림 화면이 그대로 나온다 */
    var TSC = {on: 0, gl: null, a: 0, st: 0, x: 0, y: 0, tx: 0, ty: 0, last: -9e9, t: 0, q: 1, slow: 0, want: null, cur: null, hero: 0, tex: {}};
    // 인물마다: 화면 가운데로 올 곳, 무기 빛의 자리와 색
    var T3H = {k: [.60, .15, .64, 1, .48, .16], m: [.49, .475, .08, .35, .66, 1], r: [.50, .90, .475, .45, 1, .72]};
    var T3F = `precision highp float;varying vec2 v;uniform sampler2D B,H,D;uniform vec2 R,W;uniform float t,A,S,O,P;uniform vec4 K;uniform vec4 L,E;uniform vec3 C;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n2(p);p=p*2.03+7.1;a*=.5;}return s;}
vec3 bits(vec2 p,float sc,float sp,float sz,vec3 c,float up){vec2 q=p*sc;q+=vec2(sin(t*.35+q.y*.6)*.35,up*t*sp);vec2 i=floor(q),f=fract(q)-.5;float r=h1(i+sc);vec2 o=vec2(h1(i+3.7),h1(i+9.1))*.7-.35;float d=length((f-o)*vec2(1.,.8));float tw=.55+.45*sin(t*(2.+r*4.)+r*40.);return c*step(.52,r)*tw*smoothstep(sz,sz*.15,d);}
void main(){vec2 u=v,as=vec2(R.x/R.y,1.);vec2 c=u-.5;
/* 장소: 가운데 먼 곳을 두고 가장자리일수록 가깝다 */
float br=R.x/R.y/1.7778;vec2 bs=br>1.?vec2(1.,1./br):vec2(br,1.);vec2 vp=vec2(.5,.56);float r=length((u-vp)*vec2(.8,1.));float nz=smoothstep(.02,.72,r);
vec2 bu=.5+(u-.5)*bs*(.93-S*.05);bu+=W*vec2(.05,.03)*(nz-.25)*vec2(-1.,1.);bu+=(u-vp)*bs*(-.05*nz*(.5+.5*sin(t*.11)));
vec3 b=texture2D(B,bu).rgb;b=pow(b,vec3(.86))*mix(.95,.62,nz);
vec2 lp=K.xy+vec2(L.x,L.y)*K.zw;float ld=length((u-lp)*as);float fl=.82+.18*sin(t*7.3)*sin(t*3.1+1.)+.1*sin(t*17.);
b+=b*C*fl*1.5*exp(-ld*ld*9.);
float f1=fb(vec2(u.x*as.x*2.6+t*.05+W.x*.12,u.y*3.4-t*.02));float low=smoothstep(.62,.12,1.-u.y+.0);
float fogB=smoothstep(.38,.85,f1)*smoothstep(.15,.95,u.y);b=mix(b,vec3(.34,.43,.52),fogB*.42);
/* 뒤쪽 눈과 불티 */
vec2 pp=(u-.5)*as;b+=bits(pp-W*.02,16.,.7,.10,vec3(.55,.68,.8),-1.)*.6;b+=bits(pp-W*.04,10.,.9,.09,C,1.)*.8;
vec3 col=b;
/* 인물: 깊이를 따라가며 시점을 옮긴다 */
if(O>.002){vec2 p0=(u-K.xy)/K.zw,vd=W*vec2(.036,.018);p0.x+=(1.-O)*.22*P;vec2 p=p0;float d=.5;
float z=1.,z0=1.;for(int i=0;i<18;i++){p=p0+vd*(z-.5)*vec2(-1.,1.);d=texture2D(D,clamp(p,0.,1.)).r;if(d>=z)break;z0=z;z-=.056;}
for(int i=0;i<4;i++){float zm=(z+z0)*.5;vec2 q=p0+vd*(zm-.5)*vec2(-1.,1.);if(texture2D(D,clamp(q,0.,1.)).r>=zm){z=zm;p=q;}else z0=zm;}d=z;
p.x+=sin(t*.9+p.y*5.)*.0035*smoothstep(.55,.25,d);p.y+=sin(t*1.25)*.0022*smoothstep(.9,.1,p.y);
if(p.x>-.02&&p.x<1.02&&p.y>0.&&p.y<1.){vec3 m=texture2D(D,p).rgb;vec2 e=vec2(1./440.,1./338.);
float hx=texture2D(D,p+vec2(e.x*2.,0)).r-texture2D(D,p-vec2(e.x*2.,0)).r,hy=texture2D(D,p+vec2(0,e.y*2.)).r-texture2D(D,p-vec2(0,e.y*2.)).r;
vec3 h=texture2D(H,p).rgb;float lu=dot(h,vec3(.3,.59,.11));vec2 g=vec2(dot(texture2D(H,p+vec2(e.x,0)).rgb-texture2D(H,p-vec2(e.x,0)).rgb,vec3(.33)),dot(texture2D(H,p+vec2(0,e.y)).rgb-texture2D(H,p-vec2(0,e.y)).rgb,vec3(.33)));
vec3 N=normalize(vec3(-hx*5.-g.x*2.2,-hy*5.-g.y*2.2,1.));
vec3 l1=vec3((L.xy-p)*vec2(1.3,1.),.28);float a1=1./(1.+dot(l1,l1)*7.);float d1=max(dot(N,normalize(l1)),0.);
vec3 l2=normalize(vec3(sin(t*.45)*.9+W.x*1.2,-.75+W.y*.4,.62));float d2=max(dot(N,l2),0.);float s2=pow(max(dot(N,normalize(l2+vec3(0,0,1.))),0.),26.);
vec3 hc=pow(h,vec3(.9))*(.74+.62*d2)+h*C*d1*a1*2.6*fl+vec3(.75,.85,1.)*s2*lu*1.1;
float ed=m.g*(1.-smoothstep(.55,1.,texture2D(D,p+vec2(.005*sign(sin(t*.45)+.01),-.007)).g));hc+=vec3(.42,.58,.8)*ed*(.12+lu*1.1);
float al=m.g*O*smoothstep(1.,.86,p.y)*smoothstep(-.02,.03,p.x)*smoothstep(1.02,.96,p.x);
/* 장비 등급의 빛: 윤곽을 따라 번진다 */
if(E.a>.01){float au=0.;for(int i=0;i<8;i++){float an=float(i)*.7854;vec2 o=vec2(cos(an),sin(an))*vec2(.768,1.);float wv=.7+.3*sin(t*2.2+p.y*13.+an*2.);au+=texture2D(D,clamp(p+o*.016,0.,1.)).g*.5+texture2D(D,clamp(p+o*.042*wv+vec2(0.,.012),0.,1.)).g*.5;}au/=8.;float bd=length((p-vec2(L.z,.42))*vec2(1.3,1.));col+=E.rgb*E.a*(au*.95*(1.-al)+.34*exp(-bd*bd*7.))*O;hc+=E.rgb*E.a*ed*1.1;}
/* 발밑 그림자와 몸 뒤 어둠 */
float sh=texture2D(D,clamp(p+vec2(-.018,-.02)-W*.02,0.,1.)).g;col*=1.-.45*sh*(1.-al)*O;
col=mix(col,hc,al);col+=h*m.b*O*(1.25+.6*sin(t*5.+p.y*24.+p.x*9.))*smoothstep(1.,.9,p.y);}
float gl=exp(-ld*ld*70.)*.55+exp(-ld*ld*14.)*.17;col+=C*gl*fl*O;}
/* 앞쪽 안개와 큰 불티: 인물보다 크게 움직인다 */
float f2=fb(vec2(u.x*as.x*1.7-t*.075-W.x*.42,u.y*2.6+t*.02));float ff=smoothstep(.40,.88,f2)*smoothstep(P>1.5?.55:.38,.72,u.y);col=mix(col,vec3(.40,.48,.56),ff*.5);
col+=bits(pp-W*.10,5.5,.55,.034,C*1.5,1.)*O;col+=bits(pp-W*.17,3.1,.42,.10,vec3(.5,.62,.74),-1.)*.32;
col*=1.-.42*dot(c,c)*1.6;col=col*(1.+.16*col)/(1.+.10*col*col);col+=(h1(u*R+fract(t))-.5)*.018;gl_FragColor=vec4(col*A,1.);}`;
    function t3Init() {
        if (TSC.gl || TSC.bad) return !!TSC.gl; let c = document.createElement("canvas"), g = c.getContext("webgl", {alpha: !1, antialias: !1, depth: !1, powerPreference: "high-performance"}); if (!g) return TSC.bad = 1, !1;
        let sh = (t, s) => { let o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(o)); return o };
        try { let p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, "attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}")); g.attachShader(p, sh(g.FRAGMENT_SHADER, T3F)); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw Error(g.getProgramInfoLog(p)); g.useProgram(p); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); let a = g.getAttribLocation(p, "a"); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, !1, 0, 0); TSC.u = {}; for (let n of "BHDRWtASOPKLCE") TSC.u[n] = g.getUniformLocation(p, n); g.uniform1i(TSC.u.B, 0); g.uniform1i(TSC.u.H, 1); g.uniform1i(TSC.u.D, 2) } catch (e) { console.warn(e); TSC.bad = 1; return !1 }
        c.id = "t3"; c.addEventListener("webglcontextlost", () => { TSC.bad = 1; TSC.gl = null; c.remove(); Dt("mart").classList.remove("gl") }); TSC.gl = g; TSC.c = c; let M = Dt("mart"); M.insertBefore(c, M.firstChild); return !0
    }
    // 그림을 받아 올린다. 한 번 받은 것은 다시 쓴다
    var t3Tex = n => TSC.tex[n] = TSC.tex[n] || new Promise((ok, no) => { let i = new Image(); i.onload = () => { let g = TSC.gl; if (!g) return no(); let x = g.createTexture(); g.activeTexture(g.TEXTURE3); g.bindTexture(g.TEXTURE_2D, x); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, i); for (let [a, b] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, a, b); ok(x) }; i.onerror = () => { delete TSC.tex[n]; no() }; i.src = aURL(n) });
    async function t3Set(bg, c) { let key = bg + c; if (TSC.want === key || !t3Init()) return; TSC.want = key; try { let L = await Promise.all([t3Tex(bg), t3Tex("hr_" + c), t3Tex("hd_" + c)]); if (TSC.want === key) TSC.next = {L, c, key} } catch { if (TSC.want === key) TSC.want = null } }
    addEventListener("pointermove", e => { if (k.mode !== "menu" && !(k.mode === "bag" && e.target.closest && e.target.closest("#dw"))) return; TSC.tx = (e.clientX / innerWidth - .5) * 2; TSC.ty = (e.clientY / innerHeight - .5) * 2; TSC.last = performance.now() }, {passive: !0});
    addEventListener("deviceorientation", e => { if (k.mode !== "menu" && k.mode !== "bag" || e.gamma == null) return; let a = (screen.orientation && screen.orientation.angle || 0) * Math.PI / 180, g = e.gamma, b = e.beta; if (TSC.g0 === void 0) TSC.g0 = g, TSC.b0 = b; TSC.g0 += (g - TSC.g0) * .01; TSC.b0 += (b - TSC.b0) * .01; let x = (g - TSC.g0) / 16, y = (b - TSC.b0) / 16; if (Math.abs(x) + Math.abs(y) < .04) return; TSC.tx = po(x * Math.cos(a) + y * Math.sin(a), -1.2, 1.2); TSC.ty = po(y * Math.cos(a) - x * Math.sin(a), -1.2, 1.2); TSC.last = performance.now() });
    // 장비 등급의 빛: 네 번째로 좋은 장비의 등급 색, 강화가 높을수록 세다
    var t3Aura = (col, s) => { let c = new yt(col); return [c.r, c.g, c.b, s] }, t3Gear = () => { let L = Object.values(T.eq).filter(Boolean).sort((a, b) => b.q - a.q), i = L[3]; if (!i || i.q < 1) return [0, 0, 0, 0]; let e = L.reduce((a, x) => a + (x.e || 0), 0) / 10; return t3Aura(advCol(i), [0, .3, .5, .8, .5, 1][i.q] * (.75 + Math.min(15, e) * .045)) };
    var t3Bg = c => k.zone === "c" ? "bg_s" + (1 + "kmr".indexOf(c)) : "bg_" + k.zone + "0", t3In = () => k.mode === "bag" && !Dt("bag").classList.contains("fold");
    var t3Up = () => t3In() && !document.hidden || k.mode === "menu" && !document.hidden && !Dt("menu").hidden && Dt("stn").hidden && Dt("sty").hidden;
    var T3R = matchMedia("(prefers-reduced-motion:reduce)");
    function t3Draw(now) {
        requestAnimationFrame(t3Draw); let g = TSC.gl; if (!g || !t3Up()) { TSC.p = 0; return } let dt = Math.min(.05, TSC.p ? (now - TSC.p) / 1e3 : .016); TSC.slow = TSC.p && now - TSC.p > 30 ? TSC.slow + 1 : Math.max(0, TSC.slow - .5); TSC.p = now; if (TSC.slow > 40 && TSC.q > .5) TSC.q *= .8, TSC.slow = 0; TSC.t += dt * (T3R.matches ? .25 : 1);
        if (TSC.next) { TSC.a = TSC.cur ? Math.max(0, TSC.a - dt * 2.6) : 0; if (TSC.a <= 0) { TSC.cur = TSC.next; TSC.next = null; TSC.hero = 0; TSC.st = 0; TSC.L = [...TSC.cur.L] } } else if (TSC.cur) TSC.a = Math.min(1, TSC.a + dt * 1.6);
        if (!TSC.cur) return; let M = Dt("mart"); if (!TSC.on) TSC.on = 1, M.classList.add("gl"); TSC.st += dt;
        let bag = k.mode === "bag", hs = bag ? Dt("dw") : M, W = innerWidth, H = innerHeight, d = Math.min(devicePixelRatio || 1, 1.6) * TSC.q, c = TSC.c; if (c.parentNode !== hs) hs.insertBefore(c, hs.firstChild); if (bag) { W = hs.clientWidth; H = hs.clientHeight; if (W < 20 || H < 60) return }
        let w = Math.round(W * d), h = Math.round(H * d); if (c.width !== w || c.height !== h) c.width = w, c.height = h, g.viewport(0, 0, w, h);
        let show = bag || ["start", "names", "new", "home", "pin"].includes(AD.view) || !AD.view; TSC.hero = po(TSC.hero + (show ? dt * 1.5 : -dt * 4), 0, 1); let o = 1 - Math.pow(1 - TSC.hero, 3);
        // 만지지 않으면 스스로 천천히 둘러본다
        let idle = po((now - TSC.last - 1200) / 1500, 0, 1), sx = Math.sin(TSC.t * .5) * .8, sy = Math.sin(TSC.t * .37 + 1) * .45, e = 1 - Math.exp(-dt * 5); TSC.x += (TSC.tx * (1 - idle) + sx * idle - TSC.x) * e; TSC.y += (TSC.ty * (1 - idle) + sy * idle - TSC.y) * e;
        t3Paint(w, h, W, H, TSC.cur.L, TSC.cur.c, bag, TSC.a, o, bag ? t3Gear() : AD.view === "home" ? (a => [a[0], a[1], a[2], a[3] * .55])(t3Gear()) : [0, 0, 0, 0])
    }
    function t3Paint(w, h, W, H, L, cl, box, al, o, au) {
        let g = TSC.gl, q = T3H[cl], wide = !box && W > H, hh = box ? Math.min(H * 1.16, W * 1.5) : wide ? H * 1.1 : Math.min(H * .60, W * 1.32), hw = hh * 1172 / 900, st0 = !box && AD.view === "start", cx = wide && !st0 ? W * .72 : W * .5, top = box ? H * .085 : st0 ? (wide ? H * .17 : H * .24) : wide ? -H * .03 : H * .145, u = TSC.u;
        g.uniform2f(u.R, w, h); g.uniform2f(u.W, TSC.x, TSC.y); g.uniform1f(u.t, TSC.t); g.uniform1f(u.A, al); g.uniform1f(u.S, Math.min(1, TSC.st / 14)); g.uniform1f(u.O, o); g.uniform1f(u.P, wide ? 2 : 1); g.uniform4f(u.K, (cx - q[0] * hw) / W, top / H, hw / W, hh / H); g.uniform4f(u.L, q[1], q[2], q[0], 0); g.uniform3f(u.C, q[3], q[4], q[5]); g.uniform4f(u.E, ...au);
        L.forEach((x, i) => { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, x) }); g.drawArrays(g.TRIANGLES, 0, 3)
    }
    // 자랑 카드: 같은 장면을 한 장 찍는다
    async function t3Shot(ctx, w, h, au) {
        if (!t3Init()) return !1; let c = T.cls, L; try { L = await Promise.all([t3Tex(t3Bg(c)), t3Tex("hr_" + c), t3Tex("hd_" + c)]) } catch { return !1 }
        let g = TSC.gl, cv = TSC.c, x = TSC.x, y = TSC.y; if (!g) return !1; cv.width = w; cv.height = h; g.viewport(0, 0, w, h); TSC.x = .35; TSC.y = -.1; t3Paint(w, h, w, h, L, c, 1, 1, 1, au); TSC.x = x; TSC.y = y; ctx.drawImage(cv, 0, 0); cv.width = 1; return !0
    }
    requestAnimationFrame(t3Draw);
