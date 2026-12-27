    /* ===== 지도: 판마다 새로 만드는 갈림길 =====
       좌표는 (r, u): r은 화면 오른쪽, u는 화면 위쪽. Gn(r,u) -> 세계 좌표 [x,z], pa는 반대. */
    var MAP = {rooms: [], edges: []}, $o = [], LOCK = null, WORLD = null, CW = 3.5;
    var segD = (e, n, a, b) => { let p = b.r - a.r, f = b.u - a.u, u = Math.min(1, Math.max(0, ((e - a.r) * p + (n - a.u) * f) / (p * p + f * f))); return Math.hypot(e - a.r - p * u, n - a.u - f * u) };

    // 바닥 끝까지의 거리(안쪽이 +)
    function fi(i, t) {
        let [e, n] = pa(i, t), o = -99;
        let q = Z2(i, t); for (let s of MAP.rooms) o = Math.max(o, rmD(s, e, n) + q * (s.rg || .9));
        for (let L of MAP.edges) o = Math.max(o, CW - segD(e, n, L[0], L[1]) + q * (L.rg || .9));
        return o
    }

    function Qr(i, t) {
        let e = fi(i.x, i.z);
        if (e < t) {
            let o = fi(i.x + .25, i.z) - fi(i.x - .25, i.z), r = fi(i.x, i.z + .25) - fi(i.x, i.z - .25), s = Math.hypot(o, r) || 1, a = Math.min(t - e, .6);
            i.x += o / s * a, i.z += r / s * a
        }
        for (let n of $o) {
            if (n.off) continue;
            let o = i.x - n.x, r = i.z - n.z, s = Math.hypot(o, r), a = n.r + t;
            s < a && s > 1e-4 && (i.x += o / s * (a - s), i.z += r / s * (a - s))
        }
        if (LOCK && LOCK.parts) { let [r, u] = pa(i.x, i.z), d = rmD(LOCK, r, u); if (d < .2) { let a = rmD(LOCK, r + .1, u) - rmD(LOCK, r - .1, u), b = rmD(LOCK, r, u + .1) - rmD(LOCK, r, u - .1), s = Math.hypot(a, b) || 1; [i.x, i.z] = Gn(r + a / s * (.2 - d), u + b / s * (.2 - d)) } }
        else if (LOCK) { let [r, u] = pa(i.x, i.z), d = Math.hypot(r - LOCK.r, u - LOCK.u), m = LOCK.R - .2; if (d > m) [i.x, i.z] = Gn(LOCK.r + (r - LOCK.r) / d * m, LOCK.u + (u - LOCK.u) / d * m) }
    }

    /* 큰길: 시작 → 싸움방들 → 파수꾼 방 → 보스. 옆길: 막다른 방에 상자. */
    function genMap(d) {
        let S = 31, cell = {}, rooms = [], edges = [], ri = n => Math.random() * n | 0;
        let add = (c, w, kind) => { let m = {id: rooms.length, c, w, r: (c - 1) * S + Ot(-2, 2), u: w * S + Ot(-2, 2), R: Ot(9.6, 11.6), kind, links: [], main: 0, seen: 0, known: 0, clear: 0, wave: 0, waves: []}; cell[c + "," + w] = m; rooms.push(m); return m };
        let link = (a, b) => { if (!a.links.includes(b.id)) a.links.push(b.id), b.links.push(a.id), edges.push([a, b]) };
        let c = ri(3), w = 0, cur = add(c, 0, "start"), main = [cur], side = 0; cur.R = 9.5;
        for (; w < 4;) {
            let free = [-1, 1].map(x => c + x).filter(x => x >= 0 && x < 3 && !cell[x + "," + w]);
            if (free.length && w < 4 && side < 2 && (Math.random() < .5 || w === 3 && !side)) { c = um(free); side++ }
            else { if (w === 3) break; w++ }
            let m = add(c, w, "fight"); link(cur, m); cur = m; main.push(m)
        }
        let last = main[main.length - 1]; last.kind = "mid"; last.R = 12;
        // 옆길
        let want = 4 + ri(2);
        for (let t = 0; t < 60 && want > 0; t++) {
            let x = ri(3), y = ri(4); if (cell[x + "," + y]) continue;
            let nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => cell[(x + a) + "," + (y + b)]).filter(Boolean); if (!nb.length) continue;
            let m = add(x, y, "side"); let a = um(nb); link(a, m); want--;
            let o = nb.filter(n => n !== a && n !== last); if (o.length && Math.random() < .3) link(um(o), m)
        }
        let boss = add(c, 4, "boss"); boss.R = 17; boss.u = 3 * S + 41; boss.r = last.r + Ot(-3, 3); link(last, boss); main.push(boss);
        main.forEach(m => m.main = 1);
        let sides = rooms.filter(m => m.kind === "side"), leaf = sides.filter(m => m.links.length === 1); if (!leaf.length) leaf = [um(sides)];
        leaf.forEach((m, i) => { if (i < 2 || Math.random() < .5) m.chest = Math.random() < .15 ? 2 : 1 });
        if (Math.random() < .4) um(sides).goblin = 1;
        // 싸움 구성
        let small = () => d > 3 && Math.random() < .07 ? "srogue" : wpick(Zn0().mix), pack = n => Array.from({length: n}, small), el = () => um(["warrior", "warrior", "srogue", "srogue", "shaman", "golem"]) + "*";
        for (let m of rooms) {
            let big = d > 2 ? 1 : 0;
            if (m.kind === "start") m.waves = [["miner", d > 1 ? "husk" : "miner"]];
            if (m.kind === "fight") m.waves = [pack(5 + big), pack(6 + big)];
            if (m.kind === "side") m.waves = [[...pack(5), ...(Math.random() < .65 || m.chest ? [el()] : ["golem"])]];
            if (m.goblin) m.waves[0].push("goblin");
            if (m.kind === "mid") m.waves = [[...pack(5), "golem"], ["guard", ...pack(3)]];
            if (m.kind === "boss") m.waves = [["boss"]]
        }
        let f = main.filter(m => m.kind === "fight"); um(f).waves[1].push(el()); if (d > 6) um(f).waves[0].push(el()); if (f.length > 2) f[f.length - 1].waves[0].push("golem");
        if (drule(26)) for (let m of rooms) if (m.kind === "fight" || m.kind === "side") m.waves[0].push(el()); if (drule(28)) f[f.length - 1].waves.push(["guard", ...pack(2)]);
        let M = {rooms, edges, main, boss, start: main[0], last, d}, F = Zn0().fl; return hgtPlan(F ? dressMap(M, F) : M)
    }

    // 방 a에서 b까지 가는 길(방 번호 목록)
    function mapPath(a, ok) {
        let q = [a], from = {[a]: -1};
        for (let i = 0; i < q.length; i++) {
            let x = q[i]; if (i && ok(MAP.rooms[x])) { let p = [x]; while (from[p[0]] !== a) p.unshift(from[p[0]]); return p }
            for (let n of MAP.rooms[x].links) if (!(n in from)) from[n] = x, q.push(n)
        }
        return null
    }

    // 땅과 바다 색: 무대 표에서 넣는다
    var v3 = () => ({value: new D}), SKN = {g: {gA: v3(), gB: v3(), gC: v3(), gV: v3(), gE: v3()}, s: {sA: v3(), sB: v3(), sH: v3(), sP: {value: 1}}};
    function worldSkin(z) {
        let S = STG[z], W = WORLD, g = S.gnd, s = S.sea; for (let x of ["a", "b", "c", "v", "e"]) SKN.g["g" + x.toUpperCase()].value.set(...g[x]); for (let x of ["a", "b", "h"]) SKN.s["s" + x.toUpperCase()].value.set(...s[x]); SKN.s.sP.value = s.sp;
        W.rock.color.set(g.rock); W.rock.userData.heat.value = g.heat; W.lamp.color.setRGB(...S.lamp); W.glow.uniforms.c.value.set(...S.glow); W.lamp2.color.setRGB(...S.lamp2); W.glow2.uniforms.c.value.set(...S.glow2); W.crys.color.set(S.cry[0]); W.crys.emissive.set(S.cry[1]); W.crys.emissiveIntensity = S.cry[2]; W.envRim = S.rim; SNOW.value = S.snow || 0; W.keg && W.keg.color.set(S.keg || 16747114), W.keg && W.keg.emissive.set(S.keg ? 0x3a0a04 : 5903364)
    }
    // 한 번만: 재질과 용암 바다
    function worldInit(i, t) {
        let h = new Ne({color: 6969941, roughness: .92});
        h.onBeforeCompile = nt => {
            nt.uniforms.tN = {value: Ol}, nt.uniforms.uT = qr, Object.assign(nt.uniforms, SKN.g), nt.vertexShader = nt.vertexShader.replace("#include <common>", `#include <common>
attribute float sd;varying float vS;varying vec3 vP;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vS=sd;vP=position;`), nt.fragmentShader = nt.fragmentShader.replace("#include <common>", `#include <common>
varying float vS;varying vec3 vP;uniform sampler2D tN;uniform float uT;uniform vec3 gA,gB,gC,gV,gE;`).replace("#include <color_fragment>", `vec2 q=vP.xz*.045;vec4 n=texture2D(tN,q),n2=texture2D(tN,q*3.1+.37),n3=texture2D(tN,q*.23);
      float flat_=smoothstep(-.35,.1,vP.y);float joint=smoothstep(.02,.16,n.g);
      vec3 c=mix(gA,gB,n2.r*.75+n.b*.45);c=mix(c,gC,smoothstep(.4,.65,n3.r)*.7);
      c*=mix(1.,.38+.62*joint,flat_);c*=.92+.16*n2.a;c*=mix(.5,1.,smoothstep(-.6,.6,vS));c+=.012*smoothstep(.2,.5,n.g)*flat_;diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>", "float roughnessFactor=mix(.55,.95,n2.r);").replace("#include <normal_fragment_maps>", `{vec2 e=vec2(.004,0.);float h=smoothstep(0.,.3,n.g)*.7+n2.r*.45;float hx=smoothstep(0.,.3,texture2D(tN,q+e).g)*.7+texture2D(tN,(q+e)*3.1+.37).r*.45;float hz=smoothstep(0.,.3,texture2D(tN,q+e.yx).g)*.7+texture2D(tN,(q+e.yx)*3.1+.37).r*.45;
      normal=normalize(normal*1.0001+(viewMatrix*vec4(h-hx,0.,h-hz,0.)).xyz*1.5*flat_);}`).replace("#include <emissivemap_fragment>", `{float veins=(1.-smoothstep(.0,.06,n.g))*smoothstep(.56,.7,n3.r+.22*(1.-smoothstep(0.,3.,vS)));float pu=.7+.3*sin(uT*1.6+n.b*12.);
      totalEmissiveRadiance+=gV*veins*pu;totalEmissiveRadiance+=gE*(1.-smoothstep(-1.9,.05,vP.y))*(.5+.6*n2.r);totalEmissiveRadiance+=gE*.28*(1.-smoothstep(-.2,2.6,vS))*(.6+.5*n2.r);}`)
        };
        let g = new Ae({color: 16777215}); g.flat0 = 1;
        g.onBeforeCompile = nt => {
            nt.uniforms.tN = {value: Ol}, nt.uniforms.uT = qr, Object.assign(nt.uniforms, SKN.s), nt.vertexShader = nt.vertexShader.replace("#include <common>", `#include <common>
varying vec3 vP;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vP=(modelMatrix*vec4(position,1.)).xyz;`), nt.fragmentShader = nt.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vP;uniform sampler2D tN;uniform float uT,sP;uniform vec3 sA,sB,sH;`).replace("#include <color_fragment>", `vec2 q=vP.xz*.03;float t=uT*.012*sP;vec2 w=vec2(texture2D(tN,q*.7+t).r,texture2D(tN,q*.7-t+.4).r)-.5;
      vec4 a=texture2D(tN,q*1.15+w*.22+vec2(t,-t*.6)),b=texture2D(tN,q*2.3-w*.3-t*1.3);float crust=smoothstep(.04,.42,a.g)*smoothstep(.34,.56,b.r*.6+a.r*.5);
      float hot=1.-crust;vec3 c=mix(sA,sB,smoothstep(.12,.8,hot));c=mix(c,sH,smoothstep(.8,1.,hot)*smoothstep(.45,.75,b.r+.12));diffuseColor.rgb=c*(.85+.2*sin(uT*.8+a.b*6.));`)
        };
        let lava = new $t(new ni(320, 320), g), m = Gn(0, 62); lava.rotation.x = -Math.PI / 2; lava.position.set(m[0], -1.15, m[1]); i.add(lava);
        let L = {}, I; t.children.forEach(n => { let k0 = n.name.split("__")[0]; (L[k0] = L[k0] || []).push(n) });
        let geo = {}, get = n => { if (geo[n] !== void 0) return geo[n]; let R = []; for (let o of L[n] || []) o.updateMatrixWorld(!0), o.traverse(x => { if (x.isMesh) { I = x.material; let u = Q4(x.geometry); u.applyMatrix4(x.matrixWorld), R.push(u.index ? u.toNonIndexed() : u) } }); return geo[n] = R.length ? An(R) : null };
        get("barrel_large"); I.color.set(12167068), I.roughness = .9;
        WORLD = {scene: i, ground: h, rock: Object.assign(fa(.75, 3879473), {flat0: 1, customProgramCacheKey: () => "rockflat"}), rocks: [ui(1, 1, .4, 1), ui(1, 1, .45, 4), ui(1, 1, .4, 8)], get, pmat: I,
            iron: new Ne({vertexColors: !0, flatShading: !0, roughness: .75}), lamp: new Ae({color: new yt(5, 2.4, .7)}),
            crys: new Ne({color: 0x7a1408, emissive: 0xc22a08, emissiveIntensity: 1.1, flatShading: !0, roughness: .25}),
            glow: new we({transparent: !0, depthWrite: !1, blending: $n, polygonOffset: !0, polygonOffsetFactor: -2, uniforms: {c: {value: new D(.5, .2, .045)}}, vertexShader: "varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);}", fragmentShader: "varying vec2 v;uniform vec3 c;void main(){float d=max(0.,1.-length(v)*2.);gl_FragColor=vec4(c*d*d,1.);}"}),
            env: grime(new Ne({vertexColors: !0, flatShading: !0, roughness: .86, side: Ze}), ".12,.12,.14", "env", 1), eglow: new Ae({vertexColors: !0, color: new yt(1.7, 1.7, 1.7)}),
            glowG: new ni(9, 9, 9, 9).rotateX(-Math.PI / 2), grp: null};
        WORLD.lamp2 = WORLD.lamp.clone(); WORLD.glow2 = WORLD.glow.clone();
        return {coin: get("coin_stack_small"), barrel: get("barrel_large"), chest: get("chest_gold"), pmat: I}
    }

    // 땅의 기울기는 높이까지 더해서 계산하고, 자리는 다시 납작하게 돌려놓는다
    function hNorm(c) { let p = c.attributes.position, a = p.array, n = p.count, o = new Float32Array(n); for (let i = 0; i < n; i++) o[i] = a[i * 3 + 1], a[i * 3 + 1] += hgt(a[i * 3], a[i * 3 + 2]); c.computeVertexNormals(); for (let i = 0; i < n; i++) a[i * 3 + 1] = o[i] }
    // 층마다: 땅, 바위, 장식 다시 만들기
    function worldBuild(map) {
        MAP = map; hgtMake(map); $o.length = 0; LOCK = null; let W = WORLD, G = new pn;
        if (W.grp) { W.scene.remove(W.grp); W.grp.traverse(o => { if (o.isInstancedMesh) o.dispose(); else if (o.isMesh) o.geometry.dispose() }) }
        W.grp = G; Vl = 7 + (Math.random() * 1e6 | 0);
        let st = .74, r0 = -48, r1 = 48, u0 = -17, u1 = map.boss.u + 24, a = Math.round((r1 - r0) / st), p = Math.round((u1 - u0) / st), f = [], u = [], l = [];
        for (let y = 0; y <= p; y++) for (let x = 0; x <= a; x++) {
            let [X, Z] = Gn(r0 + x * st + (ce() - .5) * .35, u0 + y * st + (ce() - .5) * .35), z = fi(X, Z), h = z > 0 ? Z2(X * 1.7, Z * 1.7) * .05 - .02 : -Ul(0, -1.5, z) * 3.4 - Ul(-.6, -2.7, z) * hgt(X, Z);
            z > 0 && z < .9 && (h += .16 * ce()), f.push(X, h, Z), u.push(z)
        }
        for (let y = 0; y < p; y++) for (let x = 0; x < a; x++) { let q = y * (a + 1) + x, b = q + 1, c = q + a + 1, d = c + 1; Math.max(u[q], u[b], u[c], u[d]) < -3 || l.push(q, b, c, b, d, c) }
        let FL = Zn0().fl; if (FL && map.rooms[0].fl !== void 0) floorBuild(G, map, FL, f, u, l);
        else { let c = new xe; c.setAttribute("position", new Jt(f, 3)), c.setAttribute("sd", new Jt(u, 1)), c.setIndex(l), hNorm(c);
            let y = new $t(c, W.ground); y.receiveShadow = !0; y.userData.gnd = 1; G.add(y) }
        // 용암 속 바위
        let E = (n, R) => { for (let d = 1; d <= 13; d += 1.5) if (fi(n - d * In, R - d * In) > -1) return !0; return !1 },
            S = W.rocks.map(g => { let R = new ti(g, W.rock, 130); R.count = 0; G.add(R); return R }), v = new be;
        for (let n = 0; n < 900; n++) {
            let [R, d] = Gn(-50 + ce() * 100, -24 + ce() * (u1 + 30)), it = fi(R, d); if (it > -3.2) continue;
            let ut = E(R, d), ht = Math.min(1, -it / 16), zt = ut ? .7 + ce() * 1.2 : 1.6 + ce() * (1.5 + ht * 4), dt = ut ? .8 + ce() * .7 : zt * (1.3 + ce() * 2.6); if (it > -zt - 1.6) continue;
            let I = S[n % 3]; I.count >= 130 || (v.position.set(R, -1.3 + (ut ? -.2 : dt * .35), d), v.scale.set(zt, dt, zt), v.rotation.set((ce() - .5) * .3, ce() * 6, (ce() - .5) * .3), v.updateMatrix(), I.setMatrixAt(I.count++, v.matrix))
        }
        for (let s of S) s.computeBoundingSphere();
        // 장식
        let EV = ENV[k.zone] || {}, EK = p => Object.keys(EV).filter(n => n.startsWith(p)), rich = EK("tall_").length > 0, RB = [], RG = [], RW = [], TN = [[1, 1, 1], [1.18, 1.04, .86], [.84, .98, 1.2], [.92, 1.14, .9], [1.14, .88, 1.08], [.78, .78, .82], [1.3, 1.26, 1.2]];
        let C = [], M = [], X = [], X2 = [], J = [], V = [], V2 = [], Q = (x, y0, z, ry, s) => new kt().compose(new D(x, y0, z), new ze().setFromEuler(new Je(0, ry, 0)), new D(s, s, s));
        let put = (n, r, w, ry, s, rad) => { let g = W.get(n), [x, z] = Gn(r, w); if (!g) return; C.push(g.clone().applyMatrix4(Q(x, 0, z, ry, s))); rad && $o.push({x, z, r: rad}) };
        let piece = (n, r, w, ry, s, rad) => { let g = EV[n], [x, z] = Gn(r, w); if (!g) return; let q = g.clone().applyMatrix4(Q(x, 0, z, ry, s)), c = q.attributes.color.array, t = n === "crys" ? [[1, 1, 1], [1, 1, 1], ...Zn0().acc][ce() * 5 | 0] : TN[ce() * TN.length | 0]; for (let i = 0; i < c.length; i++) c[i] *= t[i % 3]; (n === "crys" || n.startsWith("fx_") ? RG : EV.wall_a && WALLP.test(n) ? RW : RB).push(q); rad && $o.push({x, z, r: rad * s}) };
        let lampAt = (r, w) => { let [x, z] = Gn(r, w); M.push(Wo(.07, .1, 2.7, x, 1.35, z, 0x3a2c30), mn(.9, .09, .09, x + .3, 2.6, z, 0x3a2c30), mn(.3, .05, .3, x + .62, 2.42, z, 2763310), mn(.3, .05, .3, x + .62, 2.02, z, 2763310)); let g = new Ai(.2, .34, .2); let L2 = ce() < .45; g.translate(x + .62, 2.22, z), (L2 ? X2 : X).push(Zr(g, 16777215)), (L2 ? V2 : V).push([x + .62, z]), $o.push({x, z, r: .25}) };
        let crys = (r, w, s) => { let [x, z] = Gn(r, w); for (let n = 0; n < 6; n++) { let h = (.5 + ce() * 1.1) * s, g = new Ds(.17 * s, h, 5); g.translate(0, h * .42, 0), g.applyMatrix4(new kt().makeRotationFromEuler(new Je((ce() - .5) * 1.1, ce() * 6, (ce() - .5) * 1.1))), g.translate(x + (ce() - .5) * .7 * s, -.05, z + (ce() - .5) * .7 * s), J.push(Zr(g, 16777215)) } $o.push({x, z, r: .5 * s}) };
        if (FL && EV.wall_a) floorDecor(G, map, FL, EV, {piece, crys, glow: (r, w) => V.push(Gn(r, w)), steps: (a, cx, cy, s0, s1, ry) => {
            // 한 단이 .62칸. 단마다 윗면을 평평하게 (땅 기울기를 빼 준다)
            let n = Math.max(2, Math.round((s1 - s0) / .62)), w = (s1 - s0) / n; for (let i = 0; i < n; i++) { let s = s0 + (i + .5) * w, [X, Z] = Gn(a.r + cx * s, a.u + cy * s), h0 = hgt(X, Z); for (let j = -2; j < 3; j++) { let g = new Ai(1.42, .7, w * 1.08).toNonIndexed(); g.deleteAttribute("uv"); let c = .07 + ce() * .035, C = new Float32Array(g.attributes.position.count * 3); for (let q = 0; q < C.length; q += 3) C[q] = c * .92, C[q + 1] = c, C[q + 2] = c * 1.1; g.setAttribute("color", new le(C, 3)); g.translate(j * 1.43, -.27 + (ce() - .5) * .03, 0); g.applyMatrix4(Q(X, 0, Z, ry, 1)); let p = g.attributes.position; for (let q = 0; q < p.count; q++) p.setY(q, p.getY(q) + h0 - hgt(p.getX(q), p.getZ(q))); RW.push(g) } }
        }, flush: () => { for (let [g, mat, sh] of [[RB, W.env, 1], [RW, RW.length && wallMat(k.zone), 1], [RG, W.eglow, 0]]) if (g.length) { let o = new $t(An(g), mat); o.castShadow = o.receiveShadow = !!sh; G.add(o) } RB = []; RG = []; RW = [] }});
        else for (let m of map.rooms) {
            let used = m.links.map(n => Math.atan2(map.rooms[n].u - m.u, map.rooms[n].r - m.r)), at0 = (lo, hi, gap) => { for (let t = 0; t < 14; t++) { let x = lo + ce() * (hi - lo); if (used.every(b => Math.abs(jo(x, b)) > gap)) { used.push(x); return x } } return null };
            let P = (x, inset) => { let q = rim(m, x) - inset; return [m.r + Math.cos(x) * q, m.u + Math.sin(x) * q] }, tall = (n, inset, rad, s, k0) => { for (let t = 0; t < k0; t++) { let x = at0(.25, 2.9, .42); if (x !== null) put(n, ...P(x, inset), .785, s, rad) } }, low = (n, inset, rad, s) => { let x = at0(0, 6.28, .42); if (x !== null) put(n, ...P(x, inset), ce() * 6, s, rad) };
            for (let t = 0; t < 2; t++) { let x = at0(0, 6.28, .45); if (x !== null) lampAt(...P(x, 1.6)) }
            if (rich) {
                RB = []; RG = []; let bs = m.kind === "boss", one = (L, lo, hi, gap, inset, s0, s1, rad, turn) => { if (!L.length) return; let x = at0(lo, hi, gap); if (x !== null) piece(um(L), ...P(x, inset), turn ? ce() * 6.28 : .785 + (ce() - .5) * .9, s0 + ce() * (s1 - s0), rad) }, tl = EK("tall_"), bg0 = EK("big_"), lw = EK("low_");
                if (bs) { lampAt(...P(4.1, 1.6)); lampAt(...P(5.2, 1.6)); for (let t = 0; t < 5; t++) one(EK("boss_"), .2, 2.95, .4, 1.2, .9, 1.15, 1.2); for (let t = 0; t < 3; t++) one(tl, .1, 3.05, .24, 1, .9, 1.25, .9) }
                else for (let t = 0; t < 3; t++) one(tl, .2, 2.95, .4, 1.4, .75, 1.15, .9);
                for (let t = 0; t < (bs ? 3 : 1); t++) one(bg0, 0, 6.28, .36, 1.6, .75, 1.1, 1.1, 1);
                for (let t = 0; t < (bs ? 7 : 6); t++) one(lw, 0, 6.28, .26, 1.5 + ce(), .75, 1.15, .75, 1);
                for (let t = 0; t < (bs ? 5 : 3); t++) one(["crys"], .1, 6.2, .26, .9, .6, bs ? 1.7 : 1.25, .45, 1);
                for (let [g, mat, sh] of [[RB, W.env, 1], [RG, W.eglow, 0]]) if (g.length) { let o = new $t(An(g), mat); o.castShadow = o.receiveShadow = !!sh; G.add(o) }
            }
            else if (m.kind === "boss") { tall("pillar", 1.3, 1.1, 1.15, 5); for (let t = 0; t < 4; t++) low("rubble_large", 1.4, .9, .7); for (let t = 0; t < 4; t++) { let x = at0(.3, 2.8, .3); x !== null && crys(...P(x, 1), 1.6) } lampAt(...P(4.1, 1.6)); lampAt(...P(5.2, 1.6)) }
            else {
                tall(ce() < .5 ? "pillar" : "pillar_decorated", 1.7, 1, .9, 1 + (ce() * 2 | 0)); tall("rubble_large", 1.8, 1.4, .8, 1);
                low(um(["crates_stacked", "box_stacked", "rubble_half", "table_medium_broken", "keg", "barrel_small_stack"]), 2.2, 1.1, .85); low("rubble_half", 1.8, .9, .7);
                for (let t = 0; t < 2; t++) { let x = at0(.2, 2.9, .35); x !== null && crys(...P(x, 1), .9 + ce() * .6) }
            }
        }
        let addM = (g, mat, sh) => { if (!g.length) return; let o = new $t(An(g), mat); if (sh) o.castShadow = o.receiveShadow = !0; G.add(o) };
        addM(C, W.pmat, 1); addM(M, W.iron, 1); addM(X, W.lamp); addM(X2, W.lamp2); addM(J, W.crys);
        for (let [v0, mt] of [[V, W.glow], [V2, W.glow2]]) if (v0.length) { let Y = new ti(W.glowG, mt, v0.length); v0.forEach((n, R) => Y.setMatrixAt(R, new kt().makeTranslation(n[0], .09, n[1]))), Y.frustumCulled = !1; G.add(Y) }
        W.scene.add(G)
    }

    // 싸움이 끝나기 전에는 길목이 불길로 막힌다
    function gateFx() {
        if (!LOCK) return;
        for (let n of LOCK.links) {
            let b = MAP.rooms[n], a = Math.atan2(b.u - LOCK.u, b.r - LOCK.r), d = rim(LOCK, a) + .3;
            for (let i = 0; i < 4; i++) { let w = Ot(-3.4, 3.4), [x, z] = Gn(LOCK.r + Math.cos(a) * d - Math.sin(a) * w, LOCK.u + Math.sin(a) * d + Math.cos(a) * w); Nt.spark(x, .1, z, {vy: Ot(2, 5), g: 0, l: .55, s: .75, sp: .3, c: Zn0().gate}) }
        }
    }

    /* 작은 지도 */
    var mmC = null;
    function miniDraw() {
        let c = mmC || (mmC = Dt("mm")), dpr = Math.min(devicePixelRatio || 1, 2), w = c.clientWidth, h = c.clientHeight; if (!w) return;
        if (c.width !== w * dpr) c.width = w * dpr, c.height = h * dpr;
        let mc = Zn0().map, g = c.getContext("2d"), top = MAP.boss.u + 18, s = Math.min(w / 96, h / (top + 14)); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
        let X = r => w / 2 + r * s, Y = u => h - (u + 13) * s; g.lineCap = "round";
        for (let [a, b] of MAP.edges) if (a.seen || b.seen) { g.strokeStyle = a.seen && b.seen ? mc[0] : mc[1]; g.lineWidth = 6 * s; g.beginPath(); g.moveTo(X(a.r), Y(a.u)); g.lineTo(X(b.r), Y(b.u)); g.stroke() }
        for (let m of MAP.rooms) { if (!m.seen && !m.known) continue; g.fillStyle = m.kind === "boss" ? "#7a1408" : m.seen ? m.clear ? mc[2] : "#ff8a3a" : "#8a8f9c"; g.beginPath(); if (!m.parts) g.arc(X(m.r), Y(m.u), m.R * s, 0, 7); else for (let p of m.parts) if (p.length < 4) g.moveTo(X(m.r + p[0]) + p[2] * s, Y(m.u + p[1])), g.arc(X(m.r + p[0]), Y(m.u + p[1]), p[2] * s, 0, 6.2832); else g.rect(X(m.r + p[0] - p[2]), Y(m.u + p[1] + p[3]), p[2] * 2 * s, p[3] * 2 * s); g.fill();
            if (m.kind === "boss" && (m.known || m.seen)) { g.fillStyle = "#ff3a20"; g.font = "800 " + Math.max(11, 17 * s) + "px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("☠", X(m.r), Y(m.u)) } }
        for (let x of CH) if (!x.open && MAP.rooms[x.room].seen) { let [r, u] = pa(x.x, x.z); g.fillStyle = "#ffe066"; g.fillRect(X(r) - 3, Y(u) - 3, 6, 6) }
        if (k.story) for (let o of k.poi || []) if (!o.done && !o.wall && o.room.seen) { let [r, u] = pa(o.x, o.z); g.fillStyle = "#ffd24a"; g.beginPath(); g.arc(X(r), Y(u), 3.4 + Math.sin(performance.now() / 180), 0, 7); g.fill() }
        for (let e of Me) if (e.kind === "goblin" && alive(e) && Math.sin(performance.now() / 90) > 0) { let [r, u] = pa(e.x, e.z); g.fillStyle = "#ffe066"; g.beginPath(); g.arc(X(r), Y(u), 5, 0, 7); g.fill() }
        let [r, u] = pa(T.x, T.z); g.fillStyle = "#fff"; g.strokeStyle = "#000"; g.lineWidth = 1.5; g.beginPath(); g.arc(X(r), Y(u), 3.6, 0, 7); g.fill(); g.stroke()
    }

