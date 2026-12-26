    (async () => {
        let i = t => (Dt("ld").textContent = t, new Promise(e => setTimeout(e, 30)));
        try {
            await i("성문을 여는 중"), Yo = await pm(); let t = worldInit(Qe, Yo.props); wm = t.coin; Yo.coinMat = new Ne({color: 16760896, emissive: 9062912, roughness: .35, metalness: .4});
            Nt = new kf(Qe), await i("불을 지피는 중"), Xe = {k: Yo.hero("k"), cls: "k"}, Qe.add(Xe.k.obj), Xe.k.play("2H_Melee_Idle");
            await i("얼어붙은 것들을 깨우는 중"), await zoneSet("c");
            let pool = (n, g, m) => Array.from({length: n}, () => { let a = new $t(g, m); a.visible = !1; a.userData.m0 = m; Qe.add(a); return a });
            Sm = pool(16, new Ci(.26, 1), new Ae({color: new yt(6, 2, .4)})); OB = pool(24, new Ci(.24, 1), new Ae({color: new yt(6, 2.6, .6)}));
            AR = pool(40, An([new Ai(.05, .05, .95).toNonIndexed(), new ei(0, .09, .26, 5).rotateX(Math.PI / 2).translate(0, 0, .58).toNonIndexed(), new Ai(.2, .02, .2).translate(0, 0, -.42).toNonIndexed()]), new Ae({color: new yt(2.6, 2, 1)}));
            chM = pool(6, t.chest, t.pmat); chM.forEach(m => m.castShadow = !0); chM.gold = t.pmat.clone(); chM.gold.color.set(0xffd24a); chM.gold.emissive.set(0x7a4a00);
            let r = t.pmat.clone(); r.color.set(16747114), r.emissive.set(5903364); WORLD.keg = r; worldSkin("c"); for (let m of pool(12, t.barrel, r)) m.scale.setScalar(.62), m.castShadow = !0, jf.push({m, on: !1, fuse: 0, c: {}});
            let s = new Dr([[0, .7], [.55, -.1], [.2, -.1], [.2, -.6], [-.2, -.6], [-.2, -.1], [-.55, -.1]].map(a => new at(...a)));
            ha = new $t(new Fs(s).rotateX(Math.PI / 2), new Ae({color: new yt(2.4, 1.7, .5), side: Ze, transparent: !0, opacity: .9})), Qe.add(ha);
            let q = tn(MAP.start.r, MAP.start.u - 1); T.x = q.x, T.z = q.z, T.face = .78, Xe.k.obj.position.set(T.x, 0, T.z), Xe.k.obj.rotation.y = T.face, qe.set(T.x, 0, T.z), vc(), await i("거의 다 됐습니다");
            for (let a in Xo) Xo[a][0].a.obj.visible = !0; AR[0].visible = OB[0].visible = chM[0].visible = !0; Dm(.01), Pi.compile(Qe, sn), Ui.render(); for (let a in Xo) Xo[a][0].a.obj.visible = !1; AR[0].visible = OB[0].visible = chM[0].visible = !1;
            advStage(), advDress(Xe.k, T.eq), skBtns(), k.mode = "menu", Dt("ldw").hidden = !0, fo("menu"), advMenu(giftIn ? "names" : "start"), giftAuto(), requestAnimationFrame(Im)
        } catch (t) { console.error(t), Dt("ld").textContent = "이 기기에서 3D 화면을 열지 못했습니다. 크롬이나 사파리 최신 버전에서 다시 열어 주세요." }
    })();

})();
