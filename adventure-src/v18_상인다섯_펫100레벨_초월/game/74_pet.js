    /* ===== 펫 (콘텐츠 개편 2차) =====
       {sp 종류, q 등급, l 레벨 1~100, p 쌓인 경험, x 초월 0~5, b 갈래 다섯(-1 아직, 0, 1), h 뒤에서 돕는 중}
       레벨 10까지의 힘은 옛 펫과 똑같다. 그 위로는 천천히, 초월하면 한 번에 오른다 */
    var PET = [
        {n: "불도마뱀", k: "all", v: [3, 5, 9, 15], c: 0xff6a1a, r: "3초마다 불덩이를 뱉습니다", b: [["두 갈래 불", "불덩이를 두 개 뱉습니다"], ["달라붙는 불", "맞은 적이 4초 동안 탑니다"]]},
        {n: "잿빛 까마귀", k: "mf", v: [8, 14, 24, 40], c: 0x2c2c3a, r: "싸우는 동안 7초마다 금화를 물어 옵니다", b: [["반짝이는 것", "넷에 한 번 강화석도 물어 옵니다"], ["쪼기", "금화를 물어 올 때 적을 쪼아 다치게 합니다"]]},
        {n: "아기 골렘", k: "ra", v: [2, 3, 5, 8], c: 0x7a5a48, r: "다치면 8초마다 생명력을 채워 줍니다", b: [["돌 껍질", "저항이 8% 더 오릅니다"], ["땅울림", "채워 줄 때 주위 적을 밀어내며 다치게 합니다"]]},
        {n: "도깨비불", k: "crit", v: [2, 3, 5, 8], c: 0x4ab8ff, r: "4초마다 적을 느리고 약하게 만듭니다", b: [["깊은 밤", "훨씬 넓게 퍼집니다"], ["홀림", "약해진 적이 1초 동안 멈춥니다. 보스는 멈추지 않습니다"]]},
        {n: "새끼 용", k: "sk", v: [5, 8, 13, 20], c: 0xd83a2a, r: "5초마다 불길을 내뿜어 여럿을 태웁니다", b: [["얼어붙는 숨결", "맞은 적이 2초 동안 느려집니다"], ["긴 숨결", "불길이 절반 더 아픕니다"]]},
        {n: "검은 곰", k: "hpp", v: [3, 5, 8, 13], c: 0x8a6040, r: "6초마다 땅을 내리쳐 적을 잠깐 멈춥니다", b: [["큰 발", "더 넓게 내리칩니다"], ["버티기", "방어력이 12% 더 오릅니다"]]},
        {n: "달사슴", k: "cdr", v: [1, 2, 3, 5], c: 0xd8b070, r: "10초마다 스킬이 더 빨리 돌아오게 합니다", b: [["달빛", "1초 더 빨리 돌아옵니다"], ["숲의 숨", "그때마다 생명력을 5% 채웁니다"]]},
        {n: "잿빛 늑대", k: "cd", v: [6, 10, 16, 26], c: 0x9aa4b0, r: "2.5초마다 가까운 적을 물어뜯습니다", b: [["피 냄새", "생명력이 40% 아래인 적은 두 배로 뭅니다"], ["무리 사냥", "한 번에 셋을 뭅니다"]]}
    ], PQ = ["보통", "좋은", "귀한", "전설의"], PC = ["#ffffff", "#7f8bff", "#ffe14a", "#ff8a1c"];
    var PETMAX = 100, PXS = [5, 10, 20, 40, 80], PXL = [20, 40, 60, 80, 100], PEF = [.5, 0, 0, 0, .5, .35, .1, .52];
    // 갈래: 20레벨마다 하나. 셋째는 종류마다 다르다. 언제든 공짜로 바꾼다
    var PBR = [[["날랜 발", "펫 기술을 25% 더 자주 씁니다"], ["깊은 힘", "펫 기술이 40% 더 세집니다"]], [["사냥 본능", "내 공격력이 6% 오릅니다"], ["지키는 본능", "내 생명력이 8% 오릅니다"]], null, [["물어 오기", "더 멀리 있는 것도 줍고 금화를 20% 더 얻습니다"], ["보물 냄새", "좋은 장비가 25% 더 잘 나옵니다"]], [["별의 포효", "30초마다 주위 적 모두에게 공격력 2000% 피해를 줍니다"], ["별의 보호", "생명력이 절반 아래로 내려가면 2.5초 동안 다치지 않습니다 (40초마다)"]]], petBr = (P, j) => PBR[j] || PET[P.sp].b;
    var petL = P => P.l || 1, petXx = P => P.x | 0, petB = (P, j) => petL(P) >= PXL[j] && P.b ? P.b[j] ?? -1 : -1, petGr = (l, a, b) => l <= 10 ? 1 + a * (l - 1) : 1 + a * 9 + b * (l - 10), petUp = P => 1 + .12 * petXx(P);
    var petVal = P => Math.round(PET[P.sp].v[P.q] * petGr(petL(P), .06, .012) * petUp(P) * 10) / 10, petN = P => PQ[P.q] + " " + PET[P.sp].n + (petXx(P) ? " " + "★".repeat(petXx(P)) : "");
    var petPow = (P, b = .025) => petGr(petL(P), .1, b) * (1 + .25 * P.q) * petUp(P) * (petB(P, 0) === 1 ? 1.4 : 1);
    function petFix(p) { return {sp: p.sp | 0, q: p.q | 0, l: advNum(p.l, 1, PETMAX, 1) | 0, p: advNum(p.p, 0, 1e4, 0) | 0, x: advNum(p.x, 0, 5, 0) | 0, b: PXL.map((_, j) => { let v = p.b && p.b[j]; return v === 0 || v === 1 ? v : -1 }), ...(p.h ? {h: 1} : {})} }
    // 뒤에서 돕는 펫: 데리고 다니는 펫이 20레벨이면 하나, 50이면 둘. 능력의 30%를 보탠다
    var petSl = () => { let P = AD.pets[AD.pet]; return P ? (petL(P) >= 20) + (petL(P) >= 50) : 0 }, petHp = () => AD.pets.filter((p, i) => p.h && i !== AD.pet).slice(0, petSl()), petHv = p => Math.round(petVal(p) * 3) / 10;
    function petAdd(i) {
        let P = AD.pets && AD.pets[AD.pet]; if (!P) return; let all = 0, put = (a, v) => { a === "all" ? all += v : i[a] += v }; put(PET[P.sp].k, petVal(P)); for (let h of petHp()) put(PET[h.sp].k, petHv(h));
        i.pal = Math.min(GROWCAP, all); i.all += i.pal; let b = [0, 1, 2, 3].map(j => petB(P, j)); if (b[1] === 0) i.atkp += 6; if (b[1] === 1) i.hpp += 8; if (b[2] === 0 && P.sp === 2) i.ra += 8; if (b[2] === 1 && P.sp === 5) i.defp += 12; if (b[3] === 0) i.gf += 20; if (b[3] === 1) i.mf += 25;
        i.pef = PEF[P.sp] * petPow(P) * (b[0] === 0 ? 1.33 : 1)
    }

    /* ----- 자라기: 함께 사냥하면 저절로, 먹이를 주면 바로 ----- */
    var petNeed = P => 20 + petL(P) * 6, petCost = P => { let l = petL(P), r = 1 - Math.min(.95, (P.p | 0) / petNeed(P)); return {g: Math.ceil(400 * l * (P.q + 1) * r), s: Math.ceil(4 * (l <= 10 ? l : 10 + (l - 10) * .3) * (P.q + 1) * r)} };
    function petGain(P, n) {
        if (!P || petL(P) >= PETMAX) return 0; let l0 = petL(P); P.p = (P.p | 0) + n; while (petL(P) < PETMAX && P.p >= petNeed(P)) P.p -= petNeed(P), P.l = petL(P) + 1; if (petL(P) >= PETMAX) P.p = 0; let u = petL(P) - l0; if (!u) return 0;
        ne = advStat(T.eq); bagDirty = 1; if (k.mode === "play" && petO) ro(petO.position.x, 2, petO.position.z, `펫 레벨 ${petL(P)}`, "#ffd98a", 1.1), ee("item"); if (PXL.some(x => l0 < x && petL(P) >= x)) stToast(`${petN(P)}: 새 갈래를 고를 수 있습니다. 펫 칸을 보세요`); return u
    }
    function petXp(i) { petGain(AD.pets[AD.pet], i.kind === "boss" ? 25 : i.k.big ? 6 : i.el ? 4 : 1) }
    var petTodo = () => { let P = AD.pets[AD.pet]; return P && (PXL.some((x, j) => petL(P) >= x && petB(P, j) < 0) || petCanX(P)) ? 1 : 0 }, petXg = P => 20000 * 2 ** petXx(P), petCanX = P => petXx(P) < 5 && petL(P) >= PXL[petXx(P)] && mtN("star") >= PXS[petXx(P)] && k.gold >= petXg(P);

    /* ----- 모습: 앞의 넷은 도형, 뒤의 넷은 3D 모델 (assets/m/pet_*.glb, 발이 바닥, 앞이 +z, 길이 1) ----- */
    var PETM = {}, PETF = {4: ["pet_dragon", 1.35, .75], 5: ["pet_bear", 1.35, 0], 6: ["pet_deer", 1.75, 0], 7: ["pet_wolf", 1.4, 0]};
    var petIc = sp => sp < 4 ? icAt(1, 12 + sp) : `<img class="pic" src="${aURL("pet" + sp)}" alt="">`;
    function petMesh() {
        if (petO) { Qe.remove(petO); petO = null } let P = AD.pets[AD.pet]; if (!P) return; let g = petO = new pn, S = PET[P.sp], sc = 1 + P.q * .1 + petXx(P) * .07, F = PETF[P.sp]; g.scale.setScalar(sc); g.position.set(T.x + 1, F ? F[2] : 1.5, T.z); Qe.add(g);
        if (F) { (PETM[F[0]] = PETM[F[0]] || glbGet(F[0])).then(G => { if (petO !== g) return; let o = G.scene.clone(!0); o.scale.setScalar(F[1]); o.traverse(m => { if (m.isMesh) m.castShadow = !0 }); g.add(o); g.body = o }).catch(e => { delete PETM[F[0]]; console.warn("펫 모델:", e.message) }); return }
        let m = new Ne({color: S.c, emissive: S.c, emissiveIntensity: P.sp === 3 ? 1.6 : .25 + P.q * .2, flatShading: !0, roughness: .6}), eye = new Ae({color: new yt(5, 2.4, .4)}), add = (G, x, y, z, M = m) => { let o = new $t(G, M); o.position.set(x, y, z); o.castShadow = !0; g.add(o); return o };
        if (P.sp === 0) { add(new Ci(.24, 0), 0, 0, 0).scale.set(.8, .7, 1.5); add(new Ci(.17, 0), 0, .12, .36); add(advCone(.08, .55, 5), 0, 0, -.52).rotation.x = -1.6; for (let i = 0; i < 3; i++) add(advCone(.07, .26, 4), 0, .26, .15 - i * .18, eye) }
        if (P.sp === 1) { add(new Ci(.2, 0), 0, 0, 0).scale.set(.8, .8, 1.4); add(new Ci(.14, 0), 0, .12, .28); add(advCone(.05, .2, 4), 0, .1, .45, eye).rotation.x = 1.57; g.wings = [1, -1].map(d => { let w = new pn; w.position.set(d * .1, .06, 0); w.userData.d = d; for (let j = 0; j < 5; j++) { let f = add(advCone(.07, .62 - j * .07, 4), 0, 0, 0); f.scale.z = .25; f.rotation.set(Math.PI / 2, 0, 0); let q = new pn; q.rotation.y = d * (1.45 - j * .3); f.position.set(0, 0, .3 - j * .03); q.add(f); w.add(q) } g.add(w); return w }) }
        if (P.sp === 2) { add(ui(.28, 0, .3, 2), 0, 0, 0); add(ui(.17, 0, .3, 5), 0, .33, .05); for (let d of [1, -1]) add(ui(.13, 0, .3, d + 3), d * .34, -.05, .05); }
        if (P.sp === 3) { add(new Ci(.2, 1), 0, 0, 0); add(advCone(.16, .4, 6), 0, .26, 0) } for (let d of [.07, -.07]) add(new Yi(.035, 5, 4), d, P.sp === 2 ? .36 : .16, P.sp === 0 ? .5 : P.sp === 1 ? .38 : .2, eye)
    }
    function petTick(i) {
        lookTick(i); if (!petO) return; petAct(i); let P = AD.pets[AD.pet], F = PETF[P.sp]; AD.pa = (AD.pa || 0) + i; let best = null, bd = petB(P, 3) === 0 ? 20 : 12, J = AD.pl && (AD.pl.t -= i) > 0 ? AD.pl : null; if (T.st !== "dead" && !J) for (let z of Zn) if (z.t > .6 && !z.mag && !(z.it && !petWant(z.it))) { let d = qn(z, T); if (d < bd) bd = d, best = z }
        let R = F ? 2 : 1.4, tx = J ? J.x : best ? best.x : T.x + Math.cos(AD.pa * .7) * R, tz = J ? J.z : best ? best.z : T.z + Math.sin(AD.pa * .7) * R, p = petO.position, dx = tx - p.x, dz = tz - p.z, d = Math.hypot(dx, dz); if (d > 25) p.x = T.x, p.z = T.z, d = 0;
        let s = Math.min(d, (J ? 20 : best ? 15 : 4 + d * 2) * i); if (d > .05) { p.x += dx / d * s; p.z += dz / d * s; petO.rotation.y += jo(petO.rotation.y, Math.atan2(dx, dz)) * Math.min(1, i * 8) }
        let v = Math.min(1, s / Math.max(.001, i) / 6), w = AD.pw0 = (AD.pw0 || 0) + i * (4 + v * 9);
        if (!F) p.y = 1.35 + Math.sin(AD.pa * 3) * .15; else { p.y = F[2] + (F[2] ? Math.sin(AD.pa * 3) * .14 : Math.abs(Math.sin(w)) * .16 * v); if (petO.body) petO.body.rotation.set(Math.sin(w * 2) * .1 * v + (J ? -.25 : 0), 0, Math.sin(w) * .07 * v), petO.body.scale.setScalar(F[1] * (1 + Math.sin(AD.pa * 2.4) * .012)) }
        if (petO.wings) for (let w of petO.wings) w.rotation.z = Math.sin(AD.pa * 14) * .7 * w.userData.d; if (best && d < .6) best.mag = best.pet = 1;
        let c = petGlow(); if ((P.q > 0 || petXx(P) || c) && Math.random() < .3 + petXx(P) * .08) Nt.spark(p.x + Ot(-.3, .3), p.y + Ot(.1, .7), p.z + Ot(-.3, .3), {sp: .5, vy: petXx(P) ? 1 : 0, g: 0, l: .6, s: .16 + petXx(P) * .02, c: c || (petXx(P) ? [1.6, 1.8, 2.8] : [2, 1.2, .4])})
    }

    /* ----- 펫 기술 ----- */
    function petAct(i) {
        let P = AD.pets[AD.pet]; if (!P || !petO || T.st === "dead") return; AD.pcd = (AD.pcd || 0) - i; AD.pu = (AD.pu || 0) - i; let u = petB(P, 4); if (AD.pcd > 0 && (u < 0 || AD.pu > 0)) return;
        let L = Me.filter(m => alive(m) && m.st !== "spawn" && qn(m, T) < 9).sort((a, b) => qn(a, T) - qn(b, T)), p = petO.position, w = petPow(P), a = ne.atk, b = petB(P, 2), E = {pr: 1, noLs: 1, kb: 1}, cd = s => AD.pcd = s * (petB(P, 0) === 0 ? .75 : 1), leap = m => AD.pl = {x: m.x, z: m.z, t: .35};
        if (AD.pu <= 0 && u === 0 && L.length) { AD.pu = 30; Nt.blast(p.x, p.z, 9, [1.6, 1.9, 2.8], .8); Rn(.5); ee("roar"); hitR(p.x, p.z, 9, a * 20, {...E, kb: 6}) }
        if (AD.pu <= 0 && u === 1 && T.hp < ne.hp * .5) { AD.pu = 40; T.inv = Math.max(T.inv, 2.5); Nt.blast(T.x, T.z, 4, [1.6, 1.9, 2.8], .8); Nt.safe(T.x, T.z, 2, 2.5); ro(T.x, 3, T.z, "별의 보호", "#c8d8ff", 1.4); ee("level") }
        if (AD.pcd > 0) return;
        if (P.sp === 2) { if (T.hp >= ne.hp * .95) return AD.pcd = .5; cd(8); xm(ne.hp * Math.min(.18, .03 * petPow(P, .01))); Nt.blast(T.x, T.z, 2, [.6, 2.4, .8], .5); if (b === 1) Nt.blast(T.x, T.z, 4.5, [1.6, 1.1, .6], .5), hitR(T.x, T.z, 4.5, a * 1.2 * w, {...E, kb: 7}); return }
        if (!L.length) return AD.pcd = .4; let m = L[0];
        if (P.sp === 0) { cd(3); for (let j = 0; j < (b === 0 ? 2 : 1); j++) shot({x: p.x, z: p.z, a: Math.atan2(m.x - p.x, m.z - p.z) + (b === 0 ? j * .7 - .35 : 0), sp: 14, l: 1, d: a * (b === 0 ? .95 : 1.5) * w, home: 8, sz: 1, c: [2.6, .7, .1], e: E}); if (b === 1) da(.4, () => { if (alive(m)) m.dot = 4, m.dd = Math.max(a * .3 * w, m.dd || 0) }) }
        if (P.sp === 1) { cd(7); Zn.push(ga({gold: gold(12 * w)}, m.x, m.z)); if (b === 0 && Math.random() < .25) Zn.push(ga({stone: 1 + (DD() / 10 | 0)}, m.x, m.z)); if (b === 1) leap(m), ya(m, a * 1.5 * w, E) }
        if (P.sp === 3) { cd(4); let r = b === 0 ? 7.5 : 4; Nt.blast(m.x, m.z, r, [.4, 1.4, 2.8], .5); for (let q of L) if (qn(q, m) < r) q.wk = k.play + 3, q.slow = Math.max(q.slow, 1.5), b === 1 && q.kind !== "boss" && (q.stun = Math.max(q.stun, 1)) }
        if (P.sp === 4) { cd(5); let dx = m.x - p.x, dz = m.z - p.z; for (let j = 0; j < 26; j++) { let q = Math.random(); Nt.spark(p.x + dx * q + Ot(-.4, .4), 1.1 + (1 - q) * .4, p.z + dz * q + Ot(-.4, .4), {vx: dx * 1.4, vz: dz * 1.4, vy: Ot(-.5, 1), g: 0, l: .45, s: .55, c: b === 0 ? [.5, 1.5, 2.8] : [2.7, .8, .12]}) } ee("fire"); hitR(m.x, m.z, 3.2, a * 1.7 * (b === 1 ? 1.5 : 1) * w, {...E, slow: b === 0 ? 2 : 0}) }
        if (P.sp === 5) { cd(6); leap(m); let r = b === 0 ? 5 : 3.4, x = m.x, z = m.z; da(.28, () => { Nt.crack(x, z, r * .8, 1.2); Nt.blast(x, z, r, [.55, .36, .18], .45); ee("stone"); Rn(.25); hitR(x, z, r, a * 1.6 * w, {...E, kb: 4, stun: .8}) }) }
        if (P.sp === 6) { if (!["s0", "s1", "s2", "s3"].some(x => T.cd[x] > 1)) return AD.pcd = .5; cd(10); let c = Math.min(2.5, .7 + .16 * w) + (b === 0 ? 1 : 0); for (let x of ["s0", "s1", "s2", "s3"]) T.cd[x] = Math.max(0, T.cd[x] - c); b === 1 && xm(ne.hp * .05); for (let j = 0; j < 22; j++) Nt.spark(T.x + Ot(-.8, .8), Ot(0, 1.6), T.z + Ot(-.8, .8), {vy: Ot(.6, 2), g: 0, l: .8, s: .24, c: [1.4, 1.9, 2.6]}); ro(T.x, 2.8, T.z, `스킬 ${c.toFixed(1)}초 당김`, "#c8e0ff", .95) }
        if (P.sp === 7) { cd(2.5); leap(m); for (let q of L.slice(0, b === 1 ? 3 : 1)) da(.18, () => { if (!alive(q)) return; Nt.trail(q.x, .9, q.z, Ot(0, 6), 2.4, 1.6, 0xe8f0ff, .18, .2); ya(q, a * 1.3 * w * (b === 1 ? .7 : 1) * (b === 0 && q.hp < q.max * .4 ? 2 : 1), E) }) }
    }
    function petNew(P) { P = petFix(P); delete P.h; if (AD.pets.length >= 60) { let n = 3 * (P.q + 1); mAdd("pfd", n); return `펫 자리가 가득 차 펫 먹이 ${n}개로 받았습니다` } AD.pets.push(P); if (AD.pet < 0) AD.pet = AD.pets.length - 1; petMesh(); ne = advStat(T.eq); bagDirty = 1; return "" }
    var petWant = it => RANK[it.q] >= AD.pick || advBest(it);
    function hatch() {
        let e = AD.eggs[0]; if (!e || --e.n > 0) return; AD.eggs.shift(); let P = {sp: Math.random() * PET.length | 0, q: e.q}, m = petNew(P); ee("legend"); oo(petN(P) + " 부화!", m || "가방의 펫 칸에서 데리고 다닐 수 있습니다", 3200); advSave()
    }

    /* ----- 펫 칸 ----- */
    // 합치는 데 쓰이는 것: 함께 다니는 펫, 돕는 펫, 초월한 펫은 빼고 약한 것부터
    var petMg = q => AD.pets.filter((p, i) => p.q === q && i !== AD.pet && !p.h && !petXx(p)).sort((a, b) => petL(a) - petL(b));
    var petFree = p => p.q === 3 ? [["star", 3], ["pfd", 8]] : [["pfd", 2 * (p.q + 1)]];
    function petMain(P) {
        let c = petCost(P), l = petL(P), x = petXx(P), n = petNeed(P), f = mtN("pfd"), mx = l >= PETMAX;
        return `<div class="ptc on big">${`<span class="si">${petIc(P.sp)}</span>`}<div><b style="color:${PC[P.q]}">${petN(P)} <i>레벨 ${l}/${PETMAX}</i></b><small>${stTxt(PET[P.sp].k, petVal(P))}</small><small>${PET[P.sp].r}</small></div>
        ${mx ? "" : `<div class="pxb"><i style="width:${Math.min(100, (P.p | 0) / n * 100)}%"></i><span>${P.p | 0}/${n} · 함께 사냥하면 자랍니다</span></div><div class="r2"><button class="btn${k.gold >= c.g && AD.stone >= c.s ? "" : " q"}" data-pq="up">바로 한 레벨<small>금화 ${c.g.toLocaleString()} · 강화석 ${c.s}</small></button><button class="btn${f ? "" : " q"}" data-pq="fd">펫 먹이 주기<small>${f ? `${f}개 있음 · 경험 +150` : "잡화상과 보스에게서 얻습니다"}</small></button></div>`}
        <div class="pbr">${PXL.map((v, j) => { let B = petBr(P, j), s = petB(P, j); return l < v ? `<p class="none">레벨 ${v}: ${B[0][0]} 또는 ${B[1][0]}</p>` : `<h5>레벨 ${v} 갈래${s < 0 ? " · 하나를 고르세요" : ""}</h5><div class="r2">${B.map((b, y) => `<button class="btn q${s === y ? " on" : ""}" data-pq="br:${j}.${y}">${b[0]}<small>${b[1]}</small></button>`).join("")}</div>` }).join("")}</div>
        <div class="pxz"><b>초월 ${x}/5</b><small>${x >= 5 ? "끝까지 초월했습니다." : `한 번마다 펫의 모든 힘이 12% 오르고 몸이 커집니다. 다음 초월: 레벨 ${PXL[x]}, 별의 눈물 ${mtN("star")}/${PXS[x]}, 금화 ${petXg(P).toLocaleString()}`}</small>${x >= 5 ? "" : `<div class="r2"><button class="btn${petCanX(P) ? "" : " q"}" data-pq="x">초월하기</button><button class="btn q" data-mi="star">별의 눈물 얻는 법</button></div>`}</div></div>`
    }
    function petTab() {
        let P = AD.pets[AD.pet], H = petHp(), sl = petSl(), E = AD.eggs[0], O = AD.pets.map((p, i) => [p, i]).filter(x => x[1] !== AD.pet).sort((a, b) => (b[0].h | 0) - (a[0].h | 0) || b[0].q - a[0].q || petL(b[0]) - petL(a[0]));
        return `${E ? `<div class="shp">${icX("egg")}<div><b>${PQ[E.q]} 알${AD.eggs.length > 1 ? ` 외 ${AD.eggs.length - 1}개` : ""}</b><small>${E.n}마리 더 잡으면 부화합니다</small></div></div>` : ""}${P ? petMain(P) : '<p class="none">아직 펫이 없습니다. 보스와 정예, 상자, 의뢰에서 알이 나옵니다.</p>'}
        ${P ? `<h4 class="bth">뒤에서 돕는 펫 ${H.length}/${sl} <small>${sl < 2 ? `데리고 다니는 펫이 레벨 ${sl ? 50 : 20}이 되면 한 자리 늘어납니다. ` : ""}능력의 30%를 보탭니다</small></h4>` : ""}
        ${[0, 1, 2].map(q => { let n = petMg(q).length; return n >= 3 ? `<button class="btn" data-pq="mg:${q}">${PQ[q]} 펫 셋을 합쳐 ${PQ[q + 1]} 펫 얻기 (${n}마리)</button>` : "" }).join("")}
        ${O.map(([p, i]) => { let h = H.includes(p); return `<div class="ptc${h ? " hp" : ""}"><span class="si">${petIc(p.sp)}</span><div><b style="color:${PC[p.q]}">${petN(p)} <i>레벨 ${petL(p)}</i></b><small>${stTxt(PET[p.sp].k, petVal(p))}${h ? ` · 돕는 힘 +${petHv(p)}%` : ""}</small><small>${PET[p.sp].r}</small></div><div class="r3"><button class="btn" data-pq="go:${i}">데리고 가기</button>${h ? `<button class="btn q" data-pq="he:${i}">그만 돕기</button>` : `<button class="btn q" data-pq="he:${i}"${sl ? "" : " disabled"}>돕게 하기</button>`}<button class="btn q" data-pq="fr:${i}">놓아주기</button></div></div>` }).join("")}
        <p class="none">같은 등급 셋을 합치면 한 등급 위가 나오고, 셋 가운데 가장 높은 레벨을 이어받습니다. 함께 다니거나 돕는 펫, 초월한 펫은 합치는 데 쓰지 않습니다. 놓아주면 펫 먹이를, 전설 펫이면 별의 눈물도 받습니다.</p>`
    }
    Dt("pane").addEventListener("click", e => {
        let b = e.target.closest("[data-pq]"); if (!b || b.disabled) return; let [a, v] = b.dataset.pq.split(":"), P = AD.pets[AD.pet], sure = t => { if (b.dataset.sure === "1") return 1; b.dataset.sure = "1"; b.textContent = t; return 0 };
        if (a === "go") { let n = AD.pets[+v]; if (!n) return; if (n.h) { delete n.h; if (P) P.h = 1 } AD.pet = +v; petMesh(); return growRe() }
        if (a === "he") { let n = AD.pets[+v]; if (!n) return; if (petHp().includes(n)) delete n.h; else { let H = petHp(); for (let p of AD.pets) if (p.h && !H.includes(p)) delete p.h; if (H.length >= petSl()) delete H[H.length - 1].h; n.h = 1 } return growRe() }
        if (a === "fr") { let n = AD.pets[+v]; if (!n) return; let R = petFree(n); if (!sure("정말 놓아주기")) return advNote(`되돌릴 수 없습니다. 받는 것: ${R.map(([m, c]) => `${MATN[m][0]} ${c}개`).join(", ")}`); AD.pets.splice(+v, 1); AD.pet = AD.pets.indexOf(P); for (let [m, c] of R) mAdd(m, c); ee("item"); growRe(); return advNote(R.map(([m, c]) => `${MATN[m][0]} ${c}개`).join(", ") + "를 받았습니다") }
        if (a === "mg") { let q = +v, L = petMg(q).slice(0, 3); if (L.length < 3) return; AD.pets = AD.pets.filter(p => !L.includes(p)); let N = petFix({sp: um(L).sp, q: q + 1, l: Math.max(...L.map(petL))}); AD.pets.push(N); AD.pet = P ? AD.pets.indexOf(P) : AD.pets.length - 1; P || petMesh(); AD.ext.pmN = (AD.ext.pmN | 0) + 1; ee("legend"); growRe(); return advNote(josa(petN(N), "이", "가") + " 나왔습니다!") }
        if (!P) return;
        if (a === "up") { let c = petCost(P); if (k.gold < c.g || AD.stone < c.s) return advNote("금화나 강화석이 모자랍니다"); k.gold -= c.g; AD.stone -= c.s; petGain(P, petNeed(P) - (P.p | 0)); ee("level"); growRe(); return advNote(`${josa(PET[P.sp].n, "이", "가")} 레벨 ${petL(P)}이 되었습니다`) }
        if (a === "fd") { if (!mtN("pfd")) return matInfo("pfd"); mAdd("pfd", -1); let u = petGain(P, 150); ee(u ? "level" : "item"); growRe(); return advNote(u ? `레벨 ${petL(P)}이 되었습니다` : "잘 먹었습니다. 경험 +150") }
        if (a === "br") { let [j, y] = v.split("."); P.b = P.b || [-1, -1, -1, -1, -1]; P.b[+j] = +y; ee("item"); return growRe() }
        if (a === "x") { let x = petXx(P); if (petL(P) < PXL[x]) return advNote(`레벨 ${PXL[x]}이 되면 할 수 있습니다`); if (mtN("star") < PXS[x]) return matInfo("star"); if (k.gold < petXg(P)) return advNote("금화가 모자랍니다"); k.gold -= petXg(P); mAdd("star", -PXS[x]); P.x = x + 1; petMesh(); ee("legend"); fxFlash("#c8d8ff", 900); growRe(); return advNote(`${PET[P.sp].n} 초월 ${P.x}단계!`) }
    });

