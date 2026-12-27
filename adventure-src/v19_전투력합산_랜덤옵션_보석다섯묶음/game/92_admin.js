    /* ===== 관리자(아빠) 모드: 화면 위쪽 가운데를 이어서 열 번 누르면 열린다. 초기 비밀번호는 모든 기기에서 같고, 코드에는 지문만 있음 ===== */
    var admEl = null, admPrev = "", admTap = [0, 0], ADK = "adv1_admin2", ADC = {s: "7c53c7e36f3f2c95", h: "b8fa111473cf101489b7f0b82a9b11df7f64778c71bd10567e5dfe49eb13f92a"};      // ADC: 초기 관리자 비밀번호의 지문 (비밀번호 자체는 코드에 없음)
    var admHash = async (p, salt, it = 150000) => { let u = new TextEncoder(), key = await crypto.subtle.importKey("raw", u.encode(p), "PBKDF2", !1, ["deriveBits"]), b = await crypto.subtle.deriveBits({name: "PBKDF2", hash: "SHA-256", salt: u.encode(salt), iterations: it}, key, 256); return Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, "0")).join("") };
    var admGet = () => { try { let a = JSON.parse(advLS.get(ADK)); return a && a.s && a.h ? a : null } catch { return null } };
    addEventListener("pointerdown", e => {
        if (admEl || !AD.name || !["play", "menu"].includes(k.mode) || k.mode === "menu" && !["home", "chal"].includes(AD.view)) return;
        if (Math.abs(e.clientX - innerWidth / 2) > Math.max(48, innerWidth * .11) || e.clientY > Math.max(76, innerHeight * .2)) { admTap[0] = 0; return }
        let t = performance.now(); admTap[0] = t - admTap[1] < 1500 ? admTap[0] + 1 : 1; admTap[1] = t; if (admTap[0] >= 10) { admTap[0] = 0; setTimeout(admOpen, 60) }
    }, !0);
    function admOpen() { if (admEl) return; es(); admPrev = k.mode; k.mode = "adm"; ae.x = ae.y = 0; ae.atk = !1; admEl = document.createElement("div"); admEl.id = "adm"; document.body.appendChild(admEl); admEl.addEventListener("click", admClick); ee("legend"); admGate() }
    function admClose() { if (!admEl) return; admEl.remove(); admEl = null; k.mode = admPrev; ne = advStat(T.eq); uo(); advSave(); if (admPrev === "menu") advMenu("chal") }
    function admGate(change) {
        admEl.innerHTML = `<form class="ap"><h2>관리자 모드입니다</h2><p>${change ? "새 비밀번호를 정하세요. 4자리 이상이고, 이 기기에서만 바뀝니다." : "관리자 비밀번호를 넣으세요"}</p><input id="aP" type="password" autocomplete="off" maxlength="20" placeholder="${change ? "새 비밀번호" : "비밀번호"}" aria-label="관리자 비밀번호">${change ? '<input id="aP2" type="password" autocomplete="off" maxlength="20" placeholder="한 번 더" aria-label="관리자 비밀번호 한 번 더">' : ""}<p class="er" id="aE" role="alert"></p><div class="r2"><button class="btn">${change ? "바꾸기" : "들어가기"}</button><button type="button" class="btn q" data-x="close">닫기</button></div></form>`;
        Dt("aP").focus(); let busy = 0; admEl.querySelector("form").onsubmit = async e => {
            e.preventDefault(); if (busy) return; let p = Dt("aP").value.trim(), er = t => { if (admEl && Dt("aE")) Dt("aE").textContent = t };
            if (change) { if (p.length < 4) return er("4자리 이상으로 넣어 주세요"); if (p === "1024") return er("게임 비밀번호와 다르게 정해 주세요"); if (p !== Dt("aP2").value.trim()) return er("두 번 넣은 비밀번호가 다릅니다"); let s = advId() + Math.random().toString(36).slice(2), h = await admHash(p, s); if (!advLS.set(ADK, JSON.stringify({s, h}))) return er("이 기기에 저장하지 못했습니다"); return admEl && admMain() }
            busy = 1; er("확인하는 중"); let a = admGet(), ok = a && await admHash(p, a.s) === a.h || await admHash(p, ADC.s, 600000) === ADC.h; busy = 0; if (!admEl) return; if (ok) admMain(); else er("비밀번호가 다릅니다"), Dt("aP").value = ""
        }
    }
    /* 받은 장비 넣기: 어떤 경우에도 사라지지 않게 가방 → 가방 늘리기 → 보관함 → 우편함(맡긴 장비) 순서로. 자동 정리에 안 걸리게 잠가 둔다 */
    var admRoom = () => Math.max(0, 400 - T.bag.length) + Math.max(0, 100 - AD.stash.length) + Math.max(0, 200 - (AD.mail.h || []).length);
    function admStow(L, keep) {
        let c = [0, 0, 0, 0]; for (let i of L) {
            keep || (i.lk = 1); i.nw = 1; gotAdd(i); let st = () => AD.stash.length < 100 && (AD.stash.push(i), c[1]++, 1);
            if (!myW(i) && st()) continue; while (T.bag.length >= bagMax() && (AD.bagX || 0) < 10) AD.bagX = (AD.bagX || 0) + 1, c[3]++;
            if (T.bag.length < bagMax()) T.bag.push(i), c[0]++; else if (!st()) AD.mail.h = [...(AD.mail.h || []), packIt(i)], c[2]++
        }
        return [c[0] && `가방 ${c[0]}`, c[1] && `보관함 ${c[1]}`, c[2] && `우편함 ${c[2]}`].filter(Boolean).join(", ") + "개" + (c[3] ? `. 가방을 ${bagMax()}칸으로 늘렸습니다` : "")
    }
    function admGive(P, lv) {      // P: 만들 것들 [등급, 부위, 옵션]. 자리가 모자라면 하나도 만들지 않는다
        if (P.length > admRoom()) return `자리가 모자랍니다. ${P.length}개가 필요한데 가방, 보관함, 우편함을 다 합쳐 ${admRoom()}칸 남았습니다. 먼저 정리해 주세요`;
        let L = P.map(([q, s, o]) => q === 5 ? mythMake(s, {wt: o.wt}) : advMake(lv, q, s, {...o, an: 1})); for (let i of L) if (i.q === 5) AD.ext.my = {...AD.ext.my, [myKey(i.s)]: 1};
        let w = admStow(L); admShow(L); return `${L.length}개를 넣었습니다 (${w})`
    }
    var admShow = L => Dt("aR").innerHTML = L.slice(0, 80).map(i => `<div style="--q:${advCol(i)}"><span class="cell q${i.q}" style="--q:${advCol(i)}">${icItem(i)}</span><span><b>${i.n}</b><small>${i.o.map(o => stTxt(o.k, o.v)).join(", ") || "옵션 없음"}</small></span></div>`).join("");
    var admSet = i => SETSLOTS.map(s => [4, s, {set: i}]), admEp = id => [3, EP[id].s, {ep: id, ...(EP[id].c ? {wt: EP[id].c} : {})}], admMats = () => Object.keys(MATN).filter(m => m !== "bagx");
    function admLv(n) {
        T.lv = n; T.xp = 0; let L = AD.sl[T.cls], off = [], S = SK[T.cls]; for (let j = 0; j < L.length; j++) if (S[L[j]] && S[L[j]].lv > n) L[j] = -1;
        for (let i of skO(T.cls)) if (S[i].lv <= n && !L.includes(i)) { let e = L.indexOf(-1); if (e < 0) break; L[e] = i }
        for (let s of SLOTS) { let x = T.eq[s]; if (x && !usable(x)) T.eq[s] = null, off.push(x) } mythGrow(); setEq(() => { }); if (off.length) admStow(off, 1); ne = advStat(T.eq); T.hp = ne.hp; skBtns();
        return `레벨 ${n}이 됐습니다. 전투력 ${ne.pw.toLocaleString()}${off.length ? `. 레벨이 안 맞는 장비 ${off.length}개는 벗겨 가방에 넣었습니다` : ""}`
    }
    /* ----- 관리자 화면 (12-26 새로 짬): 위 칸 고르기 → 아래 묶음 하나만 보임. 무엇이든 만들고, 내 캐릭터를 끝까지 키우고, 제한 없는 선물을 만든다 ----- */
    var admTab = "me", admBox = [], admGift = null;
    var admGemOf = s => ({w: "r", c: "s", a: "e", g: "r", j: "d"})[GEMG(s)];
    // 장비 하나 만들기. o: {q:"0"~"5"|"3a"|"4a", s, wt, lv, e, gl(보석 단계), gt(보석 종류), ep, set, tr, m2, cv(신화 새김 e<id>|s<i>)}
    function admMk(o) {
        let q = +o.q[0], an = o.q[1] === "a" ? 1 : 0, s = o.s, it;
        if (q === 3 && o.ep && EP[o.ep]) s = EP[o.ep].s;
        if (q === 4 && (!s || !SETSLOTS.includes(s))) s = um(SETSLOTS);
        if (!s) s = um(SLOTS);
        let wt = o.ep && EP[o.ep] && EP[o.ep].c || o.wt || T.cls;
        if (q === 5) { let c = o.cv || ""; it = mythMake(s, {wt, tr: o.tr | 0, m2: o.m2 || void 0, ep: c[0] === "e" ? c.slice(1) : void 0, cs: c[0] === "s" ? +c.slice(1) : void 0}, o.lv) }
        else it = advMake(o.lv, q, s, {wt, an, z: um(ZK), ...(q === 3 && o.ep && EP[o.ep] ? {ep: o.ep} : {}), ...(q === 4 ? {set: o.set === "" || o.set === void 0 ? um(SETS.map((_, i) => i)) : +o.set} : {})});
        it.e = po(o.e | 0, 0, ENMAX); advCalc(it);
        if (o.gl > 0) it.g = Array.from({length: it.sk}, () => ({t: o.gt || admGemOf(it.s), l: po(o.gl, 1, GEMMAX)}));
        advCalc(it); return it
    }
    // 내 캐릭터 끝까지: 레벨 100, 스킬 10단계, 날개, 무대, 가방, 입은 장비 강화·초월·보석 최고
    function admMax() {
        let m = admLv(100); AD.ext.skl = AD.ext.skl || {}; for (let s of SK[T.cls]) AD.ext.skl[s.id] = 10; AD.ext.wg = 5;
        for (let z of ZK) AD.mx[z] = Math.max(AD.mx[z] || 1, LASTF); AD.max = Math.max(AD.max || 1, AD.mx[k.zone]); AD.bagX = 10;
        for (let s of SLOTS) { let x = T.eq[s]; if (!x) continue; if (x.q === 5) x = T.eq[s] = mythMake(s, {...x, tr: 5, e: ENMAX}); x.e = ENMAX; advCalc(x); x.g = Array.from({length: x.sk}, (_, j) => x.g[j] && x.g[j].l >= GEMMAX ? x.g[j] : {t: admGemOf(s), l: GEMMAX}); advCalc(x) }
        PET.forEach((p, i) => { AD.pets.some(y => y.sp === i && y.q === PQ.length - 1 && petL(y) >= PETMAX) || petNew({sp: i, q: PQ.length - 1, l: PETMAX, x: 5}) });
        setEq(() => { }); ne = advStat(T.eq); T.hp = ne.hp; skBtns(); advDress(Xe.k, T.eq); growRe && growRe();
        return m + ". 스킬 모두 10단계, 날개 최고, 네 무대 끝 층, 가방 최대, 입은 장비 강화 +" + ENMAX + "·보석 " + GEMMAX + "단계, 신화 초월 5, 펫 최고까지 했습니다. 전투력 " + ne.pw.toLocaleString()
    }
    function admMain() {
        let op = (L, d) => L.map(([v, t]) => `<option value="${v}"${String(v) === String(d) ? " selected" : ""}>${t}</option>`).join(""), num = (id, v, mx, lb, mn = 1) => `<label>${lb}<input id="${id}" type="number" inputmode="numeric" min="${mn}" max="${mx}" value="${v}"></label>`, sel = (id, L, lb, d) => `<label>${lb}<select id="${id}">${op(L, d)}</select></label>`, B = (x, t, q) => `<button class="btn${q ? " q" : ""}" data-x="${x}">${t}</button>`, sec = (t, h) => `<section><h4>${t}</h4>${h}</section>`, ar = h => `<div class="ar">${h}</div>`;
        let tabs = [["me", "내 캐릭터"], ["mk", "장비 만들기"], ["res", "재화·재료·보석·펫"], ["gift", "선물 만들기"], ["etc", "그 밖에"]], P = "";
        if (admTab === "me") P = sec("한 번에 끝까지", `<p class="none">레벨 100, 스킬 모두 10단계, 날개 최고, 모든 무대 끝 층, 가방 최대, 지금 입은 장비를 강화 +${ENMAX}·보석 ${GEMMAX}단계·신화 초월 5로, 펫은 종류마다 최고로 만듭니다.</p>${ar(B("max", "끝까지 키우기"))}`)
            + sec("레벨", ar(num("aZ", T.lv, 100, "레벨 (1~100)") + B("lv", "이 레벨로") + B("lvM", "최고 레벨로")))
            + sec("하나씩", ar(B("skM", "스킬 모두 10단계") + B("wgM", "날개 최고") + B("eqE", `입은 장비 강화 +${ENMAX}`) + B("eqG", `입은 장비 보석 ${GEMMAX}단계로`) + B("eqT", "입은 신화 초월 5") + B("zones", "모든 무대 끝 층까지") + B("bagm", "가방 최대") + B("buf", "버프 모두 2시간") + B("pot", "물약 가득")));
        if (admTab === "mk") {
            let q = admMk.last || {q: "5", s: "", wt: T.cls, lv: 100, e: ENMAX, gl: GEMMAX, gt: "", ep: "", set: "", tr: 5, m2: "", cv: "", n: 1};
            P = sec("무엇이든 만들기", `<p class="none">등급, 부위, 효과, 세트, 레벨, 강화, 보석, 신화의 초월·두 번째 고유·새김까지 고릅니다. 정하지 않은 것은 랜덤입니다.</p>`
                + ar(sel("kQ", [["5", "신화"], ["4a", "고대 세트"], ["4", "세트"], ["3a", "고대 에픽"], ["3", "에픽"], ["2", "유니크"], ["1", "매직"], ["0", "노멀"]], "등급", q.q) + sel("kS", [["", "아무 부위나"], ...SLOTS.map(s => [s, zf[s]])], "부위", q.s) + sel("kW", Object.keys(CLS).map(c => [c, CLS[c].n]), "무기 직업", q.wt))
                + ar(num("kL", q.lv, 100, "장비 레벨") + num("kE", q.e, ENMAX, "강화", 0) + num("kGl", q.gl, GEMMAX, "보석 단계 (0은 비움)", 0) + sel("kGt", [["", "부위에 맞게"], ...Object.keys(GEM).map(g => [g, GEM[g].n])], "보석 종류", q.gt) + num("kN", q.n, 100, "개수"))
                + ar(sel("kEp", [["", "에픽 효과: 아무거나"], ...SLOTS.flatMap(s => Object.entries(EP).filter(x => x[1].s === s).map(([id, e]) => [id, `${zf[s]}: ${e.n}${e.c ? ` (${CLS[e.c].n})` : ""}`]))], "에픽이면", q.ep) + sel("kSet", [["", "세트: 아무거나"], ...SETS.map((s, i) => [i, `${s.n} (${CLS[s.cl].n})`])], "세트면", q.set))
                + ar(num("kTr", q.tr, 5, "신화 초월", 0) + sel("kM2", [["", "두 번째 고유: 랜덤"], ...SLOTS.map(s => [s, `${zf[s]}: ${MY[s === "w" ? "w" + T.cls : s].n}`])], "신화면", q.m2) + sel("kCv", [["", "새김 없음"], ...Object.entries(EP).map(([id, e]) => ["e" + id, `에픽 새김 · ${zf[e.s]}: ${e.n}`]), ...SETS.map((s, i) => ["s" + i, `세트 새김 · ${s.n}`])], "신화 새김", q.cv))
                + ar(B("mkMe", "내 가방에 넣기") + B("mkBox", "선물 꾸러미에 담기", 1)) + `<div id="aR"></div>`)
                + sec("빠른 묶음", ar(num("aE2", 100, 100, "장비 레벨") + B("gMy", `신화 한 벌 (${SLOTS.length}개)`) + B("gSc", `${CLS[T.cls].n} 세트 모두`) + B("gSa", `모든 세트 (${SETS.length * 6}개)`) + B("gEc", `${CLS[T.cls].n} 에픽 모두`) + B("gEa", `모든 에픽 (${Object.keys(EP).length}개)`)));
        }
        if (admTab === "res") P = sec("금화 · 강화석", ar(num("aG", 1e8, 1e12, "금화") + B("gold", "금화 넣기") + num("aS", 1e5, 1e9, "강화석") + B("stone", "강화석 넣기")))
            + sec("재료", ar(sel("aM1", admMats().map(m => [m, MATN[m][0]]), "종류") + num("aM2", 1000, 1e7, "개수") + B("mat", "이 재료 넣기") + B("matA", "모든 재료 넣기")))
            + sec("보석", ar(sel("aT", [["", "아무거나"], ...Object.keys(GEM).map(g => [g, GEM[g].n])], "종류") + num("aV", GEMMAX, GEMMAX, `단계 (1~${GEMMAX})`) + num("aC", 10, 99999, "개수") + B("gem", "보석 넣기") + B("gemA", "종류마다 이만큼")))
            + sec("펫", ar(sel("aO", PET.map((p, i) => [i, p.n]), "종류") + sel("aD", PQ.map((p, i) => [i, p]), "등급", PQ.length - 1) + num("aP3", PETMAX, PETMAX, "펫 레벨") + B("pet", "펫 주기") + B("petA", "종류마다 하나씩")))
            + sec("한 번에", ar(B("all", "금화·강화석·재료·최고 보석·펫 모두 가득")));
        if (admTab === "gift") {
            let G = admGift || (admGift = {t: "", g: 0, s: 0, mt: 0, gl: GEMMAX, gc: 0, pe: 0});
            P = sec("제한 없는 선물", `<p class="none">내 것을 빼지 않고 새로 만들어 보냅니다. 장비는 '장비 만들기'에서 '선물 꾸러미에 담기'로 넣으세요. 지금 꾸러미: 장비 ${admBox.length}개${admBox.length ? ` <button class="ln" data-x="boxC">비우기</button>` : ""}</p>`
                + `<div class="ar"><label>받는 사람<input id="fT" maxlength="8" value="${advEsc(G.t)}" placeholder="이름"></label>${advNames().filter(n => n !== AD.name).map(n => `<button class="btn q" data-x="fTo" data-n="${advEsc(n)}">${advEsc(n)}</button>`).join("")}</div>`
                + ar(num("fG", G.g, 1e12, "금화", 0) + num("fS", G.s, 1e9, "강화석", 0) + num("fM", G.mt, 1e7, "재료마다", 0))
                + ar(num("fGl", G.gl, GEMMAX, "보석 단계") + num("fGc", G.gc, 99999, "보석 종류마다 개수", 0) + `<label>최고 펫 모두<select id="fPe">${op([[0, "안 보냄"], [1, "종류마다 하나씩"]], G.pe)}</select></label>`)
                + ar(B("fGo", "선물 코드 만들기")) + `<div id="fOut"></div>`);
        }
        if (admTab === "etc") P = sec("이야기 시험", ar(B("sy0", "1막 시작") + B("sy1", "2막 시작") + B("sy2", "3막 시작") + B("sy3", "4막 시작") + B("sy4", "5막 시작") + B("syd", "5막 끝낸 상태로") + B("syr", "이야기 지우기", 1))) + `<button class="ln" data-x="pw">관리자 비밀번호 바꾸기</button>`;
        admEl.innerHTML = `<div class="ap w"><div class="ah"><h2>관리자 모드</h2><button class="btn q" data-x="close">닫기</button></div><p id="aM" role="status">${advEsc(AD.name)} · ${CLS[T.cls].n} 레벨 ${T.lv} · 전투력 ${(ne.pw || 0).toLocaleString()}</p><div class="ar">${tabs.map(([t, n]) => `<button class="btn${admTab === t ? "" : " q"}" data-x="tab" data-t="${t}">${n}</button>`).join("")}</div>${P}</div>`
    }
    function admKeep() {      // 장비 만들기 칸 값 기억
        if (!Dt("kQ")) return; let g = id => Dt(id).value; admMk.last = {q: g("kQ"), s: g("kS"), wt: g("kW"), lv: po(+g("kL") || 1, 1, 100), e: po(+g("kE") || 0, 0, ENMAX), gl: po(+g("kGl") || 0, 0, GEMMAX), gt: g("kGt"), ep: g("kEp"), set: g("kSet"), tr: po(+g("kTr") || 0, 0, 5), m2: g("kM2"), cv: g("kCv"), n: po(+g("kN") || 1, 1, 100)}; return admMk.last
    }
    function admGiftKeep() { if (!Dt("fT")) return; admGift = {t: advEsc(Dt("fT").value).trim().slice(0, 8), g: Math.floor(advNum(Dt("fG").value, 0, 1e12, 0)), s: Math.floor(advNum(Dt("fS").value, 0, 1e9, 0)), mt: Math.floor(advNum(Dt("fM").value, 0, 1e7, 0)), gl: po(+Dt("fGl").value || 1, 1, GEMMAX), gc: Math.floor(advNum(Dt("fGc").value, 0, 99999, 0)), pe: +Dt("fPe").value} }
    function admClick(e) {
        let b = e.target.closest("[data-x]"); if (!b) return; let x = b.dataset.x, v = (id, a, z) => Math.floor(po(+Dt(id).value || a, a, z)), say = t => { Dt("aM").textContent = t; ee("item") }; if (x === "close") return admClose(); if (x === "pw") return admGate(1);
        if (x === "tab") { admKeep(); admGiftKeep(); admTab = b.dataset.t; return admMain() }
        if (/^sy/.test(x)) { let S = ST(); if (x === "syr") { SC.s = STD(); SC.e = {endings: [], best: {ice: 0, fire: 0, storm: 0, plague: 0}}; stSave(); return say("이 직업의 이야기를 지웠습니다") } S.on = 1; if (x === "syd") { S.act.ice = SC.e.best.ice = 5; S.relics.ice = !0; S.flags.letter = !0; stSave(); return say("5막까지 끝낸 상태로 바꿨습니다") } let a = +x[2]; S.act.ice = Math.max(S.act.ice, a); if (a) S.flags.letter = !0; stSave(); admClose(); if (k.mode === "play") goHome(1); stOn = 1; return stAct("c", a) }
        // 내 캐릭터
        if (x === "max") say(admMax());
        if (x === "lv") say(admLv(v("aZ", 1, 100))); if (x === "lvM") Dt("aZ").value = 100, say(admLv(100));
        if (x === "skM") { AD.ext.skl = AD.ext.skl || {}; for (let s of SK[T.cls]) AD.ext.skl[s.id] = 10; skBtns(); say("스킬을 모두 10단계로 올렸습니다") }
        if (x === "wgM") { AD.ext.wg = 5; advDress(Xe.k, T.eq); growRe && growRe(); say("날개를 최고 단계로 바꿨습니다") }
        if (x === "eqE" || x === "eqG" || x === "eqT") { let n = 0; for (let s of SLOTS) { let i = T.eq[s]; if (!i) continue; if (x === "eqT" && i.q === 5) T.eq[s] = mythMake(s, {...i, tr: 5}), n++; if (x === "eqE") i.e = ENMAX, n++; if (x === "eqG") { advCalc(i); i.g = Array.from({length: i.sk}, () => ({t: admGemOf(s), l: GEMMAX})); n++ } advCalc(T.eq[s]) } setEq(() => { }); ne = advStat(T.eq); say(`입은 장비 ${n}개를 바꿨습니다. 전투력 ${ne.pw.toLocaleString()}`) }
        if (x === "zones") { for (let z of ZK) AD.mx[z] = Math.max(AD.mx[z] || 1, LASTF); AD.max = Math.max(AD.max || 1, AD.mx[k.zone]); say(`네 무대를 모두 ${LASTF}층까지 열었습니다`) }
        if (x === "bagm") AD.bagX = 10, say(`가방이 ${bagMax()}칸이 됐습니다`); if (x === "buf") { for (let b in BUF) BUF[b] = 7200; say("버프를 모두 2시간 켰습니다") } if (x === "pot") T.pot = 9, say("물약을 아홉 개로 채웠습니다");
        // 장비 만들기
        if (x === "mkMe" || x === "mkBox") {
            let o = admKeep(), n = x === "mkMe" ? Math.min(o.n, admRoom()) : o.n; if (n <= 0) return say("가방과 보관함, 우편함이 모두 찼습니다. 먼저 비워 주세요");
            let L = Array.from({length: n}, () => admMk(o)); for (let i of L) if (i.q === 5) AD.ext.my = {...AD.ext.my, [myKey(i.s)]: 1};
            admShow(L); if (x === "mkBox") { admBox.push(...L); return say(`선물 꾸러미에 ${L.length}개를 담았습니다 (모두 ${admBox.length}개). '선물 만들기'에서 보내세요`) } say(`${L.length}개를 넣었습니다 (${admStow(L)})`)
        }
        if (x === "gMy") say(admGive(SLOTS.map(s => [5, s, {wt: T.cls}]), 100));
        if (x === "gSc" || x === "gSa") say(admGive(SETS.flatMap((s, i) => x === "gSa" || s.cl === T.cls ? admSet(i) : []), v("aE2", 1, 100)));
        if (x === "gEc" || x === "gEa") say(admGive(Object.keys(EP).filter(id => x === "gEa" || !EP[id].c || EP[id].c === T.cls).map(admEp), v("aE2", 1, 100)));
        // 재화·재료·보석·펫
        if (x === "gold") { let n = v("aG", 1, 1e12); k.gold = Math.min(1e13, k.gold + n); say(`금화 ${n.toLocaleString()}을 넣었습니다. 지금 ${k.gold.toLocaleString()}`) }
        if (x === "stone") { let n = v("aS", 1, 1e9); AD.stone = Math.min(1e10, AD.stone + n); say(`강화석 ${n.toLocaleString()}개를 넣었습니다. 지금 ${AD.stone.toLocaleString()}개`) }
        if (x === "mat") { let m = Dt("aM1").value, n = v("aM2", 1, 1e7); AD.mat[m] = Math.min(1e8, (AD.mat[m] || 0) + n); say(`${MATN[m][0]} ${n.toLocaleString()}개를 넣었습니다. 지금 ${AD.mat[m].toLocaleString()}개`) }
        if (x === "matA") { let n = v("aM2", 1, 1e7); for (let m of admMats()) AD.mat[m] = Math.min(1e8, (AD.mat[m] || 0) + n); say(`재료 ${admMats().length}가지를 ${n.toLocaleString()}개씩 넣었습니다`) }
        if (x === "gem") { let n = v("aC", 1, 99999), l = v("aV", 1, GEMMAX), g = Dt("aT").value; for (let i = 0; i < n; i++) { let q = (g || um(Object.keys(GEM))) + l; AD.gem[q] = (AD.gem[q] || 0) + 1 } say(`${g ? GEM[g].n : "보석"} ${l}단계 ${n}개를 넣었습니다`) }
        if (x === "gemA") { let n = v("aC", 1, 99999), l = v("aV", 1, GEMMAX); for (let g in GEM) AD.gem[g + l] = (AD.gem[g + l] || 0) + n; say(`보석 다섯 가지 ${l}단계를 ${n}개씩 넣었습니다`) }
        if (x === "pet") { let P = {sp: +Dt("aO").value, q: +Dt("aD").value, l: v("aP3", 1, PETMAX)}, m = petNew(P); if (!m) AD.pet = AD.pets.length - 1, petMesh(); say(m || petN(P) + "을 데리고 다닙니다") }
        if (x === "petA") { let q = +Dt("aD").value, l = v("aP3", 1, PETMAX), m = ""; PET.forEach((p, i) => m = petNew({sp: i, q, l}) || m); say(m || `펫 ${PET.length}마리를 넣었습니다`) }
        if (x === "all") { k.gold = Math.min(1e13, k.gold + 1e10); AD.stone = Math.min(1e10, AD.stone + 1e7); for (let m of admMats()) AD.mat[m] = Math.min(1e8, (AD.mat[m] || 0) + 1e6); for (let g in GEM) AD.gem[g + GEMMAX] = (AD.gem[g + GEMMAX] || 0) + 999; PET.forEach((p, i) => { AD.pets.some(y => y.sp === i && y.q === PQ.length - 1 && petL(y) >= PETMAX) || petNew({sp: i, q: PQ.length - 1, l: PETMAX, x: 5}) }); AD.bagX = 10; say(`금화 100억, 강화석 1천만, 재료 100만씩, ${GEMMAX}단계 보석 999개씩, 최고 펫을 넣었습니다`) }
        // 선물 만들기 (제한 없음, 내 것을 빼지 않음)
        if (x === "fTo") { admGiftKeep(); admGift.t = b.dataset.n; return admMain() }
        if (x === "boxC") { admGiftKeep(); admBox = []; return admMain() }
        if (x === "fGo") {
            admGiftKeep(); let G = admGift; if (!G.t) return say("받는 사람 이름을 넣어 주세요");
            let gm = {}; if (G.gc) for (let g in GEM) gm[g + G.gl] = G.gc; let mt = {}; if (G.mt) for (let m of admMats()) mt[m] = G.mt;
            let p = {id: advId(), f: AD.name, t: G.t, g: G.g, s: G.s, i: admBox.slice(0, MAILMAX), pe: G.pe ? PET.map((_, i) => ({sp: i, q: PQ.length - 1})) : [], eg: [], gm, mt};
            if (!mAny(p)) return say("보낼 것을 하나 이상 정해 주세요");
            let c = mEnc(p); if (!mDec(c)) return say("선물 코드를 만들지 못했습니다. 장비를 줄여 다시 해 주세요");
            let rec = {t: p.t, d: mList(p), c, x: mText(p, c)}; AD.mail.s.unshift(rec); AD.mail.s.length = Math.min(20, AD.mail.s.length); admBox = admBox.slice(MAILMAX);
            Dt("fOut").innerHTML = `<p class="mt">${rec.d}</p><textarea readonly style="width:100%;height:7em">${advEsc(rec.x)}</textarea><div class="ar">${navigator.share ? '<button class="btn" data-x="fSh">카톡으로 보내기</button>' : ""}<button class="btn q" data-x="fCp">글 복사</button></div>`; admGift.rec = rec; say(`${p.t}에게 보낼 선물을 만들었습니다. 우편함 '보낸 선물'에도 남았습니다`); advSave(); return
        }
        if (x === "fCp" && admGift && admGift.rec) { mCopy(admGift.rec.x).then(ok => say(ok ? "복사했습니다. 카톡에 붙여 넣으세요" : "글을 길게 눌러 복사하세요")); return }
        if (x === "fSh" && admGift && admGift.rec) { navigator.share({text: admGift.rec.x}).catch(() => { }); return }
        bagDirty = 1; uo(); advSave()
    }

