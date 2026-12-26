// 이야기 막을 자동 사냥으로 끝까지 돌려 시간을 잰다 (시험판 전용, sim.js 와 story_test.js 다음에 부른다)
// storySim(직업, 장비를 맞출 시련 층(0이면 맨몸), 막 번호 0~4, 고를 번호) -> {초, 죽음, 처치 수, 끝, 장면 글자 수}
window.wait = window.wait || (t => new Promise(r => setTimeout(r, t))); window.A = window.__adv;
window.SS = [];
window.storySim = async (c, d, a, pick = 0, max = 1500) => {
    const A = __adv, k = A.k, T = A.T; if (d) fit('c', d, c); else simNew('맨몸' + c, c);
    const S = A.ST(); S.on = 1; S.act.ice = a; if (a) S.flags.letter = true; A.stAct('c', a, 0); while (k.mode !== 'play') await tick0();
    let t = 0, dead = 0, w = performance.now(), txt = 0, lo = 1, last = '', stuck = 0, kk = -1, pk = -1, log = []; const map = A.MAP.rooms.length, reqs = A.MAP.req.length;
    A.AD.auto = true; A.AD.hold = 0; A.AD.touch = 0; k.sr0 = k.sr;
    while (t < max && k.mode !== 'menu') {
        if (A.SY) { const b = [...document.querySelectorAll('#syA button')], L = document.querySelector('#syL'); if (!L.hidden && A.SY.wait && !b.length) { const p = L.querySelector('button:not(.ok)'); if (L.classList.contains('nm')) { await wait(100); continue } if (p) { p.click(); continue } } const s = document.querySelector('#syT').textContent; if (b.length) b[Math.min(pick, b.length - 1)].click(); else A.stNext(); if (A.SY && A.SY.full && A.SY.full !== last) { last = A.SY.full; txt += last.length; log.push(last) } continue }
        if (k.mode === 'dead') { dead++; document.getElementById('rev').click(); if (dead >= 8) break; continue }
        if (k.mode !== 'play') { await tick0(); continue }
        A.AD.auto = true; A.Wg(1 / 30); t += 1 / 30; if (T.st !== 'dead') lo = Math.min(lo, T.hp / A.ne.hp);
        const pr = k.poi.filter(o => o.done).length + A.MAP.rooms.filter(m => m.clear).length; if (k.kills !== kk || pr !== pk) kk = k.kills, pk = pr, stuck = t; if (t - stuck > 500) break;
        if (performance.now() - w > 40) { await tick0(); w = performance.now() }
    }
    const r = {c, d, a: a + 1, sec: Math.round(t), dead, lo: +lo.toFixed(2), kills: k.kills, pw: A.ne.pw, sr: k.sr0, end: k.mode, txt, rooms: map, reqs, act: A.ST().act.ice}; if (k.mode !== 'menu') r.at = {room: k.room, lock: A.LOCK && [A.LOCK.id, A.LOCK.kind, A.LOCK.wave], poi: k.poi.filter(o => !o.done).map(o => [o.id, o.room.id, +Math.hypot(o.x - T.x, o.z - T.z).toFixed(1)]), ready: A.stReady(), me: A.Me.length, T: [T.x, T.z, T.st]}; r.log = log; SS.push(r); if (k.mode !== 'menu') A.goHome(); return r
};
