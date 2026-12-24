    var Dt = i => document.getElementById(i),
        po = (i, t, e) => Math.min(e, Math.max(t, i)),
        jo = (i, t) => {
            let e = (t - i) % (Math.PI * 2);
            return e > Math.PI && (e -= Math.PI * 2), e < -Math.PI && (e += Math.PI * 2), e
        },
        qn = (i, t) => Math.hypot(i.x - t.x, i.z - t.z),
        Eg = matchMedia("(pointer:coarse)").matches,
        Qe = new Rs;
    Qe.background = new yt(1443589);
    Qe.fog = new Cs(1902853, 26, 62);
    var sn = new Ve(36, 1, 1, 120),
        xg = Dt("c"),
        Pi = new Lf({
            canvas: xg,
            antialias: !1,
            powerPreference: "high-performance"
        });
    Pi.shadowMap.enabled = !0;
    Pi.shadowMap.type = xp;
    Pi.toneMapping = Nr;
    Pi.toneMappingExposure = 1.3;
    var Yr = Math.min(devicePixelRatio || 1, Eg ? 1.6 : 1.75),
        Ui, dc, wc = !0,
        bm = 22;
    Qe.add(new Zs(8162504, 16730640, .95));
    var Bi = new No(13620479, 2.3);
    Bi.castShadow = !0;
    Bi.shadow.mapSize.set(1024, 1024);
    Object.assign(Bi.shadow.camera, {
        left: -14,
        right: 14,
        top: 14,
        bottom: -14,
        near: 1,
        far: 50
    });
    Bi.shadow.bias = -.0012;
    Bi.shadow.normalBias = .03;
    Qe.add(Bi, Bi.target);
    var Rc = new ji(16747066, 30, 13, 1.5),
        ma = new ji(16738842, 0, 18, 1.5);
    Qe.add(Rc, ma);
    var Ec = Dt("o"),
        Le = Ec.getContext("2d"),
        Oi = 1,
        di = 1,
        ca = 1;

    function vc() {
        Oi = innerWidth, di = innerHeight, sn.aspect = Oi / di;
        let i = Math.tan(sn.fov * Math.PI / 360);
        if (bm = po(7.4 / (i * sn.aspect), 24, 34), sn.updateProjectionMatrix(), Pi.setPixelRatio(Yr), Pi.setSize(Oi, di, !1), !Ui) {
            let t = new Fe(4, 4, {
                type: hn,
                samples: 4
            });
            Ui = new Vf(Pi, t), Ui.addPass(new Nf(Qe, sn)), dc = new Gr(new at(Oi / 2, di / 2), .5, .6, 1);
            {
                let e = dc.materialHighPassFilter;
                e.fragmentShader = e.fragmentShader.replace(/vec4 texel = texture2D\( tDiffuse, vUv \);/, "vec4 texel=texture2D(tDiffuse,vUv);if(!(texel.r>=0.&&texel.g>=0.&&texel.b>=0.))texel=vec4(0.);texel=min(texel,vec4(24.));"), e.fragmentShader.includes("vec4(24.)") || console.error("bloom guard missing")
            }
            Ui.addPass(dc), Ui.addPass(new Uf)
        }
        Ui.setPixelRatio(Yr), Ui.setSize(Oi, di), ca = Math.min(devicePixelRatio || 1, 2), Ec.width = Oi * ca, Ec.height = di * ca, Nt && (Nt.pm.uniforms.k.value = di * Yr / (2 * i))
    }
