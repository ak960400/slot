    /* ===== 보스: 신호를 외우면 피할 수 있다 =====
       내려치기(원) · 직선 · 낙하 · 고리(가까이 붙으면 안전) · 십자(두 번) · 심연(초록 원 안만 안전) */
    function bossIn(o) { k.boss = o; k.bt = k.play; fxBoss(o); o.a.mats[0].userData.heat && (o.a.mats[0].userData.heat.value = 1.9); Dt("bnm").textContent = o.nm + "  Lv." + DD() * 2; FXQ() || oo(o.nm, k.story ? "성채의 주인" : "이 층의 주인", 3e3), ee("roar"), mv(o, 0), Rn(1.1), Cn.mood(2), Nt.burst(o.x, .5, o.z, 120, {sp: 9, up: 1.8, l: 1.3, s: .5}), da(2.6, () => { if (k.boss && k.boss.on) Dt("boss").hidden = !1 }) }
    function Og(i, t, e, n) {
        gateMech(i, t); if (gateTick(i, t)) return; let o = i.hp < i.max * .5 || drule(29), S = Math.sin, C = Math.cos;
        o && !i.rage && (i.rage = !0, i.st = "act", i.act = "roar", i.t = 0, i.w = 9, i.fired = !1, i.n = 0, i.a.play("Taunt", {dur: 1.7, loop: !1, restart: !0}), ee("roar"), Rn(.9), i.a.mats[0].userData.heat && (i.a.mats[0].userData.heat.value = 3.4), fxRage(), oo(josa(i.nm, "이", "가") + " 분노합니다", "새로운 공격을 조심하세요", 2e3), k.story && stHalf());
        let r = o ? 1.22 : 1;
        if (i.st === "chase") {
            i.face += jo(i.face, n) * Math.min(1, t * 3); if (T.st === "dead") { i.a.play("Unarmed_Idle"); return }
            if (i.cool > 0) { e > i.k.range ? (Zf(i, n, i.sp * r, t), i.a.play("Walking_A", {ts: .55 * r}), (i.ft = (i.ft || 0) - t) < 0 && (i.ft = .8 / r, Rn(.12), ee("stone"))) : i.a.play("Unarmed_Idle", {ts: .7}); return }
            let L = o ? ["donut", "zone", "line", "smash", DD() >= 8 ? "cross" : "rain", "zone", "rain"] : ["smash", "zone", "line", "rain", "smash"]; if (o && (k.depth >= 25 || gateOn() && k.depth >= 20)) L.unshift("doom"); L = gateL(i, L, o);
            let a = L[i.n++ % L.length]; if (a === "smash" && e > 7) a = "line"; Object.assign(i, {st: "act", act: a, t: 0, fired: !1, aim: n, face: n}); if (gateGo(i, a, n)) return;
            let go = (nm, w, h) => { i.w = w / r; i.a.play(nm, {dur: i.w / h, loop: !1, restart: !0}) };
            if (a === "smash") go("2H_Melee_Attack_Chop", 1.05, .5), i.tx = i.x + S(n) * 4, i.tz = i.z + C(n) * 4, Nt.warn(i.tx, i.tz, 4.3, i.w);
            if (a === "line") { go("1H_Melee_Attack_Chop", 1.15, .48); i.L = (o ? [-.7, -.35, 0, .35, .7] : [-.4, 0, .4]).map(p => n + p); for (let p of i.L) Nt.warnLine(i.x, i.z, p, 17, 1.35, i.w) }
            if (a === "zone") go("Spellcast_Raise", 1, .47), ee("roar");
            if (a === "rain") go("Spellcast_Raise", .8, .47), ee("roar");
            if (a === "donut") go("Taunt", 1.5, .8), ee("roar"), Nt.warnDonut(i.x, i.z, 13, 4.6 / 13, i.w);
            if (a === "cross") { go("2H_Melee_Attack_Chop", 1.15, .5); i.L = [0, 1.571, 3.142, 4.712].map(p => n + p); for (let p of i.L) Nt.warnLine(i.x, i.z, p, 18, 1.5, i.w) }
            if (a === "doom") { go("Spellcast_Raise", k.depth >= 30 ? 3.7 : 2.9, .6); let q = tn(MAP.boss.r, MAP.boss.u); for (let j = 0; j < 60; j++) { let w = Ot(0, 6.28), d = Ot(4.5, 8), x = T.x + S(w) * d, z = T.z + C(w) * d; if (Math.hypot(x - q.x, z - q.z) < MAP.boss.R - 3 && Math.hypot(x - i.x, z - i.z) > 5 && fi(x, z) > .9 && (j > 45 || Math.hypot(x - T.x, z - T.z) < 8.5)) { q = {x, z}; break } } i.sx = q.x; i.sz = q.z; Nt.warn(i.x, i.z, 26, i.w); Nt.safe(q.x, q.z, 2.8, i.w); oo("초록 원 안으로!", "", 1800); ee("roar") }
        } else if (i.st === "act") {
            if (gateRun(i, t)) return;
            if (i.act === "roar") { if (i.t > .6 && !i.fired) { i.fired = !0, Nt.blast(i.x, i.z, 13, EL[k.zone].c, .9), eachH(() => qn(i, T) < 6 && ts(i.dmg * .5, i.E)); for (let s = 0; s < 4; s++) k.queue.push({t: .3 * s, k: s === 3 ? "shaman" : "miner", R: MAP.boss}) } i.t > 1.9 && (i.st = "chase", i.cool = .3); return }
            if (!i.fired && i.t >= i.w) {
                i.fired = !0; let E = i.E = pickE();
                if (i.act === "smash") Dc(i.tx, i.tz, 4.3, i.dmg, k.zone), tu(i.tx, i.tz, 120);
                if (i.act === "zone") ZACT[Zn0().act](i, o);
                if (i.act === "line") lineHit(i.x, i.z, i.L, 17, 1.35, i.dmg * .85, E);
                if (i.act === "donut") { Nt.blast(i.x, i.z, 13, EL[E].c, .5); Rn(.8); ee("boom"); for (let j = 0; j < 90; j++) { let w = Ot(0, 6.28), d = Ot(4.8, 12.5); Nt.spark(i.x + S(w) * d, .1, i.z + C(w) * d, {vy: Ot(3, 8), g: -8, l: .8, s: .6, c: EL[E].c}) } eachH(() => { let d = qn(i, T); d > 4.5 && d < 13 && ts(i.dmg * 1.1, E) }) }
                if (i.act === "cross") { lineHit(i.x, i.z, i.L, 18, 1.5, i.dmg * .9, E); let L2 = i.L.map(p => p + .785), x = i.x, z = i.z; for (let p of L2) Nt.warnLine(x, z, p, 18, 1.5, .95); i.L = L2; i.x2 = 1; da(.95, () => { i.x2 = 0; alive(i) && k.mode === "play" && lineHit(x, z, L2, 18, 1.5, i.dmg * .9, E) }) }
                if (i.act === "doom") { Nt.blast(i.x, i.z, 26, EL[k.zone].c, .8); Rn(1.4); ee("boom"); for (let j = 0; j < 160; j++) { let w = Ot(0, 6.28), d = Ot(1, 17); Nt.spark(i.x + S(w) * d, .1, i.z + C(w) * d, {vy: Ot(4, 11), g: -8, l: 1, s: .8, c: EL[k.zone].c}) } eachH(() => Math.hypot(T.x - i.sx, T.z - i.sz) > 2.9 && ts(ne.hp * (k.depth >= 50 || gateOn() && k.depth >= 30 ? 1.2 : k.depth >= 30 ? .9 : .7), k.zone, 1)) }
                if (i.act === "rain") for (let a = 0, s = o ? 11 : 7; a < s; a++) { let p = Math.random() * 6.28, f = a ? Ot(1.5, 8.5) : 0, u = {x: T.x + C(p) * f, z: T.z + S(p) * f}; fi(u.x, u.z) < 0 || Jo.push({...u, t: -a * .12, w: 1.15, on: !1, d: i.dmg * .75, E}) }
            }
            i.t > i.w * 1.5 + (i.act === "cross" ? .9 : .2) && (i.st = "chase", i.cool = (o ? .5 : 1) * Ot(.8, 1.4))
        }
    }
    function Pg(i) {
        k.slow = .3, Kf(.18), Rn(1.4), ee("boom"), ee("roar"), buzz([80, 60, 160]), tu(i.x, i.z, 200), Cn.mood(0), Jo.length = 0, Nt.clear(), Dt("boss").hidden = !0, k.queue.length = 0;
        for (let n of [...Me]) n !== i && alive(n) && (n.hp = 0, Em(n)); Jo.length = 0; let t = 0;
        let e = () => {
            let n = i.x + Ot(-2, 2), o = i.z + Ot(-2, 2); Nt.blast(n, o, 3), Nt.burst(n, Ot(1, 4), o, 40, {sp: 9, up: 1, l: .9, s: .4}), Nt.chips(n, 2, o, 10, 5522495, 9, .35), ee("boom"), Rn(.7); if (++t <= 5) return da(.26, e);
            k.slow = 1; if (k.story) { fxBossDead(i); return stLoot(i) } if (k.sp) { fxBossDead(i); return (SPE[k.sp] || raidEnd)(i) } { for (let s = 1 + (Math.random() < .5) + (Math.random() < .25); s > 0; s--) Jr(advDrop("boss", 1), i.x, i.z); let L = bossRare(), S = L.filter(x => x.q === 4).length; for (let x of L) Jr(x, i.x, i.z); S && da(1.2, () => { oo(S > 1 ? "세트 장비가 두 개!" : "세트 장비가 나왔습니다!", L.find(x => x.q === 4).n, 1500); ee("epic"); buzz(120) }) } if (DD() >= RARE) { AD.mat.spc = (AD.mat.spc || 0) + 5; da(1.6, () => ro(T.x, 2.6, T.z, "세트 조각 +5", "#7dffa0", 1.1)) } for (let s = 0; s < 7; s++) Zn.push(ga({gold: gold(55)}, i.x, i.z)); Zn.push(ga({stone: 8}, i.x, i.z)); Math.random() < .5 && Zn.push(ga(rgem(), i.x, i.z)); Math.random() < (AD.pets.length || AD.eggs.length ? .1 : .5) && Zn.push(ga({egg: 1}, i.x, i.z));
            AD.max = Math.max(AD.max, Math.min(LASTF, k.depth + 1)); io("전리품을 챙기세요"), oo(josa(i.nm, "을", "를") + " 쓰러뜨렸습니다", "전리품을 챙기세요", 3e3), k.won = 6; fxBossDead(i); trialMat(); gateWin(i); bmMeet(); firstClear(); advSave()
        }; da(.26, e)
    }

