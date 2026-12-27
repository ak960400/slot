    /* ===== 장비 특수 효과 ===== */
    var advBox = wn, advDrag = !1;
    var advEsc = s => String(s).replace(/[<>&"']/g, "");
    function advBolt(x, z, n, d, c, e = {pr: 1, noLs: 1}, R = 7.5) {
        let L = Me.filter(e => alive(e) && e.st !== "spawn" && Math.hypot(e.x - x, e.z - z) < R).sort((a, b) => Math.hypot(a.x - x, a.z - z) - Math.hypot(b.x - x, b.z - z)).slice(0, n), px = T.x, pz = T.z;
        for (let m of L) { AD.bolts.push({a: [px, 1.3, pz], b: [m.x, 1.2, m.z], l: .2, c}); px = m.x; pz = m.z; ya(m, d, {kb: 0, ...e}); Nt.burst(m.x, 1.2, m.z, 5, {sp: 5, l: .25, s: .16, c: [.6, 1.6, 2.6]}) } L.length && ee("zap")
    }
    function advMeteor(x, z, d, r = 2.6, sk) {
        if (AD.met > 9) return; AD.met = (AD.met || 0) + 1; for (let i = 0; i < 9; i++) Nt.spark(x + 3 - i * .1, 9 - i * .4, z + 3 - i * .1, {vx: -9, vz: -9, vy: -25, g: 0, l: .36, s: .85, sp: .4, c: [2.6, .9, .2]});
        da(.36, () => { AD.met--; Nt.blast(x, z, r); Nt.crack(x, z, r * .8); Nt.burst(x, .4, z, 18, {sp: 7, up: 1.2, l: .5, s: .3}); ee("boom"); Rn(.22); hitR(x, z, r, d, sk ? {sk: 1, kb: 5, stun: .3} : {kb: 5, stun: .3, noLs: 1, pr: 1}) })
    }
    function advRevive() {
        if (!ne.fx.revive || AD.r2 > 0) return !1; AD.r2 = 45;
        T.hp = ne.hp * .5 * ne.fx.revive; T.inv = 1.6; ro(T.x, 3, T.z, "부활!", "#fff0a0", 1.8); ee("level"); Nt.blast(T.x, T.z, 7, [2.6, 2.2, 1], .8); Rn(.7); hitR(T.x, T.z, 7, ne.atk * 4, {kb: 10, stun: 1, noLs: 1, pr: 1}); return !0
    }
    function advKill(i) {
        AD.tot.k++; if (T.st === "rush") T.rD = Math.min(9, T.rD + .4); if (T.st === "blink") T.bn = Math.min(12, T.bn + 1); if (T.wind > 0) T.wind = Math.min(9, T.wind + .4); fxKill(i); if (i.kind === "boss") AD.tot.b++; hatch(); mythSoul(i); deepKill(i);
        let F = ne.fx, x = i.x, z = i.z; if (F.exec && !(AD.exT > 0)) { AD.exT = .25; da(.05, () => { Nt.blast(x, z, 3.4, T.cls === "k" ? [2.8, .2, .15] : T.cls === "m" ? [2, 1.4, .9] : [1.2, 2.4, .5]); Nt.trail(x, 1, z, Ot(0, 6), 6.28, 3.4, 0xff3a2a, .25, .1); hitR(x, z, 3.4, ne.atk * 2 * F.exec, {pr: 1, noLs: 1, kb: 3}) }) }
        if (F.shard && !(AD.shd > 0)) { AD.shd = .2; da(.05, () => { Nt.blast(x, z, 3.4, [.5, 1.7, 3]); Nt.chips(x, .8, z, 12, 0xbfe8ff, 8, .16); ee("ice"); hitR(x, z, 3.4, ne.atk * 1.5 * F.shard, {pr: 1, noLs: 1, kb: 2, slow: 2.5}) }) }
        if (F.brood) for (let j = 0; j < 2; j++) shot({x, z, a: Ot(0, 6.28), sp: 11, l: 1.5, d: ne.atk * 1.1 * F.brood, home: 9, sz: .8, c: [.6, 2.4, .3], e: {pr: 1, noLs: 1, kb: 1}});
        if (F.feast) { xm(ne.hp * .06 * F.feast, !0); AD.stk = Math.min(10, AD.stk + 1); AD.stT = 10 } if (ne.fx.star && Math.random() < .3) { let o = Rm(8) || i; advMeteor(o.x, o.z, ne.atk * 3.5 * ne.fx.star, 3) }
    }
    function advFx(i) {
        AD.lb = Math.min(ne.hp * .06, (AD.lb || 0) + ne.hp * .06 * i); AD.r2 -= i; AD.seal -= i; AD.exT -= i; AD.shd -= i; if (AD.seal > 0 && Math.random() < i * 26) Nt.spark(T.x + Ot(-.5, .5), Ot(.2, 1.8), T.z + Ot(-.5, .5), {vy: 1.4, g: 0, l: .5, s: .26, c: [2.8, 2.1, .6]}); AD.shT -= i; if (AD.sh > 0) { if ((AD.shL -= i) < 0 || T.cls !== "m" || T.st === "dead") AD.sh = 0; else { AD.shA = (AD.shA || 0) + i * 5; for (let n = 0; n < 5; n++) { let a = AD.shA + n * 1.257; Nt.spark(T.x + Math.cos(a) * 1.05, .5 + n % 3 * .65, T.z + Math.sin(a) * 1.05, {sp: .15, g: 0, l: .28, s: .42, c: [.4, 1.5, 2.8]}) } } } AD.bc -= i; if ((AD.stT -= i) < 0) AD.stk = 0; if (!CU) for (let n = AD.bolts.length - 1; n >= 0; n--) (AD.bolts[n].l -= i) <= 0 && AD.bolts.splice(n, 1); if (T.st === "dead") return; mythTick(i);
        { let w = T.eq.w, e = w ? w.e : 0; if (e >= 10 && Math.random() < i * (e >= 15 ? 22 : 9)) { let c = new yt(advCol(w)), m = e >= 15 ? 3 : 2; Nt.spark(T.x + Math.sin(T.face - .9) * .7 + Ot(-.25, .25), Ot(.5, 1.7), T.z + Math.cos(T.face - .9) * .7 + Ot(-.25, .25), {vy: Ot(.4, 1.3), g: 0, l: .6, s: .18, c: [c.r * m + .2, c.g * m + .2, c.b * m + .2]}) } }
        if (T.hp < ne.hp) T.hp = Math.min(ne.hp, T.hp + ne.hp * ((ne.fl.rgn ? .01 : 0) + .01 * (ne.fx.regen || 0)) * i);
        if (ne.fx.orb) { AD.oA = (AD.oA || 0) + i * 4.2; for (let n = 0; n < 4; n++) { let a = AD.oA + n * 1.571; Nt.spark(T.x + Math.cos(a) * 2.3, 1.1, T.z + Math.sin(a) * 2.3, {sp: .2, g: 0, l: .22, s: .62, c: [2.6, .8, .12]}) } if ((AD.oT = (AD.oT || 0) - i) < 0) AD.oT = .35, hitR(T.x, T.z, 2.9, ne.atk * .3 * ne.fx.orb, {kb: 1, noLs: 1, pr: 1}) }
        let tk = ne.fx.trail ? "f" : ne.fx.frost ? "c" : ne.fx.mist ? "p" : ""; if (tk && Math.hypot(T.x - (AD.tx || 0), T.z - (AD.tz || 0)) > 1.1) { AD.tx = T.x; AD.tz = T.z; AD.fire.push({x: T.x, z: T.z, l: 2.6, t: .2, k: tk}); AD.fire.length > 16 && AD.fire.shift() }
        for (let n = AD.fire.length - 1; n >= 0; n--) { let f = AD.fire[n]; Math.random() < .5 && Nt.spark(f.x + Ot(-.5, .5), .15, f.z + Ot(-.5, .5), f.k === "f" ? {vy: Ot(1, 3), g: 1, l: .45, s: .5, c: [2.3, .6, .1]} : f.k === "c" ? {vy: Ot(.2, .8), g: 0, l: .7, s: .3, c: [.6, 1.6, 2.6]} : {vy: Ot(.2, .6), g: 0, l: .9, s: .7, c: [.35, 1.3, .12]}); if ((f.t -= i) < 0) { f.t = .4; if (f.k === "p") { for (let m of Me) if (alive(m) && qn(m, f) < 1.4 + m.r) m.dot = 3, m.dd = Math.max(ne.atk * .35 * (ne.fx.mist || 1), m.dd || 0) } else hitR(f.x, f.z, 1.2, ne.atk * (f.k === "c" ? .18 * (ne.fx.frost || 1) : .3 * (ne.fx.trail || 1)), {kb: 0, noLs: 1, pr: 1, slow: f.k === "c" ? 1.5 : 0}) } (f.l -= i) < 0 && AD.fire.splice(n, 1) }
        if (ne.fl.met && (AD.mT = (AD.mT || 0) - i) < 0) { AD.mT = 1.2; let L = Me.filter(o => alive(o) && o.st !== "spawn" && qn(o, T) < 10); if (L.length) { let o = um(L); advMeteor(o.x, o.z, ne.atk) } }
    }
    function advBoltDraw() { for (let b of AD.bolts) { let a = yc(...b.a), c = yc(...b.b); if (!a || !c) continue; Le.beginPath(); Le.moveTo(a[0], a[1]); for (let n = 1; n < 6; n++) Le.lineTo(a[0] + (c[0] - a[0]) * n / 6 + Ot(-13, 13), a[1] + (c[1] - a[1]) * n / 6 + Ot(-13, 13)); Le.lineTo(c[0], c[1]); Le.globalAlpha = Math.min(1, b.l * 7); Le.lineWidth = 8; Le.strokeStyle = b.c; Le.stroke(); Le.lineWidth = 2.6; Le.strokeStyle = "#fff"; Le.stroke() } Le.globalAlpha = 1 }

    /* ===== 줍기 · 갈아입기 ===== */
    var myW = t => t.s !== "w" || (t.wt || "k") === T.cls, usable = t => myW(t) && t.lv <= T.lv + WEARUP, itPw = t => advPw({...T.eq, [t.s]: t});     // 그 장비를 입었을 때의 전투력
    // 가방: 직업마다 200칸, 확장 한 번에 20칸 (열 번까지)
    var bagMax = () => 200 + 20 * (AD.bagX || 0), bare = x => !x.lk && !x.e && !(x.g || []).some(Boolean);
    // 추천: 지금 입은 것과 똑같이 강화했을 때 더 센가. advNow 는 지금 바로 입어도 더 센가
    var advBest = t => T.eq[t.s] !== t && usable(t) && (!T.eq[t.s] || itPw(evenE(t)) > ne.pw), advNow = t => T.eq[t.s] !== t && usable(t) && (!T.eq[t.s] || itPw(t) > ne.pw);
    function advBestEq() {          // 세트 효과까지 따져 가장 센 조합 찾기
        let all = [...Object.values(T.eq), ...T.bag].filter(x => x && usable(x)), pc = new Map(all.map(x => [x, advPw({[x.s]: x})])), top = (s, f) => all.filter(x => x.s === s && f(x)).sort((a, b) => pc.get(b) - pc.get(a))[0] || null, best = {...T.eq}, bp = advPw(best), up = eq => { let p = advPw(eq); if (p > bp) bp = p, best = eq };
        for (let set of [-1, ...new Set(all.filter(x => x.q === 4).map(x => x.set))]) for (let need of set < 0 ? [0] : [2, 4, 6]) { let eq = {}; for (let s of SLOTS) eq[s] = top(s, () => !0); if (set >= 0) { let L = SETSLOTS.map(s => [s, top(s, x => x.q === 4 && x.set === set)]).filter(x => x[1]).sort((a, b) => (pc.get(eq[a[0]]) - pc.get(a[1])) - (pc.get(eq[b[0]]) - pc.get(b[1]))); if (L.length < need) continue; for (let [s, x] of L.slice(0, need)) eq[s] = x } up(eq) }
        for (let r = 0; r < 2; r++) for (let x of all) up({...best, [x.s]: x});
        let n = 0, L = SLOTS.filter(s => best[s] && best[s] !== T.eq[s]); if (L.length) setEq(() => { for (let s of L) { let o = T.eq[s]; T.bag = T.bag.filter(x => x !== best[s]); if (o) T.bag.push(o); T.eq[s] = best[s]; n++ } }); return n
    }
    function bagWorst(t) { return [...T.bag, ...(t ? [t] : [])].filter(x => x.q < 3 && bare(x) && !advBest(x)).sort((a, b) => a.q - b.q || a.lv - b.lv || a.ql - b.ql)[0] }
    var bagFit = t => T.bag.length < bagMax() || !!bagWorst(t), bwT = -99, bagWarn = s => { if (performance.now() - bwT < 15e3) return; bwT = performance.now(); stToast(s) };
    function salvage(L) { let g = 0, s = 0; for (let x of L) { x.q === 5 && mySalv(x); g += advSell(x); s += advStone(x); for (let y of x.g || []) if (y) AD.gem[y.t + y.l] = (AD.gem[y.t + y.l] || 0) + 1 } { let gm = {}; for (let x of L) for (let y of x.g || []) if (y) gm[y.t + y.l] = (gm[y.t + y.l] || 0) + 1; let ep = L.reduce((a, x) => a + (x.q === 3 || x.q === 4 ? 1 + (x.an ? 1 : 0) : 0), 0); if (ep) AD.mat.ep = (AD.mat.ep || 0) + ep; if (k.mode === "bag") advUn = L.some(x => x.q === 5) ? null : {L: [...L], g, s, gm, ep} } let S = new Set(L); T.bag = T.bag.filter(x => !S.has(x)); k.gold += g; AD.stone += s; bagDirty = 1; return [g, s] }
    function advPick(t) {
        let c = advCol(t), nm = t.n; bagDirty = 1; gotAdd(t);
        if (t.q >= 3) { AD.tot[t.q === 3 ? "e" : "s"]++; ee("epic"); fxDrop(t, c); let f = Dt("flash"); f.style.background = c; f.classList.remove("on"); f.offsetWidth; f.classList.add("on"); Nt.blast(T.x, T.z, 6, t.q === 3 ? [2.8, 1, .2] : [.4, 2.4, .7], .9); Rn(.4); ro(T.x, 3, T.z, nm, c, 1.35) } else ee("item");
        if (advNow(t) && (!T.eq[t.s] || (AD.auto || t.q >= 3) && AD.equip) && bagFit(t)) { Sc(t); t.q < 3 && ro(T.x, 2.6, T.z, nm + " 장착", c, 1.05); advSave(); return }
        if (RANK[t.q] < AD.sell && !advBest(t)) { let g = advSell(t), s = advStone(t); k.gold += g; AD.stone += s; ro(T.x, 2.4, T.z, "분해: 강화석 +" + s, "#7ac0ff", .8); return }
        // 가방이 차면 새것까지 견줘 가장 나쁜 노멀·매직·유니크부터 분해한다. 버릴 것이 없으면 우편함에 맡긴다
        if (!bagFit(t)) { AD.mail.h = [packIt(t), ...(AD.mail.h || [])].slice(0, 200); bagWarn("가방이 가득 차 " + josa(nm, "을", "를") + " 우편함에 맡겼습니다"); advSave(); return }
        if (T.bag.length >= bagMax()) { let w = bagWorst(t); if (w === t) { let g = advSell(t), s = advStone(t); k.gold += g; AD.stone += s; ro(T.x, 2.4, T.z, "가방이 가득 차 분해", "#ff9a5a", .85); bagWarn("가방이 가득 찼습니다. 정리해 주세요"); return } salvage([w]); bagWarn("가방이 가득 찼습니다. 가장 나쁜 것부터 분해합니다") }
        t.nw = 1; T.bag.push(t); if (t.q === 4 && AD.equip && AD.auto && advBestEq()) { ro(T.x, 2.6, T.z, "세트로 갈아입음", c, 1.2); advSave(); return }

        t.q < 3 && (advNow(t) && !AD.auto ? Mg(t, 0) : ro(T.x, 2.6, T.z, nm, c, .9)); t.q >= 3 && advSave()
    }

    /* ===== 자동 사냥 ===== */
    function advAuto(i) {
        if (!AD.auto) return; if (!CU && (Ko !== null || Object.values(Un).some(Boolean) || AD.touch)) { AD.hold = 1; AD.touch = 0; return } if ((AD.hold -= i) > 0) return;
        ae.x = ae.y = 0; ae.atk = !1; if (T.st === "dead") return;
        let far = T.cls !== "k", go = (x, z, s = 1) => { let dx = x - T.x, dz = z - T.z, a = Math.atan2(dx, dz) + AD.dir; dx = Math.sin(a) * s; dz = Math.cos(a) * s; ae.x = (dx - dz) * In; ae.y = (dx + dz) * In; AD.mv = 1 };
        AD.mv = 0; if (T.hp < ne.hp * .45) Lm("pot");
        // 위험한 바닥 피하기
        let H = []; for (let e of Me) {
            if (e.st === "wind" && e.k.big && !e.fired) { if (e.ln) { let dx = T.x - e.x, dz = T.z - e.z, y = dx * Math.sin(e.aim) + dz * Math.cos(e.aim); if (y > 0 && y < 13) H.push([e.x + Math.sin(e.aim) * y, e.z + Math.cos(e.aim) * y, 2.1, e.w - e.t]) } else H.push([e.tx, e.tz, e.R + .5, e.w - e.t]) }
            if (e.kind === "boss" && e.st === "act") { if (gateAuto(e, H, go)) return; let w = e.w - e.t; if (!e.fired && e.act === "smash") H.push([e.tx, e.tz, 4.9, w]); if (!e.fired && (e.act === "line" || e.act === "cross") || e.x2) { if (e.x2) w = .5; for (let a of e.L) { let dx = T.x - e.x, dz = T.z - e.z, y = dx * Math.sin(a) + dz * Math.cos(a); if (y > 0) H.push([e.x + Math.sin(a) * y, e.z + Math.cos(a) * y, 2, w]) } }
                if (!e.fired && e.act === "donut" && w < 1.1 && qn(e, T) > 4.1) { AD.dir = 0; go(e.x, e.z); return } if (!e.fired && e.act === "doom") { let d = Math.hypot(T.x - e.sx, T.z - e.sz); if (d > 1.4) { AD.dir = 0; go(e.sx, e.sz); d > 6 && Lm("roll"); return } } }
        }
        gateBombs(H); for (let e of Jo) e.on && H.push([e.x, e.z, (e.r || 2.2) + .5, e.w - e.t]);
        // 한참 못 때렸으면 장판을 무릅쓰고 붙는다 (피하기만 하다 안 끝나는 일 막기)
        AD.nz = LOCK && !k.queue.length ? (AD.nz || 0) + i : 0; if (AD.nz > 13) AD.nz = 0;
        if (AD.nz < 8) for (let h of HZ) if (h.t < h.w || h.E === "f" || far || T.hp < ne.hp * .55) H.push([h.x, h.z, h.r + .4, h.t < h.w ? h.w - h.t : .5]);
        let hz = H.filter(h => Math.hypot(h[0] - T.x, h[1] - T.z) < h[2] && h[3] < .85).sort((a, b) => a[3] - b[3])[0];
        if (hz && !["slam", "whirl", "dash", "leap", "rush", "blink"].includes(T.st)) { let a = Math.atan2(T.x - hz[0], T.z - hz[1] + .001); AD.dir = 0; for (let q of [0, .8, -.8, 1.6, -1.6]) if (fi(T.x + Math.sin(a + q) * 3, T.z + Math.cos(a + q) * 3) > .9) { a += q; break } go(T.x + Math.sin(a) * 3, T.z + Math.cos(a) * 3); if (hz[3] < .45) Lm("roll"); return }
        let L = Me.filter(alive), near = null, nd = 99; for (let e of L) { let d = qn(e, T) - e.r - (e.kind === "goblin" ? 6 : 0) - (GSH && e.gb === GSH.id ? 14 : 0) - (HR.length ? ptBias(e) : 0); if (d < nd) nd = d, near = e } if (near) nd = qn(near, T) - near.r;
        if (HR.length) { let d = ptHelp(); if (d) { let q = qn(d, T); q > 1.6 ? go(d.x, d.z) : ae.x = ae.y = 0; ae.atk = q <= 1.6 && nd < 3; return } }
        let it = null, id = 14; if (!CU && nd > 4.5) { for (let z of Zn) { if (z.t < .5 || z.no || z.mag || z.it && !petWant(z.it)) continue; let d = qn(z, T); if (d < id) id = d, it = z } if (!LOCK && !it) for (let c of CH) if (!c.open && MAP.rooms[c.room].clear && qn(c, T) < 16) it = c }
        if (it && !near) { it.ch = (it.ch || 0) + i; if (it.ch > 7) it.no = 1; go(it.x, it.z) }
        else if (near) {
            AD.tv = 0;
            let R = far ? T.cls === "r" ? 9 : 8 : 2.2; if (nd > R) go(near.x, near.z);
            else {
                ae.atk = !0; AD.dir = 0;
                if (far && T.st === "idle") { let th = L.filter(e => !["goblin", "shaman"].includes(e.kind) && qn(e, T) - e.r < 2.4)[0]; if (th && (AD.kt = (AD.kt || 0) - i) < 0) { ae.atk = !1; let a = Math.atan2(T.x - th.x, T.z - th.z), c = LOCK && tn(LOCK.r, LOCK.u); for (let q of [0, .7, -.7, 1.4, -1.4, 2.1, -2.1]) { let x = T.x + Math.sin(a + q) * 3.5, z = T.z + Math.cos(a + q) * 3.5; if (fi(x, z) > 1.2 && (!c || rdw(LOCK, x, z) > 1)) { go(x, z); break } } if (AD.kt < -.55) AD.kt = 1.1 } }
            }
            if (near.st !== "spawn") { let c3 = L.filter(e => qn(e, T) - e.r < (far ? 7 : 3.4)).length, big = near.k.big || near.el; for (let j = SKSLOT - 1; j >= 0; j--) { let S = SK[T.cls][AD.sl[T.cls][j]]; if (S && !(T.cd["s" + j] > 0) && S.ai(nd, c3, big) && Lm("s" + j)) break } }
            if (T.st === "whirl") { ae.atk = !1; nd > .8 ? go(near.x, near.z) : ae.x = ae.y = 0 }
        } else { let t = CU ? ptWay() : kg(i); if (t && (CU || !k.won)) { go(t.x, t.z); if ((AD.tv = (AD.tv || 0) + i) > .7 && T.st === "idle") for (let j = 0; j < SKSLOT; j++) { let S = SK[T.cls][AD.sl[T.cls][j]]; if (S && S.sp && !(T.cd["s" + j] > 0) && Lm("s" + j)) break } } else if (LOCK && !CU) { let c = tn(LOCK.r, LOCK.u); qn(c, T) > 4 && go(c.x, c.z, .8) } }
        if ((AD.sT += i) > .5) { let d = Math.hypot(T.x - AD.sx, T.z - AD.sz); AD.dir = AD.mv && d < .7 && T.st === "idle" ? (Math.random() < .5 ? 1 : -1) * Ot(.9, 1.9) : 0; AD.sx = T.x; AD.sz = T.z; AD.sT = 0 }
    }
    function advSetAuto(v) { AD.auto = v; AD.hold = 0; Dt("autoB").classList.toggle("on", v); Dt("autoB").setAttribute("aria-pressed", v); Dt("autoT").textContent = v ? "자동 사냥 중" : "자동 사냥"; if (!v) ae.x = ae.y = 0, ae.atk = !1; advWake(v) }
    var advWL = null; async function advWake(v) { try { if (v && navigator.wakeLock && !advWL) { advWL = await navigator.wakeLock.request("screen"); advWL.addEventListener("release", () => advWL = null) } else if (!v && advWL) { advWL.release(); advWL = null } } catch { } }
    var blocked = d => AD.block && d >= AD.block.d && ne.pw <= AD.block.pw, autoNext = () => k.depth < LASTF && !stLock(k.depth + 1) && canAuto(k.depth + 1) && !blocked(k.depth + 1);
    function advDead() {
        deadUi(); if (k.story) return stDead(); if (k.sp && SPD[k.sp]) return SPD[k.sp](); if (k.sp) { if (AD.auto && ++AD.died < 4) setTimeout(() => k.mode === "dead" && Dt("rev").click(), 1600); return }
        if (!AD.auto) return; AD.died++;
        if (AD.died >= 2 && k.depth > 1 && !k.chm) { AD.block = {d: k.depth, pw: ne.pw}; AD.died = 0; setTimeout(() => { if (k.mode !== "dead") return; goFloor(k.depth - 1); oo(k.depth + "층에서 사냥합니다", "전투력이 오르면 다시 내려갑니다", 3200) }, 1600) } else setTimeout(() => k.mode === "dead" && Dt("rev").click(), 1600)
    }
    function advWin() { AD.died = 0; advSave(); if (!AD.auto) { Dt("winA").textContent = ""; return } let nx = autoNext(); Dt("winA").textContent = nx ? "자동 사냥: 곧 다음 층으로 갑니다" : k.depth < LASTF ? `자동 사냥: 전투력이 오를 때까지 이 층을 돕니다` : "자동 사냥: 이 층을 다시 돕니다"; setTimeout(() => k.mode === "win" && AD.auto && goFloor(nx ? Math.max(k.skip | 0, k.depth + 1) : k.depth), 2600) }
    Dt("autoB").onclick = () => {
        if (!AD.auto && !canAuto(k.depth)) { ee("click"); return k.depth >= LASTF && !k.story ? oo("이 싸움은 스스로 해야 합니다", "100층에서는 자동 사냥이 없습니다", 2600) : oo("아직 직접 싸워야 합니다", `${pwWhy(reqAt(k.depth))}. 채우면 이 층에서 자동이 켜집니다`, 2600) }
        AD.died = 0; AD.block = null; advSetAuto(!AD.auto); ee("click"); oo(AD.auto ? "자동 사냥 시작" : "자동 사냥 끝", AD.auto ? "갈 수 있는 층까지 스스로 내려갑니다" : "", 1500)
    };

