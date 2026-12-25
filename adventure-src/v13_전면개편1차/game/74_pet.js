    /* ===== 펫 ===== */
    var PET = [
        {n: "불도마뱀", k: "all", v: [3, 5, 9, 15], c: 0xff6a1a}, {n: "잿빛 까마귀", k: "mf", v: [8, 14, 24, 40], c: 0x8a8a9a}, {n: "아기 골렘", k: "ra", v: [2, 3, 5, 8], c: 0x7a5a48}, {n: "도깨비불", k: "crit", v: [2, 3, 5, 8], c: 0x4ab8ff}
    ], PQ = ["보통", "좋은", "귀한", "전설의"], PC = ["#ffffff", "#7f8bff", "#ffe14a", "#ff8a1c"], petVal = P => PET[P.sp].v[P.q], petN = P => PQ[P.q] + " " + PET[P.sp].n;
    function petMesh() {
        if (petO) { Qe.remove(petO); petO = null } let P = AD.pets[AD.pet]; if (!P) return; let g = petO = new pn, S = PET[P.sp], m = new Ne({color: S.c, emissive: S.c, emissiveIntensity: P.sp === 3 ? 1.6 : .25 + P.q * .2, flatShading: !0, roughness: .6}), eye = new Ae({color: new yt(5, 2.4, .4)}), add = (G, x, y, z, M = m) => { let o = new $t(G, M); o.position.set(x, y, z); o.castShadow = !0; g.add(o); return o };
        if (P.sp === 0) { add(new Ci(.24, 0), 0, 0, 0).scale.set(.8, .7, 1.5); add(new Ci(.17, 0), 0, .12, .36); add(advCone(.08, .55, 5), 0, 0, -.52).rotation.x = -1.6; for (let i = 0; i < 3; i++) add(advCone(.07, .26, 4), 0, .26, .15 - i * .18, eye) }
        if (P.sp === 1) { add(new Ci(.2, 0), 0, 0, 0).scale.set(.8, .8, 1.4); add(new Ci(.14, 0), 0, .12, .28); add(advCone(.05, .2, 4), 0, .1, .45, eye).rotation.x = 1.57; g.wings = [1, -1].map(d => { let w = add(new Ai(.55, .03, .26), d * .34, .05, 0); w.userData.d = d; return w }) }
        if (P.sp === 2) { add(ui(.28, 0, .3, 2), 0, 0, 0); add(ui(.17, 0, .3, 5), 0, .33, .05); for (let d of [1, -1]) add(ui(.13, 0, .3, d + 3), d * .34, -.05, .05); }
        if (P.sp === 3) { add(new Ci(.2, 1), 0, 0, 0); add(advCone(.16, .4, 6), 0, .26, 0) } for (let d of [.07, -.07]) add(new Yi(.035, 5, 4), d, P.sp === 2 ? .36 : .16, P.sp === 0 ? .5 : P.sp === 1 ? .38 : .2, eye);
        g.scale.setScalar(1 + P.q * .1); g.position.set(T.x + 1, 1.5, T.z); Qe.add(g)
    }
    function petTick(i) {
        if (!petO) return; AD.pa = (AD.pa || 0) + i; let best = null, bd = 12; if (T.st !== "dead") for (let z of Zn) if (z.t > .6 && !z.mag && !(z.it && !petWant(z.it))) { let d = qn(z, T); if (d < bd) bd = d, best = z }
        let tx = best ? best.x : T.x + Math.cos(AD.pa * .7) * 1.4, tz = best ? best.z : T.z + Math.sin(AD.pa * .7) * 1.4, p = petO.position, dx = tx - p.x, dz = tz - p.z, d = Math.hypot(dx, dz), s = Math.min(d, (best ? 15 : 4 + d * 2) * i); if (d > .05) { p.x += dx / d * s; p.z += dz / d * s; petO.rotation.y += jo(petO.rotation.y, Math.atan2(dx, dz)) * Math.min(1, i * 8) }
        p.y = 1.35 + Math.sin(AD.pa * 3) * .15; if (petO.wings) for (let w of petO.wings) w.rotation.z = Math.sin(AD.pa * 14) * .7 * w.userData.d; if (best && d < .6) best.mag = best.pet = 1;
        if (AD.pets[AD.pet].q > 0 && Math.random() < .3) Nt.spark(p.x, p.y, p.z, {sp: .5, g: 0, l: .5, s: .16, c: [2, 1.2, .4]})
    }
    var petWant = it => RANK[it.q] >= AD.pick || advBest(it);
    function hatch() {
        let e = AD.eggs[0]; if (!e || --e.n > 0) return; AD.eggs.shift(); let P = {sp: Math.random() * PET.length | 0, q: e.q}, old = AD.pets.findIndex(x => x.sp === P.sp); ee("legend");
        if (old >= 0 && AD.pets[old].q >= P.q) { let n = 20 * (P.q + 1); AD.stone += n; oo("펫 알이 부화했습니다", petN(P) + "은 이미 있어서 강화석 " + n + "개를 받았습니다", 3200) }
        else { if (old >= 0) AD.pets[old] = P; else AD.pets.push(P), old = AD.pets.length - 1; if (AD.pet < 0 || petVal(P) && AD.pets[AD.pet].q < P.q) AD.pet = old; petMesh(); ne = advStat(T.eq); bagDirty = 1; oo(petN(P) + " 부화!", "떨어진 것을 대신 주워 줍니다", 3200) } advSave()
    }

