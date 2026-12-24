import sys; sys.path.insert(0,'/home/claude/adv')
from tune import run
run([
('function advDollCam(asp) { let D0 = Math.max(5.6, 4.3 / asp); advDC.aspect = asp; advDC.position.set(0, 1.55, D0); advDC.lookAt(0, 1.08, 0);',
 'function advDollCam(asp) { let D0 = Math.max(5.6, 4.3 / asp), n = (1 - ZO.v) / .72, y = 1.08 + .92 * n; advDC.aspect = asp; advDC.position.set(0, 1.55 + .5 * n, D0 * ZO.v); advDC.lookAt(0, y, 0);'),
('    function advDollCam(asp)','''    /* 두 손가락 확대: 벌리면 캐릭터로 다가간다. 사냥·첫 화면은 손을 떼면 돌아오고, 장비창은 그대로 있다 */
    var ZO = {v: 1, to: 1, on: 0, d0: 1, v0: 1, hold: 0};
    { let P = new Map, dist = () => { let [a, b] = [...P.values()]; return Math.hypot(a.x - b.x, a.y - b.y) }, off = e => { P.delete(e.pointerId); if (ZO.on && P.size < 2) ZO.on = 0, ZO.hold = .7 };
        addEventListener("pointerdown", e => { if (e.pointerType === "mouse" || e.target.closest && e.target.closest("button,#pane,#tip,input,textarea,.lay")) return;
            for (let [i, a] of P) if (performance.now() - a.t > 2e4) P.delete(i); P.set(e.pointerId, {x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: performance.now()}); if (P.size !== 2 || !/^(play|menu|bag)$/.test(k.mode)) return;
            let f = [...P.values()][0]; if (performance.now() - f.t > 350 && Math.hypot(f.x - f.x0, f.y - f.y0) > 14) return;      // 조이스틱으로 움직이는 중이면 확대로 보지 않는다
            ZO.on = 1; ZO.d0 = Math.max(30, dist()); ZO.v0 = ZO.v; Ko = null; Um(); advDrag = !1; e.stopPropagation() }, !0);
        addEventListener("pointermove", e => { let a = P.get(e.pointerId); if (!a) return; a.x = e.clientX; a.y = e.clientY; if (ZO.on && P.size > 1) { ZO.to = po(ZO.v0 * ZO.d0 / Math.max(30, dist()), .28, 1); e.stopPropagation() } }, !0);
        addEventListener("pointerup", off, !0); addEventListener("pointercancel", off, !0);
        addEventListener("wheel", e => { if (e.target.closest && e.target.closest("#pane,#tip,.lay")) return; ZO.to = po(ZO.to * (e.deltaY > 0 ? 1.12 : .89), .28, 1); ZO.hold = 2.5 }, {passive: !0}) }
    function zoomTick(i) { if (!ZO.on && k.mode !== "bag" && (ZO.hold -= i) < 0) ZO.to = 1; ZO.v += (ZO.to - ZO.v) * Math.min(1, i * (ZO.on ? 16 : 5)); if (ZO.to === 1 && ZO.v > .998) ZO.v = 1 }
    function advDollCam(asp)'''),
('let o = bm * k.zm, a = k.shake * k.shake * .9, s = o * .704 * In; sn.position.set(qe.x + s + Ot(-a, a), o * .71 + Ot(-a, a), qe.z + s + Ot(-a, a)), sn.lookAt(qe.x + Ot(-a, a) * .3, .9, qe.z)',
 'let zn = (1 - ZO.v) / .72, o = bm * k.zm * ZO.v, a = k.shake * k.shake * .9 * ZO.v, s = o * (.704 + .16 * zn) * In, zx = qe.x + (T.x - qe.x) * zn, zz = qe.z + (T.z - qe.z) * zn; sn.position.set(zx + s + Ot(-a, a), o * (.71 - .22 * zn) + .7 * zn + Ot(-a, a), zz + s + Ot(-a, a)), sn.lookAt(zx + Ot(-a, a) * .3, .9 + .5 * zn, zz)'),
('z = k.mode === "menu" ? (e ? 7.5 : 6.2) / menuR() : 1;','z = k.mode === "menu" ? (e ? 7.5 : 6.2) / menuR() * (1 + 2.2 * (1 - ZO.v)) : 1;'),
('sn.lookAt(T.x - w * Math.cos(t), e ? 1.1 - .14 * menuR() : 1.25, T.z + w * Math.sin(t))','{ let q = 1 - (1 - ZO.v) / .72 * .75; sn.lookAt(T.x - w * q * Math.cos(t), (e ? 1.1 - .14 * menuR() : 1.25) * q + 1.75 * (1 - q), T.z + w * q * Math.sin(t)) }'),
('    function Gg(i = .016) { k.mode','    function Gg(i = .016) { zoomTick(i); k.mode'),
])
