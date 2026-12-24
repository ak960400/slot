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
        let S = ne.set[2] >= 6 && !(AD.r1 > 0), P = ne.fx.revive && !(AD.r2 > 0); if (!S && !P) return !1; if (S) AD.r1 = 30; else AD.r2 = 45;
        T.hp = ne.hp * (S ? 1 : .5); T.inv = 1.6; ro(T.x, 3, T.z, "부활!", "#fff0a0", 1.8); ee("level"); Nt.blast(T.x, T.z, 7, [2.6, 2.2, 1], .8); Rn(.7); hitR(T.x, T.z, 7, ne.atk * (S ? 15 : 4), {kb: 10, stun: 1, noLs: 1, pr: 1}); return !0
    }
    function advKill(i) {
        AD.tot.k++; if (i.kind === "boss") AD.tot.b++; hatch();
        if (ne.fx.feast) { xm(ne.hp * .08, !0); AD.stk = Math.min(10, AD.stk + 1); AD.stT = 10 } if (ne.fx.star && Math.random() < .3) { let o = Rm(8) || i; advMeteor(o.x, o.z, ne.atk * 5, 3) }
    }
    function advFx(i) {
        AD.lb = Math.min(ne.hp * .06, (AD.lb || 0) + ne.hp * .06 * i); AD.r1 -= i; AD.r2 -= i; AD.shT -= i; if (AD.sh > 0) { if ((AD.shL -= i) < 0 || T.cls !== "m" || T.st === "dead") AD.sh = 0; else { AD.shA = (AD.shA || 0) + i * 5; for (let n = 0; n < 5; n++) { let a = AD.shA + n * 1.257; Nt.spark(T.x + Math.cos(a) * 1.05, .5 + n % 3 * .65, T.z + Math.sin(a) * 1.05, {sp: .15, g: 0, l: .28, s: .42, c: [.4, 1.5, 2.8]}) } } } AD.bc -= i; if ((AD.stT -= i) < 0) AD.stk = 0; for (let n = AD.bolts.length - 1; n >= 0; n--) (AD.bolts[n].l -= i) <= 0 && AD.bolts.splice(n, 1); if (T.st === "dead") return;
        if (T.hp < ne.hp) T.hp = Math.min(ne.hp, T.hp + ne.hp * ((ne.set[2] >= 4 ? .02 : 0) + (ne.fx.regen ? .01 : 0)) * i);
        if (ne.fx.orb) { AD.oA = (AD.oA || 0) + i * 4.2; for (let n = 0; n < 4; n++) { let a = AD.oA + n * 1.571; Nt.spark(T.x + Math.cos(a) * 2.3, 1.1, T.z + Math.sin(a) * 2.3, {sp: .2, g: 0, l: .22, s: .62, c: [2.6, .8, .12]}) } if ((AD.oT = (AD.oT || 0) - i) < 0) AD.oT = .35, hitR(T.x, T.z, 2.9, ne.atk * .6, {kb: 1, noLs: 1, pr: 1}) }
        if (ne.fx.trail && Math.hypot(T.x - (AD.fx || 0), T.z - (AD.fz || 0)) > 1.1) { AD.fx = T.x; AD.fz = T.z; AD.fire.push({x: T.x, z: T.z, l: 2.6, t: .2}); AD.fire.length > 16 && AD.fire.shift() }
        for (let n = AD.fire.length - 1; n >= 0; n--) { let f = AD.fire[n]; Math.random() < .5 && Nt.spark(f.x + Ot(-.5, .5), .15, f.z + Ot(-.5, .5), {vy: Ot(1, 3), g: 1, l: .45, s: .5, c: [2.3, .6, .1]}); if ((f.t -= i) < 0) f.t = .4, hitR(f.x, f.z, 1.2, ne.atk * .6, {kb: 0, noLs: 1, pr: 1}); (f.l -= i) < 0 && AD.fire.splice(n, 1) }
        if (ne.set[0] >= 6 && (AD.mT = (AD.mT || 0) - i) < 0) { AD.mT = .55; let L = Me.filter(o => alive(o) && o.st !== "spawn" && qn(o, T) < 10); if (L.length) { let o = um(L); advMeteor(o.x, o.z, ne.atk * 4) } }
    }
    function advBoltDraw() { for (let b of AD.bolts) { let a = yc(...b.a), c = yc(...b.b); if (!a || !c) continue; Le.beginPath(); Le.moveTo(a[0], a[1]); for (let n = 1; n < 6; n++) Le.lineTo(a[0] + (c[0] - a[0]) * n / 6 + Ot(-13, 13), a[1] + (c[1] - a[1]) * n / 6 + Ot(-13, 13)); Le.lineTo(c[0], c[1]); Le.globalAlpha = Math.min(1, b.l * 7); Le.lineWidth = 8; Le.strokeStyle = b.c; Le.stroke(); Le.lineWidth = 2.6; Le.strokeStyle = "#fff"; Le.stroke() } Le.globalAlpha = 1 }

    /* ===== 줍기 · 갈아입기 ===== */
    var usable = t => t.s !== "w" || (t.wt || "k") === T.cls, ip = t => advPw({...T.eq, [t.s]: t});     // 그 장비를 입었을 때의 전투력
    var advBest = t => T.eq[t.s] !== t && usable(t) && (!T.eq[t.s] || ip(t) > ne.pw);
    function advBestEq() {          // 세트 효과까지 따져 가장 센 조합 찾기
        let all = [...Object.values(T.eq), ...T.bag].filter(x => x && usable(x)), pc = new Map(all.map(x => [x, advPw({[x.s]: x})])), top = (s, f) => all.filter(x => x.s === s && f(x)).sort((a, b) => pc.get(b) - pc.get(a))[0] || null, best = {...T.eq}, bp = advPw(best), up = eq => { let p = advPw(eq); if (p > bp) bp = p, best = eq };
        for (let set of [-1, 0, 1, 2]) for (let need of set < 0 ? [0] : [2, 4, 6]) { let eq = {}; for (let s of SLOTS) eq[s] = top(s, () => !0); if (set >= 0) { let L = SETSLOTS.map(s => [s, top(s, x => x.q === 4 && x.set === set)]).filter(x => x[1]).sort((a, b) => (pc.get(eq[a[0]]) - pc.get(a[1])) - (pc.get(eq[b[0]]) - pc.get(b[1]))); if (L.length < need) continue; for (let [s, x] of L.slice(0, need)) eq[s] = x } up(eq) }
        for (let r = 0; r < 2; r++) for (let x of all) up({...best, [x.s]: x});
        let n = 0, L = SLOTS.filter(s => best[s] && best[s] !== T.eq[s]); if (L.length) setEq(() => { for (let s of L) { let o = T.eq[s]; T.bag = T.bag.filter(x => x !== best[s]); if (o) T.bag.push(o); T.eq[s] = best[s]; n++ } }); return n
    }
    function salvage(L) { let g = 0, s = 0; for (let x of L) { g += advSell(x); s += advStone(x); for (let y of x.g || []) if (y) AD.gem[y.t + y.l] = (AD.gem[y.t + y.l] || 0) + 1 } let S = new Set(L); T.bag = T.bag.filter(x => !S.has(x)); k.gold += g; AD.stone += s; bagDirty = 1; return [g, s] }
    function advPick(t) {
        let c = advCol(t), nm = t.n; bagDirty = 1;
        if (t.q >= 3) { AD.tot[t.q === 3 ? "e" : "s"]++; ee("legend"); let f = Dt("flash"); f.style.background = c; f.classList.remove("on"); f.offsetWidth; f.classList.add("on"); Nt.blast(T.x, T.z, 6, t.q === 3 ? [2.8, 1, .2] : [.4, 2.4, .7], .9); Rn(.4); ro(T.x, 3, T.z, nm, c, 1.35) } else ee("item");
        if (advBest(t) && (!T.eq[t.s] || (AD.auto || t.q >= 3) && AD.equip)) { Sc(t); t.q < 3 && ro(T.x, 2.6, T.z, nm + " 장착", c, 1.05); advSave(); return }
        if (RANK[t.q] < AD.sell && !advBest(t)) { let g = advSell(t), s = advStone(t); k.gold += g; AD.stone += s; ro(T.x, 2.4, T.z, "분해: 강화석 +" + s, "#7ac0ff", .8); return }
        T.bag.push(t); if (t.q === 4 && AD.equip && AD.auto && advBestEq()) { ro(T.x, 2.6, T.z, "세트로 갈아입음", c, 1.2); advSave(); return }
        if (T.bag.length > 80) { let L = T.bag.filter(x => !x.lk && x !== t).sort((a, b) => RANK[a.q] - RANK[b.q] || a.lv - b.lv); L[0] && salvage([L[0]]) }
        t.q < 3 && (advBest(t) && !AD.auto ? Mg(t, 0) : ro(T.x, 2.6, T.z, nm, c, .9)); t.q >= 3 && advSave()
    }

    /* ===== 자동 사냥 ===== */
    function advAuto(i) {
        if (!AD.auto) return; if (Ko !== null || Object.values(Un).some(Boolean) || AD.touch) { AD.hold = 1; AD.touch = 0; return } if ((AD.hold -= i) > 0) return;
        ae.x = ae.y = 0; ae.atk = !1; if (T.st === "dead") return;
        let far = T.cls !== "k", go = (x, z, s = 1) => { let dx = x - T.x, dz = z - T.z, a = Math.atan2(dx, dz) + AD.dir; dx = Math.sin(a) * s; dz = Math.cos(a) * s; ae.x = (dx - dz) * In; ae.y = (dx + dz) * In; AD.mv = 1 };
        AD.mv = 0; if (T.hp < ne.hp * .45) Lm("pot");
        // 위험한 바닥 피하기
        let H = []; for (let e of Me) {
            if (e.st === "wind" && e.k.big && !e.fired) { if (e.ln) { let dx = T.x - e.x, dz = T.z - e.z, y = dx * Math.sin(e.aim) + dz * Math.cos(e.aim); if (y > 0 && y < 13) H.push([e.x + Math.sin(e.aim) * y, e.z + Math.cos(e.aim) * y, 2.1, e.w - e.t]) } else H.push([e.tx, e.tz, e.R + .5, e.w - e.t]) }
            if (e.kind === "boss" && e.st === "act") { let w = e.w - e.t; if (!e.fired && e.act === "smash") H.push([e.tx, e.tz, 4.9, w]); if (!e.fired && (e.act === "line" || e.act === "cross") || e.x2) { if (e.x2) w = .5; for (let a of e.L) { let dx = T.x - e.x, dz = T.z - e.z, y = dx * Math.sin(a) + dz * Math.cos(a); if (y > 0) H.push([e.x + Math.sin(a) * y, e.z + Math.cos(a) * y, 2, w]) } }
                if (!e.fired && e.act === "donut" && w < 1.1 && qn(e, T) > 4.1) { AD.dir = 0; go(e.x, e.z); return } if (!e.fired && e.act === "doom") { let d = Math.hypot(T.x - e.sx, T.z - e.sz); if (d > 1.4) { AD.dir = 0; go(e.sx, e.sz); d > 6 && Lm("roll"); return } } }
        }
        for (let e of Jo) e.on && H.push([e.x, e.z, (e.r || 2.2) + .5, e.w - e.t]);
        let hz = H.filter(h => Math.hypot(h[0] - T.x, h[1] - T.z) < h[2] && h[3] < .85).sort((a, b) => a[3] - b[3])[0];
        if (hz && !["slam", "whirl", "dash", "leap"].includes(T.st)) { let a = Math.atan2(T.x - hz[0], T.z - hz[1] + .001); AD.dir = 0; for (let q of [0, .8, -.8, 1.6, -1.6]) if (fi(T.x + Math.sin(a + q) * 3, T.z + Math.cos(a + q) * 3) > .9) { a += q; break } go(T.x + Math.sin(a) * 3, T.z + Math.cos(a) * 3); if (hz[3] < .45) Lm("roll"); return }
        let L = Me.filter(alive), near = null, nd = 99; for (let e of L) { let d = qn(e, T) - e.r - (e.kind === "goblin" ? 6 : 0); if (d < nd) nd = d, near = e } if (near) nd = qn(near, T) - near.r;
        let it = null, id = 14; if (nd > 4.5) { for (let z of Zn) { if (z.t < .5 || z.no || z.mag || z.it && !petWant(z.it)) continue; let d = qn(z, T); if (d < id) id = d, it = z } if (!LOCK && !it) for (let c of CH) if (!c.open && MAP.rooms[c.room].clear && qn(c, T) < 16) it = c }
        if (it && !near) { it.ch = (it.ch || 0) + i; if (it.ch > 7) it.no = 1; go(it.x, it.z) }
        else if (near) {
            let R = far ? T.cls === "r" ? 9 : 8 : 2.2; if (nd > R) go(near.x, near.z);
            else {
                ae.atk = !0; AD.dir = 0;
                if (far && T.st === "idle") { let th = L.filter(e => !["goblin", "shaman"].includes(e.kind) && qn(e, T) - e.r < 2.4)[0]; if (th && (AD.kt = (AD.kt || 0) - i) < 0) { ae.atk = !1; let a = Math.atan2(T.x - th.x, T.z - th.z), c = LOCK && tn(LOCK.r, LOCK.u); for (let q of [0, .7, -.7, 1.4, -1.4, 2.1, -2.1]) { let x = T.x + Math.sin(a + q) * 3.5, z = T.z + Math.cos(a + q) * 3.5; if (fi(x, z) > 1.2 && (!c || Math.hypot(x - c.x, z - c.z) < LOCK.R - 1)) { go(x, z); break } } if (AD.kt < -.55) AD.kt = 1.1 } }
            }
            if (near.st !== "spawn") { let c3 = L.filter(e => qn(e, T) - e.r < (far ? 7 : 3.4)).length, big = near.k.big || near.el; for (let j = 0; j < 3; j++) { let S = SK[T.cls][AD.sl[T.cls][j]]; if (S && !(T.cd["s" + j] > 0) && S.ai(nd, c3, big) && Lm("s" + j)) break } }
            if (T.st === "whirl") { ae.atk = !1; nd > .8 ? go(near.x, near.z) : ae.x = ae.y = 0 }
        } else { let t = kg(i); if (t && !k.won) go(t.x, t.z); else if (LOCK) { let c = tn(LOCK.r, LOCK.u); qn(c, T) > 4 && go(c.x, c.z, .8) } }
        if ((AD.sT += i) > .5) { let d = Math.hypot(T.x - AD.sx, T.z - AD.sz); AD.dir = AD.mv && d < .7 && T.st === "idle" ? (Math.random() < .5 ? 1 : -1) * Ot(.9, 1.9) : 0; AD.sx = T.x; AD.sz = T.z; AD.sT = 0 }
    }
    function advSetAuto(v) { AD.auto = v; AD.hold = 0; Dt("autoB").classList.toggle("on", v); Dt("autoB").setAttribute("aria-pressed", v); Dt("autoT").textContent = v ? "자동 사냥 중" : "자동 사냥"; if (!v) ae.x = ae.y = 0, ae.atk = !1; advWake(v) }
    var advWL = null; async function advWake(v) { try { if (v && navigator.wakeLock && !advWL) { advWL = await navigator.wakeLock.request("screen"); advWL.addEventListener("release", () => advWL = null) } else if (!v && advWL) { advWL.release(); advWL = null } } catch { } }
    var blocked = d => AD.block && d >= AD.block.d && ne.pw <= AD.block.pw, autoNext = () => k.depth < LASTF && canAuto(k.depth + 1) && !blocked(k.depth + 1);
    function advDead() {
        if (!AD.auto) return; AD.died++;
        if (AD.died >= 2 && k.depth > 1) { AD.block = {d: k.depth, pw: ne.pw}; AD.died = 0; setTimeout(() => { if (k.mode !== "dead") return; goFloor(k.depth - 1); oo(k.depth + "층에서 사냥합니다", "전투력이 오르면 다시 내려갑니다", 3200) }, 1600) } else setTimeout(() => k.mode === "dead" && Dt("rev").click(), 1600)
    }
    function advWin() { AD.died = 0; advSave(); if (!AD.auto) { Dt("winA").textContent = ""; return } let nx = autoNext(); Dt("winA").textContent = nx ? "자동 사냥: 곧 다음 층으로 갑니다" : k.depth < LASTF ? `자동 사냥: 전투력이 오를 때까지 이 층을 돕니다` : "자동 사냥: 이 층을 다시 돕니다"; setTimeout(() => k.mode === "win" && AD.auto && goFloor(k.depth + (nx ? 1 : 0)), 2600) }
    Dt("autoB").onclick = () => {
        if (!AD.auto && !canAuto(k.depth)) { ee("click"); return oo("아직 직접 싸워야 합니다", `전투력 ${REQ[k.depth].toLocaleString()}이 되면 이 층에서 자동이 켜집니다`, 2600) }
        AD.died = 0; AD.block = null; advSetAuto(!AD.auto); ee("click"); oo(AD.auto ? "자동 사냥 시작" : "자동 사냥 끝", AD.auto ? "갈 수 있는 층까지 스스로 내려갑니다" : "", 1500)
    };

    /* ===== 이름별 저장 ===== */
    var advLS = {get(k) { try { return localStorage.getItem(k) } catch { return null } }, set(k, v) { try { localStorage.setItem(k, v); return !0 } catch { return !1 } }};
    var advNames = () => { try { let a = JSON.parse(advLS.get("adv1_names") || "[]"); return Array.isArray(a) ? a.filter(x => typeof x === "string") : [] } catch { return [] } };
    var packIt = i => i && {s: i.s, q: i.q, lv: i.lv, n: i.n, base: i.base, o: i.o, e: i.e, g: i.g, ...(i.wt ? {wt: i.wt} : {}), ...(i.ep ? {ep: i.ep} : {}), ...(i.an ? {an: 1} : {}), ...(i.q === 4 ? {set: i.set} : {}), ...(i.lk ? {lk: 1} : {})};
    var advData = () => ({v: 2, cls: T.cls, lv: T.lv, xp: Math.round(T.xp), gold: k.gold, depth: k.depth, max: AD.max, pot: T.pot, eq: Object.fromEntries(SLOTS.map(s => [s, packIt(T.eq[s])])), bag: T.bag.map(packIt), pity: AD.pity, tot: AD.tot, stone: AD.stone, gem: AD.gem, pets: AD.pets, pet: AD.pet, eggs: AD.eggs, sl: AD.sl, buf: BUF, set: [AD.sell, AD.pick, AD.equip, AD.route, AD.vib], pin: AD.pin || "", pw: ne.pw, mail: AD.mail, alt: AD.alt});
    function advSave() { if (AD.name) advLS.set("adv1:" + AD.name, JSON.stringify(advData())) }
    var advNum = (v, a, b, d) => { v = +v; return v >= a && v <= b ? v : d };
    function advFix(i) {
        if (!i || !zf[i.s] || !rn[i.q] || i.q === 4 && !SETN[i.s]) return null;
        let o = {id: advId(), s: i.s, q: i.q | 0, lv: advNum(i.lv, 1, 220, 1), n: advEsc(i.n).slice(0, 34), base: {}, o: [], e: advNum(i.e, 0, 15, 0) | 0, g: []}; if (o.s === "w") o.wt = CLS[i.wt] ? i.wt : "k";
        if (o.q === 3) { if (!EP[i.ep] || EP[i.ep].s !== o.s) return null; o.ep = i.ep; if (i.an) o.an = 1 } if (o.q === 4) o.set = advNum(i.set, 0, 2, 0) | 0; if (i.lk) o.lk = 1;
        for (let x in i.base) if (lm[x]) o.base[x] = advNum(i.base[x], 0, 1e6, 1); for (let x of (i.o || []).slice(0, 4)) if (OPT[x.k]) o.o.push({k: x.k, v: advNum(x.v, 1, 1e6, 1), t: advNum(x.t, 0, 100, 50), x2: x.x2 ? 1 : 0});
        advCalc(o); for (let j = 0; j < o.sk; j++) { let g = (i.g || [])[j]; o.g[j] = g && GEM[g.t] ? {t: g.t, l: advNum(g.l, 1, GEMMAX, 1) | 0} : null } advCalc(o); return o
    }
    // 옛 판(v1) 장비: 등급·부위·세트는 그대로, 수치는 새 규칙으로 다시 매긴다
    function oldIt(i, lv) { if (!i || !zf[i.s] || !rn[i.q] || i.q === 4 && !SETN[i.s]) return null; let o = advMake(Math.min(lv, advNum(i.lv, 1, 9999, 1)), i.q | 0, i.s, {wt: "k", set: advNum(i.set, 0, 2, 0) | 0, ep: i.q === 3 ? Object.keys(EP).find(x => EP[x].s === i.s) : void 0, an: 0}); if (i.lk) o.lk = 1; return o }
    function advLoad(d) {
        d = d || {}; let old = d.v === 1; T.cls = CLS[d.cls] ? d.cls : "k"; T.lv = advNum(d.lv, 1, 1e4, 1) | 0; if (old) T.lv = Math.min(50, T.lv); T.lv = Math.min(100, T.lv); T.xp = old ? 0 : advNum(d.xp, 0, 1e12, 0); k.gold = Math.floor(advNum(d.gold, 0, 1e12, 0)); T.pot = advNum(d.pot, 0, 9, 3) | 0;
        AD.pity = advNum(d.pity, 0, 99, 0); AD.tot = {k: 0, e: 0, s: 0, b: 0}; for (let x in AD.tot) AD.tot[x] = advNum((d.tot || {})[x], 0, 1e9, 0); AD.stone = advNum(d.stone, 0, 1e9, old ? 50 : 0) | 0; AD.gem = {}; for (let g in d.gem || {}) if (GEM[g[0]] && +g.slice(1) >= 1 && +g.slice(1) <= GEMMAX) AD.gem[g] = advNum(d.gem[g], 0, 1e6, 0) | 0;
        AD.pets = (d.pets || []).filter(p => p && PET[p.sp] && PQ[p.q]).map(p => ({sp: p.sp, q: p.q})); AD.pet = AD.pets[d.pet] ? d.pet : AD.pets.length ? 0 : -1; AD.eggs = (d.eggs || []).filter(e => e && PQ[e.q]).map(e => ({q: e.q, n: advNum(e.n, 1, 999, 150)})).slice(0, 50);
        for (let c in CLS) { let s = d.sl && d.sl[c]; AD.sl[c] = [0, 1, 2].map(i => { let v = s ? s[i] : i < 2 ? i : -1; return SK[c][v] ? v : -1 }); if (!s && T.lv >= 6) AD.sl[c][2] = 2 }
        AD.alt = {}; for (let c in CLS) if (c !== T.cls && d.alt && d.alt[c] && typeof d.alt[c] === "object") AD.alt[c] = d.alt[c]; castEq = 1;
        { let m = d.mail || {}; AD.mail = {r: (Array.isArray(m.r) ? m.r : []).filter(x => typeof x === "string").slice(-300), s: (Array.isArray(m.s) ? m.s : []).slice(0, 20).map(q => { let p = q && mDec(q.c); return p && {t: p.t, d: mList(p), c: q.c, x: mText(p, q.c)} }).filter(Boolean)} }
        let s = d.set || []; AD.sell = advNum(s[0], 0, 3, 0); AD.pick = advNum(s[1], 0, 3, 0); AD.equip = (s[2] ?? 1) ? 1 : 0; AD.route = old ? 0 : s[3] ? 1 : 0; AD.vib = (s[4] ?? 1) ? 1 : 0; AD.pin = /^\d{4}$/.test(d.pin) ? d.pin : ""; for (let b in BUF) BUF[b] = advNum((d.buf || {})[b], 0, 7200, 0); AD.block = null; AD.died = 0;
        let fx = old ? x => oldIt(x, T.lv) : advFix; for (let x of SLOTS) { let it = d.eq && fx(d.eq[x]); T.eq[x] = it && it.s === x ? it : null } T.bag = (Array.isArray(d.bag) ? d.bag : []).slice(0, 80).map(fx).filter(Boolean);
        ne = advStat(T.eq); let fit = 1; while (fit < LASTF && ne.pw >= REQ[fit + 1]) fit++;
        AD.max = po(advNum(d.max, 1, 9999, 1) | 0, 1, old ? fit : LASTF); k.depth = po(advNum(d.depth, 1, 9999, 1) | 0, 1, AD.max); setHero(); T.hp = ne.hp; bagDirty = 1; uo(); petMesh(); skBtns()
    }
    // 한 이름으로 세 직업: 레벨·장비·가방·층은 직업마다 따로, 금화·강화석·보석·펫은 같이
    var OWN = ["lv", "xp", "pot", "eq", "bag", "depth", "max", "pity", "pw"], RING = ["m", "k", "r"], castEq = 1;
    function swapCls(c, dir) {
        if (c === T.cls || !CLS[c] || !AD.name || k.mode !== "menu") return; let d = advData(), me = {}, alt = {...AD.alt}, n = AD.name; for (let x of OWN) me[x] = d[x], delete d[x]; alt[T.cls] = me; let nx = alt[c] || {}; delete alt[c];
        AD.name = ""; advLoad({...d, ...nx, cls: c, alt}); AD.name = n; advSave(); ee("item"); AD.sw = {t: 1, d: dir || (RING[(RING.indexOf(d.cls) + 1) % 3] === c ? 1 : -1)}; advMenu("home")
    }
    var clsLv = c => c === T.cls ? T.lv : AD.alt[c] ? advNum(AD.alt[c].lv, 1, 100, 1) : 0;
    { let el = Dt("menu"), sx = null, sy = 0;
        el.addEventListener("pointerdown", e => { sx = e.target.closest("button,input,textarea,a,.fls,.nms,.mls,#mInv") ? null : e.clientX; sy = e.clientY });
        el.addEventListener("pointercancel", () => sx = null);
        el.addEventListener("pointerup", e => {
            if (sx === null) return; let dx = e.clientX - sx, dy = e.clientY - sy; sx = null; if (AD.view !== "home" && AD.view !== "cls") return;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { if (AD.view === "home") { let s = dx < 0 ? 1 : -1; swapCls(RING[(RING.indexOf(T.cls) + s + 3) % 3], s) } return } if (Math.hypot(dx, dy) > 14) return;
            let best = null, bd = 1e9; for (let c in CLS) { let O = c === T.cls ? Xe.k.obj : cast && cast[c].obj; if (!O) continue; let v = O.position.clone(); v.y += .15; v.project(sn); let u = O.position.clone(); u.y += 2.4; u.project(sn); let X = (v.x + 1) / 2 * Oi, y0 = (1 - u.y) / 2 * di, y1 = (1 - v.y) / 2 * di, w = (y1 - y0) * .42, d = Math.abs(e.clientX - X); if (d < w && e.clientY > y0 - 10 && e.clientY < y1 + 14 && d < bd) bd = d, best = c }
            if (best) AD.view === "cls" ? advPickName(pend, best) : swapCls(best)
        }) }
    // 화면 방향: 0 자동, 1 가로, 2 세로. 크롬의 "any"는 폰 자동 회전이 꺼져 있으면 안 돌아서, 자동일 때는 기울기 센서를 직접 읽어 돌린다
    // 전체 화면이나 설치한 앱에서만 먹고, 아이폰은 방향 잠금을 지원하지 않아 폰 설정을 따른다
    var oriSet = (mode => {
      let so = screen.orientation, last = "", cand = "", t0 = 0, busy = 0;
      if (!so || !so.lock) return () => { };
      let go = w => { if (busy || w === last) return; busy = 1; so.lock(w).then(() => { last = w }, () => { last = "" }).then(() => { setTimeout(() => busy = 0, 300) }) };
      addEventListener("devicemotion", ev => {
        if (mode() || document.hidden) return; let g = ev.accelerationIncludingGravity; if (!g || g.x == null) return;
        let x = Math.abs(g.x), y = Math.abs(g.y); if (Math.max(x, y) < 4 || Math.max(x, y) < 1.6 * Math.min(x, y)) { cand = ""; return }
        let up = /^portrait/.test(so.type) === (so.angle % 180 === 0), w = (y > x) === up ? "portrait" : "landscape", n = performance.now();
        if (w !== cand) { cand = w; t0 = n } else if (n - t0 > 350) go(w)
      });
      let again = () => { last = ""; busy = 0; let m = mode(); so.lock(m || cand || "any").then(() => { last = m || cand }, () => { }) };
      for (let t of ["fullscreenchange", "webkitfullscreenchange"]) document.addEventListener(t, () => setTimeout(again, 80));
      document.addEventListener("visibilitychange", () => document.hidden || setTimeout(again, 200)); setTimeout(again, 600); return again
    })(() => ["", "landscape", "portrait"][AD.ori || 0]);
    AD.ori = +advLS.get("adv1_ori") || 0; if (![1, 2].includes(AD.ori)) AD.ori = 0;
    function setHero() { if (Xe.cls !== T.cls) { Qe.remove(Xe.k.obj); Xe.k = Yo.hero(T.cls); Xe.cls = T.cls; Qe.add(Xe.k.obj); Xe.k.obj.position.set(T.x, 0, T.z); Xe.k.obj.rotation.y = T.face; Xe.k.play(idleA()) } advDress(Xe.k, T.eq) }
    var advRead = n => { try { return JSON.parse(advLS.get("adv1:" + n) || "null") } catch { return null } };
    function advPickName(n, cls) {
        advSave(); let d = advRead(n), raw = advLS.get("adv1:" + n); if (d && d.v === 1 && !advLS.get("adv1bak:" + n)) advLS.set("adv1bak:" + n, raw);
        AD.name = ""; advLoad(d || {v: 2, cls}); AD.name = n; let L = advNames().filter(x => x !== n); L.unshift(n); advLS.set("adv1_names", JSON.stringify(L.slice(0, 12))); advSave(); advMenu("home")
    }
    var pend = "";
    function advMenu(v, x) {
        let b = Dt("mbox"), H = ""; AD.view = v;
        if (v === "names") { let L = advNames(); H = `<p class="mt">${L.length ? "누가 할까요?" : "이름을 넣으면 시작합니다"}</p><div class="nms">${L.map((n, i) => { let d = advRead(n) || {}; return `<button data-n="${i}"><b>${advEsc(n)}</b><small>${CLS[d.cls] ? CLS[d.cls].n : "전사"} · 레벨 ${Math.min(100, advNum(d.lv, 1, 9999, 1))}${d.pin ? " · 비번" : ""}</small></button>` }).join("")}</div><form id="nf"><input id="nn" maxlength="8" placeholder="새 이름" autocomplete="off" aria-label="새 이름"><button class="btn">만들기</button></form><p class="er" id="ner" role="alert"></p>` }
        if (v === "pin") H = `<p class="mt">${advEsc(x)}, 비번 4자리</p><form id="pf"><input id="pn" type="password" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="비번 4자리"><button class="btn">들어가기</button></form><p class="er" id="ner" role="alert"></p><button class="ln" data-a="names">다른 이름으로</button>`;
        if (v === "cls") H = `<p class="mt"><b>${advEsc(pend)}</b>, 직업을 고르세요</p><div class="cls">${Object.keys(CLS).map(c => `<button data-cl="${c}">${icAt(3, {k: 0, m: 1, r: 2}[c])}<span><b>${CLS[c].n}</b><small>${CLS[c].d}</small></span></button>`).join("")}</div><button class="ln" data-a="names">뒤로</button>`;
        if (v === "home") H = `<p class="mt"><b>${advEsc(AD.name)}</b> · ${CLS[T.cls].n} 레벨 ${T.lv} · 전투력 ${ne.pw.toLocaleString()}</p><div class="cs">${RING.map(c => `<button data-sw="${c}" class="${c === T.cls ? "on" : ""}" aria-pressed="${c === T.cls}"><b>${CLS[c].n}</b><small>${clsLv(c) ? "레벨 " + clsLv(c) : "새로 시작"}</small></button>`).join("")}</div><button class="btn q flb" data-a="floors"><b>${k.depth}층 화염의 심연</b><small>권장 전투력 ${REQ[k.depth].toLocaleString()} · ${canAuto(k.depth) ? "자동 가능" : "직접 싸우는 층"} · 눌러서 층 고르기</small></button><button class="btn big" data-a="go">사냥 시작</button><div class="r2"><button class="btn q" data-a="eq">가방</button><button class="btn q" data-a="mail">우편함</button></div><button class="ln" data-a="names">다른 사람으로 하기</button>`;
        if (v.startsWith("mail")) H = mailView(v, x);
        if (v === "floors") H = `<p class="mt">어느 층으로 갈까요? 내 전투력 <b>${ne.pw.toLocaleString()}</b></p><div class="fls">${Array.from({length: LASTF}, (_, i) => { let d = i + 1, lk = d > AD.max; return `<button data-fl="${d}" class="${lk ? "lk" : ""}${d === k.depth ? " on" : ""}"${lk ? " disabled" : ""}><b>${d}층</b><span>권장 ${REQ[d].toLocaleString()}</span><em class="${canAuto(d) ? "up" : "dn"}">${lk ? "잠김" : canAuto(d) ? "자동 가능" : "직접만"}</em></button>` }).join("")}</div><button class="ln" data-a="home">뒤로</button>`;
        b.innerHTML = H; let on = b.querySelector(".fls .on"); on && on.scrollIntoView({block: "center"});
        let nf = Dt("nf"), pf = Dt("pf");
        if (nf) nf.onsubmit = e => { e.preventDefault(); let n = advEsc(Dt("nn").value).trim().slice(0, 8); if (!n) return Dt("ner").textContent = "이름을 넣어 주세요"; if (advNames().includes(n)) return advTry(n); pend = n; advMenu("cls") };
        if (pf) { pf.onsubmit = e => { e.preventDefault(); let d = advRead(x) || {}; if (Dt("pn").value === d.pin) advPickName(x); else Dt("ner").textContent = "비번이 달라요", Dt("pn").value = "" }; Dt("pn").focus() }
    }
    var advTry = n => { let d = advRead(n) || {}; d.pin ? advMenu("pin", n) : advPickName(n) };
    Dt("mbox").addEventListener("click", e => {
        let b = e.target.closest("button"); if (!b) return; let d = b.dataset; if (d.n) return advTry(advNames()[+d.n]); if (d.cl) return advPickName(pend, d.cl); if (d.sw) return swapCls(d.sw); if (d.fl) { k.depth = +d.fl; advSave(); return advMenu("home") }
        if (["names", "floors", "home"].includes(d.a)) advMenu(d.a); if (d.a === "eq") advOpen(); if (d.a === "go") { Cn.start(); Vm(); goFloor(k.depth) }
    });
    setInterval(() => { k.mode === "play" && advSave() }, 8000); addEventListener("pagehide", advSave);
