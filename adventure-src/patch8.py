import sys,re; sys.path.insert(0,'/home/claude/adv')
from tune import run
g=open('/home/claude/adv/dist/site/game.js').read()
a=g.index("        let ks = F.knight.scene, a = hero(ks"); b=g.index("        /* --- 몬스터 --- */",a); old=g[a:b]
new='''        let ks = F.knight.scene, a = hero(ks, /^Knight_/, ".95,.24,.05", "k", /2H_?Sword/); a.scale.multiplyScalar(1.12);
        /* 새 주인공: 사람 비율 몸(메이크휴먼 CC0) + 장비 조각을 이름으로 켜고 끈다. 뼈 이름과 방향이 옛 뼈대와 같아 동작을 그대로 쓴다 */
        let humanClips = (sc, C) => { let hip = Zo(sc, "hips").position.clone(), r = hip.y / .406, z = new D(0, 0, 1), o = {};
            for (let n in C) { let c = C[n].clone(), soft = !/^2H_|Death|Spawn|Dodge/.test(n); c.tracks = c.tracks.filter(t => !/position$/.test(t.name) || /^hips/.test(t.name));
                for (let t of c.tracks) { let v = t.values = t.values.slice();
                    if (/^hips\\.position/.test(t.name)) for (let j = 0; j < v.length; j += 3) v[j] = hip.x + v[j] * r, v[j + 1] = hip.y + (v[j + 1] - .406) * r, v[j + 2] = hip.z + v[j + 2] * r;
                    let m = soft && /^(upperarm|upperleg)([lr])\\.quaternion/.exec(t.name); if (!m) continue;
                    let q0 = new ze().setFromAxisAngle(z, (m[2] === "l" ? 1 : -1) * (m[1] === "upperarm" ? -.3 : -.09)), q = new ze; for (let j = 0; j < v.length; j += 4) q.fromArray(v, j).premultiply(q0).toArray(v, j) }
                o[n] = c }
            return o };
        let H = {}; for (let [k0, f, C] of [["k", "hk", KC], ["m", "hm", {...KC, ...clips(F.mage)}], ["r", "hr", {...KC, ...clips(F.rogue)}]]) {
            let sc = F[f].scene, R = advRM[k0] = {}; sc.updateMatrixWorld(!0);
            sc.traverse(m => { if (m.isBone) R[m.name] = m.matrixWorld.clone().invert(); if (m.isMesh) { m.material = m.material.clone(); m.receiveShadow = !1; if (/^(skin|base|cape|fur|hair|quiver|h_0|[a-z]_0)/.test(m.name)) m.material = sm(m.material, /^skin/.test(m.name) ? ".35,.12,.05" : ".5,.2,.08", "h" + k0) } });
            H[k0] = [sc, humanClips(sc, C)] }
'''
P=[(old,new),
('let N = ["knight", "miner", "shaman", "props", "mage", "rogue", "warrior", "srogue"]','let N = ["knight", "miner", "shaman", "props", "mage", "rogue", "warrior", "srogue", "hk", "hm", "hr"]')]
a=g.index("    var advTint = [0xaab0c0"); b=g.index("        // 에픽 오라와 6세트 날개",a)
P.append((g[a:b],'''    // 장비 조각 이름: 부위_단계_재질 (0 몸판, 1 테두리는 매직부터, 2 보석은 유니크부터, 3 뿔·깃은 에픽·세트)
    function advDress(K, eq) {
        let O = K.obj, R0 = advRM[K.cls0 || "k"];
        (K.gear || []).forEach(m => m.removeFromParent()); K.gear = [];
        O.traverse(m => {
            if (!m.isMesh) return; let x = /^([a-z])_(\\d)_(metal|trim|glow)/.exec(m.name);
            if (!x) { if (m.name === "bootbase") m.visible = !eq.f; if (m.name === "hair" && K.cls0 === "k") m.visible = !eq.h; return }
            let it = eq[x[1]], n = +x[2], q = it ? it.q : x[1] === "w" ? 0 : -1; m.visible = q >= 0 && n <= Math.min(3, q); if (!m.visible) return;
            let p = advPal(q, it && it.set, it && it.an), c = x[3] === "glow" ? p[2] || p[1] : x[3] === "trim" ? n === 3 && q === 3 && !it.an ? 0xb84a18 : p[1] : p[0], M = m.material;
            if (!it) c = 0x6a625a; if (x[1] === "w" && x[3] === "metal") c = [0x9a948c, 0xb4c0e0, 0xd8cda8, 0x5a4038, 0x8aa8a0][q];
            M.color.set(c); M.emissive.set(x[3] === "glow" && p[3] ? p[2] : n && q >= 3 ? p[1] : 0); M.emissiveIntensity = x[3] === "glow" ? p[3] || 0 : .22; M.userData.e0 = M.emissive.clone()
        });
'''))
P+=[('m.position.set(d * .1, 1.15, -.34); m.rotation.y = d * .45; m.updateMatrix(); m.matrix.premultiply(advRM.chest)','m.position.set(d * .1, 1.55, -.3); m.rotation.y = d * .45; m.updateMatrix(); m.matrix.premultiply(R0.chest)'),
('hero: k0 => new qo(...H[k0])','hero: k0 => { let x = new qo(...H[k0]); x.cls0 = k0; return x }'),
('["w", "sword", .5]','["w", "handslotr", .5]'),('if (b === "sword") v.set(0, 1, 0)','if (b === "handslotr") v.set(0, .8, 0)')]
run(P)
import json
p='/home/claude/adv/dist/site/sw.js'; s=open(p).read(); s2=re.sub(r'("\./m/knight\.glb[^"]*")',lambda m:m[1]+''.join(', '+m[1].replace('knight',x) for x in('hk','hm','hr')),s,1); assert s2!=s; open(p,'w').write(s2)
