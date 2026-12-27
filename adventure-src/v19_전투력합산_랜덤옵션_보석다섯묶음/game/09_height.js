    /* ===== 오르막 내리막 =====
       싸움 계산은 납작한 2D 그대로 두고, 그릴 때만 모든 꼭짓점을 그 자리의 땅 높이만큼 들어 올린다.
       높이지도는 (r,u) 1칸 간격. 그래픽카드와 hgt(x,z)가 같은 값을 읽는다.
       들어 올리지 않을 재질(바다 등)에는 material.flat0 = 1 */
    var HM = {w: 2, h: 2, r0: 0, u0: 0, st: 1, d: new Float32Array(4), lo: 0, hi: 0}, HU = {hT: {value: null}, hB: {value: null}, hK: {value: 0}};
    function hgt(x, z) {
        let M = HM, a = ((x - z) * .70711 - M.r0) / M.st, b = ((-x - z) * .70711 - M.u0) / M.st; a = Math.min(M.w - 1.001, Math.max(0, a)); b = Math.min(M.h - 1.001, Math.max(0, b));
        let i = a | 0, j = b | 0, f = a - i, g = b - j, q = j * M.w + i, d = M.d; return (d[q] * (1 - f) + d[q + 1] * f) * (1 - g) + (d[q + M.w] * (1 - f) + d[q + M.w + 1] * f) * g
    }
    // 모든 재질이 셰이더를 만들 때 한 번 지나간다 (00_three.js 의 onBeforeCompile 바로 뒤)
    function hLift(m, s) {
        if (m.flat0) return; let v = s.vertexShader, v0 = v;
        v = v.replace("#include <project_vertex>", `vec4 mvPosition=vec4(transformed,1.);
#ifdef USE_INSTANCING
mvPosition=instanceMatrix*mvPosition;
#endif
mvPosition=hUp(modelMatrix*mvPosition);mvPosition=viewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;`)
            .replace("#include <worldpos_vertex>", `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
vec4 worldPosition=vec4(transformed,1.);
#ifdef USE_INSTANCING
worldPosition=instanceMatrix*worldPosition;
#endif
worldPosition=hUp(modelMatrix*worldPosition);
#endif`)
            .replace("modelViewMatrix*vec4(position,1.)", "viewMatrix*hUp(modelMatrix*vec4(position,1.))").replace("viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.)", "viewMatrix*hUp(modelMatrix*instanceMatrix*vec4(position,1.))");
        if (v === v0) return; if (!HU.hT.value) hTex();
        s.vertexShader = `uniform highp sampler2D hT;uniform vec3 hB;uniform float hK;
float hAt(vec2 p){ivec2 n=textureSize(hT,0);vec2 g=clamp((vec2(p.x-p.y,-p.x-p.y)*.70711-hB.xy)*hB.z,vec2(0.),vec2(n)-1.001);ivec2 i=ivec2(g);vec2 f=g-vec2(i);
return hK*mix(mix(texelFetch(hT,i,0).r,texelFetch(hT,i+ivec2(1,0),0).r,f.x),mix(texelFetch(hT,i+ivec2(0,1),0).r,texelFetch(hT,i+ivec2(1,1),0).r,f.x),f.y);}
vec4 hUp(vec4 p){p.y+=hAt(p.xz);return p;}
` + v; Object.assign(s.uniforms, HU)
    }
    function hTex() { HU.hT.value && HU.hT.value.dispose(); let t = HU.hT.value = new vo(HM.d, HM.w, HM.h, 1028, 1015); t.needsUpdate = !0; HU.hB.value = new D(HM.r0, HM.u0, 1 / HM.st) }
    // 화면 밖 판정도 들어 올린 자리로
    function hBound(s) { if (!HU.hK.value) return; if (s.radius > 5) s.center.y += (HM.lo + HM.hi) / 2, s.radius += (HM.hi - HM.lo) / 2; else s.center.y += hgt(s.center.x, s.center.z), s.radius += 1 }

    // 방마다 높이 정하기: 보스 쪽으로 대체로 오르고, 옆길은 오르내린다
    function hgtPlan(M) {
        let R = M.rooms, gap = (a, b) => { let t = Math.atan2(b.u - a.u, b.r - a.r); return Math.max(4, Math.hypot(b.r - a.r, b.u - a.u) - rim(a, t) - rim(b, t + Math.PI)) }, dn = 0;
        M.main.forEach((m, i) => { if (!i) { m.h = 1.2; return } let p = M.main[i - 1], L = gap(p, m) * .3, d = m.kind === "boss" ? 3 : i > 1 && !dn && Math.random() < .3 ? -Ot(1.4, 2.2) : Ot(1.9, 3); dn = d < 0; m.h = Math.max(.3, p.h + Math.sign(d) * Math.min(Math.abs(d), L)) });
        for (let t = 0; t < 9; t++) for (let m of R) if (m.h === void 0) { let p = m.links.map(i => R[i]).find(q => q.h !== void 0); if (!p) continue; let L = gap(p, m) * .3, d = Math.min(Ot(1.5, 2.8), L); m.h = p.h > 1.9 && Math.random() < .55 ? p.h - d : p.h + d }
        for (let m of R) { let K = m.kind, a = Ot(.5, 2.6); m.hd = [Math.cos(a), Math.sin(a)]; m.ha = K === "boss" ? 0 : K === "start" ? .2 : m.rg > .5 ? .35 : Ot(.45, .8); m.hw = K === "boss" ? 0 : m.rg > .5 ? .55 : .06; m.hp = Ot(0, 6) }
        return M
    }
    // 방 안 높이: 반쯤에서 한 단 올라가는 비탈 + 자연 방은 울퉁불퉁한 언덕
    function hgtRoom(m, r, u) { let x = r - m.r, y = u - m.u; return m.h + m.ha * (2 * Ul(-3.2, 3.2, x * m.hd[0] + y * m.hd[1]) - 1) + m.hw * (Math.sin(x * .42 + m.hp) * Math.cos(y * .37 - m.hp) + .5 * Math.sin(x * .8 - y * .7 + m.hp * 2)) }
    function hgtMake(M) {
        let S = HM, st = S.st = 1; S.r0 = -52; S.u0 = -30; S.w = 105; S.h = Math.ceil(M.boss.u + 34 - S.u0); let d = S.d = new Float32Array(S.w * S.h), lo = 99, hi = -99;
        let E = M.edges.map(([a, b]) => { let t = Math.atan2(b.u - a.u, b.r - a.r), L = Math.hypot(b.r - a.r, b.u - a.u), c = Math.cos(t), s = Math.sin(t), p = rim(a, t) - .6, q = L - rim(b, t + Math.PI) + .6; if (q < p + 1) p = q = (p + q) / 2, p -= .5, q += .5; return {a, b, c, s, L, p, q, ha: hgtRoom(a, a.r + c * p, a.u + s * p), hb: hgtRoom(b, a.r + c * q, a.u + s * q)} });
        M.edges.forEach((e, i) => { let q = E[i]; e.hs = (q.hb - q.ha) / (q.q - q.p); e.hp = q.p; e.hq = q.q });
        for (let j = 0; j < S.h; j++) for (let i = 0; i < S.w; i++) {
            let r = S.r0 + i * st, u = S.u0 + j * st, W = 0, V = 0, add = (o, v) => { let w = 1 / Math.pow(.2 + Math.max(0, o), 3); W += w; V += w * v };
            for (let m of M.rooms) { let o = -rmD(m, r, u); o < 30 && add(o, hgtRoom(m, r, u)) }
            for (let e of E) { let x = r - e.a.r, y = u - e.a.u, t = x * e.c + y * e.s, n = Math.abs(y * e.c - x * e.s), o = Math.hypot(Math.max(0, n - CW), Math.max(0, e.p - t, t - e.q)); o < 30 && add(o, e.ha + (e.hb - e.ha) * Math.min(1, Math.max(0, (t - e.p) / (e.q - e.p)))) }
            d[j * S.w + i] = W ? V / W : 0
        }
        let b = new Float32Array(d); for (let j = 1; j < S.h - 1; j++) for (let i = 1; i < S.w - 1; i++) { let q = j * S.w + i; b[q] = Math.max(0, d[q] * .4 + (d[q - 1] + d[q + 1] + d[q - S.w] + d[q + S.w]) * .15) }
        S.d = b; for (let v of b) lo = Math.min(lo, v), hi = Math.max(hi, v); S.lo = lo; S.hi = hi; hTex()
    }
