// 시험판 전용: 주인공 모습 한 장에 모아 보기. sheet([[직업, 등급, 각도, 동작, 시간, 확대], ...], 칸 폭, 칸 높이)
window.eqOf = (c, q, o = {}) => { const A = __adv, eq = {}, si = A.SETS.findIndex(s => s.cl === c); for (const s of ['w', 'h', 's', 'a', 'g', 'n', 'r', 'b', 'p', 'f']) { if (q < 0) { eq[s] = null; continue } if (o.only && !o.only.includes(s)) { eq[s] = null; continue } let it; if (q === 5) it = A.mythMake(s, {wt: c}, 80); else if (q === 4 && /[hsagpf]/.test(s)) it = A.advMake(60, 4, s, {wt: c, set: si}); else it = A.advMake(60, q === 4 ? 3 : q, s, {wt: c, an: o.an ? 1 : 0}); it.e = o.e || 0; A.advCalc(it); eq[s] = it } return eq };
window.sheet = (L, w = 256, h = 360, cols = 6) => {
    const A = __adv, R = A.Pi; let o = document.getElementById('sheetC'); if (!o) { o = document.createElement('canvas'); o.id = 'sheetC'; o.style.cssText = 'position:fixed;inset:0;z-index:999;background:#222;width:100vw;height:auto'; document.body.append(o); o.onclick = () => o.remove() }
    o.width = w * cols; o.height = h * Math.ceil(L.length / cols); const g = o.getContext('2d'), keep = A.advDK, D = A.advDS, sz = R.getSize(new (A.qe.constructor === Object ? Object : A.sn.position.constructor)()); const pr = R.getPixelRatio();
    L.forEach(([c, eq, yaw = .35, anim = 'Idle', t = .4, zm = 1, y = 1.05], i) => {
        const K = A.Yo.hero(c); K.cls = c; if (keep) keep.obj.visible = false; D.add(K.obj); A.advDress(K, eq); K.play(anim); K.update(t); K.obj.rotation.y = yaw; const cam = A.advDC; cam.aspect = w / h; const d = 6 * zm; cam.position.set(0, y + .3, d); cam.lookAt(0, y, 0); cam.updateProjectionMatrix();
        R.setRenderTarget(null); R.setScissorTest(false); R.setViewport(0, 0, w * 1, h * 1); R.setClearColor(0x181018, 1); R.clear(); R.setScissor(0, 0, w, h); R.setScissorTest(true); R.render(D, cam); R.setScissorTest(false);
        const cv = R.domElement, k = cv.width / innerWidth; g.drawImage(cv, 0, cv.height - h * k, w * k, h * k, i % cols * w, Math.floor(i / cols) * h, w, h); D.remove(K.obj) });
    if (keep) keep.obj.visible = true; R.setViewport(0, 0, innerWidth, innerHeight); return [o.width, o.height]
};
