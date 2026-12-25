    /* ===== 화면 효과 더하기 =====
       AD.fx: 0 적게, 1 보통, 2 가득. 느린 폰에서는 fxLow 가 저절로 한 단계 낮춘다 */
    var fxLow = 0, FXQ = () => Math.max(0, (AD.fx ?? 2) - fxLow), FX = {st: 0, w: 0, g: 0, n: 0, t: 0, h: 0, lx: 0, lz: 0, side: 1, k: 0};
    document.body.insertAdjacentHTML("beforeend", '<div id="fxB"></div><div id="fxI"><div><img alt=""></div><b></b><i></i></div><div id="fxC"></div><div id="fxW"></div>');
    var fxCls = (id, c, ms) => { let e = Dt(id); e.classList.remove(c); e.offsetWidth; e.classList.add(c); clearTimeout(e.fxT); e.fxT = setTimeout(() => e.classList.remove(c), ms) },
        fxFlash = (c, ms = 600) => { if (!FXQ() || AD.calm) return; let e = Dt("fxW"); e.style.background = c; fxCls("fxW", "on", ms) };
    var FXC = {c: [.6, 1.6, 2.6], f: [2.6, .8, .12], l: [1.5, 1.3, 2.8], p: [.6, 2.1, .25]};

    // 층에 들어설 때: 그 구간 그림이 잠깐 화면을 덮었다가 걷힌다
    function fxFloor() { FX.n = 0; Dt("fxC").className = ""; fxLow && (fxLow = 0); if (!FXQ()) return; let e = Dt("fxB"); e.style.backgroundImage = `url(${aURL(k.story ? STA[k.zone][k.act].bg : `bg_${k.zone}${dBand(k.depth || 1)}`)})`; fxCls("fxB", "on", 2300) }
    // 보스 등장: 위아래 검은 띠와 초상
    function fxBoss(o) { if (!FXQ()) return; let I = Dt("fxI"); I.querySelector("img").src = aURL("b_" + k.zone); I.querySelector("b").textContent = o.nm; I.querySelector("i").textContent = k.story ? `${Zn0().n}의 주인` : `${Zn0().n} ${k.depth}층의 주인`; I.className = "x" + k.zone; Dt("msg").className = ""; fxCls("fxI", "on", 2700); fxFlash({c: "#bfe4ff", f: "#ff9a4a", l: "#e2dcff", p: "#b8f060"}[k.zone]); let c = FXC[k.zone]; for (let j = 0; j < 4; j++) da(.18 * j, () => Nt.blast(o.x, o.z, 3 + j * 3, c.map(v => v * .24), .8)); if (k.zone === "l") for (let j = 0; j < 5; j++) da(.15 * j, () => fxBolt(o.x + Ot(-5, 5), o.z + Ot(-5, 5))) }
    function fxRage() { fxFlash("#ff2a10", 500); let o = k.boss; if (!o) return; for (let j = 0; j < 14; j++) { let a = j / 14 * 6.283; Nt.crack(o.x + Math.cos(a) * 5, o.z + Math.sin(a) * 5, 1.6) } }
    function fxBossDead(o) { fxFlash("#fff", 900); let c = FXC[k.zone]; for (let j = 0; j < 6; j++) da(.09 * j, () => Nt.blast(o.x, o.z, 3 + j * 3, c.map(v => v * .32), .9)); FXQ() > 1 && da(.2, () => { for (let j = 0; j < 90; j++) Nt.spark(o.x + Ot(-2, 2), Ot(0, 5), o.z + Ot(-2, 2), {vy: Ot(2, 9), g: -.6, l: 2.2, s: .2, c}) }) }
    var fxBolt = (x, z) => { AD.bolts.push({a: [x + Ot(-2, 2), 13, z + Ot(-2, 2)], b: [x, .1, z], l: .22, c: "#d8ceff"}); Nt.blast(x, z, 1.8, [1.6, 1.4, 3], .35); Nt.burst(x, .3, z, 8, {sp: 6, up: 1.4, l: .35, s: .15, c: [1.8, 1.6, 3]}) };

    // 처치: 무대마다 부서지는 모양이 다르다 + 연속 처치
    function fxKill(i) {
        let q = FXQ(); FX.n = FX.t > 0 ? FX.n + 1 : 1; FX.t = 2.6; if (FX.n >= 5 && q) { let e = Dt("fxC"); e.innerHTML = `<b>${FX.n}</b> 연속 처치`; e.style.setProperty("--s", Math.min(1.5, 1 + FX.n / 60)); fxCls("fxC", "on", 1700); if (FX.n % 25 === 0) { Nt.blast(T.x, T.z, 8, FXC[k.zone], .8); ee("level"); Rn(.35) } } if (!q || i.kind === "boss") return;
        let z = k.zone, m = i.k.big ? 2.2 : 1, y = 1;
        if (z === "c") { Nt.chips(i.x, y, i.z, 5 * m * q | 0, 0xa8e0ff, 6, .16); Nt.burst(i.x, y, i.z, 6 * q, {sp: 3, up: .8, l: .9, g: -1, s: .22, c: [.7, 1.1, 1.5]}) }
        if (z === "f") { Nt.crack(i.x, i.z, 1.1 * m, 1.8); for (let j = 0; j < 7 * q; j++) Nt.spark(i.x + Ot(-.4, .4), Ot(.1, 1.2), i.z + Ot(-.4, .4), {vy: Ot(1.5, 4.5), g: .4, l: 1.1, s: .15, c: [2.6, .9, .15]}) }
        if (z === "l") { Nt.blast(i.x, i.z, 1.5 * m, [1.3, 1.2, 2.8], .3); if (Math.random() < .35 * q) fxBolt(i.x, i.z) }
        if (z === "p") { Nt.blast(i.x, i.z, 1.4 * m, [.4, 1.7, .2], .6); Nt.burst(i.x, .6, i.z, 6 * q, {sp: 2, up: 1.4, l: 1.4, g: -.4, s: .28, c: [.35, 1.1, .15]}) }
    }

    // 구간별 날씨 · 발자국 · 낮은 생명력 심장 소리
    function fxAir(i, S) {
        let q = FXQ(), z = k.zone, b = dBand(k.depth || 1), R = 13, P = () => [qe.x + Ot(-R, R), qe.z + Ot(-R, R)]; FX.t -= i; if (!q) return;
        if (z === "c" && b) { FX.g += i; let gust = Math.sin(FX.g * .7) > .35 ? 1 : .25; if (Math.random() < i * 26 * b * q * gust) { let [x, y] = P(); Nt.spark(x + 6, Ot(.3, 5), y, {vx: Ot(-11, -7), vz: Ot(-1, 1), vy: -.8, g: 0, dr: 0, l: 1.6, s: Ot(.05, .1), c: [1.1, 1.3, 1.5]}) } if (Math.random() < i * 1.6 * q * gust) { let [x, y] = P(); Nt.spark(x + 5, .25, y, {vx: -5, g: 0, dr: 0, l: 2.4, s: 2.4, c: [.05, .065, .085]}) } }
        if (z === "f") { if (Math.random() < i * 12 * q) { let [x, y] = P(); Nt.spark(x, Ot(4, 8), y, {vx: Ot(-.6, .6), vy: Ot(-1.3, -.6), g: 0, dr: 0, l: 5, s: .07, c: [.42, .36, .34]}) } if (b && k.mode === "play" && (FX.w -= i) < 0) { FX.w = Ot(2, 5) / b; let [x, y] = P(); Nt.crack(x, y, 1.5, 1.6); for (let j = 0; j < 14 * q; j++) Nt.spark(x + Ot(-.3, .3), .1, y + Ot(-.3, .3), {vy: Ot(4, 9), vx: Ot(-1.2, 1.2), vz: Ot(-1.2, 1.2), g: -9, l: 1.1, s: .2, c: [2.8, .9, .1]}) } }
        if (z === "l") { for (let j = 0; j < q; j++) if (Math.random() < i * 15) { let [x, y] = P(); Nt.spark(x, .1, y, {vy: 1.6, sp: 1, g: -6, l: .28, s: .06, c: [.8, .9, 1.4]}) } if (k.mode === "play" && (FX.w -= i) < 0) { FX.w = Ot(3, 8) / (1 + b * .5); let [x, y] = P(); Math.hypot(x - T.x, y - T.z) > 4 && fxBolt(x, y) } }
        if (z === "p") { if (Math.random() < i * 1.7 * q) { let [x, y] = P(); Nt.spark(x, .4, y, {vx: Ot(-.4, .4), vy: .06, g: 0, dr: 0, l: 5, s: Ot(2.4, 3.8), c: [.035, .065, .02]}) } if (Math.random() < i * 5 * q) { let [x, y] = P(); Nt.spark(x, Ot(.5, 2.2), y, {vx: Ot(-.8, .8), vz: Ot(-.8, .8), vy: Ot(-.2, .3), g: 0, dr: .2, l: 2.6, s: .13, c: [1.5, 2.2, .3]}) } if (b && Math.random() < i * 1.2) { let [x, y] = P(); Nt.blast(x, y, .7, [.25, .9, .12], .8) } }
        if (k.mode !== "play") return; let d = Math.hypot(T.x - FX.lx, T.z - FX.lz);
        if (d > 5) FX.lx = T.x, FX.lz = T.z; else if (d > .95) { FX.lx = T.x; FX.lz = T.z; FX.side = -FX.side; let x = T.x + Math.cos(T.face) * .2 * FX.side, y = T.z - Math.sin(T.face) * .2 * FX.side; if (z === "l" || z === "p") Nt.blast(x, y, .62, z === "l" ? [.3, .32, .6] : [.14, .42, .08], .6); else for (let j = 0; j < 3 * q; j++) Nt.spark(x, .08, y, z === "c" ? {sp: .9, vy: .7, g: -1.6, l: .6, s: .16, c: [.42, .5, .6]} : {sp: .7, vy: .9, g: -.6, l: .7, s: .1, c: [1.5, .45, .08]}) }
        if (T.hp > 0 && T.hp < ne.hp * .28 && T.st !== "dead") { if ((FX.h -= i) < 0) FX.h = 1.9, stHeart() }
    }

    // 에픽·세트: 얇은 띠 1.5초 (화면을 가리지 않는다)
    document.body.insertAdjacentHTML("beforeend", '<div id="fxD"></div>');
    function fxDrop(t, c) { let e = Dt("fxD"); e.innerHTML = `<small>${t.q === 4 ? "세트" : t.an ? "고대 에픽" : "에픽"}</small><b>${t.n}</b>`; e.style.setProperty("--c", c); fxCls("fxD", "on", 1500); buzz(60) }
    // 5·10·15·20층 첫 클리어 선물 (우편함으로, 무대와 층마다 한 번)
    function firstClear() { let d = k.depth, id = `fc_${k.zone}${d}`; if (k.story || ![5, 10, 15, 20, 25, 30].includes(d) || AD.mail.r.includes(id)) return; AD.mail.r.push(id); AD.mail.n = (AD.mail.n || []).concat({id, f: `${Zn0().s} ${d}층 첫 정복`, t: "", g: d * 300, s: d * 6}).slice(-30); da(5, () => stToast("첫 정복 선물이 우편함에 왔습니다")) }
