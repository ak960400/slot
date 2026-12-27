    var cc = {
            transparent: !0,
            depthWrite: !1,
            blending: $n
        },
        kf = class {
            constructor(t) {
                this.scene = t;
                let e = this.N = 1500;
                this.i = 0, this.p = Array.from({
                    length: e
                }, () => ({
                    l: 0,
                    m: 1,
                    x: 0,
                    y: 0,
                    z: 0,
                    vx: 0,
                    vy: 0,
                    vz: 0,
                    g: 0,
                    s: 0,
                    r: 0,
                    gn: 0,
                    b: 0,
                    dr: 0
                }));
                let n = this.pg = new xe;
                this.pp = new Float32Array(e * 3), this.pc = new Float32Array(e * 4), n.setAttribute("position", new le(this.pp, 3).setUsage(_f)), n.setAttribute("c", new le(this.pc, 4).setUsage(_f)), this.pm = new we({
                    ...cc,
                    uniforms: {
                        k: {
                            value: 900
                        }
                    },
                    vertexShader: "attribute vec4 c;varying vec3 v;uniform float k;void main(){v=c.rgb;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=c.a*k/-p.z;}",
                    fragmentShader: "varying vec3 v;void main(){float d=length(gl_PointCoord-.5)*2.;float a=max(0.,1.-d);gl_FragColor=vec4(v*(a*a+.4*(1.-smoothstep(.2,.45,d))),1.);}"
                });
                let o = new Mo(n, this.pm);
                o.frustumCulled = !1, o.renderOrder = 5, t.add(o), this.C = 130, this.ci = 0, this.cs = Array.from({
                    length: this.C
                }, () => ({
                    l: 0
                })), this.cm = new ti(ui(1, 0, .3, 3), new Ne({
                    flatShading: !0,
                    roughness: .8
                }), this.C), this.cm.frustumCulled = !1, this.cm.castShadow = !0, this.o = new be, this.o.scale.setScalar(0), this.o.updateMatrix();
                for (let f = 0; f < this.C; f++) this.cm.setMatrixAt(f, this.o.matrix), this.cm.setColorAt(f, new yt(1, 1, 1));
                t.add(this.cm), this.tr = Array.from({
                    length: 4
                }, () => {
                    let f = new $t(this.arc(1), new we({
                        ...cc,
                        side: Ze,
                        uniforms: {
                            t: {
                                value: 0
                            },
                            c: {
                                value: new yt
                            }
                        },
                        vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
                        fragmentShader: "varying vec2 v;uniform float t;uniform vec3 c;void main(){float vy=clamp(v.y,0.,1.);float h=t*1.7;float a=smoothstep(h-.75,h,v.x)*step(v.x,h)*(1.-smoothstep(.55,1.,t));float e=pow(vy,2.2)*(1.-smoothstep(.93,1.,vy));gl_FragColor=vec4((c*e+vec3(1.4)*pow(vy,14.)*(1.-smoothstep(.96,1.,vy)))*a,1.);}"
                    }));
                    return f.visible = !1, f.frustumCulled = !1, t.add(f), {
                        m: f,
                        t: 1,
                        d: 1
                    }
                }), this.ti = 0;
                let r = "varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
                    s = new ni(2, 2, 14, 14).rotateX(-Math.PI / 2),
                    a = {
                        polygonOffset: !0,
                        polygonOffsetFactor: -4,
                        polygonOffsetUnits: -4
                    },
                    p = (f, u) => Array.from({
                        length: f
                    }, () => {
                        let l = new $t(s, new we({
                            ...cc,
                            ...a,
                            uniforms: {
                                t: {
                                    value: 0
                                },
                                c: {
                                    value: new yt(1, .25, .05)
                                },
                                a: {
                                    value: 1
                                }
                            },
                            vertexShader: r,
                            fragmentShader: u
                        }));
                        return l.visible = !1, l.renderOrder = 3, t.add(l), {
                            m: l,
                            t: 1,
                            d: 1,
                            on: !1
                        }
                    });
                this.warnC = p(22, "varying vec2 v;uniform float t;uniform vec3 c;void main(){float d=length(v);if(d>1.)discard;float e=smoothstep(.9,.97,d)*1.5;float f=step(d,t)*(.42+.3*smoothstep(t-.18,t,d));gl_FragColor=vec4(c*(e+f+.13)*1.15,1.);}"), this.warnR = p(6, "varying vec2 v;uniform float t;uniform vec3 c;void main(){float y=(1.-v.y)*.5;float e=max(smoothstep(.88,.98,abs(v.x)),smoothstep(.97,.99,abs(v.y)));float f=step(y,t)*.5;gl_FragColor=vec4(c*(e+f+.13),1.);}"), this.warnD = p(4, "varying vec2 v;uniform float t,a;uniform vec3 c;void main(){float d=length(v);if(d>1.||d<a)discard;float e=smoothstep(.965,.985,d)*1.4+(1.-smoothstep(a,a+.025,d))*1.4;float f=step(d,a+(1.-a)*t)*.42;gl_FragColor=vec4(c*(e+f+.14),1.);}"), this.warnS = p(4, "varying vec2 v;uniform float t;uniform vec3 c;void main(){float d=length(v);if(d>1.)discard;float e=smoothstep(.88,.96,d)*1.6;gl_FragColor=vec4(c*(e+.3+.15*sin(t*40.)),1.);}"), this.ring = p(8, "varying vec2 v;uniform float t;uniform vec3 c;void main(){float d=length(v);if(d>1.)discard;float h=1.-pow(max(0.,1.-t),2.5);float w=smoothstep(h-.28,h,d)*step(d,h);gl_FragColor=vec4(c*w*(1.-t)*2.2,1.);}"), this.scar = p(8, "varying vec2 v;uniform float t;uniform vec3 c;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}void main(){float d=length(v);if(d>1.)discard;float a=atan(v.y,v.x+.0001);float k=a*2.6+sin(d*9.)*.5;float cr=(1.-smoothstep(0.,.16*(1.-d)+.03,abs(fract(k)-.5)*d));float l=(1.-smoothstep(.5,1.,d/(.55+.45*h(vec2(floor(k),1.)))));gl_FragColor=vec4(c*(cr*l*2.2+.25*(1.-d))*(1.-t)*(1.-t),1.);}")
            }
            arc() {
                let e = [],
                    n = [],
                    o = [];
                for (let s = 0; s <= 40; s++) {
                    let a = s / 40;
                    for (let [p, f] of [
                            [.32, 0],
                            [1, 1]
                        ]) e.push(Math.sin(a * 6.2832) * p, 0, Math.cos(a * 6.2832) * p), n.push(a, f);
                    if (s < 40) {
                        let p = s * 2;
                        o.push(p, p + 1, p + 2, p + 1, p + 3, p + 2)
                    }
                }
                let r = new xe;
                return r.setAttribute("position", new Jt(e, 3)), r.setAttribute("uv", new Jt(n, 2)), r.setIndex(o), r
            }
            trail(t, e, n, o, r, s, a, p = .26, f = 0, u = !1) {
                let l = this.tr[this.ti++ % 4];
                if (l.span !== r) {
                    l.span = r;
                    let c = l.m.geometry.attributes.position;
                    for (let h = 0; h <= 40; h++) {
                        let y = (h / 40 - .5) * r;
                        [.32, 1].forEach((g, d) => c.setXYZ(h * 2 + d, Math.sin(y) * g, 0, Math.cos(y) * g))
                    }
                    c.needsUpdate = !0
                }
                l.m.position.set(t, e, n), l.m.rotation.set(0, o, f, "YXZ"), l.m.scale.set(u ? -s : s, 1, s), l.m.material.uniforms.c.value.set(a).multiplyScalar(1.5), l.t = 0, l.d = p, l.m.visible = !0
            }
            spark(t, e, n, o = {}) {
                let r = this.p[this.i++ % this.N],
                    s = o.sp || 0,
                    a = Math.random() * 6.283,
                    p = (o.up ?? .5) * Math.random();
                r.x = t, r.y = e, r.z = n, r.vx = Math.cos(a) * s * Math.random() + (o.vx || 0), r.vz = Math.sin(a) * s * Math.random() + (o.vz || 0), r.vy = p * (s || 1) + (o.vy || 0), r.g = o.g ?? -9, r.l = r.m = (o.l || .5) * (.6 + .6 * Math.random()), r.s = (o.s || .16) * (.6 + .7 * Math.random()), r.r = o.c ? o.c[0] : 2.2, r.gn = o.c ? o.c[1] : .8, r.b = o.c ? o.c[2] : .15, r.dr = o.dr ?? 1.5, r.o = o.orbit
            }
            burst(t, e, n, o, r) {
                for (let s = 0; s < o; s++) this.spark(t, e, n, r)
            }
            chips(t, e, n, o, r, s = 5, a = .13) {
                let p = new yt(r);
                for (let f = 0; f < o; f++) {
                    let u = this.ci++ % this.C,
                        l = this.cs[u],
                        c = Math.random() * 6.28;
                    Object.assign(l, {
                        l: 1.3 + Math.random() * .6,
                        x: t,
                        y: e,
                        z: n,
                        vx: Math.cos(c) * s * Math.random(),
                        vz: Math.sin(c) * s * Math.random(),
                        vy: 2 + Math.random() * s,
                        s: a * (.5 + Math.random()),
                        a: Math.random() * 6,
                        w: Math.random() * 14
                    }), this.cm.setColorAt(u, p)
                }
                this.cm.instanceColor.needsUpdate = !0
            }
            mark(t, e, n, o, r, s, a, p) {
                let f = t.find(u => !u.on) || t[0];
                return f.on = !0, f.t = 0, f.d = a, f.m.visible = !0, f.m.position.set(e, .1, n), f.m.scale.set(o, 1, r), f.m.rotation.y = s, f.m.material.uniforms.t.value = 0, p && f.m.material.uniforms.c.value.set(...p), f
            }
            warn(t, e, n, o) {
                return this.mark(this.warnC, t, e, n, n, 0, o, [1, .2, .03])
            }
            warnLine(t, e, n, o, r, s) {
                return this.mark(this.warnR, t + Math.sin(n) * o / 2, e + Math.cos(n) * o / 2, r, o / 2, n, s, [1, .2, .03])
            }
            warnDonut(t, e, n, a, o) {
                let f = this.mark(this.warnD, t, e, n, n, 0, o, [1, .2, .03]);
                return f.m.material.uniforms.a.value = a, f
            }
            safe(t, e, n, o) {
                return this.mark(this.warnS, t, e, n, n, 0, o, [.1, 1, .4])
            }
            blast(t, e, n, o = [2.4, .8, .15], r = .45) {
                this.mark(this.ring, t, e, n, n, 0, r, o)
            }
            crack(t, e, n, o = 2.4) {
                this.mark(this.scar, t, e, n, n, Math.random() * 6, o, [2, .5, .06])
            }
            update(t) {
                let {
                    p: e,
                    pp: n,
                    pc: o,
                    N: r
                } = this;
                for (let s = 0; s < r; s++) {
                    let a = e[s];
                    if (a.l <= 0) {
                        o[s * 4 + 3] = 0;
                        continue
                    }
                    a.l -= t;
                    let p = Math.max(0, a.l / a.m),
                        f = Math.exp(-a.dr * t);
                    a.vx *= f, a.vz *= f, a.vy = a.vy * f + a.g * t, a.x += a.vx * t, a.y += a.vy * t, a.z += a.vz * t, a.y < .04 && a.g < 0 && (a.y = .04, a.vy *= -.4), n[s * 3] = a.x, n[s * 3 + 1] = a.y, n[s * 3 + 2] = a.z, o[s * 4] = a.r * p, o[s * 4 + 1] = a.gn * p * p, o[s * 4 + 2] = a.b * p * p, o[s * 4 + 3] = a.s * (.4 + .6 * p)
                }
                this.pg.attributes.position.needsUpdate = this.pg.attributes.c.needsUpdate = !0;
                for (let s = 0; s < this.C; s++) {
                    let a = this.cs[s];
                    a.l <= 0 || (a.l -= t, a.vy -= 20 * t, a.x += a.vx * t, a.y += a.vy * t, a.z += a.vz * t, a.y < a.s * .6 && (a.y = a.s * .6, a.vy *= -.35, a.vx *= .7, a.vz *= .7, a.w *= .6), a.a += a.w * t, this.o.position.set(a.x, a.y, a.z), this.o.rotation.set(a.a, a.a * .7, 0), this.o.scale.setScalar(a.l > 0 ? a.s * Math.min(1, a.l * 3) : 0), this.o.updateMatrix(), this.cm.setMatrixAt(s, this.o.matrix))
                }
                this.cm.instanceMatrix.needsUpdate = !0;
                for (let s of this.tr) s.m.visible && (s.t += t / s.d, s.m.material.uniforms.t.value = s.t, s.t >= 1 && (s.m.visible = !1));
                for (let s of [this.warnC, this.warnR, this.warnD, this.warnS, this.ring, this.scar])
                    for (let a of s) a.on && (a.t += t / a.d, a.m.material.uniforms.t.value = Math.min(1, a.t), a.t >= 1 && (a.on = !1, a.m.visible = !1))
            }
            clear() {
                for (let t of [this.warnC, this.warnR, this.warnD, this.warnS])
                    for (let e of t) e.on = !1, e.m.visible = !1
            }
        };

