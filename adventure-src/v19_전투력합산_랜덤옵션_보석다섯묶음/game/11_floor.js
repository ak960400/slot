    /* ===== 바닥과 방 모양 (무대 표에 fl 이 있는 무대만) =====
       fl.t     바닥 그림 이름(assets/t). 순서가 곧 바닥 번호. 마지막은 보스방 한 장짜리
       fl.k     바닥마다 {s 그림 한 장 크기(칸), b 밝기, r 거칠기, ice 비치는 얼음, wild 자연 방(벽 없음), sn 눈 덮임}
       fl.path  길 바닥 그림, fl.cover 덮이는 눈 그림
       fl.deep  깊이 네 구간(1~6, 7~12, 13~19, 20~25층)마다 나오는 바닥 번호. fl.g 빛나는 색 고르기, fl.rk 옆면 바위 색 */
    var dBand = d => k.story ? [0, 1, 1, 2, 3][k.act] : d > 30 ? ((d - 31) / 5 | 0) % 4 : d < 7 ? 0 : d < 13 ? 1 : d < 20 ? 2 : 3;
    var TEXC = {}, FLM = {};
    // 방 안쪽이 +, 방 끝이 0
    function rmD(m, r, u) {
        let x = r - m.r, y = u - m.u; if (!m.parts) return m.R - Math.hypot(x, y); let o = -99;
        for (let p of m.parts) { let a = x - p[0], b = y - p[1]; if (p.length < 4) o = Math.max(o, p[2] - Math.hypot(a, b)); else { let qx = Math.abs(a) - p[2], qy = Math.abs(b) - p[3]; o = Math.max(o, -(Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0))) } }
        return o
    }
    var rdw = (m, x, z) => rmD(m, ...pa(x, z));
    // 방 가운데에서 각도 a 쪽으로 방 끝까지의 거리
    function rim(m, a) { if (!m.parts) return m.R; let c = Math.cos(a), s = Math.sin(a), d = 3; while (d < 24 && rmD(m, m.r + c * d, m.u + s * d) > 0) d += .2; return d }
    var SHAPE = {
        yard: () => { let x = Ot(10.4, 12), y = Ot(8.8, 10.4); return [Math.min(x, y), [[0, 0, x, y]]] },
        hallw: () => [7.6, [[0, 0, 12.6, 7.6]]], hallh: () => [7.6, [[0, 0, 7.8, 12.4]]],
        cross: () => [8, [[0, 0, 12.2, 5.8], [0, 0, 6.2, 11.6], [0, 0, 8.6, 8.2]]],
        apse: () => [9, [[0, -1.5, 9.4, 8.4], [0, 4.2, 7.6]]],
        lake: () => { let a = Ot(0, 6.28); return [8.8, [[0, 0, 9], [Math.cos(a) * 5, Math.sin(a) * 4.4, 6.6], [Math.cos(a + 2.4) * 5, Math.sin(a + 2.4) * 4.6, 5.8]]] },
        broken: () => { let a = Ot(0, 6.28); return [8.6, [[0, 0, 8.8], ...[0, 1.9, 3.9].map(q => [Math.cos(a + q) * 6.6, Math.sin(a + q) * 5.8, Ot(4, 5.4)])]] }
    };
    // 방마다 바닥과 모양 고르기: 이웃한 방과 다른 바닥
    function dressMap(M, F) {
        let used = {}, last = "", DB = F.deep[dBand(k.depth || 1)];
        for (let m of M.rooms) {
            if (m.kind === "boss") m.fl = F.t.length - 1;
            else { let nb = m.links.map(i => M.rooms[i].fl), L = DB.filter(i => !nb.includes(i)); if (!L.length) L = DB; let lo = Math.min(...L.map(i => (used[i] || 0) - (i === DB[0] ? 1 : 0))); L = L.filter(i => (used[i] || 0) - (i === DB[0] ? 1 : 0) <= lo + (Math.random() < .3 ? 1 : 0)); m.fl = um(L) } used[m.fl] = (used[m.fl] || 0) + 1;
            let K = F.k[m.fl]; m.rg = K.wild ? .9 : .12; if (m.kind === "boss") continue;
            let L = (K.wild ? ["lake", "broken"] : m.kind === "mid" ? ["yard", "cross"] : ["yard", "hallw", "hallh", "cross", "apse"]).filter(x => x !== last), n = last = um(L); [m.R, m.parts] = SHAPE[n](); m.shape = n
        }
        M.edges.forEach(e => { let w = F.k[e[0].fl].wild && F.k[e[1].fl].wild; e.wild = w; e.rg = w ? .8 : .1 }); return M
    }
    function texGet(n) {
        if (TEXC[n]) return TEXC[n]; let t = TEXC[n] = new He; t.wrapS = t.wrapT = Jn; t.colorSpace = Ue; t.anisotropy = 4;
        t.ok = new Promise(r => { let i = new Image; i.onload = () => { t.image = i; t.needsUpdate = !0; t.fin = 1; r() }; i.onerror = () => { console.warn("바닥 그림 없음:", n); let c = document.createElement("canvas"); c.width = c.height = 4; let g = c.getContext("2d"); g.fillStyle = "#4a525c"; g.fillRect(0, 0, 4, 4); t.image = c; t.needsUpdate = !0; t.fin = 1; r() }; i.src = "t/" + n + ".webp?v=__VER__" }); return t
    }
    var floorPrep = (z, d) => { let F = STG[z].fl; return F ? Promise.all([...F.deep[dBand(d || k.depth || 1)].map(i => F.t[i]), F.t[F.t.length - 1], F.path, F.cover].map(n => texGet(n).ok)) : null };
    var floorOk = (z, d) => { let F = STG[z].fl; return !F || F.deep[dBand(d)].every(i => TEXC[F.t[i]] && TEXC[F.t[i]].fin) };
    function floorMat(z, i) {
        let key = z + i; if (FLM[key]) return FLM[key]; let F = STG[z].fl, K = F.k[i], one = i === F.t.length - 1, m = new Ne({color: 0xffffff, roughness: .9}), P = STG[z].fl.p;
        m.userData.U = {tA: {value: texGet(F.t[i])}, tP: {value: texGet(F.path)}, tS: {value: texGet(F.cover)}, uC: {value: new D}, uK: {value: new D(1 / K.s, K.b, K.r)}, uQ: {value: new D(1 / P.s, P.b, F.cb)}, uE: {value: new D(K.sn, K.ice || 0, 0)}, uR: {value: new D(...F.rk)}, uG: {value: new D(...(F.g || [0, 0, 0]))}, uGw: {value: F.g ? F.g[3] : 0}};
        m.onBeforeCompile = n => {
            Object.assign(n.uniforms, SKN.g, m.userData.U); n.uniforms.tN = {value: Ol}; n.uniforms.uT = qr;
            n.vertexShader = n.vertexShader.replace("#include <common>", "#include <common>\nattribute float sd,pw;varying float vS,vW,vH;varying vec3 vP;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvS=sd;vW=pw;vP=position;vH=position.y+hAt(position.xz);");
            n.fragmentShader = n.fragmentShader.replace("#include <common>", `#include <common>
varying float vS,vW,vH;varying vec3 vP;uniform sampler2D tN,tA,tP,tS;uniform float uT;uniform vec3 gA,gB,gC,gV,gE,uC,uK,uQ,uE,uR,uG;uniform float uGw;float fH,fSn,fPw;vec3 fRaw;`).replace("#include <color_fragment>", `vec2 ru=vec2(vP.x-vP.z,-vP.x-vP.z)*.70711;vec4 n=texture2D(tN,ru*.045),n2=texture2D(tN,ru*.14+.37),n3=texture2D(tN,ru*.0137+.11);
      float top_=smoothstep(-.3,-.05,vP.y);fPw=smoothstep(.3,.7,vW+(n2.r-.5)*.5);
      vec3 cp=texture2D(tP,ru*uQ.x).rgb*uQ.y,ca;${one ? `
      vec2 q=(ru-uC.xy)/uC.z;vec3 cm=texture2D(tA,q*.5+.5).rgb*uK.y;ca=mix(cm,cp,smoothstep(.95,.985,length(q)));` : K.ice ? `
      vec3 vd=normalize(cameraPosition-vP);vec2 of=vec2(vd.x-vd.z,-vd.x-vd.z)*.70711/max(vd.y,.3);vec3 up_=texture2D(tA,ru*uK.x).rgb,dn=texture2D(tA,ru*uK.x*1.37-of*.075+.31).rgb;
      ca=max(up_,dn*vec3(.45,.72,.85))*uK.y;ca*=.72+.6*n3.r;` : `
      ca=texture2D(tA,ru*uK.x).rgb*uK.y;`}
      fRaw=ca/uK.y*(1.-fPw);vec3 c=mix(ca,cp,fPw);c*=.72+.56*n3.r;c*=.86+.28*n.r;
      float ed=1.-smoothstep(0.,2.4,vS);fSn=smoothstep(.5,.72,n3.g*.12+n.r*.55+n2.r*.3+ed*.3-.12)*uE.x*(1.-.55*fPw);
      vec3 cs=texture2D(tS,ru*.13+.2).rgb*uQ.z;c=mix(c,cs,fSn);
      vec3 rk=texture2D(tP,vec2(ru.x+ru.y*.6,vP.y*1.2)*.13).rgb*uR*(.6+.8*n2.r);c=mix(rk,c,top_);fH=dot(c,vec3(.4,.4,.2))/max(uK.y,.2);
      c*=mix(.62,1.,smoothstep(-.2,.9,vS));diffuseColor.rgb=c;`)
                .replace("#include <roughnessmap_fragment>", `float roughnessFactor=mix(mix(uK.z,.86,fPw),.95,fSn);${K.ice ? "roughnessFactor=mix(roughnessFactor,.6,(1.-fPw)*smoothstep(.45,.7,n2.r)*.6);" : ""}`)
                .replace("#include <normal_fragment_maps>", `{vec3 sx=dFdx(vViewPosition),sy=dFdy(vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec3 gr=sign(dt)*(dFdx(fH)*r1+dFdy(fH)*r2);normal=normalize(abs(dt)*normal+clamp(gr*${K.ice ? ".035" : ".17"},-abs(dt)*.8,abs(dt)*.8));}`)
                .replace("#include <emissivemap_fragment>", `totalEmissiveRadiance+=gE*(1.-smoothstep(-1.6,1.4,vH))*(1.-top_)*(.5+.6*n2.r);if(uGw>0.){float g_=smoothstep(.05,.4,dot(fRaw,uG));totalEmissiveRadiance+=fRaw*g_*uGw*(.75+.35*sin(uT*1.7+n3.r*14.));}${one && z === "c" ? "{float g_=smoothstep(.34,.6,cm.b/uK.y-cm.r/uK.y*.9);totalEmissiveRadiance+=vec3(.05,.42,.9)*g_*(.55+.3*sin(uT*1.3+length(q)*9.))*step(length(q),.95);}" : ""}`)
        };
        m.customProgramCacheKey = () => "flr" + (one ? z === "c" ? "B" : "G" : K.ice ? "I" : "") ; return FLM[key] = m
    }
    // 벽·성문·난간·계단: 돌 그림을 면 방향에 맞춰 입히고 윗면에 눈
    function wallMat(z) {
        let key = "w" + z; if (FLM[key]) return FLM[key]; let F = STG[z].fl, m = new Ne({vertexColors: !0, flatShading: !0, roughness: .88, side: Ze});
        m.onBeforeCompile = n => {
            Object.assign(n.uniforms, {tN: {value: Ol}, tP: {value: texGet(F.path)}, tS: {value: texGet(F.cover)}, uSnw: SNOW});
            n.vertexShader = n.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vB;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvB=position;");
            n.fragmentShader = n.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vB;uniform sampler2D tN,tP,tS;uniform float uSnw;float fH;").replace("#include <color_fragment>", `#include <color_fragment>
      vec3 gn=normalize(cross(dFdx(vB),dFdy(vB)));vec2 ru=vec2(vB.x-vB.z,-vB.x-vB.z)*.70711;float nr=abs(gn.x-gn.z),nu=abs(gn.x+gn.z);
      vec2 uv=abs(gn.y)>.72?ru:nr>nu?vec2(ru.y,vB.y):vec2(ru.x,vB.y);vec3 tx=texture2D(tP,uv*.21+.03).rgb;vec4 n=texture2D(tN,uv*.16);
      diffuseColor.rgb=tx*diffuseColor.rgb*8.5*(.55+.9*n.r);diffuseColor.rgb*=mix(.35,1.,smoothstep(-1.4,.7,vB.y));
      float sw=smoothstep(.5,.8,abs(gn.y)+(n.r-.5)*1.5-.06)*uSnw*step(-.3,vB.y);diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(tS,ru*.3).rgb*.5,sw);fH=dot(diffuseColor.rgb,vec3(.33));`)
                .replace("#include <normal_fragment_maps>", "{vec3 sx=dFdx(vViewPosition),sy=dFdy(vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec3 gr=sign(dt)*(dFdx(fH)*r1+dFdy(fH)*r2);normal=normalize(abs(dt)*normal+clamp(gr*.3,-abs(dt)*.8,abs(dt)*.8));}")
        }; m.customProgramCacheKey = () => "wall"; return FLM[key] = m
    }
    var WALLP = /^(wall_|wlow_|gate_|rail_|stair_|throne|lite_a|tall_a|tall_b|boss_a)/;
    // 땅 격자를 방 바닥별로 나눠 그린다
    function floorBuild(G, map, F, f, u, l) {
        let N = u.length, pw = new Float32Array(N), id = new Uint8Array(N), sub = F.t.map(() => []);
        for (let i = 0; i < N; i++) { let [r, w] = pa(f[i * 3], f[i * 3 + 2]), b = -99, m0 = null; for (let m of map.rooms) { let d = rmD(m, r, w); if (d > b) b = d, m0 = m } pw[i] = 1 - Ul(-1.3, .1, b); id[i] = m0.fl }
        for (let i = 0; i < l.length; i += 3) sub[id[l[i]]].push(l[i], l[i + 1], l[i + 2]);
        let c = new xe; c.setAttribute("position", new Jt(f, 3)); c.setAttribute("sd", new Jt(u, 1)); c.setAttribute("pw", new le(pw, 1)); c.setIndex(l); hNorm(c);
        sub.forEach((ix, i) => { if (!ix.length) return; let g = new xe; for (let a of ["position", "normal", "sd", "pw"]) g.setAttribute(a, c.attributes[a]); g.setIndex(ix); let mt = floorMat(k.zone, i); if (i === F.t.length - 1) mt.userData.U.uC.value.set(map.boss.r, map.boss.u, map.boss.R - .3); let y = new $t(g, mt); y.receiveShadow = !0; y.userData.gnd = 1; G.add(y) })
    }
    // 성벽·난간·화로·볼거리 놓기
    function floorDecor(G, map, F, EV, H) {
        let EK = p => Object.keys(EV).filter(n => n.startsWith(p)), dir = (dr, du) => Math.atan2(dr - du, -dr - du), {piece, crys} = H, wall = EK("wall_"), low = EK("wlow_"), nat = EK("wnat_"), rail = EK("rail_"), mids = EK("mid_"), midUse = [], pick = (L, bag) => { if (!bag.length) bag.push(...L); return bag.splice(ce() * bag.length | 0, 1)[0] };
        let onPath = (r, w, g) => map.edges.some(([a, b]) => segD(r, w, a, b) < CW + g), flush = H.flush;
        let lite = (r, w, a = 0) => { piece("lite_a", r, w, a, 1, .5); piece("fx_lite", r, w, a, 1); H.glow(r, w) }, lamp = (r, w, a) => { piece("lite_b", r, w, a, 1, .3); piece("fx_lamp", r, w, a, 1); H.glow(r, w) };
        for (let m of map.rooms) {
            let K = F.k[m.fl], bs = m.kind === "boss", parts = m.parts || [[0, 0, m.R]], wild = K.wild, links = m.links.map(n => Math.atan2(map.rooms[n].u - m.u, map.rooms[n].r - m.r));
            // 둘레
            for (let p of parts) {
                let seg = []; if (p.length < 4) { let n = Math.round(p[2] * 6.283 / 3); for (let i = 0; i < n; i++) { let a = i / n * 6.283; seg.push([p[0] + Math.cos(a) * p[2], p[1] + Math.sin(a) * p[2], Math.cos(a), Math.sin(a)]) } }
                else for (let [nx, ny, h, t] of [[0, 1, p[2], p[3]], [0, -1, p[2], p[3]], [1, 0, p[3], p[2]], [-1, 0, p[3], p[2]]]) { let n = Math.max(1, Math.round(h * 2 / 3)); for (let i = 0; i < n; i++) { let s = (i + .5) / n * 2 * h - h; seg.push([p[0] + (nx ? nx * t : s), p[1] + (ny ? ny * t : s), nx, ny]) } }
                for (let [x, y, nx, ny] of seg) {
                    let r = m.r + x + nx * .42, w = m.u + y + ny * .42; if (parts.length > 1 && rmD(m, r, w) > -.2) continue; if (onPath(r, w, wild ? .9 : 1.25)) continue; if (map.rooms.some(o => o !== m && rmD(o, r, w) > -1)) continue;
                    let ry = dir(-nx, -ny); if (wild) { if (ce() < (ny > 0 ? .8 : .45)) piece(ce() < .25 ? "wnat_ice" : um(nat.filter(q => q !== "wnat_ice")), r + nx * .3, w + ny * .3, ry, .8 + ce() * .4, 0) }
                    else if (ny > -.25 && !(Math.abs(nx) > .7 && y < -m.R * .35)) piece(um(ce() < .2 ? ["wall_c"] : wall), r, w, ry, 1, 0); else if (ce() < .86) piece(um(low), r, w, ry, 1, 0)
                }
            }
            // 위로 가는 길목의 성문 (성 안 방에서만)
            if (!wild && !bs) m.links.forEach((n, i) => { let b = map.rooms[n]; if (b.u < m.u + 12) return; let a = links[i], d = rim(m, a) + .9, r = m.r + Math.cos(a) * d, w = m.u + Math.sin(a) * d; piece("gate_a", r, w, dir(-Math.cos(a), -Math.sin(a)), 1); for (let s of [1, -1]) { let [x, z] = Gn(r - Math.sin(a) * 4.65 * s, w + Math.cos(a) * 4.65 * s); $o.push({x, z, r: 1}) } });
            // 화로·등불
            let free = (g, lo = 0, hi = 6.28) => { for (let t = 0; t < 16; t++) { let a = lo + ce() * (hi - lo); if (links.every(b => Math.abs(jo(a, b)) > g)) { links.push(a); return a } } return null }, at = (a, inset) => { let d = rim(m, a) - inset; return [m.r + Math.cos(a) * d, m.u + Math.sin(a) * d] };
            for (let t = 0; t < (bs ? 4 : 2); t++) { let a = bs ? [.5, 2.64, 3.9, 5.5][t] : free(.5); if (a !== null) (wild ? lamp : lite)(...at(a, 1.5), ce() * 6) }
            // 볼거리: 가운데로 다니는 길은 비우고 옆에
            if (bs) { piece("throne", m.r, m.u + m.R - 2.4, dir(0, -1), 1.05); for (let x of [-2.6, 0, 2.6]) { let [X, Z] = Gn(m.r + x, m.u + m.R - 2.6); $o.push({x: X, z: Z, r: 2.2}) } }
            else if (m.kind !== "start") for (let t = 0, k0 = m.kind === "mid" ? 1 : 2; t < k0; t++) { let a = free(.62); if (a === null) continue; let L = mids.filter(q => wild ? !/knight|well/.test(q) : !/tree/.test(q)), n = pick(L, midUse.filter(q => L.includes(q))), d = Math.min(rim(m, a) - 2.6, 5 + ce() * 2.4); if (m.chest && Math.sin(a) > .3 && Math.abs(Math.cos(a)) < .7) continue; if (d < 4.2) d = 4.2; piece(n, m.r + Math.cos(a) * d, m.u + Math.sin(a) * d, dir(ce() - .5, -1), .9 + ce() * .15, /swords/.test(n) ? .9 : /tree/.test(n) ? .5 : 1.15) }
            if (wild) for (let t = 0; t < 4; t++) { let a = free(.3, .1, 3.04); if (a !== null) piece(um(["mid_tree", "mid_tree2"]), ...at(a, -.6 - ce() * 1.2), ce() * 6, .8 + ce() * .5) }
            let lw = EK("low_"), tl = EK("tall_").filter(q => !/wall/.test(q)); for (let t = 0; t < (bs ? 6 : 4); t++) { let a = free(.26); if (a !== null) piece(um(lw), ...at(a, 1.5 + ce()), ce() * 6, .75 + ce() * .35, .75) }
            if (bs) for (let t = 0; t < 4; t++) { let a = free(.3, .2, 2.95); if (a !== null) piece(um(EK("boss_")), ...at(a, 1.3), .785 + (ce() - .5) * .9, .9 + ce() * .2, 1.2) } else for (let t = 0; t < 2; t++) { let a = free(.36, .2, 2.95); if (a !== null) piece(um(tl), ...at(a, 1.4), .785 + (ce() - .5) * .9, .75 + ce() * .3, .9) }
            for (let t = 0; t < (bs ? 5 : wild ? 4 : 2); t++) { let a = free(.24, .1, 6.2); if (a !== null) piece("crys", ...at(a, .9), ce() * 6, .6 + ce() * (bs ? 1.1 : .7), .45) }
            flush()
        }
        // 길: 난간 있는 돌다리와 계단, 눈길에는 등불
        for (let e of map.edges) {
            let [a, b] = e, L = Math.hypot(b.r - a.r, b.u - a.u), cx = (b.r - a.r) / L, cy = (b.u - a.u) / L, out = (r, w, g) => map.rooms.every(m => rmD(m, r, w) < g), g0 = null, g1 = null;
            for (let s = 0; s < L; s += .25) if (out(a.r + cx * s, a.u + cy * s, 0)) { if (g0 === null) g0 = s; g1 = s }
            if (g0 === null) continue;
            if (e.wild) { for (let sd of [1, -1]) if (ce() < .75) { let s = (g0 + g1) / 2 + (ce() - .5) * 3, r = a.r + cx * s - cy * sd * (CW - .3), w = a.u + cy * s + cx * sd * (CW - .3); lamp(r, w, ce() * 6) } }
            else {
                for (let sd of [1, -1]) for (let s = g0 + 1; s < g1 - .2; s += 2.02) { let r = a.r + cx * s - cy * sd * (CW + .2), w = a.u + cy * s + cx * sd * (CW + .2); if (out(r, w, -.3)) ce() < .84 && piece(ce() < .8 ? "rail_a" : "rail_b", r, w, dir(-cy, cx), 1) }
                if (Math.abs(e.hs) < .12) for (let q of [g0 + .35, g0 + 1.15, g1 - .35, g1 - 1.15]) piece("stair_a", a.r + cx * q, a.u + cy * q, dir(cx, cy), 1); else H.steps(a, cx, cy, Math.max(g0 - .4, e.hp), Math.min(g1 + .4, e.hq), dir(cx, cy))
            }
            flush()
        }
    }

