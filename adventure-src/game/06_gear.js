    /* ===== 착용 모습 (3D) ===== */
    var advRM = {}, advGM = {}, advThumb = {}, advTR = null, advDK = null, advDS = null, advDC = null, advYaw = .35, advSpin = 0;
    var advMat = (h, e = 0, m = .55, r = .38) => { let k0 = h + "_" + e; if (!advGM[k0]) { let x = new Ne({color: h, roughness: r, metalness: m, flatShading: !0}); if (e) x.emissive.set(h), x.emissiveIntensity = e; advGM[k0] = x } return advGM[k0] };
    var advCone = (r, h, n = 6) => new ei(0, r, h, n), advRing = (R, r, n = 18) => new Hs(Array.from({length: 7}, (_, i) => new at(R + Math.cos(i / 6 * Math.PI * 2) * r, Math.sin(i / 6 * Math.PI * 2) * r)), n);
    function advPal(q, set, an) {
        if (q === 4) return [[[0x1c2f2a, 0xb8964a, 0x2fe070], [0x14262e, 0x86b8b0, 0x30ffb0], [0xb8b29c, 0xc9a040, 0x7affa0]][set], 1.5].flat();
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
            if (q === 4) { let F = set === 1 ? 4 : 3; both(d => { for (let i = 0; i < F; i++) add("head", advCone(.05, .46 - i * .08, 4), d * (.36 + i * .07), 1.86 - i * .09, -.08 - i * .06, i ? 1 : 2, -.35, 0, d * (-.35 - i * .28)) }); add("head", advRing(.37, .035, 16), 0, 1.58, 0, 1); add("head", new Ci(.07, 0), 0, 1.66, .4, 2) }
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
    // 장비 조각 이름: 부위_단계_재질 (0 몸판, 1 테두리는 매직부터, 2 보석은 유니크부터, 3 뿔·깃은 에픽·세트)
    function advDress(K, eq) {
        let O = K.obj, R0 = advRM[K.cls0 || "k"];
        (K.gear || []).forEach(m => m.removeFromParent()); K.gear = [];
        O.traverse(m => {
            if (!m.isMesh) return; let x = /^([a-z])_(\d)_(metal|trim|glow)/.exec(m.name);
            if (!x) { if (m.name === "bootbase") m.visible = !eq.f; return }
            let it = eq[x[1]], n = +x[2], q = it ? it.q : x[1] === "w" ? 0 : -1; m.visible = q >= 0 && n <= Math.min(3, q); if (!m.visible) return;
            let p = advPal(q, it && it.set, it && it.an), c = x[3] === "glow" ? p[2] || p[1] : x[3] === "trim" ? n === 3 && q === 3 && !it.an ? 0xb84a18 : p[1] : p[0], M = m.material;
            if (!it) c = 0x6a625a; if (x[1] === "w" && x[3] === "metal") c = [0x9a948c, 0xb4c0e0, 0xd8cda8, 0x5a4038, 0x8aa8a0][q];
            M.color.set(c); M.emissive.set(x[3] === "glow" && p[3] ? p[2] : n && q >= 3 ? p[1] : 0); M.emissiveIntensity = x[3] === "glow" ? p[3] || 0 : .22; M.userData.e0 = M.emissive.clone()
        });
        // 에픽 오라와 6세트 날개
        let st = advSets(eq), full = st.findIndex(n => n >= 6), ep = Object.values(eq).filter(i => i && i.q === 3).length, an = Object.values(eq).some(i => i && i.an);
        if (full >= 0) { let sh = new Dr([[0, 0], [.5, .55], [1.25, .8], [1.05, .45], [1.3, .3], [.95, .1], [1.05, -.15], [.6, -.2], [.2, -.35]].map(a => new at(...a))), C = new yt(SETS[full].h).multiplyScalar(1.5);
            for (let d of [1, -1]) { let m = new $t(new Fs(sh), new Ae({color: C, transparent: !0, opacity: .5, side: Ze, depthWrite: !1, blending: $n})); m.scale.set(d * 1.05, 1.05, 1); m.position.set(d * .1, 1.55, -.3); m.rotation.y = d * .45; m.updateMatrix(); m.matrix.premultiply(R0.chest); m.matrixAutoUpdate = !1; m.frustumCulled = !1; Zo(O, "chest").add(m); K.gear.push(m) } }
        if (ep) { let m = new $t(new ni(2.6, 2.6).rotateX(-Math.PI / 2), new we({transparent: !0, depthWrite: !1, blending: $n, uniforms: {t: qr, a: {value: Math.min(1, .35 + ep * .1)}, c: {value: an ? new yt(1.5, .95, .2) : new yt(1.5, .42, .06)}}, vertexShader: "varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying vec2 v;uniform float t,a;uniform vec3 c;void main(){float d=length(v),g=atan(v.y,v.x);float r=smoothstep(.62,.8,d)*(1.-smoothstep(.8,1.,d));r*=.55+.45*sin(g*6.+t*2.);r+=.25*(1.-smoothstep(0.,.9,d));gl_FragColor=vec4(c,clamp(r*a,0.,1.));}"})); m.position.y = .05; m.frustumCulled = !1; O.add(m); K.gear.push(m) }
    }
    function advStage() {
        advDS = new Rs; advDS.background = new yt(0x120a12); advDS.fog = new Cs(0x120a12, 7, 15);
        advDS.add(new Zs(0xb8c4ff, 0x6a2a18, 1.7)); let d = new No(0xfff0dc, 3); d.position.set(2.5, 4, 4); let r = new No(0xff7a3a, 2.6); r.position.set(-3, 2.5, -3); let l = new No(0x8a7cff, 1.6); l.position.set(3.5, 1.5, -2); advDS.add(d, r, l);
        let P = new $t(new ei(1.15, 1.35, .22, 28), new Ne({color: 0x3a2a30, roughness: .7, metalness: .3, flatShading: !0})); P.position.y = -.12;
        let R = new $t(advRing(1.16, .03, 40), new Ae({color: new yt(1.8, .75, .25)})); R.position.y = -.01; advDS.add(P, R);
        advDC = new Ve(30, 1, .1, 40); advDoll("k")
    }
    function advDoll(c) { if (advDK && advDK.cls === c) return; if (advDK) advDS.remove(advDK.obj); advDK = Yo.hero(c); advDK.cls = c; advDS.add(advDK.obj); advDK.play("Idle"); advDK.update(.4) }
    function advDollCam(asp) { let D0 = Math.max(5.6, 4.3 / asp); advDC.aspect = asp; advDC.position.set(0, 1.55, D0); advDC.lookAt(0, 1.08, 0); advDC.updateProjectionMatrix() }
    function advDollDraw(dt) {
        let e = document.getElementById("doll").getBoundingClientRect(); advDK.update(dt); if (!advDrag) advYaw += (advSpin *= Math.exp(-3 * dt)) * dt; advDK.obj.rotation.y = advYaw;
        Pi.setRenderTarget(null); Pi.setScissorTest(!1); Pi.setViewport(0, 0, Oi, di); Pi.setClearColor(0x0c0709, 1); Pi.clear();
        if (e.width < 10) return; let y = di - e.bottom; advDollCam(e.width / e.height); Pi.setViewport(e.left, y, e.width, e.height); Pi.setScissor(e.left, y, e.width, e.height); Pi.setScissorTest(!0); Pi.render(advDS, advDC); Pi.setScissorTest(!1); Pi.setViewport(0, 0, Oi, di)
    }
    function advTRget() { if (!advTR) { advTR = new Lf({antialias: !0, alpha: !0, preserveDrawingBuffer: !0}); advTR.toneMapping = Nr; advTR.toneMappingExposure = 1.3 } return advTR }

    /* ===== 그림 아이콘: ic/t0~t4.webp (4x4 칸) ===== */
    var ICV = 1, ICELL = {wk: 0, wm: 1, wr: 2, h: 3, s: 4, a: 5, g: 6, n: 7, r: 8, b: 9, p: 10, f: 11}, ICIMG = {};
    var icAt = (sheet, i) => `<span class="pic" style="background-image:url(ic/t${sheet}.webp?v=${ICV});background-position:${(i % 4) * 100 / 3}% ${(i >> 2) * 100 / 3}%"></span>`;
    var icItem = it => icAt(it.q, ICELL[it.s === "w" ? "w" + (it.wt || "k") : it.s]);
    // 덤 그림(각 장의 13~16번 칸)
    var ICX = {stone: [3, 12], potion: [3, 13], egg: [3, 14], scroll: [3, 15], gr: [4, 12], ge: [4, 13], gs: [4, 14], gt: [4, 15], gd: [2, 12], bag: [2, 13], book: [2, 14], chest: [2, 15]}, icX = n => icAt(...ICX[n]);
    var icLoad = q => ICIMG[q] || (ICIMG[q] = new Promise((r, e) => { let i = new Image; i.onload = () => r(i); i.onerror = e; i.src = `ic/t${q}.webp?v=${ICV}` }));
