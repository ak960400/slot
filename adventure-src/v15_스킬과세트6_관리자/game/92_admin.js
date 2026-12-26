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
    function admMain() {
        let op = (L, d) => L.map(([v, t]) => `<option value="${v}"${String(v) === String(d) ? " selected" : ""}>${t}</option>`).join(""), num = (id, v, mx, lb) => `<label>${lb}<input id="${id}" type="number" inputmode="numeric" min="1" max="${mx}" value="${v}"></label>`, sel = (id, L, lb, d) => `<label>${lb}<select id="${id}">${op(L, d)}</select></label>`;
        admEl.innerHTML = `<div class="ap w"><div class="ah"><h2>관리자 모드</h2><button class="btn q" data-x="close">닫기</button></div><p id="aM" role="status">${advEsc(AD.name)} · ${CLS[T.cls].n}에게 넣습니다</p>
        <section><h4>금화 · 강화석</h4><div class="ar">${num("aG", 100000, 1e9, "금화")}<button class="btn" data-x="gold">금화 넣기</button>${num("aS", 500, 1e6, "강화석")}<button class="btn" data-x="stone">강화석 넣기</button></div></section>
        <section><h4>레벨 정하기</h4><div class="ar">${num("aZ", T.lv, 100, "레벨 (1~100)")}<button class="btn" data-x="lv">이 레벨로</button><button class="btn" data-x="lvM">최고 레벨로</button></div></section>
        <section><h4>고대 장비 받기</h4><p class="none">가방이 차면 가방을 늘리고, 그래도 모자라면 보관함과 우편함에 넣습니다. 자동 정리에 안 걸리게 잠가서 드립니다.</p><div class="ar">${num("aE2", T.lv, 100, "장비 레벨")}</div><div class="ar">${sel("aS1", [...SETS.map((s, i) => [i, `${s.n} (${CLS[s.cl].n})`])], "세트", SETS.findIndex(s => s.cl === T.cls))}<button class="btn" data-x="gS1">이 세트 한 벌</button><button class="btn" data-x="gSc">${CLS[T.cls].n} 세트 모두</button><button class="btn" data-x="gSa">모든 세트 (${SETS.length * 6}개)</button></div><div class="ar">${sel("aE1", SLOTS.flatMap(s => Object.entries(EP).filter(x => x[1].s === s).map(([id, e]) => [id, `${zf[s]}: ${e.n}${e.c ? ` (${CLS[e.c].n})` : ""}`])), "에픽")}<button class="btn" data-x="gE1">이 에픽</button><button class="btn" data-x="gEc">${CLS[T.cls].n} 에픽 모두</button><button class="btn" data-x="gEa">모든 에픽 (${Object.keys(EP).length}개)</button></div><div class="ar"><button class="btn" data-x="gMy">신화 한 벌 (${SLOTS.length}개)</button></div></section>
        <section><h4>재료</h4><div class="ar">${sel("aM1", admMats().map(m => [m, MATN[m][0]]), "종류")}${num("aM2", 100, 1e6, "개수")}<button class="btn" data-x="mat">이 재료 넣기</button><button class="btn" data-x="matA">모든 재료 넣기</button></div></section>
        <section><h4>그 밖에</h4><div class="ar"><button class="btn" data-x="all">금화·강화석·재료·보석·펫 모두 가득</button><button class="btn" data-x="zones">모든 무대 끝 층까지 열기</button><button class="btn" data-x="bagm">가방 최대로</button><button class="btn" data-x="buf">버프 모두 2시간</button><button class="btn" data-x="pot">물약 가득</button></div></section>
        <section><h4>장비 하나씩 (옵션과 수치는 랜덤)</h4><div class="ar">${sel("aQ", [["3", "에픽"], ["3a", "고대 에픽"], ["4", "세트 (아무거나)"], ["4a", "고대 세트 (아무거나)"], ...SETS.map((s, i) => ["4" + i, "세트: " + s.n]), ...SETS.map((s, i) => ["4a" + i, "고대 세트: " + s.n]), ["2", "유니크"], ["1", "매직"], ["0", "노멀"]], "등급")}${sel("aB", [["", "아무 부위나"], ...SLOTS.map(s => [s, zf[s]])], "부위")}${sel("aW", Object.keys(CLS).map(c => [c, CLS[c].n]), "무기 직업", T.cls)}${num("aL", Math.max(10, DD() * 2), 100, "장비 레벨")}${num("aN", 1, 20, "개수")}<button class="btn" data-x="item">장비 만들기</button></div><div id="aR"></div></section>
        <section><h4>보석</h4><div class="ar">${sel("aT", [["", "아무거나"], ...Object.keys(GEM).map(g => [g, GEM[g].n])], "종류")}${num("aV", 5, GEMMAX, "단계")}${num("aC", 3, 9999, "개수")}<button class="btn" data-x="gem">보석 넣기</button><button class="btn" data-x="gemA">종류마다 이만큼</button></div></section>
        <section><h4>펫</h4><div class="ar">${sel("aO", PET.map((p, i) => [i, p.n]), "종류")}${sel("aD", PQ.map((p, i) => [i, p]), "등급", 3)}${num("aP3", PETMAX, PETMAX, "펫 레벨")}<button class="btn" data-x="pet">펫 주기</button><button class="btn" data-x="petA">종류마다 하나씩</button></div></section>
        <section><h4>이야기 시험</h4><div class="ar"><button class="btn" data-x="sy0">1막 시작</button><button class="btn" data-x="sy1">2막 시작</button><button class="btn" data-x="sy2">3막 시작</button><button class="btn" data-x="sy3">4막 시작</button><button class="btn" data-x="sy4">5막 시작</button><button class="btn" data-x="syd">5막 끝낸 상태로</button><button class="btn q" data-x="syr">이야기 지우기</button></div></section>
        <button class="ln" data-x="pw">관리자 비밀번호 바꾸기</button></div>`
    }
    function admClick(e) {
        let b = e.target.closest("[data-x]"); if (!b) return; let x = b.dataset.x, v = (id, a, z) => Math.floor(po(+Dt(id).value || a, a, z)), say = t => { Dt("aM").textContent = t; ee("item") }; if (x === "close") return admClose(); if (x === "pw") return admGate(1);
        if (/^sy/.test(x)) { let S = ST(); if (x === "syr") { SC.s = STD(); SC.e = {endings: [], best: {ice: 0, fire: 0, storm: 0, plague: 0}}; stSave(); return say("이 직업의 이야기를 지웠습니다") } S.on = 1; if (x === "syd") { S.act.ice = SC.e.best.ice = 5; S.relics.ice = !0; S.flags.letter = !0; stSave(); return say("5막까지 끝낸 상태로 바꿨습니다") } let a = +x[2]; S.act.ice = Math.max(S.act.ice, a); if (a) S.flags.letter = !0; stSave(); admClose(); if (k.mode === "play") goHome(1); stOn = 1; return stAct("c", a) }
        if (x === "gold") { let n = v("aG", 1, 1e9); k.gold = Math.min(1e12, k.gold + n); say(`금화 ${n.toLocaleString()}을 넣었습니다. 지금 ${k.gold.toLocaleString()}`) }
        if (x === "stone") { let n = v("aS", 1, 1e6); AD.stone = Math.min(1e9, AD.stone + n); say(`강화석 ${n.toLocaleString()}개를 넣었습니다. 지금 ${AD.stone.toLocaleString()}개`) }
        if (x === "gem") { let n = v("aC", 1, 9999), l = v("aV", 1, GEMMAX), g = Dt("aT").value; for (let i = 0; i < n; i++) { let q = (g || um(Object.keys(GEM))) + l; AD.gem[q] = (AD.gem[q] || 0) + 1 } say(`${g ? GEM[g].n : "보석"} ${l}단계 ${n}개를 넣었습니다`) }
        if (x === "gemA") { let n = v("aC", 1, 9999), l = v("aV", 1, GEMMAX); for (let g in GEM) AD.gem[g + l] = (AD.gem[g + l] || 0) + n; say(`보석 다섯 가지 ${l}단계를 ${n}개씩 넣었습니다`) }
        if (x === "pet") { let P = {sp: +Dt("aO").value, q: +Dt("aD").value, l: v("aP3", 1, PETMAX)}, m = petNew(P); if (!m) AD.pet = AD.pets.length - 1, petMesh(); say(m || petN(P) + "을 데리고 다닙니다") }
        if (x === "petA") { let q = +Dt("aD").value, l = v("aP3", 1, PETMAX), m = ""; PET.forEach((p, i) => m = petNew({sp: i, q, l}) || m); say(m || `펫 ${PET.length}마리를 넣었습니다`) }
        if (x === "lv") say(admLv(v("aZ", 1, 100))); if (x === "lvM") Dt("aZ").value = 100, say(admLv(100));
        if (x === "gS1") say(admGive(admSet(+Dt("aS1").value), v("aE2", 1, 100))); if (x === "gSc" || x === "gSa") say(admGive(SETS.flatMap((s, i) => x === "gSa" || s.cl === T.cls ? admSet(i) : []), v("aE2", 1, 100)));
        if (x === "gE1") say(admGive([admEp(Dt("aE1").value)], v("aE2", 1, 100))); if (x === "gEc" || x === "gEa") say(admGive(Object.keys(EP).filter(id => x === "gEa" || !EP[id].c || EP[id].c === T.cls).map(admEp), v("aE2", 1, 100)));
        if (x === "gMy") say(admGive(SLOTS.map(s => [5, s, {wt: T.cls}]), 100));
        if (x === "mat") { let m = Dt("aM1").value, n = v("aM2", 1, 1e6); AD.mat[m] = Math.min(1e7, (AD.mat[m] || 0) + n); say(`${MATN[m][0]} ${n.toLocaleString()}개를 넣었습니다. 지금 ${AD.mat[m].toLocaleString()}개`) }
        if (x === "matA") { let n = v("aM2", 1, 1e6); for (let m of admMats()) AD.mat[m] = Math.min(1e7, (AD.mat[m] || 0) + n); say(`재료 ${admMats().length}가지를 ${n.toLocaleString()}개씩 넣었습니다`) }
        if (x === "all") { k.gold = Math.min(1e12, k.gold + 1e9); AD.stone = Math.min(1e9, AD.stone + 1e6); for (let m of admMats()) AD.mat[m] = Math.min(1e7, (AD.mat[m] || 0) + 1e5); for (let g in GEM) AD.gem[g + GEMMAX] = (AD.gem[g + GEMMAX] || 0) + 99; let n = 0; PET.forEach((p, i) => { AD.pets.some(y => y.sp === i && y.q === PQ.length - 1 && petL(y) >= PETMAX) || (petNew({sp: i, q: PQ.length - 1, l: PETMAX}), n++) }); AD.bagX = 10; say("금화 10억, 강화석 100만, 재료 10만씩, 최고 단계 보석 99개씩, 펫을 넣었습니다") }
        if (x === "zones") { for (let z of ZK) AD.mx[z] = Math.max(AD.mx[z] || 1, LASTF); AD.max = Math.max(AD.max || 1, AD.mx[k.zone]); say(`네 무대를 모두 ${LASTF}층까지 열었습니다`) }
        if (x === "bagm") AD.bagX = 10, say(`가방이 ${bagMax()}칸이 됐습니다`); if (x === "buf") { for (let b in BUF) BUF[b] = 7200; say("버프를 모두 2시간 켰습니다") } if (x === "pot") T.pot = 9, say("물약을 아홉 개로 채웠습니다");
        if (x === "item") {
            let q0 = Dt("aQ").value, q = +q0[0], s0 = Dt("aB").value, wt = Dt("aW").value, room = admRoom(), n = Math.min(v("aN", 1, 20), room), L = []; if (room <= 0) return say("가방과 보관함, 우편함이 모두 찼습니다. 먼저 비워 주세요"); if (q === 4 && s0 && !SETN[s0]) return say("세트는 투구, 어깨, 갑옷, 장갑, 바지, 장화만 있습니다");
            for (let i = 0; i < n; i++) L.push(advMake(v("aL", 1, 100), q, s0 || void 0, {wt, an: q0[1] === "a" ? 1 : 0, z: um(ZK), ...(q === 4 && /\d$/.test(q0.slice(1)) ? {set: +q0.slice(1).replace("a", "")} : {})})); let w = admStow(L); admShow(L); say(`${L.length}개를 넣었습니다 (${w})`)
        }
        bagDirty = 1; uo(); advSave()
    }

