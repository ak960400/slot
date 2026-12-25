    /* ===== 이름별 저장 ===== */
    var advLS = {get(k) { try { return localStorage.getItem(k) } catch { return null } }, set(k, v) { try { localStorage.setItem(k, v); return !0 } catch { return !1 } }};
    var advNames = () => { try { let a = JSON.parse(advLS.get("adv1_names") || "[]"); return Array.isArray(a) ? a.filter(x => typeof x === "string") : [] } catch { return [] } };
    var packIt = i => i && {r: ITV, s: i.s, q: i.q, lv: i.lv, n: i.n, base: i.base, o: i.o, e: i.e, g: i.g, ...(i.wt ? {wt: i.wt} : {}), ...(i.ep ? {ep: i.ep} : {}), ...(i.an ? {an: 1} : {}), ...(i.q === 4 ? {set: i.set} : {}), ...(i.lk ? {lk: 1} : {}), ...(i.p ? {p: i.p} : {}), ...(i.q === 5 ? {cs: i.cs, tr: i.tr} : {})};
    var advData = () => ({v: 3, epity: AD.epity, bagX: AD.bagX, mat: AD.mat, stash: (AD.stash || []).map(packIt), tut: AD.tut, ext: AD.ext, cls: T.cls, lv: T.lv, xp: Math.round(T.xp), gold: k.gold, zone: k.hd ? k.hd[0] : k.zone, depth: k.hd ? k.hd[1] : k.depth, max: k.hd ? AD.mx[k.hd[0]] : AD.max, mx: AD.mx, dp: {...AD.dp, [k.hd ? k.hd[0] : k.zone]: k.hd ? k.hd[1] : k.depth}, got: AD.got, pot: T.pot, eq: Object.fromEntries(SLOTS.map(s => [s, packIt(T.eq[s])])), bag: T.bag.map(packIt), pity: AD.pity, tot: AD.tot, stone: AD.stone, gem: AD.gem, pets: AD.pets, pet: AD.pet, eggs: AD.eggs, sl: AD.sl, buf: BUF, set: [AD.sell, AD.pick, AD.equip, AD.route, AD.vib, AD.fx, AD.calm], pin: AD.pin || "", pw: ne.pw, mail: AD.mail, alt: AD.alt});
    function advSave() { if (CU) { let b = CU; hSw(0); advSave(); return hSw(b) } HR.length && ptSave(); if (AD.name) AD.ext.t = Date.now(), advLS.set("adv1:" + AD.name, JSON.stringify(advData())) }
    var advNum = (v, a, b, d) => { v = +v; return v >= a && v <= b ? v : d };
    // 장비 하나 살피기. 새 규칙 표시(r)가 없으면 옛 장비이므로 새 규칙으로 바꾼다 (cap: 그 캐릭터가 입을 수 있는 레벨까지)
    function advFix(i, cap = 100) {
        if (!i || !zf[i.s] || !rn[i.q] || i.q === 4 && !SETN[i.s]) return null; let q = i.q | 0; if (q === 5) return mythMake(i.s, {...i, id: void 0, e: advNum(i.e, 0, ENMAX, 0), p: advNum(i.p, 0, 100, 0)}, advNum(i.lv, 1, 100, MYLV));
        if (i.r !== ITV) return itUp({...i, q, set: advNum(i.set, 0, SETS.length - 1, 0) | 0, ep: EP[i.ep] && EP[i.ep].s === i.s && (!EP[i.ep].c || EP[i.ep].c === (CLS[i.wt] ? i.wt : "k")) ? i.ep : void 0}, Math.min(cap, advNum(i.lv, 1, 220, 1)));
        let o = {id: advId(), r: ITV, s: i.s, q, lv: tierOf(advNum(i.lv, 1, 100, 1)), base: {}, o: [], e: advNum(i.e, 0, ENMAX, 0) | 0, g: []}; if (o.s === "w") o.wt = CLS[i.wt] ? i.wt : "k"; if (i.p) o.p = advNum(i.p, 0, 100, 0);
        if (q === 3) { if (!EP[i.ep] || EP[i.ep].s !== o.s) return null; o.ep = i.ep; if (i.an) o.an = 1 } if (q === 4) o.set = advNum(i.set, 0, SETS.length - 1, 0) | 0, i.an && (o.an = 1); if (i.lk) o.lk = 1; o.n = itName(o);
        for (let [a, x, y] of baseRange(o.s, q, o.lv, emul(o))) o.base[a] = advNum((i.base || {})[a], 0, y * 1.01 + 1, x);
        for (let x of (i.o || []).slice(0, 5)) if (OPT[x.k]) { let [a, b] = optRange(x.k, q, o.lv, emul(o)); o.o.push({k: x.k, v: advNum(x.v, 0, b * 1.01 + 1, a), t: advNum(x.t, 0, 100, 50), x2: 0}) }
        advCalc(o); for (let j = 0; j < o.sk; j++) { let g = (i.g || [])[j]; o.g[j] = g && GEM[g.t] ? {t: g.t, l: advNum(g.l, 1, GEMMAX, 1) | 0} : null } advCalc(o); return o
    }
    // 옛 판(v1) 장비: 등급·부위·세트는 그대로, 수치는 새 규칙으로 다시 매긴다
    function oldIt(i, lv) { if (!i || !zf[i.s] || !rn[i.q] || i.q === 4 && !SETN[i.s]) return null; let o = advMake(Math.min(lv, advNum(i.lv, 1, 9999, 1)), i.q | 0, i.s, {wt: "k", set: advNum(i.set, 0, 2, 0) | 0, ep: i.q === 3 ? Object.keys(EP).find(x => EP[x].s === i.s) : void 0, an: 0}); if (i.lk) o.lk = 1; return o }
    function advLoad(d) {
        d = d || {}; let old = d.v === 1; T.cls = CLS[d.cls] ? d.cls : "k"; T.lv = advNum(d.lv, 1, 1e4, 1) | 0; if (old) T.lv = Math.min(50, T.lv); T.lv = Math.min(100, T.lv); T.xp = old ? 0 : advNum(d.xp, 0, 1e12, 0); k.gold = Math.floor(advNum(d.gold, 0, 1e12, 0)); T.pot = advNum(d.pot, 0, 9, 3) | 0;
        AD.pity = advNum(d.pity, 0, 99, 0); AD.tot = {k: 0, e: 0, s: 0, b: 0}; for (let x in AD.tot) AD.tot[x] = advNum((d.tot || {})[x], 0, 1e9, 0); AD.stone = advNum(d.stone, 0, 1e9, old ? 50 : 0) | 0; AD.gem = {}; for (let g in d.gem || {}) if (GEM[g[0]] && +g.slice(1) >= 1 && +g.slice(1) <= 9) { let u = g[0] + (d.v >= 3 ? Math.min(GEMMAX, +g.slice(1)) : gemOld(+g.slice(1))); AD.gem[u] = (AD.gem[u] || 0) + (advNum(d.gem[g], 0, 1e6, 0) | 0) }
        AD.epity = advNum(d.epity, 0, 99, 0); AD.bagX = advNum(d.bagX, 0, 10, 0) | 0; AD.mat = {}; for (let m in d.mat || {}) if (/^\w{1,12}$/.test(m)) AD.mat[m] = advNum(d.mat[m], 0, 1e7, 0) | 0; AD.ext = d.ext && typeof d.ext === "object" ? d.ext : {}; AD.tut = d.tut && typeof d.tut === "object" ? d.tut : {}; if (d.v && d.v < 3) AD.tut.old = 1, AD.tut.conv = 1;
        AD.pets = (d.pets || []).filter(p => p && PET[p.sp] && PQ[p.q]).map(p => ({sp: p.sp, q: p.q, l: advNum(p.l, 1, 10, 1) | 0})).slice(0, 60); AD.pet = AD.pets[d.pet] ? d.pet : AD.pets.length ? 0 : -1; AD.eggs = (d.eggs || []).filter(e => e && PQ[e.q]).map(e => ({q: e.q, n: advNum(e.n, 1, 999, 150)})).slice(0, 50);
        for (let c in CLS) { let s = d.sl && d.sl[c]; AD.sl[c] = [0, 1, 2].map(i => { let v = s ? s[i] : i < 2 ? i : -1; return SK[c][v] ? v : -1 }); if (!s && T.lv >= 6) AD.sl[c][2] = 2 }
        AD.alt = {}; for (let c in CLS) if (c !== T.cls && d.alt && d.alt[c] && typeof d.alt[c] === "object") AD.alt[c] = d.alt[c]; castEq = 1;
        { let m = d.mail || {}; AD.mail = {h: (Array.isArray(m.h) ? m.h : []).slice(0, 200).map(x => advFix(x)).filter(Boolean).map(packIt), n: (Array.isArray(m.n) ? m.n : []).filter(q => q && typeof q.id === "string").slice(0, 30).map(q => ({id: advEsc(q.id).slice(0, 20), f: advEsc(q.f || "").slice(0, 12), t: advEsc(q.t || "").slice(0, 80), g: advNum(q.g, 0, 1e6, 0) | 0, s: advNum(q.s, 0, 1e4, 0) | 0})), r: (Array.isArray(m.r) ? m.r : []).filter(x => typeof x === "string").slice(-300), s: (Array.isArray(m.s) ? m.s : []).slice(0, 20).map(q => { let p = q && mDec(q.c); return p && {t: p.t, d: mList(p), c: q.c, x: mText(p, q.c)} }).filter(Boolean)} }
        let s = d.set || []; AD.sell = advNum(s[0], 0, 3, 0); AD.pick = advNum(s[1], 0, 3, 0); AD.equip = (s[2] ?? 1) ? 1 : 0; AD.route = old ? 0 : s[3] ? 1 : 0; AD.vib = (s[4] ?? 1) ? 1 : 0; AD.pin = /^\d{4}$/.test(d.pin) ? d.pin : ""; for (let b in BUF) BUF[b] = advNum((d.buf || {})[b], 0, 7200, 0); AD.fx = advNum(s[5], 0, 2, 2); AD.calm = s[6] ? 1 : 0; AD.block = null; AD.died = 0;
        let fx = old ? x => oldIt(x, T.lv) : x => advFix(x, T.lv + WEARUP); AD.stash = (Array.isArray(d.stash) ? d.stash : []).slice(0, 100).map(x => advFix(x)).filter(Boolean); for (let x of SLOTS) { let it = d.eq && fx(d.eq[x]); T.eq[x] = it && it.s === x ? it : null } T.bag = (Array.isArray(d.bag) ? d.bag : []).slice(0, 400).map(fx).filter(Boolean); mythGrow();
        ne = advStat(T.eq); let lim = (v, z = 1) => po(advNum(v, 1, 9999, 1) | 0, z, LASTF), fit = z => { let f = 1; while (f < LASTF && ne.pw >= reqAt(f + 1, z)) f++; return f };
        AD.mx = {}; AD.dp = {}; for (let z of ZK) AD.mx[z] = lim((d.mx || {})[z]), AD.dp[z] = po(lim((d.dp || {})[z]), 1, AD.mx[z]);
        // 무대가 하나뿐이던 저장: 최고 층은 화염 기록으로 잇고, 같은 난이도로 이어서 할 수 있게 서리도 그만큼 연다. 화염은 지금 전투력에 맞는 층에서 시작
        if (!d.mx && d.max !== void 0) { let m0 = old ? Math.min(lim(d.max), fit("c")) : lim(d.max); AD.mx.f = AD.mx.c = m0; AD.dp.f = Math.min(m0, fit("f")); AD.dp.c = Math.min(m0, lim(d.depth)) }
        AD.got = {}; for (let x in d.got || {}) if (EP[x] || /^s\d{1,2}[hsagpf]$/.test(x)) AD.got[x] = 1; for (let i of [...Object.values(T.eq), ...T.bag]) gotAdd(i);
        k.zone = STG[d.zone] ? d.zone : !d.mx && d.max !== void 0 ? "f" : "c"; k.depth = AD.dp[k.zone]; zoneSet(k.zone).catch(e => console.error(e)); setHero(); T.hp = ne.hp; bagDirty = 1; uo(); petMesh(); skBtns(); AD.t0 = +AD.ext.t || 0
    }
    // 한 이름으로 세 직업: 레벨·장비·가방·층은 직업마다 따로, 금화·강화석·보석·펫은 같이
    var OWN = ["lv", "xp", "pot", "eq", "bag", "zone", "depth", "max", "mx", "dp", "pity", "pw"], RING = ["m", "k", "r"], castEq = 1;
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
            let best = null, bd = 1e9; for (let c in CLS) { let O = c === T.cls ? Xe.k.obj : cast && cast[c].obj; if (!O) continue; let v = O.position.clone(); let hy = hgt(v.x, v.z); v.y += .15 + hy; v.project(sn); let u = O.position.clone(); u.y += 2.4 + hy; u.project(sn); let X = (v.x + 1) / 2 * Oi, y0 = (1 - u.y) / 2 * di, y1 = (1 - v.y) / 2 * di, w = (y1 - y0) * .42, d = Math.abs(e.clientX - X); if (d < w && e.clientY > y0 - 10 && e.clientY < y1 + 14 && d < bd) bd = d, best = c }
            if (best) AD.view === "cls" ? advPickName(pend, best) : swapCls(best)
        }) }
