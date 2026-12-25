    /* ===== 직업 ===== */
    var CLS = {
        k: {n: "전사", d: "느리지만 잘 안 죽습니다. 가까이 붙어 크게 벱니다.", hp: 1.35, atk: 1.02, dr: .84, ms: 5.2, crit: 0},
        m: {n: "마법사", d: "불과 별을 부르는 화려한 마법. 몸이 약하지만 위험할 때 보호막이 저절로 켜집니다.", hp: .85, atk: 1.22, dr: 1, ms: 5.6, crit: 0},
        r: {n: "궁수", d: "빠르게 움직이며 쏩니다. 치명타가 셉니다.", hp: .95, atk: .98, dr: 1, ms: 6.4, crit: 10}
    };
    /* 능력치 계산. eq를 바꿔 넣으면 '입었을 때'를 미리 볼 수 있다 */
    var Kdef = lv => 36 + lv * 7.5;
    function advStat(eq, lv = T.lv, cls = T.cls) {
        let C = CLS[cls], i = {atk: 11 + lv * 2.4, hp: 100 + lv * 14, def: 1 + lv * .8, crit: 6 + C.crit, cd: 80 + C.crit * 3, as: 0, ls: 0, ll: 0, ms: 0, sk: 0, cdr: 0, bd: 0, all: 0, rf: 0, rc: 0, rl: 0, rp: 0, ra: 0, gf: 0, mf: 0, fx: {}, fl: {}, act: [], sm: {}, cm: {}}, PMx = 0, EMx = 0;
        for (let t of Object.values(eq)) if (t) { for (let e in t.st) i[e] += t.st[e]; t.fx && (i.fx[t.fx] = 1) }
        let P = AD.pets && AD.pets[AD.pet]; if (P) i[PET[P.sp].k] += petVal(P);
        let S = i.set = advSets(eq); i.dr = C.dr * (i.fx.thorn ? .75 : 1);
        S.forEach((n, si) => { for (let c of [2, 4, 6]) if (n >= c) { let x = SETS[si].x[c]; i.atk *= 1 + (x.am || 0); i.hp *= 1 + (x.hm || 0); i.def *= 1 + (x.dm || 0); i.dr *= x.dr || 1; for (let e in x.add) i[e] += x.add[e]; if (x.fl) for (let e of x.fl.split(" ")) i.fl[e] = 1; if (x.act) i.act.push({...x.act, id: si}); PMx += x.pm || 0; EMx += x.em || 0 } let j = SETS[si].j; if (n >= 6 && j.c === cls) { i.atk *= 1 + j.am; Object.assign(i.sm, j.sm); Object.assign(i.cm, j.cm); PMx += j.pm } });
        i.atk = Math.round(i.atk * C.atk); i.hp = Math.round(i.hp * C.hp); i.def = Math.round(i.def);
        i.crit = Math.min(75, i.crit); i.as = Math.min(100, i.as); i.ms = Math.min(45, i.ms); i.cdr = Math.min(50, i.cdr);
        i.ll = Math.min(12, i.ll); if (cls === "m") i.ls = i.ll = 0;
        for (let e in EL) i[EL[e].r] = Math.min(75, i[EL[e].r] + i.ra);
        // 전투력 = 때리는 힘과 버티는 힘을 곱한 값. 권장 전투력과 바로 견준다
        let f = i.fx, crit = 1 + i.crit / 100 * i.cd / 100, basic = (1 + i.as / 100) * (f.dbl ? 1.8 : 1) * (i.fl.ba3 ? 5 : 1), skill = .8 * (1 + i.sk / 100) / (1 - i.cdr / 100),
            proc = 1 + (f.boom ? .4 : 0) + (f.bolt ? .3 : 0) + (f.orb ? .35 : 0) + (f.star ? .3 : 0) + (f.trail ? .2 : 0) + (f.feast ? .3 : 0) + (f.exec ? .15 : 0) + (f.thorn ? .15 : 0) + (f.chill ? .2 : 0) + (f.venom ? .4 : 0) + (f.static ? .3 : 0) + (f.nova ? .35 : 0) + (f.storm ? .3 : 0) + PMx,
            dps = i.atk * crit * (basic + skill) * proc * (1 + i.all / 100) * (1 + i.bd / 300),
            res = .35 * (1 - i.rf / 100) + .2167 * (3 - (i.rc + i.rl + i.rp) / 100),
            ehp = i.hp * (1 + i.def / Kdef(lv)) / i.dr / res * (1 + (f.revive ? .3 : 0) + EMx + (f.feast ? .15 : 0) + (f.regen ? .12 : 0) + i.ll * .03) + i.ls * 14;
        i.dps = dps; i.ehp = ehp; i.pw = Math.round(100 * Math.sqrt(dps / 27 * ehp / 137)); return i
    }
    var advPw = eq => advStat(eq).pw;

