    /* ===== 균열 · 끝없는 전장 · 심연 · 두 지배자 · 행렬 · 날개 (전면 개편 2차) =====
       모두 '특별한 판'(98_hub 의 spGo)이다. SPD[종류] 는 졌을 때 할 일 */
    var SPD = {};
    // 보스 방 앞에서 시작
    function nearBoss() { let a = MAP.last, B = MAP.boss, d = Math.hypot(B.r - a.r, B.u - a.u) || 1, p = tn(a.r, a.u); T.x = p.x; T.z = p.z; k.room = a.id; qe.set(T.x, 0, T.z); return d }
    // 보스까지 큰 방 n개만 남긴다
    function shortMap(n) { let L = MAP.rooms.filter(m => m.main && !["start", "boss"].includes(m.kind)), keep = new Set(L.slice(-n)); for (let m of MAP.rooms) { m.goblin = 0; if (m.kind === "boss" || keep.has(m)) continue; m.chest = 0; m.clear = 1; m.on = 0; m.waves = [] } }
    function deepLoot(i, n = 2) { for (let j = 0; j < n; j++) Jr(advDrop("boss", 1), i.x, i.z); if (Math.random() < .5) for (let x of bossRare()) Jr(x, i.x, i.z); for (let j = 0; j < 5; j++) Zn.push(ga({gold: gold(50)}, i.x, i.z)); Zn.push(ga({stone: 6}, i.x, i.z)); io("전리품을 챙기세요"); bagDirty = 1; ee("legend"); da(2.4, () => { for (let q of Zn) q.mag = !0 }) }
    function deepDlg(H, map, s = 4) { let kd = k.sp; da(s, function f() { if (k.sp !== kd) return; if (k.mode !== "play" || T.st === "dead") return da(.5, f); advSave(); gDlg(H, map) }) }
    var give = (R, got) => { for (let m in R) if (R[m] > 0) mAdd(m, R[m]), got.push(`${MATN[m][0]} ${R[m]}개`); return got }, out = v => () => { goHome(1); advMenu(v) };
    var lost = (n, re, v, s = "") => gDlg(`<h3>${n}에서 쓰러졌습니다</h3><p>${s || "주운 물건과 경험치는 그대로입니다."}</p>${gB("re", "다시 도전")}${gB("x", "돌아가기", 1)}`, {re, x: out(v)});
    MATN.ab = ["심연 조각", "신화 장비를 초월할 때 씁니다"]; MATN.wgf = ["지배자의 깃털", "날개를 키울 때 씁니다"]; MINF.ab = ["심연 조각", "심연과 두 지배자에서 나옵니다.", "신화 장비를 초월할 때 씁니다. 한 번 초월할 때마다 신화의 모든 수치가 4% 오릅니다.", ["도전", () => advMenu("chal")]]; MINF.wgf = ["지배자의 깃털", "지배자의 행렬을 끝내거나 두 지배자를 쓰러뜨리면 나옵니다.", "날개를 얻고 키울 때 씁니다.", ["사냥꾼의 집", () => advMenu("hunt")]];

    /* ----- 균열: 들어갈 때마다 규칙 둘 ----- */
    var RFR = {
        fury: ["광란", "적이 40% 더 아프게 때립니다", 1], giant: ["거인", "적의 생명력이 60% 많습니다", 1], glass: ["유리", "주는 피해와 받는 피해가 모두 50% 늘어납니다", 0], bolt: ["벼락비", "발밑에 벼락이 계속 떨어집니다", 1], soul: ["영혼", "적을 쓰러뜨리면 생명력이 3% 찹니다", 0], haste: ["빠른 손", "스킬 재사용이 두 배로 빨라집니다", 0], burst: ["터지는 시체", "쓰러진 적이 터집니다. 가까이 있지 마세요", 1], slowf: ["무거운 공기", "적이 느려지지만 생명력이 30% 많습니다", 0]
    }, rfOn = x => k.sp === "rift" && (AD.ext.rfR || []).includes(x);
    function rfRoll() { let K = Object.keys(RFR), a = um(K.filter(x => RFR[x][2])), b = um(K.filter(x => x !== a)); AD.ext.rfR = [a, b]; AD.ext.rfZ = um(ZK.filter(z => recF(z) > 1 || z === "c")) }
    var rfD = () => recF(AD.ext.rfZ);
    HVW.push((v, bk) => { if (v !== "rift") return ""; if (!(AD.ext.rfR || []).every(x => RFR[x]) || !STG[AD.ext.rfZ] || (AD.ext.rfR || []).length !== 2) rfRoll(); return `<p class="mt"><b>균열</b> · ${STG[AD.ext.rfZ].n} ${rfD()}층 세기</p><div class="btl">${AD.ext.rfR.map(x => `<div class="ok"><b>${RFR[x][0]}</b><small>${RFR[x][1]}</small></div>`).join("")}</div><p class="mt">방 셋과 보스 하나로 짧게 끝납니다. 재련석이 가장 많이 나오는 곳입니다.</p><div class="r2"><button class="btn" data-hb="rf:1">들어가기</button><button class="btn q" data-hb="rx:1">다른 균열 찾기</button></div>${bk("chal")}` });
    HACT.rf = () => spGo("rift", AD.ext.rfZ, rfD()); HACT.rx = () => { rfRoll(); advSave(); advMenu("rift") };
    SPX.rift = () => shortMap(3); SPH.rift = () => "균열 · " + AD.ext.rfR.map(x => RFR[x][0]).join(", ");
    SPS.rift = () => { k.hm = (rfOn("giant") ? 1.6 : 1) * (rfOn("slowf") ? 1.3 : 1) * .8; k.dm = (rfOn("fury") ? 1.4 : 1) * (rfOn("glass") ? 1.5 : 1); k.ml = rfOn("glass") ? 1.5 : 1; oo("균열", AD.ext.rfR.map(x => RFR[x][1]).join(". "), 4200) };
    SPT.rift = i => { if (rfOn("haste")) for (let x of ["s0", "s1", "s2"]) T.cd[x] = Math.max(0, T.cd[x] - i); if (rfOn("slowf")) for (let m of Me) m.slow = Math.max(m.slow, .2); if (rfOn("bolt") && Me.some(alive) && (AD.rfT = (AD.rfT || 0) - i) < 0) AD.rfT = 1.7, Jo.push({x: T.x + Ot(-1.5, 1.5), z: T.z + Ot(-1.5, 1.5), t: 0, w: 1.1, on: !1, d: 16 * (reqAt(k.depth) / 100) ** .92, r: 2, E: "l", bolt: 1}) };
    function deepKill(i) { if (rfOn("soul")) xm(ne.hp * .03, !0); if (rfOn("burst") && i.kind !== "boss") Jo.push({x: i.x, z: i.z, t: 0, w: .9, on: !1, d: i.dmg * 1.1, r: 2.4, E: i.E, still: 1}) }
    SPE.rift = i => { let D = DD(), got = give({re: 3 + (D >= 15) + (D >= 30) + (Math.random() < .3), ep: D >= RARE ? 1 + (D >= 30) : 0}, []), g = um(Object.keys(GEM)) + (D >= 30 ? 3 : D >= 12 ? 2 : 1); AD.gem[g] = (AD.gem[g] || 0) + 1; got.push(gemN(g)); if (D >= MYDD && Math.random() < .4) give({ingot: 1}, got); AD.ext.rfN = (AD.ext.rfN | 0) + 1; btAdd("rift", 1); deepLoot(i); oo("균열이 닫힙니다", "", 2600); rfRoll(); deepDlg(`<h3>균열을 닫았습니다</h3><p class="gt">${got.join(" · ")}</p>${gB("nx", "다음 균열 보기")}${gB("x", "나가기", 1)}`, {nx: out("rift"), x: out("chal")}) };
    SPD.rift = () => lost("균열", () => HACT.rf(), "rift");

    /* ----- 끝없는 전장: 죽을 때까지. 20초마다 세진다 ----- */
    var SV = null, svGo = () => { SV = {t: 0, q: 0, g: 0, r0: Math.max(90, reqAt(recF(k.zone), k.zone) * .55, ne.pw * .4)}; spGo("surv", k.zone, recF(k.zone)) };
    SPM.surv = 1; SPQ.surv = () => SV.r0; SPH.surv = () => "끝없는 전장 · 최고 " + mmss(AD.ext.svB | 0);
    SPS.surv = () => { let p = tn(MAP.boss.r, MAP.boss.u); T.x = p.x; T.z = p.z; k.room = MAP.boss.id; qe.set(T.x, 0, T.z); oo("끝없는 전장", "쓰러질 때까지 버티세요. 버틴 만큼 상자를 받습니다", 3000) };
    SPT.surv = i => { if (!SV || SV.end || T.st === "dead") return; SV.t += i; k.sr = SV.r0 * 1.09 ** (SV.t / 20); io(`${mmss(SV.t)} 버팀 · 상자 ${svBox(SV.t)}개`); if ((SV.q -= i) < 0 && Me.filter(alive).length < 14) { SV.q = Math.max(1.6, 4 - SV.t / 90); let K = ["miner", "husk", "miner", "srogue", "shaman", "warrior"]; for (let j = 0; j < 4; j++) k.queue.push({t: j * .15, k: um(K) + (Math.random() < .03 + SV.t / 4000 ? "*" : ""), R: MAP.boss}) } if (SV.t > (SV.g + 1) * 60) SV.g++, k.queue.push({t: 0, k: SV.g % 2 ? "golem" : "guard", R: MAP.boss}), oo("큰 놈이 옵니다", "", 1400), ee("roar") };
    var svBox = t => t / 30 | 0;
    SPD.surv = () => { if (!SV || SV.end) return; SV.end = 1; let n = svBox(SV.t), D = DD(), o = AD.ext.svB | 0, got = [], gg = Math.round(n * 500 * (1 + D * .3)), gs = n * (3 + (D / 4 | 0)); k.gold += gg; AD.stone += gs; if (n) got.push(`금화 ${gg.toLocaleString()}`, `강화석 ${gs}개`); give({re: n / 3 | 0, ["ht" + slotZ(myGoal())]: D >= MYDD ? n / 6 | 0 : 0}, got); AD.ext.svB = Math.max(o, SV.t | 0); AD.ext.svN = (AD.ext.svN | 0) + 1; advSetAuto(!1); advSave(); gDlg(`<h3>${mmss(SV.t)} 버텼습니다${SV.t > o ? " · 새 기록" : ""}</h3><p>쓰러뜨린 적 ${k.kills}. 상자 ${n}개를 열었습니다.</p>${got.length ? `<p class="gt">${got.join(" · ")}</p>` : '<p class="none">30초를 버틸 때마다 상자를 하나 받습니다.</p>'}${gB("re", "다시 도전")}${gB("x", "나가기", 1)}`, {re: svGo, x: out("hunt")}) };

    /* ----- 심연: 어느 무대든 30층을 정복하면 열린다. 세기를 직접 고르고 끝이 없다 ----- */
    var abOpen = () => ZK.some(z => clr(z, LASTF)), abReq = n => Math.round(22e3 * 1.07 ** n / 500) * 500, abN = 0, abSel = () => po(abN || (AD.ext.abM | 0) + 1, 1, (AD.ext.abM | 0) + 1);
    HVW.push((v, bk) => { if (v !== "aby") return ""; let n = abSel(), q = abReq(n); return `<p class="mt"><b>심연</b> · 가장 깊이 ${AD.ext.abM | 0}층</p><div class="abs"><button class="btn q" data-hb="as:-5">−5</button><button class="btn q" data-hb="as:-1">−1</button><b>${n}층</b><button class="btn q" data-hb="as:1">+1</button><button class="btn q" data-hb="as:5">+5</button></div><p class="mt">권장 전투력 <b class="${ne.pw >= q ? "up" : "dn"}">${q.toLocaleString()}</b> · 지금 ${ne.pw.toLocaleString()}</p><p class="mt">끝이 없습니다. 깊을수록 심연 조각이 많이 나옵니다. 조각은 신화를 초월하는 데 씁니다. 지금 ${mtN("ab")}개.</p><button class="btn" data-hb="ab:1">내려가기</button>${bk("chal")}` });
    HACT.as = v => { abN = po(abSel() + +v, 1, (AD.ext.abM | 0) + 1); advMenu("aby") }; HACT.ab = () => { let L = ZK.filter(z => clr(z, LASTF)); if (!L.length) return; abN = abSel(); spGo("aby", um(L), LASTF) };
    SPQ.aby = () => abReq(abN); SPX.aby = () => shortMap(2); SPH.aby = () => `심연 ${abN}층 · 권장 ${abReq(abN).toLocaleString()}`; SPS.aby = () => { k.hm = .75; oo(`심연 ${abN}층`, "빛이 닿지 않는 곳입니다", 2600) };
    SPE.aby = i => { let n = abN, f = n > (AD.ext.abM | 0), got = give({ab: 3 + (n / 3 | 0) + (f ? 3 : 0), ingot: 1 + (Math.random() < .3)}, []); AD.ext.abM = Math.max(AD.ext.abM | 0, n); deepLoot(i, 3); oo(`심연 ${n}층을 넘었습니다`, "", 2600); deepDlg(`<h3>심연 ${n}층${f ? " · 가장 깊은 곳" : ""}</h3><p class="gt">${got.join(" · ")}</p>${gB("nx", `${n + 1}층으로`)}${gB("re", "한 번 더", 1)}${gB("x", "나가기", 1)}`, {nx: () => { abN = n + 1; HACT.ab() }, re: () => { abN = n; HACT.ab() }, x: out("aby")}) };
    SPD.aby = () => lost(`심연 ${abN}층`, () => HACT.ab(), "aby");
    // 초월: 신화 하나를 다섯 번까지
    var trCost = it => ({ab: 10 * ((it.tr | 0) + 1), ingot: 2 * ((it.tr | 0) + 1)});
    HACT.tz = s => {
        let f = x => x && x.q === 5 && x.s === s && (s !== "w" || x.wt === T.cls), it = [T.eq[s], ...T.bag].find(f); if (!it) return stToast("이 직업의 가방으로 먼저 꺼내세요"); let c = trCost(it), ok = mtN("ab") >= c.ab && mtN("ingot") >= c.ingot; if ((it.tr | 0) >= 5) return gDlg(`<h3>${it.n}</h3><p>끝까지 초월했습니다.</p>${gB("x", "닫기", 1)}`);
        gDlg(`<h3>${it.n} 초월</h3><p>모든 수치가 4% 오릅니다. 다섯 번까지 됩니다. 강화와 보석, 새긴 효과는 그대로입니다.</p><p class="gt">심연 조각 ${mtN("ab")}/${c.ab} · 불멸의 주괴 ${mtN("ingot")}/${c.ingot}</p>${ok ? gB("go", "초월하기") : '<p class="dn">재료가 모자랍니다. 심연과 두 지배자에서 조각을 얻습니다.</p>'}${gB("x", "닫기", 1)}`, {go: () => { if (!ok) return; AD.mat.ab -= c.ab; AD.mat.ingot -= c.ingot; let n = mythMake(s, {...it, tr: (it.tr | 0) + 1}); setEq(() => { if (T.eq[s] === it) T.eq[s] = n; else T.bag = T.bag.map(x => x === it ? n : x) }); ee("legend"); fxFlash("#8a5aff", 900); advSave(); HACT.tz(s) }})
    };

    /* ----- 두 지배자: 그림자가 살아 있으면 지배자가 거의 다치지 않는다 ----- */
    var twZ = () => ZK.filter(z => raidL(z).length), twD = z => Math.max(...raidL(z).filter(d => d <= Math.max(recF(z), 1)), raidL(z)[0]), TW = null, twGo = () => { let z = um(twZ()); TW = {n: 0, s: null}; spGo("twin", z, twD(z)) };
    SPS.twin = () => { nearBoss(); k.hm = 1.1; k.dm = 1.1; oo("두 지배자", "그림자부터 쓰러뜨리세요. 그림자가 있으면 지배자가 거의 다치지 않습니다", 4200); io("두 지배자에게 가세요") }; SPH.twin = () => "두 지배자 · " + bossNm(k.zone, k.depth);
    SPT.twin = () => { let b = k.boss; if (!TW || !b || !b.on || b.st === "dead") return; let al = TW.s && alive(TW.s); b.dt = al ? .25 : 1; if (!al && TW.n < 3 && b.hp < b.max * [1, .66, .33][TW.n]) { let h = k.hm; k.hm = h * .8; let p = {x: b.x + 4, z: b.z + 2}, m = Qf("guard", p.x, p.z); k.hm = h; if (m) { TW.s = m; TW.n++; m.nm = "그림자 " + b.nm; oo("그림자가 일어섭니다", "", 1500); ee("omen") } } };
    SPE.twin = i => { let D = DD(), got = give({ab: 4 + (D >= 40 ? 2 : 0), wgf: 1, ["ht" + k.zone]: 1}, []); AD.ext.twN = (AD.ext.twN | 0) + 1; deepLoot(i, 3); deepDlg(`<h3>두 지배자를 쓰러뜨렸습니다</h3><p class="gt">${got.join(" · ")}</p>${gB("re", "한 번 더")}${gB("x", "나가기", 1)}`, {re: twGo, x: out("hunt")}) }; SPD.twin = () => lost("두 지배자", twGo, "hunt", "그림자가 있는 동안에는 지배자를 때려도 소용이 없습니다. 그림자부터 노리세요.");

    /* ----- 지배자의 행렬: 네 무대의 보스를 잇달아. 생명력이 이어진다 ----- */
    var MR = null, mrGo = i => { if (i === void 0) MR = {i: 0, hp: 1, t: 0, L: twZ(), au: 0}; let z = MR.L[MR.i]; spGo("march", z, twD(z)) };
    SPS.march = () => { nearBoss(); T.hp = Math.max(1, ne.hp * MR.hp); if (MR.au) advSetAuto(!0); oo(`${MR.i + 1}번째 지배자`, bossNm(k.zone, k.depth), 2600); io(`행렬 ${MR.i + 1}/${MR.L.length}`) }; SPH.march = () => `지배자의 행렬 ${MR.i + 1}/${MR.L.length} · ${bossNm(k.zone, k.depth)}`;
    SPE.march = i => {
        MR.t += k.play - k.bt; deepLoot(i, 1); if (MR.i < MR.L.length - 1) { oo("다음 지배자가 기다립니다", "생명력 30%를 채웠습니다", 2400); return da(3.6, function f() { if (k.sp !== "march") return; if (k.mode !== "play" || T.st === "dead") return da(.5, f); MR.hp = Math.min(1, T.hp / ne.hp + .3); MR.au = AD.auto; MR.i++; mrGo(MR.i) }) }
        let n = MR.L.length, o = AD.ext.mrB | 0, t = Math.round(MR.t), got = give({wgf: n, re: n, ["ht" + slotZ(myGoal())]: 2}, []); AD.ext.mrB = o ? Math.min(o, t) : t; AD.ext.mrN = (AD.ext.mrN | 0) + 1; deepDlg(`<h3>행렬을 끝냈습니다</h3><p>${n}명을 ${mmss(t)}에${!o || t < o ? " · 새 기록" : ` · 최고 ${mmss(o)}`}</p><p class="gt">${got.join(" · ")}</p>${gB("w", "날개 보기")}${gB("re", "한 번 더", 1)}${gB("x", "나가기", 1)}`, {w: out("wing"), re: () => mrGo(), x: out("hunt")})
    };
    SPD.march = () => { let n = MR.i, got = give({wgf: n / 2 | 0}, []); advSave(); lost(`${n + 1}번째 지배자`, () => mrGo(), "hunt", n ? `${n}명을 쓰러뜨렸습니다. ${got.join(" · ") || "둘을 넘기면 깃털을 하나 받습니다."}` : "생명력이 이어지니 물약을 아껴 두세요.") };

    /* ----- 날개 ----- */
    var WGC = [4, 6, 9, 12, 16], WGN = ["", "잿빛 날개", "서리 날개", "불꽃 날개", "폭풍 날개", "지배자의 날개"], WGH = [0, 0xb8b0a8, 0x7ad0ff, 0xff7a2a, 0xb08aff, 0xffc84a], wgOn = () => AD.ext && WGH && !AD.ext.wh ? AD.ext.wg | 0 : 0;
    HVW.push((v, bk) => { if (v !== "wing") return ""; let w = AD.ext.wg | 0, c = WGC[w], f = mtN("wgf"); return `<p class="mt"><b>날개</b>${w ? ` · ${WGN[w]}` : ""}</p><div class="myb"><h3>${w ? WGN[w] : "아직 날개가 없습니다"}</h3>${w ? `<p class="fx">모든 피해 +${w * 2}%, 이동 속도 +${w * 2}%</p>` : ""}${w < 5 ? `<p>다음은 「${WGN[w + 1]}」입니다. 모든 피해 +${w * 2 + 2}%, 이동 속도 +${w * 2 + 2}%</p><p class="myr"><span>지배자의 깃털</span><i><u style="width:${Math.min(100, f / c * 100)}%"></u></i><b class="${f >= c ? "up" : ""}">${f}/${c}</b></p><button class="btn" data-hb="wg:1"${f >= c ? "" : " disabled"}>${w ? "키우기" : "날개 달기"}</button>` : "<p>끝까지 키웠습니다.</p>"}</div>${bk("hunt")}` });
    HACT.wg = () => { let w = AD.ext.wg | 0, c = WGC[w]; if (w >= 5 || mtN("wgf") < c) return; AD.mat.wgf -= c; AD.ext.wg = w + 1; advDress(Xe.k, T.eq); castEq = 1; ee("legend"); fxFlash("#" + WGH[w + 1].toString(16).padStart(6, "0"), 900); growRe(); advMenu("wing") };

    HNT.push({id: "surv", n: "끝없는 전장", d: () => AD.ext.svB ? `최고 ${mmss(AD.ext.svB)}. 버틴 만큼 상자를 받습니다` : "쓰러질 때까지 버팁니다. 버틴 만큼 상자를 받습니다", lv: 35, im: "rm_grave", go: svGo}, {id: "twin", n: "두 지배자", d: () => "그림자와 지배자를 한꺼번에. 심연 조각과 깃털", lv: 70, im: "b_p", go: () => twZ().length ? twGo() : stToast("시련에서 먼저 보스를 이겨 주세요")}, {id: "march", n: "지배자의 행렬", d: () => AD.ext.mrB ? `최고 ${mmss(AD.ext.mrB)}. 보스를 잇달아 쓰러뜨립니다` : "여러 무대의 보스를 잇달아. 날개 깃털이 나옵니다", lv: 70, im: "rm_door", go: () => twZ().length > 1 ? mrGo() : stToast("두 무대 이상에서 보스를 이겨야 열립니다")}, {id: "wing", n: "날개", d: () => AD.ext.wg ? WGN[AD.ext.wg] : "지배자의 깃털로 만듭니다", lv: 70, im: "sc_sol", go: () => advMenu("wing")});
    CHL.push({id: "rift", n: "균열", d: () => "들어갈 때마다 규칙이 바뀝니다. 재련석이 많이 나옵니다", lv: 20, im: "rm_mirror", go: () => advMenu("rift")}, {id: "aby", n: "심연", d: () => `가장 깊이 ${AD.ext.abM | 0}층. 끝이 없습니다`, lv: 1, lk: () => abOpen() ? "" : "어느 무대든 30층을 정복하면 열립니다", im: "sc_sha", go: () => { abN = 0; advMenu("aby") }});
    // 열렸는데 한 번도 안 해 본 것을 권한다
    NXT.push(() => T.lv >= 20 && !AD.ext.rfN && !AD.ext.nxR ? {t: "균열에 들어가 보기", s: "재련석이 많이 나오는 짧은 싸움입니다", go: () => { AD.ext.nxR = 1; advMenu("rift") }} : null, () => T.lv >= 35 && !AD.ext.svN && !AD.ext.nxS ? {t: "끝없는 전장에서 버텨 보기", s: "사냥꾼의 집에 새로 열렸습니다", go: () => { AD.ext.nxS = 1; advMenu("hunt") }} : null, () => T.lv >= 70 && !AD.ext.mrN && !AD.ext.nxM && twZ().length > 1 ? {t: "지배자의 행렬에 도전하기", s: "날개를 만드는 깃털이 나옵니다", go: () => { AD.ext.nxM = 1; advMenu("hunt") }} : null);
    NOTE.push(["균열", "들어갈 때마다 규칙 둘이 붙습니다. 마음에 안 들면 다른 균열을 찾으세요. 방 셋과 보스 하나라 짧고, 재련석이 많이 나옵니다."], ["끝없는 전장", "쓰러질 때까지 버팁니다. 30초마다 상자가 하나 늘고, 적은 점점 세집니다. 져도 잃는 것은 없습니다."], ["심연과 초월", "어느 무대든 30층을 정복하면 열립니다. 세기를 직접 고릅니다. 심연 조각으로 신화를 다섯 번까지 초월합니다."], ["두 지배자와 행렬, 날개", "두 지배자는 그림자부터 쓰러뜨려야 합니다. 행렬은 여러 무대의 보스를 잇달아 잡습니다. 여기서 나오는 깃털로 날개를 만듭니다."]);
    TUX.push((home, play, t, M) => {
        if (home && !t.rift && T.lv >= 20) return tuRun("rift", M([{t: "균열이 열렸어요. 들어갈 때마다 규칙이 바뀌는 짧은 싸움이에요. 도전에 있어요.", el: () => qSel('[data-hb="chal"]')}], ["menu"]));
        if (home && !t.surv && T.lv >= 35) return tuRun("surv", M([{w: "tar", t: "끝없는 전장이 열렸다. 쓰러질 때까지 버텨 봐라. 버틴 만큼 챙겨 주지. 사냥꾼의 집으로 와라.", el: () => qSel('[data-hb="chal"]')}], ["menu"]));
        if (home && !t.aby && abOpen()) return tuRun("aby", M([{t: "가장 깊은 곳을 넘었어요. 그 아래에 심연이 있어요. 끝은 아무도 몰라요. 도전에서 내려갈 수 있어요.", el: () => qSel('[data-hb="chal"]')}], ["menu"]));
        if (home && !t.wing && mtN("wgf") > 0) return tuRun("wing", M([{w: "tar", t: "지배자의 깃털이군. 넷을 모으면 날개를 만들어 주지. 사냥꾼의 집에 있다.", el: () => qSel('[data-hb="chal"]')}], ["menu"]))
    });
