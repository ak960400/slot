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
            wk1: {s: "w", z: "f", c: "k", n: "재의 심판", d: "세 번째 공격마다 공격력 600%의 폭발이 터집니다", x: "boom", m: 1},
            wk2: {s: "w", c: "k", n: "핏빛 참수", d: "생명력이 30% 아래인 적에게 피해 60% 증가", x: "exec", m: .6},
            wm1: {s: "w", z: "f", c: "m", n: "꺼진 별의 지팡이", d: "세 번째 공격마다 공격력 600%의 폭발이 터집니다", x: "boom", m: 1},
            wm2: {s: "w", c: "m", n: "재를 읽는 자", d: "생명력이 30% 아래인 적에게 피해 60% 증가", x: "exec", m: .6},
            wr1: {s: "w", z: "f", c: "r", n: "밤을 찢는 쇠뇌", d: "세 번째 공격마다 공격력 600%의 폭발이 터집니다", x: "boom", m: 1},
            wr2: {s: "w", c: "r", n: "굶주린 가시", d: "생명력이 30% 아래인 적에게 피해 60% 증가", x: "exec", m: .6},
            h1: {s: "h", n: "눈먼 왕의 관", d: "치명타마다 번개가 적 셋을 꿰뚫습니다 (공격력 200%)", x: "bolt", m: 1},
            h2: {s: "h", n: "잿빛 사제의 두건", d: "스킬 재사용 시간 10% 감소", add: {cdr: 10}, m: .55},
            s1: {s: "s", z: "f", n: "쌍둥이 업화", d: "불덩이 넷이 주위를 돌며 닿는 적을 태웁니다", x: "orb", m: 1},
            s2: {s: "s", n: "무덤지기의 어깨", d: "물약을 마시면 생명력이 가득 찹니다", x: "flask", m: .55},
            a1: {s: "a", n: "거인의 허물", d: "받는 피해 25% 감소. 맞으면 공격력 500%로 되받아칩니다", x: "thorn", m: 1},
            a2: {s: "a", n: "타 버린 맹세", d: "싸우는 중에도 1초마다 생명력 1% 회복", x: "regen", m: .55},
            g1: {s: "g", n: "난도질", d: "모든 기본 공격이 두 번씩 들어갑니다", x: "dbl", m: 1},
            g2: {s: "g", n: "도살자의 손", d: "정예와 보스에게 주는 피해 25% 증가", add: {bd: 25}, m: .55},
            n1: {s: "n", n: "별을 부르는 눈물", d: "적을 쓰러뜨리면 30% 확률로 유성이 떨어집니다 (공격력 500%)", x: "star", m: 1},
            n2: {s: "n", n: "목마른 호박", d: "금화 획득 60% 증가", add: {gf: 60}, m: .55},
            r1: {s: "r", z: "f", n: "영원한 불씨", d: "스킬 피해 60% 증가, 재사용 시간 15% 감소", add: {sk: 60, cdr: 15}, m: 1},
            r2: {s: "r", n: "금 간 인장", d: "치명타 확률 8% 증가", add: {crit: 8}, m: .55},
            b1: {s: "b", n: "포식자", d: "적을 쓰러뜨리면 생명력 8% 회복, 공격력 5% 증가 (최대 10번 쌓임)", x: "feast", m: 1},
            b2: {s: "b", n: "마른 뱀의 가죽", d: "모든 저항 6% 증가", add: {ra: 6}, m: .55},
            p1: {s: "p", n: "쓰러지지 않는 자", d: "죽을 피해를 받으면 절반의 생명력으로 일어섭니다 (45초마다)", x: "revive", m: 1},
            p2: {s: "p", n: "순례자의 각반", d: "구르기 재사용 시간이 절반", x: "roll", m: .55},
            f1: {s: "f", z: "f", n: "불길이 남긴 길", d: "지나간 자리가 불타올라 적을 태웁니다", x: "trail", m: 1},
            f2: {s: "f", n: "잿길의 방랑자", d: "이동 속도 15% 증가", add: {ms: 15}, m: .55},
            // 무대에서만 나오는 에픽 (z: 무대)
            wk3: {s: "w", z: "c", c: "k", n: "겨울이 벼린 이빨", d: "때린 적이 느려지고, 느려진 적에게 주는 피해 35% 증가", x: "chill", m: 1},
            wm3: {s: "w", z: "c", c: "m", n: "숨을 얼리는 지팡이", d: "때린 적이 느려지고, 느려진 적에게 주는 피해 35% 증가", x: "chill", m: 1},
            wr3: {s: "w", z: "c", c: "r", n: "서리 까마귀의 쇠뇌", d: "때린 적이 느려지고, 느려진 적에게 주는 피해 35% 증가", x: "chill", m: 1},
            s3: {s: "s", z: "c", n: "눈사태의 어깨", d: "싸우는 동안 3.5초마다 공격력 700%의 얼음 폭발이 터집니다", x: "nova", m: 1},
            r3: {s: "r", z: "c", n: "얼어붙은 맹약", d: "스킬 피해 40% 증가, 냉기 저항 25% 증가", add: {sk: 40, rc: 25}, m: 0.9},
            f3: {s: "f", z: "c", n: "눈 위의 침묵", d: "이동 속도 12%, 모든 저항 8% 증가", add: {ms: 12, ra: 8}, m: 0.8},
            wk4: {s: "w", z: "l", c: "k", n: "하늘을 쪼갠 대검", d: "때릴 때 15% 확률로 번개가 적 다섯을 꿰뚫습니다 (공격력 350%)", x: "static", m: 1},
            wm4: {s: "w", z: "l", c: "m", n: "천둥이 갇힌 지팡이", d: "때릴 때 15% 확률로 번개가 적 다섯을 꿰뚫습니다 (공격력 350%)", x: "static", m: 1},
            wr4: {s: "w", z: "l", c: "r", n: "벼락을 거는 쇠뇌", d: "때릴 때 15% 확률로 번개가 적 다섯을 꿰뚫습니다 (공격력 350%)", x: "static", m: 1},
            s4: {s: "s", z: "l", n: "무너진 첨탑의 견갑", d: "공격 속도 15%, 치명타 확률 8% 증가", add: {as: 15, crit: 8}, m: 0.9},
            r4: {s: "r", z: "l", n: "마지막 천둥", d: "치명타 피해 70% 증가, 번개 저항 25% 증가", add: {cd: 70, rl: 25}, m: 0.95},
            f4: {s: "f", z: "l", n: "번개를 밟는 자", d: "달리는 동안 발밑에서 번개가 튑니다 (공격력 300%)", x: "storm", m: 1},
            wk5: {s: "w", z: "p", c: "k", n: "썩은 심장의 대검", d: "때린 적이 4초 동안 중독되어 1초마다 공격력 90% 피해를 입습니다", x: "venom", m: 1},
            wm5: {s: "w", z: "p", c: "m", n: "역병을 읊는 지팡이", d: "때린 적이 4초 동안 중독되어 1초마다 공격력 90% 피해를 입습니다", x: "venom", m: 1},
            wr5: {s: "w", z: "p", c: "r", n: "거미 송곳니 쇠뇌", d: "때린 적이 4초 동안 중독되어 1초마다 공격력 90% 피해를 입습니다", x: "venom", m: 1},
            s5: {s: "s", z: "p", n: "시체꽃 견갑", d: "생명력 회복이 붙고(1초마다 1%) 독 저항 25% 증가", x: "regen", add: {rp: 25}, m: 0.95},
            r5: {s: "r", z: "p", n: "어미의 알", d: "모든 피해 25% 증가", add: {all: 25}, m: 1},
            f5: {s: "f", z: "p", n: "늪을 건너는 자", d: "이동 속도 15%, 정예와 보스에게 주는 피해 20% 증가", add: {ms: 15, bd: 20}, m: 0.9}
        },
        // 에픽마다 정해진 옵션 셋(수치만 랜덤). 네 번째 하나만 종류까지 랜덤
        EPF = {"wk1": ["atk", "cd", "all"], "wk2": ["atk", "ll", "bd"], "wm1": ["atk", "sk", "cd"], "wm2": ["atk", "cdr", "bd"], "wr1": ["atk", "crit", "as"], "wr2": ["atk", "cd", "ll"], "h1": ["crit", "atk", "hp"], "h2": ["sk", "hp", "rc"], "s1": ["atk", "all", "def"], "s2": ["hp", "def", "rp"], "a1": ["hp", "def", "ra"], "a2": ["hp", "ls", "rf"], "g1": ["as", "atk", "crit"], "g2": ["bd", "atk", "cd"], "n1": ["atk", "crit", "mf"], "n2": ["gf", "mf", "atk"], "r1": ["sk", "atk", "cdr"], "r2": ["crit", "cd", "atk"], "b1": ["hp", "atk", "ll"], "b2": ["hp", "def", "ra"], "p1": ["hp", "def", "all"], "p2": ["ms", "hp", "rl"], "f1": ["ms", "atk", "sk"], "f2": ["ms", "def", "hp"], "wk3": ["atk", "cd", "all"], "wm3": ["atk", "sk", "crit"], "wr3": ["atk", "crit", "as"], "s3": ["atk", "def", "sk"], "r3": ["sk", "crit", "hp"], "f3": ["ms", "hp", "atk"], "wk4": ["atk", "cd", "all"], "wm4": ["atk", "sk", "crit"], "wr4": ["atk", "crit", "as"], "s4": ["atk", "as", "cd"], "r4": ["crit", "atk", "cd"], "f4": ["ms", "atk", "as"], "wk5": ["atk", "cd", "all"], "wm5": ["atk", "sk", "crit"], "wr5": ["atk", "crit", "as"], "s5": ["hp", "def", "atk"], "r5": ["all", "atk", "cd"], "f5": ["ms", "atk", "hp"]},
        // 세트: 무대마다 셋. x = 효과 (am 공격력배, hm 생명력배, dm 방어력배, dr 받는 피해배, add 더하기, fl 특수, act 저절로 터지는 기술, pm·em 전투력 계산용)
        // j = 여섯 개를 다 모으고 직업(c)이 맞으면 더 붙는 힘 (sm 스킬 피해배, cm 재사용 시간배, am 공격력 더하기)
        SETS = [
            {n: "잿불 군주", z: "f", zone: "화염의 심연", c: "#2fe05a", h: 0x18e050, hr: 0, pl: [0x1c2f2a, 0xb8964a, 0x2fe070], b: [[2, "공격력 50% 증가"], [4, "스킬 피해 2배, 재사용 시간 20% 감소"], [6, "주위에 유성이 쉬지 않고 떨어집니다 (공격력 800%)"]], x: {2: {am: .5}, 4: {add: {sk: 100, cdr: 20}}, 6: {fl: "met", pm: 1.4}}, j: {c: "m", t: "유성우와 불덩이 피해 4배", sm: {meteor: 4, ball: 4}, cm: {}, am: 0, pm: 0.7}},
            {n: "심연의 추적자", z: "f", zone: "화염의 심연", c: "#2fe05a", h: 0x18e050, hr: 0, pl: [0x14262e, 0x86b8b0, 0x30ffb0], b: [[2, "공격 속도 30%, 이동 속도 15% 증가"], [4, "치명타마다 번개가 번집니다 (공격력 250%)"], [6, "기본 공격 피해 5배"]], x: {2: {add: {as: 30, ms: 15}}, 4: {fl: "cbolt", pm: .4}, 6: {fl: "ba3"}}, j: {c: "r", t: "공격력 70% 증가, 폭발 화살 피해 4배, 재사용 시간 절반", sm: {bomb: 4}, cm: {bomb: 0.5}, am: 0.7, pm: 0}},
            {n: "꺼지지 않는 맹세", z: "f", zone: "화염의 심연", c: "#2fe05a", h: 0x18e050, hr: 0, pl: [0xb8b29c, 0xc9a040, 0x7affa0], b: [[2, "생명력 60%, 방어력 50% 증가"], [4, "받는 피해 35% 감소, 1초마다 생명력 2% 회복"], [6, "쓰러지면 대폭발과 함께 완전히 부활 (30초마다)"]], x: {2: {hm: .6, dm: .5}, 4: {dr: .65, fl: "rgn", em: .3}, 6: {fl: "rev", em: .6}}, j: {c: "k", t: "공격력 80% 증가, 지옥불 파동 피해 8배, 재사용 시간 절반", sm: {wave: 8}, cm: {wave: 0.5}, am: 0.8, pm: 0.8}},
            {n: "서리 왕관", z: "c", zone: "서리의 성채", c: "#2fe05a", h: 0x4ac8ff, hr: 75, pl: [0x1a2c44, 0xc8dcec, 0x5ac8ff], b: [[2, "공격력 45% 증가"], [4, "때린 적이 느려지고, 느려진 적에게 피해 50% 증가"], [6, "3초마다 얼음 폭발이 주위를 얼립니다 (공격력 2500%)"]], x: {2: {am: .45}, 4: {fl: "chill shatter", pm: .5}, 6: {act: {k: "nova", cd: 3, r: 6.5, d: 25}, pm: 1.4}}, j: {c: "m", t: "서리 고리 피해 12배, 재사용 시간 절반", sm: {nova: 12}, cm: {nova: 0.5}, am: 0, pm: 1.7}},
            {n: "빙벽의 파수", z: "c", zone: "서리의 성채", c: "#2fe05a", h: 0x8ae0ff, hr: 55, pl: [0x8ea4b4, 0x3c5a78, 0xa8f0ff], b: [[2, "생명력 65%, 방어력 55% 증가"], [4, "받는 피해 35% 감소, 모든 저항 20% 증가"], [6, "쓰러지면 대폭발과 함께 완전히 부활 (30초마다)"]], x: {2: {hm: .65, dm: .55}, 4: {dr: .65, add: {ra: 20}}, 6: {fl: "rev", em: .6}}, j: {c: "k", t: "공격력 80% 증가, 대지 강타 피해 7배, 재사용 시간 절반", sm: {slam: 7}, cm: {slam: 0.5}, am: 0.8, pm: 0.8}},
            {n: "눈보라 사냥꾼", z: "c", zone: "서리의 성채", c: "#2fe05a", h: 0x7a9aff, hr: 100, pl: [0x2a2a34, 0xe8e4d8, 0x7a9aff], b: [[2, "공격 속도 30%, 이동 속도 15% 증가"], [4, "치명타 확률 12%, 치명타 피해 80% 증가"], [6, "기본 공격 피해 5배"]], x: {2: {add: {as: 30, ms: 15}}, 4: {add: {crit: 12, cd: 80}}, 6: {fl: "ba3"}}, j: {c: "r", t: "공격력 70% 증가, 화살비와 그림자 도약 피해 4배", sm: {rain: 4, leap: 4}, cm: {}, am: 0.7, pm: 0}},
            {n: "천둥 군주", z: "l", zone: "폭풍의 첨탑", c: "#2fe05a", h: 0xa080ff, hr: 140, pl: [0x241c40, 0xd8c070, 0xb090ff], b: [[2, "공격력 50% 증가"], [4, "스킬 피해 2배, 재사용 시간 20% 감소"], [6, "1.2초마다 번개가 적 여섯을 꿰뚫습니다 (공격력 1000%)"]], x: {2: {am: .5}, 4: {add: {sk: 100, cdr: 20}}, 6: {act: {k: "chain", cd: 1.2, n: 6, d: 10}, pm: 1.4}}, j: {c: "m", t: "연쇄 번개 피해 4.5배, 재사용 시간 절반", sm: {chain: 4.5}, cm: {chain: 0.5}, am: 0, pm: 0.7}},
            {n: "폭풍을 쫓는 자", z: "l", zone: "폭풍의 첨탑", c: "#2fe05a", h: 0xffe45a, hr: 290, pl: [0x3a4450, 0x9a8ad8, 0xffe45a], b: [[2, "공격 속도 35%, 이동 속도 15% 증가"], [4, "치명타마다 번개가 번집니다 (공격력 250%)"], [6, "기본 공격마다 벼락이 내리꽂힙니다 (공격력 1100%)"]], x: {2: {add: {as: 35, ms: 15}}, 4: {fl: "cbolt", pm: .4}, 6: {act: {k: "smite", on: .45, r: 2.8, d: 11}, pm: 2.2}}, j: {c: "r", t: "공격력 130% 증가, 관통의 섬광 피해 8배, 재사용 시간 절반", sm: {beam: 8}, cm: {beam: 0.5}, am: 1.3, pm: 0.7}},
            {n: "하늘이 버린 기사", z: "l", zone: "폭풍의 첨탑", c: "#2fe05a", h: 0xe090ff, hr: 170, pl: [0xb0a8c0, 0x4a3a78, 0xff9ae0], b: [[2, "생명력 65%, 방어력 50% 증가"], [4, "받는 피해 38% 감소, 1초마다 생명력 2% 회복"], [6, "쓰러지면 대폭발과 함께 완전히 부활 (30초마다)"]], x: {2: {hm: .65, dm: .5}, 4: {dr: .62, fl: "rgn", em: .3}, 6: {fl: "rev", em: .6}}, j: {c: "k", t: "공격력 80% 증가, 천벌의 검 피해 4배, 재사용 시간 절반", sm: {sword: 4}, cm: {sword: 0.5}, am: 0.8, pm: 0.8}},
            {n: "역병의 사도", z: "p", zone: "역병의 늪", c: "#2fe05a", h: 0x9cff30, hr: 330, pl: [0x2a3018, 0xa89a50, 0xa8ff30], b: [[2, "공격력 55% 증가"], [4, "모든 피해 30% 증가, 때린 적이 중독됩니다 (1초마다 공격력 120%)"], [6, "독구름이 몸을 감싸 주위 적을 녹입니다 (0.5초마다 공격력 480%)"]], x: {2: {am: .55}, 4: {add: {all: 30}, fl: "venom", pm: .5}, 6: {act: {k: "cloud", cd: .5, r: 5, d: 4.8}, pm: 1.8}}, j: {c: "m", t: "심연의 구멍과 화염 장벽 피해 4.5배", sm: {hole: 4.5, wall: 4.5}, cm: {}, am: 0, pm: 0.7}},
            {n: "거미 여왕의 덫", z: "p", zone: "역병의 늪", c: "#2fe05a", h: 0xff5a9a, hr: 215, pl: [0x201820, 0xb04a6a, 0xff5a9a], b: [[2, "공격 속도 35%, 이동 속도 15% 증가"], [4, "치명타 확률 12%, 치명타 피해 90% 증가"], [6, "기본 공격마다 독이 터집니다 (공격력 1000%)"]], x: {2: {add: {as: 35, ms: 15}}, 4: {add: {crit: 12, cd: 90}}, 6: {act: {k: "burst", on: .4, r: 3, d: 10}, pm: 2.2}}, j: {c: "r", t: "공격력 130% 증가, 부채 사격 피해 8배, 재사용 시간 절반", sm: {fan: 8}, cm: {fan: 0.5}, am: 1.3, pm: 0.7}},
            {n: "썩지 않는 육신", z: "p", zone: "역병의 늪", c: "#2fe05a", h: 0xffb030, hr: 285, pl: [0x5a5a40, 0xd0c8a0, 0xffb030], b: [[2, "생명력 75%, 방어력 55% 증가"], [4, "받는 피해 40% 감소, 1초마다 생명력 2% 회복"], [6, "쓰러지면 대폭발과 함께 완전히 부활 (30초마다)"]], x: {2: {hm: .75, dm: .55}, 4: {dr: .6, fl: "rgn", em: .3}, 6: {fl: "rev", em: .6}}, j: {c: "k", t: "공격력 80% 증가, 소용돌이 피해 4.5배", sm: {whirl: 4.5}, cm: {}, am: 0.8, pm: 0.8}}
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
    var optRange = (k0, q, lv, em = 1) => { let [a, b] = OPT[k0], u = FLAT[k0] ? rn[q].m * em * advScale(lv) : PM[q] * (q >= 3 ? .7 + .3 * em : 1); return [Math.max(1, Math.round(a * u)), Math.max(1, Math.round(b * u))] };
    var baseRange = (s, q, lv, em = 1) => BASEST[s].map(([k0, a, b]) => { let u = FLAT[k0] ? rn[q].m * em * advScale(lv) : PM[q]; return [k0, Math.max(1, Math.round(a * u)), Math.max(1, Math.round(b * u))] });
    var emul = it => it.q === 3 ? (EP[it.ep] ? EP[it.ep].m : 1) * (it.an ? 1.75 : 1) : it.q === 4 && it.an ? 1.75 : 1;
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
        if (q === 4) it.set = opt.set ?? um(SETS.map((s, i) => s.z === (opt.z || k.zone) ? i : -1).filter(i => i >= 0)), it.an = opt.an ? 1 : 0, it.n = (it.an ? "고대의 " : "") + SETS[it.set].n + "의 " + SETN[s];
        else if (q === 3) { let L = Object.keys(EP).filter(x => EP[x].s === s && (!EP[x].c || EP[x].c === it.wt)), sp = L.filter(x => EP[x].z === (opt.z || k.zone)); L = L.filter(x => !EP[x].z); it.ep = opt.ep || (sp.length && Math.random() < .45 ? um(sp) : L.length > 1 && Math.random() >= .42 ? L[1] : L[0]); if (opt.an ?? Math.random() < .08) it.an = 1; it.n = (it.an ? "고대의 " : "") + EP[it.ep].n }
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
        let d = DD(), lv = d * 2 + 1, L = [], hit = p => Math.random() * 100 < p * rareUp(); if (d < RARE) return L;
        if (hit(bossEpic(d))) { L.push(advMake(lv, 3)); Math.random() < .1 && L.push(advMake(lv, 3)) }
        if (++AD.pity >= SETPITY || hit(bossSet(d))) { AD.pity = 0; L.push(advMake(lv, 4)); Math.random() < .12 && L.push(advMake(lv, 4)) }
        return L
    }
    function advDrop(kind, minq = 0) {
        let lv = DD() * 2 + (Math.random() * 3 | 0) - 1, up = (1 + ne.mf / 100) * (1 + (DD() - 1) * .03) * (BUF.luck > 0 ? 1.5 : 1), [e, s, u, m] = RATE[kind], r = Math.random() * 100, q = 0;
        if (DD() < RARE) e = 0;
        if ((r -= e * up) < 0) q = 3; else if ((r -= s * up) < 0) q = 4; else if ((r -= u) < 0) q = 2; else if ((r -= m) < 0) q = 1;
        if (q < minq) q = minq;
        return advMake(lv, q)
    }
    // 도감 기록: 한 번이라도 얻은 에픽·세트
    var gotKey = i => i.q === 3 ? i.ep : i.q === 4 ? "s" + i.set + i.s : "", gotAdd = i => { let x = i && gotKey(i); if (x) AD.got[x] = 1 };
    var ANC = "#ffb52a", advCol = i => i.an ? i.q === 4 ? "#9dffe0" : ANC : rn[i.q].c;
    var advGrade = i => i.an ? i.q === 4 ? "고대 세트" : "고대 에픽" : rn[i.q].n;
    var advSell = i => Math.round([4, 10, 30, 200, 120][i.q] * (1 + i.lv * .1)), advStone = i => Math.round([1, 2, 5, 40, 24][i.q] * (1 + i.lv * .03) * (i.an ? 2 : 1)), advRe = i => Math.round([0, 60, 200, 900, 600][i.q] * (1 + i.lv * .12));
    // 세트 설명 줄. cls 를 주면 지금 받는 효과만 밝게 (도감은 전부 밝게)
    var setRows = (S, n = 9, cls = S.j.c) => S.b.map(([c, t]) => `<p class="${n >= c ? "on" : ""}">${c}개: ${t}</p>`).join("") + `<p class="${n >= 6 && cls === S.j.c ? "on" : ""}">6개 · ${CLS[S.j.c].n} 전용: ${S.j.t}</p>`;
    var advSets = eq => { let n = SETS.map(() => 0); for (let i of Object.values(eq)) if (i && i.q === 4) n[i.set]++; return n };

