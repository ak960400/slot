    /* ===== 입체 무대: 첫 화면·모드 화면·가방·자랑 카드가 모두 같은 진짜 입체 캐릭터를 쓴다 =====
       cast[직업] 은 무대에 서는 배우. 원정에서는 같은 배우가 사냥터로 나간다(a.pt = 1) */
    var CST = {t: 0, s: 0, cx: 0, cy: 0, x: 0, y: 0, tx: 0, ty: 0, last: -9e9, bg: null, want: "", next: null, li: 0, all: 1, me: "k", eq: {}}, csTx = {}, csFx = null, csGr = null, csRg = null;
    var MSC = ["bg_s1", "bg_s3", "bg_s2", "bg_s5", "bg_s4"], msI = 0;
    var csBg = c => k.zone === "c" ? "bg_s" + (1 + "kmr".indexOf(c)) : "bg_" + k.zone + "0", csAll = () => ["names", "home", "cls", "pin"].includes(AD.view) || !AD.view;
    function csCast() {
        if (cast) return cast; cast = {}; RING.forEach((c, i) => { let a = cast[c] = Yo.hero(c); a.cls = c; a.sg = "-"; a.px = (i - 1) * 1.6; a.play("Idle"); a.update(.4 + i * .7); advDS.add(a.obj) });
        advDS.add(advDC);
        // 돌바닥: 가장자리로 갈수록 어둠에 묻힌다
        csGr = new $t(new ni(16, 16).rotateX(-Math.PI / 2), new we({transparent: !0, depthWrite: !1, vertexShader: "varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying vec2 v;float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}void main(){vec2 p=v*8.;float d=length(p*vec2(.8,1.));vec2 q=p*1.1;q.x+=mod(floor(q.y),2.)*.5;vec2 c=abs(fract(q)-.5);float g=smoothstep(.5,.44,max(c.x,c.y));float s=.5+.5*n(p*7.)*n(p*2.3+4.);vec3 k=mix(vec3(.012,.012,.016),vec3(.085,.078,.082)*(.6+.6*h(floor(q))),g)*s;k+=vec3(.10,.045,.015)*smoothstep(3.2,0.,d);gl_FragColor=vec4(k,smoothstep(5.2,1.6,d)*.96);}"})); csGr.position.y = -.01; csGr.renderOrder = -2; advDS.add(csGr);
        // 발밑 그림자
        for (let c of RING) { let m = cast[c].sh = new $t(new ni(1.9, 1.9).rotateX(-Math.PI / 2), new we({transparent: !0, depthWrite: !1, vertexShader: "varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying vec2 v;void main(){gl_FragColor=vec4(0.,0.,0.,.75*smoothstep(1.,.1,length(v)));}"})); m.renderOrder = -1; advDS.add(m) }
        // 떠오르는 불티와 엷은 안개: 화면에 바로 그린다
        csFx = new $t(new ni(2, 2), new we({transparent: !0, depthWrite: !1, depthTest: !1, blending: $n, uniforms: {t: qr, a: {value: 1}, w: {value: new at(0, 0)}, o: {value: 1}}, vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}", fragmentShader: "precision highp float;varying vec2 v;uniform float t,a,o;uniform vec2 w;float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}vec3 b(vec2 p,float s,float u,float z,vec3 c){vec2 q=p*s;q+=vec2(sin(t*.35+q.y*.6)*.35,-t*u);vec2 i=floor(q),f=fract(q)-.5;float r=h(i+s);vec2 e=vec2(h(i+3.7),h(i+9.1))*.7-.35;float d=length(f-e);return c*step(.6,r)*(.55+.45*sin(t*(2.+r*4.)+r*40.))*smoothstep(z,z*.1,d);}void main(){vec2 p=(v-.5)*vec2(a,1.);vec3 c=b(p-w*.02,14.,.7,.07,vec3(1.,.42,.12))+b(p-w*.06,8.,.6,.05,vec3(1.3,.55,.16))+b(p-w*.12,4.,.45,.028,vec3(1.6,.7,.2));float f=n(vec2(v.x*a*2.4-t*.07-w.x*.2,v.y*3.+t*.03))*n(vec2(v.x*a*5.+t*.05,v.y*6.));c+=vec3(.20,.24,.30)*f*smoothstep(.6,.05,v.y)*.55;gl_FragColor=vec4(c*o,1.);}"})); csFx.frustumCulled = !1; csFx.renderOrder = 99; advDS.add(csFx); return cast
    }
    var csSig = eq => SLOTS.map(s => { let i = eq[s]; return i ? [i.id, i.q, i.ep, i.set, i.an, i.e, i.wt].join() : "" }).join("|") + [AD.ext && AD.ext.lk, AD.ext && AD.ext.wh, AD.ext && AD.ext.wg];
    function csDress(c, eq) { let a = cast[c], s = csSig(eq); if (a.sg === s) return; a.sg = s; try { advDress(a, eq) } catch (e) { console.error(e) } }
    // 아직 이름을 고르기 전에는 세트를 갖춰 입은 모습을 보여 준다
    function csShow(c) { if (CST.eq[c]) return CST.eq[c]; let q = {}, S = SETS.map((s, i) => s.cl === c ? i : -1).filter(i => i >= 0), si = S[Math.random() * S.length | 0]; for (let s of SLOTS) q[s] = SETSLOTS.includes(s) ? advMake(60, 4, s, {wt: c, set: si}) : advMake(60, 3, s, {wt: c}); return CST.eq[c] = q }
    function csSet() {
        if (!advDS) return; csCast(); if (castEq) { castEq = 0; for (let c of RING) cast[c].sg = "-" } let v = AD.view, show = !v || ["names", "cls", "pin"].includes(v), was = CST.all; CST.all = csAll() ? 1 : 0; CST.me = T.cls;
        for (let c of RING) { let a = cast[c]; if (a.obj.parent !== advDS) advDS.add(a.obj), a.obj.position.set(0, 0, 0); if (CST.all || c === T.cls) csDress(c, show ? csShow(c) : c === T.cls ? T.eq : altEq(c)) }
        if (was && !CST.all) { let a = cast[T.cls]; a.play("Cheer", {loop: !1, restart: !0}); a.ch = 1.7 }
        csBgSet(show ? MSC[msI % MSC.length] : csBg(T.cls))
    }
    function csBgSet(n) { if (CST.want === n) return; CST.want = n; csTex(n).then(t => { if (CST.want === n) CST.next = t }, () => { if (CST.want === n) CST.want = "" }) }
    var csTex = n => csTx[n] = csTx[n] || new Promise((ok, no) => { let i = new Image; i.onload = () => { let t = new He(i); t.colorSpace = "srgb"; t.needsUpdate = !0; ok(t) }; i.onerror = () => { delete csTx[n]; no() }; i.src = aURL(n) });
    setInterval(() => { if (k.mode === "menu" && AD.view === "names" && !document.hidden && Dt("stn").hidden) msI++, csBgSet(MSC[msI % MSC.length]) }, 8000);
    addEventListener("pointermove", e => { if (k.mode !== "menu") return; CST.tx = (e.clientX / innerWidth - .5) * 2; CST.ty = (e.clientY / innerHeight - .5) * 2; CST.last = performance.now() }, {passive: !0});
    addEventListener("deviceorientation", e => { if (k.mode !== "menu" || e.gamma == null) return; let a = (screen.orientation && screen.orientation.angle || 0) * Math.PI / 180, g = e.gamma, b = e.beta; if (CST.g0 === void 0) CST.g0 = g, CST.b0 = b; CST.g0 += (g - CST.g0) * .01; CST.b0 += (b - CST.b0) * .01; let x = (g - CST.g0) / 16, y = (b - CST.b0) / 16; if (Math.abs(x) + Math.abs(y) < .04) return; CST.tx = po(x * Math.cos(a) + y * Math.sin(a), -1.2, 1.2); CST.ty = po(y * Math.cos(a) - x * Math.sin(a), -1.2, 1.2); CST.last = performance.now() });
    // 배경 그림을 화면 비율에 맞춰 꽉 채운다
    function csCover(A, z = .92) { let t = CST.bg; if (!t) return; let I = t.image.width / t.image.height, x = (A < I ? A / I : 1) * z, y = (A > I ? I / A : 1) * z; t.repeat.set(x, y); t.offset.set((1 - x) / 2 + CST.x * .018, (1 - y) / 2 - CST.y * .012) }
    function csBack(dt, lit) { if (CST.next) { CST.li -= dt * 2.6; if (CST.li <= 0 || !CST.bg) CST.bg = advDS.background = CST.next, CST.next = null, CST.li = 0 } else CST.li += (lit - CST.li) * Math.min(1, dt * 4); advDS.backgroundIntensity = Math.max(0, CST.li) }
    // 캐릭터가 설 자리: 화면 위 네모(가운데 x, 위, 높이, 폭)
    function csRect() {
        let W = Oi, H = di, wide = W > H, p = CST.all && document.querySelector(".pk3"); if (p) { let r = p.getBoundingClientRect(), b = p.querySelector("button span"), h = b ? b.getBoundingClientRect().height + 12 : 70; return [r.left + r.width / 2, r.top, Math.max(80, r.height - h), r.width, 1] }
        if (CST.all) return wide ? [W * .72, H * .14, H * .74, W * .54, 0] : [W / 2, H * .19, H * .33, W, 0]; return wide ? [W * .82, H * .12, H * .8, W * .34, 0] : [W / 2, H * .06, H * .30, W, 0]
    }
    function csDraw(dt) {
        if (document.hidden || !cast || !Dt("sty").hidden) return; CST.t += dt; let now = performance.now(), idle = po((now - CST.last - 1200) / 1500, 0, 1), e = 1 - Math.exp(-dt * 5); CST.x += (CST.tx * (1 - idle) + Math.sin(CST.t * .5) * .8 * idle - CST.x) * e; CST.y += (CST.ty * (1 - idle) + Math.sin(CST.t * .37 + 1) * .45 * idle - CST.y) * e;
        let [cx, top, h, w, col] = csRect(), all = CST.all, s = Math.min(h / 2.45, w / (all ? 2.95 : 1.9)), sp = col ? w / 3 / s : Math.min(1.5, w / 3 / s), cy = top + h - 1.12 * s, f = CST.s ? 1 - Math.exp(-dt * 6) : 1; CST.s += (s - CST.s) * f; CST.cx += (cx - CST.cx) * f; CST.cy += (cy - CST.cy) * f;
        RING.forEach((c, i) => { let a = cast[c], me = c === CST.me, o = a.obj, x = all ? (i - 1) * sp : me ? 0 : (i - 1 || .6) * 7, g = 1 - Math.exp(-dt * (all ? 7 : 5)); if (o.parent !== advDS) return; a.px += (x - a.px) * g; o.visible = Math.abs(a.px) < 5.4; a.sh.visible = o.visible; if (!o.visible) return; let z = all && AD.view === "home" ? me ? .3 : -.1 : 0; o.position.set(a.px, 0, z); a.sh.position.set(a.px, .005, z); o.rotation.set(0, (all ? -a.px * .13 : -.12) + CST.x * .12, 0); if (a.ch > 0 && (a.ch -= dt) <= 0) a.play("Idle", {fade: .3}); a.update(dt) });
        if (csRg) { let a = cast[CST.me], on = AD.view === "home" || !all; csRg.visible = on && a.obj.visible; csRg.position.set(a.px, .015, a.obj.position.z); csRg.scale.setScalar(.62 + .02 * Math.sin(CST.t * 2)) }
        let d = di / CST.s * 1.866, A = Oi / di; csBack(dt, all ? .8 : .5); csCover(A); csFx.material.uniforms.a.value = A; csFx.material.uniforms.w.value.set(CST.x, -CST.y); csFx.material.uniforms.o.value = all ? 1 : .55; advDS.fog.near = d + 3; advDS.fog.far = d + 16;
        advDC.aspect = A; advDC.position.set(CST.x * .5, 1.45 - CST.y * .25, d); advDC.lookAt(0, 1.05, 0); advDC.setViewOffset(Oi, di, Oi / 2 - CST.cx, di / 2 - CST.cy, Oi, di);
        if (wc) { let p = Ui.passes[0], a = p.scene, b = p.camera; p.scene = advDS; p.camera = advDC; try { Ui.render() } finally { p.scene = a; p.camera = b } } else { Pi.setRenderTarget(null); Pi.setClearColor(0x08080b, 1); Pi.clear(); Pi.render(advDS, advDC) }
    }
    // 가방: 같은 배우 한 사람만 세운다
    function csSolo(c) { for (let x of RING) { let a = cast[x]; if (a.obj.parent !== advDS) continue; a.obj.visible = a.sh.visible = x === c } let a = cast[c]; if (a.obj.parent !== advDS) advDS.add(a.obj); a.obj.visible = a.sh.visible = !0; a.obj.position.set(0, 0, 0); a.sh.position.set(0, .005, 0); if (csRg) csRg.visible = !0, csRg.position.set(0, .015, 0), csRg.scale.setScalar(.72) }
    // 자랑 카드: 배경 그림 위에 지금 모습을 크게 찍는다
    async function csShot(g, w, h, col, eq) {
        let c = T.cls, t = null; try { t = await csTex(csBg(c)) } catch { } if (t) { let i = t.image, s = Math.max(w / i.width, h / i.height); g.drawImage(i, (w - i.width * s) / 2, (h - i.height * s) / 2, i.width * s, i.height * s); g.fillStyle = "#08060a80"; g.fillRect(0, 0, w, h) }
        let G = g.createRadialGradient(w / 2, h * .52, 20, w / 2, h * .52, h * .62); G.addColorStop(0, col + "90"); G.addColorStop(1, col + "00"); g.fillStyle = G; g.fillRect(0, 0, w, h);
        csCast(); let a = cast[c], R = advTRget(), bg = advDS.background, yaw = a.obj.rotation.y; csSolo(c); a.sg = "-"; advDress(a, eq); a.play("Idle"); a.update(.4); a.obj.rotation.y = .3; csFx.visible = !1; advDS.background = null; R.setPixelRatio(1); R.setSize(w, h, !1); R.setClearColor(0, 0); R.setViewport(0, 0, w, h); let z = ZO.v; ZO.v = 1; advDollCam(w / h); ZO.v = z; R.render(advDS, advDC); g.drawImage(R.domElement, 0, 0); csFx.visible = !0; advDS.background = bg; a.obj.rotation.y = yaw; advDress(a, T.eq); castEq = 1
    }

    /* ----- 뒤로: 어느 화면이든 왼쪽 위 같은 자리. 휴대폰의 뒤로 가기도 같은 일을 한다 ----- */
    var BKM = {names: "start", new: "names", home: "names", pin: "names", cls: "names", chal: "home", zones: "chal", zone: "zones", more: "chal", raid: "chal", tr: "chal", exp: "chal", myth: "chal", hunt: "chal", rift: "chal", aby: "chal", mail: "chal", note: "more", ach: "more", look: "more", wing: "hunt"};
    document.body.insertAdjacentHTML("beforeend", '<button id="bk" hidden aria-label="뒤로"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4l-8 8 8 8M6 12h15"/></svg><span>뒤로</span></button>');
    var bkTo = () => { let v = AD.view || ""; return v === "start" ? "" : BKM[v] || (v.startsWith("mail") ? "mail" : "chal") }, bkVis = id => { let e = Dt(id); return e && !e.hidden };
    function backOne() {
        if (bkVis("adm")) return 1; if (bkVis("gd")) { let b = Dt("gd").querySelector('[data-g="x"]'); b && b.click(); return 1 } if (bkVis("brag")) { Dt("bragX").click(); return 1 } if (bkVis("tip")) { advTip(null); return 1 } if (bkVis("qm")) { qmClose(); return 1 }
        if (k.mode === "bag") { if (FL.pk) { FL.pk = null; Ic(); return 1 } advClose(); return 1 } if (SY) return 1;
        if (k.mode === "menu" && bkVis("stn")) { if (Dt("stn").querySelector('[data-x="town"]')) stTown(); else stHide(), stOn = 0, advMenu("chal"); return 1 }
        if (k.mode === "menu") { let p = bkTo(); if (!p) return 0; advMenu(p); return 1 } if (k.mode === "dead" || k.mode === "win") { goHome(); return 1 } if (k.mode === "play") { T.st !== "dead" && qmOpen(); return 1 } return 1
    }
    Dt("bk").onclick = () => { ee("click"); backOne(); bkUp() };
    function bkUp() { let on = !bkVis("adm") && !bkVis("gd") && !SY && (bkVis("brag") || bkVis("qm") || k.mode === "bag" || k.mode === "menu" && (bkVis("stn") || !!bkTo() && Dt("ldw").hidden)); if (Dt("bk").hidden === on) Dt("bk").hidden = !on }
    setInterval(bkUp, 150);
    // 누를 때마다 뒤로 갈 자리를 하나씩 쌓아 둔다(여덟까지). 브라우저는 누르지 않고 쌓은 자리를 건너뛰기 때문이다. 이름 화면에서는 자리를 다 비워, 한 번 더 누르면 나가진다
    { let H = history.state && history.state.dn | 0, out = 0, push = () => { if (H >= 8) return; try { history.pushState({dn: H + 1}, ""); H++ } catch { } };
        for (let t of ["pointerup", "keyup"]) addEventListener(t, push, {passive: !0});
        addEventListener("popstate", e => { H = e.state && e.state.dn | 0; if (out) return void (out = 0); if (backOne()) { H || push(); bkUp(); return } advNote("한 번 더 누르면 게임을 나갑니다"); if (H) out = 1, history.go(-H) });
        // 전체 화면에서는 휴대폰의 뒤로 가기가 전체 화면부터 끈다. 그것도 뒤로로 받는다
        let was = !1; document.addEventListener("fullscreenchange", () => { let f = !!document.fullscreenElement; if (was && !f && !fsOff() && /Android/.test(navigator.userAgent)) setTimeout(() => { if (!document.hidden && !document.fullscreenElement) backOne(), bkUp() }, 260); was = f }) }
    // 안내가 가리킬 칸: 화면 밖이면 보이는 곳으로 옮긴다
    var hbEl = id => () => { let e = qSel(`[data-hb="${id}"]`); if (e) { let r = e.getBoundingClientRect(); if (r.bottom > innerHeight - 96 || r.top < 70) e.scrollIntoView({block: "center"}) } return e };