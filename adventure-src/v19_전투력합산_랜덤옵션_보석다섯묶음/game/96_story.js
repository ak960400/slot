    /* ===== 이야기 모드 =====
       마을(지도) → 이야기 전용 막 → 마을. 시련(사냥)과 캐릭터·장비는 같고, 진행은 이름·직업별로 따로 저장한다
       저장: adv_story_v1:{이름}:{직업} 진행, adv_story_end_v1:{이름} 본 결말과 무대별 끝낸 최고 막
       k.story 1 이면 이야기 막. k.sr 막 난이도(전투력으로 친 값). 장면 중에는 k.mode = "story" 라 모두 멈춘다 */
    var SZ = {c: "ice", f: "fire", l: "storm", p: "plague"}, STN = {orn: "oren", mor: "morgan", sil: "silla", e: "elia"},
        STD = () => ({version: 1, on: 0, act: {ice: 0, fire: 0, storm: 0, plague: 0}, stageOrder: [], relics: {ice: !1, fire: !1, storm: !1, plague: !1}, trust: {elia: 0, morgan: 0, silla: 0, oren: 0, neri: 0, tar: 0, mio: 0}, choice: {letter: null, karen: null, dolf: null, tar: null, leo: null, plagueSaved: null, dorsaCure: null, sillaWill: null, morganOren: null, sickVillager: null}, flags: {}, found: {diaries: [], drawings: [], shards: []}, soldDiaries: [], rooms: [], seenScenes: [], rewardsSent: [], power: {}, way: [], told: {}}), SC = {k: "", s: null, e: null};
    var stKey = () => `adv_story_v1:${AD.name}:${T.cls}`, stJ = n => { try { let o = JSON.parse(advLS.get(n) || "null"); return o && typeof o === "object" ? o : null } catch { return null } };
    // 저장을 읽을 때 모르는 값은 버리고 빈 칸은 채운다
    function stFix(d) {
        let s = STD(); if (!d) return s; for (let a in s) { let v = d[a], b = s[a]; if (Array.isArray(b)) s[a] = (Array.isArray(v) ? v : []).filter(x => /^[\w-]{1,24}$/.test(x)).slice(0, 200); else if (b && typeof b === "object") { for (let q of Object.keys(b)) if (!Array.isArray(b[q]) && v && v[q] !== void 0 && (typeof v[q] !== "object" || v[q] === null)) b[q] = v[q] } else if (typeof v === "number") s[a] = v }
        for (let a of ["flags", "power", "told"]) for (let [q, v] of Object.entries(d[a] || {}).slice(0, 60)) if (/^\w{1,20}$/.test(q) && typeof v !== "object") s[a][q] = v; for (let a in s.found) s.found[a] = (d.found && Array.isArray(d.found[a]) ? d.found[a] : []).filter(x => /^[\w]{1,8}$/.test(x)).slice(0, 40);
        for (let a in s.act) s.act[a] = advNum(s.act[a], 0, 5, 0) | 0; for (let a in s.trust) s.trust[a] = advNum(s.trust[a], -9, 9, 0); for (let a in s.power) s.power[a] = advNum(s.power[a], 1, 1e6, 0); return s
    }
    function ST() { let n = stKey(); if (SC.k !== n) { SC.k = n; SC.s = stFix(AD.name ? stJ(n) : null); let e = AD.name ? stJ("adv_story_end_v1:" + AD.name) : null; SC.e = {endings: e && Array.isArray(e.endings) ? e.endings.filter(x => typeof x === "string").slice(0, 8) : [], best: Object.fromEntries(Object.values(SZ).map(z => [z, advNum(e && e.best && e.best[z], 0, 5, 0) | 0]))} } return SC.s }
    var stBest = z => (ST(), SC.e.best[SZ[z]]), stSave = () => { if (!AD.name || SC.k !== stKey()) return; advLS.set(SC.k, JSON.stringify(SC.s)); advLS.set("adv_story_end_v1:" + AD.name, JSON.stringify(SC.e)) };
    // 시련 잠금: 21층은 이야기 2막, 26층은 3막을 끝내야 열린다. 필요한 막 번호를 돌려준다(0이면 열림). 이미 21층을 넘은 기록과 이야기가 아직 없는 무대는 잠그지 않는다
    var stLock = (d, z = k.zone) => !STA[z] ? 0 : d >= 26 && stBest(z) < 3 ? 3 : d >= 21 && (AD.mx[z] || 1) < 22 && stBest(z) < 2 ? 2 : 0;

    var aURL = n => `a/${n}.webp?v=__VER__`, stRel = () => Object.values(ST().relics).filter(Boolean).length, stN = () => ST().act.ice;
    document.body.insertAdjacentHTML("beforeend", `<div id="stn" hidden></div><div id="sty" hidden role="dialog" aria-label="이야기"><div id="syB"></div><div id="syL" hidden></div><canvas id="syC"></canvas><img id="syP" alt="" hidden><div id="syV"></div><div id="syF"></div><div id="syR"></div><div id="syX"><b id="syN"></b><p id="syT" aria-live="polite"></p><div id="syA"></div><i id="syM">▼</i></div><button id="syS" class="btn q" hidden>건너뛰기</button></div><div id="stT" role="status"></div>`);
    Dt("goal").insertAdjacentHTML("afterend", '<div id="stq"></div>');

    /* ----- 소리 ----- */
    var stBell = () => { if (!oe || !no) return; let t = oe.currentTime; for (let [f, v] of [[196, .3], [392, .16], [523, .09], [831, .05]]) { let o = oe.createOscillator(), g = oe.createGain(); o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(1e-4, t + 3.2); o.connect(g); g.connect(MG); o.start(t); o.stop(t + 3.3) } },
        stHeart = () => { if (!oe || !no) return; for (let [d, v] of [[0, .7], [.22, .5], [.95, .7], [1.17, .5]]) { let t = oe.currentTime + d, o = oe.createOscillator(), g = oe.createGain(); o.frequency.setValueAtTime(70, t); o.frequency.exponentialRampToValueAtTime(34, t + .16); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(1e-4, t + .22); o.connect(g); g.connect(MG); o.start(t); o.stop(t + .25) } };

    // 비밀의 방에 들어서는 순간 소리를 통째로 끊는다
    var stHush = s => { if (!oe || !no) return; let t = oe.currentTime; Ni.gain.cancelScheduledValues(t); Ni.gain.setValueAtTime(0, t); Ni.gain.setValueAtTime(0, t + s); Ni.gain.linearRampToValueAtTime(.55, t + s + .5) };
    // 벽 너머 잔치 소리: 웃음과 현 소리. v 는 가까울수록 크게
    var stFeast = v => { if (!oe || !no || v < .02) return; let t = oe.currentTime, f = um([150, 190, 240, 310]); for (let i = 0, n = 3 + Math.random() * 4 | 0; i < n; i++) gv("sawtooth", f * (1.25 - i * .05), f * (1 - i * .04), .13, v * .5, 700, 480, 0, 3, t + i * .16); let S = [57, 60, 64, 65, 69, 72]; for (let i = 0; i < 4; i++) plk(nt0(um(S)), t + i * .24, .5, v * .16) };

    /* ----- 장면 속 날씨 ----- */
    var SA = {k: "", p: [], id: 0, l: 0}, calm = () => AD.calm === 1;
    function stAir(kind) { SA.k = kind || ""; SA.p = []; if (!SA.id && SA.k) { SA.l = 0; SA.id = requestAnimationFrame(airDraw) } }
    function airDraw(t) {
        if (Dt("sty").hidden || !SA.k) { SA.id = 0; Dt("syC").getContext("2d").clearRect(0, 0, 4e3, 4e3); return } SA.id = requestAnimationFrame(airDraw); let c = Dt("syC"), w = innerWidth, h = innerHeight, g = c.getContext("2d"), dt = Math.min(.05, (t - SA.l) / 1e3 || .016); SA.l = t; if (c.width !== w || c.height !== h) c.width = w, c.height = h; g.clearRect(0, 0, w, h);
        let K = SA.k, N = {snow: 90, rain: 110, ember: 46, spore: 40, ash: 50, dust: 34}[K] * [.35, .7, 1][AD.fx ?? 2] * Math.min(1.5, w * h / 33e4);
        while (SA.p.length < N) SA.p.push({x: Math.random() * w, y: Math.random() * h, z: .4 + Math.random(), a: Math.random() * 6.3});
        for (let p of SA.p) {
            p.a += dt; let [vx, vy] = {snow: [-26 + Math.sin(p.a) * 18, 62], rain: [-150, 980], ember: [Math.sin(p.a * 2) * 26, -58], spore: [Math.sin(p.a) * 16, -14], ash: [-14 + Math.sin(p.a) * 12, 26], dust: [8, Math.sin(p.a) * 6]}[K]; p.x += vx * p.z * dt; p.y += vy * p.z * dt; if (p.y > h + 8) p.y = -8, p.x = Math.random() * w * 1.2; if (p.y < -12) p.y = h + 6, p.x = Math.random() * w; if (p.x < -12) p.x = w + 8; if (p.x > w + 60) p.x = -8;
            let tw = .45 + .55 * Math.abs(Math.sin(p.a * 1.7)); if (K === "rain") { g.strokeStyle = `rgba(190,205,255,${.22 * p.z})`; g.lineWidth = 1; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x + 3 * p.z, p.y - 20 * p.z); g.stroke(); continue }
            g.fillStyle = {snow: `rgba(235,246,255,${.55 * p.z})`, ember: `rgba(255,${120 + 90 * tw | 0},40,${.8 * tw})`, spore: `rgba(180,240,90,${.5 * tw})`, ash: `rgba(170,160,155,${.4 * p.z})`, dust: `rgba(255,236,200,${.28 * tw})`}[K]; g.beginPath(); g.arc(p.x, p.y, {snow: 2, ember: 1.8, spore: 2.2, ash: 1.7, dust: 1.3}[K] * p.z, 0, 6.3); g.fill()
        }
    }
    /* ----- 연출 ----- */
    var stCls = (el, c, ms) => { el.classList.remove(c); el.offsetWidth; el.classList.add(c); setTimeout(() => el.classList.remove(c), ms) };
    function stFx(f) {
        let S = Dt("sty"), soft = calm(); if (f === "shake") { stCls(S, soft ? "sh1" : "sh2", 700); ee("boom"); buzz(60) } if (f === "flash") { soft || stCls(Dt("syF"), "wh", 700); ee("thunder") } if (f === "dark") stCls(Dt("syF"), "bk", 1800); if (f === "heart") { stHeart(); stCls(Dt("syV"), "ht", 2200) } if (f === "glitch") { soft || stCls(S, "gl", 900); ee("zap") } if (f === "eyes") { S.classList.add("ey"); stHeart(); soft || stCls(S, "gl", 900) } if (f === "win") { stCls(Dt("syF"), "wh", 700); ee("legend") }
    }
    var stToastT = 0; function stToast(t) { let e = Dt("stT"); e.textContent = t; e.className = "on"; clearTimeout(stToastT); stToastT = setTimeout(() => e.className = "", 2600) }

    /* ----- 장면 재생기 ----- */
    var SY = null;
    function stPlay(L, done, o = {}) {
        if (SY) { SY.q.push(...L); let d0 = SY.done; SY.done = () => { d0 && d0(); done && done() }; return }
        SY = {q: [...L], done, id: o.id, prev: k.mode, ty: 0, full: "", wait: 0}; if (k.mode === "play") { ae.x = ae.y = 0; ae.atk = !1; Um(); es(); Dt("msg").className = "" } k.mode = "story"; let S = Dt("sty"); S.hidden = !1; S.className = o.over ? "over" : ""; Dt("syP").hidden = !0; Dt("syL").hidden = !0; Dt("syN").textContent = ""; Dt("syT").textContent = ""; Dt("syA").innerHTML = ""; Dt("syS").hidden = !(o.id && ST().seenScenes.includes(o.id)); if (!o.keep) stBg(o.bg || (k.story && SY.prev === "play" ? STA[k.zone][k.act].bg : "bg_v"), o.air ?? {snow: "snow", ember: "ember", rain: "rain", spore: "spore"}[SY.prev === "play" ? Zn0().air : ""] ?? "ash"); stNext()
    }
    function stBg(b, air) { let e = Dt("syB"); Dt("sty").classList.toggle("scn", /^sc_/.test(b)); e.style.backgroundImage = `url(${aURL(b)})`; e.style.animation = "none"; e.offsetWidth; e.style.animation = ""; if (air !== void 0) stAir(air) }
    function stEnd() { let s = SY; if (!s) return; SY = null; clearInterval(s.ty); if (s.id && !ST().seenScenes.includes(s.id)) ST().seenScenes.push(s.id); Dt("sty").hidden = !0; stAir(""); k.mode = s.prev; stHud(); stSave(); s.done && s.done() }
    function stSay(who, t) {
        let W = who === "me" ? [AD.name, "h_" + T.cls] : STW[who], P = Dt("syP"); Dt("syN").textContent = W ? W[0] : ""; Dt("syX").classList.toggle("nar", !W); Dt("sty").classList.toggle("nt", who === "night"); if (who === "night" && !calm()) stCls(Dt("sty"), "gl", 420);
        if (W) { let u = aURL(W[1]); if (P.dataset.u !== u) { P.dataset.u = u; P.src = u; stCls(P, "in", 420) } P.hidden = !1; P.classList.toggle("me", who === "me") } P.classList.toggle("dim", !W);
        Dt("syA").innerHTML = ""; let e = Dt("syT"), i = 0; SY.full = t; e.textContent = ""; clearInterval(SY.ty); SY.ty = setInterval(() => { if (!SY) return; i += 1; e.textContent = t.slice(0, i); if (i >= t.length) clearInterval(SY.ty), SY.ty = 0 }, 26)
    }
    function stNext() {
        if (!SY || SY.wait) return; if (SY.ty) { clearInterval(SY.ty); SY.ty = 0; Dt("syT").textContent = SY.full; if (SY.q[0] && SY.q[0].ask) stNext(); return }
        for (;;) {
            if (!SY) return; if (!SY.q.length) return stEnd(); let s = SY.q.shift();
            if (typeof s === "function") { let r = s(); if (Array.isArray(r)) SY.q.unshift(...r); continue }
            if (typeof s === "string") { let i = s.indexOf("|"); stSay(s.slice(0, i), s.slice(i + 1)); return }
            if (!s) continue; if (s.bg) stBg(s.bg, s.air); if (s.fx) stFx(s.fx); if (s.ask) return stAsk(s.ask); if (s.look) return stLook(s.look); 
        }
    }
    function stAsk(L) { SY.wait = 1; SY.ty && (clearInterval(SY.ty), SY.ty = 0, Dt("syT").textContent = SY.full); let A = Dt("syA"); A.innerHTML = L.map((a, i) => `<button class="btn q" data-i="${i}">${a[0]}</button>`).join(""); A.onclick = e => { let b = e.target.closest("button"); if (!b || !SY) return; e.stopPropagation(); ee("click"); A.onclick = null; A.innerHTML = ""; SY.wait = 0; let r = L[+b.dataset.i][1]; if (typeof r === "function") r = r(); SY.q.unshift(...(r || [])); stNext() } }
    Dt("sty").addEventListener("click", e => { if (!SY || e.target.closest("#syS,#syA,#syL button")) return; stNext() });
    Dt("syS").onclick = e => { e.stopPropagation(); if (!SY || SY.wait) return; if (SY.ty) clearInterval(SY.ty), SY.ty = 0, Dt("syT").textContent = SY.full; while (SY && typeof SY.q[0] === "string") { let s = SY.q.shift(); if (typeof SY.q[0] !== "string") { let i = s.indexOf("|"); stSay(s.slice(0, i), s.slice(i + 1)); clearInterval(SY.ty); SY.ty = 0; Dt("syT").textContent = SY.full } } SY && stNext() };
    addEventListener("keydown", e => { if (SY && ["Space", "Enter"].includes(e.code) && !e.target.closest("button")) { e.preventDefault(); e.stopImmediatePropagation(); stNext() } }, !0);

    /* ----- 방 살펴보기: 그림을 밀어 보며 빛나는 곳을 누른다 ----- */
    var stView = (id, pts) => { let L = Dt("syL"); Dt("syP").hidden = !0; Dt("syB").style.backgroundImage = "none"; L.hidden = !1; L.innerHTML = `<div style="background-image:url(${aURL("rm_" + id)})">${pts.map((p, i) => `<button data-i="${i}" style="left:${p[0] * 1.08}%;top:${p[1] * 1.08}%" aria-label="살펴볼 곳 ${i + 1}"></button>`).join("")}</div>`; L.scrollLeft = (L.scrollWidth - L.clientWidth) / 2; return L },
        stText = (n, t) => { clearInterval(SY.ty); SY.ty = 0; Dt("syN").textContent = n; Dt("syX").classList.toggle("nar", !n); Dt("syT").textContent = t };
    function stLook(id) {
        let R = STR[id], see = new Set(), L = stView(id, R.pts), A = Dt("syA"); SY.wait = 1; let N = Dt("syR"); if (!ST().rooms.includes(id)) ST().rooms.push(id); stHush(.75); N.textContent = R.n; stCls(N, "on", 2100); L.classList.add("nm"); setTimeout(() => { L.classList.remove("nm"); ee("ice") }, 1900); Dt("sty").classList.add("lk"); stAir(R.air); R.fx && stFx(R.fx); stText(R.n, "빛나는 곳을 눌러 살펴보세요. 그림은 옆으로 밀 수 있습니다."); A.innerHTML = "";
        let out = () => { Dt("sty").classList.remove("lk"); A.innerHTML = ""; A.onclick = null; SY.wait = 0; SY.q.unshift(...(typeof R.end === "function" ? R.end() : R.end)); stNext() };
        L.onclick = e => { let b = e.target.closest("button"); if (!b) return; e.stopPropagation(); ee("item"); b.classList.add("ok"); see.add(b.dataset.i); stText(`${R.n} ${see.size}/${R.pts.length}`, [R.pts[+b.dataset.i][2]].map(x => typeof x === "function" ? x() : x)[0]); if (see.size >= R.pts.length) { A.innerHTML = '<button class="btn">계속</button>'; A.onclick = e2 => { e2.stopPropagation(); out() } } }
    }

    /* ----- 이야기 전용 막 ----- */
    // 난이도: 내 레벨만 본다. 그 레벨이면 가 있을 시련 층의 85퍼센트. 장비를 잘 키우면 그만큼 쉬워진다
    // 세 번 져서 쉽게 하면 power.iceE 에 몇 퍼센트로 할지 적는다
    var stPow = z => Math.round(lvReq(T.lv) * .85 * (ST().power[SZ[z] + "E"] || 100) / 100);
    var lvReq = lv => { let d = Math.max(1, lv <= 70 ? lv / 2.3 : 30.4 + (lv - 70) * .25), a = d | 0; return REQ[a] * (REQ[a + 1] / REQ[a]) ** (d - a) };
    var stDrop = () => 1;
    function stMap(M) {         // 사냥 지도를 막 지도로: 보스 대신 정예 무리, 상자와 도둑 없음
        for (let m of M.rooms) { m.chest = 0; m.goblin = 0; m.waves = m.waves.map(w => w.filter(x => x !== "goblin")) } let A = STA[k.zone][k.act], c = L => L.map(w => [...w]); M.boss.waves = c(A.fin); M.last.waves = c(A.mid);
        // 꼭 들를 옆방: 막다른 방부터 고르고 큰길처럼 화살표와 자동 사냥이 찾아간다
        M.req = M.rooms.filter(m => m.kind === "side").sort((a, b) => a.links.length - b.links.length).slice(0, A.sd || 0).sort((a, b) => a.u - b.u); for (let m of M.req) m.main = 1; return M
    }
    var STGO = {fire: "꺼진 화로 3개 켜기", card: "초대장 3장 찾기", chain: "수문의 쇠사슬 3개 끊기", tea: "찻잎, 주전자, 불씨 찾기", oath: "맹세의 비석 3개 읽기"};
    var stHud = () => { let e = Dt("stq"); if (!k.story) return e.textContent = ""; let A = STA[k.zone][k.act], w = (k.poi || []).find(p => p.must && !p.done && p.room.clear); let L = (k.poi || []).filter(p => p.step), n = L.filter(p => p.done).length; let st = L.length && n < L.length && (!w || w.step) ? STGO[L[0].step] : ""; e.textContent = `${k.act + 1}막 · ${st ? st : w ? w.n + " 살펴보기" : k.stEnd ? "마을로 돌아간다" : stReady() ? "마지막 방으로 간다" : A.goal}${st ? ` (${n}/${L.length})` : ""}${k.car ? " · 병사를 업고 있다" : ""}` };
    async function stAct(z, a, wp = 0) {
        stHide(); Vm(); if (!k.story && !k.hd) k.hd = [k.zone, k.depth]; k.sp = ""; let first = k.mode !== "play"; k.story = 1; k.act = a; k.wp = wp; k.mt = -1; k.sd = 0; k.car = 0; k.sr = Math.max(40, Math.round(stPow(z) * STA[z][a].f)); k.sdd = 1; while (k.sdd < 60 && REQ[k.sdd + 1] <= k.sr) k.sdd++; k.zone = z; k.depth = a + 1; first && advSetAuto(!1); goFloor(a + 1)
    }
    function stFloor() {        // 막에 막 들어왔을 때 (Mm 끝)
        k.poi = []; k.stEnd = 0; k.stp = 0; stObj(); SOL.obj && (SOL.obj.visible = !1); WAL.m && (WAL.m.visible = !1); if (!k.story) return stHud(); let S = ST(), A = STA[k.zone][k.act], z = SZ[k.zone], old = S.act[z] > k.act, M = MAP.main;
        for (let p of A.poi) {
            if (p.if && !p.if()) continue; if (p.dia ? S.found.diaries.includes(p.dia) : p.id === "oil" ? S.flags.orenOil : p.wall ? S.rooms.includes("feast") : old && S.seenScenes.includes("poi_" + p.id)) continue;
            let R = MAP.req || [], m = p.sd !== void 0 ? R[p.sd] || M[1 + p.sd] : M[p.at < 0 ? M.length + p.at : p.at], q = p.at === 0 ? tn(m.r + 1.5, m.u + 3.2) : stSpot(m, p.wall ? .8 : .42), o = {...p, ...q, room: m, done: 0}; k.poi.push(o); if (p.statue) solOn(o); if (p.wall) walOn(o, m); if (p.brz || p.brk) objOn(o)
        }
        let wk = [k.zone, k.act, 0].join("_"); S.way.includes(wk) || S.way.push(wk);
        if (k.wp) { let i = M.length - 3; for (let m of MAP.rooms) if (m.kind !== "boss" && m !== M[M.length - 2]) m.clear = 1, m.seen = 1, m.known = 1; let a = M[Math.max(0, i)], p = tn(a.r, a.u - 1); T.x = p.x; T.z = p.z; k.room = a.id; qe.set(T.x, 0, T.z) }
        oo(A.n, `${k.act + 1}막. ${A.t}`, 2800); io("길을 따라가세요"); stHud(); stSave(); if (!S.seenScenes.includes("open" + k.zone + k.act)) da(1.6, () => stGo(() => stPlay(A.open(), null, {id: "open" + k.zone + k.act})))
    }
    var stSpot = (m, f) => { let c = tn(m.r, m.u); for (let i = 0; i < 140; i++) { let a = Ot(0, 6.28), p = tn(m.r + Math.cos(a) * m.R * f * (i > 60 ? .65 : 1), m.u + Math.sin(a) * m.R * f * (i > 60 ? .65 : 1)); if (f > .7 && i < 110 && p.x + p.z > c.x + c.z - 5) continue; if (fi(p.x, p.z) > 1.4 && $o.every(b => b.off || Math.hypot(b.x - p.x, b.z - p.z) > b.r + 1.6) && !m.links.some(n => { let L = MAP.rooms[n], d = Math.atan2(L.u - m.u, L.r - m.r); return f > .7 && Math.cos(a - d) > .6 })) return p } return tn(m.r, m.u) };
    // 화로와 쇠사슬: 막마다 새로 놓고 다음 막에 치운다
    var OBS = [], OBG = {};
    function stObj() { for (let m of OBS) Qe.remove(m); OBS.length = 0; k.lit = []; for (let i = jf.length - 1; i >= 0; i--) if (jf[i].fk) jf.splice(i, 1) }
    function objOn(o) {
        let c = 0x3a3440, key = o.brz ? "brz" : "brk"; if (!OBG[key]) OBG[key] = An(o.brz ? [Wo(.1, .24, 1, 0, .5, 0, c), Wo(.52, .26, .34, 0, 1.12, 0, c)] : [Wo(.42, .5, .5, 0, .25, 0, c), ...Array.from({length: 7}, (_, i) => mn(i % 2 ? .42 : .16, .5, i % 2 ? .16 : .42, 0, .7 + i * .42, 0, 0x6f8494))]);
        let m = new $t(OBG[key], WORLD.iron); m.castShadow = !0; m.position.set(o.x, 0, o.z); m.scale.setScalar(o.brz ? 1.25 : 1.15); Qe.add(m); OBS.push(m); o.m = m; o.c = {x: o.x, z: o.z, r: .6}; $o.push(o.c); if (o.brk) o.hit = 0, jf.push(o.jf = {fk: 1, m: {visible: !0}, on: !0, fuse: 0, x: o.x, z: o.z, c: {}})
    }
    function brkHit(o) {
        o.hit++; ee("stone"); ee("bone"); Rn(.35); Nt.chips(o.x, 1.4, o.z, 14, 0x9fc4da, 6, .2); Nt.spark(o.x, 1.4, o.z, {vy: 2, l: .4, s: .8, c: [1, 1.8, 2.6]}); if (o.hit < 3) { ro(o.x, 3, o.z, o.hit === 1 ? "금이 간다" : "거의 끊어졌다", "#bfe4ff", 1.2); return }
        o.jf.on = !1; o.c.off = !0; o.m.visible = !1; ee("boom"); Rn(.8); Nt.blast(o.x, o.z, 4, [.5, 1.4, 2.4], .7); o.done = 1; stFind(o)
    }
    // 살핀 뒤: 장면을 보여 주고, 덮치는 무리가 있으면 그 방을 다시 닫는다
    function stFind(o) {
        let L = o.step ? STEP[o.step].L()[Math.min(2, k.stp++)] : o.s(), id = "poi_" + o.id; if (o.brz) k.lit.push(o), ee("fire"), Nt.blast(o.x, o.z, 3, [2.4, 1.2, .3], .6);
        let go = () => { if (!stGo(() => stPlay(L, () => { if (o.id === "soldier") ST().flags.letter = !0; stHud(); stSave(); o.amb && stAmb(o) }, {id, bg: o.step && STEP[o.step].bg}))) da(.5, go) }; go()
    }
    function stAmb(o) { let m = o.room; m.waves = o.amb.map(w => [...w]); m.wave = 0; m.clear = 0; m.on = 1; LOCK = m; ee("omen"); Cn.mood(1); Rn(.5); oo("덮쳐 온다", "모두 쓰러뜨리면 길이 열립니다", 1900); wave(m) }
    // 마지막 방은 할 일을 다 해야 열린다
    var stReady = () => !k.story || (MAP.req || []).every(m => m.clear) && !(k.poi || []).some(o => o.must && !o.done);
    function stGate() {
        let B = MAP.boss; if (B.clear || B.on || stReady()) return; let L = MAP.last, a = Math.atan2(L.u - B.u, L.r - B.r), d = B.R + .4; if (Math.random() < .5) { let w = Ot(-3.4, 3.4), q = tn(B.r + Math.cos(a) * d - Math.sin(a) * w, B.u + Math.sin(a) * d + Math.cos(a) * w); Nt.spark(q.x, .1, q.z, {vy: Ot(2, 5), g: 0, l: .6, s: .8, sp: .3, c: Zn0().gate}) }
        let [r, u] = pa(T.x, T.z), e = Math.hypot(r - B.r, u - B.u); if (e > B.R + 1.6) return; let v = tn(B.r + (r - B.r) / (e || 1) * (B.R + 1.6), B.u + (u - B.u) / (e || 1) * (B.R + 1.6)); T.x = v.x; T.z = v.z; if (!(k.gtT > k.play)) { k.gtT = k.play + 4; ee("stone"); let p = (k.poi || []).find(o => o.must && !o.done); oo("문이 얼어붙어 있다", p ? `먼저 할 일: ${p.n}` : "아직 들르지 않은 방이 있습니다", 2200) }
    }
    // 이야기 속 이름 있는 상대
    function stMob(o) {
        o.fan = null; if (k.act === 2 && LOCK === MAP.boss && o.kind === "guard") { o.nm = "수문장 카렌"; o.fan = [-.42, 0, .42]; o.hp = o.max = o.max * 2.6 * (ST().choice.karen === "elia" ? .9 : 1) }
        if (k.act === 2 && o.el && (k.poi || []).some(p => p.id === "left" && p.done && p.room === LOCK)) o.nm = "두고 온 병사"
    }
    function stWave(m) { let A = STA[k.zone][k.act]; if (m === MAP.boss && A.cry) { oo(A.cry[m.wave], `${m.wave + 1} / ${A.cry.length}`, 2200); ee("fire"); let c = tn(m.r, m.u); for (let i = 0; i < 24; i++) Nt.spark(c.x + Ot(-.6, .6), .3, c.z + Ot(-.6, .6), {vy: Ot(2, 5), g: 0, l: 1.4, s: .6, c: [2.4, 1.6, .9]}) } }
    function stHalf() { let A = STA[k.zone][k.act]; if (!A.half || k.hf) return; k.hf = 1; let go = () => { if (!k.boss || !alive(k.boss)) return; if (!stGo(() => stPlay(A.half(), null, {id: "half" + k.zone + k.act}))) da(.4, go) }; da(1.5, go) }
    function stLoot(i) { let S = ST(), L = [advDrop("boss", 2), advDrop("boss", 1), ...bossRare()]; if (!S.flags.hgl) { S.flags.hgl = !0; if (DD() >= RARE && !L.some(x => x.q >= 3)) L.push(advMake(DD() * 2 + 1, 3)) } for (let x of L) Jr(x, i.x, i.z); for (let n = 0; n < 6; n++) Zn.push(ga({gold: gold(55)}, i.x, i.z)); Zn.push(ga({stone: 8}, i.x, i.z)); da(.9, () => { for (let n of Zn) n.mag = !0 }) }
    var stGo = f => k.mode === "play" && T.st !== "dead" && !SY ? (f(), !0) : !1;

    // 선 채로 언 병사
    var SOL = {obj: null}, WAL = {m: null, hit: 0};
    async function solOn(o) { try { if (!SOL.obj) { let M = await modelGet("c_dead"), a = new qo(...M); a.play("Unarmed_Idle"); a.update(.4); a.obj.traverse(m => { if (m.isMesh) { m.material = new Ne({color: 0x9fd4f2, emissive: 0x12405e, roughness: .18, metalness: .1, transparent: !0, opacity: .94}) } }); SOL.obj = a.obj; Qe.add(a.obj) } if (o.done || !k.poi.includes(o)) return; SOL.obj.scale.setScalar(1.05); SOL.obj.position.set(o.x, 0, o.z); SOL.obj.rotation.y = -2.35; SOL.obj.visible = !0; $o.push({x: o.x, z: o.z, r: .5}) } catch (e) { console.error(e) } }
    // 웃음소리가 나는 벽: 세 번 치면 무너진다
    function walOn(o, m) {
        if (!WAL.m) { let L = []; for (let i = 0; i < 14; i++) { let r = i / 4 | 0, c = i % 4; L.push(new Ai(.88, .74, .62 + Math.random() * .3).toNonIndexed().rotateZ(Ot(-.04, .04)).translate((c - 1.5) * .92 + (r % 2) * .3, .38 + r * .76, Ot(-.07, .07))) } WAL.m = new $t(An(L), grime(new Ne({color: 0x54697c, emissive: 0x1c0d02, roughness: .8}), ".5,.75,1.1", "wal")); WAL.m.castShadow = !0; Qe.add(WAL.m) }
        WAL.hit = 0; WAL.m.visible = !0; WAL.m.scale.setScalar(1.15); let c = tn(m.r, m.u); WAL.m.position.set(o.x, 0, o.z); WAL.m.rotation.y = Math.atan2(c.x - o.x, c.z - o.z); o.c = {x: o.x, z: o.z, r: 1.3}; $o.push(o.c); o.nx = Math.sin(WAL.m.rotation.y); o.nz = Math.cos(WAL.m.rotation.y); jf.push(o.jf = {m: {visible: !0}, on: !0, fuse: 0, x: o.x + o.nx * .4, z: o.z + o.nz * .4, c: {}})
    }
    function walHit(o) {
        WAL.hit++; ee("stone"); Rn(.35); Nt.chips(o.x + o.nx * .5, 1.2, o.z + o.nz * .5, 14, 0x8fb0c8, 5, .22); if (WAL.hit < 3) { ro(o.x, 2.6, o.z, WAL.hit === 1 ? "소리가 멎었다" : "금이 간다", "#ffe0b0", 1.2); return }
        o.done = 1; o.jf.on = !1; o.c.off = !0; WAL.m.visible = !1; ee("boom"); Rn(1); Nt.blast(o.x, o.z, 5, [1.2, .8, .3], .7); for (let j = 0; j < 4; j++) Nt.chips(o.x, .5 + j * .7, o.z, 14, 0x7f9cb2, 7, .34); da(1, () => stGo(() => stPlay([{fx: "dark"}, {look: "feast"}], () => stToast("비밀의 방 「얼어붙은 잔칫상」을 찾았습니다"), {bg: "bg_s2", air: "snow"})))
    }
    // 매 프레임: 살피는 곳 빛, 다가가면 장면
    var stLa = 0;
    function stTick(i) {
        if (!k.story || !k.poi) return; let near = null; stGate(); for (let o of k.lit || []) if (Math.random() < i * 26) Nt.spark(o.x + Ot(-.3, .3), 1.6, o.z + Ot(-.3, .3), {vy: Ot(1.5, 3.4), g: 0, l: .7, s: .5, c: [2.6, 1.1, .2]});
        for (let o of k.poi) {
            if (o.done) continue; let d = Math.hypot(o.x - T.x, o.z - T.z); if (o.wall) { if (o.jf.fuse) { o.jf.fuse = 0; if (!(o.cd > k.play)) o.cd = k.play + .35, walHit(o); if (o.done) continue } if ((stLa -= i) < 0) { stLa = Ot(.9, 1.5); WAL.hit || stFeast(po(1 - (d - 3) / 26, 0, 1) ** 2 * .8) } if (d < 9 && Math.random() < i * 9) Nt.spark(o.x + o.nx * .5 + Ot(-1.4, 1.4) * o.nz, Ot(.2, 2.8), o.z + o.nz * .5 - Ot(-1.4, 1.4) * o.nx, {vy: .3, g: 0, l: 1.1, s: .12, c: [2.4, 1.3, .35]}); if (d < 6 && !o.sd && !LOCK) { o.sd = 1; io("벽 너머에서 웃음소리가 난다. 벽을 쳐 보자"); stToast("벽 너머에서 웃음소리가 난다") } continue }
            if (o.brk && o.jf.fuse) { o.jf.fuse = 0; if (o.room.clear && !LOCK && !(o.cd > k.play)) { o.cd = k.play + .35; brkHit(o); if (o.done) continue } } if (!o.room.clear) continue; if (o.brk && !LOCK && AD.auto && d < 2.6 && !(o.cd > k.play)) { o.cd = k.play + .6; brkHit(o); if (o.done) continue } if (o.brk && d < 5 && !o.sd && !LOCK) { o.sd = 1; io("쇠사슬을 세 번 쳐서 끊으세요") } if ((o.t = (o.t || 0) - i) < 0) { o.t = 1; Nt.blast(o.x, o.z, 1.7, [1.7, 1.3, .4], .95) } if (Math.random() < i * 16) Nt.spark(o.x + Ot(-.4, .4), Ot(0, .5), o.z + Ot(-.4, .4), {vy: Ot(1.4, 3), g: 0, l: 1.2, s: .12, c: [2.2, 1.7, .5]}); if (d < 2.3 && !LOCK && !o.brk) near = o
        }
        if (near && stGo(() => { })) { let o = near; o.done = 1; if (o.dia) { ST().found.diaries.push(o.dia); stPlay([`|${josa(o.n, "을", "를")} 주웠다.`, `|「${STDIA[o.dia][0]}」\n${STDIA[o.dia][1]}`], () => stToast(`일기 조각 ${ST().found.diaries.length}/20`)) } else stFind(o) }
    }
    // 자동 사냥과 화살표가 갈 곳: 치운 방의 살필 곳을 먼저 들른다
    var stWay = () => { if (!k.story || LOCK) return null; let L = (k.poi || []).filter(o => o.must && !o.done && o.room.clear); if (!L.length) return null; L.sort((a, b) => qn(a, T) - qn(b, T)); let o = L[0], p = MAP.rooms[k.room] === o.room ? null : mapPath(k.room, m => m === o.room); return p ? wayTo(MAP.rooms[p[0]]) : {x: o.x, z: o.z} };
    function stEnter(m) { if (k.story && m.kind === "boss") { let L = STA[k.zone][k.act].last; io("마지막 방입니다"); oo(L[0], L[1], 2600); fxFlash("#bfe4ff"); buzz(80); k.hf = 0; let A = STA[k.zone][k.act], id = "meet" + k.zone + k.act; if (A.meet && k.mt !== k.act) { k.mt = k.act; stGo(() => stPlay(A.meet(), null, {id})) } } if (k.story && m.kind === "mid") { oo(STA[k.zone][k.act].pl[1], "여기까지 오면 지도에 표시됩니다", 2200) } }
    function stClear(m) {
        if (!k.story) return; let S = ST(), z = k.zone, A = STA[z][k.act], id = z + k.act; if (m.kind === "mid") { let w = [z, k.act, 1].join("_"); if (!S.way.includes(w)) S.way.push(w), stToast("지도에 새 지점이 켜졌습니다"), stSave(); if (k.car) { k.car = 0; S.flags.safe = !0; da(1.2, () => stGo(() => stPlay(A.safe(), () => { stHud(); stToast("병사를 안뜰까지 데려다주었습니다"); stSave() }))) } if (A.rise && !S.seenScenes.includes("rise" + id)) { let go = n => da(n, () => stGo(() => stPlay(A.rise(), null, {id: "rise" + id})) || T.st === "dead" || go(.6)); go(1.4) } } stHud(); if (m.kind === "start" && k.poi.some(o => o.at === 0 && !o.done)) io("빛나는 곳을 살펴보세요"); if (m.kind !== "boss") return;
        k.stEnd = 1; stHud(); io("이야기가 이어집니다"); fxFlash("#fff"); ee("legend"); let fin = () => { for (let n of Zn) n.mag = !0; da(k.act === 4 ? 4.2 : 1.6, () => { if (!stGo(() => stPlay(A.end(), () => stDone(z, k.act), {id: "end" + id}))) fin() }) }; fin()
    }
    function stDone(z, a) {
        let S = ST(), q = SZ[z], first = S.act[q] <= a; S.act[q] = Math.max(S.act[q], a + 1); SC.e.best[q] = Math.max(SC.e.best[q], a + 1); S.stageOrder.includes(q) || S.stageOrder.push(q); if (a === 4) S.relics[q] = !0; if (first) stReward(z + a, [{g: 800, s: 15, t: "편지를 가져다준 사람에게."}, {g: 1500, s: 25, t: "성채에서 돌아온 사람에게. 마을 사람들이 모았습니다."}, {g: 2500, s: 35, t: "수문이 열린 날. 마을에 물이 다시 흐릅니다."}, {g: 3500, s: 45, t: "차 한 잔 값. 보낸 사람 이름은 없습니다."}, {g: 6000, s: 80, t: "성문이 닫혔습니다. 이제 아무도 춥지 않을 겁니다."}][a]);
        stSave(); advSave(); goHome(); actWin(z, a, first)
    }
    // 보상은 사냥 저장을 직접 고치지 않고 우편함으로 보낸다. 같은 보상은 한 번만
    function stReward(id, r) { let S = ST(), n = T.cls + "_" + id; if (S.rewardsSent.includes(n)) return; S.rewardsSent.push(n); AD.mail.n = (AD.mail.n || []).concat({id: n, f: "마지막 마을", ...r}).slice(-30) }
    var stSd = 0;
    function stDead() {         // 세 번 지면 쉽게 할지 묻는다
        k.sd = (k.sd || 0) + 1; let up = () => k.mode === "dead" && Dt("rev").click(); if (k.sd % 3) { AD.auto && setTimeout(up, 1600); return } setTimeout(() => { if (k.mode !== "dead" || SY) return; stPlay(["|조금 쉽게 할까요? 이야기는 그대로입니다.", {ask: [["쉽게 한다", () => { k.sr = Math.round(k.sr * .72); let E = SZ[k.zone] + "E", P = ST().power; P[E] = Math.max(25, Math.round((P[E] || 100) * .72)); return [] }], ["이대로 한다", []]]}], up, {bg: "bg_s1", air: "snow"}) }, 900)
    }
    function stLeave() { if (!k.hd) return; k.story = 0; k.sp = ""; k.sr = 0; k.car = 0; stObj(); k.poi = []; SOL.obj && (SOL.obj.visible = !1); WAL.m && (WAL.m.visible = !1); let [z, d] = k.hd; k.hd = null; k.zone = z; k.depth = d; stHud(); ZL.cur !== z && zoneSet(z).catch(e => console.error(e)) }

    /* ----- 마을 ----- */
    var stOn = 0;               // 마을 화면을 보고 있는가
    function stOpen() { Cn.start(); stOn = 1; if (ST().on) return stTown(); stBell(); stPlay(ST_OPEN(), () => { ST().on = 1; stSave(); stTown() }, {id: "open"}) }
    function stSpecial(n) {
        let S = ST(), f = S.flags, c = S.choice; if (n === "orn") { if (f.letter && !c.letter) return [ST_LETTER()]; if (c.letter === "hidden" && S.act.ice >= 2 && !f.orenLie) return [ST_HIDDEN()]; if (c.letter && !f.orenAsk) return [ST_OIL()]; if (f.orenOil === !0) return [ST_OIL2()] }
        if (n === "sil" && S.relics.ice && !c.sillaWill) return [ST_WILL()]; if (n === "mor" && S.found.shards.length && !f.shardMor) return [ST_SHARD(), () => { f.shardMor = !0 }]; return null
    }
    var stNew = n => !!stSpecial(n) || ST().told[n] !== stN() + 1;
    function stTalk(n) { ee("click"); let sp = stSpecial(n), S = ST(), L = sp ? sp[0] : STALK[n][Math.min(stN(), STALK[n].length - 1)]; if (typeof L === "function") L = L(); if (!sp) S.told[n] = stN() + 1; let old = !sp && S.seenScenes.includes(`talk_${n}${stN()}`), to = 0, SHP = {mor: ["장비를 강화한다", "bag", old ? "mor|벼릴 게 있나?" : "mor|그래서, 벼릴 건 있나?"], sil: ["물건을 본다", "shop", old ? "sil|어서 와요. 필요한 게 있어요?" : "sil|물건도 보고 가요."]}[n]; if (SHP) { let L0 = [...L]; L = old ? [SHP[2], {ask: [[SHP[0], () => { to = SHP[1]; return [] }], ["이야기를 다시 듣는다", L0], ["돌아간다", []]]}] : [...L0, SHP[2], {ask: [[SHP[0], () => { to = SHP[1]; return [] }], ["돌아간다", []]]}] } stPlay(L, () => { sp && sp[1] && sp[1](); stSave(); if (to) { stHide(); return openTab(to) } stTown() }, {bg: "bg_v", air: n === "mor" ? "ember" : "ash", id: sp ? null : `talk_${n}${stN()}`}) }
    var stHide = () => Dt("stn").hidden = !0;
    // 지금 할 일 하나: 마을에서든 메뉴에서든 이것만 보면 된다
    function stNext1() { let S = ST(), f = S.flags, a = S.act.ice; if (f.letter && !S.choice.letter) return {t: "묘지기 오른에게 편지를 전하세요", b: "오른 만나기", x: "orn"}; if (a < STA.c.length) return {t: `서리의 성채 ${a + 1}막 「${STA.c[a].n}」`, b: "들어가기", h: `c.${a}.0`}; if (!S.choice.sillaWill) return {t: "실라에게 하르겐의 마지막 말을 전하세요", b: "실라 만나기", x: "sil"}; if (f.orenOil === !0) return {t: "오른에게 등불 기름을 가져다주세요", b: "오른 만나기", x: "orn"}; if (f.orenAsk && !f.orenOil) return {t: "2막 창고에서 등불 기름을 찾으세요", b: "바로 가기", h: "c.1.0"}; if (!S.rooms.includes("feast")) return {t: "2막 벽 너머 웃음소리를 찾아보세요", b: "바로 가기", h: "c.1.0"}; return null }
    var stMark = (z, a, w) => { let f = ST().flags; return z === "c" && a === 1 && w === 0 && ST().act.ice >= 1 && (f.orenAsk && !f.orenOil || ST().act.ice > 1 && !ST().rooms.includes("feast")) };
    function stMapH() {         // 지도: 막마다 입구와 안쪽 두 지점
        let S = ST(), dot = (z, a, w) => { let on = S.way.includes([z, a, w].join("_")), now = !w && S.act[SZ[z]] === a, ok = on || now; let P = STA[z][a].pl; return `<button class="${ok ? "on" : ""}${now ? " now" : ""}" ${ok ? `data-h="${z}.${a}.${w}"` : "disabled"}>${stMark(z, a, w) ? "<u>!</u>" : ""}<i></i><small>${ok ? P[w] : "?"}</small></button>` };
        return Object.keys(STG).map(z => { let G = STG[z], L = STA[z]; if (!L) return `<div class="mp off" style="background-image:url(${aURL("bg_" + z + "0")})"><b>${G.n}</b><small>다음 이야기에서 열립니다</small></div>`; return `<div class="mp" style="background-image:url(${aURL("bg_" + z + "0")})"><b>${G.n} <em>${S.act[SZ[z]]}/5막</em></b><div class="mpl">${L.map((A, a) => `<div><span>${a + 1}막<br>${S.act[SZ[z]] >= a ? A.n : "?"}</span>${dot(z, a, 0)}${dot(z, a, 1)}</div>`).join("")}</div></div>` }).join("")
    }
    // 장소표: 퀘스트에서 이름으로 부를 수 있게 열쇠를 붙여 둔다. stPlace("tea") -> {z, a, w, n}
    var PLACE = {gate: ["c", 0, 0], yard: ["c", 0, 1], hall: ["c", 1, 0], court: ["c", 1, 1], sluice: ["c", 2, 0], spear: ["c", 2, 1], tea: ["c", 3, 0], study: ["c", 3, 1], oath: ["c", 4, 0], throne: ["c", 4, 1]},
        stPlace = id => { let [z, a, w] = PLACE[id]; return {z, a, w, n: STA[z][a].n, p: STA[z][a].pl[w], h: [z, a, w].join("."), on: ST().way.includes([z, a, w].join("_"))} };
    function stTown() {
        if (k.mode !== "menu") return; stOn = 1; let S = ST(), N = Dt("stn"), q = stNext1(), top = N.hidden ? 0 : N.scrollTop; N.hidden = !1; stSave();
        let bust = z => `<button data-s="${z}" class="${S.relics[SZ[z]] ? "on" : ""}" style="background-image:url(${aURL("b_" + z)})"><i>${STB[z]}</i></button>`;
        N.innerHTML = `<div class="sth" style="background-image:linear-gradient(#0d060522,#0d0605 96%),url(${aURL("bg_v")})"><h2>마지막 마을</h2><p>${advEsc(AD.name)} · ${CLS[T.cls].n} · 유물 ${stRel()}/4</p></div><div class="stb">${q ? `<div class="nxt"><span><small>지금 할 일</small><b>${q.t}</b></span><button class="btn" ${q.h ? `data-h="${q.h}"` : `data-t="${q.x}"`}>${q.b}</button></div>` : '<div class="nxt"><span><small>지금 할 일</small><b>서리의 성채를 끝냈습니다. 화염의 심연은 다음에 이어집니다</b></span></div>'}<h3>마을 사람들</h3><div class="snp">${Object.keys(STJ).map(n => `<button data-t="${n}"><span><img src="${aURL(STW[n][1])}" alt=""></span>${stNew(n) ? "<u>!</u>" : ""}<b>${STW[n][0]}</b><small>${STJ[n]}</small></button>`).join("")}</div><h3>지도</h3><div class="mps">${stMapH()}</div><h3>광장</h3><div class="sst">${Object.keys(STB).map(bust).join("")}<button data-s="me" class="me"><i>빈 자리</i></button></div><div class="stz"><button class="btn q" data-x="well">우물</button><button class="btn q" data-x="dia">일기 ${S.found.diaries.length}/20</button><button class="btn q" data-x="rm">비밀의 방 ${S.rooms.length}/8</button><button class="btn q" data-x="bag">가방</button><button class="btn q" data-x="mail">우편함${mailN() ? ` <u>${mailN()}</u>` : ""}</button></div></div>`; N.scrollTop = top
    }
    function stList(t, H) { let N = Dt("stn"); N.innerHTML = `<div class="stb stl"><div class="hd"><h2>${t}</h2><i data-x="town" hidden></i></div>${H}</div>`; N.scrollTop = 0 }
    Dt("stn").addEventListener("click", e => {
        let b = e.target.closest("button"); if (!b || SY) return; let d = b.dataset, S = ST(); if (d.t) return stTalk(d.t); if (d.h) { ee("click"); let [z, a, w] = d.h.split("."); return stAct(z, +a, +w) } ee("click");
        if (d.s) return stPlay(d.s === "me" ? ST_EMPTY() : [d.s === "c" && S.relics.ice ? ST_CRACK : ST_STATUE[d.s]], stTown, {bg: "bg_v", air: "ash"}); if (d.x === "well") return stPlay(ST_WELL(), stTown, {bg: "bg_v", air: "ash"});
        if (d.x === "town") return stTown(); if (d.x === "out") { stHide(); stOn = 0; return advMenu("chal") } if (d.x === "bag") { stHide(); return advOpen() } if (d.x === "mail") { stHide(); stOn = 0; return advMenu("mail") }
        if (d.x === "dia") return stList("일기 조각", S.found.diaries.map(x => STDIA[x] ? `<div class="dy"><b>${STDIA[x][0]}</b><p>${STDIA[x][1]}</p></div>` : "").join("") || '<p class="none">아직 찾지 못했습니다. 막마다 하나씩 있습니다.</p>');
        if (d.x === "rm") stList("비밀의 방", `<div class="rms">${Array.from({length: 8}, (_, i) => { let r = Object.keys(STR)[i]; return r && S.rooms.includes(r) ? `<div style="background-image:url(${aURL("rm_" + r)})"><b>${STR[r].n}</b></div>` : '<div class="no"><b>?</b></div>' }).join("")}</div>`)
    });

    /* ----- 사냥 중 메뉴: 첫 화면에 있던 것을 여기서 바로 ----- */
    document.body.insertAdjacentHTML("beforeend", '<div id="qm" hidden role="dialog" aria-label="메뉴"></div>'); var qmP = "";
    function qmOpen() {
        if (k.mode !== "play" || T.st === "dead" || SY) return; ae.x = ae.y = 0; ae.atk = !1; Um(); es(); qmP = k.mode; k.mode = "qm"; ee("click"); let z0 = k.hd ? k.hd[0] : k.zone, mail = (AD.mail.n || []).length;
        Dt("qm").innerHTML = `<div class="qmb"><button class="btn big" data-q="back">계속하기</button><h4>모드</h4><div class="r2"><button class="btn q${k.story ? " on" : ""}" data-q="story"><b>스토리 모드</b><small>마을 · 지도 · 퀘스트</small></button><button class="btn q${k.story ? "" : " on"}" data-q="trial"><b>시련 모드</b><small>${STG[z0].n}</small></button></div><h4>시련 무대 바꾸기</h4><div class="qz">${ZK.map(z => `<button class="z${z}${!k.story && z === k.zone ? " on" : ""}" data-qz="${z}"><b>${STG[z].s}</b><small>${z === z0 && !k.story ? k.depth : AD.dp[z] || 1}층</small></button>`).join("")}</div><h4>캐릭터 바꾸기</h4><div class="qc">${RING.map(c => `<button class="${c === T.cls ? "on" : ""}" data-qc="${c}"><img src="${aURL("h_" + c)}" alt=""><span><b>${CLS[c].n}</b><small>${clsLv(c) ? "레벨 " + clsLv(c) : "새로 시작"}</small></span></button>`).join("")}</div><div class="qr"><button class="btn q" data-q="mail">우편함 · 선물${mail ? ` <u>${mail}</u>` : ""}</button><button class="btn q" data-q="bag">가방 · 설정</button><button class="btn q" data-q="snd">소리 ${Cn.on ? "끄기" : "켜기"}</button><button class="btn q" data-q="home">나가기 · 모드 고르기</button></div></div>`; Dt("qm").hidden = !1
    }
    var qmS = null, qmClose = () => { Dt("qm").hidden = !0; if (k.mode === "qm") k.mode = qmP };
    Dt("qm").addEventListener("click", async e => {
        let b = e.target.closest("button"); if (!b) { e.target.id === "qm" && qmClose(); return } let d = b.dataset, q = d.q; ee("click"); if (q === "yes") d = qmS, q = d.q; else if ((d.qz && (k.story || d.qz !== k.zone) || d.qc && d.qc !== T.cls || q === "trial" && k.story || ["story", "home", "mail"].includes(q)) && k.kills > 0 && !k.stEnd && k.sp !== "tr") { qmS = {...d}; Dt("qm").innerHTML = `<div class="qmb ask"><h3>지금 나갈까요?</h3><p>${k.story ? "이 막은" : "이 층은"} 처음부터 다시 해야 합니다. 얻은 장비와 금화, 경험치는 그대로입니다.</p><button class="btn big" data-q="back">계속 싸우기</button><button class="btn q" data-q="yes">나가기</button></div>`; return } qmClose(); if (q === "back") return; if (q === "bag") return advOpen(); if (q === "snd") { Dt("sndB").click(); return qmOpen() }
        if (d.qz) { if (!k.story && d.qz === k.zone) return; goHome(1); zonePick(d.qz); advSave(); return trialGo() }
        if (d.qc) { if (d.qc === T.cls) return; goHome(1); swapCls(d.qc); return }
        if (q === "trial") { if (!k.story) return; goHome(1); return trialGo() } if (q === "story") { goHome(1); return stOpen() } goHome(1); if (q === "mail") advMenu("mail")
    });
    Dt("qmB").onclick = qmOpen;
    /* ----- 전체 화면: 끄라고 한 적이 없으면 어디를 누르든 다시 켠다 ----- */
    var fsApp = () => matchMedia("(display-mode: fullscreen)").matches && !Qg() || navigator.standalone === !0, fsOff = () => advLS.get("adv1_fs") === "0", fsBad = 0, fsT = -1e3,
        fsUI = () => { let h = !_c || !!Qg() || fsApp(); Dt("fsB").hidden = h; Dt("fsM").hidden = h },
        fsGo = () => { if (!_c || Qg() || fsApp() || performance.now() - fsT < 700) return; fsT = performance.now(); try { let t = _c.call(Tc, {navigationUI: "hide"}); t && t.catch && t.catch(() => { if (++fsBad === 2) { let kt = /KAKAOTALK/i.test(navigator.userAgent); stToast(kt ? "카톡 안에서는 전체 화면이 안 됩니다. 크롬으로 엽니다" : "이 브라우저는 전체 화면을 막습니다. 크롬으로 열어 주세요"); if (kt) setTimeout(() => location.href = "kakaotalk://web/openExternal?url=" + encodeURIComponent(location.href), 1200) } }) } catch { } },
        fsSet = v => { advLS.set("adv1_fs", v ? "1" : "0"); if (v) fsGo(); else if (Qg()) Vm(!0) };
    AD.fs = fsOff() ? 0 : 1; Dt("fsM").onclick = () => fsSet(!0);
    document.addEventListener("click", e => { if (fsOff() || Qg() || e.target.closest("input,textarea,select,#fsB,#fsM") || /INPUT|TEXTAREA/.test((document.activeElement || {}).tagName || "")) return; fsGo() }, !0);
    for (let t of ["fullscreenchange", "webkitfullscreenchange"]) document.addEventListener(t, () => { fsUI(); setTimeout(fsUI, 400) }); fsUI();
