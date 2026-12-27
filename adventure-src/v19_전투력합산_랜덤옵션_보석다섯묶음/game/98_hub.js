    /* ===== 시작 화면 그림, 홈, 도전, 훈련장, 보스 토벌, 안내, 수첩 (전면 개편 1차) ===== */

    /* ----- 시작 화면: 장소와 인물이 8초마다 함께 바뀐다. 배경·인물·안개가 따로 움직인다 ----- */

    // 이름 목록에는 그 이름의 가장 높은 직업을 보여 준다
    var topCls = d => [[d.cls, d.lv], ...Object.entries(d.alt || {}).map(([c, x]) => [c, x && x.lv])].filter(x => CLS[x[0]]).map(([c, l]) => [c, Math.min(100, advNum(l, 1, 9999, 1) | 0)]).sort((a, b) => b[1] - a[1])[0] || ["k", 1];

    /* ----- 작은 창 하나: gDlg(내용, {단추 이름: 할 일}) ----- */
    document.body.insertAdjacentHTML("beforeend", '<div id="gd" hidden role="dialog"><div class="gdb"></div></div><div id="tuR" hidden></div><div id="tu" hidden role="status"></div>');
    var gdM = null, gdP = "";
    function gDlg(H, map = {}) { let g = Dt("gd"); if (g.hidden) { gdP = k.mode; if (k.mode === "play") { ae.x = ae.y = 0; ae.atk = !1; Um(); k.mode = "gd" } } gdM = map; g.firstChild.innerHTML = H; g.hidden = !1; g.firstChild.scrollTop = 0 }
    function gdClose() { Dt("gd").hidden = !0; if (k.mode === "gd") k.mode = gdP; gdM = null }
    Dt("gd").addEventListener("click", e => { let b = e.target.closest("button"); if (!b) return; ee("click"); let d = b.dataset, M = gdM || {}; if (d.gx !== void 0) return M.pick && M.pick(d.gx, b); gdClose(); M[d.g] && M[d.g]() });
    var gB = (k0, t, q) => `<button class="btn${q ? " q" : ""}" data-g="${k0}">${t}</button>`;

    /* ----- 어느 층이 알맞은가 ----- */
    var clr = (z, d) => d < (AD.mx[z] || 1) || d >= LASTF && AD.mail.r.includes("fc_" + z + LASTF);
    function recF(z) { let f = 1; for (let d = 1; d <= (AD.mx[z] || 1); d++) if (canAuto(d, z) && !stLock(d, z)) f = d; return f }
    var bossNm = (z, d) => bossOf(z, d);
    // 시련에 들어가기 전: 이기기 어려운 층이면 먼저 알리고 알맞은 층을 권한다
    function trialGo(z = k.zone, d) {
        if (z !== k.zone) zonePick(z); if (d) k.depth = d; let go = () => { stOn = 0; Cn.start(); Vm(); goFloor(k.depth) }, need = reqAt(k.depth), f = recF(k.zone); if (pwOk(need * .75) || f >= k.depth && ne.pw >= reqAt(1)) return go();
        gDlg(`<h3>${Zn0().s} ${k.depth}층은 아직 버겁습니다</h3><p>권장 전투력 <b>${bigN(need)}</b>, 지금은 <b class="dn">${bigN(ne.pw)}</b>입니다. ${pwSum()}</p><p>${pwWhy(need) || "조금 모자랍니다"}. 맞으면 훨씬 아픕니다.</p>${f < k.depth ? gB("ok", `알맞은 ${f}층으로 가기`) : ""}${gB("go", "그래도 도전하기", 1)}${gB("x", "돌아가기", 1)}`, {ok: () => { k.depth = f; advSave(); go() }, go})
    }

    /* ----- 다음 할 일: 큰 단추 하나 ----- */
    var STLV = [1, 3, 6, 11, 16];     // 서리 몇 층쯤에서 이야기 몇 막을 권할까
    function nextDo() {
        if (!ST().on) return {t: "마지막 마을에서 눈을 뜹니다", s: "이야기를 시작합니다", go: stOpen};
        let a = ST().act.ice, q = stNext1(), mx = AD.mx.c || 1, nb = T.bag.filter(advNow).length;
        if (q && a < 5 && mx >= STLV[a]) return {t: q.t, s: "이야기", go: stOpen};
        if (nb >= 2 && T.lv > 1) return {t: "더 좋은 장비 입기", s: `가방에 지금 것보다 좋은 장비가 ${nb}개 있습니다`, go: () => { advOpen(); FL.g = "rec"; Ic() }};
        for (let x of NXT) { let r = x(); if (r) return r }
        // 지금 무대에서 아직 못 깬 층이 할 만하면 그 층, 모자라면 알맞은 층에서 장비 모으기
        let zs = [k.zone, ...ZK.filter(z => z !== k.zone)]; for (let z of zs) { let d = AD.mx[z] || 1; if (clr(z, LASTF)) continue; if (canAuto(d, z) && !stLock(d, z)) return {t: `${STG[z].n} ${d}층`, s: `아직 정복하지 못한 층입니다 · 권장 ${bigN(reqAt(d, z))}`, go: () => trialGo(z, d)} }
        if (q && a < 5) return {t: q.t, s: "이야기", go: stOpen};
        let z = k.zone, f = recF(z); return {t: `${STG[z].n} ${f}층에서 장비 모으기`, s: AD.mx[z] > f && pwWhy(reqAt(f + 1, z)) ? `${f + 1}층에 가려면 ${pwWhy(reqAt(f + 1, z))}` : "좋은 장비를 모아 봅시다", go: () => trialGo(z, f)}
    }
    var NXT = [];      // 다른 기능이 권할 일을 끼워 넣는 곳

    /* ----- 홈 · 도전 · 더보기 ----- */
    var tile = (a, t, s, im, u) => `<button class="mode" data-hb="${a}" style="background-image:url(${im})"><b>${t}</b>${s ? `<small>${s}</small>` : ""}${u ? `<u>${u}</u>` : ""}</button>`, mailN = () => (AD.mail.n || []).length + (AD.mail.h || []).length;
    // 도전 목록: {id, n 이름, d 설명, lv 열리는 레벨, im 그림, go}
    var CHL = [
        {id: "story", n: "이야기", d: () => (q => q ? q.t : "서리의 성채를 마쳤습니다")(ST().on ? stNext1() : {t: "마지막 마을에서 눈을 뜹니다"}), lv: 1, im: "bg_v", go: () => stOpen()},
        {id: "trial", n: "시련", d: () => `${Zn0().n} ${k.depth}층 · 무대와 층 고르기`, lv: 1, im: () => "bg_" + k.zone + "0", go: () => advMenu("zones")},
        {id: "raid", n: "보스 토벌", d: () => "이겨 본 보스에게 바로 갑니다. 빠를수록 상이 좋습니다", lv: 10, im: "b_c", go: () => advMenu("raid")},
        {id: "tr", n: "훈련장", d: () => (r => r ? `내 최고 화력 초당 ${r.toLocaleString()}` : "30초 동안 때려 진짜 화력을 잽니다")(trB(0).b), lv: 1, im: "bg_s2", go: () => advMenu("tr")}
    ];
    var CHO = ["story", "trial", "exp", "raid", "hunt", "myth", "rift", "tr"];      // 모드 화면에 놓는 차례
    var MOR = [
        {id: "mail", n: "우편함 · 선물", u: mailN, go: () => advMenu("mail")}, {id: "book", n: "장비 도감", go: () => openTab("book")}, {id: "shop", n: "상점", go: () => openTab("shop")}, {id: "note", n: "모험가의 수첩", go: () => advMenu("note")}, {id: "conf", n: "설정", go: () => openTab("conf")}, {id: "who", n: "다른 사람으로 하기", go: () => advMenu("names")}
    ];
    function openTab(t) { advOpen(); if (["bag", "stat", "skill", "gem"].includes(t)) advCh = t; advTab = t; Ic(); Dt("pane").scrollTop = 0 }
    function hubView(v) {
        let bk = a => "";
        let who = `${AD.ext.ti ? `<i class="ttl">${advEsc(AD.ext.ti)}</i> ` : ""}<b>${advEsc(AD.name)}</b>`;
        // 첫 화면: 내 캐릭터 셋. 누르면 그 캐릭터로 바로 들어간다
        if (v === "home") return `<p class="mt">${who}, 누구로 할까요?</p><div class="pk3">${RING.map(c => { let l = clsLv(c), p = !l ? 0 : c === T.cls ? ne.pw : altSt(c).pw; return `<button data-sw="${c}" class="${c === T.cls ? "on" : ""}"><span><b>${CLS[c].n}</b><small>${l ? `레벨 ${l}` : "새로 시작"}</small><em>${l ? `전투력 ${bigN(p)}` : CLS[c].d.split(/[.,]/)[0]}</em></span></button>` }).join("")}</div><p class="pk0">캐릭터를 누르면 들어갑니다</p>`;
        // 모드 화면: 맨 위 한 칸이 이어 하기, 아래는 모두 같은 크기
        if (v === "chal") {
            let q = nextDo(), L = [...CHL].sort((a, b) => CHO.indexOf(a.id) - CHO.indexOf(b.id));
            return `<div class="md0"><p>${who} · ${CLS[T.cls].n} 레벨 ${T.lv}</p><p>전투력 <b>${bigN(ne.pw)}</b><small class="pwS">${pwSum()}</small></p></div><button class="nx1" data-hb="next"><small>이어 하기</small><b>${q.t}</b><em>${q.s}</em></button><div class="chl big">${L.map(c => { let lk = T.lv < c.lv || c.lk && c.lk(), u = c.u && !lk ? c.u() : 0; return `<button class="mode${lk ? " lk" : ""}" data-hb="c:${c.id}"${lk ? " disabled" : ""} style="background-image:url(${aURL(typeof c.im === "function" ? c.im() : c.im)})"><b>${c.n}</b><small>${T.lv < c.lv ? `레벨 ${c.lv}에 열립니다` : lk || c.d()}</small>${MRW[c.id] && !lk ? `<small class="rw">얻는 것: ${MRW[c.id]}</small>` : ""}${u ? `<u>${u}</u>` : ""}</button>` }).join("")}</div><div class="hb5"><button data-hb="hero"><b>영웅</b></button><button data-hb="bag"><b>가방</b>${T.bag.some(advBest) ? "<u>▲</u>" : ""}</button><button data-hb="pet"><b>펫</b>${petTodo() ? "<u>▲</u>" : ""}</button><button data-hb="m:mail"><b>우편함</b>${mailN() ? `<u>${mailN()}</u>` : ""}</button><button data-hb="more"><b>더보기</b>${acN() ? `<u>${acN()}</u>` : ""}</button></div>`
        }
        if (v === "more") return `<p class="mt"><b>더보기</b></p><div class="mor">${MOR.map(m => { let u = m.u && m.u(); return `<button class="btn q" data-hb="m:${m.id}">${m.n}${u ? ` <u>${u}</u>` : ""}</button>` }).join("")}</div>${bk("home")}`;
        if (v === "raid") return raidView() + bk("hunt");
        if (v === "tr") { let r = trB(0), b = trB(1); return `<p class="mt"><b>훈련장</b></p><p class="mt">허수아비를 30초 동안 때려 초당 피해를 잽니다. 장비나 스킬을 바꾼 뒤 다시 재면 정말 세졌는지 알 수 있습니다. 허수아비는 반격하지 않습니다.</p><div class="trr">${[["보통 적", r], ["보스", b]].map(([t, x]) => `<p>${t}<b>${x.b ? x.b.toLocaleString() : "아직"}</b><small>${x.l ? "지난번 " + x.l.toLocaleString() : ""}</small></p>`).join("")}</div><div class="r2"><button class="btn" data-hb="tr0">보통 적으로 재기</button><button class="btn" data-hb="tr1">보스로 재기</button></div>${bk("chal")}` }
        if (v === "note") return `<p class="mt"><b>모험가의 수첩</b> · 궁금한 것을 누르세요</p><div class="mor nt">${NOTE.map((n, i) => `<button class="btn q" data-hb="n:${i}">${n[0]}</button>`).join("")}</div>${bk("more")}`;
        for (let f of HVW) { let h = f(v, bk); if (h) return h } return ""
    }
    var HVW = [], HACT = {};    // 2차 기능이 화면과 단추를 끼워 넣는 곳
    Dt("mbox").addEventListener("click", e => {
        let b = e.target.closest("[data-hb]"); if (!b || b.disabled) return; let a = b.dataset.hb; ee("click"); if (["home", "chal", "more", "hunt"].includes(a)) return advMenu(a); if (a === "next") { Cn.start(); return nextDo().go() }
        if (a === "hero") return openTab("stat"); if (a === "bag") return openTab("bag"); if (a === "pet") return openTab("pet"); if (a === "tr0" || a === "tr1") return trGo(a === "tr1");
        let [p, id] = a.split(":"); if (p === "c") return CHL.find(x => x.id === id).go(); if (p === "m") return MOR.find(x => x.id === id).go(); if (p === "n") return noteOpen(+id); if (p === "r") { let [z, d] = id.split("."); return raidGo(z, +d) } HACT[p] && HACT[p](id, b)
    });

    /* ----- 특별한 판(훈련장·보스 토벌): 사냥 지도를 그대로 쓰되 방을 비운다. 끝나면 원래 무대와 층으로 돌아간다 ----- */
    var XT = () => AD.ext, trB = b => ((XT().tr || {})[T.cls + (b ? 1 : 0)]) || {b: 0, l: 0};
    function spGo(kind, z, d) { Cn.start(); Vm(); stHide(); stOn = 0; let h = k.hd || [k.zone, k.depth]; if (k.mode !== "menu") goHome(1); tryOff(); k.hd = h; k.sp = kind; k.zone = z; k.depth = d; k.sr = SPQ[kind] ? SPQ[kind](z, d) : 0; advSetAuto(!1); goFloor(d) }
    var SPM = {tr: 1};          // 싸움 방이 하나도 없는 판
    var SPQ = {}, SPX = {}, SPH = {};      // 특별한 판마다: 권장 전투력, 지도 손보기, 화면 위 글
    function spMap() { if (SPX[k.sp]) return SPX[k.sp](); for (let m of MAP.rooms) { m.chest = 0; m.goblin = 0; if (m.kind === "boss" && !SPM[k.sp]) { m.waves = [["boss"]]; continue } m.clear = 1; m.on = 0; m.seen = m.known = 1 } }
    function spStart() {
        if (k.sp === "tr") return trStart(); if (k.sp === "raid") { let a = MAP.last, B = MAP.boss, d = Math.hypot(B.r - a.r, B.u - a.u) || 1, p = tn(a.r, a.u); T.x = p.x; T.z = p.z; k.room = a.id; qe.set(T.x, 0, T.z); oo(bossNm(k.zone, k.depth), "앞으로 가면 싸움이 시작됩니다", 2400); io("보스에게 가세요") }
        SPS[k.sp] && SPS[k.sp]()
    }
    var SPS = {}, SPT = {};
    function spTick(i) { if (k.sp === "tr") trTick(i); SPT[k.sp] && SPT[k.sp](i) }

    /* ----- 훈련장 ----- */
    var TR = null, TRSEC = 30;
    function trGo(boss) { TR = {boss: boss ? 1 : 0, t: 0, on: 0, m: null}; spGo("tr", k.zone, 1) }
    function trStart() { let p = tn(MAP.start.r, MAP.start.u + 1.5); if (!TR) TR = {boss: 0}; TR.t = 0; TR.on = 0; let m = Qf(TR.boss ? "golem" : "warrior", p.x, p.z); if (!m) return; Object.assign(m, {dum: 1, hp: 1e12, max: 1e12, hx: m.x, hz: m.z, nm: TR.boss ? "보스 허수아비" : "허수아비", af: null, sh: 0}); TR.m = m; oo("훈련장", "때리기 시작하면 30초를 잽니다", 2600); io("허수아비를 때리세요. 자동 사냥도 됩니다") }
    function dumT(n) { n.x = n.hx; n.z = n.hz; n.kx = n.kz = n.stun = 0; n.slow = 0; if (n.st === "spawn") { if (n.t > n.spawnD) n.st = "chase"; return } n.st = "chase"; n.a.play("Idle_Combat", {ts: .3}) }
    function trTick(i) {
        let m = TR && TR.m; if (!m || TR.end) return; let d = m.max - m.hp; if (!TR.on) { if (d > 0) TR.on = 1; else return } TR.t += i; io(`남은 시간 ${Math.max(0, Math.ceil(TRSEC - TR.t))}초 · 초당 ${Math.round(d / Math.max(1, TR.t)).toLocaleString()}`);
        if (TR.t < TRSEC) return; TR.end = 1; let v = Math.round(d / TR.t), key = T.cls + TR.boss, R = XT().tr = XT().tr || {}, o = R[key] || {b: 0, l: 0}, up = o.l ? Math.round((v / o.l - 1) * 100) : 0; R[key] = {b: Math.max(o.b, v), l: v}; advSetAuto(!1); advSave(); ee(v > o.b ? "legend" : "level");
        gDlg(`<h3>초당 피해 ${v.toLocaleString()}</h3><p>${v > o.b ? o.b ? "내 최고 기록입니다!" : "첫 기록입니다." : `내 최고 기록은 ${o.b.toLocaleString()}입니다.`}${o.l ? ` 지난번보다 <b class="${up >= 0 ? "up" : "dn"}">${up >= 0 ? "+" : "−"}${Math.abs(up)}%</b>` : ""}</p><p class="none">치명타 운에 따라 5%쯤은 늘 달라집니다.</p>${gB("re", "한 번 더")}${gB("bag", "장비 바꾸기", 1)}${gB("x", "나가기", 1)}`, {re: () => trGo(TR.boss), bag: () => { goHome(1); openTab("bag") }, x: () => { goHome(1); advMenu("tr") }})
    }

    /* ----- 보스 토벌 ----- */
    var RGR = [["S", 40], ["A", 70], ["B", 120], ["C", 1e9]], rGr = t => RGR.findIndex(x => t <= x[1]), rdR = (z, d) => (XT().rd || {})[z + d], mmss = t => t < 60 ? t.toFixed(1) + "초" : `${t / 60 | 0}분 ${Math.round(t % 60)}초`;
    function raidL(z) { let L = Array.from({length: LASTF / 5}, (_, i) => i * 5 + 5).filter(d => clr(z, d)), m = clr(z, LASTF) ? LASTF : (AD.mx[z] || 1) - 1; if (m > 0 && !L.includes(m)) L.push(m); return L }
    function raidView() {
        let H = ZK.map(z => { let L = raidL(z).slice(-8); return L.length ? `<h4>${STG[z].n}</h4><div class="rdl">${L.map(d => { let r = rdR(z, d), ok = canAuto(d, z); return `<button data-hb="r:${z}.${d}" style="background-image:url(${aURL("b_" + z)})"><b>${bossNm(z, d)}</b><small>${d}층 · 권장 <i class="${ok ? "up" : "dn"}">${bigN(reqAt(d, z))}</i></small><em>${r ? `<strong class="g${r.g}">${RGR[r.g][0]}</strong> ${mmss(r.t)}` : "기록 없음"}</em></button>` }).join("")}</div>` : "" }).join("");
        return `<p class="mt"><b>보스 토벌</b> · 내 전투력 ${bigN(ne.pw)}</p><p class="mt">보스가 나타난 때부터 시간을 잽니다. 40초 안이면 S, 70초 A, 2분 B. 새 등급을 처음 얻을 때마다 상을 받고, 잡을 때마다 세트 조각과 전리품이 나옵니다.</p>${H || '<p class="mt">아직 이긴 보스가 없습니다. 시련에서 먼저 이긴 보스가 여기에 나옵니다.</p>'}`
    }
    function raidGo(z, d) { let go = () => spGo("raid", z, d); if (ne.pw >= reqAt(d, z) * .75) return go(); gDlg(`<h3>${bossNm(z, d)}</h3><p>권장 전투력 <b>${bigN(reqAt(d, z))}</b>, 지금은 <b class="dn">${bigN(ne.pw)}</b>입니다. 이기기 어렵습니다.</p>${gB("go", "그래도 도전하기")}${gB("x", "돌아가기", 1)}`, {go}) }
    function raidEnd(i) {
        let t = Math.max(1, k.play - k.bt), g = rGr(t), z = k.zone, d = k.depth, R = XT().rd = XT().rd || {}, o = R[z + d], og = o ? o.bg ?? o.g : 4, L = [advDrop("boss", 1)], got = []; if (Math.random() < .4) L.push(...bossRare());
        for (let x of L) Jr(x, i.x, i.z); for (let n = 0; n < 4; n++) Zn.push(ga({gold: gold(50)}, i.x, i.z)); Zn.push(ga({stone: 4}, i.x, i.z));
        if (DD() >= RARE) { let n = [6, 5, 4, 3][g]; AD.mat.spc = (AD.mat.spc || 0) + n; got.push(`세트 조각 ${n}개`) }
        // 새 등급을 처음 얻으면 건너뛴 등급의 상까지 모두 준다
        if (g < og) { let n = og - g, gg = n * d * 120, gs = n * (4 + d); k.gold += gg; AD.stone += gs; got.push(`금화 ${gg.toLocaleString()}`, `강화석 ${gs}개`); if (g < 2) { let q = um(Object.keys(GEM)) + (d >= 20 ? 3 : d >= 10 ? 2 : 1); AD.gem[q] = (AD.gem[q] || 0) + 1; got.push(gemN(q)) } }
        R[z + d] = {t: o ? Math.min(o.t, +t.toFixed(1)) : +t.toFixed(1), g: Math.min(g, og)}; for (let f of RDX) f(z, d, g, og, got); advSave(); bagDirty = 1; io("전리품을 챙기세요"); oo(`${RGR[g][0]} 등급`, mmss(t), 2600); ee("legend"); let best = !o || t < o.t;
        da(2.6, () => { for (let n of Zn) n.mag = !0 }); da(4, function f() { if (k.mode !== "play" || T.st === "dead") return da(.5, f); let L2 = raidL(z), nx = L2.sort((a, b) => a - b).find(x => x > d); gDlg(`<h3 class="rg g${g}">${RGR[g][0]}</h3><h3>${mmss(t)}${best ? " · 새 기록" : ""}</h3><p>${bossNm(z, d)}${o ? ` · 전 기록 ${mmss(o.t)}` : ""}</p>${got.length ? `<p class="gt">${got.join(" · ")}</p>` : ""}${g ? `<p class="none">${RGR[g - 1][1]}초 안에 잡으면 ${RGR[g - 1][0]} 등급입니다.</p>` : ""}${gB("re", "한 번 더")}${nx ? gB("nx", `${nx}층 보스에게`, 1) : ""}${gB("x", "나가기", 1)}`, {re: () => spGo("raid", z, d), nx: () => raidGo(z, nx), x: () => { goHome(1); advMenu("raid") }}) })
    }
    var RDX = [];

    /* ----- 막 끝 상 받는 화면 ----- */
    function actWin(z, a, first) {
        let id = T.cls + "_" + z + a, p = first && (AD.mail.n || []).find(x => x.id === id), A = STA[z][a], ex = first && z === "c" ? {1: "시련의 서리 21층이 열렸습니다", 2: "시련의 서리 26층이 열렸습니다", 4: "유물 「얼음 심장」을 얻었습니다"}[a] : "", nx = STA[z][a + 1];
        gDlg(`<div class="awp" style="background-image:url(${aURL(A.bg)})"><small>${a + 1}막을 마쳤습니다</small><h3>${A.n}</h3></div>${p ? `<p>${p.t}</p><p class="gt">금화 ${p.g.toLocaleString()} · 강화석 ${p.s}개</p>` : ""}${ex ? `<p class="gt">${ex}</p>` : ""}${nx ? `<p class="none">다음은 ${a + 2}막 「${nx.n}」입니다. 마을 사람들이 할 말이 생겼을지도 모릅니다.</p>` : ""}${gB("ok", p ? "받기" : "마을로")}`, {ok: () => { if (p && AD.mail.n.includes(p)) { AD.mail.n = AD.mail.n.filter(x => x !== p); k.gold += p.g; AD.stone += p.s; uo(); advSave(); ee("legend"); stToast(`금화 ${p.g.toLocaleString()}, 강화석 ${p.s}개를 받았습니다`) } }}); ee("legend")
    }

    /* ----- 추천 스킬: 열린 스킬 가운데 전투력이 가장 높은 넷 ----- */
    function skBest() {
        let S = SK[T.cls].map((s, i) => i).filter(i => T.lv >= SK[T.cls][i].lv), L = AD.sl[T.cls], o = [...L], bp = -1, best = o, n = S.length; if (n <= SKSLOT) best = [0, 1, 2, 3].map(i => S[i] ?? -1);
        else for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) for (let c = b + 1; c < n; c++) for (let d = c + 1; d < n; d++) { L.splice(0, 4, S[a], S[b], S[c], S[d]); let p = advStat(T.eq).pw; if (p > bp) bp = p, best = [...L] }
        let same = [...best].sort().join() === [...o].sort().join(); L.splice(0, 4, ...(same ? o : best)); skBtns(); ne = advStat(T.eq); bagDirty = 1; Ic(); uo(); advSave(); advNote(same ? "지금 스킬이 가장 좋습니다" : "추천 스킬로 바꿨습니다")
    }

    /* ----- 재료: 어디서 나오고 어디에 쓰나 ----- */
    var MINF = {
        stone: ["강화석", "모든 적과 상자, 장비 분해에서 나옵니다. 보스 토벌에서 새 등급을 얻을 때도 많이 줍니다.", "장비를 강화할 때 씁니다.", ["보스 토벌", () => advMenu(T.lv < 10 ? "chal" : "raid")]],
        gem: ["보석", "정예와 보스, 상자에서 나옵니다.", "장비의 빈자리에 박습니다. 무기, 방어구, 장신구마다 효과가 다르고 언제든 공짜로 뺄 수 있습니다.", ["보석 보기", () => openTab("gem")]],
        spc: ["세트 조각", `난이도가 오른 층(서리 ${RARE}층부터)의 보스가 줍니다. 보스 토벌에서도 나옵니다.`, "30개를 모으면 내 직업 세트 장비 하나로 바꿉니다.", ["보스 토벌", () => advMenu(T.lv < 10 ? "chal" : "raid")]]
    };
    function matInfo(m) { let x = MINF[m]; if (!x) return; gDlg(`<h3>${x[0]}</h3><h4>어디서 나오나</h4><p>${x[1]}</p><h4>어디에 쓰나</h4><p>${x[2]}</p>${x[3] ? gB("go", x[3][0] + "로 바로 가기") : ""}${gB("x", "닫기", 1)}`, {go: () => { if (k.mode === "bag") { if (advRet === "play" && x[3][0] !== "보석 보기") return advNote("이 층을 끝내고 첫 화면에서 갈 수 있습니다"); if (x[3][0] !== "보석 보기") advClose() } if (x[3][0] === "보석 보기" && k.mode === "bag") { advTab = advCh = "gem"; return Ic() } x[3][1]() }}) }

    /* ----- 모험가의 수첩: 안내를 다시 본다 ----- */
    var NOTE = [
        ["움직이기와 싸우기", "왼쪽을 밀면 걷고, 오른쪽 큰 단추로 때립니다. 화살표 단추는 구르기입니다. 구르는 동안에는 맞지 않습니다. 물약은 생명력을 채우고, 아홉 개까지 듭니다. 바닥에 빛나는 자리가 생기면 그 자리에서 나오세요."],
        ["자동 사냥", "내 전투력이 그 층의 권장 전투력을 넘으면 자동 사냥을 켤 수 있습니다. 이기면 할 만한 층까지 스스로 내려갑니다. 두 번 지면 한 층 올라가서 사냥합니다."],
        ["전투력", "공격과 생존을 더한 값입니다. 공격력, 치명타, 공격 속도가 공격을, 생명력, 방어력, 저항이 생존을 올립니다. 층마다 필요한 생존도 있습니다. 능력치 칸에서 무엇을 올리면 얼마나 오르는지 볼 수 있습니다."],
        ["장비 등급", "노멀, 매직, 유니크, 에픽, 세트가 있습니다. 에픽은 눈에 보이는 특별한 효과가 있고, 세트는 둘, 넷, 여섯을 모을 때마다 효과가 붙습니다. 여섯을 다 입으면 스킬을 쓸 때 세트의 힘이 터집니다. 장비는 레벨 단계마다 크게 세집니다. 옛 에픽보다 새 유니크가 나을 때도 있습니다."],
        ["강화", "+10까지는 거의 바로 되고, 그 위는 실패할 때마다 게이지가 찹니다. 다 차면 반드시 됩니다. 장비는 부서지거나 내려가지 않습니다. 강화는 새 장비로 이어지지 않으니, 오래 쓸 장비에 쓰세요."],
        ["에픽 효과 바꾸기", "에픽 장비의 특별한 효과를 다른 효과로 바꿀 수 있습니다. 가방에서 에픽을 누르고 '효과 바꾸기'를 고르세요. 한 번이라도 얻어 본, 같은 부위의 에픽 효과만 나옵니다. 장비 하나에 효과는 하나이고 원래 효과는 사라집니다. 에픽 정수 다섯 개가 들고, 정수는 쓰지 않는 에픽이나 세트를 분해하면 나옵니다."],
        ["달리기 스킬", "레벨 15에 열립니다. 전사는 달리며 베고, 마법사는 연달아 건너뛰고, 궁수는 달리면서 쏩니다. 적을 쓰러뜨릴 때마다 더 오래 가서, 방에서 방으로 이어 달릴 수 있습니다. 자동 사냥도 알아서 씁니다."],
        ["갈 곳 고르기와 뒤로", "캐릭터를 고르면 갈 곳이 모두 큰 칸으로 나옵니다. 맨 위 칸은 하던 곳으로 바로 갑니다. 어느 화면에서든 왼쪽 위 뒤로 단추나 휴대폰의 뒤로 가기로 한 단계씩 돌아갑니다."],
        ["보석", "언제든 공짜로 뺄 수 있습니다. 분해해도 돌아옵니다. 같은 보석 셋을 합치면 한 단계 오릅니다. 무기, 방어구, 장신구에서 효과가 다릅니다. 높은 단계일수록 훨씬 크게 오르니 합쳐서 쓰세요."],
        ["가방 정리", "직업마다 200칸입니다. 자동 정리는 잠근 것, 강화한 것, 보석 박은 것, 지금보다 좋은 것을 남깁니다. 잘못 정리했으면 되돌리기를 누르세요. 가방이 꽉 차면 가장 나쁜 것부터 분해하고, 버릴 것이 없으면 우편함에 맡깁니다."],
        ["보관함", "장비를 눌러 보관함에 넣으면 세 직업이 같이 씁니다. 재료 묶음에서 꺼냅니다."],
        ["스킬", "레벨이 오르면 스킬이 열립니다. 넷을 골라 끼웁니다. 레벨 45, 60, 75, 90에 큰 스킬이 하나씩 열립니다. 고르기 어려우면 추천 스킬을 누르세요."],
        ["펫", "알을 주워 사냥하면 부화합니다. 펫은 떨어진 것을 대신 줍고 능력치를 줍니다."],
        ["무대와 층", "서리, 화염, 폭풍, 역병 네 무대가 100층씩 있습니다. 열 층마다 관문이 있어 한 번만 부활하고, 오래 끌면 보스가 광폭해집니다. 내가 훨씬 세면 층을 건너뜁니다. 100층은 스스로 싸워야 합니다. 무대마다 잘 나오는 부위와 세트가 다릅니다. 권장 전투력보다 많이 모자라면 들어가기 전에 알려 줍니다."],
        ["훈련장", "30초 동안 허수아비를 때려 초당 피해를 잽니다. 장비를 바꾼 뒤 정말 세졌는지 볼 때 씁니다."],
        ["보스 토벌", "이겨 본 보스에게 바로 갑니다. 40초 안이면 S 등급입니다. 새 등급을 처음 얻을 때마다 상이 있고, 횟수 제한은 없습니다."]
    ];
    function noteOpen(i) { let n = NOTE[i]; gDlg(`<h3>${n[0]}</h3><p>${n[1]}</p>${gB("x", "닫기", 1)}`) }
    var noteFor = t => gDlg(`<h3>모험가의 수첩</h3><div class="mor">${NOTE.map((n, i) => `<button class="btn q" data-gx="${i}">${n[0]}</button>`).join("")}</div>${gB("x", "닫기", 1)}`, {pick: i => noteOpen(+i)});

    /* ===== 안내: 필요한 순간에 하나씩. 누를 곳만 빛난다. 건너뛸 수 있고 이름마다 한 번만 =====
       단계 = {w 말하는 사람, t 말, el 빛낼 곳, ok 넘어갈 조건(없으면 '알겠습니다'), run 시작할 때 할 일} */
    var TU = null, tuT = 0;
    function tuRun(id, S) { if (!AD.name || AD.tut[id] || TU) return !1; TU = {id, S, i: 0}; tuShow(); return !0 }
    function tuShow() { let s = TU.S[TU.i]; if (!s) return tuEnd(); s.run && s.run(); TU.t = performance.now(); let P = STW[s.w || "e"], n = Dt("tu"); n.innerHTML = `<i style="background-image:url(${aURL(P[1])})"></i><div><b>${P[0]}</b><p>${typeof s.t === "function" ? s.t() : s.t}</p><div>${s.ok ? "" : '<button class="btn" data-u="ok">알겠습니다</button>'}<button class="ln" data-u="skip">안내 끄기</button></div></div>`; n.hidden = !1; tuPos() }
    function tuEnd() { if (!TU) return; let e = TU.end; AD.tut[TU.id] = 1; TU = null; Dt("tu").hidden = Dt("tuR").hidden = !0; advSave(); e && e() }
    function tuPos() {
        let s = TU && TU.S[TU.i], R = Dt("tuR"), n = Dt("tu"); if (!s) return; let el = s.el && s.el(), r = el && el.getBoundingClientRect(); if (r && r.width > 4) { R.hidden = !1; R.style.cssText = `left:${r.left - 6}px;top:${r.top - 6}px;width:${r.width + 12}px;height:${r.height + 12}px` } else R.hidden = !0;
        n.className = (r && r.top + r.height / 2 > innerHeight * .5 || k.mode === "play" && !r ? "tp" : "bt") + (innerWidth > innerHeight && r && r.left + r.width / 2 > innerWidth / 2 ? " lf" : "")
    }
    Dt("tu").addEventListener("click", e => { let b = e.target.closest("[data-u]"); if (!b || !TU) return; ee("click"); if (b.dataset.u === "skip") return tuEnd(); TU.i++; tuShow() });
    var qSel = s => document.querySelector(s), newB = () => !AD.tut.old;
    // 안내가 열려 있을 때와 새로 열 때를 살핀다
    setInterval(() => {
        if (!AD.name || document.hidden || SY || !Dt("gd").hidden || !Dt("brag").hidden) { if (TU) Dt("tu").hidden = Dt("tuR").hidden = !0; return }
        if (TU) { let s = TU.S[TU.i], away = TU.S.m && !TU.S.m.includes(k.mode); if (away && performance.now() - TU.t > 1500) { TU = null; Dt("tu").hidden = Dt("tuR").hidden = !0; return } Dt("tu").hidden = !1; if (s.ok && s.ok()) TU.i++, tuShow(); else tuPos(); return }
        tuCheck()
    }, 250);
    var TUX = [];
    function tuCheck() {
        let t = AD.tut, home = k.mode === "menu" && AD.view === "chal" && Dt("stn").hidden, play = k.mode === "play" && T.st !== "dead", nw = newB(), M = (S, m) => (S.m = m, S);
        if (home && t.old && !t.n1) { t.n1 = 1; advSave(); return gDlg(`<h3>크게 바뀌었습니다</h3><p>레벨, 진행, 금화, 재료, 장비는 모두 그대로입니다. 장비는 새 규칙의 같은 등급으로 바뀌었습니다.</p><ul><li><b>전투력 계산</b>이 바뀌어 숫자가 작아 보입니다. 권장 전투력도 같이 바뀌었으니 약해진 것이 아닙니다.</li><li><b>강화</b>는 내려가거나 부서지지 않습니다. 실패하면 게이지가 찹니다.</li><li><b>보석</b>은 언제든 공짜로 뺍니다.</li><li><b>가방</b>이 200칸이 되고 묶음으로 나뉘었습니다. 보관함은 세 직업이 같이 씁니다.</li><li>캐릭터를 고르면 나오는 화면에 <b>훈련장과 보스 토벌</b>이 생겼습니다.</li></ul><p class="none">자세한 것은 더보기의 '모험가의 수첩'에 있습니다.</p>${gB("x", "알겠습니다")}`) }
        if (play && nw && !t.first && !k.sp) { let x0 = T.x, z0 = T.z, k0 = k.kills; return tuRun("first", M([
            {t: "왼쪽을 손가락으로 밀면 걸어요. 앞으로 가 보세요.", ok: () => Math.hypot(T.x - x0, T.z - z0) > 3.5},
            {t: "큰 단추를 누르고 있으면 계속 때려요. 하나만 쓰러뜨려 볼까요.", el: () => Dt("b_atk"), ok: () => k.kills > k0},
            {t: "이건 스킬이에요. 적이 모였을 때 누르세요.", el: () => Dt("b_s0"), ok: () => T.cd.s0 > 0},
            {t: "다치면 물약을 누르세요. 화살표는 구르기예요. 구르는 동안에는 맞지 않아요.", el: () => Dt("b_pot")}], ["play", "story", "qm"])) }
        if (play && nw && !t.gear && !Dt("off").hidden && !Dt("offY").dataset.on) { Am = 30; return tuRun("gear", M([{t: "지금 것보다 좋은 장비예요. 장착을 누르면 바로 입어요.", el: () => Dt("offY"), ok: () => Dt("off").hidden}], ["play"])) }
        if (play && nw && !t.auto && canAuto(k.depth) && !AD.auto && AD.tot.k > 25 && !k.sp && !Me.some(alive)) return tuRun("auto", M([{t: "이제 이 층은 스스로 싸울 수 있어요. 자동 사냥을 눌러 보세요.", el: () => Dt("autoB"), ok: () => AD.auto}], ["play"]));
        if (home && nw && !t.enh && AD.tot.b >= 1 && T.eq.w && T.eq.w.e < 1) return tuRun("enh", M([
            {w: "mor", t: "첫 보스를 잡았군. 축하로 강화석 열 개를 주지. 무기를 벼려 보게.", run: () => { if (!t.enhG) { t.enhG = 1; AD.stone += 10; k.gold += 500; uo(); advSave() } }},
            {w: "mor", t: "무기를 누르게.", run: () => { AD.ext.fold = 0; openTab("bag") }, el: () => qSel('#dw .cell[data-s="w"]'), ok: () => advSel && advSel.s === "w" && !Dt("tip").hidden},
            {w: "mor", t: "강화를 누르게.", el: () => qSel('#tipB [data-a="en"]'), ok: () => !!qSel('#tipB [data-a="enGo"]')},
            {w: "mor", t: "강화하기를 누르면 된다. 처음 다섯 번은 반드시 성공하지.", el: () => qSel('#tipB [data-a="enGo"]'), ok: () => T.eq.w && T.eq.w.e >= 1},
            {w: "mor", t: "좋군. 실패해도 부서지거나 내려가지 않아. 다만 새 장비로 옮길 수는 없으니, 오래 쓸 것에 쓰게."}], ["menu", "bag"]));
        if (home && nw && !t.gem && gemCount() > 0) { let it = Object.values(T.eq).find(x => x && x.sk > 0 && !x.g.some(Boolean)); if (it) return tuRun("gem", M([
            {w: "mor", t: "보석을 주웠군. 빈자리가 있는 장비에 박을 수 있네.", run: () => { openTab("bag"); advTip(it) }, el: () => qSel('#tipB [data-a="gem"]'), ok: () => !!qSel("#tipB [data-gj]")},
            {w: "mor", t: "아래 보석을 하나 누르게. 바로 박힌다.", el: () => qSel("#tipB [data-gi]"), ok: () => it.g.some(Boolean)},
            {w: "mor", t: "언제든 공짜로 뺄 수 있으니 마음 놓고 쓰게. 장비를 분해해도 보석은 돌아온다."}], ["menu", "bag"])) }
        if (home && !nw && !t.n3) { t.n3 = 1; advSave(); return gDlg(`<h3>새로워진 것</h3><ul><li><b>스킬</b>이 직업마다 열한 개가 되고, 버튼이 넷이 됐습니다. 레벨 20과 35 스킬도 훨씬 세졌습니다.</li><li><b>달리기 스킬</b>이 생겼습니다. 적을 쓰러뜨릴수록 오래 달립니다.</li><li><b>세트 여섯 개</b>를 다 입으면 새 효과가 붙습니다.</li><li><b>에픽 효과</b>를 다른 효과로 바꿀 수 있습니다.</li><li><b>보석</b> 다섯 가지가 모두 세졌습니다.</li><li><b>뒤로 단추</b>는 늘 왼쪽 위에 있습니다.</li></ul>${gB("x", "알겠습니다")}`) }
        if (home && !t.hub && AD.tot.k > 0) return tuRun("hub", M([{t: "맨 위 칸을 누르면 하던 곳으로 바로 가요. 아래 큰 칸에서는 다른 곳을 고를 수 있어요.", el: () => qSel(".nx1")}, {t: "돌아가고 싶으면 언제든 왼쪽 위 뒤로 단추를 누르세요. 휴대폰의 뒤로 가기도 돼요.", el: () => Dt("bk")}], ["menu"]));
        if (home && !t.sk4 && T.lv >= 15) { let has = () => AD.sl[T.cls].includes(6); return tuRun("sk4", M([
            {t: "이제 스킬 버튼이 넷이에요. 새로 열린 달리기 스킬을 눌러서 끼워 보세요.", run: () => { openTab("skill"); setTimeout(() => { let e = qSel('#pane .skl[data-sk="6"]'); e && e.scrollIntoView({block: "center"}) }, 200) }, el: () => Dt("tip").hidden ? qSel('#pane .skl[data-sk="6"]') : qSel("#tipB [data-sp]"), ok: has},
            {t: "잘했어요. 고르기 어려울 때는 추천 스킬을 누르세요. 바꾼 뒤에는 훈련장에서 시험해 볼 수 있어요.", run: () => { let e = qSel('#pane [data-a="skB"]'); e && e.scrollIntoView({block: "center"}) }, el: () => qSel('#pane [data-a="skB"]')}], ["menu", "bag"])) }
        if (play && !t.spd && !CU && AD.sl[T.cls].includes(6) && Me.filter(alive).length > 2) { let j = AD.sl[T.cls].indexOf(6), n = {k: "부딪히는 적을 모두 베며 달려요", m: "연달아 건너뛰며 지나간 자리를 터뜨려요", r: "달리면서도 저절로 쏴요"}[T.cls]; return tuRun("spd", M([{t: `달리기 스킬을 눌러 보세요. ${n}.`, el: () => Dt("b_s" + j), ok: () => T.cd["s" + j] > 0}, {t: "적을 쓰러뜨릴 때마다 더 오래 가요. 끊기기 전에 다음 방으로 달려가 보세요."}], ["play", "story"])) }
        if (home && !t.cx) { let it = SLOTS.map(s => T.eq[s]).find(x => x && x.q === 3 && Object.entries(EP).some(([id, e]) => id !== x.ep && e.s === x.s && AD.got[id] && (!e.c || e.c === T.cls))); if (it) return tuRun("cx", M([
            {w: "mor", t: "에픽을 여럿 만져 봤군. 이제 효과를 옮기는 법을 알려 주지. 연습하라고 에픽 정수 다섯 개를 주겠네.", run: () => { if (!t.cxG) { t.cxG = 1; mAdd("ep", CXN); advSave() } }},
            {w: "mor", t: () => `먼저 「${it.n}」을 누르게.`, run: () => { AD.ext.fold = 0; openTab("bag") }, el: () => qSel(`#dw .cell[data-s="${it.s}"]`), ok: () => advSel && advSel.q === 3 && !Dt("tip").hidden},
            {w: "mor", t: "'효과 바꾸기'를 누르고, 마음에 드는 효과를 하나 고르게. '추천'이 붙은 것이 무난하지.", run: () => { let e = qSel('#tipB [data-a="carve"]'); e && e.scrollIntoView({block: "center"}) }, el: () => qSel('#tipB [data-a="carve"]'), ok: () => Object.values(T.eq).some(x => x && x.cx)},
            {w: "mor", t: "됐네. 장비 이름은 그대로지만 효과가 새것으로 바뀌었어. 원래 효과는 사라졌지만, 정수가 있으면 언제든 되돌릴 수 있네."},
            {w: "mor", t: "정수는 안 쓰는 에픽이나 세트를 분해하면 나오네. 같은 부위끼리만 옮길 수 있고, 한 번이라도 주워 본 에픽만 나온다는 것만 기억하게."}], ["menu", "bag"])) }
        if (home && !t.six && Object.values(T.eq).some(x => x && x.q === 4)) return tuRun("six", M([{w: "mor", t: "세트를 하나 입었군. 같은 세트를 둘, 넷, 여섯 모을 때마다 힘이 붙네. 여섯을 다 입으면 스킬을 쓸 때마다 세트의 힘이 터지지.", el: () => qSel('[data-hb="bag"]')}], ["menu"]));
        if (home && nw && !t.egg && AD.eggs.length) return tuRun("egg", M([{w: "orn", t: "펫 알을 주웠구먼. 품고 사냥하면 부화하네. 얼마나 남았는지는 펫 칸에 나오지.", el: () => qSel('[data-hb="pet"]')}], ["menu"]));
        if (home && nw && !t.pet && AD.pets.length) return tuRun("pet", M([{w: "orn", t: "부화했구먼. 떨어진 것을 대신 주워 주고, 힘도 보태 줄 걸세.", el: () => qSel('[data-hb="pet"]')}], ["menu"]));
        if (home && !t.full && T.bag.length >= bagMax() * .9) return tuRun("full", M([{w: "sil", t: "가방이 거의 찼네요. 자동 정리를 누르면 쓸 것은 남기고 나머지를 분해해요.", run: () => openTab("bag"), el: () => qSel('#pane [data-a="clean"]'), ok: () => !Dt("tip").hidden || T.bag.length < bagMax() * .9}, {w: "sil", t: "'보통'이 무난해요. 잘못했으면 되돌리기를 누르면 돼요."}], ["menu", "bag"]));
        if (home && nw && !t.chal && T.lv >= 10) return tuRun("chal", M([{t: "보스 토벌이 열렸어요. 이겨 본 보스에게 바로 갈 수 있어요.", el: hbEl("c:raid")}], ["menu"]));
        for (let f of TUX) if (f(home, play, t, M)) return
    }
    var SPE = {};
