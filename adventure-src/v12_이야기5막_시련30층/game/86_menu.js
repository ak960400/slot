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
        AD.name = ""; advLoad(d || {v: 2, cls}); AD.name = n; let L = advNames().filter(x => x !== n); L.unshift(n); advLS.set("adv1_names", JSON.stringify(L.slice(0, 12))); advSave(); advMenu(giftIn ? "mailG" : "home"); giftFor() && setTimeout(() => { let b = Dt("mTk"); b && giftFor() && b.click() }, 60)
    }
    var pend = "", martC = "", martSet = c => { if (!CLS[c]) c = "k"; Dt("mart").firstChild.style.backgroundImage = `url(${aURL("bg_" + k.zone + "0")})`; if (martC === c) return; martC = c; let i = Dt("mart").lastChild, n = i.cloneNode(); n.src = aURL("big_" + c); i.replaceWith(n) };
    function advMenu(v, x) {
        let b = Dt("mbox"), H = ""; AD.view = v; martSet(v === "names" ? (advRead(advNames()[0]) || {}).cls || "k" : v === "pin" ? (advRead(x) || {}).cls || "k" : T.cls);
        if (v === "names") { let L = advNames(); H = `${giftIn ? `<p class="mt gin"><b>선물이 도착했습니다</b><br>${L.length ? "받을 사람을 고르세요" : "이 브라우저에는 저장된 캐릭터가 없습니다. 하던 게임이 있으면 그 앱이나 브라우저에서 열어, 우편함에 카톡 글을 붙여 넣으세요."}</p>` : ""}<p class="mt">${L.length ? "누가 할까요?" : "이름을 넣으면 시작합니다"}</p><div class="nms">${L.map((n, i) => { let d = advRead(n) || {}; return `<button data-n="${i}"><b>${advEsc(n)}</b><small>${CLS[d.cls] ? CLS[d.cls].n : "전사"} · 레벨 ${Math.min(100, advNum(d.lv, 1, 9999, 1))}${d.pin ? " · 비번" : ""}</small></button>` }).join("")}</div><form id="nf"><input id="nn" maxlength="8" placeholder="새 이름" autocomplete="off" aria-label="새 이름"><button class="btn">만들기</button></form><p class="er" id="ner" role="alert"></p>` }
        if (v === "pin") H = `<p class="mt">${advEsc(x)}, 비번 4자리</p><form id="pf"><input id="pn" type="password" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="비번 4자리"><button class="btn">들어가기</button></form><p class="er" id="ner" role="alert"></p><button class="ln" data-a="names">다른 이름으로</button>`;
        if (v === "cls") H = `<p class="mt"><b>${advEsc(pend)}</b>, 직업을 고르세요</p><div class="cls">${Object.keys(CLS).map(c => `<button data-cl="${c}"><img class="pic" src="${aURL("big_" + c)}" alt=""><span><b>${CLS[c].n}</b><small>${CLS[c].d}</small></span></button>`).join("")}</div><button class="ln" data-a="names">뒤로</button>`;
        if (v === "home") H = `<p class="mt"><b>${advEsc(AD.name)}</b> · ${CLS[T.cls].n} 레벨 ${T.lv} · 전투력 ${ne.pw.toLocaleString()}</p><div class="cs">${RING.map(c => `<button data-sw="${c}" class="${c === T.cls ? "on" : ""}" aria-pressed="${c === T.cls}"><img src="${aURL("h_" + c)}" alt=""><b>${CLS[c].n}</b><small>${clsLv(c) ? "레벨 " + clsLv(c) : "새로 시작"}</small></button>`).join("")}</div><div class="duo"><button class="mode mst" data-a="story" style="background-image:url(${aURL("bg_v")})"><b>스토리 모드</b><small>${(q => q ? q.t : "서리의 성채를 마쳤습니다")(ST().on ? stNext1() : {t: "마지막 마을에서 눈을 뜹니다"})}</small></button><button class="mode z${k.zone}" data-a="go"><b>시련 모드</b><small>${Zn0().n} ${k.depth}층 · ${canAuto(k.depth) ? "자동 가능" : "직접 싸우는 층"}</small></button></div><button class="btn q flb" data-a="zones"><b>시련 무대 바꾸기</b><small>서리 · 화염 · 폭풍 · 역병</small></button><div class="r2"><button class="btn q" data-a="eq">가방</button><button class="btn q" data-a="mail">우편함 · 선물${(AD.mail.n || []).length + (AD.mail.h || []).length ? ` <u>${(AD.mail.n || []).length + (AD.mail.h || []).length}</u>` : ""}</button></div><button class="ln" data-a="names">다른 사람으로 하기</button>`;
        if (v.startsWith("mail")) H = mailView(v, x);
        if (v === "zones") H = `<p class="mt"><b>어디로 갈까요?</b> 내 전투력 ${ne.pw.toLocaleString()}</p><div class="zns">${ZK.map(z => { let S = STG[z], ok = canAuto(1, z); return `<button data-z="${z}" class="z${z}${z === k.zone ? " on" : ""}"><b>${S.n}</b><small>${S.d}</small><em>1층 권장 ${reqAt(1, z).toLocaleString()} <i class="${ok ? "up" : "dn"}">${ok ? "해 볼 만함" : "아직 버거움"}</i> · 최고 ${AD.mx[z]}층</em></button>` }).join("")}</div><button class="ln" data-a="home">뒤로</button>`;
        if (v === "zone") { let S = Zn0(), z = k.zone, G = (key, it, at, n) => `<button ${at} class="${AD.got[key] ? "" : "un"}" aria-label="${n}"><span class="cell q${it.q}" style="--q:${rn[it.q].c}">${icItem(it)}</span><small>${n}</small></button>`, eps = Object.entries(EP).filter(([, e]) => e.z === z && (!e.c || e.c === T.cls));
            H = `<div class="zn z${z}"><h2>${S.n}</h2><p>${S.d}</p><p class="zel">${Object.entries(S.el).sort((a, b) => b[1] - a[1]).map(([e, n]) => `<span style="color:#${EL[e].h.toString(16).padStart(6, "0")}">${EL[e].n} ${n}%</span>`).join("")}</p></div><div class="fls">${Array.from({length: LASTF}, (_, i) => { let d = i + 1, lk = d > AD.max || stLock(d); return `<button data-fl="${d}" class="${lk ? "lk" : ""}${d === k.depth ? " on" : ""}"${lk ? " disabled" : ""}><b>${d}층</b><span>권장 ${reqAt(d).toLocaleString()}</span><em class="${canAuto(d) ? "up" : "dn"}">${stLock(d) ? `이야기 ${stLock(d)}막 후` : lk ? "잠김" : canAuto(d) ? "자동 가능" : "직접만"}</em></button>` }).join("")}</div><button class="btn big" data-a="go">${k.depth}층 입장</button><h4>여기서만 나오는 에픽</h4><div class="zit">${eps.map(([id, e]) => G(id, {s: e.s, wt: e.c, q: 3, ep: id}, `data-xe="${id}"`, e.n)).join("")}</div>${SETS.map((s, i) => s.z === z ? `<h4>${s.n} 세트</h4><div class="zit six">${SETSLOTS.map(a => G("s" + i + a, {s: a, q: 4, set: i}, `data-xs="${i}.${a}"`, SETN[a])).join("")}</div>` : "").join("")}<p class="none">흐린 것은 아직 못 얻은 장비입니다. 누르면 옵션이 나옵니다. 다른 에픽과 유니크는 모든 무대에서 나옵니다.</p><button class="ln" data-a="zones">다른 무대 보기</button>` }
        b.innerHTML = H; let on = b.querySelector(".fls .on"); if (on) { let f = on.parentElement; f.scrollTop = on.offsetTop - f.offsetTop - f.clientHeight / 2 + 22 }
        let nf = Dt("nf"), pf = Dt("pf");
        if (nf) nf.onsubmit = e => { e.preventDefault(); let n = advEsc(Dt("nn").value).trim().slice(0, 8); if (!n) return Dt("ner").textContent = "이름을 넣어 주세요"; if (advNames().includes(n)) return advTry(n); pend = n; advMenu("cls") };
        if (pf) { pf.onsubmit = e => { e.preventDefault(); let d = advRead(x) || {}; if (Dt("pn").value === d.pin) advPickName(x); else Dt("ner").textContent = "비번이 달라요", Dt("pn").value = "" }; Dt("pn").focus() }
    }
    var advTry = n => { let d = advRead(n) || {}; d.pin ? advMenu("pin", n) : advPickName(n) };
    Dt("mbox").addEventListener("click", e => {
        let b = e.target.closest("button"); if (!b) return; let d = b.dataset; if (d.n) return advTry(advNames()[+d.n]); if (d.cl) return advPickName(pend, d.cl); if (d.sw) return swapCls(d.sw); if (d.fl) { k.depth = +d.fl; advSave(); let st = Dt("menu").scrollTop; advMenu("zone"); Dt("menu").scrollTop = st; return } if (d.z) { ee("click"); zonePick(d.z); advSave(); return advMenu("zone") } if (d.xe || d.xs) { Dt("menu").append(Dt("tip")); return codexPick(d) }
        if (["names", "zones", "home"].includes(d.a)) advMenu(d.a); if (d.a === "eq") advOpen(); if (d.a === "story") return stOpen(); if (d.a === "go") { stOn = 0; Cn.start(); Vm(); goFloor(k.depth) }
    });
    Dt("tip").addEventListener("click", e => { if (k.mode === "menu" && (e.target.id === "tip" || e.target.closest("#tipX"))) advTip(null) });
    setInterval(() => { k.mode === "play" && advSave() }, 8000); addEventListener("pagehide", advSave);

