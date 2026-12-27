# 1회용: 높이지도 연결 (다시 돌리면 안 됨)
from pathlib import Path
G = Path(__file__).resolve().parent.parent / 'game'
def sub(f, L):
    p = G / f; t = p.read_text(encoding='utf8')
    for a, b in L:
        assert t.count(a) == 1, (f, t.count(a), a[:80]); t = t.replace(a, b)
    p.write_text(t, encoding='utf8', newline='\n'); print(f, len(L))
sub('00_three.js', [
    ('A.onBeforeCompile(_t, b), Ft = q.acquireProgram', 'A.onBeforeCompile(_t, b), hLift(A, _t), Ft = q.acquireProgram'),
    ('go.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)\n                }\n                return this.intersectsSphere(go)', 'go.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)\n                }\n                t.material && t.material.flat0 || hBound(go);\n                return this.intersectsSphere(go)'),
])
sub('10_map.js', [
    ('return F ? dressMap(M, F) : M\n', 'return hgtPlan(F ? dressMap(M, F) : M)\n'),
    ('let g = new Ae({color: 16777215});\n', 'let g = new Ae({color: 16777215}); g.flat0 = 1;\n'),
    ('rock: fa(.75, 3879473), rocks', 'rock: Object.assign(fa(.75, 3879473), {flat0: 1, customProgramCacheKey: () => "rockflat"}), rocks'),
    ('glowG: new ni(9, 9).rotateX', 'glowG: new ni(9, 9, 9, 9).rotateX'),
    ('MAP = map; $o.length = 0;', 'MAP = map; hgtMake(map); $o.length = 0;'),
    (': -Ul(0, -1.5, z) * 3.4;', ': -Ul(0, -1.5, z) * 3.4 - Ul(-.6, -2.7, z) * hgt(X, Z);'),
    ('c.setIndex(l), c.computeVertexNormals();\n', 'c.setIndex(l), hNorm(c);\n'),
    ('    // 층마다: 땅, 바위, 장식 다시 만들기\n', '''    // 땅의 기울기는 높이까지 더해서 계산하고, 자리는 다시 납작하게 돌려놓는다
    function hNorm(c) { let p = c.attributes.position, a = p.array, n = p.count, o = new Float32Array(n); for (let i = 0; i < n; i++) o[i] = a[i * 3 + 1], a[i * 3 + 1] += hgt(a[i * 3], a[i * 3 + 2]); c.computeVertexNormals(); for (let i = 0; i < n; i++) a[i * 3 + 1] = o[i] }
    // 층마다: 땅, 바위, 장식 다시 만들기
'''),
])
sub('11_floor.js', [
    ('c.setIndex(l); c.computeVertexNormals();', 'c.setIndex(l); hNorm(c);'),
    ('attribute float sd,pw;varying float vS,vW;varying vec3 vP;").replace("#include <begin_vertex>", "#include <begin_vertex>\\nvS=sd;vW=pw;vP=position;")', 'attribute float sd,pw;varying float vS,vW,vH;varying vec3 vP;").replace("#include <begin_vertex>", "#include <begin_vertex>\\nvS=sd;vW=pw;vP=position;vH=position.y+hAt(position.xz);")'),
    ('varying float vS,vW;varying vec3 vP;uniform sampler2D tN,tA', 'varying float vS,vW,vH;varying vec3 vP;uniform sampler2D tN,tA'),
    ('gE*(1.-smoothstep(-2.4,-.1,vP.y))*(.4+.5*n2.r)', 'gE*(1.-smoothstep(-1.6,1.4,vH))*(1.-top_)*(.5+.6*n2.r)'),
    # 비탈길 계단: 기울어진 길에는 끝까지 계단을 놓는다
    ('for (let q of [g0 + .35, g0 + 1.15, g1 - .35, g1 - 1.15]) piece("stair_a", a.r + cx * q, a.u + cy * q, dir(cx, cy), 1)', 'if (Math.abs(e.hs) < .12) for (let q of [g0 + .35, g0 + 1.15, g1 - .35, g1 - 1.15]) piece("stair_a", a.r + cx * q, a.u + cy * q, dir(cx, cy), 1); else H.steps(a, cx, cy, Math.max(g0 - .4, e.hp), Math.min(g1 + .4, e.hq), dir(cx, cy))'),
])
sub('10_map.js', [
    ('glow: (r, w) => V.push(Gn(r, w)), flush:', '''glow: (r, w) => V.push(Gn(r, w)), steps: (a, cx, cy, s0, s1, ry) => {
            // 한 단이 .62칸. 단마다 윗면을 평평하게 (땅 기울기를 빼 준다)
            let n = Math.max(2, Math.round((s1 - s0) / .62)), w = (s1 - s0) / n; for (let i = 0; i < n; i++) { let s = s0 + (i + .5) * w, [X, Z] = Gn(a.r + cx * s, a.u + cy * s), h0 = hgt(X, Z); for (let j = -2; j < 3; j++) { let g = new Ai(1.42, .7, w * 1.08).toNonIndexed(); g.deleteAttribute("uv"); let c = .07 + ce() * .035, C = new Float32Array(g.attributes.position.count * 3); for (let q = 0; q < C.length; q += 3) C[q] = c * .92, C[q + 1] = c, C[q + 2] = c * 1.1; g.setAttribute("color", new le(C, 3)); g.translate(j * 1.43, -.27 + (ce() - .5) * .03, 0); g.applyMatrix4(Q(X, 0, Z, ry, 1)); let p = g.attributes.position; for (let q = 0; q < p.count; q++) p.setY(q, p.getY(q) + h0 - hgt(p.getX(q), p.getZ(q))); RW.push(g) } }
        }, flush:'''),
])
sub('25_fx.js', [('s = new ni(2, 2).rotateX(-Math.PI / 2)', 's = new ni(2, 2, 14, 14).rotateX(-Math.PI / 2)')])
sub('60_main.js', [
    ('    Qe.add(Bi, Bi.target);', '    Qe.onBeforeRender = () => { HU.hK.value = 1 }; Qe.onAfterRender = () => { HU.hK.value = 0 };\n    Qe.add(Bi, Bi.target);'),
    ('sn.position.set(T.x + Math.sin(t) * r, 2.5, T.z + Math.cos(t) * r)', 'HY = hgt(T.x, T.z), sn.position.set(T.x + Math.sin(t) * r, HY + 2.5, T.z + Math.cos(t) * r)'),
    ('(e ? 1.1 - .14 * menuR() : 1.25) * q + 1.75 * (1 - q), T.z + w', 'HY + (e ? 1.1 - .14 * menuR() : 1.25) * q + 1.75 * (1 - q), T.z + w'),
    ('Rc.position.set(T.x + 1.5, 2.4, T.z + 1.5)', 'Rc.position.set(T.x + 1.5, HY + 2.4, T.z + 1.5)'),
    ('k.shake * k.shake * .9 * ZO.v, s = o', 'k.shake * k.shake * .9 * ZO.v, s = (HY = hgt(qe.x, qe.z), o)'),
    ('o * (.71 - .22 * zn) + .7 * zn + Ot(-a, a), zz', 'HY + o * (.71 - .22 * zn) + .7 * zn + Ot(-a, a), zz'),
    ('zx + Ot(-a, a) * .3, .9 + .5 * zn, zz', 'zx + Ot(-a, a) * .3, HY + .9 + .5 * zn, zz'),
    ('Bi.target.position.set(qe.x, 0, qe.z), Bi.position.set(qe.x - 9, 19, qe.z + 7)', 'Bi.target.position.set(qe.x, HY, qe.z), Bi.position.set(qe.x - 9, HY + 19, qe.z + 7)'),
    ('var qe = new D, dm = 0;', 'var qe = new D, dm = 0, HY = 0;'),
    ('$f.set(i, t, e).project(sn)', '$f.set(i, t + hgt(i, e), e).project(sn)'),
    ('ma.position.set(i, 2, t)', 'ma.position.set(i, 2 + hgt(i, t), t)'),
])
sub('70_skills.js', [('Rc.position.set(T.x + .6, 2.6, T.z + .6)', 'Rc.position.set(T.x + .6, 2.6 + hgt(T.x, T.z), T.z + .6)')])
sub('84_save.js', [('v.y += .15; v.project(sn)', 'let hy = hgt(v.x, v.z); v.y += .15 + hy; v.project(sn)'), ('u.y += 2.4; u.project(sn)', 'u.y += 2.4 + hy; u.project(sn)')])
