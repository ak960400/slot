    /* ===== 무대마다 다른 것: 상태 이상, 바닥 위험, 날씨, 보스 고유 기술, 새 세트·에픽 효과 ===== */
    var HZ = [], ZT = {hz: 6, fl: 5, vo: 3, nova: 0, storm: 0, act: {}};
    var pickE = () => { let s = Object.values(k.elw).reduce((x, y) => x + y) * Math.random(); for (let x in k.elw) if ((s -= k.elw[x]) < 0) return x; return k.zone };
    // 맞았을 때: 서리=느려짐, 폭풍=잠깐 멈칫, 늪=피가 서서히 닳음. 그 속성 저항이 높으면 짧아진다
    function zoneHit() {
        let st = Zn0().st, r = 1 - ne[EL[k.zone].r] / 100;
        if (st === "chill") T.chl = Math.max(T.chl || 0, 1.8 * r);
        if (st === "jolt" && !(T.jc > 0)) T.jolt = .38 * r, T.jc = 4, Nt.burst(T.x, 1.3, T.z, 12, {sp: 6, l: .3, s: .16, c: [1.8, 1.6, 3]});
        if (st === "venom") T.poi = Math.max(T.poi || 0, 4 * r);
        if (st === "burn") T.brn = Math.max(T.brn || 0, 3 * r)
    }
    var walkMul = () => (T.chl > 0 ? .62 : 1) * (T.jolt > 0 ? .08 : 1) * (k.story && k.car ? .7 : 1);
    var zoneTxt = () => [T.chl > 0 && "느려짐", T.poi > 0 && "중독", T.brn > 0 && "화상"].filter(Boolean).join(" · ");
    function hzAdd(x, z, r, E, l = 4.5, w = 1.1, d = 0, boss = 0) { if (fi(x, z) < 0) return; if (HZ.length > 14) { if (!boss) return; HZ.shift() } HZ.push({x, z, r, E, t: 0, w, l, d, tk: 0}); Nt.warn(x, z, r, w) }
    function zoneTick(i) {
        T.chl -= i; T.jolt -= i; T.jc -= i; let Z = k.zone, on = T.st !== "dead";
        if (T.poi > 0 && on) { T.poi -= i; T.calm = 0; T.hp = Math.max(1, T.hp - ne.hp * .013 * i); Math.random() < i * 14 && Nt.spark(T.x + Ot(-.4, .4), Ot(.4, 1.8), T.z + Ot(-.4, .4), {vy: 1.2, g: 0, l: .6, s: .2, c: [.5, 2, .2]}) }
        if (T.brn > 0 && on) { T.brn -= i; T.calm = 0; T.hp = Math.max(1, T.hp - ne.hp * .009 * i); Math.random() < i * 18 && Nt.spark(T.x + Ot(-.4, .4), Ot(.3, 1.7), T.z + Ot(-.4, .4), {vy: 2.2, g: 0, l: .45, s: .26, c: [2.8, .9, .12]}) }
        if (T.chl > 0) Math.random() < i * 16 && Nt.spark(T.x + Ot(-.5, .5), Ot(.1, 1.6), T.z + Ot(-.5, .5), {vy: .3, g: 0, l: .6, s: .17, c: [.6, 1.6, 2.6]});
        // 바닥 위험
        if (!CU && LOCK && on && k.mode === "play" && DD() > 1 && (ZT.hz -= i) < 0) { ZT.hz = Ot(5, 8.5); let a = Ot(0, 6.28), d = Math.random() < .5 ? 0 : Ot(1.5, 4), x = T.x + Math.cos(a) * d, z = T.z + Math.sin(a) * d, dm = 9 * dR(reqAt(k.depth) / 100);
            if (Z === "l") Jo.push({x, z, t: 0, w: 1.05, on: !1, d: dm * 1.3, r: 2, E: "l", still: 1, bolt: 1}); else hzAdd(x, z, Z === "c" ? 2.3 : 2, Z, 4.5, 1.1, dm) }
        for (let n = HZ.length - 1; n >= 0; n--) {
            let h = HZ[n]; if (!CU) h.t += i; if (h.t < h.w) continue; if (!h.on) { h.on = 1; Nt.crack(h.x, h.z, h.r); ee(h.E === "c" ? "ice" : h.E === "f" ? "fire" : "bubble") }
            let q = CU ? 0 : i * 60 * .35, tk = CU ? T : h; while (Math.random() < q--) { let a = Ot(0, 6.28), d = Math.sqrt(Math.random()) * h.r, c = EL[h.E].c; Nt.spark(h.x + Math.cos(a) * d, .1, h.z + Math.sin(a) * d, h.E === "f" ? {vy: Ot(2, 5), g: 1, l: .55, s: .6, c} : h.E === "c" ? {vy: Ot(.2, .9), g: 0, l: .8, s: .32, c} : {vy: Ot(.4, 1.3), g: 0, l: 1.1, s: .5, c}) }
            if (on && Math.hypot(T.x - h.x, T.z - h.z) < h.r && (tk.tk = (tk.tk || 0) - i) < 0) { tk.tk = .6; if (h.E === "c") T.chl = Math.max(T.chl || 0, 1 - ne.rc / 100); else if (h.E === "p") T.poi = Math.max(T.poi || 0, 2.5); else ts(h.d, h.E) }
            if (!CU && h.t > h.w + h.l) HZ.splice(n, 1)
        }
        // 괴물 중독과 새 장비 효과
        if (!CU) for (let m of [...Me]) if (m.dot > 0 && alive(m)) { m.dot -= i; if ((m.dotT = (m.dotT || 0) - i) < 0) { m.dotT = .5; ya(m, m.dd * .5, {pr: 1, noLs: 1, kb: 0}) } Math.random() < i * 8 && Nt.spark(m.x + Ot(-.4, .4), Ot(.4, 1.6) * m.sc, m.z + Ot(-.4, .4), {vy: 1, g: 0, l: .6, s: .24, c: [.5, 2.2, .2]}) }
        if (on) {
            let near = Me.some(m => alive(m) && m.st !== "spawn" && qn(m, T) < 8);
            if (ne.fx.nova && near && (ZT.nova -= i) < 0) ZT.nova = 3.5, setBurst({c: [.4, 1.5, 2.8], r: 5, d: 1.7 * ne.fx.nova, slow: 2.5, s: "ice"});
            if (ne.fx.bloom && near && (ZT.bloom = (ZT.bloom || 0) - i) < 0) ZT.bloom = 3, setBurst({c: [1.8, .6, 1.6], r: 4.5, d: 1.2 * ne.fx.bloom, s: "bubble"}), xm(ne.hp * .03 * ne.fx.bloom, !0);
            if (ne.fx.pylon) { for (let d of [.8, -.8]) Math.random() < i * 30 && Nt.spark(T.x + Math.cos(T.face) * d, 2.3, T.z - Math.sin(T.face) * d, {sp: .3, g: 0, l: .25, s: .4, c: [1.7, 1.5, 3.4]}); if (near && (ZT.pyl = (ZT.pyl || 0) - i) < 0) ZT.pyl = 2, advBolt(T.x, T.z, 2, ne.atk * 1.1 * ne.fx.pylon, "#b8a8ff", {pr: 1, noLs: 1}, 9) }
            if (ne.fx.storm && ae && Math.hypot(ae.x, ae.y) > .2 && near && (ZT.storm -= i) < 0) ZT.storm = 1.2, advBolt(T.x, T.z, 2, ne.atk * 1.5 * ne.fx.storm, "#b8a8ff");
            for (let a of ne.act || []) { if (!a.cd || !near && a.k !== "cloud") continue; let t = ZT.act; if ((t[a.id] = (t[a.id] || 0) - i) > 0) { if (a.k === "cloud") for (let q = 0; q < 2; q++) { let w = Ot(0, 6.28), d = Ot(1, a.r); Math.random() < i * 45 && Nt.spark(T.x + Math.cos(w) * d, Ot(.1, 1), T.z + Math.sin(w) * d, {vy: .5, g: 0, l: 1, s: .7, c: [.35, 1.3, .12]}) } continue } t[a.id] = a.cd;
                if (a.k === "nova") setBurst({c: [.5, 1.7, 3], r: a.r, d: a.d, stun: 1.1, slow: 3, s: "ice"}); if (a.k === "chain") advBolt(T.x, T.z, a.n, ne.atk * a.d, "#b8a8ff", {pr: 1, noLs: 1}, 10); if (a.k === "cloud") hitR(T.x, T.z, a.r, ne.atk * a.d, {pr: 1, noLs: 1, kb: 0}) }
        }
        // 괴물 소리: 가까운 놈이 가끔 운다
        if (!CU && Me.length && (ZT.vo -= i) < 0) { ZT.vo = Ot(1.4, 3.6); let L = Me.filter(m => alive(m) && m.st !== "spawn" && qn(m, T) < 14); L.length && mv(um(L), 0) }
    }
    function setBurst(a) { Nt.blast(T.x, T.z, a.r, a.c, .6); ee(a.s); for (let j = 0; j < 26; j++) { let w = j / 26 * 6.283; Nt.spark(T.x + Math.cos(w) * 1.2, .3, T.z + Math.sin(w) * 1.2, {vx: Math.cos(w) * a.r * 2.2, vz: Math.sin(w) * a.r * 2.2, vy: 1.5, g: -3, l: .5, s: .4, c: a.c}) } hitR(T.x, T.z, a.r, ne.atk * a.d, {pr: 1, noLs: 1, kb: 3, slow: a.slow, stun: a.stun}) }
    // 때릴 때 붙는 효과
    function onHit(i, e) {
        if (e.pr) return; let f = ne.fx, F = ne.fl || {}; if (f.chill || F.chill) i.slow = Math.max(i.slow, 2);
        if (f.venom || F.venom) { i.dot = 4; i.dd = Math.max(ne.atk * .45 * (f.venom || 1), i.dd || 0) }
        if (f.static && !(ZT.sc > k.play) && Math.random() < .15) { ZT.sc = k.play + .3; da(.02, () => advBolt(i.x, i.z, 5, ne.atk * 2.2 * f.static, "#d0c4ff")) }
        if (f.tenth && (AD.ten = (AD.ten || 0) + 1) >= 10) { AD.ten = 0; let x = i.x, z = i.z; da(.02, () => { AD.bolts.push({a: [x + 1, 12, z + 1], b: [x, .4, z], l: .25, c: "#ffe9a0"}); Nt.blast(x, z, 3, [2.6, 2.2, .9]); ee("thunder"); hitR(x, z, 3, ne.atk * 2.6 * f.tenth, {pr: 1, noLs: 1, kb: 2, stun: .3}) }) }
        if (f.butch && (i.el || i.k.big) && (AD.but = (AD.but || 0) + 1) >= 6) { AD.but = 0; da(.02, () => { if (!alive(i)) return; Nt.trail(i.x, 1.2, i.z, Ot(0, 6), 3, 3.4, 0xff2a2a, .25, .3); Nt.burst(i.x, 1.2, i.z, 30, {sp: 8, l: .5, s: .3, c: [2.8, .2, .2]}); ee("crit"); ya(i, ne.atk * 3.5 * f.butch, {pr: 1, noLs: 1, kb: 0}) }) }
        if (e.ba) for (let a of ne.act || []) if (a.on && !(ZT.act[a.id] > k.play)) { ZT.act[a.id] = k.play + a.on; let x = i.x, z = i.z; da(.02, () => a.k === "smite" ? (AD.bolts.push({a: [x + 1, 11, z + 1], b: [x, .5, z], l: .22, c: "#c8b8ff"}), Nt.blast(x, z, a.r, [1.6, 1.4, 3]), ee("zap"), hitR(x, z, a.r, ne.atk * a.d, {pr: 1, noLs: 1, kb: 2, stun: .25})) : (Nt.blast(x, z, a.r, [.6, 2.2, .3]), hitR(x, z, a.r, ne.atk * a.d, {pr: 1, noLs: 1, kb: 1}))) }
    }
    var hitMul = i => (i.slow > 0 ? (1 + .15 * (ne.fx.chill || 0)) * (ne.fl && ne.fl.shatter ? 1.15 : 1) : 1);
    // 보스 고유 기술
    var ZACT = {
        ring(i, o) { [[4.2, 7], [7.6, 12], [11, 17]].forEach(([R, n], j) => { for (let a = 0; a < n; a++) { let w = a / n * 6.283 + j * .3, x = i.x + Math.cos(w) * R, z = i.z + Math.sin(w) * R; fi(x, z) > .3 && Jo.push({x, z, t: -j * .55, w: .95, on: !1, d: i.dmg * .7, r: 1.35, E: "c", still: 1}) } }) },
        floor(i, o) { for (let j = 0; j < (o ? 9 : 6); j++) { let w = Ot(0, 6.28), d = j ? Ot(2, 8) : 0; hzAdd(T.x + Math.cos(w) * d, T.z + Math.sin(w) * d, 2.1, "f", 6.5, 1.2, i.dmg * .5, 1) } },
        chase(i, o) { for (let j = 0; j < (o ? 10 : 7); j++) da(j * .36, () => alive(i) && k.mode === "play" && T.st !== "dead" && Jo.push({x: T.x, z: T.z, t: 0, w: .78, on: !1, d: i.dmg * .7, r: 1.75, E: "l", still: 1, bolt: 1})) },
        pool(i, o) { for (let j = 0; j < (o ? 8 : 5); j++) { let w = Ot(0, 6.28), d = j ? Ot(2.5, 8) : 0; hzAdd(T.x + Math.cos(w) * d, T.z + Math.sin(w) * d, 2.4, "p", 8, 1.2, 0, 1) } for (let j = 0; j < (o ? 4 : 2); j++) k.queue.push({t: .3 * j, k: "husk", R: MAP.boss}) }
    };
    // 날씨
    function airTick(i) {
        let S = Zn0(), R = 13, x = qe.x + Ot(-R, R), z = qe.z + Ot(-R, R), r = Math.random();
        if (S.air === "ember") r < i * 30 && Nt.spark(x, Ot(-.8, 1), z, {vy: Ot(.6, 1.6), vx: Ot(-.5, .5), vz: Ot(-.5, .5), g: .25, dr: .1, l: 3, s: .085, c: [2.6, .8, .12]});
        if (S.air === "snow") for (let j = 0; j < 2; j++) Math.random() < i * 34 && Nt.spark(qe.x + Ot(-R, R), Ot(4, 9), qe.z + Ot(-R, R), {vy: Ot(-2.4, -1.3), vx: Ot(-1.6, -.3), vz: Ot(-.4, .4), g: 0, dr: 0, l: 3.6, s: Ot(.06, .13), c: [1, 1.2, 1.4]});
        if (S.air === "rain") { for (let j = 0; j < 3; j++) Math.random() < i * 40 && Nt.spark(qe.x + Ot(-R, R), Ot(7, 10), qe.z + Ot(-R, R), {vy: -17, vx: -3, g: 0, dr: 0, l: .55, s: .07, c: [.7, .8, 1.3]}); if ((ZT.fl -= i) < 0) { ZT.fl = Ot(4, 11); ZT.fx = .28; k.mode !== "bag" && ee("thunder") } }
        if (S.air === "spore") { r < i * 26 && Nt.spark(x, Ot(0, 1.4), z, {vy: Ot(.15, .5), vx: Ot(-.3, .3), vz: Ot(-.3, .3), g: 0, dr: 0, l: 4, s: Ot(.07, .14), c: [.55, 1.5, .25]}); Math.random() < i * 5 && Nt.spark(x, .3, z, {vy: .05, vx: .3, g: 0, dr: 0, l: 4, s: 2.6, c: [.05, .085, .025]}) }
        fxAir(i, S); ZT.fx = Math.max(0, (ZT.fx || 0) - i); Bi.intensity = S.sky.si + (ZT.fx > 0 ? (Math.sin(ZT.fx * 70) > -.2 ? 5 : 0) : 0)
    }

    /* ===== 무대 바꾸기: 그 무대 모델만 불러온다 ===== */
    var ZL = {cur: "", job: null}, POOL = {}, PN = [["miner", 9], ["husk", 9], ["shaman", 6], ["golem", 3], ["warrior", 3], ["srogue", 3], ["goblin", 1], ["guard", 1], ["boss", 1]];
    function skySet(z) {
        let s = STG[z].sky; Qe.background.set(s.bg); Qe.fog.color.set(s.fog); Qe.fog.near = s.near; Qe.fog.far = s.far; HEMI.color.set(s.hs); HEMI.groundColor.set(s.hg); HEMI.intensity = s.hi; Bi.color.set(s.sun); Bi.intensity = s.si; Rc.color.set(s.me); worldSkin(z); document.querySelector("meta[name=theme-color]").content = "#" + new yt(s.bg).getHexString()
    }
    async function zonePrep(z) {
        let S = STG[z], keys = [...new Set(Object.values(S.mob).map(m => m.m))]; await Promise.all([envGet(z), floorPrep(z), ...keys.map(modelGet)]);
        if (!POOL[z]) { let P = POOL[z] = {}; for (let [a, n] of PN) { let M = await modelGet(S.mob[a].m); P[a] = Array.from({length: n}, (_, i) => { let u = new qo(...M); mobPick(u.obj, i); u.obj.visible = !1; Qe.add(u.obj); return {a: u, on: !1, a0: a} }) } }
    }
    async function zoneSet(z) {
        if (ZL.cur === z) { ZL.job = null; return } let my = ZL.job = {}; await zonePrep(z); if (ZL.job !== my) return;
        wipe(); ZL.cur = z; Xo = POOL[z]; for (let q in POOL) if (q !== z) for (let a in POOL[q]) for (let o of POOL[q][a]) o.on = !1, o.a.obj.visible = !1; skySet(z);
        if (k.mode === "menu" || k.mode === "load") { worldBuild(genMap(1 + off(z))); let q = tn(MAP.start.r, MAP.start.u - 1); T.x = q.x, T.z = q.z; Xe.k.obj.position.set(T.x, 0, T.z); qe.set(T.x, 0, T.z) }
        for (let a in Xo) Xo[a][0].a.obj.visible = !0; try { Pi.compile(Qe, sn) } catch (e) { console.error(e) } for (let a in Xo) Xo[a][0].a.obj.visible = !1
    }
    function zonePick(z) { if (!STG[z]) return; AD.dp[k.zone] = k.depth; k.zone = z; k.depth = po(AD.dp[z] || 1, 1, AD.mx[z] || 1); zoneSet(z).catch(e => console.error(e)) }

    /* ===== 괴물 소리: 종류마다 다른 목소리, 몸이 크면 낮게 ===== */
    var VO = {dead: ["moan", 105], husk: ["shriek", 330], hound: ["snarl", 150], priest: ["chant", 88], knight: ["clank", 120], brute: ["bellow", 62], golem: ["bellow", 55], fiend: ["screech", 520], spider: ["hiss", 200], crawler: ["hiss", 420], boss: ["bellow", 42], gob: ["wheeze", 78], miner: ["moan", 110], shaman: ["chant", 95]}, voT = 0;
    function gv(ty, f0, f1, d, v, F0, F1, rasp = 0, Q = 4, t = oe.currentTime) {      // 목청: 톱니파 + 거친 떨림 + 입 모양 필터
        let o = oe.createOscillator(), b = oe.createBiquadFilter(), g = oe.createGain(); o.type = ty; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + d); b.type = "bandpass"; b.Q.value = Q; b.frequency.setValueAtTime(F0, t); b.frequency.exponentialRampToValueAtTime(F1, t + d);
        g.gain.setValueAtTime(1e-4, t); g.gain.linearRampToValueAtTime(v, t + d * .25); g.gain.exponentialRampToValueAtTime(1e-4, t + d); if (rasp) { let l = oe.createOscillator(), a = oe.createGain(); l.type = "square"; l.frequency.value = rasp; a.gain.value = f0 * .35; l.connect(a); a.connect(o.frequency); l.start(t); l.stop(t + d + .05) } o.connect(b); b.connect(g); g.connect(MG); o.start(t); o.stop(t + d + .05)
    }
    // how: 0 울음, 1 공격, 2 죽음
    function mv(m, how) {
        if (!oe || !no || oe.state !== "running") return; let t = oe.currentTime; if (t - voT < (how === 2 ? .07 : .13)) return; voT = t; let S = Zn0().mob[m.kind], key = S ? S.m.split("_")[1] : "dead", [w, f] = VO[key] || VO.dead, p = f / Math.sqrt(m.k.big ? 1 : m.vr || 1) * Ot(.88, 1.14) * (how === 1 ? 1.18 : 1), v = .5 / (1 + qn(m, T) * .13) * (m.k.big ? 1.5 : 1) * (how ? 1.15 : .8), e = how === 2 ? .55 : 1;
        if (w === "moan") gv("sawtooth", p * 1.15, p * .7 * e, how === 1 ? .45 : Ot(.8, 1.3), v, 420, 260, 0, 5), gv("sawtooth", p * 1.16, p * .69 * e, how === 1 ? .45 : 1, v * .6, 900, 600, 27, 7);
        if (w === "shriek") gv("sawtooth", p * .8, p * 1.7 * e, how === 1 ? .3 : .55, v * .55, 1100, 2400, 58, 3), Nn(2400, 3600, .35, .12 * v, "bandpass", 3);
        if (w === "snarl") { gv("sawtooth", p, p * .75, how ? .3 : .6, v, 520, 380, 34, 2); if (how) gv("square", p * 2.2, p * 1.1 * e, .16, v * .7, 900, 500, 0, 2, t + .1) }
        if (w === "chant") for (let q of [1, 1.06, 1.5]) gv("sawtooth", p * q, p * q * (how === 2 ? .5 : .97), how === 1 ? .6 : 1.2, v * .45, 520, 780, 6, 6);
        if (w === "clank") { for (let q of [1, 2.76, 4.1]) Be(p * q * 5, p * q * 4.9, .28, .06 * v, "square"); gv("sawtooth", p * .8, p * .6 * e, .5, v * .7, 300, 220, 19, 3) }
        if (w === "bellow") gv("sawtooth", p * 1.25, p * .7, how === 1 ? .6 : 1.2, v, 260, 170, 23, 2), gv("square", p * .63, p * .4, 1, v * .6, 180, 110, 0, 2), Nn(420, 120, .9, .25 * v, "lowpass", 2);
        if (w === "screech") gv("sawtooth", p * 1.5, p * .8 * e, .38, v * .45, 2600, 1500, 90, 2.5), gv("square", p * 1.53, p * .82 * e, .35, v * .2, 3400, 2100, 0, 3);
        if (w === "hiss") { Nn(5200, 2600, how ? .28 : .5, .34 * v, "highpass", 1); for (let j = 0; j < 5; j++) Nn(p * 9, p * 7, .025, .3 * v, "bandpass", 9, t + j * Ot(.03, .06)) }
        if (w === "wheeze") { gv("sawtooth", p, p * .72 * e, how ? .5 : .9, v * .8, 380, 240, 31, 3); Nn(900, 420, how ? .4 : .8, .2 * v, "bandpass", 2); for (let j = 0; j < 3; j++) Be(p * 21 + j * 370, p * 20 + j * 350, .16, .035 * v, "triangle", t + .12 + j * Ot(.07, .13)) }
    }

