    var sm = (i, t, e) => (i.onBeforeCompile = n => {
            n.fragmentShader = n.fragmentShader.replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
	  {float f=pow(1.-saturate(dot(normalize(vViewPosition),normal)),2.6);totalEmissiveRadiance+=vec3(${t})*f*(.35+.65*saturate(.5-normal.x*.7+normal.y*.3));}`)
        }, i.customProgramCacheKey = () => "rim" + e, i);
    // 때·금이 간 결: 그림 파일 없이도 매끈해 보이지 않게. rim 은 가장자리 빛, W 는 배경처럼 세계 좌표로
    var SNOW = {value: 0}, grime = (m, rim, key, W) => (m.onBeforeCompile = n => {
        n.uniforms.tN = {value: Ol}; n.uniforms.uSnw = SNOW; n.vertexShader = n.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vB;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvB=position;");
        n.fragmentShader = n.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vB;uniform sampler2D tN;uniform float uSnw;").replace("#include <color_fragment>", `#include <color_fragment>
	  {vec4 a=texture2D(tN,vB.xy*${W ? ".3" : ".55"}),b=texture2D(tN,vB.zy*${W ? ".3" : ".55"}+.3),c=texture2D(tN,vB.xy*1.7+vB.z*.9);float g=mix(a.r,b.r,.5)*.6+c.r*.4;float k=smoothstep(.02,.14,min(a.g,b.g));diffuseColor.rgb*=(.4+1.25*smoothstep(.25,.75,g))*(.55+.45*k);}`).replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
${W ? "{float up=inverseTransformDirection(normal,viewMatrix).y;float s=smoothstep(.55,.85,up+(texture2D(tN,vB.xz*.4).r-.5)*.5)*uSnw;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.27,.33,.41)*(.7+.6*texture2D(tN,vB.xz*.9).r),s);}" : ""}
	  {float f=pow(1.-saturate(dot(normalize(vViewPosition),normal)),2.6);totalEmissiveRadiance+=vec3(${rim})*f*(.35+.65*saturate(.5-normal.x*.7+normal.y*.3));}`)
    }, m.customProgramCacheKey = () => "grime" + key, m);

    function am(i, t = () => !1, e) {
        let n = [];
        i.traverse(a => {
            a.isSkinnedMesh && !t(a) && n.push(a)
        });
        let o = n[0],
            r = An(n.map(a => {
                let p = a.geometry.clone();
                for (let f of Object.keys(p.attributes))["position", "normal", "uv", "skinIndex", "skinWeight"].includes(f) || p.deleteAttribute(f);
                return p
            })),
            s = new Qi(r, e || o.material);
        return s.name = "body", o.parent.add(s), s.bind(o.skeleton, o.bindMatrix), n.forEach(a => a.removeFromParent()), s
    }
    function ug(i, t, e) {
        i.updateMatrixWorld(!0);
        let n = [];
        i.traverse(f => {
            f.isBone && n.push(f)
        });
        let o = [],
            r = (f, u, l, c, h, y, g, d, m = 1) => {
                let x = n.findIndex(L => L.name === f);
                if (x < 0) throw Error("bone " + f);
                let E = ui(1, m, .3, d);
                E.scale(h, y, g), E.rotateY(d), E.translate(u, l, c), E.computeVertexNormals(), E.deleteAttribute("uv");
                let b = E.attributes.position.count,
                    S = new Uint16Array(b * 4),
                    v = new Float32Array(b * 4);
                for (let L = 0; L < b; L++) S[L * 4] = x, v[L * 4] = 1;
                E.setAttribute("skinIndex", new le(S, 4)), E.setAttribute("skinWeight", new le(v, 4)), o.push(E)
            };
        r("chest", 0, 1.12, 0, .5, .4, .4, 1, 2), r("chest", 0, 1.3, -.2, .4, .26, .26, 2), r("spine", 0, .74, .02, .3, .24, .26, 3), r("hips", 0, .5, 0, .27, .18, .23, 4), r("head", 0, 1.5, .2, .2, .19, .2, 5, e ? 2 : 1);
        for (let [f, u] of [
                ["l", 1],
                ["r", -1]
            ]) r("upperarm" + f, u * .4, 1.22, 0, .27, .25, .25, 6 + u), r("lowerarm" + f, u * .62, 1.11, 0, .19, .17, .17, 8 + u), r("hand" + f, u * .9, 1.1, 0, .27, .25, .25, 10 + u, e ? 2 : 1), r("upperleg" + f, u * .2, .43, 0, .16, .19, .17, 12 + u), r("lowerleg" + f, u * .2, .2, 0, .16, .16, .17, 14 + u), r("foot" + f, u * .2, .07, .07, .18, .1, .23, 16 + u);
        if (e) {
            for (let f of [1, -1]) {
                for (let u = 0; u < 3; u++) r("chest", f * (.34 + .12 * u), 1.52 + .1 * (1 - u), -.12 - .05 * u, .09, .3 - .05 * u, .09, 20 + u + f);
                r("head", f * .17, 1.76, .16, .06, .2, .06, 30 + f), r("hand" + (f > 0 ? "l" : "r"), f * 1.05, 1.24, 0, .09, .16, .09, 33 + f)
            }
            for (let f = 0; f < 3; f++) r("spine", 0, .8 + .24 * f, -.34, .09, .12, .2, 40 + f)
        }
        let s = An(o),
            a = new Qi(s, t);
        a.name = "body", n[0].parent.add(a), a.updateMatrixWorld(!0), a.bind(new Lo(n), a.matrixWorld);
        let p = new $t(An([.09, -.09].map(f => new Yi(e ? .045 : .05, 6, 5).translate(f, .3, .385))), new Ae({
            color: new yt(7, 2.6, .4)
        }));
        return Zo(i, "head").add(p), a
    }
    var qo = class {
        constructor(t, e) {
            this.obj = Bf(t), this.mats = [];
            let n = new Map;
            this.obj.traverse(o => {
                if (o.isMesh && (o.castShadow = !0, o.frustumCulled = !1, o.material.isMeshStandardMaterial)) {
                    if (!n.has(o.material)) {
                        let r = o.material.clone();
                        r.onBeforeCompile = o.material.onBeforeCompile, r.customProgramCacheKey = o.material.customProgramCacheKey, o.material.userData.heat && (r.userData.heat = {value: o.material.userData.heat.value}), n.set(o.material, r), this.mats.push(r), r.userData.e0 = r.emissive.clone(), r.userData.c0 = r.color.clone()
                    }
                    o.material = n.get(o.material)
                } else if (o.isMesh) o.castShadow = !1
            }), this.mixer = new js(this.obj), this.clips = e, this.cur = null, this.flash = 0, this.head = Zo(this.obj, "head")
        }
        clip(t) { let c = this.clips; if (c[t]) return c[t]; for (let a = ACT[t] || t, i = 0; a && i < 5; i++, a = ACT2[a]) if (c[a]) return c[a]; return c.idle || Object.values(c)[0] }
        play(t, {
            dur: e,
            loop: n = !0,
            fade: o = .12,
            ts: r = 1,
            restart: s = !1
        } = {}) {
            let a = this.clip(t);
            if (!a) return;
            let p = this.mixer.clipAction(a);
            return this.cur === p && n && !s ? (p.timeScale = r, p) : (p.reset(), p.enabled = !0, p.setLoop(n ? xf : Ef), p.clampWhenFinished = !0, p.timeScale = e ? a.duration / e : r, p.setEffectiveWeight(1), this.cur && this.cur !== p && p.crossFadeFrom(this.cur, o, !1), p.play(), this.cur = p, p)
        }
        update(t) {
            if (this.mixer.update(t), this.flash > 0) {
                this.flash = Math.max(0, this.flash - t * 7);
                for (let e of this.mats) e.emissive.copy(e.userData.e0).addScalar(this.flash * .3)
            }
        }
    };
    /* 얼굴 그림 입히기: 기본 자세 좌표로 정면에서 비춘다 (tools/faces.py 가 눈·코·입을 맞춰 구운 그림, 폭 .34m) */
    // 제미나이 그림과 맞춘 색 (모델에 칠해진 색에 곱한다): 마법사 은발·남색 옷, 궁수 검은 머리
    var HTINT = {m: {hair: [5.6, 11.8, 4.4], base: [.6, 3.2, 1.6], base3: [.5, 3.4, 1.6], cape: [.9, 4, 2]}, r: {hair: [.08, .08, .16]}, k: {cape: [.45, .7, .7], base3: [.6, 1, 1]}};
    var FACEY = {k: 1.93436, m: 1.79674, r: 1.86809}, faceT = {};
    function faceMat(m, c) {
        let tx = faceT[c]; if (!tx) { tx = faceT[c] = new He(document.createElement("canvas")); tx.colorSpace = "srgb"; tx.flipY = !1; tx.generateMipmaps = !0; tx.minFilter = 1008; tx.premultiplyAlpha = !1; tx.anisotropy = 4; let im = new Image; im.onload = () => { tx.image = im; tx.needsUpdate = !0; tx.ok.value = 1 }; im.src = `t/face_${c}.webp?v=__VER__`; tx.ok = {value: 0} }
        let b = m.onBeforeCompile, key = m.customProgramCacheKey(); m.onBeforeCompile = (n, r) => { b.call(m, n, r); n.uniforms.tFc = {value: tx}; n.uniforms.uFy = {value: FACEY[c]}; n.uniforms.uFo = tx.ok; n.vertexShader = n.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vFc;varying float vFz;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvFc=position;vFz=normal.z;");
            n.fragmentShader = n.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vFc;varying float vFz;uniform sampler2D tFc;uniform float uFy,uFo;").replace("#include <color_fragment>", `#include <color_fragment>
	  {vec2 u=vec2(vFc.x/.34+.5,.42-(vFc.y-uFy)/.34);if(uFo>.5&&u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){vec4 q=texture2D(tFc,u);diffuseColor.rgb=mix(diffuseColor.rgb,q.rgb*.86,q.a*smoothstep(.02,.4,vFz));}}`) }; m.customProgramCacheKey = () => key + "face"; m.roughness = Math.max(m.roughness, .62)
    }
    /* 새 주인공(그림을 입힌 입체): 장비를 안 끼면 그 부위를 수수한 천 색으로 (uBare 1) */
    var HCLOTH = {k: [.78, .66, .52], m: [.5, .56, .9], r: [.6, .72, .5]};
    function texHero(m, c) {
        // 값은 재질 userData에 둔다: 인형 창 등에서 재질을 복제해도 복제본 값이 쓰이게
        m.userData.tu = {b: {value: 0}, c: {value: new D(...(HCLOTH[c] || HCLOTH.k))}, r: {value: new D}}; let b = m.onBeforeCompile, key = m.customProgramCacheKey();
        m.onBeforeCompile = function (n, r) { b && b.call(this, n, r); let U = this.userData.tu; n.uniforms.uBare = U.b; n.uniforms.uCloth = U.c; n.uniforms.uEdge = U.r;
            n.fragmentShader = n.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uBare;uniform vec3 uCloth,uEdge;").replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n  {float ef=pow(1.-clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.),2.6);totalEmissiveRadiance+=uEdge*(ef+.10*smoothstep(.16,.6,dot(diffuseColor.rgb,vec3(.33))));}").replace("#include <map_fragment>", "#include <map_fragment>\n  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.06+.55*dot(diffuseColor.rgb,vec3(.3,.59,.11)))*uCloth,uBare);") };
        m.customProgramCacheKey = () => key + "th2"
    }
    /* 우리 동작을 사람 비율 뼈대에 맞춘다 (뼈 이름과 방향이 같은 모델) */
    function humanClips(sc, C) {
        let hip = Zo(sc, "hips").position.clone(), r = hip.y / .406, z = new D(0, 0, 1), o = {};
        for (let n in C) { let c = C[n].clone(), soft = !/^2H_|Death|Spawn|Dodge/.test(n); c.tracks = c.tracks.filter(t => !/position$/.test(t.name) || /^hips/.test(t.name));
            for (let t of c.tracks) { let v = t.values = t.values.slice();
                if (/^hips\.position/.test(t.name)) for (let j = 0; j < v.length; j += 3) v[j] = hip.x + v[j] * r, v[j + 1] = hip.y + (v[j + 1] - .406) * r, v[j + 2] = hip.z + v[j + 2] * r;
                let m = soft && /^(upperarm|upperleg)([lr])\.quaternion/.exec(t.name); if (!m) continue;
                let q0 = new ze().setFromAxisAngle(z, (m[2] === "l" ? 1 : -1) * (m[1] === "upperarm" ? -.3 : -.09)), q = new ze; for (let j = 0; j < v.length; j += 4) q.fromArray(v, j).premultiply(q0).toArray(v, j) }
            o[n] = c }
        return o
    }

    /* ===== 모델 불러오기 ===== */
    var MC = {}, SRC = null, OWNC = {}, GEARG = {};
    var clipsOf = L => Object.fromEntries(L.animations.map(I => [I.name, I]));
    async function pm() {
        let N = ["knight", "miner", "shaman", "props", "mage", "rogue"], F = Object.fromEntries(await Promise.all([...N.map(async n => [n, await glbGet(n)]), ...["k", "m", "r"].map(async c => ["h" + c, await glbGet(MODELS["hero_" + c].file).catch(e => (console.error(e), glbGet("h" + c)))])]));
        let KC = clipsOf(F.knight), SC = {...clipsOf(F.miner), ...clipsOf(F.shaman)}, sword; F.knight.scene.traverse(m => { if (m.isMesh && /2H_?Sword/.test(m.name)) sword = m });
        SRC = {rig: Bf(F.miner.scene), clips: SC};
        /* --- 주인공 셋: 사람 비율 몸(메이크휴먼 CC0) + 장비 조각을 이름으로 켜고 끈다 --- */
        let H = {}; for (let [k0, C] of [["k", KC], ["m", {...KC, ...clipsOf(F.mage)}], ["r", {...KC, ...clipsOf(F.rogue)}]]) {
            let sc = F["h" + k0].scene, R = advRM[k0] = {}, M = MODELS["hero_" + k0]; sc.scale.setScalar(M.scale || 1); sc.updateMatrixWorld(!0);
            sc.traverse(m => { if (m.isBone) R[m.name] = m.matrixWorld.clone().invert(); if (m.isMesh) { m.material = m.material.clone(); m.receiveShadow = !1; if (/^(skin|eye$|base|cape|fur|hair|quiver|h_0|[a-z]_0)/.test(m.name)) m.material = sm(m.material, /^skin/.test(m.name) ? ".12,.05,.03" : ".5,.2,.08", "h" + k0); if (/^(skin|eye)/.test(m.name)) faceMat(m.material, k0); if (m.material.map && /^([a-z]_0_|head0)/.test(m.name)) texHero(m.material, k0); let tn0 = (HTINT[k0] || {})[m.name]; if (tn0) m.material.color.setRGB(...tn0); if (/^(base|cape)trim/.test(m.name)) m.material.color.set(0x6e5530), m.material.roughness = .5 } });
            H[k0] = [sc, M.rig === "own" ? humanClips(sc, C) : retarget(sc, RIGS[M.rig] || M.rig, Bf(F.knight.scene), C)]; sc.updateMatrixWorld(!0); sc.traverse(m => { if (m.userData.bn) R[m.userData.bn] = m.matrixWorld.clone().invert() }) }
        for (let c of ["k", "m", "r"]) if (HERO2.includes(c)) try { H[c] = await hero2(c, H[c], F.knight.scene, c === "k" ? KC : {...KC, ...clipsOf(F[c === "m" ? "mage" : "rogue"])}) } catch (e) { console.warn("새 주인공 대신 옛 모습:", c, e.message) }
        for (let g in GEAR) try { GEARG[g] = (await glbGet(GEAR[g].file)).scene } catch (e) { console.error(e) }
        /* --- 대신 나올 옛 모습 --- */
        let u = (L, I) => { let C = new Ae({color: new yt(6, 1.7, .2)}), _; L.traverse(q => { /_Eyes/.test(q.name) && q.isMesh && (_ = q) }); let O = am(L, q => q === _); O.material = sm(O.material.clone(), "1.5,.3,.04", "b"), O.material.color.set(I), O.material.roughness = .85, _ && (_.material = C), L.traverse(q => { q.isMesh && q !== O && q !== _ && (q.material = O.material) }) };
        let l = F.miner.scene, c = Bf(l), h = Bf(l), x = F.shaman.scene; u(l, 9073256), Zo(l, "head").scale.setScalar(.74), u(x, 10125190), Zo(x, "head").scale.setScalar(.76);
        for (let [L, I, C, _] of [[c, 1, 6969940, !1], [h, 1.9, 4206638, !0]]) { let V = []; L.traverse(O => { O.isMesh && V.push(O) }), V.forEach(O => O.removeFromParent()), ug(L, fa(I, C), _) }
        Object.assign(MC, {old_miner: [l, SC], old_shaman: [x, SC], old_golem: [c, SC], old_boss: [h, SC]});
        return {props: F.props.scene, hero: k0 => { let x = new qo(...H[k0]); x.cls0 = k0; return x }, swordGeo: sword.geometry, swordMat: sword.material}
    }
    /* 새 입체 주인공: 그림이 입혀진 한 몸. 장비 등급은 몸 가장자리 빛과 무기로 보여 준다 */
    async function hero2(c, old, src, C) {
        let g = await glbGet("hero2_" + c), sc = g.scene, X = HERO2X[c] || {}, inner = new pn, root = new pn, names = {}, own; sc.traverse(o => { if (o.isBone) names[o.name] = 1 }); own = names.hips && names.chest && names.head;
        if (!own && !Object.keys(names).length) throw Error("뼈대가 없음"); sc.updateMatrixWorld(!0);
        let bx = new wn().setFromObject(sc), s = (X.tall || 1.8) * UNIT / Math.max(.01, bx.max.y - bx.min.y), K2 = own ? humanClips(sc, C) : retarget(sc, RIGS.mixamo, Bf(src), C);
        inner.scale.setScalar(s); inner.rotation.y = (X.turn || 0) * Math.PI / 180; inner.position.y = (X.y || 0) - bx.min.y * s; inner.add(sc); root.add(inner);
        let has = 0; sc.traverse(m => { if (!m.isMesh) return; if (/^w_/.test(m.name)) return void (has = 1); m.material = sm(m.material.clone(), ".22,.2,.24", "h2" + c); m.userData.h2 = 1; m.receiveShadow = !1; if (m.material.map) m.material.map.anisotropy = 4 });
        // 옛 몸에 든 무기를 손 기준으로 떼어 새 손에 붙인다
        let o0 = old[0], hb = Zo(o0, "handslotr"), nb = Zo(sc, "handslotr"); o0.updateMatrixWorld(!0); root.updateMatrixWorld(!0);
        if (!has && hb && nb) { let inv = hb.matrixWorld.clone().invert(), G = new pn, W = X.w || {}, L = []; o0.traverse(m => { m.isMesh && /^w_/.test(m.name) && L.push(m) }); for (let m of L) { let q = m.geometry.clone(); if (m.isSkinnedMesh) q.applyMatrix4(m.matrixWorld), q.deleteAttribute("skinIndex"), q.deleteAttribute("skinWeight"); else q.applyMatrix4(m.matrixWorld); q.applyMatrix4(inv); let w = new $t(q, m.material.clone()); w.name = m.name; G.add(w) }
            let hs = hb.getWorldScale(new D).x / nb.getWorldScale(new D).x; G.scale.setScalar(hs * (W.scale || 1)); G.rotation.set(...(W.rot || [0, 0, 0]).map(v => v * Math.PI / 180)); G.position.set(...(W.pos || [0, 0, 0])); let P = new pn;
            // 손뼈 방향이 다른 뼈대: 기본 자세에서 옛 손에 쥔 방향 그대로 맞춘다
            if (!own) { let q = nb.getWorldQuaternion(new ze).invert().multiply(inner.quaternion), hd = Zo(o0, "handr"), d = hb.getWorldPosition(new D).sub(hd.getWorldPosition(new D)); P.position.copy(d.applyQuaternion(q).divideScalar(nb.getWorldScale(new D).x)); P.quaternion.copy(q.multiply(hb.getWorldQuaternion(new ze))) }
            P.add(G); nb.add(P) }
        let R = advRM[c] = {}; root.updateMatrixWorld(!0); sc.traverse(m => { if (m.isBone) { let I = m.matrixWorld.clone().invert(); R[m.name] = I; if (m.userData.bn) R[m.userData.bn] = I } }); return [root, K2]
    }
    /* 목록에 적힌 모델 하나 준비. 실패하면 대체 모델 */
    async function modelGet(key) {
        if (MC[key]) return MC[key]; let M = MODELS[key];
        try {
            let g = await glbGet(M.file), sc = g.scene, z = key[0], rim = z === "x" ? "1.2,.7,.1" : (STG[z] || STG.c).rim, C = {}, own = clipsOf(g);
            sc.traverse(m => { if (!m.isMesh) return; let n = m.material.name; if (n === "glow") m.material = new Ae({vertexColors: !0, color: new yt(3, 3, 3)}); else if (n === "mob") m.material = mobMat(m.material.clone(), rim, z); else if (n === "body" && !m.material.map) { m.material = grime(m.material.clone(), rim, "m" + z); m.material.roughness = .72; m.material.metalness = .12 } else m.material = sm(m.material.clone(), rim, "x" + z) });
            if (M.rig === "beast") C = own; else {
                if (M.rig === "own") { let id = Zo(sc, "hips").position.y.toFixed(3); C = {...OWNC[id] || (OWNC[id] = humanClips(sc, SRC.clips))} } else if (M.rig) C = retarget(sc, RIGS[M.rig] || M.rig, SRC.rig, SRC.clips); else C = own;
                for (let a in M.clips || {}) { let c = own[M.clips[a]]; if (!c) continue; C[a] = c; for (let q in ACT) if (ACT[q] === a) C[q] = c } }
            let s = M.scale || 1, inner = new pn, root = new pn; sc.updateMatrixWorld(!0);
            if (M.tall) { let hd = Zo(sc, "head") || M.rig && RIGS[M.rig] && (() => { let r; sc.traverse(o => { !r && o.isBone && /head$/i.test(o.name) && (r = o) }); return r })(), top = hd ? hd.getWorldPosition(new D).y * 1.118 : new wn().setFromObject(sc).max.y; s = M.tall * UNIT / top }
            inner.scale.setScalar(s); inner.rotation.y = (M.turn || 0) * Math.PI / 180; inner.position.y = M.y || 0; inner.add(sc); root.add(inner); return MC[key] = [root, C]
        } catch (e) { console.warn("모델 대체:", key, e.message); return MC[key] = MC[M.fb] || MC.old_miner }
    }
    /* 배경 조각 묶음 */
    var ENV = {}, gfl = (g, M) => { let t = new xe, ix = g.index, n = ix ? ix.count : g.attributes.position.count; for (let a of ["position", "normal", "color"]) { let s = g.attributes[a], o = new Float32Array(n * 3); for (let i = 0; i < n; i++) { let j = ix ? ix.getX(i) : i; for (let c = 0; c < 3; c++) o[i * 3 + c] = s ? s.getComponent(j, c) : .6 } t.setAttribute(a, new le(o, 3)) } M && t.applyMatrix4(M); return t };
    async function envGet(z) {
        if (ENV[z]) return ENV[z]; let G = {};
        try { let g = await glbGet(MODELS[STG[z].env].file); g.scene.updateMatrixWorld(!0); g.scene.children.forEach(n => { let L = []; n.traverse(m => m.isMesh && L.push(gfl(m.geometry, m.matrixWorld))); if (L.length) G[n.name.split("__")[0]] = L.length > 1 ? An(L) : L[0] }) } catch (e) { console.warn("배경 대체:", z, e.message) }
        return ENV[z] = G
    }

