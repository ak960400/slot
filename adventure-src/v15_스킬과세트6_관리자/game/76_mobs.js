    /* ===== 몬스터 행동 ===== */
    var Zf = (i, t, e, n) => { i.x += Math.sin(t) * e * n, i.z += Math.cos(t) * e * n };
    var mAtk = {husk: ["1H_Melee_Attack_Slice_Diagonal", "1H_Melee_Attack_Chop"], miner: ["1H_Melee_Attack_Chop", "1H_Melee_Attack_Slice_Diagonal"], warrior: ["2H_Melee_Attack_Chop", "1H_Melee_Attack_Slice_Diagonal"], srogue: ["1H_Melee_Attack_Slice_Diagonal", "1H_Melee_Attack_Chop"]};
    function Dc(i, t, e, n, E = "f") {
        let c = EL[E].c; Nt.blast(i, t, e * 1.15, c), Nt.crack(i, t, e), Nt.burst(i, .3, t, 30, {sp: 7, up: 1.3, l: .7, s: .3, c}), Nt.chips(i, .2, t, 7, 5522495, 6, .2), ee("boom"), Rn(e > 3 ? .6 : .35), eachH(() => Math.hypot(T.x - i, T.z - t) < e + .2 && T.st !== "slam" && ts(n, E))
    }
    function Ug(i, t, e, n, o, E) { let r = Sm.find(s => !s.visible); r && (r.visible = !0, so.push({m: r, x: i, z: t, vx: Math.sin(e) * n, vz: Math.cos(e) * n, d: o, l: 2.6, E}), ee("fire")) }
    var lineHit = (x, z, L, len, w, d, E) => { ee("boom"), Rn(.7); for (let f of L) { let u = Math.sin(f), l = Math.cos(f); for (let j = 1.5; j < len; j += .6) Nt.spark(x + u * j, .1, z + l * j, {vy: Ot(3, 8), g: -9, l: .9, s: .55, c: EL[E].c}) } eachH(() => L.some(f => { let u = Math.sin(f), l = Math.cos(f), c = T.x - x, h = T.z - z, y = c * u + h * l; return y > 0 && y < len && Math.abs(c * l - h * u) < w + .1 }) && ts(d, E)) };
    function Ng(i) {
        let t = 0; for (let e of Me) e.st === "wind" && t++;
        for (let e = Me.length - 1; e >= 0; e--) {
            let n = Me[e]; if (!n) continue; HR.length && hSw(ptTgt(n, i)); let sl = n.slow > 0 ? .5 : 1; n.slow -= i; let j = i * (n.kind === "boss" ? 1 : sl); n.t += j, n.hitT -= i, n.cool -= j * (n.af === "fast" ? 1.7 : 1); let o = qn(n, T), r = Math.atan2(T.x - n.x, T.z - n.z), s = n.k.big, a = n.a.obj;
            if (alive(n)) {
                if (!s && (n.fireT -= i) < 0) n.fireT = n.kind === "goblin" ? .12 : .06, Nt.spark(n.x + Ot(-.25, .25), Ot(.5, 1.6) * n.sc, n.z + Ot(-.25, .25), {vy: Ot(1, 2.4), g: 1.5, l: .6, s: n.slow > 0 ? .3 : .34, c: n.slow > 0 ? [.5, 1.6, 2.6] : n.kind === "goblin" ? [2.4, 1.8, .4] : EL[n.E].c});
                else if (s && Math.random() < i * (n.kind === "boss" ? 30 : 9)) Nt.spark(n.x + Ot(-1, 1) * n.r, Ot(.5, 1.6) * n.sc, n.z + Ot(-1, 1) * n.r, {vy: Ot(.5, 2), g: .8, l: 1, s: .2, c: EL[n.E].c});
                if (n.af) { let q = qr.value * 5 + e; Nt.spark(n.x + Math.cos(q) * (n.r + .55), .15, n.z + Math.sin(q) * (n.r + .55), {g: 0, l: .5, s: .4, c: AFX[n.af][1]}); if (n.st !== "spawn" && n.af === "bolt" && (n.aT -= i) < 0 && T.st !== "dead") n.aT = 3.2, Jo.push({x: T.x, z: T.z, t: 0, w: 1, on: !1, d: n.dmg, r: 1.9, E: "l"}) }
            }
            n.x += n.kx * i, n.z += n.kz * i; let p = Math.exp(-7 * i); n.kx *= p, n.kz *= p;
            if (n.st === "dead") { n.t > 1.1 && (a.position.y = -(n.t - 1.1) * 1.4 * (s ? 1.6 : 1)), (n.t > (s ? 3 : 2.2) && n.kind !== "boss" || n.t > 5) && (a.visible = !1, a.position.y = 0, n.on = !1, Me.splice(e, 1)); n.a.update(i); continue }
            if (n.dum) dumT(n); else if (n.stun > 0) n.stun -= i, n.mark && (n.mark.on = !1, n.mark.m.visible = !1, n.mark = null), n.st === "wind" && (n.st = "chase"), Math.random() < i * 20 && Nt.spark(n.x + Ot(-.4, .4), 1.9 * n.sc, n.z + Ot(-.4, .4), {l: .4, g: 0, s: .14, c: [2, 2, .6]}), n.a.play("Idle_Combat", {ts: .3});
            else if (n.st === "spawn") n.t > n.spawnD && (n.st = "chase"); else if (n.st === "hit") n.t > .34 && (n.st = "chase");
            else if (n.kind === "boss") Og(n, i, o, r);
            else if (n.kind === "goblin") {       // 벽을 따라 도망
                n.life += i; if (n.life > 15) { oo("보물 도둑이 도망쳤습니다", "", 1500); Nt.blast(n.x, n.z, 3, [1.5, .5, 2.4]); n.on = !1; a.visible = !1; Me.splice(e, 1); continue } if ((n.gT = (n.gT || 0) - i) < 0) { n.gT = Ot(.4, .9); let c = LOCK || MAP.rooms[k.room], g = -9; for (let q = 0; q < 10; q++) { let w = Ot(0, 6.28), h = tn(c.r + Math.cos(w) * c.R * .75, c.u + Math.sin(w) * c.R * .75), v = qn(h, T) - qn(h, n) * .35 + Ot(0, 3); if (v > g) g = v, n.gx = h.x, n.gz = h.z } }
                n.face += jo(n.face, Math.atan2(n.gx - n.x, n.gz - n.z)) * Math.min(1, i * 9); Zf(n, n.face, n.sp * sl, i); n.a.play("Running_C", {ts: 1.2})
            } else if (n.st === "chase") {
                n.face += jo(n.face, r) * Math.min(1, i * 7); let c = n.k.range + (s ? .4 : 0); if (n.kind === "guard" && n.hp < n.max * .5 && !n.rage) { n.rage = !0; n.cool = 0; oo(josa(n.nm, "이", "가") + " 분노합니다", "", 1500); ee("roar"); Rn(.6); for (let q = 0; q < 3; q++) k.queue.push({t: q * .3, k: "miner", R: LOCK || MAP.rooms[k.room]}) }
                let sp = n.sp * sl * (n.rage ? 1.3 : 1);
                if (T.st === "dead") n.a.play("Idle_Combat"); else if (n.kind === "shaman" && o < 5) Zf(n, r + Math.PI, sp, i), n.a.play("Walking_A");
                else if (o - n.r * .5 > c && !(n.kind === "guard" && n.cool < 0 && n.n % 3 === 2 && o < 12)) Zf(n, r + (o > 4 ? n.side * .25 : 0), sp, i), n.a.play(s || n.kind === "shaman" ? "Walking_A" : "Running_C", {ts: s ? .75 : .85 * Math.min(1.5, sp / 3.1)});
                else if (n.cool < 0 && t < 4) {
                    t++, n.st = "wind", n.t = 0, n.fired = !1, n.aim = r, n.w = n.k.wind, mv(n, 1); if (n.af === "fast") n.w *= .8;
                    if (n.kind === "guard" && n.n++ % 3 === 2) n.ln = 1, n.w = 1, n.Ls = (n.fan || [0]).map(q => r + q), n.Ls.forEach(q => Nt.warnLine(n.x, n.z, q, 13, 1.5, n.w)), n.a.play("1H_Melee_Attack_Chop", {dur: n.w / .48, loop: !1, restart: !0});
                    else if (s) n.ln = 0, n.R = n.kind === "guard" ? 3.4 : 2.7, n.tx = n.x + Math.sin(r) * 2, n.tz = n.z + Math.cos(r) * 2, n.mark = Nt.warn(n.tx, n.tz, n.R, n.w), n.a.play("2H_Melee_Attack_Chop", {dur: n.w / .5, loop: !1, restart: !0});
                    else n.a.play(n.kind === "shaman" ? "Spellcast_Shoot" : um(mAtk[n.kind]), {dur: n.w / .5, loop: !1, restart: !0})
                } else n.kind === "shaman" || s ? n.a.play("Idle_Combat") : (Zf(n, r + n.side * 1.57, .8, i), n.a.play("Walking_D_Skeletons"))
            } else if (n.st === "wind") {
                !n.fired && n.t < n.w * .6 && !s && (n.face += jo(n.face, r) * Math.min(1, i * 6));
                if (!n.fired && n.t >= n.w) { n.fired = !0; if (n.kind === "guard" && n.ln) lineHit(n.x, n.z, n.Ls, 13, 1.5, n.dmg, n.E); else if (s) n.mark = null, Dc(n.tx, n.tz, n.R, n.dmg, n.E); else if (n.kind === "shaman") for (let q of n.el ? [-.3, 0, .3] : [0]) Ug(n.x + Math.sin(r) * .6, n.z + Math.cos(r) * .6, r + q, 8.5, n.dmg, n.E); else ee("swing"), o < n.k.range + .35 + n.r * .5 && Math.abs(jo(n.face, r)) < 1 && ts(n.dmg, n.E) && n.af === "leech" && (n.lee = (n.lee || 0) + 1) <= 8 && (n.hp = Math.min(n.max, n.hp + n.max * .12), ro(n.x, 2.4, n.z, "흡혈", "#ff4a6a", 1)) }
                n.t > n.w * 1.75 && (n.st = "chase", n.cool = Ot(.5, 1.4) * (s ? 1.2 / (n.rage ? 1.4 : 1) : 1))
            }
            for (let c of Me) if (c !== n && c.st !== "dead") { let h = qn(n, c), y = n.r + c.r + .12; if (h < y && h > .01) { let g = (y - h) * .5 * (c.r / (n.r + c.r)) * 1.5; n.x += (n.x - c.x) / h * g, n.z += (n.z - c.z) / h * g } }
            Qr(n, n.r + .1), a.position.set(n.x, 0, n.z), a.rotation.y = n.face, n.a.update(i * (n.slow > 0 && n.kind !== "boss" ? .5 : 1))
        } hSw(0)
    }

