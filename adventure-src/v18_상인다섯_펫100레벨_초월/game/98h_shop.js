    /* ===== 상점: 상인 다섯 (콘텐츠 개편 2차) =====
       잡화상 금화로 언제나 · 도박사 무작위 장비 · 암상인 사냥 중 가끔 · 관문 상인 증표만 · 수집상 겉모습. 완성된 신화는 팔지 않는다 */
    var SMT = "gen", SMR = null, smP = b => Math.round(b * shopM() / 10) * 10;
    // 새 물건: 이름, 어디서, 어디에, 바로 가기
    var shGo = t => ["상점", () => { SMT = t; openTab("shop") }];
    for (let [m, n, d, w, u, g] of [
        ["pot2", "큰 물약", "생명력의 75%를 채웁니다", "잡화상이 팝니다.", "물약 단추를 누르면 위급할 때 먼저 씁니다. 세 개까지 듭니다.", "gen"],
        ["pot3", "최상급 물약", "생명력을 가득 채우고 5초 동안 덜 아픕니다", "잡화상이 팝니다.", "생명력이 30% 아래일 때 물약 단추를 누르면 먼저 씁니다. 5초 동안 받는 피해가 30% 줄어듭니다. 두 개까지 듭니다.", "gen"],
        ["edst", "강화 가루", "강화 게이지를 20% 채웁니다", "잡화상이 팝니다.", "장비의 강화 칸에서 뿌립니다. 게이지가 다 차면 강화가 반드시 됩니다.", "gen"],
        ["olk", "옵션 보호 돌", "옵션 한 줄을 지키고 나머지를 바꿉니다", "잡화상이 팝니다.", "장비의 더 보기에서 '한 줄 지키고 바꾸기'를 누르세요. 전과 후를 보고 고릅니다.", "gen"],
        ["pfd", "펫 먹이", "펫의 경험을 150 올립니다", "잡화상이 팔고, 시련 보스가 줍니다. 펫을 놓아줘도 받습니다.", "펫 칸에서 데리고 다니는 펫에게 줍니다.", "gen"],
        ["rvc", "부활 부적", "관문에서 한 번 더 일어섭니다", "관문 상인이 증표를 받고 줍니다.", "관문의 부활을 다 쓴 뒤에 한 번 더 일어설 때 씁니다. 자동 사냥은 보스를 절반 넘게 깎고 쓰러졌을 때만 저절로 씁니다. 100층에서는 쓸 수 없습니다.", "gat"]
    ]) MATN[m] = [n, d], MINF[m] = [n, w, u, shGo(g)];
    var MICX = {pot2: "potion", pot3: "potion", edst: "stone", olk: "gs", pfd: "egg", rvc: "scroll"}, potN = () => T.pot + (CU ? 0 : mtN("pot2") + mtN("pot3"));
    // 어느 물약을 쓸까: 30% 아래면 센 것부터, 아니면 작은 것부터. 동료는 자기 물약만 쓴다. [채우는 비율, 최상급인가]
    function potUse() {
        let L = [...(T.pot ? [0] : []), ...(!CU && mtN("pot2") ? [2] : []), ...(!CU && mtN("pot3") ? [3] : [])], x = T.hp < ne.hp * .3 ? L[L.length - 1] : L[0]; if (x) mAdd("pot" + x, -1); else T.pot--;
        if (x === 3) T.pg = 5, ro(T.x, 3, T.z, "단단해짐", "#ffe27a", 1.1); return x === 3 ? 1 : x === 2 ? .75 : .45
    }

    /* ----- 잡화상: [이름, 설명, 그림, 값, 사기(오류 글 또는 0), 열리는 레벨, 가진 것] ----- */
    var smB = (b, s) => () => BUF[b] >= 7200 ? "두 시간까지만 쌓입니다" : (BUF[b] = Math.min(7200, BUF[b] + s), 0), smM = (m, n, mx) => () => mx && mtN(m) >= mx ? `${mx}개까지만 들 수 있습니다` : (mAdd(m, n), 0), bfL = b => BUF[b] > 0 ? `${Math.ceil(BUF[b] / 60)}분 남음` : "";
    var SMG = [
        ["물약", "생명력 45%를 채웁니다. 아홉 개까지", "potion", 60, () => T.pot >= 9 ? "물약이 가득 찼습니다" : (T.pot++, 0), 1, () => `${T.pot}개`],
        ["큰 물약", "생명력 75%를 채웁니다. 세 개까지", "potion", 160, smM("pot2", 1, 3), 10, () => `${mtN("pot2")}개`],
        ["최상급 물약", "가득 채우고 5초 동안 받는 피해가 30% 줄어듭니다. 두 개까지", "potion", 400, smM("pot3", 1, 2), 30, () => `${mtN("pot3")}개`],
        ["경험치 물약", "15분 동안 괴물에게서 얻는 경험치 2배", "potion", 700, () => T.lv >= 100 ? "이미 레벨 100입니다" : smB("xp", 900)(), 1, () => bfL("xp")],
        ["힘의 주문서", "10분 동안 주는 피해 20% 증가", "scroll", 350, smB("atk", 600), 1, () => bfL("atk")],
        ["행운의 주문서", "10분 동안 좋은 장비가 1.5배 잘 나옵니다", "scroll", 500, smB("luck", 600), 1, () => bfL("luck")],
        ["재물의 주문서", "10분 동안 금화 2배", "scroll", 300, smB("gold", 600), 1, () => bfL("gold")],
        ["강화석 10개", "장비 강화에 씁니다", "stone", 450, () => (AD.stone += 10, 0), 1, () => `${AD.stone.toLocaleString()}개`],
        ["강화석 100개 묶음", "낱개보다 10% 쌉니다", "stone", 4050, () => (AD.stone += 100, 0), 20, () => ""],
        ["강화 가루", "강화 게이지를 20% 채웁니다. 다섯 번이면 강화가 반드시 됩니다", "stone", 900, smM("edst", 1), 15, () => `${mtN("edst")}개`],
        ["옵션 보호 돌", "마음에 드는 옵션 한 줄을 지키고 나머지만 바꿉니다", "gs", 1500, smM("olk", 1), 20, () => `${mtN("olk")}개`],
        ["펫 먹이 5개", "하나에 펫 경험 150", "egg", 800, smM("pfd", 5), 1, () => `${mtN("pfd")}개`],
        ["보석 1단계", "다섯 종류 가운데 하나. 셋을 합치면 한 단계 오릅니다", "gr", 600, () => { let g = um(Object.keys(GEM)) + 1; AD.gem[g] = (AD.gem[g] || 0) + 1; advNote(gemN(g) + "를 얻었습니다"); return -1 }, 1, () => ""]
    ];

    /* ----- 도박사: 부위만 고른다. 열두 번 안에 에픽 하나는 꼭 ----- */
    var GBMAX = 12, gbP = s => smP(s === "w" ? 1100 : 750), gbN = () => AD.ext.gbN | 0;
    function gbRoll(s) {
        let n = AD.ext.gbN = gbN() + 1, q = n >= GBMAX ? 3 : wpick([[1, 50], [2, 39], [3, 8], [4, SETN[s] ? 3 : 0]]), it = advMake(T.lv, q, s, q === 4 ? {set: um(SETS.map((x, i) => x.cl === T.cls ? i : -1).filter(i => i >= 0))} : {}); if (q === 3) AD.ext.gbN = 0;
        it.nw = 1; T.bag.push(it); gotAdd(it); bagDirty = 1; SMR = it.id; ee(q >= 3 ? "legend" : q === 2 ? "item" : "gold"); q >= 3 && fxFlash(advCol(it), 700); return it
    }

    /* ----- 암상인: 난이도 10부터 시련 보스를 잡으면 가끔 온다. 시련 보스 셋을 더 잡으면 떠난다 ----- */
    function bmNew() {
        let D = Math.max(10, DD()), z = slotZ(myGoal()), set = Math.random() < .5, it = advMake(T.lv, set ? 4 : 3, null, {an: 1, ...(set ? {set: um(SETS.map((x, i) => x.cl === T.cls ? i : -1).filter(i => i >= 0))} : {})}), l = po(3 + (D / 14 | 0), 3, 8), [m, n, p] = um([["re", 6, 3500], ["ep", 6, 4500], ["star", 3, 5000], ...(D >= MYDD ? [["ht" + z, 3, 5000], ["ht" + z, 3, 5000], ["ingot", 3, 6000]] : [])]);
        return {n: 3, L: [{k: "it", it: packIt(it), p: smP(9000)}, {k: "gem", g: um(Object.keys(GEM)) + l, p: smP(2500 * 1.55 ** (l - 3))}, {k: "mat", m, c: n, p: smP(p)}]}
    }
    function bmMeet() {
        mAdd("pfd", 1 + (DD() / 25 | 0)); if (DD() < 10) return; let b = AD.ext.bm; if (b && --b.n <= 0) delete AD.ext.bm, b = null;
        else if (b) return;
        AD.ext.bmP = (AD.ext.bmP | 0) + 1; if (AD.ext.bmP < 4 && Math.random() > .28) return; AD.ext.bmP = 0; AD.ext.bm = bmNew(); k.gtx = (k.gtx || "") + '<p class="gt">암상인이 나타났습니다. 가방의 상점에서 만나 보세요</p>'; da(5, () => { stToast("암상인이 나타났습니다. 시련 보스 셋을 잡는 동안만 머뭅니다"); ee("omen") })
    }

    /* ----- 관문 상인: 증표만 받는다 ----- */
    var SMK = [
        ["부활 부적", "관문에서 한 번 더 일어섭니다. 100층에서는 못 씁니다", "scroll", 3, smM("rvc", 1, 9), () => `${mtN("rvc")}개`],
        ["보스용 기름", "10분 동안 정예와 보스에게 주는 피해 25% 증가", "potion", 2, smB("oil", 600), () => bfL("oil")],
        ["세트 조각 30개", "내 직업 세트에서 원하는 부위 하나로 바꿉니다", "chest", 8, () => (mAdd("spc", 30), 0), () => `${mtN("spc")}개`],
        ["별의 눈물 2개", "펫을 초월할 때 씁니다", "gd", 4, () => (mAdd("star", 2), 0), () => `${mtN("star")}개`],
        ["불멸의 주괴 2개", "신화 장비 재료", "stone", 5, () => (mAdd("ingot", 2), 0), () => `${mtN("ingot")}개`],
        ["귀한 펫 알", "귀한 펫이 나옵니다. 열에 하나는 전설", "egg", 12, () => AD.eggs.length >= 50 ? "알이 너무 많습니다" : (AD.eggs.push({q: Math.random() < .1 ? 3 : 2, n: 200}), 0), () => ""]
    ];

    /* ----- 수집상: 겉모습. 힘은 그대로다. 한 번 사면 세 직업이 모두 쓴다 ----- */
    var SMC = [["핏빛 달", 0xff1848, 3e4], ["깊은 바다", 0x1858ff, 3e4], ["숲의 밤", 0x20b070, 3e4], ["보랏빛 저녁", 0xc050ff, 8e4], ["새벽", 0xffa8c8, 8e4], ["검은 은", 0xaab4c8, 2e5]];
    SMC.forEach(([n, c], i) => LKC.push([n, c, () => !!(AD.ext.lkB || {})["c" + i], "수집상이 팝니다"]));
    var SMF = [["불씨 발자국", [2.4, .7, .1], 4e4], ["서리 발자국", [.5, 1.5, 2.7], 4e4], ["독 발자국", [.5, 2.2, .3], 4e4], ["별가루 발자국", [2.4, 2.1, 1], 15e4]], SMA = [["붉은 기운", [2.6, .3, .3], 4e4], ["푸른 기운", [.4, 1.2, 2.8], 4e4], ["금빛 기운", [2.6, 1.9, .4], 15e4]];
    var petGlow = () => { let i = (AD.ext.pgl | 0) - 1; return SMA[i] ? SMA[i][1] : null };
    function lookTick() {      // 달리는 동안 발자국
        let f = SMF[(AD.ext.ftp | 0) - 1]; if (!f || T.st === "dead") return; let d = Math.hypot(T.x - (AD.fx0 || 0), T.z - (AD.fz0 || 0)); if (d < .55) return; AD.fx0 = T.x; AD.fz0 = T.z; if (d > 5) return; for (let j = 0; j < 3; j++) Nt.spark(T.x + Ot(-.3, .3), .12, T.z + Ot(-.3, .3), {vy: Ot(.3, 1.1), g: 0, l: .9, s: .26, c: f[1]})
    }

    /* ----- 화면 ----- */
    var SMH = {"큰 물약": 3, "최상급 물약": 1, "경험치 물약": 2, "보스용 기름": 1, "행운의 주문서": 2, "재물의 주문서": 1, "부활 부적": 3, "강화 가루": 3, "불멸의 주괴 2개": 1}, smIc = (n, h) => h ? `<span class="hu${h}">${icX(n)}</span>` : icX(n);
    var smRow = (ic, n, d, own, btn) => `<div class="shp">${ic}<div><b>${n}${own ? ` <i class="own">${own}</i>` : ""}</b><small>${d}</small></div>${btn}</div>`, smBtn = (a, t, ok, x = "") => `<button class="btn${ok ? "" : " q"}" data-sq="${a}"${x}>${t}</button>`, gT = p => "금화 " + p.toLocaleString();
    function shopTab() {
        let bm = AD.ext.bm, H = `<div class="ft smt">${[["gen", "잡화상"], ["gam", "도박사"], ["blk", "암상인"], ["gat", "관문 상인"], ["col", "수집상"]].map(([a, t]) => `<button data-sq="t:${a}" class="${SMT === a ? "on" : ""}" style="--q:#ffc658">${t}${a === "blk" && bm && bm.L.some(x => !x.o) ? " ●" : ""}</button>`).join("")}</div>`, say = (im, t) => `<p class="sms">${im ? `<img src="${aURL(im)}" alt="">` : ""}<span>${t}</span></p>`;
        if (SMT === "gen") return H + say("n_sila", "실라: \"필요한 만큼 가져가요. 외상은 안 돼요.\"") + SMG.map((s, i) => { let p = smP(s[3]), lk = T.lv < s[5]; return smRow(smIc(s[2], SMH[s[0]]), s[0], s[1], lk ? "" : s[6](), lk ? `<button class="btn q" disabled>레벨 ${s[5]}</button>` : smBtn("g:" + i, gT(p), k.gold >= p)) }).join("");
        if (SMT === "gam") {
            let it = SMR && advFind(SMR), left = GBMAX - gbN(); return H + say("", "도박사: \"무엇이 나올지는 나도 모르네. 부위만 고르게.\"") + `<div class="pxb"><i style="width:${gbN() / GBMAX * 100}%"></i><span>${left <= 1 ? "이번에는 반드시 에픽입니다" : `에픽 확정까지 ${left}번`}</span></div>${it ? `<div class="smr">${advCell(it, it.s, 1)}<div><b style="color:${advCol(it)}">${it.n}</b><small>${advGrade(it)} ${zf[it.s]} · 레벨 ${it.lv} · 그림을 누르면 자세히 봅니다</small></div>${usable(it) && !advOn(it) ? pwD(it) : ""}</div>` : ""}<div class="smg">${SLOTS.map(s => `<button class="btn${k.gold >= gbP(s) ? "" : " q"}" data-sq="b:${s}">${zf[s]}<small>${gbP(s).toLocaleString()}</small></button>`).join("")}</div><p class="none">매직 50%, 유니크 39%, 에픽 8%, 내 직업 세트 3%. 세트가 없는 부위는 그만큼 다른 것이 나옵니다. 지금 내 레벨의 장비가 나오고, 고대가 나올 수도 있습니다. 가방 ${T.bag.length}/${bagMax()}칸</p>`
        }
        if (SMT === "blk") {
            if (!bm) return H + '<p class="none">지금은 암상인이 없습니다. 난이도 10이 넘는 시련에서 보스를 잡으면 가끔 나타납니다. 네 번 안에는 꼭 옵니다. 고대 장비, 높은 보석, 신화 재료를 하나씩 가져옵니다.</p>';
            return H + say("n_mask", `암상인: "${bm.n > 1 ? `자네가 보스 ${["", "하나를", "둘을", "셋을"][bm.n]} 더 잡을 때까지만 있겠네.` : "이제 곧 떠나네. 살 텐가?"}"`) + bm.L.map((x, i) => { let bt = x.o ? '<button class="btn q" disabled>팔림</button>' : smBtn("m:" + i, gT(x.p), k.gold >= x.p); if (x.k === "it") { let it = advFix(x.it); if (!it) return ""; return `<div class="smi">${smRow(`<span class="cell q${it.q} an" style="--q:${advCol(it)}">${icItem(it)}</span>`, `<span style="color:${advCol(it)}">${it.n}</span>`, `${advGrade(it)} ${zf[it.s]} · 레벨 ${it.lv}`, x.o || !usable(it) ? "" : pwD(it), bt)}<details><summary>자세히 보기</summary>${advHtml(it, T.eq[it.s] || null, 1)}</details></div>` } return x.k === "gem" ? smRow(icX("g" + x.g[0]), gemN(x.g), "낮은 장비에 박으면 장비 레벨만큼만 힘을 냅니다", "", bt) : smRow(icX("chest"), `${MATN[x.m][0]} ${x.c}개`, MATN[x.m][1], `${mtN(x.m)}개 있음`, bt) }).join("")
        }
        if (SMT === "gat") return H + say("n_tar", `타르: "증표를 가져와라. 금화는 안 받는다." <b>증표 ${mtN("gtk")}개</b>`) + SMK.map((s, i) => smRow(smIc(s[2], SMH[s[0]]), s[0], s[1], s[5](), smBtn("k:" + i, `증표 ${s[3]}`, mtN("gtk") >= s[3]))).join("") + '<p class="none">증표는 시련의 열 층마다 있는 관문에서 받습니다. 처음 넘을 때 많이 받고, 져도 보스 생명력을 새로 20% 깎을 때마다 하나씩 받습니다.</p>';
        let B = AD.ext.lkB || {}, bt = (id, p, on, use) => B[id] ? smBtn(use, on ? "쓰는 중" : "쓰기", on) : smBtn("c:" + id, gT(p), k.gold >= p), sw = c => `<i class="sw" style="background:${c}"></i>`, rgb = c => `rgb(${c.map(v => Math.min(255, v * 100 | 0)).join()})`;
        return H + say("", "수집상: \"강해지지는 않아요. 멋있어질 뿐이죠.\"") + "<h4>장비 빛깔</h4>" + SMC.map(([n, c, p], i) => { let j = LKC.findIndex(x => x[0] === n); return smRow(sw("#" + c.toString(16).padStart(6, "0")), n, "장비가 이 색으로 빛납니다", "", bt("c" + i, p, (AD.ext.lk | 0) === j, "u:lk." + j)) }).join("") + "<h4>발자국</h4>" + SMF.map(([n, c, p], i) => smRow(sw(rgb(c)), n, "달린 자리에 흔적이 남습니다", "", bt("f" + i, p, AD.ext.ftp === i + 1, `u:ftp.${i + 1}`))).join("") + "<h4>펫의 기운</h4>" + SMA.map(([n, c, p], i) => smRow(sw(rgb(c)), n, "펫 둘레에 기운이 감돕니다", "", bt("a" + i, p, AD.ext.pgl === i + 1, `u:pgl.${i + 1}`))).join("") + '<p class="none">힘은 바뀌지 않습니다. 한 번 사면 계속 쓰고, 세 직업이 같이 씁니다. 쓰는 중인 것을 다시 누르면 꺼집니다.</p>'
    }
    var smRe = () => { bagDirty = 1; uo(); advSave(); let y = Dt("pane").scrollTop; Ic(); Dt("pane").scrollTop = y };
    Dt("pane").addEventListener("click", e => {
        let b = e.target.closest("[data-sq]"); if (!b || b.disabled) return; let [a, v] = b.dataset.sq.split(":"), poor = () => advNote("금화가 모자랍니다");
        // 비싼 것은 한 번 더 눌러야 산다
        let sure = () => { if (b.dataset.sure === "1") return 1; for (let x of Dt("pane").querySelectorAll("[data-sq]")) if (x.dataset.sure) x.dataset.sure = "", x.textContent = x.dataset.t0; b.dataset.t0 = b.textContent; b.dataset.sure = "1"; b.textContent = "살까요?"; return 0 };
        if (a === "t") { SMT = v; Ic(); Dt("pane").scrollTop = 0; return }
        if (a === "g") { let s = SMG[+v], p = smP(s[3]); if (T.lv < s[5]) return; if (k.gold < p) return poor(); let m = s[4](); if (m && m !== -1) return advNote(m); k.gold -= p; ee("gold"); m || advNote(s[0] + " 샀습니다"); return smRe() }
        if (a === "b") { let p = gbP(v); if (k.gold < p) return poor(); if (T.bag.length >= bagMax()) return advNote("가방에 자리가 없습니다"); k.gold -= p; let it = gbRoll(v); smRe(); return it.q >= 3 && advNote(josa(it.n, "이", "가") + " 나왔습니다!") }
        if (a === "m") {
            let S = AD.ext.bm, x = S && S.L[+v]; if (!x || x.o) return; if (k.gold < x.p) return poor(); if (x.k === "it" && T.bag.length >= bagMax()) return advNote("가방에 자리가 없습니다"); if (!sure()) return; k.gold -= x.p; x.o = 1;
            if (x.k === "it") { let it = advFix(x.it); it.nw = 1; T.bag.push(it); gotAdd(it) } else if (x.k === "gem") AD.gem[x.g] = (AD.gem[x.g] || 0) + 1; else mAdd(x.m, x.c); ee("legend"); advNote("샀습니다"); return smRe()
        }
        if (a === "k") { let s = SMK[+v]; if (mtN("gtk") < s[3]) return matInfo("gtk"); if (!sure()) return; let m = s[4](); if (m) return advNote(m); mAdd("gtk", -s[3]); ee("legend"); advNote(s[0] + " 받았습니다"); return smRe() }
        if (a === "c") { let L = {c: SMC, f: SMF, a: SMA}[v[0]], i = +v.slice(1), p = L[i][2]; if (k.gold < p) return poor(); if (!sure()) return; k.gold -= p; AD.ext.lkB = {...AD.ext.lkB, [v]: 1}; if (v[0] === "c") AD.ext.lk = LKC.findIndex(x => x[0] === L[i][0]); else AD.ext[v[0] === "f" ? "ftp" : "pgl"] = i + 1; ee("legend"); smLook(); return smRe() }
        if (a === "u") { let [x, n] = v.split("."); AD.ext[x] = AD.ext[x] === +n ? 0 : +n; ee("item"); smLook(); return smRe() }
    });
    var smLook = () => { advDress(Xe.k, T.eq); advDress(advDK, T.eq); castEq = 1 };

    /* ----- 옵션 한 줄 지키고 바꾸기 ----- */
    function keepLine(i, j) {
        let g = advRe(i), K = i.o[j]; if (!K) return; if (mtN("olk") < 1) return advNote("옵션 보호 돌이 없습니다"); if (k.gold < g) return advNote("금화가 모자랍니다"); k.gold -= g; mAdd("olk", -1); let v = {...i, g: [...i.g]};
        // 같은 자리를 지킨다. 다른 줄에 같은 종류가 나오면 다시 뽑는다
        for (let n = 0; n < 60; n++) { advOpts(v); if (v.o.length <= j) continue; v.o[j] = {...K}; if (new Set(v.o.map(o => o.k)).size === v.o.length) break } if (v.o.length <= j || new Set(v.o.map(o => o.k)).size < v.o.length) v.o = i.o.map((o, x) => x === j ? {...o} : advRoll(o.k, i));
        advRr = {i, o: v.o, kj: j}; ee("level"); uo(); advSave(); advTip(i, "re")
    }
    function keepDlg(i) { let n = mtN("olk"); if (!n) return matInfo("olk"); gDlg(`<h3>한 줄 지키고 바꾸기</h3><p>지킬 옵션을 고르세요. 나머지 줄은 새로 뽑습니다. 보호 돌 1개와 금화 ${advRe(i).toLocaleString()}이 들고, 지금 보호 돌이 ${n}개 있습니다.</p><div class="cvl">${i.o.map((o, j) => `<button data-gx="${j}"><b>${stTxt(o.k, enV(o.k, o.v, enO(i.e || 0)))}</b><small>${starTxt(o)}</small></button>`).join("")}</div>${gB("x", "닫기", 1)}`, {pick: j => { gdClose(); keepLine(i, +j) }}) }

    { let s = document.createElement("style"); s.textContent = `.smt button{min-height:42px}.sms{display:flex;gap:10px;align-items:center;margin:0 0 10px;color:#e8d4b8;font-size:14px;line-height:1.45}.sms img{width:46px;height:46px;border-radius:50%;object-fit:cover;object-position:top;border:1px solid #7a5a38;flex:none}.shp .own{font-style:normal;font-weight:400;font-size:12px;color:#ffd98a}.shp .cell{width:52px;height:52px}.smi details{margin:-2px 0 10px;padding:0 8px;font-size:13px}.smi summary{padding:8px 0;color:#ffd98a}.smg{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:8px;margin:10px 0}.smg .btn{padding:6px 4px;line-height:1.25}.smg small{display:block;font-size:12px;font-weight:400}.smr{display:grid;grid-template-columns:60px 1fr auto;gap:10px;align-items:center;margin:10px 0;padding:8px;border:1px solid #7a5a38;border-radius:9px;background:#1d1210}.smr small,.smr b{display:block}.smr .cell{width:60px;height:60px}.sw{display:block;width:40px;height:40px;margin:6px;border-radius:50%;box-shadow:0 0 12px #0008 inset}
        .pxb{position:relative;height:24px;border-radius:12px;background:#0c0808;border:1px solid #5c4e3c;overflow:hidden;margin:6px 0}.pxb i{position:absolute;inset:0 auto 0 0;background:linear-gradient(90deg,#a8662a,#ffc658)}.pxb span{position:absolute;inset:0;display:grid;place-items:center;font-size:12px;font-weight:700;color:#fff;text-shadow:0 1px 3px #000}.ptc>.pxb,.ptc>.pbr,.ptc>.pxz,.ptc>.r3{grid-column:1/-1}.ptc .r3{margin:0}.ptc.hp{border-color:#7fa8d8}.pbr h5{margin:10px 0 4px;font-size:13px;color:#ffe3a8}.pbr .none{margin:6px 0}.pbr .r2{margin-top:0}.pbr .on{border-color:#ffd27a!important;background:#3a2612!important}.pxz{margin-top:8px;padding-top:10px;border-top:1px solid #4c4236}.pxz small{line-height:1.5}.ptc .si,.ptc .si img{width:52px;height:52px}.pic{object-fit:cover;border-radius:6px}.hu1>*{filter:hue-rotate(38deg) saturate(1.3) brightness(1.25)}.hu2>*{filter:hue-rotate(150deg) brightness(1.3)}.hu3>*{filter:hue-rotate(250deg) brightness(1.25)}.hu1,.hu2,.hu3{display:contents}`; document.head.append(s) }

    MOR.find(m => m.id === "shop").u = () => AD.ext.bm && AD.ext.bm.L.some(x => !x.o) ? "암상인" : 0;
    RDX.push((z, d, g, og, got) => { if (Math.random() < .5) { let n = 1 + ((d + off(z)) / 30 | 0); mAdd("pfd", n); got.push(`펫 먹이 ${n}개`) } });
    NOTE.push(["상인 다섯", "잡화상은 물약, 경험치 물약, 주문서, 강화 재료, 펫 먹이를 언제나 팝니다. 도박사에게는 부위만 골라 무작위 장비를 사고, 열두 번 안에 에픽이 꼭 나옵니다. 암상인은 시련 보스를 잡으면 가끔 오고, 고대 장비와 높은 보석, 신화 재료를 가져옵니다. 관문 상인은 관문 증표만 받습니다. 수집상은 겉모습을 팝니다."],
        ["세 가지 물약", "물약 단추 하나로 다 씁니다. 생명력이 30% 아래면 가장 센 물약을, 아니면 작은 물약을 먼저 씁니다. 큰 물약은 75%, 최상급은 100%를 채우고 5초 동안 덜 아프게 합니다."],
        ["펫 갈래와 초월", "펫은 함께 사냥하면 자라고 레벨 100까지 갑니다. 20레벨마다 두 갈래 가운데 하나를 고르고, 언제든 공짜로 바꿉니다. 별의 눈물로 다섯 번 초월합니다. 별의 눈물은 맹세의 원정과 관문 상인에게서 얻습니다. 레벨 20과 50에 돕는 펫 자리가 하나씩 열립니다."]);
    TUX.push((home, play, t, M) => {
        if (home && !t.n5) { t.n5 = 1; advSave(); if (AD.tot.k > 0) { gDlg(`<h3>상인 다섯과 새 펫이 왔습니다</h3><ul><li><b>상점</b>에 도박사, 암상인, 관문 상인, 수집상이 왔습니다. 잡화상도 경험치 물약과 센 물약, 강화 가루를 들여왔습니다.</li><li><b>펫</b>은 레벨 100까지 자랍니다. 이제 함께 사냥하기만 해도 자랍니다.</li><li>20레벨마다 <b>갈래</b>를 고르고, <b>별의 눈물</b>로 초월합니다.</li><li>펫 둘이 <b>뒤에서 도울</b> 수 있습니다.</li><li>새끼 용, 검은 곰, 달사슴, 잿빛 늑대가 알에서 나옵니다.</li><li>키우던 펫의 레벨과 힘은 그대로입니다.</li></ul>${gB("s", "상점 가기")}${gB("p", "펫 보기", 1)}${gB("x", "닫기", 1)}`, {s: () => openTab("shop"), p: () => openTab("pet")}); return 1 } }
        if (home && !t.pbr && petTodo()) return tuRun("pbr", M([{w: "orn", t: "자네 펫이 많이 컸구먼. 펫 칸에서 갈 길을 골라 주게. 마음이 바뀌면 언제든 바꿔도 되네.", el: () => qSel('[data-hb="pet"]')}], ["menu"]))
    });
