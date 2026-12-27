// 시험판 전용: 한 층의 벌이와, 에픽·세트 효과가 전투력 숫자만큼 센지 잰다
// econ(직업, [[무대, 층]...], 판수) -> window.EC   eff(직업, 무대, 층, 초) -> window.EF
window.EC = []; window.EF = [];
const tk = () => new Promise(r => { const c = new MessageChannel(); c.port1.onmessage = () => r(); c.port2.postMessage(0) });
window.econ = async (c, L, n) => {
    for (const [z, d] of L) for (let j = 0; j < n; j++) {
        const A = __adv, k = A.k, T = A.T; fit(z, d, c); T.bag.length = 0; A.AD.equip = 0; A.AD.sell = 0; A.AD.pick = 0; A.AD.stone = 0; A.AD.gem = {}; A.AD.eggs = []; k.gold = 0; const lv0 = T.lv;
        const best0 = A.advBestEq; A.advBestEq = null; const r = await simFloor(z, d, 1500); A.advBestEq = best0;
        const q = [0, 0, 0, 0, 0]; for (const x of T.bag) q[x.q]++;
        EC.push({c, z, d, sec: r.sec, dead: r.dead, end: r.end, kills: r.kills, gold: k.gold, stone: A.AD.stone, gem: Object.entries(A.AD.gem).reduce((a, [g, v]) => a + v * 3 ** (g.slice(1) - 1), 0), egg: A.AD.eggs.length, q, lvs: [...new Set(T.bag.map(x => x.lv))].sort((a, b) => a - b), lv: lv0 + '>' + T.lv})
    } window.ecDone = 1
};
// 죽지 않는 적 넷을 세워 두고 자동으로 때린다: 60초 동안 들어간 피해
window.dmgIn = async sec => {
    const A = __adv, k = A.k, T = A.T; let t = 0, sum = 0, w = performance.now(); const X = T.x, Z = T.z; A.AD.auto = true; A.AD.hold = 0; A.AD.touch = 0;
    for (const i in T.cd) T.cd[i] = 0;
    while (t < sec) {
        const L = A.Me.filter(m => m.hp > 0).slice(0, 3), R = T.cls === "k" ? 2 : 5, h = L.map((m, i) => { m.max = m.hp = 1e12; m.x = X + Math.sin(i * .5 - .5) * R; m.z = Z + Math.cos(i * .5 - .5) * R; return m }); T.x = X; T.z = Z; T.hp = A.ne.hp; A.Wg(1 / 30); t += 1 / 30;
        for (const m of h) sum += Math.max(0, 1e12 - m.hp); if (performance.now() - w > 40) { await tk(); w = performance.now() }
    } A.AD.auto = false; return sum / sec
};
window.eff = async (c, z, d, sec) => {
    const A = __adv, k = A.k, T = A.T; fit(z, d, c); const S = ['w', 'h', 's', 'a', 'g', 'n', 'r', 'b', 'p', 'f'], base = {}; for (const s of S) base[s] = A.advMake((d + A.STG[z].off) * 2, 2, s, {wt: c});
    const put = async e => { A.AD.mx[z] = Math.max(A.AD.mx[z], d); A.zonePick(z); if (k.mode !== 'menu') A.goHome(); await A.zoneSet(z); A.setEq(() => Object.assign(T.eq, e)); A.goFloor(d); while (A.ZL.cur !== z || k.mode !== 'play') await new Promise(r => setTimeout(r, 20)); A.AD.auto = true; let t = 0; while (!A.Me.filter(m => m.hp > 0 && m.st !== 'spawn').length && t < 40) { T.hp = A.ne.hp; A.Wg(1 / 30); t += 1 / 30 } };
    const go = async (name, e) => { const V = []; let st, n; for (let i = 0; i < 3; i++) { await put(e); st = A.advStat(e); V.push(await dmgIn(sec)); n = A.Me.filter(m => m.hp > 0).length } V.sort((a, b) => a - b); const v = V[1]; n = n + "/" + (V[2] / V[0]).toFixed(2); return {name, dmg: v, est: st.dps, pw: st.pw, n} };
    let b0 = await go('기본', base), b1 = await go('기본', base), b = (b0.dmg + b1.dmg) / 2; EF.push({c, name: '기본 두 번 차이', real: +(b1.dmg / b0.dmg).toFixed(2), est: 1, n: b0.n});
    const add = r => EF.push({c, name: r.name, real: +(r.dmg / b).toFixed(2), est: +(r.est / b0.est).toFixed(2), n: r.n});
    for (const fx of ['boom', 'bolt', 'orb', 'dbl', 'trail', 'chill', 'static', 'venom', 'nova', 'storm']) add(await go(fx, {...base, n: {...base.n, fx}}));
    for (let i = 0; i < A.SETS.length; i++) if (A.SETS[i].j.c === c) { const e = {...base}; for (const s of ['h', 's', 'a', 'g', 'p', 'f']) e[s] = {...base[s], q: 4, set: i}; add(await go(A.SETS[i].n + ' 6', e)) }
    window.efDone = (window.efDone || 0) + 1
};
