    /* ===== 관리자(아빠) 모드: 화면 위쪽 가운데를 이어서 열 번 누르면 열린다. 초기 비밀번호는 모든 기기에서 같고, 코드에는 지문만 있음 ===== */
    var admEl = null, admPrev = "", admTap = [0, 0], ADK = "adv1_admin2", ADC = {s: "7c53c7e36f3f2c95", h: "b8fa111473cf101489b7f0b82a9b11df7f64778c71bd10567e5dfe49eb13f92a"};      // ADC: 초기 관리자 비밀번호의 지문 (비밀번호 자체는 코드에 없음)
    var admHash = async (p, salt, it = 150000) => { let u = new TextEncoder(), key = await crypto.subtle.importKey("raw", u.encode(p), "PBKDF2", !1, ["deriveBits"]), b = await crypto.subtle.deriveBits({name: "PBKDF2", hash: "SHA-256", salt: u.encode(salt), iterations: it}, key, 256); return Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, "0")).join("") };
    var admGet = () => { try { let a = JSON.parse(advLS.get(ADK)); return a && a.s && a.h ? a : null } catch { return null } };
    addEventListener("pointerdown", e => {
        if (admEl || !AD.name || !["play", "menu"].includes(k.mode) || k.mode === "menu" && AD.view !== "home") return;
        if (Math.abs(e.clientX - innerWidth / 2) > Math.max(48, innerWidth * .11) || e.clientY > Math.max(76, innerHeight * .2)) { admTap[0] = 0; return }
        let t = performance.now(); admTap[0] = t - admTap[1] < 1500 ? admTap[0] + 1 : 1; admTap[1] = t; if (admTap[0] >= 10) { admTap[0] = 0; setTimeout(admOpen, 60) }
    }, !0);
    function admOpen() { if (admEl) return; es(); admPrev = k.mode; k.mode = "adm"; ae.x = ae.y = 0; ae.atk = !1; admEl = document.createElement("div"); admEl.id = "adm"; document.body.appendChild(admEl); admEl.addEventListener("click", admClick); ee("legend"); admGate() }
    function admClose() { if (!admEl) return; admEl.remove(); admEl = null; k.mode = admPrev; ne = advStat(T.eq); uo(); advSave(); if (admPrev === "menu") advMenu("home") }
    function admGate(change) {
        admEl.innerHTML = `<form class="ap"><h2>관리자 모드입니다</h2><p>${change ? "새 비밀번호를 정하세요. 4자리 이상이고, 이 기기에서만 바뀝니다." : "관리자 비밀번호를 넣으세요"}</p><input id="aP" type="password" autocomplete="off" maxlength="20" placeholder="${change ? "새 비밀번호" : "비밀번호"}" aria-label="관리자 비밀번호">${change ? '<input id="aP2" type="password" autocomplete="off" maxlength="20" placeholder="한 번 더" aria-label="관리자 비밀번호 한 번 더">' : ""}<p class="er" id="aE" role="alert"></p><div class="r2"><button class="btn">${change ? "바꾸기" : "들어가기"}</button><button type="button" class="btn q" data-x="close">닫기</button></div></form>`;
        Dt("aP").focus(); let busy = 0; admEl.querySelector("form").onsubmit = async e => {
            e.preventDefault(); if (busy) return; let p = Dt("aP").value.trim(), er = t => { if (admEl && Dt("aE")) Dt("aE").textContent = t };
            if (change) { if (p.length < 4) return er("4자리 이상으로 넣어 주세요"); if (p === "1024") return er("게임 비밀번호와 다르게 정해 주세요"); if (p !== Dt("aP2").value.trim()) return er("두 번 넣은 비밀번호가 다릅니다"); let s = advId() + Math.random().toString(36).slice(2), h = await admHash(p, s); if (!advLS.set(ADK, JSON.stringify({s, h}))) return er("이 기기에 저장하지 못했습니다"); return admEl && admMain() }
            busy = 1; er("확인하는 중"); let a = admGet(), ok = a && await admHash(p, a.s) === a.h || await admHash(p, ADC.s, 600000) === ADC.h; busy = 0; if (!admEl) return; if (ok) admMain(); else er("비밀번호가 다릅니다"), Dt("aP").value = ""
        }
    }
    function admMain() {
        let op = (L, d) => L.map(([v, t]) => `<option value="${v}"${String(v) === String(d) ? " selected" : ""}>${t}</option>`).join(""), num = (id, v, mx, lb) => `<label>${lb}<input id="${id}" type="number" inputmode="numeric" min="1" max="${mx}" value="${v}"></label>`, sel = (id, L, lb, d) => `<label>${lb}<select id="${id}">${op(L, d)}</select></label>`;
        admEl.innerHTML = `<div class="ap w"><div class="ah"><h2>관리자 모드</h2><button class="btn q" data-x="close">닫기</button></div><p id="aM" role="status">${advEsc(AD.name)} · ${CLS[T.cls].n}에게 넣습니다</p>
        <section><h4>금화 · 강화석</h4><div class="ar">${num("aG", 100000, 1e9, "금화")}<button class="btn" data-x="gold">금화 넣기</button>${num("aS", 500, 1e6, "강화석")}<button class="btn" data-x="stone">강화석 넣기</button></div></section>
        <section><h4>장비 (옵션과 수치는 랜덤)</h4><div class="ar">${sel("aQ", [["3", "에픽"], ["3a", "고대 에픽"], ["4", "세트 (아무거나)"], ["4a", "고대 세트 (아무거나)"], ...SETS.map((s, i) => ["4" + i, "세트: " + s.n]), ...SETS.map((s, i) => ["4a" + i, "고대 세트: " + s.n]), ["2", "유니크"], ["1", "매직"], ["0", "노멀"]], "등급")}${sel("aB", [["", "아무 부위나"], ...SLOTS.map(s => [s, zf[s]])], "부위")}${sel("aW", Object.keys(CLS).map(c => [c, CLS[c].n]), "무기 직업", T.cls)}${num("aL", Math.max(10, DD() * 2), 100, "장비 레벨")}${num("aN", 1, 20, "개수")}<button class="btn" data-x="item">장비 만들기</button></div><div id="aR"></div></section>
        <section><h4>보석</h4><div class="ar">${sel("aT", [["", "아무거나"], ...Object.keys(GEM).map(g => [g, GEM[g].n])], "종류")}${num("aV", 5, GEMMAX, "단계")}${num("aC", 3, 99, "개수")}<button class="btn" data-x="gem">보석 넣기</button></div></section>
        <section><h4>펫</h4><div class="ar">${sel("aO", PET.map((p, i) => [i, p.n]), "종류")}${sel("aD", PQ.map((p, i) => [i, p]), "등급", 3)}<button class="btn" data-x="pet">펫 주기</button></div></section>
        <section><h4>이야기 시험</h4><div class="ar"><button class="btn" data-x="sy0">1막 시작</button><button class="btn" data-x="sy1">2막 시작</button><button class="btn" data-x="sy2">3막 시작</button><button class="btn" data-x="sy3">4막 시작</button><button class="btn" data-x="sy4">5막 시작</button><button class="btn" data-x="syd">5막 끝낸 상태로</button><button class="btn q" data-x="syr">이야기 지우기</button></div></section>
        <button class="ln" data-x="pw">관리자 비밀번호 바꾸기</button></div>`
    }
    function admClick(e) {
        let b = e.target.closest("[data-x]"); if (!b) return; let x = b.dataset.x, v = (id, a, z) => Math.floor(po(+Dt(id).value || a, a, z)), say = t => { Dt("aM").textContent = t; ee("item") }; if (x === "close") return admClose(); if (x === "pw") return admGate(1);
        if (/^sy/.test(x)) { let S = ST(); if (x === "syr") { SC.s = STD(); SC.e = {endings: [], best: {ice: 0, fire: 0, storm: 0, plague: 0}}; stSave(); return say("이 직업의 이야기를 지웠습니다") } S.on = 1; if (x === "syd") { S.act.ice = SC.e.best.ice = 5; S.relics.ice = !0; S.flags.letter = !0; stSave(); return say("5막까지 끝낸 상태로 바꿨습니다") } let a = +x[2]; S.act.ice = Math.max(S.act.ice, a); if (a) S.flags.letter = !0; stSave(); admClose(); if (k.mode === "play") goHome(1); stOn = 1; return stAct("c", a) }
        if (x === "gold") { let n = v("aG", 1, 1e9); k.gold = Math.min(1e12, k.gold + n); say(`금화 ${n.toLocaleString()}을 넣었습니다. 지금 ${k.gold.toLocaleString()}`) }
        if (x === "stone") { let n = v("aS", 1, 1e6); AD.stone = Math.min(1e9, AD.stone + n); say(`강화석 ${n.toLocaleString()}개를 넣었습니다. 지금 ${AD.stone.toLocaleString()}개`) }
        if (x === "gem") { let n = v("aC", 1, 99), l = v("aV", 1, GEMMAX), g = Dt("aT").value; for (let i = 0; i < n; i++) { let q = (g || um(Object.keys(GEM))) + l; AD.gem[q] = (AD.gem[q] || 0) + 1 } say(`${g ? GEM[g].n : "보석"} ${l}단계 ${n}개를 넣었습니다`) }
        if (x === "pet") { let P = {sp: +Dt("aO").value, q: +Dt("aD").value}, o = AD.pets.findIndex(p => p.sp === P.sp); if (o >= 0) AD.pets[o] = P; else AD.pets.push(P), o = AD.pets.length - 1; AD.pet = o; petMesh(); say(petN(P) + "을 데리고 다닙니다") }
        if (x === "item") {
            let q0 = Dt("aQ").value, q = +q0[0], s0 = Dt("aB").value, wt = Dt("aW").value, room = bagMax() - T.bag.length, n = Math.min(v("aN", 1, 20), room), L = []; if (room <= 0) return say("가방이 가득 찼습니다. 먼저 비워 주세요"); if (q === 4 && s0 && !SETN[s0]) return say("세트는 투구, 어깨, 갑옷, 장갑, 바지, 장화만 있습니다");
            for (let i = 0; i < n; i++) L.push(advMake(v("aL", 1, 100), q, s0 || void 0, {wt, an: q0[1] === "a" ? 1 : 0, z: um(ZK), ...(q === 4 && /\d$/.test(q0.slice(1)) ? {set: +q0.slice(1).replace("a", "")} : {})})); T.bag.push(...L);
            Dt("aR").innerHTML = L.map(i => `<div style="--q:${advCol(i)}"><span class="cell q${i.q}" style="--q:${advCol(i)}">${icItem(i)}</span><span><b>${i.n}</b><small>${i.o.map(o => stTxt(o.k, o.v)).join(", ") || "옵션 없음"}</small></span></div>`).join(""); say(`${L.length}개를 가방에 넣었습니다`)
        }
        bagDirty = 1; uo(); advSave()
    }

