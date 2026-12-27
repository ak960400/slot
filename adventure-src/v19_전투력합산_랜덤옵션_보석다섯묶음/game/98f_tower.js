    /* ===== 시련 100층: 관문 · 광폭화 · 건너뛰기 · 진 이유와 할 일 · 모드 안내 (난이도 개편 1차) ===== */

    /* ----- 관문: 열 층마다. 부활은 한 번, 100층은 없다. 오래 끌면 보스가 광폭해진다 ----- */
    function gateOn(d = k.depth) { return !k.story && !k.sp && d % 10 === 0 }
    function gMul(i) { return i !== "boss" || !gateOn() ? [1, 1] : k.depth >= LASTF ? [2.4, 1.3] : [1.35, 1.12] }
    var GLIM = () => k.depth >= LASTF ? 420 : 240, GRV = () => k.depth >= LASTF ? 0 : 1;
    // 보스 차례마다 먼저 부른다. 참을 돌려주면 이번 차례는 여기서 끝
    function gateTick(i, t) {
        if (!gateOn()) return !1; let s = k.play - k.bt, L = GLIM(), left = L - s; if (i.en === void 0 || i.en0 !== k.bt) i.en = 0, i.en0 = k.bt;
        if ((i.gtT = (i.gtT || 0) - t) < 0) i.gtT = .25, io(left > 0 ? `광폭화까지 ${Math.ceil(left)}초` : `광폭화 ${i.en}단계. 갈수록 아파집니다`);
        if (left <= 0 && s > L + i.en * 12) { i.en++; i.dmg *= 1.4; i.sp *= 1.08; i.en === 1 && (oo(josa(i.nm, "이", "가") + " 광폭해집니다", "이제부터 갈수록 아파집니다", 2600), fxRage()); ee("roar"); Rn(.8) }
        return !1
    }
    var mmS = t => t < 60 ? Math.round(t) + "초" : `${t / 60 | 0}분 ${Math.round(t % 60)}초`;
    // 관문 승리: 지난번과 견준 시간, 증표, 첫 신화 제작서
    function gateWin() {
        if (!gateOn()) return; let d = k.depth, key = k.zone + d, R = AD.ext.gt = AD.ext.gt || {}, t = Math.max(1, Math.round(k.play - k.bt)), o = R[key], first = !o, n = first ? 2 + d / 10 : 1 + (d / 40 | 0); R[key] = {t: o ? Math.min(o.t, t) : t, l: t}; mAdd("gtk", n); let L = [`관문 증표 ${n}개`];
        if (d === 10 && !mtN("bpw") && !(AD.ext.my || {})[myKey("w")] && !AD.ext.bw) { AD.ext.bw = 1; mAdd("bpw", 1); L.push(MATN.bpw[0]) }
        k.gtx = `<p>관문의 주인을 <b>${mmS(t)}</b>에 쓰러뜨렸습니다${o ? `. 지난번에는 ${mmS(o.l)}였습니다` : ""}</p><p class="gt">${L.join(" · ")}</p>`; da(3.2, () => stToast(L.join(", ") + "를 받았습니다"));
        if (d >= LASTF && first) da(4, () => { fxFlash("#fff2c0", 1200); stToast("더보기의 업적에서 칭호를, 겉모습에서 '끝을 본 빛'을 받으세요") })
    }
    /* ----- 훨씬 세면 건너뛰기: 권장의 세 배가 넘는 층은 지나간다. 관문은 건너뛰지 못한다 ----- */
    function skipTo() { let d = Math.min(LASTF, k.depth + 1); while (d < LASTF && d % 10 && ne.pw >= reqAt(d) * 3 && !stLock(d + 1)) d++; return d }

    /* ----- 졌을 때: 왜 졌는지, 무엇을 하면 되는지, 바로 가기 ----- */
    Dt("dead").querySelector("p").insertAdjacentHTML("afterend", '<div id="why"></div>');
    { let s = document.createElement("style"); s.textContent = "#why{text-align:left;margin:10px 0;font-size:15px;line-height:1.5}#why p{margin:4px 0}#why .btn{display:block;width:100%;margin:6px 0;text-align:left}#why .btn small{display:block;opacity:.8}.mode small.rw{color:#ffd98a}"; document.head.append(s) }
    // 지금 할 수 있는 일을 많이 오르는 차례로 셋까지
    function growTips() {
        let L = [], nb = T.bag.filter(advNow).length, E = SLOTS.map(s => T.eq[s]).filter(Boolean), z = k.zone;
        if (nb) L.push(["더 좋은 장비 입기", `가방에 ${nb}개 있습니다`, () => { openTab("bag"); FL.g = "rec"; Ic() }]);
        { let s = MYK.find(x => myOk(x) && !myHas(x)); if (s) L.push([`${MY[myKey(s)].n} 만들기`, "신화 재료를 다 모았습니다", () => { mySel = s; advMenu("myth") }]) }
        if (gemCount() && E.some(x => x.sk > (x.g || []).filter(Boolean).length)) L.push(["보석 박기", "빈 보석 자리가 있습니다", () => openTab("gem")]);
        else if (Object.entries(AD.gem).some(([g, n]) => n >= 3 && +g.slice(1) < GEMMAX)) L.push(["보석 합치기", "셋을 모은 보석이 있습니다", () => openTab("gem")]);
        { let x = E.filter(x => x.e < ENMAX && AD.stone >= enCost(x)[0] * 3 && k.gold >= enCost(x)[1] * 3).sort((a, b) => a.e - b.e || (a.s === "w" ? -1 : 1))[0]; if (x) L.push([`${zf[x.s]} 강화하기`, `지금 +${x.e}, 강화석 ${AD.stone.toLocaleString()}개`, () => { openTab("bag"); advTip(x, "en") }]) }
        if (T.lv >= 35 && skPts() > skUsed()) L.push(["스킬 키우기", `남은 점수 ${skPts() - skUsed()}`, () => openTab("skill")]);
        if (T.lv >= 10 && raidL(z).length) L.push(["보스 토벌 가기", "세트 조각과 신화 재료를 모읍니다", () => advMenu("raid")]);
        let f = recF(z); L.push([`${STG[z].s} ${f}층에서 장비 모으기`, "지금 힘에 맞는 층입니다", () => trialGo(z, f)]); return L.slice(0, 3)
    }
    var whyL = [];
    function deadUi() {
        let W = Dt("why"), P = Dt("dead").querySelector("p"), R = Dt("rev"), g = gateOn(); k.out = g && k.rv >= GRV() ? 1 : 0; k.chm = 0; if (k.out && k.depth < LASTF && k.rv === GRV() && mtN("rvc") > 0 && (!AD.auto || k.boss && k.boss.on && k.boss.hp < k.boss.max * .5)) k.out = 0, k.chm = 1; R.textContent = k.chm ? `부활 부적 쓰기 (${mtN("rvc")}개)` : k.out ? "처음부터 다시" : g ? "부활 (한 번뿐)" : "부활";
        P.textContent = k.chm ? "이 관문의 부활은 썼지만, 부적으로 한 번 더 일어설 수 있습니다. 금화의 10%를 잃습니다." : k.out ? k.depth >= LASTF ? "100층에서는 부활할 수 없습니다." : "이 관문의 부활을 이미 썼습니다. 이 층을 처음부터 다시 합니다." : "금화의 10%를 잃고 앞 방에서 다시 시작합니다."; W.innerHTML = ""; whyL = []; if (k.story) return;
        let q = reqAt(k.depth), r = ne.pw / q, B = k.boss && k.boss.on && k.boss.st !== "dead" ? Math.max(1, Math.ceil(k.boss.hp / k.boss.max * 100)) : 0, H = "";
        if (B && g) { let G = AD.ext.gl = AD.ext.gl || {}, key = k.zone + k.depth, o = G[key]; H += `<p>보스 생명력이 <b>${B}%</b> 남았습니다${o ? `. 지난번에는 ${o}%였습니다` : ""}</p>`; G[key] = B; if (!(AD.ext.gt || {})[key]) { let W2 = AD.ext.gb = AD.ext.gb || {}, w = Math.floor((100 - B) / 20), n = w - (W2[key] | 0); if (n > 0) W2[key] = w, mAdd("gtk", n), advSave(), H += `<p class="gt">보스를 여기까지 깎은 값으로 관문 증표 ${n}개를 받았습니다</p>` } }
        H += r < 1 ? `<p>권장 전투력 <b>${bigN(q)}</b>, 지금 <b class="dn">${bigN(ne.pw)}</b>. ${r < .5 ? "아직 갈 곳이 아닙니다." : "조금 모자랍니다."} 맞으면 ${(gapS() ** .9).toFixed(1)}배 아픕니다.</p>` : ne.ps < needS(q) ? `<p>공격은 충분한데 <b class="dn">생존이 부족합니다.</b> ${bigN(needS(q))}이 필요하고 지금 ${bigN(ne.ps)}입니다. 갑옷과 바지, 생명력 옵션을 챙기세요.</p>` : `<p>전투력은 충분합니다. ${k.lh ? "화면을 뒤덮는 공격은 초록 원 안으로 들어가야 삽니다." : "바닥에 빛나는 자리가 생기면 구르기로 나오세요."}</p>`;
        if (r < 1.6 && !AD.auto) { whyL = growTips(); if (g && !(BUF.oil > 0) && mtN("gtk") >= 2) whyL.splice(1, 0, ["보스용 기름 바르기", `증표 2개로 10분 동안 보스 피해 25% 증가. 증표 ${mtN("gtk")}개`, () => { SMT = "gat"; openTab("shop") }]), whyL.length = Math.min(3, whyL.length); H += "<p><b>이렇게 하면 세집니다</b></p>" + whyL.map((x, i) => `<button class="btn q" data-wy="${i}">${x[0]}<small>${x[1]}</small></button>`).join("") } W.innerHTML = H
    }
    Dt("why").addEventListener("click", e => { let b = e.target.closest("[data-wy]"), x = b && whyL[+b.dataset.wy]; if (!x) return; ee("click"); goHome(1); x[2]() });

    /* ----- 원정: 흩어져야 사는 공격. 사람마다 붉은 원이 붙고, 겹치면 함께 맞는다 ----- */
    var XMR = 4.6, XMW = 2.6;
    function ptSpread() { ae.x = ae.y = 0; ae.atk = !1; if (T.st === "dead" || T.st === "bound") return; let c = null, d = 99; for (let h of HR) if (h.T !== T && h.T.st !== "dead") { let q = qn(h.T, T); if (q < d) d = q, c = h.T } if (!c || d > XMR * 1.7) return; let a = Math.atan2(T.x - c.x, T.z - c.z) + (CU === 1 ? .5 : -.5); for (let q of [0, .7, -.7, 1.4, -1.4]) if (fi(T.x + Math.sin(a + q) * 3, T.z + Math.cos(a + q) * 3) > .9) { a += q; break } let x = Math.sin(a), z = Math.cos(a); ae.x = (x - z) * In; ae.y = (x + z) * In }
    function xpMark(i, B) {
        if (HR.mk > 0) {
            HR.mk -= i; if (Math.random() < i * 60) for (let h of HR) if (h.T.st !== "dead") { let a = Ot(0, 6.28); Nt.spark(h.T.x + Math.cos(a) * XMR, .15, h.T.z + Math.sin(a) * XMR, {vy: .8, g: 0, l: .35, s: .5, c: [2.8, .3, .2]}) }
            if (HR.mk > 0) return; let U = HR.filter(h => h.T.st !== "dead"), P = U.map(h => ({x: h.T.x, z: h.T.z})); for (let p of P) Nt.blast(p.x, p.z, XMR, [2.8, .4, .2], .6); ee("boom"); Rn(.9); if (!B || !B.on || B.st === "dead") return;
            eachH(() => { let n = P.filter(p => Math.hypot(p.x - T.x, p.z - T.z) < XMR).length; n && ts(ne.hp * (n > 1 ? .45 * n : .12), k.zone, 2) }); return
        }
        if (!B || !B.on || B.st === "dead" || B.st === "spawn" || HR.filter(h => h.T.st !== "dead").length < 2) return; if ((XPD.sp -= i) > 0) return; XPD.sp = Math.max(13, 22 - XPD.i); HR.mk = XMW; oo("서로 떨어지세요!", "붉은 원이 겹치면 함께 맞습니다", 2200); ee("omen")
    }

    /* ----- 재료와 모드 안내 ----- */
    MATN.gtk = ["관문 증표", "시련의 관문에서 받아 관문 상인에게 씁니다"]; MINF.gtk = ["관문 증표", "시련 열 층마다 있는 관문을 넘으면 받습니다. 처음 넘을 때 많이 주고, 져도 보스를 깎은 만큼 줍니다.", "상점의 관문 상인에게서 부활 부적, 보스용 기름, 세트 조각, 별의 눈물, 펫 알과 바꿉니다.", ["시련", () => advMenu("zones")]];
    MATN.star = ["별의 눈물", "맹세의 원정에서 나옵니다. 펫을 초월할 때 씁니다"]; MINF.star = ["별의 눈물", "맹세의 원정에서 이길 때마다 나옵니다. 높은 단계일수록 많이 나옵니다. 관문 상인도 증표를 받고 줍니다.", "펫 칸에서 펫을 초월할 때 씁니다.", ["맹세의 원정", () => advMenu(T.lv < 30 ? "chal" : "exp")]];
    MINF.bagx = ["가방 확장 주머니", "보스 토벌에서 가끔 나오고, 의뢰를 여덟 번 끝낼 때마다 받습니다.", "가방의 재료 묶음에서 쓰면 20칸 늘어납니다. 열 번까지입니다.", ["사냥꾼의 집", () => advMenu("hunt")]];
    // 모드마다 가장 잘 주는 것 한 줄
    var MRW = {story: "경험치 1.5배, 신화 제작서", trial: "주괴, 증표, 심연 조각", exp: "맹세의 파편, 별의 눈물", raid: "신화 심장, 제작서", hunt: "펫 알, 많은 금화", rift: "재련석, 에픽 정수", myth: "", tr: ""};
    NOTE.push(["관문과 100층", "열 층마다 관문이 있습니다. 부활은 한 번뿐이고, 4분이 지나면 보스가 광폭해집니다. 넘을 때마다 걸린 시간을 지난번과 견줘 보여 줍니다. 100층에서는 자동 사냥도 부활도 없습니다."],
        ["어디서 무엇을 얻나", Object.entries({"이야기": MRW.story, "시련": MRW.trial, "맹세의 원정": MRW.exp, "보스 토벌": MRW.raid, "사냥꾼의 집": MRW.hunt, "균열": MRW.rift}).map(([a, b]) => `${a}: ${b}.`).join(" ")]);
    TUX.push((home, play, t, M) => {
        // 하던 사람에게 한 번: 숫자가 바뀐 까닭
        if (home && !t.n4) { t.n4 = 1; advSave(); if (AD.tot.k > 0) { gDlg(`<h3>시련이 100층이 되었습니다</h3><p>레벨, 장비, 깬 층은 모두 그대로입니다.</p><ul><li><b>권장 전투력</b>이 높은 층일수록 크게 오릅니다. 내가 약해진 것이 아니라 위로 갈 길이 길어졌습니다.</li><li><b>관문</b>이 열 층마다 생겼습니다. 부활은 한 번뿐입니다.</li><li><b>신화</b>는 레벨 30부터 무기를 먼저 만듭니다. 이미 만든 것은 그대로입니다.</li><li><b>이야기</b>는 내 레벨에 맞춰 세집니다. 경험치와 장비도 많이 줍니다.</li><li><b>맹세의 원정</b>은 열 단계가 되었고 훨씬 셉니다. 동료도 키우세요.</li><li><b>심연</b>은 시련 안으로 들어왔습니다. 심연 조각은 시련 높은 층에서 나옵니다.</li><li>낮은 장비에 박은 높은 <b>보석</b>은 장비 레벨만큼만 힘을 냅니다.</li></ul>${gB("x", "알겠습니다")}`); return 1 } }
        if (home && !t.n5) { t.n5 = 1; advSave(); if (AD.tot.k > 0) { gDlg(`<h3>전투력과 옵션이 새로워졌습니다</h3><ul><li><b>전투력 = 공격 + 생존</b>입니다. 그대로 더하면 됩니다. 계산이 바뀌어 숫자가 달라졌고, 층마다 권장 전투력도 새로 맞췄습니다.</li><li><b>공격 속도</b>가 스킬도 빠르게 합니다. 공격력, 치명타, 공격 속도 옵션이 가장 좋습니다.</li><li><b>옵션</b>은 종류도 수치도 랜덤입니다. 에픽과 신화도 같습니다. 장비를 눌러 '옵션'에서 다시 뽑고, 원래 것과 견줘 고르세요.</li><li>같은 에픽도 <b>효과 세기</b>가 90~110%로 다릅니다.</li><li><b>보석</b>은 다섯 묶음이 되었습니다. 투구·어깨는 스킬, 갑옷·바지는 생존, 장갑·장화는 공격 쪽입니다. 박아 둔 보석은 그대로이고 효과만 바뀌었으니 '알아서 박기'를 한번 눌러 보세요.</li><li>가진 장비와 레벨, 깬 층은 모두 그대로입니다.</li></ul>${gB("x", "알겠습니다")}`); return 1 } }
        if (play && !t.gate && gateOn()) return tuRun("gate", M([{w: "tar", t: "여기가 관문이다. 쓰러지면 한 번만 일어날 수 있다."}, {w: "tar", t: "주인을 4분 안에 쓰러뜨려라. 넘기면 미쳐 날뛴다. 못 이기겠거든 돌아가서 더 벼리고 와라."}], ["play"]));
        if (home && !t.hunt && T.lv >= 12 && t.chal) return tuRun("hunt", M([{w: "tar", t: "사냥꾼의 집에 의뢰를 붙여 뒀다. 네 힘에 맞는 층에서 잡은 것만 세어 준다. 펫 알도 걸려 있다.", el: hbEl("c:hunt")}], ["menu"]))
    });
