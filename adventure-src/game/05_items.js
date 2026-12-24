    /* ===== 장비: 등급, 옵션, 에픽, 세트, 보석 ===== */
    var rn = [
            {n: "노멀", c: "#ffffff", h: 0xcfc5bd, m: 1},
            {n: "매직", c: "#7f8bff", h: 0x4a5cff, m: 1.35},
            {n: "유니크", c: "#ffe14a", h: 0xffc21a, m: 1.9},
            {n: "에픽", c: "#ff8a1c", h: 0xff6a08, m: 4.6},
            {n: "세트", c: "#2fe05a", h: 0x18e050, m: 3}
        ],
        RANK = [0, 1, 2, 3, 4],        // 귀한 순서: 노멀 < 매직 < 유니크 < 에픽 < 세트
        um = i => i[Math.random() * i.length | 0],
        ci = (i, t) => i + Math.random() * (t - i),
        zf = {w: "무기", h: "투구", s: "어깨", a: "갑옷", g: "장갑", n: "목걸이", r: "반지", b: "허리띠", p: "바지", f: "장화"},
        SLOTS = Object.keys(zf), SETSLOTS = ["h", "s", "a", "g", "p", "f"],
        ARMED = {k: "대검", m: "지팡이", r: "쇠뇌"},
        NAMES = {
            wk: ["이 빠진 대검", "단조 대검", "처형인의 대검"], wm: ["갈라진 지팡이", "흑단 지팡이", "공허의 지팡이"], wr: ["낡은 쇠뇌", "강철 쇠뇌", "사냥꾼의 쇠뇌"],
            h: ["해진 두건", "강철 투구", "파수꾼의 투구"], s: ["가죽 견갑", "강철 견갑", "파수꾼의 견갑"], a: ["누더기 흉갑", "사슬 흉갑", "판금 흉갑"],
            g: ["천 장갑", "사슬 장갑", "판금 건틀릿"], n: ["뼈 목걸이", "은 목걸이", "흑요석 목걸이"], r: ["녹슨 반지", "은 반지", "인장 반지"],
            b: ["밧줄 허리띠", "가죽 허리띠", "사슬 허리띠"], p: ["천 바지", "사슬 각반", "판금 각반"], f: ["해진 장화", "가죽 장화", "판금 장화"]
        },
        PRE = [null, ["서늘한", "굳은", "그을린", "말 없는", "벼려진", "잿빛", "검은", "단단한"], ["피로 물든", "잠들지 못하는", "저주받은", "맹세한", "불길을 삼킨", "이름 없는", "침묵하는", "무덤 속"]],
        lm = {
            atk: ["공격력", ""], hp: ["생명력", ""], def: ["방어력", ""], crit: ["치명타 확률", "%"], cd: ["치명타 피해", "%"], as: ["공격 속도", "%"], ls: ["타격당 회복", ""], ll: ["생명력 흡수", "%"],
            ms: ["이동 속도", "%"], sk: ["스킬 피해", "%"], cdr: ["재사용 감소", "%"], bd: ["정예·보스 피해", "%"], all: ["모든 피해", "%"],
            rf: ["화염 저항", "%"], rc: ["냉기 저항", "%"], rl: ["번개 저항", "%"], rp: ["독 저항", "%"], ra: ["올레지", "%"], gf: ["금화 획득", "%"], mf: ["좋은 장비 발견", "%"]
        },
        FLAT = {atk: 1, hp: 1, def: 1, ls: 1},
        EL = {f: {n: "화염", c: [2.2, .55, .08], h: 0xff5a14, r: "rf"}, c: {n: "냉기", c: [.35, 1.3, 2.6], h: 0x3aa8ff, r: "rc"}, l: {n: "번개", c: [2.1, 1.9, .5], h: 0xffe23a, r: "rl"}, p: {n: "독", c: [.45, 2.1, .25], h: 0x5fe02a, r: "rp"}},
        // 에픽: s 부위, c 직업, n 이름, d 설명, x 특수 효과, add 고정 능력, m 세기(좋은 것 1, 어중간한 것 .55)
        EP = {
            wk1: {s: "w", c: "k", n: "재의 심판", d: "세 번째 공격마다 공격력 600%의 폭발이 터집니다", x: "boom", m: 1},
            wk2: {s: "w", c: "k", n: "핏빛 참수", d: "생명력이 30% 아래인 적에게 피해 60% 증가", x: "exec", m: .6},
            wm1: {s: "w", c: "m", n: "꺼진 별의 지팡이", d: "세 번째 공격마다 공격력 600%의 폭발이 터집니다", x: "boom", m: 1},
            wm2: {s: "w", c: "m", n: "재를 읽는 자", d: "생명력이 30% 아래인 적에게 피해 60% 증가", x: "exec", m: .6},
            wr1: {s: "w", c: "r", n: "밤을 찢는 쇠뇌", d: "세 번째 공격마다 공격력 600%의 폭발이 터집니다", x: "boom", m: 1},
            wr2: {s: "w", c: "r", n: "굶주린 가시", d: "생명력이 30% 아래인 적에게 피해 60% 증가", x: "exec", m: .6},
            h1: {s: "h", n: "눈먼 왕의 관", d: "치명타마다 번개가 적 셋을 꿰뚫습니다 (공격력 200%)", x: "bolt", m: 1},
            h2: {s: "h", n: "잿빛 사제의 두건", d: "스킬 재사용 시간 10% 감소", add: {cdr: 10}, m: .55},
            s1: {s: "s", n: "쌍둥이 업화", d: "불덩이 넷이 주위를 돌며 닿는 적을 태웁니다", x: "orb", m: 1},
            s2: {s: "s", n: "무덤지기의 어깨", d: "물약을 마시면 생명력이 가득 찹니다", x: "flask", m: .55},
            a1: {s: "a", n: "거인의 허물", d: "받는 피해 25% 감소. 맞으면 공격력 500%로 되받아칩니다", x: "thorn", m: 1},
            a2: {s: "a", n: "타 버린 맹세", d: "싸우는 중에도 1초마다 생명력 1% 회복", x: "regen", m: .55},
            g1: {s: "g", n: "난도질", d: "모든 기본 공격이 두 번씩 들어갑니다", x: "dbl", m: 1},
            g2: {s: "g", n: "도살자의 손", d: "정예와 보스에게 주는 피해 25% 증가", add: {bd: 25}, m: .55},
            n1: {s: "n", n: "별을 부르는 눈물", d: "적을 쓰러뜨리면 30% 확률로 유성이 떨어집니다 (공격력 500%)", x: "star", m: 1},
            n2: {s: "n", n: "목마른 호박", d: "금화 획득 60% 증가", add: {gf: 60}, m: .55},
            r1: {s: "r", n: "영원한 불씨", d: "스킬 피해 60% 증가, 재사용 시간 15% 감소", add: {sk: 60, cdr: 15}, m: 1},
            r2: {s: "r", n: "금 간 인장", d: "치명타 확률 8% 증가", add: {crit: 8}, m: .55},
            b1: {s: "b", n: "포식자", d: "적을 쓰러뜨리면 생명력 8% 회복, 공격력 5% 증가 (최대 10번 쌓임)", x: "feast", m: 1},
            b2: {s: "b", n: "마른 뱀의 가죽", d: "모든 저항 6% 증가", add: {ra: 6}, m: .55},
            p1: {s: "p", n: "쓰러지지 않는 자", d: "죽을 피해를 받으면 절반의 생명력으로 일어섭니다 (45초마다)", x: "revive", m: 1},
            p2: {s: "p", n: "순례자의 각반", d: "구르기 재사용 시간이 절반", x: "roll", m: .55},
            f1: {s: "f", n: "불길이 남긴 길", d: "지나간 자리가 불타올라 적을 태웁니다", x: "trail", m: 1},
            f2: {s: "f", n: "잿길의 방랑자", d: "이동 속도 15% 증가", add: {ms: 15}, m: .55}
        },
        // 에픽마다 정해진 옵션 셋(수치만 랜덤). 네 번째 하나만 종류까지 랜덤
        EPF = {"wk1": ["atk", "cd", "all"], "wk2": ["atk", "ll", "bd"], "wm1": ["atk", "sk", "cd"], "wm2": ["atk", "cdr", "bd"], "wr1": ["atk", "crit", "as"], "wr2": ["atk", "cd", "ll"], "h1": ["crit", "atk", "hp"], "h2": ["sk", "hp", "rc"], "s1": ["atk", "all", "def"], "s2": ["hp", "def", "rp"], "a1": ["hp", "def", "ra"], "a2": ["hp", "ls", "rf"], "g1": ["as", "atk", "crit"], "g2": ["bd", "atk", "cd"], "n1": ["atk", "crit", "mf"], "n2": ["gf", "mf", "atk"], "r1": ["sk", "atk", "cdr"], "r2": ["crit", "cd", "atk"], "b1": ["hp", "atk", "ll"], "b2": ["hp", "def", "ra"], "p1": ["hp", "def", "all"], "p2": ["ms", "hp", "rl"], "f1": ["ms", "atk", "sk"], "f2": ["ms", "def", "hp"]},
        // 화염의 심연에서만 나오는 세트
        SETS = [
            {n: "잿불 군주", zone: "화염의 심연", c: "#2fe05a", h: 0x18e050, pal: 0, b: [[2, "공격력 50% 증가"], [4, "스킬 피해 2배, 재사용 시간 20% 감소"], [6, "주위에 유성이 쉬지 않고 떨어집니다"]]},
            {n: "심연의 추적자", zone: "화염의 심연", c: "#2fe05a", h: 0x18e050, pal: 1, b: [[2, "공격 속도 30%, 이동 속도 15% 증가"], [4, "치명타마다 번개가 번집니다 (공격력 250%)"], [6, "기본 공격 피해 3배"]]},
            {n: "꺼지지 않는 맹세", zone: "화염의 심연", c: "#2fe05a", h: 0x18e050, pal: 2, b: [[2, "생명력 60%, 방어력 50% 증가"], [4, "받는 피해 35% 감소, 1초마다 생명력 2% 회복"], [6, "쓰러지면 대폭발과 함께 완전히 부활 (30초마다)"]]}
        ],
        SETN = {h: "투구", s: "견갑", a: "갑주", g: "건틀릿", p: "각반", f: "장화"},
        BASEST = {
            w: [["atk", 5, 7]], h: [["hp", 9, 14], ["def", 1, 2]], s: [["def", 1, 2.5], ["atk", 1, 2]], a: [["hp", 16, 24], ["def", 1.5, 3]], g: [["atk", 1, 2], ["as", 2, 4]],
            n: [["atk", 1.5, 2.5], ["cd", 6, 12]], r: [["crit", 3, 5]], b: [["hp", 10, 16]], p: [["hp", 11, 17], ["def", 1, 2]], f: [["def", 1, 1.6], ["ms", 3, 5]]
        },
        // 랜덤 옵션: 최소, 최대, 나올 무게
        OPT = {atk: [1.5, 3, 10], hp: [8, 15, 10], def: [1, 2, 9], crit: [2, 4, 8], cd: [7, 14, 8], as: [3, 6, 7], ls: [.4, .9, 5], ll: [1, 2, 6], ms: [2, 4, 5], sk: [6, 12, 7], cdr: [2, 4, 5], bd: [6, 12, 6], all: [3, 6, 4],
            rf: [5, 9, 7], rc: [5, 9, 7], rl: [5, 9, 7], rp: [5, 9, 7], ra: [2.5, 4.5, 2], gf: [8, 16, 5], mf: [4, 8, 5]},
        PM = [1, 1.15, 1.4, 2.3, 1.8], SOCK = [0, 1, 1, 2, 2], bg = 1;
    // 보석: 한 단계 오를 때마다 g배(또는 +a)
    var GEM = {
            r: {n: "루비", k: "atk", c: "#ff4a3a", v: l => Math.round(2.5 * 1.6 ** (l - 1))}, e: {n: "에메랄드", k: "hp", c: "#3ae07a", v: l => Math.round(14 * 1.6 ** (l - 1))},
            s: {n: "사파이어", k: "def", c: "#4a9aff", v: l => Math.round(2 * 1.58 ** (l - 1))}, t: {n: "토파즈", k: "cd", c: "#ffd23a", v: l => 3 + 3 * l}, d: {n: "다이아몬드", k: "ra", c: "#e8f4ff", v: l => Math.round(1 + l * 1.1)}
        }, GEMMAX = 9;
    var advScale = lv => 1 + lv * .16;
    var optRange = (k0, q, lv, em = 1) => { let [a, b] = OPT[k0], u = FLAT[k0] ? rn[q].m * em * advScale(lv) : PM[q] * (q === 3 ? .7 + .3 * em : 1); return [Math.max(1, Math.round(a * u)), Math.max(1, Math.round(b * u))] };
    var baseRange = (s, q, lv, em = 1) => BASEST[s].map(([k0, a, b]) => { let u = FLAT[k0] ? rn[q].m * em * advScale(lv) : PM[q]; return [k0, Math.max(1, Math.round(a * u)), Math.max(1, Math.round(b * u))] });
    var emul = it => it.q === 3 ? (EP[it.ep] ? EP[it.ep].m : 1) * (it.an ? 1.75 : 1) : 1;
    var realRange = (k0, q, lv, em = 1) => { let [a, b] = optRange(k0, q, lv, em); return [q >= 3 ? Math.max(1, Math.round(a + (b - a) * .4)) : a, b] };      // 실제로 나오는 범위 (에픽·세트는 아래쪽 40%가 안 나옴)
    var advRoll = (k0, it) => {
        let [a, b] = optRange(k0, it.q, it.lv, emul(it)), t = it.q >= 3 ? .4 + Math.random() * .6 : Math.random(), x2 = it.q === 3 && Math.random() < .1, v = a + (b - a) * t;
        return {k: k0, v: Math.max(1, Math.round(v * (x2 ? 2 : 1))), t: Math.round(t * 100), x2: x2 ? 1 : 0}
    };
    var wpick = L => { let s = L.reduce((a, x) => a + x[1], 0) * Math.random(); for (let [v, w] of L) if ((s -= w) < 0) return v; return L[0][0] };
    var LEECH = ["ls", "ll"], fixOf = it => (EPF[it.ep] || []).map(x => LEECH.includes(x) && (it.wt || T.cls) === "m" ? "def" : x);      // 마법사는 피 흡수가 안 붙는다
    function advOpts(it) {
        let n = [0, Math.random() < .5 ? 1 : 2, 3, 4, 3][it.q], pool = Object.keys(OPT).filter(k0 => !LEECH.includes(k0) || (it.wt || T.cls) !== "m").map(k0 => [k0, OPT[k0][2]]); it.o = [];
        if (it.q === 3 && EPF[it.ep]) { for (let k0 of fixOf(it)) it.o.push(advRoll(k0, it)); pool = pool.filter(x => !fixOf(it).includes(x[0])); n -= 3 }
        while (n-- > 0) { let k0 = wpick(pool); pool = pool.filter(x => x[0] !== k0); it.o.push(advRoll(k0, it)) }
        advCalc(it)
    }
    function advCalc(it) {          // 강화와 보석까지 합친 능력
        let e = it.e || 0, st = {}, up = (k0, v) => st[k0] = (st[k0] || 0) + v;
        for (let k0 in it.base) up(k0, FLAT[k0] ? Math.round(it.base[k0] * (1 + .1 * e)) : it.base[k0] + Math.floor(it.base[k0] * .04 * e));
        for (let o of it.o) up(o.k, FLAT[o.k] ? Math.round(o.v * (1 + .05 * e)) : o.v);
        if (it.ep && EP[it.ep].add) for (let k0 in EP[it.ep].add) up(k0, EP[it.ep].add[k0]);
        it.g = it.g || []; for (let g of it.g) if (g) up(GEM[g.t].k, GEM[g.t].v(g.l));
        it.st = st; it.sk = SOCK[it.q] + (it.an ? 1 : 0); it.fx = it.ep ? EP[it.ep].x : null;
        it.ql = it.o.length ? Math.round(it.o.reduce((a, o) => a + (o.x2 ? 130 : o.t), 0) / it.o.length) : 0
    }
    var advId = () => Date.now().toString(36) + (bg++).toString(36) + (Math.random() * 1e4 | 0);
    function advMake(lv, q, slot, opt = {}) {
        let s = slot || um(q === 4 ? SETSLOTS : ["w", "w", ...SLOTS]), it = {id: advId(), s, q, lv: Math.max(1, Math.round(lv)), base: {}, o: [], e: 0, g: []};
        if (s === "w") it.wt = opt.wt || T.cls;
        if (q === 4) it.set = opt.set ?? (Math.random() * SETS.length | 0), it.n = SETS[it.set].n + "의 " + SETN[s];
        else if (q === 3) { let L = Object.keys(EP).filter(x => EP[x].s === s && (!EP[x].c || EP[x].c === it.wt)); it.ep = opt.ep || (Math.random() < .42 ? L[0] : L[1]); if (opt.an ?? Math.random() < .08) it.an = 1; it.n = (it.an ? "고대의 " : "") + EP[it.ep].n }
        else it.n = (q ? um(PRE[q]) + " " : "") + NAMES[s === "w" ? "w" + it.wt : s][q];
        for (let [k0, a, b] of baseRange(s, q, it.lv, emul(it))) it.base[k0] = Math.round(ci(a, b));
        advOpts(it); return it
    }
    // 드랍 등급표 (에픽 %, 세트 %, 유니크 %, 매직 %)
    // 에픽은 정예·보물 고블린·파수꾼·보스만, 세트는 보스만 (setRoll). 둘 다 4층부터
    var RATE = {mob: [0, 0, 8, 36], golem: [0, 0, 30, 100], elite: [3.5, 0, 36, 100], chest: [0, 0, 42, 100], gold: [0, 0, 100, 0], boss: [0, 0, 100, 0]}, RARE = 4, SETPITY = 12;
    var rareUp = () => (1 + ne.mf / 100) * (BUF.luck > 0 ? 1.5 : 1);
    var bossEpic = d => d < RARE ? 0 : 10 + (d - RARE) * .6, bossSet = d => d < RARE ? 0 : 10 + (d - RARE) * .9;
    function bossRare() {          // 보스: 안 나올 때가 많고, 아주 운이 좋으면 두 개
        let d = k.depth, lv = d * 2 + 1, L = [], hit = p => Math.random() * 100 < p * rareUp(); if (d < RARE) return L;
        if (hit(bossEpic(d))) { L.push(advMake(lv, 3)); Math.random() < .1 && L.push(advMake(lv, 3)) }
        if (++AD.pity >= SETPITY || hit(bossSet(d))) { AD.pity = 0; L.push(advMake(lv, 4)); Math.random() < .12 && L.push(advMake(lv, 4)) }
        return L
    }
    function advDrop(kind, minq = 0) {
        let lv = k.depth * 2 + (Math.random() * 3 | 0) - 1, up = (1 + ne.mf / 100) * (1 + (k.depth - 1) * .03) * (BUF.luck > 0 ? 1.5 : 1), [e, s, u, m] = RATE[kind], r = Math.random() * 100, q = 0;
        if (k.depth < RARE) e = 0;
        if ((r -= e * up) < 0) q = 3; else if ((r -= s * up) < 0) q = 4; else if ((r -= u) < 0) q = 2; else if ((r -= m) < 0) q = 1;
        if (q < minq) q = minq;
        return advMake(lv, q)
    }
    var ANC = "#ffb52a", advCol = i => i.an ? ANC : rn[i.q].c;
    var advGrade = i => i.an ? "고대 에픽" : rn[i.q].n;
    var advSell = i => Math.round([4, 10, 30, 200, 120][i.q] * (1 + i.lv * .1)), advStone = i => Math.round([1, 2, 5, 40, 24][i.q] * (1 + i.lv * .03) * (i.an ? 2 : 1)), advRe = i => Math.round([0, 60, 200, 900, 600][i.q] * (1 + i.lv * .12));
    var advSets = eq => { let n = [0, 0, 0]; for (let i of Object.values(eq)) if (i && i.q === 4) n[i.set]++; return n };

    /* ===== 직업 ===== */
    var CLS = {
        k: {n: "전사", d: "느리지만 잘 안 죽습니다. 가까이 붙어 크게 벱니다.", hp: 1.35, atk: 1.02, dr: .84, ms: 5.2, crit: 0},
        m: {n: "마법사", d: "불과 별을 부르는 화려한 마법. 몸이 약하지만 위험할 때 보호막이 저절로 켜집니다.", hp: .85, atk: 1.22, dr: 1, ms: 5.6, crit: 0},
        r: {n: "궁수", d: "빠르게 움직이며 쏩니다. 치명타가 셉니다.", hp: .95, atk: .98, dr: 1, ms: 6.4, crit: 10}
    };
    /* 능력치 계산. eq를 바꿔 넣으면 '입었을 때'를 미리 볼 수 있다 */
    var Kdef = lv => 36 + lv * 7.5;
    function advStat(eq, lv = T.lv, cls = T.cls) {
        let C = CLS[cls], i = {atk: 11 + lv * 2.4, hp: 100 + lv * 14, def: 1 + lv * .8, crit: 6 + C.crit, cd: 80 + C.crit * 3, as: 0, ls: 0, ll: 0, ms: 0, sk: 0, cdr: 0, bd: 0, all: 0, rf: 0, rc: 0, rl: 0, rp: 0, ra: 0, gf: 0, mf: 0, fx: {}};
        for (let t of Object.values(eq)) if (t) { for (let e in t.st) i[e] += t.st[e]; t.fx && (i.fx[t.fx] = 1) }
        let P = AD.pets && AD.pets[AD.pet]; if (P) i[PET[P.sp].k] += petVal(P);
        let S = i.set = advSets(eq); i.dr = C.dr * (i.fx.thorn ? .75 : 1);
        if (S[0] >= 2) i.atk *= 1.5; if (S[0] >= 4) i.sk += 100, i.cdr += 20;
        if (S[1] >= 2) i.as += 30, i.ms += 15;
        if (S[2] >= 2) i.hp *= 1.6, i.def *= 1.5; if (S[2] >= 4) i.dr *= .65;
        i.atk = Math.round(i.atk * C.atk); i.hp = Math.round(i.hp * C.hp); i.def = Math.round(i.def);
        i.crit = Math.min(75, i.crit); i.as = Math.min(100, i.as); i.ms = Math.min(45, i.ms); i.cdr = Math.min(50, i.cdr);
        i.ll = Math.min(12, i.ll); if (cls === "m") i.ls = i.ll = 0;
        for (let e in EL) i[EL[e].r] = Math.min(75, i[EL[e].r] + i.ra);
        // 전투력 = 때리는 힘과 버티는 힘을 곱한 값. 권장 전투력과 바로 견준다
        let f = i.fx, crit = 1 + i.crit / 100 * i.cd / 100, basic = (1 + i.as / 100) * (f.dbl ? 1.8 : 1) * (S[1] >= 6 ? 3 : 1), skill = .8 * (1 + i.sk / 100) / (1 - i.cdr / 100),
            proc = 1 + (f.boom ? .4 : 0) + (f.bolt ? .3 : 0) + (S[1] >= 4 ? .4 : 0) + (f.orb ? .35 : 0) + (f.star ? .3 : 0) + (f.trail ? .2 : 0) + (f.feast ? .3 : 0) + (f.exec ? .15 : 0) + (f.thorn ? .15 : 0) + (S[0] >= 6 ? .9 : 0),
            dps = i.atk * crit * (basic + skill) * proc * (1 + i.all / 100) * (1 + i.bd / 300),
            res = .35 * (1 - i.rf / 100) + .2167 * (3 - (i.rc + i.rl + i.rp) / 100),
            ehp = i.hp * (1 + i.def / Kdef(lv)) / i.dr / res * (1 + (f.revive ? .3 : 0) + (S[2] >= 6 ? .6 : 0) + (S[2] >= 4 ? .3 : 0) + (f.feast ? .15 : 0) + (f.regen ? .12 : 0) + i.ll * .03) + i.ls * 14;
        i.dps = dps; i.ehp = ehp; i.pw = Math.round(100 * Math.sqrt(dps / 27 * ehp / 137)); return i
    }
    var advPw = eq => advStat(eq).pw;
