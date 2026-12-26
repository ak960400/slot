    /* ===== 모델 목록: 겉모습은 여기서만 바꾼다 (능력치·공격·드랍·저장과 상관없음) =====
       기준: 주인공 키 1.8m = 게임 안 길이 2.35. 부딪힘과 맞음 판정은 모델이 아니라 TG 표의 r(원기둥 반지름)로 한다.
       file  m/ 폴더의 GLB 이름 (빈칸이면 코드로 만든 모습)
       tall  키(m). 적으면 파일 크기와 상관없이 이 키로 맞춘다.  scale 은 tall 대신 직접 배율을 줄 때
       turn  바라보는 방향 보정(도). 앞이 +Z 이면 0, 뒤를 보면 180      y  바닥 높이 보정
       rig   뼈 이름: "own"(우리 뼈대) | "mixamo" | {우리이름: "파일 속 이름", ...}
       clips 파일에 든 동작을 쓸 때: {idle, walk, run, attack, attack2, heavy, cast, hit, die, spawn, taunt: "파일 속 동작 이름"}. 없는 동작은 우리 동작을 옮겨 입힌다
       fb    파일이 없거나 못 읽으면 대신 나올 모델 */
    var UNIT = 2.35 / 1.8, MODELS = {
        hero_k: {file: "hk", scale: 1.14, rig: "own"}, hero_m: {file: "hm", scale: 1.14, rig: "own"}, hero_r: {file: "hr", scale: 1.14, rig: "own"},
        // 서리의 성채
        c_dead: {file: "c_dead", tall: 1.72, rig: "own", fb: "old_miner"}, c_husk: {file: "c_husk", tall: 1.95, rig: "own", fb: "old_miner"}, c_priest: {file: "c_priest", tall: 2.05, rig: "own", fb: "old_shaman"},
        c_knight: {file: "c_knight", tall: 1.95, rig: "own", fb: "old_miner"}, c_brute: {file: "c_brute", tall: 1.95, rig: "own", fb: "old_golem"}, c_boss: {file: "c_boss", tall: 1.95, rig: "own", fb: "old_boss"}, c_hound: {file: "c_hound", scale: .92, rig: "beast", fb: "old_miner"},
        // 화염의 심연
        f_dead: {file: "f_dead", tall: 1.72, rig: "own", fb: "old_miner"}, f_husk: {file: "f_husk", tall: 1.95, rig: "own", fb: "old_miner"}, f_priest: {file: "f_priest", tall: 2.05, rig: "own", fb: "old_shaman"},
        f_knight: {file: "f_knight", tall: 1.95, rig: "own", fb: "old_miner"}, f_brute: {file: "f_brute", tall: 1.95, rig: "own", fb: "old_golem"}, f_fiend: {file: "f_fiend", tall: 1.85, rig: "own", fb: "old_miner"}, f_boss: {file: "f_boss", tall: 1.95, rig: "own", fb: "old_boss"},
        // 폭풍의 첨탑
        l_dead: {file: "l_dead", tall: 1.72, rig: "own", fb: "old_miner"}, l_husk: {file: "l_husk", tall: 1.95, rig: "own", fb: "old_miner"}, l_priest: {file: "l_priest", tall: 2.05, rig: "own", fb: "old_shaman"},
        l_knight: {file: "l_knight", tall: 1.95, rig: "own", fb: "old_miner"}, l_brute: {file: "l_brute", tall: 1.95, rig: "own", fb: "old_golem"}, l_fiend: {file: "l_fiend", tall: 1.85, rig: "own", fb: "old_miner"}, l_boss: {file: "l_boss", tall: 1.95, rig: "own", fb: "old_boss"},
        // 역병의 늪
        p_dead: {file: "p_dead", tall: 1.72, rig: "own", fb: "old_miner"}, p_husk: {file: "p_husk", tall: 1.95, rig: "own", fb: "old_miner"}, p_priest: {file: "p_priest", tall: 2.05, rig: "own", fb: "old_shaman"},
        p_knight: {file: "p_knight", tall: 1.95, rig: "own", fb: "old_miner"}, p_brute: {file: "p_brute", tall: 1.95, rig: "own", fb: "old_golem"}, p_boss: {file: "p_boss", tall: 1.95, rig: "own", fb: "old_boss"},
        p_spider: {file: "p_spider", scale: 1, rig: "beast", fb: "old_miner"}, p_crawler: {file: "p_crawler", scale: .72, rig: "beast", fb: "old_miner"},
        x_gob: {file: "x_gob", tall: 1.6, rig: "own", fb: "old_miner"},
        // 배경 조각 묶음: 조각 이름 tall_* big_* low_* crys boss_*
        env_c: {file: "env_c"}, env_f: {file: "env_f"}, env_l: {file: "env_l"}, env_p: {file: "env_p"}
    };
    /* ===== 새 입체 주인공 넣는 자리 =====
       assets/m/hero2_k.glb(전사) hero2_m.glb(마법사) hero2_r.glb(궁수) 를 넣고 다시 묶으면 그 직업만 새 모습이 된다 (build.py 가 있는 것을 찾아 적는다).
       뼈 이름이 우리 것(hips, chest, upperarml ...)이면 그대로, mixamo 이름이면 동작을 옮겨 입힌다. 키는 저절로 1.8m 로 맞춘다.
       무기 조각(이름이 w_ 로 시작)이 없으면 지금 쓰는 무기를 오른손(handslotr 또는 handr)에 쥐여 준다. 못 읽으면 옛 모습이 나온다.
       모습이 어긋나면 여기서만 고친다: turn 도는 각도, tall 키(m), y 바닥, w 무기 {scale, rot:[도], pos} */
    var HERO2 = "__HERO2__", HERO2X = {k: {tall: 1.86, turn: 0, y: 0, w: {}}, m: {tall: 1.74, turn: 0, y: 0, w: {}}, r: {tall: 1.8, turn: 0, y: 0, w: {}}};
    // 무기·투구·갑옷을 따로 만든 파일로 바꿀 때: "직업_부위" 또는 "직업_부위_등급": {file, at: 붙이는 자리, scale, rot:[x,y,z] 도, pos:[x,y,z]}. 비워 두면 몸 파일에 든 장비 조각을 쓴다
    // 직업 k 전사 m 마법사 r 궁수 / 부위 w 무기 h 투구 s 어깨 a 갑옷 g 장갑 p 바지 f 장화 / 등급 0 일반 1 매직 2 유니크 3 에픽 4 세트
    // 예) k_w: {file: "sword1", at: "hand", scale: 1, rot: [0, 0, 0], pos: [0, 0, 0]}   손: 칼날이 위(+Y). 나머지: 앞이 +Z, 똑바로 선 모양
    var GEAR = {};
    // 붙이는 자리: [뼈, 좌우, 위아래, 앞뒤 위치]
    var ATTACH = {hand: ["handslotr", 0, 0, 0], handL: ["handslotl", 0, 0, 0], head: ["head", 0, .1, 0], back: ["chest", 0, .15, -.2], chest: ["chest", 0, .1, .1]};
    // 동작 이름을 하나로: 게임이 부르는 이름 -> 통일한 이름
    var ACT = {Idle: "idle", "2H_Melee_Idle": "idle", Idle_Combat: "idle", Unarmed_Idle: "idle", Walking_A: "walk", Walking_D_Skeletons: "walk", Running_A: "run", Running_B: "run", Running_C: "run", "1H_Melee_Attack_Chop": "attack", "1H_Melee_Attack_Slice_Diagonal": "attack2",
        "2H_Melee_Attack_Chop": "heavy", Spellcast_Shoot: "cast", Spellcast_Raise: "cast", Hit_A: "hit", Hit_B: "hit", Death_A: "die", Death_C_Skeletons: "die", Spawn_Ground_Skeletons: "spawn", Skeletons_Awaken_Floor: "spawn", Taunt: "taunt"}, ACT2 = {attack2: "attack", heavy: "attack", cast: "attack", taunt: "attack", run: "walk", walk: "idle", spawn: "idle", hit: "idle", die: "hit"};
    var RIGS = {mixamo: {hips: "Hips", spine: "Spine", chest: "Spine2", head: "Head", ...Object.fromEntries([["l", "Left"], ["r", "Right"]].flatMap(([a, b]) => [["upperarm", "Arm"], ["lowerarm", "ForeArm"], ["hand", "Hand"], ["handslot", "Hand"], ["upperleg", "UpLeg"], ["lowerleg", "Leg"], ["foot", "Foot"]].map(([x, y]) => [x + a, b + y])))}};

    var Zo = (i, t) => { let e; return i.traverse(n => { !e && (n.name === t || n.userData.bn === t) && (e = n) }), e || (/^handslot/.test(t) ? Zo(i, "hand" + t.slice(-1)) : e) };
    var glbGet = n => fetch("m/" + n + ".glb?v=__VER__").then(r => { if (!r.ok) throw Error(n + " " + r.status); return r.arrayBuffer() }).then(b => new Promise((t, e) => new Of().parse(b, "", t, e)));

    /* 뼈대가 다른 모델에 우리 동작을 옮겨 입힌다. 기본 자세가 달라도(A자세, T자세) 팔다리 방향을 먼저 맞춘 뒤 돌린다 */
    function retarget(dst, map, src, clips) {
        let clean = s => s.replace(/^.*[:|]/, "").replace(/^mixamorig\d*/i, "").replace(/[\s_.]/g, "").toLowerCase(), B = {}; dst.updateMatrixWorld(!0); src.updateMatrixWorld(!0);
        dst.traverse(o => { B[clean(o.name)] = B[clean(o.name)] || o }); let P = [], CHILD = {hips: "chest", spine: "chest", chest: "head", upperarml: "lowerarml", lowerarml: "handl", upperarmr: "lowerarmr", lowerarmr: "handr", upperlegl: "lowerlegl", lowerlegl: "footl", upperlegr: "lowerlegr", lowerlegr: "footr"};
        for (let n in map) { let s = Zo(src, n), d = B[clean(map[n])]; if (s && d && !P.some(p => p.d === d)) d.userData.bn = n, P.push({n, s, d, q: d.quaternion.clone()}) }
        let depth = o => { let n = 0; while (o = o.parent) n++; return n }; P.sort((a, b) => depth(a.d) - depth(b.d)); let wp = o => o.getWorldPosition(new D), wq = o => o.getWorldQuaternion(new ze);
        // 기본 자세 보정
        for (let p of P) { let c = P.find(x => x.n === CHILD[p.n]); if (!c) continue; let a = wp(c.d).sub(wp(p.d)).normalize(), b = wp(c.s).sub(wp(p.s)).normalize(); if (a.lengthSq() < .5 || b.lengthSq() < .5) continue;
            let w = new ze().setFromUnitVectors(a, b).multiply(wq(p.d)); p.d.quaternion.copy(wq(p.d.parent).invert().multiply(w)); p.d.updateMatrixWorld(!0) }
        for (let p of P) { p.sr = wq(p.s).invert(); p.dr = wq(p.d); p.rest = p.d.quaternion.clone() }
        let hip = P.find(p => p.n === "hips"), h0 = hip && wp(hip.s).y || 1, k0 = hip ? wp(hip.d).y / h0 : 1, hp = hip && hip.d.position.clone(), out = {}, keep = P.map(p => p.s.quaternion.clone()), sp = hip && hip.s.position.clone();
        for (let nm in clips) {
            let c = clips[nm], mx = new js(src), N = Math.max(2, Math.ceil(c.duration * 20)), T0 = [], Q = P.map(() => []), H = []; mx.clipAction(c).play();
            for (let i = 0; i <= N; i++) { let t = c.duration * i / N; mx.setTime(Math.min(t, c.duration - 1e-4)); src.updateMatrixWorld(!0); T0.push(t);
                P.forEach((p, j) => { let w = wq(p.s).multiply(p.sr).multiply(p.dr); p.d.quaternion.copy(wq(p.d.parent).invert().multiply(w)); p.d.updateMatrixWorld(!0); Q[j].push(...p.d.quaternion.toArray()) });
                if (hip) { let v = wp(hip.s).multiplyScalar(k0); hip.d.parent.worldToLocal(v); H.push(v.x, v.y, v.z) } }
            let tr = P.map((p, j) => new oi(p.d.name + ".quaternion", T0, Q[j])); if (hip) tr.push(new ri(hip.d.name + ".position", T0, H)); out[nm] = new Io(nm, c.duration, tr); mx.stopAllAction()
        }
        P.forEach((p, j) => { p.d.quaternion.copy(p.rest); p.s.quaternion.copy(keep[j]) }); if (hip) hip.d.position.copy(hp), hip.s.position.copy(sp); return out
    }
