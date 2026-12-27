    /* ===== 직업 ===== */
    var CLS = {
        k: {n: "전사", d: "느리지만 잘 안 죽습니다. 방어력의 일부가 공격력이 됩니다.", hp: 1.35, atk: 1.02, dr: .84, ms: 5.2, crit: 0},
        m: {n: "마법사", d: "불과 별을 부르는 화려한 마법. 스킬 피해가 더 잘 붙고, 위험할 때 보호막이 저절로 켜집니다.", hp: .85, atk: 1.22, dr: 1, ms: 5.6, crit: 0},
        r: {n: "궁수", d: "빠르게 움직이며 쏩니다. 치명타가 세고, 공격 속도가 쌓이면 화살이 늘어납니다.", hp: 1.12, atk: .98, dr: .96, ms: 6.4, crit: 10}
    };
    /* 실제로 때리는 힘을 재서 넣은 값. 단위는 '초당 공격력의 몇 배'
       BRATE 기본 공격만 했을 때, SKD 스킬 한 번이 넣는 피해(맞는 적 수까지 친 값), EFD 에픽·세트 효과가 초당 더하는 피해 */
    var BRATE = {k: 2.5, m: 3, r: 2.9}, CASTT = {whirl: 1.7, slam: .85, dash: .34, cry: .7, wave: .55, sword: .6, ball: .5, nova: .5, chain: .45, wall: .5, meteor: .7, hole: .7, fan: .42, bomb: .45, leap: .42, rain: .5, rapid: 0, beam: .6, rush: 4, quake: .7, blood: .5, judge: .7, doom: 1, blink: 1, zero: .7, tempest: .5, drake: .8, star: 1, wind: 0, swarm: .55, shade: .5, sweep: .95, comet: 1},
        SKD = {whirl: 6.8, slam: 3.5, dash: 3.2, cry: .5, wave: 9, sword: 24, ball: 3.3, nova: 2.6, chain: 2.8, wall: 9.6, meteor: 17.3, hole: 25, fan: 2.4, bomb: 3.6, leap: 1.6, rain: 7.5, rapid: 0, beam: 23, rush: 13, quake: 18, blood: 26, judge: 34, doom: 85, blink: 7, zero: 20, tempest: 36, drake: 37, star: 104, wind: 9, swarm: 24, shade: 36, sweep: 33, comet: 110},
        EFD = {boom: .9, bolt: .5, after: .7, orb: .9, butch: .5, star: .3, coin: .2, ember: .6, trail: .5, chill: 0, nova: .5, shard: .2, frost: .3, static: .55, pylon: .55, tenth: .5, storm: .4, venom: .4, bloom: .4, brood: .3, mist: .3, thorn: .3, snake: .2, flask: .1, roll: .15, ashes: .2};
    /* 능력치 계산. eq 를 바꿔 넣으면 '입었을 때'를 미리 볼 수 있다. 어느 직업의 장비와 스킬이든 넣으면 답이 나온다 (동료 원정에서 쓴다) */
    // 같은 장비면 직업끼리 전투력이 비슷하고 공격 7, 생존 3 쯤이 되게 재서 맞춘 값 [때리는 힘, 버티는 힘]. 레벨이 오를수록 때리는 힘이 훨씬 빨리 크므로 생존은 레벨만큼 무겁게 친다
    var PWK = {k: [1, .129], m: [.82, .246], r: [.95, .173]}, pwLv = lv => Math.exp(.0237 * Math.min(100, lv));
    var asM = i => 1 + i.as / 100, cdOf = (s, i) => Math.max(.5, s.cd * (1 - i.cdr / 100) * (i.cm[s.id] || 1) / asM(i));
    var Kdef = lv => 36 + lv * 1.5;
    function advStat(eq, lv = T.lv, cls = T.cls, sl = AD.sl[cls]) {
        let C = CLS[cls], i = {atk: 10 + lv * 1.3, hp: 100 + lv * 9, def: 1 + lv * .5, crit: 6 + C.crit, cd: 60 + C.crit * 3, as: 0, ms: 0, sk: 0, cdr: 0, bd: 0, all: 0, ra: 0, dmr: 0, gf: 0, mf: 0, atkp: 0, hpp: 0, defp: 0, lsp: 0, fx: {}, fl: {}, act: [], sm: {}, cm: {}};
        for (let t of Object.values(eq)) if (t) { for (let e in t.st) i[e] = (i[e] || 0) + t.st[e]; let m = fxM(t); for (let e of [t.fx, t.my, t.my2]) if (e) i.fx[e] = Math.max(i.fx[e] || 0, m) }
        petAdd(i); growAdd(i, lv);
        let S = i.set = advSets(eq); i.dmr = Math.min(40, i.dmr); i.dr = C.dr * (i.fx.thorn ? 1 - .15 * i.fx.thorn : 1) * (1 - i.dmr / 100);
        S.forEach((n, si) => { if (n >= 6) i.six = si; for (let c of [2, 4, 6]) if (n >= c) { let x = SETS[si].x[c]; i.dr *= x.dr || 1; for (let e in x.add) i[e] += x.add[e]; if (x.fl) for (let e of x.fl.split(" ")) i.fl[e] = 1; if (x.act) i.act.push({...x.act, id: si}); Object.assign(i.sm, x.sm); Object.assign(i.cm, x.cm) } }); growSk(i, cls);
        i.def = i.def * (1 + i.defp / 100); if (cls === "k") i.atk += i.def * .15; i.atk = Math.round(i.atk * (1 + i.atkp / 100) * C.atk); i.hp = Math.round(i.hp * (1 + i.hpp / 100) * C.hp); i.def = Math.round(i.def);
        if (cls === "m") i.sk = Math.round(i.sk * 1.3 * 10) / 10; i.crit = Math.min(75, i.crit); i.as = Math.min(100, i.as); i.ms = Math.min(45, i.ms); i.cdr = Math.min(45, i.cdr); i.ra = Math.min(60, i.ra); i.rf = i.rc = i.rl = i.rp = i.ra; i.ls = 0; i.ll = 0;
        i.arw = cls === "r" ? (i.as >= 25) + (i.as >= 50) : 0;          // 궁수: 공격 속도 25%, 50% 에서 화살이 하나씩 늘어난다
        // 전투력 = 공격 + 생존 (12-28 사장님 결정: 더하면 딱 맞게). 낀 스킬 넷을 차례로 쓰고 남는 시간에 기본 공격을 한다고 보고 센다.
        // 공격 속도는 기본 공격과 스킬(시전, 재사용)을 모두 빠르게 한다
        let f = i.fx, busy = 0, sk = 0, buff = 1; for (let n of SK && sl || []) { let s = SK[cls][n]; if (!s || lv < s.lv) continue; let cd = cdOf(s, i) + .5; busy += CASTT[s.id] / asM(i) / cd; sk += SKD[s.id] * (i.sm[s.id] || 1) / cd; if (s.id === "cry") buff += .35 * Math.min(1, 8 / cd); if (s.id === "rapid") buff += .5 * Math.min(1, 8 / cd); if (s.id === "wind") buff += .25 * Math.min(1, 5 / cd) }
        let ef = i.pef || 0; for (let e in f) ef += (EFD[e] || 0) * f[e]; if (i.fl.met) ef += .6; if (i.six >= 0) ef += SETS[i.six].sx.d / (SETS[i.six].sx.cd + 1); if (i.fl.cbolt) ef += .5; for (let a of i.act) ef += a.cd ? a.d / a.cd * (a.k === "chain" ? 1.3 : 1) : a.d / a.on * .7;
        let basic = BRATE[cls] * Math.max(.25, 1 - busy) * asM(i) * (1 + .45 * (f.dbl || 0)) * (1 + .3 * i.arw), crit = 1 + i.crit / 100 * i.cd / 100,
            dps = i.atk * crit * buff * (basic + sk * (1 + i.sk / 100) + ef) * (1 + i.all / 100) * (1 + i.bd / 200) * (1 + .15 * (f.exec || 0)) * (1 + .08 * (f.seal || 0)) * (f.feast ? 1.1 : 1) * (f.chill || i.fl.shatter ? 1 + .12 * (f.chill || 1) : 1),
            ehp = i.hp * (1 + i.def / Kdef(lv)) / i.dr / (1 - i.ra / 100) * (1 + (f.revive ? .25 : 0) + (i.fl.rgn ? .12 : 0) + (f.regen ? .12 : 0) + (f.feast ? .12 : 0) + (f.bloom ? .1 : 0) + (f.za ? .1 : 0) + (f.zb ? .15 : 0) + Math.min(.6, i.lsp * .12));
        i.dps = dps; i.ehp = ehp; i.pa = Math.round(dps * PWK[cls][0]); i.ps = Math.round(ehp * PWK[cls][1] * pwLv(lv)); i.pw = i.pa + i.ps; return i
    }
    var advPw = eq => advStat(eq).pw;
    // 똑같이 강화하면: 고른 것을 지금 입은 것과 같은 강화 단계로 맞춰 견준다. 추천과 분해는 이 값으로 정한다
    var evenE = t => { let c = T.eq[t.s]; if (!c || (t.e || 0) >= (c.e || 0)) return t; let x = {...t, e: c.e, g: [...(t.g || [])]}; for (let j = 0; j < t.sk; j++) if (!x.g[j] && (c.g || [])[j]) x.g[j] = c.g[j]; advCalc(x); return x };
