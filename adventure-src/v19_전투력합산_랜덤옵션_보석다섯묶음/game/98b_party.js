    /* ===== 맹세의 원정: 같은 이름의 다른 두 직업을 데리고 가는 판 =====
       싸움 코드는 T(몸), ne(능력치), Xe.k(모습), ae(조작)를 보고 움직인다. 동료 차례에는 이것들을 동료 것으로 바꿔 끼운다.
       HR[0] 은 언제나 나, CU 는 지금 끼워진 사람. 프레임이 끝나면 반드시 hSw(0) 으로 돌아온다 */
    var HR = [], CU = 0, PTK = "aft bc but dir exT fire hold kt lb mT met mv nz oA oT r2 sT seal sh shA shL shT shd stT stk sx sz ten tx tz auto touch".split(" "), PZK = "act bloom nova pyl storm sc".split(" ");
    function hSw(j) {
        j = j | 0; if (!HR.length) { CU = 0; return } if (!HR[j]) j = 0; if (j === CU) return; let a = HR[CU], b = HR[j];
        a.ne = ne; a.ae = ae; a.k = Xe.k; for (let x of PTK) a.ad[x] = AD[x]; for (let x of PZK) a.zt[x] = ZT[x];
        T = b.T; ne = b.ne; ae = b.ae; Xe.k = b.k; for (let x of PTK) AD[x] = b.ad[x]; for (let x of PZK) ZT[x] = b.zt[x]; CU = j
    }
    function eachH(f) { if (!HR.length) return f(); let b = CU; for (let j = 0; j < HR.length; j++) { hSw(j); T.st !== "dead" && f() } hSw(b) }
    var hT = j => HR[j].T, ptUp = () => HR.filter(h => h.T.st !== "dead");

    /* ----- 동료 부르기 / 보내기 ----- */
    var ptWho = () => RING.filter(c => c !== T.cls && AD.alt[c] && AD.alt[c].lv >= 10), ptSel = () => { let s = AD.ext.xpS || {}; return ptWho().filter(c => s[c] !== 0) };
    var altEq = c => { let e = AD.alt[c] && AD.alt[c].eq || {}, q = {}; for (let s of SLOTS) q[s] = e[s] ? advFix(e[s]) : null; return q }, altSt = c => advStat(altEq(c), clsLv(c), c);
    function ptJoin(L) {
        ptClear(); HR = [{T, ne, ae, k: Xe.k, ad: {}, zt: {}}]; CU = 0;
        for (let c of L) {
            let A = AD.alt[c], a = cast && cast[c]; if (!A || !a) continue; let eq = altEq(c), lv = clsLv(c), n = advStat(eq, lv, c), j = HR.length, p = {x: T.x + (j === 1 ? -1.6 : 1.6), z: T.z + 1.4};
            let t = {...p, r: .45, face: T.face, cls: c, lv, xp: advNum(A.xp, 0, 1e12, 0), hp: n.hp, pot: 3, eq, bag: [], cd: {s0: 0, s1: 0, s2: 0, s3: 0, roll: 0, pot: 0}, cm: {}, st: "idle", t: 0, combo: 0, inv: 1, buf: 0, y: 0, cry: 0, rapid: 0, calm: 9, tk: 0};
            a.pt = 1; a.obj.visible = !0; try { advDress(a, eq) } catch (e) { console.error(e) }
            HR.push({T: t, ne: n, ae: {x: 0, y: 0, atk: !1}, k: a, ad: {aft: 0, bc: 0, but: 0, dir: 0, exT: 0, fire: [], hold: 0, kt: 0, lb: 0, mT: 0, met: 0, mv: 0, nz: 0, oA: 0, oT: 0, r2: 0, sT: 0, seal: 0, sh: 0, shA: 0, shL: 0, shT: 0, shd: 0, stT: 0, stk: 0, sx: 0, sz: 0, ten: 0, tx: 0, tz: 0, auto: !0, touch: 0}, zt: {act: {}, bloom: 0, nova: 0, pyl: 0, storm: 0, sc: 0}});
        }
        ptHud(1)
    }
    function ptClear() { if (!HR.length) return; hSw(0); ptSave(); for (let j = 1; j < HR.length; j++) { HR[j].k.pt = 0; advDS.add(HR[j].k.obj); HR[j].k.obj.visible = !1; HR[j].k.play("Idle"); HR[j].k.obj.position.y = 0 } if (T.st === "bound") T.st = "idle"; HR = []; CU = 0; castEq = 1; ptHud() }
    function ptSave() { for (let j = 1; j < HR.length; j++) { let t = hT(j), A = AD.alt[t.cls]; if (A) A.lv = t.lv, A.xp = Math.round(t.xp) } }
    // 경험치: 데려간 사람도 받는다. 뒤처진 직업은 더 받는다
    function ptXp(x) { if (!HR.length) return Ag(x); let top = Math.max(...HR.map(h => h.T.lv)); for (let j = 0; j < HR.length; j++) { hSw(j); Ag(x * (1 + Math.min(1.5, (top - T.lv) * .08))) } hSw(0) }
    // 동료 몫 장비: 그 직업 가방으로, 가득 차면 보관함, 거기도 차면 우편함
    function ptGive(c, it) { let A = AD.alt[c]; if (!A) return; gotAdd(it); if (it.q >= 3) AD.tot[it.q === 3 ? "e" : "s"]++; A.bag = Array.isArray(A.bag) ? A.bag : []; if (A.bag.length < bagMax()) A.bag.push(packIt(it)); else if (AD.stash.length < 100) AD.stash.push(it); else AD.mail.h = [packIt(it), ...(AD.mail.h || [])].slice(0, 200) }

    /* ----- 매 순간 ----- */
    function ptTick(i) {
        for (let j = 1; j < HR.length; j++) {
            hSw(j); T.cry -= i; T.rapid -= i; T.calm += i;
            if (T.st !== "dead") {
                HR.mk > 0 ? ptSpread() : advAuto(i); advFx(i); let far = qn(T, hT(0)); if (far > 17 && !LOCK) { T.x = hT(0).x + Ot(-1, 1); T.z = hT(0).z + Ot(-1, 1) } Vg(i); zoneTick(i);
                if (T.hp > 0 && T.hp < ne.hp) T.hp = Math.min(ne.hp, T.hp + ne.hp * i * (T.calm > 3 ? .05 : .003))
            } else T.t += i;
            Xe.k.update(i)
        }
        hSw(0);
        // 쓰러진 사람 곁에 3초 서 있으면 일어난다
        for (let j = 0; j < HR.length; j++) { let t = hT(j); if (t.st !== "dead") continue; let by = HR.some(h => h.T.st !== "dead" && h.T.st !== "bound" && qn(h.T, t) < 2.6); if (HR.rn >= XPRV) by = !1; t.rv = Math.max(0, (t.rv || 0) + (by ? i : -i * .5)); if (by && Math.random() < i * 24) Nt.spark(t.x + Ot(-.7, .7), Ot(0, .4), t.z + Ot(-.7, .7), {vy: Ot(1.5, 3.5), g: 0, l: .8, s: .24, c: [2.4, 1.9, .7]}); if (t.rv >= 3) { HR.rn = (HR.rn | 0) + 1; hSw(j); T.rv = 0; T.st = "idle"; T.hp = ne.hp * .45; T.inv = 2; Xe.k.play(idleA(), {restart: !0}); Nt.blast(T.x, T.z, 4, [2.6, 2.1, .9], .7); ee("level"); ro(T.x, 2.8, T.z, `일어섰다! 남은 기회 ${XPRV - HR.rn}`, "#fff0a0", 1.4); let me = !CU; hSw(0); me && uo() } }
        // 전사의 도발: 곁의 적이 전사를 먼저 노린다
        for (let j = 0; j < HR.length; j++) { let t = hT(j); if (t.cls !== "k" || t.st === "dead" || (t.pv = (t.pv || 2) - i) > 0) continue; let L = Me.filter(m => alive(m) && m.st !== "spawn" && qn(m, t) < 8); if (!L.length) { t.pv = .5; continue } t.pv = 8; for (let m of L) m.tau = m.kind === "boss" ? 3 : 4.5; Nt.blast(t.x, t.z, 8, [2, .5, .2], .5); ro(t.x, 3, t.z, "도발", "#ff9a5a", 1.2) }
        if ((HR.hT = (HR.hT || 0) - i) < 0) HR.hT = .2, ptHud()
    }
    // 괴물이 누구를 노릴까: 가까운 사람. 전사가 곁에 있으면 전사를 먼저
    function ptTgt(n, i) {
        n.tau -= i; n.tT -= i; let L = HR.map((h, j) => j).filter(j => hT(j).st !== "dead"); if (!L.length) return 0; let busy = n.st === "wind" || n.st === "act";
        if (n.tg !== null && L.includes(n.tg) && (busy || n.tT > 0 && !(n.tau > 0 && hT(n.tg).cls !== "k"))) return n.tg;
        let kn = L.find(j => hT(j).cls === "k"); if (n.tau > 0 && kn !== void 0) return n.tg = kn; n.tT = Ot(1.2, 2.4); return n.tg = L.sort((a, b) => qn(hT(a), n) * (hT(a).cls === "k" ? .6 : 1) - qn(hT(b), n) * (hT(b).cls === "k" ? .6 : 1))[0]
    }
    // 역할: 궁수는 보스와 정예, 마법사는 몰려 있는 곳. 묶는 사슬은 누구나 먼저
    function ptBias(e) { if (e.bnd) return 9; if (!CU) return 0; if (T.cls === "r") return e.kind === "boss" ? 5 : e.el || e.k.big ? 4 : 0; if (T.cls === "m") return Math.min(4, Me.filter(m => m !== e && alive(m) && qn(m, e) < 3.2).length); return 0 }
    function ptWay() { let m = hT(0), b = CU === 1 ? 1 : -1, x = m.x - Math.sin(m.face) * 1.6 + Math.cos(m.face) * 1.5 * b, z = m.z - Math.cos(m.face) * 1.6 - Math.sin(m.face) * 1.5 * b; return Math.hypot(T.x - x, T.z - z) > 1.7 ? {x, z} : null }
    // 쓰러진 사람에게 가장 가까운, 스스로 움직이는 사람이 간다
    function ptHelp() { if (HR.rn >= XPRV) return null; let d = HR.filter(h => h.T.st === "dead").sort((a, b) => qn(a.T, T) - qn(b.T, T))[0]; if (!d || T.st === "dead" || T.st === "bound") return null; let me = qn(d.T, T); return HR.some((h, j) => h.T !== T && h.T.st !== "dead" && h.T.st !== "bound" && (j ? 1 : h.ad.auto) && qn(h.T, d.T) < me - .1) ? null : d.T }
    function ptDown() {
        T.hp = 0; T.st = "dead"; T.t = 0; T.y = 0; T.rv = 0; Xe.k.play("Death_A", {loop: !1, dur: 1.1}); ee("die"); let nm = CLS[T.cls].n, me = !CU; if (!ptUp().length) { let b = CU; hSw(0); da(1.4, ptFail); hSw(b); return }
        HR.rn >= XPRV ? oo(josa(nm, "이", "가") + " 쓰러졌습니다", "일으킬 기회를 다 썼습니다", 2600) : me ? oo("쓰러졌습니다", "동료가 곁에 3초 서 있으면 일어납니다", 2600) : oo(josa(nm, "이", "가") + " 쓰러졌습니다", "곁에 3초 서 있으면 일으킵니다", 2200)
    }
    function ptFail() { if (k.mode !== "play") return; advSetAuto(!1); advSave(); let z = k.zone, x = XPD.i; gDlg(`<h3>모두 쓰러졌습니다</h3><p>${STG[z].n} 원정 ${XPL[x]}. 권장 전투력은 한 사람마다 <b>${bigN(reqAt(XPF[z][x], z))}</b>입니다. 약한 동료부터 키우세요.</p><p class="none">${HR.length < 3 ? "셋이 같이 가면 훨씬 쉬워집니다. " : ""}얻은 경험치와 주운 물건은 그대로입니다.</p>${gB("re", "다시 도전")}${x ? gB("lo", XPL[x - 1] + "로 낮추기", 1) : ""}${gB("x", "돌아가기", 1)}`, {re: () => xpGo(z, x), lo: () => xpGo(z, x - 1), x: () => { goHome(1); advMenu("exp") }}) }

    /* ----- 화면: 왼쪽에 동료 얼굴과 생명력, 머리 위 이름 ----- */
    document.body.insertAdjacentHTML("beforeend", '<div id="pty" hidden></div>');
    function ptHud(mk) {
        let P = Dt("pty"); P.hidden = HR.length < 2; if (HR.length < 2) return;
        if (mk || P.children.length !== HR.length - 1) P.innerHTML = HR.slice(1).map(h => `<div><img src="${aURL("h_" + h.T.cls)}" alt=""><span><b></b><i><u></u></i></span></div>`).join("");
        HR.slice(1).forEach((h, j) => { let e = P.children[j], t = h.T, n = j + 1 === CU ? ne : h.ne, s = t.st === "dead" ? t.rv > 0 ? `일으키는 중 ${Math.ceil(3 - t.rv)}` : "쓰러짐" : t.st === "bound" ? "묶임" : `${CLS[t.cls].n} ${t.lv}`; e.className = t.st === "dead" ? "dw" : t.st === "bound" ? "bd" : ""; let b = e.querySelector("b"); if (b.textContent !== s) b.textContent = s; e.querySelector("u").style.width = po(t.hp / n.hp * 100, 0, 100) + "%" })
    }
    function ptDraw(lab) {
        for (let j = 0; j < HR.length; j++) { let t = hT(j), dead = t.st === "dead"; if (!j && !dead) continue; let e = yc(t.x, dead ? 1.3 : 2.75, t.z); if (!e) continue;
            if (dead) { lab(j ? CLS[t.cls].n + " 쓰러짐" : "쓰러짐", e[0], e[1] - 12, "#ff9a8a", '700 14px "Noto Sans KR",sans-serif'); Le.fillStyle = "rgba(10,4,3,.8)"; Le.fillRect(e[0] - 29, e[1] - 1, 58, 7); Le.fillStyle = "#ffd86a"; Le.fillRect(e[0] - 28, e[1], 56 * po((t.rv || 0) / 3, 0, 1), 5) }
            else lab(CLS[t.cls].n, e[0], e[1], "#a8e0ff", '700 13px "Noto Sans KR",sans-serif') }
    }

    /* ===== 원정: 무대마다 하나, 열 단계. 같은 높이 시련보다 훨씬 세서 동료도 키워야 한다 ===== */
    var XPDD = [16, 24, 32, 40, 50, 60, 70, 80, 90, 100], XPL = XPDD.map((_, i) => i + 1 + "단계"), XPM = XPL.length - 1, XPF = Object.fromEntries(ZK.map(z => [z, XPDD.map(D => Math.max(1, D - STG[z].off))])), XPN = {c: "얼어붙은 맹세", f: "재가 된 맹세", l: "찢어진 맹세", p: "썩어 가는 맹세"}, XPO = XPDD.map((_, i) => [3 + i * 2, 4 + i * 3]), XPRV = 3, XPD = {i: 0}, XPH = XPDD.map((_, i) => [3.6 + i * .3, 2.1 + i * .15]);      // XPH: 괴물 체력배, 피해배 (셋이 갈 때 기준)
    var xpR = (z, x) => (AD.ext.xp || {})[z + x], xpOpen = (z, x) => !x || !!xpR(z, x - 1);
    CHL.splice(2, 0, {id: "exp", n: "맹세의 원정", d: () => "다른 두 직업을 데리고 셋이 함께 싸웁니다", lv: 30, im: "hr_k", go: () => advMenu("exp")});
    HVW.push((v, bk) => {
        if (v !== "exp") return ""; let W = ptWho(), S = ptSel(), x = po(AD.ext.xpI | 0, 0, XPM), pw = c => c === T.cls ? ne.pw : altSt(c).pw;
        let who = RING.map(c => { let me = c === T.cls, ok = me || W.includes(c), on = me || S.includes(c); return `<button data-hb="xw:${c}" class="${on ? "on" : ""}${ok ? "" : " lk"}"${ok && !me ? "" : " disabled"}><img src="${aURL("h_" + c)}" alt=""><b>${CLS[c].n}${me ? " (나)" : ""}</b><small>${ok ? `레벨 ${clsLv(c)} · ${bigN(pw(c))}` : "레벨 10부터"}</small><em>${me ? "직접 움직임" : ok ? on ? "같이 감" : "쉬는 중" : ""}</em></button>` }).join("");
        let team = [T.cls, ...S], low = z => { let q = reqAt(XPF[z][x], z); return team.filter(c => pw(c) < q).length };
        return `<p class="mt"><b>맹세의 원정</b> · ${team.length}명</p><div class="xpw">${who}</div>${W.length ? "" : '<p class="mt">다른 직업을 레벨 10까지 키우면 데려갈 수 있습니다. 첫 화면에서 직업을 바꿔 키우세요. 혼자 갈 수도 있지만 매우 어렵습니다.</p>'}
        <div class="xpl" style="flex-wrap:wrap">${XPL.map((n, i) => `<button data-hb="xl:${i}" style="flex:1 0 17%" class="${i === x ? "on" : ""}">${n}</button>`).join("")}</div><div class="chl">${ZK.map(z => { let op = xpOpen(z, x), q = reqAt(XPF[z][x], z), l = low(z), R = xpR(z, x); return `<button class="mode${op ? "" : " lk"}" data-hb="xg:${z}"${op ? "" : " disabled"} style="background-image:url(${aURL("b_" + z)})"><b>${XPN[z]}</b><small>${op ? `한 사람마다 권장 <i class="${l ? "dn" : "up"}">${bigN(q)}</i>${l ? ` · ${l}명이 모자람` : ""} · 맹세의 파편 ${XPO[x][0]}개${R ? ` · 최고 ${mmss(R.t)}` : ` + 첫 승리 ${XPO[x][1]}개`}${xpMat(z, x).map(([m, n]) => ` · ${MATN[m][0]} ${n}`).join("")}` : XPL[x - 1] + "을 먼저 이기세요"}</small></button>` }).join("")}</div>${bk("chal")}`
    });
    HACT.xw = c => { let s = AD.ext.xpS = AD.ext.xpS || {}; s[c] = s[c] === 0 ? 1 : 0; advSave(); advMenu("exp") };
    HACT.xl = i => { AD.ext.xpI = +i; advMenu("exp") };
    HACT.xg = z => {
        let x = po(AD.ext.xpI | 0, 0, XPM), q = reqAt(XPF[z][x], z), S = ptSel(), P = [[T.cls, ne.pw], ...S.map(c => [c, altSt(c).pw])], bad = P.filter(p => p[1] < q * .8);
        if (P.length === 3 && !bad.length) return xpGo(z, x);
        gDlg(`<h3>${XPN[z]} · ${XPL[x]}</h3><p>셋이 함께, 한 사람마다 전투력 <b>${bigN(q)}</b>에 맞춘 싸움입니다.</p><ul>${P.map(([c, p]) => `<li>${CLS[c].n} <b class="${p < q * .8 ? "dn" : "up"}">${bigN(p)}</b></li>`).join("")}</ul>${P.length < 3 ? `<p class="dn">${P.length}명으로는 매우 어렵습니다.</p>` : ""}${gB("go", "그래도 떠나기")}${gB("x", "돌아가기", 1)}`, {go: () => xpGo(z, x)})
    };
    // 원정에서만 넉넉히 나오는 것: 위층 신화 재료와 펫 초월 재료
    var xpMat = (z, x) => [["ht" + z, x > 0 ? 1 + (x / 2 | 0) : 0], ["ingot", x > 1 ? x : 0], ["star", 1 + x]].filter(m => m[1]);
    function xpGo(z, x) { XPD = {i: x, z, th: [.75, .5, .25], sp: 14}; spGo("exp", z, XPF[z][x]) }
    SPX.exp = () => { for (let m of MAP.rooms) { m.goblin = 0; if (m.kind === "side") m.clear = 1, m.chest = 0, m.waves = [] } };
    SPH.exp = () => `${XPN[k.zone]} · ${XPL[XPD.i]}`;
    SPS.exp = () => { ptJoin(ptSel()); [k.hm, k.dm] = XPH[XPD.i]; HR.rn = 0; HR.mk = 0; oo(XPN[k.zone], HR.length > 1 ? "동료와 떨어지지 마세요" : "혼자서 떠나는 길입니다", 2800); io("함께 길을 따라가세요") };
    // 보스가 한 사람을 사슬로 묶는다. 다른 사람이 사슬을 부숴야 풀린다
    SPT.exp = i => {
        let B = k.boss; xpMark(i, B); if (!B || !B.on || B.st === "dead") { for (let h of HR) if (h.T.st === "bound") h.T.st = "idle"; return }
        for (let h of HR) if (h.T.st === "bound") { let t = h.T, n = h.bn; if (!n || !alive(n) || n.bnd !== h || (h.bT += i) > 14) { t.st = "idle"; t.inv = 1; h.bn = null; if (n && alive(n) && n.bnd === h) n.hp = 0, Em(n); Nt.blast(t.x, t.z, 4, [2.4, 1.9, .8], .6); ro(t.x, 2.8, t.z, "풀려났다!", "#fff0a0", 1.4); ee("level") } else { t.hp = Math.max(1, t.hp - (h === HR[CU] ? ne : h.ne).hp * .012 * i); if (Math.random() < i * 30) { let q = Math.random(); Nt.spark(t.x + (n.x - t.x) * q, 1.1, t.z + (n.z - t.z) * q, {sp: .3, g: 0, l: .3, s: .34, c: FXC[k.zone]}) } } }
        if (!XPD.th.length || B.hp > B.max * XPD.th[0] || B.st === "spawn") return; XPD.th.shift(); let U = ptUp().filter(h => h.T.st !== "bound"); if (U.length < 2) return;
        let h = um(U), t = h.T, w = Ot(0, 6.28), p = {x: t.x + Math.sin(w) * 5, z: t.z + Math.cos(w) * 5}; Qr(p, 1.5); let n = Qf("warrior", p.x, p.z); if (!n) return; Object.assign(n, {hp: B.max * .045, max: B.max * .045, dum: 1, bnd: h, hx: n.x, hz: n.z, nm: "맹세를 묶는 사슬", el: 1}); h.bn = n; h.bT = 0; t.st = "bound"; t.y = 0; h.k.play("Idle_Combat", {ts: .4}); ee("omen"); oo(h === HR[0] ? "사슬에 묶였습니다" : CLS[t.cls].n + "를 사슬이 묶었습니다", h === HR[0] ? "동료가 사슬을 부숴 줄 겁니다" : "사슬을 부수면 풀려납니다", 2600)
    };
    SPE.exp = i => {
        let z = k.zone, x = XPD.i, sec = Math.round(k.play), R = AD.ext.xp = AD.ext.xp || {}, o = R[z + x], first = !o, n = XPO[x][0] + (first ? XPO[x][1] : 0), G = {}; k.queue.length = 0;
        for (let j = 0; j < HR.length; j++) { let t = hT(j); if (t.st === "dead" || t.st === "bound") { hSw(j); T.st = "idle"; T.hp = Math.max(T.hp, ne.hp * .3); T.rv = 0; Xe.k.play(idleA(), {restart: !0}); hSw(0) } }
        for (let j = 0; j < HR.length; j++) { hSw(j); let c = T.cls, lv = dropLv(), L = [advDrop("boss", 1), advDrop("boss", 1)]; if (Math.random() < .5 + x * .12) L.push(advMake(lv, Math.random() < .5 ? 3 : 4)); hSw(0); G[c] = L; for (let it of L) j ? ptGive(c, it) : Jr(it, i.x, i.z) }
        AD.mat.oath = (AD.mat.oath || 0) + n; let xm2 = xpMat(z, x).map(([m, c]) => (mAdd(m, first ? c * 2 : c), `${MATN[m][0]} ${first ? c * 2 : c}개`)); if (x > 0 && Math.random() < .25 + x * .05) { let r = bpGive(z, XPDD[x]); r && xm2.push(r) } let gg = (first ? 3 : 1) * XPDD[x] * 260; k.gold += gg; AD.stone += 10 + x * 6 + (first ? 20 : 0); for (let j = 0; j < 5; j++) Zn.push(ga({gold: gold(60)}, i.x, i.z));
        R[z + x] = {t: o ? Math.min(o.t, sec) : sec, n: (o ? o.n | 0 : 0) + 1}; for (let f of XPE) f(z, x, first); advSave(); bagDirty = 1; uo(); ee("legend"); oo(josa(i.nm, "을", "를") + " 쓰러뜨렸습니다", "맹세의 파편 +" + n, 3000); io("전리품을 챙기세요"); da(2.6, () => { for (let q of Zn) q.mag = !0 });
        da(4.2, () => { if (k.mode !== "play") return; let nx = x < XPM; gDlg(`<h3>${XPN[z]} · ${XPL[x]} 승리</h3><p>${mmss(sec)}${o ? ` · 최고 ${mmss(R[z + x].t)}` : " · 첫 승리"}</p><p class="gt">맹세의 파편 ${n}개 · ${xm2.join(" · ")} · 금화 ${gg.toLocaleString()}</p>${Object.entries(G).map(([c, L]) => `<div class="xpg"><b>${CLS[c].n}</b>${L.map(it => `<span class="cell q${it.q}" style="--q:${advCol(it)}">${icItem(it)}</span>`).join("")}</div>`).join("")}<p class="none">동료 몫은 그 직업의 가방에 들어갔습니다.</p>${gB("re", "한 번 더")}${nx ? gB("nx", XPL[x + 1] + " 도전", 1) : ""}${gB("x", "나가기", 1)}`, {re: () => xpGo(z, x), nx: () => { AD.ext.xpI = x + 1; goHome(1); HACT.xg(z) }, x: () => { goHome(1); advMenu("exp") }}) })
    };
    var XPE = [() => btAdd("exp", 1)];
    MATN.oath = ["맹세의 파편", "맹세의 원정에서 나옵니다. 신화 장비를 만들 때 씁니다"]; MINF.oath = ["맹세의 파편", "맹세의 원정에서 이길 때마다 나옵니다. 어려울수록 많이 나옵니다.", "신화 장비를 만들 때 씁니다.", ["맹세의 원정", () => advMenu(T.lv < 30 ? "chal" : "exp")]];
    NOTE.push(["맹세의 원정", "내 다른 두 직업을 데리고 셋이 싸웁니다. 나는 하나만 움직이고 나머지는 스스로 싸웁니다. 동료의 힘은 그 직업의 진짜 레벨과 장비, 낀 스킬입니다. 전사는 적의 눈길을 끌고, 마법사는 무리를, 궁수는 보스를 맡습니다. 쓰러진 사람 곁에 3초 서 있으면 일으키는데, 한 번 떠날 때 세 번까지입니다. 붉은 원이 사람마다 생기면 서로 떨어지세요. 겹치면 함께 맞습니다. 보스가 사슬로 묶으면 다른 사람이 사슬을 부숴야 합니다."]);
    TUX.push((home, play, t, M) => {
        if (home && !t.exp && T.lv >= 30) return tuRun("exp", M([{w: "tar", t: "혼자서는 못 넘는 길도 있지. 네가 키운 다른 두 사람을 데려가라. '맹세의 원정'이 열렸다.", el: hbEl("c:exp")}], ["menu"]));
        if (play && k.sp === "exp" && !t.exp2 && HR.length > 1) return tuRun("exp2", M([{w: "tar", t: "왼쪽에 동료의 생명력이 보인다. 하나가 쓰러지면 곁에 3초 서서 일으켜라."}, {w: "tar", t: "보스가 사슬로 묶거든 그 사슬부터 부숴라. 묶인 사람은 스스로 못 푼다."}], ["play"]))
    });
