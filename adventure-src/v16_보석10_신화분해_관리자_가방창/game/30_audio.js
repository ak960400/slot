    /* ===== 소리와 음악 (전부 코드로 만든 소리라 저작권 문제가 없다) ===== */
    var oe, Ni, Ff, MG, RV, no = !0, Hf = 0, eo = 0, la = 0, bar0 = 0,
        Cn = {
            get on() { return no }, get st() { return oe ? oe.state : "없음" }, get key() { return musKey },
            toggle() { return no = !no, Ni && (Ni.gain.value = no ? .55 : 0), no },
            mood(i) { if (i !== la) { la = i; if (i === 2) Hf = 0 } },
            start() {
                if (oe) { oe.resume(); return }
                try {
                    oe = new (window.AudioContext || window.webkitAudioContext), Ni = oe.createGain(), Ni.gain.value = no ? .55 : 0; let i = oe.createDynamicsCompressor(); Ni.connect(i), i.connect(oe.destination), Ff = oe.createBuffer(1, oe.sampleRate * 2, oe.sampleRate);
                    let t = Ff.getChannelData(0); for (let r = 0; r < t.length; r++) t[r] = Math.random() * 2 - 1;
                    // 동굴 울림
                    let L = oe.sampleRate * 2.6 | 0, ir = oe.createBuffer(2, L, oe.sampleRate); for (let c = 0; c < 2; c++) { let d = ir.getChannelData(c); for (let j = 0; j < L; j++) d[j] = (Math.random() * 2 - 1) * (1 - j / L) ** 3 }
                    MG = oe.createGain(); MG.gain.value = 1.35; MG.connect(Ni); RV = oe.createConvolver(); RV.buffer = ir; let rg0 = oe.createGain(); rg0.gain.value = .5; MG.connect(RV); RV.connect(rg0); rg0.connect(Ni);
                    let e = oe.createBufferSource(); e.buffer = Ff, e.loop = !0; let n = oe.createBiquadFilter(); n.type = "lowpass", n.frequency.value = 130; let o = oe.createGain(); o.gain.value = .3, e.connect(n), n.connect(o), o.connect(Ni), e.start(); sndVol()
                } catch { oe = null }
            },
            tick() {
                if (!oe || !no || oe.state !== "running") return; let i = oe.currentTime, mn = musNow(), key = mn + (mn === "zone" ? k.zone : ""); if (key !== musKey) { musKey = key; Hf = 0; eo = i + .35 }
                let U = curMus(), m = k.mode === "play" ? la : 0; for (eo < i && (eo = i + .05); eo < i + .16;) { m === 2 ? musB(Hf, eo) : musA(Hf, eo, m); eo += m === 2 ? U.B : U.S; Hf++ }
            }
        };
    var nt0 = n => 440 * 2 ** ((n - 69) / 12);
    // 악기: 목소리 같은 화음, 낮은 현, 종, 북
    function vox(f, t, d, v, ty = "sawtooth", cut = 700, a = .5) { let g = oe.createGain(), q = oe.createBiquadFilter(); q.type = "lowpass"; q.frequency.value = cut; q.Q.value = .8; g.gain.setValueAtTime(1e-4, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.setValueAtTime(v, t + Math.max(a, d * .7)); g.gain.linearRampToValueAtTime(1e-4, t + d); for (let c of [-7, 0, 6]) { let o = oe.createOscillator(); o.type = ty; o.frequency.value = f; o.detune.value = c; o.connect(q); o.start(t); o.stop(t + d + .05) } q.connect(g); g.connect(MG) }
    function plk(f, t, d, v, ty = "triangle") { let o = oe.createOscillator(), g = oe.createGain(); o.type = ty; o.frequency.value = f; g.gain.setValueAtTime(1e-4, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(1e-4, t + d); o.connect(g); g.connect(MG); o.start(t); o.stop(t + d + .05) }
    function drm(t, v, f = 95) { let o = oe.createOscillator(), g = oe.createGain(); o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(34, t + .22); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(1e-4, t + .42); o.connect(g); g.connect(MG); o.start(t); o.stop(t + .45) }
    function shk(t, v, f = 5200, d = .05) { let p = oe.createBufferSource(), q = oe.createBiquadFilter(), g = oe.createGain(); p.buffer = Ff; q.type = "bandpass"; q.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(1e-4, t + d); p.connect(q); q.connect(g); g.connect(MG); p.start(t, Math.random()); p.stop(t + d + .05) }
    // 화염의 심연: 라단조, 무겁고 느린 행진. 싸우면 북과 낮은 현이 살아난다
    var CHA = [[38, 53, 57, 62], [34, 53, 58, 62], [36, 52, 55, 60], [33, 52, 57, 61], [38, 53, 57, 65], [41, 53, 57, 60], [31, 50, 55, 58], [33, 49, 52, 57]],
        MEL = [[0, 74, 6], [6, 77, 2], [8, 76, 6], [16, 74, 4], [20, 70, 4], [24, 69, 8], [32, 72, 6], [38, 74, 2], [40, 76, 8], [48, 73, 12], [64, 81, 6], [70, 79, 2], [72, 77, 6], [80, 76, 4], [84, 77, 4], [88, 72, 8], [96, 74, 4], [100, 70, 4], [104, 67, 8], [112, 69, 14]];
    function musA(s, t, bt) {
        let U = curMus(), S = U.S, n = s % 128, b = n >> 4, q = n % 16, C = (U.cha || CHA)[b]; if (q === 0) { vox(nt0(C[0]), t, 16 * S, .075, "sawtooth", U.cut[0], .3); for (let x of C.slice(1)) vox(nt0(x), t, 16 * S, bt ? .016 : .02, "sawtooth", U.cut[1], .9) }
        if (U.bell && q % 8 === 4 && !bt) plk(nt0(C[1 + (b + (q >> 3)) % 3] + 24), t, 2.6, .02, "sine"), plk(nt0(C[1 + (b + (q >> 3)) % 3] + 31), t, 1.8, .007, "sine");
        if (U.beat && (q === 0 || q === 3 || q === 8)) drm(t, bt ? .3 : .2, 78); if (U.drip && [2, 9, 13].includes(q) && Math.random() < .5) plk(nt0(C[1] + 24 + (Math.random() * 7 | 0)), t, .22, .022, "sine"); if (U.drip && q === 0) vox(nt0(C[0] + 1), t, 16 * S, .02, "sawtooth", 180, 1.4);
        let lap = (s / 128 | 0) % 2; if (lap === (bt ? 0 : 1)) for (let [a, m, d] of U.mel || MEL) if (a === n) plk(nt0(m - 12), t, d * S * 1.6, .042), vox(nt0(m - 24), t, d * S, .014, "sawtooth", 260, .2);
        if (!lap && !bt && [3, 11].includes(q)) plk(nt0(C[1 + (q >> 3)] + 12), t, 1.8, .016, "sine"); if (!bt && q === 0 && b % 2) drm(t, .22, 62);
        if (bt) { if ([0, 6, 10].includes(q)) drm(t, q ? .3 : .55); if (q === 8) drm(t, .4, 140), shk(t, .1, 1800, .16); if (q % 4 === 2) shk(t, .035); if (q % 2 === 0) plk(nt0(C[0] + [12, 12, 15, 12, 19, 12, 15, 17][q >> 1]), t, .2, .06, "sawtooth"); if (b === 7 && q > 11) drm(t, .35, 160) } else if (q === 0 && b % 2 === 0) drm(t, .28)
    }
    // 보스: 빠른 프리지안 리프와 쇠 소리
    var RIF = [0, 0, 1, 0, 0, 5, 0, 4, 0, 0, 1, 0, 7, 5, 4, 1], BCH = [38, 38, 39, 38, 43, 43, 39, 37], BML = [[0, 74, 12], [12, 75, 4], [16, 74, 8], [24, 70, 8], [32, 75, 12], [44, 79, 4], [48, 77, 16], [64, 79, 12], [76, 82, 4], [80, 81, 8], [88, 79, 8], [96, 75, 16], [112, 73, 16]];
    function musB(s, t) {
        let U = curMus(), S = U.B, n = s % 128, b = n >> 4, q = n % 16, R = (U.bch || BCH)[b]; plk(nt0(R + (U.rif || RIF)[q]), t, .15, .085, "sawtooth"); plk(nt0(R - 12 + (q % 4 ? 0 : 0)), t, .13, .06, "square");
        if ([0, 3, 6, 8, 11, 14].includes(q)) drm(t, q % 8 ? .4 : .62); if (q === 4 || q === 12) shk(t, .2, 1700, .14), drm(t, .3, 190); if (q % 2) shk(t, .035, 7e3, .04);
        if (q === 0) { for (let x of [0, 7, 12]) vox(nt0(R + 12 + x), t, 15 * S, .022, "sawtooth", 1100, .06); vox(nt0(R + 24 + (b % 4 === 2 ? 1 : 0)), t, 15 * S, .02, "triangle", 2e3, .3) } if ((s / 128 | 0) % 2) for (let [a, m, d] of BML) if (a === n) vox(nt0(m + U.bup - 12), t, d * S, .026, "sawtooth", 900, .06); if (b === 7 && q > 7) drm(t, .4, 120 + q * 8)
    }

    function fm(i, t, e, n, o) {
        i.gain.setValueAtTime(1e-4, t), i.gain.linearRampToValueAtTime(n, t + e), i.gain.exponentialRampToValueAtTime(1e-4, t + e + o)
    }

    function Be(i, t, e, n, o = "sine", r = oe.currentTime, s = .004) {
        let a = oe.createOscillator(),
            p = oe.createGain();
        a.type = o, a.frequency.setValueAtTime(i, r), a.frequency.exponentialRampToValueAtTime(Math.max(20, t), r + e), fm(p, r, s, n, e), a.connect(p), p.connect(SF || Ni), a.start(r), a.stop(r + e + .05)
    }

    function Nn(i, t, e, n, o = "bandpass", r = 1, s = oe.currentTime, a = .004) {
        let p = oe.createBufferSource();
        p.buffer = Ff;
        let f = oe.createBiquadFilter(),
            u = oe.createGain();
        f.type = o, f.Q.value = r, f.frequency.setValueAtTime(i, s), f.frequency.exponentialRampToValueAtTime(t, s + e), fm(u, s, a, n, e), p.connect(f), f.connect(u), u.connect(SF || Ni), p.start(s, Math.random()), p.stop(s + e + .05)
    }
    var lg = (i, t) => {
            Be(120, 42, .28, .5 * t, "sine", i), Nn(400, 120, .09, .16 * t, "lowpass", 1, i)
        },
        cg = i => Nn(6e3, 5e3, .04, .05, "highpass", 1, i),
        hg = (i, t, e) => Be(t, t, .22, e, "triangle", i),
        mg = i => {
            for (let t of [220, 331, 523]) Be(t, t * .99, 2.6, .025, "sine", i, .02)
        },
        dg = {
            swing: () => Nn(700, 2600, .16, .28, "bandpass", 1.4, void 0, .03),
            hit: () => {
                let r = [.82, .94, 1.08, 1.2][Math.random() * 4 | 0] * Ot(.97, 1.03); Nn(2200 * r, 460 * r, .09, .3, "bandpass", .8), Be(170 * r, 56, .12, .34, "triangle")
            },
            crit: () => {
                let r = [.86, 1, 1.12][Math.random() * 3 | 0]; Nn(3400 * r, 520, .16, .55, "bandpass", .7), Be(210 * r, 44, .22, .55, "square"), Be(74, 34, .2, .5)
            },
            stone: () => {
                Nn(900, 200, .16, .7, "lowpass"), Be(110, 45, .18, .6)
            },
            boom: () => {
                Nn(900, 60, .8, 1, "lowpass"), Be(95, 28, .7, .9)
            },
            fire: () => Nn(500, 1400, .35, .25, "bandpass", .7),
            hurt: () => {
                Be(170, 80, .18, .4, "sawtooth"), Nn(800, 200, .1, .4, "lowpass")
            },
            gold: () => {
                Be(1400, 1420, .09, .12, "square"), Be(2100, 2110, .14, .1, "square", oe.currentTime + .06)
            },
            item: () => {
                [523, 784, 1046].forEach((i, t) => Be(i, i, .25, .15, "triangle", oe.currentTime + t * .07))
            },
            legend: () => {
                [392, 523, 659, 784, 1046, 1318].forEach((i, t) => Be(i, i, .6, .17, "triangle", oe.currentTime + t * .08)), Be(65, 60, 1, .4)
            },
            level: () => {
                [440, 554, 659, 880].forEach((i, t) => Be(i, i, .4, .17, "triangle", oe.currentTime + t * .09))
            },
            potion: () => {
                Be(300, 700, .25, .2), Be(420, 900, .25, .13, "sine", oe.currentTime + .1)
            },
            roar: () => {
                Be(90, 38, 1.3, .7, "sawtooth", void 0, .1), Nn(500, 110, 1.3, .8, "lowpass", 2, void 0, .1)
            },
            roll: () => Nn(500, 1200, .2, .2, "bandpass", .6),
            bow: () => { Nn(3200, 900, .12, .3, "bandpass", 1.2), Be(320, 120, .09, .2, "triangle") },
            // 에픽·세트: 낮은 종과 쇠 울림
            epic: () => { let t = oe.currentTime; for (let [f, v, d] of [[98, .5, 3.2], [196, .3, 2.8], [293, .16, 2.2], [415, .1, 1.7], [622, .05, 1.1]]) Be(f, f * .995, d, v, "sine", t); Nn(3200, 900, .5, .16, "bandpass", 6), Nn(5200, 2600, 1.3, .06, "bandpass", 9, t + .05), Be(55, 40, 1.2, .6) },
            forge: () => { let t = oe.currentTime; for (let i = 0; i < 2; i++) Be(880 + i * 330, 860 + i * 320, .5, .2, "triangle", t + i * .13), Nn(4200, 1800, .1, .4, "bandpass", 5, t + i * .13) },
            crackd: () => { Nn(1400, 180, .3, .8, "lowpass"), Be(130, 38, .5, .7, "square"), Nn(3600, 700, .12, .5, "bandpass", 2, oe.currentTime + .06) },
            gate: () => { let t = oe.currentTime + .6; Be(48, 30, 1.8, .9, "sine", t), Nn(300, 60, 1.6, .9, "lowpass", 1, t), Be(92, 61, 1.4, .3, "sawtooth", t, .2) },
            omen: () => { let t = oe.currentTime; Be(311, 294, .5, .2, "triangle", t), Be(208, 196, .8, .22, "triangle", t + .24), Nn(2400, 1200, .3, .12, "bandpass", 8, t) },
            zap: () => { Nn(6e3, 1200, .22, .4, "bandpass", .6), Be(900, 90, .2, .22, "sawtooth") },
            ice: () => { for (let i = 0; i < 6; i++) Be(1500 + i * 260, 1400 + i * 200, .3, .06, "sine", oe.currentTime + i * .03); Nn(5e3, 2e3, .4, .3, "highpass") },
            bubble: () => { for (let i = 0; i < 5; i++) Be(160 + i * 50, 420 + i * 60, .09, .13, "sine", oe.currentTime + i * .06) },
            thunder: () => { Nn(900, 60, 1.8, .34, "lowpass", 1, void 0, .05), Be(70, 30, 1.4, .22) },
            click: () => Be(520, 380, .05, .12, "triangle"),
            die: () => {
                Be(220, 40, 1.4, .4, "sawtooth")
            },
            bone: () => {
                for (let i = 0; i < 4; i++) Nn(2200 - 300 * i, 900, .04, .25, "bandpass", 4, oe.currentTime + i * .05)
            }
        },
        hc = {},
        ee = i => {
            if (CU && Math.random() < .55) return;
            if (!oe || !no) return;
            let t = oe.currentTime;
            hc[i] && t - hc[i] < .045 || (hc[i] = t, dg[i]())
        };

