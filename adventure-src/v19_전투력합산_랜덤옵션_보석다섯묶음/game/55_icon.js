    /* ===== 그림 아이콘: ic/t0~t4.webp (4x4 칸) ===== */
    var ICV = "__VER__", ICELL = {wk: 0, wm: 1, wr: 2, h: 3, s: 4, a: 5, g: 6, n: 7, r: 8, b: 9, p: 10, f: 11}, ICIMG = {};
    var icAt = (sheet, i) => `<span class="pic" style="background-image:url(ic/t${sheet}.webp?v=${ICV});background-position:${(i % 4) * 100 / 3}% ${(i >> 2) * 100 / 3}%"></span>`;
    // 무대마다 그림 빛깔을 달리한다
    var ZHUE = {c: 170, l: 235, p: 70}, icItem = it => { let h = it.q === 4 ? (SETS[it.set] || {}).hr : it.q === 3 ? ZHUE[(EP[it.ep] || {}).z] : 0, s = icAt(it.q === 5 ? 3 : it.q, ICELL[it.s === "w" ? "w" + (it.wt || "k") : it.s]); if (it.q === 5) h = 318; return h ? s.replace('style="', `style="filter:hue-rotate(${h}deg);`) : s };
    // 덤 그림(각 장의 13~16번 칸)
    var ICX = {stone: [3, 12], potion: [3, 13], egg: [3, 14], scroll: [3, 15], gr: [4, 12], ge: [4, 13], gs: [4, 14], gt: [4, 15], gd: [2, 12], bag: [2, 13], book: [2, 14], chest: [2, 15]}, icX = n => icAt(...ICX[n]);
    var icLoad = q => ICIMG[q] || (ICIMG[q] = new Promise((r, e) => { let i = new Image; i.onload = () => r(i); i.onerror = e; i.src = `ic/t${q}.webp?v=${ICV}` }));

