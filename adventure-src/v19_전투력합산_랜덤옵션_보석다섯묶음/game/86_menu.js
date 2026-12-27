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
        setTimeout(() => AD.name && idleGift(), 0);
        advSave(); let d = advRead(n), raw = advLS.get("adv1:" + n); if (d && d.v === 1 && !advLS.get("adv1bak:" + n)) advLS.set("adv1bak:" + n, raw); if (d && (d.v || 1) < 3 && !advLS.get("adv1bak3:" + n)) advLS.set("adv1bak3:" + n, raw);      // 새 장비 규칙으로 바꾸기 전 원본
        AD.name = ""; advLoad(d || {v: 3, cls}); AD.name = n; let L = advNames().filter(x => x !== n); L.unshift(n); advLS.set("adv1_names", JSON.stringify(L.slice(0, 12))); advSave(); advMenu(giftIn ? "mailG" : cls ? "chal" : "home"); giftFor() && setTimeout(() => { let b = Dt("mTk"); b && giftFor() && b.click() }, 60)
    }
    var pend = "", flT = -1;      // flT: 층 고르기에서 펼친 열 층 묶음 (-1 이면 고른 층이 있는 곳)
    var flN = () => flT < 0 ? (k.depth - 1) / 10 | 0 : flT;
    function advMenu(v, x) {
        let b = Dt("mbox"), H = ""; let v0 = AD.view; AD.view = v; if (v !== v0) flT = -1; Dt("menu").dataset.v = v.startsWith("mail") ? "mail" : v; csSet(); martSet(T.cls);
        // 첫 화면: 게임 시작하기 하나와 설정 (12-26)
        if (v === "start") H = `<div class="st0"><button class="stgo" data-a="names"><span>게임 시작하기</span></button><small>화면을 눌러도 시작합니다</small></div><button class="stset" data-a="gset" aria-label="설정">설정</button><p class="stori">세로·가로 모두 됩니다 · <b>가로 화면을 권장합니다</b></p>`;
        // 캐릭터 고르기: 왼쪽 목록, 오른쪽은 고른 캐릭터의 그림이 크게
        if (v === "names") { let L = advNames(); if (nmSel >= L.length) nmSel = -1; if (nmSel < 0 && L.length) nmSel = 0; martSet(T.cls); H = `${giftIn ? `<p class="mt gin"><b>선물이 도착했습니다</b><br>${L.length ? "받을 사람을 고르세요" : "이 브라우저에는 저장된 캐릭터가 없습니다. 하던 게임이 있으면 그 앱이나 브라우저에서 열어, 우편함에 카톡 글을 붙여 넣으세요."}</p>` : ""}<p class="mt">${L.length ? "캐릭터를 고르세요" : "첫 캐릭터를 만들어 주세요"}</p><div class="nms nl">${L.map((n, i) => { let d = advRead(n) || {}, [c, lv] = topCls(d); return `<button data-ns="${i}" class="${i === nmSel ? "on" : ""}"><img src="${aURL("h_" + c)}" alt=""><span><b>${advEsc(n)}${d.pin ? ' <u>비번</u>' : ""}</b><small>${CLS[c].n} · 레벨 ${lv}${d.pw ? ` · 전투력 ${bigN(+d.pw)}` : ""}</small></span></button>` }).join("")}<button data-a="new" class="nnew"><b>＋ 새 캐릭터 만들기</b></button></div>${L.length ? `<button class="btn big" data-n="${nmSel}">이 캐릭터로 시작</button>` : ""}` }
        if (v === "new") H = `<p class="mt"><b>새 캐릭터 만들기</b></p><form id="nf"><input id="nn" maxlength="8" placeholder="이름 (8자까지)" autocomplete="off" aria-label="새 이름"></form><p class="mt">직업을 고르세요</p><div class="ncl">${RING.map(c => `<button data-nc="${c}" class="${c === ncSel ? "on" : ""}"><img src="${aURL("h_" + c)}" alt=""><span><b>${CLS[c].n}</b><small>${CLS[c].d}</small></span></button>`).join("")}</div><p class="er" id="ner" role="alert"></p><button class="btn big" data-a="mk">이 캐릭터로 시작</button>`;
        if (v === "pin") H = `<p class="mt">${advEsc(x)}, 비번 4자리</p><form id="pf"><input id="pn" type="password" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="비번 4자리"><button class="btn">들어가기</button></form><p class="er" id="ner" role="alert"></p>`;
        if (v === "cls") H = `<p class="mt"><b>${advEsc(pend)}</b>, 누구로 시작할까요?</p><div class="pk3">${RING.map(c => `<button data-cl="${c}"><span><b>${CLS[c].n}</b><small>${CLS[c].d}</small></span></button>`).join("")}</div><p class="pk0">나머지 두 사람도 언제든 키울 수 있습니다</p>`;
        H = H || hubView(v);
        if (v.startsWith("mail")) H = mailView(v, x);
        if (v === "zones") H = `<p class="mt"><b>어디로 갈까요?</b> 내 전투력 ${bigN(ne.pw)}</p><div class="zns">${ZK.map(z => { let S = STG[z], ok = canAuto(1, z); return `<button data-z="${z}" class="z${z}${z === k.zone ? " on" : ""}"><b>${S.n}</b><small>${S.d}</small><em>1층 권장 ${bigN(reqAt(1, z))} <i class="${ok ? "up" : "dn"}">${ok ? "해 볼 만함" : "아직 버거움"}</i> · 최고 ${AD.mx[z]}층</em></button>` }).join("")}</div>`;
        if (v === "zone") { let S = Zn0(), z = k.zone, G = (key, it, at, n) => `<button ${at} class="${AD.got[key] ? "" : "un"}" aria-label="${n}"><span class="cell q${it.q}" style="--q:${rn[it.q].c}">${icItem(it)}</span><small>${n}</small></button>`, eps = Object.entries(EP).filter(([, e]) => e.z === z && (!e.c || e.c === T.cls));
            H = `<div class="zn z${z}"><h2>${S.n}</h2><p>${S.d}</p><p class="zel">${Object.entries(S.el).sort((a, b) => b[1] - a[1]).map(([e, n]) => `<span style="color:#${EL[e].h.toString(16).padStart(6, "0")}">${EL[e].n} ${n}%</span>`).join("")}</p></div><div class="flt" style="display:flex;flex-wrap:wrap;gap:6px;margin:8px 0">${Array.from({length: LASTF / 10}, (_, i) => `<button class="btn${i === flN() ? "" : " q"}" style="flex:1 0 17%;padding:8px 2px${AD.max > i * 10 ? "" : ";opacity:.5"}" data-ft="${i}">${i * 10 + 1}~${i * 10 + 10}</button>`).join("")}</div><div class="fls">${Array.from({length: 10}, (_, i) => { let d = flN() * 10 + i + 1, lk = d > AD.max || stLock(d); return `<button data-fl="${d}" class="${lk ? "lk" : ""}${d === k.depth ? " on" : ""}"${lk ? " disabled" : ""}><b>${d}층${d % 10 ? "" : " 관문"}</b><span>권장 ${bigN(reqAt(d))}</span><em class="${canAuto(d) ? "up" : "dn"}">${stLock(d) ? `이야기 ${stLock(d)}막 후` : lk ? "잠김" : canAuto(d) ? "자동 가능" : "직접만"}</em></button>` }).join("")}</div><button class="btn big" data-a="go">${k.depth}층 입장</button><h4>여기서 잘 나오는 에픽</h4><div class="zit">${eps.map(([id, e]) => G(id, {s: e.s, wt: e.c, q: 3, ep: id}, `data-xe="${id}"`, e.n)).join("")}</div>${SETS.map((s, i) => s.z === z ? `<h4>${s.n} 세트</h4><div class="zit six">${SETSLOTS.map(a => G("s" + i + a, {s: a, q: 4, set: i}, `data-xs="${i}.${a}"`, SETN[a])).join("")}</div>` : "").join("")}<p class="none">흐린 것은 아직 못 얻은 장비입니다. 누르면 옵션이 나옵니다. 다른 에픽과 유니크는 모든 무대에서 나옵니다.</p>` }
        b.innerHTML = H; if (v0 !== v) Dt("menu").scrollTop = 0; bkUp(); let on = b.querySelector(".fls .on"); if (on) { let f = on.parentElement; f.scrollTop = on.offsetTop - f.offsetTop - f.clientHeight / 2 + 22 }
        let nfm = Dt("nf"), pf = Dt("pf");
        if (nfm) nfm.onsubmit = e => { e.preventDefault(); newGo() };
        if (pf) { pf.onsubmit = e => { e.preventDefault(); let d = advRead(x) || {}; if (Dt("pn").value === d.pin) advPickName(x); else Dt("ner").textContent = "비번이 달라요", Dt("pn").value = "" }; Dt("pn").focus() }
    }
    var advTry = n => { let d = advRead(n) || {}; d.pin ? advMenu("pin", n) : advPickName(n) };
    var nmSel = -1, ncSel = "k";
    function newGo() { let n = advEsc(Dt("nn").value).trim().slice(0, 8); if (!n) return Dt("ner").textContent = "이름을 넣어 주세요"; if (advNames().includes(n)) return Dt("ner").textContent = "이미 있는 이름입니다. 캐릭터 고르기에서 골라 주세요"; advPickName(n, ncSel) }
    // 첫 화면 설정: 기기마다 저장되는 소리 크기
    function gsetOpen() { sndLoad(); let R = (a, t) => `<p class="mt">${t}</p><div class="r2">${["끔", "작게", "보통", "크게"].map((x, i) => `<button class="btn${SNDV[a] === i ? "" : " q"}" data-gx="${a}:${i}">${x}</button>`).join("")}</div>`; gDlg(`<h3>설정</h3>${R("mv", "음악 크기")}${R("sv", "효과음 크기")}<p class="none">진동, 화면 방향 같은 다른 설정은 게임에 들어가서 캐릭터 → 설정에 있습니다.</p>${gB("x", "닫기", 1)}`, {pick: v => { let [a, i] = v.split(":"); SNDV[a] = +i; advLS.set("adv1_" + a, +i); sndVol(); ee("item"); gsetOpen() }}) }
    Dt("mbox").addEventListener("click", e => {
        let b = e.target.closest("button"); if (!b) return; let d = b.dataset; if (d.ns !== void 0) { nmSel = +d.ns; return advMenu("names") } if (d.nc) { ncSel = d.nc; let n = Dt("nn") && Dt("nn").value; advMenu("new"); if (n) Dt("nn").value = n; return } if (d.a === "new") { ncSel = "k"; advMenu("new"); return Dt("nn") && Dt("nn").focus() } if (d.a === "mk") return newGo(); if (d.a === "gset") return gsetOpen(); if (d.n) return advTry(advNames()[+d.n]); if (d.cl) return advPickName(pend, d.cl); if (d.sw) { if (d.sw !== T.cls) return swapCls(d.sw); ee("item"); return advMenu("chal") } if (d.ft) { flT = +d.ft; ee("click"); let st = Dt("menu").scrollTop; advMenu("zone"); Dt("menu").scrollTop = st; return } if (d.fl) { k.depth = +d.fl; advSave(); let st = Dt("menu").scrollTop; advMenu("zone"); Dt("menu").scrollTop = st; return } if (d.z) { ee("click"); zonePick(d.z); advSave(); return advMenu("zone") } if (d.xe || d.xs) { Dt("menu").append(Dt("tip")); return codexPick(d) }
        if (["names", "zones", "home", "chal"].includes(d.a)) advMenu(d.a); if (d.a === "eq") advOpen(); if (d.a === "story") return stOpen(); if (d.a === "go") trialGo()
    });
    Dt("tip").addEventListener("click", e => { if (k.mode === "menu" && (e.target.id === "tip" || e.target.closest("#tipX"))) advTip(null) });
    setInterval(() => { k.mode === "play" && advSave() }, 8000); addEventListener("pagehide", advSave);

    Dt("menu").addEventListener("click", e => { if (k.mode === "menu" && AD.view === "start" && !e.target.closest("button,a,input")) { ee("click"); advMenu("names") } });
