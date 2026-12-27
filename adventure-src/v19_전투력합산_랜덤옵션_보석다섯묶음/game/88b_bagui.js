    /* ===== 가방 손질 (12-26): 한 번에 입기(전투력 / 세트 맞춰), 분해 화면, 장비 창 칸 ===== */
    // 입을 조합 계획: set < 0 이면 세트까지 따진 전투력 최고(advBestEq 와 같은 셈), set >= 0 이면 그 세트를 가진 만큼 다 입고 나머지 부위만 전투력으로
    function wearPlan(set) {
        let all = [...Object.values(T.eq), ...T.bag].filter(x => x && usable(x)), pc = new Map(all.map(x => [x, advPw({[x.s]: x})])), top = (s, f) => all.filter(x => x.s === s && f(x)).sort((a, b) => pc.get(b) - pc.get(a))[0] || null;
        let inSet = x => x.q === 4 && x.set === set || x.q === 5 && x.cs === set;
        if (set < 0) {
            let best = {...T.eq}, bp = advPw(best), up = eq => { let p = advPw(eq); if (p > bp) bp = p, best = eq };
            for (let st of [-1, ...new Set(all.filter(x => x.q === 4).map(x => x.set))]) for (let need of st < 0 ? [0] : [2, 4, 6]) { let eq = {}; for (let s of SLOTS) eq[s] = top(s, () => !0); if (st >= 0) { let L = SETSLOTS.map(s => [s, top(s, x => x.q === 4 && x.set === st)]).filter(x => x[1]).sort((a, b) => (pc.get(eq[a[0]]) - pc.get(a[1])) - (pc.get(eq[b[0]]) - pc.get(b[1]))); if (L.length < need) continue; for (let [s, x] of L.slice(0, need)) eq[s] = x } up(eq) }
            for (let r = 0; r < 2; r++) for (let x of all) up({...best, [x.s]: x});
            return best
        }
        let eq = {}, fixed = new Set; for (let s of SLOTS) { let x = top(s, inSet); if (x) eq[s] = x, fixed.add(s); else eq[s] = top(s, () => !0) }
        for (let r = 0; r < 2; r++) for (let x of all) if (!fixed.has(x.s) && advPw({...eq, [x.s]: x}) > advPw(eq)) eq[x.s] = x;
        return eq
    }
    function wearDo(plan) { let n = 0, L = SLOTS.filter(s => plan[s] && plan[s] !== T.eq[s]); if (L.length) setEq(() => { for (let s of L) { let o = T.eq[s]; T.bag = T.bag.filter(x => x !== plan[s]); if (o) T.bag.push(o); T.eq[s] = plan[s]; n++ } }); return n }
    // 내 직업 세트마다 가진 부위 수 (입은 것 + 가방, 신화에 새긴 세트 포함)
    var setOwn = () => SETS.map((S, i) => { let have = new Set([...Object.values(T.eq), ...T.bag].filter(x => x && usable(x) && (x.q === 4 && x.set === i || x.q === 5 && x.cs === i)).map(x => x.s)); return [i, S, have.size] }).filter(([, S, n]) => S.cl === T.cls || n).sort((a, b) => b[2] - a[2]);
    function wearOpen() {
        advSel = null; let now = ne.pw, P = wearPlan(-1), pp = advPw(P), chg = SLOTS.filter(s => P[s] && P[s] !== T.eq[s]).length, L = setOwn();
        Dt("tipB").innerHTML = `<b class="tt">어떻게 입을까요?</b><p class="none">지금 전투력 ${now.toLocaleString()}. 누르면 바로 바꿔 입습니다. 벗은 것은 가방으로 갑니다.</p>
        <div class="wr"><button data-a="wearP"><b>전투력이 가장 높게</b><small>세트 효과까지 따져서 가장 센 조합. ${chg ? `${chg}곳을 바꾸면 ${now.toLocaleString()} → <em class="up">${pp.toLocaleString()}</em>` : "지금이 가장 셉니다"}</small></button></div>
        <h4>세트 맞춰 입기</h4>${L.length ? L.map(([i, S, n]) => { if (!n) return `<div class="wr"><button disabled><b style="color:${S.c || rn[4].c}">${S.n} <span>가진 부위 0/6 · 아직 조각이 없습니다</span></b></button></div>`; let Q = wearPlan(i), q = advPw(Q), on = advSets(T.eq)[i]; return `<div class="wr"><button data-a="wearS" data-v="${i}"${n ? "" : " disabled"}><b style="color:${S.c || rn[4].c}">${S.n} <span>가진 부위 ${n}/6${on ? ` · 지금 ${on}개 입음` : ""}</span></b><small>${S.b.map(([c, t]) => `<span class="${Math.min(n, SETFULL) >= c ? "on" : ""}">${c}개: ${t}</span>`).join("")}</small><small>${n ? `이 세트로 입으면 ${now.toLocaleString()} → <em class="${q >= now ? "up" : "dn"}">${q.toLocaleString()}</em>` : "아직 가진 조각이 없습니다"}</small></button></div>` }).join("") : '<p class="none">아직 세트 장비가 없습니다.</p>'}`;
        Dt("tip").hidden = !1; Dt("tipB").scrollTop = 0
    }
    // 분해 화면: 자동 분해, 등급별 한 번에, 직접 골라서
    var SELLQ = [[0, "노멀"], [1, "매직"], [2, "유니크"], [3, "에픽"], [4, "세트"]];
    var sellable = q => T.bag.filter(x => !x.lk && x.q === q && !advBest(x));
    function sellOpen() {
        advSel = null; let cur = AD.sell | 0;
        Dt("tipB").innerHTML = `<b class="tt">분해</b>
        <h4>자동 분해</h4><p class="none">사냥하며 줍는 장비 가운데 고른 등급보다 낮은 것을 바로 분해합니다. 지금 것보다 좋은 것은 남깁니다.</p><div class="wq">${[[0, "끄기"], [1, "노멀"], [2, "매직까지"], [3, "유니크까지"]].map(([v, t]) => `<button data-a="autoS" data-v="${v}" class="${cur === v ? "on" : ""}">${t}</button>`).join("")}</div>
        <h4>등급별로 한 번에</h4><p class="none">잠근 것과 지금 것보다 좋은 것은 빼고 분해합니다.</p><div class="wq">${SELLQ.map(([q, t]) => { let L = sellable(q); return `<button data-a="sellQ" data-v="${q}"${L.length ? "" : " disabled"} style="--q:${rn[q].c}"><b style="color:${rn[q].c}">${t}</b><small>${L.length}개${L.length ? ` · 강화석 +${L.reduce((a, x) => a + advStone(x), 0).toLocaleString()}` : ""}</small></button>` }).join("")}</div>
        <h4>가방 정리</h4><p class="none">잠근 것, 강화한 것, 보석 박은 것, 지금 것보다 좋은 것은 남기고 약한 것만 정리합니다.</p><div class="r2"><button class="btn q" data-a="clean">정리 기준 고르기</button></div><h4>직접 골라서</h4><p class="none">가방에서 분해할 장비를 눌러 고른 뒤 아래 단추로 분해합니다.</p><div class="r2"><button class="btn" data-a="sellPick">직접 골라서 분해하기</button>${advUn ? '<button class="btn q" data-a="undo">방금 분해 되돌리기</button>' : ""}</div>`;
        Dt("tip").hidden = !1; Dt("tipB").scrollTop = 0
    }
    function sellQ(q, b) {
        let L = sellable(q); if (!L.length) return; if (q >= 3 && advArm !== "q" + q) { advArm = "q" + q; b.querySelector("small").textContent = "한 번 더 누르면 분해합니다"; return } advArm = 0;
        let [g, s] = salvage(L); ee("gold"); Ic(); uo(); advSave(); sellOpen(); advNote(`${L.length}개 분해: 강화석 +${s.toLocaleString()}, 금화 +${g.toLocaleString()}`)
    }
    // 장비 창 칸: info 정보 · en 강화 · gem 보석 · op 옵션 다시 뽑기 · more 더 보기
    var tiTab = "info";
    function tiHtml(i, mode) {
        let on = advOn(i), c = on ? null : T.eq[i.s], vs = c && usable(i), t = mode === "en" || mode === "gem" || mode === "more" || mode === "op" && i.o.length ? mode : "info"; tiTab = t;
        let tabs = [["info", "정보"], ["en", `강화 +${i.e}`], ...(i.sk ? [["gem", "보석"]] : []), ...(i.o.length ? [["op", "옵션"]] : []), ["more", "더 보기"]], P = "";
        if (t === "info") P = `${sameRow(i)}${on ? `<div class="oth">${otherList(i)}</div>` : vs ? cmpHtml(i, c) : `<p class="none">${usable(i) ? `${zf[i.s]} 자리가 비어 있습니다. 입으면 전투력 ${arr(advPw({...T.eq, [i.s]: i}) - ne.pw)}` : noUse(i)}</p>`}`;
        if (t === "en") { let mx = i.e >= ENMAX, [s, g] = mx ? [0, 0] : enCost(i), u = mx ? null : enUp(i), gp = Math.min(100, i.p || 0), dp = u ? on ? advPw({...T.eq, [i.s]: u}) - ne.pw : usable(i) ? itPw(u) - itPw(i) : 0 : 0;
            P = `<div class="enb"><b>강화 +${i.e}${mx ? " (최고)" : ` → +${i.e + 1}`}</b>${mx ? "" : `<div class="enl">${Object.keys(u.st).filter(a => u.st[a] !== i.st[a]).map(a => `<span>${lm[a][0]} ${r1(i.st[a]).toLocaleString()} → <b>${r1(u.st[a]).toLocaleString()}${lm[a][1]}</b></span>`).join("")}${dp > 0 ? `<span class="up">전투력 +${dp.toLocaleString()}</span>` : ""}</div>${ENP[i.e] < 100 ? `<div class="eng"><i style="width:${gp}%"></i><span>${gp >= 100 ? "이번에는 반드시 성공합니다" : `성공 확률 ${ENP[i.e]}% · 실패해도 게이지가 차고, 다 차면 반드시 됩니다`}</span></div>` : "<p>반드시 성공합니다.</p>"}<p>강화석 ${s} (가진 것 ${AD.stone.toLocaleString()}) · 금화 ${g.toLocaleString()}</p>`}</div>${mx ? "" : `<div class="r2"><button class="btn" data-a="enGo">강화하기</button>${i.e < 10 ? `<button class="btn q" data-a="enTen">+${i.e < 5 ? 5 : 10}까지 한 번에</button>` : ""}${ENP[i.e] < 100 ? `<button class="btn q" data-a="enDu">강화 가루 뿌리기<small>게이지 +20% · ${mtN("edst")}개 있음</small></button>` : ""}</div><p class="none">+5, +10, +15가 되면 한 번 더 크게 오르고 장비에 빛이 납니다.</p>`}` }
        if (t === "gem") { let L = gemList(); if (gemJ >= i.sk) gemJ = -1;
            P = `<p class="none">${GEMGN[GEMG(i.s)]}에 박으면 나는 효과입니다. 자리를 고르고 보석을 누르면 바로 바뀝니다. 언제든 공짜로 뺍니다.</p><div class="gmr">${Array.from({length: i.sk}, (_, j) => { let g = i.g[j]; return `<button data-gj="${j}" class="${gemJ === j ? "on" : ""}">${g ? icX("g" + g.t) + `<b style="color:${GEM[g.t].c}">${GEM[g.t].n} ${g.l}단계</b><small>${stTxt(...gemAt(g.t, g.l, i.s))}</small>` : `<i class="hole"></i><small>빈자리 ${j + 1}</small>`}</button>` }).join("")}</div><div class="r2">${i.g.some(Boolean) ? '<button class="btn q" data-a="gOut">모두 빼기</button>' : ""}<button class="btn q" data-a="gAuto">알아서 박기</button></div><div class="gmr">${L.map(([t, l, c]) => `<button data-gi="${t + l}">${icX("g" + t)}<b style="color:${GEM[t].c}">${GEM[t].n} ${l}단계</b><small>${stTxt(...gemAt(t, l, i.s))}</small><small>${c}개</small></button>`).join("") || '<p class="none">가진 보석이 없습니다. 정예와 보스, 상자에서 나옵니다.</p>'}</div>` }
        if (t === "op") P = `<p class="none">종류와 수치가 랜덤으로 다시 나옵니다. 뽑은 뒤 원래 것과 견줘 고르니 손해가 없습니다. 고유 효과는 바뀌지 않습니다.</p><div class="tb opb"><button class="btn" data-a="re">모두 다시 뽑기<small>금화 ${advRe(i).toLocaleString()} (가진 것 ${bigN(k.gold)})</small></button><button class="btn q" data-a="rl">한 줄만 다시 뽑기<small>재련석 ${reCost(i)}개 (${mtN("re")}개 있음)</small></button>${i.o.length > 1 ? `<button class="btn q" data-a="kl">한 줄 지키고 뽑기<small>옵션 보호 돌 1개 (${mtN("olk")}개 있음)</small></button>` : ""}</div><div class="opl">${i.o.map(o => opRow(i, o, 1)).join("")}</div>`;
        if (t === "more") P = `<div class="tb">${i.q === 5 ? `<button class="btn q" data-a="carve">효과 새기기</button>` : (i.q === 3 ? `<button class="btn q" data-a="carve">효과 바꾸기<small>에픽 정수 ${CXN}개 (${mtN("ep")}개)</small></button>` : "")}<button class="btn q" data-a="brag">자랑하기</button>${on ? "" : '<button class="btn q" data-a="stIn">보관함에</button>'}</div>`;
        let F = `${on ? '<button class="btn q" data-a="off">벗기</button>' : usable(i) ? '<button class="btn" data-a="on">장착</button>' : ""}<button class="btn q" data-a="lock">${i.lk ? "잠금 풀기" : "잠그기"}</button>${on ? "" : `<button class="btn q" data-a="sell"${i.lk ? " disabled" : ""}><span>분해</span><small>${i.lk ? "잠금을 풀어야 합니다" : i.q === 5 ? myBack(i) : `강화석 ${advStone(i)} · 금화 ${advSell(i).toLocaleString()}`}</small></button>`}`;
        return `<div class="ti"><div class="tiL">${advHtml(i, c, 0, !!vs)}</div><div class="tiR"><div class="tiT">${tabs.map(([k, n]) => `<button data-a="ti" data-v="${k}" class="${t === k ? "on" : ""}">${n}</button>`).join("")}</div><div class="tiP">${P}</div></div><div class="tiF">${F}</div></div>`
    }
