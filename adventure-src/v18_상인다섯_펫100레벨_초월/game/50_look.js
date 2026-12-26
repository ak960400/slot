    /* ===== 착용 모습 (3D) ===== */
    var advRM = {}, advGM = {}, advThumb = {}, advTR = null, advDK = null, advDS = null, advDC = null, advYaw = .35, advSpin = 0;
    var advMat = (h, e = 0, m = .55, r = .38) => { let k0 = h + "_" + e; if (!advGM[k0]) { let x = new Ne({color: h, roughness: r, metalness: m, flatShading: !0}); if (e) x.emissive.set(h), x.emissiveIntensity = e; advGM[k0] = x } return advGM[k0] };
    var advCone = (r, h, n = 6) => new ei(0, r, h, n), advRing = (R, r, n = 18) => new Hs(Array.from({length: 7}, (_, i) => new at(R + Math.cos(i / 6 * Math.PI * 2) * r, Math.sin(i / 6 * Math.PI * 2) * r)), n);
    function advPal(q, set, an) {
        if (q === 4) return [...SETS[set || 0].pl, 1.5];
        if (an) return [0x3a2408, 0xffc23a, 0xffa010, 1.9];
        return [[0x7a5a40, 0x8f7a66, 0, 0], [0x7d8ea6, 0x3d56d0, 0x4a5cff, .25], [0x4a4650, 0xe0b826, 0xffc21a, .7], [0x24120e, 0xc8541a, 0xff5208, 1.6]][q]
    }
    // 부위별 조각들: [뼈, 모양, x,y,z, 회전x,y,z, 색(0 몸통 1 테두리 2 빛)]
    function advParts(s, q, set, an) {
        let L = [], big = q >= 3, add = (b, g, x, y, z, c = 0, rx = 0, ry = 0, rz = 0) => L.push([b, g, x, y, z, rx, ry, rz, c]);
        let both = f => { f(1, "l"); f(-1, "r") };
        if (s === "s") both((d, n) => {
            let S = big ? 1.25 : q === 2 ? 1.12 : 1, G = new Yi(.2 * S, 8, 5, 0, 6.29, 0, 1.75); G.scale(1.1, .85, 1.15);
            add("upperarm" + n, G, d * .36, 1.2, 0, 0, 0, 0, d * -.35);
            if (q) add("upperarm" + n, advRing(.2 * S, .025, 12).scale(1.1, 1, 1.15), d * .375, 1.19, 0, 1, 0, 0, d * -.35);
            if (q === 2) add("upperarm" + n, advCone(.06, .24), d * .46, 1.42, 0, 1, 0, 0, d * -.7);
            if (big) for (let i = 0; i < 3; i++) add("upperarm" + n, advCone(.055 - .008 * i, .4 - i * .08, 5), d * (.42 + i * .1), 1.45 - i * .1, i % 2 ? -.06 : .04, i === 1 ? 2 : 1, 0, 0, d * (-.5 - .35 * i));
            if (big) add("upperarm" + n, new Ci(.07, 0), d * .42, 1.27, .21, 2)
        });
        if (s === "h") {
            if (q === 1) add("head", advRing(.36, .03, 16), 0, 1.5, 0, 1);
            if (q === 2) { add("head", new Ai(.05, .22, .5), 0, 1.93, -.03, 1); add("head", new Ci(.05, 0), 0, 1.62, .4, 2) }
            if (q === 3) { both(d => { add("head", advCone(.085, .42, 6), d * .37, 1.8, 0, 1, 0, 0, d * -.75); add("head", advCone(.05, .32, 6), d * .53, 2.08, 0, 2, 0, 0, d * -.1) }); add("head", new Ci(.075, 0), 0, 1.68, .4, 2); add("head", advCone(.06, .34, 5), 0, 2.03, .1, 1, .3) }
            if (q === 4) { let F = 3 + set % 3 % 2; both(d => { for (let i = 0; i < F; i++) add("head", advCone(.05, .46 - i * .08, 4), d * (.36 + i * .07), 1.86 - i * .09, -.08 - i * .06, i ? 1 : 2, -.35, 0, d * (-.35 - i * .28)) }); add("head", advRing(.37, .035, 16), 0, 1.58, 0, 1); add("head", new Ci(.07, 0), 0, 1.66, .4, 2) }
        }
        if (s === "a") {
            add("chest", new Ai(.5, .34, .12), 0, 1.02, .25, 0, -.08);
            if (q) { add("chest", new Ai(.54, .045, .14), 0, 1.19, .24, 1, -.08); add("chest", new Ai(.5, .045, .14), 0, .86, .26, 1, -.08) }
            if (q >= 2) add("chest", new Ci(big ? .1 : .065, 0), 0, 1.03, .33, 2);
            if (q === 3) both(d => { for (let i = 0; i < 4; i++) add("chest", advCone(.05, (an ? 1.05 : .8) - i * .14, 4), d * (.24 + i * .13), 1.5 - i * .17, -.36, i % 2 ? 1 : 2, -.35, 0, d * (-.45 - i * .32)) });
            if (big) { both(d => { add("chest", advCone(.05, .26, 4), d * .17, 1.05, .33, 1, 0, 0, d * -1.15); add("chest", advCone(.06, .34, 5), d * .16, 1.25, -.3, 1, -.7, 0, d * -.2) }) }
        }
        if (s === "g") both((d, n) => {
            add("lowerarm" + n, new ei(.16, .125, .22, 8), d * .66, 1.11, 0, 0, 0, 0, d * 1.57);
            if (q) add("lowerarm" + n, advRing(.16, .024, 10), d * .56, 1.11, 0, 1, 0, 0, 1.57);
            if (q >= 2) add("lowerarm" + n, new Ai(.2, .05, .16), d * .68, 1.25, 0, 1);
            if (big) { for (let i = 0; i < 3; i++) add("hand" + n, advCone(.03, .16, 4), d * .92, 1.2, -.09 + i * .09, 2, 0, 0, d * -.3); add("lowerarm" + n, advCone(.05, .3, 4), d * .62, 1.31, 0, 1, 0, 0, d * .7) }
        });
        if (s === "p") both((d, n) => {
            add("upperleg" + n, new Ai(.2, .24, .08), d * .19, .5, .17, 0, -.12);
            add("upperleg" + n, new Ai(.08, .24, .24), d * .32, .5, 0, 0, 0, 0, d * .12);
            if (q) add("upperleg" + n, new Ai(.21, .035, .1), d * .19, .4, .19, 1, -.12);
            if (q >= 2) add("lowerleg" + n, new Ci(.075, 0), d * .19, .3, .16, big ? 2 : 1);
            if (big) add("upperleg" + n, advCone(.05, .24, 4), d * .38, .56, 0, 1, 0, 0, d * -1)
        });
        if (s === "f") both((d, n) => {
            add("lowerleg" + n, new ei(.16, .14, .16, 8), d * .19, .19, 0, 0);
            if (q) add("lowerleg" + n, advRing(.16, .024, 10), d * .19, .27, 0, 1);
            add("foot" + n, new Ai(.2, .09, .16), d * .19, .08, .2, q ? 1 : 0);
            if (big) { add("lowerleg" + n, advCone(.05, .26, 4), d * .36, .3, -.04, 2, 0, 0, d * -.8); add("foot" + n, advCone(.045, .18, 4), d * .19, .1, .36, 2, 1.5) }
        });
        if (s === "b") { add("hips", advRing(.3, .045, 16).scale(1.05, 1.2, .9), 0, .66, 0, 0); add("hips", new Ai(.15, .13, .07), 0, .66, .29, 1); if (q >= 2) add("hips", new Ci(.055, 0), 0, .66, .34, 2); if (big) both(d => { add("hips", new Ai(.1, .3, .03), d * .1, .47, .3, 1, -.12); add("hips", new Ci(.045, 0), d * .29, .66, .1, 2) }) }
        if (s === "n") { add("chest", advRing(.2, .022, 16), 0, 1.27, .06, 1, .5); add("chest", new Ci(big ? .085 : .055, 0), 0, 1.13, .36, q ? 2 : 0); if (big) both(d => add("chest", new Ci(.04, 0), d * .14, 1.2, .33, 2)) }
        if (s === "r") { add("handr", advRing(.07, .022, 12), -.98, 1.1, .02, 1, 0, 0, 1.57); if (q) add("handr", new Ci(big ? .065 : .04, 0), -.98, 1.21, .02, 2) }
        return L
    }
    function advGear(s, q, set, an) {      // 부위 하나를 뼈별 묶음으로
        let [c0, c1, c2, e] = advPal(q, set, an), M = [advMat(c0), advMat(c1, 0, .75, .28), c2 ? advMat(c2, e, 0, .3) : advMat(c1)];
        return advParts(s, q, set, an).map(([b, g, x, y, z, rx, ry, rz, c]) => { let m = new $t(g, M[c]); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = !0; m.userData.b = b; return m })
    }
    // 그림 입힌 주인공의 등급 색: [갑옷에 곱하는 색, 가장자리 빛, 세기]
    var HTIER = [[[1, .94, .86], 0, 0], [[.86, 1.02, 1.42], 0x4a6cff, .16], [[1.36, 1.16, .78], 0xffc040, .22], [[1.5, .92, .74], 0xff5a10, .5], null, [[1.5, .86, 1.22], 0xff3a86, .7]];
    var advTint = (h, w) => { let c = new yt(h), m = Math.max(c.r, c.g, c.b, .01); return [c.r, c.g, c.b].map(v => (1 - w) * 1.1 + w * 1.7 * v / m) };
    // 새 머리에는 옛 투구 몸통이 안 맞는다. 띠와 뿔, 보석만 쓴다
    var hatOff = (K, n) => K.cls0 !== "m" && n === 0;
    // 날개: 깃이 갈라져 끝으로 갈수록 옅어진다
    var wingM = (c, a) => new we({transparent: !0, depthWrite: !1, side: Ze, blending: $n, uniforms: {t: qr, c: {value: c}, a: {value: a}}, vertexShader: "varying vec2 v;uniform float t;void main(){v=position.xy;vec3 p=position;p.z-=pow(max(p.x,0.),1.6)*(.22+.10*sin(t*1.7));p.y+=p.x*.05*sin(t*1.7);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}", fragmentShader: "varying vec2 v;uniform float t,a;uniform vec3 c;void main(){float r=length(v),g=atan(v.y,v.x);float n=9.,k=(g+.55)/1.75*n,i=floor(k),f=fract(k)-.5;float ln=1.75-.13*abs(i-6.);float w=.46*smoothstep(0.,.5,r)*(1.-smoothstep(ln*.72,ln,r));float d=abs(f);float fe=smoothstep(w,w*.35,d)*step(0.,k)*step(k,n);float rib=smoothstep(.09,.0,d)*.9;float sh=.55+.45*sin(r*9.-t*2.4+i);float q=fe*(.32+rib+.25*sh*smoothstep(.4,1.4,r));q+=.5*smoothstep(.10,.0,abs(g-1.12))*smoothstep(1.35,.2,r);gl_FragColor=vec4(c*(.7+rib+.4*sh),clamp(q*a*smoothstep(.04,.3,r),0.,1.));}"});
    // 장비 조각 이름: 부위_단계_재질 (0 몸판, 1 테두리는 매직부터, 2 보석은 유니크부터, 3 뿔·깃은 에픽·세트)
    function advDress(K, eq) {
        let O = K.obj, R0 = advRM[K.cls0 || "k"];
        (K.gear || []).forEach(m => m.removeFromParent()); K.gear = [];
        O.traverse(m => {
            if (m.isMesh && m.userData.h2) { let L = Object.values(eq).filter(Boolean).sort((a, b) => b.q - a.q), i = L[3], M = m.material; M.emissive.set(i && lookC() ? lookC() : i && i.q > 1 ? advCol(i) : 0); M.emissiveIntensity = i && i.q > 1 ? .05 + .01 * Math.min(15, L.reduce((a, y) => a + (y.e || 0), 0) / 10) : 0; M.userData.e0 = M.emissive.clone(); return }
            if (!m.isMesh) return; let x = /^([a-z])_(\d)_(metal|trim|glow)/.exec(m.name);
            if (!x) { if (m.name === "bootbase") m.visible = !eq.f; return }
            let it = eq[x[1]], n = +x[2], q = it ? it.q : x[1] === "w" ? 0 : -1, bare = !it && "asgpf".includes(x[1]) && n <= 1; m.visible = q >= 0 && n <= Math.min(3, q) && !(x[1] === "h" && hatOff(K, n)) || bare; if (!m.visible) return;
            if (m.material.userData.tu) { let M = m.material, U = M.userData.tu, on = !!it && !bare; U.b.value = on ? 0 : 1;   // 그림 입힌 새 주인공: 등급은 살짝 물들이고 빛으로
                if (on) { let lk = lookC(), G = q === 4 ? [advTint(SETS[it.set || 0].h, .5), SETS[it.set || 0].h, .5] : it.an ? [[1.5, 1.16, .66], 0xffb020, .6] : HTIER[q], c = new yt(lk || G[1]); lk ? M.color.setRGB(...advTint(lk, .55)) : M.color.setRGB(...G[0]); U.r.value = new D(c.r, c.g, c.b).multiplyScalar(Math.max(lk ? .4 : 0, G[2]) * (1 + Math.min(15, it.e || 0) * .06)); M.emissive.set(0); M.emissiveIntensity = 0 } else { M.color.setRGB(1, 1, 1); M.emissive.set(0); M.emissiveIntensity = 0; U.r.value = new D }
                M.userData.e0 = M.emissive.clone(); return }
            if (bare) { let M = m.material; M.color.set(x[3] === "trim" ? 0x4a3c2a : {k: 0x2b2e35, m: 0x232a44, r: 0x2c3328}[K.cls0 || "k"]); M.emissive.set(0); M.emissiveIntensity = 0; M.roughness = .5; M.userData.e0 = M.emissive.clone(); return }
            let p = q === 5 ? [0x2a1a26, 0xd8a058, 0xff3a78, 2.2] : advPal(q, it && it.set, it && it.an), c = x[3] === "glow" ? p[2] || p[1] : x[3] === "trim" ? n === 3 && q === 3 && !it.an ? 0xb84a18 : p[1] : p[0], M = m.material, lk = lookC(); if (lk && it && x[3] !== "metal") c = lk;
            if (!it) c = 0x6a625a; if (x[1] === "w" && x[3] === "metal") c = [0x9a948c, 0xb4c0e0, 0xd8cda8, 0x5a4038, 0x8aa8a0, 0x4a2438][q];
            M.color.set(c); M.emissive.set(lk && it && x[3] !== "metal" ? lk : x[3] === "glow" && p[3] ? p[2] : n && q >= 3 ? p[1] : 0); M.emissiveIntensity = x[3] === "glow" ? p[3] || 0 : .22; if (it && it.e >= 5 && x[3] !== "metal") { if (x[3] === "trim" && q < 3) M.emissive.set(p[1]); M.emissiveIntensity += it.e >= 15 ? 1.3 : it.e >= 10 ? .75 : .35 } M.userData.e0 = M.emissive.clone()
        });
        // 따로 만든 장비 파일: 자리에 붙이고, 몸에 든 같은 부위 조각은 숨긴다
        for (let s of ["w", "h", "s", "a", "g", "p", "f"]) { let q = eq[s] ? Math.min(4, eq[s].q) : s === "w" ? 0 : -1, c = (K.cls0 || "k") + "_" + s, n = GEARG[c + "_" + q] ? c + "_" + q : c; if (q < 0 || !GEARG[n]) continue;
            let M = GEAR[n] || {}, [b, x, y, z] = ATTACH[M.at || {w: "hand", h: "head"}[s] || "chest"], B = Zo(O, b); if (!B) continue; let G = new pn, p = M.pos || [0, 0, 0], r = (M.rot || [0, 0, 0]).map(v => v * Math.PI / 180), R = R0[b];
            G.add(GEARG[n].clone()); G.rotation.set(...r); G.scale.setScalar(M.scale || 1); G.position.set(x + p[0], y + p[1], z + p[2]);
            if (b.slice(0, 4) !== "hand" && R) { let w = new D().setFromMatrixPosition(R.clone().invert()); G.position.add(w); G.updateMatrix(); G.matrix.premultiply(R); G.matrixAutoUpdate = !1 }
            G.traverse(m => { if (m.isMesh) m.castShadow = !0, m.frustumCulled = !1 }); B.add(G); K.gear.push(G); O.traverse(m => { if (m.isMesh && new RegExp("^" + s + "_\\d_").test(m.name)) m.visible = !1 }) }
        // 에픽 오라와 6세트 날개
        let st = advSets(eq), full = st.findIndex(n => n >= 4), ep = Object.values(eq).filter(i => i && (i.q === 3 || i.q === 5)).length, my = Object.values(eq).some(i => i && i.q === 5), an = Object.values(eq).some(i => i && i.an);
        let wg = wgOn(); if (full >= 0 || wg) { let ws = wg ? 1.25 + wg * .09 : st[full] >= SETFULL ? 1.4 : 1.05, C = new yt(wg ? WGH[wg] : SETS[full].h).multiplyScalar(1.5);
            for (let d of [1, -1]) { let m = new $t(new ni(2, 2.6, 14, 6).translate(1, .3, 0), wingM(C, .8)); m.scale.set(d * ws, ws, 1); m.position.set(d * .1, 1.55, -.3); m.rotation.y = d * .45; m.updateMatrix(); m.matrix.premultiply(R0.chest); m.matrixAutoUpdate = !1; m.frustumCulled = !1; Zo(O, "chest").add(m); K.gear.push(m) } }
        if (ep) { let m = new $t(new ni(2.6, 2.6).rotateX(-Math.PI / 2), new we({transparent: !0, depthWrite: !1, blending: $n, uniforms: {t: qr, a: {value: Math.min(1, .35 + ep * .1)}, c: {value: my ? new yt(1.6, .3, .7) : an ? new yt(1.5, .95, .2) : new yt(1.5, .42, .06)}}, vertexShader: "varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying vec2 v;uniform float t,a;uniform vec3 c;void main(){float d=length(v),g=atan(v.y,v.x);float r=smoothstep(.62,.8,d)*(1.-smoothstep(.8,1.,d));r*=.55+.45*sin(g*6.+t*2.);r+=.25*(1.-smoothstep(0.,.9,d));gl_FragColor=vec4(c,clamp(r*a,0.,1.));}"})); m.position.y = .05; m.frustumCulled = !1; O.add(m); K.gear.push(m) }
    }
    function advStage() {
        advDS = new Rs; advDS.background = new yt(0x120a12); advDS.fog = new Cs(0x120a12, 7, 15);
        advDS.add(new Zs(0xc4ccff, 0x3a2c2a, 1.7)); let d = new No(0xfff8f0, 3.4); d.position.set(2.5, 4, 4); let r = new No(0xff7a3a, 2.1); r.position.set(-3, 2.5, -3); let l = new No(0x8a7cff, 1.6); l.position.set(3.5, 1.5, -2); advDS.add(d, r, l);
        csRg = new $t(advRing(1.16, .03, 40), new Ae({color: new yt(1.8, .75, .25)})); advDS.add(csRg);
        advDC = new Ve(30, 1, .1, 40); advDoll("k")
    }
    function advDoll(c) { advDK = csCast()[c]; advDK.play("Idle"); csSolo(c) }
    /* 두 손가락 확대: 벌리면 캐릭터로 다가간다. 사냥·첫 화면은 손을 떼면 돌아오고, 장비창은 그대로 있다 */
    var ZO = {v: 1, to: 1, on: 0, d0: 1, v0: 1, hold: 0};
    { let P = new Map, dist = () => { let [a, b] = [...P.values()]; return Math.hypot(a.x - b.x, a.y - b.y) }, off = e => { let p0 = P.get(e.pointerId); if (p0 && p0.z) e.stopPropagation(); P.delete(e.pointerId); if (ZO.on && P.size < 2) ZO.on = 0, ZO.hold = .7 };
        addEventListener("pointerdown", e => { if (e.pointerType === "mouse" || e.target.closest && (e.target.closest("button,#pane,#tip,input,textarea") || e.target.closest(".lay:not(#menu)"))) return;
            for (let [i, a] of P) if (performance.now() - a.t > 2e4) P.delete(i); P.set(e.pointerId, {x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: performance.now()}); if (P.size !== 2 || !/^(play|menu|bag)$/.test(k.mode)) return;
            let f = [...P.values()][0]; if (performance.now() - f.t > 350 && Math.hypot(f.x - f.x0, f.y - f.y0) > 14) return;      // 조이스틱으로 움직이는 중이면 확대로 보지 않는다
            for (let a of P.values()) a.z = 1; ZO.on = 1; ZO.d0 = Math.max(30, dist()); ZO.v0 = ZO.v; Ko = null; Um(); advDrag = !1; e.stopPropagation() }, !0);
        addEventListener("pointermove", e => { let a = P.get(e.pointerId); if (!a) return; a.x = e.clientX; a.y = e.clientY; if (ZO.on && P.size > 1) { ZO.to = po(ZO.v0 * ZO.d0 / Math.max(30, dist()), .28, 1); e.stopPropagation() } }, !0);
        addEventListener("pointerup", off, !0); addEventListener("pointercancel", off, !0);
        addEventListener("wheel", e => { if (e.target.closest && e.target.closest("#pane,#tip,.lay")) return; ZO.to = po(ZO.to * (e.deltaY > 0 ? 1.12 : .89), .28, 1); ZO.hold = 2.5 }, {passive: !0}) }
    function zoomTick(i) { if (!ZO.on && k.mode !== "bag" && (ZO.hold -= i) < 0) ZO.to = 1; ZO.v += (ZO.to - ZO.v) * Math.min(1, i * (ZO.on ? 16 : 5)); if (ZO.to === 1 && ZO.v > .998) ZO.v = 1 }
    function advDollCam(asp) { let D0 = Math.max(5.6, 4.3 / asp), n = (1 - ZO.v) / .72, y = 1.08 + .92 * n; advDC.clearViewOffset(); advDS.fog.near = 8; advDS.fog.far = 20; advDC.aspect = asp; advDC.position.set(0, 1.55 + .5 * n, D0 * ZO.v); advDC.lookAt(0, y, 0); advDC.updateProjectionMatrix() }
    function advDollDraw(dt) {
        if (t3On()) return;     // 원래 주인공 그림 장면이 그 자리를 그린다
        csSolo(advDK.cls); csBack(dt, .62); CST.x = Math.sin(qr.value * .4) * .5;
        let e = document.getElementById("doll").getBoundingClientRect(); advDK.update(dt); if (!advDrag) advYaw += (advSpin *= Math.exp(-3 * dt)) * dt; advDK.obj.rotation.y = advYaw;
        Pi.setRenderTarget(null); Pi.setScissorTest(!1); Pi.setViewport(0, 0, Oi, di); Pi.setClearColor(0x0c0709, 1); Pi.clear();
        if (e.width < 10) return; let y = di - e.bottom; advDollCam(e.width / e.height); csCover(e.width / e.height); csFx.material.uniforms.a.value = e.width / e.height; csFx.material.uniforms.o.value = .6; Pi.setViewport(e.left, y, e.width, e.height); Pi.setScissor(e.left, y, e.width, e.height); Pi.setScissorTest(!0); Pi.render(advDS, advDC); Pi.setScissorTest(!1); Pi.setViewport(0, 0, Oi, di)
    }
    function advTRget() { if (!advTR) { advTR = new Lf({antialias: !0, alpha: !0, preserveDrawingBuffer: !0}); advTR.toneMapping = Nr; advTR.toneMappingExposure = 1.3 } return advTR }

