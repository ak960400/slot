    /* ===== 관문 보스 새 공격 (기획: 제미나이) =====
       사슬: 옆으로 비켜라, 끌려갔으면 바깥으로 · 도는 빛줄기: 보스 곁에서 같이 돌아라 · 따라오는 폭탄: 구석에 버려라 · 묶인 졸개: 보스보다 먼저 잡아라 */
    var GB = [], GSH = null, GNEW = {4: "chain", 5: "bomb", 6: "shackle", 7: "spin", 8: "bomb", 9: "spin"},
        GL = {40: ["smash", "chain", "donut", "zone", "line", "chain"], 50: ["cross", "bomb", "rain", "zone", "bomb", "line"], 60: ["line", "shackle", "doom", "zone", "smash", "shackle"], 70: ["donut", "spin", "smash", "zone", "spin", "line"], 80: ["cross", "bomb", "chain", "zone", "bomb", "spin"], 90: ["doom", "chain", "spin", "shackle", "zone", "bomb"]},
        GF = [["line", "smash", "chain", "zone"], ["cross", "bomb", "shackle", "zone"], ["spin", "rain", "chain", "donut", "bomb"], ["doom", "spin", "bomb", "shackle", "chain"]],
        GFT = ["", "바닥이 썩어 갑니다", "숨이 어두워집니다", "마지막 발악입니다"],
        GTIP = {chain: "사슬이 옵니다! 옆으로 비키세요", spin: "보스 곁에서 함께 도세요!", bomb: "발밑을 따라옵니다. 멈추면 나오세요!", shackle: "묶인 졸개부터 쓰러뜨리세요!"};
    var gTrial = () => !k.story && !k.sp, gPh = i => Math.min(3, Math.floor((1 - i.hp / i.max) * 4));
    // 보스가 쓸 공격 목록. 관문은 층마다 다르고, 41층부터 보통 층 보스도 앞 관문에서 배운 공격을 하나 쓴다
    function gateL(i, L, o) { if (!gTrial()) return L; let d = k.depth; if (d >= LASTF) return GF[gPh(i)]; if (GL[d]) return GL[d]; let a = d > 40 && GNEW[d / 10 | 0]; if (a) L = [...L.slice(0, 2), a, ...L.slice(2)]; return L }
    function gateReset() { GB.length = 0; GSH = null }
    // 보스 차례마다: 폭탄과 졸개는 보스가 다른 공격을 하는 동안에도 흘러간다
    function gateMech(i, t) {
        if (!gTrial()) return !1;
        if (i.g0 !== k.bt) i.g0 = k.bt, i.ph = 0, gateReset();
        if (k.depth >= LASTF) { let p = gPh(i); if (p > i.ph) { i.ph = p; Object.assign(i, {st: "act", act: "roar", t: 0, w: 9, fired: !1, n: 0}); i.a.play("Taunt", {dur: 1.7, loop: !1, restart: !0}); ee("roar"); fxRage(); Nt.blast(i.x, i.z, 18, [2.6, .3, .3], 1); oo(GFT[p], `${p + 1}번째 모습`, 2400) } }
        for (let j = GB.length - 1; j >= 0; j--) {
            let b = GB[j]; b.t += t;
            if (b.t < 2) { b.x = T.x; b.z = T.z; for (let q = 0; q < 3; q++) { let a = Ot(0, 6.28); Nt.spark(b.x + Math.cos(a) * 2.5, .15, b.z + Math.sin(a) * 2.5, {vy: .7, g: 0, l: .25, s: .45, c: [2.8, 1.1, .15]}) } }
            else if (!b.on) b.on = 1, Nt.warn(b.x, b.z, 2.5, .8), ee("omen");
            else if (b.t > 2.8) { GB.splice(j, 1); Nt.blast(b.x, b.z, 2.8, [2.6, .8, .15]); Nt.burst(b.x, .3, b.z, 40, {sp: 8, up: 1.6, l: .8, s: .4, c: [.7, 1.8, .2]}); ee("boom"); Rn(.6); Math.hypot(T.x - b.x, T.z - b.z) < 2.6 && ts(ne.hp * .6, "p", 2); hzAdd(b.x, b.z, 2.3, "p", 5, .05, 0, 1) }
        }
        if (GSH) {
            GSH.t -= t; let L = GSH.L.filter(m => alive(m) && m.gb === GSH.id);
            for (let m of L) for (let q = 0; q < 2; q++) { let f = Math.random(); Nt.spark(i.x + (m.x - i.x) * f, 1.2, i.z + (m.z - i.z) * f, {vy: 0, g: 0, l: .16, s: .34, c: [.4, 1.2, 2.8]}) }
            if (!L.length) { GSH = null; i.stun = 1.6; i.st = "chase"; i.cool = .6; Nt.blast(i.x, i.z, 5, [.5, 1.4, 2.8]); oo("사슬을 끊었습니다", "보스가 비틀거립니다", 1600); ee("level") }
            else if (GSH.t <= 0) { GSH = null; for (let m of L) { Nt.blast(m.x, m.z, 7, [.5, 1.2, 2.8], .6); m.gb = 0; m.hp = 0; Em(m) } ee("boom"); Rn(1); T.inv = Math.min(T.inv || 0, 0); ts(ne.hp * .35 * L.length, k.zone, 2) }
        }
        return !1
    }
    var gOff = (i, n) => { let u = Math.sin(n), l = Math.cos(n), c = T.x - i.x, h = T.z - i.z; return [c * u + h * l, Math.abs(c * l - h * u)] };
    var GACT = {
        chain: {
            go(i, n) { i.L = [n]; i.w = 1.1; i.sw = 0; i.a.play("Spellcast_Shoot", {dur: 1.6, loop: !1, restart: !0}); Nt.warnLine(i.x, i.z, n, 16, 1.3, i.w); ee("roar") },
            run(i) {
                if (!i.fired && i.t >= i.w) { i.fired = !0; let n = i.L[0]; for (let j = 1; j < 16; j += .35) Nt.spark(i.x + Math.sin(n) * j, 1, i.z + Math.cos(n) * j, {vy: Ot(-.4, .4), g: 0, l: .4, s: .4, c: [1.8, .5, 2.8]}); ee("zap"); let [y, w] = gOff(i, n); if (y > 0 && y < 16 && w < 1.4 && ts(ne.hp * .15, k.zone, 2) && T.st !== "dead") { let x0 = T.x, z0 = T.z, x1 = i.x + Math.sin(n) * (i.r + 1), z1 = i.z + Math.cos(n) * (i.r + 1); for (let j = 1; j <= 8; j++) da(j * .025, () => { if (T.st !== "dead") T.x = x0 + (x1 - x0) * j / 8, T.z = z0 + (z1 - z0) * j / 8 }); ro(T.x, 2.6, T.z, "끌려간다!", "#c88aff", 1.3) } i.a.play("2H_Melee_Attack_Chop", {dur: 1.7, loop: !1, restart: !0}); da(.22, () => Nt.warn(i.x, i.z, 4.4, 1)) }
                if (!i.sw && i.t >= i.w + 1.22) { i.sw = 1; Dc(i.x, i.z, 4.4, i.dmg * 1.2, k.zone) } return i.t > i.w + 1.7
            }
        },
        spin: {
            go(i, n) { i.w = 1.5; i.sa = n + .785; i.sd = Math.random() < .5 ? 1 : -1; i.lt = 0; i.a.play("Spellcast_Raise", {dur: 3, loop: !1, restart: !0}); for (let q = 0; q < 4; q++) Nt.warnLine(i.x, i.z, i.sa + q * 1.571, 16, .6, i.w); ee("roar") },
            run(i, t) {
                if (i.t < i.w) return !1; i.fired = !0; i.sa += i.sd * .7 * t; if ((i.lt -= t) < 0) { i.lt = .16; for (let q = 0; q < 4; q++) Nt.warnLine(i.x, i.z, i.sa + q * 1.571 + i.sd * .06, 16, .55, .22) }
                for (let q = 0; q < 4; q++) { let a = i.sa + q * 1.571; for (let j = 0; j < 4; j++) { let r = Ot(1.5, 16); Nt.spark(i.x + Math.sin(a) * r, Ot(.1, .6), i.z + Math.cos(a) * r, {vy: Ot(1, 3), g: 0, l: .3, s: .5, c: [2.8, .35, .2]}) } let [y, w] = gOff(i, a); y > 0 && y < 16 && w < .6 && T.st !== "dead" && ts(ne.hp * .14, k.zone, 2) }
                return i.t > i.w + 4.4
            }
        },
        bomb: {go(i) { i.w = .8; i.a.play("Spellcast_Raise", {dur: 1.5, loop: !1, restart: !0}); GB.push({x: T.x, z: T.z, t: 0, on: 0}); ee("roar") }, run: i => i.t > 1.1},
        shackle: {
            go(i) {
                i.w = 1; i.a.play("Taunt", {dur: 1.5, loop: !1, restart: !0}); ee("roar"); let n = k.depth >= LASTF && gPh(i) < 3 ? 2 : 3, L = [], id = k.play + 1, c = tn(MAP.boss.r, MAP.boss.u), a0 = Ot(0, 6.28);
                for (let j = 0; j < n; j++) { let a = a0 + j / n * 6.283, R = Math.min(8, MAP.boss.R - 2), m = Qf("husk", c.x + Math.sin(a) * R, c.z + Math.cos(a) * R); if (m) m.gb = id, L.push(m) } GSH = L.length ? {L, id, t: 9} : null
            }, run: i => i.t > 1.5
        }
    };
    function gateGo(i, a, n) { let G = GACT[a]; if (!G) return !1; G.go(i, n); k.gtp = k.gtp || {}; if (k.gtp[a] !== k.bt) k.gtp[a] = k.bt, oo(GTIP[a], "", 1900); return !0 }
    function gateRun(i, t) { let G = GACT[i.act]; if (!G) return !1; if (G.run(i, t)) i.st = "chase", i.cool = Ot(.7, 1.2) * (i.rage ? .7 : 1); return !0 }
    // 자동 사냥이 새 공격을 피하는 법. 참이면 이번 움직임은 여기서 정했다
    function gateAuto(e, H, go) {
        if (e.act === "chain") { if (!e.fired) { let [y, w] = gOff(e, e.L[0]); if (y > 0 && w < 2.2) { let a = e.L[0]; H.push([e.x + Math.sin(a) * y, e.z + Math.cos(a) * y, 2.2, Math.min(.8, e.w - e.t)]) } } else if (!e.sw) H.push([e.x, e.z, 5, Math.min(.8, e.w + 1.22 - e.t)]) }
        if (e.act === "spin") { let a = Math.atan2(T.x - e.x, T.z - e.z), best = 0, bd = 9; for (let q = 0; q < 4; q++) { let m = e.sa + .785 + q * 1.571, d = Math.abs(jo(a, m)); if (d < bd) bd = d, best = m } let r = e.r + 1.2, u = best + e.sd * .35 * (e.t > e.w ? 1 : 0), x = e.x + Math.sin(u) * r, z = e.z + Math.cos(u) * r; AD.dir = 0; if (Math.hypot(T.x - x, T.z - z) > .5) go(x, z); ae.atk = Math.hypot(T.x - x, T.z - z) < 1; return !0 }
        return !1
    }
    var gateBombs = H => { for (let b of GB) if (b.on) H.push([b.x, b.z, 3.2, 2.8 - b.t]) };
