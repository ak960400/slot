    /* ===== 장비 (2026-12-26 새 체계): 레벨 단계, 부위 역할, 에픽, 4개 세트, 보석 =====
       레벨이 기본 능력을, 등급이 옵션 줄 수와 특수 효과를 맡는다. 옛 장비는 r 표시가 없어서 84_save.js 의 advFix 가 새 규칙으로 바꾼다 */
    var ITV = 3, TIERS = [1, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100], tierI = lv => lv < 10 ? 0 : Math.min(10, lv / 10 | 0), tierOf = lv => TIERS[tierI(lv)], WEARUP = 10;
    var TNAME = ["낡은", "거친", "단련된", "기사단의", "성채의", "맹세의", "심판의", "망령의", "용암의", "군주의", "심연의"];
    var rn = [
            {n: "노멀", c: "#ffffff", h: 0xcfc5bd, m: 1},
            {n: "매직", c: "#7f8bff", h: 0x4a5cff, m: 1.1},
            {n: "유니크", c: "#ffe14a", h: 0xffc21a, m: 1.25},
            {n: "에픽", c: "#ff8a1c", h: 0xff6a08, m: 1.45},
            {n: "세트", c: "#2fe05a", h: 0x18e050, m: 1.4}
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
            atk: ["공격력", ""], hp: ["생명력", ""], def: ["방어력", ""], crit: ["치명타 확률", "%"], cd: ["치명타 피해", "%"], as: ["공격 속도", "%"], cdr: ["재사용 감소", "%"], sk: ["스킬 피해", "%"], all: ["모든 피해", "%"], ms: ["이동 속도", "%"], ra: ["저항", "%"], dmr: ["받는 피해 감소", "%"],
            atkp: ["공격력", "%"], hpp: ["생명력", "%"], defp: ["방어력", "%"], lsp: ["타격당 회복", "%"], bd: ["정예·보스 피해", "%"], gf: ["금화 획득", "%"], mf: ["좋은 장비 발견", "%"]
        },
        FLAT = {atk: 1, hp: 1, def: 1},
        // 저항은 하나로 합쳤다. r 은 옛 코드가 부르는 이름이라 모두 ra 를 가리킨다
        EL = {f: {n: "화염", c: [2.2, .55, .08], h: 0xff5a14, r: "ra"}, c: {n: "냉기", c: [.35, 1.3, 2.6], h: 0x3aa8ff, r: "ra"}, l: {n: "번개", c: [2.1, 1.9, .5], h: 0xffe23a, r: "ra"}, p: {n: "독", c: [.45, 2.1, .25], h: 0x5fe02a, r: "ra"}},
        // 에픽: s 부위, z 무대(그 무대에서 더 잘 나옴), c 직업, x 특수 효과. 전부 화면에서 보이는 효과이고 같은 효과는 겹치지 않는다
        EP = {
            wk1: {s: "w", z: "f", c: "k", n: "재의 심판", d: "세 번째 공격마다 공격력 300%의 폭발이 터집니다", x: "boom"},
            wk2: {s: "w", c: "k", n: "핏빛 참수", d: "생명력이 30% 아래인 적에게 피해 60% 증가. 그 적을 쓰러뜨리면 피의 칼날이 주위를 벱니다 (공격력 200%)", x: "exec"},
            wm1: {s: "w", z: "f", c: "m", n: "꺼진 별의 지팡이", d: "세 번째 공격마다 공격력 300%의 폭발이 터집니다", x: "boom"},
            wm2: {s: "w", c: "m", n: "재를 읽는 자", d: "생명력이 30% 아래인 적에게 피해 60% 증가. 그 적을 쓰러뜨리면 재가 주위를 태웁니다 (공격력 200%)", x: "exec"},
            wr1: {s: "w", z: "f", c: "r", n: "밤을 찢는 쇠뇌", d: "세 번째 공격마다 공격력 300%의 폭발이 터집니다", x: "boom"},
            wr2: {s: "w", c: "r", n: "굶주린 가시", d: "생명력이 30% 아래인 적에게 피해 60% 증가. 그 적을 쓰러뜨리면 가시가 주위로 튑니다 (공격력 200%)", x: "exec"},
            h1: {s: "h", n: "눈먼 왕의 관", d: "치명타마다 번개가 적 셋을 꿰뚫습니다 (공격력 110%)", x: "bolt"},
            h2: {s: "h", n: "잿빛 사제의 두건", d: "스킬을 쓴 뒤 첫 기본 공격이 크게 터집니다 (공격력 350%)", x: "after"},
            s1: {s: "s", z: "f", n: "쌍둥이 업화", d: "불덩이 넷이 주위를 돌며 닿는 적을 태웁니다", x: "orb"},
            s2: {s: "s", n: "무덤지기의 어깨", d: "물약을 마시면 생명력이 가득 차고, 주위 적이 밀려납니다 (공격력 400%)", x: "flask"},
            a1: {s: "a", n: "거인의 허물", d: "받는 피해 15% 감소. 맞으면 공격력 300%로 되받아칩니다", x: "thorn"},
            a2: {s: "a", n: "타 버린 맹세", d: "싸우는 중에도 1초마다 생명력 1% 회복", x: "regen"},
            g1: {s: "g", n: "난도질", d: "기본 공격이 한 번 더 들어갑니다 (피해 45%)", x: "dbl"},
            g2: {s: "g", n: "도살자의 손", d: "정예와 보스를 여섯 번 때릴 때마다 살을 가릅니다 (공격력 350%)", x: "butch"},
            n1: {s: "n", n: "별을 부르는 눈물", d: "적을 쓰러뜨리면 30% 확률로 유성이 떨어집니다 (공격력 350%)", x: "star"},
            n2: {s: "n", n: "목마른 호박", d: "금화를 주울 때마다 금빛 탄환이 적을 쫓습니다 (공격력 160%)", x: "coin"},
            r1: {s: "r", z: "f", n: "영원한 불씨", d: "스킬을 쓸 때마다 불씨 셋이 적을 쫓습니다 (공격력 110%)", x: "ember"},
            r2: {s: "r", n: "금 간 인장", d: "치명타가 터지면 3초 동안 몸이 빛나며 주는 피해 12% 증가", x: "seal"},
            b1: {s: "b", n: "포식자", d: "적을 쓰러뜨리면 생명력 6% 회복, 피해 2% 증가 (최대 10번 쌓임)", x: "feast"},
            b2: {s: "b", n: "마른 뱀의 가죽", d: "맞으면 독이 튀어 주위 적을 중독시킵니다 (4초 동안 1초마다 공격력 80%)", x: "snake"},
            p1: {s: "p", n: "쓰러지지 않는 자", d: "죽을 피해를 받으면 절반의 생명력으로 일어섭니다 (45초마다)", x: "revive"},
            p2: {s: "p", n: "순례자의 각반", d: "구르기 재사용 시간이 절반. 구르는 동안 지나친 적을 벱니다 (공격력 200%)", x: "roll"},
            f1: {s: "f", z: "f", n: "불길이 남긴 길", d: "지나간 자리가 불타올라 적을 태웁니다", x: "trail"},
            f2: {s: "f", n: "잿길의 방랑자", d: "구른 자리에 재가 폭발합니다 (공격력 300%)", x: "ashes"},
            wk3: {s: "w", z: "c", c: "k", n: "겨울이 벼린 이빨", d: "때린 적이 느려지고, 느려진 적에게 주는 피해 15% 증가", x: "chill"},
            wm3: {s: "w", z: "c", c: "m", n: "숨을 얼리는 지팡이", d: "때린 적이 느려지고, 느려진 적에게 주는 피해 15% 증가", x: "chill"},
            wr3: {s: "w", z: "c", c: "r", n: "서리 까마귀의 쇠뇌", d: "때린 적이 느려지고, 느려진 적에게 주는 피해 15% 증가", x: "chill"},
            s3: {s: "s", z: "c", n: "눈사태의 어깨", d: "싸우는 동안 3.5초마다 얼음 폭발이 터집니다 (공격력 170%)", x: "nova"},
            r3: {s: "r", z: "c", n: "얼어붙은 맹약", d: "적을 쓰러뜨리면 얼음 파편이 터져 주위를 느리게 합니다 (공격력 150%)", x: "shard"},
            f3: {s: "f", z: "c", n: "눈 위의 침묵", d: "지나간 자리가 얼어붙어, 밟은 적이 느려지고 다칩니다", x: "frost"},
            wk4: {s: "w", z: "l", c: "k", n: "하늘을 쪼갠 대검", d: "때릴 때 15% 확률로 번개가 적 다섯을 꿰뚫습니다 (공격력 220%)", x: "static"},
            wm4: {s: "w", z: "l", c: "m", n: "천둥이 갇힌 지팡이", d: "때릴 때 15% 확률로 번개가 적 다섯을 꿰뚫습니다 (공격력 220%)", x: "static"},
            wr4: {s: "w", z: "l", c: "r", n: "벼락을 거는 쇠뇌", d: "때릴 때 15% 확률로 번개가 적 다섯을 꿰뚫습니다 (공격력 220%)", x: "static"},
            s4: {s: "s", z: "l", n: "무너진 첨탑의 견갑", d: "어깨에 뜬 번개 구슬이 2초마다 적을 쏩니다 (공격력 110%)", x: "pylon"},
            r4: {s: "r", z: "l", n: "마지막 천둥", d: "열 번 때릴 때마다 벼락이 내리꽂힙니다 (공격력 260%)", x: "tenth"},
            f4: {s: "f", z: "l", n: "번개를 밟는 자", d: "달리는 동안 발밑에서 번개가 튑니다 (공격력 150%)", x: "storm"},
            wk5: {s: "w", z: "p", c: "k", n: "썩은 심장의 대검", d: "때린 적이 4초 동안 중독되어 1초마다 공격력 45% 피해를 입습니다", x: "venom"},
            wm5: {s: "w", z: "p", c: "m", n: "역병을 읊는 지팡이", d: "때린 적이 4초 동안 중독되어 1초마다 공격력 45% 피해를 입습니다", x: "venom"},
            wr5: {s: "w", z: "p", c: "r", n: "거미 송곳니 쇠뇌", d: "때린 적이 4초 동안 중독되어 1초마다 공격력 45% 피해를 입습니다", x: "venom"},
            s5: {s: "s", z: "p", n: "시체꽃 견갑", d: "주위에 떨어진 홀씨가 터지며 생명력을 채웁니다 (3초마다 공격력 120%, 생명력 3%)", x: "bloom"},
            r5: {s: "r", z: "p", n: "어미의 알", d: "적을 쓰러뜨리면 독 구슬 둘이 다음 적을 쫓습니다 (공격력 110%)", x: "brood"},
            f5: {s: "f", z: "p", n: "늪을 건너는 자", d: "지나간 자리에 독안개가 남아 적을 중독시킵니다", x: "mist"}
        },
        /* 세트: 무대마다 셋, 직업마다 넷. 2개, 4개, 6개 효과. 6개를 다 입으면 스킬마다 세트의 힘이 터진다(sx, 70_skills.js SIXF)
           x: add 더하기, dr 받는 피해배, fl 특수, act 저절로 터지는 기술, sm 스킬 피해배, cm 재사용 시간배 */
        SETS = [
            {n: "잿불 군주", z: "f", cl: "m", h: 0x18e050, pl: [0x1c2f2a, 0xb8964a, 0x2fe070], b: [[2, "스킬 피해 15% 증가"], [4, "유성우와 불덩이 피해 1.8배. 싸우는 동안 유성이 떨어집니다"], [6, "모든 피해 20% 증가. 스킬을 쓰면 거대한 유성이 떨어집니다 (공격력 1500%, 6초에 한 번)"]], x: {2: {add: {sk: 15}}, 4: {fl: "met", sm: {meteor: 1.8, ball: 1.8}}, 6: {add: {all: 20}}}, sx: {f: "fall", d: 15, cd: 6, h: 0}},
            {n: "심연의 추적자", z: "f", cl: "r", h: 0x18e050, pl: [0x14262e, 0x86b8b0, 0x30ffb0], b: [[2, "치명타 확률 6% 증가"], [4, "폭발 화살 피해 2배, 재사용 시간 30% 감소. 치명타마다 번개가 번집니다"], [6, "모든 피해 20% 증가. 스킬을 쓰면 앞으로 폭발이 세 번 이어집니다 (공격력 1500%, 6초에 한 번)"]], x: {2: {add: {crit: 6}}, 4: {fl: "cbolt", sm: {bomb: 2}, cm: {bomb: .7}}, 6: {add: {all: 20}}}, sx: {f: "march", d: 15, cd: 6, h: 0}},
            {n: "꺼지지 않는 맹세", z: "f", cl: "k", h: 0x18e050, pl: [0xb8b29c, 0xc9a040, 0x7affa0], b: [[2, "생명력 15% 증가"], [4, "지옥불 파동 피해 2.4배, 재사용 시간 30% 감소. 1초마다 생명력 1% 회복"], [6, "모든 피해 20% 증가. 스킬을 쓰면 지옥불이 둘레로 솟고 생명력을 8% 채웁니다 (공격력 1500%, 6초에 한 번)"]], x: {2: {add: {hpp: 15}}, 4: {fl: "rgn", sm: {wave: 2.4}, cm: {wave: .7}}, 6: {add: {all: 20}}}, sx: {f: "ring", d: 15, cd: 6, h: 0.08}},
            {n: "서리 왕관", z: "c", cl: "m", h: 0x4ac8ff, pl: [0x1a2c44, 0xc8dcec, 0x5ac8ff], b: [[2, "재사용 시간 8% 감소"], [4, "서리 고리 피해 2.6배, 재사용 시간 40% 감소. 느려진 적에게 피해 15% 증가"], [6, "모든 피해 20% 증가. 스킬을 쓰면 얼음 가시가 둘레로 솟습니다 (공격력 1500%, 6초에 한 번)"]], x: {2: {add: {cdr: 8}}, 4: {fl: "chill shatter", sm: {nova: 2.6}, cm: {nova: .6}}, 6: {add: {all: 20}}}, sx: {f: "ring", d: 15, cd: 6, h: 0}},
            {n: "빙벽의 파수", z: "c", cl: "k", h: 0x8ae0ff, pl: [0x8ea4b4, 0x3c5a78, 0xa8f0ff], b: [[2, "방어력 25% 증가"], [4, "대지 강타 피해 2.4배, 재사용 시간 30% 감소. 받는 피해 12% 감소"], [6, "모든 피해 20% 증가, 받는 피해 15% 감소. 스킬을 쓰면 빙벽이 둘레로 솟습니다 (공격력 1300%, 6초에 한 번)"]], x: {2: {add: {defp: 25}}, 4: {dr: .88, sm: {slam: 2.4}, cm: {slam: .7}}, 6: {add: {all: 20}, dr: .85}}, sx: {f: "ring", d: 13, cd: 6, h: 0}},
            {n: "눈보라 사냥꾼", z: "c", cl: "r", h: 0x7a9aff, pl: [0x2a2a34, 0xe8e4d8, 0x7a9aff], b: [[2, "공격 속도 8% 증가"], [4, "화살비와 그림자 도약 피해 2.2배, 재사용 시간 25% 감소"], [6, "모든 피해 20% 증가. 스킬을 쓰면 눈보라가 5초 동안 따라다닙니다 (모두 공격력 1800%, 7초에 한 번)"]], x: {2: {add: {as: 8}}, 4: {sm: {rain: 2.2, leap: 2.2}, cm: {rain: .75, leap: .75}}, 6: {add: {all: 20}}}, sx: {f: "follow", d: 18, cd: 7, h: 0}},
            {n: "천둥 군주", z: "l", cl: "m", h: 0xa080ff, pl: [0x241c40, 0xd8c070, 0xb090ff], b: [[2, "공격력 10% 증가"], [4, "연쇄 번개 피해 1.9배. 2초마다 번개가 적 넷을 꿰뚫습니다 (공격력 120%)"], [6, "모든 피해 20% 증가. 스킬을 쓰면 벼락이 여덟 번 떨어집니다 (모두 공격력 1500%, 6초에 한 번)"]], x: {2: {add: {atkp: 10}}, 4: {sm: {chain: 1.9}, act: {k: "chain", cd: 2, n: 4, d: 1.2}}, 6: {add: {all: 20}}}, sx: {f: "bolts", d: 15, cd: 6, h: 0}},
            {n: "폭풍을 쫓는 자", z: "l", cl: "r", h: 0xffe45a, pl: [0x3a4450, 0x9a8ad8, 0xffe45a], b: [[2, "공격 속도 8% 증가"], [4, "관통의 섬광 피해 1.8배, 재사용 시간 30% 감소. 기본 공격에 벼락이 따라붙습니다 (공격력 80%)"], [6, "모든 피해 20% 증가. 스킬을 쓰면 폭풍이 벼락을 여덟 번 내리칩니다 (모두 공격력 1500%, 6초에 한 번)"]], x: {2: {add: {as: 8}}, 4: {sm: {beam: 1.8}, cm: {beam: .7}, act: {k: "smite", on: .9, r: 2.4, d: .8}}, 6: {add: {all: 20}}}, sx: {f: "bolts", d: 15, cd: 6, h: 0}},
            {n: "하늘이 버린 기사", z: "l", cl: "k", h: 0xe090ff, pl: [0xb0a8c0, 0x4a3a78, 0xff9ae0], b: [[2, "공격력 10% 증가"], [4, "천벌의 검 피해 2배, 재사용 시간 45% 감소. 1초마다 생명력 1% 회복"], [6, "모든 피해 20% 증가. 스킬을 쓰면 하늘의 검 셋이 떨어집니다 (모두 공격력 1800%, 7초에 한 번)"]], x: {2: {add: {atkp: 10}}, 4: {fl: "rgn", sm: {sword: 2}, cm: {sword: .55}}, 6: {add: {all: 20}}}, sx: {f: "swords", d: 18, cd: 7, h: 0}},
            {n: "역병의 사도", z: "p", cl: "m", h: 0x9cff30, pl: [0x2a3018, 0xa89a50, 0xa8ff30], b: [[2, "스킬 피해 15% 증가"], [4, "심연의 구멍과 화염 장벽 피해 1.9배. 독구름이 몸을 감쌉니다 (0.5초마다 공격력 25%)"], [6, "모든 피해 20% 증가. 스킬을 쓰면 역병 구름이 5초 동안 따라다닙니다 (모두 공격력 1800%, 7초에 한 번)"]], x: {2: {add: {sk: 15}}, 4: {sm: {hole: 1.9, wall: 1.9}, act: {k: "cloud", cd: .5, r: 4.5, d: .25}}, 6: {add: {all: 20}}}, sx: {f: "follow", d: 18, cd: 7, h: 0}},
            {n: "거미 여왕의 덫", z: "p", cl: "r", h: 0xff5a9a, pl: [0x201820, 0xb04a6a, 0xff5a9a], b: [[2, "치명타 피해 20% 증가"], [4, "부채 사격 피해 1.8배, 재사용 시간 25% 감소. 기본 공격마다 독이 터집니다 (공격력 60%)"], [6, "모든 피해 20% 증가. 스킬을 쓰면 독거미 알이 앞에서 잇달아 터집니다 (공격력 1500%, 6초에 한 번)"]], x: {2: {add: {cd: 20}}, 4: {sm: {fan: 1.8}, cm: {fan: .75}, act: {k: "burst", on: .8, r: 2.4, d: .6}}, 6: {add: {all: 20}}}, sx: {f: "march", d: 15, cd: 6, h: 0}},
            {n: "썩지 않는 육신", z: "p", cl: "k", h: 0xffb030, pl: [0x5a5a40, 0xd0c8a0, 0xffb030], b: [[2, "생명력 15% 증가"], [4, "소용돌이 피해 1.9배, 재사용 시간 20% 감소. 1초마다 생명력 1% 회복"], [6, "모든 피해 20% 증가. 스킬을 쓰면 썩은 땅이 솟고 생명력을 8% 채웁니다 (공격력 1500%, 6초에 한 번)"]], x: {2: {add: {hpp: 15}}, 4: {fl: "rgn", sm: {whirl: 1.9}, cm: {whirl: .8}}, 6: {add: {all: 20}}}, sx: {f: "ring", d: 15, cd: 6, h: 0.08}}
        ].map((s, i) => ({c: "#2fe05a", hr: [0, 0, 0, 75, 55, 100, 140, 290, 170, 330, 215, 285][i], zone: {c: "서리의 성채", f: "화염의 심연", l: "폭풍의 첨탑", p: "역병의 늪"}[s.z], ...s})), SETFULL = 6,
        SETN = {h: "투구", s: "견갑", a: "갑주", g: "건틀릿", p: "각반", f: "장화"},
        // 부위 역할: 기본 능력. 기본 능력도 주울 때마다 위아래로 15%쯤 다르다(BSPR). ROLE 은 옛 신화를 알아볼 때만 쓴다
        BASEST = {
            w: [["atk", 8, 9]], h: [["hp", 11, 13], ["def", 1.2, 1.4]], s: [["def", 1.5, 1.8], ["atk", 1.3, 1.6]], a: [["hp", 19, 23], ["def", 2.4, 2.8]], g: [["atk", 1.6, 1.9], ["def", .8, 1]],
            n: [["atk", 2, 2.4]], r: [["atk", 1.6, 1.9]], b: [["hp", 13, 16], ["gf", 6, 8]], p: [["hp", 12, 14], ["def", 2.2, 2.6]], f: [["def", 1.2, 1.5], ["ms", 3, 4]]
        },
        ROLE = {w: "atk", h: "cdr", s: "as", a: "hp", g: "crit", p: "def", f: "ms", b: "hp", n: "all", r: "cd"},
        // 부위마다 붙을 수 있는 옵션. 종류도 수치도 랜덤이다 (12-28 사장님 결정)
        OPOOL = {w: ["atk", "crit", "cd", "as", "sk", "all"], h: ["cdr", "hp", "sk", "def", "ra", "crit"], s: ["as", "atk", "crit", "cd", "hp", "def"], a: ["hp", "def", "ra", "cdr", "atk", "all"], g: ["crit", "atk", "as", "cd", "sk", "hp"], p: ["def", "hp", "ra", "atk", "cdr", "ms"], f: ["ms", "def", "ra", "hp", "as", "atk"], b: ["hp", "def", "ra", "atk", "cdr", "crit"], n: ["all", "crit", "cd", "sk", "atk", "as"], r: ["cd", "crit", "as", "sk", "atk", "all"]},
        OPT = {atk: [1.9, 3.4], hp: [10, 18], def: [1.2, 2.2], crit: [2.2, 4], cd: [8, 14.5], as: [2.8, 5], cdr: [1.7, 3], sk: [4, 7.2], all: [2.2, 4], ms: [1.8, 3.4], ra: [1.6, 2.9]},
        SOCK = [0, 1, 1, 2, 2], ENMAX = 15, bg = 1;
    /* 보석: 부위 묶음마다 효과가 다르다. w 무기, c 투구·어깨, a 갑옷·바지, g 장갑·장화, j 장신구. 1~10단계 값 (12-28: 방어구 하나를 셋으로 나눔) */
    var GEMG = s => s === "w" ? "w" : "nrb".includes(s) ? "j" : "hs".includes(s) ? "c" : "gf".includes(s) ? "g" : "a", GEMGK = ["w", "c", "a", "g", "j"], GEMGN = {w: "무기", c: "투구·어깨", a: "갑옷·바지", g: "장갑·장화", j: "장신구"}, GEM = {
            r: {n: "루비", c: "#ff4a3a", k: {w: ["atkp", 4, 7, 11, 16, 23, 32, 44, 60, 82, 110], c: ["cd", 4, 6, 9, 13, 18, 25, 33, 43, 56, 72], g: ["atkp", 1.5, 2, 3, 4.5, 6.5, 9, 12, 16, 21, 28], a: ["lsp", .2, .3, .5, .8, 1.1, 1.5, 1.9, 2.4, 3, 3.8], j: ["cd", 8, 13, 20, 30, 42, 58, 78, 104, 138, 182]}},
            e: {n: "에메랄드", c: "#3ae07a", k: {w: ["as", 4, 7, 11, 16, 23, 32, 40, 49, 59, 70], c: ["cdr", 1.5, 2, 2.5, 3, 4, 5, 6, 7, 8.5, 10], g: ["as", 1, 1.5, 2, 3, 4, 5, 6.5, 8, 10, 12], a: ["hpp", 6, 9, 14, 20, 28, 40, 54, 72, 96, 128], j: ["cdr", 2, 3, 4, 6, 8, 11, 13, 15, 17, 20]}},
            s: {n: "사파이어", c: "#4a9aff", k: {w: ["sk", 7, 12, 18, 26, 37, 52, 70, 94, 125, 165], c: ["sk", 3, 4.5, 7, 10, 14, 19, 26, 34, 45, 60], g: ["ms", 2, 3, 5, 7, 9, 12, 14, 16, 18, 20], a: ["defp", 8, 12, 18, 26, 36, 50, 68, 92, 122, 160], j: ["ra", 2, 3, 5, 7, 9, 12, 14, 16, 19, 22]}},
            t: {n: "토파즈", c: "#ffd23a", k: {w: ["crit", 3, 5, 8, 12, 17, 23, 27, 31, 36, 42], c: ["mf", 4, 6, 9, 13, 18, 25, 33, 43, 56, 72], g: ["crit", 1, 1.5, 2, 2.5, 3.5, 4.5, 5.5, 6.5, 8, 9.5], a: ["dmr", 1, 1.5, 2, 3, 4, 5, 6, 7, 8.5, 10], j: ["gf", 10, 16, 24, 35, 48, 65, 88, 118, 158, 210]}},
            d: {n: "다이아몬드", c: "#e8f4ff", k: {w: ["bd", 6, 10, 15, 22, 31, 42, 56, 75, 100, 132], c: ["all", 1, 1.5, 2, 3, 4, 5, 6.5, 8.5, 11, 14], g: ["bd", 3, 5, 7, 11, 15, 21, 28, 37, 50, 66], a: ["ra", 2, 3, 4, 6, 8, 10, 12, 14, 16, 19], j: ["all", 2, 3, 5, 7, 10, 14, 19, 25, 33, 43]}}
        }, GEMMAX = 10, gemAt = (t, l, s) => { let G = GEM[t].k[GEMG(s)]; return [G[0], G[l]] }, gemOld = l => Math.max(1, Math.min(GEMMAX, Math.round(l * 2 / 3)));
    // 낮은 장비는 높은 보석의 힘을 다 못 낸다: 레벨 1은 3단계까지, 10은 4단계까지 ... 70부터 10단계까지
    var gemCap = it => Math.min(GEMMAX, 3 + tierI(it.lv)), gemL = (l, it) => Math.min(l, gemCap(it));
    var advScale = lv => 1.3 ** tierI(lv), pctScale = lv => 1 + .06 * tierI(lv);
    var valAt = (k0, v, q, lv, em) => { let u = v * (FLAT[k0] ? rn[q].m * em * advScale(lv) : pctScale(lv) * (em > 1 ? 1.1 : 1)); return FLAT[k0] ? Math.max(1, Math.round(u)) : Math.max(1, Math.round(u * 10) / 10) };
    // 신화(q 5)는 바닥이 높고 꼭대기도 더 높다
    var MYR = [.82, 1.15], optRange = (k0, q, lv, em = 1) => (q === 5 ? MYR.map(m => OPT[k0][1] * m) : OPT[k0]).map(v => valAt(k0, v, q, lv, em)), realRange = optRange;
    // 별점(t 0~100)에서 수치를 낸다. 저장된 장비도 별점은 그대로 두고 수치만 지금 규칙으로 다시 낸다
    var optAt = (k0, it, t) => { let [a, b] = optRange(k0, it.q, it.lv, emul(it)), v = a + (b - a) * t / 100; return {k: k0, v: FLAT[k0] ? Math.round(v) : Math.round(v * 10) / 10, t, x2: 0} };
    // 에픽·신화 고유 효과의 세기: 90~110%. fi 1~15 로 적는다. 없으면(옛 장비) 100%
    var fxM = it => it.fi ? (90 + (it.fi - 1) * 20 / 14) / 100 : 1, fxRoll = q => q === 5 ? 8 + (Math.random() * 8 | 0) : 1 + (Math.random() * 15 | 0);
    var BSPR = .85, baseRange = (s, q, lv, em = 1) => BASEST[s].map(([k0, a, b]) => { let m = (a + b) / 2; return [k0, valAt(k0, m * BSPR, q, lv, em), valAt(k0, m * (2 - BSPR), q, lv, em)] });
    var emul = it => it.q === 5 ? 1 + .04 * (it.tr || 0) : it.an ? 1.15 : 1;          // 고대: 기본과 옵션 1.15배, 보석 자리 하나 더
    var advRoll = (k0, it) => optAt(k0, it, Math.random() * 100 | 0);
    var stars = o => 1 + Math.min(4, o.t / 20 | 0), starTxt = o => "★".repeat(stars(o)) + "☆".repeat(5 - stars(o));
    var wpick = L => { let s = L.reduce((a, x) => a + x[1], 0) * Math.random(); for (let [v, w] of L) if ((s -= w) < 0) return v; return L[0][0] };
    var LEECH = [], optCnt = q => [0, Math.random() < .5 ? 1 : 2, 3, 3, 2, 4][q];
    function optKeys(it) { let n = optCnt(it.q), P = [...OPOOL[it.s]], L = []; while (L.length < n) L.push(P.splice(Math.random() * P.length | 0, 1)[0]); return L }
    function advOpts(it) { it.o = optKeys(it).map(k0 => advRoll(k0, it)); advCalc(it) }
    // 강화: 기본 능력은 한 단계 8%, 옵션은 3%. +5, +10, +15 에서 한 번씩 더 뛴다
    var enM = e => 1 + .08 * e + .06 * (e / 5 | 0), enO = e => 1 + .03 * e + .03 * (e / 5 | 0);
    var enV = (k0, v, m) => FLAT[k0] ? Math.round(v * m) : Math.round(v * (1 + (m - 1) * .6) * 10) / 10;
    function advCalc(it) {          // 강화와 보석까지 합친 능력
        let e = it.e || 0, st = {}, up = (k0, v) => st[k0] = Math.round(((st[k0] || 0) + v) * 10) / 10;
        for (let k0 in it.base) up(k0, enV(k0, it.base[k0], enM(e))); for (let o of it.o) up(o.k, enV(o.k, o.v, enO(e)));
        it.g = it.g || []; for (let g of it.g) if (g) up(...gemAt(g.t, gemL(g.l, it), it.s));
        it.st = st; it.sk = SOCK[it.q] + (it.an ? 1 : 0); it.fx = it.ep ? EP[it.cx || it.ep].x : null; it.my = it.q === 5 ? "z" + it.s : null; it.my2 = it.q === 5 && it.m2 && it.m2 !== it.s ? "z" + it.m2 : null; it.ql = it.o.length ? Math.round(it.o.reduce((a, o) => a + o.t, 0) / it.o.length) : 0
    }
    var advId = () => Date.now().toString(36) + (bg++).toString(36) + (Math.random() * 1e4 | 0);
    var itName = it => it.q === 4 ? (it.an ? "고대의 " : "") + SETS[it.set].n + "의 " + SETN[it.s] : it.q === 3 ? (it.an ? "고대의 " : "") + EP[it.ep].n : TNAME[tierI(it.lv)] + " " + NAMES[it.s === "w" ? "w" + it.wt : it.s][it.q].replace(/^(이 빠진|갈라진|낡은|해진|누더기|녹슨) /, "");
    // 무대마다 잘 나오는 부위. 노리고 갈 수 있게 한다
    var ZSLOT = {c: ["h", "a", "p"], f: ["w", "g", "r"], l: ["s", "f", "n"], p: ["b", "w", "a"]};
    var slotPick = z => Math.random() < .4 ? um(ZSLOT[z] || SLOTS) : um(["w", ...SLOTS]);
    function setPick(z, cls) { let L = SETS.map((s, i) => s.z === z ? [i, s.cl === cls ? 6 : 1] : null).filter(Boolean); return wpick(L) }
    function advMake(lv, q, slot, opt = {}) {
        let z = opt.z || k.zone, s = slot || (q === 4 ? um(SETSLOTS) : slotPick(z)), it = {id: advId(), r: ITV, s, q, lv: tierOf(Math.max(1, Math.round(lv))), base: {}, o: [], e: 0, g: []};
        if (s === "w") it.wt = opt.wt || T.cls;
        if (q === 4) { it.set = opt.set ?? setPick(z, T.cls); if (opt.an ?? Math.random() < ancP()) it.an = 1 }
        if (q === 3) { let L = Object.keys(EP).filter(x => EP[x].s === s && (!EP[x].c || EP[x].c === it.wt)), sp = L.filter(x => EP[x].z === z); it.ep = opt.ep || (sp.length && Math.random() < .5 ? um(sp) : um(L)); if (opt.an ?? Math.random() < ancP()) it.an = 1; it.fi = fxRoll(3) }
        it.n = itName(it); for (let [k0, a, b] of baseRange(s, q, it.lv, emul(it))) it.base[k0] = FLAT[k0] ? Math.round(ci(a, b)) : Math.round(ci(a, b) * 10) / 10;
        advOpts(it); return it
    }
    // 옛 규칙 장비를 새 규칙으로: 부위, 등급, 에픽 이름, 세트, 강화, 보석, 잠금은 그대로 두고 수치와 옵션은 새로 매긴다
    function itUp(i, lv) {
        let o = advMake(Math.min(100, lv || i.lv || 1), i.q | 0, i.s, {wt: CLS[i.wt] ? i.wt : "k", ep: i.ep, set: i.set, an: i.an ? 1 : 0}); o.e = Math.min(ENMAX, Math.max(0, i.e | 0)); if (i.lk) o.lk = 1; advCalc(o);
        o.g = (i.g || []).slice(0, o.sk).map(g => g && GEM[g.t] ? {t: g.t, l: gemOld(g.l)} : null); advCalc(o); return o
    }
    /* 드랍: 에픽은 정예부터, 세트는 보스만. 후하게 주되 확정이 있다: 보스 열 번 안에 세트 하나, 여섯 번 안에 에픽 하나 */
    var RATE = {mob: [0, 0, 10, 40], golem: [1.5, 0, 35, 100], elite: [7, 0, 45, 100], chest: [4, 0, 50, 100], gold: [12, 0, 100, 0], boss: [0, 0, 100, 0]}, RARE = 4, SETPITY = 6, EPITY = 4;
    var rareUp = () => (1 + ne.mf / 100) * (BUF.luck > 0 ? 1.5 : 1), dropLv = () => Math.min(100, DD() * 2 + 1), ancP = () => .06 + Math.min(.2, Math.max(0, (DD() - 30) * .004));
    var bossEpic = d => d < RARE ? 0 : Math.min(45, 24 + (d - RARE) * .6), bossSet = d => d < RARE ? 0 : Math.min(45, 20 + (d - RARE) * .7);
    function bossRare() {
        let d = DD(), lv = dropLv(), L = [], hit = p => Math.random() * 100 < p * rareUp(); if (d < RARE) return L;
        if (++AD.epity >= EPITY || hit(bossEpic(d))) { AD.epity = 0; L.push(advMake(lv, 3)); Math.random() < .1 && L.push(advMake(lv, 3)) }
        if (++AD.pity >= SETPITY || hit(bossSet(d))) { AD.pity = 0; L.push(advMake(lv, 4)); Math.random() < .12 && L.push(advMake(lv, 4)) }
        return L
    }
    function advDrop(kind, minq = 0) {
        let up = (1 + ne.mf / 100) * (1 + (DD() - 1) * .02) * (BUF.luck > 0 ? 1.5 : 1), [e, s, u, m] = RATE[kind], r = Math.random() * 100, q = 0;
        if (DD() < RARE) e = 0; if ((r -= e * up) < 0) q = 3; else if ((r -= s * up) < 0) q = 4; else if ((r -= u) < 0) q = 2; else if ((r -= m) < 0) q = 1;
        return advMake(dropLv(), Math.max(q, minq))
    }
    // 도감 기록: 한 번이라도 얻은 에픽·세트
    var gotKey = i => i.q === 3 ? i.ep : i.q === 4 ? "s" + i.set + i.s : "", gotAdd = i => { let x = i && gotKey(i); if (x) AD.got[x] = 1 };
    var ANC = "#ffb52a", advCol = i => i.an ? i.q === 4 ? "#9dffe0" : ANC : rn[i.q].c;
    var advGrade = i => i.an ? i.q === 4 ? "고대 세트" : "고대 에픽" : rn[i.q].n;
    var advSell = i => Math.round([4, 10, 30, 200, 160, 0][i.q] * (1 + i.lv * .1)), advStone = i => Math.round([1, 2, 5, 25, 25, 0][i.q] * (1 + i.lv * .03) * (i.an ? 2 : 1)), advRe = i => Math.round([0, 60, 200, 900, 600, 2000][i.q] * (1 + i.lv * .12));
    // 세트 설명 줄. 지금 받는 효과만 밝게 (도감은 전부 밝게)
    var setRows = (S, n = 9) => `<p class="on">${CLS[S.cl].n} 세트. 여섯 부위 가운데 넷을 모으면 완성됩니다</p>` + S.b.map(([c, t]) => `<p class="${n >= c ? "on" : ""}">${c}개: ${t}</p>`).join("");
    var advSets = eq => { let n = SETS.map(() => 0); for (let i of Object.values(eq)) if (i) i.q === 4 ? n[i.set]++ : i.q === 5 && i.cs !== void 0 && n[i.cs]++; return n };
