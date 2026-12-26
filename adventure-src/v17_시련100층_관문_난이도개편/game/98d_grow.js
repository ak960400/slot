    /* ===== 펫 키우기 · 스킬 갈래 · 업적 · 칭호 · 겉모습 (전면 개편 2차) =====
       새 성장으로 붙는 '모든 피해'는 합쳐서 GROWCAP 까지만 */
    var GROWCAP = 25, PETMAX = 10, PETR = ["공격: 3초마다 불덩이를 뱉습니다", "금화: 싸우는 동안 금화를 물어 옵니다", "회복: 8초마다 생명력을 채워 줍니다", "약화: 4초마다 적을 느리고 약하게 만듭니다"];

    /* ----- 펫 ----- */
    var petL = P => P.l || 1, petCost = P => ({g: 400 * petL(P) * (P.q + 1), s: 4 * petL(P) * (P.q + 1)});
    function petAct(i) {
        let P = AD.pets[AD.pet]; if (!P || !petO || T.st === "dead" || (AD.pcd = (AD.pcd || 0) - i) > 0) return; let L = Me.filter(m => alive(m) && m.st !== "spawn" && qn(m, T) < 9).sort((a, b) => qn(a, T) - qn(b, T)), p = petO.position, w = (1 + .1 * (petL(P) - 1)) * (1 + .25 * P.q);
        if (P.sp === 2) { if (T.hp >= ne.hp * .95) return AD.pcd = .5; AD.pcd = 8; xm(ne.hp * .03 * w); Nt.blast(T.x, T.z, 2, [.6, 2.4, .8], .5); return }
        if (!L.length) return AD.pcd = .4; if (P.sp === 0) { AD.pcd = 3; shot({x: p.x, z: p.z, a: Math.atan2(L[0].x - p.x, L[0].z - p.z), sp: 14, l: 1, d: ne.atk * 1.5 * w, home: 8, sz: 1, c: [2.6, .7, .1], e: {pr: 1, noLs: 1, kb: 1}}) }
        if (P.sp === 1) { AD.pcd = 7; let g = gold(12 * w); Zn.push(ga({gold: g}, L[0].x, L[0].z)) }
        if (P.sp === 3) { AD.pcd = 4; Nt.blast(L[0].x, L[0].z, 4, [.4, 1.4, 2.8], .5); for (let m of L) if (qn(m, L[0]) < 4) m.wk = k.play + 3, m.slow = Math.max(m.slow, 1.5) }
    }
    function petNew(P) { P = {sp: P.sp | 0, q: P.q | 0, l: po(P.l | 0, 1, PETMAX)}; if (AD.pets.length >= 60) { let n = 20 * (P.q + 1); AD.stone += n; return `펫 자리가 가득 차 강화석 ${n}개로 받았습니다` } AD.pets.push(P); if (AD.pet < 0) AD.pet = AD.pets.length - 1; petMesh(); ne = advStat(T.eq); bagDirty = 1; return "" }
    function petTab() {
        let cnt = [0, 1, 2].map(q => AD.pets.filter((p, i) => p.q === q && i !== AD.pet && !p.lk).length);
        return `${AD.eggs.length ? `<div class="shp">${icX("egg")}<div><b>${PQ[AD.eggs[0].q]} 알${AD.eggs.length > 1 ? ` 외 ${AD.eggs.length - 1}개` : ""}</b><small>${AD.eggs[0].n}마리 더 잡으면 부화합니다</small></div></div>` : ""}${[0, 1, 2].map(q => cnt[q] >= 3 ? `<button class="btn" data-gk="pm:${q}">${PQ[q]} 펫 셋을 합쳐 ${PQ[q + 1]} 펫 얻기 (${cnt[q]}마리)</button>` : "").join("")}
        ${AD.pets.map((p, i) => [p, i]).sort((a, b) => (b[1] === AD.pet) - (a[1] === AD.pet) || b[0].q - a[0].q || petL(b[0]) - petL(a[0])).map(([p, i]) => { let c = petCost(p), on = AD.pet === i; return `<div class="ptc${on ? " on" : ""}"><span class="si">${icAt(1, 12 + p.sp)}</span><div><b style="color:${PC[p.q]}">${petN(p)} <i>레벨 ${petL(p)}</i></b><small>${stTxt(PET[p.sp].k, petVal(p))}</small><small>${PETR[p.sp]}</small></div><div class="r2">${on ? '<button class="btn q" disabled>함께 다니는 중</button>' : `<button class="btn q" data-gk="pt:${i}">데리고 다니기</button>`}${petL(p) >= PETMAX ? '<button class="btn q" disabled>다 자랐습니다</button>' : `<button class="btn${k.gold >= c.g && AD.stone >= c.s ? "" : " q"}" data-gk="pf:${i}">먹이 주기<small>금화 ${c.g.toLocaleString()} · 강화석 ${c.s}</small></button>`}</div></div>` }).join("") || '<p class="none">아직 펫이 없습니다. 보스와 정예, 상자에서 알이 나옵니다.</p>'}
        <p class="none">같은 펫이 또 나와도 모두 보관합니다. 같은 등급 셋을 합치면 한 등급 위의 펫이 나옵니다. 함께 다니는 펫은 합치는 데 쓰지 않습니다.</p>`
    }

    /* ----- 스킬 키우기: 레벨 35부터 점수가 쌓인다. 되돌리기는 언제나 공짜 ----- */
    var SKB = [[4, ["묶는 힘", "스킬을 쓰면 가까운 적이 3초 동안 느려집니다"], ["서두름", "재사용 시간이 12% 줄어듭니다"]], [7, ["깊은 상처", "피해가 15% 늘어납니다"], ["생명의 대가", "쓸 때마다 생명력을 5% 채웁니다"]], [10, ["여운", "잠시 뒤 그 자리에서 한 번 더 터집니다 (공격력 250%)"], ["되풀이", "넷에 한 번은 바로 다시 쓸 수 있습니다"]]], skL = id => (AD.ext && AD.ext.skl || {})[id] || 1, skC = (id, j) => ((AD.ext && AD.ext.skb || {})[id] || [])[j];
    var skPts = () => T.lv < 35 ? 0 : 3 + ((T.lv - 35) / 2 | 0), skUsed = () => SK[T.cls].reduce((a, s) => a + skL(s.id) - 1, 0);
    function growSk(i, cls) { if (!SKB || !SK || !AD.ext) return; for (let s of SK[cls]) { let l = skL(s.id); if (l < 2) continue; i.sm[s.id] = (i.sm[s.id] || 1) * (1 + .03 * (l - 1)) * (skC(s.id, 1) === 0 ? 1.15 : 1); i.cm[s.id] = (i.cm[s.id] || 1) * (skC(s.id, 0) === 1 ? .88 : 1) * (s.id === "cry" || s.id === "rapid" || s.id === "wind" ? 1 - .015 * (l - 1) : 1) } }
    function skCast(S, i) {
        if (skL(S.id) < 4) return; if (skC(S.id, 0) === 0) { Nt.blast(T.x, T.z, 6, [.5, 1.4, 2.6], .4); for (let m of Me) if (alive(m) && qn(m, T) < 6) m.slow = Math.max(m.slow, 3) } if (skC(S.id, 1) === 1) xm(ne.hp * .05);
        if (skC(S.id, 2) === 0) { let t = Rm(9), p = t ? {x: t.x, z: t.z} : ahead(3); da(1, () => vm(p.x, p.z, 3.6, ne.atk * 2.5)) } if (skC(S.id, 2) === 1 && Math.random() < .25) { T.cd[i] = .3; ro(T.x, 3, T.z, "한 번 더!", "#ffe27a", 1.2) }
    }
    function skTab() {
        if (T.lv < 35) return '<p class="none">레벨 35가 되면 스킬을 키우고 갈래를 고를 수 있습니다.</p>'; let left = skPts() - skUsed();
        return `<h4 class="bth">스킬 키우기 <small>남은 점수 ${left}. 두 레벨마다 하나씩 늘어납니다</small></h4>${SK[T.cls].filter(s => T.lv >= s.lv).map(s => { let l = skL(s.id); return `<div class="skg"><div><b>${s.n}</b> <small>${l}단계 · 피해 +${Math.round((l - 1) * 3)}%</small></div><button class="btn${left > 0 && l < 10 ? "" : " q"}" data-gk="su:${s.id}"${left > 0 && l < 10 ? "" : " disabled"}>${l < 10 ? "올리기" : "끝까지 올림"}</button>${SKB.map(([n, a, b], j) => l < n ? (j === 0 || l >= SKB[j - 1][0]) ? `<p class="none">${n}단계에서 갈래를 고릅니다</p>` : "" : `<div class="r2">${[a, b].map((x, v) => `<button class="btn q${skC(s.id, j) === v ? " on" : ""}" data-gk="sb:${s.id}.${j}.${v}">${x[0]}<small>${x[1]}</small></button>`).join("")}</div>`).join("")}</div>` }).join("")}<button class="btn q" data-gk="sr:1">모두 되돌리기 (공짜)</button>`
    }
    var growRe = () => { ne = advStat(T.eq); T.hp = Math.min(T.hp, ne.hp); bagDirty = 1; uo(); advSave(); if (k.mode === "bag") { let y = Dt("pane").scrollTop; Ic(); Dt("pane").scrollTop = y } };
    Dt("pane").addEventListener("click", e => {
        let b = e.target.closest("[data-gk]"); if (!b || b.disabled) return; ee("click"); let [a, v] = b.dataset.gk.split(":");
        if (a === "pt") { AD.pet = +v; petMesh(); return growRe() }
        if (a === "pf") { let p = AD.pets[+v], c = petCost(p); if (k.gold < c.g || AD.stone < c.s) return advNote("금화나 강화석이 모자랍니다"); k.gold -= c.g; AD.stone -= c.s; p.l = petL(p) + 1; ee("level"); growRe(); return advNote(`${petN(p)}이 레벨 ${p.l}이 되었습니다`) }
        if (a === "pm") { let q = +v, now = AD.pets[AD.pet], L = AD.pets.filter((p, i) => p.q === q && i !== AD.pet).sort((x, y) => petL(x) - petL(y)).slice(0, 3); if (L.length < 3) return; AD.pets = AD.pets.filter(p => !L.includes(p)); let P = {sp: um(L).sp, q: q + 1, l: Math.max(...L.map(petL))}; AD.pets.push(P); AD.pet = AD.pets.indexOf(now); AD.ext.pmN = (AD.ext.pmN | 0) + 1; ee("legend"); growRe(); return advNote(petN(P) + "이 나왔습니다!") }
        if (a === "su") { let o = AD.ext.skl = AD.ext.skl || {}; if (skPts() <= skUsed() || skL(v) >= 10) return; o[v] = skL(v) + 1; ee("level"); return growRe() }
        if (a === "sb") { let [id, j, x] = v.split("."), o = AD.ext.skb = AD.ext.skb || {}; o[id] = o[id] || []; o[id][+j] = +x; return growRe() }
        if (a === "sr") { for (let s of SK[T.cls]) { delete (AD.ext.skl || {})[s.id]; delete (AD.ext.skb || {})[s.id] } return growRe() }
    });

    /* ----- 업적과 칭호 ----- */
    var gotN = f => Object.keys(AD.got).filter(f).length, rdS = () => Object.values(AD.ext.rd || {}).filter(r => (r.bg ?? r.g) === 0).length, topLv = () => Math.max(...RING.map(clsLv)), sumE = x => Object.values(AD.ext[x] || {}).reduce((a, r) => a + (r.n | 0), 0);
    // [이름, 값, [목표, 칭호]...]. 칭호는 작은 힘을 준다
    var ACH = [
        ["괴물 처치", () => AD.tot.k, [500, "초보 사냥꾼"], [5000, "밤을 걷는 자"], [30000, "학살자"], [100000, "이름 없는 공포"]], ["보스 처치", () => AD.tot.b, [5, "문을 여는 자"], [50, "왕의 사냥꾼"], [300, "지배자의 적"]], ["레벨", topLv, [30, "맹세한 자"], [60, "재를 밟는 자"], [100, "전설"]],
        ["서리의 성채 정복", () => (AD.mx.c || 1) - 1 + (clr("c", LASTF) ? 1 : 0), [10, "서리를 넘은 자"], [30, "그림자 왕을 벤 자"], [100, "멈춘 시간을 깨운 자"]], ["화염 무대 정복", () => (AD.mx.f || 1) - 1 + (clr("f", LASTF) ? 1 : 0), [10, "불을 건넌 자"], [30, "재의 왕을 벤 자"], [100, "태양을 돌려준 자"]], ["폭풍 무대 정복", () => (AD.mx.l || 1) - 1 + (clr("l", LASTF) ? 1 : 0), [10, "벼락을 맞선 자"], [30, "하늘을 되찾은 자"], [100, "하늘을 다시 세운 자"]], ["역병 무대 정복", () => (AD.mx.p || 1) - 1 + (clr("p", LASTF) ? 1 : 0), [10, "썩은 숲의 길잡이"], [30, "늪을 잠재운 자"], [100, "끝의 끝을 본 자"]],
        ["모은 에픽", () => gotN(x => EP[x]), [10, "수집가"], [30, "보물 감정사"]], ["모은 세트 조각", () => gotN(x => /^s\d/.test(x)), [18, "짝을 맞추는 자"], [54, "유산의 주인"]], ["S 등급 토벌", rdS, [3, "번개 같은 칼"], [12, "일격의 달인"]], ["맹세의 원정 승리", () => sumE("xp"), [1, "함께 걷는 자"], [30, "맹세의 수호자"]], ["신화 제작", () => AD.ext.myN | 0, [1, "신화를 쥔 자"], [10, "살아 있는 신화"]],
        ["균열 통과", () => AD.ext.rfN | 0, [3, "틈을 엿본 자"], [40, "균열의 지배자"]], ["끝없는 전장 (초)", () => AD.ext.svB | 0, [180, "버티는 자"], [600, "쓰러지지 않는 자"]], ["깊은 시련 (35층 너머로)", () => Math.max(AD.ext.abM | 0, ...ZK.map(z => (AD.mx[z] || 1) - 36)), [5, "심연을 본 자"], [20, "심연이 본 자"]], ["의뢰 완료", () => AD.ext.btN | 0, [5, "타르의 벗"], [50, "사냥꾼의 우두머리"]]
    ], TIT = {}; ACH.forEach((a, i) => a.slice(2).forEach(([n, t], j) => TIT[t] = {i, j, n, v: [2, 4, 6, 8][j], k: ["atkp", "hpp", "defp"][i % 3]}));
    var acDone = (i, j) => (AD.ext.ac || {})[i + "." + j], acOpen = () => ACH.flatMap((a, i) => { let v = a[1](); return a.slice(2).map((x, j) => [i, j, x]).filter(([i, j, x]) => v >= x[0] && !acDone(i, j)) }), acN = () => AD.name ? acOpen().length : 0;
    function growAdd(i, lv) { if (!TIT || !AD.ext) return; let t = TIT[AD.ext.ti]; if (t) i[t.k] += t.v; let w = AD.ext.wg | 0, P = AD.pets && AD.pets[AD.pet]; i.all += Math.min(w * 2, GROWCAP - (P && PET[P.sp].k === "all" ? Math.min(GROWCAP, petVal(P)) : 0)); i.ms += w * 2; if (P && P.sp === 0) i.pef = .5 * (1 + .1 * (petL(P) - 1)) * (1 + .25 * P.q) }
    HVW.push((v, bk) => v === "ach" ? `<p class="mt"><b>업적과 칭호</b>${AD.ext.ti ? ` · ${AD.ext.ti}` : ""}</p>${acN() ? `<button class="btn" data-hb="ac:1">다 이룬 업적 ${acN()}개 상 받기</button>` : ""}<div class="btl acl">${ACH.map((a, i) => { let v = a[1](), L = a.slice(2), nx = L.find((x, j) => v < x[0]) || L[L.length - 1]; return `<div><b>${a[0]} ${Math.min(v, nx[0]).toLocaleString()}/${nx[0].toLocaleString()}</b><i><u style="width:${Math.min(100, v / nx[0] * 100)}%"></u></i><p>${L.map(([n, t], j) => acDone(i, j) ? `<button class="btn q${AD.ext.ti === t ? " on" : ""}" data-hb="ti:${t}">${t}<small>${lm[TIT[t].k][0]} +${TIT[t].v}%</small></button>` : `<span>${t}</span>`).join("")}</p></div>` }).join("")}</div>${bk("more")}` : "");
    HACT.ac = () => { let L = acOpen(), g = 0, s = 0, r = 0; AD.ext.ac = AD.ext.ac || {}; for (let [i, j, x] of L) { AD.ext.ac[i + "." + j] = 1; g += 2000 * 3 ** j; s += 20 * 2 ** j; r += j + 1; if (!AD.ext.ti) AD.ext.ti = x[1] } k.gold += g; AD.stone += s; mAdd("re", r); ee("legend"); growRe(); advMenu("ach"); L.length && stToast(`금화 ${g.toLocaleString()}, 강화석 ${s}, 재련석 ${r}개와 칭호 ${L.length}개를 받았습니다`) };
    HACT.ti = t => { AD.ext.ti = AD.ext.ti === t ? "" : t; growRe(); advMenu("ach") };

    /* ----- 겉모습: 장비 빛깔. 능력치는 그대로다 ----- */
    var LKC = [["원래 빛깔", 0, () => 1, ""], ["잿불", 0xff6a1a, () => topLv() >= 10, "레벨 10"], ["서리", 0x6ac8ff, () => (AD.mx.c || 1) > 10, "서리 10층 정복"], ["벼락", 0xb08aff, () => (AD.mx.l || 1) > 10, "폭풍 10층 정복"], ["독", 0x7ae04a, () => (AD.mx.p || 1) > 10, "역병 10층 정복"], ["피", 0xff2a3a, () => AD.tot.k >= 5000, "괴물 5,000마리"], ["황금", 0xffc84a, () => rdS() >= 3, "S 등급 세 번"], ["달빛", 0xe8ecff, () => sumE("xp") >= 3, "원정 세 번 승리"], ["신화", 0xff4a8a, () => (AD.ext.myN | 0) >= 1, "신화 하나 제작"], ["끝을 본 빛", 0xfff2c0, () => ZK.some(z => clr(z, LASTF)), "어느 무대든 100층 정복"]];
    var lookC = () => { let x = AD.ext && LKC && LKC[AD.ext.lk | 0]; return x && x[1] || 0 };
    HVW.push((v, bk) => v === "look" ? `<p class="mt"><b>겉모습</b> · 장비가 빛나는 색을 고릅니다</p><div class="lkl">${LKC.map(([n, c, ok, t], i) => { let o = ok(); return `<button data-hb="lk:${i}" class="${(AD.ext.lk | 0) === i ? "on" : ""}"${o ? "" : " disabled"}><i style="background:${c ? "#" + c.toString(16).padStart(6, "0") : "linear-gradient(135deg,#888,#c84)"}"></i><b>${n}</b><small>${o ? "" : t}</small></button>` }).join("")}</div>${AD.ext.wg ? `<button class="btn q" data-hb="wh:1">${AD.ext.wh ? "날개 보이기" : "날개 감추기"}</button>` : ""}${bk("more")}` : "");
    HACT.lk = i => { AD.ext.lk = +i; advDress(Xe.k, T.eq); castEq = 1; advSave(); advMenu("look") }; HACT.wh = () => { AD.ext.wh = AD.ext.wh ? 0 : 1; advDress(Xe.k, T.eq); advSave(); advMenu("look") };
    MOR.splice(1, 0, {id: "ach", n: "업적 · 칭호", u: acN, go: () => advMenu("ach")}, {id: "look", n: "겉모습", go: () => advMenu("look")});

    NOTE.push(["펫 키우기", "먹이를 주면 펫 레벨이 오릅니다. 불도마뱀은 공격, 까마귀는 금화, 골렘은 회복, 도깨비불은 적을 약하게 합니다. 같은 등급 셋을 합치면 한 등급 위가 나옵니다."], ["스킬 갈래", "레벨 35부터 스킬을 10단계까지 키웁니다. 4, 7, 10단계에서 두 갈래 가운데 하나를 고릅니다. 되돌리기는 언제나 공짜입니다."], ["업적과 칭호", "이룬 업적마다 상과 칭호를 받습니다. 칭호를 달면 힘이 조금 오릅니다. 더보기에 있습니다."]);
    TUX.push((home, play, t, M) => {
        if (home && !t.title && acN() > 0 && T.lv >= 5) return tuRun("title", M([{t: "업적을 이뤘어요. 더보기의 '업적 · 칭호'에서 상을 받고 칭호를 달아 보세요.", el: () => qSel('[data-hb="more"]')}], ["menu"]));
        if (home && !t.skt && T.lv >= 35) return tuRun("skt", M([{t: "이제 스킬을 키울 수 있어요. 스킬 칸 아래쪽에서 올리면 돼요.", run: () => openTab("skill"), el: () => qSel('#pane [data-gk^="su:"]')}, {t: "4단계가 되면 갈래를 골라요. 되돌리기는 언제나 공짜예요."}], ["menu", "bag"]))
    });
