    /* ===== 신화 장비 · 사냥꾼의 집 · 의뢰 · 재련 · 꺼 둔 보상 (전면 개편 2차) =====
       신화(q 5)도 옵션 네 줄의 종류와 수치가 랜덤이다(12-28). 입은 사람 레벨을 따라 100 단계까지 저절로 자라고, 그때 옵션 종류와 별점은 그대로다 (mythGrow).
       새겨 넣기: ep 에픽 효과 하나, 또는 cs 세트 한 조각으로 친다. tr 초월 단계(0~5) */
    var MY = {
        wk: {n: "맹세를 끊는 대검", d: "네 번째 공격마다 별빛 칼날이 앞을 모두 가르며 날아갑니다 (공격력 500%)"},
        wm: {n: "별이 태어난 지팡이", d: "네 번째 공격마다 거대한 별이 떨어집니다 (공격력 500%)"},
        wr: {n: "밤하늘을 꿴 쇠뇌", d: "네 번째 공격마다 별빛 화살 일곱 발이 적을 쫓습니다 (한 발에 공격력 90%)"},
        h: {n: "잠들지 않는 왕관", d: "스킬을 쓰면 별빛 고리가 터지고 다른 스킬의 재사용 시간이 1초 줄어듭니다 (공격력 120%)"},
        s: {n: "두 망령의 견갑", d: "망령의 검 두 자루가 곁을 떠돌며 스스로 적을 벱니다 (1.6초마다 공격력 170%)"},
        a: {n: "꺼지지 않는 심장", d: "10초마다 별의 장막이 공격 한 번을 완전히 막고 터집니다 (공격력 400%)"},
        g: {n: "땅을 가르는 손", d: "치명타 다섯 번마다 땅이 앞으로 갈라집니다 (공격력 300%)"},
        n: {n: "혼을 모으는 별", d: "적을 쓰러뜨리거나 보스를 열두 번 때리면 혼이 모입니다. 여덟이 모이면 터집니다 (공격력 600%)"},
        r: {n: "심판의 고리", d: "정예와 보스를 열 번 때리면 심판이 내리꽂힙니다 (공격력 700%)"},
        b: {n: "시간을 묶은 띠", d: "생명력이 35% 아래로 떨어지면 주위의 시간이 멈추고 생명력 35%를 채웁니다 (40초마다)"},
        p: {n: "그림자를 벗는 각반", d: "구른 자리에 분신이 남아 적을 끌어당긴 뒤 터집니다 (공격력 350%)"},
        f: {n: "별을 밟는 장화", d: "달리는 동안 발자국마다 별똥별이 떨어집니다 (공격력 200%)"}
    };
    rn.push({n: "신화", c: "#ff5a86", h: 0xff2a62, m: 1.62}); RANK.push(5); SOCK.push(3); _m.push(0xff4a80);
    Object.assign(EFD, {zw: 1.2, zh: .25, zs: .7, za: .25, zg: .45, zn: .45, zr: .55, zp: .2, zf: .3, zb: 0});
    var MYLV = 30, myOf = i => MY[i.s === "w" ? "w" + (i.wt || "k") : i.s], mythLv = lv => tierOf(Math.min(100, Math.max(10, lv)));
    function mythMake(s, o = {}, lv = T.lv) {
        let it = {id: o.id || advId(), r: ITV, s, q: 5, lv: mythLv(lv), base: {}, o: [], e: o.e | 0, g: [], lk: 1, tr: po(o.tr | 0, 0, 5)}; if (s === "w") it.wt = CLS[o.wt] ? o.wt : T.cls; if (o.p) it.p = o.p;
        if (o.ep && EP[o.ep] && EP[o.ep].s === s && (!EP[o.ep].c || EP[o.ep].c === it.wt)) it.ep = o.ep; else if (o.cs !== void 0 && o.cs !== null && SETS[o.cs] && SETN[s]) it.cs = +o.cs; it.n = myOf(it).n + (it.tr ? " " + "★".repeat(it.tr) : ""); { let M2 = SLOTS.filter(x => x !== s); it.m2 = M2.includes(o.m2) ? o.m2 : um(M2) }
        // 기본 능력도 신화마다 조금 다르다. bq 0~100. 옛 신화와 선물 코드에는 없으므로 적힌 수치에서 되짚는다
        let BR = baseRange(s, 5, it.lv, emul(it)); it.bq = advNum(o.bq, 0, 100, -1); if (it.bq < 0) it.bq = o.base && o.base[BR[0][0]] && o.lv ? Math.round(po((o.base[BR[0][0]] - BR[0][1]) / Math.max(1e-9, BR[0][2] - BR[0][1]), .3, 1) * 100) : 40 + (Math.random() * 61 | 0);
        for (let [a, x, y] of BR) it.base[a] = FLAT[a] ? Math.round(x + (y - x) * it.bq / 100) : Math.round((x + (y - x) * it.bq / 100) * 10) / 10;
        // 갖고 있던 옵션은 종류와 별점을 지킨다. 옛 신화(네 줄 모두 최고치)는 지금 범위의 같은 세기(55)로 친다
        let O = (Array.isArray(o.o) ? o.o : []).filter(x => x && OPT[x.k]).slice(0, 4), old = O.length === 4 && O.every(x => x.t === 100); it.fi = advNum(o.fi, 1, 15, 0) | 0 || (O.length ? 0 : fxRoll(5));
        it.o = O.length ? O.map(x => optAt(x.k, it, old ? 55 : advNum(x.t, 0, 100, 50))) : optKeys(it).map(k0 => advRoll(k0, it));
        advCalc(it); it.g = Array.from({length: it.sk}, (_, j) => { let g = (o.g || [])[j]; return g && GEM[g.t] ? {t: g.t, l: advNum(g.l, 1, GEMMAX, 1) | 0} : null }); advCalc(it); return it
    }
    // 두 번째 고유 효과(다른 부위 신화의 효과 하나)와 신화 분해 때 돌려받는 것
    var my2Of = i => MY[i.m2 === "w" ? "w" + (i.wt || T.cls) : i.m2], mySalvN = i => ({bp: 1, ingot: 2 + (i.tr | 0), ht: 3}), myBack = i => { let r = mySalvN(i); return `제작서 1 · 주괴 ${r.ingot} · ${HNM[slotZ(i.s)]} ${r.ht} · 보석은 돌아옵니다` };
    function mySalv(i) { let r = mySalvN(i); mAdd("bp" + i.s, r.bp); mAdd("ingot", r.ingot); mAdd("ht" + slotZ(i.s), r.ht) }
    function mythGrow() { let up = i => { if (!i || i.q !== 5) return i; let l = po(i.lv, mythLv(T.lv), Math.max(mythLv(T.lv), tierOf(T.lv + WEARUP))); if (l === i.lv) return i; let n = mythMake(i.s, i, l); n.nw = i.nw; return n }; for (let s of SLOTS) T.eq[s] = up(T.eq[s]); T.bag = T.bag.map(up) }

    /* ----- 고유 효과. 세는 값은 T 에 둔다 (원정에서 사람마다 따로 센다) ----- */
    var ZC = [2.8, .7, 1.4], ZE = {pr: 1, noLs: 1, kb: 3}, mythT = i => Me.filter(m => alive(m) && m.st !== "spawn" && qn(m, T) < i).sort((a, b) => qn(a, T) - qn(b, T));
    function mythAtk(tg) {
        if (!ne.fx.zw || (T.zw = (T.zw || 0) + 1) < 4) return; T.zw = 0; let a = ne.atk * ne.fx.zw;
        if (T.cls === "k") { shot({a: T.face, sp: 17, l: .8, d: a * 5, pierce: 1, r: 1.7, sz: 2.2, c: ZC, e: {...ZE, kb: 6}}); Nt.trail(T.x, 1.1, T.z, T.face, 3, 4.4, 0xff6a9a, .35, .1, !1); ee("crit") }
        if (T.cls === "m") { let p = tg ? {x: tg.x, z: tg.z} : ahead(4); for (let j = 0; j < 16; j++) Nt.spark(p.x + Ot(-.3, .3), 13 - j * .3, p.z + Ot(-.3, .3), {vy: -26, g: 0, dr: 0, l: .42, s: 1.2, c: ZC}); da(.38, () => { vfxS(p, 4.2); hitR(p.x, p.z, 4.2, a * 5, {...ZE, kb: 7}) }) }
        if (T.cls === "r") { for (let j = -3; j <= 3; j++) shot({ar: 1, a: T.face + j * .3, sp: 19, l: 1.1, d: a * .9, home: 9, r: .5, c: ZC, e: ZE}); ee("bow") }
    }
    var vfxS = (p, r) => { Nt.blast(p.x, p.z, r * 1.15, ZC, .6); Nt.crack(p.x, p.z, r * .8, 1.6); Nt.burst(p.x, .5, p.z, 34, {sp: 9, up: 1.3, l: .7, s: .3, c: ZC}); ee("boom"); Rn(.4) };
    function mythSkill() { if (!ne.fx.zh) return; for (let x of ["s0", "s1", "s2", "s3"]) T.cd[x] = Math.max(0, T.cd[x] - 1); let x = T.x, z = T.z; da(.25, () => { Nt.blast(x, z, 4.4, ZC, .5); hitR(x, z, 4.4, ne.atk * 1.2 * (ne.fx.zh || 1), ZE) }) }
    function mythHit(i, e, cr) {
        let F = ne.fx; if (e.pr) return;
        if (cr && F.zg && (T.zg = (T.zg || 0) + 1) >= 5) { T.zg = 0; let a = Math.atan2(i.x - T.x, i.z - T.z), x = T.x, z = T.z; for (let j = 1; j < 6; j++) da(j * .05, () => { let p = {x: x + Math.sin(a) * j * 1.7, z: z + Math.cos(a) * j * 1.7}; Nt.crack(p.x, p.z, 1.7, 1.5); Nt.burst(p.x, .2, p.z, 8, {sp: 5, up: 1.6, l: .5, s: .28, c: ZC}) }); da(.1, () => { ee("boom"); for (let m of [...Me]) { let c = m.x - x, h = m.z - z, y = c * Math.sin(a) + h * Math.cos(a); y > 0 && y < 9.5 && Math.abs(c * Math.cos(a) - h * Math.sin(a)) < 1.5 + m.r && ya(m, ne.atk * 3 * F.zg, ZE) } }) }
        if (F.zr && (i.el || i.k.big) && (T.zr = (T.zr || 0) + 1) >= 10) { T.zr = 0; let q = i; da(.12, () => { if (!alive(q)) return; for (let j = 0; j < 14; j++) Nt.spark(q.x, 12 - j * .5, q.z, {vy: -24, g: 0, dr: 0, l: .35, s: 1, c: [2.8, 2, .6]}); Nt.blast(q.x, q.z, 3, [2.8, 2, .6], .5); ee("crit"); ya(q, ne.atk * 7 * F.zr, ZE) }) }
        if (F.zn && i.kind === "boss" && (T.zq = (T.zq || 0) + 1) >= 12) { T.zq = 0; mythSoul(i) }
    }
    function mythSoul(i) { if (!ne.fx.zn) return; T.zn = (T.zn || 0) + 1; Nt.spark(i.x, 1.2, i.z, {vx: (T.x - i.x) * 1.6, vz: (T.z - i.z) * 1.6, g: 0, dr: 0, l: .6, s: .7, c: [1.2, 1.6, 2.8]}); if (T.zn >= 8) { T.zn = 0; let p = {x: T.x, z: T.z}; da(.1, () => { vfxS(p, 5.5); hitR(p.x, p.z, 5.5, ne.atk * 6 * (ne.fx.zn || 1), {...ZE, kb: 8}) }) } }
    // 막았으면 참. 피해를 받기 전에 부른다
    function mythHurt() { if (!ne.fx.za || T.za > 0) return !1; T.za = 10; T.inv = .6; ro(T.x, 2.8, T.z, "별의 장막", "#ff9ab8", 1.2); vfxS(T, 4); for (let m of [...Me]) qn(m, T) < 4 + m.r && ya(m, ne.atk * 4 * ne.fx.za, {...ZE, kb: 7}); return !0 }
    function mythRoll() { if (!ne.fx.zp) return; let p = {x: T.x, z: T.z, t: 0}, f = () => { for (let j = 0; j < 8; j++) { let a = Ot(0, 6.28), r = 3.6; Nt.spark(p.x + Math.cos(a) * r, Ot(.3, 1.6), p.z + Math.sin(a) * r, {vx: -Math.cos(a) * 7, vz: -Math.sin(a) * 7, g: 0, l: .4, s: .4, c: ZC}) } for (let m of Me) if (alive(m) && m.kind !== "boss" && !m.dum) { let d = qn(m, p); if (d < 5 && d > .8) { m.x -= (m.x - p.x) / d * .5; m.z -= (m.z - p.z) / d * .5 } } if (++p.t < 6) return da(.14, f); vfxS(p, 3.8); hitR(p.x, p.z, 3.8, ne.atk * 3.5 * (ne.fx.zp || 1), {...ZE, kb: 6}) }; da(.1, f) }
    function mythTick(i) {
        let F = ne.fx; if (T.st === "dead") return; T.za = (T.za || 0) - i; T.zb = (T.zb || 0) - i;
        if (F.za && T.za <= 0) { let a = qr.value * 2; for (let n = 0; n < 2; n++) Nt.spark(T.x + Math.cos(a + n * 3.14) * 1.1, 1.1 + Math.sin(a * 1.7) * .6, T.z + Math.sin(a + n * 3.14) * 1.1, {sp: .1, g: 0, l: .3, s: .34, c: ZC}) }
        if (F.zs) { let a = (T.zA = (T.zA || 0) + i * 1.8); for (let n = 0; n < 2; n++) for (let j = 0; j < 3; j++) Nt.spark(T.x + Math.cos(a + n * 3.14) * 1.5, 1 + j * .45, T.z + Math.sin(a + n * 3.14) * 1.5, {sp: .05, g: 0, l: .14, s: .34 - j * .07, c: [1.3, 1.6, 2.8]}); if ((T.zs = (T.zs || 0) - i) < 0) { let L = mythT(8).slice(0, 2); if (L.length) { T.zs = 1.6; for (let m of L) { let dx = m.x - T.x, dz = m.z - T.z; for (let j = 0; j < 9; j++) Nt.spark(T.x + dx * j / 9, 1.3, T.z + dz * j / 9, {sp: .2, g: 0, l: .3, s: .5, c: [1.3, 1.6, 2.8]}); Nt.trail(m.x, 1.2, m.z, Ot(0, 6), 4, 1.8, 0xb8c8ff, .2, .3); ya(m, ne.atk * 1.7 * F.zs, ZE) } ee("swing") } else T.zs = .3 } }
        if (F.zb && T.zb <= 0 && T.hp > 0 && T.hp < ne.hp * .35) { T.zb = 40; xm(ne.hp * .35 * F.zb); Nt.blast(T.x, T.z, 8, [1.2, 1, 2.8], 1); Nt.safe(T.x, T.z, 8, .8); ee("level"); ro(T.x, 3, T.z, "시간이 멈췄다", "#c8b8ff", 1.4); for (let m of Me) if (alive(m) && qn(m, T) < 8) m.slow = Math.max(m.slow, 4), m.kind === "boss" || (m.stun = Math.max(m.stun, 3)) }
        if (F.zf) { let d = Math.hypot(T.x - (T.zx || 0), T.z - (T.zz || 0)); if (d > 4) { T.zx = T.x; T.zz = T.z; if (d < 9) { let L = mythT(9), p = L[0] ? {x: L[0].x, z: L[0].z} : null; if (p) { for (let j = 0; j < 8; j++) Nt.spark(p.x + 2 - j * .1, 8 - j * .35, p.z + 2 - j * .1, {vx: -7, vz: -7, vy: -24, g: 0, l: .34, s: .6, c: ZC}); da(.32, () => { Nt.blast(p.x, p.z, 2.4, ZC, .4); hitR(p.x, p.z, 2.4, ne.atk * 2 * (ne.fx.zf || 1), ZE) }) } } } }
    }

    /* ----- 재료: 심장은 무대마다 다르고, 무대마다 만들 수 있는 부위가 다르다 ----- */
    var HZS = {c: ["w", "a", "h"], f: ["g", "p"], l: ["s", "f", "n"], p: ["b", "r"]}, HNM = {c: "얼어붙은 심장", f: "타오르는 심장", l: "벼락 맞은 심장", p: "썩지 않는 심장"}, slotZ = s => ZK.find(z => HZS[z].includes(s)), mtN = x => AD.mat[x] || 0, mAdd = (x, n) => AD.mat[x] = (AD.mat[x] || 0) + n, MYDD = 15;
    // 만드는 차례: 부위마다 [제작서가 나오는 난이도, 만들 수 있는 레벨]. 난이도는 서리 층 기준
    var MYO = {w: [15, 30], a: [24, 45], g: [30, 55], h: [35, 60], p: [40, 65], f: [45, 70], s: [50, 75], b: [55, 80], n: [60, 85], r: [65, 90]}, MYK = Object.keys(MYO), dTxt = (D, z) => `${STG[z].s} ${Math.max(1, D - off(z))}층`;
    MATN.ingot = ["불멸의 주괴", "시련 높은 층의 보스가 줍니다"]; for (let z of ZK) { MATN["ht" + z] = [HNM[z], STG[z].s + "의 보스 토벌에서 나옵니다. " + HZS[z].map(s => zf[s]).join(", ") + " 신화에 씁니다"]; MINF["ht" + z] = [HNM[z], `${dTxt(MYDD, z)}부터 보스를 토벌하면 나옵니다. 높은 층일수록 많이 줍니다.`, `신화 ${josa(HZS[z].map(s => zf[s]).join(", "), "을", "를")} 만들 때 씁니다.`, ["보스 토벌", () => advMenu("raid")]] } delete MATN.heart;
    for (let s of SLOTS) MATN["bp" + s] = [`신화 제작서: ${zf[s]}`, "사냥꾼 타르와 이야기에서 얻습니다"], MINF["bp" + s] = [`신화 제작서: ${zf[s]}`, s === "w" ? "시련 10층 관문을 처음 넘으면 꼭 받습니다." : `${dTxt(MYO[s][0], slotZ(s))}부터 보스 토벌에서 나옵니다. 다섯 번 안에 한 장은 꼭 나옵니다.`, `신화 ${zf[s]} 하나를 만듭니다.`, ["신화 제작대", () => advMenu("myth")]];
    MATN.re = ["재련석", "옵션 한 줄을 다시 뽑습니다"]; MATN.ep = ["에픽 정수", "신화에 효과를 새겨 넣습니다"]; Object.assign(MIC, {re: "mt_re", ep: "mt_ep", ab: "mt_ab"});
    MINF.ingot = ["불멸의 주괴", `시련 보스가 꼭 하나는 줍니다. ${ZK.map(z => dTxt(MYDD, z)).join(", ")}부터이고, 높이 갈수록 많이 줍니다.`, "모든 신화 장비를 만들 때 씁니다.", ["시련", () => advMenu("zones")]];
    MINF.re = ["재련석", "보스 토벌과 의뢰, 균열에서 나옵니다.", "장비를 눌러 '한 줄 재련'을 고르면 옵션 한 줄만 다시 뽑습니다. 전과 후를 보고 고릅니다.", ["사냥꾼의 집", () => advMenu("hunt")]];
    MINF.ep = ["에픽 정수", "에픽과 세트 장비를 분해하면 나옵니다.", "신화 장비에 도감에 있는 에픽 효과나 세트 한 조각을 새겨 넣습니다.", ["신화 제작대", () => advMenu("myth")]];
    var myN = () => AD.ext.myN | 0, myCost = (s = mySel || myGoal()) => { let i = MYK.indexOf(s); return {ingot: 2 + i * 2, ht: 3 + i, oath: i ? 2 + i * 2 : 0, gold: Math.round(1e4 * 1.6 ** i / 1e3) * 1e3} }, myKey = s => s === "w" ? "w" + T.cls : s, myHas = s => [T.eq[s], ...T.bag, ...AD.stash].some(x => x && x.q === 5 && x.s === s && (s !== "w" || x.wt === T.cls));
    var myReq = s => { let c = myCost(s), z = slotZ(s); return [["bp" + s, 1], ["ingot", c.ingot], ["ht" + z, c.ht], ["oath", c.oath]].filter(x => x[1]) }, myOk = s => T.lv >= MYO[s][1] && k.gold >= myCost(s).gold && myReq(s).every(([m, n]) => mtN(m) >= n), myGoal = () => { let g = AD.ext.myG; return g && zf[g] ? g : "w" };
    // 제작서는 다섯 번 안에 하나. 아직 없는 부위부터
    function bpGive(z, D = DD()) { let L = HZS[z].filter(s => MYO[s][0] <= D && !mtN("bp" + s) && !(AD.ext.my || {})[myKey(s)]); if (!L.length) return 0; let g = myGoal(), s = L.includes(g) ? g : um(L); mAdd("bp" + s, 1); return MATN["bp" + s][0] }
    RDX.push((z, d, g, og, got) => {
        let D = d + off(z); if (D >= 10) { let n = (g ? 1 : 2) + (g < og ? 1 : 0); mAdd("re", n); got.push(`재련석 ${n}개`) } if (Math.random() < .04 && AD.bagX + mtN("bagx") < 10) { mAdd("bagx", 1); got.push("가방 확장 주머니") }
        if (D >= MYDD) { let n = 1 + (D / 30 | 0) + (Math.random() < [.5, .3, .15, 0][g]); mAdd("ht" + z, n); got.push(`${HNM[z]} ${n}개`); let P = AD.ext.bpP = (AD.ext.bpP | 0) + 1; if (P >= 5 || g === 0 && g < og || Math.random() < .12) { let r = bpGive(z, D); if (r) AD.ext.bpP = 0, got.push(r) } if (mtN("bp" + myGoal()) || slotZ(myGoal()) === z) got.push(goalTxt()) }
        btAdd("raid", 1, z)
    });
    var goalTxt = () => { let s = myGoal(); return `목표 ${MY[myKey(s)].n}: ${myReq(s).map(([m, n]) => `${m.startsWith("bp") ? "제작서" : m.startsWith("ht") ? "심장" : m === "ingot" ? "주괴" : "파편"} ${Math.min(mtN(m), n)}/${n}`).join(", ")}` };
    // 시련 보스: 난이도 15부터 주괴, 35부터 심연 조각
    function trialMat() { btAdd("floor", 1); if (DD() < MYDD) return; let D = DD(), n = 1 + (D / 25 | 0) + (Math.random() < .3); mAdd("ingot", n); if (D >= 35) { let a = 1 + ((D - 35) / 12 | 0); mAdd("ab", a); da(3.2, () => ro(T.x, 2.6, T.z, "심연 조각 +" + a, "#b89aff", 1.2)) } da(2.4, () => ro(T.x, 2.6, T.z, "불멸의 주괴 +" + n, "#ff9ab8", 1.2)) }

    /* ----- 신화 제작대 ----- */
    var mySel = "";
    function mythView(bk) {
        let s = mySel || myGoal(), c = myCost(s), M = MY[myKey(s)], h = myHas(s), it = mythMake(s, {wt: T.cls});
        return `<p class="mt"><b>신화 제작대</b> · 금화 ${k.gold.toLocaleString()}</p><div class="myg">${MYK.map(x => { let o = myHas(x); return `<button data-hb="my:${x}" class="${x === s ? "on" : ""}${o ? " hv" : ""}"><span class="cell q5" style="--q:${rn[5].c}">${icItem({s: x, q: 5, wt: T.cls})}</span><small>${zf[x]}</small>${o ? "<u>가짐</u>" : myOk(x) ? "<u class='ok'>가능</u>" : x === myGoal() ? "<u>목표</u>" : ""}</button>` }).join("")}</div>
        <div class="myb"><h3>${M.n}</h3><p class="fx">${M.d}</p><p class="none">레벨 ${it.lv} 기준: ${Object.entries(it.st).map(([a, v]) => stTxt(a, v)).join(", ")}. 내 레벨을 따라 100까지 자랍니다.</p>
        ${myReq(s).map(([m, n]) => { let v = mtN(m), ok = v >= n; return `<p class="myr"><span>${MATN[m][0]}</span><i><u style="width:${Math.min(100, v / n * 100)}%"></u></i><b class="${ok ? "up" : ""}">${v}/${n}</b>${ok ? "" : `<button class="btn q" data-hb="mg:${m}">얻으러 가기</button>`}</p>` }).join("")}<p class="myr"><span>금화</span><i><u style="width:${Math.min(100, k.gold / c.gold * 100)}%"></u></i><b class="${k.gold >= c.gold ? "up" : ""}">${c.gold.toLocaleString()}</b></p>
        <p class="gt">${s === "w" ? "첫 신화입니다. 재료가 가장 적게 들고, 제작서는 시련 10층 관문을 처음 넘으면 받습니다." : `제작서는 ${dTxt(MYO[s][0], slotZ(s))}부터 보스 토벌에서 나옵니다.`}</p>${T.lv < MYO[s][1] ? `<p class="dn">레벨 ${MYO[s][1]}부터 만들 수 있습니다. 재료는 미리 모아 두세요.</p>` : ""}<div class="r2"><button class="btn" data-hb="mk:${s}"${myOk(s) ? "" : " disabled"}>만들기</button>${s === myGoal() ? '<button class="btn q" disabled>목표로 정함</button>' : `<button class="btn q" data-hb="mt:${s}">목표로 정하기</button>`}</div>${s === "w" ? '<button class="btn q" data-hb="mw:1">1분 빌려 써 보기</button>' : ""}${h ? `<button class="btn q" data-hb="mc:${s}">효과 새겨 넣기</button><button class="btn q" data-hb="tz:${s}">초월하기</button>` : ""}</div>${bk("chal")}`
    }
    HVW.push((v, bk) => v === "myth" ? mythView(bk) : "");
    HACT.my = s => { mySel = s; advMenu("myth") }; HACT.mt = s => { AD.ext.myG = s; advSave(); advMenu("myth"); stToast(`${zf[s]}을(를) 목표로 정했습니다`.replace("을(를)", josa(zf[s], "을", "를").slice(-1))) };
    HACT.mg = m => { if (m === "oath") return advMenu(T.lv < 30 ? "chal" : "exp"); if (m === "ingot") return advMenu("zones"); advMenu("raid") };
    HACT.mk = s => {
        if (!myOk(s)) return; let c = myCost(s), M = MY[myKey(s)]; gDlg(`<h3>${M.n}</h3><p>재료와 금화 ${c.gold.toLocaleString()}을 써서 만듭니다. 실패하지 않습니다.</p>${gB("go", "만들기")}${gB("x", "돌아가기", 1)}`, {go: () => {
            if (!myOk(s)) return; k.gold -= c.gold; for (let [m, n] of myReq(s)) AD.mat[m] -= n; let it = mythMake(s, {wt: T.cls}), o = T.eq[s]; AD.ext.my = AD.ext.my || {}; AD.ext.my[myKey(s)] = 1; AD.ext.myN = myN() + 1; it.e = 0; T.bag.push(it); it.nw = 1; let n = MYK.find(x => !myHas(x)); if (n && myGoal() === s) AD.ext.myG = n; bagDirty = 1; uo(); advSave(); ee("legend"); fxFlash("#ff5a86", 900); for (let f of MYX) f(s);
            gDlg(`<div class="mym"><span class="cell q5" style="--q:${rn[5].c}">${icItem(it)}</span></div><h3>${it.n}</h3><p class="fx">${M.d}</p><p>${itPw(it) > ne.pw ? `입으면 전투력 ${arr(itPw(it) - ne.pw)}` : "지금 장비의 강화와 보석이 더 셉니다. 강화하면 넘어섭니다."}</p>${gB("on", "바로 입기")}${gB("cv", "효과 새겨 넣기", 1)}${gB("x", "닫기", 1)}`, {on: () => { setEq(() => { T.bag = T.bag.filter(x => x !== it); if (o) T.bag.push(o); T.eq[s] = it }); advSave(); advMenu("myth") }, cv: () => HACT.mc(s), x: () => advMenu("myth")})
        }})
    };
    var MYX = [];
    // 새겨 넣기: 도감에 있는 에픽 효과 하나, 또는 세트 한 조각. 언제든 바꾼다
    var CVN = 10;
    HACT.mc = s => {
        let it = [T.eq[s], ...T.bag].find(x => x && x.q === 5 && x.s === s && (s !== "w" || x.wt === T.cls)); if (!it) return stToast("이 직업의 가방으로 먼저 꺼내세요");
        let E = Object.entries(EP).filter(([id, e]) => e.s === s && (!e.c || e.c === it.wt) && AD.got[id]), S = SETN[s] ? SETS.map((x, i) => [i, x]).filter(([i, x]) => x.cl === T.cls && AD.got["s" + i + s]) : [], L = [...E.map(([id, e]) => ["e" + id, e.n, e.d, it.ep === id]), ...S.map(([i, x]) => ["s" + i, x.n + " 세트 한 조각", "이 신화를 그 세트의 한 부위로 칩니다. " + x.b.map(b => b[0] + "개: " + b[1]).join(" / "), it.cs === i])];
        gDlg(`<h3>${it.n}에 새기기</h3><p>한 번에 하나만 새겨집니다. 에픽 정수 ${CVN}개가 들고, 언제든 다른 것으로 바꿀 수 있습니다. 지금 ${mtN("ep")}개.</p><div class="cvl">${L.map(x => `<button data-gx="${x[0]}" class="${x[3] ? "on" : ""}"${x[3] || mtN("ep") < CVN ? " disabled" : ""}><b>${x[1]}${x[3] ? " (새겨짐)" : ""}</b><small>${x[2]}</small></button>`).join("") || `<p class="none">이 부위의 에픽이나 세트를 한 번이라도 얻으면 여기에 나옵니다.</p>`}</div>${gB("x", "닫기", 1)}`, {x: () => AD.view === "myth" && advMenu("myth"), pick: v => {
            if (mtN("ep") < CVN) return; AD.mat.ep -= CVN; delete it.ep; delete it.cs; if (v[0] === "e") it.ep = v.slice(1); else it.cs = +v.slice(1); setEq(() => { }); advCalc(it); ne = advStat(T.eq); bagDirty = 1; uo(); advSave(); ee("legend"); HACT.mc(s)
        }})
    };
    // 에픽 효과 바꾸기: 얻어 본 같은 부위 에픽의 효과로 바꾼다. 이름과 옵션은 그대로, 효과만 바뀐다
    var CXN = 5, epAll = 0; function epCarve(it) {
        let now = it.cx || it.ep, on = advOn(it), can = usable(it), P = id => { let x = {...it, cx: id === it.ep ? void 0 : id}; advCalc(x); return on ? advPw({...T.eq, [it.s]: x}) : can ? itPw(x) : 0 }, p0 = P(now);
        let A = Object.entries(EP).filter(([id, e]) => e.s === it.s && (!e.c || e.c === (it.wt || T.cls))), L = A.filter(([id]) => AD.got[id] || id === it.ep).map(([id, e]) => ({id, e, d: P(id) - p0})).sort((a, b) => b.d - a.d), N = A.filter(([id]) => !AD.got[id] && id !== it.ep), bst = L[0] && L[0].d > 0 ? L[0].id : "";
        gDlg(`<h3>${it.n}의 효과 바꾸기</h3><p>효과는 하나만 붙습니다. 고르면 지금 효과가 사라지고 새 효과로 바뀝니다. 이름과 옵션, 강화, 보석은 그대로입니다.</p><p class="gt">에픽 정수 ${CXN}개가 듭니다. 지금 ${mtN("ep")}개</p><div class="cvl">${L.map(({id, e, d}) => `<button data-gx="${id}" class="${id === now ? "on" : ""}"${id === now || mtN("ep") < CXN ? " disabled" : ""}><b>${e.n}${id === now ? " (지금 효과)" : id === bst ? ' <i class="spt">추천</i>' : ""}${d && can ? " " + arr(d) : ""}</b><small>${e.d}</small></button>`).join("")}</div>${N.length ? `<p class="none">아직 못 얻은 효과: ${N.map(([, e]) => e.n + (e.z ? ` (${STG[e.z].n})` : "")).join(", ")}. 그 에픽을 한 번 주우면 여기서 고를 수 있습니다.</p>` : ""}${gB("mi", "에픽 정수 얻는 법", 1)}${gB("x", "닫기", 1)}`, {mi: () => matInfo("ep"), pick: v => {
            if (mtN("ep") < CXN || v === now) return; AD.mat.ep -= CXN; if (v === it.ep) delete it.cx; else it.cx = v; setEq(() => { }); advCalc(it); ne = advStat(T.eq); bagDirty = 1; uo(); advSave(); ee("legend"); gdClose(); if (k.mode === "bag") { Ic(); advTip(it) } advNote(`효과가 「${EP[v].n}」으로 바뀌었습니다`)
        }})
    }
    Dt("pane").addEventListener("click", e => { let b = e.target.closest("[data-ea]"); if (b) epAll = +b.dataset.ea }, !0);
    // 1분 빌려 쓰기: 저장되는 장비는 건드리지 않고 능력치와 모습만 잠깐 바꾼다
    var TRY = null; HACT.mw = () => mythTry(); function mythTry(end) { TRY = {end, t: 0, n: 0}; spGo("myt", k.zone, Math.max(1, recF(k.zone))) }
    SPM.myt = 1; SPH.myt = () => MY["w" + T.cls].n + " 빌려 쓰기";
    SPS.myt = () => { let w = mythMake("w", {wt: T.cls}); TRY = TRY || {t: 0, n: 0}; TRY.eq = {...T.eq, w}; TRY.ne = advStat(TRY.eq); ne = TRY.ne; T.hp = ne.hp; advDress(Xe.k, TRY.eq); oo(w.n, "네 번째 공격마다 무슨 일이 일어나는지 보세요", 3200) };
    SPT.myt = i => {
        if (!TRY || !TRY.eq) return; if (ne !== TRY.ne) TRY.ne = ne = advStat(TRY.eq); TRY.t += i; io(`남은 시간 ${Math.max(0, Math.ceil(60 - TRY.t))}초`); if (T.st !== "dead") T.hp = Math.max(T.hp, ne.hp * .3);
        if (TRY.t < 57 && !Me.some(alive) && !k.queue.length) { TRY.n++; for (let j = 0; j < 7; j++) { let a = j / 7 * 6.28, p = {x: T.x + Math.sin(a) * 6, z: T.z + Math.cos(a) * 6}; Qr(p, 1); Qf(j === 6 && TRY.n % 2 === 0 ? "warrior*" : um(["miner", "husk", "miner"]), p.x, p.z) } }
        if (TRY.t >= 60 && !TRY.o) { TRY.o = 1; let e = TRY.end, w = MY["w" + T.cls]; gDlg(`<h3>${w.n}</h3><p>${w.d}</p><p>레벨 ${MYLV}부터 진짜로 만들 수 있습니다. 시련 10층 관문을 넘으면 제작서를 받습니다.</p>${gB("b", "신화 제작대 보기")}${gB("x", "나가기", 1)}`, {b: () => { goHome(1); advMenu("myth") }, x: () => { goHome(1); e && e() }}) }
    };
    function tryOff() { if (TRY && TRY.eq) { TRY = null; ne = advStat(T.eq); T.hp = Math.min(T.hp, ne.hp); advDress(Xe.k, T.eq) } }

    /* ===== 의뢰: 하루 제한 없이, 끝내면 다음 것이 나온다. 늘 셋 ===== */
    var BTK = {kill: ["괴물 처치", [120, 200, 300]], elite: ["정예 처치", [8, 14, 20]], raid: ["보스 토벌", [2, 3, 5]], floor: ["시련 층 정복", [2, 3, 4]], exp: ["맹세의 원정 승리", [1, 1, 2]], rift: ["균열 통과", [1, 2, 3]]};
    var btL = () => { let L = AD.ext.bt; if (!Array.isArray(L)) L = AD.ext.bt = []; L = AD.ext.bt = L.filter(b => b && BTK[b.k]).slice(0, 3); while (L.length < 3) L.push(btNew(L)); return L };
    function btNew(L) { let K = Object.keys(BTK).filter(x => !L.some(b => b.k === x) && (x !== "exp" || T.lv >= 30 && ptWho().length) && (x !== "rift" || T.lv >= 20 && HACT.rf) && (x !== "raid" || ZK.some(z => raidL(z).length))), i = um([0, 0, 1, 1, 2]), x = um(K); return {k: x, i, n: BTK[x][1][i], c: 0} }
    function btAdd(x, n) { if (T.lv < 10 || !AD.name || !["exp", "rift"].includes(x) && !k.story && DD() < btD()) return; for (let b of btL()) if (b.k === x && b.c < b.n) { b.c = Math.min(b.n, b.c + n); b.c >= b.n && da(1.4, () => stToast(`의뢰 완료: ${BTK[b.k][0]}. 사냥꾼의 집에서 상을 받으세요`)) } }
    // 의뢰를 세어 주는 난이도: 지금 스스로 싸울 수 있는 가장 높은 난이도의 7할
    var btD = () => { let D = 1; for (let z of ZK) if (canAuto(1, z)) D = Math.max(D, recF(z) + off(z)); return Math.max(1, Math.round(D * .7)) };
    var btRw = b => { let w = b.i + 1, D = Math.max(1, Math.round(T.lv / 2.2)), R = {gold: Math.round(w * 900 * (1 + D * .3)), stone: w * (8 + D), re: w + 1}, nx = (AD.ext.btN | 0) + 1; if (nx % 8 === 0 && AD.bagX + mtN("bagx") < 10) R.bagx = 1; if (nx % 3 === 0) R.egg = 1; if (T.lv >= 30) R["ht" + slotZ(myGoal())] = w; return R }, rwTxt = R => Object.entries(R).map(([x, n]) => x === "gold" ? `금화 ${n.toLocaleString()}` : x === "stone" ? `강화석 ${n}` : x === "egg" ? "펫 알" : `${MATN[x][0]} ${n}`).join(" · "), rwGive = R => { for (let x in R) x === "gold" ? k.gold += R[x] : x === "stone" ? AD.stone += R[x] : x === "egg" ? AD.eggs.push({q: wpick([[0, 60], [1, 28], [2, 10], [3, 2]]), n: 200}) : mAdd(x, R[x]) };
    HACT.bt = i => { let L = btL(), b = L[+i]; if (!b || b.c < b.n) return; let R = btRw(b); rwGive(R); AD.ext.btN = (AD.ext.btN | 0) + 1; L[+i] = btNew(L.filter(x => x !== b)); ee("legend"); uo(); advSave(); advMenu("hunt"); stToast(rwTxt(R) + "을 받았습니다") };
    HACT.bx = i => { let L = btL(), b = L[+i]; L[+i] = btNew(L); advSave(); advMenu("hunt") };
    var btN = () => T.lv < 10 ? 0 : btL().filter(b => b.c >= b.n).length;

    /* ----- 사냥꾼의 집: 보스 토벌, 의뢰, 끝없는 전장을 한곳에 ----- */
    var HNT = [{id: "raid", n: "보스 토벌", d: () => "이겨 본 보스에게 바로 갑니다. 심장과 제작서, 재련석", lv: 10, im: "b_c", go: () => advMenu("raid")}];
    CHL.push({id: "hunt", n: "사냥꾼의 집", d: () => btN() ? `끝낸 의뢰 ${btN()}개, 상을 받으세요` : "의뢰와 끝없는 전장. 타르가 기다립니다", u: btN, lv: 10, im: "b_l", go: () => advMenu("hunt")}, {id: "myth", n: "신화 제작대", d: () => T.lv < 15 ? "시련 10층 관문을 넘으면 첫 제작서를 받습니다" : goalTxt(), lv: 1, im: "b_f", go: () => advMenu("myth")});
    HVW.push((v, bk) => v !== "hunt" ? "" : `<p class="mt"><b>사냥꾼의 집</b> · 타르</p><div class="chl">${HNT.map(c => `<button class="mode${T.lv < c.lv ? " lk" : ""}" data-hb="h:${c.id}"${T.lv < c.lv ? " disabled" : ""} style="background-image:url(${aURL(c.im)})"><b>${c.n}</b><small>${T.lv < c.lv ? `레벨 ${c.lv}에 열립니다` : c.d()}</small></button>`).join("")}</div><h4 class="bth">의뢰 <small>${ZK.filter(z => btD() > off(z)).map(z => dTxt(btD(), z)).join(", ")}부터 세어집니다. 이야기와 원정, 균열은 언제나 세어집니다</small></h4><div class="btl">${btL().map((b, i) => { let ok = b.c >= b.n; return `<div class="${ok ? "ok" : ""}"><b>${BTK[b.k][0]} ${b.c}/${b.n}</b><i><u style="width:${b.c / b.n * 100}%"></u></i><small>${rwTxt(btRw(b))}</small>${ok ? `<button class="btn" data-hb="bt:${i}">상 받기</button>` : `<button class="btn q" data-hb="bx:${i}">바꾸기</button>`}</div>` }).join("")}</div>${bk("chal")}`);
    HACT.h = id => HNT.find(x => x.id === id).go();
    NXT.push(() => btN() ? {t: "의뢰 상 받기", s: `끝낸 의뢰가 ${btN()}개 있습니다`, go: () => advMenu("hunt")} : null, () => { let s = myGoal(); return myOk(s) && !myHas(s) ? {t: `${MY[myKey(s)].n} 만들기`, s: "신화 재료를 다 모았습니다", go: () => { mySel = s; advMenu("myth") }} : null });

    /* ----- 꺼 둔 보상: 10분부터, 최대 12시간. 창은 하나만 ----- */
    function idleGift() {
        let now = Date.now(), t0 = AD.t0 || 0; AD.t0 = 0; if (!t0 || T.lv < 10) return; let m = Math.min(720, (now - t0) / 6e4); if (!(m >= 10)) return; let D = recF(k.zone) + off(k.zone), h = m / 60, R = {gold: Math.round(h * 1500 * (1 + D * .3)), stone: Math.round(h * (6 + D * .8))}; if (T.lv >= 20 && h >= 1) R.re = h | 0; let xp = T.lv >= 100 ? 0 : Math.round(xc() * Math.min(1.5, h * .15));
        let f = () => { if (k.mode !== "menu" || !["home", "chal"].includes(AD.view) || TU || !Dt("gd").hidden) return setTimeout(f, 800); rwGive(R); xp && Ag(xp); advSave(); gDlg(`<h3>쉬는 동안 모은 것</h3><p>${h >= 1 ? (h | 0) + "시간 " : ""}${Math.round(m % 60)}분 동안 ${STG[k.zone].n}에서 사냥했습니다.</p><p class="gt">${rwTxt(R)}${xp ? ` · 경험치 ${Math.round(xp).toLocaleString()}` : ""}</p><p class="none">12시간까지 쌓입니다.</p>${gB("x", "받기")}`, {x: () => advMenu(AD.view)}); ee("level") }; let nm = AD.name; setTimeout(() => AD.name === nm && f(), 700)
    }

    /* ----- 한 줄 재련 ----- */
    var reCost = i => 1 + (i.lv / 30 | 0);
    function reLine(i, j) { let n = reCost(i); if (!i.o[j]) return; if (mtN("re") < n) return advNote(`재련석이 모자랍니다 (${mtN("re")}/${n})`); AD.mat.re -= n; let O = i.o.map(o => ({...o})), kk = O[j].k; { let P = OPOOL[i.s].filter(a => !O.some((o, x) => x !== j && o.k === a)); kk = um(P) } O[j] = advRoll(kk, i); advRr = {i, o: O, j}; ee("level"); uo(); advSave(); advTip(i, "re") }
    function reDlg(i) { let n = reCost(i); gDlg(`<h3>한 줄 재련</h3><p>다시 뽑을 옵션을 고르세요. 종류와 수치가 함께 바뀝니다. 재련석 ${n}개가 들고, 지금 ${mtN("re")}개 있습니다. 마음에 안 들면 원래대로 둘 수 있습니다.</p><div class="cvl">${i.o.map((o, j) => `<button data-gx="${j}"${mtN("re") < n ? " disabled" : ""}><b>${stTxt(o.k, enV(o.k, o.v, enO(i.e || 0)))}</b><small>${starTxt(o)}</small></button>`).join("")}</div>${gB("x", "닫기", 1)}`, {pick: j => { gdClose(); reLine(i, +j) }}) }

    NOTE.push(["신화 장비", "무기부터 하나씩 만듭니다. 첫 무기는 시련 10층 관문에서 제작서를 받아 레벨 30에 만들고, 다음은 갑옷입니다. 나머지는 높은 층일수록 새 제작서가 나옵니다. 실패하지 않습니다. 주괴는 시련, 심장과 제작서는 보스 토벌, 파편은 맹세의 원정에서 나옵니다. 심장은 무대마다 다르고 만들 수 있는 부위도 다릅니다. 만든 신화는 내 레벨을 따라 자라니 버릴 일이 없습니다."],
        ["신화에 새기기", "도감에 있는 에픽 효과 하나, 또는 세트 한 조각을 신화에 새깁니다. 에픽 정수가 들고 언제든 바꿉니다. 정수는 에픽과 세트를 분해하면 나옵니다."],
        ["의뢰와 재련석", "사냥꾼의 집에 의뢰가 늘 셋 있습니다. 끝내면 다음 것이 나옵니다. 재련석은 장비 옵션 한 줄만 다시 뽑는 돌입니다. 전과 후를 보고 고릅니다."],
        ["꺼 둔 보상", "게임을 꺼 두어도 알맞은 층에서 사냥한 만큼 금화와 강화석, 경험치가 쌓입니다. 12시간까지 쌓입니다."]);
    TUX.push((home, play, t, M) => {
        if (home && !t.myB && AD.name && ST().act.ice >= 5) { t.myB = 1; let s = MYK.find(x => !mtN("bp" + x) && !myHas(x)); if (s) mAdd("bp" + s, 1), stToast(`하르겐의 재에서 ${MATN["bp" + s][0]}를 찾았습니다`); advSave() }
        if (home && !t.myth && AD.name && mtN("bpw") > 0) { return tuRun("myth", M([{w: "mor", t: () => `이건 신화 제작서일세. 「${MY["w" + T.cls].n}」, 자네 손에 맞을 물건이야.`}, {w: "mor", t: "재료가 모이면 내가 만들어 주지. '신화 제작대'에서 1분 동안 빌려 써 볼 수도 있네.", el: hbEl("c:myth")}], ["menu"])) }
        if (home && !t.inv && mtN("re") > 0 && T.bag.concat(Object.values(T.eq)).some(x => x && x.o.length && x.q < 5)) return tuRun("inv", M([{w: "mor", t: "재련석이구먼. 장비를 눌러 '한 줄 재련'을 고르면 마음에 안 드는 옵션 하나만 다시 뽑네. 전과 후를 보고 고르게.", el: () => qSel('[data-hb="bag"]')}], ["menu"]))
    });
