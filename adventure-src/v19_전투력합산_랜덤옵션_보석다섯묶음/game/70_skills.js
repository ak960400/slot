    /* ===== 직업별 공격과 스킬 ===== */
    var ATK = {
            k: [{a: "2H_Melee_Attack_Slice", d: .56, h: .42, sp: 2.5, R: 3, m: 1.1, tilt: .12}, {a: "2H_Melee_Attack_Chop", d: .58, h: .45, sp: 2, R: 3.1, m: 1.3, tilt: -.35}, {a: "2H_Melee_Attack_Spin", d: .74, h: .45, sp: 6.28, R: 3.3, m: 1.8, tilt: 0}],
            m: [0, 1, 2].map(i => ({a: "Spellcast_Shoot", d: .62, h: .42, m: i === 2 ? 2 : 1.6})),
            r: [0, 1, 2].map(i => ({a: "2H_Ranged_Shoot", d: .48, h: .3, m: 1.25}))
        }, ASR = {k: 6, m: 11, r: 12};
    var idleA = () => T.cls === "k" ? "2H_Melee_Idle" : "Idle", runA = () => T.cls === "r" ? "Running_B" : "Running_A";
    // d: 설명에 쓰는 피해(공격력 배수), ai: 자동이 쓸 조건(n=가까운 거리, c=주변 수, b=강한 적)
    var SK = {
        k: [
            {id: "whirl", n: "소용돌이", lv: 1, cd: 6, d: "돌면서 움직입니다. 0.2초마다 공격력 85% 피해", ai: (n, c, b) => c >= 3 || b && n < 2.6},
            {id: "slam", n: "대지 강타", lv: 1, cd: 8, d: "뛰어올라 내려찍어 공격력 350% 피해, 1초 기절", ai: (n, c, b) => n < 6 && (b || c >= 2)},
            {id: "dash", n: "돌진 베기", lv: 6, cd: 7, d: "앞으로 돌진하며 지나가는 적에게 공격력 320% 피해", ai: (n, c, b) => n > 1.5 && n < 7},
            {id: "cry", n: "전쟁의 함성", lv: 12, cd: 18, d: "8초 동안 주는 피해 35% 증가, 받는 피해 25% 감소", ai: (n, c, b) => n < 6 && (b || c >= 3)},
            {id: "wave", n: "지옥불 파동", lv: 20, cd: 10, d: "부채꼴로 퍼지는 불길. 닿는 적마다 공격력 900% 피해", ai: (n, c, b) => n < 7},
            {id: "sword", n: "천벌의 검", lv: 35, cd: 20, d: "하늘에서 거대한 검이 떨어져 공격력 2400% 피해", ai: (n, c, b) => n < 8 && (b || c >= 4)},
            {id: "rush", n: "질풍 돌격", lv: 15, cd: 16, sp: 1, d: "4초 동안 바람처럼 달리며 부딪히는 적을 벱니다. 공격력 160% 피해. 적을 쓰러뜨릴 때마다 0.4초 늘어납니다", ai: (n, c, b) => c >= 3 || n > 5 && n < 14},
            {id: "quake", n: "대지 분쇄", lv: 45, cd: 14, d: "땅이 갈라지며 앞으로 길게 뻗습니다. 공격력 1800% 피해, 1초 기절", ai: (n, c, b) => n < 11},
            {id: "blood", n: "피의 폭풍", lv: 60, cd: 20, d: "5초 동안 피의 칼날이 나를 따라 돕니다. 0.25초마다 공격력 130% 피해, 맞힐 때마다 생명력을 채웁니다", ai: (n, c, b) => n < 5},
            {id: "judge", n: "심판의 벼락", lv: 75, cd: 25, d: "벼락 열두 줄기가 적을 골라 내리칩니다. 하나마다 공격력 450% 피해", ai: (n, c, b) => n < 11},
            {id: "doom", n: "종말의 강림", lv: 90, cd: 60, d: "하늘을 뒤덮은 검이 쏟아지고 마지막에 온 땅이 터집니다. 모두 합쳐 공격력 8500% 피해", ai: (n, c, b) => n < 10 && (b || c >= 3)}
        ],
        m: [
            {id: "ball", n: "불덩이", lv: 1, cd: 4, d: "크게 터지는 불덩이. 공격력 330% 피해", ai: (n, c, b) => n < 10},
            {id: "nova", n: "서리 고리", lv: 1, cd: 8, d: "둘레를 얼려 공격력 260% 피해, 3초 동안 느려짐", ai: (n, c, b) => n < 4.5},
            {id: "chain", n: "연쇄 번개", lv: 6, cd: 6, d: "번개가 적 여섯을 옮겨 다니며 공격력 280% 피해", ai: (n, c, b) => n < 7},
            {id: "wall", n: "화염 장벽", lv: 12, cd: 11, d: "5초 동안 타오르는 불바다. 0.4초마다 공격력 80% 피해", ai: (n, c, b) => n < 9},
            {id: "meteor", n: "유성우", lv: 20, cd: 14, d: "유성 열 개가 쏟아집니다. 하나마다 공격력 360% 피해", ai: (n, c, b) => n < 9},
            {id: "hole", n: "심연의 구멍", lv: 35, cd: 20, d: "적을 빨아들인 뒤 터집니다. 공격력 2600% 피해", ai: (n, c, b) => n < 9 && (b || c >= 3)},
            {id: "blink", n: "연속 순간이동", lv: 15, cd: 14, sp: 1, d: "다섯 번 잇달아 건너뜁니다. 지나간 자리마다 터져 공격력 200% 피해. 적을 쓰러뜨릴 때마다 한 번 더 건너뜁니다", ai: (n, c, b) => n < 3 || c >= 4},
            {id: "zero", n: "절대 영도", lv: 45, cd: 16, d: "둘레의 모든 것이 얼어붙었다가 깨집니다. 공격력 2000% 피해", ai: (n, c, b) => n < 8},
            {id: "tempest", n: "번개 폭풍", lv: 60, cd: 20, d: "6초 동안 먹구름이 따라다니며 0.3초마다 적 둘을 때립니다. 공격력 220% 피해", ai: (n, c, b) => n < 9},
            {id: "drake", n: "용의 숨결", lv: 75, cd: 24, d: "불의 용이 앞을 휩쓸고 지나간 자리가 타오릅니다. 공격력 3700% 피해", ai: (n, c, b) => n < 12},
            {id: "star", n: "별의 종말", lv: 90, cd: 60, d: "별 하나가 통째로 떨어집니다. 모두 합쳐 공격력 10500% 피해", ai: (n, c, b) => n < 11 && (b || c >= 3)}
        ],
        r: [
            {id: "fan", n: "부채 사격", lv: 1, cd: 5, d: "꿰뚫는 화살 일곱 발. 한 발에 공격력 120% 피해", ai: (n, c, b) => n < 7},
            {id: "bomb", n: "폭발 화살", lv: 1, cd: 7, d: "박히면 터지는 화살. 공격력 360% 피해", ai: (n, c, b) => n < 10},
            {id: "leap", n: "그림자 도약", lv: 6, cd: 7, d: "뒤로 뛰며 화살 다섯 발. 뛰는 동안 맞지 않습니다", ai: (n, c, b) => n < 2.6},
            {id: "rain", n: "화살비", lv: 12, cd: 11, d: "3초 동안 화살이 쏟아집니다. 0.3초마다 공격력 75% 피해", ai: (n, c, b) => n < 10},
            {id: "rapid", n: "속사", lv: 20, cd: 14, d: "8초 동안 공격 속도가 두 배", ai: (n, c, b) => n < 9 && (b || c >= 2)},
            {id: "beam", n: "관통의 섬광", lv: 35, cd: 20, d: "일직선으로 꿰뚫는 빛. 공격력 2300% 피해", ai: (n, c, b) => n < 10 && (b || c >= 3)},
            {id: "wind", n: "바람 걸음", lv: 15, cd: 16, sp: 1, d: "5초 동안 이동 속도 70%, 공격 속도 40% 증가. 달리면서도 저절로 쏩니다. 적을 쓰러뜨릴 때마다 0.4초 늘어납니다", ai: (n, c, b) => n < 11},
            {id: "swarm", n: "추적의 화살떼", lv: 45, cd: 14, d: "스스로 적을 쫓는 화살 스물네 발. 한 발에 공격력 110% 피해", ai: (n, c, b) => n < 10},
            {id: "shade", n: "그림자 사수", lv: 60, cd: 20, d: "8초 동안 그림자 둘이 곁에서 함께 쏩니다. 한 발에 공격력 95% 피해", ai: (n, c, b) => n < 11},
            {id: "sweep", n: "섬광 쓸기", lv: 75, cd: 24, d: "빛줄기 하나가 앞을 크게 쓸고 지나갑니다. 공격력 3300% 피해", ai: (n, c, b) => n < 13},
            {id: "comet", n: "유성 화살비", lv: 90, cd: 60, d: "밤하늘의 별이 모두 화살이 되어 쏟아집니다. 모두 합쳐 공격력 11000% 피해", ai: (n, c, b) => n < 11 && (b || c >= 3)}
        ]
    };
    // 스킬 그림 자리: [장, 칸]
    var SKI = {k: [[5, 0], [5, 1], [5, 2], [5, 3], [5, 4], [5, 5], [5, 2, 150], [5, 1, 200], [5, 0, 330], [5, 3, 40], [5, 5, 320]], m: [[5, 6], [5, 7], [5, 8], [5, 9], [5, 10], [5, 11], [5, 11, 60], [5, 7, 30], [5, 8, 60], [5, 9, 330], [5, 10, 60]], r: [[5, 12], [5, 13], [5, 14], [5, 15], [0, 12], [0, 13], [5, 14, 200], [5, 12, 90], [5, 14, 60], [0, 13, 150], [5, 15, 180]]};
    var skI = i => { let a = SKI[T.cls][i], h = icAt(a[0], a[1]); return a[2] === void 0 ? h : `<span style="display:block;width:100%;height:100%;filter:hue-rotate(${a[2]}deg) saturate(1.5) contrast(1.1)">${h}</span>` }, SKSLOT = 4, skO = c => SK[c].map((s, i) => i).sort((a, b) => SK[c][a].lv - SK[c][b].lv), advCd = s => cdOf(s, ne), skA = id => ne.atk * (ne.sm[id] || 1);      // 세트가 키워 주는 스킬 피해
    function skBtns() { for (let i = 0; i < SKSLOT; i++) { let s = AD.sl[T.cls][i], b = Dt("b_s" + i), S = SK[T.cls][s]; b.classList.toggle("empty", !S); b.setAttribute("aria-label", S ? S.n : "빈 스킬 칸"); b.firstElementChild.innerHTML = S ? skI(s) : "" } }

    var ba = () => { let i = (ae.x + ae.y) * In, t = (-ae.x + ae.y) * In; return Math.atan2(i, t) };
    function Rm(i = 5.5) {
        let t = null, e = i; for (let n of Me) { if (!alive(n)) continue; let o = qn(n, T) - n.r, r = (HR.length ? -ptBias(n) * .6 : 0) + o + Math.abs(jo(T.face, Math.atan2(n.x - T.x, n.z - T.z))) * .7; o < i && r < e + 2 && (!t || r < t.s) && (t = {e: n, s: r}) } return t && t.e
    }
    var aim = R => { let t = Rm(R); if (t) T.face = Math.atan2(t.x - T.x, t.z - T.z); else if (ae.x || ae.y) T.face = ba(); return t };
    var hitR = (x, z, R, d, e) => { let n = 0; for (let o of [...Me]) Math.hypot(o.x - x, o.z - z) < R + o.r && ya(o, d, e) && n++; Xf(x, z, R); return n };
    function Dg() {
        if (T.st !== "idle") { T.buf = .25; return } let i = ATK[T.cls][T.combo], t = aim(ASR[T.cls]);
        T.st = "atk", T.t = 0, T.hit = !1, T.dur = i.d / (1 + ne.as / 100) / (T.rapid > 0 ? 2 : 1) / (T.wind > 0 ? 1.4 : 1), T.lunge = T.cls !== "k" ? 0 : t ? po(qn(t, T) - t.r - 1.5, 0, 2.6) : .5, T.tg = t;
        Xe.k.play(i.a, {dur: T.dur * 1.12, loop: !1, fade: .06, restart: !0}), T.cls === "k" && ee("swing")
    }
    function Xf(i, t, e) { for (let n of jf) n.on && Math.hypot(n.x - i, n.z - t) < e + .5 && !n.fuse && (n.fuse = .12) }
    // 내가 쏘는 것
    function shot(o) { let L = o.ar ? AR : OB, m = L.find(x => !x.visible); if (!m) return; m.visible = !0; m.scale.setScalar(o.sz || 1); m.material = o.ar ? m.userData.m0 : m.userData.m0; let a = o.a, s = o.sp; PS.push({...o, ow: CU | 0, m, x: o.x ?? T.x + Math.sin(a) * .8, z: o.z ?? T.z + Math.cos(a) * .8, vx: Math.sin(a) * s, vz: Math.cos(a) * s, l: o.l || 1, hits: new Set}); m.rotation.set(0, a, 0) }
    function shots(i) {
        for (let n = PS.length - 1; n >= 0; n--) {
            let p = PS[n]; hSw(p.ow); if (p.home) { let b = null, bd = 9; for (let e of Me) if (alive(e) && !p.hits.has(e)) { let d = Math.hypot(e.x - p.x, e.z - p.z); if (d < bd) bd = d, b = e } if (b) { let a = Math.atan2(p.vx, p.vz), d = jo(a, Math.atan2(b.x - p.x, b.z - p.z)); a += po(d, -i * p.home, i * p.home); let s = Math.hypot(p.vx, p.vz); p.vx = Math.sin(a) * s; p.vz = Math.cos(a) * s; p.m.rotation.y = a } }
            p.x += p.vx * i; p.z += p.vz * i; p.l -= i; p.m.position.set(p.x, 1.1, p.z); if (p.c) for (let j = 0; j < (p.ar ? 1 : 2); j++) Nt.spark(p.x, 1.1, p.z, {sp: .8, g: 0, l: .3, s: p.ar ? .22 : .42 * (p.sz || 1), c: p.c});
            let end = p.l <= 0; for (let e of [...Me]) if (!end && alive(e) && !p.hits.has(e) && Math.hypot(e.x - p.x, e.z - p.z) < (p.r || .5) + e.r) { p.hits.add(e); if (!p.boom) { ya(e, p.d, p.e || {ba: 1, kb: p.kb ?? 3}); p.bm && vm(p.x, p.z, 4, ne.atk * 3 * (ne.fx.boom || 1)); p.spl && hitR(p.x, p.z, p.spl, p.d * .5, {pr: 1, noLs: 1, kb: 1, ba: 1}) } if (!p.pierce) end = !0 }
            Xf(p.x, p.z, .2); if (end) { if (p.boom) { Nt.blast(p.x, p.z, p.boom, p.c); Nt.crack(p.x, p.z, p.boom * .9); Nt.burst(p.x, .6, p.z, 46, {sp: 9, up: 1.1, l: .6, s: .36, c: p.c}); ee("boom"); Rn(.4); tu(p.x, p.z); hitR(p.x, p.z, p.boom, p.d, {sk: 1, kb: 7}) } else Nt.burst(p.x, 1.1, p.z, 6, {sp: 4, l: .3, s: .2, c: p.c}); p.m.visible = !1; PS.splice(n, 1) }
        }
        for (let n = ZN.length - 1; n >= 0; n--) {
            let z = ZN[n]; hSw(z.ow); z.l -= i; if (z.fol) z.x = T.x, z.z = T.z; z.fx && z.fx(z, i);
            if (z.k === "fire") for (let j = 0; j < 5; j++) { let a = Math.random() * 6.28, r = Math.sqrt(Math.random()) * z.r; Nt.spark(z.x + Math.cos(a) * r, .1, z.z + Math.sin(a) * r, {vy: Ot(2, 5), g: 0, l: .55, s: .7, c: [2.5, .6, .08]}) }
            if (z.k === "rain") for (let j = 0; j < 3; j++) { let a = Math.random() * 6.28, r = Math.sqrt(Math.random()) * z.r; Nt.spark(z.x + Math.cos(a) * r, 7, z.z + Math.sin(a) * r, {vy: -26, g: 0, l: .28, s: .5, dr: 0, c: [1.6, 2, .7]}) }
            if (z.k === "hole") { for (let j = 0; j < 6; j++) { let a = qr.value * 7 + j * 1.05, r = z.r * (.35 + .65 * ((qr.value * 1.3 + j / 6) % 1)); Nt.spark(z.x + Math.cos(a) * r, Ot(.2, 1.6), z.z + Math.sin(a) * r, {vx: -Math.cos(a) * 5, vz: -Math.sin(a) * 5, g: 0, l: .35, s: .5, c: [1.5, .35, 2.6]}) } for (let e of Me) if (alive(e) && e.kind !== "boss") { let d = Math.hypot(e.x - z.x, e.z - z.z); if (d < z.r + 1 && d > .5) { let s = Math.min(d, 6 * i / (e.k.big ? 3 : 1)); e.x -= (e.x - z.x) / d * s; e.z -= (e.z - z.z) / d * s } } }
            if ((z.t -= i) <= 0) { z.t = z.dt; if (z.hit) z.hit(z); else hitR(z.x, z.z, z.r, z.d, {sk: 1, kb: 0, noLs: 1, pr: 1}); z.k === "rain" && ee("swing") } if (z.l <= 0) { ZN.splice(n, 1); z.end && z.end() }
        } hSw(0)
    }
    function Ig() {
        let i = ATK[T.cls][T.combo], t = T.eq.w ? T.eq.w.q : 0, last = T.combo === 2, tg = T.tg && alive(T.tg) ? T.tg : null; if (tg) T.face = Math.atan2(tg.x - T.x, tg.z - T.z);
        if (T.cls === "k") {
            Nt.trail(T.x, 1.05, T.z, T.face, i.sp, i.R * 1.05, _m[t], .27, i.tilt, T.combo === 1); let e = 0;
            for (let n of [...Me]) { let o = qn(n, T); o < i.R + n.r && (i.sp > 6 || Math.abs(jo(T.face, Math.atan2(n.x - T.x, n.z - T.z))) < i.sp / 2 + .25 || o < n.r + .7) && ya(n, ne.atk * i.m, {ba: 1, kb: last ? 9 : 4}) && (e++, ne.fx.dbl && da(.1, () => ya(n, ne.atk * i.m * .45 * ne.fx.dbl, {ba: 1, kb: 1}))) }
            Xf(T.x + Math.sin(T.face) * 1.5, T.z + Math.cos(T.face) * 1.5, 2), e && (Kf(last ? .085 : .045), Rn(last ? .32 : .16)), last && ne.fx.boom && vm(T.x + Math.sin(T.face) * 2, T.z + Math.cos(T.face) * 2, 4.4, ne.atk * 3 * ne.fx.boom)
        } else {
            let mg = T.cls === "m", go = (w = 1) => { if (mg) shot({a: T.face, sp: 15, l: .95, d: ne.atk * i.m * w, home: 7, spl: 1.7, r: .55, c: [2.5, .7, .12], bm: last && ne.fx.boom, sz: last ? 1.3 : .95}); else for (let q of last ? [-.14, 0, .14] : [0]) shot({ar: 1, a: T.face + q, sp: 27, l: .5, d: ne.atk * i.m * w * (last ? .8 : 1), r: .45, pierce: last, c: [2, 1.6, .7], bm: last && !q && ne.fx.boom, kb: 2}) };
            go(), ne.fx.dbl && da(.09, () => go(.45 * ne.fx.dbl)); for (let j = 0; j < (ne.arw || 0); j++) shot({ar: 1, a: T.face + (j ? -.09 : .09), sp: 27, l: .5, d: ne.atk * i.m * .32, r: .45, c: [1.4, 2.4, .8], kb: 1}); ee(mg ? "fire" : "bow")
        }
        mythAtk(tg); if (AD.aft) { AD.aft = 0; let q = tg ? {x: tg.x, z: tg.z} : ahead(2.4); vm(q.x, q.z, 3.6, ne.atk * 3.5 * (ne.fx.after || 1)) }
        T.combo = (T.combo + 1) % 3, T.cT = .8
    }
    function vm(i, t, e, n) { Nt.blast(i, t, e), Nt.crack(i, t, e * .9), Nt.burst(i, .5, t, 40, {sp: 9, up: 1.1, l: .7, s: .34}), Nt.chips(i, .3, t, 8, 5916224, 8, .2), ee("boom"), Rn(.5), tu(i, t); hitR(i, t, e, n, {kb: 9, stun: .4, noLs: 1, pr: 1}) }

    var act = (a, dur, h, f, o = {}) => { T.st = "cast"; T.t = 0; T.hit = !1; T.dur = dur /= asM(ne); T.h = h; T.f = f; T.mv = o.mv || 0; Xe.k.play(a, {dur: dur * 1.1, loop: !1, fade: .06, restart: !0}) };
    var ahead = d => ({x: T.x + Math.sin(T.face) * d, z: T.z + Math.cos(T.face) * d});
    var SKF = {
        whirl() { T.st = "whirl", T.t = 0, T.tick = 0, Xe.k.play("2H_Melee_Attack_Spinning", {ts: 1.7, fade: .08, restart: !0}) },
        slam() { let t = aim(9); T.st = "slam", T.t = 0, T.hit = !1, T.leap = t ? po(qn(t, T) - t.r - .8, 0, 6.5) : 4, T.inv = .7, Xe.k.play("2H_Melee_Attack_Chop", {dur: .95, loop: !1, fade: .08, restart: !0}), ee("roll") },
        dash() { aim(8); T.st = "dash"; T.t = 0; T.inv = .4; T.hs = new Set; Xe.k.play("2H_Melee_Attack_Slice", {dur: .42, loop: !1, fade: .04, restart: !0}); ee("roll") },
        cry() { act("Cheer", .7, .35, () => { T.cry = 8; Nt.blast(T.x, T.z, 6, [2.6, .5, .1], .7); ee("roar"); Rn(.5); hitR(T.x, T.z, 6, skA("cry") * .5, {sk: 1, kb: 6, stun: .8}) }) },
        wave() { aim(9); act("2H_Melee_Attack_Slice", .55, .4, () => { for (let q of [-.5, -.25, 0, .25, .5]) shot({a: T.face + q, sp: 14, l: .75, d: skA("wave") * 9, r: 1, pierce: 1, sz: 1.6, c: [2.6, .5, .06], e: {sk: 1, kb: 5}, grp: 1}); shareHits(5); ee("fire"); ee("boom"); Rn(.4) }) },
        sword() { let t = aim(10), p = t ? {x: t.x, z: t.z} : ahead(4); act("Cheer", .6, .3, () => { Nt.safe(p.x, p.z, 5, .55); for (let j = 0; j < 40; j++) Nt.spark(p.x + Ot(-.35, .35), 14 - j * .22, p.z + Ot(-.35, .35), {vy: -22, g: 0, dr: 0, l: .6, s: 1.1, c: [2.6, 1.7, .5]}); da(.5, () => { vfxBig(p, 5.2, [2.8, 1.7, .4]); hitR(p.x, p.z, 5.2, skA("sword") * 24, {sk: 1, kb: 10, stun: 1.2}) }) }) },
        ball() { aim(11); act("Spellcast_Shoot", .5, .4, () => { shot({a: T.face, sp: 17, l: .75, d: skA("ball") * 3.3, boom: 3.2, r: .7, home: 5, sz: 1.9, c: [2.6, .7, .1]}); ee("fire") }) },
        nova() { act("Spellcast_Raise", .5, .35, () => { Nt.blast(T.x, T.z, 6, [.4, 1.5, 2.8], .6); Nt.crack(T.x, T.z, 5); for (let j = 0; j < 70; j++) { let a = j / 70 * 6.28; Nt.spark(T.x + Math.cos(a), .4, T.z + Math.sin(a), {vx: Math.cos(a) * 11, vz: Math.sin(a) * 11, vy: Ot(0, 3), l: .7, s: .45, c: [.5, 1.6, 2.8]}) } ee("ice"); Rn(.35); hitR(T.x, T.z, 5.8, skA("nova") * 2.6, {sk: 1, kb: 5, slow: 3}) }) },
        chain() { aim(9); act("Spellcast_Shoot", .45, .35, () => { advBolt(T.x, T.z, 6, skA("chain") * 2.8, "#8ad8ff", {sk: 1}, 9); ee("zap"); Rn(.25) }) },
        wall() { let t = aim(10), p = t ? {x: t.x, z: t.z} : ahead(4); act("Spellcast_Raise", .5, .4, () => { ZN.push({ow: CU | 0, k: "fire", ...p, r: 3.4, l: 5, t: 0, dt: .4, d: skA("wall") * .8}); Nt.blast(p.x, p.z, 3.6); ee("fire") }) },
        meteor() { let t = aim(10), p = t ? {x: t.x, z: t.z} : ahead(4); act("Spellcast_Long", .7, .4, () => { for (let j = 0; j < 10; j++) da(j * .16, () => { let e = Math.random() < .6 && Rm(10), q = e || {x: p.x + Ot(-4, 4), z: p.z + Ot(-4, 4)}; advMeteor(q.x, q.z, skA("meteor") * 3.6, 2.6, 1) }); ee("roar") }) },
        hole() { let t = aim(10), p = t ? {x: t.x, z: t.z} : ahead(4); act("Spellcast_Long", .7, .4, () => { ee("roar"); ZN.push({ow: CU | 0, k: "hole", ...p, r: 5.5, l: 2.4, t: .3, dt: .3, d: skA("hole") * .75, end: () => { vfxBig(p, 5.5, [1.8, .5, 2.8]); hitR(p.x, p.z, 5.5, skA("hole") * 20, {sk: 1, kb: 11, stun: .8}) }}) }) },
        fan() { aim(9); act("2H_Ranged_Shoot", .42, .3, () => { for (let j = -3; j <= 3; j++) shot({ar: 1, a: T.face + j * .14, sp: 25, l: .5, d: skA("fan") * 1.2, pierce: 1, r: .5, c: [2.2, 1.5, .4], e: {sk: 1, kb: 4}}); ee("bow") }) },
        bomb() { aim(12); act("2H_Ranged_Shoot", .45, .3, () => { shot({ar: 1, a: T.face, sp: 24, l: .55, d: skA("bomb") * 3.6, boom: 3.3, r: .6, sz: 1.5, c: [2.6, .8, .1]}); ee("bow") }) },
        leap() { let t = aim(9); T.st = "leap"; T.t = 0; T.inv = .5; Xe.k.play("Dodge_Backward", {dur: .45, loop: !1, fade: .04, restart: !0}); for (let j = -2; j <= 2; j++) shot({ar: 1, a: T.face + j * .18, sp: 25, l: .45, d: skA("leap") * 1.3, r: .5, c: [1.4, .7, 2.4], e: {sk: 1, kb: 6}}); ee("roll"); ee("bow") },
        rain() { let t = aim(12), p = t ? {x: t.x, z: t.z} : ahead(5); act("2H_Ranged_Shoot", .5, .35, () => { ZN.push({ow: CU | 0, k: "rain", ...p, r: 4.2, l: 3, t: .2, dt: .3, d: skA("rain") * .75}); Nt.safe(p.x, p.z, 4.2, 3); ee("bow") }) },
        rapid() { T.rapid = 8; Nt.blast(T.x, T.z, 3, [1.2, 2.4, .5]); ee("level"); ro(T.x, 2.8, T.z, "속사", "#c8ff7a", 1.3) },
        beam() { aim(12); act("2H_Ranged_Aiming", .6, .55, () => { let s = Math.sin(T.face), c = Math.cos(T.face); for (let d = 1; d < 20; d += .22) Nt.spark(T.x + s * d, 1.1, T.z + c * d, {sp: .6, g: 0, l: .55, s: 1.1, c: [2.8, 2.2, .8]}); ee("zap"); ee("boom"); Rn(.8); tu(T.x + s * 5, T.z + c * 5, 90); for (let e of [...Me]) { let x = e.x - T.x, z = e.z - T.z, y = x * s + z * c; y > 0 && y < 20 && Math.abs(x * c - z * s) < 1.4 + e.r && ya(e, skA("beam") * 23, {sk: 1, kb: 9, stun: .6}) } }) },
        /* ----- 달리는 스킬: 레벨 15 ----- */
        rush() { T.st = "rush"; T.t = 0; T.rD = 4; T.hm = new Map; T.inv = .3; Nt.blast(T.x, T.z, 3.4, [.8, 1.8, 2.6], .4); Xe.k.play("Running_B", {ts: 2.1, fade: .06}); ee("roll"); ee("swing"); ro(T.x, 2.8, T.z, "질풍", "#bfefff", 1.3) },
        blink() { T.st = "blink"; T.t = 0; T.bk = -1; T.bn = 5; T.inv = .4 },
        wind() { T.wind = 5; T.wT = 0; Nt.blast(T.x, T.z, 3.4, [.9, 2.4, 1.6], .45); ee("roll"); ee("level"); ro(T.x, 2.8, T.z, "바람 걸음", "#b8ffd8", 1.3) },
        /* ----- 레벨 45 ----- */
        quake() { aim(11); act("2H_Melee_Attack_Chop", .7, .5, () => { let x = T.x, z = T.z, s = Math.sin(T.face), c = Math.cos(T.face), D = skA("quake") * 18, H = new Set; for (let j = 0; j < 7; j++) da(j * .07, () => { let q = {x: x + s * (1.8 + j * 2.1), z: z + c * (1.8 + j * 2.1)}; Nt.crack(q.x, q.z, 3.4, 3); Nt.blast(q.x, q.z, 3.3, [2.8, .8, .15], .5); Nt.burst(q.x, .3, q.z, 26, {sp: 7, up: 1.7, l: .7, s: .4, c: [2.6, .9, .2]}); Nt.chips(q.x, .2, q.z, 9, 5916224, 9, .3); j % 2 || ee("boom"); Rn(.6); lineOnce(H, q, 3, D, {sk: 1, kb: 9, stun: 1}) }) }) },
        zero() { act("Spellcast_Raise", .7, .4, () => { let x = T.x, z = T.z; ee("ice"); fxFlash("#bfe8ff", 500); Nt.blast(x, z, 11, [.25, .85, 1.5], .7); for (let j = 0; j < 90; j++) { let a = Math.random() * 6.28, d = Math.random() * 10; Nt.spark(x + Math.cos(a) * d, .1, z + Math.sin(a) * d, {vy: Ot(1, 5), g: 0, l: 1, s: .5, c: [.6, 1.7, 2.8]}) } for (let m of Me) if (alive(m) && Math.hypot(m.x - x, m.z - z) < 11) m.slow = Math.max(m.slow, 5); hitR(x, z, 10.5, skA("zero") * 2, {sk: 1, kb: 0, stun: 1}); da(.8, () => { for (let j = 0; j < 9; j++) { let a = j * .7; Nt.chips(x + Math.cos(a) * 5, .6, z + Math.sin(a) * 5, 8, 0xbfe8ff, 9, .22) } Nt.blast(x, z, 10, [.3, .9, 1.6], .6); ee("ice"); hitR(x, z, 10.5, skA("zero") * 18, {sk: 1, kb: 8, stun: .8}) }) }) },
        swarm() { aim(12); act("2H_Ranged_Shoot", .55, .35, () => { for (let j = 0; j < 24; j++) da(j * .035, () => { j % 4 || ee("bow"); shot({ar: 1, a: T.face + Ot(-1.3, 1.3), sp: 19, l: 1.4, d: skA("swarm") * 1.1, home: 10, r: .55, c: [1.1, 2.6, .8], e: {sk: 1, kb: 1}}) }) }) },
        /* ----- 레벨 60: 나를 따라다닌다 ----- */
        blood() { act("Cheer", .5, .3, () => { ee("roar"); Nt.blast(T.x, T.z, 5, [2.8, .15, .1], .5); ZN.push({ow: CU | 0, k: "x", fol: 1, x: T.x, z: T.z, r: 4.6, l: 5, t: 0, dt: .25, d: skA("blood") * 1.3, fx: (z, i) => { for (let j = 0; j < 3; j++) { let a = qr.value * 9 + j * 2.09; Nt.spark(z.x + Math.cos(a) * 4, Ot(.3, 1.5), z.z + Math.sin(a) * 4, {vx: -Math.sin(a) * 7, vz: Math.cos(a) * 7, g: 0, l: .4, s: .6, c: [2.8, .15, .1]}) } }, hit: z => { Nt.trail(z.x, Ot(.6, 1.3), z.z, Ot(0, 6), 6.28, 4.6, 0xff2418, .26, Ot(-.2, .2)); ee("swing"); hitR(z.x, z.z, z.r, z.d, {sk: 1, kb: .5, noLs: 1}) && (Rn(.12), xm(ne.hp * .006, !0)) }}) }) },
        tempest() { act("Spellcast_Raise", .5, .35, () => { ee("roar"); ZN.push({ow: CU | 0, k: "x", fol: 1, x: T.x, z: T.z, r: 11, l: 6, t: 0, dt: .3, d: skA("tempest") * 2.2, fx: z => { for (let j = 0; j < 2; j++) { let a = Math.random() * 6.28, d = Math.random() * 5; Nt.spark(z.x + Math.cos(a) * d, 5.5, z.z + Math.sin(a) * d, {sp: .4, g: 0, l: .6, s: 1.3, c: [.35, .3, .7]}) } }, hit: z => { let L = nearL(z.r).sort(() => Math.random() - .5).slice(0, 2); if (L.length === 1) L.push(L[0]); for (let e of L) boltAt(e.x, e.z, "#c8b0ff", [1.2, .9, 2.8]), ya(e, z.d, {sk: 1, kb: 1, noLs: 1}); L.length && ee("zap") }}) }) },
        shade() { act("2H_Ranged_Aiming", .5, .4, () => { ee("roar"); Nt.blast(T.x, T.z, 3.5, [1.1, .4, 2.2], .5); let P = s => ({x: T.x + Math.cos(T.face) * s * 1.7, z: T.z - Math.sin(T.face) * s * 1.7}); ZN.push({ow: CU | 0, k: "x", fol: 1, x: T.x, z: T.z, r: 12, l: 8, t: .1, dt: .35, d: skA("shade") * .95, fx: () => { for (let s of [-1, 1]) { let p = P(s); for (let j = 0; j < 3; j++) Nt.spark(p.x + Ot(-.22, .22), Ot(.1, 1.8), p.z + Ot(-.22, .22), {vy: .8, g: 0, l: .35, s: .5, c: [.7, .25, 1.6]}) } }, hit: z => { let L = nearL(z.r).sort((a, b) => qn(a, T) - qn(b, T)); if (!L.length) return; for (let s of [-1, 1]) { let p = P(s), e = L[s > 0 && L[1] ? 1 : 0]; shot({ar: 1, x: p.x, z: p.z, a: Math.atan2(e.x - p.x, e.z - p.z), sp: 27, l: .55, d: z.d, home: 4, r: .5, c: [1.3, .5, 2.6], e: {sk: 1, kb: 1, noLs: 1}}) } ee("bow") }}) }) },
        /* ----- 레벨 75 ----- */
        judge() { act("Cheer", .7, .3, () => { ee("roar"); fxFlash("#ffe9a0", 400); for (let j = 0; j < 12; j++) da(j * .13, () => { let L = nearL(13), e = L.length && Math.random() < .85 ? um(L) : null, q = e ? {x: e.x, z: e.z} : {x: T.x + Ot(-7, 7), z: T.z + Ot(-7, 7)}; boltAt(q.x, q.z, "#ffe27a", [2.8, 2.1, .6], 3.6); Nt.crack(q.x, q.z, 2.6); ee(j % 3 ? "zap" : "boom"); Rn(.4); hitR(q.x, q.z, 3.2, skA("judge") * 4.5, {sk: 1, kb: 4, stun: .4}) }) }) },
        drake() { aim(13); act("Spellcast_Long", .8, .4, () => { let x = T.x, z = T.z, s = Math.sin(T.face), c = Math.cos(T.face), D = skA("drake"), H = new Set; ee("roar"); ee("fire"); for (let j = 0; j < 16; j++) da(j * .05, () => { let w = Math.sin(j * .8) * .8, q = {x: x + s * (1.5 + j) + c * w, z: z + c * (1.5 + j) - s * w}; for (let n = 0; n < 16; n++) Nt.spark(q.x + Ot(-1, 1), Ot(.4, 2.6), q.z + Ot(-1, 1), {vx: s * 9, vz: c * 9, vy: Ot(0, 3), g: 0, l: .6, s: 1.2, c: n % 3 ? [2.8, .7, .08] : [3, 1.8, .5]}); j % 3 || (Nt.blast(q.x, q.z, 3.8, [2.8, .7, .1], .5), Rn(.45)); lineOnce(H, q, 3.2, D * 32, {sk: 1, kb: 6, stun: .5}); if (j % 5 === 2) ZN.push({ow: CU | 0, k: "fire", ...q, r: 3.2, l: 4, t: .1, dt: .4, d: D * .5}) }) }) },
        sweep() { aim(13); act("2H_Ranged_Aiming", .95, .35, () => { let f = T.face - 1.05, D = skA("sweep") * 33, H = new Set; ee("zap"); for (let j = 0; j < 14; j++) da(j * .04, () => { let a = f + j * .162, s = Math.sin(a), c = Math.cos(a); for (let d = 1; d < 16; d += .5) Nt.spark(T.x + s * d, 1.1, T.z + c * d, {sp: .5, g: 0, l: .38, s: 1.05, c: [2.8, 2.4, 1]}); j % 4 || (ee("boom"), Rn(.45)); for (let e of [...Me]) if (alive(e) && !H.has(e)) { let q = qn(e, T); q < 16 && Math.abs(jo(a, Math.atan2(e.x - T.x, e.z - T.z))) < .14 + e.r / Math.max(1, q) && (H.add(e), ya(e, D, {sk: 1, kb: 8, stun: .5})) } }) }) },
        /* ----- 레벨 90: 화면을 뒤덮는 필살기 ----- */
        doom() { act("Cheer", 1, .3, () => { T.inv = 2; ee("roar"); fxFlash("#3a0505", 1500); let x = T.x, z = T.z; for (let j = 0; j < 14; j++) da(.15 + j * .1, () => { let L = nearL(14), e = L.length && Math.random() < .75 ? um(L) : null, q = e ? {x: e.x, z: e.z} : {x: x + Ot(-9, 9), z: z + Ot(-9, 9)}; for (let n = 0; n < 16; n++) Nt.spark(q.x + Ot(-.25, .25), 11 - n * .4, q.z + Ot(-.25, .25), {vy: -26, g: 0, dr: 0, l: .45, s: 1, c: [3, 1.2, .3]}); da(.3, () => { Nt.blast(q.x, q.z, 4, [3, .9, .2], .5); Nt.crack(q.x, q.z, 3.2); j % 2 || ee("boom"); Rn(.5); hitR(q.x, q.z, 3.6, skA("doom") * 4, {sk: 1, kb: 3, stun: .5}) }) }); da(2, () => bigEnd(x, z, 15, skA("doom") * 45, [3.2, .8, .15], "#ffb060")) }) },
        star() { act("Spellcast_Long", 1, .3, () => { T.inv = 2; ee("roar"); fxFlash("#120a30", 1500); let t = Rm(12), x = t ? t.x : T.x, z = t ? t.z : T.z; for (let j = 0; j < 30; j++) da(j * .045, () => { let h = 26 - j * .85; for (let n = 0; n < 7; n++) Nt.spark(x + Ot(-1.5, 1.5) + h * .25, h, z + Ot(-1.5, 1.5) + h * .25, {vy: -6, sp: 2, g: 0, l: .5, s: 2.4, c: n % 2 ? [3, 1.1, .2] : [2.2, 1.4, 3]}) }); da(1.4, () => { bigEnd(x, z, 15, skA("star") * 85, [2.8, 1.2, 3], "#e8d0ff"); ZN.push({ow: CU | 0, k: "fire", x, z, r: 8, l: 5, t: .2, dt: .4, d: skA("star") * 1.6}) }) }) },
        comet() { act("2H_Ranged_Aiming", 1, .35, () => { T.inv = 2; ee("roar"); fxFlash("#0a1a30", 1500); let x = T.x, z = T.z; ZN.push({ow: CU | 0, k: "x", x, z, r: 14, l: 3.2, t: .2, dt: .2, d: skA("comet") * 4, fx: q => { for (let j = 0; j < 7; j++) Nt.spark(q.x + Ot(-11, 11), 11, q.z + Ot(-11, 11), {vy: -30, vx: -5, g: 0, dr: 0, l: .38, s: .9, c: j % 2 ? [1, 2.2, 3] : [2.8, 2.4, 1.2]}) }, hit: q => { for (let j = 0; j < 2; j++) { let a = q.x + Ot(-9, 9), b = q.z + Ot(-9, 9); Nt.blast(a, b, 2.4, [1, 2, 3], .35) } ee("bow"); Rn(.2); hitR(q.x, q.z, q.r, q.d, {sk: 1, kb: .4, noLs: 1}) }, end: () => bigEnd(x, z, 15, skA("comet") * 46, [1.2, 2.4, 3.2], "#d0f0ff")}) }) }
    };
    var nearL = R => Me.filter(e => alive(e) && e.st !== "spawn" && qn(e, T) - e.r < R);
    function lineOnce(H, q, R, D, e) { for (let m of [...Me]) if (alive(m) && !H.has(m) && Math.hypot(m.x - q.x, m.z - q.z) < R + m.r) H.add(m), ya(m, D, e); Xf(q.x, q.z, R) }
    function boltAt(x, z, col, c, r = 2.2) { AD.bolts.push({a: [x + 1, 13, z + 1], b: [x, .3, z], l: .26, c: col}); Nt.blast(x, z, r, c, .4) }
    function bigEnd(x, z, R, D, c, fl) { fxFlash(fl, 320); for (let j = 0; j < 4; j++) da(j * .08, () => Nt.blast(x, z, R * (.5 + j * .22), c.map(v => v * .4), .7)); for (let j = 0; j < 10; j++) { let a = j * .628; Nt.crack(x + Math.cos(a) * R * .5, z + Math.sin(a) * R * .5, 4, 3); Nt.burst(x + Math.cos(a) * R * .5, .4, z + Math.sin(a) * R * .5, 16, {sp: 9, up: 1.6, l: 1, s: .5, c}) } Rn(1.4); Kf(.14); ee("boom"); ee("legend"); tu(x, z, 120); hitR(x, z, R, D, {sk: 1, kb: 12, stun: 1.2}) }
    /* ----- 세트 여섯 부위: 스킬을 쓰면 세트의 힘이 터진다 ----- */
    var SIXF = {
        fall(D, c) { let t = Rm(12), p = t ? {x: t.x, z: t.z} : ahead(4); for (let j = 0; j < 22; j++) Nt.spark(p.x + Ot(-.7, .7) + j * .2, 1 + j * .55, p.z + Ot(-.7, .7), {vy: -20, g: 0, dr: 0, l: .5, s: 1.5, c}); da(.4, () => { vfxBig(p, 5.5, c); hitR(p.x, p.z, 5.5, D, {sk: 1, kb: 8, stun: .6}) }) },
        march(D, c) { aim(10); let x = T.x, z = T.z, s = Math.sin(T.face), o = Math.cos(T.face); for (let j = 0; j < 3; j++) da(.15 + j * .16, () => { let q = {x: x + s * (3 + j * 3), z: z + o * (3 + j * 3)}; vfxBig(q, 3.8, c); hitR(q.x, q.z, 4.4, D / 2.4, {sk: 1, kb: 5}) }) },
        ring(D, c) { da(.3, () => { for (let j = 0; j < 12; j++) { let a = j * .5236, q = {x: T.x + Math.cos(a) * 4.5, z: T.z + Math.sin(a) * 4.5}; Nt.burst(q.x, .2, q.z, 9, {sp: 4, up: 2.2, l: .7, s: .5, c}); Nt.crack(q.x, q.z, 1.8) } Nt.blast(T.x, T.z, 8, c, .6); ee("boom"); Rn(.7); hitR(T.x, T.z, 7.5, D, {sk: 1, kb: 7, stun: .8}) }) },
        bolts(D, c, col) { for (let j = 0; j < 8; j++) da(.1 + j * .09, () => { let L = nearL(13); if (!L.length) return; let e = um(L); boltAt(e.x, e.z, col, c, 2.8); j % 2 || ee("zap"); hitR(e.x, e.z, 2.6, D / 6.5, {sk: 1, kb: 2}) }) },
        swords(D, c) { for (let j = 0; j < 3; j++) da(.25 + j * .22, () => { let L = nearL(12), e = L.length ? um(L) : ahead(4), p = {x: e.x, z: e.z}; for (let n = 0; n < 26; n++) Nt.spark(p.x + Ot(-.3, .3), 12 - n * .3, p.z + Ot(-.3, .3), {vy: -24, g: 0, dr: 0, l: .5, s: 1, c}); da(.3, () => { vfxBig(p, 4.2, c); hitR(p.x, p.z, 4.4, D / 2.6, {sk: 1, kb: 6, stun: .6}) }) }) },
        follow(D, c) { ZN.push({ow: CU | 0, k: "x", fol: 1, x: T.x, z: T.z, r: 5.5, l: 5, t: .1, dt: .5, d: D / 9, fx: z => { for (let j = 0; j < 4; j++) { let a = qr.value * 5 + j * 1.57, r = Ot(2, 5); Nt.spark(z.x + Math.cos(a) * r, Ot(.2, 2), z.z + Math.sin(a) * r, {vx: -Math.sin(a) * 5, vz: Math.cos(a) * 5, g: 0, l: .5, s: .55, c}) } }, hit: z => { Nt.blast(z.x, z.z, 5.5, c.map(v => v * .5), .4); hitR(z.x, z.z, z.r, z.d, {sk: 1, kb: .5, noLs: 1, slow: 1}) }}) }
    };
    function sixCast() { if (!(ne.six >= 0) || T.sixT > k.play) return; let S = SETS[ne.six], X = S.sx, c = new yt(S.h); T.sixT = k.play + X.cd; SIXF[X.f](ne.atk * X.d, [.3 + c.r * 2.6, .3 + c.g * 2.6, .3 + c.b * 2.6], "#" + S.h.toString(16).padStart(6, "0")); if (X.h) xm(ne.hp * X.h, !0); ro(T.x, 3.1, T.z, S.n, "#" + S.h.toString(16).padStart(6, "0"), 1.05) }
    var shareHits = n => { let h = new Set; PS.slice(-n).forEach(p => p.hits = h) };
    function vfxBig(p, r, c) { Nt.blast(p.x, p.z, r * 1.2, c, .6); Nt.crack(p.x, p.z, r, 3); Nt.burst(p.x, .4, p.z, 80, {sp: 12, up: 1.3, l: .9, s: .42, c}); Nt.chips(p.x, .2, p.z, 16, 5916224, 9, .26); ee("boom"); Rn(.9); Kf(.09); tu(p.x, p.z, 90) }

    function Lm(i) {
        if (T.st === "dead" || k.mode !== "play" || T.cd[i] > 0) return !1;
        if (i === "pot") { if (!potN() || T.hp >= ne.hp) return !1; let ph = potUse(); T.cm.pot = T.cd.pot = 3, xm(ne.hp * (ne.fx.flask ? 1 : ph)), ee("potion"); if (ne.fx.flask) setBurst({c: [2.4, .5, .5], r: 5.5, d: 4 * ne.fx.flask, s: "boom"}); for (let t = 0; t < 24; t++) Nt.spark(T.x + Ot(-.5, .5), Ot(0, 1), T.z + Ot(-.5, .5), {vy: Ot(1, 4), g: 0, l: .8, s: .18, c: [.4, 2, .6]}); uo(); return !0 }
        if (i === "roll") { if (["roll", "slam", "dash", "leap", "blink", "bound"].includes(T.st)) return !1; T.cm.roll = T.cd.roll = Math.max(.6, (T.cls === "k" ? 2 : 1.6) * (ne.fx.roll ? .5 : 1) * (1 - ne.cdr / 100)), T.st = "roll", T.t = 0, T.inv = .42, T.hs = new Set, mythRoll(), ne.fx.ashes && ((x, z) => da(.3, () => vm(x, z, 3.4, ne.atk * 3 * (ne.fx.ashes || 1))))(T.x, T.z), (ae.x || ae.y) && (T.face = ba()), Xe.k.play("Dodge_Forward", {dur: .42, loop: !1, fade: .04, restart: !0}), ee("roll"), Nt.burst(T.x, .2, T.z, 10, {sp: 3, l: .4, s: .2, c: [.7, .4, .25]}); return !0 }
        let S = SK[T.cls][AD.sl[T.cls][+i[1]]]; if (!S || T.lv < S.lv || T.st !== "idle" && T.st !== "atk") return !1; T.cm[i] = T.cd[i] = advCd(S); SKF[S.id](); skCast(S, i); mythSkill(); sixCast(); if (ne.fx.after) AD.aft = 1; if (ne.fx.ember) for (let j = 0; j < 3; j++) shot({a: T.face + (j - 1) * .9, sp: 12, l: 1.4, d: ne.atk * 1.1 * ne.fx.ember, home: 9, sz: .75, c: [2.6, .7, .1], e: {pr: 1, noLs: 1, kb: 1}}); return !0
    }

    function Vg(i) {
        let t = Xe.k; T.wind -= i; if (T.hid && T.st !== "blink") T.hid = 0, t.obj.visible = !0; T.t += i, T.inv -= i, T.buf -= i; for (let p in T.cd) T.cd[p] = Math.max(0, T.cd[p] - i); (T.cT -= i) < 0 && (T.combo = 0);
        let e = 0, n = Math.min(1, Math.hypot(ae.x, ae.y)), o = n > .12, back = 0;
        if (T.st === "idle") ae.atk || T.buf > 0 ? (T.buf = 0, Dg()) : o ? (e = CLS[T.cls].ms * n * (1 + ne.ms / 100) * walkMul() * (T.wind > 0 ? 1.7 : 1), T.face += jo(T.face, ba()) * Math.min(1, i * 16), t.play(runA(), {ts: (.75 + n * .4) * (T.cls === "k" ? .92 : 1.05)}), (T.step = (T.step || 0) - i) < 0 && (T.step = .28, Nt.burst(T.x, .08, T.z, 2, {sp: 1, l: .4, s: .16, c: [.5, .3, .2]}))) : t.play(idleA(), {fade: .18});
        else if (T.st === "atk") {
            let p = ATK[T.cls][T.combo], f = T.t / T.dur; T.hit ? o && (e = 1.4) : e = T.lunge / (T.dur * p.h), !T.hit && f >= p.h && (T.hit = !0, Ig()), (f >= 1 || T.hit && f > .72 && (ae.atk || T.buf > 0 || o)) && (T.st = "idle")
        } else if (T.st === "cast") { let f = T.t / T.dur; !T.hit && f >= T.h && (T.hit = !0, T.f()); f >= 1 && (T.st = "idle") }
        else if (T.st === "roll") { e = 13 * (1 - T.t / .42 * .55); if (ne.fx.roll) { Nt.trail(T.x, .8, T.z, T.face, 2.4, 2.4, 0xcfd8e8, .16, .1); for (let m of [...Me]) !T.hs.has(m) && qn(m, T) < 1.7 + m.r && (T.hs.add(m), ya(m, ne.atk * 2 * ne.fx.roll, {pr: 1, noLs: 1, kb: 3})) } T.t > .4 && (T.st = "idle") }
        else if (T.st === "dash") { e = 21; Nt.trail(T.x, 1, T.z, T.face, 2.6, 3, 0xff7a2a, .2, .1); for (let m of [...Me]) !T.hs.has(m) && qn(m, T) < 2.1 + m.r && (T.hs.add(m), ya(m, skA("dash") * 3.2, {sk: 1, kb: 7})); T.t > .34 && (T.st = "idle") }
        else if (T.st === "rush") {
            // 직접 몰면 미는 쪽으로, 자동이면 아직 안 벤 적에게 달려간다
            e = 14.5; let au = AD.auto || CU, tg = null, bd = 13; if (au || !o) for (let m of Me) { if (!alive(m) || T.hm.get(m) > k.play) continue; let d = qn(m, T); if (d < bd) bd = d, tg = m } let w = tg ? Math.atan2(tg.x - T.x, tg.z - T.z) : o ? ba() : T.face; T.face += jo(T.face, w) * Math.min(1, i * 11);
            t.play("Running_B", {ts: 2.1}); if ((T.tick = (T.tick || 0) - i) <= 0) T.tick = .09, Nt.trail(T.x, .9, T.z, T.face + Ot(-.3, .3), 2.8, 2.7, 0x9adfff, .2, Ot(-.2, .2)); for (let j = 0; j < 2; j++) Nt.spark(T.x + Ot(-.4, .4), Ot(.2, 1.7), T.z + Ot(-.4, .4), {sp: .5, g: 0, l: .4, s: .5, c: [.7, 1.7, 2.6]});
            for (let m of [...Me]) if (alive(m) && !(T.hm.get(m) > k.play) && qn(m, T) < 2.2 + m.r) T.hm.set(m, k.play + .6), ya(m, skA("rush") * 1.6, {sk: 1, kb: 5}), ee("swing"), Rn(.12); T.t > T.rD && (T.st = "idle")
        } else if (T.st === "blink") {
            let q = T.t / .2 | 0, ph = T.t - q * .2; if (q > T.bk) { let x = T.x, z = T.z; if (T.bk >= 0 || !q) { let D = skA("blink") * 2; Nt.blast(x, z, 1.6, [1.6, .9, 3], .25); da(.1, () => { Nt.blast(x, z, 3.4, [1.7, .8, 3], .4); Nt.burst(x, .8, z, 16, {sp: 7, l: .45, s: .34, c: [1.6, .8, 3]}); Rn(.18); hitR(x, z, 3.2, D, {sk: 1, kb: 3}) }); ee("zap") } T.bk = q; if (q >= T.bn) { T.st = "idle"; T.hid = 0; t.obj.visible = !0 } else { let L = nearL(13), au = AD.auto || CU, m = (au || !o) && L.length ? um(L) : null; T.face = m ? Math.atan2(m.x - T.x, m.z - T.z) : o ? ba() : T.face; T.hid = 1 } }
            if (T.st === "blink") { e = ph < .12 ? 38 : 0; T.inv = Math.max(T.inv, .2); t.obj.visible = ph >= .12; if (ph < .12) for (let j = 0; j < 4; j++) Nt.spark(T.x + Ot(-.3, .3), Ot(.3, 1.8), T.z + Ot(-.3, .3), {sp: .5, g: 0, l: .35, s: .6, c: [1.5, .8, 3]}) }
        }
        else if (T.st === "leap") { e = 13; back = 1; T.y = Math.sin(Math.min(1, T.t / .42) * Math.PI) * 1.3; T.t > .42 && (T.y = 0, T.st = "idle") }
        else if (T.st === "whirl") {
            o && (T.face = ba()); if (e = o ? 4.7 : 0, (T.tick -= i) <= 0) { T.tick = .21, ee("swing"), Nt.trail(T.x, .95, T.z, Math.random() * 6, 6.28, 3.3, _m[T.eq.w ? T.eq.w.q : 0], .3, Ot(-.1, .1)); hitR(T.x, T.z, 3.2, skA("whirl") * .85, {sk: 1, kb: 1.2}) && Rn(.14) }
            for (let f = 0; f < 3; f++) { let u = T.t * 15 + f * 2.1; Nt.spark(T.x + Math.cos(u) * 2.6, Ot(.2, 1.2), T.z + Math.sin(u) * 2.6, {vx: -Math.sin(u) * 6, vz: Math.cos(u) * 6, vy: 1.5, g: 0, l: .4, s: .3}) } T.t > 1.7 && (T.st = "idle")
        } else if (T.st === "slam") {
            let p = T.t / .5; if (p < 1) e = T.leap / .5, T.y = Math.sin(Math.min(1, p) * Math.PI) * 2.6; else if (T.y = 0, !T.hit) { T.hit = !0; let q = ahead(.9); Nt.blast(q.x, q.z, 4.6), Nt.crack(q.x, q.z, 4.4, 3), Nt.burst(q.x, .3, q.z, 70, {sp: 10, up: 1.2, l: .8, s: .34}), Nt.chips(q.x, .2, q.z, 16, 5916224, 8, .24), ee("boom"), Rn(.8), Kf(.09), tu(q.x, q.z, 50); hitR(q.x, q.z, 4.4, skA("slam") * 3.5, {sk: 1, kb: 10, stun: 1.1}) } T.t > .85 && (T.st = "idle")
        }
        if (T.wind > 0) { Nt.spark(T.x + Ot(-.5, .5), Ot(.1, 1.6), T.z + Ot(-.5, .5), {sp: .4, g: 0, l: .4, s: .35, c: [.8, 2.4, 1.5]}); if (T.st === "idle" && (T.wT -= i) <= 0) { let m = Rm(11); if (m) T.wT = .22, shot({ar: 1, a: Math.atan2(m.x - T.x, m.z - T.z), sp: 27, l: .5, d: skA("wind") * .45, r: .5, home: 4, c: [.9, 2.4, 1.5], e: {sk: 1, kb: 1}}), ee("bow") } }
        if (T.cry > 0 && Math.random() < .5) Nt.spark(T.x + Ot(-.5, .5), .2, T.z + Ot(-.5, .5), {vy: Ot(1, 3), g: 0, l: .5, s: .3, c: [2.6, .3, .1]});
        let S = back ? -1 : 1, st = Math.max(1, Math.ceil(e * i / .4)); for (let j = 0; j < st; j++) T.x += Math.sin(T.face) * e * i / st * S, T.z += Math.cos(T.face) * e * i / st * S, Qr(T, T.r + .25), Qr(T, T.r + .25);
        for (let p of Me) if (p.st !== "dead" && !["roll", "slam", "dash", "leap", "rush", "blink"].includes(T.st)) { let f = qn(p, T), u = p.r + T.r * .8; f < u && f > .01 && (T.x += (T.x - p.x) / f * (u - f) * .6, T.z += (T.z - p.z) / f * (u - f) * .6) }
        t.obj.position.set(T.x, T.y || 0, T.z), t.obj.rotation.y = T.face, CU || Rc.position.set(T.x + .6, 2.6 + hgt(T.x, T.z), T.z + .6)
    }

