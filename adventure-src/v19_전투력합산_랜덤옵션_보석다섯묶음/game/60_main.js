    var Dt = i => document.getElementById(i),
        po = (i, t, e) => Math.min(e, Math.max(t, i)),
        jo = (i, t) => {
            let e = (t - i) % (Math.PI * 2);
            return e > Math.PI && (e -= Math.PI * 2), e < -Math.PI && (e += Math.PI * 2), e
        },
        qn = (i, t) => Math.hypot(i.x - t.x, i.z - t.z),
        Eg = matchMedia("(pointer:coarse)").matches,
        Qe = new Rs;
    Qe.background = new yt(1443589);
    Qe.fog = new Cs(1902853, 26, 62);
    var sn = new Ve(36, 1, 1, 120),
        xg = Dt("c"),
        Pi = new Lf({
            canvas: xg,
            antialias: !1,
            powerPreference: "high-performance"
        });
    Pi.shadowMap.enabled = !0;
    Pi.shadowMap.type = xp;
    Pi.toneMapping = Nr;
    Pi.toneMappingExposure = 1.3;
    var Yr = Math.min(devicePixelRatio || 1, Eg ? 1.6 : 1.75),
        Ui, dc, wc = !0,
        bm = 22;
    var HEMI = new Zs(8162504, 16730640, .95); Qe.add(HEMI);
    var Bi = new No(13620479, 2.3);
    Bi.castShadow = !0;
    Bi.shadow.mapSize.set(1024, 1024);
    Object.assign(Bi.shadow.camera, {
        left: -14,
        right: 14,
        top: 14,
        bottom: -14,
        near: 1,
        far: 50
    });
    Bi.shadow.bias = -.0012;
    Bi.shadow.normalBias = .03;
    Qe.onBeforeRender = () => { HU.hK.value = 1 }; Qe.onAfterRender = () => { HU.hK.value = 0 };
    Qe.add(Bi, Bi.target);
    var Rc = new ji(16747066, 30, 13, 1.5),
        ma = new ji(16738842, 0, 18, 1.5);
    Qe.add(Rc, ma);
    var Ec = Dt("o"),
        Le = Ec.getContext("2d"),
        Oi = 1,
        di = 1,
        ca = 1;

    function vc() {
        Oi = innerWidth, di = innerHeight, sn.aspect = Oi / di;
        let i = Math.tan(sn.fov * Math.PI / 360);
        if (bm = po(7.4 / (i * sn.aspect), 24, 34), sn.updateProjectionMatrix(), Pi.setPixelRatio(Yr), Pi.setSize(Oi, di, !1), !Ui) {
            let t = new Fe(4, 4, {
                type: hn,
                samples: 4
            });
            Ui = new Vf(Pi, t), Ui.addPass(new Nf(Qe, sn)), dc = new Gr(new at(Oi / 2, di / 2), .5, .6, 1);
            {
                let e = dc.materialHighPassFilter;
                e.fragmentShader = e.fragmentShader.replace(/vec4 texel = texture2D\( tDiffuse, vUv \);/, "vec4 texel=texture2D(tDiffuse,vUv);if(!(texel.r>=0.&&texel.g>=0.&&texel.b>=0.))texel=vec4(0.);texel=min(texel,vec4(24.));"), e.fragmentShader.includes("vec4(24.)") || console.error("bloom guard missing")
            }
            Ui.addPass(dc), Ui.addPass(new Uf)
        }
        Ui.setPixelRatio(Yr), Ui.setSize(Oi, di), ca = Math.min(devicePixelRatio || 1, 2), Ec.width = Oi * ca, Ec.height = di * ca, Nt && (Nt.pm.uniforms.k.value = di * Yr / (2 * i))
    }

    /* ===== 상태 ===== */
    var Nt, Xe, Yo, wm, $f = new D, LASTF = 100,
        BUF = {atk: 0, luck: 0, gold: 0, xp: 0, oil: 0},
        AD = {got: {}, mx: {c: 1, f: 1, l: 1, p: 1}, dp: {}, pity: 0, epity: 0, bagX: 0, mat: {}, name: "", auto: !1, hold: 0, sell: 0, pick: 0, equip: 1, route: 0, vib: 1, died: 0, block: null, bolts: [], fire: [], stk: 0, dir: 0, sx: 0, sz: 0, sT: 0, tot: {k: 0, e: 0, s: 0, b: 0}, stone: 0, gem: {}, pets: [], pet: -1, eggs: [], sl: {k: [0, 1, -1, -1], m: [0, 1, -1, -1], r: [0, 1, -1, -1]}, mail: {r: [], s: []}, alt: {}, sw: null},
        k = {mode: "load", zone: "c", depth: 1, room: 0, gold: 0, kills: 0, play: 0, slow: 1, stop: 0, shake: 0, queue: [], boss: null, won: 0},
        T = {x: 0, z: 0, r: .45, face: 0, cls: "k", lv: 1, xp: 0, hp: 100, pot: 3, eq: Object.fromEntries(SLOTS.map(x => [x, null])), bag: [], cd: {s0: 0, s1: 0, s2: 0, s3: 0, roll: 0, pot: 0}, cm: {}, st: "idle", t: 0, combo: 0, inv: 0, buf: 0, y: 0, cry: 0, rapid: 0, calm: 9};
    Object.defineProperty(AD, "max", {get: () => AD.mx[k.zone] || 1, set: v => { AD.mx[k.zone] = v }});      // 무대마다 따로 적는 최고 층
    // 권장 전투력 (12-28, 전투력 = 공격 + 생존 으로 바뀌면서 다시 잼): 층마다 그 층에서 나올 만한 장비를 입혀 잰 값이다.
    // 서리 100층은 끝까지 키운 캐릭터의 한계(생존까지 챙겨 8천만~9천5백만)의 절반이라 실제로 이길 수 있다. 다른 무대는 off 만큼 더 높다
    var lgI = (P, x) => { let i = 1; while (i < P.length - 1 && x > P[i][0]) i++; let [a, u] = P[i - 1], [b, v] = P[i]; return [a, u, b, v] };
    var REQ = (() => { let R = [0], P = [[1, 60], [2, 150], [3, 340], [5, 650], [8, 1150], [10, 1700], [15, 3400], [20, 7000], [25, 15e3], [30, 33e3], [40, 145e3], [50, 54e4], [60, 2e6], [80, 9e6], [100, 4e7], [118, 7e7], [125, 8e7]], rd = v => { let u = 10 ** Math.max(1, Math.floor(Math.log10(v)) - 1); return Math.round(v / u) * u }; for (let d = 1; d <= 125; d++) { let [a, u, b, v] = lgI(P, d); R[d] = rd(u * (v / u) ** ((d - a) / (b - a))) } return R })();
    // 큰 수는 짧게: 9,800 / 62만 / 1억 2천만
    function bigN(v) { v = Math.round(v); if (v < 1e5) return v.toLocaleString(); if (v < 1e8) return (v < 1e6 ? Math.floor(v / 1e3) / 10 : Math.floor(v / 1e4)).toLocaleString() + "만"; let a = Math.floor(v / 1e8), b = Math.floor(v % 1e8 / 1e7); return a.toLocaleString() + "억" + (b ? ` ${b}천만` : "") }
    // 괴물 세기: 그 권장 전투력의 장비가 실제로 때리는 힘과 버티는 힘을 재서 맞춘 표 [권장, 생명력 배수, 공격 배수]. 사이는 비율로 잇는다
    var FRC = [[60, .97, .85], [231, 3.7, 2.73], [572, 9.3, 5.5], [1615, 26, 11.9], [7300, 116, 38], [33.5e3, 510, 125], [151e3, 2700, 397], [127e4, 27.8e3, 2130], [65e5, 178e3, 8900], [14e6, 400e3, 17e3]];
    var frc = (R, j) => { let i = 1; while (i < FRC.length - 1 && R > FRC[i][0]) i++; let A = FRC[i - 1], B = FRC[i], t = Math.log(R / A[0]) / Math.log(B[0] / A[0]); return A[j] * (B[j] / A[j]) ** t }, hR = R => frc(R * 100, 1), dR = R => frc(R * 100, 2);
    var fxp = d => 1 + .45 * (d - 1), xc = () => Math.round(1500 * fxp(Math.max(1, T.lv / 2)) * (.22 + T.lv * T.lv / 700)), needS = R => Math.round(R * .15), pwOk = (R, s = ne) => s.pw >= R && s.ps >= needS(R), canAuto = (d, z) => (d < LASTF || !!k.story) && pwOk(reqAt(d, z));
    // 전투력 한 줄: 공격 + 생존. 모자란 까닭도 한 곳에서 낸다
    var pwSum = (s = ne) => `공격 <b class="pA">${bigN(s.pa)}</b> + 생존 <b class="pS">${bigN(s.ps)}</b>`, pwWhy = (R, s = ne) => s.pw < R ? `전투력이 ${bigN(R - s.pw)} 모자랍니다` : s.ps < needS(R) ? `생존이 부족합니다. ${bigN(needS(R))}이 필요한데 지금 ${bigN(s.ps)}입니다` : "";
    var ne = advStat({}); T.hp = ne.hp;
    var Me = [], Zn = [], so = [], PS = [], ZN = [], CH = [], jf = [], Gf = [], Jo = [], RINGS = [], ha, Sm = [], AR = [], OB = [], chM = [], petO = null;
    var Xo = {};
    var Tg = {
            miner: {hp: 56, dmg: 12, sp: 3.1, r: .45, xp: 9, range: 1.75, wind: .5, name: "불타는 광부", scale: 1.02},
            husk: {hp: 42, dmg: 10, sp: 3.9, r: .42, xp: 8, range: 1.65, wind: .42, name: "", scale: 1},
            shaman: {hp: 44, dmg: 14, sp: 2.3, r: .45, xp: 14, range: 9, wind: .75, name: "잿불 주술사", scale: 1.06},
            warrior: {hp: 120, dmg: 18, sp: 3, r: .55, xp: 24, range: 2.1, wind: .62, name: "재의 기사", scale: 1.16},
            srogue: {hp: 70, dmg: 13, sp: 4.5, r: .45, xp: 20, range: 1.7, wind: .36, name: "그을린 자객", scale: 1.06},
            golem: {hp: 330, dmg: 26, sp: 1.9, r: .95, xp: 45, range: 2.7, wind: .95, name: "돌 골렘", scale: 1.75, big: 1},
            goblin: {hp: 150, dmg: 0, sp: 5.4, r: .45, xp: 40, range: 0, wind: 1, name: "보물 고블린", scale: .84},
            guard: {hp: 1050, dmg: 27, sp: 2.7, r: 1.05, xp: 130, range: 3.4, wind: .95, name: "파수꾼", scale: 2.05, big: 1},
            boss: {hp: 3600, dmg: 33, sp: 2.1, r: 2.1, xp: 420, range: 4.6, wind: 1.05, name: "화염의 지배자", scale: 4.1, big: 1}
        }, tn = (i, t) => { let e = Gn(i, t); return {x: e[0], z: e[1]} };
    var BOSSN = bossN, josa = (s, a, b) => s + ((s.charCodeAt(s.length - 1) - 44032) % 28 ? a : b);
    var AFX = {fast: ["신속한", [1.2, 2.4, .3], 0x8aff3a], boom: ["폭발하는", [2.6, .8, .1], 0xff7a1a], bolt: ["낙뢰의", [.5, 1.6, 2.6], 0x3ac8ff], shield: ["철갑의", [.6, .8, 2.6], 0x6a7aff], leech: ["흡혈의", [2.6, .15, .3], 0xff2a4a]};
    var MTN = [[1, 1, 1], [1.4, .78, .66], [.7, .95, 1.4], [.78, 1.3, .72], [1.3, 1.14, .62], [1.12, .72, 1.34], [.62, .62, .68], [1.45, 1.4, 1.32]];      // 괴물 몸 빛깔: 같은 종류도 한 마리씩 다르게

    function ro(i, t, e, n, o, r = 1) { Gf.push({x: i + Ot(-.3, .3), y: t, z: e, t: n, c: o, s: r, l: .85}); Gf.length > 60 && Gf.shift() }
    var Rn = i => CU || (k.shake = Math.max(k.shake, i)), Kf = i => CU || (k.stop = Math.max(k.stop, i)), buzz = p => { if (!CU && AD.vib && navigator.vibrate) try { navigator.vibrate(p) } catch { } };
    function tu(i, t, e = 36) { if (CU) return; ma.position.set(i, 2 + hgt(i, t), t), ma.intensity = e }
    var jr = [], da = (i, t) => jr.push({t: i, f: t, ow: CU | 0}), hm;
    function oo(i, t = "", e = 2600) {
        Dt("msg").innerHTML = ""; let n = document.createElement("b"); n.textContent = i; let o = document.createElement("i"); o.textContent = t;
        Dt("msg").append(n, o), Dt("msg").className = "on", clearTimeout(hm), hm = setTimeout(() => Dt("msg").className = "", e)
    }
    var io = i => Dt("goal").textContent = i;
    var alive = i => i.on && i.st !== "dead";

    /* ===== 몬스터 나오기 ===== */
    function Qf(i, t, e) {
        let el = i.endsWith("*"); if (el) i = i.slice(0, -1);
        let o = Xo[i].find(p => !p.on); if (!o) { if (i === "boss" || i === "guard" || i === "goblin") return null; o = Xo.miner.find(p => !p.on) || Xo.husk.find(p => !p.on) || Xo.shaman.find(p => !p.on); if (!o) return null; i = o.a0 }
        let r = Tg[i], S = Zn0().mob[i], V = S.v ? Ot(...S.v) : 1, dd = DD(), R = reqAt(k.depth) / 100, hp = r.hp * (S.hp || 1) * V * hR(R) * (dd === 1 ? .8 : dd === 2 ? 1.3 : 1 + .035 * Math.min(6, dd - 1)) * (el ? 4.2 : 1) * htAt(k.depth) * (k.hm || 1) * gMul(i)[0], a = o.a.obj, E = pickE();
        if (o.mark) o.mark = null;
        Object.assign(o, {on: !0, kind: i, k: r, x: t, z: e, hp, max: hp, dmg: r.dmg * V ** .5 * dR(R) * (el ? 1.3 : 1) * (k.dm || 1) * gMul(i)[1], tg: null, tau: 0, tT: 0, bnd: 0, sp: r.sp * (S.sp || 1) / V ** .4 * (drule(27) ? 1.2 : 1), r: r.r * V ** .7 * (el ? 1.2 : 1), vr: V, hy: (MODELS[S.m] || {}).rig === "beast" ? 1.55 : /^old_/.test(S.m) ? 2.2 : 2.65, sc: S.s * V * (el ? 1.25 : 1), dot: 0, dd: 0, el, af: el ? um(Object.keys(AFX)) : null, E, st: "spawn", t: 0, face: Math.atan2(T.x - t, T.z - e), kx: 0, kz: 0, stun: 0, slow: 0, cool: Ot(.2, 1), fireT: 0, hitT: 0, side: Math.random() < .5 ? 1 : -1, n: 0, rage: !1, sh: 0, dt: 1, wk: 0, aT: 2, life: 0, fired: !1});
        if (o.af === "fast") o.sp *= 1.5; if (o.af === "shield") o.sh = hp * .35;
        o.lee = 0; o.dum = 0; o.gb = 0; o.nm = i === "boss" ? BOSSN(k.depth) : i === "guard" ? S.n2 || BOSSN(k.depth).split("의 ")[0] + "의 파수꾼" : (o.af ? AFX[o.af][0] + " " : "") + S.n;
        let tn0 = i === "boss" ? MTN[0] : um(MTN); for (let m of o.a.mats) { m.color.copy(m.userData.c0); m.color.r *= tn0[0]; m.color.g *= tn0[1]; m.color.b *= tn0[2]; m.userData.e1 = m.userData.e1 || m.userData.e0.clone(); m.userData.e0.copy(m.userData.e1); if (o.af) m.userData.e0.set(AFX[o.af][2]).multiplyScalar(.32); m.emissive.copy(m.userData.e0) }
        Qr(o, o.r + .2); a.visible = !0, a.scale.setScalar(o.sc), a.position.set(o.x, 0, o.z), a.rotation.y = o.face, o.a.flash = 0;
        o.spawnD = i === "boss" ? 2.6 : r.big ? 1.5 : 1.1, o.a.play(r.big ? "Skeletons_Awaken_Floor" : "Spawn_Ground_Skeletons", {dur: o.spawnD, loop: !1, fade: 0, restart: !0}), Me.push(o);
        Nt.burst(t, .2, e, 18, {sp: 3, up: 1.6, l: .7, s: .22}), Nt.chips(t, .2, e, 5, 4864565, 3), Nt.blast(t, e, r.r * 3, o.af ? AFX[o.af][1] : EL[E].c), r.big && ee("stone"); k.story && stMob(o); return o
    }
    function spot(m) { if (m.parts) { for (let e = 0; e < 60; e++) { let x = m.r + Ot(-13, 13), y = m.u + Ot(-13, 13); if (rmD(m, x, y) < 2.6) continue; let r = tn(x, y); if (qn(r, T) > 4.5 && $o.every(b => b.off || Math.hypot(b.x - r.x, b.z - r.z) > b.r + 1)) return r } return tn(m.r, m.u) } for (let e = 0; e < 30; e++) { let n = Math.random() * 6.28, o = m.R * Ot(.2, .72), r = tn(m.r + Math.cos(n) * o, m.u + Math.sin(n) * o); if (qn(r, T) > 4.5 && $o.every(b => b.off || Math.hypot(b.x - r.x, b.z - r.z) > b.r + 1)) return r } return tn(m.r, m.u) }
    function wave(m) { k.story && stWave(m); m.waves[m.wave++].forEach((x, i) => k.queue.push({t: i * .22, k: x, R: m})) }

    /* ===== 피해 ===== */
    var advMul = (i, e) => (1 + ne.all / 100) * (i.el || i.k.big ? (1 + ne.bd / 100) * (BUF.oil > 0 ? 1.25 : 1) : 1) * (e.sk ? 1 + ne.sk / 100 : 1) * hitMul(i) * (k.ml || 1) * (i.dt || 1) * (i.wk > k.play ? 1.1 : 1) * (1 + .02 * AD.stk) * (AD.seal > 0 ? 1 + .12 * (ne.fx.seal || 1) : 1) * (T.cry > 0 ? 1.35 : 1) * (BUF.atk > 0 ? 1.2 : 1) * (ne.fx.exec && i.hp < i.max * .3 ? 1 + .6 * ne.fx.exec : 1);
    var gap = () => k.sp === "tr" ? 1 : po(reqAt(k.depth) / ne.pw, 1, 5), gapS = () => k.sp === "tr" ? 1 : Math.max(gap(), po(needS(reqAt(k.depth)) / ne.ps, 1, 5));      // 권장 전투력에 모자란 만큼 맞으면 더 아프고, 때려도 덜 들어간다
    function ya(i, t, e = {}) {
        if (!alive(i) || i.st === "spawn" && i.k.big) return !1;
        let n = Math.random() * 100 < ne.crit, o = t * Ot(.9, 1.12) * (n ? 1 + ne.cd / 100 : 1) * advMul(i, e) / gap() ** .6;
        n && !e.pr && !(AD.bc > 0) && (ne.fx.bolt || ne.fl.cbolt) && (AD.bc = .16, da(.03, () => { ne.fl.cbolt && advBolt(i.x, i.z, 4, ne.atk * .9, "#4fd8ff"); ne.fx.bolt && advBolt(i.x, i.z, 3, ne.atk * 1.1 * ne.fx.bolt, "#ffb03a") })); if (n && ne.fx.seal) AD.seal = 3;
        o = Math.max(1, Math.round(o)); if (i.sh > 0) { i.sh -= o; o = Math.round(o * .35); i.sh <= 0 && Nt.blast(i.x, i.z, 3, [.6, .8, 2.6]) }
        i.hp -= o, i.hitT = 2.5, i.a.flash = n || e.sk ? 2.4 : 1.3; if ((n || e.sk) && !e.pr && !(FX.hs > k.play)) FX.hs = k.play + .16, FXQ() && (Kf(e.sk ? .045 : .035), Rn(e.sk ? .16 : .1)); T.calm = 0; if (AD.nz < 8) AD.nz = 0;
        let r = i.sc, s = i.k.big; ro(i.x, 1.9 * r, i.z, o >= 1e5 ? bigN(o) : o, n ? "#ffd23a" : "#fff", n ? 1.5 : 1), ee(n ? "crit" : s ? "stone" : "hit"), s || ee("bone");
        let a = i.x - T.x, p = i.z - T.z, f = Math.hypot(a, p) || 1;
        Nt.burst(i.x - a / f * i.r * .7, 1.1 * Math.min(r, 2), i.z - p / f * i.r * .7, n ? 14 : 7, {sp: 7, up: .8, l: .35, s: .17, vx: a / f * 3, vz: p / f * 3}), Nt.chips(i.x - a / f * i.r * .6, 1.1 * Math.min(r, 2), i.z - p / f * i.r * .6, s ? 3 : 2, s ? 5917254 : 13483950, 4, .1);
        let u = (e.kb ?? 4) * (s ? .12 : i.el ? .4 : 1); i.kind !== "boss" && (i.kx += a / f * u, i.kz += p / f * u), e.stun && i.kind !== "boss" && (i.stun = Math.max(i.stun, e.stun * (s || i.el ? .4 : 1))), e.slow && (i.slow = Math.max(i.slow, e.slow));
        !s && !i.el && i.st !== "spawn" && i.kind !== "goblin" && (e.kb ?? 4) > 2 && (i.st = "hit", i.t = 0, i.a.play(Math.random() < .5 ? "Hit_A" : "Hit_B", {dur: .36, loop: !1, restart: !0, fade: .05}));
        ne.lsp && !e.noLs && AD.lb > 0 && T.hp < ne.hp && (r = Math.min(AD.lb, ne.hp * ne.lsp / 100), AD.lb -= r, xm(r, !0)), mythHit(i, e, n), i.hp <= 0 ? alive(i) && Em(i) : onHit(i, e); return !0
    }
    function Em(i) {
        i.st = "dead", i.t = 0, i.hp = 0, k.kills++, advKill(i); let ow = CU | 0; hSw(0); Em2(i); hSw(ow) }
    function Em2(i) {
        mv(i, 2); btAdd("kill", 1); i.el && btAdd("elite", 1); let t = i.k.big; i.mark && (i.mark.on = !1, i.mark.m.visible = !1, i.mark = null);
        i.a.play(t ? "Death_A" : "Death_C_Skeletons", {dur: t ? 1.2 : .9, loop: !1, fade: .05, restart: !0}), Nt.burst(i.x, 1, i.z, t ? 50 : 22, {sp: 6, up: 1.2, l: .8, s: .25}), Nt.chips(i.x, 1, i.z, t ? 18 : 7, t ? 5522495 : 13812912, t ? 8 : 5, t ? .28 : .13), ptXp(i.k.xp * fxp(DD()) * (i.el ? 3 : 1) * (k.story ? 1.5 : 1) * (BUF.xp > 0 ? 2 : 1)); petXp(i);
        if (i.af === "boom") Jo.push({x: i.x, z: i.z, t: 0, w: 1.1, on: !1, d: i.dmg * 1.4, r: 3, E: i.E, still: 1});
        if (i.kind === "boss") { Pg(i); return }
        let q = Math.random, drop = (o, n = 1) => { for (let j = 0; j < n; j++) Zn.push(ga(o(), i.x, i.z)) };
        if (i.kind === "goblin") { drop(() => ({gold: gold(30)}), 9); drop(() => ({it: advDrop("elite", 1)}), 2); drop(() => ({stone: 4})); drop(rgem); oo("보물 도둑을 잡았습니다", "", 1800); ee("legend") }
        else if (i.kind === "guard") { q() < stDrop() && drop(() => ({it: advDrop("elite", 1)})); drop(() => ({stone: 4})); drop(() => ({gold: gold(40)}), 3); drop(() => ({pot: 1})); q() < .15 && drop(rgem) }
        else if (i.el) { q() < .7 * stDrop() && Jr(advDrop("elite"), i.x, i.z); drop(() => ({gold: gold(35)}), 2); q() < .6 && drop(() => ({stone: 2})); q() < .12 && drop(rgem); q() < .02 && drop(() => ({egg: 1})); q() < .15 && drop(() => ({pot: 1})) }
        else if (AD.tot.k <= 3 && !T.eq.w) Jr(advMake(1, 1, "w"), i.x, i.z);
        else { q() < (t ? .9 : .5) && drop(() => ({gold: gold(t ? 40 : 11)})); q() < (t ? .3 : .06) * stDrop() && Jr(advDrop(t ? "golem" : "mob"), i.x, i.z); q() < (t ? .5 : .05) && drop(() => ({stone: t ? 2 : 1})); q() < (t ? .04 : .006) && drop(rgem); q() < .002 && drop(() => ({egg: 1})); q() < (t ? .15 : .035) && drop(() => ({pot: 1})) }
        t ? (ee("boom"), Rn(.5)) : Kf(.03)
    }
    var gold = b => Math.round(b * Ot(.7, 1.3) * (1 + (DD() - 1) * .3)), rgem = () => ({gem: um(Object.keys(GEM)) + Math.min(7, 1 + (DD() / 15 | 0) + (Math.random() < .12 + DD() % 15 * .025 ? 1 : 0))});
    function Ag(i) {
        if (T.lv >= 100) { T.xp = 0; return }
        for (T.xp += i; T.xp >= xc() && T.lv < 100;) {
            T.xp -= xc(), T.lv++, mythGrow(), ne = advStat(T.eq), T.hp = ne.hp, ee("level"), Nt.blast(T.x, T.z, 4.5, [2.4, 1.8, .5], .7);
            for (let t = 0; t < 50; t++) Nt.spark(T.x + Ot(-.8, .8), Ot(0, .4), T.z + Ot(-.8, .8), {vy: Ot(3, 7), g: -1, l: 1, s: .2, c: [2.2, 1.7, .5]});
            ro(T.x, 2.8, T.z, "레벨 " + T.lv, "#ffe27a", 1.6); let s = SK[T.cls].findIndex(x => x.lv === T.lv); if (s > 0) { let L = AD.sl[T.cls], e = L.indexOf(-1); if (e >= 0) L[e] = s, CU || skBtns(); CU || oo("새 스킬: " + SK[T.cls][s].n, e >= 0 ? "버튼에 끼웠습니다" : "가방의 스킬 칸에서 골라 끼우세요", 3e3) } bagDirty = 1
        }
        uo()
    }
    function xm(i, t) { let e = T.hp; T.hp = Math.min(ne.hp, T.hp + i), !t && T.hp > e && ro(T.x, 2.3, T.z, "+" + Math.round(T.hp - e), "#7dff9a", 1.1) }
    function ts(i, E = "f", pure) {
        if (T.inv > 0 || T.st === "dead" || k.mode !== "play") return !1; k.lh = pure === 1 ? 1 : 0; if (!pure && mythHurt()) return !0;
        let K = Kdef(T.lv), i0 = i / (12 * dR(reqAt(k.depth) / 100)); i = pure ? i : Math.max(1, Math.round(i * Ot(.9, 1.1) * K / (K + ne.def) * ne.dr * (1 - ne[EL[E].r] / 100) * (T.cry > 0 ? .75 : 1) * (T.st === "rush" ? .6 : 1) * (T.pg > 0 ? .7 : 1) * (T.cls === "k" ? po(.72 - .012 * (DD() - 20), .52, .72) : 1) * gapS() ** .9));
        // 장비가 좋아도 한 대에 생명력의 몇 %는 단다. 권장 전투력을 크게 넘으면 줄어든다
        if (!pure) i = Math.max(i, Math.round(ne.hp * .04 * i0 * ne.dr * (T.cry > 0 ? .75 : 1) * (T.st === "rush" ? .6 : 1) * (T.pg > 0 ? .7 : 1) * po(1.5 * reqAt(k.depth) / ne.pw, .25, 1)));
        // 마법사 보호막: 생명력이 40% 아래로 떨어질 때 저절로 켜진다 (최대 생명력의 30%, 6초, 25초마다)
        if (T.cls === "m") {
            if (!(AD.shT > 0) && T.hp - i < ne.hp * .4) { AD.sh = ne.hp * .3; AD.shL = 6; AD.shT = 25; ro(T.x, 3, T.z, "보호막!", "#8fd8ff", 1.5); ee("level"); Nt.blast(T.x, T.z, 3.2, [.5, 1.6, 2.8], .6) }
            if (AD.sh > 0) { let a = Math.min(AD.sh, i); AD.sh -= a; i = Math.round(i - a); AD.sh <= 0 && Nt.burst(T.x, 1.2, T.z, 20, {sp: 6, l: .5, s: .22, c: [.5, 1.6, 2.8]}); if (i <= 0) { T.inv = .35; T.calm = 0; ro(T.x, 2.3, T.z, "막음", "#8fd8ff", 1); ee("hit"); return !0 } }
        }
        pure || zoneHit(), T.hp -= i, T.inv = .35, T.calm = 0, ro(T.x, 2.3, T.z, "-" + Math.round(i), "#" + EL[E].h.toString(16).padStart(6, "0"), 1.2), ee("hurt"), Rn(.3), Xe.k.flash = .8, CU || (Dt("dmg").classList.remove("on"), Dt("dmg").offsetWidth, Dt("dmg").classList.add("on")), Nt.burst(T.x, 1, T.z, 8, {sp: 5, l: .4, s: .2, c: EL[E].c});
        if (ne.fx.thorn) { Nt.blast(T.x, T.z, 3.4); for (let e of [...Me]) qn(e, T) < 3.4 + e.r && ya(e, ne.atk * 3 * ne.fx.thorn, {kb: 5, pr: 1, noLs: 1}) }
        if (ne.fx.snake) { Nt.blast(T.x, T.z, 4, [.5, 2.2, .25]); for (let e of Me) if (alive(e) && qn(e, T) < 4 + e.r) e.dot = 4, e.dd = Math.max(ne.atk * .8 * ne.fx.snake, e.dd || 0) }
        T.hp <= 0 && !advRevive() && (HR.length ? ptDown() : (T.hp = 0, T.st = "dead", T.t = 0, T.y = 0, Xe.k.play("Death_A", {loop: !1, dur: 1.1}), ee("die"), k.slow = .35, Cn.mood(0), da(1.5, () => { k.slow = 1, k.mode = "dead", fo("dead"), advDead() }))), uo(); return !0
    }

    /* ===== 전리품 ===== */
    var mm = [], Cg = new ei(.13, .3, 4.2, 10, 1, !0).translate(0, 2.1, 0);
    function ga(i, t, e) {
        let n = mm.find(f => !f.visible); n || (n = Rg(), mm.push(n)), n.visible = !0;
        let o = Math.random() * 6.28, r = Ot(.6, 1.9), s = {...i, g: n, x: t, z: e, sx: t, sz: e, t: 0}, a = {x: t + Math.cos(o) * r, z: e + Math.sin(o) * r}; Qr(a, .7), s.tx = a.x, s.tz = a.z;
        let q = i.it ? i.it.q : 0, p = i.it ? i.it.an ? 0xffb52a : rn[q].h : i.gem ? +("0x" + GEM[i.gem[0]].c.slice(1)) : i.stone ? 0x3a9aff : i.egg ? 0xff5a1a : i.pot ? 16722490 : 16756768, u = n.userData, bm0 = i.it ? q > 0 : i.gem || i.egg;
        u.beam.visible = !!bm0, u.beam.material.uniforms.c.value.set(p).multiplyScalar(i.it ? [0, .7, 1.2, 2.6, 2][q] * (i.it.an ? 1.4 : 1) : 1), u.beam.scale.set(q >= 3 ? 1.9 : 1, i.it ? [0, .7, 1, 2.2, 1.7][q] : .7, q >= 3 ? 1.9 : 1);
        u.gem.visible = !!i.it, u.gem.material.color.set(p).multiplyScalar(1.3), u.orb.visible = !!(i.gem || i.stone || i.egg), u.orb.material.color.set(p).multiplyScalar(1.6), u.orb.scale.set(1, i.egg ? 1.4 : 1, 1), u.coin.visible = !!i.gold, u.pot.visible = !!i.pot; return s
    }
    function Rg() {
        let i = new pn, t = new $t(Cg, new we({transparent: !0, depthWrite: !1, side: Ze, blending: $n, uniforms: {c: {value: new yt}}, vertexShader: "varying vec2 v;varying float f;void main(){v=uv;vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);f=abs(dot(n,normalize(-p.xyz)));gl_Position=projectionMatrix*p;}", fragmentShader: "varying vec2 v;varying float f;uniform vec3 c;void main(){gl_FragColor=vec4(c*pow(clamp(1.-v.y,0.,1.),1.6)*f*f*1.5,1.);}"})),
            e = new $t(Yo.swordGeo, new Ae); e.scale.setScalar(.75);
        let n = new $t(wm, Yo.coinMat); n.scale.setScalar(1.1); let o = new $t(vg, new Ne({color: 16720952, emissive: 10487832, roughness: .2})), b = new $t(new Ci(.24, 0), new Ae); b.position.y = .45;
        return i.add(t, e, n, o, b), i.userData = {beam: t, gem: e, coin: n, pot: o, orb: b}, Qe.add(i), i
    }
    var vg = new Hs([[0, 0], [.2, .02], [.26, .18], [.2, .34], [.08, .42], [.08, .56], [.12, .58], [0, .6]].map(i => new at(...i)), 10),
        Jr = (i, t, e) => { Zn.push(ga({it: i}, t, e)), i.q >= 3 ? (ee("epic"), Nt.burst(t, 1, e, 50, {sp: 4, up: 2, l: 1.2, s: .25, c: i.q === 4 ? [.3, 2.4, .6] : [2.6, .9, .1]}), i.q === 3 && buzz(60)) : i.q && ee("item") };
    var gemN = g => GEM[g[0]].n + " " + g.slice(1) + "단계";
    function Lg(i) {
        if (i.gold) { let g = Math.round(i.gold * (1 + ne.gf / 100) * (BUF.gold > 0 ? 2 : 1)); k.gold += g, ro(i.x, 1.2, i.z, "+" + g, "#ffc94a", .9), ee("gold"); if (ne.fx.coin && Me.some(m => alive(m) && qn(m, T) < 11)) shot({a: Ot(0, 6.28), sp: 14, l: 1.1, d: ne.atk * 1.6 * ne.fx.coin, home: 11, sz: .8, c: [2.8, 2, .3], e: {pr: 1, noLs: 1, kb: 1}}) }
        else if (i.pot) T.pot = Math.min(9, T.pot + 1), ro(i.x, 1.4, i.z, "물약 +1", "#ff8a8a", .9), ee("gold");
        else if (i.stone) AD.stone += i.stone, ro(i.x, 1.4, i.z, "강화석 +" + i.stone, "#7ac0ff", .95), ee("gold");
        else if (i.gem) AD.gem[i.gem] = (AD.gem[i.gem] || 0) + 1, ro(i.x, 1.4, i.z, gemN(i.gem), GEM[i.gem[0]].c, 1.05), ee("item");
        else if (i.egg) { let q = wpick([[0, 70], [1, 22], [2, 7], [3, 1]]); AD.eggs.push({q, n: 150 + q * 100}); ro(i.x, 1.6, i.z, "펫 알", "#ff9a5a", 1.3), ee("legend"); oo("펫 알을 주웠습니다", "사냥하면 부화합니다", 2400) }
        else advPick(i.it);
        uo()
    }
    function setEq(f) { let e = T.hp / ne.hp; f(); ne = advStat(T.eq); T.hp = Math.max(1, ne.hp * Math.min(1, e)); advDress(Xe.k, T.eq); bagDirty = 1; uo() }
    function Sc(i) { let t = T.eq[i.s]; setEq(() => { T.bag = T.bag.filter(n => n !== i), t && T.bag.push(t), T.eq[i.s] = i }); ao && ao.s === i.s && es() }
    var _m = [16751178, 6990079, 16765498, 0xff6a08, 0x40ff90], ao = null, Am = 0;
    function Mg(i, on) { ao = i, Am = 4, Dt("offT").innerHTML = `<b style="color:${advCol(i)}">${i.n}</b>` + (on ? "" : `<small>전투력 <i>▲ ${Math.max(0, advStat({...T.eq, [i.s]: i}).pw - ne.pw).toLocaleString()}</i> · 가방에서 비교</small>`), Dt("offY").textContent = on ? "자랑하기" : "장착", Dt("offY").dataset.on = on ? 1 : "", Dt("offN").textContent = on ? "닫기" : "나중에", Dt("off").hidden = !1 }
    function es() { ao = null, Dt("off").hidden = !0 }

    /* ===== 방 진행 ===== */
    function Bg(i) {
        let [r, u] = pa(T.x, T.z);
        for (let n = k.queue.length - 1; n >= 0; n--) { let o = k.queue[n]; if ((o.t -= i) <= 0) { let s = o.k === "boss" ? tn(o.R.r + 2, o.R.u + 5) : spot(o.R), m = Qf(o.k, s.x, s.z); if (m) { k.queue.splice(n, 1); if (o.k === "boss") bossIn(m) } else o.t = .6 } }
        for (let m of MAP.rooms) { let d = rmD(m, r, u); if (d > -.5) { k.room = m.id; if (!m.seen) { m.seen = 1; for (let n of m.links) MAP.rooms[n].known = 1 }
            if (!m.on && !m.clear && d > 2.2) { m.on = 1; m.wave = 0; LOCK = m; ee("stone"); wave(m); if (m.kind === "boss") io(BOSSN(k.depth) + " 처치"), stHush(.55), ee("gate"), Cn.mood(2), k.story && stEnter(m); else { io("모두 쓰러뜨리면 길이 열립니다"); Cn.mood(1); m.goblin && (ee("omen"), k.gb = 3, oo("보물 도둑이다!", "도망가기 전에 잡으세요", 1800)); m.kind === "mid" && k.story && stEnter(m); m.kind === "mid" && !k.story && oo(BOSSN(k.depth).split("의 ")[0] + "의 파수꾼", "보스로 가는 길을 지킵니다", 2200) } } } }
        if (!LOCK) for (let q of MAP.rooms) if (q.on && !q.clear) q.on = 0, q.wave = 0; let m = LOCK; if (m) { gateFx(); if (!k.queue.length && !Me.some(alive)) { if (m.wave < m.waves.length) wave(m); else { m.clear = 1; m.on = 0; LOCK = null; ee("stone"); da(.01, () => stClear(m)); if (m.kind !== "boss") { Cn.mood(0); io(m.chest && CH.some(c => c.room === m.id && !c.open) ? "보물 상자를 여세요" : MAP.last.clear ? "보스에게 가는 길이 열렸습니다" : "다음 방으로 가세요"); if (m.kind === "mid") oo("길이 열렸습니다", "물약을 확인하세요", 2e3) } } } }
        for (let c of CH) if (!c.open && MAP.rooms[c.room].clear && Math.hypot(c.x - T.x, c.z - T.z) < 2.1) openChest(c);
        if (k.won > 0 && (k.won -= i) <= 0) { for (let n of Zn) n.mag = !0; da(.9, () => { if (k.mode !== "play") return; k.mode = "win", es(); advWin(); Dt("winT").innerHTML = `<p>처치 <b>${k.kills}</b></p><p>레벨 <b>${T.lv}</b></p><p>금화 <b>${k.gold.toLocaleString()}</b></p><p>시간 <b>${Math.floor(k.play / 60)}분 ${Math.floor(k.play % 60)}초</b></p>${k.gtx || ""}`; k.skip = skipTo(); Dt("deep").hidden = k.depth >= LASTF; Dt("deep").textContent = `${k.skip}층으로${k.skip > k.depth + 1 ? " 건너뛰기" : ""} (권장 ${bigN(reqAt(k.skip))})`; Dt("win").querySelector("h2").textContent = `${Zn0().s} ${k.depth}층을 정복했습니다`; fo("win") }) }
    }
    function openChest(c) {
        c.open = 1; c.m.scale.set(1.25, .35, 1.25); let g = c.gold; ee("legend"); Nt.blast(c.x, c.z, 4, [2.6, 1.9, .5]); Nt.burst(c.x, .8, c.z, 60, {sp: 5, up: 2, l: 1, s: .28, c: [2.4, 1.8, .4]});
        for (let n = 0; n < (g ? 4 : 2); n++) Jr(advDrop(g ? "gold" : "chest"), c.x, c.z); for (let n = 0; n < (g ? 8 : 4); n++) Zn.push(ga({gold: gold(40)}, c.x, c.z)); Zn.push(ga({stone: g ? 12 : 3}, c.x, c.z)); if (g || Math.random() < .3) Zn.push(ga(rgem(), c.x, c.z)); if (g) Zn.push(ga(rgem(), c.x, c.z)); Math.random() < (g ? .5 : .06) && Zn.push(ga({egg: 1}, c.x, c.z)); oo(g ? "황금 상자!" : "보물 상자", "", 1500); io("다음 방으로 가세요")
    }
    // 다음에 갈 방까지의 길
    function nextRoom() {
        if (LOCK || !MAP.boss || MAP.boss.clear) return null; let me = MAP.rooms[k.room]; if (!me.clear && (me.main || AD.route)) return me; let left = MAP.rooms.some(m => !m.clear && m.kind !== "boss"), p = mapPath(k.room, m => !m.clear && (AD.route ? left ? m.kind !== "boss" : !0 : m.main) && (m.kind !== "boss" || stReady())); return p ? MAP.rooms[p[0]] : null
    }
    function wayTo(b) { if (b.id === k.room) return tn(b.r, b.u); let a = MAP.rooms[k.room], [r, u] = pa(T.x, T.z), p = b.r - a.r, f = b.u - a.u, w = po(((r - a.r) * p + (u - a.u) * f) / (p * p + f * f), 0, 1), off = Math.hypot(r - a.r - p * w, u - a.u - f * w); if (off > 1.5) { w = Math.min(1, w + .05); return tn(a.r + p * w, a.u + f * w) } return tn(b.r, b.u) }
    var kgB = null, kgT = 0;
    function kg(i = 0) { if ((kgT -= i) < 0) { kgT = .25; kgB = nextRoom() } { let w = stWay(); if (w) return w } return kgB && !LOCK ? wayTo(kgB) : null }

    function wipe() {
        ptClear();
        jr.length = 0, HZ.length = 0, T.chl = T.jolt = T.poi = T.brn = 0, k.queue.length = 0, Jo.length = 0; AD.met = 0; for (let n of Me) n.on = !1, n.a.obj.visible = !1, n.a.obj.position.y = 0; Me.length = 0;
        for (let L of [so, PS]) { for (let n of L) n.m.visible = !1; L.length = 0 } ZN.length = 0; AD.fire.length = 0; Nt.clear(), Dt("boss").hidden = !0, k.boss = null, LOCK = null, k.slow = 1
    }
    function Mm() {
        wipe(); for (let n of Zn) n.g.visible = !1; Zn.length = 0; es(); k.elw = Object.fromEntries(Object.entries(Zn0().el).map(([a, v]) => [a, v + Ot(-6, 6)]));
        worldBuild(k.story ? stMap(genMap(DD())) : genMap(DD())); k.sp && spMap(); Object.assign(k, {room: 0, won: 0, kills: 0, play: 0, hm: 1, dm: 1, ml: 1, rv: 0, out: 0, gtx: "", skip: 0});
        CH.length = 0; chM.forEach(m => m.visible = !1); let ci0 = 0, bi = 0; jf.forEach(b => { b.on = !1; b.m.visible = !1 });
        for (let m of MAP.rooms) {
            if (m.chest && chM[ci0]) { let p = tn(m.r, m.u + m.R * .35), c = chM[ci0++]; c.visible = !0; c.position.set(p.x, 0, p.z); c.scale.setScalar(1.25); c.rotation.y = -Math.PI / 4 + Math.PI / 2; c.material = m.chest === 2 ? chM.gold : WORLD.pmat; CH.push({...p, room: m.id, gold: m.chest === 2, open: 0, m: c}) }
            if (m.kind !== "start" && jf[bi] && Math.random() < .8) { let a = Ot(0, 6.28), p = tn(m.r + Math.cos(a) * m.R * .55, m.u + Math.sin(a) * m.R * .55), b = jf[bi++]; Object.assign(b, p, {on: !0, fuse: 0, c: {...p, r: .5}}); b.m.visible = !0; b.m.position.set(p.x, 0, p.z); $o.push(b.c) }
        }
        let s = tn(MAP.start.r, MAP.start.u - 3); Object.assign(T, {x: s.x, z: s.z, face: -2.35, st: "idle", y: 0, pot: Math.max(T.pot, 3), cry: 0, rapid: 0, wind: 0, inv: 1}); T.hp = ne.hp; for (let n in T.cd) T.cd[n] = 0;
        qe.set(T.x, 0, T.z); kgT = 0; kgB = null; Cn.mood(0); io("길을 따라가세요"); oo(Zn0().n + " " + k.depth + "층", druleT() || `권장 전투력 ${bigN(reqAt(k.depth))}`, druleT() ? 4200 : 2400);
        if (AD.auto && !canAuto(k.depth)) advSetAuto(!1); hudFloor(); uo(); fxFloor(); stFloor(); k.sp && spStart()
    }
    function Hg() {         // 부활: 싸우던 방 앞에서
        let m = LOCK, g = Math.round(k.gold * .1), a = MAP.start; k.gold -= g; wipe(); if (m) { m.on = 0; m.wave = 0; a = m.links.map(n => MAP.rooms[n]).find(x => x.clear) || MAP.start } else a = MAP.rooms[k.room];
        let e = tn(a.r, a.u); Object.assign(T, {x: e.x, z: e.z, st: "idle", y: 0, inv: 2, pot: Math.max(T.pot, 3), cry: 0, rapid: 0, wind: 0}); T.hp = ne.hp; k.room = a.id; qe.set(T.x, 0, T.z), k.mode = "play", Cn.mood(0), uo()
    }

    /* ===== 카메라 · 글자 ===== */
    var qe = new D, dm = 0, HY = 0;
    function Dm(i) {
        if (sn.zoom !== 1) sn.zoom = 1, sn.updateProjectionMatrix();
        if (k.mode === "menu") return;
        {
            let t = T.x + Math.sin(T.face) * .8, e = T.z + Math.cos(T.face) * .8, B = k.boss && k.boss.on; B && (t = t * .6 + k.boss.x * .4, e = e * .6 + k.boss.z * .4);
            let n = 1 - Math.exp(-5.5 * i); qe.x += (t - qe.x) * n, qe.z += (e - qe.z) * n; k.zm = (k.zm || 1) + ((B ? 1.22 : 1) - (k.zm || 1)) * n * .5;
            let zn = (1 - ZO.v) / .72, o = bm * k.zm * ZO.v, a = k.shake * k.shake * .9 * ZO.v, s = (HY = hgt(qe.x, qe.z), o) * (.704 + .16 * zn) * In, zx = qe.x + (T.x - qe.x) * zn, zz = qe.z + (T.z - qe.z) * zn; sn.position.set(zx + s + Ot(-a, a), HY + o * (.71 - .22 * zn) + .7 * zn + Ot(-a, a), zz + s + Ot(-a, a)), sn.lookAt(zx + Ot(-a, a) * .3, HY + .9 + .5 * zn, zz)
        }
        k.shake = Math.max(0, k.shake - i * 2), Bi.target.position.set(qe.x, HY, qe.z), Bi.position.set(qe.x - 9, HY + 19, qe.z + 7), ma.intensity = Math.max(0, ma.intensity - i * 260)
    }
    var yc = (i, t, e) => ($f.set(i, t + hgt(i, e), e).project(sn), $f.z < 1 ? [($f.x + 1) / 2 * Oi, (1 - $f.y) / 2 * di] : null);
    function Fg(i) {
        Le.setTransform(ca, 0, 0, ca, 0, 0), Le.clearRect(0, 0, Oi, di); if (k.mode !== "play") return;
        advBoltDraw(); Le.textAlign = "center", Le.textBaseline = "middle", Le.lineJoin = "round";
        let lab = (t, x, y, c, f) => { Le.font = f; Le.lineWidth = 3.5; Le.strokeStyle = "rgba(10,3,2,.92)"; Le.strokeText(t, x, y); Le.fillStyle = c; Le.fillText(t, x, y) };
        for (let t of Me) {
            if (!alive(t) || t.kind === "boss") continue; let e = yc(t.x, t.hy * t.sc, t.z); if (!e || e[0] < -80 || e[0] > Oi + 80) continue;
            let n = t.k.big ? 70 : t.el ? 60 : 38, full = t.el || t.k.big || t.kind === "goblin";
            if (full || t.hitT > 0) { Le.fillStyle = "rgba(10,4,3,.8)", Le.fillRect(e[0] - n / 2 - 1, e[1] - 1, n + 2, 6), Le.fillStyle = "#ff4a24", Le.fillRect(e[0] - n / 2, e[1], n * Math.max(0, t.hp / t.max), 4); if (t.sh > 0) Le.fillStyle = "#8a9aff", Le.fillRect(e[0] - n / 2, e[1] - 3, n * t.sh / (t.max * .35), 2) }
            lab((full ? t.nm + " " : "") + "Lv." + DD() * 2, e[0], e[1] - 10, t.af ? "#" + AFX[t.af][2].toString(16).padStart(6, "0") : full ? "#ffe0b0" : "#d8c4b4", `${full ? "700 13px" : "600 11px"} "Noto Sans KR",sans-serif`)
        }
        HR.length && ptDraw(lab); for (let t of Zn) if (t.it && t.t > .5 && (t.it.q > 0 || !AD.auto)) { let e = yc(t.x, .1, t.z); if (!e) continue; Le.font = '600 13px "Noto Sans KR",sans-serif'; let n = Le.measureText(t.it.n).width + 14; Le.fillStyle = "rgba(12,6,5,.82)", Le.fillRect(e[0] - n / 2, e[1] + 10, n, 21), Le.fillStyle = advCol(t.it), Le.fillText(t.it.n, e[0], e[1] + 21) }
        for (let t = Gf.length - 1; t >= 0; t--) {
            let e = Gf[t]; if ((e.l -= i) <= 0) { Gf.splice(t, 1); continue } e.y += i * 2.1; let n = yc(e.x, e.y, e.z); if (!n) continue; let o = .85 - e.l, r = e.s * (o < .1 ? 1 + (.1 - o) * 7 : 1);
            Le.globalAlpha = Math.min(1, e.l * 3.2), Le.font = `${Math.round(21 * r)}px "Black Han Sans","Noto Sans KR",sans-serif`, Le.lineWidth = 4, Le.strokeStyle = "rgba(20,5,2,.9)", Le.strokeText(e.t, n[0], n[1]), Le.fillStyle = e.c, Le.fillText(e.t, n[0], n[1])
        }
        Le.globalAlpha = 1
    }
    var bagDirty = 1, bagUp = !1;
    function uo() {
        if (CU) return;
        let i = po(T.hp / ne.hp, 0, 1); Dt("hpf").style.transform = `scaleX(${i})`, Dt("hpt").textContent = Math.ceil(T.hp).toLocaleString() + " / " + Math.round(ne.hp).toLocaleString(), Dt("xpf").style.transform = `scaleX(${T.lv >= 100 ? 1 : po(T.xp / xc(), 0, 1)})`, Dt("lv").textContent = T.lv, Dt("gold").textContent = k.gold.toLocaleString(), Dt("hst").textContent = AD.stone.toLocaleString(), Dt("hgm").textContent = gemCount().toLocaleString(), Dt("potn").textContent = potN(), Dt("low").style.opacity = i < .3 && i > 0 ? 1 : 0;
        if (bagDirty) { bagDirty = 0; bagUp = T.bag.some(advBest); Dt("bagB").classList.toggle("new", bagUp); { let n = T.bag.length, m = bagMax(), b = Dt("bagN"); b.textContent = n + "/" + m; b.className = n >= m ? "fu" : n >= m * .9 ? "ne" : "" } hudFloor() }
    }
    var gemCount = () => Object.values(AD.gem).reduce((a, x) => a + x, 0);
    function hudFloor() { let ok = canAuto(k.depth); Dt("flr").innerHTML = k.story ? `${Zn0().s} · ${STA[k.zone][k.act].n}` : k.sp === "tr" ? "훈련장" : SPH[k.sp] ? SPH[k.sp]() : k.sp === "raid" ? `보스 토벌 · ${bossNm(k.zone, k.depth)}` : `${Zn0().s} ${k.depth}층${gateOn() ? " 관문" : ""} · 권장 ${bigN(reqAt(k.depth))} <b class="${ok ? "up" : "dn"}">내 전투력 ${bigN(ne.pw)}${!ok && ne.pw >= reqAt(k.depth) && k.depth < LASTF ? " · 생존 부족" : ""}</b>`; Dt("autoB").classList.toggle("no", !ok) }
    function zg() {
        for (let i of ["s0", "s1", "s2", "s3", "roll", "pot"]) { let t = Dt("b_" + i), e = T.cd[i] / (T.cm[i] || 1); t.style.setProperty("--c", (e * 360).toFixed(0) + "deg"); let n = T.cd[i] > 1 ? Math.ceil(T.cd[i]) : ""; t._t !== n && (t._t = n, t.lastElementChild.textContent = n) }
        k.boss && k.boss.on && (Dt("bf").style.transform = `scaleX(${po(k.boss.hp / k.boss.max, 0, 1)})`)
        let b = [["atk", "공격"], ["luck", "행운"], ["gold", "금화"], ["xp", "경험치"], ["oil", "보스용 기름"]].filter(x => BUF[x[0]] > 0).map(x => `${x[1]} ${Math.ceil(BUF[x[0]] / 60)}분`).concat(zoneTxt() || []).join(" · "); Dt("buf")._t !== b && (Dt("buf")._t = b, Dt("buf").textContent = b)
    }

    /* ===== 한 프레임 ===== */
    function $g(i) {
        hSw(0); k.play += i; for (let b in BUF) BUF[b] = Math.max(0, BUF[b] - i); T.cry -= i; T.pg = (T.pg || 0) - i; T.rapid -= i; T.calm += i;
        stTick(i), k.sp && spTick(i), advAuto(i), advFx(i), Vg(i), HR.length && ptTick(i), shots(i), Ng(i), Bg(i), petTick(i), zoneTick(i);
        for (let t = Zn.length - 1; t >= 0; t--) {
            let e = Zn[t]; e.t += i; let n = Math.min(1, e.t / .45); n < 1 && (e.x = e.sx + (e.tx - e.sx) * n, e.z = e.sz + (e.tz - e.sz) * n);
            let o = qn(e, T);
            if (n >= 1 && T.st !== "dead" && (e.mag || o < (e.it ? 1.7 : 3.4))) if (o < .8 || e.it && !e.mag) { Lg(e), e.g.visible = !1, Zn.splice(t, 1); continue } else { let s = (e.pet ? 20 : 13) * i / o; e.x += (T.x - e.x) * Math.min(1, s), e.z += (T.z - e.z) * Math.min(1, s) }
            e.g.position.set(e.x, Math.sin(Math.min(1, n) * Math.PI) * 1.6, e.z); let r = e.g.userData.gem; r.position.y = .75 + Math.sin(e.t * 2.5) * .1, r.rotation.set(0, e.t * 2, .5), e.g.userData.orb.rotation.y = e.t * 2
        }
        for (let t = so.length - 1; t >= 0; t--) {
            let e = so[t]; e.x += e.vx * i, e.z += e.vz * i, e.l -= i, e.m.position.set(e.x, 1, e.z); for (let o = 0; o < 2; o++) Nt.spark(e.x, 1, e.z, {sp: 1, g: 1, l: .4, s: .36, c: EL[e.E].c});
            let n = !1; eachH(() => { T.st !== "dead" && Math.hypot(e.x - T.x, e.z - T.z) < .75 && (n = !0, T.inv <= 0 && ts(e.d, e.E)) }), (n || e.l < 0) && (Nt.burst(e.x, 1, e.z, 14, {sp: 5, l: .4, s: .25, c: EL[e.E].c}), e.m.visible = !1, so.splice(t, 1))
        }
        for (let t = Jo.length - 1; t >= 0; t--) {
            let e = Jo[t], R = e.r || 2.2; if (e.t += i, e.t >= 0 && !e.on && (e.on = !0, Nt.warn(e.x, e.z, R, e.w)), e.on) { let n = e.t / e.w; if (!e.still) for (let o = 0; o < 2; o++) Nt.spark(e.x + Ot(-.2, .2) - (1 - n) * 4, 16 * (1 - n) + .5, e.z + Ot(-.2, .2) - (1 - n) * 4, {l: .35, g: 0, s: .9, sp: 1, c: EL[e.E || "f"].c}); n >= 1 && (e.bolt && AD.bolts.push({a: [e.x + 1, 12, e.z + 1], b: [e.x, .3, e.z], l: .25, c: "#c8b8ff"}), Dc(e.x, e.z, R, e.d, e.E), Jo.splice(t, 1)) }
        }
        for (let t of jf) t.on && t.fuse && (t.fuse -= i, t.fuse <= 0 && (t.on = !1, t.fuse = 0, t.m.visible = !1, t.c.off = !0, vm(t.x, t.z, 4, ne.atk * 2.6), eachH(() => Math.hypot(T.x - t.x, T.z - t.z) < 3 && ts(9 * dR(reqAt(k.depth) / 100)))));
        ao && (Am -= i) < 0 && es(); if (T.hp > 0 && T.hp < ne.hp) T.hp = Math.min(ne.hp, T.hp + ne.hp * i * (T.calm > 3 ? .05 : .003))
    }
    var gc = 0, bc = 0, Wf = 0, gm = 0, mmT = 0;
    function Im(i) {
        requestAnimationFrame(Im); let t = Math.min(.05, (i - gc) / 1e3 || .016), e = (i - gc) / 1e3;
        if (gc = i, Wg(t), Gg(t), k.mode === "play" && e < .25 && (bc++, Wf += e, Wf > 2.5)) { let n = bc / Wf; bc = Wf = 0, n < 38 && (AD.fx ?? 2) > fxLow ? fxLow++ : n < 42 && (Yr > 1 ? (Yr = Math.max(1, Yr - .3), vc()) : wc && (wc = !1)) }
    }
    function Wg(i) {
        let t = i * k.slow; k.stop > 0 && (k.stop -= i, t *= .06), qr.value += i;
        if (k.mode === "play") { $g(t); for (let n = jr.length - 1; n >= 0; n--) { let o = jr[n]; o && (o.t -= i) <= 0 && (jr.splice(n, 1), hSw(o.ow), o.f(), hSw(0)) } }
        k.mode !== "bag" && (Xe.k.update(k.mode === "menu" ? i : t), Nt.update(t)); menuCast(i);
        airTick(i);
        let e = k.mode === "play" && !Me.some(alive) && kg(i); if (ha.visible = !!e, e) { let n = Math.atan2(e.x - T.x, e.z - T.z), o = 2 + Math.sin(qr.value * 5) * .25; ha.position.set(T.x + Math.sin(n) * o, .14, T.z + Math.cos(n) * o), ha.rotation.y = n }
        Dm(i), Cn.tick(), zg(), (gm -= i) < 0 && (gm = .2, uo()); if (k.mode === "play" && (mmT -= i) < 0) mmT = .2, miniDraw()
    }
    function Gg(i = .016) { if (!Dt("stn").hidden) return; if (k.mode === "menu") { Gf.length = 0; Fg(i); return t3On() ? void 0 : csDraw(i) } zoomTick(i); k.mode === "bag" ? advDollDraw(i) : wc ? Ui.render() : Pi.render(Qe, sn), Fg(i) }
    // 첫 화면: 내 직업이 가운데, 나머지 두 직업이 양옆 한 발 뒤에 선다
    // 배우 셋은 첫 화면 무대(98a_title.js)와 원정 동료를 같이 맡는다
    var cast = null;
    function menuCast() { if (!cast || k.mode === "menu") return; for (let c in cast) { let a = cast[c]; if (a.pt) { if (a.obj.parent !== Qe) Qe.add(a.obj), a.sh.visible = !1; a.obj.visible = !0 } } }
    function fo(i) { for (let t of ["menu", "dead", "win", "bag"]) Dt(t).hidden = t !== i; document.body.classList.toggle("playing", i === null) }

    /* ===== 입력 ===== */
    var ae = {x: 0, y: 0, atk: !1}, Un = {}, Tc = document.documentElement, _c = Tc.requestFullscreen || Tc.webkitRequestFullscreen, Qg = () => document.fullscreenElement || document.webkitFullscreenElement;
    function Vm(i) { try { if (Qg()) i && (document.exitFullscreen || document.webkitExitFullscreen).call(document); else if (_c) { let t = _c.call(Tc, {navigationUI: "hide"}); t && t.catch && t.catch(() => { }) } } catch { } }
    Dt("offY").onclick = () => { if (!ao) return; let x = ao; if (Dt("offY").dataset.on) { es(); k.mode === "play" && advOpen(); advBrag(x) } else Sc(ao), ee("item"), advSave() };
    Dt("offN").onclick = es; Dt("fsB").onclick = () => fsSet(!Qg()); _c || (Dt("fsB").hidden = !0, navigator.standalone || (Dt("ios").hidden = !1));
    Dt("sndB").onclick = () => { Dt("sndB").classList.toggle("off", !Cn.toggle()) };
    Dt("rev").onclick = () => { if (k.out) { k.out = 0; return goFloor(k.depth) } if (k.chm) k.chm = 0, mAdd("rvc", -1), advSave(); k.rv++; fo(null), Hg() };
    var goFloor = d => { if (!k.hd) k.sp = ""; if (ZL.cur !== k.zone) { Dt("ldw").hidden = !1; Dt("ld").textContent = Zn0().n + " 여는 중"; return zoneSet(k.zone).then(() => { Dt("ldw").hidden = !0; ZL.cur === k.zone && goFloor(d) }).catch(e => { console.error(e); Dt("ld").textContent = "무대를 불러오지 못했습니다. 인터넷을 확인해 주세요." }) } ZL.job = null; d = po(d, 1, LASTF); if (!k.story && !k.sp && stLock(d)) { let a = stLock(d); d = a > 2 ? 25 : 20; stToast(`"네가 누군지 알고 오너라." 스토리 서리 ${a}막을 끝내면 ${d + 1}층이 열립니다`) } if (!floorOk(k.zone, d)) { Dt("ldw").hidden = !1; return floorPrep(k.zone, d).then(() => { Dt("ldw").hidden = !0; goFloor(d) }) } k.depth = d; k.story || k.sp || (AD.max = Math.max(AD.max, k.depth)); fo(null); k.mode = "play"; Mm(); advSave() };
    Dt("deep").onclick = () => goFloor(k.skip > k.depth ? k.skip : k.depth + 1); Dt("again").onclick = () => goFloor(k.depth);
    var goHome = skip => { tryOff(); skip = skip === 1; advSetAuto(!1); advSave(); wipe(); for (let n of Zn) n.g.visible = !1; Zn.length = 0; let s0 = tn(MAP.start.r, MAP.start.u - 1); T.x = s0.x; T.z = s0.z; T.face = .78; dm = 0; T.st = "idle"; T.y = 0; T.hp = ne.hp; Xe.k.play(idleA()); Xe.k.obj.position.set(T.x, 0, T.z); Xe.k.obj.rotation.set(0, T.face, 0); qe.set(T.x, 0, T.z); Cn.mood(0); k.mode = "menu"; fo("menu"); stLeave(); advMenu("chal"); stOn && (skip ? stOn = 0 : stTown()) };
    Dt("home").onclick = Dt("home2").onclick = () => goHome();
    var Kr = Dt("stick"), Nm = Dt("knob"), Ko = null, Ac = 0, Cc = 0, Yf = Dt("pad");
    function Um() { Kr.style.left = Kr.style.top = "", Kr.classList.remove("on"), Nm.style.transform = "", ae.x = ae.y = 0, Ko = null }
    Yf.addEventListener("pointerdown", i => { if (Ko === null) { Ko = i.pointerId; try { Yf.setPointerCapture(Ko) } catch { } Ac = i.clientX, Cc = i.clientY, Kr.style.left = Ac + "px", Kr.style.top = Cc + "px", Kr.classList.add("on") } });
    Yf.addEventListener("pointermove", i => { if (i.pointerId !== Ko) return; let t = i.clientX - Ac, e = i.clientY - Cc, n = Math.hypot(t, e), o = 52; n > o && (t *= o / n, e *= o / n), Nm.style.transform = `translate(${t}px,${e}px)`, ae.x = t / o, ae.y = e / o });
    for (let i of ["pointerup", "pointercancel", "lostpointercapture"]) Yf.addEventListener(i, t => { t.pointerId === Ko && Um() });
    var Om = (i, t, e) => { i.addEventListener("pointerdown", n => { n.preventDefault(), i.classList.add("dn"), AD.touch = 1, t() }); for (let n of ["pointerup", "pointercancel", "pointerleave"]) i.addEventListener(n, () => { i.classList.remove("dn"), e && e() }) };
    Om(Dt("b_atk"), () => { ae.atk = !0, T.buf = .25 }, () => ae.atk = !1); for (let i of ["s0", "s1", "s2", "s3", "roll", "pot"]) Om(Dt("b_" + i), () => Lm(i));
    var Pm = {KeyJ: "atk", Space: "atk", KeyK: "s0", KeyL: "s1", Semicolon: "s2", Digit1: "s0", Digit2: "s1", Digit3: "s2", Quote: "s3", Digit4: "s3", ShiftLeft: "roll", KeyH: "pot"},
        Bm = () => { if (Ko === null) { ae.x = (Un.KeyD || Un.ArrowRight ? 1 : 0) - (Un.KeyA || Un.ArrowLeft ? 1 : 0), ae.y = (Un.KeyS || Un.ArrowDown ? 1 : 0) - (Un.KeyW || Un.ArrowUp ? 1 : 0); let i = Math.hypot(ae.x, ae.y); i > 1 && (ae.x /= i, ae.y /= i) } };
    addEventListener("keydown", i => { if (k.mode === "menu" || k.mode === "dead" || k.mode === "win" || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return; i.code === "KeyI" && !i.repeat && eu(), Un[i.code] = 1, Bm(); let t = Pm[i.code]; t && k.mode === "play" && (i.preventDefault(), t === "atk" ? ae.atk = !0 : i.repeat || Lm(t)) });
    addEventListener("keyup", i => { Un[i.code] = 0, Bm(), Pm[i.code] === "atk" && (ae.atk = !1) });
    addEventListener("blur", () => { for (let i in Un) Un[i] = 0; ae.atk = !1, Um() }); addEventListener("resize", vc);
    document.addEventListener("contextmenu", i => i.target.id === "bragI" || /INPUT|TEXTAREA/.test(i.target.tagName) || i.preventDefault()); document.addEventListener("gesturestart", i => i.preventDefault());
    document.addEventListener("visibilitychange", () => { advSave(), !document.hidden && AD.auto && advWake(!0), document.hidden && k.mode === "play" && !AD.auto && T.st !== "dead" && eu() });

