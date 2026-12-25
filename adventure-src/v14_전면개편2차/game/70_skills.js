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
            {id: "wave", n: "지옥불 파동", lv: 20, cd: 10, d: "부채꼴로 퍼지는 불길. 닿는 적마다 공격력 480% 피해", ai: (n, c, b) => n < 7},
            {id: "sword", n: "천벌의 검", lv: 35, cd: 22, d: "하늘에서 거대한 검이 떨어져 공격력 1300% 피해", ai: (n, c, b) => n < 8 && (b || c >= 4)}
        ],
        m: [
            {id: "ball", n: "불덩이", lv: 1, cd: 4, d: "크게 터지는 불덩이. 공격력 330% 피해", ai: (n, c, b) => n < 10},
            {id: "nova", n: "서리 고리", lv: 1, cd: 8, d: "둘레를 얼려 공격력 260% 피해, 3초 동안 느려짐", ai: (n, c, b) => n < 4.5},
            {id: "chain", n: "연쇄 번개", lv: 6, cd: 6, d: "번개가 적 여섯을 옮겨 다니며 공격력 280% 피해", ai: (n, c, b) => n < 7},
            {id: "wall", n: "화염 장벽", lv: 12, cd: 11, d: "5초 동안 타오르는 불바다. 0.4초마다 공격력 80% 피해", ai: (n, c, b) => n < 9},
            {id: "meteor", n: "유성우", lv: 20, cd: 14, d: "유성 열 개가 쏟아집니다. 하나마다 공격력 270% 피해", ai: (n, c, b) => n < 9},
            {id: "hole", n: "심연의 구멍", lv: 35, cd: 24, d: "적을 빨아들인 뒤 터집니다. 공격력 1200% 피해", ai: (n, c, b) => n < 9 && (b || c >= 3)}
        ],
        r: [
            {id: "fan", n: "부채 사격", lv: 1, cd: 5, d: "꿰뚫는 화살 일곱 발. 한 발에 공격력 120% 피해", ai: (n, c, b) => n < 7},
            {id: "bomb", n: "폭발 화살", lv: 1, cd: 7, d: "박히면 터지는 화살. 공격력 360% 피해", ai: (n, c, b) => n < 10},
            {id: "leap", n: "그림자 도약", lv: 6, cd: 7, d: "뒤로 뛰며 화살 다섯 발. 뛰는 동안 맞지 않습니다", ai: (n, c, b) => n < 2.6},
            {id: "rain", n: "화살비", lv: 12, cd: 11, d: "3초 동안 화살이 쏟아집니다. 0.3초마다 공격력 75% 피해", ai: (n, c, b) => n < 10},
            {id: "rapid", n: "속사", lv: 20, cd: 14, d: "5초 동안 공격 속도가 두 배", ai: (n, c, b) => n < 9 && (b || c >= 2)},
            {id: "beam", n: "관통의 섬광", lv: 35, cd: 20, d: "일직선으로 꿰뚫는 빛. 공격력 1100% 피해", ai: (n, c, b) => n < 10 && (b || c >= 3)}
        ]
    };
    // 스킬 그림 자리: [장, 칸]
    var SKI = {k: [[5, 0], [5, 1], [5, 2], [5, 3], [5, 4], [5, 5]], m: [[5, 6], [5, 7], [5, 8], [5, 9], [5, 10], [5, 11]], r: [[5, 12], [5, 13], [5, 14], [5, 15], [0, 12], [0, 13]]};
    var skI = i => icAt(...SKI[T.cls][i]), advCd = s => Math.max(.5, s.cd * (1 - ne.cdr / 100) * (ne.cm[s.id] || 1)), skA = id => ne.atk * (ne.sm[id] || 1);      // 세트가 키워 주는 스킬 피해
    function skBtns() { for (let i = 0; i < 3; i++) { let s = AD.sl[T.cls][i], b = Dt("b_s" + i), S = SK[T.cls][s]; b.classList.toggle("empty", !S); b.setAttribute("aria-label", S ? S.n : "빈 스킬 칸"); b.firstElementChild.innerHTML = S ? skI(s) : "" } }

    var ba = () => { let i = (ae.x + ae.y) * In, t = (-ae.x + ae.y) * In; return Math.atan2(i, t) };
    function Rm(i = 5.5) {
        let t = null, e = i; for (let n of Me) { if (!alive(n)) continue; let o = qn(n, T) - n.r, r = (HR.length ? -ptBias(n) * .6 : 0) + o + Math.abs(jo(T.face, Math.atan2(n.x - T.x, n.z - T.z))) * .7; o < i && r < e + 2 && (!t || r < t.s) && (t = {e: n, s: r}) } return t && t.e
    }
    var aim = R => { let t = Rm(R); if (t) T.face = Math.atan2(t.x - T.x, t.z - T.z); else if (ae.x || ae.y) T.face = ba(); return t };
    var hitR = (x, z, R, d, e) => { let n = 0; for (let o of [...Me]) Math.hypot(o.x - x, o.z - z) < R + o.r && ya(o, d, e) && n++; Xf(x, z, R); return n };
    function Dg() {
        if (T.st !== "idle") { T.buf = .25; return } let i = ATK[T.cls][T.combo], t = aim(ASR[T.cls]);
        T.st = "atk", T.t = 0, T.hit = !1, T.dur = i.d / (1 + ne.as / 100) / (T.rapid > 0 ? 2 : 1), T.lunge = T.cls !== "k" ? 0 : t ? po(qn(t, T) - t.r - 1.5, 0, 2.6) : .5, T.tg = t;
        Xe.k.play(i.a, {dur: T.dur * 1.12, loop: !1, fade: .06, restart: !0}), T.cls === "k" && ee("swing")
    }
    function Xf(i, t, e) { for (let n of jf) n.on && Math.hypot(n.x - i, n.z - t) < e + .5 && !n.fuse && (n.fuse = .12) }
    // 내가 쏘는 것
    function shot(o) { let L = o.ar ? AR : OB, m = L.find(x => !x.visible); if (!m) return; m.visible = !0; m.scale.setScalar(o.sz || 1); m.material = o.ar ? m.userData.m0 : m.userData.m0; let a = o.a, s = o.sp; PS.push({...o, ow: CU | 0, m, x: o.x ?? T.x + Math.sin(a) * .8, z: o.z ?? T.z + Math.cos(a) * .8, vx: Math.sin(a) * s, vz: Math.cos(a) * s, l: o.l || 1, hits: new Set}); m.rotation.set(0, a, 0) }
    function shots(i) {
        for (let n = PS.length - 1; n >= 0; n--) {
            let p = PS[n]; hSw(p.ow); if (p.home) { let b = null, bd = 9; for (let e of Me) if (alive(e) && !p.hits.has(e)) { let d = Math.hypot(e.x - p.x, e.z - p.z); if (d < bd) bd = d, b = e } if (b) { let a = Math.atan2(p.vx, p.vz), d = jo(a, Math.atan2(b.x - p.x, b.z - p.z)); a += po(d, -i * p.home, i * p.home); let s = Math.hypot(p.vx, p.vz); p.vx = Math.sin(a) * s; p.vz = Math.cos(a) * s; p.m.rotation.y = a } }
            p.x += p.vx * i; p.z += p.vz * i; p.l -= i; p.m.position.set(p.x, 1.1, p.z); if (p.c) for (let j = 0; j < (p.ar ? 1 : 2); j++) Nt.spark(p.x, 1.1, p.z, {sp: .8, g: 0, l: .3, s: p.ar ? .22 : .42 * (p.sz || 1), c: p.c});
            let end = p.l <= 0; for (let e of [...Me]) if (!end && alive(e) && !p.hits.has(e) && Math.hypot(e.x - p.x, e.z - p.z) < (p.r || .5) + e.r) { p.hits.add(e); if (!p.boom) { ya(e, p.d, p.e || {ba: 1, kb: p.kb ?? 3}); p.bm && vm(p.x, p.z, 4, ne.atk * 3); p.spl && hitR(p.x, p.z, p.spl, p.d * .5, {pr: 1, noLs: 1, kb: 1, ba: 1}) } if (!p.pierce) end = !0 }
            Xf(p.x, p.z, .2); if (end) { if (p.boom) { Nt.blast(p.x, p.z, p.boom, p.c); Nt.crack(p.x, p.z, p.boom * .9); Nt.burst(p.x, .6, p.z, 46, {sp: 9, up: 1.1, l: .6, s: .36, c: p.c}); ee("boom"); Rn(.4); tu(p.x, p.z); hitR(p.x, p.z, p.boom, p.d, {sk: 1, kb: 7}) } else Nt.burst(p.x, 1.1, p.z, 6, {sp: 4, l: .3, s: .2, c: p.c}); p.m.visible = !1; PS.splice(n, 1) }
        }
        for (let n = ZN.length - 1; n >= 0; n--) {
            let z = ZN[n]; hSw(z.ow); z.l -= i;
            if (z.k === "fire") for (let j = 0; j < 5; j++) { let a = Math.random() * 6.28, r = Math.sqrt(Math.random()) * z.r; Nt.spark(z.x + Math.cos(a) * r, .1, z.z + Math.sin(a) * r, {vy: Ot(2, 5), g: 0, l: .55, s: .7, c: [2.5, .6, .08]}) }
            if (z.k === "rain") for (let j = 0; j < 3; j++) { let a = Math.random() * 6.28, r = Math.sqrt(Math.random()) * z.r; Nt.spark(z.x + Math.cos(a) * r, 7, z.z + Math.sin(a) * r, {vy: -26, g: 0, l: .28, s: .5, dr: 0, c: [1.6, 2, .7]}) }
            if (z.k === "hole") { for (let j = 0; j < 6; j++) { let a = qr.value * 7 + j * 1.05, r = z.r * (.35 + .65 * ((qr.value * 1.3 + j / 6) % 1)); Nt.spark(z.x + Math.cos(a) * r, Ot(.2, 1.6), z.z + Math.sin(a) * r, {vx: -Math.cos(a) * 5, vz: -Math.sin(a) * 5, g: 0, l: .35, s: .5, c: [1.5, .35, 2.6]}) } for (let e of Me) if (alive(e) && e.kind !== "boss") { let d = Math.hypot(e.x - z.x, e.z - z.z); if (d < z.r + 1 && d > .5) { let s = Math.min(d, 6 * i / (e.k.big ? 3 : 1)); e.x -= (e.x - z.x) / d * s; e.z -= (e.z - z.z) / d * s } } }
            if ((z.t -= i) <= 0) { z.t = z.dt; hitR(z.x, z.z, z.r, z.d, {sk: 1, kb: 0, noLs: 1, pr: 1}); z.k === "rain" && ee("swing") } if (z.l <= 0) { ZN.splice(n, 1); z.end && z.end() }
        } hSw(0)
    }
    function Ig() {
        let i = ATK[T.cls][T.combo], t = T.eq.w ? T.eq.w.q : 0, last = T.combo === 2, tg = T.tg && alive(T.tg) ? T.tg : null; if (tg) T.face = Math.atan2(tg.x - T.x, tg.z - T.z);
        if (T.cls === "k") {
            Nt.trail(T.x, 1.05, T.z, T.face, i.sp, i.R * 1.05, _m[t], .27, i.tilt, T.combo === 1); let e = 0;
            for (let n of [...Me]) { let o = qn(n, T); o < i.R + n.r && (i.sp > 6 || Math.abs(jo(T.face, Math.atan2(n.x - T.x, n.z - T.z))) < i.sp / 2 + .25 || o < n.r + .7) && ya(n, ne.atk * i.m, {ba: 1, kb: last ? 9 : 4}) && (e++, ne.fx.dbl && da(.1, () => ya(n, ne.atk * i.m * .45, {ba: 1, kb: 1}))) }
            Xf(T.x + Math.sin(T.face) * 1.5, T.z + Math.cos(T.face) * 1.5, 2), e && (Kf(last ? .085 : .045), Rn(last ? .32 : .16)), last && ne.fx.boom && vm(T.x + Math.sin(T.face) * 2, T.z + Math.cos(T.face) * 2, 4.4, ne.atk * 3)
        } else {
            let mg = T.cls === "m", go = (w = 1) => { if (mg) shot({a: T.face, sp: 15, l: .95, d: ne.atk * i.m * w, home: 7, spl: 1.7, r: .55, c: [2.5, .7, .12], bm: last && ne.fx.boom, sz: last ? 1.3 : .95}); else for (let q of last ? [-.14, 0, .14] : [0]) shot({ar: 1, a: T.face + q, sp: 27, l: .5, d: ne.atk * i.m * w * (last ? .8 : 1), r: .45, pierce: last, c: [2, 1.6, .7], bm: last && !q && ne.fx.boom, kb: 2}) };
            go(), ne.fx.dbl && da(.09, () => go(.45)); for (let j = 0; j < (ne.arw || 0); j++) shot({ar: 1, a: T.face + (j ? -.09 : .09), sp: 27, l: .5, d: ne.atk * i.m * .32, r: .45, c: [1.4, 2.4, .8], kb: 1}); ee(mg ? "fire" : "bow")
        }
        mythAtk(tg); if (AD.aft) { AD.aft = 0; let q = tg ? {x: tg.x, z: tg.z} : ahead(2.4); vm(q.x, q.z, 3.6, ne.atk * 3.5) }
        T.combo = (T.combo + 1) % 3, T.cT = .8
    }
    function vm(i, t, e, n) { Nt.blast(i, t, e), Nt.crack(i, t, e * .9), Nt.burst(i, .5, t, 40, {sp: 9, up: 1.1, l: .7, s: .34}), Nt.chips(i, .3, t, 8, 5916224, 8, .2), ee("boom"), Rn(.5), tu(i, t); hitR(i, t, e, n, {kb: 9, stun: .4, noLs: 1, pr: 1}) }

    var act = (a, dur, h, f, o = {}) => { T.st = "cast"; T.t = 0; T.hit = !1; T.dur = dur; T.h = h; T.f = f; T.mv = o.mv || 0; Xe.k.play(a, {dur: dur * 1.1, loop: !1, fade: .06, restart: !0}) };
    var ahead = d => ({x: T.x + Math.sin(T.face) * d, z: T.z + Math.cos(T.face) * d});
    var SKF = {
        whirl() { T.st = "whirl", T.t = 0, T.tick = 0, Xe.k.play("2H_Melee_Attack_Spinning", {ts: 1.7, fade: .08, restart: !0}) },
        slam() { let t = aim(9); T.st = "slam", T.t = 0, T.hit = !1, T.leap = t ? po(qn(t, T) - t.r - .8, 0, 6.5) : 4, T.inv = .7, Xe.k.play("2H_Melee_Attack_Chop", {dur: .95, loop: !1, fade: .08, restart: !0}), ee("roll") },
        dash() { aim(8); T.st = "dash"; T.t = 0; T.inv = .4; T.hs = new Set; Xe.k.play("2H_Melee_Attack_Slice", {dur: .42, loop: !1, fade: .04, restart: !0}); ee("roll") },
        cry() { act("Cheer", .7, .35, () => { T.cry = 8; Nt.blast(T.x, T.z, 6, [2.6, .5, .1], .7); ee("roar"); Rn(.5); hitR(T.x, T.z, 6, skA("cry") * .5, {sk: 1, kb: 6, stun: .8}) }) },
        wave() { aim(9); act("2H_Melee_Attack_Slice", .55, .4, () => { for (let q of [-.5, -.25, 0, .25, .5]) shot({a: T.face + q, sp: 14, l: .75, d: skA("wave") * 4.8, r: 1, pierce: 1, sz: 1.6, c: [2.6, .5, .06], e: {sk: 1, kb: 5}, grp: 1}); shareHits(5); ee("fire"); ee("boom"); Rn(.4) }) },
        sword() { let t = aim(10), p = t ? {x: t.x, z: t.z} : ahead(4); act("Cheer", .6, .3, () => { Nt.safe(p.x, p.z, 5, .55); for (let j = 0; j < 40; j++) Nt.spark(p.x + Ot(-.35, .35), 14 - j * .22, p.z + Ot(-.35, .35), {vy: -22, g: 0, dr: 0, l: .6, s: 1.1, c: [2.6, 1.7, .5]}); da(.5, () => { vfxBig(p, 5.2, [2.8, 1.7, .4]); hitR(p.x, p.z, 5.2, skA("sword") * 13, {sk: 1, kb: 10, stun: 1.2}) }) }) },
        ball() { aim(11); act("Spellcast_Shoot", .5, .4, () => { shot({a: T.face, sp: 17, l: .75, d: skA("ball") * 3.3, boom: 3.2, r: .7, home: 5, sz: 1.9, c: [2.6, .7, .1]}); ee("fire") }) },
        nova() { act("Spellcast_Raise", .5, .35, () => { Nt.blast(T.x, T.z, 6, [.4, 1.5, 2.8], .6); Nt.crack(T.x, T.z, 5); for (let j = 0; j < 70; j++) { let a = j / 70 * 6.28; Nt.spark(T.x + Math.cos(a), .4, T.z + Math.sin(a), {vx: Math.cos(a) * 11, vz: Math.sin(a) * 11, vy: Ot(0, 3), l: .7, s: .45, c: [.5, 1.6, 2.8]}) } ee("ice"); Rn(.35); hitR(T.x, T.z, 5.8, skA("nova") * 2.6, {sk: 1, kb: 5, slow: 3}) }) },
        chain() { aim(9); act("Spellcast_Shoot", .45, .35, () => { advBolt(T.x, T.z, 6, skA("chain") * 2.8, "#8ad8ff", {sk: 1}, 9); ee("zap"); Rn(.25) }) },
        wall() { let t = aim(10), p = t ? {x: t.x, z: t.z} : ahead(4); act("Spellcast_Raise", .5, .4, () => { ZN.push({ow: CU | 0, k: "fire", ...p, r: 3.4, l: 5, t: 0, dt: .4, d: skA("wall") * .8}); Nt.blast(p.x, p.z, 3.6); ee("fire") }) },
        meteor() { let t = aim(10), p = t ? {x: t.x, z: t.z} : ahead(4); act("Spellcast_Long", .7, .4, () => { for (let j = 0; j < 10; j++) da(j * .16, () => { let e = Math.random() < .6 && Rm(10), q = e || {x: p.x + Ot(-4, 4), z: p.z + Ot(-4, 4)}; advMeteor(q.x, q.z, skA("meteor") * 2.7, 2.6, 1) }); ee("roar") }) },
        hole() { let t = aim(10), p = t ? {x: t.x, z: t.z} : ahead(4); act("Spellcast_Long", .7, .4, () => { ee("roar"); ZN.push({ow: CU | 0, k: "hole", ...p, r: 5.5, l: 2.4, t: .3, dt: .3, d: skA("hole") * .4, end: () => { vfxBig(p, 5.5, [1.8, .5, 2.8]); hitR(p.x, p.z, 5.5, skA("hole") * 9, {sk: 1, kb: 11, stun: .8}) }}) }) },
        fan() { aim(9); act("2H_Ranged_Shoot", .42, .3, () => { for (let j = -3; j <= 3; j++) shot({ar: 1, a: T.face + j * .14, sp: 25, l: .5, d: skA("fan") * 1.2, pierce: 1, r: .5, c: [2.2, 1.5, .4], e: {sk: 1, kb: 4}}); ee("bow") }) },
        bomb() { aim(12); act("2H_Ranged_Shoot", .45, .3, () => { shot({ar: 1, a: T.face, sp: 24, l: .55, d: skA("bomb") * 3.6, boom: 3.3, r: .6, sz: 1.5, c: [2.6, .8, .1]}); ee("bow") }) },
        leap() { let t = aim(9); T.st = "leap"; T.t = 0; T.inv = .5; Xe.k.play("Dodge_Backward", {dur: .45, loop: !1, fade: .04, restart: !0}); for (let j = -2; j <= 2; j++) shot({ar: 1, a: T.face + j * .18, sp: 25, l: .45, d: skA("leap") * 1.3, r: .5, c: [1.4, .7, 2.4], e: {sk: 1, kb: 6}}); ee("roll"); ee("bow") },
        rain() { let t = aim(12), p = t ? {x: t.x, z: t.z} : ahead(5); act("2H_Ranged_Shoot", .5, .35, () => { ZN.push({ow: CU | 0, k: "rain", ...p, r: 4.2, l: 3, t: .2, dt: .3, d: skA("rain") * .75}); Nt.safe(p.x, p.z, 4.2, 3); ee("bow") }) },
        rapid() { T.rapid = 5; Nt.blast(T.x, T.z, 3, [1.2, 2.4, .5]); ee("level"); ro(T.x, 2.8, T.z, "속사", "#c8ff7a", 1.3) },
        beam() { aim(12); act("2H_Ranged_Aiming", .6, .55, () => { let s = Math.sin(T.face), c = Math.cos(T.face); for (let d = 1; d < 20; d += .22) Nt.spark(T.x + s * d, 1.1, T.z + c * d, {sp: .6, g: 0, l: .55, s: 1.1, c: [2.8, 2.2, .8]}); ee("zap"); ee("boom"); Rn(.8); tu(T.x + s * 5, T.z + c * 5, 90); for (let e of [...Me]) { let x = e.x - T.x, z = e.z - T.z, y = x * s + z * c; y > 0 && y < 20 && Math.abs(x * c - z * s) < 1.4 + e.r && ya(e, skA("beam") * 11, {sk: 1, kb: 9, stun: .6}) } }) }
    };
    var shareHits = n => { let h = new Set; PS.slice(-n).forEach(p => p.hits = h) };
    function vfxBig(p, r, c) { Nt.blast(p.x, p.z, r * 1.2, c, .6); Nt.crack(p.x, p.z, r, 3); Nt.burst(p.x, .4, p.z, 80, {sp: 12, up: 1.3, l: .9, s: .42, c}); Nt.chips(p.x, .2, p.z, 16, 5916224, 9, .26); ee("boom"); Rn(.9); Kf(.09); tu(p.x, p.z, 90) }

    function Lm(i) {
        if (T.st === "dead" || k.mode !== "play" || T.cd[i] > 0) return !1;
        if (i === "pot") { if (!T.pot || T.hp >= ne.hp) return !1; T.pot--, T.cm.pot = T.cd.pot = 3, xm(ne.hp * (ne.fx.flask ? 1 : .45)), ee("potion"); if (ne.fx.flask) setBurst({c: [2.4, .5, .5], r: 5.5, d: 4, s: "boom"}); for (let t = 0; t < 24; t++) Nt.spark(T.x + Ot(-.5, .5), Ot(0, 1), T.z + Ot(-.5, .5), {vy: Ot(1, 4), g: 0, l: .8, s: .18, c: [.4, 2, .6]}); uo(); return !0 }
        if (i === "roll") { if (["roll", "slam", "dash", "leap", "bound"].includes(T.st)) return !1; T.cm.roll = T.cd.roll = Math.max(.6, (T.cls === "k" ? 2 : 1.6) * (ne.fx.roll ? .5 : 1) * (1 - ne.cdr / 100)), T.st = "roll", T.t = 0, T.inv = .42, T.hs = new Set, mythRoll(), ne.fx.ashes && ((x, z) => da(.3, () => vm(x, z, 3.4, ne.atk * 3)))(T.x, T.z), (ae.x || ae.y) && (T.face = ba()), Xe.k.play("Dodge_Forward", {dur: .42, loop: !1, fade: .04, restart: !0}), ee("roll"), Nt.burst(T.x, .2, T.z, 10, {sp: 3, l: .4, s: .2, c: [.7, .4, .25]}); return !0 }
        let S = SK[T.cls][AD.sl[T.cls][+i[1]]]; if (!S || T.lv < S.lv || T.st !== "idle" && T.st !== "atk") return !1; T.cm[i] = T.cd[i] = advCd(S); SKF[S.id](); skCast(S, i); mythSkill(); if (ne.fx.after) AD.aft = 1; if (ne.fx.ember) for (let j = 0; j < 3; j++) shot({a: T.face + (j - 1) * .9, sp: 12, l: 1.4, d: ne.atk * 1.1, home: 9, sz: .75, c: [2.6, .7, .1], e: {pr: 1, noLs: 1, kb: 1}}); return !0
    }

    function Vg(i) {
        let t = Xe.k; T.t += i, T.inv -= i, T.buf -= i; for (let p in T.cd) T.cd[p] = Math.max(0, T.cd[p] - i); (T.cT -= i) < 0 && (T.combo = 0);
        let e = 0, n = Math.min(1, Math.hypot(ae.x, ae.y)), o = n > .12, back = 0;
        if (T.st === "idle") ae.atk || T.buf > 0 ? (T.buf = 0, Dg()) : o ? (e = CLS[T.cls].ms * n * (1 + ne.ms / 100) * walkMul(), T.face += jo(T.face, ba()) * Math.min(1, i * 16), t.play(runA(), {ts: (.75 + n * .4) * (T.cls === "k" ? .92 : 1.05)}), (T.step = (T.step || 0) - i) < 0 && (T.step = .28, Nt.burst(T.x, .08, T.z, 2, {sp: 1, l: .4, s: .16, c: [.5, .3, .2]}))) : t.play(idleA(), {fade: .18});
        else if (T.st === "atk") {
            let p = ATK[T.cls][T.combo], f = T.t / T.dur; T.hit ? o && (e = 1.4) : e = T.lunge / (T.dur * p.h), !T.hit && f >= p.h && (T.hit = !0, Ig()), (f >= 1 || T.hit && f > .72 && (ae.atk || T.buf > 0 || o)) && (T.st = "idle")
        } else if (T.st === "cast") { let f = T.t / T.dur; !T.hit && f >= T.h && (T.hit = !0, T.f()); f >= 1 && (T.st = "idle") }
        else if (T.st === "roll") { e = 13 * (1 - T.t / .42 * .55); if (ne.fx.roll) { Nt.trail(T.x, .8, T.z, T.face, 2.4, 2.4, 0xcfd8e8, .16, .1); for (let m of [...Me]) !T.hs.has(m) && qn(m, T) < 1.7 + m.r && (T.hs.add(m), ya(m, ne.atk * 2, {pr: 1, noLs: 1, kb: 3})) } T.t > .4 && (T.st = "idle") }
        else if (T.st === "dash") { e = 21; Nt.trail(T.x, 1, T.z, T.face, 2.6, 3, 0xff7a2a, .2, .1); for (let m of [...Me]) !T.hs.has(m) && qn(m, T) < 2.1 + m.r && (T.hs.add(m), ya(m, skA("dash") * 3.2, {sk: 1, kb: 7})); T.t > .34 && (T.st = "idle") }
        else if (T.st === "leap") { e = 13; back = 1; T.y = Math.sin(Math.min(1, T.t / .42) * Math.PI) * 1.3; T.t > .42 && (T.y = 0, T.st = "idle") }
        else if (T.st === "whirl") {
            o && (T.face = ba()); if (e = o ? 4.7 : 0, (T.tick -= i) <= 0) { T.tick = .21, ee("swing"), Nt.trail(T.x, .95, T.z, Math.random() * 6, 6.28, 3.3, _m[T.eq.w ? T.eq.w.q : 0], .3, Ot(-.1, .1)); hitR(T.x, T.z, 3.2, skA("whirl") * .85, {sk: 1, kb: 1.2}) && Rn(.14) }
            for (let f = 0; f < 3; f++) { let u = T.t * 15 + f * 2.1; Nt.spark(T.x + Math.cos(u) * 2.6, Ot(.2, 1.2), T.z + Math.sin(u) * 2.6, {vx: -Math.sin(u) * 6, vz: Math.cos(u) * 6, vy: 1.5, g: 0, l: .4, s: .3}) } T.t > 1.7 && (T.st = "idle")
        } else if (T.st === "slam") {
            let p = T.t / .5; if (p < 1) e = T.leap / .5, T.y = Math.sin(Math.min(1, p) * Math.PI) * 2.6; else if (T.y = 0, !T.hit) { T.hit = !0; let q = ahead(.9); Nt.blast(q.x, q.z, 4.6), Nt.crack(q.x, q.z, 4.4, 3), Nt.burst(q.x, .3, q.z, 70, {sp: 10, up: 1.2, l: .8, s: .34}), Nt.chips(q.x, .2, q.z, 16, 5916224, 8, .24), ee("boom"), Rn(.8), Kf(.09), tu(q.x, q.z, 50); hitR(q.x, q.z, 4.4, skA("slam") * 3.5, {sk: 1, kb: 10, stun: 1.1}) } T.t > .85 && (T.st = "idle")
        }
        if (T.cry > 0 && Math.random() < .5) Nt.spark(T.x + Ot(-.5, .5), .2, T.z + Ot(-.5, .5), {vy: Ot(1, 3), g: 0, l: .5, s: .3, c: [2.6, .3, .1]});
        let S = back ? -1 : 1, st = Math.max(1, Math.ceil(e * i / .4)); for (let j = 0; j < st; j++) T.x += Math.sin(T.face) * e * i / st * S, T.z += Math.cos(T.face) * e * i / st * S, Qr(T, T.r + .25), Qr(T, T.r + .25);
        for (let p of Me) if (p.st !== "dead" && !["roll", "slam", "dash", "leap"].includes(T.st)) { let f = qn(p, T), u = p.r + T.r * .8; f < u && f > .01 && (T.x += (T.x - p.x) / f * (u - f) * .6, T.z += (T.z - p.z) / f * (u - f) * .6) }
        t.obj.position.set(T.x, T.y || 0, T.z), t.obj.rotation.y = T.face, CU || Rc.position.set(T.x + .6, 2.6 + hgt(T.x, T.z), T.z + .6)
    }

